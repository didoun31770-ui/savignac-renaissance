// Le portail et ses destinations sont toujours relus en ligne.
// Seuls les visuels sont conservés par ce service worker.
const cacheName = 'savignac-visiteurs-assets-v1';
const images = [
  './logo-visiteurs.webp',
  './icons/visiteurs-180.png',
  './icons/visiteurs-192.png',
  './icons/visiteurs-512.png',
  './icons/visiteurs-maskable-512.png'
].map(path => new URL(path, self.location).href);

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith('savignac-visiteurs-assets-') && key !== cacheName)
    .map(key => caches.delete(key)))));
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !images.includes(event.request.url)) return;
  event.respondWith(caches.open(cacheName).then(async cache => {
    try {
      const response = await fetch(event.request);
      if (response.ok) await cache.put(event.request, response.clone());
      return response;
    } catch (error) {
      const stored = await cache.match(event.request);
      if (stored) return stored;
      throw error;
    }
  }));
});
