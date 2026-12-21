"""Tạo mp3 giọng Ana + mốc thời gian từng chữ (JSON). Dùng: python tts.py out_dir items.json
items.json: [{"id": "...", "text": "...", "rate": "-25%"}]"""
import certifi, os, sys, json, asyncio, re
certifi.where = lambda: os.path.expanduser('~/.ccr/ca-bundle.crt')
import edge_tts
VOICE = "en-US-AnaNeural"
async def one(it, out):
    mp3 = os.path.join(out, it['id'] + '.mp3')
    if os.path.exists(mp3) and os.path.getsize(mp3) > 0 and not it.get('force'):
        return json.load(open(mp3[:-4] + '.json')) if os.path.exists(mp3[:-4] + '.json') else None
    c = edge_tts.Communicate(it['text'], VOICE, rate=it.get('rate', '-25%'), boundary="WordBoundary")
    words = []
    with open(mp3, 'wb') as f:
        async for ch in c.stream():
            if ch['type'] == 'audio': f.write(ch['data'])
            elif ch['type'] == 'WordBoundary':
                words.append([ch['text'], round(ch['offset'] / 1e7, 3), round((ch['offset'] + ch['duration']) / 1e7, 3)])
    json.dump({'text': it['text'], 'words': words}, open(mp3[:-4] + '.json', 'w'))
async def main():
    out = sys.argv[1]; items = json.load(open(sys.argv[2])); os.makedirs(out, exist_ok=True)
    for i in range(0, len(items), 6):
        await asyncio.gather(*[one(it, out) for it in items[i:i+6]])
    print('ok', len(items))
asyncio.run(main())
