// Simpan fail pembalut sahaja. Data sentiasa diambil terus daripada Google (perlu internet).
const CACHE = 'rekod-pelajar-v1';
const FAIL = ['./', './index.html', './manifest.webmanifest', './ikon-192.png', './ikon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FAIL))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return; // aplikasi Google tidak disimpan
  e.respondWith(fetch(e.request).then(r => { const s = r.clone(); caches.open(CACHE).then(c => c.put(e.request, s)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
