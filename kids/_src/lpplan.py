"""Bảng lesson plan đủ 30 buổi (KET, GRF KET, PET): nội dung dạy lấy từ plans.json, bài online và Mock Test lấy từ lpweb_extra / mock."""
import html, json, os, re
import mock
E = html.escape
PLANS = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'plans.json'), encoding='utf-8'))
CSS = '.lp td.gv{font-size:12.5pt}.lp td.gv b{color:#33479C}.lp .wbk{color:#b85c00;font-weight:700}'


def span(d):
    """thư mục Day → (buổi đầu, buổi cuối)"""
    m = re.search(r'-day(\d+)(?:-(\d+))?', d['dir'] or ''); a = d['n']
    return a, int(m[2]) if m and m[2] and int(m[2]) > a else d.get('to', a)


def tidy(ex):
    """tên bài trên trang PET Compact kèm nút Bắt đầu, số thứ tự và dấu ›"""
    return [(u, re.sub(r'^\d ', '', s).rstrip(' ›')) for u, s in ex if 'Bắt đầu' not in s]


def lines(L): return '<br>'.join(E(x) for x in L)


def rows(slug, name, D, single):
    """D: các Day có bài online (lpweb_extra); single: khoá chỉ một lượt 30 buổi (A1 Day 1–14, A2 Day 15–30)"""
    out, part, skip = '', None, 0
    L = PLANS[slug]
    for i, x in enumerate(L):
        p, n = x['part'], x['day']
        if p != part:
            same = [y['day'] for y in L if y['part'] == p]; skip = 0; part = p
            out += f'<tr><td class=h2 colspan=4 id="{p.lower()}">{E(name[:-1] + p)} · DAY {same[0]} – {same[-1]}</td></tr>'
        les, sb = x.get('lesson', []), x.get('sb', [])
        if les and re.match(r'(UNIT|HANDOUT) ?\d*', les[0]) and sb:
            out += f'<tr><td class=unit colspan=4>{E(" ".join(les))}</td></tr>'; les = []
        body = (f'<b class=st>{E(les[0])}</b>' + lines(les[1:]) if les else '')
        if sb: body += ('<br>' if les[1:] else '') + (f'📖 {lines(sb)}' if les else lines(sb))
        if x.get('wb'): body += f'<br><span class=wbk>✏️ Homework:</span> {lines(x["wb"])}'
        gv = '<br>'.join(f'<b>{t}</b><br>{lines(x[k])}' if x.get('voc') else lines(x[k]) for k, t in (('voc', 'Vocabulary'), ('gr', 'Grammar')) if x.get(k))
        cell = ''
        if skip: skip -= 1
        else:
            here = [d for d in D if d['dir'] and (single or d['p'].lower().endswith(p.lower())) and d['n'] == n]
            last = max([span(d)[1] for d in here] or [n])
            size = max(1, sum(1 for y in L if y['part'] == p and n <= y['day'] <= last)); skip = size - 1
            # một ô bài tập cho cả cụm buổi: hàng tiêu đề Unit không được nằm giữa cụm
            for y in L[i + 1:i + size]:
                if y.get('lesson') and re.match(r'(UNIT|HANDOUT) ?\d*', y['lesson'][0]) and y.get('sb'): raise SystemExit(f'{slug} Day {n}: Unit mới nằm giữa cụm bài')
            t = mock.links(slug, n)
            for d in here:
                a, b = span(d)
                t += ('<p><b>⚠️ Send only after the class has done the test.</b></p>' if mock.links(slug, n) else '') \
                    + f'<a class=full href="../{d["dir"]}/" target=_blank rel=noopener>📂 Worksheets Day {a}{f"–{b}" if b > a else ""}</a><ol class=ls>' \
                    + ''.join(f'<li><a href="../{d["dir"]}/{u}" target=_blank rel=noopener>{E(s)}</a></li>' for u, s in tidy(d['ex'])) + '</ol>'
            # đề của các buổi sau trong cùng cụm bài
            t += ''.join(mock.links(slug, y['day']) for y in L[i + 1:i + size])
            cell = f'<td rowspan={size}>{t or "–"}</td>'
        out += f'<tr><td class=day>DAY<br>{n}</td><td>{body or "–"}</td><td class=gv>{gv or "–"}</td>{cell}</tr>'
    return out
