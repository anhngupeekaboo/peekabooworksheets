"""Gom mọi Day của khóa: đọc bài soạn, đánh số công thức Writing, chèn Formula bank, Word review và chia bài luyện thêm."""
import glob, importlib, json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
import khoa, mk, ontu
K = importlib.import_module(khoa.DIR + '.charts')   # CHARTS, UNITS {Day: (số, tên)}, LABEL {Unit: tên công thức}, SKIP, EXTRA
OLD = {v[0]: v for v in json.load(open(os.path.join(HERE, 'tu72.json'), encoding='utf8'))}   # từ đã học ở 72 Day
if khoa.N > 4:   # khóa sau: từ của các khóa trước cũng là từ đã học
    for k in range(4, khoa.N):
        for f in sorted(glob.glob(os.path.join(HERE, f'k{k}', 'd[0-9]*.txt'))):
            for x in re.findall(r'^@flash.*?(?=^@)', open(f, encoding='utf8').read(), re.S | re.M):
                for l in x.split('\n'):
                    v = [y.strip() for y in l.split(' | ')]
                    if len(v) >= 8: OLD.setdefault(v[0], v[:6])

def unit(n): return K.UNITS[max(k for k in K.UNITS if k <= n)]

DAYS = [mk.load(f, K.CHARTS, unit(int(re.search(r'd(\d+)\.txt', f)[1])), OLD) for f in sorted(glob.glob(os.path.join(HERE, khoa.DIR, 'd[0-9]*.txt')))]
KHO = {x['p']: x for x in json.load(open(os.path.join(HERE, 'kho.json'), encoding='utf8'))}
name = lambda t: t.split(' – ', 1)[-1]

def drills(d): return [b for x in d['cls'] if x['t'] == 'page' and not x.get('bank') and x['group'].startswith('Writing') for b in x['blocks'] if b['b'] == 'drill']

nxt, bank = {}, {}
for d in DAYS:
    u = d['unit'][0]
    for x in d['cls']:
        if x.get('bank'):
            us = [(a, K.LABEL[a], bank[a]) for a in sorted(z for z in bank if isinstance(z, int))]; x['blocks'][0] = {'b': 'bank', 'title': 'Formulas of this course', 'units': us}
            x['sub'] = f'{sum(len(f) for *_, f in us)} formulas so far · {len(x["blocks"][1]["qs"])} questions'
    for b in drills(d):
        if d['day'] in K.SKIP: continue
        b['no'] = nxt.get(u, 1); nxt[u] = b['no'] + len(b['items'])
        bank.setdefault(u, []).extend((b['no'] + j, f[0], f[1], f[2]) for j, f in enumerate(b['items']))
used = set()
for d in DAYS:   # bài luyện thêm lấy trong kho, không trùng 72 Day
    d['extra'] = []
    for p in K.EXTRA[d['day']]:
        assert p not in used, p; used.add(p); x = KHO[p]; d['extra'].append((x['k'], name(x['t']) if 'full' not in p else x['t'].split(' · ')[0].split(' – ')[0] + ' (4 parts · 30 minutes)', '..' + p))
    for i, x in enumerate(d['hw'], 1):
        if x.get('group') == 'Extra practice': d['extra'].insert(0, ('L' if x['t'] == 'listen' else 'R', name(x['title']), f'bai-{i}/'))
ontu.add(DAYS)
