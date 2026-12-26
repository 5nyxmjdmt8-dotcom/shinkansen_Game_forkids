import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

/**
 * Finishes the offline cache after a build: lists the hashed bundles in
 * offline-assets.json and stamps sw.js with a hash of everything that ships.
 * The stamp is what makes an installed iPad pick up a replaced mp3 or image.
 */
function offlineCache(): Plugin {
  return {
    name: 'offline-cache',
    apply: 'build',
    closeBundle() {
      const dist = path.resolve(__dirname, 'dist');
      const files = (fs.readdirSync(dist, { recursive: true }) as string[])
        .filter((f) => fs.statSync(path.join(dist, f)).isFile())
        .sort();
      const hash = createHash('sha256');
      for (const f of files) hash.update(f).update(fs.readFileSync(path.join(dist, f)));

      const manifestPath = path.join(dist, 'offline-assets.json');
      const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      manifest.core.push('./tracing.html');
      for (const f of files) if (f.startsWith('assets/') && !f.endsWith('.woff')) manifest.core.push(`./${f}`);
      fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));

      const swPath = path.join(dist, 'sw.js');
      const sw = fs.readFileSync(swPath, 'utf8');
      if (!sw.includes('__BUILD_ID__')) throw new Error('sw.js has no __BUILD_ID__ marker');
      fs.writeFileSync(swPath, sw.replaceAll('__BUILD_ID__', hash.digest('hex').slice(0, 12)));
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), offlineCache()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: { input: { main: 'index.html', tracing: 'tracing.html' } },
  },
  server: { host: '127.0.0.1', port: 5173 },
});
