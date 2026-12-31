/**
 * ファーちゃんの競輪予想 ⇔ 競輪用スプレッドシート「Claude競輪予想データ」
 * ※競馬の keiba-sync・競艇の kyotei-sync とは別物。競馬・競艇・ゆめいろ手帳のシートには付けない。
 *
 * つかいかた（1回だけ）：
 *  1. 新しいスプレッドシート「Claude競輪予想データ」を作って「拡張機能」→「Apps Script」にこのファイルをまるごと貼って保存
 *  2. 「プロジェクトの設定」→「スクリプト プロパティ」に KEY = （好きなあいことば）を追加
 *  3. 「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」／実行するユーザー「自分」／アクセス「全員」
 *  4. 出てきたURL（…/exec）とあいことばを、アプリの設定に貼る（端末ごとに1回）
 *  コードを直したら「デプロイを管理」→ 編集 →「新バージョン」（URLはそのまま）
 *
 * データはnetkeirin（keirin.netkeiba.com）の出走表・結果のページから、1レースずつ読むだけ。
 * 利用規約で、私的利用の範囲を超える使い方（多くの人が見られる場所に置くこと）は禁止。
 * 読んだデータはこのスプレッドシートと端末の中だけに置き、公開のページやリポジトリには書かない。
 *
 * アプリからの呼び方（POST JSON, key 必須）：
 *  tool: venues {hd}            … その日の開催場と各レース（race_id から）
 *  tool: race {hd, jcd, rno}    … 出走表（選手・並び予想・コメント・本紙の印）＋その場のレース一覧
 *  tool: result {hd, jcd, rno}  … 着順と払い戻し
 *  tool: diag {hd, jcd, rno}    … 読み取りがうまくいかない時の診断（ページの長さ・表の行・並び予想の近くの文）
 *  tool: get_values / update_values {range, values} … アプリの記録・設定の保存（使えるシートは OK_SHEETS だけ）
 * 2026-12-31 Claude 作成
 */
const OK_SHEETS = ['アプリの記録', 'アプリの設定'];
const NK = 'https://keirin.netkeiba.com/';

function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function range_(a1) {
  const m = String(a1 || '').match(/^(.+)!([A-Z]+\d+(?::[A-Z]+\d+)?)$/);
  if (!m || OK_SHEETS.indexOf(m[1]) < 0) throw new Error('bad_range');
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(m[1]) || ss.insertSheet(m[1]);
  return sh.getRange(m[2]);
}

const UA_ = { 'User-Agent': 'Mozilla/5.0 (fa-chan keirin app; personal use)' };
function rid_(hd, jcd, rno) { return String(hd) + String(jcd).padStart(2, '0') + String(rno).padStart(2, '0'); }
function getAll_(urls) {
  const rs = UrlFetchApp.fetchAll(urls.map(u => ({ url: u, muteHttpExceptions: true, followRedirects: true, headers: UA_ })));
  return rs.map(r => r.getResponseCode() === 200 ? r.getContentText('UTF-8') : null);
}

// ---------- 解析（HTML文字列 → データ。Nodeでも試せるように、ここはGASの機能を使わない） ----------
function txt_(s) {
  return String(s || '').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<img[^>]*alt="([^"]*)"[^>]*>/g, ' $1 ').replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&yen;/g, '').replace(/&amp;/g, '&').replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&#0?39;/g, "'").replace(/&quot;/g, '"')
    .replace(/[ \t\u3000]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();
}
function zh_(s) { return String(s).replace(/[０-９．－＞]/g, c => c === '＞' ? '>' : String.fromCharCode(c.charCodeAt(0) - 0xFEE0)); }
function n_(s) { const v = parseFloat(zh_(s).replace(/[^\d.\-]/g, '')); return isNaN(v) ? null : v; }
function rows_(html) { return (html.match(/<tr[\s\S]*?<\/tr>/g) || []).map(tr => (tr.match(/<t[dh][^>]*>[\s\S]*?<\/t[dh]>/g) || [])); }
function one_(s) { return txt_(s).replace(/\s+/g, ' ').trim(); }
function cls_(s) { const t = zh_(String(s || '')).toUpperCase().replace(/Ｓ/g, 'S').replace(/Ａ/g, 'A').replace(/Ｌ/g, 'L'); const m = t.match(/(SS|S[12]|A[123]|L1)/); return m ? m[1] : ''; }

// 出走表の選手の行：期別のある名前の欄と、競走得点（例 98.96）を目印に、その後ろの欄を順番に読む
function parseRiders_(html) {
  const out = [], seen = {};
  rows_(html).forEach(c => {
    if (c.length < 18) return;
    const T = c.map(one_);
    const ni = T.findIndex(t => /\d+期/.test(t) && /\d+歳/.test(t)); if (ni < 1) return;
    const sc = n_(T[ni + 1]); if (sc == null || sc < 20 || sc > 140) return;
    const nums = T.slice(0, ni).map(t => zh_(t)).filter(t => /^[1-9]$/.test(t));
    const no = nums.length ? +nums[nums.length - 1] : null; if (!no || seen[no]) return;
    const waku = nums.length > 1 ? +nums[nums.length - 2] : null;
    const nt = T[ni].replace(/\s+/g, ' ');
    const m = nt.match(/^(.+?)\s+(?:\1\s+)?(\S+?)\s*(\d+)歳\s*(\d+)期\s*(\S+)/);
    const before = c.slice(0, ni).join('');
    const mk = (before.match(/[◎○▲△×注☆]/) || [''])[0];
    const v = i => n_(T[ni + i]);
    const r = { no, waku, name: m ? m[1].replace(/\s+/g, '') : nt.split(' ')[0], pref: m ? m[2] : '', age: m ? +m[3] : null, ki: m ? +m[4] : null, cls: cls_(m ? m[5] : nt),
      score: sc, kyaku: zh_(T[ni + 2]).replace(/\s/g, ''), S: v(3), H: v(4), B: v(5), nige: v(6), makuri: v(7), sashi: v(8), mark: v(9),
      c1: v(10), c2: v(11), c3: v(12), cg: v(13), win: v(14), ren2: v(15), ren3: v(16), gear: v(17), comment: T[ni + 18] || '', honshi: mk };
    seen[no] = 1; out.push(r);
  });
  return out.sort((a, b) => a.no - b.no);
}

// 並び予想：見出し「並び予想」から次の見出しまでの、1けたの車番を順に（前から順）
function parseNarabi_(html, nCars) {
  const i = html.indexOf('並び予想'); if (i < 0) return null;
  let seg = html.slice(i, i + 8000);
  const end = seg.search(/AI展開|本紙の競輪予想|<h2/); if (end > 0) seg = seg.slice(0, end);
  const order = [], seen = {}; let m; const re = />\s*([1-9])\s*</g;
  while ((m = re.exec(seg))) { const n = +m[1]; if (!seen[n] && n <= nCars) { seen[n] = 1; order.push(n); } }
  if (order.length !== nCars) return { order: order, ok: false };
  return { order: order, ok: true };
}

function parseHead_(html) {
  const o = {};
  const t = (html.match(/<title>([\s\S]*?)<\/title>/) || [0, ''])[1].replace(/\s+/g, ' ');
  // 例: いわき平競輪 熊本地震復興支援 KEIRINグランプリ２０２６ GP 2026年12月28日 1R 予選仁 出走表 | …
  const m = t.match(/^(\S+?)競輪\s+(.*?)\s+(\d{4})年(\d{1,2})月(\d{1,2})日\s+(\d{1,2})R\s*(.*?)\s*(?:出走表|結果払戻|結果)/);
  if (m) { o.place = m[1]; o.event = m[2].replace(/\s*(GP|G[123]|F[12])$/, ''); o.grade = (m[2].match(/(GP|G[123]|F[12])$/) || [0, ''])[1]; o.raceName = m[7]; }
  const s = txt_(html);
  const st = s.match(/発走\s*(\d{1,2}:\d\d)\s*締切\s*(\d{1,2}:\d\d)\s*(\d{3,4})m\s*(\d)周/);
  if (st) { o.start = st[1]; o.close = st[2]; o.dist = +st[3]; o.laps = +st[4]; }
  const k = s.match(/(Ｓ級|Ａ級|Ｌ級|S級|A級|L級)\s*([^\s]{1,12})/); if (k) o.kyu = zh_(k[1]).replace('Ｓ', 'S').replace('Ａ', 'A').replace('Ｌ', 'L');
  const w = s.match(/(晴れ|曇り|雨|雪|晴|曇)\s*(-?[\d.]+)℃\s*(\S+?)\s*([\d.]+)m\/s/); if (w) o.weather = { sky: w[1], temp: +w[2], dir: w[3], wind: +w[4] };
  return o;
}

// その場のレース一覧（race_id のリンクの文字：「1R Ｓ級予選仁 終了」）
function parseRaceLinks_(html, hd, jcd) {
  const out = {}; const re = /race_id=(\d{12})[^>]*>([\s\S]*?)<\/a>/g; let m;
  while ((m = re.exec(html))) {
    const id = m[1]; if (id.slice(0, 8) !== String(hd) || id.slice(8, 10) !== String(jcd).padStart(2, '0')) continue;
    const r = +id.slice(10); const t = one_(m[2]); if (!t || out[r]) continue;
    const tt = t.replace(/^\d+R\s*/, '');
    if (!tt || /出走表|予想|オッズ|結果|データ|コメント|対戦|メモ|掲示板|特集|基本情報|直近/.test(tt)) continue;
    out[r] = { rno: r, name: tt.replace(/\s*(終了|発売中|発売前|締切)$/, ''), state: (tt.match(/(終了|発売中|発売前|締切)$/) || [0, ''])[1] };
  }
  return Object.keys(out).map(k => out[k]).sort((a, b) => a.rno - b.rno);
}

const KIND_ = { '枠複': '2枠複', '枠単': '2枠単', '2車複': '2車複', '2車単': '2車単', 'ワイド': 'ワイド', '3連複': '3連複', '3連単': '3連単' };
function parseResult_(html) {
  const order = [], pay = {}; let kind = '';
  rows_(html).forEach(c => {
    const T = c.map(t => zh_(one_(t)));
    if (!T.length) return;
    const ch = T[0].match(/^(\d)着?$/) || T[0].match(/^(失|落|棄|欠|故|妨|入|再)/);
    if (ch && T.length >= 5) {
      const nums = T.slice(1, 3).filter(t => /^[1-9]$/.test(t));
      const no = nums.length ? +nums[nums.length - 1] : null;
      if (no) {
        const ag = T.find(t => /^\d{2}\.\d$/.test(t));
        const km = T.find(t => /^(逃|捲|差|マ|ク|両|追)$/.test(t)) || '';
        order.push({ chaku: /^\d$/.test(ch[1]) ? +ch[1] : ch[1], no: no, name: (T[3] || '').split(' ')[0], agari: ag ? +ag : null, kimarite: km });
        return;
      }
    }
    // 払い戻し：券種（ワイドは2行目から券種の欄が無い）・組・金額・人気
    let i = 0; const k0 = T[0].replace(/\s/g, '');
    if (KIND_[k0]) { kind = KIND_[k0]; i = 1; }
    else if (!/^[1-9][-=>][1-9]/.test(T[0])) return;
    const combo = T[i], yen = T[i + 1], pop = T[i + 2];
    if (!kind || !/^[1-9]([-=>][1-9]){1,2}$/.test(combo || '') || !/円/.test(yen || '')) return;
    (pay[kind] = pay[kind] || []).push([combo.replace(/>/g, '-').replace(/=/g, '-'), n_(yen), pop ? n_(pop) : null]);
  });
  return { order: order, pay: pay, kimarite: (order.find(o => o.chaku === 1) || {}).kimarite || '' };
}

function parseVenues_(html, hd) {
  const v = {}; const re = /race_id=(\d{12})/g; let m;
  while ((m = re.exec(html))) { const id = m[1]; if (id.slice(0, 8) !== String(hd)) continue; const j = id.slice(8, 10), r = +id.slice(10); (v[j] = v[j] || {})[r] = 1; }
  return Object.keys(v).sort().map(j => ({ jcd: j, races: Object.keys(v[j]).map(Number).sort((a, b) => a - b) }));
}

// ---------- 呼び口 ----------
function doPost(e) {
  try {
    const b = JSON.parse(e.postData.contents || '{}');
    const KEY = PropertiesService.getScriptProperties().getProperty('KEY');
    if (!KEY || b.key !== KEY) return out_({ error: 'bad_key' });
    const at = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy-MM-dd HH:mm:ss');
    if (b.tool === 'ping') return out_({ ok: true, at: at, version: 1 });
    if (b.tool === 'venues') {
      const h = getAll_([NK + 'race/race_list/?kaisai_date=' + b.hd, NK + 'race/payback_list/?kaisai_date=' + b.hd]);
      const v = parseVenues_((h[0] || '') + (h[1] || ''), b.hd);
      return out_({ at: at, venues: v });
    }
    if (b.tool === 'race') {
      const id = rid_(b.hd, b.jcd, b.rno);
      const h = getAll_([NK + 'race/entry/?race_id=' + id, NK + 'race/player_comment/?race_id=' + id]);
      if (!h[0]) return out_({ error: 'fetch_failed' });
      const riders = parseRiders_(h[0]);
      if (riders.length < 5) return out_({ error: 'no_race', n: riders.length });
      const head = parseHead_(h[0]);
      return out_({ at: at, rid: id, head: head, riders: riders, narabi: parseNarabi_(h[0], riders.length), races: parseRaceLinks_(h[0], b.hd, b.jcd) });
    }
    if (b.tool === 'result') {
      const id = rid_(b.hd, b.jcd, b.rno);
      const h = getAll_([NK + 'race/result/?race_id=' + id]);
      if (!h[0]) return out_({ error: 'fetch_failed' });
      const r = parseResult_(h[0]); r.at = at; return out_(r);
    }
    if (b.tool === 'diag') {
      const id = rid_(b.hd, b.jcd, b.rno);
      const urls = [NK + 'race/entry/?race_id=' + id, NK + 'race/result/?race_id=' + id, NK + 'race/race_list/?kaisai_date=' + b.hd];
      const h = getAll_(urls);
      return out_({ at: at, pages: h.map((x, i) => {
        if (!x) return { url: urls[i], ok: false };
        const R = rows_(x); const big = R.filter(c => c.length >= 18);
        const k = x.indexOf('並び予想');
        return { url: urls[i], ok: true, len: x.length, title: (x.match(/<title>([\s\S]*?)<\/title>/) || [0, ''])[1].slice(0, 120), rows: R.length, bigRows: big.length,
          firstBig: big.length ? big[0].map(one_).slice(0, 26) : [], raceIds: (x.match(/race_id=\d{12}/g) || []).length,
          narabiAt: k, narabiHtml: k >= 0 ? x.slice(k, k + 2500) : '' };
      }) });
    }
    if (b.tool === 'get_values') return out_({ values: range_(b.range).getValues() });
    if (b.tool === 'update_values') {
      const v = b.values || []; if (!v.length) return out_({ ok: true });
      const m = String(b.range).match(/^(.+)!([A-Z]+)(\d+)/); if (!m) throw new Error('bad_range');
      const sh = range_(m[1] + '!' + m[2] + m[3]).getSheet();
      sh.getRange(+m[3], sh.getRange(m[2] + '1').getColumn(), v.length, v[0].length).setValues(v);
      return out_({ ok: true });
    }
    return out_({ error: 'bad_tool' });
  } catch (err) { return out_({ error: String(err && err.message || err) }); }
}
function doGet() { return out_({ ok: true, app: 'keirin-sync' }); }

if (typeof module !== 'undefined') module.exports = { parseRiders_: parseRiders_, parseNarabi_: parseNarabi_, parseHead_: parseHead_, parseRaceLinks_: parseRaceLinks_, parseResult_: parseResult_, parseVenues_: parseVenues_ };
