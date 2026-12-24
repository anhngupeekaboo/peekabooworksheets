"""Nội dung GRF Flyers A do Peekaboo tự soạn. Chỉ thay các bài ghi ở đây, các bài khác trong Day giữ nguyên.
Hàm dùng chung lấy từ movers_a.py."""
from movers_a import *
BOOK,SLUG='GRF Flyers A','grf-flyers-a'
DAYS={}
def day(key,**bai):DAYS[key]={'day':key,'folders':[f'day{key}'],'bai':{int(k[1:]):v for k,v in bai.items()}}
RG='Đọc bài rồi gõ <b>một từ</b> đúng vào mỗi chỗ trống.'
def GAP(*l,h=None):return dict({'t':'cloze','text':list(l)},**({'h':h} if h else {}))
def TALK(au,items):
    """Listening Part 4: (câu hỏi, (đáp án, sai, sai), câu nghe được, [(giọng, lời)...])"""
    n=['One','Two','Three','Four','Five']
    return [ABC(au,[(q,o,x) for q,o,x,_ in items])],{au:[z for i,(q,o,x,ls) in enumerate(items) for z in [('N',f'{n[i]}. {q}')]+list(ls)]}
# ---------------------------------------------------------------- Day 2: Unit 1 at home. every- / some- / no- / any-, before / after
day('2',
 b4=('Story completion: The empty fridge','Reading','🧊',RB,[{'t':'read','p':'fridge','html':PS('<b>The empty fridge</b>','This is Robert’s fridge on Saturday evening. What happened to all the food? Read the story and find out.'),'parts':[BANK('stamp,necklace','On Sunday morning, Robert opened the [fridge]. There was nothing inside! No milk, no eggs and no cheese. It was completely [empty].',
   '“Someone ate everything!” Robert shouted. He looked in the [oven], but there was nothing there either. Then he heard something. The kitchen was very [quiet], but there was a strange noise under the table.',
   'Robert looked down. It was Max, the neighbours’ big dog! There was an empty box and a [broken] plate next to him. “Now I know everything,” said Robert. After Max went home, Robert’s dad put a [letter] on the fridge door. It said: “Please close me!”'),
   TITLE('A Hungry Visitor','Robert’s New Oven','Breakfast in Bed')]}]),
 b5=('Multiple choice: everyone, something, before, after','Grammar','✅',GR,[{'t':'note','html':'<b>every-</b> tất cả &nbsp;·&nbsp; <b>some-</b> một (người, vật) nào đó &nbsp;·&nbsp; <b>no-</b> không ai, không gì &nbsp;·&nbsp; <b>any-</b> dùng trong câu hỏi và câu phủ định'},
  C3(('There is _ in the envelope. I think it’s a stamp.',['something','anything','someone']),('It’s very quiet. _ is at home.',['No one','Anyone','Nothing']),('Did you see _ interesting at the shop?',['anything','nobody','everyone']),('_ in my class likes the new teacher. All of us!',['Everyone','Anyone','No one']),('I can’t find my comb _.',['anywhere','nowhere','somebody']),
   ('Brush your hair _ you go to school.',['before','after','but']),('_ she washed her hair, she put the shampoo on the shelf.',['After','Before','Or']),('The shelf is empty. There is _ on it.',['nothing','anything','something']),('Tidy your room before you _ TV.',['watch','watching','watched to']),('Let’s go _ quiet and read.',['somewhere','everyone','anything']))]),
 b6=('Reading and Writing Part 6: My diary','Writing','📔',RG,[{'t':'read','p':'diary','html':PS('<b>My diary</b>','Betty writes in her diary every night. Read her page and write the missing words.'),'parts':[GAP('Today was a terrible day, but it had a happy ending! Before breakfast, I couldn’t find [my|the] gold necklace. It was a present [from] my grandmother.',
   'I looked everywhere: under my bed, on the shelf and behind the mirror. My room is always very untidy, so I couldn’t find [anything]!','After lunch, my brother William helped [me]. We tidied the room together. We found two combs, some old stamps and three socks, [but] we didn’t find the necklace.',
   'Then I looked in the mirror before I brushed my hair. The necklace was round my neck!')]}]),
)
# ---------------------------------------------------------------- Day 3: Unit 1 hobbies
HOB=DIC('hobbies',[('N','Emma is telling her grandfather about her friends and their hobbies.')],
 [('M','Emma, do all your friends have a [hobby]?'),('G','Yes, Grandpa. Everyone has a [different] one!')],
 [('G','Look, this is Harry. He goes to the art [museum] every Saturday because he loves [painting].'),('M','That’s nice. Does he like football, too?'),('G','No, he thinks it’s [boring].')],
 [('M','And who’s this girl? Is she a [swimmer]?'),('G','No, that’s Katy. She plays the [drums]. She’s very [noisy], but she’s really good!')],
 [('G','This is David. He wants to be an [astronaut]. He reads books about the moon in the [library].')],
 [('M','What about your friend Sarah?'),('G','She collects old [stamps]. Her uncle sends her an [envelope] full of them every month.')],
 [('G','And Michael looks for [butterflies] in the forest. He takes [photos] of them.'),('M','Does he [catch] them?'),('G','No, never. He just likes looking at them.')],extra='cave')
day('3',
 b4=dic('Dictation: My friends’ hobbies','🎧',HOB),
 b5=('Listening Part 3: Who has got which hobby?','Listening','🥁','Nghe rồi bấm tên người, sau đó bấm chỗ trống dưới đúng tranh.',[{'t':'match','au':'hobbies','pairs':[['painting','Harry'],['drums','Katy'],['astronaut','David'],['stamp','Sarah'],['butterfly','Michael']]}],HOB[1]),
 b6=('Reading and Writing Part 1: What is it?','Reading','📖','Đọc nghĩa, bấm từ trong khung rồi bấm chỗ trống đúng. Có ba từ thừa.',[{'t':'bank','words':sorted('a mechanic,gloves,a library,a newspaper,jam,a key,a cave,an astronaut,a museum,a university,a cinema,drums,an envelope'.split(',')),'items':[B(q+'<br>_',a) for q,a in (
  ('This person repairs cars and motorbikes.','a mechanic'),('You wear these on your hands when it is cold.','gloves'),('You can borrow books from this place.','a library'),('You can read about things that happened yesterday in this.','a newspaper'),('This is sweet and made from fruit. You put it on bread.','jam'),
  ('You need this to open a locked door.','a key'),('This is a big hole in a mountain. Bats often live there.','a cave'),('This person travels into space.','an astronaut'),('People visit this place to look at old and interesting things.','a museum'),('Some people study here when they leave school.','a university'))]}]),
)
# ---------------------------------------------------------------- Day 4: Unit 2 in the city. modal + V0, relative words
day('4',
 b4=('Reading and Writing Part 3: The wrong suitcase','Reading','🧳',RB,[{'t':'read','p':'suitcase','html':PS('<b>The wrong suitcase</b>','Read what happened to Helen’s family.'),'parts':[BANK('factory,chemist','Last summer, Helen’s family flew to London. When they arrived at the [airport], Dad fetched their suitcase, and they took a taxi to the [hotel].',
   'In their room, Helen opened the suitcase. “Dad, is this your pink dress?” she asked. Everyone looked [surprised]. The clothes belonged to somebody else!','“We must go back [quickly],” said Mum. They drove along the motorway to the airport again. A woman was waiting there. She was holding a brown suitcase that [looked] the same.',
   '“I’ve got a pair of very big football boots,” she said, “and I can’t [wear] them to my sister’s wedding!” Everybody laughed.'),TITLE('Two Brown Suitcases','Helen Buys a Dress','A Football Match in London')]}]),
 b5=('Reading and Writing Part 4: Fire stations','Reading','🚒',R4,[{'t':'read','p':'fire-station','html':PS('<b>Fire stations</b>','A fire station is a building <b>(1)</b> ___ firefighters work. Every city must <b>(2)</b> ___ one or more.','Firefighters are people <b>(3)</b> ___ are strong and brave. They have to be ready all the time, <b>(4)</b> ___ a fire can start in the day or at night.','When the phone rings, they put on their boots and helmets in one minute. Then they drive through the streets as <b>(5)</b> ___ as they can!'),'parts':[
  C3(('a building _ firefighters work',['where','who','which']),('Every city must _ one or more.',['have','has','having']),('people _ are strong and brave',['who','whose','where']),('_ a fire can start in the day or at night',['because','so','until']),('They drive as _ as they can!',['fast','faster','fastest']))]}]),
 b6=('Reading and Writing Part 5: The letter','Reading','📮',R5,[
  P5('letter',PS('<b>The letter</b>','George’s aunt lives in Canada. Last week, it was her birthday, so George wrote her a long letter and drew a picture of his cat. “Can you post this for me, please?” he asked his older sister, Emma. “I’m going to the bank,” she said. “I’ll post it on the way.”'),('George’s aunt lives in _.','Canada'),('George drew a _ for his aunt.',['picture','picture of his cat']),('Emma wanted to go to the _.','bank')),
  P5('bus',PS('Emma put the letter in her book and waited at the bus stop. She read her book on the bus. After the bank, she went to the bookshop and changed a book that she already had. When she got home, George asked, “Did you post my letter?” Emma’s face went red. The letter was still in the book, and the book was in the shop!'),('Emma read her book on the _.','bus'),('She changed a book at the _.','bookshop')),
  P5('phone',PS('Emma phoned the bookshop, but it was closed. The next day, their aunt called from Canada. “Thank you, George!” she said. “A very kind woman from a bookshop sent me a photo of your letter this morning. It’s the best birthday letter in the world!”'),('Emma phoned the bookshop, but it was _.','closed'),('A kind woman sent a _ of the letter.','photo'))]),
)
# ---------------------------------------------------------------- Day 5: Unit 2 holidays
HOL=[('What did William see in the sea?',('octopus','dolphin','shark'),'He saw an octopus.',[('W','How was your holiday, William? Did you see any sharks?'),('B','No, thank goodness! My sister saw a dolphin from the beach, but I was asleep.'),('W','Oh, no!'),('B','But when I was swimming, I saw an octopus. It was on a rock under the water.')]),
 ('How did they get to the island?',('boat','helicopter','flying-plane'),'They sailed there in a boat.',[('W','Did you fly to the island?'),('B','Well, some people went there by helicopter, but it was too expensive for us.'),('W','So how did you travel?'),('B','We sailed there. My uncle’s got a boat. It was fantastic!')]),
 ('What did William buy?',('chopsticks','towel','hat'),'He bought some chopsticks.',[('W','What did you buy on the island? A new hat?'),('B','No, I’ve got three hats already. Mum wanted me to buy a towel, but I didn’t like the colour.'),('W','So did you buy anything?'),('B','Yes, I got these chopsticks. They’re made of wood.')]),
 ('Where did they go on Friday?',('cave','museum','mountain'),'They went to a cave.',[('W','What did you do on Friday?'),('B','We wanted to climb the mountain, but it was raining and it was too dangerous.'),('W','Did you go to a museum, then?'),('B','No, it was closed. We went into a cave where people lived many years ago.')]),
 ('What did William’s sister lose?',('suitcase','key','camera'),'She lost her suitcase.',[('W','Did you have any problems?'),('B','Yes. First, Dad couldn’t find the hotel key, but it was in his pocket.'),('W','And did your sister lose her camera again?'),('B','Not this time. She left her suitcase on the bus!')])]
OCT=DIC('octopus-story',[('N','A boy is telling his teacher about a fishing trip.')],
 [('W','Did you have a good [holiday], Oliver?'),('B','Yes, I did. I went [fishing] with my dad and my grandpa.')],
 [('W','Did you [catch] anything?'),('B','Well, we [sailed] to a small [island]. We waited for two hours, but there were no fish.')],
 [('B','Then [suddenly], Grandpa shouted, “I’ve got something!”'),('W','Was it a big fish?'),('B','No, it was an [octopus]!')],
 [('W','Oh! Was it [dangerous]?'),('B','No, but it was very clever. It [climbed] onto Grandpa’s head!')],
 [('W','What did your dad do?'),('B','He [laughed] and took a photo. Then the octopus jumped [quickly] back into the water.')],
 [('W','Was your grandpa [wet]?'),('B','Yes! I gave him my [towel], and he sat in the sun to get [dry].')],
 [('W','And what did you have for dinner?'),('B','Noodles in a big [bowl]. Not octopus!')],extra='suitcase')
day('5',
 b3=('Listening: William’s holiday','Listening','🏖️','Đọc câu hỏi, nghe rồi chọn tranh đúng.')+tuple(TALK('william-holiday',HOL)),
 b4=dic('Dictation: The fishing trip','🐙',OCT),
 b5=('Reading: Dinosaurs','Reading','🦕','Đọc bài, làm phần chọn từ, phần đúng sai rồi trả lời câu hỏi.',[{'t':'read','p':'dinosaur','html':PS('<b>Dinosaurs</b>','Dinosaurs lived on Earth millions of years <b>(1)</b> ___. Now they are extinct. That means there aren’t <b>(2)</b> ___ dinosaurs today.','Some dinosaurs were <b>(3)</b> ___ than a bus, and others were as small as a chicken. Many of them only <b>(4)</b> ___ plants. Dinosaurs with big teeth were very <b>(5)</b> ___!',
    'How do we know this? People <b>(6)</b> ___ study dinosaurs look for their bones in the ground. The bones are often broken, so they must <b>(7)</b> ___ very careful.','Then they put the bones together, like a puzzle. You can see them in museums. One museum has a dinosaur <b>(8)</b> ___ children love. Its name is Sue!'),'parts':[
  C3(('Dinosaurs lived millions of years _.',['ago','before','last']),("There aren't _ dinosaurs today.",['any','some','no']),('Some dinosaurs were _ than a bus.',['longer','long','longest']),('Many of them only _ plants.',['ate','eat','eaten']),('Dinosaurs with big teeth were very _!',['dangerous','danger','more dangerous']),('People _ study dinosaurs look for their bones.',['who','which','where']),('They must _ very careful.',['be','are','being']),('One museum has a dinosaur _ children love.',['that','who','where'])),
  {'t':'choice','fix':1,'h':'Right or wrong?','items':[dict(YN(q,a),o=['Right','Wrong']) for q,a in (('There are no dinosaurs on Earth today.','Right'),('All dinosaurs were very big.','Wrong'),('Many dinosaurs didn’t eat meat.','Right'),('The bones are often broken.','Right'))]},
  {'t':'type','h':'Write one word','items':[B(q,a) for q,a in (('No animal like this is alive today, so dinosaurs are _.','extinct'),('People find dinosaur bones in the _.','ground'),('You can see the bones in _.',['museums','museum']),('The dinosaur in one museum is called _.','Sue'))]}]}]),
 b6=('Reading: The mystery on the island','Reading','🏝️',R5,[
  P5('island-day',PS('<b>The mystery on the island</b>','On their holiday, Holly, her brother Richard and their dad sailed to a small island. They put their towels and a bowl of strawberries on a blanket. “Let’s climb those rocks,” said Dad. After ten minutes, they came back. The strawberries weren’t there!'),('Holly’s family sailed to a small _.','island'),('They left a bowl of _ on the blanket.','strawberries')),
  P5('climbing',PS('“Someone is living on this island,” said Richard. “Perhaps it’s a pirate!” They looked everywhere, but there was nobody. Suddenly, Holly shouted, “Look up there!” In a tall tree, a small brown monkey was holding a strawberry in each hand.'),('Richard thought that a _ lived on the island.','pirate'),('Holly saw a _ in a tree.',['monkey','small brown monkey','brown monkey','small monkey'])),
  P5('monkey',PS('Dad laughed. “It’s hungry,” he said. The monkey climbed down quickly and sat on Holly’s towel. Then it put something in her hand. It was a beautiful shell! “It’s saying thank you,” said Holly. “It’s the best shell on the beach.”'),('The monkey sat on Holly’s _.','towel'),('The monkey gave Holly a beautiful _.','shell'))]),
)
# ---------------------------------------------------------------- Day 7: Unit 3 winter holiday
WIN=[('What was the weather like on Sarah’s holiday?',('snow','sunny','umbrella'),'It snowed.',[('M','Hello, Sarah. How was your holiday in the mountains? Was it sunny?'),('G','No, but we didn’t want any sun!'),('M','So what was the weather like? Did it rain?'),('G','No, Uncle Harry. It snowed every day. It was brilliant!')]),
 ('What did Sarah do on the first day?',('sledge','snowman','skating'),'She went down the hill on a sledge.',[('M','Did you make a snowman?'),('G','We did that on the last day. On the first day, I went down a hill on a sledge.'),('M','And did you go skating, too?'),('G','No, the ice on the lake was too dangerous.')]),
 ('What did Sarah lose in the snow?',('gloves','scarf','hat'),'She lost her gloves.',[('M','I hope you wore your new hat.'),('G','I did, and Mum’s wool scarf. But I lost my gloves in the snow!'),('M','Oh, dear. Were your hands cold?'),('G','Yes, they were freezing!')]),
 ('What did they have for lunch every day?',('soup','pizza','pasta'),'They had tomato soup.',[('M','Was the food good?'),('G','Yes! My brother asked for pizza every day, but they didn’t have any.'),('M','Did you eat a lot of pasta?'),('G','Only in the evenings. We had hot tomato soup for lunch every day.')]),
 ('What present did Sarah buy for her uncle?',('ring','book','picture'),'She bought a ring.',[('G','I bought you a present, Uncle Harry.'),('M','Is it a book about mountains? Or a picture?'),('G','No. Open the box and look!'),('M','A silver ring! It’s lovely. Thank you, Sarah.')])]
WD=DIC('winter-trip',[('N','A teacher is talking to a boy about his winter holiday.')],
 [('W','Where did you go for your [holiday], Frank?'),('B','We went to the [mountains]. My aunt teaches at a [university] there.')],
 [('W','What was the [weather] like?'),('B','It was very cold, and there was a lot of [snow].')],
 [('W','Did you make a [snowman]?'),('B','Yes. We gave him Dad’s old [coat] and a [tomato] for his nose!')],
 [('W','That’s funny! Did you have a [sledge]?'),('B','Yes, but it was old. I sat on it, and then it was [broken]!')],
 [('W','Oh, no! Did you buy a new one?'),('B','No, they were too [expensive]. We went [swimming] in the hotel pool.')],
 [('W','Did you do your [geography] homework?'),('B','Yes, I wrote about mountains on my [tablet].')],
 [('W','Well done! And that’s a nice sweater. Is it made of [wool]?'),('B','Yes. My aunt made it for me.')],extra='ring')
day('7',
 b4=('Listening Part 4: In the mountains','Listening','🏔️','Đọc câu hỏi, nghe rồi chọn tranh đúng.')+tuple(TALK('sarah-winter',WIN)),
 b5=dic('Dictation Part 4: Frank’s winter holiday','⛄',WD),
 b7=('Reading and Writing Part 2: After the holiday','Reading','💬','Betty đang nói chuyện với Frank. Đọc câu của Betty, chọn câu trả lời đúng nhất của Frank.',[C3(
  ('<b>Betty:</b> Hi, Frank! Did you have a good holiday?',['Yes, it was wonderful, thanks.','Yes, I’m going there.','I have a holiday book.']),('<b>Betty:</b> What did you do there?',['We went down the hill on a sledge.','It’s very cold today.','I’m making a snowman now.']),
  ('<b>Betty:</b> I tried to call you on Monday, but you didn’t answer.',['Sorry, my phone was broken.','I will call it Monday.','No, you can’t answer.']),('<b>Betty:</b> Have you finished your geography homework?',['Not yet. Can you help me?','I like geography best.','It is on the map.']),
  ('<b>Betty:</b> Shall we do it at my house after school?',['Good idea! I’ll bring my tablet.','I did it at school.','Your house is bigger.']))]),
)
# ---------------------------------------------------------------- Day 8: Mock Test 2 topics, five dictations
F8={}
F8[1]=DIC('music-room',[('N','A girl is showing her grandfather a photo of her class.')],
 [('M','Is this your [music] lesson, Katy?'),('G','Yes, Grandpa. The boy who’s playing the [drums] is Oliver. He’s very [loud]!')],
 [('M','And who’s the girl with the [striped] sweater?'),('G','That’s Emma. She’s [looking] for her glasses. They’re on her [head]!')],
 [('M','I can see a boy near the [window].'),('G','That’s George. He’s [drawing] a butterfly in his [diary].')],
 [('M','Who’s the tall man in the [middle]?'),('G','That’s Mr King, our [teacher]. He can play [everything]!')],extra='kitchen')
F8[2]=DIC('sports-club',[('N','A boy wants to join a swimming club. He is talking on the phone.')],
 [('W','Hello, this is the Dolphin [Swimming] Club. Can I [help] you?'),('B','Yes, please. I want to [join] the club.')],
 [('W','Great! What’s your [surname]?'),('B','It’s Winter. W, I, N, T, E, R. Like the [cold] time of the year!')],
 [('W','How old are you, Richard?'),('B','I’m [eleven]. I’ll be twelve in [March].')],
 [('W','The lessons are on [Wednesdays].'),('B','What time do they [start]?'),('W','At [half] past four.')],
 [('B','What do I need to [bring]?'),('W','Bring a [towel] and some [shampoo].')],
 [('B','And how much does it [cost]?'),('W','It’s five pounds. The first lesson is [free]!')],extra='gloves')
F8[3]=DIC('presents',[('N','Mrs Hill is telling her son about the presents she bought on holiday.')],
 [('B','Mum, are all these [presents] for our family?'),('W','Yes. This [necklace] is for your aunt. I found it in a small [market].')],
 [('B','And this [comb]? It’s beautiful.'),('W','It’s made of [wood]. It’s for your [grandmother].')],
 [('B','Who’s the [spoon] for?'),('W','Your uncle! He’s a [cook], so he’ll use it every day in his [restaurant].')],
 [('W','I bought this [map] for Dad. He [collects] old ones.'),('B','He’ll love it!')],
 [('B','What about my [cousin], David?'),('W','I got him some [stamps] from the post office next to the [hotel].')],
 [('B','And is there [something] for me?'),('W','Look in the blue bag!')],extra='airport')
F8[4]=DIC('camping',[('N','A girl is telling her teacher about a weekend in the forest.')],
 [('W','What did you do last [weekend], Holly?'),('G','I went [camping] with my dad in the [forest].')],
 [('W','Did you sleep in a [tent]?'),('G','Yes, and it was very [dark]. I could hear an [owl]!')],
 [('W','Were you [afraid]?'),('G','Only a little. Dad told me [funny] stories.')],
 [('W','What did you eat?'),('G','We cooked [sausages] on the fire. Dad forgot the [forks], so we used our hands!')],
 [('W','Did you go for a walk?'),('G','Yes, we walked along a [path] to a [river]. We saw a [tortoise] there.')],
 [('W','How [exciting]! Would you like to go again?'),('G','Yes! We’re going back in the [summer].')],extra='hotel')
F8[5]=DIC('snow-picture',[('N','A boy is colouring a winter picture with his teacher.')],
 [('W','Here’s a picture of a [mountain] in winter. Would you like to colour it?'),('B','Yes, please! There’s a lot of [snow].')],
 [('W','Can you see the girl who’s [skiing]?'),('B','Yes. Shall I colour her [jacket]?'),('W','Good idea. Make it [orange].')],
 [('W','Now find the [snowman].'),('B','He’s got a [carrot] nose! What shall I do?'),('W','Colour his [scarf] purple.')],
 [('B','There’s a small [bridge], too.'),('W','Yes. Write the word ICE on the [sign] next to it.')],
 [('W','Now look at the two [boys].'),('B','One is [pulling] a sledge, and the other is [sitting] on it.'),('W','Colour the sledge [green].')],
 [('B','Can I draw a [bird] in the sky?'),('W','Of course! It’s a lovely picture.')],extra='beach')
day('8',**{f'b{i+2}':dic(f'Listening Part {i}: {n}',ic,F8[i]) for i,n,ic in ((1,'The music lesson','🎵'),(2,'The swimming club','🏊'),(3,'Presents for the family','🎁'),(4,'A night in the forest','🏕️'),(5,'A winter picture','🎿'))})
# ---------------------------------------------------------------- Day 9: Mock Test 2 topics
day('9',b3=('Post-reading Part 2: The hockey match','Reading','🏒','David đang nói chuyện với Emma. Đọc câu của David, chọn câu trả lời đúng nhất của Emma.',[C3(
 ('<b>David:</b> Did you see the hockey match on Saturday?',['Yes, I went to the stadium with my dad.','Yes, I’m seeing it.','No, it’s a hockey ball.']),('<b>David:</b> What was the score?',['It was three–two.','It was at three o’clock.','They scored in the stadium.']),
 ('<b>David:</b> I wanted to go, but I had to help my mum.',['That was kind of you.','I’d like some help.','She is going, too.']),('<b>David:</b> There’s a photography competition at school. Are you going to enter it?',['Yes, I’ve got a great photo of a tortoise.','No, I didn’t win it.','It’s a very old school.']),
 ('<b>David:</b> Shall we walk home together?',['Yes, let’s take the path by the river.','I walked there last week.','My home is very quiet.']))]))
