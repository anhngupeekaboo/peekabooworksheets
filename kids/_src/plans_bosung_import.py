"""plan_bosung.txt → plans.json: điền các buổi file gốc để trống. Chạy sau các file import khác, rồi chạy lpweb_extra.py."""
import json, os, sys
H = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(H, '..', '..')); os.chdir(ROOT)
sys.path.insert(0, os.path.join(ROOT, 'tools', 'onday'))
import vocab
SRC = os.environ.get('LP_SRC', '/mnt/project-files/lesson-plan-src')  # bản gốc không để trong kho công khai (tools/lp_lock.py)
P = json.load(open(SRC + '/plans.json', encoding='utf-8')); n = 0
for l in open(SRC + '/plan_bosung.txt', encoding='utf-8'):
    l = l.strip()
    if not l or l.startswith('//'): continue
    slug, day, *c = [x.strip() for x in l.split('|')]
    x = next(y for y in P[slug] if y['day'] == int(day.lstrip('!'))); n += 1
    for k, v in zip(('lesson', 'sb', 'voc', 'gr', 'sp'), c):
        v = [y.strip() for y in v.split(' ; ') if y.strip()]
        if v and v[-1][0] == '@':
            w = vocab.words(v[-1][1:]); assert w, l[:60]; v[-1] = ', '.join(y[0] for y in w[:20])
        if v and (day[0] == '!' or not x.get(k)): x[k] = v
    if day[0] == '!': x.pop('span', None)
json.dump(P, open(SRC + '/plans.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=0); print(n, 'buổi')
