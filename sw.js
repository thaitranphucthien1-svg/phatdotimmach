/* Cardiology Clinical Pro 2026 – V38: dùng ngoại tuyến. Chỉ phục vụ trang Tim mạch; KHÔNG can thiệp thư mục /noitonghop/. */
const CACHE="ccp-v38-myoperi";
const FILES=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-maskable-512.png","./apple-touch-icon.png","./apple-touch-icon-v2.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("ccp-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
 if(e.request.method!=="GET"||u.origin!==location.origin)return;
 const base=new URL("./",self.registration.scope).pathname;
 if(u.pathname.includes("/noitonghop/")||!u.pathname.startsWith(base))return;
 const isPage=e.request.mode==="navigate"||u.pathname.endsWith("/")||u.pathname.endsWith("index.html");
 if(isPage){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put("./index.html",c));return r;}).catch(()=>caches.match("./index.html")));return;}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
