const V='k-fighter-0669ad2ec7';
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.add('./')))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('k-fighter-')&&k!==V).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>caches.match('./')))});
