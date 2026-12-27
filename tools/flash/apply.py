"""Flashcard 2 mặt dùng chung (theme/flash.js) cho Movers, Flyers, KET, PET.
Đổi mọi trang flashcard kiểu cũ sang thẻ mới, thêm ảnh minh họa và audio định nghĩa còn thiếu.
Dùng:  python3 tools/flash/apply.py [thư mục ...]     (bỏ trống = mọi thư mục movers/flyers/ket/pet)
       --emoji <thư mục webp>  nơi lấy ảnh Fluent Emoji 3D (npm pack @lobehub/fluent-emoji-3d → package/assets)
Chạy lại nhiều lần được: trang đã đổi thì bỏ qua. Ảnh cho từ: pics.txt (`emoji từ;từ~chữ có trong nghĩa Việt`).
Audio mới: edge-tts, giọng en-GB-SoniaNeural, lưu theme/fc/a/<mã>.mp3."""
import asyncio, glob, hashlib, json, os, re, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
OUT_I, OUT_A = os.path.join(ROOT, 'theme/fc/i'), os.path.join(ROOT, 'theme/fc/a')
VER = 3
HELP = '👉 <b>Tự lật:</b> bấm vào thẻ để lật, nghe từ rồi nghe định nghĩa tiếng Anh. <b>Lật tự động:</b> thẻ tự đọc, tự lật và tự sang từ tiếp theo. Chọn <b>tốc độ đọc</b> ở phía trên thẻ.'

# ---------- ảnh minh họa ----------
def key(w):
    w = re.sub(r'\s*\([^)]*\)', '', w.lower().replace('’', "'").strip())
    return re.sub(r'^(a|an|the|to|some) (?=\S)', '', w).strip(' .!?')

PICS = {}
for line in (l for f in [os.path.join(HERE, 'pics.txt'), *sorted(glob.glob(os.path.join(HERE, '../ieltskhoa/k*/pics.txt')))] for l in open(f, encoding='utf-8')):   # khóa IELTS mới: hình ghi trong bài soạn
    if line.strip():
        emo, ws = line.rstrip('\n').split(' ', 1)
        for w in ws.split(';'):
            a, _, b = w.partition('~')
            PICS.setdefault(a, []).append((b.lower(), emo))

def look(w, vi):
    r = PICS.get(key(w), [])
    return next((e for b, e in r if b and b in vi.lower()), None) or next((e for b, e in r if not b), None)

EMO = None
used = set()
def names():
    """Tên ảnh lấy được: đã có trong theme/fc/i hoặc trong thư mục --emoji."""
    n = {os.path.basename(p)[:-5] for p in glob.glob(OUT_I + '/*.webp')}
    return n | ({os.path.basename(p)[:-5] for p in glob.glob(EMO + '/*.webp')} if EMO else set())

def pic(emo):
    """'🎬👀' → '1f3ac+1f440' (tối đa 2 ảnh)."""
    out, i = [], 0
    while emo and i < len(emo):
        for j in range(min(len(emo), i + 9), i, -1):
            cp = ['%x' % ord(c) for c in emo[i:j]]
            hit = next((v for v in ('-'.join(cp), '-'.join(c for c in cp if c != 'fe0f'), '-'.join(cp + ['fe0f'])) if v in NAMES), None)
            if hit: out.append(hit); i = j; break
        else: i += 1
    used.update(out[:2])
    return '+'.join(out[:2])

# ---------- audio ----------
jobs = {}
def say(t):
    t = t.replace('’', "'").replace('‘', "'")
    t = re.sub(r'\bsth\b', 'something', t); t = re.sub(r'\bsb\b', 'somebody', t); t = t.replace('e.g.', 'for example')
    t = re.sub(r'[↔→]', ',', t); t = re.sub(r'…|\.\.\.', ' ', t)
    t = re.sub(r'\+\s*(to )?v(-ing)?\b.*', '', t, flags=re.I)
    t = re.sub(r'\(=?\s*([^)]*)\)', r', \1,', t); t = re.sub(r'\s*/\s*', ' or ', t)
    t = re.sub(r'\s+([,.;])', r'\1', t); t = re.sub(r',[,\s]*([.;,])', r'\1', t)
    return re.sub(r'\s+', ' ', t).strip(' ,')

def tts(t):
    s = say(t); k = hashlib.sha1(s.lower().encode()).hexdigest()[:12]; jobs[k] = s
    return k

async def speak():
    todo = [(k, s) for k, s in jobs.items() if not os.path.exists(f'{OUT_A}/{k}.mp3')]
    if not todo: return
    ca = os.environ.get('SSL_CERT_FILE')
    if ca:
        import certifi; certifi.where = lambda: ca
    import edge_tts
    sem = asyncio.Semaphore(12); bad = []
    async def one(k, s):
        async with sem:
            for n in range(5):
                try:
                    await edge_tts.Communicate(s, 'en-GB-SoniaNeural', rate='-10%').save(f'{OUT_A}/{k}.part')
                    os.replace(f'{OUT_A}/{k}.part', f'{OUT_A}/{k}.mp3'); return
                except Exception: await asyncio.sleep(1.5 * (n + 1))
            bad.append(s)
    await asyncio.gather(*[one(k, s) for k, s in todo])
    print('audio mới:', len(todo) - len(bad), '· lỗi:', bad)

# ---------- đọc dữ liệu trên trang ----------
def grab(s, pat):
    m = re.search(pat, s)
    if not m: return None
    v, end = json.JSONDecoder().raw_decode(s, m.end())
    return v, m.start(), m.end(), end

def rub(s, at):
    """Đổi dòng hướng dẫn gần nhất phía trên thẻ."""
    i = s.rfind('<div class="rub">', 0, at)
    j = s.find('</div>', i)
    if i < 0 or at - j > 200: return s
    return s[:i] + '<div class="rub"><p>' + HELP + '</p>' + s[j:]

MOUNT = '<div id="pkfc"></div>'
def j(x): return json.dumps(x, ensure_ascii=False).replace('</', '<\\/')

def convert(f, s):
    d = os.path.dirname(f)
    if 'id="fcard"' in s and grab(s, r'const V\s*=\s*(?=\[)'):
        V = grab(s, r'const V\s*=\s*(?=\[)')[0]
        dr = (re.search(r"PK\.flashcards\(V,\s*'([^']*)'\)", s) or [0, 'audio/'])[1]
        ps = ','.join(pic(look(v[0], v[3])) for v in V)
        ad = ['' if os.path.exists(f'{d}/{dr}d{i+1:02d}.mp3') else tts(v[2]) for i, v in enumerate(V)]
        call = f"PKFlash.v('pkfc',V,'{dr}','{ps}'" + (f",'{','.join(ad)}'" if any(ad) else '') + ');'
        s, n = re.subn(r'<div class="fc"[^>]*>\n?<div class="fcard".*?(?:id="f?dots"></div>\n?|fshuf">.*?</div>\n?)</div>', MOUNT, s, count=1, flags=re.S)
        assert n
        if 'PK.flashcards(' in s: s, n = re.subn(r"PK\.flashcards\(V,\s*'[^']*'\);?", lambda m: call, s)
        else: s, n = re.subn(r"/\* flashcards \*/.*?\ndraw\(false\);", lambda m: '/* flashcards */\n' + call, s, count=1, flags=re.S)
        assert n == 1
        return rub(s.replace('Flashcards – tự động phát âm', 'Flashcards 2 mặt'), s.index(MOUNT))
    if 'id="fcw"' in s:
        V = [r for r in grab(s, r'const V\s*=\s*(?=\[)')[0] if r[0] != 'g']
        call = "PKFlash.k('pkfc',W,'%s','%s','%s');" % (','.join(pic(look(r[0], r[4])) for r in V), ','.join(tts(r[0]) for r in V), ','.join(tts(r[3]) for r in V))
        s, n = re.subn(r"const fcw=document\.getElementById\('fcw'\);.*?fcw\.append\(c\)\}\);", lambda m: call, s, count=1, flags=re.S)
        s, m = re.subn(r'<div class="fcw" id="fcw"></div>', MOUNT, s)
        assert n == 1 and m == 1
        return rub(s, s.index(MOUNT))
    if 'id="flip"' in s and 'const CARDS' in s:
        C = grab(s, r'const CARDS\s*=\s*(?=\[)')[0]
        ps = ','.join(pic(re.sub(r'<[^>]+>', '', c['img'])) if 'class="emo"' in c['img'] else '' for c in C)
        s, a = re.subn(r'<div class="fcwrap">.*?<div class="dots" id="dots"></div>\s*</div>', MOUNT, s, count=1, flags=re.S)
        s, b = re.subn(r"let order=CARDS\.map[^\n]*\n", '', s, count=1)
        s, c = re.subn(r"\nfunction show\(\)\{.*?(?=\n\$\('list'\)\.innerHTML)", lambda m: f"\nPKFlash.m('pkfc',CARDS,'{ps}');", s, count=1, flags=re.S)
        s, e = re.subn(r"\nshow\(\);", '', s, count=1)
        assert a == b == c == e == 1, (a, b, c, e)
        return re.sub(r'👉 Chạm thẻ để <b>lật</b>.*?(?=</p>)', lambda m: HELP, s, count=1)
    if 'OW.flash(' in s:
        raw, st, _, end = grab(s, r"OW\.flash\(document\.getElementById\('m'\),(?=\[)")
        from ow_defs import clean
        cards = []
        for c in raw:
            x = clean(f, c['a']['t'], c['b']['t'])
            p = pic(look(x['w'], x['vi']))
            cards.append({**x, **({'pic': p} if p else {}), 'a': tts(x['w']), 'ad': tts(x['d'])})
        s = s[:st] + "PKFlash('m'," + j(cards).replace('}, {', '},\n{') + ",{list:'ml'})" + s[s.index(')', end) + 1:]
        s = s.replace('<div id="m"></div></section>', '<div id="m"></div></section>\n<section class="card"><h2><span class="tag">Word list</span> Bảng từ vựng</h2><div id="ml"></div></section>', 1)
        return rub(s, s.index('<div id="m"></div>'))
    return None

def main():
    global EMO, NAMES
    args = sys.argv[1:]
    if '--emoji' in args: i = args.index('--emoji'); EMO = args[i + 1]; del args[i:i + 2]
    NAMES = names(); os.makedirs(OUT_I, exist_ok=True); os.makedirs(OUT_A, exist_ok=True)
    pat = [re.sub('/$', '', a) for a in args]
    fs = subprocess.run(['git', 'ls-files', '-co', '--exclude-standard', '*.html'], cwd=ROOT, capture_output=True, text=True).stdout.split('\n')
    todo = []
    for f in fs:
        top = f.split('/')[0]
        if not (any(f.startswith(x + '/') for x in pat) if pat else re.match(r'(grf-)?(movers|flyers|ket|pet)|unit5$', top)): continue
        p = os.path.join(ROOT, f)
        if not os.path.exists(p): continue
        s = open(p, encoding='utf-8').read()
        if 'theme/flash.js' in s: continue
        try: t = convert(p, s)
        except Exception as e: print('LỖI', f, repr(e)); continue
        if t is None: continue
        up = '../' * f.count('/')
        t = t.replace('</head>', f'<link rel="stylesheet" href="{up}theme/flash.css?v={VER}"><script src="{up}theme/flash.js?v={VER}"></script>\n</head>', 1)
        todo.append((p, t))
    asyncio.run(speak())
    if EMO:
        import shutil
        for n in used:
            if not os.path.exists(f'{OUT_I}/{n}.webp'): shutil.copyfile(f'{EMO}/{n}.webp', f'{OUT_I}/{n}.webp')
    for p, t in todo: open(p, 'w', encoding='utf-8').write(t)
    print('đã đổi', len(todo), 'trang ·', len(jobs), 'audio dùng ·', len(used), 'ảnh')

if __name__ == '__main__': sys.path.insert(0, HERE); main()
