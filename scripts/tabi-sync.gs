/**
 * ゆめいろ旅手帳 ⇔ Googleスプレッドシート・ドライブの同期
 * （このファイルにはプログラムだけ。記録や写真は、本人のGoogleアカウントのシートとドライブにだけ入るよ）
 *
 * つかいかた：
 *  1. 新しいスプレッドシートを作って「拡張機能」→「Apps Script」にこのファイルをまるごと貼る
 *  2. 「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」／実行するユーザー「自分」／アクセス「全員」
 *  3. 出てきたURL（…/exec）を旅手帳の「設定」→「スプレッドシートと同期」に貼る
 *  コードを直したら「デプロイを管理」→ 編集 →「新バージョン」で更新（URLはそのまま）
 *
 * シート：「旅の記録」「制覇」「県」「泊まったホテル」「わたしのスポット」「チケット帳」（人が見てもわかる形。消さないでね）
 * 写真：ドライブの「ゆめいろ旅手帳の写真」フォルダ（思い出用に小さくした写真だけ）
 */
const FOLDER_NAME = 'ゆめいろ旅手帳の写真';
const SH = {
  trips: ['id', '開始', '終了', 'タイトル', '県', 'ひとこと', 'クマ', '写真', '表紙', 'スポット', '更新', '削除'],
  chk:   ['スポットID', 'スポット', '行った', 'チェックした日', '更新', 'メモ'],
  pref:  ['県番号', '県', '状態', '更新', '行きたい'],
  tickets:['id', '名前', '種類', '日付', '県番号', '旅のid', 'スポットid', '値段', 'ひとこと', '写真', '更新', '削除'],
  my:    ['id', '県番号', 'スポット', 'ひとこと', '更新', '削除'],
  hotels:['id', 'ホテル', '県番号', '市町村', '泊まった日', '泊', '旅のid', 'お気に入り度', 'また泊まりたい', 'よかったところ', 'ひとこと', '写真', '更新', '削除']
};
const NAMES = { trips: '旅の記録', chk: '制覇', pref: '県', hotels: '泊まったホテル', my: 'わたしのスポット', tickets: 'チケット帳' };

function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function sheet_(k) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(NAMES[k]);
  if (!s) { s = ss.insertSheet(NAMES[k]); s.setFrozenRows(1); }
  // 見出しはいつも最新の形に（列が増えたときも自動で足される）
  const h = s.getRange(1, 1, 1, SH[k].length);
  if (h.getDisplayValues()[0].join('|') !== SH[k].join('|')) h.setValues([SH[k]]).setFontWeight('bold').setBackground('#ffe6f3');
  return s;
}
function rows_(k) {
  const s = sheet_(k), n = s.getLastRow();
  if (n < 2) return [];
  return s.getRange(2, 1, n - 1, SH[k].length).getDisplayValues();
}
function folder_() {
  const it = DriveApp.getFoldersByName(FOLDER_NAME);
  return it.hasNext() ? it.next() : DriveApp.createFolder(FOLDER_NAME);
}
/* このフォルダの写真だけを扱う（ほかのファイルは読まない・消さない） */
function ownFile_(fid) {
  const f = DriveApp.getFileById(fid), fo = folder_().getId(), ps = f.getParents();
  while (ps.hasNext()) if (ps.next().getId() === fo) return f;
  throw new Error('not ours');
}
const ST_TXT = ['まだ', '行った', '泊まった'];

function doGet(e) {
  try {
    const p = (e && e.parameter) || {};
    if (p.photo) {
      const b = ownFile_(p.photo).getBlob();
      return out_({ ok: 1, b64: Utilities.base64Encode(b.getBytes()) });
    }
    const trips = {}, chk = {}, pref = {}, hotels = {};
    rows_('hotels').forEach(r => {
      if (!r[0]) return;
      const h = { id: r[0], name: r[1], pref: Number(r[2]) || 0, area: r[3], d: r[4], n: Number(r[5]) || 1, trip: r[6], rate: Number(r[7]) || 0,
        again: r[8] === '○', tags: r[9] ? r[9].split(',') : [], memo: r[10], ph: r[11] ? JSON.parse(r[11]) : [], u: r[12] };
      if (r[13]) h.del = 1;
      hotels[h.id] = h;
    });
    rows_('trips').forEach(r => {
      if (!r[0]) return;
      const t = { id: r[0], d1: r[1], d2: r[2], title: r[3], prefs: r[4] ? r[4].split(',').map(Number) : [], memo: r[5],
        bears: r[6] ? r[6].split(',') : [], ph: r[7] ? JSON.parse(r[7]) : [], cover: r[8], spots: r[9] ? r[9].split(',') : [], u: r[10] };
      if (r[11]) t.del = 1;
      trips[t.id] = t;
    });
    rows_('chk').forEach(r => { if (r[0]) chk[r[0]] = { v: r[2] === '○' ? 1 : 0, d: r[3], u: r[4], m: r[5] || '' }; });
    rows_('pref').forEach(r => { if (r[0]) pref[r[0]] = { s: Math.max(0, ST_TXT.indexOf(r[2])), u: r[3], w: r[4] === '⭐' ? 1 : 0 }; });
    const tickets = {};
    rows_('tickets').forEach(r => { if (!r[0]) return; const k = { id: r[0], name: r[1], kind: r[2], d: r[3], pref: Number(r[4]) || 0, trip: r[5], spot: r[6], price: Number(r[7]) || 0, memo: r[8], ph: r[9] ? JSON.parse(r[9]) : [], u: r[10] }; if (r[11]) k.del = 1; tickets[k.id] = k; });
    const my = {};
    rows_('my').forEach(r => { if (r[0]) my[r[0]] = r[5] ? { id: r[0], del: 1, u: r[4] } : { id: r[0], code: Number(r[1]) || 0, n: r[2], c: r[3], u: r[4] }; });
    return out_({ ok: 1, trips, chk, pref, hotels, my, tickets });
  } catch (err) { return out_({ ok: 0, err: String(err) }); }
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const o = JSON.parse(e.postData.contents);
    if (o.cmd === 'photo') {
      const blob = Utilities.newBlob(Utilities.base64Decode(o.b64), 'image/jpeg', (o.trip || 'photo') + '_' + o.id + '.jpg');
      const f = folder_().createFile(blob);
      return out_({ ok: 1, fid: f.getId() });
    }
    if (o.cmd === 'trash') {
      (o.fids || []).forEach(fid => { try { ownFile_(fid).setTrashed(true); } catch (x) {} });
      return out_({ ok: 1 });
    }
    if (o.cmd === 'save') {
      write_('trips', Object.values(o.trips || {}).sort((a, b) => String(b.d1 || '').localeCompare(String(a.d1 || ''))).map(t => [
        t.id, t.d1 || '', t.d2 || '', t.title || '', (t.prefs || []).join(','), t.memo || '', (t.bears || []).join(','),
        JSON.stringify((t.ph || []).map(p => ({ id: p.id, fid: p.fid || '', b: p.b ? 1 : 0 })).filter(p => p.fid)), t.cover || '', (t.spots || []).join(','), t.u || '', t.del ? '削除' : '']));
      write_('tickets', Object.values(o.tickets || {}).sort((a, b) => String(b.d || '').localeCompare(String(a.d || ''))).map(k => [
        k.id, k.name || '', k.kind || '', k.d || '', k.pref || '', k.trip || '', k.spot || '', k.price || 0, k.memo || '',
        JSON.stringify((k.ph || []).map(p => ({ id: p.id, fid: p.fid || '', b: p.b ? 1 : 0 })).filter(p => p.fid)), k.u || '', k.del ? '削除' : '']));
      write_('my', Object.values(o.my || {}).map(m => [m.id, m.code || '', m.n || '', m.c || '', m.u || '', m.del ? '削除' : '']));
      write_('hotels', Object.values(o.hotels || {}).sort((a, b) => String(b.d || '').localeCompare(String(a.d || ''))).map(h => [
        h.id, h.name || '', h.pref || '', h.area || '', h.d || '', h.n || 1, h.trip || '', h.rate || 0, h.again ? '○' : '', (h.tags || []).join(','), h.memo || '',
        JSON.stringify((h.ph || []).map(p => ({ id: p.id, fid: p.fid || '', b: p.b ? 1 : 0 })).filter(p => p.fid)), h.u || '', h.del ? '削除' : '']));
      write_('chk', Object.keys(o.chk || {}).sort().map(k => { const c = o.chk[k]; return [k, c.n || '', c.v ? '○' : '', c.d || '', c.u || '', c.m || '']; }));
      write_('pref', Object.keys(o.pref || {}).sort((a, b) => a - b).map(k => { const c = o.pref[k]; return [k, c.n || '', ST_TXT[c.s] || 'まだ', c.u || '', c.w ? '⭐' : '']; }));
      return out_({ ok: 1 });
    }
    return out_({ ok: 0, err: 'cmd' });
  } catch (err) { return out_({ ok: 0, err: String(err) }); }
  finally { lock.releaseLock(); }
}
function write_(k, data) {
  const s = sheet_(k), n = s.getLastRow();
  if (n > 1) s.getRange(2, 1, n - 1, SH[k].length).clearContent();
  if (data.length) {
    const r = s.getRange(2, 1, data.length, SH[k].length);
    r.setNumberFormat('@');           // 日付などを勝手に変換させない
    r.setValues(data);
  }
}
