"""Nội dung GRF Starters C do Peekaboo tự soạn. Cách ghi khối bài: xem grf/g.js. Hàm dùng chung lấy từ starters_a.py."""
from starters_a import *
BOOK,SLUG='GRF Starters C','grf-starters-c'
DAYS={}
def day(key,folders,*bai):DAYS[key]={'day':key.split('-')[0],'folders':folders,'bai':list(bai)}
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
   {'t':'type','h':'Part 2. Listen again and write one word','items':[B(q,a) for q,a in (('Nick is _ on the computer.','working'),('Alice is _ a book.','choosing'),("Hugo is _ the desk.",'under'),("Eva's crayon is _.",'red'),('Dan is pointing at the _.','board'))]}],
  {'class':[('N','Look at the pictures. Listen and look.'),('W','This is a nice picture of your classroom!'),('B','Yes. Look at the boy with the computer. His name is Nick.'),('W','What is Nick doing?'),('B',"He's working on the computer."),('W','And who is the girl next to the bookcase?'),('B',"That's Alice. She's choosing a book."),('W','Alice likes reading!'),('W','Oh! There is a boy under the desk!'),('B',"Yes, that's Hugo. He's under the desk because he can't find his pencil."),
   ('W',"I can see a girl with a picture. She's drawing."),('B',"That's Eva. She's drawing with a red crayon."),('W','What about the last boy? Is he Hugo?'),('B',"No, that's Dan. He's pointing at the board."),('W','Thank you. I like your class!')]}),
 ('Match the classroom words','Matching','🧩',MA,MATCH(CL)),
 ('Spell the classroom words','Letters','🔤',LE,[{'t':'letters','items':[L(w,p) for p,w,_ in CL[:18]]+[L('table','table'),L('crayon','crayon')]}]),
 ('Reading and Writing Part 2: The classroom','Reading','🖼️','Nhìn tranh lớn, đọc câu rồi chọn Yes hoặc No.',[R2('classroom-people',[('There is a clock on the wall.',1),('The teacher is sitting on a chair.',0),('One boy is reading a book.',1),('There is a bag under the desk.',1),('The door is open.',0)])]),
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
