# -*- coding: utf-8 -*-
"""kyotei-ai（競艇のデータ集め・集計プログラム）
公式BOAT RACEの「競走成績」「番組表」(日別LZH) をダウンロードして、
月ごとのCSVに直し、集計表をGoogleドライブの「kyotei-ai書き出し」に書き出す。
競馬の keiba-ai とは別物。このフォルダの中だけで動く。

使い方: 「はじめる.bat」をダブルクリック（またはコマンドで python kyotei_ai.py）
  python kyotei_ai.py collect 2023-01-01 2026-12-21   … 期間を指定して集める
  python kyotei_ai.py export                          … 集計表だけ作り直す
"""
import csv
import datetime as dt
import os
import re
import sys
import time
import urllib.request
from collections import defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lzh  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, 'data')
BASE = 'https://www1.mbrace.or.jp/od2'
UA = 'kyotei-ai/1.0 (personal data study)'
WAIT = 1.0  # 公式に負担をかけないよう、1ファイルごとに1秒あける
START_DEFAULT = dt.date(2023, 1, 1)
JCD = {'01': '桐生', '02': '戸田', '03': '江戸川', '04': '平和島', '05': '多摩川', '06': '浜名湖', '07': '蒲郡', '08': '常滑',
       '09': '津', '10': '三国', '11': 'びわこ', '12': '住之江', '13': '尼崎', '14': '鳴門', '15': '丸亀', '16': '児島',
       '17': '宮島', '18': '徳山', '19': '下関', '20': '若松', '21': '芦屋', '22': '福岡', '23': '唐津', '24': '大村'}

RACE_COLS = ['ymd', 'jcd', 'place', 'rno', 'type', 'dist', 'close', 'weather', 'wind_dir', 'wind', 'wave', 'kimarite',
             'tan', 'tan_pay', 'nt', 'nt_pay', 'nt_ninki', 'nf', 'nf_pay', 'nf_ninki', 'st', 'st_pay', 'st_ninki',
             'sf', 'sf_pay', 'sf_ninki', 'refund']
BOAT_COLS = ['ymd', 'jcd', 'rno', 'waku', 'toban', 'name', 'cls', 'age', 'weight', 'branch', 'nat_win', 'nat_2', 'loc_win', 'loc_2',
             'motor', 'motor_2', 'boat', 'boat_2', 'chaku', 'tenji', 'course', 'st', 'race_time']


def z2h(s):
    return ''.join(chr(ord(c) - 0xFEE0) if '０' <= c <= '９' or 'Ａ' <= c <= 'Ｚ' or 'ａ' <= c <= 'ｚ' else c for c in s).replace('　', ' ').replace('：', ':')


def fnum(s):
    try:
        return float(s)
    except (TypeError, ValueError):
        return None


# ---------- 解析（アプリ側の parse.js と同じ考え方） ----------
B_ROW = re.compile(r'^([1-6]) (\d{4})(.{4})(\d{2})(.{2})(\d{2})([AB][12])(.{5})(.{6})(.{5})(.{6})(.{3})(.{6})(.{3})(.{6})(.*)$')


def parse_b(text):
    out, jcd, race = {}, None, None
    for line in text.replace('\r', '').split('\n'):
        m = re.match(r'^(\d\d)BBGN', line)
        if m:
            jcd, race = m.group(1), None
            out.setdefault(jcd, {})
            continue
        if re.match(r'^\d\dBEND', line):
            jcd = race = None
            continue
        if not jcd:
            continue
        h = z2h(line)
        m = re.match(r'^\s*(\d{1,2})R\s+(\S.*?)\s+H(\d{3,4})m', h)
        if m:
            cl = re.search(r'締切予定\s*(\d{1,2}):(\d\d)', h)
            race = out[jcd][int(m.group(1))] = {'type': m.group(2).strip(), 'dist': int(m.group(3)),
                                                'close': '%02d:%s' % (int(cl.group(1)), cl.group(2)) if cl else '', 'boats': {}}
            continue
        m = B_ROW.match(line)
        if race is not None and m:
            g = m.groups()
            race['boats'][int(g[0])] = {'toban': int(g[1]), 'name': re.sub(r'\s', '', g[2]), 'age': int(g[3]),
                                        'branch': re.sub(r'\s', '', g[4]), 'weight': int(g[5]), 'cls': g[6],
                                        'nat_win': fnum(g[7]), 'nat_2': fnum(g[8]), 'loc_win': fnum(g[9]), 'loc_2': fnum(g[10]),
                                        'motor': int(fnum(g[11]) or 0), 'motor_2': fnum(g[12]), 'boat': int(fnum(g[13]) or 0), 'boat_2': fnum(g[14])}
    return out


PAY_KEY = {'単勝': 'tan', '複勝': 'fuku', '2連単': 'nt', '2連複': 'nf', '拡連複': 'wide', '3連単': 'st', '3連複': 'sf'}


def parse_k(text):
    out, jcd, ymd, race, last = [], None, None, None, None
    for line in text.replace('\r', '').split('\n'):
        m = re.match(r'^(\d\d)KBGN', line)
        if m:
            jcd, ymd, race = m.group(1), None, None
            continue
        if re.match(r'^\d\dKEND', line):
            jcd = race = None
            continue
        if not jcd:
            continue
        if not ymd:
            m = re.search(r'(\d{4})/\s*(\d{1,2})/\s*(\d{1,2})', line)
            if m:
                ymd = '%s%02d%02d' % (m.group(1), int(m.group(2)), int(m.group(3)))
                continue
        h = z2h(line)
        m = re.match(r'^\s+(\d{1,2})R\s+(\S.*?)\s+H(\d{3,4})m\s+(\S+)\s+風\s+(\S+)\s+(\d+)m\s+波\s+(\d+)cm', h)
        if m:
            race = {'jcd': jcd, 'ymd': ymd, 'rno': int(m.group(1)), 'type': m.group(2).strip(), 'dist': int(m.group(3)),
                    'weather': m.group(4), 'wind_dir': m.group(5), 'wind': int(m.group(6)), 'wave': int(m.group(7)),
                    'kimarite': '', 'boats': {}, 'pay': {}}
            out.append(race)
            last = None
            continue
        if race is None:
            continue
        m = re.search(r'ﾚｰｽﾀｲﾑ\s+(\S+)', line)
        if m:
            race['kimarite'] = m.group(1)
            continue
        m = re.match(r'^  (\S\S) +([1-6]) (\d{4}) (.{8})(.*)$', line)
        if m:
            rest = m.group(5).split()
            ch = m.group(1)
            race['boats'][int(m.group(2))] = {'chaku': str(int(ch)) if ch.isdigit() else ch, 'toban': int(m.group(3)),
                                              'tenji': fnum(rest[2]) if len(rest) > 2 else None,
                                              'course': rest[3] if len(rest) > 3 else '', 'st': rest[4] if len(rest) > 4 else '',
                                              'race_time': ''.join(rest[5:])}
            continue
        m = re.match(r'^\s+(単勝|複勝|2連単|2連複|拡連複|3連単|3連複)\s+(.*)$', h)
        if m:
            last = m.group(1)
            key = PAY_KEY[last]
            pm = re.match(r'^([1-6](?:-[1-6]){0,2})\s+(\d+)(?:\s+人気\s+(\d+))?', m.group(2))
            if pm and key not in race['pay'] and key != 'fuku':
                race['pay'][key] = (pm.group(1), int(pm.group(2)), int(pm.group(3)) if pm.group(3) else '')
            continue
        if not line.strip():
            last = None
    return out


# ---------- ダウンロード ----------
def fetch_day(kind, d):
    url = '%s/%s/%04d%02d/%s%02d%02d%02d.lzh' % (BASE, kind, d.year, d.month, kind.lower(), d.year % 100, d.month, d.day)
    req = urllib.request.Request(url, headers={'User-Agent': UA})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            raw = r.read()
    except Exception as e:  # 開催なし・まだ出ていない日など
        return None, str(e)
    files = lzh.extract(raw)
    if not files or not files[0][2]:
        return None, 'CRCが合わない'
    return files[0][1].decode('cp932', 'replace'), ''


def month_paths(ym):
    return os.path.join(DATA, 'races_%s.csv' % ym), os.path.join(DATA, 'boats_%s.csv' % ym)


def have_days():
    days = set()
    if not os.path.isdir(DATA):
        return days
    for f in os.listdir(DATA):
        if f.startswith('races_') and f.endswith('.csv'):
            with open(os.path.join(DATA, f), encoding='utf-8-sig', newline='') as fp:
                for row in csv.DictReader(fp):
                    days.add(row['ymd'])
    p = os.path.join(DATA, 'nodays.txt')
    if os.path.exists(p):
        days |= set(open(p, encoding='utf-8').read().split())
    return days


def append_rows(path, cols, rows):
    new = not os.path.exists(path)
    with open(path, 'a', encoding='utf-8-sig' if new else 'utf-8', newline='') as fp:
        w = csv.DictWriter(fp, fieldnames=cols)
        if new:
            w.writeheader()
        for r in rows:
            w.writerow(r)


def day_rows(ymd, ktext, btext):
    K, B = parse_k(ktext), parse_b(btext)
    races, boats = [], []
    for r in K:
        b = B.get(r['jcd'], {}).get(r['rno'], {'boats': {}, 'close': '', 'type': ''})
        pay = r['pay']
        rr = {'ymd': r['ymd'] or ymd, 'jcd': r['jcd'], 'place': JCD.get(r['jcd'], ''), 'rno': r['rno'], 'type': r['type'], 'dist': r['dist'],
              'close': b.get('close', ''), 'weather': r['weather'], 'wind_dir': r['wind_dir'], 'wind': r['wind'], 'wave': r['wave'],
              'kimarite': r['kimarite'], 'refund': 1 if any(re.match(r'^[FLK]', x['chaku']) for x in r['boats'].values()) else 0}
        for k in ('tan', 'nt', 'nf', 'st', 'sf'):
            v = pay.get(k)
            rr[k] = v[0] if v else ''
            rr[k + '_pay'] = v[1] if v else ''
            if k != 'tan':
                rr[k + '_ninki'] = v[2] if v else ''
        races.append(rr)
        for w in range(1, 7):
            k, x = r['boats'].get(w, {}), b['boats'].get(w, {})
            boats.append({'ymd': rr['ymd'], 'jcd': r['jcd'], 'rno': r['rno'], 'waku': w, 'toban': k.get('toban') or x.get('toban', ''),
                          'name': x.get('name', ''), 'cls': x.get('cls', ''), 'age': x.get('age', ''), 'weight': x.get('weight', ''),
                          'branch': x.get('branch', ''), 'nat_win': x.get('nat_win', ''), 'nat_2': x.get('nat_2', ''),
                          'loc_win': x.get('loc_win', ''), 'loc_2': x.get('loc_2', ''), 'motor': x.get('motor', ''),
                          'motor_2': x.get('motor_2', ''), 'boat': x.get('boat', ''), 'boat_2': x.get('boat_2', ''),
                          'chaku': k.get('chaku', ''), 'tenji': k.get('tenji', ''), 'course': k.get('course', ''),
                          'st': k.get('st', ''), 'race_time': k.get('race_time', '')})
    return races, boats


def collect(d0, d1):
    os.makedirs(DATA, exist_ok=True)
    have = have_days()
    log = open(os.path.join(HERE, 'kiroku.txt'), 'a', encoding='utf-8')
    d, got, miss = d0, 0, 0
    total = (d1 - d0).days + 1
    while d <= d1:
        ymd = d.strftime('%Y%m%d')
        if ymd not in have:
            kt, e1 = fetch_day('K', d)
            time.sleep(WAIT)
            bt, e2 = fetch_day('B', d)
            time.sleep(WAIT)
            if kt and bt:
                races, boats = day_rows(ymd, kt, bt)
                rp, bp = month_paths(ymd[:6])
                append_rows(bp, BOAT_COLS, boats)  # 艇→レースの順に書く（途中で止めても、その日は次回やり直しになる）
                append_rows(rp, RACE_COLS, races)
                got += 1
                print('%s %dレース  (%d/%d)' % (ymd, len(races), (d - d0).days + 1, total))
            else:
                miss += 1
                log.write('%s 取れなかった: %s %s\n' % (ymd, e1, e2))
                if '404' in (e1 + e2) and d < dt.date.today() - dt.timedelta(days=3):
                    with open(os.path.join(DATA, 'nodays.txt'), 'a', encoding='utf-8') as fp:
                        fp.write(ymd + '\n')
        d += dt.timedelta(days=1)
    log.write('%s 集め終わり: 新しく%d日、取れなかった日%d\n' % (dt.datetime.now().strftime('%Y-%m-%d %H:%M'), got, miss))
    log.close()
    print('集め終わり: 新しく%d日、取れなかった日%d（理由は kiroku.txt）' % (got, miss))


# ---------- 集計して書き出し ----------
def export_dir():
    p = os.path.join(HERE, 'kakidashi_basho.txt')
    cands = []
    if os.path.exists(p):
        cands.append(open(p, encoding='utf-8').read().strip())
    roots = []
    for L in 'GHIJKLMNOPQRSTUVWXYZDEF':
        roots += ['%s:\\マイドライブ' % L, '%s:\\My Drive' % L]
    # 競馬の keiba-ai書き出し と同じ場所（マイドライブの直下）に kyotei-ai書き出し を作る
    for root in roots + [os.path.expanduser('~\\Google Drive\\マイドライブ'),
                 os.path.expanduser('~\\Google Drive\\My Drive'), os.path.expanduser('~\\マイドライブ'), os.path.expanduser('~\\Google Drive')]:
        cands.append(os.path.join(root, 'kyotei-ai書き出し'))
    for c in cands:
        if c and os.path.isdir(os.path.dirname(c)):
            os.makedirs(c, exist_ok=True)
            return c
    c = os.path.join(HERE, 'kakidashi')
    os.makedirs(c, exist_ok=True)
    print('Googleドライブが見つからへんかったので、%s に書き出したよ。' % c)
    print('ドライブの場所を kakidashi_basho.txt に1行で書いておくと、次からそこに書き出すよ。')
    return c


def export():
    if not os.path.isdir(DATA):
        print('まだデータがないよ。先に集めてね。')
        return
    rc = {}
    for f in sorted(os.listdir(DATA)):
        if f.startswith('races_'):
            with open(os.path.join(DATA, f), encoding='utf-8-sig', newline='') as fp:
                for r in csv.DictReader(fp):
                    rc[(r['ymd'], r['jcd'], r['rno'])] = r
    lane = defaultdict(lambda: [0] * 7)  # (年,場,枠) -> [出走,1着,2着,3着,本番も枠どおり,展示1位で出走,展示1位で1着]
    cls = defaultdict(lambda: [0, 0, 0])  # (級別,枠) -> [出走,1着,3着内]
    tenji = defaultdict(lambda: [0, 0, 0])  # (展示順位,枠) -> [出走,1着,3着内]
    kima = defaultdict(int)
    excl = 0
    races = defaultdict(list)
    for f in sorted(os.listdir(DATA)):
        if f.startswith('boats_'):
            with open(os.path.join(DATA, f), encoding='utf-8-sig', newline='') as fp:
                for b in csv.DictReader(fp):
                    races[(b['ymd'], b['jcd'], b['rno'])].append(b)
    for key, bs in races.items():
        r = rc.get(key)
        if not r or r['refund'] == '1' or len(bs) != 6:
            excl += 1
            continue
        yr = key[0][:4]
        tv = sorted(fnum(b['tenji']) for b in bs if fnum(b['tenji']))
        for b in bs:
            w = int(b['waku'])
            ch = int(b['chaku']) if b['chaku'].isdigit() else 9
            L = lane[(yr, r['jcd'], w)]
            L[0] += 1
            if ch <= 3:
                L[ch] += 1
            if b['course'] == str(w):
                L[4] += 1
            t = fnum(b['tenji'])
            rank = tv.index(t) + 1 if t and t in tv else 0
            if rank == 1:
                L[5] += 1
                if ch == 1:
                    L[6] += 1
            c = cls[(b['cls'], w)]
            c[0] += 1
            c[1] += ch == 1
            c[2] += ch <= 3
            if rank:
                tt = tenji[(rank, w)]
                tt[0] += 1
                tt[1] += ch == 1
                tt[2] += ch <= 3
            if ch == 1:
                kima[(r['jcd'], w, r['kimarite'])] += 1
    out = export_dir()

    def pct(a, b):
        return round(100.0 * a / b, 1) if b else ''
    with open(os.path.join(out, '競艇_場別枠別成績.csv'), 'w', encoding='utf-8-sig', newline='') as fp:
        w = csv.writer(fp)
        w.writerow(['年', '場コード', '場', '枠', '出走', '1着率%', '2連対率%', '3連対率%', '枠なり進入%', '展示1位の数', '展示1位の1着率%'])
        for (yr, j, k), L in sorted(lane.items()):
            w.writerow([yr, j, JCD.get(j, ''), k, L[0], pct(L[1], L[0]), pct(L[1] + L[2], L[0]), pct(L[1] + L[2] + L[3], L[0]), pct(L[4], L[0]), L[5], pct(L[6], L[5])])
    with open(os.path.join(out, '競艇_級別枠別成績.csv'), 'w', encoding='utf-8-sig', newline='') as fp:
        w = csv.writer(fp)
        w.writerow(['級別', '枠', '出走', '1着率%', '3連対率%'])
        for (c, k), L in sorted(cls.items()):
            w.writerow([c, k, L[0], pct(L[1], L[0]), pct(L[2], L[0])])
    with open(os.path.join(out, '競艇_展示順位別成績.csv'), 'w', encoding='utf-8-sig', newline='') as fp:
        w = csv.writer(fp)
        w.writerow(['展示タイム順位', '枠', '出走', '1着率%', '3連対率%'])
        for (rk, k), L in sorted(tenji.items()):
            w.writerow([rk, k, L[0], pct(L[1], L[0]), pct(L[2], L[0])])
    with open(os.path.join(out, '競艇_決まり手.csv'), 'w', encoding='utf-8-sig', newline='') as fp:
        w = csv.writer(fp)
        w.writerow(['場コード', '場', '1着の枠', '決まり手', '回数'])
        for (j, k, km), n in sorted(kima.items()):
            w.writerow([j, JCD.get(j, ''), k, km, n])
    with open(os.path.join(out, '競艇_書き出しメモ.txt'), 'w', encoding='utf-8') as fp:
        fp.write('書き出した日時: %s\n集計したレース: %d（返還・欠けで除いた: %d）\n期間: %s 〜 %s\n' % (
            dt.datetime.now().strftime('%Y-%m-%d %H:%M'), len(races) - excl, excl, min(rc)[0] if rc else '', max(rc)[0] if rc else ''))
    print('書き出し完了: %s' % out)


def main(argv):
    if len(argv) >= 2 and argv[1] == 'export':
        export()
        return
    if len(argv) >= 2 and argv[1] == 'kenshou':
        import kenshou
        kenshou.run(DATA, export_dir())
        return
    if len(argv) >= 2 and argv[1] == 'zairyou':
        import zairyou
        zairyou.run(DATA, export_dir())
        return
    if len(argv) >= 2 and argv[1] == 'selftest':
        t = os.path.join(HERE, 'tests')
        races, boats = day_rows('20261203', open(os.path.join(t, 'K261203.TXT'), encoding='cp932').read(),
                                open(os.path.join(t, 'B261203.TXT'), encoding='cp932').read())
        print(races[0])
        print(boats[0])
        print(boats[5])
        return
    if len(argv) >= 4 and argv[1] == 'collect':
        d0 = dt.date.fromisoformat(argv[2])
        d1 = dt.date.fromisoformat(argv[3])
    else:
        d0 = START_DEFAULT  # もう集めた日は飛ばすので、取りこぼしも自動で埋まる
        d1 = dt.date.today() - dt.timedelta(days=1)
        print('%s から %s のうち、まだの日を集めるよ（1日あたり約2秒）。止めるときは Ctrl+C。' % (d0, d1))
    collect(d0, d1)
    export()
    import kenshou
    kenshou.run(DATA, export_dir())
    import zairyou
    zairyou.run(DATA, export_dir())


if __name__ == '__main__':
    main(sys.argv)
