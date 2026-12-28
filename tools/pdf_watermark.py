"""Đóng watermark logo Peekaboo (chéo, mờ 8%) lên mọi trang của file PDF, ghi đè file.
Dùng:  python3 tools/pdf_watermark.py <file.pdf> [file2.pdf ...]
File đã đóng rồi (metadata /PeekabooWatermark) thì bỏ qua. kids/_src/wwkids.py gọi mark() sau khi xuất PDF."""
import io, os, sys
from pypdf import PdfReader, PdfWriter
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen import canvas

LOGO = os.path.join(os.path.dirname(__file__), '..', 'superkids', 'assets', 'logo.png')
KEY = '/PeekabooWatermark'


def stamp(w, h):
    """1 trang PDF trong suốt cỡ w × h, logo rộng 62% nằm giữa, nghiêng 20 độ."""
    buf = io.BytesIO()
    c = canvas.Canvas(buf, pagesize=(w, h))
    img = ImageReader(LOGO)
    iw, ih = img.getSize()
    lw = w * .62
    lh = lw * ih / iw
    c.translate(w / 2, h / 2)
    c.rotate(20)
    c.setFillAlpha(.08)
    c.drawImage(img, -lw / 2, -lh / 2, lw, lh, mask='auto')
    c.save()
    return PdfReader(buf).pages[0]


def mark(path):
    r = PdfReader(path)
    if (r.metadata or {}).get(KEY):
        return False
    w = PdfWriter(clone_from=r)
    cache = {}
    for p in w.pages:
        size = (float(p.mediabox.width), float(p.mediabox.height))
        if size not in cache:
            cache[size] = stamp(*size)
        p.merge_page(cache[size])
        p.compress_content_streams()  # gộp trang làm nội dung bung nén, file phình gấp rưỡi: nén lại
    w.add_metadata({KEY: '1'})
    w.compress_identical_objects()
    tmp = path + '.wm'
    w.write(tmp)
    os.replace(tmp, path)
    return True


if __name__ == '__main__':
    for f in sys.argv[1:]:
        print(f, 'đã đóng watermark' if mark(f) else 'đã có sẵn, bỏ qua')
