"""Day 20 · Listening · Practice Tests Plus Starters Test 3 (post-listening)."""
import os
SB = os.environ.get('PLUS_SB', '/tmp/plus/sb.pdf')
AUD = os.environ.get('PLUS_AUDIO', '/tmp/plus/audio')
T = 't3'

DAY = 20
SKILL = 'Listening'
SHORT = 'Listening Plus Test 3'
SOURCE = 'Practice Tests Plus · Test 3 Listening'
TESTNAME = 'Plus Test 3'
CREDIT = 'Practice Tests Plus Starters (2nd ed) · Test 3 Listening'

V, P = 'vocab', 'pic'
C38 = [(67, 297), (333, 563), (599, 831)]
R38 = {'ex': (340, 530), 'q1': (622, 810), 'q2': (902, 1090)}
C39 = [(70, 302), (340, 570), (606, 840)]
R39 = {'q3': (196, 386), 'q4': (480, 668), 'q5': (762, 950)}


def cell(page, row, col):
    cs, rs = (C38, R38) if page == 38 else (C39, R39)
    return (SB, page, (cs[col][0], rs[row][0], cs[col][1], rs[row][1]), V)


CROPS = {
    'l1-picture': (SB, 35, (60, 300, 848, 1085), P),
    'l2-picture': (SB, 36, (64, 328, 846, 790), P),
    'l3-ex': (SB, 38, (64, 336, 834, 566), P),
    'l3-q1': (SB, 38, (64, 618, 834, 846), P),
    'l3-q2': (SB, 38, (64, 898, 834, 1126), P),
    'l3-q3': (SB, 39, (66, 192, 844, 432), P),
    'l3-q4': (SB, 39, (66, 476, 844, 714), P),
    'l3-q5': (SB, 39, (66, 758, 844, 998), P),
    'l4-picture': (SB, 40, (66, 300, 844, 1114), P),
    'book': cell(38, 'ex', 0), 'television': cell(38, 'ex', 1), 'cake': cell(38, 'ex', 2),
    'orange-juice': cell(38, 'q1', 0), 'milk': cell(38, 'q1', 1), 'lemonade': cell(38, 'q1', 2),
    'bike': cell(38, 'q2', 0), 'cat': cell(38, 'q2', 1), 'dog': cell(38, 'q2', 2),
    'grapes': cell(39, 'q3', 0), 'oranges': cell(39, 'q3', 1), 'bananas': cell(39, 'q3', 2),
    'desk': cell(39, 'q4', 0), 'school-bag': cell(39, 'q4', 1), 'radio': cell(39, 'q4', 2),
    'snakes': cell(39, 'q5', 0), 'lizards': cell(39, 'q5', 1), 'monkeys': cell(39, 'q5', 2),
    'wardrobe': (SB, 35, (600, 450, 830, 720), V),
    'bed': (SB, 35, (425, 600, 635, 725), V),
}

VOCAB = {
    'book': {'img': 'book', 'vi': 'quyển sách', 's': 'Is Lucy reading a book in the bedroom?'},
    'television': {'img': 'television', 'vi': 'ti vi', 's': 'Is she watching TV in the living room?'},
    'cake': {'img': 'cake', 'vi': 'bánh ngọt', 's': "She's making a cake in the kitchen."},
    'orange juice': {'img': 'orange-juice', 'vi': 'nước cam', 's': 'Do you want some orange juice, Ben?'},
    'milk': {'img': 'milk', 'vi': 'sữa', 's': 'Can I have some milk, please?'},
    'lemonade': {'img': 'lemonade', 'vi': 'nước chanh', 's': 'Some lemonade, then?'},
    'bike': {'img': 'bike', 'vi': 'xe đạp', 's': 'The boy is riding a bike.'},
    'cat': {'img': 'cat', 'vi': 'con mèo', 's': "It's a beautiful cat."},
    'dog': {'img': 'dog', 'vi': 'con chó', 's': 'Is Nick the boy with the dog?'},
    'grapes': {'img': 'grapes', 'vi': 'quả nho', 's': 'Can I have grapes and watermelon, please?'},
    'oranges': {'img': 'oranges', 'vi': 'quả cam', 's': "We've got oranges."},
    'bananas': {'img': 'bananas', 'vi': 'quả chuối', 's': "We've got bananas and watermelon."},
    'desk': {'img': 'desk', 'vi': 'bàn học', 's': 'Look on your desk, Anna!'},
    'school bag': {'img': 'school-bag', 'vi': 'cặp sách', 's': "It isn't in my school bag."},
    'radio': {'img': 'radio', 'vi': 'cái radio', 's': "There it is. Next to the radio!"},
    'snakes': {'img': 'snakes', 'vi': 'những con rắn', 's': 'Would you like this book with snakes?'},
    'lizards': {'img': 'lizards', 'vi': 'những con thằn lằn', 's': "I don't like lizards."},
    'monkeys': {'img': 'monkeys', 'vi': 'những con khỉ', 's': 'What about this one with monkeys?'},
    'wardrobe': {'img': 'wardrobe', 'vi': 'tủ quần áo', 's': 'May is looking in my wardrobe.'},
    'bed': {'img': 'bed', 'vi': 'cái giường', 's': "Pat is on the bed. She's playing on the tablet."},
}
WORDS = list(VOCAB)

CLIPS = {
    1: [(15.6, 36.4), (48.3, 60.9), (66.0, 79.2), (84.4, 99.4), (99.4, 122.7), (123.0, 142.3)],
    2: [(17.5, 41.5), (53.5, 72.3), (80.0, 95.5), (105.5, 119.0), (129.5, 150.0), (152.5, 177.0)],
    3: [(16.9, 39.4), (50.8, 68.1), (71.5, 91.9), (93.7, 115.8), (119.1, 143.3), (145.3, 173.5)],
    4: [(15.4, 30.4), (45.4, 60.6), (76.3, 91.0), (106.9, 128.4), (142.4, 160.4), (172.4, 200.7)],
}


def dct(part, title, tq, form, segs, img=None):
    return {'clips': CLIPS[part], 'kind': 'dict', 'part': part, 'title': title, 'tq': tq, 'form': form, 'img': img,
            'segs': segs, 'audio': f'{AUD}/{T}p{part}.mp3'}


def q(text, opts, a):
    return {'q': text, 'o': opts, 'a': a}


PAGES = [
    {'kind': 'flash', 'words': WORDS},
    {'kind': 'match', 'words': WORDS},
    {'kind': 'anagram', 'words': ['cake', 'milk', 'grapes', 'desk', 'radio', 'snakes', 'monkeys', 'wardrobe', 'lemonade', 'cat']},
    dct(1, 'Listening Dictation · Part 1', 'Listen and draw lines. There is one example.',
        'Nghe và nối tên với người trong tranh (5 câu).', img='l1-picture', segs=[
            {'lines': [('G', "Dad, look at this. It's a [drawing*|photo|book] of my bedroom with my friends. Do you like it?"),
                       ('M', "Oh that's good. Is Bill sitting in the [chair*|bed|car]?"),
                       ('G', 'Yes, Bill sits in that chair a [lot*|little|day]!')],
             'key': 'Bill → cậu bé ngồi trên ghế (ví dụ).'},
            {'lines': [('M', 'And who is that on the [bed*|rug|chair]?'),
                       ('G', "That's Pat. She's playing on the [tablet*|computer|guitar]."),
                       ('M', "Is it Pat's tablet?"), ('G', "Yes, it's [new*|old|big].")],
             'key': 'Pat → bạn gái ngồi trên giường, chơi máy tính bảng.'},
            {'lines': [('M', 'And you see the boy next to the [bed*|door|window]?'),
                       ('G', 'The boy looking for the [robot*|ball|book]?'),
                       ('M', "Yes. That's Tom. Tom likes [maths*|music|art] a lot and robots!")],
             'key': 'Tom → cậu bé đứng cạnh giường, đang với lấy con robot.'},
            {'lines': [('M', "And the girl standing by the [wardrobe*|window|table]. What's her name?"),
                       ('G', "That's May. She is looking in my wardrobe. May likes wearing my [clothes*|shoes|hats]!"),
                       ('M', 'Oh [OK*|no|yes]!')],
             'key': 'May → bạn gái đứng cạnh tủ quần áo.'},
            {'lines': [('G', "I'm in the picture. The boy on the [rug*|bed|chair] is Matt. He's playing a [board*|computer|ball] game with me."),
                       ('M', 'Yes – I see. Cool! Does he play a lot of board games?'),
                       ('G', 'Yes, Matt plays with students at [school*|home|the park].')],
             'key': 'Matt → cậu bé nằm trên thảm, chơi cờ.'},
            {'lines': [('M', 'Oh and the girl with the [dog*|cat|robot]. Is that Jill from your [class*|house|family]?'),
                       ('G', "Yes! Jill's sitting with the dog."),
                       ('M', "That's a very [good*|bad|funny] drawing!"), ('G', 'Thanks Dad!')],
             'key': 'Jill → bạn gái ngồi xe lăn, ôm con chó.'},
        ]),
    dct(2, 'Listening Dictation · Part 2', 'Read the question. Listen and write a name or a number. There are two examples.',
        'Nghe và viết tên hoặc số (5 câu).', img='l2-picture', segs=[
            {'lines': [('F', 'Hello. Are you the boy in the [picture*|house|car]?'), ('B', "Yes. My name's Bill."),
                       ('F', 'How do you [spell*|say|write] it?'), ('B', 'B-I-L-L.'),
                       ('F', 'And how old are you?'), ('B', "I'm [seven*|six|eight]."), ('F', 'Seven?'), ('B', 'Yes.')],
             'key': 'Tên: Bill · Tuổi: 7 (ví dụ).'},
            {'sq': "What is Bill's friend's name?",
             'lines': [('F', 'Is this your [friend*|sister|brother] with you?'), ('B', 'Yes it is.'),
                       ('F', "What's her [name*|age|class]?"), ('B', "Her name's Kim."),
                       ('F', 'How do you spell that?'), ('B', '[K-I-M*|K-Y-M|C-I-M].')],
             'key': 'Kim'},
            {'sq': 'Which class are the children in at school?',
             'lines': [('F', 'Are you in her [class*|house|team] at school?'), ('B', "Yes. We're in class [nine*|five|nineteen]."),
                       ('F', 'Pardon?'), ('B', 'Class nine, and the [teacher*|school|class] is very nice!')],
             'key': '9 / nine'},
            {'sq': "How many cats are in Bill's house?",
             'lines': [('F', 'Have you got a [dog*|cat|bird] in your house, Bill?'), ('B', "No but I've got [five*|four|nine] cats."),
                       ('F', 'How [many*|old|much]?'), ('B', 'Five cats.')],
             'key': '5 / five'},
            {'sq': "What's the name of Bill's favourite cat?",
             'lines': [('F', 'Which is your [favourite*|best|big] cat, Bill?'),
                       ('B', "Oh, Sam is my favourite. He's [sleeping*|eating|running] now."),
                       ('F', "How do you spell the cat's name?"), ('B', 'S-A-M.'),
                       ('F', "That's a [good*|funny|long] name for a cat!")],
             'key': 'Sam'},
            {'sq': "How many chickens has Bill's friend got?",
             'lines': [('F', 'Has Kim got a cat?'), ('B', "No. She's got [chickens*|ducks|dogs]."),
                       ('F', 'Chickens? How many?'), ('B', "She's got [fifteen*|fifty|five]."),
                       ('F', 'Fifteen!'), ('B', "Yes. They're in the [garden*|kitchen|house].")],
             'key': '15 / fifteen'},
        ]),
    dct(3, 'Listening Dictation · Part 3', 'Listen and tick (✓) the box. There is one example.',
        'Nghe và chọn tranh đúng A, B hoặc C (5 câu).', segs=[
            {'sq': "What's Lucy doing?", 'abc': 'l3-ex',
             'lines': [('M', 'Hello. Is Lucy [reading*|sleeping|eating] in the bedroom?'), ('G', "No, she isn't."),
                       ('M', 'Is she watching [TV*|a film|the birds] in the living room?'),
                       ('G', "No, she's making a [cake*|kite|robot] in the kitchen.")],
             'key': 'C – Lucy đang làm bánh trong bếp (ví dụ).'},
            {'sq': 'What does Ben want?', 'abc': 'l3-q1',
             'lines': [('F', 'Do you want some [orange*|apple|lemon] juice, Ben?'), ('B', 'No thanks.'),
                       ('F', 'Some [lemonade*|water|milk], then?'), ('B', 'No. Can I have some [milk*|bread|cake] please?')],
             'key': 'B – sữa.'},
            {'sq': 'Which is Nick?', 'abc': 'l3-q2',
             'lines': [('M', 'Is Nick the boy with the [dog*|cat|bike]?'), ('B', "No. That's Nick [there*|here|now]."),
                       ('M', 'Oh yes. The boy with the cat.'), ('B', "Yes, it's a [beautiful*|small|funny] cat.")],
             'key': 'B – cậu bé chơi với con mèo.'},
            {'sq': "What's for breakfast?", 'abc': 'l3-q3',
             'lines': [('B', 'Can I have [fruit*|bread|eggs] for breakfast, please?'),
                       ('F', "Yes, we've got grapes, [oranges*|apples|pears], bananas and watermelon."),
                       ('B', 'Can I have [grapes*|bananas|oranges] and watermelon, please?'), ('F', 'Yes, here you are.')],
             'key': 'A – nho và dưa hấu.'},
            {'sq': "Where is Anna's pen?", 'abc': 'l3-q4',
             'lines': [('G', "Mum, where's my [new*|old|blue] pen? Have you got it?"), ('F', 'No. Look on your [desk*|bed|chair], Anna!'),
                       ('G', "It isn't there and it isn't in my school [bag*|desk|box]."),
                       ('F', 'Oh, look. There it is. Next to the radio!')],
             'key': 'C – bên cạnh cái radio.'},
            {'sq': 'Which book would Sam like?', 'abc': 'l3-q5',
             'lines': [('B', 'Mum, can I have a book about [animals*|food|toys]?'),
                       ('F', 'Yes, would you like this one with [snakes*|cats|birds]? Or one with lizards?'),
                       ('B', "No, I don't like them."),
                       ('F', 'What about this one with [monkeys*|horses|fish]? Would you like it?'), ('B', "Yes. It's great!")],
             'key': 'C – sách có hình những con khỉ.'},
        ]),
    dct(4, 'Listening Dictation · Part 4', 'Listen and colour. There is one example.',
        'Nghe và tô màu (5 câu).', img='l4-picture', segs=[
            {'lines': [('M', 'Can you see the fish in the [water*|boat|bag]?'), ('G', 'Yes, I can.'),
                       ('M', 'Well, colour that fish [red*|green|blue].'), ('G', 'Pardon?'),
                       ('M', 'Colour the fish in the water. Colour it red.')],
             'key': 'Con cá dưới nước → đỏ (ví dụ).'},
            {'lines': [('M', 'Look at the fish on the [boat*|bag|ball].'), ('G', 'Can I colour it?'),
                       ('M', 'Yes. Colour it [green*|grey|yellow].'), ('G', 'OK. A green fish on the [boat*|hat|bag].')],
             'key': 'Con cá trên thuyền → xanh lá.'},
            {'lines': [('M', "Now find the fish on the woman's [hat*|bag|dress]."), ('G', 'Where?'),
                       ('M', 'The fish on the hat. Colour it [yellow*|pink|orange].'), ('G', 'Yellow?'), ('M', 'Yes.')],
             'key': 'Con cá trên mũ của người phụ nữ → vàng.'},
            {'lines': [('M', "Can you see the boy under the [umbrella*|tree|table]? He's wearing a [T-shirt*|hat|jacket] with a fish on it."),
                       ('G', 'Oh. Yes!'), ('M', 'Good. Colour the fish on his T-shirt [blue*|black|brown].'),
                       ('G', "OK, a blue fish. That's funny!")],
             'key': 'Con cá trên áo phông của cậu bé dưới ô → xanh dương.'},
            {'lines': [('M', "Now find the girl's [bag*|hat|ball]."), ('G', "The girl's bag? OK. I can see it."),
                       ('M', "There's a fish on it. Colour that fish [brown*|purple|grey]."), ('G', 'Brown?'), ('M', 'Yes, please.')],
             'key': 'Con cá trên túi của bạn gái → nâu.'},
            {'lines': [('M', "Look at the boys. They're playing with a [ball*|kite|robot]."),
                       ('G', "There's a fish on it. Can I colour it?"), ('M', 'Yes. Colour it [orange*|red|pink].'),
                       ('G', 'OK. The fish on the ball is orange. I [like*|have|see] this picture now.')],
             'key': 'Con cá trên quả bóng → cam.'},
        ]),
    {'kind': 'mcq', 'id': 'pl', 'title': 'Post-listening Quiz', 'sub': 'Ôn lại 4 Part nghe · 12 câu trắc nghiệm · có audio',
     'card': 'Ôn lại nội dung 4 Part nghe · 12 câu trắc nghiệm · có audio',
     'rub': '<p>🎧 Ôn lại nội dung bài nghe <b>Plus Test 3</b>. Nhìn tranh, đọc câu hỏi và chọn <b>A, B hoặc C</b>. Chạm vào tranh để <b>phóng to</b>. 🔊 nghe câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>',
     'secs': [
         {'title': '🖼️ Part 1', 'img': 'l1-picture', 'qs': [
             q('What is Pat playing on?', ['a tablet', 'a guitar', 'a computer'], 0),
             q('What is Tom looking for?', ['a ball', 'a robot', 'a book'], 1),
             q('Who is sitting with the dog?', ['May', 'Matt', 'Jill'], 2)]},
         {'title': '🖼️ Part 2', 'img': 'l2-picture', 'qs': [
             q('How many cats has Bill got?', ['five', 'nine', 'fifteen'], 0),
             q("What's the name of Bill's favourite cat?", ['Kim', 'Sam', 'Bill'], 1),
             q('What has Kim got?', ['cats', 'dogs', 'chickens'], 2)]},
         {'title': '🖼️ Part 3', 'img': 'l3-q1', 'qs': [
             q('What does Ben want?', ['milk', 'orange juice', 'lemonade'], 0),
             q("Where is Anna's pen?", ['on the desk', 'next to the radio', 'in the school bag'], 1),
             q('Which book would Sam like?', ['the book with snakes', 'the book with lizards', 'the book with monkeys'], 2)]},
         {'title': '🖼️ Part 4', 'img': 'l4-picture', 'qs': [
             q('What colour is the fish on the boat?', ['green', 'yellow', 'red'], 0),
             q("Where is the yellow fish?", ['on the ball', "on the woman's hat", "on the girl's bag"], 1),
             q('What colour is the fish on the ball?', ['brown', 'blue', 'orange'], 2)]},
     ]},
]
