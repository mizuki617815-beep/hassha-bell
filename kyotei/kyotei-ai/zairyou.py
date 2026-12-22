# -*- coding: utf-8 -*-
"""材料の追加テストと、見送りの線のテスト（kyotei-ai）。Python標準だけで動く。

やり方は先に決めておく（結果を見てから変えない）:
・1着モデル（今の15項目）に材料を1つずつ足して（まとめて足さない）、「前の年で作る→次の年で試す」を年ごとにやる
・採用の線: 試すどの年も差がマイナスで、日ごとの誤差の2倍を足しても0を超えないこと
・見送りの線は、作る期間で「温度」を決めて確率の強気すぎを直してから引く（温度は試す期間には合わせない）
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
    ('選手のその枠での1着率（場×枠の基礎率へ寄せた上振れ・下振れ）', 1),
    ('節間成績（同じ節の2連対率の上振れ・下振れ＋初日の印）', 2),
]
# 採用の線（先に決める）: 試す年がどの年も差がマイナスで、日ごとの誤差の2倍を足しても0を超えないこと
ADOPT = 2.0
LINES = [('温度で直したモデル1位の確率が75%以上', 0.75), ('温度で直したモデル1位の確率が65%以上', 0.65)]


def d_(ymd):
    return date(int(ymd[:4]), int(ymd[4:6]), int(ymd[6:]))


def extras(rows):
    """各レース・各艇の追加の材料。その日より前の成績だけを使う（先の結果を混ぜない）"""
    waku = defaultdict(lambda: [[0, 0] for _ in range(6)])   # 選手 -> 枠ごとの [出走, 1着]
    jw = defaultdict(lambda: [[0, 0, 0] for _ in range(6)])  # 場 -> 枠ごとの [出走, 1着, 2連対]
    gw = [[0, 0, 0] for _ in range(6)]
    ser = {}                                                 # 選手 -> (場, モーター番号, 最後の日, [(枠, 2連対)])
    out = []
    day, pend = None, []
    for k, r, bs, o in rows:
        if k[0] != day:
            for t, w, jcd, ymd, ch, mo in pend:
                waku[t][w][0] += 1
                waku[t][w][1] += ch == 1
                for c in (jw[jcd][w], gw[w]):
                    c[0] += 1
                    c[1] += ch == 1
                    c[2] += ch <= 2
                s0 = ser.get(t)
                # 同じ場・同じモーターで、間が3日以内なら同じ節とみなす（節の区切りがデータに無いので）
                if s0 and s0[0] == jcd and s0[1] == mo and 0 <= (d_(ymd) - d_(s0[2])).days <= 3:
                    s0[3].append((w, 1 if ch <= 2 else 0))
                    ser[t] = (jcd, mo, ymd, s0[3])
                else:
                    ser[t] = (jcd, mo, ymd, [(w, 1 if ch <= 2 else 0)])
            pend, day = [], k[0]
        today = d_(k[0])
        typ = r.get('type', '') or ''
        semi = 1.0 if ('準優' in typ or '優勝' in typ) else 0.0
        sen = 1.0 if ('選抜' in typ or '特選' in typ) else 0.0

        def rate(w, i):
            c, g = jw[k[1]][w], gw[w]
            gr = g[i] / g[0] if g[0] else (1 / 6 if i == 1 else 1 / 3)
            return (c[i] + 50 * gr) / (c[0] + 50)          # 場×枠の基礎率（薄い場は全国へ寄せる）
        X = []
        for w, b in enumerate(bs):
            t = b['toban']
            n, win = waku[t][w]
            base = rate(w, 1)
            wr = (win + 10 * base) / (n + 10) - base
            s0 = ser.get(t)
            mo = b.get('motor', '')
            if s0 and s0[0] == k[1] and s0[1] == mo and 0 < (today - d_(s0[2])).days <= 3 and s0[3]:
                dev = sum(x - rate(ww, 2) for ww, x in s0[3]) / len(s0[3])
                sec = [dev * 3, 0.0]
            else:
                sec = [0.0, 1.0]                                  # 節の初日など、材料が無い印
            X.append([[semi if w == 0 else 0.0, sen if w == 0 else 0.0], [wr * 5], sec])
            ch = b.get('chaku', '')
            if ch.isdigit():
                pend.append((t, w, k[1], k[0], int(ch), mo))
        out.append(X)
    return out


def temp_fit(pairs):
    """温度 τ を、作る期間の1着の対数損失がいちばん小さくなる値に（0.6〜1.6を0.02刻み）"""
    best = (1e9, 1.0)
    for i in range(51):
        tau = 0.6 + 0.02 * i
        ll = sum(-math.log(K.softmax([v / tau for v in sc])[y]) for sc, y in pairs) / len(pairs)
        best = min(best, (ll, tau))
    return best[1]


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


def mse(pairs):
    by = defaultdict(list)
    for d, x in pairs:
        by[d].append(x)
    dm = [sum(v) / len(v) for v in by.values()]
    m = sum(x for _, x in pairs) / len(pairs)
    v = sum((x - sum(dm) / len(dm)) ** 2 for x in dm) / max(1, len(dm) - 1)
    return m, math.sqrt(v / len(dm))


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
           'やり方: 前の年1年分で作って次の年で試す。材料は1つずつ足す。1着の対数損失の差（足した後−足す前）。マイナスなら足した方が良い。',
           '節間成績の「節」は、同じ場・同じモーター番号で、間が3日以内の出走をひとまとめにしたもの（データに節の区切りが無いため）。', '']
    total = defaultdict(list)
    peryear = defaultdict(list)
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
            peryear[u].append(mse(diff))
            out.append('  ＋%s: 差 %s　足した重み %s' % (name, K.dstat(diff), ', '.join('%.3f' % v for v in w[15:])))
        # 見送りの線（今の15項目のモデルと、ふだんの2・3着モデルで）。温度は作る期間で決める
        M = K.train(rows, ast, tr)
        sc_tr = []
        for i in tr:
            k, r, bs, o = rows[i]
            X = K.feat(r, bs, ast[i], M['T'])
            sc_tr.append(([sum(a * b for a, b in zip(M['w1'], x)) for x in X], o[1]))
        tau = temp_fit(sc_tr)
        cal_te = []
        h = len(te) // 2
        for part, ids in (('前半', te[:h]), ('後半', te[h:])):
            for i in ids:
                k, r, bs, o = rows[i]
                sp = K.fnum(r.get('st_pay'))
                if not sp or 2 not in o or 3 not in o:
                    continue
                X = K.feat(r, bs, ast[i], M['T'])
                p1, P = K.race_probs(M, X)
                sc = [sum(a * b for a, b in zip(M['w1'], x)) for x in X]
                pc = K.softmax([v / tau for v in sc])            # 温度で直した1着の確率
                cal_te.append((k[0], -math.log(pc[o[1]]) + math.log(p1[o[1]])))
                cs, unit = bet3t(p1, P)
                win = (o[1], o[2], o[3])
                rec = (unit * len(cs), sp * unit / 100 if win in cs else 0)
                for ln, th in LINES:
                    lines_res[ln][(y, part, max(pc) >= th)].append(rec)
        out.append('  温度 %.2f（1より大きいと、元の確率が強気すぎだった）。試す年で直した後−直す前の1着の対数損失: %s' % (tau, K.dstat(cal_te)))
        out.append('')
    out.append('■ 全部の年を合わせた材料の差と判定（線: どの年も差がマイナス、誤差の%.0f倍を足しても0を超えない）' % ADOPT)
    for u, (name, _) in enumerate(TRIALS):
        ok = bool(peryear[u]) and all(m + ADOPT * se < 0 for m, se in peryear[u])
        out.append('  %s: %s → %s' % (name, K.dstat(total[u]), '採用の線を満たす' if ok else '満たさない'))
    out.append('')
    out.append('■ 見送りの線（ふだんの買い目＝3連単フォーメーション・予算1,000円の回収率）')
    for ln, _ in LINES:
        out.append(' ' + ln)
        for key in sorted({(y, p) for (y, p, _) in lines_res[ln]}):
            on = lines_res[ln][key + (True,)]
            off = lines_res[ln][key + (False,)]
            sh = 100.0 * len(on) / max(1, len(on) + len(off))
            out.append('   %s年%s  線に当たる（全体の%.1f%%）: %s ／ 当たらない: %s' % (key[0], key[1], sh, roi(on), roi(off)))
    out.append('')
    out.append('読み方: 材料は、全部の年で差がマイナスで、±の2倍より大きく離れているものだけ「効きそう」。')
    out.append('見送りの線は、どの年の前半・後半でも「線に当たる」方が回収が低く、最大払戻を除いても同じなら候補。')
    with open(os.path.join(out_dir, '競艇_材料のテスト.txt'), 'w', encoding='utf-8') as fp:
        fp.write('\n'.join(out) + '\n')
    print('\n'.join(out))
