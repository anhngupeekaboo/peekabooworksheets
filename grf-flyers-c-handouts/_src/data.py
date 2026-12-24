# Grammar handouts for GRF Flyers C: the [HD] of Day 11-15 (C2) and Day 27 (exam revision).
# mcq lines: "question|correct|wrong|wrong"; build.py mixes the options.
# complete lines: "sentence with [answer/other answer]" (1-4 words, about the text).
H = [
dict(day=11, slug="day11-made-of-passive", part="LISTENING PART 4", title="Made of / Made from · Passive · Which / What + N",
 theory=[
  ("MADE OF / MADE FROM (Formula 5)", [
    ("be made <b>of</b> + chất liệu (vẫn nhìn ra chất liệu)", "The key <b>is made of</b> metal."),
    ("be made <b>from</b> + nguyên liệu (đã biến đổi)", "Paper <b>is made from</b> wood."),
    ("What is / are … made of?", "What <b>are</b> these windows <b>made of</b>? – Glass.")]),
  ("PASSIVE (Formula 3: TO BE + V3)", [
    ("Hiện tại: am / is / are + V3", "These boxes <b>are made</b> in a factory."),
    ("Quá khứ: was / were + V3 (+ by + người làm)", "The scarf <b>was made by</b> my grandma.")]),
  ("WHICH / WHAT + N", [
    ("Which + N (chọn giữa vài cái)", "<b>Which bowl</b> did William buy? – The glass one."),
    ("What + N (hỏi chung)", "<b>What colour</b> is your comb?")])],
 mcq="""This ring is made ___ gold.|of|from|by
Cheese is made ___ milk.|from|of|by
The scarf was made ___ my aunt.|by|of|from
What ___ this jar made of?|is|are|does
These combs ___ made of plastic.|are|is|was
The old table was ___ by my grandfather.|made|make|making
___ key opens the front door, the silver one or the gold one?|Which|Who|Where
Those envelopes are made of ___.|paper|wool|metal
The windows ___ cleaned yesterday.|were|was|are
Bread is made ___ flour.|from|of|by
___ colour is your new brush?|What|Who|Where
My sweater is warm because it's made of ___.|wool|glass|card
The stamps were ___ in an old box.|found|find|finding
The bowl ___ broken by the cat last night.|was|were|is
A: What's that spoon made of? – B: ___|It's made of wood.|It was made by Tom.|I made it yesterday.""",
 text=("A present for Grandma", ["Last Saturday, William and his sister Helen went to the market to buy a present for their grandma. First, they looked at some scarves. They were made of wool and they were very soft, but Grandma already had three scarves!",
  "Then Helen saw two beautiful bowls. One was made of wood and the other was made of glass. \"Which bowl do you like?\" asked William. \"The glass one,\" said Helen. \"It was made by the man in the shop!\"",
  "They bought the glass bowl and put it in a strong box. At home, Helen made a birthday card from some gold paper. Grandma loved her present. She put it on the shelf next to the window."]),
 complete="""The scarves at the market were made of [wool].
Grandma already had [three/3] scarves.
The bowl that they bought was made of [glass].
The bowl was made by the [man] in the shop.
Helen made a card from some [gold paper]."""),
dict(day=12, slug="day12-time-conjunctions", part="READING & WRITING PART 3", title="In / On / At · So / If / Until / Before / After / When",
 theory=[
  ("PREPOSITIONS OF TIME (Formula 4)", [
    ("<b>in</b> + tháng / mùa / năm", "<b>in</b> July · <b>in</b> winter · <b>in</b> 2026"),
    ("<b>on</b> + ngày / thứ", "<b>on</b> 15th October · <b>on</b> Friday"),
    ("<b>at</b> + giờ / midnight / midday", "<b>at</b> six o'clock · <b>at</b> midnight")]),
  ("CONJUNCTIONS – TỪ NỐI", [
    ("so (nên) · if (nếu) · until (cho đến khi)", "It was cold, <b>so</b> we put on our coats. We waited <b>until</b> the storm stopped."),
    ("before (trước khi) · after (sau khi) · when (khi)", "<b>After</b> we had lunch, we walked in the hills.")]),
  ("IF + HIỆN TẠI ĐƠN", [
    ("If + S + V(s/es), S + V(s/es)", "<b>If</b> it <b>rains</b>, I <b>watch</b> TV.")]),
  ("PAST CONTINUOUS + WHEN", [
    ("was / were + V-ing + when + past simple", "We <b>were walking when</b> it <b>started</b> to rain.")])],
 mcq="""My birthday is ___ February.|in|on|at
The race is ___ 20th June.|on|in|at
The storm started ___ midnight.|at|in|on
It was foggy, ___ we couldn't see the hills.|so|if|until
Wait in the cave ___ the rain stops.|until|so|because
___ it's sunny, we play outside.|If|Until|So
I clean my teeth ___ I go to bed.|before|until|so
We were waiting for the bus ___ we saw Betty.|when|if|so
If it ___ cold, Dad wears two coats.|is|was|were
The children ___ walking through the wood when they heard a noise.|were|was|are
I was sleeping when the phone ___.|rang|rings|ringing
If my sister ___ hungry, she eats an apple.|is|are|be
We have our holiday ___ summer.|in|on|at
___ we finished the game, we went home.|After|Until|So
The shortest month of the year is ___.|February|June|December""",
 text=("The foggy hills", ["On 12th November, Richard and his friend Emma went walking in the hills with Emma's dad. The sky was blue when they left home at nine o'clock.",
  "They were eating their sandwiches when the air became cold and foggy. \"We can't see the path, so we must stop,\" said Emma's dad. \"If it's foggy, it's dangerous to walk.\" They found a small cave and decided to wait there.",
  "They sat in the cave and told funny stories until the fog went away. After that, they walked home. They arrived at five o'clock. They were tired, but very happy!"]),
 complete="""They went walking in the hills on [12th November/12 November/November 12th/the twelfth of November].
They left home at [nine o'clock/9 o'clock/nine].
They were eating [their sandwiches/sandwiches] when it became foggy.
They waited in [a small cave/a cave/the cave/the small cave].
They stayed there until [the fog went away/the fog went]."""),
dict(day=13, slug="day13-whos-ving-with", part="LISTENING PART 1", title="Who's · V-ing · With + N · Striped / Spotted",
 theory=[
  ("WHO'S (Formula 10)", [
    ("who's = who <b>is</b> (+ V-ing / vị trí)", "The girl <b>who's wearing</b> a striped dress is Emma."),
    ("who's got = who <b>has</b> got (+ đồ vật)", "The boy <b>who's got</b> a gold belt is Tom."),
    ("người số nhiều + who <b>are</b>", "The children <b>who are</b> running are Sam and Jane.")]),
  ("PRESENT CONTINUOUS (Formula 9: be + V-ing)", [
    ("am / is / are + V-ing (đang làm trong tranh)", "He<b>'s playing</b> football.")]),
  ("WITH + N", [("người + with + đồ vật / đặc điểm", "the man <b>with a big pocket</b>")]),
  ("DANH TỪ ↔ TÍNH TỪ", [
    ("a stripe → strip<b>ed</b>", "a <b>striped</b> umbrella = an umbrella with <b>stripes</b>"),
    ("a spot → spott<b>ed</b>", "<b>spotted</b> shorts = shorts with <b>spots</b>")])],
 mcq="""The woman ___ holding an umbrella is Mrs Hill.|who's|which|whose
Look at the man ___ the grey beard.|with|who|has
The boy who's ___ a gold ring is Harry.|got|have|having
Holly is wearing a ___ skirt.|spotted|spot|spots
The children who ___ sitting on the floor are Ben and Katy.|are|is|has
What's the journalist doing? – She's ___ notes.|writing|writes|write
The singer has got a dress with silver ___.|stripes|striped|stripe
Who's the girl ___ the yellow gloves?|with|has|who
The footballer is ___ to his friends.|talking|talk|talks
The painter who's ___ on the ladder is my uncle.|standing|stand|stands
I need a new ___ of shorts.|pair|two|part
That's my brother. He's ___ his school uniform.|wearing|wears|wear
The fireman ___ got a red belt is David.|who's|which|who are
George has a ___ bag. It has black and white stripes.|striped|stripe|spotted
"Who's got the tickets?" Here, "who's" means ___.|who has|who is|who was""",
 text=("At the school party", ["Everyone is having fun at the school party today. The girl who's singing is Sarah. She's wearing a long silver dress and gold shoes. The boy with the striped tights is Michael. He's dressed as a clown!",
  "Two children are dancing near the door. They are Robert and Katy. Robert is the one who's got a spotted belt. Katy is wearing a police officer's uniform with big pockets.",
  "Can you see the woman with the camera? That's Miss Bell. She's a journalist and she's taking photos for the school magazine."]),
 complete="""The girl who's singing is called [Sarah].
Michael is the boy with the [striped tights].
Robert and Katy are dancing [near the door/by the door].
Robert has got a [spotted belt].
Miss Bell is taking [photos/photos for the school magazine/photographs]."""),
dict(day=14, slug="day14-present-perfect-should", part="READING & WRITING PART 2", title="Present Perfect ↔ Past Simple · Should · Short Answers",
 theory=[
  ("PRESENT PERFECT (Formula 2: have / has + V3)", [
    ("Have you ever + V3 …?", "<b>Have</b> you <b>ever eaten</b> octopus? – No, I <b>haven't</b>."),
    ("have / has + never + V3", "She <b>has never used</b> chopsticks.")]),
  ("PAST SIMPLE ↔ PRESENT PERFECT", [
    ("Có thời gian rõ (yesterday, last week, ago) → past simple", "I <b>ate</b> pizza <b>yesterday</b>."),
    ("Kinh nghiệm, không nói lúc nào → present perfect", "I<b>'ve been</b> to a pizza restaurant.")]),
  ("SHOULD / SHOULDN'T + V0 (Formula 6)", [
    ("nên / không nên", "You <b>should eat</b> vegetables every day. You <b>shouldn't eat</b> too much sugar.")]),
  ("SHORT ANSWERS – TRẢ LỜI NGẮN", [
    ("Have you …? → Yes, I have. · Did you …? → Yes, I did.", "<b>Have</b> you finished? – Yes, we <b>have</b>."),
    ("Would you like …? → Yes, please. / Yes, I'd like that.", "<b>Would</b> you like some soup? – Yes, please.")])],
 mcq="""Have you ever ___ carrot cake?|eaten|ate|eat
Has Sally ever used chopsticks? – No, she ___.|hasn't|didn't|isn't
I ___ pasta with my cousins yesterday.|ate|have eaten|eat
You ___ eat more vegetables. They're good for you.|should|shouldn't|did
Would you like some jam? – ___|Yes, please.|Yes, I do.|Yes, I am.
We have never ___ to that restaurant.|been|went|go
Did the waiter bring the menu? – Yes, he ___.|did|has|was
My dad has ___ some soup for us.|made|make|making
You shouldn't ___ so much chocolate.|eat|eating|to eat
They ___ a big meal last Sunday.|had|have had|have
Have you put salt in the soup? – Yes, I ___.|have|did|do
What should I ___ for the party?|cook|cooked|to cook
Has David ___ washed the plates?|ever|yet|ago
She ___ octopus two years ago.|tried|has tried|try
Shall we make a cake? – ___|Yes, I'd like that.|Yes, I have.|Yes, it is.""",
 text=("A new restaurant", ["Vicky and Oliver are talking about food. \"Have you ever been to the new restaurant in Bridge Street?\" asks Vicky. \"No, I haven't,\" says Oliver. \"Is it good?\"",
  "\"It's great! I went there with my family last Friday,\" says Vicky. \"I had octopus with pasta. I've never eaten octopus before! My brother had pizza and he ate it with chopsticks. The waiter laughed!\"",
  "\"Was it expensive?\" asks Oliver. \"No, it wasn't. You should go there with your parents. But you shouldn't go on Saturday because it's always full.\""]),
 complete="""The new restaurant is in [Bridge Street].
Vicky went there last [Friday].
Vicky ate octopus with [pasta].
Her brother ate his pizza with [chopsticks].
Oliver shouldn't go on Saturday because the restaurant is always [full]."""),
dict(day=15, slug="day15-definitions", part="READING & WRITING PART 1", title="Who / Which / Where · Question Words · A / An + Jobs",
 theory=[
  ("RELATIVE WORDS (Formula 10) – câu định nghĩa", [
    ("a person / someone <b>who</b> …", "A pilot is a person <b>who</b> flies planes."),
    ("a place <b>where</b> …", "A chemist's is a place <b>where</b> you can buy medicine."),
    ("something <b>which</b> …", "A taxi is something <b>which</b> takes you to different places.")]),
  ("QUESTION WORDS", [
    ("What (gì) · Where (ở đâu) · How (thế nào)", "<b>What</b> do you do? – I'm a cook. <b>Where</b> do you work? – In a hotel. <b>How</b> do you get there? – By bus.")]),
  ("A / AN + NGHỀ NGHIỆP (Formula 5)", [
    ("<b>an</b> + a, e, i, o, u (theo âm)", "<b>an</b> actor · <b>an</b> engineer · <b>an</b> artist · <b>an</b> astronaut"),
    ("<b>a</b> + các âm còn lại", "<b>a</b> nurse · <b>a</b> dentist · <b>a</b> university")])],
 mcq="""A dentist is a person ___ looks after your teeth.|who|which|where
An airport is a place ___ you can see a lot of planes.|where|who|which
An ambulance is something ___ takes ill people to hospital.|which|who|where
My uncle is ___ engineer.|an|a|the an
She wants to be ___ singer.|a|an|some
___ do you do? – I'm a journalist.|What|Where|How
___ do you work? – In a big office.|Where|What|Who
___ do you get to work? – By bicycle.|How|What|Where
A person who takes photos is a ___.|photographer|photograph|camera
This person puts out fires. It's a ___.|firefighter|police officer|waiter
You go here to post a letter. It's a ___.|post office|fire station|factory
My sister studies at ___ university.|a|an|some
This person brings food to your table in a café.|a waiter|a clown|a dentist
A factory is a place where people ___ things.|make|makes|making
Which sentence is correct?|He's an actor.|He's a actor.|He's actor.""",
 text=("My family's jobs", ["Hi! I'm Frank. My mum is an engineer. She works in a factory where people make bicycles. She goes to work by taxi because there's always a lot of traffic in the morning.",
  "My dad is a cook. He works in a hotel which is near the airport. A lot of pilots eat there and they love his chicken soup!",
  "My aunt is the person who makes everyone laugh. She's a clown! She visits children in hospital. I want to be an astronaut, but my little sister wants to be a clown too."]),
 complete="""Frank's mum works in [a factory/a bicycle factory/a factory where people make bicycles].
She goes to work [by taxi/in a taxi].
His dad's hotel is near [the airport/an airport].
Frank's aunt is [a clown].
Frank wants to be [an astronaut]."""),
dict(day=27, slug="day27-review-12-formulas", part="REVISION", title="Review 12 Flyers Formulas",
 theory=[
  ("FORMULAS 1 – 6", [
    ("1. S + V + O", "Tom <b>plays</b> football. Tom <b>played</b> football yesterday."),
    ("2. HAVE / HAS / HAD: + N · + to V0 · + V3", "She <b>has to study</b>. They <b>have finished</b>."),
    ("3. TO BE: + V-ing · + adj · + V3 · + preposition", "She <b>is reading</b>. The cake <b>was made</b> yesterday."),
    ("4. IN / ON / AT", "<b>in</b> July · <b>on</b> Monday · <b>at</b> 7 o'clock"),
    ("5. NOUN PHRASES", "a <b>beautiful castle</b> · <b>Tom's bike</b> · <b>an</b> engineer · made <b>of</b> wood"),
    ("6. V0: modal · do / does / did · let · want to", "She <b>can swim</b>. <b>Did</b> he <b>go</b>? <b>Let</b> me <b>help</b>.")]),
  ("FORMULAS 7 – 12", [
    ("7. COMPARISONS", "tall<b>er than</b> · <b>the most</b> beautiful · <b>as</b> tall <b>as</b>"),
    ("8. AND / BUT / OR", "tired <b>but</b> happy · tea <b>or</b> coffee"),
    ("9. V-ING", "I enjoy <b>swimming</b>. · good at <b>drawing</b> · before <b>eating</b>"),
    ("10. WHO / WHICH / WHERE", "the school <b>where</b> I study"),
    ("11. MAKE + SB + ADJ", "It <b>makes me hungry</b>."),
    ("12. WHAT TIME?", "It's <b>quarter to nine</b>. (8:45)")]),
  ("PHRASAL VERBS", [
    ("put on · take off · pick up · get on / off", "<b>Put on</b> your jacket. <b>Get off</b> the bus."),
    ("look for · look after · look like · wait for", "She <b>looks after</b> her brother.")])],
 mcq="""My cousin ___ chess every Sunday.|plays|play|playing
We ___ a beautiful swan at the lake yesterday.|saw|see|seen
Emma ___ to wear a uniform at school.|has|have|having
They have ___ their homework.|finished|finish|finishing
The children ___ playing in the garden now.|are|is|be
This castle was ___ 500 years ago.|built|build|building
My lesson starts ___ quarter past nine.|at|on|in
We're going camping ___ Friday.|on|in|at
That is my ___ backpack.|brother's|brother|brothers
The spoon is made ___ metal.|of|from|by
Did you ___ your umbrella?|bring|brought|bringing
You should ___ a coat today.|wear|wears|to wear
This bridge is ___ than that one.|longer|long|longest
It's the ___ film I've ever seen!|most exciting|more exciting|excitingest
The bag was cheap ___ very strong.|but|or|so
Would you like juice ___ water?|or|but|so
My brother is good at ___ stories.|telling|tell|tells
Wash your hands before ___ dinner.|having|have|had
A library is a place ___ you can read books.|where|who|which
The man ___ is waving is our teacher.|who|which|where
Loud music makes my dad ___.|angry|angrily|anger
The good news made ___ very happy.|us|we|our
3:45 → It's quarter ___ four.|to|past|at
Can you look ___ my cat this weekend?|after|like|up""",
 text=("Helen's busy day", ["Yesterday was a busy day for Helen. She got up at quarter to seven because she had to catch a train. She was going to visit her aunt, who lives in a village in the mountains.",
  "Helen was waiting for the train when she saw an old woman. The woman was looking for her glasses. Helen picked them up from the floor and gave them to her. \"Thank you! You're the kindest girl in the station!\" said the woman. That made Helen happy.",
  "In the afternoon, Helen and her aunt went for a long walk. Helen is good at taking photos, so she took a lot of photos of the snow. She came home at half past eight. She was tired but very pleased."]),
 complete="""Helen got up at [quarter to seven/a quarter to seven/6:45/6.45].
Her aunt lives in [a village/a village in the mountains].
The old woman was looking for [her glasses/glasses].
Helen took photos of [the snow/snow].
Helen came home at [half past eight/8:30/8.30]."""),
]
