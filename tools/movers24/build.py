"""GRF Movers B lộ trình cũ 24 buổi: mỗi Day một thư mục grf-movers-b-24-day<N>/ (Day 1–22) để giáo viên giao bài.
Bài ngữ pháp: data/grf-movers-b.txt (cú pháp ở tools/prepare2026/README.md). Flashcards: data/vocab.txt.
Bài luyện Part: chép từ trang movers-b đã có (plan.py), ảnh và audio vẫn dùng của trang gốc.
Dùng: python3 tools/movers24/build.py
Sau đó: python3 tools/flash/apply.py grf-movers-b-24-day{1,2,3,9,10,11,12,17,18,19,20}   (thẻ 2 mặt, audio)
        python3 tools/movers24/build.py --plan   (ghi 24 buổi vào kids/_src/plans.json), rồi python3 kids/_src/lpweb_extra.py"""
import html, json, os, re, shutil, sys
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


def hub(day, topic, voc, rows):
    s = P.hub(LV, str(day), topic, rows)
    s = s.replace('<span class="y26">2026</span>', '<span class="y26">24 lessons</span>').replace('<p>Lộ trình 2026 · giáo trình Prepare</p>', f'<p>{e("Từ vựng: " + ", ".join(voc)) if voc else "Ngữ pháp và luyện đề Movers"}</p>')
    s = re.sub(r'theme/boo/(ket|read)\.png" alt=""></div>\n</div></header>', 'theme/boo/movers.png" alt=""></div>\n</div></header>', s)
    assert '2026' not in s.replace('prepare-2026', ''), day
    return s


def main():
    V, SEC = vocab(), P.parse(LV); total = 0
    assert set(SEC) == {(str(d), k) for d in DAYS for k in (1, 2, 3)}, set(SEC) ^ {(str(d), k) for d in DAYS for k in (1, 2, 3)}
    for day, (topic, gr, voc, parts) in DAYS.items():
        assert (day in V) == bool(voc), day
        out = os.path.join(ROOT, f'{SLUG}-day{day}')
        if os.path.isdir(out): shutil.rmtree(out)   # thư mục do chính script này sinh
        N = (day in V) + 3 + len(parts); rows, n = [], 0
        def save(h):
            os.makedirs(os.path.join(out, f'bai-{n}')); open(os.path.join(out, f'bai-{n}', 'index.html'), 'w', encoding='utf-8').write(h)
        if day in V:
            n += 1; t, cards = V[day]; title = 'Flashcards – ' + t
            save(P.ww_page(LV, str(day), n, N, title, 'flash', cards, len(cards))); rows.append((title, f'{len(cards)} thẻ', 'flash'))
        for k in (1, 2, 3):
            n += 1; sec = SEC[(str(day), k)]; x = P.compile_(LV, str(day), k, sec, SEC, out)
            h, tag, boo = P.pr_page(LV, str(day), n, N, sec['title'], *x); save(h); rows.append((sec['title'], f'{tag} · {x[1]} câu', boo))
        same = [part_page(x, day, 1, 1)[1] for x in parts]
        for src in parts:
            n += 1; h, t, test = part_page(src, day, n, N); save(h)
            if same.count(t) > 1: t += f' ({test})'   # hai bài cùng Part: thêm số đề để phân biệt
            rows.append((t, f'Luyện đề · {test}', 'listen' if 'Listening' in t else 'read'))
        open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(hub(day, topic, voc, rows)); total += n
    print(len(DAYS), 'Day ·', total, 'bài')


def plans():
    """24 buổi cho kids/_src/lpplan.py"""
    fp = os.path.join(ROOT, 'kids', '_src', 'plans.json'); J = json.load(open(fp, encoding='utf-8'))
    TEST = {8: 'TEST 1', 16: 'TEST 2', 24: 'TEST 3'}; L = []
    for d in range(1, 25):
        x = {'day': d, 'part': 'B1' if d < 9 else 'B2' if d < 17 else 'B3'}
        if d in DAYS: x['lesson'] = [DAYS[d][0]]; x['gr'] = DAYS[d][1]; x['voc'] = DAYS[d][2]
        if d == 23: x['lesson'] = ['Review', 'Speaking practice for Test 3']
        if d in TEST: x['lesson'] = [TEST[d]] + x.get('lesson', [])
        L.append({k: v for k, v in x.items() if v})
    J[SLUG] = L
    return fp, J


if __name__ == '__main__':
    if '--plan' in sys.argv:
        fp, J = plans(); open(fp, 'w', encoding='utf-8').write(json.dumps(J, ensure_ascii=False, indent=0) + '\n')
    else: main()
