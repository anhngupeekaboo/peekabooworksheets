"""KET C2 Prepare Day 18, bài trên lớp: Ready for A2 Key Test 1, Reading Part 3 + Listening Part 3.
python3 tools/ket-c2-lop/build18.py <track3.mp3>"""
import shutil, sys
from lop import *
out = ROOT / 'ket-c-2026-day18-lop'; shutil.rmtree(out, ignore_errors=True)
cut(sys.argv[1], out, [(125.0, 139.5), (139.5, 154.9), (154.9, 167.6), (167.6, 183.6), (183.6, 199.6)])
V = tu('''summer camp|a place where children stay and do activities during the summer|trại hè
by myself|alone; without another person|một mình, tự mình
flight|a journey by plane|chuyến bay
make friends|to meet people and become friendly with them|kết bạn, làm quen bạn mới
drawing course|a series of lessons about how to draw|khóa học vẽ
improve|to become better, or to make something better|cải thiện, tiến bộ
skill|the ability to do something well|kỹ năng
horse riding|the activity or sport of riding a horse|môn cưỡi ngựa
guitar course|a series of lessons about how to play the guitar|khóa học đàn ghi-ta
miss someone|to feel sad because someone is not with you|nhớ ai đó
promise|to tell someone that you will certainly do something|hứa, lời hứa
holiday|a period of time when you do not work or study and can relax or travel|kỳ nghỉ, chuyến du lịch
amazing|very surprising or very good|đáng kinh ngạc, tuyệt vời
spend time|to use time doing something or being somewhere|dành thời gian
mountain|a very high area of land|núi, vùng núi
brilliant|extremely good or enjoyable|tuyệt vời, xuất sắc
half an hour|thirty minutes|nửa tiếng, 30 phút
by car|using a car to travel|bằng ô tô
indoor|inside a building, not outside|trong nhà
swimming pool|a place filled with water where people can swim|hồ bơi, bể bơi
fully booked|with no rooms or places available because everything has been reserved|đã kín chỗ, đã được đặt hết
campsite|a place where people can put up tents or stay in caravans|khu cắm trại
weather|the conditions outside, such as sun, rain, wind or temperature|thời tiết
mostly|for the largest part; mainly|phần lớn, chủ yếu
foreign|in or from a country that is not your own|nước ngoài, thuộc nước ngoài''')
T = ['I’ve just come back from a summer camp I did in Scotland and I’d like to tell you about it. It was my very first holiday without my family so I was a little worried at first. My mother drove me to the airport early in the morning and by quarter to seven I was on the plane by myself.',
 'The flight lasted one hour and a half. During the journey, I made friends with another girl, Ida, who was going to the same summer camp. She was from Denmark but her English was quite good. When we arrived, we found a young lady waiting for us just outside the airport.',
 'The summer camp only lasted twelve days, but I did so many things that it seemed much longer. In the morning we could do different activities: I really enjoy art so I chose a drawing course and improved my cartoon drawing skills. We also did sports I often do, like horse riding, table tennis and football. Ida also asked me to join the guitar course so now I can play a few songs.',
 'When I came back a few days ago I was glad to see my family again, but I was also a little sad because I was going to miss my new friends from the summer camp. Anyway, Ida and I text each other every day and she promised she will visit me next month.']
read = quiz('''How did Emma feel about leaving?|a bit scared about travelling alone|glad that she was going to a new country|bored because she didn’t like travelling by plane
What did Emma do during the journey?|She chatted with her best friend, who was going to the same summer camp.|She started talking to somebody on the plane.|She met a young lady who worked at the airport.
How long did Emma’s stay at the summer camp?|a few days|less than two weeks|20 days
Which new things did Emma learn at the summer camp?|to play a musical instrument|to draw cartoons|to play several sports
What’s Emma planning to do in the future?|She’s going to a summer camp again next summer.|She’s going to text her new friend every day.|She’s going to meet Ida soon.''', 'ABBAC')
read[2]['q'] = 'How long did Emma stay at the summer camp?'      # đề gốc in nhầm "Emma’s stay"
for i, (q, e) in enumerate(zip(read, ['“I was a little worried at first”, “by myself”.', '“During the journey, I made friends with another girl, Ida”.', '“The summer camp only lasted twelve days”.', '“Ida also asked me to join the guitar course so now I can play a few songs”.', '“she promised she will visit me next month”.'])): q.update(no=14 + i, ex=e)
post = quiz('''Why was this holiday special for Emma?|She went with her whole family.|It was her first holiday without her family.|She flew a plane by herself.
How did Emma feel before the holiday?|Angry with her mother.|Bored at the airport.|A little worried.
What time was Emma on the plane?|At 6:45.|At 6:15.|At 7:15.
How long did the flight take?|Half an hour.|Two and a half hours.|One hour and a half.
Who did Emma meet during the journey?|A girl called Ida.|A young lady from Scotland.|Her best friend from school.
Where was the young lady waiting for Emma and Ida?|Inside the plane.|Just outside the airport.|At the summer camp.
How long did the summer camp last?|Twelve days.|Two weeks.|One month.
What course did Emma choose because she enjoys art?|A guitar course.|A horse-riding course.|A drawing course.
What could Emma do after joining the guitar course?|Draw cartoons better.|Play a few songs.|Win a football match.
How did Emma feel when she returned home?|Angry because the camp was short.|Worried about her schoolwork.|Glad to see her family but a little sad.
How do Emma and Ida keep in touch?|They phone each other every week.|They text each other every day.|They send letters by post.
When is Ida going to visit Emma?|Next month.|Tomorrow morning.|Next week.''', 'BCACABACBCBA')
for i, q in enumerate(post): q['n'] = T[i // 3]
listen = quiz('''Where did Frank go?|to the mountains|to the seaside|to the country
How long did it take to get there?|1h30|30 minutes|almost an hour
Where did Frank stay?|at a hotel|at a friend’s house|in a campsite
Frank thinks the holiday was|boring.|great fun.|too short.
Where’s Frank going next year?|to the same place|He’ll visit a foreign city.|He hasn’t decided yet.''', 'ABBCC')
for i, q in enumerate(listen): q['no'] = 11 + i
A, B = 'A', 'Frank'
segs = [[(A, 'Hi Frank, I hear you’ve just come back. How was your [[holiday]]?'), (B, 'It was [[amazing]]! I’ve [[always]] loved going to the [[beach]] or visiting other [[countries]] in summer, but the two weeks I spent in the mountains were absolutely brilliant.')],
[(A, 'I’d love to go too. Is it far from here?'), (B, 'No, actually it’s quite close, just [[half]] an hour by car. There’s a [[wonderful]] hotel with tennis courts and an [[indoor]] swimming pool. I’m sure you would love it.'), (A, 'Cool! Did you stay there?')],
[(B, 'Unfortunately I couldn’t. It was fully [[booked]]; there was a nice [[campsite]] near the hotel but it was too [[cold]]; anyway, my father’s best [[friend]] lives there, so we stayed there all the time.')],
[(A, 'I’m really glad you had a great time... what was the [[weather]] like?'), (B, 'It was [[mostly]] [[sunny]] and warm. I was [[afraid]] it would rain a lot: you know it may be a little [[boring]] when it rains in the mountains. I hope next time we’ll stay [[longer]]. Two weeks isn’t enough!')],
[(A, 'You mean you’re going there again next year?'), (B, 'Actually, my parents told me they’d like to do something [[different]] next summer. They love visiting [[foreign]] towns so we’ll see what to do before June.'), (A, 'That’s the best thing to do. There’s still a lot of time before next summer.')]]
W = 'afraid always amazing beach booked boring campsite cold countries different foreign friend half holiday indoor longer mostly sunny weather wonderful'.split()
build(18, 'KET Test 1 · Reading &amp; Listening Part 3', V, [
 dict(t='Reading Part 3 · Summer camp in Edinburgh', tag='Reading', boo='read', sm='KET Test · 5 câu', rub='', split=True, S=dict(pas=T, title='SUMMER CAMP IN EDINBURGH · by Emma Lee, age 12', qs=read)),
 dict(t='Post-reading · Comprehension quiz', tag='Post-reading', boo='read', sm='Quiz · 12 câu', rub='Read each paragraph. Choose A, B or C.', S=dict(qs=post)),
 dict(t='Listening Part 3 · Frank’s holiday', tag='Listening', boo='listen', sm='KET Test · 5 câu', rub='You will hear Frank talking about a holiday he had. Choose A, B or C.', S=dict(audio='../audio/full.mp3', qs=listen), extra=script(segs)),
 dict(t='Post-listening · Dictation', tag='Dictation', boo='listen', sm='Dictation · 20 từ', rub='Listen and complete the conversation.', S=dictation(segs), extra=bank(W))])
