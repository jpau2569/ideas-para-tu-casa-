const C='ideas-v3';
const CORE=['./','index.html','manifest.json','icon-192.png','icon-512.png',
'v/distribucion.jpg','v/medidas.jpg','v/cocina-almacenaje.jpg','v/cocina-isla.jpg','v/plano-tour.jpg','v/medidas-ergonomia.jpg','v/cocina-4-ideas.jpg','v/armario-6-claves.jpg','v/bano-reforma.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||e.request.headers.get('range'))return;
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{
    if(res.ok&&!e.request.url.endsWith('.mp4')){const cp=res.clone();caches.open(C).then(c=>c.put(e.request,cp))}return res})));
});
