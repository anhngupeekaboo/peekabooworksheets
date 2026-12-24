"""plan_2026.txt → plans.json (lesson plan đủ 30 buổi của lộ trình KET, PET nhãn 2026). Từ vựng lấy từ flashcard trên trang Day.
Chạy: python3 kids/_src/plans_2026_import.py && python3 kids/_src/lpweb_extra.py"""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(H, '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'tools', 'onday'))
import vocab
SRC = os.environ.get('LP_SRC', '/mnt/project-files/lesson-plan-src')  # bản gốc không để trong kho công khai (tools/lp_lock.py)
P = json.load(open(SRC + '/plans.json', encoding='utf-8')); J = json.load(open(ROOT + '/office/days.json', encoding='utf-8')); N = {}
for l in open(SRC + '/plan_2026.txt', encoding='utf-8'):
    l = l.strip()
    if not l or l.startswith('//'): continue
    if l.startswith('== '): slug = l[3:]; N[slug] = []; continue
    c = [[y.strip() for y in x.split(';') if y.strip()] for x in l.split('|')] + [[]] * 7
    n = int(c[0][0]); x = {'part': slug.split('-')[1].upper() + '12'[n > 15], 'day': n}
    sb = [f"SB {' · '.join(c[2])}"] * bool(c[2]) + c[4]
    if c[1]: x['lesson'] = c[1]
    if sb: x['sb'] = sb
    if c[3]: x['wb'] = ['WB ' + ' · '.join(c[3])]
    if c[5]: x['gr'] = c[5]
    if c[6]: x['sp'] = c[6]
    for d in J[slug]:
        if int(d['d'].split('-')[0]) == n:
            w = vocab.words(d['p'].rstrip('/')) or vocab.words(d['p'].rstrip('/') + '/t3')
            if w and 'day29' not in d['p'] and d['d'] != '30': x['voc'] = [', '.join(y[0] for y in w[:20])]
    N[slug].append(x)
for k, v in N.items(): assert [x['day'] for x in v] == list(range(1, 31)), k; print(k, len(v), 'buổi ·', sum('voc' in x for x in v), 'buổi có từ vựng')
P.update(N); json.dump(P, open(SRC + '/plans.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
