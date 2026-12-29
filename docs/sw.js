/**
 * Offline-First Service Worker for both games: English adventure and letter tracing
 * - Precaches app shell, icons, and all 13 train images on install
 * - Background-caches all 400+ CLOVA voice MP3s so Airplane Mode works seamlessly
 * - Runtime cache automatically caches Vite-hashed JS/CSS bundles on first load
 */
// The build writes a content hash here (see vite.config.ts), so any changed file refreshes the cache
const CACHE_NAME = 'shinkansen-pwa-96c345b7d8a3';

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const res = await fetch('./offline-assets.json', { cache: 'no-store' });
        if (res.ok) {
          const manifest = await res.json();
          // 1. Precache core shell + icons + all 13 train images right away
          await cache.addAll(manifest.core || ['./', './index.html', './manifest.json']);
          // 2. Warm priority & extra audio files in polite batches without blocking install failure
          const allAudio = [...(manifest.priorityAudio || []), ...(manifest.extraAudio || [])];
          warmCacheInBatches(cache, allAudio, 12);
        } else {
          await cache.addAll(['./', './index.html', './manifest.json']);
        }
      } catch (err) {
        await cache.addAll(['./', './index.html', './manifest.json']).catch(() => {});
      }
      await self.skipWaiting();
    })()
  );
});

async function warmCacheInBatches(cache, urls, batchSize) {
  for (let i = 0; i < urls.length; i += batchSize) {
    const slice = urls.slice(i, i + batchSize);
    await Promise.all(
      slice.map(async (url) => {
        try {
          const existing = await cache.match(url);
          if (!existing) {
            const resp = await fetch(url);
            if (resp && resp.ok) {
              await cache.put(url, resp);
            }
          }
        } catch (_) {}
      })
    );
  }
}

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) {
    // Cache-first for fonts/external styles if offline, network fallback
    event.respondWith(
      caches.match(req).then(
        (cached) =>
          cached ||
          fetch(req)
            .then((resp) => {
              if (resp && resp.ok) {
                const clone = resp.clone();
                caches.open(CACHE_NAME).then((c) => c.put(req, clone));
              }
              return resp;
            })
            .catch(() => new Response('', { status: 504 }))
      )
    );
    return;
  }

  // Navigation requests: Network-First with offline fallback to cached index.html
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((resp) => {
          if (resp && resp.ok) {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          }
          return resp;
        })
        .catch(() => caches
            .match(req, { ignoreSearch: true, ignoreVary: true })
            .then((r) => r || caches.match('./index.html')))
    );
    return;
  }

  // Static assets (JS, CSS, images, MP3 audio): Cache-First + background store
  event.respondWith(
    caches.match(req, { ignoreSearch: true, ignoreVary: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((resp) => {
        if (resp && (resp.ok || resp.status === 206)) {
          // Only cache full 200 responses
          if (resp.status === 200) {
            const clone = resp.clone();
            caches.open(CACHE_NAME).then((c) => c.put(req, clone));
          }
        }
        return resp;
      });
    })
  );
});
