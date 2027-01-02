#!/usr/bin/env python3
"""Dựng phần web của một khóa mới (từ 5.5 trở lên): python3 khoa.py <kho peekabooworksheets> <thư mục ra> <55|60>
Ra: các thư mục ielts-<k>-day*, hình thẻ từ, app/kho-<k>.json (bài để giao) và app/days-<k>.json (danh sách của từng Day).
Khóa 4.0–5.5 (ielts-45-day*) vẫn do build.py dựng. Hai bên không ghi đè file của nhau."""
import sys, re, json, shutil, pathlib
S, O, K = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]), sys.argv[3]
TEN = {'55': 'IELTS 5.5–6.0', '60': 'IELTS 6.0–6.5', '65': 'IELTS 6.5–7.0'}[K]; SO = {'65': 24}.get(K, 36); MOCK = (12, 24, 35, 36); V = 'c1'   # sửa js, css của khóa thì tăng V để máy học sinh nạp lại
if O.exists(): shutil.rmtree(O)
(O / 'app').mkdir(parents=True)
MOI = {'55': 'n1', '60': 'n1', '65': 'n1'}   # 02/01/2027: bài về nhà kiểu mới (bvn.py): bài xếp theo thứ tự hiện trên trang của Day, tiếng và PDF trang về nhà có ?v=
num = lambda p: int(re.search(r'day(\d+)', p.name)[1]); chu = lambda s: re.sub(r'<[^>]+>', '', re.search(r'<h1>(.*?)</h1>', s, re.S)[1])
B = sorted((p for p in S.glob(f'ielts-{K}-day*') if p.is_dir()), key=lambda p: (num(p), p.name)); assert len(B) == 2 * SO, len(B)
BOO = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Grandstander:wght@700;900&display=swap"><link rel="stylesheet" href="/app/boo.css?v=1" media="screen"><script>try{document.documentElement.setAttribute("data-mau",localStorage.getItem("pki-mau")||"blue")}catch(e){}</script><script defer src="/app/boo.js?v=1"></script></head>'
HINH, BI = set(), set()
for b in B:
    d = O / b.name; shutil.copytree(b, d)
    p = d / 'assets/peek.js'; t = p.read_text(encoding='utf8')
    for a, c in (("const PK=window.PK={};", "const PK=window.PK={flows:[]};"),
                 ("PK.flow=(mount,items,opt={})=>{", "PK.flow=(mount,items,opt={})=>{if(opt.unit)opt.unit=({'câu':'questions','từ':'words','chỗ trống':'gaps','ô':'boxes'})[opt.unit]||opt.unit;const fx=PK.flows.push(mount)-1;"),
                 ("detail:{el:mount,", "detail:{ex:fx,el:mount,")):
        assert a in t, a; t = t.replace(a, c)
    p.write_text(t, encoding='utf8')
    for p in d.rglob('index.html'):
        t = p.read_text(encoding='utf8')
        for x in re.findall(r"PKFlash\.v\('pkfc',V,'audio/','([^']*)'", t) + (re.findall(r'"pic": ?"([^"]*)"', t) if 'theme/flash' in t else []): HINH |= {y for y in re.split('[,+]', x) if y}
        BI |= set(re.findall(r'theme/boo/([\w-]+)\.png', t))
        t = re.sub(r'((?:assets/\w+|theme/[\w-]+|lookup/lookup)\.(?:js|css))(?:\?v=\w+)?"', rf'\1?v={"c2" if b.name.endswith("-ve-nha") else V}"', t)
        if b.name.endswith('-ve-nha'): t = re.sub(r'(?<![\w/])(audio/[\w.-]+\.mp3)(?=["\'\\)])', rf'\1?v={MOI[K]}', t); t = re.sub(r'(ielts-[\w-]+-ve-nha\.pdf)(?=["\'])', rf'\1?v={MOI[K]}', t)
        t = re.sub(r'<html([^>]*)>', lambda m: '<html' + (re.sub(r'class="', 'class="bl ', m[1]) if 'class="' in m[1] else m[1] + ' class="bl"') + '>', t, count=1); assert 'class="bl' in t and '</head>' in t
        t = t.replace('</head>', BOO, 1)
        if p.parent.name == 'print': t = t.replace('</body>', '<script defer src="/app/track.js?v=7"></script></body>'); assert 'track.js' in t
        assert 'github' not in t and 'giaovien' not in t, p
        p.write_text(t, encoding='utf8')
for f, L, n in (('theme/fc/i', HINH, 'webp'), ('theme/boo', BI, 'png')):
    (O / f).mkdir(parents=True)
    for y in L: shutil.copy(S / f / f'{y}.{n}', O / f / f'{y}.{n}')
BAI, DAY = [], []
for b in B:
    n = num(b); d = O / b.name; nha = b.name.endswith('-ve-nha'); hs = sorted(d.glob('bai-*/index.html'), key=lambda p: int(p.parent.name[4:])); idx = (d / 'index.html').read_text(encoding='utf8')
    if nha: tt = re.findall(r'href="(bai-\d+)/" class="rw"', idx); assert sorted(tt) == sorted(p.parent.name for p in hs), (n, tt); hs.sort(key=lambda p: tt.index(p.parent.name))
    if not nha:
        if n in MOCK:   # bài thi thử trên lớp: lưu điểm để quy đổi band, không nằm trong danh sách giao
            for p in hs:
                h = chu(p.read_text(encoding='utf8')); assert h.startswith('Test – '), (n, h)
                BAI.append(dict(p=f'/{b.name}/{p.parent.name}/', t=f'Day {n} · {h}', k='T', d=[f'Day {n}'], b=TEN))
        tua = chu(idx); continue
    s3 = idx[idx.index('class="s3"'):]; rieng = [f'/{b.name}/{x}/' for x in re.findall(r'href="(bai-\d+)/"', s3)]
    them = ['/' + x for x in dict.fromkeys(re.findall(r'href="\.\./(ielts-(?:listening|reading|cambridge)[^"#?]*/)"', s3))]; u = []
    for p in hs:
        q = f'/{b.name}/{p.parent.name}/'; h = chu(p.read_text(encoding='utf8')); r = q in rieng
        BAI.append(dict(p=q, t=f'Day {n} · ' + re.sub(r'^Extra (?:listening|reading) – ', '', h) if r else f'Day {n} · {h}', k=('R' if 'reading' in h.lower() else 'L') if r else 'U', d=[f'Day {n}'], b=TEN))
        if not r: u.append(q)
    DAY.append(dict(n=n, t=tua, u=u, x=rieng + them)); assert rieng + them, n
X = [p for d in DAY for p in d['x']]; assert len(X) == len(set(X)) and len(DAY) == SO
for a, x in (('kho', BAI), ('days', dict(k=K, t=TEN, days=DAY))): (O / f'app/{a}-{K}.json').write_text(json.dumps(x, ensure_ascii=False, separators=(',', ':')), encoding='utf8')
(O / 'app/them.txt').write_text('\n'.join(sorted(x for x in X if not x.startswith(f'/ielts-{K}-'))))   # bài luyện thêm có sẵn trên web: để kiểm tra còn sống
print(TEN, len(B), 'thư mục ·', len(BAI), 'bài để giao ·', len(X), 'bài luyện thêm ·', len(HINH), 'hình thẻ ·', len(BI), 'hình Boo')
