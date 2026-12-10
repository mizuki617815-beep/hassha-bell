// ゆめいろ旅手帳：電波がなくても開けるようにする仕組み（手帳と同じ考え方）
const CACHE="tabi-v5";
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(["./","./index.html","./icon.png?v=1","../avatar.webp","../face-guide.webp","../face-talk.webp","../face-yay.webp","../face-ask.webp"])).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("tabi-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET")return;
  // スポットの写真（Wikimedia）とクマの絵は、一度見たら保存しておいてすぐ出す
  if(/upload\.wikimedia\.org$/.test(u.hostname)||(u.origin===location.origin&&/\.(jpe?g|png|webp)$/i.test(u.pathname))){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok||res.type==="opaque"){const c=res.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return res})));return}
  if(u.origin!==location.origin)return;
  // 画面は新しいのを取りにいって、3秒来なければ保存してあるのを使う
  const net=fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r});
  e.waitUntil(net.then(()=>{},()=>{}));
  e.respondWith(Promise.race([net.catch(()=>null),new Promise(ok=>setTimeout(()=>ok(null),3000))]).then(r=>r||caches.match(e.request).then(c=>c||net.catch(()=>caches.match("./index.html")))));
});
