// Đổi VERSION mỗi khi phát hành file mới.
const VERSION = 'r1-1';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'styles/theme.css',
  'js/app.js',
  'js/art.js',
  'js/bup-art.js',
  'js/bup-logic.js',
  'js/bup.js',
  'js/controls.js',
  'js/pill-tabs.js',
  'js/screens.js',
  'js/shared.js',
  'js/strings.js',
  'icons/icon-180.png',
  'icons/icon-512.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(VERSION)
      .then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((hit) => hit || fetch(event.request)),
  );
});
