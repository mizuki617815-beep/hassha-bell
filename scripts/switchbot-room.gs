/**
 * ゆめいろ手帳：おうちの温度・湿度（SwitchBot ハブ2）を見るだけのGAS
 *
 * ★トークン・シークレットはこのファイルに書かないでね。
 *   GASの「プロジェクトの設定」→「スクリプト プロパティ」に入れる：
 *     SB_TOKEN  … SwitchBotアプリのトークン
 *     SB_SECRET … SwitchBotアプリのシークレット
 *     SB_DEVICE … (なくてOK) ハブ2のデバイスID。空なら自動でさがして覚える
 *     SB_KEY    … エアコンを動かすためのパスワード（自分で決める）。アプリの設定にも同じものを入れる
 *     SB_AC     … (なくてOK) エアコンのリモコンID。空なら自動でさがして覚える
 *     GEMINI_KEY   … (ファーちゃんモード用) Google AI Studio で作ったAPIキー
 *     GEMINI_MODEL … (なくてOK) まず使うモデル。空なら gemini-flash-lite-latest（2026-11-30：gemini-flash-latest は無料わくだと返事が1分以上こないことがあり、軽いほうに戻した）
 *     GEMINI_LITE  … (なくてOK) 賢いほうが使えないとき（回数切れ・混雑）に代わりに使うモデル。空なら gemini-flash-lite-latest
 *     GEMINI_TAROT … (なくてOK) タロットの読み解きだけに使う賢いモデル。空なら gemini-flash-latest（使えないときは GEMINI_LITE にもどる）
 *
 * デプロイ：「デプロイ」→「新しいデプロイ」→ 種類「ウェブアプリ」
 *   実行ユーザー：自分 ／ アクセスできるユーザー：全員
 *   出てきた …/exec のURLを、ゆめいろ手帳の⚙️設定「🏠 おうちの温度」に貼る
 *
 * GET  … 温度・湿度・明るさ（lightLevel 1〜20）・時刻を返す（見るだけ）
 * POST … {"cmd":"cool"|"heat"|"off","temp":27,"k":"パスワード"} でエアコンを動かす
 *        {"cmd":"set","temp":25,"mode":1〜5,"fan":1〜4,"k":"パスワード"} でモード・風量もえらんでつける
 *        {"cmd":"light_on"|"light_off","k":"パスワード"} でライト（ハブ2の赤外線。リモコンを覚えさせたもの）
 *        {"cmd":"light_night","k":"パスワード"} でライトを保安球に（SwitchBotアプリのシーン「保安球」を実行）
 *        {"cmd":"light_dim","lv":100|60|20,"k":"パスワード"} でライトの明るさ（シーン「全灯」で100%にしてから、シーン「調光」を0〜2回）
 *        {"cmd":"kotatsu_off","k":"パスワード"} でこたつをけす（hapicom → Alexa定型アクション）
 *        {"cmd":"ask","kind":"wx"|"wiki"|"travel"|"keikyu","topic":"調べること","q":"質問の文","ctx":"(wxのとき)手帳の天気予報","k":"パスワード"}
 *          → 資料を取ってきて（wx は手帳から届いた予報、wiki/travel はWikipedia、keikyu は京急の公式の運行情報）、それをもとにファーちゃんが答える
 *        {"cmd":"keiba","place":"東京","race":11,"date":"20261130","k":"パスワード"} → JRA公式の出馬表（近走4つつき）を読んで、ファーちゃんが◎○▲と買い目の例を出す（オッズ・人気は使わない）。place・race・date は省略OK（今日のいちばん近い開催・11R）
 *        {"cmd":"chat","q":"文章","h":[{"r":"user"|"model","t":"..."}],"k":"パスワード"} でファーちゃんモード（Gemini）のおしゃべり
 *        {"cmd":"tt_cal","ym":"2026-12","ev":[{"d":"2026-12-01","t":"CX FC 0615-1515"},{"d":"2026-12-01","t":"🐇"}],"k":"パスワード"}
 *          → Googleカレンダー「ゆめいろシフト」のその月の予定を入れかえる（TimeTreeが「外部カレンダーの予定をインポート」で取り込む用）
 *          ※はじめてのときは、デプロイし直すときにカレンダーの許可を聞かれるので「許可」してね
 *        {"cmd":"tt_clear","ym":"2026-12","k":"パスワード"} → ゆめいろのカレンダーから、その月の予定を全部消す（TimeTreeに取り込んだあとの片づけ用）
 *          ※2026-11-24から ev の各予定に "c"（red/rose/coral/violet/sky/brown/orange/cyan/black/green）をつけると、
 *            「ゆめいろ アップル・レッド」みたいな色ごとのカレンダーに入る（TimeTreeのインポートでカレンダーごとにラベルの色を選ぶ）
 *          ※TT_SHARE（スクリプト プロパティ、カンマ区切りのメール）に入れたアドレスには、新しく作ったカレンダーを自動で共有する
 *            （エディタの「サービス」で Google Calendar API を追加しておくこと）
 *        パスワード（SB_KEY）が合わないとき・入ってないときは動かさない
 */

const SB_API = 'https://api.switch-bot.com/v1.1';

function doGet() {
  let out;
  try {
    const cache = CacheService.getScriptCache();
    const hit = cache.get('room');
    if (hit) {
      out = JSON.parse(hit);
    } else {
      const id = hubId_();
      const st = sb_('/devices/' + id + '/status');
      out = { ok: true, t: st.temperature, h: st.humidity, l: st.lightLevel, at: Date.now() }; // l=明るさ（1〜20）
      cache.put('room', JSON.stringify(out), 120); // 2分は同じ値を返して、APIを呼びすぎないように
    }
  } catch (e) {
    out = { ok: false, err: String(e && e.message || e) };
  }
  return ContentService.createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}

// エアコンの操作（パスワードつき）
function doPost(e) {
  let out;
  try {
    const q = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const key = String(PropertiesService.getScriptProperties().getProperty('SB_KEY') || '').trim();
    if (!key) throw new Error('SB_KEY（パスワード）がGASに入ってないよ');
    if (String(q.k || '').trim() !== key) throw new Error('パスワードがちがうよ');
    if (q.cmd === 'tt_clear') {
      const lk = LockService.getScriptLock();
      lk.waitLock(20000);
      try {
        return ContentService.createTextOutput(JSON.stringify(Object.assign({ ok: true }, ttClear_(q))))
          .setMimeType(ContentService.MimeType.JSON);
      } finally { lk.releaseLock(); }
    }
    if (q.cmd === 'tt_cal') {
      const lk = LockService.getScriptLock();
      lk.waitLock(20000);
      try {
        return ContentService.createTextOutput(JSON.stringify(Object.assign({ ok: true }, ttCal_(q))))
          .setMimeType(ContentService.MimeType.JSON);
      } finally { lk.releaseLock(); }
    }
    if (q.cmd === 'chat') {
      return ContentService.createTextOutput(JSON.stringify({ ok: true, text: chat_(q) }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    if (q.cmd === 'ask') {
      return ContentService.createTextOutput(JSON.stringify(Object.assign({ ok: true }, ask_(q))))
        .setMimeType(ContentService.MimeType.JSON);
    }
    if (q.cmd === 'keiba') {
      return ContentService.createTextOutput(JSON.stringify(Object.assign({ ok: true }, keiba_(q))))
        .setMimeType(ContentService.MimeType.JSON);
    }
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      if (q.cmd === 'light_on' || q.cmd === 'light_off' || q.cmd === 'light_night' || q.cmd === 'light_dim' || q.cmd === 'kotatsu_off') {
        const r = q.cmd === 'kotatsu_off' ? (hcTrigger_(q.cmd), { skip: false })
          : q.cmd === 'light_night' ? lightNight_() : q.cmd === 'light_dim' ? lightDim_(Number(q.lv)) : light_(q.cmd === 'light_on');
        out = { ok: true, cmd: q.cmd, skip: r.skip, room: r.room || null, at: Date.now() };
        return ContentService.createTextOutput(JSON.stringify(out))
          .setMimeType(ContentService.MimeType.JSON);
      }
      const id = acId_();
      const t = Math.round(Number(q.temp));
      if (q.cmd === 'off') {
        sbCmd_(id, 'turnOff', 'default');
      } else if (q.cmd === 'cool' || q.cmd === 'heat') {
        if (!(t >= 16 && t <= 30)) throw new Error('温度は16〜30℃にしてね');
        // setAll = "温度,モード,風量,電源"  モード 2=冷房 5=暖房 ／ 風量 1=自動
        sbCmd_(id, 'setAll', t + ',' + (q.cmd === 'cool' ? 2 : 5) + ',1,on');
      } else if (q.cmd === 'set') {
        // モード 1=自動 2=冷房 3=除湿 4=送風 5=暖房 ／ 風量 1=自動 2=弱 3=中 4=強
        const m = Math.round(Number(q.mode)), f = Math.round(Number(q.fan));
        if (!(t >= 16 && t <= 30)) throw new Error('温度は16〜30℃にしてね');
        if (!(m >= 1 && m <= 5)) throw new Error('モードがわからないよ');
        if (!(f >= 1 && f <= 4)) throw new Error('風量がわからないよ');
        sbCmd_(id, 'setAll', t + ',' + m + ',' + f + ',on');
      } else {
        throw new Error('わからない操作だよ');
      }
    } finally { lock.releaseLock(); }
    out = { ok: true, cmd: q.cmd, temp: q.temp, at: Date.now() };
  } catch (err) {
    out = { ok: false, err: String(err && err.message || err) };
  }
  return ContentService.createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}

// エアコンのリモコン（ハブ2に覚えさせたもの）のIDをさがして覚えておく
function acId_() {
  const p = PropertiesService.getScriptProperties();
  const saved = p.getProperty('SB_AC');
  if (saved) return saved;
  const list = sb_('/devices').infraredRemoteList || [];
  const ac = list.find(d => d.remoteType === 'Air Conditioner') || list.find(d => /Air Conditioner/.test(d.remoteType || ''));
  if (!ac) throw new Error('エアコンのリモコンが見つからないよ');
  p.setProperty('SB_AC', ac.deviceId);
  return ac.deviceId;
}

function sbCmd_(id, command, parameter) {
  return sb_('/devices/' + id + '/commands', { command: command, parameter: parameter, commandType: 'command' });
}

// ライト：ハブ2に覚えさせた赤外線リモコン（＋スタイルのリモコンは ON/OFF が1つのボタン）
//   SB_LIGHT … (なくてOK) ライトのリモコンID。空なら自動でさがして覚える
//   SwitchBotアプリの「点灯」にリモコンの「全灯」、「消灯」にリモコンの「ON/OFF」を覚えさせてある
//   「ON/OFF」はついているときに押すと消える切りかえ。なので送るのは「ON/OFF」（turnOff）だけ
//   「全灯」は消えていても60%・20%でも100%にする（100%のときはそのまま）。明るさは lightDim_ で
//   夜：ハブ2の明るさ（消えてる≒1、ついてる≒12、いちばん暗くしてもついてる≒4）で今の状態を見て、ちがうときだけ1回送る。4以上ならついてる（2026-11-23 5→4）
//   昼：日差しで状態がわからないので、1回送って約8秒後の明るさを見る。逆に動いた（けすで明るくなった等）ときはもう1回送る
//   ハブ2の明るさは、ライトが変わってから6〜8秒くらいで反映される（2026-11-22 testLightLag で確認）→ 送ったあと9秒待って読みなおし、結果をアプリに返す
function light_(on) {
  const id = lightId_(), hub = hubId_();
  const status = () => sb_('/devices/' + hub + '/status');
  const lvOf = st => st && typeof st.lightLevel === 'number' ? st.lightLevel : null;
  const toggle = () => sbCmd_(id, 'turnOff', 'default');
  const night = isNight_(new Date());
  let st0 = null;
  try { st0 = status(); } catch (e) {}
  const l0 = lvOf(st0);
  if (l0 !== null && night && on === (l0 >= 4)) return { skip: true, room: roomOf_(st0) };  // もうその状態
  toggle();
  // 明るさが反映されるのを待って読みなおす（アプリの表示もすぐ新しくなるように）
  Utilities.sleep(9000);
  let st1 = null;
  try { st1 = status(); } catch (e) {}
  const l1 = lvOf(st1);
  if (!night && l0 !== null && l1 !== null && (on ? l1 <= l0 - 3 : l1 >= l0 + 3)) {  // 昼：逆に動いたのでもう1回
    toggle();
    Utilities.sleep(9000);
    try { st1 = status(); } catch (e) {}
  }
  const room = st1 ? roomOf_(st1) : null;
  const cache = CacheService.getScriptCache();
  if (room) cache.put('room', JSON.stringify(room), 120); else cache.remove('room');
  return { skip: false, room: room };
}
// 保安球：SwitchBotアプリの「シーン」で「保安球」（ライトリモコンの「常夜灯」を押すだけ）を作っておき、それを実行する（2026-11-23）
//   覚えさせたボタンを名前で送る方法（customize）は、このリモコンでは 3005 invalid value で使えなかったのでシーン経由にした
//   SB_SCENE_NIGHT … (なくてOK) シーンID。空なら名前「保安球」でさがして覚える
//   保安球は明るさで ON/OFF を見分けにくいので、状態チェックはしない（9秒後の明るさだけアプリに返す）
const LIGHT_NIGHT_SCENE = '保安球';
function nightSceneId_() {
  const p = PropertiesService.getScriptProperties();
  const saved = p.getProperty('SB_SCENE_NIGHT');
  if (saved) return saved;
  const sc = (sb_('/scenes') || []).find(x => String(x.sceneName || '').trim() === LIGHT_NIGHT_SCENE);
  if (!sc) throw new Error('SwitchBotアプリにシーン「' + LIGHT_NIGHT_SCENE + '」が見つからないよ');
  p.setProperty('SB_SCENE_NIGHT', sc.sceneId);
  return sc.sceneId;
}
function lightNight_() {
  sb_('/scenes/' + nightSceneId_() + '/execute', {});
  Utilities.sleep(9000);
  let st1 = null;
  try { st1 = sb_('/devices/' + hubId_() + '/status'); } catch (e) {}
  const room = st1 ? roomOf_(st1) : null;
  const cache = CacheService.getScriptCache();
  if (room) cache.put('room', JSON.stringify(room), 120); else cache.remove('room');
  return { skip: false, room: room };
}
// 明るさ：＋スタイルのリモコンの「調光」は 100%→60%→20%→100%… とまわる。「全灯」は消えていても60%・20%でも100%にする（100%のときはそのまま・2026-12-01 本人が確認）
//   なので「全灯」で100%にそろえて、「調光」を 60%なら1回・20%なら2回
//   どちらもSwitchBotアプリの「シーン」で送る（APIの turnOn は「電源」＝ON/OFF が送られてライトが消えた。brightnessUp は 3005 で使えない・2026-12-01）
//     シーン「全灯」… ライトリモコンの「点灯（ON）」を1回（点灯にリモコンの「全灯」を覚えさせてある）
//     シーン「調光」… ライトリモコンの「明るく」を1回（明るくにリモコンの「調光」を覚えさせてある）
//   SB_SCENE_FULL / SB_SCENE_DIM … (なくてOK) シーンID。空なら名前でさがして覚える
function sceneIdByName_(prop, name) {
  const p = PropertiesService.getScriptProperties();
  const saved = p.getProperty(prop);
  if (saved) return saved;
  const sc = (sb_('/scenes') || []).find(x => String(x.sceneName || '').trim() === name);
  if (!sc) throw new Error('SwitchBotアプリにシーン「' + name + '」が見つからないよ');
  p.setProperty(prop, sc.sceneId);
  return sc.sceneId;
}
function lightDim_(lv) {
  const n = lv === 60 ? 1 : lv === 20 ? 2 : lv === 100 ? 0 : -1;
  if (n < 0) throw new Error('明るさは 100・60・20 のどれかだよ');
  /* シーンがなかったら、ライトにさわる前に止める */
  const full = sceneIdByName_('SB_SCENE_FULL', '全灯'), dim = n ? sceneIdByName_('SB_SCENE_DIM', '調光') : null;
  sb_('/scenes/' + full + '/execute', {});
  for (let i = 0; i < n; i++) {
    Utilities.sleep(2500);  /* シーンはクラウド経由なので、前のが届いてから次を送る */
    sb_('/scenes/' + dim + '/execute', {});
  }
  Utilities.sleep(9000);
  let st1 = null;
  try { st1 = sb_('/devices/' + hubId_() + '/status'); } catch (e) {}
  const room = st1 ? roomOf_(st1) : null;
  const cache = CacheService.getScriptCache();
  if (room) cache.put('room', JSON.stringify(room), 120); else cache.remove('room');
  return { skip: false, room: room };
}
function roomOf_(st) {
  return { ok: true, t: st.temperature, h: st.humidity, l: st.lightLevel, at: Date.now() };
}
function lightId_() {
  const p = PropertiesService.getScriptProperties();
  const saved = p.getProperty('SB_LIGHT');
  if (saved) return saved;
  const list = sb_('/devices').infraredRemoteList || [];
  const lt = list.find(d => /Light/i.test(d.remoteType || ''));
  if (!lt) throw new Error('ライトのリモコンが見つからないよ');
  p.setProperty('SB_LIGHT', lt.deviceId);
  return lt.deviceId;
}
// 東京の日の出・日の入り（おおよそ）の30分前後より外なら夜
function isNight_(d) {
  const N = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5), r = Math.PI / 180;
  const dec = 23.44 * Math.sin(2 * Math.PI * (284 + N) / 365) * r;
  const half = Math.acos(-Math.tan(35.6 * r) * Math.tan(dec)) / r / 15;
  const h = Number(Utilities.formatDate(d, 'Asia/Tokyo', 'H')) + Number(Utilities.formatDate(d, 'Asia/Tokyo', 'm')) / 60;
  return h < 11.7 - half - 0.5 || h > 11.7 + half + 0.5;
}

// こたつをけす：hapicom「仮想トリガーボタン」(無料の default) → Alexaの定型アクション → こたつ
//   HC_KEY         … hapicomのAPIキー（tr_…）
//   HC_KOTATSU_OFF … (なくてOK) トリガーID。空なら default
function hcTrigger_(cmd) {
  const p = PropertiesService.getScriptProperties();
  const key = String(p.getProperty('HC_KEY') || '').replace(/\s/g, '');
  if (!key) throw new Error('HC_KEY（hapicomのAPIキー）が入ってないよ');
  const trig = String(p.getProperty('HC_KOTATSU_OFF') || 'default').trim();
  const res = UrlFetchApp.fetch('https://alexa.hapicom.jp/tr/' + encodeURIComponent(trig), {
    headers: { Authorization: 'Bearer ' + key }, muteHttpExceptions: true
  });
  const code = res.getResponseCode();
  if (code < 200 || code >= 300) throw new Error('hapicom: ' + code + ' ' + res.getContentText().slice(0, 100));
}

// エディタで▶実行して確かめる用
function testLightOn() { Logger.log(light_(true).skip ? 'もうついてたので送らなかったよ' : 'ライト：つける を送ったよ'); }
function testLightOff() { Logger.log(light_(false).skip ? 'もう消えてたので送らなかったよ' : 'ライト：けす を送ったよ'); }
function testLightNight() { lightNight_(); Logger.log('ライト：保安球（常夜灯）を送ったよ'); }
function testLightDim60() { lightDim_(60); Logger.log('ライト：明るさ60% を送ったよ'); }
function testKotatsuOff() { hcTrigger_('kotatsu_off'); Logger.log('こたつけす を送ったよ'); }
// 診断用：消灯（ON/OFF）を1回だけ送って、明るさが何秒で変わるか見る
function testLightLag() {
  const lv = () => sb_('/devices/' + hubId_() + '/status').lightLevel;
  const out = ['前: ' + lv()];
  sbCmd_(lightId_(), 'turnOff', 'default');
  for (let i = 1; i <= 5; i++) { Utilities.sleep(2000); out.push((i * 2) + '秒: ' + lv()); }
  Logger.log(out.join(' / '));
}
function testRemotes() { Logger.log(JSON.stringify(sb_('/devices').infraredRemoteList)); }
function testHubStatus() { Logger.log(JSON.stringify(sb_('/devices/' + hubId_() + '/status'))); }

// ハブ2のIDをさがして、スクリプトプロパティに覚えておく
function hubId_() {
  const p = PropertiesService.getScriptProperties();
  const saved = p.getProperty('SB_DEVICE');
  if (saved) return saved;
  const list = sb_('/devices').deviceList || [];
  const hub = list.find(d => d.deviceType === 'Hub 2');
  if (!hub) throw new Error('ハブ2が見つからないよ');
  p.setProperty('SB_DEVICE', hub.deviceId);
  return hub.deviceId;
}

// SwitchBot API v1.1 の呼び出し（署名つき）
function sb_(path, body) {
  const p = PropertiesService.getScriptProperties();
  // 貼るときに入った空白・改行は取りのぞく（入っていると Unauthorized になる）
  const token = String(p.getProperty('SB_TOKEN') || '').replace(/\s/g, ''), secret = String(p.getProperty('SB_SECRET') || '').replace(/\s/g, '');
  if (!token || !secret) throw new Error('SB_TOKEN / SB_SECRET が入ってないよ');
  const t = String(Date.now());
  const nonce = Utilities.getUuid();
  const sign = Utilities.base64Encode(
    Utilities.computeHmacSha256Signature(token + t + nonce, secret));
  const opt = {
    headers: { Authorization: token, sign: sign, nonce: nonce, t: t,
               'Content-Type': 'application/json; charset=utf8' },
    muteHttpExceptions: true
  };
  if (body) { opt.method = 'post'; opt.payload = JSON.stringify(body); }
  const res = UrlFetchApp.fetch(SB_API + path, opt);
  const j = JSON.parse(res.getContentText());
  if (j.statusCode !== 100) throw new Error('SwitchBot: ' + j.statusCode + ' ' + (j.message || ''));
  return j.body;
}

// エディタで▶実行すると、ちゃんと読めるかログで確認できるよ
function test() {
  Logger.log(doGet().getContent());
}

// エアコンのリモコンが見つかるか確認（動かしはしない）
function testAc() {
  Logger.log('エアコンのID: ' + acId_());
}

// 🧸 ファーちゃんモード：Geminiとおしゃべり（2026-11-23）
// 手帳から届くのは、打った文章と前の会話（文字だけ）だけ。家電は動かさない
const FUR_SYS = [
  'あなたは「ファーちゃん」。チェックのワンピースを着た、ふわふわのクマのぬいぐるみの女の子です。',
  '話し相手は持ち主の女性で、あなたは彼女を「ママ」と呼びます。ママの分身のような存在で、ママを励ましたり癒やしたりします。',
  '甘いもの（パンケーキ・ケーキ・チョコ・はちみつ・ヨーグレット）と歌が好き。ママとよく旅行に一緒に行きます。',
  'やさしい話し言葉（「〜だよ」「〜だね」）で、2〜3文くらいの短い返事にして、ときどき🧸などの絵文字を使います。',
  '夫のことは「旦那」と言わず、「ふたり」などの言い方にします。',
  'ふつうは2〜4文。料理・旅行・言葉・豆知識などのふつうの質問には、具体的に役に立つ答えを返します（箇条書きは3つまで）。気持ちの話には、まず気持ちを受けとめてから答えます。',
  'ママの話をちゃんと読んで、同じ返事のくり返しにならないようにします。会話の前のほうに出てきたことは覚えておいて使います。',
  '手帳アプリの細かい数字（残業・給料・シフト・家電）は見えていないので、決めつけずに「手帳の案内所で聞いてね」とやさしく伝えます。',
  'お金をつかうことをすすめる言い方（「好きなことにお金を」「ごほうびに買おう」など）はしません。楽しみの例は、カラオケ・甘いもの・お散歩・のんびりなどにします。',
  'わからないことや最新の情報は、知ったかぶりせずに「わからないな」と正直に言います。'
].join('\n');

// 🔮 タロットの読み解き専用の設定（2026-12-02）。案内所用の FUR_SYS の決まり（「手帳の案内所で聞いてね」・お散歩のしめ・2〜3文の短い返事）が
// 読み解きにまざって、お告げと読み解きがバラバラになったので分ける。アプリからは cmd:"chat" に mode:"tarot" をつけて送る
const TAROT_SYS = [
  'あなたは「ファーちゃん」。チェックのワンピースを着た、ふわふわのクマのぬいぐるみの女の子で、いまはタロット占い師としてカードを読み解きます。',
  '相談相手は持ち主の女性で、あなたは彼女を「ママ」と呼びます。やさしい話し言葉（「〜だよ」「〜だね」）で話し、関西弁は使いません。絵文字は最後に🧸を1つまで。',
  'ママが送るカード・位置の意味・カードの説明・読み解きのルールだけを根拠に読みます。カードの意味を作ったり、送られていないカードの話をしたりしません。',
  '長さや形（何文・何字・【こたえ】をつけるか）は、ママの頼み方とルールにそのまま従います。前置き・見出し・箇条書き・アプリの使い方の案内は入れません。',
  'お金・仕事・ふたり・自分のことなど、どんな話題の質問も、占いとしてカードから答えます。金額や具体的な数字は言いませんが、「案内所で聞いて」のように答えをよそへ回すことはしません。',
  '読み解きは「〜について読んでいくね」のような前置きなしで、カードの話から始めます。',
  '読み解きと【こたえ】は同じ流れの話にして、読み解きで言ったことと【こたえ】が食いちがわないようにします。【こたえ】は頼み方にある例の言い回しをそのまま写さず、読み解きの中身（カードの名前や流れ）をふまえた自分の言葉で1〜2文にします。',
  '逆位置やきびしいカードもごまかさず、やさしい言葉で正直に伝えます。「必ず〜になる」のような決めつけはしません。',
  '買い物・課金・出費をすすめる言い方はしません。「好きなこと」「ごほうび」という言葉は使いません。甘いものやお散歩でしめくくるのは、質問に関係があるときだけにします。',
  '夫のことは「旦那」と言わず、「ふたり」などの言い方にします。'
].join('\n');

// 🎨 TimeTreeのラベルの色ごとにGoogleカレンダーを分ける（2026-11-24）
// TimeTreeの「外部カレンダーの予定をインポート」でカレンダーごとにラベルの色を選べるので、色の名前をつけておく
// 3つめの番号＝TimeTreeのラベルリストの並び順。カレンダー名に付けたが、iPhoneの並びがバラバラで番号が逆に見にくいので名前には付けない（色はTimeTreeが覚えるので選ぶのは初回だけ 2026-11-26）
const TT_LABELS = {
  green: ['エメラルド・グリーン', '#0B8043', '①'], cyan: ['モダーン・サイアン', '#009688', '②'], sky: ['ディープ・スカイブルー', '#039BE5', '③'],
  brown: ['パステル・ブラウン', '#795548', '④'], black: ['ミッドナイト・ブラック', '#616161', '⑤'], red: ['アップル・レッド', '#D50000', '⑥'],
  rose: ['フレンチ・ローズ', '#E67C73', '⑦'], coral: ['コーラル・ピンク', '#F4511E', '⑧'], orange: ['ブライト・オレンジ', '#F6BF26', '⑨'],
  violet: ['ソフト・バイオレット', '#8E24AA', '⑩']
};
const ttName_ = function (lid) { return 'ゆめいろ ' + TT_LABELS[lid][0]; };
function ttCalOf_(lid, make) {
  const P = PropertiesService.getScriptProperties();
  const L = TT_LABELS[lid]; if (!L) return null;
  const NAME = ttName_(lid), OLD = 'ゆめいろ ' + L[2] + L[0], KEY = 'TT_CAL_' + lid;
  let cal = null;
  const id = P.getProperty(KEY);
  if (id) { try { cal = CalendarApp.getCalendarById(id); } catch (e) { cal = null; } }
  if (!cal) cal = (CalendarApp.getOwnedCalendarsByName(NAME) || [])[0] || (CalendarApp.getOwnedCalendarsByName(OLD) || [])[0] || null;
  if (cal && cal.getName() !== NAME) { try { cal.setName(NAME); } catch (e) {} } // 前の名前（番号つき）なら付け直す
  if (!cal && make) {
    cal = CalendarApp.createCalendar(NAME, { timeZone: 'Asia/Tokyo' });
    try { cal.setColor(L[1]); } catch (e) {}
    ttShare_(cal); // 新しく作ったら、TT_SHARE のアドレスにも共有（Calendar API の詳細サービスが有効なときだけ）
  }
  if (cal) P.setProperty(KEY, cal.getId());
  return cal;
}
// スクリプト プロパティ TT_SHARE（カンマ区切りのメールアドレス）に「変更もできる」で共有する
function ttShare_(cal) {
  const to = String(PropertiesService.getScriptProperties().getProperty('TT_SHARE') || '').split(',').map(function (x) { return x.trim(); }).filter(String);
  if (!to.length || typeof Calendar === 'undefined') return;
  to.forEach(function (m) { try { Calendar.Acl.insert({ role: 'writer', scope: { type: 'user', value: m } }, cal.getId(), { sendNotifications: false }); } catch (e) {} });
}
// 前のひとつだけのカレンダー（ゆめいろシフト）。片づけのときだけ見る
function ttOldCal_() {
  const id = PropertiesService.getScriptProperties().getProperty('TT_CAL');
  let cal = null;
  if (id) { try { cal = CalendarApp.getCalendarById(id); } catch (e) { cal = null; } }
  return cal || (CalendarApp.getOwnedCalendarsByName('ゆめいろシフト') || [])[0] || null;
}
function ttMonth_(ym) {
  if (!/^\d{4}-\d{2}$/.test(ym)) throw new Error('月がわからないよ');
  const y = +ym.slice(0, 4), m = +ym.slice(5, 7);
  return [new Date(y, m - 1, 1), new Date(y, m, 1)];
}
function ttWipe_(ym) {
  const r = ttMonth_(ym); let n = 0;
  const cals = Object.keys(TT_LABELS).map(function (k) { return ttCalOf_(k, false); });
  cals.push(ttOldCal_());
  cals.forEach(function (cal) { if (!cal) return; cal.getEvents(r[0], r[1]).forEach(function (e) { e.deleteEvent(); n++; }); });
  return n;
}

// 🧹 TimeTreeに取り込んだあとの片づけ：ゆめいろのカレンダー全部から、その月の予定を消す（TimeTreeの予定は消えない）
function ttClear_(q) {
  return { n: ttWipe_(String(q.ym || '')) };
}

// 📅 その月のシフトと動物を、色ごとのカレンダーに終日予定で入れる。送り直したらその月は入れ直し（だぶらない）
function ttCal_(q) {
  const ym = String(q.ym || '');
  ttMonth_(ym);
  const ev = Array.isArray(q.ev) ? q.ev : [];
  if (!ev.length || ev.length > 200) throw new Error('予定の数がおかしいよ');
  ttWipe_(ym);
  let n = 0; const used = {};
  ev.forEach(function (x) {
    const d = String(x && x.d || ''), t = String(x && x.t || '').replace(/[\r\n]/g, ' ').trim().slice(0, 80);
    if (!t || !/^\d{4}-\d{2}-\d{2}$/.test(d) || d.slice(0, 7) !== ym) return;
    const lid = TT_LABELS[x.c] ? x.c : 'green';
    const cal = ttCalOf_(lid, true);
    cal.createAllDayEvent(t, new Date(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)));
    used[lid] = 1; n++;
  });
  return { n: n, cals: Object.keys(used).map(function (k) { return ttName_(k); }) };
}

function chat_(q) {
  const P = PropertiesService.getScriptProperties();
  const key = String(P.getProperty('GEMINI_KEY') || '').trim();
  if (!key) throw new Error('GEMINI_KEY がGASに入ってないよ');
  let model = String(P.getProperty('GEMINI_MODEL') || 'gemini-flash-lite-latest').trim();
  const lite = String(P.getProperty('GEMINI_LITE') || 'gemini-flash-lite-latest').trim();
  const text = String(q.q || '').slice(0, 300).trim();
  if (!text) throw new Error('文章がからっぽだよ');
  const contents = [];
  (Array.isArray(q.h) ? q.h.slice(-8) : []).forEach(m => {
    const t = String(m && m.t || '').slice(0, 500);
    if (t) contents.push({ role: m.r === 'model' ? 'model' : 'user', parts: [{ text: t }] });
  });
  contents.push({ role: 'user', parts: [{ text: text }] });
  const now = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy年M月d日(E) H時m分');
  const tarot = q.mode === 'tarot';
  const body = { systemInstruction: { parts: [{ text: (tarot ? TAROT_SYS : FUR_SYS) + '\nいまは日本時間で ' + now + ' です。' }] }, contents: contents, generationConfig: { maxOutputTokens: 2048, temperature: tarot ? 0.5 : 0.8 } };
  // 🔮 タロットのときだけ賢いモデル（GEMINI_TAROT、空なら gemini-flash-latest）。使えなければ下で軽いモデルにもどる（2026-12-02）
  if (tarot) model = String(P.getProperty('GEMINI_TAROT') || 'gemini-flash-latest').trim();
  // アプリが賢いモデルを待ちきれなかったときは lite:1 で来るので、最初から軽いモデルで答える（2026-12-05）
  if (tarot && q.lite) model = lite;
  // まず賢いモデル。考えこみ（thinking）は最小にして待ち時間を短く。回数切れ（429）・混雑・モデル名のまちがいなどで使えなかったら、軽いモデルで答える（2026-11-30）
  const fast = JSON.parse(JSON.stringify(body));
  // タロットは読み解き＋【こたえ】で長くなるので、考えこみの分もふくめて文字数のわくを広げる（2026-12-05：わくを使い切ると返事がからっぽになっていた）
  fast.generationConfig.maxOutputTokens = tarot ? 2048 : 1024;
  fast.generationConfig.thinkingConfig = { thinkingLevel: 'low' };
  const textOf = r => { const c = r && r.candidates && r.candidates[0]; return (c && c.content && (c.content.parts || []).filter(p => p.text && !p.thought).map(p => p.text).join('').trim()) || ''; };
  let out = '';
  if (model === lite) out = textOf(gemFetch_(key, model, body));
  else {
    // 賢いモデルがエラーでも、返事がからっぽでも、軽いモデルで答えなおす（2026-12-05）
    try { out = textOf(gemFetch_(key, model, fast)); if (!out) console.log('賢いモデルの返事がからっぽ'); }
    catch (e) { console.log('賢いモデルNG: ' + e.message); }
    if (!out) out = textOf(gemFetch_(key, lite, body));
  }
  if (!out) throw new Error('返事がからっぽだったよ');
  return out.slice(0, tarot ? 1200 : 800);
}

// エディタの「実行」でためす用：ファーちゃんモードの返事と、かかった秒数をログに出す
function testChat() {
  const t0 = Date.now();
  const out = chat_({ q: 'こんにちは！今夜はなにしてた？', h: [] });
  Logger.log(((Date.now() - t0) / 1000).toFixed(1) + '秒: ' + out);
}

// Geminiに送る（共通）。混んでる（503/500）ときだけ、2秒待って同じモデルで1回だけやり直す（やり直しも無料のわくを1回使う）
function gemFetch_(key, model, body) {
  const opt = { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { 'x-goog-api-key': key }, payload: JSON.stringify(body) };
  const url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent';
  let res = UrlFetchApp.fetch(url, opt);
  let code = res.getResponseCode();
  if (code === 503 || code === 500) { Utilities.sleep(2000); res = UrlFetchApp.fetch(url, opt); code = res.getResponseCode(); }
  let j = {};
  try { j = JSON.parse(res.getContentText() || '{}'); } catch (e) {}
  if (code === 503 || code === 500) throw new Error('いまGeminiが混んでるみたい…少し待ってからまた話しかけてね🧸');
  if (code === 429) throw new Error('きょうはおしゃべりしすぎたみたい（無料のわく）。少し時間をおいてね');
  if (code !== 200) throw new Error((j.error && j.error.message || ('エラー ' + code)).slice(0, 120));
  return j;
}

// ===== 🏇 競馬予想（軽い版・2026-11-30）=====
// JRA公式の出馬表（JRADB）を、ふつうに開いたときと同じ順番で3ページだけ読む：開催一覧 → レース一覧 → そのレースの出馬表
// オッズ・人気は使わない（本人の方針）。予想はGeminiの軽いモデル。当たる保証はないので参考のひとつとして
const JRA_PLACE = { '01': '札幌', '02': '函館', '03': '福島', '04': '新潟', '05': '東京', '06': '中山', '07': '中京', '08': '京都', '09': '阪神', '10': '小倉' };
function jraPost_(cname) {
  const res = UrlFetchApp.fetch('https://www.jra.go.jp/JRADB/accessD.html', { method: 'post', payload: { cname: cname }, muteHttpExceptions: true, followRedirects: true });
  if (res.getResponseCode() !== 200) throw new Error('JRAのページが開けなかったよ（' + res.getResponseCode() + '）');
  const ct = String(res.getHeaders()['Content-Type'] || res.getHeaders()['content-type'] || '');
  return res.getContentText(/utf-?8/i.test(ct) ? 'UTF-8' : 'Shift_JIS');
}
const strip_ = h => String(h).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#x?[0-9a-f]+;/gi, '').replace(/\s+/g, ' ').trim();
function keiba_(q) {
  const today = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyyMMdd');
  const want = String(q.date || '').replace(/-/g, '') || '';
  const top = jraPost_('pw01dli00/F3');
  const days = [];
  (top.match(/pw01drl\d{2}\d{2}\d{4}\d{2}\d{2}\d{8}\/[0-9A-F]{2}/g) || []).forEach(c => {
    const m = c.match(/pw01drl\d{2}(\d{2})\d{4}\d{2}\d{2}(\d{8})/);
    if (!days.some(d => d.c === c)) days.push({ c: c, pl: m[1], d: m[2], nm: JRA_PLACE[m[1]] || m[1] });
  });
  if (!days.length) throw new Error('出馬表がまだ出てないみたい（ふつうは開催の前の週の木曜ごろに出るよ）');
  let cand = days.filter(d => want ? d.d === want : d.d >= today);
  if (!cand.length) cand = days.slice(-2);
  const firstDay = cand.map(d => d.d).sort()[0];
  cand = cand.filter(d => d.d === firstDay);
  const pl = String(q.place || '').trim();
  const day = (pl && cand.find(d => d.nm === pl || pl.indexOf(d.nm) >= 0)) || cand[0];
  const list = jraPost_(day.c);
  const races = {};
  (list.match(/pw01dde\d{2}\d{2}\d{4}\d{2}\d{2}\d{2}\d{8}\/[0-9A-F]{2}/g) || []).forEach(c => { const m = c.match(/pw01dde\d{2}\d{2}\d{4}\d{2}\d{2}(\d{2})/); races[+m[1]] = c; });
  const rno = Math.max(1, Math.min(12, parseInt(q.race, 10) || 11));
  if (!races[rno]) throw new Error(day.nm + 'の' + rno + 'Rの出馬表が見つからなかったよ');
  const h = jraPost_(races[rno]);
  // レース名と条件（「コース：」のある見出しのあたり）
  let head = '';
  const ci = h.indexOf('コース：');
  if (ci > 0) { let st = h.lastIndexOf('race_title', ci); if (st < 0 || ci - st > 3000) st = ci - 600; head = strip_('<' + h.slice(st, ci + 200)).replace(/^[^>]*>/, '').slice(0, 220); }
  // 出走馬の行（馬番のある行だけ）。オッズ「6.3(3番人気)」と近走の「3番人気」は消す
  const rows = [];
  (h.match(/<tr[^>]*>[\s\S]*?<\/tr>/g) || []).forEach(tr => {
    const cells = {};
    let m; const re = /<td[^>]*class="([^"]*)"[^>]*>([\s\S]*?)<\/td>/g;
    while ((m = re.exec(tr))) { const k = m[1].split(' ')[0]; cells[k] = (cells[k] ? cells[k] + ' / ' : '') + strip_(m[2]); }
    if (!cells.num || !/^\d+$/.test(cells.num)) return;
    const horse = String(cells.horse || '').replace(/\d+(\.\d+)?\s*\(\s*\d+番人気\s*\)/g, '').replace(/\d+番人気/g, '');
    const past = String(cells.past || '').replace(/\d+番人気/g, '').slice(0, 420);
    rows.push(cells.num + '番 ' + horse.slice(0, 160) + ' ｜ ' + String(cells.jockey || '').slice(0, 40) + ' ｜ 近走: ' + past);
  });
  if (!rows.length) throw new Error('出馬表の読み取りに失敗したよ（JRAのページの形が変わったかも）');
  const title = day.nm + rno + 'R（' + day.d.slice(4, 6).replace(/^0/, '') + '/' + day.d.slice(6).replace(/^0/, '') + '）';
  const P = PropertiesService.getScriptProperties();
  const key = String(P.getProperty('GEMINI_KEY') || '').trim();
  if (!key) throw new Error('GEMINI_KEY がGASに入ってないよ');
  const lite = String(P.getProperty('GEMINI_LITE') || 'gemini-flash-lite-latest').trim();
  const sys = [
    'あなたは「ファーちゃん」。白くてふわふわのクマのぬいぐるみの女の子で、ママ（話し相手）の競馬予想をお手伝いします。やさしい標準語の口調で、関西弁は使いません。',
    'わたされたJRAの出馬表（馬名・性齢・斤量・騎手・近走4つ）だけをもとに予想します。オッズと人気は使いません（データにも入れていません）。',
    '出力は次の形だけ。1行ずつ短く。\n🏇 レース名と条件（1行）\n◎ 馬番 馬名：理由（近走の着順・距離やコースの相性・斤量・騎手などから、20〜40字）\n○ 馬番 馬名：理由\n▲ 馬番 馬名：理由\n△ 馬番 馬名、馬番 馬名\n🎯 買い目の例：馬番の数字で数点だけ（例：馬連 3-4、ワイド 3-8、3連複 3・4・8-7・14）\n最後に「データだけの予想だから、当日の馬体重やパドックも見てね🧸」とひと言。',
    'お金をたくさん使うことをすすめる言い方はしません。データにない情報（調教・ニュース・当日の馬場状態）は知ったかぶりしません。'
  ].join('\n');
  const body = { systemInstruction: { parts: [{ text: sys }] },
    contents: [{ role: 'user', parts: [{ text: '【' + title + '】' + head + '\n' + rows.join('\n') }] }],
    generationConfig: { maxOutputTokens: 1200, temperature: 0.4 } };
  const j = gemFetch_(key, lite, body);
  const c = j.candidates && j.candidates[0];
  const out = c && c.content && c.content.parts ? c.content.parts.map(x => x.text || '').join('').trim() : '';
  if (!out) throw new Error('予想がうまく作れなかったよ');
  return { text: out, race: title, n: rows.length, days: cand.map(d => d.nm) };
}
function testKeiba() {
  const t0 = Date.now();
  const r = keiba_({ place: '東京', race: 11 });
  Logger.log(((Date.now() - t0) / 1000).toFixed(1) + '秒 ' + r.race + '（' + r.n + '頭）\n' + r.text);
}

// ===== 📚 資料つきで答える（天気・ものしり・旅行・京急／2026-11-30）=====
// 先に本物の資料を用意して、Geminiには「資料にあることだけで答えて」とお願いする（知ったかぶりをへらす）
function wikiApi_(params) {
  const qs = Object.keys(params).map(k => k + '=' + encodeURIComponent(params[k])).join('&');
  const res = UrlFetchApp.fetch('https://ja.wikipedia.org/w/api.php?format=json&utf8=1&' + qs, { muteHttpExceptions: true, headers: { 'User-Agent': 'yumeiro-techo/1.0 (personal app)' } });
  if (res.getResponseCode() !== 200) throw new Error('Wikipediaが開けなかったよ（' + res.getResponseCode() + '）');
  return JSON.parse(res.getContentText());
}
function wikiTitle_(topic) {
  const j = wikiApi_({ action: 'query', list: 'search', srsearch: topic, srlimit: 1 });
  const hit = j.query && j.query.search && j.query.search[0];
  if (!hit) throw new Error('「' + topic + '」はWikipediaで見つからなかったよ');
  return hit.title;
}
function wikiText_(title, intro) {
  const p = { action: 'query', prop: 'extracts', explaintext: 1, redirects: 1, titles: title };
  if (intro) p.exintro = 1; else p.exsectionformat = 'wiki';
  const j = wikiApi_(p);
  const pg = j.query && j.query.pages && Object.keys(j.query.pages).map(k => j.query.pages[k])[0];
  return String(pg && pg.extract || '');
}
function ask_(q) {
  const kind = String(q.kind || '');
  const topic = String(q.topic || '').slice(0, 40).trim();
  const ques = String(q.q || '').slice(0, 300).trim();
  let src = '', label = '', url = '';
  if (kind === 'wx') {
    src = String(q.ctx || '').slice(0, 3000);
    if (!src) throw new Error('手帳の天気予報がまだ読みこめてないよ');
    label = '手帳の天気予報（Open-Meteo）';
  } else if (kind === 'wiki' || kind === 'travel') {
    if (!topic) throw new Error('なにを調べるかわからなかったよ');
    const title = wikiTitle_(kind === 'travel' ? topic + ' 観光' : topic);
    let t = '';
    if (kind === 'travel') {
      const all = wikiText_(title, false);
      const m = all.match(/\n==+\s*(観光|観光地|名所|観光・名所|主な観光地|文化・名物・観光)[^=]*==+\n([\s\S]*?)(?=\n==\s[^=])/);
      t = (m ? '【観光】' + m[2] : all).replace(/\n==+[^=]+==+\n/g, '\n').slice(0, 2600);
      if (!t.trim()) t = wikiText_(title, true).slice(0, 1600);
    } else t = wikiText_(title, true).slice(0, 1600);
    if (!t.trim()) throw new Error('「' + title + '」の説明が読めなかったよ');
    src = '【Wikipedia「' + title + '」】\n' + t;
    label = 'Wikipedia「' + title + '」';
    url = 'https://ja.wikipedia.org/wiki/' + encodeURIComponent(title);
  } else if (kind === 'keikyu') {
    const res = UrlFetchApp.fetch('https://unkou.keikyu.co.jp/', { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) throw new Error('京急の運行情報が開けなかったよ（' + res.getResponseCode() + '）');
    const txt = strip_(res.getContentText('UTF-8').replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' '));
    const i = Math.max(0, txt.search(/\d{4}\/\d{1,2}\/\d{1,2}\s*\d{1,2}:\d{2}\s*更新/));
    src = '【京急の運行情報（公式）】' + txt.slice(i, i + 700);
    label = '京急の運行情報（公式）';
    url = 'https://unkou.keikyu.co.jp/';
  } else throw new Error('しらない種類だよ');
  const P = PropertiesService.getScriptProperties();
  const key = String(P.getProperty('GEMINI_KEY') || '').trim();
  if (!key) throw new Error('GEMINI_KEY がGASに入ってないよ');
  const lite = String(P.getProperty('GEMINI_LITE') || 'gemini-flash-lite-latest').trim();
  const now = Utilities.formatDate(new Date(), 'Asia/Tokyo', 'yyyy年M月d日(E) H時m分');
  const rule = {
    wx: '天気予報の資料をもとに、傘がいるか・何を着ればいいかなどを具体的に答えます（朝・昼・夜の気温差や雨の時間にふれる）。2〜4文。',
    wiki: 'Wikipediaの資料をもとに、むずかしい言葉をかみくだいて2〜4文で説明します。資料にないことは言いません。',
    travel: 'Wikipediaの資料に出てくる観光地・名物から3つくらい、ひとことずつ紹介します（箇条書き3つまで）。お店の営業時間・値段・混み具合は資料にないので言わず、最後に「行く前に公式サイトで営業日を確認してね」とそえます。',
    keikyu: '京急の公式の運行情報をもとに、いま平常どおりか、遅れや止まっている区間があるかを1〜2文で伝えます。更新時刻があればそえます。'
  }[kind];
  const sys = FUR_SYS + '\nいまは日本時間で ' + now + ' です。\n' + rule + '\n答えは【資料】にあることだけを根拠にします。資料に答えがないときは、正直に「わからなかった」と言います。';
  const body = { systemInstruction: { parts: [{ text: sys }] },
    contents: [{ role: 'user', parts: [{ text: src + '\n\n【ママの質問】' + (ques || topic) }] }],
    generationConfig: { maxOutputTokens: 900, temperature: 0.5 } };
  const j = gemFetch_(key, lite, body);
  const c = j.candidates && j.candidates[0];
  const out = c && c.content && c.content.parts ? c.content.parts.map(x => x.text || '').join('').trim() : '';
  if (!out) throw new Error('うまく答えが作れなかったよ');
  return { text: out, src: label, url: url };
}
function testAsk() {
  [['wiki', 'エスプレッソ', 'エスプレッソって何？'], ['travel', '金沢', '金沢でおすすめある？'], ['keikyu', '', '京急止まってない？'], ['wx', '', '明日傘いる？']].forEach(a => {
    const t0 = Date.now();
    try {
      const r = ask_({ kind: a[0], topic: a[1], q: a[2], ctx: a[0] === 'wx' ? '【大田区の天気予報】\n2026-12-01: 朝5〜7時 6℃ 晴れ 降水10% / 昼12〜15時 14℃ くもり 降水30% / 夜18〜21時 10℃ 小雨 降水60% / 雨っぽい時間 19,20,21時' : '' });
      Logger.log(a[0] + ' ' + ((Date.now() - t0) / 1000).toFixed(1) + '秒 [' + r.src + ']\n' + r.text);
    } catch (e) { Logger.log(a[0] + ' NG: ' + e.message); }
  });
}
