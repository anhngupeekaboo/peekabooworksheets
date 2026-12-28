"""Nút 📚 Tài liệu giảng dạy + 📖 sách Peekaboo trên trang lesson plan (hàng nút đầu trang).
Link lấy từ office/tailieu.js, cùng nguồn với mục Tài liệu giảng dạy ở Dashboard, Office: đổi link thì chỉ sửa file đó.
lpweb.py và lpweb_extra.py gọi pills(tên cấp). Đặt lại cho các trang gốc đã có:  python3 kids/_src/books.py"""
import glob, html, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LP = os.path.join(os.environ.get('LP_SRC', '/mnt/project-files/lesson-plan-src'), 'pages')
JS = open(os.path.join(ROOT, 'office', 'tailieu.js'), encoding='utf-8').read()
PAIRS = re.findall(r"\['([^']+)', '([\w-]{25,})'", JS)
key = lambda s: re.sub(r'[^a-z]', '', s.lower())
LINK = {key(n): (n, i) for n, i in PAIRS}
ALIAS = {'ket': 'ketcompact', 'pet': 'petcompact', 'fce': 'fcecompact'}
A = '<a class="pill bk" href="{}" target=_blank rel=noopener>{}</a>'
# Cấp dùng chung thư mục Drive với cấp khác (GRF KET A, B, C chung một thư mục): chỉ đưa tài liệu của riêng cấp đó, đúng tên file trong office/tailieu.js
OWN = {'grfketa': ['Exam Booster', 'Audio Exam Booster', 'Practice Tests Plus (có đáp án)', 'Practice Tests Plus: audio']}
FILES = {n: (k, i, bool(f)) for k, n, i, f in re.findall(r"\['([a-z])', '([^']+)', '[^']*', '([\w-]{25,})'(, 'thu-muc')?\]", JS)}
ICON = {'s': '📖', 't': '📝', 'a': '🎧', 'h': '📄', 'k': '🔑', 'v': '🎬'}


def pills(name):
    """name: 'SmartKids A', 'ket-a', 'GRF MOVERS B' → các nút; cấp không có tài liệu (lộ trình 2026) thì ''"""
    if name.endswith('2026'): return ''
    k = key(re.sub(r'[ -]24$', '', name)); lv = k[:-1]
    if k in OWN:
        miss = [n for n in OWN[k] if n not in FILES]
        if miss: raise SystemExit(f'{name}: office/tailieu.js không có {miss}')
        return ''.join(A.format(('https://drive.google.com/drive/folders/' + i) if f else f'https://drive.google.com/file/d/{i}/view', f'{ICON[t]} {html.escape(n)}') for n in OWN[k] for t, i, f in [FILES[n]])
    folder = LINK.get(ALIAS.get(lv, lv))
    if not folder: raise SystemExit(f'{name}: chưa có thư mục trong office/tailieu.js')
    out = A.format('https://drive.google.com/drive/folders/' + folder[1], '📚 Tài liệu giảng dạy')
    return out + (A.format(f'https://drive.google.com/file/d/{LINK[k][1]}/view', '📖 Sách ' + LINK[k][0]) if k in LINK else '')


def put(page, name):
    """thay các nút cũ (nếu có) trong hàng nút đầu trang"""
    page = re.sub(r'<a class="pill bk"[^>]*>[^<]*</a>', '', page)
    out, n = re.subn(r'(<div class="wr jump">.*?)(</div>)', lambda m: m[1] + pills(name) + m[2], page, count=1, flags=re.S)
    if n != 1: raise SystemExit(f'{name}: không thấy hàng nút')
    return out


if __name__ == '__main__':
    for f in sorted(glob.glob(os.path.join(LP, '*.html'))):
        slug = os.path.basename(f)[:-5]
        if slug == 'index': continue
        s = open(f, encoding='utf-8').read(); t = put(s, slug)
        if t != s: open(f, 'w', encoding='utf-8').write(t); print(slug)
