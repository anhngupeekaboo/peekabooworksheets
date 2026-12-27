"""Bài về nhà KET Test 3 cho KET C 2026 Day 16–20 (ket-c-2026-day16 … day20). Chép nguyên văn đề gốc và file nội dung trên Drive.
python3 test3.py <thư mục Track 11.mp3…15.mp3> <ảnh trang đề Part 1: g16-1.png…g16-4.png, 200 dpi>"""
from de_web import *
from PIL import Image
TK, ANH = Path(sys.argv[1]), Path(sys.argv[2])
D = json.load(open(HERE / 'test3.json', encoding='utf-8')); C = D['dict']
giu = lambda d, b, t, sm, boo: dict(giu=f'ket-c-2026-day{d}/bai-{b}', t=t, sm=sm, boo=boo)
def dau(d): 
    n = len(re.findall(r'"w":', (ROOT / f'ket-c-2026-day{d}/bai-1/index.html').read_text(encoding='utf-8')))
    return [giu(d, 1, 'Flashcards', f'Flashcards · {n} thẻ', 'flash'), giu(d, 2, 'Matching', f'Matching · {n} câu', 'match')]
def cu(d, ten):
    """trang trắc nghiệm có sẵn của Day, tìm theo tên cũ hoặc tên mới"""
    for f in sorted((ROOT / f'ket-c-2026-day{d}').glob('bai-*/index.html')):
        if re.search(r'<h1>(.*?)</h1>', f.read_text(encoding='utf-8'))[1] in ten: return int(f.parent.name[4:])
    raise SystemExit(f'Day {d}: không thấy {ten}')
abc = 'abc'

# ---------- Day 16
O = ROOT / 'ket-c-2026-day16'; (O / 'img').mkdir(exist_ok=True)
def cat_anh(trang, ten, *b):
    k = 3.149; Image.open(ANH / f'g16-{trang}.png').convert('RGB').crop(tuple(round(v * k) for v in b)).save(O / 'img' / f'{ten}.webp', quality=86)
for i, (t, *b) in enumerate([(1, 70, 178, 256, 302), (1, 80, 348, 236, 462), (1, 72, 510, 252, 622), (2, 45, 71, 211, 174), (2, 46, 232, 214, 406), (2, 45, 433, 224, 562)], 1): cat_anh(t, f'n{i}', *b)
for n, t, bs in ((1, 3, [(62, 198, 170, 272), (198, 198, 316, 272), (342, 196, 460, 274)]), (2, 3, [(60, 364, 172, 428), (200, 358, 316, 430), (343, 358, 460, 426)]), (3, 3, [(56, 516, 176, 592), (197, 518, 317, 592), (342, 516, 461, 592)]),
                 (4, 4, [(42, 118, 112, 191), (202, 118, 264, 195), (326, 120, 416, 191)]), (5, 4, [(37, 278, 150, 354), (178, 274, 293, 354), (318, 276, 440, 354)])):
    for l, b in zip(abc, bs): cat_anh(t, f'l{n}{l}', *b)
note = lambda n: f'<img class="ntc" src="../img/n{n}.webp" alt="Notice {n}">'
R1 = q3('''|Training is from three to twenty past three.|You must collect something at the front desk first.|Beginners can buy equipment from the front desk.
What should Steve do?|remember to return something|go to the shops|call his dad
What does Andy want Laura to tell the teacher?|Andy won’t be at school tomorrow.|Andy will pay for the ticket at school.|Andy will go to the theatre later.
The advert says that|you might need to make a few changes to the bike.|5-year-old children can ride the bike.|the bike’s tyres are in good condition.
What does Phil want to do?|change the time and day of the party|have the party in another place and on another day|have the party on a different weekend
Where is this sign?|at a railway station|at an airport|on a bus''')
cat(TK / '11.mp3', O, [(25, 44.8), (81.2, 97.9), (151.3, 166.6), (174.6, 186.9), (217.5, 234.5)])
dung('ket-c-2026-day16', 16, '', 'KET Test 3 · Reading & Listening Part 1', dau(16) + [
    doc('Pre-reading · Notices', [M(q, o, a, n=note(n)) for n, q, o, a in D['pre']], tag='Pre-reading', sm='Reading', rub='Read each notice, message or email. Then choose the correct answer A, B or C.'),
    doc('Pre-reading · Synonyms and paraphrase', [M(f'{b}<br><b>{c}</b>', o, k) for a, b, c, o, k in D['syn']], tag='Pre-reading', sm='Quiz', rub='Read the original phrases from Reading Part 1. Choose the option that has the closest meaning in the context.'),
    doc('Reading Part 1 · KET Test 3', [M(q, o, a, n=note(i)) for i, ((q, o), a) in enumerate(zip(R1, 'BABABA'), 1)]),
    doc('Post-reading · English to Vietnamese', [M(f'<b>{q}</b>' if not q.startswith('For each') else '', o, a, n=t) for t, q, o, a in D['tr']], tag='Post-reading', sm='Quiz', rub='Read each original notice, message or email. Choose the Vietnamese translation that best expresses its meaning.'),
    dict(t='Pre-listening · Look at the pictures', tag='Pre-listening', boo='gram', sm='Quiz · 15 câu', rub='Look carefully at each original picture. Choose the correct description A, B or C.',
         S=dict(kind='mix', qs=[M(f'<img class="pic" src="../img/l{i}{l}.webp" alt="Picture {l.upper()}"><br>{q}', o, l.upper()) for i, (_, it) in enumerate(D['pic'], 1) for l, (q, o) in zip(abc, it)])),
    nghe('Listening Part 1 · KET Test 3', [M(q, ['', '', ''], a) for (q, _), a in zip(D['pic'], 'CACAC')], C['16'], 'Câu', rub=RUB['p'], ab=True),
    chep(C['16'], 'windy racket chicken left phone fit umbrella salad library continue morning fast nice jacket fish running lend hours seat raining'.split())])

# ---------- Day 17
TEN = ['Oskar', 'Mary', 'Freeda']
BAI = ['I think that we study more subjects now than in the past. I quite like having a lot of subjects at school, though, and I enjoy learning most of them. In my opinion the most useful ones are those which help you to find a job. Of course, subjects like Information Technology and Science are important to prepare you for today’s world, but you also need to know English well to talk and listen to people around you.',
       'I love subjects that teach me about the world around me, like Science and Geography. I also think that we should learn about the past. History can help us to understand the world today and perhaps to find answers to modern problems. However, there are some subjects I don’t think we should learn at school. Greek and Latin can be interesting, but I think that you should study them at university because they are difficult and many students my age find them boring.',
       'Most people don’t like classical languages and think Greek and Latin are not as important as Information Technology or Maths. I think they can do a lot to help you in today’s world, though. You need to use your brain to learn them and in today’s world that’s important if you want to find a good job. Of course, subjects like IT or Science are useful, too, but I don’t think they are as important as languages.']
Q2 = ['Who thinks that we might learn important things from the past?', 'Who believes Greek and Latin can help you to find work?', 'Who thinks having many subjects to learn is a good thing?', 'Who says you need to study English to be ready for life?', 'Who thinks Greek and Latin shouldn’t be school subjects?', 'Who says that Information Technology isn’t as useful as a language?', 'Who thinks Science and IT are as important as other subjects?']
W3, W4 = cu(17, ['Pre- Reading', 'Pre-reading · Synonyms and paraphrase']), cu(17, ['Reading', 'Post-reading · Comprehension quiz'])
g = lambda n, t, a: dict(t='gap', no=n, q=f'{t} [[{a}]]')
O = ROOT / 'ket-c-2026-day17'; cat(TK / '12.mp3', O, [(39.6, 53.8), (53.8, 61.9), (61.9, 73.5), (73.5, 87.9), (87.9, 101.5)])
dung('ket-c-2026-day17', 17, '', 'KET Test 3 · Reading & Listening Part 2', dau(17) + [
    giu(17, W3, 'Pre-reading · Synonyms and paraphrase', 'Quiz · 15 câu', 'read'),
    doc('Reading Part 2 · KET Test 3', [M(q, TEN, a, no=i) for i, (q, a) in enumerate(zip(Q2, 'BCAABCA'), 7)], [f'<b>{n.upper()}</b><br>{t}' for n, t in zip(TEN, BAI)], tieude='THE MOST IMPORTANT SCHOOL SUBJECTS', split=True),
    giu(17, W4, 'Post-reading · Comprehension quiz', 'Quiz · 12 câu', 'read'),
    dict(t='Pre-listening · Predict the answer', tag='Pre-listening', boo='gram', sm='Quiz · 15 câu', rub='Choose the best answer. The examples are for prediction practice only; they are not the answers to the recording.',
         pre='<div class="pr-note"><b>SCHOOL BOAT RACE</b><br>When: tomorrow<br>(6) Starting time: ____<br>(7) Clothes you need: ____<br>(8) Day of younger children’s race: ____<br>(9) First prize: ____<br>(10) Souvenir for all students: ____</div>', S=dict(kind='mix', qs=[M(q, o, a) for q, o, a in D['du']])),
    nghe('Listening Part 2 · KET Test 3', [g(6, 'Starting time:', '10.30|10:30|half past ten|half-past ten|10.30 a.m.|10:30 a.m.|10.30 am|10:30 am'), g(7, 'Clothes you need:', 'shorts|a pair of shorts|pair of shorts'), g(8, 'Day of young children’s race:', 'Friday'), g(9, 'First prize:', 'surfboard|a surfboard|new surfboard|a new surfboard'), g(10, 'Souvenir for all students:', 'T-shirt|a T-shirt|T shirt|tshirt')], C['17'],
         rub='For each question, write the correct answer in the gap. Write one word or a number or a date or a time.', pre='<div class="pr-note">You will hear a coach telling some boys and girls about a boat race.<br><b>SCHOOL BOAT RACE</b> · When: tomorrow</div>'),
    chep(C['17'], 'surfboard pair Friday racers souvenir aged lose tomorrow’s sailing takes meeting shorts list begin younger signed prizes swimming first sunglasses'.split())])

# ---------- Day 18
FAIR = ['Last month, all the science teachers at my junior high school decided to set up a biology fair. They asked all the students to plan and make a project for the two-day fair last week. I was in a group with my best friends Wei-ling, Julia and Pedro. All the groups worked hard on their projects for two weeks before the fair.',
        'My group did an experiment to find out what happens to your teeth when you drink sugary drinks: we used three eggs because their shells are similar to the outside of our teeth. We put them into different glasses with cola, apple juice and plain water. Then we checked how the colour changed and took pictures that we pasted on a large whiteboard in the hall.',
        'The other groups from my class worked on a lot of interesting projects, too. It was great to walk around the hall and look at the other students while they worked: one group showed how important light is to grow plants. Another group stopped an apple from turning brown by using lemon juice.',
        'We all worked really hard and at the end of the two weeks our teachers chose the top four projects. They gave a prize to each of them. The top prize went to a group of older students. It’s a pity that my group didn’t get a prize but that’s not so important. I was just pleased we took part and we had a great time together.']
so = lambda qs, n: [dict(q, no=i) for i, q in enumerate(qs, n)]
Q3 = so(de(q3('''How long did the students prepare for the fair?|2 days|1 month|2 weeks
What was the main topic of Anita’s experiment?|eggs|teeth|sugar
Where did the students work on their projects?|in the hall|in a garden|in their classrooms
What did the group who worked on the apple find out?|Apples turn brown when you put them into lemon juice.|Apples don’t change their colour if you use lemon juice.|Brown apples turn white with lemon juice.
How did Anita feel when the teachers chose the best projects?|angry because her group didn’t win|happy because she enjoyed working with her classmates|tired because her group had done a lot of work.'''), 'CBABB'), 14)
L3 = so(de(q3('''Why have Nelly and Bart not met for a long time?|He was in a foreign country.|She changed school.|He was travelling with his Italian uncle.
Why is Nelly wearing a school uniform?|Her own clothes are too old.|She goes to a different school now.|Her old school now has a uniform.
What does Nelly think about uniforms?|They are boring.|She really loves wearing them.|She thinks they are useful.
Why doesn’t Bart like uniforms?|He thinks uniforms are too different.|He thinks everyone looks the same in a uniform.|He thinks most people don’t like uniforms.
How does Nelly feel about her clothes?|She would like to wear them to school sometimes.|She only wants to wear them on Sundays and Saturdays.|She doesn’t like them anymore.'''), 'ABCBA'), 11)
W = cu(18, ['Reading', 'Post-reading · Comprehension quiz']); s = C['18'][0]; s = [s[:2], s[2:6], s[6:]]
O = ROOT / 'ket-c-2026-day18'; cat(TK / '13.mp3', O, [(44.1, 60.7), (60.7, 82.9), (82.9, 112.5)])
dung('ket-c-2026-day18', 18, '', 'KET Test 3 · Reading & Listening Part 3', dau(18) + [
    doc('Reading Part 3 · KET Test 3', Q3, FAIR, tieude='TRENTON BIOLOGY FAIR · by Anita Jones, age 12', split=True),
    giu(18, W, 'Post-reading · Comprehension quiz', 'Quiz · 12 câu', 'read'),
    nghe('Listening Part 3 · KET Test 3', L3, s, rub='You will hear Nelly and Bart talking about school uniforms. For each question, choose the correct answer.'),
    chep(s, 'awful buy changed holiday house mind miss month opinion parents people right term think uncle'.split())])

# ---------- Day 19
VAN = ['Vincent van Gogh {19} born in the Netherlands in 1853. Many people in his family worked in the art world. Vincent had two brothers and three sisters, but he was closest {20} his younger brother Theo.',
       'Vincent enjoyed drawing from the time he was a young boy, but he had a number of other jobs before he decided to work {21} an artist full time. He was a teacher in London and he {22} worked in a bookstore and an art gallery.',
       '{23} Vincent first started drawing he used pencils and watercolour paints as well. He liked to draw pictures of poor people. At the beginning of his career, he used a lot of dark colours and his pictures were often sad. The {24} famous early painting of all was called <i>The Potato Eaters</i>.']
Q4 = [M('', o.split('|'), a, no=i) for i, (o, a) in enumerate(zip(['is|has|was', 'to|at|with', 'like|as|how', 'too|just|also', 'When|While|If', 'much|most|quite'], 'CABCAB'), 19)]
L4 = so(de(q3('''You will hear a girl talking about TV programmes. Which one does she want to watch?|a football match|a TV series|a documentary
You will hear two friends talking about a drawing course. What did the girl enjoy most about the course?|The teacher was great fun.|She learned a lot of new things.|She made new friends.
You will hear a girl talking about going to school. Why doesn’t she want to go with her friend?|because her friend doesn’t walk fast enough|because she enjoys walking alone|because she doesn’t enjoy chatting
You will hear a boy talking about a day out with his grandparents. Why did they go to the lake?|It’s near to where they live.|There are a lot of things to do there.|It was good for swimming.
You will hear a girl talking about a film. Why was the film a surprise?|The actors were very young.|The film wasn’t long enough.|The end was strange.'''), 'BBACA'), 16)
O = ROOT / 'ket-c-2026-day19'; cat(TK / '14.mp3', O, [(27, 46.5), (89.2, 110.5), (176.3, 197.4), (236.5, 254.4), (267.7, 288.7)])
W = cu(19, ['Pre-Reading', 'Pre-reading Part 4 · Grammar'])
dung('ket-c-2026-day19', 19, '', 'KET Test 3 · Reading & Listening Part 4', dau(19) + [
    giu(19, W, 'Pre-reading Part 4 · Grammar', 'Quiz · 15 câu', 'gram'),
    doc('Reading Part 4 · KET Test 3', Q4, VAN, tieude='VINCENT VAN GOGH’S EARLY YEARS', split=True),
    nghe('Listening Part 4 · KET Test 3', L4, C['19'], 'Câu'),
    chep(C['19'], 'record early weekend studied together trying football chatting believe although same myself slowly quiet series learnt grandparents drive students another actors documentary match different serious'.split())])

# ---------- Day 20
MAIL = ['<b>From:</b> Harry<br><b>To:</b> Amanda', 'Hi Amanda,', 'Guess what? <u>Last</u> week I met Perry Stevens, [[a]] pop star. He sat next [[to]] me on the train to Glasgow!',
        'He was really nice and friendly. He was going to visit his grandmother [[who|that]] lives in Glasgow. He said he lived there until a few years [[ago]] and now he really misses Scotland. I told him [[how]] much I loved his music.',
        'He [[gave]] me his email address and told me to write to him if I wanted to see his concert in Edinburgh next December! I can’t believe it!', 'Anyway, write soon!']
MON = ['chicken', 'sandwiches', 'omelettes', 'ice cream', 'potatoes', 'cake', 'strawberries', 'salad']
W = cu(20, ['Pre-Reading', 'Pre-reading Part 5 · Grammar']); s = C['20'][0]; s = [s[:4], s[4:8], s[8:]]
O = ROOT / 'ket-c-2026-day20'; cat(TK / '15.mp3', O, [(99, 113.1), (113.1, 130.8), (130.8, 146.6)])
dung('ket-c-2026-day20', 20, '', 'KET Test 3 · Reading & Listening Part 5', dau(20) + [
    giu(20, W, 'Pre-reading Part 5 · Grammar', 'Quiz · 15 câu', 'gram'),
    doc('Reading Part 5 · KET Test 3', [], MAIL, rub='For each question, write the correct answer. Write ONE word for each gap. Example: (0) Last', tieude='EMAIL', n=6),
    nghe('Listening Part 5 · KET Test 3', [M(q, MON, a, no=i) for i, (q, a) in enumerate(zip(['Fred', 'Yuki', 'Leela', 'Paul', 'Shane'], 'BDFCH'), 21)], s, rub='You will hear Elizabeth talking to her friend about a party. What did each of her friends bring? Example: Elizabeth – G strawberries'),
    chep(s, ['ice cream', 'delicious', 'cakes', 'strawberries', 'thanks', 'potatoes', 'salad', 'birthday', 'brought', 'omelettes', 'food', 'rice', 'great', 'cook', 'party', 'sandwiches', 'cooks', 'cake'])])
