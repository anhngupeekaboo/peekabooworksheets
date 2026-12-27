"""KET / PET lộ trình cũ (giáo trình Prepare, nhãn 2026): mỗi Day một thư mục <cấp>-2026-day<N>/ để giáo viên giao bài.
Thứ tự bài theo lesson plan (plan.json): bài Wordwall lấy lại nội dung cũ (wordwall.json), chỗ phiếu Liveworksheets
soạn lại thành bài chấm điểm được trong data/<cấp>.txt (cú pháp ở README.md cùng thư mục).
Dùng: python3 tools/prepare2026/build.py [ket-a ...] [--day 1-2] [--no-audio]
Sau đó: python3 tools/flash/apply.py <các thư mục mới>   (đổi flashcard sang thẻ 2 mặt dùng chung)"""
import asyncio, glob, hashlib, html, json, os, random, re, shutil, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cards as CARDS

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
SHARED = 'prepare-2026/assets'
CACHE = '/tmp/lk/pr-tts'
AUDIO = '--no-audio' not in sys.argv
e = html.escape
VER = 1
NAME = {'ket-a': 'KET A', 'ket-b': 'KET B', 'ket-c': 'KET C', 'pet-a': 'PET A', 'pet-b': 'PET B', 'pet-c': 'PET C'}

# ---------- giọng đọc (bảng giọng chuẩn của trung tâm) ----------
W, G, M_, B, W2, M2 = 'en-GB-SoniaNeural', 'en-GB-MaisieNeural', 'en-GB-RyanNeural', 'en-US-AnaNeural', 'en-GB-LibbyNeural', 'en-GB-ThomasNeural'
VOICE = {}
for v, names in ((W, "Woman Female Mum Mother Teacher Aunt Interviewer Announcer Abby's-mum Woman1 Woman2 Frances Mrs Presenter Carol's-mum Rosie's-mum"),
                 (W2, 'Julia Zoe Lucy Andrea Abby Jenny Jane Astrid Hitomi Charlotte Emily Nicole Kate Steph Maya Sarah Student1 Kerry Katy Anna Laura Rosie Nelly Elizabeth'),
                 (G, 'Girl Girl1 Carol Luciana Giri'), (G, 'Lyn Girl2'),
                 (B, 'Boy Boy1 Henry Charlie James Emin Adam Frank Josh Tom Boy2 Son Fabio David Bart Sam'),
                 (M_, 'Man Male Dad Father Uncle MC Host Narrator Guide Salesperson Mr Announcer2 Waiter Professor'),
                 (M2, 'Patrick Peter Callum Michael Chris Robert Mark Lee Dennis Alex Luis Freddie Student2 Man2 Student')):
    for n in names.split(): VOICE[n] = v
UNKNOWN = set()
def voice(sp):
    k = re.sub(r'[^A-Za-z0-9]', '', sp.split()[0]) if sp else 'Narrator'
    if k not in VOICE: UNKNOWN.add(sp)
    return VOICE.get(k, W)

def spoken(t):
    t = re.sub(r'\[\[([^\]|]+)[^\]]*\]\]', r'\1', t); t = html.unescape(re.sub(r'<[^>]+>', '', t))
    return re.sub(r'\s+', ' ', t).strip()

JOBS = {}
def line_mp3(sp, text):
    v, s = voice(sp), spoken(text)
    k = hashlib.md5(f'{v}|{s}'.encode()).hexdigest()[:12]
    JOBS[k] = (v, s)
    return k

async def speak():
    todo = [(k, v, s) for k, (v, s) in JOBS.items() if not (os.path.exists(f'{CACHE}/{k}.mp3') and os.path.getsize(f'{CACHE}/{k}.mp3'))]
    if not todo: return
    import certifi
    certifi.where = lambda: os.path.expanduser('~/.ccr/ca-bundle.crt') if os.path.exists(os.path.expanduser('~/.ccr/ca-bundle.crt')) else certifi.__file__
    import edge_tts
    os.makedirs(CACHE, exist_ok=True); sem = asyncio.Semaphore(12); bad = []
    async def one(k, v, s):
        async with sem:
            for n in range(5):
                try:
                    await edge_tts.Communicate(s, v, rate='-10%').save(f'{CACHE}/{k}.part'); os.replace(f'{CACHE}/{k}.part', f'{CACHE}/{k}.mp3'); return
                except Exception: await asyncio.sleep(1.5 * (n + 1))
            bad.append(s)
    await asyncio.gather(*[one(*t) for t in todo])
    print('audio mới', len(todo) - len(bad), 'lỗi', bad)

def silence():
    p = f'{CACHE}/sil.mp3'
    if not os.path.exists(p):
        os.makedirs(CACHE, exist_ok=True)
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', '0.6', '-b:a', '48k', '-write_xing', '0', '-id3v2_version', '0', p], check=True)
    return open(p, 'rb').read()

TRACKS = []   # (đường dẫn mp3, [mã từng lượt])
def track(out, lines):
    ks = [line_mp3(sp, t) for sp, t in lines]
    k = hashlib.md5('+'.join(ks).encode()).hexdigest()[:12]
    TRACKS.append((os.path.join(out, 'assets', 'a', k + '.mp3'), ks))
    return f'../assets/a/{k}.mp3'

def write_tracks():
    sil = silence()
    for p, ks in TRACKS:
        if os.path.exists(p): continue
        os.makedirs(os.path.dirname(p), exist_ok=True)
        open(p, 'wb').write(sil.join(open(f'{CACHE}/{k}.mp3', 'rb').read() for k in ks))

# ---------- đọc data/<cấp>.txt ----------
def parse(level):
    S, cur = {}, None
    f = os.path.join(HERE, 'data', level + '.txt')
    if not os.path.exists(f): return S
    for no, ln in enumerate(open(f, encoding='utf-8'), 1):
        ln = ln.rstrip('\n')
        if not ln.strip() or ln.startswith('//'): continue
        m = re.match(r'== (\S+?)\.(\d+) (.+)$', ln)
        if m:
            k = (m[1], int(m[2])); assert k not in S, f'{level}:{no} trùng {k}'
            cur = S[k] = {'title': m[3].strip(), 'ls': [], 'no': no}; continue
        assert cur is not None, f'{level}:{no}'
        cur['ls'].append((no, ln))
    return S

def opts_of(s, seed, where, keep=False):
    o = [x.strip() for x in re.split(r' / ', s)]
    st = [i for i, x in enumerate(o) if x.startswith('*')]
    assert len(st) == 1, f'{where}: cần đúng 1 đáp án * → {s}'
    first = st[0] == 0; o[st[0]] = o[st[0]][1:].strip()
    assert len(set(o)) == len(o), f'{where}: đáp án trùng → {s}'
    right = o[st[0]]
    if first and not keep and right.lower() not in ('true', 'right'): random.Random(seed).shuffle(o)
    return o, o.index(right)

def seed_of(*a): return int(hashlib.md5('|'.join(map(str, a)).encode()).hexdigest()[:8], 16)

def speaker(ln):
    m = re.match(r"([A-Z][\w.' -]{0,24}?):\s*(.+)$", ln)
    return (m[1], m[2]) if m else ('Narrator', ln)

def compile_(level, day, k, sec, SEC, out):
    """Một mục trong data → cấu hình cho PR.run."""
    S = {'pas': [], 'qs': []}; note, script, shared, audio, notice, bank = [], [], None, [], '', None
    kind, dictl, wr = 'mix', [], {}
    cz, pend = {}, ''
    def flush():
        nonlocal audio
        if audio and S['qs'] and per:
            if not S['qs'][-1].get('aud'): S['qs'][-1]['aud'] = track(out, audio)
            script.append((len(S['qs']), audio)); audio = []
    per = any(l.startswith('@@') for _, l in sec['ls']); keep = any(l == 'K' for _, l in sec['ls'])
    for no, ln in sec['ls']:
        w = f'{level}:{no}'; t, _, r = ln.partition(' '); r = r.strip()
        q, _, ex = r.partition(' :: ')
        if t == 'T': S['title'] = r
        elif t == '|': S['pas'].append(r)
        elif t == '#': note.append(r)
        elif t in ('K', 'R'): pass   # K: chép từ sheet, giữ nguyên thứ tự đáp án · R: câu hướng dẫn của sheet (thay_bai.py)
        elif t == 'O': shared = [x.strip() for x in r.split(' / ')]
        elif t == '!': bank = [x.strip() for x in r.split(',') if x.strip()]
        elif t == 'N': notice = r.replace('\\n', '\n')
        elif t.isdigit():
            q = q.replace('=> ', '').strip(); cz[int(t)] = 1
            if shared and re.fullmatch('[A-J]', q): o, a = shared, 'ABCDEFGHIJ'.index(q)
            else: o, a = opts_of(q, seed_of(level, day, k, t), w, keep)
            S['qs'].append({'t': 'mcq', 'no': int(t), 'q': '', 'o': o, 'a': a, 'ex': ex})
        elif t == '?':
            flush()
            assert ' => ' in q, w
            qq, o = q.rsplit(' => ', 1); d = {'t': 'mcq', 'q': qq.strip().replace('__', '<b class="bl">_____</b>'), 'ex': ex}
            if shared and re.fullmatch('[A-J]', o.strip()): d['o'], d['a'] = shared, 'ABCDEFGHIJ'.index(o.strip())
            else: d['o'], d['a'] = opts_of(o, seed_of(level, day, k, no), w, keep)
            if notice: d['n'] = notice; notice = ''
            if pend: d['aud'] = pend; pend = ''
            S['qs'].append(d)
        elif t == '_':
            flush(); assert '[[' in r or pend or S.get('audio'), w; S['qs'].append({'t': 'gap', 'q': r})
            if pend: S['qs'][-1]['aud'] = pend; pend = ''
        elif t == 'A': S['audio'] = '../assets/a/' + r    # dùng lại audio có sẵn cho cả bài
        elif t == 'AA': pend = '../assets/a/' + r         # dùng lại audio có sẵn cho câu `_` hoặc `?` ngay sau
        elif t == '>': S['qs'].append({'t': 'uj', 'q': r})
        elif t == '@': audio.append(speaker(r))
        elif t == '@@': audio.append(speaker(r))
        elif t == 'D': kind = 'dict'; dictl.append(speaker(r))
        elif t == 'D<':
            kind = 'dict'; src, _, ws = r.partition(':'); d2, k2 = src.strip().split('.')
            ls = [l for _, l in SEC[(d2, int(k2))]['ls'] if l.startswith('@')]
            ls = [speaker(l.split(' ', 1)[1]) for l in ls]
            pend = [x.strip() for x in ws.split(',') if x.strip()]
            for sp, tx in ls:
                for x in list(pend):
                    tx2, n = re.subn(r"(?<![\w\[])" + re.escape(x) + r"(?![\w\]])", f'[[{x}]]', tx, count=1)
                    if n: tx = tx2; pend.remove(x)
                    # từ sau phải nằm sau từ trước → giữ thứ tự nghe
                    elif not n and x == pend[0] and '[[' not in tx: break
                dictl.append((sp, tx))
            assert not pend, f'{w}: không thấy trong lời thoại: {pend}'
        elif t == 'W': kind = 'write'; wr['task'] = r
        elif t == 'min': wr['min'] = int(r)
        elif t == 'M': wr['model'] = r.replace('\\n', '\n')
        else: raise SystemExit(f'{w}: không hiểu dòng "{ln}"')
    flush()
    if audio and not per:
        if not S.get('audio'): S['audio'] = track(out, audio)
        script.append((0, audio))
    if kind == 'dict':
        segs = []
        for sp, tx in dictl:
            for part in chunks(tx):
                if '[[' in part or len(part) > 0: segs.append({'audio': track(out, [(sp, part)]), 'lines': [[sp if sp != 'Narrator' else '', part]]})
        # gộp lượt không có chỗ trống vào lượt sau cho gọn
        S = {'kind': 'dict', 'segs': segs}; n = sum(len(re.findall(r'\[\[', l[1])) for s in segs for l in s['lines'])
    elif kind == 'write': S = {'kind': 'write', **wr}; n = 1
    else:
        S['kind'] = 'mix'
        txt = ' '.join(S['pas'])
        nos = [int(x) for x in re.findall(r'\{(\d+)\}', txt)]
        assert sorted(nos) == sorted(cz), f'{level} {day}.{k}: chỗ trống {nos} ≠ câu {sorted(cz)}'
        gaps = re.findall(r'\[\[([^\]]+)\]\]', txt + ' ' + ' '.join(q['q'] for q in S['qs'] if q['t'] == 'gap'))
        if bank is not None:
            S['bank'] = list(dict.fromkeys([g.split('|')[0] for g in gaps])) + bank
            if len(set(S['bank'])) < len(gaps) + len(bank): S['bank'] = [g.split('|')[0] for g in gaps] + bank
            S['seed'] = seed_of(level, day, k) % 9973 + 1
        for q in S['qs']:
            if q['t'] != 'mcq': q.pop('ex', None)
            elif not q.get('ex'): q.pop('ex', None)
        n = len(S['qs']) + len(re.findall(r'\[\[', txt))
        n += sum(len(re.findall(r'\[\[', q['q'])) - 1 for q in S['qs'] if q['t'] == 'gap')
        S['split'] = bool(len(txt) >= 700 and any(q['t'] == 'mcq' for q in S['qs']) and not S.get('audio'))
        if not S['split']: S.pop('split')
        if not S['pas']: S.pop('pas')
        assert n, f'{level} {day}.{k} trống'
    return S, n, note, script

def chunks(t, lim=230):
    if len(t) <= lim: return [t]
    out = ['']
    for s in re.split(r'(?<=[.!?]) (?=[A-Z\[‘“"\'])', t):
        if out[-1] and len(out[-1]) + len(s) > lim: out.append('')
        out[-1] = (out[-1] + ' ' + s).strip()
    return out

# ---------- HTML ----------
FONT = '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">'
def dl(day): return 'Day ' + day.replace('-', '–')
def lvname(level): return NAME[level] + ' 2026'

def page(level, day, n, total, title, sub, boo, body, script, split=False):
    A = '../../' + SHARED; crumb = f'{lvname(level)} · {dl(day)}'
    prev, pt = ('../', '← Danh sách bài') if n == 1 else (f'../bai-{n-1}/', f'← Bài {n-1}')
    nxt, nt = ('../', 'Danh sách bài →') if n == total else (f'../bai-{n+1}/', f'Bài {n+1} →')
    js = ''.join(f'<script src="{A}/{x}.js?v={VER}"></script>\n' for x in ('peek', 'day6', 'bank', 'ow', 'pr'))
    css = ''.join(f'<link rel="stylesheet" href="{A}/{x}.css?v={VER}">\n' for x in ('peek', 'day6', 'bank', 'ow'))
    return f'''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bài {n} · {e(title)} · {crumb} · PEEKABOO</title>
<link rel="icon" href="{A}/logo-icon.png">
{FONT}
{css}<link rel="stylesheet" href="../../theme/ws.css?v=1">
<link rel="stylesheet" href="{A}/pr.css?v={VER}">
{js}</head>
<body class="ws ws-ex{' pr-split' if split else ''}">
<div class="zbar"><a class="home" href="../">🏠 {crumb}</a><div class="zoom" aria-label="Phóng to thu nhỏ"><button id="zout" type="button" aria-label="Thu nhỏ">−</button><span id="zv">100%</span><button id="zin" type="button" aria-label="Phóng to">+</button><button id="zreset" type="button" aria-label="Về 100%" style="font-size:14px">↺</button></div></div>
<div class="page">
<header class="ws-top ws-sm"><div class="ws-in"><div class="ws-hero"><div class="ws-txt"><span class="ws-pill">{e(lvname(level))} · {e(dl(day).upper())} · BÀI {n}</span><h1>{e(title)}</h1><p>{sub}</p></div><img class="ws-boo" src="../../theme/boo/{boo}.png" alt=""></div></div></header>
<main class="wrap">
{body}
<nav class="nav"><a href="{prev}">{pt}</a><a href="{nxt}">{nt}</a></nav>
<p style="text-align:center;color:#9a8a6a;font-size:14px;margin-top:14px">PEEKABOO ENGLISH CENTER · Hotline 0888 545 159</p>
</main></div>
<script>
{script}
</script>
<script src="../../lookup/lookup.js" defer></script>
</body>
</html>
'''

def J(x): return json.dumps(x, ensure_ascii=False).replace('</', '<\\/')
RUB = {'flash': ('Flashcards', '👉 Bấm vào thẻ để lật và nghe đọc từ.', 'flash'),
       'match': ('Matching', '👉 Bấm một <b>từ</b> trong khung vàng rồi bấm vào <b>ô trống</b> cạnh nghĩa hoặc hình đúng.', 'match'),
       'mcq': ('Quiz', '👉 Đọc câu hỏi và chọn đáp án đúng.', 'gram'),
       'type': ('Type the answer', '✍️ Viết đáp án vào ô trống.', 'write'),
       'unjumble': ('Unjumble', '👉 Bấm các từ theo đúng thứ tự để tạo thành câu.', 'gram')}

def ww_page(level, day, n, total, label, kind, data, cnt):
    tag, rub, boo = RUB[kind]; title = label or tag
    body = f'<section class="card"><h2><span class="tag">{tag}</span> {e(title)}</h2><div class="rub"><p>{rub}</p></div><div id="m"></div>' + ('' if kind == 'flash' else '<div id="fm"></div>') + '</section>'
    if kind == 'flash':
        for c in data: c['a']['t'], c['b']['t'], ok = CARDS.canon(c['a']['t'], c['b']['t']); ok or print('thẻ thiếu nghĩa:', level, day, c['a']['t'])
        js = f"OW.flash(document.getElementById('m'),{J(data)});"
    else: js = f"OW.{kind}(document.getElementById('m'),{J(data)},document.getElementById('fm')" + (f',{seed_of(level, day, n) % 997}' if kind in ('match', 'unjumble') else '') + ');'
    return page(level, day, n, total, title, f'{cnt} thẻ · có audio' if kind == 'flash' else f'{cnt} câu', boo, body, js)

def look(S, title):
    """(nhãn, hướng dẫn, ảnh Boo)"""
    ql = {q['t'] for q in S.get('qs', [])}; tx = ' '.join(S.get('pas', []))
    if S['kind'] == 'dict': return 'Dictation', '🎧 Bấm ▶ để nghe từng đoạn rồi điền từ còn thiếu.', 'listen'
    if S['kind'] == 'write': return 'Writing', '✍️ Viết bài vào ô bên dưới, viết đủ số từ rồi bấm Nộp bài để xem bài mẫu.', 'write'
    if title.startswith('Dictation'): return 'Dictation', '🎧 Bấm ▶ để nghe. Bấm một từ trong Word bank rồi bấm vào chỗ trống phù hợp.', 'listen'
    au = S.get('audio') or any(q.get('aud') for q in S['qs'])
    if au: return 'Listening', '🎧 Nghe 2 lần rồi làm bài. Lời thoại chỉ hiện sau khi xem đáp án.', 'listen'
    if S.get('bank'): return 'Word bank', '👉 Bấm một từ trong khung rồi bấm vào chỗ trống phù hợp.', 'match'
    if ql == {'uj'}: return 'Unjumble', '👉 Bấm các từ theo đúng thứ tự để tạo thành câu.', 'gram'
    if '{' in tx: return 'Reading', '👉 Đọc bài và chọn từ đúng cho mỗi chỗ trống.', 'read'
    if '[[' in tx: return 'Reading', '✍️ Điền từ vào mỗi chỗ trống.', 'read'
    if S.get('pas') or any(q.get('n') for q in S['qs']): return 'Reading', '👉 Đọc rồi chọn đáp án đúng.', 'read'
    if ql == {'gap'}: return 'Grammar' if not re.search('vocab|word', title, re.I) else 'Vocabulary', '✍️ Viết từ đúng vào chỗ trống.', 'gram'
    return 'Quiz', '👉 Chọn đáp án đúng.', 'gram'

def pr_page(level, day, n, total, title, S, cnt, note, script):
    tag, rub, boo = look(S, title); split = S.get('split')
    nt = f'<div class="pr-note">{"<br>".join(note)}</div>' if note else ''
    sc = ''
    if script:
        sc = '<div class="pr-script" id="script" hidden><b>📄 Lời thoại</b>' + ''.join((f'<p><b>Câu {q}</b></p>' if q else '') + ''.join(f'<p>{"<b>" + e(sp) + ":</b> " if sp != "Narrator" else ""}{e(spoken(t))}</p>' for sp, t in ls) for q, ls in script) + '</div>'
    head = f'<h2><span class="tag">{tag}</span> {e(title)}</h2>'
    if split:
        body = (f'<section class="sp"><div class="spa" tabindex="0" aria-label="Text">{head}{nt}</div><div class="spg" role="separator" aria-label="Kéo để chỉnh khung"><i></i></div>'
                f'<div class="spb" tabindex="0" aria-label="Questions"></div></section><div class="spbar" id="fm"></div><div id="m" hidden></div>')
    elif S['kind'] == 'dict':
        body = (f'<section class="card">{head}<div class="rub"><p>{rub}</p></div>{nt}<p><label>Tốc độ: <select id="rate"><option value="0.8">Chậm</option><option value="1" selected>Bình thường</option></select></label></p><div id="m"></div><div id="fm"></div></section>')
    else: body = f'<section class="card">{head}<div class="rub"><p>{rub}</p></div>{nt}<div id="m"></div>{sc}<div id="fm"></div></section>'
    return page(level, day, n, total, title, ('1 bài viết' if S['kind'] == 'write' else f'{cnt} câu'), boo, body, f'PR.run({J(S)});', split), tag, boo

def hub(level, day, topic, rows):
    crumb = f'{lvname(level)} · {dl(day)}'
    li = ''.join(f'<a class="ls ws-row" href="bai-{i}/"><b><em>Exercise </em>{i}</b><img src="../theme/boo/{boo}.png" alt=""><div><span>{e(t)}</span><small>{e(s)}</small></div><i>›</i></a>\n' for i, (t, s, boo) in enumerate(rows, 1))
    pic = 'pet' if level.startswith('pet') else 'ket'
    if not os.path.exists(os.path.join(ROOT, 'theme/boo', pic + '.png')): pic = 'read'
    return f'''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{crumb} · {e(topic)} · PEEKABOO</title>
<link rel="icon" href="../{SHARED}/logo-icon.png">
{FONT}
<link rel="stylesheet" href="../theme/ws.css?v=1">
<style>.ws-row em{{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}.y26{{display:inline-block;margin-left:8px;background:#8b8f9c;color:#fff;border-radius:99px;padding:3px 12px;font:800 14px Nunito,sans-serif;vertical-align:middle}}</style>
</head>
<body class="ws">
<header class="ws-top"><div class="ws-in">
<div class="ws-bar"><a class="ws-logo" href="../"><img src="../assets/home/logo.png" alt="Peekaboo English Center"></a></div>
<div class="ws-hero"><div class="ws-txt"><span class="ws-pill">{e(NAME[level])} · {e(dl(day).upper())}</span><span class="y26">2026</span><h1>{e(dl(day))} · {e(topic)}</h1><p>Lộ trình 2026 · giáo trình Prepare</p></div><img class="ws-boo" src="../theme/boo/{pic}.png" alt=""></div>
</div></header>
<main class="ws-in ws-main">
<div class="ws-acts"><a class="ws-btn" href="bai-1/">▶ Bắt đầu</a></div>
<h2 class="ws-h">Bài tập</h2>
{li}<p class="ws-foot">PEEKABOO ENGLISH CENTER · Hotline 0888 545 159</p>
</main>
<script src="../lookup/lookup.js" defer></script>
</body>
</html>
'''

# ---------- Wordwall ----------
TPL = {}
def ww(pid, out, level):
    sys.path.insert(0, os.path.join(HERE, '..', 'oldlinks'))
    global OLD
    if 'OLD' not in globals():
        import importlib; av, sys.argv = sys.argv, ['x']; OLD = importlib.import_module('build_ww') if False else load_old(); sys.argv = av
    kind, data, cnt = OLD.ww_spec(pid, out, level)
    if kind == 'flash':
        seen, ds = set(), []
        for c in data:
            w = (c['a'].get('t') or '').strip()
            if '___' in w or not w: continue
            c['a'].pop('aud', None)
            k = re.split(r' ?/| \(| – ', w)[0].lower() + '|' + (c['b'].get('t') or '')[:20]
            if k not in seen: seen.add(k); ds.append(c)
        data, cnt = ds, len(ds)
    return kind, data, cnt

def load_old():
    import importlib.util
    sp = importlib.util.spec_from_file_location('old_ww', os.path.join(HERE, '..', 'oldlinks', 'build.py'))
    m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); return m

def nice(label, kind):
    t = re.sub(r'\s+', ' ', label).strip(' -–:').replace('FLSAHCARD', 'FLASHCARD')
    if not t: return {'flash': 'Flashcards', 'match': 'Matching', 'mcq': 'Multiple choice', 'type': 'Type the answer', 'unjumble': 'Put the words in order'}[kind]
    t = t[0].upper() + t[1:].lower()
    t = re.sub(r'^Flashcard\b', 'Flashcards', t)
    return re.sub(r'\b(unit|reading|listening|part \d)\b', lambda m: m[0][0].upper() + m[0][1:], t)

def main():
    plan = json.load(open(os.path.join(HERE, 'plan.json'), encoding='utf-8'))
    args = sys.argv[1:]; day_only = args[args.index('--day') + 1] if '--day' in args else None
    only = [a for a in args if a in NAME] or list(NAME)
    os.makedirs(os.path.join(ROOT, SHARED), exist_ok=True)
    src = os.path.join(ROOT, 'grf-flyers-c-day1', 'assets')
    for a in ('peek.js', 'peek.css', 'day6.js', 'day6.css', 'bank.js', 'bank.css', 'logo-icon.png'): shutil.copy(os.path.join(src, a), os.path.join(ROOT, SHARED, a))
    for d, a in ((os.path.join(HERE, '..', 'oldlinks'), 'ow.js'), (os.path.join(HERE, '..', 'oldlinks'), 'ow.css'), (HERE, 'pr.js'), (HERE, 'pr.css')): shutil.copy(os.path.join(d, a), os.path.join(ROOT, SHARED, a))
    miss, used, nb = [], 0, 0
    for blk in plan:
        lv, day = blk['lv'], blk['day']
        if lv not in only or (day_only and day != day_only) or any(p == 'gh' for p, _ in blk['items']): continue
        if lv == 'ket-c' and day in ('16', '17', '18', '19', '20'): print(f'ket-c {day}: dựng bằng tools/ket-c2-lop/test3.py'); continue
        SEC = parse(lv); folder = f'{lv}-2026-day{day}'; out = os.path.join(ROOT, folder)
        if os.path.isdir(out): shutil.rmtree(out)   # thư mục do chính script này sinh
        os.makedirs(out); items, k, wwn = [], 0, 0
        for pid, label in blk['items']:
            if pid is None:
                k += 1; sec = SEC.get((day, k))
                if not sec: miss.append(f'{lv} {day}.{k} {label}'); continue
                items.append(('pr', sec['title'], compile_(lv, day, k, sec, SEC, out)))
            else:
                kind, data, cnt = ww(pid, out, lv); items.append((kind, nice(label, kind), (data, cnt)))
        extra = [x for x in SEC if x[0] == day and x[1] > k]
        assert not extra, f'{lv} {day}: thừa mục {extra}'
        rows = []; N = len(items)
        for n, (kind, title, x) in enumerate(items, 1):
            d = os.path.join(out, f'bai-{n}'); os.makedirs(d)
            if kind == 'pr': h, tag, boo = pr_page(lv, day, n, N, title, *x); rows.append((title, tag + (f' · {x[1]} câu' if x[0]['kind'] != 'write' else ''), boo))
            else: h = ww_page(lv, day, n, N, title, kind, *x); rows.append((title, f'{RUB[kind][0]} · {x[1]} ' + ('thẻ' if kind == 'flash' else 'câu'), RUB[kind][2]))
            open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(h); nb += 1
        open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(hub(lv, day, blk['topic'], rows))
    print('bài', nb, '· thiếu', len(miss)); print('\n'.join(miss))
    if UNKNOWN: print('giọng chưa có:', sorted(UNKNOWN))
    if AUDIO:
        asyncio.run(speak()); write_tracks()
        if 'OLD' in globals():   # audio của câu hỏi nghe trong bài Wordwall
            use = {os.path.basename(x) for f in glob.glob(ROOT + '/*-2026-day*/bai-*/index.html') for x in re.findall(r'assets/tts/(\w+\.mp3)', open(f, encoding='utf-8').read())}
            asyncio.run(OLD.run_tts([j for j in {j[2]: j for j in OLD.TTS}.values() if os.path.basename(j[2]) in use]))

if __name__ == '__main__': main()
