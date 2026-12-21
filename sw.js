// caches the app shell so it opens offline; data is cached separately in IndexedDB
const C = 'shell-2026-12-21-85080ca6';
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(['./', 'app.webmanifest', 'icon.svg', 'map.html', 'pdfjs/pdf.min.mjs', 'pdfjs/pdf.worker.min.mjs'])).then(() => self.skipWaiting())); });
// only old app-shell caches are removed; 'upsc-books' (saved PDFs) and any other cache are kept
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('shell-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (u.origin !== location.origin || e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }))); });
