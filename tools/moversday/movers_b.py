"""Movers B: Day chữa bài về nhà + luyện đề Movers, Unit 9 đến Unit 16 (tự soạn, không lấy từ đề thi). Khuôn: parts.py"""
from parts import *
DAYS = {}; DRAW = 'Can you see the line? This is an example. Now you listen and draw lines.'; LOOK = 'Look at the picture. Listen and look. There is one example.'

W = words("""
basketball | you throw a ball into a net in this sport | bóng rổ
baseball | you hit a ball with a bat in this sport | bóng chày
football | you kick a ball in this sport | bóng đá
dancing | moving your body to music | nhảy múa
healthy | strong and well, not ill | khỏe mạnh
doctor | this person helps you when you are ill | bác sĩ
vegetables | carrots and beans are these | rau củ
orange | a round fruit with a lot of juice | quả cam
bread | you make sandwiches with this | bánh mì
chocolate | a sweet brown food | sô-cô-la
meal | breakfast, lunch or dinner | bữa ăn
outside | not in a house or a school | ở ngoài trời
every day | on Monday, Tuesday, Wednesday and all the other days | mỗi ngày
week | seven days | tuần
walk | go somewhere on your feet | đi bộ""")
d, a = dictation("""
I like playing [basketball] with my friends.
My sister doesn’t like [football], but she loves [dancing].
Eat [vegetables] every day. They’re good for [you].
Our [doctor] is very nice. We all like [her].
I don’t like [chocolate], but my brothers love [it].
Do you [walk] to school? Yes, it’s [healthy]!""")
DAYS['3'] = (9, 'Homework check + Movers practice: Reading Part 2, Listening Part 1', W, [
    part('Matching – Sports and health', MATCH, defs(W)),
    part('Grammar – like + V-ing · me, him, her, it, us, them', GRAM, mc("""
I like _ football after school. | playing | plays | play the | like + V-ing
My brother _ like swimming. | doesn’t | don’t | isn’t | he → doesn’t like
We don’t like _ in the rain. | walking | walks | walk | don’t like + V-ing
Dad loves _ dinner for us. | cooking | cooks | cook | love + V-ing
_ your friends like dancing? | Do | Does | Are | your friends = they → Do
This is my cat. I love _. | it | him | them | my cat (con vật) → it
Where are my shoes? I can’t see _. | them | they | it | shoes số nhiều → them
Mrs Green is my teacher. I like _. | her | she | him | Mrs Green → her
We’re here! Can you see _? | us | we | our | chúng tôi, sau động từ → us
That boy is new. Do you know _? | him | he | his | that boy → him""")),
    part('After the game', ('R', 2, 'Movers'), talk('Jane', 'Fred', '<b>Jane</b> is talking to her friend <b>Fred</b> about sport.', ('Hi, Fred! Are you OK?', 'Yes, but I’m tired!'), [
        ('Do you like playing football?', 'Yes, I love it.', 'Yes, I like him.', 'It’s my football.', '“Do you like …ing?” → “I love it.”'),
        ('Who do you play with?', 'My cousins. I play with them every Saturday.', 'We play in the park.', 'It’s a good game.', '“Who … with?” hỏi chơi với ai.'),
        ('Does your sister like football too?', 'No, she doesn’t. She likes dancing.', 'No, I don’t like her.', 'Yes, they do.', '“Does your sister …?” → “No, she doesn’t.”'),
        ('What do you eat after a game?', 'I have some fruit.', 'I play for an hour.', 'At five o’clock.', '“What do you eat?” hỏi ăn gì.'),
        ('How do you go home?', 'I walk with my dad.', 'I live in Park Street.', 'I’m fine, thanks.', '“How do you go?” hỏi đi bằng cách nào.'),
        ('Would you like some water?', 'Yes, please. I’m thirsty!', 'Yes, I like swimming.', 'No, it isn’t water.', '“Would you like …?” là lời mời.')])),
    part('Dictation – Sport is good for you', DICT, d, a),
    part('School sports day', ('L', 1, 'Movers'), [{'t': 'names', 'au': 'spo', 'img': 'm-scene-sports', 'alt': 'Tám người ở sân thể thao của trường', 'ex': ['Mr Ball', 4],
        'people': [[7, 28], [13, 64], [36.5, 40], [57.5, 72], [56, 25], [69, 36], [79.5, 37], [94, 68]], 'names': {'Vicky': 2, 'Jack': 6, 'Zoe': 7, 'Paul': 1, 'Mary': 0, 'Jim': None}}],
        {'spo': exam('One', LOOK, """
            M: Is this a photo of your sports day, Lily?
            G: Yes, it is, Grandpa. We love sports day!
            M: Who’s the tall man in blue?
            G: That’s Mr Ball. He’s our sports teacher. We all like him.""", DRAW, ["""
            M: And who’s the girl by the trees? She’s throwing a ball.
            G: That’s Mary. She likes playing basketball.
            M: Is she good at it?
            G: Yes! She plays every day.""", """
            G: Can you see Vicky?
            M: Does Vicky like baseball?
            G: No, she doesn’t. She doesn’t like ball games. She loves dancing!
            M: Oh, yes! There she is, with her radio.""", """
            M: There’s a boy on the bench with the doctor. Is he OK?
            G: Yes, he’s fine now. That’s Jack. He’s got a bad knee.
            M: Oh dear! Is the doctor nice?
            G: Yes, she’s very nice. He likes her.""", """
            G: Now, look for Paul. He’s got brown hair.
            M: Is he the boy with the glasses? He’s eating an orange.
            G: No, that isn’t Paul. Paul’s wearing a red cap and he’s hitting a ball.
            M: Oh yes, I see him.""", """
            M: This girl is thirsty! Who is she?
            G: The girl with the red hair? That’s Zoe. She’s drinking some water.
            M: Water is good for you after sport.
            G: Yes, Grandpa. Our teacher says that too!"""])}),
])

W = words("""
horse riding | sitting on a horse and going for a ride | cưỡi ngựa
cookery | learning to make food | môn nấu ăn
drama | learning to be someone in a play | môn kịch
clean the bath | wash the big thing in the bathroom | cọ bồn tắm
cook dinner | make food in the evening | nấu bữa tối
do the washing-up | wash the plates after a meal | rửa bát đĩa
feed the cat | give food to a small pet that likes fish | cho mèo ăn
walk the dog | take a pet to the park | dắt chó đi dạo
look after | help a child or an animal and give them food | chăm sóc
carry | take a thing in your hands or arms | mang, xách
wait | stay in one place until someone comes | đợi
study | read and learn | học bài
coding | writing games for a computer | lập trình
hungry | you are this before lunch | đói
into | from outside to inside | vào trong""")
d, a = dictation("""
Mum is [cooking] dinner in the kitchen.
Dad is doing the [washing-up].
I’m not [watching] TV. I’m [studying].
My sister is [feeding] the cat. It’s very [hungry]!
The boys are [walking] the dog in the park.
Who is Grandpa [waiting] for?""", 'B')
DAYS['6'] = (10, 'Homework check + Movers practice: Reading Part 3, Listening Part 2', W, [
    part('Matching – After school and at home', MATCH, defs(W)),
    part('Grammar – Present continuous', GRAM, mc("""
Look! The cat _ up the tree. | is climbing | are climbing | climbing | the cat = it → is climbing
My parents _ the car now. | are washing | is washing | washing | my parents = they → are washing
I _ my homework at the moment. | ’m doing | ’s doing | do | I → am doing
Sam isn’t _ dinner. He’s in the garden. | cooking | cook | cooks | isn’t + V-ing
_ you listening to me? | Are | Is | Do | you → Are … listening
A: Is Anna running? B: No, she _. | isn’t | aren’t | doesn’t | No, she isn’t.
What _ the children doing? | are | is | do | the children = they → are
We’re _ a cake for Mum. | making | makeing | make | make → making (bỏ e)
The baby is _ in the bath. | sitting | siting | sits | sit → sitting (gấp đôi t)
They _ playing. They’re studying. | aren’t | isn’t | don’t | they → aren’t playing""")),
    part('Who is helping Mum?', ('R', 3, 'Movers'), story_box('Read the story. Choose a word from the box', [
        'It’s Friday afternoon. Mrs Wood is at <b>work</b> (example). Her three children are at home and they are helping her. Tom is ten. He’s in the kitchen and he’s washing the [plates] and the cups. ‘I don’t like doing this,’ he says, ‘but Mum is always tired on Fridays.’',
        'Emma is in the bathroom. She’s cleaning the [bath]. It was very dirty because Dad washed the dog there!',
        'Little Ben is only four. ‘I’m helping too!’ he says. He’s feeding the cat. But the cat isn’t eating. ‘Ben!’ says Tom. ‘You’re giving it [chocolate]! Cats like fish and meat.’',
        'At six o’clock, Mrs Wood opens the front [door]. She’s carrying a big bag of shopping. She looks at the kitchen, and then she looks at her children. ‘Everything is so [clean]!’ she says. ‘Thank you! Now let’s cook dinner. I’ve got pizza in my bag!’'],
        ['plates', 'bath', 'chocolate', 'door', 'clean', 'hungry', 'horse', 'garden'], 'Now choose the best name for the story', ['A nice surprise for Mum', 'Dad’s new dog', 'Ben goes shopping'])),
    part('Dictation – What are they doing?', DICT, d, a),
    part('After-school clubs', ('L', 2, 'Movers'), [{'t': 'note', 'html': '<b>After-school clubs</b><br><br><b>Example:</b> Name of school: <b>Park</b> School'},
        {'t': 'cloze', 'au': 'clu', 'text': ['Monday: [cookery|cooking] club', 'Horse riding is on: [Wednesday|Wednesdays]', 'Clubs start at: [4|four|4.00|4:00] o’clock', 'Teacher for drama club: Miss [Hill]', 'Number of children in coding club: [18|eighteen]']}],
        {'clu': exam('Two', 'Listen and look. There is one example.', """
            G: Hello! Can I ask you some questions about your school?
            B: Yes, of course. I go to Park School.
            G: Park School? Is that the big school next to the river?
            B: Yes, that’s right.""", 'Now you listen and write.', ["""
            G: Are there any clubs after school?
            B: Yes, there are lots! There’s a cookery club on Mondays.
            G: Cookery! What are you cooking this week?
            B: We’re making soup.""", """
            G: Is there a horse riding club?
            B: Yes, my sister goes to that. It’s on Wednesdays.
            G: Wednesdays? Great! I love horses.""", """
            G: What time do the clubs start?
            B: Well, school finishes at half past three, and the clubs start at four o’clock.
            G: Four o’clock. OK.""", """
            G: And who teaches the drama club?
            B: Miss Hill. She’s really funny!
            G: How do you spell that?
            B: H, I, double L.""", """
            G: What’s your favourite club?
            B: Coding! We’re making a computer game now.
            G: Are there many children in that club?
            B: There are eighteen.
            G: Eighty?
            B: No! Eighteen!"""])}),
])

W = words("""
movies | you watch these at the cinema | phim
song | a piece of music with words | bài hát
laptop | a computer you can open and carry | máy tính xách tay
tablet | a flat computer with no keyboard | máy tính bảng
smart speaker | you talk to this and it plays music | loa thông minh
camera | you take photos with this | máy ảnh
headphones | you wear these on your ears | tai nghe
website | you look at this on the internet | trang web
texts | short messages you send on your phone | tin nhắn
always | every time | luôn luôn
often | many times | thường xuyên
sometimes | not always, but on some days | thỉnh thoảng
never | not at any time | không bao giờ
homework | school work you do at home | bài tập về nhà
question | you ask this when you want to know something | câu hỏi""")
d, a = dictation("""
I [often] listen to music on my [headphones].
My dad [never] plays computer [games].
We [sometimes] watch [movies] on Saturday evening.
How many [songs] do you know?
How [much] homework have you got today?
My grandmother [always] sends me funny [texts].""")
DAYS['9'] = (11, 'Homework check + Movers practice: Reading Part 4, Listening Part 3', W, [
    part('Matching – Entertainment and technology', MATCH, defs(W)),
    part('Grammar – always, often, sometimes, never · How much, How many', GRAM, mc("""
I _ my teeth every morning and every evening. | always brush | brush always | am always brush | trạng từ đứng trước động từ thường
He _ late for school. He gets up at six! | is never | never is | never | trạng từ đứng sau be
She doesn’t like films. She _ goes to the cinema. | never | always | often | không thích phim → never
We go to the park on some Saturdays. We _ go there. | sometimes | always | never | một số thứ Bảy → sometimes
How _ songs are there on your phone? | many | much | lot | songs đếm được → How many
How _ milk do you drink? | much | many | often | milk không đếm được → How much
How _ do you play tennis? | often | many | much | hỏi mức độ thường xuyên → How often
How many _ have you got? | cameras | camera | music | How many + danh từ số nhiều
How much _ do you do in the evening? | homework | texts | questions | homework không đếm được → How much
Dad _ sends texts. He likes talking on the phone. | doesn’t often | often doesn’t | isn’t often | doesn’t + often + động từ""")),
    part('Cinemas', ('R', 4, 'Movers'), gaps('Going to the cinema', [
        'Do you like _ films? Lots of people have a television or a tablet at home, but they often _ to the cinema because the screen is very big and the sound is great.',
        'In a cinema, it’s dark and people sit in long lines. You _ always see people with popcorn and drinks. How _ popcorn can you eat? A lot!',
        'Some cinemas are outside. People sit on the grass or in _ cars and they watch the film on a big white wall.',
        'My family and I go to the cinema _ a month. We never talk when the film is on, but we always talk about it on the way home!'],
        [('watching', 'watch', 'watches'), ('go', 'goes', 'going'), ('can', 'are', 'have'), ('much', 'many', 'often'), ('their', 'they', 'them'), ('once', 'one', 'first')])),
    part('Dictation – Music, films and phones', DICT, d, a),
    part('Mrs Bell’s family', ('L', 3, 'Movers'), letters('tec', 'Mrs Bell is talking about her family. Which thing does each person often use? Listen and choose the letter.', ['m-tech-' + x for x in 'phone camera laptop tv headphones cinema tablet speaker'.split()],
        {'Mrs Bell': 'm-tech-laptop'}, {'Grandpa': 'm-tech-speaker', 'Mr Bell': 'm-tech-camera', 'Clare': 'm-tech-headphones', 'Aunt Daisy': 'm-tech-cinema', 'Hugo': 'm-tech-tablet'}),
        {'tec': exam('Three', 'Listen and look. There is one example.', """
            B: Hello, Mrs Bell! Do you use a computer every day?
            W: Yes, I do. I always work on my laptop. It’s small and blue, and I carry it everywhere.
            B: That’s great!""", 'Can you see the letter for Mrs Bell? Now you listen and choose the letters.', ["""
            B: Does Grandpa like computers too?
            W: No, he never uses a computer. But he’s got a new thing on the shelf in his bedroom. He talks to it and it plays his favourite songs!
            B: Oh, a smart speaker! That’s funny.""", """
            W: My husband loves taking photos.
            B: Does he take them with his phone?
            W: No, never! He’s got a red camera. He often takes photos of birds.""", """
            B: And your daughter, Clare?
            W: Clare loves music. She listens to songs for three hours every day.
            B: Is it very loud?
            W: No, it isn’t. She always wears her headphones.""", """
            B: What about Aunt Daisy? Does she like watching TV?
            W: No, she hasn’t got a television. She likes seeing films on a big screen, with a lot of popcorn!
            B: So she often goes to the cinema.
            W: Yes, every Friday.""", """
            B: And what does Hugo use?
            W: He’s only five, so he hasn’t got a phone.
            B: Does he play games on your laptop?
            W: No, he doesn’t. He sometimes draws pictures on his green tablet."""])}),
])

W = words("""
nurse | this person helps doctors in a hospital | y tá
firefighter | this person stops fires | lính cứu hỏa
waitress | this woman brings food to your table | nữ phục vụ bàn
doctor | you see this person when you are ill | bác sĩ
farmer | this person has cows and sheep | nông dân
café | you can buy a drink and a cake here | quán cà phê
fork | you eat pasta with this | cái nĩa
spoon | you eat soup with this | cái thìa, muỗng
glass | you drink water from this | cái ly
salt | small and white, people put it on food | muối
pepper | small and black, people put it on food | hạt tiêu
soup | hot food in a bowl | súp
sandwich | bread with cheese or meat in it | bánh mì kẹp
clean | make a dirty thing nice again | lau dọn
tired | you are this after a lot of work | mệt""")
d, a = dictation("""
My aunt is a [nurse]. She [works] in a big hospital.
Today she [isn’t] working. She’s having lunch in a [café].
Can I have a [glass] of water, please?
The [waitress] is carrying three plates.
Can you pass me the [salt] and [pepper], please?
Dad [cooks] every day, but now he’s [cleaning] the kitchen.""", 'W')
DAYS['12'] = (12, 'Homework check + Movers practice: Reading Part 5, Listening Part 4', W, [
    part('Matching – Jobs and in a café', MATCH, defs(W)),
    part('Word order – Present simple, present continuous · can', ('Word order', 'gram', 'Xếp câu', 'Bấm các từ theo đúng thứ tự để thành câu đúng.'), [{'t': 'order', 'items': [{'s': s} for s in (
        'She works in a hospital.', 'She isn’t working today.', 'What are you eating now?', 'Can I have some soup, please?', 'Do you often go to cafés?', 'The waiter is cleaning our table.', 'Can you help me, please?', 'My uncle doesn’t drive a bus.')]}]),
    part('Sue helps at the café', ('R', 5, 'Movers'), finish('A busy morning at the café', [
        'Sue’s mum has a small café next to the station. She works there every day, but this morning Mum has a problem. ‘Oh, Sue! The waitress is at home. She’s ill,’ she says. ‘Can you help me today?’ ‘Of course!’ says Sue. It’s Saturday, so she isn’t at school.',
        'Now it’s ten o’clock and the café is full. Sue is wearing a yellow apron and she’s carrying plates and cups. She’s very careful. ‘Can I have a cheese sandwich, please?’ asks an old man. ‘Can we have three glasses of juice?’ ask some children.',
        'At the table by the window, there is a tall man with a big red hat. He’s a firefighter! ‘I’d like some soup, please,’ he says. Sue brings him the soup, but he isn’t eating it. He’s looking at the table. ‘Is it cold?’ asks Sue. ‘No, it isn’t,’ says the firefighter. ‘But I can’t eat soup with a fork!’',
        'Sue laughs and gives him a spoon. At one o’clock, Mum gives Sue a big ice cream. ‘Thank you, Sue! You’re a great waitress,’ she says. ‘Thanks, Mum,’ says Sue. ‘But I’m very tired!’'],
        'The café is next to <b>the station</b>.', [
        ('The waitress isn’t at the café because she’s _ .', 'ill|at home'), ('Sue isn’t at school because it’s _ .', 'Saturday'), ('Sue is wearing a _ .', 'yellow apron'), ('The old man would like a _ .', 'cheese sandwich|sandwich'),
        ('The man with the red hat is a _ .', 'firefighter'), ('The man needs a _ for his soup.', 'spoon'), ('Mum gives Sue a big _ at one o’clock.', 'ice cream')])),
    part('Dictation – At work and in the café', DICT, d, a),
    part('At work', ('L', 4, 'Movers'), [{'t': 'choice', 'au': 'job', 'one': 1, 'items': [
        {'q': 'What’s Aunt May’s job?', 'o': [{'p': 'm-jobs-firefighter'}, {'p': 'm-jobs-nurse'}, {'p': 'm-jobs-waitress'}]},
        {'q': 'What would Dan like for lunch?', 'o': [{'p': 'm-jobs-sandwich'}, {'p': 'm-jobs-soup'}, {'p': 'm-jobs-icecream'}]},
        {'q': 'What does Grandma need?', 'o': [{'p': 'm-jobs-glass'}, {'p': 'm-jobs-fork'}, {'p': 'm-jobs-spoon'}]},
        {'q': 'What is the doctor doing now?', 'o': [{'p': 'm-jobs-docread'}, {'p': 'm-jobs-doceat'}, {'p': 'm-jobs-docdrive'}]},
        {'q': 'What is Grace doing?', 'o': [{'p': 'm-jobs-cleaning'}, {'p': 'm-jobs-carrying'}, {'p': 'm-jobs-drinking'}]}]}],
        {'job': exam('Four', 'Listen and choose the right picture.', '', '', ["""
            N: What’s Aunt May’s job?
            B: Is Aunt May a nurse, Mum?
            W: No. Uncle Bill is a nurse. Aunt May works with him sometimes because she takes people to hospital.
            B: Is she a doctor?
            W: No, she’s a firefighter! She drives the big red fire engine.""", """
            N: What would Dan like for lunch?
            W: Would you like some tomato soup for lunch, Dan?
            B: No, thanks, Mum. It’s very hot today. Can I have some ice cream?
            W: Not for lunch! You can have a cheese sandwich.
            B: OK. That’s good. I’d like that, please.""", """
            N: What does Grandma need?
            G: What do you need, Grandma? A spoon?
            W: No, thank you, Lily. I’ve got a spoon and a fork here.
            G: So what are you looking for?
            W: I’d like some water, but I haven’t got a glass.""", """
            N: What is the doctor doing now?
            G: Can I talk to Doctor Brown, please? Is he having his lunch?
            M: No, he always has lunch at one o’clock.
            G: Is he driving to the hospital?
            M: No, he’s here in his room. He’s sitting on a chair and he’s reading a book about teeth!""", """
            N: What is Grace doing?
            M: Is Grace working in the café today?
            W: Yes, she is. She’s over there.
            M: Oh, is she bringing our food?
            W: No, not now. She’s cleaning a table for us. We can sit there!"""])}),
])

W = words("""
hospital | sick people go to this place | bệnh viện
museum | you can see very old things here | bảo tàng
station | you catch a train here | nhà ga
university | people study here after school | trường đại học
swimming pool | you can swim here when you’re not at the sea | hồ bơi
square | an open place in the middle of a town | quảng trường
safari park | you can see lions and elephants from your car here | công viên động vật hoang dã
beautiful | very nice to look at | đẹp
expensive | you need a lot of money to buy this | đắt
interesting | you want to know more about something like this | thú vị
safe | not dangerous | an toàn
near | not a long way from here | gần
above | over something | ở phía trên
below | under something | ở phía dưới
friend | a person you like and play with | bạn""")
d, a = dictation("""
Is there a [museum] in your town?
There aren’t any [hospitals] near here.
The [station] is next to the [square].
The pool is very [clean], but it’s [expensive].
There’s a clock [above] the door.
Let’s wait [outside] the café. It’s a [beautiful] day.""", 'B')
DAYS['18'] = (13, 'Homework check + Movers practice: Reading Part 2, Listening Part 1', W, [
    part('Matching – Places in a town', MATCH, defs(W)),
    part('Grammar – Is there, Are there · inside, outside, above, below, near', GRAM, mc("""
_ there a cinema in this street? | Is | Are | Does | a cinema số ít → Is there
Are there _ cafés near your school? | any | a | an | câu hỏi số nhiều → any
A: Is there a pool here? B: Yes, there _. | is | are | isn’t | Yes, there is.
A: Are there any shops? B: No, there _. | aren’t | isn’t | are | No, there aren’t.
_ there any trains on Sunday? | Are | Is | Have | trains số nhiều → Are there
It’s raining. Let’s go _ the museum. | inside | above | below | trời mưa → vào trong
The kite is flying _ the trees. | above | below | inside | diều bay phía trên → above
My flat is on floor two. The shop is on floor one, _ my flat. | below | above | outside | tầng một ở dưới tầng hai → below
The bus stop is _ the station. You can walk there. | near | above | below | đi bộ được → near
Is there _ university in your city? | a | an | any | university đọc là /ju:/ → a""")),
    part('A new town', ('R', 2, 'Movers'), talk('Jack', 'Daisy', '<b>Jack</b> is talking to <b>Daisy</b>. Daisy lives in a new town.', ('Hi, Daisy! How’s your new town?', 'It’s great, thanks!'), [
        ('Is there a swimming pool?', 'Yes, there is. It’s near my house.', 'Yes, it’s swimming.', 'Yes, there are.', '“Is there …?” → “Yes, there is.”'),
        ('Are there any good shops?', 'Yes, but they’re expensive.', 'No, it isn’t a shop.', 'Yes, there is one.', '“Are there …?” hỏi số nhiều.'),
        ('Where’s your new school?', 'It’s between the park and the museum.', 'It starts at eight.', 'There are ten classrooms.', '“Where …?” hỏi ở đâu.'),
        ('What’s the museum like?', 'It’s very interesting.', 'I like it too.', 'It’s inside the museum.', '“What’s … like?” hỏi nơi đó thế nào.'),
        ('What do you do at the weekend?', 'I go to the square with my friends.', 'It’s Saturday today.', 'On Sunday morning.', '“What do you do …?” hỏi làm gì.'),
        ('Can I come and see you?', 'Of course! Come on Saturday.', 'No, I can’t see it.', 'Yes, you’re coming.', '“Can I …?” → “Of course!”')])),
    part('Dictation – In my town', DICT, d, a),
    part('In the town square', ('L', 1, 'Movers'), [{'t': 'names', 'au': 'tow', 'img': 'm-scene-town', 'alt': 'Tám người ở quảng trường', 'ex': ['Hugo', 5],
        'people': [[13.5, 31], [72, 31], [17, 51], [46, 33], [89, 39], [61, 50], [10.5, 80], [73.5, 75]], 'names': {'Eva': 0, 'Matt': 4, 'Peter': 1, 'Jane': 3, 'Sally': None, 'Lucy': 6}}],
        {'tow': exam('One', LOOK, """
            W: What a beautiful square! Do you live near here, Ben?
            B: Yes, I do. I know lots of people here. Can you see the boy with the blue helmet?
            W: The boy on the scooter?
            B: Yes. That’s Hugo. He’s in my class.""", DRAW, ["""
            W: Is there a museum here?
            B: Yes, there is. It’s that big old building. My cousin Eva is outside it.
            W: Is she sitting on the stairs?
            B: Yes. She’s drawing a picture.""", """
            W: Are there any cafés here?
            B: Yes, there’s one over there. Matt works there.
            W: Has he got a black moustache?
            B: That’s right. He’s carrying a cup of coffee.""", """
            B: Look! There’s Lucy. She’s got black hair.
            W: There’s a girl with black hair on the green bench. Is that her?
            B: Yes. She’s eating an ice cream. She always eats ice cream!""", """
            W: Who’s that man outside the station?
            B: The man with the black hat? That’s Peter. He goes to work by train.
            W: He’s carrying a brown suitcase.
            B: Yes. It’s very heavy.""", """
            B: And that’s our teacher! Her name’s Jane.
            W: Is she the woman with the dog?
            B: No, Jane is wearing a long green dress. She’s looking at the birds above the museum.
            W: Oh, I see her now. I like your town, Ben!"""])}),
])

W = words("""
plane | this flies in the sky | máy bay
train | this goes from station to station | tàu hỏa
taxi | you pay the driver of this car | xe taxi
tram | this goes on lines in the streets of a city | xe điện
boat | you sit in this to go down a river | thuyền
station | trains stop here | nhà ga
card | you can pay with this | thẻ
ticket | you need this to go on a train or a plane | vé
pay for | give money for something | trả tiền cho
visit | go and see a person or a place | thăm
great | very, very good | tuyệt vời
weekend | Saturday and Sunday | cuối tuần
museum | an interesting place with old things | bảo tàng
everywhere | in every place | khắp mọi nơi
because | you use this word to say why | bởi vì""")
d, a = dictation("""
Let’s go to the park [because] it’s sunny.
Shall we go by [taxi] or by [train]?
I like [boats], but my brother doesn’t.
We can [visit] our friends at the [weekend].
You need a [ticket] for the [tram].
The [station] is big and there are people [everywhere].""")
DAYS['21'] = (14, 'Homework check + Movers practice: Reading Part 3, Listening Part 2', W, [
    part('Matching – Transport and going out', MATCH, defs(W)),
    part('Grammar – because, and, but, or · Let’s, Shall we', GRAM, mc("""
I’m going to bed _ I’m tired. | because | but | or | nói lý do → because
I like trains, _ I don’t like buses. | but | because | or | hai ý trái nhau → but
Do you want to go by car _ by tram? | or | but | because | lựa chọn → or
We can see the river _ the old bridge. | and | but | because | thêm một thứ nữa → and
Let’s _ to the museum. | go | going | goes | Let’s + động từ nguyên mẫu
_ we take a taxi? | Shall | Let’s | Do | Shall we + động từ …? để rủ
Shall we _ swimming on Sunday? | go | going | to go | Shall we + động từ nguyên mẫu
A: Let’s play tennis! B: _ | Good idea! | Yes, I do. | No, it isn’t. | trả lời lời rủ
It’s raining, _ we’re not wet. We’ve got a big umbrella. | but | because | or | hai ý trái nhau → but
I can’t buy a ticket _ I haven’t got any money. | because | and | or | nói lý do → because""")),
    part('The wrong train', ('R', 3, 'Movers'), story_box('Read the story. Choose a word from the box', [
        'It’s Saturday, and Charlie and his grandfather want to go to the <b>zoo</b> (example). ‘Shall we go by car?’ asks Charlie. ‘No,’ says Grandpa. ‘Let’s go by train because it’s quicker.’',
        'At the station, Grandpa buys two [tickets]. There are two trains, a blue one and a green one. ‘Come on, Charlie!’ says Grandpa. ‘Our train is leaving!’ They run and jump on the green train.',
        'Charlie looks out of the [window]. He can see trees, fields and lots of cows, but he can’t see any houses. Then the train goes over a long bridge. ‘Look, Grandpa!’ says Charlie. ‘There’s the [sea]!’',
        '‘Oh no!’ says Grandpa. ‘The zoo isn’t near the sea. We’re on the [wrong] train!’ But Charlie is smiling. ‘It’s OK, Grandpa. We can’t see the lions today, but we can swim and we can eat [ice cream]. Let’s go to the beach!’'],
        ['tickets', 'window', 'sea', 'wrong', 'ice cream', 'taxi', 'museum', 'because'], 'Now choose the best name for the story', ['A different day out', 'Grandpa’s new car', 'The lion at the station'])),
    part('Dictation – Let’s go out', DICT, d, a),
    part('A trip to London', ('L', 2, 'Movers'), [{'t': 'note', 'html': '<b>Class trip to London</b><br><br><b>Example:</b> Day of trip: <b>Friday</b>'},
        {'t': 'cloze', 'au': 'lon', 'text': ['Go to London by: [train]', 'Train leaves at: [8.15|8:15|quarter past eight|eight fifteen]', 'In the morning, visit: a [museum]', 'In the afternoon, go on a: [boat|river boat]', 'Bring some: [water]']}],
        {'lon': exam('Two', 'Listen and look. There is one example.', """
            G: Dad, our class is going to London!
            M: That’s great, Mary! When? On Thursday?
            G: No, on Friday.""", 'Now you listen and write.', ["""
            M: How are you going there? By bus?
            G: No, we’re going by train because it’s very quick.
            M: I like trains too.""", """
            M: What time does the train leave?
            G: It leaves at quarter past eight.
            M: Quarter past eight! We need to get up early.""", """
            M: And what are you doing in the morning?
            G: We’re not going to the park. We’re visiting a big museum with dinosaurs!
            M: Wow! That’s an interesting museum.""", """
            M: And in the afternoon? Are you going shopping?
            G: No! We’re going on a boat on the river. You can see everything from the boat.
            M: Fantastic!""", """
            M: Do you need to bring any food?
            G: No, we can buy lunch there. But Miss Kay says, bring some water.
            M: Water. OK. You can have my blue bottle."""])}),
])

W = words("""
digital watch | this tells you the time with numbers | đồng hồ điện tử
jacket | a short coat | áo khoác
shirt | you wear this with trousers or a skirt | áo sơ mi
skirt | girls and women often wear this with a T-shirt | chân váy
dress | a long piece of clothing for girls and women | váy đầm
hat | you wear this on your head | mũ
glasses | you wear these on your eyes | mắt kính
shoes | you wear these on your feet | giày
costume | special clothes for a party or a play | trang phục hóa trang
uncle | your dad’s brother | chú, bác, cậu
slim | not fat | thon thả
old | not young | già
young | not old | trẻ
dark hair | black or brown hair | tóc sẫm màu
wear | have clothes on your body | mặc""")
d, a = dictation("""
My uncle has got [dark] hair and a big [beard].
She’s [wearing] a red dress and white [shoes].
There are two [watches] in the box.
He’s tall and [slim] and he wears [glasses].
The [children] have got funny [costumes].
Whose [jacket] is this? It’s my [cousin’s].""", 'W')
DAYS['24'] = (15, 'Homework check + Movers practice: Reading Part 4, Listening Part 3', W, [
    part('Matching – Clothes and people', MATCH, defs(W)),
    part('Grammar – Plurals · describing people', GRAM, mc("""
one watch, two _ | watches | watchs | watch | tận cùng ch → thêm es
one baby, three _ | babies | babys | babyes | phụ âm + y → ies
one scarf, two _ | scarves | scarfes | scarfies | f → ves
one woman, five _ | women | womans | womens | số nhiều bất quy tắc
one foot, two _ | feet | foots | feets | số nhiều bất quy tắc
one dress, four _ | dresses | dress | dresss | tận cùng s → thêm es
My sister _ got long brown hair. | has | is | have | có tóc → has got
My uncle _ tall and slim. | is | has | are | tính từ tả người → is
She _ wearing a blue skirt today. | is | has | does | đang mặc → is wearing
He _ young. He’s eighty! | isn’t | hasn’t | doesn’t | 80 tuổi → isn’t young""")),
    part('Shoes', ('R', 4, 'Movers'), gaps('Shoes', [
        'Look at your feet. _ you wearing shoes? Most people wear shoes when they go outside, because shoes keep our _ safe and warm.',
        'There are lots of different shoes. We wear boots _ it rains or snows. We wear sports shoes when we run _ play games. On the beach, we often don’t wear _ shoes.',
        'A long time ago, people made shoes from grass or from animal skin. Today, some children _ got shoes with small lights in them. When they walk, their shoes are red, green and blue!'],
        [('Are', 'Is', 'Do'), ('feet', 'foot', 'foots'), ('when', 'who', 'what'), ('and', 'but', 'because'), ('any', 'a', 'some'), ('have', 'has', 'are')])),
    part('Dictation – What are they wearing?', DICT, d, a),
    part('Lost clothes', ('L', 3, 'Movers'), letters('clo', 'Miss Hall has got a box of clothes. The children left them at school. Whose are they? Listen and choose the letter.', ['m-clothes-' + x for x in 'shirt glasses dress watch shoes jacket skirt hat'.split()],
        {'Jim': 'm-clothes-jacket'}, {'Vicky': 'm-clothes-dress', 'Peter': 'm-clothes-watch', 'Daisy': 'm-clothes-hat', 'Fred': 'm-clothes-shoes', 'Clare': 'm-clothes-skirt'}),
        {'clo': exam('Three', 'Listen and look. There is one example.', """
            B: What’s in that big box, Miss Hall?
            W: Clothes, Tom! Can you help me? Whose is this green jacket?
            B: That’s Jim’s. He wears it every day.
            W: OK. Thank you.""", 'Can you see the letter for Jim? Now you listen and choose the letters.', ["""
            W: And this red one with white spots? It’s very nice.
            B: The dress? I think it’s Daisy’s. Oh, no, it isn’t. It’s her sister’s.
            W: You mean Vicky?
            B: Yes, it’s Vicky’s. It was her costume for the school play.""", """
            W: This is a good digital watch. Is it yours, Tom?
            B: No, mine is blue. That’s Peter’s watch. He’s looking for it everywhere!
            W: Well, here it is.""", """
            B: Look at this funny yellow hat!
            W: It isn’t funny. It’s beautiful! Whose is it?
            B: It’s Daisy’s. She wears it in the garden because she doesn’t like the sun.""", """
            W: And these sports shoes? They’re black and white.
            B: They’re too big for me. They’re Fred’s, I think.
            W: Fred? Has he got big feet?
            B: Yes, he has. He’s very tall!""", """
            W: OK, one more thing. This blue skirt.
            B: Clare’s got a blue skirt. She often wears it with a white shirt.
            W: And is this her shirt too?
            B: No, that shirt is a boy’s shirt. But the skirt is Clare’s."""])}),
])

W = words("""
birthday card | you give this to a friend with a present | thiệp sinh nhật
diary | you write about your day in this | nhật ký
perfume | this smells nice, people put it on their skin | nước hoa
plant | this is green and it needs water and sun | cây
scissors | you cut paper with these | cái kéo
sweets | children love eating these, but they’re bad for teeth | kẹo
cent | a very small piece of money | đồng xu
price | how much money you need for something | giá tiền
credit card | people often pay with this in shops | thẻ tín dụng
expensive | not cheap | đắt
perfect | very, very good, with nothing wrong | hoàn hảo
medium | not small and not large | cỡ vừa
jeans | blue trousers | quần jean
need | you must have something | cần
want | you would like something | muốn""")
d, a = dictation("""
I [need] a card for my mum’s [birthday].
These [jeans] are too [small] for me.
Do you [want] some [sweets]?
The blue [plant] pot is [perfect]!
How [much] are these [scissors]? They’re two euros.
That [perfume] is too [expensive].""")
DAYS['27'] = (16, 'Homework check + Movers practice: Reading Part 5, Reading Part 4', W, [
    part('Matching – Shopping and money', MATCH, defs(W)),
    part('Grammar – need, want · too', GRAM, mc("""
I’m thirsty. I _ some water. | need | needs | needing | I → need
She _ a new coat for the winter. | needs | need | needing | she → needs
We need _ some bread. | to buy | buy | buying | need to + động từ
My brother _ want these sweets. | doesn’t | don’t | isn’t | he → doesn’t want
Do you want _ to the shops? | to go | go | going | want to + động từ
This T-shirt is _ small. I can’t wear it! | too | to | two | too + tính từ = quá
The car is too _. We can’t buy it. | expensive | cheap | nice | không mua được → quá đắt
How much _ this diary? | is | are | does | this diary số ít → is
How much _ these jeans? | are | is | do | these jeans số nhiều → are
I like the red hat, but I want the green _. | one | it | this | dùng one thay cho hat""")),
    part('A present for Grandma', ('R', 5, 'Movers'), finish('A present for Grandma', [
        'It’s Grandma’s birthday tomorrow, and Nick and Anna want to buy her a present. They’ve got ten euros. Mum takes them to the big shop near the station.',
        'First, they look at the perfume. ‘Mmm! This one is lovely,’ says Anna. But the price is forty euros. ‘That’s too expensive!’ says Nick. Then they find a nice green hat. It’s only eight euros. Anna puts it on. ‘It’s too big,’ she says. ‘Grandma’s head is smaller than that!’',
        'On the next floor there are lots of plants. ‘Grandma loves flowers!’ says Nick. He finds a small plant with purple flowers. It’s seven euros. ‘It’s perfect!’ says Anna. They pay for the plant and now they’ve got three euros.',
        '‘We need a birthday card too,’ says Nick. They choose a card with a picture of a cat on it. It’s two euros. ‘And what can we do with one euro?’ asks Mum. ‘That’s easy!’ says Anna. ‘We can buy some sweets for us!’'],
        'The children have got <b>ten</b> euros.', [
        ('Grandma’s birthday is _ .', 'tomorrow'), ('The shop is near the _ .', 'station'), ('The children don’t buy the _ because it’s forty euros.', 'perfume'), ('The green hat is _ for Grandma.', 'too big'),
        ('They buy a plant with _ .', 'purple flowers|flowers'), ('There’s a picture of a _ on the card.', 'cat'), ('Anna wants to buy some _ with one euro.', 'sweets')])),
    part('Dictation – At the shops', DICT, d, a),
    part('Markets', ('R', 4, 'Movers'), gaps('Markets', [
        'Do you like _ shopping? In many towns and cities, people buy their food at a market. Some markets are inside, but lots of markets _ in the street.',
        'You can buy fruit, vegetables, fish and flowers there. The food at a market is often cheaper _ the food in a big shop. You don’t _ a credit card. Most people pay with coins.',
        'In some countries, there are markets on the water! People sit in small boats and sell _ bananas, coconuts and soup from the boats.',
        'My family goes to the market _ Saturday morning. Mum buys the vegetables and I carry the bags. Sometimes they’re too heavy for me!'],
        [('going', 'go', 'goes'), ('are', 'is', 'be'), ('than', 'then', 'that'), ('need', 'needs', 'needing'), ('their', 'they', 'them'), ('every', 'all', 'some')])),
])
