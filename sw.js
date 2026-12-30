// Prima la rete (così gli aggiornamenti arrivano subito), poi la copia salvata se manca internet.
const C='noboru-app-2',F=['./','manifest.webmanifest','assets/icon-180.png','assets/icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
