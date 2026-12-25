/* Offline cache for the Computer Architecture study site.
   Everything the site is made of is precached on install, so after one visit
   the pages open with no connection. Paths are relative, so the same worker
   works under /<repo>/ on GitHub Pages and at a domain root.

   VERSION changes with every build: activating a new worker deletes every
   other cache, so a phone that still holds the previous lectures drops them
   the first time it opens the site online. */
const VERSION = 'ca-v2';
const PAGES = [
  './', './index.html', './l1.html', './l2.html', './l3.html', './l4.html', './l5.html', './l6.html', './l7.html', './l8.html', './l9.html', './l10.html', './questions.html', './review.html'
];
const ASSETS = [
  './assets/style.css',
  './assets/fonts/aime-300.woff2',
  './assets/fonts/aime-400.woff2',
  './assets/fonts/aime-700.woff2',
  './assets/fonts/aime-800.woff2',
  './assets/fonts/melange-grotesk-350.woff2',
  './assets/fonts/melange-grotesk-400.woff2',
  './assets/fonts/melange-grotesk-500.woff2',
  './assets/fonts/melange-grotesk-600.woff2',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/maskable-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => cache.addAll([...PAGES, ...ASSETS]))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  if (request.mode === 'navigate') {
    event.respondWith(
      caches.match(request, { ignoreSearch: true })
        .then((hit) => hit || caches.match('./index.html'))
        .then((hit) => hit || fetch(request))
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((hit) => {
      if (hit) return hit;
      return fetch(request).then((response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const copy = response.clone();
          caches.open(VERSION).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
