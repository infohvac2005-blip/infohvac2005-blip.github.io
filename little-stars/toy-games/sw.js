const C='toy-games-v1',F=['.','index.html','manifest.webmanifest','assets/hero.svg','assets/math.svg','assets/physics.svg','assets/chemistry.svg','assets/build.svg','assets/logic.svg','assets/english.svg','assets/arabic.svg','assets/hero.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
