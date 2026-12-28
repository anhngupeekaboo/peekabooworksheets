"""Xuất lại PDF bài tập in của vài Day từ chính trang bài đang có trên web (không cần dữ liệu Wordwall cũ).

Dùng:  python3 kids/_src/pdf_day.py starters-a 7-8 9-10
Từ và hình lấy từ bài Flashcards (bai-1) của Day, khung trang và watermark như wwkids.py."""
import json, os, re, sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import wwkids


def main():
    slug, days = sys.argv[1], sys.argv[2:]
    spec = json.load(open(os.path.join(wwkids.SRC, 'levels', slug.replace('-', '_') + '.json')))
    plan = []
    for d in spec['days']:
        if d['day'] not in days: continue
        s = open(os.path.join(wwkids.KIDS, slug, 'day' + d['day'], 'bai-1', 'index.html')).read()
        m = re.search(r'window\.SK\s*=\s*', s)
        cards = json.JSONDecoder().raw_decode(s[m.end():])[0]['cards']
        plan.append((d, [{'word': c['word'], 'sub': c.get('sentText', ''), 'img': c['img']} for c in cards if c.get('img')]))
    assert len(plan) == len(days), 'thiếu Day trong levels/*.json'
    wwkids.build_pdfs(spec, plan)
    print('ok', slug, *days)


if __name__ == '__main__':
    main()
