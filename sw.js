/* Keeps a copy of the lesson on the phone, so it opens without a connection.
   With a connection, the newest version is always loaded first. */
const CACHE='erez95',FILES=['./','icon.png','icon-192.png','icon-512.png','icon-maskable.png','manifest.webmanifest'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok){const copy=r.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(key,copy)))}
    return r;
  }).catch(()=>caches.open(CACHE).then(c=>c.match(key)).then(r=>r||Response.error())));
});
