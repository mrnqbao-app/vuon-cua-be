// Đổi VERSION mỗi khi phát hành file mới.
const VERSION = 'r2-1';
const FILES = [
  './',
  'index.html',
  'manifest.webmanifest',
  'styles/theme.css',
  'js/app.js',
  'js/art.js',
  'js/band.js',
  'js/controls.js',
  'js/dance.js',
  'js/feed-logic.js',
  'js/feed.js',
  'js/feelings.js',
  'js/flashlight.js',
  'js/garage.js',
  'js/map.js',
  'js/monster.js',
  'js/music.js',
  'js/pill-tabs.js',
  'js/repair.js',
  'js/road.js',
  'js/roster.js',
  'js/scenes.js',
  'js/screens.js',
  'js/shadow.js',
  'js/shared.js',
  'js/stations.js',
  'js/strings.js',
  'js/ui.js',
  'js/wash.js',
  'js/workshop.js',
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
