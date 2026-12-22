"""SuperKids B1 – CAN / CAN'T (Day 1-8). Chạy: python3 b1_cancan.py [--audio]
Day 1-2 danh từ (con vật) · Day 3-4 động từ · Day 5-6 câu can/can't · Day 7-8 ôn thuyết trình."""
import json, os, random, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__))
from sklib import SK, write_lesson, quiz_from
from b3_morning import _kara, ICON

TOPIC = 'b1-can-cant'
TITLE = "Can / Can't"
EMO = '🐦'
cap = lambda s: s[0].upper() + s[1:]

ANIMALS = [  # id, nghĩa, can't, can
    ('bird', 'con chim', 'clap', 'fly'),
    ('elephant', 'con voi', 'fly', 'stomp'),
    ('fish', 'con cá', 'stomp', 'swim'),
    ('monkey', 'con khỉ', 'swim', 'climb'),
    ('cow', 'con bò', 'climb', 'run'),
    ('dolphin', 'cá heo', 'run', 'swim'),
    ('rabbit', 'con thỏ', 'swim', 'jump'),
    ('turtle', 'con rùa', 'jump', 'walk'),
]
VERBS = [('clap', 'vỗ tay'), ('fly', 'bay'), ('stomp', 'dậm chân'), ('swim', 'bơi'),
         ('climb', 'leo trèo'), ('run', 'chạy'), ('jump', 'nhảy'), ('walk', 'đi bộ')]
A = [a[0] for a in ANIMALS]; V = [v[0] for v in VERBS]
CAN = {a: c for a, _, _, c in ANIMALS}; CANT = {a: c for a, _, c, _ in ANIMALS}
VI = dict(VERBS); AVI = {a: vi for a, vi, *_ in ANIMALS}
art = lambda a: ('an ' if a[0] in 'aeiou' else 'a ') + a
SENT = {a: f"The {a} can't {CANT[a]}, but the {a} can {CAN[a]}." for a in A}
PRES = ([('v-hello', "Hello, everyone! Today, I will talk about can and can't.", 'poster')]
        + [(f'v-{a}', SENT[a], f'pv-{a}') for a in A]
        + [('v-bye', 'Thank you for listening!', 'poster')])
SPELL1 = ['bird', 'fish', 'cow', 'monkey', 'rabbit', 'turtle']
SPELL2 = ['clap', 'fly', 'swim', 'run', 'jump', 'walk']

DAYS = [
    ('day1-2', 'Day 1 – 2', 'Animals', 'Danh từ: con vật · It\'s a bird.'),
    ('day3-4', 'Day 3 – 4', 'What can it do?', 'Động từ: clap, fly, stomp, swim, climb, run, jump, walk'),
    ('day5-6', 'Day 5 – 6', 'Can and can\'t', 'Câu: The bird can fly. The bird can\'t clap.'),
    ('day7-8', 'Day 7 – 8', 'My can / can\'t talk', 'Ôn cả bài thuyết trình Can / Can\'t'),
]

AUD = {}
def au(i, t, r='-25%'):
    AUD.setdefault(i, {'id': i, 'text': t, 'rate': r}); return i


def base_audio():
    for a in A:
        au(f'w-{a}', cap(a) + '.', '-15%'); au(f's-{a}', f"It's {art(a)}.")
        au(f'isit-{a}', f'Is it {art(a)}?', '-20%')
        au(f'can-{a}', f'The {a} can {CAN[a]}.'); au(f'cant-{a}', f"The {a} can't {CANT[a]}.")
        au(f'q-{a}', f'What can the {a} do?'); au(f'ans-{a}', f'It can {CAN[a]}.')
    for v in V:
        au(f'w-{v}', cap(v) + '.', '-15%'); au(f'ic-{v}', f'I can {v}.')
    for w in SPELL1 + SPELL2:
        au(f'sp-{w}', f"{cap(w)}. " + ', '.join(w.upper()) + f". {cap(w)}.", '-30%')
    for i, t, _ in PRES: au(i, t, '-30%')


def crumb(k): return [['SuperKids', '../../../'], [TITLE, '../../'], [DAYS[k][1], '../']]


def yn(rnd, imgs, n, mk):
    out = []
    for k, x in enumerate(rnd.sample(imgs, n)):
        out.append(mk(x, k % 2 == 0))
    return out


def day12():
    rnd = random.Random(12); items = [{'id': a} for a in A]
    L = [('Flashcards', {'type': 'flash', 'cards': [
            {'img': a, 'word': a, 'vi': AVI[a], 'audio': f'w-{a}', 'sent': f's-{a}', 'sentText': f"It's {art(a)}."} for a in A]}),
         ('Matching', {'type': 'match', 'per': 4, 'pairs': [{'audio': f'w-{a}', 'text': a, 'img': a} for a in A]}),
         ('Listen and touch', {'type': 'quiz', 'questions': quiz_from(items, rnd, 3, 'w', 's')})]
    def mk(a, yes):
        ask = a if yes else rnd.choice([x for x in A if x != a])
        return {'img': a, 'audio': f'isit-{ask}', 'yes': yes, 'after': f's-{a}'}
    L.append(('Yes or no?', {'type': 'yesno', 'questions': yn(rnd, A, 8, mk)}))
    L.append(('Listen and find', {'type': 'quiz', 'questions': quiz_from(items, rnd, 4, 's'),
              'ins_vi': 'Nghe câu "It\'s a …" và chạm vào con vật đúng (4 hình).'}))
    L.append(('Spelling', {'type': 'spell', 'words': [{'img': w, 'word': w, 'spell': f'sp-{w}'} for w in SPELL1]}))
    return L


def day34():
    rnd = random.Random(34); items = [{'id': v} for v in V]
    L = [('Flashcards', {'type': 'flash', 'cards': [
            {'img': f'v-{v}', 'word': v, 'vi': VI[v], 'audio': f'w-{v}', 'sent': f'ic-{v}', 'sentText': f'I can {v}.'} for v in V]}),
         ('Matching', {'type': 'match', 'per': 4, 'pairs': [{'audio': f'w-{v}', 'text': v, 'img': f'v-{v}'} for v in V]})]
    qs = quiz_from(items, rnd, 3, 'w', 'ic')
    for q in qs:
        for o in q['options']: o['img'] = 'v-' + o['img']
    L.append(('Listen and touch', {'type': 'quiz', 'questions': qs}))
    def mk(a, yes):
        v = CAN[a] if yes else CANT[a]
        return {'img': f'a-{a}', 'audio': au(f'canq-{a}-{v}', f'Can the {a} {v}?', '-20%'), 'yes': yes, 'after': f'can-{a}'}
    L.append(('Can it?', {'type': 'yesno', 'questions': yn(rnd, A, 8, mk),
              'ins_en': 'Listen. Yes or no?', 'ins_vi': 'Nhìn con vật, nghe câu hỏi "Can the … ?". Được thì chạm ✔, không được chạm ✘.'}))
    qa = []
    for a in rnd.sample(A, 8):
        o = [CAN[a]] + rnd.sample([x for x in V if x not in (CAN[a],)], 2); rnd.shuffle(o)
        qa.append({'audio': f'q-{a}', 'img': a, 'options': [{'img': f'v-{x}'} for x in o], 'answer': o.index(CAN[a]), 'after': f'ans-{a}'})
    L.append(('What can it do?', {'type': 'quiz', 'questions': qa,
              'ins_vi': 'Nhìn con vật, nghe câu hỏi "What can the … do?", chạm vào hành động đúng.'}))
    L.append(('Animals and actions', {'type': 'match', 'per': 4,
              'ins_en': 'Listen and match.', 'ins_vi': 'Nghe và nối con vật với việc con vật làm được.',
              'pairs': [{'audio': f'w-{a}', 'text': '', 'limg': a, 'img': f'a-{a}', 'raudio': f'can-{a}'} for a in A]}))
    return L


def day56():
    rnd = random.Random(56)
    L = [('Flashcards', {'type': 'flash', 'cards': [
            {'img': f'pv-{a}', 'word': a, 'audio': f'v-{a}', 'sentText': SENT[a]} for a in A]})]
    qs = []
    for a in rnd.sample(A, 8):
        o = [a] + rnd.sample([x for x in A if x != a], 2); rnd.shuffle(o)
        qs.append({'audio': f'can-{a}', 'options': [{'img': f'a-{x}'} for x in o], 'answer': o.index(a)})
    L.append(('Listen and touch', {'type': 'quiz', 'questions': qs}))
    qa = []
    for a in rnd.sample(A, 8):
        o = [a] + rnd.sample([x for x in A if CAN[x] != CAN[a]], 2); rnd.shuffle(o)
        qa.append({'audio': f'q-{a}', 'text': f'What can the {a} do?', 'img': a,
                   'options': [{'text': f'It can {CAN[x]}.', 'audio': f'ans-{x}'} for x in o], 'answer': o.index(a), 'after': f'can-{a}'})
    L.append(('Question and answer', {'type': 'quiz', 'questions': qa,
              'ins_vi': 'Nhìn tranh, nghe câu hỏi. Chạm 🔊 nhỏ để nghe từng câu trả lời, rồi chạm câu đúng.'}))
    def mk(a, yes):
        v = CAN[a] if yes else CANT[a]
        return {'img': f'a-{a}', 'audio': au(f'st-{a}-{v}', f'The {a} can {v}.'), 'yes': yes, 'after': f'v-{a}'}
    L.append(('Tick or cross', {'type': 'yesno', 'questions': yn(rnd, A, 8, mk),
              'ins_vi': 'Nhìn tranh, nghe câu. Đúng chạm ✔, sai chạm ✘.'}))
    L.append(('Match the sentences', {'type': 'match', 'per': 4, 'pairs': [
              {'audio': f'can-{a}', 'text': f'The {a} can {CAN[a]}.', 'img': f'a-{a}'} for a in A]}))
    L.append(("Can't!", {'type': 'match', 'per': 4,
              'ins_en': "Listen and match.", 'ins_vi': 'Nghe câu "The … can\'t …" và nối con vật với việc con vật KHÔNG làm được.',
              'pairs': [{'audio': f'cant-{a}', 'text': '', 'limg': a, 'img': f'x-{a}', 'raudio': f'cant-{a}'} for a in A]}))
    return L


def day78():
    rnd = random.Random(78)
    L = [('Presentation flashcards', {'type': 'flash', 'cards': [{'img': im, 'word': '', 'audio': i, 'sentText': t} for i, t, im in PRES]}),
         ('Find the pairs', {'type': 'pairs', 'cards': [{'img': f'a-{a}', 'audio': f'can-{a}'} for a in rnd.sample(A, 6)]}),
         ('Spelling', {'type': 'spell', 'words': [{'img': f'v-{w}', 'word': w, 'spell': f'sp-{w}'} for w in SPELL2]}),
         ('Presentation in order', {'type': 'order', 'orderHint': 'Chạm tranh theo thứ tự bài thuyết trình: bird → elephant → fish → monkey → cow → dolphin → rabbit → turtle.',
          'cards': [{'img': f'a-{a}', 'audio': f'v-{a}'} for a in A]})]
    L.append(('Say it! (đọc theo bài thuyết trình)', {'type': 'speak', 'lines': [{'audio': i, 'img': im, 'words': None, 'text': t} for i, t, im in PRES]}))
    qs = []
    for a in rnd.sample(A, 8):
        gid = au(f'gap-{a}', f"The {a} can't {CANT[a]}, but the {a} can...")
        o = [CAN[a]] + rnd.sample([x for x in V if x not in (CAN[a], CANT[a])], 2); rnd.shuffle(o)
        qs.append({'audio': gid, 'img': a, 'options': [{'img': f'v-{x}'} for x in o], 'answer': o.index(CAN[a]), 'after': f'v-{a}'})
    L.append(('Finish the sentence', {'type': 'quiz', 'questions': qs,
              'ins_vi': 'Nghe câu thuyết trình còn thiếu, chạm vào hành động con vật làm được.'}))
    return L


DAY_PAGE = open(os.path.join(os.path.dirname(__file__), 'b2_weather.py')).read().split('DAY_PAGE = """')[1].split('"""')[0]
TOPIC_PAGE = """<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · SuperKids B · Peekaboo</title><link rel="icon" href="../assets/logo-icon.png">
<link rel="stylesheet" href="../assets/sk.css"><link rel="stylesheet" href="../assets/hub.css"></head><body>
<div class="top"><img class="lg" src="../assets/logo.png" alt="Peekaboo"><div class="t"><div class="cr"><a href="../">SuperKids</a> › SuperKids B</div><h1>{emo} {title} <small style="font-size:.55em;color:#a05a7a">Day 1 – 8</small></h1></div></div>
<div class="main">{res}<h2 class="sec">Bài tập theo buổi</h2><div class="days">{days}</div></div>
<script src="../../lookup/lookup.js" defer></script></body></html>
"""


def write_all():
    built = [day12(), day34(), day56(), day78()]
    for k, L in enumerate(built):
        dslug, dname, sub, lead = DAYS[k]; out = []
        for n, (t, cfg) in enumerate(L):
            if cfg['type'] == 'speak':
                for ln in cfg['lines']:
                    ln['words'] = _kara(ln.pop('text'), json.load(open(os.path.join(SK, TOPIC, 'audio', ln['audio'] + '.json')))['words'])
            nxt = f'../bai-{n+1}/' if n + 1 < len(L) else '../'
            write_lesson(TOPIC, dslug, n, f'Exercise {n} – {t}', cfg, crumb(k), nxt, EMO)
            out.append((n, t, cfg['type']))
        cards = ''.join(f'<a class="ls" href="bai-{n}/"><span class="ic">{ICON[ty]}</span><b>Exercise <em>{n}</em></b><span>{t}</span></a>' for n, t, ty in out)
        open(os.path.join(SK, TOPIC, dslug, 'index.html'), 'w').write(DAY_PAGE.format(dname=dname, title=TITLE, sub=sub, lead=lead, cards=cards))
    days = ''.join(f'<a class="dy" href="{s}/"><h3>{n}</h3><p><b>{sub}</b><br>{lead}</p></a>' for s, n, sub, lead in DAYS)
    res = '<div class="res">' + ''.join(f'<a href="{h}">{t}</a>' for t, h in [['🎬 Video mẫu thuyết trình', 'video/'], ['🖼 Poster', 'poster.jpg'], ['🃏 Flashcards in A4', 'flashcards.pdf']]) + '</div>'
    open(os.path.join(SK, TOPIC, 'index.html'), 'w').write(TOPIC_PAGE.format(title=TITLE, emo=EMO, days=days, res=res))


if __name__ == '__main__':
    os.makedirs(os.path.join(SK, TOPIC, 'audio'), exist_ok=True)
    base_audio(); day12(); day34(); day56(); day78()   # gom mọi câu cần đọc
    if '--audio' in sys.argv:
        p = '/tmp/b1_items.json'; json.dump(list(AUD.values()), open(p, 'w'))
        subprocess.run([sys.executable, os.path.join(os.path.dirname(__file__), 'tts.py'), os.path.join(SK, TOPIC, 'audio'), p], check=True)
    if '--audio-only' in sys.argv: sys.exit()
    write_all(); print('ok', len(AUD))
