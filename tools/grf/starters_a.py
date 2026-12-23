"""Nội dung GRF Starters A do Peekaboo tự soạn. Cách ghi khối bài: xem grf/g.js."""
BOOK,SLUG='GRF Starters A','grf-starters-a'
DAYS={}
def day(key,folders,*bai):DAYS[key]={'day':key,'folders':folders,'bai':list(bai)}
def ch(q,o,p=None,x=None,**k):
    d={'q':q,'o':o};
    if p:d['p']=p
    if x:d['x']=x
    d.update(k);return d
def L(s,p=None):return dict({'w':s},**({'p':p} if p else {}))
def S(s,p=None,q=None):return dict({'s':s},**({'p':p} if p else {}),**({'q':q} if q else {}))
def B(q,a,p=None,x=None):return dict({'q':q,'a':a},**({'p':p} if p else {}),**({'x':x} if x else {}))
YN=lambda q,a,p=None,x=None:dict({'q':q,'o':['Yes','No'],'a':a},**({'p':p} if p else {}),**({'x':x} if x else {}))

# ---------------------------------------------------------------- Day 1: numbers, colours, greetings
NUM='one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split()
day('1',['day1','day1-b'],
 ('Matching: Numbers 1–20','Matching','🧩','Bấm từ trong khung rồi bấm ô trống cạnh con số đúng.',[
  {'t':'match','h':'Numbers 1–10','pairs':[[f'={i+1}',NUM[i]] for i in range(10)]},
  {'t':'match','h':'Numbers 11–20','pairs':[[f'={i+1}',NUM[i]] for i in range(10,20)]}]),
 ('Count and write','Type the answer','✍️','Đếm số sao hoặc làm phép cộng, rồi gõ số bằng chữ tiếng Anh.',[
  {'t':'type','h':'How many stars?','three':1,'items':[{'p':f'*{i}','a':NUM[i-1]} for i in (3,7,1,10,5,8,2,9,4,6)]},
  {'t':'type','h':'Add the numbers','items':[B(f'{NUM[a-1]} + {NUM[b-1]} = _',NUM[a+b-1]) for a,b in ((10,1),(9,3),(7,6),(10,4),(8,7),(9,7),(10,7),(9,9),(12,7),(10,10))]}]),
 ('What colour is it?','Quiz','✅','Nhìn màu sơn và chọn câu trả lời đúng.',[
  {'t':'choice','items':[ch('What colour is it?',[f'It is {c}.' for c in o],'#'+o[0]) for o in (
   ['red','orange','pink'],['blue','purple','green'],['yellow','orange','white'],['green','blue','brown'],['black','grey','brown'],['pink','red','purple'],
   ['orange','yellow','red'],['brown','black','orange'],['purple','pink','blue'],['white','yellow','grey'],['grey','black','white'])]}]),
 ('Colour words: put the letters in order','Letters','🔤','Nhìn màu, bấm các chữ cái theo đúng thứ tự.',[
  {'t':'letters','items':[L(c,'#'+c) for c in 'red blue green black pink purple orange yellow brown white grey'.split()]}]),
 ('Hello! How are you?','Sentences','💬','Phần 1: bấm từ để xếp thành câu. Phần 2: chọn câu trả lời đúng.',[
  {'t':'order','h':'Part 1. Put the words in order','items':[S(x) for x in ("What's your name?","My name is Lucy.","How are you today?","I'm very well, thank you.","How old are you?","I'm seven years old.","Nice to meet you.","This is my friend Ben.")]},
  {'t':'choice','h':'Part 2. Choose the best answer','items':[
   ch("What's your name?",["My name is Anna.","I'm nine years old.","Goodbye!"]),ch('How old are you?',["I'm eight years old.","I'm fine, thank you.","It is blue."]),
   ch('How are you?',["I'm fine, thank you.","I'm Tom.","I'm ten years old."]),ch('Hello!',['Hi!','Goodbye!','Thank you!']),
   ch('Goodbye!',['Bye! See you!','Hello!',"I'm six."]),ch('Nice to meet you.',['Nice to meet you too.',"I'm seven years old.",'It is red.'])]}]),
 ('Listen: New friends','Listening','🎧','Nghe hai bạn nói chuyện rồi làm bài. Có thể nghe lại nhiều lần.',[
  {'t':'choice','h':'Part 1. Listen and choose','au':'new-friends','items':[
   ch("What is the boy's name?",['Sam','Tom','Ben'],x="“My name's Sam.”"),ch("What is the girl's name?",['Grace','Lucy','Anna'],x="“I'm Grace.”"),
   ch('How old is Grace?',['eight','nine','seven'],x="“I'm eight.”"),ch('How old is Sam?',['nine','ten','eight'],x="“I'm nine.”"),
   ch("What is Grace's favourite colour?",['purple','pink','blue'],x="“I love purple!”")]},
  {'t':'bank','h':'Part 2. Complete the conversation','words':['name','meet','are','old','fine','years'],'text':[
   "<b>Sam:</b> Hello! What's your [name]?","<b>Grace:</b> I'm Grace. Nice to [meet] you.","<b>Sam:</b> How [are] you, Grace?","<b>Grace:</b> I'm [fine], thank you.",
   "<b>Sam:</b> How [old] are you?","<b>Grace:</b> I'm eight [years] old."]}],
  {'new-friends':[('B',"Hello! My name's Sam. What's your name?"),('G',"Hi, Sam! I'm Grace."),('B','Nice to meet you, Grace. How are you?'),('G',"I'm fine, thank you. How old are you, Sam?"),('B',"I'm nine years old. And you?"),('G',"I'm eight."),('B',"What's your favourite colour?"),('G','I love purple!'),('B','Purple is nice. My favourite colour is blue.'),('G','Look, my mum is here. Goodbye, Sam!'),('B','Bye, Grace! See you!')]}),
)
# ---------------------------------------------------------------- Day 4: prepositions
W=[('cat-basket','cat','is','in','the basket','under','behind'),('dog-sofa','dog','is','behind','the sofa','under','in front of'),('monkey-chair','monkey','is','on','the chair','under','next to'),
 ('chicken-box','chicken','is','next to','the box','in','on'),('ducks-door','ducks','are','in front of','the door','behind','on'),('spider-clock','spider','is','on','the clock','in','under'),
 ('lizard-chair','lizard','is','under','the chair','on','behind'),('goat-lorry','goat','is','in','the lorry','under','next to'),('elephant-tree','elephant','is','behind','the tree','on','in front of'),
 ('tiger-tree','tiger','is','under','the tree','behind','on'),('sheep-lorry','sheep','are','in front of','the lorry','in','on'),('snake-box','snake','is','in','the box','under','next to'),
 ('horse-flowers','horse','is','next to','the flowers','on','under'),('mouse-books','mouse','is','on','the books','under','next to'),('birds-bus','birds','are','on','the bus','in','under')]
F=[('frog-boat','frog','is','in','the boat','under','behind'),('cow-wall','cow','is','behind','the wall','on','in front of'),('cat-bed','cat','is','on','the bed','under','next to'),
 ('mice-shoe','mice','are','in','the shoe','under','behind'),('dog-bike','dog','is','next to','the bike','on','under'),('giraffe-house','giraffe','is','behind','the house','in','in front of'),
 ('chickens-table','chickens','are','under','the table','on','next to'),('spiders-hat','spiders','are','on','the hat','in','under'),('crocodile-bath','crocodile','is','in','the bath','under','next to'),('sheep-house','sheep','is','in front of','the house','behind','on')]
day('4',['day4'],
 ('Where is it? Prepositions quiz','Quiz','✅','Nhìn tranh, đọc câu hỏi và chọn câu trả lời đúng.',[{'t':'choice','items':[ch(f'Where {v} the {n}?',[f'{r} {o}',f'{a} {o}',f'{b} {o}'],p,f'The {n} {v} <b>{r}</b> {o}.') for p,n,v,r,o,a,b in W]}]),
 ('Fill in the blank','Fill in','✏️','Nhìn tranh, bấm từ đúng, từ sẽ hiện vào chỗ trống.',[{'t':'choice','items':[ch(f'The {n} {v} _ {o}.',[r,a,b],p) for p,n,v,r,o,a,b in F]}]),
 ('Unscramble the sentence','Sentences','🧩','Nhìn tranh, bấm các từ theo đúng thứ tự để thành câu. Bấm lại vào từ để bỏ ra.',[{'t':'order','items':[S(s,p) for p,s in (
  ('dog-car','The dog is in the car.'),('cat-box','The cat is behind the box.'),('monkey-bed','The monkey is under the bed.'),('ducks-tree','The ducks are next to the tree.'),('goat-sofa','The goat is on the sofa.'),
  ('hippo-water','The hippo is in the water.'),('bear-tree','The bear is in front of the tree.'),('frogs-desk','The frogs are under the desk.'),('snake-bag','The snake is next to the bag.'),('horses-fence','The horses are behind the fence.'))]}]),
)
# ---------------------------------------------------------------- Day 22: some/any, much/many/a lot of
day('22',['day22'],
 ('Some or any?','Grammar','📘','Đọc bảng ngữ pháp rồi chọn some hoặc any.',[
  {'t':'note','html':'<table><tr><th>Câu</th><th>Dùng</th><th>Ví dụ</th></tr><tr><td>Khẳng định (+)</td><td><b>some</b></td><td>There are <b>some</b> crayons in the box.<br>There is <b>some</b> milk in the cup.</td></tr><tr><td>Phủ định (−)</td><td><b>any</b></td><td>There aren\'t <b>any</b> kites in the sky.</td></tr><tr><td>Câu hỏi (?)</td><td><b>any</b></td><td>Are there <b>any</b> pencils on the desk?</td></tr></table>'},
  {'t':'choice','fix':1,'items':[ch(q,['some','any'],a=a,x=x) for q,a,x in (
   ('There are _ crayons in my bag.','some','Câu khẳng định dùng some.'),('Is there _ paper on the floor?','any','Câu hỏi dùng any.'),("There aren't _ rulers on the desk.",'any','Câu phủ định dùng any.'),('There is _ juice in the glass.','some','Câu khẳng định dùng some.'),
   ('Are there _ posters in your classroom?','any','Câu hỏi dùng any.'),('There are _ children in the playground.','some','Câu khẳng định dùng some.'),("There isn't _ milk in the kitchen.",'any','Câu phủ định dùng any.'),('Are there _ books in the cupboard?','any','Câu hỏi dùng any.'),
   ('There is _ water in my bottle.','some','Câu khẳng định dùng some.'),("There aren't _ pens in this box.",'any','Câu phủ định dùng any.'))]}]),
 ('Some and any: put the words in order','Sentences','🧩','Bấm các từ theo đúng thứ tự để thành câu.',[{'t':'order','items':[S(x) for x in (
  'There are some pencils on the desk.','Is there any milk in the cup?',"There aren't any rubbers in the box.",'There are some posters on the wall.','Are there any computers in your school?',
  'There is some juice in the kitchen.',"There isn't any paper on the table.",'There are some crayons next to the book.','Are there any chairs in the garden?','There is some rice in the bowl.')]}]),
 ('Much or many?','Grammar','🗂️','Phần 1: xếp từ vào đúng nhóm. Phần 2: chọn much hoặc many.',[
  {'t':'note','html':'Danh từ <b>đếm được</b> (one book, two books) dùng <b>many</b>. Danh từ <b>không đếm được</b> (water, milk) dùng <b>much</b>.'},
  {'t':'sort','h':'Part 1. Countable or uncountable?','groups':['Đếm được (many)','Không đếm được (much)'],'items':[[w,0] for w in ('books','pens','bags','chairs','rulers','posters','crayons')]+[[w,1] for w in ('water','milk','juice','rice','homework','paper')]},
  {'t':'choice','h':'Part 2. Choose much or many','fix':1,'items':[ch(q,['much','many'],a=a,x=x) for q,a,x in (
   ('How _ pens are there in the box?','many','Pens đếm được.'),('How _ milk is there in the glass?','much','Milk không đếm được.'),("There isn't _ rice in the bowl.",'much','Rice không đếm được.'),('How _ chairs are there in the hall?','many','Chairs đếm được.'),
   ("There aren't _ books in my bag.",'many','Books đếm được.'),("I haven't got _ homework today.",'much','Homework không đếm được.'),('How _ children are in your class?','many','Children đếm được.'),("There isn't _ juice in the bottle.",'much','Juice không đếm được.'))]}]),
 ('Much, many or a lot of?','Grammar','📘','Đọc bảng ngữ pháp rồi chọn đáp án đúng.',[
  {'t':'note','html':'<b>many</b> + danh từ đếm được: How <b>many</b> desks are there?<br><b>much</b> + danh từ không đếm được: There isn\'t <b>much</b> water.<br><b>a lot of</b> đi được với cả hai: <b>a lot of</b> books, <b>a lot of</b> juice.'},
  {'t':'choice','fix':1,'items':[ch(q,o,a=a,x=x) for q,o,a,x in (
   ('How _ posters are on the wall?',['much','many','a lot of'],'many','How many + danh từ đếm được.'),('How _ water is in the bottle?',['much','many','a lot of'],'much','How much + danh từ không đếm được.'),
   ('There is _ juice on the table.',['many','a lot of'],'a lot of','Juice không đếm được nên không dùng many.'),("There isn't _ paper in the box.",['much','many'],'much','Paper không đếm được.'),
   ("There aren't _ rulers in the cupboard.",['much','many'],'many','Rulers đếm được.'),('Wow! Ben has got _ toys!',['much','a lot of'],'a lot of','Toys đếm được nên không dùng much.'),
   ('How _ crayons have you got?',['much','many','a lot of'],'many','How many + danh từ đếm được.'),('There is _ rice in the kitchen.',['many','a lot of'],'a lot of','Rice không đếm được nên không dùng many.'),
   ("We haven't got _ milk.",['much','many'],'much','Milk không đếm được.'),('How _ homework have you got?',['much','many','a lot of'],'much','Homework không đếm được.'))]}]),
 ('Grammar review quiz','Quiz','✅','Ôn lại cả bài: some, any, much, many, a lot of.',[{'t':'choice','items':[ch(q,o) for q,o in (
   ('Are there _ pencils in your bag?',['any','much','a']),('There are _ desks in our classroom.',['some','any','much']),("There isn't _ water in the cup.",['any','some','many']),('How _ teachers are there in your school?',['many','much','any']),
   ('How _ juice is there?',['much','many','some']),('There are _ books in the library.',['a lot of','much','any']),("There aren't _ mats on the floor.",['any','some','much']),('There is _ paper on the desk.',['some','many','any']),
   ("I haven't got _ homework.",['much','many','some']),('Is there _ milk in the kitchen?',['any','many','a lot']),('There are _ children in the garden.',['a lot of','any','much']),('How _ windows are there in your house?',['many','much','some']),
   ('There is _ rice on the plate.',['a lot of','many','any']),("There aren't _ kites in the shop.",['many','much','some']),('Have you got _ crayons?',['any','much','a']))]}]),
)
def IT(q,yes,p):
    a,b=('Yes, it is.',"No, it isn't.") if q.startswith('Is') else ('Yes, they are.',"No, they aren't.")
    return dict(q=q,o=[a,b],a=a if yes else b,p=p)
AN='Trước âm nguyên âm (a, e, i, o, u) dùng <b>an</b>. Còn lại dùng <b>a</b>.'
ANQ=lambda items:[ch(f'_ {n}',['a','an'],p,x,a=a) for n,p,a,x in items]
# ---------------------------------------------------------------- Day 2: a/an, singular and plural
day('2',['day2'],
 ('A or an?','Grammar','🍎','Đọc bảng, xếp từ vào đúng nhóm, rồi nhìn tranh chọn a hoặc an.',[
  {'t':'note','html':AN+'<br>Nhìn vào <b>từ đứng ngay sau</b>: <b>an</b> orange, nhưng <b>a</b> big orange.'},
  {'t':'sort','h':'Part 1. Put the words in the right box','groups':['a','an'],'items':[['robot',0],['house',0],['kite',0],['box',0],['watermelon',0],['donkey',0],['apple',1],['orange',1],['umbrella',1],['elephant',1],['armchair',1],['ice cream',1]]},
  {'t':'choice','h':'Part 2. Look and choose','fix':1,'items':ANQ([('apple','apple','an','Apple bắt đầu bằng a.'),('kite','kite','a','Kite bắt đầu bằng k.'),('umbrella','umbrella','an','Umbrella bắt đầu bằng u.'),('robot','robot','a','Robot bắt đầu bằng r.'),
   ('elephant','elephant','an','Elephant bắt đầu bằng e.'),('house','house','a','House bắt đầu bằng h.'),('green armchair','armchair','a','Từ đứng ngay sau là green.'),('old robot','robot','an','Từ đứng ngay sau là old.'),
   ('big elephant','elephant','a','Từ đứng ngay sau là big.'),('small house','house','a','Từ đứng ngay sau là small.'),('ice cream','ice-cream','an','Ice cream bắt đầu bằng i.'),('nice orange','orange','a','Từ đứng ngay sau là nice.')])}]),
 ('One cat, two cats','Type the answer','✍️','Đếm số con vật hoặc đồ vật rồi gõ từ ở dạng số nhiều.',[
  {'t':'note','html':'Có từ hai trở lên thì thêm <b>s</b>: one cat, two cat<b>s</b>. Từ kết thúc bằng <b>x, s, ch, sh</b> thì thêm <b>es</b>: one box, two box<b>es</b>.'},
  {'t':'type','items':[B(f'{n} _',w,p) for n,w,p in (('three','cats','cat*3'),('two','dogs','dog*2'),('four','boxes','box*4'),('five','ducks','duck*5'),('six','birds','bird*6'),('two','robots','robot*2'),('three','elephants','elephant*3'),
   ('four','oranges','orange*4'),('five','kites','kite*5'),('two','watermelons','watermelon*2'),('three','donkeys','donkey*3'),('two','giraffes','giraffe*2'),('four','umbrellas','umbrella*4'))]}]),
 ('Grammar quiz: a, an and plurals','Quiz','✅','Nhìn tranh và chọn đáp án đúng.',[{'t':'choice','items':[ch(q,o,p) for q,o,p in (
   ('_ egg',['an','a'],'egg'),('two _',['cows','cow'],'cow*2'),('_ frog',['a','an'],'frog'),('five _',['apples','apple'],'apple*5'),('_ orange',['an','a'],'orange'),('three _',['boxes','box','boxs'],'box*3'),
   ('_ goat',['a','an'],'goat'),('four _',['kites','kite'],'kite*4'),('_ armchair',['an','a'],'armchair'),('six _',['ducks','duck'],'duck*6'),('_ watermelon',['a','an'],'watermelon'),('two _',['mice','mouses','mouse'],'mouse*2'),
   ('_ elephant',['an','a'],'elephant'),('one _',['horse','horses'],'horse'),('three _',['sheep','sheeps'],'sheep*3'))]},
  {'t':'pairs','h':'Trò chơi: lật thẻ tìm cặp','cards':[['cat','a cat'],['cat*3','three cats'],['elephant','an elephant'],['elephant*2','two elephants'],['box','a box'],['box*4','four boxes']]}]),
)
# ---------------------------------------------------------------- Day 3: animals, this/these, irregular plurals
AN1=[('chicken','chicken','con gà'),('cat','cat','con mèo'),('dog','dog','con chó'),('bird','bird','con chim'),('horse','horse','con ngựa'),('sheep','sheep','con cừu'),('duck','duck','con vịt'),('cow','cow','con bò sữa'),
 ('fish','fish','con cá'),('frog','frog','con ếch'),('mouse','mouse','con chuột'),('goat','goat','con dê'),('bee','bee','con ong'),('donkey','donkey','con lừa'),('donkey*2','donkeys','những con lừa'),('mouse*3','mice','những con chuột')]
day('3',['day3','day3-b'],
 ('Animals flashcards','Flashcards','🐮','Nhìn tranh, đọc to tên con vật, bấm vào thẻ để lật và nghe. Sau đó chơi lật thẻ tìm cặp.',[{'t':'flash','cards':[list(c) for c in AN1]},{'t':'pairs','h':'Trò chơi: lật thẻ tìm cặp','cards':[[p,w] for p,w,_ in AN1[:8]]}]),
 ('Match the animals','Matching','🧩','Bấm từ trong khung rồi bấm ô trống dưới tranh đúng.',[{'t':'match','h':'Part 1','pairs':[[p,w] for p,w,_ in AN1[:8]]},{'t':'match','h':'Part 2','pairs':[[p,w] for p,w,_ in AN1[8:]]}]),
 ('Is this a cat? Are these dogs?','Quiz','✅','Nhìn tranh và chọn câu trả lời đúng.',[{'t':'note','html':'Một con: <b>Is this</b> a cat? Yes, <b>it is</b>. Nhiều con: <b>Are these</b> cats? No, <b>they aren\'t</b>.'},{'t':'choice','fix':1,'items':[IT(*z) for z in (
   ('Is this a cow?',1,'cow'),('Is this a sheep?',0,'goat'),('Are these ducks?',1,'duck*3'),('Are these horses?',0,'donkey*2'),('Is this a mouse?',1,'mouse'),('Are these chickens?',1,'chicken*4'),('Is this a frog?',0,'fish'),
   ('Are these mice?',0,'cat*2'),('Is this a bee?',1,'bee'),('Are these fish?',1,'fish*5'),('Is this a dog?',0,'horse'),('Are these sheep?',1,'sheep*3'),('Is this a donkey?',1,'donkey'),('Are these birds?',0,'bee*4'),('Are these goats?',1,'goat*2'))]}]),
 ('Write the animal','Type the answer','✍️','Nhìn tranh rồi gõ tên con vật. Có hai con trở lên thì viết số nhiều.',[{'t':'type','three':1,'items':[B('_',w,p) for p,w,_ in [AN1[i] for i in (7,2,10,0,14,5,9,3,12,11,15,1,6,13,8,4)]]}]),
 ('Animal riddles','Reading','🔎','Đọc hoặc nghe câu đố rồi chọn đúng con vật.',[{'t':'choice','items':[dict(q=q,o=[{'p':z} for z in o],say=q) for q,o in (
   ('I am small. I have got a long tail. I say “meow”.',('cat','dog','mouse')),('I am big. I am black and white. I give you milk.',('cow','horse','sheep')),('I can swim and I can walk. I have got two legs. I say “quack”.',('duck','frog','fish')),
   ('I am very small and grey. I like cheese.',('mouse','bee','goat')),('I am green. I can jump and swim.',('frog','duck','bird')),('I have got four long legs. I can run fast. People ride me.',('horse','sheep','dog')),
   ('I am white. My coat is soft and warm.',('sheep','cow','cat')),('I am grey. I have got long ears.',('donkey','elephant','mouse')),('I am yellow and black. I can fly. I like flowers.',('bee','bird','chicken')),
   ("I live in water. I can't walk and I can't fly.",('fish','duck','frog')),('I live on a farm. I give you eggs.',('chicken','goat','cow')),('I am your good friend. I say “woof”.',('dog','cat','donkey')))]}]),
 ('One mouse, two mice','Grammar','📘','Đọc bảng danh từ số nhiều đặc biệt rồi làm bài.',[
  {'t':'note','html':'<table><tr><th>Một</th><th>Nhiều</th><th>Một</th><th>Nhiều</th></tr><tr><td>mouse</td><td><b>mice</b></td><td>foot</td><td><b>feet</b></td></tr><tr><td>child</td><td><b>children</b></td><td>tooth</td><td><b>teeth</b></td></tr><tr><td>man</td><td><b>men</b></td><td>sheep</td><td><b>sheep</b></td></tr><tr><td>woman</td><td><b>women</b></td><td>fish</td><td><b>fish</b></td></tr></table>'},
  {'t':'choice','h':'Part 1. Choose the right word','items':[ch(q,o) for q,o in (('one child, three _',['children','childs','child']),('one man, four _',['men','mans','man']),('one woman, two _',['women','womans','woman']),('one foot, two _',['feet','foots','foot']),
   ('one tooth, six _',['teeth','tooths','tooth']),('one sheep, five _',['sheep','sheeps','sheepes']))]},
  {'t':'type','h':'Part 2. Look and write','items':[B(f'{n} _',w,p) for n,w,p in (('two','mice','mouse*2'),('three','children','child*3'),('two','men','man*2'),('three','women','woman*3'),('two','feet','foot*2'),('five','teeth','tooth*5'),('four','sheep','sheep*4'),('three','fish','fish*3'))]}]),
)
# ---------------------------------------------------------------- Day 5: my house
FU=[('television','television','ti vi'),('rug','rug','tấm thảm'),('window','window','cửa sổ'),('sofa','sofa','ghế sô pha'),('lamp','lamp','cái đèn'),('armchair','armchair','ghế bành'),('door','door','cửa ra vào'),('table','table','cái bàn'),('bookcase','bookcase','kệ sách'),
 ('wall','wall','bức tường'),('mirror','mirror','cái gương'),('picture','picture','bức tranh'),('computer','computer','máy vi tính'),('clock','clock','đồng hồ'),('box','box','cái hộp'),('radio','radio','máy ra-đi-ô'),('cupboard','cupboard','tủ có cửa'),('phone','phone','điện thoại'),('mat','mat','thảm chùi chân')]
RO=[('living-room','living room','phòng khách'),('bedroom','bedroom','phòng ngủ'),('dining-room','dining room','phòng ăn'),('hall','hall','sảnh vào nhà'),('bathroom','bathroom','phòng tắm'),('kitchen','kitchen','nhà bếp'),('garden','garden','khu vườn')]
day('5',['day5'],
 ('My house flashcards','Flashcards','🏠','Nhìn tranh, đọc to tên đồ vật, bấm vào thẻ để lật và nghe. Sau đó chơi lật thẻ tìm cặp.',[{'t':'flash','cards':[list(c) for c in FU+RO]},{'t':'pairs','h':'Trò chơi: lật thẻ tìm cặp','cards':[[p,w] for p,w,_ in FU[:8]]}]),
 ('Label the things in the house','Matching','🧩','Bấm từ trong khung rồi bấm ô trống dưới tranh đúng.',[{'t':'match','h':'Part 1','pairs':[[p,w] for p,w,_ in FU[:10]]},{'t':'match','h':'Part 2','pairs':[[p,w] for p,w,_ in FU[10:]]}]),
 ('Is this a sofa? Are these lamps?','Quiz','✅','Nhìn tranh và chọn câu trả lời đúng.',[{'t':'choice','fix':1,'items':[IT(*z) for z in (
   ('Is this a sofa?',1,'sofa'),('Are these lamps?',1,'lamp*3'),('Is this a door?',0,'window'),('Are these clocks?',0,'mirror*2'),('Is this a radio?',1,'radio'),('Are these armchairs?',1,'armchair*2'),('Is this a bookcase?',0,'cupboard'),
   ('Are these phones?',1,'phone*4'),('Is this a mirror?',1,'mirror'),('Are these boxes?',1,'box*3'),('Is this a television?',0,'computer'),('Are these pictures?',1,'picture*2'),('Is this a table?',1,'table'),('Are these computers?',0,'television*2'),('Is this a clock?',1,'clock'))]}]),
 ('Which room is it?','Quiz','🚪','Đọc câu hỏi và chọn đúng căn phòng.',[
  {'t':'choice','h':'Part 1. Choose the picture','items':[dict(q=q,o=[{'p':z} for z in o]) for q,o in (
   ('We sleep in this room.',('bedroom','kitchen','bathroom')),('We cook in this room.',('kitchen','hall','bedroom')),('We can see flowers and trees here.',('garden','living-room','dining-room')),
   ('We watch television in this room.',('living-room','bathroom','kitchen')),('We have a bath in this room.',('bathroom','garden','hall')))]},
  {'t':'choice','h':'Part 2. Choose the word','items':[ch(q,o) for q,o in (('Mum is making lunch. She is in the _.',['kitchen','garden','bedroom']),('We eat dinner at the big table in the _.',['dining room','bathroom','hall']),
   ('The front door is in the _.',['hall','garden','bathroom']),('Ben is in bed. He is in the _.',['bedroom','kitchen','hall']),('The sofa and the television are in the _.',['living room','bathroom','garden']))]}]),
 ('Write the words: rooms and furniture','Type the answer','✍️','Nhìn tranh rồi gõ từ tiếng Anh.',[{'t':'type','h':'Part 1. Things in the house','three':1,'items':[B('_',w,p) for p,w,_ in [FU[i] for i in (4,13,3,2,16,0,10,7,5,17,1,8,12,6,15,11,14,18,9)]]},{'t':'type','h':'Part 2. Rooms','three':1,'items':[B('_',w,p) for p,w,_ in [RO[i] for i in (5,1,6,0,4,3,2)]]}]),
 ('My house','Reading','📖','Đọc hoặc nghe đoạn văn rồi làm bài.',[
  {'t':'audio','f':'my-house'},
  {'t':'bank','h':'Part 1. Listen or read, then complete the text','words':['bedroom','sofa','kitchen','garden','lamp','television','bathroom'],'text':[
   "Hello! I'm Alex and this is my house.",'In the living room there is a big green [sofa]. We sit there and watch [television].','My mum and dad cook in the [kitchen].','My bed and my computer are in my [bedroom]. There is a small [lamp] next to my bed.','We have got a [garden] with trees and flowers. I love my house!']},
  {'t':'choice','h':'Part 2. Yes or no?','fix':1,'items':[YN('The sofa is green.','Yes'),YN('Alex watches television in the kitchen.','No',x='They watch television in the living room.'),YN('The computer is in the bedroom.','Yes'),YN('The lamp is next to the door.','No',x='The lamp is next to the bed.'),YN('There are trees in the garden.','Yes')]}],
  {'my-house':[('B',"Hello! I'm Alex and this is my house."),('B','In the living room there is a big green sofa. We sit there and watch television.'),('B','My mum and dad cook in the kitchen.'),('B','My bed and my computer are in my bedroom. There is a small lamp next to my bed.'),('B','We have got a garden with trees and flowers. I love my house!')]}),
)
# ---------------------------------------------------------------- Day 11: food
FO=[('banana','banana','quả chuối'),('orange','orange','quả cam'),('lemon*2','lemons','những quả chanh vàng'),('pineapple','pineapple','quả dứa'),('mango','mango','quả xoài'),('grapes','grapes','chùm nho'),('kiwi*2','kiwis','những quả kiwi'),('apple','apple','quả táo'),
 ('lime*2','limes','những quả chanh xanh'),('pear*2','pears','những quả lê'),('watermelon','watermelon','quả dưa hấu'),('coconut','coconut','quả dừa'),('bread','bread','bánh mì'),('beans','beans','đậu que'),('peas','peas','đậu Hà Lan'),('rice','rice','cơm'),
 ('potato','potato','củ khoai tây'),('carrot','carrot','củ cà rốt'),('onion','onion','củ hành tây'),('tomato','tomato','quả cà chua'),('pie','pie','bánh nướng nhân'),('egg*2','eggs','những quả trứng'),('sausages','sausages','xúc xích'),('fish-plate','fish','món cá'),
 ('meat','meat','thịt'),('burger*2','burgers','những cái bánh kẹp'),('chips','chips','khoai tây chiên'),('meatballs','meatballs','thịt viên')]
def PICK(cards,i,step=5):
    p,w,_=cards[i];n=len(cards);return dict(q=w,o=[{'p':p}]+[{'p':cards[(i+step*k)%n][0]} for k in (1,2,3)],say=w)
day('11',['day11'],
 ('Food flashcards','Flashcards','🍌','Nhìn tranh, đọc to tên món ăn, bấm vào thẻ để lật và nghe. Sau đó chơi lật thẻ tìm cặp.',[{'t':'flash','cards':[list(c) for c in FO]},{'t':'pairs','h':'Trò chơi: lật thẻ tìm cặp','cards':[[p,w] for p,w,_ in FO[12:20]]}]),
 ('Find the right food','Matching','🔎','Đọc hoặc nghe từ, rồi chọn đúng tranh.',[{'t':'choice','items':[PICK(FO,i) for i in range(28)]}]),
 ('Food words: put the letters in order','Letters','🔤','Nhìn tranh, bấm các chữ cái theo đúng thứ tự.',[{'t':'letters','items':[L(w,p) for p,w,_ in FO if len(w)<9]}]),
 ("Reading and Writing Part 4: At the market",'Reading','📖','Đọc đoạn văn, bấm từ trong khung rồi bấm chỗ trống đúng.',[
  {'t':'bank','words':['bananas','watermelon','onions','bread','eggs','pineapple','sofa','clock'],'text':['<b>At the market</b>',"It's Saturday. Kim and her dad are at the market.",'They want some fruit. Kim gets six long yellow [bananas] and a big green [watermelon]. It is red inside!',
   'Dad gets some carrots and three brown [onions] for the soup. The chickens on the farm give us [eggs], and Kim puts ten in a box.','Then Dad gets some [bread] for breakfast. “Look, Dad!” says Kim. “A [pineapple]! It is yellow inside and I love it!”']},
  {'t':'choice','h':'Read again. Yes or no?','fix':1,'items':[YN('Kim is at the market with her mum.','No',x='Kim is with her dad.'),YN('The bananas are yellow.','Yes'),YN('The watermelon is small.','No',x='It is a big watermelon.'),YN('Kim likes pineapple.','Yes')]}]),
 ('Is it a banana? Yes or no','Reading','✅','Nhìn tranh, đọc câu rồi chọn Yes hoặc No.',[{'t':'choice','fix':1,'items':[YN(q,a,p) for q,a,p in (('This is a banana.','Yes','banana'),('This is a mango.','No','lemon'),('These are eggs.','Yes','egg*3'),('This is an onion.','No','potato'),('These are carrots.','Yes','carrot*3'),
   ('This is a coconut.','Yes','coconut'),('These are pears.','No','apple*3'),('This is rice.','No','bread'),('These are sausages.','Yes','sausages'),('This is a tomato.','Yes','tomato'),('These are chips.','No','beans'),('This is a pie.','Yes','pie'),('These are limes.','No','orange*3'),('This is meat.','No','fish-plate'),('This is a pineapple.','Yes','pineapple'))]}]),
)
# ---------------------------------------------------------------- Day 12: a/an food, like / don't like
LK=lambda items:[ch(q,o,p,x) for q,o,p,x in items]
day('12',['day12'],
 ('A or an? Food and things','Grammar','🍏','Nhìn tranh rồi chọn a hoặc an.',[{'t':'note','html':AN},{'t':'choice','fix':1,'items':[ch(f'This is _ {w}.',['a','an'],p,a='an' if w[0] in 'aeiou' else 'a') for p,w in [(z,z) for z in 'apple banana onion watermelon orange pear egg tomato pineapple mango coconut potato carrot lemon lime'.split()]+[('ice-cream','ice cream'),('umbrella','umbrella'),('elephant','elephant'),('burger','burger'),('armchair','armchair')]]}]),
 ('One or many?','Type the answer','✍️','Nhìn tranh. Một món thì viết a hoặc an kèm tên món. Nhiều món thì viết từ số nhiều.',[
  {'t':'note','html':'Một quả: <b>an apple</b>. Nhiều quả: <b>apples</b>. Nhớ thêm <b>es</b>: tomato<b>es</b>, potato<b>es</b>, mango<b>es</b>.'},
  {'t':'type','three':1,'items':[B('_',a,p) for a,p in (('apples','apple*3'),('an orange','orange'),('pears','pear*4'),('a kiwi','kiwi'),('carrots','carrot*3'),('a lemon','lemon'),('limes','lime*5'),('a mango','mango'),('pineapples','pineapple*2'),('a coconut','coconut'),('watermelons','watermelon*2'),('a burger','burger'),
   ('onions','onion*4'),('a carrot','carrot'),('tomatoes','tomato*3'),('an egg','egg'),('potatoes','potato*4'),('an onion','onion'),('bananas','banana*2'),('a watermelon','watermelon'))]}]),
 ("Listen: like or don't like?",'Listening','🎧','Bấm loa để nghe, rồi chọn người nói thích hay không thích món đó.',[{'t':'choice','fix':1,'items':[dict(q=f'{w}: _',o=['like',"don't like"],a=a,p=p,say=s,x=s) for w,p,a,s in (
   ('bananas','banana*2','like','I like bananas.'),('onions','onion*3',"don't like","You don't like onions."),('burgers','burger*2','like','We like burgers.'),('peas','peas',"don't like","They don't like peas."),('rice','rice','like','My parents like rice.'),
   ('tomatoes','tomato*3',"don't like","I don't like tomatoes."),('grapes','grapes','like','We like grapes.'),('fish','fish-plate',"don't like","My brothers don't like fish."),('watermelon','watermelon','like','They like watermelon.'),('beans','beans',"don't like","You don't like beans."),
   ('eggs','egg*3','like','My parents like eggs.'),('lemons','lemon*2',"don't like","We don't like lemons."))]}]),
 ('Like or likes?','Grammar','📘','Đọc bảng rồi chọn like hoặc likes.',[{'t':'note','html':'I, you, we, they: <b>like</b>. He, she, it, tên một người: <b>likes</b>.'},{'t':'choice','fix':1,'items':[ch(q,['like','likes'],p,a=a) for q,p,a in (
   ('I _ bananas.','banana*2','like'),('She _ mangoes.','mango*2','likes'),('We _ chips.','chips','like'),('Tom _ burgers.','burger','likes'),('They _ carrots.','carrot*3','like'),('My sister _ grapes.','grapes','likes'),('You _ ice cream.','ice-cream','like'),
   ('He _ meatballs.','meatballs','likes'),('Anna and Ben _ rice.','rice','like'),('My mum _ pears.','pear*2','likes'))]},
  {'t':'order','h':'Put the words in order','items':[S('I like apples.'),S("She doesn't like onions."),S("We don't like peas."),S('My brother likes sausages.'),S('Do you like bananas?')]}]),
 ("Likes or doesn't like?",'Grammar','🙂','Đọc về từng bạn rồi chọn đáp án đúng.',[
  {'t':'note','html':'<b>Sam:</b> 😋 burgers, chips, bananas · 😖 onions, fish<br><b>Lucy:</b> 😋 mangoes, rice, eggs · 😖 peas, tomatoes<br><b>Hugo:</b> 😋 meatballs, grapes, bread · 😖 beans, lemons'},
  {'t':'choice','fix':1,'items':[ch(q,['likes',"doesn't like"],p,a=a) for q,p,a in ((f'{n} _ {w}.',p,'likes' if y else "doesn't like") for n,w,p,y in (('Sam','burgers','burger',1),('Sam','onions','onion',0),('Lucy','mangoes','mango',1),('Lucy','peas','peas',0),('Hugo','grapes','grapes',1),('Hugo','beans','beans',0),
   ('Sam','chips','chips',1),('Lucy','tomatoes','tomato',0),('Hugo','bread','bread',1),('Sam','fish','fish-plate',0),('Lucy','rice','rice',1),('Hugo','lemons','lemon',0),('Lucy','eggs','egg*2',1),('Sam','bananas','banana',1),('Hugo','meatballs','meatballs',1)))]}]),
)
# ---------------------------------------------------------------- Day 13: clothes and house
CL=[('shirt','shirt','áo sơ mi'),('watch','watch','đồng hồ đeo tay'),('boots','boots','đôi ủng'),('glasses','glasses','mắt kính'),('shorts','shorts','quần đùi'),('skirt','skirt','chân váy'),('socks','socks','đôi vớ'),('jacket','jacket','áo khoác'),('shoes','shoes','đôi giày'),
 ('hat','hat','cái mũ'),('trousers','trousers','quần dài'),('t-shirt','T-shirt','áo thun'),('jeans','jeans','quần bò'),('dress','dress','váy liền'),('handbag','handbag','túi xách tay'),('bag','bag','cái túi'),('backpack','backpack','ba lô')]
HO=[('bedroom','bedroom','phòng ngủ'),('rug','rug','tấm thảm'),('desk','desk','bàn học'),('chair','chair','cái ghế'),('bookcase','bookcase','kệ sách'),('cupboard','cupboard','tủ có cửa'),('sofa','sofa','ghế sô pha'),('computer','computer','máy vi tính'),('house','house','ngôi nhà'),('kitchen','kitchen','nhà bếp'),('poster','poster','áp phích')]
CH=[('kid-dress','a yellow dress and white shoes'),('kid-jacket','a green jacket and blue jeans'),('kid-tshirt','a red T-shirt and grey shorts'),('kid-skirt','a white shirt and a purple skirt'),('kid-boots','an orange jacket and yellow boots'),('kid-hat','a blue hat and brown trousers')]
day('13',['day13'],
 ('Clothes and house flashcards','Flashcards','👕','Nhìn tranh, đọc to từ, bấm vào thẻ để lật và nghe. Sau đó chơi lật thẻ tìm cặp.',[{'t':'flash','cards':[list(c) for c in CL+HO]},{'t':'pairs','h':'Trò chơi: lật thẻ tìm cặp','cards':[[p,w] for p,w,_ in CL[:8]]}]),
 ('Match the words','Matching','🧩','Bấm từ trong khung rồi bấm ô trống dưới tranh đúng.',[{'t':'match','h':'Part 1. Clothes','pairs':[[p,w] for p,w,_ in CL[:9]]},{'t':'match','h':'Part 2. Clothes and bags','pairs':[[p,w] for p,w,_ in CL[9:]]},{'t':'match','h':'Part 3. The house','pairs':[[p,w] for p,w,_ in HO]}]),
 ('Put the letters in order','Letters','🔤','Nhìn tranh, bấm các chữ cái theo đúng thứ tự.',[{'t':'letters','items':[L(w,p) for p,w,_ in HO+[CL[i] for i in (0,4,6,7,9,10,13)]]}]),
 ('Who is it? Read and find','Reading','🔎','Đọc câu rồi chọn đúng tranh.',[{'t':'choice','items':[dict(q=f'This child is wearing {w}.',o=[{'p':CH[(i+k)%6][0]} for k in (0,2,3)],say=f'This child is wearing {w}.') for i,(p,w) in enumerate(CH)]}]),
 ('What are they wearing?','Reading','👗','Nhìn tranh rồi chọn từ đúng.',[{'t':'choice','items':[ch(q,o,p) for q,o,p in (
   ('The _ is yellow.',['dress','jacket','hat'],'kid-dress'),('The _ is green.',['jacket','skirt','T-shirt'],'kid-jacket'),('The _ are grey.',['shorts','shoes','glasses'],'kid-tshirt'),('The _ is purple.',['skirt','shirt','dress'],'kid-skirt'),('The _ are yellow.',['boots','jeans','socks'],'kid-boots'),('The _ is blue.',['hat','jacket','watch'],'kid-hat'),
   ('The T-shirt is _.',['red','green','white'],'kid-tshirt'),('The jeans are _.',['blue','brown','red'],'kid-jacket'),('The trousers are _.',['brown','yellow','purple'],'kid-hat'),('The shirt is _.',['white','orange','black'],'kid-skirt'))]}]),
)
# ---------------------------------------------------------------- Day 14: this is / these are, wearing
WR=[('T-shirt','t-shirt',0),('socks','socks',1),('dress','dress',0),('shoes','shoes',1),('jacket','jacket',0),('shorts','shorts',1),('skirt','skirt',0),('glasses','glasses',1),('hat','hat',0),('jeans','jeans',1),('shirt','shirt',0),('boots','boots',1),('watch','watch',0),('hats','hat*3',1),('handbag','handbag',0),('jackets','jacket*2',1)]
day('14',['day14'],
 ('This is or These are?','Type the answer','✍️','Nhìn tranh rồi gõ This is hoặc These are.',[{'t':'note','html':'Một món đồ: <b>This is</b> a hat. Nhiều món, hoặc đồ đi theo đôi như shoes, jeans, glasses: <b>These are</b> shoes.'},{'t':'type','items':[B(f"_ {'' if m else 'a '}{w}.",'These are' if m else 'This is',p) for w,p,m in WR]}]),
 ('Match the sentence to the picture','Matching','🧩','Bấm câu trong khung rồi bấm ô trống dưới tranh đúng.',[{'t':'match','pairs':[['t-shirt','This is a T-shirt.'],['t-shirt*2','These are T-shirts.'],['hat','This is a hat.'],['hat*3','These are hats.'],['shoes','These are shoes.'],['watch','This is a watch.'],['glasses','These are glasses.'],['dress','This is a dress.'],['trousers','These are trousers.'],['jacket','This is a jacket.']]}]),
 ('Am, is, are. This, these','Quiz','✅','Đọc câu và chọn đáp án đúng.',[{'t':'choice','items':[ch(q,o,p) for q,o,p in (
   ('I _ wearing a red T-shirt.',['am','is','are'],None),('Sam _ wearing a hat.',['is','am','are'],None),('We _ wearing boots.',['are','is','am'],None),('Lucy _ wearing glasses.',['is','are','am'],None),('They _ wearing jackets.',['are','am','is'],None),('You _ wearing nice shoes.',['are','is','am'],None),
   ('My brother _ wearing jeans.',['is','are','am'],None),('Ben and Anna _ wearing socks.',['are','is','am'],None),('_ is a skirt.',['This','These'],'skirt'),('_ are shorts.',['These','This'],'shorts'),('_ is a shirt.',['This','These'],'shirt'),('_ are boots.',['These','This'],'boots'),('These _ my socks.',['are','is','am'],'socks'),('This _ my bag.',['is','are','am'],'bag'))]}]),
 ("Make sentences: I'm wearing",'Sentences','💬','Bấm các từ theo đúng thứ tự để thành câu.',[{'t':'order','items':[S(x) for x in ("I'm wearing a yellow hat.","I'm wearing blue jeans.","I'm wearing my new shoes.","I'm wearing a green jacket.","I'm wearing a white shirt.","I'm wearing grey socks.","I'm wearing a pink dress today.","I'm wearing big black boots.")]}]),
 ("Make sentences: He's, She's, They're",'Sentences','👫','Phần 1: nhìn tranh, xếp từ thành câu. Phần 2: chọn từ đúng.',[
  {'t':'order','h':'Part 1. Put the words in order','items':[S('He is wearing a green jacket.','kid-jacket'),S('She is wearing a yellow dress.','kid-dress'),S('He is wearing grey shorts.','kid-tshirt'),S('She is wearing a purple skirt.','kid-skirt'),S('She is wearing yellow boots.','kid-boots'),S('He is wearing a blue hat.','kid-hat')]},
  {'t':'choice','h':'Part 2. Choose','items':[ch(q,o) for q,o in (('This is my dad. _ wearing a brown jacket.',["He's","She's","They're"]),('This is my mum. _ wearing a long skirt.',["She's","He's","They're"]),('Look at the children. _ wearing red hats.',["They're","He's","She's"]),('This is my sister. _ wearing glasses.',["She's","He's","They're"]))]}]),
)
# ---------------------------------------------------------------- Day 6: there is / there are, prepositions
def LP(s,*p):return dict(q='Which picture is right?',o=[{'p':z} for z in p],say=s,x=s)
day('6',['day6'],
 ('There is or There are?','Grammar','🏡','Đọc bảng, nhìn tranh rồi chọn There is hoặc There are.',[
  {'t':'note','html':'Một: <b>There is</b> a dog. Nhiều: <b>There are</b> two dogs. Câu hỏi: <b>Is there</b> a dog? <b>Are there</b> two dogs?'},
  {'t':'choice','fix':1,'items':[ch(f'_ {r}',['There is','There are'],p,a=a) for r,p,a in (('a cat on the bed.','cat-bed','There is'),('two birds on the bus.','birds-bus','There are'),('a frog in the boat.','frog-boat','There is'),('two mice in the shoe.','mice-shoe','There are'),('a goat on the sofa.','goat-sofa','There is'),
   ('two chickens under the table.','chickens-table','There are'),('a hippo in the water.','hippo-water','There is'),('two horses behind the fence.','horses-fence','There are'),('a spider on the clock.','spider-clock','There is'),('two frogs under the desk.','frogs-desk','There are'))]},
  {'t':'order','h':'Put the words in order','items':[S('There is a lamp on the desk.'),S('There are two chairs in the kitchen.'),S('Is there a rug in your bedroom?'),S('There are four books on the table.')]}]),
 ('Listen and choose the picture','Listening','🎧','Bấm loa để nghe câu, rồi chọn đúng tranh.',[{'t':'choice','items':[LP(*z) for z in (
  ('The cat is in the basket.','cat-basket','cat-bed','cat-box'),('The dog is behind the sofa.','dog-sofa','dog-car','dog-bike'),('The monkey is under the bed.','monkey-bed','monkey-chair','lizard-chair'),('The snake is next to the bag.','snake-bag','snake-box','cat-box'),('The mouse is on the books.','mouse-books','mice-shoe','spider-clock'),
  ('The cow is behind the wall.','cow-wall','horses-fence','sheep-house'),('The goat is in the lorry.','goat-lorry','goat-sofa','dog-car'),('The ducks are in front of the door.','ducks-door','ducks-tree','frogs-desk'),('The giraffe is behind the house.','giraffe-house','sheep-house','elephant-tree'),('The chickens are under the table.','chickens-table','frogs-desk','chicken-box'))]}]),
 ('In, on, under, behind, next to, between, above','Fill in','✏️','Nhìn tranh, bấm từ trong khung rồi bấm chỗ trống đúng.',[
  {'t':'bank','words':['in','on','under','behind','next to','between','above','in front of'],'items':[B('The crocodile is _ the bath.','in','crocodile-bath'),B('The spiders are _ the hat.','on','spiders-hat'),B('The lizard is _ the chair.','under','lizard-chair'),B('The horses are _ the fence.','behind','horses-fence'),
   B('The horse is _ the flowers.','next to','horse-flowers'),B('The dog is _ the two boxes.','between','dog-between'),B('The bird is flying _ the tree.','above','bird-above'),B('The sheep is _ the house.','in front of','sheep-house')]},
  {'t':'choice','h':'Choose the right word','items':[ch(q,o) for q,o in (('We sleep _ a bed.',['in','behind','above']),('The fish is _ the water.',['in','on','next to']),('B is _ A and C.',['between','under','on']),('The sun is _ the houses.',['above','under','in']))]}]),
)
# ---------------------------------------------------------------- Day 17: review
day('17',['day17','day17-b'],
 ('Look and read: yes or no?','Quiz','✅','Nhìn tranh, đọc câu rồi chọn Yes hoặc No.',[{'t':'choice','fix':1,'items':[YN(q,a,p) for q,a,p in (('This is a bedroom.','Yes','bedroom'),('This is a kitchen.','No','bathroom'),('These are clocks.','Yes','clock*3'),('This is a sofa.','No','armchair'),('These are tables.','No','chair*2'),('This is a living room.','Yes','living-room'),
   ('This is a window.','Yes','window'),('These are horses.','Yes','horse*2'),('This is a cow.','No','goat'),('These are lamps.','Yes','lamp*2'),('This is a dining room.','No','bedroom'),('This is a mirror.','No','picture'),('These are cows.','Yes','cow*3'),('This is a kitchen.','Yes','kitchen'),
   ('These are sheep.','Yes','sheep*4'),('This is a garden.','Yes','garden'),('This is a phone.','No','radio'),('These are bananas.','No','carrot*2'),('This is a bathroom.','No','hall'),('These are kiwis.','Yes','kiwi*3'))]}]),
 ('Reading and Writing Part 3: Spell the words','Letters','🔤','Nhìn tranh, bấm các chữ cái theo đúng thứ tự.',[{'t':'letters','items':[L(w,p) for w,p in (('bathroom','bathroom'),('bedroom','bedroom'),('kitchen','kitchen'),('grapes','grapes'),('garden','garden'),('sofa','sofa'),('clock','clock'),('horse','horse'),('cow','cow'),('banana','banana'))]}]),
 ("Reading and Writing Part 4: Grandma's house",'Reading','📖','Đọc đoạn văn, bấm từ trong khung rồi bấm chỗ trống đúng.',[
  {'t':'bank','words':['kitchen','chickens','trees','sofa','bed','eggs','shoe','lemon'],'text':["<b>Grandma's house</b>","My grandma's house is on a farm. There is a big garden with flowers and [trees].",'Grandma has got six brown [chickens]. They give us [eggs] for breakfast.','Grandma makes pies in the [kitchen]. We sit on the green [sofa] in the living room and watch television.','At night I sleep in a small [bed] next to the window. I love this house!']},
  {'t':'choice','h':'Choose the best name for the story','items':[ch('What is the best name for this story?',["A nice house on a farm",'My new bike','At the beach'])]}]),
 ('Grammar review','Quiz','📘','Ôn lại giới từ, this is và these are.',[{'t':'choice','items':[ch(q,o,p) for q,o,p in (('The mouse is _ the books.',['on','under','in'],'mouse-books'),('The lizard is _ the chair.',['under','on','behind'],'lizard-chair'),('The dog is _ the bike.',['next to','on','in'],'dog-bike'),('The sheep is _ the house.',['in front of','behind','on'],'sheep-house'),
   ('The cow is _ the wall.',['behind','on','under'],'cow-wall'),('The dog is _ the boxes.',['between','on','under'],'dog-between'),('The frog is _ the boat.',['in','under','behind'],'frog-boat'),('_ a banana.',['This is','These are'],'banana'),('_ bananas.',['These are','This is'],'banana*3'),('_ a cow.',['This is','These are'],'cow'),
   ('_ grapes.',['These are','This is'],'grapes'),('_ a clock.',['This is','These are'],'clock'),('_ feet.',['These are','This is'],'foot*2'),('There _ two birds on the bus.',['are','is'],'birds-bus'),('There _ a cat behind the box.',['is','are'],'cat-box'))]}]),
 ('Reading and Writing Part 5: Look and answer','Reading','🔎','Nhìn tranh, đọc câu hỏi rồi gõ một từ hoặc một con số.',[{'t':'type','items':[B('Where is the cat? In the _.','basket','cat-basket'),B('How many birds are there? _',['two','2'],'birds-bus'),B("What's the goat on? The _.",'sofa','goat-sofa'),B('What animal is in the bath? A _.','crocodile','crocodile-bath'),B('What colour is the car? _','red','dog-car'),
   B('Where are the mice? In the _.','shoe','mice-shoe'),B('What animal is under the bed? A _.','monkey','monkey-bed'),B('How many frogs are there? _',['two','2'],'frogs-desk'),B('What colour is the bag? _','blue','snake-bag'),B('Where are the spiders? On the _.','hat','spiders-hat')]}]),
)
# ---------------------------------------------------------------- Day 20: a/an, have got / has got
HG='I, you, we, they: <b>have got</b> / <b>haven\'t got</b>. He, she, it: <b>has got</b> / <b>hasn\'t got</b>.'
day('20',['day20'],
 ('A or an? Body and monsters','Grammar','👂','Đọc từ rồi chọn a hoặc an.',[{'t':'note','html':AN},{'t':'choice','fix':1,'items':[ch(f'_ {w}',['a','an'],p,a='an' if w[0] in 'aeiou' else 'a') for w,p in (('ear','ear'),('nose','nose'),('eye','eye'),('mouth','mouth'),('arm','arm'),('hand','hand'),('leg','leg'),('foot','foot'),('alien','alien'),('monster','monster'),('elephant','elephant'),('robot','robot'),('ugly monster',None),('big ear',None),('old robot',None))]}]),
 ('Have got or has got?','Grammar','📘','Đọc bảng rồi chọn đáp án đúng.',[{'t':'note','html':HG},{'t':'choice','fix':1,'items':[ch(q,['have got','has got'],a='has got' if h else 'have got') for q,h in (('I _ two eyes.',0),('He _ a big nose.',1),('They _ long arms.',0),('My monster _ three eyes.',1),('We _ two ears.',0),('The robot _ square feet.',1),('You _ a nice smile.',0),('My friend _ black hair.',1),
   ('The aliens _ green faces.',0),('It _ four legs.',1),('Lucy _ blue eyes.',1),('Ben and Tom _ short hair.',0),('The giraffe _ long legs.',1),('Spiders _ eight legs.',0),('My sister _ a doll.',1))]}]),
 ("Meet the monsters: has got, hasn't got",'Reading','👾','Nhìn tranh, đọc câu rồi chọn đáp án đúng.',[{'t':'choice','fix':1,'items':[ch(q,['has got',"hasn't got"],p,a='has got' if y else "hasn't got") for q,p,y in (('The monster _ three eyes.','monster',1),('The monster _ purple hair.','monster',1),('The monster _ shoes.','monster',0),('The alien _ four arms.','alien',1),('The alien _ hair.','alien',0),
   ('The robot _ two arms.','robot',1),('The robot _ hair.','robot',0),('The snake _ legs.','snake',0),('The elephant _ big ears.','elephant',1),('The bird _ two legs.','bird',1),('The fish _ arms.','fish',0),('The tiger _ a tail.','tiger',1))]},
  {'t':'choice','h':"Haven't got or hasn't got?",'fix':1,'items':[ch(q,["haven't got","hasn't got"],a=a) for q,a in (("We _ tails.","haven't got"),("My dad _ long hair.","hasn't got"),("Cats _ wings.","haven't got"))]}]),
 ('Put the words in order','Sentences','🧩','Bấm các từ theo đúng thứ tự để thành câu.',[{'t':'order','items':[S(x) for x in ('The alien has got four arms.','My monster has got purple hair.',"The robot hasn't got hair.",'We have got two hands.','I have got brown eyes.',"Snakes haven't got legs.",'Have you got a teddy bear?','She has got long black hair.')]}]),
 ('Have got: final quiz','Quiz','✅','Ôn lại cả bài.',[{'t':'choice','items':[ch(q,o) for q,o in (('She _ blue eyes.',['has got','have got','got has']),('They _ two ears.',['have got','has got','got have']),('My robot _ a big mouth.',['has got','have got','got']),('We _ four legs.',["haven't got","hasn't got",'has got']),('It _ a long tail.',['has got','have got','got has']),
   ('I _ three eyes.',["haven't got","hasn't got",'has got']),('Ben _ two hands.',['has got','have got',"haven't got"]),('Spiders _ eight legs.',['have got','has got',"hasn't got"]),('A fish _ feet.',["hasn't got","haven't got",'have got']),('You _ brown hair.',['have got','has got',"hasn't got"]),
   ('_ you got a brother?',['Have','Has','Are']),('_ the alien got a nose?',['Has','Have','Is']),('Has she got a dog? Yes, she _.',['has','have','is']),('Have they got a cat? No, they _.',["haven't","hasn't","aren't"]),('The elephants _ big ears.',['have got','has got',"hasn't got"]))]}]),
)
# ---------------------------------------------------------------- Day 9: family and adjectives
FA=[('mother','mother','mẹ'),('father','father','bố'),('girl','sister','chị, em gái'),('boy','brother','anh, em trai'),('grandmother','grandmother','bà'),('grandfather','grandfather','ông'),('baby','baby','em bé'),('family','family','gia đình'),('friends','friends','những người bạn'),
 ('clown','funny','vui nhộn'),('happy','happy','vui'),('sad','sad','buồn'),('silly','silly','ngốc nghếch, nghịch'),('elephant','big','to'),('mouse','small','nhỏ'),('window*2','windows','những cửa sổ'),('house*3','houses','những ngôi nhà'),('tree*3','trees','những cái cây'),('clock*2','clocks','những đồng hồ')]
day('9',['day9'],
 ('Family flashcards','Flashcards','👨‍👩‍👧','Nhìn tranh, đọc to từ, bấm vào thẻ để lật và nghe. Sau đó chơi lật thẻ tìm cặp.',[{'t':'flash','cards':[list(c) for c in FA]},{'t':'pairs','h':'Trò chơi: lật thẻ tìm cặp','cards':[[p,w] for p,w,_ in FA[:8]]}]),
 ('Match the words','Matching','🧩','Bấm từ trong khung rồi bấm ô trống dưới tranh đúng.',[{'t':'match','h':'Part 1. My family','pairs':[[p,w] for p,w,_ in FA[:9]]},{'t':'match','h':'Part 2. Adjectives and things','pairs':[[p,w] for p,w,_ in FA[9:]]}]),
 ('Reading and Writing Part 3: Family words','Letters','🔤','Nhìn tranh, bấm các chữ cái theo đúng thứ tự.',[{'t':'letters','items':[L(w,p) for p,w,_ in FA[:9]]}]),
 ('Who is it? Write the word','Type the answer','✍️','Đọc câu gợi ý rồi gõ từ về gia đình.',[{'t':'type','items':[B(q,a) for q,a in (("My father's mother is my _.",['grandmother','grandma']),("My mother's father is my _.",['grandfather','grandpa','granddad']),("My mother's daughter is my _.",'sister'),("My father's son is my _.",'brother'),("He is a boy. He is Mum's son. He is my _.",'brother'),
   ('He is very young. He sleeps a lot and drinks milk. He is a _.','baby'),("She isn't a boy. She is a _.",'girl'),('I like Tom. We play at school every day. He is my _.','friend'),('Mum, Dad, my sister and I are a _.','family'),("My grandma's son is my _.",['father','dad','uncle']))]}]),
 ('Reading and Writing Part 4: My family','Reading','📖','Đọc đoạn văn, bấm từ trong khung rồi bấm chỗ trống đúng.',[
  {'t':'bank','words':['grandmother','brother','baby','dog','house','happy','ruler','carrot'],'text':['<b>My family</b>',"Hi! I'm Grace. I live in a big [house] with my family.","My dad's mum lives with us. She is my [grandmother] and she tells me funny stories.",'I have got one big [brother]. His name is Hugo and he is ten. We have got a new [baby] sister too. She is very small.','Our [dog] is called Max. He runs in the garden and says “woof”. We all play with him and we are very [happy].']},
  {'t':'choice','h':'Yes or no?','fix':1,'items':[YN("The girl's name is Grace.",'Yes'),YN('Hugo is a baby.','No',x='Hugo is ten.'),YN('Max is a cat.','No',x='Max is a dog.'),YN('Grandma tells funny stories.','Yes')]}]),
 ('Reading and Writing Part 5: Look and write one word','Reading','🔎','Nhìn tranh, đọc câu hỏi rồi gõ một từ.',[{'t':'type','items':[B(q,a,p) for q,a,p in (('Is the man old or young? _','old','grandfather'),('Who is this? It is a _.','baby','baby'),('How many boys are there? _',['one','1'],'boy'),('Is the girl happy or sad? _','sad','sad'),('Is the boy happy or sad? _','happy','happy'),('What animal is it? A _.','donkey','donkey'))]}]),
)
# ---------------------------------------------------------------- Day 10: possessive 's, opposites
OP=[('big','small'),('long','short'),('happy','sad'),('old','young'),('new','old'),('clean','dirty'),('beautiful','ugly'),('good','bad')]
day('10',['day10'],
 ("Ben's family: possessive 's",'Grammar','👪',"Đọc về gia đình của Ben rồi chọn từ đúng.",[
  {'t':'note','html':"Thêm <b>'s</b> sau tên người để nói “của ai”: <b>Ben's</b> dog là con chó của Ben.<br><br><b>Ben's family:</b> grandfather <b>Jack</b>, grandmother <b>Rose</b>, father <b>Mark</b>, mother <b>Kim</b>, sister <b>Lucy</b>, brother <b>Sam</b>. Jack and Rose are Mark's mum and dad."},
  {'t':'bank','words':['mother','father','sister','brother','grandmother','grandfather'],'items':[B(q,a) for q,a in (("Kim is Ben's _.",'mother'),("Mark is Lucy's _.",'father'),("Lucy is Sam's _.",'sister'),("Sam is Lucy's _.",'brother'),("Rose is Ben's _.",'grandmother'),("Jack is Sam's _.",'grandfather'))]},
  {'t':'choice','h':'Now choose','items':[ch(q,o) for q,o in (("Jack is Mark's _.",['father','brother','sister']),("Rose is Mark's _.",['mother','sister','grandmother']),("Lucy is Kim's _.",['daughter','sister','mother']),("Ben is Jack's _.",['grandson','father','brother']))]}]),
 ("Whose is it? Put the words in order",'Sentences','🧩',"Bấm các từ theo đúng thứ tự để thành câu có 's.",[{'t':'order','items':[S(x,p) for x,p in (("It is my brother's robot.",'robot'),("This is Grandpa's watch.",'watch'),("This is my sister's dress.",'dress'),("These are Dad's shoes.",'shoes'),("Where is Lucy's kite?",'kite'),("This is Mum's handbag.",'handbag'),("Ben's cat is grey.",'cat'),("My friend's house is small.",'house'))]}]),
 ('Opposites: match the pairs','Matching','🔁','Bấm từ trong khung rồi bấm ô trống cạnh từ trái nghĩa.',[{'t':'match','txt':1,'pairs':[[a,b] for a,b in OP]}]),
 ('Opposites in sentences','Quiz','✅','Đọc câu rồi chọn từ trái nghĩa đúng.',[{'t':'choice','items':[ch(q,o,p) for q,o,p in (("The elephant isn't small. It is _.",['big','young','short'],'elephant'),("The mouse isn't big. It is _.",['small','old','long'],'mouse'),("The snake isn't short. It is _.",['long','happy','clean'],'snake'),("The girl isn't happy. She is _.",['sad','new','big'],'sad'),
   ("Grandpa isn't young. He is _.",['old','small','dirty'],'grandfather'),("The boy isn't sad. He is _.",['happy','ugly','long'],'happy'),("My shoes aren't clean. They are _.",['dirty','young','sad'],None),("This isn't an old book. It is _.",['new','young','short'],None),("The princess isn't ugly. She is _.",['beautiful','dirty','bad'],None))]}]),
 ('Look at the pictures: choose the right answer','Quiz','🔎','Nhìn tranh rồi chọn câu đúng.',[{'t':'choice','items':[ch(q,o,p) for q,o,p in (('How is the girl?',['She is sad.','She is happy.','She is old.'],'sad'),('How is the boy?',['He is happy.','He is sad.','He is a baby.'],'happy'),('Who is this?',['a baby','a grandfather','a mother'],'baby'),('Is the giraffe short?',["No, it isn't.",'Yes, it is.'],'giraffe'),
   ('Where is the dog?',['in the car','under the car','next to the car'],'dog-car'),('What is it?',['a donkey','a horse','a goat'],'donkey'),('Is the mouse big?',["No, it isn't.",'Yes, it is.'],'mouse'),('What colour is the kiwi inside?',['green','blue','purple'],'kiwi'),('Who is this?',['a clown','a teacher','a baby'],'clown'),('How many cats are there?',['four','three','five'],'cat*4'),
   ('Where are the horses?',['behind the fence','on the fence','under the fence'],'horses-fence'),('What are these?',['shoes','socks','boots'],'shoes'),('Is this a sheep?',["Yes, it is.","No, it isn't."],'sheep'),('How old is Grandpa?',['He is old.','He is young.'],'grandfather'),('What is this?',['an umbrella','a hat','a kite'],'umbrella'))]}]),
)
# ---------------------------------------------------------------- Day 19: body, toys, monsters
BO=[('mouth','mouth','miệng'),('foot*2','feet','hai bàn chân'),('ear','ear','tai'),('arm','arm','cánh tay'),('eye','eye','mắt'),('face','face','khuôn mặt'),('leg','leg','chân'),('tail','tail','cái đuôi'),('hair','hair','tóc'),('hand','hand','bàn tay'),('nose','nose','mũi')]
TO=[('doll','doll','búp bê'),('monster','monster','quái vật'),('alien','alien','người ngoài hành tinh'),('robot','robot','rô-bốt'),('teddy','teddy bear','gấu bông'),('kite','kite','con diều'),('elephant','elephant','con voi'),('spider','spider','con nhện'),('frog','frog','con ếch'),('tiger','tiger','con hổ'),('duck','duck','con vịt'),('snake','snake','con rắn'),('monkey','monkey','con khỉ')]
day('19',['day19'],
 ('Body, toys and animals flashcards','Flashcards','🧸','Nhìn tranh, đọc to từ, bấm vào thẻ để lật và nghe. Sau đó chơi lật thẻ tìm cặp.',[{'t':'flash','cards':[list(c) for c in BO+TO]},{'t':'pairs','h':'Trò chơi: lật thẻ tìm cặp','cards':[[p,w] for p,w,_ in BO[2:10]]}]),
 ('Listen and find the picture','Listening','🎧','Nghe từ rồi chọn đúng tranh.',[{'t':'choice','items':[dict(PICK(BO+TO,i,7),q='Listen and choose.') for i in range(0,24,2)]}]),
 ('Match the body words','Matching','👃','Bấm từ trong khung rồi bấm ô trống dưới tranh đúng.',[{'t':'match','pairs':[[p,w] for p,w,_ in BO]}]),
 ('Match the toys and animals','Matching','🧩','Bấm từ trong khung rồi bấm ô trống dưới tranh đúng.',[{'t':'match','pairs':[[p,w] for p,w,_ in TO]}]),
 ('My funny monster','Reading','👾','Nhìn tranh con quái vật, đọc đoạn văn rồi bấm từ vào chỗ trống đúng.',[{'t':'read','p':'monster','html':'<p><b>This is my funny monster!</b> Look at the picture and complete the sentences.</p>','parts':[{'t':'bank','words':['three','hair','mouth','arms','feet','clock'],'text':["This is my monster. His name is Bobo.",'He has got a big orange body and long purple [hair].','He has got [three] eyes and a very big [mouth].','He has got two long [arms] and two big [feet]. He is happy and very funny!']}]}]),
 ('Reading and Writing Part 5: Look and write','Reading','🔎','Nhìn tranh, đọc câu hỏi rồi gõ một từ hoặc một con số.',[{'t':'type','items':[B(q,a,p) for q,a,p in (('What colour is the monster? _','orange','monster'),('How many eyes has the monster got? _',['three','3'],'monster'),('What colour is the alien? _','green','alien'),('How many arms has the alien got? _',['four','4'],'alien'),('What toy is this? A _.',['robot'],'robot'),
   ('What animal has got this? A big, grey _.','elephant','elephant'),('What toy is this? A _.','doll','doll'),('Where is the spider? On the _.','clock','spider-clock'),('What animal is in the box? A _.','snake','snake-box'),('How many legs has the tiger got? _',['four','4'],'tiger'))]}]),
)
# ---------------------------------------------------------------- Day 15: school, nature, actions
SC=[('chair','chair','cái ghế'),('desk','desk','bàn học'),('ruler','ruler','cây thước'),('rubber','rubber','cục tẩy'),('computer','computer','máy vi tính'),('cupboard','cupboard','tủ có cửa'),('house','house','ngôi nhà'),('garden','garden','khu vườn'),('wall','wall','bức tường'),('picture','picture','bức tranh'),('tree','tree','cái cây'),('flower','flower','bông hoa'),
 ('apple','apple','quả táo'),('elephant','elephant','con voi'),('frog','frog','con ếch'),('mouse','mouse','con chuột'),('bird','bird','con chim'),('kite','kite','con diều'),('child','child','đứa trẻ'),('woman','woman','người phụ nữ')]
AC=[('reading','read','đọc'),('playing-tennis','play tennis','chơi quần vợt'),('running','run','chạy'),('flying-kite','fly a kite','thả diều'),('pointing','point','chỉ tay'),('standing','stand','đứng'),('swimming','swim','bơi'),('drawing','draw','vẽ')]
day('15',['day15'],
 ('School, nature and action flashcards','Flashcards','🎒','Nhìn tranh, đọc to từ, bấm vào thẻ để lật và nghe. Sau đó chơi lật thẻ tìm cặp.',[{'t':'flash','cards':[list(c) for c in SC+AC]},{'t':'pairs','h':'Trò chơi: lật thẻ tìm cặp','cards':[[p,w] for p,w,_ in AC]}]),
 ('Reading and Writing Part 3: School words','Letters','🔤','Nhìn tranh, bấm các chữ cái theo đúng thứ tự.',[{'t':'letters','items':[L(w,p) for p,w,_ in SC[:6]+SC[8:12]]}]),
 ('Vocabulary review','Quiz','✅','Phần 1: chọn đúng tranh. Phần 2: chọn từ đúng.',[
  {'t':'choice','h':'Part 1. Which picture is it?','items':[dict(q=q,o=[{'p':z} for z in o],say=q) for q,o in (('Which picture shows trees?',('tree*2','flower*3','bird*2')),('Which picture shows elephants?',('elephant*2','mouse*2','horse*2')),('Which picture shows flowers?',('flower*3','apple*3','tree*2')),('Which picture shows children?',('child*2','kite*2','frog*2')),
   ('Which picture shows kites?',('kite*2','bird*2','ruler*2')),('She is reading.',('reading','drawing','running')),('He is running.',('running','swimming','pointing')),('He is swimming.',('swimming','flying-kite','reading')))]},
  {'t':'choice','h':'Part 2. Choose the word','items':[ch(q,o) for q,o in (('There are two big _ in the garden.',['trees','rulers','kitchens']),('The _ are flying in the sky.',['kites','desks','flowers']),('The _ are eating leaves.',['elephants','chairs','houses']),('The boy is playing _ with his friend.',['tennis','trees','rubbers']),
   ('The green _ are sitting next to the water.',['frogs','kites','walls']),('Many people live in these _.',['houses','flowers','birds']),('We sit on a _ at school.',['chair','wall','mouse']))]}]),
 ('Reading and Writing Part 4: The garden','Reading','📖','Đọc đoạn văn, bấm từ trong khung rồi bấm chỗ trống đúng.',[
  {'t':'bank','words':['trees','flowers','birds','frog','kite','ruler','sofa'],'text':['<b>A garden</b>','I love my garden. It is behind our house. There are two tall [trees] in it. I sit under them and read my book.','There are lots of red and yellow [flowers]. The bees like them!','Small blue [birds] sing and fly in the garden, and a green [frog] lives in the water.','I play with my sister here. We run and we fly my new [kite].']},
  {'t':'choice','h':'Yes or no?','fix':1,'items':[YN('The garden is behind the house.','Yes'),YN('The frog is blue.','No',x='The frog is green and the birds are blue.'),YN('The kite is new.','Yes')]}]),
 ('What are they doing? Put the words in order','Sentences','🏃','Nhìn tranh, bấm các từ theo đúng thứ tự để thành câu.',[
  {'t':'note','html':'Đang làm gì ngay lúc này: <b>am / is / are</b> + động từ thêm <b>ing</b>. She <b>is</b> read<b>ing</b>.'},
  {'t':'order','items':[S(s,p) for p,s in (('reading','The girl is reading a book.'),('running','The boy is running.'),('swimming','The boy is swimming in the sea.'),('playing-tennis','The girl is playing tennis.'),('flying-kite','The boy is flying a kite.'),('drawing','The girl is drawing a picture.'),('pointing','The boy is pointing at the bird.'),('standing','The woman is standing.'))]}]),
 ('Reading and Writing Part 5: Look and write','Reading','🔎','Nhìn tranh, đọc câu hỏi rồi gõ một từ hoặc một con số.',[{'t':'type','items':[B(q,a,p) for q,a,p in (("What is the girl doing? She is _.",'reading','reading'),("What is the boy doing? He is _.",'running','running'),("What is the girl doing? She is _ a picture.",['drawing','painting'],'drawing'),('How many children are there? _',['three','3'],'child*3'),('What is the boy flying? A _.','kite','flying-kite'),
   ("What is the boy doing? He is _.",'swimming','swimming'),('Where are the frogs? Under the _.','desk','frogs-desk'),('What sport is she playing? _','tennis','playing-tennis'))]}]),
)
# ---------------------------------------------------------------- Day 21: my classroom
KL=[('book','book','quyển sách'),('computer','computer','máy vi tính'),('computer-mouse','mouse','chuột máy tính'),('board','board','cái bảng'),('rubber','rubber','cục tẩy'),('ruler','ruler','cây thước'),('keyboard','keyboard','bàn phím'),('pen','pen','bút mực'),('poster','poster','áp phích'),('pencil','pencil','bút chì'),('picture','painting','bức vẽ'),
 ('crayon','crayon','bút sáp màu'),('paper','paper','giấy'),('bag','bag','cái cặp'),('desk','desk','bàn học'),('classroom','classroom','lớp học'),('table','table','cái bàn'),('cupboard','cupboard','tủ có cửa'),('lamp','lamp','cái đèn')]
day('21',['day21'],
 ('Match the classroom words','Matching','🏫','Bấm từ trong khung rồi bấm ô trống dưới tranh đúng.',[{'t':'match','h':'Part 1','pairs':[[p,w] for p,w,_ in KL[:10]]},{'t':'match','h':'Part 2','pairs':[[p,w] for p,w,_ in KL[10:]]}]),
 ('Write the classroom words','Type the answer','✍️','Nhìn tranh rồi gõ từ tiếng Anh.',[{'t':'type','three':1,'items':[B('_',[w,'picture'] if w=='painting' else w,p) for p,w,_ in [KL[i] for i in (9,3,13,0,5,6,11,14,4,7,12,1,2,17,8,10,18,16)]]}]),
 ('Reading and Writing Part 2: Yes or no?','Reading','✅','Nhìn tranh lớp học, đọc câu rồi chọn Yes hoặc No.',[{'t':'read','p':'classroom','html':'<p>Look at the classroom. Read the sentences and choose <b>Yes</b> or <b>No</b>.</p>','parts':[{'t':'choice','fix':1,'items':[YN('There is a board in the classroom.','Yes'),YN('There is a sofa in the classroom.','No'),YN('There are two desks.','Yes'),YN('The clock is on the wall.','Yes'),YN('There is a red bag on the floor.','Yes'),YN('There is a cat on the desk.','No'),YN('The door is open.','No')]}]},
  {'t':'choice','h':'More pictures','fix':1,'items':[YN('This is a ruler.','Yes','ruler'),YN('This is a rubber.','No','pencil'),YN('These are crayons.','Yes','crayon*4'),YN('This is a keyboard.','Yes','keyboard'),YN('These are books.','No','bag*2')]}]),
 ('Reading and Writing Part 3: Spell the words','Letters','🔤','Nhìn tranh, bấm các chữ cái theo đúng thứ tự.',[{'t':'letters','items':[L(w,p) for p,w,_ in [KL[i] for i in (14,3,9,4,5,2,6,1,13,12,11,8)]]}]),
 ('Reading and Writing Part 4: My classroom','Reading','📖','Đọc đoạn văn, bấm từ trong khung rồi bấm chỗ trống đúng.',[
  {'t':'bank','words':['desk','board','bag','computer','posters','horse','banana'],'text':['<b>My classroom</b>',"I'm Kim and I'm in class 3B. I sit next to my friend Tom. My books and pens are on my [desk] and my [bag] is under my chair.",'Our teacher writes new words on the big [board]. We read them and say them.','There are some [posters] of animals on the wall. They are beautiful!','We have got one [computer] in the classroom too. We play word games on it.']},
  {'t':'choice','h':'Choose','items':[ch('Where is Kim\'s bag?',['under the chair','on the desk','in the cupboard']),ch('Who writes on the board?',['the teacher','Tom','Kim']),ch('What is on the posters?',['animals','fruit','robots'])]}]),
 ('Reading and Writing Part 5: One-word answers','Reading','🔎','Đọc câu đố rồi gõ từ về lớp học.',[{'t':'type','items':[B(q,a) for q,a in (('The teacher writes on me. I am a _.','board'),('You put your books and pencils in me. I am a _.',['bag','backpack']),('I have got lots of letters. You type on me. I am a _.','keyboard'),('I am long. You draw lines with me. I am a _.','ruler'),("You've got a wrong word? I can help! I am a _.",'rubber'),
   ('You read me. I have got lots of pages. I am a _.','book'),('You sit on me in class. I am a _.','chair'),('I am in lots of colours. You draw and colour with me. I am a _.','crayon'))]}]),
)
