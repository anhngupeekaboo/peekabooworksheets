"""Trang Lesson plan 2027 (mẫu 1 · bảng cổ điển) cho từng cấp: lesson-plan/<slug>.html + lesson-plan/index.html.
Dữ liệu: kids/_src/levels/<slug>.json (Day, tên bài), trang Day đã sinh (từ vựng, tên các bài), giaovien/pnx/templates.json (ngữ pháp, thuyết trình theo Unit).
Chạy: python3 kids/_src/lpweb.py"""
import html, json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
E_ = html.escape
SHEET = 'https://docs.google.com/spreadsheets/d/{}/edit'
LEVELS = [  # slug, sheet 2027
    ('tinykids-a', '1k-5yyW1YcpRoRQH1tNnaJsyxE3qKrVxkhiNXMyEbYfM'), ('smartkids-a', '1yz9LCr6rwD2xsiNibjpuecntY8RRhRumZzkz6CFVk_I'),
    ('smartkids-b', '1L3kg4GeIno6NV2vx7_K4IRL8qy80VmHSPn1Ch-Cc-tU'), ('smartkids-c', '1q3DwSE1Dk7PsnftEKYE2Qzi3ZVZjU9gYDOmrLwNAg6g'),
    ('superkids-a', '1V4lyqkT0fJhDuSEU7yIQS5V0nNK02OPQOosuxiTMqfY'), ('pre-starters-a', '1yfH_jOgjmNBAa51LdVI_TO5zPQJxXwu6pBkweQb3-Mw'),
    ('pre-starters-b', '1U9f8ljcB2FbNW9lZ39-UyeAKwuZVVtkE1OygJ99L2dQ'), ('starters-a', '1uXFOwfH7QwDr4VIBcqkiNjp7qXM2q5_3NyCBw-SiHS4'),
    ('starters-b', '1znvgQD4ebXBDVfvrTg5nbbeQRWqEPgqS98QGjnqFqR0'), ('starters-c', '1Zz0RhhlijP3iJrKUpEEJOH7e-C2f4voMAEXKEbPP_S8'),
    ('movers-a', '1-JE9ih2Xz9fvn94BAHism1CjptuVexUuK70uiTbZoAY'), ('movers-b', '1mQBWvD4J40MnETuyM3dxS7a2-c708dv0UZcDqQZpboQ'),
    ('movers-c', '1BnSmzFwoV9U-4FvADEWRgK63BadQFMTYLLiF9qMhTQI'), ('flyers-a', '19ljk_79_HMSbDy0oY7hwSkR--SMVRONvAtruBPTW3ZI'),
    ('flyers-b', '1sNw3SYgjQGdwjS5rYQvaBHwQOiVk-spnKgA2_5g2la8'),
]
# nhóm cấp: tên, tiền tố slug (màu nền theo id trong theme/cam.css)
GROUPS = [('Kids', ('tinykids', 'smartkids', 'superkids')), ('Starters', ('pre-starters', 'starters')), ('Movers', ('movers',)), ('Flyers', ('flyers',))]
IMG = '../lesson-plan-themes/img/'
CSS = """main.frame{font-weight:400;line-height:normal;font-family:'Times New Roman',Times,serif;font-size:15pt;color:#111}
.lp{max-width:1400px;padding:0;background:#fff;overflow-x:auto;border-radius:24px}
table{border-collapse:collapse;width:100%;min-width:1000px}td,th{border:1px solid #9aa;padding:8px 10px;vertical-align:top;white-space:normal;word-break:break-word}
.h1{background:#33479C;color:#fff;font-weight:700;font-size:20pt;padding:0}.h1 div{display:flex;align-items:center;gap:16px;padding:10px 16px}.h1 img.lg{height:70px;border-radius:10px}.h1 .t{flex:1;text-align:center;padding-right:86px}.h1 .t small{display:block;font-size:13pt;color:#FFDF5A}
.h2{background:#FFDF5A;font-weight:700;text-align:center;color:#33479C}.h2 a{color:#33479C}.unit{background:#fff1d6;font-weight:700;color:#b85c00;text-align:left}
th{background:#F5931E;color:#fff;font-weight:700}td.day{font-weight:700;text-align:center;background:#fff6cf;color:#33479C;width:80px}th,td.day{word-break:normal}
td a{color:#0b57d0}.new{background:#eaf7ea}.pre{white-space:pre-line}.ls{margin:4px 0 0;padding-left:20px;font-size:13pt}
"""
NAV = [('Home', '../'), ('Teaching Map', './'), ('Kids exercises', '../kids/'), ('Teachers', '../giaovien/')]
BOO = '../cambridge/assets/mascot/glasses.png'
FOOT = '''<footer class="foot"><div class="wr"><b>Anh Ngữ Peekaboo</b><span>85 Hoàng Hoa Thám, P Phú Lợi, TP HCM · Hotline <a href="tel:0888545159">0888 545 159</a></span><small>Designed and compiled by Anhngupeekaboo</small></div></footer>'''


def page(title, body, css=''):
    nav = ''.join(f'<a{' class="on"' if i == 1 else ''} href="{u}">{t}</a>' for i, (t, u) in enumerate(NAV))
    return (f'<!doctype html><html lang="en" class="cam"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{E_(title)} · Peekaboo</title><link rel="icon" href="../superkids/assets/logo-icon.png">'
            f'<link rel="stylesheet" href="../theme/cam.css?v=3">{"<style>" + css + "</style>" if css else ""}</head><body>'
            f'<header class="bar1"><div class="wr"><a class="logo" href="../"><img src="../assets/home/logo.png" alt="Peekaboo English Center" width="440" height="99"></a>'
            f'<nav aria-label="Main menu">{nav}</nav></div></header>{body}{FOOT}'
            f'<script src="../assign/assign.js" defer></script></body></html>')


def name_of(book):
    """PRE STARTERS A → Pre Starters A, TINYKIDS A → TinyKids A."""
    return re.sub(r'(?<=[a-z])kids', 'Kids', book.title())


def head(n, title, sub):
    return (f'<tr><td class=h1 colspan={n}><div><img class=lg src="{IMG}logo.jpg" alt="Peekaboo"><span class=t>{title}<small>{sub}</small></span></div></td></tr>')


def build():
    T = json.load(open(os.path.join(ROOT, 'giaovien/pnx/templates.json')))
    out = os.path.join(ROOT, 'lesson-plan'); os.makedirs(out, exist_ok=True)
    cards = {}; daylist = {}
    for i, (slug, sheet) in enumerate(LEVELS):
        spec = json.load(open(os.path.join(ROOT, 'kids/_src/levels', slug.replace('-', '_') + '.json')))
        book = spec['book']; units = T.get(book, [])
        def unit_of(d):
            a = int(d['day'].split('-')[0])
            return next((u for u in units if u['from'] <= a <= u['to']), None)
        rows, last = '', None
        days = spec['days']
        rng_all = f"Day {days[0]['day'].split('-')[0]} – {days[-1]['day'].split('-')[-1]}"
        for k, d in enumerate(days):
            hub = open(os.path.join(ROOT, 'kids', slug, 'day' + d['day'], 'index.html')).read()
            m = re.search(r'<p class="lead">(.*?)</p>', hub); words = html.unescape(m.group(1)) if m else ''
            names = [(f'Exercise {a}', b) for a, b in re.findall(r'<b>(?:Bài|Exercise <em>)(\d+)(?:</em>)?</b><span>([^<]*)</span>', hub)]
            daylist.setdefault(slug, []).append({'d': d['day'], 't': html.unescape(re.search(r'<h1[^>]*>(.*?)</h1>', hub, re.S).group(1)), 'ex': [f'{html.unescape(a)} – {html.unescape(b)}' for a, b in names]})
            u = unit_of(d); uname = spec['units'][str(d['unit'])][0]
            if uname != last:
                same = [x for x in days if spec['units'][str(x['unit'])][0] == uname]
                rng = f"DAY {same[0]['day'].split('-')[0]} – {same[-1]['day'].split('-')[-1]}"
                rows += f'<tr><td class=unit colspan=5>{E_(uname)} · {rng}</td></tr>'
                span = len(same); last = uname
                gr = E_(u['grammar']) if u and u.get('grammar') else '—'
                pr = E_(u['presentation']) if u and u.get('presentation') else '—'
                gcell = f'<td class=pre rowspan={span}>{gr}</td><td class=pre rowspan={span}>{pr}</td>'
            else:
                gcell = ''
            base = f"../kids/{slug}/day{d['day']}/"
            ls = ''.join(f'<li>{E_(b)} – {E_(n)}</li>' for b, n in names)
            rows += (f'<tr><td class=day>DAY<br>{d["day"]}</td><td><b>{E_(d["title"])}</b><br>{E_(words)}</td>{gcell}'
                     f'<td class=new><a href="{base}">Online exercises Day {d["day"]}</a><ul class=ls>{ls}</ul><a href="{base}{slug}-day{d["day"]}.pdf">PDF to print</a></td></tr>')
        body = (f'<section class="hero s"><div class="wr"><div class="txt"><span class="tag">Peekaboo Teaching Map</span><h1>{E_(name_of(book))}</h1></div><img class="boo" src="{BOO}" alt="" width="200" height="171"></div></section><div class="wr jump"><a class="pill" href="./">← All levels</a><a class="pill" href="{SHEET.format(sheet)}">Lesson plan 2027 sheet</a><a class="pill" href="../kids/{slug}/">Online exercises {E_(name_of(book))}</a></div>'
                f'<main class=frame><div class="lp"><table><colgroup><col style="width:80px"><col style="width:30%"><col style="width:17%"><col style="width:21%"><col style="width:26%"></colgroup>{head(5, "LESSON PLAN 2027", "PEEKABOO ENGLISH CENTER")}'
                f'<tr><td class=h2 colspan=5>{E_(book)} · {rng_all} · <a href="{SHEET.format(sheet)}">Sheet</a></td></tr>'
                f'<tr><th>DAY</th><th>CONTENT · VOCABULARY</th><th>GRAMMAR</th><th>PRESENTATION</th><th>WORKSHEETS UPDATE 2027</th></tr>{rows}</table></div></main>')
        open(os.path.join(out, slug + '.html'), 'w').write(page(f'{book} – Lesson plan 2027', body, CSS))
        cards[slug] = (f'<div class="c"><h3>{E_(name_of(book))}</h3><p>{rng_all}</p>'
                       f'<a class="pill solid" href="{slug}.html">Lesson plan</a><a class="pill" href="../kids/{slug}/">Online exercises</a></div>')
    json.dump(daylist, open(os.path.join(ROOT, 'office', 'days.json'), 'w'), ensure_ascii=False, separators=(',', ':'))  # trang văn phòng: chọn Day để giao
    groups = ''
    for g, pre in GROUPS:
        lv = ''.join(c for sl, c in cards.items() if sl.startswith(pre))
        groups += f'<section id="{g.lower()}" class="g"><h2>{g}</h2><div class="lv">{lv}</div></section>'
    body = ('<section class="hero"><div class="wr"><div class="txt"><span class="tag">For Peekaboo teachers</span><h1>Peekaboo <span>Teaching Map</span></h1><p class="slo">Happy teachers, happy kids!</p>'
            '<p class="chip">Lesson plan 2027 · TinyKids to Flyers</p><div class="cta"><a class="btn" href="#cap-do">Choose a level</a><a class="btn white" href="../giaovien/">Teacher portal</a></div></div>'
            f'<div class="pic"><img class="photo" src="../assets/home/hero.jpg" alt="Peekaboo students" width="1000" height="721"><img class="boo" src="{BOO}" alt="" width="200" height="171"></div></div></section>'
            f'<main class="wr body" id="cap-do"><h2 class="t">Which level are you teaching today?</h2><div class="gg">{groups}</div></main>')
    open(os.path.join(out, 'index.html'), 'w').write(page('Teaching Map', body))
    print('ok', len(LEVELS), 'levels')


if __name__ == '__main__':
    build()
