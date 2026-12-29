#!/usr/bin/env python3
"""Bản riêng của kho đề Mini Test cho tài khoản giáo viên, Văn phòng, Dashboard: mở không cần mật khẩu lớp.
Kho của học sinh (vault.json, v/) giữ nguyên mật khẩu lớp. Bản riêng nằm ở <kho>/gv/, mã hoá bằng chìa khác;
đăng nhập đúng thì Apps Script (type kho_key, khoKey_) mới trả chìa đó cho cambridge/assets/bank.js.
Chìa = HMAC-SHA256(khoá gốc lp-khoa.txt, 'kho:<tên kho>'). Khoá gốc và bản gốc của đề KHÔNG để trong kho code công khai này.
Chạy:  python3 tools/kho_gv.py ket-compact           ghi lại bản riêng sau khi sửa đề
       python3 tools/kho_gv.py ket-compact --check   kiểm tra bản riêng khớp bản gốc"""
import base64, hashlib, hmac, json, os, sys
from pathlib import Path
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from kho_bin import doc

ROOT = Path(__file__).resolve().parent.parent
KEY = Path(os.environ.get('LP_KEY', '/mnt/project-files/apps-script/lp-khoa.txt'))
SRC = Path(os.environ.get('BANK_SRC', '/mnt/project-files/bank-src'))


def main():
    args = [a for a in sys.argv[1:] if a != '--check']
    if len(args) != 1: sys.exit(__doc__)
    ten, check = args[0], '--check' in sys.argv
    goc = KEY.read_text(encoding='utf-8').strip()
    if len(goc) < 32: sys.exit('Khoá gốc quá ngắn')
    key = hmac.new(goc.encode(), ('kho:' + ten).encode(), hashlib.sha256).digest()
    g, src = AESGCM(key), SRC / ten / 'src'
    kho = ROOT / 'cambridge/bank' / ten; out = kho / 'gv'
    web = json.loads((kho / 'vault.json').read_text())['files']
    files = {p.relative_to(src).as_posix(): p for p in sorted(src.rglob('*')) if p.is_file() and not p.name.startswith('.')}
    if set(files) != set(web): sys.exit(f'Bản gốc khác kho của học sinh: {sorted(set(files) ^ set(web))[:10]}')
    # GCM thêm đúng 28 byte: so cỡ file để biết bản gốc còn khớp bản học sinh đang dùng
    lech = [n for n, p in files.items() if p.stat().st_size + 28 != len(doc(kho, web[n]))]
    if lech: sys.exit(f'Bản gốc khác cỡ với kho của học sinh: {lech[:10]}')
    want, names = {}, {}
    for n, p in files.items():
        data = p.read_bytes(); tag = n.encode() + b'\0' + data
        iv = hmac.new(key, tag, hashlib.sha256).digest()[:12]
        fid = hmac.new(key, b'id\0' + tag, hashlib.sha256).hexdigest()[:20]
        names[n] = fid; want[fid + '.bin'] = iv + g.encrypt(iv, data, None)
    iv = hmac.new(key, b'check', hashlib.sha256).digest()[:12]
    meta = json.dumps({'id': ten + '-gv', 'check': base64.b64encode(iv + g.encrypt(iv, b'peekaboo-ok', None)).decode(), 'files': names})
    if check:
        ok = (out / 'vault.json').exists() and (out / 'vault.json').read_text() == meta \
            and all(doc(out, n[:-4]) == b for n, b in want.items())
        print('khớp' if ok else 'KHÁC bản gốc'); sys.exit(0 if ok else 1)
    (out / 'v').mkdir(parents=True, exist_ok=True)
    for f in (out / 'v').glob('*.bin'):
        if f.name not in want: f.unlink()
    cu = json.loads((out / 'vault.json').read_text())['files'].values() if (out / 'vault.json').exists() else ()
    for n, b in want.items():
        if n[:-4] not in cu or (out / 'v' / n).exists(): (out / 'v' / n).write_bytes(b)   # còn lại: đã nằm ở Hostinger
    (out / 'vault.json').write_text(meta)
    print(len(want), 'file ->', out)


if __name__ == '__main__': main()
