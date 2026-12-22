#!/usr/bin/env python3
"""Vẽ lại phong cảnh của theme Peekaboo: theme/img/hills.svg, hills-teen.svg, sky.svg.
Chạy: python3 tools/theme/scenery.py"""
import math, os, random
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'theme', 'img')
W, H = 1600, 300
random.seed(7)

def f(v): return ('%.1f' % v).rstrip('0').rstrip('.')
def wave(x, k, ph): return math.sin(2 * math.pi * k * x / W + ph)   # k nguyên: tranh nối liền khi lặp ngang
def far(x): return 122 - 34 * wave(x, 1, .5) - 14 * wave(x, 2, 0)
def mid(x): return 176 + 26 * wave(x, 1, 1.1) + 12 * wave(x, 2, 2)
def near(x): return 234 - 22 * wave(x, 1, 2.2)

def hill(fn, fill, dy=0):
    p = ['M0 %d' % H] + ['L%d %s' % (x, f(fn(x) + dy)) for x in range(0, W + 1, 40)] + ['L%d %dZ' % (W, H)]
    return '<path d="%s" fill="%s"/>' % (''.join(p), fill)

def tree(x, y, s, a, b, trunk):
    return ('<g transform="translate(%s %s) scale(%s)"><path d="M-5 0L-3-34H3L5 0Z" fill="%s"/>'
            '<path d="M0-104C-26-104-34-82-30-70C-44-62-42-38-22-34C-10-26 12-26 22-34C42-38 44-62 30-70C34-82 26-104 0-104Z" fill="%s"/>'
            '<path d="M8-102C28-96 33-82 30-70C44-62 42-38 22-34C14-28 2-27-6-29C22-40 26-72 8-102Z" fill="%s"/></g>') % (f(x), f(y), s, trunk, a, b)

def pine(x, y, s, a, b, trunk):
    return ('<g transform="translate(%s %s) scale(%s)"><path d="M-4 0V-20H4V0Z" fill="%s"/>'
            '<path d="M0-112L24-66H14L34-18H-34L-14-66H-24Z" fill="%s"/><path d="M0-112L24-66H14L34-18H6Z" fill="%s"/></g>') % (f(x), f(y), s, trunk, a, b)

def flower(x, y, s, c, stem):
    pet = ''.join('<circle cx="%s" cy="%s" r="6"/>' % (f(8 * math.cos(k * math.pi / 3)), f(8 * math.sin(k * math.pi / 3) - 26)) for k in range(6))
    return ('<g transform="translate(%s %s) scale(%s)"><path d="M0 0V-24" stroke="%s" stroke-width="3" stroke-linecap="round"/>'
            '<path d="M0-6C8-14 14-14 16-13C14-6 8-3 0-4Z" fill="%s"/><g fill="%s">%s</g><circle cy="-26" r="5.5" fill="#F7921D"/></g>') % (f(x), f(y), s, stem, stem, c, pet)

def school(x, y, s):
    return ('<g transform="translate(%s %s) scale(%s)"><path d="M-62 0V-52H62V0Z" fill="#FFF3C4"/><path d="M20 0V-52H62V0Z" fill="#F9E08A"/>'
            '<path d="M-72-50L-54-78H54L72-50Z" fill="#F7921D"/><path d="M20-50V-78H54L72-50Z" fill="#DE7A0B"/>'
            '<path d="M-24 0V-84L0-106L24-84V0Z" fill="#FFFBEA"/><path d="M-32-80L0-112L32-80L24-78L0-101L-24-78Z" fill="#32469D"/>'
            '<circle cy="-70" r="9" fill="#FFD204"/><path d="M-10 0V-26A10 10 0 0 1 10-26V0Z" fill="#32469D"/>'
            '<path d="M-52-36H-34V-18H-52ZM34-36H52V-18H34Z" fill="#8FD0F5"/><path d="M0-112V-138" stroke="#32469D" stroke-width="3"/><path d="M1-138L24-131L1-123Z" fill="#E2475F"/></g>') % (f(x), f(y), s)

def hills(teen=False):
    c = (['#BCD3F2', '#8FAEE2', '#6C8DD0', '#5676BF'] if teen else ['#CDEBA6', '#9BD66B', '#6FBF4B', '#5AAA3A'])
    ta, tb, tr = (('#7F9FDB', '#6485C9', '#4A64A8') if teen else ('#7CCB57', '#5DB040', '#9A6A3C'))
    o = [hill(far, c[0])]
    for x in (90, 150, 640, 700, 1130, 1490, 1545):
        o.append((pine if x % 100 else tree)(x, far(x) + 8, .5 + random.random() * .2, ta, tb, tr))
    if not teen: o.append(school(1020, far(1020) + 10, .72))
    o.append(hill(mid, c[1]))
    for x, s in ((50, 1.05), (300, .8), (500, .95), (860, .7), (1240, .9), (1330, 1.15), (1540, .95)):
        o.append((tree if s > .85 else pine)(x, mid(x) + 10, s, ta if teen else '#5DB040', tb if teen else '#48972F', tr))
    o.append(hill(near, c[2])); o.append(hill(near, c[3], 34))
    if not teen:
        cols = ['#FFFFFF', '#FFD204', '#FF9DBB', '#FFFFFF', '#FFB347']
        for i in range(30):
            x = 32 + i * 53 + random.uniform(-16, 16); y = near(x) + random.choice([14, 34, 58])
            if y < 296: o.append(flower(x, y, round(random.uniform(.6, 1), 2), cols[i % 5], '#3C8526'))
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -60 %d %d">%s</svg>' % (W, H + 60, ''.join(o))

def cloud(x, y, s, o=1):
    return ('<g transform="translate(%d %d) scale(%s)" opacity="%s"><path d="M-90 30A30 30 0 0 1-78-26A44 44 0 0 1 2-46A38 38 0 0 1 66-26A29 29 0 0 1 84 30Z" fill="#fff"/>'
            '<path d="M-90 30A30 30 0 0 1-112 14C-60 24 40 26 106 10A29 29 0 0 1 84 30Z" fill="#D5ECFA"/></g>') % (x, y, s, o)

def sky():
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 420" preserveAspectRatio="xMidYMin slice">'
            + cloud(120, 150, 1) + cloud(420, 70, .55, .8) + cloud(800, 120, .6, .7) + cloud(1130, 60, .7, .9) + cloud(1490, 170, 1.1) + cloud(640, 300, .5, .6) + cloud(1300, 330, .5, .6) + '</svg>')

for name, svg in (('hills', hills()), ('hills-teen', hills(True)), ('sky', sky())):
    open(os.path.join(OUT, name + '.svg'), 'w').write(svg); print(name, len(svg))
