// Généré par tools/build-sw.mjs — ne pas modifier à la main.
const VERSION = 'mosaique-e4654cd300';
const DICT = 'mosaique-dict-v1';
const FILES = [
 "./",
 "./css/app.css",
 "./data/ar.js",
 "./data/course-ar.js",
 "./data/course-en.js",
 "./data/course-ja.js",
 "./data/course-ko.js",
 "./data/course-zh.js",
 "./data/culture-plus.js",
 "./data/en.js",
 "./data/ja.js",
 "./data/ko.js",
 "./data/levels.js",
 "./data/music.js",
 "./data/prep-en.js",
 "./data/pron.js",
 "./data/quotes.js",
 "./data/scenes-plus.js",
 "./data/zh.js",
 "./icons/apple-touch-icon.png",
 "./icons/icon-192.png",
 "./icons/icon-512.png",
 "./icons/icon-maskable-512.png",
 "./index.html",
 "./js/ai.js",
 "./js/app.js",
 "./js/calendar.js",
 "./js/content.js",
 "./js/course.js",
 "./js/dict.js",
 "./js/exam.js",
 "./js/exercises.js",
 "./js/games.js",
 "./js/intro.js",
 "./js/keyboard.js",
 "./js/lyrics.js",
 "./js/mouth.js",
 "./js/pitch.js",
 "./js/rewards.js",
 "./js/speech.js",
 "./js/srs.js",
 "./js/store.js",
 "./js/textutil.js",
 "./js/ui.js",
 "./js/views-explore.js",
 "./js/views-prep.js",
 "./js/views-pron.js",
 "./js/views-tools.js",
 "./manifest.webmanifest",
 "./vendor/anthropic.mjs",
 "./vendor/kuromoji/kuromoji.js",
 "./vendor/pinyin-pro.mjs"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== DICT).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Cache d'abord (fonctionnement hors ligne), mise à jour en arrière-plan.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.includes('/vendor/kuromoji/dict/') || url.pathname.endsWith('/vendor/zh-words.txt') || url.pathname.includes('/vendor/dict/') || url.pathname.includes('/vendor/levels/')) {
    e.respondWith(caches.open(DICT).then(async cache => (await cache.match(e.request)) || fetch(e.request).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; })));
    return;
  }
  e.respondWith(caches.open(VERSION).then(async cache => {
    const hit = await cache.match(e.request, { ignoreSearch: true });
    const net = fetch(e.request.mode === 'navigate' ? e.request : new Request(e.request, { cache: 'no-cache' })).then(r => { if (r.ok) cache.put(e.request, r.clone()); return r; }).catch(() => null);
    return hit || (await net) || (e.request.mode === 'navigate' ? cache.match('./index.html') : Response.error());
  }));
});
