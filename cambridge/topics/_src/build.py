"""Khu TOPICS (cambridge/topics): mỗi mức k, 1…6 có các topic, mỗi topic có tối đa 50 số.
Thêm bài: mức k, 1, 2 trong low.py; mức 3 đến 6 trong 3.txt … 6.txt ("## <số> | <kiểu>", mỗi dòng "đề | đúng | sai | sai").
  kiểu q: đọc và chọn từ · l: nghe và chọn · m: nối gợi ý với từ · b: xếp từ thành câu
Chạy: python3 build.py [bảng buổi học.json]        tạo trang, audio.json, hinh.json
      node img.js <thư mục Fluent Emoji> hinh.json ../img
      python3 superkids/_src/tts.py cambridge/topics/audio cambridge/topics/_src/audio.json
      python3 superkids/_src/ins_tts.py"""
import json, os, random, re, sys
S = os.path.dirname(os.path.abspath(__file__)); T = os.path.dirname(S); sys.path.insert(0, S); sys.dont_write_bytecode = True
from low import LOW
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

INS = {'q': ('Read and choose the right word.', 'Đọc câu rồi chọn từ đúng.'), 'l': ('Listen and choose the right answer.', 'Nghe câu tả rồi chọn đáp án đúng. Con bấm loa để nghe lại.'), 'm': ('Read and match.', 'Đọc gợi ý bên trái, rồi nối với từ đúng bên phải.'), 'b': ('Listen and put the words in order.', 'Nghe câu, rồi chạm các từ theo đúng thứ tự.')}
VO = ('en-US-GuyNeural', 'en-GB-SoniaNeural')
def cao(kieu, dong, R):
    if kieu in 'ql':
        out = []
        for i, (c, d, *s) in enumerate(dong):
            assert len(s) == 2 and len({d, *s}) == 3, c
            assert kieu == 'l' or '___' in c, c
            o, k = mix(R, d, s); out.append({'audio': a(c, VO[i % 2]) if kieu == 'l' else '', **({'text': c} if kieu == 'q' else {}), 'options': [{'text': z} for z in o], 'answer': k})
        return {'type': 'quiz', 'questions': out}
    if kieu == 'm': assert len({d for _, d in dong}) == len(dong); return {'type': 'match', 'per': 4, 'pairs': [{'text': c, 'rtext': d} for c, d in dong]}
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
    return [(sl, t, i, {n: (INS[k], cao(k, d, random.Random(f'{sl}{n}'))) for n, (k, d) in b.items()}) for sl, t, i, b in out]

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
<script src="%(r)ssuperkids/assets/sk.js?v=4"></script>
<script src="%(r)slookup/lookup.js" defer></script>
</body>
</html>
'''
TOP = '<div class="top"><img class="lg" src="%(r)ssuperkids/assets/logo.png" alt="Peekaboo"><div class="t"><div class="cr">%(cr)s</div><h1>%(h1)s</h1></div>%(icon)s</div>\n'
CUOI = '''<script src="%(r)sassign/mon-boo.js"></script>
<script src="%(r)scambridge/topics/topics.js"></script>
<script src="%(r)slookup/lookup.js" defer></script>
</body>
</html>
'''
def ghi(p, s):
    p = os.path.join(T, p); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf-8').write(s)
dem, bai_so, loi = {}, 0, []
for muc, ten_muc in MUC:
    ds = doc(muc); dem[muc] = len(ds); r = '../../../'
    ghi(f'{muc}/index.html', (HEAD + TOP) % {'title': ten_muc, 'r': r, 'h1': ten_muc, 'icon': '', 'cr': f'<a href="{r}#topics">TOPICS</a>'} + f'<div class="main"><div class="tp-grid" data-muc="{muc}">\n' +
        '\n'.join(f'<a class="tp-c" href="{sl}/"><img src="{ic}" alt="" loading="lazy">{t}</a>' for sl, t, ic, _ in ds) + '\n</div></div>\n' + CUOI % {'r': r})
    for sl, ten, ic, bai in ds:
        r = '../../../../'
        o = ''.join(f'<a class="tp-o" href="bai-{n}/"><b>{n}</b><i></i></a>' if n in bai else f'<span class="tp-o"><b>{n}</b><i></i></span>' for n in range(1, TOI_DA + 1))
        ghi(f'{muc}/{sl}/index.html', (HEAD + TOP) % {'title': ten, 'r': r, 'h1': ten, 'icon': f'<img class="tp-ic" src="../{ic}" alt="">', 'cr': f'<a href="{r}#topics">TOPICS</a> › <a href="../">{ten_muc}</a>'} + f'<div class="main"><div class="tp-os">{o}</div></div>\n' + CUOI % {'r': r})
        for n, (ins, b) in bai.items():
            r = '../../../../../'; bai_so += 1
            sk = {'title': f'{ten} · {n}', 'root': r + 'superkids/', 'aud': r + 'cambridge/topics/audio/', 'img': r + 'cambridge/topics/img/', 'crumb': [[ten_muc, '../../'], [ten, '../']], 'ins': {'en': ins[0], 'vi': ins[1]}, 'emoji': '⭐', 'next': f'../bai-{n + 1}/' if n + 1 in bai else '../', 'topic': 1, **b}
            ghi(f'{muc}/{sl}/bai-{n}/index.html', BAI % {'title': f'{ten} · {n}', 'r': r, 'sk': json.dumps(sk, ensure_ascii=False)})
json.dump(list(AUD.values()), open(f'{S}/audio.json', 'w'), ensure_ascii=False, indent=0)
json.dump(IMG, open(f'{S}/hinh.json', 'w'), ensure_ascii=False, indent=0)
if len(sys.argv) > 1:   # bảng buổi học → topic, giữ ngoài repo; trên web chỉ còn mã
    bang = {fnv(k): v for k, v in json.load(open(sys.argv[1])).items()}
    for v in bang.values(): assert os.path.exists(f'{T}/{v}/index.html'), v
    ghi('hoc.js', 'window.PKHOC=' + json.dumps(dict(sorted(bang.items())), separators=(',', ':')) + ';\n')
# câu trùng giữa các bài
co = {}
for m in '3456':
    for s in open(f'{S}/{m}.txt', encoding='utf-8'):
        c = s.split('|')[0].strip().lower()
        if c and not c.startswith('#'):
            if c in co: loi.append(f'trùng: {c} ({co[c]}, {m})')
            co[c] = m
print(dem, sum(dem.values()), 'topic,', bai_so, 'bài,', len(AUD), 'audio,', len(IMG), 'hình'); print('\n'.join(loi))
