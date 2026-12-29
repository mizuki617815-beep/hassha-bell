// ゆめいろ手帳（旧ゆめいろ発車ベル）:電波がなくても開けるようにするための仕組み
// オンラインのときは毎回最新のページを取りに行き、取れなかったときだけ保存しておいたページを使う
const CACHE="yumebell-v206";
const IMG="yumebell-img-v1"; // 絵だけは別の箱に。バージョンを上げても消さない（2026-12-10 renewal：毎回ぜんぶ取り直さないで速く開く）。絵を差し替えるときはファイル名か ?v= を変える
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(["./","./index.html","./style.css?v=20261229f","./app1.js?v=20261228c","./fdata.js?v=20261223a","./tsp.js?v=20261205a","./app2.js?v=20261228c","./app3.js?v=20261228c","./okane.js?v=20261229f","./fm-help.js?v=20261228a","./fm.js?v=20261228a","./shift-ocr-parse.js?v=20261127a","./bgm.js?v=20261214a","./shift-img.js?v=20261228a"])).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==IMG).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.origin!==location.origin)return; // 動画は部分読み込み（Range）になるので、保存しないでそのままネットから
  if(/\.(mp4|webm|mov|mp3|m4a|aac|ogg|wav)$/i.test(u.pathname))return; /* BGMの音も部分読み込みになるので同じ（2026-12-02） */ // 天気や警報などは対象外
  // 絵（jpg・webp・png など）は保存してあればそれを使う。電波が弱くてもすぐ開けるように（2026-11-22）。絵を差し替えるときはファイル名か ?v= を変えてね
  if(/\.(jpe?g|png|webp|gif|svg|ico)$/i.test(u.pathname)){
    e.respondWith(caches.open(IMG).then(x=>x.match(e.request)).then(r=>r||caches.match(e.request)).then(r=>r||fetch(e.request).then(res=>{if(res.ok){const c=res.clone();caches.open(IMG).then(x=>x.put(e.request,c))}return res})));return}
  // ?v= のついた見た目・プログラム（style.css・app*.js・fm.js など）は、中身が変わると ?v= も変わるので、保存してあればそれをすぐ使う（2026-11-30 軽くする）
  if(/(^|&)v=/.test(u.search.slice(1))){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return res})));return}
  // 画面やプログラムは新しいのを取りにいくけど、電波が弱くて3秒たっても来ないときは保存してあるのですぐ開く。
  // 取りにいった新しいのは裏で保存しておくので、次に開いたときに新しくなるよ（2026-11-27）
  const net=fetch(e.request,{cache:"no-cache"}).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r});
  e.waitUntil(net.then(()=>{},()=>{}));
  e.respondWith(Promise.race([net.catch(()=>null),new Promise(ok=>setTimeout(()=>ok(null),3000))])
    .then(r=>r||caches.match(e.request).then(c=>c||net.catch(()=>caches.match("./index.html")))));
});
