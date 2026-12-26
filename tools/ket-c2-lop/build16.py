# Dựng trang bài tập dạy trên lớp KET C2 Prepare Day 16. python3 build16.py <repo> <Ready for A2 Key.pdf> <track1.mp3>
import sys,re,json,subprocess,shutil,html,tempfile
from pathlib import Path
from PIL import Image
repo,pdf,mp3=sys.argv[1:4]; R=Path(repo); OLD=R/'ket-c-2026-day16'; OUT=R/'ket-c-2026-day16-lop'
shutil.rmtree(OUT,ignore_errors=True); (OUT/'img').mkdir(parents=True); (OUT/'audio').mkdir()
tmp=Path(tempfile.mkdtemp())
subprocess.run(['pdftoppm','-r','200','-f','9','-l','20','-png',pdf,str(tmp/'p')],check=True)
K=200/90
def crop(page,name,x0,y0,x1,y1):
    im=Image.open(tmp/f'p-{page:03d}.png').convert('RGB').crop(tuple(int(v*K) for v in (x0,y0,x1,y1)))
    im.save(OUT/'img'/f'{name}.webp',quality=86)
# toạ độ đo trên trang 90 dpi
W=711
for n,(p,b) in {'n1':(9,(86,256,305,408)),'n2':(9,(98,480,300,610)),'n3':(9,(84,682,278,868)),
 'n4':(10,(60,68,230,208)),'n5':(10,(54,270,278,510)),'n6':(10,(58,570,238,730))}.items(): crop(p,n,*b)
q={1:(19,[(112,287,220,397),(312,287,420,397),(516,287,626,397)]),
   2:(19,[(82,508,246,626),(284,514,456,626),(506,518,650,626)]),
   3:(19,[(100,738,236,848),(292,740,440,846),(522,740,612,850)]),
   4:(20,[(54,154,216,262),(268,146,396,256),(460,152,624,252)]),
   5:(20,[(66,374,212,478),(270,374,412,478),(478,376,600,474)])}
for n,(p,bs) in q.items():
    for l,b in zip('abc',bs): crop(p,f'l{n}{l}',*b)
ff=lambda *a:subprocess.run(['ffmpeg','-v','error','-y',*a],check=True)
ff('-i',mp3,'-ac','1','-b:a','80k',str(OUT/'audio/full.mp3'))
for n,(a,b) in enumerate([(51.3,75.2),(110.6,135.1),(168.4,189.4),(227.8,253.5),(292.7,319.8)],1):
    ff('-i',mp3,'-ss',str(a),'-to',str(b),'-ac','1','-b:a','80k',str(OUT/f'audio/s{n}.mp3'))

note=lambda n:f'<img class="ntc" src="../img/n{n}.webp" alt="Notice {n}">'
M=lambda q,o,a,**k:dict(t='mcq',q=q,o=o,a='ABC'.index(a),**k)
pre=[(1,'Which phrase tells us who needs an adult?',['children under 12','use this lift','an adult'],'A'),
(1,'Can a 10-year-old child use the lift alone?',['Yes, without an adult.','No, the child needs an adult.','No, children cannot use this lift.'],'B'),
(1,'Who can use the lift without an adult?',['Children under 12.','People older than 12.','Only adults.'],'B'),
(2,'Which phrase means the writer cannot locate the racket?',['after the match','can’t find ... anywhere','your room'],'B'),
(2,'Where does the writer think the racket might be?',['At the tennis court.','In Kay’s room.','At the sports shop.'],'B'),
(2,'Is the writer sure the racket is in Kay’s room?',['Yes, the writer is certain.','No, the writer is asking.','Yes, Kay has found it.'],'B'),
(3,'Which phrase tells students when to arrive?',['Tuesday competition','at 4.15 p.m.','half an hour before'],'C'),
(3,'What time should students arrive?',['3.45 p.m.','4.15 p.m.','4.45 p.m.'],'A'),
(3,'Why should students arrive early?',['To practise before the competition.','To watch the competition.','To leave the club.'],'A'),
(4,'Which word means “not open”?',['until','weekend','closed'],'C'),
(4,'When will the park open again?',['Before the weekend.','At the weekend.','After next weekend.'],'B'),
(4,'Is the park open now?',['Yes, it is.','No, it is closed.','Only on weekdays.'],'B'),
(5,'Which phrase asks Patrick to reply?',['playing basketball','opposite the library','let me know'],'C'),
(5,'Where are Dave and Jack playing basketball?',['Inside the library.','Opposite the library.','At Patrick’s house.'],'B'),
(5,'What does Dave want Patrick to do?',['Tell Dave if he wants to join them.','Explain where the library is.','Meet Jack after the game.'],'A'),
(6,'Which phrase tells customers the chips cost nothing?',['buy one','free chips','Monday to Friday'],'B'),
(6,'When is the special offer available?',['At weekends.','Monday to Friday.','Every evening.'],'B'),
(6,'What do customers need to buy to get free chips?',['One hamburger.','Two hamburgers.','A drink.'],'A')]
syn=[l.split('|') for l in '''under 12|younger than 12|more than 12|exactly 12
with an adult|without help|accompanied by a grown-up|with a child
can’t find|have already found|have just bought|cannot locate
anywhere|in any place|in one place only|at the tennis court
arrive|leave a place|get to a place|look for a place
half an hour|15 minutes|60 minutes|30 minutes
closed|not open|very busy|open late
until weekend|after next weekend|up to the weekend|during the whole weekend
join us|wait for us|look after us|take part with us
opposite the library|across from the library|inside the library|behind the school
let me know|forget me|tell me|ask someone else
free chips|cheap chips|extra-large chips|chips at no cost
special offer|a deal or promotion|a normal price|a competition
quarter to three|3:15|2:45|2:15
twenty past two|2:40|1:40|2:20'''.split('\n')]
read=[('',['12-year-old children mustn’t use this lift.','You can take this lift alone if you are older than 12.','This lift is for adults only.'],'B'),
('',['Kay lost her racket after playing tennis.','Kay has just found the tennis racket in her room.','The tennis racket may be in Kay’s room.'],'C'),
('',['You will be able to practise before the competition starts.','You should get 30 minutes’ practice before Tuesday.','The diving competition will last half an hour.'],'A'),
('',['The park closes on Saturday and Sunday.','The park will be open again at the weekend.','The park is closed after next weekend.'],'B'),
('What should Patrick do?',['meet Jack to play basketball','tell Dave if he’s going to play basketball','explain where the basketball court is'],'B'),
('',['You can only buy chips at weekends.','You needn’t pay for chips on weekdays.','Hamburgers aren’t sold on Saturdays or Sundays.'],'B')]
tr=[(['Trẻ dưới 12 tuổi không được phép sử dụng thang máy này.','Trẻ dưới 12 tuổi chỉ được dùng thang máy khi có người lớn đi cùng.','Trẻ trên 12 tuổi chỉ được dùng thang máy khi có người lớn đi cùng.'],'B'),
(['Kay, mình vừa tìm thấy vợt tennis trong phòng bạn sau trận đấu hôm qua.','Kay, mình không muốn để vợt tennis trong phòng bạn sau trận đấu hôm nay.','Kay, mình không tìm thấy vợt tennis ở đâu cả. Có phải mình để nó trong phòng bạn sau trận đấu không?'],'C'),
(['Cuộc thi diễn ra lúc 4 giờ 15 thứ Ba. Hãy đến trước nửa tiếng để luyện tập.','Buổi luyện tập diễn ra lúc 4 giờ 15 thứ Ba. Cuộc thi bắt đầu sau nửa tiếng.','Cuộc thi diễn ra lúc 4 giờ 30 thứ Ba. Hãy đến đúng giờ để luyện tập.'],'A'),
(['Công viên chỉ mở cửa vào các ngày cuối tuần.','Công viên đóng cửa cho đến cuối tuần.','Công viên sẽ đóng cửa sau cuối tuần tới.'],'B'),
(['Hãy đến gặp mình nếu bạn muốn rời đi cùng chúng mình.','Hãy nói với mình nơi bạn muốn chơi cùng chúng mình.','Hãy cho mình biết nếu bạn muốn tham gia cùng chúng mình.'],'C'),
(['Mua một phần, được tặng khoai tây chiên miễn phí (ưu đãi từ thứ Hai đến thứ Sáu).','Mua một phần, được giảm giá khoai tây chiên (ưu đãi vào cuối tuần).','Mua hai phần, được tặng hamburger miễn phí (ưu đãi từ thứ Hai đến thứ Sáu).'],'A')]
trq=['CHILDREN UNDER 12 CAN ONLY USE THIS LIFT WITH AN ADULT.','Kay, I can’t find my tennis racket anywhere. Did I leave it in your room after the match?','Tuesday competition at 4.15 p.m. Arrive half an hour before for practice.','PARK CLOSED UNTIL WEEKEND.','Let me know if you want to join us.','Buy one, get free chips (special offer Monday to Friday).']
LQ=['What time does Greta have her tennis match?','What will Tom do next Tuesday?','What did the girl do yesterday?','How’s the boy going home from the station tomorrow?','What is the girl going to eat?']
PO=[(['Twenty past two.','Quarter to three.','Ten to two.'],'ABC'),(['He will go swimming.','He will have a guitar lesson.','He will play tennis.'],'BAC'),
(['She celebrated her grandmother’s birthday.','She went to Mandy’s party.','She studied for a French test.'],'ABC'),(['By bicycle.','By bus.','By car.'],'ABC'),(['Fish soup.','Chicken.','Fruit salad.'],'ABC')]
prel=[M(f'<img class="pic" src="../img/l{i+1}{l}.webp" alt="Picture"><br>'+LQ[i],o,k[j]) for i,(o,k) in enumerate(PO) for j,l in enumerate('abc')]
segs=[[('A','Mum, are you going to your chess course?'),('B','Yes, it’s at [[quarter]] to three. Why?'),('A','I’m playing tennis with Martha this [[afternoon]]. Could you give me a [[lift]] to the court before your course? I need to be there by twenty past two.'),('B','Oh, OK then, but let’s [[hurry]] up: it’s already ten to two!')],
[('A','Have you been to the new [[swimming]] pool? It’s really cool! I went there on Saturday.'),('B','Great! Why don’t we go there together next [[Tuesday]] afternoon, Tom?'),('A','I’d love to but I have a guitar [[lesson]] on that day. If you want, we can go with Katie on [[Thursday]], if she doesn’t have her dance class?'),('B','OK I’ll ask Katie, then.')],
[('A','Did you go to Mandy’s [[party]] yesterday?'),('B','I wanted to, but I had a [[French]] test this morning so I had to study all afternoon. What did you do yesterday?'),('A','I went to a [[restaurant]] with my family. We wanted to celebrate my grandma’s birthday.'),('B','Great! How old is she?'),('A','[[70|seventy]]!')],
[('A','I don’t know how to get home from the station tomorrow [[evening]]. The [[buses]] stop early.'),('B','Isn’t your dad going to pick you up?'),('A','Unfortunately, he’ll be at work, and my mother isn’t in town.'),('B','Don’t worry. I’ll ask my [[brother]]: he’s having dinner with my aunt tomorrow. She lives near the station. I’m sure he can meet you there and [[drive]] you home.'),('A','Thanks, Emma.')],
[('A','Have you [[decided]] what you want? The chicken is very good.'),('B','Mmm, I’d like to have something [[light]]. I’m playing volleyball this afternoon.'),('A','How about fruit salad? I tried it yesterday for dessert and it tasted [[delicious]].'),('B','Actually, I don’t really like having sweet foods for lunch. I think I’ll try the fish [[soup]].'),('A','I’ll have chicken again.')]]
script=''.join(f'<p><b>Câu {i+1}</b></p>'+''.join(f'<p><b>{s}:</b> {re.sub(r"\[\[([^\]|]+)[^\]]*\]\]",r"<u>\1</u>",t)}</p>' for s,t in g) for i,g in enumerate(segs))
bank='hurry French delicious Tuesday soup brother quarter light restaurant swimming evening lift 70 decided Thursday buses afternoon party lesson drive'.split()
lis=[M(LQ[i],['','',''],k) for i,k in enumerate('AAACA')]
P=[('Flashcards','flash','Flashcards','Flashcards · 20 thẻ','','',None),('Matching','match','Matching','Matching · 20 câu','','',None),
('Pre-reading · Notices','read','Pre-reading','Reading · 18 câu','Read the notices. Choose A, B or C.','',dict(qs=[M(q,o,a,n=note(n)) for n,q,o,a in pre])),
('Pre-reading · Synonyms and paraphrase','read','Pre-reading','Quiz · 15 câu','Choose the option with the closest meaning.','',dict(qs=[M(f'<b>{l[0]}</b>',l[1:],a) for l,a in zip(syn,'ABCABCABCABCABC')])),
('Reading Part 1 · KET Test 1','read','Reading','KET Test · 6 câu','For each question, choose the correct answer.','',dict(qs=[M(q,o,a,n=note(i+1)) for i,(q,o,a) in enumerate(read)])),
('Post-reading · English to Vietnamese','read','Post-reading','Quiz · 6 câu','Choose the correct translation.','',dict(qs=[M(trq[i],o,a) for i,(o,a) in enumerate(tr)])),
('Pre-listening · Look at the pictures','gram','Pre-listening','Quiz · 15 câu','Look at each picture. Choose the correct description.','',dict(qs=prel)),
('Listening Part 1 · KET Test 1','listen','Listening','KET Test · 5 câu','For each question, choose the correct picture.','<div class="pr-script" id="script" hidden><b>📄 Lời thoại</b>'+script+'</div>',dict(audio='../audio/full.mp3',qs=lis)),
('Post-listening · Dictation','listen','Dictation','Dictation · 20 từ','Listen and complete the conversations.','<div class="wbank pr-bank" style="position:static;max-height:none"><span class="lbl">🧩 Word bank</span>'+''.join(f'<span class="bw">{w}</span>' for w in bank)+'</div>',dict(kind='dict',segs=[dict(audio=f'../audio/s{i+1}.mp3',lines=g) for i,g in enumerate(segs)]))]
CSS='<style>.pr-ntc{padding:6px;max-width:330px;white-space:normal}.pr-ntc .ntc{display:block;width:100%;height:auto}.pic{height:calc(130px*var(--z,1));max-width:100%;object-fit:contain}.bw{display:inline-block;background:#fff;border:2px solid #7db8f0;border-radius:10px;padding:2px 10px;margin:3px;font-weight:800}.ab .opts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.ab .opt{flex-direction:column;align-items:center;justify-content:space-between}.ab .opt img{display:block;height:calc(110px*var(--z,1));max-width:100%;object-fit:contain;margin:auto}@media(max-width:480px){.ab .opt img{height:72px}.ab .opt{padding:6px 4px}}</style>'
def nav(i): 
    a='<a href="../">← Danh sách bài</a>' if i==1 else f'<a href="../bai-{i-1}/">← Bài {i-1}</a>'
    b='<a href="../">Danh sách bài →</a>' if i==len(P) else f'<a href="../bai-{i+1}/">Bài {i+1} →</a>'
    return f'<nav class="nav">{a}{b}</nav>'
src3=(OLD/'bai-3/index.html').read_text()
for i,(t,boo,tag,sm,rub,extra,S) in enumerate(P,1):
    d=OUT/f'bai-{i}'; d.mkdir()
    if S is None:
        s=(OLD/f'bai-{i}/index.html').read_text()
        s=re.sub(r'<nav class="nav">.*?</nav>',lambda _:nav(i),s,flags=re.S)
    else:
        js='PR.run('+json.dumps(S,ensure_ascii=False).replace('</','<\\/')+');'
        if tag=='Listening': js+="\ndocument.querySelectorAll('.ab .q').forEach((q,i)=>q.querySelectorAll('.opt').forEach((b,j)=>{const m=new Image();m.src='../img/l'+(i+1)+'abc'[j]+'.webp';m.alt='Picture '+'ABC'[j];b.lastChild.append(m)}));"
        body=(f'<section class="card{" ab" if tag=="Listening" else ""}"><h2><span class="tag">{tag}</span> {t}</h2><div class="rub"><p>{rub}</p></div>'
          +('' if tag=='Listening' else extra)+'<div id="m"></div>'+(extra if tag=='Listening' else '')+'<div id="fm"></div></section>\n'+nav(i))
        s=src3
        s=re.sub(r'<title>.*?</title>',f'<title>Bài {i} · {t} · KET C 2026 · Day 16 · PEEKABOO</title>',s)
        s=s.replace('</head>',CSS+'\n</head>',1)
        s=s.replace('DAY 16 · BÀI 3',f'DAY 16 · BÀI {i}')
        s=re.sub(r'<h1>.*?</h1><p>.*?</p>',f'<h1>{t}</h1><p>{sm.split(" · ")[-1]}</p>',s,count=1)
        s=re.sub(r'theme/boo/\w+\.png',f'theme/boo/{boo}.png',s)
        s=re.sub(r'<section class="card">.*?</nav>',lambda _:body,s,flags=re.S)
        s=re.sub(r'<script>\nPR\.run.*?</script>',lambda _:'<script>\n'+js+'\n</script>',s,flags=re.S)
    (d/'index.html').write_text(s)
ix=(OLD/'index.html').read_text()
rows=''.join(f'<a class="ls ws-row" href="bai-{i}/"><b><em>Exercise </em>{i}</b><img src="../theme/boo/{b}.png" alt=""><div><span>{t}</span><small>{sm}</small></div><i>›</i></a>\n' for i,(t,b,_,sm,*_r) in enumerate(P,1))
ix=re.sub(r'(<h2 class="ws-h">Bài tập</h2>\n).*?(<p class="ws-foot">)',lambda m:m[1]+rows+m[2],ix,flags=re.S)
ix=ix.replace('<title>KET C 2026 · Day 16 ·','<title>KET C 2026 · Day 16 · Bài trên lớp ·').replace('<h2 class="ws-h">Bài tập</h2>','<h2 class="ws-h">Bài học trên lớp</h2>')
(OUT/'index.html').write_text(ix)
