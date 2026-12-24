"""Mã QR (share/qr-*.png) và poster Góc tự học (share/poster-tu-hoc.jpg). Cần: pip install qrcode pillow, node + playwright.
share/poster-cambridge.jpg là poster của trung tâm, không dựng lại ở đây."""
import os, subprocess, qrcode
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
WEB = 'https://anhngupeekaboo.github.io/peekabooworksheets/'
for k, u in (('cambridge', 'https://anhngupeekaboo.github.io/peekaboocambridge/'), ('tu-hoc', WEB + 'goc-tu-hoc/')):
    q = qrcode.QRCode(border=2, box_size=20); q.add_data(u); q.make(fit=True)
    q.make_image(fill_color='#22264A', back_color='white').save(os.path.join(ROOT, 'share', f'qr-{k}.png'))
JS = """const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+process.argv[1],{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:process.argv[2],type:'jpeg',quality:92});await b.close()})()"""
subprocess.run(['node', '-e', JS, os.path.join(ROOT, 'tools/theme/poster-tu-hoc.html'), os.path.join(ROOT, 'share/poster-tu-hoc.jpg')], check=True)
