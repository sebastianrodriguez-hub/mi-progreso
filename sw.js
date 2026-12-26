const C='mi-progreso-4',A=['./','jspdf.js','jspdf-tablas.js','manifest.webmanifest','icono-192.png','icono-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mi-progreso-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* primero la red, para recibir cambios; sin internet, lo guardado */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 const nav=e.request.mode==='navigate';e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(nav?'./':e.request,k)))}return r}).catch(()=>caches.match(nav?'./':e.request)))});
