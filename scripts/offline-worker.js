const prefix = 'v4-nextjs-';
const cacheName = prefix + '__BUILD_ID__';

self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter(name => name.startsWith(prefix) && name !== cacheName)
          .map(name => caches.delete(name)),
      );
      await self.clients.claim();
    })(),
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (
    request.method !== 'GET' ||
    new URL(request.url).origin !== self.location.origin ||
    request.headers.has('range')
  ) {
    return;
  }

  event.respondWith(
    (async () => {
      try {
        const response = await fetch(request);
        if (response.ok && !response.redirected) {
          const copy = response.clone();
          const write = caches.open(cacheName).then(cache => cache.put(request, copy));
          event.waitUntil(write.catch(() => {}));
        }
        return response;
      } catch (error) {
        const cache = await caches.open(cacheName);
        const saved = await cache.match(request);
        if (saved) return saved;
        throw error;
      }
    })(),
  );
});
