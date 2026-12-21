// Offline support: keeps a copy of the game on the device.
// Online, the newest version wins; with no (or very slow) connection, the saved copy is used.
const CACHE='coinsort-offline-v1';
const FILES=['./','dm-sans.woff2','manifest.webmanifest','icon.svg','favicon-32.png','apple-touch-icon.png','icon-192.png','icon-512.png'];
const WAIT=2500; // ms before giving up on a slow connection

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));

self.addEventListener('fetch',e=>{
  const r=e.request,page=r.mode==='navigate';
  if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
  const path=r.url.slice(self.registration.scope.length).split(/[?#]/)[0];
  const key=path===''||path==='index.html'?'./':path;
  if(!FILES.includes(key))return;
  const net=caches.open(CACHE).then(async c=>{
    const res=await fetch(key,{cache:'no-cache'});
    if(!res.ok||res.redirected)throw new Error('bad response'); // e.g. a wifi login page
    await c.put(key,res.clone());
    return res;
  });
  const saved=()=>caches.open(CACHE).then(c=>c.match(key));
  e.waitUntil(net.catch(()=>{}));
  e.respondWith((async()=>{
    if(!page){const s=await saved();return s||net}
    const slow=new Promise(ok=>setTimeout(ok,WAIT));
    const first=await Promise.race([net.catch(()=>{}),slow]);
    return first||await saved()||net;
  })());
});
