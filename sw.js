/* 기린 오피스 v2.01 — 홈 화면 웹앱용 캐시 (그림은 캐시 우선, 문서는 네트워크 우선) */
const CACHE = 'girin-office-v201';
const PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/v24/office-v24.png',
  './assets/v24/icon-192.png',
  './assets/v24/icon-512.png',
  './assets/v24/apple-touch-icon.png',
  './assets/v24/sit-giraffe.png',
  './assets/v24/sit-fox.png',
  './assets/v24/sit-panda.png',
  './assets/v24/sit-bear.png',
  './assets/v24/sit-cat.png',
  './assets/v24/sit-rabbit.png',
  './assets/v24/sit-shiba.png',
  './assets/v24/sit-duck.png',
  './assets/v24/sit-owl.png',
  './assets/v24/sit-penguin.png',
  './assets/v24/away-fox.png',
  './assets/v24/away-rabbit.png',
  './assets/v24/away-penguin.png',
  './assets/v24/walk-fox.png',
  './assets/v24/walk-fox-b.png',
  './assets/v24/walk-rabbit.png',
  './assets/v24/walk-penguin.png',
  './assets/v25/office-2f.png',
  './assets/gyuling/logo-horizontal-light.webp',
  './assets/gyuling/icon-a-tangerine-256.webp',
  './assets/gyuling/icon-a-tangerine-96.webp',
  './assets/gyuling/gyuli-main.webp',
  './assets/gyuling/gyuli-wave.webp',
  './assets/gyuling/gyuli-mic.webp',
  './assets/gyuling/gyuli-gift.webp',
  './assets/gyuling/gyuli-goodnight.webp',
  './assets/gyuling/gyuli-laugh.webp',
  './assets/gyuling/gyuli-listen.webp',
  './assets/gyuling/gyuli-wink.webp'
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(PRECACHE.map((u) => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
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
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const fresh = await Promise.race([
          fetch(req, { cache: 'no-store' }),
          new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 8000))
        ]);
        const c = await caches.open(CACHE);
        c.put('./index.html', fresh.clone());
        return fresh;
      } catch (err) {
        const c = await caches.open(CACHE);
        return (await c.match('./index.html')) || (await c.match('./')) || Response.error();
      }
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
      return Response.error();
    }
  })());
});
