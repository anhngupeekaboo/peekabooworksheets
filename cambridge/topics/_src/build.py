"""Khu TOPICS (cambridge/topics): mỗi mức k, 1…6 có các topic, mỗi topic có tối đa 50 số.
Thêm bài số N cho mọi topic: low<N>.py (mức k, 1, 2) và so-<N>.txt (mức 3 đến 6: "# <mức>/<slug> | <kiểu>", mỗi dòng "đề | đúng | sai | sai").
Số 1 ở low.py và 3.txt … 6.txt, cùng tên và hình của topic.
  kiểu q: đọc và chọn từ · l: nghe và chọn · m: nối gợi ý với từ · b: xếp từ thành câu
  t: câu này đúng hay sai (T hoặc F) · r: chọn câu trả lời phù hợp · a: nghe câu nói rồi chọn câu đáp
  o: chọn từ theo câu hỏi · h: nối đầu câu với cuối câu
  c: nghe đoạn ngắn rồi trả lời (lời nghe | câu hỏi | đúng | sai | sai)
  x: tìm từ khác nhóm (từ, từ, từ | từ khác)
  p: đọc đoạn văn rồi chọn, đoạn văn ở dòng "> …"
  g: ngữ pháp, có dòng lý thuyết "> cấu trúc | ví dụ | ghi nhớ", mỗi câu "đề | đúng | sai | sai | số dòng lý thuyết | giải thích"
Chạy: python3 build.py [bảng buổi học.json]        tạo trang, audio.json, hinh.json
      node img.js <thư mục Fluent Emoji> hinh.json ../img
      python3 superkids/_src/tts.py cambridge/topics/audio cambridge/topics/_src/audio.json
      python3 superkids/_src/ins_tts.py"""
import glob, importlib, json, os, random, re, sys
S = os.path.dirname(os.path.abspath(__file__)); T = os.path.dirname(S); sys.path.insert(0, S); sys.dont_write_bytecode = True
from low import LOW
for _f in sorted(glob.glob(S + '/low[0-9]*.py')):
    _m = importlib.import_module(os.path.basename(_f)[:-3])
    for _k, _d in _m.THEM.items():
        _c = {x[0]: x[3] for x in LOW[_k]}; assert set(_c) == set(_d), (_f, _k, set(_c) ^ set(_d))
        for _s, _b in _d.items(): _c[_s][_m.SO] = _b
SO = {}   # {'3/around-the-world': {2: (kiểu, dòng)}}
for _f in glob.glob(S + '/so-*.txt'):
    _n = int(re.search(r'so-(\d+)', _f)[1])
    for _s in open(_f, encoding='utf-8'):
        _p = [x.strip() for x in _s.strip().lstrip('# ').split('|')]
        if _s.startswith('# '): _q = (_p[1], []); assert _n not in SO.setdefault(_p[0], {}), _p; SO[_p[0]][_n] = _q
        elif _s.strip(): _q[1].append(_p)
MUC = [('k', 'Kids'), ('1', 'Level 1'), ('2', 'Level 2'), ('3', 'Level 3'), ('4', 'Level 4'), ('5', 'Level 5'), ('6', 'Level 6')]
TOI_DA = 50
AUD, IMG = {}, {}
def fnv(t):
    x = 0x811c9dc5
    for b in t.encode(): x = ((x ^ b) * 0x01000193) & 0xffffffff
    return '%08x' % x
def a(text, voice=None):
    i = 'w-' + re.sub(r'[^a-z0-9]+', '-', text.lower().replace("'", '')).strip('-')[:70]
    AUD[i] = {'id': i, 'text': text, 'rate': '-10%' if voice else '-20%', **({'voice': voice} if voice else {})}; return i
def im(s):
    if re.search(r'\.svg$', s): return s
    if re.fullmatch(r'f:[\w-]+', s): return s[2:] + '.webp'
    n = 'p-' + fnv(s) + '.webp'; IMG[n] = s; return n
def mix(R, dung, sai):
    o = [dung] + sai; R.shuffle(o); return o, o.index(dung)

def thap(b, R):
    t, q = b['type'], b['q']
    if t == 'quiz':
        out = []
        for x in q:
            o, k = mix(R, im(x[1]), [im(x[2]), im(x[3])]); out.append({'audio': a(x[0]), **({'text': x[0]} if len(x) > 4 else {}), 'options': [{'img': i} for i in o], 'answer': k})
        return {'type': 'quiz', 'questions': out}
    if t == 'quiztext':
        out = []
        for i, c, d, *s in q:
            o, k = mix(R, d, s); out.append({'audio': '', 'text': c, 'img': im(i), 'options': [{'text': z, 'audio': a(z)} for z in o], 'answer': k})
        return {'type': 'quiz', 'questions': out}
    if t == 'letters':
        out = []
        for x in q:
            o, k = mix(R, x[0], list(x[1:])); out.append({'audio': 'l-' + x[0], 'options': [{'text': z.upper() + ' ' + z} for z in o], 'answer': k})
        return {'type': 'quiz', 'questions': out}
    if t == 'yesno': return {'type': t, 'questions': [{'audio': a(x[0]), 'img': im(x[1]), 'yes': bool(x[2]), **({'text': x[0]} if len(x) > 3 else {})} for x in q]}
    if t == 'match': return {'type': t, 'per': b['per'], 'pairs': [{'audio': a(x[0]), **({'limg': im(x[1])} if x[1] else {}), 'img': im(x[2]), **({'text': x[3]} if len(x) > 3 else {})} for x in q]}
    if t == 'hear': return {'type': t, 'rounds': [[{'audio': a(x), 'img': im(i), 'text': x} for x, i in r] for r in q]}
    if t == 'sort': return {'type': t, 'bins': [{'img': im(i), 'audio': a(s), 'text': n} for n, i, s in b['bins']], 'items': [{'audio': a(x), 'img': im(i), 'bin': k, 'text': x} for x, i, k in q]}
    if t == 'colour':
        for x in q: [a(c) for c in x[4]]
        return {'type': t, 'questions': [{'audio': a(x), 'items': i, 'target': k, 'answer': c, 'pal': p, 'log': x} for x, i, k, c, p in q]}
    if t == 'find':
        for o in b['obj']: a(o[0])
        dau = 'Where is the %s?' if 'lop' in b['scene'] else 'Find the %s.'
        return {'type': t, 'scene': b['scene'], 'objects': [({'id': o[0], 'img': im(o[1]), 'x': o[2], 'y': o[3], 'w': o[4]} if isinstance(o[1], str) else {'id': o[0], 'img': o[0].replace(' ', '-') + '.webp', 'x': o[1], 'y': o[2], 'w': o[3]}) for o in b['obj']], 'questions': [{'audio': a(dau % x), 'target': x, 'log': x} for x in q]}
    if t == 'spell': return {'type': t, 'words': [{'word': w, 'img': im(i), 'spell': a(w)} for w, i in q]}
    if t == 'build': return {'type': t, 'lines': [{'text': w, 'img': im(i), 'audio': a(w)} for w, i in q]}
    if t == 'first': return {'type': t, 'questions': [{'img': im(i), 'word': w, 'audio': a(w), 'opts': list(o)} for w, i, o in q]}
    raise ValueError(t)

INS = {'c': ('Listen. Then answer the question.', 'Nghe đoạn ngắn, đọc câu hỏi, rồi chọn câu trả lời đúng. Con bấm loa để nghe lại.'), 'x': ('Which one is different?', 'Đọc bốn từ, rồi chọn từ không cùng nhóm với các từ còn lại.'), 'p': ('Read the text. Then answer the questions.', 'Đọc đoạn văn, rồi chọn câu trả lời đúng.'), 'g': ('Read the grammar table. Then choose.', 'Đọc bảng ngữ pháp, rồi bấm nút Start the exercise. Sai câu nào con được làm lại câu đó, có gợi ý.'), 'a': ('Listen and choose the best answer.', 'Nghe câu nói, rồi chọn câu đáp phù hợp nhất. Con bấm loa để nghe lại.'), 'o': ('Read the question and choose.', 'Đọc câu hỏi, rồi chọn đáp án đúng.'), 'h': ('Match the two parts of the sentence.', 'Nối phần đầu câu với phần cuối câu cho đúng.'), 't': ('Read. Right or wrong?', 'Đọc câu. Câu đúng thì chọn Right, câu sai thì chọn Wrong.'), 'r': ('Read and choose the best answer.', 'Đọc câu hỏi, rồi chọn câu trả lời phù hợp nhất.'), 'q': ('Read and choose the right word.', 'Đọc câu rồi chọn từ đúng.'), 'l': ('Listen and choose the right answer.', 'Nghe câu tả rồi chọn đáp án đúng. Con bấm loa để nghe lại.'), 'm': ('Read and match.', 'Đọc gợi ý bên trái, rồi nối với từ đúng bên phải.'), 'b': ('Listen and put the words in order.', 'Nghe câu, rồi chạm các từ theo đúng thứ tự.')}
VO = ('en-US-GuyNeural', 'en-GB-SoniaNeural')
def cao(kieu, dong, R):
    if kieu == 'g':
        th, out = [[z.strip() for z in d[0][1:].split('|')] if len(d) == 1 else [d[0][1:].strip(), *d[1:]] for d in dong if d[0].startswith('>')], []
        for c, d, s1, s2, h, e in [x for x in dong if not x[0].startswith('>')]:
            assert '___' in c and len({d, s1, s2}) == 3 and 1 <= int(h) <= len(th), c
            o, k = mix(R, d, [s1, s2]); x = th[int(h) - 1]; out.append({'text': c, 'options': [{'text': z} for z in o], 'answer': k, 'hint': x[0] + ' (' + x[1] + ')', 'explain': e})
        assert all(len(x) == 3 for x in th); return {'type': 'gram', 'theory': th, 'questions': out}
    if kieu == 'p':
        doan = [' | '.join(d)[1:].strip() for d in dong if d[0].startswith('>')]; assert doan
        return {**cao('o', [d for d in dong if not d[0].startswith('>')], R), 'passage': doan}
    if kieu == 'x':
        out = []
        for c, d in dong:
            tu = [w.strip() for w in c.split(', ')]
            L = tu + [d]; assert len(L) == 4 == len(set(L)), (c, d); R.shuffle(L)
            out.append({'audio': '', 'text': '', 'options': [{'text': w} for w in L], 'answer': L.index(d)})
        return {'type': 'quiz', 'questions': out}
    if kieu == 't': return {'type': 'quiz', 'questions': [{'audio': '', 'text': c, 'options': [{'text': 'Right'}, {'text': 'Wrong'}], 'answer': 'TF'.index(d)} for c, d in dong]}
    if kieu in 'qlrao':
        out = []
        for i, (c, d, *s) in enumerate(dong):
            assert len(s) == 2 and len({d, *s}) == 3, (c, d, s)
            assert kieu != 'q' or '___' in c, c
            o, k = mix(R, d, s); out.append({'audio': a(c, VO[i % 2]) if kieu in 'la' else '', **({'text': c} if kieu not in 'la' else {}), 'options': [{'text': z} for z in o], 'answer': k})
        return {'type': 'quiz', 'questions': out}
    if kieu == 'c':
        out = []
        for i, (nghe, c, d, *s) in enumerate(dong):
            assert len(s) == 2 and len({d, *s}) == 3, (c, d, s)
            o, k = mix(R, d, s); out.append({'audio': a(nghe, VO[i % 2]), 'text': c, 'options': [{'text': z} for z in o], 'answer': k})
        return {'type': 'quiz', 'questions': out}
    if kieu in 'mh': assert len({d for _, d in dong}) == len(dong); return {'type': 'match', 'per': 3 if len(dong) == 6 else 4, 'pairs': [{'text': c, 'rtext': d} for c, d in dong]}
    return {'type': 'build', 'lines': [{'text': c, 'audio': a(c, VO[i % 2])} for i, (c,) in enumerate(dong)]}

def doc(muc):
    """[(slug, tên, hình, {số: (ins, dữ liệu)})]"""
    out = []
    if muc in LOW:
        for slug, ten, icon, bai in LOW[muc]:
            out.append((slug, ten, '../img/' + im(icon), {n: (b['ins'], thap(b, random.Random(f'{slug}{n}'))) for n, b in bai.items()}))
        return out
    for s in open(f'{S}/{muc}.txt', encoding='utf-8'):
        s = s.strip()
        if not s: continue
        p = [x.strip() for x in s.lstrip('# ').split('|')]
        if s.startswith('## '): n, kieu = int(p[0]), p[1]; out[-1][3][n] = (kieu, [])
        elif s.startswith('# '): out.append((p[0], p[1], ('../../../superkids/assets/pics/%s.webp' % p[2]) if p[2].isascii() else '../img/' + im(p[2]), {}))
        else: out[-1][3][n][1].append(p)
    for x in out: x[3].update(SO.pop(f'{muc}/{x[0]}', {}))
    return [(sl, t, i, {n: (INS[k], cao(k, d, random.Random(f'{sl}{n}'))) for n, (k, d) in sorted(b.items())}) for sl, t, i, b in out]

HEAD = '''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%(title)s · Peekaboo</title>
<link rel="icon" href="%(r)ssuperkids/assets/logo-icon.png">
<link rel="stylesheet" href="%(r)ssuperkids/assets/sk.css">
<link rel="stylesheet" href="%(r)ssuperkids/assets/sk-topic.css">
</head>
<body>
'''
BAI = HEAD + '''<script>window.SK = %(sk)s;</script>
<script src="%(r)ssuperkids/assets/sk-topic.js"></script>
<script src="%(r)ssuperkids/assets/sk.js?v=5"></script>
<script src="%(r)slookup/lookup.js" defer></script>
</body>
</html>
'''
TOP = '<div class="top"><img class="lg" src="%(r)ssuperkids/assets/logo.png" alt="Peekaboo"><div class="t"><div class="cr">%(cr)s</div><h1>%(h1)s</h1></div>%(icon)s</div>\n'
THANH = '''<header class="tp-thanh"><a href="%(r)s"><img src="%(r)sassets/home/logo.png" alt="Peekaboo" width="440" height="99"></a><nav aria-label="Menu"><a href="%(r)s">Trang chủ</a><a href="%(r)s#cambridge">Cambridge</a><a class="on" href="%(r)scambridge/topics/">TOPICS</a><a href="%(r)sgoc-tu-hoc/">Góc tự học</a></nav></header>
'''
CUOI = '''<script src="%(r)sassign/mon-boo.js"></script>
<script src="%(r)scambridge/topics/topics.js"></script>
<script src="%(r)slookup/lookup.js" defer></script>
</body>
</html>
'''
def ghi(p, s):
    p = os.path.join(T, p); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf-8').write(s)
dem, bai_so, loi = {}, 0, []
# hình riêng của topic (vòng tròn bản đồ, góc trang ô số): img/bd-<slug>.webp, riêng Kids có tên ngắn; trang bài vẫn dùng hình cũ
BD_K = dict(zip('count-with-boo rainbow-time abc-fun move-your-body in-my-bag play-time people-i-love happy-or-sad animal-friends when-i-grow-up dress-up yummy-yummy round-and-square hello-its-me look-what-i-can-do sun-and-rain wake-up'.split(),
    'count rainbow abc move bag ball family happy animals growup dress yummy shapes hello swim sunrain wake'.split()))
def bd(sl, ic):
    n = f'bd-{BD_K.get(sl, sl)}.webp'; return '../img/' + n if os.path.exists(T + '/img/' + n) else ic
for muc, ten_muc in MUC:
    ds = doc(muc); dem[muc] = len(ds); r = '../../../'
    ghi(f'{muc}/index.html', HEAD.replace('<body>', '<body class="tp-nen">') % {'title': 'TOPICS · ' + ten_muc, 'r': r} + THANH % {'r': r} + '<div class="tp-khung"><nav class="tp-muc" aria-label="Level">' +
        ''.join(f'<a href="../{m}/"' + (' class="on" aria-current="page"' if m == muc else '') + f'>{t}</a>' for m, t in MUC) + f'</nav>\n<div class="tp-map" data-muc="{muc}">\n' +
        '\n'.join(f'<a class="tp-s" href="{sl}/" data-so="{",".join(map(str, b))}"><span><img src="{bd(sl, ic)}" alt=""></span><b>{t}</b></a>' for sl, t, ic, b in ds) + '\n</div></div>\n' + (CUOI % {'r': r}).replace('</body>', f'<script src="{r}tro-ly/gan.js?v=1" data-web="cambridge" defer></script>\n</body>'))   # Boo Biết Tuốt chỉ ở bản đồ, không ở trang làm bài
    for sl, ten, ic, bai in ds:
        r = '../../../../'
        o = ''.join(f'<a class="tp-o" href="bai-{n}/"><b>{n}</b><i></i></a>' if n in bai else f'<span class="tp-o"><b>{n}</b><i></i></span>' for n in range(1, TOI_DA + 1))
        ghi(f'{muc}/{sl}/index.html', (HEAD + TOP) % {'title': ten, 'r': r, 'h1': ten, 'icon': f'<img class="tp-ic" src="../{bd(sl, ic)}" alt="">', 'cr': f'<a href="{r}cambridge/topics/">TOPICS</a> › <a href="../">{ten_muc}</a>'} + f'<div class="main"><div class="tp-os">{o}</div></div>\n' + CUOI % {'r': r})
        for n, (ins, b) in bai.items():
            r = '../../../../../'; bai_so += 1
            sk = {'title': f'{ten} · {n}', 'root': r + 'superkids/', 'aud': r + 'cambridge/topics/audio/', 'img': r + 'cambridge/topics/img/', 'crumb': [[ten_muc, '../../'], [ten, '../']], 'ins': {'en': ins[0], 'vi': ins[1]}, 'emoji': '⭐', 'next': f'../bai-{n + 1}/' if n + 1 in bai else '../', 'topic': 1, **b}
            ghi(f'{muc}/{sl}/bai-{n}/index.html', BAI % {'title': f'{ten} · {n}', 'r': r, 'sk': json.dumps(sk, ensure_ascii=False)})
# cambridge/topics/: mở bản đồ của mức bé đang học (topics.js), khách thì mức xem lần trước hoặc Kids
r = '../../'
ghi('index.html', HEAD.replace('<body>', '<body class="tp-nen">') % {'title': 'TOPICS', 'r': r} + THANH % {'r': r} + '<div class="tp-khung" data-mo-muc><p class="tp-cho" hidden><img src="' + r + 'theme/boo/road.png" alt="" width="140" height="130"><span>Boo đang mở bản đồ…</span></p><noscript>' + ' '.join(f'<a href="{m}/">{t}</a>' for m, t in MUC) + '</noscript></div>\n<script src="' + r + 'cambridge/topics/topics.js"></script>\n</body>\n</html>\n')
json.dump(list(AUD.values()), open(f'{S}/audio.json', 'w'), ensure_ascii=False, indent=0)
json.dump(IMG, open(f'{S}/hinh.json', 'w'), ensure_ascii=False, indent=0)
if len(sys.argv) > 1:   # bảng buổi học → topic, giữ ngoài repo; trên web chỉ còn mã
    bang = {fnv(k): v for k, v in json.load(open(sys.argv[1])).items()}
    for v in bang.values(): assert os.path.exists(f'{T}/{v}/index.html'), v
    ghi('hoc.js', 'window.PKHOC=' + json.dumps(dict(sorted(bang.items())), separators=(',', ':')) + ';\n')
# kiểm tra: câu trùng, dạng bài liền nhau giống nhau, thiếu topic
assert not SO, SO.keys()
co = {}
def trung(c, o):
    c = c.strip().lower()
    if c in co: loi.append(f'trùng: {c} ({co[c]}, {o})')
    co[c] = o
for f in [f'{S}/{m}.txt' for m in '3456'] + glob.glob(S + '/so-*.txt'):
    for s in open(f, encoding='utf-8'):
        if s.strip() and s[0] not in '#>': trung(s.split('|')[0], os.path.basename(f))
for m in LOW:
    for sl, _, _, bai in LOW[m]:
        for n, b in bai.items():
            if b['type'] in ('quiz', 'yesno', 'match', 'build', 'quiztext'):
                for x in b['q']: trung(m + ' ' + (x[1] if b['type'] == 'quiztext' else x[0]), f'{sl} {n}')
            if n > 1 and b['type'] == bai[n - 1]['type'] and b['type'] != 'yesno': loi.append(f'cùng dạng: {m}/{sl} {n}')
print(dem, sum(dem.values()), 'topic,', bai_so, 'bài,', len(AUD), 'audio,', len(IMG), 'hình'); print('\n'.join(loi))
