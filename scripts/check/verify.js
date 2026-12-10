// shoot.js の report.json を見て、エラーか横はみ出しがあれば失敗にする（GitHubの自動チェック用）
// 使い方: node scripts/check/verify.js /tmp/shots/report.json
const r = require(require('path').resolve(process.argv[2]));
const bad = [];
for (const x of r) {
  // 外のサイト（天気・フォントなど）はチェック中わざと止めているので、その読み込み失敗は数えない
  const errs = x.errs.filter(e => !/Failed to load resource/.test(e));
  if (errs.length) bad.push(`${x.name}: エラー ${errs.join(' / ')}`);
  if (x.ov.docW > x.ov.vw) bad.push(`${x.name}: 横にはみ出し（ページ幅 ${x.ov.docW} > 画面 ${x.ov.vw}）`);
}
console.log(`${r.length}パターンをチェック`);
if (bad.length) { console.log('⚠️ 見つかったこと:\n' + bad.join('\n')); process.exit(1); }
console.log('✅ エラーなし・横はみ出しなし');
