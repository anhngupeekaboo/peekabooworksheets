#!/usr/bin/env python3
"""Encrypt a Peekaboo exam-bank source folder for the public GitHub site.

usage: build_vault.py SRC_DIR OUT_DIR VAULT_ID [--password PW | --plain]

SRC_DIR holds index.json, one JSON per test and the media files they name
(jpg/png/mp3...). Only the encrypted copies go to OUT_DIR/v/*.bin, so the
plaintext never has to be committed. The password is read from the
PEEKABOO_VAULT_PW environment variable when --password is not given.
"""
import argparse, base64, hashlib, hmac, json, os, shutil, sys
from pathlib import Path
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC
from cryptography.hazmat.primitives import hashes
from kho_bin import doc

ITER = 200_000


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('out'); ap.add_argument('vault_id')
    ap.add_argument('--password'); ap.add_argument('--plain', action='store_true')
    a = ap.parse_args()
    src, out = Path(a.src), Path(a.out)
    files = sorted(p for p in src.rglob('*') if p.is_file() and not p.name.startswith('.'))
    if a.plain:
        out.mkdir(parents=True, exist_ok=True)
        for p in files:
            d = out / p.relative_to(src); d.parent.mkdir(parents=True, exist_ok=True); shutil.copy2(p, d)
        (out / 'vault.json').write_text(json.dumps({'id': a.vault_id, 'plain': True}))
        return
    pw = a.password or os.environ.get('PEEKABOO_VAULT_PW')
    if not pw:
        sys.exit('password required (--password or PEEKABOO_VAULT_PW)')
    vdir = out / 'v'
    vdir.mkdir(parents=True, exist_ok=True)
    # Reuse the existing salt when the password matches, so unchanged files keep
    # byte-identical ciphertext and the git history does not grow on every build.
    salt = key = None; cu = {}
    old = out / 'vault.json'
    if old.exists():
        try:
            m = json.loads(old.read_text()); s0 = base64.b64decode(m['salt'])
            k0 = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=s0, iterations=ITER).derive(pw.strip().encode())
            c = base64.b64decode(m['check'])
            if AESGCM(k0).decrypt(c[:12], c[12:], None) == b'peekaboo-ok':
                salt, key, cu = s0, k0, m['files']
        except Exception:
            pass
    if salt is None:
        salt = os.urandom(16)
        key = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=ITER).derive(pw.strip().encode())
    g = AESGCM(key)
    # deterministic nonce = HMAC(key, name + content): unique per distinct plaintext
    nonce = lambda tag, data: hmac.new(key, tag.encode() + b'\0' + data, hashlib.sha256).digest()[:12]
    enc = lambda tag, data: (lambda iv: iv + g.encrypt(iv, data, None))(nonce(tag, data))
    mapping = {}
    for p in files:
        name = p.relative_to(src).as_posix()
        data = enc(name, p.read_bytes()); fid = cu.get(name)
        # New content gets a new .bin name: Hostinger and the browsers keep a file for up to a year by its name.
        # Files already moved out of this repo (see kho_bin.py) are compared with the stored copy and not written again.
        if fid is None or doc(out, fid) != data:
            fid = hashlib.sha256(name.encode() + b'\0' + data).hexdigest()[:20]
            (vdir / (fid + '.bin')).write_bytes(data)
        mapping[name] = fid
    keep = {v + '.bin' for v in mapping.values()}
    for f in vdir.iterdir():
        if f.name not in keep:
            f.unlink()
    meta = {'id': a.vault_id, 'iter': ITER, 'salt': base64.b64encode(salt).decode(),
            'check': base64.b64encode(enc('check', b'peekaboo-ok')).decode(), 'files': mapping}
    (out / 'vault.json').write_text(json.dumps(meta))
    print(f'encrypted {len(files)} files -> {vdir}')


if __name__ == '__main__':
    main()
