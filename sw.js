const CACHE='vita-water-3.0-readiness-3';
const ROOT=new URL('./',self.location.href);
const FILES=['portal.html','index.html','atlas.html','field.html','sensor.html','repair.html','academy.html','fund.html','status.html','manifest.webmanifest','icon.svg'];
const URLS=FILES.map(p=>new URL(p,ROOT).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(URLS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('vita-water-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{
 const port=e.ports[0];
 if(e.data?.type!=='VITA_CHECK_OFFLINE_CACHE'||!port)return;
 e.waitUntil(Promise.all(URLS.map(url=>caches.match(url,{cacheName:CACHE})))
  .then(entries=>port.postMessage({ready:entries.every(r=>r?.ok)}),()=>port.postMessage({ready:false})));
});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);if(u.origin!==ROOT.origin)return;
 const canonical=u.pathname===ROOT.pathname?new URL('index.html',ROOT).href:URLS.find(p=>new URL(p).pathname===u.pathname);
 if(!canonical)return;
 e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE).then(c=>c.match(canonical)).then(r=>r||Response.error())));
});
