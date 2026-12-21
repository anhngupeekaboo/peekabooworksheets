"""Day 17 · Reading & Writing · Practice Tests Plus Starters Test 2 (post-reading)."""
import os
SB = os.environ.get('PLUS_SB', '/tmp/plus/sb.pdf')  # Practice_Tests_Plus_Starter_SB_2nd_ed.pdf

DAY = 17
SKILL = 'Reading & Writing'
SHORT = 'Reading Plus Test 2'
SOURCE = 'Practice Tests Plus · Test 2 Reading & Writing'
CREDIT = 'Practice Tests Plus Starters (2nd ed) · Test 2 Reading & Writing'

V = 'vocab'
P = 'pic'
CROPS = {
    'guitar': (SB, 26, (140, 385, 310, 555), V),
    'chair': (SB, 26, (160, 595, 295, 780), V),
    'sausages': (SB, 26, (120, 890, 330, 1045), V),
    'skirt': (SB, 27, (112, 182, 338, 352), V),
    'watches': (SB, 27, (118, 385, 332, 502), V),
    'windows': (SB, 27, (128, 525, 338, 742), V),
    'classroom': (SB, 27, (108, 764, 342, 956), V),
    'cow': (SB, 29, (105, 500, 238, 582), V),
    'snake': (SB, 29, (110, 612, 232, 728), V),
    'sheep': (SB, 29, (102, 748, 238, 852), V),
    'lizard': (SB, 29, (108, 872, 238, 988), V),
    'chicken': (SB, 29, (102, 1010, 238, 1112), V),
    'cat': (SB, 30, (338, 365, 570, 535), V),
    'houses': (SB, 30, (112, 850, 258, 960), V),
    'milk': (SB, 30, (328, 848, 410, 960), V),
    'apples': (SB, 30, (468, 848, 605, 960), V),
    'fish': (SB, 30, (112, 988, 280, 1100), V),
    'garden': (SB, 30, (312, 990, 422, 1098), V),
    'children': (SB, 30, (484, 990, 596, 1098), V),
    'mat': (SB, 30, (625, 1005, 800, 1085), V),
    'p2-beach': (SB, 28, (73, 316, 839, 638), P),
    'p5-pic1': (SB, 31, (71, 304, 839, 639), P),
    'p5-pic2': (SB, 32, (66, 166, 837, 502), P),
    'p5-pic3': (SB, 32, (66, 674, 837, 1011), P),
}

VOCAB = {
    'guitar': {'img': 'guitar', 'vi': 'đàn ghi-ta', 's': 'This is a guitar.'},
    'chair': {'img': 'chair', 'vi': 'cái ghế', 's': 'This is a chair, not a table.'},
    'sausages': {'img': 'sausages', 'vi': 'xúc xích', 's': 'These are sausages.'},
    'skirt': {'img': 'skirt', 'vi': 'chân váy', 's': 'This is a skirt, not a shirt.'},
    'watches': {'img': 'watches', 'vi': 'đồng hồ đeo tay', 's': 'These are watches, not radios.'},
    'windows': {'img': 'windows', 'vi': 'cửa sổ', 's': 'These are windows.'},
    'classroom': {'img': 'classroom', 'vi': 'lớp học', 's': 'This is a classroom, not a kitchen.'},
    'cow': {'img': 'cow', 'vi': 'con bò', 's': 'The cow is black and white.'},
    'snake': {'img': 'snake', 'vi': 'con rắn', 's': "A snake hasn't got legs."},
    'sheep': {'img': 'sheep', 'vi': 'con cừu', 's': 'The sheep is white.'},
    'lizard': {'img': 'lizard', 'vi': 'con thằn lằn', 's': 'The lizard is green.'},
    'chicken': {'img': 'chicken', 'vi': 'con gà', 's': 'A chicken has got two legs.'},
    'cat': {'img': 'cat', 'vi': 'con mèo', 's': "Cats don't like dogs!"},
    'houses': {'img': 'houses', 'vi': 'những ngôi nhà', 's': 'Cats live in houses.'},
    'milk': {'img': 'milk', 'vi': 'sữa', 's': 'Cats drink milk and water.'},
    'apples': {'img': 'apples', 'vi': 'quả táo', 's': 'These are red apples.'},
    'fish': {'img': 'fish', 'vi': 'cá', 's': 'Cats love fish.'},
    'garden': {'img': 'garden', 'vi': 'khu vườn', 's': 'Cats like playing in the garden.'},
    'children': {'img': 'children', 'vi': 'trẻ em', 's': 'Cats play with children.'},
    'mat': {'img': 'mat', 'vi': 'tấm thảm nhỏ', 's': 'Lots of cats sleep on a mat in the hall.'},
}
WORDS = list(VOCAB)


def q(text, opts, a):
    return {'q': text, 'o': opts, 'a': a}


PAGES = [
    {'kind': 'flash', 'words': WORDS},
    {'kind': 'match', 'words': WORDS},
    {'kind': 'anagram', 'words': ['cow', 'snake', 'sheep', 'lizard', 'chicken', 'skirt', 'guitar', 'garden', 'fish', 'mat']},
    {'kind': 'mcq', 'id': 'p1', 'title': 'Post-reading Part 1',
     'sub': '6 hình Part 1 · 12 câu trắc nghiệm · có audio',
     'card': 'Look and read · 6 hình · 12 câu trắc nghiệm · có audio',
     'rub': '<p>🖼️ Nhìn <b>hình</b> của Reading Part 1 (Plus Test 2). Câu 1: chọn tên đúng của hình. Câu 2: câu trong đề <b>đúng ✓ hay sai ✗</b>? Nếu sai, chọn câu sửa đúng. 🔊 nghe câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>',
     'secs': [
         {'title': '🖼️ Hình 1', 'img': 'sausages', 'qs': [
             q('What are these?', ['burgers', 'sausages', 'bananas'], 1),
             q('“These are sausages.” Tick or cross?', ['✓ Yes, these are sausages.', '✗ No, these are chips.', '✗ No, these are carrots.'], 0)]},
         {'title': '🖼️ Hình 2', 'img': 'skirt', 'qs': [
             q('What is this?', ['a skirt', 'a shirt', 'a dress'], 0),
             q('“This is a shirt.” Tick or cross?', ['✓ Yes, this is a shirt.', '✗ No, this is a skirt.', '✗ No, this is a hat.'], 1)]},
         {'title': '🖼️ Hình 3', 'img': 'watches', 'qs': [
             q('What are these?', ['radios', 'clocks', 'watches'], 2),
             q('“These are radios.” Tick or cross?', ['✓ Yes, these are radios.', '✗ No, these are phones.', '✗ No, these are watches.'], 2)]},
         {'title': '🖼️ Hình 4', 'img': 'windows', 'qs': [
             q('What are these?', ['doors', 'windows', 'pictures'], 1),
             q('“These are windows.” Tick or cross?', ['✓ Yes, these are windows.', '✗ No, these are doors.', '✗ No, these are walls.'], 0)]},
         {'title': '🖼️ Hình 5', 'img': 'classroom', 'qs': [
             q('What is this?', ['a kitchen', 'a bedroom', 'a classroom'], 2),
             q('“This is a kitchen.” Tick or cross?', ['✓ Yes, this is a kitchen.', '✗ No, this is a classroom.', '✗ No, this is a bathroom.'], 1)]},
         {'title': '🖼️ Example', 'img': 'chair', 'qs': [
             q('What is this?', ['a table', 'a desk', 'a chair'], 2),
             q('What colour is the chair?', ['blue', 'red', 'yellow'], 0)]},
     ]},
    {'kind': 'mcq', 'id': 'p2', 'title': 'Post-reading Part 2',
     'sub': 'Tranh bãi biển · 10 câu trắc nghiệm · có audio',
     'card': 'Tranh bãi biển Part 2 · 10 câu trắc nghiệm · có audio',
     'rub': '<p>🏖️ Nhìn <b>tranh bãi biển</b> của Reading Part 2 (Plus Test 2) và chọn <b>A, B hoặc C</b>. Chạm vào tranh để <b>phóng to</b>. 🔊 nghe câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>',
     'secs': [
         {'title': '🖼️ Tranh Part 2 · Phần 1', 'img': 'p2-beach', 'qs': [
             q('What colour is the boat?', ['green and red', 'brown and red', 'blue and yellow'], 1),
             q('Who is swimming in the water?', ['a boy', 'a woman', 'a monkey'], 0),
             q('What is the monkey doing?', ['fishing', 'sleeping', 'waving'], 2),
             q('Where is the man sleeping?', ['in the boat', 'under a tree', 'in the water'], 1),
             q('What is the woman doing?', ['reading a book', 'swimming', 'eating'], 0)]},
         {'title': '🖼️ Tranh Part 2 · Phần 2', 'img': 'p2-beach', 'qs': [
             q('What is the woman wearing?', ['jeans', 'trousers', 'a skirt'], 2),
             q('What is the boy on the beach doing?', ['running', 'playing in the sand', 'swimming'], 1),
             q('How many dogs can you see?', ['two', 'one', 'three'], 0),
             q('Where is the ball?', ['in the boat', 'in the water', 'on the beach'], 2),
             q('Who is under the umbrella?', ['the woman', 'the dog', 'the monkey'], 0)]},
     ]},
    {'kind': 'mcq', 'id': 'p3', 'title': 'Post-reading Part 3',
     'sub': '5 con vật Part 3 · 10 câu trắc nghiệm · có audio',
     'card': 'Spelling 5 con vật · 10 câu trắc nghiệm · có audio',
     'rub': '<p>🐄 Nhìn <b>hình con vật</b> của Reading Part 3 (Plus Test 2). Câu 1: chọn từ <b>viết đúng chính tả</b>. Câu 2: trả lời câu hỏi về hình. 🔊 nghe câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>',
     'secs': [
         {'title': '🐄 Hình 1', 'img': 'cow', 'qs': [
             q('Which word is correct?', ['woc', 'cow', 'ocw'], 1),
             q('What colour is this cow?', ['black and white', 'brown', 'orange'], 0)]},
         {'title': '🐍 Hình 2', 'img': 'snake', 'qs': [
             q('Which word is correct?', ['snake', 'snaek', 'ksane'], 0),
             q('Has a snake got legs?', ['Yes, it has.', 'Yes, it has four legs.', "No, it hasn't."], 2)]},
         {'title': '🐑 Hình 3', 'img': 'sheep', 'qs': [
             q('Which word is correct?', ['sheap', 'shepe', 'sheep'], 2),
             q('What colour is this sheep?', ['black', 'white', 'green'], 1)]},
         {'title': '🦎 Hình 4', 'img': 'lizard', 'qs': [
             q('Which word is correct?', ['lizard', 'lizzard', 'lizrad'], 0),
             q('What colour is the lizard?', ['pink', 'blue', 'green'], 2)]},
         {'title': '🐔 Hình 5', 'img': 'chicken', 'qs': [
             q('Which word is correct?', ['chiken', 'chicken', 'checkin'], 1),
             q('How many legs has a chicken got?', ['two', 'four', 'six'], 0)]},
     ]},
    {'kind': 'mcq', 'id': 'p4', 'title': 'Post-reading Part 4',
     'sub': 'Bài đọc “Cats” · 2 đoạn · 10 câu trắc nghiệm · có audio',
     'card': '“Cats” · 2 đoạn · 10 câu trắc nghiệm · có audio',
     'rub': '<p>📖 Bài đọc <b>“Cats”</b> (Reading Part 4, Plus Test 2) được chia thành <b>2 đoạn</b>. Từ <b style="background:#d4f5e6;color:#136b48;border-radius:6px;padding:0 4px">tô xanh</b> là đáp án của đề. Đọc đoạn văn rồi chọn <b>A, B hoặc C</b>. 🔊 nghe đoạn văn, câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>',
     'secs': [
         {'title': '📖 Đoạn 1', 'img': 'cat', 'alt': 'Cats – tranh Part 4',
          'text': 'Cats live in <b>houses</b> but they like playing in the <b>garden</b> with <b>children</b>. They can be many colours – black, white, brown, grey. They are not very big, they have four legs and a tail and they can run.',
          'qs': [
              q('Where do cats live?', ['in houses', 'in the sea', 'in trees'], 0),
              q('Where do cats like playing?', ['in the kitchen', 'in the garden', 'at school'], 1),
              q('Who do cats play with?', ['dogs', 'fish', 'children'], 2),
              q('What colour can a cat be?', ['grey', 'blue', 'green'], 0),
              q('How many legs has a cat got?', ['two', 'four', 'six'], 1)]},
         {'title': '📖 Đoạn 2', 'img': 'cat', 'alt': 'Cats – tranh Part 4',
          'text': "Lots of cats sleep on a <b>mat</b> in the hall. They drink <b>milk</b> and water and they love <b>fish</b>. Cats don't like dogs!",
          'qs': [
              q('Where do lots of cats sleep?', ['on a sofa', 'in a box', 'on a mat'], 2),
              q('Where is the mat?', ['in the hall', 'in the garden', 'in the bedroom'], 0),
              q('What do cats drink?', ['lemonade', 'milk and water', 'juice'], 1),
              q('What do cats love eating?', ['apples', 'cake', 'fish'], 2),
              q("What don't cats like?", ['dogs', 'children', 'milk'], 0)]},
     ]},
    {'kind': 'mcq', 'id': 'p5', 'title': 'Post-reading Part 5',
     'sub': '3 tranh Part 5 · 12 câu trắc nghiệm · có audio',
     'card': '3 tranh Part 5 · 12 câu trắc nghiệm · có audio',
     'rub': '<p>🖼️ Nhìn <b>3 tranh</b> của Reading Part 5 (Plus Test 2) và chọn <b>A, B hoặc C</b>. Chạm vào tranh để <b>phóng to</b>. 🔊 nghe câu hỏi và từng đáp án. Mỗi câu được chọn 2 lần.</p>',
     'secs': [
         {'title': '🖼️ Tranh 1', 'img': 'p5-pic1', 'qs': [
             q('How many people are there in the picture?', ['three', 'four', 'five'], 1),
             q('Where is the food?', ['next to the car', 'in the house', 'on the table'], 0),
             q('What are the children doing?', ['sleeping', 'eating', 'reading'], 2),
             q('Where is the dog?', ['in the car', 'under the car', 'in the house'], 0)]},
         {'title': '🖼️ Tranh 2', 'img': 'p5-pic2', 'qs': [
             q('Where are the children now?', ['in the car', 'in the water', 'in the house'], 1),
             q('Who has got the ball?', ['the boy', 'the mother', 'the dog'], 2),
             q('What colour is the ball?', ['orange', 'blue', 'green'], 0),
             q('What is the mother wearing?', ['jeans', 'a skirt', 'a dress'], 1)]},
         {'title': '🖼️ Tranh 3', 'img': 'p5-pic3', 'qs': [
             q('Where are the father and the dog sleeping?', ['on the mat', 'in the car', 'under a tree'], 2),
             q('What is the boy doing now?', ['eating a sausage', 'drinking water', 'sleeping'], 0),
             q('What is the girl doing?', ['sleeping', 'drinking', 'reading'], 1),
             q('Where is the food?', ['in the car', 'under the tree', 'on the mat'], 2)]},
     ]},
]
