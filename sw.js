
const CACHE='vh-beskeder-1.2.3';

self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(["./vh-theme.css","./vh-logo.png",'./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'])).then(()=>self.skipWaiting())));

self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('vh-beskeder-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));

self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE).then(c=>c.match('./index.html'))));return;}e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request))||fetch(e.request)));});

const VH_SHARED=['../vh-faelles/vh-header.css','../vh-faelles/vh-header.js','../vh-faelles/vh-logo.png'];

self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>Promise.all(VH_SHARED.map(f=>c.add(new Request(new URL(f,self.registration.scope),{cache:'reload'})).catch(()=>{}))))));

self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!VH_SHARED.some(f=>new URL(f,self.registration.scope).href===e.request.url))return;e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok){await c.put(e.request,r.clone());return r;}return await c.match(e.request)||r;}catch{return await c.match(e.request)||Response.error();}})());});
