# -*- coding: utf-8 -*-
"""kyotei-ai の検証（モデルを作って、次の年で試す）。Python標準だけで動く。
結果は「競艇_検証結果.txt」と、アプリ用の「kyotei_model.json」として書き出す。
・1着: 6艇の強さ→確率（条件付きロジット）
・2着/3着: 残りの艇の中での確率を別のモデルで（1着艇との枠の位置関係を入れる）
・市場: 当たった組の払戻から 0.75÷(払戻/100) で逆算（+5円の版も）
"""
import csv
import json
import math
import os
from collections import defaultdict

FEATS = ['場×枠の基礎', 'A1', 'A2', 'B2', '全国勝率', '当地勝率', 'モーター2連率', 'ボート2連率', '平均ST', '年齢', '体重',
         '風速(1号艇)', '波高(1号艇)', '展示タイム差', '展示1位']
NF = len(FEATS)
NF2 = 73
PERMS = [(a, b, c) for a in range(6) for b in range(6) for c in range(6) if len({a, b, c}) == 3]


def fnum(s, d=None):
    try:
        return float(s)
    except (TypeError, ValueError):
        return d


def load(data_dir):
    rc = {}
    for f in sorted(os.listdir(data_dir)):
        if f.startswith('races_'):
            with open(os.path.join(data_dir, f), encoding='utf-8-sig', newline='') as fp:
                for r in csv.DictReader(fp):
                    rc[(r['ymd'], r['jcd'], int(r['rno']))] = r
    bs = defaultdict(dict)
    for f in sorted(os.listdir(data_dir)):
        if f.startswith('boats_'):
            with open(os.path.join(data_dir, f), encoding='utf-8-sig', newline='') as fp:
                for b in csv.DictReader(fp):
                    bs[(b['ymd'], b['jcd'], int(b['rno']))][int(b['waku'])] = b
    rows, info = [], {'races': 0, 'refund': 0, 'broken': 0}
    for k in sorted(rc):
        info['races'] += 1
        r, b = rc[k], bs.get(k, {})
        if r['refund'] == '1':
            info['refund'] += 1
            continue
        if len(b) != 6 or any(fnum(b[w]['nat_win']) is None or fnum(b[w]['motor_2']) is None for w in b):
            info['broken'] += 1
            continue
        order = {}
        for w in range(1, 7):
            c = b[w]['chaku']
            if c.isdigit():
                order[int(c)] = w - 1
        if 1 not in order:
            info['broken'] += 1
            continue
        rows.append((k, r, [b[w] for w in range(1, 7)], order))
    return rows, info


def add_avg_st(rows):
    """その日より前のスタートタイミング（直近30走）の平均。アプリでは出走表の平均STを使う"""
    hist = defaultdict(list)
    day, pend = None, []
    out = []
    for k, r, bs, order in rows:
        if k[0] != day:
            for t, s in pend:
                h = hist[t]
                h.append(s)
                if len(h) > 30:
                    h.pop(0)
            pend, day = [], k[0]
        a = []
        for b in bs:
            h = hist[b['toban']]
            a.append((sum(h) + 0.17 * 5) / (len(h) + 5))
            s = fnum(b['st'])
            if s is not None and s < 1:
                pend.append((b['toban'], s))
        out.append(a)
    return out


def base_table(rows, idx):
    c, allw, n = defaultdict(lambda: [0] * 6), [0] * 6, 0
    for i in idx:
        k, r, bs, order = rows[i]
        c[k[1]][order[1]] += 1
        allw[order[1]] += 1
        n += 1
    g = [x / n for x in allw]
    T = {j: [(v[w] + 200 * g[w]) / (sum(v) + 200) for w in range(6)] for j, v in c.items()}
    T['_all'] = g
    return T


def feat(r, bs, ast, T):
    base = T.get(r['jcd'], T['_all'])
    nat = [fnum(b['nat_win'], 0) for b in bs]
    loc = [fnum(b['loc_win'], 0) if (fnum(b['loc_win'], 0) > 0 or fnum(b['loc_2'], 0) > 0) else fnum(b['nat_win'], 0) for b in bs]
    mot = [fnum(b['motor_2'], 30) for b in bs]
    bt = [fnum(b['boat_2'], 30) for b in bs]
    age = [fnum(b['age'], 35) for b in bs]
    wt = [fnum(b['weight'], 52) for b in bs]
    ten = [fnum(b['tenji'], 0) or 0 for b in bs]
    tv = sorted(x for x in ten if x > 0)
    tm = sum(tv) / len(tv) if tv else 0

    def m(a):
        return sum(a) / len(a)
    nm, lm, mm, bm, am, agm, wm = m(nat), m(loc), m(mot), m(bt), m(ast), m(age), m(wt)
    wind, wave = fnum(r['wind'], 0), fnum(r['wave'], 0)
    X = []
    for w, b in enumerate(bs):
        X.append([math.log(base[w]), b['cls'] == 'A1', b['cls'] == 'A2', b['cls'] == 'B2', nat[w] - nm, loc[w] - lm,
                  (mot[w] - mm) / 10, (bt[w] - bm) / 10, (ast[w] - am) * 10, (age[w] - agm) / 10, (wt[w] - wm) / 5,
                  wind / 5 if w == 0 else 0, wave / 10 if w == 0 else 0,
                  (ten[w] - tm) * 10 if ten[w] > 0 else 0, 1 if ten[w] > 0 and tv and ten[w] == tv[0] else 0])
        X[-1] = [float(v) for v in X[-1]]
    return X


def f2(s, w, a, b):
    """2着・3着用: 1着艇の強さ s と「1着艇の枠×候補の枠」(36通り)、3着では「2着艇の枠×候補の枠」(36通り) の係数"""
    idx = [1 + a * 6 + w]
    if b is not None:
        idx.append(37 + b * 6 + w)
    return (s, idx)


def z2(wv, f):
    return wv[0] * f[0] + sum(wv[i] for i in f[1])


def softmax(z):
    mx = max(z)
    e = [math.exp(q - mx) for q in z]
    s = sum(e)
    return [q / s for q in e]


def fit(groups, nf, epochs=3, init0=1.0):
    """groups: [(X(候補×特徴), 正解の位置)]。Adamで条件付きロジットを当てはめる"""
    w = [0.0] * nf
    w[0] = init0
    mA, vA = [0.0] * nf, [0.0] * nf
    t = 0
    for _ in range(epochs):
        for s in range(0, len(groups), 2048):
            g = [0.0] * nf
            part = groups[s:s + 2048]
            for X, y in part:
                p = softmax([sum(a * b for a, b in zip(w, x)) for x in X])
                for j, x in enumerate(X):
                    d = p[j] - (1 if j == y else 0)
                    if d:
                        for kk in range(nf):
                            g[kk] += d * x[kk]
            t += 1
            for kk in range(nf):
                gk = g[kk] / len(part) + 1e-4 * w[kk]
                mA[kk] = 0.9 * mA[kk] + 0.1 * gk
                vA[kk] = 0.999 * vA[kk] + 0.001 * gk * gk
                w[kk] -= 0.02 * (mA[kk] / (1 - 0.9 ** t)) / (math.sqrt(vA[kk] / (1 - 0.999 ** t)) + 1e-8)
    return w


def fit2(groups, epochs=3, init0=0.7):
    w = [0.0] * NF2
    w[0] = init0
    mA, vA = [0.0] * NF2, [0.0] * NF2
    t = 0
    for _ in range(epochs):
        for s0 in range(0, len(groups), 2048):
            g = [0.0] * NF2
            part = groups[s0:s0 + 2048]
            for F, y in part:
                p = softmax([z2(w, f) for f in F])
                for j, f in enumerate(F):
                    d = p[j] - (1 if j == y else 0)
                    g[0] += d * f[0]
                    for i in f[1]:
                        g[i] += d
            t += 1
            for kk in range(NF2):
                gk = g[kk] / len(part) + 1e-3 * w[kk]
                mA[kk] = 0.9 * mA[kk] + 0.1 * gk
                vA[kk] = 0.999 * vA[kk] + 0.001 * gk * gk
                w[kk] -= 0.02 * (mA[kk] / (1 - 0.9 ** t)) / (math.sqrt(vA[kk] / (1 - 0.999 ** t)) + 1e-8)
    return w


def train(rows, ast, idx):
    T = base_table(rows, idx)
    g1, g2, g3 = [], [], []
    for i in idx:
        k, r, bs, o = rows[i]
        X = feat(r, bs, ast[i], T)
        g1.append((X, o[1]))
    w1 = fit(g1, NF)
    for (X, y), i in zip(g1, idx):
        o = rows[i][3]
        if 2 not in o or 3 not in o:
            continue
        s = [sum(a * b for a, b in zip(w1, x)) for x in X]
        rem = [j for j in range(6) if j != o[1]]
        g2.append(([f2(s[j], j, o[1], None) for j in rem], rem.index(o[2])))
        rem3 = [j for j in rem if j != o[2]]
        g3.append(([f2(s[j], j, o[1], o[2]) for j in rem3], rem3.index(o[3])))
    return {'T': T, 'w1': w1, 'w2': fit2(g2, init0=0.7), 'w3': fit2(g3, init0=0.6)}


def race_probs(M, X):
    s = [sum(a * b for a, b in zip(M['w1'], x)) for x in X]
    p1 = softmax(s)
    P = {}
    p2c, p3c = {}, {}
    for a, b, c in PERMS:
        if a not in p2c:
            rem = [j for j in range(6) if j != a]
            p2c[a] = (rem, softmax([z2(M['w2'], f2(s[j], j, a, None)) for j in rem]))
        rem, p2 = p2c[a]
        if (a, b) not in p3c:
            rem3 = [j for j in rem if j != b]
            p3c[(a, b)] = (rem3, softmax([z2(M['w3'], f2(s[j], j, a, b)) for j in rem3]))
        rem3, p3 = p3c[(a, b)]
        P[(a, b, c)] = p1[a] * p2[rem.index(b)] * p3[rem3.index(c)]
    return p1, P


def mstat(a):
    n = len(a)
    if n < 2:
        return 'n=%d' % n
    m = sum(a) / n
    v = sum((x - m) ** 2 for x in a) / (n - 1)
    return '%.4f ±%.4f (n=%d)' % (m, math.sqrt(v / n), n)


def dstat(pairs):
    """日ごとにまとめた誤差（同じ日のレースは似るので）"""
    by = defaultdict(list)
    for d, x in pairs:
        by[d].append(x)
    dm = [sum(v) / len(v) for v in by.values()]
    allx = [x for _, x in pairs]
    if len(dm) < 2:
        return mstat(allx)
    m = sum(allx) / len(allx)
    v = sum((x - sum(dm) / len(dm)) ** 2 for x in dm) / (len(dm) - 1)
    return '%.4f ±%.4f(日ごと) (n=%d, %d日)' % (m, math.sqrt(v / len(dm)), len(allx), len(dm))


def mk(pay, add):
    return -math.log(75.0 / (pay + add))


def evaluate(rows, ast, M, idx):
    res = defaultdict(list)
    byplace = defaultdict(list)
    money = defaultdict(lambda: [0, 0, 0])  # 買い方 -> [レース数, 投資, 払戻]
    cal = [[0, 0.0, 0] for _ in range(10)]
    for i in idx:
        k, r, bs, o = rows[i]
        X = feat(r, bs, ast[i], M['T'])
        p1, P = race_probs(M, X)
        d = k[0]
        res['win_m'].append((d, -math.log(p1[o[1]])))
        for j, q in enumerate(p1):
            c = cal[min(9, int(q * 10))]
            c[0] += 1
            c[1] += q
            c[2] += j == o[1]
        tp = fnum(r['tan_pay'])
        top = p1.index(max(p1))
        for name, pick in (('1号艇の単勝を全部', 0), ('モデル1位の単勝', top)):
            mm = money[name]
            mm[0] += 1
            mm[1] += 100
            mm[2] += tp if (tp and pick == o[1]) else 0
        mm = money['モデル1位が1号艇でないレースだけ（その艇の単勝）' if top != 0 else 'モデル1位が1号艇のレース（1号艇の単勝）']
        mm[0] += 1
        mm[1] += 100
        mm[2] += tp if (tp and top == o[1]) else 0
        if tp:
            for add, key in ((0, 'win_k0'), (5, 'win_k5'), (10, 'win_k10')):
                res[key].append((d, mk(tp, add)))
            res['win_d5'].append((d, -math.log(p1[o[1]]) - mk(tp, 5)))
        if 2 in o:
            p2 = defaultdict(float)
            for (a, b, c), v in P.items():
                p2[(a, b)] += v
            ntp = fnum(r['nt_pay'])
            if ntp:
                l = -math.log(p2[(o[1], o[2])])
                res['nt_m'].append((d, l))
                res['nt_k5'].append((d, mk(ntp, 5)))
                res['nt_d5'].append((d, l - mk(ntp, 5)))
        if 2 in o and 3 in o:
            key = (o[1], o[2], o[3])
            sp = fnum(r['st_pay'])
            if sp:
                l3 = -math.log(P[key])
                res['st_m'].append((d, l3))
                res['st_k5'].append((d, mk(sp, 5)))
                res['st_d5'].append((d, l3 - mk(sp, 5)))
                byplace[r['jcd']].append(l3 - mk(sp, 5))
                top6 = sorted(P, key=P.get, reverse=True)[:6]
                mm = money['モデル上位6点の3連単']
                mm[0] += 1
                mm[1] += 600
                mm[2] += sp if key in top6 else 0
            sfp = fnum(r['sf_pay'])
            if sfp:
                ps = sum(v for kk, v in P.items() if set(kk) == set(key))
                res['sf_m'].append((d, -math.log(ps)))
                res['sf_k5'].append((d, mk(sfp, 5)))
                res['sf_d5'].append((d, -math.log(ps) - mk(sfp, 5)))

    def s(key):
        return dstat(res[key])
    lines = ['  単勝(1着)  モデル %s / 市場(払戻そのまま) %s / 市場(+5円) %s / 市場(+10円) %s' % (s('win_m'), s('win_k0'), s('win_k5'), s('win_k10')),
             '     差(モデル−市場+5円) %s  ※マイナスならモデルの方が合っている。本当の市場は「そのまま」と「+10円」の間' % s('win_d5'),
             '  2連単  モデル %s / 市場(+5円) %s / 差 %s' % (s('nt_m'), s('nt_k5'), s('nt_d5')),
             '  3連複  モデル %s / 市場(+5円) %s / 差 %s' % (s('sf_m'), s('sf_k5'), s('sf_d5')),
             '  3連単  モデル %s / 市場(+5円) %s / 差 %s' % (s('st_m'), s('st_k5'), s('st_d5'))]
    for name, (n, inv, ret) in sorted(money.items()):
        lines.append('  %s: %dレース 投資%d円 払戻%d円 回収%.1f%%' % (name, n, inv, ret, 100.0 * ret / inv if inv else 0))
    lines.append('  較正(予想→実際): ' + ' '.join('%.0f%%→%.0f%%' % (100 * c[1] / c[0], 100.0 * c[2] / c[0]) for c in cal if c[0] > 100))
    lines.append('  場ごとの3連単の差: ' + ' '.join('%s:%+.2f' % (j, sum(v) / len(v)) for j, v in sorted(byplace.items())))
    return lines


def run(data_dir, out_dir):
    rows, info = load(data_dir)
    if len(rows) < 1000:
        print('検証にはデータが足りないよ（%dレース）。' % len(rows))
        return
    ast = add_avg_st(rows)
    years = sorted({k[0][:4] for k, _, _, _ in rows})
    out = ['競艇 kyotei-ai 検証結果', '読み込んだレース %d（返還で除外 %d、欠けで除外 %d）' % (info['races'], info['refund'], info['broken']),
           '※返還レースは除いている（買っていれば返還分が戻る）。回収率はその分だけ実際と違う。',
           '年: ' + ', '.join(years), '']
    for y in years[1:]:
        tr = [i for i, x in enumerate(rows) if x[0][0][:4] < y]
        te = [i for i, x in enumerate(rows) if x[0][0][:4] == y]
        print('%s年を試し中（作る%dレース、試す%dレース）…' % (y, len(tr), len(te)))
        M = train(rows, ast, tr)
        out.append('■ %s年で試す（%s年までで作った。作る %d / 試す %d レース）' % (y, int(y) - 1, len(tr), len(te)))
        h = len(te) // 2
        out += [' 前半'] + evaluate(rows, ast, M, te[:h]) + [' 後半'] + evaluate(rows, ast, M, te[h:]) + ['']
    print('全部の期間でアプリ用のモデルを作り中…')
    M = train(rows, ast, list(range(len(rows))))
    model = {'version': rows[-1][0][0], 'feats': FEATS, 'w1': [round(x, 4) for x in M['w1']], 'w2': [round(x, 4) for x in M['w2']],
             'w3': [round(x, 4) for x in M['w3']], 'T': {k: [round(x, 4) for x in v] for k, v in M['T'].items()},
             'races': len(rows), 'from': rows[0][0][0], 'to': rows[-1][0][0]}
    with open(os.path.join(out_dir, 'kyotei_model.json'), 'w', encoding='utf-8') as fp:
        json.dump(model, fp, ensure_ascii=False)
    out.append('アプリ用モデル: kyotei_model.json（%s〜%s、%dレース）' % (model['from'], model['to'], len(rows)))
    out.append('1着モデルの重み: ' + ', '.join('%s %.3f' % (f, w) for f, w in zip(FEATS, M['w1'])))
    with open(os.path.join(out_dir, '競艇_検証結果.txt'), 'w', encoding='utf-8') as fp:
        fp.write('\n'.join(out) + '\n')
    print('\n'.join(out))
