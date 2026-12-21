"""Video mẫu thuyết trình: mỗi câu 1 cảnh (hình to ở trên), phụ đề chữ to ở dải dưới, tô vàng từng chữ khi giọng Ana đọc tới.
make_video(slides, audio_dir, out_mp4, title)
slides: [(audio_id, image_path, mascot?)] – mascot: tên file trong assets/mascot (logo + mascot Peekaboo) – audio_id có sẵn <audio_dir>/<id>.mp3 + .json (mốc thời gian từng chữ, từ tts.py)."""
import json, os, re, subprocess, tempfile
from PIL import Image, ImageDraw, ImageFont

FONT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets', 'Fredoka-Bold.ttf')
W, H = 1920, 1080
BAND = (60, 790, 1860, 1050)     # dải phụ đề, nằm dưới hình nên không che hình
NAVY, GRAY, HL = (48, 66, 143), (70, 70, 80), (255, 216, 77)
GAP = 0.7                        # nghỉ sau mỗi câu (giây)


def _bg():
    im = Image.new('RGB', (W, H), (255, 253, 246)); d = ImageDraw.Draw(im)
    for y in range(H):  # nền xanh nhạt → kem
        t = y / H; d.line([(0, y), (W, y)], fill=(int(231 + 24 * t), int(246 + 7 * t), int(255 - 9 * t)))
    for cx, cy, r, c in [(1820, 140, 70, (255, 214, 232)), (90, 640, 60, (220, 245, 225))]:
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=c)
    return im


def _layout(words, font, maxw):
    """Chia chữ thành dòng; trả [(word, x, y_line)] theo toạ độ trong dải."""
    sp = font.getlength(' '); lines, cur, wsum = [], [], 0
    for w in words:
        lw = font.getlength(w)
        if cur and wsum + sp + lw > maxw: lines.append(cur); cur, wsum = [], 0
        cur.append(w); wsum += (sp if len(cur) > 1 else 0) + lw
    if cur: lines.append(cur)
    return lines


def _frame(base, tokens, hl, font, size):
    im = base.copy(); d = ImageDraw.Draw(im)
    x0, y0, x1, y1 = BAND
    d.rounded_rectangle(BAND, 40, fill=(255, 255, 255), outline=(255, 210, 227), width=6)
    lines = _layout([t for t in tokens], font, x1 - x0 - 120)
    lh = size * 1.3; top = (y0 + y1) / 2 - lh * len(lines) / 2
    k = 0; sp = font.getlength(' ')
    for li, ln in enumerate(lines):
        tw = sum(font.getlength(w) for w in ln) + sp * (len(ln) - 1)
        x = (x0 + x1) / 2 - tw / 2; y = top + li * lh
        for w in ln:
            lw = font.getlength(w)
            if k == hl:
                d.rounded_rectangle([x - 12, y + 4, x + lw + 12, y + lh - 2], 22, fill=HL)
            d.text((x, y + lh * .1), w, font=font, fill=NAVY if k == hl else GRAY)
            x += lw + sp; k += 1
    return im


ASSETS = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'assets')


def _brand(im, mascot):
    """Logo Peekaboo góc trên trái + mascot Peekaboo góc phải, đứng trên dải phụ đề."""
    logo = Image.open(os.path.join(ASSETS, 'logo.png')).convert('RGBA')
    lw = 300; logo = logo.resize((lw, int(logo.height * lw / logo.width)), Image.LANCZOS)
    d = ImageDraw.Draw(im)
    d.rounded_rectangle([18, 22, 18 + lw + 28, 22 + logo.height + 26], 26, fill=(255, 255, 255), outline=(255, 210, 227), width=4)
    im.paste(logo, (32, 35), logo)
    if mascot:
        m = Image.open(os.path.join(ASSETS, 'mascot', mascot + '.png')).convert('RGBA')
        mw = 250; m = m.resize((mw, int(m.height * mw / m.width)), Image.LANCZOS)
        im.paste(m, (W - mw - 22, BAND[1] - m.height + 18), m)
    return im


def _base(img_path, mascot=None):
    im = _bg()
    if img_path:
        pic = Image.open(img_path).convert('RGB'); s = min(1500 / pic.width, 730 / pic.height)
        pic = pic.resize((int(pic.width * s), int(pic.height * s)), Image.LANCZOS)
        # nền trắng của hình → bo góc thẻ trắng
        card = Image.new('RGB', (pic.width + 40, pic.height + 30), (255, 255, 255))
        card.paste(pic, (20, 15))
        m = Image.new('L', card.size, 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, card.width - 1, card.height - 1], 40, fill=255)
        im.paste(card, ((W - card.width) // 2, 400 - card.height // 2), m)
    return _brand(im, mascot)


def make_video(slides, audio_dir, out_mp4, size=76):
    font = ImageFont.truetype(FONT, size)
    tmp = tempfile.mkdtemp(); lst, alst, n = [], [], 0
    sil = os.path.join(tmp, 'sil.mp3')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', str(GAP), '-b:a', '48k', sil], check=True)
    for sl in slides:
        sid, img = sl[0], sl[1]; mascot = sl[2] if len(sl) > 2 else None
        J = json.load(open(os.path.join(audio_dir, sid + '.json')))
        text = J['text']; toks = text.split()
        # nối mốc thời gian (word boundary bỏ dấu câu) với token hiển thị
        bounds, wi = [], 0
        for t in toks:
            core = re.sub(r"[^\w']", '', t).lower()
            while wi < len(J['words']) and re.sub(r"[^\w']", '', J['words'][wi][0]).lower() != core: wi += 1
            bounds.append(J['words'][wi] if wi < len(J['words']) else None); wi += 1
        dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', os.path.join(audio_dir, sid + '.mp3')], capture_output=True, text=True).stdout)
        base = _base(img, mascot)
        segs = []  # (hl, start, end)
        t0 = 0.0
        starts = [b[1] if b else None for b in bounds]
        first = next((s for s in starts if s is not None), 0)
        segs.append((-1, 0, first))
        for k, b in enumerate(bounds):
            if b is None: continue
            nxt = next((starts[j] for j in range(k + 1, len(starts)) if starts[j] is not None), None)
            end = nxt if nxt is not None else max(b[2] + .25, b[2])
            segs.append((k, b[1], min(end, dur)))
        last = segs[-1][2]
        segs.append((-1, last, dur + GAP))
        for hl, a, b in segs:
            if b - a < 0.02: continue
            f = os.path.join(tmp, f'f{n:04d}.png'); n += 1
            _frame(base, toks, hl, font, size).save(f)
            lst.append(f"file '{f}'\nduration {b - a:.3f}")
        alst += [f"file '{os.path.join(audio_dir, sid + '.mp3')}'", f"file '{sil}'"]
    lst.append(lst[-1].split('\n')[0])  # concat demuxer cần lặp khung cuối
    open(os.path.join(tmp, 'v.txt'), 'w').write('\n'.join(lst))
    open(os.path.join(tmp, 'a.txt'), 'w').write('\n'.join(alst))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', os.path.join(tmp, 'a.txt'), '-ac', '1', '-ar', '24000', '-b:a', '96k', os.path.join(tmp, 'a.m4a')], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', os.path.join(tmp, 'v.txt'), '-i', os.path.join(tmp, 'a.m4a'),
                    '-vf', 'fps=25,format=yuv420p', '-c:v', 'libx264', '-preset', 'medium', '-crf', '23', '-tune', 'stillimage', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', out_mp4], check=True)
    return out_mp4
