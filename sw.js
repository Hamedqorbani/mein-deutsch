/* Zuno service worker — v125: refresh stale app assets instead of serving old JS forever. */
const CACHE='zuno-v126';
const FILES=[
  './','./index.html','./manifest.json','./icon.svg',
  './assets/zuno-logo.png','./assets/zuno-logo.png?v=123','./assets/zuno-logo.svg?v=123',
  './enhancements.js','./zuno-past-tense.js','./zuno-a1-completion.js',
  './zuno-question-practice.js','./zuno-a1-core-practice.js','./zuno-ui-refinements.js',
  './zuno-dictionary-relations.js','./zuno-starten-wir-data.js',
  './zuno-expanded-vocabulary.js','./zuno-weekday-sentence.js'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.allSettled(FILES.map(async file => {
      try {
        const response = await fetch(file, { cache: 'reload' });
        if (response && response.ok) await cache.put(file, response);
      } catch (_) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('zuno-') && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    try {
      const response = await fetch(request, { cache: 'no-cache' });
      if (response && response.ok) {
        const cache = await caches.open(CACHE);
        await cache.put(request, response.clone());
      }
      return response;
    } catch (_) {
      const cached = await caches.match(request);
      if (cached) return cached;
      if (request.mode === 'navigate') {
        const app = await caches.match('./index.html');
        if (app) return app;
      }
      return new Response('Offline', { status: 503, statusText: 'Offline' });
    }
  })());
});
