"""Chia bài luyện thêm: mỗi buổi 2–3 bài, xen kẽ Listening và Reading, từ dễ đến khó, không bài nào giao hai lần.
Day 1–36: 1 Listening + 1 Reading trong kho, thêm 1 bài nghe mới (NGHE) cho buổi chưa có bài nghe. Bài dư vẫn nằm trong kho để cô giao riêng.
kho.json: danh sách bài luyện đang có trên web (đường dẫn, tên, kỹ năng, mức)."""
import json, os, re
from nghe import NGHE as _N; from nghe1 import NGHE1
NGHE = {**NGHE1, **_N}   # bài nghe mới, nằm trong phần về nhà; từ Day 37: 1 bài nghe mới + 1 bài đọc trong kho
for x in NGHE1.values():   # hai nhóm câu hỏi trong một bài ngắn: nghe hai lần, mỗi lần một nhóm
    if x['rub'].count('Questions') > 1: x['rub'] += ' Listen twice: once for each group of questions.'
KHO = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kho.json'), encoding='utf8'))
def fill(days):
    used = {x[2].replace('../', '/') for d in days for x in d.get('extra', [])}
    lv = ['Band 4.0–5.5', '', 'Band 5.5–6.5', 'Band 6.5+']
    pool = {k: sorted((x for x in KHO if x['k'] == k and x['p'] not in used), key=lambda x: lv.index(x['b'])) for k in 'LR'}
    name = lambda t: t.split(' – ', 1)[-1]
    for d in days:
        if 'extra' in d: continue
        d['extra'] = []
        if d['day'] in NGHE and d['day'] > 36:
            d['lis'] = NGHE[d['day']]; x = pool['R'].pop(0)
            d['extra'] = [('L', name(d['lis']['title']), f"bai-{len(d['hw'])+1}/"), ('R', name(x['t']), '..' + x['p'])]; continue
        for _ in range(2 if d['day'] % 2 else 3):
            for k in 'LR':
                if pool[k]: x = pool[k].pop(0); d['extra'].append((k, name(x['t']), '..' + x['p']))
    for d in days:
        if d['day'] > 36: continue
        d['extra'] = [next(x for x in d['extra'] if x[0] == k) for k in 'LR']
        if d['day'] in NGHE: d['lis'] = NGHE[d['day']]; d['extra'].insert(0, ('L', name(d['lis']['title']), f"bai-{len(d['hw'])+1}/"))
    return {k: len(v) for k, v in pool.items()}
