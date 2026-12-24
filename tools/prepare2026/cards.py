"""Đưa thẻ flashcard Wordwall của lộ trình 2026 về một dạng: từ (loại từ) / định nghĩa hoặc câu ví dụ tiếng Anh — nghĩa tiếng Việt.
tools/flash/apply.py đọc dạng này để làm thẻ 2 mặt. Thẻ gốc thiếu định nghĩa hoặc thiếu nghĩa thì lấy ở defs.txt (từ | định nghĩa | nghĩa; ô để trống = giữ của thẻ gốc;
`từ = định nghĩa` khi một từ có nhiều nghĩa)."""
import os, re
VI = re.compile(r'[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]', re.I)
IPA = r'\s*/[^/]{2,}/'
HERE = os.path.dirname(os.path.abspath(__file__))
DEFS = {}
for l in open(os.path.join(HERE, 'defs.txt'), encoding='utf-8') if os.path.exists(os.path.join(HERE, 'defs.txt')) else []:
    p = [x.strip() for x in l.rstrip('\n').split('|')]
    if len(p) == 3: DEFS[p[0].lower()] = p[1:]


def isvi(s): return bool(VI.search(s.replace('café', 'cafe')))


def split2(b):
    """tách 'tiếng Anh <dấu> tiếng Việt'; trả về (anh, việt), phần nào không có thì rỗng"""
    b = re.sub(r'^\s*([^\t]+)\t+(.*)$', r'\1 — \2', b, flags=re.S)
    p = re.match(r'^(.*?)[\s—–|-]*\((.*)\)\.?$', b, re.S)
    if p and p[1] and not isvi(p[1]) and isvi(p[2]): return p[1].strip(), p[2].strip()
    for sep in (r'\s*→\s*', r'\s+\+\s+', r'\s*\|\s*', r'\s+—\s+', r'\s*;\s+', r'\s+[–-]\s+', r'\s*—\s*', r'(?<=[.!?…])\s+', r'\s*:\s+'):
        for x in list(re.finditer(sep, b))[::-1]:
            l, r = b[:x.start()].strip(), b[x.end():].strip()
            if l and r and not isvi(l) and isvi(r): return l, r
            if l and r and isvi(l) and not isvi(r) and ' ' in r: return r, l
    p = re.match(r'^(.*?)\s*\(([^()]*)\)\.?$', b, re.S)
    if p: return p[1], p[2]
    if isvi(b): return '', b
    for sep in (r'\s*→\s*', r'\s+\+\s+', r'\s+—\s+', r'\s*;\s+', r'\s+[–-]\s+'):
        x = list(re.finditer(sep, b))
        if x and len(b) - x[-1].end() < 22: return b[:x[-1].start()].strip(), b[x[-1].end():].strip()
    return b, ''


def norm(w, b):
    """(từ, định nghĩa, nghĩa, thiếu?)"""
    w0, b = w.strip(), b.strip(); vi = pos = ''
    b = re.sub(r';\s*tiếng Việt:\s*', ' → ', b)
    m = re.match(r'^(.*?)((?:' + IPA + r'(?:\s*\((?:UK|US)\))?,?)+)\s*(.*)$', w0)
    rest = m[3] if m else ''
    w = m[1].strip() if m else w0
    if not m:
        x = re.match(r'^(.*?)\s+[–—-]\s+(.+)$', w0)
        if x and isvi(x[2]) and not isvi(x[1]): w, vi = x[1], x[2]
    x = re.match(r'^\(([^)]*)\)\s*(.*)$', rest)
    if x: pos, rest = x[1], x[2]
    rest = rest.strip(' –—-')
    if rest and isvi(rest): vi = rest
    x = re.match(r'^((?:/[^/]+/(?:\s*\((?:UK|US)\))?,?\s*)+)[–-]\s*([^;]+);\s*(.*)$', b, re.S)   # /ipa/ – nghĩa; câu ví dụ; câu dịch
    if x: vi, b = x[2].strip(), x[3]
    en, v2 = split2(b)
    vi = vi or v2
    if en.lower().strip(' .') == w.lower(): en = ''
    k = DEFS.get(f'{w} = {en}'.lower())
    if not k and not (en and vi and len(en) <= 140 and not isvi(en)): k = DEFS.get(w.lower())
    if k: en, vi = (k[0] or en), (k[1] or vi)
    en = re.sub(r'\s+[–—-]\s+', ', ', re.sub(r'\s+/\s+', ' or ', en))   # flash.js tách định nghĩa và nghĩa ở dấu gạch
    if re.fullmatch(r'\([^()]*\)', en): en = en[1:-1]
    if re.fullmatch(r'\([^()]*\)', vi): vi = vi[1:-1]
    en = re.sub(r'\s+', ' ', en).strip(' ;|—'); vi = re.sub(r'\s+', ' ', vi).strip(' .;|—')
    pos = re.sub(r'\.$', '', pos.strip()); pos = '' if len(pos) > 14 or not re.fullmatch(r'[a-z. /]+', pos) else pos
    return w, pos, en, vi


def canon(w, b):
    w, pos, en, vi = norm(w, b)
    return w + (f' ({pos})' if pos else ''), f'{en} — {vi}', bool(en and vi)
