"""Soát dữ liệu trước khi dựng: python3 tools/ieltskhoa/soat.py [Day đầu]"""
import os, re, sys, build as b
S = int(sys.argv[1]) if len(sys.argv) > 1 else 1; bad = 0
T = lambda s: re.sub(r'\s+', ' ', re.sub(r'<[^>]+>|\*\*', ' ', s)).strip()
wc = lambda s: len(re.findall(r"[\w’'%.-]+", T(s)))
def say(*a):
    global bad; bad += 1; print(*a)
for d in b.DAYS:
    if d['day'] < S: continue
    for part in ('cls', 'hw'):
        for n, x in enumerate(d[part], 1):
            w = f"Day {d['day']} {part} {n} {x.get('title', x['t'])}:"; blank = '\n'
            if x['t'] in ('read', 'listen'):
                body = x['qs'] if x['t'] == 'read' else x['form']; k = [int(i) for i in re.findall(r'\{(\d+)(?=[:}])(?!:no)[^}]*\}', body)]; N = len(x['ans'])
                if k != list(range(1, N + 1)): say(w, 'số thứ tự ô', k, N)
                if len(x['ex']) != N: say(w, 'thiếu giải thích', N, len(x['ex']))
                if x['t'] == 'read':
                    ev = {int(i) for i in re.findall(r'data-q="(\d+)"', x['text'])}; miss = [i for i in range(1, N + 1) if i not in ev and x['ans'][i-1][0] != 'NOT GIVEN']
                    if miss: say(w, 'chưa đánh dấu chỗ có đáp án', miss)
                    txt = T(x['text'])
                    for i, a in enumerate(x['ans'], 1):
                        if not re.fullmatch(r'[A-Z]|[ivx]+|[A-Z ]+', a[0]) and not any(re.search(r'\b' + re.escape(v) + r'\b', txt, re.I) for v in a): say(w, i, a, 'không có trong bài')
                    if wc(x['text']) < 230: say(w, 'bài đọc ngắn', wc(x['text']))
                else:
                    txt = ' '.join(l for _, l in x['audio'])
                    for i, a in enumerate(x['ans'], 1):
                        if not re.search('|'.join(re.escape(v) for v in a), txt, re.I) and not re.fullmatch('[A-H]', a[0]): print('  (xem lại)', w, i, a, 'không đọc nguyên văn')
                for q in x.get('pre', []):
                    if not 0 <= q[2] < len(q[1]): say(w, 'pre', q)
            if 'boo' in x and not os.path.exists(b.ROOT + f'/theme/boo/{x["boo"]}.png'): say(w, 'thiếu hình Boo', x['boo'])
            if x['t'] == 'read' and x.get('timer') and wc(x['text']) < 640: say(w, 'bài đọc bấm giờ ngắn', wc(x['text']))
            for y in x.get('blocks', []):
                if y['b'] == 'cloze':
                    g = re.findall(r'\[\[(.+?)\]\]', y['text'])
                    if sorted(g) != sorted(y['bank']): say(w, 'cloze lệch', set(g) ^ set(y['bank']))
                    if y['bank'] != sorted(y['bank'], key=str.lower): say(w, 'word bank chưa xếp ABC')
                if y['b'] == 'write':
                    m = wc(y['model'])
                    if m < y['min']: say(w, 'bài mẫu', m, 'chữ, cần', y['min'])
                    if sum(s[2] for s in y.get('steps', [])) not in (0, y['min']): print('  (xem lại)', w, 'cộng số chữ các bước', sum(s[2] for s in y['steps']), y['min'])
print('lỗi:', bad)
