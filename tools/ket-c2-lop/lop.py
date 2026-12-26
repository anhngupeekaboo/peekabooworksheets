"""Phần dùng chung cho các trang bài học trên lớp KET C2 Prepare (ket-c-2026-day<NN>-lop/), từ Day 17.
Khuôn trang lấy từ ket-c-2026-day16-lop/. Mỗi Day có một file build<NN>.py gọi build(...)."""
import asyncio, json, os, re, shutil, subprocess, sys
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'tools/flash'))
import apply as FL                       # giọng đọc, ảnh thẻ từ dùng chung của flashcard
MAU = ROOT / 'ket-c-2026-day16-lop'
CSS = '<style>.pr-ntc.tx{max-width:none;font-weight:600}.pr-note p{margin:0 0 8px}.bw{display:inline-block;background:#fff;border:2px solid #7db8f0;border-radius:10px;padding:2px 10px;margin:3px;font-weight:800}</style>'


def bang(rows):
    """bảng ngữ pháp trước bài trắc nghiệm: [(trọng tâm, quy tắc, ví dụ)]"""
    return '<div class="pr-note">' + ''.join(f'<p><b>{a}</b><br>{b}<br><i>{c}</i></p>' for a, b, c in rows) + '</div>'


def tu(text): return [l.split('|') for l in text.strip().split('\n')]


def M(q, o, a, **k): return dict(t='mcq', q=q, o=o, a='ABCDEFGH'.index(a), **k)


def quiz(text, key):
    """mỗi dòng: câu hỏi|A|B|C ; key: chuỗi đáp án 'ABC…'"""
    rows = [l.split('|') for l in text.strip().split('\n')]
    assert len(rows) == len(key) and all(len(r) >= 4 for r in rows), (len(rows), len(key))
    return [M(r[0], r[1:], a) for r, a in zip(rows, key)]


def cut(mp3, out, parts):
    (out / 'audio').mkdir(parents=True)
    ff = lambda *a: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(mp3), *a], check=True)
    ff('-ac', '1', '-b:a', '80k', str(out / 'audio/full.mp3'))
    for i, (a, b) in enumerate(parts, 1): ff('-ss', str(a), '-to', str(b), '-ac', '1', '-b:a', '80k', str(out / f'audio/s{i}.mp3'))


def dictation(segs): return dict(kind='dict', segs=[dict(audio=f'../audio/s{i}.mp3', lines=g) for i, g in enumerate(segs, 1)])


def bank(words): return '<div class="wbank pr-bank" style="position:static;max-height:none"><span class="lbl">🧩 Word bank</span>' + ''.join(f'<span class="bw">{w}</span>' for w in words) + '</div>'


def script(segs, ten=None):
    li = lambda t: re.sub(r'\[\[([^\]|]+)[^\]]*\]\]', r'<u>\1</u>', t)
    return '<div class="pr-script" id="script" hidden><b>📄 Lời thoại</b>' + ''.join((f'<p><b>{ten} {i}</b></p>' if ten else '') + ''.join('<p>' + (f'<b>{s}:</b> ' if s else '') + li(t) + '</p>' for s, t in g) for i, g in enumerate(segs, 1)) + '</div>'


def build(day, title, vocab, pages):
    """vocab: [(từ, định nghĩa, nghĩa Việt)] ; pages: [dict(t, tag, boo, sm, rub, S, extra, split)] nối sau Flashcards, Matching"""
    out = ROOT / f'ket-c-2026-day{day}-lop'
    FL.NAMES = FL.names()
    cards = []
    for w, d, vi in vocab:
        p = FL.pic(FL.look(w, vi))
        cards.append({'w': w, 'p': '', 'd': d, 'vi': vi, **({'pic': p} if p else {}), 'a': FL.tts(w), 'ad': FL.tts(d)})
    asyncio.run(FL.speak())
    J = lambda x: json.dumps(x, ensure_ascii=False).replace('</', '<\\/')
    n = len(vocab)
    P = [dict(t='Flashcards', boo='flash', sm=f'Flashcards · {n} thẻ'), dict(t='Matching', boo='match', sm=f'Matching · {n} câu')] + pages
    khuon = lambda i: (MAU / f'bai-{i}/index.html').read_text(encoding='utf-8').replace('Day 16', f'Day {day}').replace('DAY 16', f'DAY {day}')
    for i, p in enumerate(P, 1):
        nav = ('<a href="../">← Danh sách bài</a>' if i == 1 else f'<a href="../bai-{i-1}/">← Bài {i-1}</a>') + ('<a href="../">Danh sách bài →</a>' if i == len(P) else f'<a href="../bai-{i+1}/">Bài {i+1} →</a>')
        nav = f'<nav class="nav">{nav}</nav>'
        if i == 1:
            s = re.sub(r"PKFlash\('m',\[.*?\],\{list:'ml'\}\)", lambda _: "PKFlash('m'," + J(cards).replace('}, {', '},\n{') + ",{list:'ml'})", khuon(1), flags=re.S)
            s = s.replace('20 thẻ', f'{n} thẻ')
        elif i == 2:
            ghep = [{'a': {'t': w}, 'b': {'t': d}} for w, d, _ in vocab]
            s = re.sub(r"OW\.match\(document\.getElementById\('m'\),\[.*?\],document", lambda _: "OW.match(document.getElementById('m')," + J(ghep) + ',document', khuon(2), flags=re.S).replace('20 câu', f'{n} câu')
        else:
            s, S, x = khuon(3), p['S'], p.get('extra', '')   # extra: Word bank (đặt trên bài dictation) hoặc lời thoại (hiện sau khi nộp bài)
            head = f'<h2><span class="tag">{p["tag"]}</span> {p["t"]}</h2>'
            if p.get('split'):
                S = {**S, 'split': True}
                body = f'<section class="sp"><div class="spa" tabindex="0" aria-label="Text">{head}</div><div class="spg" role="separator" aria-label="Kéo để chỉnh khung"><i></i></div><div class="spb" tabindex="0" aria-label="Questions"></div></section><div class="spbar" id="fm"></div><div id="m" hidden></div>'
                s = s.replace('<body class="ws ws-ex">', '<body class="ws ws-ex pr-split">')
            else:
                truoc = x if S.get('kind') == 'dict' else ''
                body = f'<section class="card">{head}<div class="rub"><p>{p["rub"]}</p></div>{truoc}{p.get("pre", "")}<div id="m"></div>{"" if truoc else x}<div id="fm"></div></section>'
            s = re.sub(r'<title>.*?</title>', f'<title>Bài {i} · {p["t"]} · KET C 2026 · Day {day} · PEEKABOO</title>', s)
            s = re.sub(r'<style>\.pr-ntc\{.*?</style>', CSS, s, flags=re.S)
            s = s.replace(f'DAY {day} · BÀI 3', f'DAY {day} · BÀI {i}')
            s = re.sub(r'<h1>.*?</h1><p>.*?</p>', lambda _: f'<h1>{p["t"]}</h1><p>{p["sm"].split(" · ")[-1]}</p>', s, count=1)
            s = re.sub(r'theme/boo/\w+\.png', f'theme/boo/{p["boo"]}.png', s)
            s = re.sub(r'<section class="card">.*?</section>', lambda _: body, s, flags=re.S)
            s = re.sub(r'PR\.run\(.*?\);\n', lambda _: 'PR.run(' + J(S) + ');\n', s, count=1, flags=re.S)
        s = re.sub(r'<nav class="nav">.*?</nav>', lambda _: nav, s, flags=re.S)
        d = out / f'bai-{i}'; d.mkdir(parents=True, exist_ok=True); (d / 'index.html').write_text(s, encoding='utf-8')
    ix = (MAU / 'index.html').read_text(encoding='utf-8')
    rows = ''.join(f'<a class="ls ws-row" href="bai-{i}/"><b><em>Exercise </em>{i}</b><img src="../theme/boo/{p["boo"]}.png" alt=""><div><span>{p["t"]}</span><small>{p["sm"]}</small></div><i>›</i></a>\n' for i, p in enumerate(P, 1))
    ix = re.sub(r'(<h2 class="ws-h">.*?</h2>\n).*?(<p class="ws-foot">)', lambda m: m[1] + rows + m[2], ix, flags=re.S)
    ix = re.sub(r'<h1>.*?</h1>', f'<h1>Day {day} · {title}</h1>', ix)
    ix = re.sub(r'<title>.*?</title>', f'<title>KET C 2026 · Day {day} · Bài trên lớp · {title} · PEEKABOO</title>', ix).replace('DAY 16', f'DAY {day}')
    (out / 'index.html').write_text(ix, encoding='utf-8')
    con = [str(f) for f in out.rglob('*.html') if re.search(r'day ?16', f.read_text(encoding='utf-8'), re.I)]
    assert not con, con
    print(out.name, len(P), 'bài')
