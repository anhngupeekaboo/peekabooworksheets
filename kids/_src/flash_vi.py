"""Mặt sau thẻ Flashcard: nghĩa tiếng Việt + giọng đọc tiếng Việt (edge-tts, HoaiMyNeural).

Nghĩa lấy theo thứ tự: flash_vi.json ("fix": nghĩa gọn thay cho nghĩa cũ quá dài) → "vi" của thẻ (hoặc phần "từ – nghĩa") → flash_vi.json ("words").
Chạy: python3 kids/_src/flash_vi.py   → tạo audio còn thiếu và superkids/assets/vi/map.json, in ra từ chưa có nghĩa.
Khi thêm Day mới: chạy lại, điền các từ còn thiếu vào "words" rồi chạy lần nữa."""
import asyncio, glob, hashlib, json, os, re, ssl, sys

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
OUT = os.path.join(ROOT, 'superkids/assets/vi')
VI = re.compile('[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]', re.I)
DATA = json.load(open(os.path.join(HERE, 'flash_vi.json')))


def key(w):
    return re.sub(r'[.!?]+$', '', w.replace('’', "'").strip().lower()).strip()


def meaning(c):
    """Giống hàm viOf trong superkids/assets/sk.js."""
    word = c['word'] or c.get('sentText', '')
    p = re.split(r'\s+[–—]\s+', word); vi = c.get('vi')
    if len(p) > 1 and VI.search(p[1]) and not VI.search(p[0]): word, vi = p[0], vi or p[1]
    k = key(word)
    return k, DATA['fix'].get(k) or vi or DATA['words'].get(k)


def spoken(t):
    t = re.sub(r'\([^)]*\)', '', t).replace('…', ' ')
    return re.sub(r'\s+', ' ', re.sub(r'\s*[/;]\s*', ', ', t)).strip()


async def tts(items):
    import edge_tts
    sem = asyncio.Semaphore(10); fail = []
    async def one(t, f):
        async with sem:
            for k in range(4):
                try:
                    await edge_tts.Communicate(spoken(t), 'vi-VN-HoaiMyNeural', rate='-8%').save(f + '.part'); os.replace(f + '.part', f); return
                except Exception as e:
                    err = e; await asyncio.sleep(1 + k)
            fail.append((t, str(err)[:80]))
    await asyncio.gather(*(one(t, f) for t, f in items))
    return fail


def main():
    texts, missing = {}, {}
    for f in sorted(glob.glob(ROOT + '/kids/*/day*/bai-*/index.html') + glob.glob(ROOT + '/superkids/*/day*/bai-*/index.html')):
        m = re.search(r'window\.SK\s*=\s*(\{.*?\});?\s*</script>', open(f).read(), re.S)
        if not m: continue  # trang dùng khung khác, không có thẻ SK
        c = json.loads(m[1])
        if c.get('type') != 'flash': continue
        for x in c['cards']:
            k, v = meaning(x)
            if v: texts[v] = hashlib.sha1(v.encode()).hexdigest()[:10]
            else: missing[k] = os.path.relpath(f, ROOT)
    os.makedirs(OUT, exist_ok=True)
    todo = [(t, os.path.join(OUT, h + '.mp3')) for t, h in texts.items() if not os.path.exists(os.path.join(OUT, h + '.mp3'))]
    print(len(texts), 'nghĩa,', len(todo), 'audio cần tạo,', len(missing), 'từ chưa có nghĩa')
    for k, f in missing.items(): print('  THIẾU:', k, '|', f)
    if '--check' in sys.argv: return
    fail = asyncio.run(tts(todo))
    for x in fail: print('  LỖI:', *x)
    json.dump({'fix': DATA['fix'], 'words': DATA['words'], 'audio': {t: h for t, h in texts.items() if os.path.exists(os.path.join(OUT, h + '.mp3'))}},
              open(os.path.join(OUT, 'map.json'), 'w'), ensure_ascii=False, separators=(',', ':'))


if __name__ == '__main__':
    main()
