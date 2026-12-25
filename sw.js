// Service worker: بيخزن الموقع كله أول زيارة، وبعدها بيفتح من غير نت.
const CACHE = 'cao-v3';
const PAGES = ['index.html','l1.html','l2.html','l3.html','l4.html','l5.html','l6.html','l7.html','l8.html','l9.html','l10.html','questions.html','review.html'];
const ASSETS = ['assets/style.css','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','icon-180.png',
  'assets/fonts/aime-300.woff2','assets/fonts/aime-400.woff2','assets/fonts/aime-700.woff2','assets/fonts/aime-800.woff2',
  'assets/fonts/melange-grotesk-350.woff2','assets/fonts/melange-grotesk-400.woff2','assets/fonts/melange-grotesk-500.woff2','assets/fonts/melange-grotesk-600.woff2'];
const ALL = [...PAGES, ...ASSETS];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(ALL.map((u) => new Request(u, { cache: 'reload' })));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      const c = await caches.open(CACHE);
      const hit = await c.match(req, { ignoreSearch: true });
      if (hit) return hit;
      try { return await fetch(req); } catch (err) { return (await c.match('index.html')) || Response.error(); }
    })());
    return;
  }
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res && res.ok) c.put(req, res.clone());
      return res;
    } catch (err) {
      return (await c.match(req, { ignoreSearch: true })) || Response.error();
    }
  })());
});
