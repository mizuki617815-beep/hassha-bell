// ===== 勤怠ノート(β) =====
// ルール(2026/11/15 本人確認・明細で検証済み):
//  所定(残業の線)=その月の出勤日数×8h。出勤日数=暦日数−公休(月10日、2月のみ9日)。有休の日も出勤日に数える。
//  シフトの時刻は休憩込みの拘束時間。拘束6時間超は休憩60分(実働=拘束−60)。6時間以下は休憩なし。
//  月の残業=実働合計−所定。早上がりはない前提で、予定より短い日があっても相殺しない。
//  確定残業=シフトの予定合計−所定、追加残業=延長分+休憩が取れなかった分。
//  丸めは月合計で1回だけ(30分未満切り捨て・30分以上切り上げ)。時間外手当=丸めた時間×残業単価(S.otRate)。
//  データは端末内(yumebell_kintai_v1)+自動の控え+Googleスプレッドシート(Apps Script)に保存。
(function(){
const P=n=>String(n).padStart(2,"0");
const YMD=d=>`${d.getFullYear()}-${P(d.getMonth()+1)}-${P(d.getDate())}`;
const NOW=()=>new Date(Date.now()+(new Date().getTimezoneOffset()+540)*60000);
const WD="日月火水木金土";
const HM=m=>m==null?"--:--":`${Math.floor(m/60)}:${P(m%60)}`;
const DUR=m=>{const s=m<0?"-":"";m=Math.abs(Math.round(m));return`${s}${Math.floor(m/60)}h${P(m%60)}`};
const JDUR=m=>{m=Math.round(m);const h=Math.floor(m/60),r=m%60;return h&&r?`${h}時間${r}分`:h?`${h}時間`:`${r}分`};
const toMin=v=>{if(!v)return null;const a=String(v).split(":").map(Number);if(a.length<2||isNaN(a[0])||isNaN(a[1]))return null;return a[0]*60+a[1]};
const toTime=m=>m==null?"":`${P(Math.floor(m/60)%24)}:${P(m%60)}`;
const ESC=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const $=id=>document.getElementById(id);
const KEY="yumebell_kintai_v1";let urlUnlocked=false;
let KT;try{KT=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){}
KT=Object.assign({days:{},koukyu:{},paid8:true,url:"",lastSync:null,dirty:false,who:"",setU:0},KT||{});KT.paid8=true; // 有休はいつも実働8時間（会社のルール。切りかえはなくした 2026-11-22）
function store(){try{localStorage.setItem(KEY,JSON.stringify(KT))}catch(e){}}
function setDay(d,o){o.u=Date.now();o.by=KT.who||"";KT.days[d]=o} // いつ・だれが記録したか(同期で新しいほうを優先するため)
function ktSave(){KT.dirty=true;store();backup();scheduleSync()}
function backup(){ // 端末内に日ごとの控えを最大3つ
  try{const t=YMD(NOW());const bk=JSON.parse(localStorage.getItem(KEY+"_bk")||"[]");
    const i=bk.findIndex(b=>b.at===t),snap={at:t,days:KT.days};if(i>=0)bk[i]=snap;else bk.unshift(snap);
    localStorage.setItem(KEY+"_bk",JSON.stringify(bk.slice(0,3)))}catch(e){}
}
const SH=()=>(typeof SHIFTS!=="undefined"&&SHIFTS)||{};
// 残業単価は年度ごと（切りかえは5月勤務から。下のRATEの説明）。①記録室の明細 ②シートで共有してる明細の写し（残業代÷残業時間）③年度ごとの手入力 ④設定の単価 ⑤前の年度で分かってる単価、の順（2026-11-21）
function otRateFY(fy,noBack){
  try{const r=window.recOtRate&&window.recOtRate(fy);if(r&&r.rate>0)return r.rate}catch(e){}
  const om=(typeof S!=="undefined"&&S.otMonths)||{};let h=0,yy=0;
  for(const k in om){const e=om[k];if(!e||e.t!=="pay"||!(+e.h>0)||!(+e.y>0))continue;const[a,b]=k.split("-").map(Number);if((b>=5?a:a-1)===fy){h+=+e.h;yy+=+e.y}}
  if(h>0)return Math.round(yy/h);
  const hs=((typeof S!=="undefined"&&S.otRateHist)||[]).find(e=>+e.fy===fy&&+e.rate>0);if(hs)return +hs.rate;
  if(noBack)return 0;
  if(typeof S!=="undefined"&&+S.otRate>0)return +S.otRate;
  for(let f=fy-1;f>=fy-5;f--){const v=otRateFY(f,true);if(v)return v}
  return 0}
window.otRateFY=otRateFY;
// 4月昇給。明細（2026年5・6月支給）で確認：4月に働いた分（5月支給）は前の単価で払われて、6月支給で遡及残業代として差額が出る。
// 5月に働いた分（6月支給）からは新しい単価。なので単価の切りかえは「5月勤務から」（4月勤務は前の年度の単価。2026-11-22）
const RATE=(y,m)=>{if(!y){const n=NOW();y=n.getFullYear();m=n.getMonth()+1}return otRateFY(m>=5?y:y-1)};
let cur=(()=>{const n=NOW();return{y:n.getFullYear(),m:n.getMonth()+1}})();
const mk=(y,m)=>`${y}-${P(m)}`;
const daysIn=(y,m)=>new Date(y,m,0).getDate();
const koukyu=(y,m)=>{const k=mk(y,m);return KT.koukyu[k]!=null?+KT.koukyu[k]:(m===2?9:10)};
const LEAVE=/有[休給]|特休|leave|休暇/i; // 有休と同じ扱い（特休＝結婚休暇など。2026-11-22）
const isPaid=sh=>!!(sh&&sh.off&&LEAVE.test(sh.title||""));
// 深夜（22〜5時）に働いた分。休憩は深夜以外の時間から先にとった扱い（2026-11-22）
const nightMin=(st,span,brk)=>{let ov=0;const en=st+span;for(let n=-1;n<=2;n++){const a=1320+1440*n,b=1740+1440*n;ov+=Math.max(0,Math.min(en,b)-Math.max(st,a))}
  return Math.max(0,ov-Math.max(0,(brk||0)-(span-ov)))};
// 深夜割増＝0.25（残業と重なれば1.50倍）。休みの日に働いた時間（夜勤が0時をまたいで入りこんだ分・呼ばれて出た分）は残業にも入れたうえで、
// 予定どおりの時間に＋0.35、予定より延びた時間に＋0.10（明細の「法定休日035／010」。1日ごとに15分単位で切り上げ）。どれも基礎賃金÷164から、1円未満は切り上げ。
// 明細（2026年5・6月支給）とタイムシート・TimeTreeで1分・1円まで確認。ただし会社がどの公休を法定休日にしているかは分からないので、休みの日は全部数える＝目安（2026-11-22）
const BASE=(y,m)=>{const fy=m>=5?y:y-1;let b=0;try{b=window.recBase?window.recBase(fy):0}catch(e){}return b>0?b:RATE(y,m)/1.25};
const R35=(y,m)=>Math.ceil(BASE(y,m)*0.35-1e-9),R10=(y,m)=>Math.ceil(BASE(y,m)*0.10-1e-9),NIGHTR=(y,m)=>Math.ceil(BASE(y,m)*0.25-1e-9);
const c15=x=>Math.ceil(x/15)*15;
const stdBreak=span=>span>360?60:0;
function dayCalc(d){
  const sh=SH()[d],e=KT.days[d];let plan=null,act=null;
  if(sh&&!sh.off&&sh.start!=null&&sh.end!=null){let span=sh.end-sh.start;if(span<0)span+=1440;
    plan={start:sh.start,end:sh.end,span,brk:stdBreak(span),work:span-stdBreak(span)}}
  if(isPaid(sh))plan={paid:true,work:480};
  const pm=!!(e&&LEAVE.test(e.memo||"")); // タイムシートで有休（便宜上の時刻）→ シフトが古いままでも有休8時間で数える（2026-11-22）
  if(pm)plan={paid:true,work:480};
  if(!pm&&e&&e.in!=null&&e.out!=null){let span=e.out-e.in;if(span<0)span+=1440;
    const brk=e.brk!=null?e.brk:stdBreak(span);act={start:e.in,end:e.out,span,brk,work:span-brk}}
  const planW=plan?plan.work:0,actW=act?act.work:null;
  const eff=actW==null?planW:Math.max(actW,planW);
  const extra=(actW==null||!plan)?0:Math.max(0,actW-planW); // シフトがない日は内訳(追加残業)を出せない
  const auto=!act&&!!plan&&d<YMD(NOW()); // 残業した日だけ記録する運用：記録のない過去の日は定時(有休)として自動で記録済み扱い
  const night=act?nightMin(act.start,act.span,act.brk):(plan&&!plan.paid?nightMin(plan.start,plan.span,plan.brk):0);
  return{sh,e,plan,act,planW,eff,extra,night,fixed:!!(e&&e.fixed),auto};
}
// 休みの日（公休）に働いた時間：p35＝予定どおりの時間（＋0.35）、p10＝延びた時間・呼ばれて出た時間（＋0.10）
function holCalc(d){const sh=SH()[d];if(!(sh&&sh.off&&!isPaid(sh)))return null;let a=0,b=0;
  const own=dayCalc(d);if(own.act)b+=own.act.work; // 休みの日に呼ばれて出勤
  const pd=new Date(+d.slice(0,4),+d.slice(5,7)-1,+d.slice(8,10)-1),pc=dayCalc(YMD(pd)); // 前の日の夜勤が0時をまたいだ分
  const pl=pc.plan&&!pc.plan.paid?pc.plan:null,pe=pl?pl.start+pl.span:0;
  if(pc.act){const ae=pc.act.start+pc.act.span;const sp=Math.max(0,ae-Math.max(1440,pc.act.start));
    const sc=pl?Math.max(0,Math.min(ae,pe)-Math.max(1440,pc.act.start,pl.start)):0;a+=sc;b+=sp-sc}
  else if(pl)a+=Math.max(0,pe-Math.max(1440,pl.start));
  a=c15(a);b=c15(b);return a||b?{a,b}:null}
// 年末年始手当：12/30〜1/3に出勤した日1日6,000円（その日の労働時間が4時間未満なら3,000円）。有休は出勤ではないので数えない（2026-11-26 本人の情報）
const NEN_DAY=d=>/-12-(30|31)$|-01-0[1-3]$/.test(d);
const nenOf=(d,c)=>{if(!NEN_DAY(d))return 0;const w=c.act?c.act.work:(c.plan&&!c.plan.paid?c.planW:0);return w>0?(w<240?3000:6000):0};
window.nenYenOf=d=>{try{return nenOf(d,dayCalc(d))}catch(e){return 0}};
const roundOT=min=>{const h=Math.floor(min/60);return min%60>=30?h+1:h};
function monthCalc(y,m){
  const n=daysIn(y,m);let planSum=0,effSum=0,extraSum=0,fixedDays=0,workDays=0,h35=0,h10=0,nightSum=0,otherSum=0,nenYen=0,nenDays=0;
  for(let i=1;i<=n;i++){const c=dayCalc(`${mk(y,m)}-${P(i)}`);
    planSum+=c.planW;effSum+=c.eff;extraSum+=c.extra;nightSum+=c.night;
    {const ny=nenOf(`${mk(y,m)}-${P(i)}`,c);if(ny){nenYen+=ny;nenDays++}}
    {const h=holCalc(`${mk(y,m)}-${P(i)}`);if(h){h35+=h.a;h10+=h.b}}
    if(c.act&&!c.plan)otherSum+=c.act.work; // シフトなし・休みの日の勤務
    if(c.fixed||c.auto)fixedDays++;if(c.planW>0||c.act)workDays++}
  const kou=koukyu(y,m),shotei=(n-kou)*480,kakutei=Math.max(0,planSum-shotei),ot=Math.max(0,effSum-shotei),otH=roundOT(ot);
  const pm=(typeof S!=="undefined"&&S.otMonths&&S.otMonths[mk(y,m)])||null;
  const pay=pm&&pm.t==="pay"&&(+pm.h>0||+pm.y>0)?{h:+pm.h||0,y:+pm.y||0}:null;
  const nightH=roundOT(nightSum),nightYen=nightH*NIGHTR(y,m),holYen=Math.round(h35/60*R35(y,m)+h10/60*R10(y,m));
  return{n,kou,shotei,planSum,effSum,extraSum,kakutei,ot,otH,yen:otH*RATE(y,m),fixedDays,workDays,pay,
    h35,h10,holYen,nightSum,nightH,nightYen,otherSum,nenYen,nenDays,total:planSum+extraSum+otherSum};
}
// 残業カウンター連動用:入力済みの日がある月だけ見込みを返す
window.ktMonth=key=>{const[y,m]=key.split("-").map(Number);const c=monthCalc(y,m);const hasShift=Object.keys(SH()).some(k=>k.startsWith(key));
  return{kakH:roundOT(c.kakutei),kakY:roundOT(c.kakutei)*RATE(y,m),otH:c.otH,yen:c.yen,fixedDays:c.fixedDays,workDays:c.workDays,hasShift,
    h35:c.h35,h10:c.h10,holYen:c.holYen,nightH:c.nightH,nightYen:c.nightYen,nenYen:c.nenYen,nenDays:c.nenDays,total:c.total}};
// 記録室の照合用:その月の日ごとの内訳（追加残業・休憩不足・記録なしで定時扱い）
window.ktDetail=key=>{const[y,m]=key.split("-").map(Number);const c=monthCalc(y,m),days=[];
  for(let i=1;i<=daysIn(y,m);i++){const d=`${key}-${P(i)}`,x=dayCalc(d);if(!(x.planW>0||x.act))continue;
    const miss=x.act?Math.max(0,stdBreak(x.act.span)-x.act.brk):0;
    days.push({d,extra:x.extra,miss,auto:x.auto,paid:!!(x.plan&&x.plan.paid),noShift:!x.plan&&!!x.act,hol:holCalc(d),night:x.night})}
  return{ot:c.ot,otH:c.otH,yen:c.yen,fixedDays:c.fixedDays,workDays:c.workDays,days}};
window.ktTouch=()=>{KT.dirty=true;store();scheduleSync()};window.ktWho=()=>KT.who||""; /* 人ごとの同期（app1.js perWho）用 */
window.ktEst=key=>{const[y,m]=key.split("-").map(Number);const c=monthCalc(y,m);return c.fixedDays?{h:c.otH,y:c.yen}:null};

function render(){
  if(!$("ktSum"))return;
  // ⏱ 丸めの境目ゲージ：「◯時間30分」をこえるたびに1時間ふえる。今の時間が同じあいだ（前の境目〜次の境目の60分）のどこにいるか（2026-11-26）
  const otGauge=(ot,rate)=>{if(!(ot>=0))return"";const r=ot%60,H=Math.floor(ot/60),up=r>=30,next=(up?H+1:H)*60+30,left=next-ot,pct=Math.round((60-left)/60*100),
    nh=up?H+2:H+1,fm=t=>`${Math.floor(t/60)}時間${t%60?t%60+"分":""}`;
    const msg=up?`${H+1}時間に切り上がり済みだよ🧸あと<b>${left}分</b>は残業しても残業代は増えないよ🧸早く帰ろ！`
      :`あと<b>${left}分</b>残業すると、残業代が1時間ぶん増えるよ🧸（いまは${H}時間${r}分だから、${H}時間で計算されてるよ）`;
    return`<div class="otGauge"><div class="otBar rw${up?" wait":""}"><i style="width:${pct}%"></i><span class="rwPl" style="left:${Math.max(6,Math.min(94,pct))}%">✈️</span></div>
      <div class="otEnds"><span>${fm(next-60)}</span><span>${fm(next)}で${nh}時間${rate>0?`（+¥${rate.toLocaleString()}）`:""}</span></div><div class="otMsg">${msg}</div></div>`};
  const y=cur.y,m=cur.m,c=monthCalc(y,m),key=mk(y,m);
  $("ktMonLabel").textContent=`${y}年${m}月`;
  const hasShift=Object.keys(SH()).some(k=>k.startsWith(key));
  let payLine="";
  if(c.pay){const all=c.workDays>0&&c.fixedDays>=c.workDays,ok=c.pay.h===c.otH&&c.pay.y===c.yen;payLine=`<small>明細：${c.pay.h}時間・¥${c.pay.y.toLocaleString()} ${!all?"（全部の日を入力すると照らし合わせるよ）":ok?'<span class="ktOk">✓ 一致</span>':'<span class="ktNg">✗ ちがうよ</span>'}</small>`}
  /* 📒 フライトログ（ver5.3）：並びは今までどおり（所定→予定→確定残業→追加残業→割増など→全労働時間→残業見込みはいちばん下） */
  {const R=(l,v,sm,cl)=>`<div class="lgRow${cl?" "+cl:""}"><span class="l">${l}</span>${sm?`<small>${sm}</small>`:""}<span class="v">${v}</span></div>`;
  $("ktSum").innerHTML=`<div class="lgHd">📒 ${m}月のフライトログ<small>記録済み ${c.fixedDays} / 出勤 ${c.workDays}日</small></div>
    ${R("所定労働時間",DUR(c.shotei),`出勤${c.n-c.kou}日×8h`)}
    ${R("シフトの予定時間",DUR(c.planSum))}
    ${R("確定残業",DUR(c.kakutei))}
    ${R("追加残業",`<b class="ktAdd">+${DUR(c.extraSum)}</b>`,"入力済み")}
    ${c.h35||c.h10?R("休みの日の割増",DUR(c.h35+c.h10),`目安 ＋0.35 ${DUR(c.h35)}・＋0.10 ${DUR(c.h10)}　¥${c.holYen.toLocaleString()}`,"x"):""}
    ${c.nenDays?R("年末年始手当",`¥${c.nenYen.toLocaleString()}`,`見込み・12/30〜1/3 ${c.nenDays}日`,"x"):""}
    ${c.nightSum?R("深夜 22〜5時",DUR(c.nightSum),`＋0.25　${c.nightH}時間 ¥${c.nightYen.toLocaleString()}`,"x"):""}
    <div class="lgRow tot"><span class="l">全労働時間</span><small>見込み</small><span class="v">${DUR(c.total)}</span><div class="lgFoot">シフト ${DUR(c.planSum)} ＋ 追加残業 ${DUR(c.extraSum)}${c.otherSum?` ＋ シフトなし・休みの日 ${DUR(c.otherSum)}`:""}</div></div>
    <div class="big"><small>✈︎ 残業 見込み（${JDUR(c.ot)}${c.ot%60===0?"":c.ot%60>=30?" → 切り上げ":" → 切り捨て"}）</small><b>${c.otH}時間<em>・</em>¥${c.yen.toLocaleString()}</b>${(()=>{const n=NOW();return y*12+m>=n.getFullYear()*12+n.getMonth()+1})()?otGauge(c.ot,RATE(y,m)):""}${payLine}</div>`}
  $("ktSumNote").innerHTML=`残業を記録してない日は、定時として自動で数えるよ。残業代は翌月25日に支給`;
  let t;
  if(!hasShift)t="ママ、この月のシフトがまだ入ってないみたい。シフトCSVを読み込むと、予定の時間を全部入れておくよ🧸";
  else if(c.kakutei>0)t=`ママ、この月はシフトの時点で確定残業が${JDUR(c.kakutei)}あるよ。いっぱい頑張ってるね🧸`;
  else t="ママ、この月はシフトどおりなら残業なしだよ。無理しないでね🧸";
  if(c.extraSum>0)t+=`<br>追加残業も${JDUR(c.extraSum)}。おつかれさま、帰ったらゆっくり休もうね。`;
  {const n=NOW();if(n>=payDay(n.getFullYear(),n.getMonth()+1,25)){const pm=new Date(n.getFullYear(),n.getMonth()-1,1),pk=mk(pm.getFullYear(),pm.getMonth()+1);
    const e=(typeof S!=="undefined"&&S.otMonths&&S.otMonths[pk])||null;
    if(!(e&&e.t==="pay"))t=`ママ、給料日だね！おつかれさま💕 ${pm.getMonth()+1}月に働いた分の明細が届いたら、⚙️設定の残業の「${pm.getMonth()+1}月勤務」の欄に入れてね🧸<br>`+t}}
  $("ktBubble").innerHTML=t;
  renderToday();
  const today=YMD(NOW());let h="";
  for(let i=1;i<=c.n;i++){
    const d=`${key}-${P(i)}`,dc=dayCalc(d),w=new Date(y,m-1,i).getDay();let main,sub="",chip="";
    const yuu=isPaid(dc.sh)||!!(dc.e&&LEAVE.test(dc.e.memo||"")); // タイムシートに有休ボタンがなく便宜上の時刻で入れているので、時刻は出さない
    if(yuu){main=/特休|leave|休暇/i.test(((dc.sh&&dc.sh.title)||"")+" "+((dc.e&&dc.e.memo)||""))?"🌸 特休":"🏖️ 有休";sub="勤務なし・8時間として計算";chip=`<span class="ktChip paid">有休</span>`}
    else if(dc.act){main=`${HM(dc.act.start)}〜${HM(dc.act.end)}　休${dc.act.brk}分`;
      sub=`実働 ${DUR(dc.act.work)}`+(dc.extra?`　<span class="ktAdd">追加残業 +${DUR(dc.extra)}</span>`:"");
      const hc=holCalc(d);chip=hc&&!dc.plan?`<span class="ktChip hol">🏢 休みの日</span>`:dc.fixed?`<span class="ktChip fix">✅ 記入済み</span>`:`<span class="ktChip plan">入力中</span>`;
      if(hc&&!dc.plan)sub=`実働 ${DUR(dc.act.work)}　<span class="ktAdd">休みの日の勤務（＋0.10 目安）</span>`;
      if(dc.night)sub+=`　<span style="white-space:nowrap">🌙深夜 ${DUR(dc.night)}</span>`;
      if(dc.e.by&&dc.e.by!==(KT.who||""))sub+=`　✍️${ESC(dc.e.by)}`}
    else if(dc.plan&&!dc.plan.paid){main=`${HM(dc.plan.start)}〜${HM(dc.plan.end)}　休${dc.plan.brk}分`;
      sub=dc.auto?`未記入なので定時あつかい　${ESC(dc.sh.title)}`:`予定 ${DUR(dc.plan.work)}　${ESC(dc.sh.title)}`;chip=dc.auto?`<span class="ktChip ng">✏️ 未記入</span>`:`<span class="ktChip plan">予定</span>`}
    else if(dc.sh&&dc.sh.off){main="お休み";chip=`<span class="ktChip off">休</span>`;
      const hc=holCalc(d);if(hc)sub=`🌙 前の日の勤務が0時をこえた分 ${DUR(hc.a+hc.b)}（休みの日の割増 目安）`}
    else main=`<span style="color:var(--sub)">シフトなし</span>`;
    {const ny=nenOf(d,dc);if(ny)sub+=`　<span style="white-space:nowrap">🎍年末年始手当 ¥${ny.toLocaleString()}</span>`}
    if(dc.e&&dc.e.memo&&!(yuu&&/^\s*有[休給]\s*$/.test(dc.e.memo)))sub+=`　📝${ESC(dc.e.memo)}`;
    h+=`<div class="ktDay${d===today?" today":""}" data-d="${d}"><div class="ktDd ${w===0?"sun":w===6?"sat":""}">${m}/${i}<small>${WD[w]}</small></div><div class="ktDm"><div class="t">${main}</div><div class="s">${sub}</div></div>${chip}</div>`;
  }
  $("ktDays").innerHTML=h;
  $("ktDays").querySelectorAll(".ktDay").forEach(r=>r.onclick=()=>openDay(r.dataset.d));
  $("ktKoukyu").value=koukyu(y,m);
  {const ui=$("ktUrl"),lk=!!KT.url&&!urlUnlocked; // つないだあとは、うっかり書きかえないようにカギをかける（2026-11-17）
   ui.readOnly=lk;ui.classList.toggle("ktLocked",lk);$("ktLockTag").classList.toggle("on",lk);$("ktUrlUnlock").style.display=lk?"":"none";$("ktUrlCopy").style.display=KT.url?"":"none";
   if(lk)ui.value="🔒 つながってるよ（…"+KT.url.replace(/\/exec.*$/,"").slice(-6)+"/exec）";else if(document.activeElement!==ui&&!urlUnlocked)ui.value=KT.url||""}
  if(document.activeElement!==$("ktWho"))$("ktWho").value=KT.who||"";
  syncNote();
}
window.ktRender=render;
// 「今日は残業した？」：きょうのシフトが終わっていて、まだ記録がないときだけ聞く(してなければ翌日から定時で自動扱い)
// 日付をまたぐシフト（例 16:30〜25:30）は、きのうのシフトが終わったあとに聞く（2026-11-22）
function askDay(){const n=NOW(),t=YMD(n),nm=n.getHours()*60+n.getMinutes(),dc=dayCalc(t);
  if(dc.plan&&!dc.plan.paid&&!dc.act&&dc.plan.end<=1440&&dc.plan.end>dc.plan.start&&nm>=dc.plan.end)return t;
  const y=new Date(n);y.setDate(y.getDate()-1);const yd=YMD(y),yc=dayCalc(yd);
  if(yc.plan&&!yc.plan.paid&&!yc.act){const e=yc.plan.end>yc.plan.start?yc.plan.end:yc.plan.end+1440;if(e>1440&&nm+1440>=e&&nm<12*60)return yd}
  return null}
function askToday(){return askDay()===YMD(NOW())}
function missingDays(){const d=askDay();return d?[d]:[]}
window.ktMissing=missingDays;
// 入力してない日＋きょうの記録カード：予定どおりならワンタップで確定
function renderToday(){
  const w=$("ktTodayWrap");if(!w)return;
  const t=YMD(NOW());
  /* 🎫 搭乗券（CREW PASS）のきょうカード（ver5.3）：出勤IN→退勤OUTを大きく、切り取り線の下の半券にボタン、記入済みはスタンプ */
  const card=(d,label)=>{const dc=dayCalc(d),[Y,M,D]=d.split("-").map(Number),wd=WD[new Date(Y,M-1,D).getDay()];
    const usePlan=dc.plan&&!dc.plan.paid,nm=NOW().getHours()*60+NOW().getMinutes(),isT=d===YMD(NOW());
    const tag=label.split(/　|（/)[0],sub=label.slice(tag.length).replace(/^　/,"");
    let st="",cls="",route="",info="",stub="";
    const R=(a,b,w,ex)=>`<div class="psRoute"><div><small>出勤 IN</small><b>${HM(a)}</b></div><div class="psFly"><span>✈︎</span><br>実働 ${DUR(w)}</div><div class="r"><small>退勤 OUT</small><b>${HM(b)}</b></div></div>`;
    const I=(c3,v3,hi)=>`<div class="psInfo"><div><small>DATE</small><b>${M}/${D} ${wd}</b></div><div><small>SHIFT</small><b>${dc.sh?ESC(dc.sh.title):"なし"}</b></div><div><small>${c3}</small><b${hi?' class="ktAdd"':""}>${v3}</b></div></div>`;
    if(dc.act){route=R(dc.act.start,dc.act.end,dc.act.work);info=dc.extra?I("追加残業","+"+DUR(dc.extra),1):I("BREAK",dc.act.brk+"分");
      const u=dc.e&&dc.e.u?new Date(dc.e.u):null,ut=u?(YMD(u)===YMD(NOW())?"":`${u.getMonth()+1}/${u.getDate()} `)+`${u.getHours()}:${P(u.getMinutes())}`:"";
      st="記入済み";cls=" ok";
      stub=`<div class="psStub sd"><button class="psBtn sub" type="button" data-edit="${d}">✏️ この日の記録を見る・変える</button><div class="psStamp"><div>記入済み${ut?`<small>${ut}</small>`:""}</div></div></div>`}
    else if(usePlan){route=R(dc.plan.start,dc.plan.end,dc.plan.work);info=I("BREAK",dc.plan.brk+"分");
      const msg=isT&&nm<dc.plan.end?"勤務がおわったら、ここから記入してね":`まだ記入してないよ${dc.auto?"。このままだと定時あつかい":""}`;
      st=isT&&nm<dc.plan.end?`⏳ ${HM(dc.plan.end)}に記入`:"✏️ 未記入";cls=isT&&nm<dc.plan.end?" wait":" ng";
      stub=`<div class="psStub"><div class="psMsg"><span>🧸</span>${msg}</div><button class="psBtn${dc.auto?" sub":""}" type="button" data-zan="${d}">⏰ 残業を記録</button></div>`}
    else{const paid=isPaid(dc.sh),off=dc.sh&&dc.sh.off;cls=" rest";st=paid?"🏖️ 有休":off?"🌙 お休み":"シフトなし";
      route=`<div class="psRest">${paid?"有休の日だよ。ゆっくりしてね🧸":off?"お休みの日だよ。いい1日にしてね🧸":"この日はシフトが入ってないよ"}</div>`;
      stub=paid||off?"":`<div class="psStub"><button class="psBtn sub" type="button" data-edit="${d}">入力する</button></div>`}
    return`<div class="ktToday pass${cls}"><div class="psBand"><span>✈︎ CREW PASS</span><span>${st}</span></div><div class="psBody"><div class="psTop"><b>${tag}</b>${sub?`<small>${sub}</small>`:""}</div>${route}${info}</div>${stub?`<div class="psTear"><i></i><i></i></div>${stub}`:""}</div>`};
  let h="";
  {const y=new Date(NOW());y.setDate(y.getDate()-1);const yd=YMD(y),yc=dayCalc(yd);
   if(yc.auto&&!yc.e)h+=card(yd,"きのう（残業してなければ、このままでOK）")}
  h+=card(t,askToday()?"きょう　🧸 おつかれさま！残業した？":"きょう");
  if(w._h===h)return;w._h=h; /* 毎分の再描画でスタンプのアニメがくり返さないよう、中身が変わったときだけ書きかえる */
  w.innerHTML=h;
  const fix=d=>{const dc=dayCalc(d);if(!(dc.plan&&!dc.plan.paid))return;setDay(d,{in:dc.plan.start,out:dc.plan.end,brk:dc.plan.brk,memo:(KT.days[d]&&KT.days[d].memo)||"",fixed:true})};
  const done=()=>{ktSave();render();if(typeof renderOt==="function")renderOt();ktChip();yuAlert("🧸 定時で記録したよ！今日もおつかれさま")};
  w.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>openDay(b.dataset.edit));
  w.querySelectorAll("[data-zan]").forEach(b=>b.onclick=()=>openDay(b.dataset.zan,"zan"));
  w.querySelectorAll("[data-plan]").forEach(b=>b.onclick=()=>{fix(b.dataset.plan);done()});
}
// いちばん上のクマの吹き出しに「今日は残業した？」と⏰ボタンを出す(いつもの朝・昼・夜・お休み前のメッセージはそのまま残す)
function ktChip(){
  const box=document.getElementById("cheer");if(!box)return;
  const old=document.getElementById("ktChipEl");if(old)old.remove();
  let el=document.getElementById("ktAskBox");
  const ad=askDay();if(!ad){if(el)el.remove();return}
  if(!el){el=document.createElement("div");el.id="ktAskBox";el.className="ktAsk";
    el.innerHTML=`⏰ ママ、${ad===YMD(NOW())?"今日は":"きのうからの勤務、"}残業した？してなければ定時で記録しておくね！<button class="ktBtn main" type="button" id="ktAskBtn">残業を記録</button>`;
    const ch=document.getElementById("cheerChips");box.insertBefore(el,ch||null); // 吹き出しの中に小さく(週間天気を下に押し出さない)
    }
  el.querySelector("#ktAskBtn").onclick=()=>openDay(askDay()||YMD(NOW()),"zan")
}
window.ktChip=ktChip;
if(typeof renderCheer==="function"){const _rc=renderCheer;renderCheer=function(){const r=_rc.apply(this,arguments);try{ktChip()}catch(e){}return r}}
setInterval(()=>{try{ktChip();renderToday()}catch(e){}},60000);


function openDay(d,startMode){
  const dc=dayCalc(d),e=KT.days[d]||{};const[Y,M,D]=d.split("-").map(Number),w=new Date(Y,M-1,D).getDay();
  const usePlan=dc.plan&&!dc.plan.paid;
  const pin=e.in!=null?e.in:(usePlan?dc.plan.start:null),pout=e.out!=null?e.out:(usePlan?dc.plan.end:null);
  const p=$("ktPanel");
  // 「何時に終わったか」を入れると追加残業が自動で出る(本人の記録の仕方に合わせる)
  p.innerHTML=`<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:17px">${M}/${D}（${WD[w]}）</b><button class="ktBtn" id="kxClose" type="button">とじる</button></div>
    <div class="ktNote">${dc.sh?`シフト：${ESC(dc.sh.title)}`:"シフトなし"}${usePlan?`（予定 ${HM(dc.plan.start)}〜${HM(dc.plan.end)}・実働${DUR(dc.plan.work)}）`:""}</div>
    ${usePlan?`<div class="ktChoice"><button type="button" id="kxTeiji" class="ktCh"><span class="ic">🌸</span><b>定時で終わった</b><small>${HM(dc.plan.end)}に終わり</small></button><button type="button" id="kxZan" class="ktCh"><span class="ic">⏰</span><b>残業した</b><small>終わった時刻を入れる</small></button></div>`:""}
    <div id="kxOutWrap"><label>🏁 何時に終わった？（退勤）</label>
    <div class="ktBigTime"><input type="time" id="kxOut" value="${toTime(pout)}"></div>
    <div class="ktOtLine" id="kxOtLine"></div></div>
    <div class="ktInRow"><label for="kxIn">出勤</label><input type="time" id="kxIn" value="${toTime(pin)}"><span class="ktNote" style="margin:0">${usePlan?"早出の日だけ直してね":""}</span></div>
    <div class="ktBrkLine"><span id="kxBrkTxt">☕ 休憩 60分（いつもどおり）</span><button class="ktBtn" type="button" id="kxBrkToggle" style="font-size:11.5px;padding:4px 10px">休憩が少なかった？</button></div>
    <div id="kxBrkMore" style="display:none"><div class="ktRow" id="kxBrk" style="margin-top:6px"><button class="ktBtn" type="button" data-b="30">30分だけ</button><button class="ktBtn" type="button" data-b="0">とれなかった</button><input type="number" id="kxBrkN" inputmode="numeric" placeholder="ほか(分)" style="width:96px;font-size:14px"><button class="ktBtn" type="button" data-b="60" style="font-size:11.5px">60分に戻す</button></div></div>
    <label>📝 備考</label><input type="text" id="kxMemo" value="${ESC(e.memo)}" placeholder="例：遅延対応で追加残業">
    <div class="ktCalc" id="kxCalc"></div>
    <div class="ktRow" style="justify-content:space-between;margin-top:10px"><span></span><button class="ktBtn" id="kxDel" type="button" style="font-size:11.5px">この日の入力を消す</button></div>
    <div class="ktFixBar"><button class="ktBtn main" id="kxFix" type="button">✔ この内容で記録する</button></div>`;
  let mode=usePlan?(startMode||((pout!=null&&pout!==dc.plan.end)?"zan":"teiji")):"free";
  const xIn=$("kxIn"),xOut=$("kxOut");let brk=e.brk!=null?e.brk:null;const offDay=!!(dc.sh&&dc.sh.off&&!isPaid(dc.sh));
  const span=()=>{const a=toMin(xIn.value),b=toMin(xOut.value);if(a==null||b==null)return null;let s=b-a;if(s<0)s+=1440;return s};
  const curBrk=()=>{const s=span();return brk!=null?brk:(s==null?0:stdBreak(s))};
  const ext=()=>{if(!usePlan)return 0;const b=toMin(xOut.value);if(b==null)return 0;let x=b-dc.plan.end%1440;if(x<-720)x+=1440;if(x>720)x-=1440;return x};
  function setMode(m){mode=m;if(usePlan){$("kxTeiji").classList.toggle("on",m==="teiji");$("kxZan").classList.toggle("on",m==="zan");
      $("kxOutWrap").style.display=m==="zan"?"":"none";if(m==="teiji")xOut.value=toTime(dc.plan.end);
      else if(toMin(xOut.value)===dc.plan.end){xOut.value=toTime((dc.plan.end+30)%1440)}}upd()}
  function upd(){const s=span(),b=curBrk();
    $("kxFix").textContent=mode==="teiji"?(b<stdBreak(s||0)?"✔ 定時（休憩少なめ）で記録する":"✔ 定時で記録する"):mode==="zan"?"✔ 残業ありで記録する":"✔ この内容で記録する";
    p.querySelectorAll("#kxBrk button").forEach(x=>x.classList.toggle("on",+x.dataset.b===b&&b!==60));
    {const sp=span(),std=sp==null?60:stdBreak(sp);$("kxBrkTxt").textContent=std===0?"☕ 休憩なし（6時間以下）":b>=std?`☕ 休憩 ${b}分（いつもどおり）`:`☕ 休憩 ${b}分だけ（${std-b}分とれなかった）`;
     if(b<std)$("kxBrkMore").style.display="";}
    if(usePlan){const x=ext();$("kxOtLine").innerHTML=x>0?`シフトの終わり ${HM(dc.plan.end)} から <b class="ktAdd">＋${JDUR(x)}</b> のびたよ`:x<0?`シフトの終わり ${HM(dc.plan.end)} より早いよ（時刻を確かめてね）`:`シフトの終わり ${HM(dc.plan.end)} どおり`}
    if(s==null){$("kxCalc").textContent="出勤と退勤を入れてね";return}
    const wk=s-b,std=stdBreak(s),miss=Math.max(0,std-b);
    if(usePlan){const pw=dc.plan.work,ex=Math.max(0,wk-pw),x=Math.max(0,ext()),early=Math.max(0,ex-x-miss);
      let parts=[];if(x)parts.push(`のびた分 ${JDUR(x)}`);if(miss)parts.push(`休憩がとれなかった分 ${JDUR(miss)}`);if(early)parts.push(`早出など ${JDUR(early)}`);
      $("kxCalc").innerHTML=`予定 ${DUR(pw)}　→　実働 <b>${DUR(wk)}</b><br>追加残業 <b class="ktAdd">+${DUR(ex)}</b>${parts.length?`（${parts.join("＋")}）`:""}`}
    else $("kxCalc").innerHTML=`拘束 ${DUR(s)} − 休憩 ${b}分 ＝ 実働 <b>${DUR(wk)}</b>`+(miss?`<br>🧸 休憩がとれなかった${miss}分は、労働時間に入るよ`:"")
      +(offDay?`<br>🏢 休みの日の勤務：残業に入って、＋0.10の割増がつく目安（合わせて1.35倍）`:"");
    {const a=toMin(xIn.value);const nt=a==null?0:nightMin(a,s,b);if(nt)$("kxCalc").innerHTML+=`<br>🌙 深夜 22〜5時：<b>${DUR(nt)}</b>（＋0.25${usePlan?"・残業の分は合わせて1.50倍":""}）`}}
  p.querySelectorAll("#kxBrk button").forEach(x=>x.onclick=()=>{brk=+x.dataset.b;$("kxBrkN").value="";if(brk===60)$("kxBrkMore").style.display="none";upd()});
  $("kxBrkToggle").onclick=()=>{const m=$("kxBrkMore");m.style.display=m.style.display==="none"?"":"none"};
  $("kxBrkN").oninput=ev=>{const v=ev.target.value;brk=v===""?null:Math.max(0,+v);upd()};
  xIn.oninput=upd;xOut.oninput=upd;
  if(usePlan){$("kxTeiji").onclick=()=>setMode("teiji");$("kxZan").onclick=()=>{setMode("zan");try{xOut.focus()}catch(e){}}}
  setMode(mode);
  const close=()=>{$("ktSheet").classList.remove("show");$("ktSheet").onclick=sheetBg},done=()=>{ktSave();close();render();if(typeof renderOt==="function")renderOt();ktChip();yuAlert("🧸 記録したよ！今日もおつかれさま")};
  // 入力を変えたまま閉じようとしたら「記録して閉じる／記録しないで閉じる」を聞く
  const snap=()=>[xIn.value,xOut.value,brk,$("kxMemo").value,mode].join("|");const first=snap();
  const tryClose=()=>{if(snap()===first){close();return}
    const q=document.createElement("div");q.className="ktQuit";
    q.innerHTML=`<div class="ktQuitBox"><b>入力した内容、どうする？</b><button class="ktBtn main ktDayBtn" type="button" data-q="save">✔ 記録して閉じる</button><button class="ktBtn ktDayBtn" type="button" data-q="drop">記録しないで閉じる</button><button class="ktBtn" type="button" data-q="back" style="font-size:12px">入力にもどる</button></div>`;
    p.appendChild(q);q.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{const k=b.dataset.q;q.remove();if(k==="save")$("kxFix").click();else if(k==="drop")close()})};
  $("kxClose").onclick=tryClose;$("ktSheet").onclick=ev=>{if(ev.target.id==="ktSheet")tryClose()};
  $("kxFix").onclick=()=>{const a=toMin(xIn.value),b=toMin(xOut.value),memo=$("kxMemo").value.trim();
    if(a==null||b==null){if(memo){setDay(d,{memo,fixed:false});done();return}yuAlert("出勤と退勤を入れてね");return}
    setDay(d,{in:a,out:b,brk:curBrk(),memo,fixed:true});done()};
  if($("kxAsPlan"))$("kxAsPlan").onclick=()=>{setDay(d,{in:dc.plan.start,out:dc.plan.end,brk:dc.plan.brk,memo:$("kxMemo").value.trim(),fixed:true});done()};
  $("kxDel").onclick=async()=>{if(!await yuAsk("この日の入力を消す？","消す",true))return;setDay(d,{del:true});done()};
  $("ktSheet").classList.add("show");
}
const sheetBg=ev=>{if(ev.target.id==="ktSheet")ev.target.classList.remove("show")};$("ktSheet").onclick=sheetBg;
$("ktPrev").onclick=()=>{cur.m--;if(cur.m<1){cur.m=12;cur.y--}render()};
$("ktNext").onclick=()=>{cur.m++;if(cur.m>12){cur.m=1;cur.y++}render()};
$("ktReset").onclick=async()=>{const n=Object.keys(KT.days).length;if(!n){yuAlert("勤怠の記録はまだないよ");return}
  if(!await yuAsk(`勤怠の記録（${n}日分）を全部消す？\n消す前の記録は端末内に控えを1つ残すよ。`,"全部消す",true))return;
  try{localStorage.setItem(KEY+"_reset",JSON.stringify({at:new Date().toISOString(),days:KT.days}))}catch(e){}
  {const nowU=Date.now();for(const d in KT.days)KT.days[d]={del:true,u:nowU,by:KT.who||""}}ktSave();render();if(typeof renderOt==="function")renderOt();yuAlert("🧸 勤怠の記録を消したよ。タイムシートを読み込み直してね")};
$("ktKoukyu").onchange=ev=>{KT.koukyu[mk(cur.y,cur.m)]=Math.max(0,Math.min(15,+ev.target.value||0));KT.setU=Date.now();ktSave();render()};

// ===== CSV・シート用の表 =====
const HEAD=["日付","シフト","出勤","退勤","休憩(分)","実働","予定の実働","追加残業","備考","記録済み","記録した人"];
function monthRows(y,m){
  const s=monthCalc(y,m),rows=[];
  rows.push(["確認欄",`${y}年${m}月`]);
  rows.push(["今月の所定労働時間",`${DUR(s.shotei)}（出勤${s.n-s.kou}日×8h）`]);
  rows.push(["シフトの予定時間",DUR(s.planSum)],["確定残業",DUR(s.kakutei)],["追加残業",DUR(s.extraSum)],["全労働時間",DUR(s.total)]);
  if(s.h35||s.h10)rows.push(["休みの日の割増（目安）",`＋0.35 ${DUR(s.h35)}・＋0.10 ${DUR(s.h10)}`,`¥${s.holYen.toLocaleString()}（単価 ＋0.35 ¥${R35(y,m).toLocaleString()}・＋0.10 ¥${R10(y,m).toLocaleString()}）`]);
  if(s.nightSum)rows.push(["深夜 22〜5時（＋0.25）",`${DUR(s.nightSum)} → ${s.nightH}時間`,`¥${s.nightYen.toLocaleString()}（単価 ¥${NIGHTR(y,m).toLocaleString()}）`]);
  if(s.nenDays)rows.push(["年末年始手当（見込み）",`${s.nenDays}日`,`¥${s.nenYen.toLocaleString()}`]);
  rows.push(["残業（そのまま）",DUR(s.ot)],["残業（切り上げ・切り捨て後）",`${s.otH}時間（30分以上は切り上げ・30分未満は切り捨て）`],["残業単価",`¥${RATE(y,m).toLocaleString()}`],["時間外手当（見込み）",`¥${s.yen.toLocaleString()}`]);
  rows.push(["明細の数字",s.pay?`${s.pay.h}時間・¥${s.pay.y.toLocaleString()}`:"（明細が出たら残業カウンターに入力）",s.pay?(!(s.workDays>0&&s.fixedDays>=s.workDays)?"全部の日を入力すると照らし合わせるよ":(s.pay.h===s.otH&&s.pay.y===s.yen)?"✓ 一致":"✗ ちがう"):""]);
  rows.push(["入力済みの日",`${s.fixedDays}日 / 出勤${s.workDays}日`]);
  rows.push([]);rows.push(HEAD);
  for(let i=1;i<=s.n;i++){const d=`${mk(y,m)}-${P(i)}`,c=dayCalc(d);
    rows.push([d,c.sh?c.sh.title:"",c.act?toTime(c.act.start):"",c.act?toTime(c.act.end):"",c.act?String(c.act.brk):"",
      c.act?DUR(c.act.work):"",c.planW?DUR(c.planW):"",c.extra?DUR(c.extra):"",[holCalc(d)?"休みの日の割増":"",c.night?`深夜${DUR(c.night)}`:"",c.e&&c.e.memo||""].filter(Boolean).join("・"),c.fixed?"✓":"",c.e&&c.e.by||""])}
  return rows;
}
const csvLine=r=>r.map(v=>{v=String(v??"");return/[",\n]/.test(v)?`"${v.replace(/"/g,'""')}"`:v}).join(",");
$("ktCsvOut").onclick=()=>{
  const blob=new Blob(["﻿"+monthRows(cur.y,cur.m).map(csvLine).join("\r\n")],{type:"text/csv"}),a=document.createElement("a");
  a.href=URL.createObjectURL(blob);a.download=`勤怠_${mk(cur.y,cur.m)}.csv`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000)};
function parseCSV(text){const rows=[];let row=[],cell="",q=false;text=String(text).replace(/^﻿/,"");
  for(let i=0;i<text.length;i++){const c=text[i];
    if(q){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++}else q=false}else cell+=c}
    else if(c==='"')q=true;else if(c===","){row.push(cell);cell=""}
    else if(c==="\n"||c==="\r"){if(c==="\r"&&text[i+1]==="\n")i++;row.push(cell);rows.push(row);row=[];cell=""}else cell+=c}
  if(cell!==""||row.length){row.push(cell);rows.push(row)}return rows}
// タイムシートアプリのテキスト出力（「日付,出勤,退勤,休憩,備考」）を読む。タイムシートが正なので、その日の記録を上書きする
function parseTimesheet(t){
  t=String(t).replace(/^﻿/,"").replace(/\r\n?/g,"\n");
  const tot=t.match(/就業時間[^:：]*[:：]\s*(\d+):(\d{2})/);
  const body=t.split(/\n\s*交通費/)[0];const rows=[];let last=null;
  for(const line of body.split("\n")){
    const m=line.match(/^\s*(\d{4}-\d{2}-\d{2})\s*,\s*(\d{1,2}:\d{2})\s*,\s*(\d{1,2}:\d{2})\s*,\s*(\d*)\s*,?(.*)$/);
    if(m){last={d:m[1],in:toMin(m[2]),out:toMin(m[3]),brk:m[4]===""?null:+m[4],memo:m[5].trim()};rows.push(last);continue}
    if(/^\s*(日付|期間|就業時間|タイムシート)/.test(line)||!line.trim()){if(!line.trim())last=last;continue}
    if(last)last.memo=(last.memo?last.memo+" ":"")+line.trim(); // 備考が複数行のとき
  }
  return{rows,total:tot?(+tot[1])*60+(+tot[2]):null};
}
$("ktCsvIn").onchange=ev=>{const f=ev.target.files[0];if(!f)return;
  f.text().then(async t=>{
    if(/^\s*﻿?\s*タイムシート/.test(t)||/日付\s*,\s*出勤\s*,\s*退勤\s*,\s*休憩/.test(t)){
      const pr=parseTimesheet(t);const today=YMD(NOW());const rows=pr.rows.filter(r=>r.d<=today),skip=pr.rows.length-rows.length,total=skip?null:pr.total; // 今日より先の日はまだ働いていないので読み込まない
      if(!rows.length){yuAlert(skip?"今日より先の日だけだったから、読み込まなかったよ":"タイムシートの記録が見つからなかったよ");return}
      const over=rows.filter(r=>KT.days[r.d]&&KT.days[r.d].fixed).length;
      if(over&&!await yuAsk(`入力済みの${over}日も、タイムシートの内容で上書きするよ。いい？`,"上書きする",true))return;
      const ms={};
      for(const r of rows){setDay(r.d,{in:r.in,out:r.out,brk:r.brk,memo:r.memo,fixed:true});
        let sp=r.out-r.in;if(sp<0)sp+=1440;const b=r.brk!=null?r.brk:stdBreak(sp);const k=r.d.slice(0,7);
        ms[k]=ms[k]||{n:0,w:0};ms[k].n++;ms[k].w+=sp-b}
      ktSave();try{const mx=rows.map(r=>r.d).sort().pop();const o=JSON.parse(localStorage.getItem("yumebell_imp")||"{}");if(!o.ts||mx>o.ts){o.ts=mx;localStorage.setItem("yumebell_imp",JSON.stringify(o))}}catch(e){}const ks=Object.keys(ms).sort();const[y,m]=ks[ks.length-1].split("-").map(Number);cur={y,m};render();if(typeof renderOt==="function")renderOt();
      let msg=ks.map(k=>`${+k.slice(5)}月：${ms[k].n}日分・実働 ${JDUR(ms[k].w)}`).join("\n");
      if(total!=null&&ks.length===1)msg+=ms[ks[0]].w===total?`\nタイムシートの就業時間 ${JDUR(total)} と一致✓`:`\n⚠️ タイムシートの就業時間 ${JDUR(total)} とちがうよ`;
      if(skip)msg+=`\n今日より先の${skip}日は、まだ働いてないから読み込まなかったよ（予定はシフトから出るよ）`;
      yuAlert("🧸 タイムシートを読み込んだよ\n"+msg);return}
    if(/^\s*\uFEFF?\s*date\s*,\s*title/i.test(t)&&typeof importShiftCSV==="function"){
      const r=importShiftCSV(t);
      if(r){render();if(typeof renderOt==="function")renderOt();if(typeof renderShiftStatus==="function")renderShiftStatus();yuAlert(window.__siImport?`🧸 スクショからシフトを${r.added}日分読み込んだよ（${r.from}〜${r.to}）`:`🧸 これはシフト（タイムツリー）のCSVだったから、シフトとして${r.added}件読み込んだよ（${r.from}〜${r.to}）`);window.__siImport=false}
      else yuAlert("シフトのCSVだけど、読み込めるシフトが見つからなかったよ");
      return}
    let n=0;
    for(const r of parseCSV(t)){const d=(r[0]||"").trim();if(!/^\d{4}-\d{2}-\d{2}$/.test(d))continue;
      const a=toMin(r[2]),b=toMin(r[3]);
      if(a!=null&&b!=null){setDay(d,{in:a,out:b,brk:(r[4]||"")===""?null:+r[4],memo:r[8]||"",fixed:r[9]==="✓"});n++}
      else if(r[8]){setDay(d,{memo:r[8],fixed:false});n++}}
    if(n){ktSave();render();yuAlert(`${n}日分を読み込んだよ`)}else yuAlert("読み込める行が見つからなかったよ（勤怠ノートで保存したCSVか、タイムシートのテキストか確認してね）")});
  ev.target.value=""};
// iPhoneのホーム画面アプリだと印刷のPDF名がアプリ名になるので、表を画像にしてPDFを作り「YYYY年M月勤務実績.pdf」で共有する（2026-11-22）
function ktPdfShare(s,rows){
  const nm=`${cur.y}年${cur.m}月勤務実績`,W=1240,H=1754,MG=70,FF='"Hiragino Sans","Zen Maru Gothic",sans-serif';
  const body=[];for(const r of rows){if(!/^\d{4}-\d{2}-\d{2}$/.test(r[0]||""))continue;const[Y,M,D]=r[0].split("-").map(Number);
    {const dc=dayCalc(r[0]);if(isPaid(dc.sh)||(dc.e&&LEAVE.test(dc.e.memo||""))){r[2]=r[3]=r[4]="";r[8]=r[8]||"有休"}}
    body.push([`${M}/${D}(${WD[new Date(Y,M-1,D).getDay()]})`,...r.slice(1,9).map(v=>String(v??""))])}
  const foot=[`所定労働時間 ${DUR(s.shotei)}（出勤${s.n-s.kou}日×8h）／シフトの予定時間 ${DUR(s.planSum)}／確定残業 ${DUR(s.kakutei)}／追加残業 ${DUR(s.extraSum)}／全労働時間 ${DUR(s.total)}`,...(s.h35||s.h10||s.nightSum?[[s.h35||s.h10?`休みの日の割増（目安）＋0.35 ${DUR(s.h35)}・＋0.10 ${DUR(s.h10)}（¥${s.holYen.toLocaleString()}）`:"",s.nightSum?`深夜 ${DUR(s.nightSum)}（${s.nightH}時間 ¥${s.nightYen.toLocaleString()}）`:""].filter(Boolean).join("／")]:[]),
    `残業 ${DUR(s.ot)} →（30分以上は切り上げ・30分未満は切り捨て）${s.otH}時間　時間外手当 見込み ¥${s.yen.toLocaleString()}（単価 ¥${RATE(cur.y,cur.m).toLocaleString()}）`];
  const CW=[.11,.18,.08,.08,.08,.08,.12,.09,.18].map(x=>x*(W-MG*2)),RH=40,per=Math.floor((H-MG*2-60-RH)/RH);
  const fit=(c,t,w)=>{if(c.measureText(t).width<=w)return t;while(t&&c.measureText(t+"…").width>w)t=t.slice(0,-1);return t+"…"};
  const pages=[];
  for(let i=0;i===0||i<body.length;i+=per){
    const cv=document.createElement("canvas");cv.width=W;cv.height=H;const c=cv.getContext("2d");
    c.fillStyle="#fff";c.fillRect(0,0,W,H);c.fillStyle="#000";c.textBaseline="middle";
    c.font=`bold 34px ${FF}`;c.fillText(`勤怠表　${cur.y}年${cur.m}月`,MG,MG+20);
    let y=MG+60;const part=[HEAD.slice(0,9),...body.slice(i,i+per)];
    part.forEach((r,ri)=>{let x=MG;c.font=`${ri?"":"bold "}20px ${FF}`;
      if(!ri){c.fillStyle="#eee";c.fillRect(MG,y,W-MG*2,RH);c.fillStyle="#000"}
      r.forEach((v,ci)=>{c.strokeStyle="#999";c.lineWidth=1.5;c.strokeRect(x,y,CW[ci],RH);
        const t=fit(c,v,CW[ci]-12);c.textAlign=ci===8&&ri?"left":"center";c.fillText(t,ci===8&&ri?x+6:x+CW[ci]/2,y+RH/2);x+=CW[ci]});y+=RH});
    if(i+per>=body.length){y+=20;c.textAlign="left";c.font=`20px ${FF}`;
      for(const ln of foot){let t="";for(const ch of ln){if(c.measureText(t+ch).width>W-MG*2){c.fillText(t,MG,y+14);y+=32;t=""}t+=ch}if(t){c.fillText(t,MG,y+14);y+=32}}}
    pages.push(cv.toDataURL("image/jpeg",.9))}
  // かんたんなPDFを組み立てる（1ページ=JPEG1枚）
  const enc=new TextEncoder(),parts=[],offs=[];let len=0;const add=b=>{if(typeof b==="string")b=enc.encode(b);parts.push(b);len+=b.length};
  const obj=(n,str,bin,tail)=>{offs[n]=len;add(`${n} 0 obj\n${str}`);if(bin){add(bin);add(tail)}add("\nendobj\n")};
  add("%PDF-1.4\n%\xE2\xE3\n");const n=pages.length,kids=[];for(let k=0;k<n;k++)kids.push(`${3+k*3} 0 R`);
  obj(1,"<< /Type /Catalog /Pages 2 0 R >>");obj(2,`<< /Type /Pages /Kids [${kids.join(" ")}] /Count ${n} >>`);
  pages.forEach((u,k)=>{const b=atob(u.split(",")[1]),jb=new Uint8Array(b.length);for(let j=0;j<b.length;j++)jb[j]=b.charCodeAt(j);
    const p=3+k*3,cs=`q 595.28 0 0 841.89 0 0 cm /Im0 Do Q`;
    obj(p,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ${p+2} 0 R >> >> /Contents ${p+1} 0 R >>`);
    obj(p+1,`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`);
    obj(p+2,`<< /Type /XObject /Subtype /Image /Width ${W} /Height ${H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jb.length} >>\nstream\n`,jb,"\nendstream")});
  const xr=len,tot=3+n*3;let x=`xref\n0 ${tot}\n0000000000 65535 f \n`;for(let k=1;k<tot;k++)x+=String(offs[k]).padStart(10,"0")+" 00000 n \n";
  add(x+`trailer\n<< /Size ${tot} /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`);
  const f=new File(parts,nm+".pdf",{type:"application/pdf"});
  if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:nm}).catch(e=>{if(e.name!=="AbortError")yuAlert("共有できなかったよ："+e.message)});
  else{const a=document.createElement("a");a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}}
$("ktPdfOut").onclick=()=>{
  const s=monthCalc(cur.y,cur.m),rows=monthRows(cur.y,cur.m);
  let h=`<h2 style="margin:0 0 6px">勤怠表　${cur.y}年${cur.m}月</h2><table><tr>${HEAD.slice(0,9).map(x=>`<th>${x}</th>`).join("")}</tr>`;
  for(const r of rows){if(!/^\d{4}-\d{2}-\d{2}$/.test(r[0]||""))continue;const[Y,M,D]=r[0].split("-").map(Number);
    {const dc=dayCalc(r[0]);if(isPaid(dc.sh)||(dc.e&&LEAVE.test(dc.e.memo||""))){r[2]=r[3]=r[4]="";r[8]=r[8]||"有休"}}
    h+=`<tr><td>${M}/${D}(${WD[new Date(Y,M-1,D).getDay()]})</td>${r.slice(1,9).map((v,i)=>`<td${i===7?' class="l"':""}>${ESC(v)}</td>`).join("")}</tr>`}
  h+=`</table><p style="margin-top:8px">所定労働時間 ${DUR(s.shotei)}（出勤${s.n-s.kou}日×8h）／シフトの予定時間 ${DUR(s.planSum)}／確定残業 ${DUR(s.kakutei)}／追加残業 ${DUR(s.extraSum)}／全労働時間 ${DUR(s.total)}${s.h35||s.h10?`／休みの日の割増（目安）＋0.35 ${DUR(s.h35)}・＋0.10 ${DUR(s.h10)}（¥${s.holYen.toLocaleString()}）`:""}${s.nightSum?`／深夜 ${DUR(s.nightSum)}（${s.nightH}時間 ¥${s.nightYen.toLocaleString()}）`:""}<br>残業 ${DUR(s.ot)} →（30分以上は切り上げ・30分未満は切り捨て）<b>${s.otH}時間</b>　時間外手当 見込み <b>¥${s.yen.toLocaleString()}</b>（単価 ¥${RATE(cur.y,cur.m).toLocaleString()}）</p>`;
  if(navigator.standalone){ktPdfShare(s,rows);return} // ホーム画面アプリはPDFを直接作って名前つきで共有（2026-11-22）
  $("ktPrint").innerHTML=h;document.body.classList.add("ktPrinting");
  const ttl=document.title;document.title=`${cur.y}年${cur.m}月勤務実績`; // 保存するPDFの名前になる（2026-11-22）
  const off=()=>{document.body.classList.remove("ktPrinting");document.title=ttl;window.removeEventListener("afterprint",off)};
  window.addEventListener("afterprint",off);window.print();setTimeout(off,60000)};

// ===== Googleスプレッドシート(双方向の同期) =====
// シートが受け渡しの場所。開いたとき・記録したときに「シートを読む→日ごとに新しいほう(u)を残す→シートへ送る」。
// シフトは丸ごと1組で、最後に変えたほう(shiftsAt)を優先。勤怠の数字はシートと端末内だけで、GitHubには出ない。
const SHU_KEY="yumebell_shifts_at";
const shiftsAt=()=>{let v=+localStorage.getItem(SHU_KEY)||0;if(!v&&Object.keys(SH()).length)v=1;return v};
if(typeof saveShifts==="function"){const _ss=saveShifts;window._ktRawSaveShifts=_ss;
  saveShifts=function(){const r=_ss.apply(this,arguments);try{localStorage.setItem(SHU_KEY,String(Date.now()))}catch(e){}scheduleSync();return r}}
let timer=null,syncing=false,joining=false;
function scheduleSync(){if(!KT.url)return;clearTimeout(timer);timer=setTimeout(()=>sync(),1500)}
function payload(){const ms={};for(const d in KT.days)if(!KT.days[d].del)ms[d.slice(0,7)]=1;ms[mk(cur.y,cur.m)]=1;
  const tabs={};for(const k in ms){const[y,m]=k.split("-").map(Number);tabs[k]=monthRows(y,m)}
  return{app:"yumebell-kintai",v:2,at:new Date().toISOString(),
    data:{days:KT.days,koukyu:KT.koukyu,paid8:KT.paid8,setU:KT.setU||0,cfg:cfgPayload(),shifts:SH(),shiftsAt:shiftsAt(),...(window.recForSync&&window.recForSync()?{rec:window.recForSync()}:{}),...(window.homeForSync?{home:window.homeForSync()}:{}),...(window.perForSync?{per:window.perForSync()}:{})},tabs}}
let cfgChanged=false;
function mergeRemote(j){let changed=false,remoteOld=false;
  const rd=(j&&j.days)||{};
  for(const d of new Set([...Object.keys(rd),...Object.keys(KT.days)])){const a=KT.days[d],b=rd[d];const au=a?(+a.u||0):-1,bu=b?(+b.u||0):-1;
    if(bu>au){KT.days[d]=b;changed=true}else if(au>bu||(a&&!b))remoteOld=true}
  if((+j.setU||0)>(KT.setU||0)){KT.koukyu=j.koukyu||{};KT.paid8=true;KT.setU=+j.setU;changed=true}else if((KT.setU||0)>(+j.setU||0))remoteOld=true;
  let shChanged=false;const la=shiftsAt(),ra=+j.shiftsAt||0;
  const join=joining&&j.shifts&&Object.keys(j.shifts).length>0;joining=false; // 新しくつないだ端末は、シートにあるシフトをそのまま受け取る
  if((ra>la||join)&&j.shifts&&typeof SHIFTS!=="undefined"){
    // シフトは日ごとに合わせる：シートにある日はシートを優先、この端末にしかない日は残す（別々の月を読み込んでも消えない。シートが空＝消した、のときはそのまま空に。2026-11-22）
    const rs=j.shifts,keep=Object.keys(rs).length?Object.keys(SH()).filter(d=>!(d in rs)):[];
    if(keep.length){const mg=Object.assign({},rs);keep.forEach(d=>mg[d]=SH()[d]);j.shifts=mg;remoteOld=true}
    SHIFTS=j.shifts;try{(window._ktRawSaveShifts||saveShifts)();localStorage.setItem(SHU_KEY,String(ra))}catch(e){}shChanged=true;changed=true}
  else if(la>ra)remoteOld=true;
  {const c=cfgMerge(j&&j.cfg);if(c.changed){changed=true;cfgChanged=true}if(c.remoteOld)remoteOld=true}
  if(window.homeMerge){try{const r=window.homeMerge(j&&j.home);if(r.changed)changed=true;if(r.remoteOld)remoteOld=true}catch(e){}}
  if(window.perMerge){try{const r=window.perMerge(j&&j.per);if(r.changed)changed=true;if(r.remoteOld)remoteOld=true}catch(e){}}
  if(window.recMerge){try{const r=window.recMerge(j&&j.rec);if(r.changed)changed=true;if(r.remoteOld)remoteOld=true}catch(e){}}
  return{changed,remoteOld,shChanged}}
function refreshAll(shChanged){if(cfgChanged){cfgChanged=false;try{if(window.syncSettingsUI)window.syncSettingsUI();diaNotice(jstNow());renderPaid();renderOt()}catch(e){}}render();if(window.recRefresh)window.recRefresh();if(typeof renderOt==="function")renderOt();ktChip();
  if(shChanged){try{if(typeof renderShiftStatus==="function")renderShiftStatus();if(typeof applyShiftForDate==="function")applyShiftForDate(true);if(typeof renderCheer==="function")renderCheer(true);if(typeof renderPaid==="function")renderPaid()}catch(e){}}}
async function sync(manual){if(!KT.url||syncing)return;syncing=true;
  try{let j=null;try{const r=await fetch(KT.url,{cache:"no-store"});j=await r.json()}catch(e){}
    // シートが読めなかったときは送らない（ほかの端末の新しい記録を古い記録で上書きしないため。2026-11-22）
    if(!j||typeof j!=="object"||Array.isArray(j))throw new Error("read");
    const m=mergeRemote(j);store();if(m.changed)refreshAll(m.shChanged);
    if(m.remoteOld||KT.dirty||manual){const r=await fetch(KT.url,{method:"POST",body:JSON.stringify(payload())});const t=await r.text();if(!/ok/.test(t))throw 0}
    KT.lastSync=new Date().toISOString();KT.dirty=false;store();syncNote(manual?(m.changed?"✅ シートとそろえたよ（新しい記録を取りこんだよ）":"✅ シートとそろえたよ"):"");if(manual)yuAlert(m.changed?"🧸 シートとそろえたよ！新しい記録も取りこんだよ":"🧸 シートとそろえたよ！")}
  catch(e){syncNote("⚠️ シートとつながらなかったよ。電波のいいところでもう一度ためしてね",true)}
  finally{syncing=false}}
function syncNote(msg,ng){const el=$("ktGNote");if(!el)return;let t=msg||"";
  if(!t){if(!KT.url)t="まだつないでないよ";else if(KT.dirty)t="⏳ まだシートに送ってない変更があるよ";
    else if(KT.lastSync){const d=new Date(KT.lastSync);t=`☁️ 最後にそろえた：${d.getMonth()+1}/${d.getDate()} ${d.getHours()}:${P(d.getMinutes())}`}}
  el.innerHTML=`<span class="${ng?"ktNg":"ktOk"}">${t}</span>`}
const okUrl=u=>/^https:\/\/script\.google\.com\/macros\/s\/.+\/exec$/.test(u);
$("ktUrlCopy").onclick=async()=>{const u=KT.url;if(!u)return;let ok=false; // カギはかけたまま、URLだけコピー（2026-11-21）
  try{await navigator.clipboard.writeText(u);ok=true}catch(e){try{const t=document.createElement("textarea");t.value=u;t.setAttribute("readonly","");t.style.cssText="position:fixed;opacity:0";document.body.appendChild(t);t.select();t.setSelectionRange(0,u.length);ok=document.execCommand("copy");t.remove()}catch(e2){}}
  syncNote(ok?"📋 URLをコピーしたよ。メモやパスワードアプリに貼って保存してね（人には見せないでね）":"⚠️ コピーできなかったよ",!ok)};
$("ktUrlUnlock").onclick=async()=>{if(!await yuAsk("スプレッドシートのつなぎ先を変える？\n（ちがうURLにすると、記録が別のシートに行っちゃうよ）","変える",true))return;urlUnlocked=true;const ui=$("ktUrl");ui.readOnly=false;ui.classList.remove("ktLocked");ui.value=KT.url||"";$("ktUrlUnlock").style.display="none";ui.focus();gBtnLbl()};
$("ktGSave").onclick=()=>{const u=KT.url&&!urlUnlocked?KT.url:$("ktUrl").value.trim();
  if(!okUrl(u)){syncNote("⚠️ URLの形がちがうみたい（https://script.google.com/macros/s/…/exec）",true);return}
  if(KT.url!==u)joining=true;KT.url=u;urlUnlocked=false;store();syncNote("シートとそろえてるよ…");sync(true);if(typeof render==="function")render()};
// ボタンは1つ。URLが変わったときだけ「つなぐ」表示（2026-11-16）
const gBtnLbl=()=>{const u=KT.url&&!urlUnlocked?KT.url:$("ktUrl").value.trim();$("ktGSave").textContent=(!KT.url||u!==KT.url)?"🔗 このURLにつなぐ":"🔄 今すぐそろえる"};
$("ktUrl").addEventListener("input",gBtnLbl);setTimeout(gBtnLbl,0);
$("ktGSave").addEventListener("click",()=>setTimeout(gBtnLbl,0));
$("ktWho").onchange=ev=>{KT.who=ev.target.value.trim().slice(0,20);store();render()};
window.addEventListener("online",()=>sync());
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")sync()});
setInterval(()=>{if(document.visibilityState==="visible")sync()},180000);
if(KT.url)setTimeout(()=>sync(),2500);

// シフトの読み込み・削除・復元のあとに表示を更新
["csvFile","csvClear","csvRestore"].forEach(id=>{const el=$(id);if(el)el.addEventListener(id==="csvFile"?"change":"click",()=>setTimeout(render,600))});
render();ktChip();
})();
