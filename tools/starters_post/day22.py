"""Day 22 · Full test · Practice Tests Plus Starters Test 5 (post-listening + post-reading)."""
import os
SB = os.environ.get('PLUS_SB', '/tmp/plus/sb.pdf')
AUD = os.environ.get('PLUS_AUDIO', '/tmp/plus/audio')
T = 't5'

DAY = 22
SKILL = 'Full Test'
SHORT = 'Plus Test 5'
SOURCE = 'Practice Tests Plus · Test 5 (Listening + Reading & Writing)'
TESTNAME = 'Plus Test 5'
CREDIT = 'Practice Tests Plus Starters (2nd ed) · Test 5'

V, P = 'vocab', 'pic'
COLS = {68: [(66, 296), (334, 565), (603, 834)], 69: [(72, 303), (341, 572), (610, 841)]}
ROWS = {'ex': (345, 532), 'q1': (628, 815), 'q2': (909, 1097), 'q3': (198, 388), 'q4': (482, 669), 'q5': (764, 951)}


def cell(page, row, col):
    c, r = COLS[page][col], ROWS[row]
    return (SB, page, (c[0], r[0], c[1], r[1]), V)


def row(page, r):
    y = ROWS[r]
    return (SB, page, (60, y[0] - 6, 846, y[1] + 34), P)


CROPS = {
    'l1-picture': (SB, 65, (62, 300, 852, 1085), P),
    'l2-picture': (SB, 66, (67, 339, 837, 789), P),
    'l3-ex': row(68, 'ex'), 'l3-q1': row(68, 'q1'), 'l3-q2': row(68, 'q2'),
    'l3-q3': row(69, 'q3'), 'l3-q4': row(69, 'q4'), 'l3-q5': row(69, 'q5'),
    'l4-picture': (SB, 70, (70, 344, 803, 1136), P),
    'tennis': cell(68, 'q2', 0), 'basketball': cell(68, 'q2', 2),
    'sausages': cell(69, 'q4', 0), 'burger': cell(69, 'q4', 1), 'chicken': cell(69, 'q4', 2),
    'piano': cell(69, 'q5', 0), 'singing': cell(69, 'q5', 1),
    'r1-sock': (SB, 71, (150, 368, 296, 570), V),
    'r1-hand': (SB, 71, (132, 596, 314, 788), V),
    'shell': (SB, 71, (132, 882, 324, 1058), V),
    'tigers': (SB, 72, (104, 158, 405, 352), V),
    'hats': (SB, 72, (104, 386, 402, 560), V),
    'bread': (SB, 72, (95, 612, 323, 790), V),
    'door': (SB, 72, (150, 826, 270, 1012), V),
    'r2-bedroom': (SB, 73, (64, 306, 841, 633), P),
    'desk': (SB, 74, (112, 485, 215, 592), V),
    'window': (SB, 74, (108, 613, 229, 734), V),
    'bedroom': (SB, 74, (98, 755, 238, 856), V),
    'armchair': (SB, 74, (108, 882, 211, 992), V),
    'bathroom': (SB, 74, (98, 1017, 248, 1129), V),
    'r4-table': (SB, 75, (333, 355, 571, 529), V),
    'garden': (SB, 75, (112, 965, 276, 1077), V),
    'chairs': (SB, 75, (454, 962, 624, 1077), V),
    'books': (SB, 75, (625, 815, 815, 945), V),
    'computers': (SB, 75, (628, 965, 811, 1069), V),
    'cats': (SB, 75, (475, 822, 604, 946), V),
    'r5-pic1': (SB, 76, (70, 306, 835, 640), P),
    'r5-pic2': (SB, 77, (67, 173, 837, 509), P),
    'r5-pic3': (SB, 77, (67, 683, 837, 1018), P),
}

VOCAB = {
    'sausages': {'img': 'sausages', 'vi': 'xúc xích', 's': 'Can I have sausages and chips?'},
    'burger': {'img': 'burger', 'vi': 'bánh mì kẹp thịt', 's': 'You can have a burger and chips.'},
    'chicken': {'img': 'chicken', 'vi': 'thịt gà', 's': 'Can I have chicken and chips?'},
    'piano': {'img': 'piano', 'vi': 'đàn piano', 's': "Who's playing the piano?"},
    'singing': {'img': 'singing', 'vi': 'hát', 's': "He's singing!"},
    'tennis': {'img': 'tennis', 'vi': 'quần vợt', 's': "Dad's favourite game is tennis."},
    'basketball': {'img': 'basketball', 'vi': 'bóng rổ', 's': "I don't like football or basketball."},
    'shell': {'img': 'shell', 'vi': 'vỏ sò', 's': 'This is a shell.'},
    'tigers': {'img': 'tigers', 'vi': 'những con hổ', 's': 'These are tigers, not crocodiles.'},
    'hats': {'img': 'hats', 'vi': 'những cái mũ', 's': 'These are hats.'},
    'bread': {'img': 'bread', 'vi': 'bánh mì', 's': 'This is bread, not a cake.'},
    'door': {'img': 'door', 'vi': 'cửa ra vào', 's': 'This is a door.'},
    'desk': {'img': 'desk', 'vi': 'bàn học', 's': 'This is a desk.'},
    'window': {'img': 'window', 'vi': 'cửa sổ', 's': 'This is a window.'},
    'bedroom': {'img': 'bedroom', 'vi': 'phòng ngủ', 's': 'There is a bed in the bedroom.'},
    'armchair': {'img': 'armchair', 'vi': 'ghế bành', 's': 'This armchair is pink.'},
    'bathroom': {'img': 'bathroom', 'vi': 'phòng tắm', 's': "She's in the bathroom."},
    'chairs': {'img': 'chairs', 'vi': 'những cái ghế', 's': 'People sit on chairs next to the table.'},
    'books': {'img': 'books', 'vi': 'những quyển sách', 's': 'Children can read books at tables.'},
    'computers': {'img': 'computers', 'vi': 'máy vi tính', 's': 'A lot of people work on their computers on tables.'},
}
WORDS = list(VOCAB)

CLIPS = {
    1: [(17.4, 36.4), (48.0, 63.7), (68.8, 84.6), (89.8, 102.6), (107.9, 124.5), (127.9, 144.2)],
    2: [(18.1, 47.7), (59.4, 78.8), (82.4, 108.4), (112.4, 139.4), (143.4, 167.0), (173.4, 199.4)],
    3: [(14.8, 32.2), (43.2, 67.2), (72.2, 90.2), (94.2, 111.2), (115.2, 138.2), (139.8, 163.2)],
    4: [(14.8, 30.7), (46.3, 63.2), (78.4, 97.0), (112.0, 135.1), (150.6, 169.5), (181.6, 208.6)],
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
            {'lines': [('G', 'Grandpa, look at my friends at our house near the [beach*|park|school].'),
                       ('M', 'Oh yes. You are having [fun*|lunch|a party]. Who is that eating an [ice cream*|apple|orange]?'),
                       ('G', "That's Matt."), ('M', 'In the [green*|red|blue] T-shirt?'),
                       ('G', 'Yes, Matt. He [loves*|likes|has] ice cream!')],
             'key': 'Matt → cậu bé áo xanh lá đang ăn kem (ví dụ).'},
            {'lines': [('M', 'And is that Sue [sleeping*|swimming|reading]?'),
                       ('G', "Oh, yes. She's sleeping under the [umbrella*|tree|table]."),
                       ('M', "Yes, sleeping is Sue's [favourite*|best|new] hobby!")],
             'key': 'Sue → người nằm ngủ dưới ô.'},
            {'lines': [('G', 'Can you see the boy in the [water*|garden|house]?'), ('M', "Yes. He's playing with a [ball*|boat|kite]?"),
                       ('G', "That's Mark. He's in my [class*|team|family] at school."),
                       ('M', 'Does Mark like [swimming*|running|singing]?'), ('G', 'Yes, he does.')],
             'key': 'Mark → cậu bé dưới nước chơi bóng.'},
            {'lines': [('G', 'And the girl there is Alice.'), ('M', 'Has she got [brown*|black|yellow] hair?'),
                       ('G', 'Yes, Alice is [sitting*|standing|swimming] with her [legs*|arms|feet] in the water.'), ('M', 'OK, yes.')],
             'key': 'Alice → bạn gái tóc nâu ngồi thả chân xuống nước.'},
            {'lines': [('M', 'Ooo – who is the girl [holding*|eating|drawing] the jellyfish?'),
                       ('G', "Ha ha. That's Pat. The jellyfish is [scary*|funny|small]."),
                       ('M', "Mmm. Pat isn't [happy*|sad|hungry]. That's a [big*|small|long] jellyfish!"), ('G', 'Yes!')],
             'key': 'Pat → bạn gái cầm vợt có con sứa.'},
            {'lines': [('M', 'Who is the boy with the [tennis*|badminton|baseball] racket?'),
                       ('G', "That's Hugo. He's a [friend*|cousin|brother]."),
                       ('M', 'Is Hugo [walking*|running|driving] to the tennis court?'), ('G', 'Yes, he is. Very good!')],
             'key': 'Hugo → cậu bé cầm vợt tennis đang đi bộ.'},
        ]),
    dct(2, 'Listening Dictation · Part 2', 'Read the question. Listen and write a name or a number. There are two examples.',
        'Nghe và viết tên hoặc số (5 câu).', img='l2-picture', segs=[
            {'lines': [('G', 'Hello! This is my [dog*|cat|horse].'), ('M', "What's the dog's name?"), ('G', "It's Tom."),
                       ('M', 'Oh. Can you [spell*|say|write] that, please?'), ('G', "Yes! It's T-O-M."),
                       ('M', 'Thanks. How [old*|big|many] is Tom?'), ('G', "He's [four*|five|fourteen]."),
                       ('M', 'Four?'), ('G', "That's right.")],
             'key': 'Tên chó: Tom · Tuổi: 4 (ví dụ).'},
            {'sq': "What is the girl's name?",
             'lines': [('M', "And what's your [name*|age|dog]?"), ('G', "My name's Grace."),
                       ('M', 'Can you spell it, please?'), ('G', "Yes, it's [G-R-A-C-E*|G-R-A-S-E|G-R-E-C-E]."), ('M', 'Good!')],
             'key': 'Grace'},
            {'sq': "What's the name of her school?",
             'lines': [('M', 'Do you go to [school*|the park|the beach]?'), ('G', 'Yes. I go to [Bird*|Bear|Big] House School.'),
                       ('M', 'Oh. How do you spell that?'), ('G', "It's [B-I-R-D*|B-E-R-D|B-I-R-T].")],
             'key': 'Bird (House School)'},
            {'sq': 'Who does she sit next to?',
             'lines': [('M', 'Who sits [next*|near|in front] to you in class?'), ('G', 'My [friend*|sister|cousin] Alex.'),
                       ('M', 'Is that a [boy*|man|dog] or a girl?'), ('G', "It's a girl. She spells it [A-L-E-X*|A-L-I-X|A-L-E-K-S].")],
             'key': 'Alex'},
            {'sq': 'How many goats has she got?',
             'lines': [('M', 'Does Alex have a [dog*|cat|bird] too?'), ('G', "No she doesn't, but she has [two*|ten|twelve] goats!"),
                       ('M', 'Two goats?'), ('G', 'Yes. They live in a [small*|big|new] house in the [garden*|kitchen|park].')],
             'key': '2 / two'},
            {'sq': 'How many hippos are in the book?',
             'lines': [('G', "We're [reading*|writing|drawing] a book at school. There's a family of [hippos*|horses|hats] in it."),
                       ('M', 'Oh. How many hippos are there?'), ('G', '[Eight*|Eighteen|Nine]!'), ('M', 'Eight!'),
                       ('G', "Yes, it's a big [family*|house|book]. The story is very [funny*|sad|long].")],
             'key': '8 / eight'},
        ]),
    dct(3, 'Listening Dictation · Part 3', 'Listen and tick (✓) the box. There is one example.',
        'Nghe và chọn tranh đúng A, B hoặc C (5 câu).', segs=[
            {'sq': "What's Hugo doing?", 'abc': 'l3-ex',
             'lines': [('M', 'Is Hugo watching [television*|a film|the birds] in his room?'), ('B', "No he isn't. He's in the [kitchen*|garden|bathroom]."),
                       ('M', 'Oh! Is he having [lunch*|breakfast|dinner]?'), ('B', "No. He's making a [cake*|kite|robot].")],
             'key': 'C – Hugo đang làm bánh (ví dụ).'},
            {'sq': "Where's Jill?", 'abc': 'l3-q1',
             'lines': [('G', "Mum, where's Jill? She isn't in the [kitchen*|bedroom|car]."), ('F', "She's in the [bathroom*|living room|garden]."),
                       ('G', "No she isn't. Oh, I can see her now! She's in the [garden*|kitchen|park]."),
                       ('F', "Oh, yes. She's playing with the [cat*|dog|ball].")],
             'key': 'B – Jill trong vườn chơi với con mèo.'},
            {'sq': "What is dad's favourite game?", 'abc': 'l3-q2',
             'lines': [('B', "What's your [favourite*|new|best] game, dad?"), ('M', "Well, I don't like [football*|hockey|baseball] or basketball."),
                       ('B', 'What do you like then?'), ('M', 'Hmm. [Tennis*|Badminton|Table tennis].')],
             'key': 'A – quần vợt.'},
            {'sq': "Where's grandpa?", 'abc': 'l3-q3',
             'lines': [('G', "Dad, dad! Where's grandpa? Is he [with*|near|next to] you?"), ('M', "No. He's in the [living*|dining|bed] room."),
                       ('G', 'Is he [sleeping*|reading|eating]?'), ('M', "No. He's talking to [mum*|grandma|me].")],
             'key': 'C – ông đang nói chuyện với mẹ.'},
            {'sq': 'What can Anna have for lunch today?', 'abc': 'l3-q4',
             'lines': [('G', "Mum, what's for [lunch*|breakfast|dinner] today? Can I have [sausages*|fish|eggs] and chips?"),
                       ('F', 'No, sorry Anna. You can have a [burger*|sandwich|pizza] and chips.'),
                       ('G', 'Oh, can I have [chicken*|rice|meat] and chips?'), ('F', "No, I haven't got chicken.")],
             'key': 'B – bánh mì kẹp thịt và khoai tây chiên.'},
            {'sq': "What's Sam doing?", 'abc': 'l3-q5',
             'lines': [('B', "Who's playing the [piano*|guitar|drums]? Is it Sam?"), ('M', 'No. Sam is [next*|near|behind] to the piano.'),
                       ('B', "Oh, yes. He's talking to a [girl*|boy|teacher]."), ('M', "No, he isn't. He's [singing*|dancing|reading]!")],
             'key': 'B – Sam đang hát.'},
        ]),
    dct(4, 'Listening Dictation · Part 4', 'Listen and colour. There is one example.',
        'Nghe và tô màu (5 câu).', img='l4-picture', segs=[
            {'lines': [('F', 'Look at this picture! Can you see the [frogs*|fish|birds]?'),
                       ('B', "Yes! There's one [between*|under|behind] the trees!"), ('F', 'Well. Colour that frog [yellow*|orange|green]!'),
                       ('B', 'OK. The frog between the trees is yellow.')],
             'key': 'Con ếch giữa hai cái cây → vàng (ví dụ).'},
            {'lines': [('F', "There's a frog next to the girl with a [hat*|bag|ball]."), ('B', 'Where?'),
                       ('F', 'Next to the girl with a hat. Colour it [red*|pink|brown].'), ('B', 'Right. That frog is red now.')],
             'key': 'Con ếch cạnh bạn gái đội mũ → đỏ.'},
            {'lines': [('B', "Look at the frog in the [bag*|box|boat]! It's [eating*|drinking|sleeping] the food!"),
                       ('F', 'Yes! [Green*|Grey|Blue] is a good colour for that frog.'), ('B', 'Pardon?'),
                       ('F', 'Colour the frog in the bag green.'), ('B', "OK. It's green now.")],
             'key': 'Con ếch trong túi → xanh lá.'},
            {'lines': [('F', 'Now find the frog in [front*|back|the middle] of the flowers.'), ('B', 'Sorry? Where?'),
                       ('F', 'In front of the [flowers*|trees|lion].'), ('B', 'Oh, yes. There it is. What colour is it?'),
                       ('F', 'Colour that frog [pink*|purple|red].'), ('B', "That's [funny*|nice|great]! A pink frog!")],
             'key': 'Con ếch trước bông hoa → hồng.'},
            {'lines': [('F', "There's a frog on the [lion*|tiger|tree]. Can you see it?"), ('B', 'Mmm. Oh yes. I can see it.'),
                       ('F', 'OK. Colour the frog on the lion [blue*|black|brown].'),
                       ('B', "Right. I'm [colouring*|drawing|painting] the frog on the lion blue.")],
             'key': 'Con ếch trên lưng sư tử → xanh dương.'},
            {'lines': [('B', 'Oh, no! Look! The [crocodile*|lion|snake] is eating a frog!'),
                       ('F', "Yes! There's a frog in the crocodile's [mouth*|bag|water]. Colour it [purple*|pink|grey]."),
                       ('B', 'What colour?'), ('F', "Colour the frog in the crocodile's mouth purple."),
                       ('B', 'OK.'), ('F', "Well done! It's a [nice*|funny|big] picture now.")],
             'key': 'Con ếch trong miệng cá sấu → tím.'},
        ]),
    {'kind': 'mcq', 'id': 'p1', 'title': 'Post-reading Part 1', 'sub': '6 hình Part 1 · 12 câu trắc nghiệm · có audio',
     'card': 'Look and read · 6 hình · 12 câu trắc nghiệm · có audio', 'rub': tick(1),
     'secs': [
         {'title': '🖼️ Hình 1', 'img': 'shell', 'qs': [
             q('What is this?', ['a shell', 'a fish', 'a flower'], 0),
             q('“This is a shell.” Tick or cross?', ['✗ No, this is a ball.', '✓ Yes, this is a shell.', '✗ No, this is a hat.'], 1)]},
         {'title': '🖼️ Hình 2', 'img': 'tigers', 'qs': [
             q('What are these?', ['lions', 'crocodiles', 'tigers'], 2),
             q('“These are crocodiles.” Tick or cross?', ['✓ Yes, these are crocodiles.', '✗ No, these are tigers.', '✗ No, these are cats.'], 1)]},
         {'title': '🖼️ Hình 3', 'img': 'hats', 'qs': [
             q('What are these?', ['hats', 'shoes', 'bags'], 0),
             q('“These are hats.” Tick or cross?', ['✓ Yes, these are hats.', '✗ No, these are socks.', '✗ No, these are shirts.'], 0)]},
         {'title': '🖼️ Hình 4', 'img': 'bread', 'qs': [
             q('What is this?', ['a cake', 'bread', 'rice'], 1),
             q('“This is a cake.” Tick or cross?', ['✓ Yes, this is a cake.', '✗ No, this is an egg.', '✗ No, this is bread.'], 2)]},
         {'title': '🖼️ Hình 5', 'img': 'door', 'qs': [
             q('What is this?', ['a window', 'a door', 'a cupboard'], 1),
             q('“This is a door.” Tick or cross?', ['✓ Yes, this is a door.', '✗ No, this is a wall.', '✗ No, this is a desk.'], 0)]},
         {'title': '🖼️ Example', 'img': 'r1-hand', 'qs': [
             q('What is this?', ['a leg', 'a foot', 'a hand'], 2),
             q('“This is a leg.” Tick or cross?', ['✗ No, this is a hand.', '✓ Yes, this is a leg.', '✗ No, this is an arm.'], 0)]},
     ]},
    {'kind': 'mcq', 'id': 'p2', 'title': 'Post-reading Part 2', 'sub': 'Tranh phòng ngủ · 8 câu trắc nghiệm · có audio',
     'card': 'Tranh phòng ngủ Part 2 · 8 câu trắc nghiệm · có audio', 'rub': rub('🛏️', 'tranh phòng ngủ', 2),
     'secs': [
         {'title': '🖼️ Tranh Part 2 · Phần 1', 'img': 'r2-bedroom', 'qs': [
             q('How many boys are there in the room?', ['two', 'three', 'one'], 0),
             q('What is one of the boys doing?', ['reading a book', 'eating', 'playing the guitar'], 0),
             q('What is on the wall?', ['a clock', 'a television', 'a kite'], 0),
             q('How many apples are there on the table?', ['three', 'two', 'four'], 1)]},
         {'title': '🖼️ Tranh Part 2 · Phần 2', 'img': 'r2-bedroom', 'qs': [
             q('Where is the television?', ['on the bed', 'on the cupboard', 'on the table'], 1),
             q('Is the doll between the ball and the cat?', ['Yes, it is.', "No, it isn't.", "There isn't a doll."], 1),
             q('What is next to the doll on the shelf?', ['a cat', 'a ball', 'a clock'], 0),
             q('Where are the boys?', ['on the beds', 'in the garden', 'under the table'], 0)]},
     ]},
    {'kind': 'mcq', 'id': 'p3', 'title': 'Post-reading Part 3', 'sub': '5 từ trong nhà Part 3 · 10 câu trắc nghiệm · có audio',
     'card': 'Spelling 5 từ trong nhà · 10 câu trắc nghiệm · có audio',
     'rub': f'<p>🏠 Nhìn <b>hình đồ vật và phòng</b> của Reading Part 3 ({TESTNAME}). Câu 1: chọn từ <b>viết đúng chính tả</b>. Câu 2: trả lời câu hỏi về hình. 🔊 nghe câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>',
     'secs': [
         {'title': '🪑 Hình 1', 'img': 'desk', 'qs': [
             q('Which word is correct?', ['deks', 'desk', 'dsek'], 1),
             q('Where do children sit and write at school?', ['at a desk', 'in a bath', 'on a bike'], 0)]},
         {'title': '🪟 Hình 2', 'img': 'window', 'qs': [
             q('Which word is correct?', ['widnow', 'windou', 'window'], 2),
             q('Can you look out of a window?', ['Yes, you can.', "No, you can't.", "It's a door."], 0)]},
         {'title': '🛏️ Hình 3', 'img': 'bedroom', 'qs': [
             q('Which word is correct?', ['bedroom', 'bedrom', 'bebroom'], 0),
             q('Where do you sleep?', ['in the kitchen', 'in the bedroom', 'in the garden'], 1)]},
         {'title': '🛋️ Hình 4', 'img': 'armchair', 'qs': [
             q('Which word is correct?', ['armchiar', 'armchair', 'amrchair'], 1),
             q('What colour is the armchair?', ['pink', 'blue', 'green'], 0)]},
         {'title': '🛁 Hình 5', 'img': 'bathroom', 'qs': [
             q('Which word is correct?', ['bathrom', 'bahtroom', 'bathroom'], 2),
             q('Where can you wash your face?', ['in the bathroom', 'in the car', 'in the park'], 0)]},
     ]},
    {'kind': 'mcq', 'id': 'p4', 'title': 'Post-reading Part 4', 'sub': 'Bài đọc “Tables” · 2 đoạn · 10 câu trắc nghiệm · có audio',
     'card': '“Tables” · 2 đoạn · 10 câu trắc nghiệm · có audio',
     'rub': f'<p>📖 Bài đọc <b>“Tables”</b> (Reading Part 4, {TESTNAME}) được chia thành <b>2 đoạn</b>. Từ {GREEN} là đáp án của đề. Đọc đoạn văn rồi chọn <b>A, B hoặc C</b>. 🔊 nghe đoạn văn, câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>',
     'secs': [
         {'title': '📖 Đoạn 1', 'img': 'r4-table', 'alt': 'Tables – tranh Part 4',
          'text': 'Tables are in the <b>kitchen</b>, the living room and in the <b>garden</b> too. Tables can be big or small and people sit on <b>chairs</b> next to the table. Tables can be a lot of different colours and they have got three or four legs.',
          'qs': [
              q('Where are tables?', ['in the kitchen, the living room and the garden', 'only in the bathroom', 'in the trees'], 0),
              q('Are tables always big?', ['Yes, they are.', 'No, they can be big or small.', 'No, they are always small.'], 1),
              q('What do people sit on next to the table?', ['carrots', 'books', 'chairs'], 2),
              q('How many legs have tables got?', ['three or four', 'one or two', 'six'], 0),
              q('Can tables be different colours?', ["No, they can't.", 'Yes, they can.', 'Only brown.'], 1)]},
         {'title': '📖 Đoạn 2', 'img': 'r4-table', 'alt': 'Tables – tranh Part 4',
          'text': 'People can put food on tables and children can read <b>books</b> at tables. A lot of people work on their <b>computers</b> on tables. <b>Cats</b> sleep under tables.',
          'qs': [
              q('What can people put on tables?', ['food', 'trees', 'cars'], 0),
              q('What can children read at tables?', ['computers', 'books', 'carrots'], 1),
              q('What do a lot of people work on?', ['their computers', 'their chairs', 'their cats'], 0),
              q('Which animals sleep under tables?', ['dogs', 'birds', 'cats'], 2),
              q('Where do cats sleep?', ['on the tree', 'under tables', 'in the garden'], 1)]},
     ]},
    {'kind': 'mcq', 'id': 'p5', 'title': 'Post-reading Part 5', 'sub': '3 tranh Part 5 · 12 câu trắc nghiệm · có audio',
     'card': '3 tranh Part 5 · 12 câu trắc nghiệm · có audio', 'rub': rub('🦒', '3 tranh sở thú', 5),
     'secs': [
         {'title': '🖼️ Tranh 1', 'img': 'r5-pic1', 'qs': [
             q('Where are the people?', ['at the zoo', 'at the beach', 'at school'], 0),
             q('How many children are there?', ['four', 'five', 'six'], 1),
             q('Where is the monkey?', ['on a wall', 'in the water', 'on a car'], 0),
             q('What tall animals can you see?', ['giraffes', 'hippos', 'crocodiles'], 0)]},
         {'title': '🖼️ Tranh 2', 'img': 'r5-pic2', 'qs': [
             q('What are the girls looking at?', ['the monkeys', 'the hippos', 'the birds'], 1),
             q("Who's got the teacher's bag?", ['the monkey', 'a girl', 'a boy'], 0),
             q('What colour is the bag?', ['blue', 'red', 'yellow'], 0),
             q('What is the teacher wearing on her head?', ['a hat', 'a bag', 'glasses'], 0)]},
         {'title': '🖼️ Tranh 3', 'img': 'r5-pic3', 'qs': [
             q('Where is the monkey now?', ['in the tree', 'in the water', 'on the bag'], 0),
             q('Where is the teacher now?', ['under the tree', 'in the car', 'on the wall'], 0),
             q('What is the crocodile eating?', ['a banana', 'a fish', 'a bag'], 1),
             q('How many hippos are in the water?', ['one', 'two', 'five'], 1)]},
     ]},
]
