# PET A – Compact Preliminary for Schools (2nd ed.) Unit 1–3 + Ready for B1 Preliminary for Schools (Test 1–2)
# Lesson plan: LESSON PLAN PET A - COMPACT (tab PET A1: Day 1–14, PET A2: Day 15–30)
# vocab row: [word, part of speech, English definition, nghĩa tiếng Việt, example, tag]
# mcq: [question, [options], index đúng, giải thích]; gap: [câu có [[đáp án|đáp án khác]], giải thích]
# read: dict hoặc list các dict (kind: mcq / notice / open / write)

BLOCKS = []

T1P2 = ['A Getting started on classical Greek', 'B Hebrew reading course', 'C Latin courses in Cambridge', 'D Mandarin classes at Ni Hao', 'E Learning Japanese in England', 'F Intensive Japanese', 'G Korean School of London', 'H A taste of Sweden']
T1P4 = ['A A short tutorial explains to the viewer how to make choices.', 'B Despite this, people appeared to lose interest in the genre.', 'C But then something unusual happens.', 'D Whatever decision was made, however, the film ending was the same.', 'E It is an interactive episode of a popular sci-fi series that came out in 2018.', 'F The filmed scene could then be moved onto a chosen digital background.', 'G But the idea itself is even older.', 'H Since there are different possible developments, the end depends on each viewer.']
T2P2 = ['A hardtimes.co.uk', 'B HallofFame.com', 'C LadiesandGentlemen.com', 'D londonhistoryweb.co.uk', 'E InventorsWorkshop.com', 'F 19thcentury.com', 'G victoriancloset.co.uk', 'H thevictorianpage.com']

# ============================================================ PET A1 · UNIT 1
BLOCKS.append(dict(
    days='1-2', title='Unit 1 – Finding an e-pal', pages='Compact PET Unit 1 SB trang 6–9 · Ready for B1 Test 1 Reading Part 2',
    sub='E-pals, free time & personality · school collocations (F13) · Reading Part 2 + Listening Part 2',
    vtopic='e-pals, free time & personality',
    vocab=[
        ['e-pal', 'noun', 'a friend you write to by email, often in another country', 'bạn qua thư điện tử', 'My e-pal lives in Australia.', 'Friends'],
        ['spare time', 'noun', 'time when you are not working or studying', 'thời gian rảnh', 'What do you do in your spare time?', 'Free time'],
        ['keen on', 'adjective', 'very interested in something', 'rất thích, say mê', 'I\'m keen on photography.', 'Free time'],
        ['interested in', 'adjective', 'wanting to know more about something', 'quan tâm, thích', 'She is interested in other cultures.', 'Free time'],
        ['outgoing', 'adjective', 'friendly and happy to meet new people', 'hòa đồng, cởi mở', 'Tom is outgoing and talks to everyone.', 'Personality'],
        ['shy', 'adjective', 'nervous about talking to people you don\'t know', 'nhút nhát', 'I was shy on my first day at school.', 'Personality'],
        ['sense of humour', 'noun', 'the ability to laugh at things and make people laugh', 'khiếu hài hước', 'My best friend has a great sense of humour.', 'Personality'],
        ['get on with', 'phrasal verb', 'to have a friendly relationship with someone', 'hòa hợp với', 'I get on well with my sister.', 'Friends'],
        ['have something in common', 'phrase', 'to share the same interests', 'có điểm chung', 'We have a lot in common – we both love music.', 'Friends'],
        ['abroad', 'adverb', 'in or to another country', 'ở nước ngoài', 'I\'d like to study abroad one day.', 'Friends'],
        ['culture', 'noun', 'the way of life and traditions of a group of people', 'văn hóa', 'I want to learn about Japanese culture.', 'Friends'],
        ['do homework', 'collocation', 'to complete school work at home', 'làm bài tập về nhà', 'I do my homework after dinner.', 'School'],
        ['take an exam', 'collocation', 'to do an official test', 'thi, làm bài thi', 'We take our exams in June.', 'School'],
        ['pass an exam', 'collocation', 'to be successful in a test', 'thi đỗ', 'I hope I pass my English exam.', 'School'],
    ],
    gram=dict(
        name='School collocations – do / make / take / pass / fail (F13 – PET A)', short='School collocations (F13)',
        card='<p>📌 <b>do</b> + homework / an exercise / a project / your best<br>📌 <b>make</b> + friends / a mistake / notes / a noise<br>'
             '📌 <b>take</b> + an exam / a test / notes / a break<br>📌 <b>pass</b> an exam = thi đỗ · <b>fail</b> an exam = thi trượt · <b>revise for</b> an exam = ôn thi</p>'
             '<p>📌 <b>Present simple</b> cho thói quen: I usually <b>do</b> my homework after dinner. She <b>takes</b> the bus to school.</p>',
        mrub='✅ Nhớ: <b>do</b> homework, <b>make</b> friends / mistakes, <b>take</b> an exam.',
        mcq=[
            ['I always ___ my homework before I watch TV.', ['make', 'do', 'take'], 1, '<b>do</b> homework.'],
            ['It\'s easy to ___ friends at a new school if you are outgoing.', ['do', 'make', 'get'], 1, '<b>make</b> friends.'],
            ['We ___ our English exam next Friday.', ['take', 'make', 'do'], 0, '<b>take</b> an exam = làm bài thi.'],
            ['Don\'t worry if you ___ a mistake. Just try again.', ['do', 'take', 'make'], 2, '<b>make</b> a mistake.'],
            ['Maria studied hard, so she ___ her maths test.', ['passed', 'failed', 'revised'], 0, 'Học chăm → <b>passed</b> (thi đỗ).'],
            ['Can you ___ notes while the teacher is talking?', ['do', 'take', 'pass'], 1, '<b>take</b> notes = ghi chép.'],
            ['My e-pal ___ in Canada and speaks French and English.', ['live', 'lives', 'living'], 1, 'Present simple, ngôi 3 số ít → <b>lives</b>.'],
            ['I\'m really keen ___ drawing.', ['in', 'at', 'on'], 2, '<b>keen on</b>.'],
        ],
        gtitle='Điền động từ đúng', grub='Điền <b>do / make / take / pass / fail</b> (chia động từ nếu cần).',
        grub_en='Write do, make, take, pass or fail in the correct form.',
        gap=[
            ['I need to [[do]] a project about my e-pal\'s country.', 'do a project.'],
            ['He [[makes]] friends very easily because he\'s funny.', 'make friends; ngôi 3 → makes.'],
            ['Students must [[take]] a test at the end of each unit.', 'take a test.'],
            ['If you don\'t revise, you might [[fail]] the exam.', 'Không ôn → có thể thi trượt → fail.'],
            ['Let\'s [[take]] a short break and then continue.', 'take a break.'],
            ['I was so happy when I [[passed]] my piano exam!', 'Thi đỗ, quá khứ → passed.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 2 (Ready for B1)', tag='Part 2', icon='🌏', title='Ready for B1 · Test 1 · Language courses – 5 câu',
        rub='📌 Gạch chân <b>tất cả</b> những điều mỗi người cần (thời gian, trình độ, mục đích…). Chọn khóa học đáp ứng <b>ĐỦ</b> các yêu cầu, không chỉ trùng 1 từ.',
        text='<p><b>The people below all want to learn a new language. Read the descriptions of eight language courses. Decide which course would be the most suitable for each person.</b></p>'
             '<h3>Language Courses</h3>'
             '<p><b>A Getting started on classical Greek</b> – This 10-hour course is for first-time learners of Greek who would like to start studying a classical language. After learning about the main grammar and pronunciation rules of this language, students are offered the chance to put in some early practice. Every Monday from 5 to 7 p.m.</p>'
             '<p><b>B Hebrew reading course</b> – This intensive course will examine the history of this unique language from its early origins to its modern form as well as its influence on the Greek and Latin alphabets. You will also learn how to recognise the letters in ancient inscriptions and understand word structure. Lessons are three times a week from 8 to 10 a.m.</p>'
             '<p><b>C Latin courses in Cambridge</b> – Join our weekly morning classes, which run for 20 weeks over two terms: the classes are limited to a maximum of 12 students, to make sure every student gets the necessary attention to learn Latin. We offer courses at levels 1–3, suitable for both beginners and advanced Latin speakers.</p>'
             '<p><b>D Mandarin classes at the \u2018Ni Hao Language Centre\u2019</b> – This school offers both one-on-one lessons or small classes for up to 3 times a week. In about half a year students can learn to speak Mandarin and get ready for the HSK national exam. We also provide a list of host families in China if you plan to travel there at the end of the course.</p>'
             '<p><b>E Learning Japanese in England</b> – This elementary-level Japanese course, consisting of 30 evening lessons over 15 weeks, is designed for people who want to learn basic everyday life expressions. Each lesson covers dialogues, vocabulary, grammar, quizzes and role plays. After completing this course, you will be able to talk about simple topics and know about Japanese culture.</p>'
             '<p><b>F Intensive Japanese</b> – Need to refresh your vocabulary and conversation skills in Japanese? Join our crash course for intermediate learners and improve your pronunciation with a personal mother-tongue tutor: in a fortnight you will be able to talk about a selection of topics from hobbies to schoolwork. Classes can be arranged to fit your schedules.</p>'
             '<p><b>G Korean School of London</b> – Our Korean language program includes both teenage and children courses every Thursday and Saturday morning from January to June. The classes will focus on speaking, listening and vocabulary exercises to provide everyday speaking skills, but teenage students will also learn to read and write a few characters.</p>'
             '<p><b>H A taste of Sweden</b> – This course is open to teenagers and adults who want to learn Swedish and join our 2-week exchange programme in Stockholm. Students will learn how to communicate with people in common everyday situations. Classes are from 3.30 to 5.00 p.m. every Thursday, but you can practise online with your host family in Sweden, too.</p>',
        qs=[
            ['<b>Tanya</b> would like to learn an oriental language and know more about Asian culture. She can attend classes twice a week for up to six months. She enjoys learning in little groups and wants to get an end-course certificate.', T1P2, 3,
             'D: Mandarin (châu Á), lớp nhỏ, tối đa 3 buổi/tuần, khoảng nửa năm, có kỳ thi HSK (chứng chỉ).'],
            ['<b>Haruki</b>\'s going to start an international high school in England. He studied Japanese at a junior high school but he needs to brush it up before the entrance test. He wants to improve his speaking and he\'d prefer one-to-one lessons around lunchtime.', T1P2, 5,
             'F: khóa cấp tốc cho người đã học (intermediate), gia sư riêng, giờ học sắp xếp theo lịch.'],
            ['<b>Kate and her mother Lara</b> are planning to learn a European foreign language in the same class. Lara is at school in the morning so she can only do an afternoon course. She would like to find email pen pals that she can visit in their country.', T1P2, 7,
             'H: tiếng Thụy Điển (châu Âu), cho cả teen và người lớn, học buổi chiều, có trao đổi ở Stockholm.'],
            ['<b>Rajani</b> is fond of archaeology. He would like to learn Latin or Greek to help him improve his knowledge of past civilisations. He doesn\'t have much time so he is looking for an afternoon beginner course that will help him to read aloud real works from the classics.', T1P2, 0,
             'A: tiếng Hy Lạp cổ cho người mới, khóa ngắn 10 giờ, 5–7 giờ chiều, học phát âm.'],
            ['<b>Gabriel</b> is a 16-year-old boy whose parents are planning a trip to the Far East next summer. He would like to learn an Asian language and he\'s looking for classes with people the same age as him. He also wants to learn how to write and read characters.', T1P2, 6,
             'G: tiếng Hàn, có lớp cho teen, học đọc và viết chữ.'],
        ],
    ),
    dict=dict(
        short='Listening Part 2', title='Listening Part 2 – Two friends talk about e-pals',
        segs=[
            [['Girl', 'Have you got an [[e-pal]], Sam?'],
             ['Boy', 'Yes, his name is Kenji and he lives in [[Japan]]. We write to each other every [[week]].'],
             ['Girl', 'What do you write about?']],
            [['Boy', 'Mostly our hobbies. We\'re both really [[keen]] on football and video games.'],
             ['Boy', 'He\'s quite [[shy]], but he has a great sense of [[humour]].'],
             ['Girl', 'That sounds fun. I\'d like an e-pal who speaks [[Spanish]].']],
        ],
    ),
))

BLOCKS.append(dict(
    days='3-4', title='Unit 1 – Present simple & continuous', pages='Compact PET Unit 1 SB trang 10–11 · Ready for B1 Test 1 Reading Part 5',
    sub='Likes & dislikes + -ing forms · present simple vs continuous (F14) · Reading Part 5',
    vtopic='likes, dislikes & daily life',
    vocab=[
        ['enjoy', 'verb', 'to like doing something', 'thích, tận hưởng', 'I enjoy reading comics.', 'Likes'],
        ['can\'t stand', 'phrase', 'to hate something very much', 'không chịu nổi, rất ghét', 'I can\'t stand getting up early.', 'Likes'],
        ['don\'t mind', 'phrase', 'to be happy to do something or not worry about it', 'không phiền, không ngại', 'I don\'t mind helping with the dishes.', 'Likes'],
        ['look forward to', 'phrasal verb', 'to feel happy about something that is going to happen', 'mong chờ', 'I\'m looking forward to the holidays.', 'Likes'],
        ['be good at', 'phrase', 'to be able to do something well', 'giỏi về', 'She is good at drawing.', 'Likes'],
        ['be worried about', 'phrase', 'to feel nervous because something bad may happen', 'lo lắng về', 'He\'s worried about the test.', 'Likes'],
        ['routine', 'noun', 'the things you do every day, usually in the same order', 'thói quen hằng ngày', 'My morning routine starts at 6.30.', 'Daily life'],
        ['at the moment', 'phrase', 'now', 'hiện tại, lúc này', 'I\'m reading a great book at the moment.', 'Daily life'],
        ['director', 'noun', 'the person who tells the actors what to do in a film', 'đạo diễn', 'Steven Spielberg is a famous film director.', 'Films'],
        ['online', 'adjective', 'using the internet', 'trực tuyến', 'Online shopping is very popular.', 'Shopping'],
        ['item', 'noun', 'one thing in a list or a group of things', 'món hàng, mục', 'I bought three items online.', 'Shopping'],
        ['courier', 'noun', 'a person who delivers parcels', 'người giao hàng', 'The courier brought my parcel this morning.', 'Shopping'],
        ['local', 'adjective', 'from the area near you', 'địa phương', 'We buy vegetables from local farmers.', 'Shopping'],
        ['advantage', 'noun', 'something good that helps you', 'ưu điểm, lợi thế', 'One advantage of online shops is that they are open all day.', 'Shopping'],
    ],
    gram=dict(
        name='Present simple vs present continuous + -ing forms (F14 + F9)', short='Present simple vs continuous (F14)',
        card='<p>📌 <b>Present simple</b> – thói quen, sự thật: I <b>go</b> swimming every Saturday. Water <b>boils</b> at 100°C.<br>'
             'Dấu hiệu: always, usually, often, sometimes, never, every day…</p>'
             '<p>📌 <b>Present continuous</b> – đang xảy ra / tạm thời: I <b>am doing</b> my homework now. She <b>is staying</b> with her aunt this week.<br>'
             'Dấu hiệu: now, at the moment, today, this week, Look! Listen!</p>'
             '<p>📌 Động từ trạng thái (like, love, know, want, need, believe) <b>không</b> dùng tiếp diễn: I <s>am knowing</s> → I <b>know</b>.</p>'
             '<p>📌 <b>-ing forms</b> sau: enjoy, can\'t stand, don\'t mind, love, hate + <b>V-ing</b>; sau giới từ: good at <b>swimming</b>, look forward to <b>seeing</b>.</p>',
        mrub='✅ Nhìn dấu hiệu thời gian trước khi chọn thì. Sau <b>enjoy / can\'t stand / giới từ</b> → V-ing.',
        mcq=[
            ['My brother ___ football every Sunday.', ['plays', 'is playing', 'play'], 0, 'every Sunday → thói quen → <b>plays</b>.'],
            ['Shh! The baby ___ at the moment.', ['sleeps', 'is sleeping', 'sleep'], 1, 'at the moment → <b>is sleeping</b>.'],
            ['I ___ what you mean.', ['am understanding', 'understand', 'understanding'], 1, 'Động từ trạng thái → <b>understand</b>.'],
            ['Look! It ___ outside.', ['snows', 'snow', 'is snowing'], 2, 'Look! → đang xảy ra → <b>is snowing</b>.'],
            ['I can\'t stand ___ in long queues.', ['wait', 'waiting', 'to waiting'], 1, 'can\'t stand + <b>V-ing</b>.'],
            ['We\'re looking forward to ___ you next week.', ['see', 'seeing', 'saw'], 1, 'look forward to + <b>V-ing</b>.'],
            ['She ___ with her grandparents this month because her parents are away.', ['stays', 'is staying', 'stay'], 1, 'Tạm thời → <b>is staying</b>.'],
            ['Are you good at ___ stories?', ['write', 'writing', 'writes'], 1, 'Sau giới từ <b>at</b> → V-ing.'],
        ],
        gtitle='Chia động từ trong ngoặc', grub='Viết động từ ở <b>present simple</b>, <b>present continuous</b> hoặc <b>V-ing</b>.',
        grub_en='Write the verb in the correct form.',
        gap=[
            ['My e-pal usually [[writes]] (write) to me on Sundays.', 'usually → present simple, ngôi 3 → writes.'],
            ['I [[am reading|\'m reading]] (read) a book about Spielberg at the moment.', 'at the moment → am reading.'],
            ['Most people [[buy]] (buy) things online these days.', 'Sự thật chung → buy.'],
            ['Do you enjoy [[shopping]] (shop) with your friends?', 'enjoy + V-ing → shopping.'],
            ['Listen! Someone [[is knocking|\'s knocking]] (knock) at the door.', 'Listen! → is knocking.'],
            ['I don\'t mind [[doing]] (do) the washing-up.', 'don\'t mind + V-ing → doing.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 5 (Ready for B1)', tag='Part 5', icon='🛒', title='Ready for B1 · Test 1 · Online shopping vs traditional shopping – 6 câu',
        rub='📌 Đọc cả câu, nhìn từ <b>trước và sau</b> chỗ trống: cần giới từ, đại từ quan hệ, từ nối hay cụm cố định?',
        text='<h3>Online shopping vs Traditional shopping</h3>'
             '<p>In today\'s world there is hardly anyone who <b>(21)</b> ______ never bought anything online. Shopping online allows us to find whatever we want to buy and is now more popular than ever. You just need to create an account and look <b>(22)</b> ______ the items which loads of online stores offer. All you have to do when you are ready is click the \u2018enter\u2019 key and wait for the courier to bring you <b>(23)</b> ______ you paid for.</p>'
             '<p>However, the number of people who refuse to become slaves of technology and consumerism is increasing: they keep <b>(24)</b> ______ most of their shopping traditionally. They think that <b>(25)</b> ______ they lose a lot of time going to the right shop, they can check the item, try on clothes and know where the product comes from. They know online shopping has <b>(26)</b> ______ advantages but they still prefer traditional shopping as a way to help local businesses to keep their jobs despite the competition they have to face now.</p>',
        qs=[
            ['(21)', ['is', 'had', 'does', 'has'], 3, '<b>has never bought</b> – hiện tại hoàn thành (has + V3).'],
            ['(22)', ['up', 'like', 'for', 'after'], 2, '<b>look for</b> = tìm kiếm.'],
            ['(23)', ['which', 'whose', 'what', 'that'], 2, '<b>what</b> = the thing(s) which: thứ bạn đã trả tiền.'],
            ['(24)', ['receiving', 'doing', 'making', 'taking'], 1, '<b>do the shopping</b>.'],
            ['(25)', ['despite', 'if', 'unless', 'although'], 3, '<b>although</b> + mệnh đề: mặc dù mất thời gian…'],
            ['(26)', ['much', 'many', 'a lot', 'too'], 1, '<b>many</b> + danh từ số nhiều (advantages).'],
        ],
    ),
    dict=dict(
        short='Present simple & continuous', title='Nghe – My e-pal\'s week',
        segs=[
            [['Girl', 'Hi! I\'m Lucy. I [[live]] in Manchester and I [[go]] to Park Hill School.'],
             ['Girl', 'I usually [[walk]] to school, but this week I\'m [[taking]] the bus because it\'s raining.']],
            [['Girl', 'In my spare time I [[enjoy]] playing the guitar. I can\'t stand [[tidying]] my room!'],
             ['Girl', 'At the moment I\'m [[writing]] a story for a competition. I\'m looking forward to [[hearing]] the results.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='5-6', title='Unit 1 – Writing an email', pages='Compact PET Unit 1 SB trang 12–13 + Revision trang 70 · Ready for B1 Test 1 Writing Part 1',
    sub='Email: beginnings & endings, linking words, punctuation (F22) · Writing Part 1',
    vtopic='emails, food & family',
    vocab=[
        ['greeting', 'noun', 'words you use to say hello, e.g. Dear Pam, Hi Sue', 'lời chào', 'Start your email with a greeting.', 'Email'],
        ['reply', 'verb', 'to answer a letter or email', 'trả lời', 'Please reply to my email soon.', 'Email'],
        ['suggest', 'verb', 'to give an idea for someone to think about', 'đề xuất, gợi ý', 'I suggest we meet at the café.', 'Email'],
        ['recommend', 'verb', 'to say that something is good', 'giới thiệu, khuyên dùng', 'I recommend this pizza place.', 'Email'],
        ['offer', 'verb', 'to say you will do something for someone', 'đề nghị (giúp)', 'I can offer to send you some photos.', 'Email'],
        ['presentation', 'noun', 'a talk to a group of people about a subject', 'bài thuyết trình', 'I\'m preparing a presentation on food.', 'School'],
        ['dish', 'noun', 'food cooked in a particular way', 'món ăn', 'Pho is a famous Vietnamese dish.', 'Food'],
        ['recipe', 'noun', 'instructions for cooking a dish', 'công thức nấu ăn', 'This recipe is very easy.', 'Food'],
        ['ingredient', 'noun', 'one of the foods you use to make a dish', 'nguyên liệu', 'Rice is the main ingredient.', 'Food'],
        ['spicy', 'adjective', 'with a hot, strong taste', 'cay', 'I love spicy noodles.', 'Food'],
        ['traditional', 'adjective', 'done in the same way for a long time', 'truyền thống', 'We eat traditional food at Tet.', 'Food'],
        ['relative', 'noun', 'a member of your family', 'họ hàng', 'All my relatives come for dinner at New Year.', 'Family'],
        ['grow up', 'phrasal verb', 'to change from a child to an adult', 'lớn lên', 'I grew up in a small village.', 'Family'],
        ['look after', 'phrasal verb', 'to take care of someone', 'chăm sóc', 'I look after my little sister after school.', 'Family'],
    ],
    gram=dict(
        name='Linking words & email language (F22)', short='Linking words & email (F22)',
        card='<p>📌 <b>Mở thư:</b> Hi Amy, / Dear Pam, · Thanks for your email. · It was great to hear from you.<br>'
             '📌 <b>Kết thư:</b> Write soon! · See you soon, · Best wishes, · Love, + tên</p>'
             '<p>📌 <b>Từ nối:</b> and (thêm) · but (đối lập) · so (kết quả) · because (lý do) · also / too (cũng) · although (mặc dù) · or (hoặc)</p>'
             '<p>📌 <b>Chức năng:</b> gợi ý <i>Why don\'t you…? / I suggest…</i> · đề nghị <i>I\'ll… / I can…</i> · ý kiến <i>I think the best… is…</i> · rủ <i>Shall we…?</i></p>',
        mrub='✅ Trả lời <b>đủ 4 ghi chú</b> của đề, dùng từ nối để câu dài và tự nhiên hơn.',
        mcq=[
            ['I\'d love to help you ___ I know a lot about food.', ['but', 'because', 'although'], 1, 'Lý do → <b>because</b>.'],
            ['Pho is delicious, ___ it\'s quite spicy.', ['but', 'so', 'because'], 0, 'Đối lập → <b>but</b>.'],
            ['It was raining, ___ we stayed at home.', ['because', 'so', 'or'], 1, 'Kết quả → <b>so</b>.'],
            ['Which phrase is an <b>offer</b>?', ['I\'ll send you some photos.', 'Why don\'t you cook pho?', 'Shall we go out?'], 0, '<b>I\'ll…</b> = đề nghị làm giúp.'],
            ['Which phrase is a <b>suggestion</b>?', ['I think so.', 'Why don\'t you make spring rolls?', 'Thanks for your email.'], 1, '<b>Why don\'t you…?</b> = gợi ý.'],
            ['Which is a good <b>ending</b> for an email to a friend?', ['Dear Amy,', 'Yours faithfully,', 'Write soon! Love, Minh'], 2, 'Thư bạn bè → <b>Write soon! Love,</b>'],
            ['___ it\'s easy to make, banh mi is very tasty.', ['Although', 'Because', 'So'], 0, '<b>Although</b> + mệnh đề, mệnh đề.'],
            ['I can send you a recipe, and I can ___ send some photos.', ['too', 'also', 'so'], 1, '<b>also</b> đứng trước động từ thường.'],
        ],
        gtitle='Hoàn thành email', grub='Điền <b>1 từ</b>: and / but / so / because / also / Why / I\'ll / Thanks.',
        grub_en='Write ONE word in each gap.',
        gap=[
            ['[[Thanks]] for your email – it was great to hear from you!', 'Mở thư → Thanks for your email.'],
            ['I\'m glad to help [[because|as]] I love cooking.', 'Lý do → because.'],
            ['People here eat a lot of rice [[and]] fresh vegetables.', 'Thêm ý → and.'],
            ['[[I\'ll|I will|I can]] send you some photos of my favourite dishes.', 'Đề nghị → I\'ll.'],
            ['[[Why]] don\'t you make spring rolls? They\'re easy!', 'Gợi ý → Why don\'t you…?'],
            ['The recipe is quick, [[so]] you can make it the night before.', 'Kết quả → so.'],
        ],
    ),
    read=dict(
        kind='write', short='Writing Part 1 – Email (Ready for B1)', tag='Part 1', icon='✍️', title='Ready for B1 · Test 1 · Email to Amy – about 100 words',
        rub='✍️ Viết email khoảng <b>100 từ</b>, dùng <b>ĐỦ 4 ghi chú</b>. Có lời chào, chia đoạn, có lời kết.',
        qtitle='Nhận ra chức năng của câu', qrub='Mỗi câu dưới đây dùng cho ghi chú nào trong đề?',
        qs=[
            ['<i>I\'m really happy to help you with your presentation!</i>', ['glad to help!', 'name a couple of dishes', 'offer to send pictures'], 0, 'Thể hiện vui lòng giúp → <b>glad to help</b>.'],
            ['<i>Two very popular dishes are pho and banh mi.</i>', ['suggest your favourite local food', 'name a couple of dishes', 'glad to help!'], 1, 'Kể tên 2 món → <b>name a couple of dishes</b>.'],
            ['<i>I\'ll send you some photos I took at the market.</i>', ['offer to send pictures', 'suggest your favourite local food', 'name a couple of dishes'], 0, '<b>I\'ll…</b> = đề nghị gửi ảnh.'],
            ['<i>Why don\'t you make summer rolls? They\'re my favourite.</i>', ['glad to help!', 'offer to send pictures', 'suggest your favourite local food'], 2, '<b>Why don\'t you…</b> + món yêu thích → gợi ý.'],
        ],
        write=dict(
            min=90,
            task='<p>Read this email from your friend Amy and the notes you have made.</p>'
                 '<div class="ntc">Subject: Eating habits in your country</div>'
                 '<p>Hi (your name),</p><p>My Geography teacher has asked me to prepare a presentation on what people eat abroad so I hope you can help me to find out about food in your country. <i>(← glad to help!)</i></p>'
                 '<p>Can you tell me something interesting about what people eat where you live? <i>(← name a couple of dishes)</i></p>'
                 '<p>I think it would be great if I could add some photos of these foods, too. Do you have any interesting pictures you have taken yourself? <i>(← offer to send pictures)</i></p>'
                 '<p>Finally, I\'d like to cook something easy to bring to class. The recipes are easy to find but I don\'t know which one to choose… <i>(← suggest your favourite local food)</i></p>'
                 '<p>That\'s all, for now. Write soon!<br>Amy</p>'
                 '<p><b>Write your email to Amy using all the notes. Write about 100 words.</b></p>',
            check=['Có lời chào <b>Hi Amy,</b> và lời kết (Write soon! / Best wishes, + tên)', 'Dùng <b>đủ 4 ghi chú</b>: glad to help – 2 món ăn – đề nghị gửi ảnh – gợi ý món yêu thích',
                   'Khoảng <b>100 từ</b>, chia 3–4 đoạn', 'Có từ nối: and, but, so, because, also', 'Kiểm tra chính tả, dấu câu, chữ hoa'],
            model='<p>Hi Amy,</p><p>Thanks for your email. I\'m really glad to help you with your presentation!</p>'
                  '<p>In Vietnam people eat a lot of rice and noodles. Two very popular dishes are pho, which is a noodle soup with beef or chicken, and banh mi, a sandwich with meat and fresh vegetables. We often have pho for breakfast!</p>'
                  '<p>I took some great photos at the market last month, so I\'ll send them to you tomorrow.</p>'
                  '<p>Why don\'t you make summer rolls? They\'re my favourite and they\'re very easy because you don\'t need to cook anything.</p>'
                  '<p>Good luck with your presentation!<br>Best wishes,<br>Minh</p><p><i>(about 105 words)</i></p>',
        ),
    ),
    dict=dict(
        short='Email', title='Nghe – An email from Lucy',
        segs=[
            [['Lucy', 'Hi Minh, [[thanks]] for your email. It was great to hear from you!'],
             ['Lucy', 'I\'m doing a project about food, [[so]] can you tell me about your favourite [[dish]]?']],
            [['Lucy', 'I\'d also like a simple [[recipe]] because I want to cook it for my family.'],
             ['Lucy', '[[Why]] don\'t we have a video call on Saturday? Write [[soon]]!'],
             ['Lucy', 'Love, Lucy']],
        ],
    ),
))

# ============================================================ PET A1 · UNIT 2
BLOCKS.append(dict(
    days='7-8', title='Unit 2 – The history of football', pages='Compact PET Unit 2 SB trang 14–16 · Ready for B1 Test 1 Reading Part 4',
    sub='Sport vocabulary · past simple & past continuous (F17 + F9) · Reading Part 4',
    vtopic='sport & football',
    vocab=[
        ['match', 'noun', 'a sports competition between two teams or players', 'trận đấu', 'We watched the football match on TV.', 'Football'],
        ['pitch', 'noun', 'an area of grass where football is played', 'sân bóng', 'The players ran onto the pitch.', 'Football'],
        ['referee', 'noun', 'the person who makes sure players follow the rules', 'trọng tài', 'The referee blew his whistle.', 'Football'],
        ['score', 'verb', 'to get a goal or a point', 'ghi bàn, ghi điểm', 'She scored two goals.', 'Football'],
        ['fan', 'noun', 'a person who loves a team or a sport', 'người hâm mộ', 'Thousands of fans were at the stadium.', 'Football'],
        ['stadium', 'noun', 'a large place where people watch sport', 'sân vận động', 'The new stadium has 50,000 seats.', 'Football'],
        ['championship', 'noun', 'a competition to find the best team or player', 'giải vô địch', 'They won the championship in 2010.', 'Football'],
        ['rule', 'noun', 'something that tells you what you must or must not do', 'luật', 'You can\'t touch the ball with your hands – it\'s a rule.', 'Football'],
        ['invent', 'verb', 'to make something new for the first time', 'phát minh', 'Who invented basketball?', 'History'],
        ['ancient', 'adjective', 'very old, from a long time ago', 'cổ đại, cổ xưa', 'Ancient Chinese people played a game like football.', 'History'],
        ['audience', 'noun', 'the people watching a film, show or game', 'khán giả', 'The audience clapped at the end.', 'Films'],
        ['choice', 'noun', 'the act of deciding between things', 'sự lựa chọn', 'You have to make a choice.', 'Films'],
        ['ending', 'noun', 'the last part of a story or film', 'đoạn kết', 'The film has a happy ending.', 'Films'],
        ['release', 'verb', 'to make a film or song available to people', 'phát hành, ra mắt', 'The film was released in 2018.', 'Films'],
    ],
    gram=dict(
        name='Past simple & past continuous (F17 + F9)', short='Past simple & past continuous (F17)',
        card='<p>📌 <b>Past simple</b> – hành động đã xong: I <b>played</b> football yesterday. She <b>won</b> the race. (V-ed / cột 2)<br>'
             '📌 <b>Past continuous</b> – đang xảy ra tại 1 thời điểm trong quá khứ: At 8 p.m. I <b>was watching</b> the match. (was / were + V-ing)</p>'
             '<p>📌 <b>when</b> + past simple (hành động xen vào) · <b>while</b> + past continuous (hành động đang diễn ra):<br>'
             'I <b>was running</b> when I <b>fell</b> over. · <b>While</b> we <b>were playing</b>, it started to rain.</p>',
        mrub='✅ Hành động dài (bối cảnh) → past continuous; hành động ngắn xen vào → past simple.',
        mcq=[
            ['The first World Cup ___ in 1930.', ['took place', 'was taking place', 'takes place'], 0, 'Sự kiện đã xong → <b>took place</b>.'],
            ['I ___ TV when my friend called.', ['watched', 'was watching', 'watch'], 1, 'Đang xem (dài) → <b>was watching</b>.'],
            ['While they ___, it started to snow.', ['played', 'were playing', 'play'], 1, '<b>while</b> + past continuous.'],
            ['She ___ her leg during the match last week.', ['broke', 'was breaking', 'breaks'], 0, 'Hành động ngắn, xong → <b>broke</b>.'],
            ['What ___ you doing at 7 o\'clock last night?', ['was', 'were', 'did'], 1, '<b>were you doing</b>.'],
            ['Our team ___ the championship two years ago.', ['win', 'won', 'was winning'], 1, 'win → <b>won</b>.'],
            ['The referee ___ the whistle and the match began.', ['blew', 'blowed', 'was blowing'], 0, 'blow → <b>blew</b>.'],
            ['When the film ended, the audience ___.', ['was clapping', 'clapped', 'claps'], 1, 'when + past simple → <b>clapped</b>.'],
        ],
        gtitle='Chia động từ trong ngoặc', grub='Viết động từ ở <b>past simple</b> hoặc <b>past continuous</b>.',
        grub_en='Write the verb in the past simple or past continuous.',
        gap=[
            ['People in ancient China [[played]] (play) a game like football.', 'Đã xong → played.'],
            ['We [[were walking]] (walk) to the stadium when it started to rain.', 'Hành động dài → were walking.'],
            ['Messi [[scored]] (score) a great goal in the second half.', 'score → scored.'],
            ['While the players [[were training|were practising]] (train), the fans watched.', 'while + past continuous.'],
            ['The first interactive film [[was]] (be) made in the 1960s.', 'be → was.'],
            ['I [[saw]] (see) the film last weekend and I loved it.', 'see → saw.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 4 (Ready for B1)', tag='Part 4', icon='🎬', title='Ready for B1 · Test 1 · Interactive films – 5 câu',
        rub='📌 Năm câu đã bị bỏ ra khỏi bài. Chọn câu A–H điền vào mỗi chỗ trống (có <b>3 câu thừa</b>). Đọc câu <b>trước và sau</b> chỗ trống, chú ý đại từ (this, it, they) và thì của động từ.',
        text='<h3>Interactive films <small>by Terry P. Roham, aged 15</small></h3>'
             '<p>Interactive cinema is a form of entertainment which mixes traditional filmmaking and video game technology. In an interactive movie, the audience is given the power to decide what choices the main character must make at crucial moments of the story. <b>(16)</b> ______</p>'
             '<p>Though most people think it is a very recent invention, the first interactive film, <i>Kinoautomat</i>, was made by a Czech director in the 1960s. In this early version, the movie was interrupted and the audience was asked to choose between the two possible scenes and to vote for the one they wanted to be shown next. <b>(17)</b> ______</p>'
             '<p>It was after the invention of CD-ROMs that game developers started to realise they could combine traditional filming methods and new technological possibilities. This is how movie makers started to film live actors on a green screen. <b>(18)</b> ______</p>'
             '<p>In the 2000s there were new attempts at creating interactive movies. <b>(19)</b> ______ One of the main problems was the limited options the viewers had in giving shape to their own plot and conclusion. However, things seem to have changed since the recent release of <i>Bandersnatch</i>. <b>(20)</b> ______ With its 6 viewer options and 5 different endings the episode has received favourable reviews from both critics and the audience.</p>'
             '<div class="note"><b>A</b> A short tutorial explains to the viewer how to make choices.<br>'
             '<b>B</b> Despite this, people appeared to lose interest in the genre.<br>'
             '<b>C</b> But then something unusual happens.<br>'
             '<b>D</b> Whatever decision was made, however, the film ending was the same.<br>'
             '<b>E</b> It is an interactive episode of a popular sci-fi series that came out in 2018.<br>'
             '<b>F</b> The filmed scene could then be moved onto a chosen digital background.<br>'
             '<b>G</b> But the idea itself is even older.<br>'
             '<b>H</b> Since there are different possible developments, the end depends on each viewer.</div>',
        qs=[
            ['(16)', T1P4, 7, 'H: khán giả quyết định lựa chọn → cái kết phụ thuộc vào mỗi người xem.'],
            ['(17)', T1P4, 3, 'D: khán giả bình chọn cảnh, <i>however</i> cái kết vẫn giống nhau.'],
            ['(18)', T1P4, 5, 'F: quay trên phông xanh (green screen) → cảnh được chuyển sang nền kỹ thuật số.'],
            ['(19)', T1P4, 1, 'B: có nhiều thử nghiệm mới, <i>despite this</i> người xem mất hứng thú; câu sau nói về vấn đề.'],
            ['(20)', T1P4, 4, 'E: <i>It</i> = Bandersnatch, một tập phim ra năm 2018; câu sau nói “the episode”.'],
        ],
    ),
    dict=dict(
        short='Past simple & continuous', title='Nghe – A match I\'ll never forget',
        segs=[
            [['Boy', 'Last Saturday I [[went]] to the stadium with my dad to watch a football [[match]].'],
             ['Boy', 'While we [[were]] waiting for the game to start, it began to rain.']],
            [['Boy', 'In the second half, our best player [[scored]] an amazing goal.'],
             ['Boy', 'All the [[fans]] were singing and the [[referee]] couldn\'t hear anything!'],
             ['Boy', 'We [[won]] two–one. It was brilliant!']],
        ],
    ),
))

BLOCKS.append(dict(
    days='9-10', title='Unit 2 – Winning & losing', pages='Compact PET Unit 2 SB trang 17–19 · Ready for B1 Test 1 Reading Part 6',
    sub='Phrasal verbs with IN (F13 – PET A) · win/beat, lose/fail, achieve/succeed · Reading Part 6',
    vtopic='winning, losing & sport',
    vocab=[
        ['win', 'verb', 'to be the best in a game or competition (win a match / a prize)', 'thắng (trận, giải)', 'We won the match 3–0.', 'Win & lose'],
        ['beat', 'verb', 'to defeat a person or team', 'đánh bại (ai)', 'We beat the other team easily.', 'Win & lose'],
        ['lose', 'verb', 'to not win a game', 'thua', 'They lost the final.', 'Win & lose'],
        ['fail', 'verb', 'to not pass a test or not succeed', 'trượt, thất bại', 'He failed his driving test.', 'Win & lose'],
        ['achieve', 'verb', 'to succeed in doing something after working hard', 'đạt được', 'She achieved her dream of running a marathon.', 'Win & lose'],
        ['succeed', 'verb', 'to do what you tried to do', 'thành công', 'If you practise, you will succeed.', 'Win & lose'],
        ['opponent', 'noun', 'the person or team you play against', 'đối thủ', 'Always shake hands with your opponent.', 'Attitude'],
        ['good loser', 'noun', 'someone who is not angry when they lose', 'người biết chấp nhận thua', 'Be a good loser and say "Well done!"', 'Attitude'],
        ['disappointment', 'noun', 'the feeling of being sad because something was not as good as you hoped', 'sự thất vọng', 'He tried to hide his disappointment.', 'Attitude'],
        ['take part in', 'phrasal verb', 'to join an activity', 'tham gia', 'I took part in a swimming competition.', 'Phrasal verbs'],
        ['join in', 'phrasal verb', 'to become involved in an activity with other people', 'tham gia cùng', 'Come and join in the game!', 'Phrasal verbs'],
        ['give in', 'phrasal verb', 'to stop trying because something is too difficult', 'bỏ cuộc, chịu thua', 'Never give in!', 'Phrasal verbs'],
        ['hand in', 'phrasal verb', 'to give work to a teacher', 'nộp (bài)', 'Hand in your homework on Monday.', 'Phrasal verbs'],
        ['believe in', 'phrasal verb', 'to feel sure that someone or something is good', 'tin vào', 'You must believe in yourself.', 'Phrasal verbs'],
    ],
    gram=dict(
        name='Phrasal verbs with IN + win / beat, lose / fail (F13 – PET A)', short='Phrasal verbs with IN',
        card='<p>📌 <b>believe in</b> tin vào · <b>get in</b> vào (xe, nhà) · <b>give in</b> bỏ cuộc · <b>hand in</b> nộp bài · <b>join in</b> tham gia cùng · <b>stay in</b> ở nhà · <b>take part in</b> tham gia</p>'
             '<p>📌 <b>win</b> + trận / giải / cuộc thi (win a match, win a prize) · <b>beat</b> + người / đội (beat Spain)<br>'
             '📌 <b>lose</b> + trận đấu (lose a game) · <b>fail</b> + bài thi (fail an exam)<br>'
             '📌 <b>achieve</b> + mục tiêu (achieve a goal) · <b>succeed in</b> + V-ing</p>',
        mrub='✅ <b>win</b> a game – <b>beat</b> a person; <b>lose</b> a game – <b>fail</b> an exam.',
        mcq=[
            ['We ___ the other team 4–2.', ['won', 'beat', 'achieved'], 1, 'beat + đội → <b>beat</b>.'],
            ['Spain ___ the World Cup in 2010.', ['won', 'beat', 'succeeded'], 0, 'win + giải → <b>won</b>.'],
            ['I ___ my maths test, so I have to take it again.', ['lost', 'failed', 'beat'], 1, 'Bài thi → <b>failed</b>.'],
            ['Please ___ your essays by Friday.', ['hand in', 'give in', 'join in'], 0, 'Nộp bài → <b>hand in</b>.'],
            ['It was raining, so we ___ and watched films.', ['got in', 'stayed in', 'took in'], 1, 'Ở nhà → <b>stayed in</b>.'],
            ['The game was hard, but she didn\'t ___. She kept trying.', ['give in', 'hand in', 'believe in'], 0, 'Bỏ cuộc → <b>give in</b>.'],
            ['Over 200 students took part ___ the race.', ['on', 'in', 'at'], 1, '<b>take part in</b>.'],
            ['He worked hard and ___ his goal of getting into the team.', ['succeeded', 'achieved', 'won'], 1, '<b>achieve</b> a goal.'],
        ],
        gtitle='Điền 1 từ', grub='Điền <b>1 từ</b> để hoàn thành câu.', grub_en='Write ONE word in each gap.',
        gap=[
            ['Everyone can join [[in]] – you don\'t need to be good at sport.', 'join in.'],
            ['My coach always says: "Believe [[in]] yourself!"', 'believe in.'],
            ['We [[lost|beat]] the final, but we were good losers.', 'lose the final (thua chung kết) → lost.'],
            ['Quick! Get [[in]] the car – we\'re late for the match.', 'get in the car.'],
            ['She [[won]] first prize in the competition.', 'win a prize → won.'],
            ['Try to hide your [[disappointment]] and say "Well done" to your opponent.', 'hide your disappointment.'],
        ],
    ),
    read=dict(
        kind='open', short='Reading Part 6 (Ready for B1)', tag='Part 6', icon='🚜', title='Ready for B1 · Test 1 · Farm working holidays – 6 chỗ trống',
        rub='📌 Viết <b>1 từ</b> cho mỗi chỗ trống. Thường là từ ngữ pháp: giới từ, đại từ, mạo từ, trợ động từ, hoặc từ trong cụm cố định (take part in, in order to, at least…).',
        text='<h3>Farm Working Holidays</h3>'
             '<p>If you don\'t mind working (27) [[with]] your hands and would like to have an eco-friendly holiday while learning English, working on a farm is a great way to travel for free and enjoy the beauty of the countryside. Our farm volunteer scheme involves a lot of farms (28) [[taking]] part in eco-friendly projects which are looking for teenagers to volunteer in exchange for free morning language courses, accommodation and food.</p>'
             '<p>Most farm owners ask their guests to stay for at (29) [[least]] two weeks, but many guests decide to spend the whole season there in (30) [[order]] to learn everything about organic farming. Volunteers can do anything, from picking grapes to (31) [[looking]] after crops. They will also milk cows or feed chickens. Working days are usually five hours (32) [[a|per|each]] day, but you may also work less.</p>',
        ex='<b>Giải thích:</b> (27) work <b>with</b> your hands · (28) <b>taking</b> part in · (29) at <b>least</b> = ít nhất · (30) in <b>order</b> to = để · (31) <b>looking</b> after = chăm sóc · (32) five hours <b>a</b> day = mỗi ngày.',
    ),
    dict=dict(
        short='Winning & losing', title='Nghe – Coach\'s advice',
        segs=[
            [['Coach', 'Well done, everyone. We didn\'t [[win]] today, but you played really well.'],
             ['Coach', 'The other team [[beat]] us three–two, and that\'s OK.']],
            [['Coach', 'Remember: shake hands with your [[opponent]] and be a good [[loser]].'],
             ['Coach', 'Don\'t give [[in]]. If we keep training, we will [[succeed]] next time.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='11-13', title='Unit 2 – Writing a story', pages='Compact PET Unit 2 SB trang 20–21 + Revision trang 71 · Ready for B1 Test 1 Writing Part 2 (story)',
    sub='Story language: past tenses, time linkers & feelings · Speaking Part 3 · Writing Part 2',
    vtopic='activities & feelings in stories',
    vocab=[
        ['rock climbing', 'noun', 'the sport of climbing up rocks', 'leo núi đá', 'Rock climbing is exciting but dangerous.', 'Activities'],
        ['horse riding', 'noun', 'the activity of riding a horse', 'cưỡi ngựa', 'I go horse riding at the weekend.', 'Activities'],
        ['sailing', 'noun', 'the sport of travelling in a boat with sails', 'đi thuyền buồm', 'Sailing is popular by the sea.', 'Activities'],
        ['mountain biking', 'noun', 'riding a bike on hills and rough roads', 'đạp xe địa hình', 'Mountain biking keeps you fit.', 'Activities'],
        ['activity centre', 'noun', 'a place where you can try different sports', 'trung tâm hoạt động', 'Our school is visiting an activity centre.', 'Activities'],
        ['parcel', 'noun', 'a thing wrapped in paper and sent by post', 'bưu kiện', 'There was a parcel on the doormat.', 'Story'],
        ['suddenly', 'adverb', 'quickly and when you do not expect it', 'đột nhiên', 'Suddenly, the lights went out.', 'Story'],
        ['as soon as', 'conjunction', 'immediately after', 'ngay khi', 'As soon as I opened the box, I screamed.', 'Story'],
        ['excited', 'adjective', 'very happy and enthusiastic', 'hào hứng', 'I was excited about my birthday.', 'Feelings'],
        ['nervous', 'adjective', 'a bit afraid or worried', 'hồi hộp, lo lắng', 'She felt nervous before the race.', 'Feelings'],
        ['amazed', 'adjective', 'very surprised', 'kinh ngạc', 'We were amazed by the view.', 'Feelings'],
        ['terrified', 'adjective', 'very frightened', 'hoảng sợ', 'I was terrified when I heard the noise.', 'Feelings'],
        ['delighted', 'adjective', 'very pleased', 'rất vui mừng', 'Mum was delighted with her present.', 'Feelings'],
        ['agree', 'verb', 'to have the same opinion', 'đồng ý', 'I agree with you – surfing is fun.', 'Speaking'],
    ],
    gram=dict(
        name='Story writing – past tenses + time linkers (F17 ④ + ⑤ STORY)', short='Story: past tenses & linkers',
        card='<p>📌 <b>Bắt đầu:</b> One day… / Last summer… · <b>Tiếp theo:</b> Then… / After that… / Later… · <b>Bất ngờ:</b> Suddenly… · <b>Kết thúc:</b> In the end… / Finally…</p>'
             '<p>📌 <b>when / while / as soon as</b>: <b>While</b> I was reading, the phone rang. <b>As soon as</b> I saw it, I smiled.</p>'
             '<p>📌 Dùng tính từ cảm xúc thay cho good / bad: excited, nervous, amazed, terrified, delighted.</p>'
             '<p>📌 Speaking Part 3: <i>I agree. / That\'s true. / I\'m not sure about that. / What do you think about…? / Shall we choose…?</i></p>',
        mrub='✅ Một câu chuyện tốt: mở đầu rõ ràng, có sự kiện bất ngờ (Suddenly…), có cảm xúc và kết thúc.',
        mcq=[
            ['___ I opened the door, I saw a parcel on the doormat.', ['While', 'When', 'During'], 1, 'Hành động ngắn → <b>When</b>.'],
            ['___ I was walking home, it started to rain.', ['While', 'As soon as', 'Then'], 0, '<b>While</b> + past continuous.'],
            ['I was ___ because I didn\'t know who sent the parcel.', ['delighted', 'amazed', 'bored'], 1, 'Rất ngạc nhiên → <b>amazed</b>.'],
            ['___, there was a loud noise from the box!', ['Suddenly', 'Finally', 'First'], 0, 'Sự việc bất ngờ → <b>Suddenly</b>.'],
            ['___ the end, we found out it was a present from Grandma.', ['At', 'In', 'On'], 1, '<b>In the end</b> = cuối cùng.'],
            ['I\'m not sure ___ that. Horse riding is quite expensive.', ['about', 'with', 'of'], 0, '<b>I\'m not sure about that.</b>'],
            ['A: Surfing is really exciting. B: I ___. It\'s my favourite!', ['agree', 'am agree', 'agreeing'], 0, '<b>I agree</b> (không dùng am agree).'],
            ['She was ___ when she saw the huge spider.', ['terrified', 'delighted', 'excited'], 0, 'Rất sợ → <b>terrified</b>.'],
        ],
        gtitle='Hoàn thành câu chuyện', grub='Điền <b>1 từ</b>: when / while / suddenly / then / as / end / was.',
        grub_en='Write ONE word in each gap.',
        gap=[
            ['It was a cold morning and I [[was]] having breakfast with my sister.', 'Bối cảnh → was having.'],
            ['[[Suddenly]], the doorbell rang.', 'Bất ngờ → Suddenly.'],
            ['[[When]] I opened the door, I saw a big parcel.', 'Hành động ngắn → When.'],
            ['As soon [[as]] I picked it up, it started to move!', 'as soon as.'],
            ['[[Then]] a little puppy jumped out of the box.', 'Tiếp theo → Then.'],
            ['In the [[end]], Dad told us it was our new pet. We were delighted!', 'In the end.'],
        ],
    ),
    read=dict(
        kind='write', short='Writing Part 2 – Story (Ready for B1)', tag='Part 2', icon='📦', title='Ready for B1 · Test 1 · Story: a parcel on the doormat – about 100 words',
        rub='✍️ Viết câu chuyện khoảng <b>100 từ</b>, bắt đầu bằng câu cho sẵn. Dùng thì quá khứ, từ nối thời gian và tính từ cảm xúc.',
        qtitle='Chuẩn bị ý tưởng', qrub='Chọn câu phù hợp nhất cho từng phần của câu chuyện.',
        qs=[
            ['Câu nào hay hơn để <b>tả cảm xúc</b>?', ['I was very very happy.', 'I was so excited that I couldn\'t stop smiling.', 'It was good.'], 1, 'Tính từ cảm xúc + chi tiết → câu hay hơn.'],
            ['Câu nào tạo <b>bất ngờ</b> cho câu chuyện?', ['Suddenly, the parcel started to shake!', 'The parcel was brown.', 'I like parcels.'], 0, '<b>Suddenly</b> + sự việc lạ.'],
            ['Câu nào là <b>kết thúc</b> tốt?', ['Then I had dinner.', 'In the end, it was the best surprise I\'ve ever had.', 'The door was open.'], 1, 'Kết thúc có cảm xúc, khép lại câu chuyện.'],
            ['Câu nào dùng <b>đúng thì</b>?', ['While I was reading the card, my brother came in.', 'While I read the card, my brother was come in.', 'When I was read the card, my brother come in.'], 0, 'while + past continuous, past simple cho hành động xen vào.'],
        ],
        write=dict(
            min=90,
            task='<p>Your English teacher has asked you to write a story.</p><p>Your story must begin with this sentence:</p>'
                 '<div class="ntc">When I opened the door, all I could see was a parcel on the doormat.</div>'
                 '<p><b>Write your story in about 100 words.</b></p>',
            check=['Bắt đầu <b>đúng câu</b> cho sẵn', 'Câu chuyện có mở đầu – sự việc bất ngờ – kết thúc', 'Dùng thì quá khứ đơn / tiếp diễn đúng',
                   'Có từ nối thời gian: then, suddenly, when, while, as soon as, in the end', 'Có ít nhất 2 tính từ cảm xúc', 'Khoảng <b>100 từ</b>'],
            model='<p>When I opened the door, all I could see was a parcel on the doormat. There was no name on it, so I was really curious. I took it inside and put it on the kitchen table.</p>'
                  '<p>While I was looking for some scissors, I heard a strange noise. Suddenly, the parcel started to shake! I was terrified and I called my mum.</p>'
                  '<p>As soon as Mum saw the box, she started laughing. She opened it carefully and a tiny grey kitten jumped out. It was a present from my aunt! In the end, I was delighted – I had always wanted a pet.</p>'
                  '<p><i>(about 110 words)</i></p>',
        ),
    ),
    dict=dict(
        short='Speaking Part 3', title='Nghe – Choosing an activity (Speaking Part 3)',
        segs=[
            [['Girl', 'Shall we start with [[surfing]]? I think students would enjoy it.'],
             ['Boy', 'I\'m not [[sure]] about that. Not everyone can swim well.'],
             ['Girl', 'That\'s [[true]]. What about rock climbing?']],
            [['Boy', 'It\'s exciting, but some people might be [[nervous]].'],
             ['Girl', 'I [[agree]]. I think mountain biking is the best choice because everyone can do it.'],
             ['Boy', 'Yes, let\'s [[choose]] that.']],
        ],
    ),
))

# ============================================================ PET A2 · UNIT 3 + HANDOUT
BLOCKS.append(dict(
    days='15-16', title='Unit 3 – Let\'s shop!', pages='Compact PET Unit 3 SB trang 22–24 · Ready for B1 Test 2 Reading Part 3',
    sub='Clothes, materials & colours · order of adjectives (F7 – PET A) · Reading Part 3',
    vtopic='clothes, materials & colours',
    vocab=[
        ['jumper', 'noun', 'a warm piece of clothing for the top of your body, often made of wool', 'áo len', 'I wear a jumper in winter.', 'Clothes'],
        ['sweatshirt', 'noun', 'a thick cotton top with long sleeves', 'áo nỉ', 'He\'s wearing a grey sweatshirt.', 'Clothes'],
        ['trainers', 'noun', 'shoes for sport or everyday wear', 'giày thể thao', 'My new trainers are really comfortable.', 'Clothes'],
        ['jacket', 'noun', 'a short coat', 'áo khoác', 'Take a jacket – it\'s cold.', 'Clothes'],
        ['cotton', 'noun', 'a light natural material from a plant', 'vải bông, cotton', 'This T-shirt is made of cotton.', 'Materials'],
        ['leather', 'noun', 'material made from animal skin', 'da (thuộc)', 'He has a black leather jacket.', 'Materials'],
        ['wool', 'noun', 'material made from sheep\'s hair', 'len', 'My scarf is made of wool.', 'Materials'],
        ['silk', 'noun', 'a soft, smooth material made by insects', 'lụa', 'Ao dai are often made of silk.', 'Materials'],
        ['navy-blue', 'adjective', 'very dark blue', 'xanh hải quân (xanh đậm)', 'Our school uniform is navy-blue.', 'Colours'],
        ['striped', 'adjective', 'with lines of different colours', 'kẻ sọc', 'She bought a striped T-shirt.', 'Patterns'],
        ['second-hand', 'adjective', 'owned by someone else before', 'đồ cũ, đã qua sử dụng', 'I found a great second-hand jacket.', 'Shopping'],
        ['get rid of', 'phrase', 'to throw away or give away something you don\'t want', 'vứt bỏ, loại bỏ', 'I got rid of my old clothes.', 'Shopping'],
        ['give away', 'phrasal verb', 'to give something to someone for free', 'cho, tặng (miễn phí)', 'He gave away most of his toys.', 'Shopping'],
        ['afford', 'verb', 'to have enough money to buy something', 'có đủ tiền mua', 'I can\'t afford those expensive trainers.', 'Shopping'],
    ],
    gram=dict(
        name='Order of adjectives (F7 – PET A)', short='Order of adjectives (F7)',
        card='<p>📌 Thứ tự tính từ <b>OSASCOMP</b>: <b>O</b>pinion (ý kiến) → <b>S</b>ize (kích cỡ) → <b>A</b>ge (tuổi) → <b>S</b>hape (hình dáng) → <b>C</b>olour (màu) → <b>O</b>rigin (nguồn gốc) → <b>M</b>aterial (chất liệu) → <b>P</b>urpose (mục đích) + N</p>'
             '<p>📌 a <b>beautiful long red silk</b> dress · a <b>lovely old Italian leather</b> bag · <b>comfortable white running</b> trainers</p>'
             '<p>📌 made <b>of</b> + chất liệu: It\'s made of cotton. · Màu nhạt / đậm: <b>light</b> blue, <b>dark</b> green, <b>navy</b>-blue</p>',
        mrub='✅ Nhớ thứ tự: Ý kiến – Kích cỡ – Tuổi – Hình dạng – Màu – Nguồn gốc – Chất liệu – Mục đích.',
        mcq=[
            ['She bought a ___ dress.', ['red beautiful silk', 'beautiful red silk', 'silk beautiful red'], 1, 'Opinion → Colour → Material.'],
            ['He\'s wearing a ___ jacket.', ['black leather old', 'leather old black', 'old black leather'], 2, 'Age → Colour → Material.'],
            ['I love my ___ trainers.', ['white new running', 'new white running', 'running new white'], 1, 'Age → Colour → Purpose.'],
            ['It\'s a ___ jumper.', ['big woolly green', 'green big woolly', 'big green woolly'], 2, 'Size → Colour → Material.'],
            ['My grandma gave me a ___ bag.', ['lovely small Italian', 'Italian small lovely', 'small lovely Italian'], 0, 'Opinion → Size → Origin.'],
            ['This T-shirt is made ___ cotton.', ['from', 'of', 'by'], 1, '<b>made of</b> + chất liệu.'],
            ['I want a ___ scarf for winter.', ['warm long wool', 'wool long warm', 'long wool warm'], 0, 'Opinion → Size → Material.'],
            ['Our uniform is a ___ sweatshirt.', ['cotton navy-blue', 'navy-blue cotton', 'navy-blue of cotton'], 1, 'Colour → Material.'],
        ],
        gtitle='Sắp xếp tính từ', grub='Viết các tính từ trong ngoặc theo <b>đúng thứ tự</b> (cách nhau bằng dấu cách).',
        grub_en='Write the adjectives in the correct order.',
        gap=[
            ['a [[small brown leather]] wallet (leather / brown / small)', 'Size → Colour → Material.'],
            ['a [[beautiful old wooden]] box (old / wooden / beautiful)', 'Opinion → Age → Material.'],
            ['some [[cheap black football]] boots (football / black / cheap)', 'Opinion → Colour → Purpose.'],
            ['a [[long striped cotton]] scarf (cotton / striped / long)', 'Size → Pattern/Colour → Material.'],
            ['a [[nice new Japanese]] camera (Japanese / new / nice)', 'Opinion → Age → Origin.'],
            ['a [[big round red]] hat (red / round / big)', 'Size → Shape → Colour.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 3 (Ready for B1)', tag='Part 3', icon='📦', title='Ready for B1 · Test 2 · Decluttering – 5 câu',
        rub='📌 Đọc nhanh để nắm ý chính, rồi đọc kỹ từng đoạn. 4 câu đầu đi theo thứ tự bài đọc, câu cuối hỏi <b>ý chung</b> của cả bài.',
        text='<h3>Decluttering <small>– 13-year-old Tom Trent tells us about his new habits</small></h3>'
             '<p>When Tom Trent started his school project on environmental issues, he had no idea environmental pollution depends on the fact that we all own a lot of things which end up turning into rubbish. Although we don\'t need many of the things we own, most of us still waste a lot of money on more clothes, devices and objects we could easily live without. This is why he soon decided to make a change and start decluttering his room, which meant getting rid of all the things he hardly used.</p>'
             '<p>He first made a list of all the stuff he never used: he wrote down the clothes which were never worn, and then added his old phones, MP3 players, old notebooks, and a lot of other old things he kept in his drawers and shelves. He also asked his family to do the same and then he started posting pictures of their things online: some of them were for sale, but he gave most of them away for free. It was a great way to avoid producing more rubbish!</p>'
             '<p>Tom now realises that decluttering can help you achieve more than one goal: if you give your things away you will not only help people who can\'t afford to buy them, but you will also help the environment. In fact, the people using your things won\'t have to buy new ones. At home, the greatest benefit will be having a lot of extra room. You will find out that when your house is tidier it will take longer for it to become messy again since there are fewer things around. Of course, you must try to avoid buying new things or you\'ll quickly fill the empty space with stuff again!</p>',
        qs=[
            ['The first paragraph says that', ['people need a lot of clothes and devices to live well.', 'living in today\'s world is very expensive because you need a lot of things.',
                                                  'most of the stuff we have is hardly necessary to live a comfortable life.', 'many people want to have more than they can afford.'], 2,
             '“we don\'t need many of the things we own… we could easily live without” → C.'],
            ['What is \u2018decluttering\u2019?', ['giving old things to poor people', 'cleaning and tidying up your home', 'making a list of all the things you rarely use', 'removing things you don\'t need from your home'], 3,
             '“getting rid of all the things he hardly used” → D.'],
            ['How did Tom manage to clear most of the things from his home?', ['He sold them to people online.', 'He offered them as gifts.', 'He threw them away.', 'He moved them into an extra room.'], 1,
             '“he gave most of them away for free” → B.'],
            ['Which advantage has Tom noticed at home after decluttering?', ['He doesn\'t have to clean it so often as before.', 'The home is always tidy.', 'It is faster to do the cleaning.', 'There are more rooms in his house.'], 0,
             '“it will take longer for it to become messy again” → không phải dọn thường xuyên → A.'],
            ['What other benefit might come from decluttering?', ['By selling all the extra things in your home you can earn something and help others save money, too.',
                                                                     'If you remove all the things you don\'t need from your home you will help both people and the planet.',
                                                                     'Decluttering might increase pollution because you throw away a lot of old things when you clear your home.',
                                                                     'When you get rid of your old things you will have more space to fill with all the new things you will buy.'], 1,
             '“help people who can\'t afford… and also help the environment” → B.'],
        ],
    ),
    dict=dict(
        short='Listening Part 4', title='Nghe – Interview with a young fashion designer',
        segs=[
            [['Interviewer', 'Today I\'m talking to Mia, who makes clothes from [[second-hand]] materials.'],
             ['Mia', 'I started when I was twelve. I turned an old [[wool]] jumper into a bag.']],
            [['Mia', 'Now I mostly use [[cotton]] T-shirts and old [[leather]] jackets.'],
             ['Mia', 'My favourite design is a [[long]] navy-blue [[silk]] scarf.'],
             ['Mia', 'Young people can\'t always [[afford]] new clothes, so this is a great idea.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='17-18', title='Unit 3 – Shopping in town', pages='Compact PET Unit 3 SB trang 25–27 · Ready for B1 Test 2 Reading Part 1',
    sub='Shops & shopping · comparative & superlative adjectives (F7 – PET A) · Reading Part 1',
    vtopic='shops & shopping',
    vocab=[
        ['department store', 'noun', 'a large shop with many sections selling different things', 'cửa hàng bách hóa', 'We bought a sofa at the department store.', 'Shops'],
        ['bookshop', 'noun', 'a shop that sells books', 'hiệu sách', 'I love browsing in the bookshop.', 'Shops'],
        ['market stall', 'noun', 'a table where things are sold at a market', 'sạp hàng ở chợ', 'She sells fruit at a market stall.', 'Shops'],
        ['changing room', 'noun', 'a room in a shop where you try on clothes', 'phòng thử đồ', 'The changing rooms are on the left.', 'Shopping'],
        ['try on', 'phrasal verb', 'to put on clothes to see if they fit', 'thử (quần áo)', 'Can I try on these jeans?', 'Shopping'],
        ['receipt', 'noun', 'a piece of paper showing what you paid', 'hóa đơn', 'Keep your receipt.', 'Shopping'],
        ['refund', 'noun', 'money given back to you', 'tiền hoàn lại', 'I took the shoes back and got a refund.', 'Shopping'],
        ['exchange', 'verb', 'to give something back and get something else', 'đổi (hàng)', 'Can I exchange this shirt for a bigger size?', 'Shopping'],
        ['bargain', 'noun', 'something bought for less than its usual price', 'món hời', 'These boots were a real bargain!', 'Shopping'],
        ['discount', 'noun', 'a reduction in price', 'giảm giá', 'Students get a 10% discount.', 'Shopping'],
        ['reservation', 'noun', 'an arrangement to keep a table or ticket for you', 'sự đặt chỗ trước', 'I made a reservation for 7 p.m.', 'Notices'],
        ['run out of', 'phrasal verb', 'to have no more of something', 'hết (cái gì)', 'We\'ve run out of milk.', 'Notices'],
        ['pick up', 'phrasal verb', 'to collect something or someone', 'lấy, đón', 'Can you pick up the tickets?', 'Notices'],
        ['until further notice', 'phrase', 'until you are told that something has changed', 'cho đến khi có thông báo mới', 'The pool is closed until further notice.', 'Notices'],
    ],
    gram=dict(
        name='Comparative & superlative adjectives (F7 – PET A)', short='Comparatives & superlatives (F7)',
        card='<p>📌 Tính từ ngắn: cheap → <b>cheaper than</b> → <b>the cheapest</b> · big → bigger → the biggest · easy → easier → the easiest</p>'
             '<p>📌 Tính từ dài: expensive → <b>more expensive than</b> → <b>the most expensive</b></p>'
             '<p>📌 Bất quy tắc: good → <b>better</b> → <b>the best</b> · bad → <b>worse</b> → <b>the worst</b> · far → further → the furthest</p>'
             '<p>📌 <b>(not) as + adj + as</b>: The market is <b>not as expensive as</b> the department store. · <b>less</b> + adj dài + than</p>',
        mrub='✅ Có <b>than</b> → so sánh hơn; có <b>the</b> + in/of → so sánh nhất; <b>as…as</b> → so sánh bằng.',
        mcq=[
            ['The market is ___ than the shopping centre.', ['cheap', 'cheaper', 'cheapest'], 1, 'than → <b>cheaper</b>.'],
            ['This is the ___ shop in town.', ['more expensive', 'expensivest', 'most expensive'], 2, 'Tính từ dài → <b>the most expensive</b>.'],
            ['My new trainers are ___ than my old ones.', ['gooder', 'better', 'best'], 1, 'good → <b>better</b>.'],
            ['That was the ___ film I\'ve ever seen!', ['worse', 'baddest', 'worst'], 2, 'bad → <b>the worst</b>.'],
            ['Online shopping isn\'t as ___ as going to the shops.', ['fun', 'funnier', 'more fun'], 0, '<b>as + adj nguyên mẫu + as</b>.'],
            ['Which is the ___ way to the market?', ['easiest', 'easyest', 'most easy'], 0, 'easy → <b>the easiest</b>.'],
            ['These jeans are ___ comfortable than those.', ['much', 'more', 'most'], 1, '<b>more comfortable than</b>.'],
            ['The second-hand shop is ___ interesting shop on our street.', ['the more', 'the most', 'most'], 1, '<b>the most interesting</b>.'],
        ],
        gtitle='Viết dạng so sánh', grub='Viết dạng <b>so sánh hơn</b> hoặc <b>so sánh nhất</b> của tính từ trong ngoặc.',
        grub_en='Write the comparative or superlative form.',
        gap=[
            ['This jacket is [[warmer]] (warm) than that one.', 'warm → warmer.'],
            ['Harrods is one of the [[biggest]] (big) department stores in the world.', 'big → the biggest (gấp đôi g).'],
            ['Shopping online is [[more convenient]] (convenient) than going to town.', 'Tính từ dài → more convenient.'],
            ['That was the [[best]] (good) bargain I\'ve ever found!', 'good → the best.'],
            ['The queue today is [[longer]] (long) than yesterday.', 'long → longer.'],
            ['This is the [[most popular]] (popular) shop with teenagers.', 'popular → the most popular.'],
        ],
    ),
    read=dict(
        kind='notice', short='Reading Part 1 (Ready for B1)', tag='Part 1', icon='🪧', title='Ready for B1 · Test 2 · Notices & messages – 5 câu',
        rub='📌 Mỗi văn bản: đọc xem đó là loại gì (tin nhắn, biển báo, email), ai viết, mục đích gì. Chọn câu A, B hoặc C có <b>cùng ý</b> – đừng chỉ tìm từ giống nhau.',
        qs=[
            ['<div class="ntc">Sam, I\'ve run out of eggs and need you to buy a dozen. Could you get them by 6 this evening? Thanks, Mum.</div>',
             ['Sam has to buy eggs for a dozen guests as soon as he can.', 'There are no eggs left so Sam has to get some.', 'Sam\'s mother wants him to buy 6 eggs.'], 1,
             '<i>run out of eggs</i> = hết trứng → Sam phải mua (B). A dozen = 12 quả, không phải 12 khách; 6 là giờ, không phải số trứng.'],
            ['<div class="ntc">The Kebab Kingdom<br>£3 minimum charge per person between midday and 2 unless you have a reservation</div>',
             ['Eating at the Kebab Kingdom only costs £3 at lunchtime.', 'You can have lunch for less than £3 if you have a reservation.', 'People who have booked in advance don\'t have any extra charge to pay.'], 2,
             '<i>unless you have a reservation</i> → ai đặt trước thì không phải trả mức tối thiểu £3 (C).'],
            ['<div class="ntc">EMAIL – To: Brenda · From: Pete<br>Hi Brenda, I\'ve booked the theatre tickets for tomorrow\'s show online. Please, pick them up on your way home. Pete</div>',
             ['Reserve two tickets for tomorrow\'s show.', 'Collect the theatre tickets.', 'Pick him up to go to the theatre together.'], 1,
             '<i>pick them up</i> (them = tickets) = lấy vé → Collect the tickets (B).'],
            ['<div class="ntc">Due to building work the canteen will be closed until further notice</div>',
             ['Only building workers can eat at the canteen now.', 'The canteen is closed when staff are working.', 'You will be informed when the canteen is open.'], 2,
             '<i>until further notice</i> = đến khi có thông báo mới → sẽ được báo khi mở lại (C).'],
            ['<div class="ntc">THE EPIC GAME STORE<br>SAVE YOUR RECEIPT!<br>NO REFUNDS OR EXCHANGES WITHOUT ONE</div>',
             ['You can\'t return any item unless you have a receipt.', 'Keep your receipt if you want to get a discount.', 'The shop won\'t give you a receipt if you exchange items.'], 0,
             'Không có hóa đơn thì không hoàn tiền / đổi hàng → A.'],
        ],
    ),
    dict=dict(
        short='At the shop', title='Nghe – In a clothes shop',
        segs=[
            [['Assistant', 'Hello, can I help you?'],
             ['Girl', 'Yes, can I [[try]] on this jacket, please? Where are the [[changing]] rooms?'],
             ['Assistant', 'They\'re next to the stairs. This jacket is [[cheaper]] than the leather one.']],
            [['Girl', 'It\'s a bit small. Can I [[exchange]] it for a bigger size later?'],
             ['Assistant', 'Of course. Just keep your [[receipt]].'],
             ['Girl', 'Great! It\'s the [[best]] bargain I\'ve found today.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='19-20', title='Unit 3 – Writing an article', pages='Compact PET Unit 3 SB trang 28–29 + Revision trang 72 · Ready for B1 Test 2 Writing Part 2 (article)',
    sub='Relative clauses who / which / where (F11) · pronouns in writing (F12) · Writing Part 2 – article',
    vtopic='free time, games & articles',
    vocab=[
        ['article', 'noun', 'a piece of writing in a magazine or on a website', 'bài báo', 'I wrote an article for the school magazine.', 'Writing'],
        ['reader', 'noun', 'a person who reads something', 'độc giả', 'Ask your readers a question.', 'Writing'],
        ['in my opinion', 'phrase', 'what I think', 'theo ý kiến của tôi', 'In my opinion, games are great fun.', 'Writing'],
        ['for example', 'phrase', 'used to give an example', 'ví dụ', 'I like sports games, for example FIFA.', 'Writing'],
        ['character', 'noun', 'a person in a story, film or game', 'nhân vật', 'You can choose your character.', 'Games'],
        ['level', 'noun', 'a stage in a game', 'màn chơi, cấp độ', 'I finished the last level yesterday.', 'Games'],
        ['challenge', 'noun', 'something difficult that tests your skill', 'thử thách', 'The puzzles are a real challenge.', 'Games'],
        ['relax', 'verb', 'to rest and feel calm', 'thư giãn', 'Playing games helps me relax.', 'Free time'],
        ['brain', 'noun', 'the part inside your head that you think with', 'não bộ', 'Puzzle games are good for your brain.', 'Free time'],
        ['screen time', 'noun', 'time spent looking at a phone, TV or computer', 'thời gian dùng màn hình', 'My parents limit my screen time.', 'Free time'],
        ['browse', 'verb', 'to look at things in a shop without a plan to buy', 'xem lướt, dạo xem', 'I like browsing in bookshops.', 'Shops'],
        ['atmosphere', 'noun', 'the feeling a place gives you', 'không khí, bầu không khí', 'The bookshop has a friendly atmosphere.', 'Shops'],
        ['author', 'noun', 'the person who writes a book', 'tác giả', 'Who is your favourite author?', 'Shops'],
        ['recommend', 'verb', 'to say that something is good and someone should try it', 'giới thiệu, khuyên', 'I recommend this game to everyone.', 'Writing'],
    ],
    gram=dict(
        name='Relative clauses who / which / where (F11) + pronouns (F12)', short='Relative clauses (F11)',
        card='<p>📌 <b>who</b> – người: The girl <b>who</b> works in the shop is my cousin.<br>📌 <b>which</b> – vật: I bought a game <b>which</b> has 50 levels.<br>'
             '📌 <b>where</b> – nơi chốn: This is the shop <b>where</b> I bought my trainers.<br>📌 <b>that</b> thay cho who / which (mệnh đề xác định)</p>'
             '<p>📌 <b>Đại từ</b> để tránh lặp: I love <i>Minecraft</i>. <b>It</b> is creative. · My friends play with me. <b>They</b> are great. · This / that / these / those</p>'
             '<p>📌 Bài <b>article</b>: tiêu đề – câu hỏi gây chú ý cho người đọc – trả lời từng câu hỏi trong đề – ý kiến cá nhân – câu kết.</p>',
        mrub='✅ who = người · which = vật · where = nơi chốn.',
        mcq=[
            ['The man ___ sold me this jacket was very friendly.', ['which', 'who', 'where'], 1, 'Người → <b>who</b>.'],
            ['That\'s the bookshop ___ I spend my Saturdays.', ['where', 'which', 'who'], 0, 'Nơi chốn → <b>where</b>.'],
            ['I play a game ___ helps me learn English.', ['who', 'where', 'which'], 2, 'Vật → <b>which</b>.'],
            ['My favourite game is <i>Zelda</i>. ___ has amazing music.', ['It', 'They', 'He'], 0, 'Thay cho tên game (số ít) → <b>It</b>.'],
            ['I have two cousins. ___ both love football.', ['It', 'Them', 'They'], 2, 'Chủ ngữ số nhiều → <b>They</b>.'],
            ['Is there a shop ___ sells second-hand games?', ['that', 'where', 'who'], 0, '<b>that</b> thay cho which (vật).'],
            ['Which sentence is a good <b>first line</b> for an article?', ['My name is Minh.', 'Do you love computer games as much as I do?', 'Bye for now.'], 1, 'Câu hỏi gây chú ý người đọc.'],
            ['___ my opinion, games can be good for you.', ['On', 'In', 'At'], 1, '<b>In my opinion</b>.'],
        ],
        gtitle='Nối câu bằng who / which / where', grub='Điền <b>who / which / where</b>.', grub_en='Write who, which or where.',
        gap=[
            ['The game [[which|that]] I play most is <i>Minecraft</i>.', 'Vật → which.'],
            ['My brother is the person [[who|that]] taught me to play.', 'Người → who.'],
            ['There\'s a café [[where]] gamers meet every Friday.', 'Nơi chốn → where.'],
            ['I like games [[which|that]] make me think.', 'Vật → which.'],
            ['Players [[who|that]] practise a lot get better quickly.', 'Người → who.'],
            ['This is the website [[where]] you can download free games.', 'Nơi chốn → where.'],
        ],
    ),
    read=dict(
        kind='write', short='Writing Part 2 – Article (Ready for B1)', tag='Part 2', icon='🎮', title='Ready for B1 · Test 2 · Article: Computer games – about 100 words',
        rub='✍️ Viết bài báo khoảng <b>100 từ</b>, trả lời <b>tất cả câu hỏi</b> trong quảng cáo. Có tiêu đề, câu mở đầu gây chú ý, ý kiến cá nhân và ví dụ.',
        qtitle='Cấu trúc bài article', qrub='Chọn câu phù hợp cho từng phần của bài viết.',
        qs=[
            ['Phần <b>tiêu đề</b> nào hay nhất?', ['Article', 'Games: more than just fun!', 'My homework'], 1, 'Tiêu đề ngắn, gây tò mò.'],
            ['Câu nào trả lời <b>Which is your favourite one?</b>', ['My favourite game is Minecraft, which lets you build anything you want.', 'I play games.', 'Games are on computers.'], 0, 'Có tên game + mệnh đề which giải thích.'],
            ['Câu nào trả lời <b>What do you like about it?</b>', ['It is a game.', 'What I like most is that I can play with my friends online.', 'I have a computer.'], 1, 'Nêu lý do thích.'],
            ['Câu <b>kết bài</b> nào tốt nhất?', ['The end.', 'So why don\'t you try it? You won\'t be disappointed!', 'I have to go now.'], 1, 'Kết bài hướng tới người đọc.'],
        ],
        write=dict(
            min=90,
            task='<p>You see this advertisement on a website.</p>'
                 '<div class="ntc">COMPUTER GAMES<br>Do you enjoy playing computer games?<br>Which is your favourite one?<br>What do you like about it?<br>'
                 '<i>Write an article answering these questions and we will publish the next one in next month\'s issue.</i></div>'
                 '<p><b>Write your article in about 100 words.</b></p>',
            check=['Có <b>tiêu đề</b> và câu mở đầu gây chú ý', 'Trả lời đủ <b>3 câu hỏi</b> trong quảng cáo', 'Có ý kiến cá nhân (In my opinion, I think…) và ví dụ',
                   'Dùng who / which / where ít nhất 1 lần', 'Có câu kết hướng tới người đọc', 'Khoảng <b>100 từ</b>'],
            model='<p><b>Build your own world!</b></p><p>Do you love computer games as much as I do? I play them almost every day after I finish my homework, because they help me relax.</p>'
                  '<p>My favourite game is <i>Minecraft</i>, which lets you build anything you can imagine – houses, castles and even whole cities. What I like most about it is that I can play online with my best friends, who live in different parts of the city. We work together to complete challenges, and it\'s great for our brains, too!</p>'
                  '<p>In my opinion, games are fun if you don\'t spend too much screen time on them. So why don\'t you try <i>Minecraft</i>? You won\'t be disappointed!</p><p><i>(about 115 words)</i></p>',
        ),
    ),
    dict=dict(
        short='Relative clauses', title='Nghe – My favourite bookshop',
        segs=[
            [['Girl', 'There\'s a small bookshop in my town [[where]] I go every Saturday.'],
             ['Girl', 'The woman [[who]] owns it always [[recommends]] great books.']],
            [['Girl', 'It has a friendly [[atmosphere]] and you can sit and [[browse]] for hours.'],
             ['Girl', 'Last week I bought a book [[which]] was written by my favourite [[author]].']],
        ],
    ),
))

BLOCKS.append(dict(
    days='21-22', title='Handout – Reading Parts 1, 2, 4, 5', pages='Simply B1 Preliminary for Schools (Exam Guide + Test 1) · Ready for B1 Test 2 Reading Part 2',
    sub='Review modals (F6) · Reading Part 2 matching strategy',
    vtopic='history, inventions & the past',
    vocab=[
        ['century', 'noun', 'a period of 100 years', 'thế kỷ', 'The house was built in the 19th century.', 'History'],
        ['Victorian', 'adjective', 'from the time when Queen Victoria ruled Britain (1837–1901)', 'thời Victoria', 'We visited a Victorian school.', 'History'],
        ['society', 'noun', 'people living together in a country', 'xã hội', 'Life in Victorian society was hard for the poor.', 'History'],
        ['invention', 'noun', 'something new that someone has made for the first time', 'phát minh', 'The telephone was a great invention.', 'History'],
        ['inventor', 'noun', 'a person who invents things', 'nhà phát minh', 'Who was the inventor of the light bulb?', 'History'],
        ['factory', 'noun', 'a building where things are made by machines', 'nhà máy', 'Children worked in factories in the past.', 'History'],
        ['railway', 'noun', 'a track for trains', 'đường sắt', 'The first underground railway opened in London.', 'History'],
        ['architecture', 'noun', 'the style of buildings', 'kiến trúc', 'I love the architecture of old cities.', 'History'],
        ['novelist', 'noun', 'a person who writes novels', 'tiểu thuyết gia', 'Charles Dickens was a famous novelist.', 'Culture'],
        ['costume', 'noun', 'special clothes worn by actors or for a party', 'trang phục (biểu diễn)', 'She made her own costume for the play.', 'Culture'],
        ['designer', 'noun', 'a person who plans how things will look', 'nhà thiết kế', 'He wants to become a costume designer.', 'Culture'],
        ['documentary', 'noun', 'a film or TV programme with facts about something', 'phim tài liệu', 'We watched a documentary about Victorian life.', 'Culture'],
        ['illustration', 'noun', 'a picture in a book', 'hình minh họa', 'The book has beautiful illustrations.', 'Culture'],
        ['download', 'verb', 'to copy something from the internet onto your computer', 'tải xuống', 'You can download photos for your project.', 'Websites'],
    ],
    gram=dict(
        name='Review modals: can / must / have to / should / might (F6)', short='Modal verbs review (F6)',
        card='<p>📌 <b>S + modal + V0</b>: can / could (khả năng, xin phép) · must (bắt buộc – người nói muốn) · have to (bắt buộc – luật lệ) · mustn\'t (cấm) · don\'t have to (không cần) · should (lời khuyên) · might / may (có thể, không chắc)</p>'
             '<p>📌 Reading Part 1 & 2 hay dùng modal: <i>You must keep your receipt.</i> = <i>It is necessary.</i> · <i>You don\'t have to book.</i> = <i>It isn\'t necessary.</i></p>',
        mrub='✅ <b>mustn\'t</b> = cấm; <b>don\'t have to</b> = không cần.',
        mcq=[
            ['You ___ take photos in the museum. It\'s not allowed.', ['mustn\'t', 'don\'t have to', 'might'], 0, 'Cấm → <b>mustn\'t</b>.'],
            ['Entry is free, so you ___ pay.', ['mustn\'t', 'don\'t have to', 'should'], 1, 'Không cần → <b>don\'t have to</b>.'],
            ['You ___ visit the Science Museum. It\'s great!', ['should', 'mustn\'t', 'can\'t'], 0, 'Lời khuyên → <b>should</b>.'],
            ['It ___ rain later, so take an umbrella.', ['must', 'might', 'has to'], 1, 'Không chắc → <b>might</b>.'],
            ['___ I download these photos for my project?', ['Can', 'Must', 'Should'], 0, 'Xin phép → <b>Can I…?</b>'],
            ['Students ___ wear a uniform at my school. It\'s a rule.', ['have to', 'might', 'could'], 0, 'Luật lệ → <b>have to</b>.'],
            ['In Victorian times, many children ___ work in factories.', ['have to', 'had to', 'must'], 1, 'Quá khứ của have to → <b>had to</b>.'],
            ['When I was five, I ___ read very well.', ['can', 'could', 'might'], 1, 'Khả năng trong quá khứ → <b>could</b>.'],
        ],
        gtitle='Viết lại câu với modal', grub='Điền <b>1 modal</b> để câu sau có nghĩa giống câu trước.', grub_en='Write ONE word so that the second sentence means the same.',
        gap=[
            ['It isn\'t necessary to book. → You don\'t [[have|need]] to book.', 'Không cần → don\'t have to.'],
            ['Eating is not allowed in the library. → You [[mustn\'t|must not|can\'t|cannot]] eat in the library.', 'Cấm → mustn\'t.'],
            ['My advice is to bring a coat. → You [[should]] bring a coat.', 'Lời khuyên → should.'],
            ['Perhaps the shop is closed. → The shop [[might|may|could]] be closed.', 'Không chắc → might.'],
            ['It was necessary for us to wait. → We [[had]] to wait.', 'Quá khứ → had to.'],
            ['Visitors are able to share their ideas online. → Visitors [[can]] share their ideas online.', 'Khả năng → can.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 2 (Ready for B1)', tag='Part 2', icon='🕰️', title='Ready for B1 · Test 2 · A jump into the past – 5 câu',
        rub='📌 Gạch chân mọi điều mỗi người muốn tìm. Chỉ chọn website có <b>ĐỦ</b> các thông tin đó.',
        text='<p><b>The people below are all looking for information about the past. Read the descriptions of eight websites. Decide which one would be the most suitable for each of them.</b></p>'
             '<h3>A jump into the past</h3>'
             '<p><b>A hardtimes.co.uk</b> – This website has several sections covering life in the Victorian Age. You will be able to learn about social issues such as women\'s changing role or how children were brought up at the turn of the 19th century. There is also a large photo gallery with hundreds of pictures of typical Victorian schools.</p>'
             '<p><b>B HallofFame.com</b> – This website will help students to prepare for their exams on English literature in time, from the Middle Ages to the greatest works of the 20th century. You will also find useful mind maps and quizzes about the main novelists and poets of each literary period and what they wrote.</p>'
             '<p><b>C LadiesandGentlemen.com</b> – Are you a Victorian fashion lover? This website will help you to make your own Victorian dress! Watch the video and follow the step by step guide on how to choose the material and sew your dream costume. You\'ll look like a character from Dickens\'s novels in no time.</p>'
             '<p><b>D londonhistoryweb.co.uk</b> – Did you know that the first underground railway was opened in London in 1863? Find out about this and many other Victorian inventions on this website. You\'ll find plenty of information on the fantastic machines which were on display at the 1851 Great Exhibition. Users can also share information on the topic in the comment section.</p>'
             '<p><b>E InventorsWorkshop.com</b> – This website has a lot of amazing information on today\'s greatest inventions of the 20th century, from the TV to the internet. There is also an interesting section about how people used to live before modern era machines like the radio, the telephone and the washing machine were invented.</p>'
             '<p><b>F 19thcentury.com</b> – This website has lots of key facts, study maps and online tests about the Industrial Revolution and workers in the Victorian Age. You will find out what it was like to work in a factory in the 19th century and a video on the condition of women and children in Victorian factories.</p>'
             '<p><b>G victoriancloset.co.uk</b> – If you want to learn about what Victorians used to wear, this website has lots of videos and illustrations from 19th-century magazines showing you what was fashionable from the 1850s to the early 1900s. For those who dream to become Victorian dressmakers, there is a section where you can ask for career advice from famous costume designers.</p>'
             '<p><b>H thevictorianpage.com</b> – This website offers a wide range of material for anyone interested in what London looked like in the Victorian Age. You will be able to look up over 350 illustrations from popular Victorian novels and a 2-hour documentary on schools, factories, houses and many other buildings of the time.</p>',
        qs=[
            ['<b>Soo-Yun</b> needs to find some key facts about 19th-century literature. She would also like to test her knowledge of the greatest writers of the time and their works.', T2P2, 1,
             'B: văn học + quiz về các nhà văn và tác phẩm.'],
            ['<b>François</b> wants to learn about Victorian society. He is looking for a website where he can download interesting photos for his history project on education in the late 19th century.', T2P2, 0,
             'A: xã hội thời Victoria + kho ảnh trường học.'],
            ['<b>Michael</b>\'s interested in fashion history. He would like to know how clothes changed from the late Victorian Age to the early 20th century. He would also like online advice on how to become a costume designer.', T2P2, 6,
             'G: thời trang 1850s – đầu 1900s + lời khuyên nghề nghiệp từ nhà thiết kế trang phục.'],
            ['<b>Selma</b> has to design the scenes of a school play based on Dickens\'s novels: she wants to find out more about late Victorian architecture and see videos on London in the 19th century.', T2P2, 7,
             'H: London thời Victoria, hình minh họa tiểu thuyết + phim tài liệu về các tòa nhà.'],
            ['For her project, <b>Chiara</b> has to find out about the greatest inventions of the 19th century. She\'s fond of machines and would like to share her interest with other people online.', T2P2, 3,
             'D: phát minh thời Victoria (thế kỷ 19) + chia sẻ trong phần bình luận.'],
        ],
    ),
    dict=dict(
        short='Listening', title='Nghe – A school trip to the museum',
        segs=[
            [['Teacher', 'Tomorrow we\'re visiting the History Museum. You [[must]] be at school by eight.'],
             ['Teacher', 'You don\'t [[have]] to bring lunch because we\'ll eat in the café.']],
            [['Teacher', 'We\'ll see a [[Victorian]] classroom and lots of old [[inventions]].'],
             ['Teacher', 'You [[mustn\'t]] touch the machines, but you [[can]] take photos.'],
             ['Teacher', 'There\'s also a short [[documentary]] about life in the 19th century.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='23-24', title='Handout – Writing Part 1 & 2', pages='Simply B1 Preliminary for Schools (Exam Guide + Test 1) · Ready for B1 Test 2 Writing Part 1 (email)',
    sub='Review: present tenses (F14), past tenses (F17), email (F22) · Writing Part 1',
    vtopic='travel & visiting friends',
    vocab=[
        ['flight', 'noun', 'a journey in a plane', 'chuyến bay', 'My flight leaves at 9 a.m.', 'Travel'],
        ['land', 'verb', 'to arrive on the ground after flying', 'hạ cánh', 'What time does your plane land?', 'Travel'],
        ['arrive', 'verb', 'to get to a place', 'đến nơi', 'We arrived in London at midnight.', 'Travel'],
        ['luggage', 'noun', 'the bags you take on a journey', 'hành lý', 'Don\'t forget your luggage!', 'Travel'],
        ['sightseeing', 'noun', 'visiting famous places as a tourist', 'tham quan', 'We went sightseeing in the city.', 'Travel'],
        ['stay', 'noun', 'a period of time you spend somewhere', 'thời gian lưu lại', 'Enjoy your stay!', 'Travel'],
        ['pick (someone) up', 'phrasal verb', 'to collect someone in a car', 'đón (ai)', 'Dad will pick you up from the airport.', 'Travel'],
        ['either … or', 'phrase', 'used to show a choice between two things', 'hoặc … hoặc', 'We could either eat out or stay at home.', 'Email'],
        ['prefer', 'verb', 'to like one thing more than another', 'thích hơn', 'I prefer Japanese food to Italian food.', 'Email'],
        ['explain', 'verb', 'to give reasons or details', 'giải thích', 'Explain why you prefer it.', 'Email'],
        ['can\'t wait', 'phrase', 'to be very excited about something', 'rất mong chờ', 'I can\'t wait to see you!', 'Email'],
        ['as well', 'phrase', 'also, too', 'cũng', 'I\'m happy as well.', 'Email'],
        ['palace', 'noun', 'a large house where a king or queen lives', 'cung điện', 'We visited Buckingham Palace.', 'London'],
        ['musical', 'noun', 'a play or film with songs', 'nhạc kịch', 'I\'d love to see a musical in London.', 'London'],
    ],
    gram=dict(
        name='Review: present & past tenses + email phrases (F14 · F17 · F22)', short='Tenses review + email',
        card='<p>📌 <b>Present simple</b>: My plane <b>lands</b> at 6 p.m. (lịch trình) · <b>Present continuous</b>: I\'<b>m coming</b> to London next week. (kế hoạch)<br>'
             '📌 <b>Past simple</b>: Last year I <b>visited</b> Paris. · <b>Past continuous</b>: I <b>was packing</b> when you called.<br>'
             '📌 <b>will / going to</b>: I\'<b>ll</b> send you a message. · I\'m <b>going to</b> visit the Science Museum.</p>'
             '<p>📌 Email: <i>Me, too! / I\'d prefer to… because… / I\'d love to… / I can\'t wait to see you! / Write soon!</i></p>',
        mrub='✅ Chú ý dấu hiệu thời gian và loại câu (lịch trình, kế hoạch, quá khứ).',
        mcq=[
            ['My plane ___ at 6.15 p.m. on Friday.', ['lands', 'landed', 'was landing'], 0, 'Lịch trình → present simple <b>lands</b>.'],
            ['I ___ to England next week! I\'ve got my ticket.', ['come', 'am coming', 'came'], 1, 'Kế hoạch chắc chắn → <b>am coming</b>.'],
            ['Last summer we ___ my cousins in London.', ['visit', 'visited', 'were visiting'], 1, 'Last summer → <b>visited</b>.'],
            ['I ___ my bag when you phoned.', ['packed', 'was packing', 'pack'], 1, 'Đang làm (dài) → <b>was packing</b>.'],
            ['Which phrase means <b>"I\'m glad too"</b>?', ['Me, too!', 'Me, neither.', 'So do I not.'], 0, '<b>Me, too!</b>'],
            ['I\'d prefer ___ at home because I\'ll be tired.', ['eat', 'to eat', 'eating'], 1, '<b>would prefer to + V</b>.'],
            ['I can\'t wait ___ see you!', ['to', 'for', 'of'], 0, '<b>can\'t wait to + V</b>.'],
            ['Don\'t worry, I ___ send you my flight details tomorrow.', ['will', 'am', 'did'], 0, 'Lời hứa → <b>will</b>.'],
        ],
        gtitle='Hoàn thành email', grub='Chia động từ trong ngoặc hoặc điền 1 từ.', grub_en='Complete the email.',
        gap=[
            ['Thanks for your email. I\'m so excited – [[me]], too!', 'Me, too.'],
            ['My plane [[lands]] (land) at 4.30 in the afternoon.', 'Lịch trình → lands.'],
            ['I\'d [[prefer]] to eat at home on the first evening because I\'ll be tired.', 'I\'d prefer to…'],
            ['I [[went]] (go) to a Japanese restaurant last month and loved it.', 'last month → went.'],
            ['I\'d love to go sightseeing, [[because|as]] I\'ve never been to London.', 'Lý do → because.'],
            ['I can\'t [[wait]] to see you!', 'can\'t wait to.'],
        ],
    ),
    read=dict(
        kind='write', short='Writing Part 1 – Email (Ready for B1)', tag='Part 1', icon='✈️', title='Ready for B1 · Test 2 · Email to Christine – about 100 words',
        rub='✍️ Viết email khoảng <b>100 từ</b> cho chị họ Christine, dùng <b>ĐỦ 4 ghi chú</b>: me, too! – give details – explain – suggest.',
        qtitle='Chọn cách diễn đạt', qrub='Chọn từ / cụm từ đúng (bài tập trong Ready for B1).',
        qs=[
            ['Which expression can you use in the first paragraph instead of \u2018too\u2019?', ['as well', 'alike', 'even'], 0, '<b>as well</b> = too.'],
            ['Which verb can you use instead of \u2018land\u2019?', ['go', 'arrive', 'reach'], 1, '<b>arrive</b> (plane arrives at…).'],
            ['Which word do you have to use when you explain the reason for something?', ['although', 'however', 'because'], 2, 'Lý do → <b>because</b>.'],
            ['Which phrase can you use to cover the fourth note (suggest)?', ['How about', 'Do you mind', 'Would you like'], 0, 'Gợi ý → <b>How about…?</b>'],
        ],
        write=dict(
            min=90,
            task='<p>Read this email from your English cousin and the notes you have made.</p>'
                 '<div class="ntc">From: Christine · Subject: Your trip to London</div>'
                 '<p>Dear (your name),</p><p>I\'m so glad that you are coming to England this summer! <i>(← me, too!)</i></p>'
                 '<p>Dad and I will pick you up from the airport, so let me know what time your plane lands. <i>(← give details)</i></p>'
                 '<p>When you arrive, we could either go to eat at a new Japanese restaurant or we could eat at home. What would you prefer? <i>(← explain)</i></p>'
                 '<p>As you are here for a week, we\'ll have plenty of time. What sort of activities do you want to do during your stay? <i>(← suggest)</i></p>'
                 '<p>I can\'t wait to see you! Write soon,<br>Love<br>Christine</p>'
                 '<p><b>Write your email to your English cousin using all the notes. Write about 100 words.</b></p>',
            check=['Có lời chào <b>Dear / Hi Christine,</b> và lời kết', 'Dùng đủ <b>4 ghi chú</b>: me, too! – giờ máy bay hạ cánh – chọn và giải thích – gợi ý hoạt động',
                   'Dùng thì đúng: lands (lịch trình), I\'d prefer to…, because…', 'Khoảng <b>100 từ</b>, chia đoạn', 'Kiểm tra chính tả và dấu câu'],
            model='<p>Hi Christine,</p><p>Thanks for your email. I\'m really excited about my trip to England, too!</p>'
                  '<p>My flight leaves Ho Chi Minh City on Saturday morning and it lands at Heathrow at 6.15 p.m. Thanks for picking me up!</p>'
                  '<p>On the first evening I\'d prefer to eat at home because I\'ll be very tired after the long flight. We can try the Japanese restaurant another day.</p>'
                  '<p>How about going sightseeing in the city centre? I\'d love to see Buckingham Palace and the London Eye. I\'d also like to watch a musical if we have time.</p>'
                  '<p>I can\'t wait to see you!<br>Love,<br>Linh</p><p><i>(about 110 words)</i></p>',
        ),
    ),
    dict=dict(
        short='Travel', title='Nghe – Phone call before the trip',
        segs=[
            [['Christine', 'Hi Linh! What time does your [[flight]] land?'],
             ['Linh', 'It [[lands]] at a quarter past six in the evening.'],
             ['Christine', 'Great. Dad and I will [[pick]] you up.']],
            [['Linh', 'Thanks! I\'d [[prefer]] to eat at home the first night. I\'ll be tired.'],
             ['Christine', 'No problem. Have you packed your [[luggage]] yet?'],
             ['Linh', 'Not yet. I [[was]] doing my homework all day!']],
        ],
    ),
))

BLOCKS.append(dict(
    days='25-27', title='Handout – Listening, Speaking & Grammar review U1–3', pages='Simply B1 Preliminary for Schools (Test 1 + Speaking Tutor) · Ready for B1 Test 2 Reading Part 5 + Part 6',
    sub='Review PET Formulas chữ đỏ: 6 / 7 / 9 / 11 / 12 / 13 / 14 / 17 / 22 · Reading Part 5 + Part 6',
    vtopic='food, health & games',
    vocab=[
        ['diet', 'noun', 'the food you usually eat', 'chế độ ăn', 'A healthy diet has lots of vegetables.', 'Food'],
        ['slim', 'adjective', 'thin in an attractive way', 'thon thả', 'She\'s tall and slim.', 'Food'],
        ['weigh', 'verb', 'to have a particular heaviness', 'nặng (bao nhiêu)', 'The bag weighs 5 kilos.', 'Food'],
        ['portion', 'noun', 'an amount of food for one person', 'khẩu phần', 'The portions here are huge!', 'Food'],
        ['course', 'noun', 'one part of a meal', 'món (trong bữa ăn)', 'Pasta is often the first course in Italy.', 'Food'],
        ['sauce', 'noun', 'a thick liquid eaten with food', 'nước sốt', 'I love pasta with tomato sauce.', 'Food'],
        ['research', 'noun', 'a careful study to find new facts', 'nghiên cứu', 'Recent research shows that sleep is important.', 'Health'],
        ['healthy', 'adjective', 'good for your body', 'lành mạnh, khỏe mạnh', 'Fruit is a healthy snack.', 'Health'],
        ['tester', 'noun', 'a person who checks if something works well', 'người kiểm thử', 'A game tester plays new games.', 'Games'],
        ['pocket money', 'noun', 'money that parents give their children', 'tiền tiêu vặt', 'I get pocket money every week.', 'Games'],
        ['bug', 'noun', 'a mistake in a computer program', 'lỗi (phần mềm)', 'The game has a bug in level 3.', 'Games'],
        ['setting', 'noun', 'a choice you can change in a game or device', 'cài đặt', 'Check the sound settings.', 'Games'],
        ['perform', 'verb', 'to do an action', 'thực hiện', 'Players perform different moves.', 'Games'],
        ['keen on', 'adjective', 'very interested in', 'say mê', 'If you are keen on video games, read on!', 'Games'],
    ],
    gram=dict(
        name='Review PET Formulas U1–3 (F6 · F7 · F9 · F11 · F13 · F14 · F17 · F22)', short='Grammar review U1–3',
        card='<p>📌 <b>F14</b> present simple / continuous · <b>F17 + F9</b> past simple / continuous · <b>F9</b> V-ing sau enjoy, can\'t stand, giới từ<br>'
             '📌 <b>F7</b> order of adjectives + comparatives / superlatives · <b>F11</b> who / which / where · <b>F13</b> phrasal verbs with IN, do / make / take<br>'
             '📌 <b>F6</b> modals · <b>F22</b> linking words: because, so, but, although</p>',
        mrub='✅ Đọc kỹ cả câu, xác định công thức nào đang được kiểm tra.',
        mcq=[
            ['I usually ___ to school, but today I\'m taking the bus.', ['walk', 'am walking', 'walked'], 0, 'usually → present simple (F14).'],
            ['While I ___ dinner, the lights went out.', ['cooked', 'was cooking', 'cook'], 1, 'while + past continuous (F17).'],
            ['She bought a ___ bag.', ['leather small brown', 'small brown leather', 'brown small leather'], 1, 'Size → Colour → Material (F7).'],
            ['This is ___ restaurant in town.', ['the best', 'the better', 'best'], 0, 'Superlative (F7).'],
            ['The woman ___ teaches us cooking is Italian.', ['which', 'who', 'where'], 1, 'Người → who (F11).'],
            ['Please hand ___ your homework tomorrow.', ['on', 'in', 'at'], 1, 'hand in (F13).'],
            ['You ___ eat in the computer room. It\'s a rule.', ['mustn\'t', 'don\'t have to', 'might'], 0, 'Cấm → mustn\'t (F6).'],
            ['I love pizza, ___ I don\'t eat it very often.', ['because', 'so', 'but'], 2, 'Đối lập → but (F22).'],
        ],
        gtitle='Điền 1 từ', grub='Điền <b>1 từ</b> cho mỗi chỗ trống.', grub_en='Write ONE word in each gap.',
        gap=[
            ['I enjoy [[cooking|making]] Italian food with my dad.', 'enjoy + V-ing.'],
            ['Pasta is [[more]] popular than pizza in my family.', 'more + adj dài + than.'],
            ['That\'s the market [[where]] we buy fresh vegetables.', 'Nơi chốn → where.'],
            ['I always [[do]] my homework before dinner.', 'do homework.'],
            ['Let\'s stay [[in]] tonight and watch a film.', 'stay in = ở nhà.'],
            ['[[Although]] it was cold, we went to the beach.', 'Mặc dù → Although.'],
        ],
    ),
    read=[
        dict(
            kind='mcq', short='Reading Part 5', tag='Part 5', icon='🍝', title='Ready for B1 · Test 2 · The healthy diet of Italians – 6 câu',
            rub='📌 Chọn từ đúng A, B, C hoặc D. Nhìn từ trước và sau chỗ trống: cụm cố định, từ nối, danh từ đếm được / không đếm được.',
            text='<h3>The healthy diet of Italians</h3>'
                 '<p>Contrary to what most people would think, Italians are <b>(21)</b> ______ slimmer and healthier than Americans despite their love of eating. What is their secret? A recent research study <b>(22)</b> ______ only 9% of Italians weigh too much compared to over 30% of Americans, but many American eat Italian food in the US. <b>(23)</b> ______, the Italian food people eat in the US is hardly the same food we find in Italy. First of all, in Italy pasta is never considered a whole meal. Instead, you should have it as a small first <b>(24)</b> ______ at lunch and dinner, followed by fresh vegetables.</p>'
                 '<p>Another difference is that American plates of Italian food are far bigger than the ones served in Italy. Italians do eat meatballs and lasagna, but on weekdays pasta dishes are served in a light sauce with herbs or a small <b>(25)</b> ______ of meat. Moreover, in Italy, a portion of pasta is half the size Americans normally eat, because Italians want to leave <b>(26)</b> ______ in their stomach for whatever is going to be served after the first course.</p>',
            qs=[
                ['(21)', ['more', 'much', 'not', 'many'], 1, '<b>much</b> + so sánh hơn (much slimmer) = hơn nhiều.'],
                ['(22)', ['tells', 'declares', 'advises', 'reports'], 3, 'A research study <b>reports</b> = nghiên cứu cho biết.'],
                ['(23)', ['Instead', 'So', 'However', 'Though'], 2, '<b>However,</b> = tuy nhiên (đối lập, có dấu phẩy).'],
                ['(24)', ['course', 'plate', 'dish', 'food'], 0, 'a first <b>course</b> = món đầu tiên của bữa ăn.'],
                ['(25)', ['number', 'lot', 'amount', 'size'], 2, 'a small <b>amount</b> of + danh từ không đếm được (meat).'],
                ['(26)', ['room', 'spaces', 'area', 'enough'], 0, 'leave <b>room</b> = chừa chỗ (không đếm được).'],
            ],
        ),
        dict(
            kind='open', short='Reading Part 6', tag='Part 6', icon='🎮', title='Ready for B1 · Test 2 · How to become a teenage video game tester – 6 chỗ trống',
            rub='📌 Viết <b>1 từ</b> cho mỗi chỗ trống: giới từ, đại từ phản thân, đại từ bất định, lượng từ, động từ.',
            text='<h3>How to Become a Teenage Video Game Tester</h3>'
                 '<p>If you are keen (27) [[on]] video games, game testing is the perfect way to enjoy (28) [[yourself]] and earn extra pocket money as well. A game tester plays games to check if they work well before they are sold to the public. Every game you test is a similar version to the (29) [[one]] people will buy and play in the future.</p>'
                 '<p>As a game tester, you must play the game many times to find out if there are (30) [[any]] issues. However, you will also have to go through all the menus, settings, etc. to (31) [[make]] sure there are no bugs and they work correctly.</p>'
                 '<p>To check the whole game you will also need to perform every move a player could possibly perform while playing the game. It will take a long time to complete each part, but you probably won\'t mind (32) [[doing]] this job as you love playing, will you?</p>',
            ex='<b>Giải thích:</b> (27) keen <b>on</b> · (28) enjoy <b>yourself</b> (đại từ phản thân) · (29) the <b>one</b> = the version · (30) <b>any</b> issues (câu hỏi gián tiếp / if) · (31) <b>make</b> sure · (32) mind + <b>V-ing</b> → doing.',
        ),
    ],
    dict=dict(
        short='Speaking Part 1', title='Nghe – Speaking Part 1 sample answers',
        segs=[
            [['Examiner', 'What do you enjoy doing in your free time?'],
             ['Student', 'I really enjoy [[playing]] video games with my friends, [[because]] it helps me relax.']],
            [['Examiner', 'Tell us about your favourite food.'],
             ['Student', 'My favourite food is pasta, [[which]] my dad cooks every Sunday.'],
             ['Student', 'I think it\'s [[healthier]] than fast food, and it\'s the [[best]] meal of the week!']],
        ],
    ),
))
