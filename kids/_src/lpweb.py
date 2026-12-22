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
MASC = ['m-glasses', 'm-wow', 'm-hat', 'm-search', 'm-headphones', 'm-laugh', 'm-giggle', 'm-sleepy']
IMG = '../lesson-plan-themes/img/'
CSS = """body{margin:0;background:#f3f3f3;font-family:'Times New Roman',Times,serif;font-size:15pt;color:#111}
.nav{font:600 14px system-ui;padding:8px 14px;background:#33479C;display:flex;gap:14px;flex-wrap:wrap;position:sticky;top:0;z-index:9}.nav a{color:#FFDF5A;text-decoration:none}
.wrap{max-width:1400px;margin:16px auto;background:#fff;box-shadow:0 1px 4px #0002;overflow-x:auto}
table{border-collapse:collapse;width:100%;min-width:1000px}td,th{border:1px solid #9aa;padding:8px 10px;vertical-align:top;white-space:normal;word-break:break-word}
.h1{background:#33479C;color:#fff;font-weight:700;font-size:20pt;padding:0}.h1 div{display:flex;align-items:center;gap:16px;padding:10px 16px}.h1 img.lg{height:70px;border-radius:10px}.h1 .t{flex:1;text-align:center}.h1 .t small{display:block;font-size:13pt;color:#FFDF5A}.h1 img.m{height:86px;margin:-6px 0 -14px}
.h2{background:#FFDF5A;font-weight:700;text-align:center;color:#33479C}.h2 a{color:#33479C}.unit{background:#fff1d6;font-weight:700;color:#b85c00;text-align:left}
th{background:#F5931E;color:#fff;font-weight:700}td.day{font-weight:700;text-align:center;background:#fff6cf;color:#33479C;width:80px}
a{color:#0b57d0}.new{background:#eaf7ea}.pre{white-space:pre-line}.ls{margin:4px 0 0;padding-left:20px;font-size:13pt}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;padding:16px}.grid a{display:block;border:2px solid #FFDF5A;border-radius:12px;padding:12px 14px;text-decoration:none;color:#33479C;font-weight:700;background:#fffbe8}.grid a small{display:block;color:#555;font-weight:400;font-size:12pt}
@media print{.nav{display:none}.wrap{box-shadow:none;margin:0}}"""


def page(title, body):
    return (f'<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{E_(title)} · Peekaboo</title><link rel="icon" href="../superkids/assets/logo-icon.png"><style>{CSS}</style></head><body>{body}'
            f'<script src="../assign/assign.js" defer></script></body></html>')


def head(n, title, sub, masc):
    return (f'<tr><td class=h1 colspan={n}><div><img class=lg src="{IMG}logo.jpg" alt="Peekaboo"><span class=t>{title}<small>{sub}</small></span>'
            f'<img class=m src="{IMG}{masc}.png" alt=""></div></td></tr>')


def build():
    T = json.load(open(os.path.join(ROOT, 'giaovien/pnx/templates.json')))
    out = os.path.join(ROOT, 'lesson-plan'); os.makedirs(out, exist_ok=True)
    cards = ''
    for i, (slug, sheet) in enumerate(LEVELS):
        spec = json.load(open(os.path.join(ROOT, 'kids/_src/levels', slug.replace('-', '_') + '.json')))
        book = spec['book']; units = T.get(book, [])
        def unit_of(d):
            a = int(d['day'].split('-')[0])
            return next((u for u in units if u['from'] <= a <= u['to']), None)
        rows, last = '', None
        days = spec['days']
        for k, d in enumerate(days):
            hub = open(os.path.join(ROOT, 'kids', slug, 'day' + d['day'], 'index.html')).read()
            m = re.search(r'<p class="lead">(.*?)</p>', hub); words = html.unescape(m.group(1)) if m else ''
            names = [(f'Exercise {a}', b) for a, b in re.findall(r'<b>(?:Bài|Exercise <em>)(\d+)(?:</em>)?</b><span>([^<]*)</span>', hub)]
            u = unit_of(d); uname = spec['units'][str(d['unit'])][0]
            if uname != last:
                same = [x for x in days if spec['units'][str(x['unit'])][0] == uname]
                rng = f"DAY {same[0]['day'].split('-')[0]} – {same[-1]['day'].split('-')[-1]}"
                rows += f'<tr><td class=unit colspan=5>📚 {E_(uname)} · {rng}</td></tr>'
                span = len(same); last = uname
                gr = E_(u['grammar']) if u and u.get('grammar') else '—'
                pr = E_(u['presentation']) if u and u.get('presentation') else '—'
                gcell = f'<td class=pre rowspan={span}>{gr}</td><td class=pre rowspan={span}>{pr}</td>'
            else:
                gcell = ''
            base = f"../kids/{slug}/day{d['day']}/"
            ls = ''.join(f'<li>{E_(b)} – {E_(n)}</li>' for b, n in names)
            rows += (f'<tr><td class=day>DAY<br>{d["day"]}</td><td><b>{d.get("emoji", "")} {E_(d["title"])}</b><br>{E_(words)}</td>{gcell}'
                     f'<td class=new>🌐 <a href="{base}">Bài online Day {d["day"]}</a><ul class=ls>{ls}</ul>📄 <a href="{base}{slug}-day{d["day"]}.pdf">PDF in</a></td></tr>')
        masc = MASC[i % len(MASC)]
        body = (f'<div class=nav><a href="./">← Tất cả cấp độ</a><a href="{SHEET.format(sheet)}">📗 Sheet Lesson plan 2027</a><a href="../kids/{slug}/">🌐 Bài tập online {E_(book)}</a></div>'
                f'<div class=wrap><table><colgroup><col style="width:80px"><col style="width:30%"><col style="width:17%"><col style="width:21%"><col style="width:26%"></colgroup>{head(5, "LESSON PLAN 2027", "PEEKABOO ENGLISH CENTER", masc)}'
                f'<tr><td class=h2 colspan=5>{E_(book)} · {len(days)} buổi có bài tập · <a href="{SHEET.format(sheet)}">📗 Sheet</a></td></tr>'
                f'<tr><th>DAY</th><th>NỘI DUNG · VOCABULARY</th><th>GRAMMAR</th><th>PRESENTATION</th><th>WORKSHEETS UPDATE 2027</th></tr>{rows}</table></div>')
        open(os.path.join(out, slug + '.html'), 'w').write(page(f'{book} – Lesson plan 2027', body))
        cards += f'<a href="{slug}.html">{E_(book)}<small>{len(days)} buổi · ' + E_(', '.join(dict.fromkeys(v[0].split(': ', 1)[-1] for v in spec['units'].values()))[:80]) + '</small></a>'
    body = (f'<div class=wrap><table>{head(1, "LESSON PLAN 2027", "PEEKABOO ENGLISH CENTER · Chọn cấp độ", "m-wow")}'
            f'<tr><td style="padding:0"><div class=grid>{cards}</div></td></tr></table></div>')
    open(os.path.join(out, 'index.html'), 'w').write(page('Lesson plan 2027', body))
    print('ok', len(LEVELS), 'levels')


if __name__ == '__main__':
    build()
