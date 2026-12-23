/**
 * ファーちゃんの競馬予想：発走前のオッズの動きを自動で記録（検証用・中央だけ）
 * ※「Claude競馬予想データ」の Apps Script に「新しいファイル」として足す。今ある keiba-sync.gs は触らない
 *
 * つかいかた（最初の1回だけ。実行するのは1回）：
 *  1. Apps Script で「＋」→「スクリプト」→ このファイルをまるごと貼って保存
 *  2. 上の関数えらびが startOddsMove なのを見て「実行」→ 許可の画面が出たら許可
 *     読めるかの試しも一緒にやる。実行ログの最後が「はじめたよ」なら終わり、「はじめてないよ」なら何も変わっていない
 *  やめる時は stopOddsMove を実行（取ったデータは残る）
 *  ウェブアプリの「デプロイ」はやり直さなくてよい
 *
 * うごき：毎朝8時台と9時台に、その日の中央競馬があるか見る → あれば1分ごとの見張りを始める
 *   → 発走30・10・5・2分前に全馬の単勝・複勝を1行で保存 → 最終レースが終わったら見張りを消す
 * 約束：ログイン・課金なし。アクセス制限（400/403/429/503）が出たらその場で止めて、24時間は動かない
 *   抜けた回は後から埋めない。取ったデータは分析だけに使い、公開しない
 */
const OM = {
  MINS: [30, 10, 5, 2],
  LATE: { 30: 300, 10: 120, 5: 75, 2: 60 },   // 予定より何秒おくれまで取るか（こえたら抜けにする）
  EARLY: 20,                                  // 予定より何秒早くてもよいか
  SHEET: 'オッズの動き', REPORT: 'オッズの動きの日報',
  HEAD: ['日付', 'race_id', '場', 'R', '発走予定', '何分前（予定）', '取った時刻', '発走まで（秒）', '頭数', 'オッズの時刻', '状態', 'データ {馬番:[単勝,複勝下限,複勝上限]}'],
  RHEAD: ['日付', 'レース数', '予定した回数', '取れた', '抜けた', '発走時刻が不明のレース', 'メモ', '更新'],
  JO: { '01': '札幌', '02': '函館', '03': '福島', '04': '新潟', '05': '東京', '06': '中山', '07': '中京', '08': '京都', '09': '阪神', '10': '小倉' },
  STOP: [400, 403, 429, 503],
  REFRESH: 40 * 60 * 1000                     // 発走時刻の変更を見に行く間隔
};

function startOddsMove() {
  let ok = false;
  try { ok = testOddsMove(); } catch (e) { Logger.log('読めなかった：' + String(e && e.message || e).slice(0, 80)); }
  if (!ok) { Logger.log('はじめてないよ（何も変えてない）。この画面をClaudeに見せてね'); return; }
  stopOddsMove();
  [8, 9].forEach(h => ScriptApp.newTrigger('omMorning').timeBased().atHour(h).everyDays(1).inTimezone('Asia/Tokyo').create());
  omSheet_(OM.SHEET, OM.HEAD); omSheet_(OM.REPORT, OM.RHEAD);
  omMorning();
  Logger.log('はじめたよ。開催日だけ自動で記録するよ');
}

function omProps_() { return PropertiesService.getScriptProperties(); }
function omFmt_(ms, f) { return Utilities.formatDate(new Date(ms), 'Asia/Tokyo', f); }
function omNow_() { return Date.now(); }

function stopOddsMove() {
  omKill_('omMorning'); omKill_('omTick');
  omProps_().deleteProperty('OM_DAY');
  Logger.log('自動の記録を止めたよ（取ったデータは残ってるよ）');
}

function omKill_(name) {
  ScriptApp.getProjectTriggers().forEach(t => { if (t.getHandlerFunction() === name) ScriptApp.deleteTrigger(t); });
}

function omSheet_(name, head) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) sh = ss.insertSheet(name);
  if (sh.getLastRow() === 0) sh.getRange(1, 1, 1, head.length).setValues([head]);
  return sh;
}

function omAdd_(sh, row) {
  const n = sh.getLastRow() + 1;
  if (n > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 500);
  sh.getRange(n, 1, 1, row.length).setValues([row]);
}

function omBlocked_() {
  const b = +omProps_().getProperty('OM_BLOCK') || 0;
  return b && omNow_() - b < 24 * 3600 * 1000;
}

// 1回読む。{code, text}。制限のサインなら例外で止める
function omGet_(url, ref) {
  const res = UrlFetchApp.fetch(url, {
    muteHttpExceptions: true, followRedirects: true,
    headers: {
      'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
      'Referer': ref
    }
  });
  const code = res.getResponseCode();
  if (OM.STOP.indexOf(code) >= 0) { const e = new Error('blocked ' + code); e.blocked = code; throw e; }
  return { code: code, text: res.getContentText('UTF-8') };
}

// その日の中央のレースと発走時刻。{list:[{id,post}], unknown:[id]}
function omParseList_(html, day) {
  const list = [], unknown = [], seen = {};
  String(html || '').split(/<li[^>]*RaceList_DataItem/).slice(1).forEach(b => {
    const m = b.match(/race_id=(\d{12})/);
    if (!m || !OM.JO[m[1].slice(4, 6)] || seen[m[1]]) return;
    seen[m[1]] = 1;
    const t = b.replace(/<[^>]+>/g, ' ').match(/(\d{1,2}):(\d{2})/);
    if (!t) { unknown.push(m[1]); return; }
    list.push({ id: m[1], post: Date.parse(day + 'T' + ('0' + t[1]).slice(-2) + ':' + t[2] + ':00+09:00') });
  });
  list.sort((a, b) => a.post - b.post || (a.id < b.id ? -1 : 1));
  return { list: list, unknown: unknown };
}

function omLoadList_(day) {
  const r = omGet_('https://race.netkeiba.com/top/race_list_sub.html?kaisai_date=' + day.replace(/-/g, ''), 'https://race.netkeiba.com/top/');
  return r.code === 200 ? omParseList_(r.text, day) : null;
}

// 全馬の単勝・複勝。{n, data, at, status} か {error}
function omParseOdds_(text) {
  let j = null;
  try { j = JSON.parse(text); } catch (e) { return { error: 'JSONではない' }; }
  const d = j && j.data, O = d && d.odds;
  if (j && j.status === 'yoso') return { error: '発売前の予想オッズ' };
  if (!O || !O['1']) return { error: 'オッズなし（' + (j && (j.reason || j.status) || '') + '）' };
  const num = v => { const x = parseFloat(String(v == null ? '' : v).replace(/,/g, '')); return x > 0 ? x : null; };
  const f = O['2'] || {}, data = {};
  Object.keys(O['1']).forEach(k => {
    const t = num(O['1'][k] && O['1'][k][0]); if (!t) return;
    const p = f[k] || []; data[+k] = [t, num(p[0]), num(p[1])];
  });
  const ks = Object.keys(data);
  return ks.length ? { n: ks.length, data: data, at: d.official_datetime || '', status: j.status || '', fuku: ks.some(k => data[k][1]) } : { error: '中身が空' };
}

function omOdds_(id) {
  const q = 'pid=api_get_jra_odds&race_id=' + id + '&type=1&compress=0';
  const L = [
    ['https://race.sp.netkeiba.com/?' + q + '&action=init', 'https://race.sp.netkeiba.com/race/shutuba.html?race_id=' + id],
    ['https://race.netkeiba.com/api/api_get_jra_odds.html?' + q + '&input=UTF-8&output=json&action=update&sort=odds', 'https://race.netkeiba.com/race/shutuba.html?race_id=' + id]
  ];
  let best = null, err = '';
  for (let i = 0; i < L.length; i++) {
    const r = omGet_(L[i][0], L[i][1]);
    const o = r.code === 200 ? omParseOdds_(r.text) : { error: 'HTTP ' + r.code };
    if (!o.error) { if (o.fuku) return o; best = best || o; } else err = o.error;
  }
  return best || { error: err };
}

function omSave_(s) { omProps_().setProperty('OM_DAY', JSON.stringify(s)); }
function omRead_() { try { return JSON.parse(omProps_().getProperty('OM_DAY') || 'null'); } catch (e) { return null; } }

// 毎朝：その日の予定をつくる（2回目は発走時刻の取り直しだけ）
function omMorning() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return;
  try {
    const day = omFmt_(omNow_(), 'yyyy-MM-dd');
    let s = omRead_();
    if (s && s.day !== day) { omFinish_(s, '前の日の残りを閉じた'); s = null; }
    if (omBlocked_()) return;
    let r = null;
    try { r = omLoadList_(day); } catch (e) { if (e.blocked) omBlock_(s || { day: day, races: [], unknown: [], got: {}, miss: {} }, e.blocked); return; }
    if (!r || (!r.list.length && !r.unknown.length)) return;          // 開催なし
    s = omMerge_(s || { day: day, races: [], unknown: [], got: {}, miss: {} }, r);
    if (s.done) return;
    omSave_(s);
    omKill_('omTick');
    ScriptApp.newTrigger('omTick').timeBased().everyMinutes(1).create();
    if (!s.said) {                                                    // 朝に1行。開催日の9時すぎにこの行が無ければ動いていない
      omAdd_(omSheet_(OM.REPORT, OM.RHEAD), [day, s.races.length, s.races.length * OM.MINS.length, '', '', s.unknown.length, '見張りをはじめた', omFmt_(omNow_(), 'yyyy-MM-dd HH:mm')]);
      s.said = 1; omSave_(s);
    }
  } finally { lock.releaseLock(); }
}

function omMerge_(s, r) {
  const old = {}; (s.races || []).forEach(x => old[x[0]] = x[1]);
  r.list.forEach(x => old[x.id] = x.post);
  s.races = Object.keys(old).map(k => [k, old[k]]).sort((a, b) => a[1] - b[1]);
  s.unknown = r.unknown.filter(id => !old[id]);
  s.ref = omNow_();
  return s;
}

// 1分ごと：いま取る番のものだけ取る
function omTick() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return;
  try {
    const s = omRead_();
    if (!s || s.done) { omKill_('omTick'); return; }
    if (s.day !== omFmt_(omNow_(), 'yyyy-MM-dd')) { omFinish_(s, '日付が変わったので閉じた'); return; }
    let changed = false;
    try {
      // 取る番がない時だけ、発走時刻の変更を見に行く
      if (!omDue_(s, omNow_()).length && omNow_() - (s.ref || 0) > OM.REFRESH) {
        const r = omLoadList_(s.day);
        if (r && (r.list.length || r.unknown.length)) omMerge_(s, r); else s.ref = omNow_();
        changed = true;
      }
      const due = omDue_(s, omNow_());
      for (let i = 0; i < due.length; i++) {
        const x = due[i];
        if (i) Utilities.sleep(1000);
        if (omNow_() > x.at + OM.LATE[x.m] * 1000) continue;           // 待っている間に時間切れ → 下で抜けに数える
        const o = omOdds_(x.id), t = omNow_();
        if (o.error) { s.err = (s.err || 0) + 1; s.last = o.error; changed = true; continue; }   // 時間内なら次の1分でもう一度
        if (t >= x.post || o.status === 'result') { s.miss[x.k] = 1; changed = true; continue; }   // 発走後の値は使わない
        omAdd_(omSheet_(OM.SHEET, OM.HEAD), [s.day, "'" + x.id, OM.JO[x.id.slice(4, 6)], +x.id.slice(10), omFmt_(x.post, 'HH:mm'), x.m,
          omFmt_(t, 'HH:mm:ss'), Math.round((x.post - t) / 1000), o.n, o.at ? "'" + o.at : '', o.status + (o.fuku ? '' : '・複勝なし'), JSON.stringify(o.data)]);
        s.got[x.k] = 1; changed = true;
        omSave_(s);                                                   // 途中で落ちても二重に取らない
      }
    } catch (e) {
      if (e.blocked) { omBlock_(s, e.blocked); return; }
      s.err = (s.err || 0) + 1; s.last = String(e && e.message || e).slice(0, 80); changed = true;
    }
    // 時間切れを抜けに数える
    const now = omNow_();
    s.races.forEach(r => OM.MINS.forEach(m => {
      const k = r[0] + '-' + m;
      if (!s.got[k] && !s.miss[k] && now > r[1] - m * 60000 + OM.LATE[m] * 1000) { s.miss[k] = 1; changed = true; }
    }));
    const last = s.races.length ? s.races[s.races.length - 1][1] : 0;
    if (now > last + 5 * 60000 && !(s.unknown.length && +omFmt_(now, 'H') < 17)) { omFinish_(s, ''); return; }
    if (changed) omSave_(s);
  } finally { lock.releaseLock(); }
}

function omDue_(s, now) {
  const out = [];
  s.races.forEach(r => OM.MINS.forEach(m => {
    const at = r[1] - m * 60000, k = r[0] + '-' + m;
    if (!s.got[k] && !s.miss[k] && now >= at - OM.EARLY * 1000 && now <= at + OM.LATE[m] * 1000 && now < r[1]) out.push({ id: r[0], post: r[1], m: m, k: k, at: at });
  }));
  return out.sort((a, b) => a.m - b.m || a.at - b.at);                 // 締切に近いものから先に
}

// 日報は件数だけ（中身の成績は出さない。決めた数に届くまで結果は見ない約束）
function omFinish_(s, memo) {
  omKill_('omTick');
  if (!s || s.done) return;
  const plan = s.races.length * OM.MINS.length, got = Object.keys(s.got).length;
  const note = [memo, s.err ? '読めなかった回数' + s.err + '（' + (s.last || '') + '）' : ''].filter(Boolean).join('・');
  omAdd_(omSheet_(OM.REPORT, OM.RHEAD), [s.day, s.races.length, plan, got, plan - got, s.unknown.length, note, omFmt_(omNow_(), 'yyyy-MM-dd HH:mm')]);
  omSave_({ day: s.day, done: 1, races: [], unknown: [], got: {}, miss: {} });
}

function omBlock_(s, code) {
  omProps_().setProperty('OM_BLOCK', String(omNow_()));
  omFinish_(s, 'アクセス制限（' + code + '）で止めた。24時間は動かない');
}

// 試し：今日か次の土日の一覧と、1レースのオッズが読めるか。シートは変えない
function testOddsMove() {
  let t = omNow_(), r = null, day = '';
  for (let i = 0; i < 8; i++) {
    day = omFmt_(t + i * 86400000, 'yyyy-MM-dd');
    r = omLoadList_(day);
    if (r && (r.list.length || r.unknown.length)) break;
    Utilities.sleep(1000);
  }
  if (!r || !(r.list.length || r.unknown.length)) { Logger.log('8日以内の中央のレースが見つからなかったよ'); return false; }
  Logger.log(day + '：発走時刻が分かるレース ' + r.list.length + '、まだ分からないレース ' + r.unknown.length);
  const id = r.list.length ? r.list[0].id : r.unknown[0], o = omOdds_(id);
  Logger.log(o.error ? 'オッズ：まだ読めない（' + o.error + '）。発売前ならこれで普通だよ' : 'OK：' + id + ' は' + o.n + '頭、複勝' + (o.fuku ? 'も読めた' : 'は読めなかった'));
  return true;   // 一覧が読めれば始めてよい（発売前はオッズが無いのが普通）
}
