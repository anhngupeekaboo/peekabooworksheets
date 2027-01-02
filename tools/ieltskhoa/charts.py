"""Các hình Task 1 ngoài biểu đồ tròn và cột đơn: bảng số, cột nhóm, đường, quy trình, hai hình.
  table: cols, rows [[tên, số…]…] · gbar/line: x [nhãn trục], series [[tên, [số…]]…], unit · flow: steps [[emoji, chữ]…] · multi: charts [hình…]
Dùng chung cho trang online và trang in (pr=True: chữ đen, nét khác nhau để in trắng đen vẫn phân biệt được)."""
import html, math
e = html.escape
HUE = ['#257de0', '#f47230', '#00936f', '#b87a00', '#c93b7d']
DASH = ['', '7 5', '2 4', '12 4 2 4', '16 6']

def nice(m):
    s = 10 ** math.floor(math.log10(m)); return next(k * s for k in (1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10) if k * s >= m)
def num(v): return e(v) if isinstance(v, str) else f'{v:,}' if isinstance(v, int) else f'{v:g}'

def alt(c):
    k = c['kind']
    if k == 'table': return c['title'] + ': ' + '; '.join(f'{r[0]} ' + ', '.join(f'{x} {num(v)}' for x, v in zip(c['cols'], r[1:])) for r in c['rows'])
    if k in ('line', 'gbar'): return c['title'] + ': ' + '; '.join(f'{n} ' + ', '.join(f'{x} {num(v)}' for x, v in zip(c['x'], vs)) for n, vs in c['series'])
    return c['title'] + ': ' + ', '.join(t for _, t in c.get('steps', []))

def legend(c, pr):
    HUE = ['#222', '#666', '#222', '#666', '#222'] if pr else globals()['HUE']
    return '<ul class="lg">' + ''.join(f'<li><svg viewBox="0 0 34 14" width="34" height="14">' + (f'<path d="M1 7H33" stroke="{HUE[i]}" stroke-width="3.5" stroke-dasharray="{DASH[i]}"/>' if c['kind'] == 'line' else f'<rect x="4" width="26" height="14" rx="3" fill="{HUE[i]}" fill-opacity="{[1, .45, .75, .25][i] if pr else 1}"/>') + f'</svg>{e(n)}</li>' for i, (n, _) in enumerate(c['series'])) + '</ul>'

def plot(c, pr):
    W, H, L, B, T, R = 560, 300, 46, 34, 14, 14; X, S = c['x'], c['series']; u = c.get('unit', '%'); f = 14
    mx = nice(max(v for _, vs in S for v in vs) * 1.02); y = lambda v: T + (H - T - B) * (1 - v / mx); n = 5 if mx / 5 == int(mx / 5) else 4
    if pr: HUE = ['#222', '#666', '#222', '#666', '#222']   # bản in: chỉ dùng đen, xám và nét khác nhau
    else: HUE = globals()['HUE']
    s = ''.join(f'<path d="M{L} {y(mx*i/n):.1f}H{W-R}" stroke="#d9d3c0"/><text x="{L-7}" y="{y(mx*i/n)+5:.1f}" text-anchor="end" font-size="{f}" fill="#555">{num(int(mx*i/n) if mx*i/n == int(mx*i/n) else mx*i/n)}{u if u == "%" else ""}</text>' for i in range(n + 1))
    if c['kind'] == 'line':
        px = lambda i: L + 26 + (W - L - R - 60) * i / (len(X) - 1)
        for i, x in enumerate(X): s += f'<text x="{px(i):.1f}" y="{H-9}" text-anchor="middle" font-size="{f}">{e(str(x))}</text>'
        for i, (nm, vs) in enumerate(S):
            s += f'<path d="M' + 'L'.join(f'{px(j):.1f} {y(v):.1f}' for j, v in enumerate(vs)) + f'" fill="none" stroke="{HUE[i]}" stroke-width="3.5" stroke-linejoin="round" stroke-dasharray="{DASH[i]}"/>'
            for j, v in enumerate(vs):
                up = all(v >= o[j] for _, o in S)   # số trên đường cao nhất ghi phía trên, còn lại phía dưới
                s += f'<g class="mk"><title>{e(nm)}, {e(str(X[j]))}: {num(v)}{e(u)}</title><circle cx="{px(j):.1f}" cy="{y(v):.1f}" r="5.5" fill="{HUE[i]}" stroke="#fff" stroke-width="2"/>' + (f'<text x="{px(j):.1f}" y="{y(v)-11 if up else y(v)+20:.1f}" text-anchor="middle" font-size="{f}" font-weight="700" stroke="#fff" stroke-width="4" paint-order="stroke">{num(v)}</text>' if c.get('labels', len(S) < 3) else '') + '</g>'
    else:
        g = (W - L - R) / len(X); w = min(46, g * .8 / len(S))
        for j, x in enumerate(X):
            a = L + g * j + (g - w * len(S)) / 2
            s += f'<text x="{L+g*(j+.5):.1f}" y="{H-9}" text-anchor="middle" font-size="{f}">{e(str(x))}</text>'
            for i, (nm, vs) in enumerate(S):
                v = vs[j]; s += f'<g class="mk"><title>{e(nm)}, {e(str(x))}: {num(v)}{e(u)}</title><rect x="{a+w*i+1:.1f}" y="{y(v):.1f}" width="{w-2:.1f}" height="{max(0, H-B-y(v)):.1f}" rx="3" fill="{HUE[i]}" fill-opacity="{[1, .45, .75, .25][i] if pr else 1}"' + (' stroke="#333"' if pr else '') + f'/><text x="{a+w*(i+.5):.1f}" y="{y(v)-5:.1f}" text-anchor="middle" font-size="{f if w > 26 else 12}" font-weight="700">{num(v)}</text></g>'
    s += f'<path d="M{L} {H-B}H{W-R}" stroke="#555" stroke-width="1.5"/>'
    return f'<svg class="plt" viewBox="0 0 {W} {H}" role="img" aria-label="{e(alt(c))}">{s}</svg>' + (legend(c, pr) if len(S) > 1 else '')

def hplot(c, pr):
    """cột nhóm nằm ngang, cho hình có hơn 6 nhóm (nhãn dài không chồng nhau)"""
    X, S = c['x'], c['series']; u = c.get('unit', '%'); HUE = ['#222', '#666', '#222', '#666'] if pr else globals()['HUE']
    W, L, R, bh = 560, 124, 44, 15; rh = bh * len(S) + 12; H = rh * len(X) + 8; mx = nice(max(v for _, vs in S for v in vs)); w = lambda v: (W - L - R) * v / mx; s = ''
    for j, x in enumerate(X):
        y = 4 + rh * j; s += f'<text x="{L-9}" y="{y+rh/2+5:.1f}" text-anchor="end" font-size="15">{e(str(x))}</text>'
        for i, (nm, vs) in enumerate(S):
            v = vs[j]; t = y + 6 + bh * i
            s += f'<g class="mk"><title>{e(nm)}, {e(str(x))}: {num(v)}{e(u)}</title><rect x="{L}" y="{t+.5:.1f}" width="{max(1, w(v)):.1f}" height="{bh-1}" rx="3" fill="{HUE[i]}" fill-opacity="{[1, .45, .75, .25][i] if pr else 1}"' + (' stroke="#333"' if pr else '') + f'/><text x="{L+w(v)+6:.1f}" y="{t+12:.1f}" font-size="13" font-weight="700">{num(v)}</text></g>'
    s += f'<path d="M{L} 2V{H-2}" stroke="#555" stroke-width="1.5"/>'
    return f'<svg class="plt" viewBox="0 0 {W} {H}" role="img" aria-label="{e(alt(c))}">{s}</svg>' + (legend(c, pr) if len(S) > 1 else '')

def extra(c, pr=False):
    """phần thân của hình, hoặc None nếu là pie / bar"""
    k = c['kind']
    if k == 'table':
        return ('<table class="dt3"><thead><tr><td></td>' + ''.join(f'<th>{e(str(x))}</th>' for x in c['cols']) + '</tr></thead><tbody>'
                + ''.join(f'<tr><th>{e(r[0])}</th>' + ''.join(f'<td>{num(v)}</td>' for v in r[1:]) + '</tr>' for r in c['rows']) + '</tbody></table>')
    if k == 'gbar' and len(c['x']) > 6: return hplot(c, pr)
    if k in ('line', 'gbar'): return plot(c, pr)
    if k == 'maps': return '<div class="mps">' + ''.join(f'<figure><figcaption>{e(str(t))}</figcaption>{g}</figure>' for t, g in c['maps']) + '</div>'
    if k == 'flow': return '<ol class="pfl">' + ''.join(f'<li><b>{i}</b><i>{ic}</i><span>{e(t)}</span></li>' for i, (ic, t) in enumerate(c['steps'], 1)) + '</ol>'
