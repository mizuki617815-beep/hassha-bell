# -*- coding: utf-8 -*-
"""材料の追加テストと、見送りの線のテスト（kyotei-ai）。Python標準だけで動く。

やり方は先に決めておく（結果を見てから変えない）:
・1着モデル（今の15項目）に材料を1つずつ足して、「前の年で作る→次の年で試す」を年ごとにやる
・1着の対数損失（小さいほど良い）が、足す前より下がるかを、日ごとにまとめた誤差つきで出す
・試した材料の数も書く（たくさん試すと、偶然よく見えるものが混ざるため）
・見送りの線は2本だけ先に決めておく。線に当たったレースで、ふだんの買い目（3連単フォーメーション・予算1,000円）
  の回収率が低いかを、前半・後半と、いちばん大きい払戻を除いた場合でも見る

ここで試さないもの（データに無い・先に表が要る）:
・F持ち（番組表Bファイルに無い）
・風向き（場ごとに水面の向きが違うので、1マークに対して向かい風か追い風かの対応表が先に要る）
・チルト・部品交換・スタート展示の進入（過去のデータに無い。アプリの記録で貯める）
"""
import math
import os
from collections import defaultdict
from datetime import date

import kenshou as K

# 試す材料（名前, 何個の数字か）。順番も先に決めておく
TRIALS = [
    ('レース種類（1号艇×準優・優勝戦／選抜・特選）', 2),
    ('選手のその枠での1着率（過去の成績、平均へ寄せる）', 1),
    ('節間成績（同じ場で直近6日以内の着順の平均）', 1),
]
LINES = [('モデル1位の確率が75%以上', 0.75), ('モデル1位の確率が65%以上', 0.65)]


def d_(ymd):
    return date(int(ymd[:4]), int(ymd[4:6]), int(ymd[6:]))


def extras(rows):
    """各レース・各艇の追加の材料。その日より前の成績だけを使う（先の結果を混ぜない）"""
    waku = defaultdict(lambda: [[0, 0] for _ in range(6)])   # 選手 -> 枠ごとの [出走, 1着]
    allw = [[0, 0] for _ in range(6)]
    recent = defaultdict(list)                               # 選手 -> [(日付, 場, 着順)]
    out = []
    day, pend = None, []
    for k, r, bs, o in rows:
        if k[0] != day:
            for t, w, jcd, ymd, ch in pend:
                waku[t][w][0] += 1
                waku[t][w][1] += ch == 1
                allw[w][0] += 1
                allw[w][1] += ch == 1
                recent[t].append((ymd, jcd, ch))
                if len(recent[t]) > 14:
                    recent[t].pop(0)
            pend, day = [], k[0]
        today = d_(k[0])
        typ = r.get('type', '') or ''
        semi = 1.0 if ('準優' in typ or '優勝' in typ) else 0.0
        sen = 1.0 if ('選抜' in typ or '特選' in typ) else 0.0
        X = []
        for w, b in enumerate(bs):
            t = b['toban']
            base = allw[w][1] / allw[w][0] if allw[w][0] else 1 / 6
            n, win = waku[t][w]
            wr = (win + 10 * base) / (n + 10) - base
            prev = [ch for (ymd, jcd, ch) in recent[t] if jcd == k[1] and 0 < (today - d_(ymd)).days <= 6]
            sec = (3.5 - sum(prev) / len(prev)) / 2 if prev else 0.0
            X.append([[semi if w == 0 else 0.0, sen if w == 0 else 0.0], [wr * 5], [sec]])
            ch = b.get('chaku', '')
            if ch.isdigit():
                pend.append((t, w, k[1], k[0], int(ch)))
        out.append(X)
    return out


def fit1(rows, ast, ext, idx, T, use):
    g = []
    for i in idx:
        k, r, bs, o = rows[i]
        X = K.feat(r, bs, ast[i], T)
        if use is not None:
            X = [x + ext[i][w][use] for w, x in enumerate(X)]
        g.append((X, o[1]))
    return K.fit(g, len(g[0][0][0]), epochs=2)


def ll1(rows, ast, ext, idx, T, w1, use):
    out = []
    for i in idx:
        k, r, bs, o = rows[i]
        X = K.feat(r, bs, ast[i], T)
        if use is not None:
            X = [x + ext[i][w][use] for w, x in enumerate(X)]
        p = K.softmax([sum(a * b for a, b in zip(w1, x)) for x in X])
        out.append((k[0], -math.log(p[o[1]])))
    return out


def bet3t(p1, P, budget=1000):
    """アプリの3連単フォーメーションと同じ決め方（予算1,000円）"""
    ordr = lambda a: [i for _, i in sorted(((v, i) for i, v in enumerate(a)), key=lambda x: -x[0])]
    m2, m3 = [0.0] * 6, [0.0] * 6
    for (a, b, c), v in P.items():
        m2[b] += v
        m3[c] += v
    first = ordr(p1)
    A = [first[0]] + ([first[1]] if p1[first[0]] < 0.45 else [])
    B, C = ordr(m2)[:3], ordr(m3)[:4]
    maxp = max(1, budget // 100)

    def build():
        return [(a, b, c) for a in A for b in B for c in C if len({a, b, c}) == 3]
    cs = build()
    while len(cs) > maxp:
        if len(C) > 2:
            C = C[:-1]
        elif len(B) > 2:
            B = B[:-1]
        elif len(A) > 1:
            A = A[:1]
        elif len(C) > 1:
            C = C[:-1]
        else:
            break
        cs = build()
    unit = max(100, budget // len(cs) // 100 * 100)
    return cs, unit


def roi(L):
    inv = sum(x[0] for x in L)
    ret = sum(x[1] for x in L)
    mx = max((x[1] for x in L), default=0)
    a = '%dレース 回収%.1f%%' % (len(L), 100.0 * ret / inv if inv else 0)
    b = '最大払戻を除くと %.1f%%' % (100.0 * (ret - mx) / inv if inv else 0)
    return a + '（' + b + '）'


def run(data_dir, out_dir):
    rows, info = K.load(data_dir)
    if len(rows) < 5000:
        print('材料のテストにはデータが足りないよ（%dレース）。' % len(rows))
        return
    print('材料を作り中…')
    ast = K.add_avg_st(rows)
    ext = extras(rows)
    years = sorted({k[0][:4] for k, _, _, _ in rows})
    out = ['競艇 kyotei-ai 材料のテスト', '読み込んだレース %d。試した材料は %d 個、見送りの線は %d 本（全部先に決めたもの）。' % (len(rows), len(TRIALS), len(LINES)),
           'やり方: 前の年1年分で作って次の年で試す。1着の対数損失の差（足した後−足す前）。マイナスなら足した方が良い。', '']
    total = defaultdict(list)
    lines_res = defaultdict(lambda: defaultdict(list))
    for y in years[1:]:
        py = str(int(y) - 1)
        tr = [i for i, x in enumerate(rows) if x[0][0][:4] == py]
        te = [i for i, x in enumerate(rows) if x[0][0][:4] == y]
        if len(tr) < 2000 or len(te) < 1000:
            continue
        print('%s年で作って%s年で試し中（%d / %dレース）…' % (py, y, len(tr), len(te)))
        T = K.base_table(rows, tr)
        w0 = fit1(rows, ast, ext, tr, T, None)
        base = ll1(rows, ast, ext, te, T, w0, None)
        out.append('■ %s年で試す（作る %d / 試す %d レース）' % (y, len(tr), len(te)))
        out.append('  今の15項目: 1着の対数損失 %s' % K.dstat(base))
        for u, (name, _) in enumerate(TRIALS):
            w = fit1(rows, ast, ext, tr, T, u)
            l = ll1(rows, ast, ext, te, T, w, u)
            diff = [(d, a - b[1]) for (d, a), b in zip(l, base)]
            total[u] += diff
            out.append('  ＋%s: 差 %s　足した重み %s' % (name, K.dstat(diff), ', '.join('%.3f' % v for v in w[15:])))
        # 見送りの線（今の15項目のモデルと、ふだんの2・3着モデルで）
        M = K.train(rows, ast, tr)
        h = len(te) // 2
        for part, ids in (('前半', te[:h]), ('後半', te[h:])):
            for i in ids:
                k, r, bs, o = rows[i]
                sp = K.fnum(r.get('st_pay'))
                if not sp or 2 not in o or 3 not in o:
                    continue
                p1, P = K.race_probs(M, K.feat(r, bs, ast[i], M['T']))
                cs, unit = bet3t(p1, P)
                win = (o[1], o[2], o[3])
                rec = (unit * len(cs), sp * unit / 100 if win in cs else 0)
                for ln, th in LINES:
                    lines_res[ln][(y, part, max(p1) >= th)].append(rec)
        out.append('')
    out.append('■ 全部の年を合わせた材料の差')
    for u, (name, _) in enumerate(TRIALS):
        out.append('  %s: %s' % (name, K.dstat(total[u])))
    out.append('')
    out.append('■ 見送りの線（ふだんの買い目＝3連単フォーメーション・予算1,000円の回収率）')
    for ln, _ in LINES:
        out.append(' ' + ln)
        for key in sorted({(y, p) for (y, p, _) in lines_res[ln]}):
            on = lines_res[ln][key + (True,)]
            off = lines_res[ln][key + (False,)]
            out.append('   %s年%s  線に当たる: %s ／ 当たらない: %s' % (key[0], key[1], roi(on), roi(off)))
    out.append('')
    out.append('読み方: 材料は、全部の年で差がマイナスで、±の2倍より大きく離れているものだけ「効きそう」。')
    out.append('見送りの線は、どの年の前半・後半でも「線に当たる」方が回収が低く、最大払戻を除いても同じなら候補。')
    with open(os.path.join(out_dir, '競艇_材料のテスト.txt'), 'w', encoding='utf-8') as fp:
        fp.write('\n'.join(out) + '\n')
    print('\n'.join(out))
