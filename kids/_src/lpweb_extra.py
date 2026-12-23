"""Trang lesson plan cho các cấp chưa có lesson plan web (GRF, KET, PET, Flyers C):
bài tập theo Day (lấy từ trang Day đã có trên web) + video mẫu Speaking và script (file video-scripts-*.json).
Không đọc file lesson plan gốc (có mật khẩu mock test / tài khoản), chỉ dùng nội dung đã công khai trên web.
Chạy: python3 lpweb_extra.py <thư mục chứa video-scripts-*.json>"""
import glob, html, json, os, re, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
E = html.escape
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
    ('grf-ket-a', 'GRF KET A', ['grf-ket-a1', 'grf-ket-a2', 'grf-ket-a3'], 'GRF KET A', 'KET'),
    ('grf-ket-b', 'GRF KET B', ['grf-ket-b1', 'grf-ket-b2', 'grf-ket-b3'], 'GRF KET B', 'KET'),
    ('grf-ket-c', 'GRF KET C', ['grf-ket-c1', 'grf-ket-c2', 'grf-ket-c3'], 'GRF KET C', 'KET'),
    ('pet-a', 'PET A', [], 'PET A', 'PET'),
]
BG = {'GRF': '#E6F4EA', 'KET': '#FDE7EF', 'PET': '#E3F2FB'}
GROUPS = [('GRF', 'GRF · Flyers C'), ('KET', 'KET'), ('PET', 'PET')]


def strip(s): return re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()


def days_of(prefixes):
    out = []
    for p in prefixes:
        for d in glob.glob(os.path.join(ROOT, p + '-day*')):
            n = os.path.basename(d); f = os.path.join(d, 'index.html')
            if not os.path.exists(f) or not re.match(re.escape(p) + r'-day\d', n): continue
            s = open(f, encoding='utf-8').read()
            h1 = strip((re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S) or [None, n])[1])
            ex = []
            for a, t in re.findall(r'<a[^>]+href="(bai-\d+/)"[^>]*>(.*?)</a>', s, re.S):
                t = strip(t)
                if t and (a, t) not in ex: ex.append((a, t))
            m = re.match(r'.*-day(\d+)', n); unit = p.split('-')[-1].upper() if re.search(r'[abc]\d$', p) else ''
            out.append({'dir': n, 'n': int(m.group(1)), 'h1': h1, 'ex': ex, 'unit': unit, 'p': p})
    return sorted(out, key=lambda x: (x['p'], x['n'], x['dir']))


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
    return out


def page(slug, name, D, VV):
    rows = ''
    last = None
    for d in D:
        if d['unit'] and d['unit'] != last:
            rows += f'<tr><td class=unit colspan=3>{E(name)} · {E(d["unit"])}</td></tr>'; last = d['unit']
        ex = ''.join(f'<li><a href="../{d["dir"]}/{a}" target=_blank rel=noopener>{E(t)}</a></li>' for a, t in d['ex'])
        rows += (f'<tr><td class=day>{E(d["h1"].split("·")[0].replace("Day", "DAY").strip())}</td><td>{E(d["h1"])}</td>'
                 f'<td><a class=full href="../{d["dir"]}/" target=_blank rel=noopener>📂 Open Day page</a><ol class=ls>{ex}</ol></td></tr>')
    if not rows: rows = '<tr><td colspan=3><p>Online exercises for this level are being added.</p></td></tr>'
    vrows, lastu = '', None
    for i, v in enumerate(VV, 1):
        if v['unit'] != lastu:
            vrows += f'<tr><td class=unit colspan=3>{E(name)} · {E(v["unit"])}</td></tr>'; lastu = v['unit']
        sc = ''.join(f'<li><b>{E(l.get("speaker", ""))}:</b> {E(l.get("text", ""))}</li>' for l in v['lines'])
        links = f'<a class=vd href="{E(v["url"])}" target=_blank rel=noopener>▶ Video</a>' + (f'<a class=vd href="{E(v["slide"])}" target=_blank rel=noopener>🎞 Slide</a>' if v['slide'] else '')
        vrows += (f'<tr id="v{i}"><td class=day>{E(v["unit"])}</td><td><b class=st>{E(v["title"])}</b>{links}</td>'
                  f'<td><details><summary>📄 Script ({len(v["lines"])} lines)</summary><ol class="sc rp">{sc}</ol></details></td></tr>')
    if not vrows: vrows = '<tr><td colspan=3><p>Sample videos for this level are being added.</p></td></tr>'
    tpl = open(os.path.join(ROOT, 'lesson-plan', 'flyers-a.html'), encoding='utf-8').read()
    head = tpl[:tpl.index('<main class=frame>')]
    head = head.replace('<title>FLYERS A – Lesson plan', f'<title>{E(name.upper())} – Lesson plan').replace('<h1>Flyers A</h1>', f'<h1>{E(name)}</h1>')
    head = re.sub(r'<a class="pill" href="../kids/flyers-a/">[^<]*</a>', '', head)
    head = head.replace('</style>', 'details summary{cursor:pointer;font-size:12pt;font-weight:700;color:#b85c00}</style>')
    foot = tpl[tpl.index('</table></div></main>') + len('</table></div></main>'):]
    sub = f'{len(D)} Days online · {len(VV)} sample videos'
    return (head + '<main class=frame><div class="lp"><table>'
            f'<tr><td class=h1 colspan=3><div><img class=lg src="../superkids/assets/logo-icon.png" alt=""><span class=t>{E(name.upper())} – LESSON PLAN<small>{sub}</small></span></div></td></tr>'
            '<tr><td class=h2 colspan=3>ONLINE EXERCISES BY DAY</td></tr><tr><th>DAY</th><th>CONTENT</th><th>WORKSHEETS</th></tr>' + rows +
            '<tr><td class=h2 colspan=3 id="speaking">SPEAKING · SAMPLE VIDEOS</td></tr><tr><th>UNIT</th><th>PART · VIDEO</th><th>SCRIPT</th></tr>' + vrows +
            '</table></div></main>' + foot)


def build(src):
    V = videos(src); cards = {}
    for slug, name, pre, lv, grp in LEVELS:
        D = days_of(pre); VV = [v for v in V if v['lv'] == lv]
        open(os.path.join(ROOT, 'lesson-plan', slug + '.html'), 'w', encoding='utf-8').write(page(slug, name, D, VV))
        cards.setdefault(grp, []).append(f'<div class="c"><h3>{E(name)}</h3><p>{(str(len(D)) + " Days · ") if D else ""}{len(VV)} sample videos</p><a class="pill solid" href="{slug}.html">Lesson plan</a></div>')
        print(slug, len(D), 'days', len(VV), 'videos')
    ip = os.path.join(ROOT, 'lesson-plan', 'index.html'); s = open(ip, encoding='utf-8').read()
    s = re.sub(r'<!--extra-->.*?<!--/extra-->', '', s, flags=re.S)
    blk = '<!--extra-->' + ''.join(f'<section class="g" style="background:{BG[g]}"><h2>{E(t)}</h2><div class="lv">{"".join(cards.get(g, []))}</div></section>' for g, t in GROUPS) + '<!--/extra-->'
    i = s.index('</div><h2 class="t">Practice for students'); s = s[:i] + blk + s[i:]
    open(ip, 'w', encoding='utf-8').write(s)


if __name__ == '__main__':
    build(sys.argv[1] if len(sys.argv) > 1 else '/mnt/project-files/kids-posters/scripts')
