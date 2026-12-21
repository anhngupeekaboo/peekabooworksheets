#!/usr/bin/env python3
"""Build the English -> Vietnamese word shards used by lookup/lookup.js.

usage: build_dict.py PATH/TO/dictionary_en_vi.db OUT_DIR

Source: skypediacode/english-vietnamese-dictionary (CC BY-SA 4.0), itself
built on minhqnd/dictionary, Wiktionary, vntk/dictionary and Ho Ngoc Duc's
Vietnamese Dictionary Project. The output keeps that licence (see
lookup/LICENSE.md). Only single words are kept, at most 3 senses for each
part of speech, and the shards are split by the first two letters so a page
only downloads the few KB it needs. tools/dict-src/core.txt adds a short,
kid-friendly main meaning ('c') for common words.
"""
import json, re, sqlite3, sys
from collections import OrderedDict
from pathlib import Path

POS = {'N': 'n', 'noun': 'n', 'n': 'n', 'V': 'v', 'verb': 'v', 'A': 'a', 'adj': 'a',
       'D': 'd', 'adv': 'd', 'E': 'e', 'P': 'p', 'pron': 'p', 'C': 'c', 'O': 'o',
       'X': 'x', 'name': 'name', 'idiom': 'idiom', 'phrase': 'idiom', 'abbrev': 'abbr'}
REF = re.compile(r'(số nhiều|quá khứ|phân từ|so sánh|cấp so sánh|dạng|ngôi thứ ba|hiện tại phân từ)[^.;]*? của ([a-z][a-z\'-]*)', re.I)
MAX_SENSES, MAX_POS, MAX_LEN = 3, 4, 90


def clean(d):
    d = re.sub(r'\s+', ' ', d).strip().lstrip(',;: ').strip()
    d = d.rstrip('.').strip()
    if len(d) > MAX_LEN:
        d = d[:MAX_LEN].rsplit(' ', 1)[0].rstrip(',;') + '…'
    return d[:1].upper() + d[1:] if d else d


def shard(w):
    k = re.sub(r'[^a-z]', '_', w[:2].ljust(2, '_'))
    return k


def main(db, out):
    out = Path(out); out.mkdir(parents=True, exist_ok=True)
    for f in out.glob('*.json'):
        f.unlink()
    c = sqlite3.connect(db)
    rows = c.execute('''select w.word, d.pos, d.definition from words w
        join word_definitions wd on wd.word_id=w.id
        join definitions d on d.id=wd.definition_id
        order by w.word, wd.id''')
    data = {}
    for word, pos, defi in rows:
        w = word.strip().lower()
        if not re.fullmatch(r"[a-z][a-z'\-]*", w) or len(w) > 30:
            continue
        p = POS.get(pos or '', 'x')
        dd = clean(defi or '')
        if not dd or len(dd) < 2:
            continue
        e = data.setdefault(w, {'g': OrderedDict(), 'r': None})
        m = REF.search(dd)
        if m and m.group(2) != w and len(dd) < 70:
            if not e['r']:
                e['r'] = [m.group(2), dd]
            continue
        g = e['g'].setdefault(p, [])
        if len(g) < MAX_SENSES and dd not in g:
            g.append(dd)
    core = {}
    cf = Path(__file__).with_name('dict-src') / 'core.txt'
    if cf.exists():
        for line in cf.read_text(encoding='utf-8').splitlines():
            if '|' in line and not line.startswith('#'):
                k, v = line.split('|', 1)
                core[k.strip().lower()] = v.strip()
    for w in core:
        data.setdefault(w, {'g': OrderedDict(), 'r': None})
    shards = {}
    for w, e in data.items():
        g = [[p] + s for p, s in list(e['g'].items())[:MAX_POS]]
        if not g and not e['r'] and w not in core:
            continue
        val = {'g': g} if g else {}
        if w in core:
            val['c'] = core[w]
        if e['r']:
            val['r'] = e['r']
        shards.setdefault(shard(w), {})[w] = val
    total = 0
    for k, d in sorted(shards.items()):
        s = json.dumps(d, ensure_ascii=False, separators=(',', ':'), sort_keys=True)
        (out / f'{k}.json').write_text(s, encoding='utf-8')
        total += len(s.encode())
    print(len(data), 'words,', len(shards), 'shards,', round(total / 1e6, 2), 'MB')


if __name__ == '__main__':
    main(*sys.argv[1:3])
