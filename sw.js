// Rangkaian dahulu supaya kemas kini terus sampai; salinan tersimpan digunakan apabila tiada internet.
const C="modul-pdpc-2027-v1",FON="modul-pdpc-2027-fon";
const ASAS=["./","manifest.webmanifest","fail.json","ikon/ikon-192.png"];
const kunci=u=>{const x=new URL(u);x.search="";x.hash="";if(x.pathname.endsWith("/index.html"))x.pathname=x.pathname.slice(0,-10);return x.href};
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASAS)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("modul-pdpc-2027-")&&x!==C&&x!==FON).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=="GET")return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(FON).then(async c=>{const h=await c.match(r);if(h)return h;const n=await fetch(r);c.put(r,n.clone());return n}));return}
  if(!r.url.startsWith(self.registration.scope))return;
  const k=kunci(r.url);
  e.respondWith((async()=>{
    const c=await caches.open(C),ada=await c.match(k);
    if(ada&&/\.(webp|png)$/.test(u.pathname))return ada;
    const net=fetch(r).then(n=>{if(n.ok&&!n.redirected)e.waitUntil(c.put(k,n.clone()));return n});
    if(!ada)return net;
    net.catch(()=>{});
    return Promise.race([net.then(n=>n.ok?n:ada),new Promise(s=>setTimeout(()=>s(ada),4000))]).catch(()=>ada);
  })());
});
