"""Bài thay cho Speakable cũ (nghe – nói – thu âm): không dùng micro.

- Pre Starters trở lên → 'build': từ ngắn thì điền chữ cái còn thiếu, câu thì xếp từ thành câu.
- TinyKids, SuperKids A (bé chưa biết đọc), bài từ vựng → 'yesno': nhìn tranh, nghe, chạm ✔ / ✘.
- SmartKids và mọi bài thuyết trình mầm non → 'hear': nghe 3 câu, chạm tranh theo thứ tự nghe được.

wwkids.py gọi convert() khi dựng bài mới. Chuyển các trang đã dựng (trang bài, trang Day, office/days.json, lesson-plan/):
    python3 kids/_src/nospeak.py
"""
import glob, html, json, os, random, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ICON = {'build': '🔤', 'hear': '🔢', 'yesno': '✅'}
VER = '2'  # ?v= của sk.js ở các trang dùng dạng bài mới

STOP = set("a an the i you he she it we they my your his her this these that is are am it's i'm can have has got do don't like to with and of in on see number s".split())
# các ý dễ nhìn nhầm tranh: không đặt chung một lượt nghe
ALIKE = [set(x.split()) for x in (
    'write draw color study read erase', 'jump hop', 'stand look listen clap sing', 'run stomp kick', 'happy great', 'hot thirsty',
    'tall handsome old strong', 'short beautiful small young cute', 'school teach read', 'hug play', 'rainbow red orange yellow green blue purple pink', 'l i')]


def toks(t):
    return {w for w in re.findall(r"[a-z0-9']+", t.lower().replace('’', "'"))}


def keys(lines):
    """Từ khoá của mỗi câu, bỏ từ chức năng và từ có trong hơn nửa số câu (VD "car" ở bài màu xe)."""
    T = [toks(l['text']) for l in lines]
    common = {w for w in set().union(*T) if len(T) > 3 and sum(w in t for t in T) > len(T) / 2} if T else set()
    return [((t - STOP - common) or (t - common) or t) for t in T]


def clash(a, b):
    return bool(a & b) or any(a & s and b & s for s in ALIKE)


def yesno(lines, rnd):
    K = keys(lines); n = len(lines); Q = []
    flags = [i % 2 == 0 for i in range(n)]; rnd.shuffle(flags)
    for i, l in enumerate(lines):
        cand = [j for j in range(n) if lines[j]['img'] != l['img'] and not clash(K[i], K[j])]
        if len(cand) < 1: cand = [j for j in range(n) if not K[i] & K[j] and 'rainbow' not in K[i] | K[j]]
        yes = flags[i] or not cand
        Q.append({'img': l['img'], 'audio': l['audio'] if yes else lines[rnd.choice(cand)]['audio'], 'yes': yes, 'after': l['audio']})
    rnd.shuffle(Q)
    return {'type': 'yesno', 'questions': Q}


def groups(n):
    """Chia n tranh thành các lượt 3 (dư thì lượt 4 hoặc 2)."""
    if n <= 4: return [n]
    q, r = divmod(n, 3)
    return [3] * q if r == 0 else ([4] + [3] * (q - 1) if r == 1 else [3] * q + [2])


def hear(lines, rnd, keep):
    seen, L = set(), []
    for l in lines:
        if l.get('img') and l['img'] not in seen and l['img'] != 'poster': seen.add(l['img']); L.append(l)
    K = keys(L); idx = list(range(len(L))); gs = groups(len(L))

    def cut(o):
        out, i = [], 0
        for g in gs: out.append(o[i:i + g]); i += g
        return out
    if not keep:
        best = None
        for _ in range(400):
            rnd.shuffle(idx)
            bad = sum(clash(K[a], K[b]) for g in cut(idx) for x, a in enumerate(g) for b in g[x + 1:])
            if best is None or bad < best[0]: best = (bad, idx[:])
            if not bad: break
        idx = best[1]
    return {'type': 'hear', 'rounds': [[{'audio': L[i]['audio'], 'img': L[i]['img'], 'text': L[i]['text']} for i in g] for g in cut(idx)]}


def is_short(t):
    return len(t.split('/')[0].split()) <= 2


def build(lines):
    short = [is_short(l['text']) for l in lines]
    v = 'w' if all(short) else 's' if not any(short) else 'm'
    title, en, vi = {
        'w': ('Missing letters', 'Listen and complete the word.', 'Nghe loa, rồi chạm các chữ cái còn thiếu theo đúng thứ tự.'),
        's': ('Make sentences', 'Listen and make the sentence.', 'Nghe loa, rồi chạm các từ theo đúng thứ tự để thành câu.'),
        'm': ('Words and sentences', 'Listen. Complete the word or make the sentence.', 'Nghe loa, rồi chạm chữ cái hoặc từ theo đúng thứ tự.')}[v]
    return title, {'type': 'build', 'ins_en': en, 'ins_vi': vi, 'ins_audio': '',
                   'lines': [{'audio': l['audio'], **({'img': l['img']} if l.get('img') else {}), 'text': l['text']} for l in lines]}


def convert(slug, lines, pres=False, seed=''):
    """lines: [{audio, img?, text}] → (tên bài, cfg cho sk.js)."""
    rnd = random.Random('nospeak' + slug + str(seed)); pre = 'Presentation – ' if pres else ''
    kinder = re.match(r'(tinykids|smartkids|superkids)', slug)
    if not kinder:
        t, cfg = build(lines); return pre + t, cfg
    withimg = [l for l in lines if l.get('img')]
    if not pres and not slug.startswith('smartkids') and len(withimg) >= 3:
        return 'Yes or no?', {**yesno(withimg, rnd), 'ins_en': 'Listen. Yes or no?', 'ins_vi': 'Nhìn tranh và nghe. Đúng chạm ✔, sai chạm ✘.', 'ins_audio': 'i-yesno'}
    if len(withimg) >= 3:
        return pre + 'Put in order', {**hear(lines, rnd, pres), 'ins_en': 'Listen and put the pictures in order.', 'ins_vi': 'Nghe hết các câu, rồi chạm tranh theo thứ tự con nghe được.', 'ins_audio': ''}
    t, cfg = build(lines); return pre + t, cfg


# ---------------------------------------------------------------- chuyển các trang đã có
def migrate():
    names = {}  # (đường dẫn Day, số bài) → tên mới
    for f in sorted(glob.glob(os.path.join(ROOT, 'kids/*/day*/bai-*/index.html')) + glob.glob(os.path.join(ROOT, 'superkids/b*/day*/bai-*/index.html'))):
        s = open(f, encoding='utf-8').read()
        m = re.search(r'window\.SK = (\{.*\});</script>', s)
        c = json.loads(m.group(1)) if m else {}
        if c.get('type') != 'speak': continue
        rel = os.path.relpath(f, ROOT).split(os.sep); day = '/'.join(rel[:3])
        slug = rel[1] if rel[0] == 'kids' else 'superkids-b'
        head, old = c['title'].split(' – ', 1)
        lines = [{**{k: v for k, v in l.items() if k != 'words'}, 'text': ' '.join(w[0] for w in l['words'])} for l in c['lines']]
        name, cfg = convert(slug, lines, old in ('Presentation', 'Say it!'), rel[2])
        n = {k: v for k, v in c.items() if k not in ('lines', 'type')}
        n['title'] = f'{head} – {name}'
        n['ins'] = {'en': cfg.pop('ins_en'), 'vi': cfg.pop('ins_vi'), 'audio': cfg.pop('ins_audio')}
        if n.get('emoji') == '🎤': n['emoji'] = '🌟'
        n.update(cfg)
        s = s.replace(m.group(0), 'window.SK = ' + json.dumps(n, ensure_ascii=False) + ';</script>')
        s = s.replace(html.escape(c['title']), html.escape(n['title']), 1) if f'<title>{html.escape(c["title"])}' in s else s
        s = re.sub(r'(assets/sk\.js)(\?v=\d+)?"', r'\1?v=' + VER + '"', s)
        open(f, 'w', encoding='utf-8').write(s)
        names[(day, head)] = (old, name, cfg['type'], rel[3])
    for day in sorted({k[0] for k in names}):
        p = os.path.join(ROOT, day, 'index.html'); s = open(p, encoding='utf-8').read()
        for (dy, _), (old, name, ty, bai) in names.items():
            if dy != day: continue
            s, k = re.subn(rf'(<a class="ls" href="{bai}/"><span class="ic">)[^<]*(</span><b>.*?</b><span>){re.escape(old)}(</span>)',
                           lambda m: m.group(1) + ICON[ty] + m.group(2) + name + m.group(3), s, count=1)
            if not k: print('!! trang Day', day, bai)
        open(p, 'w', encoding='utf-8').write(s)
    p = os.path.join(ROOT, 'office/days.json'); raw = open(p, encoding='utf-8').read(); D = json.loads(raw)
    for slug, L in D.items():
        for x in L:
            day = (x.get('p') or f'kids/{slug}/day{x["d"]}').strip('/')
            x['ex'] = [f'{e.split(" – ")[0]} – {names[(day, e.split(" – ")[0])][1]}' if (day, e.split(' – ')[0]) in names else e for e in x.get('ex', [])]
    open(p, 'w', encoding='utf-8').write(json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ('\n' if raw.endswith('\n') else ''))
    for p in glob.glob(os.path.join(os.environ.get('LP_SRC', '/mnt/project-files/lesson-plan-src'), 'pages/*.html')):
        s = open(p, encoding='utf-8').read(); o = s
        def row(m):
            t = m.group(0)
            for (day, head), (old, name, _, _) in names.items():
                if f'../{day}/' in t: t = t.replace(f'<li>{head} – {old}</li>', f'<li>{head} – {name}</li>')
            return t
        s = re.sub(r'<tr>.*?</tr>', row, s, flags=re.S)
        if s != o: open(p, 'w', encoding='utf-8').write(s)
    print('ok', len(names), 'bài')


if __name__ == '__main__':
    migrate()
