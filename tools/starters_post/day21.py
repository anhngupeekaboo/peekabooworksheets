"""Day 21 · Full test · Practice Tests Plus Starters Test 4 (post-listening + post-reading)."""
import os
SB = os.environ.get('PLUS_SB', '/tmp/plus/sb.pdf')
AUD = os.environ.get('PLUS_AUDIO', '/tmp/plus/audio')
T = 't4'

DAY = 21
SKILL = 'Full Test'
SHORT = 'Plus Test 4'
SOURCE = 'Practice Tests Plus · Test 4 (Listening + Reading & Writing)'
TESTNAME = 'Plus Test 4'
CREDIT = 'Practice Tests Plus Starters (2nd ed) · Test 4'

V, P = 'vocab', 'pic'
COLS = {53: [(66, 297), (333, 564), (602, 834)], 54: [(69, 300), (339, 570), (610, 841)]}
ROWS = {'ex': (342, 531), 'q1': (624, 813), 'q2': (906, 1097), 'q3': (197, 386), 'q4': (480, 670), 'q5': (763, 952)}


def cell(page, row, col):
    c, r = COLS[page][col], ROWS[row]
    return (SB, page, (c[0], r[0], c[1], r[1]), V)


def row(page, r):
    y = ROWS[r]
    return (SB, page, (60, y[0] - 6, 846, y[1] + 34), P)


CROPS = {
    'l1-picture': (SB, 50, (55, 300, 850, 1085), P),
    'l2-picture': (SB, 51, (66, 339, 834, 788), P),
    'l3-ex': row(53, 'ex'), 'l3-q1': row(53, 'q1'), 'l3-q2': row(53, 'q2'),
    'l3-q3': row(54, 'q3'), 'l3-q4': row(54, 'q4'), 'l3-q5': row(54, 'q5'),
    'l4-picture': (SB, 55, (64, 304, 837, 1138), P),
    'dancing': cell(53, 'q1', 0), 'swimming': cell(53, 'q1', 1), 'computer': cell(53, 'q1', 2),
    'reading': cell(54, 'q3', 0), 'painting': cell(54, 'q3', 1), 'cooking': cell(54, 'q3', 2),
    'chickens': cell(54, 'q4', 0), 'sheep': cell(54, 'q4', 1), 'cows': cell(54, 'q4', 2),
    'lorry': cell(54, 'q5', 0), 'motorbike': cell(54, 'q5', 1), 'car': cell(54, 'q5', 2),
    'r1-ball': (SB, 56, (130, 375, 335, 560), V),
    'r1-cow': (SB, 56, (120, 612, 338, 752), V),
    'r1-car': (SB, 56, (100, 895, 352, 1025), V),
    'r1-dogs': (SB, 57, (100, 160, 372, 370), V),
    'frogs': (SB, 57, (100, 402, 408, 562), V),
    'table': (SB, 57, (110, 608, 318, 790), V),
    'r1-pianos': (SB, 57, (92, 812, 418, 1035), V),
    'r2-bathroom': (SB, 58, (66, 313, 837, 641), P),
    'tennis': (SB, 59, (96, 332, 242, 442), V),
    'fishing': (SB, 59, (104, 482, 224, 600), V),
    'football': (SB, 59, (96, 614, 242, 737), V),
    'swimming2': (SB, 59, (100, 756, 242, 868), V),
    'baseball': (SB, 59, (112, 878, 224, 1002), V),
    'badminton': (SB, 59, (112, 1004, 224, 1138), V),
    'r4-tv': (SB, 60, (336, 360, 575, 536), V),
    'sofa': (SB, 60, (283, 986, 452, 1096), V),
    'living-room': (SB, 60, (479, 986, 605, 1096), V),
    'evening': (SB, 60, (657, 842, 768, 960), V),
    'r5-pic1': (SB, 61, (68, 306, 837, 640), P),
    'r5-pic2': (SB, 62, (71, 166, 842, 502), P),
    'r5-pic3': (SB, 62, (71, 674, 842, 1011), P),
}

VOCAB = {
    'dancing': {'img': 'dancing', 'vi': 'nhảy múa', 's': 'Do you like dancing, Pat?'},
    'swimming': {'img': 'swimming', 'vi': 'bơi lội', 's': 'I love swimming.'},
    'computer': {'img': 'computer', 'vi': 'máy tính', 's': 'I like playing with the computer.'},
    'reading': {'img': 'reading', 'vi': 'đọc sách', 's': "He's reading a book."},
    'painting': {'img': 'painting', 'vi': 'sơn, vẽ', 's': 'Is he painting the room?'},
    'cooking': {'img': 'cooking', 'vi': 'nấu ăn', 's': 'Is your dad making lunch now?'},
    'chickens': {'img': 'chickens', 'vi': 'những con gà', 's': 'Has your grandmother got chickens, Sue?'},
    'sheep': {'img': 'sheep', 'vi': 'con cừu', 's': 'Has she got sheep then?'},
    'cows': {'img': 'cows', 'vi': 'những con bò', 's': 'She has got some cows.'},
    'lorry': {'img': 'lorry', 'vi': 'xe tải', 's': 'There he is, next to his lorry.'},
    'motorbike': {'img': 'motorbike', 'vi': 'xe máy', 's': 'My mum is on the big motorbike!'},
    'car': {'img': 'car', 'vi': 'xe ô tô', 's': 'Is that your dad, Kim? The man in the car?'},
    'frogs': {'img': 'frogs', 'vi': 'những con ếch', 's': 'These are frogs.'},
    'table': {'img': 'table', 'vi': 'cái bàn', 's': 'A television can be on a table.'},
    'sofa': {'img': 'sofa', 'vi': 'ghế sofa', 's': 'People sit on a sofa in front of the television.'},
    'living room': {'img': 'living-room', 'vi': 'phòng khách', 's': 'A television can be in the living room.'},
    'evening': {'img': 'evening', 'vi': 'buổi tối', 's': 'A lot of people watch television in the evening.'},
    'fishing': {'img': 'fishing', 'vi': 'câu cá', 's': 'The boy likes fishing.'},
    'football': {'img': 'football', 'vi': 'bóng đá', 's': 'The girl is playing football.'},
    'badminton': {'img': 'badminton', 'vi': 'cầu lông', 's': 'Let’s play badminton.'},
}
WORDS = list(VOCAB)

CLIPS = {
    1: [(18.3, 34.5), (53.0, 67.3), (71.5, 85.1), (89.8, 108.8), (113.1, 127.7), (132.0, 146.7)],
    2: [(17.9, 45.6), (57.5, 78.8), (87.5, 106.5), (117.5, 136.5), (136.5, 159.5), (167.5, 193.5)],
    3: [(17.0, 41.7), (51.1, 72.5), (75.5, 97.0), (100.9, 121.7), (125.1, 142.1), (147.0, 167.2)],
    4: [(13.9, 32.7), (48.5, 69.0), (83.4, 98.1), (112.7, 131.6), (145.9, 160.9), (175.9, 198.9)],
}


def dct(part, title, tq, form, segs, img=None):
    return {'clips': CLIPS[part], 'kind': 'dict', 'part': part, 'title': title, 'tq': tq, 'form': form, 'img': img,
            'segs': segs, 'audio': f'{AUD}/{T}p{part}.mp3'}


def q(text, opts, a):
    return {'q': text, 'o': opts, 'a': a}


def tick(n):
    return (f'<p>🖼️ Nhìn <b>hình</b> của Reading Part 1 ({TESTNAME}). Câu 1: chọn tên đúng của hình. Câu 2: câu trong đề '
            '<b>đúng ✓ hay sai ✗</b>? Nếu sai, chọn câu sửa đúng. 🔊 nghe câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>')


def rub(emoji, what, part):
    return (f'<p>{emoji} Nhìn <b>{what}</b> của Reading Part {part} ({TESTNAME}) và chọn <b>A, B hoặc C</b>. '
            'Chạm vào tranh để <b>phóng to</b>. 🔊 nghe câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>')


GREEN = '<b style="background:#d4f5e6;color:#136b48;border-radius:6px;padding:0 4px">tô xanh</b>'

PAGES = [
    {'kind': 'flash', 'words': WORDS},
    dct(1, 'Listening Dictation · Part 1', 'Listen and draw lines. There is one example.',
        'Nghe và nối tên với người trong tranh (5 câu).', img='l1-picture', segs=[
            {'lines': [('G', "Miss Raimes, look at my [photo*|picture|book]. It's my family and friends on [Saturday*|Sunday|Monday]."),
                       ('F', 'Oh yes. Is that your mum? In the [pink*|purple|red] dress?'),
                       ('G', "Yes, her name's Anna. She's holding a small [cat*|dog|duck]. Can you see?"),
                       ('F', "Yes, I like Anna's pink dress.")],
             'key': 'Anna → người phụ nữ mặc váy hồng, ôm con mèo (ví dụ).'},
            {'lines': [('F', 'And who is that next to the [water*|tree|house]?'), ('G', "That's my [sister*|mum|friend], Kim."),
                       ('F', 'Can Kim [swim*|run|sing]?'), ('G', "No, she's [playing*|swimming|drinking] with the water.")],
             'key': 'Kim → bạn gái ngồi cạnh nước, nghịch nước.'},
            {'lines': [('G', 'You see the boy playing with the [dog*|cat|cow]?'),
                       ('F', "Yes. He's got a [ball*|kite|book] for the dog."),
                       ('G', "That's my [friend*|brother|cousin] Tom. Tom likes playing with dogs.")],
             'key': 'Tom → cậu bé cầm bóng chơi với con chó.'},
            {'lines': [('F', "And the girl standing by the [donkey*|horse|cow]. What's her name?"),
                       ('G', "That's Eva. She's my friend too."), ('F', 'She likes the donkey!'),
                       ('G', 'Yes, Eva [loves*|likes|has] donkeys. They are her [favourite*|best|funny] animal.')],
             'key': 'Eva → bạn gái đứng cạnh con lừa.'},
            {'lines': [('G', 'And the boy in [front*|back|next] of the cow is Sam.'),
                       ('F', "Oh, who is Sam? He's giving some [food*|water|milk] to the cow."),
                       ('G', "He's my [cousin*|brother|friend]. He's very [happy*|sad|big].")],
             'key': 'Sam → cậu bé đứng trước con bò, cho bò ăn.'},
            {'lines': [('F', 'What about the boy with the [chicken*|duck|dog]?'),
                       ('G', "Ha ha! The boy in the [blue*|red|green] shorts? That's Dan."),
                       ('F', "Dan's [catching*|eating|holding] the chicken! Poor chicken!")],
             'key': 'Dan → cậu bé quần short xanh đang bắt con gà.'},
        ]),
    dct(2, 'Listening Dictation · Part 2', 'Read the question. Listen and write a name or a number. There are two examples.',
        'Nghe và viết tên hoặc số (5 câu).', img='l2-picture', segs=[
            {'lines': [('F', "Hello. What's your [name*|age|school]?"), ('B', "My name's Sam."),
                       ('F', 'Can you [spell*|say|write] Sam, please?'), ('B', "Yes. It's S-A-M."),
                       ('F', 'And how old are you?'), ('B', "I'm [ten*|two|twelve]!"), ('F', 'Wow! Ten.'),
                       ('B', "Yes, I'm very [big*|small|happy] now.")],
             'key': 'Tên: Sam · Tuổi: 10 (ví dụ).'},
            {'sq': "What is Sam's mum's name?",
             'lines': [('B', 'Look, this is my [mum*|sister|dad] in the photo.'), ('F', "Oh. What's her name?"),
                       ('B', "Her name's Jill."), ('F', 'Can you spell that, please?'), ('B', '[J-I-L-L*|G-I-L-L|J-I-L].')],
             'key': 'Jill'},
            {'sq': "What's the name of Sam's grandfather?",
             'lines': [('F', 'And is this a photo of your [grandfather*|father|brother]?'),
                       ('B', "Yes. His name's [Ben*|Bill|Sam]."), ('F', 'Can you spell it?'),
                       ('B', "Yes, I can. It's [B-E-N*|B-I-N|B-E-L].")],
             'key': 'Ben'},
            {'sq': "How old is Sam's sister?",
             'lines': [('B', 'My [sister*|brother|cousin] is in this photo.'), ('F', "She's [small*|big|happy]. How old is she?"),
                       ('B', "She's [one*|two|nine] now."), ('F', 'One! Can she [walk*|swim|talk]?'), ('B', 'Yes, she can.')],
             'key': '1 / one'},
            {'sq': 'How many brothers has Sam got?',
             'lines': [('F', 'Have you got a [brother*|sister|dog] too, Sam?'), ('B', "Yes, I've got [three*|two|thirteen]."),
                       ('F', 'Three?'), ('B', "Yes. We're a [big*|small|happy] family!")],
             'key': '3 / three'},
            {'sq': 'Where does Sam go to school?',
             'lines': [('B', "Look. Here's a [picture*|photo|book] of my school."), ('F', 'Oh! Where do you go to school?'),
                       ('B', 'I go to [Black*|Blue|Back] Wall School.'), ('F', 'Can you spell that?'),
                       ('B', "Yes I can. It's [B-L-A-C-K*|B-L-A-K|B-L-U-E]."), ('F', 'Right. Thanks.')],
             'key': 'Black (Wall School)'},
        ]),
    dct(3, 'Listening Dictation · Part 3', 'Listen and tick (✓) the box. There is one example.',
        'Nghe và chọn tranh đúng A, B hoặc C (5 câu).', segs=[
            {'sq': "Which is Tom's brother?", 'abc': 'l3-ex',
             'lines': [('G', 'Tom, is that boy with the [red*|blue|green] trousers your brother?'), ('B', "No, that's my [friend*|cousin|dad]."),
                       ('G', 'Is your brother the boy with the green [T-shirt*|jacket|shoes]?'),
                       ('B', "No. He's wearing a [yellow*|red|white] one today and a jacket.")],
             'key': 'A – áo phông vàng và áo khoác (ví dụ).'},
            {'sq': 'What does Pat like doing?', 'abc': 'l3-q1',
             'lines': [('M', 'Do you like [dancing*|singing|reading], Pat?'), ('G', 'No, but my [sister*|mum|friend] enjoys it.'),
                       ('M', 'I like playing with the [computer*|ball|robot].'), ('G', "I don't. I love [swimming*|running|painting].")],
             'key': 'B – bơi lội.'},
            {'sq': "Which is Matt's house?", 'abc': 'l3-q2',
             'lines': [('M', "Is that Matt's house with the [trees*|flowers|cars]?"), ('B', "No, that's [Ben's*|Tom's|Sam's] house."),
                       ('M', "Is Matt's the one with the [car*|bike|lorry] in front of it?"),
                       ('B', 'No, look! His house has got a [garden*|door|window] with [flowers*|trees|cars] in it.')],
             'key': 'C – nhà có vườn hoa.'},
            {'sq': "What's Lucy's dad doing?", 'abc': 'l3-q3',
             'lines': [('M', 'Hello, Lucy. Is your dad making [lunch*|breakfast|a cake] now?'),
                       ('G', "No, he's in the [living*|dining|bed] room."), ('M', 'Is he [painting*|cleaning|sleeping in] the room?'),
                       ('G', "No, he's [reading*|writing|drawing] a book.")],
             'key': 'A – bố đang đọc sách.'},
            {'sq': "What animals has Sue's grandmother got?", 'abc': 'l3-q4',
             'lines': [('F', 'Has your grandmother got [chickens*|ducks|goats], Sue?'), ('G', 'No, not now.'),
                       ('F', 'Has she got [sheep*|horses|dogs] then?'), ('G', 'No, but she has got some [cows*|cats|birds].')],
             'key': 'C – những con bò.'},
            {'sq': "Where is Kim's dad?", 'abc': 'l3-q5',
             'lines': [('B', 'Is that your dad, Kim? The man in the [car*|bus|boat]?'),
                       ('G', 'No. There he is, next to his [lorry*|bike|house].'), ('B', 'Yes, I see him.'),
                       ('G', 'And my [mum*|sister|grandma] is on the big [motorbike*|bike|horse]!')],
             'key': 'A – bên cạnh xe tải.'},
        ]),
    dct(4, 'Listening Dictation · Part 4', 'Listen and colour. There is one example.',
        'Nghe và tô màu (5 câu).', img='l4-picture', segs=[
            {'lines': [('F', 'Can you see the [robots*|rabbits|books]?'),
                       ('B', 'Mmm. Yes. One is on the [desk*|bed|mat] next to the [computer*|lamp|clock].'),
                       ('F', 'Yes, well. Colour that robot [brown*|black|blue].'), ('B', 'Pardon?'),
                       ('F', 'The robot on the desk. Colour it brown.')],
             'key': 'Robot trên bàn cạnh máy tính → nâu (ví dụ).'},
            {'lines': [('F', "Right. There's a robot [between*|under|next to] the flowers and the photo. Can you see it?"),
                       ('B', 'Yes, I can see it. Can I colour it [pink*|purple|red]?'), ('F', 'OK.'),
                       ('B', 'The robot between the [photo*|picture|window] and the flowers is pink now.')],
             'key': 'Robot giữa bình hoa và tấm ảnh → hồng.'},
            {'lines': [('B', 'Look at that robot on the [jeans*|bed|chair]!'), ('F', 'Oh, yes. Can you colour it [yellow*|orange|green]?'),
                       ('B', 'Colour the robot on the jeans yellow?'), ('F', 'Yes. [Thank*|Look at|Listen to] you.')],
             'key': 'Robot trên chiếc quần jeans → vàng.'},
            {'lines': [('B', 'What can I colour now?'), ('F', 'Well, can you see the [picture*|photo|clock] on the [wall*|desk|door]?'),
                       ('B', "Oh, yes. It's a picture of a robot!"), ('F', 'Colour that robot [red*|grey|blue].'),
                       ('B', 'The robot in the picture on the wall is red now.')],
             'key': 'Robot trong bức tranh trên tường → đỏ.'},
            {'lines': [('B', "There's a robot on the [mat*|bed|desk] too!"), ('F', 'Yes, there is.'),
                       ('B', 'Can I colour it [green*|grey|brown]?'), ('F', 'Yes, the robot on the mat. Colour it green.')],
             'key': 'Robot trên tấm thảm → xanh lá.'},
            {'lines': [('F', 'Look at the robot on the [bed*|table|chair].'), ('B', "Oh yes. It's [sleeping*|eating|reading]. Can I colour it?"),
                       ('F', "What's your [favourite*|best|new] colour?"), ('B', "It's [blue*|black|purple]. Can I do it that colour?"),
                       ('F', 'Yes, please. Colour the robot on the bed blue.'), ('B', "That's a [nice*|funny|big] picture now.")],
             'key': 'Robot trên giường → xanh dương.'},
        ]),
    {'kind': 'mcq', 'id': 'p1', 'title': 'Post-reading Part 1', 'sub': '6 hình Part 1 · 12 câu trắc nghiệm · có audio',
     'card': 'Look and read · 6 hình · 12 câu trắc nghiệm · có audio', 'rub': tick(1),
     'secs': [
         {'title': '🖼️ Hình 1', 'img': 'r1-car', 'qs': [
             q('What is this?', ['a bus', 'a car', 'a lorry'], 1),
             q('“This is a bus.” Tick or cross?', ['✓ Yes, this is a bus.', '✗ No, this is a car.', '✗ No, this is a bike.'], 1)]},
         {'title': '🖼️ Hình 2', 'img': 'r1-dogs', 'qs': [
             q('What are these?', ['cats', 'horses', 'dogs'], 2),
             q('“These are cats.” Tick or cross?', ['✓ Yes, these are cats.', '✗ No, these are goats.', '✗ No, these are dogs.'], 2)]},
         {'title': '🖼️ Hình 3', 'img': 'frogs', 'qs': [
             q('What are these?', ['frogs', 'lizards', 'fish'], 0),
             q('“These are frogs.” Tick or cross?', ['✓ Yes, these are frogs.', '✗ No, these are snakes.', '✗ No, these are ducks.'], 0)]},
         {'title': '🖼️ Hình 4', 'img': 'table', 'qs': [
             q('What is this?', ['a chair', 'a table', 'a bed'], 1),
             q('“This is a table.” Tick or cross?', ['✗ No, this is a desk.', '✗ No, this is a sofa.', '✓ Yes, this is a table.'], 2)]},
         {'title': '🖼️ Hình 5', 'img': 'r1-pianos', 'qs': [
             q('What are these?', ['guitars', 'pianos', 'computers'], 1),
             q('“These are guitars.” Tick or cross?', ['✓ Yes, these are guitars.', '✗ No, these are pianos.', '✗ No, these are radios.'], 1)]},
         {'title': '🖼️ Example', 'img': 'r1-cow', 'qs': [
             q('What is this?', ['a horse', 'a goat', 'a cow'], 2),
             q('“This is a horse.” Tick or cross?', ['✗ No, this is a cow.', '✓ Yes, this is a horse.', '✗ No, this is a sheep.'], 0)]},
     ]},
    {'kind': 'mcq', 'id': 'p2', 'title': 'Post-reading Part 2', 'sub': 'Tranh phòng tắm · 8 câu trắc nghiệm · có audio',
     'card': 'Tranh phòng tắm Part 2 · 8 câu trắc nghiệm · có audio', 'rub': rub('🛁', 'tranh phòng tắm', 2),
     'secs': [
         {'title': '🖼️ Tranh Part 2 · Phần 1', 'img': 'r2-bathroom', 'qs': [
             q('What is the girl playing with?', ['a boat', 'a ball', 'a doll'], 0),
             q('What colour is the bird?', ['blue', 'red', 'yellow'], 1),
             q('Is the bird flying?', ['Yes, it is.', "No, it's sitting.", "No, it's swimming."], 1),
             q('Is the door of the cupboard open or closed?', ['open', 'closed', 'There is no cupboard.'], 0)]},
         {'title': '🖼️ Tranh Part 2 · Phần 2', 'img': 'r2-bathroom', 'qs': [
             q('What colour is the mat?', ['green and yellow', 'red and blue', 'pink and white'], 1),
             q('What is the boy washing?', ['his hair', 'his hands', 'his face'], 2),
             q('Where is the mirror?', ['on the wall', 'on the floor', 'in the bath'], 0),
             q('Is the window open?', ['Yes, it is.', "No, it isn't.", "There isn't a window."], 1)]},
     ]},
    {'kind': 'mcq', 'id': 'p3', 'title': 'Post-reading Part 3', 'sub': '5 môn thể thao Part 3 · 10 câu trắc nghiệm · có audio',
     'card': 'Spelling 5 môn thể thao · 10 câu trắc nghiệm · có audio',
     'rub': f'<p>⚽ Nhìn <b>hình môn thể thao</b> của Reading Part 3 ({TESTNAME}). Câu 1: chọn từ <b>viết đúng chính tả</b>. Câu 2: trả lời câu hỏi về hình. 🔊 nghe câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>',
     'secs': [
         {'title': '🎣 Hình 1', 'img': 'fishing', 'qs': [
             q('Which word is correct?', ['fihsing', 'fishing', 'fisheng'], 1),
             q('Where do people go fishing?', ['at the river', 'in the kitchen', 'in the classroom'], 0)]},
         {'title': '⚽ Hình 2', 'img': 'football', 'qs': [
             q('Which word is correct?', ['footbal', 'fotball', 'football'], 2),
             q('What do you kick in football?', ['a ball', 'a kite', 'a book'], 0)]},
         {'title': '🏊 Hình 3', 'img': 'swimming2', 'qs': [
             q('Which word is correct?', ['swimming', 'swiming', 'swimmimg'], 0),
             q('Where is the girl swimming?', ['in the sky', 'in the water', 'on the bed'], 1)]},
         {'title': '⚾ Hình 4', 'img': 'baseball', 'qs': [
             q('Which word is correct?', ['basebal', 'baseball', 'beseball'], 1),
             q('Is the boy playing baseball or tennis?', ['tennis', 'football', 'baseball'], 2)]},
         {'title': '🏸 Hình 5', 'img': 'badminton', 'qs': [
             q('Which word is correct?', ['badmintan', 'badmiton', 'badminton'], 2),
             q('Is the girl playing badminton?', ['Yes, she is.', "No, she isn't.", "She's swimming."], 0)]},
     ]},
    {'kind': 'mcq', 'id': 'p4', 'title': 'Post-reading Part 4', 'sub': 'Bài đọc “Televisions” · 2 đoạn · 10 câu trắc nghiệm · có audio',
     'card': '“Televisions” · 2 đoạn · 10 câu trắc nghiệm · có audio',
     'rub': f'<p>📖 Bài đọc <b>“Televisions”</b> (Reading Part 4, {TESTNAME}) được chia thành <b>2 đoạn</b>. Từ {GREEN} là đáp án của đề. Đọc đoạn văn rồi chọn <b>A, B hoặc C</b>. 🔊 nghe đoạn văn, câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>',
     'secs': [
         {'title': '📖 Đoạn 1', 'img': 'r4-tv', 'alt': 'Televisions – tranh Part 4',
          'text': 'People have televisions in their <b>houses</b>. They can be in the bedroom, kitchen or the <b>living room</b>. A television can be on a <b>table</b> or a cupboard or on a wall.',
          'qs': [
              q('Where do people have televisions?', ['in their houses', 'in the park', 'at the zoo'], 0),
              q('Can a television be in the kitchen?', ["No, it can't.", 'Yes, it can.', 'Only in the garden.'], 1),
              q('Which room is in the text?', ['the bathroom', 'the classroom', 'the living room'], 2),
              q('Where can a television be?', ['on a table', 'on a bike', 'in a bag'], 0),
              q('Can a television be on a wall?', ['Yes, it can.', "No, it can't.", 'Only on a door.'], 0)]},
         {'title': '📖 Đoạn 2', 'img': 'r4-tv', 'alt': 'Televisions – tranh Part 4',
          'text': 'Televisions can be big or small. A lot of people watch television in the <b>evening</b>. People sit on a <b>sofa</b> or on the floor in front of the television. <b>Children</b> like watching television and can learn about the world.',
          'qs': [
              q('Are televisions always big?', ['Yes, they are.', 'No, they can be big or small.', 'No, they are always small.'], 1),
              q('When do a lot of people watch television?', ['in the morning', 'at lunchtime', 'in the evening'], 2),
              q('Where do people sit?', ['on a sofa or on the floor', 'on the table', 'in the bath'], 0),
              q('Who likes watching television?', ['cats', 'children', 'fish'], 1),
              q('What can children learn about?', ['the world', 'cooking', 'swimming'], 0)]},
     ]},
    {'kind': 'mcq', 'id': 'p5', 'title': 'Post-reading Part 5', 'sub': '3 tranh Part 5 · 12 câu trắc nghiệm · có audio',
     'card': '3 tranh Part 5 · 12 câu trắc nghiệm · có audio', 'rub': rub('🖼️', '3 tranh', 5),
     'secs': [
         {'title': '🖼️ Tranh 1', 'img': 'r5-pic1', 'qs': [
             q('What is the boy holding?', ['a ball', 'a kite', 'a fish'], 1),
             q('Where are the fish?', ['in the tree', 'in the water', 'in the bag'], 1),
             q('How many fish are there?', ['six', 'four', 'two'], 0),
             q('What animal is next to the boy?', ['a cat', 'a dog', 'a horse'], 1)]},
         {'title': '🖼️ Tranh 2', 'img': 'r5-pic2', 'qs': [
             q('What is the dog doing?', ['sleeping', 'eating', 'swimming'], 2),
             q('What has the girl got?', ['a bag', 'a kite', 'a ball'], 0),
             q('Where is the boy?', ['in the tree', 'in the water', 'under the tree'], 0),
             q('What is the boy picking?', ['oranges', 'apples', 'bananas'], 1)]},
         {'title': '🖼️ Tranh 3', 'img': 'r5-pic3', 'qs': [
             q('Where is the dog?', ['under a tree', 'in the water', 'on the bag'], 0),
             q('How many birds are there on the trees?', ['two', 'three', 'four'], 2),
             q('What are the children doing?', ['picking up apples', 'flying a kite', 'swimming'], 0),
             q('Is the dog sleeping?', ['Yes, it is.', "No, it's running.", "No, it's eating."], 0)]},
     ]},
]
