"""Thu sẵn giọng đọc cho Vườn Boo: doc/<câu viết gạch nối>.mp3 (tên file giống tenDoc trong vuon.js).
Cách dùng: pip install edge-tts; python3 doc.py danh-sach.json   (danh sách: {"ten-file": "câu đọc"}). File đã có thì bỏ qua.
Câu cần thu (cau.json, mục tu): từ, câu đố, nghĩa, câu điền từ (____ đọc là something), Is this a/an …?, Well done!, lời gọi về lớp."""
import asyncio, json, os, sys
import edge_tts

D = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'doc')


async def main():
    os.makedirs(D, exist_ok=True)
    sem = asyncio.Semaphore(8)

    async def mot(k, t):
        p = os.path.join(D, k + '.mp3')
        if os.path.exists(p):
            return
        async with sem:
            await edge_tts.Communicate(t, 'en-GB-SoniaNeural', rate='-15%').save(p)
    await asyncio.gather(*(mot(k, t) for k, t in json.load(open(sys.argv[1])).items()))

asyncio.run(main())
