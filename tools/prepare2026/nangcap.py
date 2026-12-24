"""Nâng cấp các buổi luyện đề của KET C, PET C 2026 (ket-c-test6…8, pet-c-day15…28) và thêm bài cho các buổi chưa có:
1. giao diện: đổi đầu trang, trang danh sách bài sang mẫu theme/ws.css (dải vàng + Boo) như các Day khác; thẻ từ đứng trước bảng từ;
2. Word games: ô chữ, xếp chữ cái, xếp nhóm từ loại, điền câu, tìm từ ẩn, lấy từ vựng của chính buổi đó;
3. Writing: đề tự soạn trong data/writing.txt.
Bài mới luôn đứng cuối danh sách, link các bài cũ giữ nguyên.
Dùng: python3 tools/prepare2026/nangcap.py   (chạy lại được), rồi python3 kids/_src/lpweb_extra.py"""
import glob, html, importlib.util, json, os, random, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..')); os.chdir(ROOT)
sys.path[:0] = [os.path.join(ROOT, 'tools', 'onday'), os.path.join(ROOT, 'tools', 'movers24')]
import vocab
sp = importlib.util.spec_from_file_location('m24', os.path.join(ROOT, 'tools', 'movers24', 'build.py'))
M = importlib.util.module_from_spec(sp); sp.loader.exec_module(M)
P = M.P
MARK = '<!--nangcap-->'
TESTS = sorted(glob.glob('ket-c-test[678]*')) + [f'pet-c-day{n}' for n in range(15, 29)]
# thư mục Day → (cấp, nhãn trên trang)
KET = [(str(21 + i), d) for i, d in enumerate(['ket-c-test6'] + [f'ket-c-test6-part{n}' for n in (2, 3, 4, 5)] + ['ket-c-test7-reading', 'ket-c-test7-listening', 'ket-c-test8-reading', 'ket-c-test8-listening'])]
PET = [(x, f'pet-c-2026-day{x}') for x in ('4-5', '6', '7-8', '9', '10-11', '12', '13-14')] + [('15', 'pet-c-day15')] + [(str(n), f'pet-c-day{n}/t3') for n in range(16, 29)]
DAYS = [('KET C', a, b) for a, b in KET] + [('PET C', a, b) for a, b in PET]
e = lambda s: html.escape(s, quote=False)
rd = lambda f: open(f, encoding='utf-8').read()
def wr(f, s): os.makedirs(os.path.dirname(f), exist_ok=True); open(f, 'w', encoding='utf-8').write(s)
strip = lambda s: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()


def boo_of(t):
    t = t.lower()
    for k, b in (('dictation', 'listen'), ('writing', 'write'), ('word games', 'pairs'), ('flashcard', 'flash'), ('vocab', 'flash'), ('matching', 'match'), ('listening', 'listen'), ('grammar', 'gram'), ('fill in', 'gram'), ('post-reading', 'thinking'), ('comprehension', 'thinking'), ('đọc hiểu', 'thinking'), ('same meaning', 'match'), ('synonym', 'match'), ('reading', 'read')):
        if k in t: return b
    return 'quiz'


# ---------- 1. giao diện ----------
def ex_page(f):
    s = rd(f); m = re.search(r'<header class="top">.*?</header>\n?', s, re.S)
    if not m: return
    up = '../' * f.count('/'); H = m[0]
    pill = re.sub(r'^PEEKABOO · ', '', strip(re.sub(r'<i>.*?</i>', '', re.search(r'<span class="brand">(.*?)</span>', H, re.S)[1])))
    h1 = re.search(r'<h1>(.*?)</h1>', H, re.S)[1]; n = re.match(r'\s*Bài (\d+)\s*[·–:-]\s*', h1); sub = re.search(r'<p class="sub">(.*?)</p>', H, re.S)
    title = h1[n.end():] if n else h1
    if n: pill += f' · BÀI {n[1]}'
    new = f'<header class="ws-top ws-sm"><div class="ws-in"><div class="ws-hero"><div class="ws-txt"><span class="ws-pill">{e(pill)}</span><h1>{title}</h1>{"<p>" + sub[1] + "</p>" if sub else ""}</div><img class="ws-boo" src="{up}theme/boo/{boo_of(strip(title))}.png" alt=""></div></div></header>\n'
    s = s[:m.start()] + new + s[m.end():]
    s = s.replace('</head>', f'<link rel="stylesheet" href="{up}theme/ws.css?v=1">\n</head>', 1)
    s = re.sub(r'<body(?: class="([^"]*)")?', lambda b: f'<body class="ws ws-ex{" " + b[1] if b[1] else ""}"', s, count=1)
    s = s.replace('family=Baloo+2:wght@600;800&', 'family=Baloo+2:wght@600;700;800&')
    a = re.search(r'<section class="card">\s*<h2><span class="tag">Phần 1</span> Bảng từ vựng.*?</section>\n*', s, re.S); b = re.search(r'<section class="card">\s*<h2><span class="tag">Phần 2</span> Flashcards.*?</section>\n*', s, re.S)
    if a and b and b.start() == a.end():   # thẻ từ trước, bảng tra từ sau
        s = s[:a.start()] + b[0].replace('Phần 2', 'Phần 1', 1) + a[0].replace('Phần 1', 'Phần 2', 1) + s[b.end():]
    wr(f, s)


def hub_page(f):
    s = rd(f)
    if 'class="ws"' in s: return
    up = '../' * f.count('/'); m = re.search(r'<main>(.*?)</main>', s, re.S); B = m[1]
    top = re.search(r'<div class="b">(.*?)</div>', B, re.S); h1 = re.search(r'<h1>(.*?)</h1>\s*(?:<p[^>]*>(.*?)</p>)?', B, re.S); body = B[h1.end():]
    crumb = 'KET C' if f.startswith('ket') else 'PET C'; dn = re.search(r'pet-c-day(\d+)', f); lab = crumb + (f' · DAY {dn[1]}' if dn else ' · READY FOR A2 KEY')
    out = []; first = None
    for t in re.finditer(r'<h2[^>]*>(.*?)</h2>|<a href="([^"]+)"([^>]*)>(.*?)</a>|<p[^>]*>(.*?)</p>', body, re.S):
        if t[1] is not None: out.append(f'<h2 class="ws-h">{t[1]}</h2>')
        elif t[2] is not None:
            tt = t[4].split('<span')[0]; d = re.search(r'<span[^>]*>(.*)</span>', t[4], re.S); n = re.match(r'bai-(\d+)', t[2])
            name = re.sub(r'^\W*Bài\s*\d+\s*[·:–.-]*\s*', '', tt).strip() if n else re.sub(r'^[^\w]+', '', tt).strip()
            no = f'<b><em>Exercise </em>{n[1]}</b>' if n else '<b>★</b>'; first = first or (t[2] if n else None)
            b = boo_of(name) if n else ('teacher' if 't1' in t[2] else 'news' if 't2' in t[2] or 'print' in t[2] else 'cheer' if 't3' in t[2] else 'book')
            if not os.path.exists(f'theme/boo/{b}.png'): b = 'read'
            out.append(f'<a class="ls ws-row" href="{t[2]}"{t[3]}>{no}<img src="{up}theme/boo/{b}.png" alt=""><div><span>{name}</span>' + (f'<small>{d[1]}</small>' if d else '') + '</div><i>›</i></a>')
        else:
            k = re.search(r'<a href="([^"]+)"[^>]*>(.*?)</a>', t[5], re.S)
            out.append(f'<p class="ws-note"><a href="{k[1]}">{k[2]}</a></p>' if k else f'<p class="ws-note">{t[5]}</p>')
    if first and not any('ws-h' in x for x in out[:1]): out.insert(0, '<h2 class="ws-h">Bài tập</h2>')
    acts = f'<div class="ws-acts"><a class="ws-btn" href="{first}">▶ Bắt đầu</a></div>\n' if first else ''
    title = re.search(r'<title>.*?</title>', s, re.S)[0]; look = re.search(r'<script src="[^"]*lookup\.js"[^>]*></script>', s); back = '../'
    wr(f, f'''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
{title}
<link rel="icon" href="{up}prepare-2026/assets/logo-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="{up}theme/ws.css?v=1">
<style>.ws-row>b{{color:#fff!important}}.ws-row em{{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}</style>
</head>
<body class="ws">
<header class="ws-top"><div class="ws-in">
<div class="ws-bar"><a class="ws-logo" href="{back}"><img src="{up}assets/home/logo.png" alt="Peekaboo English Center"></a></div>
<div class="ws-hero"><div class="ws-txt"><span class="ws-pill">{lab}</span><h1>{re.sub(r"^[^\w]+", "", h1[1])}</h1><p>{h1[2] or ''}</p></div><img class="ws-boo" src="{up}theme/boo/{'ket' if f.startswith('ket') else 'pet'}.png" alt=""></div>
</div></header>
<main class="ws-in ws-main">
{acts}''' + '\n'.join(out) + f'''
<p class="ws-foot">PEEKABOO ENGLISH CENTER · Hotline 0888 545 159</p>
</main>
{look[0] if look else ''}
</body>
</html>
''')


# ---------- 2. Word games ----------
def words(d):
    """[(từ, từ loại, định nghĩa, câu ví dụ)] của mọi trang từ vựng trong buổi"""
    out, seen = [], set()
    def add(w, pos, de, ex):
        w = re.sub(r'\s*\([^)]*\)', '', w).replace('’', "'").strip(' .')
        if w and de and w.lower() not in seen and re.fullmatch(r"[A-Za-z][A-Za-z' -]*", w): seen.add(w.lower()); out.append((w, pos, de.strip(), ex or ''))
    if d == 'pet-c-day15':
        for r in vocab.arr(rd(d + '/assets/vocab.js'), r'window\.VOCAB\s*=\s*(?=\[)') or [json.loads(x) for x in re.findall(r'^(\[".*\])', rd(d + '/assets/vocab.js').replace('],\n', ']\n'), re.M)]: add(r[0], r[1], r[3], r[5])
    for f in sorted(glob.glob(d + '/bai-*/index.html'), key=lambda x: int(re.search(r'bai-(\d+)', x)[1])):
        s = rd(f)
        if MARK in s: continue
        A = vocab.arr(s, r'(?:const|var|let) [VW]\s*=\s*(?=\[)')
        if A and isinstance(A[0], list) and len(A[0]) > 3: [add(r[0], r[1], r[2], r[4] if len(r) > 4 else '') for r in A if len(r) > 3]; continue
        A = vocab.arr(s, r"PK\.matchRounds\([^\[]*?,(?=\[\[)")
        if A: [add(r[0], '', r[1], '') for r in A]; continue
        for w, de, vi, ex in vocab.page(s): add(w, '', de, ex)
    return out


def games(d, W):
    R = random.Random(d); W = R.sample(W, len(W)); B = []; used = set(); part = lambda: f'Part {len(B) + 1}. '
    take = lambda ok, n: [x for x in W if x[0] not in used and ok(x)][:n]
    hide = lambda w, de: not re.search(rf'\b{re.escape(w)}', de, re.I)
    cw = take(lambda x: re.fullmatch(r'[a-z]{3,10}', x[0]) and hide(x[0], x[2]), 8); used |= {x[0] for x in cw}
    if len(cw) > 3: B.append({'t': 'cross', 'h': part() + 'Crossword: read the clue and write the word', 'words': [[x[0], x[2]] for x in cw]})
    lt = take(lambda x: re.fullmatch(r"[a-z ]{4,16}", x[0]) and hide(x[0], x[2]), 6); used |= {x[0] for x in lt}
    if len(lt) > 2: B.append({'t': 'letters', 'h': part() + 'Put the letters in order', 'items': [{'w': x[0], 'q': e(x[2])} for x in lt]})
    G = [('Nouns', r'noun'), ('Verbs', r'(phrasal )?verb'), ('Adjectives', r'adjective')]
    so = [[x[0], i] for i, (_, r) in enumerate(G) for x in [y for y in W if re.fullmatch(r, y[1])][:5]]
    if len({i for _, i in so}) == 3 and len(so) >= 8: B.append({'t': 'sort', 'h': part() + 'Sort the words', 'groups': [g for g, _ in G], 'items': so})
    ex = []
    for x in W:
        m = re.search(rf'\b{re.escape(x[0])}\b', x[3])
        if m and re.match(r"['\"“]?[A-Z].*[.!?]['\"”]?$", x[3]) and 4 <= len(x[3].split()) <= 16 and all(not re.search(rf'\b{re.escape(y[1])}\b', x[3], re.I) and not re.search(rf'\b{re.escape(x[0])}\b', y[2], re.I) for y in ex): ex.append((x[3][:m.start()] + '_' + x[3][m.end():], x[0], x[3]))
    ex = ex[:8]
    if len(ex) >= 5:
        B.append({'t': 'bank', 'h': part() + 'Complete the sentences', 'words': sorted(x[1] for x in ex), 'items': [{'q': e(q), 'a': a} for q, a, _ in ex]}); R.shuffle(B[-1]['words'])
    else:
        mt = take(lambda x: hide(x[0], x[2]), 8)
        if len(mt) >= 5: B.append({'t': 'match', 'txt': 1, 'one': 1, 'h': part() + 'Match the definitions with the words', 'pairs': [[e(x[2]), x[0]] for x in mt]})
    ws = [x[0] for x in W if re.fullmatch(r'[a-z]{4,9}', x[0])][:8]
    if len(ws) > 3: B.append({'t': 'ws', 'h': '🔎 Trò chơi: tìm từ ẩn', 'seed': sum(map(ord, d)), 'words': [[w] for w in ws]})
    return B


# ---------- 3. Writing ----------
def writing():
    D, cur = {}, None
    for l in rd(HERE + '/data/writing.txt').splitlines():
        if l.startswith('== '): d, t = l[3:].split(' | '); cur = D[d] = {'title': t, 'task': [], 'model': [], 'min': 100, 'tip': ''}; to = 'task'
        elif l.startswith('min '): cur['min'] = int(l[4:])
        elif l.startswith('tip '): cur['tip'] = l[4:]
        elif l == 'MODEL': to = 'model'
        elif cur is not None and not l.startswith('//'): cur[to].append(l)
    return D


# ---------- ráp vào buổi ----------
def attach(d, lv, day, items):
    """items = [(tên, mô tả, boo, hàm(n, tổng) → html)] gắn vào cuối; chạy lại thì thay bài đã gắn"""
    old = [f for f in glob.glob(d + '/bai-*/index.html') if MARK in rd(f)]
    for f in old: os.remove(f); os.rmdir(os.path.dirname(f))
    hp = d + '/index.html'; s = re.sub(rf'{MARK}.*?{MARK}\n?', '', rd(hp), flags=re.S); N0 = len(glob.glob(d + '/bai-*/')); N = N0 + len(items)
    up = '../' * (d.count('/') + 1); rows = []
    for i, (t, sub, boo, fn) in enumerate(items, N0 + 1):
        h = fn(i, N)
        if up != '../':
            j = h.index('<script>\n'); k = h.index('</script>', j); h = h[:j].replace('../../', '../' + up) + h[j:k] + h[k:].replace('../../', '../' + up)
        wr(f'{d}/bai-{i}/index.html', h.replace('</body>', MARK + '\n</body>'))
        rows.append(f'<a class="ls ws-row" href="bai-{i}/"><b><em>Exercise </em>{i}</b><img src="{up}theme/boo/{boo}.png" alt=""><div><span>{e(t)}</span><small>{e(sub)}</small></div><i>›</i></a>')
    p = [m.end() for m in re.finditer(r'<a class="ls ws-row" href="bai-\d+/".*?</a>\n?', s, re.S)][-1]
    wr(hp, s[:p] + MARK + '\n'.join(rows) + MARK + '\n' + s[p:])
    f = f'{d}/bai-{N0}/index.html'; s = rd(f); n = re.search(r'(<nav class="nav">.*?)<a href="[^"]*">([^<]*)</a>(\s*</nav>)', s, re.S); assert n and re.search('Danh sách|Bài', n[2]), (f, n and n[2])
    if n[2].startswith('←') : s = s[:n.end(3) - len(n[3])] + f'<a href="../bai-{N0 + 1}/">Bài {N0 + 1} →</a>' + s[n.end(3) - len(n[3]):]
    else: s = s[:n.start()] + n[1] + f'<a href="../bai-{N0 + 1}/">Bài {N0 + 1} →</a>' + n[3] + s[n.end():]
    wr(f, s)


def main():
    for d in TESTS:
        for f in glob.glob(d + '/**/index.html', recursive=True):
            if '/print/' in f: continue
            s = rd(f)
            if '<header class="top">' in s: ex_page(f)
            elif '<main>' in s and '<h1>' in s: hub_page(f)
    WR = writing()
    for lv, day, d in DAYS:
        lab = day.replace('-', '–'); nm = lv + (' 2026' if '2026' in d else ''); M.NAME = nm; W = words(d); B = games(d, W); c = M.count(B)
        assert len(B) >= 3 and c >= 14, (d, len(W), len(B), c)
        P.NAME = {'x': nm}; P.lvname = lambda level, nm=nm: nm
        it = [('Word games', f'Ô chữ, xếp chữ cái, xếp nhóm, tìm từ ẩn · {c} câu', 'pairs', lambda n, N, B=B, lab=lab: M.g_page(lab, n, N, 'Word games', 'Word games', 'pairs', 'Ôn từ vựng của buổi này qua các trò chơi nhỏ.', B))]
        if d in WR:
            w = WR[d]; tp = f'<div class="pr-note">💡 {w["tip"]}</div>' if w['tip'] else ''
            S = {'kind': 'write', 'task': '\n'.join(w['task']), 'min': w['min'], 'model': '<br>'.join(w['model']), 'qs': []}
            body = f'<section class="card"><h2><span class="tag">Writing</span> {e(w["title"])}</h2><div class="rub"><p>✍️ Viết bài vào ô bên dưới, viết đủ số từ rồi bấm Nộp bài để xem bài mẫu.</p></div>{tp}<div id="m"></div><div id="fm"></div></section>'
            it.append((w['title'], f'Viết từ {w["min"]} từ · có bài mẫu', 'write', lambda n, N, w=w, body=body, S=S: P.page('x', day, n, N, w['title'], f'Viết từ {w["min"]} từ', 'write', body, f'PR.run({P.J(S)});')))
        attach(d, lv, day, it); print(d, len(W), 'từ', [b['t'] for b in B], c, 'câu', '+ writing' if d in WR else '')


if __name__ == '__main__': main()
