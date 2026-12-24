"""Khoá trang lesson plan: đọc bản gốc (chưa mã hoá), ghi bản mã hoá vào lesson-plan/.
Kho này công khai nên bản gốc KHÔNG để ở đây. Bản gốc và khoá gốc nằm trong thư mục file của dự án:
  /mnt/project-files/lesson-plan-src/pages/<slug>.html   trang lesson plan gốc (lpweb.py, lpweb_extra.py ghi vào đây; sửa tay cũng sửa ở đây)
  /mnt/project-files/lesson-plan-src/plans.json, plan_2026.txt, plan_bosung.txt   nội dung dạy từng buổi
  /mnt/project-files/apps-script/lp-khoa.txt              khoá gốc, giống LP_KHOA trong Script Properties của Apps Script
Chạy:  python3 tools/lp_lock.py            mã hoá các trang có thay đổi
       python3 tools/lp_lock.py --check    kiểm tra mọi trang trên web đều đã khoá và khớp bản gốc
Thư mục khác: đặt biến LP_SRC, LP_KEY."""
import base64, glob, hashlib, hmac, html, os, re, sys
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.environ.get('LP_SRC', '/mnt/project-files/lesson-plan-src')
KEY = os.environ.get('LP_KEY', '/mnt/project-files/apps-script/lp-khoa.txt')
PAGES, OUT = os.path.join(SRC, 'pages'), os.path.join(ROOT, 'lesson-plan')
SHELL = '''<!doctype html><html lang="vi" data-lpk><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">{gate}<script src="../assign/gate.js?v=2"></script><title>{title}</title><link rel="icon" href="../superkids/assets/logo-icon.png">
<style>body{{margin:0;background:#FFF9DB;color:#22264A;font:700 18px/1.5 Nunito,system-ui,sans-serif;text-align:center;padding:18vh 16px 0}}img{{width:150px;height:auto}}button{{margin-top:14px;font:inherit;border:0;border-radius:99px;padding:11px 26px;min-height:44px;background:#33479C;color:#fff;cursor:pointer}}</style></head><body>
<!-- Nội dung đã mã hoá, không sửa tay file này: xem tools/lp_lock.py -->
<img src="../theme/boo/plan.png" alt="" width="200" height="171"><p id="lpk-m" role="status">Đang mở lesson plan…</p>
<script type="text/plain" id="lpk" data-slug="{slug}">{data}</script><script src="../assign/lpk.js?v=1"></script></body></html>
'''


def key_of(slug):
    goc = open(KEY, encoding='utf-8').read().strip()
    if len(goc) < 32: raise SystemExit('Khoá gốc quá ngắn: ' + KEY)
    return hmac.new(goc.encode(), slug.encode(), hashlib.sha256).digest()


def lock(slug, text):
    """số ngẫu nhiên tính từ nội dung: trang không đổi thì file mã hoá không đổi"""
    k, b = key_of(slug), text.encode('utf-8')
    iv = hmac.new(k, b, hashlib.sha256).digest()[:12]
    title = re.search(r'<title>(.*?)</title>', text)[1]
    gate = ''.join(re.findall(r'<script>/\* địa chỉ riêng:.*?</script>', text, re.S))   # trang danh sách: chuyển tài khoản Giáo viên, Văn phòng về trang chủ
    return SHELL.format(slug=slug, title=title, gate=gate, data=base64.b64encode(iv + AESGCM(k).encrypt(iv, b, None)).decode())


def main():
    src = {os.path.basename(f)[:-5]: open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(PAGES, '*.html')))}
    if not src: raise SystemExit('Không thấy bản gốc trong ' + PAGES)
    check, bad, n = '--check' in sys.argv, [], 0
    for slug, text in src.items():
        f, new = os.path.join(OUT, slug + '.html'), lock(slug, text)
        if (open(f, encoding='utf-8').read() if os.path.exists(f) else '') == new: continue
        n += 1
        if check: bad.append(slug + ': khác bản gốc hoặc chưa khoá')
        else: open(f, 'w', encoding='utf-8').write(new)
    bad += [s + ': trên web có mà không có bản gốc' for s in {os.path.basename(f)[:-5] for f in glob.glob(os.path.join(OUT, '*.html'))} - set(src)]
    if bad: raise SystemExit('\n'.join(bad))
    print(len(src), 'trang,', 'đều đã khoá' if check else f'{n} trang vừa khoá lại')


if __name__ == '__main__': main()
