# -*- coding: utf-8 -*-
"""Dựng huong-dan/*.html từ noi_dung.py. Có thư mục ảnh chụp thì vẽ số khoanh và xuất ảnh:
   python3 tools/huong-dan/build.py [thư mục ảnh g-*.png + meta-*.json]   (ảnh chụp bằng dữ liệu bịa, không dùng dữ liệu thật)"""
import html, json, os, re, sys, glob
from noi_dung import SITES, LINK_THEM, THU
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'huong-dan'); IMG = os.path.join(R, 'img')
os.makedirs(IMG, exist_ok=True)
KHONG_SO = {'vp-card', 'gv-giao2'}  # hình phụ, số khoanh để ở hình kia
def draw(src):
    from PIL import Image, ImageDraw, ImageFont
    meta = {}
    for f in sorted(glob.glob(src + '/meta-*.json'), key=os.path.getmtime): meta.update(json.load(open(f)))
    need = {i for s in SITES for t in s[6] for i in ([t[3]] if isinstance(t[3], str) else t[3] or [])}
    font = ImageFont.truetype(glob.glob('/usr/share/fonts/**/DejaVuSans-Bold.ttf', recursive=True)[0], 30)
    for n in sorted(need):
        im = Image.open(src + '/g-' + n + '.png').convert('RGB'); d = ImageDraw.Draw(im)
        for x, y, w, h, k in ([] if n in KHONG_SO else meta.get(n, {}).get('m', [])):
            x, y, w, h = [v * 2 for v in (x, y, w, h)]
            d.rounded_rectangle((x - 6, y - 6, x + w + 6, y + h + 6), 18, outline='#E4002B', width=5)
            cx, cy = max(26, x - 4), max(26, y - 4); d.ellipse((cx - 25, cy - 25, cx + 25, cy + 25), fill='#E4002B', outline='#fff', width=4); d.text((cx, cy), str(k), font=font, fill='#fff', anchor='mm')
        if im.width > 1640: im = im.resize((1640, im.height * 1640 // im.width), Image.LANCZOS)
        im.save(os.path.join(IMG, n + '.webp'), quality=80, method=4)
if len(sys.argv) > 1: draw(sys.argv[1])
from PIL import Image
def size(n): return Image.open(os.path.join(IMG, n + '.webp')).size
def tx(s): return re.sub(r'\[(\d)\]', r'<i class="n">\1</i>', re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', html.escape(s)))
CSS = '''.hd{max-width:1120px;margin:0 auto;padding:18px 16px 50px;font:17px/1.55 Nunito,system-ui,sans-serif;color:#22264A}.hd .top{background:#FFD204;border-radius:24px;padding:20px 24px;margin-bottom:16px}
.hd h1{font:800 34px/1.15 "Baloo 2",Nunito,sans-serif;color:#33479C;margin:0 0 6px}.hd .top p{margin:0 0 10px;font-weight:700}.hd a.go{display:inline-block;background:#33479C;color:#fff;font-weight:800;text-decoration:none;border-radius:99px;padding:9px 18px;margin:4px 8px 0 0}.hd a.go.w{background:#fff;color:#33479C}
.sites{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}.sites a{background:#fff;border:2px solid #33479C;color:#33479C;border-radius:99px;padding:7px 15px;font-weight:800;text-decoration:none}.sites a.on{background:#33479C;color:#fff}
.toc{background:#fff;border:2px solid #F2E3A6;border-radius:20px;padding:14px 18px;margin-bottom:20px}.toc h2{margin:0 0 8px;font:800 20px "Baloo 2",Nunito,sans-serif;color:#33479C}.toc ol{margin:0;padding-left:26px;columns:2;column-gap:34px}.toc li{margin:0;padding:4px 0;break-inside:avoid}.toc a{color:#33479C;font-weight:700}
.job{background:#fff;border:2px solid #F2E3A6;border-radius:24px;padding:20px 22px;margin:0 0 18px;scroll-margin-top:84px;display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:8px 26px;align-items:start}.job.one{display:block}.job h2{grid-column:1/-1;margin:0;font:800 25px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C}
.job ol{margin:8px 0;padding:0;list-style:none;counter-reset:b}.job ol>li{counter-increment:b;position:relative;padding:0 0 12px 42px}.job ol>li:before{content:counter(b);position:absolute;left:0;top:0;width:28px;height:28px;border-radius:9px;background:#EAF0FF;color:#33479C;font-weight:900;text-align:center;line-height:28px;font-size:15px}
.job b{color:#33479C}.n{display:inline-block;font-style:normal;background:#E4002B;color:#fff;border-radius:50%;width:22px;height:22px;line-height:22px;text-align:center;font-weight:900;font-size:13px}.tip{background:#FFF6D6;border-radius:14px;padding:10px 14px;margin:4px 0 0;font-weight:700;font-size:16px}
.anh button{all:unset;display:block;cursor:zoom-in;margin:8px 0;border:2px solid #E5E8F5;border-radius:14px;overflow:hidden}.anh button:focus-visible{outline:3px solid #0984e3}.anh img{display:block;width:100%;height:auto}.anh .s{max-width:360px;margin-left:auto;margin-right:auto}
.big{border:0;padding:0;background:#fff;border-radius:14px;max-width:96vw;max-height:94vh;overflow:auto}.big::backdrop{background:#1f2d6ecc}.big img{display:block;max-width:min(1500px,96vw);height:auto;cursor:zoom-out}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;margin-bottom:22px}.cards a{background:#fff;border:2px solid #F2E3A6;border-radius:22px;padding:18px;text-decoration:none;color:#22264A}.cards a:hover{border-color:#33479C}.cards span{font-size:34px}.cards b{display:block;font:800 22px "Baloo 2",Nunito,sans-serif;color:#33479C}
.try label{display:flex;gap:12px;align-items:flex-start;padding:9px 0;border-top:1px dashed #E5E8F5;cursor:pointer}.try input{width:22px;height:22px;flex:none;margin:2px 0 0;accent-color:#00a884}.try h3{margin:16px 0 4px;font:800 20px "Baloo 2",Nunito,sans-serif;color:#33479C}.try label:has(:checked){color:#5B5F80}
@media(max-width:820px){.job{display:block;padding:16px}.toc ol{columns:1}.hd h1{font-size:28px}.toc a{display:block;padding:3px 0}}@media print{.sites,.toc,.go,.bar1,.foot{display:none!important}.job{break-inside:avoid;border-color:#ccc}.hd{padding:0;font-size:13px}}'''
def page(slug, title, body, js=''):
    v = lambda: ''.join('<a href="%s"%s>%s %s</a>' % (h, ' class="on" aria-current="page"' if s == slug else '', i, t) for s, h, i, t in [('index', './', '📘', 'Tất cả')] + [(x[0], x[0] + '.html', x[2], x[1]) for x in SITES])
    open(os.path.join(R, slug + '.html'), 'w', encoding='utf-8').write('''<!DOCTYPE html>
<html lang="vi" class="cam"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>%s · Peekaboo</title><link rel="icon" href="../superkids/assets/logo-icon.png">
<link rel="stylesheet" href="../theme/cam.css?v=5"><style>%s</style></head><body>
<!-- Dựng bằng tools/huong-dan/build.py, sửa nội dung ở tools/huong-dan/noi_dung.py -->
<main class="hd"><nav class="sites" aria-label="Các hướng dẫn">%s</nav>
%s</main>
%s</body></html>
''' % (html.escape(title), CSS, v(), body, js))
ZOOM = '''<script>document.addEventListener('click',function(e){var b=e.target.closest('.anh button');if(!b)return;var d=document.createElement('dialog'),i=document.createElement('img');d.className='big';i.src=b.firstElementChild.src;i.alt=b.firstElementChild.alt;d.append(i);d.onclick=function(){d.close()};d.onclose=function(){d.remove()};document.body.append(d);d.showModal()});
/* mục lục: cuộn tại chỗ, không đổi địa chỉ (trang có thể đang mở trong khung) */
document.querySelector('.toc').addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();document.getElementById(a.getAttribute('href').slice(1)).scrollIntoView({behavior:'smooth'})})</script>
'''
for slug, name, ico, url, what, note, jobs in SITES:
    toc = ''.join('<li><a href="#%s">%s</a></li>' % (j[0], html.escape(j[1])) for j in jobs); out = []
    for k, (jid, t, steps, img, tip) in enumerate(jobs, 1):
        pics = [img] if isinstance(img, str) else img or []; P = ''
        for p in pics:
            w, h = size(p); P += '<button type="button" aria-label="Phóng to hình"%s><img src="img/%s.webp" width="%d" height="%d" loading="lazy" alt="Hình minh hoạ: %s"></button>' % (' class="s"' if w < 1000 and h > w * .9 else '', p, w, h, html.escape(t))
        out.append('<section class="job%s" id="%s"><h2>%d. %s</h2><div><ol>%s</ol>%s</div>%s</section>' % ('' if pics else ' one', jid, k, html.escape(t), ''.join('<li>%s</li>' % tx(s) for s in steps), '<p class="tip">💡 %s</p>' % tx(tip) if tip else '', '<div class="anh">%s</div>' % P if P else ''))
    more = ''.join('<a class="go w" href="%s" target="_blank" rel="noopener">%s</a>' % (h, html.escape(t)) for t, h in LINK_THEM.get(slug, []))
    page(slug, 'Hướng dẫn ' + name, '<div class="top"><h1>%s Hướng dẫn: %s</h1><p>%s</p><a class="go" href="%s" target="_blank" rel="noopener">Mở trang này</a>%s</div><section class="toc"><h2>Bạn muốn làm gì?</h2><ol>%s</ol></section>%s' % (ico, html.escape(name), html.escape(note), url, more, toc, '\n'.join(out)), ZOOM)
cards = ''.join('<a href="%s.html"><span>%s</span><b>%s</b>%s</a>' % (s[0], s[2], html.escape(s[1]), html.escape(s[4])) for s in SITES)
thu = ''.join('<h3>%s</h3>%s' % (html.escape(t), ''.join('<label><input type="checkbox" data-k="%s-%d"><span>%s</span></label>' % (s, i, html.escape(x)) for i, x in enumerate(a))) for t, s, a in THU)
page('index', 'Hướng dẫn sử dụng web', '<div class="top"><h1>📘 Hướng dẫn sử dụng web Peekaboo</h1><p>Chọn trang bạn đang dùng. Mỗi việc có từng bước và hình đánh số. Hình trong hướng dẫn dùng tên và số liệu mẫu.</p></div><div class="cards">%s</div><section class="job one try"><h2>✅ Chạy thử khoảng 20 phút</h2><p>Làm lần lượt, xong bước nào đánh dấu bước đó. Dấu được nhớ trên máy này.</p>%s</section>' % (cards, thu),
 "<script>[].forEach.call(document.querySelectorAll('.try input'),function(i){var k='pk-thu:'+i.dataset.k;try{i.checked=localStorage.getItem(k)==='1'}catch(e){}i.onchange=function(){try{localStorage.setItem(k,i.checked?'1':'0')}catch(e){}}})</script>\n")
print('xong', len(SITES), 'trang')
