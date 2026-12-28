"""Chuyển bài Wordwall của lesson plan cấp Kids thành bài GitHub (engine SuperKids) + PDF in theo khung Peekaboo.

Dùng:  python3 kids/_src/wwkids.py levels/tinykids_a.json [--audio] [--pdf]
Spec level (JSON): {"slug": "tinykids-a", "book": "TINYKIDS A", "author": 33860666,
  "units": {"1": ["NUMBERS", "#f15a24", "#fff1ea"], ...},
  "days": [{"day": "1-2", "unit": 1, "title": "Numbers 1 – 10", "guid": "...", "pres": true}],
  "pres": {"1": ["Hello everyone!", ...]}}   # bài thuyết trình của Unit, gắn vào Day có "pres": true
Mỗi Day sinh 4 bài như 4 link Wordwall cũ: Flashcards · Matching · Find the pairs · Listen and touch,
cộng 1 bài nghe – viết / nghe – chọn không thu âm (nospeak.py, thay Speakable)
và file PDF bài tập in (Look and match · Trace · Look and circle) có header/footer Peekaboo.
"""
import html, io, json, shutil, os, random, re, subprocess, sys, urllib.request

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import nospeak  # bài thay Speakable cũ (không thu âm)

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))  # repo
KIDS = os.path.join(ROOT, 'kids')
SRC = os.path.dirname(os.path.abspath(__file__))
CDN = 'https://user.cdn.wordwall.net/'
CACHE = os.environ.get('WW_CACHE', '/tmp/ww/cache')
RB = ['#f15a24', '#f9b208', '#3bab4a', '#1e88e5', '#8e44ad', '#ec5f9e']

PAGE = """<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · {book} · Peekaboo</title>
<link rel="icon" href="{sk}assets/logo-icon.png">
<link rel="stylesheet" href="{sk}assets/sk.css">
</head>
<body>
<script>window.SK = {cfg};</script>
<script src="{sk}assets/sk.js?v=6"></script>
<script src="{rt}lookup/lookup.js" defer></script>
</body>
</html>
"""

HUB = """<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · {book} · Peekaboo</title><link rel="icon" href="{sk}assets/logo-icon.png">
<link rel="stylesheet" href="{sk}assets/sk.css"><link rel="stylesheet" href="{sk}assets/hub.css">
<style>.res{{display:flex;flex-wrap:wrap;gap:10px;margin:4px 0 16px}}.res a{{background:#fff;border-radius:18px;padding:10px 16px;text-decoration:none;color:var(--navy);box-shadow:0 4px 0 #ffd2e3}}</style></head><body>
<div class="top"><img class="lg" src="{sk}assets/logo.png" alt="Peekaboo"><div class="t"><div class="cr">{crumb}</div><h1>{title}</h1></div></div>
<div class="main">{body}</div>
<script src="{rt}lookup/lookup.js" defer></script></body></html>
"""

INS = {
    'flash': ('Look, listen and say.', 'Chạm vào thẻ để lật, mặt sau có nghĩa tiếng Việt. Trượt hoặc bấm mũi tên để sang thẻ khác.', 'i-flash'),
    'match': ('Listen and match.', 'Chạm loa nghe từ, rồi chạm vào tranh đúng.', 'i-match'),
    'pairs': ('Find the pairs.', 'Lật 2 thẻ giống nhau. Nghe và nói tên.', 'i-pairs'),
    'quiz': ('Listen and touch.', 'Nghe và chạm vào tranh đúng.', 'i-listen'),
    'gram': ('Read the grammar table, then do the exercise.', 'Đọc bảng lý thuyết rồi làm bài.', ''),
}
ICON = {**nospeak.ICON, 'flash': '🃏', 'match': '🔗', 'pairs': '🎴', 'quiz': '👆', 'gram': '📘'}


def clean(t):
    t = re.sub(r'<[^>]+>', '', t or '')
    t = next((x.strip() for x in html.unescape(t).split('\n') if x.strip()), '')  # chỉ lấy dòng đầu
    return re.sub(r'\s+', ' ', t)


def slug(t):
    return re.sub(r'[^a-z0-9]+', '-', t.lower()).strip('-')[:40] or 'x'


def get(url, path):
    if not os.path.exists(path):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'}), timeout=60) as r, open(path, 'wb') as f:
            f.write(r.read())
    return path


def load_day(spec, d):
    """Trả về list item {word, sub, img} của 1 Day từ content model Wordwall."""
    items = []
    guids = d.get('guids') or ([d['guid']] if d.get('guid') else [])
    pairs = []
    for g in guids:
        js = get(f"{CDN}content-models/{spec['author']}/{g}.json", f"{CACHE}/{g}.json")
        c = json.load(open(js))['content']
        pairs += c.get('pairs', [])
        # Quiz: câu hỏi + đáp án đúng → 1 cặp (lấy hình của câu hỏi hoặc của đáp án đúng)
        for q in c.get('questions', []):
            ok = next((a for a in q.get('answers', []) if a.get('isCorrect')), {})
            qq = q.get('question', {})
            qt, at = clean(qq.get('text')), clean(ok.get('text'))
            if '_' in qt and at:  # câu điền từ: điền đáp án đúng vào chỗ trống → câu hoàn chỉnh
                at = '' if at.lower() in ('ø', '-', '∅') else at
                full = re.sub(r'\s*_{2,}\s*', ' ' + at + ' ' if at else ' ', qt).strip()
                full = re.sub(r'\s*→.*$', '', re.sub(r'^\d+\.\s*', '', full))
                img = qq.get('image') or next((a.get('image') for a in q.get('answers', []) if a.get('image')), None)
                pairs.append({'primary': {'text': full, 'image': img}, 'secondary': {}})
            elif qq.get('image'):
                pairs.append({'primary': qq, 'secondary': {'text': ok.get('text'), 'image': None}})
            elif ok.get('image'):
                pairs.append({'primary': {'text': qq.get('text')}, 'secondary': {'text': '', 'image': ok['image']}})
        # Group sort: từng mục có hình; nhóm không có hình mục thì lấy tiêu đề nhóm
        for gr in c.get('groups', []):
            its = [x for x in gr.get('items', []) if x.get('image')]
            if its:
                pairs += [{'primary': x, 'secondary': {}} for x in its]
            elif gr.get('header', {}).get('image'):
                pairs.append({'primary': gr['header'], 'secondary': {}})
    for p in pairs:
        a, b = p['primary'], p['secondary']
        img = b.get('image') or a.get('image')
        word = tidy(spec, clean(a.get('text')) or clean(b.get('text')))
        sub = tidy(spec, clean(b.get('text'))) if clean(a.get('text')) else ''
        if not word or 'Illustration' in word:
            continue  # mục không có hình: mượn hình của từ khớp ở Day khác (xem main)
        if (d.get('join') or len(word) == 1) and sub:  # VD chữ cái: "A – apple"
            word, sub = f"{word.upper()} – {sub}", ''
        sub = re.sub(r'^Illustration: A yell', '', sub)  # chữ thừa dính vào câu ví dụ của "between"
        if sub.lower() == word.lower():
            sub = ''
        if sub:
            sub = re.sub(r"\bi\b", 'I', sub[0].upper() + sub[1:])
        if '_' in word or '/' in word or len(word) > 60 or any(x['word'].lower() == word.lower() for x in items):
            continue
        items.append({'word': word, 'sub': sub, 'src': img})
    for x in items:  # hình tự vẽ thay hình Wordwall không khớp câu: "pics" = {từ: tên file trong img/}
        if x['word'] in d.get('pics', {}):
            x['src'] = x['img'] = d['pics'][x['word']]
        x['word'] = d.get('fix', {}).get(x['word'], x['word'])  # "fix" = {chữ sai trong Wordwall: chữ đúng}
    items = [x for x in items if x['src']] + [x for x in items if not x['src']]
    if d.get('review'):  # buổi ôn tập: trộn ngẫu nhiên các mục của cả Unit
        random.Random(d['day']).shuffle(items)
    return items[:d.get('max', spec.get('max', 18))]

VN = re.compile(r'[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]', re.I)


def rich(t):
    """Bỏ thẻ, giữ xuống dòng (đoạn đọc hiểu nhiều dòng)."""
    t = re.sub(r'<[^>]+>', '', t or '').replace('\u00a0', ' ').replace('’', "'")
    return '\n'.join(re.sub(r'[ \t]+', ' ', x).strip() for x in t.split('\n') if x.strip())


def split_def(o):
    """'định nghĩa | nghĩa Việt', 'định nghĩa; nghĩa Việt' hoặc 'định nghĩa (nghĩa Việt)' → (def, vi)."""
    o = o.strip()
    for sep in ('|', ';', ' - ', ' – '):
        if sep in o:
            a, b = [x.strip() for x in o.rsplit(sep, 1)]
            if VN.search(b) and not VN.search(a): return a, b
            if VN.search(a) and not VN.search(b): return b, a
            if sep == '|': return (a, '') if len(a) >= len(b) else (b, '')
    m = re.match(r'^(.*?)\s*\(([^()]*)\)\s*$', o)
    if m and VN.search(m.group(2)) and m.group(1):
        return m.group(1).strip(), m.group(2).strip()
    if VN.search(o) and not re.search(r'\b(the|a|an|of|to|is|are|you|for|with|and)\b', o.lower()):
        return '', o
    return o, ''


def nghia(items, key):
    """Sửa nghĩa theo nghia.json: {"cấp/Day": {từ gốc: [từ, nghĩa tiếng Anh, nghĩa Việt] hoặc null (bỏ thẻ)}}.
    Nghĩa dạng "tiếng Anh — tiếng Việt" thì chuyển phần tiếng Việt sang mặt sau thẻ."""
    fix = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'nghia.json'))).get(key)
    if fix is None: return items
    out = []
    for it in items:
        if it['word'] in fix:
            if fix[it['word']] is None: continue
            it['word'], it['def'], it['vi'] = fix[it['word']]
        else:
            for t in (it['def'], it['vi']):
                if ' — ' in t:
                    it['def'], it['vi'] = [x.strip() for x in t.split(' — ', 1)]
                    break
        out.append(it)
    return out


def load_text(spec, d):
    """Cấp Movers/Flyers: Wordwall toàn chữ → từ vựng {word, def, vi, src} + câu trắc nghiệm gốc."""
    vocab, order, mcq = {}, [], []
    for g in (d['guids'] if 'guids' in d else [d['guid']]):
        js = get(f"{CDN}content-models/{spec['author']}/{g}.json", f"{CACHE}/{g}.json")
        c = json.load(open(js))['content']
        for p in c.get('pairs', []):
            a, b = p.get('primary') or {}, p.get('secondary') or {}
            at, bt = rich(a.get('text')).replace('\n', ' '), rich(b.get('text')).replace('\n', ' ')
            img = a.get('image') or b.get('image')
            if not at and not bt: continue
            if not at or not bt: word, other = at or bt, ''
            elif len(at.split()) <= len(bt.split()): word, other = at, bt
            else: word, other = bt, at
            word = re.sub(r'\s*/[^/]{1,30}/\s*', ' ', word)
            word = re.sub(r'\s*\((n|v|adj|adv|noun|verb|adjective|adverb|phr\. ?v|pl)\.?[^)]*\)\s*$', '', word, flags=re.I)
            word = re.sub(r'\s+(noun|verb|adjective|adverb)$', '', word.strip(), flags=re.I).strip().rstrip('.')
            if not word or len(word) > 80: continue
            df, vi = split_def(other) if other else ('', '')
            k = word.lower()
            if k not in vocab: vocab[k] = {'word': word, 'def': '', 'vi': '', 'src': None}; order.append(k)
            v = vocab[k]
            v['def'] = v['def'] or df; v['vi'] = v['vi'] or vi; v['src'] = v['src'] or img
        for q in c.get('questions', []):
            qt = rich((q.get('question') or {}).get('text'))
            ans = q.get('answers', [])
            opts = [rich(x.get('text')).replace('\n', ' ') for x in ans]
            if not qt or not ans or any(not o for o in opts) or not any(x.get('isCorrect') for x in ans): continue
            qi = (q.get('question') or {}).get('image')   # hình của câu hỏi: câu kiểu "The ball is ___ the box." phải có hình mới làm được
            mcq.append({'text': qt, 'options': opts, 'answer': next(i for i, x in enumerate(ans) if x.get('isCorrect')), **({'src': qi} if qi else {})})
        for gr in c.get('groups', []):
            heads = [rich((x.get('header') or {}).get('text')) for x in c['groups']]
            if any(not h for h in heads): break
            for it in gr.get('items', []):
                t = rich(it.get('text')).replace('\n', ' ')
                if t: mcq.append({'text': t, 'options': heads, 'answer': heads.index(rich((gr.get('header') or {}).get('text')))})
    for q in mcq:  # đáp án Wordwall chọn sai: "key" = {câu hỏi: đáp án đúng}
        if q['text'] in d.get('key', {}): q['answer'] = q['options'].index(d['key'][q['text']])
    for q in mcq:  # câu có 2 lựa chọn cùng đúng: "opt" = {câu hỏi: {lựa chọn cũ: lựa chọn mới}}, "qtext" = {câu hỏi cũ: câu hỏi mới}
        for old, new in d.get('opt', {}).get(q['text'], {}).items(): q['options'][q['options'].index(old)] = new
        q['text'] = d.get('qtext', {}).get(q['text'], q['text'])
    items = [v for v in (vocab[k] for k in order) if v['def'] or v['vi'] or len(v['word'].split()) <= 6]
    rnd = random.Random(spec['slug'] + d['day'])
    if len(items) > 20: items = sorted(rnd.sample(items, 20), key=items.index)
    if len(mcq) > 20: mcq = sorted(rnd.sample(mcq, 20), key=mcq.index)
    items = nghia(items, f"{spec['slug']}/{d['day']}")
    for it in items:
        it['sub'] = it['def'] or it['vi']
    return items, mcq


def lessons_text(items, mcq, rnd, lv='movers', day=''):
    au = lambda it: ('w-' + slug(it['word'])) if len(it['word'].split()) <= 6 else None
    L = [] if not items else [('Flashcards', {'type': 'flash', 'ins_en': 'Read, listen and say.', 'ins_vi': 'Chạm vào thẻ để lật, mặt sau có nghĩa tiếng Việt. Trượt hoặc bấm mũi tên để sang thẻ khác.', 'ins_audio': '',
                         'cards': [{'word': it['word'], 'audio': au(it), **({'img': it['img']} if it.get('img') else {}),
                                    **({'sentText': it['def']} if it['def'] else {}), **({'vi': it['vi']} if it['vi'] else {})} for it in items]})]
    wd = [it for it in items if it['sub']]
    if len(wd) >= 3:
        L.append(('Matching', {'type': 'match', 'per': 4, 'ins_en': 'Match the words with their meanings.', 'ins_vi': 'Chạm 1 từ bên trái rồi chạm nghĩa đúng bên phải.', 'ins_audio': '',
                               'pairs': [{'audio': au(it), 'text': it['word'], 'rtext': it['sub']} for it in wd]}))
        qs = []
        for it in rnd.sample(wd, len(wd)):
            o = [it] + rnd.sample([x for x in wd if x is not it], min(2, len(wd) - 1)); rnd.shuffle(o)
            qs.append({'text': it['sub'], 'options': [{'text': x['word']} for x in o], 'answer': o.index(it), **({'after': au(it)} if au(it) else {})})
        L.append(('Choose the word', {'type': 'quiz', 'ins_en': 'Read the meaning and choose the word.', 'ins_vi': 'Đọc nghĩa và chọn từ đúng.', 'ins_audio': '', 'questions': qs}))
    if mcq:
        qs = []
        for q in mcq:
            idx = list(range(len(q['options'])))
            if not re.match(r'^(true|false|yes|no|a|b|c)\b', q['options'][0], re.I): rnd.shuffle(idx)
            if q.get('src'): save_img({'slug': lv}, q)
            qs.append({'text': q['text'], **({'img': q['img']} if q.get('img') else {}), 'options': [{'text': q['options'][i]} for i in idx], 'answer': idx.index(q['answer'])})
        L.append(('Practice quiz', {'type': 'quiz', 'ins_en': 'Read and choose the correct answer.', 'ins_vi': 'Đọc câu hỏi và chọn đáp án đúng.', 'ins_audio': '', 'questions': qs}))
    sp = [it for it in items if au(it)][:12]
    if sp:
        L.append(nospeak.convert(lv, [{'audio': au(it), **({'img': it['img']} if it.get('img') else {}), 'text': it['word']} for it in sp], seed=day))
    return L


def gram_qs(d):
    """Câu ngữ pháp tự soạn (thay Liveworksheets) theo d['gram'] = [key...]; trả [(key, title, rule, theory, [mcq])].
    Mỗi câu có hint (gợi ý lần làm lại) và explain (giải thích tiếng Việt, kể cả vì sao lựa chọn khác sai)."""
    sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
    from grammar_bank import G
    from grammar_explain import X
    out = []
    for k in d.get('gram', []):
        title, rule, lines = G[k]; x = X[k]
        rnd = random.Random('g' + k + d['day'])
        qs = []
        for qn, (ln, ex) in enumerate(zip(lines, x['exp']), 1):
            t, *o = ln.split('|')
            idx = list(range(len(o))); rnd.shuffle(idx)
            hint = ex.split(' → ')[0]
            why = [x['gloss'][w] for w in o[1:] if x['gloss'].get(w) and not (x['gloss'][w].startswith('she →') and 'she' not in t.lower())]
            why = list(dict.fromkeys(why))
            if qn in x.get('sai', {}): why = [x['sai'][qn]]  # lời giải riêng của câu này (khi ghi chú chung theo từ không khớp câu)
            qs.append({'text': t, 'options': [o[i] for i in idx], 'answer': idx.index(0), 'hint': hint,
                       'explain': ex + (' Các lựa chọn khác sai: ' + ' '.join(why) if why else '')})
        out.append((k, title, rule, x['theory'], qs))
    return out


def gram_lessons(d):
    import base64
    enc = lambda o: base64.b64encode(json.dumps(o, ensure_ascii=False).encode()).decode()[::-1]
    return [('Grammar – ' + title, {'type': 'gram', 'ins_en': 'Read the grammar table first, then do the exercise.', 'ins_vi': 'Đọc bảng lý thuyết rồi bấm "Start the exercise". Bấm "Submit" để nộp → làm lại câu sai (có gợi ý) → xem đáp án và giải thích.', 'ins_audio': '',
                                     'theory': [list(r) for r in theory],
                                     'questions': [{'text': q['text'], 'options': [{'text': o} for o in q['options']],
                                                    'z': enc({'a': q['answer'], 'h': q['hint'], 'e': q['explain']})} for q in qs]})
            for _, title, rule, theory, qs in gram_qs(d)]


def tidy(spec, t):
    """Sửa lỗi chính tả (spec "fix") và bỏ chữ IN HOA của Wordwall: từ vựng viết thường, câu viết hoa chữ đầu."""
    for bad, good in spec.get('fix', {}).items():
        t = re.sub(r'\b' + re.escape(bad) + r'\b', lambda m: good.upper() if m.group(0).isupper() else good, t, flags=re.I)
    t = t.replace('’', "'").strip().rstrip('.')
    if t.isupper() or (t[:1].isupper() and len(t.split()) <= 3 and not re.match(r"(I|It's|It is)\b", t)):
        t = t.lower()
    if re.match(r"(i|it's|it is|they)\b", t, flags=re.I):
        t = t[0].upper() + t[1:]
        t = re.sub(r"\bi\b", 'I', t)
    t = re.sub(r"\.\s*i\b", '. I', t)
    if len(t.split()) > 3:  # câu dài: viết hoa chữ đầu
        t = t[0].upper() + t[1:]
    return t


def save_img(spec, it):
    """Tải hình gốc, thu nhỏ còn tối đa 640px, lưu JPEG trong kids/<level>/img/."""
    if it.get('img'): return it['img']  # hình riêng của Peekaboo, đã có sẵn
    from PIL import Image
    name = it['src'].split('/')[-1][:16] + '.jpg'
    out = os.path.join(KIDS, spec['slug'], 'img', name)
    if not os.path.exists(out):
        raw = get(CDN + 'content-images/' + it['src'], f"{CACHE}/img/{it['src'].split('/')[-1]}")
        im = Image.open(raw)
        if im.mode in ('RGBA', 'LA', 'P'):
            im = im.convert('RGBA'); bg = Image.new('RGB', im.size, 'white'); bg.paste(im, mask=im.split()[-1]); im = bg
        im = im.convert('RGB'); im.thumbnail((640, 640))
        os.makedirs(os.path.dirname(out), exist_ok=True)
        im.save(out, 'JPEG', quality=82, optimize=True)
    it['img'] = name
    return name


def lessons(items, rnd, lv, day):
    au = lambda it: 'w-' + slug(it['word'])
    cards = [{'img': it['img'], 'word': it['word'], 'audio': au(it),
              **({'sentText': it['sub']} if it['sub'] else {})} for it in items]
    L = [('Flashcards', {'type': 'flash', 'cards': cards}),
         ('Matching', {'type': 'match', 'per': 4,
                       'pairs': [{'audio': au(it), 'text': it['word'], 'img': it['img']} for it in items]})]
    pick = rnd.sample(items, min(6, len(items)))
    L.append(('Find the pairs', {'type': 'pairs', 'cards': [{'img': it['img'], 'audio': au(it)} for it in pick]}))
    qs = []
    for it in rnd.sample(items, len(items)):
        opts = [it] + rnd.sample([x for x in items if x is not it], min(2, len(items) - 1))
        rnd.shuffle(opts)
        qs.append({'audio': au(it), 'options': [{'img': o['img']} for o in opts], 'answer': opts.index(it)})
    L.append(('Listen and touch', {'type': 'quiz', 'questions': qs}))
    L.append(nospeak.convert(lv, [{'audio': au(it), 'img': it['img'], 'text': it['word']} for it in items], seed=day))
    return L


def pres_lines(spec, d, allitems):
    """Câu thuyết trình của Unit; gắn hình của từ vựng xuất hiện trong câu (ưu tiên cụm dài nhất)."""
    out = []
    for t in spec.get('pres', {}).get(str(d['unit']), []):
        low = t.lower(); best = None
        for it in allitems:
            for k in (it['sub'], it['word']):
                if k and len(k) > 1 and re.search(r'\b' + re.escape(k.lower()) + r'\b', low) and (not best or len(k) > best[0]):
                    best = (len(k), it['img'])
        out.append({'audio': 'p-' + slug(t), 'img': spec.get('pres_pics', {}).get(t) or (best[1] if best else None), 'text': t})
    return out


def tp(t, topic):
    """Dòng chủ đề dưới loại bài trên thẻ Exercise (bài Grammar đã có chủ đề trong tên)."""
    return '' if t.startswith('Grammar –') else f'<small class="tp">({html.escape(topic)})</small>'


def write_day(spec, d, items, L):
    lv = spec['slug']; dd = 'day' + d['day']
    base_dir = os.path.join(KIDS, lv, dd)
    crumb = [[spec['book'], '../../'], ['Day ' + d['day'].replace('-', ' – '), '../']]
    for n, (t, cfg) in enumerate(L):
        en, vi, ia = INS[cfg['type']]; vi = cfg.pop('ins_vi', vi); en = cfg.pop('ins_en', en); ia = cfg.pop('ins_audio', ia)
        c = {'title': f'Exercise {n + 1} – {t}', 'root': '../../../../superkids/', 'aud': '../../audio/', 'img': '../../img/',
             'ins': {'en': en, 'vi': vi, 'audio': ia}, 'crumb': crumb, 'emoji': d.get('emoji', '⭐'),
             'next': f'../bai-{n + 2}/' if n + 1 < len(L) else '../'}
        c.update(cfg)
        p = os.path.join(base_dir, f'bai-{n + 1}'); os.makedirs(p, exist_ok=True)
        open(os.path.join(p, 'index.html'), 'w').write(PAGE.format(
            title=html.escape(c['title']), book=spec['book'], sk='../../../../superkids/', rt='../../../../',
            cfg=json.dumps(c, ensure_ascii=False)))
    cards = ''.join(f'<a class="ls" href="bai-{n + 1}/"><span class="ic">{ICON[c["type"]]}</span><b>Exercise <em>{n + 1}</em></b><span>{t}</span>{tp(t, d["title"])}</a>'
                    for n, (t, c) in enumerate(L))
    res = f'<div class="res"><a href="{spec["slug"]}-day{d["day"]}.pdf" download>Download worksheet (PDF)</a></div>'
    title = f'Day {d["day"].replace("-", " – ")} · {d["title"]}'
    open(os.path.join(base_dir, 'index.html'), 'w').write(HUB.format(
        title=html.escape(title), book=spec['book'], sk='../../../superkids/', rt='../../../',
        crumb=f'<a href="../">{spec["book"]}</a>',
        body=f'<p class="lead">{html.escape(", ".join(it["word"] for it in items))}</p>{res}<div class="lessons">{cards}</div>'))


def write_level(spec):
    days = ''.join(f'<a class="dy" href="day{d["day"]}/"><h3>Day {d["day"].replace("-", " – ")}</h3><p><b>{html.escape(d["title"])}</b>'
                   f'<br>{html.escape(spec["units"][str(d["unit"])][0])}</p></a>' for d in sorted(spec['days'] + spec.get('onday', []), key=lambda d: int(d['day'].split('-')[0])))
    open(os.path.join(KIDS, spec['slug'], 'index.html'), 'w').write(HUB.format(
        title=spec['book'], book=spec['book'], sk='../../superkids/', rt='../../', crumb='<a href="../">Peekaboo Kids</a>',
        body=f'<h2 class="sec">Lessons</h2><div class="days">{days}</div>'))


# ---------------------------------------------------------------- PDF (khung Peekaboo A4)
def css(spec):
    fonts = 'file://' + os.environ.get('PK_FONTS', '/tmp/fonts')
    fred = 'file://' + os.path.join(ROOT, 'superkids/assets/Fredoka-Bold.ttf')
    return f"""
@font-face {{ font-family: Fredoka; src: url({fred}); font-weight: 400 900; }}
@font-face {{ font-family: Andika; src: url({fonts}/Andika-Regular.ttf); font-weight: 400; }}
@font-face {{ font-family: Andika; src: url({fonts}/Andika-Bold.ttf); font-weight: 700; }}
@page {{ size: A4; margin: 0; }}
* {{ box-sizing: border-box; }}
html,body {{ margin:0; padding:0; font-family: Andika, sans-serif; color:#333; }}
.pg {{ width:210mm; height:297mm; position:relative; overflow:hidden; page-break-after:always; background:#fff; }}
.hd {{ position:absolute; left:8mm; right:8mm; top:6mm; height:25mm; border-radius:6mm; display:flex; align-items:center; padding:0 4mm; gap:4mm; }}
.hd .logo {{ height:20mm; }}
.hd .mid {{ flex:1; }}
.hd .bk {{ font-family:Fredoka; font-weight:700; font-size:19pt; line-height:1; letter-spacing:.5px; }}
.hd .chip {{ display:inline-block; margin-left:2mm; vertical-align:3px; color:#fff; font-family:Fredoka; font-size:10pt; padding:.6mm 3mm; border-radius:3mm; }}
.hd .nm {{ display:flex; gap:5mm; margin-top:2.6mm; font-size:11.5pt; color:#555; }}
.hd .nm span {{ flex:1; border-bottom:1.4px dashed #aaa; padding-bottom:.6mm; }}
.hd .nm span.c {{ flex:.55; }}
.day {{ text-align:center; color:#fff; font-family:Fredoka; border-radius:5mm; padding:1.6mm 4mm; min-width:30mm; box-shadow:0 1mm 0 rgba(0,0,0,.15); }}
.day small {{ display:block; font-size:9pt; letter-spacing:1px; }}
.day b {{ font-size:19pt; line-height:1.05; }}
.ft {{ position:absolute; left:8mm; right:8mm; bottom:5mm; height:9mm; display:flex; align-items:center; justify-content:space-between; font-family:Fredoka; font-size:9.5pt; color:#666; }}
.ft .bar {{ position:absolute; left:0; right:0; top:-1.5mm; height:1.3mm; border-radius:1mm; background:linear-gradient(90deg,{','.join(RB)}); }}
.ft .pn {{ width:9mm; height:9mm; border-radius:50%; color:#fff; font-size:11pt; display:flex; align-items:center; justify-content:center; }}
.bd {{ position:absolute; left:10mm; right:10mm; top:34mm; bottom:17mm; display:flex; flex-direction:column; }}
.tt {{ text-align:center; font-family:Fredoka; font-size:25pt; line-height:1.1; }}
.ins {{ align-self:center; margin:2mm 0 4mm; background:#e8f4ff; color:#2a5d9f; border-radius:4mm; padding:1.5mm 6mm; font-family:Fredoka; font-size:12.5pt; }}
.ins:before {{ content:'★ '; color:#f9b208; }}
.rows {{ flex:1; display:flex; flex-direction:column; justify-content:space-around; }}
.mrow {{ display:flex; align-items:center; justify-content:space-between; }}
.mw {{ width:72mm; font-family:Andika; font-weight:700; color:#1e4f9c; display:flex; align-items:center; justify-content:space-between; }}
.mw.wr span {{ max-width:62mm; line-height:1.25; }}
.mi {{ width:72mm; display:flex; align-items:center; justify-content:space-between; }}
.mi img {{ height:100%; max-width:58mm; object-fit:contain; border-radius:2mm; }}
.bul {{ width:4.5mm; height:4.5mm; border-radius:50%; background:#333; flex:none; }}
.trow {{ display:flex; align-items:center; gap:5mm; border:2px solid #ffd76a; border-radius:5mm; padding:2mm 4mm; }}
.trow img {{ width:34mm; height:100%; object-fit:contain; }}
.cgrid {{ flex:1; min-height:0; display:grid; grid-template-columns:1fr 1fr; gap:5mm; }}
.cc {{ min-height:0; overflow:hidden; border:2px solid #ffd76a; border-radius:5mm; display:flex; flex-direction:column; align-items:center; justify-content:space-around; padding:3mm; }}
.cc img {{ height:62%; max-width:90%; object-fit:contain; }}
.opts {{ display:flex; flex-wrap:wrap; gap:3mm; justify-content:center; font-family:Andika; font-weight:700; color:#1e4f9c; }}
.opts.col {{ flex-direction:column; align-items:center; gap:1.5mm; }}
.opts.col span {{ text-align:center; line-height:1.2; }}
.opts span {{ border:1.5px solid #ccc; border-radius:3mm; padding:1mm 3mm; }}
"""


def ctitle(t, off=0):
    out, i = '', off
    for ch in t:
        if ch == ' ': out += '&nbsp;'
        else: out += f'<span style="color:{RB[i % 6]}">{html.escape(ch)}</span>'; i += 1
    return out


def tline(text, w, h, size):
    y = h * 0.78; top = y - size * 0.72; mid = y - size * 0.36
    e = html.escape(text)
    return (f'<svg viewBox="0 0 {w} {h}" style="width:{w}mm;height:{h}mm;display:block">'
            f'<line x1="0" y1="{top:.2f}" x2="{w}" y2="{top:.2f}" stroke="#9cc3ea" stroke-width=".4"/>'
            f'<line x1="0" y1="{mid:.2f}" x2="{w}" y2="{mid:.2f}" stroke="#f4a7a7" stroke-width=".35" stroke-dasharray="1.6 1.2"/>'
            f'<line x1="0" y1="{y:.2f}" x2="{w}" y2="{y:.2f}" stroke="#9cc3ea" stroke-width=".4"/>'
            + ''.join(f'<text x="{2 + k * size * (0.62 * len(text) + 0.8):.1f}" y="{y:.2f}" font-family="Andika" font-size="{size}" fill="none" '
                      f'stroke="#8a8a8a" stroke-width=".38" stroke-dasharray="1.5 1.1" stroke-linecap="round">{e}</text>'
                      for k in range(reps(text, w, size))) + '</svg>')


def reps(text, w, size):
    """Chữ ngắn (chữ cái, số) lặp lại cho kín dòng; từ dài viết 1 lần."""
    if len(text) > 2: return 1
    return max(1, min(6, int((w - 4) / (size * (0.62 * len(text) + 0.8)))))


def fsize(words, w_mm, mx):
    """Cỡ chữ (pt) để từ dài nhất vừa w_mm (Andika đậm: ~0.2 mm/pt mỗi ký tự)."""
    n = max(len(x) for x in words)
    return min(mx, w_mm / (0.2 * n + 0.3))


def chunks(a, n):
    """Chia đều a thành ít trang nhất, mỗi trang tối đa n mục (VD 26 → 6,5,5,5,5)."""
    if not a: return []
    k = -(-len(a) // n); q, r = divmod(len(a), k); out, i = [], 0
    for j in range(k):
        m = q + (1 if j < r else 0); out.append(a[i:i + m]); i += m
    return out


def pdf_pages(spec, d, items, imgdir, rnd):
    P = []
    # bài in dùng câu ngắn: "It's a notebook. I can write" → "It's a notebook" (bé mầm non đồ chữ dễ hơn)
    seen = set(); items = [dict(it, word=re.split(r'(?<!\bMr)(?<!\bMrs)(?<!\bMs)\. ', it['word'])[0]) for it in items]
    items = [it for it in items if not (it['word'].lower() in seen or seen.add(it['word'].lower()))]
    cap = lambda n: rnd.sample(items, min(n, len(items)))  # tối đa ~6 trang mỗi Day
    # 1. Look and match: chữ ↔ hình (tối đa 6 dòng/trang); mỗi hình chỉ dùng 1 lần để không có 2 dòng cùng đúng
    pics = set(); one = [it for it in cap(len(items)) if not (it['img'] in pics or pics.add(it['img']))]
    for grp in chunks(one[:12], 6):
        right = rnd.sample(grp, len(grp))
        rh = min(38, 200 / len(grp))
        wrap = max(len(g['word']) for g in grp) > 22  # câu dài: cho xuống 2 dòng để chữ đủ lớn
        fs = 14 if wrap else fsize([g['word'] for g in grp], 58, 26)
        rows = ''.join(f'<div class="mrow" style="height:{rh}mm"><div class="mw{" wr" if wrap else ""}" style="font-size:{fs:.1f}pt"><span>{html.escape(a["word"])}</span><i class="bul"></i></div>'
                       f'<div class="mi" style="height:{rh - 3}mm"><i class="bul"></i><img src="{imgdir}/{b["img"]}"></div></div>'
                       for a, b in zip(grp, right))
        P.append(f'<div class="tt">{ctitle("Look and match")}</div><div class="ins">Match the words to the pictures.</div><div class="rows">{rows}</div>')
    # 2. Trace: hình + chữ nét đứt (tối đa 5 dòng/trang)
    for grp in chunks(sorted(cap(10), key=items.index), 5):
        rh = min(42, 205 / len(grp)) - 4
        tw = 140
        fs = min(rh * 0.6, tw / (0.5 * max(len(g['word']) for g in grp) + 0.5))
        rows = ''.join(f'<div class="trow" style="height:{rh}mm"><img src="{imgdir}/{g["img"]}">{tline(g["word"], tw, rh - 4, fs)}</div>' for g in grp)
        P.append(f'<div class="tt">{ctitle("Trace the words", 3)}</div><div class="ins">Look, say and trace.</div><div class="rows">{rows}</div>')
    # 3. Look and circle: hình + 3 từ, khoanh từ đúng (6 ô/trang)
    if len(items) >= 3:
        for grp in chunks(cap(12), 6):
            cells = ''
            rows = -(-len(grp) // 2)
            for it in grp:
                w = it['word'].lower()  # không để "aunt" và "This is my aunt" cùng một ô: cả hai đều đúng
                other = [x for x in items if x['img'] != it['img'] and x['word'].lower() not in w and w not in x['word'].lower()]
                if len(other) < 2: other = [x for x in items if x is not it]
                o = [it] + rnd.sample(other, 2); rnd.shuffle(o)
                fs = max(10.5, min(fsize([x['word'] for x in o], 72, 18), 15 if rows >= 3 else 18))
                cells += (f'<div class="cc"><img src="{imgdir}/{it["img"]}" style="height:44%"><div class="opts col" style="font-size:{fs:.1f}pt">'
                          + ''.join(f'<span>{html.escape(x["word"])}</span>' for x in o) + '</div></div>')
            P.append(f'<div class="tt">{ctitle("Look and circle", 1)}</div><div class="ins">Look and circle the correct word.</div>'
                     f'<div class="cgrid" style="grid-template-rows:repeat({rows},1fr)">{cells}</div>')
    return P


def pdf_pages_text(spec, d, items, mcq, imgdir, rnd):
    """PDF cấp Movers/Flyers: nối từ – nghĩa · đọc nghĩa viết từ · trắc nghiệm."""
    P = []
    wd = [it for it in items if it['sub']]
    esc = html.escape
    box = 'border:2px solid #ffd76a;border-radius:4mm;padding:2.5mm 4mm'
    for grp in chunks(wd[:16], 8):
        right = rnd.sample(grp, len(grp)); L = 'abcdefgh'
        rows = ''.join(f'<div style="display:flex;gap:4mm;align-items:center;{box}"><div style="width:52mm;font-weight:700;color:#1e4f9c;font-size:15pt">{k + 1}. {esc(a["word"])}'
                       f' <span style="float:right;color:#999">___</span></div><div style="flex:1;font-size:13pt">{L[k]}. {esc(b["sub"])}</div></div>'
                       for k, (a, b) in enumerate(zip(grp, right)))
        P.append(f'<div class="tt">{ctitle("Match the words")}</div><div class="ins">Write the letter of the correct meaning.</div>'
                 f'<div class="rows" style="gap:4mm;justify-content:flex-start">{rows}</div>')
    ws = [it for it in wd if it['def'] and len(it['word'].split()) <= 3 and '/' not in it['word']]
    for grp in chunks(rnd.sample(ws, min(14, len(ws))), 7):
        rows = ''.join(f'<div style="{box};font-size:12.5pt"><div>{k + 1}. {esc(it["def"])}</div><div style="margin-top:2.5mm;font-size:15pt;letter-spacing:2.5mm;color:#1e4f9c">'
                       f'{esc(it["word"][0])}' + ' '.join('_' if ch != ' ' else '&nbsp;&nbsp;' for ch in it['word'][1:]) + '</div></div>'
                       for k, it in enumerate(grp))
        P.append(f'<div class="tt">{ctitle("Read and write", 2)}</div><div class="ins">Read the meaning and write the word.</div>'
                 f'<div class="rows" style="gap:4mm;justify-content:flex-start">{rows}</div>')
    for q in mcq[:14]:
        if q.get('src'): save_img(spec, q)
    P += mcq_pages(mcq[:14], 'Read and choose', imgdir=imgdir)
    return P


def mcq_pages(mcq, title, note='', theory=None, imgdir=None):
    P = []; esc = html.escape
    box = 'border:2px solid #ffd76a;border-radius:4mm;padding:2.5mm 4mm'
    tb, th = '', 0
    if theory:
        tb = ('<table style="width:100%;border-collapse:collapse;font-family:Andika,sans-serif;font-size:10.5pt">'
              '<tr style="background:#33479C;color:#fff"><th style="padding:1.5mm 2mm;text-align:left;width:42%">Cấu trúc</th><th style="padding:1.5mm 2mm;text-align:left;width:33%">Ví dụ</th><th style="padding:1.5mm 2mm;text-align:left">Ghi nhớ</th></tr>'
              + ''.join('<tr>' + ''.join(f'<td style="border:1px solid #ccd;padding:1.5mm 2mm;vertical-align:top">{esc(c)}</td>' for c in r) + '</tr>' for r in theory) + '</table>')
        th = 10 + sum(5 + 4.6 * max(-(-len(r[0]) // 45), -(-len(r[1]) // 35), -(-len(r[2]) // 25), 1) for r in theory)
    pages, cur, size = [], [], th
    for q in mcq[:14]:
        w = 13 + 6.2 * (sum(-(-len(x) // 92) for x in q['text'].split('\n')) + -(-sum(len(o) + 8 for o in q['options']) // 80))
        if imgdir and q.get('img'): w = max(w, 40)   # câu có hình: hình cao 30mm, 5 câu một trang
        if cur and size + w > 200: pages.append(cur); cur, size = [], 0
        cur.append(q); size += w
    if cur: pages.append(cur)
    if len(pages) > 1 and len(pages[-1]) == 1 and len(pages[-1][0]['text']) < 160 and not theory:
        last = pages.pop(); pages[-1] += last
    n = 0
    for pi, grp in enumerate(pages):
        rows = tb if (pi == 0 and tb) else ''
        for q in grp:
            n += 1
            pic = f'<img src="{imgdir}/{q["img"]}" style="height:30mm;max-width:48mm;object-fit:contain;border-radius:2mm;flex:none">' if imgdir and q.get('img') else ''
            rows += (f'<div style="{box};font-size:12.5pt{";display:flex;gap:5mm;align-items:center" if pic else ""}">{pic}<div><div style="white-space:pre-line">{n}. {esc(q["text"])}</div><div style="display:flex;flex-wrap:wrap;gap:3mm 8mm;margin-top:2mm;font-weight:700;color:#1e4f9c">'
                     + ''.join(f'<span>{"ABCDEF"[i]}. {esc(o)}</span>' for i, o in enumerate(q['options'])) + '</div></div></div>')
        P.append(f'<div class="tt">{ctitle(title, 1)}</div><div class="ins" style="font-family:Andika,sans-serif;font-size:11.5pt">{esc(note) if note else "Circle the correct answer."}</div>'
                 f'<div class="rows" style="gap:4mm;justify-content:flex-start">{rows}</div>')
    return P


def shell(spec, d, body, num):
    name, uc, ubg = spec['units'][str(d['unit'])]
    r = re.match(r'Review – Unit (\d+-\d+)$', d['title'])  # buổi ôn nhiều unit: đầu trang PDF ghi đúng các unit được ôn
    if r: name = 'REVIEW: UNIT ' + r[1]
    bk = spec['book'].split(' ')
    title = ctitle(bk[0]) + ('&nbsp;<span style="color:#1e4f9c">' + ' '.join(bk[1:]) + '</span>' if len(bk) > 1 else '')
    logo = 'file://' + os.path.join(ROOT, 'superkids/assets/logo.png')
    hd = (f'<div class="hd" style="background:{ubg};border:2px solid {uc}33"><img class="logo" src="{logo}">'
          f'<div class="mid"><div class="bk">{title}<span class="chip" style="background:{uc}">{html.escape(name)}</span></div>'
          f'<div class="nm"><span>Name:</span><span class="c">Class:</span></div></div>'
          f'<div class="day" style="background:{uc}"><small>DAY</small><b>{d["day"]}</b></div></div>')
    ft = (f'<div class="ft"><div class="bar"></div><span>PEEKABOO ENGLISH CENTER · Hotline 0888 545 159</span>'
          f'<span>{html.escape(spec["book"].title())}</span><span class="pn" style="background:{uc}">{num}</span></div>')
    return f'<section class="pg">{hd}<div class="bd">{body}</div>{ft}</section>'


RENDER = r"""
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const jobs = JSON.parse(require('fs').readFileSync(process.argv[2], 'utf8'));
  for (const [h, out] of jobs) {
    await p.goto('file://' + h); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200);
    await p.pdf({ path: out, format: 'A4', printBackground: true, margin: {top:0,bottom:0,left:0,right:0} });
  }
  await b.close();
})();
"""


def build_pdfs(spec, plan):
    tmp = '/tmp/wwkids_pdf'; os.makedirs(tmp, exist_ok=True)
    imgdir = 'file://' + os.path.join(KIDS, spec['slug'], 'img')
    jobs = []
    for d, items, *mq in plan:
        rnd = random.Random(spec['slug'] + d['day'])
        pages = pdf_pages_text(spec, d, items, mq[0], imgdir, rnd) if spec.get('mode') == 'text' else pdf_pages(spec, d, items, imgdir, rnd)
        for _, title, rule, theory, qs in gram_qs(d):
            pages += mcq_pages(qs, 'Grammar', title, theory)
        doc = f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>{css(spec)}</style></head><body>' + \
              ''.join(shell(spec, d, b, i + 1) for i, b in enumerate(pages)) + '</body></html>'
        h = os.path.join(tmp, f'{spec["slug"]}-day{d["day"]}.html'); open(h, 'w').write(doc)
        jobs.append([h, os.path.join(KIDS, spec['slug'], 'day' + d['day'], f'{spec["slug"]}-day{d["day"]}.pdf')])
    jf = os.path.join(tmp, 'jobs.json'); json.dump(jobs, open(jf, 'w'))
    rj = os.path.join(tmp, 'render.js'); open(rj, 'w').write(RENDER)
    subprocess.run(['node', rj, jf], check=True)
    for _, out in (jobs if shutil.which('gs') else []):  # nén nhẹ, giữ chất lượng hình
        t = out + '.gs.pdf'
        r = subprocess.run(['gs', '-q', '-o', t, '-sDEVICE=pdfwrite', '-dCompatibilityLevel=1.5', '-dPDFSETTINGS=/printer',
                            '-dColorImageResolution=200', out])
        if r.returncode == 0 and os.path.getsize(t) < os.path.getsize(out): os.replace(t, out)
        elif os.path.exists(t): os.remove(t)
    sys.path.insert(0, os.path.join(ROOT, 'tools'))
    from pdf_watermark import mark
    for _, out in jobs: mark(out)


def main():
    spec = json.load(open(sys.argv[1]))
    lv = os.path.join(KIDS, spec['slug']); os.makedirs(os.path.join(lv, 'audio'), exist_ok=True)
    if spec.get('mode') == 'text':
        return main_text(spec, lv)
    plan, aud, pres = [], {}, {}
    for d in spec['days']:
        items = load_day(spec, d)
        for it in items:
            if it['src']:
                save_img(spec, it)
        plan.append((d, items))
    allitems = [it for _, its in plan for it in its if it['src']]
    for i, (d, items) in enumerate(plan):
        for it in items:
            if not it['src']:
                low = (it['word'] + ' ' + it['sub']).lower(); best = None
                for x in allitems:
                    k = x['word'].lower()
                    if len(k) > 2 and re.search(r'\b' + re.escape(k) + r's?\b', low) and (not best or len(k) > len(best['word'])):
                        best = x
                if best:
                    it['src'], it['img'] = best['src'], best['img']
        plan[i] = (d, [it for it in items if it['src']])
        for it in plan[i][1]:
            aud['w-' + slug(it['word'])] = it['word']
    # Day chỉ có Speakable (không có Wordwall): "extra" = [{"word", "sub", "like"}] mượn hình của từ "like" ở Day khác
    for d, items in plan:
        for x in d.get('extra', []):
            src = next((it for it in allitems if it['word'].lower() == x.get('like', x['word']).lower()), None)
            if not src:
                print('!! thiếu hình cho', x); continue
            it = {'word': x['word'], 'sub': x.get('sub', ''), 'src': src['src'], 'img': src['img']}
            items.append(it); aud['w-' + slug(it['word'])] = it['word']
    for d, _ in plan:
        if d.get('pres'):
            pres[d['day']] = pres_lines(spec, d, allitems)
            for ln in pres[d['day']]: aud[ln['audio']] = ln['text']
    if '--audio' in sys.argv:
        todo = [{'id': k, 'text': v[0].upper() + v[1:] + ('' if v[-1] in '.?!' else '.'), 'rate': '-20%' if k.startswith('w-') else '-25%'}
                for k, v in aud.items() if not os.path.exists(os.path.join(lv, 'audio', k + '.mp3'))]
        if todo:
            p = '/tmp/wwkids_items.json'; json.dump(todo, open(p, 'w'))
            subprocess.run([sys.executable, os.path.join(ROOT, 'superkids/_src/tts.py'), os.path.join(lv, 'audio'), p], check=True)
    for d, items in plan:
        L = lessons(items, random.Random(spec['slug'] + d['day']), spec['slug'], 'day' + d['day'])
        if d['day'] in pres:
            L.append(nospeak.convert(spec['slug'], pres[d['day']], True, 'day' + d['day']))
        L += gram_lessons(d)
        write_day(spec, d, items, L)
    write_level(spec)
    if '--pdf' in sys.argv:
        build_pdfs(spec, plan)
    print('ok', spec['slug'], len(plan), 'days,', len(aud), 'words')


def main_text(spec, lv):
    plan, aud = [], {}
    for d in spec['days']:
        items, mcq = load_text(spec, d)
        for it in items:
            if it['src']: save_img(spec, it)
            if len(it['word'].split()) <= 6: aud['w-' + slug(it['word'])] = it['word']
        plan.append((d, items, mcq))
    if '--audio' in sys.argv:
        todo = [{'id': k, 'text': v[0].upper() + v[1:] + ('' if v[-1] in '.?!' else '.'), 'rate': '-10%'}
                for k, v in aud.items() if not os.path.exists(os.path.join(lv, 'audio', k + '.mp3'))]
        if todo:
            p = '/tmp/wwkids_items.json'; json.dump(todo, open(p, 'w'))
            subprocess.run([sys.executable, os.path.join(ROOT, 'superkids/_src/tts.py'), os.path.join(lv, 'audio'), p], check=True)
    for d, items, mcq in plan:
        L = lessons_text(items, mcq, random.Random(spec['slug'] + d['day']), spec['slug'], 'day' + d['day']) + gram_lessons(d)
        write_day(spec, d, items, L)
    write_level(spec)
    if '--pdf' in sys.argv:
        build_pdfs(spec, plan)
    print('ok', spec['slug'], len(plan), 'days,', len(aud), 'words,', sum(len(m) for _, _, m in plan), 'questions')


if __name__ == '__main__':
    main()
