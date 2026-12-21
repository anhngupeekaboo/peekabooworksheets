"""B1 Can/Can't: ảnh web, tranh ghép can't ✗ / can ✓, poster, flashcards A4, video mẫu (logo + mascot).
Chạy: python3 _src/b1_media.py <thư_mục_ảnh_hi_res>"""
import os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(__file__))
from b1_cancan import ANIMALS, VERBS, PRES, SK, TOPIC, CAN, CANT, A
from printables import flashcards_pdf, poster_png
from video import make_video

HI = sys.argv[1] if len(sys.argv) > 1 else '/home/user/sk/img/b1/hi'
OUT = os.path.join(SK, TOPIC); IMG = os.path.join(OUT, 'img'); os.makedirs(IMG, exist_ok=True)
os.makedirs(os.path.join(OUT, 'video'), exist_ok=True)
PW = os.path.join(HI, 'pw'); os.makedirs(PW, exist_ok=True)


def small(src, dst, size):
    im = Image.open(src).convert('RGB'); im.thumbnail(size, Image.LANCZOS)
    im.quantize(colors=160, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG).save(dst, optimize=True)


for f in os.listdir(HI):
    if f.endswith('.png'): small(os.path.join(HI, f), os.path.join(IMG, f), (480, 480))


def badge(d, cx, cy, ok):
    r = 62; d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(76, 175, 80) if ok else (235, 72, 72), outline=(255, 255, 255), width=10)
    if ok: d.line([(cx - 30, cy + 2), (cx - 8, cy + 26), (cx + 32, cy - 24)], fill=(255, 255, 255), width=18, joint='curve')
    else:
        d.line([(cx - 26, cy - 26), (cx + 26, cy + 26)], fill=(255, 255, 255), width=18)
        d.line([(cx - 26, cy + 26), (cx + 26, cy - 26)], fill=(255, 255, 255), width=18)


# tranh ghép: việc không làm được (✗, mờ) | việc làm được (✓)
for a in A:
    S = 760; c = Image.new('RGB', (2 * S + 120, S), (255, 255, 255))
    left = Image.open(os.path.join(HI, f'v-{CANT[a]}.png')).convert('RGB').resize((S, S), Image.LANCZOS)
    left = Image.blend(left, Image.new('RGB', left.size, (255, 255, 255)), 0.35)
    c.paste(left, (0, 0)); c.paste(Image.open(os.path.join(HI, f'a-{a}.png')).convert('RGB').resize((S, S), Image.LANCZOS), (S + 120, 0))
    d = ImageDraw.Draw(c); badge(d, S - 80, 90, False); badge(d, 2 * S + 40, 90, True)
    d.line([(S + 60, 60), (S + 60, S - 60)], fill=(255, 210, 227), width=8)
    c.save(os.path.join(PW, f'pv-{a}.png')); small(os.path.join(PW, f'pv-{a}.png'), os.path.join(IMG, f'pv-{a}.png'), (760, 360))

poster_png("CAN / CAN'T", [(f'{a} – {CAN[a]}', os.path.join(HI, f'a-{a}.png')) for a in A], os.path.join(PW, 'poster.png'), bg='#ffe3a6', big=True)
Image.open(os.path.join(PW, 'poster.png')).convert('RGB').save(os.path.join(OUT, 'poster.jpg'), quality=88)
small(os.path.join(PW, 'poster.png'), os.path.join(IMG, 'poster.png'), (960, 650))

cards = [(a, os.path.join(HI, a + '.png')) for a in A] + [(v, os.path.join(HI, f'v-{v}.png')) for v, _ in VERBS]
flashcards_pdf(cards, os.path.join(OUT, 'flashcards.pdf'))

MAS = {'v-hello': 'e14', 'v-bye': 'e07'}; CYC = ['e02', 'e03', 'e01', 'e04', 'e13']
slides = [(i, os.path.join(PW, im + '.png'), MAS.get(i, CYC[k % 5])) for k, (i, t, im) in enumerate(PRES)]
make_video(slides, os.path.join(OUT, 'audio'), os.path.join(OUT, 'video', 'can-cant.mp4'))
print('ok')
