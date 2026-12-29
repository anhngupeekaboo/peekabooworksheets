#!/usr/bin/env python3
"""Replace some files inside an encrypted Cambridge vault without rebuilding it.

usage: vault_replace.py [--add] NEW_DIR VAULT_DIR      (password in PEEKABOO_VAULT_PW)

NEW_DIR mirrors the vault's file names (index.json, media/x.jpg ...). Every
changed file gets a NEW .bin name taken from its content, so a cached or mirrored
old .bin can never be paired with the new vault.json. Names the vault does not
know are refused, unless --add is given (new pictures or audio). The old .bin is removed once nothing points at it.
"""
import base64, hashlib, hmac, json, os, sys
from pathlib import Path
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
from kho_bin import doc


def main():
    args = [a for a in sys.argv[1:] if a != '--add']
    add = len(args) != len(sys.argv) - 1
    if len(args) != 2:
        sys.exit(__doc__)
    new, out = Path(args[0]), Path(args[1])
    pw = os.environ.get('PEEKABOO_VAULT_PW') or sys.exit('PEEKABOO_VAULT_PW required')
    meta = json.loads((out / 'vault.json').read_text())
    key = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=base64.b64decode(meta['salt']),
                     iterations=meta['iter']).derive(pw.strip().encode())
    g = AESGCM(key)
    c = base64.b64decode(meta['check'])
    if g.decrypt(c[:12], c[12:], None) != b'peekaboo-ok':
        sys.exit('wrong password')
    files = {p.relative_to(new).as_posix(): p for p in sorted(new.rglob('*')) if p.is_file()}
    unknown = [n for n in files if n not in meta['files']]
    if unknown and not add:
        sys.exit(f'not in vault: {unknown}')
    changed = 0
    for name, p in files.items():
        data, old = p.read_bytes(), meta['files'].get(name)
        if old:
            b = doc(out, old)   # đã gỡ khỏi repo thì lấy ở Hostinger
            if g.decrypt(b[:12], b[12:], None) == data:
                continue
        tag = name.encode() + b'\0' + data
        iv = hmac.new(key, tag, hashlib.sha256).digest()[:12]
        fid = hmac.new(key, b'id\0' + tag, hashlib.sha256).hexdigest()[:20]
        (out / 'v').mkdir(exist_ok=True)
        (out / 'v' / f'{fid}.bin').write_bytes(iv + g.encrypt(iv, data, None))
        meta['files'][name] = fid
        changed += 1
        if old and old not in meta['files'].values():
            (out / 'v' / f'{old}.bin').unlink(missing_ok=True)
    (out / 'vault.json').write_text(json.dumps(meta))
    print(f'replaced {changed} of {len(files)} files')


if __name__ == '__main__':
    main()
