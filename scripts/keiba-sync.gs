/**
 * ファーちゃんの競馬予想（外部版） ⇔ 競馬用スプレッドシート
 * ※ゆめいろ手帳のシートには付けない。「Claude競馬予想データ」に付ける
 *
 * つかいかた：
 *  1. 競馬のスプレッドシートを開いて「拡張機能」→「Apps Script」にこのファイルをまるごと貼る
 *  2. 「プロジェクトの設定」→「スクリプト プロパティ」に KEY = （好きなあいことば）を追加
 *  3. 「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」／実行するユーザー「自分」／アクセス「全員」
 *  4. 出てきたURL（…/exec）とあいことばを、アプリの設定に貼る（端末ごとに1回）
 *  コードを直したら「デプロイを管理」→ 編集 →「新バージョン」（URLはそのまま）
 *
 * アプリからは get_values / update_values / fetch_odds / fetch_ratings の形で呼ぶ。
 * 使うシート：アプリのレース／アプリの控え／アプリの設定／結果取込（なければ作る）
 * 2026-12-20 Claude：fetch_odds を追加（取り込んだレースのオッズ・人気をnetkeibaから読む）
 */
const OK_SHEETS = ['アプリのレース', 'アプリの控え', 'アプリの設定', '結果取込'];

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function range_(a1) {
  const m = String(a1 || '').match(/^(.+)!([A-Z]+\d+(?::[A-Z]+\d+)?)$/);
  if (!m || OK_SHEETS.indexOf(m[1]) < 0) throw new Error('bad_range');
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sh = ss.getSheetByName(m[1]) || ss.insertSheet(m[1]);
  return sh.getRange(m[2]);
}

// 単勝オッズと人気を netkeiba のオッズAPIから読む（ブックマークと同じAPI）
function fetchOdds_(id, jra) {
  if (!/^\d{12}$/.test(id)) return { error: 'bad_id' };
  const kind = jra ? 'jra' : 'nar';
  const sp = (jra ? 'race' : 'nar') + '.sp.netkeiba.com';
  const pc = (jra ? 'race' : 'nar') + '.netkeiba.com';
  const urls = [
    'https://' + sp + '/?pid=api_get_' + kind + '_odds&race_id=' + id + '&type=1&action=init&compress=0',
    'https://' + pc + '/api/api_get_' + kind + '_odds.html?race_id=' + id + '&type=1&action=init&compress=0'
  ];
  const tried = [];
  for (let i = 0; i < urls.length; i++) {
    try {
      const res = UrlFetchApp.fetch(urls[i], {
        muteHttpExceptions: true, followRedirects: true,
        headers: {
          'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
          'Referer': 'https://' + (i ? pc : sp) + '/race/shutuba.html?race_id=' + id
        }
      });
      const tx = res.getContentText('UTF-8');
      tried.push(res.getResponseCode() + ':' + tx.length);
      let j = null;
      try { j = JSON.parse(tx); } catch (e) {}
      const O = j && j.data && j.data.odds && j.data.odds['1'];
      if (O) {
        const odds = {};
        Object.keys(O).forEach(k => { const v = O[k]; if (v && +v[0] > 0) odds[String(+k)] = [+v[0], +v[2] || null]; });
        if (Object.keys(odds).length) return { odds: odds, status: j.status || '' };
      }
    } catch (err) { tried.push('err'); }
  }
  return { error: 'no_odds', tried: tried.join(' ') };
}

function doPost(e) {
  try {
    const q = JSON.parse(e.postData.contents || '{}');
    const key = PropertiesService.getScriptProperties().getProperty('KEY');
    if (!key || q.key !== key) return out_({ error: 'bad_key' });
    if (q.tool === 'get_values') {
      const r = range_(q.range);
      SpreadsheetApp.flush();
      const v = r.getDisplayValues();
      let n = v.length;
      while (n > 0 && v[n - 1].every(x => x === '')) n--;
      return out_({ values: v.slice(0, n) });
    }
    if (q.tool === 'update_values') {
      const lock = LockService.getScriptLock();
      lock.waitLock(20000);
      try {
        const r = range_(q.range);
        const vals = q.values || [];
        const rows = vals.length, cols = Math.max.apply(null, vals.map(x => x.length).concat([1]));
        const fixed = vals.map(x => { const y = x.slice(); while (y.length < cols) y.push(''); return y; });
        r.offset(0, 0, rows, cols).setValues(fixed);
        SpreadsheetApp.flush();
      } finally { lock.releaseLock(); }
      return out_({ ok: true });
    }
    if (q.tool === 'fetch_ratings') {
      return out_(fetchRatings_(q.names, q.year));
    }
    if (q.tool === 'fetch_odds') {
      return out_(fetchOdds_(String(q.race_id || ''), !!q.jra));
    }
    return out_({ error: 'bad_tool' });
  } catch (err) {
    return out_({ error: String(err && err.message || err) });
  }
}

// 2026-12-20 Claude：JRA公式「重賞競走等レーティング」（月ごとの一覧表）から、馬ごとの最高レーティングを引く
// G1は全出走馬、G2・G3・リステッド・オープン特別は1〜4着馬だけが載る（JRAの公表範囲）
function ratingYear_(year) {
  const cache = CacheService.getScriptCache();
  const ck = 'rate' + year;
  const hit = cache.get(ck);
  if (hit) return JSON.parse(hit);
  const best = {};
  for (let mo = 1; mo <= 12; mo++) {
    const url = 'https://www.jra.go.jp/datafile/ranking/jyusyo/' + year + '/' + ('0' + mo).slice(-2) + '.html';
    let tx = '';
    try {
      const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
      if (res.getResponseCode() !== 200) continue;
      tx = res.getContentText('Shift_JIS');
      if (tx.indexOf('レーティング') < 0) tx = res.getContentText('UTF-8');
    } catch (e) { continue; }
    const rows = tx.match(/<tr[\s\S]*?<\/tr>/g) || [];
    rows.forEach(tr => {
      const cells = (tr.match(/<t[dh][^>]*>[\s\S]*?<\/t[dh]>/g) || []).map(c => c.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&#(\d+);/g, (x, n) => String.fromCharCode(+n)).replace(/\s+/g, ' ').trim());
      if (cells.length < 7) return;
      const race = cells[2], date = cells[0];
      for (let i = 3; i < cells.length; i++) {
        const m = cells[i].match(/^(.+?)\s*(\d{2,3})$/);
        if (!m) continue;
        const name = m[1].replace(/[（(][^）)]*[）)]/g, '').trim(), rt = +m[2];
        if (!best[name] || rt > best[name][0]) best[name] = [rt, race, date, i - 2];
      }
    });
  }
  try { cache.put(ck, JSON.stringify(best), 21600); } catch (e) {}
  return best;
}

function fetchRatings_(names, year) {
  year = +year || new Date().getFullYear();
  const now = ratingYear_(year), prev = ratingYear_(year - 1);
  const out = {};
  const dec = t => String(t).replace(/&#(\d+);/g, (x, n) => String.fromCharCode(+n));
  (names || []).slice(0, 30).forEach(n => {
    const k = String(n || '').trim();
    if (now[k]) out[k] = [now[k][0], dec(now[k][1]), year + '年' + now[k][2], now[k][3]];
    else if (prev[k]) out[k] = [prev[k][0], dec(prev[k][1]), (year - 1) + '年' + prev[k][2], prev[k][3]];
  });
  return { ratings: out, count: Object.keys(now).length + '/' + Object.keys(prev).length };
}

// エディタの「実行」で試す用（シートは変えない）
function testRatings() {
  Logger.log(JSON.stringify(fetchRatings_(['ダノンデサイル', 'レガレイラ', 'ブラッドバローズ'], 2026)));
}
