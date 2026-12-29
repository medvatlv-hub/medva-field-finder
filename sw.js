/* MEDVA Field Finder - Lightweight Service Worker (network-first, zero stale HTML) */
self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  // Pass through only same-origin GET requests; leave Drive, Esri, OSM and CDNs untouched
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request, { cache: 'no-cache' }).catch(() => fetch(event.request))
  );
});
