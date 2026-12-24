"""Movers A: Day chữa bài về nhà + luyện đề Movers theo từ vựng, ngữ pháp của Unit (tự soạn, không lấy từ đề thi).
DAYS[day] = (unit, tên buổi, từ vựng cho thẻ, [bài]); bài = (tên, thẻ, ảnh Boo, dòng tóm tắt, hướng dẫn, khối (grf/g.js), {tên audio: [(giọng, câu, giây nghỉ)]})
Trong khối, audio ghi bằng tên trong bảng audio của bài đó."""

from parts import *

W1 = [('bag', 'something you carry your things in', 'cái túi, cái cặp'), ('camera', 'you take pictures with it', 'máy ảnh'), ('chair', 'you sit on it', 'cái ghế'),
      ('dad', 'your father', 'bố, ba'), ('photo', 'a picture you take with a camera', 'bức ảnh'), ('table', 'you put your plate on it when you eat', 'cái bàn'),
      ('twins', 'two brothers or sisters with the same birthday', 'cặp song sinh'), ('Chinese', 'from China', 'thuộc Trung Quốc, người Trung Quốc'), ('Mexican', 'from Mexico', 'thuộc Mexico, người Mexico'),
      ('Russian', 'from Russia', 'thuộc Nga, người Nga'), ('Spanish', 'from Spain', 'thuộc Tây Ban Nha, người Tây Ban Nha'), ('Turkish', 'from Turkey', 'thuộc Thổ Nhĩ Kỳ, người Thổ Nhĩ Kỳ'), ('American', 'from America', 'thuộc Mỹ, người Mỹ')]
E = '<b>Example:</b> '

DAYS = {'3': (1, 'Homework check + Movers practice: Reading Part 2, Listening Part 1', W1, [
    ('Matching – Words and countries', 'Matching', 'pairs', 'Nối từ', 'Bấm từ trong khung rồi bấm ô trống đúng.', [
        {'t': 'match', 'h': 'Part 1. Match the pictures and the words', 'pairs': [['ex-bag', 'bag'], ['ex-camera', 'camera'], ['ex-chair', 'chair'], ['ex-dad', 'dad'], ['ex-table', 'table'], ['ex-twins', 'twins']]},
        {'t': 'match', 'txt': 1, 'h': 'Part 2. Where are they from?', 'pairs': [['She’s from China. She’s …', 'Chinese'], ['He’s from Mexico. He’s …', 'Mexican'], ['They’re from Russia. They’re …', 'Russian'], ['We’re from Spain. We’re …', 'Spanish'], ['I’m from Turkey. I’m …', 'Turkish'], ['You’re from America. You’re …', 'American']]},
    ], {}),
    ('Grammar – This, that, these, those · a, an · be', 'Grammar', 'gram', 'Ngữ pháp Unit 1', 'Đọc câu và chọn từ đúng.', [
        {'t': 'choice', 'items': [
            {'q': 'Look at _ photo here! It’s my family.', 'o': ['this', 'these', 'those'], 'x': 'here + một bức ảnh → this'},
            {'q': '_ two girls over there are twins.', 'o': ['Those', 'That', 'This'], 'x': 'over there + số nhiều → those'},
            {'q': 'Is _ your dad over there?', 'o': ['that', 'those', 'these'], 'x': 'over there + một người → that'},
            {'q': '_ are my new chairs. Come and sit here.', 'o': ['These', 'This', 'That'], 'x': 'here + số nhiều → these'},
            {'q': 'Maria is _ Spanish girl in my class.', 'o': ['a', 'an', 'are'], 'x': 'Spanish bắt đầu bằng âm s → a'},
            {'q': 'My teacher has got _ American friend.', 'o': ['an', 'a', 'is'], 'x': 'American bắt đầu bằng nguyên âm → an'},
            {'q': 'The twins _ from Russia.', 'o': ['are', 'is', 'am'], 'x': 'the twins = they → are'},
            {'q': 'I _ Turkish. I’m from Spain.', 'o': ['’m not', 'aren’t', 'isn’t'], 'x': 'I → am not'},
            {'q': 'That camera _ my dad’s. It’s my brother’s.', 'o': ['isn’t', 'aren’t', '’m not'], 'x': 'that camera = it → isn’t'},
            {'q': 'We’re Mexican and this is _ house.', 'o': ['our', 'we', 'us'], 'x': 'của chúng tôi → our'}]},
    ], {}),
    ('Movers Reading Part 2 – The new children', 'Reading Part 2', 'read', 'Đề Movers · Reading Part 2', 'Paul đang nói chuyện với bạn Vicky. Đọc rồi chọn câu trả lời đúng nhất cho Vicky.', [
        {'t': 'note', 'html': 'Read the text and choose the best answer. <b>Paul</b> is talking to his friend <b>Vicky</b> about the new children in her class.<br><br>' + E + '<b>Paul:</b> Hi, Vicky! How are you today?<br><b>Vicky:</b> <b>I’m fine, thanks.</b> ✓'},
        {'t': 'choice', 'one': 1, 'items': [
            {'q': '<b>Paul:</b> Are there any new children in your class?<br><b>Vicky:</b> _', 'o': ['Yes, there are three.', 'Yes, he is.', 'No, this is my class.'], 'x': '“Are there …?” → “Yes, there are.”'},
            {'q': '<b>Paul:</b> Where are they from?<br><b>Vicky:</b> _', 'o': ['One is from Spain and two are from China.', 'They’re in the classroom now.', 'They’re nine years old.'], 'x': '“Where … from?” hỏi đến từ đâu.'},
            {'q': '<b>Paul:</b> Is this a photo of them?<br><b>Vicky:</b> _', 'o': ['Yes, it is. Look!', 'Yes, they are.', 'Yes, I have.'], 'x': '“Is this …?” → “Yes, it is.”'},
            {'q': '<b>Paul:</b> Who are those two boys?<br><b>Vicky:</b> _', 'o': ['They’re twins. Their names are Jim and Jack.', 'That’s an old camera.', 'He’s my brother.'], 'x': '“those two boys” là số nhiều → “They’re”.'},
            {'q': '<b>Paul:</b> Whose camera is that on the table?<br><b>Vicky:</b> _', 'o': ['It’s my dad’s.', 'It’s black and white.', 'It’s under the chair.'], 'x': '“Whose …?” hỏi của ai.'},
            {'q': '<b>Paul:</b> Would you like to take a photo with me?<br><b>Vicky:</b> _', 'o': ['Yes, please! Let’s stand here.', 'Yes, I like this bag.', 'No, it isn’t a photo.'], 'x': '“Would you like to …?” là lời mời.'}]},
    ], {}),
    ('Dictation – My new class', 'Dictation', 'write', 'Nghe chép', 'Nghe từng câu rồi gõ từ còn thiếu. Nghe lại được nhiều lần. Từ chỉ quốc tịch viết hoa chữ đầu.', [
        {'t': 'cloze', 'au': 'dic', 'text': ['Hi! My name is Lily and this is a [photo] of my new class.', 'The girl next to me is Anna. She is [Russian].', 'Those two boys are [twins]. They are from Mexico.', 'Their [dad] is a cook. He makes very good [Mexican] food.', 'The tall girl on the [chair] is Maria. She isn’t [American]. She is [Spanish].', 'That big [bag] on the [table] is my teacher’s.']},
    ], {'dic': [('G', 'Hi! My name is Lily, and this is a photo of my new class.', 3.5), ('G', 'The girl next to me is Anna. She is Russian.', 3.5), ('G', 'Those two boys are twins. They are from Mexico.', 3.5), ('G', 'Their dad is a cook. He makes very good Mexican food.', 4.5), ('G', 'The tall girl on the chair is Maria. She isn’t American. She is Spanish.', 5), ('G', 'That big bag on the table is my teacher’s.', 1)]}),
    ('Movers Listening Part 1 – The garden party', 'Listening Part 1', 'listen', 'Đề Movers · Listening Part 1', 'Nghe rồi nối tên với đúng người: bấm vào tên, sau đó bấm vào người trong tranh. Đường màu xanh dương là ví dụ. Có một tên không dùng đến.', [
        {'t': 'names', 'au': 'par', 'img': 'garden-party', 'alt': 'Tám người trong vườn trường', 'ex': ['Sally', 0], 'people': [[10, 35], [14, 74], [32, 51], [45, 33], [62, 42], [85, 53], [94, 31], [84, 83]],
         'names': {'Jack': 2, 'Vicky': 5, 'Daisy': 6, 'Fred': 7, 'Mary': None, 'Peter': 1}},
    ], {'par': [
        ('N', 'Look at the picture. Listen and look. There is one example.', 1.2),
        ('M', 'Hello, Lily! Is this a photo of your school party?', .5), ('G', 'Yes, it is, Grandpa. We’re in the school garden.', .5), ('M', 'Who’s this girl with the camera?', .5), ('G', 'She’s taking a photo of a bird. That’s Sally. She’s American.', .5), ('M', 'What a nice pink dress!', 1.2),
        ('N', 'Can you see the line? This is an example. Now you listen and draw lines.', 1.5),
        ('N', 'One.', .6), ('M', 'And look at these two boys! They’ve got the same T-shirts.', .5), ('G', 'Yes. They’re twins, and they’re Chinese. One of them is Jack.', .5), ('M', 'Is he the boy with the kite?', .5), ('G', 'No, that’s his brother. Jack’s kicking a ball.', 3),
        ('N', 'Two.', .6), ('G', 'Can you see Daisy? She’s my best friend.', .5), ('M', 'Is she sitting on a chair?', .5), ('G', 'No, she’s walking to our table. She’s got a big school bag.', .5), ('M', 'Oh, yes! It’s blue. Is she Spanish?', .5), ('G', 'No, she isn’t. She’s Mexican.', 3),
        ('N', 'Three.', .6), ('M', 'There’s a boy with brown hair here. Is he Peter?', .5), ('G', 'Which boy? There are two boys with brown hair.', .5), ('M', 'This one, with the glasses. He’s reading a book.', .5), ('G', 'That’s right. That’s Peter. He loves books!', 3),
        ('N', 'Four.', .6), ('M', 'And who’s that man with the sandwiches? Is he your teacher?', .5), ('G', 'No, he’s Peter’s dad. My teacher is the woman in the purple sweater.', .5), ('M', 'Oh, she’s having a drink. What’s her name?', .5), ('G', 'It’s Vicky. She’s very funny!', 3),
        ('N', 'Five.', .6), ('G', 'Look at this small dog, Grandpa! It’s Fred’s dog.', .5), ('M', 'It’s lovely! And where’s Fred?', .5), ('G', 'He’s playing with it on the grass. He’s wearing a red cap.', .5), ('M', 'I can see him now. It’s a great party, Lily!', 1.5),
        ('N', 'Now listen again.', .3)]}),
])}
for d in DAYS.values():   # nghe hai lần như đề thi
    for b in d[3]:
        for k, L in b[6].items():
            if L[-1][1] == 'Now listen again.': i = next(i for i, x in enumerate(L) if x[1] == 'One.'); b[6][k] = L + L[i:-1] + [('N', 'That is the end of Part One.', .5)]


W = words("""
brother | a boy in your family | anh trai, em trai
sister | a girl in your family | chị gái, em gái
daughter | a girl is this to her mum and dad | con gái
sons | boys are these to their mum and dad | những người con trai
parents | your mum and dad | bố mẹ
wife | a married woman is this to her husband | vợ
bored | not happy because you have got nothing to do | chán, buồn chán
clever | good at learning things | thông minh
funny | a person who makes you laugh is this | hài hước
hungry | you want to eat something | đói
tired | you want to sleep or sit down | mệt
sad | not happy | buồn
hot | not cold | nóng
nice | kind and good | tốt bụng, dễ mến
children | girls and boys | trẻ em""")
d, a = dictation("""
My name is Ben and this is my [family].
My [parents] are cooks. They aren’t at home now.
My [sister] Emma is five. She is very [funny].
My brothers are twins and they are [clever].
Look at our dog! It isn’t sad. It’s [hungry].
It’s nine o’clock at night and the [children] are [tired].""")
DAYS['6'] = (2, 'Homework check + Movers practice: Reading Part 3, Listening Part 2', W, [
    part('Matching – Families and feelings', MATCH, defs(W)),
    part('Grammar – am, is, are', GRAM, mc("""
My mum and dad _ teachers. | are | is | am | mum and dad = they → are
I _ bored. Let’s play a game! | ’m | ’s | ’re | I → am
_ your brother funny? | Is | Are | Am | your brother = he → Is
We _ hungry. We’ve got sandwiches. | aren’t | isn’t | ’m not | we → are not
A: Are the children tired? B: Yes, they _. | are | is | aren’t | Trả lời ngắn: Yes, they are.
A: Is your sister sad? B: No, she _. | isn’t | is | aren’t | No → isn’t
How old _ your twins? | are | is | am | twins số nhiều → are
This is Mr Hill and this is _ wife, Jane. | his | her | he | vợ của ông ấy → his wife
Lucy and I _ in the same class. | are | am | is | Lucy and I = we → are
My daughter _ six. She’s seven today! | isn’t | aren’t | ’m not | my daughter = she → isn’t""")),
    part('Kate’s family', ('R', 3, 'Movers'), story_box('Read the story. Choose a word from the box', [
        'My name is Kate and I’m nine. There are four children in my family: my three <b>brothers</b> (example) and me. My mum is a doctor. She knows a lot about science and maths. She is very [clever].',
        'My dad is a cook at a school. We always laugh at his stories because he is very [funny]. Mum loves them too. ‘You’ve got a good husband, Mum,’ I say. ‘Yes, and he’s got a good [wife]!’ says Dad.',
        'Today is Saturday and we are in the garden. It isn’t a cold day. It’s very [hot], so Dad has got ice creams for the children. But my brother Tom isn’t happy. He is [sad] because his ice cream is on the ground! ‘Here you are, Tom,’ says Mum. ‘You can have my ice cream.’ Now Tom is happy again.'],
        ['clever', 'funny', 'wife', 'hot', 'sad', 'hungry', 'daughter', 'bored'], 'Now choose the best name for the story', ['An ice cream for Tom', 'Dad’s new school', 'A cold day in the garden'])),
    part('Dictation – My family', DICT, d, a),
    part('The new family', ('L', 2, 'Movers'), [{'t': 'note', 'html': '<b>The new family in our street</b><br><br><b>Example:</b> Family is from: <b>Spain</b>'},
        {'t': 'cloze', 'au': 'fam', 'text': ['Family name: [Parker]', 'Number of children: [4|four]', 'Father’s job: [nurse|a nurse]', 'Daughter’s name: [Lily]', 'House number: [52|fifty-two|fifty two]']}],
        {'fam': exam('Two', 'Listen and look. There is one example.', """
            W: Hello, Nick! Is there a new family in your street?
            B: Yes, Mrs Green. They’re very nice, and they’re from Spain!
            W: From Spain? That’s great!""", 'Now you listen and write.', ["""
            W: And what’s their family name?
            B: It’s Parker.
            W: How do you spell that?
            B: P, A, R, K, E, R.""", """
            W: Have they got two children?
            B: No, they’ve got four children. Three sons and one daughter.
            W: Four! That’s a big family.""", """
            W: What’s the father’s job? Is he a teacher?
            B: No, he isn’t. He’s a nurse. The mother is a doctor.
            W: A nurse! That’s a good job.""", """
            W: And how old is the daughter?
            B: She’s nine and she’s in my class. Her name’s Lily.
            W: Lily. How do you spell that?
            B: L, I, L, Y. She’s very clever and funny.""", """
            W: Which house are they in, Nick?
            B: They’re at number fifty-two.
            W: Oh! So they’re next to my sister’s house. She’s at number fifty-four."""])}),
])

W = words("""
bathroom | you have a shower in this room | phòng tắm
bedroom | you sleep in this room | phòng ngủ
dining room | the family eats dinner in this room | phòng ăn
kitchen | you cook food in this room | nhà bếp
living room | people sit on the sofa and watch TV here | phòng khách
hall | you see this first when you open the front door | hành lang, sảnh
bookcase | you put your books in this | tủ sách
clock | you look at this to know the time | đồng hồ treo tường
poster | a big picture you put on a wall | tấm áp phích
fish tank | pet fish live in this | bể cá
door | you open this to go into a room | cửa ra vào
bath | you wash your body in this | bồn tắm
plant | a small green thing that lives in a pot | cây xanh trong chậu
wallpaper | coloured paper on the walls of a room | giấy dán tường
stairs | you go up these to the bedrooms | cầu thang""")
d, a = dictation("""
There are eight rooms in our [house].
The [kitchen] is next to the [dining room].
There’s a big [bookcase] behind the door.
There are two [posters] on the wall in my bedroom.
There isn’t a [clock] in the [bathroom].
Our fish [tank] is in the living room, next to the [sofa].""", 'B')
DAYS['9'] = (3, 'Homework check + Movers practice: Reading Part 4, Listening Part 3', W, [
    part('Matching – Rooms and things in the house', MATCH, defs(W)),
    part('Grammar – There is, there are', GRAM, mc("""
There _ a clock in the kitchen. | is | are | be | a clock số ít → is
There _ two posters above my bed. | are | is | has | two posters số nhiều → are
_ there a bath in your bathroom? | Is | Are | Has | a bath số ít → Is there
There aren’t _ books in this bookcase. | any | some | a | câu phủ định số nhiều → any
A: Are there any plants in the hall? B: Yes, there _. | are | is | aren’t | Yes, there are.
There are _ chairs in the dining room. | some | any | a | câu khẳng định số nhiều → some
There _ any fish in the fish tank. | aren’t | isn’t | are | fish ở đây số nhiều, có any → aren’t
How many bedrooms _ there in your flat? | are | is | have | How many + số nhiều → are there
There isn’t _ door between the two rooms. | a | any | some | door số ít đếm được → a
A: Is there a sofa in your room? B: No, there _. | isn’t | aren’t | is | No, there isn’t.""")),
    part('My favourite room', ('R', 4, 'Movers'), gaps('My favourite room', [
        'My favourite room is our living room. It’s a big room and there _ two windows in it, so it’s never dark. The walls are yellow and there’s _ old clock next to the door.',
        'There _ a TV in this room. The TV is in the kitchen. But there are _ books here, in a big bookcase, and I love reading on the sofa.',
        'My brother’s favourite thing is the fish tank. He _ got five fish. They’re small and orange. In the evening we sit _ front of the tank and look at the fish.'],
        [('are', 'is', 'has'), ('an', 'a', 'any'), ('isn’t', 'aren’t', 'not'), ('lots of', 'lot of', 'a lots'), ('has', 'have', 'is'), ('in', 'on', 'at')])),
    part('Dictation – Our house', DICT, d, a),
    part('Where are they?', ('L', 3, 'Movers'), letters('roo', 'Mr Hill is at home with his big family. Where is each person now? Listen and choose the letter.', ['m-room-bath', 'm-room-bed', 'm-room-dining', 'm-room-kitchen', 'm-room-living', 'm-room-hall', 'm-room-study', 'm-room-balcony'],
        {'Mr Hill': 'm-room-kitchen'}, {'Aunt Sue': 'm-room-study', 'Jim': 'm-room-living', 'Grandma': 'm-room-balcony', 'Daisy': 'm-room-bed', 'Paul': 'm-room-hall'}),
        {'roo': exam('Three', 'Listen and look. There is one example.', """
            G: Hello, Mr Hill! It’s Vicky, Daisy’s friend from school.
            M: Hello, Vicky! I’m in the kitchen. There’s a big chicken for dinner today!
            G: Oh, that’s nice.""", 'Can you see the letter for Mr Hill? Now you listen and choose the letters.', ["""
            G: Is Aunt Sue at your house today?
            M: Yes, she is, but she isn’t in the kitchen with me.
            G: Is she in the dining room?
            M: No. She’s in the room with the computer. There are lots of books in the bookcase there, and she loves reading!""", """
            G: And where’s Jim?
            M: He was in the bathroom, but now he’s with his fish.
            G: Have you got fish?
            M: Yes, there’s a fish tank next to the green sofa. Jim loves sitting there.""", """
            M: Grandma’s here too.
            G: Is she in her bedroom?
            M: No, she isn’t. It’s a sunny day, so she’s outside with her plants. She’s got a small chair there.""", """
            G: Can I talk to Daisy, please?
            M: Oh, sorry, Vicky! She’s very tired today. There’s a red blanket on her bed, and she’s under it!
            G: Is she sleeping? OK!""", """
            G: What about Paul? Is he in bed too?
            M: No, he’s putting his coat on. He wants to go to the park.
            G: Is he by the front door?
            M: Yes, he’s in the hall. Come to the park with him, Vicky!"""])}),
])

W = words("""
school bag | you carry your books to school in this | cặp sách
pencil case | you put your pens and pencils in this | hộp bút
water bottle | you carry a drink in this | bình nước
keys | you open doors with these | chìa khóa
scarf | you wear this around your neck when it’s cold | khăn quàng cổ
gloves | you wear these on your hands | găng tay
wallet | you put your money in this | cái ví
mobile phone | you call your friends with this | điện thoại di động
banana | a long yellow fruit | quả chuối
chocolate | a sweet brown food | sô-cô-la
football | you kick this in a game | quả bóng đá
clean | not dirty | sạch
dirty | not clean | bẩn, dơ
dark | not light | tối, sẫm màu
heavy | difficult to carry | nặng""")
d, a = dictation("""
I’ve got a new green [school bag].
My [pencil case] is red and it’s very [clean].
Has your brother got a water [bottle]?
There’s a [banana] and some [chocolate] in my bag.
We haven’t got our [keys]. They’re at home.
Whose [scarf] is this? It’s old and [dirty].""")
DAYS['12'] = (4, 'Homework check + Movers practice: Reading Part 5, Listening Part 4', W, [
    part('Matching – In my school bag', MATCH, defs(W)),
    part('Grammar – have got, has got', GRAM, mc("""
I _ got a new pencil case. | have | has | am | I → have got
My sister _ got a blue scarf. | has | have | is | my sister = she → has got
_ you got your keys? | Have | Has | Are | you → Have
Tom _ got a phone. He’s only six. | hasn’t | haven’t | isn’t | Tom = he → hasn’t got
A: Has Anna got a wallet? B: Yes, she _. | has | have | is | Yes, she has.
We haven’t got _ water. | any | a | some | phủ định → any
My parents _ got a black car. | have | has | are | parents = they → have got
A: Have they got a football? B: No, they _. | haven’t | hasn’t | aren’t | No, they haven’t.
What _ Ben got in his bag? | has | have | is | Ben = he → has
This is my dad and that’s _ water bottle. | his | he | him | của bố → his""")),
    part('The heavy school bag', ('R', 5, 'Movers'), finish('The heavy school bag', [
        'Jack is eight. He’s got a big blue school bag. This morning the bag is very heavy. ‘I can’t carry it!’ says Jack. ‘What’s in my bag today?’',
        'His mum opens the bag on the kitchen table. There are five school books and a pencil case. There’s a water bottle too. ‘That’s OK,’ says Mum. ‘You need these things at school.’',
        'Then Mum finds a dirty football! ‘Jack! You haven’t got a sports lesson today!’ she says. Under the football there are six old bananas. They’re black! ‘Oh no!’ says Jack. ‘They’re from last week.’',
        'At the bottom of the bag there are some keys. ‘Those are Dad’s car keys!’ says Mum. Now Dad runs into the kitchen. He’s got his coat and his hat, and he’s looking for something. ‘Good morning! Where are my keys?’ he asks. Jack laughs. ‘Here you are, Dad!’ he says.'],
        'Jack is <b>eight</b> years old.', [
        ('Jack’s school bag is big and _ .', 'blue'), ('Jack can’t _ his bag this morning.', 'carry'), ('Mum opens the bag on the _ .', 'kitchen table'), ('Jack hasn’t got a _ today.', 'sports lesson'),
        ('The six old bananas are _ .', 'black'), ('Mum finds Dad’s _ in the bag.', 'car keys|keys'), ('Dad comes into the kitchen with his coat and his _ .', 'hat')])),
    part('Dictation – What have you got?', DICT, d, a),
    part('Which one is it?', ('L', 4, 'Movers'), [{'t': 'choice', 'au': 'tik', 'one': 1, 'items': [
        {'q': 'What has Paul got for his birthday?', 'o': [{'p': 'm-t12-sportsbag'}, {'p': 'm-t12-schoolbag'}, {'p': 'm-t12-pencilcase'}]},
        {'q': 'What is Mary wearing today?', 'o': [{'p': 'm-t12-gloves'}, {'p': 'm-t12-scarf'}, {'p': 'm-t12-hat'}]},
        {'q': 'Which is Fred’s ball?', 'o': [{'p': 'm-t12-balldirty'}, {'p': 'm-t12-ballclean'}, {'p': 'm-t12-basketball'}]},
        {'q': 'What drink has Jane got?', 'o': [{'p': 'm-t12-water'}, {'p': 'm-t12-tea'}, {'p': 'm-t12-juice'}]},
        {'q': 'Where are Mum’s keys?', 'o': [{'p': 'm-t12-keysshoe'}, {'p': 'm-t12-keystable'}, {'p': 'm-t12-keyschair'}]}]}],
        {'tik': exam('Four', 'Listen and choose the right picture.', '', '', ["""
            N: What has Paul got for his birthday?
            G: Happy birthday, Paul! Is that a new school bag?
            B: No, it isn’t. I’ve got an old one for school. This is for my football things.
            G: So it’s a sports bag. It’s great!
            B: Yes, and there’s a pencil case from my sister, but that’s for her friend!""", """
            N: What is Mary wearing today?
            W: It’s cold today, Mary! Where’s your red scarf?
            G: It’s dirty, Mum. But I’ve got my blue gloves on. Look!
            W: Good. And your yellow hat?
            G: I don’t like that hat, Mum. My hands are cold, not my head!""", """
            N: Which is Fred’s ball?
            M: Is this your ball, Fred? The orange one?
            B: No, Dad. That’s a basketball. I’ve got a football.
            M: There’s a clean white football here.
            B: That’s Jim’s. My football is very dirty!""", """
            N: What drink has Jane got?
            M: Have you got some orange juice in your school bag, Jane?
            G: No, Dad. I’ve got water in my green bottle.
            M: That’s good. Would you like a cup of tea now?
            G: No, thanks. I’m not thirsty.""", """
            N: Where are Mum’s keys?
            W: Oh, where are my keys? They aren’t on the table.
            B: Are they under the chair, Mum?
            W: No, they aren’t there. Oh, look at the cat! What’s it doing with my shoe?
            B: Mum! Your keys are in the shoe!"""])}),
])

W = words("""
cook | make food | nấu ăn
swim | move in the water with your arms and legs | bơi
sail | move on water in a boat | đi thuyền buồm
speak | say words | nói
remember | not forget something | nhớ
hair | this grows on your head | tóc
head | your eyes, nose and mouth are on this part of your body | đầu
leg | you’ve got two of these for walking and running | chân
mouth | you eat and speak with this | miệng
person | one man, woman, boy or girl | một người
famous | lots of people know this person | nổi tiếng
laptop | a small computer you can carry | máy tính xách tay
climb | go up a tree or a mountain | leo, trèo
guitar | you play music on this with your hands | đàn ghi-ta
bike | you ride this and it’s got two wheels | xe đạp""")
d, a = dictation("""
My brother can [swim] and he can [sail] a boat.
I can’t [cook], but I can make a sandwich.
Can you stand on your [head]?
She’s very [famous] and she can [speak] four languages.
Put your left [leg] behind your right leg.
I can’t [remember] the name of that [person].""")
CAMP = [[9, 31], [24.5, 33], [52, 39], [16, 52], [37, 74], [68, 58], [90, 22], [87, 79]]
DAYS['18'] = (5, 'Homework check + Movers practice: Reading Part 2, Listening Part 1', W, [
    part('Matching – Activities and the body', MATCH, defs(W)),
    part('Grammar – can, can’t · prepositions of place', GRAM, mc("""
My sister can _ very well. | swim | swims | swimming | can + động từ nguyên mẫu
Dad _ cook. His food is terrible! | can’t | can | isn’t | món ăn dở → can’t
A: Can you ride a bike? B: Yes, I _. | can | am | do | Yes, I can.
_ your brother play the guitar? | Can | Is | Has | hỏi khả năng → Can
I can _ Spanish and Chinese. | speak | speaking | speaks | can + speak
They can’t _ his name. | remember | remembers | remembering | can’t + động từ nguyên mẫu
The cat is _ the two chairs. | between | on | in | ở giữa hai cái ghế → between
Your shoes are _ the bed. I can’t see them! | under | above | on | không nhìn thấy → under
The boy is standing _ his head. | on | in | at | đứng bằng đầu → on his head
Our tent is next _ the lake. | to | from | of | next to = bên cạnh""")),
    part('At the holiday camp', ('R', 2, 'Movers'), talk('Sally', 'Peter', '<b>Sally</b> is talking to her friend <b>Peter</b> at a holiday camp.', ('Hello, Peter! Do you like this camp?', 'Yes, it’s great!'), [
        ('Can you swim, Peter?', 'Yes, but not very well.', 'Yes, it’s in the lake.', 'No, he can’t.', '“Can you …?” → “Yes (I can)”, nói về mình.'),
        ('Who’s that boy in the boat?', 'That’s Nick. He’s in my class.', 'It’s a small red boat.', 'He can sail.', '“Who …?” hỏi là ai.'),
        ('Where’s your sister?', 'She’s climbing that tree.', 'She’s ten years old.', 'Yes, that’s my sister.', '“Where …?” hỏi ở đâu.'),
        ('What can your sister do?', 'Lots of things! She can sail and cook.', 'She’s got two bikes.', 'I can’t do that.', '“What can … do?” hỏi làm được gì.'),
        ('Can I play your guitar?', 'Of course! Here you are.', 'No, it isn’t a guitar.', 'I can play it too.', '“Can I …?” xin phép → “Of course!”'),
        ('Let’s have lunch now.', 'Good idea! I’m hungry.', 'I’m not a cook.', 'No, I haven’t got one.', '“Let’s …” là lời rủ.')])),
    part('Dictation – What can you do?', DICT, d, a),
    part('The holiday camp', ('L', 1, 'Movers'), [{'t': 'names', 'au': 'cam', 'img': 'm-scene-camp', 'alt': 'Tám người ở trại hè bên hồ', 'ex': ['Charlie', 2], 'people': CAMP,
        'names': {'Julia': 3, 'Nick': 0, 'Lucy': None, 'Sam': 4, 'Anna': 5, 'Kim': 6}}],
        {'cam': exam('One', 'Look at the picture. Listen and look. There is one example.', """
            W: Hi, Tom! Is this a picture of your holiday camp?
            B: Yes, Aunt Jill. It’s next to a big lake. I love it there!
            W: Who’s the man in the white apron?
            B: That’s Charlie. He can cook very well! Look, he’s cooking our dinner.""", 'Can you see the line? This is an example. Now you listen and draw lines.', ["""
            W: Can the children ride bikes there?
            B: Yes, they can. Look, there’s Julia. She’s on a red bike.
            W: Is she the girl with the long blonde hair?
            B: Yes, that’s her.""", """
            W: Oh, look at this boy! What’s he doing?
            B: He’s standing on his head!
            W: What’s his name?
            B: That’s Sam. He can stand like that for two minutes!""", """
            W: Who can play the guitar?
            B: Anna can. She’s one of our teachers.
            W: Is she sitting between the two tents?
            B: She’s sitting on that long piece of wood. She’s got short red hair.""", """
            B: And there’s my best friend, Kim.
            W: Is Kim the boy in the lake?
            B: No. Kim can’t swim, but he can climb. He’s in the tree!
            W: Oh, yes! I can see him now. He’s very high up.""", """
            W: And who’s that in the boat with the red sail?
            B: That’s Nick. He can sail, and he’s only eight!
            W: That’s fantastic! Can you sail too, Tom?
            B: No, I can’t. But I want to learn."""])}),
])

W = words("""
butter | you put this yellow food on bread | bơ
cheese | a food made from milk | phô mai
chicken | a kind of meat from a bird | thịt gà
chips | long, thin pieces of hot potato | khoai tây chiên
juice | a drink made from fruit | nước ép
milk | a white drink from cows | sữa
soup | a hot food you eat with a spoon | súp
vegetables | carrots, beans and potatoes are these | rau củ
potatoes | brown vegetables that grow under the ground | khoai tây
cakes | sweet food for birthday parties | bánh ngọt
Saturday | the day after Friday | thứ Bảy
March | the month after February | tháng Ba
special | not like every other day or thing | đặc biệt
fifty | this number comes after forty-nine | năm mươi
until | from now to a later time | cho đến khi""")
d, a = dictation("""
There’s some [milk] and some [butter] in the fridge.
I’d like some chicken and [chips], please.
Our lunch is at half past [twelve].
The café is open on [Saturday] from nine o’clock [until] five o’clock.
My birthday is in [March].
We haven’t got any [vegetables] for the [soup].""", 'B')
DAYS['21'] = (6, 'Homework check + Movers practice: Reading Part 3, Listening Part 2', W, [
    part('Matching – Food and time', MATCH, defs(W)),
    part('Grammar – some, any · at, on, in', GRAM, mc("""
There’s _ milk in the glass. | some | any | a | milk không đếm được, câu khẳng định → some
We haven’t got _ potatoes. | any | some | a | phủ định → any
Would you like _ apple? | an | a | any | apple bắt đầu bằng nguyên âm → an
There _ some soup in the bowl. | is | are | have | soup không đếm được → is
There _ some cakes on the table. | are | is | has | cakes số nhiều → are
Is there _ cheese in the fridge? | any | an | a | câu hỏi, không đếm được → any
The party is _ Saturday. | on | in | at | on + thứ trong tuần
I have breakfast _ seven o’clock. | at | on | in | at + giờ
My birthday is _ March. | in | on | at | in + tháng
The shop is open _ nine until six. | from | at | on | from … until … = từ … đến …""")),
    part('A special breakfast', ('R', 3, 'Movers'), story_box('Read the story. Choose a word from the box', [
        'It’s Sunday and it’s Mum’s birthday. Jim and Daisy are in the <b>kitchen</b> (example) at seven o’clock. They want to make a special breakfast for Mum. ‘Let’s make some sandwiches,’ says Jim. ‘Mum loves cheese. Is there any in the [fridge]?’',
        'Daisy looks. ‘There’s some milk, but there isn’t any [cheese]!’ she says. ‘OK,’ says Jim. ‘Is there any bread?’ ‘Yes, there is,’ says Daisy. ‘And there’s some butter to put on it.’',
        'Then Daisy finds three oranges. ‘Look! We can make some orange [juice],’ she says. They put the drink in a big blue [glass] and they put the bread and butter on a plate.',
        '‘Happy birthday, Mum!’ say the children. Mum opens her eyes. ‘Oh, how nice!’ she says. ‘But what time is it?’ Jim looks at the [clock]. ‘It’s half past seven,’ he says. ‘That’s a good time for breakfast!’ says Mum.'],
        ['fridge', 'cheese', 'juice', 'glass', 'clock', 'chips', 'soup', 'vegetables'], 'Now choose the best name for the story', ['Breakfast for Mum', 'Jim’s birthday cake', 'Lunch at a café'])),
    part('Dictation – Food and time', DICT, d, a),
    part('The new café', ('L', 2, 'Movers'), [{'t': 'note', 'html': '<b>The new café</b><br><br><b>Example:</b> Day of the party: <b>Saturday</b>'},
        {'t': 'cloze', 'au': 'caf', 'text': ['Name of café: The [Green] Kitchen', 'Party starts at: [3|three|3.00|3:00] o’clock', 'Food at the party: chicken and [chips]', 'Children can make: [cakes|some cakes|cake]', 'Address: [15|fifteen] Park Street']}],
        {'caf': exam('Two', 'Listen and look. There is one example.', """
            G: Dad! There’s a new café in our street and there’s a party there!
            M: Great! When is it? Is it on Friday?
            G: No, it’s on Saturday.""", 'Now you listen and write.', ["""
            M: What’s the name of the café?
            G: It’s called the Green Kitchen.
            M: The Green Kitchen? How do you spell green?
            G: G, R, E, E, N. Like the colour, Dad!""", """
            M: What time is the party? Is it at two o’clock?
            G: No. It’s from three o’clock until five o’clock.
            M: OK. Three o’clock is good. We can have lunch at home first.""", """
            G: And there’s some food for the children.
            M: Is there any soup?
            G: No, there isn’t. There’s chicken and chips!
            M: Chips! You love those.""", """
            G: And children can cook there too!
            M: What can you make? Sandwiches?
            G: No, we can make cakes!
            M: Oh, good! Can I have one?""", """
            M: And where is it in our street?
            G: It’s at number fifteen, Park Street.
            M: Number fifty?
            G: No, Dad. Fifteen! It’s next to the bookshop."""])}),
])

W = words("""
get up | leave your bed in the morning | thức dậy
get dressed | put on your clothes | mặc quần áo
wash your face | clean your eyes, nose and mouth with water | rửa mặt
have breakfast | eat your first food of the day | ăn sáng
catch the bus | get on this to go to school, not in a car or on foot | bắt xe buýt
have lunch | eat in the middle of the day | ăn trưa
have dinner | eat with your family in the evening | ăn tối
have a shower | stand under warm water and wash | tắm vòi sen
go to bed | do this when you’re tired at night | đi ngủ
study | read and learn things for school | học bài
morning | the first part of the day | buổi sáng
afternoon | the part of the day after lunch | buổi chiều
evening | the part of the day before night | buổi tối
half | thirty minutes of an hour is this | một nửa, 30 phút
quarter | fifteen minutes of an hour is this | một phần tư, 15 phút""")
d, a = dictation("""
Ben [gets] up at half past [six].
He has a [shower] and then he gets [dressed].
He [catches] the bus at quarter to [eight].
He doesn’t [have] lunch at home.
He studies in the [evening] before dinner.
He goes to [bed] at quarter past [nine].""")
DAYS['24'] = (7, 'Homework check + Movers practice: Reading Part 4, Listening Part 3', W, [
    part('Matching – My day', MATCH, defs(W)),
    part('Grammar – Present simple · telling the time', GRAM, mc("""
My brother _ up at seven o’clock. | gets | get | getting | he → gets
I _ breakfast in the kitchen. | have | has | having | I → have
She _ go to school on Sundays. | doesn’t | don’t | isn’t | she → doesn’t
They _ watch TV in the morning. | don’t | doesn’t | aren’t | they → don’t
Dad _ the bus to work. | catches | catch | catchs | catch → catches
Vicky _ English every evening. | studies | studys | study | study → studies
We go _ bed at nine o’clock. | to | in | at | go to bed
6.30 = half _ six | past | to | from | 6 giờ rưỡi → half past six
7.45 = quarter to _ | eight | seven | nine | 8 giờ kém 15 → quarter to eight
9.15 = quarter _ nine | past | to | at | 9 giờ 15 → quarter past nine""")),
    part('The bat', ('R', 4, 'Movers'), gaps('Bats', [
        'Bats are small animals with wings, but they aren’t birds. Bats _ like the day. They sleep in the morning and in the afternoon, and they wake up _ the evening.',
        'A bat _ sleep in a bed. It sleeps in a tree or in a cave with its head down and its feet up!',
        'At night, bats fly and look _ food. Some bats eat fruit, and _ bats eat flies.',
        'A bat can’t see very well at night, but it has very good ears. It listens and _ its food in the dark. Then, before the sun comes up, it goes home and sleeps again.'],
        [('don’t', 'doesn’t', 'aren’t'), ('in', 'on', 'at'), ('doesn’t', 'don’t', 'isn’t'), ('for', 'to', 'from'), ('other', 'another', 'every'), ('finds', 'find', 'finding')])),
    part('Dictation – Ben’s day', DICT, d, a),
    part('Ben’s day', ('L', 3, 'Movers'), letters('day', 'Ben is telling Miss Park about his day. What does Ben do at each time? Listen and choose the letter.', ['m-daily-' + x for x in 'dinner bus sleep wash study lunch breakfast football'.split()],
        {'quarter to seven': 'm-daily-wash'}, {'quarter past seven': 'm-daily-breakfast', 'quarter to eight': 'm-daily-bus', 'half past twelve': 'm-daily-lunch', 'half past four': 'm-daily-football', 'quarter past nine': 'm-daily-sleep'}),
        {'day': exam('Three', 'Listen and look. There is one example.', """
            W: Hello, Ben. Tell me about your day. What time do you get up?
            B: I get up at half past six, Miss Park. Then I go to the bathroom and I wash my face.
            W: What time is that?
            B: At quarter to seven.""", 'Can you see the letter for quarter to seven? Now you listen and choose the letters.', ["""
            W: And do you have breakfast at home?
            B: Yes, I do. I have milk and cereal in the kitchen.
            W: At seven o’clock?
            B: No, at quarter past seven. I get dressed first.""", """
            W: Do you walk to school?
            B: No, I don’t. I catch the yellow bus.
            W: What time does the bus come?
            B: It comes at quarter to eight. I run to the bus stop every morning!""", """
            W: Do you go home for lunch?
            B: No, I eat with my friends at school. We have sandwiches.
            W: What time is that? At twelve o’clock?
            B: No, we have lunch at half past twelve.""", """
            W: And after school? Do you study in the afternoon?
            B: No, not in the afternoon. I study in the evening, after dinner.
            W: So what do you do at half past four?
            B: I go to the park and play football!""", """
            W: That’s a long day! What time do you go to bed?
            B: Well, my brother goes to bed at eight o’clock because he’s only four.
            W: And you?
            B: I go to bed at quarter past nine. And then I sleep!"""])}),
])

W = words("""
history | you learn about old times in this lesson | môn lịch sử
music | you sing and play the guitar in this lesson | môn âm nhạc
maths | you work with numbers in this lesson | môn toán
science | you learn about animals, plants and the world in this lesson | môn khoa học
geography | you learn about countries and maps in this lesson | môn địa lý
project | you work on this at school for many days | dự án học tập
screen | you look at this part of a computer | màn hình
holiday | you don’t go to school on these days | kỳ nghỉ
camp | children sleep in tents here in the summer | trại hè
summer | the hot part of the year | mùa hè
start | begin | bắt đầu
meet | see a person and say hello for the first time | gặp
hear | you do this with your ears | nghe thấy
online | on the internet | trên mạng, trực tuyến
lesson | a teacher teaches you in this | tiết học""")
d, a = dictation("""
What’s your favourite [lesson]?
Do you like [history]? Yes, I do.
Our [music] lesson starts at ten o’clock.
We’ve got a new [project] about animals.
Do you [study] online in the [summer]?
I don’t have any [maths] homework in the [holidays].""", 'B')
DAYS['27'] = (8, 'Homework check + Movers practice: Reading Part 5, Listening Part 2', W, [
    part('Matching – School subjects', MATCH, defs(W)),
    part('Word order – Present simple questions', ('Word order', 'gram', 'Xếp câu', 'Bấm các từ theo đúng thứ tự để thành câu hỏi hoặc câu trả lời.'), [{'t': 'order', 'items': [{'s': s} for s in (
        'Do you like history?', 'Does your school start at eight?', 'What do you study online?', 'Where does your teacher live?', 'When does the music lesson start?', 'He doesn’t have maths on Mondays.', 'Do they go to a summer camp?', 'What time do you get up?')]}]),
    part('The online school', ('R', 5, 'Movers'), finish('A school a long way from town', [
        'Lily is nine and she lives on a big farm in Australia. There aren’t any schools near her house. The nearest town is 300 kilometres away! So Lily doesn’t go to school by bus. She has all her lessons at home, on her computer.',
        'Lily’s school day starts at nine o’clock. She sits in the living room and looks at the computer screen. Her teacher, Mr Black, says, ‘Good morning, everyone!’ There are twelve children in Lily’s class. They all live on farms.',
        'On Mondays, Lily has maths and history. On Tuesdays, she has music. That’s her favourite lesson because she plays the guitar. Her dog, Rocket, loves music too. He sits next to Lily and sings!',
        'In the summer, the children go to a camp for one week. They sleep in tents, they swim in a lake and they meet Mr Black. ‘It’s funny,’ says Lily. ‘On the screen Mr Black looks small, but he’s very tall!’'],
        'Lily lives on a <b>farm</b> in Australia.', [
        ('Lily doesn’t go to school by _ .', 'bus'), ('Lily’s lessons start at _ .', 'nine o’clock|9 o’clock|nine|nine o\'clock|9 o\'clock'), ('The name of Lily’s teacher is _ .', 'Mr Black'), ('There are _ children in the class.', 'twelve|12'),
        ('Lily’s favourite lesson is _ .', 'music'), ('Rocket is Lily’s _ .', 'dog'), ('In summer, the children sleep in _ at the camp.', 'tents')])),
    part('Dictation – My lessons', DICT, d, a),
    part('The summer camp', ('L', 2, 'Movers'), [{'t': 'note', 'html': '<b>Summer camp</b><br><br><b>Example:</b> Camp is in: <b>July</b>'},
        {'t': 'cloze', 'au': 'cmp', 'text': ['Name of camp: [Lake] Camp', 'Number of days: [10|ten]', 'Morning lessons: science and [music]', 'Lessons start at: [9.30|9:30|half past nine|nine thirty]', 'Teacher’s name: Mrs [Bell]']}],
        {'cmp': exam('Two', 'Listen and look. There is one example.', """
            W: Hello, Peter! Do you go to a summer camp in the holidays?
            B: Yes, I do, Miss Hall. I go every year.
            W: When is it? In June?
            B: No, it’s in July.""", 'Now you listen and write.', ["""
            W: What’s the name of the camp?
            B: It’s called Lake Camp.
            W: How do you spell that?
            B: L, A, K, E. We swim in the lake every day!""", """
            W: Do you stay there for a week?
            B: No, for ten days.
            W: Ten days! That’s a long time.""", """
            W: Do you have any lessons at the camp?
            B: Yes, in the morning. We have science and music.
            W: Not maths?
            B: No, we don’t have maths. It’s a holiday!""", """
            W: What time do the lessons start?
            B: We have breakfast at half past eight. Then the lessons start at half past nine.
            W: Half past nine. That’s a good time.""", """
            W: And who’s your teacher there?
            B: Her name’s Mrs Bell.
            W: Is that B, A, L, L?
            B: No, it’s B, E, L, L. She’s very funny!"""])}),
])
