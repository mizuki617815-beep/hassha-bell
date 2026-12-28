// ===== 記録室 (2026-11-17) =====
// 毎月の給料明細（総支給・手取り・残業時間・残業代）と賞与（夏・冬）の記録。グラフ・去年との比較・年度のまとめ。
// データは端末内(yumebell_rec)。設定で「スプレッドシートにも同期」がオンのときだけ、勤怠ノートと同じApps Scriptに data.rec として一緒に送る。
// 公開リポジトリなので、ここに本人の数字を書かない。
// キーは「支給月」(例 2026-11 = 11月支給の明細)。明細の残業は前の月に働いた分なので、残業カウンター(S.otMonths の「働いた月」)にもそのまま反映する。
(function(){
const RK="yumebell_rec";
const P2=n=>String(n).padStart(2,"0");
const $r=id=>document.getElementById(id);
const YEN=v=>`¥${Math.round(+v||0).toLocaleString()}`;
const MAN=v=>`${((+v||0)/10000).toFixed(1)}万`;
let R;try{R=JSON.parse(localStorage.getItem(RK)||"null")}catch(e){}
R=Object.assign({sync:true,m:{},b:{},w:{},f:{},p:{}},R||{});R.sync=true; // 記録室もいつもシートと同期（本人の希望 2026-11-21、オフにする設定はなくした）if(!R.m)R.m={};if(!R.b)R.b={};if(!R.w)R.w={};if(!R.f)R.f={};if(!R.p)R.p={};
const NAME_FIX=[[/シックリープ/g,"シックリーブ"]];
const fixName=n=>NAME_FIX.reduce((a,[re,to])=>a.replace(re,to),n);
function fixItems(it){if(!it)return;for(const c in it){const o=it[c];for(const k of Object.keys(o)){const f=fixName(k);if(f!==k){o[f]=(f in o)?o[f]:o[k];delete o[k]}}}}
function fixAll(){for(const L of[R.m,R.b])for(const k in L)if(L[k]&&L[k].items)fixItems(L[k].items)}
function storeR(){try{localStorage.setItem(RK,JSON.stringify(R))}catch(e){}}
try{fixAll()}catch(e){}
function touch(){try{fixAll();snapF();snapP()}catch(e){}storeR();if(R.sync&&window.ktTouch)window.ktTouch()}
const addM=(k,n)=>{let[y,m]=k.split("-").map(Number);m+=n;while(m>12){m-=12;y++}while(m<1){m+=12;y--}return`${y}-${P2(m)}`};
const todayK=()=>ymd(jstNow());
const fyOfPay=k=>{const[y,m]=k.split("-").map(Number);return m>=4?y:y-1};
const fyMonths=fy=>Array.from({length:12},(_,i)=>`${fy+Math.floor((3+i)/12)}-${P2((3+i)%12+1)}`);
const salDate=k=>{const[y,m]=k.split("-").map(Number);return salDay(y,m)};
const bonusOf=k=>{const m=+k.slice(5);return m===6?{n:"夏の賞与",d:30}:m===12?{n:"冬の賞与",d:10}:null};
const bonDate=k=>{const[y,m]=k.split("-").map(Number);return payDay(y,m,bonusOf(k).d)};
// いちばん新しく支給された給料の月
function latestPay(){const t=todayK(),k=t.slice(0,7);const[y,m,d]=t.split("-").map(Number);return new Date(y,m-1,d)>=salDate(k)?k:addM(k,-1)}
const live=e=>e&&!e.del;
const ktLinked=()=>{try{return!!(JSON.parse(localStorage.getItem("yumebell_kintai_v1")||"{}").url)}catch(e){return false}};
// 明細の残業(働いた月 = 支給月の前の月)。記録室に無ければ、これまでの残業カウンターの明細を使う
function otOf(pk){const e=R.m[pk];if(live(e)&&(e.oh!==""&&e.oh!=null||e.oy!==""&&e.oy!=null))return{h:+e.oh||0,y:+e.oy||0};
  const o=S.otMonths&&S.otMonths[addM(pk,-1)];return o&&o.t==="pay"?{h:+o.h||0,y:+o.y||0}:null}
// 残業単価＝（基本給＋算入する手当）÷ 月平均所定労働時間164h × 1.25。
// どの手当が入るかは会社しだいなので、過去の明細の「時間外手当÷残業時間」にいちばん合う組み合わせを自動でえらぶ（2026-11-17）
const OT_X=/通勤|交通|住居|住宅|家族|扶養|時間外|残業|深夜|休日|休出|立替|精算|慶弔|見舞|祝|賞与|調整|遡及|差額/;
function otCands(e){const p=e&&e.items&&e.items.pay;if(!p)return null;const base=Object.keys(p).find(k=>/基本給/.test(k));if(!base)return null;
  const b=+p[base]||0,extra=Object.keys(p).filter(k=>k!==base&&!OT_X.test(k)&&+p[k]>0);
  const c=[{n:"基本給",v:b}];if(extra.length)c.push({n:"基本給＋"+extra.join("・"),v:b+extra.reduce((a,k)=>a+(+p[k]||0),0)});
  for(const k of extra)c.push({n:"基本給＋"+k,v:b+(+p[k]||0)});return c}
function otActual(e){const p=e&&e.items&&e.items.pay,kn=e&&e.items&&e.items.kin;if(!p||!kn)return 0;
  const yk=Object.keys(p).find(k=>/時間外|残業/.test(k)&&!/深夜|休日/.test(k)),hk=Object.keys(kn).find(k=>/残業|時間外/.test(k)&&!/深夜|休日/.test(k));
  const y=yk?+p[yk]||0:0,h=hk?+kn[hk]||0:0;return y>0&&h>0?y/h:0}
// 残業時給：その年度の明細の「時間外手当 ÷ 残業時間」（実際に払われた単価）。
// 年度の最初でまだ残業代の明細がないときだけ、昇給後の基本給から予想（去年度の「実際÷計算式」の比をかけて合わせる）（2026-11-17 本人の指摘で実績を優先）
const otYH=e=>{const p=e&&e.items&&e.items.pay,kn=e&&e.items&&e.items.kin;if(!p||!kn)return null;
  const yk=Object.keys(p).filter(k=>/時間外|残業/.test(k)&&!/深夜|休日|休出|遡及|差額|調整/.test(k)),hk=Object.keys(kn).find(k=>/残業|時間外/.test(k)&&!/深夜|休日|休出/.test(k));
  const y=yk.reduce((a,k)=>a+(+p[k]||0),0),h=hk?+kn[hk]||0:0;return y>0&&h>0?{y,h}:null};
const baseOf=e=>{const c=otCands(e);return c?c[0].v:0};
// 残業時給＝基礎賃金（基本給＋地域手当＋スキル手当）÷ 164時間 × 1.25（2026-11-17）。
// その年度でいちばん新しい明細の金額を使う＝昇給後の明細が1枚入れば新しい単価。明細の「時間外手当÷残業時間」の実績もならべて答え合わせ
const KISO=/基本給|地域手当|スキル/;
const kisoOf=e=>{const p=e&&e.items&&e.items.pay;if(!p)return null;const ks=Object.keys(p).filter(k=>KISO.test(k)&&!/調整|遡及|差額/.test(k));if(!ks.some(k=>/基本給/.test(k)))return null;
  return{v:ks.reduce((a,k)=>a+(+p[k]||0),0),names:ks}};
// 休日出勤(1.35倍)・深夜割増(0.25)用の「基礎賃金÷164」（2026-11-22）
window.recBase=fy=>{const ks=Object.keys(R.m).filter(k=>live(R.m[k])&&R.m[k].items).sort().filter(k=>fyOfPay(k)===fy);
  for(const k of ks.slice().reverse()){const kb=kisoOf(R.m[k]);if(kb)return kb.v/164}return 0};
window.recOtRate=fy=>{const ks=Object.keys(R.m).filter(k=>live(R.m[k])&&R.m[k].items).sort(),inFy=ks.filter(k=>fyOfPay(k)===fy);if(!inFy.length)return null;
  // 答え合わせは、いちばん新しい月の「時間外手当÷残業時間」だけ（4月昇給→5月支給分までは前の単価で払われ、6月に遡及残業代でまとめて精算されるので、4・5月支給はくらべない）
  let Y=0,H=0,n=0,actK=null;for(const k of inFy.slice().reverse()){if(/-0[45]$/.test(k))continue;const o=otYH(R.m[k]);if(o){Y=o.y;H=o.h;n=1;actK=k;break}}
  const act=H>0?Math.round(Y/H):0;let lastK=null,kb=null;for(const k of inFy.slice().reverse()){kb=kisoOf(R.m[k]);if(kb){lastK=k;break}}
  if(kb){const rate=Math.ceil(kb.v/164*1.25-1e-9); // 円未満は切り上げ（本人の明細で一致を確認ずみ）
    return{rate,how:`基礎賃金 ${kb.v.toLocaleString()}円（${kb.names.join("＋")}）÷ 164時間 × 1.25（${+lastK.slice(5)}月支給の明細）`+(act?`<br>明細の実績：時間外手当 ÷ 残業時間 ＝ ${act.toLocaleString()}円（${+actK.slice(5)}月支給・ちがい ${act-rate>=0?"+":"−"}${Math.abs(act-rate).toLocaleString()}円）`:"")}}
  if(act)return{rate:act,how:`明細の時間外手当 ${Y.toLocaleString()}円 ÷ 残業 ${Math.round(H*10)/10}時間（${+actK.slice(5)}月支給）`};
  return null};
function mirrorOt(pk){const e=R.m[pk],w=addM(pk,-1);if(!S.otMonths)S.otMonths={};
  if(live(e)&&((+e.oh||0)>0||(+e.oy||0)>0))S.otMonths[w]={h:+e.oh||0,y:+e.oy||0,t:"pay"};
  else if(e&&(e.del||e.otSet)&&S.otMonths[w]&&S.otMonths[w].t==="pay")delete S.otMonths[w];
  save()}

// ===== 同期(勤怠ノートの sync から呼ばれる) =====
window.recForSync=()=>R.sync?{m:R.m,b:R.b,w:R.w,f:R.f,p:R.p,fu:window.fuForSync?window.fuForSync():{},ok:window.okForSync?window.okForSync():{}}:null; // fu＝ふるさと納税の入力（2026-12-14 追加。Apps Script は data を丸ごと保存するので変更なし）
window.recMerge=rr=>{const out={changed:false,remoteOld:false};if(!R.sync)return out;rr=rr||{};
  for(const kind of["m","b","w","f","p"]){const L=R[kind],X=rr[kind]||{};
    for(const k of new Set([...Object.keys(L),...Object.keys(X)])){const a=L[k],b=X[k],au=a?(+a.u||0):-1,bu=b?(+b.u||0):-1;
      if(bu>au){L[k]=b;out.changed=true;if(kind==="m")mirrorOt(k)}else if(au>bu)out.remoteOld=true}}
  if(window.fuMerge){const f=window.fuMerge(rr.fu);if(f.changed)out.changed=true;if(f.remoteOld)out.remoteOld=true}
  if(window.okMerge){const f=window.okMerge(rr.ok);if(f.changed)out.changed=true;if(f.remoteOld)out.remoteOld=true} // 💰 おかね（okane.js、2026-12-28）
  if(out.changed){try{fixAll()}catch(e){}storeR();if(typeof renderOt==="function")renderOt()}
  return out};
window.recRefresh=()=>{badge();if(tab==="ok"&&document.activeElement&&document.activeElement.closest&&document.activeElement.closest("#recBody input"))return; /* おかねの入力中は描き直さない */if(draft&&R.m[draft.pk]&&(+R.m[draft.pk].u||0)>(draft.at||0))draft=null;if($r("recSheet")&&$r("recSheet").classList.contains("show"))draw()};

// ===== 画面 =====
let selSlip=null,tab="in",selP=latestPay(),selFY=fyOfPay(latestPay()),flash="",selItem="",editP=null,editW=null;
// ファーちゃんのセリフ（歌と甘いものが好きな女の子。歌はたまに入る程度）。前向きなものだけ
const UP_PRAISE=["手取り、去年の同じ月よりふえてるよ！ママ、ほんとにがんばってるね✨","すごいすごい！去年よりふえてる〜！ママはえらいなぁ💕","ふえてる〜！ママのがんばり、ちゃんと数字に出てるよ✨"];
const UP_PLAN=["お祝いに、いっしょにパンケーキ食べに行きたいな🥞🧸","カラオケ行こうよ！ファーちゃん、ママのために1曲歌うね🎤🧸","おうちでふたりでお茶したいな☕🧸","ケーキ屋さんで好きなケーキ選ぼうよ🍰🧸","おいしいチョコでお祝いしたいな🍫🧸","はちみつたっぷりのおやつ食べたいな🍯🧸","ヨーグレット買ってほしいな…えへへ🧸"];
const SONG_CHEERS=["おつかれさまの歌、歌ってあげるね♪ ママはえらい〜🎵🧸","今月の明細、きれいにしまっておいたよ📚 チョコひとつどうぞ🍫🧸"];
const pick=a=>a[Math.floor(Math.random()*a.length)],dayPick=a=>a[jstNow().getDate()%a.length];
const bearSay=t=>`<div class="recBear"><img src="rec-bear.webp" alt=""><div>${t}</div></div>`;
// 保存したときのひとこと：去年の同じ月（賞与は去年の同じ賞与）より手取りがふえていたら、ほめてお出かけのおねだり
function saveFlash(pk){const e=R.m[pk],p=R.m[addM(pk,-12)],b=R.b[pk],pb=R.b[addM(pk,-12)];
  if(live(b)&&live(pb)&&(+b.n||0)>(+pb.n||0))return`🧸 ボーナス、去年よりふえてるよ！すごいね〜✨ ${pick(UP_PLAN)}`;
  if(live(e)&&live(p)&&(+e.n||0)>(+p.n||0))return`🧸 ${pick(UP_PRAISE)} ${pick(UP_PLAN)}`;
  return"🧸 "+pick(CHEERS.concat(SONG_CHEERS))}
// タブのいちばん上のひとこと
function tabSay(){
  if(tab==="in")return dayPick(["明細がきたら、ここに入れてね。ファーちゃんがきれいに整理しておくよ📚","今日も記録室をおそうじ中だよ🧹 明細、いつでも待ってるね","ママの明細、ひとつずつ大事にしまっておくね📚 ふんふ〜ん♪"]);
  if(tab==="see"){const k=Object.keys(R.m).filter(x=>live(R.m[x])&&+R.m[x].n).sort().pop(),p=k&&R.m[addM(k,-12)];
    if(k&&live(p)&&(+R.m[k].n||0)>(+p.n||0))return`最近の手取り、去年の同じ月よりふえてるね！ママ、がんばってるね✨ ${dayPick(UP_PLAN)}`;
    return dayPick(["ママのがんばりの記録だよ📈 ゆっくり見ていってね","グラフ、見やすく並べておいたよ。はちみつなめながら見よっか🍯","ママが毎月がんばってきたあしあとだよ📈🧸"])}
  const t=fyTotals(selFY),pv=fyTotals(selFY-1),cur=fyOfPay(latestPay());
  if(selFY>=cur){const f=forecast(selFY);if(f&&f.done){const pg=pv.g+pv.bg;
    return pg&&f.g>pg?`このままいくと、今年度の年収は去年度より多くなりそう！ママ、がんばってるね✨ ${dayPick(UP_PLAN)}`:`今年度の見込みを出してみたよ🔮 ママのがんばり、ちゃんと積み上がってるよ🧸`}}
  if(selFY<cur&&pv.cnt&&t.n+t.bn>pv.n+pv.bn)return`${selFY}年度、去年度より手取りがふえてるよ！すごいね〜✨ ${dayPick(UP_PLAN)}`;
  return dayPick(["1年ぶんのまとめだよ。ママ、ほんとにおつかれさま💕 いっしょにケーキ食べよ🍰","今年度もいっしょにがんばってるね！ファーちゃん、ずっと応援してるよ🧸","1年ぶん、よくがんばりました💮 おいわいの歌をプレゼント♪🎵"])}
const CHEERS=["今月もおつかれさま！ママ、えらいよ🧸","記録ありがと！ちゃんと見守ってるからね🧸","今月もがんばったね〜。わたしにもはちみつちょうだい🍯","ばっちり記録できたよ！来月もいっしょにがんばろ🧸","おつかれさま！ママのがんばり、ぜんぶ覚えておくね📚"];
// 明細の内訳: items={kin:勤怠,pay:支給,ded:控除,tot:合計} それぞれ {項目名:数値}。memo=備考
const CATS=[["kin","⏱ 勤怠"],["pay","💴 支給"],["ded","🧾 控除"],["tot","🧮 合計"]];
const CATN={kin:"勤怠",pay:"支給",ded:"控除",tot:"合計"};
const sumIt=(e,cat,re)=>{let t=0;const o=e&&e.items&&e.items[cat];if(o)for(const k in o)if(re.test(k))t+=+o[k]||0;return t};
const tatekae=e=>sumIt(e,"pay",/立替|精算/);
const shaho=e=>{let t=0;const o=e&&e.items&&e.items.ded;if(o)for(const k in o)if(/保険|厚生年金/.test(k)&&!/生命|団体|損害|個人/.test(k))t+=+o[k]||0;return t};
const zeikin=e=>sumIt(e,"ded",/税/);
const toNum=v=>{v=String(v).replace(/[,，円¥\s]/g,"");const t=v.match(/^(\d+):(\d{1,2})$/);return t?+t[1]+(+t[2])/60:Math.max(0,+v||0)};
const FMT=(cat,v)=>cat==="kin"?String(+v):(+v).toLocaleString();
let draft=null; // 入れる画面で編集中の内訳
function collectDraft(){if(!draft)return;const b=$r("recBody");if(!b)return;
  b.querySelectorAll("input[data-ic]").forEach(i=>{const c=i.dataset.ic,n=i.dataset.in;if(!draft.items[c])draft.items[c]={};draft.items[c][n]=i.value.trim()});
  const m=$r("rMemo");if(m)draft.memo=m.value;
  for(const id of["rG","rN","rOH","rOY","rBG","rBN"]){const el=$r(id);if(el)draft.f[id]=el.value}}
function inputVal(id){const v=$r(id)&&$r(id).value.trim();return v===""?"":Math.max(0,+v||0)}

// 年末年始手当の照合：明細の支給で名前に「年末年始」が入る項目と、勤怠ノートの見込みをくらべる（項目名は1月の明細で要確認）
function nenHtml(pk){const w=addM(pk,-1);let k=null;try{k=window.ktMonth?window.ktMonth(w):null}catch(e){}
  const e=live(R.m[pk])?R.m[pk]:null,pay=(e&&e.items&&e.items.pay)||{};let a=null;
  for(const n in pay)if(/年末年始/.test(n))a=(a||0)+(+pay[n]||0);
  if(!(k&&k.nenDays)&&a==null)return"";
  let h=`<div class="recChk">🎍 年末年始手当　明細 <b>${a==null?"まだ":YEN(a)}</b>　／　勤怠ノート <b>${YEN(k?k.nenYen:0)}</b>${k&&k.nenDays?`（${k.nenDays}日）`:""}<br>`;
  if(a==null)return h+`<span class="recNote">明細を入れたら照らし合わせるよ</span></div>`;
  return h+(a===(k?k.nenYen:0)?`<span class="ktOk">✓ 一致してるよ！</span>`:`<span class="ktNg">✗ ちがうよ</span>　12/30〜1/3に出た日と、4時間未満の日がないか見てみてね`)+`</div>`}
function checkHtml(pk){
  const ot=otOf(pk),w=addM(pk,-1),wm=+w.slice(5);
  if(!ot)return`<div class="recNote">残業の明細を入れると、${wm}月の勤怠ノートと照らし合わせるよ</div>`;
  const k=window.ktDetail?window.ktDetail(w):null;
  if(!k||!k.workDays)return`<div class="recNote">${wm}月は勤怠ノートに勤務がないから、照らし合わせはできないよ</div>`;
  if(k.fixedDays<k.workDays)return`<div class="recNote">${wm}月は勤怠ノートにまだ記録してない日が${k.workDays-k.fixedDays}日あるよ。全部そろったら照らし合わせるね</div>`;
  const rate=+S.otRate||0;
  let h=`<div class="recChk">明細 <b>${ot.h}時間・${YEN(ot.y)}</b>　／　勤怠ノート <b>${k.otH}時間・${YEN(k.yen)}</b><br>`;
  if(ot.h===k.otH&&ot.y===k.yen)return h+`<span class="ktOk">✓ 一致してるよ！</span></div>`;
  h+=`<span class="ktNg">✗ ちがうよ</span>`;
  if(ot.h===k.otH){const per=ot.h?Math.round(ot.y/ot.h):0;
    return h+`<br>時間は合ってるから、<b>残業時給のちがい</b>かも。設定の残業時給は ${rate?YEN(rate):"未入力"}、明細から割ると ${YEN(per)}/時間だよ（設定 → 残業時給で直せるよ）</div>`}
  const dh=ot.h-k.otH,tg=Math.abs(dh)*60,rem=k.ot%60;
  h+=`<br>明細のほうが <b>${Math.abs(dh)}時間${dh>0?"多い":"少ない"}</b>よ。`;
  if(Math.abs(dh)===1&&rem>=15&&rem<=45)h+=`<br>🧸 勤怠ノートの合計は${Math.floor(k.ot/60)}時間${rem}分で、丸め（30分で切り上げ）の境目に近いよ。15〜30分くらいのずれでも1時間変わるよ`;
  const W="日月火水木金土",lab=d=>{const t=new Date(d);return`${+d.slice(5,7)}/${+d.slice(8)}(${W[t.getDay()]})`},hm=m=>`${Math.floor(m/60)}時間${P2(m%60)}分`.replace(/^0時間/,"");
  let list=[];
  if(dh<0){list=k.days.filter(x=>x.extra>0||x.miss>0).sort((a,b)=>Math.abs(a.extra-tg)-Math.abs(b.extra-tg)).slice(0,6)
      .map(x=>`<li>${lab(x.d)} 追加残業 +${hm(x.extra)}${x.miss?`（うち休憩がとれなかった${x.miss}分）`:""}${Math.abs(x.extra-tg)<=15?" ← 差とほぼ同じ":""}</li>`);
    h+=`<br>記録した残業が明細に入ってないかも。見てみる日：`}
  else{list=k.days.filter(x=>x.auto&&!x.paid).slice(-8).map(x=>`<li>${lab(x.d)} 記録なし（定時あつかい）</li>`)
      .concat(k.days.filter(x=>x.noShift).map(x=>`<li>${lab(x.d)} シフトなしで勤務</li>`));
    h+=`<br>残業したのに記録してない日があるかも。見てみる日：`}
  h+=list.length?`<ul>${list.join("")}</ul>`:`<br>当てはまりそうな日は見つからなかったよ。単価や丸めのちがいかも`;
  return h+`<div class="recNote">勤怠ノートの📅今月の勤務記録から、その日を見直せるよ</div></div>`}

function drawIn(){
  const pk=selP,e=live(R.m[pk])?R.m[pk]:{};
  if(!draft||draft.pk!==pk)draft={pk,at:Date.now(),items:JSON.parse(JSON.stringify(e.items||{})),memo:e.memo||"",f:{}};const F=(id,v)=>draft.f[id]!=null?draft.f[id]:(v??""),ot=otOf(pk),w=addM(pk,-1),bn=bonusOf(pk),be=bn&&live(R.b[pk])?R.b[pk]:{};
  const[y,m]=pk.split("-").map(Number),isFuture=pk>latestPay();
  let h=`<div class="recNav"><button id="rPrev" aria-label="前へ">‹</button><div>${y}年${m}月の給料<small>${MDW(salDate(pk))}支給${isFuture?"（まだ先）":""}</small></div><button id="rNext" aria-label="次へ">›</button></div>`;
  h+=bearSay(flash||tabSay());
  h+=`<div class="recBox recPdf"><button class="ktBtn main" id="rPdfBtn">📥 ファイルを読み込む</button><input type="file" id="rPdf" accept=".pdf,.zip,application/pdf,application/zip" multiple style="display:none">
    <div class="recNote" id="rImpMsg">${impMsg||"明細のPDF（何枚でも）か、フォルダごとダウンロードした .zip を選んでね。iPhoneの中だけで読むよ（シフトやタイムシートのCSVもここから入れられるよ）"}</div></div>`;
  if((live(R.m[pk])||(bn&&live(R.b[pk])))&&editP!==pk)return h+viewIn(pk,e,ot,w,bn,be);
  h+=`<div class="recNote" style="margin:-2px 0 8px">✏️ 書きかえ中だよ。終わったら下の「この内容で記録する」を押してね</div>`;
  h+=`<div class="recBox"><div class="bt">💰 給料明細</div><div class="recGrid">
    <label>総支給額（円）<input id="rG" type="number" inputmode="numeric" min="0" value="${F("rG",e.g)}" placeholder="0"></label>
    <label>手取り・差引支給額（円）<input id="rN" type="number" inputmode="numeric" min="0" value="${F("rN",e.n)}" placeholder="0"></label>
    <label>残業時間（時間）<input id="rOH" type="number" inputmode="decimal" min="0" value="${F("rOH",ot?ot.h:"")}" placeholder="0"></label>
    <label>残業代（円）<input id="rOY" type="number" inputmode="numeric" min="0" value="${F("rOY",ot?ot.y:"")}" placeholder="0"></label>
  </div><div class="recNote">残業は${+w.slice(5)}月に働いた分（明細の「時間外」の数字）。残業カウンターにもそのまま入るよ</div></div>`;
  if(bn)h+=`<div class="recBox"><div class="bt">🎁 ${bn.n}（${MDW(bonDate(pk))}支給）</div><div class="recGrid">
    <label>総支給額（円）<input id="rBG" type="number" inputmode="numeric" min="0" value="${F("rBG",be.g)}" placeholder="0"></label>
    <label>手取り・差引支給額（円）<input id="rBN" type="number" inputmode="numeric" min="0" value="${F("rBN",be.n)}" placeholder="0"></label></div></div>`;
  {const it=draft.items,has=CATS.some(([c])=>it[c]&&Object.keys(it[c]).length);
   h+=`<details class="recBox"${has?" open":""}><summary class="bt">📄 明細の内訳${has?"":"（読み込みで自動で入るよ）"}</summary>`;
   for(const[c,lab]of CATS){const o=it[c]||{},ks=Object.keys(o);if(!ks.length)continue;
     h+=`<div class="recSub">${lab}</div><div class="recItems">`+ks.map(k=>`<label><span>${k.replace(/[<>&"]/g,"")}</span><input type="text" inputmode="decimal" data-ic="${c}" data-in="${k.replace(/"/g,"&quot;")}" value="${String(o[k]).replace(/"/g,"&quot;")}"></label>`).join("")+`</div>`}
   h+=`<div class="recAdd"><select id="rAddC">${CATS.map(([c,l])=>`<option value="${c}"${c==="pay"?" selected":""}>${CATN[c]}</option>`).join("")}</select><input id="rAddN" type="text" placeholder="項目名"><input id="rAddV" type="text" inputmode="decimal" placeholder="金額"><button class="ktBtn" id="rAddB">＋足す</button></div>
     <label class="recMemoL">📝 備考・メモ<textarea id="rMemo" rows="2" placeholder="例：標準報酬月額が変わった など">${(draft.memo||"").replace(/</g,"&lt;")}</textarea></label>
     <div class="recNote">金額を空にして記録すると、その項目は消えるよ。勤怠の時間は「34」や「34:00」でOK</div></details>`}
  h+=`<button class="recSave" id="rSave">✔ この内容で記録する</button>`;
  if(editP===pk)h+=`<div style="text-align:center"><button class="recLink" id="rEditCancel">書きかえずにもどる</button></div>`;
  h+=`<div class="recBox"><div class="bt">🔍 勤怠ノートと照らし合わせ（${+w.slice(5)}月勤務）</div>${checkHtml(pk)}${nenHtml(pk)}</div>`;
  if(editP===pk)h+=`<div style="text-align:center"><button class="recLink" id="rDel">この月の記録を消す</button></div>`;
  return h}
// 記録ずみの月：数字は見るだけ（タップしても書きかわらない）
function itTbl(items){return CATS.filter(([c])=>items&&Object.keys(items[c]||{}).length).map(([c,l])=>`<div class="recSub">${l}</div><div class="recImpIt">${Object.entries(items[c]).map(([k,v])=>`<span>${k.replace(/</g,"&lt;")}</span><b>${FMT(c,v)}</b>`).join("")}</div>`).join("")}
function viewIn(pk,e,ot,w,bn,be){const V=v=>v===""||v==null?"—":YEN(v);let h="";
  if(live(R.m[pk]))h+=`<div class="recBox"><div class="bt">💰 給料明細</div><div class="recSum">
      <div><small>総支給額</small><b>${V(e.g)}</b></div><div><small>手取り・差引支給額</small><b>${V(e.n)}</b></div>
      <div><small>残業時間（${+w.slice(5)}月勤務）</small><b>${ot?ot.h+"時間":"—"}</b></div><div><small>残業代</small><b>${ot?YEN(ot.y):"—"}</b></div></div>
      ${e.items?`<details><summary class="recNote">📄 明細の内訳を見る</summary>${itTbl(e.items)}</details>`:""}
      ${e.memo?`<div class="recNote" style="margin-top:6px">📝 ${e.memo.replace(/</g,"&lt;")}</div>`:""}</div>`;
  if(bn&&live(R.b[pk]))h+=`<div class="recBox"><div class="bt">🎁 ${bn.n}（${MDW(bonDate(pk))}支給）</div><div class="recSum">
      <div><small>総支給額</small><b>${V(be.g)}</b></div><div><small>手取り・差引支給額</small><b>${V(be.n)}</b></div></div>
      ${be.items?`<details><summary class="recNote">📄 明細の内訳を見る</summary>${itTbl(be.items)}</details>`:""}
      ${be.memo?`<div class="recNote" style="margin-top:6px">📝 ${be.memo.replace(/</g,"&lt;")}</div>`:""}</div>`;
  h+=`<div class="recBox"><div class="bt">🔍 勤怠ノートと照らし合わせ（${+w.slice(5)}月勤務）</div>${checkHtml(pk)}${nenHtml(pk)}</div>`;
  h+=`<div style="text-align:center;margin-top:4px"><button class="ktBtn" id="rEdit">✏️ この月を書きかえる</button></div>`;
  return h}

function bars(vals,labels,fmt,cls){const mx=Math.max(1,...vals.map(v=>v||0));
  return`<div class="recBars ${cls||""}">`+vals.map((v,i)=>`<div class="c"><div class="v">${v?fmt(v):""}</div><div class="b${v?"":" none"}" style="height:${v?Math.max(4,Math.round(v/mx*88)):2}px"></div><div class="l">${labels[i]}</div></div>`).join("")+`</div>`}
// 🧾 明細を1枚まるごと見る（みるタブ）。選んだ月（給料・賞与）の勤怠・支給・控除・合計をぜんぶ並べる
function slipView(ms){const have=[];for(const k of ms){if(live(R.m[k]))have.push({k,t:"m",l:`${+k.slice(5)}月`});if(live(R.b[k]))have.push({k,t:"b",l:+k.slice(5)===6?"夏🎁":"冬🎁"})}
  if(!have.length)return"";if(selSlip&&!have.some(x=>x.k===selSlip.k&&x.t===selSlip.t))selSlip=null;
  const chips=`<div class="slipChips">${have.map(x=>`<button type="button" data-sk="${x.k}" data-st="${x.t}" class="${selSlip&&x.k===selSlip.k&&x.t===selSlip.t?"on":""}">${x.l}</button>`).join("")}</div>`;
  if(!selSlip)return`<div class="recBox"><div class="bt">🧾 明細を見る</div><div class="recNote" style="margin:0 0 4px">見たい月を押してね</div>${chips}</div>`;
  const e=selSlip.t==="m"?R.m[selSlip.k]:R.b[selSlip.k],V=v=>v===""||v==null?"—":YEN(v);
  const dt=selSlip.t==="m"?salDate(selSlip.k):bonDate(selSlip.k),ttl=selSlip.t==="m"?`${+selSlip.k.slice(0,4)}年${+selSlip.k.slice(5)}月の給料明細`:`${+selSlip.k.slice(0,4)}年 ${bonusOf(selSlip.k).n}の明細`;
  const ded=e.items&&e.items.ded?Object.values(e.items.ded).reduce((a,v)=>a+(+v||0),0):null;
  return`<div class="recBox"><div class="bt">🧾 明細を見る</div>
    ${chips}
    <div class="slipCard"><button type="button" class="slipX" id="slipX">とじる ▲</button><div class="slipT">${ttl}<small>${MDW(dt)}支給</small></div>
      <div class="recSum"><div><small>総支給額</small><b>${V(e.g)}</b></div><div><small>手取り（差引支給額）</small><b>${V(e.n)}</b></div>${ded!=null?`<div class="wide"><small>控除の合計</small><b>${YEN(ded)}</b></div>`:""}</div>
      ${e.items?itTbl(e.items):`<div class="recNote">この月は内訳がないよ（手入力の月）</div>`}
      ${e.memo?`<div class="recSub">📝 備考</div><div class="recNote">${e.memo.replace(/</g,"&lt;")}</div>`:""}</div></div>`}
function fyNav(){return`<div class="recNav"><button id="rFyPrev" aria-label="前の年度">‹</button><div>${selFY}年度<small>${selFY}年4月〜${selFY+1}年3月の支給</small></div><button id="rFyNext" aria-label="次の年度">›</button></div>`}
function drawSee(){
  const ms=fyMonths(selFY),lb=ms.map(k=>+k.slice(5)+"月");
  const net=ms.map(k=>live(R.m[k])?+R.m[k].n||0:0),oh=ms.map(k=>{const o=otOf(k);return o?o.h:0});
  let h=fyNav()+bearSay(tabSay());
  h+=drawPayFc();
  h+=`<div class="recBox" id="rNetBox"><div class="bt">💰 毎月の手取り<small style="font-weight:normal;font-size:11px;color:var(--sub)">　棒をタップすると明細が見られるよ</small></div>${bars(net,lb,MAN)}</div>`;
  h+=slipView(ms);
  {const names=[];for(const k in R.m){const e=R.m[k];if(!live(e)||!e.items)continue;for(const[c]of CATS)for(const n in(e.items[c]||{})){const id=c+"|"+n;if(!names.includes(id))names.push(id)}}
   const order=Object.fromEntries(CATS.map(([c],i)=>[c,i]));names.sort((a,b)=>order[a.split("|")[0]]-order[b.split("|")[0]]);
   if(names.length){if(!names.includes(selItem))selItem=names.find(x=>/^kin\|.*(残業|時間外)/.test(x))||names.find(x=>/残業|時間外/.test(x))||names[0];
     const[c,n]=selItem.split("|"),val=k=>{const e=R.m[k];return live(e)&&e.items&&e.items[c]&&e.items[c][n]!=null?+e.items[c][n]:0};
     h+=`<div class="recBox"><div class="bt">📊 項目ごとの推移</div><select id="rItem" class="recSel">${CATS.map(([cc,l])=>{const g=names.filter(x=>x.startsWith(cc+"|"));return g.length?`<optgroup label="${CATN[cc]}">${g.map(x=>`<option value="${x.replace(/"/g,"&quot;")}"${x===selItem?" selected":""}>${x.split("|")[1]}</option>`).join("")}</optgroup>`:""}).join("")}</select>`;
     h+=bars(ms.map(val),lb,v=>c==="kin"?String(Math.round(v*10)/10):v>=10000?MAN(v):v.toLocaleString(),"it");
     const rows=ms.map(k=>{const a=val(k),p=val(addM(k,-12));if(!a&&!p)return"";const d=a&&p?a-p:null;
       return`<tr><td>${+k.slice(5)}月</td><td>${a?FMT(c,a):"—"}</td><td>${p?FMT(c,p):"—"}</td><td class="${d>0?"recUp":d<0?"recDown":""}">${d==null||!d?"":(d>0?"+":"")+FMT(c,Math.abs(d)).replace(/^/,d<0?"-":"")}</td></tr>`}).join("");
     if(rows)h+=`<table class="recTbl"><tr><th>月</th><th>今年度</th><th>前年度</th><th>差</th></tr>${rows}</table>`;
     const memos=ms.filter(k=>live(R.m[k])&&R.m[k].memo).map(k=>`<li><b>${+k.slice(5)}月</b> ${R.m[k].memo.replace(/</g,"&lt;")}</li>`);
     if(memos.length)h+=`<div class="recNote" style="margin-top:6px">📝 明細の備考</div><ul class="recMemo">${memos.join("")}</ul>`;
     h+=`</div>`}}
  h+=`<div class="recBox"><div class="bt">🌙 残業時間（明細）</div>${bars(oh,lb,v=>v+"h","ot")}<div class="recNote">支給月で並べてるよ（11月＝10月に働いた分）</div></div>`;
  const rows=ms.map(k=>{const a=live(R.m[k])?+R.m[k].n||0:0,p=live(R.m[addM(k,-12)])?+R.m[addM(k,-12)].n||0:0;if(!a&&!p)return"";
    const d=a&&p?a-p:null;return`<tr><td>${+k.slice(5)}月</td><td>${a?YEN(a):"—"}</td><td>${p?YEN(p):"—"}</td><td class="${d>0?"recUp":d<0?"recDown":""}">${d==null?"":(d>0?"+":"")+d.toLocaleString()}</td></tr>`}).join("");
  h+=`<div class="recBox"><div class="bt">📅 去年の同じ月とくらべる（手取り）</div>${rows?`<table class="recTbl"><tr><th>月</th><th>今年度</th><th>前年度</th><th>差</th></tr>${rows}</table>`:`<div class="recNote">まだ記録がないよ。「📝 入れる」から明細を入れてね</div>`}</div>`;
  const bs=ms.filter(k=>bonusOf(k)).map(k=>{const b=live(R.b[k])?R.b[k]:null,p=live(R.b[addM(k,-12)])?R.b[addM(k,-12)]:null;
    return`<tr><td>${bonusOf(k).n}</td><td>${b&&+b.n?YEN(b.n):"—"}</td><td>${p&&+p.n?YEN(p.n):"—"}</td><td>${b&&p&&+b.n&&+p.n?((b.n-p.n>0?"+":"")+(b.n-p.n).toLocaleString()):""}</td></tr>`}).join("");
  h+=`<div class="recBox"><div class="bt">🎁 賞与（手取り）</div><table class="recTbl"><tr><th></th><th>今年度</th><th>前年度</th><th>差</th></tr>${bs}</table></div>`;
  return h}
// ===== 今年度の見込み（予想） =====
// まだの月は「去年の同じ月 × 今年ののび率」（のび率は記録ずみの月どうしで比べる。0.85〜1.2倍に収める）。去年の同じ月がなければ今年の平均。
// 賞与は去年の同じ賞与 ×（今年のもう片方の賞与ののび率）。予想した値は R.f[最後に記録した支給月]={g,n,u} に控えて、年度が終わったら答え合わせ
const gOf=e=>(+e.g||0)-tatekae(e),okM=e=>live(e)&&(+e.g||+e.n);
const clampR=(a,b)=>b>0?Math.min(1.2,Math.max(.85,a/b)):1;
function forecast(fy){const ms=fyMonths(fy),done=ms.filter(k=>okM(R.m[k])),miss=ms.filter(k=>!okM(R.m[k]));
  const bks=[`${fy}-06`,`${fy}-12`],bmiss=bks.filter(k=>!live(R.b[k]));
  if(!miss.length&&!bmiss.length)return null;
  let sg=0,sn=0,pg=0,pn=0;for(const k of done){const q=R.m[addM(k,-12)];if(okM(q)){sg+=gOf(R.m[k]);sn+=+R.m[k].n||0;pg+=gOf(q);pn+=+q.n||0}}
  const rg=clampR(sg,pg),rn=clampR(sn,pn),avg=f=>done.length?done.reduce((a,k)=>a+f(R.m[k]),0)/done.length:null;
  const ag=avg(gOf),an=avg(e=>+e.n||0);
  let g=0,n=0,fg=0,fn=0,unk=0;
  for(const k of done){g+=gOf(R.m[k]);n+=+R.m[k].n||0}
  for(const k of miss){const q=R.m[addM(k,-12)];if(okM(q)){fg+=gOf(q)*rg;fn+=(+q.n||0)*rn}else if(ag!=null){fg+=ag;fn+=an}else unk++}
  for(const k of bks){const b=R.b[k];if(live(b)){g+=+b.g||0;n+=+b.n||0;continue}
    const q=R.b[addM(k,-12)],o=bks.find(x=>x!==k),ob=R.b[o],oq=R.b[addM(o,-12)];
    const rb=live(ob)&&live(oq)?clampR(+ob.g||0,+oq.g||0):1,rbn=live(ob)&&live(oq)?clampR(+ob.n||0,+oq.n||0):1;
    if(live(q)){fg+=(+q.g||0)*rb;fn+=(+q.n||0)*rbn}else if(live(ob)&&o<k){fg+=+ob.g||0;fn+=+ob.n||0}}
  const r1000=v=>Math.round(v/1000)*1000;
  return{g:r1000(g+fg),n:r1000(n+fn),ag:g,an:n,miss,bmiss,unk,rg,done:done.length,last:done.length?done[done.length-1]:null}}
// 保存したときに、いまの予想を控える（年度が終わったら答え合わせに使う）
function snapF(){let ch=false;const fy=fyOfPay(latestPay());for(const y of[fy,fy-1]){const f=forecast(y);if(!f||!f.last||f.unk)continue;
  const o=R.f[f.last];if(!o||o.g!==f.g||o.n!==f.n){R.f[f.last]={g:f.g,n:f.n,u:Date.now()};ch=true}}return ch}
const MAN1=v=>`${(v/10000).toFixed(1)}万円`;
function drawFc(fy,t){const cur=fyOfPay(latestPay());
  if(fy>=cur){const f=forecast(fy);if(!f||!f.done)return"";
    const lm=f.miss.length?`${+f.miss[0].slice(5)}月〜${+f.miss[f.miss.length-1].slice(5)}月の給料`:"",lb=f.bmiss.map(k=>+k.slice(5)===6?"夏の賞与":"冬の賞与").join("・");
    const p=fyTotals(fy-1),pg=p.g+p.bg,pn=p.n+p.bn,pct=Math.round((f.rg-1)*1000)/10;
    return`<div class="recFc"><div class="fcT">🔮 ${fy}年度の見込み<span>予想</span></div>
      <div class="fcRow"><div><small>年収の見込み</small><b>約${MAN1(f.g)}</b>${pg?`<small>去年度 ${MAN1(pg)}</small>`:""}</div><div><small>手取りの見込み</small><b>約${MAN1(f.n)}</b>${pn?`<small>去年度 ${MAN1(pn)}</small>`:""}</div></div>
      <div class="recNote" style="margin-top:6px">※これは予想だよ。記録ずみの${f.done}か月分の実際の数字に、まだの${[lm,lb].filter(Boolean).join("と")}を「去年の同じ月 × 今年ののび（${pct>=0?"+":""}${pct}%）」で足してるよ。明細を入れるたびに見直して、年度が終わったら答え合わせするね${f.unk?`（${f.unk}か月分は去年の記録がなくて計算に入ってないよ）`:""}</div></div>`}
  const snaps=Object.keys(R.f).filter(k=>live(R.f[k])&&fyOfPay(k)===fy).sort();if(!snaps.length)return"";
  const ag=t.g+t.bg,an=t.n+t.bn,d=(v,a)=>{const x=v-a,pc=a?Math.round(x/a*1000)/10:0;return`${x>=0?"+":"−"}${MAN1(Math.abs(x))}（${pc>=0?"+":"−"}${Math.abs(pc)}%）`};
  return`<div class="recFc"><div class="fcT">🔮 ${fy}年度の予想の答え合わせ</div>
    <div class="recNote" style="margin:2px 0 6px">実際：年収 ${MAN1(ag)}／手取り ${MAN1(an)}</div>
    <table class="fcTbl"><tr><th>いつの予想</th><th>年収の予想</th><th>手取りの予想</th></tr>${snaps.map(k=>`<tr><td>${+k.slice(5)}月支給まで</td><td>${MAN1(R.f[k].g)}<small>${d(R.f[k].g,ag)}</small></td><td>${MAN1(R.f[k].n)}<small>${d(R.f[k].n,an)}</small></td></tr>`).join("")}</table>
    <div class="recNote">＋は予想が実際より多かった、−は少なかった、だよ</div></div>`}
// ===== 次の給料の予想（手取り） =====
// 土台はいちばん新しい明細：固定の支給と社会保険料・住民税はそのまま、残業・深夜・休みの日の割増は勤怠ノートの見込みに差しかえ、所得税は支給の比で概算。
// 深夜早朝の手当はほぼ無いので入れない（本人の希望 2026-11-22）。賞与はふくまない。予想は R.p[支給月]={g,n,u} に控えて、明細が入ったら答え合わせ
const VAR_PAY=/時間外|残業|深夜|休日|休出|早朝|遡及|差額|調整|立替|精算|慶弔|見舞|賞与|年末年始/;
const VAR_DED=/調整|差額|年末|欠勤/;
function payForecast(){
  const ks=Object.keys(R.m).filter(k=>live(R.m[k])&&R.m[k].items&&okM(R.m[k])).sort();
  if(!ks.length)return null;
  const tp=addM(latestPay(),1);if(okM(R.m[tp]))return null; // もう明細がある月は予想しない（答え合わせ側で出す）
  const bk=ks[ks.length-1],base=R.m[bk],tw=addM(tp,-1);
  let kt=null;try{kt=window.ktMonth?window.ktMonth(tw):null}catch(e){}
  const pay={};
  for(const n in(base.items.pay||{}))if(!VAR_PAY.test(n))pay[n]=+base.items.pay[n]||0;
  if(kt&&kt.yen)pay["時間外手当（見込み）"]=kt.yen;
  if(kt&&kt.nightYen)pay["深夜割増（見込み）"]=kt.nightYen;
  if(kt&&kt.holYen)pay["休日割増（見込み）"]=kt.holYen;
  if(kt&&kt.nenYen)pay["年末年始手当（見込み）"]=kt.nenYen;
  const g=Object.values(pay).reduce((a,v)=>a+v,0),gb=gOf(base);
  const ded={};let taxB=0;
  for(const n in(base.items.ded||{})){if(/所得税/.test(n)){taxB+=+base.items.ded[n]||0;continue}if(VAR_DED.test(n))continue;ded[n]=+base.items.ded[n]||0}
  const taxF=taxB&&gb>0?Math.round(taxB*g/gb):taxB;
  if(taxF)ded["所得税（概算）"]=taxF;
  const dd=Object.values(ded).reduce((a,v)=>a+v,0);
  return{tp,tw,bk,g,n:g-dd,pay,ded,kt,taxF}}
function snapP(){const f=payForecast();if(!f)return false;const o=R.p[f.tp];
  if(!o||o.g!==f.g||o.n!==f.n){R.p[f.tp]={g:f.g,n:f.n,u:Date.now()};return true}return false}
// 明細がふだんとちがって、予想がズレやすい支給月（2026-11-22 本人OK）
const PAY_ODD={12:"12月は年末調整で所得税が戻ったり引かれたりするから、実際とズレやすいよ。",6:"6月は住民税が新しい年度の金額に変わるから、ズレやすいよ。",7:"7月は昇給分と遡及残業代が入るから、実際は予想より多めになりやすいよ。",10:"10月は社会保険料が見直されるから、ズレやすいよ。"};
function drawPayFc(){
  let h="";
  const ak=Object.keys(R.p).filter(k=>live(R.p[k])&&okM(R.m[k])).sort();
  if(ak.length){const k=ak[ak.length-1],f=R.p[k],a=R.m[k],ag=gOf(a),an=+a.n||0,d=an-f.n;
    h+=`<div class="recFc"><div class="fcT">🎯 ${+k.slice(5)}月支給の答え合わせ</div>
    <div class="fcRow"><div><small>手取りの予想</small><b>${YEN(f.n)}</b></div><div><small>実際の手取り</small><b>${YEN(an)}</b><small>差 ${d>=0?"+":"−"}${Math.abs(d).toLocaleString()}円</small></div></div>
    <div class="recNote" style="margin-top:6px">支給の予想 ${YEN(f.g)} → 実際 ${YEN(ag)} だったよ${PAY_ODD[+k.slice(5)]?`（${PAY_ODD[+k.slice(5)].replace(/から、.*$/,"")}から、ズレやすい月やったよ）`:""}</div></div>`}
  const f=payForecast();if(!f)return h;
  const m=+f.tp.slice(5),wm=+f.tw.slice(5);
  const ktLine=!f.kt?`${wm}月の勤怠の見込みはまだ取れてないよ`:f.kt.hasShift?`残業 ${f.kt.otH}時間・${YEN(f.kt.yen)}${f.kt.nightYen?`、深夜 ${YEN(f.kt.nightYen)}`:""}${f.kt.holYen?`、休みの日の割増 ${YEN(f.kt.holYen)}`:""}（勤怠ノートの見込み${f.kt.fixedDays<f.kt.workDays?`、記録済み ${f.kt.fixedDays}日／出勤 ${f.kt.workDays}日`:""})`:`${wm}月のシフトがまだ入ってないから、残業分は入ってないよ`;
  const floor=f.kt&&f.kt.hasShift&&f.kt.fixedDays<f.kt.workDays;
  const floorLine=!f.kt||!f.kt.hasShift?"":floor?`まだ記録してない日の追加残業は入ってへんから、この金額は下限やよ。残業を記録するたびに、ここから増えていくね。`:`勤務は全部記録済みやから、ほぼ確定の見込みやよ。`;
  h+=`<div class="recFc"><div class="fcT">🔮 次の給料の予想<span>予想</span></div>
    <div class="recNote" style="margin:2px 0 4px">${m}月${salD(+f.tp.slice(0,4),m)}日ごろ支給（${wm}月に働いた分）</div>
    <div class="fcRow"><div><small>支給の見込み</small><b>約${YEN(f.g)}</b></div><div><small>手取りの見込み${floor?"（いまの下限）":""}</small><b>約${YEN(f.n)}</b></div></div>
    <div class="recNote" style="margin-top:6px">※これは予想だよ。土台は${+f.bk.slice(5)}月支給の明細：固定の支給と社会保険料・住民税はそのまま、${ktLine}、所得税は支給の比で概算。賞与はふくまないよ。${floorLine}${PAY_ODD[m]||""}明細を入れたら答え合わせするね🧸</div></div>`;
  return h}
// 明細の勤怠欄の有休（「有休・有給・年休」を含む項目）。明細の勤怠は前の月に働いた分なので、5月〜翌4月支給の明細を足す
function slipPaid(fy){let sum=0,hit=false;for(let i=0;i<12;i++){const k=addM(`${fy}-05`,i),e=R.m[k];if(!live(e)||!e.items||!e.items.kin)continue;
  for(const n in e.items.kin){const q=String(n).normalize("NFKC").replace(/\s/g,"");if(/有休|有給|年休/.test(q)&&!/残|時間/.test(q)){sum+=+String(e.items.kin[n]).replace(/[^\d.\-]/g,"")||0;hit=true}}}
  return hit?Math.round(sum*10)/10:null}
function fyTotals(fy){const ms=fyMonths(fy);let g=0,n=0,cnt=0,oh=0,oy=0,bg=0,bnn=0,sh=0,zei=0,tk=0;
  for(const k of ms){const e=R.m[k];if(live(e)&&(+e.g||+e.n)){g+=+e.g||0;n+=+e.n||0;cnt++;sh+=shaho(e);zei+=zeikin(e);tk+=tatekae(e)}const o=otOf(k);if(o){oh+=o.h;oy+=o.y}
    const b=R.b[k];if(live(b)){bg+=+b.g||0;bnn+=+b.n||0;sh+=shaho(b);zei+=zeikin(b)}}
  return{g:g-tk,n,cnt,oh,oy,bg,bn:bnn,sh,zei,tk}}
// 源泉徴収票（暦年ごと）。R.w[西暦]={pay支払金額,after給与所得控除後,ded所得控除の合計,tax源泉徴収税額,shaho社会保険料等,seiho生命保険料控除,kiso基礎控除,memo摘要,u}
const GW=[["pay","支払金額"],["after","給与所得控除後の金額"],["ded","所得控除の額の合計額"],["tax","源泉徴収税額"],["shaho","社会保険料等の金額"],["seiho","生命保険料の控除額"],["kiso","基礎控除の額"]];
let selW=null;
// 給与所得控除後の金額（所得税法の速算。162.5万〜660万は4000円未満切り捨ての額で計算。2025年分から最低65万円・190万円まで）
function kyuyoShotoku(x,y){if(x<=0)return 0;const A=Math.floor(x/4000)*4000,lo=y>=2025?1900000:1625000,mn=y>=2025?650000:y>=2020?550000:650000;
  if(x<=lo)return Math.max(0,x-mn);if(x<1800000)return Math.floor(A*.6+100000);if(x<3600000)return Math.floor(A*.7-80000);if(x<6600000)return Math.floor(A*.8-440000);
  if(x<8500000)return Math.floor(x*.9-1100000);return x-1950000}
function drawGensen(){const cy=+todayK().slice(0,4);if(selW==null){const ks=Object.keys(R.w).filter(k=>live(R.w[k])).sort();selW=ks.length?+ks[ks.length-1]:cy-1}
  const e=live(R.w[selW])?R.w[selW]:{},rw=selW-2018;
  // 明細から出した同じ年（1〜12月支給）の合計
  let g=0,tax=0,sh=0,n=0;for(let m=1;m<=12;m++){const k=`${selW}-${P2(m)}`;for(const x of[R.m[k],R.b[k]]){if(!live(x))continue;g+=(+x.g||0)-tatekae(x);tax+=sumIt(x,"ded",/所得税/)+sumIt(x,"tot",/過不足|年調|年末調整/);sh+=shaho(x);if(x===R.m[k])n++}}
  let h=`<div class="recBox"><div class="bt">🧾 源泉徴収票</div><div class="recNav"><button id="rWPrev">‹</button><div>${selW}年分<small>令和${rw}年分（1〜12月に支給された分）</small></div><button id="rWNext">›</button></div>`;
  if(live(R.w[selW])&&editW!==selW){h+=`<div class="recSum">${GW.filter(([k])=>e[k]!=null&&e[k]!=="").map(([k,l])=>`<div><small>${l}</small><b>${YEN(e[k])}</b></div>`).join("")}</div>
      ${e.memo?`<div class="recNote" style="margin-top:6px">摘要：${e.memo.replace(/</g,"&lt;")}</div>`:""}
      <div style="text-align:center;margin-top:8px"><button class="ktBtn" id="rWEdit">✏️ ${selW}年分を書きかえる</button></div>`}
  else{h+=`
    <div class="recGrid">${GW.map(([k,l])=>`<label>${l}<input type="number" inputmode="numeric" min="0" data-gw="${k}" value="${e[k]??""}" placeholder="0"></label>`).join("")}</div>
    <label class="recMemoL">摘要<textarea id="rWMemo" rows="2" placeholder="例：定額減税 30,000円">${(e.memo||"").replace(/</g,"&lt;")}</textarea></label>
    <button class="recSave" id="rWSave" style="font-size:15px;padding:10px">✔ ${selW}年分を記録する</button>${editW===selW?`<div style="text-align:center"><button class="recLink" id="rWCancel">書きかえずにもどる</button></div>`:""}`}
  // 源泉徴収票の「支払金額」との照らし合わせ（支払金額は1〜12月支給の“課税される”支給の合計。通勤手当などの非課税分は入らない）
  const NT=/通勤|交通費|非課税|慶弔|見舞|祝金/,ntBy={};for(let m=1;m<=12;m++){const k=`${selW}-${P2(m)}`;for(const x of[R.m[k],R.b[k]]){if(!live(x)||!x.items||!x.items.pay)continue;for(const nm in x.items.pay)if(NT.test(nm)&&!/立替|精算/.test(nm))ntBy[nm]=(ntBy[nm]||0)+(+x.items.pay[nm]||0)}}
  const nt=Object.values(ntBy).reduce((a,v)=>a+v,0),pay=+e.pay||0;
  if(n&&!live(R.w[selW])){const ep=g-nt,after=kyuyoShotoku(ep,selW),kiso=selW<=2019?380000:selW<=2024?480000:null,row=(l,v)=>`<div><small>${l}</small><b>${YEN(v)}</b></div>`;
    h+=`<div class="recBox recEst" style="margin-top:8px"><div class="bt">📄 明細から出した推定（${selW}年分）<span class="estTag">推定</span></div>
      <div class="recSum">${row("支払金額",ep)}${row("給与所得控除後の金額",after)}${row("源泉徴収税額",tax)}${row("社会保険料等の金額",sh)}${kiso?row("基礎控除の額",kiso):""}</div>
      <div class="recNote">※源泉徴収票がない年の、明細${n}か月分${n<12?"（12か月そろってないから、少なめに出てるよ）":""}から出した推定だよ。支払金額＝総支給−通勤手当・慶弔見舞金など、給与所得控除後＝その年の計算式、源泉徴収税額＝毎月の所得税＋年末調整。生命保険料控除・所得控除の合計は明細にのってないから出せないよ。本物が必要なときは会社にもう一度出してもらうか、区役所の課税証明書を使ってね</div></div>`}
  if(n&&live(R.w[selW])){h+=`<div class="recBox" style="margin-top:8px"><div class="bt">🔍 明細と源泉徴収票のくらべっこ（${selW}年1〜12月支給・${n}か月分${n<12?"・そろってないよ":""}）</div>
    <table class="recTbl"><tr><td>総支給の合計（給料＋賞与、立替精算をのぞく）</td><td style="text-align:right">${YEN(g)}</td></tr>
    ${Object.keys(ntBy).map(nm=>`<tr><td>　− ${nm}（非課税）</td><td style="text-align:right">−${YEN(ntBy[nm])}</td></tr>`).join("")}
    <tr><td><b>＝ 課税される支給</b></td><td style="text-align:right"><b>${YEN(g-nt)}</b></td></tr>
    ${pay?`<tr><td>源泉徴収票の支払金額</td><td style="text-align:right">${YEN(pay)}</td></tr><tr><td>ちがい</td><td style="text-align:right">${pay-(g-nt)>=0?"+":"−"}${YEN(Math.abs(pay-(g-nt)))}</td></tr>`:""}
    ${e.tax!=null&&e.tax!==""?`<tr><td>所得税（明細の合計／源泉徴収票）</td><td style="text-align:right">${YEN(tax)}／${YEN(e.tax)}</td></tr>`:""}
    ${e.shaho!=null&&e.shaho!==""?`<tr><td>社会保険料（明細の合計／源泉徴収票）</td><td style="text-align:right">${YEN(sh)}／${YEN(e.shaho)}</td></tr>`:""}</table>
    <div class="recNote">まとめタブの「年収」は年度（4月〜翌3月支給）の合計で、通勤手当なども入った総支給だよ。源泉徴収票の支払金額は1〜12月支給の、課税される分だけの合計だから、ちがう数字になるよ。所得税 ${YEN(tax)}・社会保険料 ${YEN(sh)}</div></div>`}
  const ys=Object.keys(R.w).filter(k=>live(R.w[k])).sort();
  if(ys.length>1)h+=`<table class="recTbl" style="margin-top:8px"><tr><th>年分</th><th>支払金額</th><th>源泉徴収税額</th><th>社会保険料等</th></tr>${ys.map(y=>`<tr><td>${y}</td><td>${YEN(R.w[y].pay)}</td><td>${YEN(R.w[y].tax)}</td><td>${YEN(R.w[y].shaho)}</td></tr>`).join("")}</table>`;
  return h+`</div>`}
// ===== 🎁 ふるさと納税シミュレーター（2026-12-14 本人の希望） =====
// その年（1〜12月支給）の明細から給与収入・社会保険料を出し、源泉徴収票（前の年）から生命保険料控除などを入れて、
// 自己負担2,000円でおさまる寄附の上限の目安と、寄附した額ごとの「税金が減る額・自己負担」を出す。
// 入力（年ごとの手入力の値）は端末内 yumebell_furusato だけに保存（記録室の同期・GASのやり取りは変えない。個人の数字はコードに書かない）
// 計算のもと：総務省 ふるさと納税のしくみ（控除額の計算）。所得税＝(寄附−2千円)×所得税率×1.021、住民税基本分＝(寄附−2千円)×10%、
// 特例分＝(寄附−2千円)×(90%−所得税率×1.021)（上限：住民税所得割（調整控除後）の20%）。特例分の所得税率は「住民税の課税所得−人的控除差調整額」で決める。
// 所得税の基礎控除・給与所得控除の最低額は年分ごと（2025年分：58万＋上乗せ、2026・27年分：62万＋上乗せ〈合計所得489万以下は＋42万、655万以下は＋5万〉、給与所得控除の最低74万）。住民税の基礎控除は43万
const FK="yumebell_furusato";let FU;try{FU=JSON.parse(localStorage.getItem(FK)||"{}")}catch(e){FU={}}
window.fuForSync=()=>FU;
window.fuMerge=X=>{const out={changed:false,remoteOld:false};X=X&&typeof X==="object"?X:{};
  for(const k of new Set([...Object.keys(FU),...Object.keys(X)])){if(!/^\d{4}$/.test(k))continue;const a=FU[k],b=X[k]&&typeof X[k]==="object"?X[k]:null,au=a?(+a.u||0):-1,bu=b?(+b.u||0):-1;
    if(bu>au){FU[k]=b;out.changed=true}else if(au>bu)out.remoteOld=true}
  if(out.changed){try{localStorage.setItem(FK,JSON.stringify(FU))}catch(e){}if(typeof fuD!=="undefined")fuD=null}
  return out};
const fuSave=y=>{if(y!=null&&FU[y])FU[y].u=Date.now();try{localStorage.setItem(FK,JSON.stringify(FU))}catch(e){}if(y!=null&&R.sync&&window.ktTouch)window.ktTouch()}; // 年ごとに u（更新時刻）をつけて、記録室の同期（data.rec.fu）で新しいほうを使う
const fuKisoI=(gi,y)=>{if(gi>23500000)return 0;if(y>=2026&&y<=2027)return gi<=4890000?1040000:gi<=6550000?670000:620000;
  if(y>=2028)return gi<=1320000?990000:620000;if(y===2025)return gi<=1320000?950000:gi<=3360000?880000:gi<=4890000?680000:gi<=6550000?630000:580000;return 480000};
const fuKyuyo=(x,y)=>{if(x<=0)return 0;const mn=y>=2026&&y<=2027?740000:y>=2028?690000:y>=2025?650000:550000;
  const A=Math.floor(x/4000)*4000;let a=x<1800000?Math.floor(A*.6+100000):x<3600000?Math.floor(A*.7-80000):x<6600000?Math.floor(A*.8-440000):x<8500000?Math.floor(x*.9-1100000):x-1950000;
  return Math.max(0,Math.min(a,x-mn))};
const fuRate=t=>t<=1950000?.05:t<=3300000?.1:t<=6950000?.2:t<=9000000?.23:t<=18000000?.33:t<=40000000?.4:.45;
const fuItax=t=>{const r=[[1950000,.05,0],[3300000,.1,97500],[6950000,.2,427500],[9000000,.23,636000],[18000000,.33,1536000],[40000000,.4,2796000],[1/0,.45,4796000]].find(z=>t<=z[0]);return Math.max(0,t*r[1]-r[2])};
let fuY=null,fuD=null;
function fuBase(y){ // 明細から：その年の課税される支給・社会保険料（そろってない月は、入っている給料の月の平均で足す）
  const NT=/通勤|交通費|非課税|慶弔|見舞|祝金/;let pay=0,sh=0,nm=0,mPay=0,mSh=0,bon=0;const have=[];
  for(let m=1;m<=12;m++){const k=`${y}-${P2(m)}`;const e=R.m[k];
    if(live(e)&&(+e.g)){const nt=e.items&&e.items.pay?Object.keys(e.items.pay).filter(n=>NT.test(n)&&!/立替|精算/.test(n)).reduce((a,n)=>a+(+e.items.pay[n]||0),0):0;
      const v=(+e.g||0)-tatekae(e)-nt;pay+=v;sh+=shaho(e);nm++;mPay+=v;mSh+=shaho(e);have.push(m)}
    const b=R.b[k];if(live(b)&&(+b.g)){const v=(+b.g||0)-tatekae(b);pay+=v;sh+=shaho(b);bon++}}
  const miss=12-nm,avgP=nm?mPay/nm:0,avgS=nm?mSh/nm:0;
  return{pay:Math.round(pay+avgP*miss),sh:Math.round(sh+avgS*miss),nm,miss,bon,have}}
function fuCalc(y,o){
  const pay=o.pay,gi=fuKyuyo(pay,y); // 給与所得（＝合計所得）
  const sp=o.spouse?1:0,dep=Math.max(0,+o.dep||0),dis=[0,1,2,3].includes(+o.dis)?+o.dis:0;
  // 障害者控除（0なし／1障害者／2特別障害者／3同居特別障害者）：所得税・住民税・人的控除差
  const disI=[0,270000,400000,750000][dis],disJ=[0,260000,300000,530000][dis],disD=[0,10000,100000,220000][dis];
  const lifeI=+o.lifeI||0,lifeJ=o.lifeJ!==""&&o.lifeJ!=null?+o.lifeJ:Math.min(70000,Math.round(lifeI*70000/120000)),eqI=+o.eq||0,eqJ=Math.min(25000,Math.round(eqI/2));
  const other=(+o.ideco||0)+(+o.med||0);
  const dedI=o.sh+lifeI+eqI+other+fuKisoI(gi,y)+sp*380000+dep*380000+disI;
  const dedJ=o.sh+lifeJ+eqJ+other+(gi<=24000000?430000:0)+sp*330000+dep*330000+disJ;
  const tI=Math.max(0,Math.floor((gi-dedI)/1000)*1000),tJ=Math.max(0,Math.floor((gi-dedJ)/1000)*1000);
  const jinteki=50000+sp*50000+dep*50000+disD; // 人的控除差（基礎・配偶者・一般扶養はそれぞれ5万円、障害者1万・特別障害者10万・同居特別障害者22万）
  const chosei=tJ<=2000000?Math.min(jinteki,tJ)*.05:Math.max(jinteki-(tJ-2000000),50000)*.05;
  const wari=Math.max(0,Math.floor(tJ*.1-chosei)); // 住民税の所得割（調整控除後、税額控除の前）
  const rJ=fuRate(Math.max(0,tJ-jinteki)),rI=tI>0?fuRate(tI):0;
  const lim=wari>0?Math.floor(wari*.2/(.9-rJ*1.021))+2000:0;
  const at=(D,one)=>{const b=Math.max(0,Math.min(D,gi*.3)-2000),bI=Math.max(0,Math.min(D,gi*.4)-2000);
    const kihon=Math.floor(b*.1),tok=Math.floor(Math.min(b*(.9-rJ*1.021),wari*.2));
    const itax=one?0:Math.floor(bI*rI*1.021),shin=one?Math.floor(tok*(rJ*1.021)/(.9-rJ*1.021)):0;
    const tot=kihon+tok+itax+shin;return{kihon,tok,itax,shin,tot,burden:D-tot,jumin:kihon+tok+shin}};
  return{gi,dedI,dedJ,tI,tJ,wari,rJ,rI,lim,at,itaxBase:Math.floor(fuItax(tI)*1.021)}}
function drawFuru(){const cy=+todayK().slice(0,4);if(fuY==null)fuY=cy;const y=fuY,st=FU[y]||{},B=fuBase(y);
  const wPrev=live(R.w[y-1])?R.w[y-1]:null;
  const v=(k,d)=>st[k]!=null&&st[k]!==""?st[k]:d;
  const o={pay:+v("pay",B.pay),sh:+v("sh",B.sh),lifeI:+v("lifeI",wPrev&&wPrev.seiho!=null&&wPrev.seiho!==""?+wPrev.seiho:0),lifeJ:v("lifeJ",""),eq:+v("eq",0),ideco:+v("ideco",0),med:+v("med",0),spouse:!!st.spouse,dep:+v("dep",0),dis:+st.dis||0};
  const C=fuCalc(y,o),one=st.mode!=="kakutei",done=+v("done",0);
  if(fuD==null)fuD=C.lim||0;const D=Math.max(0,+fuD||0),r=C.at(D,one),left=Math.max(0,C.lim-done);
  const pct=n=>`${Math.round(n*100)}%`,inp=(k,l,val,ph,note)=>`<label>${l}<input type="number" inputmode="numeric" min="0" data-fu="${k}" value="${val}" placeholder="${ph||0}">${note?`<small style="font-size:var(--fs-2xs)">${note}</small>`:""}</label>`;
  let h=`<div class="recBox fuBox" style="margin-top:12px"><div class="bt">🎁 ふるさと納税シミュレーター</div>
  <div class="recNav"><button id="fuPrev" aria-label="前の年">‹</button><div>${y}年の寄附<small>令和${y-2018}年分の税金・${y+1}年度の住民税で引かれる</small></div><button id="fuNext" aria-label="次の年">›</button></div>`;
  h+=fuSet(y)+(o.pay&&(o.spouse||o.dis)?fuGain(y,o,C):"")+fuForm(y,o,B,inp,wPrev);
  if(!o.pay){return h+`<div class="recNote">${y}年に支給された明細がまだないよ。明細を入れるか、上の「✏️ 給与・保険料などの数字」の「給与収入」に見込みを入れてね</div></div>`}
  h+=`<div class="fuHero"><small>自己負担2,000円でおさまる寄附の上限（目安）</small><b>${YEN(C.lim)}</b>
    ${done?`<small>この年にもう寄附した ${YEN(done)} → のこり <b>${YEN(left)}</b></small>`:""}</div>
  <div class="fuTry"><label>寄附する額をためす<input type="number" inputmode="numeric" min="0" step="1000" id="fuD" value="${D}"></label>
    <div class="seg" id="fuMode"><button data-m="one" class="${one?"on":""}">ワンストップ特例</button><button data-m="kakutei" class="${one?"":"on"}">確定申告</button></div></div>
  <div class="recSum">
    <div><small>税金が減る額（合計）</small><b>${YEN(r.tot)}</b></div>
    <div><small>自己負担</small><b class="${D>C.lim+999?"fuOver":""}">${YEN(r.burden)}</b></div>
    ${one?"":`<div><small>所得税から戻る（確定申告のあと）</small><b>${YEN(r.itax)}</b></div>`}
    <div><small>住民税から減る（${y+1}年6月〜の1年）</small><b>${YEN(r.jumin)}</b></div>
    <div class="wide"><small>住民税は毎月だいたい</small><b>${YEN(r.jumin/12)} 少なくなる</b></div></div>
  ${D>C.lim+999?`<div class="recNote fuWarn">⚠️ 上限をこえた分（${YEN(Math.max(0,D-C.lim))}くらい）は、ほとんど税金から引かれないよ</div>`:""}
  ${!one&&C.rI<C.rJ&&D>2000?`<div class="recNote">💡 ${fuY}年分は所得税の基礎控除が大きいので、所得税の税率（${Math.round(C.rI*100)}%）が上限の計算で使う税率（${Math.round(C.rJ*100)}%）より低いよ。確定申告だとそのぶん自己負担が2,000円より少しふえるよ（ワンストップ特例なら2,000円のまま）</div>`:""}
  <table class="recTbl" style="margin-top:8px">
    <tr><td>給与収入（${B.nm}か月分の明細${B.bon?`＋賞与${B.bon}回`:""}${B.miss&&st.pay==null?`・のこり${B.miss}か月は平均で見込み`:""}）</td><td style="text-align:right">${YEN(o.pay)}</td></tr>
    <tr><td>給与所得（給与所得控除のあと）</td><td style="text-align:right">${YEN(C.gi)}</td></tr>
    <tr><td>所得税の課税所得／税率</td><td style="text-align:right">${YEN(C.tI)}／${pct(C.rI)}</td></tr>
    <tr><td>住民税の課税所得</td><td style="text-align:right">${YEN(C.tJ)}</td></tr>
    <tr><td>住民税の所得割（調整控除のあと）</td><td style="text-align:right">${YEN(C.wari)}</td></tr>
    <tr><td>上限の計算で使う所得税率</td><td style="text-align:right">${pct(C.rJ)}</td></tr></table>
  <div class="recNote">上限＝住民税の所得割×20%÷（90%−所得税率×1.021）＋2,000円（総務省の計算式）。${y}年分は所得税の基礎控除が大きくなった年なので、源泉徴収票の金額とはちがうことがあるよ。ワンストップ特例は寄附先が5か所までで、医療費控除などで確定申告する年は使えないよ。住宅ローン控除がある年は、ワンストップのほうが引かれる額が多くなることがあるよ。あくまで目安だから、ぎりぎりまでにしないほうが安心だよ</div>
  </div>`+drawFuCheck();
  return h}
// 🔍 去年の寄附の答え合わせ（2026-12-14 本人：「目で見てちゃんと反映してるんやな、いくら安くなってるかの実感が欲しい」）
// A年の寄附 → A+1年6月〜A+2年5月支給の明細の住民税で引かれる。源泉徴収票（なければ明細）から「寄附なし／寄附ありなら」の住民税を計算して、明細の実際の住民税とならべる。
// 住民税＝所得割（調整控除後）＋均等割と森林環境税 5,000円（東京23区：区3,000・都1,000・森林環境税1,000）
function fuCheckYear(){const t=todayK(),cy=+t.slice(0,4),cm=+t.slice(5,7);const started=y=>cy>y+1||(cy===y+1&&cm>=6);
  return started(fuY)?fuY:started(fuY-1)?fuY-1:null}
function drawFuCheck(){const A=fuCheckYear();if(A==null)return"";const w=live(R.w[A])?R.w[A]:null,st=FU[A]||{},B=fuBase(A);
  const pay=w&&+w.pay?+w.pay:B.pay,sh=w&&w.shaho!=null&&w.shaho!==""?+w.shaho:B.sh,life=w&&w.seiho!=null&&w.seiho!==""?+w.seiho:0;
  const done=+st.done||0,one=st.mode!=="kakutei";
  const ms=Array.from({length:12},(_,i)=>{const mm=6+i;return`${A+1+Math.floor((mm-1)/12)}-${P2((mm-1)%12+1)}`});
  const act=ms.map(k=>{const e=R.m[k];return live(e)&&e.items&&e.items.ded?sumIt(e,"ded",/住民税/):null});
  const got=act.filter(v=>v!=null&&v>0);
  let h=`<div class="recBox fuChk2" style="margin-top:10px"><div class="bt">🔍 ${A}年の寄附の答え合わせ</div><div class="recNote" style="margin:0 0 6px">${A}年に寄附した分は、${A+1}年6月〜${A+2}年5月の給料から引かれる住民税が少なくなるよ</div>
    <div class="fuTry"><label>${A}年に寄附した額<input type="number" inputmode="numeric" min="0" step="1000" data-fuc="done" value="${done||""}" placeholder="例：60000"></label></div>`;
  if(!done)return h+`<div class="recNote">👆 寄附した額を入れると、答え合わせできるよ（寄附金受領証明書やサイトの寄附履歴の合計）</div></div>`;
  if(!pay)return h+`<div class="recNote">${A}年の源泉徴収票か明細がないから計算できないよ。記録室に入れてね</div></div>`;
  if(!got.length)return h+`<div class="recNote">${A+1}年6月からの明細に「住民税」がまだないよ。明細を入れると答え合わせできるよ</div></div>`;
  const C=fuCalc(A,{pay,sh,lifeI:life,lifeJ:"",eq:0,ideco:0,med:0,spouse:!!st.spouse,dep:+st.dep||0,dis:+st.dis||0}),r=C.at(done,one);
  const noY=C.wari+5000,yesY=Math.max(5000,noY-r.jumin);
  // 実際の月額：6月は端数がのるので、7月以降の月があればそのいちばん多い値（ふつうの月）を使う
  const later=act.slice(1).filter(v=>v!=null&&v>0),cnt={};later.forEach(v=>cnt[v]=(cnt[v]||0)+1);
  const typ=later.length?+Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]||b-a)[0]:act[0];
  const noM=noY/12,yesM=yesY/12,mx=Math.max(noM,yesM,typ)*1.08;
  const near=Math.abs(typ-yesM)<Math.abs(typ-noM),eff=noM-typ,big=r.jumin/12>=800;
  const bar=(l,v,cls,sub)=>`<div class="fuBar ${cls}"><div class="l">${l}</div><div class="t"><i style="width:${Math.max(4,v/mx*100)}%"></i></div><div class="v">${YEN(v)}<small>${sub}</small></div></div>`;
  h+=`<div class="fuBars">${bar("寄附なしなら",noM,"no","／月（計算）")}${bar("寄附ありなら",yesM,"yes","／月（計算）")}${bar("実際の明細",typ,"act",`／月（${got.length}か月分）`)}</div>`;
  h+=!big?`<div class="recNote">寄附の額が小さいので、ちがいが見分けにくいよ</div>`
    :near?`<div class="fuOk">✅ ちゃんと反映されてるみたい！<br>寄附したおかげで、住民税が<b>月 約${YEN(Math.max(0,eff))}</b>（年 約${YEN(Math.max(0,eff)*12)}）かるくなってるよ🧸</div>`
    :`<div class="fuNg">🤔 実際の住民税は「寄附なしなら」に近いよ。ワンストップの申請書が届いてなかったかも。会社からもらう「特別徴収税額の決定通知書」の「税額控除額」を見るか、区役所に聞いてみてね</div>`;
  h+=`<table class="recTbl" style="margin-top:6px"><tr><td>${A}年の給与収入（${w&&+w.pay?"源泉徴収票":"明細から"}）</td><td style="text-align:right">${YEN(pay)}</td></tr>
    <tr><td>寄附なしの住民税（年・計算）</td><td style="text-align:right">${YEN(noY)}</td></tr>
    <tr><td>寄附で住民税から引かれる額（年・計算${one?"・ワンストップ":"・確定申告"}）</td><td style="text-align:right">−${YEN(r.jumin)}</td></tr>
    <tr><td>実際の住民税（明細${got.length}か月分の合計）</td><td style="text-align:right">${YEN(got.reduce((a,v)=>a+v,0))}</td></tr></table>
  <div class="recNote">計算は源泉徴収票の数字（生命保険料控除をふくむ）と住民税の決まりで出した目安だよ。医療費控除・扶養・住宅ローン控除などがあるとずれるよ（配偶者控除・障害者控除は上のシミュレーターでこの年を開いて入れると反映するよ）。6月は端数がのるので、7月からのふつうの月でくらべてるよ</div></div>`;
  return h}
// この年の控除の設定（いつも見えるところに。2026-12-14 本人：「入力がわかりづらいところにある」）
function fuSet(y){const st=FU[y]||{};
  return`<div class="fuSet"><div class="fuSetT">${y}年にうけている控除</div>
  <label class="fuChk"><input type="checkbox" id="fuSp" ${st.spouse?"checked":""}> 配偶者控除をうけている（夫婦の相手の所得が少ない）</label>
  <label class="fuChk fuDisL">障害者控除<select id="fuDis">${["なし","障害者（手帳3〜6級など）","特別障害者（手帳1・2級など）","同居特別障害者（特別障害者と同居）"].map((l,i)=>`<option value="${i}" ${(+st.dis||0)===i?"selected":""}>${l}</option>`).join("")}</select></label>
  <div class="fuSetN">年末調整や確定申告で、本人・夫婦の相手・扶養家族のぶんの障害者控除をうけている年に選んでね（夫婦の相手のぶんは、相手の所得が少ないときだけ）</div>
</div>`}
// 控除でかるくなった税金（配偶者控除・障害者控除のあり／なしを比べる）＋そのぶんを貯金する目安（2026-12-14 本人の希望）
function fuGain(y,o,C){const st=FU[y]||{},N=fuCalc(y,Object.assign({},o,{spouse:false,dis:0}));
  const itax=t=>Math.floor(fuItax(t)*1.021),dI=Math.max(0,itax(N.tI)-itax(C.tI)),dJ=Math.max(0,N.wari-C.wari),tot=dI+dJ;
  if(!tot)return"";const mon=Math.ceil(tot/12/100)*100,sav=Math.max(0,+st.sav||0),p=Math.min(100,Math.round(sav/tot*100));
  const nm=[o.spouse?"配偶者控除":"",o.dis?"障害者控除":""].filter(Boolean).join("・");
  return`<div class="fuGain"><div class="fuGainH">💰 ${nm}で かるくなる税金（目安）</div>
  <b class="fuGainB">${YEN(tot)}<small> / 年</small></b>
  <div class="fuGainR"><span>所得税 −${YEN(dI)}<small>（${y}年分の年末調整で戻る）</small></span><span>住民税 −${YEN(dJ)}<small>（${y+1}年6月〜の1年）</small></span></div>
  <div class="fuSetN" style="margin-top:0">申請が通っていれば、の計算だよ。年末調整の還付額と源泉徴収票（控除対象配偶者・障害者の欄）で確かめてね</div>
  <div class="fuGainS">このぶんは<b>なかったお金のつもりで貯金</b>しよう🧸 毎月 <b>${YEN(mon)}</b> ずつで1年ぴったり</div>
  <div class="fuBar act"><span class="l">貯金できた</span><span class="t"><i style="width:${p}%"></i></span><span class="v">${p}%</span></div>
  <div class="fuGainA"><label>${y}年に貯金した額<input type="number" inputmode="numeric" min="0" data-fu="sav" value="${sav||""}" placeholder="0"></label><button class="fuGainBtn" id="fuSavAdd" data-v="${mon}">＋${YEN(mon)} 貯金した</button></div>
  ${sav>=tot?`<div class="fuOk">✅ 今年のぶん、ぜんぶ貯金できたよ！</div>`:""}</div>`}
function fuForm(y,o,B,inp,wPrev){const st=FU[y]||{};
  return`<details class="fuForm" ${o.pay?"":"open"}><summary>✏️ 給与・保険料などの数字を見る・直す</summary>
  <div class="recGrid" style="margin-top:6px">
    ${inp("pay","給与収入（年間・非課税の通勤手当などをのぞく）",st.pay??"",B.pay,`明細から：${YEN(B.pay)}`)}
    ${inp("sh","社会保険料（年間）",st.sh??"",B.sh,`明細から：${YEN(B.sh)}`)}
    ${inp("lifeI","生命保険料控除（所得税）",st.lifeI??"",wPrev&&wPrev.seiho?wPrev.seiho:0,wPrev?`${y-1}年の源泉徴収票：${YEN(wPrev.seiho||0)}`:"源泉徴収票の「生命保険料の控除額」")}
    ${inp("lifeJ","生命保険料控除（住民税）",st.lifeJ??"","自動","空なら所得税の額から目安で計算（最大7万）")}
    ${inp("eq","地震保険料控除（所得税）",st.eq??"",0)}
    ${inp("ideco","iDeCoなど（小規模企業共済等掛金）",st.ideco??"",0)}
    ${inp("med","医療費控除など（確定申告する分）",st.med??"",0)}
    ${inp("dep","一般の扶養家族の人数",st.dep??"",0)}
    ${inp("done","この年にもう寄附した額",st.done??"",0)}
  </div>
  <div style="text-align:center;margin-top:6px"><button class="recLink" id="fuReset">明細から出した数字にもどす</button></div></details>`}
function bindFuru(){const on=(id,f)=>{const el=$r(id);if(el)el.onclick=f};const y=fuY;
  on("fuPrev",()=>{fuY--;fuD=null;draw()});on("fuNext",()=>{fuY++;fuD=null;draw()});
  const set=(k,val)=>{FU[y]=FU[y]||{};if(val===""||val==null)delete FU[y][k];else FU[y][k]=val;fuSave(y)};
  document.querySelectorAll("#recBody [data-fu]").forEach(i=>i.onchange=()=>{set(i.dataset.fu,i.value===""?"":+i.value);fuD=null;draw()});
  {const d=$r("fuD");if(d)d.onchange=()=>{fuD=+d.value||0;draw()}}
  document.querySelectorAll("#fuMode button").forEach(b=>b.onclick=()=>{set("mode",b.dataset.m==="one"?"":"kakutei");draw()});
  {const c=$r("fuSp");if(c)c.onchange=()=>{set("spouse",c.checked?1:"");fuD=null;draw()}}
  on("fuSavAdd",e=>{const v=+e.currentTarget.dataset.v||0;set("sav",(+((FU[y]||{}).sav)||0)+v);draw()});
  {const c=$r("fuDis");if(c)c.onchange=()=>{set("dis",+c.value||"");fuD=null;draw()}}
  document.querySelectorAll("#recBody [data-fuc]").forEach(i=>i.onchange=()=>{const A=fuCheckYear();if(A==null)return;FU[A]=FU[A]||{};if(i.value==="")delete FU[A][i.dataset.fuc];else FU[A][i.dataset.fuc]=+i.value;fuSave(A);draw()});
  on("fuReset",()=>{const o=FU[y]||{},n={};["done","spouse","dis","mode","sav"].forEach(k=>{if(o[k]!=null&&o[k]!=="")n[k]=o[k]});FU[y]=n;fuSave(y);fuD=null;draw()})}
// ===== 💴 税金の計算（2026-12-25 本人の希望） =====
// 「臨時収入の手取り」＝まとまったお金が給料に足されたときに、引かれるお金と残るお金の目安。「控除の入れ忘れ」＝過ぎた年に控除を足したら税金がいくら軽くなるか。
// 計算は fuCalc（ふるさと納税と同じもの）を「なし／あり」で2回まわして差を見るだけ。入力は端末内 yumebell_tax だけ（ふるさと納税・源泉徴収票の記録は書きかえない）
const TK="yumebell_tax";let TX;try{TX=JSON.parse(localStorage.getItem(TK)||"{}")||{}}catch(e){TX={}}
const txSave=()=>{try{localStorage.setItem(TK,JSON.stringify(TX))}catch(e){}};
const TX_DIS=["なし","障害者","特別障害者","同居特別障害者"];
// その年の計算のもと：手で直した数字 → 源泉徴収票 → 明細。どれもない年（来年など）は、いちばん近い前の年を借りる（by＝借りた年）
function txBase(y){for(let by=y;by>=y-3;by--){const st=FU[by]||{},w=live(R.w[by])?R.w[by]:{},pw=live(R.w[by-1])?R.w[by-1]:{},B=fuBase(by);
    const pick=(...a)=>{for(const v of a)if(v!=null&&v!=="")return+v||0;return 0};
    const pay=pick(st.pay,w.pay,B.pay);if(!pay)continue;
    const own=FU[y]||{},c=own.spouse||own.dis||own.dep?own:st;
    return{by,w,o:{pay,sh:pick(st.sh,w.shaho,B.sh),lifeI:pick(st.lifeI,w.seiho,pw.seiho),lifeJ:st.lifeJ!=null?st.lifeJ:"",eq:+st.eq||0,ideco:+st.ideco||0,med:by===y?+st.med||0:0,spouse:!!c.spouse,dep:+c.dep||0,dis:+c.dis||0}}}
  return null}
// 雇用保険料の率：いちばん新しい明細の「雇用保険÷総支給」。明細がなければ0.5%
function txKoyo(){const ks=Object.keys(R.m).filter(k=>live(R.m[k])&&R.m[k].items&&+R.m[k].g).sort();
  for(const k of ks.reverse()){const v=sumIt(R.m[k],"ded",/雇用/),g=(+R.m[k].g||0)-tatekae(R.m[k]);if(v>0&&g>0){const r=v/g;if(r>.002&&r<.012)return Math.round(r*2000)/2000}}return .005}
// 臨時収入 X円：{koyo雇用保険, dI所得税, dJ住民税, net1その年に残る, net最後に残る}
function txExtra(y,X){const b=txBase(y);if(!b||!(X>0))return null;const k=txKoyo(),koyo=Math.round(X*k),A=fuCalc(y,b.o),C=fuCalc(y,Object.assign({},b.o,{pay:b.o.pay+X,sh:b.o.sh+koyo}));
  const dI=Math.max(0,C.itaxBase-A.itaxBase),dJ=Math.max(0,C.wari-A.wari);return{b,k,koyo,dI,dJ,kiso:fuKisoI(A.gi,y)!==fuKisoI(C.gi,y),net1:X-koyo-dI,net:X-koyo-dI-dJ}}
// 控除の入れ忘れ：いまの記録（FU）の控除と、ためした控除の差。戻る所得税は、源泉徴収票の「源泉徴収税額」まで
function txMiss(y,sp,dis){const b=txBase(y);if(!b||b.by!==y)return null;const o0=Object.assign({},b.o,{spouse:false,dis:0}),A=fuCalc(y,o0),C=fuCalc(y,Object.assign({},o0,{spouse:!!sp,dis}));
  let dI=Math.max(0,A.itaxBase-C.itaxBase);const paid=b.w.tax!=null&&b.w.tax!==""?+b.w.tax||0:null;if(paid!=null)dI=Math.min(dI,paid);
  const dJ=Math.max(0,A.wari-C.wari);return{b,dI,dJ,tot:dI+dJ}}
function drawTax(){const cy=+todayK().slice(0,4),miss=TX.t==="miss";
  let h=`<div class="recBox txBox" style="margin-top:12px"><div class="bt">💴 税金の計算</div>
  <div class="seg" id="txMode"><button data-m="ex" class="${miss?"":"on"}">臨時収入の手取り</button><button data-m="miss" class="${miss?"on":""}">控除の入れ忘れ</button></div>`;
  if(!miss){const y=[cy,cy+1].includes(+TX.y)?+TX.y:cy,X=Math.max(0,Math.round(+TX.x||0)),r=txExtra(y,X);
    h+=`<div class="recNote">手当のさかのぼり分など、いつもの給料に足してもらえるお金が、いくら残るかの目安だよ</div>
    <div class="fuTry"><label>もらう額（税引き前）<input type="number" inputmode="numeric" min="0" step="1000" id="txX" value="${X||""}" placeholder="例：50000"></label>
      <label>もらう年<select id="txY">${[cy,cy+1].map(v=>`<option value="${v}" ${v===y?"selected":""}>${v}年</option>`).join("")}</select></label></div>`;
    if(!X)return h+`<div class="recNote">👆 もらう額を入れてみてね</div></div>`;
    if(!r)return h+`<div class="recNote">給料の明細か源泉徴収票がまだないから計算できないよ。「📝 入れる」から入れてね</div></div>`;
    const nm=[r.b.o.spouse?"配偶者控除":"",r.b.o.dis?"障害者控除":""].filter(Boolean).join("・");
    h+=`<div class="fuHero"><small>もらった年に残る額（目安）</small><b>${YEN(r.net1)}</b><small>次の年の住民税も引くと、さいごに <b>${YEN(r.net)}</b></small></div>
    <table class="recTbl"><tr><td>もらう額</td><td class="txR">${YEN(X)}</td></tr>
      <tr><td>雇用保険料（${Math.round(r.k*10000)/100}%）</td><td class="txR">−${YEN(r.koyo)}</td></tr>
      <tr><td>所得税（1年分で計算）</td><td class="txR">−${YEN(r.dI)}</td></tr>
      <tr><td>住民税（${y+1}年6月〜の1年）</td><td class="txR">−${YEN(r.dJ)}<small>月 約${YEN(r.dJ/12)}</small></td></tr></table>
    <div class="recNote">${r.b.by!==y?`${y}年の明細がまだないから、${r.b.by}年の収入と同じくらいとして計算したよ。`:""}${nm?`${nm}も入れて計算したよ。`:""}${r.kiso?"足すと所得税の基礎控除が1段下がる境目をこえるから、所得税がいつもより多めに出ているよ。":""}もらった月に引かれる所得税は少しちがうことがあるけど、年末調整で合うよ。健康保険と厚生年金は入れてないよ（毎月の給料が上がると、あとで見直されることがあるよ）。もう明細に入っているお金は、ここには入れないでね</div>`;
    return h+`</div>`}
  const y=+TX.my>=cy-5&&+TX.my<cy?+TX.my:cy-1,sp=!!TX.sp,dis=[0,1,2,3].includes(+TX.dis)?+TX.dis:0,r=txMiss(y,sp,dis),st=FU[y]||{};
  h+=`<div class="recNote">過ぎた年に控除を入れ忘れていたら、税金がどれくらい戻るかの目安だよ</div>
  <div class="recNav"><button id="txPrev" aria-label="前の年" ${y<=cy-5?"disabled":""}>‹</button><div>${y}年分<small>還付申告は${y+5}年12月31日まで</small></div><button id="txNext" aria-label="次の年" ${y>=cy-1?"disabled":""}>›</button></div>
  <div class="fuSet"><div class="fuSetT">入れ忘れていた控除</div>
    <label class="fuChk"><input type="checkbox" id="txSp" ${sp?"checked":""}> 配偶者控除</label>
    <label class="fuChk fuDisL">障害者控除<select id="txDis">${TX_DIS.map((l,i)=>`<option value="${i}" ${dis===i?"selected":""}>${l}</option>`).join("")}</select></label>
    <div class="fuSetN">その年の12月31日に、結婚していた・手帳を持っていた・相手の所得が少なかった、などの条件に合うときだけ使えるよ。特別障害者は身体の手帳だと1・2級</div></div>`;
  if(st.spouse||st.dis)h+=`<div class="fuNg" style="margin-top:8px">🤔 ${y}年は「うけている控除」に記録があるよ。もう申請してあるなら、ここの分は戻らないよ</div>`;
  if(!sp&&!dis)return h+`<div class="recNote">👆 入れ忘れていた控除をえらんでね</div></div>`;
  if(!r)return h+`<div class="recNote">${y}年の源泉徴収票か明細がないから計算できないよ。上の「🧾 源泉徴収票」に入れてね</div></div>`;
  h+=`<div class="fuHero"><small>戻る・軽くなる税金の合計（目安）</small><b>${YEN(r.tot)}</b></div>
  <div class="recSum"><div><small>所得税（申告のあと戻る）</small><b>${YEN(r.dI)}</b></div><div><small>住民税（${y+1}年度の分）</small><b>${YEN(r.dJ)}</b></div></div>
  <div class="recNote">⚠️ 還付申告をすると、ふるさと納税のワンストップ特例は使えなくなるよ。その年の寄附も、いっしょに申告書に書いてね。寄附をしていた年は、上限が下がって戻る額が少しへることがあるよ。さいごは税務署で確かめてね</div>`;
  return h+`</div>`}
function bindTax(){const on=(id,ev,f)=>{const el=$r(id);if(el)el[ev]=f},set=o=>{Object.assign(TX,o);txSave();const b=$r("recBody"),t=b.scrollTop;draw();b.scrollTop=t},cy=+todayK().slice(0,4),my=()=>+TX.my>=cy-5&&+TX.my<cy?+TX.my:cy-1;
  document.querySelectorAll("#txMode button").forEach(b=>b.onclick=()=>set({t:b.dataset.m}));
  on("txX","onchange",e=>set({x:Math.max(0,+e.target.value||0)}));on("txY","onchange",e=>set({y:+e.target.value}));
  on("txPrev","onclick",()=>set({my:my()-1}));on("txNext","onclick",()=>set({my:my()+1}));
  on("txSp","onchange",e=>set({sp:e.target.checked?1:0}));on("txDis","onchange",e=>set({dis:+e.target.value}))}
function bindGensen(){const on=(id,f)=>{const el=$r(id);if(el)el.onclick=f};
  on("rWPrev",()=>{selW--;editW=null;draw()});on("rWNext",()=>{selW++;editW=null;draw()});
  on("rWEdit",()=>{editW=selW;draw()});on("rWCancel",()=>{editW=null;draw()});
  on("rWSave",()=>{const e={u:Date.now()};let any=false;document.querySelectorAll("input[data-gw]").forEach(i=>{const v=i.value.trim();if(v!==""){e[i.dataset.gw]=Math.max(0,+v||0);any=true}});
    const m=$r("rWMemo").value.trim();if(m){e.memo=m;any=true}
    R.w[selW]=any?e:{del:true,u:e.u};editW=null;touch();flash="";draw()})}
function drawSum(){
  const t=fyTotals(selFY),p=fyTotals(selFY-1),cur=fyOfPay(latestPay());
  let paid=null;try{const end=`${selFY+1}-03-31`,today=todayK();paid=paidCalc(today<end?today:end);if(paid.fy!==selFY)paid=null}catch(e){}
  const diff=(a,b)=>b&&selFY<cur?`<small class="${a-b>=0?"recUp":"recDown"}">前年度より ${(a-b>=0?"+":"")+(a-b).toLocaleString()}円</small>`:"";
  let h=fyNav()+bearSay(tabSay());try{if(snapF()|snapP())storeR()}catch(e){}
  const mid=selFY>=cur&&!!forecast(selFY),sofar=mid?"ここまでの":"";
  h+=drawFc(selFY,t);
  h+=`${mid?`<div class="fcSofar">📒 ここまでの実際の合計（${t.cnt}か月分）</div>`:""}<div class="recSum">
    <div class="wide"><small>${sofar}年収（給料＋賞与の総支給・${selFY}年4月〜${selFY+1}年3月支給）</small><b>${YEN(t.g+t.bg)}</b>${diff(t.g+t.bg,p.g+p.bg)}</div>
    <div><small>給料の総支給（立替精算をのぞく）</small><b>${YEN(t.g)}</b></div>
    <div><small>給料の手取り</small><b>${YEN(t.n)}</b></div>
    <div><small>手取りの平均（${t.cnt}か月）</small><b>${t.cnt?YEN(t.n/t.cnt):"—"}</b></div>
    <div><small>賞与の手取り</small><b>${YEN(t.bn)}</b></div>
    <div><small>残業（明細）</small><b>${t.oh}時間</b></div>
    <div><small>残業代</small><b>${YEN(t.oy)}</b></div>
    <div><small>社会保険料（健保・年金・雇用など）</small><b>${t.sh?YEN(t.sh):"—"}</b></div>
    <div><small>税金（所得税・住民税）</small><b>${t.zei?YEN(t.zei):"—"}</b></div>
    <div class="wide"><small>${sofar}手取りの合計（給料＋賞与）</small><b>${YEN(t.n+t.bn)}</b>${diff(t.n+t.bn,p.n+p.bn)}</div>
    ${(()=>{const sp=slipPaid(selFY),useSlip=sp!=null&&(!paid||!paid.used);
      return`<div class="wide"><small>🏖️ 有休を使った日（${selFY}年度）</small><b>${useSlip?sp+"日":paid?paid.used+"日":"—"}</b>${useSlip?`<small>📄 明細の勤怠欄から数えたよ（${selFY}年4月〜${selFY+1}年3月に働いた分）</small>`:paid&&paid.sched?`<small>ほかに予定 ${paid.sched}日</small>`:""}</div>`})()}
  </div>`;
  h+=`<div class="recNote">${selFY===cur?"今年度はとちゅうまでの合計だよ。":""}${t.tk?`立替精算（出張の交通費など）${YEN(t.tk)}は給料じゃないから、総支給・年収から外してるよ。`:""}社会保険料・税金は、明細の内訳がある月だけの合計。給料は支給月（4月〜翌3月）で数えてるよ。有休は有休カウンターと同じ数え方（働いた日の年度）</div>`;
  h+=drawGensen();
  h+=drawFuru();
  h+=drawTax();
  h+=`<div class="recBox" style="margin-top:12px"><div class="bt">⚙️ 記録室の設定</div>
    <div class="recNote">☁️ 記録室の明細は、勤怠ノートと同じスプレッドシートにいつも保存・共有されるよ（同じシートにつないだ端末でも見られる）。${ktLinked()?"":"<b>いまは勤怠ノートがシートにつながってないから、この端末だけに保存されてるよ。⚙️設定でつないでね</b>"}</div>
    <div class="recRow" style="margin-top:8px"><button class="ktBtn" id="rExp">📤 書き出す</button><button class="ktBtn" id="rImp">📥 読み込む</button><input type="file" id="rFile" accept=".json,application/json" style="display:none"></div>
    <div class="recNote">機種変更のときの控えに。書き出したファイルには給料の数字が入ってるから、人に送らないでね</div></div>`;
  return h}

// 給与明細のテキスト(位置つき)から、年月・勤怠/支給/控除/合計・備考を取り出す。
// items: [{str,x,y,w?}]（PDFの座標。yは上が大きい）。会社名・所属・社員番号・氏名など、表の外の文字は使わずに捨てる。
function slipParse(pages){
  const NUMRE=/^[△▲\-−]?[\d,，.:：]+$/;
  const num=s=>{s=String(s).replace(/[，,\s]/g,"").replace(/：/g,":");const neg=/^[△▲\-−]/.test(s);s=s.replace(/^[△▲\-−]/,"");
    const t=s.match(/^(\d+):(\d{1,2})$/);let v=t?+t[1]+(+t[2])/60:+s;if(isNaN(v))return null;v=Math.round(v*100)/100;return neg?-v:v};
  const out={title:"",y:0,m:0,kind:"",kin:{},pay:{},ded:{},tot:{},memo:"",warn:[]};
  // 1) 近い文字をつなげて「セル」にする（pdf.jsは幅wがあるので、すき間が小さいものをつなぐ）
  let cells=[];
  for(const items of pages){
    const its=items.map(i=>({s:String(i.str).replace(/\n/g,""),x:+i.x,y:+i.y,w:+i.w||0})).filter(i=>i.s.trim()!=="");
    its.sort((a,b)=>Math.abs(b.y-a.y)>2.5?b.y-a.y:a.x-b.x);
    for(const it of its){const c=cells[cells.length-1];
      if(c&&c.page===pages.indexOf(items)&&Math.abs(c.y-it.y)<=2.5&&c.w&&it.x-(c.x+c.w)<4&&it.x>=c.x){c.s+=it.s;c.w=Math.max(c.w,it.x+it.w-c.x)}
      else cells.push({s:it.s,x:it.x,y:it.y,w:it.w,page:pages.indexOf(items)})}
  }
  cells.forEach(c=>c.t=c.s.replace(/\s+/g,""));
  // 2) タイトル（◯年◯月給与／賞与）
  for(const c of cells){const m=c.t.match(/(\d{4})年(\d{1,2})月(?:分)?(給与|給料|賞与)/);if(m){out.y=+m[1];out.m=+m[2];out.kind=m[3]==="賞与"?"bonus":"pay";out.title=`${m[1]}年${+m[2]}月${m[3]}`;break}}
  if(!out.y){
    // タイトルが細切れのときは、同じ行をつなげて探す
    const rows={};for(const c of cells){const k=c.page+":"+Math.round(c.y);(rows[k]=rows[k]||[]).push(c)}
    for(const k in rows){const t=rows[k].sort((a,b)=>a.x-b.x).map(c=>c.t).join("");const m=t.match(/(\d{4})年(\d{1,2})月(?:分)?(給与|給料|賞与)/);if(m){out.y=+m[1];out.m=+m[2];out.kind=m[3]==="賞与"?"bonus":"pay";out.title=`${m[1]}年${+m[2]}月${m[3]}`;break}}
  }
  if(!out.y){const all=cells.map(c=>c.t).join("");const m=all.match(/(\d{4})年[^\d]{0,6}?(夏|冬)[^\d]{0,4}賞与/);if(m){out.y=+m[1];out.m=m[2]==="夏"?6:12;out.kind="bonus";out.title=`${m[1]}年${m[2]}の賞与`}}
  if(!out.y)out.warn.push("「◯年◯月給与」が見つからない");
  // 3) 表の見出し（勤怠・支給・控除・合計）
  const page0=cells.filter(c=>c.page===0);
  const H={};for(const name of["勤怠","支給","控除","その他","予備","合計"]){const h=page0.filter(c=>c.t===name).sort((a,b)=>b.y-a.y)[0];if(h)H[name]=h}
  if(!H["支給"]||!H["控除"]){out.warn.push("表（支給・控除）が見つからない");return out}
  const topY=Math.max(...["勤怠","支給","控除"].filter(n=>H[n]).map(n=>H[n].y))+3;
  const memoH=page0.filter(c=>/^備考/.test(c.t)&&c.y<topY).sort((a,b)=>b.y-a.y)[0];
  const cols=["勤怠","支給","控除"].filter(n=>H[n]).map(n=>({n,x:H[n].x}));
  const c4x=Math.min(...["その他","予備","合計"].filter(n=>H[n]).map(n=>H[n].x).concat([Infinity]));
  if(isFinite(c4x))cols.push({n:"右",x:c4x});
  cols.sort((a,b)=>a.x-b.x);
  const colOf=x=>{let r=null;for(const c of cols)if(x>=c.x-6)r=c.n;return r};
  // 表の範囲：見出しより下、備考より上
  const bottom=memoH?memoH.y+3:-Infinity;
  const body=page0.filter(c=>c.y<topY&&c.y>bottom&&!Object.values(H).includes(c));
  const rows={};
  for(const c of body){const col=colOf(c.x);if(!col)continue;const k=col+"|"+Math.round(c.y/3);(rows[k]=rows[k]||{col,y:c.y,cells:[]}).cells.push(c)}
  const catOf=(col,y)=>{if(col==="勤怠")return"kin";if(col==="支給")return"pay";if(col==="控除")return"ded";
    if(col==="右"){if(H["合計"]&&y<H["合計"].y-1)return"tot";return null}return null};
  for(const k in rows){const r=rows[k],cat=catOf(r.col,r.y);const cs=r.cells.sort((a,b)=>a.x-b.x);
    const label=cs.filter(c=>!NUMRE.test(c.t)).map(c=>c.t).join("");const val=cs.filter(c=>NUMRE.test(c.t)).map(c=>c.t).join("");
    if(!label||!val)continue;const v=num(val);if(v==null)continue;
    if(!cat){out.warn.push(`読まなかった欄：${label}`);continue}
    out[cat][label]=v}
  // 支給の欄にある「休業控除」「時間減額」などは差し引く項目なのでマイナスにする（昔の明細）
  for(const k in out.pay)if(/控除|減額/.test(k)&&out.pay[k]>0)out.pay[k]=-out.pay[k];
  // 4) 備考
  if(memoH){const ms=page0.filter(c=>c.y<memoH.y-1).sort((a,b)=>Math.abs(b.y-a.y)>2.5?b.y-a.y:a.x-b.x);
    let lines=[],ly=null;for(const c of ms){if(ly===null||Math.abs(c.y-ly)>2.5){lines.push(c.s);ly=c.y}else lines[lines.length-1]+=c.s}
    out.memo=lines.map(s=>s.trim().replace(/Powered by TCPDF.*$/i,"").trim()).filter(Boolean).join(" / ")}
  // 5) 検算
  const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
  const T=out.tot,pk=Object.keys(T).find(k=>/支給合計|総支給/.test(k)),dk=Object.keys(T).find(k=>/控除合計/.test(k)),nk=Object.keys(T).find(k=>/差引支給|差引額|手取/.test(k));
  {const pk0=pk&&T[pk];if(pk0!=null){const d=sum(out.pay)-pk0;if(Math.abs(d)>=1){const c=Object.keys(out.pay).filter(k=>Math.abs(out.pay[k]*2-d)<1);if(c.length===1){out.pay[c[0]]=-out.pay[c[0]];out.warn.push(`「${c[0]}」は差し引く項目として計算したよ`)}}}}
  out.check=[];
  if(pk)out.check.push({n:"支給の合計",ok:Math.abs(sum(out.pay)-T[pk])<1,a:sum(out.pay),b:T[pk]});else out.warn.push("支給合計額が見つからない");
  if(dk)out.check.push({n:"控除の合計",ok:Math.abs(sum(out.ded)-T[dk])<1,a:sum(out.ded),b:T[dk]});
  if(pk&&dk&&nk){
    // 12月などの年末調整：合計の欄の「過不足税額」(マイナス＝戻ってきた税金)も計算に入れる
    const adj=Object.keys(T).filter(k=>/過不足|年調|年末調整/.test(k)).reduce((a,k)=>a+T[k],0);
    let exp=T[pk]-T[dk]-adj;const d=T[nk]-exp;
    if(Math.abs(d)>=1&&out.kind==="pay"&&[11,12,1,2].includes(out.m)&&Math.abs(d)<300000){
      T["年末調整の過不足（差から計算）"]=-d;exp+=d;out.warn.push(`年末調整で${d>0?"戻ってきた":"追加で引かれた"}分 ${Math.abs(d).toLocaleString()}円として計算したよ`)}
    out.check.push({n:"差引支給額",ok:Math.abs(exp-T[nk])<1,a:exp,b:T[nk]})}
  out.ok=!!out.y&&out.warn.filter(w=>!/^読まなかった欄|差し引く項目として|年末調整で/.test(w)).length===0&&out.check.length>0&&out.check.every(c=>c.ok);
  out.g=pk?T[pk]:sum(out.pay);out.n=nk?T[nk]:null;
  try{fixItems({kin:out.kin,pay:out.pay,ded:out.ded,tot:out.tot})}catch(e){}
  const ohk=Object.keys(out.kin).find(k=>/残業|時間外/.test(k));out.oh=ohk!=null?out.kin[ohk]:"";
  const oyk=Object.keys(out.pay).find(k=>/時間外|残業/.test(k));out.oy=oyk!=null?out.pay[oyk]:"";
  return out;
}
// ===== 明細PDFの読み込み（iPhoneの中だけで読む。PDFも文字もどこにも送らない・保存しない） =====
// pdf.js は vendor/pdfjs/ にあればそれを使い、なければ jsDelivr から道具だけ取ってくる（明細の中身は送らない）
const PDFJS_SRC=[["vendor/pdfjs/","pdf.min.js","pdf.worker.min.js","cmaps/"],["https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/legacy/build/","pdf.min.js","pdf.worker.min.js","https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/cmaps/"]];
let pdfBase=null;
function loadScript(src){return new Promise((ok,ng)=>{const s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=()=>{s.remove();ng(new Error(src))};document.head.appendChild(s)})}
async function loadPdfjs(){if(window.pdfjsLib&&pdfBase)return;
  for(const[b,lib,wk,cm]of PDFJS_SRC){try{await loadScript(b+lib);if(!window.pdfjsLib)continue;
    window.pdfjsLib.GlobalWorkerOptions.workerSrc=b+wk;pdfBase={cmap:cm.startsWith("http")?cm:new URL(b+cm,location.href).href,local:!b.startsWith("http")};return}catch(e){}}
  throw new Error("PDFを読む道具が読みこめなかったよ（電波を確認してね）")}
async function pdfItems(buf){const doc=await window.pdfjsLib.getDocument({data:new Uint8Array(buf),isEvalSupported:false,cMapUrl:pdfBase.cmap,cMapPacked:true}).promise;
  const pages=[];try{for(let i=1;i<=doc.numPages;i++){const pg=await doc.getPage(i);const tc=await pg.getTextContent();
    pages.push(tc.items.filter(t=>t.str!=null).map(t=>({str:t.str,x:t.transform[4],y:t.transform[5],w:t.width})))}}finally{try{doc.destroy()}catch(e){}}
  return pages}
// .zip の中のPDFを取り出す（フォルダごとダウンロードした zip 用）
async function unzipPdfs(buf){const dv=new DataView(buf),u8=new Uint8Array(buf),out=[];let e=-1;
  for(let i=buf.byteLength-22;i>=Math.max(0,buf.byteLength-65557);i--)if(dv.getUint32(i,true)===0x06054b50){e=i;break}
  if(e<0)throw new Error("zipファイルが読めなかったよ");
  let p=dv.getUint32(e+16,true);const n=dv.getUint16(e+10,true),td=new TextDecoder();
  for(let k=0;k<n;k++){if(dv.getUint32(p,true)!==0x02014b50)break;
    const meth=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lo=dv.getUint32(p+42,true);
    const name=td.decode(u8.subarray(p+46,p+46+nl));p+=46+nl+xl+cl;
    if(!/\.pdf$/i.test(name)||/(^|\/)(__MACOSX|\._)/.test(name))continue;
    const ds=lo+30+dv.getUint16(lo+26,true)+dv.getUint16(lo+28,true),raw=u8.slice(ds,ds+cs);
    let data;if(meth===0)data=raw.buffer;else if(meth===8)data=await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer();else continue;
    out.push({name,data})}
  return out}
let imp=null,impMsg="";
async function readSlips(files){impMsg="📄 読みこみ中…";draw();
  try{const pdfs=[];for(const f of files){const b=await f.arrayBuffer();if(/\.zip$/i.test(f.name)||new Uint8Array(b.slice(0,2))[0]===0x50&&new Uint8Array(b.slice(0,2))[1]===0x4b)pdfs.push(...await unzipPdfs(b));else pdfs.push({name:f.name,data:b})}
    if(!pdfs.length)throw new Error("PDFが見つからなかったよ");
    await loadPdfjs();const res=[];let i=0;
    for(const p of pdfs){i++;impMsg=`📄 読みこみ中… ${i}/${pdfs.length}`;const el=$r("rImpMsg");if(el)el.textContent=impMsg;
      let r;try{r=slipParse(await pdfItems(p.data))}catch(e){r={warn:["PDFが読めなかった（写真のPDFかも）"],check:[],ok:false,kin:{},pay:{},ded:{},tot:{}}}
      p.data=null;res.push(r)}
    res.sort((a,b)=>(a.y*100+a.m)-(b.y*100+b.m));
    imp=res.map(r=>({r,key:r.y?`${r.y}-${P2(r.m)}`:"",on:!!r.ok&&!!r.y,memo:r.memo||""}));impMsg=""}
  catch(e){impMsg="⚠️ "+(e.message||"読みこめなかったよ")}
  draw()}
function drawImp(){const ok=imp.filter(x=>x.r.ok).length,ng=imp.length-ok;
  let h=`<div class="recBox"><div class="bt">📄 読み取った明細 ${imp.length}件</div><div class="recChk">✓ 合計が合ってる ${ok}件${ng?`　<span class="ktNg">⚠️ 確認してほしい ${ng}件</span>`:""}</div>
    <div class="recNote">会社名・所属・社員番号・氏名は読み取らずに捨てたよ。PDFはこのiPhoneの中で読んだだけで、どこにも送ってないよ</div></div>`;
  h+=imp.map((x,i)=>{const r=x.r,isB=r.kind==="bonus",ex=x.key&&live((isB?R.b:R.m)[x.key]);
    const its=CATS.filter(([c])=>Object.keys(r[c]||{}).length).map(([c,l])=>`<div class="recSub">${l}</div><div class="recImpIt">${Object.entries(r[c]).map(([k,v])=>`<span>${k.replace(/</g,"&lt;")}</span><b>${FMT(c,v)}</b>`).join("")}</div>`).join("");
    return`<div class="recBox recImp${r.ok?"":" ng"}"><label class="recImpHd"><input type="checkbox" data-imp="${i}"${x.on?" checked":""}${x.key?"":" disabled"}>
      <span><b>${r.title||"（年月が読めなかった）"}</b>${r.ok?" ✓":" ⚠️"}${ex?` <small class="ktNg">記録ずみ→上書き</small>`:""}<br><small>${isB?"🎁 賞与":"💰 給料"}　総支給 ${r.g!=null?YEN(r.g):"—"}　手取り ${r.n!=null?YEN(r.n):"—"}${!isB&&r.oh!==""?`　残業 ${r.oh}h`:""}</small></span></label>
      ${(r.check||[]).filter(c=>!c.ok).map(c=>`<div class="recNote ktNg">⚠️ ${c.n}が合わない（項目の合計 ${YEN(c.a)} / 明細 ${YEN(c.b)}）</div>`).join("")}
      ${(r.warn||[]).map(w=>`<div class="recNote">⚠️ ${w.replace(/</g,"&lt;")}</div>`).join("")}
      <details><summary class="recNote">中身を見る</summary>${its}</details>
      ${x.memo?`<label class="recMemoL">📝 備考（名前などが入ってたら消してね）<textarea data-impm="${i}" rows="2">${x.memo.replace(/</g,"&lt;")}</textarea></label>`:""}</div>`}).join("");
  const cnt=imp.filter(x=>x.on).length;
  h+=`<button class="recSave" id="rImpGo"${cnt?"":" disabled"}>✔ チェックした${cnt}件を記録室に入れる</button><div style="text-align:center"><button class="recLink" id="rImpCancel">やめる（読み取ったものを捨てる）</button></div>`;
  return h}
function bindImp(){const b=$r("recBody");
  b.querySelectorAll("input[data-imp]").forEach(c=>c.onchange=()=>{imp[+c.dataset.imp].on=c.checked;const n=imp.filter(x=>x.on).length,g=$r("rImpGo");if(g){g.textContent=`✔ チェックした${n}件を記録室に入れる`;g.disabled=!n}});
  b.querySelectorAll("textarea[data-impm]").forEach(t=>t.oninput=()=>{imp[+t.dataset.impm].memo=t.value});
  const g=$r("rImpGo");if(g)g.onclick=()=>{const now=Date.now();let n=0;
    for(const x of imp){if(!x.on||!x.key)continue;const r=x.r,items={};for(const[c]of CATS)if(Object.keys(r[c]||{}).length)items[c]=r[c];
      const e={g:r.g,n:r.n??"",items,u:now};if(x.memo.trim())e.memo=x.memo.trim();
      if(r.kind==="bonus")R.b[x.key]=e;else{Object.assign(e,{oh:r.oh,oy:r.oy,otSet:true});R.m[x.key]=e;mirrorOt(x.key)}n++}
    imp=null;draft=null;touch();if(typeof renderOt==="function")renderOt();badge();flash=`🧸 ${n}件の明細を記録室に入れたよ！ママ、おつかれさま📚 「📈 みる」で推移も見てみてね`;draw();$r("recBody").scrollTop=0};
  const c=$r("rImpCancel");if(c)c.onclick=()=>{imp=null;draw()}}
function draw(){const b=$r("recBody");if(!b)return;
  if(tab==="in"&&imp){document.querySelectorAll("#recTabs button").forEach(x=>x.classList.toggle("on",x.dataset.t===tab));b.innerHTML=drawImp();bindImp();return}
  document.querySelectorAll("#recTabs button").forEach(x=>x.classList.toggle("on",x.dataset.t===tab));
  if(tab==="ok"&&window.okDraw){b.innerHTML=window.okDraw();window.okBind(draw);return} // 💰 おかね（okane.js）
  b.innerHTML=tab==="in"?drawIn():tab==="see"?drawSee():drawSum();
  const on=(id,f)=>{const el=$r(id);if(el)el.onclick=f};
  on("rPrev",()=>{selP=addM(selP,-1);flash="";draft=null;editP=null;draw()});on("rNext",()=>{selP=addM(selP,1);flash="";draft=null;editP=null;draw()});
  {const si=$r("rItem");if(si)si.onchange=()=>{selItem=si.value;draw()}}
  document.querySelectorAll("#recBody .slipChips button").forEach(bt=>bt.onclick=()=>{const same=selSlip&&selSlip.k===bt.dataset.sk&&selSlip.t===bt.dataset.st;selSlip=same?null:{k:bt.dataset.sk,t:bt.dataset.st};draw()});
  on("slipX",()=>{selSlip=null;draw()});
  {const ms=fyMonths(selFY);document.querySelectorAll("#rNetBox .recBars .c").forEach((c,i)=>{if(live(R.m[ms[i]])){c.style.cursor="pointer";c.onclick=()=>{selSlip={k:ms[i],t:"m"};draw();const sv=document.querySelector("#recBody .slipCard");if(sv)sv.scrollIntoView({behavior:"smooth",block:"center"})}}})}
  if(tab==="sum"){bindGensen();bindFuru();bindTax()}
  on("rFyPrev",()=>{selFY--;draw()});on("rFyNext",()=>{selFY++;draw()});
  on("rPdfBtn",()=>window.impPick?window.impPick():$r("rPdf").click());
  on("rEdit",()=>{editP=selP;draft=null;flash="";draw()});
  on("rEditCancel",()=>{editP=null;draft=null;draw()});
  {const pf=$r("rPdf");if(pf)pf.onchange=()=>{const fs=[...pf.files];pf.value="";if(fs.length)readSlips(fs)}}
  on("rAddB",()=>{collectDraft();const c=$r("rAddC").value,n=$r("rAddN").value.trim(),v=$r("rAddV").value.trim();if(!n)return;
    if(!draft.items[c])draft.items[c]={};draft.items[c][n]=v;draw()});
  on("rSave",()=>{collectDraft();const now=Date.now(),g=inputVal("rG"),n=inputVal("rN"),oh=inputVal("rOH"),oy=inputVal("rOY");
    const items={};for(const[c]of CATS){const o=draft.items[c]||{},x={};for(const k in o){const v=String(o[k]).trim();if(v==="")continue;x[k]=toNum(v)}if(Object.keys(x).length)items[c]=x}
    R.m[selP]={g,n,oh,oy,otSet:true,u:now};if(Object.keys(items).length)R.m[selP].items=items;if((draft.memo||"").trim())R.m[selP].memo=draft.memo.trim();draft=null;editP=null;mirrorOt(selP);
    if(bonusOf(selP)){const bg=inputVal("rBG"),bn=inputVal("rBN");if(bg!==""||bn!=="")R.b[selP]={g:bg,n:bn,u:now};else if(R.b[selP])R.b[selP]={del:true,u:now}}
    touch();if(typeof renderOt==="function")renderOt();badge();
    flash=saveFlash(selP);draw();$r("recBody").scrollTop=0});
  on("rDel",async()=>{if(!await yuAsk("この月の記録を消す？（残業カウンターの明細も消えるよ）","消す",true))return;const now=Date.now();
    R.m[selP]={del:true,u:now};if(R.b[selP])R.b[selP]={del:true,u:now};draft=null;editP=null;mirrorOt(selP);touch();if(typeof renderOt==="function")renderOt();badge();flash="";draw()});

  on("rExp",()=>{const blob=new Blob([JSON.stringify({app:"yumebell-rec",v:1,at:new Date().toISOString(),m:R.m,b:R.b,w:R.w,f:R.f,p:R.p})],{type:"application/json"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=`kirokushitsu-${todayK()}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)});
  on("rImp",()=>$r("rFile").click());
  const fi=$r("rFile");if(fi)fi.onchange=async()=>{const f=fi.files[0];if(!f)return;
    try{const j=JSON.parse(await f.text());if(j.app!=="yumebell-rec")throw 0;let c=0;
      for(const kind of["m","b","w","f","p"])for(const k in(j[kind]||{})){const a=R[kind][k],b=j[kind][k];if((+b.u||0)>(a?(+a.u||0):-1)){R[kind][k]=b;c++;if(kind==="m")mirrorOt(k)}}
      touch();if(typeof renderOt==="function")renderOt();badge();yuAlert(`読み込んだよ（${c}件）`);draw()}
    catch(e){yuAlert("記録室のファイルじゃないみたい")}fi.value=""};
}
window.recReadSlips=fs=>{openRec();tab="in";draw();readSlips(fs)};
window.recImportJson=f=>{openRec();tab="sum";draw();const fi=$r("rFile");if(!fi)return;const dt=new DataTransfer();dt.items.add(f);fi.files=dt.files;fi.onchange()};
function openRec(){if(window.okReset)window.okReset();selP=latestPay();flash="";draft=null;editP=null;editW=null;tab=R.m[selP]&&live(R.m[selP])?"see":"in";$r("recSheet").classList.add("show");draw()}
function closeRec(){$r("recSheet").classList.remove("show")}
// 給料日を過ぎて、その月の明細がまだなら、ボタンに小さくお知らせ
// 給料日・賞与の日から1週間たってもその明細がまだなら（急かさないように1週間待つ）、トップのファーちゃんのコメントでお知らせ（ボタンのバッジはやめた）
function recMissing(){if(!Object.values(R.m).some(live))return null; // 記録室を使ってない人には出さない
  const t=jstNow(),td=new Date(t.getFullYear(),t.getMonth(),t.getDate()),md=d=>`${d.getMonth()+1}/${d.getDate()}`;
  const k=latestPay();
  // 賞与：いちばん新しい賞与の日を過ぎて、次の給料日までに入っていなければ
  const Y=td.getFullYear(),bk=[`${Y}-12`,`${Y}-06`,`${Y-1}-12`].find(b=>td>=bonDate(b));
  if(td-bonDate(bk)>=7*864e5&&td-bonDate(bk)<40*864e5&&!live(R.b[bk]))return{k:bk,t:`${md(bonDate(bk))}の${bonusOf(bk).n}`};
  if(td-salDate(k)>=7*864e5&&!live(R.m[k]))return{k,t:`${md(salDate(k))}支給の給料`};
  return null}
window.recMissing=recMissing;
window.recOpenAt=k=>{openRec();selP=k;tab="in";draw()};
function badge(){const bd=document.querySelector("#recOpen .rBadge");if(bd)bd.remove();if(typeof renderCheer==="function")renderCheer(true)}
document.addEventListener("DOMContentLoaded",()=>{
  const sh=document.createElement("div");sh.id="recSheet";
  sh.innerHTML=`<div class="recPanel"><div class="recHead"><img class="rhI" src="rec-bear.webp" alt=""><h3>📚 ファーちゃんの記録室</h3><button class="recX" id="recX" aria-label="記録室をとじる">✕ とじる</button></div>
    <div class="recTabs" id="recTabs"><button data-t="see">📈 みる</button><button data-t="sum">🗂 まとめ</button><button data-t="ok">💰 おかね</button><button data-t="in">📝 入れる</button></div>
    <div class="recBody" id="recBody"></div></div>`;
  document.body.appendChild(sh);
  sh.onclick=ev=>{if(ev.target.id==="recSheet")$r("recX").click()};$r("recX").onclick=async()=>{if(tab==="ok"&&window.okLeave&&!await window.okLeave())return;closeRec()};
  sh.querySelectorAll("#recTabs button").forEach(b=>b.onclick=async()=>{if(tab==="ok"&&window.okLeave&&!await window.okLeave())return;if(window.okReset)window.okReset();tab=b.dataset.t;flash="";draw();$r("recBody").scrollTop=0});
  const ob=$r("recOpen");if(ob)ob.onclick=openRec;
  badge();
});
})();

/* 🎀 renewal v6（2026-12-10）：下のタブの印がすべる・カードがふわっと出る。見た目だけで、データにはさわらない */
(function(){
  try{
    const nav=document.getElementById("jumpNav");
    if(nav){
      const ink=document.createElement("i");ink.className="navInk";nav.prepend(ink);nav.classList.add("inkOn");
      const move=()=>{const b=nav.querySelector("button.on");if(!b){ink.style.width="0";return}
        ink.style.width=b.offsetWidth+"px";ink.style.transform=`translateX(${b.offsetLeft}px)`};
      new MutationObserver(move).observe(nav,{subtree:true,attributes:true,attributeFilter:["class"]});
      addEventListener("resize",move);setTimeout(move,50);
    }
    /* 読み上げ（VoiceOver）用：絵文字・記号だけのボタンに名前をつける（あとから作られるボタンも） */
    const NAMES={"◀":"前へ","▶":"次へ","‹":"前へ","›":"次へ","✕":"とじる","×":"とじる","⇄":"入れかえ","🔄":"更新","⏭":"次の曲","⏮":"前の曲","🔍":"さがす"};
    const nameOne=b=>{const t=(b.textContent||"").trim();if(NAMES[t])b.setAttribute("aria-label",NAMES[t]);else if(!t&&b.title)b.setAttribute("aria-label",b.title)};
    const nameIt=root=>{if(root.matches&&root.matches("button:not([aria-label])"))nameOne(root);root.querySelectorAll&&root.querySelectorAll("button:not([aria-label])").forEach(nameOne)};
    nameIt(document);new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>n.nodeType===1&&nameIt(n)))).observe(document.body,{childList:true,subtree:true});
    /* 🎍 季節の空の飾り（天気の空のうしろにそっと）：お正月・バレンタイン・桜（2026-12-10。クリスマスは本人の希望でなし 2026-12-11） */
    const season=()=>{try{const sk=document.getElementById("wxSky");if(!sk)return;const d=(typeof jstNow==="function"?jstNow():new Date()),md=(d.getMonth()+1)*100+d.getDate();
      const k=(md>=1226||md<=107)?"newyear":md>=201&&md<=214?"valentine":md>=320&&md<=415?"sakura":"";
      if(k)sk.dataset.season=k;else delete sk.dataset.season}catch(e){}};season();setInterval(season,30*60*1000);
    /* データを消されにくくする：iPhoneは空きが少ないとウェブアプリの保存データを消すことがあるので「大事なデータ」とお願いしておく（2026-12-10）。だめでも何も起きない */
    try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persisted().then(p=>{if(!p)navigator.storage.persist().catch(()=>{})}).catch(()=>{})}catch(e){}
    const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(!reduce&&"IntersectionObserver" in window){
      const vh=innerHeight;
      const cards=[...document.querySelectorAll(".wrap > .card, .wrap > section.card")].filter(c=>c.getBoundingClientRect().top>vh);
      const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("rvIn");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
      cards.forEach(c=>{c.classList.add("rv");io.observe(c)});
      // 念のための保険：スクロールしたら、画面に入ったカードは必ず出す（IOが動かない環境でも消えたままにならない）
      let tk=0;addEventListener("scroll",()=>{if(tk)return;tk=setTimeout(()=>{tk=0;cards.forEach(c=>{if(!c.classList.contains("rvIn")&&c.getBoundingClientRect().top<innerHeight)c.classList.add("rvIn")})},120)},{passive:true});
      // ジャンプ（下のタブ）で飛んだときは待たずに出す
      if(nav)nav.addEventListener("click",()=>setTimeout(()=>cards.forEach(c=>{const r=c.getBoundingClientRect();if(r.top<innerHeight*1.2)c.classList.add("rvIn")}),60));
    }
  }catch(e){}
})();
