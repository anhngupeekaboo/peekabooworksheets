"""Nội dung GRF Starters C do Peekaboo tự soạn. Cách ghi khối bài: xem grf/g.js. Hàm dùng chung lấy từ starters_a.py."""
from starters_a import *
BOOK,SLUG='GRF Starters C','grf-starters-c'
DAYS={}
def day(key,folders,*bai):DAYS[key]={'day':key.split('-')[0],'folders':folders,'bai':list(bai)}
AL=[('The teacher is wearing a green dress.',1),('There are three children in the classroom.',1),('The boy is painting a picture.',1),('There is a cat under the table.',0),('All the children are wearing hats.',0)]
AC=[('There are _ children in the picture.',['three','two','five']),('The boy is wearing blue _.',['jeans','shorts','shoes']),('The dog is _ the table.',['under','on','behind']),('The teacher has got _.',['glasses','a handbag','a hat']),('The children _ working.',['are','is','am'])]
def FLASH(c,a,b):return [{'t':'flash','cards':[list(z) for z in c]},{'t':'pairs','h':'Trò chơi: lật thẻ tìm cặp','cards':[[p,w] for p,w,_ in c[a:b]]}]
def MATCH(c,n=10):return [{'t':'match','h':f'Part {i//n+1}','pairs':[[p,w] for p,w,_ in c[i:i+n]]} for i in range(0,len(c),n)]
FL='Nhìn tranh, đọc to từ, bấm vào thẻ để lật và xem nghĩa. Sau đó chơi lật thẻ tìm cặp.'
MA='Bấm từ trong khung rồi bấm ô trống dưới đúng tranh.'
LE='Nhìn tranh, bấm các chữ cái theo đúng thứ tự.'

# ---------------------------------------------------------------- Day 2: classroom, Listening Part 1
CL=[('ruler','ruler','thước kẻ'),('desk','desk','bàn học'),('rubber','rubber','cục tẩy'),('pencil','pencil','bút chì'),('pen','pen','bút mực'),('book','book','quyển sách'),('computer','computer','máy tính'),('board','board','cái bảng'),('bookcase','bookcase','tủ sách'),('cupboard','cupboard','tủ có cửa'),
 ('chair','chair','cái ghế'),('teacher','teacher','giáo viên'),('boy','boy','bạn trai'),('door','door','cánh cửa'),('window','window','cửa sổ'),('clock','clock','đồng hồ'),('backpack','bag','cái cặp'),('picture','picture','bức tranh'),('girl-bookcase','next to the bookcase','ở cạnh tủ sách'),('boy-under-desk','under the desk','ở dưới bàn')]
day('2',['day2'],
 ('Classroom flashcards','Flashcards','🏫',FL,FLASH(CL,0,8)),
 ('Listening Part 1: In the classroom','Listening','🎧','Nghe đoạn hội thoại. Phần 1: bấm tên trong khung rồi bấm ô trống dưới đúng bạn, có một tên thừa. Phần 2: nghe lại và gõ từ còn thiếu.',[dict(NAMES('class',[('boy-computer','Nick'),('girl-bookcase','Alice'),('boy-under-desk','Hugo'),('drawing','Eva'),('pointing','Dan')],['Grace']),h='Part 1. Who is it?'),
   {'t':'type','h':'Part 2. Listen again and write one word','items':[B(q,a) for q,a in (('Nick is _ on the computer.','working'),('Alice is _ a book.','choosing'),("Hugo is _ the desk.",'under'),("Eva's crayon is _.",'red'),('Dan is pointing at the _.','clock'))]}],
  {'class':[('N','Look at the pictures. Listen and look.'),('W','This is a nice picture of your classroom!'),('B','Yes. Look at the boy with the computer. His name is Nick.'),('W','What is Nick doing?'),('B',"He's working on the computer."),('W','And who is the girl next to the bookcase?'),('B',"That's Alice. She's choosing a book."),('W','Alice likes reading!'),('W','Oh! There is a boy under the desk!'),('B',"Yes, that's Hugo. He's under the desk because he can't find his pencil."),
   ('W',"I can see a girl with a picture. She's drawing."),('B',"That's Eva. She's drawing with a red crayon."),('W','What about the last boy? Is he Hugo?'),('B',"No, that's Dan. He's pointing at the clock on the wall."),('W','Thank you. I like your class!')]}),
 ('Match the classroom words','Matching','🧩',MA,MATCH(CL)),
 ('Spell the classroom words','Letters','🔤',LE,[{'t':'letters','items':[L(w,p) for p,w,_ in CL[:18]]+[L('table','table'),L('crayon','crayon')]}]),
 ('Reading and Writing Part 2: The classroom','Reading','🖼️','Nhìn tranh lớn, đọc câu rồi chọn Yes hoặc No.',[R2('classroom-people',[('There is a clock on the wall.',1),('The teacher is sitting on a chair.',0),('One boy is reading a book.',1),('There is a bag next to the desk.',1),('The door is open.',0)])]),
 ('Reading and Writing Part 4: Our classroom','Reading','📖','Đọc đoạn văn, bấm từ trong khung rồi bấm chỗ trống đúng. Có hai từ thừa.',[{'t':'bank','words':['bookcase','chairs','pen','under','clock','window','snake'],'text':['<b>Our classroom</b>','This is our classroom. It is big and clean. There are a lot of books in the [bookcase]. We read them on Friday.','There are ten desks and twenty [chairs]. We sit on them.','Our teacher is Miss Hill. She writes our names with a blue [pen].','We put our bags [under] our desks, on the floor.','There is a round [clock] on the wall. When it is four, we go home!']}]),
)
# ---------------------------------------------------------------- Day 3: places, Reading and Writing Part 5
PL=[('house','house','ngôi nhà'),('park','park','công viên'),('zoo','zoo','vườn bách thú'),('shop','shop','cửa hàng'),('school','school','trường học'),('beach','beach','bãi biển'),('sea','sea','biển'),('classroom','classroom','lớp học'),('playground','playground','sân chơi'),('chair','chair','cái ghế'),
 ('clock','clock','đồng hồ'),('book','book','quyển sách'),('backpack','bag','cái cặp'),('mat','mat','tấm thảm'),('snake','snake','con rắn'),('morning','morning','buổi sáng'),('afternoon','afternoon','buổi chiều'),('night','night','ban đêm'),('swimming','swimming','đang bơi'),('running-jumping','playing','đang chơi')]
BF=[('The family is on the beach.',1),('It is raining.',0),('The mother is reading a book.',1),('The father is sleeping.',0),('There are two boats on the sea.',1),('The girl has got a yellow bucket.',1),('The boy is flying a kite.',0),('There is a dog on the sand.',1),('The baby is swimming.',0),('There is a big umbrella.',1),('The children are in the classroom.',0)]
day('3',['day3'],
 ('Places and times flashcards','Flashcards','🏖️',FL,FLASH(PL,0,8)),
 ('Match the pictures','Matching','🧩',MA,MATCH(PL)),
 ('Spell the words','Letters','🔤',LE,[{'t':'letters','items':[L(w,p) for p,w,_ in PL]}]),
 ('Reading: On the beach','Reading','🖼️','Nhìn tranh lớn, đọc câu rồi chọn Yes hoặc No.',[R2('beach-family',BF)]),
 ('This is, these are, there is, there are','Quiz','✅',RI1,[R1([('This is a playground.','playground',1),('This is a zoo.','shop',0),('These are books.','book*3',1),('This is a snake.','snake',1),('There are two clocks.','clock*3',0),('It is night.','night',1),('It is morning.','night',0),('This is a school.','school',1),('These are chairs.','chair*2',1),('This is a mat.','backpack',0),('There is one house.','house',1),('There are four bags.','backpack*4',1),('The boy is swimming.','swimming',1),('The children are sleeping.','running-jumping',0),('This is a beach.','park',0)])]),
 ('Reading and Writing Part 4: My street','Reading','📖','Đọc đoạn văn, bấm từ trong khung rồi bấm chỗ trống đúng. Có hai từ thừa.',[{'t':'bank','words':['shop','park','zoo','beach','house','clock','classroom'],'text':['<b>My street</b>','My name is May. I live in Orange Street. There is a small [shop] in my street. Mum buys bread and apples there.','In the afternoon, I go to the [park] with my friends. We fly our kites and sit under the trees.','There is a [zoo], too! At night I can hear the lions and the monkeys.','The sea is behind our street. We swim and find shells on the [beach].','My [house] has got a yellow door and a beautiful garden. I love my street!']}]),
)
# ---------------------------------------------------------------- Day 4: family, Listening Part 2
FA=[('family','family','gia đình'),('mother','mum','mẹ'),('father','dad','bố'),('grandmother','grandma','bà'),('grandfather','grandpa','ông'),('boy','brother','anh trai, em trai'),('girl','sister','chị gái, em gái'),('boy*2','brothers','các anh em trai'),('man','man','người đàn ông'),('man*3','men','những người đàn ông'),
 ('woman','woman','người phụ nữ'),('woman*3','women','những người phụ nữ'),('dog','dog','con chó'),('cat','cat','con mèo'),('fish','fish','con cá'),('head','head','cái đầu'),('hair','hair','mái tóc'),('=1','one','số một'),('=3','three','số ba'),('=8','eight','số tám')]
IN='Bấm nghe bài, rồi gõ một tên hoặc một con số. Có thể nghe lại nhiều lần.'
day('4',['day4'],
 ('Family flashcards','Flashcards','👨‍👩‍👧‍👦',FL,FLASH(FA,0,8)),
 ('Match the family words','Matching','🧩',MA,MATCH(FA)),
 ('Listening Part 2: Spell the names','Listening','✍️',IN,[INFO('spell',[("What is the girl's name? _",'Emma'),("What is her brother's name? _",'Jack'),("What is the dog's name? _",'Rex'),("What is the name of the girl's street? _ Street",'Park')])],
  {'spell':[('N','Listen and write the names.'),('M',"Hello! What's your name?"),('G',"My name's Emma."),('M','How do you spell Emma?'),('G','E, M, M, A.'),('M','Have you got a brother, Emma?'),('G',"Yes, I have. His name is Jack. You spell it J, A, C, K."),('M','And is this your dog?'),('G',"Yes! His name is Rex. That's R, E, X."),('M','Where do you live?'),('G','In Park Street. P, A, R, K.'),('M','Thank you, Emma!')]}),
 ('Listening Part 2: Write the numbers','Listening','🔢',IN,[INFO('nums',[('How old is Emma? _',['8','eight']),('How old is Jack? _',['11','eleven']),("What number is Emma's house? _",['15','fifteen']),('How many cats has Emma got? _',['3','three']),("How many children are there in Emma's class? _",['20','twenty'])])],
  {'nums':[('N','Listen and write the numbers.'),('M','How old are you, Emma?'),('G',"I'm eight."),('M','Is your brother eight, too?'),('G',"No! Jack is eleven."),('M','What number is your house?'),('G',"It's number fifteen. It has got a red door."),('M','Have you got any cats?'),('G',"Yes, I've got three cats. They sleep on my bed."),('M','How many children are there in your class?'),('G','There are twenty children. I like my class!')]}),
 ("Have got and 's",'Matching','🧩','Bấm từ trong khung rồi bấm chỗ trống đúng.',[{'t':'note','html':"I, you, we, they: <b>have got</b>. He, she, it: <b>has got</b>. Hỏi số lượng: <b>How many</b> cats have you got?<br><b>Tom's</b> dog = con chó của Tom. <b>Tom's got</b> a dog = Tom <b>has got</b> a dog."},
   {'t':'bank','h':'Part 1. Have got or has got?','words':['have','have','has','has','many'],'items':[B(q,a,p) for q,a,p in (('I _ got a brother.','have','boy'),('My mum _ got long hair.','has','mother'),('We _ got a big family.','have','family'),('The boy _ got a dog.','has','dog'),('How _ fish have you got?','many','fish*3'))]},
   {'t':'choice','h':'Part 2. Choose the right words','items':[ch(q,o,p) for q,o,p in (('This is _ cat.',["Anna's",'Anna','Annas'],'cat'),('“_ your sister got a bike?” “Yes, she has.”',['Has','Have','Is'],'bike'),('_ got a fish.',["He's",'His','He'],'fish'),('My _ name is Bill.',["grandpa's",'grandpa','grandpas'],'grandfather'),('“Have you got a cat?” “No, I _.”',["haven't","hasn't","don't"],'dog'))]}]),
 ('Spell the family words','Letters','🔤',LE,[{'t':'letters','items':[L(w,p) for p,w,_ in FA if w!='brothers']}]),
)
# ---------------------------------------------------------------- Day 5: clothes, Reading and Writing Part 2
CO=[('dress','dress','váy liền'),('t-shirt','T-shirt','áo phông'),('shirt','shirt','áo sơ mi'),('skirt','skirt','chân váy'),('trousers','trousers','quần dài'),('jeans','jeans','quần bò'),('shoes','shoes','giày'),('hat','hat','mũ'),('glasses','glasses','kính'),('handbag','handbag','túi xách'),
 ('teacher','teacher','giáo viên'),('child*2','children','trẻ em'),('classroom','classroom','lớp học'),('table','table','cái bàn'),('chair','chair','cái ghế'),('book','book','quyển sách'),('pen','pen','bút mực'),('pencil','pencil','bút chì'),('backpack','bag','cái cặp'),('dog','dog','con chó')]
day('5',['day5'],
 ('Clothes and classroom flashcards','Flashcards','👗',FL,FLASH(CO,0,8)),
 ('Match the pictures','Matching','🧩',MA,MATCH(CO)),
 ('Spell the words','Letters','🔤',LE,[{'t':'letters','items':[L(w,p) for p,w,_ in CO]}]),
 ('Reading and Writing Part 2: The art lesson','Reading','🖼️','Nhìn tranh lớn, đọc câu rồi chọn Yes hoặc No.',[R2('art-lesson',AL)]),
 ('Look again: choose the right word','Reading','🔎','Nhìn lại tranh lớn, chọn từ đúng để hoàn thành câu.',[{'t':'read','p':'art-lesson','html':'<p>Look at the picture and choose the right word.</p>','parts':[{'t':'choice','items':[ch(q,o) for q,o in AC]}]}]),
 ('Reading and Writing Part 5: One-word answers','Reading','✍️','Nhìn tranh, đọc câu hỏi rồi gõ một từ.',[P5('swimming','<p><b>A day at the beach.</b> Look at the pictures.</p>',[('Who is in the water? A _.','boy'),('Where is he swimming? In the _.',['sea','water'])]),P5('eating-ice-cream','<p>Sam is hungry.</p>',[('What is Sam eating? An ice _.','cream')]),P5('football','<p>It is the afternoon.</p>',[('What is the boy kicking? A _.',['ball','football'])]),P5('sandcastle','<p>His friends are on the sand.</p>',[('What are the children making? A _.','sandcastle')])]),
)
