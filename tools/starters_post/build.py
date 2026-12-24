#!/usr/bin/env python3
"""Build a GRF Starters C "post" worksheet day (Flashcards, Matching, Anagram,
post-reading MCQ, listening dictation) from a spec module.

Usage: python3 tools/starters_post/build.py tools/starters_post/day17.py

The pages reuse the approved Day 15/16 pages as templates: only the data line
and the header texts are swapped, so look and behaviour stay identical.
"""
import asyncio, html, importlib.util, json, os, re, shutil, subprocess, sys, tempfile
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
T16 = os.path.join(ROOT, 'starters-c-day16')
T15 = os.path.join(ROOT, 'starters-c-day15')
VOICE = 'en-US-JennyNeural'


def load_spec(path):
    s = importlib.util.spec_from_file_location('spec', path)
    m = importlib.util.module_from_spec(s)
    s.loader.exec_module(m)
    return m


def jd(o):
    return json.dumps(o, ensure_ascii=False)


# ---------------------------------------------------------------- images
_pages = {}


def page_img(pdf, page, dpi=220):
    key = (pdf, page, dpi)
    if key not in _pages:
        d = tempfile.mkdtemp()
        subprocess.run(['pdftoppm', '-r', str(dpi), '-jpeg', '-jpegopt', 'quality=95',
                        '-f', str(page), '-l', str(page), '-singlefile', pdf, os.path.join(d, 'p')], check=True)
        _pages[key] = Image.open(os.path.join(d, 'p.jpg')).convert('RGB')
    return _pages[key]


def crop(pdf, page, box, out, kind='vocab'):
    """box is measured on a 110 dpi render (909 px wide A4)."""
    if page is None:  # an existing image file; box (optional) in its own pixels
        im = Image.open(pdf).convert('RGB')
        c = im.crop(box) if box else im
    else:
        im = page_img(pdf, page)
        k = 220 / 110
        c = im.crop(tuple(int(v * k) for v in box))
    if kind == 'vocab':
        c.thumbnail((440, 320))
        bg = Image.new('RGB', (480, 360), 'white')
        bg.paste(c, ((480 - c.width) // 2, (360 - c.height) // 2))
        c = bg
    else:
        if c.width > 1200:
            c = c.resize((1200, round(c.height * 1200 / c.width)))
    c.save(out, quality=88)


# ---------------------------------------------------------------- audio
async def _tts(jobs):
    ca = os.path.expanduser('~/.ccr/ca-bundle.crt')
    if os.path.exists(ca):  # sandbox egress proxy re-terminates TLS
        import certifi
        certifi.where = lambda: ca
    import edge_tts
    proxy = os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
    sem = asyncio.Semaphore(6)

    async def one(text, path):
        async with sem:
            for i in range(4):
                try:
                    await edge_tts.Communicate(text, VOICE, rate='-8%', proxy=proxy).save(path)
                    return
                except Exception:
                    await asyncio.sleep(2 + i * 2)
            raise RuntimeError('tts failed: ' + text)
    await asyncio.gather(*(one(t, p) for t, p in jobs))


def tts(jobs, force=False):
    todo = [(t, p) for t, p in jobs if force or not os.path.exists(p) or os.path.getsize(p) < 500]
    if todo:
        asyncio.run(_tts(todo))


# ---------------------------------------------------------------- templating
def sub1(pat, rep, text, flags=0):
    new, n = re.subn(pat, lambda m: rep, text, count=1, flags=flags)
    if n != 1:
        raise SystemExit('pattern not found: ' + pat)
    return new


def header(t, spec, n, title, sub, rub):
    t = sub1(r'<title>[^<]*</title>', f'<title>Bài {n} – {html.escape(title)} · Starters Day {spec.DAY} · Peekaboo</title>', t)
    t = sub1(r'<div class="crumb"><a href="\.\./">[^<]*</a> · Bài \d+</div>',
             f'<div class="crumb"><a href="../">GRF Starters C · Day {spec.DAY} · {html.escape(spec.SHORT)}</a> · Bài {n}</div>', t)
    t = sub1(r'<h1>[^<]*</h1><p class="sub">[^<]*</p>',
             f'<h1>Bài {n} – {html.escape(title)}</h1><p class="sub">{html.escape(sub)}</p>', t)
    if rub is None:
        k = 1
    else:
        t, k = re.subn(r'(<div class="rub"[^>]*>)<p>.*?</p>(</div>)', lambda m: m.group(1) + rub + m.group(2), t, count=1, flags=re.S)
    assert k == 1, 'rub not found'
    t = re.sub(r'<p class="foot">[^<]*</p>',
               f'<p class="foot">PEEKABOO ENGLISH CENTER · anhngupeekaboo.com · Cambridge Pre A1 Starters · {html.escape(spec.SOURCE)}</p>', t)
    return t


def data_line(t, name, value):
    return sub1(r'^const ' + name + r'=\[.*?\];', f'const {name}={jd(value)};', t, re.M)


def speak(s):
    s = re.sub(r'<[^>]+>', '', s)
    return re.sub(r'[✓✗✔✘“”]', '', s).strip()


def write(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(text)


def read(path):
    with open(path, encoding='utf-8') as f:
        return f.read()


# ---------------------------------------------------------------- page kinds
def vocab_items(spec, words):
    out = []
    for w in words:
        v = spec.VOCAB[w]
        out.append({'w': w, 'img': f'../assets/img/{v["img"]}.jpg', 'vi': v['vi'], 's': v['s'],
                    'a': f'../assets/audio/w-{slug(w)}.mp3', 'as': f'../assets/audio/s-{slug(w)}.mp3'})
    return out


def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')


def page_flash(spec, n, p):
    items = vocab_items(spec, p['words'])
    t = read(os.path.join(T16, 'bai-1/index.html'))
    k = len(items)
    t = header(t, spec, n, 'Flashcards', f'{k} từ vựng trong bài · ảnh + nghĩa tiếng Việt · audio tự phát',
               f'<p>📖 <b>{k} từ</b> trong bài {html.escape(spec.SOURCE)} · Mặt trước: <b>từ tiếng Anh</b> · Mặt sau: <b>ảnh + nghĩa tiếng Việt</b> · 🔊 audio tự phát · bật <b>Tự lật</b> / <b>Tự chuyển</b> để thẻ tự chạy.</p>')
    t = t.replace('📋 20 từ vựng', f'📋 {k} từ vựng').replace('<p>20 từ · audio', f'<p>{k} từ · audio')
    t = t.replace('../assets/img/teddy.jpg', items[0]['img'])
    t = data_line(t, 'CARDS', items)
    return t, f'{k} từ vựng trong bài · ảnh + nghĩa tiếng Việt · audio tự phát, tự lật, tự chuyển', items[0]['img'][3:]


def page_match(spec, n, p):
    items = [{k: v for k, v in i.items() if k != 's' and k != 'as'} for i in vocab_items(spec, p['words'])]
    assert len(items) == 20
    t = read(os.path.join(T16, 'bai-2/index.html'))
    t = header(t, spec, n, 'Matching', 'Nối từ vựng với hình · 2 lượt × 10 từ',
               '<p>🔗 Chạm vào <b>một từ</b> ở cột trái, rồi chạm vào <b>hình đúng</b> ở cột phải · 🔊 nghe từ · <b>2 lượt × 10 từ</b> · hình được <b>đảo thứ tự</b> mỗi lượt.</p>')
    t = data_line(t, 'W', items)
    return t, 'Nối từ với hình · 2 lượt × 10 từ · đảo thứ tự mỗi lượt', items[1]['img'][3:]


def page_anagram(spec, n, p):
    items = [{k: v for k, v in i.items() if k != 's' and k != 'as'} for i in vocab_items(spec, p['words'])]
    k = len(items)
    t = read(os.path.join(T16, 'bai-3/index.html'))
    t = header(t, spec, n, 'Anagram', f'Chạm chữ cái để xếp thành từ đúng · {k} từ có hình',
               f'<p>🔤 <b>Sắp xếp chữ cái thành từ đúng</b> theo hình. Chạm vào <b>chữ cái</b> để đặt vào ô trống (không cần gõ). Chạm vào ô đã có chữ để lấy chữ ra. Có {k} từ.</p>')
    t = t.replace('Từ 1 / 10', f'Từ 1 / {k}')
    t = data_line(t, 'W', items)
    return t, f'Xếp chữ cái thành từ · {k} từ có hình', items[2]['img'][3:]


def page_mcq(spec, n, p, jobs):
    secs, qn = [], 0
    pre = p['id']
    for si, s in enumerate(p['secs']):
        qs = []
        for q in s['qs']:
            qn += 1
            base = f'../assets/audio/{pre}-q{qn}'
            jobs.append((speak(q['q']), os.path.join(spec.OUT, 'assets/audio', f'{pre}-q{qn}.mp3')))
            for k, o in enumerate(q['o']):
                jobs.append((speak(o), os.path.join(spec.OUT, 'assets/audio', f'{pre}-q{qn}{"abc"[k]}.mp3')))
            qs.append({'q': q['q'], 'o': q['o'], 'a': q['a'], 'src': base})
        ta = ''
        if s.get('text'):
            ta = f'../assets/audio/{pre}-text{si + 1}.mp3'
            jobs.append((re.sub(r'<[^>]+>', '', s['text']), os.path.join(spec.OUT, 'assets/audio', f'{pre}-text{si + 1}.mp3')))
        secs.append({'title': s['title'], 'tag': f'Câu {qn - len(qs) + 1}–{qn}', 'img': f'../assets/img/{s["img"]}.jpg',
                     'alt': s.get('alt', s['title']), 'text': s.get('text', ''), 'ta': ta, 'qs': qs})
    t = read(os.path.join(T16, 'bai-4/index.html'))
    t = header(t, spec, n, p['title'], p['sub'], p['rub'])
    t = data_line(t, 'SECS', secs)
    return t, p['sub'], secs[0]['img'][3:]


KINDS = {'flash': page_flash, 'match': page_match, 'anagram': page_anagram}


def page_dict(spec, n, p):
    from dictation import render_dictation
    return render_dictation(spec, n, p, T15, header)


def build(spec):
    out = spec.OUT = os.path.join(ROOT, f'starters-c-day{spec.DAY}')
    os.makedirs(os.path.join(out, 'assets/img'), exist_ok=True)
    os.makedirs(os.path.join(out, 'assets/audio'), exist_ok=True)
    for f in ('logo.png', 'logo-icon.png'):
        shutil.copy(os.path.join(T16, 'assets', f), os.path.join(out, 'assets', f))
    # images
    for name, (pdf, page, box, kind) in spec.CROPS.items():
        dst = os.path.join(out, 'assets/img', name + '.jpg')
        if not os.path.exists(dst):
            crop(pdf, page, box, dst, kind)
    jobs = []
    for w, v in spec.VOCAB.items():
        jobs.append((w, os.path.join(out, 'assets/audio', f'w-{slug(w)}.mp3')))
        jobs.append((v['s'], os.path.join(out, 'assets/audio', f's-{slug(w)}.mp3')))
    cards = []
    for i, p in enumerate(spec.PAGES, 1):
        if p['kind'] == 'mcq':
            t, desc, img = page_mcq(spec, i, p, jobs)
            label = p['title']
        elif p['kind'] == 'dict':
            sys.path.insert(0, os.path.dirname(__file__))
            t, desc, img, more = page_dict(spec, i, p)
            jobs += more
            label = p['title']
        else:
            t, desc, img = KINDS[p['kind']](spec, i, p)
            label = {'flash': 'Flashcards', 'match': 'Matching', 'anagram': 'Anagram'}[p['kind']]
        write(os.path.join(out, f'bai-{i}/index.html'), t)
        cards.append((i, label, p.get('card', desc), img))
    tts(jobs)
    # index
    t = read(os.path.join(T16, 'index.html'))
    t = sub1(r'<title>[^<]*</title>', f'<title>Day {spec.DAY} · {html.escape(spec.SKILL)} · GRF Starters C · {html.escape(spec.SOURCE)} · Peekaboo</title>', t)
    t = sub1(r'<h1>[^<]*</h1><p class="sub">[^<]*</p>',
             f'<h1>Day {spec.DAY} · {html.escape(spec.SKILL)} · {html.escape(spec.SOURCE)}</h1><p class="sub">{len(cards)} bài tập online · làm theo thứ tự từ Bài 1 đến Bài {len(cards)}</p>', t)
    items = ''.join(f'<a class="it" href="bai-{i}/"><img src="{img}" alt=""><span><b>Bài {i} · {html.escape(lb)}</b><small>{html.escape(d)}</small></span><i>▶</i></a>\n'
                    for i, lb, d, img in cards)
    t = sub1(r'(<a class="it".*?</a>\n?)+', items, t, re.S)
    t = re.sub(r'<p class="foot">[^<]*</p>', f'<p class="foot">PEEKABOO ENGLISH CENTER · anhngupeekaboo.com · Tranh: {html.escape(spec.CREDIT)} · Audio: giọng Jenny (en-US)</p>', t)
    write(os.path.join(out, 'index.html'), t)
    print('built', out, len(cards), 'pages,', len(jobs), 'audio jobs')


if __name__ == '__main__':
    build(load_spec(sys.argv[1]))
