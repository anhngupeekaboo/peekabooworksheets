"""Tạo mp3 giọng Ana + mốc thời gian từng chữ (JSON). Dùng: python tts.py out_dir items.json
items.json: [{"id": "...", "text": "...", "rate": "-25%"}]"""
import certifi, os, sys, json, asyncio, re
certifi.where = lambda: os.path.expanduser('~/.ccr/ca-bundle.crt')
import edge_tts
# Giọng theo cấp độ (yêu cầu của cô): Kids – Pre Starters – Starters luân phiên Bé gái (Maisie) / Bé trai (Ana);
# Movers trở lên luân phiên Người dẫn (Guy) / Cô giáo Ms March (Sonia). Luân phiên ổn định theo mã băm của id.
KIDS = ("en-GB-MaisieNeural", "en-US-AnaNeural")
UPPER = ("en-US-GuyNeural", "en-GB-SoniaNeural")
def voice_for(out, iid):
    vs = UPPER if re.search(r'(movers|flyers)', out.replace('\\', '/')) else KIDS
    if re.match(r'(f|i|l)-', iid): return KIDS[0]          # phản hồi, hướng dẫn, chữ cái dùng chung: giọng bé gái
    x = 0x811c9dc5
    for b in iid.encode('utf-8'): x = ((x ^ b) * 0x01000193) & 0xffffffff
    return vs[x & 1]
async def one(it, out):
    mp3 = os.path.join(out, it['id'] + '.mp3')
    if os.path.exists(mp3) and os.path.getsize(mp3) > 0 and not it.get('force'):
        return json.load(open(mp3[:-4] + '.json')) if os.path.exists(mp3[:-4] + '.json') else None
    for k in range(4):
        try:
            c = edge_tts.Communicate(it['text'], it.get('voice') or voice_for(out, it['id']), rate=it.get('rate', '-25%'), boundary="WordBoundary")
            words, buf = [], bytearray()
            async for ch in c.stream():
                if ch['type'] == 'audio': buf += ch['data']
                elif ch['type'] == 'WordBoundary':
                    words.append([ch['text'], round(ch['offset'] / 1e7, 3), round((ch['offset'] + ch['duration']) / 1e7, 3)])
            if not buf: raise RuntimeError('empty audio')
            open(mp3, 'wb').write(buf)
            json.dump({'text': it['text'], 'words': words}, open(mp3[:-4] + '.json', 'w'))
            return
        except Exception as e:
            if k == 3: print('FAIL', it['id'], e); return
            await asyncio.sleep(2 + 3 * k)
async def main():
    out = sys.argv[1]; items = json.load(open(sys.argv[2])); os.makedirs(out, exist_ok=True)
    for i in range(0, len(items), 6):
        await asyncio.gather(*[one(it, out) for it in items[i:i+6]])
    print('ok', len(items))
asyncio.run(main())
