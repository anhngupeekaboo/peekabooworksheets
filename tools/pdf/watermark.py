"""Đóng logo chìm Peekaboo vào giữa mọi trang của file PDF, để file tải về hay in ra ở đâu cũng có logo.
Chạy:  python3 tools/pdf/watermark.py [file.pdf …]   không ghi tên file thì làm mọi PDF trong kho
       python3 tools/pdf/watermark.py --check         báo file nào chưa có logo
File đã đóng có dấu /PeekabooWM trong thông tin PDF nên chạy lại không bị đóng hai lần."""
import io, os, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
from pypdf import PdfReader, PdfWriter, Transformation
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
LOGO, MO, RONG = os.path.join(ROOT, 'superkids/assets/logo.png'), .10, .62   # độ mờ, bề rộng so với trang giấy


def stamp():
    im = Image.open(LOGO).convert('RGBA'); im.thumbnail((420, 420)); a = im.getchannel('A').point(lambda a: int(a * MO))
    im = im.convert('RGB').quantize(24, dither=0).convert('RGB'); im.putalpha(a)   # ít màu cho nhẹ file, mờ nên không thấy khác
    b = io.BytesIO(); c = canvas.Canvas(b, pagesize=im.size)
    c.drawImage(ImageReader(im), 0, 0, *im.size, mask='auto'); c.save()
    return PdfReader(io.BytesIO(b.getvalue())).pages[0], im.size


def done(r): return '/PeekabooWM' in (r.metadata or {})


def one(path, out=None):
    r = PdfReader(path)
    if done(r): return path, 0
    w, (logo, (lw, lh)) = PdfWriter(clone_from=r), stamp()
    for p in w.pages:
        if p.get('/Rotate'): p.transfer_rotation_to_content()
        b = p.cropbox; k = min(float(b.width), float(b.height) * 1.2) * RONG / lw
        t = Transformation().scale(k).translate(float(b.left) + (float(b.width) - lw * k) / 2, float(b.bottom) + (float(b.height) - lh * k) / 2)
        p.merge_transformed_page(logo, t); p.compress_content_streams()
    w.compress_identical_objects(); w.add_metadata({'/PeekabooWM': '1'})
    tmp = (out or path) + '.tmp'
    with open(tmp, 'wb') as f: w.write(f)
    if len(PdfReader(tmp).pages) != len(r.pages): raise SystemExit('Sai số trang: ' + path)
    os.replace(tmp, out or path); return path, 1


def main():
    a = [x for x in sys.argv[1:] if x != '--check']
    files = a or [os.path.join(ROOT, f) for f in subprocess.check_output(['git', '-C', ROOT, 'ls-files', '-z', '*.pdf'], text=True).split('\0') if f]
    if '--check' in sys.argv:
        bad = [f for f in files if not done(PdfReader(f))]
        print(len(files) - len(bad), 'file có logo,', len(bad), 'file chưa có'); raise SystemExit('\n'.join(bad) if bad else 0)
    with ProcessPoolExecutor() as ex: print(sum(n for _, n in ex.map(one, files)), 'file vừa đóng logo /', len(files))


if __name__ == '__main__': main()
