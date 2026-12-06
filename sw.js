const CACHE='astral-shell-v9';const SHELL=['./','./index.html','./app.js?v=9','./astro.js?v=9','./astronomy.min.js?v=9','./icon.svg','./icon-192.png','./icon-512.png','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('astral-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
  const nav=r.mode==='navigate';
  e.respondWith(fetch(nav?u.href:r.url,{cache:'no-cache'}).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(nav?'./index.html':r,c))}return res})
    .catch(()=>caches.match(nav?'./index.html':r).then(m=>m||caches.match(r,{ignoreSearch:true}))));
});
