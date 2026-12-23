"""Bộ phận của mascot Boo: thân, mắt, miệng, tay, đồ vật. Toạ độ theo sticker Boo gốc: thân x 14..248, y 13..240, tâm x = 132.
Tay: dáng tay thuôn, có khuỷu, liền vào thân (không viền ở vai), bàn tay ngón tròn ngắn ôm lấy đồ vật."""
import math
Y, F, L, G, GD, P, O = '#FDCD02', '#FDEE86', '#C98F0E', '#3F8206', '#2F6B0A', '#FBBE92', '#FF8B45'
RED, REDD, NAVY, NAVYD, ORG, ORGD, PINK, SKY, SKYD, GRN, GRND, W = '#FB6B74', '#D94452', '#32469D', '#25367F', '#FF9A1F', '#DB7208', '#FF7D8C', '#7CC8F2', '#3E97CC', '#6DBE45', '#3F8F2A', '#fff'
BODY = 'M14 213C18 168 29 106 51 59Q40 50 37 41Q35 31 46 32Q58 35 67 33Q95 13 132 13Q169 13 197 33Q206 35 218 32Q229 31 227 41Q224 50 213 59C235 106 246 168 250 213Q250 219 240 222Q132 252 24 222Q14 219 14 213Z'
BELLY = 'M38 226C42 180 50 110 64 77Q80 40 132 40Q184 40 200 77C214 110 222 180 226 226Q132 250 38 226Z'

FONT = "'Baloo 2','Arial Rounded MT Bold',Arial,sans-serif"


def n(v): return ('%.1f' % v).rstrip('0').rstrip('.')
def path(d, f='none', s='none', w=0, x=''): return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {x}/>'
def line(d, s=G, w=6.5): return path(d, 'none', s, w)
def ell(x, y, a, b, f, r=0, s='none', w=0): return f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{f}" stroke="{s}" stroke-width="{w}"' + (f' transform="rotate({r} {x} {y})"' if r else '') + '/>'
def rect(x, y, w, h, r, f, s='none', sw=0): return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}" stroke="{s}" stroke-width="{sw}"/>'
def at(x, y, r, *a, s=1, c=''): return f'<g transform="translate({x} {y}) rotate({r}) scale({s})"><g class="{c}">{"".join(a)}</g></g>'
def flip(*a): return f'<g transform="translate(264 0) scale(-1 1)">{"".join(a)}</g>'
def text(x, y, t, c, z=30, r=0): return f'<text x="{x}" y="{y}" text-anchor="middle" font-family="{FONT}" font-weight="800" font-size="{z}" fill="{c}" transform="rotate({r} {x} {y})">{t}</text>'


# ---------- mắt (tâm 91 và 173, y 104) ----------
def two(f): return f'<g class="ey">{f(91)}{f(173)}</g>'
def e_open(dx=0, dy=0, r=14): return two(lambda x: ell(x, 104, 25, 26, W) + ell(x + dx, 104 + dy, r, r + 1, G) + ell(x + dx + 5, 99 + dy, 4.6, 4.6, W) + ell(x + dx - 4, 110 + dy, 2.2, 2.2, W))
def e_shine(dx=0, dy=0): return two(lambda x: ell(x, 104, 26, 27, G) + ell(x - 8 + dx, 95 + dy, 10.5, 11, W) + ell(x + 11 + dx, 105 + dy, 6, 6, W) + ell(x - 1 + dx, 118 + dy, 5.5, 5, W))
def e_happy(): return two(lambda x: line(f'M{x-20} 110Q{x} 84 {x+20} 110', G, 7))
def e_closed(): return two(lambda x: line(f'M{x-19} 101Q{x} 120 {x+19} 101', G, 7))
def e_tight(): return line('M74 92L108 104L76 118', G, 7) + line('M190 92L156 104L188 118', G, 7)
def e_wink(): return '<g class="ey">' + ell(91, 104, 25, 26, W) + ell(93, 104, 14, 15, G) + ell(98, 99, 4.6, 4.6, W) + '</g>' + line('M190 91L156 104L188 118', G, 7)
def heart(x, y, s=1, c=RED, r=0, b='none'): return f'<path transform="translate({x} {y}) rotate({r}) scale({s})" d="M0 16C-26 0-20-20-8-18Q-1-17 0-9Q1-17 8-18C20-20 26 0 0 16Z" fill="{c}" stroke="{b}" stroke-width="3" stroke-linejoin="round"/>'
def star4(x, y, s=1, c='#FFC21A', b=ORG): return f'<path transform="translate({x} {y}) scale({s})" d="M0-17Q3-3 15 0Q3 3 0 17Q-3 3-15 0Q-3-3 0-17Z" fill="{c}" stroke="{b}" stroke-width="2" stroke-linejoin="round"/>'
def star5(x, y, s=1, c='#FFC21A', b=ORGD, r=0):
    p = ' '.join(f'{n(math.sin(i*math.pi/5)*(16 if i%2==0 else 7.8))},{n(-math.cos(i*math.pi/5)*(16 if i%2==0 else 7.8))}' for i in range(10))
    return f'<polygon transform="translate({x} {y}) rotate({r}) scale({s})" points="{p}" fill="{c}" stroke="{b}" stroke-width="3" stroke-linejoin="round"/>'
def e_heart(): return two(lambda x: heart(x, 105, 1.45, '#F04A50'))
def e_star(): return two(lambda x: ell(x, 104, 25, 26, G) + star4(x, 104, 1.05, '#FFD21A', '#FFD21A'))
def e_sad(): return e_shine(0, -2) + line('M66 76Q78 64 92 66', G, 6) + line('M198 76Q186 64 172 66', G, 6)

# ---------- mũi, miệng, má ----------
NOSE = ell(132, 131, 11.5, 7.5, G)
CHEEK = ell(66, 141, 15, 9, P) + ell(198, 141, 15, 9, P)
def m_big(y=146): return path(f'M104 {y}Q132 {y+5} 160 {y}Q165 {y} 163 {y+7}C159 {y+30} 146 {y+39} 132 {y+39}S105 {y+30} 101 {y+7}Q99 {y} 104 {y}Z', G) + path(f'M112 {y+30}Q132 {y+14} 152 {y+30}Q143 {y+39} 132 {y+39}T112 {y+30}Z', O)
def m_open(y=147): return path(f'M112 {y}Q132 {y+5} 152 {y}Q156 {y} 154 {y+6}C150 {y+22} 142 {y+28} 132 {y+28}S114 {y+22} 110 {y+6}Q108 {y} 112 {y}Z', G) + path(f'M117 {y+21}Q132 {y+10} 147 {y+21}Q141 {y+28} 132 {y+28}T117 {y+21}Z', O)
def m_smile(): return line('M115 148Q132 165 149 148', G, 6)
def m_small(): return line('M121 149Q132 158 143 149', G, 5.5)
def m_o(): return ell(132, 160, 11, 14, G) + ell(132, 167, 7.5, 6, O)
def m_tongue(): return line('M112 147Q132 163 152 147', G, 6) + path('M131 156Q143 154 145 151Q153 166 144 171Q133 172 131 156Z', O, G, 3)
def m_sad(): return line('M118 160Q132 148 146 160', G, 6)


# ---------- tay ----------
def _curve(pts, k=14):
    q = [pts[0]] + pts + [pts[-1]]; out = []
    for i in range(1, len(q) - 2):
        a, b, c, d = q[i-1:i+3]
        for j in range(k):
            t = j / k; out.append(tuple(.5 * (2*b[m] + (c[m]-a[m])*t + (2*a[m]-5*b[m]+4*c[m]-d[m])*t*t + (3*b[m]-a[m]-3*c[m]+d[m])*t**3) for m in (0, 1)))
    return out + [pts[-1]]


HANDS = {   # hình tròn/bầu dục ghép (x, y, rx, ry, xoay); hướng ngón tay lên trên
    'mitt': ([(0, -8, 16, 17, 0), (-14, -5, 7, 11, -38)], []),
    'wave': ([(0, -8, 16, 15, 0), (-9, -22, 6.6, 11, -16), (1, -26, 6.8, 12, 0), (11, -21, 6.4, 11, 18), (-17, -8, 6.4, 11, -58)], []),
    'grip': ([(0, -9, 17, 17, 0), (13, -17, 9, 6.6, 0), (15, -8, 9, 6.4, 0), (12, 1, 9, 6.2, 0)], ['M10 -13Q15 -12 20 -12.500', 'M11 -3.500Q15 -3 20 -3.500']),
    'thumb': ([(0, -7, 18, 17, 0), (-6, -28, 7.5, 15, 4)], ['M9 -12h8', 'M10 -4h8']),
    'point': ([(0, -7, 17, 16, 0), (4, -27, 6.8, 16, 3), (-13, -13, 7, 9, 20)], ['M-4 -12Q-8 -8 -5 -3']),
    'fist': ([(0, -8, 18, 17, 0)], ['M-6 -16v7', 'M1 -17v7', 'M8 -16v7']),
}


def arm(pts, hand='mitt', r=None, w0=17, w1=11, flipx=1, s=1, c='', clip=False):
    """pts: vai, khuỷu, cổ tay. r: góc bàn tay (0 = ngón hướng lên). flipx=-1: đổi bên ngón cái."""
    q = _curve(pts); m = len(q) - 1; A, B = [], []
    for i, (x, y) in enumerate(q):
        a, b = q[max(0, i-1)], q[min(m, i+1)]; dx, dy = b[0]-a[0], b[1]-a[1]; d = math.hypot(dx, dy) or 1; w = w0 + (w1 - w0) * (i / m) ** .8
        A.append((x - dy/d*w, y + dx/d*w)); B.append((x + dy/d*w, y - dx/d*w))
    if r is None: r = math.degrees(math.atan2(q[m][0]-q[m-4][0], -(q[m][1]-q[m-4][1])))
    P_ = lambda s_: 'M' + 'L'.join(f'{n(x)} {n(y)}' for x, y in s_)
    sh, ln = HANDS[hand]; T = f'transform="translate({n(q[m][0])} {n(q[m][1])}) rotate({n(r)}) scale({flipx*s} {s})"'
    H = lambda st, col: f'<g {T}>' + ''.join(f'<ellipse cx="{a}" cy="{b}" rx="{c_}" ry="{d}" transform="rotate({e} {a} {b})" fill="{col}"' + (f' stroke="{L}" stroke-width="9"' if st else '') + '/>' for a, b, c_, d, e in sh) + ('' if st else ''.join(path(l.replace('.500', '.5'), 'none', L, 3.4) for l in ln)) + '</g>'
    out = path(P_(A), 'none', L, 9) + path(P_(B), 'none', L, 9) + H(1, L) + path(P_(A + B[::-1]) + 'Z', F) + H(0, F)
    out = f'<g class="{c}">{out}</g>'
    return f'<g clip-path="url(#base)">{out}</g>' if clip else out   # clip: tay đi lên từ mép dưới thân, không lòi ra ngoài


# ---------- đồ vật ----------
def spark(x, y, r, c='#FFC21A', s=1): return at(x, y, r, *[f'<rect x="-4" y="-30" width="8" height="16" rx="3.500" fill="{c}" transform="rotate({a})"/>'.replace('.500', '.5') for a in (-38, 0, 38)], s=s, c='q')
def note(x, y, r=0, s=1, c=GRN): return at(x, y, r, path('M-6 12V-14L14 -19V7', 'none', c, 5.5), ell(-11, 13, 7, 5.5, c, -18), ell(9, 8, 7, 5.5, c, -18), s=s, c='q')
def pencil(x, y, r, s=1): return at(x, y, r, rect(-9, -56, 18, 14, 6, PINK, REDD, 3), rect(-9, -46, 18, 7, 0, '#D6DCEE', '#9AA5C9', 2), rect(-9, -39, 18, 62, 0, ORG, ORGD, 3), path('M-2 -37V21', 'none', '#FFC36B', 5), path('M-9 23H9L0 44Z', '#FFE8C2', ORGD, 3), path('M-3.600 37H3.600L0 45Z'.replace('.600', '.6'), NAVYD, NAVYD, 2), s=s)
def book(x, y, r=0, c=RED, d=REDD, s=1): return at(x, y, r, path('M0 -26Q-34 -44 -66 -32V28Q-32 18 0 34Q32 18 66 28V-32Q34 -44 0 -26Z', c, d, 5), path('M0 -30Q-30 -46 -58 -36V18Q-28 10 0 25Q28 10 58 18V-36Q30 -46 0 -30Z', W), path('M0 -29V24M-46 -22Q-28 -26 -13 -17M-46 -9Q-28 -13 -13 -4M-46 4Q-28 0 -13 9M46 -22Q28 -26 13 -17M46 -9Q28 -13 13 -4M46 4Q28 0 13 9', 'none', '#C9D3EC', 4), s=s)
def cover(x, y, r=0, c=RED, d=REDD, s=1, mark=''): return at(x, y, r, path('M0 -30Q-32 -44 -62 -34V30Q-30 20 0 34Q30 20 62 30V-34Q32 -44 0 -30Z', c, d, 5), path('M0 -28V32', 'none', d, 4), path('M-52 -26V20', 'none', '#fff', 4, 'opacity=".45"'), mark, s=s)
def paper(x, y, r=0, inner='', w=74, h=88, c='#fff', b='#B9C4E3', s=1): return at(x, y, r, rect(-w/2, -h/2, w, h, 8, c, b, 4), inner, s=s)
CHECK = path('M-22 -20l6 7 12-14', 'none', GRN, 6) + path('M-22 4l6 7 12-14', 'none', GRN, 6) + path('M4 -19h20M4 5h20M-20 27h42', 'none', '#C9D3EC', 5)
LINES = path('M-24 -22h48M-24 -7h48M-24 8h48M-24 23h28', 'none', '#C9D3EC', 5)
def cap(x, y, r=0, s=1): return at(x, y, r, path('M-40 0V22Q0 40 40 22V0Z', NAVYD), path('M0 -30L-70 -4L0 22L70 -4Z', NAVY, NAVYD, 4), path('M0 -4L52 6V32', 'none', '#FFC21A', 4), path('M46 30h12l3 18h-18z', '#FFC21A', ORGD, 2), s=s)
def phones(c='#4FA82B', d='#357D1A'): return path('M36 104C30 -22 234 -22 228 104', 'none', d, 19) + path('M36 104C30 -22 234 -22 228 104', 'none', c, 12) + ell(34, 118, 21, 32, c, 6, d, 5) + ell(230, 118, 21, 32, c, -6, d, 5) + ell(28, 110, 5, 14, '#A6E07C', 8) + ell(236, 110, 5, 14, '#A6E07C', -8)
def glasses(c=G, w=5.5): return ell(91, 105, 33, 33, 'rgba(255,255,255,.28)', 0, c, w) + ell(173, 105, 33, 33, 'rgba(255,255,255,.28)', 0, c, w) + line('M124 102Q132 95 140 102', c, w) + line('M58 100L46 95', c, w) + line('M206 100L218 95', c, w)
def bubble(x, y, c, d, r=0, s=1, inner='', side=1): return at(x, y, r, path(f'M-30 -20Q-30 -30 -20 -30H20Q30 -30 30 -20V6Q30 16 20 16H{4*side}L{-14*side} 30L{-12*side} 16H-20Q-30 16 -30 6Z', c, d, 4), inner, s=s, c='q')
def block(x, y, t, c, d, r=0, s=1): return at(x, y, r, rect(-23, -23, 46, 46, 9, c, d, 4.5), rect(-15, -15, 30, 30, 6, '#fff'), text(0, 11, t, d, 30), s=s)
PUZ = 'M-28 -28H-9C-14 -44 14 -44 9 -28H28V-9C44 -14 44 14 28 9V28H-28Z'
def puz(x, y, r, c, d, s=1): return f'<path transform="translate({x} {y}) rotate({r}) scale({s})" d="{PUZ}" fill="{c}" stroke="{d}" stroke-width="5" stroke-linejoin="round"/>'
def plane(x, y, r=0, s=1): return at(x, y, r, path('M-38 4L42 -30L12 32L-2 12Z', W, '#9FB2DE', 4), path('M42 -30L-2 12L-6 32L6 21', '#DCE6FA', '#9FB2DE', 4), s=s, c='q')
def mag(x, y, r=0, s=1): return at(x, y, r, path('M0 34V70', 'none', NAVYD, 17), path('M0 36V68', 'none', NAVY, 10), ell(0, 0, 34, 34, 'rgba(205,234,255,.28)', 0, NAVY, 9), path('M-19 -7Q-15 -20 -3 -22', 'none', W, 6), s=s)
def mic(x, y, r=0, s=1): return at(x, y, r, path('M-9 16L-6 62Q0 66 6 62L9 16Z', NAVYD, '#182457', 3), ell(0, 0, 22, 23, '#C3CBE4', 0, '#7F8BB8', 4), path('M-17 -8Q0 0 17 -8M-20 5Q0 13 20 5M-8 -20Q-13 0 -7 20M8 -20Q13 0 7 20', 'none', '#8E99C2', 2.6), rect(-14, 17, 28, 8, 4, '#FFC21A', ORGD, 2.5), s=s)
def trophy(x, y, r=0, s=1): return at(x, y, r, path('M-26 -26Q-52 -28 -44 -4Q-38 12 -18 10M26 -26Q52 -28 44 -4Q38 12 18 10', 'none', ORGD, 11), path('M-26 -26Q-52 -28 -44 -4Q-38 12 -18 10M26 -26Q52 -28 44 -4Q38 12 18 10', 'none', '#FFC21A', 5), path('M-29 -36H29Q30 6 8 18L10 34H-10L-8 18Q-30 6 -29 -36Z', '#FFC21A', ORGD, 4.5), rect(-20, 34, 40, 13, 5, NAVY, NAVYD, 4), path('M-18 -26Q-18 -4 -10 4', 'none', '#FFF0A8', 6), star5(5, -12, .62, W, 'none'), s=s)
def pom(x, y, s=1): return at(x, y, 0, *[ell(n(math.cos(a*math.pi/4)*20), n(math.sin(a*math.pi/4)*20), 15, 15, PINK, 0, REDD, 5) for a in range(8)], ell(0, 0, 26, 26, PINK), path('M-14 -14Q-6 -22 4 -18M10 -4Q20 -4 20 6M-20 4Q-20 14 -10 16M-6 0Q0 -8 8 -4M0 18Q8 20 12 14', 'none', '#FFC4CB', 5), s=s, c='q')
def bulb(x, y, r=0, s=1): return at(x, y, r, path('M-11 22Q-12 12 -20 4A25 25 0 1 1 20 4Q12 12 11 22Z', '#FFDE3B', ORGD, 4.5), path('M-6 18L-7 2Q0 8 7 2L6 18', 'none', ORGD, 3.5), rect(-11, 23, 22, 14, 5, GRN, GRND, 3), path('M-13 -14Q-9 -24 0 -25', 'none', W, 5), s=s)
def rays(x, y, s=1): return at(x, y, 0, *[f'<rect x="-3.5" y="-52" width="7" height="13" rx="3.5" fill="#FFC21A" transform="rotate({a})"/>' for a in (-80, -40, 0, 40, 80)], s=s, c='q')
def sign(x, y, r=0, s=1): return at(x, y, r, rect(-6, -40, 12, 118, 5, '#B8763A', '#8B5524', 3.5), path('M-44 -44H34L50 -28L34 -12H-44Z', GRN, GRND, 4.5), path('M44 -4H-30L-46 11L-30 26H44Z', ORG, ORGD, 4.5), path('M-28 -28H14M-14 11H28', 'none', W, 6), s=s)
def globe(x, y, s=1): return at(x, y, 0, ell(0, 0, 40, 40, SKY, 0, SKYD, 4.5), path('M-32 -18Q-22 -34 -6 -32Q2 -22 -8 -14Q-12 -2 -22 0Q-34 -4 -32 -18ZM4 -4Q20 -14 32 -2Q34 14 18 28Q10 24 12 12Q2 8 4 -4ZM-20 14Q-10 12 -6 22Q-8 32 -14 30Q-22 24 -20 14Z', GRN), path('M-28 -22Q-20 -32 -12 -34', 'none', W, 5), s=s)
