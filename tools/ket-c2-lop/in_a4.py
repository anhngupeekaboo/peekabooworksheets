"""Tài liệu in KET C2 Prepare Day 16-20 (ket-c-2026-in/dayNN/): đề Test 1, Dictation Test 1, đề Test 2, Handout Test 2, đáp án.
Day 21-25: đề Test 5, Handout Writing và Dictation Test 4, đáp án (dữ liệu: in_test5.py).
python3 tools/ket-c2-lop/in_a4.py [16 17 ...]
Chữ Test 1 lấy từ build16.py … build20.py, Handout Test 2 từ test2.json, đề Test 2 từ in_de.py.
Mỗi tài liệu là một dãy khối, trình duyệt đo và xếp vào các trang A4, rồi ghi HTML tĩnh + PDF (đóng logo chìm)."""
import json, re, subprocess, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
OUT = ROOT / 'ket-c-2026-in'
sys.path.insert(0, str(HERE)); sys.path.insert(0, str(ROOT / 'tools'))
from in_a4_khoi import *
from in_de import DE, GAP
import in_test5
for _n, _d in in_test5.de().items(): DE[_n] = {5: _d}
phan = lambda n: (n - 16) % 5 + 1
T2 = json.load(open(HERE / 'test2.json', encoding='utf-8'))


def test(n, no):
    """các khối của đề Test no, Day n"""
    D = DE[n][no]; r = []
    r += D['r']; r += D['l']
    return r


def tudien(v):
    return [b('<table class="vt"><tr><th>#</th><th>Word</th><th>Meaning</th><th>Nghĩa tiếng Việt</th></tr></table>', 'nt', k=1)] + [
        b(f'<table class="vt"><tr class="{"" if i % 2 else "z"}"><td>{i}</td><td><b>{w}</b></td><td>{e}</td><td>{vi}</td></tr></table>', 'nt') for i, (w, e, vi) in enumerate(v, 1)]


def tn(q, sau=''):
    dai = max(sum(len(re.sub('<.*?>', '', y)) for y in x['o']) for x in q)
    c = 'row' if dai < 62 else ''
    return [cau(i, re.sub(r'_{5,}', '<s class="bl"></s>', x['q']), x['o'], c) for i, x in enumerate(q, 1)]


def handout(n):
    h = T2[str(n)]; g = GAP[n]
    r = [dau('h', 'Exercise 1', 'Vocabulary')] + tudien(h['v'])
    if 'P' in h:
        r.append(dau('h', 'Exercise 2', 'Post-reading · My Organic Garden', 'Read each paragraph. Choose A, B or C.', br=1)); i = 0
        for j, p in enumerate(h['P'], 1):
            r.append(b(f'<div class="txt"><b>Paragraph {j}</b><p>{p["p"]}</p></div>', k=1))
            for q in p['q']: i += 1; r.append(cau(i, q['q'], q['o']))
    elif 'g' in h:
        r.append(dau('h', 'Exercise 2', 'Pre-reading · Grammar', br=1))
        r += [b('<table class="gt">' + ''.join(f'<tr><th>{a}</th><td>{c.split(" Ex: ")[0]}<br><i>{c.split(" Ex: ")[1]}</i></td></tr>' for a, c in h['g']) + '</table>')]
        r.append(b('<p class="ins">Choose A, B, C or D.</p>', k=1)); r += tn(h['q'])
    elif 'h' in h['q'][0]:
        r.append(dau('h', 'Exercise 2', 'Post-reading · English to Vietnamese', 'Read each notice or message again. Choose the correct Vietnamese translation of the answer.', br=1))
        r += [b(f'<span class="n">{i}</span><div><div class="txt sm"><b>{x["h"]}</b><p>{x["n"]}</p></div><p class="q">{x["q"]}</p>{opt(x["o"])}</div>', 'cq') for i, x in enumerate(h['q'], 1)]
    else:
        r.append(dau('h', 'Exercise 2', 'Pre-reading · Synonyms and paraphrase', 'Choose the words from the text with the closest meaning.', br=1)); r += tn(h['q'])
    r.append(dau('h', 'Exercise 3', 'Post-listening · Dictation', g['lenh'], br=1))
    return r + dictation(g['seg'], g['bank'], g['ten'])


def bangkey(ten, k): return b(f'<h4>{ten}</h4><div class="ks">' + ''.join(f'<span><b>{a}</b>{v}</span>' for a, v in k) + '</div>', 'kb')


def dapan(n):
    if n > 20:
        return [dau('k', 'Test 5', f'Reading and Listening Part {phan(n)}'), bangkey('Reading', DE[n][5]['kr']), bangkey('Listening', DE[n][5]['kl'])]
    h = T2[str(n)]; r = []
    for no in (1, 2):
        D = DE[n][no]
        r += [dau('k', f'Test {no}', f'Reading and Listening Part {n - 15}', br=no == 2)]
        r += [bangkey('Reading', D['kr']), bangkey('Listening', D['kl'])]
        if no == 2:
            r += [bangkey('Handout · Exercise 2', [(i, k) for i, k in enumerate(h['k'], 1)])]
        d = DE[n]['d'] if no == 1 else GAP[n]
        r += [dau('k', 'Dictation', f'Test {no}')] + dictation(d['seg'], d['bank'], d['ten'], 1)
    if h.get('ex'):
        r += [dau('k', 'Test 2', 'Handout · Exercise 2 · Giải thích')] + [b(f'<p class="gx"><b>{i} {k}</b> {e}</p>') for i, (k, e) in enumerate(zip(h['k'], h['ex']), 1)]
    return r


def tailieu(n):
    p = phan(n)
    ten = f'Reading and Listening Part {p}'
    diem = lambda no: f'<span>Reading <s></s>/{len(DE[n][no]["kr"])}</span><span>Listening <s></s>/{len(DE[n][no]["kl"])}</span>'
    if n > 20:
        return [
            dict(f='de-test-5', t='Đề Test 5', s=ten, pill='TEST 5', h1='Test 5', b=test(n, 5), sc=diem(5), a='5'),
            dict(f='dap-an', t='Đáp án Test 5', s=ten, pill='KEY', h1='Answer key', b=dapan(n), sc=None, a='')]
    d = DE[n]['d']
    return [
        dict(f='de-test-1', t='Đề Test 1', s=ten, pill='TEST 1', h1='Test 1', b=test(n, 1), sc=diem(1), a='1'),
        dict(f='dictation-test-1', t='Dictation Test 1', s=f'Listening Part {p} · {len(d["bank"])} từ', pill='TEST 1', h1='Dictation · Test 1', b=[dau('h', 'Dictation', f'Listening Part {p}', d['lenh'])] + dictation(d['seg'], d['bank'], d['ten']), sc=f'<span>Score <s></s>/{len(d["bank"])}</span>', a='1'),
        dict(f='de-test-2', t='Đề Test 2', s=ten, pill='TEST 2', h1='Test 2', b=test(n, 2), sc=diem(2), a='2'),
        dict(f='handout-test-2', t='Handout Test 2', s='Vocabulary · Quiz · Dictation', pill='TEST 2', h1='Handout · Test 2', b=handout(n), sc='', a='2'),
        dict(f='dap-an', t='Đáp án', s='Test 1 · Test 2 · Handout · Dictation', pill='KEY', h1='Answer key', b=dapan(n), sc=None, a='')]


CSS = (HERE / 'in_a4.css').read_text(encoding='utf-8')
PACK = r'''([hd,ft])=>{const src=[...document.querySelectorAll('#src>.b')],box=document.getElementById('pgs');let pg,bd;
const moi=()=>{const i=box.children.length;box.insertAdjacentHTML('beforeend','<section class="pg">'+(i?hd[1]:hd[0])+'<div class="bd"></div>'+ft+'</section>');pg=box.lastChild;bd=pg.querySelector('.bd')};
const tran=()=>bd.scrollHeight>bd.clientHeight+1;moi();
for(const e of src){if(e.dataset.br!==undefined&&bd.children.length)moi();bd.append(e);
 if(tran()&&bd.children.length>1){const g=[e];let p=e.previousElementSibling;while(p&&p.dataset.k!==undefined){g.unshift(p);p=p.previousElementSibling}
  if(p||g.length<bd.children.length){moi();g.forEach(x=>bd.append(x))}}
 if(tran())console.error('TRAN '+e.textContent.slice(0,60))}
document.getElementById('src').remove();const P=[...box.children];P.forEach((x,i)=>x.querySelector('.no').textContent=(i+1)+' / '+P.length);return P.length}'''


def dung(days):
    from playwright.sync_api import sync_playwright
    from pdf_watermark import mark
    import shutil
    with sync_playwright() as pw:
        br = pw.chromium.launch(executable_path='/opt/pw-browsers/chromium'); pdfs = []
        for n in days:
            for x in tailieu(n):
                d = OUT / f'day{n}' / x['f']; d.mkdir(parents=True, exist_ok=True)
                pdf = f'Peekaboo_KET-C2_Day{n}_{x["f"]}.pdf'
                lg = '<img src="../../../assets/home/logo.png" alt="Peekaboo">'
                hd1 = f'<header class="hd">{lg}<div><small>KET C2 · DAY {n}</small><h1>{x["h1"]}</h1><p>{x["s"] if x["f"] != "dap-an" else "Reading and Listening Part " + str(phan(n))}</p></div><em>{x["pill"]}</em></header>' + ('' if x['sc'] is None else f'<div class="inf"><span class="w">Name <s></s></span><span>Class <s></s></span><span>Date <s></s></span>{x["sc"]}</div>')
                hd2 = f'<header class="hd sm">{lg}<div><small>KET C2 · DAY {n} · {x["h1"]}</small></div><em>{x["pill"]}</em></header>'
                ft = '<footer class="ft"><span>PEEKABOO ENGLISH CENTER · Hotline 0888 545 159</span><span class="no"></span></footer>'
                s = f'''<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>{x["t"]} · KET C2 Day {n} · PEEKABOO</title><link rel="icon" href="../../../prepare-2026/assets/logo-icon.png">
<link rel="stylesheet" href="../../in.css"><script src="../../../assign/print-lock.js"></script></head><body>
<nav class="bar"><a href="../">← Day {n}</a><a class="dl" href="{pdf}" download>⬇ Tải PDF</a><button onclick="print()">🖨️ In</button></nav>
<main id="pgs"></main><div id="src">{"".join(x["b"])}</div>
</body></html>'''
                f = d / 'index.html'; f.write_text(s, encoding='utf-8')
                pg = br.new_page(viewport=dict(width=900, height=1200)); loi = []
                pg.on('console', lambda m: m.type == 'error' and loi.append(m.text)); pg.on('requestfailed', lambda r: loi.append(r.url))
                pg.route('**/print-lock.js', lambda r: r.fulfill(body='', content_type='text/javascript'))
                so = {}
                for gon in ('', 'gon', ''):      # chữ gọn lại nếu nhờ vậy bớt được trang giấy
                    if len(so) == 2 and so['gon'] < so['']: break
                    if gon == '' and len(so) == 2 or len(so) < 2:
                        loi.clear(); pg.goto(f.as_uri()); pg.evaluate('document.fonts.ready'); pg.wait_for_load_state('networkidle')
                        pg.evaluate('c=>{document.getElementById("pgs").className=c}', (gon + (" de" if x["f"][:2] == "de" else "")).strip())
                        k = so[gon] = pg.evaluate(PACK, [[hd1, hd2], ft])
                c = pg.evaluate('document.getElementById("pgs").className')
                pg.evaluate('Promise.all([...document.images].map(i=>i.decode().catch(()=>console.error("ANH "+i.src))))')
                bad = pg.evaluate('''[...document.querySelectorAll('.bd *')].filter(e=>{const p=e.closest('.bd').getBoundingClientRect(),r=e.getBoundingClientRect();return r.right>p.right+2||r.bottom>p.bottom+2}).slice(0,3).map(e=>e.outerHTML.slice(0,90))''')
                m = pg.evaluate("document.getElementById('pgs').innerHTML")
                f.write_text(re.sub(r'<main id="pgs"></main>.*?</div>\n</body>', lambda _: f'<main id="pgs" class="{c}">{m}</main>\n</body>', s, flags=re.S), encoding='utf-8')
                pg.pdf(path=str(d / pdf), prefer_css_page_size=True, print_background=True); mark(str(d / pdf)); pg.close()
                print(n, x['f'], k, 'trang', c, loi, bad)
            hub(n)
        br.close()


def hub(n):
    X = tailieu(n)
    row = lambda i, x, boo: f'<div class="ls ws-row"><img src="../../theme/boo/{boo}.png" alt=""><div><span>{x["t"]}</span><small>{x["s"]}</small></div><p><a href="{x["f"]}/">Xem, in</a><a class="p" href="{x["f"]}/Peekaboo_KET-C2_Day{n}_{x["f"]}.pdf" download>PDF</a></p></div>'
    au = lambda t, src: f'<div class="ls ws-row au"><img src="../../theme/boo/listen.png" alt=""><div><span>{t}</span><audio controls preload="none" src="{src}"></audio></div></div>'
    if n > 20:
        pdf = lambda f, t, boo, m: f'<div class="ls ws-row"><img src="../../theme/boo/{boo}.png" alt=""><div><span>{t}</span><small>{m}</small></div><p><a class="p" href="{f}/Peekaboo_KET-C2_Day{n}_{f}.pdf" download>PDF</a></p></div>'
        than = '\n'.join(['<h2 class="ws-h">Handout Test 5</h2>', row(1, X[0], 'read'), au('File nghe Test 5', f'../../ket-c-2026-day{n}-test5/audio/full.mp3'), '<h2 class="ws-h">Handout Writing và Dictation</h2>']
                         + [pdf(f'handout-{h}', f'Handout {h}', 'gram' if h == 3 else 'read', t) for h, t in in_test5.WORD[n]]
                         + ['<h2 class="ws-h">Giáo viên</h2>', row(2, X[1], 'match'), pdf('dap-an-handout', 'Đáp án Handout', 'match', 'Dictation và bài mẫu Writing')])
    else:
        than = f'''<h2 class="ws-h">Test 1</h2>
{row(1, X[0], 'read')}
{row(2, X[1], 'gram')}
{au('File nghe Test 1', f'../../ket-c-2026-day{n}-lop/audio/full.mp3')}
<h2 class="ws-h">Test 2</h2>
{row(3, X[2], 'read')}
{row(4, X[3], 'gram')}
{au('File nghe Test 2', 'test-2.mp3')}
<h2 class="ws-h">Giáo viên</h2>
{row(5, X[4], 'match')}'''
    s = f'''<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>KET C 2026 · Day {n} · Tài liệu in · PEEKABOO</title><link rel="icon" href="../../prepare-2026/assets/logo-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../../theme/ws.css?v=1">
<style>.y26{{display:inline-block;margin-left:8px;background:#8b8f9c;color:#fff;border-radius:99px;padding:3px 12px;font:800 14px Nunito,sans-serif;vertical-align:middle}}.ws-main .ws-row{{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px}}.ws-main .ws-row>div{{flex:1 1 150px;min-width:0}}.ws-row p{{display:flex;gap:8px;margin:0 0 0 auto}}.ws-row p a{{font:800 15px/1 Nunito,sans-serif;padding:12px 16px;border-radius:99px;border:2px solid #17977a;color:#0f6e59;background:#fff;text-decoration:none;white-space:nowrap}}.ws-row p a.p{{background:#17977a;color:#fff}}.au audio{{display:block;width:min(420px,100%);margin-top:6px}}.au>div{{flex:1}}</style></head>
<body class="ws"><header class="ws-top"><div class="ws-in"><div class="ws-bar"><a class="ws-logo" href="../../"><img src="../../assets/home/logo.png" alt="Peekaboo English Center"></a></div>
<div class="ws-hero"><div class="ws-txt"><span class="ws-pill">KET C · DAY {n}</span><span class="y26">2026</span><h1>Day {n} · Tài liệu in</h1><p>Reading and Listening Part {phan(n)}</p></div><img class="ws-boo" src="../../theme/boo/ket.png" alt=""></div></div></header>
<main class="ws-in ws-main">
{than}
<p class="ws-foot">PEEKABOO ENGLISH CENTER · Hotline 0888 545 159</p>
</main><script src="../../lookup/lookup.js" defer></script></body></html>'''
    (OUT / f'day{n}/index.html').write_text(s, encoding='utf-8')


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True); (OUT / 'in.css').write_text(CSS, encoding='utf-8')
    ngay = [int(x) for x in sys.argv[1:]] or list(range(16, 26))
    if max(ngay) > 20: in_test5.word(OUT)
    dung(ngay)
