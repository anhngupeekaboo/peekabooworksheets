"""Handout Test 2 cho KET C 2026 Day 16–20 (ket-c-2026-day16-test2 … day20-test2). Chữ và khóa lấy từ in_de.py và test2.json, cùng nguồn với bài in.
python3 test2.py <thư mục Track 6.mp3…10.mp3>"""
from de_web import *
import de_web
from in_de import DE, GAP
TK = Path(sys.argv[1]); H = json.load(open(HERE / 'test2.json', encoding='utf-8')); ANH = ROOT / 'ket-c-2026-in/img'
mm = lambda s: s.replace('font-family="Nun"', 'font-family="Nunito"').replace('font-family="Baloo"', 'font-family="Baloo 2"').replace(' Nun', ' Nunito,sans-serif').replace(' Baloo', ' Baloo,sans-serif')
de_web.CSS = de_web.CSS.replace('</style>', '.pr-ntc .em{border:1px solid #aebbd4;border-radius:8px;overflow:hidden;background:#fff}.pr-ntc .em h5{margin:0;background:#2f64c0;color:#fff;padding:8px 12px}.pr-ntc .em dl{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;margin:0;padding:9px 12px;border-bottom:1px solid #d5dce9}.pr-ntc .em dt{font-weight:800;color:#555c6b}.pr-ntc .em dd{margin:0}.pr-ntc .em p{padding:0 12px;margin:9px 0}.pr-ntc .msg{background:#e3f6d3;border:1px solid #b9dc9d;border-radius:18px 18px 0 18px;padding:14px 18px 10px}.pr-ntc .msg svg{display:block;margin:4px 0 0 auto;width:19px}.pr-ntc .sg{width:auto!important;text-align:center;font:800 1.15em/1.3 "Baloo 2",sans-serif;padding:18px;border-radius:8px}.pr-ntc>svg{display:block;width:100%!important;height:auto}.gt{width:100%;border-collapse:collapse}.gt th,.gt td{border:1px solid #cfd8ea;padding:7px 10px;text-align:left;vertical-align:top}.nguoi{height:calc(96px*var(--z,1));border-radius:12px;display:block;margin:4px 0}</style>')
key = lambda n, w: [k for _, k in DE[n][2]['k' + w]]
so = lambda qs, a: [dict(q, no=i) for i, q in enumerate(qs, a)]


# đề lấy từ chính in_de.py để web và bài in không lệch nhau; thay các hàm dựng khối bằng hàm ghi để lấy dữ liệu thô
GHI = {}
def _nap():
    s = (HERE / 'in_de.py').read_text(encoding='utf-8'); g = {'__name__': 'x', '__file__': str(HERE / 'in_de.py')}
    a, b = s.split('# ---------- Test 1\n')[0], s.split('# ---------- Test 2\n')[1]
    exec(a, g)
    for f in ('R1', 'L1', 'R2', 'L2', 'R3', 'L3', 'R4', 'L4', 'R5', 'L5'): g[f] = lambda *x, _f=f: (_f, *x)
    g['ten'] = lambda n: ''
    exec(b, g)
    for n in g['DE']: GHI[n] = g['DE'][n][2]
    GHI['BIEN2'] = g['BIEN2']
_nap()


def hinh(out, L):
    """tranh chọn Listening Part 1: file webp có sẵn hoặc SVG chụp thành webp"""
    from playwright.sync_api import sync_playwright
    from PIL import Image
    import io
    (out / 'img').mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/opt/pw-browsers/chromium'); g = b.new_page(device_scale_factor=2)
        for i, h in enumerate(L, 1):
            for l, x in zip('abc', h):
                f = re.search(r'img/(\w+)\.webp', x)
                if f: shutil.copy(ANH / f'{f[1]}.webp', out / f'img/l{i}{l}.webp'); continue
                g.set_content(f'<body style="margin:0"><div id="a" style="width:200px">{x}</div>')
                Image.open(io.BytesIO(g.locator('#a').screenshot())).convert('RGB').save(out / f'img/l{i}{l}.webp', quality=88)
        b.close()


def sach(n, giua):
    h = H[str(n)]; g = GAP[n]
    return tuvung(h['v']) + giua + [chep(g['seg'], g['bank'])]


def tn(h, ten, tag, rub, pre=''):
    q = [M(re.sub(r'_{5,}', '____', x['q']), x['o'], k, **({'ex': h['ex'][i]} if h.get('ex') else {})) for i, (x, k) in enumerate(zip(h['q'], h['k'], strict=True))]
    return dict(t=ten, tag=tag, boo='gram', sm=f'Quiz · {len(q)} câu', rub=rub, S=dict(kind='mix', qs=q), pre=pre)


bangnp = lambda g: '<div class="pr-note"><table class="gt">' + ''.join(f'<tr><th>{a}</th><td>{c.split(" Ex: ")[0]}<br><i>{c.split(" Ex: ")[1]}</i></td></tr>' for a, c in g) + '</table></div>'
F = lambda n: f'ket-c-2026-day{n}-test2'
def lam(n, title, P): shutil.rmtree(ROOT / F(n) / 'bai-1', ignore_errors=True); dung(F(n), n, ' · Test 2', title, P)
chon = [int(x) for x in sys.argv[2:]] or [16, 17, 18, 19, 20]

if 16 in chon:
    d = GHI[16]; out = ROOT / F(16); h = H['16']; hinh(out, d['l'][2])
    cat(TK / '6.mp3', out, [(25, 44), (78, 99.5), (136.2, 156), (190.8, 209), (243.9, 262)])
    lam(16, 'KET Test 2 · Reading & Listening Part 1', sach(16, [
        doc('Reading Part 1 · KET Test 2', [M(q, o, a, n=mm(b)) for b, (q, o), a in zip(GHI['BIEN2'], d['r'][2], key(16, 'r'), strict=True)]),
        doc('Post-reading · English to Vietnamese', [M(x['q'], x['o'], k, n=f'<b>{x["h"]}</b><br>{x["n"]}') for x, k in zip(h['q'], h['k'], strict=True)], tag='Post-reading', sm='Quiz', rub='Read each notice or message again. Choose the correct Vietnamese translation of the answer.'),
        nghe('Listening Part 1 · KET Test 2', [M(q, ['', '', ''], a) for q, a in zip(d['l'][1], key(16, 'l'), strict=True)], GAP[16]['seg'], 'Conversation', rub=RUB['p'], ab=True)]))
if 17 in chon:
    d = GHI[17]; out = ROOT / F(17); _, TEN, anh, qs, tieu, van = d['r']; (out / 'img').mkdir(parents=True, exist_ok=True)
    for a in anh: shutil.copy(ANH / f'{a}.webp', out / 'img')
    cat(TK / '7.mp3', out, [(40, 55.0), (55.0, 66.4), (66.4, 83.5), (83.5, 102.3), (102.3, 114.6)])
    alt = {'17th': '17th|17|17th July|17 July|seventeenth', 'dancing': 'dancing', '15': '15|fifteen', 'museums': 'museums', '139': '139|£139|139 pounds'}
    rows = d['l'][3]; q2 = [dict(t='gap', no=i, q=f'{a}: ' + v.replace('[[x]]', f'[[{alt[k]}]]')) for i, ((a, v), k) in enumerate(zip([r for r in rows if '[[x]]' in r[1]], key(17, 'l'), strict=True), 6)]
    lam(17, 'KET Test 2 · Reading & Listening Part 2', sach(17, [
        tn(H['17'], 'Pre-reading · Synonyms and paraphrase', 'Pre-reading', 'Choose the words from the text with the closest meaning.'),
        doc('Reading Part 2 · KET Test 2', so([M(q, TEN, a) for q, a in zip(qs, key(17, 'r'), strict=True)], 7), [f'<b>{t.upper()}</b><img class="nguoi" src="../img/{a}.webp" alt="{t}">{v}' for t, a, v in zip(TEN, anh, van)], tieude=tieu, split=True),
        nghe('Listening Part 2 · KET Test 2', q2, GAP[17]['seg'], rub='For each question, write the correct answer in the gap. Write one word or a number or a date or a time.', pre=f'<div class="pr-note">{d["l"][1]}<br><b>{d["l"][2]}</b> · {rows[0][0]}: {rows[0][1]}</div>')]))
if 18 in chon:
    d = GHI[18]; out = ROOT / F(18); _, ten, by, van, anh, qs = d['r']; P = H['18']['P']; k = iter(H['18']['k'])
    cat(TK / '8.mp3', out, [(43.8, 67.9), (67.9, 89.8), (89.8, 123.4)], .05)
    lam(18, 'KET Test 2 · Reading & Listening Part 3', sach(18, [
        doc('Reading Part 3 · KET Test 2', so(de(qs, key(18, 'r')), 14), van, tieude=f'{ten} · {by}', split=True),
        doc('Post-reading · My Organic Garden', [M((f'<b>Paragraph {j}</b><br>' if not i else '') + x['q'], x['o'], next(k)) for j, p in enumerate(P, 1) for i, x in enumerate(p['q'])], [f'<b>Paragraph {j}</b><br>{p["p"]}' for j, p in enumerate(P, 1)], tag='Post-reading', sm='Quiz', rub='Read each paragraph. Choose A, B or C.', split=True),
        nghe('Listening Part 3 · KET Test 2', so(de(d['l'][2], key(18, 'l')), 11), GAP[18]['seg'], rub=d['l'][1] + ' ' + RUB['r'])]))
if 19 in chon:
    d = GHI[19]; out = ROOT / F(19); _, ten, van, o, _x = d['r']
    cat(TK / '9.mp3', out, [(27, 50.5), (95.3, 117), (158.6, 186), (234.8, 257.5), (299.7, 321.5)])
    lam(19, 'KET Test 2 · Reading & Listening Part 4', sach(19, [
        tn(H['19'], 'Pre-reading · Grammar', 'Pre-reading', 'Choose A, B, C or D.', bangnp(H['19']['g'])),
        doc('Reading Part 4 · KET Test 2', so([M('', x, a) for x, a in zip(o, key(19, 'r'), strict=True)], 19), van, tieude=ten, split=True),
        nghe('Listening Part 4 · KET Test 2', so(de(d['l'][1], key(19, 'l')), 16), GAP[19]['seg'], 'Question')]))
if 20 in chon:
    d = GHI[20]; out = ROOT / F(20); _, vd, f, t, van = d['r']; k = iter(key(20, 'r'))
    v = [re.sub(r'<span class="gap"><sup>0</sup><s></s></span>', f'<u>{vd}</u>', x) for x in van]; v = [re.sub(r'\[\[x\]\]', lambda _: f'[[{next(k)}]]', x) for x in v]
    cat(TK / '10.mp3', out, [(42.6, 65.5), (65.5, 83.4), (83.4, 97.4)])
    _, intro, ex, exk, ng, cot, o = d['l']
    lam(20, 'KET Test 2 · Reading & Listening Part 5', sach(20, [
        tn(H['20'], 'Pre-reading · Grammar', 'Pre-reading', 'Choose A, B, C or D.', bangnp(H['20']['g'])),
        doc('Reading Part 5 · KET Test 2', [], [f'<b>From:</b> {f}<br><b>To:</b> {t}'] + v, rub=f'For each question, write the correct answer. Write ONE word for each gap. Example: (0) {vd}', tieude='EMAIL', n=6),
        nghe('Listening Part 5 · KET Test 2', so([M(x, o, a) for x, a in zip(ng, key(20, 'l'), strict=True)], 21), GAP[20]['seg'], rub=f'{intro} Example: {ex} – {exk} {o["ABCDEFGH".index(exk)]}')]))
