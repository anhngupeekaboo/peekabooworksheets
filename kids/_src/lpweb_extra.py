"""Trang lesson plan cho các cấp chưa có lesson plan web (GRF, KET, PET, Flyers C):
bài tập theo Day (lấy từ trang Day đã có trên web) + video mẫu Speaking và script (file video-scripts-*.json).
KET, GRF KET, PET: bảng đủ 30 buổi theo plans.json (plans_import.py đã bỏ link, mật khẩu của file gốc).
Chạy: python3 lpweb_extra.py <thư mục chứa video-scripts-*.json>
Chỉ cập nhật danh sách bài để giao (office/days.json), không dựng lại trang: python3 lpweb_extra.py --days"""
import glob, html, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import books, lpplan, mock, slides
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
E = html.escape
LP = os.path.join(lpplan.SRC, 'pages')  # trang gốc ngoài kho công khai; tools/lp_lock.py mã hoá vào lesson-plan/
LEVELS = [  # slug, tên, tiền tố thư mục Day, tên cấp trong file video, nhóm
    ('grf-starters-a', 'GRF Starters A', ['grf-starters-a'], 'GRF STARTERS A', 'GRF'),
    ('grf-starters-b', 'GRF Starters B', ['grf-starters-b'], 'GRF STARTERS B', 'GRF'),
    ('grf-starters-c', 'GRF Starters C', ['grf-starters-c'], 'GRF STARTERS C', 'GRF'),
    ('grf-movers-a', 'GRF Movers A', ['grf-movers-a'], 'GRF MOVERS A', 'GRF'),
    ('grf-movers-b', 'GRF Movers B', ['grf-movers-b'], 'GRF MOVERS B', 'GRF'),
    ('grf-movers-c', 'GRF Movers C', ['grf-movers-c'], 'GRF MOVERS C', 'GRF'),
    ('flyers-c', 'Flyers C', [], 'FLYERS C', 'GRF'),
    ('grf-flyers-a', 'GRF Flyers A', ['grf-flyers-a'], 'GRF FLYERS A', 'GRF'),
    ('grf-flyers-b', 'GRF Flyers B', ['grf-flyers-b'], 'GRF FLYERS B', 'GRF'),
    ('grf-flyers-c', 'GRF Flyers C', ['grf-flyers-c'], 'GRF FLYERS C', 'GRF'),
    ('ket-a', 'KET A', ['ket-a'], 'KET A', 'KET'),
    ('ket-b', 'KET B', ['ket-b'], 'KET B', 'KET'),
    ('ket-c', 'KET C', ['ket-c'], 'KET C', 'KET'),
    ('grf-ket-a', 'GRF KET A', ['grf-ket-a'], 'GRF KET A', 'KET'),   # 30 Day: A1 Day 1–10, A2 Day 11–20, A3 Day 21–30
    ('grf-ket-b', 'GRF KET B', ['grf-ket-b'], 'GRF KET B', 'KET'),   # 30 Day: B1 Day 1–10, B2 Day 11–20, B3 Day 21–30 (tools/grfketb30/move.py)
    ('grf-ket-c', 'GRF KET C', ['grf-ket-c'], 'GRF KET C', 'KET'),   # 30 Day: C1 Day 1–10, C2 Day 11–20, C3 Day 21–30 (tools/grfketc30/move.py)
    ('pet-a', 'PET A', ['pet-compact-a'], 'PET A', 'PET'),
    ('pet-b', 'PET B', ['pet-compact-b'], 'PET B', 'PET'),
    ('pet-c', 'PET C', ['pet-compact-c'], 'PET C', 'PET'),
    ('fce-a', 'FCE A', ['fce-a'], 'FCE A', 'FCE'),   # Compact First for Schools 3rd; dạy cuốn chiếu (lpplan.spiral)
] + [(f'{x}-{l}-2026', f'{x.upper()} {l.upper()}', [f'{x}-{l}-2026'], '-', x.upper()) for x in ('ket', 'pet') for l in 'abc'] + [('grf-movers-b-24', 'GRF Movers B', ['grf-movers-b-24'], '-', 'GRF')]
# Lộ trình 2026 = lộ trình KET, PET cũ (giáo trình Prepare, 30 buổi), có nhãn xám "2026". Trang Day sinh từ tools/prepare2026.
def grp_of(slug): return next(x[4] for x in LEVELS if x[0] == slug)
def is26(slug): return slug.endswith('-2026')
# Lộ trình cũ 24 buổi (GRF Movers B), nhãn xám "24 lessons". Trang Day sinh từ tools/movers24, kịch bản nói ở speaking_24.json.
def is24(slug): return slug.endswith('-24')
def old_road(slug): return is26(slug) or is24(slug)
def tag(slug): return Y26 if is26(slug) else Y26.replace('2026', '24 lessons') if is24(slug) else ''
Y26 = '<span class="y26">2026</span>'
Y26CSS = '.y26{background:#8b8f9c;color:#fff!important;border-radius:99px;padding:3px 12px;font:800 14px/1.4 Nunito,system-ui,sans-serif!important;vertical-align:middle}.c:has(>.y26){position:relative}.c>.y26{position:absolute;top:8px;right:8px;font-size:12px!important;padding:2px 8px}'
LEVELS_PRE = [(x[0], x[2]) for x in LEVELS]
# Trang Day đã có trên web nhưng thư mục không theo tiền tố của cấp (soạn trước khi có trang lesson plan).
# Mỗi dòng: Day trong khoá, thư mục (None = buổi không có bài online), tên hiển thị (None = lấy h1 của trang).
# GRF Movers B3 đánh số 11-20 trong lesson plan, là Day 21-30 của khoá 30 buổi; không đổi tên thư mục vì link đã gửi.
EXTRA = {
    'grf-starters-c': [(str(n), f'starters-c-day{n}', None) for n in range(15, 25)],
    'grf-movers-a': [('21', 'movers-unit7', None), ('22', 'movers-day22', None),
                     ('23', 'movers-day23', None), ('24', 'movers-day24', None), ('25', 'movers-day25', None), ('26', 'movers-day26', None),
                     ('27', 'movers-day27', None), ('28', 'movers-day28', None), ('29', 'movers-day29', None)],
    'grf-movers-b': [(str(n), f'movers-b-day{n:02d}', None) for n in (1, 2, 3, 4, 5, 6, 7, 8)]
        + [('9', 'movers-b-day09-listening', None), ('9', 'movers-b-day09-reading', None)]
        + [(str(n), f'movers-b-day{n}', None) for n in range(11, 18)]
        + [('19', 'movers-b-day19-listening', None), ('19', 'movers-b-day19-reading', None)]
        + [(str(n + 10), f'movers-b3-day{n}', None) for n in range(11, 19)]
        + [('29', 'movers-b3-day19-listening', None), ('29', 'movers-b3-day19-reading', None)],
    'grf-movers-c': [(str(n), f'movers-c-day{n:02d}', None) for n in range(1, 30)],
    'ket-a': [('17-18', 'ket-unit3', None)],
    'ket-c-2026': [('21', 'ket-c-test6', None), ('22', 'ket-c-test6-part2', None), ('23', 'ket-c-test6-part3', None), ('24', 'ket-c-test6-part4', None),
                   ('25', 'ket-c-test6-part5', None), ('26', 'ket-c-test7-reading', None), ('27', 'ket-c-test7-listening', None),
                   ('28', 'ket-c-test8-reading', None), ('29', 'ket-c-test8-listening', None)],
    'pet-c-2026': [(str(n), f'pet-c-day{n}', None) for n in range(15, 29)] + [('30', 'pet-c-day30', None)],
    'flyers-c': [('1-2', 'flyers-c-day1-2', 'Unit 17'), ('3', 'flyers-c-day3', 'Practice · Unit 17'), ('4-5', 'flyers-c-day4-5', 'Unit 18'),
                 ('6', 'flyers-c-day6', None), ('7-8', 'flyers-c-unit19', None), ('9', 'flyers-c-day9', None), ('10-11', 'flyers-c-unit20', None),
                 ('12', 'flyers-c-day12', None), ('13-14', 'flyers-c-review5', None)]
        + [(str(n), f'flyers-c-day{n}', None) for n in range(15, 31)],
}
# Bài ôn sau khi thi: gửi trước là lộ đề
AFTER = {'grf-movers-a-day18', 'grf-movers-a-day19', 'movers-day28', 'movers-day29', 'movers-b-day09-listening', 'movers-b-day09-reading',
         'movers-b-day19-listening', 'movers-b-day19-reading', 'movers-b3-day19-listening', 'movers-b3-day19-reading',
         'movers-c-day08', 'movers-c-day09', 'movers-c-day18', 'movers-c-day19', 'movers-c-day28', 'movers-c-day29'} \
    | {f'movers-c-day{n}' for n in range(21, 27)} | {f'starters-c-day{n}' for n in range(15, 25)} | {f'flyers-c-day{n}' for n in range(24, 30)} \
    | {f'grf-ket-a-day{n}-{n + 1}' for n in (7, 9, 17, 19, 27, 29)}   # GRF KET A: bài ôn lại đúng đề Mock Test vừa thi
# trang Day của lộ trình cũ (Prepare) nằm cùng tiền tố với lộ trình Compact: không đưa vào lesson plan Compact
SKIP = {f'ket-c-day{n}' for n in range(22, 28)} | {'fce-a-day1-2'}   # FCE A Unit 1: worksheets theo từng Day thay cụm Day 1–2; trang cũ vẫn mở được
BG = {'GRF': '#E6F4EA', 'KET': '#FDE7EF', 'PET': '#E3F2FB', 'FCE': '#FFF1D6'}
GROUPS = [('GRF', 'GRF · Flyers C'), ('KET', 'KET'), ('PET', 'PET'), ('FCE', 'FCE')]


def strip(s): return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()


def read_day(d):
    s = open(os.path.join(ROOT, d, 'index.html'), encoding='utf-8').read()
    h1 = strip((re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S) or [None, d])[1])
    ex = []
    for a, t in re.findall(r'<a[^>]+href="(bai-\d+[\w-]*/)"[^>]*>(.*?)</a>', s, re.S):
        t = strip(t)
        if t and (a, t) not in ex: ex.append((a, t))
    return h1, ex


def links26(d, pat):
    """[(link, tên gọn)] trên trang d: bỏ dòng mô tả, biểu tượng và số thứ tự trong thẻ link"""
    s = open(os.path.join(ROOT, d, 'index.html'), encoding='utf-8').read(); out = []
    for a, t in re.findall(rf'<a(?! class="ws-btn")[^>]+href="({pat}/)"[^>]*>(.*?)</a>', s, re.S):
        m = re.search(r'<span>(.*?)</span>\s*<small>', t, re.S)
        t = strip(m[1] if m else t.split('<span')[0])
        t = re.sub(r'^\W*((Bài|Exercise)\s*\d+)?\s*[·:–.-]*\s*', '', t)
        if t and a not in [x[0] for x in out]: out.append((a, t))
    return out


def names26(d):
    """(bài hiện ở lesson plan, bài để giao, thư mục để giao). PET C Day 16–28: t1, t2 dạy trên lớp, t3 là bài về nhà nên chỉ giao t3."""
    num = lambda L: [(a, f'Exercise {i} – {t}') for i, (a, t) in enumerate(L, 1)]
    ex = num(links26(d, r'bai-\d+[\w-]*'))
    if ex: return ex, ex, d + '/'
    top = links26(d, r't\d'); hw = num(links26(d + '/t3', r'bai-\d+')) if os.path.exists(os.path.join(ROOT, d, 't3')) else []
    return [x for x in top if x[0] != 't3/'] + [('t3/' + a, t) for a, t in hw], hw, d + '/t3/'


def names_hw(d):
    """tên bài để giao trên trang Day d (thư mục bai-1/, bai-0-flashcards/…): bỏ mô tả, biểu tượng và chữ "Bài n ·"; các bài trùng tên thì thêm số thứ tự"""
    s = open(os.path.join(ROOT, d, 'index.html'), encoding='utf-8').read(); out = []
    for a, t in re.findall(r'<a(?! class="ws-btn")[^>]+href="(bai-\d+[\w-]*/)"[^>]*>(.*?)</a>', s, re.S):
        if a in [x[0] for x in out]: continue
        if 'class="ws-row"' in s: t = re.search(r'<span>(.*?)(?:<small|</span>)', t, re.S)[1]
        elif re.search(r'<span><b>', t): t = re.search(r'<span><b>(.*?)</b>', t, re.S)[1]
        elif '<span class="e">' in t: t = re.search(r'</span>\s*<span>(.*?)(?:<span|</span>)', t, re.S)[1]
        else: t = next((y for x, y in links26(d, re.escape(a[:-1])) if x == a), '')
        t = re.sub(r'^\W*(Bài|Exercise)\s*\d+\s*[·:–.-]*\s*', '', strip(t))
        if not t: raise SystemExit(f'{d}/{a}: không đọc được tên bài')
        out.append((a, t))
    ts = [t for _, t in out]
    return [f'Exercise {re.search(r"[0-9]+", a)[0]} – {t}' + (f' {ts[:i].count(t)}' if ts.count(t) > 1 else '') for i, (a, t) in enumerate(out, 1)]  # số bài giống trên trang Day


def homework(D):
    """Danh sách Day cho nút Assign homework. u = phần của khoá (A1, B2…); a = 1: bài ôn sau khi thi"""
    out = []
    for d in D:
        if not d['dir']: continue
        m = re.search(r'\bDay ([\d]+(?:\s*[–-]\s*\d+)?)', d['h1']) or re.search(r'-day(\d+(?:-\d+)?)', d['dir'])
        n = re.sub(r'\s*[–-]\s*', '-', m[1])
        t = re.sub(r'^(GRF )?(KET|PET) [ABC]\d? · ', '', d['h1']); t = re.sub(r'(^| · )Day [\d–-]+( · |$)', r'\1', t).strip(' ·')
        x = {'d': n, 't': (d['unit'] + ' · ' if d['unit'] else '') + 'Day ' + n.replace('-', '–') + (' (set 2)' if d['dir'].endswith('-b') else '') + (' · ' + t if t else ''),
             'ex': names_hw(d['dir']), 'p': d['dir'] + '/'}
        if d['unit']: x['u'] = d['unit']
        if d['dir'] in AFTER: x['a'] = 1
        out.append(x)
    return out


def extra_days(slug):
    out = []
    for day, d, title in EXTRA.get(slug, []):
        h1, ex = read_day(d) if d else ('', [])
        if d and not ex and not is26(slug): raise SystemExit(f'{d}: không thấy bài nào')
        t = title or re.sub(r'^(GRF Movers B3? · )?(Day [\d–-]+ · )?', '', h1)
        out.append({'dir': d, 'n': int(day.split('-')[0]), 'to': int(day.split('-')[-1]), 'h1': f'Day {day} · {t}', 'ex': ex, 'unit': '', 'p': ''})
    return out


def days_of(prefixes):
    out = []
    for p in prefixes:
        for d in glob.glob(os.path.join(ROOT, p + '-day*')):
            n = os.path.basename(d); f = os.path.join(d, 'index.html')
            if not os.path.exists(f) or n in SKIP or not re.match(re.escape(p) + r'-day\d', n): continue
            if n.endswith(('-lop', '-handout')) and p.startswith('grf-'): continue   # Bài giảng và Handout trên lớp (GRF): không phải bài giao về nhà, dẫn link ở cột Lesson (ketaday1.py)
            h1, ex = read_day(n)
            m = re.match(r'.*-day(\d+)', n) if n != 'fce-a-day3-4' else re.match(r'.*-(\d+)$', n); unit = p.split('-')[-1].upper() if re.search(r'[abc]\d$', p) else ''
            # fce-a-day3-4: Day 3 đã có bộ riêng (fce-a-day3), cụm cũ để ôn ở Day 4
            out.append({'dir': n, 'n': int(m.group(1)), 'h1': h1, 'ex': ex, 'unit': unit, 'p': p})
    return sorted(out, key=lambda x: (x['p'], x['n'], x['dir']))


def add_mock(slug, D, pre):
    """thêm dòng cho Day có mock test mà chưa có bài online"""
    for p in (pre if len(pre) > 1 else [D[0]['p'] if D else '']):
        unit = next((d['unit'] for d in D if d['p'] == p), '')
        for n, ts in mock.MOCK.get(slug, {}).items():
            if not any(d['p'] == p and d['n'] == n for d in D):
                D.append({'dir': None, 'n': n, 'h1': f'Day {n} · {ts[0][0]}', 'ex': [], 'unit': unit, 'p': p})
    return sorted(D, key=lambda x: (x['p'], x['n']))


def day_label(d):
    t = d['h1'].split('·')[0].strip()
    if not t.lower().startswith('day') and d['dir']: t = 'Day ' + re.search(r'-day([\d-]+)', d['dir']).group(1).replace('-', '–')
    return t.replace('Day', 'DAY')


def videos(src):
    V = []
    for f in sorted(glob.glob(os.path.join(src, 'video-scripts-*.json'))):
        for x in json.load(open(f, encoding='utf-8')):
            if not x.get('video_url'): continue
            a = [y.strip() for y in re.sub(r'\s*\b20\d\d\b', '', x['video']).split(' - ')]
            a = [y for y in a if y.upper() != 'SAMPLE VIDEO']
            head = a[0]; lv = re.sub(r'\d+(\.\d+)?$', '', head).strip()
            title = ' · '.join(y.title() for y in a[1:]) or 'Sample video'
            V.append({'lv': lv, 'unit': head.split()[-1], 'title': title, 'url': x['video_url'], 'slide': x.get('slide_url') or '', 'lines': x.get('lines') or [], 'type': x.get('type', '')})
    seen, out = set(), []
    for v in V:
        k = (v['lv'], v['unit'], v['title'])
        if k not in seen: seen.add(k); out.append(v)
    # GRF KET 30 Day (slides.KET_PICK): cả khoá 3 đề, mỗi phần một đề. Chỉ giữ video của đề đã chọn, xếp vào phần của nó, bỏ chữ "Test n" ở tên
    pick = {(lv, u, t): p for lv, P in slides.KET_PICK.items() for p, (u, t) in P.items()}
    rest, ket = [v for v in out if v['lv'] not in slides.KET_PICK], []
    for v in out:
        m = re.match(r'Test (\d) · (.+)', v['title']); p = pick.get((v['lv'], v['unit'], int(m[1]))) if m else None
        if p: ket.append(dict(v, unit=p, title=m[2]))
    return rest + sorted(ket, key=lambda v: (v['lv'], v['unit'], v['title']))


def speaking24():
    """slide và kịch bản nói của lộ trình 24 buổi kèm video mẫu; trang 1 của slide là bìa, Part 1 ở trang 2"""
    S = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'speaking_24.json'), encoding='utf-8'))
    return [dict(x, slide='', page=int(x['title'][5]) + 1) for x in S]


def speaking26(slug):
    """video mẫu, kịch bản nói của lộ trình KET, PET 2026; mỗi phần A1, A2... một bộ slide <slug>-a1"""
    S = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'speaking_26.json'), encoding='utf-8'))
    return [dict(x, slide='') for x in S if x['slug'] == slug]


def speakingfce():
    """FCE A1: video mẫu, bảng AIME + sample answer, lời thoại (speaking-aime-fce-a1/nguon/lp.py ghi ra, để ngoài kho công khai)"""
    p = os.path.join(lpplan.SRC, 'speaking-fce-a.json')
    return [dict(x, slide='') for x in json.load(open(p, encoding='utf-8'))] if os.path.exists(p) else []


def slide_link(slug, v):
    """poster / slide đặt trên web (slides.py); cấp chưa có thì dùng link Canva trong file video"""
    u, _, part = v['unit'].partition('.'); k = slug[:-1] + u.lower()  # C1.2 = ảnh thứ 2 của bộ C1
    m = re.match(r'Part (\d)', v['title']) if k in slides.KET_DECKS else None  # GRF KET 30 Day: bộ slide một đề, bìa ở trang 1, Part 1 ở trang 2, Part 2 ở trang 3
    if m and slides.count(k): return slides.link(k, page=int(m[1]) + 1)
    if k in slides.DECKS and slides.count(k): return slides.link(k, page=(slide_page(v['unit']) if slug.startswith('grf-starters-') else int(part)) if part else 0)
    if slug == 'fce-a' and slides.count(k): return slides.link(k, page=v.get('page', 0))
    k = f'{slug}-{u.lower()}'  # lộ trình 24 buổi: mỗi phần B1, B2, B3 một bộ ảnh
    if k in slides.DECKS and slides.count(k): return slides.link(k, page=v.get('page', 0))
    return f'<a class=vd href="{E(v["slide"])}" target=_blank rel=noopener>🎞 Slide</a>' if v['slide'] else ''


def total(slug):
    """số buổi của khoá. GRF KET: cộng số buổi từng phần (khoá 90 buổi: mỗi phần Day 1–30; khoá 30 buổi: mỗi phần 10 Day nối tiếp)"""
    L = lpplan.PLANS[slug]; last = lambda p: max(x.get('to', x['day']) for x in L if p in ('', x['part']))
    if not slug.startswith('grf-ket'): return last('')
    return sum(last(p) - min(x['day'] for x in L if x['part'] == p) + 1 for p in {x['part'] for x in L})
def count(D): return len({(d['p'], d['dir'] if d['p'] else d['n']) for d in D if d['dir']})


def page(slug, name, D, VV):
    plan = slug in lpplan.PLANS
    rows = ''
    last = None
    done = set()  # Day có nhiều trang bài: link mock test chỉ hiện một lần
    for d in D:
        k = (d['p'], d['n']); mk = '' if k in done else mock.links(slug, d['n']); done.add(k)
        if d['unit'] and d['unit'] != last:
            rows += f'<tr><td class=unit colspan=3>{E(name)} · {E(d["unit"])}</td></tr>'; last = d['unit']
        ex = ''.join(f'<li><a href="../{d["dir"]}/{a}" target=_blank rel=noopener>{E(t)}</a></li>' for a, t in d['ex'])
        rows += (f'<tr><td class=day>{E(day_label(d))}</td><td>{E(d["h1"])}</td>'
                 + ('<td>' + mk + ('<p><b>⚠️ Send only after the class has done the test.</b></p>' if d['dir'] in AFTER else '')
                    + (f'<p>The student page still says Day {d["n"] - 10} (old B3 numbering).</p>' if d['dir'].startswith('movers-b3-') else '')
                    + f'<a class=full href="../{d["dir"]}/" target=_blank rel=noopener>📂 Open Day page</a><ol class=ls>{ex}</ol></td></tr>' if d['dir'] else f'<td>{mk or "–"}</td></tr>'))
    if not rows: rows = '<tr><td colspan=3><p>Online exercises for this level are being added.</p></td></tr>'
    if plan: rows = lpplan.rows(slug, name, D, len(dict(LEVELS_PRE)[slug]) < 2, AFTER if (grp_of(slug) == 'GRF' or slug in lpplan.MOCK_LESSON) and not is24(slug) else ())
    vrows, lastu = '', None
    for i, v in enumerate(VV, 1):
        if v['unit'] != lastu:
            vrows += f'<tr><td class=unit colspan=3>{E(name)} · {E(v["unit"])}</td></tr>'; lastu = v['unit']
        sc = ''.join(f'<li><b>{E(l.get("speaker", ""))}:</b> {E(l.get("text", ""))}</li>' for l in v['lines'])
        links = (f'<a class=vd href="{E(v["url"])}" target=_blank rel=noopener>▶ Video</a>' if v['url'] else '') + slide_link(slug, v)
        if v.get('html'):   # FCE: bảng AIME + sample answer, rồi lời thoại trong video
            vrows += (f'<tr id="v{i}"><td class=day>{E(v["unit"])}</td><td><b class=st>{E(v["title"])}</b>{links}</td>'
                      f'<td><details><summary>📄 Script · AIME + Sample answer</summary>{v["html"]}</details><details data-ten="{E(v["unit"])} · {E(v["title"])} · Video"><summary>🎬 Script of the sample video</summary><ol class="sc rp">{sc}</ol></details></td></tr>'); continue
        vrows += (f'<tr id="v{i}"><td class=day>{E(v["unit"])}</td><td><b class=st>{E(v["title"])}</b>{links}</td>'
                  f'<td><details><summary>📄 Script ({len(v["lines"])} lines)</summary><ol class="sc rp">{sc}</ol></details></td></tr>')
    if not vrows: vrows = '<tr><td colspan=3><p>Sample videos for this level are being added.</p></td></tr>'
    tpl = open(os.path.join(LP, 'flyers-a.html'), encoding='utf-8').read()
    head = tpl[:tpl.index('<main class=frame>')]
    head = head.replace('<title>FLYERS A – Lesson plan', f'<title>{E(name.upper())} – Lesson plan').replace('<h1>Flyers A</h1>', f'<h1>{E(name)}</h1>')
    head = re.sub(r'<a class="pill" href="../kids/flyers-a/">[^<]*</a>', '', head)
    head = head.replace('</style>', 'details summary{cursor:pointer;font-size:12pt;font-weight:700;color:#b85c00}</style>')
    if any(v.get('html') for v in VV): head = head.replace('</head>', AIME + '</head>', 1)
    if plan: head = head.replace('</style>', lpplan.CSS + '</style>', 1)
    foot = tpl[tpl.index('</table></div></main>') + len('</table></div></main>'):]
    sub = f'{count(D)} Days online · Prepare · 30 lessons' + (f' · {len(VV)} sample videos' if VV else '') if is26(slug) else f'24 lessons · {count(D)} Days online · tests at lessons 8, 16, 24' if is24(slug) else (f'{total(slug)} lessons · ' if plan else f'{count(D)} Days online · ') + (f'{len(VV)} sample videos' if VV or not plan else 'sample videos coming soon')
    if old_road(slug): head = head.replace(f'<h1>{E(name)}</h1>', f'<h1>{E(name)} {tag(slug)}</h1>').replace(f'<title>{E(name.upper())}', f'<title>{E(name.upper())} ' + ('2026' if is26(slug) else '24 lessons')).replace('</style>', Y26CSS + '</style>', 1)
    out = (head + '<main class=frame><div class="lp"><table>'
            f'<tr><td class=h1 colspan=3><div><img class=lg src="../superkids/assets/logo-icon.png" alt=""><span class=t>{E(name.upper())} – LESSON PLAN{" " + tag(slug) if old_road(slug) else ""}<small>{sub}</small></span></div></td></tr>'
            + ('<tr><th>DAY</th><th>LESSON · BOOK PAGES</th><th>GRAMMAR · VOCABULARY</th><th>' + ('SPIRAL REVIEW · USE OF ENGLISH · WORKSHEETS' if lpplan.spiral(slug) else 'WORKSHEETS · TESTS') + '</th></tr>' if plan else
               '<tr><td class=h2 colspan=3>ONLINE EXERCISES BY DAY</td></tr><tr><th>DAY</th><th>CONTENT</th><th>WORKSHEETS</th></tr>') + rows + FORMULAS_MARK +
            ('' if is26(slug) and not VV else '<tr><td class=h2 colspan=3 id="speaking">SPEAKING · ' + 'SAMPLE VIDEOS' + '</td></tr><tr><th>UNIT</th><th>PART · ' + 'VIDEO' + '</th><th>SCRIPT</th></tr>' + vrows) +
            '</table></div></main>' + foot)
    if plan:  # bảng 4 cột: phần video và tiêu đề trải theo
        out = out.replace('colspan=3', 'colspan=4').replace('<th>SCRIPT</th>', '<th colspan=2>SCRIPT</th>').replace('<td><details>', '<td colspan=2><details>')
    out = out.replace(FORMULAS_MARK, lpplan.formulas(slug, name) if plan else '')
    return books.put(top_media(out, slug, VV), slug)


# Bảng AIME trong ô Script (cùng kiểu lesson plan KET A)
AIME = '''<style id="aime">.aw{margin:0 0 14px;font-size:13pt;line-height:1.35;color:#000;break-inside:avoid}.aw p{margin:3px 0}.aw b,.aw u{color:#1d4f9c}.aw u{text-decoration:none;font-weight:700}.aw u.n{text-decoration:underline}.aw p.ah{font-weight:700;font-size:1.15em;color:#1d4f9c;margin:6px 0}.aw p.aq{font-weight:700}.aw table{min-width:0!important;width:100%;table-layout:fixed;border-collapse:collapse}.aw th,.aw td{border:1px solid #1d4f9c!important;padding:5px 8px!important;min-width:0!important;width:auto;text-align:left!important;vertical-align:top;background:#fff!important;color:#000}.aw th{background:#1d4f9c!important;color:#fff!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}.aw.at{border:1px solid #1d4f9c;padding:8px 12px}.lpv-s details[open]>.aw{margin-right:-100px}.lpv-s details[open]>summary{min-height:24px}@media screen and (max-width:820px){.aw th{display:none!important}.aw td{display:block!important;width:auto!important}.aw td[data-l]::before{content:attr(data-l);display:block;font-weight:700;color:#1d4f9c}.aw tr{display:block!important}.aw tbody,.aw table{display:block!important}}.pk-is .aw{font-size:.92em;margin:0 0 .7em}.pk-is h2{color:#1d4f9c!important}.pk-is .dau{border-color:#1d4f9c!important}</style>'''
FORMULAS_MARK = '<!--formulas-->'
TOPCSS = '.pv{display:flex;flex-wrap:wrap;gap:14px;background:#FFFBEA}.pv>div{flex:1 1 230px;max-width:340px}.pv img{width:100%;height:auto;display:block;border:2px solid #FFDF5A;border-radius:10px;margin:0 0 4px}.pv b{display:block;color:#33479C}'
PARTCSS = '.sp{margin:6px 0 10px;border:1px solid #cfdcf3;border-radius:12px;overflow:hidden}.sp h4{margin:0;padding:5px 12px;background:#2467d1;color:#fff;font-size:13pt}.sp.x h4{background:#eaf2ff;color:#33479C}.sp h4 a{float:right;color:#fff;font-size:11.5pt}.sp ol.sc{margin:6px 12px 8px}.sp .mr{color:#b85c00;font-size:11pt;font-weight:700}'
# GRF Starters, Part 4: {"A1": [[hỏi, đáp, 1 nếu có trong video mẫu], ...]}; để ngoài repo công khai như các script khác
ASK = '/mnt/project-files/grf-starters/cau-hoi-phu/ask-and-answer.json'
PARTS = ['Hello', 'Part 1 · Point and put', 'Part 2 · Look and say', 'Part 3 · Look at the card', 'Part 4 · Ask and Answer', 'Goodbye']
PART_AT = [0, 4, 10, 18, 26, 32, 34]  # video mẫu GRF Starters nào cũng có 34 lời theo khuôn này


def slide_page(unit, part=1):
    """trang slide GRF Starters: bìa, rồi mỗi chủ đề 4 trang Part 1–4 (C1.2 = chủ đề thứ 2 của bộ C1)"""
    return 1 + part + 4 * (int(unit.partition('.')[2] or 1) - 1)


def part_script(v, k):
    """script chia theo phần thi; Part 4 gồm câu hỏi trong video và câu hỏi thêm"""
    L = v['lines']
    if len(L) != 34 or not L[4]['text'].startswith('Where') or not L[32]['text'].startswith('Very good'): raise SystemExit(f'{v["unit"]}: script không đúng khuôn 34 lời')
    qa = json.load(open(ASK, encoding='utf-8'))[v['unit']]
    li = lambda who, t, more='': f'<li><b>{E(who)}:</b> {E(t)}{more}</li>'
    out = ''
    for n, t in enumerate(PARTS):
        if n == 4: body = ''.join(li('Miss Anna', q, '' if vid else ' <span class=mr>＋ câu hỏi thêm</span>') + li('Lucy', a) for q, a, vid in qa)
        else: body = ''.join(li(l['speaker'], l['text']) for l in L[PART_AT[n]:PART_AT[n + 1]])
        a = f'<a href="../noidung/slides/?d={k}#{slide_page(v["unit"], n)}" target=_blank rel=noopener>🎞 Slide</a>' if 1 <= n <= 4 else ''
        out += f'<div class="sp{"" if a else " x"}"><h4>{a}{t}</h4><ol class="sc rp">{body}</ol></div>'
    return f'<details><summary>📄 Script · Part 1–4</summary>{out}</details>'


def top_media(out, slug, VV):
    """GRF Starters: slide, video mẫu, script ngay dưới tiêu đề từng phần A1, A2...; script ở cuối trang chia theo phần thi"""
    if not slug.startswith('grf-starters-') or 'class=pv' in out: return out
    for u in sorted({v['unit'].split('.')[0] for v in VV}):
        k = f'{slug[:-1]}{u.lower()}'; box = ''
        topics = [t.strip() for t in slides.DECKS[k][0].split('·')[1:]]
        for i, v in enumerate(VV, 1):
            if v['unit'].split('.')[0] != u: continue
            n = slide_page(v['unit'])
            t = topics[0] if v['title'] == 'Sample video' and topics else v['title']
            box += (f'<div><a href="../noidung/slides/?d={k}#{n}" target=_blank rel=noopener><img src="../noidung/slides/{k}/{n}.webp" alt="Slide {E(v["unit"])}" loading=lazy></a>'
                    f'<b>{E(v["unit"])} · {E(t)}</b>{slide_link(slug, v)} <a class=vd href="{E(v["url"])}" target=_blank rel=noopener>▶ Sample video</a> <a class=vd href="#v{i}">📄 Script</a></div>')
            out, c = re.subn(rf'(<tr id="v{i}">.*?)<details>.*?</details>', lambda m: m[1] + part_script(v, k), out, count=1)
            if not c: raise SystemExit(f'{slug}: không thấy script {v["unit"]}')
        out, c = re.subn(rf'(<td class=h2 colspan=4 id="{u.lower()}">.*?</tr>)', lambda m: m[1] + f'<tr><td colspan=4><div class=pv>{box}</div></td></tr>', out, count=1)
        if not c: raise SystemExit(f'{slug}: không thấy tiêu đề phần {u}')
    return out.replace('</style>', TOPCSS + PARTCSS + '</style>', 1)


def level_days(slug, pre):
    D = days_of(pre)
    if slug in EXTRA: D = sorted([dict(d, p='') for d in D] + extra_days(slug), key=lambda x: x['n'])
    return D


def save_days(new):
    """ghi danh sách Day cho nút Assign homework ở office/, tong/ (các cấp mầm non đến Flyers B do lpweb.py ghi)"""
    jp = os.path.join(ROOT, 'office', 'days.json'); J = json.load(open(jp, encoding='utf-8'))
    J.update({k: v for k, v in new.items() if v or k in J})   # cấp chưa có trang Day thì chưa hiện ở nút Assign homework
    json.dump(J, open(jp, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))


def build(src):
    V = videos(src); cards = {}; days = {}
    slides.build(V)
    for slug, name, pre, lv, grp in LEVELS:
        D = add_mock(slug, level_days(slug, pre), pre)
        dup = {d['dir'] for d in D if d['dir'] and sum(e['dir'] == d['dir'] for e in D) > 1}
        if dup: raise SystemExit(f'{slug}: trùng {dup}')
        VV = speaking24() if is24(slug) else speaking26(slug) if is26(slug) else speakingfce() if slug == 'fce-a' else [v for v in V if v['lv'] == lv]
        if old_road(slug):
            days[slug] = []
            for d in D:
                if not d['dir']: continue
                d['ex'], hw, p = names26(d['dir'])
                if not d['ex']: raise SystemExit(f'{d["dir"]}: không thấy bài nào')
                if hw: days[slug].append({'d': re.match(r'Day ([\d–-]+)', d['h1'])[1].replace('–', '-'), 't': d['h1'], 'ex': [t for _, t in hw], 'p': p})
        else: days[slug] = homework(D)
        open(os.path.join(LP, slug + '.html'), 'w', encoding='utf-8').write(page(slug, name, D, VV))
        cards.setdefault(grp, []).append(f'<div class="c">{tag(slug)}<h3>{E(name)}</h3><p>{f"{total(slug)} lessons" if slug in lpplan.PLANS else (str(count(D)) + " Days") if count(D) else ""}{" · Prepare" if is26(slug) else " · tests at 8, 16, 24" if is24(slug) else f" · {len(VV)} sample videos" if VV else ""}</p><a class="pill solid" href="{slug}.html">Lesson plan</a></div>')
        print(slug, count(D), 'days', len(VV), 'videos')
    ip = os.path.join(LP, 'index.html'); s = open(ip, encoding='utf-8').read()
    s = re.sub(r'<!--extra-->.*?<!--/extra-->', '', s, flags=re.S)
    blk = '<!--extra-->' + ''.join(f'<section class="g" style="background:{BG[g]}"><h2>{E(t)}</h2><div class="lv">{"".join(cards.get(g, []))}</div></section>' for g, t in GROUPS) + '<!--/extra-->'
    i = s.index('</div><h2 class="t">Practice for students'); s = s[:i] + blk + s[i:]
    s = re.sub(r'<style id="y26">.*?</style>', '', s).replace('</head>', f'<style id="y26">{Y26CSS}</style></head>', 1)
    open(ip, 'w', encoding='utf-8').write(s)
    save_days(days)


if __name__ == '__main__':
    if sys.argv[1:2] == ['--only']:   # chỉ một cấp Compact, ví dụ --only fce-a; không dựng lại trang danh sách
        slug, name, pre, lv, _ = next(x for x in LEVELS if x[0] == sys.argv[2]); D = add_mock(slug, level_days(slug, pre), pre)
        VV = speakingfce() if slug == 'fce-a' else [v for v in videos('/mnt/project-files/kids-posters/scripts') if v['lv'] == lv]
        open(os.path.join(LP, slug + '.html'), 'w', encoding='utf-8').write(page(slug, name, D, VV)); save_days({slug: homework(D)})
    elif sys.argv[1:] == ['--days']: save_days({x[0]: homework(level_days(x[0], x[2])) for x in LEVELS if not old_road(x[0])})
    else:
        build(sys.argv[1] if len(sys.argv) > 1 else '/mnt/project-files/kids-posters/scripts')
        import subprocess; subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'lp_lock.py')], check=True)
