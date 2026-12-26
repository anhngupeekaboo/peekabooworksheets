"""Chia bài luyện thêm cho các buổi chưa có 'extra': buổi lẻ 4 bài, buổi chẵn 6 bài, xen kẽ Listening và Reading, từ dễ đến khó, không bài nào giao hai lần.
kho.json: danh sách bài luyện đang có trên web (đường dẫn, tên, kỹ năng, mức)."""
import json, os, re
from nghe import NGHE   # từ Day 37: mỗi buổi 1 bài nghe mới + 1 bài đọc trong kho
KHO = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kho.json'), encoding='utf8'))
def fill(days):
    used = {x[2].replace('../', '/') for d in days for x in d.get('extra', [])}
    lv = ['Band 4.0–5.5', '', 'Band 5.5–6.5', 'Band 6.5+']
    pool = {k: sorted((x for x in KHO if x['k'] == k and x['p'] not in used), key=lambda x: lv.index(x['b'])) for k in 'LR'}
    name = lambda t: t.split(' – ', 1)[-1]
    for d in days:
        if 'extra' in d: continue
        d['extra'] = []
        if d['day'] in NGHE:
            d['lis'] = NGHE[d['day']]; x = pool['R'].pop(0)
            d['extra'] = [('L', name(d['lis']['title']), f"bai-{len(d['hw'])+1}/"), ('R', name(x['t']), '..' + x['p'])]; continue
        for _ in range(2 if d['day'] % 2 else 3):
            for k in 'LR':
                if pool[k]: x = pool[k].pop(0); d['extra'].append((k, name(x['t']), '..' + x['p']))
    return {k: len(v) for k, v in pool.items()}
