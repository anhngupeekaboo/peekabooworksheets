"""Dựng trang bài làm theo đề (KET Test 2, Test 3, Test 5) cho KET C 2026, dùng chung khung trang của tools/prepare2026.
Mỗi bài: dict(t=tên, tag, boo, sm=dòng nhỏ, rub, S=cấu hình PR.run, extra, split, ab) hoặc dict(giu=trang có sẵn, t, sm, boo)."""
import json, re, shutil, subprocess, sys
from pathlib import Path
HERE = Path(__file__).resolve().parent; ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE)); sys.path.insert(0, str(ROOT / 'tools/prepare2026'))
_a, sys.argv = sys.argv, ['build.py', '--no-audio']
import build as B
sys.argv = _a
from lop import M, bang, bank, dictation, script
CSS = re.search(r'<style>\.pr-ntc\{.*?</style>', (ROOT / 'ket-c-2026-day16-lop/bai-8/index.html').read_text(encoding='utf-8'), re.S)[0]
CSS = CSS.replace('</style>', '.pr-ntc.tx{max-width:none;font-weight:600}.pr-note p{margin:0 0 8px}</style>')
RUB = {'r': 'For each question, choose the correct answer.', 'g': 'Write ONE word for each gap.', 'w': 'For each question, write the correct answer in the gap.',
       'p': 'For each question, choose the correct picture.', 'd': 'Listen and complete the missing words. Use each word in the word bank once.'}
J = lambda x: json.dumps(x, ensure_ascii=False).replace('</', '<\\/')
IMG = "\ndocument.querySelectorAll('.ab .q').forEach((q,i)=>q.querySelectorAll('.opt').forEach((b,j)=>{const m=new Image();m.src='../img/l'+(i+1)+'abc'[j]+'.webp';m.alt='Picture '+'ABC'[j];b.lastChild.append(m)}));"


def nghi(mp3, d=.22, n=-34):
    s = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(mp3), '-af', f'silencedetect=n={n}dB:d={d}', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return [(float(a), float(b)) for a, b in re.findall(r'silence_start: ([\d.]+).*?silence_end: ([\d.]+)', s, re.S)]


def cat(mp3, out, parts, nghi_ngan=.22):
    """full.mp3 cả bài và s1.mp3… từng đoạn; mốc cắt dời về giữa chỗ nghỉ gần nhất"""
    (out / 'audio').mkdir(parents=True, exist_ok=True); S = nghi(mp3, nghi_ngan)
    snap = lambda t: min((min(max(t, a + .08), b - .08) if b - a > .3 else (a + b) / 2 for a, b in S), key=lambda x: abs(x - t))
    ff = lambda *a: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(mp3), *a], check=True)
    ff('-ac', '1', '-b:a', '64k', str(out / 'audio/full.mp3')); r = []
    for i, (a, b) in enumerate(parts, 1):
        x, y = snap(a), snap(b); assert abs(x - a) < 1.2 and abs(y - b) < 1.6, (i, a, x, b, y); r.append((round(x, 1), round(y, 1)))
        ff('-ss', str(x), '-to', str(y), '-ac', '1', '-b:a', '64k', str(out / f'audio/s{i}.mp3'))
    print('  cắt', r)


def dung(folder, day, nhan, title, P, pill=''):
    """nhan: chữ thêm sau 'Day 16' (ví dụ ' · Test 2')"""
    out = ROOT / folder; giu = {}
    for p in P:
        if 'giu' in p: giu[p['giu']] = p.get('html') or (ROOT / p['giu'] / 'index.html').read_text(encoding='utf-8')
    for d in out.glob('bai-*'): shutil.rmtree(d)
    rows = []; N = len(P)
    for i, p in enumerate(P, 1):
        t = p['t']; e = B.e
        nav = ('<a href="../">← Danh sách bài</a>' if i == 1 else f'<a href="../bai-{i-1}/">← Bài {i-1}</a>') + ('<a href="../">Danh sách bài →</a>' if i == N else f'<a href="../bai-{i+1}/">Bài {i+1} →</a>')
        if 'giu' in p:
            s = giu[p['giu']]; cu = re.search(r'<h1>(.*?)</h1>', s)[1]
            s = re.sub(r'<title>Bài \d+ · .*? · KET C 2026 · Day [\d–]+', lambda _: f'<title>Bài {i} · {e(t)} · KET C 2026 · Day {day}', s)
            s = re.sub(r'(<span class="ws-pill">KET C 2026 · DAY )[\d–]+( · BÀI )\d+', rf'\g<1>{day}\g<2>{i}', s)
            s = s.replace(f'<h1>{cu}</h1>', f'<h1>{e(t)}</h1>', 1); s = s.replace(f'</span> {cu}</h2>', f'</span> {e(t)}</h2>', 1)
            s = re.sub(r'<nav class="nav">.*?</nav>', f'<nav class="nav">{nav}</nav>', s, flags=re.S)
        else:
            S, x = p['S'], p.get('extra', ''); head = f'<h2><span class="tag">{p["tag"]}</span> {e(t)}</h2>'
            if p.get('split'):
                S = {**S, 'split': True}
                body = f'<section class="sp"><div class="spa" tabindex="0" aria-label="Text">{head}<div class="rub"><p>{p["rub"]}</p></div></div><div class="spg" role="separator" aria-label="Kéo để chỉnh khung"><i></i></div><div class="spb" tabindex="0" aria-label="Questions"></div></section><div class="spbar" id="fm"></div><div id="m" hidden></div>'
            else:
                tr = x if S.get('kind') == 'dict' else ''
                body = f'<section class="card{" ab" if p.get("ab") else ""}">{head}<div class="rub"><p>{p["rub"]}</p></div>{tr}{p.get("pre", "")}<div id="m"></div>{"" if tr else x}<div id="fm"></div></section>'
            s = B.page('ket-c', str(day), i, N, t, p['sm'].split(' · ')[-1], p['boo'], body, f'PR.run({J(S)});' + (IMG if p.get('ab') else ''), p.get('split', False))
            s = s.replace('</head>', CSS + '\n</head>', 1)
        if nhan: s = s.replace(f'KET C 2026 · Day {day} ·', f'KET C 2026 · Day {day}{nhan} ·').replace(f'🏠 KET C 2026 · Day {day}<', f'🏠 KET C 2026 · Day {day}{nhan}<').replace(f'DAY {day} · BÀI', f'DAY {day}{nhan.upper()} · BÀI')
        d = out / f'bai-{i}'; d.mkdir(parents=True); (d / 'index.html').write_text(s, encoding='utf-8'); rows.append((t, p['sm'], p['boo']))
    h = B.hub('ket-c', str(day), title, rows)
    if nhan: h = h.replace(f'KET C 2026 · Day {day} ·', f'KET C 2026 · Day {day}{nhan} ·').replace(f'DAY {day}<', f'DAY {day}{nhan.upper()}<')
    (out / 'index.html').write_text(h, encoding='utf-8'); print(folder, N, 'bài')
    return rows


def tuvung(V):
    """trang Flashcards và Matching từ [(từ, định nghĩa, nghĩa Việt)], khuôn lấy ở bài trên lớp Day 16"""
    import asyncio, apply as FL
    FL.NAMES = FL.names(); the = []; n = len(V); mau = lambda i: (ROOT / f'ket-c-2026-day16-lop/bai-{i}/index.html').read_text(encoding='utf-8')
    for w, d, vi in V:
        x = re.sub(r'\s*\([^)]*\)$', '', w); p = FL.pic(FL.look(x, vi))
        the.append({'w': x, 'p': '', 'd': d, 'vi': vi, **({'pic': p} if p else {}), 'a': FL.tts(x), 'ad': FL.tts(d)})
    asyncio.run(FL.speak())
    a = re.sub(r"PKFlash\('m',\[.*?\],\{list:'ml'\}\)", lambda _: "PKFlash('m'," + J(the).replace('}, {', '},\n{') + ",{list:'ml'})", mau(1), flags=re.S).replace('20 thẻ', f'{n} thẻ')
    b = re.sub(r"OW\.match\(document\.getElementById\('m'\),\[.*?\],document", lambda _: "OW.match(document.getElementById('m')," + J([{'a': {'t': t['w']}, 'b': {'t': t['d']}} for t in the]) + ',document', mau(2), flags=re.S).replace('20 câu', f'{n} câu')
    return [dict(giu='tu1', html=a, t='Flashcards', sm=f'Flashcards · {n} thẻ', boo='flash'), dict(giu='tu2', html=b, t='Matching', sm=f'Matching · {n} câu', boo='match')]


def q3(t): return [(l.split('|')[0], l.split('|')[1:]) for l in t.strip().split('\n')]
def de(qs, key, **k): return [M(q, o, a, **k) for (q, o), a in zip(qs, key, strict=True)]
def doc(ten, qs, van=None, tag='Reading', sm=None, rub=RUB['r'], **k):
    S = dict(kind='mix', qs=qs, **({'title': k.pop('tieude')} if 'tieude' in k else {}), **({'pas': van} if van else {}))
    n = k.pop('n', len(qs)); return dict(t=ten, tag=tag, boo='read', sm=f'{sm or "KET Test"} · {n} câu', rub=rub, S=S, **k)
def nghe(ten, qs, segs, nhan=None, rub=RUB['r'], n=None, **k):
    return dict(t=ten, tag='Listening', boo='listen', sm=f'KET Test · {n or len(qs)} câu', rub=rub, S=dict(kind='mix', audio='../audio/full.mp3', qs=qs), extra=script(segs, nhan), **k)
def chep(segs, words):
    g = [x.split('|')[0] for s in segs for _, t in s for x in re.findall(r'\[\[(.*?)\]\]', t)]
    assert sorted(g) == sorted(words), (set(g) ^ set(words), len(g), len(words))
    return dict(t='Post-listening · Dictation', tag='Dictation', boo='listen', sm=f'Dictation · {len(g)} từ', rub=RUB['d'], S=dictation(segs), extra=bank(words))
