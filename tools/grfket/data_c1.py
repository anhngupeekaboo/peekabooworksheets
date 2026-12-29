# GRF KET C1 – A2 Key for Schools Trainer 1: Test 1 Training (Day 1–17) + Practice Test 3 (Day 21–27)
# vocab row: [word, part of speech, English definition, nghĩa tiếng Việt, example, tag]
# mcq: [question, [A, B, C], index đúng, giải thích]; gap: [câu có [[đáp án|đáp án khác]], giải thích]

BLOCKS = []

BLOCKS.append(dict(
    days='1-2', title='Reading Part 1 + Listening Part 1', pages='trang 10–13, 28–31',
    sub='Notices & messages · people & the home · modal verbs (F6) · prepositions of place (F4②)',
    vtopic='notices, people & the home',
    vocab=[
        ['borrow', 'verb', 'to take something from someone and give it back later', 'mượn', 'Can I borrow your pen, please?', 'Notices'],
        ['lend', 'verb', 'to give something to someone for a short time', 'cho mượn', 'My brother lent me his bike.', 'Notices'],
        ['instead', 'adverb', 'in the place of someone or something else', 'thay vào đó', "There's no milk, so I'll have juice instead.", 'Notices'],
        ['as well', 'phrase', 'also, too', 'cũng', 'Bring a sandwich and a drink as well.', 'Notices'],
        ['on time', 'phrase', 'not early or late', 'đúng giờ', 'The bus arrived on time.', 'Notices'],
        ['on foot', 'phrase', 'walking', 'đi bộ', 'We went to the park on foot.', 'Notices'],
        ['pupil', 'noun', 'a child at school (= student)', 'học sinh', 'All pupils must wear a uniform.', 'Notices'],
        ['beard', 'noun', 'hair that grows on a man\'s chin and face', 'râu', 'My uncle has a long grey beard.', 'People'],
        ['slim', 'adjective', 'thin in an attractive way', 'thon thả, mảnh mai', 'The tall slim girl is my cousin.', 'People'],
        ['blonde', 'adjective', '(of hair) pale yellow', 'tóc vàng', 'She has long blonde hair.', 'People'],
        ['cooker', 'noun', 'a machine in the kitchen for cooking food', 'bếp nấu', 'Dad put the pan on the cooker.', 'Home'],
        ['sink', 'noun', 'the place in the kitchen where you wash dishes', 'bồn rửa', 'Put the dirty plates in the sink.', 'Home'],
        ['cupboard', 'noun', 'a piece of furniture with doors where you keep things', 'tủ (có cửa)', 'The cups are in the cupboard.', 'Home'],
        ['pillow', 'noun', 'a soft thing you put your head on in bed', 'cái gối', 'I need a new pillow for my bed.', 'Home'],
    ],
    gram=dict(
        name='Modal verbs can / can\'t / must / mustn\'t / should / need (F6)', short='Modal verbs (F6)',
        card='<p>📌 <b>S + modal + V0</b> (không thêm -s, không “to”)<br>• <b>can / can\'t</b> – có thể / không thể: You <b>can</b> borrow two books.<br>'
             '• <b>must / mustn\'t</b> – bắt buộc / cấm: You <b>must</b> show your ticket. You <b>mustn\'t</b> eat here.<br>'
             '• <b>should</b> – nên: You <b>should</b> bring a coat.<br>• <b>don\'t need to / don\'t have to</b> – không cần: You <b>don\'t need to</b> book.</p>'
             '<p>📌 Notice Part 1 hay dùng modal: <i>Students must…</i> = <i>It is necessary…</i> · <i>You don\'t have to…</i> = <i>It isn\'t necessary…</i></p>',
        mrub='✅ Nhớ: sau modal là <b>V0</b>; <b>mustn\'t</b> = cấm, <b>don\'t have to</b> = không cần.',
        mcq=[
            ['You ___ take photos in the museum. It is not allowed.', ['mustn\'t', 'don\'t have to', 'should'], 0, 'Không được phép → <b>mustn\'t</b>.'],
            ['Tickets are free. You ___ pay.', ['mustn\'t', 'don\'t have to', 'can'], 1, 'Không cần trả tiền → <b>don\'t have to</b>.'],
            ['It\'s cold today. You ___ wear a jacket.', ['should', 'can\'t', 'mustn\'t'], 0, 'Lời khuyên → <b>should</b>.'],
            ['My sister ___ swim very well. She won a race.', ['must', 'can', 'need'], 1, 'Khả năng → <b>can</b>.'],
            ['Students must ___ their names on the paper.', ['to write', 'writes', 'write'], 2, 'Sau modal là <b>V0</b> → write.'],
            ['I ___ come to the party. I have to visit my grandma.', ['can\'t', 'should', 'must'], 0, 'Không thể đến → <b>can\'t</b>.'],
            ['You ___ bring food – there\'s a café here.', ['mustn\'t', 'don\'t need to', 'must'], 1, 'Có quán ăn nên không cần mang → <b>don\'t need to</b>.'],
            ['___ I borrow your dictionary, please?', ['Must', 'Can', 'Should'], 1, 'Xin phép → <b>Can I…?</b>'],
        ],
        gtitle='Notice → câu nghĩa tương đương', grub='Điền <b>1 từ</b> (modal) để câu thứ hai có nghĩa giống notice.',
        grub_en='Write ONE word so the sentence means the same as the notice.',
        gap=[
            ['NO FOOD OR DRINK IN THE LIBRARY → You [[mustn\'t|must not|cannot|can\'t]] eat in the library.', 'Cấm → mustn\'t.'],
            ['Booking not necessary → You don\'t [[need|have]] to book.', 'Không cần → don\'t need / have to.'],
            ['Bikes may be left here → You [[can|may]] leave your bike here.', 'Được phép → can.'],
            ['All visitors – please show your ticket → Visitors [[must|should]] show their tickets.', 'Bắt buộc → must.'],
            ['We advise you to arrive early → You [[should]] arrive early.', 'Lời khuyên → should.'],
            ['Swimming in the lake is not allowed → You [[mustn\'t|must not|can\'t|cannot]] swim in the lake.', 'Cấm → mustn\'t.'],
        ],
    ),
    read=dict(
        kind='notice', short='Reading Part 1', tag='Part 1', icon='📌', title='Notices & messages – 5 câu',
        rub='📌 Đọc từng notice/tin nhắn: gặp ở đâu? ai viết? viết cho ai? Chọn câu <b>cùng ý</b> (thường dùng từ khác).',
        qs=[
            ['<div class="ntc">SCHOOL LIBRARY<br>Pupils may borrow up to 3 books for 2 weeks.<br>Please return them on time!</div>',
             ['Pupils can keep books for two weeks.', 'Pupils must borrow three books.', 'Pupils can lend books to friends.'], 0, '<i>may borrow … for 2 weeks</i> = được giữ sách 2 tuần.'],
            ['<div class="ntc">Mia – Mum called. Your swimming lesson is at 5 today, not 4. Take your towel as well as your costume! – Dad</div>',
             ['Mia\'s lesson is earlier than usual.', 'Mia needs to take two things to her lesson.', 'Mia should call her mum.'], 1, '<i>towel as well as costume</i> → 2 thứ.'],
            ['<div class="ntc">SPORTS CENTRE<br>Football boots must not be worn in the café.</div>',
             ['You can buy football boots in the café.', 'You must take off your football boots before you go into the café.', 'The café is closed to football players.'], 1, 'must not be worn = phải cởi giày.'],
            ['<div class="ntc">Jack, the bus is late so I\'m going on foot instead. Meet you at the cinema at 7. Leo</div>',
             ['Leo is walking to the cinema.', 'Leo wants Jack to wait at the bus stop.', 'Leo will be late for the film.'], 0, '<i>going on foot</i> = đi bộ.'],
            ['<div class="ntc">FOR SALE<br>Kitchen cupboard – almost new.<br>Too big for our flat. Call Sam after 6 pm.</div>',
             ['Sam wants to buy a bigger cupboard.', 'Sam is selling the cupboard because it doesn\'t fit.', 'Sam\'s cupboard is very old.'], 1, 'Too big for our flat = không vừa.'],
        ],
    ),
    dict=dict(
        short='Listening Part 1', title='Listening Part 1 – Which is Tom\'s cousin?',
        segs=[
            [['Girl', 'Is that your cousin over there, Tom? The girl with [[blonde]] hair?'],
             ['Tom', 'No, my cousin has [[dark]] hair. She\'s the [[slim]] one next to the window.'],
             ['Girl', 'Oh, the one in the T-shirt and [[jeans]]?'],
             ['Tom', 'That\'s right. Her name\'s Emma.']],
            [['Mum', 'Can you put the plates away, Sam? They go in the [[cupboard]] next to the cooker.'],
             ['Sam', 'OK. And where are the cups? Are they in the [[sink]]?'],
             ['Mum', 'No, I washed them. They\'re on the shelf [[above]] the fridge.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='3-4', title='Reading Part 2 + Listening Part 2', pages='trang 14–17, 32–33',
    sub='Places to visit · time & plans · There is / There are (F5) · telling the time, at / on / in (F4①)',
    vtopic='museums, places & time',
    vocab=[
        ['museum', 'noun', 'a building where you can look at old or interesting things', 'bảo tàng', 'We saw dinosaur bones at the museum.', 'Places'],
        ['exhibition', 'noun', 'a show of paintings or objects for people to look at', 'triển lãm', 'There is a photo exhibition at school.', 'Places'],
        ['guide', 'noun', 'a person who shows visitors around a place', 'hướng dẫn viên', 'The guide told us about the castle.', 'Places'],
        ['entrance', 'noun', 'the door or place where you go into a building', 'lối vào', 'Meet me at the main entrance.', 'Places'],
        ['gift shop', 'noun', 'a shop that sells presents and souvenirs', 'cửa hàng quà lưu niệm', 'I bought a pencil in the gift shop.', 'Places'],
        ['free', 'adjective', 'costing no money', 'miễn phí', 'Entry is free for children.', 'Places'],
        ['crowded', 'adjective', 'full of people', 'đông đúc', 'The museum was crowded on Saturday.', 'Places'],
        ['quarter to', 'phrase', '15 minutes before the hour', 'kém 15 phút', 'The film starts at quarter to eight.', 'Time'],
        ['half past', 'phrase', '30 minutes after the hour', '… giờ rưỡi', 'School finishes at half past three.', 'Time'],
        ['midday', 'noun', '12 o\'clock in the middle of the day', 'giữa trưa', 'We have lunch at midday.', 'Time'],
        ['timetable', 'noun', 'a list of times when things happen', 'thời gian biểu', 'Check the bus timetable before you leave.', 'Time'],
        ['early', 'adjective', 'before the usual or expected time', 'sớm', 'I got up early to catch the train.', 'Time'],
    ],
    gram=dict(
        name='There is / There are + countable / uncountable (F5) · at / on / in time (F4①)', short='There is / are · at / on / in',
        card='<p>📌 <b>There is</b> + danh từ số ít / không đếm được: There <b>is</b> a café. There <b>is</b> some water.<br>'
             '📌 <b>There are</b> + danh từ số nhiều: There <b>are</b> two gift shops.<br>'
             '📌 Phủ định / câu hỏi: There <b>isn\'t any</b> milk. <b>Are there any</b> toilets?</p>'
             '<p>📌 <b>at</b> + giờ (at 6 o\'clock, at midday) · <b>on</b> + thứ / ngày (on Monday, on 3rd May) · <b>in</b> + tháng / năm / mùa / buổi (in July, in the morning)</p>',
        mcq=[
            ['There ___ a lot of people in the museum today.', ['is', 'are', 'be'], 1, 'people là số nhiều → <b>are</b>.'],
            ['There ___ any bread in the kitchen.', ['isn\'t', 'aren\'t', 'not'], 0, 'bread không đếm được → <b>isn\'t</b>.'],
            ['___ there a gift shop in the castle?', ['Are', 'Is', 'Do'], 1, 'a gift shop số ít → <b>Is there</b>.'],
            ['The exhibition opens ___ Saturday.', ['at', 'in', 'on'], 2, 'Thứ trong tuần → <b>on</b>.'],
            ['Let\'s meet ___ quarter past ten.', ['on', 'at', 'in'], 1, 'Giờ → <b>at</b>.'],
            ['The museum is very busy ___ August.', ['in', 'on', 'at'], 0, 'Tháng → <b>in</b>.'],
        ],
        grub='Điền <b>is / are / at / on / in</b>.', grub_en='Write is, are, at, on or in.',
        gap=[
            ['There [[are]] three cafés in the shopping centre.', 'three cafés số nhiều → are.'],
            ['There [[is]] some information at the entrance.', 'information không đếm được → is.'],
            ['Our class trip is [[on]] Friday 12th May.', 'Ngày → on.'],
            ['The guide starts the tour [[at]] half past nine.', 'Giờ → at.'],
            ['We usually go to the beach [[in]] the summer.', 'Mùa → in.'],
            ['[[Are]] there any tickets for the 5 o\'clock show?', 'any tickets số nhiều → Are.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 2', tag='Part 2', icon='🏛️', title='Three museums – 6 câu',
        rub='📌 Đọc lướt cả 3 đoạn trước. Câu hỏi <b>không theo thứ tự</b> bài. Thấy trùng từ chưa chắc là đáp án – đọc kỹ cả câu.',
        text='<h3>A The Toy Museum</h3><p>This small museum has toys from the last 200 years. You can\'t touch the old toys, but there is a room where children can play with new ones. It opens at 10 am and closes at 4 pm. Tickets cost £3.</p>'
             '<h3>B The Science Centre</h3><p>The Science Centre is always crowded at weekends, so go on a weekday if you can. There are lots of experiments to try. Entry is free, but the space show costs £2. There\'s a big café on the top floor.</p>'
             '<h3>C The Sea Museum</h3><p>Visitors can go inside a real old ship. A guide takes groups around every hour. The museum is closed on Mondays. Don\'t forget to visit the gift shop – it sells great model boats.</p>',
        qs=[
            ['Which museum is it better to visit from Monday to Friday?', ['A Toy Museum', 'B Science Centre', 'C Sea Museum'], 1, 'B: <i>always crowded at weekends, so go on a weekday</i>.'],
            ['Where can you play with toys?', ['A Toy Museum', 'B Science Centre', 'C Sea Museum'], 0, 'A: <i>a room where children can play with new ones</i>.'],
            ['Which museum doesn\'t open one day a week?', ['A Toy Museum', 'B Science Centre', 'C Sea Museum'], 2, 'C: <i>closed on Mondays</i>.'],
            ['Where don\'t you have to pay to go in?', ['A Toy Museum', 'B Science Centre', 'C Sea Museum'], 1, 'B: <i>Entry is free</i> (show mới mất £2).'],
            ['Where can you buy something to take home?', ['A Toy Museum', 'B Science Centre', 'C Sea Museum'], 2, 'C: <i>gift shop … sells great model boats</i>.'],
            ['Which museum has someone to show you around?', ['A Toy Museum', 'B Science Centre', 'C Sea Museum'], 2, 'C: <i>A guide takes groups around every hour</i>.'],
        ],
    ),
    dict=dict(
        short='Listening Part 2', title='Listening Part 2 – Museum trip information',
        segs=[
            [['Teacher', 'Listen, everyone. Our trip to the Sea Museum is on [[Thursday]], not Wednesday.'],
             ['Teacher', 'The coach leaves school at [[quarter to|a quarter to]] nine, so please don\'t be late.'],
             ['Teacher', 'The tickets cost [[six|6]] pounds, but lunch is free.']],
            [['Teacher', 'Our guide is called Mr [[Barker]]. That\'s B-A-R-K-E-R.'],
             ['Teacher', 'Bring a [[notebook]] and a pencil, because you\'ll answer some questions.'],
             ['Teacher', 'We\'ll be back at school at [[half past|half-past]] three.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='5-6', title='Reading Part 3 + Listening Part 3', pages='trang 18–19, 34–35',
    sub='School band & blogs · family & food · in / since / for / ago · favourite / prefer / best (F7, F9②)',
    vtopic='music, family & food',
    vocab=[
        ['band', 'noun', 'a group of people who play music together', 'ban nhạc', 'My brother plays the drums in a band.', 'Music'],
        ['concert', 'noun', 'a show where people play music', 'buổi hòa nhạc', 'The school concert is next Friday.', 'Music'],
        ['practise', 'verb', 'to do something again and again to get better', 'luyện tập', 'I practise the guitar every day.', 'Music'],
        ['blog', 'noun', 'a website where someone writes about their life', 'blog, nhật ký mạng', 'She writes a blog about her band.', 'Music'],
        ['nervous', 'adjective', 'a bit afraid or worried', 'lo lắng, hồi hộp', 'I was nervous before the concert.', 'Music'],
        ['cousin', 'noun', 'the child of your aunt or uncle', 'anh chị em họ', 'My cousin lives in London.', 'Family'],
        ['uncle', 'noun', 'the brother of your mother or father', 'chú, bác, cậu', 'My uncle is a doctor.', 'Family'],
        ['grandmother', 'noun', 'the mother of your mother or father', 'bà', 'My grandmother makes great soup.', 'Family'],
        ['prefer', 'verb', 'to like one thing more than another', 'thích hơn', 'I prefer fish to meat.', 'Food'],
        ['favourite', 'adjective', 'liked the most', 'yêu thích nhất', 'Pizza is my favourite food.', 'Food'],
        ['delicious', 'adjective', 'very good to eat', 'ngon', 'This cake is delicious!', 'Food'],
        ['soft', 'adjective', 'not hard', 'mềm', 'The bread is warm and soft.', 'Food'],
    ],
    gram=dict(
        name='in / since / for / ago (F2③b) · favourite / prefer / best / most (F7, F9②)', short='since / for / ago · prefer',
        card='<p>📌 <b>for</b> + khoảng thời gian (for two years) · <b>since</b> + mốc thời gian (since 2020, since Monday) → thường dùng với <b>have / has + V3</b>.<br>'
             '📌 <b>… ago</b> + quá khứ đơn: I joined the band <b>two years ago</b>.<br>📌 <b>in</b> + năm / tháng: She started <b>in</b> 2022.</p>'
             '<p>📌 <b>prefer A to B</b> · <b>prefer + V-ing</b>: I prefer <b>playing</b> to <b>watching</b>.<br>📌 <b>favourite</b> = like best · <b>the best / the most + adj</b>.</p>',
        mcq=[
            ['I have played in the school band ___ three years.', ['since', 'for', 'ago'], 1, 'Khoảng thời gian → <b>for</b>.'],
            ['We have lived here ___ 2019.', ['for', 'since', 'in'], 1, 'Mốc thời gian → <b>since</b>.'],
            ['My cousin visited us two weeks ___.', ['ago', 'since', 'for'], 0, '<b>two weeks ago</b> + quá khứ đơn.'],
            ['I prefer pizza ___ pasta.', ['than', 'to', 'from'], 1, '<b>prefer A to B</b>.'],
            ['Which is your ___ band?', ['favourite', 'most', 'prefer'], 0, '<b>favourite</b> + N.'],
            ['This is ___ delicious soup I\'ve ever had!', ['more', 'the most', 'most'], 1, 'So sánh nhất tính từ dài → <b>the most</b>.'],
        ],
        grub='Điền <b>for / since / ago / in / to / best</b>.', grub_en='Write for, since, ago, in, to or best.',
        gap=[
            ['My uncle started his band [[in]] 2015.', 'Năm → in.'],
            ['I haven\'t seen my grandmother [[since]] Christmas.', 'Mốc → since.'],
            ['She learnt the piano for six years. She stopped a year [[ago]].', 'a year ago.'],
            ['We\'ve practised [[for]] two hours. Let\'s have a break!', 'Khoảng → for.'],
            ['I prefer singing [[to]] dancing.', 'prefer A to B.'],
            ['Of all the songs, I like this one [[best]].', 'like … best = thích nhất.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 3', tag='Part 3', icon='🎸', title='Lily\'s blog: my first concert – 5 câu',
        rub='📌 Gạch chân từ khóa trong câu hỏi. Cả A, B, C đều có thể được nhắc trong bài, nhưng chỉ 1 đáp án đúng.',
        text='<p>Hi everyone! Last Saturday my band, The Green Socks, played our first concert at the town hall. I started the band with my cousin Max a year ago. I play the guitar and Max sings. We practise in my grandmother\'s garage every Tuesday and Friday because our flat is too small.</p>'
             '<p>Before the concert I was really nervous. My hands were cold and I forgot the first song! But Max smiled at me and then everything was fine. About 200 people came – more than we expected. My favourite moment was when everyone sang our last song with us.</p>'
             '<p>Now we want to record some songs. My uncle has a studio, and he says we can use it in the summer holidays.</p>',
        qs=[
            ['Who started the band with Lily?', ['her uncle', 'her cousin', 'her grandmother'], 1, '<i>I started the band with my cousin Max</i>.'],
            ['Why does the band practise in the garage?', ['Lily\'s home isn\'t big enough.', 'Her grandmother likes music.', 'The town hall is closed.'], 0, '<i>our flat is too small</i>.'],
            ['How did Lily feel before the concert?', ['excited', 'bored', 'worried'], 2, '<i>nervous</i> = worried.'],
            ['What did Lily enjoy most?', ['singing the first song', 'the audience singing with them', 'seeing 200 people arrive'], 1, '<i>favourite moment … everyone sang our last song with us</i>.'],
            ['What will the band do next?', ['play another concert', 'buy new guitars', 'make recordings'], 2, '<i>we want to record some songs</i>.'],
        ],
    ),
    dict=dict(
        short='Listening Part 3', title='Listening Part 3 – Family lunch',
        segs=[
            [['Anna', 'Hi Ben! What did you do at the weekend?'],
             ['Ben', 'We had lunch at my [[grandmother\'s|grandmothers]] house. My uncle and my [[cousins]] came too.'],
             ['Anna', 'Was the food good?'],
             ['Ben', 'It was [[delicious]]! Grandma made chicken soup, but I [[prefer]] her fish pie.']],
            [['Anna', 'What did you have for dessert?'],
             ['Ben', 'A chocolate cake. It was really [[soft]]. My cousin ate three pieces!'],
             ['Anna', 'Lucky you! What\'s your [[favourite]] dessert?'],
             ['Ben', 'Ice cream – especially in the [[summer]].']],
        ],
    ),
))

BLOCKS.append(dict(
    days='7', title='Speaking Part 1 + Part 2 – ôn trước mock test', pages='trang 40–43, 196–197',
    sub='Personal information · school day · places in town · has to / doesn\'t have to · giving opinions (F16, F22①)',
    vtopic='speaking – about me & my town',
    vocab=[
        ['hobby', 'noun', 'something you enjoy doing in your free time', 'sở thích', 'My hobby is drawing.', 'About me'],
        ['subject', 'noun', 'something you study at school, like maths or art', 'môn học', 'My favourite subject is science.', 'About me'],
        ['spell', 'verb', 'to say or write the letters of a word', 'đánh vần', 'Can you spell your surname?', 'About me'],
        ['surname', 'noun', 'your family name', 'họ', 'My surname is Nguyen.', 'About me'],
        ['library', 'noun', 'a place where you can borrow books', 'thư viện', 'I often study in the library.', 'Town'],
        ['sports centre', 'noun', 'a building where you can do different sports', 'trung tâm thể thao', 'We play badminton at the sports centre.', 'Town'],
        ['exciting', 'adjective', 'making you feel happy and full of energy', 'thú vị, hào hứng', 'The theme park is really exciting.', 'Opinions'],
        ['boring', 'adjective', 'not interesting', 'nhàm chán', 'Waiting for the bus is boring.', 'Opinions'],
        ['expensive', 'adjective', 'costing a lot of money', 'đắt', 'The cinema is too expensive for me.', 'Opinions'],
        ['agree', 'verb', 'to have the same opinion', 'đồng ý', 'I agree with you – it\'s fun.', 'Opinions'],
    ],
    gram=dict(
        name='have to / don\'t have to · giving opinions & reasons (F22①, F8)', short='have to · opinions',
        card='<p>📌 <b>have to / has to + V0</b> = phải: I <b>have to</b> wear a uniform. She <b>has to</b> get up at 6.<br>'
             '📌 <b>don\'t / doesn\'t have to</b> = không phải: We <b>don\'t have to</b> go to school on Saturday.</p>'
             '<p>📌 Nêu ý kiến: <b>I think…</b> · <b>I don\'t think…</b> · <b>because…</b><br>📌 Hỏi bạn: <b>What do you think?</b> · <b>Do you agree?</b> · Đáp: <b>I agree. / I don\'t agree, because…</b></p>',
        mcq=[
            ['At my school we ___ wear a uniform.', ['have to', 'has to', 'having to'], 0, 'we → <b>have to</b>.'],
            ['My brother ___ go to school on Saturdays.', ['don\'t have to', 'doesn\'t have to', 'not have to'], 1, 'he → <b>doesn\'t have to</b>.'],
            ['I like the library ___ it\'s quiet.', ['so', 'because', 'but'], 1, 'Nêu lý do → <b>because</b>.'],
            ['I think the cinema is fun. What ___ you think?', ['are', 'does', 'do'], 2, '<b>What do you think?</b>'],
            ['A: Shopping is boring. B: I ___. I love it!', ['don\'t agree', 'agree', 'think'], 0, 'B thích → không đồng ý.'],
            ['Tell me something ___ your school.', ['of', 'about', 'for'], 1, '<b>Tell me something about…</b>'],
        ],
        grub='Hoàn thành câu trả lời Speaking Part 1.', grub_en='Complete the Speaking answers.',
        gap=[
            ['How do you [[spell]] your surname? – It\'s T-R-A-N.', 'How do you spell…?'],
            ['I [[have]] to get up at six o\'clock on school days.', 'I have to…'],
            ['My favourite [[subject]] is English because the teacher is funny.', 'subject = môn học.'],
            ['I don\'t like swimming [[because]] the water is cold.', 'Lý do → because.'],
            ['I [[think]] the sports centre is more exciting than the library.', 'I think…'],
        ],
    ),
    read=dict(
        kind='mcq', short='Speaking – chọn câu trả lời hay', tag='Speaking', icon='🗣️', title='Chọn câu trả lời tốt nhất – 6 câu',
        rub='📌 Giám khảo thích câu trả lời <b>đủ ý, có lý do</b>, không chỉ 1 từ. Chọn câu trả lời tốt nhất cho mỗi câu hỏi.',
        qs=[
            ['Examiner: <i>Where do you live?</i>', ['Ho Chi Minh City.', 'I live in Ho Chi Minh City, in District 7, with my family.', 'Yes, I do.'], 1, 'Trả lời đủ câu + thêm thông tin.'],
            ['Examiner: <i>What do you like doing in your free time?</i>', ['I like drawing because it\'s relaxing.', 'Free time.', 'I am drawing.'], 0, 'Có lý do <b>because</b>.'],
            ['Examiner: <i>Tell me something about your school.</i>', ['It\'s good.', 'My school is big. It has a library and a swimming pool, and the teachers are friendly.', 'I go to school.'], 1, 'Part 1 câu “Tell me…” → nói ít nhất 3 ý.'],
            ['You didn\'t hear the question. You say:', ['What?', 'Sorry, could you say that again, please?', 'I don\'t know.'], 1, 'Xin nhắc lại lịch sự.'],
            ['Part 2: <i>Do you think the sports centre is fun?</i>', ['Yes.', 'Yes, I think it\'s fun because I can play with my friends. What do you think?', 'Sports centre.'], 1, 'Ý kiến + lý do + hỏi lại bạn.'],
            ['Part 2: <i>Which of these places do you like best?</i>', ['I like the library best because I love reading.', 'Library.', 'All of them.'], 0, 'Chọn 1 nơi + lý do.'],
        ],
    ),
    dict=dict(
        short='Speaking model', title='Nghe bài nói mẫu Speaking Part 1 & 2',
        segs=[
            [['Examiner', 'What\'s your name?'], ['Student', 'My name is Linh. My [[surname]] is Pham.'],
             ['Examiner', 'Tell me something about your school day.'],
             ['Student', 'I [[have]] to get up at six. My lessons start at seven and my favourite [[subject]] is art.']],
            [['Examiner', 'Do you think the theme park is exciting?'],
             ['Student', 'Yes, it\'s really [[exciting]], but it\'s quite [[expensive]]. What do you think?'],
             ['Partner', 'I [[agree]]. I prefer the park because it\'s free.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='11-12', title='Reading Part 4 + Listening Part 4', pages='trang 20–21, 36–37',
    sub='Animals & nature · things you eat, wear, play, read · present simple (F14) · ordinal numbers & dates (F4)',
    vtopic='animals, nature & things we use',
    vocab=[
        ['forest', 'noun', 'a large area with a lot of trees', 'rừng', 'Bears live in the forest.', 'Nature'],
        ['wild', 'adjective', 'living in nature, not with people', 'hoang dã', 'Wild animals don\'t like people.', 'Nature'],
        ['care for', 'phrasal verb', 'to look after someone or something', 'chăm sóc', 'Zoo keepers care for the animals.', 'Nature'],
        ['own', 'verb', 'to have something that is yours', 'sở hữu', 'Do you own a pet?', 'Nature'],
        ['instructions', 'noun', 'information that tells you how to do something', 'hướng dẫn', 'Read the instructions first.', 'Nature'],
        ['bracelet', 'noun', 'jewellery you wear around your wrist', 'vòng tay', 'She wore a silver bracelet.', 'Things'],
        ['sausage', 'noun', 'meat in a long thin skin', 'xúc xích', 'I had sausages for breakfast.', 'Things'],
        ['magazine', 'noun', 'a thin book with stories and pictures, sold every week or month', 'tạp chí', 'I read a football magazine.', 'Things'],
        ['comic', 'noun', 'a magazine with stories told in pictures', 'truyện tranh', 'My brother collects comics.', 'Things'],
        ['perfume', 'noun', 'a liquid with a nice smell that you put on your skin', 'nước hoa', 'Mum got perfume for her birthday.', 'Things'],
        ['tights', 'noun', 'thin clothing that covers the legs and feet', 'quần tất', 'Dancers often wear tights.', 'Things'],
    ],
    gram=dict(
        name='Present simple (F14) · ordinal numbers & dates (F4)', short='Present simple · dates',
        card='<p>📌 <b>I / You / We / They + V0</b> · <b>He / She / It + V-s/es</b><br>'
             '📌 Phủ định: <b>don\'t / doesn\'t + V0</b> · Câu hỏi: <b>Do / Does + S + V0?</b><br>'
             '📌 Dùng cho thói quen, sự thật: Red pandas <b>live</b> in forests. A panda <b>eats</b> bamboo.</p>'
             '<p>📌 Ngày tháng: <b>1st</b> first · <b>2nd</b> second · <b>3rd</b> third · <b>5th</b> fifth · <b>12th</b> twelfth · <b>20th</b> twentieth · <b>21st</b> twenty-first<br>• Nói: <i>on the fifth of May</i> · Viết: <i>5th May</i></p>',
        mcq=[
            ['Red pandas ___ in the mountains of Asia.', ['lives', 'live', 'living'], 1, 'Chủ ngữ số nhiều → <b>live</b>.'],
            ['My sister ___ comics every weekend.', ['read', 'reads', 'reading'], 1, 'She → <b>reads</b>.'],
            ['A panda ___ eat meat very often.', ['don\'t', 'doesn\'t', 'isn\'t'], 1, 'It → <b>doesn\'t</b> + V0.'],
            ['___ your brother own a bike?', ['Do', 'Is', 'Does'], 2, 'he → <b>Does</b>.'],
            ['My birthday is on the ___ of June.', ['three', 'third', 'thirdth'], 1, 'Số thứ tự → <b>third</b>.'],
            ['Christmas Day is on the ___ of December.', ['twenty-fifth', 'twenty-five', 'twentieth-five'], 0, '25th = <b>twenty-fifth</b>.'],
        ],
        grub='Viết dạng đúng của động từ hoặc số thứ tự.', grub_en='Write the correct form.',
        gap=[
            ['The zoo keeper [[cares]] (care) for the red pandas every day.', 'He → cares.'],
            ['They [[don\'t|do not]] (not / eat) sausages at home.', 'don\'t + V0.'],
            ['Where [[does]] your cousin buy her magazines?', 'Does + she + V0.'],
            ['My dad [[watches]] (watch) the news every evening.', 'watch → watches (-es).'],
            ['Our holiday starts on the [[twelfth|12th]] (12) of July.', '12 → twelfth.'],
            ['The concert is on the [[first|1st]] (1) of April.', '1 → first.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 4', tag='Part 4', icon='🐼', title='Red pandas – cloze 6 câu',
        rub='📌 Đọc lướt cả bài. Thử từng đáp án vào chỗ trống, đọc <b>cả câu</b> rồi mới chọn (cụm từ cố định, nghĩa).',
        text='<p>Red pandas are small animals that live in the forests of China and Nepal. They are about the same (1) ___ as a cat. They spend most of their time in trees and they (2) ___ asleep for many hours in the day. Red pandas eat bamboo, but they (3) ___ like fruit and eggs. There aren\'t (4) ___ red pandas in the wild now, so some zoos (5) ___ for them. Visitors love them because they look so (6) ___.</p>',
        qs=[
            ['(1)', ['size', 'big', 'tall'], 0, '<b>the same size as</b> = cùng kích thước.'],
            ['(2)', ['are', 'stay', 'have'], 1, '<b>stay asleep</b> = ngủ (trong nhiều giờ).'],
            ['(3)', ['too', 'also', 'as well'], 1, '<b>also</b> đứng trước động từ thường.'],
            ['(4)', ['much', 'many', 'lot'], 1, 'red pandas đếm được → <b>many</b>.'],
            ['(5)', ['care', 'look', 'keep'], 0, '<b>care for</b> = chăm sóc.'],
            ['(6)', ['nicely', 'kind', 'lovely'], 2, 'look + tính từ → <b>lovely</b>.'],
        ],
    ),
    dict=dict(
        short='Listening Part 4', title='Listening Part 4 – Five short conversations',
        segs=[
            [['Girl', 'What did you get for your birthday, Kate?'],
             ['Kate', 'My aunt gave me a silver [[bracelet]], and my brother bought me a [[comic]].']],
            [['Man', 'What would you like for lunch?'],
             ['Boy', 'Can I have [[sausages]] and chips, please? I don\'t want [[soup]].']],
            [['Woman', 'When is the school trip to the forest?'],
             ['Teacher', 'It\'s on the [[twenty-first|21st]] of May – that\'s a [[Friday]].']],
        ],
    ),
))

BLOCKS.append(dict(
    days='13-14', title='Reading Part 5 + Listening Part 5', pages='trang 22–23, 38–39',
    sub='Emails – fixed phrases · jobs & days/months · prepositions (F4) · yet / just / already / soon (F2③a, F18)',
    vtopic='emails, jobs & days',
    vocab=[
        ['journalist', 'noun', 'a person who writes news for newspapers or websites', 'nhà báo', 'The journalist asked me some questions.', 'Jobs'],
        ['dentist', 'noun', 'a doctor who looks after people\'s teeth', 'nha sĩ', 'I go to the dentist twice a year.', 'Jobs'],
        ['engineer', 'noun', 'a person who designs machines, roads or bridges', 'kỹ sư', 'My mum is an engineer.', 'Jobs'],
        ['mechanic', 'noun', 'a person who repairs cars', 'thợ máy', 'The mechanic fixed our car.', 'Jobs'],
        ['receptionist', 'noun', 'a person who answers the phone and welcomes visitors', 'lễ tân', 'Ask the receptionist for a key.', 'Jobs'],
        ['nurse', 'noun', 'a person who looks after sick people in hospital', 'y tá', 'The nurse gave me some medicine.', 'Jobs'],
        ['farmer', 'noun', 'a person who grows food or keeps animals', 'nông dân', 'The farmer has 50 cows.', 'Jobs'],
        ['can\'t wait', 'phrase', 'to be very excited about something in the future', 'rất mong chờ', 'I can\'t wait to see you!', 'Emails'],
        ['see you soon', 'phrase', 'a way to say goodbye in an email', 'hẹn sớm gặp lại', 'Write back! See you soon, Tom.', 'Emails'],
        ['yet', 'adverb', 'until now (in negatives and questions)', 'vẫn chưa / chưa', 'I haven\'t finished my homework yet.', 'Emails'],
        ['just', 'adverb', 'a very short time ago', 'vừa mới', 'I\'ve just got your email.', 'Emails'],
    ],
    gram=dict(
        name='Prepositions on / at / in / for / about (F4) · yet / just / already / soon (F18)', short='Prepositions · yet / just',
        card='<p>📌 Cụm giới từ hay gặp ở Part 5: <b>thank you for</b> · <b>talk about</b> · <b>at the weekend</b> · <b>in the evening</b> · <b>on Monday</b> · <b>wait for</b> · <b>good at</b></p>'
             '<p>📌 <b>have/has + just + V3</b> = vừa mới · <b>already</b> = đã rồi · <b>not … yet</b> = chưa · <b>Have you … yet?</b><br>📌 <b>soon</b> = sắp, chẳng bao lâu nữa: See you <b>soon</b>!</p>',
        mcq=[
            ['Thank you ___ your email.', ['about', 'for', 'to'], 1, '<b>thank you for</b>.'],
            ['I\'ve ___ got back from the dentist.', ['yet', 'just', 'soon'], 1, '<b>have just + V3</b>.'],
            ['Have you finished your project ___?', ['yet', 'already', 'just'], 0, 'Câu hỏi → <b>yet</b> ở cuối.'],
            ['We usually visit Grandma ___ the weekend.', ['in', 'on', 'at'], 2, '<b>at the weekend</b>.'],
            ['My dad is very good ___ fixing cars.', ['in', 'at', 'on'], 1, '<b>good at</b>.'],
            ['I can\'t wait ___ see you!', ['to', 'for', '—'], 0, '<b>can\'t wait to + V0</b>.'],
        ],
        grub='Điền <b>1 từ</b>.', grub_en='Write ONE word.',
        gap=[
            ['What do you want to talk [[about]] at the meeting?', 'talk about.'],
            ['My aunt is a nurse. She works [[at|in]] a big hospital.', 'at/in a hospital.'],
            ['I haven\'t seen the new film [[yet]].', 'not … yet.'],
            ['I\'m sorry I\'m late. I was waiting [[for]] the bus.', 'wait for.'],
            ['The holidays start next week, so I\'ll see you [[soon]]!', 'see you soon.'],
            ['My uncle works as a mechanic [[in]] the evening.', 'in the evening.'],
        ],
    ),
    read=dict(
        kind='open', short='Reading Part 5', tag='Part 5', icon='✉️', title='Email to Sam – open cloze 6 chỗ trống',
        rub='📌 Nhìn từ <b>trước và sau</b> chỗ trống để đoán loại từ (giới từ, đại từ, trợ động từ…). Chỉ viết <b>1 từ</b>, đúng chính tả.',
        text='<p>Hi Sam,</p><p>Thank you [[for]] your email. I\'m sorry I didn\'t write back sooner. I [[have|\'ve]] just finished my exams! '
             'My dad is a journalist and next week he is going to Paris for work. He says I can go [[with]] him! '
             'We\'re going to stay in a hotel near the river. I [[can\'t|cannot]] wait to see the Eiffel Tower. '
             'Have you ever been [[to]] France? Write and tell me about [[your]] holiday plans.</p><p>See you soon,<br>Nam</p>',
        ex='<b>Đáp án:</b> (1) for – thank you for · (2) have – have just + V3 · (3) with – go with him · (4) can\'t – can\'t wait to · (5) to – been to + nơi chốn · (6) your – tính từ sở hữu.',
    ),
    dict=dict(
        short='Listening Part 5', title='Listening Part 5 – Jobs in my family',
        segs=[
            [['Girl', 'What does your uncle do, Tom?'],
             ['Tom', 'He\'s an [[engineer]]. He builds bridges. And my aunt is a [[dentist]].']],
            [['Girl', 'And your grandfather?'],
             ['Tom', 'He was a [[farmer]], but now he\'s retired. He visits us every [[Sunday]].']],
            [['Girl', 'What about your cousin?'],
             ['Tom', 'She works as a [[receptionist]] in a hotel. She starts her new job in [[September]].']],
        ],
    ),
))

BLOCKS.append(dict(
    days='15-16', title='Writing Part 6 (email) + Part 7 (story)', pages='trang 24–27',
    sub='Writing an email 25+ từ · picture story 35+ từ · -ing spelling (F9) · past simple irregular (F17) · linkers (F8)',
    vtopic='transport & story words',
    vocab=[
        ['platform', 'noun', 'the place in a station where you get on a train', 'sân ga', 'The train leaves from platform 4.', 'Transport'],
        ['ferry', 'noun', 'a boat that carries people and cars', 'phà', 'We took the ferry to the island.', 'Transport'],
        ['pilot', 'noun', 'a person who flies a plane', 'phi công', 'The pilot spoke to the passengers.', 'Transport'],
        ['passenger', 'noun', 'a person travelling in a car, bus, train or plane', 'hành khách', 'The bus had twenty passengers.', 'Transport'],
        ['miss', 'verb', 'to be too late for a bus, train or plane', 'lỡ (chuyến xe)', 'Hurry or we\'ll miss the train!', 'Transport'],
        ['suddenly', 'adverb', 'quickly and when you don\'t expect it', 'bỗng nhiên', 'Suddenly it started to rain.', 'Story'],
        ['after that', 'phrase', 'next, then', 'sau đó', 'After that, we went home.', 'Story'],
        ['broke', 'verb (past)', 'past of break', 'đã làm vỡ / bị hỏng', 'The bus broke down on the way.', 'Story'],
        ['took', 'verb (past)', 'past of take', 'đã lấy / đi (xe)', 'We took a taxi to the airport.', 'Story'],
        ['won', 'verb (past)', 'past of win', 'đã thắng', 'Our team won the match.', 'Story'],
    ],
    gram=dict(
        name='Past simple irregular verbs (F17) · linkers then / after that / because / so (F8)', short='Past simple · linkers',
        card='<p>📌 Kể chuyện Part 7 dùng <b>quá khứ đơn</b>. Động từ bất quy tắc cần nhớ: go → <b>went</b> · take → <b>took</b> · see → <b>saw</b> · eat → <b>ate</b> · break → <b>broke</b> · win → <b>won</b> · buy → <b>bought</b> · find → <b>found</b></p>'
             '<p>📌 Nối ý: <b>First</b> · <b>then</b> · <b>after that</b> · <b>because</b> (lý do) · <b>so</b> (kết quả) · <b>but</b> (trái ý)</p>'
             '<p>📌 Email Part 6: <b>Hi …,</b> → trả lời <b>đủ 3 ý</b> → <b>See you soon / Love,</b> + tên. -ing: shop → shopp<b>ing</b>, run → runn<b>ing</b>, drive → driv<b>ing</b>.</p>',
        mcq=[
            ['Yesterday we ___ the ferry to the island.', ['take', 'took', 'taked'], 1, 'take → <b>took</b>.'],
            ['We missed the bus ___ we walked to school.', ['because', 'so', 'but'], 1, 'Kết quả → <b>so</b>.'],
            ['The car ___ down on the motorway.', ['broke', 'breaked', 'broken'], 0, 'break → <b>broke</b>.'],
            ['I was hungry ___ I didn\'t have breakfast.', ['so', 'because', 'then'], 1, 'Lý do → <b>because</b>.'],
            ['Which is spelled correctly?', ['runing', 'running', 'runeing'], 1, 'Nguyên âm ngắn + phụ âm → gấp đôi: <b>running</b>.'],
            ['Our team ___ the match 3–1!', ['win', 'winned', 'won'], 2, 'win → <b>won</b>.'],
        ],
        grub='Viết động từ ở <b>quá khứ đơn</b>.', grub_en='Write the past simple form.',
        gap=[
            ['Last Saturday Ben [[went]] (go) to the station with his dad.', 'go → went.'],
            ['They [[bought]] (buy) two tickets for the 10 o\'clock train.', 'buy → bought.'],
            ['Suddenly Ben [[saw]] (see) a dog on the platform.', 'see → saw.'],
            ['The dog [[ate]] (eat) Ben\'s sandwich!', 'eat → ate.'],
            ['After that, a woman [[found]] (find) the dog and said sorry.', 'find → found.'],
        ],
    ),
    read=dict(
        kind='write', short='Writing Part 6 – Email', tag='Part 6', icon='✍️', title='Email to Alex – 25+ từ',
        rub='✍️ Đọc kỹ đề, trả lời <b>ĐỦ 3 ý</b>. Có lời chào và lời kết. Viết <b>25 từ trở lên</b>.',
        qtitle='Câu hỏi – câu trả lời khớp nhau', qrub='Chọn câu trả lời đúng cho mỗi câu hỏi (Which day…? / Where…? / Who…?).',
        qs=[
            ['<i>Which day</i> can you come?', ['On Saturday.', 'At the station.', 'With my brother.'], 0, 'Which day → ngày.'],
            ['<i>Where</i> shall we meet?', ['At 10 o\'clock.', 'Outside the cinema.', 'By bus.'], 1, 'Where → nơi chốn.'],
            ['<i>Who</i> will come with you?', ['My cousin, Mai.', 'Next week.', 'Because it\'s fun.'], 0, 'Who → người.'],
            ['<i>How</i> will you get there?', ['On Sunday.', 'By ferry.', 'My friend.'], 1, 'How → phương tiện.'],
        ],
        write=dict(
            min=25,
            task='<p>Your English friend Alex wants to go on a boat trip with you next weekend.</p><p>Write an email to Alex. Say:</p><ul><li>which day you can go</li><li>where you will meet</li><li>what you will bring</li></ul><p>Write <b>25 words or more</b>.</p>',
            check=['Có <b>Hi Alex,</b> và lời kết (See you soon, + tên)', 'Trả lời đủ <b>3 ý</b>: ngày – nơi gặp – mang gì', 'Từ 25 từ trở lên', 'Kiểm tra chính tả, dấu chấm, chữ hoa'],
            model='<p>Hi Alex,</p><p>I\'d love to go on the boat trip! I can go on Saturday morning. Let\'s meet at the ferry station at nine o\'clock. I\'ll bring some sandwiches and a camera.</p><p>See you soon,<br>Minh</p><p><i>(42 từ)</i></p>',
        ),
    ),
    dict=dict(
        short='Picture story', title='Nghe truyện mẫu Writing Part 7 – The train trip',
        segs=[
            [['Narrator', 'Last Sunday Lucy and her mum [[went]] to the station. They wanted to visit Grandma.'],
             ['Narrator', 'They waited on the [[platform]], but the train was late.']],
            [['Narrator', '[[Suddenly]] Lucy saw a small cat under a seat. It was cold and hungry, [[so]] Lucy gave it some milk.'],
             ['Narrator', '[[After that]], the train arrived and they [[took]] the cat to Grandma\'s house.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='17', title='Tổng ôn Test 1 – lỗi sai thường gặp', pages='trang 10–43',
    sub='Ôn modals (F6) · there is/are (F5) · present simple (F14) · past tenses (F17) · future (F20)',
    vtopic='ôn tập Test 1',
    vocab=[
        ['borrow', 'verb', 'to take something from someone and give it back later', 'mượn', 'Can I borrow your ruler?', 'Review'],
        ['crowded', 'adjective', 'full of people', 'đông đúc', 'The beach was crowded.', 'Review'],
        ['nervous', 'adjective', 'a bit afraid or worried', 'lo lắng', 'I feel nervous before tests.', 'Review'],
        ['care for', 'phrasal verb', 'to look after', 'chăm sóc', 'She cares for her little brother.', 'Review'],
        ['journalist', 'noun', 'a person who writes news', 'nhà báo', 'The journalist wrote about our school.', 'Review'],
        ['passenger', 'noun', 'a person travelling in a vehicle', 'hành khách', 'All passengers must wear seat belts.', 'Review'],
        ['prefer', 'verb', 'to like one thing more than another', 'thích hơn', 'I prefer tea to coffee.', 'Review'],
        ['timetable', 'noun', 'a list of times when things happen', 'thời gian biểu', 'Look at the timetable.', 'Review'],
        ['instead', 'adverb', 'in the place of something else', 'thay vào đó', 'Let\'s walk instead.', 'Review'],
        ['suddenly', 'adverb', 'quickly and unexpectedly', 'bỗng nhiên', 'Suddenly the lights went out.', 'Review'],
    ],
    gram=dict(
        name='Tìm và sửa lỗi sai thường gặp (Cambridge Learner Corpus)', short='Sửa lỗi sai',
        card='<p>📌 Lỗi hay gặp ở bài thi KET:<br>• <s>She can swims</s> → She can <b>swim</b> (modal + V0)<br>• <s>There is many people</s> → There <b>are</b> many people<br>'
             '• <s>He go to school</s> → He <b>goes</b> to school<br>• <s>Yesterday I buyed</s> → Yesterday I <b>bought</b><br>• <s>I will to go</s> → I <b>will go</b> / I\'m <b>going to</b> go</p>',
        mrub='✅ Chọn câu <b>đúng</b>.',
        mcq=[
            ['Chọn câu đúng:', ['You must to wear a helmet.', 'You must wear a helmet.', 'You musts wear a helmet.'], 1, 'must + V0.'],
            ['Chọn câu đúng:', ['There are some milk in the fridge.', 'There is some milk in the fridge.', 'There be some milk.'], 1, 'milk không đếm được → is.'],
            ['Chọn câu đúng:', ['My cousin live in Hanoi.', 'My cousin lives in Hanoi.', 'My cousin living in Hanoi.'], 1, 'she → lives.'],
            ['Chọn câu đúng:', ['Last week we goed to the zoo.', 'Last week we went to the zoo.', 'Last week we go to the zoo.'], 1, 'go → went.'],
            ['Chọn câu đúng:', ['I\'m going to visit my aunt tomorrow.', 'I going to visit my aunt tomorrow.', 'I will to visit my aunt.'], 0, 'be going to + V0.'],
            ['Chọn câu đúng:', ['I have lived here since three years.', 'I have lived here for three years.', 'I live here since 2020.'], 1, 'for + khoảng thời gian.'],
            ['Chọn câu đúng:', ['She is good in maths.', 'She is good at maths.', 'She is good on maths.'], 1, 'good at.'],
            ['Chọn câu đúng:', ['Thank you for your help.', 'Thank you about your help.', 'Thanks you for your help.'], 0, 'Thank you for.'],
        ],
        gtitle='Sửa lỗi sai', grub='Mỗi câu có <b>1 từ sai</b>. Viết từ đúng.', grub_en='Each sentence has one mistake. Write the correct word.',
        gap=[
            ['He can plays the piano. → He can [[play]] the piano.', 'can + V0.'],
            ['There is two museums in my town. → There [[are]] two museums.', 'two museums → are.'],
            ['My dad don\'t like fish. → My dad [[doesn\'t|does not]] like fish.', 'he → doesn\'t.'],
            ['We catched the bus at 8. → We [[caught]] the bus at 8.', 'catch → caught.'],
            ['I\'m interesting in music. → I\'m [[interested]] in music.', 'Cảm xúc của người → -ed.'],
            ['See you on the weekend! → See you [[at]] the weekend!', 'at the weekend.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Mixed exam practice', tag='Mixed', icon='🧠', title='Ôn chiến thuật 7 phần Reading & Writing',
        rub='📌 Chọn câu đúng về <b>cách làm bài</b> từng phần thi Reading & Writing.',
        qs=[
            ['Part 1 (notices): Đáp án đúng thường…', ['dùng y hệt từ trong notice', 'nói cùng ý bằng từ khác', 'là câu dài nhất'], 1, 'Paraphrase.'],
            ['Part 2 (3 đoạn văn): Câu hỏi…', ['theo thứ tự bài', 'không theo thứ tự bài', 'chỉ hỏi đoạn A'], 1, 'Không theo thứ tự.'],
            ['Part 4 (cloze 3 lựa chọn): Nên…', ['chọn từ mình biết nghĩa', 'đọc cả câu, thử từng đáp án', 'chọn đáp án B'], 1, 'Đọc cả câu.'],
            ['Part 5 (open cloze): Mỗi chỗ trống điền…', ['1 từ', '2 từ', '1–3 từ'], 0, 'Chỉ 1 từ.'],
            ['Part 6 (email): Cần…', ['viết 25+ từ, trả lời đủ 3 ý', 'viết 35+ từ', 'chỉ trả lời 1 ý'], 0, '25+ từ, đủ 3 ý.'],
            ['Part 7 (picture story): Cần…', ['tả 1 tranh đẹp nhất', 'tả đủ 3 tranh, 35+ từ', 'viết ở thì hiện tại'], 1, '3 tranh, 35+ từ, quá khứ.'],
        ],
    ),
    dict=dict(
        short='Review', title='Dictation ôn tập – A day at the museum',
        segs=[
            [['Narrator', 'Last Friday our class [[went]] to the Science Centre. It was very [[crowded]], so we waited for twenty minutes.'],
             ['Narrator', 'Our guide [[showed]] us a robot. It could [[speak]] three languages!']],
            [['Narrator', 'At [[midday]] we had lunch in the café. I [[prefer]] sandwiches to pizza, so I had a cheese sandwich.'],
             ['Narrator', 'We [[caught]] the bus home at half past three.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='21-22', title='Practice Test 3: Part 1 + Part 2 (Reading & Listening)', pages='trang 78–81, 88–90',
    sub='Notices · teenage sports stars · football match message · modals (F6) · past simple (F17) · -ed/-ing (F19)',
    vtopic='sport & notices',
    vocab=[
        ['champion', 'noun', 'a person who wins a competition', 'nhà vô địch', 'She became the national champion at 15.', 'Sport'],
        ['competition', 'noun', 'an event where people try to win', 'cuộc thi', 'He entered a swimming competition.', 'Sport'],
        ['coach', 'noun', 'a person who trains a sports team', 'huấn luyện viên', 'Our coach is very strict.', 'Sport'],
        ['train', 'verb', 'to practise a sport to get better', 'tập luyện', 'I train three times a week.', 'Sport'],
        ['medal', 'noun', 'a round piece of metal you get for winning', 'huy chương', 'She won a gold medal.', 'Sport'],
        ['match', 'noun', 'a game between two teams', 'trận đấu', 'The football match starts at 3.', 'Sport'],
        ['pitch', 'noun', 'an area of grass where you play football', 'sân bóng', 'The players ran onto the pitch.', 'Sport'],
        ['excited', 'adjective', 'feeling very happy about something that will happen', 'háo hức', 'I\'m excited about the match.', 'Feelings'],
        ['tiring', 'adjective', 'making you feel tired', 'mệt mỏi (gây mệt)', 'Running is tiring.', 'Feelings'],
        ['allowed', 'adjective', 'permitted', 'được phép', 'Dogs are not allowed on the pitch.', 'Notices'],
    ],
    gram=dict(
        name='-ed / -ing adjectives (F19) · past simple (F17)', short='-ed / -ing adjectives',
        card='<p>📌 <b>-ed</b> = cảm xúc của người: I\'m <b>bored / excited / tired / interested</b>.<br>📌 <b>-ing</b> = tính chất của vật/việc gây ra cảm xúc: The match was <b>boring / exciting / tiring / interesting</b>.</p>'
             '<p>📌 Quá khứ đơn kể chuyện vận động viên: She <b>started</b> swimming at 5. She <b>won</b> her first medal in 2021.</p>',
        mcq=[
            ['The match was really ___. We scored in the last minute!', ['excited', 'exciting', 'excite'], 1, 'Trận đấu gây hào hứng → <b>exciting</b>.'],
            ['I was ___ after the 10 km run.', ['tired', 'tiring', 'tire'], 0, 'Cảm xúc người → <b>tired</b>.'],
            ['Are you ___ in tennis?', ['interesting', 'interested', 'interest'], 1, 'be interested in.'],
            ['She ___ her first gold medal when she was 14.', ['wins', 'won', 'winned'], 1, 'Quá khứ → <b>won</b>.'],
            ['The film about the champion was ___. I fell asleep!', ['bored', 'boring', 'bore'], 1, 'Gây chán → <b>boring</b>.'],
            ['Pupils are not ___ to use the pitch after 6 pm.', ['allow', 'allowing', 'allowed'], 2, 'be allowed to.'],
        ],
        grub='Viết dạng đúng của từ trong ngoặc.', grub_en='Write the correct form of the word in brackets.',
        gap=[
            ['Training every day is very [[tiring]] (tire).', 'Việc gây mệt → -ing.'],
            ['The fans were [[excited]] (excite) when the players arrived.', 'Cảm xúc người → -ed.'],
            ['He [[started]] (start) playing football at the age of six.', 'Quá khứ.'],
            ['His coach [[taught]] (teach) him to be patient.', 'teach → taught.'],
            ['I think watching golf on TV is [[boring]] (bore).', 'Gây chán → -ing.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 2', tag='Part 2', icon='🏅', title='Three young sports stars – 6 câu',
        rub='📌 Đọc lướt cả 3 đoạn. Câu hỏi không theo thứ tự – tìm ý cùng nghĩa (paraphrase).',
        text='<h3>A Kim, 15 – swimmer</h3><p>Kim trains in the pool before school every morning. She won her first medal at the age of eleven. Her dad was a swimming coach, so he taught her. She says the hardest thing is getting up at five o\'clock.</p>'
             '<h3>B Jamal, 14 – footballer</h3><p>Jamal plays for a big city team. He moved there with his family last year. He finds the training tiring, but he still gets good marks at school. One day he wants to play for his country.</p>'
             '<h3>C Rosa, 16 – tennis player</h3><p>Rosa started playing tennis with her older sister. She travels a lot for competitions and often does her homework on planes. Last month she became national champion – the youngest ever.</p>',
        qs=[
            ['Who learnt their sport from a parent?', ['A Kim', 'B Jamal', 'C Rosa'], 0, 'A: <i>Her dad was a swimming coach … taught her</i>.'],
            ['Who studies while travelling?', ['A Kim', 'B Jamal', 'C Rosa'], 2, 'C: <i>does her homework on planes</i>.'],
            ['Who changed where they live?', ['A Kim', 'B Jamal', 'C Rosa'], 1, 'B: <i>moved there with his family</i>.'],
            ['Who doesn\'t like waking up early?', ['A Kim', 'B Jamal', 'C Rosa'], 0, 'A: <i>hardest thing is getting up at five</i>.'],
            ['Who has a dream for the future?', ['A Kim', 'B Jamal', 'C Rosa'], 1, 'B: <i>wants to play for his country</i>.'],
            ['Who recently won an important title?', ['A Kim', 'B Jamal', 'C Rosa'], 2, 'C: <i>Last month … national champion</i>.'],
        ],
    ),
    dict=dict(
        short='Listening Part 2', title='Listening Part 2 – Football match message',
        segs=[
            [['Coach', 'Hello, this is a message for the under-fifteen team. Our next match is on [[Saturday]] the [[ninth|9th]] of March.'],
             ['Coach', 'We\'re playing at Hill Park. Please be at the [[pitch]] by quarter past [[two|2]].']],
            [['Coach', 'Wear your [[blue]] shirts, not the red ones.'],
             ['Coach', 'The bus costs [[four|4]] pounds fifty. If you have questions, call me – my name is Mr [[Dawson]], D-A-W-S-O-N.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='23-24', title='Practice Test 3: Part 3 + Part 4 (Reading & Listening)', pages='trang 82–84, 91–92',
    sub='Young designer · castle visit · ferry to school · past simple vs present perfect (F2③) · make / do / have (F13)',
    vtopic='design, places & collocations',
    vocab=[
        ['designer', 'noun', 'a person who plans how clothes or things will look', 'nhà thiết kế', 'She wants to be a fashion designer.', 'Design'],
        ['sew', 'verb', 'to join cloth with a needle and thread', 'may, khâu', 'My grandma taught me to sew.', 'Design'],
        ['fashion', 'noun', 'popular styles of clothes', 'thời trang', 'She reads fashion magazines.', 'Design'],
        ['successful', 'adjective', 'having achieved what you wanted', 'thành công', 'Her shop is very successful.', 'Design'],
        ['castle', 'noun', 'a large old building with strong walls', 'lâu đài', 'We visited a castle on the hill.', 'Places'],
        ['tower', 'noun', 'a tall narrow building or part of a building', 'tháp', 'You can climb the castle tower.', 'Places'],
        ['make a mistake', 'phrase', 'to do something wrong', 'mắc lỗi', 'Everyone makes mistakes.', 'Collocations'],
        ['do homework', 'phrase', 'to do school work at home', 'làm bài tập', 'I do my homework after dinner.', 'Collocations'],
        ['have fun', 'phrase', 'to enjoy yourself', 'vui vẻ', 'Have fun at the party!', 'Collocations'],
        ['get on', 'phrasal verb', 'to go onto a bus, train or boat', 'lên (xe, tàu)', 'We got on the ferry at 7.', 'Collocations'],
    ],
    gram=dict(
        name='Past simple vs present perfect (F2③, F17) · make / do / have (F13)', short='Past simple vs present perfect',
        card='<p>📌 <b>Quá khứ đơn</b> – thời điểm xác định: She <b>started</b> her company <b>in 2015</b> / <b>last year</b> / <b>two years ago</b>.<br>'
             '📌 <b>Hiện tại hoàn thành (have/has + V3)</b> – trải nghiệm, không nói thời điểm: She <b>has designed</b> 200 dresses. <b>Have you ever been</b> to a castle?</p>'
             '<p>📌 <b>make</b> a mistake / a cake / friends · <b>do</b> homework / sport / your best · <b>have</b> fun / a party / lunch</p>',
        mcq=[
            ['She ___ her first dress when she was eight.', ['has made', 'made', 'makes'], 1, 'when she was eight → quá khứ đơn.'],
            ['___ you ever ___ a castle?', ['Did / visit', 'Have / visited', 'Do / visit'], 1, 'ever → hiện tại hoàn thành.'],
            ['I ___ to London three times.', ['have been', 'went', 'go'], 0, 'Trải nghiệm, không thời điểm → have been.'],
            ['We visited the castle ___.', ['ever', 'last Sunday', 'yet'], 1, 'Quá khứ đơn + last Sunday.'],
            ['Don\'t worry – everyone ___ mistakes.', ['does', 'makes', 'has'], 1, '<b>make</b> a mistake.'],
            ['Did you ___ fun at the party?', ['make', 'do', 'have'], 2, '<b>have</b> fun.'],
        ],
        grub='Điền <b>make / do / have</b> hoặc dạng đúng của động từ.', grub_en='Complete the sentences.',
        gap=[
            ['I always [[do]] my homework before dinner.', 'do homework.'],
            ['Let\'s [[make]] a cake for Mum\'s birthday.', 'make a cake.'],
            ['We [[have|\'ve]] never seen such a big tower.', 'never → have + V3.'],
            ['Isabella [[sold]] (sell) her first designs online in 2014.', 'Thời điểm → quá khứ đơn.'],
            ['We [[had]] lunch on the ferry yesterday.', 'have lunch → had.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 4', tag='Part 4', icon='⛴️', title='Going to school by ferry – cloze 6 câu',
        rub='📌 Thử từng đáp án vào chỗ trống. Chú ý <b>collocation</b> (make/do/have…) và phrasal verbs.',
        text='<p>Tom lives on a small island, so he (1) ___ a ferry to school every day. He (2) ___ on the boat at 7.15 and the trip takes twenty minutes. Tom says it\'s a great way to start the day. He often (3) ___ his homework on the ferry, and sometimes he sees dolphins! In winter the sea can be rough, and once the ferry was so late that Tom (4) ___ his first lesson. But he has never (5) ___ the ferry because the captain always waits for the school children. "It\'s never boring," Tom says. "We always (6) ___ fun."</p>',
        qs=[
            ['(1)', ['takes', 'goes', 'rides'], 0, '<b>take a ferry</b>.'],
            ['(2)', ['gets', 'goes', 'comes'], 0, '<b>get on</b> the boat.'],
            ['(3)', ['makes', 'does', 'has'], 1, '<b>do</b> homework.'],
            ['(4)', ['lost', 'missed', 'left'], 1, '<b>miss</b> a lesson.'],
            ['(5)', ['missed', 'lost', 'forgot'], 0, 'never missed the ferry.'],
            ['(6)', ['make', 'do', 'have'], 2, '<b>have</b> fun.'],
        ],
    ),
    dict=dict(
        short='Listening Part 3', title='Listening Part 3 – Hitomi\'s visit to the castle',
        segs=[
            [['Boy', 'How was your trip to Hardin Castle, Hitomi?'],
             ['Hitomi', 'Great! We went by [[train]] and then walked up the hill.'],
             ['Boy', 'Did you climb the [[tower]]?'],
             ['Hitomi', 'Yes – there are two hundred steps! It was [[tiring]], but the view was amazing.']],
            [['Boy', 'What did you like best?'],
             ['Hitomi', 'The old [[kitchen]]. They had a show about cooking in the past.'],
             ['Boy', 'Have you ever been there [[before]]?'],
             ['Hitomi', 'No, never. But I\'d like to go [[again]] in the summer.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='25-26', title='Practice Test 3: Part 5 + Writing Part 6–7', pages='trang 85–87, 93',
    sub='Holiday email · problems at school · pronouns (F12) · who / which / where (F11) · email + story (F23①, F8)',
    vtopic='holidays & school life',
    vocab=[
        ['resort', 'noun', 'a place where many people go on holiday', 'khu nghỉ dưỡng', 'We stayed at a beach resort.', 'Holiday'],
        ['sunbathe', 'verb', 'to sit or lie in the sun', 'tắm nắng', 'Mum likes to sunbathe on the beach.', 'Holiday'],
        ['souvenir', 'noun', 'something you buy to remember a place', 'quà lưu niệm', 'I bought a souvenir for my friend.', 'Holiday'],
        ['sightseeing', 'noun', 'visiting interesting places as a tourist', 'tham quan', 'We went sightseeing in Rome.', 'Holiday'],
        ['headteacher', 'noun', 'the person in charge of a school', 'hiệu trưởng', 'The headteacher spoke to us.', 'School'],
        ['timetable', 'noun', 'a list of lessons and times', 'thời khóa biểu', 'We have a new timetable.', 'School'],
        ['canteen', 'noun', 'a room in a school where students eat', 'căng tin', 'The canteen food is good.', 'School'],
        ['invite', 'verb', 'to ask someone to come to a party or event', 'mời', 'I want to invite you to my party.', 'Party'],
        ['decorate', 'verb', 'to make something look nice', 'trang trí', 'We decorated the room with balloons.', 'Party'],
        ['guest', 'noun', 'a person who is invited to a party', 'khách mời', 'There were thirty guests.', 'Party'],
    ],
    gram=dict(
        name='Pronouns (F12) · relative who / which / where (F11)', short='Pronouns · who / which / where',
        card='<p>📌 Đại từ: I – me – my – mine · you – you – your · he – him – his · she – her – her · we – us – our · they – them – their</p>'
             '<p>📌 <b>who</b> = người · <b>which</b> = vật · <b>where</b> = nơi chốn<br>• The girl <b>who</b> sits next to me is Mai.<br>• This is the souvenir <b>which</b> I bought.<br>• That\'s the hotel <b>where</b> we stayed.</p>',
        mcq=[
            ['This is the resort ___ we stayed last summer.', ['which', 'where', 'who'], 1, 'Nơi chốn → <b>where</b>.'],
            ['The teacher ___ teaches us art is very kind.', ['who', 'which', 'where'], 0, 'Người → <b>who</b>.'],
            ['I lost the bag ___ my aunt gave me.', ['who', 'where', 'which'], 2, 'Vật → <b>which</b>.'],
            ['Sara and Ben invited ___ to their party.', ['we', 'us', 'our'], 1, 'Tân ngữ → <b>us</b>.'],
            ['Is this pen yours or ___?', ['her', 'hers', 'she'], 1, 'Đại từ sở hữu → <b>hers</b>.'],
            ['The guests brought ___ own food.', ['their', 'them', 'they'], 0, 'Tính từ sở hữu → <b>their</b>.'],
        ],
        grub='Điền <b>who / which / where</b> hoặc đại từ.', grub_en='Complete with who, which, where or a pronoun.',
        gap=[
            ['That\'s the canteen [[where]] we have lunch.', 'Nơi → where.'],
            ['Mr Lee is the headteacher [[who]] started the music club.', 'Người → who.'],
            ['I\'ve got a new phone. Do you want to see [[it]]?', 'Thay cho vật → it.'],
            ['My parents took [[me]] sightseeing in Hue.', 'Tân ngữ → me.'],
            ['It\'s the game [[which|that]] I play every day.', 'Vật → which.'],
        ],
    ),
    read=dict(
        kind='write', short='Writing Part 7 – Story', tag='Part 7', icon='🖼️', title='Picture story – The party (35+ từ)',
        rub='✍️ Nhìn 3 tranh (mô tả bên dưới), viết câu chuyện <b>35 từ trở lên</b>, dùng <b>quá khứ đơn</b> + then / after that / because / so.',
        write=dict(
            min=35,
            task='<p><b>Look at the three pictures. Write the story shown in the pictures.</b></p><ol><li>🎈 Linh and her brother are decorating the living room with balloons.</li><li>🐶 Their dog jumps on the table and the cake falls on the floor.</li><li>🍕 The guests arrive. Everyone is laughing and eating pizza.</li></ol><p>Write <b>35 words or more</b>.</p>',
            check=['Tả đủ <b>3 tranh</b>', 'Dùng <b>quá khứ đơn</b> (decorated, jumped, fell, arrived…)', 'Có từ nối: First, then, after that, because, so', 'Từ 35 từ trở lên'],
            model='<p>Last Saturday Linh and her brother decorated the living room for their party. Then their dog jumped on the table and the birthday cake fell on the floor! Linh was sad, so Dad ordered some pizza. After that, the guests arrived and everyone laughed and had fun.</p><p><i>(48 từ)</i></p>',
        ),
    ),
    dict=dict(
        short='Listening Part 5', title='Listening Part 5 – Angela\'s problems at school',
        segs=[
            [['Dad', 'How was school today, Angela?'],
             ['Angela', 'Not great. We have a new [[timetable]] and I forgot my PE kit.'],
             ['Dad', 'Oh no. What about lunch?'],
             ['Angela', 'The [[canteen]] was closed, so I ate my sandwich in the classroom.']],
            [['Dad', 'Anything good?'],
             ['Angela', 'Yes! The [[headteacher]] gave me a prize for my story.'],
             ['Dad', 'Well done! Who [[helped]] you with it?'],
             ['Angela', 'Nobody. I wrote it all [[myself]].']],
        ],
    ),
))

BLOCKS.append(dict(
    days='27', title='Tổng ôn Test 1 + Practice Test 3', pages='Training Test 1 + Practice Test 3',
    sub='Ôn chiến thuật 12 dạng bài + lỗi sai từ mock test 1–2',
    vtopic='ôn tập Test 1 + Practice Test 3',
    vocab=[
        ['exhibition', 'noun', 'a show of paintings or objects', 'triển lãm', 'The art exhibition is free.', 'Review'],
        ['champion', 'noun', 'a person who wins a competition', 'nhà vô địch', 'He is the chess champion.', 'Review'],
        ['souvenir', 'noun', 'something to remember a place', 'quà lưu niệm', 'I bought a souvenir.', 'Review'],
        ['instructions', 'noun', 'information about how to do something', 'hướng dẫn', 'Follow the instructions.', 'Review'],
        ['successful', 'adjective', 'having achieved what you wanted', 'thành công', 'The concert was successful.', 'Review'],
        ['crowded', 'adjective', 'full of people', 'đông đúc', 'The market is crowded.', 'Review'],
        ['decorate', 'verb', 'to make something look nice', 'trang trí', 'Let\'s decorate the classroom.', 'Review'],
        ['miss', 'verb', 'to be too late for something', 'lỡ', 'Don\'t miss the bus!', 'Review'],
        ['prefer', 'verb', 'to like one thing more', 'thích hơn', 'I prefer cats to dogs.', 'Review'],
        ['allowed', 'adjective', 'permitted', 'được phép', 'Phones are not allowed in class.', 'Review'],
    ],
    gram=dict(
        name='Tổng ôn ngữ pháp (F4–F23)', short='Tổng ôn ngữ pháp',
        card='<p>📌 Modals + V0 (F6) · There is/are (F5) · Present simple (F14) · Past simple (F17) · Present perfect (F2③) · Future: will / going to (F20) · -ed/-ing (F19) · who/which/where (F11) · Pronouns (F12)</p>',
        mcq=[
            ['You ___ bring your passport. It\'s necessary.', ['must', 'mustn\'t', 'don\'t have to'], 0, 'Bắt buộc → must.'],
            ['Look at those clouds! It ___ rain.', ['is going to', 'goes to', 'will to'], 0, 'Dấu hiệu → be going to.'],
            ['I ___ this book three times.', ['read', 'have read', 'reading'], 1, 'Trải nghiệm → have read.'],
            ['Is this the shop ___ you bought your shoes?', ['which', 'who', 'where'], 2, 'Nơi → where.'],
            ['The trip was very ___.', ['interested', 'interesting', 'interest'], 1, 'Gây hứng thú → -ing.'],
            ['There ___ some juice in the fridge.', ['are', 'is', 'be'], 1, 'juice không đếm được → is.'],
            ['My uncle ___ in a bank.', ['work', 'works', 'working'], 1, 'he → works.'],
            ['We ___ to the beach last weekend.', ['go', 'have gone', 'went'], 2, 'last weekend → went.'],
        ],
        grub='Viết dạng đúng của động từ.', grub_en='Write the correct form of the verb.',
        gap=[
            ['I think it [[will]] be sunny tomorrow.', 'Dự đoán → will.'],
            ['She [[has]] never eaten sushi.', 'never → has + V3.'],
            ['They [[visited]] (visit) the castle two years ago.', 'ago → quá khứ đơn.'],
            ['Students [[mustn\'t|must not]] use phones in the exam.', 'Cấm.'],
            ['My brother [[doesn\'t|does not]] like football.', 'he → doesn\'t.'],
        ],
    ),
    read=dict(
        kind='open', short='Reading Part 5', tag='Part 5', icon='✉️', title='Email from Lucy – open cloze 6 chỗ trống',
        rub='📌 Chỉ viết <b>1 từ</b>. Nhìn từ trước và sau chỗ trống.',
        text='<p>Hi Mai,</p><p>I\'m writing [[to]] tell you about my holiday. We stayed in a hotel [[which|that]] was next to the beach. Every morning I swam in the sea, and my parents sunbathed. One day we [[went]] sightseeing in the old town. I bought a souvenir for you – I hope you like [[it]]! '
             'Have you finished your exams [[yet]]? Let\'s meet [[when]] I get back.</p><p>Love,<br>Lucy</p>',
        ex='<b>Đáp án:</b> (1) to – writing to tell · (2) which / that – vật · (3) went – quá khứ · (4) it – thay cho souvenir · (5) yet – câu hỏi hiện tại hoàn thành · (6) when – khi.',
    ),
    dict=dict(
        short='Review', title='Dictation ôn tập – Our class trip',
        segs=[
            [['Narrator', 'Our class trip was on the [[fifteenth|15th]] of May. We [[took]] a coach to the museum.'],
             ['Narrator', 'The guide [[who]] showed us around was very funny.']],
            [['Narrator', 'In the afternoon we went to the beach, [[where]] we played football.'],
             ['Narrator', 'It was a [[tiring]] day, but we all had [[fun]].']],
        ],
    ),
))
