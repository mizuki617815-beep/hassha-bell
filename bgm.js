/* 🎵 BGM（2026-12-02 本人：アプリ全体で流したい。♪ボタン＋設定で覚える）
   ・曲は bgm/ のクラシック10曲。ウィキメディア・コモンズのパブリックドメイン／CC0の録音だけ（クレジット不要）。順番をまぜて、1曲終わったら次へ
   ・曲のファイルがないあいだは♪も設定も出さない
   ・iPhoneは「タップの中で呼んだ play()」しか音を出させてくれないので、鳴るまではさわるたびにためす
   ・ほかのアプリに切りかえたら止めて、もどったら続きから。占いの動画が鳴っているあいだは小さくする */
(function(){
  const K="yumebell_bgm",VOL=.32,DUCK=.06,V="?v=1";
  const TRACKS=[
    ["moonlight","ベートーヴェン「月光」第1楽章"],["spring1","ヴィヴァルディ「四季」春 第1楽章"],["spring2","ヴィヴァルディ「四季」春 第2楽章"],
    ["winter1","ヴィヴァルディ「四季」冬 第1楽章"],["winter2","ヴィヴァルディ「四季」冬 第2楽章"],["clairdelune","ドビュッシー「月の光」"],
    ["gymnopedie","サティ「ジムノペディ第1番」"],["traumerei","シューマン「トロイメライ」"],["air","バッハ「G線上のアリア」"],["nocturne","ショパン「ノクターン 作品55-1」"]];
  const isOn=()=>{try{return localStorage.getItem(K)!=="0"}catch(e){return true}};
  /* 順番をまぜる（同じ曲が続かないように、ひとまわりしたらまぜなおす） */
  let order=[],pos=0;
  const mix=()=>{const last=order[order.length-1];order=TRACKS.map((_,i)=>i);for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
    if(order[0]===last&&order.length>1)[order[0],order[1]]=[order[1],order[0]];pos=0};
  mix();
  const cur=()=>TRACKS[order[pos]];
  let au=null,unlocked=false,ok=false;
  const btn=document.createElement("button");btn.type="button";btn.id="bgmBtn";btn.hidden=true;(document.getElementById("bgmSlot")||document.body).appendChild(btn); /* 「ゆめいろ手帳」の下、verの横 */
  const ui=()=>{const on=isOn();btn.hidden=!ok;const g=document.getElementById("setBgm");if(g)g.hidden=!ok;btn.classList.toggle("off",!on);btn.textContent="♪";btn.setAttribute("aria-label",on?"BGMを止める":"BGMを流す");btn.setAttribute("aria-pressed",on?"true":"false");
    document.querySelectorAll("#sBgm button").forEach(b=>b.classList.toggle("on",b.dataset.v===(on?"1":"0")));
    const n=document.getElementById("bgmNow");if(n)n.textContent=cur()[1]};
  const get=()=>{if(!au){au=new Audio("bgm/"+cur()[0]+".mp3"+V);au.preload="auto";au.volume=VOL;au.addEventListener("ended",()=>next(true))}return au};
  const vidOn=()=>{const v=document.getElementById("fVid");return!!(v&&!v.paused&&!v.ended)};
  const play=()=>{if(!ok||!isOn()||document.hidden)return;const a=get();a.volume=vidOn()?DUCK:VOL;if(!a.paused)return;
    const p=a.play();if(p&&p.then)p.then(()=>{unlocked=true},()=>{});else unlocked=true};
  const stop=()=>{if(au)au.pause()};
  /* 次の曲へ（曲が終わったとき・「次の曲」ボタン） */
  function next(auto){if(++pos>=order.length)mix();const a=get();a.src="bgm/"+cur()[0]+".mp3"+V;ui();if(isOn()&&(unlocked||!auto))play()}
  const set=on=>{try{localStorage.setItem(K,on?"1":"0")}catch(e){}ui();if(on)play();else stop()};
  btn.addEventListener("click",e=>{e.stopPropagation();set(!isOn())});
  document.addEventListener("click",e=>{const t=e.target.closest&&e.target;if(!t)return;const b=t.closest("#sBgm button");if(b){set(b.dataset.v==="1");return}if(t.closest("#bgmNext"))next(false)});
  const gesture=e=>{if(e.target&&e.target.closest&&e.target.closest("#bgmBtn,#sBgm,#bgmNext"))return;if(!unlocked||au&&au.paused)play()};
  ["touchend","click","keydown"].forEach(t=>document.addEventListener(t,gesture,{capture:true,passive:true}));
  document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();else if(unlocked)play()});
  addEventListener("pagehide",stop);
  const v=document.getElementById("fVid");
  if(v){v.addEventListener("play",()=>{if(au)au.volume=DUCK});["pause","ended"].forEach(t=>v.addEventListener(t,()=>{if(au)au.volume=VOL}))}
  /* 曲のファイルがあるときだけ出す */
  fetch("bgm/"+TRACKS[0][0]+".mp3"+V,{method:"HEAD",cache:"no-store"}).then(r=>{if(!r.ok)return;ok=true;ui()}).catch(()=>{});
  ui();
})();
