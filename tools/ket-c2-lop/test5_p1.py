"""Handout Test 5 cho KET C 2026 Day 21 (ket-c-2026-day21-test5): Reading Part 1 và Listening Part 1, chép nguyên văn đề gốc trang 88–89, 98–99.
python3 test5_p1.py <Track 21.mp3> <ảnh trang đề 200 dpi: h-089.png h-090.png h-099.png h-100.png>"""
from de_web import *
from PIL import Image
MP3, ANH = Path(sys.argv[1]), Path(sys.argv[2])
O = ROOT / 'ket-c-2026-day21-test5'; shutil.rmtree(O, ignore_errors=True); (O / 'audio').mkdir(parents=True); (O / 'img').mkdir()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(MP3), '-ac', '1', '-b:a', '64k', str(O / 'audio/full.mp3')], check=True)
def cat_anh(trang, ten, *b): Image.open(ANH / f'h-{trang}.png').convert('RGB').crop(b).save(O / 'img' / f'{ten}.webp', quality=86)
for i, (t, *b) in enumerate([('089', 246, 556, 776, 878), ('089', 246, 1040, 732, 1572), ('089', 222, 1692, 738, 2124), ('090', 136, 238, 656, 532), ('090', 172, 654, 648, 1152), ('090', 156, 1278, 610, 1734)], 1): cat_anh(t, f'n{i}', *b)
for n, t, bs in ((1, '099', [(222, 640, 562, 852), (680, 616, 1022, 858), (1150, 650, 1426, 856)]), (2, '099', [(232, 1120, 482, 1356), (640, 1124, 1012, 1362), (1160, 1114, 1400, 1366)]),
                 (3, '099', [(280, 1616, 476, 1860), (694, 1616, 960, 1866), (1168, 1620, 1390, 1856)]), (4, '100', [(74, 306, 500, 554), (544, 322, 912, 562), (992, 338, 1356, 562)]),
                 (5, '100', [(132, 830, 452, 1064), (548, 828, 912, 1062), (1046, 828, 1316, 1066)])):
    for l, b in zip('abc', bs): cat_anh(t, f'l{n}{l}', *b)
R = q3('''|Room 12 is the new computer room.|You can find a printer in Room 12.|You must go to Room 12 to do your homework.
|Jerry can get a discount on comics before Sunday.|Vince is going to the school book shop.|Jerry can’t buy any cheap comics on Saturday.
|Students must send their photos to Mr Edison.|There’s a science exhibition tomorrow.|Students can show their photos in a class exhibition.
|Zac wants his dad to lend him a sweater.|Zac doesn’t know where his sweater is.|Zac’s father has taken his sweater to work.
What does the notice say?|Give your name to staff before using the computers.|To use the computers, tell staff who your teacher is.|Only teachers can use the computers.
|MP3 players and old CDs cost less in May.|There’s a special offer on 2nd May only.|If you take your CDs today, you can get a cheaper MP3 player.''')
L = ['What will the girl eat?', 'What sport does the boy want to do?', 'What is the girl going to buy?', 'What will Nancy do?', 'Where are the girl’s glasses?']
LOI = '''A What do you want to have for lunch, Sue? Shall we have a bowl of that carrot soup?
B I don’t like vegetables very much… the pizza looks good...
A I think I’ll have a sandwich. Pizza isn’t very healthy.
B You’re right. I’ll have the same as you.

A Are you doing karate this year?
B I’d like to, but the training is on Monday, when I have my piano class.
A That’s a pity. Why don’t you try horse riding?
B I think that’s a bit dangerous. You might fall off! I think I’ll just play football again like last year.

A Hello, can I help you?
B Yes, I’m looking for some trousers to go with this blouse I’m wearing.
A Well, these trousers are very popular at the moment. They look good with this jumper too.
B No, thanks, I don’t need a jumper. How much are they?

A Is Nancy coming to your party?
B Unfortunately, she can’t come. She’s got to go to the hospital.
A Oh no! What’s wrong? Has she had an accident?
B No, she’s fine. She’s visiting her uncle who’s unwell.
A That’s a pity. Nancy loves seeing her old friends.

A Mum, have you seen my glasses? They aren’t on the bookshelf...
B No, you didn’t leave them there. They were on the kitchen table but they were in the way, so I moved them. They’re in the drawer now.
A Oh, right. Yes! Got them!'''
dung(O.name, 21, ' · Test 5', 'KET Test 5 · Reading & Listening Part 1', [
    doc('Reading Part 1 · KET Test 5', [M(q, o, a, n=f'<img class="ntc" src="../img/n{i}.webp" alt="Notice {i}">') for i, ((q, o), a) in enumerate(zip(R, 'BACBBC', strict=True), 1)]),
    nghe('Listening Part 1 · KET Test 5', [M(q, ['', '', ''], a) for q, a in zip(L, 'CBBAA', strict=True)], [[(x[0], x[2:]) for x in g.split('\n')] for g in LOI.split('\n\n')], 'Question', rub=RUB['p'], ab=True)])
