const PREFIX='palmeras-elecciones-v',CACHE=PREFIX+'3.1.0',CORE=['./','./index.html','./styles.css','./app.js','./i18n.js','./manifest.webmanifest','./icon.svg','./data.json'];
const base=new URL(self.registration.scope);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==base.origin||!u.pathname.startsWith(base.pathname))return;e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok)await c.put(e.request,r.clone());return r;}catch{return await c.match(e.request)|| (e.request.mode==='navigate'?await c.match('./index.html'):null)||Response.error();}})());});
