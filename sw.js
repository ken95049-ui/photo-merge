// 有網路時抓新版，沒網路時用存好的版本
const N="picmerge-72c12233",A="picmerge-ai-1",F=["./","index.html","manifest.json","lock.json","icon-192.png","icon-512.png"],G=["ai/ort.wasm.min.js","ai/ort-wasm-simd.wasm","ai/u2netp.onnx"];
self.addEventListener("install",e=>e.waitUntil((async()=>{await(await caches.open(N)).addAll(F.map(u=>new Request(u,{cache:"reload"})));const a=await caches.open(A);for(const u of G)if(!await a.match(u))await a.add(u);await self.skipWaiting()})()));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("picmerge-")&&x!==N&&x!==A).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||!e.request.url.startsWith(self.registration.scope))return;
 if(e.request.mode==="navigate")e.respondWith(fetch(e.request).catch(()=>caches.match("./")));
 else if(e.request.url.endsWith("/lock.json"))e.respondWith(fetch(e.request).then(async r=>{if(r.ok)await(await caches.open(N)).put("lock.json",r.clone());return r}).catch(()=>caches.match("lock.json")));
 else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
