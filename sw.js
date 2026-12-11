const CACHE='vita-water-1.0.0';const ROOT=new URL('./',self.location.href).href;const HOME=new URL('index.html',ROOT).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll([HOME])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('vita-water-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.mode!=='navigate')return;const u=new URL(e.request.url);if(u.origin!==self.location.origin||![new URL(ROOT).pathname,new URL(HOME).pathname].includes(u.pathname))return;e.respondWith(fetch(e.request).catch(()=>caches.match(HOME).then(r=>r||Response.error())))});
