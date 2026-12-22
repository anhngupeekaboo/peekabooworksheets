"""Giọng đọc hướng dẫn: tiếng Việt (bấm loa mới đọc) và tiếng Anh (đọc tự động khi vào bài) cho mọi trang bài SK.
Tên file theo mã băm FNV-1a của câu hướng dẫn (sk.js tính cùng mã): v-<hash>.mp3, e-<hash>.mp3 trong superkids/assets/audio.
Dùng: python superkids/_src/ins_tts.py"""
import certifi, os, re, json, glob, asyncio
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


async def one(text, vi, sem):
    mp3 = os.path.join(OUT, ('v-' if vi else 'e-') + h(text) + '.mp3')
    if os.path.exists(mp3) and os.path.getsize(mp3): return 0
    async with sem:
        c = edge_tts.Communicate(speakable(text, vi), 'vi-VN-HoaiMyNeural' if vi else 'en-US-AnaNeural', rate='-10%' if vi else '-20%')
        await c.save(mp3)
    return 1


async def main():
    vi, en = set(), set()
    for f in glob.glob(os.path.join(ROOT, 'kids/**/index.html'), recursive=True) + glob.glob(os.path.join(ROOT, 'superkids/**/index.html'), recursive=True):
        m = re.search(r'"ins": (\{"en": .*?\})', open(f, encoding='utf-8').read())
        if not m: continue
        d = json.loads(m.group(1))
        if d.get('vi'): vi.add(d['vi'])
        if d.get('en') and not d.get('audio'): en.add(d['en'])
    sem = asyncio.Semaphore(6)
    n = await asyncio.gather(*[one(t, True, sem) for t in vi], *[one(t, False, sem) for t in en])
    print('ok', len(vi), 'vi', len(en), 'en', sum(n), 'new')
asyncio.run(main())
