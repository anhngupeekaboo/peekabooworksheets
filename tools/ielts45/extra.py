"""Chia bài luyện thêm: mỗi buổi 2–3 bài, xen kẽ Listening và Reading, từ dễ đến khó, không bài nào giao hai lần.
Day 1–36: 1 Listening + 1 Reading trong kho, thêm 1 bài nghe mới (NGHE) cho buổi chưa có bài nghe. Bài dư vẫn nằm trong kho để cô giao riêng.
kho.json: danh sách bài luyện đang có trên web (đường dẫn, tên, kỹ năng, mức)."""
import json, os, re
from nghe import NGHE as _N; from nghe1 import NGHE1
NGHE = {**NGHE1, **_N}   # bài nghe mới, nằm trong phần về nhà; từ Day 37: 1 bài nghe mới + 1 bài đọc trong kho
for x in NGHE1.values():   # hai nhóm câu hỏi trong một bài ngắn: nghe hai lần, mỗi lần một nhóm
    if x['rub'].count('Questions') > 1: x['rub'] += ' Listen twice: once for each group of questions.'
KHO = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kho.json'), encoding='utf8'))
MUST = {   # Day -> bài đọc bắt buộc mức 5.5–6.5, chọn gần chủ đề của Unit (9 nước và thời tiết, 10 nhà cửa, 11 đi xa và ngôn ngữ, 12 ăn uống và sức khỏe)
 49: '/ielts-cambridge/c15t3p2/', 50: '/ielts-cambridge/c16t3p2/', 51: '/ielts-reading/bai-29/', 52: '/ielts-reading/bai-32/', 53: '/ielts-reading/bai-26/',
 54: '/ielts-cambridge/c17t1p2/', 55: '/ielts-cambridge/c14t2p2/', 56: '/ielts-cambridge/c12t6p2/', 57: '/ielts-reading/bai-35/', 58: '/ielts-cambridge/c15t1p2/',
 61: '/ielts-cambridge/c15t4p2/', 62: '/ielts-cambridge/c13t3p2/', 63: '/ielts-cambridge/c17t4p2/', 64: '/ielts-cambridge/c12t5p2/', 65: '/ielts-reading/bai-27/',
 66: '/ielts-cambridge/c17t2p2/', 67: '/ielts-cambridge/c16t2p2/', 68: '/ielts-reading/bai-31/', 69: '/ielts-cambridge/c13t1p2/', 70: '/ielts-reading/bai-33/'}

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
    # Đợt 4: từ Day 47, bài đọc mức 6.5+ là bài Challenge tự chọn ('C'); bài đọc bắt buộc lấy ở mức 5.5–6.5 (MUST).
    # Buổi ôn và thi thử (Day 47, 48, 59, 60, 71, 72) đã có bài đọc thi thử nên chỉ có bài Challenge.
    taken = {x[2][2:] for d in days for x in d['extra'] if x[2].startswith('..')}; by = {x['p']: x for x in KHO}
    assert len(set(MUST.values())) == len(MUST) and all(by[p]['k'] == 'R' and by[p]['b'] == 'Band 5.5–6.5' and p not in taken for p in MUST.values()), 'MUST: bài phải là Reading 5.5–6.5 chưa giao'
    for d in days:
        if d['day'] < 47: continue
        l, r = d['extra']; assert l[0] == 'L' and r[0] == 'R' and by[r[2][2:]]['b'] == 'Band 6.5+', d['day']
        d['extra'] = [l] + ([('R', name(by[MUST[d['day']]]['t']), '..' + MUST[d['day']])] if d['day'] in MUST else []) + [('C', r[1], r[2])]
    return {k: len(v) for k, v in pool.items()}
