"""Poster / slide thuyết trình đặt trên web: ảnh trong noidung/slides/<mã>/<n>.webp, xem bằng noidung/slides/?d=<mã>.
Dùng ảnh của web, không dùng link Canva / Drive: link đó đòi quyền xem nên cô và học sinh không mở được.
Ra: noidung/slides/data.json
  decks  {mã: {t: tên, k: poster|slide|video, n: số ảnh, v: [[nhãn, link video mẫu]]}}   (v: GRF, Flyers C, SuperKids B, KET, PET;
         các cấp trong kids/ lấy video từ noidung/map.json; k = video: chưa có ảnh slide, chỉ có video mẫu)
  levels {cấp độ: [[từ Day, tới Day, mã]]}   dirs {thư mục Day: mã}   (trang Day không nằm trong kids/)
Thêm hoặc thay ảnh:  python3 kids/_src/slides.py add <mã> <file pdf | ảnh> [ảnh 2 ...]
Sinh lại data.json:  python3 kids/_src/slides.py
Sau đó chạy lại lpweb.py, noidung.py, lpweb_extra.py để các nút có trên trang."""
import json, os, re, subprocess, sys, tempfile
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'noidung', 'slides')
W = {'poster': 2000, 'slide': 1600}

# mã: (tên, loại, cấp độ, từ Day, tới Day)
DECKS = {}


def unit(level, name, u, kind, a, b, topic=''):
    DECKS[f'{level[:-1]}{u.lower()}'] = (f'{name[:-1]}{u}' + (f' · {topic}' if topic else ''), kind, level, a, b)


for lv, name, topics in [
    ('smartkids-a', 'SmartKids A', ['Actions', 'School things', 'Toys']),
    ('smartkids-b', 'SmartKids B', ['Family', 'Feelings', 'Animals']),
    ('smartkids-c', 'SmartKids C', ['Jobs', 'Clothes', 'Food and drink']),
    ('superkids-a', 'SuperKids A', ['Shapes', 'All about me', 'Alphabet']),
    ('superkids-b', 'SuperKids B', ["Can / Can't", 'Weather', 'In the morning']),
    ('pre-starters-a', 'Pre Starters A', ['School things', 'Toys', 'My body']),
    ('pre-starters-b', 'Pre Starters B', ['Jobs', 'The park', 'My family']),
    ('starters-a', 'Starters A', ['Clothes', 'My house', 'My lunchbox']),
    ('starters-b', 'Starters B', ['My friends', 'The zoo', 'Food and drinks']),
    ('starters-c', 'Starters C', ['My bedroom', "Can / Can't", 'The beach']),
    ('grf-starters-a', 'GRF Starters A', ['At home', 'Family, food, clothes', 'Body, school']),
    ('grf-starters-b', 'GRF Starters B', ['At the park', 'In the street', 'At the beach']),
    ('grf-starters-c', 'GRF Starters C', ['Classroom, animals, beach', 'Classroom, transport, food', 'Garden, bedroom, park']),
]:
    for i, t in enumerate(topics): unit(lv, name, name[-1] + str(i + 1), 'slide' if lv.startswith('grf-') else 'poster', i * 8 + 1, i * 8 + 8, t)
unit('tinykids-a', 'TinyKids A', 'A3', 'poster', 17, 24, 'Alphabet')
for lv, name in [('movers-a', 'Movers A'), ('movers-b', 'Movers B'), ('movers-c', 'Movers C'), ('flyers-a', 'Flyers A'), ('flyers-b', 'Flyers B')]:
    for i in (0, 1): unit(lv, name, name[-1] + str(i + 1), 'slide', i * 15 + 1, i * 15 + 15)
unit('flyers-c', 'Flyers C', 'C1', 'slide', 1, 15)
unit('flyers-c', 'Flyers C', 'C2', 'slide', 16, 30)
for lv, name, n in [('grf-movers-a', 'GRF Movers A', 3), ('grf-movers-b', 'GRF Movers B', 3), ('grf-movers-c', 'GRF Movers C', 3),
                    ('grf-flyers-a', 'GRF Flyers A', 3), ('grf-flyers-b', 'GRF Flyers B', 3), ('grf-flyers-c', 'GRF Flyers C', 3)]:
    for i in range(n): unit(lv, name, name[-1] + str(i + 1), 'slide', i * 10 + 1, i * 10 + 10)

# Lộ trình cũ 24 buổi: B1 Day 1–8, B2 Day 9–16, B3 Day 17–24
for i in range(3): DECKS[f'grf-movers-b-24-b{i + 1}'] = (f'GRF Movers B{i + 1} · 24 lessons', 'slide', 'grf-movers-b-24', i * 8 + 1, i * 8 + 8)


# Lộ trình KET, PET 2026 (Prepare): Speaking Test buổi 15 và 30
for lv in ('ket', 'pet'):
    for x in 'abc':
        for i, (a, b) in enumerate([(1, 15), (16, 30)], 1): DECKS[f'{lv}-{x}-2026-{x}{i}'] = (f'{lv.upper()} {x.upper()}{i} · 2026', 'slide', f'{lv}-{x}-2026', a, b)


# FCE A1 = Day 1–14 (Unit 1–2): bìa, Part 1, Part 2 (2 trang), Part 3, Part 4, trang kết; video mẫu mp4 nằm cùng thư mục
DECKS['fce-a1'] = ('FCE A1 · Speaking', 'slide', 'fce-a', 1, 14)


# GRF KET 30 Day: cả khoá 3 đề Speaking, mỗi phần 10 Day một đề (bìa, Part 1, Part 2, Questions, trang kết).
# {tên cấp trong file video: {phần: (bộ trong file video, đề số)}}; lpweb_extra.videos() chỉ giữ video của các đề này
KET_PICK = {'GRF KET A': {'A1': ('A1', 1), 'A2': ('A2', 1), 'A3': ('A3', 1)}}
KET_DECKS = set()
for lv, P in KET_PICK.items():
    for i, u in enumerate(P, 1):
        k = lv.lower().replace(' ', '-')[:-1] + u.lower(); KET_DECKS.add(k)
        DECKS[k] = (f'{lv[:-1]}{u} · Speaking', 'slide', lv.lower().replace(' ', '-'), 10 * i - 9, 10 * i)


# Cấp chưa có ảnh slide, chỉ có video mẫu: mã: (tên, cấp độ, từ Day, tới Day, tiền tố thư mục Day hoặc '')
VIDEOS = {}
KET30 = 'abc'   # khoá GRF KET đã xếp lại 30 Day: mỗi phần 10 Day nối tiếp, thư mục Day chung một tiền tố
for x in 'abc':
    for lv in ('ket', 'pet'):
        for i, (a, b) in enumerate([(1, 14), (15, 30)], 1): VIDEOS[f'{lv}-{x}{i}'] = (f'{lv.upper()} {x.upper()}{i}', f'{lv}-{x}', a, b, '')
    for i in (1, 2, 3):
        if f'grf-ket-{x}{i}' not in DECKS: VIDEOS[f'grf-ket-{x}{i}'] = (f'GRF KET {x.upper()}{i}', f'grf-ket-{x}') + ((10 * i - 9, 10 * i, '') if x in KET30 else (1, 30, f'grf-ket-{x}{i}'))


def count(key):
    d = os.path.join(OUT, key)
    return len([f for f in os.listdir(d) if f.endswith('.webp')]) if os.path.isdir(d) else 0


def deck(level, day):
    """mã bộ ảnh của một Day, '' nếu chưa có"""
    return next((k for k, (_, _, lv, a, b) in DECKS.items() if lv == level and a <= day <= b and count(k)), '')


def label(key): return '🖼 Poster' if DECKS[key][1] == 'poster' else '🎞 Slide'


def link(key, root='../', cls='vd', page=0):
    """nút mở poster / slide, dùng trong trang lesson plan và trang nội dung bài học"""
    return f'<a class="{cls} sld" href="{root}noidung/slides/?d={key}{"#" + str(page) if page else ""}" target=_blank rel=noopener>{label(key)}</a>'


def add(key, files):
    from PIL import Image
    kind = DECKS[key][1]; d = os.path.join(OUT, key); os.makedirs(d, exist_ok=True)
    for f in os.listdir(d): os.remove(os.path.join(d, f))
    with tempfile.TemporaryDirectory() as tmp:
        if files[0].lower().endswith('.pdf'):
            subprocess.run(['pdftoppm', '-scale-to-x', str(W[kind]), '-scale-to-y', '-1', '-png', files[0], tmp + '/p'], check=True)
            files = sorted(os.path.join(tmp, f) for f in os.listdir(tmp))
        for i, f in enumerate(files, 1):
            im = Image.open(f).convert('RGB')
            if im.width > W[kind]: im = im.resize((W[kind], round(im.height * W[kind] / im.width)), Image.LANCZOS)
            im.save(os.path.join(d, f'{i}.webp'), quality=82, method=5)


def build(videos=None):
    """videos: danh sách từ lpweb_extra.videos(); None = giữ link video đang có trong data.json"""
    import lpweb_extra as X
    p = os.path.join(OUT, 'data.json')
    old = json.load(open(p, encoding='utf-8'))['decks'] if os.path.exists(p) else {}
    decks, levels, dirs = {}, {}, {}
    names = {slug: lv for slug, _, _, lv, _ in X.LEVELS}
    names['superkids-b'] = 'SUPERKIDS B'

    def vids(k, lv):
        if k.startswith('grf-movers-b-24-'): return [[x['title'], x['url']] for x in X.speaking24() if x['unit'].lower() == k[-2:]]
        if lv == 'fce-a': return [[x['title'], x['url']] for x in X.speakingfce() if x['unit'].lower() == k[-2:]]
        if '-2026-' in k: return [[x['title'], x['url']] for x in X.speaking26(lv) if x['unit'].lower() == k[-2:]]
        v = [[x['title'], x['url']] for x in videos if x['lv'] == names[lv] and x['unit'].split('.')[0] == k.split('-')[-1].upper()] if videos is not None else []
        return sorted(v, key=lambda x: x[0] if re.match('Part|Test', x[0]) else '') or old.get(k, {}).get('v')
    for k, (t, kind, lv, a, b) in DECKS.items():
        if not count(k): continue
        decks[k] = {'t': t, 'k': kind, 'n': count(k)}
        if lv in names:
            v = vids(k, lv)
            if v: decks[k]['v'] = v
        levels.setdefault(lv, []).append([a, b, k])
    for slug, _, pre, _, _ in X.LEVELS:
        if slug not in levels: continue
        for d in X.days_of(pre) + X.extra_days(slug):
            k = deck(slug, d['n'])
            if d['dir'] and k: dirs[d['dir']] = k
    pre = {slug: p for slug, _, p, _, _ in X.LEVELS}
    for k, (t, lv, a, b, pf) in VIDEOS.items():
        v = vids(k, lv)
        if not v: continue
        decks[k] = {'t': t, 'k': 'video', 'n': 0, 'v': v}
        for d in X.days_of(pre[lv]) + X.extra_days(lv):
            if d['dir'] and a <= d['n'] <= b and pf in ('', d['p']): dirs.setdefault(d['dir'], k)   # Day đã có bộ slide ảnh thì giữ bộ đó
    for d in sorted(os.listdir(os.path.join(ROOT, 'superkids'))):  # bài SuperKids B nằm ở superkids/<chủ đề>/
        m = re.match(r'b(\d)-', d)
        if m and count('superkids-b' + m[1]): dirs['superkids/' + d] = 'superkids-b' + m[1]
    json.dump({'decks': decks, 'levels': levels, 'dirs': dirs}, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(len(decks), 'bộ,', sum(x['n'] for x in decks.values()), 'ảnh,', len(dirs), 'thư mục Day')


if __name__ == '__main__':
    if sys.argv[1:2] == ['add']: add(sys.argv[2], sys.argv[3:])
    build()
