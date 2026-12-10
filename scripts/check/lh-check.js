// Lighthouse（ページの速さ・見やすさの点数）の結果を見て、点数が下がっていたら失敗にする（GitHubの自動チェック用）
// 使い方: node scripts/check/lh-check.js /tmp/lh.json
const fs = require('fs');
const r = require(require('path').resolve(process.argv[2]));
// これより下がったら ✕（2026-12-10 の点数：速さ60・見やすさ93→直して上がる見込み・作りのよさ96。速さはスマホ回線のまねなので日によって上下するため低めに）
const MIN = { performance: 40, accessibility: 90, 'best-practices': 90 };
const NAME = { performance: '速さ', accessibility: '見やすさ・使いやすさ', 'best-practices': '作りのよさ' };
const lines = ['## 📊 ページの点数（Lighthouse・スマホ）', '', '| 項目 | 点数 | 下限 |', '|---|---|---|'];
let bad = [];
for (const k of Object.keys(MIN)) {
  const sc = Math.round((r.categories[k] || {}).score * 100);
  lines.push(`| ${NAME[k]} | ${sc} | ${MIN[k]} |`);
  if (!(sc >= MIN[k])) bad.push(`${NAME[k]} ${sc}点（下限 ${MIN[k]}）`);
}
const a = r.audits;
lines.push('', `最初に何か出るまで ${a['first-contentful-paint'].displayValue} ・ いちばん大きいものが出るまで ${a['largest-contentful-paint'].displayValue} ・ 画面のずれ ${a['cumulative-layout-shift'].displayValue}`);
const out = lines.join('\n');
console.log(out);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, out + '\n');
if (bad.length) { console.log('⚠️ 点数が下がってるよ: ' + bad.join(' / ')); process.exit(1); }
