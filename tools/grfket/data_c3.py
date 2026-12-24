# GRF KET C3 – Practice Test 5 + Test 6 (Day 1–17) + ôn Practice Tests Plus / Succeed (Day 21–27)
BLOCKS = []

BLOCKS.append(dict(
    days='1-2', title='Test 5 + 6: Reading Part 1 + Listening Part 1', pages='trang 110–111, 120–121, 126–127, 136–137',
    sub='Notices & messages · short conversations · modals (F6) · there is/are (F5) · prepositions of place (F4②) · prices',
    vtopic='notices, places & prices',
    vocab=[
        ['reception', 'noun', 'the place where visitors go first in a building', 'quầy lễ tân', 'Please wait at reception.', 'Notices'],
        ['available', 'adjective', 'that you can get or use', 'có sẵn', 'Tickets are available online.', 'Notices'],
        ['repair', 'verb', 'to fix something broken', 'sửa chữa', 'The lift is being repaired.', 'Notices'],
        ['sign up', 'phrasal verb', 'to put your name on a list to do something', 'đăng ký', 'Sign up for the chess club here.', 'Notices'],
        ['discount', 'noun', 'money taken off the normal price', 'giảm giá', 'Students get a 10% discount.', 'Prices'],
        ['half price', 'phrase', 'costing 50% of the normal price', 'nửa giá', 'All T-shirts are half price.', 'Prices'],
        ['opposite', 'preposition', 'facing something on the other side', 'đối diện', 'The bank is opposite the park.', 'Places'],
        ['between', 'preposition', 'in the middle of two things', 'ở giữa', 'The café is between the bank and the shop.', 'Places'],
        ['next to', 'preposition', 'very close, at the side of', 'bên cạnh', 'Sit next to me.', 'Places'],
        ['behind', 'preposition', 'at the back of', 'phía sau', 'The car park is behind the school.', 'Places'],
        ['in front of', 'preposition', 'facing the front of', 'phía trước', 'Meet me in front of the cinema.', 'Places'],
    ],
    gram=dict(
        name='Modals (F6) · There is / are (F5) · prepositions of place (F4②)', short='Modals · prepositions of place',
        card='<p>📌 must / mustn\'t / can / can\'t / should / don\'t have to + V0</p><p>📌 There is + số ít · There are + số nhiều</p>'
             '<p>📌 Giới từ nơi chốn: <b>in</b> · <b>on</b> · <b>under</b> · <b>next to</b> · <b>between</b> · <b>opposite</b> · <b>behind</b> · <b>in front of</b> · <b>near</b></p>',
        mcq=[
            ['The bus stop is ___ the school – just across the road.', ['opposite', 'between', 'under'], 0, 'Đối diện.'],
            ['You ___ sign up before Friday. After that it\'s too late.', ['must', 'don\'t have to', 'mustn\'t'], 0, 'Bắt buộc.'],
            ['There ___ two cafés near the station.', ['is', 'are', 'has'], 1, 'Số nhiều.'],
            ['The cat is sleeping ___ the sofa and the TV.', ['between', 'opposite', 'on'], 0, 'Giữa 2 vật.'],
            ['Students ___ pay – the trip is free.', ['mustn\'t', 'don\'t have to', 'can\'t'], 1, 'Không cần.'],
            ['Park your bike ___ the building, not at the front.', ['behind', 'in front of', 'opposite'], 0, 'Phía sau.'],
        ],
        grub='Điền <b>1 từ</b>.', grub_en='Write ONE word.',
        gap=[
            ['The library is [[next]] to the gym.', 'next to.'],
            ['You [[mustn\'t|must not|can\'t|cannot]] run in the corridors.', 'Cấm.'],
            ['There [[is]] a discount for students.', 'Số ít.'],
            ['Let\'s meet in [[front]] of the cinema.', 'in front of.'],
            ['You [[should]] bring an umbrella – it might rain.', 'Lời khuyên.'],
        ],
    ),
    read=dict(
        kind='notice', short='Reading Part 1', tag='Part 1', icon='📌', title='Notices & messages – 6 câu',
        rub='📌 Chọn câu cùng ý với notice (paraphrase).',
        qs=[
            ['<div class="ntc">CHESS CLUB<br>Sign up at reception by Thursday. Places available: 10</div>',
             ['Only ten students can join.', 'The club meets on Thursday.', 'You must play chess at reception.'], 0, '10 places.'],
            ['<div class="ntc">SALE – All school bags half price this week only!</div>',
             ['School bags are cheaper for a short time.', 'You can buy two bags for the price of one.', 'The shop is closing.'], 0, 'half price this week only.'],
            ['<div class="ntc">Lift being repaired – please use the stairs.</div>',
             ['The stairs are closed.', 'You can\'t use the lift at the moment.', 'Someone is repairing the stairs.'], 1, 'lift being repaired.'],
            ['<div class="ntc">Hi Mai – I\'ve left your keys at Mrs Lan\'s flat opposite ours. Mum</div>',
             ['Mai should collect her keys from a neighbour.', 'Mai\'s mum has lost the keys.', 'Mrs Lan will bring the keys.'], 0, 'neighbour opposite.'],
            ['<div class="ntc">Swimming lessons: bring a towel. Goggles can be borrowed.</div>',
             ['You must bring goggles.', 'You don\'t need your own goggles.', 'Towels are provided.'], 1, 'Goggles can be borrowed.'],
            ['<div class="ntc">Students with a student card get 10% off all drinks.</div>',
             ['Drinks are free for students.', 'Students can pay less if they show their card.', 'Only students can buy drinks.'], 1, 'discount 10%.'],
        ],
    ),
    dict=dict(
        short='Listening Part 1', title='Listening Part 1 – Where\'s the bookshop?',
        segs=[
            [['Girl', 'Excuse me, where\'s the bookshop?'], ['Man', 'It\'s [[opposite]] the bank, [[next]] to the café.'],
             ['Girl', 'Is it near the car park?'], ['Man', 'Yes, the car park is just [[behind]] it.']],
            [['Boy', 'How much is this T-shirt?'], ['Woman', 'It was twenty pounds, but it\'s [[half]] price today, so it\'s [[ten|10]] pounds.'],
             ['Boy', 'Great! Do students get a [[discount]] too?'], ['Woman', 'Sorry, not on sale items.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='3-4', title='Test 5 + 6: Reading Part 2 + Listening Part 2', pages='trang 112–113, 122, 128–129, 138',
    sub='Teenage business people · hobbies · homework message · class trip to a castle · paraphrase · past simple (F17) · -ed/-ing (F19)',
    vtopic='business, hobbies & trips',
    vocab=[
        ['business', 'noun', 'the activity of buying and selling', 'kinh doanh', 'She started a small business.', 'Business'],
        ['customer', 'noun', 'a person who buys something', 'khách hàng', 'He has 200 customers.', 'Business'],
        ['sell', 'verb', 'to give something for money', 'bán', 'I sell my drawings online.', 'Business'],
        ['earn', 'verb', 'to get money for work', 'kiếm (tiền)', 'He earns money by walking dogs.', 'Business'],
        ['idea', 'noun', 'a plan or thought', 'ý tưởng', 'That\'s a great idea!', 'Business'],
        ['collect', 'verb', 'to get and keep things of the same type', 'sưu tầm', 'I collect stamps.', 'Hobbies'],
        ['amazed', 'adjective', 'very surprised', 'kinh ngạc', 'I was amazed by the castle.', 'Feelings'],
        ['disappointing', 'adjective', 'not as good as you hoped', 'gây thất vọng', 'The weather was disappointing.', 'Feelings'],
        ['coach', 'noun', 'a comfortable bus for long trips', 'xe khách', 'We went by coach.', 'Trip'],
        ['packed lunch', 'noun', 'food you bring from home', 'cơm hộp mang theo', 'Bring a packed lunch.', 'Trip'],
    ],
    gram=dict(
        name='Past simple (F17) · -ed / -ing adjectives (F19)', short='Past simple · -ed / -ing',
        card='<p>📌 Kể chuyện kinh doanh: She <b>started</b> her business in 2023. She <b>made</b> £500.</p><p>📌 <b>-ed</b> người cảm thấy (amazed, disappointed) · <b>-ing</b> vật gây ra (amazing, disappointing)</p>',
        mcq=[
            ['The castle was ___! I loved it.', ['amazed', 'amazing', 'amaze'], 1, 'Vật gây → -ing.'],
            ['I was ___ because the museum was closed.', ['disappointed', 'disappointing', 'disappoint'], 0, 'Người → -ed.'],
            ['She ___ her first bracelet when she was 12.', ['sold', 'selled', 'sells'], 0, 'sell → sold.'],
            ['He ___ £20 last week walking dogs.', ['earns', 'earned', 'earning'], 1, 'Quá khứ.'],
            ['Where ___ you get the idea?', ['did', 'do', 'were'], 0, 'did + V0.'],
            ['The trip was ___ – we waited for two hours!', ['tired', 'tiring', 'tire'], 1, 'Gây mệt.'],
        ],
        grub='Viết dạng đúng.', grub_en='Write the correct form.',
        gap=[
            ['Tom [[started]] (start) his business last year.', 'Quá khứ -ed.'],
            ['His first customers [[were]] (be) his neighbours.', 'were.'],
            ['I\'m [[interested]] (interest) in starting a business.', 'Người → -ed.'],
            ['We [[took]] (take) a coach to the castle.', 'take → took.'],
            ['The film was really [[boring]] (bore).', 'Vật → -ing.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 2', tag='Part 2', icon='💼', title='Three teenage business people – 6 câu',
        rub='📌 Đọc lướt 3 đoạn, tìm thông tin cùng nghĩa (paraphrase).',
        text='<h3>A Ella, 15</h3><p>Ella makes bracelets and sells them online. She started when her friends asked her to make some for them. She uses money from her business to buy new materials. Her mum helps her send the parcels.</p>'
             '<h3>B Nam, 16</h3><p>Nam repairs old bikes and sells them. He learnt how to do it from videos on the internet. He works in his uncle\'s garage at the weekends. He\'s saving his money for university.</p>'
             '<h3>C Sofia, 14</h3><p>Sofia walks dogs for people in her street after school. Her customers pay her every Friday. She was nervous at first because one dog was very big, but now it\'s her favourite.</p>',
        qs=[
            ['Who got the idea from friends?', ['A Ella', 'B Nam', 'C Sofia'], 0, 'friends asked her.'],
            ['Who taught themselves online?', ['A Ella', 'B Nam', 'C Sofia'], 1, 'learnt from videos.'],
            ['Who was afraid at the start?', ['A Ella', 'B Nam', 'C Sofia'], 2, 'nervous at first.'],
            ['Who is keeping money for the future?', ['A Ella', 'B Nam', 'C Sofia'], 1, 'saving for university.'],
            ['Who gets help from a parent?', ['A Ella', 'B Nam', 'C Sofia'], 0, 'Her mum helps.'],
            ['Who works near home?', ['A Ella', 'B Nam', 'C Sofia'], 2, 'in her street.'],
        ],
    ),
    dict=dict(
        short='Listening Part 2', title='Listening Part 2 – Class trip to the castle',
        segs=[
            [['Teacher', 'Our class trip to Bran Castle is on [[Wednesday]] the [[sixth|6th]] of October.'],
             ['Teacher', 'We\'re going by [[coach]]. It leaves at half past [[eight|8]].']],
            [['Teacher', 'Please bring a [[packed]] lunch and a coat.'],
             ['Teacher', 'The trip costs [[fifteen|15]] pounds. Give the money to Mr [[Price]] – P-R-I-C-E.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='5-6', title='Test 5 + 6: Reading Part 3 + Listening Part 3', pages='trang 114–115, 123, 130–131, 139',
    sub='Video games & real life · astronauts · sports shop · new school uniform · past simple vs present perfect (F2③) · opinions (F19, F22)',
    vtopic='games, space & school',
    vocab=[
        ['astronaut', 'noun', 'a person who travels into space', 'phi hành gia', 'She wants to be an astronaut.', 'Space'],
        ['space', 'noun', 'the area outside the Earth', 'không gian vũ trụ', 'Astronauts live in space for months.', 'Space'],
        ['training', 'noun', 'learning and practising skills for a job', 'huấn luyện', 'Astronaut training is very hard.', 'Space'],
        ['video game', 'noun', 'a game you play on a screen', 'trò chơi điện tử', 'He designs video games.', 'Games'],
        ['real life', 'noun', 'the world, not a game or story', 'đời thực', 'In real life, he is very shy.', 'Games'],
        ['skateboard', 'noun', 'a board with wheels you stand on', 'ván trượt', 'I want a new skateboard.', 'Shop'],
        ['helmet', 'noun', 'a hard hat that protects your head', 'mũ bảo hiểm', 'Always wear a helmet.', 'Shop'],
        ['uniform', 'noun', 'special clothes that pupils wear', 'đồng phục', 'Our new uniform is blue.', 'School'],
        ['comfortable', 'adjective', 'nice to wear or sit in', 'thoải mái', 'These shoes are comfortable.', 'School'],
        ['in my opinion', 'phrase', 'I think', 'theo tôi', 'In my opinion, it\'s too expensive.', 'Opinions'],
    ],
    gram=dict(
        name='Past simple vs present perfect (F2③) · giving opinions (F22)', short='Past vs present perfect · opinions',
        card='<p>📌 Quá khứ đơn: thời điểm cụ thể (in 2020, last week) · Hiện tại hoàn thành: trải nghiệm (ever, never, already, just)</p>'
             '<p>📌 Ý kiến: <b>I think…</b> · <b>In my opinion…</b> · <b>I agree / I don\'t agree</b> · <b>It\'s better than…</b></p>',
        mcq=[
            ['___ you ever ___ a video game?', ['Have / designed', 'Did / design', 'Do / designed'], 0, 'ever → have + V3.'],
            ['She ___ to space in 2019.', ['has gone', 'went', 'goes'], 1, 'in 2019 → went.'],
            ['I ___ already ___ a helmet.', ['have / bought', 'did / buy', 'am / buying'], 0, 'already → have bought.'],
            ['___ my opinion, the old uniform was better.', ['On', 'In', 'At'], 1, 'In my opinion.'],
            ['They ___ the new skateboard last weekend.', ['tried', 'have tried', 'try'], 0, 'last weekend.'],
            ['I don\'t ___. I think it\'s ugly.', ['agree', 'agreeing', 'agreed'], 0, 'I don\'t agree.'],
        ],
        grub='Viết dạng đúng.', grub_en='Write the correct form.',
        gap=[
            ['I [[have|\'ve]] never played that game.', 'never → have.'],
            ['We [[bought]] (buy) new uniforms in August.', 'Thời điểm → quá khứ.'],
            ['Has she [[ever]] been to the space centre?', 'ever.'],
            ['In my [[opinion]], skateboarding is fun.', 'In my opinion.'],
            ['He [[has|\'s]] just finished his training.', 'just.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 3', tag='Part 3', icon='🚀', title='Would you like to be an astronaut? – 5 câu',
        rub='📌 Gạch chân từ khóa câu hỏi. Cả A, B, C có thể được nhắc – chỉ 1 đúng.',
        text='<p>When Jake was eight, his grandfather gave him a book about space. Since then, he has wanted to be an astronaut. Now he is fifteen and he goes to a space camp every summer. "At camp we learn how astronauts eat, sleep and exercise," he says. "The hardest part was the machine that spins you round. I felt really sick!"</p>'
             '<p>Jake knows it isn\'t easy to become an astronaut. "You need to be very good at science and maths, and you have to be fit," he explains. He goes running three times a week and he\'s learning Russian, because many astronauts need it.</p>'
             '<p>His parents think it\'s a dangerous job, but they help him. "They say I should always follow my dreams," Jake smiles.</p>',
        qs=[
            ['How did Jake become interested in space?', ['He visited a space camp.', 'He got a present from a relative.', 'He saw an astronaut on TV.'], 1, 'grandfather gave him a book.'],
            ['What did Jake find most difficult at camp?', ['the food', 'a machine', 'the exercise'], 1, 'machine that spins.'],
            ['Why is Jake learning Russian?', ['It is useful for astronauts.', 'His family is Russian.', 'He wants to visit Russia.'], 0, 'many astronauts need it.'],
            ['What does Jake do to keep fit?', ['He swims every day.', 'He goes running.', 'He plays football.'], 1, 'running three times a week.'],
            ['What do Jake\'s parents think?', ['He should choose a safer job.', 'They support his dream although they worry.', 'He is too young to decide.'], 1, 'dangerous job, but they help him.'],
        ],
    ),
    dict=dict(
        short='Listening Part 3', title='Listening Part 3 – The new school uniform',
        segs=[
            [['Girl', 'Have you seen the new [[uniform]], Leo?'], ['Leo', 'Yes. I like the colour, but the trousers aren\'t very [[comfortable]].'],
             ['Girl', 'In my [[opinion]], the jumper is too thick.'], ['Leo', 'I [[agree]]. It\'s too hot in summer.']],
            [['Girl', 'Where did you buy yours?'], ['Leo', 'At the sports shop in town. I bought a new [[helmet]] there too, for my [[skateboard]].']],
        ],
    ),
))

BLOCKS.append(dict(
    days='7', title='Speaking – ngân hàng câu hỏi Part 1 + luyện Part 2', pages='trang 41, 43, 75, 77, 196–197',
    sub='Personal information · school · free time · places in town · sport · agreeing / disagreeing (F22①) · because (F8)',
    vtopic='speaking – question bank',
    vocab=[
        ['live', 'verb', 'to have your home somewhere', 'sống', 'I live in a flat near the river.', 'Part 1'],
        ['favourite', 'adjective', 'liked the most', 'yêu thích nhất', 'My favourite day is Saturday.', 'Part 1'],
        ['weekend', 'noun', 'Saturday and Sunday', 'cuối tuần', 'What do you do at the weekend?', 'Part 1'],
        ['describe', 'verb', 'to say what something is like', 'mô tả', 'Describe your best friend.', 'Part 1'],
        ['exciting', 'adjective', 'making you feel happy and full of energy', 'thú vị', 'Theme parks are exciting.', 'Part 2'],
        ['relaxing', 'adjective', 'making you feel calm', 'thư giãn', 'The beach is relaxing.', 'Part 2'],
        ['expensive', 'adjective', 'costing a lot', 'đắt', 'Restaurants are expensive.', 'Part 2'],
        ['I agree', 'phrase', 'I have the same opinion', 'tôi đồng ý', 'I agree with you.', 'Part 2'],
        ['I\'m not sure', 'phrase', 'I don\'t know exactly', 'tôi không chắc', 'I\'m not sure. Maybe.', 'Part 2'],
        ['What about you?', 'phrase', 'a question to ask your partner', 'còn bạn thì sao?', 'I like football. What about you?', 'Part 2'],
    ],
    gram=dict(
        name='Question forms (F16) · agreeing & disagreeing (F22①)', short='Questions · agree / disagree',
        card='<p>📌 Part 1 câu hỏi: <b>Where do you live? · Who do you live with? · What do you do at the weekend? · Tell me something about…</b></p>'
             '<p>📌 Part 2: <b>I think… because… · Do you agree? · I agree / I don\'t agree · I\'m not sure · What about you?</b></p>',
        mcq=[
            ['Examiner: <i>Who do you live with?</i>', ['In Hanoi.', 'With my parents and my sister.', 'Yes.'], 1, 'Who → người.'],
            ['Examiner: <i>What do you do at the weekend?</i>', ['I usually go swimming and visit my grandparents.', 'Weekend.', 'On Saturday.'], 0, 'Hoạt động.'],
            ['Partner: <i>I think the beach is boring.</i>', ['I don\'t agree. I think it\'s relaxing.', 'Beach.', 'Yes no.'], 0, 'Phản hồi + lý do.'],
            ['To ask your partner\'s opinion:', ['What about you?', 'Why you?', 'You what?'], 0, 'What about you?'],
            ['You don\'t know the answer:', ['I\'m not sure, but maybe…', 'No.', '…'], 0, 'Lịch sự, vẫn nói tiếp.'],
            ['<i>Which place do you like best?</i>', ['I like the theme park best because it\'s exciting.', 'Theme park.', 'All.'], 0, 'Chọn + lý do.'],
        ],
        grub='Hoàn thành câu Speaking.', grub_en='Complete the Speaking sentences.',
        gap=[
            ['[[Where]] do you live? – In District 3.', 'Where.'],
            ['[[Who]] is your best friend? – Lan.', 'Who.'],
            ['I like the park [[because]] it\'s relaxing.', 'because.'],
            ['I like cycling. What [[about]] you?', 'What about you?'],
            ['I [[agree]]. Shopping is fun.', 'agree.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Speaking – chọn câu trả lời hay', tag='Speaking', icon='🗣️', title='Part 1 & Part 2 – 6 câu',
        rub='📌 Câu trả lời tốt: <b>đủ câu – có chi tiết – có lý do</b>.',
        qs=[
            ['<i>Tell me something about your best friend.</i>', ['Her name is Lan. She\'s funny and kind, and we often play badminton together.', 'Lan.', 'She is friend.'], 0, '3 ý.'],
            ['<i>What\'s your favourite subject?</i>', ['English, because I like watching films in English.', 'English.', 'Subject.'], 0, 'Lý do.'],
            ['<i>Do you like going to the cinema?</i>', ['Yes, I go every month with my family. I love action films.', 'Yes.', 'Cinema good.'], 0, 'Chi tiết.'],
            ['Partner: <i>Do you think football is exciting?</i>', ['Yes, especially when my team wins! What about you?', 'Yes.', 'Football.'], 0, 'Ý kiến + hỏi lại.'],
            ['<i>How do you get to school?</i>', ['By bus. It takes about twenty minutes.', 'Bus.', 'School.'], 0, 'Đủ câu.'],
            ['<i>What did you do last weekend?</i>', ['I went to the zoo with my cousins.', 'I go to the zoo.', 'Zoo.'], 0, 'Quá khứ đúng.'],
        ],
    ),
    dict=dict(
        short='Speaking model', title='Nghe bài nói mẫu – Part 1 & Part 2',
        segs=[
            [['Examiner', 'Where do you live?'], ['Student', 'I [[live]] in a flat in District 7 with my parents.'],
             ['Examiner', 'What do you do at the [[weekend]]?'], ['Student', 'I usually play football, and on Sunday I visit my grandma.']],
            [['Student A', 'I think the beach is [[relaxing]]. What [[about]] you?'],
             ['Student B', 'I [[agree]], but I prefer the theme park because it\'s more [[exciting]].']],
        ],
    ),
))

BLOCKS.append(dict(
    days='11-12', title='Test 5 + 6: Reading Part 4 + Listening Part 4', pages='trang 116, 124, 132, 140',
    sub='Camping with the school · cello competition · healthy food · collocations make / do / have (F13) · phrasal verbs (F10) · future (F20) · imperatives (F6)',
    vtopic='camping, music & healthy food',
    vocab=[
        ['tent', 'noun', 'a shelter made of cloth that you sleep in when camping', 'lều', 'We put up the tent by the lake.', 'Camping'],
        ['put up', 'phrasal verb', 'to build a tent', 'dựng (lều)', 'It took an hour to put up the tent.', 'Camping'],
        ['torch', 'noun', 'a small light you carry', 'đèn pin', 'Don\'t forget your torch.', 'Camping'],
        ['sleeping bag', 'noun', 'a warm bag you sleep in', 'túi ngủ', 'My sleeping bag is very warm.', 'Camping'],
        ['cello', 'noun', 'a large musical instrument you play sitting down', 'đàn cello', 'She has played the cello for 6 years.', 'Music'],
        ['take part in', 'phrasal verb', 'to join an activity', 'tham gia', 'He took part in a music competition.', 'Music'],
        ['healthy', 'adjective', 'good for your body', 'tốt cho sức khỏe', 'Fruit is healthy.', 'Food'],
        ['vegetables', 'noun', 'plants you eat, like carrots', 'rau củ', 'Eat your vegetables!', 'Food'],
        ['have a go', 'phrase', 'to try something', 'thử làm', 'Have a go – it\'s easy!', 'Collocations'],
        ['make sure', 'phrase', 'to check that something is true', 'đảm bảo', 'Make sure you bring water.', 'Collocations'],
    ],
    gram=dict(
        name='Imperatives (F6) · future will / going to (F20) · make / do / have (F13)', short='Imperatives · future',
        card='<p>📌 Mệnh lệnh: <b>V0…</b> (Bring a torch.) · <b>Don\'t + V0</b> (Don\'t forget your tent.)</p>'
             '<p>📌 <b>will</b> – quyết định ngay / dự đoán: I\'ll help you. · <b>going to</b> – dự định: We\'re going to camp by the lake.</p>'
             '<p>📌 make sure · make a fire · do the cooking · have a go · have a good time</p>',
        mcq=[
            ['___ forget your sleeping bag!', ['Not', 'Don\'t', 'No'], 1, 'Don\'t + V0.'],
            ['It\'s dark. I ___ get the torch.', ['\'ll', '\'m going', 'am'], 0, 'Quyết định ngay → will.'],
            ['Next summer we ___ go camping in Da Lat.', ['are going to', 'will to', 'going'], 0, 'Dự định.'],
            ['___ sure you drink lots of water.', ['Do', 'Make', 'Have'], 1, 'make sure.'],
            ['Do you want to ___ a go on the cello?', ['make', 'do', 'have'], 2, 'have a go.'],
            ['She ___ part in the competition last year.', ['took', 'made', 'did'], 0, 'take part.'],
        ],
        grub='Điền <b>1 từ</b>.', grub_en='Write ONE word.',
        gap=[
            ['Please [[put]] up your tents before dinner.', 'put up.'],
            ['[[Don\'t|Do not]] leave food outside the tent.', 'Don\'t.'],
            ['I think it [[will]] rain tonight.', 'Dự đoán.'],
            ['Who\'s going to [[do]] the cooking?', 'do the cooking.'],
            ['We [[had]] a great time at the camp.', 'have a good time.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 4', tag='Part 4', icon='⛺', title='Getting ready to go camping – cloze 6 câu',
        rub='📌 Chú ý phrasal verbs và collocations.',
        text='<p>Next month Year 8 students are going camping for three days. Before the trip, students will learn how to (1) ___ up a tent and how to cook on a fire. Teachers say it\'s important to (2) ___ sure you have warm clothes, because it can get very cold at night. Everyone should (3) ___ a torch and a sleeping bag. Phones are allowed, but there is no electricity, so students can\'t (4) ___ them. On the last night there will be a show, and students can (5) ___ part if they want to. "It\'s a great chance to (6) ___ new friends," says Mr Brown.</p>',
        qs=[
            ['(1)', ['set', 'put', 'make'], 1, 'put up a tent.'],
            ['(2)', ['make', 'do', 'be'], 0, 'make sure.'],
            ['(3)', ['bring', 'carry on', 'take off'], 0, 'bring.'],
            ['(4)', ['charge', 'turn', 'fill'], 0, 'charge a phone.'],
            ['(5)', ['have', 'take', 'make'], 1, 'take part.'],
            ['(6)', ['do', 'make', 'get'], 1, 'make friends.'],
        ],
    ),
    dict=dict(
        short='Listening Part 4', title='Listening Part 4 – Short conversations',
        segs=[
            [['Mum', 'What do you need for the camping trip?'], ['Boy', 'A [[sleeping]] bag and a [[torch]]. The school gives us the tents.']],
            [['Girl', 'Did you enjoy the music competition?'], ['Boy', 'Yes! My cousin played the [[cello]] and she [[won]] second prize.']],
            [['Teacher', 'For the project, write about [[healthy]] food. [[Don\'t|Do not]] forget to include vegetables.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='13-14', title='Test 5 + 6: Reading Part 5 + Listening Part 5', pages='trang 117, 125, 133, 141',
    sub='Emails – Joanna, Mrs Hammond · things to do next week · pronouns (F12) · who / which / where (F11) · than / most (F7) · auxiliaries (F2, F3)',
    vtopic='emails & weekly activities',
    vocab=[
        ['class', 'noun', 'a group of students who learn together', 'lớp học', 'Our class has 30 students.', 'School'],
        ['project', 'noun', 'a piece of school work about a topic', 'dự án', 'We\'re doing a project on space.', 'School'],
        ['remind', 'verb', 'to help someone remember', 'nhắc nhở', 'Please remind me to call Mum.', 'School'],
        ['parents\' evening', 'noun', 'a meeting at school for parents and teachers', 'buổi họp phụ huynh', 'Parents\' evening is on Thursday.', 'School'],
        ['dentist', 'noun', 'a doctor for your teeth', 'nha sĩ', 'I\'m seeing the dentist on Monday.', 'Week'],
        ['football practice', 'noun', 'training for football', 'buổi tập bóng đá', 'Football practice is on Tuesday.', 'Week'],
        ['library', 'noun', 'a place to borrow books', 'thư viện', 'I\'m going to the library on Wednesday.', 'Week'],
        ['haircut', 'noun', 'when someone cuts your hair', 'cắt tóc', 'I need a haircut.', 'Week'],
        ['busy', 'adjective', 'having a lot to do', 'bận rộn', 'I\'m very busy next week.', 'Week'],
        ['free', 'adjective', 'not busy', 'rảnh', 'Are you free on Friday?', 'Week'],
    ],
    gram=dict(
        name='Pronouns (F12) · relative who / which / where (F11) · auxiliaries (F2, F3)', short='Pronouns · auxiliaries',
        card='<p>📌 Đại từ & sở hữu: I/me/my · he/him/his · she/her/her · we/us/our · they/them/their</p>'
             '<p>📌 who / which / where · Trợ động từ: <b>do/does/did</b> · <b>am/is/are</b> · <b>have/has</b> · <b>will</b> · <b>can</b></p>',
        mcq=[
            ['___ you free next Friday?', ['Do', 'Are', 'Have'], 1, 'Are you free?'],
            ['Mrs Hammond is the teacher ___ runs the drama club.', ['which', 'who', 'where'], 1, 'Người.'],
            ['Can you remind ___ about the project?', ['we', 'us', 'our'], 1, 'Tân ngữ.'],
            ['This is the room ___ we have parents\' evening.', ['where', 'which', 'who'], 0, 'Nơi.'],
            ['___ your sister play football?', ['Does', 'Is', 'Has'], 0, 'Does + V0.'],
            ['The students finished ___ projects.', ['their', 'them', 'they'], 0, 'Sở hữu.'],
        ],
        grub='Điền <b>1 từ</b>.', grub_en='Write ONE word.',
        gap=[
            ['[[Have]] you finished your project yet?', 'Have + V3.'],
            ['I\'m busy on Monday because I [[am|\'m]] seeing the dentist.', 'be + V-ing.'],
            ['Is this your book or [[mine]]?', 'Đại từ sở hữu.'],
            ['The library is the place [[where]] I study.', 'Nơi.'],
            ['What [[did]] you do last weekend?', 'did.'],
        ],
    ),
    read=dict(
        kind='open', short='Reading Part 5', tag='Part 5', icon='✉️', title='Email from Mrs Hammond – open cloze 6 chỗ trống',
        rub='📌 Chỉ viết <b>1 từ</b>, đúng chính tả.',
        text='<p>Dear Class 9,</p><p>This is just to remind you [[about]] next week. On Monday we [[are|\'re]] going to the science museum, so please be at school by eight. Don\'t forget to bring [[your]] project notebooks. '
             'On Thursday there is parents\' evening, [[which|so]] means there will be no homework club. If you have [[any]] questions, come and see me in Room 12. I hope you [[all]] have a good weekend!</p><p>Best wishes,<br>Mrs Hammond</p>',
        ex='<b>Đáp án:</b> (1) about – remind about · (2) are – going to · (3) your – tính từ sở hữu · (4) which / so – nối câu · (5) any – any questions · (6) all – you all.',
    ),
    dict=dict(
        short='Listening Part 5', title='Listening Part 5 – Things to do next week',
        segs=[
            [['Mum', 'You\'re very busy next week, Ben.'], ['Ben', 'I know! On Monday I\'m seeing the [[dentist]], and on Tuesday I have football [[practice]].']],
            [['Mum', 'What about Wednesday?'], ['Ben', 'I\'m going to the [[library]] with Sam to finish our [[project]].']],
            [['Mum', 'And Thursday is parents\' evening. Friday?'], ['Ben', 'I\'m [[free]] on Friday. Oh no – I need a [[haircut]]!']],
        ],
    ),
))

BLOCKS.append(dict(
    days='15-16', title='Test 5 + 6: Writing Part 6 + Part 7', pages='trang 118–119, 134–135',
    sub='Email to Liam – a good place to eat · email to Joe · picture stories · question words (F16) · email (F23①) · linkers (F8, F17)',
    vtopic='places to eat & stories',
    vocab=[
        ['restaurant', 'noun', 'a place where you pay to eat a meal', 'nhà hàng', 'This restaurant has great pizza.', 'Eating'],
        ['menu', 'noun', 'a list of food in a restaurant', 'thực đơn', 'Can I see the menu?', 'Eating'],
        ['tasty', 'adjective', 'having a good flavour', 'ngon', 'The noodles were tasty.', 'Eating'],
        ['order', 'verb', 'to ask for food in a restaurant', 'gọi món', 'I ordered chicken and rice.', 'Eating'],
        ['recommend', 'verb', 'to say something is good', 'giới thiệu, gợi ý', 'I recommend the pho here.', 'Eating'],
        ['firstly', 'adverb', 'used to introduce the first point', 'trước tiên', 'Firstly, it\'s cheap.', 'Writing'],
        ['afterwards', 'adverb', 'after that', 'sau đó', 'Afterwards, we went home.', 'Writing'],
        ['finally', 'adverb', 'at the end', 'cuối cùng', 'Finally, they found the dog.', 'Writing'],
        ['realise', 'verb', 'to suddenly understand', 'nhận ra', 'She realised she had lost her bag.', 'Story'],
        ['worried', 'adjective', 'unhappy because you think something bad may happen', 'lo lắng', 'Tom was worried about his cat.', 'Story'],
    ],
    gram=dict(
        name='Question words (F16) · email structure (F23①) · story linkers (F8, F17)', short='Email · story linkers',
        card='<p>📌 Email Part 6: <b>Hi/Dear …,</b> → trả lời <b>3 ý</b> → <b>See you soon / Best wishes,</b> + tên · 25+ từ</p>'
             '<p>📌 Story Part 7: <b>One day / Last Saturday…</b> → <b>Then / After that / Suddenly…</b> → <b>Finally / In the end…</b> · quá khứ đơn · 35+ từ</p>',
        mcq=[
            ['Which is a good way to start an email to a friend?', ['Hi Liam,', 'To Liam.', 'Liam!!!'], 0, 'Hi + tên + dấu phẩy.'],
            ['Which is a good ending?', ['See you soon, Mai', 'Bye bye bye', 'The end.'], 0, 'See you soon + tên.'],
            ['___ day last week, Tom found a wallet.', ['One', 'A', 'Some'], 0, 'One day.'],
            ['She looked in her bag and ___ her phone wasn\'t there.', ['realised', 'realise', 'realising'], 0, 'Quá khứ.'],
            ['___, they found the dog in the garden.', ['Finally', 'Firstly', 'Then first'], 0, 'Kết truyện.'],
            ['___ is the café? – It\'s next to the cinema.', ['Where', 'What', 'Who'], 0, 'Nơi.'],
        ],
        grub='Điền từ nối hoặc từ để hỏi.', grub_en='Complete with a linking word or question word.',
        gap=[
            ['[[What]] food do they sell? – Noodles and rice.', 'What.'],
            ['We ate pizza. [[Afterwards|Then|After that]], we went to the park.', 'Từ nối.'],
            ['[[Suddenly]], the lights went out.', 'Bất ngờ.'],
            ['I [[recommend]] the café on Green Street because it\'s cheap.', 'recommend.'],
            ['[[In]] the end, everyone was happy.', 'In the end.'],
        ],
    ),
    read=dict(
        kind='write', short='Writing Part 6 – Email', tag='Part 6', icon='✍️', title='Email to Liam – a good place to eat (25+ từ)',
        rub='✍️ Trả lời đủ <b>3 ý</b>, 25+ từ.',
        write=dict(
            min=25,
            task='<p>Your English friend Liam is coming to your town. He wants to know a good place to eat.</p><p>Write an email to Liam. Tell him:</p><ul><li>the name of the place</li><li>where it is</li><li>what food you recommend</li></ul><p>Write <b>25 words or more</b>.</p>',
            check=['Lời chào + lời kết', 'Đủ 3 ý: tên quán – ở đâu – món nên ăn', '25+ từ', 'Dùng because để giải thích'],
            model='<p>Hi Liam,</p><p>You should go to Mai\'s Kitchen. It\'s on Le Loi Street, opposite the cinema. I recommend the chicken noodle soup because it\'s really tasty and not expensive.</p><p>See you soon,<br>Nam</p><p><i>(36 từ)</i></p>',
        ),
    ),
    dict=dict(
        short='Picture story', title='Nghe truyện mẫu Writing Part 7 – The lost phone',
        segs=[
            [['Narrator', '[[One]] day Lily went to a restaurant with her family. She [[ordered]] a big pizza.'],
             ['Narrator', 'After lunch, she [[realised]] her phone wasn\'t in her bag. She was very [[worried]].']],
            [['Narrator', 'She ran back to the restaurant. [[Finally]], the waiter gave her the phone.'],
             ['Narrator', 'Lily was so happy that she [[thanked]] him three times!']],
        ],
    ),
))

BLOCKS.append(dict(
    days='17', title='Tổng ôn chiến thuật 12 dạng bài + chữa lỗi mock 1', pages='Training Test 1–2 (Tip / Remember)',
    sub='Ôn lỗi sai thường gặp (Cambridge Learner Corpus) · bảng KET FORMULAS F1–F23',
    vtopic='ôn tập Test 5–6',
    vocab=[
        ['business', 'noun', 'buying and selling', 'kinh doanh', 'He runs a small business.', 'Review'],
        ['astronaut', 'noun', 'a person who travels into space', 'phi hành gia', 'The astronaut waved.', 'Review'],
        ['comfortable', 'adjective', 'nice to wear or sit in', 'thoải mái', 'This chair is comfortable.', 'Review'],
        ['discount', 'noun', 'money off the normal price', 'giảm giá', 'Is there a discount?', 'Review'],
        ['remind', 'verb', 'to help someone remember', 'nhắc', 'Remind me later.', 'Review'],
        ['recommend', 'verb', 'to say something is good', 'gợi ý', 'Can you recommend a book?', 'Review'],
        ['take part in', 'phrasal verb', 'to join an activity', 'tham gia', 'I took part in the race.', 'Review'],
        ['earn', 'verb', 'to get money for work', 'kiếm tiền', 'She earns £10 an hour.', 'Review'],
        ['realise', 'verb', 'to suddenly understand', 'nhận ra', 'I realised I was late.', 'Review'],
        ['available', 'adjective', 'that you can get or use', 'có sẵn', 'Is this seat available?', 'Review'],
    ],
    gram=dict(
        name='Sửa lỗi sai thường gặp – F1–F23', short='Sửa lỗi sai',
        card='<p>📌 Kiểm tra 5 lỗi: (1) chia động từ theo chủ ngữ · (2) thì quá khứ · (3) to V / V-ing · (4) giới từ · (5) -ed / -ing</p>',
        mrub='✅ Chọn câu <b>đúng</b>.',
        mcq=[
            ['Chọn câu đúng:', ['She don\'t like camping.', 'She doesn\'t like camping.', 'She not like camping.'], 1, 'doesn\'t.'],
            ['Chọn câu đúng:', ['I have seen him yesterday.', 'I saw him yesterday.', 'I see him yesterday.'], 1, 'yesterday → saw.'],
            ['Chọn câu đúng:', ['I\'m looking forward to meet you.', 'I\'m looking forward to meeting you.', 'I look forward meet you.'], 1, 'to + V-ing.'],
            ['Chọn câu đúng:', ['We arrived to the station.', 'We arrived at the station.', 'We arrived in the station at.'], 1, 'arrive at.'],
            ['Chọn câu đúng:', ['The trip was very excited.', 'The trip was very exciting.', 'The trip was very excite.'], 1, 'Vật → -ing.'],
            ['Chọn câu đúng:', ['He is more taller than me.', 'He is taller than me.', 'He is tallest than me.'], 1, 'taller than.'],
        ],
        gtitle='Sửa lỗi sai', grub='Mỗi câu có <b>1 từ sai</b>. Viết từ đúng.', grub_en='Correct the mistake.',
        gap=[
            ['He can to swim. → He can [[swim]].', 'can + V0.'],
            ['I goed to the beach. → I [[went]] to the beach.', 'go → went.'],
            ['I\'m good in English. → I\'m good [[at]] English.', 'good at.'],
            ['There is three books. → There [[are]] three books.', 'Số nhiều.'],
            ['I was very boring in class. → I was very [[bored]] in class.', 'Người → -ed.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Mixed exam practice', tag='Mixed', icon='🧠', title='Chiến thuật 12 dạng bài – 8 câu',
        rub='📌 Chọn câu đúng về cách làm bài.',
        qs=[
            ['R&W Part 1: notices – nên nghĩ…', ['ai viết, cho ai, ở đâu', 'chỉ đọc từ đầu tiên', 'chọn câu dài nhất'], 0, 'Ngữ cảnh.'],
            ['R&W Part 3: cả A, B, C…', ['đều có thể được nhắc', 'không bao giờ được nhắc', 'đều đúng'], 0, 'Chỉ 1 đúng.'],
            ['R&W Part 5: viết…', ['1 từ, đúng chính tả', '2–3 từ', 'cả câu'], 0, '1 từ.'],
            ['R&W Part 6: email cần…', ['25+ từ, đủ 3 ý', '100 từ', '1 ý'], 0, '25+ từ.'],
            ['R&W Part 7: story cần…', ['35+ từ, đủ 3 tranh', '25 từ', 'chỉ tranh 1'], 0, '35+ từ.'],
            ['Listening Part 2: tên riêng…', ['được đánh vần', 'không xuất hiện', 'viết sẵn'], 0, 'Đánh vần.'],
            ['Listening Part 4: nghe…', ['hết đoạn rồi mới chọn', 'từ đầu tiên rồi chọn', 'không cần nghe'], 0, 'Nghe hết.'],
            ['Listening Part 5: mỗi đáp án…', ['dùng 1 lần, có 3 đáp án thừa', 'dùng 2 lần', 'không có đáp án thừa'], 0, '8 lựa chọn cho 5 câu.'],
        ],
    ),
    dict=dict(
        short='Review', title='Dictation ôn tập – A busy week',
        segs=[
            [['Narrator', 'Last week was very [[busy]]. On Monday I [[took]] part in a science competition.'],
             ['Narrator', 'On Wednesday my teacher [[reminded]] us about our project.']],
            [['Narrator', 'On Saturday we went to a new restaurant. I [[recommend]] the noodles!'],
             ['Narrator', 'It was a [[tiring]] week, but I [[enjoyed]] it.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='21-22', title='Ôn Part 1 + Part 2 (Reading & Listening)', pages='Practice Tests Plus / Succeed – phần tương ứng',
    sub='Notices về sức khỏe & thời tiết · 3 người kể về chuyến đi · modals (F6) · past simple (F17) · times & dates (F4)',
    vtopic='health, weather & travel',
    vocab=[
        ['headache', 'noun', 'a pain in your head', 'đau đầu', 'I\'ve got a headache.', 'Health'],
        ['medicine', 'noun', 'something you take when you are ill', 'thuốc', 'Take this medicine twice a day.', 'Health'],
        ['rest', 'verb', 'to relax or sleep', 'nghỉ ngơi', 'You should rest at home.', 'Health'],
        ['fit', 'adjective', 'healthy and strong', 'khỏe mạnh', 'Cycling keeps me fit.', 'Health'],
        ['forecast', 'noun', 'what the weather will probably be', 'dự báo', 'The forecast says it will snow.', 'Weather'],
        ['temperature', 'noun', 'how hot or cold it is', 'nhiệt độ', 'The temperature is 35 degrees.', 'Weather'],
        ['journey', 'noun', 'travelling from one place to another', 'chuyến đi', 'The journey took five hours.', 'Travel'],
        ['delay', 'noun', 'when something is later than planned', 'sự chậm trễ', 'There was a delay at the airport.', 'Travel'],
        ['platform', 'noun', 'where you get on a train', 'sân ga', 'Go to platform 2.', 'Travel'],
        ['return ticket', 'noun', 'a ticket to go and come back', 'vé khứ hồi', 'A return ticket costs £12.', 'Travel'],
    ],
    gram=dict(
        name='should / shouldn\'t (F6) · past simple (F17) · dates & times (F4)', short='should · past simple',
        card='<p>📌 Lời khuyên sức khỏe: You <b>should</b> rest. You <b>shouldn\'t</b> eat too much sugar.</p>'
             '<p>📌 Quá khứ đơn kể chuyến đi: We <b>left</b> at 6, the train <b>was</b> late, we <b>arrived</b> at 11.</p>'
             '<p>📌 Ngày giờ: on the <b>3rd</b> of June · at <b>quarter past</b> seven · in the <b>afternoon</b></p>',
        mcq=[
            ['You have a temperature. You ___ go to school today.', ['should', 'shouldn\'t', 'must'], 1, 'Khuyên không nên.'],
            ['You ___ drink lots of water when it\'s hot.', ['should', 'shouldn\'t', 'mustn\'t'], 0, 'Lời khuyên.'],
            ['The train ___ two hours late yesterday.', ['is', 'was', 'were'], 1, 'Quá khứ, số ít.'],
            ['We ___ home at midnight.', ['get', 'got', 'getting'], 1, 'get → got.'],
            ['The journey starts ___ the 5th of July.', ['in', 'on', 'at'], 1, 'Ngày → on.'],
            ['The forecast says it ___ rain tomorrow.', ['will', 'is', 'was'], 0, 'Dự đoán.'],
        ],
        grub='Điền <b>1 từ</b>.', grub_en='Write ONE word.',
        gap=[
            ['You [[should]] see a doctor about your headache.', 'should.'],
            ['There was a [[delay]], so we missed the film.', 'delay.'],
            ['We [[left]] (leave) the hotel early.', 'leave → left.'],
            ['The train leaves [[at]] quarter past eight.', 'at + giờ.'],
            ['I bought a [[return]] ticket to Hanoi.', 'return ticket.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 2', tag='Part 2', icon='🚆', title='My worst journey – 6 câu',
        rub='📌 Đọc lướt 3 đoạn; câu hỏi không theo thứ tự.',
        text='<h3>A Hoa</h3><p>Last year our flight to Singapore had a six-hour delay because of a storm. We waited at the airport all night. I read two books! In the end, the airline gave us free dinner.</p>'
             '<h3>B Ryan</h3><p>I took the wrong train to my grandmother\'s house. I was talking on my phone and didn\'t check the platform. I had to buy another ticket and arrived three hours late.</p>'
             '<h3>C Lena</h3><p>We drove to the mountains, but I felt sick for the whole journey. My dad stopped the car five times. When we arrived, it was snowing and the views were beautiful, so I forgot about feeling ill.</p>',
        qs=[
            ['Who made a mistake?', ['A Hoa', 'B Ryan', 'C Lena'], 1, 'took the wrong train.'],
            ['Who got something without paying?', ['A Hoa', 'B Ryan', 'C Lena'], 0, 'free dinner.'],
            ['Who wasn\'t well while travelling?', ['A Hoa', 'B Ryan', 'C Lena'], 2, 'felt sick.'],
            ['Whose problem was caused by the weather?', ['A Hoa', 'B Ryan', 'C Lena'], 0, 'because of a storm.'],
            ['Who paid twice for the journey?', ['A Hoa', 'B Ryan', 'C Lena'], 1, 'buy another ticket.'],
            ['Who enjoyed the place at the end?', ['A Hoa', 'B Ryan', 'C Lena'], 2, 'views were beautiful.'],
        ],
    ),
    dict=dict(
        short='Listening Part 2', title='Listening Part 2 – School health week',
        segs=[
            [['Teacher', 'Health Week starts on [[Monday]] the [[eleventh|11th]] of March.'],
             ['Teacher', 'Every morning there\'s a [[running]] club at quarter to eight.']],
            [['Teacher', 'On Wednesday a nurse will talk about healthy [[food]].'],
             ['Teacher', 'The sports day costs [[three|3]] pounds. Give your forms to Ms [[Wong]] – W-O-N-G.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='23-24', title='Ôn Part 3 + Part 4 (Reading & Listening)', pages='Practice Tests Plus / Succeed – phần tương ứng',
    sub='Jobs & technology · films · past simple vs present perfect (F2③) · make / do / have, phrasal verbs (F10, F13)',
    vtopic='jobs, technology & films',
    vocab=[
        ['app', 'noun', 'a program on a phone or computer', 'ứng dụng', 'I use an app to learn English.', 'Technology'],
        ['download', 'verb', 'to copy something from the internet', 'tải xuống', 'Download the app for free.', 'Technology'],
        ['screen', 'noun', 'the flat part of a phone or computer you look at', 'màn hình', 'Don\'t look at the screen too long.', 'Technology'],
        ['programmer', 'noun', 'a person who writes computer programs', 'lập trình viên', 'My aunt is a programmer.', 'Jobs'],
        ['vet', 'noun', 'a doctor for animals', 'bác sĩ thú y', 'We took our dog to the vet.', 'Jobs'],
        ['comedy', 'noun', 'a funny film', 'phim hài', 'We watched a comedy last night.', 'Films'],
        ['cartoon', 'noun', 'a film with drawn pictures', 'phim hoạt hình', 'Kids love cartoons.', 'Films'],
        ['scary', 'adjective', 'making you afraid', 'đáng sợ', 'The film was too scary.', 'Films'],
        ['actor', 'noun', 'a person who acts in films or plays', 'diễn viên', 'He is my favourite actor.', 'Films'],
        ['turn off', 'phrasal verb', 'to stop a machine working', 'tắt', 'Turn off your phone in the cinema.', 'Technology'],
    ],
    gram=dict(
        name='Past simple vs present perfect (F2③) · phrasal verbs (F10, F13)', short='Past vs present perfect · phrasal verbs',
        card='<p>📌 Have you ever <b>seen</b> a scary film? – Yes, I <b>saw</b> one last week.</p><p>📌 turn on / turn off · log in · look for · find out · set up · give up</p>',
        mcq=[
            ['I ___ this app three months ago.', ['have downloaded', 'downloaded', 'download'], 1, 'ago → quá khứ.'],
            ['___ you ever ___ to a vet?', ['Have / been', 'Did / go', 'Were / been'], 0, 'ever.'],
            ['Please ___ your phones during the film.', ['turn off', 'turn up', 'turn in'], 0, 'turn off.'],
            ['I\'m ___ my headphones. Have you seen them?', ['looking for', 'looking at', 'looking after'], 0, 'look for = tìm.'],
            ['She ___ in three films so far.', ['acted', 'has acted', 'acts'], 1, 'so far → hiện tại hoàn thành.'],
            ['I want to find ___ more about programming.', ['out', 'up', 'off'], 0, 'find out.'],
        ],
        grub='Điền <b>1 từ</b>.', grub_en='Write ONE word.',
        gap=[
            ['Have you [[ever]] watched a cartoon in English?', 'ever.'],
            ['We [[saw]] (see) a great comedy last Friday.', 'see → saw.'],
            ['Don\'t give [[up]]! You can do it.', 'give up.'],
            ['Can you turn [[on]] the computer, please?', 'turn on.'],
            ['My uncle [[has|\'s]] worked as a vet for ten years.', 'for → has worked.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 4', tag='Part 4', icon='🎬', title='A young film maker – cloze 6 câu',
        rub='📌 Thử từng đáp án vào chỗ trống, chú ý collocations.',
        text='<p>When Kevin was ten, he (1) ___ his first short film with his mum\'s phone. It was a comedy about his cat. He put it online and was surprised when 5,000 people (2) ___ it. Since then he has (3) ___ more than twenty films. He writes the stories, (4) ___ the camera and edits everything on his laptop. His friends are the actors. Last year one of his films (5) ___ a prize at a young people\'s film festival. Kevin hopes to (6) ___ a famous director one day.</p>',
        qs=[
            ['(1)', ['made', 'did', 'had'], 0, 'make a film.'],
            ['(2)', ['looked', 'watched', 'saw at'], 1, 'watched it.'],
            ['(3)', ['done', 'made', 'had'], 1, 'made films.'],
            ['(4)', ['uses', 'plays', 'does'], 0, 'use the camera.'],
            ['(5)', ['won', 'got up', 'earned'], 0, 'won a prize.'],
            ['(6)', ['become', 'get', 'turn'], 0, 'become a director.'],
        ],
    ),
    dict=dict(
        short='Listening Part 3', title='Listening Part 3 – Choosing a film',
        segs=[
            [['Girl', 'Shall we watch a film tonight?'], ['Boy', 'Sure. What about a [[comedy]]?'],
             ['Girl', 'I\'d prefer something [[scary]].'], ['Boy', 'No way! I can\'t sleep after scary films.']],
            [['Girl', 'OK, what about the new [[cartoon]]? My favourite [[actor]] does one of the voices.'],
             ['Boy', 'Great. I\'ll [[download]] it now. Don\'t forget to turn [[off]] your phone!']],
        ],
    ),
))

BLOCKS.append(dict(
    days='25-26', title='Ôn Part 5 + Writing Part 6–7', pages='Practice Tests Plus / Succeed – phần tương ứng',
    sub='Open cloze · email & picture story · pronouns (F12) · who / which / where (F11) · auxiliaries (F2, F3) · linkers (F8)',
    vtopic='families, homes & clothes',
    vocab=[
        ['flat', 'noun', 'a home on one floor of a building', 'căn hộ', 'We live in a flat on the 5th floor.', 'Home'],
        ['balcony', 'noun', 'a small area outside a window above the ground', 'ban công', 'We have plants on our balcony.', 'Home'],
        ['neighbour', 'noun', 'a person who lives near you', 'hàng xóm', 'Our neighbours are friendly.', 'Home'],
        ['relative', 'noun', 'a person in your family', 'người thân', 'All my relatives came to the wedding.', 'Family'],
        ['twin', 'noun', 'one of two children born at the same time', 'sinh đôi', 'My twin brother looks like me.', 'Family'],
        ['jacket', 'noun', 'a short coat', 'áo khoác', 'Take a jacket – it\'s cold.', 'Clothes'],
        ['trainers', 'noun', 'shoes for sport', 'giày thể thao', 'I need new trainers.', 'Clothes'],
        ['fashionable', 'adjective', 'popular at the moment', 'hợp thời trang', 'These jeans are fashionable.', 'Clothes'],
        ['try on', 'phrasal verb', 'to put on clothes to see if they fit', 'mặc thử', 'Can I try on this dress?', 'Clothes'],
        ['size', 'noun', 'how big something is', 'cỡ', 'Do you have a bigger size?', 'Clothes'],
    ],
    gram=dict(
        name='Pronouns (F12) · relatives (F11) · auxiliaries (F2, F3)', short='Pronouns · relatives · auxiliaries',
        card='<p>📌 Open cloze hay cần: <b>đại từ</b> (it, them, her) · <b>giới từ</b> (in, on, at, for) · <b>trợ động từ</b> (do, did, have, are) · <b>who / which / where</b> · <b>a / the</b></p>',
        mcq=[
            ['These trainers are too small. Can I try ___ a bigger size?', ['on', 'in', 'at'], 0, 'try on.'],
            ['My neighbour, ___ is a doctor, helped me.', ['which', 'who', 'where'], 1, 'Người.'],
            ['I love my jacket. My aunt gave ___ to me.', ['them', 'it', 'its'], 1, 'jacket → it.'],
            ['___ your twin brother like football?', ['Is', 'Does', 'Has'], 1, 'Does + V0.'],
            ['This is the flat ___ I grew up.', ['which', 'where', 'who'], 1, 'Nơi.'],
            ['My relatives are visiting ___ next week.', ['we', 'us', 'our'], 1, 'Tân ngữ.'],
        ],
        grub='Điền <b>1 từ</b>.', grub_en='Write ONE word.',
        gap=[
            ['We have a small balcony [[where]] we grow tomatoes.', 'Nơi.'],
            ['[[Have]] you ever met my twin sister?', 'Have + V3.'],
            ['Those jeans are fashionable. Where did you buy [[them]]?', 'jeans → them.'],
            ['What [[size]] are you? – Medium.', 'size.'],
            ['My cousin, [[who]] lives in Da Nang, is coming to stay.', 'Người.'],
        ],
    ),
    read=dict(
        kind='write', short='Writing Part 7 – Story', tag='Part 7', icon='🖼️', title='Picture story – The new jacket (35+ từ)',
        rub='✍️ Viết câu chuyện theo 3 tranh, <b>35+ từ</b>, quá khứ đơn + từ nối.',
        write=dict(
            min=35,
            task='<p><b>Look at the three pictures. Write the story shown in the pictures.</b></p><ol><li>🛍️ Minh and his mum are in a clothes shop. Minh is trying on a red jacket.</li><li>🌧️ On the way home it starts to rain heavily.</li><li>😊 Minh wears his new jacket and stays dry. His mum is wet and laughing.</li></ol><p>Write <b>35 words or more</b>.</p>',
            check=['Tả đủ 3 tranh', 'Quá khứ đơn: went, tried on, started, wore…', 'Từ nối: Then, Suddenly, In the end', '35+ từ'],
            model='<p>Last Saturday Minh and his mum went to a clothes shop. Minh tried on a red jacket and he loved it, so Mum bought it. On the way home, it suddenly started to rain. Minh put on his new jacket and stayed dry, but Mum got very wet. They both laughed!</p><p><i>(53 từ)</i></p>',
        ),
    ),
    dict=dict(
        short='Listening Part 5', title='Listening Part 5 – Family presents',
        segs=[
            [['Girl', 'What are you buying for your family, Tom?'], ['Tom', 'A [[jacket]] for my dad – he wants a [[fashionable]] one.']],
            [['Girl', 'And for your twin sister?'], ['Tom', 'New [[trainers]]. I need to check her [[size]] first.']],
            [['Girl', 'What about your neighbours?'], ['Tom', 'I\'ll give them some plants for their [[balcony]].']],
        ],
    ),
))

BLOCKS.append(dict(
    days='27', title='Tổng ôn trước mock 3', pages='Ôn toàn bộ',
    sub='Ôn chiến thuật 12 dạng bài + lỗi sai từ mock test 1–2',
    vtopic='ôn tập cả khóa C3',
    vocab=[
        ['journey', 'noun', 'travelling from one place to another', 'chuyến đi', 'Have a good journey!', 'Review'],
        ['forecast', 'noun', 'what the weather will be', 'dự báo', 'Check the forecast.', 'Review'],
        ['programmer', 'noun', 'a person who writes computer programs', 'lập trình viên', 'I want to be a programmer.', 'Review'],
        ['fashionable', 'adjective', 'popular at the moment', 'hợp thời trang', 'Her bag is fashionable.', 'Review'],
        ['neighbour', 'noun', 'a person who lives near you', 'hàng xóm', 'Say hello to the neighbours.', 'Review'],
        ['recommend', 'verb', 'to say something is good', 'gợi ý', 'I recommend this film.', 'Review'],
        ['delay', 'noun', 'when something is late', 'sự chậm trễ', 'Sorry for the delay.', 'Review'],
        ['comfortable', 'adjective', 'nice to wear or sit in', 'thoải mái', 'My bed is comfortable.', 'Review'],
        ['take part in', 'phrasal verb', 'to join an activity', 'tham gia', 'Take part in the quiz!', 'Review'],
        ['scary', 'adjective', 'making you afraid', 'đáng sợ', 'That was scary!', 'Review'],
    ],
    gram=dict(
        name='Tổng ôn ngữ pháp C3 (F1–F23)', short='Tổng ôn ngữ pháp',
        card='<p>📌 Modals (F6) · There is/are (F5) · Present simple / continuous (F14) · Past simple (F17) · Present perfect (F2③) · Future (F20) · Comparatives (F7) · Relatives (F11) · to V / V-ing (F6, F9) · -ed/-ing (F19)</p>',
        mcq=[
            ['I ___ my homework yet.', ['didn\'t finish', 'haven\'t finished', 'don\'t finish'], 1, 'yet → hiện tại hoàn thành.'],
            ['This is ___ film I\'ve ever seen.', ['the scariest', 'scarier', 'more scary'], 0, 'So sánh nhất.'],
            ['She decided ___ a programmer.', ['becoming', 'to become', 'become'], 1, 'decide to V0.'],
            ['Look! The bus ___.', ['comes', 'is coming', 'came'], 1, 'Đang xảy ra.'],
            ['You ___ wear a uniform. It\'s the rule.', ['must', 'mustn\'t', 'don\'t have to'], 0, 'Bắt buộc.'],
            ['I\'m ___ in technology.', ['interesting', 'interested', 'interest'], 1, 'Người → -ed.'],
            ['The town ___ I was born is small.', ['which', 'where', 'who'], 1, 'Nơi.'],
            ['We ___ to Da Lat last December.', ['have gone', 'went', 'go'], 1, 'last December.'],
        ],
        grub='Viết dạng đúng.', grub_en='Write the correct form.',
        gap=[
            ['I\'m looking forward to [[meeting]] (meet) you.', 'to + V-ing.'],
            ['She [[has|\'s]] lived here since 2018.', 'since.'],
            ['My phone is [[newer]] (new) than yours.', '-er.'],
            ['They [[didn\'t|did not]] (not / take) part in the race.', 'didn\'t + V0.'],
            ['It [[will]] probably be sunny tomorrow.', 'Dự đoán.'],
        ],
    ),
    read=dict(
        kind='open', short='Reading Part 5', tag='Part 5', icon='✉️', title='Email from Joe – open cloze 6 chỗ trống',
        rub='📌 Chỉ viết <b>1 từ</b>. Kiểm tra chính tả.',
        text='<p>Hi Linh,</p><p>Thanks [[for]] your email. I\'m glad you enjoyed your trip to Hanoi. I\'ve never been [[there]], but I\'d love to go one day. '
             'Guess what? I\'ve started a coding club at school! We meet [[every]] Thursday after school. So far we have made two simple games. Next month we [[are|\'re]] taking part in a competition. '
             'What [[about]] you? Have you joined [[any]] new clubs this year?</p><p>Write soon,<br>Joe</p>',
        ex='<b>Đáp án:</b> (1) for – thanks for · (2) there – to Hanoi · (3) every – every Thursday · (4) are – kế hoạch · (5) about – What about you? · (6) any – câu hỏi.',
    ),
    dict=dict(
        short='Review', title='Dictation ôn tập – My plans for the summer',
        segs=[
            [['Narrator', 'This summer I\'m [[going]] to visit my relatives in Hue. The [[journey]] takes about twelve hours by train.'],
             ['Narrator', 'I\'ve [[never]] travelled alone before, so I\'m a bit nervous.']],
            [['Narrator', 'My cousin, [[who]] is a programmer, is going to teach me to make an [[app]].'],
             ['Narrator', 'I think it [[will]] be the best summer ever!']],
        ],
    ),
))
