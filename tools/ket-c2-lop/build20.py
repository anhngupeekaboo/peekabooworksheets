"""KET C2 Prepare Day 20, bài trên lớp: Ready for A2 Key Test 1, Reading Part 5 + Listening Part 5.
python3 tools/ket-c2-lop/build20.py <track5.mp3>"""
import shutil, sys
from lop import *
out = ROOT / 'ket-c-2026-day20-lop'; shutil.rmtree(out, ignore_errors=True)
cut(sys.argv[1], out, [(114.2, 125.2), (125.3, 136.3), (136.3, 147.9), (147.9, 162.9), (162.9, 177.6)])
V = tu('''school|a place where children go to learn|trường học
bigger|larger in size than something else|lớn hơn
listen|to pay attention to sounds|lắng nghe
speak|to say words or talk to someone|nói
easier|less difficult|dễ dàng hơn
friendly|kind and pleasant to other people|thân thiện
homework|work that students do at home|bài tập về nhà
picture|a photograph or drawing|bức tranh, hình ảnh
concert|a performance of music for people to listen to|buổi biểu diễn âm nhạc
piano|a musical instrument with black and white keys|đàn piano
sing|to make music with your voice|hát
song|a piece of music with words|bài hát
opera|a type of musical performance in which people sing a story|nhạc kịch opera
different|not the same|khác nhau
music|sounds that people enjoy listening to|âm nhạc
instrument|an object used to make music|nhạc cụ
stage|the raised area where performers stand|sân khấu
film|to record moving pictures|quay phim
guitar|a musical instrument with strings|đàn ghi-ta
ticket|a pass that allows you to enter an event or place|vé
drums|musical instruments that you play by hitting them|trống
violin|a musical instrument with strings, played with a bow|đàn vĩ cầm
broken|damaged and not working correctly|bị gãy, bị hỏng
noisy|making a lot of noise|ồn ào
organise|to plan or arrange an event or activity|tổ chức, sắp xếp''')
G = [('So sánh hơn + than', 'adj-er + than (tính từ ngắn); more + adj + than (tính từ dài)', 'This bag is bigger than mine.'),
 ('in / after + thời gian', 'in + khoảng thời gian: sau bao lâu nữa (tương lai); after + mốc / khoảng thời gian: sau khi', 'We meet in two days.'),
 ('Câu hỏi với be', 'Am / Is / Are + S + adj...? (chú ý chủ ngữ số ít, số nhiều)', 'Are your classmates nice?'),
 ('a lot of', 'a lot of + danh từ đếm được số nhiều hoặc danh từ không đếm được (nhiều)', 'She has a lot of books.'),
 ('Đại từ tân ngữ', 'me / you / him / her / it / us / them đứng sau động từ', 'Please call me tonight.'),
 ('have to / has to + V', 'I/you/we/they + have to + V; he/she/it + has to + V', 'I have to study now.')]
pre = quiz('''My new classroom is ________ than the old one on the first floor.|big|biggest|bigger|more big
You will feel much more confident ________ a few weeks of practice.|at|on|by|in
________ the new students in your class kind and helpful?|Are|Is|Do|Does
We have ________ homework to finish before Monday morning.|many|a few|a lot of|several
Please send ________ some photos of your school trip when you get home.|I|me|my|mine
I ________ finish this science project before Friday afternoon.|has to|having to|am have to|have to
This history lesson is ________ interesting than the one we had yesterday.|more|most|much|many
We went out for ice cream ________ two hours of basketball practice.|during|after|since|until
________ your English teacher friendly and patient with beginners?|Are|Do|Is|Does
There are ________ interesting clubs at our school this term.|a lot of|much|a little|every
The teacher gave ________ a very useful dictionary for the course.|we|our|ours|us
My sister ________ practise the violin for an hour every evening.|have to|has to|having to|is have to
Riding a bicycle is ________ than walking to the sports centre.|fast|fastest|faster|more fast
My cousin is moving to a new flat ________ a few months.|in|at|on|of
We ________ to leave right now because the school bus is waiting.|has|have|having|had''', 'CDACBDABCADBCAB')
EX = '''big → bigger + than.
in + khoảng thời gian: sau bao lâu nữa.
Chủ ngữ số nhiều (the new students) → Are.
homework không đếm được → a lot of.
Sau động từ send dùng me.
I + have to + V.
interesting là tính từ dài → more interesting than.
after: sau khi.
Chủ ngữ số ít (your English teacher) → Is.
a lot of + danh từ số nhiều (clubs).
Sau động từ gave dùng us.
My sister + has to + V.
fast → faster + than.
in + khoảng thời gian ở tương lai.
We + have to + V.'''.split('\n')
for q, e in zip(pre, EX): q['ex'] = e
mail = ['<b>From:</b> Andrew<br><b>To:</b> Sylvia', 'Hi Sylvia,', 'I’m glad to hear <u>that</u> you like your new school in Paris. What’s it like? Is it bigger [[than]] your old school here in Bristol? It must be hard to listen to everyone speak French all the time, but I’m sure it will get easier [[in|after]] a few months.',
 '[[Are]] your new classmates friendly? What about the teachers? Do they give you a [[lot]] of homework? Send [[me]] some pictures, please!', 'Well, I [[have]] to go now.', 'Write soon!']
O = ['opera singing', 'drums', 'tickets', 'lights', 'hip hop', 'violin', 'filming', 'guitar']
listen = [M(n, O, a, no=21 + i) for i, (n, a) in enumerate(zip('Akos Olga Shane Jenny Tracy'.split(), 'EHGDF'))]
H, L = 'Harriet', 'Milly'
segs = [[(H, 'Are you coming to our school [[concert]] on Saturday, Aunt Milly?'), (L, 'Sure, Harriet. Are you playing the [[piano]] again?'), (H, 'No, I’m [[singing]] a [[song]] from ‘Rigoletto’.'), (L, 'The [[opera]]?')],
[(H, 'Yes. I love opera! This year we’re [[including]] [[different]] types of music. Akos is singing hip-hop.'), (L, 'So, everyone is singing or playing an [[instrument]]?')],
[(H, 'No. If a student doesn’t want to go on [[stage]], they can help with the show.'), (L, 'I remember Olga [[filmed]] last year’s show.'), (H, 'Yes, but now she’s learning the [[guitar]], so she’s doing that this year.')],
[(L, 'So, no one’s filming the [[show]] this year?'), (H, 'Oh yes. Shane has [[broken]] his arm so he’s doing the filming.'), (L, 'And your sister Jenny?'), (H, 'She wanted to [[organise|organize]] the [[tickets]], but our teacher is doing that. So Jenny’s doing the [[lights]].')],
[(L, 'Oh, OK! And what about Tracy? She loves playing [[drums]], doesn’t she?'), (H, 'Yes, but she’s so [[noisy]] she has to play the [[violin]] [[instead]].'), (L, 'Ha ha! OK, so where can I get a ticket from?')]]
W = 'violin filmed tickets concert instrument guitar opera organise including song noisy stage piano drums broken different singing show instead lights'.split()
build(20, 'KET Test 1 · Reading &amp; Listening Part 5', V, [
 dict(t='Pre-reading Part 5 · Grammar', tag='Pre-reading', boo='gram', sm='Quiz · 15 câu', rub='Choose A, B, C or D.', pre=bang(G), S=dict(qs=pre)),
 dict(t='Reading Part 5 · Email to Sylvia', tag='Reading', boo='read', sm='KET Test · 6 câu', rub='Write ONE word for each gap.', S=dict(pas=mail, title='EMAIL')),
 dict(t='Listening Part 5 · School concert', tag='Listening', boo='listen', sm='KET Test · 5 câu', rub='Harriet is talking to her aunt about a school concert. What will each classmate do?', S=dict(audio='../audio/full.mp3', qs=listen), extra=script(segs)),
 dict(t='Post-listening · Dictation', tag='Dictation', boo='listen', sm='Dictation · 20 từ', rub='Listen and complete the conversation.', S=dictation(segs), extra=bank(W))])
