"""Từ vựng theo Day cho game What's Missing (giaovien/game.js). Chạy lại sau khi thêm Day hoặc sửa flashcard:
    python3 tools/game_words.py
Đọc thẳng từ các bài flashcard của từng Day (danh sách Day: office/days.json), ghi mỗi cấp độ một file:
  giaovien/tu/<cấp>.json   [["1-2", "Day 1–2 · School things", [["notebook", "kids/pre-starters-a/img/….jpg"], …]], …]
  giaovien/tu/anh.json     {"từ": "ảnh"}: tìm ảnh cho từ thầy cô tự ghi
Ảnh: đường dẫn tính từ gốc web, "=1f333" là theme/fc/i/1f333.webp, "~book" là superkids/assets/pics/book.webp,
không có ảnh thì để trống (game hiện chữ)."""
import glob, html, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'giaovien', 'tu')
DEC = json.JSONDecoder()


def key(w):
    w = re.sub(r'\s*\([^)]*\)', '', w.lower().replace('’', "'").strip())
    return re.sub(r'^(a|an|the|to|some) (?=\S)', '', w).strip(' .!?')


def pics():
    """tools/flash/pics.txt: 'emoji từ;từ~chữ có trong nghĩa Việt'"""
    P = {}
    co = {f[:-5] for f in os.listdir(os.path.join(ROOT, 'theme/fc/i'))}
    for line in open(os.path.join(ROOT, 'tools/flash/pics.txt'), encoding='utf-8'):
        if not line.strip(): continue
        emo, ws = line.rstrip('\n').split(' ', 1)
        cp = ['%x' % ord(c) for c in emo]
        ma = next((v for v in ('-'.join(cp), '-'.join(c for c in cp if c != 'fe0f'), '-'.join(cp + ['fe0f'])) if v in co), None)
        for w in ws.split(';') if ma else []:
            a, _, b = w.partition('~')
            P.setdefault(a, []).append((b.lower(), ma))
    return P


P = pics()
SK = json.load(open(os.path.join(ROOT, 'superkids/assets/pics/map.json'), encoding='utf-8'))


def co(p): return p if p and os.path.exists(os.path.join(ROOT, p)) else ''


def arrays(s, pat):
    """các mảng JSON đứng ngay sau pat"""
    for m in re.finditer(pat, s):
        try: yield DEC.raw_decode(s, m.end())[0]
        except ValueError: pass


def anh(w, vi, pic, img, thu_muc):
    """một ảnh cho từ: ảnh của thẻ, không có thì ảnh minh họa chung"""
    if img and thu_muc:
        for q in (f'{thu_muc}/{img}', f'{thu_muc}/{img}.png'):
            if co(q): return q
    if pic:
        p = pic.split('+')[0]
        if '/' in p and co('grf/pics/' + p.split('/')[-1] + '.webp'): return 'grf/pics/' + p.split('/')[-1] + '.webp'
        if co(f'theme/fc/i/{p}.webp'): return '=' + p
    r = P.get(key(w), [])
    ma = next((e for b, e in r if b and b in (vi or '').lower()), None) or next((e for b, e in r if not b), None)
    if ma: return '=' + ma
    s = SK.get(w.lower().strip(' .!?')) or SK.get(key(w)) or ''
    if s.startswith('kids/'): return co(s)
    return '~' + s.split('+')[0] if s and co(f"superkids/assets/pics/{s.split('+')[0]}.webp") else ''


def tu_cua(f, slug):
    """[(từ, ảnh)] trong một trang flashcard"""
    s, trang, out = open(f, encoding='utf-8').read(), os.path.relpath(os.path.dirname(f), ROOT), []
    m = re.search(r'"img":\s*"((?:\.\./)+[\w/-]*)"', s)   # thư mục ảnh khai trong trang (superkids/assets/sk.js)
    thu_muc = os.path.normpath(os.path.join(trang, m[1])) if m else ''
    for L in arrays(s, r'"type":\s*"flash",\s*"cards":\s*'):
        out += [(c.get('word'), c.get('vi'), '', c.get('img') or '') for c in L]
    for L in arrays(s, r"PKFlash\('\w+',\s*|const CARDS\s*=\s*"):
        if isinstance(L, list): out += [(c.get('w'), c.get('vi'), c.get('pic'), '') for c in L if isinstance(c, dict)]
    if 'flash.js' in s:
        for L in arrays(s, r'const V\s*=\s*'):
            out += [(r[0], ' '.join(map(str, r[3:5])), '', '') for r in L if isinstance(r, list) and len(r) > 3 and r[0] != 'g']
    for L in arrays(s, r'"t":\s*"(?:letters|cards|flash)",\s*"(?:items|cards)":\s*') if slug.startswith('grf-starters') else []:
        out += [(c.get('w'), '', 'grf/' + c['p'] if re.fullmatch(r'[\w-]+', c.get('p') or '') else '', '') for c in L if isinstance(c, dict)]
    return [(html.unescape(re.sub(r'<[^>]+>', '', w)).strip(), anh(w, vi, pic, img, thu_muc)) for w, vi, pic, img in out if isinstance(w, str)]


def main():
    os.makedirs(OUT, exist_ok=True)
    chung = {w: '=' + next((e for b, e in r if not b), r[0][1]) for w, r in P.items()}
    for slug, L in json.load(open(os.path.join(ROOT, 'office/days.json'), encoding='utf-8')).items():
        ra = []
        for x in L:
            p, thay, tu = x.get('p') or f"kids/{slug}/day{x['d']}/", set(), []
            for f in sorted(glob.glob(os.path.join(ROOT, p, '*', 'index.html'))):
                for w, a in tu_cua(f, slug):
                    if key(w) in thay or not 0 < len(w) <= 32: continue
                    thay.add(key(w)); tu.append([w, a])
            ten = ' · '.join(s for s in re.split(r'\s*·\s*', x['t'].strip()) if not re.search(r'[À-ỹĐđ]', s))   # game toàn tiếng Anh
            if tu: ra.append([x['d'], re.sub(r'(\d) – (\d)', r'\1–\2', ten) or 'Day ' + x['d'], tu])
        f = os.path.join(OUT, slug + '.json')
        open(f, 'w', encoding='utf-8').write(json.dumps(ra, ensure_ascii=False, separators=(',', ':')))
        for d in ra:
            for w, a in d[2]:
                if a: chung.setdefault(key(w), a)
        T = [w for d in ra for w in d[2]]
        print(f"{slug:18} {len(ra):2}/{len(L):2} Day  {len(T):4} từ  có ảnh {sum(bool(w[1]) for w in T) * 100 // max(1, len(T)):3}%  {os.path.getsize(f) // 1024} KB")
    f = os.path.join(OUT, 'anh.json')
    open(f, 'w', encoding='utf-8').write(json.dumps(dict(sorted(chung.items())), ensure_ascii=False, separators=(',', ':')))
    print('anh.json', len(chung), 'từ', os.path.getsize(f) // 1024, 'KB')


if __name__ == '__main__': main()
