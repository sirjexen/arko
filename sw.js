/* ARKO service worker — versi cache dinaikkan setiap rilis, tanpa mengunci versi lama */
const CACHE = 'arko-v14';

const CORE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/arko-logo.png',
  './assets/arko-favicon.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/arko-hero.jpg',
  './assets/arko-angle-left.jpg',
  './assets/arko-angle-right.jpg',
  './assets/arko-caseback.jpg',
  './assets/arko-strap-olive.jpg',
  './assets/arko-strap-hitam.jpg',
  './assets/arko-strap-coklat.jpg',
  './assets/arko-zoom-kaca.jpg',
  './assets/arko-zoom-bezel.jpg',
  './assets/arko-zoom-crown.jpg',
  './assets/arko-zoom-strap.jpg',
  './assets/arko-volt-depan.jpg',
  './assets/arko-volt-samping.jpg',
  './assets/arko-volt-sensor.jpg',
  './assets/arko-volt-pergelangan.jpg',
  './assets/arko-volt-layar.jpg',
  './assets/arko-volt-crown.jpg',
  './assets/arko-wrist.jpg',
  './assets/arko-poster.jpg',
  './assets/arko-poster-terjun.jpg',
  './assets/arko-profil.jpg',
  './assets/fonts/archivo-latin-400-normal.woff2',
  './assets/fonts/archivo-latin-500-normal.woff2',
  './assets/fonts/archivo-latin-600-normal.woff2',
  './assets/fonts/oswald-latin-400-normal.woff2',
  './assets/fonts/oswald-latin-500-normal.woff2',
  './assets/fonts/oswald-latin-600-normal.woff2'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', event => {
  if (event.data === 'skip-waiting') self.skipWaiting();
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  /* Navigasi: jaringan dulu, cache hanya sebagai cadangan offline */
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html').then(hit => hit || caches.match('./')))
    );
    return;
  }

  /* Aset: dari cache bila ada, sambil memperbarui salinannya */
  event.respondWith(
    caches.match(req).then(hit => {
      const network = fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(cache => cache.put(req, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || network;
    })
  );
});
