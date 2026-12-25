"""Movers C: Day chữa bài về nhà + luyện đề Movers, Unit 17 đến Unit 19 (tự soạn, không lấy từ đề thi). Khuôn: parts.py. Unit 20 nằm trong kids/movers-c/day12-15."""
from parts import *
DAYS = {}

W = words("""
beach | there is sand here and it’s next to the sea | bãi biển
countryside | a place with fields and farms, not a town | vùng nông thôn
forest | a place with lots and lots of trees | rừng
garden | the place with flowers next to a house | khu vườn
river | long water that goes to the sea | con sông
mountain | a very, very high hill | ngọn núi
lake | water with land all around it | hồ
field | a farmer has cows or plants in this | cánh đồng
rainforest | a hot place with trees, rain and parrots | rừng mưa nhiệt đới
castle | an old, strong building where kings lived | lâu đài
safari park | you can see wild animals from a car here | công viên động vật hoang dã
climb | go up a tree | leo, trèo
bridge | you walk on this to go over a river | cây cầu
exciting | very interesting and a lot of fun | thú vị, hào hứng
dangerous | not safe | nguy hiểm""")
d, a = dictation("""
The [countryside] is [quieter] than the city.
This river is [longer] than that one.
The [forest] is more [beautiful] in the spring.
Is the [mountain] higher than the [castle]?
I think lakes are [better] than swimming pools.
Climbing trees is more [dangerous] than walking.""")
DAYS['3'] = (17, 'Homework check + Movers practice: Reading Part 2, Listening Part 1', W, [
    part('Matching – The natural world', MATCH, defs(W)),
    part('Grammar – Comparatives', GRAM, mc("""
A mountain is _ than a hill. | higher | high | more high | tính từ ngắn + er + than
This castle is _ than my house. | bigger | biger | more big | big → bigger (gấp đôi g)
The beach is _ interesting than the park. | more | most | much | tính từ dài → more + tính từ
The river is longer _ the road. | than | then | that | so sánh hơn + than
Today is _ than yesterday. | sunnier | sunnyer | more sunny | y → ier
My picture is _ than yours. | better | gooder | more good | good → better
The weather is _ today. It’s raining! | worse | badder | more bad | bad → worse
Lions are _ than rabbits. | more dangerous | dangerouser | dangerous | tính từ dài → more dangerous
A lake is _ than the sea. | smaller | small | more small | small → smaller
Is the forest _ beautiful than the garden? | more | than | most | more + beautiful + than""")),
    part('A day in the countryside', ('R', 2, 'Movers'), talk('Mary', 'Sam', '<b>Mary</b> is talking to her friend <b>Sam</b> about a trip.', ('Hello, Sam! Would you like to go to the countryside with us?', 'Yes, please!'), [
        ('Is it a long way from here?', 'No, it’s only one hour by car.', 'Yes, it’s a long river.', 'No, it isn’t a car.', 'Hỏi xa hay gần.'),
        ('Which do you like best, the forest or the lake?', 'The forest. It’s more exciting.', 'Yes, I like it.', 'They’re in the countryside.', '“Which …?” là câu hỏi lựa chọn.'),
        ('Can you climb trees?', 'Yes! I’m better than my brother.', 'Yes, it’s a tree.', 'No, he can’t.', '“Can you …?” hỏi về bạn.'),
        ('What shall we eat there?', 'Let’s take some sandwiches.', 'We’re eating now.', 'I’m hungrier than you.', '“What shall we …?” hỏi ý kiến.'),
        ('Is your camera better than mine?', 'I don’t think so. Yours is newer.', 'Yes, I’ve got a camera.', 'It’s on the table.', 'Hỏi so sánh hai máy ảnh.'),
        ('What time shall we meet?', 'At nine o’clock, at my house.', 'For two hours.', 'On my birthday.', '“What time …?” hỏi mấy giờ.')])),
    part('Dictation – In the countryside', DICT, d, a),
    part('By the river', ('L', 1, 'Movers'), [{'t': 'names', 'au': 'riv', 'img': 'm-scene-country', 'alt': 'Tám người ở vùng quê bên sông', 'ex': ['Kim', 6],
        'people': [[41.5, 56.5], [20, 78], [61.5, 39], [93, 22], [11, 58], [77.5, 77], [18, 17], [16, 39]], 'names': {'Mr Rice': 2, 'Ann': None, 'Fred': 3, 'Lily': 1, 'Paul': 0, 'Zoe': 7}}],
        {'riv': exam('One', 'Look at the picture. Listen and look. There is one example.', """
            M: Is this photo of your class trip, Jane?
            G: Yes, Dad. We went to the countryside. It’s quieter than our town!
            M: Who’s the boy on the hill?
            G: The boy with the kite? That’s Kim.""", 'Can you see the line? This is an example. Now you listen and draw lines.', ["""
            M: And who’s that boy in the tree? That’s dangerous!
            G: It’s OK, Dad. That’s Fred. He’s better at climbing than me.
            M: Is he wearing a red and white T-shirt?
            G: Yes, that’s him.""", """
            G: Lily is in the photo too.
            M: Is she the girl in the water?
            G: No, she’s got longer hair than that girl. Lily’s wearing a yellow dress and she’s picking flowers.""", """
            M: There are two men with a map or a book, I think.
            G: No, there’s only one man! That’s Mr Rice, our teacher. He’s standing on the bridge.
            M: Oh, yes. He’s looking at his map.""", """
            G: Now look at the river. Can you see Paul?
            M: What’s he doing?
            G: He’s fishing. He’s wearing a green cap.
            M: I can see him now. Fishing is more interesting than swimming!""", """
            M: Look at that rabbit! It’s very quick.
            G: Yes, it’s quicker than Zoe! She’s running after it.
            M: Is Zoe the girl with glasses?
            G: That’s right. She didn’t catch it!"""])}),
])

W = words("""
sunny | the sky is blue and you need a hat | có nắng
rainy | you need an umbrella on a day like this | có mưa
windy | this weather is good for flying a kite | có gió
snowy | everything outside is white on a day like this | có tuyết
cloudy | you can’t see the sun, but it isn’t raining | nhiều mây
summer | the hottest part of the year | mùa hè
winter | the coldest part of the year | mùa đông
tent | you sleep in this when you go camping | cái lều
holiday | a time when you don’t go to work or school | kỳ nghỉ
message | words you send to a friend on the phone | tin nhắn
stay | not go home, sleep in another place | ở lại
leave | go away from a place | rời đi
pool | you can swim in this at a hotel | hồ bơi
horse | you can ride this animal | con ngựa
until | from now to a later time | cho đến khi""")
d, a = dictation("""
It’s [cold] and [windy] today. Put on your coat!
In [summer] we stay in a [tent] for two weeks.
I’m on [holiday] with my cousins [until] Sunday.
It’s often [snowy] in the mountains in [winter].
The [weather] is better today. It’s [sunny]!
Send me a [message] when you [leave] the hotel.""", 'B')
DAYS['6'] = (18, 'Homework check + Movers practice: Reading Part 3, Listening Part 2', W, [
    part('Matching – Weather and holidays', MATCH, defs(W)),
    part('Grammar – It · with, for, until', GRAM, mc("""
_ is raining. Take your umbrella. | It | There | He | nói về thời tiết → It
What time is it? _ half past three. | It’s | There’s | Is | nói giờ → It’s
_ Monday today. We’ve got maths. | It’s | There’s | This | nói thứ → It’s
We’re staying here _ two weeks. | for | until | with | for + khoảng thời gian
I’m on holiday _ my parents. | with | for | until | with = cùng với
The pool is open _ eight o’clock in the evening. | until | for | with | until + thời điểm kết thúc
_ very cold in the winter here. | It’s | It | There’s | It’s + tính từ thời tiết
We can play _ dinner. Then we eat. | until | with | for | cho đến bữa tối → until
They waited for the bus _ an hour. | for | until | with | for + an hour
Is _ sunny at the beach? | it | there | he | Is it + tính từ thời tiết …?""")),
    part('The camping holiday', ('R', 3, 'Movers'), story_box('Read the story. Choose a word from the box', [
        'Every August, Peter’s family go to the <b>mountains</b> (example). They stay there for one week. They don’t sleep in a hotel. They sleep in a big green [tent] next to a lake.',
        'This year, it’s a very [rainy] holiday! It’s Wednesday and everything is wet. Peter’s shoes are wet, and his bed is wet too. ‘We can’t swim, we can’t ride our bikes and it’s cold,’ says Peter. ‘Is it the [summer] or the winter, Dad?’',
        'Dad looks at the sky. ‘It’s OK,’ he says. ‘Let’s wait until the afternoon.’ They sit in the car and Mum tells them a funny [story] about a bear. Everyone laughs, and nobody looks outside.',
        'At three o’clock, Peter opens the car door. ‘Look!’ he shouts. The [sun] is in the sky, and there’s a big rainbow above the lake! ‘It’s the best thing I can see from here,’ says Peter. ‘Now let’s go swimming!’'],
        ['tent', 'rainy', 'summer', 'story', 'sun', 'horse', 'message', 'snowy'], 'Now choose the best name for the story', ['Waiting for the sun', 'A bear in the car', 'Snow in the mountains'])),
    part('Dictation – What’s the weather like?', DICT, d, a),
    part('Vicky’s holiday', ('L', 2, 'Movers'), [{'t': 'note', 'html': '<b>Vicky’s holiday</b><br><br><b>Example:</b> Going with: her <b>grandparents</b>'},
        {'t': 'cloze', 'au': 'hol', 'text': ['Place: [beach|the beach|a beach]', 'Staying for: [12|twelve] days', 'Name of hotel: [Rose] Hotel', 'The weather there is: [windy]', 'Every morning, Vicky wants to ride a: [horse]']}],
        {'hol': exam('Two', 'Listen and look. There is one example.', """
            M: Hello, Vicky! Are you going on holiday with your parents?
            G: No, Mr King. They’re working this week. I’m going with my grandparents.
            M: Oh, that’s nice!""", 'Now you listen and write.', ["""
            M: Where are you going? To the mountains?
            G: No, we go there in the winter. We’re going to the beach.
            M: The beach is a great place in the summer!""", """
            M: Are you staying for a week?
            G: No, for twelve days. We’re leaving on Saturday.
            M: Twelve days! Lucky you!""", """
            M: Are you sleeping in a tent?
            G: No, Grandpa doesn’t like tents. We’re staying at the Rose Hotel.
            M: Rose? Is that R, O, S, E?
            G: Yes, like the flower.""", """
            M: What’s the weather like there? Is it hot?
            G: It’s sunny, but it isn’t very hot because it’s windy.
            M: Windy? Then take your kite!""", """
            M: And what do you want to do there?
            G: Well, there’s a farm near the hotel. I want to ride a horse every morning!
            M: Every morning? Fantastic! Have a good holiday, Vicky!"""])}),
])

W = words("""
difficult | not easy | khó
easy | not difficult | dễ
fun | something you enjoy a lot | vui, thú vị
new | not old | mới
strong | a person who can carry heavy things is this | khỏe, mạnh
tired | you want to sleep | mệt
boring | not interesting | nhàm chán
band | a group of people who play music | ban nhạc
concert | you go to this to hear music | buổi hòa nhạc
library | you can read and take books here | thư viện
world | all the countries and all the seas | thế giới
drive | go somewhere in your car | lái xe
ready | you can start now | sẵn sàng
job | the work a person does for money | công việc
yesterday | the day before today | hôm qua""")
d, a = dictation("""
[Yesterday] was my first day at a new school.
The lessons weren’t [difficult]. They [were] fun!
Where [was] the [concert]? It was in the park.
The [band] was very good, but it was [cold].
Were you [tired] last night? Yes, I [was].
Why [weren’t] you at the [library]?""")
DAYS['9'] = (19, 'Homework check + Movers practice: Reading Part 4, Listening Part 3', W, [
    part('Matching – Adjectives, work and free time', MATCH, defs(W)),
    part('Grammar – was, were · Wh- questions', GRAM, mc("""
I _ at the cinema yesterday. | was | were | am | I + yesterday → was
My parents _ very tired last night. | were | was | are | they + last night → were
The film _ very good. It was boring! | wasn’t | weren’t | isn’t | phim dở → wasn’t
_ you at school on Monday? | Were | Was | Did | you → Were
A: Was the test easy? B: No, it _. | wasn’t | weren’t | isn’t | No, it wasn’t.
_ was the concert? It was at the park. | Where | When | Who | trả lời nơi chốn → Where
_ was your teacher last year? Mrs Bell. | Who | What | Where | trả lời người → Who
_ was the party? It was on Saturday. | When | Where | Why | trả lời thời gian → When
_ are you happy? Because it’s my birthday! | Why | What | Who | trả lời Because → Why
There _ lots of people at the beach last Sunday. | were | was | are | lots of people số nhiều → were""")),
    part('Life in the past', ('R', 4, 'Movers'), gaps('Schools a long time ago', [
        'A hundred years ago, life _ very different. In the countryside, schools were small. There was often only one classroom, and there _ children of all ages in it.',
        'The children walked to school _ there weren’t any buses. In winter, the classroom was very cold! There weren’t _ computers or televisions, of course.',
        'Lessons were more _ than our lessons today, and teachers were often angry. _ was the best part of the day? Lunch! The children were always hungry.'],
        [('was', 'were', 'is'), ('were', 'was', 'are'), ('because', 'or', 'than'), ('any', 'a', 'some'), ('difficult', 'easier', 'difficulter'), ('What', 'Who', 'Where')])),
    part('Dictation – Yesterday', DICT, d, a),
    part('Where were they on Saturday?', ('L', 3, 'Movers'), letters('sat', 'Mr Brook is talking about his family. Where was each person on Saturday? Listen and choose the letter.', ['m-places-' + x for x in 'mountain library circus beach farm concert hospital cinema'.split()],
        {'Mr Brook': 'm-places-library'}, {'Mrs Brook': 'm-places-hospital', 'Jack': 'm-places-concert', 'Grandpa': 'm-places-mountain', 'Clare': 'm-places-circus', 'Uncle Ben': 'm-places-farm'}),
        {'sat': exam('Three', 'Listen and look. There is one example.', """
            G: Hello, Mr Brook. Were you at the beach on Saturday?
            M: No, I wasn’t. It was cold! I was at the library all day. It was nice and quiet there.""", 'Can you see the letter for Mr Brook? Now you listen and choose the letters.', ["""
            G: Was Mrs Brook with you?
            M: No, she wasn’t. She was at work.
            G: What’s her job?
            M: She’s a nurse, so she was at the hospital. She was very tired in the evening!""", """
            G: Where was Jack?
            M: Well, Jack loves music.
            G: Was he at the cinema? There’s a new film about a band.
            M: No, he was at a real concert! The band was fantastic.""", """
            G: And was Grandpa at home?
            M: No! He’s seventy-five, but he’s very strong. He loves walking and climbing.
            G: So where was he?
            M: He was on a mountain! There was snow at the top.""", """
            M: Our little girl, Clare, was very happy on Saturday.
            G: Why? Was it her birthday?
            M: Yes, it was, and she was at the circus with her friends. The clown was very funny.""", """
            G: What about Uncle Ben? Was he at the circus too?
            M: No, he doesn’t like clowns! He was with his cows.
            G: Oh! Is he a farmer?
            M: Yes, he is. He was on the farm all weekend."""])}),
])


# ---------- Day 16–24: 10 công thức ngữ pháp. Bài 1 (ngữ pháp, bảng công thức) dựng từ kids/_src/grammar_bank.py, giữ nguyên; ở đây soạn bài 2–6 ----------
FIX = ('Correct the mistake', 'gram', 'Sửa câu sai', 'Read the wrong sentence. Choose the correct one.')
MAKE = ('Writing', 'write', 'Viết câu', 'Put the words in the correct order.')
KEEP1 = {'16': 'Grammar – Formula 1 · S + V + O', '17': 'Grammar – Formula 2–3 · have/has/had · am/is/are – was/were', '18': 'Grammar – Formula 4 · IN / ON / AT + time',
         '19': 'Grammar – Formula 5 · Nouns / noun phrases', '20': 'Grammar – Formula 6 · Bare verb (V0)', '21': 'Grammar – Formula 7 · Comparisons',
         '22': 'Grammar – Formula 8 · and / but / or', '23': 'Grammar – Formula 9 · V-ing', '24': 'Grammar – Formula 10 · Relative words: who, which, where'}


def wrong(s):
    """mỗi dòng: câu sai | câu đúng | sai | giải thích (câu sai ban đầu cũng là một lựa chọn)"""
    return [{'t': 'choice', 'one': 1, 'items': [{'q': f'❌ {a[0]}<br>✅ _', 'o': [a[1], a[2], a[4]], 'x': a[3]} for a in ([z.strip() for z in l.split('|')] for l in s.strip().split('\n'))]}]


def make(s):
    """mỗi dòng: câu | tên tranh trong grf/pics (có thể bỏ trống)"""
    return [{'t': 'order', 'items': [{'s': a, **({'p': p} if p else {})} for a, _, p in ([z.strip() for z in l.partition('|')] for l in s.strip().split('\n'))]}]


def formula(day, title, W, fixes, name, sents, reading, dic, voice='G'):
    d, a = dictation(dic, voice)
    DAYS[day] = ('10 formulas', title, words(W), [part('Correct the mistakes', FIX, wrong(fixes)), part('Make sentences', MAKE, make(sents)), reading, part('Dictation – ' + name, DICT, d, a)])


formula('16', 'Formula 1 · S + V + O', """
kick | hit a ball with your foot | đá (bóng)
catch | take a ball in your hands when it is in the air | bắt, chụp
throw | send a ball through the air with your hand | ném
carry | take something heavy from one place to another | mang, vác
bring | take something with you to a place | mang đến
cook | make food hot and ready to eat | nấu ăn
wash | make something clean with water | rửa, giặt
draw | make a picture with a pencil | vẽ
build | make a house or a wall | xây
drop | let something fall on the floor by mistake | làm rơi
find | see something that you lost | tìm thấy
feed | give food to an animal | cho ăn""", """
Kicks the boy the ball. | The boy kicks the ball. | The boy the ball kicks. | S (The boy) + V (kicks) + O (the ball) | The ball kicks the boy.
My mum dinner cooks. | My mum cooks dinner. | Cooks my mum dinner. | S (My mum) + V (cooks) + O (dinner) | My mum dinner is cooks.
Wash the children their hands. | The children wash their hands. | The children their hands wash. | S (The children) + V (wash) + O (their hands) | Their hands the children wash.
A picture draws Lucy. | Lucy draws a picture. | Draws Lucy a picture. | Người vẽ (Lucy) đứng trước động từ | Lucy a picture draws.
Grandpa the ducks feeds. | Grandpa feeds the ducks. | The ducks feeds Grandpa. | S (Grandpa) + V (feeds) + O (the ducks) | Feeds Grandpa the ducks.
Some water I want. | I want some water. | Want I some water. | S (I) + V (want) + O (some water) | I some water want.
English my sister speaks. | My sister speaks English. | My sister English speaks. | S (My sister) + V (speaks) + O (English) | Speaks my sister English.
Tom a big bag carries. | Tom carries a big bag. | Carries Tom a big bag. | S (Tom) + V (carries) + O (a big bag) | A big bag carries Tom.""", 'Who does what?', """
My brother is drinking a glass of milk. | milk-glass
The clown throws three red balls. | clown
The children are making a big sandcastle. | sandcastle
My grandmother reads a story every night. | grandmother
The hungry monkey is eating a banana. | monkey
Our teacher cleans the board after the lesson. | teacher""",
    part('A clever dog', ('R', 3, 'Movers'), story_box('Read the story. Choose a word from the box', [
        'Rocky is a big brown <b>dog</b> (example). He lives with Lucy and her family in a small house near the park. Rocky is very clever. Every morning, he takes the newspaper to Lucy’s dad and he [brings] Lucy her shoes.',
        'Last Saturday, Lucy and her friends played football in the park. Lucy kicked the [ball] very hard. It went up, up, up and it fell in the [lake]! ‘Oh no!’ said Lucy. ‘The water is very cold. We can’t swim there!’',
        'Rocky looked at the lake and then he looked at Lucy. He ran and jumped into the water. The children [shouted], ‘Go, Rocky!’ Two minutes later, he was back with the ball in his mouth.',
        'Everyone was very happy, but Rocky was wet and cold. At home, Lucy washed him with warm water. Then she gave him a big [dinner]. ‘You’re the best player in our team!’ she said.'],
        ['brings', 'ball', 'lake', 'shouted', 'dinner', 'cooks', 'kite', 'desk'], 'Now choose the best name for the story', ['Rocky helps the team', 'Lucy’s new shoes', 'A swimming lesson'])), """
The boy [kicks] the ball to his [friend].
My aunt [cooks] fish on [Fridays].
The girls [carry] their bags to the [classroom].
Dad [washes] the car and I [clean] the windows.
Our cat [catches] mice in the [garden].
I [draw] pictures and my sister [writes] stories.""")

formula('17', 'Formula 2–3 · have/has/had · to be', """
headache | you have this when your head hurts | đau đầu
cold | you have this when your nose is red and wet | cảm lạnh
idea | something you think of | ý tưởng
beard | the hair on a man’s face | râu
grandparents | your mother’s or father’s mum and dad | ông bà
cousin | your aunt’s or uncle’s child | anh chị em họ
farm | cows, sheep and chickens live here | nông trại
young | not old | trẻ
hungry | you want to eat | đói
thirsty | you want to drink | khát
quiet | with no noise | yên tĩnh
last year | the year before this one | năm ngoái""", """
My cousin have a new bike. | My cousin has a new bike. | My cousin having a new bike. | My cousin = she / he → has | My cousin is a new bike.
I has two sisters. | I have two sisters. | I am two sisters. | I → have | I having two sisters.
We was at the zoo last Sunday. | We were at the zoo last Sunday. | We are at the zoo last Sunday. | We + last Sunday → were | We was at the zoo last Sundays.
Yesterday Paul has a headache. | Yesterday Paul had a headache. | Yesterday Paul have a headache. | Yesterday → had | Yesterday Paul having a headache.
I hungry now. | I am hungry now. | I have hungry now. | I + am + hungry | I is hungry now.
The dogs is very thirsty. | The dogs are very thirsty. | The dogs has very thirsty. | The dogs = they → are | The dogs am very thirsty.
It were cold last night. | It was cold last night. | It is cold last night. | It + last night → was | It are cold last night.
When she was young, Grandma has long hair. | When she was young, Grandma had long hair. | When she was young, Grandma have long hair. | Chuyện ngày xưa → had | When she was young, Grandma having long hair.""", 'Now and then', """
My grandfather has short white hair. | grandfather
The children were hungry after the match. | hungry
I had a cold last week. | cold
There are six horses on the farm. | horse
She was very quiet in the library yesterday. | m-places-library
My grandparents have a small house near the sea. | grandparents""",
    part('Grandpa’s farm', ('R', 4, 'Movers'), gaps('Grandpa’s farm', [
        'My grandpa is seventy years old and he _ a small farm in the countryside. There _ ten cows, two horses and lots of chickens on it.',
        'When Grandpa was a boy, he _ a horse called Star. She _ brown and white, and she was his best friend. There _ no cars near the farm, so Grandpa went to school on Star’s back every day!',
        'Now Star’s picture is on the wall in the kitchen. I _ a horse too. Her name is Moon, and Grandpa says she is as clever as Star.'],
        [('has', 'have', 'had'), ('are', 'is', 'was'), ('had', 'has', 'have'), ('was', 'were', 'are'), ('were', 'was', 'is'), ('have', 'has', 'is')])), """
My cousin [has] a white [rabbit].
We [were] very [thirsty] after the game.
Yesterday I [had] a [headache].
There [are] two [horses] in the field.
Grandpa [was] a [farmer] when he was young.
I [am] tired, but I’m not [hungry].""", 'B')

formula('18', 'Formula 4 · in / on / at + time', """
morning | the first part of the day | buổi sáng
afternoon | the part of the day after lunch | buổi chiều
evening | the part of the day before you go to bed | buổi tối
midnight | twelve o’clock at night | nửa đêm
weekend | Saturday and Sunday | cuối tuần
birthday | the day you were born | ngày sinh nhật
month | January is the first one of these | tháng
spring | the time of year when flowers start to open | mùa xuân
autumn | the time of year when leaves fall from the trees | mùa thu
breakfast | the first food you eat in the day | bữa sáng
early | before the usual time | sớm
late | after the usual time | trễ, muộn""", """
I get up in half past six. | I get up at half past six. | I get up on half past six. | giờ → at | I get up of half past six.
We have English at Mondays. | We have English on Mondays. | We have English in Mondays. | thứ → on | We have English of Mondays.
My birthday is on July. | My birthday is in July. | My birthday is at July. | tháng → in | My birthday is of July.
The leaves fall at autumn. | The leaves fall in autumn. | The leaves fall on autumn. | mùa → in | The leaves fall of autumn.
You can see the stars in night. | You can see the stars at night. | You can see the stars on night. | at night | You can see the stars of night.
The show is in 10th May. | The show is on 10th May. | The show is at 10th May. | ngày cụ thể → on | The show is of 10th May.
We watch TV on the evening. | We watch TV in the evening. | We watch TV at the evening. | buổi trong ngày → in | We watch TV of the evening.
Bats sleep at the day and fly at night. | Bats sleep in the day and fly at night. | Bats sleep on the day and fly at night. | in the day, at night | Bats sleep of the day and fly at night.""", 'When is it?', """
We go swimming on Saturday mornings. | swimming
My little sister goes to bed at eight o'clock. | go-to-bed
It is very hot here in summer. | sunny
The football match starts at four o'clock. | football
I was born on the second of June. | birthday-cake
Dad washes the car at the weekend. | car""",
    part('Daisy’s new hobby', ('R', 2, 'Movers'), talk('Jim', 'Daisy', '<b>Jim</b> is talking to his friend <b>Daisy</b> about her dance lessons.', ('Hi, Daisy! Do you like dancing?', 'Yes, I love it!'), [
        ('When do you have your dance lessons?', 'On Tuesdays and Fridays.', 'In the sports centre.', 'With my cousin.', '“When …?” hỏi thời gian; thứ → on.'),
        ('What time does the lesson start?', 'At five o’clock.', 'For one hour.', 'In 2020.', '“What time …?” hỏi giờ; giờ → at.'),
        ('Did you start dancing this year?', 'No, I started in 2024.', 'Yes, I start at six.', 'No, it isn’t this year.', '“Did you …?” trả lời ở quá khứ; năm → in.'),
        ('Is there a dance show in the summer?', 'Yes, it’s on 5th July.', 'Yes, I’m in the garden.', 'No, he doesn’t.', 'Hỏi buổi diễn; ngày cụ thể → on.'),
        ('Do you dance at the weekend too?', 'Only on Sunday mornings.', 'It’s the weekend now.', 'I danced with them.', 'Hỏi cuối tuần có nhảy không.'),
        ('Can I come and watch you on Friday?', 'Of course! Come at half past four.', 'Yes, you can dance well.', 'I watched it on TV.', '“Can I …?” xin phép; giờ → at.')])), """
My birthday is [in] [October].
We have a [music] lesson [on] Wednesday.
The film starts [at] seven [o’clock].
It often snows here in [winter], but not in [spring].
Owls sleep in the day and fly at [night].
I visit my [grandparents] at the [weekend].""")

formula('19', 'Formula 5 · Nouns & noun phrases', """
adjective | a word like big, red or happy | tính từ
noun | a word for a person, a place or a thing | danh từ
teeth | you clean these with a toothbrush | những chiếc răng
feet | you put your shoes on these | những bàn chân
mice | small animals with long tails that like cheese | những con chuột
sheep | farm animals that give us wool | con cừu
curly | hair like this is not straight | xoăn
straight | hair like this is not curly | thẳng
wooden | made from trees | bằng gỗ
beautiful | very nice to look at | đẹp
heavy | difficult to carry | nặng
blanket | you put this on your bed when it’s cold | cái chăn""", """
I’ve got a bag blue. | I’ve got a blue bag. | I’ve got blue a bag. | a + tính từ (blue) + danh từ (bag) | I’ve got bag a blue.
She has hair long brown. | She has long brown hair. | She has brown hair long. | tính từ (long, brown) + danh từ (hair) | She has long hair brown.
There is a elephant in the picture. | There is an elephant in the picture. | There is an elephants in the picture. | elephant bắt đầu bằng e → an | There is elephant an in the picture.
The baby has got two tooths. | The baby has got two teeth. | The baby has got two tooth. | tooth → teeth | The baby has got two teeths.
There are three mouses in the box. | There are three mice in the box. | There are three mouse in the box. | mouse → mice | There are three mices in the box.
This is house my uncle’s. | This is my uncle’s house. | This is my house uncle’s. | my uncle’s + house | This is uncle’s my house.
We saw some birds beautifuls. | We saw some beautiful birds. | We saw some beautifuls birds. | tính từ đứng trước, không thêm s | We saw beautiful some birds.
He bought two new comic. | He bought two new comics. | He bought two news comic. | two → danh từ số nhiều thêm s | He bought new two comics.""", 'Big, small, old, new', """
There is a big black spider on my bed. | spider
I want a new pair of blue jeans. | jeans
That is an old wooden boat. | boat
My aunt has two funny brown puppies. | puppy
She is wearing a beautiful yellow dress. | dress
We can see five white sheep in the field. | sheep""",
    part('The old wooden box', ('R', 5, 'Movers'), finish('The old wooden box', [
        'Last weekend, Charlie went to his grandmother’s house. It was a rainy day and he couldn’t play in the garden. ‘Go upstairs and look in the small room,’ said Grandma. ‘There are lots of old things there.’',
        'Charlie opened the door. He saw a broken chair, a dirty mirror and a big wooden box. The box was very heavy! Charlie opened it. Inside, there was a warm blue blanket and an old teddy bear with only one eye.',
        'Charlie took the bear to the kitchen. ‘Oh!’ said Grandma. She was very surprised. ‘That’s Button! He was my favourite toy when I was a little girl. I lost him sixty years ago!’',
        'Grandma found a round black button in her bag and gave the bear a new eye. Then she gave Button to Charlie. ‘Now he’s your bear,’ she said. Charlie sleeps with Button every night.'],
        'Charlie went to his <b>grandmother’s</b> house.', [
        ('Charlie couldn’t play outside because it was a _ day.', 'rainy'), ('Charlie found an old wooden _ in the small room.', 'box'), ('There was a warm _ in the box.', 'blue blanket|blanket'),
        ('The teddy bear had only _ .', 'one eye|1 eye'), ('The name of the bear was _ .', 'Button'), ('Button was Grandma’s favourite _ when she was a little girl.', 'toy'), ('Grandma gave the bear a new _ .', 'eye|black eye')])), """
She has [long] [curly] hair.
There are two grey [mice] under the [table].
I’ve got an [orange] and a red [apple].
My [feet] are cold. I need warm [socks].
That is a very [heavy] [box].
He has a [beautiful] old [clock].""", 'B')

formula('20', 'Formula 6 · Bare verb (V0)', """
must | you have to do it | phải
listen | use your ears to hear something | lắng nghe
share | give some of your things to other people | chia sẻ
touch | put your hand on something | chạm vào
cross | go from one side of the road to the other | băng qua
wait | stay in a place until something happens | chờ, đợi
hurry | go or do something quickly | nhanh lên, vội
help | do something good for a person who needs you | giúp đỡ
forget | not remember | quên
borrow | take a thing from a friend and give it back later | mượn
finish | come to the end of something | hoàn thành
rule | it tells you what you can or can’t do | nội quy""", """
She can swims very well. | She can swim very well. | She can swimming very well. | can + V0 (swim) | She cans swim very well.
Let’s going to the park. | Let’s go to the park. | Let’s goes to the park. | Let’s + V0 (go) | Let’s to go to the park.
He doesn’t likes onions. | He doesn’t like onions. | He doesn’t liking onions. | doesn’t + V0 (like) | He don’t likes onions.
We must to wait here. | We must wait here. | We must waiting here. | must + V0 (wait), không có to | We must waits here.
Did you watched the film? | Did you watch the film? | Did you watching the film? | Did + S + V0 (watch) | Did you watches the film?
Don’t running in the hall! | Don’t run in the hall! | Don’t runs in the hall! | Don’t + V0 (run) | Don’t to run in the hall!
I didn’t found my pencil. | I didn’t find my pencil. | I didn’t finding my pencil. | didn’t + V0 (find) | I didn’t finds my pencil.
Does your dad drives a bus? | Does your dad drive a bus? | Does your dad driving a bus? | Does + S + V0 (drive) | Does your dad to drive a bus?""", 'Rules and plans', """
You must wash your face before breakfast. | washing
Let's have a picnic in the park. | picnic
Don't touch the paintings in the museum. | museum
Can your brother play the guitar? | guitar
We didn't see any bears in the forest. | forest
Please open the window for me. | window""",
    part('At the museum', ('R', 2, 'Movers'), talk('Miss Hill', 'Ben', '<b>Miss Hill</b> is at the museum with her class. She is talking to <b>Ben</b>.', ('Hello, Ben! Are you ready?', 'Yes, I am, Miss Hill.'), [
        ('You must listen to me first, please.', 'OK. We can do that.', 'No, I didn’t hear it.', 'Yes, it’s in my ear.', 'must + V0; Ben đồng ý lắng nghe.'),
        ('Did you bring your lunch?', 'Yes. It’s in my backpack.', 'Yes, I bring you lunch.', 'No, I don’t like it.', 'Did + S + V0: hỏi chuyện đã làm.'),
        ('Can we take photos in here?', 'No. Look at the rules on the wall.', 'Yes, it’s a nice photo.', 'I took it home.', 'can + V0: hỏi được phép không.'),
        ('Do you want to see the dinosaurs?', 'Yes, please! They’re my favourite.', 'I saw them on the bus.', 'No, they can’t see.', 'Do you want to …? → Yes, please!'),
        ('Don’t touch that! It’s very old.', 'Sorry, Miss Hill. I forgot.', 'It’s seven years old.', 'Thank you. I like touching it.', 'Don’t + V0: nhắc không được làm → xin lỗi.'),
        ('Where’s Kim? Let’s look for her.', 'She’s there, next to the shop.', 'It’s Kim’s hat.', 'She likes looking at pictures.', 'Hỏi Kim ở đâu.')])), """
You must [listen] to your [teacher].
Let’s [play] a game in the [garden].
My sister can’t [ride] a [bike].
Don’t [forget] your [umbrella].
Did you [finish] your [homework]?
He doesn’t [drink] [coffee].""")

formula('21', 'Formula 7 · Comparisons', """
taller | with longer legs than another person | cao hơn
the tallest | nobody in the class is as tall as this person | cao nhất
better | more than good | tốt hơn
the best | number one, nothing is better | tốt nhất
worse | more than bad | tệ hơn
the worst | nothing is as bad as this | tệ nhất
faster | this car can go at 100, that car can only go at 80 | nhanh hơn
quieter | with not so much noise | yên tĩnh hơn
thinner | not as fat as before | gầy hơn, mỏng hơn
more expensive | you need more money to buy it | đắt hơn
the most famous | everybody knows this person | nổi tiếng nhất
than | we say this word after bigger, smaller, better | hơn (so với)""", """
My dad is more tall than my mum. | My dad is taller than my mum. | My dad is tallest than my mum. | tính từ ngắn + er + than | My dad is tall than my mum.
This is the bigger room in the house. | This is the biggest room in the house. | This is the most big room in the house. | so sánh nhất: the + adj-est | This is the big room in the house.
Maths is difficulter than Art. | Maths is more difficult than Art. | Maths is most difficult than Art. | tính từ dài → more + adj + than | Maths is more difficulter than Art.
Your picture is gooder than mine. | Your picture is better than mine. | Your picture is best than mine. | good → better | Your picture is more good than mine.
A train is faster that a bike. | A train is faster than a bike. | A train is fastest than a bike. | so sánh hơn đi với than | A train is fast than a bike.
He is the more famous singer in my country. | He is the most famous singer in my country. | He is the famousest singer in my country. | tính từ dài → the most + adj | He is the famouser singer in my country.
Today is hoter than yesterday. | Today is hotter than yesterday. | Today is more hot than yesterday. | hot → hotter (gấp đôi t) | Today is hottest than yesterday.
That was the baddest film of the year. | That was the worst film of the year. | That was the worse film of the year. | bad → worse → the worst | That was the bad film of the year.""", 'Bigger and better', """
An elephant is heavier than a horse. | elephant
This is the longest snake in the zoo. | snake-long
My new phone is better than my old one. | phone
Lions are more dangerous than goats. | lion
She is the best swimmer in our school. | swimming
Which is the biggest animal in the world? | whale""",
    part('Amazing animals', ('R', 4, 'Movers'), gaps('Whales', [
        'Whales live in the sea, but they aren’t fish. The blue whale is the _ animal in the world. It is much _ than an elephant!',
        'Whales can’t stay under the water all the time because they need air. Some whales can wait _ than an hour before they come up again.',
        'Whales are very clever, and they love singing. Their songs are _ than a lorry, and other whales can hear them from a long way away. Many people think a whale’s song is the _ beautiful sound in the sea.',
        'Today there are more blue whales _ there were fifty years ago. That’s very good news!'],
        [('biggest', 'bigger', 'big'), ('heavier', 'heaviest', 'heavy'), ('longer', 'longest', 'long'), ('louder', 'loudest', 'loud'), ('most', 'more', 'much'), ('than', 'then', 'that')])), """
My bag is [heavier] than your [bag].
This is the [tallest] building in the [city].
Trains are [faster] than [buses].
Today is the [best] day of my [holiday].
English is [easier] than [maths] for me.
The red dress is more [expensive] than the [green] one.""", 'B')

formula('22', 'Formula 8 · and / but / or', """
but | we say this word before a different idea | nhưng
or | we say this word when you can choose | hoặc, hay
and | we say this word when we add something | và
choose | take the one that you like best | chọn
both | not one, but two | cả hai
only | just one, no more | chỉ
short | not long, or not tall | ngắn, thấp
careful | you are this when you cross the road | cẩn thận
wet | with water on it | ướt
dry | with no water on it | khô
noisy | with a lot of noise | ồn ào
cheap | you don’t need much money to buy it | rẻ""", """
I like milk, and I don’t like tea. | I like milk, but I don’t like tea. | I like milk, or I don’t like tea. | hai ý ngược nhau → but | I like milk, so I don’t like tea.
Do you want an apple but a pear? | Do you want an apple or a pear? | Do you want an apple and a pear or? | lựa chọn → or | Do you want or an apple a pear?
She has a brother or a sister. She has two! | She has a brother and a sister. She has two! | She has a brother but a sister. She has two! | có cả hai → and | She has or a brother a sister. She has two!
The bag is cheap or it’s very good. | The bag is cheap but it’s very good. | But the bag is cheap it’s very good. | rẻ nhưng tốt → but | The bag is cheap very but good.
Put your coat on but you’ll be cold! | Put your coat on or you’ll be cold! | Put your coat on, you’ll or be cold! | nếu không thì … → or | Or put your coat on you’ll be cold!
We went home but had dinner there. | We went home and had dinner there. | We went home or had dinner there. | việc tiếp theo → and | We went home had and dinner there.
Is your birthday in May and June? | Is your birthday in May or June? | Is your birthday in May but June? | chọn một trong hai → or | Is your birthday or in May June?
It rained, or we played outside. | It rained, but we played outside. | It rained, we but played outside. | mưa nhưng vẫn chơi → but | It rained, or but we played outside.""", 'Join the ideas', """
The puppy is small but it is very noisy. | puppy
I was tired but I finished my homework. | m-daily-study
Put on your gloves or your hands will be cold. | gloves
She opened the box and found a kitten inside. | kitten
Be quiet or the baby will wake up. | baby
He can swim but he can't ride a bike. | bike""",
    part('The school trip', ('R', 3, 'Movers'), story_box('Read the story. Choose a word from the box', [
        'Last Friday, Miss Green’s class went on a school <b>trip</b> (example). ‘Do you want to go to the zoo or the farm?’ asked Miss Green. Everybody chose the farm, but Tony wasn’t happy. He was [afraid] of cows!',
        'It was a sunny morning, but the ground was very [wet]. The children put on their boots and walked across the field. They saw ducks, goats and a big black cow with her baby.',
        'The farmer said, ‘This baby is only two days old and she needs some [milk]. Who wants to help me?’ Nobody answered. Then Tony looked at the baby cow. She was small and she had big brown [eyes].',
        '‘I can do it,’ said Tony. He took the bottle and gave it to her. She drank it all and then she kissed his [hand]! ‘Are you afraid now or are you happy?’ laughed Miss Green. ‘Happy!’ said Tony.'],
        ['afraid', 'wet', 'milk', 'eyes', 'hand', 'cheap', 'snow', 'ticket'], 'Now choose the best name for the story', ['Tony’s new friend', 'A day at the zoo', 'Miss Green’s boots'])), """
I like [apples], but I don’t like [pears].
Do you want [juice] or [water]?
My aunt is a [nurse] and my uncle is a [cook].
It was [cloudy], but it didn’t [rain].
We can go by [train] or by [plane].
She [opened] the door and [ran] outside.""")

formula('23', 'Formula 9 · V-ing', """
swimming | moving in the water | bơi lội
fishing | sitting by a river to catch dinner | câu cá
skating | moving on ice | trượt băng
sailing | going on the sea in a boat | chèo thuyền buồm
shopping | going to buy things | mua sắm
camping | sleeping in a tent on holiday | cắm trại
hobby | something you like doing in your free time | sở thích
enjoy | like doing something | thích, tận hưởng
hate | not like at all | ghét
dangerous | not safe | nguy hiểm
healthy | good for your body | tốt cho sức khỏe
good at | you can do it well | giỏi về""", """
She is dance in her bedroom now. | She is dancing in her bedroom now. | She dancing in her bedroom now. | be + V-ing (đang làm) | She is dances in her bedroom now.
I enjoy play chess. | I enjoy playing chess. | I enjoy plays chess. | enjoy + V-ing | I enjoy played chess.
Swim is good for you. | Swimming is good for you. | Swims is good for you. | V-ing làm chủ ngữ | Swam is good for you.
They are run in the park. | They are running in the park. | They are runing in the park. | run → running (gấp đôi n) | They running are in the park.
My brother is good at draw. | My brother is good at drawing. | My brother is good at draws. | good at + V-ing | My brother is good at drew.
We are makeing a cake. | We are making a cake. | We are make a cake. | make → making (bỏ e) | We making are a cake.
Do you like listen to music? | Do you like listening to music? | Do you like listens to music? | like + V-ing | Do you like listened to music?
Climb trees are fun. | Climbing trees is fun. | Climbing trees are fun. | V-ing làm chủ ngữ → is | Climbs trees is fun.""", 'Hobbies', """
The boy is flying his kite on the beach. | flying-kite
My mum enjoys listening to music. | listening-music
Riding a bike is good for you. | riding-bike
Are the children playing table tennis? | table-tennis
My cousin loves taking photos of birds. | camera
Fishing is my grandfather's favourite hobby. | fishing""",
    part('Skating', ('R', 4, 'Movers'), gaps('Skating', [
        'Do you like _ on ice? Lots of people do! Skating is a very old hobby. A long time ago, people in cold countries skated on lakes and rivers because it was quicker than _ .',
        'Today, many towns have a place for skating, and you can go there in the summer too. _ to skate isn’t easy. Everybody falls at first, but don’t be afraid of _ !',
        'Skating is good _ your legs and it’s a lot of fun. Be careful outside: skating on a lake can be very dangerous when the ice is thin. Look at the people in this photo. They are _ a dance on the ice!'],
        [('moving', 'move', 'moves'), ('walking', 'walk', 'walked'), ('Learning', 'Learn', 'Learns'), ('falling', 'fall', 'falls'), ('for', 'at', 'of'), ('doing', 'do', 'does')])), """
My dad is [cooking] in the [kitchen].
I love [reading] funny [stories].
[Swimming] in the sea is [exciting].
They are [waiting] for the [bus].
My friend is good at [singing] and [dancing].
We don’t like [getting] up [early].""", 'B')

formula('24', 'Formula 10 · who / which / where', """
who | we say this word after a person | người mà
which | we say this word after an animal or a thing | cái mà, con mà
where | we say this word after a place | nơi mà
dentist | someone who looks at your teeth | nha sĩ
farmer | someone who has cows, sheep and fields | nông dân
driver | someone who takes people to places in a bus or a taxi | tài xế
hospital | a place where doctors and nurses work | bệnh viện
market | a place where you can buy fruit and vegetables | chợ
kitchen | a room where people cook | nhà bếp
umbrella | a thing which you need in the rain | cái dù
kangaroo | an animal which jumps and has a baby in its pocket | chuột túi
penguin | a black and white bird which can’t fly | chim cánh cụt""", """
A nurse is a person which helps sick people. | A nurse is a person who helps sick people. | A nurse is a person where helps sick people. | a person → who | A nurse is a person when helps sick people.
A cinema is a place which you watch films. | A cinema is a place where you watch films. | A cinema is a place who you watch films. | a place + you watch … → where | A cinema is a place when you watch films.
A parrot is a bird who can talk. | A parrot is a bird which can talk. | A parrot is a bird where can talk. | con vật → which | A parrot is a bird when can talk.
This is the shop who we buy bread. | This is the shop where we buy bread. | This is the shop which we buy bread. | the shop + we buy bread → where | This is the shop when we buy bread.
I have an uncle where lives in Hue. | I have an uncle who lives in Hue. | I have an uncle which lives in Hue. | an uncle → who | I have an uncle when lives in Hue.
A towel is a thing where makes you dry. | A towel is a thing which makes you dry. | A towel is a thing who makes you dry. | đồ vật → which | A towel is a thing when makes you dry.
Lily is the girl which has curly hair. | Lily is the girl who has curly hair. | Lily is the girl where has curly hair. | the girl → who | Lily is the girl when has curly hair.
That’s the pool which we have swimming lessons. | That’s the pool where we have swimming lessons. | That’s the pool who we have swimming lessons. | the pool + we have … → where | That’s the pool when we have swimming lessons.""", 'People, places and things', """
A dentist is a person who looks at your teeth. | dentist
This is the park where we fly our kites. | park
A camel is an animal which lives in hot places. | m-holiday-camels
She is the woman who drives our school bus. | driving-bus
The library is a quiet place where you can read. | m-places-library
I want a robot which can clean my room. | robot""",
    part('The girl who found a phone', ('R', 5, 'Movers'), finish('The girl who found a phone', [
        'Jane is a girl who loves helping people. Last Sunday, she was at the market with her dad. It’s a noisy place where people buy fruit, fish and flowers.',
        'Next to the banana stall, Jane saw something on the ground. It was a phone which had a picture of a black cat on it. ‘Someone lost this!’ said Jane. She showed it to her dad.',
        'Suddenly, the phone started to ring. Jane answered it. ‘Hello! That’s my phone!’ said a woman. ‘I’m in the café where they sell ice cream. I’m the person who is wearing a purple hat.’',
        'Jane and Dad walked to the café and found her. ‘Thank you so much!’ said the woman. She was very happy. Her name was Mrs White and she was a famous writer. She gave Jane a book which she wrote last year. It was a story about a clever cat!'],
        'Jane was at the market with <b>her dad</b>.', [
        ('Jane is a girl who loves _ .', 'helping people|helping'), ('The market is a _ place.', 'noisy'), ('Jane found a _ on the ground.', 'phone'), ('The phone had a picture of a _ on it.', 'black cat|cat'),
        ('Mrs White was in the _ where they sell ice cream.', 'café|cafe'), ('She was wearing a _ .', 'purple hat|hat'), ('Mrs White gave Jane a _ about a clever cat.', 'book|story')])), """
A [doctor] is a person who [helps] sick people.
This is the [shop] where I [bought] my shoes.
A [penguin] is a bird which can’t [fly].
The boy who is [wearing] a green [cap] is my cousin.
A [kitchen] is a room where we [cook].
I like films which are [funny] and [exciting].""")
