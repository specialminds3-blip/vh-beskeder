const CACHE='vh-beskeder-1.2.13';
const BASE=new URL(self.registration.scope);
const HOME=new URL('./index.html',BASE).href;
const ASSETS=['./vh-theme.css','./vh-logo.png','./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'].map(f=>new URL(f,BASE).href);
const CALENDAR=['../vh-faelles/vh-calendar-v2.js','../vh-faelles/vh-ical-parser-v1.js'].map(p=>new URL(p,BASE).href);
const SHARED=['../vh-faelles/vh-header.css','../vh-faelles/vh-header.js','../vh-faelles/vh-logo.png','../vh-faelles/vh-calendar-v2.js','../vh-faelles/vh-ical-parser-v1.js'].map(f=>new URL(f,BASE).href);

self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 // Hent friske filer og kontrollér, at den nye kalenderfunktion er uploadet.
 await cache.addAll([...ASSETS,...CALENDAR].map(url=>new Request(url,{cache:'reload'})));
 await Promise.all(SHARED.filter(url=>!CALENDAR.includes(url)).map(url=>cache.add(new Request(url,{cache:'reload'})).catch(()=>{})));
 await self.skipWaiting();
})()));

self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('vh-beskeder-')&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));

self.addEventListener('fetch',e=>{
 const request=e.request,url=new URL(request.url);
 // Kalenderdata, POST-anmodninger og øvrige API-kald må ikke caches.
 if(request.method!=='GET'||url.origin!==BASE.origin)return;
 const shared=SHARED.includes(url.href);
 const navigation=request.mode==='navigate'&&(url.pathname===BASE.pathname||url.pathname===new URL(HOME).pathname);
 const asset=ASSETS.includes(url.href);
 if(!shared&&!navigation&&!asset)return;
 const key=navigation?HOME:url.href;
 e.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(!navigation&&!shared)return (await cache.match(key))||fetch(request);
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),5000);
  try{
   const response=await fetch(request,{signal:controller.signal,cache:'no-cache'});
   if(response.ok){
    if(shared)try{await cache.put(key,response.clone())}catch(_){}
    return response;
   }
   return (await cache.match(key))||response;
  }catch(error){
   const saved=await cache.match(key);
   if(saved)return saved;
   throw error;
  }finally{clearTimeout(timer)}
 })());
});
