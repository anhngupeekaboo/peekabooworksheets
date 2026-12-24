"""Day 18 · Listening · Practice Tests Plus Starters Test 2 (post-listening)."""
import os
SB = os.environ.get('PLUS_SB', '/tmp/plus/sb.pdf')
AUD = os.environ.get('PLUS_AUDIO', '/tmp/plus/audio')
ASR = os.environ.get('PLUS_ASR', '/tmp/plus/asr')
T = 't2'

DAY = 18
SKILL = 'Listening'
SHORT = 'Listening Plus Test 2'
SOURCE = 'Practice Tests Plus · Test 2 Listening'
TESTNAME = 'Plus Test 2'
CREDIT = 'Practice Tests Plus Starters (2nd ed) · Test 2 Listening'

V, P = 'vocab', 'pic'
CROPS = {
    'l1-picture': (SB, 20, (60, 295, 850, 1085), P),
    'l2-picture': (SB, 21, (68, 338, 838, 792), P),
    'l3-ex': (SB, 23, (66, 335, 844, 560), P),
    'l3-q1': (SB, 23, (66, 618, 844, 842), P),
    'l3-q2': (SB, 23, (66, 900, 844, 1124), P),
    'l3-q3': (SB, 24, (64, 192, 846, 436), P),
    'l3-q4': (SB, 24, (64, 474, 846, 720), P),
    'l3-q5': (SB, 24, (64, 758, 846, 1002), P),
    'l4-picture': (SB, 25, (66, 300, 844, 1140), P),
    'dress': (SB, 23, (70, 340, 302, 532), V),
    'trousers': (SB, 23, (606, 340, 840, 532), V),
    'monkey': (SB, 23, (70, 622, 302, 814), V),
    'robot': (SB, 23, (338, 622, 570, 814), V),
    'kite': (SB, 23, (606, 622, 840, 814), V),
    'grandfather': (SB, 23, (70, 906, 302, 1096), V),
    'dog': (SB, 23, (338, 906, 570, 1096), V),
    'park': (SB, 23, (606, 906, 840, 1096), V),
    'computer': (SB, 24, (69, 196, 301, 430), V),
    'guitar': (SB, 24, (337, 196, 571, 430), V),
    'bike': (SB, 24, (607, 196, 841, 430), V),
    'banana': (SB, 24, (69, 478, 301, 714), V),
    'apple': (SB, 24, (337, 478, 571, 714), V),
    'pear': (SB, 24, (607, 478, 841, 714), V),
    'living-room': (SB, 24, (69, 762, 301, 996), V),
    'bedroom': (SB, 24, (337, 762, 571, 996), V),
    'kitchen': (SB, 24, (607, 762, 841, 996), V),
    'horse': (SB, 20, (485, 505, 700, 640), V),
    'chickens': (SB, 20, (385, 810, 580, 975), V),
    'flowers': (SB, 20, (275, 890, 430, 1010), V),
}

VOCAB = {
    'horse': {'img': 'horse', 'vi': 'con ngựa', 's': 'Grace is on the horse.'},
    'bike': {'img': 'bike', 'vi': 'xe đạp', 's': 'Nick rides his bike a lot.'},
    'chickens': {'img': 'chickens', 'vi': 'những con gà', 's': 'Anna talks to the chickens.'},
    'flowers': {'img': 'flowers', 'vi': 'những bông hoa', 's': 'My mum loves flowers.'},
    'dress': {'img': 'dress', 'vi': 'cái váy liền', 's': 'Is Anna wearing a blue dress?'},
    'trousers': {'img': 'trousers', 'vi': 'quần dài', 's': 'She is wearing a T-shirt and trousers.'},
    'monkey': {'img': 'monkey', 'vi': 'con khỉ', 's': 'That monkey is my favourite toy.'},
    'robot': {'img': 'robot', 'vi': 'người máy', 's': 'Robots are OK.'},
    'kite': {'img': 'kite', 'vi': 'con diều', 's': "I don't like kites."},
    'grandfather': {'img': 'grandfather', 'vi': 'ông', 's': 'Is your grandfather reading?'},
    'dog': {'img': 'dog', 'vi': 'con chó', 's': "He's walking the dog."},
    'park': {'img': 'park', 'vi': 'công viên', 's': 'They love the park!'},
    'computer': {'img': 'computer', 'vi': 'máy tính', 's': 'I can play computer games.'},
    'guitar': {'img': 'guitar', 'vi': 'đàn ghi-ta', 's': "I can't play the guitar."},
    'banana': {'img': 'banana', 'vi': 'quả chuối', 's': "There's a banana."},
    'apple': {'img': 'apple', 'vi': 'quả táo', 's': "There's an apple. Do you want that?"},
    'pear': {'img': 'pear', 'vi': 'quả lê', 's': 'Can I have a pear?'},
    'living room': {'img': 'living-room', 'vi': 'phòng khách', 's': 'Our television is in the living room.'},
    'bedroom': {'img': 'bedroom', 'vi': 'phòng ngủ', 's': 'Have you got a television in your bedroom?'},
    'kitchen': {'img': 'kitchen', 'vi': 'nhà bếp', 's': 'Is there a television in the kitchen?'},
}
WORDS = list(VOCAB)


CLIPS = {
    1: [(19.2, 35.9), (52.7, 67.2), (71.5, 84.6), (88.8, 105.5), (105.6, 129.1), (133.1, 147.9)],
    2: [(18.6, 49.3), (63.1, 81.2), (85.4, 103.4), (116.4, 136.4), (146.4, 166.4), (176.4, 189.4)],
    3: [(13.9, 29.9), (40.2, 62.0), (67.2, 88.7), (90.6, 114.1), (119.4, 139.3), (144.6, 160.7)],
    4: [(14.2, 35.7), (49.3, 73.8), (79.7, 104.4), (120.1, 144.1), (158.6, 175.2), (175.2, 213.5)],
}


def dct(part, title, tq, form, segs, img=None):
    return {'clips': CLIPS[part], 'kind': 'dict', 'part': part, 'title': title, 'tq': tq, 'form': form, 'img': img, 'segs': segs,
            'audio': f'{AUD}/{T}p{part}.mp3', 'asr': f'{ASR}/{T}p{part}.json'}


def q(text, opts, a):
    return {'q': text, 'o': opts, 'a': a}


PAGES = [
    {'kind': 'flash', 'words': WORDS},
    {'kind': 'match', 'words': WORDS},
    {'kind': 'anagram', 'words': ['horse', 'bike', 'kite', 'robot', 'monkey', 'pear', 'apple', 'kitchen', 'bedroom', 'park']},
    dct(1, 'Listening Dictation · Part 1', 'Listen and draw lines. There is one example.',
        'Nghe và nối tên với người trong tranh (5 câu).', img='l1-picture', segs=[
            {'lines': [('G', "Mr Branson, look at this [photo*|picture|book] of me and my family and some friends at my grandma's house."),
                       ('M', 'Oh nice! Is that your [mum*|sister|aunt] looking at the flowers?'),
                       ('G', "Yes, that's my mum, Alice. She loves [flowers*|birds|horses].")],
             'key': 'Alice → mẹ đang nhìn những bông hoa (ví dụ).'},
            {'lines': [('M', 'And who is that on the [bike*|horse|tree]?'),
                       ('G', "That's my friend from [school*|home|the park], Nick. He rides his bike a lot."),
                       ('G', "Nick's wearing [shorts*|jeans|trousers]."), ('M', 'Yes.')],
             'key': 'Nick → cậu bé đang đi xe đạp, mặc quần short.'},
            {'lines': [('G', 'And you see the girl on the [horse*|bike|chair]?'),
                       ('M', 'In the [red*|blue|green] T-shirt?'),
                       ('G', "Yes. That's my friend, Grace. Grace rides in the [mornings*|evenings|afternoons].")],
             'key': 'Grace → bạn gái áo phông đỏ đang cưỡi ngựa.'},
            {'lines': [('M', "One person is looking at the [birds*|flowers|chickens]. What's his name?"),
                       ('G', 'The boy next to the [tree*|house|door]?'), ('M', 'Yes.'),
                       ('G', "Oh that's my [brother*|cousin|friend], Ben. He likes watching birds.")],
             'key': 'Ben → cậu bé đứng cạnh cái cây, đang nhìn chim.'},
            {'lines': [('M', 'Those are [funny*|big|small] chickens!'),
                       ('G', "Yes, my sister Anna talks to the chickens! She's got [long*|short|black] hair."),
                       ('M', "Yes – I see Anna's wearing a [blue*|red|green] baseball cap."), ('G', 'Yes.')],
             'key': 'Anna → bạn gái tóc dài, đội mũ lưỡi trai xanh, đứng cạnh đàn gà.'},
            {'lines': [('M', 'Who is the man in front of the [house*|tree|car]?'),
                       ('G', 'The one holding the [brown*|black|white] bag?'), ('M', 'Yes.'),
                       ('G', "That's my Dad, Mark. He gets the [bread*|milk|eggs] for our breakfast.")],
             'key': 'Mark → người đàn ông trước ngôi nhà, cầm túi màu nâu.'},
        ]),
    dct(2, 'Listening Dictation · Part 2', 'Read the question. Listen and write a name or a number. There are two examples.',
        'Nghe và viết tên hoặc số (5 câu).', img='l2-picture', segs=[
            {'lines': [('M', "Hello. What's your name?"), ('G', "It's [Anna*|Alex|Kim]."),
                       ('M', 'Can you spell that?'), ('G', 'Yes. It’s A-N-N-A.'),
                       ('M', 'How old are you, Anna?'), ('G', "I'm [eight*|seven|nine]."),
                       ('M', 'Wow! Eight. Do you go to [school*|the park|the zoo]?'), ('G', 'Yes. I do.')],
             'key': 'Tên: Anna · Tuổi: 8 (ví dụ).'},
            {'sq': "What is Anna's mum's name?",
             'lines': [('G', "Look at this [photo*|picture|book]. It's my mum."), ('M', "Oh! What's her [name*|age|bag]?"),
                       ('G', "It's Sue."), ('M', 'Is that S-U-E?'), ('G', "Sue. Yes. That's [right*|nice|good].")],
             'key': 'Sue'},
            {'sq': "How old is Anna's brother?",
             'lines': [('M', 'Is this your [brother*|sister|dad]?'), ('G', "Yes. He's a [baby*|boy|man]. He's two!"),
                       ('M', 'Pardon. How old is he?'), ('G', "He's [two*|three|ten] and he can talk now.")],
             'key': '2 / two'},
            {'sq': "What's his name?",
             'lines': [('M', "What's his name?"), ('G', 'Alex. Like my [dad*|mum|friend].'),
                       ('M', 'Can you [spell*|say|write] it?'), ('G', 'Yes. A-L-E-X.'), ('M', '[Good*|Great|OK]!')],
             'key': 'Alex'},
            {'sq': "What's the name of Anna's sister?",
             'lines': [('M', 'Have you got a [sister*|brother|cousin] too, Anna?'), ('G', 'Yes, I have.'),
                       ('M', "What's her name?"), ('G', "Her name's Kim."),
                       ('M', 'What a [nice*|funny|long] name! Can you spell it?'), ('G', 'K-I-M.'), ('M', '[Thanks*|OK|Yes].')],
             'key': 'Kim'},
            {'sq': "How old is Anna's sister?",
             'lines': [('M', 'How old is your sister?'), ('G', "She's [eleven*|seven|twelve]."),
                       ('M', "Eleven! She isn't a [baby*|girl|boy]."), ('G', "No, she's my [big*|small|little] sister.")],
             'key': '11 / eleven'},
        ]),
    dct(3, 'Listening Dictation · Part 3', 'Listen and tick (✓) the box. There is one example.',
        'Nghe và chọn tranh đúng A, B hoặc C (5 câu).', segs=[
            {'sq': 'Which girl is Anna?', 'abc': 'l3-ex',
             'lines': [('M', 'Is that Anna wearing a [blue*|pink|red] dress?'), ('F', "No, that's Anna's [sister*|mum|friend]."),
                       ('M', 'In a T-shirt and [trousers*|shorts|a skirt]?'), ('F', "Yes. That's her.")],
             'key': 'C – bạn gái mặc áo phông và quần dài (ví dụ).'},
            {'sq': "What's Bill's favourite toy?", 'abc': 'l3-q1',
             'lines': [('M', 'What [toys*|games|books] do you like, Bill?'), ('B', 'Robots are OK.'),
                       ('M', 'Do you like [kites*|robots|balls]?'),
                       ('B', "No, I don't. That [monkey*|robot|kite] is my favourite toy. I take it to bed with me!")],
             'key': 'A – con khỉ đồ chơi.'},
            {'sq': "What's Pat's grandfather doing?", 'abc': 'l3-q2',
             'lines': [('B', 'Is your grandfather [reading*|sleeping|eating] in the house, Pat?'), ('G', "No. He's in the [park*|garden|kitchen]."),
                       ('B', 'Is he reading in the park?'), ('G', "No. He's walking the [dog*|cat|horse]. They love the park!")],
             'key': 'B – ông đang dắt chó đi dạo.'},
            {'sq': 'What can May do?', 'abc': 'l3-q3',
             'lines': [('B', 'May, can you play the [guitar*|piano|tennis]?'), ('G', "No, I can't. Sorry."),
                       ('B', 'Can you ride a [bike*|horse|car]?'), ('G', "No, I can't but I can play [computer*|board|ball] games.")],
             'key': 'A – chơi trò chơi máy tính.'},
            {'sq': 'What does Grace want?', 'abc': 'l3-q4',
             'lines': [('G', 'What [fruit*|food|drink] have we got, mum?'),
                       ('F', "There's an [apple*|orange|egg]. Do you want that? Or there's a banana."),
                       ('G', 'No thanks. Can I have a [pear*|lemon|lime]?'), ('F', 'OK. Here you are.')],
             'key': 'C – quả lê.'},
            {'sq': "Where's the television?", 'abc': 'l3-q5',
             'lines': [('G', 'Have you got a television in your [bedroom*|bathroom|kitchen], Tom?'), ('B', "No, I haven't."),
                       ('G', 'Is there one in the [kitchen*|hall|garden]?'), ('B', 'No, our television is in the [living room*|dining room|bedroom].')],
             'key': 'A – phòng khách.'},
        ]),
    dct(4, 'Listening Dictation · Part 4', 'Listen and colour. There is one example.',
        'Nghe và tô màu (5 câu).', img='l4-picture', segs=[
            {'lines': [('M', 'Look at this picture. There are some [monkeys*|cats|birds] in the garden!'),
                       ('M', 'Now, can you see the monkey with the [cat*|dog|doll]?'),
                       ('G', 'Yes. I can see it. Can I colour its hat [purple*|pink|blue]?'),
                       ('M', 'Yes, please. The monkey with the cat. Colour its hat purple.')],
             'key': 'Mũ của chú khỉ đứng cạnh con mèo → tím (ví dụ).'},
            {'lines': [('M', "Oh. There's a monkey on a [bike*|horse|tree]. Can you see it?"), ('G', 'Yes, I can.'),
                       ('M', "Can you colour that monkey's hat [green*|grey|brown]?"), ('G', 'OK. The monkey on the bike. Its hat is green [now*|too|here].')],
             'key': 'Mũ của chú khỉ đi xe đạp → xanh lá.'},
            {'lines': [('M', "Look at that monkey. She's playing with a [doll*|ball|kite]!"), ('G', 'Oh, yes. I like her doll.'),
                       ('G', 'Can I colour her hat [blue*|black|yellow]?'), ('M', 'Yes, blue is a [good*|nice|funny] colour for her hat.')],
             'key': 'Mũ của chú khỉ chơi búp bê → xanh dương.'},
            {'lines': [('G', 'What now?'), ('M', 'Can you see the monkey in the [tree*|house|box]?'),
                       ('G', "Oh yes, I can. It's got long [arms*|legs|hair]!"),
                       ('M', "Colour that monkey's hat [red*|orange|pink]."), ('G', 'Right. The monkey in the tree has got a red hat now.')],
             'key': 'Mũ của chú khỉ trên cây → đỏ.'},
            {'lines': [('M', 'Look at the monkey with the [flowers*|apples|books].'), ('G', 'Yes the flowers are very [nice*|big|small]!'),
                       ('G', "Can I colour that monkey's hat [pink*|purple|white]?"), ('M', 'Yes please. Colour its hat pink.')],
             'key': 'Mũ của chú khỉ cầm hoa → hồng.'},
            {'lines': [('G', 'That monkey is eating a [banana*|pear|cake]. Can I colour its hat?'), ('M', 'Yes. What colour?'),
                       ('G', 'My [favourite*|best|nice] colour is orange.'),
                       ('M', "OK. The monkey with a banana. Colour its hat [orange*|yellow|green]. It's a great picture now!")],
             'key': 'Mũ của chú khỉ ăn chuối → cam.'},
        ]),
    {'kind': 'mcq', 'id': 'pl', 'title': 'Post-listening Quiz',
     'sub': 'Ôn lại 4 Part nghe · 12 câu trắc nghiệm · có audio',
     'card': 'Ôn lại nội dung 4 Part nghe · 12 câu trắc nghiệm · có audio',
     'rub': '<p>🎧 Ôn lại nội dung bài nghe <b>Plus Test 2</b>. Nhìn tranh, đọc câu hỏi và chọn <b>A, B hoặc C</b>. Chạm vào tranh để <b>phóng to</b>. 🔊 nghe câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>',
     'secs': [
         {'title': '🖼️ Part 1', 'img': 'l1-picture', 'qs': [
             q('Who is riding a bike?', ['Ben', 'Nick', 'Mark'], 1),
             q('What colour is Grace’s T-shirt?', ['red', 'blue', 'green'], 0),
             q('What is Ben looking at?', ['the chickens', 'the flowers', 'the birds'], 2)]},
         {'title': '🖼️ Part 2', 'img': 'l2-picture', 'qs': [
             q("How old is Anna's brother?", ['two', 'eight', 'eleven'], 0),
             q("Who is Kim?", ["Anna's mum", "Anna's sister", "Anna's friend"], 1),
             q("What's the name of Anna's mum?", ['Kim', 'Alex', 'Sue'], 2)]},
         {'title': '🖼️ Part 3', 'img': 'l3-q2', 'qs': [
             q("What is Pat's grandfather doing?", ['walking the dog', 'reading a book', 'sleeping'], 0),
             q('What can May do?', ['play the guitar', 'ride a bike', 'play computer games'], 2),
             q('Where is the television?', ['in the bedroom', 'in the living room', 'in the kitchen'], 1)]},
         {'title': '🖼️ Part 4', 'img': 'l4-picture', 'qs': [
             q('What colour is the hat of the monkey on the bike?', ['red', 'green', 'pink'], 1),
             q('What is one monkey eating?', ['a banana', 'an apple', 'a pear'], 0),
             q('Where is the monkey with the red hat?', ['on the bike', 'next to the cat', 'in the tree'], 2)]},
     ]},
]
