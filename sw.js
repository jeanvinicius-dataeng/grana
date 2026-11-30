const C="grana-v1";
const BASE=["./","index.html","manifest.webmanifest","icone-180.png","icone-192.png","icone-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
/* abre na hora pelo cache e atualiza por trás */
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const rede=fetch(e.request).then(async r=>{if(r.ok||r.type==="opaque"){const c=await caches.open(C);await c.put(e.request,r.clone())}return r});
  e.waitUntil(rede.catch(()=>{}));
  e.respondWith(caches.match(e.request).then(m=>m||rede));
});
