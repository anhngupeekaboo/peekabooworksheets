"""Flashcard in A4 (2 thẻ/trang, kiểu TinyKids) và poster chủ đề (tên ở giữa, mũi tên ra hình xung quanh).
Dùng: from printables import flashcards_pdf, poster_png"""
import base64, math, os, subprocess, tempfile, json, random

FONT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'Fredoka-Bold.ttf')
COLORS = ['#f6d43c', '#f7a93b', '#ff7eb6', '#5ec8f2', '#7ed957', '#b58cff', '#ff8a65', '#4dd0c4', '#ffb74d', '#90caf9']

RENDER = r"""
const { chromium } = require('playwright');
(async () => {
  const [,, html, out, kind, w, h] = process.argv;
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: +w || 1600, height: +h || 900 }, deviceScaleFactor: kind === 'png' ? 2 : 1 });
  await p.goto('file://' + html); await p.waitForTimeout(500);
  if (kind === 'pdf') await p.pdf({ path: out, width: '297mm', height: '210mm', printBackground: true });
  else await p.screenshot({ path: out });
  await b.close();
})();
"""


def _jpg(path, mx=1000):
    import io
    from PIL import Image
    im = Image.open(path).convert('RGB'); im.thumbnail((mx, mx))
    b = io.BytesIO(); im.save(b, 'JPEG', quality=85)
    return 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode()


def _data(path):
    ext = os.path.splitext(path)[1][1:].replace('jpg', 'jpeg')
    return f'data:image/{ext};base64,' + base64.b64encode(open(path, 'rb').read()).decode()


def _render(html, out, kind, w=1600, h=900):
    d = tempfile.mkdtemp()
    hp = os.path.join(d, 'p.html'); open(hp, 'w').write(html)
    js = os.path.join(d, 'r.js'); open(js, 'w').write(RENDER)
    subprocess.run(['node', js, hp, out, kind, str(w), str(h)], check=True)


def flashcards_pdf(cards, out, title=''):
    """cards: [(word, image_path)] → PDF A4 ngang, mỗi trang 2 thẻ."""
    css = f"""@font-face{{font-family:F;src:url('{_data(FONT).replace('image/ttf', 'font/ttf')}')}}
    @page{{size:297mm 210mm;margin:0}}body{{margin:0;font-family:F}}
    .pg{{width:297mm;height:210mm;display:flex;gap:8mm;padding:9mm;box-sizing:border-box;page-break-after:always}}
    .c{{flex:1 1 0;min-width:0;border:1.6mm solid #111;display:flex;flex-direction:column;padding:2.5mm}}
    .h{{height:38mm;display:flex;align-items:center;justify-content:center}}
    .h span{{font-size:var(--fs);color:#fff;-webkit-text-stroke:1.1mm #111;paint-order:stroke fill;letter-spacing:1mm;white-space:nowrap}}
    .im{{flex:1;display:flex;align-items:center;justify-content:center;padding:6mm}}.im img{{max-width:100%;max-height:118mm;object-fit:contain}}"""
    pages = []
    for i in range(0, len(cards), 2):
        cs = ''
        for k, (w, img) in enumerate(cards[i:i + 2]):
            col = COLORS[(i + k) % len(COLORS)]
            fs = min(26, 118 / (max(len(w), 1) * 0.66))
            cs += f'<div class="c"><div class="h" style="background:{col};--fs:{fs:.1f}mm"><span>{w.upper()}</span></div><div class="im"><img src="{_jpg(img)}"></div></div>'
        if len(cards[i:i + 2]) == 1: cs += '<div class="c" style="border-color:transparent"></div>'
        pages.append(f'<div class="pg">{cs}</div>')
    _render(f'<html><head><style>{css}</style></head><body>{"".join(pages)}</body></html>', out, 'pdf')
    import sys  # mọi file PDF tải về phải có watermark logo Peekaboo
    sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), 'tools'))
    from pdf_watermark import mark
    mark(out)


def poster_png(title, items, out, bg='#ffcfd2', seed=3, big=False, ratio=1):
    """items: [(label, image_path)] đặt quanh hình elip; tên chủ đề trong khối màu ở giữa, mũi tên xoắn từ giữa ra từng hình.
    big=True: ít nhánh (≤6), hình to gấp ~1,7 lần, khối giữa nhỏ hơn, trang 1600×1080."""
    n = len(items); rnd = random.Random(seed); wide = big and n > 6   # 7-8 nhánh: trang rộng hơn để chữ không đè hình
    W, H = (1900, 1320) if wide else (1600, (1080 if big else 900)); cx, cy = W / 2, (650 if wide else 530 if big else H / 2)
    rx, ry = (720, 460) if wide else (600, 350) if big else (650, 318); S = (300 if wide else 360) if big else 215
    iw, ih = S, S - 30
    if ratio > 1:  # tranh ghép ngang (vd. can't ✗ | can ✓): trang to hơn, hình chữ nhật
        W, H = 2000, 1400; cx, cy = W / 2, 690; rx, ry = 740, 500; ih = 240; iw = int(ih * ratio)
    a0 = -math.pi / 2 - (math.pi / n if big and n % 2 else 0)
    bw, bh = (460, 220) if big else (540, 300)
    els, arrows = '', ''
    for k, (lab, img) in enumerate(items):
        a = a0 + 2 * math.pi * k / n
        x, y = cx + rx * math.cos(a), cy + ry * math.sin(a)
        bx = iw + 120  # hộp rộng hơn hình để nhãn dài không xuống dòng
        els += (f'<div class="it" style="left:{x - bx/2:.0f}px;top:{y - ih/2 - 30:.0f}px;width:{bx}px"><img src="{_jpg(img, 600 if ratio == 1 else 900)}" style="width:{iw}px;height:{ih}px">'
                f'<b>{lab}</b></div>')
        # mũi tên: từ mép khối giữa tới gần hình, có 1 vòng xoắn nhỏ
        sx, sy = cx + (bw / 2 - 20) * math.cos(a), cy + (bh / 2 - 30) * math.sin(a)
        ex, ey = x - (iw * .62) * math.cos(a), y - (ih * .62) * math.sin(a)
        if ratio > 1: ex, ey = x - (iw * .56) * math.cos(a), y - (ih * .5 + (80 if math.sin(a) < -0.1 else 40)) * math.sin(a)
        elif wide and math.sin(a) < -0.1: ex, ey = ex - 70 * math.cos(a), ey - 70 * math.sin(a)  # nhánh trên: dừng trước nhãn
        mx, my = (sx + ex) / 2, (sy + ey) / 2
        nx, ny = -(ey - sy), (ex - sx); L = math.hypot(nx, ny) or 1; nx, ny = nx / L, ny / L
        r = 16; sg = rnd.choice([-1, 1])
        lx, ly = mx + sg * nx * 14, my + sg * ny * 14
        arrows += (f'<path d="M{sx:.0f},{sy:.0f} Q{(sx+lx)/2 + sg*nx*30:.0f},{(sy+ly)/2 + sg*ny*30:.0f} {lx:.0f},{ly:.0f} '
                   f'a{r},{r} 0 1,{1 if sg > 0 else 0} {nx*sg*r*1.2:.0f},{ny*sg*r*1.2:.0f} '
                   f'Q{(lx+ex)/2 - sg*nx*24:.0f},{(ly+ey)/2 - sg*ny*24:.0f} {ex:.0f},{ey:.0f}" marker-end="url(#ah)"/>')
    fs = min(120 if not big else 100, (bw * 2) / max(len(title), 1))
    html = f"""<html><head><style>@font-face{{font-family:F;src:url('{_data(FONT).replace('image/ttf','font/ttf')}')}}
    body{{margin:0;width:{W}px;height:{H}px;background:#fff;font-family:F;position:relative;overflow:hidden}}
    .bl{{position:absolute;left:{cx-bw/2}px;top:{cy-bh/2}px;width:{bw}px;height:{bh}px;background:{bg};border-radius:46% 54% 42% 58% / 58% 40% 60% 42%;display:flex;align-items:center;justify-content:center}}
    .bl span{{font-size:{fs:.0f}px;color:#111;text-align:center;line-height:1;padding:0 20px}}
    .it{{position:absolute;text-align:center}}.it img{{object-fit:contain}}.it b{{display:block;white-space:nowrap;font-size:{38 if big else 26}px;color:#30428f;margin-top:-4px}}
    svg{{position:absolute;inset:0}} path{{fill:none;stroke:#111;stroke-width:5;stroke-linecap:round}}</style></head><body>
    <svg width="{W}" height="{H}"><defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10" style="stroke-width:2.2;fill:none"/></marker></defs>{arrows}</svg>
    <div class="bl"><span>{title}</span></div>{els}</body></html>"""
    _render(html, out, 'png', W, H)
