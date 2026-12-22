/**
 * ファーちゃんの競艇予想 ⇔ 競艇用スプレッドシート「Claude競艇予想データ」
 * ※競馬の keiba-sync とは別物。競馬のシート・ゆめいろ手帳のシートには付けない。
 *
 * つかいかた（1回だけ）：
 *  1. スプレッドシート「Claude競艇予想データ」を開いて「拡張機能」→「Apps Script」にこのファイルをまるごと貼って保存
 *  2. 「プロジェクトの設定」→「スクリプト プロパティ」に KEY = （好きなあいことば）を追加
 *  3. 「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」／実行するユーザー「自分」／アクセス「全員」
 *  4. 出てきたURL（…/exec）とあいことばを、アプリの設定に貼る（端末ごとに1回）
 *  コードを直したら「デプロイを管理」→ 編集 →「新バージョン」（URLはそのまま）
 *
 * アプリからの呼び方（POST JSON, key 必須）：
 *  tool: venues {hd}            … その日の開催場（info に 状態・グレード・ナイター等・大会名・何日目）
 *  tool: raceindex {jcd, hd}    … その場の1〜12Rの締切予定時刻と状態
 *  tool: race {jcd, rno, hd}    … 出走表＋直前情報＋オッズ（単勝・2連単・2連複・3連単）。取った時刻つきでシート「オッズ記録」に残す
 *  tool: result {jcd, rno, hd}  … 着順と払戻
 *  tool: get_values / update_values {range, values} … アプリの記録・設定の保存（使えるシートは OK_SHEETS だけ）
 * 2026-12-22 Claude 作成
 */
const OK_SHEETS = ['アプリの記録', 'アプリの設定', 'オッズ記録', 'モデル'];
const BR = 'https://www.boatrace.jp/owpc/pc/race/';

function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function range_(a1) {
  const m = String(a1 || '').match(/^(.+)!([A-Z]+\d+(?::[A-Z]+\d+)?)$/);
  if (!m || OK_SHEETS.indexOf(m[1]) < 0) throw new Error('bad_range');
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(m[1]) || ss.insertSheet(m[1]);
  return sh.getRange(m[2]);
}

const UA_ = { 'User-Agent': 'Mozilla/5.0 (fa-chan kyotei app; personal use)' };
function url_(page, q) { return BR + page + '?' + Object.keys(q).map(k => k + '=' + encodeURIComponent(q[k])).join('&'); }
function get_(page, q) {
  const res = UrlFetchApp.fetch(url_(page, q), { muteHttpExceptions: true, followRedirects: true, headers: UA_ });
  if (res.getResponseCode() !== 200) throw new Error('http_' + res.getResponseCode() + '_' + page);
  return res.getContentText('UTF-8');
}
// 何ページかをいっぺんに（並列で）取る。失敗したページは null
function getAll_(pages, q) {
  const rs = UrlFetchApp.fetchAll(pages.map(pg => ({ url: url_(pg, q), muteHttpExceptions: true, followRedirects: true, headers: UA_ })));
  const o = {}; pages.forEach((pg, i) => { o[pg] = rs[i].getResponseCode() === 200 ? rs[i].getContentText('UTF-8') : null; }); return o;
}

// ---------- 解析（HTML文字列 → データ。Nodeでも試せるように、ここはGASの機能を使わない） ----------
function txt_(s) { return String(s || '').replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&yen;/g, '').replace(/&amp;/g, '&').replace(/[ \t\u3000]+/g, ' ').replace(/\n\s*/g, '\n').trim(); }
function cells_(tr) { return (tr.match(/<t[dh][^>]*>[\s\S]*?<\/t[dh]>/g) || []); }
function zh_(s) { return String(s).replace(/[０-９．－]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)); }
function n_(s) { const v = parseFloat(zh_(s).replace(/[^\d.\-]/g, '')); return isNaN(v) ? null : v; }
function tbodies_(html) { return html.match(/<tbody[^>]*>[\s\S]*?<\/tbody>/g) || []; }

function parseVenues_(html) {
  const seen = {}, out = [];
  const re = /raceindex\?jcd=(\d\d)&(?:amp;)?hd=(\d{8})/g; let m;
  while ((m = re.exec(html))) { if (!seen[m[1]]) { seen[m[1]] = 1; out.push(m[1]); } }
  return out;
}

// 本日のレース一覧から、場ごとの状態（「9R以降 発売中」など）・グレード・ナイター等・大会名・何日目
const GRADE_ = { SG: 'SG', G1: 'G1', G2: 'G2', G3: 'G3', ippan: '一般' };
const TIMEZ_ = { nighter: 'ナイター', morning: 'モーニング', midnight: 'ミッドナイト', summer: 'サマー' };
function parseVenueInfo_(html) {
  const out = [], seen = {};
  tbodies_(html).forEach(tb => {
    const m = tb.match(/raceindex\?jcd=(\d\d)&(?:amp;)?hd=(\d{8})/); if (!m || seen[m[1]]) return; seen[m[1]] = 1;
    const c = cells_(tb); const o = { jcd: m[1], status: '', grade: '', time: '', title: '', period: '', day: '' };
    if (c[1]) o.status = zh_(txt_(c[1])).replace(/\s+/g, ' ').replace(/Ｒ/g, 'R').trim();
    c.forEach(td => {
      const cls = (td.match(/class="([^"]*)"/) || [0, ''])[1];
      const g = cls.match(/is-(SG|G1|G2|G3|ippan)/); if (g && !o.grade) o.grade = GRADE_[g[1]];
      const z = cls.match(/is-(nighter|morning|midnight|summer)/); if (z && !o.time) o.time = TIMEZ_[z[1]];
      if (/is-alignL/.test(cls) && /is-fBold/.test(cls) && !o.title) o.title = txt_(td).replace(/\s+/g, ' ');
      const t = zh_(txt_(td)).replace(/\s+/g, ' ');
      const d = t.match(/(\d{1,2}\/\d{1,2}-\d{1,2}\/\d{1,2})\s*(初日|最終日|\d+日目)?/); if (d && !o.period) { o.period = d[1]; o.day = d[2] || ''; }
    });
    out.push(o);
  });
  return out;
}
// 場のレース一覧から、1〜12Rの締切予定時刻と状態（発売終了／発売中／発売前）
function parseRaceIndex_(html) {
  const out = [];
  tbodies_(html).forEach(tb => {
    const c = cells_(tb); if (c.length < 3) return;
    const r = zh_(txt_(c[0])).match(/^(\d{1,2})R/); const t = txt_(c[1]).match(/^(\d{1,2}:\d{2})$/);
    if (!r || !t) return;
    const s = txt_(c[2]);
    out.push({ rno: +r[1], close: t[1], st: /発売終了/.test(s) ? 'done' : /投票|発売中/.test(s) ? 'open' : /中止/.test(s) ? 'cancel' : 'before' });
  });
  return out;
}

function parseRacelist_(html) {
  const r = { title: '', race: '', dist: null, closes: [], boats: [] };
  let m = html.match(/heading2_titleName">([\s\S]*?)<\/h2>/); if (m) r.title = txt_(m[1]);
  m = html.match(/title16_titleDetail__add2020">([\s\S]*?)<\/h3>/);
  if (m) { const t = txt_(m[1]); const d = t.match(/(\d{3,4})m/); r.dist = d ? +d[1] : null; r.race = t.replace(/\s*\d{3,4}m.*$/, '').trim(); }
  m = html.match(/締切予定時刻<\/td>([\s\S]*?)<\/tr>/);
  if (m) r.closes = cells_(m[1]).map(c => txt_(c));
  tbodies_(html).forEach(tb => {
    if (tb.indexOf('racersearch/profile?toban=') < 0 || tb.indexOf('is-lineH2') < 0) return;
    const tr = (tb.match(/<tr[^>]*>[\s\S]*?<\/tr>/) || [''])[0];
    const c = cells_(tr);
    const waku = n_(txt_(c[0]));
    const toban = +(tb.match(/toban=(\d{4})/) || [0, 0])[1];
    const info = txt_(c[2]);
    const cls = (info.match(/([AB][12])/) || ['', ''])[1];
    const name = txt_((c[2].match(/is-fs18[^>]*>([\s\S]*?)<\/div>/) || ['', ''])[1]).replace(/\s/g, '');
    const area = (info.match(/\n([^\n\/]+)\/([^\n]+)\n[^\n]*歳/) || ['', '', '']);
    const aw = info.match(/(\d+)歳\/([\d.]+)kg/) || [];
    const fl = txt_(c[3]).split('\n'), nat = txt_(c[4]).split('\n'), loc = txt_(c[5]).split('\n'), mot = txt_(c[6]).split('\n'), bt = txt_(c[7]).split('\n');
    r.boats.push({ waku, toban, cls, name, branch: (area[1] || '').trim(), age: aw[1] ? +aw[1] : null, weight: aw[2] ? +aw[2] : null,
      F: n_(fl[0]), L: n_(fl[1]), avgST: n_(fl[2]), natWin: n_(nat[0]), nat2: n_(nat[1]), nat3: n_(nat[2]), locWin: n_(loc[0]), loc2: n_(loc[1]), loc3: n_(loc[2]),
      motor: n_(mot[0]), mot2: n_(mot[1]), mot3: n_(mot[2]), boat: n_(bt[0]), boat2: n_(bt[1]), boat3: n_(bt[2]) });
  });
  return r;
}

function parseBefore_(html) {
  const r = { boats: {}, stex: [], weather: {} };
  tbodies_(html).forEach(tb => {
    if (tb.indexOf('racersearch/profile?toban=') < 0) return;
    const tr = (tb.match(/<tr[^>]*>[\s\S]*?<\/tr>/) || [''])[0];
    const c = cells_(tr);
    const waku = n_(txt_(c[0]));
    const parts = (c[7] || '').match(/<li[^>]*>[\s\S]*?<\/li>/g) || [];
    const rows = tb.match(/<tr[^>]*>[\s\S]*?<\/tr>/g) || [];
    const adj = rows[2] ? n_(txt_(cells_(rows[2])[0])) : null;
    r.boats[waku] = { weight: n_(txt_(c[3])), tenji: n_(txt_(c[4])), tilt: n_(txt_(c[5])), propeller: txt_(c[6]), parts: parts.map(p => txt_(p)).filter(Boolean), adjust: adj };
  });
  const st = html.indexOf('スタート展示');
  if (st >= 0) {
    const seg = html.slice(st, st + 6000);
    const re = /table1_boatImage1Number is-type(\d)">(\d)<\/span>[\s\S]*?table1_boatImage1Time[^>]*>([^<]*)</g; let m, course = 0;
    while ((m = re.exec(seg)) && course < 6) { course++; r.stex.push({ course, waku: +m[2], st: m[3].trim() }); }
  }
  const w = html.match(/weather1_body">([\s\S]*?)weather1_corner/);
  if (w) {
    const b = w[1];
    const val = cls => { const m = b.match(new RegExp(cls + '[\\s\\S]*?weather1_bodyUnitLabel(?:Title|Data)">([^<]*)<\\/span>(?:\\s*<span class="weather1_bodyUnitLabelData">([^<]*)<\\/span>)?')); return m ? (m[2] || m[1]) : ''; };
    const wd = b.match(/is-wind(\d+)"/);
    r.weather = { weather: val('is-weather'), wind: n_(val('is-wind"')), windDir: wd ? +wd[1] : null, wave: n_(val('is-wave')), temp: n_(val('is-direction')), water: n_(val('is-waterTemperature')) };
    const t = html.match(/weather1_title">[^<]*?(\d{1,2}:\d\d)/); if (t) r.weather.at = t[1];
  }
  return r;
}

function parseTan_(html) {
  const o = {};
  const i = html.indexOf('単勝オッズ'); if (i < 0) return o;
  const seg = html.slice(i, html.indexOf('複勝オッズ', i) > 0 ? html.indexOf('複勝オッズ', i) : i + 8000);
  tbodies_(seg).forEach(tb => { const c = cells_(tb); if (c.length >= 3) { const w = n_(txt_(c[0])), v = n_(txt_(c[2])); if (w) o[w] = v; } });
  return o;
}

// 2連単・3連単の表：1着艇ごとに列が並ぶ。tr を左から読み、列ごとに「今の2着艇」を覚えておく
function parseGrid_(html, title, kind) {
  const o = {};
  const i = html.indexOf(title); if (i < 0) return o;
  const tb = (html.slice(i).match(/<tbody[^>]*>[\s\S]*?<\/tbody>/) || [''])[0];
  const trs = tb.match(/<tr[^>]*>[\s\S]*?<\/tr>/g) || [];
  const second = [0, 0, 0, 0, 0, 0];
  trs.forEach(tr => {
    const cs = cells_(tr); let col = 0, pend = [];
    cs.forEach(c => {
      if (/oddsPoint/.test(c)) {
        const first = col + 1, v = n_(txt_(c));
        if (kind === 3) { const third = pend[pend.length - 1]; if (pend.length === 2) second[col] = pend[0]; o[first + '-' + second[col] + '-' + third] = v; }
        else { o[first + '-' + pend[pend.length - 1]] = v; }
        col++; pend = [];
      } else pend.push(n_(txt_(c)));
    });
  });
  return o;
}

function parseResult_(html) {
  const r = { order: [], pay: {} };
  tbodies_(html).forEach(tb => {
    const c = cells_(tb);
    if (c.length >= 3 && /is-boatColor\d/.test(c[1] || '') && /is-fs12">\d{4}</.test(c[2] || '')) {
      r.order.push({ chaku: zh_(txt_(c[0])), waku: n_(txt_(c[1])), toban: n_((c[2].match(/is-fs12">(\d{4})/) || [0, 0])[1]) });
    }
  });
  const k = html.indexOf('勝式');
  if (k >= 0) {
    const seg = html.slice(k, k + 12000);
    let cur = '';
    (seg.match(/<tr[^>]*>[\s\S]*?<\/tr>/g) || []).forEach(tr => {
      const c = cells_(tr); if (!c.length) return;
      let j = 0;
      if (/rowspan/.test(c[0]) || /(連単|連複|単勝|複勝|拡連複)/.test(txt_(c[0]))) { cur = txt_(c[0]); j = 1; }
      const combo = (c[j] || '').match(/numberSet1_number[^>]*>(\d)/g);
      if (!combo) {
        const t = txt_(c[j] || '');
        if (/不成立/.test(t) && cur) (r.void = r.void || []).push(cur);
        if (/特払/.test(t) && cur) (r.special = r.special || {})[cur] = n_(txt_(c[j + 1]));
        return;
      }
      const key = combo.map(x => x.slice(-1)).join('-');
      const pay = n_(txt_(c[j + 1])), pop = n_(txt_(c[j + 2]));
      (r.pay[cur] = r.pay[cur] || []).push([key, pay, pop]);
    });
  }
  // 返還（欠場・フライングなどで返す艇）
  const hi = html.indexOf('<th>返還</th>');
  if (hi >= 0) { const seg = html.slice(hi, html.indexOf('</table>', hi)); const hm = seg.match(/numberSet1_number[^>]*>(\d)</g); if (hm) r.henkan = hm.map(x => +x.slice(-2, -1)); }
  // スタート情報（本番の進入とST）と決まり手
  const si = html.indexOf('スタート情報');
  if (si >= 0) {
    const seg = html.slice(si, si + 8000);
    const re = /table1_boatImage1Number is-type(\d)">(\d)<\/span>[\s\S]*?table1_boatImage1TimeInner[^>]*>([^<]*)</g; let m, course = 0;
    r.start = [];
    while ((m = re.exec(seg)) && course < 6) { course++; const t = m[3].replace(/\s+/g, ' ').trim().split(' '); r.start.push({ course, waku: +m[2], st: t[0] || '' }); }
  }
  const km = html.match(/<th>決まり手<\/th>[\s\S]*?<td[^>]*>([^<]*)<\/td>/);
  if (km) r.kimarite = km[1].trim();
  return r;
}

// ---------- アプリからの呼び出し ----------
const PAGE_NAME_ = { beforeinfo: '直前情報', oddstf: '単勝オッズ', odds2tf: '2連単・2連複オッズ', odds3t: '3連単オッズ' };
function race_(q) {
  const t0 = Date.now();
  const p = { rno: +q.rno, jcd: String(q.jcd), hd: String(q.hd) };
  if (!/^\d\d$/.test(p.jcd) || !/^\d{8}$/.test(p.hd) || !(p.rno >= 1 && p.rno <= 12)) return { error: 'bad_args' };
  const H = getAll_(['racelist', 'beforeinfo', 'oddstf', 'odds2tf', 'odds3t'], p);
  if (H.racelist == null) return { error: 'fetch_failed', failed: ['出走表'] };
  const rl = parseRacelist_(H.racelist);
  if (!rl.boats.length) return { error: 'no_race' };
  if (rl.boats.length !== 6) return { error: 'fetch_failed', failed: ['出走表（' + rl.boats.length + '艇しか読めない）'] };
  // failed = 取りに行けなかった／読めなかったページ（「まだ発売前で空」とは別）
  const failed = [];
  const take = (pg, f, empty) => { if (H[pg] == null) { failed.push(PAGE_NAME_[pg]); return empty; } try { return f(H[pg]); } catch (e) { failed.push(PAGE_NAME_[pg]); return empty; } };
  const bf = take('beforeinfo', parseBefore_, { boats: {}, stex: [], weather: {} });
  const tan = take('oddstf', parseTan_, {});
  const two = take('odds2tf', h => ({ nt: parseGrid_(h, '2連単オッズ', 2), nf: parseNf_(h) }), { nt: {}, nf: {} });
  const st = take('odds3t', h => parseGrid_(h, '3連単オッズ', 3), {});
  const nt = two.nt, nf = two.nf;
  // 件数で確かめる。0件は「発売前」、出る艇が4〜6艇のときの件数ならOK、それ以外は読めていないので failed
  const OKN = { tan: [4, 5, 6], nt: [12, 20, 30], nf: [6, 10, 15], st: [24, 60, 120] };
  const NAME = { tan: '単勝オッズ', nt: '2連単・2連複オッズ', nf: '2連単・2連複オッズ', st: '3連単オッズ' };
  const books = { tan, nt, nf, st }, odds = { tan: {}, nt: {}, nf: {}, st: {} }, oddsState = {};
  Object.keys(OKN).forEach(k => {
    const n = Object.keys(books[k]).length;
    if (failed.indexOf(NAME[k]) >= 0) oddsState[k] = 'failed';
    else if (n === 0) oddsState[k] = 'none';
    else if (OKN[k].indexOf(n) >= 0) { oddsState[k] = 'ok'; odds[k] = books[k]; }
    else { oddsState[k] = 'failed'; if (failed.indexOf(NAME[k]) < 0) failed.push(NAME[k]); }
  });
  const at = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy-MM-dd HH:mm:ss');
  const close = rl.closes[p.rno - 1] || '';
  const tenji = Object.keys(bf.boats || {}).some(w => (bf.boats[w] || {}).tenji > 0);
  const res = { at, close, racelist: rl, before: bf, odds, oddsState, failed, tenji, ms: Date.now() - t0 };
  if (oddsState.st === 'ok') {
    try {
      const sh = range_('オッズ記録!A1').getSheet();
      if (sh.getLastRow() === 0) sh.appendRow(['取った時刻', '日付', '場', 'R', '締切', '締切まで(分)', '単勝', '2連単', '2連複', '3連単']);
      let mins = '';
      if (/^\d{1,2}:\d\d$/.test(close)) { const [hh, mm] = close.split(':').map(Number); const now = new Date(Utilities.formatDate(new Date(), 'Asia/Tokyo', "yyyy-MM-dd'T'HH:mm:ss") + 'Z'); const cl = new Date(Date.UTC(+p.hd.slice(0, 4), +p.hd.slice(4, 6) - 1, +p.hd.slice(6), hh, mm)); mins = Math.round((cl - now) / 60000); }
      sh.appendRow([at, p.hd, p.jcd, p.rno, close, mins, JSON.stringify(odds.tan), JSON.stringify(odds.nt), JSON.stringify(odds.nf), JSON.stringify(odds.st)]);
    } catch (e) { res.logError = String(e); }
  }
  res.ms = Date.now() - t0;
  return res;
}

function parseNf_(html) {
  const o = {};
  const i = html.indexOf('2連複オッズ'); if (i < 0) return o;
  const tb = (html.slice(i).match(/<tbody[^>]*>[\s\S]*?<\/tbody>/) || [''])[0];
  (tb.match(/<tr[^>]*>[\s\S]*?<\/tr>/g) || []).forEach(tr => {
    let col = 0, pend = null;
    cells_(tr).forEach(c => {
      if (/oddsPoint/.test(c)) { const v = n_(txt_(c)); if (pend && v != null) o[(col + 1) + '-' + pend] = v; col++; pend = null; }
      else { const v = n_(txt_(c)); if (v) pend = v; else if (/is-borderLeftNone|&nbsp;/.test(c) && !txt_(c)) { col++; pend = null; } }
    });
  });
  return o;
}

// あいことば：プロパティ名は KEY（key・Key などでも可）、前後の空白は無視
function key_() {
  const all = PropertiesService.getScriptProperties().getProperties();
  const name = Object.keys(all).find(k => k.trim().toUpperCase() === 'KEY');
  return name ? String(all[name]).trim() : '';
}

function doPost(e) {
  try {
    const q = JSON.parse(e.postData.contents || '{}');
    const sent = String(q.key || '').trim();
    let key = key_();
    // KEY がまだ無いときだけ、アプリから最初に届いたあいことば（4文字以上）を KEY として登録する（一度入ったら上書きしない）
    if (!key && sent.length >= 4) {
      const lock = LockService.getScriptLock(); lock.waitLock(10000);
      try { key = key_(); if (!key) { PropertiesService.getScriptProperties().setProperty('KEY', sent); key = sent; } }
      finally { lock.releaseLock(); }
    }
    if (!key || sent !== key) return out_({ error: 'bad_key' });
    if (q.tool === 'venues') { const h = get_('index', { hd: String(q.hd) }); return out_({ venues: parseVenues_(h), info: parseVenueInfo_(h) }); }
    if (q.tool === 'raceindex') return out_({ races: parseRaceIndex_(get_('raceindex', { jcd: String(q.jcd), hd: String(q.hd) })) });
    if (q.tool === 'race') return out_(race_(q));
    if (q.tool === 'result') return out_(parseResult_(get_('raceresult', { rno: +q.rno, jcd: String(q.jcd), hd: String(q.hd) })));
    if (q.tool === 'get_values') {
      const r = range_(q.range); SpreadsheetApp.flush();
      const v = r.getDisplayValues(); let n = v.length; while (n > 0 && v[n - 1].every(x => x === '')) n--;
      return out_({ values: v.slice(0, n) });
    }
    if (q.tool === 'update_values') {
      const lock = LockService.getScriptLock(); lock.waitLock(20000);
      try {
        const r = range_(q.range); const vals = q.values || [];
        const cols = Math.max.apply(null, vals.map(x => x.length).concat([1]));
        r.offset(0, 0, vals.length, cols).setValues(vals.map(x => { const y = x.slice(); while (y.length < cols) y.push(''); return y; }));
        SpreadsheetApp.flush();
      } finally { lock.releaseLock(); }
      return out_({ ok: true });
    }
    return out_({ error: 'bad_tool' });
  } catch (err) { return out_({ error: String(err && err.message || err) }); }
}

// エディタで「実行」して動作確認する用（今日の住之江1R。開催がなければ no_race）
function testRace() {
  const hd = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyyMMdd');
  const v = parseVenues_(get_('index', { hd }));
  Logger.log('今日の開催: ' + v.join(','));
  if (v.length) Logger.log(JSON.stringify(race_({ jcd: v[0], rno: 1, hd })).slice(0, 3000));
}

if (typeof module !== 'undefined') module.exports = { parseRacelist_, parseBefore_, parseTan_, parseGrid_, parseNf_, parseResult_, parseVenues_ };
