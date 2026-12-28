const C='minha-voz-v1',A=['./','index.html','manifest.webmanifest','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
e.respondWith(caches.open(C).then(async c=>{const g=await c.match(e.request,{ignoreSearch:true});
const n=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});
if(g){n.catch(()=>{});return g}return n}))});
