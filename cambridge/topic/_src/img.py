"""Hình cho khu topic: tách nền thẻ hình có sẵn trong kids/ và vẽ thêm hình SVG cùng kiểu nét đen."""
import os
from PIL import Image, ImageDraw, ImageFilter
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..')); O = os.path.join(R, 'cambridge/topic/img/')
KEY = (255, 0, 254)
def cut(src, name, box, seeds=((0, 0),), tol=36):
    im = Image.open(os.path.join(R, 'kids', src)).convert('RGB'); W, H = im.size
    im = im.crop([int(b * s) for b, s in zip(box, (W, H, W, H))]); w, h = im.size
    m = im.copy()
    for x in range(0, w, 7):
        for y in (0, h - 1):
            if m.getpixel((x, y)) != KEY: ImageDraw.floodfill(m, (x, y), KEY, thresh=tol)
    for fx, fy in seeds:
        p = (min(w - 1, int(fx * w)), min(h - 1, int(fy * h)))
        if m.getpixel(p) != KEY: ImageDraw.floodfill(m, p, KEY, thresh=tol)
    al = Image.new('L', (w, h)); al.putdata([0 if p == KEY else 255 for p in m.getdata()])
    al = al.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.7)); im.putalpha(al)
    im = im.crop(al.point(lambda v: 255 if v > 40 else 0).getbbox()); im.thumbnail((420, 420)); im.save(O + name + '.webp', quality=88); print(name, im.size)
B = (0, 0, 1, .86)
for f, n in {'4cf1fbf1784d485c': 'plane', 'cac7472c11af408d': 'robot', '3048a22a568b4c8b': 'balloon', '86f61b57c76141c7': 'teddy-bear', 'd66db1dc87b5433a': 'car', '8b9f6a49565b4d0c': 'kite', 'e9740c2a9d4c4993': 'ball', '79a3f02f48dd487b': 'doll', '950736f9aa26463f': 'train'}.items(): cut(f'smartkids-a/img/{f}.jpg', n, B)
cut('smartkids-a/img/ca92232c56cb470c.jpg', 'dinosaur', (0, 0, 1, 1))
for f, n in {'84abde9664ab405c': 'hat', '737ce06f2ec246e3': 'jacket', '4af50a79bb3f44c8': 'socks', '06c91affb2f849cc': 'shirt'}.items(): cut(f'smartkids-c/img/{f}.jpg', n, (.09, .06, .91, .64), tol=14)
def svg(n, vb, s): open(O + n + '.svg', 'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">{s}</svg>')
S = 'stroke="#2d2a3e" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"'
C = {'none': '#fff', 'red': '#ef3e3e', 'blue': '#2f7df6', 'yellow': '#ffd21f', 'green': '#27b355', 'pink': '#ff86b8', 'orange': '#ff8f1f', 'purple': '#9a55e0', 'black': '#44444f'}
for c, f in C.items():
    svg('car-' + c, '0 0 400 250', f'<path d="M30 185 Q18 185 18 168 V138 Q18 116 44 112 L84 104 Q112 38 150 34 H236 Q270 36 304 102 L348 110 Q382 116 382 146 V168 Q382 185 368 185Z" fill="{f}" {S}/><path d="M112 102 Q130 60 156 58 H182 V102Z M200 58 H232 Q252 62 274 102 H200Z" fill="#dff3ff" {S}/><path d="M191 108 V180 M208 126 H228" fill="none" {S}/><circle cx="364" cy="138" r="11" fill="#fff3b0" {S}/>' + ''.join(f'<circle cx="{x}" cy="188" r="37" fill="#4a4658" {S}/><circle cx="{x}" cy="188" r="15" fill="#fff" {S}/>' for x in (104, 296)))
svg('dress', '0 0 240 260', f'<path d="M82 18 L96 60 Q120 76 144 60 L158 18 L176 26 L170 104 L222 226 Q170 250 120 246 Q70 250 18 226 L70 104 L64 26Z" fill="#ff86b8" {S}/><path d="M70 106 Q120 124 170 106" fill="none" stroke="#fff" stroke-width="14"/><path d="M70 98 Q120 116 170 98 M72 116 Q120 134 168 116 M92 140 L76 226 M120 144 V232 M148 140 L164 226" fill="none" {S}/>')
svg('coat', '0 0 260 280', f'<path d="M96 22 L48 44 L14 178 L50 190 L66 130 V258 H194 V130 L210 190 L246 178 L212 44 L164 22 L130 52Z" fill="#4fa3e0" {S}/><path d="M96 22 L92 84 L130 116 L168 84 L164 22 L130 52Z" fill="#7cc0f0" {S}/><path d="M130 116 V256 M80 192 H108 M152 192 H180" fill="none" {S}/><g fill="#ffd21f" {S}><circle cx="148" cy="140" r="6"/><circle cx="148" cy="172" r="6"/><circle cx="148" cy="222" r="6"/></g>')
svg('glasses', '0 0 300 150', f'<g {S} stroke-width="10"><rect x="22" y="36" width="108" height="84" rx="38" fill="#dff3ff"/><rect x="170" y="36" width="108" height="84" rx="38" fill="#dff3ff"/><path d="M130 72 Q150 56 170 72 M24 62 L8 46 M276 62 L292 46" fill="none"/></g><g fill="none" stroke="#e2475f" stroke-width="6"><rect x="22" y="36" width="108" height="84" rx="38"/><rect x="170" y="36" width="108" height="84" rx="38"/></g><path d="M48 66 L66 54 M196 66 L214 54" stroke="#fff" stroke-width="7" stroke-linecap="round"/>')
svg('scarf', '0 0 240 280', f'<path d="M126 92 L176 84 L198 226 L146 234Z" fill="#ffb020" {S}/><path d="M62 96 L118 96 L112 256 L58 252Z" fill="#ffd21f" {S}/><path d="M34 58 Q36 20 120 20 Q204 20 206 58 Q206 104 120 106 Q34 104 34 58Z" fill="#ffd21f" {S}/><path d="M64 52 Q120 78 176 52 Q160 38 120 38 Q80 38 64 52Z" fill="#c98a10" {S}/><path d="M60 156 L114 158 M59 190 L113 194 M136 140 L183 132 M141 174 L188 166" stroke="#e2475f" stroke-width="12"/><path d="M66 254 V272 M84 255 V273 M102 256 V274 M154 234 L156 250 M172 231 L175 248 M190 228 L193 244" {S}/>')
svg('numbers', '0 0 200 200', '<g font-family="Fredoka,Trebuchet MS,Arial" font-weight="700" font-size="104" stroke="#2d2a3e" stroke-width="5" paint-order="stroke"><text x="8" y="104" fill="#ef3e3e">1</text><text x="72" y="118" fill="#ffd21f">2</text><text x="126" y="178" fill="#2f7df6">3</text></g>')
svg('abc', '0 0 200 200', '<g font-family="Fredoka,Trebuchet MS,Arial" font-weight="700" font-size="92" stroke="#2d2a3e" stroke-width="5" paint-order="stroke"><text x="6" y="100" fill="#2f7df6">A</text><text x="70" y="140" fill="#ff86b8">B</text><text x="130" y="180" fill="#27b355">C</text></g>')
box = lambda x, y, w, h, f, r=0: f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{f}"/>'
svg('phong-choi', '0 0 800 600', box(0, 0, 800, 600, '#fff0c9') + ''.join(box(x, 0, 40, 390, '#ffe9b3') for x in range(20, 800, 80)) + box(0, 390, 800, 210, '#e9b981') + box(0, 384, 800, 14, '#fff') + ''.join(f'<path d="M0 {y}H800" stroke="#d9a468" stroke-width="3"/>' for y in (440, 500, 556))
  + box(20, 212, 250, 18, '#b9773c', 6) + box(44, 230, 14, 28, '#9a5f2c') + box(232, 230, 14, 28, '#9a5f2c')
  + '<g transform="translate(330 130)">' + box(0, 0, 170, 170, '#fff', 10) + box(12, 12, 146, 146, '#bfe6ff', 4) + '<circle cx="118" cy="48" r="19" fill="#ffd84d"/><path d="M12 158 V120 Q50 88 90 122 Q124 96 158 116 V158Z" fill="#8fd694"/><path d="M85 12V158M12 85H158" stroke="#fff" stroke-width="8"/></g>'
  + '<ellipse cx="410" cy="500" rx="330" ry="78" fill="#8ecbf0"/><ellipse cx="410" cy="500" rx="286" ry="62" fill="none" stroke="#fff" stroke-width="8" stroke-dasharray="4 20" stroke-linecap="round"/>')
