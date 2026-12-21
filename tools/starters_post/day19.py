"""Day 19 · Reading & Writing · Practice Tests Plus Starters Test 3 (post-reading)."""
import os
SB = os.environ.get('PLUS_SB', '/tmp/plus/sb.pdf')

DAY = 19
SKILL = 'Reading & Writing'
SHORT = 'Reading Plus Test 3'
SOURCE = 'Practice Tests Plus · Test 3 Reading & Writing'
TESTNAME = 'Plus Test 3'
CREDIT = 'Practice Tests Plus Starters (2nd ed) · Test 3 Reading & Writing'

V, P = 'vocab', 'pic'
CROPS = {
    'flower': (SB, 41, (131, 380, 291, 580), V),
    'telephone': (SB, 41, (121, 590, 341, 790), V),
    'ruler': (SB, 41, (141, 890, 311, 1060), V),
    'goats': (SB, 42, (112, 170, 412, 360), V),
    'apple': (SB, 42, (132, 380, 302, 580), V),
    'motorbike': (SB, 42, (112, 610, 342, 770), V),
    'lizards': (SB, 42, (132, 810, 362, 1010), V),
    'p2-orchard': (SB, 43, (73, 310, 845, 640), P),
    'chips': (SB, 44, (118, 328, 244, 440), V),
    'cake': (SB, 44, (118, 494, 246, 602), V),
    'meat': (SB, 44, (108, 628, 246, 726), V),
    'onion': (SB, 44, (108, 742, 246, 852), V),
    'banana': (SB, 44, (118, 878, 226, 992), V),
    'pineapple': (SB, 44, (118, 998, 202, 1102), V),
    'p4-parks': (SB, 45, (341, 360, 571, 530), V),
    'trees': (SB, 45, (131, 850, 261, 960), V),
    'birds': (SB, 45, (301, 850, 451, 950), V),
    'morning': (SB, 45, (481, 850, 601, 960), V),
    'chicken': (SB, 45, (141, 994, 241, 1100), V),
    'bikes': (SB, 45, (281, 990, 451, 1100), V),
    'shop': (SB, 45, (501, 990, 591, 1100), V),
    'children': (SB, 45, (627, 990, 801, 1100), V),
    'p5-pic1': (SB, 46, (72, 304, 836, 636), P),
    'p5-pic2': (SB, 47, (73, 170, 845, 504), P),
    'p5-pic3': (SB, 47, (73, 676, 845, 1012), P),
}

VOCAB = {
    'flower': {'img': 'flower', 'vi': 'bông hoa', 's': 'This is a flower.'},
    'telephone': {'img': 'telephone', 'vi': 'điện thoại', 's': 'This is a telephone, not a television.'},
    'ruler': {'img': 'ruler', 'vi': 'thước kẻ', 's': 'This is a ruler, not an eraser.'},
    'goats': {'img': 'goats', 'vi': 'những con dê', 's': 'These are goats.'},
    'apple': {'img': 'apple', 'vi': 'quả táo', 's': 'This is an apple, not a potato.'},
    'motorbike': {'img': 'motorbike', 'vi': 'xe máy', 's': 'This is a motorbike.'},
    'lizards': {'img': 'lizards', 'vi': 'những con thằn lằn', 's': 'These are lizards, not snakes.'},
    'chips': {'img': 'chips', 'vi': 'khoai tây chiên', 's': 'I like chips.'},
    'cake': {'img': 'cake', 'vi': 'bánh ngọt', 's': 'This is a birthday cake.'},
    'meat': {'img': 'meat', 'vi': 'thịt', 's': 'This is meat.'},
    'onion': {'img': 'onion', 'vi': 'củ hành', 's': 'This onion is purple.'},
    'banana': {'img': 'banana', 'vi': 'quả chuối', 's': 'A banana is yellow.'},
    'pineapple': {'img': 'pineapple', 'vi': 'quả dứa', 's': 'This is a pineapple.'},
    'trees': {'img': 'trees', 'vi': 'cây', 's': 'Parks are big with a lot of trees.'},
    'birds': {'img': 'birds', 'vi': 'những con chim', 's': 'In the trees there are a lot of birds.'},
    'morning': {'img': 'morning', 'vi': 'buổi sáng', 's': 'Parks open in the morning.'},
    'chicken': {'img': 'chicken', 'vi': 'con gà', 's': 'This is a chicken.'},
    'bikes': {'img': 'bikes', 'vi': 'xe đạp', 's': 'Children can ride bikes in parks.'},
    'shop': {'img': 'shop', 'vi': 'cửa hàng', 's': 'This is a shop.'},
    'children': {'img': 'children', 'vi': 'trẻ em', 's': 'Children can run and play in parks.'},
}
WORDS = list(VOCAB)


def q(text, opts, a):
    return {'q': text, 'o': opts, 'a': a}


TICK = '<p>🖼️ Nhìn <b>hình</b> của Reading Part 1 (Plus Test 3). Câu 1: chọn tên đúng của hình. Câu 2: câu trong đề <b>đúng ✓ hay sai ✗</b>? Nếu sai, chọn câu sửa đúng. 🔊 nghe câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>'

PAGES = [
    {'kind': 'flash', 'words': WORDS},
    {'kind': 'match', 'words': WORDS},
    {'kind': 'anagram', 'words': ['cake', 'meat', 'onion', 'banana', 'pineapple', 'ruler', 'goats', 'apple', 'shop', 'trees']},
    {'kind': 'mcq', 'id': 'p1', 'title': 'Post-reading Part 1', 'sub': '6 hình Part 1 · 12 câu trắc nghiệm · có audio',
     'card': 'Look and read · 6 hình · 12 câu trắc nghiệm · có audio', 'rub': TICK,
     'secs': [
         {'title': '🖼️ Hình 1', 'img': 'ruler', 'qs': [
             q('What is this?', ['an eraser', 'a ruler', 'a pencil'], 1),
             q('“This is an eraser.” Tick or cross?', ['✓ Yes, this is an eraser.', '✗ No, this is a pen.', '✗ No, this is a ruler.'], 2)]},
         {'title': '🖼️ Hình 2', 'img': 'goats', 'qs': [
             q('What are these?', ['goats', 'sheep', 'cows'], 0),
             q('“These are goats.” Tick or cross?', ['✓ Yes, these are goats.', '✗ No, these are horses.', '✗ No, these are dogs.'], 0)]},
         {'title': '🖼️ Hình 3', 'img': 'apple', 'qs': [
             q('What is this?', ['a potato', 'a tomato', 'an apple'], 2),
             q('“This is a potato.” Tick or cross?', ['✓ Yes, this is a potato.', '✗ No, this is an apple.', '✗ No, this is an orange.'], 1)]},
         {'title': '🖼️ Hình 4', 'img': 'motorbike', 'qs': [
             q('What is this?', ['a bike', 'a motorbike', 'a car'], 1),
             q('“This is a motorbike.” Tick or cross?', ['✓ Yes, this is a motorbike.', '✗ No, this is a lorry.', '✗ No, this is a bus.'], 0)]},
         {'title': '🖼️ Hình 5', 'img': 'lizards', 'qs': [
             q('What are these?', ['snakes', 'lizards', 'frogs'], 1),
             q('“These are snakes.” Tick or cross?', ['✓ Yes, these are snakes.', '✗ No, these are crocodiles.', '✗ No, these are lizards.'], 2)]},
         {'title': '🖼️ Example', 'img': 'telephone', 'qs': [
             q('What is this?', ['a television', 'a telephone', 'a radio'], 1),
             q('“This is a flower.” What colour is the flower in the example?', ['pink', 'blue', 'black'], 0)]},
     ]},
    {'kind': 'mcq', 'id': 'p2', 'title': 'Post-reading Part 2', 'sub': 'Tranh vườn cây · 8 câu trắc nghiệm · có audio',
     'card': 'Tranh vườn cây Part 2 · 8 câu trắc nghiệm · có audio',
     'rub': '<p>🌳 Nhìn <b>tranh vườn cây</b> của Reading Part 2 (Plus Test 3) và chọn <b>A, B hoặc C</b>. Chạm vào tranh để <b>phóng to</b>. 🔊 nghe câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>',
     'secs': [
         {'title': '🖼️ Tranh Part 2 · Phần 1', 'img': 'p2-orchard', 'qs': [
             q('How many orange trees are there?', ['two', 'three', 'four'], 0),
             q('Are the birds flying?', ['Yes, they are.', "No, they aren't.", 'They are swimming.'], 1),
             q('Has the boy got four oranges?', ['Yes, he has.', 'He has got four apples.', "No, he hasn't."], 2),
             q('What colour are the apples on the tree?', ['green', 'red', 'blue'], 1)]},
         {'title': '🖼️ Tranh Part 2 · Phần 2', 'img': 'p2-orchard', 'qs': [
             q('Where are the watermelons?', ['in a blue bag', 'on the tree', 'in a box'], 0),
             q('What is the lizard doing?', ['eating', 'running', 'sleeping'], 2),
             q('Where is the lizard sleeping?', ['on the ladder', 'under the pear tree', 'in the bag'], 1),
             q('What is the girl picking up?', ['an orange', 'an apple', 'a tomato'], 2)]},
     ]},
    {'kind': 'mcq', 'id': 'p3', 'title': 'Post-reading Part 3', 'sub': '5 món ăn Part 3 · 10 câu trắc nghiệm · có audio',
     'card': 'Spelling 5 món ăn · 10 câu trắc nghiệm · có audio',
     'rub': '<p>🍰 Nhìn <b>hình món ăn</b> của Reading Part 3 (Plus Test 3). Câu 1: chọn từ <b>viết đúng chính tả</b>. Câu 2: trả lời câu hỏi về hình. 🔊 nghe câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>',
     'secs': [
         {'title': '🍰 Hình 1', 'img': 'cake', 'qs': [
             q('Which word is correct?', ['caek', 'cake', 'ckae'], 1),
             q('Do we eat cake at a birthday party?', ['Yes, we do.', "No, we don't.", "It's a drink."], 0)]},
         {'title': '🍖 Hình 2', 'img': 'meat', 'qs': [
             q('Which word is correct?', ['meet', 'maet', 'meat'], 2),
             q('Is meat a fruit?', ['Yes, it is.', "No, it isn't.", "It's a drink."], 1)]},
         {'title': '🧅 Hình 3', 'img': 'onion', 'qs': [
             q('Which word is correct?', ['onion', 'onoin', 'oinon'], 0),
             q('What colour is this onion?', ['blue', 'green', 'purple'], 2)]},
         {'title': '🍌 Hình 4', 'img': 'banana', 'qs': [
             q('Which word is correct?', ['banan', 'banana', 'bananna'], 1),
             q('What colour is a banana?', ['yellow', 'red', 'blue'], 0)]},
         {'title': '🍍 Hình 5', 'img': 'pineapple', 'qs': [
             q('Which word is correct?', ['pinapple', 'pineaple', 'pineapple'], 2),
             q('Is a pineapple a fruit?', ["No, it isn't.", 'Yes, it is.', "It's an animal."], 1)]},
     ]},
    {'kind': 'mcq', 'id': 'p4', 'title': 'Post-reading Part 4', 'sub': 'Bài đọc “Parks” · 2 đoạn · 10 câu trắc nghiệm · có audio',
     'card': '“Parks” · 2 đoạn · 10 câu trắc nghiệm · có audio',
     'rub': '<p>📖 Bài đọc <b>“Parks”</b> (Reading Part 4, Plus Test 3) được chia thành <b>2 đoạn</b>. Từ <b style="background:#d4f5e6;color:#136b48;border-radius:6px;padding:0 4px">tô xanh</b> là đáp án của đề. Đọc đoạn văn rồi chọn <b>A, B hoặc C</b>. 🔊 nghe đoạn văn, câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>',
     'secs': [
         {'title': '📖 Đoạn 1', 'img': 'p4-parks', 'alt': 'Parks – tranh Part 4',
          'text': 'Parks are big with a lot of <b>trees</b> and <b>flowers</b>. Lots of parks have a playground. <b>Children</b> can run and play in parks. They can ride <b>bikes</b> and fly kites in parks.',
          'qs': [
              q('Are parks big or small?', ['big', 'small', 'very small'], 0),
              q('What have lots of parks got?', ['a zoo', 'a playground', 'a beach'], 1),
              q('Who can run and play in parks?', ['chickens', 'shops', 'children'], 2),
              q('What can children ride in parks?', ['bikes', 'horses', 'buses'], 0),
              q('What can children fly in parks?', ['planes', 'kites', 'birds'], 1)]},
         {'title': '📖 Đoạn 2', 'img': 'p4-parks', 'alt': 'Parks – tranh Part 4',
          'text': 'In the trees there are a lot of <b>birds</b> – black, blue and green. Many parks have water and ducks and children can give food to them. Parks open in the <b>morning</b> and close in the evening.',
          'qs': [
              q('What are in the trees?', ['fish', 'cats', 'birds'], 2),
              q('What colour are the birds?', ['black, blue and green', 'red and yellow', 'pink and white'], 0),
              q('What animals are in the water?', ['goats', 'ducks', 'horses'], 1),
              q('When do parks open?', ['in the morning', 'in the evening', 'at night'], 0),
              q('When do parks close?', ['in the morning', 'at lunchtime', 'in the evening'], 2)]},
     ]},
    {'kind': 'mcq', 'id': 'p5', 'title': 'Post-reading Part 5', 'sub': '3 tranh Part 5 · 12 câu trắc nghiệm · có audio',
     'card': '3 tranh Part 5 · 12 câu trắc nghiệm · có audio',
     'rub': '<p>🖼️ Nhìn <b>3 tranh</b> của Reading Part 5 (Plus Test 3) và chọn <b>A, B hoặc C</b>. Chạm vào tranh để <b>phóng to</b>. 🔊 nghe câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>',
     'secs': [
         {'title': '🖼️ Tranh 1', 'img': 'p5-pic1', 'qs': [
             q('What is the teacher wearing?', ['trousers', 'a skirt', 'a hat'], 1),
             q('How many children are there?', ['five', 'four', 'six'], 0),
             q('What is the boy with the red T-shirt doing?', ['kicking a ball', 'reading a book', 'riding a bike'], 0),
             q('Where are the children?', ['at the beach', 'in the park', 'at school'], 2)]},
         {'title': '🖼️ Tranh 2', 'img': 'p5-pic2', 'qs': [
             q('Who is holding the ball?', ['a boy', 'the teacher', 'a girl'], 1),
             q('What are the children looking at?', ['a bird', 'a kite', 'a plane'], 2),
             q('Where is the plane?', ['in the sky', 'on the ground', 'in the school'], 0),
             q('Where are the children standing?', ['in the classroom', 'in front of the school', 'in the park'], 1)]},
         {'title': '🖼️ Tranh 3', 'img': 'p5-pic3', 'qs': [
             q('Where are the children now?', ['in the garden', 'in the classroom', 'in the kitchen'], 1),
             q('What is the teacher doing?', ['pointing to the board', 'sleeping', 'eating'], 0),
             q('What is on the board?', ['animals', 'flowers', 'numbers'], 2),
             q('Who is standing?', ['the teacher', 'the children', 'a dog'], 0)]},
     ]},
]
