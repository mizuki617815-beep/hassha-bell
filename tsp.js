/* 🔮 じっくりタロット（2026-12-01 本人：スプレッド・質問・シャッフルとカットを自分で）
   1日1回。質問を書く → スプレッドをえらぶ → 山を指でなでて混ぜる → 3つの山に分けてカット → 上から順にならべる → 1枚ずつめくる → ファーちゃんの読み解き。
   記録は yumebell_tspread（日ごと）。人ごとの同期は app1.js の perMine / perMerge から spGet / spMerge を呼ぶ。
   app1.js の TAROT・TAROT_UP・TAROT_REV・TAROT_POS・T_NG・nob・tMotes・zBump・perWho・ymd・jstNow・FOFF を使う */
const SP_K="yumebell_tspread";
const SPREADS={
  tf:{nm:"過去・現在・未来",n:3,ds:"いちばん定番。ものごとの流れを見る",h:.44,cw:25,lab:1,
    pos:[["過去","これまでの流れ・きっかけ"],["現在","いまの状況"],["未来","このまま進んだときの流れ"]],
    at:[[17,44],[50,44],[83,44]]},
  ca:{nm:"原因・いま・アドバイス",n:3,ds:"なやみごと向け。どうしたらいいかがわかる",h:.44,cw:25,lab:1,
    pos:[["原因","なやみのもと・きっかけ"],["いま","いまの状況"],["アドバイス","どうしたらいいか"]],
    at:[[17,44],[50,44],[83,44]]},
  hx:{nm:"ヘキサグラム",n:7,ds:"相手の気持ちや、ふたりの関係を見る",h:1.12,cw:19,
    pos:[["過去","これまでの流れ"],["現在","いまの状況"],["近い未来","これから起こりそうなこと"],["対策","どうしたらいいか"],["まわり・相手の気持ち","まわりの人や相手が思っていること"],["自分の気持ち","自分の本当の気持ち"],["最終結果","この先の答え"]],
    at:[[50,10],[82,69],[18,69],[50,90],[18,31],[82,31],[50,50]]},
  cc:{nm:"ケルト十字",n:10,ds:"いちばん本格的。じっくり全体を見る",h:1,cw:16,
    pos:[["いまの状況","いま起きていること"],["障害・試練","じゃまになっていること"],["目標・意識","頭で考えていること・目指すこと"],["心の奥","心の底で感じていること"],["過去","これまでの流れ"],["近い未来","これから起こりそうなこと"],["自分の立場","自分がどう向き合っているか"],["まわりの環境","まわりの人や状況"],["願い・不安","望んでいること・心配なこと"],["最終結果","この先の答え"]],
    at:[[28,50],[44,50],[36,18],[36,82],[9,50],[63,50],[88,87],[88,63],[88,39],[88,15]]}};
const SP_Q={work:["💼 おしごと","今月のおしごとはどうなる？"],love:["💗 ふたり","ふたりの関係をもっとよくするには？"],me:["🌙 わたし","いまのわたしに必要なことは？"]};
/* 🛠 テストモード（このiPhoneだけ）：オンのあいだは別の置き場（yumebell_tspread_test）を使うので、本番の記録・図鑑・シートには入らない */
const SP_TK="yumebell_tspread_test",SP_TEST_K="yumebell_testmode";
const spTest=()=>{try{return localStorage.getItem(SP_TEST_K)==="1"}catch(e){return false}};
const spRead0=k=>{try{const o=JSON.parse(localStorage.getItem(k)||"{}");return o&&typeof o==="object"?o:{}}catch(e){return{}}};
const spGetReal=()=>spRead0(SP_K);
const spGet=()=>spRead0(spTest()?SP_TK:SP_K);
const spSave=(o,quiet)=>{const t=spTest(),ks=Object.keys(o).sort();while(ks.length>60)delete o[ks.shift()];try{localStorage.setItem(t?SP_TK:SP_K,JSON.stringify(o))}catch(e){}
  if(!t&&!quiet&&window.ktTouch&&perWho())try{window.ktTouch()}catch(e){}};
const spRec=day=>spGet()[day]||null;
window.spGet=spGetReal;window.spHas=day=>!!spGetReal()[day];
/* 同期：日ごとに合体。めくった枚数は多いほう、読み解きはあるほう */
window.spMerge=rs=>{let changed=false,remoteOld=false;const o=spGetReal(),r=(rs&&typeof rs==="object")?rs:{};
  for(const d of new Set([...Object.keys(o),...Object.keys(r)])){const a=o[d],b=r[d];
    if(!a&&b){o[d]=b;changed=true}else if(a&&!b)remoteOld=true;
    else if(a&&b){if((+b.o||0)>(+a.o||0)){a.o=b.o;changed=true}else if((+a.o||0)>(+b.o||0))remoteOld=true;
      if(b.rd&&!a.rd){a.rd=b.rd;changed=true}else if(a.rd&&!b.rd)remoteOld=true;
      if(b.ans&&!a.ans){a.ans=b.ans;changed=true}else if(a.ans&&!b.ans)remoteOld=true}}
  if(changed){try{localStorage.setItem(SP_K,JSON.stringify(o))}catch(e){}try{spRender(true)}catch(e){}}
  return{changed,remoteOld}};
const spEsc=t=>String(t==null?"":t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const spNum=i=>"①②③④⑤⑥⑦⑧⑨⑩"[i]||String(i+1);
const spX=c=>(c.r?TAROT_REV:TAROT_UP)[TAROT[c.n][0]];
/* いま見ている日（占いの館の「おととい・きのう・きょう」に合わせる。あしたを占う中は出さない） */
function spDay(){if(typeof FOFF!=="undefined"&&FOFF<0)return null;const d=jstNow();d.setDate(d.getDate()-(typeof FOFF!=="undefined"?FOFF:0));return ymd(d)}
const ST={day:null,step:"",k:"tf",q:"",sel:-1,mix:0,busy:false};

/* ---------- 画面 ---------- */
function spHead(day,sub){const dd=new Date(day+"T00:00:00"),today=day===ymd(jstNow());
  return`<div class="tHead spHead"><span class="tStars">✦ ✧ ✦</span>${spTest()&&today?`<span class="spTestB">🛠 テスト中<button type="button" id="spRedo">🔄 やりなおす</button></span>`:""}<div class="tTtl">🔮 じっくりタロット</div><div class="tSub">${today?(spTest()?"テストモード：記録には残らないよ":"質問を決めて、カードをならべて占うよ（1日1回）"):`${dd.getMonth()+1}/${dd.getDate()}の記録`}</div>${sub||""}</div>`}
function spMini(k){const s=SPREADS[k];
  return`<span class="spMini" style="aspect-ratio:1/${s.h}">${s.at.map(([x,y],i)=>`<i style="left:${(6+x*.88).toFixed(1)}%;top:${(9+y*.82).toFixed(1)}%;width:${(s.cw*.8).toFixed(1)}%${k==="cc"&&i===1?";transform:translate(-50%,-50%) rotate(90deg)":""}"></i>`).join("")}</span>`}
function spFormHtml(day){
  const can=ST.q.trim().length>=2;
  return spHead(day)+`<div class="spBody">
  <div class="spStep"><b>1</b>聞きたいことを書いてね</div>
  <textarea id="spQ" class="spQ" maxlength="80" rows="2" placeholder="例：来月のおしごとはどうなる？">${spEsc(ST.q)}</textarea>
  <div class="spChips">${Object.keys(SP_Q).map(k=>`<button type="button" data-spq="${k}">${SP_Q[k][0]}</button>`).join("")}</div>
  <p class="spHint">ひとつにしぼって聞くと、答えがはっきりするよ</p>
  <div class="spStep"><b>2</b>カードのならべかたをえらんでね</div>
  <div class="spPick" role="radiogroup" aria-label="スプレッド">${Object.keys(SPREADS).map(k=>{const s=SPREADS[k];
    return`<button type="button" role="radio" data-spk="${k}" aria-checked="${ST.k===k}" class="${ST.k===k?"on":""}">${spMini(k)}<span class="spPt"><b>${s.nm.replace(/・/g,"・<wbr>")}</b><small>${s.n}枚・${s.ds}</small></span></button>`}).join("")}</div>
  <button type="button" class="spGo" id="spGo"${can?"":" disabled"}>🔮 カードを混ぜる</button>
  <p class="spHint c">${can?"質問を心に思いうかべながら混ぜてね":"質問を書くと混ぜられるよ"}</p></div>`}
function spShuffleHtml(day){
  return spHead(day,`<div class="spQShow">Q. ${spEsc(ST.q)}</div>`)+`<div class="spTable" id="spTable">
  <div class="spMsg" id="spMsg">質問を思いうかべながら、<br>カードの山を指でぐるぐるなでて混ぜてね</div>
  <div class="spDeck" id="spDeck">${Array.from({length:9},(_,i)=>`<i style="--i:${i}"></i>`).join("")}</div>
  <div class="spMix"><i id="spMixBar"></i></div>
  <button type="button" class="spAuto" id="spAuto">おまかせで混ぜる</button></div>`}
function spCutHtml(day){
  return spHead(day,`<div class="spQShow">Q. ${spEsc(ST.q)}</div>`)+`<div class="spTable" id="spTable">
  <div class="spMsg" id="spMsg">山を3つに分けたよ。<br>ピンときた山をタップしてね</div>
  <div class="spPiles">${[0,1,2].map(i=>`<button type="button" class="spPile" data-pile="${i}" aria-label="${i+1}つめの山">${[0,1,2,3].map(j=>`<i style="--j:${j}"></i>`).join("")}</button>`).join("")}</div>
  <p class="spHint c">えらんだ山をいちばん上にのせて、上から順にならべるよ</p></div>`}
function spLayHtml(day,rc,deal){const s=SPREADS[rc.k],today=day===ymd(jstNow()),open=+rc.o||0,all=open>=s.n;
  const cards=rc.c.map((c,i)=>{const nm=TAROT[c.n][0],f=String(c.n).padStart(2,"0"),[x,y]=s.at[i],on=i<open,nx=i===open;
    const rot=rc.k==="cc"&&i===1;
    return`<div class="spSlot${rot?" x":""}${nx&&today?" next":""}${ST.sel===i&&on?" sel":""}" style="left:${x}%;top:${y}%;width:${s.cw}%${deal?`;animation-delay:${i*.16}s`:""}" data-spi="${i}">
      <div class="fCard spC${on?" flip":""}${c.r?" rev":""}"><div class="fCardIn"><div class="fBack"></div><div class="fFront"><img src="tarot/${f}.webp" alt="${on?nm:""}" loading="lazy"></div></div></div>
      <span class="spNo">${i+1}</span>${s.lab?`<span class="spLab">${s.pos[i][0]}</span>`:""}</div>`}).join("");
  const msg=!today||all?"":`<div class="spMsg sm" id="spMsg">${spMsgTxt(s,open)}</div>`;
  return spHead(day,`<div class="spQShow">Q. ${spEsc(rc.q)}<small>${s.nm}</small></div>`)+`<div class="spTable lay">${msg}
    <div class="spLay${deal?" deal":""}" style="aspect-ratio:1/${s.h}">${cards}</div>
    ${today&&!all&&open<s.n-1?`<button type="button" class="spAuto" id="spAll">のこりをぜんぶめくる</button>`:""}</div>
    <div id="spDet">${spDetHtml(rc)}</div>${all?spListHtml(rc)+spAnsHtml(day,rc)+spReadHtml(day,rc)+`<button type="button" class="fShare spShareB" id="spShare">🖼️ じっくりタロットを画像にする</button>`:""}`}
/* めくりかたの案内：カードの左上の番号の順に、1枚ずつ（光っているカードが次） */
const spMsgTxt=(s,open)=>`カードは<b>番号の順</b>に1枚ずつタップしてめくってね<span class="spNext">つぎは ✦ <b>${spNum(open)} ${s.pos[open][0]}</b>（光ってるカード）</span>`;
function spDetHtml(rc){const s=SPREADS[rc.k],open=+rc.o||0;const i=ST.sel>=0&&ST.sel<open?ST.sel:open-1;if(i<0)return"";
  const c=rc.c[i],nm=TAROT[c.n][0],x=spX(c),rev=!!c.r;
  return`<div class="spDet${rev?" r":""}"><div class="spDetP"><span>${spNum(i)}</span><b>${s.pos[i][0]}</b><small>${s.pos[i][1]}</small></div>
    <div class="spDetN">${nm}<span class="pos${rev?" r":""}">${rev?"逆位置":"正位置"}</span></div>
    <div class="tKw">${x[0].split("・").map(k=>`<i>${k}</i>`).join("")}</div>
    <p>${nob((TAROT_POS[nm]||[])[rev?1:0]||"")}</p>${open>1?`<div class="spDetT">ほかのカードもタップすると見られるよ</div>`:""}</div>`}
function spListHtml(rc){const s=SPREADS[rc.k];
  return`<div class="spList"><div class="spListHd">✦ 出たカード</div>${rc.c.map((c,i)=>{const nm=TAROT[c.n][0];
    return`<button type="button" class="spRow${ST.sel===i?" on":""}" data-spi="${i}"><span class="n">${spNum(i)}</span><span class="p">${s.pos[i][0]}</span><span class="c">${nm}<em class="${c.r?"r":""}">${c.r?"逆":"正"}</em></span><span class="k">${spX(c)[0]}</span></button>`}).join("")}</div>`}
/* 🔮 ファーちゃんのお告げ（結論）：読み解きとは別に、質問への答えを1〜2文（2026-12-02 本人「結論的なのは欲しい」） */
function spAnsHtml(day,rc){const today=day===ymd(jstNow());
  if(rc.ans)return`<div class="spAns" id="spAnsW"><b>🔮 ファーちゃんのお告げ</b><p>${nob(rc.ans)}</p></div>`;
  return`<div id="spAnsW"></div>`}
/* 読み解きが作れなかったわけ（2026-12-05） */
const spErrMsg=()=>{const m=String(ST.rdErr||"");return /429|しすぎ|わく/.test(m)?"きょうはおしゃべりの回数がいっぱいみたい。時間をおいてもう一回たのんでみてね":/noconn/.test(m)?"設定のおうちの温度のURLとパスワードを確かめてね":/混んで/.test(m)?"いまGeminiが混んでるみたい。少し待ってもう一回たのんでみてね":"電波がいいときに、もう一回たのんでみてね"};
function spReadHtml(day,rc){const today=day===ymd(jstNow());
  const body=rc.rd?`<b class="rdL">🧸 ファーちゃんの読み解き</b>${nob(rc.rd)}`:today?(ST.busy?spWaitHtml():`読み解きを作れなかったよ。${spErrMsg()}<button type="button" class="spRetry" id="spRetry">🔮 もう一回読み解いてもらう</button>`):"この日の読み解きはないよ";
  return`<div class="talk tTalk spTalk"><img src="fortune-teller.webp?v=20261127" alt="占い師のクマちゃん"><div class="bubble" id="spRd">${body}</div></div>`}

function spRender(force){const el=document.getElementById("tSp");if(!el)return;const day=spDay();
  if(!day){el.hidden=true;el.innerHTML="";ST.day=null;return}
  const rc=spRec(day),today=day===ymd(jstNow());
  if(!rc&&!today){el.hidden=true;el.innerHTML="";ST.day=day;return}
  if(!force&&ST.day===day&&el.innerHTML&&(ST.step==="shuffle"||ST.step==="cut"||ST.step==="form"&&!rc))return; /* 入力中・混ぜている途中は描きなおさない */
  if(ST.day!==day){ST.sel=-1;ST.step=""}
  ST.day=day;el.hidden=false;
  if(rc){ST.step="lay";el.innerHTML=spLayHtml(day,rc,false);if(today&&(+rc.o||0)>=rc.c.length){if(!rc.rd)spRead(day);else if(!rc.ans)spAns(day)}return}
  ST.step="form";el.innerHTML=spFormHtml(day)}
window.spRender=spRender;

/* ---------- 混ぜる・カット・ならべる ---------- */
function spStartShuffle(){const day=spDay();if(!day||spRec(day))return;ST.step="shuffle";ST.mix=0;const el=document.getElementById("tSp");el.innerHTML=spShuffleHtml(day);
  const deck=document.getElementById("spDeck"),bar=document.getElementById("spMixBar"),cs=[...deck.querySelectorAll("i")];
  let last=null,done=false,raf=0;
  const jig=()=>{cs.forEach(c=>{c.style.transform=`translate(${(Math.random()*44-22).toFixed(0)}px,${(Math.random()*16-8).toFixed(0)}px) rotate(${(Math.random()*40-20).toFixed(0)}deg)`})};
  const add=v=>{if(done)return;ST.mix=Math.min(1,ST.mix+v);bar.style.width=(ST.mix*100).toFixed(0)+"%";if(!raf)raf=requestAnimationFrame(()=>{raf=0;jig()});
    if(ST.mix>=1){done=true;deck.classList.add("ok");cs.forEach(c=>c.style.transform="");const m=document.getElementById("spMsg");if(m)m.innerHTML="よく混ざったよ✦";setTimeout(spStartCut,900)}};
  deck.style.touchAction="none";
  deck.addEventListener("pointerdown",e=>{last=[e.clientX,e.clientY];try{deck.setPointerCapture(e.pointerId)}catch(x){}});
  deck.addEventListener("pointermove",e=>{if(!last)return;const dx=e.clientX-last[0],dy=e.clientY-last[1];last=[e.clientX,e.clientY];add(Math.hypot(dx,dy)/1400)});
  ["pointerup","pointercancel"].forEach(t=>deck.addEventListener(t,()=>{last=null}));
  document.getElementById("spAuto").onclick=e=>{e.target.disabled=true;let k=0;const tm=setInterval(()=>{add(.06);if(++k>20||done)clearInterval(tm)},110)}}
function spStartCut(){const day=spDay();if(!day||spRec(day))return;ST.step="cut";const el=document.getElementById("tSp");el.innerHTML=spCutHtml(day)}
function spCut(i){const day=spDay();if(!day||spRec(day)||ST.step!=="cut")return;ST.step="deal";
  const ps=[...document.querySelectorAll(".spPile")];ps.forEach((p,j)=>{p.disabled=true;p.classList.add(j===i?"pick":"rest")});
  const m=document.getElementById("spMsg");if(m)m.innerHTML="えらんだ山をいちばん上にのせたよ。<br>上から順にならべるね✦";
  /* カードを決める：22枚をまぜて上からn枚。正位置・逆位置も1枚ずつ半々 */
  const s=SPREADS[ST.k],a=new Uint32Array(44);crypto.getRandomValues(a);const deck=[...Array(22).keys()];
  for(let j=21;j>0;j--){const r=a[j]%(j+1);[deck[j],deck[r]]=[deck[r],deck[j]]}
  const rc={q:ST.q.trim().slice(0,80),k:ST.k,c:deck.slice(0,s.n).map((n,j)=>({n,r:a[22+j]%2})),o:0,t:Date.now()};
  const o=spGet();o[day]=rc;spSave(o);if(!spTest()){rc.c.forEach(c=>{try{zBump(c.n)}catch(e){}});try{fZukan()}catch(e){}try{fTarotHist()}catch(e){}}
  setTimeout(()=>{ST.step="lay";ST.sel=-1;el2().innerHTML=spLayHtml(day,rc,true)},1300)}
const el2=()=>document.getElementById("tSp");
function spFlip(i){const day=spDay();const o=spGet(),rc=o[day];if(!rc||day!==ymd(jstNow()))return;const open=+rc.o||0;
  if(i<open){ST.sel=i;spRefresh(day,rc);return}
  if(i!==open){const m=document.getElementById("spMsg");if(m){m.classList.remove("shake");void m.offsetWidth;m.classList.add("shake")}return}
  rc.o=open+1;spSave(o);ST.sel=i;
  const slot=document.querySelector(`.spSlot[data-spi="${i}"]`),c=slot&&slot.querySelector(".fCard");
  if(c){c.classList.add("go","flip");try{tSnd.flip();setTimeout(()=>tSnd.reveal(),350)}catch(e){}slot.classList.remove("next");try{tMotes(slot)}catch(e){}}
  setTimeout(()=>spRefresh(day,rc,rc.o>=rc.c.length),c?650:0)}
function spRefresh(day,rc,end){if(end){el2().innerHTML=spLayHtml(day,rc,false);spRead(day);const d=document.getElementById("spDet");if(d)try{d.scrollIntoView({behavior:"smooth",block:"nearest"})}catch(e){}return}
  const s=SPREADS[rc.k],open=+rc.o||0;
  document.querySelectorAll(".spSlot").forEach(x=>{const j=+x.dataset.spi;x.classList.toggle("sel",j===ST.sel&&j<open);x.classList.toggle("next",j===open);if(j<open){const img=x.querySelector("img");if(img)img.alt=TAROT[rc.c[j].n][0]}});
  document.querySelectorAll(".spRow").forEach(x=>x.classList.toggle("on",+x.dataset.spi===ST.sel));
  const m=document.getElementById("spMsg");if(m&&open<s.n)m.innerHTML=spMsgTxt(s,open);
  const all=document.getElementById("spAll");if(all&&open>=s.n-1)all.remove();
  const d=document.getElementById("spDet");if(d)d.innerHTML=spDetHtml(rc)}
function spOpenAll(){const day=spDay();const o=spGet(),rc=o[day];if(!rc)return;const s=SPREADS[rc.k];let i=+rc.o||0;
  const b=document.getElementById("spAll");if(b)b.remove();
  const step=()=>{if(i>=s.n)return;spFlip(i);i++;if(i<s.n)setTimeout(step,420)};step()}

  /* どんな質問にも合うように（2026-12-02 本人「どんな質問にもある程度対応可能に」）：
     話題ごとの決め打ちはしないで、①質問が何を聞いているか読みとる ②質問に関係の深い位置のカードを選んで中心に読む
     ③逆位置もごまかさない ④最後に質問の形に合わせた答えを1文。カードの説明は切らずに送る（1回500字までなので分けて送る） */
function spCtx(rc){const s=SPREADS[rc.k];
  const lines=rc.c.map((c,i)=>{const nm=TAROT[c.n][0];return`${i+1}【${s.pos[i][0]}＝${s.pos[i][1]}】${nm}の${c.r?"逆位置":"正位置"}（${spX(c)[0]}）${String((TAROT_POS[nm]||[])[c.r?1:0]||"")}`});
  const rule=`【読み解きのルール】
1. まず、質問が何を聞いているか（この先どうなる？・どうしたらいい？・相手の気持ち など）と話題（仕事・お金・ふたり・自分 など）を読みとる。
2. 位置の意味を見て、その質問にいちばん関係の深いカードを3〜4枚えらび、そこを中心に読む（全部のカードを順番に説明しない）。最終結果・未来・アドバイスの位置には必ずふれる。
3. 逆位置やきびしいカードもごまかさず、やさしい言葉で正直に伝える。結果が逆位置なら無理に明るくまとめず「気をつけること」として伝える。
4. カードの意味は送った説明にそって読む（作らない）。
5. 読み解きのあとに「【こたえ】」と書いて、質問の形に合わせた答えを1〜2文・70字くらいではっきり言う。「〜するかな？」なら、なりそうか・時間がかかりそうかを、読み解きでふれたカードの流れといっしょに言う（決まり文句だけで終わらせない）。
6. これは占いの結果なので、ふだんの短い返事より長めでいい（読み解きは3〜5文・200〜300字）。甘いもの・お散歩のしめは、質問に関係あるときだけ。
7. 買い物・ごほうび・課金をすすめる言い方はしない（お金の質問なら、お金の流れや整え方には答えてよい）。`;
  const chunks=[rule];let cur=`【ママの質問】${rc.q}\n【スプレッド】${s.nm}（${s.n}枚）`;
  lines.forEach(l=>{if((cur+"\n"+l).length>480){chunks.push(cur);cur=l}else cur+="\n"+l});chunks.push(cur);
  return chunks.map(t=>({r:"user",t}))}

/* ---------- ファーちゃんの読み解き（GAS→Gemini。質問は80字まで、1行500字の決まりに合わせて分けて送る） ---------- */
async function spRead(day){const rc=spRec(day);if(!rc||rc.rd||ST.busy||day!==ymd(jstNow()))return;
  const box=()=>document.getElementById("spRd");
  if(typeof window.fmGem!=="function"){spRdSet(day);return}
  ST.busy=true;ST.t0=Date.now();{const b=box();if(b)b.innerHTML=spWaitHtml()}spWaitTick();
  const h=spCtx(rc).concat([{r:"model",t:"うん、質問とカードとルール、ぜんぶ見たよ。質問にちゃんと答えるね🧸"}]);
  const q=`ママの質問「${rc.q}」に、ならんだカード全体で答えて。【読み解きのルール】のとおりに、位置の意味にそってカードどうしをつなげて読んでね。占い師らしくやさしく、決めつけすぎない言い方で。前置き・見出し・箇条書き・アプリの案内はなし。最後に【こたえ】をわすれずに。`;
  /* 読み解きとお告げ（【こたえ】）は必ず同じ1回の返事から取り出す。【こたえ】がなければ両方まとめて頼みなおす（2026-12-02：別々に作るとバラバラになるため） */
  /* 2026-12-05：1回エラーが出ただけであきらめていたので、3回までねばる。賢いモデルが遅い・エラーのときは2回目から軽いモデル（lite）で頼む。
     無料わくが切れた（429）ときだけはすぐやめる。ぜんぶ合わせて約2分たったら打ちきり。失敗したらわけを ST.rdErr に入れて「もう一回」ボタンのところに出す */
  let txt="",ans="",keep="",lite=false;ST.rdErr="";
  for(let n=0;n<3;n++){let t="";const t1=Date.now();
    if(n&&Date.now()-ST.t0>110000)break;
    try{t=await window.fmGem(n?q+"（読み解きのあとに【こたえ】を必ず書いて。買い物・ごほうび・課金をすすめる言い方は入れないで）":q,h,"tarot",lite)}
    catch(e){const m=String(e&&e.message||e);ST.rdErr=m;if(/noconn/.test(m)||/429|しすぎ|わく/.test(m))break;lite=true;await new Promise(r=>setTimeout(r,1200));continue}
    if(Date.now()-t1>25000)lite=true;
    const cl=x=>String(x||"").replace(/[*#>`_]/g,"").replace(/\s*\n+\s*/g,"").trim();
    const pr=String(t||"").split(/【\s*(?:こたえ|答え|結論)\s*】/),a0=cl(pr.slice(1).join(""));let b0=cl(pr[0]);
    b0=b0.replace(/^[^。！]{0,50}(について|を)(読んで|みて|占って)いくね[。！]?/,"").trim(); /* 「〜について読んでいくね」の前置きは消す */
    if(b0.length<60||(typeof window.tNg==="function"&&(window.tNg(b0)||window.tNg(a0))))continue;
    if(a0.length>=10){txt=b0;ans=a0;break}
    if(!keep)keep=b0}
  if(!txt&&keep){txt=keep;ans=spLastSent(keep)} /* 3回とも【こたえ】がなければ、読み解きのしめの1文をお告げにする */
  await spWaitDone(!!txt);ST.busy=false;
  if(txt.length>420){const cut=txt.slice(0,420),i=Math.max(cut.lastIndexOf("。"),cut.lastIndexOf("！"));txt=i>100?cut.slice(0,i+1):cut+"…"}
  ans=spAnsCut(ans);
  const o=spGet();if(txt&&o[day]){o[day].rd=txt;if(ans)o[day].ans=ans;spSave(o)}
  spRdSet(day,!!txt);if(ans)spAnsSet(day,true)}
/* ⏳ 読み解きを待つあいだのゲージ：シフトの読みとりと同じ見た目で、占い師のファーちゃんの丸アイコンがバーに乗ってぴょこぴょこ進む（2026-12-02）
   GASは進み具合を返さないので時間で進める（20秒で8割・30秒で9割くらい、95%の手前で待つ）。返事がきたら100%にしてから読み解きに切りかえる */
const spRM=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
const SP_WAIT=["カードをならべて見てるよ…✦","つながりを読んでるよ…✦","質問の答えをさがしてるよ…✦","お告げをまとめてるよ…✦","もうすこし待ってね…✦"];
const spWaitP=()=>.95*(1-Math.exp(-(Date.now()-(ST.t0||Date.now()))/12500));
const spWaitHtml=()=>{const el=Date.now()-(ST.t0||Date.now()),pc=Math.floor(spWaitP()*100);
  return`<div class="spGW"><div class="spWaitT" id="spWaitT">${SP_WAIT[Math.min(SP_WAIT.length-1,Math.floor(el/6000))]}</div><div class="fGWrap"><div class="fGauge"><i id="spGBar" style="width:${pc}%"></i></div><img class="fGBear" id="spGBear" src="fortune-teller.webp?v=20261127" alt="" style="left:calc(${pc}% - 18px)"></div><div class="fGPct" id="spGPct">${pc}%</div></div>`};
function spWaitTick(){clearInterval(ST.wt);let k=0;ST.wt=setInterval(()=>{if(!ST.busy){clearInterval(ST.wt);return}
  const t=document.getElementById("spWaitT"),f=document.getElementById("spGBar"),bb=document.getElementById("spGBear"),pp=document.getElementById("spGPct");if(!f)return;
  const pc=spWaitP()*100,i=Math.min(SP_WAIT.length-1,Math.floor((Date.now()-ST.t0)/6000));
  f.style.width=pc.toFixed(1)+"%";bb.style.left=`calc(${pc.toFixed(1)}% - 18px)`;pp.textContent=Math.floor(pc)+"%";if(t.textContent!==SP_WAIT[i])t.textContent=SP_WAIT[i];
  if(!spRM())bb.classList.toggle("hop",++k%2===0)},260)}
/* 返事がきたら100%にして、ちょっと見せてから切りかえる */
const spWaitDone=ok=>new Promise(r=>{clearInterval(ST.wt);const f=document.getElementById("spGBar"),bb=document.getElementById("spGBear"),pp=document.getElementById("spGPct"),t=document.getElementById("spWaitT");
  if(!f||!ok){r();return}f.style.width="100%";bb.style.left="calc(100% - 18px)";bb.classList.remove("hop");pp.textContent="100%";if(t)t.textContent="読めたよ！🧸✨";setTimeout(r,spRM()?0:650)});
const spAnsCut=a=>{a=String(a||"").trim();if(a.length>110){const c=a.slice(0,110),i=Math.max(c.lastIndexOf("。"),c.lastIndexOf("！"));a=i>20?c.slice(0,i+1):c+"…"}return a};
/* 読み解きのしめの1文（絵文字だけの終わりは前の文にくっつける） */
const spLastSent=t=>{const ss=String(t||"").match(/[^。！？!?]+[。！？!?]*[🧸✦]*/g)||[];return(ss.filter(x=>x.replace(/[🧸✦\s]/g,"").length>=6).pop()||"").trim()};
/* 前に作った分で、読み解きはあるのにこたえがないとき：Geminiで別に作らず、読み解きのしめの1文を出す */
function spAns(day){const rc=spRec(day);if(!rc||!rc.rd||rc.ans)return;const ans=spAnsCut(spLastSent(rc.rd));if(!ans)return;
  const o=spGet();if(o[day]&&!o[day].ans){o[day].ans=ans;spSave(o)}spAnsSet(day,true)}
function spAnsSet(day,anim){const w=document.getElementById("spAnsW"),rc=spRec(day);if(!w||!rc)return;w.outerHTML=spAnsHtml(day,rc);if(anim){const n=document.getElementById("spAnsW");if(n)n.classList.add("tRdIn")}}
function spRdSet(day,anim){const b=document.getElementById("spRd"),rc=spRec(day);if(!b||!rc)return;
  b.innerHTML=spReadHtml(day,rc).replace(/^[\s\S]*?<div class="bubble" id="spRd">/,"").replace(/<\/div><\/div>$/,"");if(anim)b.classList.add("tRdIn")}

/* ---------- 画像にする（ならべたカード・出たカード・読み解き） ---------- */
async function spShare(){const btn=document.getElementById("spShare");if(!btn||btn.dataset.busy)return;const day=spDay(),rc=spRec(day);if(!rc)return;
  btn.dataset.busy="1";const old=btn.textContent;btn.textContent="作ってるよ…✦";
  try{const s=SPREADS[rc.k],W=720,P=40,F="'Hiragino Maru Gothic ProN','Hiragino Sans',sans-serif";
    const load=src=>new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=rej;im.src=src});
    const imgs=await Promise.all(rc.c.map(c=>load(`tarot/${String(c.n).padStart(2,"0")}.webp`).catch(()=>null)));
    const cv0=document.createElement("canvas").getContext("2d");
    const wrap=(t,font,mw)=>{cv0.font=font;const out=[];let cur="";for(const ch of String(t)){if(cv0.measureText(cur+ch).width>mw&&cur&&!/[。、！？!?」』）)…ー〜ぁぃぅぇぉっゃゅょァィゥェォッャュョ]/.test(ch)){out.push(cur);cur=ch}else cur+=ch} /* 句読点や小さい字だけが次の行に落ちないように */if(cur)out.push(cur);return out};
    const qL=wrap("Q. "+rc.q,`800 26px ${F}`,W-P*2-40).slice(0,3);
    const LW=W-P*2,LH=Math.round(LW*s.h),cw=LW*s.cw/100,ch=cw*380/360;
    const rdL=rc.rd?wrap(rc.rd,`500 21px ${F}`,W-P*2-150):[],anL=rc.ans?wrap(rc.ans,`800 23px ${F}`,W-P*2-48):[];
    const listH=rc.c.length*44;
    const H=200+qL.length*36+30+LH+(s.lab?34:10)+40+listH+30+(anL.length?anL.length*34+78:0)+(rdL.length?Math.max(130,rdL.length*33+70):0)+70;
    const cv=document.createElement("canvas");cv.width=W;cv.height=H;const g=cv.getContext("2d");
    const rr=(x,y,w,h,r)=>{g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h)};
    const gr=g.createLinearGradient(0,0,0,H);gr.addColorStop(0,"#241d4d");gr.addColorStop(.55,"#3a2f70");gr.addColorStop(1,"#5b4c9c");g.fillStyle=gr;g.fillRect(0,0,W,H);
    let sd=7;const rnd=()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648};
    g.fillStyle="#fff";for(let i=0;i<90;i++){g.globalAlpha=.2+rnd()*.6;g.beginPath();g.arc(rnd()*W,rnd()*H,rnd()*1.6+.5,0,7);g.fill()}g.globalAlpha=1;
    g.strokeStyle="rgba(232,207,142,.55)";g.lineWidth=2;rr(14,14,W-28,H-28,26);g.stroke();
    const dd=new Date(day+"T00:00:00");
    g.textAlign="center";g.fillStyle="#e8cf8e";g.font=`800 38px ${F}`;g.fillText("🔮 じっくりタロット",W/2,84);
    g.fillStyle="#d9cdf8";g.font=`600 21px ${F}`;g.fillText(`${dd.getFullYear()}/${dd.getMonth()+1}/${dd.getDate()}（${"日月火水木金土"[dd.getDay()]}）・${s.nm}`,W/2,124);
    let y=158;const qh=qL.length*36+28;g.fillStyle="rgba(255,255,255,.08)";rr(P+20,y,W-P*2-40,qh,18);g.fill();g.strokeStyle="rgba(232,207,142,.55)";g.lineWidth=1.5;g.stroke();
    g.fillStyle="#fff";g.font=`800 26px ${F}`;qL.forEach((l,i)=>g.fillText(l,W/2,y+40+i*36));y+=qh+30;
    /* ならべたカード */
    const oy=y;rc.c.forEach((c,i)=>{const [px,py]=s.at[i],cx=P+LW*px/100,cy=oy+LH*py/100,im=imgs[i];
      g.save();g.translate(cx,cy);if(rc.k==="cc"&&i===1)g.rotate(Math.PI/2);if(c.r)g.rotate(Math.PI);
      g.shadowColor="rgba(10,5,40,.5)";g.shadowBlur=12;g.shadowOffsetY=4;g.fillStyle="#fbf5e9";rr(-cw/2,-ch/2,cw,ch,8);g.fill();g.shadowColor="transparent";
      if(im){g.save();rr(-cw/2,-ch/2,cw,ch,8);g.clip();g.drawImage(im,-cw/2,-ch/2,cw,ch);g.restore()}
      g.strokeStyle="rgba(214,180,110,.95)";g.lineWidth=1.5;rr(-cw/2,-ch/2,cw,ch,8);g.stroke();g.restore();
      const bx=rc.k==="cc"&&i===1?cx+ch/2-4:cx-cw/2+4,by=rc.k==="cc"&&i===1?cy+cw/2-4:cy-ch/2+4;
      g.fillStyle="#e8cf8e";g.beginPath();g.arc(bx,by,15,0,7);g.fill();g.fillStyle="#3a2a10";g.font=`900 17px ${F}`;g.fillText(String(i+1),bx,by+6);
      if(s.lab){g.fillStyle="#e8cf8e";g.font=`800 21px ${F}`;g.fillText(s.pos[i][0],cx,cy+ch/2+30)}});
    y=oy+LH+(s.lab?34:10)+20;
    /* 出たカード */
    g.textAlign="left";rc.c.forEach((c,i)=>{const nm=TAROT[c.n][0],ly=y+i*44;
      g.fillStyle="rgba(255,255,255,.06)";rr(P,ly,W-P*2,38,10);g.fill();
      g.fillStyle="#e8cf8e";g.font=`900 19px ${F}`;g.fillText(spNum(i),P+12,ly+26);
      g.fillStyle="#cfc3ee";g.font=`700 18px ${F}`;g.fillText(s.pos[i][0],P+44,ly+26);
      g.fillStyle="#fff";g.font=`800 20px ${F}`;g.fillText(`${nm}（${c.r?"逆":"正"}）`,P+230,ly+26);
      g.fillStyle="#d9cdf8";g.font=`600 17px ${F}`;const kw=spX(c)[0];g.textAlign="right";g.fillText(kw.length>12?kw.slice(0,12)+"…":kw,W-P-12,ly+26);g.textAlign="left"});
    y+=listH+30;
    /* こたえ */
    if(anL.length){const bh=anL.length*34+58;g.fillStyle="rgba(232,207,142,.16)";rr(P,y,W-P*2,bh,20);g.fill();g.strokeStyle="rgba(232,207,142,.8)";g.lineWidth=1.5;g.stroke();
      g.fillStyle="#e8cf8e";g.font=`800 19px ${F}`;g.fillText("🔮 ファーちゃんのお告げ",P+24,y+34);
      g.fillStyle="#fff";g.font=`800 23px ${F}`;anL.forEach((l,i)=>g.fillText(l,P+24,y+70+i*34));y+=bh+20}
    /* 読み解き */
    if(rdL.length){const bh=Math.max(130,rdL.length*33+70);g.fillStyle="#fffaf2";rr(P+120,y,W-P*2-120,bh,22);g.fill();
      g.fillStyle="#9b7cf0";g.font=`800 19px ${F}`;g.fillText("🧸 ファーちゃんの読み解き",P+140,y+36);
      g.fillStyle="#3b3150";g.font=`500 21px ${F}`;rdL.forEach((l,i)=>g.fillText(l,P+140,y+70+i*33));
      try{const im=await load("fortune-teller.webp?v=20261127");g.save();g.beginPath();g.arc(P+52,y+bh-52,52,0,7);g.clip();g.drawImage(im,P,y+bh-104,104,104);g.restore()}catch(e){}
      y+=bh}
    g.textAlign="right";g.fillStyle="rgba(255,255,255,.65)";g.font=`600 16px ${F}`;g.fillText("ゆめいろ手帳",W-P,H-30);
    const blob=await new Promise(r=>cv.toBlob(r,"image/png"));const file=new File([blob],`jikkuri-tarot-${day}.png`,{type:"image/png"});
    if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]})}catch(e){}}
    else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
  }catch(e){}
  delete btn.dataset.busy;btn.textContent=old}

/* ---------- これまでの占い（カレンダーの詳細）に出す ---------- */
window.spHistHtml=day=>{const rc=spGetReal()[day];if(!rc)return"";const s=SPREADS[rc.k];if(!s)return"";
  return`<div class="spHist"><div class="spHistHd">🔮 じっくりタロット<small>${s.nm}</small></div><div class="spHistQ">Q. ${spEsc(rc.q)}</div>
    <div class="spHistC">${rc.c.slice(0,+rc.o||0).map((c,i)=>`<span><img class="${c.r?"rev":""}" src="tarot/${String(c.n).padStart(2,"0")}.webp" alt="" loading="lazy"><small>${s.pos[i][0]}</small><b>${TAROT[c.n][0]}</b></span>`).join("")}</div>
    ${rc.ans?`<div class="spHistA">🔮 ${nob(rc.ans)}</div>`:""}${rc.rd?`<div class="spHistR">🧸 ${nob(rc.rd)}</div>`:""}</div>`};

/* ---------- 操作 ---------- */
document.addEventListener("input",e=>{if(e.target.id!=="spQ")return;ST.q=e.target.value;const g=document.getElementById("spGo"),can=ST.q.trim().length>=2;if(g){g.disabled=!can;const h=g.nextElementSibling;if(h)h.textContent=can?"質問を心に思いうかべながら混ぜてね":"質問を書くと混ぜられるよ"}});
document.addEventListener("click",e=>{const t=e.target;if(!t.closest||!t.closest("#tSp"))return;
  const qb=t.closest("[data-spq]");if(qb){ST.q=SP_Q[qb.dataset.spq][1];const a=document.getElementById("spQ");if(a){a.value=ST.q;a.dispatchEvent(new Event("input",{bubbles:true}))}return}
  const kb=t.closest("[data-spk]");if(kb){ST.k=kb.dataset.spk;document.querySelectorAll("[data-spk]").forEach(x=>{const on=x.dataset.spk===ST.k;x.classList.toggle("on",on);x.setAttribute("aria-checked",on)});return}
  if(t.closest("#spGo")){if(ST.q.trim().length>=2)spStartShuffle();return}
  const pb=t.closest("[data-pile]");if(pb){spCut(+pb.dataset.pile);return}
  if(t.closest("#spAll")){spOpenAll();return}
  if(t.closest("#spRetry")){spRead(spDay());return}
  if(t.closest("#spRedo")){if(!spTest())return;const day=spDay(),o=spGet();delete o[day];spSave(o);ST.step="";ST.sel=-1;ST.busy=false;spRender(true);return}
  if(t.closest("#spShare")){spShare();return}
  const sl=t.closest("[data-spi]");if(sl){const day=spDay(),rc=spRec(day);if(!rc)return;const i=+sl.dataset.spi,open=+rc.o||0;
    if(i<open){ST.sel=i;spRefresh(day,rc);if(sl.classList.contains("spRow")){const d=document.getElementById("spDet");if(d)try{d.scrollIntoView({behavior:"smooth",block:"nearest"})}catch(x){}}}
    else spFlip(i)}});
/* 設定のテストモード */
function spTestUI(){document.querySelectorAll("#sTest button").forEach(b=>b.classList.toggle("on",b.dataset.v===(spTest()?"1":"0")))}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#sTest button");if(!b)return;try{localStorage.setItem(SP_TEST_K,b.dataset.v)}catch(x){}spTestUI();ST.step="";ST.sel=-1;spRender(true)});
spTestUI();
spRender(true);
