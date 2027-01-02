"""Dữ liệu bản in Day 21-25: đề Test 5 đọc từ trang handout online ket-c-2026-dayNN-test5/, Handout Writing và Dictation Test 4 đọc từ file Word."""
import json, re, shutil, subprocess, sys, tempfile, zipfile
from pathlib import Path
HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE)); sys.path.insert(0, str(ROOT / 'tools'))
import in_de
from in_de import R1, L1, R2, L2, R3, L3, R4, L4, R5, L5, im, so, kc, qo


def web(n, bai):
    t = (ROOT / f'ket-c-2026-day{n}-test5/bai-{bai}/index.html').read_text(encoding='utf-8')
    return json.JSONDecoder().raw_decode(t, t.index('PR.run(') + 7)[0]


anh = lambda n, f: f'../../ket-c-2026-day{n}-test5/img/{f}'
chu = lambda p: re.sub(r'<b>[A-Z]+</b>|<img[^>]*>', '', p)
van = lambda d: [x for x in d['pas'] if not x.startswith('<img')]
cho = lambda s: re.findall(r'\[\[([^\]]+)\]\]', s)


def de():
    D = {}
    r, l = web(21, 1)['qs'], web(21, 2)['qs']
    D[21] = dict(r=R1([f'<img src="{in_de.IM}{anh(21, f"n{i}")}.webp" alt="" style="max-width:62mm;max-height:58mm">' for i in range(1, 7)], qo(r)), kr=so(1, kc(r)),
                 l=L1([x['q'] for x in l], [[im(anh(21, f'l{i}{c}')) for c in 'abc'] for i in range(1, 6)]), kl=so(1, kc(l)))
    d, l = web(22, 1), web(22, 2)['qs']
    rows = [('Last year’s photos about', '<i>travel</i>')] + [(x['q'].split(': ')[0], '[[x]]') for x in l]
    D[22] = dict(r=R2(d['qs'][0]['o'], [anh(22, i) for i in (1, 2, 3)], [x['q'] for x in d['qs']], d['title'], [chu(x) for x in d['pas']]), kr=so(7, kc(d['qs'])),
                 l=L2('You will hear a teacher telling some boys and girls about a photo competition.', 'PHOTO COMPETITION', rows, anh(22, 7)), kl=so(6, [cho(x['q'])[0].split('|')[0] for x in l]))
    d, l = web(23, 1), web(23, 2)['qs']; ten, by = d['title'].split(' · ')
    D[23] = dict(r=R3(ten, by, van(d), anh(23, 1), qo(d['qs'])), kr=so(14, kc(d['qs'])), l=L3('You will hear Monica and her friend Jonathan talking about a holiday.', qo(l)), kl=so(11, kc(l)))
    d, l = web(24, 1), web(24, 2)['qs']
    D[24] = dict(r=R4(d['title'], van(d), [x['o'] for x in d['qs']], anh(24, 1)), kr=so(19, kc(d['qs'])), l=L4(qo(l)), kl=so(16, kc(l)))
    d, l = web(25, 1), web(25, 2)['qs']; v = van(d); f, t = re.findall(r'</b> (\w+)', v[0])
    k = [x.replace('|', ' / ') for x in cho(' '.join(v))]
    thu = [x.replace('<u>from</u>', '<span class="gap"><sup>0</sup><s></s></span>') for x in v[1:]]
    D[25] = dict(r=R5('from', f, t, thu) + [in_de.b(im(anh(25, 1), 'wide" style="height:62mm'))], kr=so(25, k),
                 l=L5('You will hear Sam talking to his father about school subjects. Which subject does each of his classmates like?', 'Sam', 'C', [x['q'] for x in l], 'Subjects', l[0]['o']), kl=so(21, kc(l)))
    for n in (23, 24, 25):   # ảnh hiện trọn, không cắt mất đầu người
        D[n]['r'] = [x.replace('class="wide" style="', 'class="wide" style="object-fit:contain;border:0;') for x in D[n]['r']]
    return D


# ---------- Handout Word → PDF
WORD = {21: [(1, 'Writing Part 6 · Test 1'), (2, 'Test 4 · Reading and Listening Part 1'), (3, 'Dictation · Test 4')],
        22: [(1, 'Writing Part 7 · Test 1'), (3, 'Dictation · Test 4')], 23: [(1, 'Writing Part 6 · Test 2'), (3, 'Dictation · Test 4')],
        24: [(1, 'Writing Part 7 · Test 2'), (3, 'Dictation · Test 4')], 25: [(1, 'Writing Part 6 and 7 · Test 3'), (3, 'Dictation · Test 4')]}


def word(out):
    """mỗi handout một PDF cho học sinh; các trang đáp án gom vào một PDF riêng cho giáo viên"""
    import docx
    from pypdf import PdfReader, PdfWriter
    from pdf_watermark import mark
    tam = Path(tempfile.mkdtemp())
    for n, ds in WORD.items():
        for h, _ in ds:
            f, = (ROOT / (f'ket-c-2026-day21-lop' if n == 21 else f'ket-c-day{n}') / 'handouts').glob(f'*Handout-{h}_*.docx')
            with zipfile.ZipFile(f) as a, zipfile.ZipFile(tam / f'{n}-{h}.docx', 'w', zipfile.ZIP_DEFLATED) as z:
                for i in a.namelist():
                    s = a.read(i)
                    if re.match(r'word/header\d*\.xml', i):   # bỏ chữ PEEKABOO chìm cũ, thay bằng logo
                        s = re.sub(r'<w:r\b(?:(?!</w:r>).)*?<(?:w:pict|w:drawing|mc:AlternateContent)\b.*?</(?:w:pict|w:drawing|mc:AlternateContent)>\s*</w:r>', '', s.decode(), flags=re.S).encode()
                    if i == 'word/document.xml' and n >= 23:   # lề trên dưới gọn lại để dòng cuối không rớt sang trang mới
                        s = re.sub(r'(<w:pgMar\b[^>]*?)w:top="\d+"', r'\1w:top="480"', re.sub(r'(<w:pgMar\b[^>]*?)w:bottom="\d+"', r'\1w:bottom="400"', s.decode())).encode()
                    z.writestr(i, s)
            if h == 1 and n in (23, 24):   # bớt 3-5 dòng kẻ để bài viết nằm gọn một trang
                x = docx.Document(tam / f'{n}-{h}.docx')
                for q in [q for q in x.paragraphs if re.fullmatch('…{20,}', q.text.strip())][-3 if n == 23 else -5:]: q._p.getparent().remove(q._p)
                for c in (c for t in x.tables for r in t.rows for c in r.cells if re.fullmatch('…{20,}', c.text.strip())): c.paragraphs[0].runs[0].text = '…' * 16
                x.save(tam / f'{n}-{h}.docx')
    subprocess.run(['soffice', '--headless', '--convert-to', 'pdf', '--outdir', str(tam), *map(str, sorted(tam.glob('*.docx')))], check=True, capture_output=True, timeout=240)
    for n, ds in WORD.items():
        key = PdfWriter()
        for h, t in ds:
            hs, dap = PdfWriter(), False
            for p in PdfReader(tam / f'{n}-{h}.pdf').pages:
                dap = dap or bool(re.search(r'(ANSWER KEY|MODEL ANSWERS?)\b', p.extract_text()))
                (key if dap else hs).add_page(p)
            d = out / f'day{n}' / f'handout-{h}'; d.mkdir(parents=True, exist_ok=True)
            p = d / f'Peekaboo_KET-C2_Day{n}_handout-{h}.pdf'; hs.write(p); mark(str(p)); print(n, 'handout', h, len(hs.pages), 'trang')
        d = out / f'day{n}' / 'dap-an-handout'; d.mkdir(parents=True, exist_ok=True)
        p = d / f'Peekaboo_KET-C2_Day{n}_dap-an-handout.pdf'; key.write(p); mark(str(p)); print(n, 'đáp án handout', len(key.pages), 'trang')
    shutil.rmtree(tam)
