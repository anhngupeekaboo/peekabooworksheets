# GRF KET C2 – A2 Key for Schools Trainer 1: Test 2 Training (Day 1–17) + Practice Test 4 (Day 21–27)
BLOCKS = []

BLOCKS.append(dict(
    days='1-2', title='Reading Part 1 + Listening Part 1', pages='trang 44–47, 62–65',
    sub='Places – pool, school, cinema, café · food & free time · notices about times (F4①) · negative forms (F14, F17②)',
    vtopic='places, food & free time',
    vocab=[
        ['swimming costume', 'noun', 'clothes you wear to swim', 'đồ bơi', 'Don\'t forget your swimming costume.', 'Places'],
        ['ticket', 'noun', 'a piece of paper that shows you paid to go in or travel', 'vé', 'Buy your cinema tickets online.', 'Places'],
        ['uniform', 'noun', 'special clothes that all pupils wear', 'đồng phục', 'We wear a uniform at school.', 'Places'],
        ['waiter', 'noun', 'a person who brings food in a café or restaurant', 'người phục vụ', 'The waiter brought our drinks.', 'Places'],
        ['main course', 'noun', 'the biggest part of a meal', 'món chính', 'I had fish for my main course.', 'Places'],
        ['advertisement', 'noun', 'a notice that tells people about something to buy', 'quảng cáo', 'I saw an advertisement for a bike.', 'Places'],
        ['cereal', 'noun', 'food made from grain that you eat with milk', 'ngũ cốc', 'I have cereal for breakfast.', 'Food'],
        ['sugar', 'noun', 'a sweet white food', 'đường', 'No sugar in my tea, please.', 'Food'],
        ['camping', 'noun', 'sleeping in a tent on holiday', 'cắm trại', 'We went camping by the lake.', 'Free time'],
        ['skating', 'noun', 'moving on ice or wheels with special boots', 'trượt băng / patin', 'Skating is my favourite sport.', 'Free time'],
        ['open', 'adjective', 'ready for people to go in', 'mở cửa', 'The pool is open until 9 pm.', 'Notices'],
    ],
    gram=dict(
        name='Negative forms – don\'t / didn\'t / won\'t / can\'t / haven\'t got (F14, F17②)', short='Negative forms',
        card='<p>📌 Hiện tại: <b>don\'t / doesn\'t + V0</b> · Quá khứ: <b>didn\'t + V0</b> · Tương lai: <b>won\'t + V0</b> · Khả năng: <b>can\'t + V0</b> · Sở hữu: <b>haven\'t / hasn\'t got</b></p>'
             '<p>📌 Notice hay dùng phủ định: <i>The café won\'t be open on Sunday.</i> · <i>You can\'t swim after 8 pm.</i></p>',
        mcq=[
            ['I ___ like cereal. I prefer toast.', ['don\'t', 'doesn\'t', 'didn\'t'], 0, 'I → don\'t.'],
            ['We ___ go camping last summer because it rained.', ['don\'t', 'didn\'t', 'won\'t'], 1, 'last summer → didn\'t.'],
            ['The pool ___ be open tomorrow – it\'s a holiday.', ['won\'t', 'didn\'t', 'doesn\'t'], 0, 'tomorrow → won\'t.'],
            ['My sister ___ got a swimming costume.', ['haven\'t', 'hasn\'t', 'don\'t'], 1, 'she → hasn\'t got.'],
            ['Sorry, I ___ come to the cinema. I\'m busy.', ['can\'t', 'won\'t to', 'don\'t'], 0, 'Không thể → can\'t.'],
            ['He ___ want any sugar in his tea.', ['don\'t', 'doesn\'t', 'isn\'t'], 1, 'he → doesn\'t.'],
        ],
        grub='Viết dạng <b>phủ định</b> đúng.', grub_en='Write the negative form.',
        gap=[
            ['I [[didn\'t|did not]] (not / buy) a ticket yesterday.', 'Quá khứ → didn\'t.'],
            ['The café [[won\'t|will not]] (not / open) next Monday.', 'Tương lai → won\'t.'],
            ['We [[haven\'t|have not]] got a uniform at our school.', 'we → haven\'t got.'],
            ['My dad [[doesn\'t|does not]] (not / eat) meat.', 'he → doesn\'t.'],
            ['You [[can\'t|cannot]] (not / can) take photos in the cinema.', 'Cấm → can\'t.'],
        ],
    ),
    read=dict(
        kind='notice', short='Reading Part 1', tag='Part 1', icon='📌', title='Notices & messages – 5 câu',
        rub='📌 Notice ở đâu? Ai viết? Cho ai? Chọn câu cùng ý.',
        qs=[
            ['<div class="ntc">CITY POOL<br>Children under 8 must swim with an adult.</div>',
             ['Children under 8 can\'t use the pool.', 'Young children need an adult with them in the pool.', 'Adults can\'t swim with children.'], 1, 'must swim with an adult.'],
            ['<div class="ntc">Café Rosa – Lunch menu<br>Main course + drink £6<br>Dessert not included</div>',
             ['You pay extra for dessert.', 'Dessert is free.', 'Drinks cost £6.'], 0, 'not included → trả thêm.'],
            ['<div class="ntc">Jo – the film starts at 7.30, not 7. Let\'s meet at the cinema at 7.15. I\'ve got the tickets! Ana</div>',
             ['Jo needs to buy tickets.', 'The film starts later than Jo thought.', 'Ana will be late.'], 1, '7.30 not 7 → muộn hơn.'],
            ['<div class="ntc">SCHOOL UNIFORM SALE<br>Second-hand jumpers and shirts – Friday after school, Room 12</div>',
             ['You can buy used uniform on Friday.', 'The school is selling new jumpers.', 'Room 12 is closed on Friday.'], 0, 'second-hand = used.'],
            ['<div class="ntc">ICE RINK<br>Skates can be hired at the desk.</div>',
             ['You must bring your own skates.', 'You can pay to use skates here.', 'Skates are sold at the desk.'], 1, 'hire = thuê.'],
        ],
    ),
    dict=dict(
        short='Listening Part 1', title='Listening Part 1 – What did Sam have for breakfast?',
        segs=[
            [['Mum', 'Did you have breakfast, Sam?'], ['Sam', 'Yes, I had some [[cereal]], but I didn\'t have any [[toast]].'],
             ['Mum', 'Did you put [[sugar]] on it?'], ['Sam', 'No, just some [[milk]].']],
            [['Girl', 'What are you doing at the weekend?'], ['Boy', 'We\'re going [[camping]] by the river.'],
             ['Girl', 'Lucky you! I\'m going [[skating]] with my cousin.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='3-4', title='Reading Part 2 + Listening Part 2', pages='trang 48–51, 66–67',
    sub='Homework & study habits · animals & pets · to + V0 vs V-ing (F6, F9) · adverbs of frequency (F14) · times & numbers (F4①)',
    vtopic='study habits, opposites & animals',
    vocab=[
        ['revise', 'verb', 'to study again before a test', 'ôn bài', 'I revise for tests at the weekend.', 'Study'],
        ['concentrate', 'verb', 'to think carefully about one thing', 'tập trung', 'I can\'t concentrate with music on.', 'Study'],
        ['lose ↔ win', 'verbs', 'to not get / to get a prize or first place', 'thua ↔ thắng', 'We won the first game and lost the second.', 'Opposites'],
        ['start ↔ finish', 'verbs', 'to begin / to end', 'bắt đầu ↔ kết thúc', 'Lessons start at 8 and finish at 3.', 'Opposites'],
        ['heavy ↔ light', 'adjectives', 'weighing a lot / not weighing much', 'nặng ↔ nhẹ', 'My school bag is heavy.', 'Opposites'],
        ['always ↔ never', 'adverbs', 'every time / not at any time', 'luôn luôn ↔ không bao giờ', 'I always do my homework.', 'Opposites'],
        ['pet', 'noun', 'an animal that lives with you at home', 'thú cưng', 'Have you got a pet?', 'Animals'],
        ['rabbit', 'noun', 'a small animal with long ears', 'con thỏ', 'My rabbit eats carrots.', 'Animals'],
        ['clever', 'adjective', 'quick at learning and understanding', 'thông minh', 'Parrots are clever birds.', 'Animals'],
        ['brave', 'adjective', 'not afraid of danger', 'dũng cảm', 'The brave dog saved the boy.', 'Animals'],
        ['strange', 'adjective', 'unusual, surprising', 'lạ', 'What a strange animal!', 'Animals'],
    ],
    gram=dict(
        name='to + V0 vs V-ing (F6, F9) · adverbs of frequency (F14)', short='to V / V-ing · frequency',
        card='<p>📌 <b>want / need / decide / hope / learn + to V0</b>: I <b>want to learn</b> Spanish.<br>📌 <b>enjoy / like / love / hate / finish / stop + V-ing</b>: I <b>enjoy reading</b>.</p>'
             '<p>📌 Trạng từ tần suất: always · usually · often · sometimes · never — đứng <b>trước động từ thường</b>, <b>sau be</b>: I <b>usually</b> revise at night. She <b>is always</b> late.</p>',
        mcq=[
            ['I want ___ a pet rabbit.', ['getting', 'to get', 'get'], 1, 'want to V0.'],
            ['My brother enjoys ___ with our dog.', ['play', 'to play', 'playing'], 2, 'enjoy V-ing.'],
            ['We ___ do homework on Friday night.', ['never', 'are never', 'never are'], 0, 'never trước V thường.'],
            ['She ___ late for school.', ['always is', 'is always', 'always'], 1, 'Sau be → is always.'],
            ['Have you finished ___ for the test?', ['revising', 'to revise', 'revise'], 0, 'finish V-ing.'],
            ['I need ___ harder.', ['concentrating', 'to concentrate', 'concentrate to'], 1, 'need to V0.'],
        ],
        grub='Viết <b>to + V0</b> hoặc <b>V-ing</b>.', grub_en='Write to + verb or verb-ing.',
        gap=[
            ['I hate [[getting]] (get) up early.', 'hate V-ing.'],
            ['We decided [[to start|to begin]] (start) a homework club.', 'decide to V0.'],
            ['Do you like [[swimming]] (swim)?', 'like V-ing, gấp đôi m.'],
            ['She is learning [[to ride]] (ride) a horse.', 'learn to V0.'],
            ['Stop [[talking]] (talk) and listen!', 'stop V-ing.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 2', tag='Part 2', icon='📚', title='How do you study? – 6 câu',
        rub='📌 Đọc lướt 3 đoạn. Câu hỏi không theo thứ tự – tìm câu cùng nghĩa.',
        text='<h3>A Mia</h3><p>I always do my homework as soon as I get home, because then I can relax in the evening. I like working in the kitchen while my mum is cooking. When I don\'t understand something, I ask my older brother.</p>'
             '<h3>B Leo</h3><p>I can\'t concentrate when it\'s noisy, so I study in my bedroom with the door closed. I never listen to music when I\'m working. Before a test I write the important words on small cards.</p>'
             '<h3>C Hana</h3><p>I study with my best friend at the library on Tuesdays and Thursdays. We test each other, which is fun. I usually start my homework late, though – I know that\'s not a good idea!</p>',
        qs=[
            ['Who works with a friend?', ['A Mia', 'B Leo', 'C Hana'], 2, 'C: study with my best friend.'],
            ['Who needs a quiet place?', ['A Mia', 'B Leo', 'C Hana'], 1, 'B: can\'t concentrate when it\'s noisy.'],
            ['Who gets help from someone in the family?', ['A Mia', 'B Leo', 'C Hana'], 0, 'A: ask my older brother.'],
            ['Who thinks they should begin earlier?', ['A Mia', 'B Leo', 'C Hana'], 2, 'C: start late … not a good idea.'],
            ['Who makes something to help them remember?', ['A Mia', 'B Leo', 'C Hana'], 1, 'B: write words on small cards.'],
            ['Who finishes school work so they have free time later?', ['A Mia', 'B Leo', 'C Hana'], 0, 'A: then I can relax in the evening.'],
        ],
    ),
    dict=dict(
        short='Listening Part 2', title='Listening Part 2 – Pet show information',
        segs=[
            [['Man', 'Welcome to the school pet show. It\'s on [[Sunday]] the [[fourteenth|14th]] of April.'],
             ['Man', 'The show starts at [[ten|10]] o\'clock in the sports hall.']],
            [['Man', 'Every pet needs a number. It costs [[two|2]] pounds.'],
             ['Man', 'There\'s a prize for the most [[clever]] animal. The judge is Mrs [[Hilton]] – H-I-L-T-O-N.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='5-6', title='Reading Part 3 + Listening Part 3', pages='trang 52–53, 68–69',
    sub='Shopping centres & hobbies · weather & places · -ed / -ing adjectives (F19) · enjoy + V-ing (F9) · It\'s vs It has',
    vtopic='likes & dislikes, weather & towns',
    vocab=[
        ['brilliant', 'adjective', 'very good', 'tuyệt vời', 'The new shopping centre is brilliant.', 'Opinions'],
        ['awful', 'adjective', 'very bad', 'tệ hại', 'The weather was awful.', 'Opinions'],
        ['be a fan of', 'phrase', 'to like someone or something very much', 'hâm mộ', 'I\'m a big fan of manga.', 'Opinions'],
        ['the worst', 'adjective', 'the most bad', 'tệ nhất', 'Monday is the worst day of the week.', 'Opinions'],
        ['foggy', 'adjective', 'with thick cloud near the ground', 'có sương mù', 'It\'s foggy, so drive slowly.', 'Weather'],
        ['cloudy', 'adjective', 'with a lot of clouds', 'nhiều mây', 'It was cloudy all day.', 'Weather'],
        ['thunderstorm', 'noun', 'a storm with loud noise and lightning', 'giông bão', 'There was a thunderstorm last night.', 'Weather'],
        ['friendly', 'adjective', 'kind and nice to other people', 'thân thiện', 'People in my town are friendly.', 'Town'],
        ['busy', 'adjective', 'full of people or traffic', 'đông đúc, nhộn nhịp', 'The streets are busy at 5 pm.', 'Town'],
        ['noisy', 'adjective', 'making a lot of noise', 'ồn ào', 'The city centre is noisy.', 'Town'],
        ['bored', 'adjective', 'feeling not interested', 'thấy chán', 'I get bored on long journeys.', 'Feelings'],
    ],
    gram=dict(
        name='-ed / -ing adjectives (F19) · enjoy + V-ing (F9) · It\'s vs It has', short='-ed / -ing · It\'s / It has',
        card='<p>📌 <b>-ed</b> = người cảm thấy: I\'m <b>interested</b> in art. · <b>-ing</b> = vật/việc gây ra: Art is <b>interesting</b>.</p>'
             '<p>📌 <b>It\'s</b> = It is (It\'s cloudy / It\'s a busy town) · <b>It has</b> = có (The town <b>has</b> a big park / <b>It\'s got</b> a cinema).</p>'
             '<p>📌 <b>enjoy / love / hate + V-ing</b>: I enjoy <b>shopping</b> at weekends.</p>',
        mcq=[
            ['The film was so ___ that I fell asleep.', ['bored', 'boring', 'bore'], 1, 'Gây chán → boring.'],
            ['I\'m very ___ in shopping centres.', ['interested', 'interesting', 'interest'], 0, 'Người → interested.'],
            ['___ very foggy this morning.', ['It has', 'It\'s', 'Its'], 1, 'It is foggy.'],
            ['My town ___ a big shopping centre.', ['is', 'has', 'have'], 1, 'Có → has.'],
            ['I enjoy ___ in the rain.', ['walk', 'to walk', 'walking'], 2, 'enjoy V-ing.'],
            ['We were ___ when we saw the thunderstorm.', ['frightened', 'frightening', 'frighten'], 0, 'Người → frightened.'],
        ],
        grub='Viết dạng đúng: -ed / -ing hoặc It\'s / It has.', grub_en='Complete the sentences.',
        gap=[
            ['The football match was really [[exciting]] (excite).', 'Gây phấn khích → -ing.'],
            ['I was [[surprised]] (surprise) to see snow in April.', 'Người → -ed.'],
            ['[[It\'s|It is]] a friendly town with lots of parks.', 'It is + N.'],
            ['Our school [[has]] got a new library.', 'has got.'],
            ['I hate [[waiting]] (wait) for the bus in the cold.', 'hate V-ing.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 3', tag='Part 3', icon='🛍️', title='My weekend hobby – 5 câu',
        rub='📌 Gạch chân từ khóa câu hỏi; cả A, B, C có thể được nhắc – đọc kỹ để chọn.',
        text='<p>My name is Daniel and I\'m a big fan of skateboarding. Every Saturday I go to the skate park behind the new shopping centre. My parents prefer me to go there because it\'s close to our flat and there are always adults around.</p>'
             '<p>When I started, I was really bad at it and I fell a lot. I felt embarrassed, but an older boy called Matt showed me some tricks. Now we go together. In winter, when it\'s cold and wet, the park is closed, so we skate in the car park of the shopping centre instead – the guards don\'t mind!</p>'
             '<p>Next month there\'s a competition. I\'m a bit nervous, but Matt says I have a good chance of winning.</p>',
        qs=[
            ['Why do Daniel\'s parents like the skate park?', ['It\'s near his home.', 'It\'s inside the shopping centre.', 'It\'s free.'], 0, 'close to our flat.'],
            ['How did Daniel feel when he started?', ['excited', 'embarrassed', 'bored'], 1, 'I felt embarrassed.'],
            ['Who is Matt?', ['Daniel\'s brother', 'a teacher at the park', 'an older skater'], 2, 'an older boy … showed me some tricks.'],
            ['What happens in bad weather?', ['They stay at home.', 'They skate in another place.', 'The guards stop them.'], 1, 'skate in the car park instead.'],
            ['What does Matt think about the competition?', ['Daniel could win.', 'Daniel shouldn\'t enter.', 'It will be too difficult.'], 0, 'a good chance of winning.'],
        ],
    ),
    dict=dict(
        short='Listening Part 3', title='Listening Part 3 – Holiday weather',
        segs=[
            [['Girl', 'How was your holiday in Scotland, Ben?'], ['Ben', 'The town was lovely and really [[friendly]], but the weather was [[awful]].'],
             ['Girl', 'Did it rain every day?'], ['Ben', 'No, but it was [[cloudy]] and [[foggy]] most mornings.']],
            [['Girl', 'Was there anything to do?'], ['Ben', 'Yes, there was a big [[shopping]] centre. One night there was a [[thunderstorm]] and the lights went out!'],
             ['Girl', 'That sounds scary!'], ['Ben', 'It was [[exciting]], actually.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='7', title='Speaking Part 1 + Part 2 – ôn trước mock test', pages='trang 74–77',
    sub='Free time · asking for repetition · talking about sport – dangerous / popular / boring · because (F8) · play / go / do (F15)',
    vtopic='speaking – free time & sport',
    vocab=[
        ['free time', 'noun', 'time when you are not working or studying', 'thời gian rảnh', 'What do you do in your free time?', 'Free time'],
        ['repeat', 'verb', 'to say something again', 'nhắc lại', 'Could you repeat that, please?', 'Speaking'],
        ['dangerous', 'adjective', 'can hurt you', 'nguy hiểm', 'Climbing is dangerous.', 'Sport'],
        ['popular', 'adjective', 'liked by many people', 'phổ biến', 'Football is very popular in Vietnam.', 'Sport'],
        ['team', 'noun', 'a group of people who play together', 'đội', 'I play in the school team.', 'Sport'],
        ['go swimming', 'phrase', 'go + V-ing for activities', 'đi bơi', 'We go swimming on Sundays.', 'Sport'],
        ['play badminton', 'phrase', 'play + ball games', 'chơi cầu lông', 'I play badminton with my dad.', 'Sport'],
        ['do karate', 'phrase', 'do + martial arts / exercise', 'tập karate', 'My sister does karate.', 'Sport'],
        ['relaxing', 'adjective', 'making you feel calm', 'thư giãn', 'Yoga is relaxing.', 'Opinions'],
        ['healthy', 'adjective', 'good for your body', 'tốt cho sức khỏe', 'Cycling is healthy.', 'Opinions'],
    ],
    gram=dict(
        name='play / go / do + sport (F15) · because (F8) · asking for repetition', short='play / go / do · because',
        card='<p>📌 <b>play</b> + môn có bóng: play football / tennis / basketball<br>📌 <b>go</b> + V-ing: go swimming / cycling / skating<br>📌 <b>do</b> + võ, thể dục: do karate / yoga / gymnastics</p>'
             '<p>📌 Nêu lý do: <b>I like … because …</b><br>📌 Không nghe rõ: <b>Sorry, could you say that again, please?</b> · <b>Could you repeat that?</b></p>',
        mcq=[
            ['I ___ tennis every Saturday.', ['go', 'play', 'do'], 1, 'play + ball game.'],
            ['We ___ cycling in the park.', ['go', 'play', 'do'], 0, 'go + V-ing.'],
            ['My brother ___ judo after school.', ['plays', 'goes', 'does'], 2, 'do + võ.'],
            ['I don\'t like climbing ___ it\'s dangerous.', ['so', 'because', 'and'], 1, 'Lý do → because.'],
            ['Sorry, could you ___ that again, please?', ['say', 'tell', 'speak'], 0, 'say that again.'],
            ['Which is the best answer to "Do you like sport?"', ['Yes.', 'Yes, I love it. I play football three times a week.', 'Sport is sport.'], 1, 'Trả lời đầy đủ.'],
        ],
        grub='Điền <b>play / go / do / because</b>.', grub_en='Complete with play, go, do or because.',
        gap=[
            ['Do you [[play]] basketball at school?', 'play + ball.'],
            ['In winter we [[go]] skating.', 'go + V-ing.'],
            ['My mum [[does]] yoga every morning.', 'do yoga; she → does.'],
            ['I like swimming [[because]] it\'s relaxing.', 'Lý do.'],
            ['Could you [[repeat]] the question, please?', 'repeat.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Speaking – chọn câu trả lời hay', tag='Speaking', icon='🗣️', title='Chọn câu trả lời tốt nhất – 6 câu',
        rub='📌 Trả lời nhiều hơn 1 từ, <b>luôn giải thích lý do</b>.',
        qs=[
            ['<i>What do you do in your free time?</i>', ['Football.', 'I usually play football with my friends in the park. It\'s fun.', 'Free time is good.'], 1, 'Đủ câu + chi tiết.'],
            ['<i>Do you think climbing is dangerous?</i>', ['Yes, because you can fall and hurt yourself.', 'Yes.', 'Climbing.'], 0, 'Lý do because.'],
            ['You didn\'t hear the question:', ['Sorry, could you repeat that, please?', 'Again!', 'No.'], 0, 'Lịch sự.'],
            ['<i>Which sport is the most popular in your country?</i>', ['Football is the most popular. Everyone watches it on TV.', 'Popular.', 'I don\'t know sport.'], 0, 'Có lý do.'],
            ['Partner says: <i>I think swimming is boring.</i> You:', ['I don\'t agree. I think it\'s relaxing.', 'Yes no.', 'Swimming.'], 0, 'Phản hồi + ý kiến.'],
            ['<i>Tell me something about your favourite sport.</i>', ['Badminton.', 'My favourite sport is badminton. I play it with my dad on Sundays because it\'s healthy and fun.', 'I like.'], 1, '3 ý.'],
        ],
    ),
    dict=dict(
        short='Speaking model', title='Nghe bài nói mẫu – Free time & sport',
        segs=[
            [['Examiner', 'What do you like doing in your free time?'], ['Student', 'I like [[playing]] badminton. I [[play]] with my dad on Sunday mornings.'],
             ['Examiner', 'Sorry?'], ['Student', 'Oh – could you [[repeat]] that, please?']],
            [['Student A', 'I think skateboarding is [[dangerous]]. What do you think?'],
             ['Student B', 'I don\'t agree. It\'s fun, and it\'s very [[popular]] with teenagers.'],
             ['Student A', 'I prefer swimming [[because]] it\'s [[healthy]].']],
        ],
    ),
))

BLOCKS.append(dict(
    days='11-12', title='Reading Part 4 + Listening Part 4', pages='trang 54–55, 70–71',
    sub='Make & do · plans & people · collocations make / do (F13) · be going to / present continuous (F20) · comparatives (F7)',
    vtopic='make & do, plans & people',
    vocab=[
        ['make a cake', 'phrase', 'to bake a cake', 'làm bánh', 'Let\'s make a cake for Dad.', 'Make'],
        ['make money', 'phrase', 'to earn money', 'kiếm tiền', 'He makes money by washing cars.', 'Make'],
        ['make a plan', 'phrase', 'to decide what to do', 'lập kế hoạch', 'We made a plan for the holiday.', 'Make'],
        ['do the washing-up', 'phrase', 'to wash dirty plates and cups', 'rửa bát', 'I do the washing-up after dinner.', 'Do'],
        ['do well', 'phrase', 'to be successful', 'làm tốt', 'She did well in her exams.', 'Do'],
        ['grade', 'noun', 'a mark for school work', 'điểm số', 'I got a good grade in maths.', 'Do'],
        ['intend', 'verb', 'to plan to do something', 'dự định', 'I intend to learn Japanese.', 'Plans'],
        ['arrange', 'verb', 'to plan and organise', 'sắp xếp', 'We arranged to meet at six.', 'Plans'],
        ['tall', 'adjective', 'higher than most people', 'cao', 'My brother is taller than me.', 'People'],
        ['curly', 'adjective', '(of hair) with lots of curves', 'xoăn', 'She has short curly hair.', 'People'],
    ],
    gram=dict(
        name='be going to / present continuous for plans (F20) · comparatives (F7)', short='Future plans · comparatives',
        card='<p>📌 <b>be going to + V0</b> – dự định: I\'m <b>going to make</b> a cake.<br>📌 <b>be + V-ing</b> – kế hoạch đã sắp xếp (có giờ/ngày): We\'re <b>meeting</b> at 6 tomorrow.</p>'
             '<p>📌 So sánh hơn: ngắn → <b>-er than</b> (taller than) · dài → <b>more … than</b> (more expensive than) · bất quy tắc: good → <b>better</b>, bad → <b>worse</b></p>',
        mcq=[
            ['Next year I ___ learn the guitar.', ['am going to', 'going to', 'will to'], 0, 'be going to.'],
            ['We ___ Grandma on Sunday – it\'s all arranged.', ['visit', 'are visiting', 'visited'], 1, 'Kế hoạch đã sắp xếp → present continuous.'],
            ['Tom is ___ than his sister.', ['tall', 'taller', 'more tall'], 1, '-er than.'],
            ['This game is ___ than that one.', ['more exciting', 'excitinger', 'most exciting'], 0, 'Tính từ dài → more.'],
            ['My grade was ___ than last time.', ['gooder', 'better', 'best'], 1, 'good → better.'],
            ['Who ___ the washing-up tonight?', ['is doing', 'is making', 'makes'], 0, 'do the washing-up.'],
        ],
        grub='Viết dạng đúng (so sánh hơn / going to / make / do).', grub_en='Complete the sentences.',
        gap=[
            ['I want to [[make]] some money in the holidays.', 'make money.'],
            ['She always [[does]] well in science.', 'do well.'],
            ['My hair is [[curlier]] (curly) than my mum\'s.', 'y → ier.'],
            ['We\'re [[going]] to watch a film tonight.', 'be going to.'],
            ['The train is [[faster]] (fast) than the bus.', 'fast → faster.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 4', tag='Part 4', icon='🧁', title='A cake sale – cloze 6 câu',
        rub='📌 Chú ý <b>make / do</b> và cụm từ cố định. Đọc cả câu rồi chọn.',
        text='<p>Last month, students at Park School decided to (1) ___ some money for a children\'s hospital. They (2) ___ a plan to have a cake sale. Everyone (3) ___ cakes at home and brought them to school. Some students (4) ___ posters to put on the walls. The sale was a big success and they made £500 – much (5) ___ than they hoped. The headteacher said they had (6) ___ very well.</p>',
        qs=[
            ['(1)', ['do', 'make', 'have'], 1, 'make money.'],
            ['(2)', ['made', 'did', 'took'], 0, 'make a plan.'],
            ['(3)', ['did', 'made', 'cooked'], 1, 'make cakes.'],
            ['(4)', ['drew', 'wrote', 'did'], 0, 'drew posters (vẽ).'],
            ['(5)', ['more', 'most', 'many'], 0, 'more than.'],
            ['(6)', ['made', 'done', 'got'], 1, 'do well → had done well.'],
        ],
    ),
    dict=dict(
        short='Listening Part 4', title='Listening Part 4 – Weekend plans',
        segs=[
            [['Boy', 'What are you doing on Saturday, Ella?'], ['Ella', 'I\'m [[going]] to make a birthday cake for my sister.']],
            [['Girl', 'Which one is your cousin?'], ['Boy', 'The [[tall]] boy with [[curly]] hair. He\'s [[older]] than me.']],
            [['Mum', 'Have you done your homework?'], ['Boy', 'Yes, and I\'m [[doing]] the washing-up now. Then I\'m [[meeting]] Sam at six.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='13-14', title='Reading Part 5 + Listening Part 5', pages='trang 56–57, 72–73',
    sub='Common expressions · hobbies · auxiliaries be / do / have (F2, F3) · prepositions (F4) · a / an, his / her (F12)',
    vtopic='expressions & hobbies',
    vocab=[
        ['at lunchtime', 'phrase', 'in the middle of the day when you eat', 'vào giờ ăn trưa', 'I play chess at lunchtime.', 'Expressions'],
        ['by train', 'phrase', 'using a train to travel', 'bằng tàu hỏa', 'We went to Hue by train.', 'Expressions'],
        ['on a trip', 'phrase', 'travelling somewhere for a short time', 'đi chuyến đi', 'Our class is on a trip today.', 'Expressions'],
        ['acting', 'noun', 'performing in plays or films', 'diễn xuất', 'She loves acting in the school play.', 'Hobbies'],
        ['costume', 'noun', 'special clothes for a play or party', 'trang phục biểu diễn', 'I wore a pirate costume.', 'Hobbies'],
        ['keyboard', 'noun', 'an electric musical instrument like a piano', 'đàn phím điện', 'He plays the keyboard in a band.', 'Hobbies'],
        ['sailing', 'noun', 'travelling on water in a boat with sails', 'chèo thuyền buồm', 'We go sailing on the lake.', 'Hobbies'],
        ['brush', 'noun', 'a thing used for painting', 'cọ vẽ', 'I need a thin brush.', 'Hobbies'],
        ['cooker', 'noun', 'a machine for cooking (not a person!)', 'bếp nấu', 'Turn off the cooker.', 'Hobbies'],
        ['cook', 'noun', 'a person who cooks', 'đầu bếp', 'My dad is a great cook.', 'Hobbies'],
    ],
    gram=dict(
        name='Auxiliaries be / do / have (F2, F3) · prepositions (F4) · a / an / his / her (F12)', short='Auxiliaries · prepositions',
        card='<p>📌 Trợ động từ: <b>be</b> (is/are/was) + V-ing · <b>do/does/did</b> + V0 (câu hỏi, phủ định) · <b>have/has</b> + V3</p>'
             '<p>📌 Giới từ: <b>at</b> lunchtime · <b>in</b> the evening · <b>by</b> train/bus · <b>on</b> a trip / <b>on</b> foot</p>'
             '<p>📌 <b>a</b> + phụ âm (a costume) · <b>an</b> + nguyên âm (an actor) · <b>his</b> (của anh ấy) / <b>her</b> (của cô ấy)</p>',
        mcq=[
            ['___ you ever seen a play?', ['Do', 'Have', 'Are'], 1, 'ever + have + V3.'],
            ['What ___ she doing now?', ['does', 'is', 'has'], 1, 'is + V-ing.'],
            ['We went to the beach ___ bus.', ['by', 'on', 'in'], 0, 'by bus.'],
            ['I usually read ___ the evening.', ['at', 'on', 'in'], 2, 'in the evening.'],
            ['He wants to be ___ actor.', ['a', 'an', 'the'], 1, 'an + nguyên âm.'],
            ['Mai loves painting. ___ brushes are on the table.', ['His', 'Her', 'Their'], 1, 'Mai (nữ) → Her.'],
        ],
        grub='Điền <b>1 từ</b>.', grub_en='Write ONE word.',
        gap=[
            ['[[Did]] you go sailing last summer?', 'Quá khứ → Did.'],
            ['My brother [[is]] learning to play the keyboard.', 'is + V-ing.'],
            ['We met [[at]] lunchtime.', 'at lunchtime.'],
            ['Tom lost [[his]] costume before the play.', 'Tom → his.'],
            ['She [[has]] painted ten pictures this year.', 'has + V3.'],
        ],
    ),
    read=dict(
        kind='open', short='Reading Part 5', tag='Part 5', icon='✉️', title='Email from Alice – open cloze 6 chỗ trống',
        rub='📌 Nhìn trước và sau chỗ trống: cần trợ động từ? giới từ? đại từ? Chỉ viết <b>1 từ</b>.',
        text='<p>Hi Kate,</p><p>How [[are]] you? I\'m writing to tell you about my new hobby – acting! I joined the drama club [[at]] school last month. We meet every Tuesday [[in]] the evening. Next week we [[are|\'re]] going on a trip to London to see a real play. We\'re going [[by]] train. My mum made me [[a]] costume for our show in June – it\'s amazing!</p><p>Write soon,<br>Alice</p>',
        ex='<b>Đáp án:</b> (1) are – How are you? · (2) at – at school · (3) in – in the evening · (4) are – be going to · (5) by – by train · (6) a – a costume.',
    ),
    dict=dict(
        short='Listening Part 5', title='Listening Part 5 – Hobbies',
        segs=[
            [['Girl', 'What does your brother do in his free time?'], ['Boy', 'He plays the [[keyboard]] in a band. And my sister loves [[acting]].']],
            [['Girl', 'Does your dad have a hobby?'], ['Boy', 'He goes [[sailing]] at the weekend. And Mum is a great [[cook]].']],
            [['Girl', 'What about you?'], ['Boy', 'I love painting. I\'ve just bought a new [[brush]] and some paints.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='15-16', title='Writing Part 6 (email) + Part 7 (story)', pages='trang 58–61',
    sub='Messages & emails · picture story · question words (F16) · time expressions (F8) · punctuation & direct speech (F23②)',
    vtopic='messages & time expressions',
    vocab=[
        ['message', 'noun', 'a short piece of writing you send to someone', 'tin nhắn', 'I sent you a message.', 'Messages'],
        ['reply', 'verb', 'to answer', 'trả lời', 'Please reply to my email.', 'Messages'],
        ['invitation', 'noun', 'a request to come to a party or event', 'lời mời', 'Thanks for the invitation!', 'Messages'],
        ['last summer', 'phrase', 'in the summer of last year', 'mùa hè năm ngoái', 'Last summer we went to Da Nang.', 'Time'],
        ['after lunch', 'phrase', 'when lunch finished', 'sau bữa trưa', 'After lunch we went to the beach.', 'Time'],
        ['next', 'adverb', 'after that', 'tiếp theo', 'Next, we visited the zoo.', 'Time'],
        ['in the end', 'phrase', 'finally', 'cuối cùng', 'In the end we found the key.', 'Time'],
        ['shout', 'verb', 'to say something very loudly', 'hét lên', '"Help!" he shouted.', 'Story'],
        ['surprised', 'adjective', 'feeling that something is unexpected', 'ngạc nhiên', 'She was surprised to see us.', 'Story'],
        ['lost', 'adjective', 'not able to find the way', 'bị lạc', 'We got lost in the forest.', 'Story'],
    ],
    gram=dict(
        name='Question words (F16) · punctuation – direct speech (F23②) · past simple negative (F17②)', short='Question words · punctuation',
        card='<p>📌 <b>What</b> (cái gì) · <b>Where</b> (ở đâu) · <b>When</b> (khi nào) · <b>Who</b> (ai) · <b>Why</b> (tại sao) · <b>Which</b> (cái nào) · <b>How</b> (thế nào)</p>'
             '<p>📌 Lời nói trực tiếp: <b>"Where are you?" asked Mum.</b> · <b>"I\'m lost!" shouted Tom.</b> – dấu ngoặc kép, dấu phẩy/chấm hỏi bên trong.</p>'
             '<p>📌 Phủ định quá khứ: <b>didn\'t + V0</b>: We <b>didn\'t find</b> the dog.</p>',
        mcq=[
            ['___ did you go last summer? – To the beach.', ['What', 'Where', 'Who'], 1, 'Nơi → Where.'],
            ['___ is your birthday? – In May.', ['When', 'Which', 'How'], 0, 'Thời gian → When.'],
            ['___ didn\'t you come? – Because I was ill.', ['What', 'Why', 'Who'], 1, 'Lý do → Why.'],
            ['Which is correctly punctuated?', ['"Help! shouted Tom."', '"Help!" shouted Tom.', 'Help! "shouted Tom".'], 1, 'Dấu ngoặc bao lời nói.'],
            ['We ___ the way home.', ['didn\'t found', 'didn\'t find', 'not found'], 1, 'didn\'t + V0.'],
            ['___ of these bags is yours?', ['Which', 'What', 'Who'], 0, 'Chọn trong số → Which.'],
        ],
        grub='Điền <b>từ để hỏi</b> hoặc dạng đúng.', grub_en='Complete the sentences.',
        gap=[
            ['[[Who]] did you go to the party with? – My cousin.', 'Người → Who.'],
            ['[[How]] did you get there? – By bus.', 'Phương tiện → How.'],
            ['[[What]] time does the film start?', 'What time.'],
            ['They [[didn\'t|did not]] (not / see) the bus coming.', 'didn\'t + V0.'],
            ['[[In]] the end, everyone was happy.', 'In the end.'],
        ],
    ),
    read=dict(
        kind='write', short='Writing Part 6 – Email', tag='Part 6', icon='✍️', title='Reply to Jack\'s invitation – 25+ từ',
        rub='✍️ Trả lời <b>đủ 3 ý</b>, 25+ từ, có lời chào và lời kết.',
        qtitle='Chọn tiêu đề đúng cho tin nhắn', qrub='Đọc tin nhắn và chọn tiêu đề phù hợp nhất.',
        qs=[
            ['<i>Can you come to my house on Saturday? We\'re having a barbecue in the garden.</i>', ['An invitation', 'A thank-you message', 'An apology'], 0, 'Mời → invitation.'],
            ['<i>Thanks for the lovely present. I really like it!</i>', ['An invitation', 'A thank-you message', 'Asking for help'], 1, 'Cảm ơn.'],
            ['<i>I\'m sorry I missed your party. I was ill.</i>', ['An apology', 'An invitation', 'A plan'], 0, 'Xin lỗi.'],
        ],
        write=dict(
            min=25,
            task='<p>Your English friend Jack has invited you to his birthday party next Saturday.</p><p>Write an email to Jack. Say:</p><ul><li>thank you for the invitation</li><li>who will come with you</li><li>what present you will bring</li></ul><p>Write <b>25 words or more</b>.</p>',
            check=['Có lời chào <b>Hi Jack,</b> và lời kết', 'Đủ 3 ý: cảm ơn – đi cùng ai – mang quà gì', '25+ từ', 'Kiểm tra dấu câu'],
            model='<p>Hi Jack,</p><p>Thanks for the invitation to your party! I\'d love to come. My brother Huy will come with me because he wants to meet you. I\'m going to bring you a football book.</p><p>See you on Saturday,<br>Nam</p><p><i>(40 từ)</i></p>',
        ),
    ),
    dict=dict(
        short='Picture story', title='Nghe truyện mẫu Writing Part 7 – Lost in the park',
        segs=[
            [['Narrator', '[[Last]] summer Ana went to the park with her little brother Leo.'],
             ['Narrator', '[[After]] lunch, Leo ran after a ball and got [[lost]].']],
            [['Narrator', '"Leo! Where are you?" Ana [[shouted]].'],
             ['Narrator', '[[In]] the end, a police officer found Leo next to the lake. Ana was very [[happy]].']],
        ],
    ),
))

BLOCKS.append(dict(
    days='17', title='Tổng ôn Test 2 – lỗi sai thường gặp', pages='trang 44–77',
    sub='Ôn to V / V-ing (F6, F9) · adverbs of frequency (F14) · comparatives (F7) · question words (F16) · punctuation (F23②)',
    vtopic='ôn tập Test 2',
    vocab=[
        ['revise', 'verb', 'to study again before a test', 'ôn bài', 'I need to revise tonight.', 'Review'],
        ['concentrate', 'verb', 'to think carefully about one thing', 'tập trung', 'Please concentrate!', 'Review'],
        ['brilliant', 'adjective', 'very good', 'tuyệt vời', 'Your story is brilliant.', 'Review'],
        ['awful', 'adjective', 'very bad', 'tệ', 'The food was awful.', 'Review'],
        ['popular', 'adjective', 'liked by many people', 'phổ biến', 'Badminton is popular.', 'Review'],
        ['dangerous', 'adjective', 'can hurt you', 'nguy hiểm', 'Don\'t swim there – it\'s dangerous.', 'Review'],
        ['arrange', 'verb', 'to plan and organise', 'sắp xếp', 'Let\'s arrange a meeting.', 'Review'],
        ['costume', 'noun', 'special clothes for a play', 'trang phục', 'I need a costume for the play.', 'Review'],
        ['invitation', 'noun', 'a request to come to an event', 'lời mời', 'Thanks for the invitation.', 'Review'],
        ['surprised', 'adjective', 'feeling something is unexpected', 'ngạc nhiên', 'I was surprised.', 'Review'],
    ],
    gram=dict(
        name='Tìm và sửa lỗi sai thường gặp – Test 2', short='Sửa lỗi sai',
        card='<p>📌 <s>I enjoy to swim</s> → I enjoy <b>swimming</b> · <s>I want go</s> → I want <b>to go</b><br>📌 <s>She is always late always</s> → She <b>is always</b> late<br>'
             '📌 <s>more bigger</s> → <b>bigger</b> · <s>more good</s> → <b>better</b><br>📌 <s>Where you live?</s> → Where <b>do</b> you live?</p>',
        mrub='✅ Chọn câu <b>đúng</b>.',
        mcq=[
            ['Chọn câu đúng:', ['I enjoy to read comics.', 'I enjoy reading comics.', 'I enjoy read comics.'], 1, 'enjoy V-ing.'],
            ['Chọn câu đúng:', ['She wants be a doctor.', 'She wants to be a doctor.', 'She wants being a doctor.'], 1, 'want to V0.'],
            ['Chọn câu đúng:', ['I go never to the gym.', 'I never go to the gym.', 'Never I go to the gym.'], 1, 'never trước V.'],
            ['Chọn câu đúng:', ['My bag is more heavy than yours.', 'My bag is heavier than yours.', 'My bag is heavyer than yours.'], 1, 'heavy → heavier.'],
            ['Chọn câu đúng:', ['Where you went yesterday?', 'Where did you go yesterday?', 'Where did you went yesterday?'], 1, 'did + V0.'],
            ['Chọn câu đúng:', ['This is the better film I\'ve seen.', 'This is the best film I\'ve seen.', 'This is the most good film.'], 1, 'So sánh nhất → best.'],
        ],
        gtitle='Sửa lỗi sai', grub='Mỗi câu có <b>1 từ sai</b>. Viết từ đúng.', grub_en='Correct the mistake.',
        gap=[
            ['I hope seeing you soon. → I hope [[to see]] you soon.', 'hope to V0.'],
            ['He usually are tired. → He usually [[is]] tired.', 'he → is.'],
            ['Today is more hot than yesterday. → Today is [[hotter]] than yesterday.', 'hot → hotter.'],
            ['What time you get up? → What time [[do]] you get up?', 'Trợ động từ do.'],
            ['We didn\'t went out. → We didn\'t [[go]] out.', 'didn\'t + V0.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Mixed exam practice', tag='Mixed', icon='🧠', title='Ôn chiến thuật Listening 5 phần',
        rub='📌 Chọn câu đúng về <b>cách làm bài</b> các phần Listening.',
        qs=[
            ['Listening Part 1 (tranh): Thường…', ['chỉ 1 tranh được nhắc', 'cả 3 tranh đều được nhắc, chỉ 1 đúng', 'không tranh nào được nhắc'], 1, 'Cả 3 được nhắc.'],
            ['Listening Part 2 (điền form): Trước khi nghe nên…', ['đoán loại thông tin cần điền', 'đọc to bài', 'chọn đáp án ngẫu nhiên'], 0, 'Đoán: ngày, giờ, tên, số…'],
            ['Part 2: Tên riêng sẽ…', ['được đánh vần', 'không bao giờ có', 'được viết sẵn'], 0, 'Được đánh vần.'],
            ['Part 3 (hội thoại dài): Cần chú ý…', ['người nói nào được hỏi', 'chỉ từ đầu tiên', 'giọng to nhất'], 0, 'Câu hỏi về ai.'],
            ['Part 5 (nối): Mỗi đáp án dùng…', ['nhiều lần', '1 lần', '2 lần'], 1, 'Mỗi đáp án 1 lần.'],
            ['Mỗi bài được nghe…', ['1 lần', '2 lần', '3 lần'], 1, 'Nghe 2 lần.'],
        ],
    ),
    dict=dict(
        short='Review', title='Dictation ôn tập – Our drama club',
        segs=[
            [['Narrator', 'Our drama club meets [[every]] Tuesday after school. I [[enjoy]] acting because it\'s fun.'],
             ['Narrator', 'Last week we [[arranged]] a show for our parents.']],
            [['Narrator', 'My costume was [[brilliant]], but I forgot my words!'],
             ['Narrator', 'Everyone was [[surprised]] when the teacher started to sing.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='21-22', title='Practice Test 4: Part 1 + Part 2 (Reading & Listening)', pages='trang 94–97, 104–106',
    sub='Notices · cookery books for young people · dance competition · paraphrase · past simple (F17) · spelling (F4)',
    vtopic='cooking & dancing',
    vocab=[
        ['recipe', 'noun', 'instructions for cooking something', 'công thức nấu ăn', 'This recipe is easy to follow.', 'Cooking'],
        ['ingredient', 'noun', 'one of the foods you use to make a dish', 'nguyên liệu', 'You only need four ingredients.', 'Cooking'],
        ['chef', 'noun', 'a professional cook', 'đầu bếp', 'The chef wrote a cookery book.', 'Cooking'],
        ['bake', 'verb', 'to cook in an oven', 'nướng (lò)', 'Let\'s bake some cookies.', 'Cooking'],
        ['author', 'noun', 'a person who writes a book', 'tác giả', 'The author is only sixteen.', 'Cooking'],
        ['competition', 'noun', 'an event where people try to win', 'cuộc thi', 'We entered a dance competition.', 'Dance'],
        ['judge', 'noun', 'a person who decides who wins', 'giám khảo', 'The judges loved our dance.', 'Dance'],
        ['rehearse', 'verb', 'to practise for a show', 'tập dượt', 'We rehearse every Friday.', 'Dance'],
        ['prize', 'noun', 'something you get for winning', 'giải thưởng', 'First prize is a trip to Paris.', 'Dance'],
        ['hall', 'noun', 'a large room for events', 'hội trường', 'The show is in the school hall.', 'Dance'],
    ],
    gram=dict(
        name='Past simple – regular & irregular (F17) · spelling numbers & names (F4)', short='Past simple · spelling',
        card='<p>📌 Có quy tắc: <b>V-ed</b> (cooked, danced, stopped, tried) · Bất quy tắc: write → <b>wrote</b>, sell → <b>sold</b>, teach → <b>taught</b>, begin → <b>began</b></p>'
             '<p>📌 Chính tả -ed: dance → danc<b>ed</b> · stop → stop<b>ped</b> · try → tr<b>ied</b> · play → play<b>ed</b></p>',
        mcq=[
            ['She ___ her first cookery book at 14.', ['writed', 'wrote', 'written'], 1, 'write → wrote.'],
            ['They ___ for three months before the competition.', ['rehearsed', 'rehearse', 'rehearsing'], 0, 'Quá khứ -ed.'],
            ['The book ___ 10,000 copies.', ['selled', 'sold', 'sells'], 1, 'sell → sold.'],
            ['We ___ to make pizza but it went wrong.', ['tryed', 'tried', 'tryied'], 1, 'y → ied.'],
            ['The bus ___ suddenly.', ['stoped', 'stopped', 'stops'], 1, 'Gấp đôi p.'],
            ['The competition ___ at 6 pm.', ['began', 'begun', 'beginned'], 0, 'begin → began.'],
        ],
        grub='Viết động từ ở <b>quá khứ đơn</b>.', grub_en='Write the past simple.',
        gap=[
            ['My grandma [[taught]] (teach) me to bake bread.', 'teach → taught.'],
            ['We [[danced]] (dance) for two hours.', 'dance → danced.'],
            ['The judges [[chose]] (choose) our team!', 'choose → chose.'],
            ['I [[planned]] (plan) the menu.', 'plan → planned.'],
            ['They [[won]] (win) first prize.', 'win → won.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 2', tag='Part 2', icon='📖', title='Three young cookery book writers – 6 câu',
        rub='📌 Đọc lướt 3 đoạn, tìm thông tin cùng nghĩa.',
        text='<h3>A Freya, 15</h3><p>Freya\'s book has easy recipes for busy students. Every recipe takes less than 20 minutes. She tested all of them on her friends first. She writes a cooking blog too.</p>'
             '<h3>B Omar, 16</h3><p>Omar learnt to cook with his grandfather, who was a chef. His book has recipes from many different countries. He took all the photos in the book himself.</p>'
             '<h3>C Lucy, 14</h3><p>Lucy is the youngest author. Her book is about baking cakes and cookies. She sold over 5,000 copies in the first month, and now she\'s writing a second book.</p>',
        qs=[
            ['Whose recipes are quick to make?', ['A Freya', 'B Omar', 'C Lucy'], 0, 'less than 20 minutes.'],
            ['Who learnt from a family member?', ['A Freya', 'B Omar', 'C Lucy'], 1, 'grandfather.'],
            ['Who is working on another book?', ['A Freya', 'B Omar', 'C Lucy'], 2, 'writing a second book.'],
            ['Who asked people to try the food?', ['A Freya', 'B Omar', 'C Lucy'], 0, 'tested … on her friends.'],
            ['Whose book has food from around the world?', ['A Freya', 'B Omar', 'C Lucy'], 1, 'many different countries.'],
            ['Whose book sold very well quickly?', ['A Freya', 'B Omar', 'C Lucy'], 2, '5,000 copies first month.'],
        ],
    ),
    dict=dict(
        short='Listening Part 2', title='Listening Part 2 – Dance competition',
        segs=[
            [['Woman', 'The dance competition is on [[Friday]] the [[twentieth|20th]] of June.'],
             ['Woman', 'It takes place in the town [[hall]] on Green Street.']],
            [['Woman', 'Each team can have up to [[eight|8]] dancers. Entry costs [[twelve|12]] pounds per team.'],
             ['Woman', 'The first prize is a trip to [[London]]. Send your forms to Mrs [[Carter]] – C-A-R-T-E-R.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='23-24', title='Practice Test 4: Part 3 + Part 4 (Reading & Listening)', pages='trang 98–100, 107–108',
    sub='Ocean View Hotel · class party · Museum of Childhood · past simple vs present perfect (F2③) · phrasal verbs (F10, F13)',
    vtopic='hotels, parties & museums',
    vocab=[
        ['view', 'noun', 'what you can see from a place', 'quang cảnh', 'Our room had a sea view.', 'Hotel'],
        ['reception', 'noun', 'the desk where you arrive in a hotel', 'quầy lễ tân', 'Leave your key at reception.', 'Hotel'],
        ['amazing', 'adjective', 'very surprising and good', 'tuyệt vời', 'The breakfast was amazing.', 'Hotel'],
        ['check in', 'phrasal verb', 'to arrive and register at a hotel', 'nhận phòng', 'We checked in at 3 pm.', 'Hotel'],
        ['look forward to', 'phrasal verb', 'to feel happy about something in the future', 'mong chờ', 'I\'m looking forward to the party.', 'Party'],
        ['set up', 'phrasal verb', 'to prepare equipment or a place', 'bày, dựng', 'We set up the tables.', 'Party'],
        ['tidy up', 'phrasal verb', 'to make a place clean and neat', 'dọn dẹp', 'Let\'s tidy up after the party.', 'Party'],
        ['childhood', 'noun', 'the time when you are a child', 'thời thơ ấu', 'He had a happy childhood.', 'Museum'],
        ['collection', 'noun', 'a group of similar things kept together', 'bộ sưu tập', 'The museum has a toy collection.', 'Museum'],
        ['go back', 'phrasal verb', 'to return', 'quay lại', 'I want to go back next year.', 'Museum'],
    ],
    gram=dict(
        name='Past simple vs present perfect (F2③) · phrasal verbs (F10)', short='Past vs present perfect · phrasal verbs',
        card='<p>📌 <b>Quá khứ đơn</b> + thời điểm: We <b>stayed</b> there <b>last July</b>.<br>📌 <b>Hiện tại hoàn thành</b> – trải nghiệm / kết quả: I\'ve <b>never stayed</b> in a hotel. She\'s <b>just checked in</b>.</p>'
             '<p>📌 Phrasal verbs: check in · set up · tidy up · look forward to + V-ing · go back · get up · put on · take off</p>',
        mcq=[
            ['We ___ at the Ocean View Hotel last summer.', ['have stayed', 'stayed', 'stay'], 1, 'last summer → quá khứ.'],
            ['I ___ never ___ such a beautiful view.', ['have / seen', 'did / see', 'was / seen'], 0, 'never → have seen.'],
            ['Can you help me ___ the tables for the party?', ['set up', 'set off', 'set in'], 0, 'set up.'],
            ['I\'m looking forward to ___ you.', ['see', 'seeing', 'saw'], 1, 'look forward to + V-ing.'],
            ['We must ___ the classroom before we leave.', ['tidy up', 'tidy on', 'tidy off'], 0, 'tidy up.'],
            ['Have you ___ been to the Museum of Childhood?', ['ever', 'yet', 'ago'], 0, 'ever.'],
        ],
        grub='Điền <b>1 từ</b> (giới từ / trợ động từ / dạng động từ).', grub_en='Write ONE word.',
        gap=[
            ['We checked [[in]] at reception.', 'check in.'],
            ['She [[has|\'s]] just arrived at the hotel.', 'has just + V3.'],
            ['They [[went]] back to the museum two weeks ago.', 'ago → went.'],
            ['I\'m looking forward [[to]] the class party.', 'look forward to.'],
            ['Please tidy [[up]] your room.', 'tidy up.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 3', tag='Part 3', icon='🏨', title='An amazing stay by the sea – 5 câu',
        rub='📌 Gạch chân từ khóa trong câu hỏi; chú ý ý kiến và cảm xúc của người viết.',
        text='<p>Last summer my family stayed at a hotel by the sea for a week. When we checked in, the receptionist told us there was a problem with our room, so she gave us a bigger one with a balcony instead! From the balcony we could see the sea and, one evening, some dolphins.</p>'
             '<p>The hotel had a swimming pool, but I preferred swimming in the sea because the water was warm and clear. My little sister was a bit scared of the waves, so she stayed in the pool with Dad.</p>'
             '<p>The only thing I didn\'t like was the food in the restaurant – it was expensive and quite boring. We usually ate at a small café in the village. I\'ve never had such good fish! I really want to go back next year.</p>',
        qs=[
            ['What happened when the family arrived?', ['They had to wait for a room.', 'They got a better room.', 'Their room had no balcony.'], 1, 'gave us a bigger one with a balcony.'],
            ['Why did the writer swim in the sea?', ['The pool was closed.', 'The sea was nice and warm.', 'Dad told him to.'], 1, 'water was warm and clear.'],
            ['Why did the writer\'s sister stay in the pool?', ['She was afraid of the waves.', 'She couldn\'t swim.', 'She was tired.'], 0, 'scared of the waves.'],
            ['What did the writer think of the hotel restaurant?', ['It was cheap.', 'It wasn\'t very good.', 'It had great fish.'], 1, 'expensive and quite boring.'],
            ['How does the writer feel about the holiday?', ['He wants to return.', 'He prefers holidays in the city.', 'He was bored.'], 0, 'want to go back.'],
        ],
    ),
    dict=dict(
        short='Listening Part 3', title='Listening Part 3 – Tommy & Olga plan the class party',
        segs=[
            [['Olga', 'Tommy, when shall we have the class party?'], ['Tommy', 'What about the last [[Friday]] of term?'],
             ['Olga', 'Good idea. Who will [[set]] up the room?'], ['Tommy', 'I can do it with [[Ben]].']],
            [['Olga', 'And food?'], ['Tommy', 'Everyone can bring something. I\'ll [[bake]] a cake.'],
             ['Olga', 'Great. I\'m really looking [[forward]] to it!'], ['Tommy', 'Me too. But we must [[tidy]] up afterwards.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='25-26', title='Practice Test 4: Part 5 + Writing Part 6–7', pages='trang 101–103, 109',
    sub='Email about piano lessons · presents from Europe · pronouns (F12) · who / which / where (F11) · than / most (F7)',
    vtopic='music lessons & travel presents',
    vocab=[
        ['lesson', 'noun', 'a time when you are taught something', 'buổi học', 'I have a piano lesson on Monday.', 'Music'],
        ['piano', 'noun', 'a large musical instrument with black and white keys', 'đàn piano', 'She plays the piano well.', 'Music'],
        ['teacher', 'noun', 'a person who teaches', 'giáo viên', 'My piano teacher is patient.', 'Music'],
        ['patient', 'adjective', 'able to wait calmly', 'kiên nhẫn', 'Be patient – you\'ll get better.', 'Music'],
        ['present', 'noun', 'something you give to someone', 'món quà', 'I bought presents for my family.', 'Travel'],
        ['scarf', 'noun', 'a long piece of cloth you wear round your neck', 'khăn quàng', 'I bought Mum a scarf in Paris.', 'Travel'],
        ['chocolate', 'noun', 'a sweet brown food', 'sô-cô-la', 'Belgian chocolate is delicious.', 'Travel'],
        ['postcard', 'noun', 'a card with a picture that you send by post', 'bưu thiếp', 'I sent Grandma a postcard.', 'Travel'],
        ['Europe', 'noun', 'the continent with France, Spain, Italy…', 'châu Âu', 'We travelled around Europe.', 'Travel'],
        ['fridge magnet', 'noun', 'a small souvenir that sticks to the fridge', 'nam châm tủ lạnh', 'I collect fridge magnets.', 'Travel'],
    ],
    gram=dict(
        name='than / the most (F7) · pronouns (F12) · who / which / where (F11)', short='Comparatives · relatives',
        card='<p>📌 So sánh hơn: <b>cheaper than</b> · <b>more beautiful than</b> · So sánh nhất: <b>the cheapest</b> · <b>the most beautiful</b></p>'
             '<p>📌 who (người) · which (vật) · where (nơi) · Đại từ: me / him / her / us / them</p>',
        mcq=[
            ['Paris was ___ city we visited.', ['the most beautiful', 'more beautiful', 'beautifuler'], 0, 'So sánh nhất.'],
            ['The scarf was ___ than the bag.', ['cheaper', 'cheapest', 'more cheap'], 0, 'cheap → cheaper.'],
            ['Anne is the girl ___ teaches me piano.', ['which', 'who', 'where'], 1, 'Người → who.'],
            ['Rome is the city ___ I bought the postcard.', ['where', 'which', 'who'], 0, 'Nơi → where.'],
            ['I gave the chocolate to my parents. They loved ___.', ['them', 'it', 'its'], 1, 'chocolate (không đếm được) → it.'],
            ['My piano teacher is ___ patient person I know.', ['the most', 'more', 'most'], 0, 'the most + adj.'],
        ],
        grub='Điền <b>1 từ</b>.', grub_en='Write ONE word.',
        gap=[
            ['Spain was [[hotter]] (hot) than France.', 'hot → hotter.'],
            ['This is the [[best]] (good) chocolate in the world!', 'good → best.'],
            ['I bought a magnet [[which|that]] has a picture of the Eiffel Tower.', 'Vật → which.'],
            ['Anne is very patient with [[me]] when I make mistakes.', 'Tân ngữ → me.'],
            ['My brother plays the piano [[better]] than me.', 'well → better.'],
        ],
    ),
    read=dict(
        kind='open', short='Reading Part 5', tag='Part 5', icon='✉️', title='Email from Gemma – open cloze 6 chỗ trống',
        rub='📌 Chỉ viết <b>1 từ</b>. Đoán loại từ cần điền.',
        text='<p>Hi Anne,</p><p>I\'m writing to ask [[about]] piano lessons. My friend Sara told me that you [[are|\'re]] a great teacher. I\'ve played the piano [[for]] two years, but I want to get better. '
             'Could you give me lessons on Saturday mornings? I\'m free [[from]] nine to twelve. Please tell me how [[much]] the lessons cost. I\'m looking forward to hearing from [[you]].</p><p>Best wishes,<br>Gemma</p>',
        ex='<b>Đáp án:</b> (1) about – ask about · (2) are – you are · (3) for – for two years · (4) from – from … to · (5) much – how much · (6) you – hearing from you.',
    ),
    dict=dict(
        short='Listening Part 5', title='Listening Part 5 – Presents from a trip around Europe',
        segs=[
            [['Girl', 'What did you buy on your trip, Max?'], ['Max', 'I bought my mum a [[scarf]] in Paris. And for Dad, some [[chocolate]] from Belgium.']],
            [['Girl', 'What about your sister?'], ['Max', 'She collects [[fridge]] magnets, so I got her one in Rome.']],
            [['Girl', 'And your grandma?'], ['Max', 'I sent her a [[postcard]] from every city. She said it was the [[best]] present!']],
        ],
    ),
))

BLOCKS.append(dict(
    days='27', title='Tổng ôn Test 2 + Practice Test 4', pages='Training Test 2 + Practice Test 4',
    sub='Ôn chiến thuật 12 dạng bài + lỗi sai từ mock test 1–2',
    vtopic='ôn tập Test 2 + Practice Test 4',
    vocab=[
        ['ingredient', 'noun', 'a food used to make a dish', 'nguyên liệu', 'Check the ingredients.', 'Review'],
        ['rehearse', 'verb', 'to practise for a show', 'tập dượt', 'We need to rehearse more.', 'Review'],
        ['view', 'noun', 'what you can see from a place', 'quang cảnh', 'What a view!', 'Review'],
        ['patient', 'adjective', 'able to wait calmly', 'kiên nhẫn', 'Please be patient.', 'Review'],
        ['popular', 'adjective', 'liked by many people', 'phổ biến', 'This café is popular.', 'Review'],
        ['concentrate', 'verb', 'to think carefully', 'tập trung', 'I can\'t concentrate.', 'Review'],
        ['awful', 'adjective', 'very bad', 'tệ', 'What awful weather!', 'Review'],
        ['collection', 'noun', 'a group of similar things', 'bộ sưu tập', 'He has a stamp collection.', 'Review'],
        ['invitation', 'noun', 'a request to come to an event', 'lời mời', 'I got an invitation.', 'Review'],
        ['arrange', 'verb', 'to plan', 'sắp xếp', 'We arranged a trip.', 'Review'],
    ],
    gram=dict(
        name='Tổng ôn ngữ pháp (F4–F23)', short='Tổng ôn ngữ pháp',
        card='<p>📌 to V / V-ing (F6, F9) · tần suất (F14) · so sánh (F7) · going to / present continuous (F20) · quá khứ đơn vs hiện tại hoàn thành (F2③) · who/which/where (F11) · từ để hỏi (F16)</p>',
        mcq=[
            ['I\'d like ___ a cookery course.', ['doing', 'to do', 'do'], 1, 'would like to V0.'],
            ['We ___ to the museum twice.', ['have been', 'went', 'were'], 0, 'Trải nghiệm.'],
            ['___ did you buy that scarf? – In Paris.', ['When', 'Where', 'Why'], 1, 'Nơi.'],
            ['The hotel was ___ than we expected.', ['nicer', 'nicest', 'more nice'], 0, 'nice → nicer.'],
            ['I ___ my piano lesson tomorrow at 4.', ['have', 'am having', 'had'], 1, 'Kế hoạch đã sắp xếp.'],
            ['She ___ late for class.', ['never is', 'is never', 'never'], 1, 'Sau be.'],
            ['The man ___ won the competition is my uncle.', ['which', 'who', 'where'], 1, 'Người → who.'],
            ['I didn\'t ___ the answer.', ['knew', 'know', 'knowing'], 1, 'didn\'t + V0.'],
        ],
        grub='Viết dạng đúng.', grub_en='Write the correct form.',
        gap=[
            ['Do you enjoy [[dancing]] (dance)?', 'enjoy V-ing.'],
            ['We [[had]] (have) a party last Friday.', 'Quá khứ.'],
            ['This is the [[most]] interesting book I\'ve read.', 'the most.'],
            ['I\'m [[going]] to bake a cake.', 'be going to.'],
            ['Have you finished your homework [[yet]]?', 'yet.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 4', tag='Part 4', icon='🧸', title='The Museum of Childhood – cloze 6 câu',
        rub='📌 Thử từng đáp án, đọc cả câu rồi chọn.',
        text='<p>The Museum of Childhood in London has one of the biggest (1) ___ of toys in the world. Some of the toys are more (2) ___ 300 years old. Visitors can see dolls\' houses, trains and board games. There is also a room (3) ___ children can try on old clothes. The museum is free, but you have to (4) ___ for some special exhibitions. It\'s a (5) ___ place for families, and many people (6) ___ back again and again.</p>',
        qs=[
            ['(1)', ['collections', 'groups', 'sets'], 0, 'collection of toys.'],
            ['(2)', ['as', 'than', 'that'], 1, 'more than.'],
            ['(3)', ['which', 'who', 'where'], 2, 'Nơi → where.'],
            ['(4)', ['pay', 'buy', 'spend'], 0, 'pay for.'],
            ['(5)', ['popular', 'famous', 'favourite'], 0, 'a popular place for families.'],
            ['(6)', ['go', 'come', 'get'], 1, 'come back (về lại đây).'],
        ],
    ),
    dict=dict(
        short='Review', title='Dictation ôn tập – Our school show',
        segs=[
            [['Narrator', 'Our school show was on the [[thirtieth|30th]] of May. We [[rehearsed]] for six weeks.'],
             ['Narrator', 'My job was to [[set]] up the chairs in the hall.']],
            [['Narrator', 'It was the [[most]] exciting night of the year.'],
             ['Narrator', 'Afterwards we [[tidied]] up and went home. I can\'t [[wait]] for next year!']],
        ],
    ),
))
