const CACHE='vita-water-3.0-readiness-3';
const ROOT=new URL('./',self.location.href);
const FILES=['portal.html','index.html','atlas.html','field.html','sensor.html','repair.html','academy.html','fund.html','status.html','manifest.webmanifest','icon.svg'];
const URLS=FILES.map(p=>new URL(p,ROOT).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(URLS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('vita-water-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);if(u.origin!==ROOT.origin)return;
 const canonical=u.pathname===ROOT.pathname?new URL('index.html',ROOT).href:URLS.find(p=>new URL(p).pathname===u.pathname);
 if(!canonical)return;
 const cached=()=>caches.open(CACHE).then(c=>c.match(canonical));
 e.respondWith(fetch(e.request).then(async response=>{
  if(response.status>=500&&response.status<=599)return (await cached().catch(()=>undefined))||response;
  return response;
 },()=>cached().then(r=>r||Response.error())));
});
