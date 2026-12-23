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
