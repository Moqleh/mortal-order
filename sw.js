// Development shell only. Cache the current shell and successfully fetched same-origin assets.
const CACHE='mo-s0-3.7.1-home';
const BUILD_ASSETS=["./assets/index-mo-362-touch.js?v=371-home","./assets/index-CLAOlLMN.css","./assets/quick-game-v5.css?v=371-home"];
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./art/mo-logo.webp','./art/fighters-atlas.webp',...BUILD_ASSETS];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mo-s0-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;e.respondWith(fetch(e.request,e.request.mode==="navigate"?{cache:"no-cache"}:undefined).then(r=>{if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(e.request,copy)));}return r;}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))));});
