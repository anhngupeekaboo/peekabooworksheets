"""Đọc từ vựng đã có trên trang flashcard của từng Day → [(từ, định nghĩa, nghĩa Việt, câu ví dụ)].
Dùng cho build.py (thẻ, trò chơi của Day ôn) và kids/_src/plans_grf_import.py (cột từ vựng của lesson plan)."""
import json, os, re
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
VI = re.compile(r'[àáảãạăằắẳẵặâầấẩẫậđèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵ]', re.I)


def arr(s, pat):
    m = re.search(pat, s)
    if not m: return None
    try: return json.JSONDecoder().raw_decode(s, m.end())[0]
    except ValueError: return None


def page(s):
    A = arr(s, r"PKFlash\('\w+',\s*(?=\[)")
    if A: return [(c['w'], c.get('d', ''), c.get('vi', ''), '') for c in A]
    A = arr(s, r'const CARDS\s*=\s*(?=\[)')   # GRF Movers cũ
    if A and isinstance(A[0], dict): return [(c['w'], c.get('d', ''), c.get('vi', ''), c.get('e', '')) for c in A if 'w' in c]
    A = arr(s, r'(?:const|var|let) [VW]\s*=\s*(?=\[)')
    if A and isinstance(A[0], list):
        out = []
        for r in A:
            if r[0] == 'g' or len(r) < 4: continue
            if str(r[2]).startswith('/'): out.append((r[0], r[3], r[4] if len(r) > 4 else '', ''))
            else: out.append((r[0], r[2], r[3], r[4] if len(r) > 4 and ' ' in str(r[4]) else ''))
        return out
    A = arr(s, r"OW\.flash\(document\.getElementById\('m'\),\s*(?=\[)")
    if A:
        out = []
        for c in A:
            b = c['b'].get('t', ''); p = re.split(r' [–—] ', b); vi = p[-1] if VI.search(p[-1]) else ''
            out.append((c['a'].get('t', ''), p[0] if len(p) > 1 else '', vi, ''))
        return out
    A = arr(s, r'"t": "flash", "cards": (?=\[)')
    if A: return [(c[1], '', c[2] if len(c) > 2 else '', '') for c in A]
    A = arr(s, r'window\.SK = (?=\{)')   # kids/: thẻ có từ + nghĩa Việt, bài nối có định nghĩa Anh
    if A and A['type'] == 'flash': return [(c['word'], c.get('sentText') or '', '', '') for c in A['cards']]
    if A and A['type'] == 'match': return [(c['text'], c.get('rtext', ''), '', '') for c in A['pairs']]
    return []


def words(d):
    """từ của thư mục Day d (trang flashcard đầu tiên có dữ liệu; trang G. có nhiều bộ thẻ thì gộp)"""
    b = os.path.join(ROOT, d); out, seen = [], set()
    if not os.path.isdir(b): return out
    for x in sorted((x for x in os.listdir(b) if x.startswith('bai-')), key=lambda x: int(re.search(r'\d+', x)[0])):
        fp = os.path.join(b, x, 'index.html')
        if not os.path.exists(fp): continue
        for r in page(open(fp, encoding='utf-8').read()):
            w = re.sub(r'\s+', ' ', re.sub(r'\s*\([^)]*\)', '', r[0])).strip(' .')
            if w and w.lower() not in seen and re.fullmatch(r"[A-Za-z][A-Za-z'’ -]*", w): seen.add(w.lower()); out.append((w, r[1].strip(), r[2].strip(), r[3]))
        if out and '"t": "flash"' not in open(fp, encoding='utf-8').read(): break
    return out


if __name__ == '__main__':
    import sys
    J = json.load(open(os.path.join(ROOT, 'office', 'days.json'), encoding='utf-8'))
    for k in sys.argv[1:]: print(k, {x['p'][:-1].split('-day')[-1]: len(words(x['p'])) for x in J[k]})
