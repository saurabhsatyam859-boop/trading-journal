const NAME="journal-v1",FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(NAME).then(async c=>{await c.addAll(FILES);await c.add("photo.jpg").catch(()=>{})}))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
// internet ho to naya version, na ho to saved copy
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||!r.url.startsWith(self.location.origin))return;
 e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(NAME).then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});
