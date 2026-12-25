#!/usr/bin/env python3
"""Rebuild the Starters Listening Part 3 pages from 3x3 picture sheets.

SRC   decrypted cambridge/starters (l3.json + media/*.jpg, for page sizes)
RAW   picture sheets named <set><a|b>.jpg: 3 rows (questions) x 3 columns (A B C)
OUT   where media/<set>-l3a.jpg and -l3b.jpg are written, same size as in SRC

Tick boxes are drawn exactly on the "spots" of l3.json, so the page data is unchanged.
"""
import json, os, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image, ImageDraw, ImageFont

SRC, RAW, OUT = (os.environ[k] for k in ('SRC', 'RAW', 'OUT'))
FONT = '/usr/share/fonts/truetype/liberation/LiberationSans-%s.ttf'
INK, FRAME = (25, 25, 25), (40, 40, 60)


def runs(white):
    """Three widest non-white stretches of a boolean 'this line is blank' array."""
    out, start = [], None
    for i, w in enumerate(list(white) + [True]):
        if not w and start is None:
            start = i
        elif w and start is not None:
            out.append((start, i))
            start = None
    return sorted(sorted(out, key=lambda r: r[0] - r[1])[:3])


def panels(path):
    im = Image.open(path).convert('RGB')
    blank = np.asarray(im).min(axis=2) > 236
    cols, rows = runs(blank.mean(axis=0) > .995), runs(blank.mean(axis=1) > .995)
    size = im.width
    assert len(cols) == len(rows) == 3, path
    for a, b in cols + rows:
        assert .24 * size < b - a < .36 * size, (path, cols, rows)
    cut = round(size * .008)  # drop the printed frame, a new one is drawn below
    return [[im.crop((x0 + cut, y0 + cut, x1 - cut, y1 - cut)) for x0, x1 in cols] for y0, y1 in rows]


def page(job):
    name, items, idx = job
    w, h = Image.open(f'{SRC}/{name}').size
    s = w / 1000
    im = Image.new('RGB', (w, h), 'white')
    d = ImageDraw.Draw(im)
    text = ImageFont.truetype(FONT % 'Regular', round(27 * s))
    bold = ImageFont.truetype(FONT % 'Bold', round(27 * s))
    pics = panels(f"{RAW}/{os.path.basename(name).replace('-l3', '').replace('.jpg', '')}.jpg")
    pos = [[(q['spots'][k][1] * w / 100, q['spots'][k][2] * h / 100) for k in 'ABC'] if q.get('spots') else None for q in items]
    if pos[0] is None:  # the example has no hotspots: same spacing as the next two rows
        y0 = sum(2 * p[1] - r[1] for p, r in zip(pos[1], pos[2])) / 3
        pos[0] = [(x, y0) for x, _ in pos[1]]
    pitch_y = min(pos[i + 1][0][1] - pos[i][0][1] for i in (0, 1))
    pitch_x = min(pos[0][i + 1][0] - pos[0][i][0] for i in (0, 1))
    box = 40 * s
    side = min(pitch_x - 22 * s, pitch_y - box - 66 * s, pos[0][0][1] - box / 2 - 52 * s)
    shift = 22 * s  # letter + box are centred under the picture
    shift += max(0, pos[0][2][0] - shift + side / 2 - (w - 8 * s))  # keep column C on the page
    left = pos[0][0][0] - shift - side / 2
    top = min(y for _, y in pos[0]) - box / 2 - 10 * s - side - 42 * s
    if top > 60 * s and idx == 0:
        d.text((left, top - 44 * s), 'Listen and tick (', font=bold, fill=INK)
        x = left + d.textlength('Listen and tick (', font=bold)
        tick(d, x + 12 * s, top - 28 * s, 24 * s)
        d.text((x + 26 * s, top - 44 * s), ') the box. There is one example.', font=bold, fill=INK)
    for q, row, spots in zip(items, pics, pos):
        base = min(y for _, y in spots) - box / 2 - 10 * s
        y = base - side - 38 * s
        assert y >= 0, (name, q['no'], y)
        x = left
        if q['no']:
            d.text((x, y), str(q['no']), font=bold, fill=INK)
            x += 40 * s
        d.text((x, y), q['text'], font=text, fill=INK)
        for k, pic, (cx, cy) in zip('ABC', row, spots):
            x0, y0, n = round(cx - shift - side / 2), round(base - side), round(side)
            assert x0 >= 0 and x0 + n <= w, (name, q['no'], k)
            im.paste(pic.resize((n, n), Image.LANCZOS), (x0, y0))
            d.rectangle((x0, y0, x0 + n, y0 + n), outline=FRAME, width=max(2, round(2 * s)))
            d.text((cx - box / 2 - 34 * s, cy), k, font=bold, fill=INK, anchor='lm')
            d.rectangle((cx - box / 2, cy - box / 2, cx + box / 2, cy + box / 2), outline=INK, width=max(2, round(2 * s)))
            if q.get('example') and q['answer'] == k:
                tick(d, cx, cy, 26 * s)
    os.makedirs(os.path.dirname(f'{OUT}/{name}'), exist_ok=True)
    im.save(f'{OUT}/{name}', quality=88, optimize=True)
    return name


def tick(d, cx, cy, n):
    d.line([(cx - n * .42, cy), (cx - n * .12, cy + n * .36), (cx + n * .45, cy - n * .42)], fill=INK, width=max(3, round(n * .17)), joint='curve')


def main():
    jobs = []
    for paper in json.load(open(f'{SRC}/l3.json'))['papers']:
        for part in paper['parts']:
            a, b = part['images'][0], part['images'][-1]
            if not a.endswith('-l3a.jpg') or a.startswith('media/pk'):
                continue
            jobs += [(a, part['items'][:3], 0), (b, part['items'][3:], 1)]
    with ProcessPoolExecutor(4) as ex:
        print(len(list(ex.map(page, jobs))), 'pages')


if __name__ == '__main__':
    sys.exit(main())
