"""Đổi trang bài học sinh kiểu cũ (header.top + trang danh sách hub.css) sang mẫu A (theme/ws.css: dải vàng, Boo, nút Bắt đầu).
Dùng lại ex_page, hub_page của tools/prepare2026/nangcap.py; chỉ đổi giao diện, không đổi nội dung bài hay link.
Dùng: python3 tools/maua/maua.py ket-a-day1-2 ket-b-day3-4 …   (chạy lại được: trang đã là mẫu A thì bỏ qua)"""
import glob, importlib.util, os, re, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); os.chdir(ROOT)
sp = importlib.util.spec_from_file_location('nangcap', os.path.join(ROOT, 'tools', 'prepare2026', 'nangcap.py'))
N = importlib.util.module_from_spec(sp); sp.loader.exec_module(N)


def label(d):
    """nhãn trên dải vàng: KET A · DAY 1–2"""
    m = re.match(r'(grf-)?([a-z]+)-([a-c]\d?)-day([\d-]+)', d)
    if m: return f'{"GRF " if m[1] else ""}{m[2].upper()} {m[3].upper()} · DAY {m[4].replace("-", "–")}'
    s = N.strip(re.search(r'<div class="b">(.*?)</div>', N.rd(d + '/index.html'), re.S)[1])
    return re.sub(r'^\W*PEEKABOO ENGLISH CENTER\s*·\s*', '', s)


def hub(f, d):
    lab = label(d); boo = next((b for b in ('ket', 'pet', 'fce', 'flyers', 'movers', 'starters', 'ielts') if b in d), 'ket')
    N.hub_page(f)
    s = N.rd(f)
    s = re.sub(r'<span class="ws-pill">.*?</span>', f'<span class="ws-pill">{N.e(lab)}</span>', s, 1, re.S)
    s = re.sub(r'theme/boo/(ket|pet)\.png" alt=""></div>\n</div></header>', f'theme/boo/{boo}.png" alt=""></div>\n</div></header>', s, 1)
    N.wr(f, s)


def main(dirs):
    n = 0
    for d in dirs:
        d = d.rstrip('/')
        for f in sorted(glob.glob(d + '/**/index.html', recursive=True)):
            if '/print/' in f: continue
            s = N.rd(f)
            if 'theme/ws.css' in s: continue
            if '<header class="top">' in s: N.ex_page(f); n += 1
            elif f == d + '/index.html' and '<main>' in s and '<h1>' in s: hub(f, d); n += 1
    print('đã đổi', n, 'trang')


if __name__ == '__main__': main(sys.argv[1:])
