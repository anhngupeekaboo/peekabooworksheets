"""Ngữ pháp thêm và ngữ pháp nhắc lại (Đợt 3).
MINI: khối 5 phút (bảng công thức + 10 câu) đặt đầu trang Speaking hoặc Writing của buổi đó.
BOX: thêm một ô công thức (10 câu) vào trang Grammar có sẵn của buổi đó.
Câu hỏi viết mới, không trùng bài nào khác."""

MINI = {
 20: dict(page='speak', title='Grammar for stories: past continuous', sub='past continuous for stories',
    tip='In a Part 2 story, the past continuous sets the scene: what was happening when something important happened?',
    rows=[('Past continuous', 'was / were + V-ing', 'At six o’clock, I **was walking** home.'),
          ('A long action and a short action', 'S + was / were + V-ing + when + S + past simple', 'I **was cooking** when the phone **rang**.'),
          ('Two long actions', 'While + S + was / were + V-ing, S + was / were + V-ing', '**While** I **was studying**, my brother **was playing** games.')],
    qs=[('I [[was walking]] (walk) to school when it started to rain.', 'Hành động đang diễn ra thì có việc khác chen vào: was + V-ing.'),
        ('My friends [[were waiting]] (wait) for me at the bus stop.', 'friends là số nhiều: were + V-ing.'),
        ('I was doing my homework when my laptop ___.', 'stopped|was stopping|stops', 'Hành động ngắn chen vào: quá khứ đơn.'),
        ('While my mother was cooking, I ___ the table.', 'was laying|am laying|lay down', 'Hai hành động dài cùng lúc: cả hai dùng was / were + V-ing.'),
        ('What ___ at eight o’clock last night?', 'were you doing|did you doing|you were doing', 'Câu hỏi: were + you + V-ing.'),
        ("It [[was not raining|wasn’t raining|wasn't raining]] (not / rain) when we left the house.", 'Phủ định: was not + V-ing.'),
        ('I ___ my keys while I was running for the bus.', 'dropped|was dropping|drop', 'Hành động ngắn: quá khứ đơn.'),
        ('Which sentence sets the scene for a story?', 'It was getting dark, and everybody was hurrying home.|It gets dark, and everybody hurries home.|It got dark, and then everybody hurried home.', 'Mở đầu câu chuyện bằng quá khứ tiếp diễn để tả khung cảnh.'),
        ('~I was looking for my phone when it rang.', 'was + V-ing + when + quá khứ đơn.'),
        ('~While we were waiting, the lights went out.', 'While + was / were + V-ing, rồi tới quá khứ đơn.')]),
 40: dict(page='speak', title='Grammar flashback: present perfect', sub='flashback: present perfect',
    tip='When you compare the past with now, the present perfect links them: reading has changed, books have become cheaper.',
    rows=[('Form', 'have / has + V3', 'Reading **has changed** a lot.'),
          ('for and since', 'for + how long · since + starting time', 'I **have read** comics **since** I was six.'),
          ('Present perfect or past simple?', 'time not finished: have + V3 · finished time: V2', 'I **have read** three books this month. I **read** two last month.')],
    qs=[('People [[have read]] (read) newspapers for more than 300 years.', 'for + khoảng thời gian và vẫn còn tiếp tục: have + V3.'),
        ('My grandfather ___ a library card since 1975.', 'has had|had|have', 'since + mốc thời gian: has + V3.'),
        ('I ___ my first comic when I was seven.', 'bought|have bought|has bought', 'Thời điểm đã kết thúc (when I was seven): quá khứ đơn.'),
        ('Online courses [[have become]] (become) very popular in the last ten years.', 'in the last ten years: hiện tại hoàn thành.'),
        ('She has not finished the novel ___.', 'yet|already|ago', 'yet đứng cuối câu phủ định.'),
        ('Which sentence is correct?', 'I have known my best friend for five years.|I know my best friend for five years.|I have known my best friend since five years.', 'for + khoảng thời gian · since + mốc thời gian.'),
        ('How many books ___ this year?', 'have you read|you have read|do you read', 'this year chưa kết thúc: have + S + V3.'),
        ('The way we read ___ a lot since phones arrived.', 'has changed|changed|is changing', 'since + mốc thời gian: has + V3.'),
        ('~I have never read a book in one day.', 'never đứng giữa have và V3.'),
        ('~Reading has become easier since I got glasses.', 'has + V3 + since + mốc thời gian.')]),
 45: dict(page='speak', title='Grammar flashback: comparatives and superlatives', sub='flashback: comparing',
    tip='In Part 3, compare two things in every answer: then and now, tourists and local people, cities and villages.',
    rows=[('Comparative', 'short adjective + -er than · more + long adjective + than', 'Hostels are **cheaper than** hotels.'),
          ('Superlative', 'the + short adjective + -est · the most + long adjective', 'It was **the most relaxing** holiday of my life.'),
          ('not as … as · much, far, a bit', 'A is not as + adjective + as B · much / far / a bit + comparative', 'A tent is **not as comfortable as** a hotel, but it is **much cheaper**.')],
    qs=[('Travelling by train is [[more relaxing]] (relaxing) than driving.', 'Tính từ dài: more + adj + than.'),
        ('August is the ___ month of the year in our town.', 'busiest|busier|most busy', 'busy: busier, the busiest.'),
        ('The beach is ___ crowded in winter than in summer.', 'less|least|fewer', 'less + tính từ + than: ít … hơn.'),
        ('A home stay is not as expensive ___ a hotel.', 'as|than|like', 'not as … as.'),
        ('This is [[the best]] (good) restaurant in the old town.', 'good: better, the best.'),
        ('Which sentence is correct?', 'The island is much quieter than the city.|The island is more quieter than the city.|The island is much quiet than the city.', 'much + so sánh hơn. Không dùng more với quieter.'),
        ('Flights are ___ than they were twenty years ago.', 'cheaper|cheapest|more cheap', 'So sánh hai thời điểm: cheaper than.'),
        ('It was the ___ journey I have ever made: thirty hours on a bus.', 'worst|worse|baddest', 'bad: worse, the worst.'),
        ('~Local food is cheaper and tastier than hotel food.', 'Hai tính từ ngắn: -er and -er than.'),
        ('~The more tourists come, the busier the town gets.', 'The more …, the + so sánh hơn: càng … càng …')]),
 56: dict(page='write', title='Grammar: first and second conditional', sub='first and second conditional',
    tip='The first conditional is for things that can really happen. Use the second conditional in your opinion to imagine a different situation.',
    rows=[('First conditional: possible', 'If + present simple, will / can + V', '**If** the city **builds** more flats, rents **will fall**.'),
          ('Second conditional: imagine', 'If + past simple, would / could + V', '**If** I **had** a garden, I **would grow** vegetables.'),
          ('Advice and opinions', 'If I were you, I would + V · It would be better if + past simple', '**If I were** the mayor, I **would keep** the old market.')],
    qs=[('If I [[had]] (have) more money, I would buy a house by the sea.', 'Tưởng tượng, không có thật ở hiện tại: If + quá khứ đơn.'),
        ('If the council closes the library, many students ___ nowhere to study.', 'will have|would have|had', 'Việc có thể xảy ra thật: loại 1, will + V.'),
        ('If I lived in a tree house, I ___ to school by rope.', 'would go|will go|went', 'Loại 2: would + V.'),
        ('If I ___ you, I would paint the room white.', 'were|am|will be', 'If I were you: lời khuyên.'),
        ('Which sentence is about an imaginary situation?', 'If we had a bigger flat, I would have my own room.|If we move to a bigger flat, I will have my own room.|When we move to a bigger flat, I have my own room.', 'Loại 2 nói điều không có thật ở hiện tại.'),
        ('What [[would]] you change if you were the architect of your school?', 'Câu hỏi loại 2: would + S + V.'),
        ('If everybody ___ in tall buildings, cities would need less land.', 'lived|lives|will live', 'Loại 2: If + quá khứ đơn.'),
        ('It rains a lot here. If you ___ a flat roof, water will stay on it.', 'build|built|would build', 'Việc có thể xảy ra thật: loại 1, If + hiện tại đơn.'),
        ('~If I were the mayor, I would protect old buildings.', 'If I were …, I would + V.'),
        ('~If we had a garden, we could grow our own food.', 'could + V: làm được nếu điều đó có thật.')]),
}

BOX = {
 30: (' · will and going to',
      ('will or going to?', 'will + V = decide now, promise, I think … · be going to + V = a plan, or you can see it coming',
       'I’m tired. I think I **will go** to bed. · I **am going to visit** my aunt on Sunday. I have the ticket.', 'After “if”, use the present simple, never “will”',
       [('Look at those dark clouds! It ___ rain.', 'is going to|will to|goes to', 'Thấy dấu hiệu ngay trước mắt: be going to.'),
        ('“The phone is ringing.” “OK, I ___ answer it.”', 'will|am going|going to', 'Quyết định ngay lúc nói: will.'),
        ("I have bought a new diary. I [[am going to|’m going to|'m going to]] plan every day of next week.", 'Đã có kế hoạch từ trước: be going to.'),
        ('I promise I [[will]] help you with your project tomorrow.', 'Lời hứa: will.'),
        ('I think people ___ live longer in the future.', 'will|are going|going to', 'Dự đoán theo ý kiến riêng (I think): will.'),
        ('My sister has decided. She ___ study psychology next year.', 'is going to|will to|goes', 'Dự định đã quyết: be going to.'),
        ('Which sentence is correct?', 'If I feel better tomorrow, I will go to school.|If I will feel better tomorrow, I go to school.|If I will feel better tomorrow, I will go to school.', 'Vế if dùng hiện tại đơn, vế chính dùng will.'),
        ('Be careful! You ___ drop those glasses.', 'are going to|will to|going', 'Thấy việc sắp xảy ra: be going to.'),
        ('~I am going to start a new hobby next month.', 'be going to + V: kế hoạch.'),
        ('~I think she will feel better soon.', 'I think + will: dự đoán.')])),
 66: (' · a, an, the',
      ('a, an, the or nothing?', 'a / an = one, the first time · the = we both know which one · nothing = things in general',
       'I had **an** apple and **a** sandwich. **The** apple was sweet. · **Sugar** is bad for your teeth.', 'No “the” for food or people in general: Children need vegetables',
       [('I eat ___ egg every morning.', 'an|a|the', 'egg bắt đầu bằng nguyên âm và nói lần đầu: an.'),
        ('We had soup and a salad. ___ soup was too salty.', 'The|A|An', 'Nhắc lại món đã nói: the.'),
        ('Which sentence talks about vegetables in general?', 'Vegetables are good for you.|The vegetables are good for you.|A vegetables are good for you.', 'Nói chung chung thì không dùng mạo từ.'),
        ('Could you pass me [[the]] salt, please? It is next to your plate.', 'Cả hai đều biết lọ muối nào: the.'),
        ('My brother is [[a]] chef in a hotel.', 'Nghề nghiệp, số ít: a.'),
        ('Which sentence is correct?', 'Too much sugar is bad for your health.|Too much the sugar is bad for your health.|Too much a sugar is bad for your health.', 'sugar không đếm được và nói chung: không dùng mạo từ.'),
        ('It is ___ healthiest dish on the menu.', 'the|a|an', 'So sánh nhất luôn có the.'),
        ('I go to the gym twice ___ week.', 'a|the|an', 'twice a week: hai lần mỗi tuần.'),
        ('~The fruit in this shop is always fresh.', 'the + danh từ đã xác định (in this shop).'),
        ('~An apple a day is good for your health.', 'an + nguyên âm · a day: mỗi ngày.')])),
}

def add(DAYS):
    for d in DAYS:
        m = MINI.get(d['day'])
        if m:
            x = next(x for x in d['cls'] if x.get('boo') == m['page'])
            if not any(b['b'] == 'gram' for b in x['blocks']):
                i = 1 if x['blocks'][0]['b'] == 'pron' else 0
                x['blocks'] = x['blocks'][:i] + [{'b': 'gram', 'title': m['title'], 'tip': m['tip'], 'rows': m['rows'], 'qs': m['qs']}] + x['blocks'][i:]
                x['sub'] += ' · ' + m['sub']
        b = BOX.get(d['day'])
        if b:
            x = next(x for x in d['cls'] if x['t'] == 'page' and x['title'].startswith('Grammar'))
            dr = next(k for k in x['blocks'] if k['b'] == 'drill')
            if all(f[0] != b[1][0] for f in dr['items']):
                dr['items'] = list(dr['items']) + [b[1]]; x['sub'] += b[0]
