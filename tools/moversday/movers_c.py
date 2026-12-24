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
