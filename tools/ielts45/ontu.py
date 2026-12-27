"""Ôn từ giãn cách: mỗi từ mới được gặp lại sau 1 tuần (2 buổi) và sau 1 tháng (8 buổi).
add(days) thêm một phần 'Word review' vào cuối bài về nhà của mỗi buổi (từ Day 3): thẻ ôn + 10–20 câu kiểm tra, lấy tiếng từ trang flashcard gốc."""
import os, random, re, sys
CAP = 16   # tối đa số từ mỗi lần ôn; dư thì sang buổi sau
LATE, CAP2 = 61, 20   # từ của Unit 11 và 12 (Day 61 trở đi): lần ôn thứ hai phải nằm trong khóa; Day 66–72 ưu tiên các từ này, tối đa 20 từ
def second(n):
    """buổi ôn lần hai: sau 1 tháng; từ Day 61 thì sau khoảng 2 tuần để kịp trước Day 72"""
    return n + 8 if n < LATE else {67: 70, 68: 72, 69: 72}.get(n, n + 5)
WORD = lambda w: re.sub(r'\s*\([^)]*\)', '', w)

def quiz(ws, seen, day):
    """từ tuần trước: chọn từ theo nghĩa; từ tháng trước: gõ từ còn thiếu trong câu ví dụ"""
    R = random.Random(day)
    def pick(w):
        v = w['v']; same = [x['v'] for x in seen if x['v'][1] == v[1] and x['v'][0] != v[0] and x['v'][5] != v[5]] or [x['v'] for x in seen if x['v'][0] != v[0]]
        near = [x['v'] for x in ws if x['v'][1] == v[1] and x['v'][0] != v[0] and x['v'] in same]; R.shuffle(near); R.shuffle(same); o = []
        for x in near + same:
            if x[0] not in o and x[2] != v[2]: o.append(x[0])
            if len(o) == 2: break
        return (f'Which word or phrase means “{v[2]}”?', '|'.join([v[0]] + o), f'<b>{v[0]}</b>: {v[3]}.')
    def typ(w):
        v = w['v']; t = WORD(v[0]); m = re.search(r'\b' + re.escape(t) + r'\b', v[4], re.I)
        if not m: return None
        return (f'{v[4][:m.start()]}[[{m[0]}]]{v[4][m.end():]} ({" ".join(p[0].lower() + "…" for p in t.split())})', f'<b>{v[0]}</b>: {v[3]}.')
    Q = [(typ(w) if w['age'] != 'w' else None) or pick(w) for w in ws]
    for w, q in zip(ws, list(Q)):   # ít từ thì hỏi mỗi từ hai cách
        if len(Q) >= 10: break
        x = typ(w) if len(q) == 3 else pick(w)
        if x: Q.append(x)
    return Q

def add(days):
    new, due, seen, met = {}, [], [], set()
    for d in days:
        n = d['day']; new[n] = []
        for i, x in enumerate(d['cls'], 1):
            if x['t'] != 'flash': continue
            for k, v in enumerate(x['vocab'], 1):
                if v[0] in met: continue
                met.add(v[0]); w = {'v': v, 'src': f'../../ielts-45-day{n}/bai-{i}/audio/', 'k': k, 'n0': n}; new[n].append(w); due += [(n + 2, 'w', w), (second(n), 'm' if n < LATE else 'u', w)]
        late = n >= LATE + 5   # Day 66–72: từ của Day 61 trở đi đứng trước
        now = sorted((x for x in due if x[0] <= n), key=lambda x: (late and x[2]['n0'] < LATE, x[0], x[1] == 'w')); ws, names = [], set()
        for x in now:
            if len(ws) < (CAP2 if late else CAP) and x[2]['v'][0] not in names: ws.append(dict(x[2], age=x[1])); names.add(x[2]['v'][0]); due.remove(x)
        if len(ws) < 5: due += [(n + 1, w['age'], {k: w[k] for k in ('v', 'src', 'k', 'n0')}) for w in ws]; ws = []
        if ws:
            ws.sort(key=lambda w: w['age'] != 'w'); a = sum(w['age'] == 'w' for w in ws); c = sum(w['age'] == 'u' for w in ws); b = len(ws) - a - c
            d['on'] = {'t': 'review', 'group': 'Vocabulary', 'title': 'Word review', 'boo': 'cheer', 'words': ws, 'vocab': [w['v'] for w in ws], 'quiz': quiz(ws, seen, n),
                       'sub': ' · '.join(s for s in (f'{a} words from last week' if a else '', f'{b} words from last month' if b else '', f'{c} words from Units 11 and 12 again' if c else '') if s),
                       'say': 'You met these words before. Say each one before you turn the card over!'}
            d['hw'] = d['hw'] + [d['on']]
        seen += new[n]
    return due

def cards(ws):
    sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'flash')); import apply as A
    if not hasattr(A, 'NAMES'): A.NAMES = A.names()
    P = lambda w, c: f'{w["src"]}{c}{w["k"]:02d}.mp3'
    return [{'w': w['v'][0], 'p': w['v'][1], 'd': w['v'][2], 'vi': w['v'][3], 'e': w['v'][4], 'pic': A.pic(A.look(w['v'][0], w['v'][3])), 'a': P(w, 'w'), 'ad': P(w, 'd')} for w in ws]
