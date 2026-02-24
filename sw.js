const CACHE="recordatorios-simple-plus-v1";
const ASSETS=["./","./index.html","./manifest.json","./sw.js"];
self.addEventListener("install",(e)=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",(e)=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.map(k=>k!==CACHE?caches.delete(k):null))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",(e)=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(resp=>{try{const url=new URL(e.request.url);if(e.request.method==="GET"&&url.origin===self.location.origin){const clone=resp.clone();caches.open(CACHE).then(c=>c.put(e.request,clone));}}catch(_){}
return resp;}).catch(()=>caches.match("./index.html"))))});
