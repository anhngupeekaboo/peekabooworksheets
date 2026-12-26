#!/usr/bin/env python3
"""KET C 2026 Day 30: Speaking Test (Ready for A2 Key, Test 8, tr. 164-167).
Khung trang lấy từ pet-c-day30/t1 (kịch bản giám khảo + phiếu chấm).  Chạy: python3 tools/ket-c2-lop/build30.py"""
import re
from pathlib import Path
R = Path(__file__).resolve().parents[2]
OUT = R / 'ket-c-2026-day30-lop'
PET = R / 'pet-c-day30/t1'
SRC = 'Ready for A2 Key for Schools · Test 8 · Paper 3 Speaking'


def write(p, s):
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(s, encoding='utf-8')


def say(t):
    return f'<div class="say"><b class="who">Interlocutor</b> {t}</div>'


def timer(i, s):
    return (f'<div class="timer noprint"><span class="clock" id="{i}" data-s="{s}">{s//60}:{s%60:02d}</span>'
            f'<button class="btn" type="button" data-t="{i}">▶ Bắt đầu</button>'
            f'<button class="btn ghost" type="button" data-r="{i}">↺</button></div>')


def table(rows):
    b = ''.join(f'<tr><td class="cand">{a}</td><td>{q}</td></tr>' for a, q in rows)
    return f'<div class="tblwrap"><table class="qtab"><thead><tr><th>Candidate</th><th>Question</th></tr></thead><tbody>{b}</tbody></table></div>'


def bk(qs):
    return '<div class="bk"><b>Back-up prompts:</b><ul style="margin:6px 0 0;padding-left:22px">' + ''.join(f'<li>{q}</li>' for q in qs) + '</ul></div>'


A, B, AB = 'A', 'B', 'A + B'
PARTS = [
    ('Part 1', 'Interview (3–4 minutes)', timer('c1', 240) + '<h3>Phase 1</h3>'
     + say('Good morning / afternoon / evening. Can I have your mark sheets, please? I’m <i>(interlocutor’s name)</i> and this is <i>(assessor’s name)</i>.')
     + table([(A, 'What’s your name?'), (B, 'And what’s your name?'), (AB, 'How old are you?'), (AB, 'Where do you live? / Where do you come from?')])
     + bk(['Are you from <i>(country)</i>?', 'Do you live in <i>(name of the area, town, etc.)</i>?']) + say('Thank you.')
     + '<h3>Phase 2 · Transport</h3>' + say('Now let’s talk about transport.')
     + table([(A, 'What means of transport have you got in your family? Which one is your favourite? Why?'),
              (B, 'What means of transport do you use to go to school? What means of transport are available in your town?'),
              (A, 'Tell me which means of transport you think is best to travel in town.')])
     + bk(['Do you think travelling by bicycle is dangerous?', 'Do you like travelling by public transport?', 'Do you think travelling by bus is boring?',
           'Do you think travelling by taxi is expensive?', 'Do you think people should use their car less in town? Why? Why not?'])
     + '<h3>Phase 2 · Mobile phones</h3>' + say('Now let’s talk about mobile phones.')
     + table([(A, 'Have you got a mobile phone? What do you use it for?'),
              (B, 'How long do you use your mobile phone for in a day? Do you play games with your mobile phone?'),
              (B, 'Tell me something about the rules with mobile phones in your family.')])
     + bk(['Do you listen to music on your mobile phone?', 'Do you have many video games on your mobile phone?', 'Do you use your mobile phone for doing homework?',
           'Do you think using mobile phones too often is dangerous? Why? Why not?', 'Do you like using your mobile phone to take photos? Why? Why not?'])),
    ('Part 2', 'Adventure holiday (5–6 minutes)', timer('c2', 240) + '<h3>Phase 1 (3–4 minutes)</h3>'
     + say('Now in this part you’re going to talk together. Here are some pictures that show you things to do in an <b>adventure holiday</b>.')
     + say('Do you like doing these activities in an adventure holiday? Say why or why not. I’ll say that again. Do you like doing these activities in an adventure holiday? Say why or why not. All right? Now talk together.')
     + '<img class="pic" src="../img/part2.jpg" alt="Adventure holiday: horse riding, camping, kayaking, having a picnic, fishing">'
     + table([(AB, 'Do you think horse riding is fun?'), (AB, 'Do you like water sports?'), (AB, 'Would you like to go fishing?'),
              (AB, 'Do you enjoy picnics?'), (AB, 'Do you think camping is exciting?')])
     + '<div class="bk"><b>Follow-up:</b> Why? / Why not?</div>'
     + table([(A, 'So, which of these adventure holidays do you like best?'), (B, 'And you, which of these adventure holidays do you like best?')])
     + say('Thank you.') + '<h3>Phase 2 (1–2 minutes)</h3>' + timer('c3', 120)
     + table([(B, 'Now, do you prefer going camping or having picnics?'), (A, 'And what about you? Do you prefer going camping or having picnics?'),
              (A, 'Which is better: a weekend in the countryside horse riding, or a weekend fishing?'),
              (B, 'What about you? Which is better: a weekend in the countryside horse riding, or a weekend fishing?')])
     + say('Thank you. That is the end of the test.')),
]


def rebrand(s):
    s = s.replace('../../assets/', '../../pet-c-day30/assets/').replace('PET C · Day 30', 'KET C · Day 30').replace('PET C Day 30', 'KET C Day 30')
    s = s.replace('PET C · DAY 30', 'KET C · DAY 30').replace('pk-petc-d30-ms', 'pk-ketc26-d30-ms')
    s = re.sub(r'<div class="gv">.*?</div>\n', '', s, flags=re.S)          # không cần khung hướng dẫn
    s = s.replace('../../../lookup/', '../../lookup/')
    return s


# Exercise 1: Speaking Test
s = rebrand((PET / 'bai-1/index.html').read_text(encoding='utf-8'))
body = '\n'.join(f'<section class="card">\n<h2><span class="tag">{t}</span> {h}</h2>\n{c}\n</section>' for t, h, c in PARTS)
s = re.sub(r'(<main class="wrap">\n).*?(<nav class="nav">)', lambda m: m[1] + body + '\n' + m[2], s, flags=re.S)
s = s.replace('Bài 1 · Speaking Test – Kịch bản giám khảo Part 1–4', 'Exercise 1 · Speaking Test')
s = re.sub(r'<p class="sub">.*?</p>', f'<p class="sub">{SRC} · Part 1–2 · tr. 164–167</p>', s)
s = s.replace('Bài 2 · Mark sheet →', 'Exercise 2 · Mark sheet →')
write(OUT / 'bai-1/index.html', s)

# Exercise 2: Mark sheet (A2 Key: 3 tiêu chí của assessor + Global Achievement)
s = rebrand((PET / 'bai-2/index.html').read_text(encoding='utf-8'))
s, n = re.subn(r'<tr><td><b>Discourse Management</b>.*?</tr>', '', s, flags=re.S)
assert n == 1
s = s.replace('(/25)', '(/20)').replace('Bài 2 · Mark sheet – Phiếu chấm điểm', 'Exercise 2 · Mark sheet').replace('← Bài 1 ·', '← Exercise 1 ·')
s = s.replace('ở Part 3', 'ở Part 2').replace('có thử cấu trúc phức tạp; ', '')
s = re.sub(r'<p class="sub">.*?</p>', f'<p class="sub">{SRC} · Mark sheet · 4 tiêu chí · thang 0–5</p>', s)
write(OUT / 'bai-2/index.html', s)

# Trang Day
s = (R / 'ket-c-2026-day20-lop/index.html').read_text(encoding='utf-8')
s = s.replace('DAY 20', 'DAY 30').replace('Day 20', 'Day 30').replace('KET Test 1 · Reading &amp; Listening Part 5', 'Speaking Test')
row = lambda n, i, t, d: f'<a class="ls ws-row" href="bai-{n}/"><b><em>Exercise </em>{n}</b><img src="../theme/boo/{i}.png" alt=""><div><span>{t}</span><small>{d}</small></div><i>›</i></a>\n'
rows = row(1, 'speak' if (R / 'theme/boo/speak.png').exists() else 'ket', 'Speaking Test', 'Test 8 · Part 1–2') + row(2, 'gram', 'Mark sheet', 'Candidate A · Candidate B')
s = re.sub(r'(<a class="ls ws-row".*</a>\n)+', lambda m: rows, s)
write(OUT / 'index.html', s)
