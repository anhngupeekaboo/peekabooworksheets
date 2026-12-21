"""SuperKids B3 – IN THE MORNING (Day 17-24). Chạy: python3 b3_morning.py [--audio]
--audio: tạo mp3 giọng Ana cho mọi câu (cần mạng, dùng ../_src/tts.py)."""
import json, os, random, subprocess, sys
sys.path.insert(0, os.path.dirname(__file__))
from sklib import SK, write_lesson, quiz_from

TOPIC = 'b3-morning'
TITLE = 'In the Morning'
EMO = '🌞'

NOUNS = [  # id, word, câu, nghĩa, từ đánh vần
    ('alarm-clock', 'alarm clock', "It's an alarm clock.", 'đồng hồ báo thức', 'clock'),
    ('bed', 'bed', "It's a bed.", 'cái giường', 'bed'),
    ('face', 'face', "It's my face.", 'khuôn mặt', 'face'),
    ('comb', 'comb', "It's a comb.", 'cái lược', 'comb'),
    ('toothbrush', 'toothbrush', "It's a toothbrush.", 'bàn chải đánh răng', None),
    ('breakfast', 'breakfast', "It's my breakfast.", 'bữa sáng', None),
    ('clothes', 'clothes', "They're my clothes.", 'quần áo', 'clothes'),
    ('school-bag', 'school bag', "It's my school bag.", 'cặp sách', 'bag'),
]
VERBS = [  # id ảnh, cụm động từ, nghĩa
    ('wake-up', 'wake up', 'thức dậy'),
    ('get-out-of-bed', 'get out of bed', 'ra khỏi giường'),
    ('wash-my-face', 'wash my face', 'rửa mặt'),
    ('comb-my-hair', 'comb my hair', 'chải tóc'),
    ('eat-breakfast', 'eat breakfast', 'ăn sáng'),
    ('brush-my-teeth', 'brush my teeth', 'đánh răng'),
    ('get-dressed', 'get dressed', 'mặc quần áo'),
    ('go-to-school', 'go to school', 'đi học'),
]
PRES = ([('v-hello', 'Hello everyone! Today, I will talk about my morning.', 'poster.png'),
         ('v-q', 'What do you do in the morning?', 'poster.png')]
        + [(f'v-{i}', f'In the morning, I {v}.', f'{i}.png') for i, v, _ in VERBS]
        + [('v-bye', 'Thank you for listening!', 'poster.png')])
ART = {'alarm-clock': 'an alarm clock', 'face': 'a face', 'clothes': 'clothes', 'breakfast': 'breakfast', 'school-bag': 'a school bag'}

DAYS = [
    ('day17-18', 'Day 17 – 18', 'Things in the morning', 'Danh từ: đồ vật buổi sáng'),
    ('day19-20', 'Day 19 – 20', 'What do I do?', 'Động từ: hoạt động buổi sáng'),
    ('day21-22', 'Day 21 – 22', 'In the morning, I …', 'Câu: In the morning, I brush my teeth.'),
    ('day23-24', 'Day 23 – 24', 'My morning', 'Ôn cả bài thuyết trình'),
]


def audio_items():
    it = []
    add = lambda i, t, r='-25%': it.append({'id': i, 'text': t, 'rate': r})
    for i, w, s, vi, sp in NOUNS:
        add(f'w-{i}', w[0].upper() + w[1:] + '.', '-15%')
        add(f's-{i}', s)
        q = ART.get(i, 'a ' + w)
        add(f'isit-{i}', f"Is it {q}?" if i != 'clothes' else 'Are they clothes?')
        if sp:
            add(f'sp-{sp}', f"{sp.capitalize()}. " + ', '.join(sp.upper()) + f". {sp.capitalize()}.", '-30%')
    for i, v, vi in VERBS:
        add(f'w-{i}', v[0].upper() + v[1:] + '.', '-15%')
        add(f'im-{i}', f'In the morning, I {v}.')
    for i, t, _ in PRES:
        add(i, t, '-30%')
    return it


def day1718():
    rnd = random.Random(1718)
    dslug, dname = DAYS[0][0], DAYS[0][1]
    crumb = [['SuperKids', '../../../'], [TITLE, '../../'], [dname, '../']]
    items = [{'id': n[0]} for n in NOUNS]
    L = []
    L.append(('Flashcards', {'type': 'flash', 'cards': [
        {'img': i, 'word': w, 'vi': vi, 'audio': f'w-{i}', 'sent': f's-{i}', 'sentText': s} for i, w, s, vi, sp in NOUNS]}))
    L.append(('Matching', {'type': 'match', 'per': 4, 'pairs': [
        {'audio': f'w-{i}', 'text': w, 'img': i} for i, w, s, vi, sp in NOUNS]}))
    L.append(('Listen and touch', {'type': 'quiz', 'questions': quiz_from(items, rnd, 3, 'w', 's')}))
    yn = []
    ids = [n[0] for n in NOUNS]
    for k, i in enumerate(rnd.sample(ids, len(ids))):
        yes = k % 2 == 0
        ask = i if yes else rnd.choice([x for x in ids if x != i])
        yn.append({'img': i, 'audio': f'isit-{ask}', 'yes': yes, 'after': f's-{i}'})
    L.append(('Yes or no?', {'type': 'yesno', 'questions': yn}))
    L.append(('Find the pairs', {'type': 'pairs', 'cards': [{'img': i, 'audio': f'w-{i}'} for i in rnd.sample(ids, 6)]}))
    L.append(('Spelling', {'type': 'spell', 'words': [
        {'img': i, 'word': sp, 'spell': f'sp-{sp}'} for i, w, s, vi, sp in NOUNS if sp]}))
    out = []
    for n, (t, cfg) in enumerate(L):
        nxt = f'../bai-{n+1}/' if n + 1 < len(L) else '../'
        write_lesson(TOPIC, dslug, n, f'Bài {n} – {t}', cfg, crumb, nxt, EMO)
        out.append((n, t, cfg['type']))
    return out


ICON = {'flash': '🃏', 'match': '🔗', 'quiz': '👆', 'yesno': '✅', 'pairs': '🎴', 'spell': '🔤', 'order': '🔢', 'speak': '🎤'}

DAY_PAGE = """<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{dname} · {title} · SuperKids · Peekaboo</title><link rel="icon" href="../../assets/logo-icon.png">
<link rel="stylesheet" href="../../assets/sk.css"><link rel="stylesheet" href="../../assets/hub.css"></head><body>
<div class="top"><img class="lg" src="../../assets/logo.png" alt="Peekaboo"><div class="t"><div class="cr"><a href="../../">SuperKids</a> › <a href="../">{title}</a></div><h1>{dname} · {sub}</h1></div></div>
<div class="main"><p class="lead">{lead}</p><div class="lessons">{cards}</div></div>
<script src="../../../lookup/lookup.js" defer></script></body></html>
"""


def write_day(dslug, dname, sub, lead, lessons):
    cards = ''.join(f'<a class="ls" href="bai-{n}/"><span class="ic">{ICON[ty]}</span><b>Bài {n}</b><span>{t}</span></a>' for n, t, ty in lessons)
    open(os.path.join(SK, TOPIC, dslug, 'index.html'), 'w').write(DAY_PAGE.format(dname=dname, title=TITLE, sub=sub, lead=lead, cards=cards))


if __name__ == '__main__':
    os.makedirs(os.path.join(SK, TOPIC, 'audio'), exist_ok=True)
    if '--audio' in sys.argv:
        p = '/tmp/b3_items.json'; json.dump(audio_items(), open(p, 'w'))
        subprocess.run([sys.executable, os.path.join(os.path.dirname(__file__), 'tts.py'), os.path.join(SK, TOPIC, 'audio'), p], check=True)
    les = day1718()
    write_day(*DAYS[0][:3], DAYS[0][3], les)
    print('ok', les)


TOPIC_PAGE = """<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · SuperKids B · Peekaboo</title><link rel="icon" href="../assets/logo-icon.png">
<link rel="stylesheet" href="../assets/sk.css"><link rel="stylesheet" href="../assets/hub.css"></head><body>
<div class="top"><img class="lg" src="../assets/logo.png" alt="Peekaboo"><div class="t"><div class="cr"><a href="../">SuperKids</a> › SuperKids B</div><h1>{emo} {title} <small style="font-size:.55em;color:#a05a7a">Day 17 – 24</small></h1></div></div>
<div class="main">{res}<h2 class="sec">Bài tập theo buổi</h2><div class="days">{days}</div></div>
<script src="../../lookup/lookup.js" defer></script></body></html>
"""


def write_topic(ready, resources):
    days = ''.join(f'<a class="dy{"" if s in ready else " off"}" href="{s}/"><h3>{n}</h3><p><b>{sub}</b><br>{lead}{"" if s in ready else "<br><i>Đang soạn…</i>"}</p></a>' for s, n, sub, lead in DAYS)
    res = ('<div class="res">' + ''.join(f'<a href="{h}">{t}</a>' for t, h in resources) + '</div>') if resources else ''
    open(os.path.join(SK, TOPIC, 'index.html'), 'w').write(TOPIC_PAGE.format(title=TITLE, emo=EMO, days=days, res=res))


if __name__ == '__main__':
    write_topic({'day17-18'}, [['🎬 Video mẫu thuyết trình', 'video/'], ['🖼 Poster', 'poster.jpg'], ['🃏 Flashcards in A4', 'flashcards.pdf']])
