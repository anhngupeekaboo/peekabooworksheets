"""Bảng lesson plan đủ các buổi (GRF, Flyers C, KET, PET): nội dung dạy lấy từ plans.json, bài online và Mock Test lấy từ lpweb_extra / mock."""
import html, json, os, re, glob
import ketaday1, mock, slides
E = html.escape
SRC = os.environ.get('LP_SRC', '/mnt/project-files/lesson-plan-src')  # bản gốc lesson plan không để trong kho công khai (tools/lp_lock.py)
PLANS = json.load(open(os.path.join(SRC, 'plans.json'), encoding='utf-8'))
# trang sách của từng buổi (GRF: theo buổi; file dùng chung với lpweb.py): kids/_src/book_pages.json
BOOKP = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'book_pages.json'), encoding='utf-8'))
CSS = '.lp td.gv{font-size:12.5pt}.lp td.gv b{color:#33479C}@media(min-width:900px){.lp td:nth-child(2):not([colspan]){min-width:230px}}.lp .wbk{color:#b85c00;font-weight:700}.lp td.tm{background:#FFFBEA;font-size:13pt;color:#33479C;font-weight:700}.lp ul.ls{margin:2px 0 8px;list-style:disc}.lp td.fx{font-size:13pt}.lp td.fn{font-weight:700;color:#33479C}'
# Cấp dạy cuốn chiếu (FCE): mỗi buổi có thêm 'rv' (Ôn cuốn chiếu) và 'uoe' (Use of English trọng tâm), hiện ở cột thứ tư; 'note' là một hàng ghi chú trước buổi đó.
# Bảng công thức của cấp (FCE FORMULAS) nằm ở formulas.json cạnh plans.json: {slug: [{n, t, p, e, day, new}]}
OWN = (('rv', '🔁 Spiral review'), ('uoe', '🎯 Use of English'))
_f = os.path.join(SRC, 'formulas.json'); FORMULAS = json.load(open(_f, encoding='utf-8')) if os.path.exists(_f) else {}
# Cấp đặt link Mock Test ở cột Lesson · Book pages (cạnh dòng nhắc in đề) thay cho cột Worksheets;
# GRF KET B, C: bài online ở buổi mock test là bài ôn theo sách, không lấy từ đề, nên không cần dòng nhắc "gửi sau khi thi";
# GRF KET A: bài online Day 7–8, 9–10… ôn lại đúng đề vừa thi (khai ở AFTER của lpweb_extra) nên có dòng nhắc ghi rõ đề và buổi thi
MOCK_LESSON = {'grf-ket-a', 'grf-ket-b', 'grf-ket-c'}
# Buổi có Bài giảng và Handout online: cột Lesson chỉ ghi kỹ năng + số trang kèm link từng bước, cột Worksheets theo cùng trình tự (cô chốt 31/12/2026)
CELLS = {('grf-ket-a', 1): ketaday1}
def spiral(slug): return any(x.get('uoe') for x in PLANS.get(slug, []))


# Day ôn do tools/onday/build.py dựng: câu hỏi soạn riêng, không trùng đề, gửi lúc nào cũng được
ONDAY = {re.match(r'== (\S+)', l)[1] for f in glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'tools', 'onday', 'data', '*.txt')) for l in open(f, encoding='utf-8') if l.startswith('== ')}


def span(d):
    """thư mục Day → (buổi đầu, buổi cuối)"""
    m = re.search(r'-day(\d+)(?:-(\d+))?', d['dir'] or ''); a = d['n']
    return a, int(m[2]) if m and m[2] and int(m[2]) > a else d.get('to', a)


def tidy(ex):
    """tên bài trên trang PET Compact kèm nút Bắt đầu, số thứ tự và dấu ›"""
    return [(u, re.sub(r'^\d ', '', s).rstrip(' ›')) for u, s in ex if 'Bắt đầu' not in s]


def lines(L): return '<br>'.join(E(x) for x in L)


def fce_part(n, p, vid=True):
    """FCE A1 (Day 1–14): nút mở đúng trang slide và video mẫu của một phần Speaking"""
    if n > 14 or not slides.count('fce-a1'): return ''
    pg = {1: 2, 2: 3, 3: 5, 4: 7}[p]
    return f'<br><a class="vd sld" href="../noidung/slides/?d=fce-a1#{pg}" target=_blank rel=noopener>🎞 Slide</a><a class=vd href="/peekabooworksheets/noidung/slides/fce-a1/part-{p}.mp4" target=_blank rel=noopener>▶ Video</a><a class=vd href="#v{p}">📄 Script</a>'


def in_class(L):
    """'cls' của một buổi: [[tên nút, link, [[bước, link], ...]], ...] = bài dạy trên lớp và handout"""
    out = ''
    for t, u, steps in L:
        out += f'<a class=full style="display:block;margin:6px 0 2px" href="{u}" target=_blank rel=noopener>{E(t)}</a>'
        if steps: out += '<ol class=ls>' + ''.join(f'<li><a href="{y}" target=_blank rel=noopener>{E(x)}</a></li>' for x, y in steps) + '</ol>'
    return out


def sp_lines(slug, L, n=0):
    """dòng Speaking. GRF KET 30 Day: 'Canva A1 · Part 1 …' kèm nút mở đúng trang bộ slide của phần đó (bìa 1, Part 1 trang 2, Part 2 Discussion trang 3, Part 2 Questions trang 4)"""
    out = []
    for s in L:
        m = re.match(r'Canva ([A-C]\d)(?: · Part (\d)( Questions)?)?', s); k = slug[:-1] + m[1].lower() if m else ''
        a = f' <a class="vd sld" href="../noidung/slides/?d={k}{"#" + str(int(m[2]) + (2 if m[3] else 1)) if m[2] else ""}" target=_blank rel=noopener>🎞 Slide</a>' if k in slides.KET_DECKS and slides.count(k) else ''
        f = re.match(r'Speaking Part (\d)(?!–)', s) if slug == 'fce-a' else None
        out.append(E(s) + (fce_part(n, int(f[1])) if f else a))
    return '<br>'.join(out)


def rows(slug, name, D, single, AFTER=()):
    """D: các Day có bài online (lpweb_extra); single: khoá chỉ một lượt 30 buổi (A1 Day 1–14, A2 Day 15–30)"""
    out, part, skip = '', None, 0
    note = {d['n']: d['h1'] for d in D if not d['dir']}   # buổi không có bài online: ghi rõ thay cho dấu –
    L = PLANS[slug]
    for i, x in enumerate(L):
        p, n = x['part'], x['day']
        if p != part:
            same = [y['day'] for y in L if y['part'] == p]; skip = 0; part = p; up = {}
            out += f'<tr><td class=h2 colspan=4 id="{p.lower()}">{E(name[:-1] + p)} · DAY {same[0]} – {max(y.get('to', y['day']) for y in L if y['part'] == p)}{" · 📖 " + E(BOOKP[slug]["book"]) if BOOKP.get(slug, {}).get("book") and p in BOOKP[slug].get("book_parts", [p]) else ""}</td></tr>'
        for k, r in x.get('span', {}).items(): up[k] = (n + r - 1, x[k], n)
        if x.get('note'): out += f'<tr><td class=tm colspan=4>{lines(x["note"])}</td></tr>'
        les, sb = x.get('lesson', []), x.get('sb', [])
        if not les and 'lesson' in up and n <= up['lesson'][0] and slug != 'flyers-c': les = up['lesson'][1]   # ô gộp trong file gốc: Unit học nhiều buổi
        if les and re.match(r'(UNIT|HANDOUT) ?\d*', les[0]) and sb:
            out += f'<tr><td class=unit colspan=4>{E(" ".join(les))}</td></tr>'; les = []
        body = (f'<b class=st>{E(les[0])}</b>' + lines(les[1:]) if les else '')
        if sb: body += ('<br>' if les[1:] else '') + (f'📖 {lines(sb)}' if les else lines(sb))
        if x.get('cls'): body += in_class(x['cls'])
        if x.get('wb'): body += f'{"" if x.get("cls") else "<br>"}<span class=wbk>✏️ Homework:</span> {lines(x["wb"])}'
        if x.get('hd'): body += f'<br><span class=wbk>📄 Handout:</span> {lines(x["hd"])}'
        if slug in MOCK_LESSON: body += ''.join(mock.links(slug, k) for k in range(n, x.get('to', n) + 1)).replace('margin:0 0 8px', 'margin:8px 0 0')
        bp = BOOKP.get(slug, {}).get('days', {}).get(str(n))  # trang sách của buổi
        if bp: body += f'<span class=bkp>📖 {E(bp)}</span>'
        if not x.get('gr') and 'gr' in up and n <= up['gr'][0]: x = {**x, 'gr': [f"Same as Day {up['gr'][2]}"]}
        ln = lambda k: sp_lines(slug, x[k], n) if k == 'sp' else lines(x[k])
        own_cells = CELLS.get((slug, n))
        if own_cells: body = own_cells.lesson()
        gv = '<br>'.join(f'<b>{t}</b><br>{ln(k)}' if x.get('voc') or x.get('sp') else ln(k) for k, t in (('voc', 'Vocabulary'), ('gr', 'Grammar'), ('sp', 'Speaking')) if x.get(k))
        own = ''.join(f'<b class=st>{t}</b><ul class=ls>' + ''.join(f'<li>{E(l)}</li>' for l in x[k]) + '</ul>' for k, t in OWN if x.get(k))
        cell = ''
        if skip:
            skip -= 1
            if own: raise SystemExit(f'{slug} Day {n}: buổi có phần ôn riêng nằm trong cụm bài gộp')
        else:
            here = [d for d in D if d['dir'] and (single or d['p'].lower().endswith(p.lower())) and (n <= d['n'] <= x.get('to', n) or d['n'] < n <= span(d)[1] and (L[i - 1]['day'] < d['n'] or own))]
            last = max([span(d)[1] for d in here] or [n])
            size = max(1, sum(1 for y in L if y['part'] == p and n <= y['day'] <= last))
            if own: size = 1   # FCE: buổi nào cũng có ô riêng (ôn cuốn chiếu, Use of English) nên không gộp ô; cụm bài 2 Day được dẫn link ở cả hai buổi
            skip = size - 1
            # một ô bài tập cho cả cụm buổi: hàng tiêu đề Unit không được nằm giữa cụm
            for y in L[i + 1:i + size]:
                if y.get('lesson') and re.match(r'(UNIT|HANDOUT) ?\d*', y['lesson'][0]) and y.get('sb'): raise SystemExit(f'{slug} Day {n}: Unit mới nằm giữa cụm bài')
            t = '' if slug in MOCK_LESSON else ''.join(mock.links(slug, k) for k in range(n, x.get('to', n) + 1))
            for d in here:
                a, b = span(d)
                tests = [f'{html.escape(nm)} (Day {k})' for k in range(a, b + 1) for nm, _ in mock.MOCK.get(slug, {}).get(k, [])] if slug in MOCK_LESSON else []   # cụm bài ôn lại đề: ghi rõ đề nào, buổi nào
                t += (f'<p><b>⚠️ Send only after the class has done {" and ".join(tests) or "the test"}.</b></p>' if d['dir'] in AFTER or not AFTER and slug not in MOCK_LESSON and mock.links(slug, n) and d['dir'] not in ONDAY else '') \
                    + f'<a class=full href="../{d["dir"]}/" target=_blank rel=noopener>📂 Worksheets Day {a}{f"–{b}" if b > a else ""}{" (set 2)" if d["dir"].endswith("-b") else ""}</a>' \
                    + ('' if own and a < n else '<ol class=ls>' + ''.join(f'<li><a href="../{d["dir"]}/{u}" target=_blank rel=noopener>{E(s)}</a></li>' for u, s in tidy(d['ex'])) + '</ol>')   # buổi sau của cụm (FCE): chỉ dẫn link cụm, không lặp danh sách bài
                if d['dir'].startswith('movers-b3-'): t += f'<p>The student page still says Day {d["n"] - 10} (old B3 numbering).</p>'
            if not here and n in note and not t: t = E(re.sub(r'^Day [\d–-]+ · ', '', note[n]))
            # đề của các buổi sau trong cùng cụm bài
            if slug not in MOCK_LESSON: t += ''.join(mock.links(slug, y['day']) for y in L[i + 1:i + size])
            if own_cells: t = own_cells.worksheets()
            cell = f'<td rowspan={size}>{own + t or "–"}</td>'
        out += f'<tr><td class=day>DAY<br>{n}{f" – {x['to']}" if x.get('to') else ''}</td><td>{body or "–"}</td><td class=gv>{gv or "–"}</td>{cell}</tr>'
    return out


def formulas(slug, name):
    """bảng công thức của cấp ở cuối lesson plan: công thức mới trước, rồi công thức cấp dưới được mở rộng"""
    F = FORMULAS.get(slug)
    if not F: return ''
    grp = name.split()[-2] if len(name.split()) > 1 else name
    row = lambda f: f'<tr><td class=day>{f["n"]}</td><td class=fn>{E(f["t"])}</td><td class=fx>{E(f["p"])}</td><td class=fx><i>{E(f["e"])}</i><br><b>Day {f["day"]}</b></td></tr>'
    out = f'<tr><td class=h2 colspan=4 id="formulas">{E(grp.upper())} FORMULAS · {len(F)} formulas</td></tr><tr><th>NO.</th><th>FORMULA</th><th>PATTERN</th><th>EXAMPLE · DAY</th></tr>'
    for new, t in ((True, 'New formulas (numbers continue from the level below)'), (False, 'Formulas from the level below, extended')):
        rows_ = [row(f) for f in F if bool(f.get('new')) == new]
        if rows_: out += f'<tr><td class=unit colspan=4>{t}</td></tr>' + ''.join(rows_)
    return out

