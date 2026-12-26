"""KET C2 Prepare Day 17, bài trên lớp: Ready for A2 Key Test 1, Reading Part 2 + Listening Part 2.
python3 tools/ket-c2-lop/build17.py <track2.mp3>"""
import shutil, sys
from lop import *
out = ROOT / 'ket-c-2026-day17-lop'; shutil.rmtree(out, ignore_errors=True)
cut(sys.argv[1], out, [(112.1, 137.1), (138.2, 149.2), (150.4, 166.6), (167.9, 172.8), (172.8, 179.8)])
V = [l.split('|') for l in '''take photos|to use a camera to make pictures|chụp ảnh
birthday|the day each year when someone was born|ngày sinh nhật
butterfly|an insect with large, often colourful wings|con bướm
school project|a piece of work done by students for school|dự án, bài tập ở trường
take part in|to join an activity or event|tham gia
contest|an event in which people try to win|cuộc thi
theme|the main subject of something|chủ đề
landscape|a view of an area of land|phong cảnh
sunset|the time when the sun goes down|hoàng hôn
on holiday|away from home for a rest or a trip|đang đi nghỉ
enter a contest|to take part in a competition|tham gia một cuộc thi
prize|something given to the winner of a competition|giải thưởng
photographer|a person whose job or hobby is taking photographs|nhiếp ảnh gia
fan|a person who likes someone or something very much|người hâm mộ
equipment|the things needed for a particular activity|thiết bị, dụng cụ
usual|normal; happening most of the time|thông thường
full price|the normal amount of money you must pay|giá đầy đủ, giá nguyên
collect|to get things together from different people or places|thu, nhận
journey|the act of travelling from one place to another|chuyến đi, hành trình
camera|a device used for taking photographs|máy ảnh'''.split('\n')]
para = quiz('''a natural view of the countryside or coast|a lovely picture|a beautiful landscape|special equipment
in the rain|a dark room|a few years ago|on a wet day
won the first prize|chosen as the best of all|got the second prize|didn’t win any prize
the people who decided the winners of the contest|my friends|my subjects|the judges
didn’t use a camera to take a photo|gave me an old camera|use my mobile to take photos|printing them out
a present received to celebrate the date someone was born|a camera for my birthday|a school project|this year’s theme
in the evening|last summer|sunsets / the sun going down|last November
in a different country|on holiday in Spain|at school|at sea
join / participate in the competition|find out|printing them out|take part in the school photo contest
the person who admires his uncle more than anyone|a magazine photographer|his greatest fan|my father
didn’t understand how their camera worked|diving into the water|used some of them|had to learn how to turn film into photographs
pets|cats|flowers|butterflies
came in second place in the competition|didn’t win any prize|the best of all|got the second prize
his uncle stopped using the camera|he didn’t need any more|takes a long time|had to learn
the main topic of this year’s competition|the Art teacher|this year’s theme|the best of all''', 'BCACBABACBCACAB')
for q in para: q['q'] = '<b>' + q['q'] + '</b>'
T = ['Last November my parents gave me a camera for my birthday. I started taking photos of flowers, butterflies and cats and used some of them for a school project with the Art teacher. When she saw them she told me I should take part in the school photo contest because this year’s theme was ‘Creatures’. I couldn’t believe it when I found out my photo was chosen as the best of all!',
 'I often use my mobile to take photos when I see a beautiful landscape. My favourite subjects are sunsets, especially at sea. Last summer I took a photo of the sun going down when I was on holiday in Spain. It looked as if it was actually diving into the water! I decided to enter the school photo contest because all my friends loved it and said its colours were amazing. I didn’t win any prize but the judges told me it was a lovely picture.',
 'My uncle is a magazine photographer and I’m his greatest fan. A few years ago he gave me an old camera he didn’t need any more. I had to learn how to turn film into photographs. It’s not like printing them out as it takes a long time and you need a dark room and special equipment. Anyway, my father said I should enter the school photo contest with a picture I took of a spider web on a wet day. I’m glad I did because I got the second prize!']
TEN = ['Tanya', 'Gabriel', 'Alexander']
EX = ['Gabriel: “the sun going down”.', 'Tanya: “cats”.', 'Alexander: “on a wet day”.', 'Gabriel: “I often use my mobile to take photos”.', 'Tanya: “chosen as the best of all”.', 'Alexander: “I had to learn how to turn film into photographs”.', 'Gabriel: “on holiday in Spain”.']
read = [M(q, TEN, a, no=i + 7, ex=EX[i]) for i, (q, a) in enumerate(zip(['Who took a photo in the evening?', 'Who took photos of pets?', 'Who took a photo in the rain?', 'Who didn’t use a camera to take a photo?', 'Who won the first prize?', 'Who didn’t understand how their camera worked?', 'Who took a photo in a different country?'], 'BACBACB'))]
D = [('Tanya', 'Last November my parents gave me a camera for my birthday. I started taking photos of flowers, butterflies and cats.'),
 ('Tanya', 'I used some of them for a school project with the Art teacher. When she saw them she told me I should take part in the school photo contest because this year’s theme was ‘Creatures’. I couldn’t believe it when I found out my photo was chosen as the best of all!'),
 ('Gabriel', 'I often use my mobile to take photos when I see a beautiful landscape. My favourite subjects are sunsets, especially at sea.'),
 ('Gabriel', T[1][T[1].index('Last summer'):]), ('Alexander', T[2][:T[2].index(' It’s not like')]), ('Alexander', T[2][T[2].index('It’s not like'):])]
post = quiz('''What did Tanya get for her birthday?|A camera|A photo album|A school project
Which things did Tanya take photos of?|Birds, dogs and trees|Flowers, butterflies and cats|Sunsets, beaches and people
Why did Tanya use some of her photos?|To give them to her parents|To sell them at school|For a school project
What was the theme of the photo contest?|Creatures|Holidays|Landscapes
What does Gabriel usually use to take photos?|A special camera|His mobile phone|His uncle’s camera
What does Gabriel most like taking photos of?|Sunsets, especially at sea|Flowers in a garden|Animals in the countryside
Where was Gabriel when he took the photo of the sun going down?|At school|At home|In Spain
Why did Gabriel decide to enter the photo contest?|His friends liked the photo and its colours|His teacher asked him to take more photos|He wanted to win a camera
What is Alexander’s uncle’s job?|He is a school teacher|He is a magazine photographer|He is a camera shop assistant
What did Alexander’s uncle give him?|An old camera|A new mobile phone|A magazine
What does Alexander need to turn film into photographs?|A mobile phone and a printer|A camera bag and a computer|A dark room and special equipment
What prize did Alexander get?|The first prize|The second prize|No prize''', 'ABCABACABACB')
for i, q in enumerate(post): q['n'] = f'<b>{D[i // 2][0]}</b>\n{D[i // 2][1]}'
pre = quiz('''“Students pay ______.” What type of information should you listen for?|A price / amount of money|A day of the week|A person’s name
Which form is most likely to complete a sentence about how much students must pay?|A place name|A number with a currency unit|A plural object
Which question helps you identify the missing information?|How much does it cost?|Where does the trip go?|Who is going to collect it?
“The ______ teacher will collect the money.” What kind of word is missing?|An adjective describing a place|A school subject|A means of transport
Which topic should you listen for after the word “the” and before “teacher”?|A school subject|A time expression|A price
Which question helps you predict the answer?|Which teacher / subject is mentioned?|How long is the journey?|What should students bring?
“We have to leave school at ______.” What type of answer is needed?|A time|A ticket price|A food item
Which format is most likely to fit this gap?|A person’s full name|A clock time|A plural noun
Which question should you keep in mind while listening?|What time must they leave?|Which subject is the lesson?|What can they photograph?
“We’ll travel by ______.” What information is missing?|A type of transport|A school subject|An amount of money
Which word group is most likely to complete the note?|A vehicle or means of transport|A teacher’s name|A time of day
Which question helps you predict the answer?|How much is the ticket?|How will they get there?|What will they take photos of?
“Don’t leave your ______ at home.” What type of word is most likely missing?|A plural noun naming an object|A verb in the past|A time expression
Which clue helps you predict that the missing word is something students can bring?|“opens at”|“take photos”|“leave school”
Which question should you ask yourself before listening?|What should students remember to bring?|Who will collect the money?|How much will adults pay?''', 'ABABAAABAAABABA')
NOTE = ['Cost of the ticket (students): (6) £ ______', 'Give money to: (7) ______ teacher', 'Time to leave school: (8) ______', 'Travel by: (9) ______', 'Bring: (10) ______']
for i, q in enumerate(pre): q['n'] = 'EGYPTIAN MUSEUM\n' + NOTE[i // 3]
segs = [[('', 'Good Morning, I’m going to tell you what you need to know for next [[Friday’s|Friday\'s|Fridays]] trip to the [[Egyptian]] Museum. First of all, remember that students pay less than adults, so instead of the [[usual]] 8 pounds you will only need to bring 5 pounds [[fifty|50]]; if your parents want to go too, they will have to pay the full price.')],
[('', 'You will go to the museum with the [[history]] teacher but he’s [[ill]] so you can’t give him the money. The [[Maths]] teacher will [[collect]] it tomorrow at the end of her lesson.')],
[('', 'The Museum [[opens]] at half past nine, but we’ll have to leave school and be at the bus station by [[quarter]] past eight because the [[journey]] there is about 45 minutes. We won’t take the [[train]] because it would take longer to get there.')],
[('', 'The Museum has a [[café|cafe]] so you don’t [[need]] to [[bring]] food or [[drink]].')],
[('', 'Remember that you can take [[photos]] [[inside]] the museum so don’t leave your [[cameras]] at [[home]].')]]
W = 'bring café cameras collect drink Egyptian fifty Friday’s history home ill inside journey Maths need opens photos quarter train usual'.split()
listen = dict(audio='../audio/full.mp3', title='EGYPTIAN MUSEUM', pas=['When: <i>Friday</i>', 'Cost of the ticket (students): £ [[5.50|5,50|5.5]]', 'Give money to: [[Maths|Math]] teacher', 'Time to leave school: [[8.15|8:15|quarter past eight|a quarter past eight|8.15 am|8:15 am]]', 'Travel by: [[bus]]', 'Bring: [[cameras]]'])
build(17, 'KET Test 1 · Reading &amp; Listening Part 2', V, [
 dict(t='Pre-reading · Synonyms and paraphrase', tag='Pre-reading', boo='read', sm='Quiz · 15 câu', rub='Choose the option with the closest meaning.', S=dict(qs=para)),
 dict(t='Reading Part 2 · Photo contest', tag='Reading', boo='read', sm='KET Test · 7 câu', rub='', split=True, S=dict(pas=[f'<b>{n.upper()}</b><br>{t}' for n, t in zip(TEN, T)], title='PHOTO CONTEST', qs=read)),
 dict(t='Post-reading · Comprehension quiz', tag='Post-reading', boo='read', sm='Quiz · 12 câu', rub='Read each text. Choose A, B or C.', S=dict(qs=post)),
 dict(t='Pre-listening · Predict the answer', tag='Pre-listening', boo='gram', sm='Quiz · 15 câu', rub='Read each note. Choose the type of information you need.', S=dict(qs=pre)),
 dict(t='Listening Part 2 · Egyptian Museum', tag='Listening', boo='listen', sm='KET Test · 5 câu', rub='Write one word, a number, a date or a time.', S=listen, extra=script(segs)),
 dict(t='Post-listening · Dictation', tag='Dictation', boo='listen', sm='Dictation · 20 từ', rub='Listen and complete the text.', S=dictation(segs), extra=bank(W))])
