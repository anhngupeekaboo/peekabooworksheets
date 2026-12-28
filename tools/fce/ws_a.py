"""FCE A: nội dung bài tập online theo cụm 2 Day (bài 2–5). Bài 1 Flashcards lấy thẻ từ data_a1.py / data_a2.py.
Mỗi cụm: defs (định nghĩa tiếng Anh cho Matching) · pv (Phrasal verbs) · wf (Word formation, Part 3) · kwt (Key word transformations, Part 4).
Câu hỏi tự soạn theo từ, phrasal verbs, họ từ và mẫu Part 4 của chính 2 buổi đó trong lesson plan. Dựng trang: tools/fce/build_ws.py"""

RUB3 = 'Use the word given in capitals to form a word that fits in the gap.'
RUB4 = ('Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. '
        'Do not change the word given. You must use between two and five words, including the word given.')

BLOCKS = [
    dict(
        days=(1, 2),
        title='Unit 1 – My community',
        pages='Compact First for Schools · Unit 1 · SB trang 6–9',
        sub='Celebrations, friends and free time · phrasal verbs · word formation ① ② · Part 4: present perfect ⇄ past simple, comparisons',
        vtopic='celebrations, community, friends and free time',
        defs={
            # Day 1
            'celebrate': 'to do something special and enjoyable because of an important day or event',
            'tradition': 'a custom or way of doing something that has existed for a long time',
            'community': 'all the people who live in the same area',
            'distinguish': 'to see or understand the difference between two things or people',
            'enhance': 'to improve the quality or value of something',
            'expose': 'to show something that is usually hidden, or to tell people the truth about something bad',
            'highlight': 'to make people notice something by giving it special attention',
            'consist': 'to be made of particular parts, things or people (+ of)',
            'contribute': 'to give money, time or ideas in order to help achieve something',
            'involved': 'being part of an activity or group, or connected with it',
            'participate': 'to take part in an activity or event',
            'significant': 'large or important enough to be noticed',
            'function': 'the purpose that something has, or the job that it does',
            'support': 'to help or encourage someone, or to agree with an idea',
            'achievement': 'something good that you succeed in doing, usually by working hard',
            # Day 2
            'energetic': 'very active and full of energy',
            'informal': 'relaxed and friendly, suitable for friends and family rather than official situations',
            'formal': 'serious and correct, suitable for official or important occasions',
            'crowded': 'full of people',
            'concentrate': 'to give all your attention to what you are doing',
            'countryside': 'land outside towns and cities, with fields, woods and farms',
            'in the shade': 'in a place where direct sunlight does not reach',
            'in the distance': 'far away, but you can still see or hear it',
            'a quiet spot': 'a small peaceful place without much noise or many people',
            'advantage': 'something good about a situation that helps you',
            'thrilling': 'extremely exciting',
            'make a comparison': 'to look at how two things are similar or different',
            'at least': 'not less than a particular number or amount',
            'demanding': 'needing a lot of time, effort or skill',
            'enjoyable': 'giving you pleasure',
        },
        pv=dict(
            mcq=[
                ['Nobody in the class knew what “UN” ___ until the teacher explained it.', ['points out', 'stands for', 'makes up'], 1,
                 '<b>stand for</b> = là viết tắt của.', 'stand for'],
                ['More than two hundred people ___ at the street festival, far more than we expected.', ['turned up', 'took up', 'carried out'], 0,
                 '<b>turn up</b> = xuất hiện, đến.', 'turn up'],
                ['It was too late to drive home, so we ___ at my aunt’s house.', ['got back', 'went on', 'stayed over'], 2,
                 '<b>stay over</b> = ngủ lại qua đêm.', 'stay over'],
                ['Girls ___ more than half of the students in our drama club.', ['find out', 'make up', 'stand for'], 1,
                 '<b>make up</b> = tạo thành, chiếm (một phần).', 'make up'],
                ['I’ve decided to ___ photography, so I’m saving up for a camera.', ['turn up', 'cheer up', 'take up'], 2,
                 '<b>take up</b> = bắt đầu (một sở thích, môn thể thao).', 'take up'],
                ['My brother isn’t really ___ team sports; he prefers running on his own.', ['into', 'onto', 'up to'], 0,
                 '<b>be into</b> = rất thích, mê.', 'be into'],
                ['Do you ___ your cousins, or do you argue a lot?', ['meet up with', 'look forward to', 'get on with'], 2,
                 '<b>get on with</b> = hòa hợp với.', 'get on with'],
                ['There’s a huge crowd in the main square. What’s ___?', ['carrying out', 'going on', 'pointing out'], 1,
                 '<b>go on</b> = diễn ra.', 'go on'],
            ],
            box=['carry out', 'cheer up', 'find out', 'get back', 'look forward to', 'meet up with', 'point out'],
            gap=[
                ['Our class [[carried out]] a survey about how teenagers celebrate New Year.', '<b>carry out</b> a survey = tiến hành khảo sát; quá khứ → carried out.'],
                ['We didn’t [[get back]] from the fireworks until one o’clock in the morning.', '<b>get back</b> = trở về; sau didn’t → V0.'],
                ['I’ve just [[found out]] that International Youth Day is on 12 August.', '<b>find out</b> = biết được; have just + V3 → found out.'],
                ['The guide [[pointed out]] the oldest building in the town.', '<b>point out</b> = chỉ ra; quá khứ → pointed out.'],
                ['Let’s [[meet up with]] Hana and Minh at the café after school.', '<b>meet up with</b> = gặp gỡ (ai đó); sau Let’s → V0.'],
                ['I’m really [[looking forward to]] seeing my grandparents at New Year.', '<b>look forward to</b> + V-ing = mong chờ; am + V-ing → looking forward to.'],
                ['Tom was upset about his test result, but he soon [[cheered up]] when we took him to the cinema.', '<b>cheer up</b> = vui lên; quá khứ → cheered up.'],
            ],
        ),
        wf=dict(
            name='Word formation ① ② – Reading and Use of English Part 3 (F24, F25 – FCE A)',
            short='Word formation – Part 3 (F24, F25 – FCE A)',
            card=('<p>📌 <b>F24 · 4 questions before the gap:</b> ① Word class: noun, verb, adjective or adverb? ② Singular or plural? '
                  '③ Positive or negative? ④ Verb form: tense, -ing or -ed?</p>'
                  '<p>📌 <b>F25 · Noun suffixes:</b> -tion / -sion · -ment · -ness · -ity · -ance / -ence · -ship · -th; '
                  'people: -er / -or · -ist · -ant · -ian</p>'
                  '<p>celebrate → <b>celebration</b> · achieve → <b>achievement</b> · significant → <b>significance</b> · participate → <b>participant</b></p>'),
            mcq=[
                ['Chess is a game that needs a lot of ___.', ['concentrate', 'concentration', 'concentrated'], 1,
                 '① a lot of + danh từ → <b>concentration</b>.'],
                ['Please talk ___ in the library; other people are studying.', ['quiet', 'quietness', 'quietly'], 2,
                 '① Bổ nghĩa cho động từ talk → trạng từ <b>quietly</b>.'],
                ['Thousands of ___ travelled to the capital to watch the final.', ['supporters', 'support', 'supporter'], 0,
                 '① Danh từ chỉ người (-er) · ② sau Thousands of → số nhiều: <b>supporters</b>.'],
                ['The main ___ of living in the countryside is that there are very few buses.', ['advantage', 'advantageous', 'disadvantage'], 2,
                 '③ Ít xe buýt là điểm bất lợi → nghĩa phủ định: <b>disadvantage</b>.'],
                ['We were ___ when we heard that we had won the competition.', ['thrilled', 'thrilling', 'thrill'], 0,
                 '④ Cảm xúc của người → -ed: <b>thrilled</b> (thrilling tả sự việc).'],
                ['The two brothers look so similar that it is hard to see any ___ between them.', ['distinguish', 'distinction', 'distinct'], 1,
                 '① any + danh từ → <b>distinction</b> (-tion).'],
                ['She is one of the most ___ players in the team and never stops running.', ['energy', 'energetically', 'energetic'], 2,
                 '① the most + tính từ + danh từ → <b>energetic</b>.'],
                ['Too much ___ to the sun can damage your skin.', ['expose', 'exposure', 'exposed'], 1,
                 '① Too much + danh từ → <b>exposure</b>.'],
            ],
            title='A day for the whole community',
            text=('<p>Every summer our town holds a street festival. It began as a small [[celebration]]{CELEBRATE} of local food, '
                  'but it has become one of the most [[enjoyable]]{ENJOY} events of the year. [[Traditionally]]{TRADITION}, the day starts '
                  'with a parade through the town centre, and there are usually over two hundred [[participants]]{PARTICIPATE}. '
                  'Local shops make a financial [[contribution]]{CONTRIBUTE}, and the [[involvement]]{INVOLVE} of young people has grown '
                  '[[significantly]]{SIGNIFICANT} in recent years. For a town of our size, the festival is a real [[achievement]]{ACHIEVE}: '
                  'it shows what people can do when they work together.</p>'),
            ex=['<b>celebration</b>: a small + danh từ số ít (-tion).', '<b>enjoyable</b>: the most + tính từ.',
                '<b>Traditionally</b>: trạng từ đứng đầu câu, trước dấu phẩy.', '<b>participants</b>: người tham gia, sau two hundred → số nhiều.',
                '<b>contribution</b>: a financial + danh từ (-tion).', '<b>involvement</b>: the + danh từ + of (-ment).',
                '<b>significantly</b>: bổ nghĩa cho has grown → trạng từ.', '<b>achievement</b>: a real + danh từ (-ment).'],
        ),
        kwt=dict(
            name='Key word transformations – Reading and Use of English Part 4 (F29, F2, F7 – FCE A)',
            short='Key word transformations – Part 4 (F29 – FCE A)',
            card=('<p>📌 <b>F29 · The 2–5 word rule:</b> keep the key word unchanged · write 2–5 words (a contraction counts as 2) · '
                  'check meaning, tense, number of words</p>'
                  '<p>📌 <b>F2 · Present perfect ⇄ past simple:</b> haven’t + V3 + for / since ⇄ last + V2 … ago · '
                  'It’s + period + since + V2 · It’s the first time + have V3</p>'
                  '<p>📌 <b>F7 · Comparisons:</b> far / much / a lot + comparative · not as / so + adj + as · less + adj + than</p>'
                  '<p>I last saw Mia a month ago. <b>FOR</b> → I <b>haven’t seen Mia for</b> a month.</p>'),
            mcq=[
                ['The last time we met was in June.<br><b class="kk">SINCE</b><br>We ___ June.',
                 ['didn’t meet since', 'haven’t met since', 'haven’t been meeting from'], 1,
                 'The last time + V2 → <b>haven’t + V3 … since</b> (4 từ: have, not, met, since).'],
                ['I have never eaten sushi before.<br><b class="kk">FIRST</b><br>This is the ___ eaten sushi.',
                 ['first time I have', 'first time I ate', 'first time that I am'], 0,
                 'It’s the first time + <b>have V3</b>.'],
                ['The film was more exciting than the book.<br><b class="kk">AS</b><br>The book was ___ the film.',
                 ['as exciting than', 'not more exciting as', 'not as exciting as'], 2,
                 'A more … than B → B <b>not as … as</b> A.'],
                ['My brother is a much faster runner than I am.<br><b class="kk">FAR</b><br>My brother runs ___ I do.',
                 ['far more fast than', 'far faster than', 'far fastest than'], 1,
                 '<b>far + comparative + than</b>: far faster than.'],
            ],
            items=[
                ['We moved here three years ago.', 'LIVED', 'We [[have lived here for]] three years.',
                 'moved … three years ago → <b>have lived</b> … <b>for</b> three years.'],
                ['The last time I saw them was at New Year.', 'SEEN', 'I [[have not seen them since|haven’t seen them since]] New Year.',
                 'The last time + V2 → <b>haven’t + V3 … since</b>. haven’t = 2 từ, tổng cộng 5 từ.'],
                ['It’s ages since our team won.', 'FOR', 'Our team [[has not won for|hasn’t won for]] ages.',
                 'It’s ages since + V2 → <b>hasn’t + V3 … for</b> ages.'],
                ['I have never been to such a crowded beach.', 'EVER', 'This is the most [[crowded beach I have ever|crowded beach I’ve ever]] been to.',
                 'have never been to such a … → the most + adj + N + <b>I have ever</b> been to.'],
                ['I didn’t expect the test to be so demanding.', 'MORE',
                 'The test was [[more demanding than|much more demanding than|far more demanding than]] I expected.',
                 'didn’t expect … so demanding → <b>more demanding than</b> I expected.'],
                ['The city is much more crowded than the countryside.', 'FAR', 'The countryside is [[far less crowded than]] the city.',
                 'A much more … than B → B <b>far less … than</b> A.'],
            ],
        ),
    ),
]
