"""B2 Weather: ảnh web, tranh ghép thời tiết→hoạt động, poster, flashcards A4, video mẫu (logo + mascot).
Chạy: python3 _src/b2_media.py <thư_mục_ảnh_hi_res>"""
import os, sys
from PIL import Image, ImageDraw
sys.path.insert(0, os.path.dirname(__file__))
from b2_weather import WEATHER, PRES, SK, TOPIC
from printables import flashcards_pdf, poster_png
from video import make_video

HI = sys.argv[1] if len(sys.argv) > 1 else '/home/user/sk/img/b2/hi'
OUT = os.path.join(SK, TOPIC); IMG = os.path.join(OUT, 'img'); os.makedirs(IMG, exist_ok=True)
os.makedirs(os.path.join(OUT, 'video'), exist_ok=True)
PW = os.path.join(HI, 'pw'); os.makedirs(PW, exist_ok=True)


def small(src, dst, size):
    im = Image.open(src).convert('RGB'); im.thumbnail(size, Image.LANCZOS)
    im.quantize(colors=160, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG).save(dst, optimize=True)


# 1. ảnh đơn cho web
for f in os.listdir(HI):
    if f.endswith('.png'): small(os.path.join(HI, f), os.path.join(IMG, f), (480, 480))

# 2. tranh ghép: thời tiết → hoạt động (dùng cho flashcard câu, thuyết trình, video)
for w, f, ai, *_ in WEATHER:
    a, b = Image.open(os.path.join(HI, w + '.png')).convert('RGB'), Image.open(os.path.join(HI, ai + '.png')).convert('RGB')
    S = 760; c = Image.new('RGB', (2 * S + 240, S), (255, 255, 255))
    c.paste(a.resize((S, S), Image.LANCZOS), (0, 0)); c.paste(b.resize((S, S), Image.LANCZOS), (S + 240, 0))
    d = ImageDraw.Draw(c); y = S // 2; x0, x1 = S + 40, S + 200  # mũi tên hồng
    d.line([(x0, y), (x1 - 40, y)], fill=(255, 122, 172), width=26)
    d.polygon([(x1, y), (x1 - 60, y - 48), (x1 - 60, y + 48)], fill=(255, 122, 172))
    c.save(os.path.join(PW, f'pw-{w}.png'))
    small(os.path.join(PW, f'pw-{w}.png'), os.path.join(IMG, f'pw-{w}.png'), (760, 320))

# 3. poster
poster_png('THE WEATHER', [(w, os.path.join(HI, ai + '.png')) for w, f, ai, *_ in WEATHER], os.path.join(PW, 'poster.png'), bg='#cfe8ff', big=True)
Image.open(os.path.join(PW, 'poster.png')).convert('RGB').save(os.path.join(OUT, 'poster.jpg'), quality=88)
small(os.path.join(PW, 'poster.png'), os.path.join(IMG, 'poster.png'), (960, 540))

# 4. flashcards A4
cards = [(w, os.path.join(HI, w + '.png')) for w, *_ in WEATHER]
cards += [(f, os.path.join(HI, f + '.png')) for f in ['hot', 'cold', 'cool', 'wet']]
cards += [(a, os.path.join(HI, ai + '.png')) for w, f, ai, a, *_ in WEATHER]
cards += [('raincoat', os.path.join(HI, 'raincoat.png')), ('umbrella', os.path.join(HI, 'umbrella.png'))]
flashcards_pdf(cards, os.path.join(OUT, 'flashcards.pdf'))

# 5. video mẫu
MAS = {'v-hello': 'e14', 'v-bye': 'e07'}; CYC = ['e02', 'e03', 'e01', 'e04', 'e13']
slides = [(i, os.path.join(PW, im + '.png'), MAS.get(i, CYC[k % 5])) for k, (i, t, im) in enumerate(PRES)]
make_video(slides, os.path.join(OUT, 'audio'), os.path.join(OUT, 'video', 'the-weather.mp4'))
print('ok')
