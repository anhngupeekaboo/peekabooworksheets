"""Dữ liệu cho nút tìm kiếm (search/search.js). Chạy lại sau khi thêm Day hoặc thêm bài Cambridge:
    python3 tools/search_index.py
Ghi 3 file:
  cambridge/giao.json     danh mục cho hộp Giao bài (assign/teach.js, kho()): part + số bài, đề thi thử, các kĩ năng của đề
  search/cambridge.json   tên từng bài trong cambridge/<cấp>/ (chỉ tên bài: không ghi đáp án, bài đọc, tên sách gốc)
  search/words.json       từ vựng trong bài tập của từng Day (danh sách Day: office/days.json) → tìm một từ ra các Day có từ đó
Tên Day, tên bài tập, Góc tự học, IELTS được đọc thẳng từ trang lúc tìm nên không cần chạy lại."""
import base64, collections, glob, hashlib, html, json, os, re, unicodedata
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from kho_bin import doc

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LEVELS = ['starters', 'movers', 'flyers', 'ket', 'pet']
GIAO = LEVELS + ['fce']


def read(*p): return open(os.path.join(ROOT, *p), encoding='utf-8').read()


def write(name, o):
    f = os.path.join(ROOT, 'search', name)
    open(f, 'w', encoding='utf-8').write(json.dumps(o, ensure_ascii=False, separators=(',', ':')))
    print(name, os.path.getsize(f) // 1024, 'KB')


def fold(s):
    """giống fold() trong search.js: chữ thường, bỏ dấu"""
    s = unicodedata.normalize('NFD', s.lower().replace('đ', 'd').replace('’', "'"))
    return re.sub(r'\s+', ' ', ''.join(c for c in s if not unicodedata.combining(c))).strip()


def cambridge():
    out, giao = {}, {}
    for lv in GIAO:
        base = os.path.join(ROOT, 'cambridge', lv)
        pw = re.search(r"EX\.app\(\{pw:'([^']+)'", read('cambridge', lv, 'index.html'))[1]   # mật khẩu trang tự mở, có sẵn trong trang
        meta = json.load(open(os.path.join(base, 'vault.json')))
        key = AESGCM(hashlib.pbkdf2_hmac('sha256', pw.encode(), base64.b64decode(meta['salt']), meta['iter'], 32))

        def get(name):
            b = doc(base, meta['files'][name])
            return json.loads(key.decrypt(b[:12], b[12:], None))
        rows, p, f, k = [], [], [], None
        for t in get('index.json')['tests']:
            if not t.get('ready', True): continue
            L, D = [], get(t['file'])['papers']
            if 'Thi thử' in t.get('group', ''):
                kn = [[q['code'], q['name'], [[x['code'], x['name']] for x in q['parts']]] for q in D]
                if k not in (None, kn): raise SystemExit(f"{lv} {t['id']}: đề có part khác các đề còn lại, sửa kho() trong assign/teach.js trước")
                k = kn; f.append([t['id'], t['title']])
            else:
                for q in D:
                    for x in q['parts']: L.append([x['code'], x.get('name', ''), html.unescape(re.sub(r'<[^>]+>', '', x.get('title', '')))])
                if [x[0] for x in L] != [f'b{i + 1}' for i in range(len(L))]: raise SystemExit(f"{lv} {t['id']}: mã bài không phải b1, b2, …")
                p.append([t['id'], t['title'], len(L)])
            rows.append([t['id'], t['title'], t.get('sub', ''), L])
        giao[lv] = {'p': p, 'f': f, 'k': k or []}
        if lv in LEVELS: out[lv] = rows
    write('cambridge.json', out)
    write('../cambridge/giao.json', giao)


def words():
    days = json.loads(read('office', 'days.json'))
    ids, sets = [], []
    for slug, L in days.items():
        for i, x in enumerate(L):
            p = x.get('p') or f"kids/{slug}/day{x['d']}/"
            cards, seen = set(), set()
            for f in glob.glob(os.path.join(ROOT, p, '**', 'index.html'), recursive=True):
                s = re.sub(r'<style.*?</style>|<nav.*?</nav>|<!--.*?-->', ' ', open(f, encoding='utf-8').read(), flags=re.S)
                for m in re.finditer(r'"?\b(?:w|word|vi)"?\s*:\s*"((?:[^"\\]|\\.)*)"', s):
                    try: c = fold(re.sub(r'<[^>]+>', '', json.loads('"' + m[1] + '"')))
                    except ValueError: continue
                    if 2 < len(c) <= 40: cards.add(c)
                code = ' '.join(re.findall(r'<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>', s, flags=re.S))
                text = re.sub(r'<script.*?</script>', ' ', s, flags=re.S) + ' ' + ' '.join(a or b for a, b in re.findall(r'"((?:[^"\\\n]|\\.)*)"|\'((?:[^\'\\\n]|\\.)*)\'', code) if ' ' in (a or b))
                text = html.unescape(re.sub(r'<[^>]+>|\\.', ' ', text))
                seen.update(w.lower() for w in re.findall(r"(?<![\w\-./#=\"'])[A-Za-z]{4,16}(?![\w\-/=(])", text))
            ids.append([slug, i]); sets.append((cards, seen))
    n = collections.Counter(w for _, s in sets for w in s)
    inv = collections.defaultdict(list)
    for k, (cards, seen) in enumerate(sets):
        for w in cards | {w for w in seen if n[w] <= len(sets) * .3}: inv[w].append(k)   # từ có ở quá nhiều Day (chữ trên nút, lời dặn) thì bỏ
    write('words.json', {'d': ids, 'w': {w: [a - b for a, b in zip(v, [0] + v)] for w, v in sorted(inv.items())}})
    print(len(ids), 'Day,', len(inv), 'từ')


if __name__ == '__main__':
    os.makedirs(os.path.join(ROOT, 'search'), exist_ok=True)
    cambridge(); words()
