// ===== 💰 おかね（記録室の4つ目のタブ、2026-12-28） =====
// 月に1回の金額（銀行・定期・SBIの株/投信/預り金・イーサリアム）と、配当・優待の「もらえるカレンダー」。
// データは端末内 yumebell_okane。記録室と同じ同期（data.rec.ok）でシートにも入る（本人の希望）。Apps Script の変更なし。
// 公開リポジトリなので、金額・会社の名前・株数をここに書かない（初期値もからっぽ）。口座番号の欄は作らない。
// OK.m={"2026-12":{bk,td,ca,fu,st,et,u}} ／ OK.h={id:{n,sh,dv,dm[],g,gm[],from,u,del}} ／ OK.c={"id|2026-12|d か g か h":{on,u}}
// OK.p＝打った株価 {id:{v,d:打った日,u}}（2026-12-29 から同期する）
// h の cd＝証券コード・bp＝買った値段（1株）。cd がある株は「いまの株価」（invest-jp.net の株価ボード）に出る
// もう1つの優待は g2・gm2（印は h）。銘柄ごとの内訳は m の d=[{k:"st"か"fu",n,v:金額,g:増えた分}]、いつの値段かは dn
(function(){
const KEY="yumebell_okane",P2=n=>String(n).padStart(2,"0"),$o=id=>document.getElementById(id);
const CAT=[["bk","銀行",""],["td","定期預金",""],["ca","預り金","SBI"],["fu","投資信託","SBI"],["st","株","SBI"],["et","イーサリアム",""]];
const COL=["#8a63e8","#e0559a","#2f9fd8","#c98a1b","#1fa98a","#d4583a"]; // 画像用。画面の色は style.css の --ok1〜6
const ESC=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const obj=x=>x&&typeof x==="object"&&!Array.isArray(x)?x:{};
const norm=x=>{x=obj(x);return{m:obj(x.m),h:obj(x.h),c:obj(x.c),p:obj(x.p)}};
let OK;try{OK=norm(JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){OK=norm({})}
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(OK));return true}catch(e){return false}};
const touch=()=>{const r=store();if(window.ktTouch)window.ktTouch();return r};
const live=e=>e&&!e.del,Y=v=>`¥${Math.round(+v||0).toLocaleString()}`,sg=v=>`${v<0?"−":"＋"}¥${Math.abs(Math.round(v)).toLocaleString()}`;
const num=s=>{const t=String(s??"").replace(/[０-９]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace(/[^\d.]/g,"");return t===""?"":Math.round(+t||0)};
const nowK=()=>ymd(jstNow()).slice(0,7),addK=(k,n)=>{const[y,m]=k.split("-").map(Number),t=y*12+m-1+n;return`${Math.floor(t/12)}-${P2(t%12+1)}`};
const jm=k=>`${+k.slice(0,4)}年${+k.slice(5)}月`,sum=e=>CAT.reduce((a,c)=>a+(+e[c[0]]||0),0);
const keys=()=>Object.keys(OK.m).filter(k=>live(OK.m[k])&&k<=nowK()).sort();
const prevOf=k=>keys().filter(x=>x<k).pop();
const reg=()=>Object.keys(OK.h).filter(i=>live(OK.h[i])).map(i=>({id:i,...OK.h[i]}));
const holds=()=>reg().filter(h=>h.t!=="fu"),funds=()=>reg().filter(h=>h.t==="fu"); // 投資信託は h に t:"fu" で入れる：{t,n,cd:協会コード,q:口数,c:買った合計}

// ---- 同期（記録室の recForSync／recMerge から） ----
window.okForSync=()=>OK;
window.okMerge=X=>{const out={changed:false,remoteOld:false};X=norm(X);
  for(const t of["m","h","c","p"])for(const k of new Set([...Object.keys(OK[t]),...Object.keys(X[t])])){const a=OK[t][k],b=obj(X[t][k]),au=a?(+a.u||0):-1,bu=X[t][k]?(+b.u||0):-1;
    if(bu>au){OK[t][k]=b;out.changed=true}else if(au>bu)out.remoteOld=true}
  if(out.changed)store();return out};

// ---- 📷 SBI証券Plus の「資産残高」のスクショを読む（このiPhoneの中だけ。画像も数字もどこにも送らない） ----
// 読んだ文字 → {st,fu,cash,sweep,total,past}。商品ごとの見出しのあと、最初に出てくる金額を使う（損益・前日比・％の行はとばす）
const SEC=[["fu",/投資信[託話]/],["st",/国内株/],["cash",/預.?金.?円/],["sweep",/専用銀行|銀行口座/]];
const yen=l=>{const m=l.replace(/\d+[.,]?\d*[%％]/g,"").match(/[-−–]?\d[\d.,]{2,}\d|[-−–]?\d+(?=円)/);if(!m)return null;const v=+m[0].replace(/[^\d]/g,"");return/^[-−–]/.test(m[0])?-v:v};
function okParse(text){const o={},L=String(text||"").split(/\n+/).map(l=>l.replace(/\s+/g,"")).filter(Boolean);let cur=null;
  o.past=L.some(l=>/\d{4}\/\d+\/\d+時点/.test(l));
  for(const l of L){if(/ご注意|注意事項/.test(l))break;
    const hit=SEC.filter(([,r])=>r.test(l));
    if(hit.length>1){cur=null;continue}                       // 円グラフの下の色の説明
    if(hit.length===1&&!(cur&&cur!==hit[0][0]&&/預金|残高/.test(l)&&!/口座/.test(l))){cur=hit[0][0];continue}
    if(/損益|前日|前月|時点|更新|\d{4}\/\d/.test(l)||/^\d{1,2}:\d\d/.test(l))continue;
    const v=yen(l);if(v===null)continue;
    if(cur){if(o[cur]===undefined)o[cur]=v}else if(o.total===undefined&&/,/.test(l)&&Math.abs(v)>=1000)o.total=v}
  return o}
// 1文字ちがいくらいまでの読みまちがいか（1文字よけい・1文字ちがいなど）
const near=(a,b)=>{a=String(Math.abs(a));b=String(Math.abs(b));const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]<=1};
// 合計と足し算を照らし合わせる。1か所だけの読みまちがいなら、合計から逆算して直す
function okCheck(o){const K=["fu","st","cash","sweep"].filter(k=>o[k]!==undefined),r={...o,ok:false};if(!K.length||o.total===undefined)return r;
  const T=x=>K.reduce((a,k)=>a+x[k],0);if(T(r)===r.total){r.ok=true;return r}
  const c=[];for(const k of K){const v=r.total-(T(r)-r[k]);if((k==="cash"||v>=0)&&near(v,r[k]))c.push([k,v])}
  if(c.length===1){r[c[0][0]]=c[0][1];r.ok=true}return r}
window.okRead={okParse,okCheck};
let reading=false;
async function readShots(files,at){if(reading||!files.length)return;reading=true;const bt=()=>$o("okShotT"),say2=t=>{if(bt())bt().textContent=t};let w;
  try{say2("読む準備をしてるよ…");const T=await window.siOCR.loadT();w=await T.createWorker("jpn",1,{logger:m=>{if(m&&m.status==="recognizing text")say2(`読んでるよ… ${Math.round((m.progress||0)*100)}%`)}});
    let o={},past=false;for(const f of files){const im=await window.siOCR.toGray(f),q=okParse((await w.recognize(im.c)).data.text);if(q.past){past=true;continue}o={...q,...Object.fromEntries(Object.entries(o).filter(([,v])=>v!==undefined))}}
    if(mode!=="in"||inK!==at||!dr)return;
    const r=okCheck(o),n=["fu","st","cash","sweep"].filter(k=>r[k]!==undefined).length;
    if(!n){shot={ok:false,t:past?"「過去の資産推移」の画面みたい。「最新の資産残高」のほうを撮ってね":"金額が見つからなかったよ。SBI証券Plusの「資産残高」の画面を撮ってね"};return}
    if(r.st!==undefined)dr.st=r.st;if(r.fu!==undefined)dr.fu=r.fu;
    const ca=(r.cash||0)+(r.sweep||0),hasC=r.cash!==undefined||r.sweep!==undefined;if(hasC&&ca>=0)dr.ca=ca;
    dirty=true;
    shot=r.ok&&ca>=0?{ok:true,t:"SBI証券の3つを入れたよ。Plusの合計ともぴったり！ よかったら下の「保存する」を押してね"}
      :{ok:false,t:"読めたぶんだけ入れたよ。Plusの合計と合わないので、数字を見くらべてね。投資信託からスィープ専用銀行口座まで、ぜんぶ写っているとうまく読めるよ"}
  }catch(e){shot={ok:false,t:navigator.onLine===false?"はじめて使うときは電波が必要だよ。つながるところでもう一度ためしてね":"うまく読めなかったよ。もう一度ためすか、手で入れてね"}}
  finally{reading=false;if(w)try{await w.terminate()}catch(e){}if(mode==="in"&&inK===at)redraw()}}

// ---- 画面 ----
let mode="see",inK=null,dr=null,dirty=false,ed=null,calK=null,msg="",shot=null,redraw=()=>{};
// その月にもらえるもの
function evs(k){const m=+k.slice(5),o=[];
  for(const h of holds()){if(h.from&&k<h.from)continue;
    if((h.dm||[]).includes(m))o.push({c:`${h.id}|${k}|d`,i:"🪙",t:`${h.n}の配当`,s:+h.dv?`${Y(h.dv/h.dm.length)}くらい（税引き前）`:"",});
    if(h.g&&(h.gm||[]).includes(m))o.push({c:`${h.id}|${k}|g`,i:"🎁",t:`${h.n}の優待`,s:h.g});
    if(h.g2&&(h.gm2||[]).includes(m))o.push({c:`${h.id}|${k}|h`,i:"🎁",t:`${h.n}の優待`,s:h.g2})}
  return o}
const got=c=>!!(OK.c[c]&&OK.c[c].on);
function nextK(){let k=nowK();for(let i=0;i<13;i++,k=addK(k,1))if(evs(k).length)return k;return nowK()}
const bear=t=>`<div class="recBear"><img src="rec-bear.webp" alt=""><div>${t}</div></div>`;
function say(k,p){if(msg)return msg;
  if(!k)return"ここは、おかねをまとめて見られるお部屋だよ💰 まずは今月の金額を入れてみてね";
  if(k<nowK())return`${+nowK().slice(5)}月の金額がまだみたい。ゆっくりで大丈夫だよ、時間のあるときに入れてね🧸`;
  if(!p)return"1か月目の記録だよ📚 来月から、どれくらい変わったかも見られるよ";
  const d=sum(OK.m[k])-sum(OK.m[p]);
  return d>0?"前よりふえてるよ！ママがこつこつ続けてきたおかげだね✨":d<0?"少しへった月もあるよね。値段は波みたいに動くから、あわてなくて大丈夫だよ🧸":"前と同じだね。ちゃんと守れてるよ🧸"}
function band(e){const T=sum(e);if(!T)return"";
  return`<div class="okBand">${CAT.map((c,i)=>+e[c[0]]?`<i style="flex:${+e[c[0]]};background:var(--ok${i+1})"></i>`:"").join("")}</div><div class="okLeg">${CAT.map((c,i)=>{if(!+e[c[0]])return"";const D=its(e,c[0]),row=`<i style="background:var(--ok${i+1})"></i><span>${c[1]}${c[2]?`<em>${c[2]}</em>`:""}${D.length?`<u>内訳</u>`:""}</span><b>${Y(e[c[0]])}</b><small>${pct(e[c[0]],T)}</small>`;
    return D.length?`<details><summary>${row}</summary>${D.map(x=>`<p><span>${ESC(x.n)}</span><b>${Y(x.v)}</b>${gn(x.g,x.v-(+x.g||0))}</p>`).join("")}</details>`:`<div>${row}</div>`}).join("")}</div>${gainBox(e)}`}
const its=(e,k)=>(Array.isArray(e.d)?e.d:[]).filter(x=>x&&x.k===k);
const gp=(g,c)=>{if(!(c>0))return"";const p=g/c*100;return`${Math.abs(p)<.005?"±":p>0?"＋":"−"}${Math.abs(p).toFixed(Math.abs(p)<1?2:1)}%`}; // 増減の%（c＝もとの金額）
const gn=(g,c)=>`<small class="${g>0?"recUp":g<0?"recDown":""}">${g>0?"▲":g<0?"▼":""}${sg(+g||0)}${gp(+g||0,c)?`（${gp(+g||0,c)}）`:""}</small>`;
function gainBox(e){const D=[...its(e,"st"),...its(e,"fu")];if(!D.length)return"";const g=D.reduce((a,x)=>a+(+x.g||0),0),c=D.reduce((a,x)=>a+(+x.v||0),0)-g;
  return`<div class="okSbi"><span>買ったときから${e.dn?`<br><small>${ESC(e.dn)}</small>`:""}</span><b class="${g<0?"recDown":"recUp"}">${sg(g)}<small>${gp(g,c)}</small></b></div>`}
const pct=(v,T)=>{const p=v/T*100;return p>0&&p<1?"1%未満":Math.round(p)+"%"};
const sbi=e=>(+e.ca||0)+(+e.fu||0)+(+e.st||0);
const diffOf=(k,p)=>{if(!p)return"";const d=sum(OK.m[k])-sum(OK.m[p]),w=addK(p,1)===k?"先月":`${+p.slice(5)}月`;return d?`<div class="okDf ${d>0?"recUp":"recDown"}">${d>0?"▲":"▼"} ${w}より ${sg(d)}</div>`:`<div class="okDf">${w}と同じ</div>`};
const mans=v=>v>=1e8?`${(v/1e8).toFixed(2)}億`:v>=1e7?`${Math.round(v/1e4).toLocaleString()}万`:`${(v/1e4).toFixed(1)}万`;
function drawSee(){const ks=keys(),k=ks[ks.length-1],p=k&&prevOf(k),cur=nowK();
  let h=bear(say(k,p));
  if(k){const e=OK.m[k];h+=`<div class="recBox"><small class="okS">資産の合計（${jm(k)}）</small><div class="okBig">${Y(sum(e))}</div>${diffOf(k,p)}${band(e)}${sbi(e)?`<div class="okSbi"><span>SBI証券の合計</span><b>${Y(sbi(e))}</b></div>`:""}</div>`}
  h+=`<button class="recSave" id="okIn">✏️ ${live(OK.m[cur])?"今月の金額を直す":"今月の金額を入れる"}</button>`;
  if(ks.length>1){const ms=Array.from({length:6},(_,i)=>addK(k,i-5)),mx=Math.max(...ms.map(x=>live(OK.m[x])?sum(OK.m[x]):0))||1;
    h+=`<div class="recBox"><div class="bt">📈 月ごとの合計</div><div class="recBars">${ms.map(x=>{const e=live(OK.m[x])?OK.m[x]:null,v=e?sum(e):0;return`<div class="c"${e?` data-okm="${x}"`:""}><div class="v">${e?mans(v):"—"}</div><div class="b${e?"":" none"}" style="height:${e?Math.max(2,v/mx*70):2}px"></div><div class="l">${+x.slice(5)}月</div></div>`}).join("")}</div><div class="recNote">棒をタップすると、その月の金額を見たり直したりできるよ</div></div>`}
  h+=drawBoard()+drawFunds()+drawCal()+drawHold();
  if(k)h+=`<button class="okOut" id="okImg">🖼 1枚の画像にする</button>`;
  return h}
function drawCal(){if(!holds().length)return"";if(!calK)calK=nextK();const y=calK.slice(0,4),cur=nowK(),L=evs(calK);
  return`<div class="recBox" id="okCalB"><div class="bt">🗓 もらえるカレンダー</div><div class="recNav"><button id="okYp" aria-label="前の年">‹</button><div>${y}年</div><button id="okYn" aria-label="次の年">›</button></div>
  <div class="okCal">${Array.from({length:12},(_,i)=>{const k=`${y}-${P2(i+1)}`,v=evs(k),all=v.length&&v.every(x=>got(x.c));return`<button data-okc="${k}" class="${v.length?"has":""}${k===calK?" sel":""}" aria-label="${i+1}月${v.length?`、${v.length}件`:""}"><small${k===cur?' class="now"':""}>${i+1}月</small><span>${all?"✅":[...new Set(v.map(x=>x.i))].join("")||"・"}</span></button>`}).join("")}</div>
  <div class="recSub">${+calK.slice(5)}月にもらえるもの</div>${L.length?L.map(x=>`<div class="okEv"><span>${x.i}</span><div><b>${ESC(x.t)}</b>${x.s?`<small>${ESC(x.s)}</small>`:""}</div><button data-okg="${ESC(x.c)}" class="${got(x.c)?"ok":""}" aria-pressed="${got(x.c)}">${got(x.c)?"✅ 届いた":"まだ"}</button></div>`).join(""):`<div class="recNote">この月はないよ</div>`}</div>`}
// ---- 📈 いまの株価（invest-jp.net の無料ブログパーツ「株価ボード」。1ページに1つだけ・「ストチャ」の表示は消さない） ----
// よそのコードなので、sandbox の中（手帳の保存データにさわれない場所）で、配られた形のまま動かす。中の数字は手帳からは読めない
const CD=/^[0-9][0-9A-Z]{3}$/,PK="yumebell_okpr",prOf=id=>live(OK.p[id])?OK.p[id]:{};
// 前の版が端末内だけに覚えた株価を、同期するほう（OK.p）へ1回だけ移す
function prMove(){let o;try{o=localStorage.getItem(PK)}catch(e){return}if(!o)return;try{for(const[k,x]of Object.entries(obj(JSON.parse(o))))if(!OK.p[k]&&obj(x).v)OK.p[k]={v:x.v,d:x.d||"",u:Date.now()}}catch(e){}if(touch())try{localStorage.removeItem(PK)}catch(e){}}
const bds=()=>holds().filter(h=>CD.test(h.cd||"")).slice(0,23),yen1=v=>(+v).toLocaleString(undefined,{maximumFractionDigits:2});
const dec=s=>{const t=String(s??"").replace(/[０-９．]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace(/[^\d.]/g,"");return t===""||!Number.isFinite(+t)?"":Math.round(+t*100)/100};
// 色は配布ページでえらべる5つの設定だけを、手帳の明るさに合わせて変える（字の形と大きさは変えられない）
const bdCol=()=>{const c=document.body.classList.contains("dark")?["2a2340","352d4e","f3ecfb","8ff0d6","ff9fcf"]:["ffffff","f7f1fd","5b4a6b","1d8a6e","c4467f"];return["even_bgcolor","odd_bgcolor","font_color","up_color","down_color"].map((k,i)=>`sb.${k}="${c[i]}";`).join("")};
const IDX=["101","202"]; // いちばん上に出す指数：日経平均・ナスダック（番号は invest-jp.net/blogparts/stock_board_index_code）
// 指数の%だけは scripts/index-pct.gs（自分の Apps Script → GOOGLEFINANCE）から。URLと最後の値は端末内だけ：{url,i:{"101":{p,c,d}}}
const XK="yumebell_okidx",XU=/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/,XS=/^https:\/\/docs\.google\.com\/spreadsheets\/d\/([\w-]{20,})(?:[\/?#].*)?$/;let ix={},ixAt=0,ixBusy=false,ixNg=false;try{ix=obj(JSON.parse(localStorage.getItem(XK)||"{}"))}catch(e){}
const ixSave=()=>{try{localStorage.setItem(XK,JSON.stringify(ix))}catch(e){}};
const ixCell=c=>{const x=obj(obj(ix.i)[c]),v=+x.c;if(!ix.url||x.c==null||!Number.isFinite(v))return"";return`<small>前の日より</small><b class="${v<0?"recDown":"recUp"}">${Math.abs(v)<.005?"±":v>0?"＋":"−"}${Math.abs(v).toFixed(2)}%</b>`};
const ixNote=()=>{const a=obj(obj(ix.i)["101"]).d,b=obj(obj(ix.i)["202"]).d;return!ix.url?"":ixNg?"⚠️ 日経平均とナスダックの%がとれなかったよ。前にとれた数字があれば、それを出しているよ":a||b?`%は、日経平均が${a||"—"}、ナスダックが${b||"—"}（アメリカの日付）の動きだよ`:""};
const ixDraw=()=>{IDX.forEach(c=>{const e=document.querySelector(`#recBody [data-okx="${c}"]`);if(e)e.innerHTML=ixCell(c)});const n=$o("okXn");if(n)n.textContent=ixNote()};
// つなぎ先は2通り：① 指数だけを書いた、リンクで見られるシート（A＝番号・B＝値段・C＝%・D＝日付）を直接読む ② Apps Script
async function ixGet(signal){const m=ix.url.match(XS),q=await fetch(m?`https://docs.google.com/spreadsheets/d/${m[1]}/gviz/tq?tqx=out:json&headers=0&range=A1:D9`:ix.url,{signal,cache:"no-store"});if(!q.ok)throw 0;if(!m)return q.json();
  const t=await q.text(),j=JSON.parse(t.slice(t.indexOf("{"),t.lastIndexOf("}")+1)),i={};
  for(const w of j.table.rows){const c=(w.c||[]).map(x=>x?x.v:null);if(IDX.includes(String(c[0]))&&typeof c[1]==="number"&&typeof c[2]==="number")i[String(c[0])]={p:c[1],c:c[2],d:c[3]||""}}return{ok:true,i}}
async function ixLoad(force){if(!ix.url||ixBusy||(!force&&Date.now()-ixAt<6e5))return ixOk();ixBusy=true;ixAt=Date.now();const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),25000);
  try{const j=await ixGet(ac.signal),i=obj(j&&j.i);if(!j||!j.ok||!IDX.some(c=>Number.isFinite(obj(i[c]).c)))throw 0;ix.i={...obj(ix.i),...i};for(const c of IDX)if(ix.i[c])ix.i[c].d=String(ix.i[c].d||"").replace(/[^\d/]/g,"").slice(0,5);ixNg=false;ixSave()}catch(e){ixNg=true}
  clearTimeout(tm);ixBusy=false;ixDraw();return ixOk()}
const ixOk=()=>!ixNg&&IDX.some(c=>obj(ix.i)[c]);
const ixBox=()=>`<details class="okXs"><summary>${ix.url?"⚙️ 指数の%をつなぎなおす":"⚙️ 日経平均とナスダックの%も出す"}</summary><input id="okXu" inputmode="url" autocomplete="off" autocapitalize="off" placeholder="https://docs.google.com/spreadsheets/…" aria-label="指数のシートのURL" value="${ESC(ix.url||"")}"><button class="okMini" id="okXs">つなぐ</button><div class="recNote">「ゆめいろ手帳 指数」のシートのURLをはりつけてね。URLは、このiPhoneの中だけに置くよ</div></details>`;
const bdDoc=L=>`<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><meta name="color-scheme" content="light dark"><style>body{margin:0;color:#8a779c}a{color:#7f8fd8}</style></head><body><div id="stochar-board-link" style="font-size:7pt;">by<a href="https://www.invest-jp.net/" target="_blank">株価チャート</a>「ストチャ」</div><script src="https://www.invest-jp.net/js/board-parent.comp.js" charset="utf-8"></`+`script><script>(function() {var sb=new StocharBoard();sb.codes=new Array(${[...IDX,...L.map(h=>h.cd)].map(c=>`"${c}"`).join(",")});sb.width="100%";sb.style="2";${bdCol()}sb.write();})();</`+`script></body></html>`;
// 上の株価ボードを長押しコピーしてはりつけた文字から、株価と前の日からの動きを読み取る（このiPhoneの中だけ）
function bdParse(text,L){const t=String(text||"").replace(/[０-９．，＋－]/g,c=>({"．":".","，":",","＋":"+","－":"-"}[c]||String.fromCharCode(c.charCodeAt(0)-65248)));
  const nums=l=>[...l.matchAll(/([+\-−–]?)(\d[\d,]*\.?\d*)/g)].map(m=>({v:+m[2].replace(/,/g,""),s:/[-−–]/.test(m[1])?-1:1,sg:!!m[1],raw:m[0]}));
  const pick=l=>{const ns=nums(l);const df=ns.find(n=>n.sg);const pr=ns.find(n=>!n.sg&&n.v>0&&!(n.v>=1000&&n.v<=9999&&Number.isInteger(n.v)&&l.includes(String(n.v))&&ns.length>2&&n===ns[0]&&l.indexOf(n.raw)<6));return pr?{v:pr.v,df:df?df.s*df.v:null}:null};
  const lines=t.split(/\n+/).map(l=>l.trim()).filter(Boolean),out={};
  for(const h of L){const i=lines.findIndex(l=>l.includes(h.cd)||(h.n&&l.includes(h.n)));if(i>=0){const r=pick(lines[i].replace(h.cd,""))||pick(lines.slice(i,i+3).join(" ").replace(h.cd,""));if(r)out[h.id]=r}}
  if(Object.keys(out).length<L.length){const rows=lines.map(pick).filter(Boolean);
    const cand=rows.length>=L.length+IDX.length?rows.slice(IDX.length,IDX.length+L.length):rows.length===L.length?rows:null;
    if(cand)L.forEach((h,i)=>{if(!out[h.id])out[h.id]=cand[i]})}
  return out}
function drawBoard(){const L=bds();if(!L.length)return"";const C=L.filter(h=>+h.bp&&+h.sh);
  return`<div class="recBox"><div class="bt">📈 いまの株価</div><div class="okBd"><iframe id="okBd" title="いまの株価" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox" scrolling="no" style="height:${(L.length+IDX.length)*29+24}px"></iframe><div>${IDX.map(c=>`<p data-okx="${c}">${ixCell(c)}</p>`).join("")}${L.map(h=>`<p><small>買った値段</small>${+h.bp?yen1(h.bp):"—"}</p>`).join("")}</div></div>
  <div class="recNote">小さい数字は前の日からの動きだよ。右の「買った値段」より大きければ、増えてるよ。株価は少しおくれて届くことがあるよ</div><div class="recNote" id="okXn">${ixNote()}</div>
  ${C.length?`<details class="okPr"><summary><span>🧮 株の利益<small id="okPd"></small></span><b id="okPt2"></b></summary>${C.map(h=>`<label><span>${ESC(h.n)}<small>${(+h.sh).toLocaleString()}株 <i data-oki="${h.id}"></i></small></span><input inputmode="decimal" autocomplete="off" data-okp="${h.id}" value="${ESC(prOf(h.id).v??"")}" placeholder="いまの株価" aria-label="${ESC(h.n)}のいまの株価"><b data-okq="${h.id}"></b></label>`).join("")}<div class="okPaste"><div class="recNote">上の株価を長押しして「すべて選択」→「コピー」、ここにはりつけて「読み取る」を押してね</div><textarea id="okPaste" rows="3" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ここにはりつけ" aria-label="株価ボードのコピー"></textarea><button class="okMini" id="okPasteB">📋 読み取る</button><div class="recNote" id="okPasteN"></div></div><div class="recNote">手で打っても大丈夫だよ。打った株価は覚えておいて、シートにも入れておくよ</div></details>`:""}${ixBox()}</div>`}
// ---- 🌍 投資信託のいま（三菱UFJアセットマネジメントの「投資信託情報API」。1日1回変わる基準価額を、このiPhoneから直接もらう） ----
// 規約に合わせて、値段はためない（いちばん新しい1つだけ端末内 yumebell_oknav に置く）。登録と口数は OK.h（同期する）、口数や銘柄はコードに書かない
const FC=/^[0-9A-Z]{8}$/,NK="yumebell_oknav";let nav={},navAt=0,navBusy=false,navNg=false;try{nav=obj(JSON.parse(localStorage.getItem(NK)||"{}"))}catch(e){}
const fuV=f=>{const x=nav[f.cd];return x&&+x.nav?Math.floor(f.q*x.nav/10000):null};
async function navLoad(){const L=funds();if(navBusy||!L.length||(Date.now()-navAt<18e5&&L.every(f=>nav[f.cd])))return;navBusy=true;navAt=Date.now();let ng=false;const N={};
  for(const f of L){if(N[f.cd])continue;const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),12000);
    try{const q=await fetch(`https://developer.am.mufg.jp/fund_information_latest/association_fund_cd/${f.cd}`,{signal:ac.signal});if(!q.ok)throw 0;const j=await q.json(),d=obj(Array.isArray(j.datasets)?j.datasets[0]:j.datasets||j),v=+d.nav;if(!(v>0))throw 0;
      N[f.cd]={nav:v,df:+d.cmp_prev_day||0,bd:String(d.base_date||"").replace(/\D/g,"").slice(0,8)}}catch(e){ng=true;if(nav[f.cd])N[f.cd]=nav[f.cd]}
    clearTimeout(tm)}
  nav=N;navNg=ng;navBusy=false;try{localStorage.setItem(NK,JSON.stringify(nav))}catch(e){}
  const b=$o("okFuB");if(b&&mode==="see"){b.outerHTML=drawFunds();fuBind()}}
function drawFunds(){const L=funds();if(!L.length)return"";let t=0,n=0,dy=0,tc=0,pv=0;const md=s=>/^\d{8}$/.test(s||"")?`${+s.slice(4,6)}/${+s.slice(6)}`:"";
  const rows=L.map(f=>{const v=fuV(f),x=nav[f.cd],g=v===null?null:v-f.c;if(g!==null){t+=g;n++;tc+=+f.c;const z=f.q*x.df/10000;dy+=z;pv+=v-z}
    return`<button class="okH" data-okf="${f.id}"><div class="ht"><b>${ESC(f.n)}</b><em>直す ›</em></div>${v===null?`<div class="hc">${navNg?"値段がとれなかったよ":"読みこみ中…"}</div>`:`<div class="okFu"><span>${Y(v)}<small>${md(x.bd)} の値段 ${(+x.nav).toLocaleString()}円<br>前の日より ${sg(f.q*x.df/10000)}（${gp(x.df,x.nav-x.df)}）</small></span><b class="${g<0?"recDown":"recUp"}">${sg(g)}<small>${gp(g,+f.c)}</small></b></div>`}</button>`}).join("");
  return`<div class="recBox" id="okFuB"><div class="bt">🌍 投資信託のいま</div>${rows}${n?`<div class="okSbi"><span>買ったときから<br><small>前の日より ${sg(dy)}（${gp(dy,pv)}）</small></span><b class="${t<0?"recDown":"recUp"}">${sg(t)}<small>${gp(t,tc)}</small></b></div>`:""}${navNg?`<div class="recNote">⚠️ 新しい値段がとれないものがあったよ。時間をおいて、開きなおしてね</div>`:""}<div class="recNote">値段は1日1回、夜に変わるよ。だいたいの金額だよ。買い足したら「直す」で口数と買った合計を直してね（値段：三菱UFJアセットマネジメント）</div></div>`}
function drawEf(){const h=ed.v;return`<div class="recBox okEd"><div class="bt">🌍 投資信託の登録を直す</div><div class="recGrid"><label style="grid-column:1/-1">名前<input data-oe="n" maxlength="30" value="${ESC(h.n||"")}"></label><label>持っている口数<input data-oe="q" inputmode="numeric" value="${h.q||""}"></label><label>買った合計（円）<input data-oe="c" inputmode="numeric" value="${h.c||""}"></label></div><div class="recNote">SBI証券の「保有口数」と「取得金額」を見て入れてね</div></div>
  <button class="recSave" id="okFs">💾 保存する</button><div class="okEnd"><button class="recLink" id="okHb">もどる</button><button class="recLink" id="okHd">この投資信託を消す</button></div>`}
const fuBind=()=>document.querySelectorAll("#recBody [data-okf]").forEach(b=>b.onclick=()=>{mode="ef";ed={id:b.dataset.okf,v:{...OK.h[b.dataset.okf]}};dirty=false;msg="";redraw();top0()});
const mList=a=>(a||[]).slice().sort((x,y)=>x-y).map(m=>`${m}月`).join("・");
function drawHold(){const L=holds(),dv=L.reduce((a,h)=>a+((h.dm||[]).length?+h.dv||0:0),0);
  return`<div class="recBox"><div class="bt okRow">🏢 配当と優待のある株 <button class="okMini" id="okAdd">＋ 追加</button></div>${L.length?L.map(h=>`<button class="okH" data-okh="${h.id}"><div class="ht"><b>${ESC(h.n)}</b>${+h.sh?`<span>${(+h.sh).toLocaleString()}株</span>`:""}<em>直す ›</em></div>${(h.dm||[]).length?`<div class="hc">🪙 ${+h.dv?`年 ${Y(h.dv)}`:"配当"}（${mList(h.dm)}）</div>`:""}${h.g?`<div class="hc">🎁 ${ESC(h.g)}${(h.gm||[]).length?`（${mList(h.gm)}）`:""}</div>`:""}${h.g2?`<div class="hc">🎁 ${ESC(h.g2)}（${mList(h.gm2)}）</div>`:""}</button>`).join("")+(dv?`<div class="recNote okDv">1年の配当の見込み <b>${Y(dv)}</b>（税引き前）</div>`:""):`<div class="recNote">1回登録すると、もらえる月が毎年カレンダーに出るよ</div>`}<button class="recLink" id="okPa">📋 文字をはりつけて、まとめて入れる</button></div>`}
function drawPa(){return`<div class="recBox okEd"><div class="bt">📋 はりつけて、まとめて入れる</div><div class="recNote">「OKANE1」から始まる文字を、ぜんぶはりつけてね。入れる前に、もう一度たしかめるよ</div><textarea id="okPt" rows="7" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="はりつける文字"></textarea></div><button class="recSave" id="okPs">📥 入れる</button><div class="okEnd"><button class="recLink" id="okPb">もどる</button></div>`}
// はりつけた文字 → 使っていい形だけ取り出す（知らない項目・おかしな数字はすてる）
function okImport(t){t=String(t||"").replace(/```\w*/g,"").trim();const i=t.indexOf("OKANE1");if(i<0)return null;let j;try{j=JSON.parse(t.slice(i+6))}catch(e){return null}
  const st=(v,n)=>String(v??"").trim().slice(0,n),nn=v=>Number.isFinite(+v)&&+v>=0?Math.round(+v):"",mm=a=>[...new Set((Array.isArray(a)?a:[]).map(Number).filter(x=>Number.isInteger(x)&&x>0&&x<13))],ym=v=>/^\d{4}-(0[1-9]|1[0-2])$/.test(v||"");
  const o={m:{},h:[],f:[]};for(const[k,e]of Object.entries(obj(j.m))){if(!ym(k)||k>nowK())continue;const r={};for(const[c]of CAT)if(obj(e)[c]!==undefined&&nn(e[c])!=="")r[c]=nn(e[c]);if(!Object.keys(r).length)continue;
    if(Array.isArray(e.d))r.d=e.d.slice(0,40).map(x=>({k:obj(x).k==="fu"?"fu":"st",n:st(obj(x).n,30),v:nn(obj(x).v)||0,g:Math.round(+obj(x).g||0)})).filter(x=>x.n);if(e.dn)r.dn=st(e.dn,40);o.m[k]=r}
  for(const x of(Array.isArray(j.h)?j.h:[]).slice(0,40)){const h=obj(x),n=st(h.n,30);if(n)o.h.push({n,sh:nn(h.sh)||"",dv:nn(h.dv)||"",dm:mm(h.dm),g:st(h.g,40),gm:mm(h.gm),g2:st(h.g2,40),gm2:mm(h.gm2),cd:CD.test(st(h.cd,4))?st(h.cd,4):"",bp:dec(h.bp)||"",from:ym(h.from)?h.from:""})}
  for(const x of(Array.isArray(j.f)?j.f:[]).slice(0,20)){const f=obj(x),n=st(f.n,30),cd=st(f.cd,8);if(n&&FC.test(cd)&&nn(f.q)&&nn(f.c)!=="")o.f.push({t:"fu",n,cd,q:nn(f.q),c:nn(f.c)})}
  return Object.keys(o.m).length||o.h.length||o.f.length?o:null}
window.okImport=okImport;
function drawIn(){const cur=nowK(),p=prevOf(inK),base=p?OK.m[p]:{},has=live(OK.m[inK]);
  if(!dr){const s=has?OK.m[inK]:base;dr={};for(const[c]of CAT)dr[c]=s[c]??""}
  const row=(c,i)=>{const v=dr[c[0]];return`<label class="okIn${p&&(+num(v)||0)!==(+base[c[0]]||0)?" ch":""}" data-row="${c[0]}"><i style="background:var(--ok${i+1})"></i><span>${c[1]}<small>${p&&addK(p,1)===inK?"先月":"前"}から変わったよ</small></span><div>¥<input inputmode="numeric" autocomplete="off" data-okv="${c[0]}" value="${v===""?"":(+num(v)).toLocaleString()}" placeholder="0" aria-label="${c[1]}の金額"></div></label>`};
  const at=k=>row(CAT.find(c=>c[0]===k),CAT.findIndex(c=>c[0]===k));
  return`<div class="recNav"><button id="okMp" aria-label="前の月">‹</button><div>${jm(inK)}の金額<small>${has?"入れてある金額だよ":p?`${+p.slice(5)}月の数字を入れてあるよ。変わったところだけ直してね`:"わかるところだけで大丈夫だよ"}</small></div><button id="okMn" aria-label="次の月"${inK>=cur?" disabled style=\"opacity:.3\"":""}>›</button></div>
  <label class="okShot"><input type="file" accept="image/*" multiple id="okShot"><b id="okShotT">📷 SBI証券Plusのスクショから入れる</b><small>「資産残高」の画面だよ。画像は外に送らないよ</small></label>
  ${shot?`<div class="okRes${shot.ok?" ok":""}" role="status">${shot.ok?"✅":"⚠️"} ${shot.t}</div>`:""}
  <div class="recBox"><div class="bt">📱 SBI証券</div>${at("st")+at("fu")+at("ca")}<div class="recNote">「預り金」は、Plusの「預り金」と「スィープ専用銀行口座」を足した数字だよ。預り金がマイナスのときは、そのぶんを引いてね</div></div>
  <div class="recBox"><div class="bt">🏦 そのほか</div>${at("et")+at("bk")+at("td")}<div class="recNote">「銀行」には、スィープ専用銀行口座のぶんは入れないでね（上の「預り金」に入ってるよ）</div></div>
  <div class="recSum"><div class="wide"><small>合計</small><b id="okT"></b> <span id="okD"></span></div></div><button class="recSave" id="okSave" style="margin-top:12px">💾 保存する</button><div class="okEnd"><button class="recLink" id="okBack">もどる</button>${has?`<button class="recLink" id="okDel">この月を消す</button>`:""}</div>`}
function drawEd(){const h=ed.v,pk=(id,a)=>`<div class="okMs" data-ms="${id}">${Array.from({length:12},(_,i)=>`<button type="button" data-n="${i+1}" class="${(a||[]).includes(i+1)?"on":""}" aria-pressed="${(a||[]).includes(i+1)}">${i+1}月</button>`).join("")}</div>`;
  return`<div class="recBox okEd"><div class="bt">🏢 ${ed.id?"株の登録を直す":"株を登録する"}</div>
  <div class="recGrid"><label>名前<input data-oe="n" maxlength="30" value="${ESC(h.n||"")}"></label><label>株数<input data-oe="sh" inputmode="numeric" value="${h.sh||""}"></label><label>証券コード（4けた）<input data-oe="cd" maxlength="4" autocapitalize="characters" autocomplete="off" value="${ESC(h.cd||"")}"></label><label>買った値段（1株・円）<input data-oe="bp" inputmode="decimal" value="${h.bp||""}"></label></div><div class="recNote">証券コードを入れると、いまの株価が出るよ</div>
  <div class="recSub">🪙 配当</div><div class="recGrid"><label style="grid-column:1/-1">1年分の合計（円・税引き前）<input data-oe="dv" inputmode="numeric" value="${h.dv||""}"></label></div><div class="recNote">届く月（いくつでも）</div>${pk("dm",h.dm)}
  <div class="recSub">🎁 優待</div><div class="recGrid"><label style="grid-column:1/-1">もらえるもの<input data-oe="g" maxlength="40" value="${ESC(h.g||"")}"></label></div><div class="recNote">届く月（いくつでも）</div>${pk("gm",h.gm)}<div class="recGrid" style="margin-top:10px"><label style="grid-column:1/-1">もう1つの優待（あれば）<input data-oe="g2" maxlength="40" value="${ESC(h.g2||"")}"></label></div><div class="recNote">届く月（いくつでも）</div>${pk("gm2",h.gm2)}
  <div class="recSub">いつからカレンダーに出す？</div><div class="recGrid"><label style="grid-column:1/-1"><input data-oe="from" type="month" aria-label="いつから" value="${h.from||""}"></label></div>
  <div class="recNote">権利が決まる月ではなくて、「実際に届く月」をえらんでね</div></div>
  <button class="recSave" id="okHs">💾 保存する</button><div class="okEnd"><button class="recLink" id="okHb">もどる</button>${ed.id?`<button class="recLink" id="okHd">この株を消す</button>`:""}</div>`}
window.okDraw=()=>(prMove(),0)||mode==="in"?drawIn():mode==="ed"?drawEd():mode==="ef"?drawEf():mode==="pa"?drawPa():drawSee();
window.okReset=()=>{mode="see";shot=null;dr=null;dirty=false;ed=null;calK=null;msg=""};
window.okLeave=async()=>!(dirty&&mode!=="see")||await yuAsk("保存していない入力があるよ。このまま移動する？","移動する");
const top0=()=>{const b=$o("recBody");if(b)b.scrollTop=0};
const goIn=k=>{shot=null;mode="in";inK=k;dr=null;dirty=false;msg="";redraw();top0()};
const goSee=()=>{mode="see";dr=null;ed=null;dirty=false;redraw();top0()};
window.okBind=rd=>{redraw=rd;const on=(id,f)=>{const el=$o(id);if(el)el.onclick=f},all=(q,f)=>document.querySelectorAll("#recBody "+q).forEach(f);
  if(mode==="see"){fuBind();navLoad();if($o("okXn"))ixLoad();
    on("okXs",async()=>{const u=$o("okXu").value.trim();if(!u){ix={};ixNg=false;ixSave();redraw();return}if(!XU.test(u)&&!XS.test(u)){yuAlert("URLの形がちがうみたい。「ゆめいろ手帳 指数」のシートのURLをはりつけてね");return}
      const b=$o("okXs");b.disabled=true;b.textContent="つないでいるよ…";if(u!==ix.url)ix={url:u};const ok=await ixLoad(true);ixSave();if($o("okXs")){$o("okXs").disabled=false;$o("okXs").textContent="つなぐ"}yuAlert(ok?"✅ つながったよ！日経平均とナスダックの%が出るよ":"うまく読めなかったよ。少し待ってもう一度「つなぐ」を押すか、シートの共有が「リンクを知っている全員」になっているか見てね")});
    const cal=()=>{const b=$o("okCalB");if(!b)return redraw();b.outerHTML=drawCal();window.okBind(rd)}; // 株価ボードを読み直さないよう、カレンダーだけ描く
    const bd=$o("okBd");if(bd&&!bd.srcdoc)bd.srcdoc=bdDoc(bds());
    const pc=()=>{let t=0,n=0,N=0,tc=0;const ds=[],md=d=>d?`${+d.slice(5,7)}/${+d.slice(8)}`:"";for(const h of holds()){const q=document.querySelector(`#recBody [data-okq="${h.id}"]`);if(!q)continue;N++;const x=prOf(h.id),v=dec(x.v),g=v===""?null:(v-h.bp)*h.sh;q.innerHTML=g===null?"":`${sg(g)}<small>${gp(g,h.bp*h.sh)}</small>`;q.className=g<0?"recDown":"recUp";const di=document.querySelector(`#recBody [data-oki="${h.id}"]`);if(di)di.textContent=g===null?"":`・${md(x.d)}${x.df!=null&&v-x.df>0?`・前の日より${x.df<0?"−":"＋"}${Math.abs(x.df/(v-x.df)*100).toFixed(2)}%`:""}`;if(g!==null){t+=g;tc+=h.bp*h.sh;n++;ds.push(x.d||"")}}
      const e=$o("okPt2");if(e){ds.sort();const a=ds[0],b=ds[n-1];e.innerHTML=n?`${sg(t)}<small>${gp(t,tc)}</small>`:"";e.className=t<0?"recDown":"recUp";$o("okPd").textContent=n?`${a===b?md(a):`${md(a)}〜${md(b)}`}の株価${n<N?`・${n}つぶん`:""}`:"株価を入れると、ここに出るよ"}};
    all("[data-okp]",i=>{i.oninput=()=>{const v=dec(i.value);OK.p[i.dataset.okp]=v===""?{del:true,u:Date.now()}:{v,d:ymd(jstNow()),u:Date.now()};touch();pc()};i.onfocus=()=>setTimeout(()=>{try{i.select()}catch(e){}},0)});pc();
    on("okPasteB",()=>{const C=bds().filter(h=>+h.bp&&+h.sh),r=bdParse($o("okPaste").value,C),n=Object.keys(r).length,note=$o("okPasteN");
      for(const h of C)if(r[h.id]){OK.p[h.id]={v:r[h.id].v,df:r[h.id].df,d:ymd(jstNow()),u:Date.now()};const i=document.querySelector(`#recBody [data-okp="${h.id}"]`);if(i)i.value=r[h.id].v}
      if(n){touch();pc();$o("okPaste").value=""}
      if(note)note.textContent=n?`✅ ${n}つの株価を入れたよ。上の数字と合っているか見てね`:"読みとれなかったよ。上の株価を長押しして「すべて選択」→「コピー」して、もう一度はりつけてみてね"});
    on("okIn",()=>goIn(nowK()));all("[data-okm]",c=>{c.style.cursor="pointer";c.onclick=()=>goIn(c.dataset.okm)});
    on("okAdd",()=>{mode="ed";ed={id:null,v:{from:nowK(),dm:[],gm:[]}};dirty=false;msg="";redraw();top0()});
    all("[data-okh]",b=>b.onclick=()=>{const h=OK.h[b.dataset.okh];mode="ed";ed={id:b.dataset.okh,v:{...h,dm:[...(h.dm||[])],gm:[...(h.gm||[])],gm2:[...(h.gm2||[])]}};dirty=false;msg="";redraw();top0()});
    on("okYp",()=>{calK=addK(calK,-12);cal()});on("okYn",()=>{calK=addK(calK,12);cal()});
    all("[data-okc]",b=>b.onclick=()=>{calK=b.dataset.okc;cal()});
    all("[data-okg]",b=>b.onclick=()=>{const c=b.dataset.okg;OK.c[c]={on:got(c)?0:1,u:Date.now()};touch();cal()});
    on("okPa",()=>{mode="pa";dirty=false;redraw();top0()});on("okImg",share);return}
  if(mode==="pa"){on("okPb",goSee);on("okPs",async()=>{const o=okImport($o("okPt").value);if(!o){yuAlert("読みとれなかったよ。「OKANE1」から最後の } まで、ぜんぶはりつけてね");return}
      const ks=Object.keys(o.m).sort(),ow=ks.filter(k=>live(OK.m[k]));
      if(!await yuAsk([o.h.length?`株の登録 ${o.h.length}つ（${o.h.map(h=>h.n).join("・")}）`:"",o.f.length?`投資信託 ${o.f.length}つ（${o.f.map(f=>f.n).join("・")}）`:"",ks.length?`${ks.map(jm).join("・")}の金額`:""].filter(Boolean).join("と、")+"を入れるよ。"+(ow.length?`いま入っている${ow.map(jm).join("・")}の金額は、入れかわるよ。`:"")+"いい？","入れる"))return;
      const u=Date.now();for(const k of ks)OK.m[k]={...o.m[k],u};
      for(const h of o.h){const x=holds().find(y=>y.n===h.n);OK.h[x?x.id:u.toString(36)+Math.random().toString(36).slice(2,6)]={...h,u}}
      for(const f of o.f){const x=funds().find(y=>y.cd===f.cd);OK.h[x?x.id:u.toString(36)+Math.random().toString(36).slice(2,6)]={...f,u}}
      const ok=touch();calK=null;goSee();yuAlert(ok?"🧸 ぜんぶしまっておいたよ":"⚠️ この端末に保存できなかったよ")});return}
  if(mode==="in"){const p=prevOf(inK),base=p?OK.m[p]:{};
    const calc=()=>{const e={};for(const[c]of CAT)e[c]=+num(dr[c])||0;const T=sum(e);$o("okT").textContent=Y(T);const d=p?T-sum(base):0,el=$o("okD");el.textContent=d?sg(d):"";el.className=d<0?"recDown":"recUp"};
    all("[data-okv]",i=>{i.oninput=()=>{dirty=true;dr[i.dataset.okv]=i.value;if(p)i.closest(".okIn").classList.toggle("ch",(+num(i.value)||0)!==(+base[i.dataset.okv]||0));calc()};
      i.onfocus=()=>{const v=num(i.value);i.value=v;setTimeout(()=>{try{i.select()}catch(e){}},0)};i.onblur=()=>{const v=num(i.value);i.value=v===""?"":v.toLocaleString()}});calc();
    const fs=$o("okShot");if(fs)fs.onchange=()=>readShots([...fs.files],inK);
    const mv=async n=>{if(await window.okLeave())goIn(addK(inK,n))};
    on("okMp",()=>mv(-1));on("okMn",()=>{if(inK<nowK())mv(1)});on("okBack",async()=>{if(await window.okLeave())goSee()});
    on("okSave",()=>{const e={u:Date.now()};let any=false;for(const[c]of CAT){const v=num(dr[c]);if(v!==""){e[c]=v;any=true}}
      if(!any){yuAlert("金額をどれか1つ入れてね");return}
      const old=live(OK.m[inK])?OK.m[inK]:null,D=old?["st","fu"].flatMap(k=>(+old[k]||0)===(+e[k]||0)?its(old,k):[]):[];if(D.length){e.d=D;if(old.dn)e.dn=old.dn} // 金額を変えた種類の内訳は、古くなるので消す
      OK.m[inK]=e;const ok=touch();msg="";goSee();if(ok)yuAlert(`🧸 ${+inK.slice(5)}月の金額をしまっておいたよ`);else yuAlert("⚠️ この端末に保存できなかったよ")});
    on("okDel",async()=>{if(!await yuAsk(`${jm(inK)}の金額を消す？`,"消す",true))return;OK.m[inK]={del:true,u:Date.now()};touch();goSee()});return}
  const v=ed.v;all("[data-oe]",i=>i.oninput=()=>{dirty=true;v[i.dataset.oe]=i.value});
  all("[data-ms] button",b=>b.onclick=()=>{dirty=true;const k=b.parentNode.dataset.ms,n=+b.dataset.n,a=v[k]=v[k]||[],x=a.indexOf(n);if(x<0)a.push(n);else a.splice(x,1);b.classList.toggle("on",x<0);b.setAttribute("aria-pressed",x<0)});
  on("okHb",async()=>{if(await window.okLeave())goSee()});
  on("okFs",()=>{const n=String(v.n||"").trim(),q=num(v.q),c=num(v.c);if(!n||!q||c===""){yuAlert("名前と口数と買った合計を入れてね");return}OK.h[ed.id]={t:"fu",n,cd:v.cd,q,c,u:Date.now()};touch();goSee()});
  on("okHs",()=>{const n=String(v.n||"").trim(),g=String(v.g||"").trim();if(!n){yuAlert("名前を入れてね");return}
    if(g&&!(v.gm||[]).length){yuAlert("優待が届く月をえらんでね");return}
    if(num(v.dv)&&!(v.dm||[]).length){yuAlert("配当が届く月をえらんでね");return}
    const g2=String(v.g2||"").trim();if(!g2!==!(v.gm2||[]).length){yuAlert("もう1つの優待は、もらえるものと届く月の両方を入れてね");return}
    if(!g&&(v.gm||[]).length){yuAlert("優待でもらえるものを入れてね");return}
    const cd=String(v.cd||"").trim().replace(/[０-９Ａ-Ｚａ-ｚ]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).toUpperCase();if(cd&&!CD.test(cd)){yuAlert("証券コードは4けたで入れてね");return}
    const id=ed.id||Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    OK.h[id]={n,sh:num(v.sh),dv:num(v.dv),dm:v.dm||[],g,gm:v.gm||[],g2,gm2:v.gm2||[],cd,bp:dec(v.bp)||"",from:/^\d{4}-\d{2}$/.test(v.from||"")?v.from:"",u:Date.now()};touch();calK=null;goSee()});
  on("okHd",async()=>{if(!await yuAsk(mode==="ef"?"この投資信託の登録を消す？":"この株の登録を消す？（カレンダーからも消えるよ）","消す",true))return;OK.h[ed.id]={del:true,u:Date.now()};touch();calK=null;goSee()})};

// ---- 🖼 1枚の画像 ----
async function share(){const btn=$o("okImg");if(!btn||btn.dataset.busy)return;btn.dataset.busy="1";const old=btn.textContent;btn.textContent="作ってるよ…";
  try{const ks=keys(),k=ks[ks.length-1],e=OK.m[k],T=sum(e),p=prevOf(k),cs=CAT.map((c,i)=>[c,i]).filter(([c])=>+e[c[0]]),L=holds(),y=k.slice(0,4);
    const W=1080,F="'Hiragino Maru Gothic ProN','Zen Maru Gothic',sans-serif",hB=360+cs.length*58,hC=L.length?430:0,LN=h=>[(h.dm||[]).length?`🪙 ${+h.dv?`年 ${Y(h.dv)}`:"配当"}（${mList(h.dm)}）`:"",h.g?`🎁 ${h.g}（${mList(h.gm)}）`:"",h.g2?`🎁 ${h.g2}（${mList(h.gm2)}）`:""].filter(Boolean),hH=L.length?110+L.reduce((a,h)=>a+64+LN(h).length*42,0):0,H=250+hB+(hC?hC+28:0)+(hH?hH+28:0)+90;
    const cv=document.createElement("canvas");cv.width=W;cv.height=H;const g=cv.getContext("2d");
    const rr=(x,y,w,h,r)=>{g.beginPath();if(g.roundRect)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h)},tx=(s,x,y,z,c="#5b4a6b",b=700,a="left",mw)=>{g.font=`${b} ${z}px ${F}`;g.fillStyle=c;g.textAlign=a;s=String(s);if(mw)while(s.length>1&&g.measureText(s).width>mw)s=[...s.replace(/…$/,"")].slice(0,-1).join("")+"…";g.fillText(s,x,y)};
    const box=(y,h)=>{g.fillStyle="#fff";rr(40,y,W-80,h,36);g.fill();g.strokeStyle="#f0e6fa";g.lineWidth=3;g.stroke()};
    const gr=g.createLinearGradient(0,0,W,H);gr.addColorStop(0,"#ffe9f4");gr.addColorStop(.5,"#efe4ff");gr.addColorStop(1,"#dff0ff");g.fillStyle=gr;g.fillRect(0,0,W,H);
    try{const im=await new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src="rec-bear.webp"});g.save();g.beginPath();g.arc(134,130,82,0,7);g.clip();const s=Math.min(im.width,im.height);g.drawImage(im,(im.width-s)/2,(im.height-s)/2,s,s,52,48,164,164);g.restore();g.beginPath();g.arc(134,130,82,0,7);g.strokeStyle="#ff9fcf";g.lineWidth=6;g.stroke()}catch(x){}
    tx("ファーちゃんのおかね手帳",246,124,50,"#7357c4",900);tx(`${jm(k)}のまとめ`,246,176,32,"#8a779c");
    let Yy=250;box(Yy,hB);tx("資産の合計",84,Yy+62,30,"#8a779c");tx(Y(T),84,Yy+146,82,"#5b4a6b",900);
    if(p){const d=T-sum(OK.m[p]);if(d)tx(`${addK(p,1)===k?"先月":+p.slice(5)+"月"}より ${sg(d)}`,W-84,Yy+62,30,d>0?"#1d8a6e":"#c4467f",700,"right")}
    {const w=W-168,gap=4;let x=84;g.save();rr(84,Yy+184,w,40,20);g.clip();cs.forEach(([c,i],n)=>{const q=(w-gap*(cs.length-1))*(+e[c[0]]/T);g.fillStyle=COL[i];g.fillRect(x,Yy+184,q,40);x+=q+gap});g.restore()}
    cs.forEach(([c,i],n)=>{const q=Yy+292+n*58;g.fillStyle=COL[i];rr(84,q-26,28,28,8);g.fill();tx(c[1]+(c[2]?`（${c[2]}）`:""),130,q,34);tx(Y(e[c[0]]),W-240,q,36,"#5b4a6b",900,"right");tx(pct(e[c[0]],T),W-84,q,28,"#8a779c",700,"right")});
    if(sbi(e))tx(`SBI証券の合計 ${Y(sbi(e))}`,84,Yy+hB-26,28,"#7357c4");
    Yy+=hB+28;
    if(L.length){const cy=(calK||nextK()).slice(0,4);box(Yy,hC);tx(`もらえるカレンダー（${cy}年）`,84,Yy+66,36);const w=(W-168-5*14)/6;
      for(let i=0;i<12;i++){const x=84+(i%6)*(w+14),q=Yy+100+Math.floor(i/6)*150,v=evs(`${cy}-${P2(i+1)}`);g.fillStyle=v.length?"#efe7ff":"#fff";rr(x,q,w,134,20);g.fill();g.strokeStyle="#f0e6fa";g.lineWidth=3;g.stroke();tx(`${i+1}月`,x+w/2,q+46,28,"#8a779c",700,"center");tx(v.length&&v.every(z=>got(z.c))?"✅":[...new Set(v.map(z=>z.i))].join("")||"・",x+w/2,q+102,38,"#5b4a6b",700,"center")}
      Yy+=hC+28;box(Yy,hH);tx("配当と優待のある株",84,Yy+66,36);
      let q=Yy+122;L.forEach(h=>{tx(h.n+(+h.sh?`　${(+h.sh).toLocaleString()}株`:""),84,q,34,"#5b4a6b",900,"left",W-168);LN(h).forEach((t,i)=>tx(t,84,q+44+i*42,28,"#8a779c",700,"left",W-168));q+=64+LN(h).length*42});Yy+=hH+28}
    tx("ゆめいろ手帳",W-60,H-36,26,"#8a779c",700,"right");
    const blob=await new Promise(r=>cv.toBlob(r,"image/png")),file=new File([blob],`okane-${k}.png`,{type:"image/png"});
    if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]})}catch(x){}}
    else{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
  }catch(x){yuAlert("⚠️ 画像が作れなかったよ")}
  delete btn.dataset.busy;btn.textContent=old}
})();
