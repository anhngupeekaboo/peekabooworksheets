"""Day 24 · Reading & Writing · Starters Mock Test 7 (post-reading).

Images come from the Mock Test 7 bank (cambridge/bank/starters/de-07, decrypted to MOCK7_DIR)."""
import json, os
M = os.environ.get('MOCK7_DIR', '/tmp/de07/de-07')

DAY = 24
SKILL = 'Reading & Writing'
SHORT = 'Reading Mock Test 7'
SOURCE = 'Mock Test 7 · Reading & Writing'
TESTNAME = 'Mock Test 7'
CREDIT = 'Starters Mock Test 7 · Reading & Writing'

V, P = 'vocab', 'pic'


def f(name, kind=V, box=None):
    return (f'{M}/img/{name}.jpg', None, box, kind)


BOX = ['house', 'eyes', 'mouse', 'food', 'mat', 'kites', 'milk', 'bathroom']
CROPS = {
    'dog': f('r1-ex1'), 'trousers': f('r1-ex2'), 'tablet': f('r1-1'), 'bat': f('r1-2'), 'bananas': f('r1-3'),
    'park': f('r1-4'), 'rubber': f('r1-5'),
    'r2-living-room': f('r2', P),
    'bath': f('r3-ex'), 'lamp': f('r3-1'), 'sofa': f('r3-2'), 'clock': f('r3-3'), 'mirror': f('r3-4'), 'computer': f('r3-5'),
    'r4-cat': f('r4', P),
    **{w: f(f'r4-b{i}') for i, w in enumerate(BOX)},
    'r5-pic1': f('r5a', P), 'r5-pic2': f('r5b', P), 'r5-pic3': f('r5c', P),
}

VOCAB = {
    'tablet': {'img': 'tablet', 'vi': 'máy tính bảng', 's': 'This is a tablet.'},
    'bat': {'img': 'bat', 'vi': 'gậy bóng chày', 's': 'This is a bat, not a tennis racket.'},
    'bananas': {'img': 'bananas', 'vi': 'những quả chuối', 's': 'These are bananas.'},
    'park': {'img': 'park', 'vi': 'công viên', 's': 'This is a park, not a beach.'},
    'rubber': {'img': 'rubber', 'vi': 'cục tẩy', 's': 'This is a rubber.'},
    'trousers': {'img': 'trousers', 'vi': 'quần dài', 's': 'These are trousers, not shoes.'},
    'bath': {'img': 'bath', 'vi': 'bồn tắm', 's': 'This is a bath.'},
    'lamp': {'img': 'lamp', 'vi': 'đèn bàn', 's': 'This is a lamp.'},
    'sofa': {'img': 'sofa', 'vi': 'ghế sofa', 's': 'The man is sitting on the sofa.'},
    'clock': {'img': 'clock', 'vi': 'đồng hồ', 's': 'The clock is between the window and the mirror.'},
    'mirror': {'img': 'mirror', 'vi': 'cái gương', 's': 'There is a mirror on the wall.'},
    'computer': {'img': 'computer', 'vi': 'máy vi tính', 's': 'This is a computer.'},
    'house': {'img': 'house', 'vi': 'ngôi nhà', 's': 'The cat lives in the house with Tom.'},
    'eyes': {'img': 'eyes', 'vi': 'đôi mắt', 's': 'The cat has two green eyes.'},
    'mouse': {'img': 'mouse', 'vi': 'con chuột', 's': 'Its favourite toy is a mouse.'},
    'food': {'img': 'food', 'vi': 'thức ăn', 's': 'It eats its food in the garden.'},
    'mat': {'img': 'mat', 'vi': 'tấm thảm', 's': 'The cat plays on the mat.'},
    'kites': {'img': 'kites', 'vi': 'những con diều', 's': 'These are kites.'},
    'milk': {'img': 'milk', 'vi': 'sữa', 's': 'It drinks its milk.'},
    'bathroom': {'img': 'bathroom', 'vi': 'phòng tắm', 's': 'This is a bathroom.'},
}
WORDS = list(VOCAB)


def q(text, opts, a):
    return {'q': text, 'o': opts, 'a': a}


TICK = f'<p>🖼️ Nhìn <b>hình</b> của Reading Part 1 ({TESTNAME}). Câu 1: chọn tên đúng của hình. Câu 2: câu trong đề <b>đúng ✓ hay sai ✗</b>? Nếu sai, chọn câu sửa đúng. 🔊 nghe câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>'
GREEN = '<b style="background:#d4f5e6;color:#136b48;border-radius:6px;padding:0 4px">tô xanh</b>'


def rub(emoji, what, part):
    return (f'<p>{emoji} Nhìn <b>{what}</b> của Reading Part {part} ({TESTNAME}) và chọn <b>A, B hoặc C</b>. '
            'Chạm vào tranh để <b>phóng to</b>. 🔊 nghe câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>')


PAGES = [
    {'kind': 'flash', 'words': WORDS},
    {'kind': 'match', 'words': WORDS},
    {'kind': 'anagram', 'words': ['tablet', 'park', 'rubber', 'lamp', 'sofa', 'clock', 'mirror', 'mouse', 'milk', 'eyes']},
    {'kind': 'mcq', 'id': 'p1', 'title': 'Post-reading Part 1', 'sub': '6 hình Part 1 · 12 câu trắc nghiệm · có audio',
     'card': 'Look and read · 6 hình · 12 câu trắc nghiệm · có audio', 'rub': TICK,
     'secs': [
         {'title': '🖼️ Hình 1', 'img': 'tablet', 'qs': [
             q('What is this?', ['a tablet', 'a television', 'a book'], 0),
             q('“This is a tablet.” Tick or cross?', ['✓ Yes, this is a tablet.', '✗ No, this is a radio.', '✗ No, this is a clock.'], 0)]},
         {'title': '🖼️ Hình 2', 'img': 'bat', 'qs': [
             q('What is this?', ['a tennis racket', 'a bat', 'a pen'], 1),
             q('“This is a tennis racket.” Tick or cross?', ['✓ Yes, this is a tennis racket.', '✗ No, this is a ruler.', '✗ No, this is a bat.'], 2)]},
         {'title': '🖼️ Hình 3', 'img': 'bananas', 'qs': [
             q('What are these?', ['lemons', 'bananas', 'mangoes'], 1),
             q('“These are bananas.” Tick or cross?', ['✓ Yes, these are bananas.', '✗ No, these are carrots.', '✗ No, these are pears.'], 0)]},
         {'title': '🖼️ Hình 4', 'img': 'park', 'qs': [
             q('What is this?', ['a beach', 'a garden', 'a park'], 2),
             q('“This is a beach.” Tick or cross?', ['✓ Yes, this is a beach.', '✗ No, this is a park.', '✗ No, this is a zoo.'], 1)]},
         {'title': '🖼️ Hình 5', 'img': 'rubber', 'qs': [
             q('What is this?', ['a rubber', 'a ruler', 'a pencil'], 0),
             q('“This is a rubber.” Tick or cross?', ['✗ No, this is a bag.', '✓ Yes, this is a rubber.', '✗ No, this is a book.'], 1)]},
         {'title': '🖼️ Example', 'img': 'trousers', 'qs': [
             q('What are these?', ['shoes', 'socks', 'trousers'], 2),
             q('“These are shoes.” Tick or cross?', ['✗ No, these are trousers.', '✓ Yes, these are shoes.', '✗ No, these are hats.'], 0)]},
     ]},
    {'kind': 'mcq', 'id': 'p2', 'title': 'Post-reading Part 2', 'sub': 'Tranh phòng khách · 8 câu trắc nghiệm · có audio',
     'card': 'Tranh phòng khách Part 2 · 8 câu trắc nghiệm · có audio', 'rub': rub('🛋️', 'tranh phòng khách', 2),
     'secs': [
         {'title': '🖼️ Tranh Part 2 · Phần 1', 'img': 'r2-living-room', 'qs': [
             q('What is the girl playing?', ['the piano', 'the guitar', 'football'], 1),
             q('Where are the people?', ['in the garden', 'in the living room', 'in the kitchen'], 1),
             q('What has the man got?', ['a book', 'a cake', 'a ball'], 0),
             q('How many flowers are there on the table?', ['five', 'two', 'three'], 2)]},
         {'title': '🖼️ Tranh Part 2 · Phần 2', 'img': 'r2-living-room', 'qs': [
             q('Is the baby sleeping on the sofa?', ['Yes, he is.', "No, he isn't. He's smiling.", "No, he's eating."], 1),
             q('Where is the cat?', ['on the rug', 'under the table', 'by the window'], 2),
             q('Where is the clock?', ['between the window and the mirror', 'on the table', 'under the sofa'], 0),
             q('What colour is the rug?', ['red', 'green', 'blue'], 0)]},
     ]},
    {'kind': 'mcq', 'id': 'p3', 'title': 'Post-reading Part 3', 'sub': '5 đồ vật trong nhà Part 3 · 10 câu trắc nghiệm · có audio',
     'card': 'Spelling 5 đồ vật trong nhà · 10 câu trắc nghiệm · có audio',
     'rub': f'<p>🏠 Nhìn <b>hình đồ vật</b> của Reading Part 3 ({TESTNAME}). Câu 1: chọn từ <b>viết đúng chính tả</b>. Câu 2: trả lời câu hỏi về hình. 🔊 nghe câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>',
     'secs': [
         {'title': '💡 Hình 1', 'img': 'lamp', 'qs': [
             q('Which word is correct?', ['lamb', 'lamp', 'lapm'], 1),
             q('Where can you put a lamp?', ['on a table', 'in the water', 'in the sky'], 0)]},
         {'title': '🛋️ Hình 2', 'img': 'sofa', 'qs': [
             q('Which word is correct?', ['sofa', 'sopha', 'sofar'], 0),
             q('What do people do on a sofa?', ['swim', 'sit', 'cook'], 1)]},
         {'title': '🕰️ Hình 3', 'img': 'clock', 'qs': [
             q('Which word is correct?', ['clok', 'colck', 'clock'], 2),
             q('What does a clock tell you?', ['the time', 'the colour', 'the name'], 0)]},
         {'title': '🪞 Hình 4', 'img': 'mirror', 'qs': [
             q('Which word is correct?', ['miror', 'mirror', 'mirorr'], 1),
             q('What can you see in a mirror?', ['your face', 'a fish', 'a bus'], 0)]},
         {'title': '💻 Hình 5', 'img': 'computer', 'qs': [
             q('Which word is correct?', ['compuder', 'conputer', 'computer'], 2),
             q('Can you play games on a computer?', ["No, you can't.", 'Yes, you can.', "It's a food."], 1)]},
     ]},
    {'kind': 'mcq', 'id': 'p4', 'title': 'Post-reading Part 4', 'sub': 'Bài đọc “Tom’s cat” · 2 đoạn · 10 câu trắc nghiệm · có audio',
     'card': '“Tom’s cat” · 2 đoạn · 10 câu trắc nghiệm · có audio',
     'rub': f'<p>📖 Bài đọc <b>“Tom’s cat”</b> (Reading Part 4, {TESTNAME}) được chia thành <b>2 đoạn</b>. Từ {GREEN} là đáp án của đề. Đọc đoạn văn rồi chọn <b>A, B hoặc C</b>. 🔊 nghe đoạn văn, câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>',
     'secs': [
         {'title': '📖 Đoạn 1', 'img': 'r4-cat', 'alt': 'Tom’s cat – tranh Part 4',
          'text': "Tom's pet is a cat. It lives in the <b>house</b> with Tom and his family. It has a long tail and two green <b>eyes</b>.",
          'qs': [
              q("What is Tom's pet?", ['a dog', 'a cat', 'a mouse'], 1),
              q('Where does the cat live?', ['in the house', 'in the park', 'at school'], 0),
              q('Who does the cat live with?', ['Tom and his family', 'a teacher', 'a dog'], 0),
              q("What is the cat's tail like?", ['short', 'long', 'small'], 1),
              q("What colour are the cat's eyes?", ['blue', 'brown', 'green'], 2)]},
         {'title': '📖 Đoạn 2', 'img': 'r4-cat', 'alt': 'Tom’s cat – tranh Part 4',
          'text': 'In the morning, the cat plays on the <b>mat</b> on the floor in the living room with Tom. Its favourite toy is a <b>mouse</b>. It drinks its <b>milk</b> and eats its <b>food</b> in the garden.',
          'qs': [
              q('When does the cat play with Tom?', ['in the morning', 'in the evening', 'at night'], 0),
              q('Where does the cat play?', ['on the mat', 'on the bed', 'in the bath'], 0),
              q("What is the cat's favourite toy?", ['a ball', 'a kite', 'a mouse'], 2),
              q('What does the cat drink?', ['milk', 'lemonade', 'juice'], 0),
              q('Where does the cat eat its food?', ['in the kitchen', 'in the garden', 'in the bathroom'], 1)]},
     ]},
    {'kind': 'mcq', 'id': 'p5', 'title': 'Post-reading Part 5', 'sub': '3 tranh Part 5 · 12 câu trắc nghiệm · có audio',
     'card': '3 tranh sở thú Part 5 · 12 câu trắc nghiệm · có audio', 'rub': rub('🐒', '3 tranh sở thú', 5),
     'secs': [
         {'title': '🖼️ Tranh 1', 'img': 'r5-pic1', 'qs': [
             q('Where are the people?', ['at the zoo', 'at the beach', 'at school'], 0),
             q('Who is sitting on the green seat?', ['the girl', 'Mum', 'the baby'], 1),
             q('Where is one of the ice creams?', ['on the bag', 'in the water', 'on the tree'], 0),
             q('What is the girl eating?', ['a banana', 'an ice cream', 'a cake'], 1)]},
         {'title': '🖼️ Tranh 2', 'img': 'r5-pic2', 'qs': [
             q('How many monkeys are there?', ['one', 'two', 'three'], 1),
             q('Who is pointing at the black monkey?', ['the baby', 'Mum', 'the bird'], 0),
             q('What has the black monkey got?', ['a banana', 'a ball', 'a book'], 0),
             q('What colour is the bird?', ['red and yellow', 'black', 'blue'], 0)]},
         {'title': '🖼️ Tranh 3', 'img': 'r5-pic3', 'qs': [
             q('What is the girl giving to her brother?', ['an ice cream', 'a banana', 'a ball'], 1),
             q('What is the black monkey doing?', ['eating', 'sleeping', 'swimming'], 0),
             q('What is the black monkey eating?', ['a banana', 'an ice cream', 'an apple'], 1),
             q('Where is Mum sitting?', ['on the seat', 'in the tree', 'on the grass'], 0)]},
     ]},
]
