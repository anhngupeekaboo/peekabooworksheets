"""Movers A: Day chữa bài về nhà + luyện đề Movers theo từ vựng, ngữ pháp của Unit (tự soạn, không lấy từ đề thi).
DAYS[day] = (unit, tên buổi, từ vựng cho thẻ, [bài]); bài = (tên, thẻ, ảnh Boo, dòng tóm tắt, hướng dẫn, khối (grf/g.js), {tên audio: [(giọng, câu, giây nghỉ)]})
Trong khối, audio ghi bằng tên trong bảng audio của bài đó."""

W1 = [('bag', 'something you carry your things in', 'cái túi, cái cặp'), ('camera', 'you take pictures with it', 'máy ảnh'), ('chair', 'you sit on it', 'cái ghế'),
      ('dad', 'your father', 'bố, ba'), ('photo', 'a picture you take with a camera', 'bức ảnh'), ('table', 'you put your plate on it when you eat', 'cái bàn'),
      ('twins', 'two brothers or sisters with the same birthday', 'cặp song sinh'), ('Chinese', 'from China', 'thuộc Trung Quốc, người Trung Quốc'), ('Mexican', 'from Mexico', 'thuộc Mexico, người Mexico'),
      ('Russian', 'from Russia', 'thuộc Nga, người Nga'), ('Spanish', 'from Spain', 'thuộc Tây Ban Nha, người Tây Ban Nha'), ('Turkish', 'from Turkey', 'thuộc Thổ Nhĩ Kỳ, người Thổ Nhĩ Kỳ'), ('American', 'from America', 'thuộc Mỹ, người Mỹ')]
HEAR = [('Chinese', 'China'), ('Spain', 'Spanish'), ('Turkey', 'Turkish'), ('Russian', 'Russia'), ('American', 'America'), ('Mexico', 'Mexican')]   # từ đúng đứng đầu
E = '<b>Example:</b> '

DAYS = {'3': (1, 'Homework check + Movers practice: Reading Part 2, Listening Part 1', W1, [
    ('Matching – Words and countries', 'Matching', 'pairs', 'Nối từ', 'Bấm từ trong khung rồi bấm ô trống đúng.', [
        {'t': 'match', 'h': 'Part 1. Match the pictures and the words', 'pairs': [['backpack', 'bag'], ['camera', 'camera'], ['chair', 'chair'], ['father', 'dad'], ['table', 'table'], ['twins', 'twins']]},
        {'t': 'match', 'txt': 1, 'h': 'Part 2. Where are they from?', 'pairs': [['She’s from China. She’s …', 'Chinese'], ['He’s from Mexico. He’s …', 'Mexican'], ['They’re from Russia. They’re …', 'Russian'], ['We’re from Spain. We’re …', 'Spanish'], ['I’m from Turkey. I’m …', 'Turkish'], ['You’re from America. You’re …', 'American']]},
    ], {}),
    ('Pronunciation – Listen and say', 'Pronunciation', 'speak', 'Luyện phát âm', 'Nghe và đọc to theo từng từ trước, sau đó làm Part 2 và Part 3.', [
        {'t': 'note', 'html': '<b>Part 1. Listen and repeat.</b> Nghe mỗi từ, đọc to theo trong lúc nghỉ. Đọc đủ âm cuối: photo<b>s</b>, twin<b>s</b>, Chine<b>se</b>, Spani<b>sh</b>, Turki<b>sh</b>.<br>bag · camera · chair · photos · table · twins · Chinese · Mexican · Russian · Spanish · Turkish · American', 'au': 'rep'},
        {'t': 'choice', 'h': 'Part 2. Listen. Which word do you hear?', 'items': [{'au': f'h{i}', 'o': list(p)} for i, p in enumerate(HEAR)]},
        {'t': 'choice', 'fix': 1, 'h': 'Part 3. How many syllables (tiếng) are there?', 'items': [
            {'au': 's0', 'q': '<b>Spanish</b>', 'o': ['2', '3', '4'], 'a': '2', 'x': 'Span-ish'}, {'au': 's1', 'q': '<b>photo</b>', 'o': ['2', '3', '4'], 'a': '2', 'x': 'pho-to'}, {'au': 's2', 'q': '<b>Mexican</b>', 'o': ['2', '3', '4'], 'a': '3', 'x': 'Mex-i-can'},
            {'au': 's3', 'q': '<b>American</b>', 'o': ['2', '3', '4'], 'a': '4', 'x': 'A-mer-i-can'}, {'au': 's4', 'q': '<b>Chinese</b>', 'o': ['2', '3', '4'], 'a': '2', 'x': 'Chi-nese'}]},
    ], {'rep': [('W', w + '.', 2.2) for w in 'bag camera chair photos table twins Chinese Mexican Russian Spanish Turkish American'.split()],
        **{f'h{i}': [('W', p[0] + '.', .3)] for i, p in enumerate(HEAR)}, **{f's{i}': [('W', w + '.', .3)] for i, w in enumerate(('Spanish', 'photo', 'Mexican', 'American', 'Chinese'))}}),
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
    ('Movers Listening Part 1 – The garden party', 'Listening Part 1', 'listen', 'Đề Movers · Listening Part 1', 'Nghe rồi chọn chữ cái của đúng người trong tranh cho mỗi tên. Có hai người không dùng đến.', [
        {'t': 'note', 'html': '<div style="overflow-x:auto;-webkit-overflow-scrolling:touch"><img src="{pics}garden-party-names.webp" alt="Tám người trong vườn trường, đánh dấu từ A đến H" style="display:block;width:100%;min-width:680px;border-radius:14px"></div><small>Trên điện thoại: vuốt ngang để xem hết tranh.</small><br>Listen and look. ' + E + 'Sally → <b>A</b> ✓'},
        {'t': 'bank', 'au': 'par', 'three': 1, 'words': list('BCDEFGH'), 'items': [{'q': f'<b>{n}</b> _', 'a': a} for n, a in (('Jack', 'C'), ('Daisy', 'G'), ('Peter', 'B'), ('Vicky', 'F'), ('Fred', 'H'))]},
    ], {'par': [
        ('N', 'Look at the picture. Listen and look. There is one example.', 1.2),
        ('M', 'Hello, Lily! Is this a photo of your school party?', .5), ('G', 'Yes, it is, Grandpa. We’re in the school garden.', .5), ('M', 'Who’s this girl with the camera?', .5), ('G', 'She’s taking a photo of a bird. That’s Sally. She’s American.', .5), ('M', 'What a nice pink dress!', 1.2),
        ('N', 'Can you see the letter A? Now you listen and choose the letters.', 1.5),
        ('N', 'One.', .6), ('M', 'And look at these two boys! They’ve got the same T-shirts.', .5), ('G', 'Yes. They’re twins, and they’re Chinese. One of them is Jack.', .5), ('M', 'Is he the boy with the kite?', .5), ('G', 'No, that’s his brother. Jack’s got a football.', 3),
        ('N', 'Two.', .6), ('G', 'Can you see Daisy? She’s my best friend.', .5), ('M', 'Is she sitting on a chair?', .5), ('G', 'No, she’s standing up. She’s got a big school bag.', .5), ('M', 'Oh, yes! It’s blue. Is she Spanish?', .5), ('G', 'No, she isn’t. She’s Mexican.', 3),
        ('N', 'Three.', .6), ('M', 'There’s a boy with brown hair here. Is he Peter?', .5), ('G', 'Which boy? There are two boys with brown hair.', .5), ('M', 'This one, with the glasses. He’s reading a book.', .5), ('G', 'That’s right. That’s Peter. He loves books!', 3),
        ('N', 'Four.', .6), ('M', 'And who’s that man next to the table? Is he your teacher?', .5), ('G', 'No, he’s Peter’s dad. My teacher is the woman in the purple sweater.', .5), ('M', 'Oh, she’s having a drink. What’s her name?', .5), ('G', 'It’s Vicky. She’s very funny!', 3),
        ('N', 'Five.', .6), ('G', 'Look at this small dog, Grandpa! It’s Fred’s dog.', .5), ('M', 'It’s lovely! And where’s Fred?', .5), ('G', 'He’s playing with it on the grass. He’s wearing a red cap.', .5), ('M', 'I can see him now. It’s a great party, Lily!', 1.5),
        ('N', 'Now listen again.', .3)]}),
])}
for d in DAYS.values():   # nghe hai lần như đề thi
    for b in d[3]:
        for k, L in b[6].items():
            if L[-1][1] == 'Now listen again.': i = next(i for i, x in enumerate(L) if x[1] == 'One.'); b[6][k] = L + L[i:-1] + [('N', 'That is the end of Part One.', .5)]
