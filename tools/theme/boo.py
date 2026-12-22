#!/usr/bin/env python3
"""Vẽ mascot Boo cho trang làm bài của học sinh: mỗi dạng bài một dáng, có chuyển động nhẹ.
Chạy: python3 tools/theme/boo.py  ->  theme/img/boo-<dạng>.svg"""
import os
OUT = os.path.join(os.path.dirname(__file__), '../../theme/img')
Y, F, L, G, P, O, N, R = '#FFCB05', '#FBE784', '#B8860B', '#2F6B1E', '#F6A98F', '#F98A5B', '#32469D', '#E8505B'
BODY = 'M34 184 Q100 200 166 184 C168 150 160 104 148 74 Q162 70 160 58 Q157 47 144 52 Q128 26 100 26 Q72 26 56 52 Q43 47 40 58 Q38 70 52 74 C40 104 32 150 34 184Z'
FACE = 'M52 188 Q100 199 148 188 C149 150 145 116 137 88 Q126 46 100 46 Q74 46 63 88 C55 116 51 150 52 188Z'
EYE = '<g class="ey"><circle cx="80" cy="94" r="8.5" fill="{0}"/><circle cx="120" cy="94" r="8.5" fill="{0}"/><circle cx="83" cy="91" r="2.8" fill="#fff"/><circle cx="123" cy="91" r="2.8" fill="#fff"/></g>'.format(G)
HAPPY = f'<g fill="none" stroke="{G}" stroke-width="5" stroke-linecap="round"><path d="M71 96q9-11 18 0"/><path d="M111 96q9-11 18 0"/></g>'
UP = '<g class="ey"><circle cx="80" cy="94" r="10" fill="#fff"/><circle cx="120" cy="94" r="10" fill="#fff"/><circle cx="83" cy="90" r="6" fill="{0}"/><circle cx="123" cy="90" r="6" fill="{0}"/></g>'.format(G)
CLOSED = f'<g fill="none" stroke="{G}" stroke-width="5" stroke-linecap="round"><path d="M71 93q9 9 18 0"/><path d="M111 93q9 9 18 0"/></g>'
OPEN = f'<path d="M87 113h26q-1 20-13 20t-13-20z" fill="{G}"/><path d="M92 125q8-6 16 0-3 8-8 8t-8-8z" fill="{O}"/>'
SMILE = f'<path d="M90 114q10 9 20 0" fill="none" stroke="{G}" stroke-width="4.5" stroke-linecap="round"/>'
ROUND = f'<ellipse cx="100" cy="122" rx="8" ry="10" fill="{G}"/><ellipse cx="100" cy="127" rx="5" ry="4" fill="{O}"/>'


def arm(d, cls=''):
    return f'<g class="{cls}"><path d="{d}" fill="none" stroke="{L}" stroke-width="21" stroke-linecap="round" stroke-linejoin="round"/><path d="{d}" fill="none" stroke="{F}" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/></g>'


CAP = f'<g class="cap"><path d="M66 38v14q34 14 68 0V38z" fill="#25367F"/><path d="M100 8L38 32l62 24 62-24z" fill="{N}" stroke="#fff" stroke-width="2"/><path d="M100 32l44 8v20" fill="none" stroke="{Y}" stroke-width="4"/><circle cx="144" cy="63" r="6" fill="{Y}" stroke="{L}" stroke-width="1.5"/></g>'
card = lambda x, y, r, t, c: f'<g transform="translate({x} {y}) rotate({r})"><rect x="-25" y="-32" width="50" height="64" rx="9" fill="#fff" stroke="{c}" stroke-width="5"/><text y="13" text-anchor="middle" font-family="Arial Rounded MT Bold,Arial,sans-serif" font-weight="800" font-size="36" fill="{c}">{t}</text></g>'
PUZ = 'M-22-20h15a9 9 0 1 1 14 0h15v14a9 9 0 1 1 0 14v14h-44z'
puz = lambda x, y, r, c: f'<path transform="translate({x} {y}) rotate({r})" d="{PUZ}" fill="{c}" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>'

POSES = {
    # trang Day / danh sách Day: mũ cử nhân, vẫy tay
    'day': (HAPPY + OPEN, arm('M48 160q8-18 24-14') + arm('M152 150q18-10 20-36', 'wv'), CAP),
    'flash': (EYE + OPEN, '<g class="sw">' + card(54, 150, -10, 'A', R) + card(146, 150, 10, 'B', N) + '</g>' + arm('M66 184q-4-6-8-8') + arm('M134 184q4-6 8-8'), ''),
    'match': (HAPPY + OPEN, '<g class="pl">' + puz(62, 152, 0, R) + '</g><g class="pr">' + puz(134, 152, 0, N) + '</g>' + arm('M46 180q4-6 8-8') + arm('M154 180q-4-6-8-8'), ''),
    'pairs': (UP + SMILE, arm('M50 172q6-14 18-14') + f'<g class="wv"><path d="M150 158l12 22" stroke="{N}" stroke-width="11" stroke-linecap="round"/><circle cx="140" cy="132" r="25" fill="#DDF0FF" fill-opacity=".85" stroke="{N}" stroke-width="7"/><path d="M127 126q4-9 13-9" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>' + arm('M160 186q2-6 0-10'), ''),
    'quiz': (UP + SMILE, arm('M66 178q-2-20 20-32') + '<g class="wv"><g transform="translate(0 -9) rotate(24 152 140)"><rect x="144" y="100" width="17" height="58" fill="#FF9F2E"/><rect x="144" y="92" width="17" height="11" rx="4" fill="#F28FA0"/><path d="M144 158h17l-8.500 19z" fill="#FFE8C2"/><path d="M149.800 170h5.500l-2.800 7z" fill="#22264A"/></g>' + arm('M146 182q6-8 6-22') + '</g>', f'<text class="q" x="168" y="58" font-family="Arial Rounded MT Bold,Arial,sans-serif" font-weight="800" font-size="46" fill="#F7921D" stroke="#fff" stroke-width="5" paint-order="stroke">?</text>'),
    'speak': (CLOSED + ROUND, arm('M50 172q6-14 18-14') + f'<g class="wv"><path d="M133 150l12 34" stroke="#22264A" stroke-width="13" stroke-linecap="round"/><circle cx="128" cy="138" r="17" fill="#8D93B8"/><path d="M114 133h28M114 142h28M122 124v28M133 124v28" stroke="#6A7099" stroke-width="2"/>' + arm('M156 186q-4-12-14-14') + '</g>', f'<g class="q" fill="none" stroke="{R}" stroke-width="6" stroke-linecap="round"><path d="M164 108q8 10 6 24"/><path d="M177 98q12 16 8 38"/></g>'),
    'gram': (EYE + f'<g fill="none" stroke="{N}" stroke-width="4.500"><circle cx="80" cy="94" r="16"/><circle cx="120" cy="94" r="16"/><path d="M96 92q4-3 8 0"/></g>' + SMILE, f'<g class="sw"><path d="M100 152q-26-14-52-6v44q26-7 52 6 26-13 52-6v-44q-26-8-52 6z" fill="{R}"/><path d="M100 150q-24-12-46-6v38q24-5 46 6 22-11 46-6v-38q-22-6-46 6z" fill="#fff"/><path d="M100 150v38M64 156q14-2 26 4M64 168q14-2 26 4M136 156q-14-2-26 4M136 168q-14-2-26 4" stroke="#C9CEE4" stroke-width="3.500" fill="none" stroke-linecap="round"/></g>' + arm('M46 186q-2-8 2-12') + arm('M154 186q2-8-2-12'), ''),
}
CSS = '''.ey{animation:b 4s infinite;transform-origin:100px 94px}.wv{animation:w 1.6s ease-in-out infinite;transform-origin:152px 180px}.sw{animation:s 2.4s ease-in-out infinite;transform-origin:100px 190px}
.pl{animation:l 1.8s ease-in-out infinite}.pr{animation:r 1.8s ease-in-out infinite}.q{animation:q 1.6s ease-in-out infinite;transform-origin:168px 60px}
@keyframes b{0%,94%,100%{transform:none}97%{transform:scaleY(.1)}}@keyframes w{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(8deg)}}@keyframes s{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
@keyframes l{50%{transform:translateX(7px)}}@keyframes r{50%{transform:translateX(-7px)}}@keyframes q{50%{opacity:.35}}
#still:target *{animation:none!important}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}'''
for n, (face, front, top) in POSES.items():
    inner = (f'<path d="{BODY}" fill="{Y}"/><path d="{FACE}" fill="{F}"/><ellipse cx="66" cy="111" rx="9" ry="5.500" fill="{P}"/><ellipse cx="134" cy="111" rx="9" ry="5.500" fill="{P}"/>'
             f'<ellipse cx="100" cy="105" rx="6" ry="4.500" fill="{G}"/>{face}{front}{top}')
    svg = (f'<svg id="still" xmlns="http://www.w3.org/2000/svg" viewBox="8 0 192 208"><style>{CSS}</style><defs><filter id="o" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="d"/>'
           f'<feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feMerge><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g filter="url(#o)">{inner}</g></svg>')
    open(f'{OUT}/boo-{n}.svg', 'w').write(svg.replace('.500', '.5').replace('.800', '.8'))
print('ok', len(POSES))
