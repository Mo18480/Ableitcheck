const CACHE='ableitcheck-v3-9-1-20261201';
const CORE=['./','./index.html','./AbleitCheck_V3_9_1.html','./manifest.webmanifest','./Arbeitshilfen.html','./icon-192.png','./icon-512.png'];
// cache:'reload' umgeht den Browser-Zwischenspeicher, damit wirklich die neue Fassung abgelegt wird; skipWaiting: neue Fassung beim nächsten Öffnen aktiv.
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ableitcheck-v3-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===self.location.origin)e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));});