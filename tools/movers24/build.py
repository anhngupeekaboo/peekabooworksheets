"""GRF Movers B lộ trình cũ 24 buổi: mỗi Day một thư mục grf-movers-b-24-day<N>/ (Day 1–22) để giáo viên giao bài.
Bài ngữ pháp: data/grf-movers-b.txt (cú pháp ở tools/prepare2026/README.md). Flashcards: data/vocab.txt.
Bài luyện Part: chép từ trang movers-b đã có (plan.py), ảnh và audio vẫn dùng của trang gốc.
Dùng: python3 tools/movers24/build.py
Sau đó: python3 tools/flash/apply.py grf-movers-b-24-day{1,2,3,9,10,11,12,17,18,19,20}   (thẻ 2 mặt, audio)
        python3 tools/movers24/build.py --plan   (ghi 24 buổi vào lesson-plan-src/plans.json), rồi python3 kids/_src/lpweb_extra.py"""
import glob, html, json, os, re, shutil, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)
from plan import DAYS
sys.path.insert(0, os.path.join(ROOT, 'tools', 'prepare2026'))
import importlib.util
sp = importlib.util.spec_from_file_location('pr_build', os.path.join(ROOT, 'tools', 'prepare2026', 'build.py'))
P = importlib.util.module_from_spec(sp); sp.loader.exec_module(P)

LV, NAME, SLUG = 'grf-movers-b', 'GRF Movers B', 'grf-movers-b-24'
P.HERE = HERE; P.NAME = {LV: NAME}; P.lvname = lambda level: NAME
e = html.escape
PICD = os.path.join(ROOT, 'grf', 'pics'); GV = 2
from tranh import EMO, WORD, PEOPLE   # tranh cho từ vựng, từ khoá trong câu


def pic(name):
    """tên tranh: ưu tiên tranh vẽ grf/pics, chưa vẽ thì dùng biểu tượng theme/fc/i, không có thì None"""
    if os.path.exists(f'{PICD}/{name}.webp'): return name
    if name in EMO:
        assert os.path.exists(os.path.join(ROOT, 'theme/fc/i', EMO[name] + '.webp')), name
        return '@' + EMO[name]
def slug(w): return re.sub(r"[^a-z]+", '-', w.lower()).strip('-')
def guess(t):
    """tranh cho một câu: danh từ hoặc động từ cụ thể xuất hiện đầu tiên trong danh sách WORD; người chỉ dùng khi câu không có gì khác"""
    t = ' ' + re.sub(r"[^a-z' ]", ' ', re.sub(r'<[^>]+>|→.*|\[\[([^\]|]+)[^\]]*\]\]', r' \1 ', t).lower()) + ' '
    t = t.replace(' glasses of ', ' ')   # ly nước, không phải mắt kính
    t = re.sub(r' (red|yellow|blue|green|purple|black|brown|pink|white|orange) \w+', ' ', t)   # câu có màu: tranh khác màu sẽ gây hiểu nhầm
    hit = [(t.index(f' {w} ') + 1000 * (n in PEOPLE), n) for w, n in WORD.items() if f' {w} ' in t and pic(n)]
    return pic(min(hit)[1]) if hit else None
def withpic(L, key):
    """gắn tranh cho các câu nếu phần lớn câu có tranh khác nhau"""
    seen = {x['p'] for x in L if x.get('p')}   # tranh ghi tay trong data ("> câu | tên-tranh") thì giữ nguyên
    ps = [None if x.get('p') else guess(key(x)) for x in L]
    for x, p in zip(L, ps):
        if p and p not in seen: x['p'] = p; seen.add(p)
    return L


def g_section(sec):
    """một mục trong data/grf-movers-b.txt -> khối bài của grf/g.js"""
    ls = [l for _, l in sec['ls']]; note = [l[2:] for l in ls if l[0] == '#']; B = []; kind = ''
    if note: B.append({'t': 'note', 'html': '<br>'.join(note)})
    extra = [w.strip() for l in ls if l[0] == '!' for w in l[1:].split(',') if w.strip()]; bank = any(l[0] == '!' for l in ls)
    q = [l[2:] for l in ls if l[0] == '?']; opt = next((l[2:].split(' / ') for l in ls if l[0] == 'O'), None)
    text = [l[2:] for l in ls if l[0] == '|']; title = next((l[2:] for l in ls if l[0] == 'T'), None)
    if opt:
        pr = [[x.split(' => ')[0], opt['ABCDEFGHIJ'.index(x.split(' => ')[1].strip())].strip()] for x in q]
        B.append({'t': 'bank', 'words': opt, 'items': withpic([{'q': a + (' _' if a[-1] not in '.?!' else '<br>_'), 'a': b} for a, b in pr], lambda x: x['q'])}); kind = 'Matching'
    elif q:
        its = []
        for x in q:
            a, _, ex = x.partition(' :: '); a, o = a.split(' => '); o = [z.strip() for z in o.split(' / ')]; r = next(z[1:] for z in o if z[0] == '*')
            its.append({'q': a.replace('__', '_'), 'o': [z.lstrip('*') for z in o], 'a': r, **({'x': ex} if ex else {})})
        B.append({'t': 'choice', 'items': withpic(its, lambda x: x['q'].replace('_', x['a']))}); kind = 'Quiz'
    elif text and any('{1}' in t for t in text):
        ch = {int(m[1]): m[2] for l in ls for m in [re.match(r'(\d+) => (.+)', l)] if m}
        P_ = []
        for n in sorted(ch):
            o = [z.strip() for z in ch[n].split(' / ')]; P_.append({'q': f'Chỗ trống ({n})', 'o': [z.lstrip('*') for z in o], 'a': next(z[1:] for z in o if z[0] == '*')})
        h = f'<h3 class="g-h">{e(title)}</h3>' + ''.join('<p>' + re.sub(r'\{(\d+)\}', r'<b>(\1) ______</b>', t) + '</p>' for t in text)
        B.append({'t': 'read', 'html': h, 'parts': [{'t': 'choice', 'items': P_}]}); kind = 'Reading'
    elif text:
        t = [re.sub(r'\[\[([^\]]+)\]\]', r'[\1]', x) for x in text]; w = [m.split('|')[0] for x in t for m in re.findall(r'\[([^\]]+)\]', x)]
        B.append({'t': 'bank', 'h': title, 'words': P.random.Random(5).sample(w + extra, len(w + extra)), 'text': t} if bank or '(' not in ''.join(t) else {'t': 'cloze', 'h': title, 'text': t}); kind = 'Reading'
    elif any(l[0] == '>' for l in ls):
        its = [dict(zip(('s', 'p'), [z.strip() for z in l[2:].split(' | ', 1)])) for l in ls if l[0] == '>']   # "> câu | tên-tranh": chỉ định tranh khi máy đoán sai
        B.append({'t': 'order', 'items': withpic(its, lambda x: x['s'])}); kind = 'Sentences'
    else:
        its = []
        for l in ls:
            if l[0] != '_': continue
            m = re.findall(r'\[\[([^\]]+)\]\]', l); assert len(m) == 1, l
            its.append({'q': re.sub(r'\[\[[^\]]+\]\]', '_', l[2:]), 'a': m[0].split('|')})
        full = lambda x: x['q'].replace('_', x['a'][0])
        if bank:
            w = [x['a'][0] for x in its] + extra; B.append({'t': 'bank', 'words': P.random.Random(5).sample(w, len(w)), 'items': withpic(its, full)}); kind = 'Word bank'
        else: B.append({'t': 'type', 'items': withpic(its, full)}); kind = 'Type the answer'
    for b in B:
        if b['t'] == 'choice' and any(len(o) > 22 for x in b['items'] for o in x['o']) and not any('p' in x for x in b['items']): b['one'] = 1
    return B, kind


def games():
    G, cur = {}, None
    for l in open(os.path.join(HERE, 'data', 'tro-choi.txt'), encoding='utf-8'):
        l = l.strip()
        if not l or l.startswith('//'): continue
        if l.startswith('== '): cur = G[int(l[3:])] = []; continue
        k, r = l.split(' ', 1); L = [x.strip() for x in r.split(';')]
        if k == 'sort': t, *g = r.split(' / '); cur.append({'t': 'sort', 'h': '🎮 ' + t, 'groups': g, 'items': []})
        elif k in ('match', 'pairs'): cur.append({'t': k, 'h': '🎮 ' + r, **({'pairs': [], 'txt': 1} if k == 'match' else {'cards': []})})
        elif k == 'pop': cur.append({'t': 'pop', 'h': '🎈 Bắn bóng bay', 'q': r, 'items': []})
        elif k.isdigit(): cur[-1]['items'] += [[x.replace('___', '…'), int(k) - 1] for x in L]
        elif k in '+-': cur[-1]['items'] += [[x, int(k == '+')] for x in L]
        elif k == '=':
            a, b = r.split(' | '); c = cur[-1]; c['pairs'].append([a, b]) if c['t'] == 'match' else c['cards'].append(['=' + a, b])
        else: raise SystemExit(l)
    return G


VOICE = {'G': 'en-GB-MaisieNeural', 'B': 'en-US-AnaNeural', 'W': 'en-GB-SoniaNeural', 'M': 'en-GB-RyanNeural'}
def listening():
    D, cur = {}, None
    for l in open(os.path.join(HERE, 'data', 'nghe.txt'), encoding='utf-8'):
        l = l.strip()
        if not l or l.startswith('//'): continue
        m = re.match(r'== (\d+) (.+)', l)
        if m: cur = D[int(m[1])] = {'title': m[2], 'say': [], 'q': [], 'text': [], 'x': []}; continue
        k, r = l[0], l[2:].strip()
        if k in VOICE and l[1] == ':': cur['say'].append((k, r))
        elif k == '?':
            a, ex = r.split(' :: '); a, o = a.split(' => '); o = o.split(' / '); it = {'q': a, 'o': o, 'x': f'“{ex}”'}
            cur['q'].append(it)
        elif k == '|': cur['text'].append(r)
        elif k == '!': cur['x'] += r.split(', ')
        else: raise SystemExit(l)
    for d, c in D.items():
        w = [x for t in c['text'] for x in re.findall(r'\[([^\]]+)\]', t)]; assert len(c['q']) == 5 and len(w) >= 4, d
        w += c.pop('x'); c['words'] = P.random.Random(d).sample(w, len(w))
    return D


def words_page(day, cards):
    """trang trò chơi từ vựng: nối tranh, ô chữ (hoặc tìm từ), xếp chữ cái"""
    C = [(c['a']['t'], re.split(r' [–—] ', c['b']['t'])[0]) for c in cards]; pics = [(w, pic(slug(w))) for w, _ in C]; pics = [(w, p) for w, p in pics if p]
    B = []; seen = set(); mt = []
    for w, p in pics:
        if p not in seen: mt.append([p, w]); seen.add(p)
    if len(mt) >= 4: B.append({'t': 'match', 'h': 'Part 1. Look and match', 'pairs': mt[:9]})
    one = [(w, d) for w, d in C if re.fullmatch(r'[a-z]{3,10}', w)]
    P.random.Random(day).shuffle(one); dp = dict(pics)
    cw, rest = one[:7], one[7:]
    if len(cw) > 3: B.append({'t': 'cross', 'h': f'Part {len(B) + 1}. Crossword: read the clue and write the word', 'words': [[w, d] for w, d in cw]})
    long_ = [(w, d) for w, d in C if (w, d) not in cw and re.fullmatch(r"[a-z' ]{3,18}", w)][:6]
    if len(long_) >= 3: B.append({'t': 'letters', 'h': f'Part {len(B) + 1}. Put the letters in order', 'items': [{'w': w, 'q': d, **({'p': dp[w]} if w in dp else {})} for w, d in long_]})
    if len(one) > 3: B.append({'t': 'ws', 'h': '🔎 Trò chơi: tìm từ ẩn', 'seed': day * 31, 'words': [[w, dp.get(w)] if dp.get(w) else [w] for w, _ in one if len(w) <= 9][-6:]})
    return B


def count(bs):
    n = 0
    for b in bs:
        if b['t'] == 'read': n += count(b['parts'])
        elif b['t'] in ('bank', 'cloze') and 'text' in b: n += sum(len(re.findall(r'\[[^\]]+\]', l)) for l in b['text'])
        elif b['t'] == 'match': n += len(b['pairs'])
        elif b['t'] == 'cross': n += len(b['words'])
        elif b['t'] == 'names': n += sum(v is not None for v in b['names'].values())
        elif b['t'] not in ('note', 'audio', 'flash', 'pairs', 'pop', 'ws'): n += len(b['items'])
    return n


def g_page(day, n, N, title, tag, boo, desc, bs):
    c = count(bs); css = ''.join(f'<link rel="stylesheet" href="../../prepare-2026/assets/{x}.css?v=1">\n' for x in ('peek', 'day6', 'bank', 'ow'))
    return f'''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bài {n} · {e(title)} · {NAME} · Day {day} · PEEKABOO</title>
<link rel="icon" href="../../prepare-2026/assets/logo-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">
{css}<link rel="stylesheet" href="../../theme/ws.css?v=1">
<link rel="stylesheet" href="../../grf/g.css?v={GV}">
<script src="../../prepare-2026/assets/peek.js?v=1"></script>
<script src="../../prepare-2026/assets/day6.js?v=1"></script>
<script src="../../prepare-2026/assets/bank.js?v=1"></script>
<script src="../../grf/g.js?v={GV}"></script>
</head>
<body class="ws ws-ex">
<div class="zbar"><a class="home" href="../">🏠 {NAME} · Day {day}</a><div class="zoom" aria-label="Phóng to thu nhỏ"><button id="zout" type="button" aria-label="Thu nhỏ">−</button><span id="zv">100%</span><button id="zin" type="button" aria-label="Phóng to">+</button><button id="zreset" type="button" aria-label="Về 100%" style="font-size:14px">↺</button></div></div>
<div class="page">
<header class="ws-top ws-sm"><div class="ws-in"><div class="ws-hero"><div class="ws-txt"><span class="ws-pill">{NAME} · DAY {day} · BÀI {n}</span><h1>{e(title)}</h1><p>{tag} · {c} câu</p></div><img class="ws-boo" src="../../theme/boo/{boo}.png" alt=""></div></div></header>
<main class="wrap">
<section class="card wide"><h2><span class="tag">{tag}</span> {e(title)}</h2><div class="rub"><p>👉 {desc}</p><ul style="margin:6px 0 0"><li><b>First Attempt:</b> làm hết rồi bấm Nộp bài, web hiện điểm và câu đúng/sai, chưa hiện đáp án.</li><li><b>Retry:</b> chỉ làm lại những câu sai.</li><li><b>Final Review:</b> hiện đáp án đúng.</li></ul></div><div id="m"></div><div id="fm"></div></section>
<nav class="nav">{'<a href="../">← Danh sách bài</a>' if n == 1 else f'<a href="../bai-{n - 1}/">← Bài {n - 1}</a>'}{'<a href="../">Danh sách bài →</a>' if n == N else f'<a href="../bai-{n + 1}/">Bài {n + 1} →</a>'}</nav>
<p style="text-align:center;color:#9a8a6a;font-size:14px;margin-top:14px">PEEKABOO ENGLISH CENTER · Hotline 0888 545 159</p>
</main></div>
<script>
G.page({json.dumps(bs, ensure_ascii=False).replace('</', '<\\/')});
</script>
<script src="../../lookup/lookup.js" defer></script>
</body>
</html>
'''


DESC = {'Quiz': 'Đọc câu, nhìn tranh và chọn đáp án đúng.', 'Matching': 'Bấm từ trong khung rồi bấm ô trống đúng.', 'Word bank': 'Bấm từ trong khung rồi bấm ô trống để điền vào câu.', 'Type the answer': 'Đọc câu rồi gõ từ còn thiếu.',
        'Sentences': 'Bấm các từ theo đúng thứ tự để thành câu. Bấm lại vào từ để bỏ ra.', 'Reading': 'Đọc bài rồi hoàn thành các chỗ trống.'}
BOO = {'Quiz': 'gram', 'Matching': 'gram', 'Word bank': 'gram', 'Type the answer': 'gram', 'Sentences': 'gram', 'Reading': 'read'}


async def _tts(jobs):
    ca = os.path.expanduser('~/.ccr/ca-bundle.crt')
    import certifi
    if os.path.exists(ca): certifi.where = lambda: ca
    import edge_tts, asyncio, subprocess, tempfile
    sem = asyncio.Semaphore(10)
    async def one(v, t, f):
        async with sem:
            for k in range(5):
                try: await edge_tts.Communicate(t, VOICE[v], rate='-10%').save(f); return
                except Exception: await asyncio.sleep(2 * (k + 1))
            raise SystemExit('lỗi audio: ' + t)
    async def job(L, out):
        with tempfile.TemporaryDirectory() as d:
            await asyncio.gather(*(one(v, t, f'{d}/{i}.mp3') for i, (v, t) in enumerate(L)))
            inp = []; f = ''.join(f'[{i}:a]silenceremove=stop_periods=-1:stop_duration=0.35:stop_threshold=-45dB,apad=pad_dur=0.55[a{i}];' for i in range(len(L)))
            for i in range(len(L)): inp += ['-i', f'{d}/{i}.mp3']
            f += ''.join(f'[a{i}]' for i in range(len(L))) + f'concat=n={len(L)}:v=0:a=1'
            os.makedirs(os.path.dirname(out), exist_ok=True)
            await asyncio.to_thread(subprocess.run, ['ffmpeg', '-loglevel', 'error', '-y', *inp, '-filter_complex', f, '-ac', '1', '-b:a', '48k', out], check=True)
    await asyncio.gather(*(job(*j) for j in jobs))


def audio(D):
    """audio bài nghe: grf/nghe/<mã>.mp3, đổi lời thoại thì mã đổi"""
    import asyncio, hashlib; jobs = []
    for c in D.values():
        c['f'] = hashlib.sha1(json.dumps([c['say'], VOICE]).encode()).hexdigest()[:12]; o = os.path.join(ROOT, 'grf', 'nghe', c['f'] + '.mp3')
        if not os.path.exists(o): jobs.append((c['say'], o))
    if jobs: asyncio.run(_tts(jobs))
NAV = '''<nav style="max-width:1080px;margin:0 auto;padding:0 max(3vw,10px) 60px;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">%s</nav>
'''
A = '<a href="%s" style="font:800 16px/1.2 \'Baloo 2\',sans-serif;text-decoration:none;background:#1f7a65;color:#fff;border-radius:999px;padding:12px 18px">%s</a>'


def vocab():
    V, cur = {}, None
    for no, ln in enumerate(open(os.path.join(HERE, 'data', 'vocab.txt'), encoding='utf-8'), 1):
        ln = ln.strip()
        if not ln or ln.startswith('//'): continue
        m = re.match(r'== (\d+) (.+)$', ln)
        if m: cur = V[int(m[1])] = (m[2], []); continue
        w, en, vi = ln.split('|')
        cur[1].append({'a': {'t': w}, 'b': {'t': f'{en} – {vi}'}})
    return V


def part_page(src, day, n, total):
    """chép 1 trang bài luyện Part: đổi số Day, số bài, đường dẫn ảnh và audio"""
    d = src.split('/')[0]; s = open(os.path.join(ROOT, src, 'index.html'), encoding='utf-8').read()
    h1 = re.search(r'<h1>(.*?)</h1>', s, re.S)[1]; t = html.unescape(re.sub(r'^Bài \d+ – ', '', h1))
    if src.startswith('movers-b3'): t = 'Reading & Writing ' + t.split(':')[0]
    test = re.search(r'(Succeed Test \d+|Collins Test \d+)', re.search(r'<span class="brand">.*?</span>', s, re.S)[0])[1]
    def sub(pat, rep, s, cnt=1):
        s, k = re.subn(pat, lambda m: rep, s, count=cnt, flags=re.S); assert k, (src, pat); return s
    s = sub(r'<title>.*?</title>', f'<title>Bài {n} · {e(t)} · {NAME} · Day {day} · PEEKABOO</title>', s)
    s = sub(r'<span class="brand">.*?</span>', f'<span class="brand"><i>🐰</i>Peekaboo {NAME} · Day {day} · Bài {n}</span>', s)
    s = sub(r'<h1>.*?</h1>', f'<h1>Bài {n} – {e(t)}</h1>', s)
    s = s.replace('../img/', f'../../{d}/img/')
    s = re.sub(r'(?<![\w/])audio/(?=[\w-]+\.mp3)', f'../../{src}/audio/', s)
    for x in set(re.findall(r'\.\./\.\./(movers-b[\w/-]+\.(?:mp3|jpg|png|webp))', s)): assert os.path.exists(os.path.join(ROOT, x)), x
    nav = A % (f'../bai-{n - 1}/', f'← Bài {n - 1}') + (A % (f'../bai-{n + 1}/', f'Bài {n + 1} →') if n < total else A % ('../', 'Danh sách bài →'))
    i = s.rindex('</main>') + 7
    return s[:i] + '\n' + NAV % nav + s[i:], t, test


def hub(day, topic, gr, voc, rows):
    s = P.hub(LV, str(day), topic, rows)
    s = s.replace('<span class="y26">2026</span>', '<span class="y26">24 lessons</span>').replace('<p>Lộ trình 2026 · giáo trình Prepare</p>', '<p><b>Ngữ pháp:</b> ' + e(' · '.join(gr)) + (f'<br><b>Từ vựng:</b> {e(" · ".join(voc))}' if voc else '') + '</p>')
    s = re.sub(r'theme/boo/(ket|read)\.png" alt=""></div>\n</div></header>', 'theme/boo/movers.png" alt=""></div>\n</div></header>', s)
    assert '2026' not in s.replace('prepare-2026', ''), day
    return s


def main():
    V, SEC, GAME, NGHE = vocab(), P.parse(LV), games(), listening(); total = 0; audio(NGHE)
    assert set(GAME) == set(NGHE) == set(DAYS)
    X4 = {d for d in DAYS if (str(d), 4) in SEC}   # bài thứ 4: ngữ pháp + từ vựng cùng buổi
    assert set(SEC) == {(str(d), k) for d in DAYS for k in (1, 2, 3)} | {(str(d), 4) for d in X4}
    for day, (topic, gr, voc, parts) in DAYS.items():
        assert (day in V) == bool(voc), day
        out = os.path.join(ROOT, f'{SLUG}-day{day}')
        if os.path.isdir(out): shutil.rmtree(out)   # thư mục do chính script này sinh
        N = 2 * (day in V) + 4 + (day in X4) + len(parts); rows, n = [], 0
        def save(h):
            os.makedirs(os.path.join(out, f'bai-{n}')); open(os.path.join(out, f'bai-{n}', 'index.html'), 'w', encoding='utf-8').write(h)
        if day in V:
            n += 1; t, cards = V[day]; title = 'Flashcards – ' + t
            save(P.ww_page(LV, str(day), n, N, title, 'flash', cards, len(cards))); rows.append((title, f'{len(cards)} thẻ', 'flash'))
            n += 1; bs = words_page(day, cards); title = 'Word games – ' + t
            save(g_page(day, n, N, title, 'Word games', 'pairs', 'Nối từ với tranh, giải ô chữ, xếp chữ cái, rồi chơi tìm từ ẩn.', bs)); rows.append((title, f'Trò chơi từ vựng · {count(bs)} câu', 'pairs'))
        for k in (1, 2, 3, 4)[:3 + (day in X4)]:
            n += 1; sec = SEC[(str(day), k)]; bs, tag = g_section(sec); d = DESC[tag]
            if k == 1: i = int(bs[0]['t'] == 'note'); bs[i:i] = GAME[day]; bs[-1]['h'] = '✏️ Luyện tập'; d = 'Đọc bảng ngữ pháp, chơi trò chơi rồi làm phần luyện tập.'
            save(g_page(day, n, N, sec['title'], tag, BOO[tag], d, bs)); rows.append((sec['title'], ('Trò chơi và ' + tag if k == 1 else tag) + f' · {count(bs)} câu', BOO[tag]))
        n += 1; c = NGHE[day]; title = 'Listening – ' + c['title']; au = '../../grf/nghe/' + c['f']
        bs = [{'t': 'choice', 'h': 'Part 1. Listen and choose', 'au': '../' + au, 'items': [{k: v for k, v in x.items()} for x in c['q']]}, {'t': 'bank', 'h': 'Part 2. Complete the sentences', 'words': c['words'], 'text': c['text']}]
        save(g_page(day, n, N, title, 'Listening', 'listen', 'Nghe đoạn hội thoại rồi làm bài. Có thể nghe lại nhiều lần.', bs)); rows.append((title, f'Bài nghe · {count(bs)} câu', 'listen'))
        same = [part_page(x, day, 1, 1)[1] for x in parts]
        for src in parts:
            n += 1; h, t, test = part_page(src, day, n, N); save(h)
            if same.count(t) > 1: t += f' ({test})'   # hai bài cùng Part: thêm số đề để phân biệt
            rows.append((t, f'Luyện đề · {test}', 'listen' if 'Listening' in t else 'read'))
        open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(hub(day, topic, gr, voc, rows)); total += n
    print(len(DAYS), 'Day ·', total, 'bài')


def plans():
    """24 buổi cho kids/_src/lpplan.py"""
    fp = os.path.join(os.environ.get('LP_SRC', '/mnt/project-files/lesson-plan-src'), 'plans.json'); J = json.load(open(fp, encoding='utf-8'))
    TEST = {8: 'TEST 1', 16: 'TEST 2', 24: 'TEST 3'}; L = []
    for d in range(1, 25):
        x = {'day': d, 'part': 'B1' if d < 9 else 'B2' if d < 17 else 'B3'}
        if d in DAYS: x['lesson'] = [DAYS[d][0]]; x['gr'] = DAYS[d][1]; x['voc'] = DAYS[d][2]
        if d == 23: x['lesson'] = ['Review', 'Speaking practice for Test 3']
        if d in TEST: x['lesson'] = [TEST[d]] + x.get('lesson', [])
        L.append({k: v for k, v in x.items() if v})
    J[SLUG] = L
    return fp, J


def flash_pics():
    """chạy sau tools/flash/apply.py: thẻ dùng tranh vẽ nếu có, bỏ biểu tượng không khớp từ"""
    n = 0
    for fp in glob.glob(os.path.join(ROOT, 'grf-movers-b-24-day*/bai-1/index.html')):
        s = open(fp, encoding='utf-8').read(); m = re.search(r"PKFlash\('m',(\[.*?\])(?=[,)])", s, re.S)
        if not m: continue
        C = json.loads(m[1])
        for c in C:
            p = pic(slug(c['w'])); c.pop('pic', None); c.pop('img', None)
            if p and p[0] == '@': c['pic'] = p[1:]
            elif p: c['pic'] = '../../../grf/pics/' + p   # theme/flash.js ghép vào sau theme/fc/i/
            n += bool(p)
        open(fp, 'w', encoding='utf-8').write(s[:m.start(1)] + json.dumps(C, ensure_ascii=False).replace('</', '<\\/') + s[m.end(1):])
    print(n, 'thẻ có tranh')


if __name__ == '__main__':
    if '--flash' in sys.argv: flash_pics(); sys.exit()
    if '--plan' in sys.argv:
        fp, J = plans(); open(fp, 'w', encoding='utf-8').write(json.dumps(J, ensure_ascii=False, indent=0) + '\n')
    else: main()
