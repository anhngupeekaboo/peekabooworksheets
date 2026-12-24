"""Chuyển link Wordwall / Liveworksheets cũ trong lesson plan thành bài GitHub.
Dữ liệu vào (tạo khi rà lesson plan, không commit):
  /tmp/lk/plan.json   – các ô Worksheets có link cũ {level, sid, tab, cell, row, col, text, urls}
  /tmp/lk/wwmap.txt   – playId:guid:template
  /tmp/ww/cache/<guid>.json – content model Wordwall
  /tmp/lk/lw.json     – phiếu Liveworksheets {query: {t, im, f}}
Ra: <level>-day<N>/ (index + bai-k) và /tmp/lk/cells.json (nội dung ô mới để ghi lại vào sheet).
Dùng: python3 tools/oldlinks/build.py [level ...] [--no-media]"""
import os, re, sys, json, html, shutil, hashlib, urllib.request, urllib.parse, asyncio, io

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
HERE = os.path.dirname(os.path.abspath(__file__))
SRC_ASSETS = os.path.join(ROOT, 'grf-flyers-c-day1', 'assets')
ASSETS = ['peek.js', 'peek.css', 'day6.js', 'day6.css', 'bank.js', 'bank.css', 'hub.css', 'logo-icon.png']
CDN = 'https://user.cdn.wordwall.net/'
LW = 'https://www.liveworksheets.com/sites/default/files/def_files/'
GH = 'https://anhngupeekaboo.github.io/peekabooworksheets/'
e = html.escape
NAME = {'grf-starters-a': 'GRF Starters A', 'grf-starters-b': 'GRF Starters B', 'grf-starters-c': 'GRF Starters C',
        'grf-movers-a': 'GRF Movers A', 'grf-flyers-a': 'GRF Flyers A', 'flyers-c': 'Flyers C', 'ket-a': 'KET A'}
KIDS = {'grf-starters-a', 'grf-starters-b', 'grf-starters-c'}
MEDIA = '--no-media' not in sys.argv

WW = {}
for x in open('/tmp/lk/wwmap.txt').read().split():
    pid, g, t = x.split(':')[:3]
    WW[pid] = (g, int(t))
LWD = json.load(open('/tmp/lk/lw.json'))

def lwkey(u):
    if '?' not in u:
        return 'P' + u.split('liveworksheets.com', 1)[1]
    q = u.split('?', 1)[1].replace('&ms=uz', '').replace('&mw=hs', '')
    return q[9:] if q.startswith('a=c&sr=n&') else q

def clean(t):
    t = re.sub(r'<[^>]+>', '', t or '')
    return html.unescape(t).strip()

def get(url, path):
    if os.path.exists(path) and os.path.getsize(path) > 0:
        return open(path, 'rb').read()
    os.makedirs(os.path.dirname(path), exist_ok=True)
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    data = urllib.request.urlopen(req, timeout=60).read()
    open(path, 'wb').write(data)
    return data

# ---------------------------------------------------------------- media
def save_img(src, outdir, maxw=600):
    """Wordwall image -> assets/img/<hash>.jpg (đường dẫn tương đối từ bai-k/)."""
    if not src:
        return None
    name = hashlib.md5(src.encode()).hexdigest()[:12] + '.jpg'
    dst = os.path.join(outdir, 'assets', 'img', name)
    if MEDIA and not os.path.exists(dst):
        from PIL import Image
        raw = get(CDN + 'content-images/' + src, f'/tmp/ww/cache/img/{src.split("/")[-1]}')
        im = Image.open(io.BytesIO(raw))
        if im.mode in ('RGBA', 'LA', 'P'):
            im = im.convert('RGBA'); bg = Image.new('RGB', im.size, 'white'); bg.paste(im, mask=im.split()[-1]); im = bg
        im = im.convert('RGB')
        if im.width > maxw:
            im = im.resize((maxw, int(im.height * maxw / im.width)))
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        im.save(dst, quality=82)
    return '../assets/img/' + name

TTS = []  # (text, voice, path)
def tts(text, outdir, level):
    text = (text or '').strip()
    if not text or len(text) > 200:
        return None
    voice = ('en-GB-MaisieNeural' if len(TTS) % 2 == 0 else 'en-US-AnaNeural') if level in KIDS else 'en-GB-SoniaNeural'
    name = hashlib.md5((voice + '|' + text).encode()).hexdigest()[:12] + '.mp3'
    dst = os.path.join(outdir, 'assets', 'tts', name)
    TTS.append((text, voice, dst))
    return '../assets/tts/' + name

async def run_tts(jobs):
    import certifi
    certifi.where = lambda: os.path.expanduser('~/.ccr/ca-bundle.crt')
    import edge_tts
    sem = asyncio.Semaphore(8)
    async def one(text, voice, out):
        if os.path.exists(out) and os.path.getsize(out) > 0:
            return
        cache = f'/tmp/lk/tts/{os.path.basename(out)}'
        if os.path.exists(cache) and os.path.getsize(cache) > 0:
            os.makedirs(os.path.dirname(out), exist_ok=True); shutil.copy(cache, out); return
        async with sem:
            for k in range(4):
                try:
                    os.makedirs('/tmp/lk/tts', exist_ok=True)
                    await edge_tts.Communicate(text, voice, rate='-10%').save(cache)
                    os.makedirs(os.path.dirname(out), exist_ok=True); shutil.copy(cache, out); return
                except Exception:
                    if k == 3:
                        print('TTS fail', text); return
                    await asyncio.sleep(2 + 2 * k)
    await asyncio.gather(*[one(*j) for j in jobs])

# ---------------------------------------------------------------- Wordwall -> page spec
def node(x, outdir, level, speak=False):
    t = clean((x or {}).get('text'))
    d = {'t': t}
    img = save_img((x or {}).get('image'), outdir)
    if img: d['img'] = img
    if speak and t:
        a = tts(t, outdir, level)
        if a: d['aud'] = a
    return d

TPL_NAME = {76: 'Flashcards', 3: 'Matching', 79: 'Matching', 38: 'Listen and match', 5: 'Quiz', 69: 'Quiz',
            89: 'Type the answer', 36: 'Choose the correct word', 2: 'Group sort', 72: 'Unjumble'}

def ww_spec(pid, outdir, level):
    g, tpl = WW[pid]
    js = json.load(open(f'/tmp/ww/cache/{g}.json'))
    c = js['content']; seed = int(g[:6], 16)
    if 'pairs' in c and tpl == 76:
        cards = []
        for p in c['pairs']:
            a, b = node(p['primary'], outdir, level), node(p['secondary'], outdir, level)
            word = a['t'] or b['t']
            if word:
                au = tts(word, outdir, level)
                if au: a['aud'] = au
            if not a.get('img') and b.get('img') and a['t'] == b['t']:
                a['img'] = b['img']
            cards.append({'a': a, 'b': b})
        return 'flash', cards, len(cards)
    if 'pairs' in c and tpl == 72:
        s = [clean(p['primary']['text']) for p in c['pairs'] if clean(p['primary']['text'])]
        return 'unjumble', s, len(s)
    if 'pairs' in c:
        pairs = []
        for p in c['pairs']:
            a, b = node(p['primary'], outdir, level), node(p['secondary'], outdir, level, speak=bool(p['secondary'].get('sound')))
            if not a['t'] and b['t'] and a.get('img'):   # ảnh ở vế trái, chữ ở vế phải → đảo
                a, b = b, a
            if not b['t'] and not b.get('img') and not b.get('aud'):
                continue
            pairs.append({'a': a, 'b': b})
        return 'match', pairs, len(pairs)
    if 'questions' in c and tpl == 89:
        qs = []
        for q in c['questions']:
            qq = node(q['question'], outdir, level, speak=bool(q['question'].get('sound')))
            ans = [clean(q['primaryAnswer']['text'])] + [clean(x['text']) for x in q.get('secondaryAnswers', [])]
            qs.append({'q': qq, 'a': [a for a in ans if a]})
        return 'type', qs, len(qs)
    if 'questions' in c:
        qs = []
        for q in c['questions']:
            qq = node(q['question'], outdir, level, speak=bool(q['question'].get('sound')))
            opts = [node(a, outdir, level) for a in q['answers']]
            ok = [i for i, a in enumerate(q['answers']) if a.get('isCorrect')]
            if not ok or not opts:
                continue
            qs.append({'q': qq, 'opts': opts, 'a': ok[0]})
        return 'mcq', qs, len(qs)
    if 'sentences' in c:
        qs = []
        for s in c['sentences']:
            m = re.search(r'\[([^\]]+)\]', s['markupText'])
            if not m: continue
            right = m.group(1); opts = [right] + list(s.get('wrongWords', []))
            import random
            r = random.Random(seed + len(qs)); r.shuffle(opts)
            q = {'t': e(s['markupText'][:m.start()]) + '<b class="bl">_____</b>' + e(s['markupText'][m.end():])}
            img = save_img(s.get('image'), outdir)
            if img: q['img'] = img
            qs.append({'q': q, 'opts': [{'t': o} for o in opts], 'a': opts.index(right)})
        return 'mcq', qs, len(qs)
    if 'groups' in c:
        heads = [clean(gr['header']['text']) or f'Nhóm {i+1}' for i, gr in enumerate(c['groups'])]
        qs = []
        for gi, gr in enumerate(c['groups']):
            for it in gr['items']:
                q = node(it, outdir, level)
                qs.append({'q': q, 'opts': [{'t': h} for h in heads], 'a': gi})
        import random
        random.Random(seed).shuffle(qs)
        return 'mcq', qs, len(qs)
    if 'items' in c and tpl == 38:   # Anagram: xáo chữ cái, học sinh gõ lại từ đúng (có giọng đọc)
        import random
        qs = []
        for k, it in enumerate(c['items']):
            w = clean(it['text'])
            if not w: continue
            ls = list(w.replace(' ', '')); r = random.Random(seed + k)
            for _ in range(8):
                r.shuffle(ls)
                if ''.join(ls) != w.replace(' ', ''): break
            q = {'t': '<b class="anag">' + ' '.join(x.upper() for x in ls) + '</b>'}
            img = save_img(it.get('image'), outdir)
            if img: q['img'] = img
            au = tts(w, outdir, level)
            if au: q['aud'] = au
            qs.append({'q': q, 'a': [w]})
        return 'type', qs, len(qs)
    if 'items' in c:   # danh sách từ (thẻ ngẫu nhiên / vòng quay) → thẻ từ có giọng đọc
        cards = []
        for it in c['items']:
            a = node(it, outdir, level)
            if not a['t'] and not a.get('img'): continue
            if a['t']:
                au = tts(a['t'], outdir, level)
                if au: a['aud'] = au
            cards.append({'a': a, 'b': {'t': a['t']}})
        return 'flash', cards, len(cards)
    raise ValueError(f'unknown template {tpl} {pid}')

# ---------------------------------------------------------------- Liveworksheets -> sheet spec
def lw_spec(url, outdir):
    k = lwkey(url)
    d = LWD.get(k)
    if not d:
        return None
    from PIL import Image
    wsid = None
    pages = []
    for p in d['im']:
        name = p.split('/')[-1]
        wsid = p.split('/')[-2]
        dst = os.path.join(outdir, 'assets', 'lw', wsid, name.rsplit('.', 1)[0] + '.jpg')
        if MEDIA and not os.path.exists(dst):
            raw = get(LW + p, f'/tmp/lk/lwimg/{wsid}/{name}')
            im = Image.open(io.BytesIO(raw)).convert('RGB')
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            im.save(dst, quality=78, optimize=False)
        w, h = Image.open(dst).size if os.path.exists(dst) else (1000, 1294)
        pages.append({'src': f'../assets/lw/{wsid}/' + os.path.basename(dst), 'h': round(h * 1000 / w)})
    folder = '/'.join(d['im'][0].split('/')[:-1]) if d['im'] else ''
    for f in d['f']:
        a = f[0]
        if a.startswith('playmp3:') and MEDIA and folder:
            dst = os.path.join(outdir, 'assets', 'lw', wsid, a[8:])
            if not os.path.exists(dst):
                try:
                    os.makedirs(os.path.dirname(dst), exist_ok=True)
                    open(dst, 'wb').write(get(LW + folder + '/' + urllib.parse.quote(a[8:]), f'/tmp/lk/lwimg/{wsid}/{a[8:]}'))
                except Exception as ex:
                    print('mp3 fail', a, ex)
    H = sum(p['h'] for p in pages)
    n = sum(1 for f in d['f'] if not re.match(r'^(https?:|playmp3:|print:|link:|join:|drag:|select:no|tick:no)', f[0]))
    return {'pages': pages, 'h': H, 'f': d['f'], 'dir': f'../assets/lw/{wsid}/'}, n, d['t']

# ---------------------------------------------------------------- HTML
def page(level, day, n, total, title, sub, body, script):
    crumb = f'{NAME[level]} · Day {day}'
    prev = '../' if n == 1 else f'../bai-{n-1}/'
    nxt = '../' if n == total else f'../bai-{n+1}/'
    return f'''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bài {n} · {e(title)} · {crumb} · PEEKABOO</title>
<link rel="icon" href="../assets/logo-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@600;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/peek.css?v=1">
<link rel="stylesheet" href="../assets/day6.css?v=1">
<link rel="stylesheet" href="../assets/bank.css?v=1">
<link rel="stylesheet" href="../assets/ow.css?v=1">
<script src="../assets/peek.js?v=1"></script>
<script src="../assets/day6.js?v=1"></script>
<script src="../assets/bank.js?v=1"></script>
<script src="../assets/ow.js?v=1"></script>
</head>
<body>
<div class="zbar"><a class="home" href="../">🏠 {crumb}</a><div class="zoom" aria-label="Phóng to thu nhỏ"><button id="zout" type="button" aria-label="Thu nhỏ">−</button><span id="zv">100%</span><button id="zin" type="button" aria-label="Phóng to">+</button><button id="zreset" type="button" aria-label="Về 100%" style="font-size:14px">↺</button></div></div>
<div class="page">
<header class="top"><div class="hd"><div><span class="brand"><i>🐰</i>PEEKABOO · {e(NAME[level].upper())} · DAY {e(str(day))}</span><h1>Bài {n} · {e(title)}</h1><p class="sub">{sub}</p></div><div class="mascot" aria-hidden="true">📝</div></div></header>
<main class="wrap">
{body}
<nav class="nav"><a href="{prev}">← {'Danh sách bài' if n == 1 else f'Bài {n-1}'}</a><a href="{nxt}">{'Danh sách bài' if n == total else f'Bài {n+1}'} →</a></nav>
<p style="text-align:center;color:#9a8a6a;font-size:14px;margin-top:14px">PEEKABOO ENGLISH CENTER · Hotline 0888 545 159</p>
</main></div>
<script>
PK.zoom&&PK.zoom();
{script}
</script>
<script src="../../lookup/lookup.js" defer></script>
</body>
</html>
'''

FLOW = ('<ul style="margin:6px 0 0"><li><b>First Attempt:</b> làm hết rồi bấm Nộp bài – hiện điểm và câu đúng/sai, chưa hiện đáp án.</li>'
        '<li><b>Retry:</b> chỉ làm lại những câu sai.</li><li><b>Final Review:</b> hiện đáp án đúng.</li></ul>')
RUB = {'flash': ('Flashcards', '👉 Bấm vào thẻ để lật và nghe đọc từ. Dùng ← → để chuyển thẻ.'),
       'match': ('Matching', '👉 Bấm một <b>từ</b> trong khung vàng rồi bấm vào <b>ô trống</b> cạnh hình / nghĩa đúng (máy tính có thể kéo thả).'),
       'mcq': ('Quiz', '👉 Đọc câu hỏi và chọn đáp án đúng.'),
       'type': ('Type the answer', '✍️ Viết đáp án vào ô trống.'),
       'unjumble': ('Unjumble', '👉 Bấm các từ theo đúng thứ tự để tạo thành câu.'),
       'sheet': ('Worksheet', '✍️ Làm bài ngay trên phiếu: gõ vào ô trống, chọn đáp án trong ô chọn, bấm vào ô để khoanh / đánh dấu, nối hoặc kéo thả theo yêu cầu của đề.')}

def bai_html(level, day, n, total, label, kind, data, cnt):
    nm, rub = RUB[kind]
    title = label or nm
    if kind == 'flash':
        body = f'<section class="card"><h2><span class="tag">{nm}</span> {e(title)}</h2><div class="rub"><p>{rub}</p></div><div id="m"></div></section>'
        js = f"OW.flash(document.getElementById('m'),{json.dumps(data, ensure_ascii=False)});"
        sub = f'{cnt} thẻ · có audio'
    else:
        body = (f'<section class="card{" wide" if kind == "sheet" else ""}"><h2><span class="tag">{nm}</span> {e(title)}</h2><div class="rub"><p>{rub}</p>{FLOW}</div>'
                f'<div id="m"></div><div id="fm"></div></section>')
        fn = {'match': 'match', 'mcq': 'mcq', 'type': 'type', 'unjumble': 'unjumble', 'sheet': 'sheet'}[kind]
        extra = f",{abs(hash(title)) % 997}" if kind in ('match', 'unjumble') else ''
        js = f"OW.{fn}(document.getElementById('m'),{json.dumps(data, ensure_ascii=False)},document.getElementById('fm'){extra});"
        sub = f'{cnt} câu' if cnt else ''
    return page(level, day, n, total, title, sub, body, js)

HUB = '''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{lvn} · Day {day} · PEEKABOO</title>
<link rel="icon" href="assets/logo-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@600;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/hub.css?v=1">
</head>
<body>
<main>
<div class="b"><a href="../">🐰 PEEKABOO ENGLISH CENTER</a> · {lvu}</div>
<h1>Day {day}{ttl}</h1>
<p class="sub">{lvn} · Bài tập online theo lesson plan. Làm lần lượt từng bài.</p>
{links}
</main>
<script src="../lookup/lookup.js" defer></script>
</body>
</html>
'''
ICON = {'flash': '🃏', 'match': '🧩', 'mcq': '✅', 'type': '✍️', 'unjumble': '🔀', 'sheet': '📄'}

# ---------------------------------------------------------------- lesson plan cells
URL_RE = re.compile(r'https?://(?:www\.)?(?:wordwall\.net|liveworksheets\.com)[^\s)\]]+')
DAY_RE = re.compile(r'^\s*(?:\[\s*)?(?:WS\s+)?DAY\s*(\d+)\s*(?:([-+–])\s*(?:DAY\s*)?(\d+))?', re.I)

def split_sections(text):
    """Tách ô thành các phần theo dòng 'DAY n'. Trả [(day, [lines])]."""
    secs = [[None, []]]
    for ln in text.split('\n'):
        m = DAY_RE.match(ln)
        if m and (secs[-1][1] and any(URL_RE.search(x) for x in secs[-1][1]) or secs[-1][0] is None):
            if secs[-1][0] is not None or any(URL_RE.search(x) for x in secs[-1][1]):
                secs.append([None, []])
            secs[-1][0] = m.group(1) + (('-' + m.group(3)) if m.group(3) else '')
        secs[-1][1].append(ln)
    return [(d, ls) for d, ls in secs if any(URL_RE.search(x) for x in ls)]

def label_of(line, url):
    rest = line.replace(url, ' ')
    m = re.search(r'\(([^)]{2,60})\)', rest)
    if m: return m.group(1).strip()
    m = re.search(r'\[(?!BÀI|DAY)([^\]]{2,60})\]', rest)
    if m: return m.group(1).strip()
    rest = re.sub(r'^\s*(\[BÀI\s*\d+\]|[\d.]+)\s*', '', rest).strip(' -–:')
    return rest[:60] if len(rest) > 2 else ''

def row_day(level, tab, row):
    return None

def main():
    plan = json.load(open('/tmp/lk/plan.json'))
    only = [a for a in sys.argv[1:] if a in NAME]
    folders = {}      # folder -> tuple(urls)
    url2new = {}      # (folder-key) -> {url: newurl}
    cells = []
    for c in plan:
        if only and c['level'] not in only: continue
        level = c['level']
        secs = split_sections(c['text'])
        newtext = c['text']; rep = {}; hubs = []
        for si, (day, lines) in enumerate(secs):
            if not day:
                day = c.get('day') or f"r{c['row']}"
            urls = [u.rstrip('.,;') for ln in lines for u in URL_RE.findall(ln)]
            base = f'{level}-day{day}'
            folder = base; k = 1
            while folder in folders and folders[folder] != tuple(urls):
                k += 1; folder = f'{base}-{"abcdefgh"[k-1]}'
            if folder not in folders:
                folders[folder] = tuple(urls)
                build_day(level, day, folder, lines)
            mp = MAPS[folder]
            for u, nu in mp.items():
                newtext = newtext.replace(u, nu); rep[u] = nu
            # thêm Trang tổng sau dòng DAY đầu tiên của phần
            hub = f'Trang tổng: {GH}{folder}/'
            first = next((ln for ln in lines if ln.strip()), '')
            if hub not in newtext and first:
                newtext = newtext.replace(first, first.rstrip() + '\n' + hub, 1); hubs.append([first, hub])
        # dọn ?wwmethod=link còn sót
        newtext = newtext.replace('?wwmethod=link', '')
        cells.append({**{k: c[k] for k in ('level', 'sid', 'tab', 'cell')}, 'new': newtext, 'rep': sorted(rep.items(), key=lambda x: -len(x[0])), 'hubs': hubs})
    json.dump(cells, open('/tmp/lk/cells.json', 'w'), ensure_ascii=False, indent=0)
    if MEDIA and TTS:
        seen = {}; [seen.setdefault(j[2], j) for j in TTS]
        asyncio.run(run_tts(list(seen.values())))
    print('folders', len(folders), 'cells', len(cells))

MAPS = {}
DEAD = []

def build_day(level, day, folder, lines):
    out = os.path.join(ROOT, folder)
    os.makedirs(os.path.join(out, 'assets'), exist_ok=True)
    for a in ASSETS:
        shutil.copy(os.path.join(SRC_ASSETS, a), os.path.join(out, 'assets', a))
    for a in ('ow.js', 'ow.css'):
        shutil.copy(os.path.join(HERE, a), os.path.join(out, 'assets', a))
    items = []
    for ln in lines:
        for u in URL_RE.findall(ln):
            u = u.rstrip('.,;')
            lab = label_of(ln, u)
            try:
                if 'wordwall' in u:
                    pid = re.search(r'/play/(\d+)/(\d+)/(\d+)', u)
                    pid = ''.join(pid.groups())
                    kind, data, cnt = ww_spec(pid, out, level)
                else:
                    r = lw_spec(u, out)
                    if not r:
                        DEAD.append((folder, u, lab)); continue
                    data, cnt, t = r; kind = 'sheet'
                items.append((u, lab, kind, data, cnt))
            except Exception as ex:
                print('FAIL', folder, u, ex); DEAD.append((folder, u, lab))
    mp = {}
    links = ''
    for n, (u, lab, kind, data, cnt) in enumerate(items, 1):
        d = os.path.join(out, f'bai-{n}'); os.makedirs(d, exist_ok=True)
        open(os.path.join(d, 'index.html'), 'w').write(bai_html(level, day, n, len(items), lab, kind, data, cnt))
        mp[u] = f'{GH}{folder}/bai-{n}/'
        links += f'<a href="bai-{n}/">{ICON[kind]} Bài {n} · {e(lab or RUB[kind][0])}<span>{RUB[kind][0]}{f" · {cnt} câu" if cnt and kind != "flash" else ""}</span></a>\n'
    MAPS[folder] = mp
    open(os.path.join(out, 'index.html'), 'w').write(HUB.format(lvn=NAME[level], lvu=NAME[level].upper(), day=day, ttl='', links=links))
    print('built', folder, len(items))

if __name__ == '__main__':
    main()
    if DEAD:
        json.dump(DEAD, open('/tmp/lk/dead.json', 'w'), ensure_ascii=False, indent=0)
        print('dead', len(DEAD))
