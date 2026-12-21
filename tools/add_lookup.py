#!/usr/bin/env python3
"""Add the double-tap dictionary (lookup/lookup.js) to every HTML page.

usage: python3 tools/add_lookup.py        (run from anywhere; safe to re-run)

Run it after adding new pages so they get the dictionary too.
"""
import os, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TAG = '<script src="{}lookup/lookup.js" defer></script>'
changed = 0
for p in ROOT.rglob('*.html'):
    if '.git' in p.parts or 'lookup' in p.parts:
        continue
    s = p.read_text(encoding='utf-8')
    if 'lookup/lookup.js' in s:
        continue
    up = '../' * (len(p.relative_to(ROOT).parts) - 1)
    tag = TAG.format(up)
    if re.search(r'</body>', s, re.I):
        s = re.sub(r'</body>', tag + '\n</body>', s, count=1, flags=re.I)
    else:
        s = s.rstrip('\n') + '\n' + tag + '\n'
    p.write_text(s, encoding='utf-8')
    changed += 1
print('added to', changed, 'pages')
