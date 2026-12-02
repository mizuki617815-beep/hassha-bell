/* 🎵 BGM（2026-12-02 本人：アプリ全体で流したい。曲はフリー素材、♪ボタン＋設定で覚える）
   ・曲は bgm.mp3（本人がえらんだフリー素材）。ファイルがないあいだは♪ボタンも設定も出さない
   ・iPhoneは画面をさわるまで音を出せないので、最初にタップしたときに流しはじめる
   ・アプリを閉じる・ほかのアプリに切りかえると止めて、もどったら続きから。占いの動画が鳴っているあいだは小さくする */
(function(){
  const K="yumebell_bgm",SRC="bgm.mp3?v=1",VOL=.32,DUCK=.06;
  const isOn=()=>{try{return localStorage.getItem(K)!=="0"}catch(e){return true}};
  let au=null,unlocked=false,ok=false;
  const btn=document.createElement("button");btn.type="button";btn.id="bgmBtn";btn.hidden=true;(document.getElementById("bgmSlot")||document.body).appendChild(btn); /* 「ゆめいろ手帳」の下、verの横 */
  const ui=()=>{const on=isOn();btn.classList.toggle("off",!on);btn.textContent=on?"♪":"♪";btn.setAttribute("aria-label",on?"BGMを止める":"BGMを流す");btn.setAttribute("aria-pressed",on?"true":"false");
    document.querySelectorAll("#sBgm button").forEach(b=>b.classList.toggle("on",b.dataset.v===(on?"1":"0")))};
  const get=()=>{if(!au){au=new Audio(SRC);au.loop=true;au.preload="auto";au.volume=VOL}return au};
  const vidOn=()=>{const v=document.getElementById("fVid");return!!(v&&!v.paused&&!v.ended)};
  const play=()=>{if(!ok||!isOn()||!unlocked||document.hidden)return;const a=get();a.volume=vidOn()?DUCK:VOL;const p=a.play();if(p&&p.catch)p.catch(()=>{})};
  const stop=()=>{if(au)au.pause()};
  const set=on=>{try{localStorage.setItem(K,on?"1":"0")}catch(e){}ui();if(on){unlocked=true;play()}else stop()};
  btn.addEventListener("click",e=>{e.stopPropagation();set(!isOn())});
  document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#sBgm button");if(b)set(b.dataset.v==="1")});
  /* 最初のタップで流しはじめる */
  const first=()=>{if(unlocked)return;unlocked=true;play()};
  ["pointerdown","touchend","keydown"].forEach(t=>document.addEventListener(t,first,{capture:true,passive:true}));
  document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();else play()});
  addEventListener("pagehide",stop);
  /* 占いの動画が鳴っているあいだは小さく */
  const v=document.getElementById("fVid");
  if(v){v.addEventListener("play",()=>{if(au)au.volume=DUCK});["pause","ended"].forEach(t=>v.addEventListener(t,()=>{if(au)au.volume=VOL}))}
  /* 曲のファイルがあるときだけ出す */
  fetch(SRC,{method:"HEAD"}).then(r=>{if(!r.ok)return;ok=true;btn.hidden=false;const g=document.getElementById("setBgm");if(g)g.hidden=false;ui();if(unlocked)play()}).catch(()=>{});
  ui();
})();
