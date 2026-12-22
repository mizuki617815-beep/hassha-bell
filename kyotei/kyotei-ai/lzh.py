"""LHA(-lh5-/-lh6-/-lh7-/-lh0-) の展開。公式の競走成績・番組表(.lzh)用。
外部ソフト不要。展開後はCRC16で中身が正しいか確かめる。"""


def crc16(data):
    c = 0
    for x in data:
        c ^= x
        for _ in range(8):
            c = (c >> 1) ^ 0xA001 if c & 1 else c >> 1
    return c


def _decode(src, orig_size, dicbit):
    NC, NT, TBIT, CBIT = 510, 19, 5, 9
    NP = dicbit + 1
    PBIT = 4 if dicbit == 13 else 5
    dicsiz = 1 << dicbit
    dmask = dicsiz - 1
    out = bytearray(orig_size)
    dic = bytearray(dicsiz)
    st = {'sp': 0, 'buf': 0, 'cnt': 0}
    n_src = len(src)

    def fill():
        while st['cnt'] <= 24:
            b = src[st['sp']] if st['sp'] < n_src else 0
            st['sp'] += 1
            st['buf'] = ((st['buf'] << 8) | b) & 0xFFFFFFFF
            st['cnt'] += 8

    def getbits(n):
        if n == 0:
            return 0
        fill()
        v = (st['buf'] >> (st['cnt'] - n)) & ((1 << n) - 1)
        st['cnt'] -= n
        return v

    def make_table(nchar, lens, single=None):
        count = [0] * 17
        for i in range(nchar):
            count[lens[i]] += 1
        count[0] = 0
        first_code = [0] * 17
        first_idx = [0] * 17
        syms = []
        code = idx = 0
        for ln in range(1, 17):
            first_code[ln] = code
            first_idx[ln] = idx
            for s in range(nchar):
                if lens[s] == ln:
                    syms.append(s)
                    idx += 1
            code = (code + count[ln]) << 1
        return (count, first_code, first_idx, syms, single)

    def decode_sym(t):
        count, first_code, first_idx, syms, single = t
        if single is not None:
            return single
        fill()
        code = 0
        for ln in range(1, 17):
            code = (code << 1) | ((st['buf'] >> (st['cnt'] - ln)) & 1)
            c = count[ln]
            if c and first_code[ln] <= code < first_code[ln] + c:
                st['cnt'] -= ln
                return syms[first_idx[ln] + code - first_code[ln]]
        raise ValueError('bad code')

    def read_pt_len(nn, nbit, ispecial):
        n = getbits(nbit)
        lens = [0] * nn
        if n == 0:
            return make_table(nn, lens, getbits(nbit))
        i = 0
        while i < n:
            c = getbits(3)
            if c == 7:
                while getbits(1):
                    c += 1
            lens[i] = c
            i += 1
            if i == ispecial:
                z = getbits(2)
                while z > 0:
                    lens[i] = 0
                    i += 1
                    z -= 1
        return make_table(nn, lens)

    def read_c_len(pt):
        n = getbits(CBIT)
        lens = [0] * NC
        if n == 0:
            return make_table(NC, lens, getbits(CBIT))
        i = 0
        while i < n:
            c = decode_sym(pt)
            if c <= 2:
                if c == 0:
                    c = 1
                elif c == 1:
                    c = getbits(4) + 3
                else:
                    c = getbits(CBIT) + 20
                for _ in range(c):
                    lens[i] = 0
                    i += 1
            else:
                lens[i] = c - 2
                i += 1
        return make_table(NC, lens)

    blocksize = 0
    ct = pt = None
    op = dp = 0
    while op < orig_size:
        if blocksize == 0:
            blocksize = getbits(16)
            tt = read_pt_len(NT, TBIT, 3)
            ct = read_c_len(tt)
            pt = read_pt_len(NP, PBIT, -1)
        blocksize -= 1
        c = decode_sym(ct)
        if c < 256:
            dic[dp] = c
            dp = (dp + 1) & dmask
            out[op] = c
            op += 1
        else:
            ln = c - 253
            j = decode_sym(pt)
            if j > 1:
                j = (1 << (j - 1)) + getbits(j - 1)
            frm = (dp - j - 1) & dmask
            for _ in range(ln):
                if op >= orig_size:
                    break
                ch = dic[frm]
                dic[dp] = ch
                dp = (dp + 1) & dmask
                frm = (frm + 1) & dmask
                out[op] = ch
                op += 1
    return bytes(out)


def extract(buf):
    """[(名前, 中身bytes, CRCが合ったか)] を返す"""
    b = buf
    out = []
    p = 0

    def u16(i):
        return b[i] | (b[i + 1] << 8)

    def u32(i):
        return b[i] | (b[i + 1] << 8) | (b[i + 2] << 16) | (b[i + 3] << 24)

    while p + 21 < len(b) and b[p] != 0:
        method = bytes(b[p + 2:p + 7]).decode('ascii', 'replace')
        packed = u32(p + 7)
        orig = u32(p + 11)
        level = b[p + 20]
        name = ''
        if level in (0, 1):
            hs = b[p]
            nl = b[p + 21]
            name = bytes(b[p + 22:p + 22 + nl]).decode('cp932', 'replace')
            crc = u16(p + 22 + nl)
            q = p + hs + 2
            if level == 1:
                ext = u16(q - 2)
                while ext > 0:
                    if b[q] == 1:
                        name = bytes(b[q + 1:q + ext - 2]).decode('cp932', 'replace')
                    packed -= ext
                    nx = u16(q + ext - 2)
                    q += ext
                    ext = nx
            data = b[q:q + packed]
            p = q + packed
        elif level == 2:
            hs = u16(p)
            crc = u16(p + 21)
            q = p + 24
            ext = u16(q)
            q += 2
            while ext > 0:
                if b[q] == 1:
                    name = bytes(b[q + 1:q + ext - 2]).decode('cp932', 'replace')
                nx = u16(q + ext - 2)
                q += ext
                ext = nx
            data = b[p + hs:p + hs + packed]
            p = p + hs + packed
        else:
            break
        if method == '-lh0-':
            dec = bytes(data)
        elif method in ('-lh5-', '-lh6-', '-lh7-'):
            dec = _decode(data, orig, {'-lh5-': 13, '-lh6-': 15, '-lh7-': 16}[method])
        else:
            continue
        out.append((name, dec, crc16(dec) == crc))
    return out
