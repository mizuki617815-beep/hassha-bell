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
 * アプリからは get_values / update_values / fetch_odds の形で呼ぶ。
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
    if (q.tool === 'fetch_odds') {
      return out_(fetchOdds_(String(q.race_id || ''), !!q.jra));
    }
    return out_({ error: 'bad_tool' });
  } catch (err) {
    return out_({ error: String(err && err.message || err) });
  }
}
