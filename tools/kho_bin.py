#!/usr/bin/env python3
"""File đề mã hoá (.bin) của cambridge/ nằm ở 2 nơi: Hostinger (web lấy trước) và repo anhngupeekaboo.github.io, thư mục kho/
(dự phòng khi Hostinger chặn vì cả lớp tải dồn). Repo này chỉ giữ .bin mới, chưa kịp chép sang hai nơi đó.

usage: kho_bin.py thieu              kiểm tra mọi file trong vault.json đều có ở repo này hoặc ở kho dự phòng
       kho_bin.py chep KHO_PHU       chép .bin đang có trong repo này vào KHO_PHU/kho (KHO_PHU: thư mục clone anhngupeekaboo.github.io), rồi tự commit + push
       kho_bin.py don KHO_PHU        gỡ khỏi repo này các .bin mà cả Hostinger lẫn main của kho phụ đã có bản giống hệt

Script khác đọc file bằng doc(vault_dir, fid): có trong v/ thì lấy, không thì tải về (nhớ ở ~/.cache/peekaboo-bin).
"""
import json, os, shutil, subprocess, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HOSTINGER, DU_PHONG = 'https://anhngupeekaboo.com/tailieu/cambridge/', 'https://anhngupeekaboo.github.io/kho/'
CACHE = Path(os.environ.get('PEEKABOO_BIN_CACHE', Path.home() / '.cache/peekaboo-bin'))


def tai(url, method='GET'):
    """Nội dung file, None nếu 404. Hostinger trả 403 khi hỏi dồn, nên chờ rồi thử lại."""
    for lan in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, method=method), timeout=60) as r: return r.read()
        except urllib.error.HTTPError as e:
            if e.code == 404: return None
            loi = e
        except OSError as e: loi = e
        time.sleep(3 * 2 ** lan)
    raise loi


def doc(vault_dir, fid):
    f = Path(vault_dir).resolve() / 'v' / f'{fid}.bin'
    if f.exists(): return f.read_bytes()
    rel = f.relative_to(ROOT / 'cambridge').as_posix(); c = CACHE / rel
    if c.exists(): return c.read_bytes()
    b = tai(DU_PHONG + rel)
    if b is None: b = tai(HOSTINGER + rel)
    if b is None: raise FileNotFoundError(rel + ' không có ở repo, kho dự phòng lẫn Hostinger')
    c.parent.mkdir(parents=True, exist_ok=True)
    t = c.with_suffix(f'.{os.getpid()}'); t.write_bytes(b); t.replace(c)
    return b


def trong_repo(): return sorted(p.relative_to(ROOT / 'cambridge').as_posix() for p in ROOT.glob('cambridge/**/v/*.bin'))


def chep(kho):
    n = 0
    for r in trong_repo():
        d = Path(kho) / 'kho' / r
        if d.exists() and d.read_bytes() == (ROOT / 'cambridge' / r).read_bytes(): continue
        d.parent.mkdir(parents=True, exist_ok=True); shutil.copyfile(ROOT / 'cambridge' / r, d); n += 1
    print(f'chép {n} file vào {kho}/kho')


def don(kho):
    git = lambda *a, **k: subprocess.run(['git', *a], capture_output=True, text=True, check=True, **k).stdout
    git('-C', kho, 'fetch', '-q', 'origin', 'main')
    co = {d.split('\t')[1][4:]: d.split()[2] for d in git('-C', kho, 'ls-tree', '-r', 'FETCH_HEAD', 'kho/').splitlines()}
    L = trong_repo()
    H = git('hash-object', '--no-filters', '--stdin-paths', input=''.join(f'{ROOT}/cambridge/{r}\n' for r in L)).split()
    L2 = [r for r, h in zip(L, H) if co.get(r) == h]
    with ThreadPoolExecutor(3) as ex: ok = [r for r, b in zip(L2, ex.map(lambda r: tai(HOSTINGER + r), L2)) if b == (ROOT / 'cambridge' / r).read_bytes()]
    for r in ok: (ROOT / 'cambridge' / r).unlink()
    print(f'gỡ {len(ok)}/{len(L)} file; {len(L) - len(L2)} chưa có ở kho dự phòng, {len(L2) - len(ok)} chưa có ở Hostinger')


def thieu():
    L = {(p.parent / 'v' / f'{fid}.bin') for p in ROOT.glob('cambridge/**/vault.json') for fid in json.loads(p.read_text()).get('files', {}).values()}
    L = sorted(p.relative_to(ROOT / 'cambridge').as_posix() for p in L if not p.exists())
    with ThreadPoolExecutor(24) as ex: xau = [r for r, b in zip(L, ex.map(lambda r: tai(DU_PHONG + r, 'HEAD'), L)) if b is None]
    print(f'{len(L)} file không nằm trong repo này, kho dự phòng thiếu {len(xau)}', *xau[:20], sep='\n'); sys.exit(bool(xau))


if __name__ == '__main__':
    a = sys.argv[1:]
    if a == ['thieu']: thieu()
    elif len(a) == 2 and a[0] in ('chep', 'don'): {'chep': chep, 'don': don}[a[0]](a[1])
    else: sys.exit(__doc__)
