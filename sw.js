// The app is self-contained: only the HTML needs to be cached for offline use.
const CACHE = 'hours-app-1.3.0';
const APP = new URL('./', self.location.href).href;
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.add(new Request(APP, {cache:'reload'}));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith('hours-app-') && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || !url.href.startsWith(APP)) return;
  if (request.mode !== 'navigate' && !url.searchParams.has('refresh')) return;
  event.respondWith((async () => {
    try {
      const response = await fetch(request, {cache:'no-store'});
      if (response.ok && request.mode === 'navigate') {
        const cache = await caches.open(CACHE);
        await cache.put(APP, response.clone());
      }
      return response;
    } catch (error) {
      // A deliberate refresh must not silently return stale cached code.
      if (url.searchParams.has('refresh') && request.mode !== 'navigate') throw error;
      const cached = await caches.match(APP);
      if (cached) return cached;
      throw error;
    }
  })());
});
