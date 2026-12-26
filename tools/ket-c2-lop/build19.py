"""KET C2 Prepare Day 19, bài trên lớp: Ready for A2 Key Test 1, Reading Part 4 + Listening Part 4.
python3 tools/ket-c2-lop/build19.py <track4.mp3>"""
import shutil, sys
from lop import *
out = ROOT / 'ket-c-2026-day19-lop'; shutil.rmtree(out, ignore_errors=True)
cut(sys.argv[1], out, [(60.4, 85.3), (128.3, 151.0), (190.9, 210.4), (253.4, 276.1), (319.6, 340.9)])
V = tu('''experience|knowledge or skill gained by doing something|kinh nghiệm, trải nghiệm
musician|someone who plays or writes music|nhạc sĩ, người chơi nhạc
musical instrument|an object used to make music|nhạc cụ
a variety of|several different types of something|nhiều loại, đa dạng
classical music|traditional music by composers such as Mozart|nhạc cổ điển
jazz|a type of music with a strong rhythm|nhạc jazz
singing course|a series of lessons to learn how to sing|khóa học hát
practise|to do something regularly to improve|luyện tập
skill|the ability to do something well|kỹ năng
capital city|the main city of a country|thủ đô
history|events that happened in the past|lịch sử
explain|to make something clear or easy to understand|giải thích
interesting|making you want to know more|thú vị, hấp dẫn
prefer|to like one thing more than another|thích ... hơn
favourite|liked more than all others|yêu thích nhất
boring|not interesting|nhàm chán
snowboard|to move over snow using a snowboard|trượt ván tuyết
fit|healthy and strong|khỏe mạnh, cân đối
get hurt|to be injured|bị thương
train|to practise for a sport or activity|tập luyện
quarter to five|fifteen minutes before five o’clock|4 giờ 45
match|a sports competition between two teams or players|trận đấu
forecast|a statement about what the weather will be like|dự báo (thời tiết)
sunny|with a lot of sunshine|có nắng, trời nắng
library|a place where people can read or borrow books|thư viện''')
G = [('who / which / that / where', 'who (người), which/that (vật, trường, sự việc), where (nơi chốn)', 'The club that teaches music is new.'),
 ('from ... to ... / at the end of', 'from ... to ... (từ ... đến ...); at the end of ... (vào cuối ...)', 'Choose from piano to drums.'),
 ('prefer + V-ing / to-V', 'prefer + V-ing / to-V (thích hơn); enjoy / practise + V-ing', 'I prefer singing pop songs.'),
 ('all / every / a variety of', 'all + N số nhiều / không đếm được; every + N đếm được số ít; a variety of + N số nhiều', 'All students practise daily.'),
 ('fun và funny', 'fun (vui, thú vị); funny (buồn cười, hài hước)', 'Learning music is fun; the joke was funny.'),
 ('There is / are / was / were', 'is/was + N số ít / không đếm được; are/were + N số nhiều', 'There were many people.')]
pre = quiz('''The new music club ________ offers courses for beginners has great teachers.|who|that|what|where
Students can choose ________ a variety of styles, from classical to jazz.|between|on|at|from
If you prefer ________ the guitar, you can join the evening class.|play|played|playing|to playing
________ student in the music school gets a chance to sing on stage.|Every|All|Many|Few
We watched a ________ comedy show last night and laughed a lot.|fun|funny|funnily|funs
At the end of each course, ________ a concert for family and friends.|there are|there were|there have|there is
The girl ________ won the singing competition is my cousin.|who|which|where|whose
The art lessons run ________ Monday to Friday every week.|in|at|from|of
________ the children in my class enjoy playing music together.|Every|All|Each|One
Do you prefer ________ in a team or practising by yourself?|training|trained|train|trains
Learning a musical instrument is ________ when you enjoy the process.|funny|laugh|fun|jokes
Yesterday, ________ many students in the hall for the show.|there is|there was|there has|there were
That is the sports centre ________ we go snowboarding in winter.|who|where|whom|which
There ________ a music workshop at our school last weekend.|are|were|was|be
________ the teachers at the centre are patient and friendly.|All|Each|Every|Another''', 'BDCABDACBACDBCA')
EX = '''that thay cho vật (the new music club).
choose from: lựa chọn từ.
prefer + V-ing.
Every + danh từ đếm được số ít.
funny: buồn cười, hợp với “laughed a lot”.
There is + danh từ số ít (a concert).
who thay cho người (the girl).
from Monday to Friday.
All + the + danh từ số nhiều.
prefer + V-ing, song song với “practising”.
fun: vui, thú vị.
There were + danh từ số nhiều, thì quá khứ (yesterday).
where chỉ nơi chốn (the sports centre).
There was + danh từ số ít, thì quá khứ (last weekend).
All + the + danh từ số nhiều.'''.split('\n')
for q, e in zip(pre, EX): q['ex'] = e
T = ['The Talent Factory is a new music school {19} has courses for children with no musical experience, as well as young musicians in their first years of playing. You can choose from a {20} of musical instruments including piano, violin and guitar. If you prefer to {21} a singing course, you can choose different styles from classical to jazz, and learn to sing songs from TV shows and pop music.',
 '{22} the courses practise skills like reading music and learning to play an instrument. However, we believe the most important thing we teach our students is that music is {23} because students learn better when they are enjoying themselves. At the end of every course, there {24} a show for family and friends.']
read = quiz('''|who|that|they
|group|band|variety
|join|play|enter
|Every|All|Whole
|funny|enjoyed|fun
|is|are|was''', 'BCABCA')
for i, q in enumerate(read): q['no'] = 19 + i
listen = quiz('''You will hear a boy and a girl talking about a teacher, Ms Thompson. What does she teach?|History|Maths|Geography
You will hear a girl talking about her favourite sport. What sport is it?|going to the gym|snowboarding|skiing
You will hear a boy talking with his mother. What does she want him to do?|make sandwiches for the trip|buy some drinks for the day after|take some books to the library
You will hear a football coach talking to one of the players. When is the next match?|Monday|Thursday|Friday
You will hear two friends talking about what they will do tomorrow. What will the weather be like?|cloudy|rainy|sunny''', 'CBABC')
for i, q in enumerate(listen): q['no'] = 16 + i
segs = [[('A', 'So what do you think about Ms Thompson?'), ('B', 'I really like the way she [[explains]] things. I mean, we’ve already found out lots of [[interesting]] things about the [[countries]] we’re studying this term and not just learning about the [[capital]] cities. She also likes telling us about the [[history]] of these countries or what foods you can eat there.'), ('A', 'I suppose you’re right. Though I still prefer our Maths teacher’s lessons.')],
[('', 'I love all [[winter]] sports. I tried [[skiing]] last winter and I really enjoyed it at first but then it got a bit [[boring]]. In my opinion, there’s nothing better than [[snowboarding]]. Of course, you need to be fit and it’s easier to get hurt. That’s why I always [[train]] at the gym for a month before I go to the mountains.')],
[('A', 'Hi, Mum, I’m back.'), ('B', 'Did you [[remember]] to take the books back to the [[library]]?'), ('A', 'Sure, and I’ve [[bought]] the [[drinks]] for tomorrow’s trip as well.'), ('B', 'OK, here’s what you need to make the [[sandwiches]]. I can’t do that as I have to work this afternoon.'), ('A', 'OK, see you later Mum.')],
[('', 'Henry, don’t forget that this week football [[practice]] is at [[quarter]] to five on Monday, not on [[Tuesday]]. We’re playing against Gillford Junior High on [[Thursday]] at the same place where we played our last game on Sunday. Don’t forget to bring our team’s new [[yellow]] T-shirts, of course.')],
[('A', 'Shall we go for a [[bike]] ride tomorrow?'), ('B', 'I don’t know. I think it might [[rain]] tomorrow...'), ('A', 'No, I don’t think so. The weather [[forecast]] said it’s definitely going to be [[sunny]].'), ('B', 'OK, let’s try it. The last time we went, it started raining while we were [[cycling]], but it stopped after a few minutes.'), ('A', 'Right, see you tomorrow then!')]]
W = 'drinks rain winter skiing quarter explains cycling capital sunny boring bought history library interesting Tuesday practice forecast remember Thursday train yellow sandwiches snowboarding countries bike'.split()
build(19, 'KET Test 1 · Reading &amp; Listening Part 4', V, [
 dict(t='Pre-reading Part 4 · Grammar', tag='Pre-reading', boo='gram', sm='Quiz · 15 câu', rub='Choose A, B, C or D.', pre=bang(G), S=dict(qs=pre)),
 dict(t='Reading Part 4 · The Talent Factory', tag='Reading', boo='read', sm='KET Test · 6 câu', rub='', split=True, S=dict(pas=T, title='THE TALENT FACTORY', qs=read)),
 dict(t='Listening Part 4 · KET Test 1', tag='Listening', boo='listen', sm='KET Test · 5 câu', rub='For each question, choose the correct answer.', S=dict(audio='../audio/full.mp3', qs=listen), extra=script(segs, 'Câu')),
 dict(t='Post-listening · Dictation', tag='Dictation', boo='listen', sm='Dictation · 25 từ', rub='Listen and complete the conversations.', S=dictation(segs), extra=bank(W))])
