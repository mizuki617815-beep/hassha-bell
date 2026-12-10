/* 🎵 BGM（2026-12-02 本人：アプリ全体で流したい。♪ボタン＋設定で覚える）
   ・曲は bgm/ のクラシック10曲。ウィキメディア・コモンズのパブリックドメイン／CC0の録音だけ（クレジット不要）。順番をまぜて、1曲終わったら次へ
   ・曲のファイルがないあいだはミニプレイヤーも設定も出さない
   ・iPhoneは「タップの中で呼んだ play()」しか音を出させてくれないので、鳴るまではさわるたびにためす
   ・ほかのアプリに切りかえたら止めて、もどったら続きから。占いの動画が鳴っているあいだは小さくする */
(function(){
  const K="yumebell_bgm",KV="yumebell_bgm_vol",DUCK=.2,V="?v=3"; /* DUCK：占いの動画のあいだは、えらんだ音量のさらに2割 */ /* v=2：G線上のアリアを新しい録音に入れかえた（2026-12-02） */ /* v=3：アメイジング・グレイスを新しい録音に入れかえた（4分15秒・ほかの曲と同じ音の大きさにそろえた、2026-12-11） */
  const TRACKS=[
    ["moonlight","ベートーヴェン「月光」第1楽章"],["spring1","ヴィヴァルディ「四季」春 第1楽章"],
    ["winter1","ヴィヴァルディ「四季」冬 第1楽章"],["canon","パッヘルベル「カノン」"],["horn1","モーツァルト「ホルン協奏曲第1番」"],
    ["gymnopedie","サティ「ジムノペディ第1番」"],["traumerei","シューマン「トロイメライ」"],["air","バッハ「G線上のアリア」"],["nocturne","ショパン「ノクターン 作品55-1」"],["fantaisie","ショパン「幻想即興曲」"],
    ["joy","ベートーヴェン「歓喜の歌」（第九より）"],["stars","スーザ「星条旗よ永遠なれ」"],["grace","「アメイジング・グレイス」"],
    ["flowers","チャイコフスキー「花のワルツ」"],["pomp","エルガー「威風堂々」第1番"],["newworld","ドヴォルザーク「家路」（新世界より）"],
    ["danube","ヨハン・シュトラウス2世「美しく青きドナウ」"]];
  /* 🔈 音量の上限（2026-12-02 本人：iPhoneの音量がマックスでも一定の大きさにしたい）
     iPhoneは audio.volume を受けつけないので、Web Audio の「音量のつまみ（gain）」を通して小さくする。
     iPhone本体の音量に「かけ算」でかかるので、本体がマックスでも、えらんだ%より大きくはならない */
  const getVol=()=>{let v=30;try{const x=parseInt(localStorage.getItem(KV),10);if(x>=1&&x<=100)v=x}catch(e){}return v};
  let ctx=null,gain=null;
  const level=()=>getVol()/100*(vidOn()?DUCK:1);
  const applyVol=()=>{if(gain&&ctx){gain.gain.setTargetAtTime(level(),ctx.currentTime,.08)}else if(au)au.volume=level()};
  const wire=a=>{if(ctx)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch(e){} /* マナーモードのスイッチで消えないように（iOS 17〜） */
    try{ctx=new AC();const src=ctx.createMediaElementSource(a);gain=ctx.createGain();gain.gain.value=level();src.connect(gain);gain.connect(ctx.destination);a.volume=1}catch(e){ctx=null;gain=null}};
  const isOn=()=>{try{return localStorage.getItem(K)!=="0"}catch(e){return true}};
  /* 順番をまぜる（同じ曲が続かないように、ひとまわりしたらまぜなおす） */
  let order=[],pos=0;
  const mix=()=>{const last=order[order.length-1];order=TRACKS.map((_,i)=>i);for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
    if(order[0]===last&&order.length>1)[order[0],order[1]]=[order[1],order[0]];pos=0};
  mix();
  const cur=()=>TRACKS[order[pos]];
  let au=null,unlocked=false,ok=false,hist=[];
  /* 🎀 ミニプレイヤー（いちばん上、日付の上）：ゆめかわの丸いガラス風。バンザイのファーちゃんがレコードみたいに回る・曲名が流れる・すすみ具合のバー・⏮ ▶/⏸ ⏭（2026-12-02） */
  const IC={prev:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5" width="2.6" height="14" rx="1.3"/><path d="M19 6.2v11.6a1 1 0 0 1-1.55.83L9.3 12.83a1 1 0 0 1 0-1.66l8.15-5.8A1 1 0 0 1 19 6.2z"/></svg>',
    next:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="16.4" y="5" width="2.6" height="14" rx="1.3"/><path d="M5 6.2v11.6a1 1 0 0 0 1.55.83l8.15-5.8a1 1 0 0 0 0-1.66L6.55 5.37A1 1 0 0 0 5 6.2z"/></svg>',
    play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.3v13.4a1.1 1.1 0 0 0 1.68.93l10.4-6.7a1.1 1.1 0 0 0 0-1.86L9.68 4.37A1.1 1.1 0 0 0 8 5.3z"/></svg>',
    pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.6"/><rect x="13.5" y="5" width="4" height="14" rx="1.6"/></svg>'};
  const P=document.getElementById("bgmPlayer");
  /* 天気のカードの「おうち」の横に入る細いメディアバー：回るファーちゃん・ずっと流れる曲名・すすみ具合の線・▶/⏸・⏭（2026-12-02 本人の案） */
  if(P)P.innerHTML=`<span class="bgmDisc" aria-hidden="true"><img src="player-bear.webp?v=1" alt=""></span><span class="bgmMid"><span class="bgmTtl"><span class="bgmTtlIn" id="bgmTtl"></span></span><span class="bgmRow2"><span class="bgmBar" id="bgmBar" aria-hidden="true"><i id="bgmFill"></i></span><button type="button" class="bgmB" id="bgmPrev" aria-label="前の曲">${IC.prev}</button><button type="button" class="bgmB main" id="bgmPlay" aria-label="再生">${IC.play}</button><button type="button" class="bgmB" id="bgmNextP" aria-label="次の曲">${IC.next}</button></span></span>`;
  const $=id=>document.getElementById(id);
  const playing=()=>!!(au&&!au.paused);
  /* 曲名：入りきらないときだけ右から左へ流す（同じ文字を2つならべて、つなぎめなく） */
  let lastTtl="";
  /* 曲名：いつも右から左へ流す（同じ文字を2つならべて、つなぎめなく。はやさは文字の長さで決める） */
  const setTtl=()=>{const t=$("bgmTtl");if(!t)return;const name="♪ "+cur()[1]+(isOn()&&!unlocked?"　タップで再生":"");if(name===lastTtl)return;lastTtl=name;
    t.classList.remove("run");t.innerHTML=`<span>${name}</span><span aria-hidden="true">${name}</span>`;
    requestAnimationFrame(()=>{const w=t.firstChild.getBoundingClientRect().width||120;t.style.setProperty("--mq",Math.max(6,w/28).toFixed(1)+"s");t.classList.add("run")})};
  const ui=()=>{const on=isOn();if(P)P.hidden=!ok;const g=document.getElementById("setBgm");if(g)g.hidden=!ok;
    document.querySelectorAll("#sBgm button").forEach(b=>b.classList.toggle("on",b.dataset.v===(on?"1":"0")));
    const n=document.getElementById("bgmNow");if(n)n.textContent=cur()[1];
    const pl=$("bgmPlay");if(pl){const go=playing();pl.innerHTML=go?IC.pause:IC.play;pl.setAttribute("aria-label",go?"一時停止":"再生");}
    if(P)P.classList.toggle("on",playing());setTtl()};
  const prog=()=>{const f=$("bgmFill"),k=$("bgmKnob");if(!f||!au)return;const r=au.duration>0?Math.min(1,au.currentTime/au.duration):0;f.style.width=(r*100).toFixed(2)+"%";if(k)k.style.left=(r*100).toFixed(2)+"%"};
  const get=()=>{if(!au){au=new Audio("bgm/"+cur()[0]+".mp3"+V);au.preload="auto";au.volume=level();wire(au);au.addEventListener("ended",()=>next(true));
    ["play","pause"].forEach(t=>au.addEventListener(t,ui));au.addEventListener("timeupdate",prog);au.addEventListener("loadedmetadata",prog)}return au};
  const vidOn=()=>{const v=document.getElementById("fVid");return!!(v&&!v.paused&&!v.ended)};
  const play=()=>{if(!ok||!isOn()||document.hidden)return;const a=get();if(ctx&&ctx.state!=="running"){try{ctx.resume()}catch(e){}}applyVol();if(!a.paused)return;
    const p=a.play();if(p&&p.then)p.then(()=>{unlocked=true;ui()},()=>{});else unlocked=true};
  const stop=()=>{if(au)au.pause()};
  const load=()=>{const a=get();a.src="bgm/"+cur()[0]+".mp3"+V;prog();ui()};
  /* 次の曲へ（曲が終わったとき・⏭） */
  function next(auto){hist.push(order[pos]);if(hist.length>20)hist.shift();if(++pos>=order.length)mix();load();if(isOn()&&(unlocked||!auto))play()}
  /* 前の曲へ（3秒より先まで聞いていたら、その曲の最初にもどる） */
  function prev(){if(au&&au.currentTime>3){au.currentTime=0;prog();return}
    if(pos>0)pos--;else if(hist.length){order.unshift(hist.pop());pos=0}else{if(au)au.currentTime=0;return}load();if(isOn())play()}
  /* オンオフ・音量を変えたら、スプレッドシートへ同期（みんな共通・あとから変えたほうが勝ち。2026-12-02 本人：いまは全ユーザー共通） */
  const KA="yumebell_bgm_at",lg=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
  let tsT=0;const touchSync=()=>{try{localStorage.setItem(KA,String(Date.now()))}catch(e){}clearTimeout(tsT);tsT=setTimeout(()=>{try{if(window.ktTouch)window.ktTouch()}catch(e){}},1500)};
  window.bgmForSync=()=>({on:lg(K),vol:lg(KV),at:+lg(KA)||0});
  window.bgmMerge=rb=>{const la=+lg(KA)||0;if(!rb||typeof rb!=="object")return{changed:false,remoteOld:la>0};const ra=+rb.at||0;
    if(ra>la){try{if(rb.on!=null)localStorage.setItem(K,String(rb.on));if(rb.vol!=null)localStorage.setItem(KV,String(rb.vol));localStorage.setItem(KA,String(ra))}catch(e){}if(window.bgmApply)window.bgmApply();return{changed:true,remoteOld:false}}
    return{changed:false,remoteOld:la>ra}};
  const set=on=>{try{localStorage.setItem(K,on?"1":"0")}catch(e){}if(on)play();else stop();ui();touchSync()};
  document.addEventListener("click",e=>{const t=e.target.closest&&e.target;if(!t)return;
    const b=t.closest("#sBgm button");if(b){set(b.dataset.v==="1");return}
    if(t.closest("#bgmNext,#bgmNextP")){if(!isOn())set(true);next(false);return}
    if(t.closest("#bgmPrev")){if(!isOn())set(true);prev();return}
    if(t.closest("#bgmPlay")){set(!playing());return}});
  /* バーをタップ／なぞると、その位置へ */
  const bar=$("bgmBar");
  if(bar){const seek=x=>{if(!au||!(au.duration>0))return;const r=bar.getBoundingClientRect();au.currentTime=Math.max(0,Math.min(1,(x-r.left)/r.width))*au.duration;prog()};
    let drag=false;bar.addEventListener("pointerdown",e=>{drag=true;try{bar.setPointerCapture(e.pointerId)}catch(x){}seek(e.clientX)});
    bar.addEventListener("pointermove",e=>{if(drag)seek(e.clientX)});["pointerup","pointercancel"].forEach(t=>bar.addEventListener(t,()=>{drag=false}));
    bar.addEventListener("keydown",e=>{if(!au)return;if(e.key==="ArrowRight")au.currentTime+=10;else if(e.key==="ArrowLeft")au.currentTime-=10;prog()})}
  /* 設定の音量スライダー */
  const vr=document.getElementById("bgmVol"),vo=document.getElementById("bgmVolOut");
  const vp=()=>{vr.style.setProperty("--p",((vr.value-1)/99*100).toFixed(1)+"%")};
  if(vr){vr.value=getVol();vp();if(vo)vo.textContent=getVol()+"%";vr.addEventListener("input",()=>{try{localStorage.setItem(KV,String(vr.value))}catch(e){}vp();if(vo)vo.textContent=vr.value+"%";applyVol()});vr.addEventListener("change",touchSync)}
  /* 同期でほかの端末の設定が来たとき（app1.js perMerge から） */
  window.bgmApply=()=>{if(vr){vr.value=getVol();vp();if(vo)vo.textContent=getVol()+"%"}applyVol();if(!isOn())stop();ui()};
  const gesture=e=>{if(e.target&&e.target.closest&&e.target.closest("#bgmPlayer,#sBgm,#bgmNext"))return;if(!unlocked||au&&au.paused&&isOn())play()};
  ["touchend","click","keydown"].forEach(t=>document.addEventListener(t,gesture,{capture:true,passive:true}));
  document.addEventListener("visibilitychange",()=>{if(document.hidden)stop();else{if(ctx&&ctx.state!=="running"){try{ctx.resume()}catch(e){}}if(unlocked)play()}});
  addEventListener("pagehide",stop);
  const v=document.getElementById("fVid");
  if(v){["play","pause","ended"].forEach(t=>v.addEventListener(t,applyVol))}
  /* 曲のファイルがあるときだけ出す */
  fetch("bgm/"+TRACKS[0][0]+".mp3"+V,{method:"HEAD",cache:"no-store"}).then(r=>{if(!r.ok)return;ok=true;ui()}).catch(()=>{});
  ui();
})();
