"""Nút 📚 Tài liệu giảng dạy + 📖 sách Peekaboo trên trang lesson plan (hàng nút đầu trang).
Link lấy từ office/tailieu.js, cùng nguồn với mục Tài liệu giảng dạy ở Dashboard, Office: đổi link thì chỉ sửa file đó.
lpweb.py và lpweb_extra.py gọi pills(tên cấp). Đặt lại cho các trang gốc đã có:  python3 kids/_src/books.py"""
import glob, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LP = os.path.join(os.environ.get('LP_SRC', '/mnt/project-files/lesson-plan-src'), 'pages')
JS = open(os.path.join(ROOT, 'office', 'tailieu.js'), encoding='utf-8').read()
PAIRS = re.findall(r"\['([^']+)', '([\w-]{25,})'", JS)
key = lambda s: re.sub(r'[^a-z]', '', s.lower())
LINK = {key(n): (n, i) for n, i in PAIRS}
ALIAS = {'ket': 'ketcompact', 'pet': 'petcompact', 'fce': 'fcecompact'}
A = '<a class="pill bk" href="{}" target=_blank rel=noopener>{}</a>'


# Khoá chỉ gắn tài liệu của riêng mình (không gắn cả thư mục của nhóm): mã khoá → (tên nhóm, tên khoá ở cột thứ ba trong office/tailieu.js)
OWN = {'grfketa': ('GRF KET', 'GRF KET A'), 'grfketb': ('GRF KET', 'GRF KET B'), 'grfketc': ('GRF KET', 'GRF KET C', False)}   # False: không gắn dòng dùng chung của nhóm (GRF KET C không dùng Practice Tests Plus)
ICON = {'s': '📖', 't': '📝', 'a': '🎧', 'h': '📄', 'k': '🔑'}


def own(group, level, shared=True):
    """các nút tài liệu của một khoá: dòng ghi tên khoá đó, và dòng để trống tên khoá (cả nhóm dùng chung)"""
    m = re.search(r"\['" + re.escape(group) + r"', '[\w-]+', '\w+', \[(.*?)\]\]\]", JS, re.S)
    if not m: raise SystemExit(f'{group}: không thấy nhóm trong office/tailieu.js')
    out = ''
    for kind, t, lv, i, folder in re.findall(r"\['(\w)', '([^']+)', '([^']*)', '([\w-]{25,})'(?:, '([\w-]+)')?\]", m[1] + ']'):
        if lv == level or shared and lv == '':
            out += A.format(f'https://drive.google.com/drive/folders/{i}' if folder else f'https://drive.google.com/file/d/{i}/view', f'{ICON.get(kind, "📄")} {t}')
    if not out: raise SystemExit(f'{level}: chưa có tài liệu trong office/tailieu.js')
    return out


def pills(name):
    """name: 'SmartKids A', 'ket-a', 'GRF MOVERS B' → các nút; cấp không có tài liệu (lộ trình 2026) thì ''"""
    if name.endswith('2026'): return ''
    k = key(re.sub(r'[ -]24$', '', name)); lv = k[:-1]
    if k in OWN: return own(*OWN[k])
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
