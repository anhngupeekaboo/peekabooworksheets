"""Dựng lại các bài lấy ở data/<cấp>.txt của một Day, giữ nguyên các bài Wordwall.
Sửa: trang bài, trang danh sách bài và (nếu có) tên bài trong bản gốc lesson plan.
Dùng: python3 tools/prepare2026/thay_bai.py ket-b 1-2 [--lp <file lesson plan gốc>]"""
import json, os, re, sys
ARGS = sys.argv[1:]
sys.argv = ['build.py', '--no-audio']
import build as B

lv, day = ARGS[0], ARGS[1]
lp = ARGS[ARGS.index('--lp') + 1] if '--lp' in ARGS else None
def _tts(*a): raise SystemExit('bài cần tạo audio mới: dùng build.py, hoặc khai báo A / AA')
B.track = _tts
SEC = B.parse(lv); folder = f'{lv}-2026-day{day}'; out = os.path.join(B.ROOT, folder)
blk = next(b for b in json.load(open(os.path.join(B.HERE, 'plan.json'), encoding='utf-8')) if (b['lv'], b['day']) == (lv, day))
hub = open(os.path.join(out, 'index.html'), encoding='utf-8').read()
lpt = open(lp, encoding='utf-8').read() if lp else ''
k, N = 0, len(blk['items'])

for n, (pid, _) in enumerate(blk['items'], 1):
    if pid is not None: continue
    k += 1; sec = SEC[(day, k)]
    rub = next((l[2:].strip() for _, l in sec['ls'] if l.startswith('R ')), '')
    if not rub: continue          # chưa chép từ sheet thì không đụng tới
    x = B.compile_(lv, day, k, sec, SEC, out)
    h, tag, boo = B.pr_page(lv, day, n, N, sec['title'], *x); r = B.e(rub, quote=False)
    if x[0].get('split'): h = h.replace('</h2>', f'</h2><div class="rub"><p>{r}</p></div>', 1)
    else: h = re.sub(r'(<div class="rub"><p>).*?(</p>)', lambda m: m[1] + r + m[2], h, count=1)
    os.makedirs(f'{out}/bai-{n}', exist_ok=True)
    open(f'{out}/bai-{n}/index.html', 'w', encoding='utf-8').write(h)
    if f'href="bai-{n}/"' not in hub:      # bài mới thêm ở cuối: thêm dòng danh sách và nối nút của bài trước
        row = re.search(rf'<a class="ls ws-row" href="bai-{n-1}/">.*?</a>\n', hub, re.S)[0]
        hub = hub.replace(row, row + row.replace(f'bai-{n-1}/', f'bai-{n}/').replace(f'</em>{n-1}</b>', f'</em>{n}</b>'))
        f = f'{out}/bai-{n-1}/index.html'; p = open(f, encoding='utf-8').read()
        p, c = re.subn(r'<a href="\.\./">Danh sách bài →</a></nav>', f'<a href="../bai-{n}/">Bài {n} →</a></nav>', p); assert c or f'>Bài {n} →<' in p
        open(f, 'w', encoding='utf-8').write(p)
        if lp:
            li = re.search(rf'<li><a href="\.\./{re.escape(folder)}/bai-{n-1}/".*?</li>', lpt)[0]
            lpt = lpt.replace(li, li + li.replace(f'bai-{n-1}/', f'bai-{n}/').replace(f'Exercise {n-1} ', f'Exercise {n} '))
    hub, c = re.subn(rf'(href="bai-{n}/">.*?<img src="\.\./theme/boo/)\w+(\.png" alt=""><div><span>).*?(</span><small>).*?(</small>)',
                     lambda m: f'{m[1]}{boo}{m[2]}{B.e(sec["title"])}{m[3]}{tag} · {x[1]} câu{m[4]}', hub, count=1); assert c == 1, n
    if lp:
        lpt, c = re.subn(rf'(href="\.\./{re.escape(folder)}/bai-{n}/"[^>]*>[^<]*? – )[^<]*', lambda m: m[1] + B.e(sec['title']), lpt); assert c, f'lesson plan thiếu bài {n}'
    print(f'{folder}/bai-{n}', sec['title'], x[1], 'câu')
open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(hub)
if lp: open(lp, 'w', encoding='utf-8').write(lpt)
