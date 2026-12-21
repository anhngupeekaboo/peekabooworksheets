"""Day 23 · Listening · Starters Mock Test 7 (post-listening, Day 15 format).

Source: the Mock Test 7 bank (cambridge/bank/starters/de-07, decrypted to MOCK_DIR):
test.json scripts with [[n:word]] gap marks, ready-made clips audio/lN-0..5.mp3, images img/*.jpg.
"""
import json, os, re
M = os.environ.get('MOCK7_DIR', '/tmp/de07/de-07')
TJ = json.load(open(f'{M}/test.json'))

DAY = 23
SKILL = 'Listening'
SHORT = 'Listening Mock Test 7'
SOURCE = 'Mock Test 7 · Listening'
TESTNAME = 'Mock Test 7'
CREDIT = 'Starters Mock Test 7 · Listening'

V, P = 'vocab', 'pic'


def third(name, k):
    w = 1100 // 3
    return (f'{M}/img/{name}.jpg', None, (k * w + 4, 4, (k + 1) * w - 4, 350), V)


CROPS = {
    'l1-picture': (f'{M}/img/l1.jpg', None, None, P),
    'l2-picture': (f'{M}/img/l2.jpg', None, None, P),
    'l4-picture': (f'{M}/img/l4.jpg', None, None, P),
    **{f'l3-{k}': (f'{M}/img/l3-{k}.jpg', None, None, P) for k in ['ex', '1', '2', '3', '4', '5']},
    't-shirt': third('l3-ex', 0), 'jacket': third('l3-ex', 2),
    'elephants': third('l3-1', 0), 'hippos': third('l3-1', 1), 'crocodiles': third('l3-1', 2),
    'sleeping': third('l3-2', 0), 'swimming': third('l3-2', 1), 'tennis': third('l3-2', 2),
    'bounce': third('l3-3', 0), 'throw': third('l3-3', 1), 'catch': third('l3-3', 2),
    'watermelon': third('l3-4', 0), 'banana': third('l3-4', 1), 'pineapple': third('l3-4', 2),
    'living-room': third('l3-5', 0), 'kitchen': third('l3-5', 1), 'bedroom': third('l3-5', 2),
    'ship': (f'{M}/img/l4.jpg', None, (410, 1290, 830, 1490), V),
    'umbrella': (f'{M}/img/l4.jpg', None, (500, 280, 1100, 670), V),
    'bag': (f'{M}/img/l4.jpg', None, (70, 985, 330, 1230), V),
}

VOCAB = {
    'T-shirt': {'img': 't-shirt', 'vi': 'áo phông', 's': 'Bill is wearing a T-shirt and trousers.'},
    'jacket': {'img': 'jacket', 'vi': 'áo khoác', 's': 'Is that Bill in a black jacket?'},
    'elephants': {'img': 'elephants', 'vi': 'những con voi', 's': 'Elephants are my favourite.'},
    'hippos': {'img': 'hippos', 'vi': 'những con hà mã', 's': 'Do you like hippos?'},
    'crocodiles': {'img': 'crocodiles', 'vi': 'những con cá sấu', 's': 'Crocodiles are OK.'},
    'sleeping': {'img': 'sleeping', 'vi': 'đang ngủ', 's': 'Is your grandmother sleeping, Anna?'},
    'swim': {'img': 'swimming', 'vi': 'bơi', 's': 'Can she swim? Yes, very well.'},
    'tennis': {'img': 'tennis', 'vi': 'quần vợt', 's': "She's playing tennis with her friends."},
    'bounce': {'img': 'bounce', 'vi': 'đập bóng nảy', 's': 'Can he bounce the ball?'},
    'throw': {'img': 'throw', 'vi': 'ném', 's': 'He can throw the ball.'},
    'catch': {'img': 'catch', 'vi': 'bắt', 's': "He can't catch the ball."},
    'watermelon': {'img': 'watermelon', 'vi': 'dưa hấu', 's': 'Do you want some watermelon?'},
    'banana': {'img': 'banana', 'vi': 'quả chuối', 's': 'Can I have a banana?'},
    'pineapple': {'img': 'pineapple', 'vi': 'quả dứa', 's': "There's some pineapple, Sam."},
    'living room': {'img': 'living-room', 'vi': 'phòng khách', 's': 'Our computer is in the living room.'},
    'kitchen': {'img': 'kitchen', 'vi': 'nhà bếp', 's': 'Is there a computer in your kitchen?'},
    'bedroom': {'img': 'bedroom', 'vi': 'phòng ngủ', 's': 'Have you got a computer in your bedroom?'},
    'ship': {'img': 'ship', 'vi': 'con tàu', 's': 'Can you see the toy ships in this picture?'},
    'umbrella': {'img': 'umbrella', 'vi': 'cái ô', 's': 'The family is sitting under the umbrella.'},
    'bag': {'img': 'bag', 'vi': 'cái túi', 's': "There's a ship in the bag."},
}
WORDS = list(VOCAB)

# extra gaps in the example dialogues (word -> marked like [[0:word]])
EXGAP = {1: ['picture', 'boat', 'loves'], 2: ['football', 'teacher', 'eight'], 3: ['black', 'door', 'blue'],
         4: ['ships', 'bag', 'red']}
DIST = {
    'picture': ['photo', 'book'], 'boat': ['car', 'tree'], 'loves': ['has', 'likes'],
    'swimming': ['running', 'fishing'], 'duck': ['frog', 'fish'], 'funny': ['sad', 'nice'],
    'football': ['tennis', 'basketball'], 'kicking': ['catching', 'throwing'], 'ball': ['bag', 'box'],
    'fishing': ['swimming', 'reading'], 'catch': ['eat', 'find'], 'enjoys': ['likes', 'wants'],
    'reading': ['drawing', 'writing'], 'hobby': ['book', 'game'], 'standing': ['sitting', 'sleeping'],
    'table': ['tree', 'door'], 'drinking': ['eating', 'making'], 'lemonade': ['milk', 'water'],
    'teacher': ['friend', 'mum'], 'eight': ['eighteen', 'nine'],
    'family': ['first', 'funny'], 'name': ['house', 'school'], 'spell': ['say', 'write'], 'live': ['play', 'swim'],
    'Street': ['School', 'Road'], 'number': ['colour', 'house'], 'garden': ['kitchen', 'bedroom'],
    'sister': ['brother', 'mother'], 'know': ['like', 'see'], 'many': ['old', 'much'],
    'children': ['teachers', 'balls'], 'nineteen': ['nine', 'ninety'], 'fun': ['big', 'small'],
    'black': ['blue', 'brown'], 'door': ['window', 'table'], 'blue': ['black', 'green'],
    'Crocodiles': ['Snakes', 'Lizards'], 'hippos': ['horses', 'spiders'], 'Elephants': ['Giraffes', 'Monkeys'],
    'sleeping': ['eating', 'reading'], 'tennis': ['football', 'badminton'], 'swim': ['run', 'sing'],
    'bounce': ['kick', 'hit'], 'throw': ['eat', 'kick'], 'pineapple': ['apple', 'orange'],
    'watermelon': ['lemon', 'grapes'], 'banana': ['burger', 'pear'], 'computer': ['television', 'radio'],
    'bedroom': ['bathroom', 'garden'], 'kitchen': ['hall', 'garden'],
    'ships': ['shells', 'sheep'], 'bag': ['box', 'boat'], 'red': ['pink', 'purple'],
    'boy': ['girl', 'man'], 'hands': ['bag', 'boat'], 'brown': ['black', 'blue'], 'shorts': ['skirt', 'jeans'],
    'pointing': ['looking', 'running'], 'yellow': ['orange', 'green'], 'between': ['under', 'next to'],
    'kite': ['bike', 'boat'], 'orange': ['red', 'pink'], 'under': ['on', 'behind'], 'chair': ['table', 'tree'],
    'front': ['back', 'top'], 'father': ['mother', 'brother'],
}
WHO = {'Girl': 'G', 'Boy': 'B', 'Woman': 'F', 'Man': 'M'}
NUMS = ['One', 'Two', 'Three', 'Four', 'Five']


def segs_from(part, keys, sqs=None):
    sc = TJ['parts'][part - 1]['script']
    out, cur, k = [], None, 0
    for who, text in sc:
        if not who:
            if cur is None and not text.startswith('Part'):
                pass
            head = text.split('.')[0].strip()
            if head in NUMS or (cur is None and not text.startswith('Part') and not text.startswith('Can you see')):
                cur = {'lines': []}
                out.append(cur)
            continue
        if cur is None:
            cur = {'lines': []}
            out.append(cur)
        if len(out) == 1:  # example: add a few gaps
            for w in EXGAP[part]:
                if re.search(r'\b' + w + r'\b', text) and w not in str(cur):
                    text = re.sub(r'\b' + w + r'\b', f'[[0:{w}]]', text, count=1)
        def rep(m):
            nonlocal k
            w = m.group(1)
            d = DIST[w]
            k += 1
            pos = k % 3
            opts = d[:pos] + [w + '*'] + d[pos:]
            return '[' + '|'.join(opts) + ']'
        text = re.sub(r'\[\[\d:([^\]]+)\]\]', rep, text)
        cur['lines'].append((WHO[who], text))
    out = out[:6]
    for s, key in zip(out, keys):
        s['key'] = key
    if sqs:
        for s, q in zip(out, sqs):
            s['sq'] = q
    return out


def dct(part, title, tq, form, keys, img=None, sqs=None, abc=None):
    p = {'kind': 'dict', 'part': part, 'title': title, 'tq': tq, 'form': form, 'img': img,
         'clipfiles': [f'{M}/audio/l{part}-{i}.mp3' for i in range(6)], 'audio': f'{M}/audio/l{part}.mp3',
         'segs': segs_from(part, keys, sqs)}
    if abc:
        for s, a in zip(p['segs'], abc):
            s['abc'] = a
    return p


L1, L2, L3, L4 = TJ['parts'][:4]
PAGES = [
    {'kind': 'flash', 'words': WORDS},
    {'kind': 'match', 'words': WORDS},
    {'kind': 'anagram', 'words': ['jacket', 'hippos', 'tennis', 'throw', 'catch', 'banana', 'kitchen', 'bedroom', 'ship', 'bag']},
    dct(1, 'Listening Dictation · Part 1', L1['rubric'], 'Nghe và nối tên với người trong tranh (5 câu).',
        ['Mark → cậu bé ngồi trên thuyền (ví dụ).'] + [i['key'] + '.' for i in L1['items']], img='l1-picture'),
    dct(2, 'Listening Dictation · Part 2', L2['rubric'], 'Nghe và viết tên hoặc số (5 câu).',
        ['Mrs Pen · 8 (ví dụ).'] + [str(i['answer'][0]) for i in L2['items']], img='l2-picture',
        sqs=[None] + [i['label'] for i in L2['items']]),
    dct(3, 'Listening Dictation · Part 3', L3['rubric'], 'Nghe và chọn tranh đúng A, B hoặc C (5 câu).',
        ['A – áo phông và quần dài (ví dụ).'] + [f"{i['answer']} – {i['opts']['ABC'.index(i['answer'])]}." for i in L3['items']],
        sqs=[L3['example']['q']] + [i['q'] for i in L3['items']], abc=[f'l3-{k}' for k in ['ex', '1', '2', '3', '4', '5']]),
    dct(4, 'Listening Dictation · Part 4', L4['rubric'], 'Nghe và tô màu (5 câu).',
        ['Con tàu trong túi → đỏ (ví dụ).'] + [i['key'] + '.' for i in L4['items']], img='l4-picture'),
]
