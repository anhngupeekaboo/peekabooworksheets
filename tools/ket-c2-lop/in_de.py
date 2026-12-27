"""Đề Test 1, Test 2 và phần Dictation cho in_a4.py. Chữ Test 1 và lời nghe Test 1 đọc lại từ build16.py … build20.py."""
import math, re
from pathlib import Path
HERE = Path(__file__).resolve().parent


def ns(n):
    """chạy phần dữ liệu của build<n>.py, bỏ mọi lệnh ghi file"""
    s = (HERE / f'build{n}.py').read_text(encoding='utf-8')
    s = re.split(r'^(?:P=\[|build\()', s, flags=re.M)[0]
    s = '\n'.join(l for l in s.split('\n') if not re.match(r'(out = |cut\(|import shutil)', l))
    if n == 16: s = s[s.index('M=lambda'):]
    g = {'__name__': 'x'}
    exec('import re, json, sys\nsys.path.insert(0, %r)\nfrom lop import *\n' % str(HERE) + s, g)
    return g


from in_a4_khoi import *
B = {n: ns(n) for n in (16, 17, 18, 19, 20)}
IM = '../../img/'
im = lambda f, c='': f'<img class="{c}" src="{IM}{f}.webp" alt="">'


def dongho(h, m):
    a = lambda t, r: (50 + r * math.sin(math.radians(t)), 50 - r * math.cos(math.radians(t)))
    s = '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" fill="#3f8fd8" stroke="#1f2430" stroke-width="2"/><circle cx="50" cy="50" r="38" fill="#fff" stroke="#1f2430" stroke-width="1.6"/>'
    for i in range(1, 13):
        x, y = a(i * 30, 30.5); s += f'<text x="{x:.1f}" y="{y + 3.2:.1f}" text-anchor="middle" font-family="Nun" font-weight="800" font-size="9" fill="#1f2430">{i}</text>'
    x, y = a(h * 30 + m / 2, 15); s += f'<path d="M50 50L{x:.1f} {y:.1f}" stroke="#1f2430" stroke-width="4" stroke-linecap="round"/>'
    x, y = a(m * 6, 24); s += f'<path d="M50 50L{x:.1f} {y:.1f}" stroke="#d4581f" stroke-width="2.6" stroke-linecap="round"/><circle cx="50" cy="50" r="3" fill="#1f2430"/></svg>'
    return s


def ao(mau, soc=0):
    d = 'M34 10 L12 22 L4 46 L20 51 L25 40 L24 94 Q50 99 76 94 L75 40 L80 51 L96 46 L88 22 L66 10 Q50 24 34 10Z'
    k = ''.join(f'<rect x="0" y="{y}" width="100" height="7" fill="#e06a3a"/>' for y in range(27, 96, 14)) if soc else ''
    return f'<svg viewBox="0 0 100 104"><defs><clipPath id="ao{soc}"><path d="{d}"/></clipPath></defs><path d="{d}" fill="{mau}"/><g clip-path="url(#ao{soc})">{k}</g><path d="{d}" fill="none" stroke="#1f2430" stroke-width="2.4" stroke-linejoin="round"/><path d="M34 10 Q50 32 66 10M25 40V32M75 40V32" fill="none" stroke="#1f2430" stroke-width="2" stroke-linecap="round"/></svg>'


SACH = '<svg viewBox="0 0 80 100"><path d="M14 8 L70 5 V90 L14 95Z" fill="#fff" stroke="#1f2430" stroke-width="2.2"/><path d="M8 12 L64 8 V94 L8 97Z" fill="#3f8fd8" stroke="#1f2430" stroke-width="2.4" stroke-linejoin="round"/><path d="M8 12 L16 11.5 V96.5 L8 97Z" fill="#2756a8" stroke="#1f2430" stroke-width="1.6"/><g transform="translate(24 20) rotate(-4)"><rect width="10" height="18" fill="#2b4fa8"/><rect x="10" width="10" height="18" fill="#fff"/><rect x="20" width="10" height="18" fill="#dd3a3a"/><rect width="30" height="18" fill="none" stroke="#1f2430" stroke-width="1.4"/></g><g transform="translate(18 62) rotate(-4)"><rect y="-10" width="44" height="15" rx="1.5" fill="#fff" stroke="#1f2430" stroke-width="1.4"/><text x="22" y="1" text-anchor="middle" font-family="Nun" font-weight="800" font-size="8.4" fill="#1f2430">FRANÇAIS</text></g></svg>'
BONG = lambda x, y, c: f'<path d="M{x} {y + 10}Q{x - 3} {y + 24} {x + 1} {y + 34}" fill="none" stroke="#1f2430" stroke-width="1"/><ellipse cx="{x}" cy="{y}" rx="8.5" ry="10.5" fill="{c}" stroke="#1f2430" stroke-width="1.6"/>'
MOI = '<svg viewBox="0 0 140 100"><rect x="2" y="2" width="136" height="96" rx="5" fill="#fff4c9" stroke="#1f2430" stroke-width="2.4"/><path d="M4 8Q70 26 136 8" fill="none" stroke="#1f2430" stroke-width="1.2"/>' + ''.join(f'<path d="M{x} {y}l12 {k}l-7.5 11z" fill="{c}" stroke="#1f2430" stroke-width="1"/>' for x, y, k, c in ((14, 10.6, 2, '#e4572e'), (34, 14.4, 1.4, '#3f8fd8'), (56, 16.6, .4, '#5aa845'), (78, 16.6, -.6, '#e4572e'), (100, 14, -2, '#3f8fd8'))) + BONG(112, 48, '#e4572e') + BONG(126, 58, '#3f8fd8') + '<text x="54" y="52" text-anchor="middle" font-family="Baloo" font-weight="800" font-size="19" fill="#c0305a">MANDY’S</text><text x="54" y="69" text-anchor="middle" font-family="Baloo" font-weight="800" font-size="16" fill="#1f2430">Party</text><text x="54" y="86" text-anchor="middle" font-family="Nun" font-weight="800" font-size="8.6" fill="#1f2430">Wednesday at 6 p.m.</text></svg>'

email = lambda f, t, p: f'<div class="em"><h5>EMAIL</h5><dl><dt>From</dt><dd>{f}</dd><dt>To</dt><dd>{t}</dd></dl>' + ''.join(f'<p>{x}</p>' for x in p) + '</div>'
tin = lambda t: f'<div class="msg">{t}<svg viewBox="0 0 20 11"><path d="M1 6l4 4 8-9M8 9l1 1 8-9" fill="none" stroke="#3f8fd8" stroke-width="1.6"/></svg></div>'
sg = lambda t, st, truoc='': f'<div class="sg" style="{st}">{truoc}{t}</div>'
MUI = '<svg viewBox="0 0 46 18" style="width:22mm;display:block;margin:2.4mm auto 0"><circle cx="11" cy="9" r="8" fill="#1f2430"/><path d="M11 14V5M7.4 8.4L11 4.6l3.6 3.8" stroke="#fff" stroke-width="2" fill="none"/><circle cx="35" cy="9" r="8" fill="#1f2430"/><path d="M35 4v9M31.4 9.6L35 13.4l3.6-3.8" stroke="#fff" stroke-width="2" fill="none"/></svg>'
DIA = '<svg viewBox="0 0 60 26" style="width:26mm;display:block;margin:2mm auto -5mm"><path d="M4 26a26 24 0 0152 0z" fill="#7a3b1d"/><g stroke="#fff" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M24 24V6M20 5v6q0 3 4 3t4-3V5"/><path d="M37 24V14"/></g><ellipse cx="37" cy="9" rx="4" ry="5.4" fill="#fff"/></svg>'
BIEN1 = [
    f'<div style="width:66mm;background:linear-gradient(135deg,#9aa1ad,#d3d7de 45%,#8f97a4);border:.4mm solid #1f2430;border-radius:2mm;padding:4mm 6mm">{sg("CHILDREN UNDER 12<br>CAN ONLY USE THIS LIFT<br>WITH AN ADULT.", "width:auto;background:#fff;border:.35mm solid #1f2430;font-size:12pt;padding:3mm 2mm 2mm")}{MUI}</div>',
    tin('Kay, I can’t find my tennis racket anywhere. Did I leave it in your room after the match?'),
    sg('SCHOOL DIVING CLUB<div style="font:700 11.5pt/1.4 Nun;margin-top:1mm">Tuesday competition<br>at 4.15 p.m.<br>Arrive half an hour before<br>for practice</div>', 'background:#2489cf;color:#fff;border-radius:5mm;font-size:16pt;line-height:1.05'),
    '<div><svg viewBox="0 0 64 9" style="width:64mm;display:block"><path d="M12 0V9M52 0V9" stroke="#1f2430" stroke-width="1"/><circle cx="12" cy="7.6" r="1.4"/><circle cx="52" cy="7.6" r="1.4"/></svg>' + sg('PARK CLOSED<br>UNTIL WEEKEND', 'background:#c92f4a;color:#fff;font-size:18pt;line-height:1.2;border:.4mm solid #1f2430;padding:7mm 3mm 6mm') + '</div>',
    email('Dave', 'Patrick', ['Hi Patrick, Jack and I are playing basketball at 5 opposite the library.', 'Let me know if you want to join us.', 'Dave']),
    sg('Trevor’s Hamburgers<div style="font:700 11.5pt/1.35 Nun;margin-top:1mm">Buy one, get free chips<br>(special offer Monday to Friday)</div>' + DIA, 'background:#3a2015;color:#ffe9b8;font-size:16pt;overflow:hidden')]
VAN = 'fill="#a9683c" stroke="#1f2430" stroke-width="1.2" stroke-linejoin="round"'
BIEN2 = [
    email('Ewan', 'Andy', ['Andy, I need to borrow your laptop. Mine broke yesterday. Can I come and pick it up after dinner?', 'Write soon!']),
    sg('SCHOOL CANTEEN<div style="font:800 11.5pt/1.4 Nun;color:#1f2430;margin-top:1mm">MAKE SURE YOUR TABLE<br>IS CLEAN BEFORE<br>YOU LEAVE</div>', 'background:#fff;color:#c4321e;border:1.1mm solid #3f8f3a;border-radius:4mm;font-size:16pt;outline:.4mm solid #3f8f3a;outline-offset:-2.2mm;padding:6mm 5mm'),
    sg('Press any key to start the game', 'width:68mm;background:#23262e;color:#fff;font:700 12pt/1.3 Nun;padding:9mm 2mm;border-radius:1.5mm'),
    sg('Please<br>return each book<br>to the correct shelf', 'background:#f0dcc0;border:.4mm solid #8a6a43;outline:.3mm solid #8a6a43;outline-offset:-2mm;padding:7mm 4mm 6mm;font-size:14pt'),
    f'<svg viewBox="0 0 120 88" style="width:66mm"><rect x="55" y="2" width="10" height="85" {VAN}/><path d="M8 10L110 6 114 28 10 32Z" {VAN}/><path d="M6 33L112 30 110 56 9 57Z" {VAN}/><path d="M11 58L113 57 109 73 8 74Z" {VAN}/><g text-anchor="middle" fill="#fff" font-family="Baloo" font-weight="800"><text x="60" y="25" font-size="15" transform="rotate(-2 60 22)">Wildlife Park</text><text x="60" y="43" font-size="8.6">30% off the ticket</text><text x="60" y="53" font-size="8.6">for groups of 10 or more</text><text x="60" y="69" font-size="8.6">Ask at ticket office</text></g></svg>',
    tin('Hi Annie, can you ring the sports centre to book the tennis court for our match? I’ll bring the money when we meet there tomorrow.')]


def R1(bien, qs):
    r = [dau('r', 'Reading · Part 1', 'Questions 1–6', 'For each question, choose the correct answer.')]
    for i, (n, (q, o)) in enumerate(zip(bien, qs), 1):
        r.append(b(f'<span class="n">{i}</span><div class="nt0">{n}</div><div>{f"<p class=q>{q}</p>" if q else ""}{opt(o)}</div>', 'nq' + (' no-l' if i in (3, 6) else ''), br=i == 4))
    return r


def L1(qs, hinh):
    r = [dau('l', 'Listening · Part 1', 'Questions 1–5', 'For each question, choose the correct picture.', br=1)]
    for i, (q, h) in enumerate(zip(qs, hinh), 1):
        f = ''.join(f'<figure><span class="lt">{"ABC"[j]}</span><div class="bx">{x}</div></figure>' for j, x in enumerate(h))
        r.append(b(f'<p><span class="n">{i}</span>{q}</p><div class="p3">{f}</div>', 'lq'))
    return r


def R2(ten, anh, qs, tieude, van):
    r = [dau('r', 'Reading · Part 2', 'Questions 7–13', 'For each question, choose the correct answer.')]
    r.append(b('<table class="t3"><tr><th></th>' + ''.join(f'<th>{im(a)}{t}</th>' for a, t in zip(anh, ten)) + '</tr>' + ''.join(f'<tr><td><div><span class="n">{i}</span>{q}</div></td>' + ''.join(f'<td><span class="lt">{c}</span></td>' for c in 'ABC') + '</tr>' for i, q in enumerate(qs, 7)) + '</table>'))
    r.append(b(f'<div class="sec r" style="justify-content:center"><b style="font-size:17pt">{tieude}</b></div>', k=1, br=1))
    return r + [b(f'{im(a, "im")}<div><h3>{t}</h3><p>{v}</p></div>', 'sbs') for a, t, v in zip(anh, ten, van)]


def L2(intro, ten, rows, anh):
    d = [5]
    t = ''.join(f'<tr><td>{a}</td><td>{dien(v, d)}</td></tr>' for a, v in rows)
    return [dau('l', 'Listening · Part 2', 'Questions 6–10', 'For each question, write the correct answer in the gap. Write one word or a number or a date or a time.', br=1, note=intro),
            b(f'<div class="ntb"><h3>{ten}</h3><table>{t}</table></div>'), *([b(im(anh, 'wide" style="height:114mm'))] if anh else [])]


def R3(ten, by, van, anh, qs):
    return [dau('r', 'Reading · Part 3', 'Questions 14–18', 'For each question, choose the correct answer.'),
            b(f'<div class="txt"><h3>{ten}</h3><small>{by}</small>' + ''.join(f'<p>{x}</p>' for x in van) + '</div>'),
            b(im(anh, 'wide" style="height:84mm'))] + [b('', br=1)] + [cau(i, q, o) for i, (q, o) in enumerate(qs, 14)]


def L3(intro, qs): return [dau('l', 'Listening · Part 3', 'Questions 11–15', 'For each question, choose the correct answer.', br=1, note=intro)] + [cau(i, q, o) for i, (q, o) in enumerate(qs, 11)]


def R4(ten, van, qs, anh=''):
    v = ''.join('<p>' + re.sub(r'\{(\d+)\}', r'<span class="gap"><sup>\1</sup><s></s></span>', x) + '</p>' for x in van)
    return [dau('r', 'Reading · Part 4', 'Questions 19–24', 'For each question, choose the correct answer.'), b(f'<div class="txt gapt"><h3>{ten}</h3>{v}</div>'),
            b('<table class="o4">' + ''.join(f'<tr><td style="width:14mm"><span class="n" style="display:block">{i}</span></td>' + ''.join(f'<td><span class="lt">{c}</span>{x}</td>' for c, x in zip('ABC', o)) + '</tr>' for i, o in enumerate(qs, 19)) + '</table>')] + ([b(im(anh, 'wide" style="height:48mm'))] if anh else [])


def L4(qs): return [dau('l', 'Listening · Part 4', 'Questions 16–20', 'For each question, choose the correct answer.', br=1)] + [cau(i, q, o) for i, (q, o) in enumerate(qs, 16)]


def R5(vd, f, t, van):
    d = [24]
    return [dau('r', 'Reading · Part 5', 'Questions 25–30', 'For each question, write the correct answer. Write ONE word for each gap.'),
            b(f'<p style="margin-top:4mm"><b>Example:</b> &nbsp;<span class="n" style="display:inline-block">0</span> &nbsp;<b>{vd}</b></p>'),
            b(email(f, t, [dien(x, d) for x in van]), 'lg gapt')]


def L5(intro, vd, k0, nguoi, cot, o):
    return [dau('l', 'Listening · Part 5', 'Questions 21–25', 'For each question, choose the correct answer.', br=1, note=intro),
            b(f'<div class="mt"><div><h3>Example</h3><div class="pp"><span class="n">0</span><b>{vd}</b><u>{k0}</u></div><h3 style="margin-top:6mm">People</h3>' + ''.join(f'<div class="pp"><span class="n">{i}</span><b>{x}</b><u></u></div>' for i, x in enumerate(nguoi, 21)) + f'</div><div><h3>{cot}</h3>{opt(o)}</div></div>')]


def q3(t): return [(l.split('|')[0], l.split('|')[1:]) for l in t.strip().split('\n')]


so = lambda a, k: [(i, x) for i, x in enumerate(k, a)]
qo = lambda q: [(x['q'], x['o']) for x in q]
kc = lambda q: ''.join('ABCDEFGH'[x['a']] for x in q)
LENH = 'Listen and complete the text. Use each word in the word bank once.'
C, D7, E, F, G = (B[n] for n in (16, 17, 18, 19, 20))
DE = {16: {}, 17: {}, 18: {}, 19: {}, 20: {}}
# ---------- Test 1
DE[16][1] = dict(r=R1(BIEN1, [(q, o) for q, o, _ in C['read']]), kr=so(1, [a for *_, a in C['read']]), kl=so(1, 'AAACA'),
    l=L1(C['LQ'], [[dongho(2, 20), dongho(2, 45), dongho(1, 50)], [im('guitar'), im('swimcap'), im('racket')], [im('cake70'), MOI, SACH], [im('bike'), im('bus'), im('car')], [im('fishsoup'), im('roast'), im('fruitsalad')]]))
DE[17][1] = dict(r=R2(D7['TEN'], ['tanya', 'gabriel', 'alexander'], [x['q'] for x in D7['read']], 'PHOTO CONTEST', D7['T']), kr=so(7, kc(D7['read'])), kl=so(6, ['5.50', 'Maths', '8.15', 'bus', 'cameras']),
    l=L2('You will hear a teacher telling her students about a museum they are going to visit.', 'EGYPTIAN MUSEUM', [('When', '<i>Friday</i>'), ('Cost of the ticket (students)', '£ [[x]]'), ('Give money to', '[[x]] teacher'), ('Time to leave school', '[[x]]'), ('Travel by', '[[x]]'), ('Bring', '[[x]]')], 'egypt'))
DE[18][1] = dict(r=R3('SUMMER CAMP IN EDINBURGH', 'by Emma Lee, age 12', E['T'], 'edinburgh', qo(E['read'])), kr=so(14, kc(E['read'])), kl=so(11, kc(E['listen'])), l=L3('You will hear Frank talking about a holiday he had.', qo(E['listen'])))
DE[19][1] = dict(r=R4('THE TALENT FACTORY', F['T'], [x['o'] for x in F['read']]), kr=so(19, kc(F['read'])), kl=so(16, kc(F['listen'])), l=L4(qo(F['listen'])))
m1 = [x.replace('<u>that</u>', '<span class="gap"><sup>0</sup><s></s></span>') for x in G['mail'][1:]]
DE[20][1] = dict(r=R5('that', 'Andrew', 'Sylvia', m1), kr=so(25, ['than', 'in / after', 'Are', 'lot', 'me', 'have']), kl=so(21, kc(G['listen'])),
    l=L5('You will hear Harriet talking to her aunt about a school concert. What will each classmate do?', 'Harriet', 'A', 'Akos Olga Shane Jenny Tracy'.split(), 'Classmates do', G['O']))
ten = lambda n: {16: 'Conversation', 19: 'Question'}.get(n, 'Part')
for n in DE: DE[n]['d'] = dict(seg=B[n]['segs'], bank=B[n].get('W') or B[n]['bank'], ten=ten(n), lenh=LENH)
# ---------- Test 2
DE[16][2] = dict(kr=so(1, 'CBBACC'), kl=so(1, 'BCCAB'), r=R1(BIEN2, q3('''What does Ewan want Andy to do?|go and buy a laptop with him|bring him his laptop after dinner|lend him his laptop
|The table may be clean before you eat.|You must clean the table at the end of your meal.|You should leave the table before you clean it.
|Do not press any key if you want to play.|You can’t play if you don’t press a key.|When the game starts press any key.
|Put the books you use back on their shelves.|Check that the right books are on each shelf.|You mustn’t take any books from the shelf.
|You’ll get a discount if you buy 30 tickets.|You will enjoy the park more if you are in a group.|The ticket is more expensive if you are alone.
Terry wants Annie to|pay for the tennis court.|give him some money.|make a phone call.''')),
    l=L1(['How is James going to school tomorrow?', 'Why is Trevor tired?', 'Which type of film does Angela enjoy?', 'Where will the boy and the girl meet tomorrow?', 'Which T-shirt is Paul going to buy?'],
         [[im('scooter'), im('car'), im('schoolbus')], [im('football', 'full'), im('party', 'full'), im('concert', 'full')], [im('horror', 'full'), im('heroes', 'full'), im('polar', 'full')], [im('house', 'full'), im('busstop', 'full'), im('pool', 'full')], [ao('#fff', 1), ao('#ffd23f'), ao('#fff')]]))
DE[17][2] = dict(kr=so(7, 'ABBCACB'), kl=so(6, ['17th', 'dancing', '15', 'museums', '139']),
    r=R2(['Fred', 'Olga', 'Brian'], ['fred', 'olga', 'brian'], ['Who felt afraid before performing in front of other people?', 'Who may decide to stop playing a musical instrument?', 'Who isn’t always happy with the way he / she plays?', 'Who doesn’t play an instrument anymore?', 'Who started playing after listening to someone playing?', 'Who enjoys making music with another family member?', 'Who was introduced to music by a parent?'], 'YOUNG MUSICIANS',
      ['My parents play in a band so there is always music in our house. I started playing the piano when I was six after I heard a very young girl play at a concert. She was just five years old but she was as good as an adult professional pianist. My first concert was at the age of nine. I’ll never forget how scared I was but once I was at the piano I relaxed and just thought about the music.',
       'My parents are both doctors but they really enjoy listening to music. My mother played the piano when she was young so she asked me if I wanted to learn to play something. I chose the violin but it isn’t easy. Sometimes I get angry when I can’t play the right way. I don’t know if I’ll keep playing it: I also play tennis three times a week and it’s a bit tiring doing everything, so I guess I’ll have to choose.',
       'I’ve always loved music since I was a little child: my father told me I started dancing as soon as I heard classical music on the radio. That’s why when I was four I started piano lessons. However, my teacher wasn’t very friendly. I sometimes got bored with the exercises he gave me, so a year later I asked my parents if I could have singing lessons instead. I really enjoy singing: I often sing with my brother, who plays the guitar. It’s so exciting!']),
    l=L2('You will hear a teacher telling her students about a week at the Arts Centre they take part in.', 'THE ARTS CENTRE', [('Centre open', '<i>July to September</i>'), ('One week starting on', '[[x]] July'), ('Afternoon activities', '[[x]], photography'), ('Students age', '11 to [[x]]'), ('Weekend activities', 'trips and [[x]]'), ('Cost', '£ [[x]]')], 'arts'))
DE[18][2] = dict(kr=so(14, 'BCCBA'), kl=so(11, 'ABBCB'), r=R3('MY ORGANIC GARDEN', 'by Larry Davidson, age 13',
    ['Last year my family and I started to make our own fruit and vegetable garden. We wanted to do something for our planet so we decided to grow our own plants organically. This means that we only use natural ways to look after them. For example, we put our old fruit and vegetables on the ground where the plants grow, but other people just throw all their old food in the bin. Also, now we grow our own fruit and vegetables, so we don’t need to buy them.',
     'Having an organic garden is clearly a healthier option because the fruit and vegetables you grow will be safe for people and animals, too. We had to work very hard. At first, we were afraid because we might not have enough time to do everything, but then we realised that each of us could look after the garden on different days.',
     'To make our garden we used a large wooden box which was about the size of our kitchen table. We cleaned it and made 20 holes at the bottom for the water to drain out. We covered the holes with some little stones and the soil where the plants could grow.',
     'Then we planted very tiny plants and watered them every day. On the left we planted tomatoes, onions, carrots and potatoes, while on the right there were a few melons and strawberries. In about a month we picked our first fruits and vegetables. We were so excited when we had them for dinner!'], 'garden', q3('''Why did Larry and his family build an organic garden?|to save money on vegetables and fruit|to help the natural world|to stop making so much rubbish
How did Larry feel in the beginning?|tired because he spent the whole day on the garden|lucky because he could eat a lot of healthy food|worried because it could be too much work
Who looked after the garden?|only Larry|only Larry’s family|both Larry and his family
How big was the box Larry used for the garden?|smaller than a table|as large as a table|larger than a table
What does Larry say about the fruits and vegetables he planted?|The vegetables and fruit were in different parts.|The plants were very small, but delicious.|They first ate the fruit, then the vegetables.''')),
    l=L3('You will hear Adam talking about a cooking class he did.', q3('''Why did Adam enjoy doing the cooking course?|He enjoys eating.|He wants to be a chef.|His mother is a professional cook.
How long did the class last?|3 hours|1 day|30 minutes
What did Adam learn at the course?|how to mix ingredients|how to make dishes with simple foods|how to choose fresh vegetables
How many students were there?|13|30|14
Next month Adam will probably|do a course on desserts.|learn to make vegetarian dishes.|try to invent a new dish.''')))
DE[19][2] = dict(kr=so(19, 'AABCCA'), kl=so(16, 'ACCAB'), r=R4('FUN FACTS ABOUT ELEPHANTS',
    ['The elephant belongs to the mammal family. It is {19} world’s largest land animal. African elephants can be three meters tall and they can be as {20} as 7,500kg, while Asian Elephants are a bit smaller.', 'They are known for their large ears and trunks. They also have long teeth called ‘tusks’ that never stop growing, so {21} the tusks are very large, the elephant is really old.',
     'These magnificent mammals spend between twelve to eighteen hours eating grass, plants and fruit {22} day!', 'Sadly, elephants are in danger. {23} are killed by humans for their tusks, and in Asia tourists pay to {24} on their backs or watch them paint pictures with their trunks.'],
    [x.split() for x in ('the one a', 'heavy big large', 'however if then', 'some all every', 'None Much Many', 'ride drive seat')], 'elephants'),
    l=L4(q3('''You will hear a boy and a girl talking about a concert. What do they agree about?|They both like the band very much.|It costs too much.|It’s not as interesting as going to the cinema.
You will hear a boy talking about his teacher. Where is the teacher from?|France|Canada|Africa
You will hear a girl, Lisa, talking with her father. What does she want him to do?|help her with Maths|take her to the park for a bike ride|explain something to her
You will hear two friends planning the weekend. What are they going to do?|go to the mountains|go to the beach|go to the countryside
You will hear two friends talking about a school play. What does Jack think about it?|His classmates were good at acting.|Some actors were not ready for their parts.|The play was a bit boring.''')))
DE[20][2] = dict(kr=so(25, 'close got have going than some'.split()), kl=so(21, 'DBEGA'), r=R5('into', 'Elizabeth', 'Daniel',
    ['Hi Daniel,', 'I’ve just moved <span class="gap"><sup>0</sup><s></s></span> our new home. It’s very [[x]] to the sea so there’s a wonderful view of the beach. It’s also really big: it’s [[x]] three floors and a large garden.',
     'I have my own room now, so I don’t [[x]] to share it with my brother any more. We still need to buy our beds so we’re [[x]] to the furniture shop this afternoon. I might get a double bed, because this new room is larger [[x]] my old bedroom in Manchester. I’m sending you [[x]] photos so you can see all the rooms yourself!', 'Write soon!']),
    l=L5('You will hear Kevin talking to his father about a science project. What will each classmate do?', 'Kevin', 'H', 'Jason Amanda Lenny Phil Sally'.split(), 'Science project', 'bees penguins butterflies spiders fish horses lions monkeys'.split()))
# ---------- Handout Test 2: Dictation (lời đúng theo file nghe)
A_, B_ = 'A', 'B'
def hoi(t): return [tuple(l.split(': ', 1)) if re.match(r'(A|B|Adam|Kevin|Dad): ', l) else ('', l) for l in t.strip().split('\n')]
GAP = {
16: dict(bank='scooter yellow swimming funny striped big tickets midnight white together yesterday town scary bus football instead Mum broken tired sick'.split(), seg=[hoi(x) for x in ('''A: [[Mum]], can you drive me to school tomorrow? My [[scooter]] is [[broken]].
B: Can’t you get the school bus, as usual?
A: The school bus driver is [[sick]], so I need to get to school another way.
B: All right, we’ll leave tomorrow at 7.00. Don’t be late!''', '''A: Hey Trevor, are you going to the [[football]] practice this evening?
B: I’m not sure, I’m really [[tired]]!
A: Maybe it’s because you went to Tina’s party last night...
B: Actually I didn’t. My brother had two [[tickets]] to see our favorite band so we went, but it finished after [[midnight]].
A: Oh, I see...''', '''A: Do you want to go and see that new horror film?
B: I saw that [[yesterday]]. It was too [[scary]], but it had some [[funny]] scenes as well. I laughed a bit. Let’s go and see ‘Wild Animals’ [[instead]].
A: Really? You don’t like documentaries on wild animals!
B: Well, they’re better than horrors!''', '''A: Shall we go to the [[swimming]] pool [[together]]?
B: Sure, let’s take the [[bus]] at 5.
A: Well, actually my father said he can drive us there today. He needs to go into [[town]] anyway. We can come and pick you up from home at around ten past five.
B: Sounds great. See you later, then.''', '''A: So which of these three do you like best?
B: Well, I really like the [[striped]] one but it’s too [[big]] for me.
A: That’s a shame. They haven’t got any [[white]] T-shirts. How about this [[yellow]] one here?
B: OK, good idea. I’ll get that one for a change.''')]),
17: dict(bank='photography Thursday activities London parents open 139 midday swimming 17th painting meals weekend information aged September cost last interested week'.split(), seg=[hoi(x) for x in ('Right everyone. Just some [[information]] on The Arts Centre that is [[open]] from July to [[September]]. You will leave at half past nine on the [[17th]] and get there in about half an hour.',
    'During the [[week]] you will spend there, you will have several [[activities]] to choose from: students can do [[painting]] or drawing from 8 a.m. to [[midday]],', 'while after lunch those who are [[interested]] can try dancing or [[photography]]. The courses are available for students [[aged]] 11 to 15, but remember your [[parents]] have to fill in a form where they agree to let you do the courses.',
    'During the week at the Arts Centre you will also be able to take part in [[weekend]] activities: Unfortunately we won’t be able to take you to the [[swimming]] pool as we did [[last]] year but we will go on a trip to [[London]] and visit museums as well.', 'The [[cost]] of the week, which includes accommodation and [[meals]], is [[139]] pounds, so please remember to bring the money by [[Thursday]].')]),
18: dict(bank='cheese chef cookbook decided desserts eggs experience fun grandmother mother opportunity realised results simple space special started teacher tests wonderful'.split(), seg=[hoi(x) for x in ('''A: Hi Adam. Jessie told me you’ve [[decided]] to learn how to cook. How is the course you’re doing?
Adam: Well, it was my [[mother]] who told me to do it. At first I thought it wouldn’t be so interesting as I don’t want to be a [[chef]] like her. But half an hour after the class [[started]], I [[realised]] it was a great [[opportunity]]: you know how I love good food, so making dishes can be great [[fun]].''', '''A: I’m sure it was a great way to spend the day.
Adam: It was! And being in a kitchen from morning to evening was a very interesting [[experience]]. After the first half hour when the [[teacher]] told us what to use, it took me only three hours to make a very [[special]] meal with very [[simple]] foods such as [[cheese]], vegetables and [[eggs]]. When I got back in the evening I was really happy about the [[results]].''', '''A: Was the kitchen large?
Adam: Very large. There were 14 of us, but we had enough [[space]] to work.
A: So are you going to the course on [[desserts]] next month?
Adam: I’d love to, but I don’t think I’ll have enough time because next month I have a lot of [[tests]]. Anyway I’d like to keep working in the kitchen by myself. I’d like to try to make a meal for my vegetarian [[grandmother]]. She really loves trying new dishes so I’ll see what I can do: I have an interesting [[cookbook]] with a lot of [[wonderful]] vegetable dishes!
A: Sounds great! I hope you’ll invite me too.''')]),
19: dict(bank='boring classmates company concert country cycling enjoyed expensive finished fresh get guide helping live play ready scarf stage studied take teacher tomorrow understand view weekend'.split(), seg=[hoi(x) for x in ('''A: Are you going to the ‘Shooting Stars’ [[concert]] [[tomorrow]]? I love them!
B: I’m not sure. I think the tickets are too [[expensive]].
A: I think the price is OK, actually. I went to the cinema last weekend and that cost nine pounds. And seeing a band [[live]] on [[stage]] is much more fun!
B: Well, I’ll think about it. After all they’re my favourite band.''', 'This year we have a new French [[teacher]]. He’s really cool. He told us he [[studied]] in France, but he was born in Djibouti, which is an African [[country]] on the Red Sea. His first job was as a tour [[guide]] for a Canadian travel [[company]]. But last year he decided to do something more useful for children, so he chose to become a teacher.', '''A: Have you [[finished]] your Maths homework, Lisa?
B: Yes, thanks for [[helping]] me, Dad. I still have to do my Science homework, but I don’t think it will [[take]] too long.
A: So maybe we can go [[cycling]] in the park in half an hour?
B: Mmm. I don’t know, Dad. I’ve got a French test tomorrow but I don’t [[understand]] some words. Can you tell me what they mean?
A: I can try. Let me see.''', '''A: I can’t wait to [[get]] away from the city this [[weekend]]!
B: I know. I need some [[fresh]] air. Now, don’t forget to pack a [[scarf]]. It gets really cold when you’re at the top.
A: True, but you get a great [[view]] of the sea from high up there.
B: Oh, and remember your sunglasses too. When it’s sunny it’s difficult to see with all the snow.''', '''A: Hey Jack, did you like the [[play]] we saw this morning?
B: Well, I thought it would be more [[boring]], but I actually [[enjoyed]] seeing our [[classmates]] take part.
A: Oh, yes, that was fun, but maybe a few of them should have learnt their part better.
B: I know, but there was very little time: they only had two weeks to get [[ready]] for the play!''')]),
20: dict(bank=['penguins', 'wild animals', 'honey', 'classmates', 'horses', 'monkeys', 'lions', 'chose', 'research', 'spiders', 'pages', 'fish', 'interesting', 'science project', 'bees', 'photos', 'horse riding', 'big cats', 'finished', 'week'], seg=[hoi(x) for x in ('''Kevin: Hey Dad, can you help me do some [[research]] on [[monkeys]]? We’re doing a [[science project]] on [[wild animals]] and I’ve got to write a few [[pages]] for next [[week]].
Dad: Sure. What are your [[classmates]] doing?
Kevin: Well, my best friend Jason has the most [[interesting]] project: he has to study [[spiders]]. You know I love spiders.''', '''Dad: How about Amanda? I know she really likes [[horse riding]]. Is she going to write about [[horses]]?
Kevin: No, actually she [[chose]] [[penguins]] because her father took some [[photos]] when he was in Antarctica. And Lenny has already [[finished]] his project on [[fish]].''', '''Dad: Is Phil doing his research on [[lions]]? I know he loves [[big cats]].
Kevin: Yes, he is. And Sally wants to study [[bees]]: she wants to tell us how they make [[honey]].''')])}
for n in GAP: GAP[n].update(ten=ten(n), lenh=LENH)
