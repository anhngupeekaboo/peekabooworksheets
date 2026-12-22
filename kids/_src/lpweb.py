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
# nhóm cấp: tên, tiền tố slug, màu, mascot (theme/img)
GROUPS = [('Kids', ('tinykids', 'smartkids', 'superkids'), '#D9600C', 'laugh'), ('Starters', ('pre-starters', 'starters'), '#C93A50', 'cheer'),
          ('Movers', ('movers',), '#1476A3', 'glasses'), ('Flyers', ('flyers',), '#27853F', 'music')]
POSES = ['laugh', 'cheer', 'glasses', 'idea', 'music', 'read', 'english', 'write']
IMG = '../lesson-plan-themes/img/'
CSS = """body{font-weight:400;line-height:normal;font-family:'Times New Roman',Times,serif;font-size:15pt;color:#111}
.wrap.lp{max-width:1400px;padding:0;background:#fff;overflow-x:auto;border-radius:18px}
table{border-collapse:collapse;width:100%;min-width:1000px}td,th{border:1px solid #9aa;padding:8px 10px;vertical-align:top;white-space:normal;word-break:break-word}
.h1{background:#33479C;color:#fff;font-weight:700;font-size:20pt;padding:0}.h1 div{display:flex;align-items:center;gap:16px;padding:10px 16px}.h1 img.lg{height:70px;border-radius:10px}.h1 .t{flex:1;text-align:center}.h1 .t small{display:block;font-size:13pt;color:#FFDF5A}.h1 img.m{height:86px;margin:-6px 0 -14px}
.h2{background:#FFDF5A;font-weight:700;text-align:center;color:#33479C}.h2 a{color:#33479C}.unit{background:#fff1d6;font-weight:700;color:#b85c00;text-align:left}
th{background:#F5931E;color:#fff;font-weight:700}td.day{font-weight:700;text-align:center;background:#fff6cf;color:#33479C;width:80px}th,td.day{word-break:normal}
td a{color:#0b57d0}.new{background:#eaf7ea}.pre{white-space:pre-line}.ls{margin:4px 0 0;padding-left:20px;font-size:13pt}
@media print{.hd,.tabs{display:none}}"""
TABS = [('Lesson plan', './', '#F7921D'), ('Bài tập', '../kids/', '#E2475F'), ('SuperKids', '../superkids/', '#2E9E4F'), ('Giáo viên', '../giaovien/', '#7A4BC2')]


def page(title, body, css=''):
    tabs = ''.join(f'<a{" class=on" if i == 0 else ""} style="--c:{c}" href="{u}">{t}</a>' for i, (t, u, c) in enumerate(TABS))
    return (f'<!doctype html><html lang="vi" class="pkt pkt-lp" data-boo="write"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{E_(title)} · Peekaboo</title><link rel="icon" href="../superkids/assets/logo-icon.png">'
            f'<link rel="stylesheet" href="../theme/theme.css?v=1"><link rel="stylesheet" href="../theme/lesson.css?v=1">{"<style>" + css + "</style>" if css else ""}</head><body>'
            f'<header class="hd"><div class="wrap"><a class="logo" href="./"><img src="../assets/home/logo.png" alt="Peekaboo English Center" width="440" height="99"></a>'
            f'<p class="slogan">Mỗi ngày học tiếng Anh là một niềm vui</p></div></header>'
            f'<nav class="tabs" aria-label="Menu chính"><div class="wrap">{tabs}<div class="peek" aria-hidden="true"><img src="../theme/img/glasses.webp" alt=""><img src="../theme/img/laugh.webp" alt=""><img src="../theme/img/cheer.webp" alt=""></div></div></nav>'
            f'{body}<script src="../assign/assign.js" defer></script><script src="../theme/theme.js?v=1"></script></body></html>')


def head(n, title, sub, pose):
    return (f'<tr><td class=h1 colspan={n}><div><img class=lg src="{IMG}logo.jpg" alt="Peekaboo"><span class=t>{title}<small>{sub}</small></span>'
            f'<img class=m src="../theme/img/{pose}.webp" alt=""></div></td></tr>')


def topics(units, limit=80):
    """Tên các chủ đề, dừng ở chủ đề trọn vẹn cuối cùng vừa trong limit ký tự."""
    names = list(dict.fromkeys(v[0].split(': ', 1)[-1].lower() for v in units.values())); out = names[0].capitalize()
    for n in names[1:]:
        if len(out) + len(n) + 2 > limit: return out + '…'
        out += ', ' + n
    return out


def build():
    T = json.load(open(os.path.join(ROOT, 'giaovien/pnx/templates.json')))
    out = os.path.join(ROOT, 'lesson-plan'); os.makedirs(out, exist_ok=True)
    cards = {}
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
            names = re.findall(r'<b>(Bài \d+)</b><span>([^<]*)</span>', hub)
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
        pose = POSES[i % len(POSES)]
        body = (f'<div class="wrap jump"><a href="./">← Tất cả cấp độ</a><a href="{SHEET.format(sheet)}">📗 Sheet Lesson plan 2027</a><a href="../kids/{slug}/">🌐 Bài tập online {E_(book)}</a></div>'
                f'<main class=frame><div class="wrap lp"><table><colgroup><col style="width:80px"><col style="width:30%"><col style="width:17%"><col style="width:21%"><col style="width:26%"></colgroup>{head(5, "LESSON PLAN 2027", "PEEKABOO ENGLISH CENTER", pose)}'
                f'<tr><td class=h2 colspan=5>{E_(book)} · {len(days)} buổi có bài tập · <a href="{SHEET.format(sheet)}">📗 Sheet</a></td></tr>'
                f'<tr><th>DAY</th><th>NỘI DUNG · VOCABULARY</th><th>GRAMMAR</th><th>PRESENTATION</th><th>WORKSHEETS UPDATE 2027</th></tr>{rows}</table></div></main>')
        open(os.path.join(out, slug + '.html'), 'w').write(page(f'{book} – Lesson plan 2027', body, CSS))
        cards[slug] = (f'<article class="lv"><h3>{E_(book)}<small>{len(days)} buổi</small></h3><p>{E_(topics(spec["units"]))}</p>'
                       f'<a class="pill solid" href="{slug}.html">Lesson plan</a><a class="pill" href="../kids/{slug}/">Bài tập online</a></article>')
    panels = jumps = ''
    for g, pre, color, pose in GROUPS:
        gid = g.lower()
        jumps += f'<a href="#{gid}" style="--c:{color}"><b>{g}</b><img src="../theme/img/{pose}.webp" alt=""></a>'
        lv = [c for sl, c in cards.items() if sl.startswith(pre)]
        if len(lv) % 3 == 2: lv.append(f'<img class="fill{"" if len(lv) % 2 else " wide"}" src="../theme/img/{pose}.webp" alt="">')   # mascot lấp ô trống cuối hàng
        panels += f'<section id="{gid}" class="panel" style="--c:{color}"><h2>{g}</h2><div class="levels">{"".join(lv)}</div></section>'
    body = ('<section class="hero"><div class="wrap"><div class="txt"><h1>Lesson plan 2027</h1><p class="chip">Từ TinyKids đến Flyers</p>'
            '<p class="lead">Chọn cấp độ để xem giáo án từng buổi, bài tập online và PDF in cho lớp.</p></div>'
            '<img class="kids" src="../theme/img/kids.webp" alt="Hai bạn học sinh Peekaboo và gấu tốt nghiệp" width="796" height="991"></div><div class="hill" aria-hidden="true"></div></section>'
            f'<main class="field"><div class="wrap"><div class="tiles">{jumps}</div>{panels}</div></main>')
    open(os.path.join(out, 'index.html'), 'w').write(page('Lesson plan 2027', body))
    print('ok', len(LEVELS), 'levels')


if __name__ == '__main__':
    build()
