"""Trang Lesson plan (mẫu 1 · bảng cổ điển) cho từng cấp: lesson-plan/<slug>.html + lesson-plan/index.html.
Dữ liệu: kids/_src/levels/<slug>.json (Day, tên bài), trang Day đã sinh (từ vựng, tên các bài), giaovien/pnx/templates.json (ngữ pháp, thuyết trình theo Unit).
Chạy: python3 kids/_src/lpweb.py"""
import html, json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import books, mock, slides
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
E_ = html.escape
# trang gốc ghi ngoài kho công khai, tools/lp_lock.py mã hoá rồi mới ghi vào lesson-plan/
LP = os.path.join(os.environ.get('LP_SRC', '/mnt/project-files/lesson-plan-src'), 'pages')
# link sheet lesson plan không để ở đây (repo công khai): giáo viên mở từ cổng, lấy từ file bảo mật
LEVELS = ['tinykids-a', 'smartkids-a', 'smartkids-b', 'smartkids-c', 'superkids-a', 'superkids-b',
          'pre-starters-a', 'pre-starters-b', 'starters-a', 'starters-b', 'starters-c',
          'movers-a', 'movers-b', 'movers-c', 'flyers-a', 'flyers-b']
# nhóm cấp: tên, tiền tố slug (màu nền theo id trong theme/cam.css)
GROUPS = [('Kids', ('tinykids', 'smartkids', 'superkids')), ('Starters', ('pre-starters', 'starters')), ('Movers', ('movers',)), ('Flyers', ('flyers',))]
IMG = '../lesson-plan-themes/img/'
CSS = """main.frame{font-weight:400;line-height:normal;font-family:'Times New Roman',Times,serif;font-size:15pt;color:#111}
.lp{max-width:1400px;padding:0;background:#fff;overflow-x:auto;border-radius:24px}
table{border-collapse:collapse;width:100%;min-width:1000px}td,th{border:1px solid #9aa;padding:8px 10px;vertical-align:top;white-space:normal;word-break:break-word}
.h1{background:#33479C;color:#fff;font-weight:700;font-size:20pt;padding:0}.h1 div{display:flex;align-items:center;gap:16px;padding:10px 16px}.h1 img.lg{height:70px;border-radius:10px}.h1 .t{flex:1;text-align:center;padding-right:86px}.h1 .t small{display:block;font-size:13pt;color:#FFDF5A}
.h2{background:#FFDF5A;font-weight:700;text-align:center;color:#33479C}.h2 a{color:#33479C}.unit{background:#fff1d6;font-weight:700;color:#b85c00;text-align:left}.bkp{display:block;margin-top:3px;font-weight:400;font-size:13pt;color:#33479C}
th{background:#F5931E;color:#fff;font-weight:700}td.day{font-weight:700;text-align:center;background:#fff6cf;color:#33479C;width:80px}th,td.day{word-break:normal}
td a{color:#0b57d0}.new{background:#eaf7ea}.st{display:block;color:#b85c00;font-size:12pt;margin:2px 0}.st~.st{margin-top:10px}.tst{display:block;width:fit-content;margin:6px 0 2px;padding:3px 10px;border-radius:99px;background:#C23B4E;color:#fff;font-size:11pt;font-weight:800;-webkit-print-color-adjust:exact;print-color-adjust:exact}ol.sc{margin:2px 0 6px;padding-left:24px;font-size:13pt}ol.rp{list-style:none;padding-left:2px}ol.rp b{color:#33479C}a.full{display:block;margin:2px 0 8px;font-size:12pt;font-weight:700;color:#b85c00}td a.vd.sld{background:#33479C;color:#fff;padding:3px 14px;border-radius:99px;text-decoration:none}a.vd{display:inline-block;margin:4px 4px 0 0;font-size:12pt;font-weight:700}.pre{white-space:pre-line}.ls{margin:4px 0 0;padding-left:20px;font-size:13pt}
"""
NAV = [('Home', '../'), ('Teachers', '../giaovien/')]  # bỏ Teaching Map, Kids exercises theo yêu cầu
BOO = '../theme/boo/plan.png'
FOOT = '''<footer class="foot"><div class="wr"><b>Anh Ngữ Peekaboo</b><span>85 Hoàng Hoa Thám, P Phú Lợi, TP HCM · Hotline <a href="tel:0888545159">0888 545 159</a></span><small>Designed and compiled by Anhngupeekaboo</small></div></footer>'''


# đầu trang danh sách: địa chỉ riêng /peekaboolessonplan/, chặn tài khoản Giáo viên / Văn phòng
GATE = r'''<script>/* địa chỉ riêng: /peekaboolessonplan/ (trang đó nạp lại chính file này). Tài khoản Giáo viên, Văn phòng không xem trang danh sách này: về trang chủ của mình. */
if (window === window.top) (function () {
  var o = null, t = null; try { o = JSON.parse(sessionStorage.getItem('pk-office')); t = sessionStorage.getItem('pk-portal'); } catch (e) {}
  if (o ? o.u !== 'Tổng' : t) location.replace(o ? '/peekaboooffice/' : '/peekabooteacher/');
  else if (/^\/peekabooworksheets\//.test(location.pathname)) location.replace('/peekaboolessonplan/' + location.search + location.hash);
})();</script>
'''


def page(title, body, css=''):
    nav = ''.join(f'<a{''} href="{u}">{t}</a>' for i, (t, u) in enumerate(NAV))
    return (f'<!doctype html><html lang="en" class="cam"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script src="../assign/gate.js?v=2"></script>'
            f'<title>{E_(title)} · Peekaboo</title><link rel="icon" href="../superkids/assets/logo-icon.png">'
            f'<link rel="stylesheet" href="../theme/cam.css?v=4">{"<style>" + css + "</style>" if css else ""}</head><body>'
            f'<header class="bar1"><div class="wr"><a class="logo" href="../"><img src="../assets/home/logo.png" alt="Peekaboo English Center" width="440" height="99"></a>'
            f'<nav aria-label="Main menu">{nav}</nav></div></header>{body}{FOOT}'
            f'<script src="../assign/assign.js" defer></script><script src="../assign/in-script.js?v=2" defer></script></body></html>')


def ex_of(slug):
    return '../superkids/' if slug == 'superkids-b' else f'../kids/{slug}/'


def name_of(book):
    """PRE STARTERS A → Pre Starters A, TINYKIDS A → TinyKids A."""
    return re.sub(r'(?<=[a-z])kids', 'Kids', book.title())


def head(n, title, sub):
    return (f'<tr><td class=h1 colspan={n}><div><img class=lg src="{IMG}logo.jpg" alt="Peekaboo"><span class=t>{title}<small>{sub}</small></span></div></td></tr>')


UNIT_DAYS = {'MOVERS A1': ('MOVERS A', 1, 15), 'MOVERS A2': ('MOVERS A', 16, 30), 'MOVERS B1': ('MOVERS B', 1, 15), 'MOVERS B2': ('MOVERS B', 16, 30), 'MOVERS C1': ('MOVERS C', 1, 15), 'MOVERS C2': ('MOVERS C', 16, 30), 'FLYERS A1': ('FLYERS A', 1, 15), 'FLYERS A2': ('FLYERS A', 16, 30), 'FLYERS B1': ('FLYERS B', 1, 15), 'FLYERS B2': ('FLYERS B', 16, 30)}  # Unit → (cấp, Day đầu, Day cuối), theo checklist TEACHING AIDS
ALIAS = {'PRE STARTERS A|MYMONSTER': 'BODY', 'STARTERS C|CANCANT': 'VERBS'}
nz = lambda s: re.sub('[^a-z]', '', str(s).lower())


def video_scripts(T):
    """giaovien/scripts.json (lời đúng như video mẫu) → {(book, topic): {'presentation': [...], 'role play': [...]}}"""
    p = os.path.join(ROOT, 'giaovien/scripts.json'); S = {}
    for x in (json.load(open(p, encoding='utf-8')) if os.path.exists(p) else []):
        a = str(x.get('video', '')).split(' - ')
        lv = re.sub(r'\d+$', '', a[0]).strip(); tp = nz(re.sub(r'\s*\d{4}\s*$', '', a[1] if len(a) > 1 else ''))
        top = ALIAS.get(lv + '|' + tp) or next((t['topic'] for t in T.get(lv, []) if nz(t['topic']) == tp or tp in nz(t['topic']) or nz(t['topic']) in tp), None)
        if top: S.setdefault((lv, top), {})[x['type']] = x['lines']
    # bài nói theo cả Unit nhiều phần (Movers trở lên): gắn vào mọi chủ đề trong khoảng Day của Unit
    p = os.path.join(ROOT, 'giaovien/scripts-units.json')
    for x in (json.load(open(p, encoding='utf-8')) if os.path.exists(p) else []):
        a = [y.strip() for y in str(x.get('video', '')).split(' - ')]
        if a[0] not in UNIT_DAYS: continue
        book, d1, d2 = UNIT_DAYS[a[0]]
        title = re.sub(r'^PART\s*(\d+)\s*', r'Part \1 · ', a[1]).strip(' ·').capitalize() if len(a) > 2 else x['type'].capitalize()
        title = re.sub(r'^Part (\d+) · (.)', lambda m: 'Part ' + m.group(1) + ' · ' + m.group(2).upper(), title)
        for t in T.get(book, []):
            if t['from'] <= d2 and d1 <= t['to']:
                S.setdefault((book, t['topic']), {}).setdefault('parts', []).append({'title': a[0].split()[-1] + ' · ' + title, 'type': x['type'], 'lines': x['lines'], 'url': x.get('video_url')})
    return S


def tpl_rp(u):
    """role play / hỏi đáp ghi trong lesson plan (khi chưa có video mẫu): 'Tên: lời' mỗi dòng"""
    out = []
    for l in str((u or {}).get('roleplay') or '').split('\n'):
        m = re.match(r'\s*([^:]{1,20}):\s*(.+)', l)
        if m: out.append({'speaker': m.group(1).strip(), 'text': m.group(2).strip()})
    return out


OLD_VIDEO = re.compile(r'cũ|^MOVERS B\|Video B\d$')  # video bản cũ: không gắn vào lesson plan nữa
LONG = 10  # script dài hơn số câu này: lesson plan chỉ hiện vài câu đầu + link mở toàn bộ script (trang in PDF có header, footer, logo chìm)


def pres_cell(book, u, S, V, slug, n, uname=''):
    if not u: return '—'
    dk = slides.deck(slug, u['from'])
    sv = S.get((book, u['topic'])) or {}
    P = [l['text'] for l in sv.get('presentation') or []] or [l.strip() for l in str(u.get('presentation') or '').split('\n') if l.strip()]
    R = sv.get('role play') or tpl_rp(u)
    url = f'../noidung/{slug}/{n}.html'
    out = ''
    # cả bài nằm trong <template class=pk-fs>: assign/in-script.js gắn nút "In script" và in từ đây (cô chốt 27/12/2026)
    full = lambda nhan, cls, li: f'<template class=pk-fs data-ten="{E_(uname)} · {nhan}"><ol class="{cls}">{"".join(li)}</ol></template>'
    if P:
        cut = len(P) > LONG; li = [f'<li>{E_(l)}</li>' for l in P]
        out += '<b class=st>Presentation</b><ol class=sc>' + ''.join(li[:3] if cut else li) + '</ol>'
        if cut: out += f'<a class=full href="{url}#presentation" target=_blank rel=noopener>📄 Full script ({len(P)} sentences)</a>'
        out += full('Presentation', 'sc', li)
    if R:
        cut = len(R) > LONG; li = [f'<li><b>{E_(l.get("speaker", ""))}:</b> {E_(l["text"])}</li>' for l in R]
        out += '<b class=st>Role play</b><ol class="sc rp">' + ''.join(li[:4] if cut else li) + '</ol>'
        if cut: out += f'<a class=full href="{url}#roleplay" target=_blank rel=noopener>📄 Full role play ({len(R)} lines)</a>'
        out += full('Role play', 'sc rp', li)
    for k, pt in enumerate(sv.get('parts') or [], 1):  # bài nói cả Unit: chỉ tên phần + link script + video (không lặp lời ở mọi chủ đề)
        out += f'<b class=st>{E_(pt["title"])}</b><a class=full href="{url}#part-{k}" target=_blank rel=noopener>📄 Script ({len(pt["lines"])} lines)</a>'
        out += f'<template class=pk-fs data-ten="{E_(pt["title"])}"><ol class="sc rp">' + ''.join(f'<li>{"<b>" + E_(l["speaker"]) + ":</b> " if l.get("speaker") else ""}{E_(l["text"])}</li>' for l in pt['lines']) + '</ol></template>'
        if pt.get('url'): out += f'<a class=vd href="{E_(pt["url"])}" target=_blank rel=noopener>▶ Video</a><br>'
    if dk: out = f'<div style="margin:0 0 8px">{slides.link(dk)}</div>' + out
    if not out: out = '—'
    vs = V.get(book + '|' + u['topic']) or []
    if isinstance(vs, str): vs = [['Sample video', vs]]
    out += ''.join(f'<a class=vd href="{E_(v)}" target=_blank rel=noopener>▶ {E_(re.sub(r"\s*\b20\d\d\b", "", lb).strip())}</a> ' for lb, v in vs if not OLD_VIDEO.search(book + '|' + lb))
    return out


def all_days(spec):
    """Day trong file cấp + Day ôn, thi nói (onday: do tools/onday/build.py dựng), theo thứ tự buổi"""
    return sorted(spec['days'] + [dict(d, onday=1) for d in spec.get('onday', [])], key=lambda d: int(d['day'].split('-')[0]))


def review_words(rel):
    s = open(os.path.join(ROOT, rel, 'bai-1', 'index.html'), encoding='utf-8').read()
    return ', '.join(re.findall(r'"w": "([^"]+)"', s))


def build():
    T = json.load(open(os.path.join(ROOT, 'giaovien/pnx/templates.json')))
    PAGES = json.load(open(os.path.join(ROOT, 'kids/_src/book_pages.json'), encoding='utf-8'))
    S = video_scripts(T)
    vp = os.path.join(ROOT, 'noidung', 'videos.json'); V = json.load(open(vp, encoding='utf-8')) if os.path.exists(vp) else {}
    out = LP; os.makedirs(out, exist_ok=True)
    cards = {}; daylist = {}
    for slug in LEVELS:
        spec = json.load(open(os.path.join(ROOT, 'kids/_src/levels', slug.replace('-', '_') + '.json')))
        book = spec['book']; units = T.get(book, [])
        def unit_of(d):
            a = int(d['day'].split('-')[0])
            return next((u for u in units if u['from'] <= a <= u['to']), None)
        rows, last = '', None
        days = all_days(spec)
        khoa24 = max(int(x['day'].split('-')[-1]) for x in days) == 24
        rng_all = f"Day {days[0]['day'].split('-')[0]} – {days[-1]['day'].split('-')[-1]}"
        for k, d in enumerate(days):
            rel = d.get('path') or f"kids/{slug}/day{d['day']}/"  # SuperKids B: bài nằm ở superkids/<chủ đề>/day…/
            hub = open(os.path.join(ROOT, rel, 'index.html')).read()
            m = re.search(r'<p class="lead">(.*?)</p>', hub); words = html.unescape(m.group(1)) if m else review_words(rel) if d.get('onday') else ''
            names = [(f'Exercise {a}', b) for a, b in re.findall(r'<b>(?:Bài|Exercise <em>|<em>Exercise </em>)(\d+)(?:</em>)?</b>(?:<img[^>]*><div>)?<span>([^<]*)</span>', hub)]
            daylist.setdefault(slug, []).append({**({'p': rel} if d.get('path') else {}), 'd': d['day'], 't': html.unescape(re.search(r'<h1[^>]*>(.*?)</h1>', hub, re.S).group(1)), 'ex': [f'{html.unescape(a)} – {html.unescape(b)}' for a, b in names]})
            u = unit_of(d); uname = spec['units'][str(d['unit'])][0]
            if uname != last:
                same = [x for x in days if spec['units'][str(x['unit'])][0] == uname]
                rng = f"DAY {same[0]['day'].split('-')[0]} – {same[-1]['day'].split('-')[-1]}"
                bp = PAGES.get(slug, {}).get('units', {}).get(str(d['unit']))  # trang sách của unit (kids/_src/book_pages.json)
                rows += f'<tr><td class=unit colspan=5>{E_(uname)} · {rng}{f"<span class=bkp>📖 {E_(bp)}</span>" if bp else ""}</td></tr>'
                span = len(same); last = uname
                gr = E_(u['grammar']) if u and u.get('grammar') else '—'
                pr = pres_cell(book, u, S, V, slug, units.index(u) + 1 if u else 0, uname)
                gcell = f'<td class=pre rowspan={span}>{gr}</td><td rowspan={span}>{pr}</td>'
            else:
                gcell = ''
            base = '../' + rel
            pdf = f'{slug}-day{d["day"]}.pdf'; pdf = f'<a href="{base}{pdf}">PDF to print</a>' if os.path.exists(os.path.join(ROOT, rel, pdf)) else ''
            ls = ''.join(f'<li>{E_(b)} – {E_(n)}</li>' for b, n in names)
            # khoá 24 buổi: ghi rõ buổi Speaking Test 8, 16, 24 (cô chốt 27/12/2026)
            cuoi = int(d['day'].split('-')[-1]); tst = f'<b class=tst>🗣 DAY {cuoi} · SPEAKING TEST {cuoi // 8}</b>' if khoa24 and cuoi in (8, 16, 24) else ''
            rows += (f'<tr><td class=day>DAY<br>{d["day"]}</td><td><b>{E_(d["title"])}</b><br>{E_(words)}{tst}</td>{gcell}'
                     f'<td class=new>{mock.links(slug, int(d["day"].split("-")[0]))}<a href="{base}">Online exercises Day {d["day"]}</a><ul class=ls>{ls}</ul>{pdf}</td></tr>')
        shown = {int(d['day'].split('-')[0]) for d in days}
        for n in sorted(set(mock.MOCK.get(slug, {})) - shown):  # Day thi không có bài online
            rows += f'<tr><td class=day>DAY<br>{n}</td><td><b>{E_(mock.MOCK[slug][n][0][0])}</b></td><td class=pre>—</td><td>—</td><td class=new>{mock.links(slug, n)}</td></tr>'
        body = (f'<section class="hero s"><div class="wr"><div class="txt"><span class="tag">Peekaboo Lesson plan</span><h1>{E_(name_of(book))}</h1></div><img class="boo" src="{BOO}" alt="" width="200" height="171"></div></section><div class="wr jump"><a class="pill" href="./">← All levels</a><a class="pill" href="{ex_of(slug)}">Online exercises {E_(name_of(book))}</a>{books.pills(slug)}</div>'
                f'<main class=frame><div class="lp"><table><colgroup><col style="width:80px"><col style="width:30%"><col style="width:17%"><col style="width:21%"><col style="width:26%"></colgroup>{head(5, "LESSON PLAN", "PEEKABOO ENGLISH CENTER")}'
                f'<tr><td class=h2 colspan=5>{E_(book)} · {rng_all}{" · 📖 " + E_(PAGES[slug]["book"]) if slug in PAGES else ""}</td></tr>'
                f'<tr><th>DAY</th><th>CONTENT · VOCABULARY</th><th>GRAMMAR</th><th>PRESENTATION</th><th>WORKSHEETS</th></tr>{rows}</table></div></main>')
        # trang từng cấp độ nạp assign/lp-view.js ngay sau gate.js: 3 thẻ Lesson plan, Course outline, Teaching aids (lpweb_extra.py lấy phần đầu của flyers-a.html nên cũng có)
        open(os.path.join(out, slug + '.html'), 'w').write(page(f'{book} – Lesson plan', body, CSS).replace('gate.js?v=2"></script>', 'gate.js?v=2"></script><script src="../assign/lp-view.js?v=1"></script>', 1))
        cards[slug] = (f'<div class="c"><h3>{E_(name_of(book))}</h3><p>{rng_all}</p>'
                       f'<a class="pill solid" href="{slug}.html">Lesson plan</a><a class="pill" href="{ex_of(slug)}">Online exercises</a></div>')
    json.dump(daylist, open(os.path.join(ROOT, 'office', 'days.json'), 'w'), ensure_ascii=False, separators=(',', ':'))  # trang văn phòng: chọn Day để giao
    groups = ''
    for g, pre in GROUPS:
        lv = ''.join(c for sl, c in cards.items() if sl.startswith(pre))
        groups += f'<section id="{g.lower()}" class="g"><h2>{g}</h2><div class="lv">{lv}</div></section>'
    body = ('<section class="hero"><div class="wr"><div class="txt"><span class="tag">For Peekaboo teachers</span><h1>Peekaboo <span>Teaching Map</span></h1><p class="slo">Happy teachers, happy kids!</p>'
            '<p class="chip">Lesson plan · TinyKids to Flyers</p><div class="cta"><a class="btn" href="#cap-do">Choose a level</a><a class="btn white" href="../giaovien/">Teacher portal</a><a class="btn white" id="acc" href="../tong/">Center login</a></div></div>'
            f'<div class="pic"><img class="photo" src="../assets/home/hero.jpg" alt="Peekaboo students" width="1000" height="721"><img class="boo" src="{BOO}" alt="" width="200" height="171"></div></div></section>'
            f'<main class="wr body" id="cap-do"><h2 class="t">Which level are you teaching today?</h2><div class="gg">{groups}</div><h2 class="t">Practice for students</h2><div id="std"></div></main>'
            '<script src="../giaovien/cls.js?v=25"></script><script>(function(){document.getElementById("std").append(PKC.study(true));'
            'var o=0;try{o=sessionStorage.getItem("pk-office")}catch(e){}var a=document.getElementById("acc");if(o){a.textContent=/Tổng/.test(o)?"Dashboard":"Office";a.href="../tong/"}})()</script>')
    h = page('Teaching Map', body).replace('<meta name="viewport" content="width=device-width,initial-scale=1">', '<meta name="viewport" content="width=device-width,initial-scale=1">' + GATE, 1).replace('<script src="../assign/assign.js" defer></script>', '<script src="../assign/shell.js?v=7"></script><script src="../assign/assign.js" defer></script>', 1)
    open(os.path.join(out, 'index.html'), 'w').write(h)
    print('ok', len(LEVELS), 'levels')


if __name__ == '__main__':
    build()
    # các cấp GRF / KET / PET / Flyers C: trang riêng + khối thẻ trên index (lpweb_extra.py)
    src = '/mnt/project-files/kids-posters/scripts'
    if os.path.isdir(src):
        import lpweb_extra; lpweb_extra.build(src)
    import subprocess; subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'lp_lock.py')], check=True)
