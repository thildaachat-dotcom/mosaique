// Régénère sw.js avec la liste des fichiers à mettre en cache et une version (empreinte du contenu).
import { readdirSync, statSync, readFileSync, writeFileSync } from 'fs';
import { createHash } from 'crypto';
import { join } from 'path';
const root = new URL('..', import.meta.url).pathname;
const include = ['index.html', 'manifest.webmanifest', 'css', 'js', 'data', 'icons', 'vendor'];
const files = [];
const walk = p => { const full = join(root, p); if (statSync(full).isDirectory()) readdirSync(full).forEach(f => walk(join(p, f))); else files.push(p); };
include.forEach(walk);
// Le dictionnaire japonais (18 Mo) n'est pas pré-chargé : il est mis en cache à la première analyse de paroles, dans un cache durable.
for (let i = files.length - 1; i >= 0; i--) if (/^vendor\/kuromoji\/(dict\/|LICENSE|NOTICE)/.test(files[i]) || /LICENSE$/.test(files[i]) || files[i] === 'vendor/zh-words.txt' || files[i].startsWith('vendor/dict/') || files[i].startsWith('vendor/levels/')) files.splice(i, 1);
const h = createHash('sha256'); files.sort().forEach(f => h.update(f).update(readFileSync(join(root, f))));
const version = h.digest('hex').slice(0, 10);
const sw = `// Généré par tools/build-sw.mjs — ne pas modifier à la main.
const VERSION = 'mosaique-${version}';
const DICT = 'mosaique-dict-v1';
const FILES = ${JSON.stringify(['./', ...files.map(f => './' + f)], null, 1)};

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
`;
writeFileSync(join(root, 'sw.js'), sw);
console.log('sw.js', version, files.length, 'fichiers');
