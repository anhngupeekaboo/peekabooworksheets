"""Nội dung khu TOPICS cho bé nhỏ (mức k, 1, 2). Cách ghi hình: xem img.py. Mỗi topic: (slug, tên, hình, {số: bài})."""
def Q(en, vi, *q): return {'type': 'quiz', 'ins': (en, vi), 'q': q}          # (lời đọc, hình đúng, hình sai, hình sai[, chữ hiện])
def YN(en, vi, *q): return {'type': 'yesno', 'ins': (en, vi), 'q': q}        # (lời đọc, hình, đúng?[, chữ hiện])
def M(en, vi, *q, per=4): return {'type': 'match', 'ins': (en, vi), 'q': q, 'per': per}   # (lời đọc, hình trái, hình phải[, chữ trái])
def HEAR(en, vi, *r): return {'type': 'hear', 'ins': (en, vi), 'q': r}       # [(lời đọc, hình)]
def TXT(en, vi, *q): return {'type': 'quiztext', 'ins': (en, vi), 'q': q}    # (hình, câu, chữ đúng, sai, sai, lời đọc)
def SORT(en, vi, bins, *q): return {'type': 'sort', 'ins': (en, vi), 'bins': bins, 'q': q}
def COL(en, vi, *q): return {'type': 'colour', 'ins': (en, vi), 'q': q}      # (lời đọc, các hình, thứ tự đúng, màu, bảng màu)
def FIND(en, vi, scene, obj, *q): return {'type': 'find', 'ins': (en, vi), 'scene': scene, 'obj': obj, 'q': q}
def SPELL(en, vi, *q): return {'type': 'spell', 'ins': (en, vi), 'q': q}
def BUILD(en, vi, *q): return {'type': 'build', 'ins': (en, vi), 'q': q}
def FIRST(en, vi, *q): return {'type': 'first', 'ins': (en, vi), 'q': q}

ROOM = [('plane',42,3,18),('kite',80,7,14),('balloon',64,16,10),('robot',5,16.5,12.5),('doll',19,17,11.5),('teddy bear',10,45,16),('train',30,62,27),('car',62,57,18),('dinosaur',82,55,14),('ball',52,79,14)]
CLASS = [('book','📕',5,23,11),('notebook','📓',18,23,11),('ruler','📏',31,23,11),('scissors','✂️',79,27,11),('pencil','✏️',36,47,10),('crayon','🖍️',50,47,10),('laptop','💻',62,39,16),('chair','🪑',6,56,21),('bag','🎒',78,66,17),('ball','⚽',33,80,11)]

LOW = {
'k': [
 ('count-with-boo','Count with Boo','x3:🍎',{1:Q('Listen and count.','Nghe số, đếm rồi chọn hình đúng.',
   ('Three apples.','x3:🍎','x2:🍎','x5:🍎'),('One banana.','x1:🍌','x3:🍌','x4:🍌'),('Five cars.','x5:🚗','x4:🚗','x7:🚗'),('Two cats.','x2:🐱','x1:🐱','x4:🐱'),('Six stars.','x6:⭐','x4:⭐','x8:⭐'),('Four balls.','x4:⚽','x6:⚽','x3:⚽'),('Eight flowers.','x8:🌷','x5:🌷','x6:🌷'),('Ten fish.','x10:🐟','x7:🐟','x8:🐟'))}),
 ('rainbow-time','Rainbow time','🌈',{1:COL('Listen and colour.','Nghe màu, chạm hũ màu đúng, rồi chạm vào xe để tô.',
   *[('Colour the car %s.' % c,['car'],0,c,p) for c,p in [('red',['red','blue','yellow']),('blue',['green','blue','pink']),('yellow',['yellow','black','red']),('green',['blue','orange','green']),('pink',['pink','yellow','purple']),('orange',['green','orange','black']),('purple',['red','pink','purple']),('black',['black','blue','orange'])]])}),
 ('abc-fun','ABC fun','🔤',{1:{'type':'letters','ins':('Listen and choose the letter.','Nghe tên chữ cái rồi chọn chữ đúng.'),'q':('amo','bsk','cth','dfw','eop','gqx','rlz','ikv')}}),
 ('move-your-body','Move your body','🏃',{1:YN('Listen and look. Yes or no?','Nghe và nhìn hình. Đúng thì chọn dấu tích, sai thì chọn dấu nhân.',
   ('Run!','🏃',1),('Swim!','🏊',1),('Sleep!','👏',0),('Clap!','👏',1),('Kick the ball!','🎸',0),('Play the guitar!','🎸',1),('Hug!','🏃',0),('Sleep!','😴',1))}),
 ('in-my-bag','In my bag','🎒',{1:FIND('Listen. Find it.','Nghe tên đồ dùng, rồi tìm và chạm vào đồ dùng đó trong lớp.','lop-hoc.svg',CLASS,'pencil','bag','chair','book','ruler','crayon','notebook','scissors')}),
 ('play-time','Play time','f:ball',{1:M('Match the shadows.','Nối đồ chơi với cái bóng của nó.',
   *[(o.capitalize()+'.','f:'+o.replace(' ','-'),'s:f:'+o.replace(' ','-')) for o in ('car','plane','ball','robot','teddy bear','kite','train','dinosaur')])}),
 ('people-i-love','People I love','👨‍👩‍👧‍👦',{1:HEAR('Listen. Tap the pictures in order.','Nghe và chạm vào từng người theo đúng thứ tự.',
   [('This is my mom.','👩'),('This is my dad.','👨'),('This is my baby brother.','👶')],[('This is my grandma.','👵'),('This is my brother.','👦'),('This is my grandpa.','👴')],[('This is my sister.','👧'),('This is my dad.','👨'),('This is my grandma.','👵')])}),
 ('happy-or-sad','Happy or sad','😊',{1:Q('Listen and choose the face.','Nghe rồi chọn khuôn mặt đúng.',
   ('I am happy.','😊','😢','😠'),('I am sad.','😢','😊','🥶'),('I am angry.','😠','😊','🥵'),('I am cold.','🥶','🥵','😠'),('I am hot.','🥵','🥶','😊'),('I am hungry.','😊+🍗','😊+💧','😠'),('I am thirsty.','😊+💧','😊+🍗','🥶'),('I am great!','🤩','😢','😠'))}),
 ('animal-friends','Animal friends','🐘',{1:SORT('Where do they live?','Nghe tên con vật, rồi đưa con vật về đúng chỗ: dưới nước, trên trời hay trên mặt đất.',[('water','🌊','In the water.'),('sky','☁️','In the sky.'),('land','🌳','On the land.')],
   ('Fish.','🐟',0),('Bird.','🐦',1),('Elephant.','🐘',2),('Butterfly.','🦋',1),('Tiger.','🐯',2),('Octopus.','🐙',0),('Horse.','🐎',2),('Whale.','🐳',0))}),
 ('when-i-grow-up','When I grow up','👷',{1:Q('Listen and choose the person.','Nghe rồi chọn đúng người.',
   ('They are teachers.','🧑‍🏫','👷','2:🤵|🍽️'),('They are builders.','👷','🧑‍🏫','2:🧒|🎒'),('They are vets.','2:🧑‍⚕️|🐶','2:🤵|🍽️','👷'),('They are waiters.','2:🤵|🍽️','2:🧑‍⚕️|🐶','🧑‍🏫'),('They are pupils.','2:🧒|🎒','2:🧑‍⚕️|🐶','👷'),('They build houses.','👷','2:🤵|🍽️','🧑‍🏫'),('They help animals.','2:🧑‍⚕️|🐶','👷','2:🧒|🎒'),('They bring food and drinks.','2:🤵|🍽️','🧑‍🏫','2:🧑‍⚕️|🐶'))}),
 ('dress-up','Dress up','f:shirt',{1:COL('Listen and colour.','Nghe món đồ và màu. Chạm hũ màu, rồi chạm vào đúng món đồ.',
   ('The hat is yellow.',['hat','jumper'],0,'yellow',['yellow','red','blue']),('The jumper is red.',['belt','jumper'],1,'red',['green','red','black']),('The belt is black.',['belt','sock'],0,'black',['black','brown','pink']),('The sock is green.',['hat','sock'],1,'green',['blue','green','orange']),('The shirt is blue.',['shirt','sock','hat'],0,'blue',['yellow','purple','blue']),('The jumper is orange.',['shirt','hat','jumper'],2,'orange',['orange','red','green']),('The hat is pink.',['belt','hat','sock'],1,'pink',['black','pink','yellow']),('The shirt is brown.',['shirt','jumper','belt'],0,'brown',['blue','orange','brown']))}),
 ('yummy-yummy','Yummy yummy','🍎',{1:Q('Listen. Like or don\'t like?','Nghe xem bạn thích hay không thích món nào, rồi chọn hình đúng.',
   ('I like mango.','like:🥭','hate:🥭','like:🍰'),('I like cake.','like:🍰','hate:🍰','like:🍎'),('I don\'t like apple.','hate:🍎','like:🍎','hate:🍌'),('I like milkshake.','like:🥤','like:🥭','hate:🥤'),('I don\'t like pizza.','hate:🍕','like:🍕','hate:🍰'),('I like egg.','like:🥚','hate:🥚','like:🍕'),('I don\'t like banana.','hate:🍌','hate:🍎','like:🍌'),('I like chicken.','like:🍗','like:🥚','hate:🍗'))}),
 ('round-and-square','Round and square','sh:triangle:red',{1:M('Match the shapes.','Nghe tên hình khối, rồi nối với đồ vật có hình giống như vậy.',
   ('Circle.','sh:circle:blue','⚽'),('Triangle.','sh:triangle:red','🍕'),('Rectangle.','sh:rectangle:green','🚪'),('Oval.','sh:oval:orange','🥚'),('Square.','sh:square:purple','🎁'),('Diamond.','sh:diamond:pink','f:kite'),('Star.','sh:star:yellow','⭐'),('Heart.','sh:heart:red','💝'))}),
 ('hello-its-me',"Hello, it's me",'👋',{1:YN('Listen and look. Yes or no?','Nghe bạn nói và nhìn hình. Đúng thì chọn dấu tích, sai thì chọn dấu nhân.',
   ('I have a robot.','🤖',1),('I have two books.','x2:📕',1),('I have a car.','f:kite',0),('I have a teddy bear.','🧸',1),('I have two crayons.','x3:🖍️',0),('I have a balloon.','🎈',1),('I like elephants.','😍+🐘',1),('I like monkeys.','😍+🦁',0))}),
 ('look-what-i-can-do','Look what I can do','🏊',{1:Q('Can or can\'t? Listen and choose.','Nghe xem bạn làm được hay không làm được, rồi chọn hình đúng.',
   ('I can swim.','ok:🏊','no:🏊','ok:🚴'),('I can\'t ride a bike.','no:🚴','ok:🚴','no:🏊'),('I can run.','ok:🏃','no:🏃','ok:🎸'),('A bird can fly.','ok:🐦','no:🐦','ok:🐢'),('I can\'t play the guitar.','no:🎸','ok:🎸','no:🏃'),('I can climb.','ok:🧗','no:🧗','ok:🏊'),('A turtle can\'t jump.','no:🐢','no:🐇','ok:🐢'),('I can dance.','ok:💃','no:💃','ok:🧗'))}),
 ('sun-and-rain','Sun and rain','🌦️',{1:M('What\'s the weather like? Match.','Nghe thời tiết, rồi nối với món đồ hợp với thời tiết đó.',
   ('It is rainy.','🌧️','☂️'),('It is sunny.','☀️','🕶️'),('It is windy.','🌬️','f:kite'),('It is snowy.','🌨️','⛄'),('I am hot.','🥵','🍦'),('I am cold.','🥶','🧣'),per=3)}),
 ('wake-up','Wake up','⏰',{1:HEAR('Listen. Tap the pictures in order.','Nghe buổi sáng của bạn, rồi chạm tranh theo đúng thứ tự.',
   [('Wake up!','⏰'),('Brush your teeth.','🪥'),('Put on your clothes.','👕')],[('Eat your breakfast.','🥣'),('Take your school bag.','🎒'),('Go to school.','🏫')],[('Wash your face.','🧼'),('Drink your milk.','🥛'),('Put on your shoes.','👟')])}),
],
'1': [
 ('my-pencil-case','My pencil case','✏️',{1:Q('How many? Listen and choose.','Nghe tên đồ dùng và số lượng, rồi chọn hình đúng.',
   ('Two rulers.','x2:📏','x2:✏️','x3:📏'),('Four pencils.','x4:✏️','x4:🖍️','x2:✏️'),('One laptop.','x1:💻','x2:💻','x1:📕'),('Five crayons.','x5:🖍️','x3:🖍️','x5:📏'),('Three books.','x3:📕','x3:🎒','x5:📕'),('Six pens.','x6:🖊️','x4:🖊️','x6:📕'),('Two chairs.','x2:🪑','x4:🪑','x2:🎒'),('Seven notebooks.','x7:📓','x5:📓','x7:🖊️'))}),
 ('the-toy-box','The toy box','🧸',{1:FIND('Listen. Find the toy.','Nghe tên đồ chơi, rồi tìm và chạm vào đồ chơi đó trong phòng.','phong-choi.svg',ROOM,'robot','ball','kite','teddy bear','train','plane','doll','dinosaur')}),
 ('head-to-toe','Head to toe','mon:3:4:1:purple',{1:Q('Listen. Find the monster.','Nghe tả bạn quái vật, rồi chọn đúng bạn đó.',   # mon:mắt:tay:đuôi:màu
   ('The monster has got four arms.','mon:2:4:0:blue','mon:2:2:0:green','mon:4:2:0:orange'),('The monster has got one eye.','mon:1:2:0:pink','mon:3:2:0:purple','mon:2:2:0:blue'),('The monster has got a tail.','mon:2:2:1:green','mon:2:2:0:orange','mon:2:4:0:pink'),('The monster has got three eyes.','mon:3:2:0:orange','mon:1:2:0:green','mon:2:3:0:blue'),
   ('The monster has got two eyes and six arms.','mon:2:6:0:purple','mon:2:4:0:purple','mon:3:6:0:purple'),('The monster has got one eye and a tail.','mon:1:2:1:blue','mon:1:2:0:blue','mon:2:2:1:blue'),('The monster has got three arms.','mon:2:3:0:pink','mon:3:2:0:pink','mon:2:2:0:pink'),('The monster has got four eyes and four arms.','mon:4:4:0:green','mon:4:2:0:green','mon:2:4:0:green'))}),
 ('people-who-help-us','People who help us','👮',{1:M('Where do they work? Match.','Nghe tên nghề, rồi nối với nơi làm việc hoặc xe của người đó.',
   ('He is a farmer.','🧑‍🌾','🚜'),('She is a teacher.','🧑‍🏫','🏫'),('He is a fireman.','🧑‍🚒','🚒'),('She is a doctor.','🧑‍⚕️','🏥'),('He is a pilot.','🧑‍✈️','✈️'),('He is a policeman.','👮','🚓'),per=3)}),
 ('lets-go-outside',"Let's go outside",'🛝',{1:YN('Where is it? Yes or no?','Nghe và nhìn xem đồ vật ở đâu. Đúng thì chọn dấu tích, sai thì chọn dấu nhân.',
   ('The ball is in the box.','in:⚽:box',1),('The ball is under the tree.','under:⚽:🌳',1),('The cat is on the box.','in:🐱:box',0),('The frisbee is on the box.','on:🥏:box',1),('The dog is under the tree.','on:🐶:box',0),('The ice cream is in the box.','in:🍦:box',1),('The ball is on the slide.','next:⚽:🛝',0),('The dog is next to the slide.','next:🐶:🛝',1))}),
 ('my-home-team','My home team','👵',{1:Q('Who is it? Listen and choose.','Nghe cô tả, rồi chọn đúng người.',
   ('He is old. He has got a moustache.','👴','👦','👨‍🦲'),('She is old.','👵','👧','👱‍♀️'),('She has got red hair.','👩‍🦰','👱‍♀️','👩‍🦳'),('He has got a beard.','🧔','👨‍🦲','👦'),('This is a baby.','👶','👴','👩‍🦰'),('She has got curly hair.','👩‍🦱','👱‍♀️','👩‍🦰'),('He has got no hair.','👨‍🦲','🧔','👨‍🦱'),('She has got long blonde hair.','👱‍♀️','👩‍🦱','👵'))}),
],
'2': [
 ('what-to-wear','What to wear','f:jacket',{1:FIRST('Listen. Choose the first letter.','Nghe từ, nhìn hình, rồi chọn chữ cái đầu tiên.',
   ('hat','f:hat','hbm'),('coat','coat.svg','tcs'),('dress','dress.svg','dpg'),('jacket','f:jacket','jfh'),('socks','f:socks','nks'),('glasses','glasses.svg','gdt'),('shirt','f:shirt','msb'),('scarf','scarf.svg','csl'))}),
 ('around-the-house','Around the house','🏠',{1:M('Read and match.','Đọc từ, bấm loa để nghe, rồi nối với hình đúng.',
   *[(w,'',i,w) for w,i in (('sofa','🛋️'),('chair','🪑'),('picture','🖼️'),('TV','📺'),('spoon','🥄'),('toilet','🚽'),('door','🚪'),('pan','🍳'))])}),
 ('snack-time','Snack time','🍱',{1:SPELL('Listen and spell the word.','Nghe từ, nhìn hình, rồi chạm chữ cái theo đúng thứ tự.',
   ('apple','🍎'),('pear','🍐'),('banana','🍌'),('grapes','🍇'),('orange','🍊'),('biscuit','🍪'),('tomato','🍅'),('sandwich','🥪'))}),
 ('my-best-friends','My best friends','👧',{1:Q('Read and choose the picture.','Đọc câu, bấm loa để nghe, rồi chọn hình đúng.',
   ('She has got blond hair.','👱‍♀️','👩‍🦰','👩‍🦱',1),('He has got curly hair.','👨‍🦱','👨‍🦲','👱‍♂️',1),('It is a triangle.','sh:triangle:green','sh:square:green','sh:star:green',1),('My friend has got red hair.','👩‍🦰','👱‍♀️','👩‍🦳',1),('It is a yellow star.','sh:star:yellow','sh:heart:yellow','sh:star:blue',1),('He has got blond hair.','👱‍♂️','👨‍🦱','🧔',1),('It is a red heart.','sh:heart:red','sh:heart:pink','sh:circle:red',1),('It is a blue oval.','sh:oval:blue','sh:rectangle:blue','sh:oval:green',1))}),
 ('wild-and-wonderful','Wild and wonderful','🦁',{1:BUILD('Look, listen and complete the word.','Nhìn con vật, nghe từ, rồi điền những chữ cái còn thiếu.',
   ('lion','🦁'),('tiger','🐯'),('bear','🐻'),('hippo','🦛'),('panda','🐼'),('kangaroo','🦘'),('elephant','🐘'),('crocodile','🐊'))}),
 ('lets-eat',"Let's eat",'🍔',{1:Q('Read and choose the food.','Đọc câu, bấm loa để nghe, rồi chọn đúng món ăn.',
   ('I like rice and fish.','2:🍚|🐟','2:🍚|🍗','2:🍞|🐟',1),('We have got eggs and bread.','2:🥚|🍞','2:🥚|🍚','2:🍌|🍞',1),('She wants a hamburger and water.','2:🍔|💧','2:🍔|🥛','2:🍕|💧',1),('He is eating cake.','🍰','🍪','🍞',1),('I am cutting a carrot and an onion.','2:🥕|🧅','2:🥕|🥔','2:🍅|🧅',1),('The pineapple is big.','🍍','🍊','🥕',1),('Dad is cooking chicken and potatoes.','2:🍗|🥔','2:🍗|🥕','2:🐟|🥔',1),('They like cookies and milk.','2:🍪|🥛','2:🍰|🥛','2:🍪|💧',1))}),
 ('my-cosy-room','My cosy room','🛏️',{1:YN('Read and look. Yes or no?','Đọc câu và nhìn hình. Đúng thì chọn dấu tích, sai thì chọn dấu nhân.',
   ('The cat is on the bed.','on:🐱:🛏️',1,1),('The bag is under the desk.','under:🎒:desk',1,1),('The books are in the box.','on:📚:box',0,1),('The ball is next to the chair.','next:⚽:🪑',1,1),('The laptop is on the desk.','on:💻:desk',1,1),('The toys are under the bed.','in:🧸:box',0,1),('The teddy bear is in the box.','in:🧸:box',1,1),('The cat is under the desk.','on:🐱:desk',0,1))}),
 ('busy-animals','Busy animals','🐒',{1:BUILD('Put the words in order.','Nghe câu, rồi chạm các từ theo đúng thứ tự.',
   ('The monkey can climb.','🐒'),('The duck can swim.','🦆'),("The lion can't sing.",'🦁'),('The parrot can talk.','🦜'),("The snake can't walk.",'🐍'),("The giraffe can't jump.",'🦒'),('The girl can read.','2:👧|📖'),('The boy can draw.','2:👦|🖍️'))}),
 ('sea-and-sand','Sea and sand','🏖️',{1:TXT('Read and choose the word.','Nhìn hình, đọc câu, rồi chọn từ còn thiếu.',
   ('🦀','There is a ___ on the beach.','crab','cat','cake'),('⛵','There is a ___ on the sea.','boat','book','ball'),('🍦','I can eat the ___.','ice cream','hat','shell'),('x3:🐚','There are three ___.','shells','shoes','ships'),('🪣','I can fill my ___ with sand.','bucket','boat','crab'),('👒','Put on your ___! It is hot.','hat','spade','bucket'),('⚽','Can you kick the ___?','ball','beach','bird'),('🐟','The ___ is swimming in the sea.','fish','shell','spade'))}),
],
}
