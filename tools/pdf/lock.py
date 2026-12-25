"""Khoá file PDF / Word / PowerPoint trên web: ghi bản mã hoá <tên file>.pk cạnh bản gốc rồi bỏ bản gốc khỏi web.
Chìa khoá giống trang lesson plan (tools/lp_lock.py): Apps Script chỉ trả chìa khi đăng nhập đúng, giáo viên chỉ mở được cấp độ mình dạy,
file không thuộc cấp độ nào thì chỉ văn phòng và Tổng mở được. print-view/ đọc bản .pk.
Bản gốc (đã có logo chìm) được chép sang /mnt/project-files/ban-goc-tai-lieu/ trước khi bỏ khỏi web.
Chạy:  python3 tools/pdf/lock.py           khoá mọi file còn để trần (PDF phải đóng logo trước: tools/pdf/watermark.py)
       python3 tools/pdf/lock.py --check   báo file còn để trần; mở thử mọi file .pk"""
import hashlib, hmac, os, re, shutil, subprocess, sys
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from lp_lock import key_of

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
KEEP = os.environ.get('PK_GOC', '/mnt/project-files/ban-goc-tai-lieu')
EXT = re.compile(r'\.(pdf|docx?|pptx?)$', re.I)


def slug_of(rel):
    """cấp độ giữ chìa của file; phải khớp slugOf() trong print-view/index.html"""
    a, b = (rel.split('/') + [''])[:2]
    if a == 'kids': return b
    if a == 'superkids': return 'superkids-b'
    m = re.match(r'movers-([abc])-handouts$', a)
    if m: return 'grf-movers-' + m[1]
    m = re.match(r'(grf-)?(ket|pet|movers|flyers|starters)(?:-compact)?-([abc])\d?-(?:day|handouts)', a)
    return f'{m[1] or ""}{m[2]}-{m[3]}' if m else 'van-phong'


def files(ext): return [f for f in subprocess.check_output(['git', '-C', ROOT, 'ls-files', '-z'], text=True).split('\0') if ext(f) and os.path.exists(os.path.join(ROOT, f))]


def main():
    tran = files(lambda f: EXT.search(f))
    if '--check' in sys.argv:
        pk = files(lambda f: f.endswith('.pk'))
        for f in pk:
            b = open(os.path.join(ROOT, f), 'rb').read(); AESGCM(key_of(slug_of(f))).decrypt(b[:12], b[12:], None)
        print(len(pk), 'file khoá mở được,', len(tran), 'file còn để trần'); raise SystemExit('\n'.join(tran) if tran else 0)
    for f in tran:
        p, g = os.path.join(ROOT, f), os.path.join(KEEP, f); b = open(p, 'rb').read(); k = key_of(slug_of(f))
        if f.lower().endswith('.pdf') and b'/PeekabooWM' not in b: raise SystemExit('Chưa có logo chìm: ' + f)
        os.makedirs(os.path.dirname(g), exist_ok=True); shutil.copyfile(p, g)
        if hashlib.sha256(open(g, 'rb').read()).digest() != hashlib.sha256(b).digest(): raise SystemExit('Chép bản gốc bị lỗi: ' + f)
        iv = hmac.new(k, b, hashlib.sha256).digest()[:12]
        open(p + '.pk', 'wb').write(iv + AESGCM(k).encrypt(iv, b, None)); os.remove(p)
    print(len(tran), 'file vừa khoá')


if __name__ == '__main__': main()
