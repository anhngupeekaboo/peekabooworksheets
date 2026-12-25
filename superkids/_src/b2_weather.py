"""SuperKids B2 – WEATHER (Day 9-16). Chạy: python3 b2_weather.py [--audio]
Day 9-10 (thời tiết, cảm giác), Day 11-12 (hoạt động), Day 13-14 (ghép câu), Day 15-16 (ôn thuyết trình)."""
import json, os, random, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__))
from sklib import SK, write_lesson, hear_talk
from b3_morning import ICON

TOPIC = 'b2-weather'
TITLE = 'The Weather'
EMO = '⛅'

# thời tiết, cảm giác, hoạt động (id ảnh, cụm), câu thuyết trình
WEATHER = [
    ('sunny', 'hot', 'eat-ice-cream', 'eat ice cream', 'nắng', 'nóng', 'ăn kem',
     "When it's sunny, it's hot. I can eat ice cream."),
    ('rainy', 'wet', 'jump-in-puddles', 'jump in puddles', 'mưa', 'ướt', 'nhảy vũng nước',
     "When it's rainy, it's wet. I can wear a raincoat and jump in puddles."),
    ('cloudy', 'cool', 'ride-my-bike', 'ride my bike', 'nhiều mây', 'mát', 'đạp xe',
     "When it's cloudy, it's cool. I can ride my bike."),
    ('snowy', 'cold', 'make-a-snowman', 'make a snowman', 'có tuyết', 'lạnh', 'làm người tuyết',
     "When it's snowy, it's cold. I can make a snowman."),
    ('windy', 'cool', 'fly-a-kite', 'fly a kite', 'có gió', 'mát', 'thả diều',
     "When it's windy, it's cool. I can fly a kite."),
]
# hoạt động của Day 11-12: 5 hoạt động trong WEATHER + mặc áo mưa (có trong câu rainy của bài thuyết trình)
ACTS = [(w[2], w[3], w[6]) for w in WEATHER] + [('raincoat', 'wear a raincoat', 'mặc áo mưa')]
FEEL = {'hot': 'nóng', 'cold': 'lạnh', 'cool': 'mát', 'wet': 'ướt'}
W = [w[0] for w in WEATHER]
ACT = {w[0]: (w[2], w[3]) for w in WEATHER}
PRES = ([('v-hello', 'Hello, everyone! Today, I will talk about the weather.', 'poster')]
        + [(f'v-{w[0]}', w[7], f'pw-{w[0]}') for w in WEATHER]
        + [('v-bye', 'Thank you for listening!', 'poster')])
SPELL1 = [('hot', 'hot'), ('cold', 'cold'), ('cool', 'cool'), ('wet', 'wet'), ('kite', 'fly-a-kite'), ('bike', 'ride-my-bike')]
SPELL2 = [(w, w) for w in W]

DAYS = [
    ('day9-10', 'Day 9 – 10', "How's the weather?", "Từ: thời tiết và cảm giác. It's sunny. It's hot."),
    ('day11-12', 'Day 11 – 12', 'What can you do?', 'Động từ: I can eat ice cream / fly a kite / ride my bike…'),
    ('day13-14', 'Day 13 – 14', 'When it\'s sunny…', 'Ghép câu: When it\'s sunny, it\'s hot. I can eat ice cream.'),
    ('day15-16', 'Day 15 – 16', 'My weather talk', 'Ôn cả bài thuyết trình The Weather'),
]
cap = lambda s: s[0].upper() + s[1:]


def audio_items():
    it = []
    add = lambda i, t, r='-25%': it.append({'id': i, 'text': t, 'rate': r})
    for w, f, ai, a, *_ , s in WEATHER:
        add(f'w-{w}', cap(w) + '.', '-15%')
        add(f'its-{w}', f"It's {w}.")
        add(f'isit-{w}', f"Is it {w}?", '-20%')
        add(f'w-{ai}', cap(a) + '.', '-15%')
        add(f'ic-{ai}', f'I can {a}.')
        add(f'wh-{w}', f"When it's {w}, it's {f}.")
        add(f'q-{w}', f"What can you do when it's {w}?")
        add(f'canyou-{ai}', f'Can you {a.replace("my ", "a ")}?', '-20%')
    for f in FEEL:
        add(f'w-{f}', cap(f) + '.', '-15%')
        add(f'its-{f}', f"It's {f}.")
        add(f'isit-{f}', f"Is it {f}?", '-20%')
    add('w-raincoat', 'Wear a raincoat.', '-15%')
    add('ic-raincoat', 'I can wear a raincoat.')
    add('q-weather', "How's the weather?")
    add('q-do', 'What can you do?')
    for w, _ in SPELL1 + SPELL2:
        add(f'sp-{w}', f"{cap(w)}. " + ', '.join(w.upper()) + f". {cap(w)}.", '-30%')
    for i, t, _ in PRES:
        add(i, t, '-30%')
    return it


def _write(dslug, L, crumb):
    out = []
    for n, (t, cfg) in enumerate(L):
        nxt = f'../bai-{n+1}/' if n + 1 < len(L) else '../'
        write_lesson(TOPIC, dslug, n, f'Exercise {n + 1} – {t}', cfg, crumb, nxt, EMO)
        out.append((n, t, cfg['type']))
    return out


def yn_list(rnd, pool, img_of, ask_audio, after, n, start_yes=True):
    out = []
    for k, x in enumerate(rnd.sample(pool, n) if n <= len(pool) else [rnd.choice(pool) for _ in range(n)]):
        yes = (k % 2 == 0) == start_yes
        ask = x if yes else rnd.choice([y for y in pool if y != x])
        out.append({'img': img_of(x), 'audio': ask_audio(ask), 'yes': yes, 'after': after(x)})
    return out


# câu trả lời bằng chữ: mỗi câu một dòng, loa nằm bên phải, không đè lên chữ (điện thoại)
TEXT_CSS = ('#stage .grid,.grid{grid-template-columns:1fr!important}.tile{min-height:64px!important;padding:8px 66px 8px 16px!important}'
            '.tile .tsp{top:50%!important;right:10px!important;bottom:auto!important;transform:translateY(-50%)}')


def others(rnd, pool, x, k):
    """k tranh nhiễu cho x; áo mưa và nhảy vũng nước đều mặc áo mưa nên không đứng chung một câu."""
    clash = {'raincoat': 'jump-in-puddles', 'jump-in-puddles': 'raincoat'}
    return rnd.sample([y for y in pool if y != x and y != clash.get(x)], k)


def pick(rnd, pool, x, audio):
    """Câu nghe rồi chọn 1 trong 3 tranh."""
    o = [x] + others(rnd, pool, x, 2)
    if {'raincoat', 'jump-in-puddles'} <= set(o): o = [x] + rnd.sample([y for y in pool if y not in (x, 'raincoat')], 2)
    rnd.shuffle(o)
    return {'audio': audio, 'options': [{'img': y} for y in o], 'answer': o.index(x), 'after': audio}


def day910():
    rnd = random.Random(910)
    dslug, dname = DAYS[0][0], DAYS[0][1]
    crumb = [['SuperKids', '../../../'], [TITLE, '../../'], [dname, '../']]
    feels = list(FEEL)
    words = [(w[0], w[4]) for w in WEATHER] + list(FEEL.items())
    L = []
    L.append(('Flashcards', {'type': 'flash', 'cards': [
        {'img': w, 'word': w, 'vi': vi, 'audio': f'w-{w}', 'sent': f'its-{w}', 'sentText': f"It's {w}."} for w, vi in words]}))
    L.append(('Matching', {'type': 'match', 'per': 4, 'pairs': [
        {'audio': f'w-{w}', 'text': w, 'img': w} for w, _ in words if w != 'cool']}))  # tranh cool giống tranh windy
    # thời tiết chỉ so với thời tiết, cảm giác chỉ so với cảm giác (sunny và hot dễ lẫn nhau)
    L.append(('Listen and touch', {'type': 'quiz', 'questions':
        [pick(rnd, W, w, f'its-{w}') for w in rnd.sample(W, 5)] + [pick(rnd, feels, f, f'its-{f}') for f in rnd.sample(feels, 4)]}))
    # tranh rainy, snowy cũng có mây nên không hỏi "Is it cloudy?"
    yn = [{'img': x, 'audio': f'isit-{ask}', 'yes': x == ask, 'after': f'its-{x}'} for x, ask in [
        ('sunny', 'sunny'), ('snowy', 'rainy'), ('windy', 'windy'), ('cloudy', 'snowy'), ('rainy', 'rainy'),
        ('hot', 'cold'), ('wet', 'wet'), ('cold', 'hot'), ('cool', 'cool')]]
    L.append(('Yes or no?', {'type': 'yesno', 'questions': yn}))
    qa = []
    for w in rnd.sample(W, 5):
        o = [w] + rnd.sample([x for x in W if x != w], 2); rnd.shuffle(o)
        qa.append({'audio': 'q-weather', 'text': "How's the weather?", 'img': w,
                   'options': [{'text': f"It's {x}.", 'audio': f'its-{x}'} for x in o], 'answer': o.index(w), 'after': f'its-{w}'})
    L.append(("How's the weather?", {'type': 'quiz', 'css': TEXT_CSS, 'questions': qa,
        'ins_vi': 'Nhìn tranh, nghe câu hỏi. Chạm 🔊 nhỏ để nghe từng câu trả lời, rồi chạm câu đúng.'}))
    L.append(('Spelling', {'type': 'spell', 'words': [{'img': im, 'word': w, 'spell': f'sp-{w}'} for w, im in SPELL2]}))
    return _write(dslug, L, crumb)


def day1112():
    rnd = random.Random(1112)
    dslug, dname = DAYS[1][0], DAYS[1][1]
    crumb = [['SuperKids', '../../../'], [TITLE, '../../'], [dname, '../']]
    ids = [a[0] for a in ACTS]; name = {a[0]: a[1] for a in ACTS}
    L = []
    L.append(('Flashcards', {'type': 'flash', 'cards': [
        {'img': i, 'word': a, 'vi': vi, 'audio': f'w-{i}', 'sent': f'ic-{i}', 'sentText': f'I can {a}.'} for i, a, vi in ACTS]}))
    L.append(('Matching', {'type': 'match', 'per': 3, 'pairs': [
        {'audio': f'w-{i}', 'text': a, 'img': i} for i, a, _ in ACTS]}))
    L.append(('Listen and touch', {'type': 'quiz', 'questions': [pick(rnd, ids, i, f'ic-{i}') for i in rnd.sample(ids, 6)]}))
    yn = [{'img': x, 'audio': f'ic-{ask}', 'yes': x == ask, 'after': f'ic-{x}'} for x, ask in [
        ('fly-a-kite', 'fly-a-kite'), ('eat-ice-cream', 'ride-my-bike'), ('raincoat', 'raincoat'),
        ('ride-my-bike', 'make-a-snowman'), ('jump-in-puddles', 'jump-in-puddles'), ('make-a-snowman', 'eat-ice-cream')]]
    L.append(('Tick or cross', {'type': 'yesno', 'questions': yn,
        'ins_vi': 'Nhìn tranh, nghe câu. Đúng với tranh chạm ✔, sai chạm ✘.'}))
    qa = []
    for i in rnd.sample(ids, 6):
        o = [i] + others(rnd, ids, i, 2); rnd.shuffle(o)
        qa.append({'audio': 'q-do', 'text': 'What can you do?', 'img': i,
                   'options': [{'text': f'I can {name[x]}.', 'audio': f'ic-{x}'} for x in o], 'answer': o.index(i), 'after': f'ic-{i}'})
    L.append(('What can you do?', {'type': 'quiz', 'css': TEXT_CSS, 'questions': qa,
        'ins_vi': 'Nhìn tranh, nghe câu hỏi. Chạm 🔊 nhỏ để nghe từng câu trả lời, rồi chạm câu đúng.'}))
    L.append(('Find the pairs', {'type': 'pairs', 'cards': [{'img': i, 'audio': f'w-{i}'} for i in ids]}))
    return _write(dslug, L, crumb)


def day1314():
    rnd = random.Random(1314)
    dslug, dname = DAYS[2][0], DAYS[2][1]
    crumb = [['SuperKids', '../../../'], [TITLE, '../../'], [dname, '../']]
    L = []
    L.append(('Flashcards', {'type': 'flash', 'cards': [
        {'img': f'pw-{w}', 'word': w, 'vi': f'{vw} → {vf} → {va}', 'audio': f'w-{w}', 'sent': f'v-{w}', 'sentText': s}
        for w, f, ai, a, vw, vf, va, s in WEATHER]}))
    L.append(('Weather and fun', {'type': 'match', 'per': 5,
        'ins_en': 'Listen and match.', 'ins_vi': 'Nghe thời tiết, nối với việc bé có thể làm (sunny → eat ice cream).',
        'pairs': [{'audio': f'w-{w}', 'text': w, 'limg': w, 'img': ai, 'raudio': f'ic-{ai}'} for w, f, ai, *_ in WEATHER]}))
    # nghe câu, chọn 1 trong 3 tranh: 5 câu thời tiết + 5 câu hoạt động
    qs = []
    for w in rnd.sample(W, 5):
        o = [w] + rnd.sample([x for x in W if x != w], 2); rnd.shuffle(o)
        qs.append({'audio': f'wh-{w}', 'options': [{'img': x} for x in o], 'answer': o.index(w)})
    acts = [ACT[w][0] for w in W]
    for a in rnd.sample(acts, 5):
        o = [a] + rnd.sample([x for x in acts if x != a], 2); rnd.shuffle(o)
        qs.append({'audio': f'ic-{a}', 'options': [{'img': x} for x in o], 'answer': o.index(a)})
    rnd.shuffle(qs)
    L.append(('Listen and touch', {'type': 'quiz', 'questions': qs}))
    # tick/cross: tranh ghép thời tiết + hoạt động, nghe câu thuyết trình
    yn = yn_list(rnd, W, lambda w: f'pw-{w}', lambda w: f'v-{w}', lambda w: f'v-{w}', 5)
    yn += yn_list(rnd, W, lambda w: w, lambda w: f'isit-{w}', lambda w: f'its-{w}', 5, False)
    L.append(('Tick or cross', {'type': 'yesno', 'questions': yn}))
    qa = []
    for w in rnd.sample(W, 5):
        o = [w] + rnd.sample([x for x in W if x != w], 2); rnd.shuffle(o)
        qa.append({'audio': f'q-{w}', 'text': f"What can you do when it's {w}?", 'img': w,
                   'options': [{'text': f'I can {ACT[x][1]}.', 'audio': f'ic-{ACT[x][0]}'} for x in o],
                   'answer': o.index(w), 'after': f'ic-{ACT[w][0]}'})
    L.append(('What can you do?', {'type': 'quiz', 'questions': qa,
        'ins_vi': 'Nhìn tranh thời tiết, nghe câu hỏi. Chạm 🔊 nhỏ để nghe từng câu trả lời, rồi chạm câu đúng.'}))
    L.append(('Spelling', {'type': 'spell', 'words': [{'img': im, 'word': w, 'spell': f'sp-{w}'} for w, im in SPELL1]}))
    return _write(dslug, L, crumb)


def day1516():
    rnd = random.Random(1516)
    dslug, dname = DAYS[3][0], DAYS[3][1]
    crumb = [['SuperKids', '../../../'], [TITLE, '../../'], [dname, '../']]
    L = []
    L.append(('Presentation flashcards', {'type': 'flash', 'cards': [
        {'img': im, 'word': '', 'audio': i, 'sentText': t} for i, t, im in PRES]}))
    L.append(('Match the sentences', {'type': 'match', 'per': 5, 'pairs': [
        {'audio': f'ic-{ai}', 'text': f'I can {a}.', 'img': ai} for w, f, ai, a, *_ in WEATHER]}))
    # tổng hợp Day 9-16: từ thời tiết, cảm giác, hoạt động
    feels = list(FEEL)
    acts = [ACT[w][0] for w in W]
    mix = [(w, f'its-{w}', W) for w in W] + [(f, f'its-{f}', feels) for f in feels] + [(a, f'ic-{a}', acts) for a in acts]
    qs = []
    for x, au, pool in rnd.sample(mix, 10):
        o = [x] + rnd.sample([y for y in pool if y != x], 2); rnd.shuffle(o)
        qs.append({'audio': au, 'options': [{'img': y} for y in o], 'answer': o.index(x)})
    L.append(('Listen and touch', {'type': 'quiz', 'questions': qs}))
    yn = yn_list(rnd, W, lambda w: w, lambda w: f'isit-{w}', lambda w: f'its-{w}', 5)
    yn += yn_list(rnd, acts, lambda a: a, lambda a: f'canyou-{a}', lambda a: f'ic-{a}', 5, False)
    rnd.shuffle(yn)
    L.append(('Yes or no?', {'type': 'yesno', 'questions': yn}))

    L.append(hear_talk(PRES, 'day15-16'))
    L.append(('Spelling', {'type': 'spell', 'words': [{'img': im, 'word': w, 'spell': f'sp-{w}'} for w, im in SPELL2]}))
    return _write(dslug, L, crumb)


DAY_PAGE = """<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{dname} · {title} · SuperKids · Peekaboo</title><link rel="icon" href="../../assets/logo-icon.png">
<link rel="stylesheet" href="../../assets/sk.css"><link rel="stylesheet" href="../../assets/hub.css"></head><body>
<div class="top"><img class="lg" src="../../assets/logo.png" alt="Peekaboo"><div class="t"><div class="cr"><a href="../../">SuperKids</a> › <a href="../">{title}</a></div><h1>{dname} · {sub}</h1></div></div>
<div class="main"><p class="lead">{lead}</p><div class="lessons">{cards}</div></div>
<script src="../../../lookup/lookup.js" defer></script></body></html>
"""

TOPIC_PAGE = """<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · SuperKids B · Peekaboo</title><link rel="icon" href="../assets/logo-icon.png">
<link rel="stylesheet" href="../assets/sk.css"><link rel="stylesheet" href="../assets/hub.css"></head><body>
<div class="top"><img class="lg" src="../assets/logo.png" alt="Peekaboo"><div class="t"><div class="cr"><a href="../">SuperKids</a> › SuperKids B</div><h1>{title} <small style="font-size:.55em;color:#a05a7a">Day 9 – 16</small></h1></div></div>
<div class="main">{res}<h2 class="sec">Lessons</h2><div class="days">{days}</div></div>
<script src="../../lookup/lookup.js" defer></script></body></html>
"""


def write_day(dslug, dname, sub, lead, lessons):
    cards = ''.join(f'<a class="ls" href="bai-{n}/"><span class="ic">{ICON[ty]}</span><b>Exercise <em>{n + 1}</em></b><span>{t}</span><small class="tp">({sub})</small></a>' for n, t, ty in lessons)
    open(os.path.join(SK, TOPIC, dslug, 'index.html'), 'w').write(DAY_PAGE.format(dname=dname, title=TITLE, sub=sub, lead=lead, cards=cards))


def write_topic(resources):
    days = ''.join(f'<a class="dy" href="{s}/"><h3>{n}</h3><p><b>{sub}</b><br>{lead}</p></a>' for s, n, sub, lead in DAYS)
    res = '<div class="res">' + ''.join(f'<a href="{h}">{t}</a>' for t, h in resources) + '</div>'
    open(os.path.join(SK, TOPIC, 'index.html'), 'w').write(TOPIC_PAGE.format(title=TITLE, emo=EMO, days=days, res=res))


if __name__ == '__main__':
    os.makedirs(os.path.join(SK, TOPIC, 'audio'), exist_ok=True)
    if '--audio' in sys.argv:
        p = '/tmp/b2_items.json'; json.dump(audio_items(), open(p, 'w'))
        subprocess.run([sys.executable, os.path.join(os.path.dirname(__file__), 'tts.py'), os.path.join(SK, TOPIC, 'audio'), p], check=True)
    if '--audio-only' in sys.argv: sys.exit()
    for d, make in zip(DAYS, (day910, day1112, day1314, day1516)): write_day(*d, make())
    write_topic([['Model video', 'video/'], ['Poster', 'poster.jpg'], ['Printable flashcards (A4)', 'flashcards.pdf']])
    print('ok')
