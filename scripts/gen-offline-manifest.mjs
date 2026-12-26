/**
 * Scans public/images, public/icons, and public/audio/voices to generate
 * public/offline-assets.json so the Service Worker can cache every asset
 * for instant offline / Airplane Mode playback on iPad!
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, '../public');

function walk(dir, relBase) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    const rel = relBase + '/' + entry.name;
    if (entry.isDirectory()) {
      out.push(...walk(full, rel));
    } else {
      out.push(rel);
    }
  }
  return out;
}

const icons = walk(path.join(PUBLIC_DIR, 'icons'), './icons');
const images = walk(path.join(PUBLIC_DIR, 'images'), './images');
const audio = walk(path.join(PUBLIC_DIR, 'audio'), './audio');

// The English adventure's clips are essential; the tracing game's default voices (kyuri + danna) come next
const adventureAudio = audio.filter((p) => p.startsWith('./audio/en/'));
const priorityAudio = audio.filter(
  (p) => p.includes('/voices/kyuri/') || p.includes('/voices/danna/')
);
const extraAudio = audio.filter(
  (p) => !p.startsWith('./audio/en/') && !p.includes('/voices/kyuri/') && !p.includes('/voices/danna/')
);

const manifest = {
  version: 'v2.0.0',
  core: ['./', './index.html', './manifest.json', ...icons, ...images, ...adventureAudio],
  priorityAudio,
  extraAudio,
};

fs.writeFileSync(
  path.join(PUBLIC_DIR, 'offline-assets.json'),
  JSON.stringify(manifest, null, 2),
  'utf8'
);

console.log(
  `Generated offline-assets.json: core=${manifest.core.length}, priorityAudio=${priorityAudio.length}, extraAudio=${extraAudio.length}`
);
