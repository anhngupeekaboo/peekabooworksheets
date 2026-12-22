#!/usr/bin/env python3
"""Vẽ lại phong cảnh của theme Peekaboo: theme/img/hills.svg. Ít chi tiết: 2 lớp đồi, vài cây tròn có mặt cười.
Chạy: python3 tools/theme/scenery.py"""
import math, os
OUT = os.path.join(os.path.dirname(__file__), '..', '..', 'theme', 'img')
W, H = 1600, 300

def f(v): return ('%.1f' % v).rstrip('0').rstrip('.')
def wave(x, k, ph): return math.sin(2 * math.pi * k * x / W + ph)   # k nguyên: tranh nối liền khi lặp ngang
def back(x): return 176 - 30 * wave(x, 1, .5)
def front(x): return 226 + 22 * wave(x, 1, 1.4)

def hill(fn, fill):
    return '<path d="M0 %d%sL%d %dZ" fill="%s"/>' % (H, ''.join('L%d %s' % (x, f(fn(x))) for x in range(0, W + 1, 40)), W, H, fill)

def face(y, c, s=1):
    return ('<g transform="translate(0 %s) scale(%s)"><circle cx="-11" r="3.2" fill="%s"/><circle cx="11" r="3.2" fill="%s"/>'
            '<path d="M-5 5Q0 11 5 5" fill="none" stroke="%s" stroke-width="2.8" stroke-linecap="round"/>'
            '<ellipse cx="-19" cy="7" rx="5" ry="3.2" fill="#F9A8A0"/><ellipse cx="19" cy="7" rx="5" ry="3.2" fill="#F9A8A0"/></g>') % (y, s, c, c, c)

def tree(x, y, s):
    return ('<g transform="translate(%s %s) scale(%s)"><rect x="-6" y="-34" width="12" height="40" rx="6" fill="#1F2D6E"/>'
            '<ellipse cy="-66" rx="38" ry="42" fill="#FFD204"/>%s</g>') % (f(x), f(y), s, face(-66, '#1F2D6E'))

def hills():
    trees = ''.join(tree(x, back(x) + 8, s) for x, s in ((210, 1), (320, .72), (1010, .9)))
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -60 %d %d">%s</svg>' % (W, H + 60, hill(back, '#8C9DDB') + trees + hill(front, '#32469D'))

open(os.path.join(OUT, 'hills.svg'), 'w').write(hills())
