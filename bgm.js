/* 🎵 BGM（2026-12-02 本人：アプリ全体で流したい。曲はフリー素材、♪ボタン＋設定で覚える）
   ・曲は bgm.mp3（本人がえらんだフリー素材）。ファイルがないあいだは♪ボタンも設定も出さない
   ・iPhoneは画面をさわるまで音を出せないので、最初にタップしたときに流しはじめる
   ・アプリを閉じる・ほかのアプリに切りかえると止めて、もどったら続きから。占いの動画が鳴っているあいだは小さくする */
(function(){
  const K="yumebell_bgm",SRC="bgm.mp3?v=1",VOL=.32,DUCK=.06;
  const isOn=()=>{try{return localStorage.getItem(K)!=="0"}catch(e){return true}};
  let au=null,unlocked=false,ok=false; /* ok：曲のファイル（bgm.mp3）があるか。ないあいだは♪も設定も出さず、鳴らさない */
  const btn=document.createElement("button");btn.type="button";btn.id="bgmBtn";(document.getElementById("bgmSlot")||document.body).appendChild(btn); /* 「ゆめいろ手帳」の下、verの横 */
  const ui=()=>{const on=isOn();btn.hidden=!ok;const g=document.getElementById("setBgm");if(g)g.hidden=!ok;btn.classList.toggle("off",!on);btn.textContent="♪";btn.setAttribute("aria-label",on?"BGMを止める":"BGMを流す");btn.setAttribute("aria-pressed",on?"true":"false");
    document.querySelectorAll("#sBgm button").forEach(b=>b.classList.toggle("on",b.dataset.v===(on?"1":"0")))};
  const get=()=>{if(!au){au=new Audio(SRC);au.loop=true;au.preload="auto";au.volume=VOL;au.addEventListener("error",()=>{ok=false;ui()})}return au};
  const vidOn=()=>{const v=document.getElementById("fVid");return!!(v&&!v.paused&&!v.ended)};
  /* iPhoneは「タップの中で呼んだ play()」しか音を出させてくれない。成功するまでは、さわるたびにもう一度ためす（2026-12-02 修正：最初の1回で失敗するとずっと鳴らなかった） */
  const play=()=>{if(!ok||!isOn()||document.hidden)return;const a=get();a.volume=vidOn()?DUCK:VOL;if(!a.paused)return;
    const p=a.play();if(p&&p.then)p.then(()=>{unlocked=true},()=>{});else unlocked=true};
  const stop=()=>{if(au)au.pause()};
  const set=on=>{try{localStorage.setItem(K,on?"1":"0")}catch(e){}ui();if(on)play();else stop()};
  btn.addEventListener("click",e=>{e.stopPropagation();set(!isOn())});
  document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#sBgm button");if(b)set(b.dataset.v==="1")});
  const gesture=e=>{if(e.target&&e.target.closest&&e.target.closest("#bgmBtn,#sBgm"))return;if(!unlocked||au&&au.paused)play()};
  ["touchend","click","keydown"].forEach(t=>document.addEventListener(t,gesture,{capture:true,passive:true}));
  document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();else if(unlocked)play()});
  addEventListener("pagehide",stop);
  /* 占いの動画が鳴っているあいだは小さく */
  const v=document.getElementById("fVid");
  if(v){v.addEventListener("play",()=>{if(au)au.volume=DUCK});["pause","ended"].forEach(t=>v.addEventListener(t,()=>{if(au)au.volume=VOL}))}
  /* 曲のファイルがあるときだけ出す（2026-12-02：いまは音源を消してあるので出ない。bgm.mp3 を置けばまた動く） */
  fetch(SRC,{method:"HEAD",cache:"no-store"}).then(r=>{if(!r.ok)return;ok=true;ui()}).catch(()=>{});
  ui();
})();
