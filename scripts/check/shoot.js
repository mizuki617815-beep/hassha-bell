// 見た目チェック用：画面を 360/390/430px × ライト/ダーク × 平日/土休日 × 朝・昼・夕・深夜 で撮って、
// コンソールのエラーと横はみ出しを report.json にまとめる（手で動かすだけ。自動では動かさない）
// 準備: npm i playwright @fontsource/zen-maru-gothic（このフォルダで）
// 使い方: node scripts/check/shoot.js . /tmp/shots [名前の絞りこみ(正規表現)]
//   例: node scripts/check/shoot.js . /tmp/shots 'wd-am-430'
// 天気は mock.js の作りものの予報、時刻は固定、シフトは作りもの（個人の数字は入れない）
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');
const repo = path.resolve(process.argv[2]), out = path.resolve(process.argv[3]);
const filter = process.argv[4] || '';
fs.mkdirSync(out, { recursive: true });
const FONT = [path.join(__dirname, 'node_modules/@fontsource/zen-maru-gothic/files'), path.join(process.cwd(), 'node_modules/@fontsource/zen-maru-gothic/files')].find(p => fs.existsSync(p)) || '';

// tiny static server
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4', '.mp3': 'audio/mpeg' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(repo, p);
  if (!f.startsWith(repo) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(8811);

function meteo(startISO) {
  // 7 past days + 8 forecast days, deterministic winter weather
  const d0 = new Date(startISO + 'T00:00:00+09:00'); d0.setDate(d0.getDate() - 7);
  const H = { time: [], temperature_2m: [], precipitation_probability: [], weather_code: [], wind_speed_10m: [], relative_humidity_2m: [], apparent_temperature: [], precipitation: [], wind_gusts_10m: [] };
  const D = { time: [], weather_code: [], temperature_2m_max: [], temperature_2m_min: [], precipitation_probability_max: [], sunrise: [], sunset: [] };
  const codes = [1, 2, 3, 61, 0, 1, 3, 2, 0, 61, 3, 1, 0, 2, 71];
  const pad = n => String(n).padStart(2, '0');
  for (let k = 0; k < 15; k++) {
    const d = new Date(d0.getTime() + k * 864e5); const ds = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    const c = codes[k]; D.time.push(ds); D.weather_code.push(c);
    let mx = -99, mn = 99;
    for (let h = 0; h < 24; h++) {
      const t = 6 + 6 * Math.sin((h - 9) / 24 * 2 * Math.PI) + (k % 3);
      mx = Math.max(mx, t); mn = Math.min(mn, t);
      H.time.push(`${ds}T${pad(h)}:00`); H.temperature_2m.push(+t.toFixed(1)); H.apparent_temperature.push(+(t - 2.5).toFixed(1));
      H.precipitation_probability.push(c >= 61 ? 70 : 10); H.weather_code.push(c); H.wind_speed_10m.push(3 + (h % 4)); H.wind_gusts_10m.push(7);
      H.relative_humidity_2m.push(55); H.precipitation.push(c >= 61 ? 1.2 : 0);
    }
    D.temperature_2m_max.push(+mx.toFixed(1)); D.temperature_2m_min.push(+mn.toFixed(1)); D.precipitation_probability_max.push(c >= 61 ? 70 : 10);
    D.sunrise.push(`${ds}T06:42`); D.sunset.push(`${ds}T16:30`);
  }
  return { hourly: H, daily: D };
}

const DAYS = JSON.parse(process.env.DAYS||'{"wd":"2026-12-10","hd":"2026-12-12"}'); // Thu / Sat
const TIMES = { am: '07:05', noon: '12:30', eve: '17:40', late: '01:20' };
const WIDTHS = [360, 390, 430];
const THEMES = ['light', 'dark'];

(async () => {
  const br = await chromium.launch(Object.assign({ args: ['--no-sandbox'] }, fs.existsSync('/usr/bin/google-chrome') ? { executablePath: '/usr/bin/google-chrome' } : {}));
  const report = [];
  for (const [dk, day] of Object.entries(DAYS)) for (const [tk, tm] of Object.entries(TIMES)) for (const w of WIDTHS) for (const th of THEMES) {
    const name = `${dk}-${tk}-${w}-${th}`; if (filter && !new RegExp(filter).test(name)) continue;
    const ctx = await br.newContext({ viewport: { width: w, height: 932 }, deviceScaleFactor: 2, colorScheme: th, isMobile: true, hasTouch: true, locale: 'ja-JP', timezoneId: 'Asia/Tokyo' });
    const page = await ctx.newPage();
    const errs = [];
    page.on('pageerror', e => errs.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 160)); });
    await page.clock.setFixedTime(new Date(`${day}T${tm}:00+09:00`));
    await page.route(/^https?:\/\/(?!localhost)/, r => r.abort());
    await page.route(/open-meteo\.com/, r => r.fulfill({ json: meteo(day) }));
    if (FONT) {
    await page.route(/fonts\.googleapis\.com/, r => r.fulfill({ contentType: 'text/css', body: [500, 700, 900].map(wt => `@font-face{font-family:'Zen Maru Gothic';font-weight:${wt};src:url(http://localhost:8811/__font/${wt}.woff2) format('woff2')}`).join('') }));
    await page.route(/__font\/(\d+)\.woff2/, r => { const wt = r.request().url().match(/(\d+)\.woff2/)[1]; r.fulfill({ contentType: 'font/woff2', body: fs.readFileSync(path.join(FONT, `zen-maru-gothic-japanese-${wt}-normal.woff2`)) }); });
    }
    await page.addInitScript(({ th }) => {
      if (!localStorage.getItem('__seeded')) {
        localStorage.setItem('__seeded', '1');
        const S = JSON.parse(localStorage.getItem('yumebell') || '{}'); S.theme = th; localStorage.setItem('yumebell', JSON.stringify(S));
        // dummy shifts (not personal data)
        const sh = {}; const base = new Date('2026-12-01T00:00:00+09:00');
        const pat = ['0700-1600', '0900-1800', 'お休み', '1300-2200', '0600-1500', 'お休み', '1030-1930'];
        for (let i = 0; i < 31; i++) { const d = new Date(base.getTime() + i * 864e5); const k = d.toISOString().slice(0, 10); const t = pat[i % 7];
          const m = t.match(/(\d\d)(\d\d)-(\d\d)(\d\d)/); sh[k] = m ? { title: t, off: false, start: +m[1] * 60 + +m[2], end: +m[3] * 60 + +m[4] } : { title: t, off: true, start: null, end: null }; }
        localStorage.setItem('yumebell_shifts_v1', JSON.stringify(sh));
      }
    }, { th });
    await page.goto('http://localhost:8811/index.html', { waitUntil: 'load' });
    await page.waitForTimeout(2500);
    // overflow detection
    const ov = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth, res = [];
      document.querySelectorAll('body *').forEach(el => {
        const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') return;
        const r = el.getBoundingClientRect(); if (!r.width) return;
        if (r.right > vw + 1 && cs.position !== 'fixed') res.push(`${el.tagName}#${el.id}.${[...el.classList].join('.')} right=${Math.round(r.right)}`);
      });
      return { vw, docW: document.documentElement.scrollWidth, items: res.slice(0, 12) };
    });
    const fold = await page.evaluate(() => { const w = document.getElementById('wx'), n = document.getElementById('jumpNav'); const a = w && w.getBoundingClientRect(), b = n && n.getBoundingClientRect(); return { wxTop: a && Math.round(a.top), wxBottom: a && Math.round(a.bottom), navTop: b && Math.round(b.top) }; });
    ov.fold = fold;
    await page.screenshot({ path: `${out}/${name}-top.png` });
    await page.evaluate(()=>document.querySelectorAll('.rv').forEach(c=>c.classList.add('rvIn')));await page.waitForTimeout(700);
    await page.screenshot({ path: `${out}/${name}-full.png`, fullPage: true });
    report.push({ name, errs: [...new Set(errs)], ov });
    await ctx.close();
  }
  fs.writeFileSync(`${out}/report.json`, JSON.stringify(report, null, 1));
  await br.close(); srv.close();
  console.log('done', report.length);
})();
