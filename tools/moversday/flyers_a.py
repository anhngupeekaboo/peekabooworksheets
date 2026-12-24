"""Flyers A: Day chữa bài về nhà + luyện đề Flyers, Unit 1 đến Unit 8 (tự soạn, không lấy từ đề thi). Khuôn: parts.py"""
from parts import *
DAYS = {}; DRAW = 'Can you see the line? This is an example. Now you listen and draw lines.'; LOOK = 'Look at the picture. Listen and look. There is one example.'
F = 'Flyers'


def reply(a, b, intro, example, items, extra):
    """Flyers Reading Part 2: năm lượt nói, chọn câu trả lời trong khung"""
    return [{'t': 'note', 'html': f'{intro} What does <b>{b}</b> say?<br><br><b>Example:</b><br><b>{a}:</b> {example[0]}<br><b>{b}:</b> <b>{example[1]}</b> ✓'},
            {'t': 'bank', 'words': sorted([r for _, r in items] + extra), 'items': [{'q': f'<b>{a}:</b> {q}<br><b>{b}:</b><br>_', 'a': r} for q, r in items]}]


W = words("""
do gymnastics | do handstands and jumps on a mat | tập thể dục dụng cụ
go cycling | ride a bike for fun | đi đạp xe
go sailing | travel on the sea in a boat with a sail | đi thuyền buồm
go skating | move on ice in special boots | đi trượt băng
go snowboarding | go down a snowy mountain on a board | đi trượt ván tuyết
go surfing | stand on a board on the waves | đi lướt sóng
play badminton | hit a very light thing over a high net | chơi cầu lông
play hockey | hit a small hard ball with a long stick | chơi khúc côn cầu
play table tennis | hit a small white ball on a table | chơi bóng bàn
play volleyball | hit a big ball over a net with your hands | chơi bóng chuyền
racket | you need this to play tennis | cây vợt
bat | you need this to play baseball | gậy đánh bóng
stick | you need this to play hockey | cây gậy khúc côn cầu
usually | on most days, but not always | thường thường
twice | two times | hai lần""")
d, a = dictation("""
My cousin [usually] goes [skating] in the winter.
I play [volleyball] [twice] a week.
You need a [racket] and a light ball for this game.
She [never] goes [surfing] because she can’t swim.
How [often] do you do [gymnastics]?
We [always] wear helmets when we go [cycling].""")
DAYS['3'] = (1, 'Homework check + Flyers practice: Reading Part 2, Listening Part 1', W, [
    part('Matching – Sports and equipment', MATCH, defs(W)),
    part('Grammar – Adverbs of frequency · present simple', GRAM, mc("""
Emma _ badminton on Tuesdays. | plays | play | playing | Emma = she → plays
We _ in the sea. It’s too cold. | never swim | swim never | are never swim | trạng từ đứng trước động từ thường
Robert _ late for training. | is always | always is | always | trạng từ đứng sau be
How _ do you go sailing? | often | many | much | hỏi mức độ → How often
I go to the gym three _ a week. | times | time | twice | ba lần → three times
My brother _ like hockey. | doesn’t | don’t | isn’t | he → doesn’t
_ your sister do athletics? | Does | Do | Is | your sister = she → Does
We play football once _ week. | a | the | in | một lần một tuần → once a week
Harry _ goes skating. He hasn’t got any skates! | never | always | usually | không có giày trượt → never
She _ her bike to school every day. | rides | ride | riding | she → rides""")),
    part('A new sport', ('R', 2, F), reply('Katy', 'William', 'Katy is talking to her friend William about sport.', ('Hi, William! Where are you going with that big bag?', 'I’m going to the sports centre.'), [
        ('What do you do there?', 'I play table tennis with my cousin.'), ('How often do you go?', 'Twice a week, on Mondays and Thursdays.'), ('Is it a difficult game?', 'It is at first, but you learn quickly.'),
        ('Do I need to buy a bat?', 'No, you can borrow one of mine.'), ('Great! Can I come with you on Thursday?', 'Of course! Let’s meet here at five o’clock.')], ['Because my cousin is ill.', 'It’s bigger than my bag.'])),
    part('Dictation – Sport every week', DICT, d, a),
    part('At the sports centre', ('L', 1, F), [{'t': 'names', 'au': 'hal', 'img': 'm-scene-hall', 'alt': 'Tám người trong nhà thể thao', 'ex': ['Mr Stone', 6],
        'people': [[9, 22], [20, 37], [46.5, 37], [58, 34], [27.5, 64], [55.5, 68], [73, 46], [93, 45]], 'names': {'Holly': 7, 'David': 1, 'George': 3, 'Emma': 4, 'Sophia': None, 'Oliver': 5}}],
        {'hal': exam('One', LOOK, """
            W: What a big sports centre, Harry! Do you come here often?
            B: Yes, Mum, twice a week. That’s our teacher, Mr Stone.
            W: Is he the man in the red tracksuit?
            B: Yes. He’s always carrying lots of balls!""", DRAW, ["""
            W: Who’s that tall boy?
            B: Do you mean the one who’s jumping? That’s George. He usually plays volleyball after school.
            W: He’s really good.
            B: He’s the best player in our team.""", """
            B: Can you see Emma? She does gymnastics every day.
            W: Is she on the climbing wall?
            B: No, she never goes up there. She’s on the blue mat. Look, her feet are in the air!""", """
            W: Two of your friends are playing table tennis.
            B: Yes, I know the boy. That’s David. He’s wearing a purple T-shirt.
            W: Is he winning?
            B: No, he isn’t. He never wins!""", """
            W: And that girl near the door? Is she waiting for someone?
            B: Yes, that’s Holly. She’s got her hockey stick, but her game starts at six.
            W: I like her red hair.""", """
            B: Oh, and that’s my best friend, Oliver.
            W: Where?
            B: He’s sitting down. He’s putting on his sports shoes.
            W: The boy with glasses? He looks nice. Go and say hello, Harry!"""])}),
])

W = words("""
brush your hair | make your hair tidy | chải tóc
get dressed | put on your clothes | mặc quần áo
leave the house | go out of your home | rời khỏi nhà
tidy your room | put your things in the right place | dọn dẹp phòng
check your messages | look at your phone to see who wrote to you | kiểm tra tin nhắn
cereal | you eat this with milk for breakfast | ngũ cốc
honey | bees make this sweet food | mật ong
jam | you make this from fruit and sugar | mứt
toast | hot, brown bread | bánh mì nướng
yoghurt | a cold white food made from milk | sữa chua
pasta | a food from Italy | mì ống
cabbage | a big round green vegetable | bắp cải
hot chocolate | a sweet brown drink for a cold day | sô-cô-la nóng
at the moment | now | ngay lúc này
usually | on most days | thường thường""")
d, a = dictation("""
I [usually] have [cereal] for breakfast.
But today I’m having [toast] and [honey].
My brother is [tidying] his room at the [moment].
We [leave] the house at [quarter] to eight.
Mum doesn’t like [cabbage], but she loves [yoghurt].
Why are you [wearing] your coat? It isn’t [cold]!""", 'B')
DAYS['6'] = (2, 'Homework check + Flyers practice: Reading Part 3, Listening Part 2', W, [
    part('Matching – Daily routines and food', MATCH, defs(W)),
    part('Grammar – Present simple or present continuous', GRAM, mc("""
I usually _ toast for breakfast. | have | am having | has | thói quen → hiện tại đơn
Look! Dad _ pasta. | is making | makes | make | Look! → đang xảy ra
Be quiet! The baby _. | is sleeping | sleeps | sleep | đang xảy ra → is sleeping
We _ the house at eight every morning. | leave | are leaving | leaves | every morning → hiện tại đơn
She isn’t in her room. She _ a shower. | is having | has | have | ngay lúc này → is having
What _ you doing at the moment? | are | do | is | at the moment → are you doing
_ Michael always tidy his room? | Does | Is | Do | always → Does … tidy
I _ understand this question. Can you help me? | don’t | ’m not | doesn’t | understand không dùng tiếp diễn
They _ eating now. They’re watching TV. | aren’t | don’t | isn’t | now → aren’t eating
My cat _ fish every day. | eats | is eating | eat | every day → eats""")),
    part('Breakfast for everyone', ('R', 3, F), story_box('Read the story. Choose a word from the box', [
        'It’s Sunday morning. The Hill family usually get up at seven, but today is a <b>different</b> (example) day. It’s nine o’clock and Mum and Dad are still in bed. ‘They work very hard,’ says Helen. ‘Let’s make breakfast for them!’',
        'Helen’s brother, Richard, looks in the cupboard. He finds some bread and puts it in the toaster. ‘What do they usually [drink]?’ he asks. ‘Coffee,’ says Helen. ‘But I don’t know how to make it. Let’s make hot chocolate!’',
        'The kitchen is soon very [untidy]. There is milk on the floor and there is jam on the chairs. The cat is eating the butter! Then there’s a strange [smell]. ‘Oh no! The toast!’ shouts Richard. It’s black!',
        'At that moment, Mum and Dad come into the kitchen. They look at the floor, the chairs and the cat. Helen feels very [worried]. But Dad starts to laugh. ‘Black toast! My favourite!’ he says. Mum opens the [fridge]. ‘There’s some yoghurt and some fruit here,’ she says. ‘Sit down, everyone. After breakfast, we can all clean the kitchen together!’'],
        ['drink', 'untidy', 'smell', 'worried', 'fridge', 'leave', 'cabbage', 'early', 'empty'], 'Now choose the best name for the story', ['A funny family breakfast', 'Dad buys a new toaster', 'The cat that liked coffee'])),
    part('Dictation – Every day and today', DICT, d, a),
    part('The cooking club', ('L', 2, F), [{'t': 'note', 'html': '<b>Cooking club</b><br><br><b>Example:</b> Teacher: Mr <b>Baker</b>'},
        {'t': 'cloze', 'au': 'coo', 'text': ['Club is on: [Thursday|Thursdays]', 'Place: room [24|twenty-four|twenty four]', 'This week, making: [pasta]', 'Bring: an [apron]', 'Phone number: [558213|558 213|5 5 8 2 1 3]']}],
        {'coo': exam('Two', 'Listen and look. There is one example.', """
            G: Excuse me. Can I ask you about the cooking club?
            M: Yes, of course. I’m the teacher. My name’s Mr Baker.
            G: Mr Baker? That’s a good name for a cook!""", 'Now you listen and write.', ["""
            G: When is the club? Is it on Tuesdays?
            M: We usually meet on Tuesdays, but this year it’s on Thursdays.
            G: Thursdays. That’s good for me.""", """
            G: And where do you meet? In the school kitchen?
            M: No, they’re painting the kitchen at the moment. We’re using room twenty-four.
            G: Twenty-four. OK.""", """
            G: What are you cooking this week?
            M: Well, last week we made vegetable soup. This week we’re making pasta.
            G: Oh, I love pasta!""", """
            G: Do I need to bring any food?
            M: No, I buy all the food. But please bring an apron.
            G: How do you spell that?
            M: A, P, R, O, N. You wear it over your clothes.""", """
            G: Can my mum call you?
            M: Yes. My phone number is five, five, eight, two, one, three.
            G: Five, five, eight, two, one, three. Thank you!"""])}),
])

W = words("""
drums | you hit these with sticks | trống
keyboard | this is like a small piano, but it’s electric | đàn phím điện tử
piano | a big instrument with black and white keys | đàn piano
saxophone | a gold instrument, you blow into it | kèn saxophone
guitar | this usually has six strings | đàn ghi-ta
violin | you hold this under your chin to play it | đàn vĩ cầm
opera | a play where people sing the words | nhạc kịch, opera
pop | the music you often hear on the radio | nhạc pop
rock | loud music with guitars and drums | nhạc rock
band | a group of people who play music together | ban nhạc
concert | you go to this to hear music | buổi hòa nhạc
album | a group of songs by one singer or band | tập nhạc, album
songwriter | this person makes new songs | nhạc sĩ sáng tác
record | save music so that people can hear it again | thu âm
go on tour | travel and play concerts in different places | đi lưu diễn""")
d, a = dictation("""
My sister [enjoys] playing the [piano].
I don’t like [singing], but I love [dancing].
The [band] is [recording] a new album.
Dad hates [listening] to loud [rock] music.
Would you like to learn the [saxophone]?
They go on [tour] every [summer].""")
DAYS['9'] = (3, 'Homework check + Flyers practice: Reading Part 4, Listening Part 3', W, [
    part('Matching – Music', MATCH, defs(W)),
    part('Grammar – like, love, hate, enjoy + V-ing', GRAM, mc("""
I love _ to music in the car. | listening | listen | listens | love + V-ing
My brother hates _ up early. | getting | geting | gets | get → getting (gấp đôi t)
Do you enjoy _ the drums? | playing | play | to playing | enjoy + V-ing
She doesn’t like _ songs. | writing | writeing | write | write → writing (bỏ e)
Michael _ dancing. He never dances! | doesn’t like | don’t like | likes | he → doesn’t like
We don’t mind _ for the concert. | waiting | wait | waits | don’t mind + V-ing
What do you like _ after school? | doing | do | does | like + V-ing
My parents _ going to the opera. | love | loves | loving | my parents = they → love
_ your friends like singing? | Do | Does | Are | your friends = they → Do
He’s good at _ the guitar. | playing | play | plays | good at + V-ing""")),
    part('The piano', ('R', 4, F), gaps('The piano', [
        'The piano is one of _ most popular instruments in the world. A man called Bartolomeo Cristofori _ the first one in Italy more than 300 years ago.',
        'A piano has 88 keys. Most of them are white, and _ are black. When you press a key, a small hammer _ the strings inside and makes a sound. If you press the key hard, the sound is _ than when you press it softly.',
        'Many children _ learning the piano when they are six or seven. They usually have a lesson _ a week, but they need to practise every day. It isn’t always easy, _ it’s a great feeling when you can play your favourite song!',
        'Some people think that pianos are only _ old music. That’s wrong! You can play pop, rock and jazz _ the piano too.'],
        [('the', 'a', 'any'), ('made', 'make', 'making'), ('others', 'another', 'other'), ('hits', 'hit', 'hitting'), ('louder', 'loud', 'loudest'), ('start', 'starts', 'started'), ('once', 'one', 'first'), ('but', 'or', 'because'), ('for', 'at', 'of'), ('on', 'in', 'to')])),
    part('Dictation – The music we like', DICT, d, a),
    part('The school concert', ('L', 3, F), letters('mus', 'Emma is showing her uncle a photo of the school concert. What does each person play or use? Listen and choose the letter.', ['m-music-' + x for x in 'violin piano drums microphone trumpet keyboard saxophone guitar'.split()],
        {'Emma': 'm-music-violin'}, {'Robert': 'm-music-drums', 'Sarah': 'm-music-microphone', 'Miss Swan': 'm-music-piano', 'Michael': 'm-music-saxophone', 'Betty': 'm-music-guitar'}),
        {'mus': exam('Three', 'Listen and look. There is one example.', """
            M: Is this a photo of your school concert, Emma?
            G: Yes, Uncle David. I was very nervous!
            M: What do you play? The guitar?
            G: No, I play the violin. I love playing it, but it’s very difficult.""", 'Can you see the letter for Emma? Now you listen and choose the letters.', ["""
            M: Who’s this boy with red hair?
            G: That’s Robert. He wanted to play the trumpet, but he didn’t like it.
            M: So what does he play now?
            G: The drums! He loves making a lot of noise.""", """
            M: And this girl at the front? Does she play the keyboard?
            G: Sarah? No, she doesn’t enjoy playing instruments. But she’s got a beautiful voice.
            M: So she’s the singer.
            G: Yes. She’s holding the microphone.""", """
            G: This is our music teacher, Miss Swan. She can play everything!
            M: Even the saxophone?
            G: Yes! But at the concert she played the big black piano.""", """
            M: Who’s this tall boy at the back?
            G: That’s Michael. He’s Miss Swan’s son.
            M: Does he play the piano too?
            G: No, he hates playing the piano! He plays the saxophone. It’s gold and it’s very heavy.""", """
            M: And your friend Betty? Was she in the concert?
            G: Yes, she’s sitting next to me in the photo.
            M: Does she play the violin like you?
            G: She likes listening to the violin, but she plays the guitar. She writes songs too!"""])}),
])

W = words("""
awesome | very, very good | tuyệt vời
perfect | with nothing wrong | hoàn hảo
interested | you want to know more about something | quan tâm, hứng thú
nervous | a little afraid before a test or a concert | lo lắng, hồi hộp
upset | sad because something bad happened | buồn bực
angry | how you feel when someone breaks your phone | tức giận
tired | you need to sleep | mệt
excited | very happy because something good is going to happen | háo hức
bored | you have nothing interesting to do | chán
surprised | how you feel when you didn’t know about your party | ngạc nhiên
helicopter | this flies and it hasn’t got wings | máy bay trực thăng
driver | this person sits in the front of a taxi or a bus | tài xế
expensive | you need a lot of money to buy this | đắt
history | things that happened a long time ago | lịch sử
foggy | the weather when you can’t see very far | có sương mù""")
d, a = dictation("""
Yesterday [was] an [awesome] day!
We were very [excited] because it was our first [helicopter] ride.
My little sister was a bit [nervous].
The [driver] wasn’t [angry]. He was very kind.
The food was [perfect], but it was [expensive].
[Were] you [tired] after the trip? Yes, we were.""", 'B')
DAYS['12'] = (4, 'Homework check + Flyers practice: Reading Part 5, Listening Part 4', W, [
    part('Matching – Adjectives and emotions', MATCH, defs(W)),
    part('Grammar – was, were', GRAM, mc("""
The museum _ very interesting. | was | were | are | the museum = it → was
We _ at home last night. We were at a concert. | weren’t | wasn’t | aren’t | we → weren’t
_ you nervous before the test? | Were | Was | Did | you → Were
A: Was the film good? B: Yes, it _. | was | were | is | Yes, it was.
There _ a talk about history. | was | were | are | a talk số ít → was
There _ lots of photos to buy. | were | was | is | lots of photos → were
Why _ Emma upset yesterday? | was | were | is | Emma = she → was
My shoes _ dirty after the walk. | were | was | is | my shoes số nhiều → were
Where _ you at six o’clock? | were | was | are | you → were
The tickets _ expensive. They were only two pounds. | weren’t | wasn’t | aren’t | rẻ → weren’t""")),
    part('The best day of the holidays', ('R', 5, F), finish('Harry’s special day', [
        'Last Saturday was Harry’s eleventh birthday. In the morning, he was a bit upset. There weren’t any presents on the table and there weren’t any cards. His parents were very quiet. ‘Get in the car, please, Harry,’ said Dad. ‘Where are we going?’ asked Harry. ‘To the dentist,’ said Mum.',
        'Harry was angry. The dentist, on his birthday! But after half an hour, the car stopped in a big field. In the middle of the field, there was a red helicopter! A woman in a blue jacket was next to it. ‘Happy birthday, Harry!’ she said. ‘I’m Sarah, and I’m your pilot today.’',
        'Harry was so surprised that he couldn’t speak. At first, he was nervous because the helicopter was very noisy. But soon they were high above the river, the castle and the forest. The people on the ground were like ants! ‘This is awesome!’ shouted Harry.',
        'They were in the air for twenty minutes. When they were on the ground again, Harry’s grandparents and all his friends were there, with a big chocolate cake. ‘Was it a good visit to the dentist?’ laughed Dad. ‘It was perfect!’ said Harry.'],
        'Harry was <b>eleven</b> years old last Saturday.', [
        ('In the morning, Harry was _ because there weren’t any presents or cards.', 'upset|a bit upset'), ('Mum said that they were going to the _ .', 'dentist'), ('Harry saw a _ in the middle of a field.', 'red helicopter|helicopter'),
        ('Sarah’s job was to be Harry’s _ .', 'pilot'), ('Harry was _ at first because the helicopter was noisy.', 'nervous'), ('They were in the air for _ .', 'twenty minutes|20 minutes'), ('There was a big _ for Harry when he was on the ground again.', 'chocolate cake|cake')])),
    part('Dictation – How was your day?', DICT, d, a),
    part('The activity day', ('L', 4, F), [{'t': 'choice', 'au': 'act', 'one': 1, 'items': [
        {'q': 'What was Katy’s favourite thing at the activity day?', 'o': [{'p': 'm-fl12-motorboat'}, {'p': 'm-fl12-helicopter'}, {'p': 'm-fl12-sportscar'}]},
        {'q': 'What was the weather like in the morning?', 'o': [{'p': 'm-fl12-foggy'}, {'p': 'm-fl12-sunny'}, {'p': 'm-fl12-snowy'}]},
        {'q': 'How was Harry after the race?', 'o': [{'p': 'm-fl12-happy'}, {'p': 'm-fl12-tired'}, {'p': 'm-fl12-angry'}]},
        {'q': 'What was for lunch?', 'o': [{'p': 'm-fl12-pasta'}, {'p': 'm-fl12-pizza'}, {'p': 'm-fl12-salad'}]},
        {'q': 'Where was Dad’s phone?', 'o': [{'p': 'm-fl12-phoneseat'}, {'p': 'm-fl12-phonetable'}, {'p': 'm-fl12-phonebag'}]}]}],
        {'act': exam('Four', 'Listen and choose the right picture.', '', '', ["""
            N: What was Katy’s favourite thing at the activity day?
            M: How was the activity day, Katy? Was the helicopter exciting?
            G: The helicopter was great, and there was a very fast car too. But the best thing was the boat!
            M: The boat? Were you scared?
            G: No, it was awesome!""", """
            N: What was the weather like in the morning?
            M: Was it sunny there?
            G: It was in the afternoon. But in the morning we couldn’t see anything!
            M: Why? Was there snow?
            G: No, it was really foggy.""", """
            N: How was Harry after the race?
            M: Was your brother in the running race?
            G: Yes, he was, but he wasn’t the winner.
            M: Oh dear. Was he angry?
            G: No! He was second, so he was very happy. And he wasn’t tired!""", """
            N: What was for lunch?
            M: Were you hungry at lunchtime?
            G: Yes, very! There was pizza for the teachers, but it wasn’t for us.
            M: So what was there for the children? Salad?
            G: No, there was pasta with tomatoes. It was delicious.""", """
            N: Where was Dad’s phone?
            G: Why weren’t you on the phone when I called you, Dad?
            M: Sorry, Katy. I couldn’t find it. It wasn’t in my bag.
            G: Was it on the table at the café?
            M: No, it wasn’t. It was in the car, under the seat!"""])}),
])

W = words("""
castle | a strong old building where kings and queens lived | lâu đài
stairs | you walk up these to go to the next floor | cầu thang
statue | a person or an animal made of stone | tượng
bridge | you go over a river on this | cây cầu
midnight | twelve o’clock at night | nửa đêm
bakery | a shop where you buy bread | tiệm bánh mì
stone | a very hard thing that people use to build castles | đá
wood | this comes from trees | gỗ
fire | this is hot and red, and it burns things | lửa, đám cháy
king | the most important man in some countries | vua
century | a hundred years | thế kỷ
travel | go from one place to another | đi, du lịch
decide | choose what you want to do | quyết định
climb | go up a wall or a mountain | leo, trèo
die | stop living | chết, qua đời""")
d, a = dictation("""
The museum [opened] on 4th [July].
My grandfather was born in [1950].
The old [castle] is made of [stone].
The fire [started] at [midnight] in a small bakery.
People [travelled] by horse in the last [century].
We [climbed] two hundred [stairs]!""", 'W')
DAYS['18'] = (5, 'Homework check + Flyers practice: Reading Part 2, Listening Part 1', W, [
    part('Matching – History and buildings', MATCH, defs(W)),
    part('Grammar – in, on, at with dates · past simple', GRAM, mc("""
The castle opened _ 1850. | in | on | at | in + năm
We visited the museum _ 5th May. | on | in | at | on + ngày cụ thể
My birthday is _ August. | in | on | at | in + tháng
The fire started _ midnight. | at | in | on | at + giờ, midnight
There’s a concert _ Saturday. | on | at | in | on + thứ
Yesterday we _ up to the top of the tower. | climbed | climb | climbing | Yesterday → quá khứ
The king _ in this castle for ten years. | lived | live | lives | quá khứ → lived
Many people _ to London by train last summer. | travelled | travel | travels | last summer → quá khứ
They _ to build a new bridge in 1990. | decided | decide | deciding | in 1990 → quá khứ
It’s cold here _ winter. | in | on | at | in + mùa""")),
    part('A visit to the castle', ('R', 2, F), reply('Helen', 'Richard', 'Helen is talking to her friend Richard about his weekend.', ('Hi, Richard! Did you have a good weekend?', 'Yes, thanks. I visited an old castle.'), [
        ('That sounds interesting! Who did you go with?', 'My parents and my little brother.'), ('How old is the castle?', 'Seven hundred years old, I think.'), ('Was there a lot to see?', 'Yes! There were statues, paintings and old swords.'),
        ('Did you climb to the top?', 'Yes, and my legs were really tired after that.'), ('When is it open? I’d like to go too.', 'Every day, from ten until five.')], ['No, it didn’t. It was made of wood.', 'I went there by bus.'])),
    part('Dictation – A long time ago', DICT, d, a),
    part('In front of the castle', ('L', 1, F), [{'t': 'names', 'au': 'cas', 'img': 'm-scene-castle', 'alt': 'Tám người trước lâu đài', 'ex': ['Mr Fox', 2],
        'people': [[10, 30], [40.5, 46], [26, 46], [87, 49], [7.5, 61], [21, 79], [72, 49], [85, 76]], 'names': {'Michael': 0, 'Betty': 1, 'Frank': 6, 'Sarah': 3, 'William': 4, 'Robert': None}}],
        {'cas': exam('One', LOOK, """
            M: Did you enjoy your visit to the castle, Holly?
            G: Yes, Grandpa. We travelled there by coach on Monday. Look at this photo!
            M: Who’s the man in the long blue coat?
            G: That’s Mr Fox. He was our guide. He knows everything about the castle.""", DRAW, ["""
            M: Who’s this girl on the grass? She’s got lovely long black hair.
            G: That’s Betty. She wanted to draw the statue.
            M: Was her picture good?
            G: Yes, she’s the best artist in our class.""", """
            G: Can you see Michael? He never walks. He always runs!
            M: There’s a boy who’s running up the stairs. Is that him?
            G: Yes. He’s wearing his yellow raincoat, but it didn’t rain.""", """
            M: And this girl is buying something.
            G: Yes, that’s Sarah. She wanted a postcard for her grandmother.
            M: I like her red hat.""", """
            M: Look at this boy! He thinks he’s a knight.
            G: That’s William. He’s got a toy sword.
            M: Did he buy it at the castle?
            G: No, it’s his brother’s.""", """
            G: And that’s Frank. He took a lot of photos.
            M: Is he standing next to the old man?
            G: No, he’s standing in front of the king on the horse. He’s got glasses.
            M: Oh yes, I see. He’s holding his camera."""])}),
])

W = words("""
artist | this person paints pictures | họa sĩ, nghệ sĩ
dentist | this person looks after your teeth | nha sĩ
farmer | this person has cows, sheep and fields | nông dân
manager | this person tells other people at work what to do | quản lý
model | this person wears new clothes for photos | người mẫu
nurse | this person helps doctors in a hospital | y tá
police officer | this person catches bad people | cảnh sát
cook | this person makes food in a restaurant | đầu bếp
customer | this person buys things in a shop | khách hàng
boss | your manager at work | sếp
office | people work at desks in this place | văn phòng
earn | get money for your work | kiếm tiền
uniform | special clothes for school or work | đồng phục
job | the work you do for money | công việc
hard | difficult, not easy | vất vả, khó""")
d, a = dictation("""
What [did] your grandfather [do]? He was a farmer.
He [didn’t] work in an [office].
Did you [want] to be a [dentist] when you were young?
The [customers] weren’t happy because the soup was [cold].
She didn’t [earn] much [money] in her first job.
Why did the [police] officer [stop] the car?""")
DAYS['21'] = (6, 'Homework check + Flyers practice: Reading Part 3, Listening Part 2', W, [
    part('Matching – Jobs and work', MATCH, defs(W)),
    part('Grammar – Past simple: negative and questions', GRAM, mc("""
I _ go to work yesterday. | didn’t | don’t | wasn’t | yesterday → didn’t + động từ
She didn’t _ her uniform. | wear | wore | wears | didn’t + động từ nguyên mẫu
_ you work last weekend? | Did | Do | Were | last weekend → Did
Where did he _ his money? | earn | earned | earns | did + chủ ngữ + động từ nguyên mẫu
A: Did they like the job? B: No, they _. | didn’t | don’t | weren’t | No, they didn’t.
What time _ the shop close last night? | did | does | was | last night → did
My uncle _ a farmer. He was a cook. | wasn’t | didn’t | weren’t | trước danh từ dùng was not
Did the manager _ to you? | talk | talked | talking | Did … talk
We _ any customers this morning. | didn’t have | didn’t had | haven’t | didn’t + have
Why _ you phone me yesterday? I waited for you! | didn’t | don’t | weren’t | yesterday → didn’t""")),
    part('Uncle George’s first job', ('R', 3, F), story_box('Read the story. Choose a word from the box', [
        'My uncle George is a famous cook now, and his restaurant is always <b>full</b> (example). But his first job wasn’t easy! When he was eighteen, he started work in the kitchen of a big hotel. He didn’t cook anything. He only washed the [plates], and there were hundreds of them!',
        'One evening, the hotel cook didn’t come to work because he was [ill]. The manager was very worried. ‘There are fifty [customers] in the restaurant and we haven’t got a cook!’ she said. ‘I can try,’ said George in a quiet voice.',
        'He didn’t have much time, so he decided to make his grandmother’s vegetable soup. He was very nervous, and he made a [mistake]. He didn’t put salt in the soup. He put sugar in it! But the people in the restaurant loved it. ‘This soup is [wonderful]!’ said an old man. ‘It’s so different!’',
        'The next day, George had a new job. And today, you can still eat sweet vegetable soup in Uncle George’s restaurant!'],
        ['plates', 'ill', 'customers', 'mistake', 'wonderful', 'uniform', 'office', 'hungry', 'dentist'], 'Now choose the best name for the story', ['The soup that changed George’s life', 'The hotel with no customers', 'Grandmother’s first job'])),
    part('Dictation – People at work', DICT, d, a),
    part('My grandmother’s job', ('L', 2, F), [{'t': 'note', 'html': '<b>My grandmother’s first job</b><br><br><b>Example:</b> Job: <b>nurse</b>'},
        {'t': 'cloze', 'au': 'gra', 'text': ['Started work in: [1975]', 'Name of hospital: [Castle] Hospital', 'Colour of uniform: [blue]', 'Went to work by: [bicycle|bike]', 'Finished work at: [7.30|7:30|half past seven|seven thirty]']}],
        {'gra': exam('Two', 'Listen and look. There is one example.', """
            B: Grandma, can I ask you some questions? It’s for my homework.
            W: Of course, Oliver.
            B: What was your first job? Were you a teacher?
            W: No, I wasn’t. I was a nurse.""", 'Now you listen and write.', ["""
            B: When did you start work?
            W: Let me think. I started in nineteen seventy-five.
            B: Nineteen seventy-five! That was a long time ago.""", """
            B: Where did you work? In London?
            W: No, I didn’t work in London. I worked at Castle Hospital, near here.
            B: Is that castle, C, A, S, T, L, E?
            W: Yes, that’s right.""", """
            B: Did you wear a white uniform?
            W: No, the doctors wore white. The nurses had blue uniforms.
            B: Blue? That’s my favourite colour.""", """
            B: Did you go to work by bus?
            W: I didn’t like the bus. I went by bicycle every day!
            B: By bicycle? Even in the winter?
            W: Yes, even in the snow!""", """
            B: And what time did you finish work?
            W: Well, I started at seven o’clock in the morning, and I finished at half past seven in the evening.
            B: Half past seven? That was a very long day, Grandma!"""])}),
])

W = words("""
coach | a big bus for long trips | xe khách
ferry | a big boat that carries people and cars | phà
flight | a trip in a plane | chuyến bay
ticket | you need this to travel by train or plane | vé
passport | you show this when you go to another country | hộ chiếu
suitcase | you put your clothes in this when you travel | va li
tourist | this person visits a place on holiday | khách du lịch
tour guide | this person shows you interesting places | hướng dẫn viên du lịch
map | you look at this when you are lost | bản đồ
desert | a hot, dry place with a lot of sand | sa mạc
postcard | you write on this and send it from your holiday | bưu thiếp
station | trains and buses stop here | nhà ga, bến xe
take photos | use a camera | chụp ảnh
went | the past of ‘go’ | đã đi
bought | the past of ‘buy’ | đã mua""")
d, a = dictation("""
We [went] to Italy by [plane].
Our [flight] left at ten past [six].
I [saw] a camel in the [desert].
My dad [lost] his [passport] at the station.
The tour [guide] told us about the old [castle].
We [bought] some [postcards] and sent them to our friends.""", 'B')
DAYS['24'] = (7, 'Homework check + Flyers practice: Reading Part 4, Listening Part 3', W, [
    part('Matching – Holidays and travel', MATCH, defs(W)),
    part('Grammar – Past simple: irregular verbs', GRAM, mc("""
We _ to the beach last summer. | went | goed | go | go → went
I _ a lot of photos on holiday. | took | taked | take | take → took
She _ a new suitcase yesterday. | bought | buyed | buys | buy → bought
They _ dolphins from the ferry. | saw | seed | see | see → saw
Dad _ the car to the mountains. | drove | drived | drive | drive → drove
We _ in a tent for two nights. | slept | sleeped | sleep | sleep → slept
Did you _ your grandparents a postcard? | send | sent | sends | Did … + động từ nguyên mẫu
He didn’t _ his passport. | find | found | finds | didn’t + động từ nguyên mẫu
I _ pizza every day in Italy! | ate | eated | eat | eat → ate
Our plane _ at midnight. | left | leaved | leave | leave → left""")),
    part('The first trip to the South Pole', ('R', 4, F), gaps('The first trip to the South Pole', [
        'The South Pole is one of _ coldest places in the world. For a long time, nobody _ there. There were no roads, no trees and no towns, only snow and ice.',
        'In 1910, Roald Amundsen, a man _ Norway, decided to go there. He _ four other men and more than fifty dogs with him. The dogs were very strong and _ pulled the food and the tents across the snow.',
        'Every day the men travelled for many kilometres. _ night, they slept in small tents. The wind was very strong and it was _ than minus 20 degrees!',
        'On 14th December 1911, they _ at the South Pole. They were very tired, _ they were very happy. They put a flag in the snow and _ some photos. Then they began the long trip home.'],
        [('the', 'a', 'some'), ('went', 'go', 'gone'), ('from', 'of', 'at'), ('took', 'take', 'takes'), ('they', 'them', 'their'), ('At', 'On', 'In'), ('colder', 'cold', 'coldest'), ('arrived', 'arrive', 'arriving'), ('but', 'or', 'because'), ('took', 'taked', 'takes')])),
    part('Dictation – On holiday', DICT, d, a),
    part('Where did they go?', ('L', 3, F), letters('hol', 'Sarah is telling Mr Lake about her friends’ holidays. Which picture is right for each person? Listen and choose the letter.', ['m-holiday-' + x for x in 'camels city plane tent ferry bikes castle train'.split()],
        {'Sarah': 'm-holiday-tent'}, {'David': 'm-holiday-ferry', 'Emma': 'm-holiday-camels', 'Richard': 'm-holiday-train', 'Holly': 'm-holiday-city', 'Oliver': 'm-holiday-bikes'}),
        {'hol': exam('Three', 'Listen and look. There is one example.', """
            M: Hello, Sarah! Where did you go for your holiday?
            G: We went to a lake, Mr Lake! We slept in an orange tent and we made a fire every evening.
            M: That sounds lovely.""", 'Can you see the letter for Sarah? Now you listen and choose the letters.', ["""
            M: Did your friend David go away too?
            G: Yes, he went to an island with his grandparents.
            M: Did they fly there?
            G: No, his grandmother doesn’t like planes. They went by ferry. He saw dolphins from the boat!""", """
            M: And what about Emma?
            G: She had a very hot holiday! There weren’t any trees or rivers, only sand.
            M: Was she at the beach?
            G: No, she was in the desert. She rode a camel!""", """
            G: Richard went to the forest with his dad.
            M: Did they go by bike?
            G: No, they didn’t. They went on an old green train. It was very slow, but he loved it.""", """
            M: Did Holly stay at home?
            G: No, she went to a big city. She bought lots of clothes there.
            M: Did she visit a castle?
            G: No, but she saw some very tall buildings, and she rode in a yellow taxi.""", """
            M: And your brother, Oliver? Did he go with you?
            G: No, he went on holiday with his friend. They rode their bikes next to a long river.
            M: Were they tired?
            G: Yes! They rode a hundred kilometres in three days."""])}),
])

W = words("""
armchair | a big, soft chair for one person | ghế bành
blanket | this keeps you warm in bed | cái chăn
bookshelf | you put your books on this | kệ sách
chest of drawers | you keep T-shirts and socks in this | tủ ngăn kéo
cupboard | this has doors and you keep things in it | tủ
curtains | you close these at night in front of the window | rèm cửa
mirror | you can see your face in this | cái gương
paint pictures | make art with lots of colours | vẽ tranh màu
play the drums | make music with two sticks | chơi trống
read magazines | look at these for stories and photos every week | đọc tạp chí
write a diary | put the story of your day in a book | viết nhật ký
neighbour | this person lives next to you | hàng xóm
someone | a person, but you don’t say who | ai đó
nothing | not one thing | không có gì
everywhere | in all places | khắp mọi nơi""")
d, a = dictation("""
There’s [someone] behind the [curtains]!
I looked [everywhere], but I couldn’t find my [diary].
Is there [anything] in the [cupboard]?
[Everyone] in my family likes [painting].
There was [nothing] on the [bookshelf].
Our [neighbour] gave us an old [armchair].""")
DAYS['27'] = (8, 'Homework check + Flyers practice: Reading Part 5, Listening Part 4', W, [
    part('Matching – Furniture and free time', MATCH, defs(W)),
    part('Grammar – someone, anything, nowhere, everyone …', GRAM, mc("""
_ is knocking at the door. | Someone | Anyone | Something | có người gõ cửa → Someone
I’m hungry. Is there _ to eat? | anything | nothing | anyone | câu hỏi về vật → anything
There was _ at home. The house was empty. | no one | anyone | someone | nhà trống → no one
I didn’t see _ in the garden. | anyone | no one | someone | didn’t + anyone
_ loves ice cream! | Everyone | Anything | Everywhere | tất cả mọi người → Everyone
My keys aren’t _ in this room. | anywhere | nowhere | somewhere | aren’t + anywhere
There’s _ in my shoe. Ouch! | something | anything | someone | có vật gì đó → something
We’ve got _ to do. I’m bored! | nothing | anything | everything | chán vì không có gì làm → nothing
Let’s go _ warm this summer. | somewhere | anyone | nothing | một nơi nào đó → somewhere
There were books _: on the bed, on the floor and on the chairs! | everywhere | nowhere | anything | khắp nơi → everywhere""")),
    part('The old chest of drawers', ('R', 5, F), finish('The secret in the drawer', [
        'Last month, Katy’s family moved to a new flat. Everything was new and exciting, but Katy’s bedroom was almost empty. She had a bed and a mirror, but nothing else. ‘I need somewhere to put my clothes,’ she told her dad.',
        'On Saturday, they went to a market and found an old wooden chest of drawers. It was only fifteen pounds. ‘No one wants it because it’s old,’ said the man who sold it. Katy and Dad took it home and painted it bright blue.',
        'When it was dry, Katy started to put her socks in the top drawer. But something was wrong. She couldn’t close it! She put her hand inside and found a small green book. It was someone’s diary! On the first page, it said: ‘Emily Woods, 12 River Street, 1968.’',
        '‘River Street is near here,’ said Dad. The next day, they walked there and knocked on the door of number 12. An old woman opened it. When she saw the green book, she started to smile. ‘My diary!’ she said. ‘I looked for it everywhere when I was a girl!’ She invited Katy and Dad in for tea, and she told them lots of stories. Now Katy visits her new friend every weekend.'],
        'Katy’s family moved to a new flat <b>last month</b>.', [
        ('There was only a bed and a _ in Katy’s bedroom.', 'mirror'), ('Katy and her dad bought the chest of drawers at a _ .', 'market'), ('They painted the chest of drawers _ .', 'bright blue|blue'), ('Katy couldn’t close the _ .', 'top drawer|drawer'),
        ('Inside the drawer, Katy found a _ which was a diary.', 'small green book|green book|book|small book'), ('The diary belonged to someone called _ .', 'Emily Woods|Emily'), ('Katy goes to see Emily _ .', 'every weekend')])),
    part('Dictation – Something in my room', DICT, d, a),
    part('William’s new bedroom', ('L', 4, F), [{'t': 'choice', 'au': 'bed', 'one': 1, 'items': [
        {'q': 'What did William’s mum buy for his bedroom?', 'o': [{'p': 'm-fl27-drawers'}, {'p': 'm-fl27-armchair'}, {'p': 'm-fl27-cupboard'}]},
        {'q': 'Where is William’s blue blanket?', 'o': [{'p': 'm-fl27-blanketbox'}, {'p': 'm-fl27-blanketbed'}, {'p': 'm-fl27-blanketchair'}]},
        {'q': 'Which curtains did William choose?', 'o': [{'p': 'm-fl27-curtaingreen'}, {'p': 'm-fl27-curtainstar'}, {'p': 'm-fl27-curtainred'}]},
        {'q': 'What is William going to put on the wall?', 'o': [{'p': 'm-fl27-poster'}, {'p': 'm-fl27-mirror'}, {'p': 'm-fl27-bookshelf'}]},
        {'q': 'What does William like doing in his bedroom?', 'o': [{'p': 'm-fl27-painting'}, {'p': 'm-fl27-drums'}, {'p': 'm-fl27-diary'}]}]}],
        {'bed': exam('Four', 'Listen and choose the right picture.', '', '', ["""
            N: What did William’s mum buy for his bedroom?
            G: I like your new bedroom, William! Is this cupboard new?
            B: No, everything in here is old, but Mum bought one new thing for my clothes.
            G: Is it the armchair?
            B: No, you can’t put clothes in an armchair! It’s this chest of drawers.""", """
            N: Where is William’s blue blanket?
            G: Aren’t you cold at night? There isn’t a blanket on your bed.
            B: I’ve got a blue one somewhere. I looked on the chair, but it wasn’t there.
            G: Is there anything in that big box?
            B: Oh, yes! Here it is.""", """
            N: Which curtains did William choose?
            G: Did you choose the curtains?
            B: Yes. Mum liked the blue ones with yellow stars, but I think they’re for babies.
            G: And you didn’t want red ones?
            B: No. I chose the ones with green and white stripes.""", """
            N: What is William going to put on the wall?
            G: There’s nothing on this wall. Do you want a mirror there?
            B: No, thanks! And I’ve got somewhere to put my books.
            G: So what are you going to put there?
            B: My lion poster! Can you help me?""", """
            N: What does William like doing in his bedroom?
            G: What do you do in your free time? Do you still play the drums?
            B: Yes, but not in here! The neighbours don’t like it.
            G: So do you write your diary in here?
            B: No, I haven’t got a diary. I love painting. Look, this is my new picture!"""])}),
])
