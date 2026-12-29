/**
 * ゆめいろ手帳 📈 日経平均・ナスダックの%
 * Google スプレッドシートの GOOGLEFINANCE を読んで、手帳にわたすだけ。個人の情報は入らない。
 * はじめて呼ばれたときに、自分のドライブへ「ゆめいろ手帳 指数」というシートを1つ作る。
 */
const IDX = { '101': 'INDEXNIKKEI:NI225', '202': 'INDEXNASDAQ:.IXIC' };

function doGet() {
  let out;
  try {
    const cache = CacheService.getScriptCache(), hit = cache.get('i');
    if (hit) out = JSON.parse(hit);
    else {
      out = { ok: true, i: read_(sheet_()) };
      if (Object.keys(out.i).length === Object.keys(IDX).length) cache.put('i', JSON.stringify(out), 300); // 5分は同じ値を返す
    }
  } catch (e) { out = { ok: false, error: String(e) }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function sheet_() {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const p = PropertiesService.getScriptProperties(), id = p.getProperty('ID');
    if (id) { try { return SpreadsheetApp.openById(id); } catch (e) { /* 消されていたら作り直す */ } }
    const ss = SpreadsheetApp.create('ゆめいろ手帳 指数');
    ss.getSheets()[0].getRange(1, 1, Object.keys(IDX).length, 3).setFormulas(Object.values(IDX).map(function (s) {
      return ['price', 'changepct', 'tradetime'].map(function (k) { return '=GOOGLEFINANCE("' + s + '","' + k + '")'; });
    }));
    p.setProperty('ID', ss.getId());
    SpreadsheetApp.flush();
    Utilities.sleep(4000); // 最初だけ、値が入るのを待つ
    return ss;
  } finally { lock.releaseLock(); }
}

function read_(ss) {
  const v = ss.getSheets()[0].getRange(1, 1, Object.keys(IDX).length, 3).getValues(), tz = ss.getSpreadsheetTimeZone(), o = {};
  Object.keys(IDX).forEach(function (c, n) {
    const r = v[n];
    if (typeof r[0] !== 'number' || typeof r[1] !== 'number') return; // #N/A や読みこみ中は入れない
    o[c] = { p: r[0], c: r[1], d: r[2] instanceof Date ? Utilities.formatDate(r[2], tz, 'M/d') : '' }; // d＝その市場の日付
  });
  return o;
}
