"""Giọng đọc hướng dẫn: tiếng Việt (bấm loa mới đọc) và tiếng Anh (đọc tự động khi vào bài) cho mọi trang bài SK.
Tên file theo mã băm FNV-1a của câu hướng dẫn (sk.js tính cùng mã): v-<hash>.mp3, e-<hash>.mp3 trong superkids/assets/audio.
Dùng: python superkids/_src/ins_tts.py"""
import certifi, os, re, sys, json, glob, asyncio
certifi.where = lambda: os.path.expanduser('~/.ccr/ca-bundle.crt')
import edge_tts
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'superkids/assets/audio')


def h(t):
    x = 0x811c9dc5
    for b in t.encode('utf-8'):
        x = ((x ^ b) * 0x01000193) & 0xffffffff
    return format(x, '08x')


def speakable(t, vi):
    rep = {'🔊': ' loa ' if vi else ' speaker ', '🎤': ' micro ', '✔': ' dấu đúng ', '✘': ' dấu sai ', '→': ', rồi ' if vi else ', then ', '…': '...'}
    for a, b in rep.items(): t = t.replace(a, b)
    t = re.sub(r'[\U0001F000-\U0001FFFF\u2600-\u27BF\uFE0F]', '', t)
    return re.sub(r'\s+', ' ', t).strip()


# tiếng Anh: Kids – Starters giọng Bé gái (Maisie, e-…); Movers trở lên giọng Người dẫn (Guy, n-…)
async def one(text, vi, sem, upper=False, force=False):
    pre = 'v-' if vi else ('n-' if upper else 'e-')
    mp3 = os.path.join(OUT, pre + h(text) + '.mp3')
    if os.path.exists(mp3) and os.path.getsize(mp3) and not force: return 0
    voice = 'vi-VN-HoaiMyNeural' if vi else ('en-US-GuyNeural' if upper else 'en-GB-MaisieNeural')
    async with sem:
        for lan in range(6):   # máy chủ giọng đọc hay ngắt giữa chừng: thử lại
            try: await edge_tts.Communicate(speakable(text, vi), voice, rate='-10%' if vi else '-20%').save(mp3); break
            except Exception:
                if lan == 5: raise
                await asyncio.sleep(1 + lan)
    return 1


async def main():
    vi, en, up = set(), set(), set()
    for f in glob.glob(os.path.join(ROOT, 'kids/**/index.html'), recursive=True) + glob.glob(os.path.join(ROOT, 'superkids/**/index.html'), recursive=True) + glob.glob(os.path.join(ROOT, 'cambridge/topics/*/*/bai-*/index.html')) + glob.glob(os.path.join(ROOT, 'noidung/*/*-shadowing/index.html')):
        m = re.search(r'"ins": (\{"en": .*?\})', open(f, encoding='utf-8').read())
        if not m: continue
        d = json.loads(m.group(1))
        if d.get('vi'): vi.add(d['vi'])
        if d.get('en') and not d.get('audio'): (up if re.search(r'/(movers|flyers)-', f) else en).add(d['en'])
    sem = asyncio.Semaphore(4)
    force = '--force' in sys.argv
    n = await asyncio.gather(*[one(t, True, sem) for t in vi], *[one(t, False, sem, False, force) for t in en], *[one(t, False, sem, True, force) for t in up])
    print('ok', len(vi), 'vi', len(en), 'en', len(up), 'en-movers+', sum(n), 'new')
asyncio.run(main())
