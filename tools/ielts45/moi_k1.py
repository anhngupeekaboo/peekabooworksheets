"""Day mới của khóa IELTS 4.0–4.5 (Unit 1–4): 4 buổi luyện đề (p1–p4) và 2 buổi chữa bài thi (c1, c2).
Nội dung viết mới hoàn toàn. Không có từ mới, không có công thức mới: chỉ dùng từ, dạng câu hỏi và công thức đã học tới buổi đó.
t='warm': thẻ ôn các từ đã học (bakhoa lấy nghĩa và tiếng từ trang flashcard gốc) · 'from': dùng lại bài của đề thi thử để chữa · lis / red: bài nghe và bài đọc Extra practice."""
BROOK = {'kind': 'bar', 'title': 'Main reason why people move to Brookfield', 'data': [['Jobs', 36, '💼'], ['Cheaper homes', 28, '🏠'], ['Good schools', 19, '🏫'], ['Beautiful scenery', 10, '🌄'], ['Family', 7, '👪']]}
MIR = {'kind': 'bar', 'title': 'Main job of adults in Mirel', 'data': [['Work with tourists', 42, '🧳'], ['Fishing', 23, '🎣'], ['Shops and market', 16, '🛒'], ['School and health care', 11, '🏫'], ['Online work', 8, '💻']]}

NEW = {}
# ============================================================ p1 · Day 5 · luyện đề Unit 1
NEW['p1'] = dict(
 title='Unit 1 Test practice', en='Unit 1 Test practice', boo='quiz', unit=(1, 'Great places to be'), mins=[6, 20, 24, 20, 20],
 pages='Test practice with the words, question types and formulas of Unit 1 · no new words · bring your Brookfield report',
 path=['The words of Unit 1 · forms, tables and notes · True / False / Not Given · Formulas 1–12',
       'One Listening part · one Reading passage in 20 minutes · a better body paragraph · Speaking Parts 1 and 2 in pairs',
       'Unit 1 Challenge: the 12-formula game and a full report in 20 minutes'],
 book='Finish the pages of WB Unit 1 that you have not done yet', app='Speaking app: Part 2, a quiet place in your town where you like to spend time',
 cls=[
  dict(t='warm', title='Warm-up – Words for today’s test', sub='10 words of Unit 1 that you will meet in today’s test', say='No new words today! Say each word before you turn the card over.',
       words=['historic', 'available', 'affordable', 'locals', 'accommodation', 'cost of living', 'newcomer', 'lively', 'crowded', 'spectacular']),
  dict(t='listen', once=True, group='Listening', title='Listening – Old Town Walks', sub='Test practice · Form completion · 10 questions · listen once',
       say='This is like Part 1 of the test. Read the form for 30 seconds, then listen once.',
       rub='Complete the form. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
       pre=[['The speaker says two numbers for the same gap. Which one do you write?', ['the first one', 'the last one that he agrees on', 'both numbers'], 1, 'Người nói hay đổi ý. Đáp án là con số cuối cùng được xác nhận.'],
            ['Gap 7 – “Start time: ___ a.m.” What do you write?', ['only the time, for example 8.15', 'the time and a.m.', 'the word morning'], 0, 'Đã có a.m. nên chỉ viết giờ.'],
            ['Gap 10 – “an ___”: the missing word starts with …', ['a number', 'a capital letter', 'a vowel sound'], 2, 'Sau an là từ bắt đầu bằng nguyên âm.']],
       form='<h3>Old Town Walks – Booking form</h3><table class="form"><tbody>\n'
            '<tr><th>Surname</th><td>{1}</td></tr><tr><th>Number of people</th><td>{2}</td></tr><tr><th>Staying at</th><td>the {3} Hotel, Church Lane</td></tr><tr><th>Phone number</th><td>{4}</td></tr>\n'
            '<tr><th>Tour</th><td>the {5} Centre Tour</td></tr><tr><th>Day</th><td>{6}</td></tr><tr><th>Start time</th><td>{7} a.m.</td></tr><tr><th>Meeting point</th><td>outside the {8}</td></tr>\n'
            '<tr><th>Price</th><td>£ {9} each</td></tr><tr><th>Bring</th><td>comfortable shoes and an {10}</td></tr></tbody></table>',
       ans=[['Thornley'], ['3', 'three'], ['Bridge'], ['07944 613 088', '07944613088', '07944 613088'], ['Historic'], ['Sunday'], ['9.30', '9:30', 'half past nine'], ['station'], ['9.50', '9.5'], ['umbrella']],
       ex=['Đánh vần T-H-O-R-N-L-E-Y.', 'Ban đầu là bốn người, nhưng chị gái không đi được nên còn <b>three</b>.', 'at the <b>Bridge</b> Hotel, on Church Lane.', 'oh = 0, double four = 44, double eight = 88.',
           'River Tour đã hết chỗ, nên chọn <b>Historic</b> Centre Tour.', 'Tối thứ bảy mới đến nơi, nên đổi sang <b>Sunday</b>.', 'half past nine = <b>9.30</b>.', 'Bảo tàng đang sửa, nên gặp ở ngoài <b>station</b>.',
           'Giá thường là 12, nhóm từ ba người trả <b>9.50</b>.', 'Mang theo <b>umbrella</b> vì thời tiết đổi nhanh.'],
       audio=[['Lucy', 'Good morning, Old Town Walks. Lucy speaking. How can I help you?'], ['Ben', 'Hello. I’d like to book a walking tour for this weekend, please.'],
              ['Lucy', 'Of course. Can I take your surname first?'], ['Ben', 'Yes, it’s Thornley. That’s T, H, O, R, N, L, E, Y.'],
              ['Lucy', 'Thank you, Mr Thornley. And how many people are in your group?'], ['Ben', 'There are four of us. Oh, wait. My sister can’t come now, so it’s three.'],
              ['Lucy', 'Three people. And where are you staying in town?'], ['Ben', 'At the Bridge Hotel, on Church Lane.'],
              ['Lucy', 'Lovely. Can I have a phone number, please?'], ['Ben', 'Sure. It’s oh, seven, nine, double four, six, one, three, oh, double eight.'],
              ['Lucy', 'Great. Now, we have two tours this weekend. The River Tour is very popular, but I’m afraid it’s full. There are still places available on the Historic Centre Tour.'],
              ['Ben', 'That’s fine. We love old buildings.'], ['Lucy', 'Good. It runs on Saturday and on Sunday. Which day would you like?'],
              ['Ben', 'Saturday is better for us. No, sorry, we’re arriving on Saturday evening. Sunday, please.'], ['Lucy', 'Sunday it is. The tour starts at half past nine, and it takes about two hours.'],
              ['Ben', 'And where do we meet? In front of the museum?'], ['Lucy', 'Not this time. They’re repairing the museum, so we meet outside the station.'],
              ['Ben', 'Outside the station. OK. How much does it cost?'], ['Lucy', 'The normal price is 12 pounds each, but for a group of three or more, it’s 9 pounds 50.'],
              ['Ben', 'That’s very affordable.'], ['Lucy', 'One last thing. There’s a lot of walking, so wear comfortable shoes. And please bring an umbrella. The weather here changes quickly.'],
              ['Ben', 'Comfortable shoes and an umbrella. Thank you very much.'], ['Lucy', 'You’re welcome. See you on Sunday.']],
       post='Which answers did you miss: a spelling, a number or a changed answer? Tell your partner.'),
  dict(t='read', timer=20, group='Reading', title='Reading – The village on the lake', sub='Test practice · Note completion, True / False / Not Given · 13 questions · 20 minutes',
       say='One passage, 13 questions, 20 minutes, like in the test. Do the notes first: the answers come in the same order as the text.',
       pre=[['How long can you spend on each question?', ['about 5 minutes', 'about 1 minute 30 seconds', '10 seconds'], 1, '20 phút chia cho 13 câu, khoảng 1 phút rưỡi mỗi câu.'],
            ['“ONE WORD AND/OR A NUMBER”: which answer is wrong?', ['240', '240 houses', 'wooden houses 240'], 2, 'Ba từ là quá giới hạn.'],
            ['The passage says nothing about the statement. You choose …', ['FALSE', 'TRUE', 'NOT GIVEN'], 2, 'Bài không nhắc tới: NOT GIVEN.']],
       ptitle='The village on the lake',
       text='<p>From the hills above Lake Sarin, the village of Mirel looks like a group of boats that never leave. <span class="ev" data-q="1">Its 240 wooden houses stand on tall posts</span> above the water, and narrow bridges connect them. There are no roads here. <span class="ev" data-q="2">People travel by boat</span>, and children learn to row before they learn to ride a bicycle.</p>\n'
            '<p>The first families came here about 300 years ago. <span class="ev" data-q="8">They were fishermen</span> who wanted to live close to their work. Today, <span class="ev" data-q="3">about 1,100 people live in Mirel</span>. Fishing is still important, but it is no longer the main job. <span class="ev" data-q="4">Most locals now work with tourists</span>: they offer accommodation in their homes, cook for visitors or take them around the lake. In summer, the bridges are crowded with people who come for the spectacular view.</p>\n'
            '<p>Daily life is different from life on land. <span class="ev" data-q="5">A lively floating market opens every Thursday</span>, when farmers from the hills bring fruit and vegetables in their boats. The school is in the largest building of the village, and <span class="ev" data-q="6">a yellow boat collects the pupils at 7.30</span> every morning. There is a doctor, a small library and even a football pitch, which <span class="ev" data-q="9">the locals built on a platform in 2010</span>. When the ball falls into the water, the youngest player has to jump in and bring it back.</p>\n'
            '<p>Life in Mirel is quiet, but it is not easy. The houses are small, and everything that people buy must arrive by boat, so <span class="ev" data-q="11">the cost of living is higher than in the towns around the lake</span>. In winter, storms sometimes break the bridges. Many young people leave to study in the city, and <span class="ev" data-q="7">only about half of them return</span>.</p>\n'
            '<p>However, the village is changing. Since 2018, every house has had electricity from the sun, and fast internet arrived two years later. <span class="ev" data-q="12">Some young locals now work online for companies in the capital</span> and stay in the village. “My office has the best view in the country,” says one of them. The locals hope that newcomers will follow, because the village needs young families.</p>',
       qtitle='Questions 1–7', rub='Complete the notes. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.',
       qs='<div class="notes"><h3>Mirel: a village on the lake</h3><p><b>The village</b></p><ul><li>{1} wooden houses on tall posts</li><li>people travel by {2}</li><li>population: about {3}</li></ul>'
          '<p><b>Work and daily life</b></p><ul><li>most locals work with {4}</li><li>floating market: every {5}</li><li>the school boat collects the pupils at {6} a.m.</li></ul>'
          '<p><b>A problem</b></p><ul><li>only about {7} of the young people who leave come back</li></ul></div>'
          '<h3>Questions 8–13</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{8:no} The first people in Mirel were farmers.</p>{8:tf}</div><div class="tfq"><p>{9:no} The village has had a football pitch since 2010.</p>{9:tf}</div>'
          '<div class="tfq"><p>{10:no} The football team of Mirel plays against teams from other villages.</p>{10:tf}</div><div class="tfq"><p>{11:no} Things are cheaper in Mirel than in the towns near the lake.</p>{11:tf}</div>'
          '<div class="tfq"><p>{12:no} Some people in Mirel work for companies in the capital.</p>{12:tf}</div><div class="tfq"><p>{13:no} The number of people in Mirel is growing quickly.</p>{13:tf}</div>',
       ans=[['240'], ['boat'], ['1,100', '1100', '1.100'], ['tourists'], ['Thursday'], ['7.30', '7:30'], ['half'], ['FALSE'], ['TRUE'], ['NOT GIVEN'], ['FALSE'], ['TRUE'], ['NOT GIVEN']],
       ex=['Its <b>240</b> wooden houses stand on tall posts.', 'People travel by <b>boat</b>.', 'about <b>1,100</b> people live in Mirel.', 'Most locals now work with <b>tourists</b>.',
           'A lively floating market opens every <b>Thursday</b>.', 'a yellow boat collects the pupils at <b>7.30</b>.', 'only about <b>half</b> of them return.', 'They were <b>fishermen</b>, không phải nông dân.',
           'the locals built it on a platform in <b>2010</b>.', 'Bài chỉ nói có sân bóng, không nói đội bóng đấu với ai.', 'the cost of living is <b>higher</b>: trái với đề.', 'Some young locals now work online for companies in the capital.',
           'Bài nói làng cần thêm gia đình trẻ, không nói dân số đang tăng nhanh.'],
       post='Would you like to live in Mirel? Give one reason.'),
  dict(t='page', group='Writing Task 1', boo='write', title='Writing Task 1 – A better body paragraph', sub='Correct ten mistakes · rewrite one paragraph of your Brookfield report',
       say='Your teacher has marked your Brookfield report. Today, you make one paragraph better!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'Find and correct · 10 questions', 'r': '🔎 Each sentence has ONE mistake. Look at the chart and correct it.', 'chart': BROOK,
                'qs': [('“36% of people <u>moves</u> to Brookfield for a job.” Correct: [[move]]', 'X% of + danh từ số nhiều: động từ không có s.'),
                       ('“The percentage of people who move for cheaper homes <u>are</u> 28%.” Correct: [[is]]', 'Chủ ngữ là The percentage: động từ số ít.'),
                       ('“Good schools <u>accounts</u> for 19%.” Correct: [[account]]', 'Good schools là số nhiều.'),
                       ('“Family <u>have</u> the lowest percentage, at 7%.” Correct: [[has]]', 'Family ở đây là một hạng mục trên biểu đồ: số ít.'),
                       ('“Jobs account for 36%, which <u>are</u> the highest figure.” Correct: which [[is]]', 'which thay cho con số 36%: số ít.'),
                       ('“Cheaper homes account for 28%, <u>following</u> by good schools at 19%.” Correct: [[followed]]', 'followed by: theo sau là.'),
                       ('“The figure for good schools is 19%, <u>comparing</u> with 10% for beautiful scenery.” Correct: [[compared]]', 'compared with: so với.'),
                       ('“19% is <u>just over</u> a fifth.” Which words are correct?', 'nearly a fifth|exactly a fifth|just over a quarter', '19% thấp hơn 20% một chút: nearly a fifth.'),
                       ('“<u>Overall</u>, jobs account for 36%, followed by cheaper homes at 28%.” This is the first sentence of Body 1. Which beginning is better?', 'Looking first at the most common reasons,|In conclusion,|Overall, it is clear that', 'Overall chỉ dùng cho overview và không đi với số liệu. Thân bài 1 mở bằng Looking first at.'),
                       ('~Family has the lowest percentage, at only 7%.', 'Câu cuối của thân bài 2.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Rewrite one body paragraph', 'chart': BROOK, 'min': 40,
                'task': '<p><b>Open your Brookfield report with your teacher’s comments.</b> Choose the body paragraph with more mistakes and write it again.</p>'
                        '<p><b>No report today?</b> Rewrite this student’s paragraph. It has six mistakes.</p>'
                        '<p><i>Regarding the other reasons, good schools accounts for 19%, while beautiful scenery account for 10%. Family have the lowest percentage, with only 7%, comparing with 36% of the most common reason, jobs.</i></p>',
                'steps': [('My teacher’s comments', 'Copy the two most important comments, or write the six mistakes that you found.', 8), ('My new paragraph', 'Start with **Looking first at** or **Regarding**. Check every number against the chart.', 32)],
                'check': ['I corrected every mistake that my teacher marked', 'Every number is the same as on the chart', 'I used <b>followed by</b> or <b>compared with</b>', 'I checked the <b>s</b> on my verbs'],
                'model': '<p><b>The student’s paragraph without mistakes:</b></p><p>Regarding the other reasons, good schools <b>account</b> for 19%, while beautiful scenery <b>accounts</b> for 10%. Family <b>has</b> the lowest percentage, <b>at</b> only 7%, <b>compared</b> with 36% <b>for</b> the most common reason, jobs.</p>'}]),
  dict(t='page', group='Speaking', boo='speak', title='Speaking – Parts 1 and 2 as in the test', sub='In pairs: examiner and candidate · about 8 minutes each',
       say='One of you is the examiner. The examiner reads the questions and watches the clock. Then change!',
       blocks=[{'b': 'text', 'html': '<h3>Part 1 · 4 minutes</h3><p><b>Your town</b></p><ol class="cues"><li>Is your town a good place for young people?</li><li>Where do you usually go at the weekend in your town?</li><li>Would you like to live in a different town or city one day?</li></ol>'
                                    '<p><b>Getting around</b></p><ol class="cues"><li>How do you usually get to school or work?</li><li>Is public transport good where you live?</li></ol>'},
               {'b': 'text', 'html': '<h3>Part 2 · 3 minutes</h3><p>You have <b>one minute</b> to prepare and <b>one to two minutes</b> to speak.</p><p><b>Describe a quiet place in your town where you like to spend time.</b></p><p>You should say:</p>'
                                    '<ul class="cues"><li>where it is</li><li>when you go there</li><li>what you do there</li></ul><p>and explain why you like this place.</p>'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>The examiner checks</h3><ul class="cues"><li>Part 1: every answer has at least three sentences.</li><li>Part 2: all four points are there, and the talk is longer than one minute.</li><li>The candidate uses at least five words of Unit 1.</li></ul>'
                                    '<h3>After the test</h3><p>Examiner, tell your partner <b>one thing that was good</b> and <b>one thing to do better</b>. Then change roles.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='tick', title='After the test – Same meaning, different words', sub='The question and the text say the same thing in different words · 20 questions',
       say='In the test, the question never uses the same words as the text. Find the pairs from today’s test!',
       blocks=[{'b': 'set', 'tag': 'Practice', 'title': 'Same meaning · 20 questions', 'r': '🔎 Choose or write the words that mean the same.',
                'qs': [('not too expensive for most people = ___', 'affordable|available|crowded', 'affordable: giá phải chăng.'),
                       ('the people who live in a particular place = the [[locals]]', 'locals: người dân địa phương.'),
                       ('full of people = ___', 'crowded|lively|historic', 'crowded: đông đúc.'),
                       ('“People travel by boat.” = There are no ___ in the village.', 'roads|houses|bridges', 'Mọi người đi lại bằng thuyền vì làng không có đường.'),
                       ('“They offer accommodation in their homes.” = Visitors can [[stay]] in their homes.', 'offer accommodation: cho khách ở lại.'),
                       ('“Fishing is no longer the main job.” = In the past, fishing ___ the main job.', 'was|is|will be', 'no longer: không còn nữa. Trước đây thì có.'),
                       ('“Only about half of them return.” = About 50% of them come ___.', 'back|out|up', 'return = come back.'),
                       ('“The cost of living is higher than in the towns around the lake.” = Life in the towns around the lake is ___.', 'cheaper|more expensive|more crowded', 'Ở làng đắt hơn, nghĩa là ở các thị trấn rẻ hơn.'),
                       ('“The River Tour is full.” = There are no places ___ on the River Tour.', 'available|affordable|diverse', 'available: còn chỗ.'),
                       ('half past nine = 9.[[30]]', 'half past = 30 phút.'),
                       ('“It’s 12 pounds each.” Three people pay ___ pounds.', '36|12|24', 'each = mỗi người: 3 × 12 = 36.'),
                       ('a place where you live or stay = [[accommodation]]', 'accommodation: chỗ ở. Danh từ không đếm được, không thêm s.'),
                       ('“The bridges are crowded with visitors in summer.” = In summer, there are ___ people on the bridges.', 'a lot of|very few|no', 'crowded: đông người.'),
                       ('very beautiful and exciting to look at = [[spectacular]]', 'spectacular: ngoạn mục.'),
                       ('“A lively market opens every Thursday.” = The market opens once a ___.', 'week|month|day', 'every Thursday: mỗi tuần một lần.'),
                       ('people who have just arrived in a place = [[newcomers]]', 'newcomer: người mới đến.'),
                       ('“The locals built the football pitch.” = The football pitch was built by people ___ the village.', 'from|without|against', 'the locals = people from the village.'),
                       ('the money that you need for food, a home and other basic things = the cost of [[living]]', 'cost of living: chi phí sinh hoạt.'),
                       ('“Some young locals work online.” = They use the ___ for their work.', 'internet|market|lake', 'work online: làm việc qua mạng.'),
                       ('~Fishing is no longer the main job in the village.', 'no longer = không còn nữa.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing – Jobs in Mirel (introduction, overview and Body 1)', sub='Formulas 1–12 on a new chart · 12 questions · write three paragraphs',
       say='A new chart, the same formulas. Do it like you did in class today: check every number against the chart!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'The formulas on a new chart · 12 questions', 'chart': MIR, 'r': '📊 Look at the chart and answer.',
                'qs': [('The bar chart [[illustrates|shows]] what jobs adults in Mirel do.', 'The bar chart là số ít, động từ có s.'),
                       ('Which sentence is a good overview?', 'Overall, work with tourists is the most common job, while online work is the least common.|Overall, 42% of adults work with tourists and 8% work online.|Overall, the chart has five bars.', 'Overview nêu điểm nổi bật nhất và không có số.'),
                       ('It is also [[clear]] that more people work with tourists than in fishing.', 'It is also clear that + mệnh đề.'),
                       ('Looking first [[at]] the most common jobs, work with tourists accounts for 42%.', 'Looking first at + danh từ.'),
                       ('Work with tourists [[accounts]] for 42%, which is the highest figure. (account)', 'Work là số ít: accounts for.'),
                       ('Work with tourists accounts for 42%, ___ by fishing at 23%.', 'followed|following|follow', 'followed by + danh từ: theo sau là.'),
                       ('[[Regarding]] the other jobs, shops and the market account for 16%.', 'Regarding + danh từ: về phần.'),
                       ('The figure ___ fishing is 23%.', 'for|of|in', 'The figure for + danh từ.'),
                       ('The figure for fishing is 23%, [[compared]] with 8% for online work.', 'compared with: so với.'),
                       ('23% is ___.', 'nearly a quarter|just over a third|exactly a fifth', '25% là một phần tư. 23% là gần một phần tư.'),
                       ('Only 8% of adults work online, which is the ___ figure.', 'lowest|highest|most', 'Số nhỏ nhất: the lowest figure.'),
                       ('~Online work is the least common job in the village.', 'the least common: ít phổ biến nhất.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write the introduction, the overview and Body 1', 'min': 80, 'chart': MIR,
                'task': '<p>The bar chart below shows the percentage of adults in the village of Mirel who do each kind of job.</p><p>Write the introduction, the overview and Body 1.</p>',
                'steps': [['Introduction', '**The bar chart illustrates** what …', 15], ['Overview', '**Overall,** … **while** … · **It is also clear that** … (no numbers)', 30],
                          ['Body 1', 'The two most common jobs: **Looking first at** … **accounts for** … **followed by** …', 35]],
                'check': ['The introduction says the task in new words', 'No numbers in the overview', 'Body 1 starts with <b>Looking first at</b>', 'Every number is the same as on the chart'],
                'model': '<p>The bar chart illustrates what jobs adults in the village of Mirel do.</p><p>Overall, work with tourists is the most common job in the village, while online work is the least common. It is also clear that more people work with tourists than in fishing.</p>'
                         '<p>Looking first at the most common jobs, work with tourists accounts for 42%, which is the highest figure, followed by fishing at 23%.</p>'}]),
  dict(t='dict', title='A village on the lake', segs=[[['Lucy', 'The houses of the village stand above the [[water]].']], [['Lucy', 'The [[locals]] travel by boat.']],
                                                      [['Lucy', 'There is a [[lively]] market every [[Thursday]].']], [['Lucy', 'In summer, the bridges are [[crowded]] with visitors.']],
                                                      [['Lucy', 'The view of the lake is [[spectacular]].']], [['Lucy', 'However, the [[cost]] of living is high.']]]),
  dict(t='warm', title='Word review', sub='12 more words of Unit 1', say='These twelve words were not in today’s test. Do you still remember them?',
       words=['reputation', 'crime rate', 'scenery', 'outskirts', 'neighbourhood', 'in a hurry', 'fully equipped', 'have access to', 'diverse', 'income', 'public transport', 'satisfied'])],
 lis=dict(t='listen', title='Extra listening – A new library card', sub='Form completion · 10 questions', say='A newcomer wants to join the town library. Listen for the spellings and for the changes of mind.',
       rub='Complete the form. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
       pre=[['Gap 3 – Postcode: what will you write?', ['letters and numbers', 'only numbers', 'a street name'], 0, 'Mã bưu chính ở Anh có cả chữ và số.'],
            ['“B, E, double L, I” is …', ['BELI', 'BELLI', 'BEELI'], 1, 'double L = LL.'],
            ['Gap 6 – Number of books: the speaker talks about two cards. Which number do you write?', ['the number for the card he does not want', 'both numbers', 'the number for the card he chooses'], 2, 'Viết con số của loại thẻ người đó chọn.']],
       form='<h3>Kingsway Library – New member</h3><table class="form"><tbody>\n'
            '<tr><th>First name</th><td>Marco</td></tr><tr><th>Surname</th><td>{1}</td></tr><tr><th>Address</th><td>Flat 6, 27 {2} Road</td></tr><tr><th>Postcode</th><td>{3}</td></tr><tr><th>Job</th><td>{4}</td></tr>\n'
            '<tr><th>Type of card</th><td>{5} card</td></tr><tr><th>Number of books</th><td>{6}</td></tr><tr><th>Keep books for</th><td>{7} weeks</td></tr><tr><th>Closed on</th><td>{8}</td></tr>\n'
            '<tr><th>Open late on</th><td>{9}</td></tr><tr><th>Showed</th><td>an electricity {10}</td></tr></tbody></table>',
       ans=[['Bellini'], ['Harley'], ['KW4 2BD', 'KW42BD'], ['nurse'], ['basic'], ['4', 'four'], ['3', 'three'], ['Monday', 'Mondays'], ['Thursday', 'Thursdays'], ['bill']],
       ex=['Đánh vần B-E-L-L-I-N-I, double L = LL.', 'Đánh vần H-A-R-L-E-Y.', 'Đọc từng chữ và số: K-W-4, 2-B-D.', 'I’m a <b>nurse</b> at the hospital.', 'Thẻ gold mất tiền, anh ấy chọn thẻ miễn phí: <b>basic</b>.',
           'Thẻ basic mượn được <b>four</b> cuốn; mười cuốn là thẻ gold.', 'Giữ sách được <b>three</b> tuần.', 'Mở cửa mọi ngày trừ <b>Monday</b>.', 'Thứ năm (<b>Thursday</b>) mở tới tám giờ.', 'Anh ấy đưa hóa đơn tiền điện: electricity <b>bill</b>.'],
       audio=[['Anna', 'Good afternoon. Welcome to Kingsway Library. Can I help you?'], ['Marco', 'Hello. I’ve just moved to this neighbourhood, and I’d like a library card, please.'],
              ['Anna', 'No problem. I just need a few details. What’s your full name?'], ['Marco', 'It’s Marco Bellini. That’s B, E, double L, I, N, I.'],
              ['Anna', 'Thank you. And your address?'], ['Marco', 'Flat 6, 27 Harley Road. Harley is H, A, R, L, E, Y.'],
              ['Anna', 'Is that on the outskirts?'], ['Marco', 'No, it’s near the station, about five minutes from here.'],
              ['Anna', 'Lovely. And your postcode?'], ['Marco', 'It’s K, W, 4, 2, B, D.'],
              ['Anna', 'Thanks. What do you do, Marco? Are you a student?'], ['Marco', 'Not any more. I’m a nurse at the hospital.'],
              ['Anna', 'Good. Now, there are two kinds of card. The basic card is free, and you can borrow four books. The gold card costs 15 pounds a year. With that one, you can borrow ten books, and films, too.'],
              ['Marco', 'I don’t watch many films. The free one is fine.'], ['Anna', 'OK, a basic card. You can keep the books for three weeks.'],
              ['Marco', 'And when is the library open?'], ['Anna', 'Every day except Monday. We close at six, but on Thursdays we stay open until eight.'],
              ['Marco', 'Great. I finish work late on Thursdays.'], ['Anna', 'One more thing. To get your card today, I need to see something with your address on it. A letter from the bank, or a bill.'],
              ['Marco', 'I have my electricity bill here.'], ['Anna', 'Perfect. Here is your card. Welcome to the neighbourhood!']],
       post='Is there a library near your home? What can you do there?'),
 red=dict(t='read', timer=15, title='Extra reading – The town that chose colour', sub='Note completion, True / False / Not Given · 11 questions · 15 minutes',
       say='A grey town found a new life. Read the notes first, then look for the numbers and the names.',
       pre=[['The notes follow the order of the passage. Where is the answer to question 1 probably?', ['in the last paragraph', 'in the first paragraph', 'in the title'], 1, 'Các câu điền từ đi theo thứ tự của bài.'],
            ['Gap 5 – “about ___ a year”: what kind of answer is it?', ['a number', 'a month', 'a job'], 0, 'Cần một con số: bao nhiêu khách mỗi năm.'],
            ['The passage says the opposite of the statement. You choose …', ['NOT GIVEN', 'TRUE', 'FALSE'], 2, 'Thông tin trái ngược: FALSE.']],
       ptitle='The town that chose colour',
       text='<p>Ten years ago, Brenmoor was the greyest town on the coast. Its houses were grey, its harbour was grey, and <span class="ev" data-q="7">young people were leaving to find work in the cities</span>. <span class="ev" data-q="1">Only 3,000 residents</span> were left, and half of the shops in the main street were empty.</p>\n'
            '<p>The change started with one man and one wall. In 2015, <span class="ev" data-q="2">a retired sailor called Ivo Lang</span> painted his house bright yellow, because <span class="ev" data-q="8">his wife could not find it in the fog</span>. His neighbours laughed. Then one of them painted her house blue, and another chose pink.</p>\n'
            '<p>The town council saw an opportunity. It offered <span class="ev" data-q="3">free paint</span> to every family in the old harbour, with one rule: <span class="ev" data-q="9">two houses next to each other could not have the same colour</span>. In two years, <span class="ev" data-q="4">180 houses</span> changed colour.</p>\n'
            '<p>Photos of the colourful harbour appeared on the internet, and visitors followed. Today, <span class="ev" data-q="5">about 60,000 tourists</span> come every year. Twelve new cafés and four small hotels opened in the main street, and there are jobs for young people again.</p>\n'
            '<p>Not everything is perfect. In summer, the narrow streets are crowded, and <span class="ev" data-q="10">the cost of living is rising</span>. Some residents complain that tourists take photos through their windows. However, most locals are proud of their town. <span class="ev" data-q="6">Every May</span>, Brenmoor holds a Colour Festival, when the children choose a new colour for the school.</p>',
       qtitle='Questions 1–6', rub='Complete the notes. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.',
       qs='<div class="notes"><h3>Brenmoor: the town that chose colour</h3><ul><li>ten years ago: only {1} residents</li><li>2015: a retired {2} painted his house yellow</li><li>the council gave families free {3}</li><li>{4} houses changed colour in two years</li><li>visitors today: about {5} a year</li><li>Colour Festival: every {6}</li></ul></div>'
          '<h3>Questions 7–11</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{7:no} Ten years ago, many young people were moving away from Brenmoor.</p>{7:tf}</div><div class="tfq"><p>{8:no} Ivo Lang painted his house because he wanted to attract tourists.</p>{8:tf}</div>'
          '<div class="tfq"><p>{9:no} In the old harbour, two neighbours’ houses can have the same colour.</p>{9:tf}</div><div class="tfq"><p>{10:no} Life in Brenmoor is getting more expensive.</p>{10:tf}</div>'
          '<div class="tfq"><p>{11:no} Ivo Lang still lives in the yellow house.</p>{11:tf}</div>',
       ans=[['3,000', '3000', '3.000'], ['sailor'], ['paint'], ['180'], ['60,000', '60000', '60.000'], ['May'], ['TRUE'], ['FALSE'], ['FALSE'], ['TRUE'], ['NOT GIVEN']],
       ex=['Only <b>3,000</b> residents were left.', 'a retired <b>sailor</b> called Ivo Lang.', 'It offered free <b>paint</b> to every family.', '<b>180</b> houses changed colour.', 'about <b>60,000</b> tourists come every year.', 'Every <b>May</b>, Brenmoor holds a Colour Festival.',
           'young people were leaving to find work in the cities.', 'Ông sơn nhà vì vợ ông không tìm thấy nhà trong sương mù, không phải để hút khách.', 'two houses next to each other could not have the same colour: trái với đề.', 'the cost of living is rising.',
           'Bài không nói bây giờ ông sống ở đâu.'],
       post='Would you like to live in a very colourful town? Why or why not?'))

# ============================================================ c1 · Day 15 · chữa Mock test 1
NEW['c1'] = dict(
 title='Mock test 1: feedback and goals', en='Mock test 1: feedback and goals', boo='tick', unit=('1 + 2', 'Review and Mock test 1'), mins=[10, 20, 20, 20, 15, 5],
 pages='Feedback on Mock test 1 · bring your marked test: Listening, Reading, Writing Task 1 and 2, and your Speaking notes',
 path=['Mock test 1: your answers and your teacher’s comments',
       'Four scores · the hardest questions again · a better paragraph · Part 2, second try · one goal for each skill',
       'Unit 3: travel, transport and comparing numbers'],
 book='Keep your marked test in your file · Finish the pages of WB Units 1 and 2 that you have not done yet', app='Speaking app: record your new Part 2 talk about a place where you were happy as a child',
 cls=[
  dict(t='page', group='Results', boo='report', title='My four scores', sub='Listening, Reading, Writing and Speaking · what each score means',
       say='A score is not a mark for you as a person. It is a map: it shows you where to go next.',
       blocks=[{'b': 'score4', 'tag': 'Step 1', 'title': 'Write your four scores', 'key': 'mock1', 'r': '📝 Copy the scores from your test paper. They stay on this device, and you will see them again on the last page of today’s lesson.',
                'rows': [('Listening', 'correct answers out of 20'), ('Reading', 'correct answers out of 13'), ('Writing', 'band from your teacher'), ('Speaking', 'band from your teacher')]},
               {'b': 'text', 'html': '<h3>What do the numbers mean?</h3><p>Find your number of correct answers in the table. The band is on the left.</p>@bands:20:13'
                                    '<p>These bands are a guide from our centre, not an official IELTS result. For Writing and Speaking, your teacher uses the four IELTS criteria and gives you one band for each skill.</p>'
                                    '<h3>Talk to your partner</h3><ol class="cues"><li>Which skill was your best?</li><li>Which skill needs the most work?</li><li>Was anything a surprise?</li></ol>'}]),
  dict(t='listen', **{'from': (12, 0)}, group='Listening', title='Listening again – Catch the traps', sub='Ten short parts of Mock test 1 · 10 gaps',
       say='In the test, speakers often say a wrong answer before the right one. Today, you can hear how they do it.',
       rub='Listen to ten short parts of Mock test 1 again. Complete what the speakers say. Write ONE WORD OR A NUMBER for each gap.',
       pre=[['A speaker says: “I’m 22. Oh, no, sorry, I’m 23 now.” What do you write?', ['22', '23', '22 and 23'], 1, 'Người nói tự sửa lại. Đáp án là thông tin sau cùng.'],
            ['Which words often come just before the real answer?', ['but, actually, sorry', 'and, also, too', 'hello, please, thanks'], 0, 'but, actually, sorry báo hiệu thông tin sắp đổi.'],
            ['“In the past it was dancing, but this year, it’s cooking.” The question is about this year. You write …', ['dancing', 'in the past', 'cooking'], 2, 'Câu hỏi về năm nay: cooking.']],
       form='<h3>Part 1 · Riverside Sports Club</h3><table class="form"><tbody>\n'
            '<tr><th>Question 2<br>Answer: 23</th><td>“I’m {1}. Oh, no, {2}. It was my birthday last week, so I’m 23 now.”</td></tr>\n'
            '<tr><th>Question 5<br>Answer: 18.50</th><td>“The full price is {3} pounds a month, but you only pay 18 pounds 50.”</td></tr>\n'
            '<tr><th>Question 6<br>Answer: swimming</th><td>“I played {4} at school, but these days I prefer swimming.”</td></tr>\n'
            '<tr><th>Question 7<br>Answer: Thursday</th><td>“I have classes on {5}, so Thursday is best for me.”</td></tr>\n'
            '<tr><th>Question 10<br>Answer: 6.15</th><td>“The trainer can meet you this Thursday at {6} past six in the evening.”</td></tr></tbody></table>\n'
            '<h3>Part 2 · Harbour Food Festival</h3><table class="form"><tbody>\n'
            '<tr><th>Question 2<br>Answer: 65</th><td>“Last year we had {7}, and this year there will be 65.”</td></tr>\n'
            '<tr><th>Question 3<br>Answer: green</th><td>“Please wear one of our green T-shirts. The people in {8} are the security team.”</td></tr>\n'
            '<tr><th>Question 7<br>Answer: cooking</th><td>“In the past it was a {9} competition, but this year, it’s cooking.”</td></tr>\n'
            '<tr><th>Question 10<br>Answer: Sunday</th><td>“The festival closes on Sunday {10}, and that night there’s a party for all the volunteers.”</td></tr></tbody></table>',
       ans=[['22', 'twenty-two'], ['sorry'], ['25', 'twenty-five'], ['tennis'], ['Tuesday', 'Tuesdays'], ['quarter'], ['50', 'fifty'], ['blue'], ['dancing'], ['afternoon']],
       ex=['<b>22</b> là thông tin cũ. Người nói tự sửa lại thành 23.', 'Oh, no, <b>sorry</b> báo hiệu người nói sắp sửa lại thông tin.', '<b>25</b> là giá thường. Sinh viên chỉ trả 18.50.',
           '<b>tennis</b> là chuyện hồi đi học (at school). these days mới là đáp án.', 'Thứ ba (<b>Tuesday</b>) có lớp học nên không chọn được.', '<b>quarter</b> past six = 6.15.',
           '<b>50</b> là của năm ngoái (last year). Năm nay là 65.', 'Áo <b>blue</b> là của nhóm an ninh, không phải của tình nguyện viên.', '<b>dancing</b> là cuộc thi trước đây (in the past). Năm nay là cooking.',
           'Lễ hội đóng cửa chiều chủ nhật (<b>afternoon</b>), còn tiệc thì vào buổi tối.'],
       audio=[['Woman', 'Thank you, Daniel. And how old are you?'], ['Man', 'I’m 22. Oh, no, sorry. It was my birthday last week, so I’m 23 now.'],
              ['Woman', 'Then you can have a student membership. The full price is 25 pounds a month, but you only pay 18 pounds 50.'],
              ['Woman', 'And what would you like to do here? Tennis? The gym?'], ['Man', 'I played tennis at school, but these days I prefer swimming.'],
              ['Woman', 'Good choice. Our pool is quiet on Tuesdays and Thursdays.'], ['Man', 'I have classes on Tuesday, so Thursday is best for me.'],
              ['Woman', 'The trainer can meet you this Thursday at quarter past six in the evening.'],
              ['Woman', 'Last year we had 50, and this year there will be 65, so we really need your help.'],
              ['Woman', 'Please wear one of our green T-shirts. The people in blue are the security team, so don’t take a blue one.'],
              ['Woman', 'The afternoon team will look after a competition. In the past it was a dancing competition, but this year, it’s cooking.'],
              ['Woman', 'The festival closes on Sunday afternoon, and that night there’s a party for all the volunteers. Please come!']],
       post='Which trap caught you in the test? Show your partner the question on your test paper.'),
  dict(t='read', **{'from': (12, 2)}, timer=12, group='Reading', title='Reading again – Find the evidence', sub='The passage of Mock test 1 · 10 gaps · 12 minutes',
       say='Every answer has a home in the text. Today, you find the exact words.',
       pre=[['The statement says “every year”. The passage says “only once”. The answer is …', ['TRUE', 'FALSE', 'NOT GIVEN'], 1, 'Thông tin trái ngược: FALSE.'],
            ['You find the same number in the passage, but it is about a different thing. The answer is probably …', ['TRUE', 'FALSE', 'NOT GIVEN'], 2, 'Cùng con số nhưng nói về việc khác: bài không cho thông tin này, NOT GIVEN.'],
            ['“Which paragraph contains the information?” What do you look for?', ['the same idea in other words', 'exactly the same words', 'the longest paragraph'], 0, 'Tìm cùng ý, thường được nói bằng từ khác.']],
       ev=['many parents were not happy', 'she offered evening lessons to the parents', 'Brandt received money from the government only once', 'she used it to buy a map of the world', 'over 700 children learned to read in her school',
           '40 of them became teachers', 'She never married', 'Visitors do not have to pay', 'they are asked to bring a book for the village library', 'the museum hopes to open a garden'],
       qtitle='Questions 1–10', rub='These sentences explain the answers of the test. Complete each sentence with ONE WORD OR A NUMBER from the passage.',
       qs='<div class="notes"><h3>Why was that the answer?</h3>'
          '<p><b>Test question 6: FALSE</b></p><ul><li>At first, many parents were {1} happy.</li></ul>'
          '<p><b>Test question 11: paragraph B</b></p><ul><li>Brandt changed the parents’ opinion with {2} lessons.</li></ul>'
          '<p><b>Test question 7: FALSE</b></p><ul><li>The government gave Brandt money only {3}.</li><li>She spent it on a {4} of the world.</li></ul>'
          '<p><b>Test questions 12 and 10: paragraph D and NOT GIVEN</b></p><ul><li>Over {5} children learned to read in her school.</li><li>This number is about the old school, and {6} of these children became teachers. The passage gives no number for the new school.</li></ul>'
          '<p><b>Test question 8: NOT GIVEN</b></p><ul><li>The passage says that Brandt never {7}, but it says nothing about a book.</li></ul>'
          '<p><b>Test question 9: TRUE</b></p><ul><li>Visitors do not have to {8}.</li><li>They only bring a {9} for the village library.</li></ul>'
          '<p><b>Test question 13: paragraph E</b></p><ul><li>Next year, the museum hopes to open a {10}.</li></ul></div>',
       ans=[['not'], ['evening'], ['once'], ['map'], ['700'], ['40', 'forty'], ['married'], ['pay'], ['book'], ['garden']],
       ex=['were <b>not</b> happy trái với liked: FALSE.', 'Bà mở lớp buổi tối (<b>evening</b>) cho phụ huynh, nên họ đổi ý.', 'only <b>once</b> trái với every year: FALSE.', 'Bà dùng số tiền đó mua một tấm <b>map</b>.',
           'over <b>700</b> children: số trẻ học đọc ở trường cũ.', '<b>40</b> người trong số đó thành giáo viên. Bài không cho con số nào về trường mới.', 'never <b>married</b>: bài chỉ nói vậy về đời riêng của bà, không nhắc tới sách.',
           'do not have to <b>pay</b> = for free.', 'Khách chỉ cần mang theo một cuốn <b>book</b>.', 'hopes to open a <b>garden</b>: một kế hoạch cho tương lai.'],
       post='Look at your test paper. For each wrong answer, underline the evidence in the passage.'),
  dict(t='page', group='Writing', boo='write', title='Writing – My weakest paragraph, again', sub='Use your teacher’s comments · rewrite one paragraph of Mock test 1',
       say='Do not rewrite the whole test. Choose the one paragraph that lost the most marks, and make it strong.',
       blocks=[{'b': 'text', 'html': '<h3>Three steps</h3><ol class="cues"><li><b>Read</b> all your teacher’s comments on Task 1 and Task 2.</li><li><b>Choose</b> the paragraph with the most comments. It can be from Task 1 or from Task 2.</li>'
                                    '<li><b>Ask</b> four questions about this paragraph:</li></ol><ul class="cues"><li>Does it do its job? (introduction, overview, body or conclusion)</li><li>Are the numbers or the ideas correct and clear?</li>'
                                    '<li>Does it have at least two formulas of Units 1 and 2?</li><li>Are the verbs correct?</li></ul>'},
               {'b': 'write', 'tag': 'Rewrite', 'title': 'My new paragraph', 'min': 45, 'model': '@mock', 'of': 12,
                'task': '<p><b>Task 1:</b> The pie chart below shows the main reasons why people visit the town of Larkhill.</p>'
                        '<p><b>Task 2:</b> Today, many young people leave their hometown to work in a big city. What are the advantages and disadvantages of this?</p><p>Rewrite <b>ONE</b> paragraph of your test.</p>',
                'steps': [('My teacher’s comments', 'Copy the two most important comments about this paragraph.', 8), ('My new paragraph', 'Write the whole paragraph again. Change every sentence that your teacher marked.', 37)],
                'check': ['I chose the paragraph with the most comments', 'I changed every sentence that my teacher marked', 'I used at least two formulas', 'I checked my verbs and my spelling']}]),
  dict(t='page', group='Speaking', boo='speak', title='Speaking Part 2 – Second try', sub='The cue card of Mock test 1 again · with ideas and a sample answer',
       say='Same card, better talk! Look at your teacher’s notes, plan with the table, then speak for two full minutes.',
       blocks=[{'b': 'text', 'html': '<h3>Before you speak again</h3><ol class="cues"><li>Read your teacher’s Speaking notes. What was the main problem: time, ideas, words or grammar?</li><li>In the table below, choose one idea in each box.</li>'
                                    '<li>Tell your partner what you are going to do better this time.</li></ol>'},
               {'b': 'cue', 'name': 'Mock test 1 · Part 2 again', 'title': 'Describe a place where you were happy as a child.', 'last': 'why you were happy in this place',
                'points': [('Where the place was', ['The place where I was happiest was| my grandparents’ garden in the countryside.', 'It was| about an hour from the city by bus.']),
                           ('What it looked like', ['It was| a small garden with fruit trees and a pond.', 'There were| chickens, flowers and an old wooden bench.']),
                           ('What you did there', ['I played| hide-and-seek with my cousins.', 'We picked| mangoes and fed the fish every afternoon.'])],
                'aime': (['There are two main reasons why| I was happy there.'],
                         ['It was| quiet and green.', 'It had| no traffic and no noise.', 'There was| always something good to eat.'],
                         ['I felt| free because there were no rules.', 'I enjoyed| listening to my grandfather’s stories.', 'Personally, I think| it was the best part of my childhood.'],
                         ['For example,| one summer we built a small house in a tree.', 'In the past,| I went there every weekend.', 'Nowadays,| I only visit at New Year.', 'In the future,| I want to take my own children there.']),
                'sample': '**The place where I was happiest was** my grandparents’ garden in the countryside. **It was** about an hour from the city by bus. **It was** a small garden with fruit trees and a pond, and **there were** chickens everywhere.\n'
                          '**I played** hide-and-seek with my cousins, and **we picked** mangoes and fed the fish every afternoon.\n'
                          '**There are two main reasons why** I was happy there. **It was** quiet and green, and **I felt** free because there were no rules. **I enjoyed** listening to my grandfather’s stories in the evening.\n'
                          '**For example,** one summer we built a small house in a tree. **Nowadays,** I only visit at New Year, but **in the future,** I want to take my own children there.'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>Your partner checks</h3><ul class="cues"><li>The talk is longer than in the test. Aim for two minutes.</li><li>All four points are there.</li><li>There are at least three past simple verbs and three words of Units 1 and 2.</li></ul>'
                                    '<p>Then change roles.</p>'}]),
  dict(t='page', group='Goals', boo='trophy', title='My goals for Mock test 2', sub='One small goal for each skill',
       say='A good goal is small and clear. “I will check my spelling after every listening” is better than “I will study harder”.',
       blocks=[{'b': 'score4', 'tag': 'Now', 'title': 'My scores in Mock test 1', 'key': 'mock1', 'r': '📝 These are the scores that you wrote at the start of the lesson. You can still change them.',
                'rows': [('Listening', 'correct answers out of 20'), ('Reading', 'correct answers out of 13'), ('Writing', 'band from your teacher'), ('Speaking', 'band from your teacher')]},
               {'b': 'write', 'tag': 'Next', 'title': 'One goal for each skill', 'min': 24,
                'task': '<p>Write <b>one goal for each skill</b> for the next four weeks. Start with <b>I will …</b></p><p><b>Good goals are small and clear:</b></p>'
                        '<ul><li>I will underline the word limit before every listening.</li><li>I will finish one reading passage in 20 minutes every weekend.</li><li>I will check the <b>s</b> on every verb before I submit my writing.</li>'
                        '<li>I will record one Part 2 talk every week and listen to it.</li></ul>',
                'steps': [('Listening', 'What cost you marks: spelling, numbers or changed answers?', 6), ('Reading', 'Time, True / False / Not Given, or finding the right paragraph?', 6),
                          ('Writing', 'Look at your teacher’s comments again.', 6), ('Speaking', 'Longer answers, better words or clearer sounds?', 6)],
                'check': ['Each goal starts with <b>I will</b>', 'Each goal says what I will do and how often', 'I showed my goals to my teacher'],
                'model': '<p><b>Listening:</b> I will write the numbers and spell the names in one dictation every day.</p><p><b>Reading:</b> I will find the evidence in the text for every True / False / Not Given question.</p>'
                         '<p><b>Writing:</b> I will write one overview without numbers every week.</p><p><b>Speaking:</b> I will speak for two full minutes in every Part 2 talk.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='listen', title='Listening skills – Which one is the answer?', sub='Changed answers and signal words · 20 questions',
       say='Speakers change their minds. Read what they say and find the real answer.',
       blocks=[{'b': 'set', 'tag': 'Practice', 'title': 'Find the real answer · 20 questions', 'r': '🔎 Read what the speaker says. Choose or write the answer for the form.',
                'qs': [('“We wanted a room for two nights. Actually, can we stay for three?” Number of nights: [[3|three]]', 'Actually báo hiệu đổi ý: ba đêm.'),
                       ('“The bus leaves at 8.15. No, sorry, that is the Sunday bus. Today, it leaves at 8.40.” Time today: ___', '8.40|8.15|8.14', 'No, sorry: thông tin sau mới đúng.'),
                       ('“My address is 14 Park Road. Oh, wait, we moved last month. It is 40 Park Road now.” House number: [[40|forty]]', '14 là địa chỉ cũ.'),
                       ('“The ticket was 15 pounds last year, but now it costs 18.” Price now: £ [[18|eighteen]]', 'last year là thông tin cũ.'),
                       ('“I usually take the train, but tomorrow I am coming by car.” Transport tomorrow: ___', 'car|train|bus', 'usually là thói quen. Câu hỏi về ngày mai.'),
                       ('“The class is on Monday and on Wednesday. Monday is full, I am afraid.” Day you can join: ___', 'Wednesday|Monday|Friday', 'Lớp thứ hai đã đủ người.'),
                       ('“My name is Stewart. That is S, T, E, W, A, R, T.” Why does the speaker spell the name?', 'Because you must write it correctly|Because it is a number|Because it is a very long word', 'Tên riêng sai một chữ là mất điểm.'),
                       ('Which word tells you that the speaker is changing the answer?', 'actually|and|also', 'actually: thật ra thì.'),
                       ('“There were ten shops here in the past. Today, there are only six.” Number of shops today: [[6|six]]', 'in the past là ngày trước.'),
                       ('“You can pay by card or in cash. Oh, I forgot. The card machine is broken today.” Pay today: in [[cash]]', 'Máy quẹt thẻ hỏng nên chỉ trả được tiền mặt.'),
                       ('“Double seven, oh, five” is ___', '7705|775|2705', 'double seven = 77, oh = 0.'),
                       ('“The museum opens at nine. Oh, hold on, in winter it opens at ten.” It is January. Opening time: [[10|ten]]', 'Tháng một là mùa đông: mở cửa lúc 10 giờ.'),
                       ('“I would like the blue bag. Hmm, the blue one is too small. I will take the green one.” Colour of the bag: ___', 'green|blue|small', 'Túi xanh dương quá nhỏ nên người nói chọn túi xanh lá.'),
                       ('“The course is three weeks long. Sorry, I mean three months.” Length of the course: three [[months]]', 'I mean báo hiệu người nói sửa lại: ba tháng.'),
                       ('“Is that 13 or 30?” “Thirty, three zero.” Number: [[30|thirty]]', 'Người nói đã đọc lại từng số: three zero là 30.'),
                       ('“My brother wanted to come, but he is ill, so it is just me and my sister.” Number of people: [[2|two]]', 'Anh trai bị ốm nên chỉ còn hai người.'),
                       ('Which words tell you that the first answer was wrong?', 'No, sorry|Yes, of course|Thank you', 'No, sorry: thông tin trước đó sai, thông tin sau mới đúng.'),
                       ('“The street is called Greane Street. That is G, R, E, A, N, E.” Street: [[Greane]] Street', 'Tên riêng phải viết đúng từng chữ như người nói đánh vần.'),
                       ('“The total is 25 pounds. Students pay half.” A student pays £ ___', '12.50|25|50', 'half là một nửa: 25 chia 2 là 12.50.'),
                       ('~Listen for the last answer that the speaker agrees on.', 'Đáp án là thông tin cuối cùng được xác nhận.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing Task 2 – Far from the family (body paragraphs)', sub='Four layers on a new question · 12 questions · write two body paragraphs',
       say='A new question, the same four layers. Keep your writing goal from today next to you!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'Four layers · 12 questions',
                'qs': [('One [[advantage]] of living far away from relatives is that young people learn to solve problems alone.', 'Tự giải quyết vấn đề là điều tốt: advantage.'),
                       ('One advantage of [[living]] (live) far away from relatives is that young people become more responsible.', 'Sau of là V-ing.'),
                       ('This [[means]] that they do the housework and pay the rent without help. (mean)', 'Đề bài nói về hiện nay: thì hiện tại đơn, This means that.'),
                       ('___, my cousin moved to another city at the age of 22 and learned to cook in a few months.', 'For example|As a result|However', 'Câu này kể một người thật, việc thật: For example.'),
                       ('As a [[result]], she is now more confident than her friends.', 'As a result: kết quả là.'),
                       ('___, there are also some disadvantages.', 'However|For example|Because', 'Chuyển sang ý trái ngược: However.'),
                       ('One disadvantage [[is]] that grandparents cannot look after the children. (be)', 'Đề bài nói về hiện nay: is.'),
                       ('This means that parents ___ pay somebody to look after them.', 'have to|has to|having to', 'parents là số nhiều: have to.'),
                       ('Which sentence is an example?', 'For example, my aunt pays a neighbour to look after her son.|This means that life is more expensive.|One disadvantage is that families are lonely.', 'Ví dụ có người thật, việc thật và bắt đầu bằng For example.'),
                       ('As a result, some families lose [[touch]] with each other.', 'lose touch with: mất liên lạc với.'),
                       ('Which order is correct?', 'idea, explanation, example, result|example, idea, result, explanation|result, example, idea, explanation', 'Bốn lớp: ý chính, giải thích, ví dụ, kết quả.'),
                       ('~One disadvantage is that children do not often see their grandparents.', 'One disadvantage is that + mệnh đề.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write two body paragraphs', 'min': 110,
                'task': '<p><b>Today, many families live far away from their relatives. What are the advantages and disadvantages of this?</b></p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p>'
                        '<p>Write TWO body paragraphs: one about advantages and one about disadvantages.</p>',
                'steps': [['Body 1: advantages', '**One advantage of** … **is that** … **This means that** … **For example**, … **As a result**, …', 55],
                          ['Body 2: disadvantages', '**However**, … **One disadvantage is that** … **This means that** … **For example**, … **As a result**, …', 55]],
                'check': ['Four layers in each paragraph', 'Present tense for today', 'Body 2 starts with <b>However,</b>', 'I worked on my writing goal from today’s lesson'],
                'model': '<p>One advantage of living far away from relatives is that young people become more responsible. This means that they do the housework, pay the rent and solve their problems without help. '
                         'For example, my cousin moved to another city at the age of 22, and she learned to cook and to save money in a few months. As a result, she is now more confident than her friends who still live with their parents.</p>'
                         '<p>However, there are also some disadvantages. One disadvantage is that grandparents cannot look after the children. This means that parents have to pay somebody to do it, although their income is often low. '
                         'For example, my aunt pays a neighbour to look after her son every afternoon. As a result, life is more expensive, and some families lose touch with each other.</p>'}]),
  dict(t='dict', title='My goals', segs=[[['Teacher', 'Mock test 1 is over. Now, what are your [[goals]]?']], [['Student', 'In listening, I will [[check]] my [[spelling]].']],
                                       [['Student', 'In reading, I will look for the [[evidence]] in the text.']], [['Student', 'In writing, I will [[correct]] my verbs before I [[submit]] my work.']],
                                       [['Student', 'In speaking, I will talk for [[two|2]] full [[minutes]].']], [['Teacher', 'Small goals make a big [[difference]]. See you in Unit [[three|3]]!']]]),
  dict(t='warm', title='Word review', sub='12 words of Units 1 and 2', say='Twelve words about people and families. You will need them in every Speaking test!',
       words=['relative', 'close-knit', 'look after', 'responsible', 'lonely', 'support', 'experienced', 'confident', 'opportunity', 'community', 'lose touch with', 'get on with'])],
 lis=dict(t='listen', title='Extra listening – The woman who taught a town to swim', sub='Note completion · 10 questions', say='A radio presenter talks about a local hero. Read the notes first. What kind of word is missing in each gap?',
       rub='Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.',
       pre=[['“born in ___”: what do you need?', ['a job', 'a year or a place', 'an adjective'], 1, 'born in + năm hoặc nơi chốn.'],
            ['“her father was a ___”: what do you need?', ['a job', 'a number', 'a verb'], 0, 'Sau a là một danh từ, ở đây là nghề nghiệp.'],
            ['The speaker says “six” and then “more than ninety”. The note says “at the first lesson”. You write …', ['ninety', 'six', 'ninety-six'], 1, 'Buổi học đầu tiên chỉ có sáu em.']],
       form='<h3>Local Heroes – Grace Holt</h3><p><b>Early life</b></p><ul><li>born in {1}</li><li>her father was a {2}</li></ul>'
            '<p><b>The swimming club</b></p><ul><li>first lessons: in the river, next to the old {3}</li><li>number of children at the first lesson: {4}</li><li>Grace’s morning job: in a {5}</li></ul>'
            '<p><b>The pool</b></p><ul><li>built in {6}</li><li>Grace taught there for {7} years</li><li>she taught about {8} children</li><li>Peter Lane won a {9} medal</li></ul>'
            '<p><b>Today</b></p><ul><li>a swim across the river every {10}</li></ul>',
       ans=[['1931'], ['fisherman'], ['bridge'], ['6', 'six'], ['bakery'], ['1968'], ['30', 'thirty'], ['5,000', '5000', 'five thousand'], ['silver'], ['June']],
       ex=['Grace was born in <b>1931</b>.', 'Her father was a <b>fisherman</b>.', 'next to the old <b>bridge</b>.', 'Buổi đầu chỉ có <b>six</b> em; hơn chín mươi là một năm sau.', 'She worked in a <b>bakery</b> in the mornings.',
           'Hồ bơi xây năm <b>1968</b>; 1955 là năm mở câu lạc bộ.', 'She taught there for <b>thirty</b> years.', 'about <b>five thousand</b> children.', 'a <b>silver</b> medal: huy chương bạc.', 'every year in <b>June</b>.'],
       audio=[['Reporter', 'Good evening, and welcome to Local Heroes. Tonight, I’d like to tell you about Grace Holt.'],
              ['Reporter', 'Grace was born in 1931, in a small house near the river. Her father was a fisherman, and he taught her to swim when she was only four years old.'],
              ['Reporter', 'In those days, most children in our town couldn’t swim, and every summer there were accidents in the river.'],
              ['Reporter', 'So, in 1955, Grace started a swimming club. There was no pool, so the first lessons took place in the river, next to the old bridge.'],
              ['Reporter', 'Only six children came to the first lesson. A year later, there were more than ninety.'],
              ['Reporter', 'Grace didn’t ask for money. She worked in a bakery in the mornings, and she taught in the afternoons.'],
              ['Reporter', 'In 1968, the town finally built a swimming pool. Grace wanted to call it the River Pool, but the council named it after her.'],
              ['Reporter', 'She taught there for thirty years. People say that she taught about five thousand children.'],
              ['Reporter', 'One of them, Peter Lane, later won a silver medal for our country.'],
              ['Reporter', 'Grace Holt died in 2010, but her club is still open.'],
              ['Reporter', 'Lessons are free for all children under ten, and every year in June, hundreds of people swim across the river to remember her.']],
       post='Who is a local hero in your town? What did this person do?'),
 red=dict(t='read', timer=20, title='Extra reading – The man who planted a park', sub='Table completion, True / False / Not Given, Matching information · 13 questions · 20 minutes',
       say='The same three question types as in Mock test 1, and the same 20 minutes. Show what you learned today!',
       pre=[['The table has years in the first column. How does this help you?', ['You can find each year in the passage first', 'You can skip the passage', 'You know the answers are all numbers'], 0, 'Tìm năm trong bài trước, đáp án nằm gần đó.'],
            ['In “Which paragraph contains the information?”, the answers …', ['are in the same order as the passage', 'can be in any order', 'are always paragraph A'], 1, 'Dạng này không theo thứ tự của bài.'],
            ['“He had no money for trees.” Which statement is FALSE?', ['He grew trees from seeds.', 'He had enough money to buy trees.', 'He liked trees.'], 1, 'no money trái với enough money.']],
       ptitle='The man who planted a park',
       text='<p><b>A</b> &nbsp;In 1979, Henrik Sand <span class="ev" data-q="1">lost his job at the railway station</span> in the town of Vellby. He was 52 years old, and he did not know what to do with his days. Every morning, he walked past a piece of empty land behind the station. <span class="ev" data-q="6">People left their rubbish there</span>, and nobody wanted to live near it.</p>\n'
            '<p><b>B</b> &nbsp;One day, Sand carried a bag of rubbish away and planted a young apple tree in its place. The next day, he did the same. <span class="ev" data-q="7">He had no money for trees</span>, so <span class="ev" data-q="13">he grew them from seeds in old coffee cups</span> on his kitchen table. His wife was not pleased, because there were soon more than two hundred cups in the flat.</p>\n'
            '<p><b>C</b> &nbsp;At first, his neighbours thought that he was strange. Then, in 1984, <span class="ev" data-q="2">a local newspaper wrote a story about him</span>, and <span class="ev" data-q="12">everything changed</span>. <span class="ev" data-q="3">A school sent thirty pupils</span> to help him every Friday. A garden shop gave him tools, and the council brought water to the land. However, <span class="ev" data-q="8">the council did not pay him</span>, and Sand never asked for money.</p>\n'
            '<p><b>D</b> &nbsp;By 1995, there were more than 4,000 trees on the land, and <span class="ev" data-q="4">the town made it an official park</span>. Sand added paths, benches and a small lake. <span class="ev" data-q="9">He worked there every day until he was 80.</span> When he died in 2012, the park had <span class="ev" data-q="5">over sixty kinds of birds</span>, and families came from all over the area to have picnics by the lake.</p>\n'
            '<p><b>E</b> &nbsp;Today, the park is the most popular place in Vellby, and houses near it are the most expensive in the town. Every spring, <span class="ev" data-q="11">each child who starts school in Vellby plants one tree there</span>. The town plans to make the park twice as large in the next ten years, so the children’s trees will have plenty of room.</p>',
       qtitle='Questions 1–5', rub='Complete the table. Choose ONE WORD OR A NUMBER from the passage for each answer.',
       qs='<table class="qt2"><thead><tr><th>Year</th><th>What happened</th></tr></thead><tbody><tr><th>1979</th><td>Sand lost his job at the railway {1}.</td></tr><tr><th>1984</th><td>A local {2} wrote about him. A school sent {3} pupils every Friday.</td></tr>'
          '<tr><th>1995</th><td>The land became an official {4}.</td></tr><tr><th>2012</th><td>Sand died. The park had more than sixty kinds of {5}.</td></tr></tbody></table>'
          '<h3>Questions 6–10</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{6:no} People used the land behind the station for their rubbish.</p>{6:tf}</div><div class="tfq"><p>{7:no} Sand had enough money to buy young trees.</p>{7:tf}</div>'
          '<div class="tfq"><p>{8:no} The council paid Sand for his work.</p>{8:tf}</div><div class="tfq"><p>{9:no} Sand worked in the park until he was 80.</p>{9:tf}</div>'
          '<div class="tfq"><p>{10:no} Sand’s family still looks after the park.</p>{10:tf}</div>'
          '<h3>Questions 11–13</h3><p>Which paragraph, A–E, contains the information? Write the letter.</p><p>{11} something that young children do every year</p><p>{12} the moment when people changed their opinion of Sand</p><p>{13} how Sand got trees without spending money</p>',
       ans=[['station'], ['newspaper'], ['thirty', '30'], ['park'], ['birds'], ['TRUE'], ['FALSE'], ['FALSE'], ['TRUE'], ['NOT GIVEN'], ['E'], ['C'], ['B']],
       ex=['lost his job at the railway <b>station</b>.', 'a local <b>newspaper</b> wrote a story about him.', 'A school sent <b>thirty</b> pupils.', 'the town made it an official <b>park</b>.', 'over sixty kinds of <b>birds</b>.',
           'People left their rubbish there.', 'He had <b>no</b> money for trees: trái với đề.', 'the council did <b>not</b> pay him: trái với đề.', 'He worked there every day until he was 80.',
           'Bài không nói gì về việc gia đình ông chăm sóc công viên.', 'each child who starts school plants one tree: đoạn <b>E</b>.', 'a newspaper wrote a story, and everything changed: đoạn <b>C</b>.', 'he grew them from seeds in old coffee cups: đoạn <b>B</b>.'],
       post='Is there a place in your town that one person changed? Tell your partner.'))

# ============================================================ p2 · Day 11 · luyện đề Unit 2
NEW['p2'] = dict(
 title='Unit 2 Test practice', en='Unit 2 Test practice', boo='quiz', unit=(2, 'People’s lives'), mins=[6, 20, 24, 20, 20],
 pages='Test practice with the words, question types and formulas of Unit 2 · no new words · bring your essay about large families',
 path=['The words of Unit 2 · notes and flow-charts · short answers · True / False / Not Given · Formulas 1–11',
       'One Listening part · one Reading passage in 20 minutes · a better body paragraph · Speaking Parts 1, 2 and 3 in pairs',
       'Unit 2 Challenge: the 12-formula game and a full essay in 40 minutes'],
 book='Finish the pages of WB Unit 2 that you have not done yet', app='Speaking app: Part 2, an older person who taught you something useful',
 cls=[
  dict(t='warm', title='Warm-up – Words for today’s test', sub='10 words of Unit 2 that you will meet in today’s test', say='No new words today! Say each word before you turn the card over.',
       words=['remote', 'look after', 'opportunity', 'relative', 'award', 'strict', 'patient', 'generation', 'responsible', 'lonely']),
  dict(t='listen', once=True, group='Listening', title='Listening – Friendly Visitors', sub='Test practice · Note completion · 10 questions · listen once',
       say='This is like Part 1 of the test. Read the notes for 30 seconds, then listen once.',
       rub='Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.',
       pre=[['Gap 1 is a surname. What must you do?', ['write it in small letters', 'listen for the spelling and start with a capital letter', 'write only the first letter'], 1, 'Tên riêng: nghe đánh vần và viết hoa chữ đầu.'],
            ['Gap 3 – “minimum age”: Tom says his own age, too. Which number do you need?', ['Tom’s age', 'the age in the rule now', 'the age in last year’s rule'], 1, 'Câu hỏi về quy định hiện nay, không phải tuổi của Tom.'],
            ['Gap 8 – “Saturday ___ May”: what kind of answer is it?', ['a time', 'a date', 'a price'], 1, 'Trước tên tháng là ngày.']],
       form='<div class="notes"><h3>Friendly Visitors – notes for new volunteers</h3><p>Organiser: Rosa {1}</p><p><b>About the visits</b></p><ul><li>volunteers visit older people who often feel {2}</li><li>minimum age for volunteers: {3}</li>'
            '<li>each visit lasts about {4} hours</li><li>most visits are on {5} afternoons</li><li>popular activities: playing cards, reading the {6} aloud</li><li>volunteers must be patient and {7}</li></ul>'
            '<p><b>Training day</b></p><ul><li>date: Saturday {8} May</li><li>place: the {9}</li><li>bring: a {10}</li></ul></div>',
       ans=[['Kessler'], ['lonely'], ['16', 'sixteen'], ['2', 'two'], ['Thursday'], ['newspaper'], ['responsible'], ['14', '14th', 'fourteenth', 'the fourteenth'], ['library'], ['photo', 'photograph']],
       ex=['Đánh vần K-E-double S-L-E-R.', 'Họ không ốm, nhưng thường thấy <b>lonely</b>.', 'Năm ngoái là 18, bây giờ tuổi tối thiểu là <b>sixteen</b>. 17 là tuổi của Tom.', 'About <b>two</b> hours. Ba giờ là của một số người.',
           'Tom bận chiều thứ ba, còn các buổi thăm là chiều <b>Thursday</b>.', 'reading the <b>newspaper</b> aloud.', 'patient and <b>responsible</b>: đã hứa đến thì phải đến.', 'Saturday, the <b>fourteenth</b> of May.',
           'Lần trước ở town hall, năm nay ở <b>library</b>.', 'Mang một tấm <b>photo</b> để làm thẻ.'],
       audio=[['Rosa', 'Good afternoon, Friendly Visitors. This is Rosa. How can I help?'], ['Tom', 'Hi. I saw your poster at college. I’d like to become a volunteer.'],
              ['Rosa', 'That’s wonderful. Let me tell you how it works. My name is Rosa Kessler. That’s K, E, double S, L, E, R. I’m the organiser.'], ['Tom', 'Thanks, Rosa. So, what do the volunteers do?'],
              ['Rosa', 'They visit older people in our town. Most of them live alone. They aren’t ill, but they often feel lonely.'], ['Tom', 'I see. I’m seventeen. Is that old enough? My friend said you have to be eighteen.'],
              ['Rosa', 'That was the rule last year. Now the minimum age is sixteen, so you’re fine.'], ['Tom', 'Great. How long is each visit?'],
              ['Rosa', 'About two hours. Some volunteers stay for three, but two is enough.'], ['Tom', 'And when are the visits? I have classes on Tuesday afternoons.'],
              ['Rosa', 'No problem. Most of our visits are on Thursday afternoons.'], ['Tom', 'Thursday is perfect. What do people do together?'],
              ['Rosa', 'Lots of things. The most popular activities are playing cards and reading the newspaper aloud. Many older people can’t see small letters very well.'], ['Tom', 'I can do that. Do I need any experience?'],
              ['Rosa', 'No, but you must be patient and responsible. If you promise to come, you have to come.'], ['Tom', 'Of course.'],
              ['Rosa', 'Good. There’s a training day for new volunteers on Saturday, the fourteenth of May.'], ['Tom', 'Is it at the town hall?'],
              ['Rosa', 'It was at the town hall last time, but this year it’s in the library. The room is bigger.'], ['Tom', 'OK, the library. Do I need to bring anything?'],
              ['Rosa', 'Just a photo of yourself, for your volunteer card.'], ['Tom', 'A photo. That’s easy. Thank you, Rosa.'], ['Rosa', 'Thank you, Tom. See you in May.']],
       post='Would you like to be a Friendly Visitor? Tell your partner why or why not.'),
  dict(t='read', timer=20, group='Reading', title='Reading – The lighthouse teacher', sub='Test practice · Flow-chart, short answers, True / False / Not Given · 13 questions · 20 minutes',
       say='One passage, 13 questions, 20 minutes, like in the test. The flow-chart follows the order of her life, so start there.',
       pre=[['A flow-chart about a person’s life usually follows …', ['the order of the alphabet', 'the order of time', 'no order'], 1, 'Sơ đồ về cuộc đời đi theo thứ tự thời gian, giống bài đọc.'],
            ['“NO MORE THAN TWO WORDS AND/OR A NUMBER”: which answer is wrong?', ['41 years', 'forty-one long years', 'fresh fish'], 1, 'forty-one long years là ba từ.'],
            ['The passage says the opposite of the statement. You choose …', ['TRUE', 'NOT GIVEN', 'FALSE'], 2, 'Trái với bài đọc: FALSE.']],
       ptitle='The lighthouse teacher',
       text='<p>Marta Lind was born in 1902 on Stenvik, a remote island in the North Sea. Her father looked after the lighthouse, and the family lived in a small house next to it. There was no school on the island, so <span class="ev" data-q="1">Marta learned to read and write in the lighthouse kitchen</span>, where her mother gave her lessons every evening.</p>\n'
            '<p>When she was fourteen, her parents sent her to the mainland to earn money. <span class="ev" data-q="2">She found a job in a bakery</span> and started work at four o’clock every morning. <span class="ev" data-q="11">She did not like the heat or the long hours</span>, but she saved her money and studied in the evenings. In 1924, after eight years of hard work, <span class="ev" data-q="3">she became a teacher</span>.</p>\n'
            '<p>Marta could work in any town, but she returned to Stenvik. The island still had no school, so she opened one in <span class="ev" data-q="4">a room above the island’s only shop</span>. <span class="ev" data-q="7">Her first class had nine children</span>, aged from six to thirteen. <span class="ev" data-q="12">At first, some parents kept their children at home because they needed help with the boats.</span> Marta visited every family and explained that children who could read and count had more opportunities in life. By the end of the first year, every child on the island was in her class.</p>\n'
            '<p>In 1931, she started evening classes for <span class="ev" data-q="5">the fishermen</span>, who wanted to read the weather reports and write to their relatives. They had little money, so <span class="ev" data-q="8">they paid her with fresh fish</span>. Marta was a strict but patient teacher, and she never gave up on a slow learner.</p>\n'
            '<p>In 1950, <span class="ev" data-q="6">Marta received a national award</span> for her work. She used the prize money to buy books for the school. <span class="ev" data-q="9">She taught on Stenvik for forty-one years</span> and retired in 1965. <span class="ev" data-q="13">The school is still open today</span>, with thirty pupils, and the islanders call it the Lighthouse School. Three generations of some families learned to read there.</p>',
       qtitle='Questions 1–13', rub='Questions 1–9: choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.',
       qs='<h3>Marta Lind</h3><div class="flow"><div>Born on a remote island in 1902</div><div>Learned to read and write in the lighthouse {1}</div><div>At fourteen, went to the mainland and worked in a {2}</div><div>Studied in the evenings and became a {3} in 1924</div>'
          '<div>Opened a school in a room above a {4}</div><div>Started evening classes for {5} in 1931</div><div>Received a national {6} in 1950</div></div>\n'
          '<h3>Answer the questions</h3><p>{7} How many children were in Marta’s first class?</p><p>{8} What did the fishermen give Marta for her lessons?</p><p>{9} How long did Marta teach on the island?</p>'
          '<h3>Questions 10–13</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{10:no} Marta’s mother was a teacher before she married.</p>{10:tf}</div><div class="tfq"><p>{11:no} Marta enjoyed her job on the mainland.</p>{11:tf}</div>'
          '<div class="tfq"><p>{12:no} Some parents did not send their children to Marta’s school at the beginning.</p>{12:tf}</div><div class="tfq"><p>{13:no} Marta’s school closed when she retired.</p>{13:tf}</div>',
       ans=[['kitchen'], ['bakery'], ['teacher'], ['shop'], ['fishermen', 'the fishermen'], ['award'], ['nine', '9'], ['fresh fish', 'fish'], ['forty-one years', '41 years', 'forty one years'], ['NOT GIVEN'], ['FALSE'], ['TRUE'], ['FALSE']],
       ex=['learned to read and write in the lighthouse <b>kitchen</b>.', 'She found a job in a <b>bakery</b>.', 'In 1924, she became a <b>teacher</b>.', 'a room above the island’s only <b>shop</b>.', 'evening classes for the <b>fishermen</b>.',
           'Marta received a national <b>award</b>.', 'Her first class had <b>nine</b> children.', 'they paid her with <b>fresh fish</b>.', 'She taught on Stenvik for <b>forty-one years</b>.',
           'Bài chỉ nói mẹ dạy Marta học mỗi tối, không nói mẹ làm nghề gì.', 'She did not like the heat or the long hours: trái với đề.', 'some parents kept their children at home: đúng với đề.', 'The school is still open today: trái với đề.'],
       post='Marta could work in any town, but she returned to her island. Would you do the same? Why?'),
  dict(t='page', group='Writing Task 2', boo='write', title='Writing Task 2 – A better body paragraph', sub='Correct ten mistakes · rewrite one paragraph of your essay about large families',
       say='Your teacher has marked your essay about large families. Today, you make one paragraph better!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'Find and correct · 10 questions', 'r': '🔎 Each sentence has ONE mistake. Correct it.',
                'qs': [('“In the past, many children <u>grow</u> up in large families.” Correct: [[grew]]', 'In the past: quá khứ đơn. grow → grew.'),
                       ('“One advantage of <u>grow</u> up in a large family was that children were never lonely.” Correct: [[growing]]', 'Sau of là V-ing.'),
                       ('“One advantage of growing up in a large family <u>were</u> that children learned to share.” Correct: [[was]]', 'Chủ ngữ là One advantage: số ít.'),
                       ('“This <u>mean</u> that they had good social skills.” Correct: [[meant]]', 'Quá khứ của mean là meant.'),
                       ('“Children <u>which</u> had many siblings always had someone to play with.” Correct: [[who]]', 'Nói về người: who.'),
                       ('“They learned to be responsible by <u>look</u> after their younger brothers.” Correct: by [[looking]]', 'by + V-ing: bằng cách.'),
                       ('“Although the house was noisy, <u>but</u> the family was close-knit.” Which sentence is correct?', 'Although the house was noisy, the family was close-knit.|Although the house was noisy, so the family was close-knit.|Although the house noisy, but the family was close-knit.', 'Đã có Although thì không dùng but.'),
                       ('“Parents had little time for each child, <u>because</u> some children did not get enough attention.” Correct: [[so]]', 'Nguyên nhân đứng trước, kết quả đứng sau: so.'),
                       ('“For example, my grandmother had seven siblings. <u>For example</u>, she never felt lonely.” Which beginning is better for the second sentence?', 'As a result,|In the past,|Although', 'Sau ví dụ là kết quả: As a result.'),
                       ('~As a result, the children learned to solve problems together.', 'As a result + mệnh đề.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Rewrite one body paragraph', 'min': 60,
                'task': '<p><b>Open your essay about large families with your teacher’s comments.</b> Choose the body paragraph with more mistakes and write it again.</p>'
                        '<p><b>No essay today?</b> Rewrite this student’s paragraph. It has six mistakes.</p>'
                        '<p><i>One advantage of grow up in a large family were that children had good social skills. This mean that they can share and work together. For example, my father had five siblings, so he learn to solve quarrels when he was a child. As a result, he get on well with everybody at work today.</i></p>',
                'steps': [('My teacher’s comments', 'Copy the two most important comments, or write the six mistakes that you found.', 10), ('My new paragraph', 'Four layers: **One advantage of** … **was that** … **This meant that** … **For example,** … **As a result,** …', 50)],
                'check': ['I corrected every mistake that my teacher marked', 'Four layers: idea, explanation, example, result', 'Past simple for the past', 'I used <b>who</b>, <b>by + V-ing</b> or <b>Although</b>'],
                'model': '<p><b>The student’s paragraph without mistakes:</b></p><p>One advantage of <b>growing</b> up in a large family <b>was</b> that children had good social skills. This <b>meant</b> that they <b>could</b> share and work together. '
                         'For example, my father had five siblings, so he <b>learned</b> to solve quarrels when he was a child. As a result, he <b>gets</b> on well with everybody at work today.</p>'}]),
  dict(t='page', group='Speaking', boo='speak', title='Speaking – Parts 1, 2 and 3 as in the test', sub='In pairs: examiner and candidate · about 9 minutes each',
       say='One of you is the examiner. The examiner reads the questions and watches the clock. Then change!',
       blocks=[{'b': 'text', 'html': '<h3>Part 1 · 3 minutes</h3><p><b>Your family</b></p><ol class="cues"><li>Who do you spend the most time with in your family?</li><li>Do you often see your relatives?</li></ol>'
                                    '<p><b>When you were a child</b></p><ol class="cues"><li>What did you enjoy doing when you were a child?</li><li>Who looked after you when your parents were busy?</li></ol>'},
               {'b': 'text', 'html': '<h3>Part 2 · 3 minutes</h3><p>You have <b>one minute</b> to prepare and <b>one to two minutes</b> to speak.</p><p><b>Describe an older person who taught you something useful.</b></p><p>You should say:</p>'
                                    '<ul class="cues"><li>who this person is</li><li>what he or she taught you</li><li>how he or she taught you</li></ul><p>and explain why it was useful for you.</p>'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>Part 3 · 3 minutes</h3><p>Give a <b>direct answer</b>, an <b>explanation</b> and an <b>example</b>.</p><ol class="cues"><li>What can young people learn from older people?</li><li>Is it better to learn a skill from your family or from a teacher?</li></ol>'
                                    '<h3>The examiner checks</h3><ul class="cues"><li>Part 1: every answer has at least three sentences.</li><li>Part 2: all four points are there, and the talk is longer than one minute.</li><li>Part 3: every answer has a direct answer, an explanation and an example.</li><li>The candidate uses at least five words of Unit 2.</li></ul>'
                                    '<h3>After the test</h3><p>Examiner, tell your partner <b>one thing that was good</b> and <b>one thing to do better</b>. Then change roles.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='tick', title='After the test – True, False or Not Given?', sub='Read one sentence and decide · 20 questions',
       say='TRUE: the text says the same. FALSE: the text says the opposite. NOT GIVEN: the text does not say.',
       blocks=[{'b': 'set', 'tag': 'Practice', 'title': 'True, False or Not Given · 20 questions', 'r': '🔎 Read the sentence in “ ”. Then decide about the statement.',
                'qs': [('“Leo’s grandmother looked after him every day after school.” Statement: Leo spent a lot of time with his grandmother.', 'TRUE|FALSE|NOT GIVEN', 'every day after school: rất nhiều thời gian.'),
                       ('“My uncle set off at five o’clock in the morning.” Statement: My uncle left late in the evening.', 'FALSE|TRUE|NOT GIVEN', 'Năm giờ sáng, không phải buổi tối.'),
                       ('“Mrs Park taught at the village school for thirty years.” Statement: Mrs Park enjoyed teaching.', 'NOT GIVEN|TRUE|FALSE', 'Câu chỉ nói bà dạy 30 năm, không nói bà có thích hay không.'),
                       ('“The explorer was fluent in three languages.” Statement: The explorer could speak more than one language well.', 'TRUE|FALSE|NOT GIVEN', 'fluent in three languages: nói tốt ba thứ tiếng.'),
                       ('“Only two of the nine children could read.” Statement: Most of the children could read.', 'FALSE|TRUE|NOT GIVEN', 'Chỉ 2 trên 9 em: không phải phần lớn.'),
                       ('“Sara lost touch with her best friend when she moved to the city.” Statement: Sara’s best friend also moved to the city.', 'NOT GIVEN|TRUE|FALSE', 'Câu không nói người bạn chuyển đi đâu.'),
                       ('“The expedition took six weeks, two weeks longer than the plan.” Statement: The plan was for four weeks.', 'TRUE|FALSE|NOT GIVEN', '6 tuần, dài hơn kế hoạch 2 tuần: kế hoạch là 4 tuần.'),
                       ('“He was the youngest of five siblings.” Statement: He had four older brothers.', 'NOT GIVEN|TRUE|FALSE', 'siblings là anh chị em. Câu không nói đó là anh hay chị.'),
                       ('“Although the teacher was strict, the pupils loved her lessons.” Statement: The pupils did not like the teacher’s lessons.', 'FALSE|TRUE|NOT GIVEN', 'the pupils loved her lessons: trái với đề.'),
                       ('“My grandfather never went to school, but he could repair any machine.” Statement: My grandfather learned to repair machines at school.', 'FALSE|TRUE|NOT GIVEN', 'never went to school: ông không đi học.'),
                       ('“The award was given to her in 1950.” Statement: She received a lot of money with the award.', 'NOT GIVEN|TRUE|FALSE', 'Câu không nói gì về tiền.'),
                       ('“The village is so remote that the nearest shop is 40 kilometres away.” Statement: It is a long way from the village to a shop.', 'TRUE|FALSE|NOT GIVEN', '40 kilometres away: rất xa.'),
                       ('“She got on well with all her companions except the cook.” Statement: She got on well with the cook.', 'FALSE|TRUE|NOT GIVEN', 'except the cook: trừ người đầu bếp.'),
                       ('“The community built a new school after the storm.” Statement: The old school was too small.', 'NOT GIVEN|TRUE|FALSE', 'Câu không nói trường cũ to hay nhỏ.'),
                       ('Which word in a statement often makes it FALSE?', 'only|and|the', 'only, all, never, always: các từ tuyệt đối dễ làm câu sai.'),
                       ('The text does not say anything about the statement. The answer is NOT [[GIVEN|given|Given]].', 'Bài không nhắc tới: NOT GIVEN.'),
                       ('“She retired in 1965.” = She [[stopped]] working in 1965. (stop)', 'retire = stop working. Quá khứ của stop là stopped, gấp đôi chữ p.'),
                       ('“Her first class had nine children.” The limit is ONE WORD AND/OR A NUMBER. Which answer is right for “How many children were in her first class?”', 'nine|nine children were|there were nine', 'Chỉ cần con số.'),
                       ('“They paid her with fresh fish.” = The fishermen did not pay her with ___.', 'money|fish|food', 'Họ trả bằng cá, không trả bằng tiền.'),
                       ('~The statement says the opposite of the text.', 'Đây là định nghĩa của FALSE.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing – Starting work at fifteen (introduction and Body 1)', sub='Formulas 1–11 with a new question · 12 questions · write two paragraphs',
       say='A new question, the same formulas. Write the introduction first, then one strong body paragraph.',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'The formulas with a new question · 12 questions',
                'qs': [('In the past, it was common [[for]] young people to start work at fifteen.', 'Công thức 8: it was common for + người + to V.'),
                       ('In the past, it was common for young people ___ work at fifteen.', 'to start|starting|started', 'it was common for people + to V.'),
                       ('[[Although]] this had some drawbacks, I believe that it had more benefits.', 'Công thức 9: Although this had some drawbacks, I believe that …'),
                       ('Which sentence is a thesis?', 'Although this had some drawbacks, I believe that it had more benefits.|In the past, many people started work at fifteen.|For example, my grandfather worked on a farm.', 'Thesis nêu ý kiến của người viết.'),
                       ('One advantage of [[starting]] (start) work early was that young people earned money.', 'Sau of là V-ing.'),
                       ('One advantage of starting work early ___ that young people earned money.', 'was|were|is', 'Chủ ngữ là One advantage, thì quá khứ: was.'),
                       ('This [[meant]] that they could support their families. (mean)', 'Quá khứ: meant.'),
                       ('Young people ___ started work early became experienced very quickly.', 'who|which|where', 'Nói về người: who.'),
                       ('They learned useful skills [[by]] working with older people.', 'by + V-ing: bằng cách.'),
                       ('For example, my grandfather started work in a garage at fifteen. ___, he had his own business at twenty-five.', 'As a result|Although|Because', 'Sau ví dụ là kết quả: As a result.'),
                       ('They had no time to study, ___ meant that they had fewer opportunities later.', 'which|who|what', 'Công thức 7: …, which meant that …'),
                       ('~In the past, young people started work at fifteen.', 'In the past + quá khứ đơn.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write the introduction and Body 1', 'min': 90,
                'task': '<p><b>In the past, many young people started full-time work at the age of fifteen. What were the advantages and disadvantages of this?</b></p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p>'
                        '<p>Write the introduction and Body 1 (advantages).</p>',
                'steps': [['Introduction', '**In the past, it was common for** … **to** … · **Although this had some drawbacks, I believe that** …', 35],
                          ['Body 1: advantages', '**One advantage of** … **was that** … **This meant that** … **For example,** … **As a result,** …', 55]],
                'check': ['Two sentences in the introduction: background and thesis', 'Four layers in Body 1', 'Past simple for the past', 'I used <b>who</b>, <b>by + V-ing</b> or <b>which meant that</b>'],
                'model': '<p>In the past, it was common for young people to leave school and start full-time work at the age of fifteen. Although this had some drawbacks, I believe that it had more benefits.</p>'
                         '<p>One advantage of starting work early was that young people became responsible very quickly. This meant that they could support their families by earning their own money. '
                         'For example, my grandfather started work in a garage when he was fifteen, and he learned his job from experienced workers. As a result, he opened his own garage at the age of twenty-five.</p>'}]),
  dict(t='dict', title='The lighthouse school', segs=[[['Anna', 'Marta grew up on a [[remote]] island.']], [['Anna', 'Her father [[looked]] after the lighthouse.']],
                                                     [['Anna', 'She worked in a bakery and [[studied]] in the evenings.']], [['Anna', 'She was a strict but [[patient]] teacher.']],
                                                     [['Anna', 'In 1950, she received a national [[award]].']], [['Anna', 'Three [[generations]] learned to read at her [[school]].']]]),
  dict(t='warm', title='Word review', sub='12 more words of Unit 2', say='These twelve words were not in today’s test. Do you still remember them?',
       words=['sibling', 'social skills', 'attention', 'quarrel', 'housework', 'explorer', 'expedition', 'companion', 'fluent', 'set off', 'traditional', 'knowledge'])],
 lis=dict(t='listen', title='Extra listening – Chess in the library', sub='Multiple choice, Note completion · 10 questions', say='A radio reporter visits a chess club. Read the questions first!',
       rub='Questions 1–5: choose the correct letter, A, B or C. Questions 6–10: complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.',
       pre=[['In multiple choice, you often hear all three options. The answer is the one that …', ['you hear first', 'answers the question', 'is the longest'], 1, 'Cả ba lựa chọn thường đều được nhắc tới. Chỉ một cái trả lời đúng câu hỏi.'],
            ['Gap 8 – “starts at ___ p.m.” What do you write?', ['only the time, for example 2.15', 'the time and p.m.', 'the word afternoon'], 0, 'Đã có p.m. nên chỉ viết giờ.'],
            ['Question 3 asks about “the first lesson”. You will also hear the number of children now. Which do you choose?', ['the number now', 'the number at the first lesson', 'the biggest number'], 1, 'Đọc kỹ câu hỏi: buổi học đầu tiên.']],
       form='<h3>Questions 1–5</h3><div class="tfq mc"><p>{1:no} Why did Victor start the club?</p><p>A. He needed money.<br>B. He felt lonely after he retired.<br>C. The library asked him.</p>{1:abc}</div>'
            '<div class="tfq mc"><p>{2:no} The club meets on Wednesday afternoons because</p><p>A. the library is closed to other visitors then.<br>B. the room is cheaper then.<br>C. Victor is busy on other days.</p>{2:abc}</div>'
            '<div class="tfq mc"><p>{3:no} How many children came to the first lesson?</p><p>A. four<br>B. sixteen<br>C. twenty</p>{3:abc}</div>'
            '<div class="tfq mc"><p>{4:no} What do new members learn first?</p><p>A. how to win quickly<br>B. how each piece moves<br>C. famous games from the past</p>{4:abc}</div>'
            '<div class="tfq mc"><p>{5:no} What is the rule about phones?</p><p>A. Children must switch them off.<br>B. Children leave them at home.<br>C. Phones stay in a box by the door.</p>{5:abc}</div>'
            '<h3>Questions 6–10</h3><div class="notes"><h3>The Library Chess Club</h3><ul><li>age of members: 8 to {6}</li><li>cost: £ {7} a month</li><li>starts at {8} p.m.</li><li>bring: a {9}</li><li>new members need a {10} from their parents</li></ul></div>',
       ans=[['B'], ['A'], ['A'], ['B'], ['C'], ['14', 'fourteen'], ['3', 'three'], ['3.30', '3:30', 'half past three'], ['notebook'], ['letter']],
       ex=['Khi nghỉ hưu, ông thấy <b>lonely</b>.', 'Chiều thứ tư thư viện <b>không mở cửa cho khách khác</b>.', 'Only <b>four</b>. Hai mươi là số ông mong đợi, mười sáu là số hiện nay.', 'Ai cũng muốn thắng nhanh, nhưng lớp luôn bắt đầu bằng <b>cách đi của từng quân cờ</b>.',
           'phones stay in a <b>box by the door</b>.', 'between eight and <b>fourteen</b>.', '<b>Three</b> pounds a month.', 'half past three = <b>3.30</b>.', 'Just a <b>notebook</b>.', 'they need a <b>letter</b> from their parents.'],
       audio=[['Reporter', 'Welcome to People of Our Town. Today, I’m in the town library with Victor Hale. Victor, you’re seventy-two, and every Wednesday you teach children to play chess. How did it start?'],
              ['Man', 'Well, I was a bus driver for forty years. When I retired three years ago, I felt lonely. My wife told me to stop sitting at home and to teach somebody.'],
              ['Reporter', 'So you started a club?'], ['Man', 'Yes. I asked the library, and they gave us this room every Wednesday afternoon, when the library is closed to other visitors.'],
              ['Reporter', 'How many children came to the first lesson?'], ['Man', 'Only four. I expected twenty! But now we have sixteen, and that’s the maximum for this room.'],
              ['Reporter', 'What do they learn first?'], ['Man', 'Everybody wants to learn how to win quickly, but we always start with how each piece moves. You need to be patient to play chess.'],
              ['Reporter', 'Is it difficult to teach children?'], ['Man', 'Not at all. They work hard, and they ask a lot of questions. The only problem is their phones. So we have one rule: phones stay in a box by the door.'],
              ['Reporter', 'And do the children play against other clubs?'], ['Man', 'Not yet. But twice a year, they play against their parents. The children usually win.'],
              ['Reporter', 'That’s lovely. Now, tell me about the club. How old are the members?'], ['Man', 'They’re between eight and fourteen.'],
              ['Reporter', 'And does it cost anything?'], ['Man', 'Three pounds a month. That pays for the chess sets.'],
              ['Reporter', 'What time do you start?'], ['Man', 'At half past three, and we finish at about five.'],
              ['Reporter', 'Do the children need to bring anything?'], ['Man', 'Just a notebook. They write down their games.'],
              ['Reporter', 'And how can children join?'], ['Man', 'They can come to the library and ask for me. But they need a letter from their parents.'],
              ['Reporter', 'Victor Hale, thank you very much.']],
       post='What skill would you like to learn from an older person? Why?'),
 red=dict(t='read', timer=18, title='Extra reading – The postman of the high valley', sub='Flow-chart, short answers, True / False / Not Given · 12 questions · 18 minutes',
       say='A life story again. The flow-chart follows the order of time.',
       pre=[['Where do you usually find the year when a person was born?', ['in the last paragraph', 'near the beginning of the life story', 'in the title'], 1, 'Chuyện đời thường kể theo thứ tự thời gian.'],
            ['“How deep was the snow?” What kind of answer do you need?', ['a place', 'a measurement', 'a name'], 1, 'How deep: cần một số đo.'],
            ['The statement has a detail that the passage never mentions. You choose …', ['NOT GIVEN', 'FALSE', 'TRUE'], 0, 'Bài không nhắc tới: NOT GIVEN.']],
       ptitle='The postman of the high valley',
       text='<p>For thirty-two years, Emil Brandt was the only postman in the Tarn Valley, a remote area in the mountains with <span class="ev" data-q="8">eleven small villages</span>. There was no road between most of them, so Emil delivered the letters on foot. Every week, he walked about 120 kilometres.</p>\n'
            '<p>Emil was born in the valley in 1921. His father was a shepherd, and <span class="ev" data-q="1">Emil looked after the sheep</span> until he was sixteen. Then <span class="ev" data-q="2">he worked in a hotel kitchen</span> in the city, but he missed the mountains. <span class="ev" data-q="3">In 1946, he came home and took the job</span> at the post office.</p>\n'
            '<p>The work was hard. In winter, <span class="ev" data-q="7">the snow was often a metre deep</span>, and Emil left home before sunrise. However, he was more than a postman. Many people in the valley could not read well, so <span class="ev" data-q="6">Emil read their letters aloud</span> and wrote the answers for them. <span class="ev" data-q="4">He also carried medicine to old people</span> when the snow closed the paths, and he brought news from one village to the next.</p>\n'
            '<p>The people of the valley trusted him completely. <span class="ev" data-q="9">They gave him their keys when they travelled</span>, and children waited for him at the edge of every village. <span class="ev" data-q="10">Emil never married</span>, but he said that he had the largest family in the country.</p>\n'
            '<p>A road was built through the valley in 1975, and a van began to deliver the post. Emil retired three years later. He used his free time to <span class="ev" data-q="5">write a book</span> about the valley and its people. <span class="ev" data-q="12">It sold more copies in the region than any other book that year.</span> Today, walkers can follow the Postman’s Path, a 40-kilometre route between the villages.</p>',
       qtitle='Questions 1–12', rub='Questions 1–8: choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.',
       qs='<h3>Emil Brandt</h3><div class="flow"><div>Born in the Tarn Valley in 1921</div><div>Looked after his father’s {1} until the age of sixteen</div><div>Worked in a hotel {2} in the city</div><div>Became the postman of the valley in {3}</div>'
          '<div>Carried letters, news and {4} to people in the villages</div><div>Retired in 1978 and wrote a {5} about the valley</div></div>\n'
          '<h3>Answer the questions</h3><p>{6} What did Emil read aloud for people?</p><p>{7} How deep was the snow in winter?</p><p>{8} How many villages were there in the valley?</p>'
          '<h3>Questions 9–12</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{9:no} People asked Emil to look after their keys.</p>{9:tf}</div><div class="tfq"><p>{10:no} Emil’s wife helped him with his work.</p>{10:tf}</div>'
          '<div class="tfq"><p>{11:no} Emil learned to drive the post van.</p>{11:tf}</div><div class="tfq"><p>{12:no} Emil’s book was popular in the region.</p>{12:tf}</div>',
       ans=[['sheep'], ['kitchen'], ['1946'], ['medicine'], ['book'], ['their letters', 'letters'], ['a metre', 'one metre', '1 metre', 'metre'], ['eleven', '11'], ['TRUE'], ['FALSE'], ['NOT GIVEN'], ['TRUE']],
       ex=['Emil looked after the <b>sheep</b> until he was sixteen.', 'he worked in a hotel <b>kitchen</b>.', 'In <b>1946</b>, he came home and took the job.', 'He also carried <b>medicine</b> to old people.', 'write a <b>book</b> about the valley.',
           'Emil read <b>their letters</b> aloud.', 'the snow was often <b>a metre</b> deep.', '<b>eleven</b> small villages.', 'They gave him their keys when they travelled.', 'Emil never married: ông không có vợ.',
           'Bài chỉ nói có xe chở thư, không nói ai lái.', 'It sold more copies in the region than any other book that year.'],
       post='Why did the people of the valley trust Emil? Find two reasons in the text.'),
)

# ============================================================ p3 · Day 20 · luyện đề Unit 3
SEL = {'kind': 'table', 'title': 'How people travel to work in three towns (%)', 'cols': ['Selby', 'Denton', 'Corby'], 'rows': [['Car', 30, 55, 48], ['Train or bus', 50, 24, 12], ['Bicycle', 12, 15, 16], ['On foot', 8, 6, 24]]}
HOL = {'kind': 'table', 'title': 'How three groups of people travel on holiday (%)', 'cols': ['Students', 'Families', 'Retired people'], 'rows': [['Plane', 48, 30, 22], ['Car', 20, 46, 31], ['Train', 22, 14, 18], ['Coach', 10, 10, 29]]}

NEW['p3'] = dict(
 title='Unit 3 Test practice', en='Unit 3 Test practice', boo='quiz', unit=(3, 'Getting from A to B'), mins=[6, 20, 24, 20, 20],
 pages='Test practice with the words, question types and formulas of Unit 3 · no new words · bring your report about Selby, Denton and Corby',
 path=['The words of Unit 3 · forms and tables · matching information · sentence completion · Formulas 1–11',
       'One Listening part · one Reading passage in 20 minutes · a better body paragraph · Speaking Parts 1, 2 and 3 in pairs',
       'Unit 3 Challenge: a new table and a full report in 20 minutes'],
 book='Finish the pages of WB Unit 3 that you have not done yet', app='Speaking app: Part 2, a form of public transport that you often use',
 cls=[
  dict(t='warm', title='Warm-up – Words for today’s test', sub='10 words of Unit 3 that you will meet in today’s test', say='No new words today! Say each word before you turn the card over.',
       words=['passenger', 'luggage', 'carriage', 'platform', 'delay', 'crew', 'commute', 'rush hour', 'fare', 'reliable']),
  dict(t='listen', once=True, group='Listening', title='Listening – The grey bag', sub='Test practice · Form completion · 10 questions · listen once',
       say='This is like Part 1 of the test. Read the form for 30 seconds, then listen once.',
       rub='Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.',
       pre=[['Gap 1 is a surname. What must you do?', ['write what you think you hear', 'listen for the spelling and start with a capital letter', 'leave it empty'], 1, 'Tên riêng: nghe đánh vần và viết hoa chữ đầu.'],
            ['Gap 2 – “left Leeds at ___”. You will hear two times. Which one do you need?', ['the time when the train left', 'the time when the train arrived', 'the time now'], 0, 'Đọc kỹ từ trước chỗ trống: left.'],
            ['The speaker says a number, then says “No, wait”. What do you write?', ['the first number', 'the number after “No, wait”', 'both numbers'], 1, 'Người nói đổi ý: đáp án là thông tin sau cùng.']],
       form='<div class="notes"><h3>Central Station · Lost property report</h3><p><b>Passenger</b></p><ul><li>name: Daniel {1}</li></ul><p><b>The journey</b></p><ul><li>the train left Leeds at {2}</li><li>carriage number: {3}</li><li>the bag was on the floor, next to the {4}</li></ul>'
            '<p><b>The bag</b></p><ul><li>colour: {5}, with a black strap</li><li>inside: a laptop and a blue {6}</li></ul>'
            '<p><b>Collection</b></p><ul><li>the office is next to platform {7}</li><li>open today until {8} p.m.</li><li>bring: your train {9}</li><li>fee: £ {10}</li></ul></div>',
       ans=[['Ashdown'], ['7.45', '7:45', 'quarter to eight'], ['6', 'six'], ['door'], ['grey', 'gray'], ['jacket'], ['2', 'two'], ['6.30', '6:30', 'half past six'], ['ticket'], ['4', 'four']],
       ex=['Đánh vần A-S-H-D-O-W-N.', 'It left at quarter to eight = <b>7.45</b>. Ten past nine là giờ tàu đến.', 'Carriage five là toa yên tĩnh và đã kín chỗ. Anh ngồi ở carriage <b>six</b>.', 'on the floor, next to the <b>door</b>.',
           'a small <b>grey</b> bag with a black strap. Màu đen là của dây đeo.', 'My laptop, and a blue <b>jacket</b>.', 'next to platform <b>two</b>. Platform twelve là quầy vé.', 'Thường đóng lúc 5 giờ, nhưng hôm nay thứ sáu nên mở đến <b>half past six</b>.',
           'please bring your train <b>ticket</b>, để kiểm tra ngày đi.', 'a fee of <b>four</b> pounds. Hai bảng là cho túi không có laptop.'],
       audio=[['Woman', 'Lost property office, good morning. How can I help?'], ['Daniel', 'Hello. I left my bag on a train this morning.'],
              ['Woman', 'Oh dear. Let me take your details. What’s your name?'], ['Daniel', 'Daniel Ashdown. That’s A, S, H, D, O, W, N.'],
              ['Woman', 'Thank you, Mr Ashdown. Which train were you on?'], ['Daniel', 'The train from Leeds. It left at quarter to eight, and it arrived here at ten past nine. There was a short delay.'],
              ['Woman', 'So it left at seven forty-five. And where were you sitting?'], ['Daniel', 'In carriage five. No, wait. Five was the quiet carriage, and it was full. I was in carriage six.'],
              ['Woman', 'Carriage six. Where exactly did you leave the bag?'], ['Daniel', 'I didn’t put it with the other luggage. It was on the floor, next to the door.'],
              ['Woman', 'Next to the door. OK. Can you describe the bag?'], ['Daniel', 'It’s a small grey bag with a black strap.'],
              ['Woman', 'Grey, with a black strap. And what’s inside?'], ['Daniel', 'My laptop, and a blue jacket.'],
              ['Woman', 'A laptop and a jacket. One moment, please. Good news, Mr Ashdown. A passenger gave a grey bag to the crew, and it’s here.'], ['Daniel', 'That’s great! Where is your office?'],
              ['Woman', 'We’re in the station, next to platform two. Don’t go to platform twelve. That’s the ticket office.'], ['Daniel', 'Platform two. How late are you open today?'],
              ['Woman', 'We usually close at five, but today is Friday, so we’re open until half past six.'], ['Daniel', 'Half past six. Good, I can come after work. Do I need to bring anything?'],
              ['Woman', 'Yes, please bring your train ticket, so that we can check the date.'], ['Daniel', 'I still have it. Is there anything to pay?'],
              ['Woman', 'There’s a fee of four pounds. For bags without a laptop, it’s two pounds.'], ['Daniel', 'Four pounds is fine. Thank you so much!'], ['Woman', 'You’re welcome. See you this afternoon.']],
       post='Have you ever left something on a bus or a train? Tell your partner what happened.'),
  dict(t='read', timer=20, group='Reading', title='Reading – The city that travels by cable car', sub='Test practice · Matching information, Sentence completion, True / False / Not Given · 13 questions · 20 minutes',
       say='One passage, 13 questions, 20 minutes, like in the test. Do the sentences first, then the paragraphs: you will already know the text.',
       pre=[['In Matching information, the answers …', ['follow the order of the text', 'do not follow the order of the text', 'are always in paragraph A'], 1, 'Dạng nối thông tin không theo thứ tự bài đọc.'],
            ['“ONE WORD AND/OR A NUMBER”: which answer is wrong?', ['12 seconds', 'every twelve seconds', 'seconds'], 1, 'every twelve seconds là ba từ.'],
            ['Can you use the same paragraph letter twice?', ['Yes, if the instructions say so.', 'No, never.', 'Only for paragraph A.'], 0, 'Đọc kỹ đề: You can use a letter more than once.']],
       ptitle='The city that travels by cable car',
       text='<p><b>A</b> &nbsp;Valmora is a city of 900,000 people in the mountains. The rich centre lies at the bottom of the valley, while most workers live in neighbourhoods high on the hills. Twenty years ago, <span class="ev" data-q="6">the commute from the hills to the centre took about 90 minutes</span>. <span class="ev" data-q="4">The roads were narrow, and the old buses were stuck in traffic jams every rush hour.</span></p>\n'
            '<p><b>B</b> &nbsp;<span class="ev" data-q="1">The city could not build a metro, because tunnels under the mountains were too expensive.</span> Instead, in 2009, engineers suggested an idea from the ski resorts: cable cars. <span class="ev" data-q="10">Many residents laughed. “Cable cars are for tourists, not for workers,” one newspaper wrote.</span></p>\n'
            '<p><b>C</b> &nbsp;The first line opened in 2012. Each cabin carries ten passengers, and <span class="ev" data-q="7">one leaves every twelve seconds</span>, so nobody has to wait for long. The journey from the highest station to the centre takes only 14 minutes. <span class="ev" data-q="5">The fare is the same as a bus ticket</span>, and passengers can change to a bus without paying again.</p>\n'
            '<p><b>D</b> &nbsp;Today, the network has five lines and <span class="ev" data-q="2">carries 200,000 passengers a day</span>. The cabins are electric, so they are quiet and do not make the air dirty. They are also reliable: <span class="ev" data-q="8">the system only stops during storms</span>, on about three days a year. Around the stations in the hills, the city built libraries, parks and sports fields, and new shops opened.</p>\n'
            '<p><b>E</b> &nbsp;Not everything is perfect. In rush hour, people sometimes wait for 20 minutes at the busiest stations, and <span class="ev" data-q="9">the cabins have no space for bicycles</span> or large luggage. However, most residents are satisfied. <span class="ev" data-q="3">“I used to leave home at five,” says a nurse who lives on the hill. “Now I have breakfast with my children.”</span> <span class="ev" data-q="13">Visitors from more than 30 cities have come to study the system.</span></p>',
       qtitle='Questions 1–5', rub='The passage has five paragraphs, A–E. Which paragraph contains each piece of information? You can use a letter more than once.',
       qs='<p>{1} a reason why a metro was not possible</p><p>{2} the number of people who use the system each day</p><p>{3} an example of how one person’s morning has changed</p><p>{4} a description of the roads in the past</p><p>{5} information about the price of a ticket</p>'
          '<h3>Questions 6–9</h3><p>Complete the sentences. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.</p>'
          '<p>In the past, people from the hills needed about {6} minutes to reach the centre.</p><p>A cabin leaves the station every twelve {7}.</p><p>The system does not work during {8}.</p><p>Passengers cannot take large luggage or {9} into the cabins.</p>'
          '<h3>Questions 10–13</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{10:no} At first, many residents did not think that cable cars were a serious idea.</p>{10:tf}</div><div class="tfq"><p>{11:no} A cable car ticket costs more than a bus ticket.</p>{11:tf}</div>'
          '<div class="tfq"><p>{12:no} A company from another country built the cable cars.</p>{12:tf}</div><div class="tfq"><p>{13:no} Other cities are interested in Valmora’s system.</p>{13:tf}</div>',
       ans=[['B'], ['D'], ['E'], ['A'], ['C'], ['90', 'ninety'], ['seconds'], ['storms'], ['bicycles'], ['TRUE'], ['FALSE'], ['NOT GIVEN'], ['TRUE']],
       ex=['Đoạn <b>B</b>: tunnels under the mountains were too expensive.', 'Đoạn <b>D</b>: carries 200,000 passengers a day.', 'Đoạn <b>E</b>: a nurse … “Now I have breakfast with my children.”', 'Đoạn <b>A</b>: The roads were narrow.', 'Đoạn <b>C</b>: The fare is the same as a bus ticket.',
           'the commute … took about <b>90</b> minutes.', 'one leaves every twelve <b>seconds</b>.', 'the system only stops during <b>storms</b>.', 'no space for <b>bicycles</b> or large luggage.',
           'Many residents laughed: họ không coi đó là ý tưởng nghiêm túc.', 'The fare is the same as a bus ticket: trái với đề.', 'Bài không nói ai xây hệ thống.', 'Visitors from more than 30 cities have come to study the system.'],
       post='Would cable cars be a good idea for your city? Give one reason.'),
  dict(t='page', group='Writing Task 1', boo='report', title='Writing Task 1 – A better body paragraph', sub='Correct ten mistakes · rewrite one paragraph of your report about three towns',
       say='Your teacher has marked your report about Selby, Denton and Corby. Today, you make one paragraph better!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'Find and correct · 10 questions', 'chart': SEL, 'r': '🔎 Each sentence has ONE mistake. Correct it. Check the numbers against the table!',
                'qs': [('“The table <u>compare</u> how people travel to work in three towns.” Correct: [[compares]]', 'The table là số ít: compares.'),
                       ('“In Denton, the car is the most common way to travel, <u>in</u> 55%.” Correct: [[at]] 55%', 'at + số.'),
                       ('“The figure for cars is higher in Denton <u>then</u> in Selby.” Correct: [[than]]', 'So sánh hơn: than.'),
                       ('“The figure for trains and buses in Selby is twice as high <u>than</u> the figure in Denton.” Correct: [[as]]', 'Công thức 2: twice as high as.'),
                       ('“The figures for bicycles <u>is</u> similar in the three towns.” Correct: [[are]]', 'Chủ ngữ là The figures: số nhiều.'),
                       ('“Walking is <u>most</u> common in Corby than in Denton.” Correct: [[more]]', 'So sánh hai nơi: more common … than.'),
                       ('“Overall, the car is the most popular in Denton and Corby, <u>during</u> public transport is the most popular in Selby.” Correct: [[while]]', 'Công thức 8: …, while …'),
                       ('“The car is the highest in Denton, at 55%, <u>compare</u> with 48% in Corby and 30% in Selby.” Correct: [[compared]]', 'Công thức 11: compared with.'),
                       ('“Overall, 55% of people in Denton travel by car and 50% of people in Selby take the train or the bus.” What is wrong with this overview?', 'It has numbers.|It is too short.|It has no verb.', 'Overview không có số.'),
                       ('~In contrast, only six percent of people walk to work in Denton.', 'In contrast: ngược lại.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Rewrite one body paragraph', 'min': 55, 'chart': SEL,
                'task': '<p><b>Open your report about Selby, Denton and Corby with your teacher’s comments.</b> Choose the body paragraph with more mistakes and write it again.</p>'
                        '<p><b>No report today?</b> Rewrite this student’s paragraph. It has six mistakes.</p>'
                        '<p><i>Looking first at cars and public transport, the car is the most common in Denton, in 55%, compare with 48% in Corby and 30% in Selby. In contrast, trains and buses is more popular in Selby then in the other towns, at 50%. This figure is about twice as high than the figure for Denton, which are 24%.</i></p>',
                'steps': [('My teacher’s comments', 'Copy the two most important comments, or write the six mistakes that you found.', 10), ('My new paragraph', 'Two rows of the table: **… is the highest in … , at …%, compared with** … · **In contrast,** … · **twice as high as** …', 45)],
                'check': ['I corrected every mistake that my teacher marked', 'Every number is the same as in the table', '<b>at</b> before a number, <b>than</b> after higher or lower', 'I used <b>compared with</b>, <b>In contrast</b> or <b>twice as … as</b>'],
                'model': '<p><b>The student’s paragraph without mistakes:</b></p><p>Looking first at cars and public transport, the car is the most common in Denton, <b>at</b> 55%, <b>compared</b> with 48% in Corby and 30% in Selby. '
                         'In contrast, trains and buses <b>are</b> more popular in Selby <b>than</b> in the other towns, at 50%. This figure is about twice as high <b>as</b> the figure for Denton, which <b>is</b> 24%.</p>'}]),
  dict(t='page', group='Speaking', boo='speak', title='Speaking – Parts 1, 2 and 3 as in the test', sub='In pairs: examiner and candidate · about 9 minutes each',
       say='One of you is the examiner. The examiner reads the questions and watches the clock. Then change!',
       blocks=[{'b': 'text', 'html': '<h3>Part 1 · 3 minutes</h3><p><b>Getting around</b></p><ol class="cues"><li>How long is your journey to school or work?</li><li>Is public transport reliable where you live?</li></ol>'
                                    '<p><b>Travelling</b></p><ol class="cues"><li>Do you prefer short trips or long journeys?</li><li>What do you usually do during a long journey?</li></ol>'},
               {'b': 'text', 'html': '<h3>Part 2 · 3 minutes</h3><p>You have <b>one minute</b> to prepare and <b>one to two minutes</b> to speak.</p><p><b>Describe a form of public transport that you often use.</b></p><p>You should say:</p>'
                                    '<ul class="cues"><li>what it is</li><li>when you use it</li><li>what the journey is like</li></ul><p>and explain why you use it.</p>'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>Part 3 · 3 minutes</h3><p><b>Compare the two things</b>, then give <b>your opinion</b> and <b>a reason</b>.</p><ol class="cues"><li>Which is better for a big city: more buses or more roads for cars?</li><li>Is it better to travel by train or by plane in your country?</li></ol>'
                                    '<h3>The examiner checks</h3><ul class="cues"><li>Part 1: every answer has at least three sentences.</li><li>Part 2: all four points are there, and the talk is longer than one minute.</li><li>Part 3: the candidate compares the two things before giving an opinion.</li><li>The candidate uses at least five words of Unit 3.</li></ul>'
                                    '<h3>After the test</h3><p>Examiner, tell your partner <b>one thing that was good</b> and <b>one thing to do better</b>. Then change roles.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='tick', title='After the test – What kind of word is missing?', sub='Look at the words around the gap before you read or listen · 20 questions',
       say='Good test-takers guess the kind of word first: a number, a noun, a verb or an adjective. Then they find it.',
       blocks=[{'b': 'set', 'tag': 'Practice', 'title': 'What kind of word? · 20 questions', 'r': '🔎 Questions 1–10: choose the kind of word. Questions 11–19: write the Unit 3 word.',
                'qs': [('“The fare is ___ pounds.” What is missing?', 'a number|an adjective|a verb', 'Trước pounds là một con số.'),
                       ('“Passengers must not leave their ___ on the platform.” What is missing?', 'a noun|a verb|an adverb', 'Sau their là danh từ.'),
                       ('“The new buses are quiet and very ___.” What is missing?', 'an adjective|a noun|a number', 'Sau very là tính từ.'),
                       ('“The first cabin ___ at six o’clock.” What is missing?', 'a verb|a noun|an adjective', 'Sau chủ ngữ The first cabin là động từ.'),
                       ('“The journey takes ___ minutes.” What is missing?', 'a number|a place|an adjective', 'Trước minutes là một con số.'),
                       ('“The office is next to the ___.” What is missing?', 'a noun|an adjective|a verb', 'Sau the là danh từ.'),
                       ('“Many people ___ to the city centre by cable car.” What is missing?', 'a verb|a noun|a number', 'Sau chủ ngữ Many people là động từ.'),
                       ('“The ___ stopped the train because of the storm.” What is missing?', 'a person or a group of people|a time|a colour', 'Chủ ngữ làm hành động stopped: người hoặc nhóm người.'),
                       ('“There was a long ___ because of the snow.” What is missing?', 'a noun|a verb|an adverb', 'Sau a long là danh từ.'),
                       ('The limit is ONE WORD AND/OR A NUMBER. Which answer is wrong?', 'the twelve seconds|12 seconds|seconds', 'the twelve seconds là ba từ.'),
                       ('People who travel on a bus, a train or a plane are [[passengers]].', 'passenger: hành khách.'),
                       ('The money that you pay for a journey is the [[fare]].', 'fare: tiền vé.'),
                       ('The busiest time of the day on the roads is the rush [[hour]].', 'rush hour: giờ cao điểm.'),
                       ('A train that always comes on time is [[reliable]].', 'reliable: đáng tin cậy.'),
                       ('The bags that you take on a journey are your [[luggage]].', 'luggage: hành lý. Danh từ không đếm được.'),
                       ('When a train is late, there is a [[delay]].', 'delay: sự chậm trễ.'),
                       ('One part of a train where passengers sit is a [[carriage]].', 'carriage: toa tàu.'),
                       ('The people who work on a plane or a ship are the [[crew]].', 'crew: tổ lái, phi hành đoàn.'),
                       ('To travel to work every day is to [[commute]].', 'commute: đi làm hằng ngày.'),
                       ('~The cable car is the most reliable way to travel.', 'the most reliable: so sánh nhất.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing – Holiday travel (introduction, overview and Body 1)', sub='Formulas 1–11 on a new table · 12 questions · write three paragraphs',
       say='A new table, the same formulas. Check every number against the table before you write it!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'The formulas on a new table · 12 questions', 'chart': HOL, 'r': '📊 Look at the table and answer.',
                'qs': [('The table [[compares]] how three groups of people travel on holiday. (compare)', 'The table là số ít: compares.'),
                       ('Which sentence is a good overview?', 'Overall, the plane is the most popular among students, while the car is the most popular in the other two groups.|Overall, 48% of students travel by plane.|Overall, the table has three columns and four rows.', 'Overview nêu điểm nổi bật nhất và không có số.'),
                       ('It is also [[clear]] that the coach is much more common among retired people.', 'Công thức 9: It is also clear that …'),
                       ('Among students, the plane is the most common way to travel, [[at]] 48%.', 'at + số.'),
                       ('The plane is ___ among students than among retired people.', 'more common|most common|common', 'So sánh hai nhóm: more common … than.'),
                       ('The figure for the plane among students (48%) is about ___ the figure for retired people (22%).', 'twice as high as|half as high as|similar to', '48 gần gấp đôi 22.'),
                       ('The figures for the train are [[similar]] in the three groups, at 22%, 14% and 18%.', 'Công thức 3: A and B are similar.'),
                       ('The car is the highest among families, at 46%, [[compared]] with 31% for retired people and 20% for students.', 'Công thức 11: compared with.'),
                       ('In [[contrast]], only 20% of students travel by car.', 'In contrast: ngược lại.'),
                       ('Which rows go into Body 1 (the biggest things)?', 'the plane and the car|the train and the coach|only the coach', 'Body 1: hai hàng có các số lớn nhất.'),
                       ('Only 10% of students travel by coach, which is ___ figure in the table.', 'the lowest|the highest|the most', '10% là số nhỏ nhất trong bảng.'),
                       ('~The car is more common among families than among students.', 'more common … than: so sánh hơn.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write the introduction, the overview and Body 1', 'min': 80, 'chart': HOL,
                'task': '<p>The table below shows how three groups of people travel when they go on holiday.</p><p>Write the introduction, the overview and Body 1.</p>',
                'steps': [['Introduction', '**The table compares** how …', 15], ['Overview', '**Overall,** … **while** … · **It is also clear that** … (no numbers)', 30],
                          ['Body 1', 'The plane and the car: **… is the highest among …, at …%, compared with** … · **In contrast,** …', 35]],
                'check': ['The introduction says the task in new words', 'No numbers in the overview', 'Body 1 compares across the row', 'Every number is the same as in the table'],
                'model': '<p>The table compares how three groups of people travel when they go on holiday.</p><p>Overall, the plane is the most popular among students, while the car is the most popular in the other two groups. It is also clear that the coach is much more common among retired people.</p>'
                         '<p>Looking first at the plane and the car, the plane is the highest among students, at 48%, compared with 30% for families and 22% for retired people. In contrast, the car is the most common among families, at 46%, which is more than twice as high as the figure for students (20%).</p>'}]),
  dict(t='dict', title='The cable car city', segs=[[['Ben', 'The [[commute]] to the centre took ninety minutes.']], [['Ben', 'The old buses were stuck in [[traffic]] jams.']],
                                                  [['Ben', 'Each cabin carries ten [[passengers]].']], [['Ben', 'The [[fare]] is the same as a bus ticket.']],
                                                  [['Ben', 'The cable cars are quiet and [[reliable]].']], [['Ben', 'There is no space for large [[luggage]].']]]),
  dict(t='warm', title='Word review', sub='12 more words of Unit 3', say='These twelve words were not in today’s test. Do you still remember them?',
       words=['journey', 'trip', 'vehicle', 'traffic jam', 'convenient', 'comfortable', 'electric', 'battery', 'fuel', 'engine', 'pedestrian', 'pavement'])],
 lis=dict(t='listen', title='Extra listening – Three ways to the airport', sub='Table completion, Multiple choice · 10 questions', say='A traveller asks for help at an information desk. Read the table first: what kind of answer is each gap?',
       rub='Questions 1–6: complete the table. Write ONE WORD AND/OR A NUMBER for each answer. Questions 7–10: choose the correct letter, A, B or C.',
       pre=[['Gap 2 is in the column “Journey time”. What kind of answer is it?', ['a price', 'a number of minutes', 'a place'], 1, 'Cột Journey time: số phút.'],
            ['Gap 6 – “the market ___”. What kind of word is missing?', ['a place', 'a time', 'a price'], 0, 'Cột Leaves from: nơi xe xuất phát.'],
            ['In multiple choice, the speakers often talk about all three options. The answer is …', ['the option you hear first', 'the option that answers the question', 'the longest option'], 1, 'Cả ba lựa chọn đều được nhắc tới. Chỉ một cái trả lời đúng câu hỏi.']],
       form='<h3>Questions 1–6</h3><table class="qt2"><thead><tr><th>Transport</th><th>Journey time</th><th>Price</th><th>Leaves from</th></tr></thead><tbody>\n'
            '<tr><th>Taxi</th><td>25 minutes</td><td>about £ {1}</td><td>your hotel</td></tr>\n<tr><th>Train</th><td>{2} minutes</td><td>£9</td><td>platform {3}</td></tr>\n'
            '<tr><th>Coach</th><td>{4} minutes</td><td>£ {5}</td><td>the market {6}</td></tr></tbody></table>'
            '<h3>Questions 7–10</h3><div class="tfq mc"><p>{7:no} Why is a taxi not a good idea today?</p><p>A. It is too expensive for the woman.<br>B. It can be very slow in rush hour.<br>C. It has no space for her suitcases.</p>{7:abc}</div>'
            '<div class="tfq mc"><p>{8:no} What is the problem with the train today?</p><p>A. It is full.<br>B. There are delays.<br>C. It does not stop at the airport.</p>{8:abc}</div>'
            '<div class="tfq mc"><p>{9:no} The woman’s plane takes off at</p><p>A. ten to four.<br>B. quarter past four.<br>C. quarter past six.</p>{9:abc}</div>'
            '<div class="tfq mc"><p>{10:no} How does the woman decide to travel?</p><p>A. by taxi<br>B. by train<br>C. by coach</p>{10:abc}</div>',
       ans=[['40', 'forty'], ['35', 'thirty-five'], ['7', 'seven'], ['50', 'fifty'], ['6', 'six'], ['square'], ['B'], ['B'], ['C'], ['C']],
       ex=['About <b>40</b> pounds.', 'It’s nine pounds, and it takes <b>35</b> minutes.', 'platform <b>seven</b>. Platform one là của tàu trong thành phố.', 'The coach is slower. It takes <b>50</b> minutes. Hai mươi phút là khoảng cách giữa hai chuyến tàu.',
           'it’s the cheapest, at <b>six</b> pounds.', 'the market <b>square</b>, just behind this office.', 'In a traffic jam, the taxi can take an hour.', 'today there are <b>delays</b> on that line.',
           'It takes off at <b>quarter past six</b>. Quarter past four là giờ cô phải có mặt ở sân bay.', 'The <b>coach</b>, then.'],
       audio=[['Lena', 'Excuse me. What’s the best way to get to the airport from here?'], ['Ben', 'There are three ways: taxi, train or coach. A taxi takes about 25 minutes when the roads are empty, and it comes to your hotel.'],
              ['Lena', 'How much is a taxi?'], ['Ben', 'About 40 pounds.'],
              ['Lena', 'Forty! And the train?'], ['Ben', 'The train is much cheaper. It’s nine pounds, and it takes 35 minutes.'],
              ['Lena', 'Where does it leave from?'], ['Ben', 'From platform seven at the central station. Not platform one. That’s for the city trains. There’s a train every 20 minutes.'],
              ['Lena', 'And the coach?'], ['Ben', 'The coach is slower. It takes 50 minutes. But it’s the cheapest, at six pounds.'],
              ['Lena', 'Six pounds. That’s cheap. Where is the coach stop?'], ['Ben', 'The coach leaves from the market square, just behind this office. There’s one every hour.'],
              ['Lena', 'Hmm. I have two big suitcases, so a taxi is convenient.'], ['Ben', 'Yes, but be careful. It’s nearly rush hour. In a traffic jam, the taxi can take an hour. Then it’s slower than the coach, because coaches use the bus lane.'],
              ['Lena', 'Oh. Then no taxi. What about the train?'], ['Ben', 'Usually, I recommend the train. But today there are delays on that line.'],
              ['Lena', 'I don’t want to miss my plane. It takes off at quarter past six, and I have to be there two hours before.'], ['Ben', 'So you need to be at the airport at quarter past four. It’s ten to three now. The next coach is at three o’clock, and it arrives at ten to four.'],
              ['Lena', 'Perfect. The coach, then. Can I buy a ticket here?'], ['Ben', 'Yes. That’s six pounds, please.']],
       post='How do people get to the airport in your city? Which way is the most reliable?'),
 red=dict(t='read', timer=18, title='Extra reading – The two-minute flight', sub='Sentence completion, Multiple choice, True / False / Not Given · 12 questions · 18 minutes',
       say='A very short flight and a very small plane. Read the questions first, then look for the numbers.',
       pre=[['Sentence completion: the answers …', ['follow the order of the text', 'are all in the first paragraph', 'are never numbers'], 0, 'Dạng điền câu đi theo thứ tự bài đọc.'],
            ['“The plane has seats for ___ passengers.” What kind of answer is it?', ['a number', 'an adjective', 'a place'], 0, 'Trước passengers là một con số.'],
            ['The text says nothing about the statement. You choose …', ['FALSE', 'NOT GIVEN', 'TRUE'], 1, 'Bài không nhắc tới: NOT GIVEN.']],
       ptitle='The two-minute flight',
       text='<p>Most passengers hope that their flight will be short. On the route between the islands of Farsay and Little Farsay, it certainly is. <span class="ev" data-q="1">The distance is only three kilometres</span>, and the plane is in the air for about two minutes. When the wind is behind the plane, <span class="ev" data-q="9">the journey can take less than 60 seconds</span>.</p>\n'
            '<p>The plane is small. <span class="ev" data-q="2">It carries eight passengers</span> and has one pilot, but no cabin crew. There is no time for drinks or films. <span class="ev" data-q="6">Passengers sit right behind the pilot, so they can watch everything that he or she does.</span> Luggage goes in a small space at the back, and <span class="ev" data-q="10">heavy bags sometimes have to wait for the next flight</span>.</p>\n'
            '<p>Why do people fly such a short distance? Little Farsay has only 70 residents, and there is no bridge. <span class="ev" data-q="3">The ferry takes 25 minutes</span>, but <span class="ev" data-q="7">it cannot leave the harbour in bad weather</span>, which is common in winter. The plane is more reliable: it flies on about 340 days a year.</p>\n'
            '<p>The passengers are not usually tourists. <span class="ev" data-q="4">The island’s two teachers commute by plane every morning</span>, because they live on Farsay. <span class="ev" data-q="11">The doctor comes every Tuesday</span>, and the bank manager comes once a month. Older pupils fly in the other direction, to the secondary school. <span class="ev" data-q="8">For residents, the fare is very low, because the government pays part of it.</span></p>\n'
            '<p>Tourists pay the full fare, but many think that it is worth it. After the flight, <span class="ev" data-q="5">the pilot gives every visitor a certificate</span> with the date and the flight time. Pilots like the route, too. “On a long flight, the computer does most of the work,” says one of them. “Here, I really fly.”</p>',
       qtitle='Questions 1–5', rub='Complete the sentences. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.',
       qs='<p>The two islands are {1} kilometres apart.</p><p>The plane has seats for {2} passengers.</p><p>The journey by ferry lasts {3} minutes.</p><p>Two {4} travel to work on the plane every morning.</p><p>Visitors receive a {5} from the pilot.</p>'
          '<h3>Questions 6–8</h3><p>Choose the correct letter, A, B or C.</p>'
          '<div class="tfq mc"><p>{6:no} What can passengers do during the flight?</p><p>A. watch a film<br>B. watch the pilot at work<br>C. have a drink</p>{6:abc}</div>'
          '<div class="tfq mc"><p>{7:no} Why is the plane more reliable than the ferry?</p><p>A. The ferry is very old.<br>B. The ferry cannot leave in bad weather.<br>C. The plane is bigger than the ferry.</p>{7:abc}</div>'
          '<div class="tfq mc"><p>{8:no} Why is the fare low for residents?</p><p>A. The government pays part of it.<br>B. They buy a ticket for the whole year.<br>C. The pilot is their neighbour.</p>{8:abc}</div>'
          '<h3>Questions 9–12</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{9:no} The flight always takes exactly two minutes.</p>{9:tf}</div><div class="tfq"><p>{10:no} Heavy luggage always travels on the same plane as its owner.</p>{10:tf}</div>'
          '<div class="tfq"><p>{11:no} The doctor visits Little Farsay once a week.</p>{11:tf}</div><div class="tfq"><p>{12:no} Pilots earn more money on this route than on long flights.</p>{12:tf}</div>',
       ans=[['three', '3'], ['eight', '8'], ['25', 'twenty-five'], ['teachers'], ['certificate'], ['B'], ['B'], ['A'], ['FALSE'], ['FALSE'], ['TRUE'], ['NOT GIVEN']],
       ex=['The distance is only <b>three</b> kilometres.', 'It carries <b>eight</b> passengers.', 'The ferry takes <b>25</b> minutes.', 'The island’s two <b>teachers</b> commute by plane.', 'the pilot gives every visitor a <b>certificate</b>.',
           'they can watch everything that he or she does.', 'it cannot leave the harbour in bad weather.', 'the government pays part of it.',
           'the journey can take less than 60 seconds: không phải lúc nào cũng đúng hai phút.', 'heavy bags sometimes have to wait for the next flight: trái với đề.', 'The doctor comes every Tuesday: mỗi tuần một lần.', 'Bài không nói gì về lương của phi công.'],
       post='Would you like to take this flight? Why or why not?'),
)

# ============================================================ p4 · Day 26 · luyện đề Unit 4
NEW['p4'] = dict(
 title='Unit 4 Test practice', en='Unit 4 Test practice', boo='quiz', unit=(4, 'It was all new once'), mins=[6, 20, 24, 20, 20],
 pages='Test practice with the words, question types and formulas of Unit 4 · no new words · bring your essay about household inventions',
 path=['The words of Unit 4 · multiple choice · notes and summaries · True / False / Not Given · Formulas 1–12',
       'One Listening part · one Reading passage in 20 minutes · a better body paragraph · Speaking Parts 1, 2 and 3 in pairs',
       'Unit 4 Challenge: the conclusion and a full opinion essay in 40 minutes'],
 book='Finish the pages of WB Unit 4 that you have not done yet', app='Speaking app: Part 2, a time when something that you owned stopped working',
 cls=[
  dict(t='warm', title='Warm-up – Words for today’s test', sub='10 words of Unit 4 that you will meet in today’s test', say='No new words today! Say each word before you turn the card over.',
       words=['invention', 'device', 'design', 'feature', 'customer', 'product', 'success', 'melt', 'temperature', 'popular']),
  dict(t='listen', once=True, group='Listening', title='Listening – A tour of the crayon factory', sub='Test practice · Multiple choice, Note completion · 10 questions · listen once',
       say='This is like Part 2 of the test: one person speaks. Read the questions for 30 seconds, then listen once.',
       rub='Questions 1–4: choose the correct letter, A, B or C. Questions 5–10: complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.',
       pre=[['In Part 2, how many people speak?', ['one', 'two', 'four'], 0, 'Part 2 thường là một người nói: hướng dẫn viên, người giới thiệu.'],
            ['Question 1 asks what the company made “first”. You will also hear what it makes today. Which do you choose?', ['what it makes today', 'what it made at the beginning', 'the last thing you hear'], 1, 'Đọc kỹ câu hỏi: first.'],
            ['Gap 6 – “at ___ degrees”. What kind of answer is it?', ['a number', 'a colour', 'a room'], 0, 'Trước degrees là một con số.']],
       form='<h3>Questions 1–4</h3><div class="tfq mc"><p>{1:no} What did the company make first?</p><p>A. crayons<br>B. candles<br>C. coloured paper</p>{1:abc}</div>'
            '<div class="tfq mc"><p>{2:no} Who buys most of the crayons today?</p><p>A. offices<br>B. artists<br>C. schools</p>{2:abc}</div>'
            '<div class="tfq mc"><p>{3:no} Visitors must stay behind the red line because</p><p>A. the machines are hot.<br>B. the floor is wet.<br>C. the workers are busy.</p>{3:abc}</div>'
            '<div class="tfq mc"><p>{4:no} Where can visitors NOT take photos?</p><p>A. in the first room<br>B. in the design room<br>C. in the shop</p>{4:abc}</div>'
            '<h3>Questions 5–10</h3><div class="notes"><h3>The factory tour</h3><ul><li>the tour lasts {5} minutes</li><li>Room 1: a machine melts the wax at {6} degrees</li><li>Room 2: number of colours: {7}</li><li>the most popular colour: {8}</li>'
            '<li>the shop: a free {9} for every visitor</li><li>a box of twelve crayons costs £ {10}</li></ul></div>',
       ans=[['B'], ['C'], ['A'], ['B'], ['45', 'forty-five'], ['80', 'eighty'], ['64', 'sixty-four'], ['blue'], ['notebook'], ['3', 'three']],
       ex=['At that time, it didn’t make crayons. It made <b>candles</b>.', 'our biggest customers are <b>schools</b>.', 'because the machines are very <b>hot</b>.', 'everywhere except in the <b>design room</b>.',
           'The tour takes about <b>45</b> minutes.', 'at a temperature of <b>80</b> degrees.', 'We make <b>64</b> colours.', '<b>blue</b> is the most popular.', 'Every visitor gets a free <b>notebook</b>.', 'costs only <b>three</b> pounds.'],
       audio=[['Woman', 'Good morning, everybody, and welcome to the Tolman crayon factory. My name is Jenna, and I’m your guide today.'],
              ['Woman', 'First, a little history. The company started in 1921. At that time, it didn’t make crayons. It made candles. But in 1930, a school asked the owner for a thousand coloured crayons, and he said yes.'],
              ['Woman', 'The crayons were a great success, and a few years later, the company stopped making candles. Today, we make two million crayons a week. Offices and artists buy some of them, but our biggest customers are schools.'],
              ['Woman', 'Now, two rules for today. Please stay behind the red line, because the machines are very hot. And you can take photos everywhere except in the design room. We are working on a new product there, and it is still a secret.'],
              ['Woman', 'The tour takes about 45 minutes. Let me tell you what you will see. In the first room, a machine melts the wax at a temperature of 80 degrees.'],
              ['Woman', 'In the second room, we add the colour. We make 64 colours, and blue is the most popular. Then the crayons cool down in cold water.'],
              ['Woman', 'In the last room, a machine puts a paper label on every crayon. Before 1950, workers did that by hand!'],
              ['Woman', 'At the end of the tour, we visit the factory shop. Every visitor gets a free notebook, and a box of twelve crayons costs only three pounds.'],
              ['Woman', 'Are there any questions? No? Then let’s start.']],
       post='Which factory would you like to visit? Tell your partner why.'),
  dict(t='read', timer=20, group='Reading', title='Reading – Eyes on the road', sub='Test practice · Summary completion, Multiple choice, True / False / Not Given · 13 questions · 20 minutes',
       say='One passage, 13 questions, 20 minutes, like in the test. Read the summary first: it tells you the whole story in five lines.',
       pre=[['A summary of the passage usually follows …', ['the order of the text', 'no order', 'the order of the alphabet'], 0, 'Tóm tắt đi theo thứ tự bài đọc.'],
            ['“ONE WORD AND/OR A NUMBER”: which answer is wrong?', ['1935', 'the war', 'glass'], 1, 'the war là hai từ. Chỉ viết war.'],
            ['In multiple choice, a wrong option often …', ['uses words from the text, but does not answer the question', 'is very short', 'has a number'], 0, 'Lựa chọn sai thường có từ giống trong bài nhưng không trả lời đúng câu hỏi.']],
       ptitle='Eyes on the road',
       text='<p>On a foggy night in 1933, Percy Shaw was driving home along a dark road in the north of England. He repaired roads for a living, and he knew this one well. Usually, he followed <span class="ev" data-q="1">the shiny metal tram lines</span> in the road to find his way. <span class="ev" data-q="6">But that week, workers took the tram lines away</span>, and Percy could see nothing.</p>\n'
            '<p>Suddenly, two small lights appeared in front of him. They were <span class="ev" data-q="2">the eyes of a cat</span>, <span class="ev" data-q="7">which was sitting on a fence</span>. The light of his car shone on the cat’s eyes, and the eyes sent the light back. Percy stopped the car. He was only a few metres from the edge of the road, with a steep hill below. The cat saved his life, and it gave him an idea.</p>\n'
            '<p><span class="ev" data-q="10">Percy worked on the idea for a year.</span> His invention had <span class="ev" data-q="3">two glass balls</span> inside a strong rubber case. He put the devices into the middle of the road. At night, they sent the light of a car back to the driver and showed the way. The design had a clever feature: <span class="ev" data-q="8">when a car drove over the device, the rubber pushed the glass down and cleaned it</span>, like an eye that closes.</p>\n'
            '<p><span class="ev" data-q="4">In 1935, Percy started a company</span>, but few people bought his product at first. Then, <span class="ev" data-q="5">during the war</span>, <span class="ev" data-q="9">the street lights in British towns were turned off at night</span>, and drivers needed help. Suddenly, the government ordered thousands of “cat’s eyes”. After the war, Percy’s factory made more than a million of them every year and sent them all over the world.</p>\n'
            '<p>Percy became rich, but he did not change his life. <span class="ev" data-q="12">He lived in the same house until he died in 1976.</span> He had no carpets and no curtains, but he had four televisions, which were always on. <span class="ev" data-q="13">The cat’s eyes on our roads today still follow his design.</span></p>',
       qtitle='Questions 1–5', rub='Complete the summary. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.',
       qs='<div class="notes"><h3>The story of the cat’s eye</h3><p>At night, Percy Shaw usually followed the tram {1} in the road. One foggy night, he could not see the road, but he saw the eyes of a {2}. A year later, he made a device with two {3} balls in a rubber case. '
          'He started a company in {4}. At first, his product was not popular, but it became a success during the {5}.</p></div>'
          '<h3>Questions 6–9</h3><p>Choose the correct letter, A, B or C.</p>'
          '<div class="tfq mc"><p>{6:no} Why could Percy not follow the tram lines that night?</p><p>A. They were under the snow.<br>B. Workers took them away that week.<br>C. His car had no lights.</p>{6:abc}</div>'
          '<div class="tfq mc"><p>{7:no} Where was the cat?</p><p>A. in the middle of the road<br>B. in Percy’s car<br>C. on a fence</p>{7:abc}</div>'
          '<div class="tfq mc"><p>{8:no} What happens when a car drives over a cat’s eye?</p><p>A. The glass is cleaned.<br>B. A light turns on.<br>C. The rubber case opens.</p>{8:abc}</div>'
          '<div class="tfq mc"><p>{9:no} Why did the government order thousands of cat’s eyes?</p><p>A. They were very cheap.<br>B. The street lights were off at night.<br>C. There were more cars than before.</p>{9:abc}</div>'
          '<h3>Questions 10–13</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{10:no} Percy needed one year to develop his idea.</p>{10:tf}</div><div class="tfq"><p>{11:no} Percy’s first customers were companies from other countries.</p>{11:tf}</div>'
          '<div class="tfq"><p>{12:no} Percy moved to a bigger house when he became rich.</p>{12:tf}</div><div class="tfq"><p>{13:no} The cat’s eyes on roads today are based on Percy’s design.</p>{13:tf}</div>',
       ans=[['lines'], ['cat'], ['glass'], ['1935'], ['war'], ['B'], ['C'], ['A'], ['B'], ['TRUE'], ['NOT GIVEN'], ['FALSE'], ['TRUE']],
       ex=['he followed the shiny metal tram <b>lines</b>.', 'They were the eyes of a <b>cat</b>.', 'two <b>glass</b> balls inside a strong rubber case.', 'In <b>1935</b>, Percy started a company.', 'during the <b>war</b> … the government ordered thousands.',
           'that week, workers took the tram lines away.', 'which was sitting on a <b>fence</b>.', 'the rubber pushed the glass down and <b>cleaned</b> it.', 'the street lights … were turned off at night.',
           'Percy worked on the idea for a year.', 'Bài chỉ nói lúc đầu ít người mua, không nói khách đầu tiên là ai.', 'He lived in the same house until he died: trái với đề.', 'still follow his design.'],
       post='Which simple invention do you use every day? Who invented it? Do you know?'),
  dict(t='page', group='Writing Task 2', boo='write', title='Writing Task 2 – A better body paragraph', sub='Correct ten mistakes · rewrite one paragraph of your essay about household inventions',
       say='Your teacher has marked your essay about household inventions. Today, you make one paragraph better!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'Find and correct · 10 questions', 'r': '🔎 Each sentence has ONE mistake. Correct it.',
                'qs': [('“I completely agree <u>with</u> household inventions have made us lazy.” Correct: I completely agree [[that]] …', 'agree that + mệnh đề. agree with + danh từ.'),
                       ('“Machines <u>has</u> made housework much faster.” Correct: [[have]]', 'Chủ ngữ số nhiều: have made.'),
                       ('“The main reason why I disagree <u>are</u> that machines save time.” Correct: [[is]]', 'Chủ ngữ là The main reason: số ít.'),
                       ('“Instead of <u>wash</u> clothes by hand, people can read or study.” Correct: [[washing]]', 'Instead of + V-ing.'),
                       ('“Thanks to washing machines, <u>so</u> parents have more free time.” Which sentence is correct?', 'Thanks to washing machines, parents have more free time.|Thanks washing machines, so parents have more free time.|Thanks to washing machines so parents have more free time.', 'Thanks to + danh từ, mệnh đề. Không thêm so.'),
                       ('“If people <u>will use</u> this time well, they can learn new skills.” Correct: [[use]]', 'If + hiện tại đơn.'),
                       ('“People have more free time, <u>who</u> is good for their health.” Correct: [[which]]', 'Công thức 6: …, which + V.'),
                       ('“This is <u>because of</u> machines do the boring jobs.” Correct: [[because]]', 'because + mệnh đề. because of + danh từ.'),
                       ('“Some people may say that we move less than before. <u>Although</u>, we can use the extra time for sport.” Correct: [[However]],', 'Công thức 12: Some people may say that … However, …'),
                       ('~Another reason is that machines do the boring jobs.', 'Another reason is that + mệnh đề.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Rewrite one body paragraph', 'min': 60,
                'task': '<p><b>Open your essay about household inventions with your teacher’s comments.</b> Choose the body paragraph with more mistakes and write it again.</p>'
                        '<p><b>No essay today?</b> Rewrite this student’s paragraph. It has six mistakes.</p>'
                        '<p><i>The main reason why I disagree are that household inventions save time. This is because of machines do the boring jobs for us. For example, my mother have used a washing machine for ten years, so she has more time for her hobbies. Instead of wash clothes by hand, she goes to a yoga class, who is good for her health. As a result, she is more active then before.</i></p>',
                'steps': [('My teacher’s comments', 'Copy the two most important comments, or write the six mistakes that you found.', 10), ('My new paragraph', '**The main reason why I (dis)agree is that** … **This is because** … **For example,** … **As a result,** …', 50)],
                'check': ['I corrected every mistake that my teacher marked', 'One reason, one explanation, one example, one result', 'Present perfect for a change until now', 'I used <b>Instead of + V-ing</b>, <b>If</b> or <b>, which</b>'],
                'model': '<p><b>The student’s paragraph without mistakes:</b></p><p>The main reason why I disagree <b>is</b> that household inventions save time. This is <b>because</b> machines do the boring jobs for us. '
                         'For example, my mother <b>has</b> used a washing machine for ten years, so she has more time for her hobbies. Instead of <b>washing</b> clothes by hand, she goes to a yoga class, <b>which</b> is good for her health. As a result, she is more active <b>than</b> before.</p>'}]),
  dict(t='page', group='Speaking', boo='speak', title='Speaking – Parts 1, 2 and 3 as in the test', sub='In pairs: examiner and candidate · about 9 minutes each',
       say='One of you is the examiner. The examiner reads the questions and watches the clock. Then change!',
       blocks=[{'b': 'text', 'html': '<h3>Part 1 · 3 minutes</h3><p><b>Your things</b></p><ol class="cues"><li>Is there an object that you take everywhere?</li><li>Do you look after your things well?</li></ol>'
                                    '<p><b>Technology</b></p><ol class="cues"><li>Do you like learning to use new machines?</li><li>Have you ever bought something that you did not need?</li></ol>'},
               {'b': 'text', 'html': '<h3>Part 2 · 3 minutes</h3><p>You have <b>one minute</b> to prepare and <b>one to two minutes</b> to speak.</p><p><b>Describe a time when something that you owned stopped working.</b></p><p>You should say:</p>'
                                    '<ul class="cues"><li>what it was</li><li>when it happened</li><li>what you did about it</li></ul><p>and explain how you felt.</p>'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>Part 3 · 3 minutes</h3><p>Give a <b>direct answer</b>, an <b>explanation</b> and an <b>example</b>.</p><ol class="cues"><li>Is it better to repair a broken device or to buy a new one?</li><li>Do people buy too many new things nowadays?</li></ol>'
                                    '<h3>The examiner checks</h3><ul class="cues"><li>Part 1: every answer has at least three sentences.</li><li>Part 2: all four points are there, and the talk is longer than one minute.</li><li>Part 3: every answer has a direct answer, an explanation and an example.</li><li>The candidate uses at least five words of Unit 4.</li></ul>'
                                    '<h3>After the test</h3><p>Examiner, tell your partner <b>one thing that was good</b> and <b>one thing to do better</b>. Then change roles.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='tick', title='After the test – Short answers', sub='Read the question word first, then answer in one or two words · 20 questions',
       say='Who? When? How long? The question word tells you what to look for. Keep your answer short!',
       blocks=[{'b': 'set', 'tag': 'Practice', 'title': 'Short answers · 20 questions', 'r': '🔎 Questions 6–17: read the sentence in “ ” and answer with ONE WORD OR A NUMBER.',
                'qs': [('“When did Percy start his company?” The answer is …', 'a year or a date|a place|a person', 'When: thời gian.'),
                       ('“Who ordered thousands of cat’s eyes?” The answer is …', 'a person or a group of people|a reason|a number', 'Who: người hoặc tổ chức.'),
                       ('“How long did Percy work on his idea?” The answer is …', 'a length of time|a price|a place', 'How long: khoảng thời gian.'),
                       ('“What was the case made of?” The answer is …', 'a material|a year|a person', 'made of: chất liệu.'),
                       ('“NO MORE THAN TWO WORDS AND/OR A NUMBER”: which answer is too long?', 'in the north of England|glass balls|1935', 'in the north of England là năm từ.'),
                       ('“The inventor sold 400 devices in the first year.” How many devices did he sell in the first year? [[400]]', 'How many: con số.'),
                       ('“The first model was made of wood, but the company replaced it with metal.” What material did the company use later? [[metal]]', 'replaced it with metal: sau đó dùng kim loại.'),
                       ('“Customers did not buy the toy until the company changed its name.” What did the company change? Its [[name]].', 'changed its name: đổi tên.'),
                       ('“She repaired radios in a small shop near the station.” What did she repair? [[radios|Radios]]', 'What: đồ vật.'),
                       ('“The exhibition opened in May and closed three months later.” In which month did the exhibition close? [[August]]', 'Tháng 5 cộng ba tháng: tháng 8.'),
                       ('“The glue failed because it was not strong enough.” Why did the glue fail? It was not [[strong]] enough.', 'Why: lý do, sau because.'),
                       ('“The device has saved the company two million pounds since 2015.” How much money has the device saved? [[two|2]] million pounds.', 'How much: số tiền.'),
                       ('“He invented the machine by accident when he was cleaning his kitchen.” Where was he? In his [[kitchen]].', 'Where: nơi chốn.'),
                       ('“The design has not changed for sixty years.” How long has the design stayed the same? For [[sixty|60]] years.', 'for + khoảng thời gian.'),
                       ('“The merchant made a profit of 30 pounds on every fridge.” How much profit did he make on each fridge? [[30|thirty]] pounds.', 'profit: lợi nhuận.'),
                       ('“The inventor’s sister improved the device by adding a spring.” Who improved the device? The inventor’s [[sister]].', 'Who: người.'),
                       ('“The new zip was popular with soldiers, who used it on their boots.” What did the soldiers fasten with the zip? Their [[boots]].', 'used it on their boots.'),
                       ('“The company has made crayons since 1930.” Is the company still making crayons?', 'Yes, it is.|No, it stopped in 1930.|The sentence does not say.', 'Hiện tại hoàn thành với since: việc vẫn tiếp tục đến bây giờ.'),
                       ('“Percy lived in the same house all his life.” = He never ___ to another house.', 'moved|repaired|sold', 'lived in the same house: không chuyển nhà.'),
                       ('~Few people bought his invention at first.', 'few people: ít người.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing – Repair it or replace it? (introduction and Body 1)', sub='Formulas 1–12 with a new question · 12 questions · write two paragraphs',
       say='A new question, the same formulas. Write the introduction first, then one strong body paragraph.',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'The formulas with a new question · 12 questions',
                'qs': [('Some people [[believe|think]] that it is better to repair old things than to buy new ones.', 'Công thức 7: Some people believe that + chủ đề viết bằng từ khác.'),
                       ('I completely agree ___ this view because repairing saves money and reduces waste.', 'with|that|for', 'agree with + danh từ. agree that + mệnh đề.'),
                       ('Which sentence gives a clear opinion?', 'I completely agree with this view because repairing saves money and reduces waste.|Repairing and buying are two things that people do.|There are many old things in the world.', 'Câu 2 của mở bài nêu rõ ý kiến và hai lý do.'),
                       ('The main reason [[why]] I agree is that repairing is cheaper.', 'Công thức 10: The main reason why I agree is that …'),
                       ('The main reason why I agree ___ that repairing is cheaper.', 'is|are|be', 'Chủ ngữ là The main reason: số ít.'),
                       ('This is [[because]] a new part costs much less than a new device.', 'This is because + mệnh đề.'),
                       ('My brother [[has]] repaired his phone twice, so he still uses it today. (have)', 'Công thức 2: hiện tại hoàn thành, so + kết quả bây giờ.'),
                       ('Instead of [[buying]] (buy) a new laptop, he replaced the battery.', 'Instead of + V-ing.'),
                       ('If people ___ their devices, they can save a lot of money.', 'repair|will repair|repaired', 'If + hiện tại đơn, can / will + V.'),
                       ('People throw away fewer things, [[which]] is good for the environment.', 'Công thức 6: …, which + V.'),
                       ('Thanks ___ repair cafés, people can learn to repair things themselves.', 'to|for|of', 'Thanks to + danh từ.'),
                       ('~As a result, he saved more than three hundred pounds.', 'As a result + mệnh đề.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write the introduction and Body 1', 'min': 90,
                'task': '<p><b>Some people think that it is better to repair old things than to buy new ones. To what extent do you agree or disagree?</b></p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p>'
                        '<p>Write the introduction and Body 1 (your main reason).</p>',
                'steps': [['Introduction', '**Some people believe that** … · **I completely agree / disagree with this view because** … **and** …', 35],
                          ['Body 1: the main reason', '**The main reason why I agree is that** … **This is because** … **For example,** … **As a result,** …', 55]],
                'check': ['Two sentences in the introduction: the topic and my opinion', 'One reason, one explanation, one example, one result', 'Present perfect for a change until now', 'I used <b>Instead of + V-ing</b>, <b>If</b> or <b>, which</b>'],
                'model': '<p>Some people believe that it is better to repair old things than to replace them with new ones. I completely agree with this view because repairing saves money and reduces waste.</p>'
                         '<p>The main reason why I agree is that repairing is much cheaper than buying. This is because a new part usually costs far less than a new device. For example, my brother has had the same laptop for six years. '
                         'Instead of buying a new one, he replaced the battery for forty pounds. As a result, he saved more than three hundred pounds, which was enough for a short holiday.</p>'}]),
  dict(t='dict', title='The cat that saved a driver', segs=[[['Daniel', 'His [[invention]] has saved many lives.']], [['Daniel', 'The [[device]] had two glass balls in a rubber case.']],
                                                            [['Daniel', 'At first, few [[customers]] bought his product.']], [['Daniel', 'During the war, it became a great [[success]].']],
                                                            [['Daniel', 'The [[design]] has not changed much since then.']], [['Daniel', 'He became rich, but he never [[moved]] to a new house.']]]),
  dict(t='warm', title='Word review', sub='12 more words of Unit 4', say='These twelve words were not in today’s test. Do you still remember them?',
       words=['inventor', 'household', 'material', 'waste', 'replace', 'repair', 'depend on', 'profit', 'by accident', 'fail', 'improve', 'exhibition'])],
 lis=dict(t='listen', title='Extra listening – Which kettle?', sub='Table completion, Multiple choice · 10 questions', say='A customer compares three kettles in a shop. Read the table first!',
       rub='Questions 1–5: complete the table. Write ONE WORD AND/OR A NUMBER for each answer. Questions 6–10: choose the correct letter, A, B or C.',
       pre=[['Gap 1 is in the column “Price”. You will hear an old price and a new price. Which do you write?', ['the old price', 'the price this week', 'both prices'], 1, 'Bảng hỏi giá hiện tại.'],
            ['Gap 2 is in the column “Material”. Which answer is possible?', ['metal', 'forty', 'quickly'], 0, 'Material: chất liệu.'],
            ['Question 10 asks how the customer pays. He asks about one way first. Is that the answer?', ['Yes, always.', 'Not always: wait for the end.', 'No, never.'], 1, 'Người nói có thể đổi ý. Nghe đến hết.']],
       form='<h3>Questions 1–5</h3><table class="qt2"><thead><tr><th>Kettle</th><th>Price</th><th>Material</th><th>Special feature</th><th>Guarantee</th></tr></thead><tbody>\n'
            '<tr><th>The Basic</th><td>£25</td><td>plastic</td><td>none</td><td>1 year</td></tr>\n<tr><th>The Thermo</th><td>£ {1}</td><td>{2}</td><td>keeps water hot for {3} hours</td><td>{4} years</td></tr>\n'
            '<tr><th>The Crystal</th><td>£60</td><td>glass</td><td>you can choose the {5}</td><td>3 years</td></tr></tbody></table>'
            '<h3>Questions 6–10</h3><div class="tfq mc"><p>{6:no} Why does Nam need a new kettle?</p><p>A. He wants a better design.<br>B. His old one does not work.<br>C. It is a present for his family.</p>{6:abc}</div>'
            '<div class="tfq mc"><p>{7:no} What is the problem with the cheapest kettle?</p><p>A. It is slow.<br>B. It is noisy.<br>C. It breaks easily.</p>{7:abc}</div>'
            '<div class="tfq mc"><p>{8:no} Why does Nam not want the glass kettle?</p><p>A. It is too heavy.<br>B. It is too expensive.<br>C. It is difficult to clean.</p>{8:abc}</div>'
            '<div class="tfq mc"><p>{9:no} If the Thermo breaks in the first two years, the shop will</p><p>A. repair it.<br>B. replace it.<br>C. give the money back.</p>{9:abc}</div>'
            '<div class="tfq mc"><p>{10:no} How does Nam pay?</p><p>A. with his phone<br>B. in cash<br>C. by card</p>{10:abc}</div>',
       ans=[['38', 'thirty-eight'], ['metal'], ['4', 'four'], ['2', 'two'], ['temperature'], ['B'], ['B'], ['C'], ['B'], ['C']],
       ex=['It was 45 pounds, but this week it’s <b>38</b>.', 'it’s <b>metal</b>, so it’s stronger.', 'it keeps the water hot for <b>four</b> hours.', '<b>Two</b> years for the Thermo.', 'you can choose the <b>temperature</b>.',
           'My old kettle stopped working last week.', 'customers say that it’s <b>noisy</b>.', 'glass is difficult to <b>clean</b>. Giá thì anh thấy ổn.', 'we don’t repair it. We <b>replace</b> it with a new one.', 'Máy không nhận điện thoại hôm nay: <b>Card</b>, then.'],
       audio=[['Woman', 'Good afternoon. Can I help you?'], ['Nam', 'Yes, please. I’m looking for a kettle.'],
              ['Woman', 'We have three popular models. This is the Basic. It’s 25 pounds, it’s made of plastic, and it has a one-year guarantee.'], ['Nam', 'OK. And the one in the middle?'],
              ['Woman', 'That’s the Thermo. It was 45 pounds, but this week it’s 38.'], ['Nam', 'Thirty-eight. Is it plastic, too?'],
              ['Woman', 'No, it’s metal, so it’s stronger. And it has a special feature: it keeps the water hot for four hours.'], ['Nam', 'Four hours! That’s useful. How long is the guarantee?'],
              ['Woman', 'Two years for the Thermo.'], ['Nam', 'And what about the third one?'],
              ['Woman', 'The Crystal is our most expensive kettle, at 60 pounds. It’s made of glass, and you can choose the temperature. That’s good for green tea. The guarantee is three years.'], ['Nam', 'Thanks. Let me think.'],
              ['Woman', 'Is it for your home?'], ['Nam', 'Yes. My old kettle stopped working last week. I tried to repair it, but I failed.'],
              ['Woman', 'Then maybe the cheapest one is enough?'], ['Nam', 'Is it slow?'],
              ['Woman', 'No, it’s fast, but customers say that it’s noisy.'], ['Nam', 'I don’t want a noisy kettle. I get up at five, and my family is still asleep. What about the glass one? The design is beautiful.'],
              ['Woman', 'It is. It isn’t heavy, and many customers love it.'], ['Nam', 'The price is fine, too. But glass is difficult to clean. No, I’ll take the Thermo. What happens if it breaks?'],
              ['Woman', 'In the first two years, we don’t repair it. We replace it with a new one.'], ['Nam', 'Great. Can I pay with my phone?'],
              ['Woman', 'I’m sorry, our machine can’t do that today. Cash or card?'], ['Nam', 'Card, then. Here you are.']],
       post='What do you look at first when you buy a device: the price, the design or the brand?'),
 red=dict(t='read', timer=18, title='Extra reading – The suitcase that learned to roll', sub='Flow-chart, Multiple choice, True / False / Not Given · 12 questions · 18 minutes',
       say='A simple idea that came very late. Do the flow-chart first: it follows the order of the story.',
       pre=[['A flow-chart shows …', ['the steps of a story or a process in order', 'the opinion of the writer', 'the title of the passage'], 0, 'Sơ đồ đi theo thứ tự thời gian.'],
            ['Gap 1 comes before “Sadow sees a machine on wheels”. What kind of answer is it?', ['a year', 'a colour', 'a name'], 0, 'Đầu mỗi ô của sơ đồ là mốc thời gian.'],
            ['“Sadow’s wife did not like his idea.” The text only says that he spoke to his wife. You choose …', ['TRUE', 'FALSE', 'NOT GIVEN'], 2, 'Bài không nói bà nghĩ gì: NOT GIVEN.']],
       ptitle='The suitcase that learned to roll',
       text='<p>People sent a man to the moon in 1969. One year later, travellers were still carrying heavy suitcases by hand. It seems strange today, but <span class="ev" data-q="9">the suitcase with wheels is younger than the first moon landing</span>.</p>\n'
            '<p><span class="ev" data-q="1">In 1970</span>, Bernard Sadow, who worked for a luggage company, was coming home from a family holiday. <span class="ev" data-q="6">At the airport</span>, he was carrying two heavy suitcases. Then he saw a worker who was moving a large machine on a board with wheels, without any effort. “That is what luggage needs,” he told his wife.</p>\n'
            '<p>At home, he took <span class="ev" data-q="2">four wheels</span> from a piece of furniture and fixed them under a suitcase. Then he added <span class="ev" data-q="3">a strap</span>, so that he could pull the suitcase behind him. The idea worked.</p>\n'
            '<p>Selling the idea was much harder. Sadow showed his suitcase to the big shops in New York, and they all said no. <span class="ev" data-q="7">Many managers believed that men would never pull a suitcase, because a strong man carried his luggage.</span> <span class="ev" data-q="4">After several months</span>, one shop decided to try, and its customers loved the new product.</p>\n'
            '<p>Sadow’s suitcase was not perfect. <span class="ev" data-q="11">It often fell over when the traveller turned a corner.</span> <span class="ev" data-q="5">In 1987</span>, a pilot called Robert Plath improved the design. His suitcase stood up, with two wheels and a long handle. <span class="ev" data-q="12">At first, he sold it only to other pilots and cabin crew.</span> <span class="ev" data-q="8">When passengers saw the crews walking easily through the airports, they wanted the same.</span> Today, almost every suitcase in the world follows his design.</p>',
       qtitle='Questions 1–5', rub='Complete the flow-chart. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.',
       qs='<div class="flow"><div>{1}: Sadow sees a machine on wheels at an airport</div><div>He fixes {2} wheels under a suitcase</div><div>He adds a {3} to pull it</div><div>The big shops say no; after several {4}, one shop tries</div><div>{5}: a pilot makes a better design with two wheels and a long handle</div></div>\n'
          '<h3>Questions 6–8</h3><p>Choose the correct letter, A, B or C.</p>'
          '<div class="tfq mc"><p>{6:no} Where did Sadow get his idea?</p><p>A. in a furniture shop<br>B. at an airport<br>C. at his office</p>{6:abc}</div>'
          '<div class="tfq mc"><p>{7:no} Why did the shop managers say no?</p><p>A. The suitcase was too expensive.<br>B. They thought that men would not use it.<br>C. The wheels broke easily.</p>{7:abc}</div>'
          '<div class="tfq mc"><p>{8:no} How did passengers learn about Plath’s suitcase?</p><p>A. They saw airline crews with it.<br>B. They read about it in the newspapers.<br>C. Shops gave it to them free.</p>{8:abc}</div>'
          '<h3>Questions 9–12</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{9:no} The suitcase with wheels was invented before the first moon landing.</p>{9:tf}</div><div class="tfq"><p>{10:no} Sadow’s wife did not like his idea.</p>{10:tf}</div>'
          '<div class="tfq"><p>{11:no} Sadow’s suitcase sometimes fell over.</p>{11:tf}</div><div class="tfq"><p>{12:no} Plath sold his first suitcases to people who worked on planes.</p>{12:tf}</div>',
       ans=[['1970'], ['four', '4'], ['strap'], ['months'], ['1987'], ['B'], ['B'], ['A'], ['FALSE'], ['NOT GIVEN'], ['TRUE'], ['TRUE']],
       ex=['In <b>1970</b>, Bernard Sadow … was coming home.', 'he took <b>four</b> wheels from a piece of furniture.', 'he added a <b>strap</b>.', 'After several <b>months</b>, one shop decided to try.', 'In <b>1987</b>, a pilot called Robert Plath improved the design.',
           '<b>At the airport</b>, he was carrying two heavy suitcases. Then he saw a worker …', 'men would never pull a suitcase.', 'passengers saw the crews walking easily through the airports.',
           'younger than the first moon landing: va li có bánh xe ra đời sau.', 'Bài chỉ nói ông kể với vợ, không nói bà nghĩ gì.', 'It often fell over when the traveller turned a corner.', 'he sold it only to other pilots and cabin crew.'],
       post='Why do you think this simple idea came so late?'),
)

# ============================================================ c2 · Day 30 · chữa Mock test 2, dẫn sang khóa sau
S4 = [('Listening', 'correct answers out of 20'), ('Reading', 'correct answers out of 13'), ('Writing', 'band from your teacher'), ('Speaking', 'band from your teacher')]

NEW['c2'] = dict(
 title='Mock test 2: feedback and goals', en='Mock test 2: feedback and goals', boo='tick', unit=('3 + 4', 'Review and Mock test 2'), mins=[10, 20, 20, 20, 15, 5],
 pages='Feedback on Mock test 2 · bring your marked test: Listening, Reading, Writing Task 1 and 2, and your Speaking notes',
 path=['Mock test 2: your answers and your teacher’s comments',
       'Four scores · the hardest questions again · a better paragraph · Part 2, second try · one goal for each skill',
       'The next course, IELTS 4.5–5.0: Units 5 to 8'],
 book='Keep your marked test in your file · Finish the pages of WB Units 3 and 4 that you have not done yet', app='Speaking app: record your new Part 2 talk about a device that you use every day',
 cls=[
  dict(t='page', group='Results', boo='report', title='My four scores', sub='Listening, Reading, Writing and Speaking · compare them with Mock test 1',
       say='Two tests, two sets of scores. Today, you can see how far you have come!',
       blocks=[{'b': 'score4', 'tag': 'Step 1', 'title': 'Write your four scores of Mock test 2', 'key': 'mock2', 'r': '📝 Copy the scores from your test paper. They stay on this device, and you will see them again on the last page of today’s lesson.', 'rows': S4},
               {'b': 'score4', 'tag': 'Step 2', 'title': 'Your scores of Mock test 1', 'key': 'mock1', 'r': '📝 These are the scores that you wrote on Day 15. Is the table empty? Copy them from the test in your file.', 'rows': S4},
               {'b': 'text', 'html': '<h3>What do the numbers mean?</h3><p>Find your number of correct answers in the table. The band is on the left.</p>@bands:20:13'
                                    '<p>These bands are a guide from our centre, not an official IELTS result. For Writing and Speaking, your teacher uses the four IELTS criteria and gives you one band for each skill.</p>'
                                    '<h3>Talk to your partner</h3><ol class="cues"><li>Which skill went up the most since Mock test 1?</li><li>Which skill stayed the same or went down?</li><li>Look at your goals of Day 15. Which goal did you reach?</li></ol>'}]),
  dict(t='listen', **{'from': (24, 0)}, group='Listening', title='Listening again – Catch the traps', sub='Ten short parts of Mock test 2 · 10 gaps',
       say='In Mock test 2, the wrong answer often came first again. This time, you write the trap!',
       rub='Listen to ten short parts of Mock test 2 again. Complete what the speakers say. Write ONE WORD OR A NUMBER for each gap.',
       pre=[['“From the 4th to the 8th. Oh, sorry … From the 4th to the 9th, please.” What do you write on the form?', ['8th', '9th', '4th'], 1, 'Người nói tự sửa lại. Đáp án là thông tin sau cùng.'],
            ['“Most visitors guess that it’s a drill. But in fact, it’s a tent.” Which words tell you that the real answer is coming?', ['Most visitors', 'But in fact', 'guess that'], 1, 'But in fact báo hiệu thông tin đúng sắp tới.'],
            ['In multiple choice, you hear all three options. How do you choose?', ['Take the first one that you hear.', 'Take the one that answers the question.', 'Take the last one that you hear.'], 1, 'Cả ba lựa chọn đều được nhắc tới. Chỉ một cái trả lời đúng câu hỏi.']],
       form='<h3>Part 1 · City Bike Hire</h3><table class="form"><tbody>\n'
            '<tr><th>Question 2<br>Answer: 9th</th><td>“From the 4th to the {1}. Oh, sorry, our flight home is on the 10th, so we can keep them one more day.”</td></tr>\n'
            '<tr><th>Question 5<br>Answer: 7</th><td>“He was {2} when we booked the hotel, but he had his birthday last week, so he’s seven now.”</td></tr>\n'
            '<tr><th>Question 6<br>Answer: 46</th><td>“The normal price for four bicycles is £ {3} a day. But if you hire them for more than five days, it’s £46.”</td></tr>\n'
            '<tr><th>Question 7<br>Answer: map</th><td>“You’ll also get helmets and a map for free. If you want a {4}, it’s £2 more.”</td></tr>\n'
            '<tr><th>Question 9<br>Answer: bakery</th><td>“The {5} is at the other end. We’re next to the bakery.”</td></tr></tbody></table>\n'
            '<h3>Part 2 · The Library of Things</h3><table class="form"><tbody>\n'
            '<tr><th>Question 1<br>Answer: B, six months ago</th><td>“We needed {6} years to find a building and to collect the objects, and we finally opened our doors six months ago.”</td></tr>\n'
            '<tr><th>Question 2<br>Answer: B, a group of neighbours</th><td>“A {7} lets us use this room, and the council gives us a little money. But the idea came from five neighbours on Hill Road.”</td></tr>\n'
            '<tr><th>Question 3<br>Answer: A, a tent</th><td>“Most visitors guess that it’s a {8}, and we do have six of those. But in fact, it’s a tent.”</td></tr>\n'
            '<tr><th>Question 9<br>Answer: clothes</th><td>“Last month, it was {9}, and this month, you can learn how to repair your clothes.”</td></tr>\n'
            '<tr><th>Question 10<br>Answer: toys</th><td>“We have enough {10} now, but we need more toys for children.”</td></tr></tbody></table>',
       ans=[['8th', '8', 'eighth'], ['six', '6'], ['52', 'fifty-two'], ['basket'], ['bank'], ['two', '2'], ['teacher'], ['drill'], ['bicycles', 'bikes'], ['tools']],
       ex=['<b>8th</b> là kế hoạch đầu. Oh, sorry: ông đổi thành ngày 9.', 'Lúc đặt khách sạn bé <b>six</b> tuổi, bây giờ bé đã bảy tuổi.', '<b>52</b> là giá thường. Thuê hơn năm ngày thì còn 46.',
           '<b>basket</b> phải trả thêm 2 bảng, nên không miễn phí.', '<b>bank</b> ở đầu kia của con đường. Cửa hàng nằm cạnh bakery.', '<b>two</b> years là thời gian chuẩn bị, không phải thời điểm mở cửa.',
           '<b>teacher</b> chỉ cho mượn phòng. Ý tưởng là của năm người hàng xóm.', 'Nhiều người đoán là <b>drill</b>, nhưng thật ra là tent.', '<b>bicycles</b> là lớp của tháng trước (last month).', 'Đã đủ <b>tools</b>. Thứ còn thiếu là toys.'],
       audio=[['Man', 'From the 4th to the 8th. Oh, sorry, our flight home is on the 10th, so we can keep them one more day. From the 4th to the 9th, please.'],
              ['Man', 'It’s for my son. He was six when we booked the hotel, but he had his birthday last week, so he’s seven now.'],
              ['Woman', 'Lovely. The normal price for four bicycles is £52 a day. But if you hire them for more than five days, it’s £46.'],
              ['Woman', 'You’ll also get helmets and a map for free. If you want a basket, it’s £2 more.'],
              ['Man', 'Is that near the bank?'], ['Woman', 'The bank is at the other end. We’re next to the bakery. You’ll smell the bread!'],
              ['Woman', 'We needed two years to find a building and to collect the objects, and we finally opened our doors six months ago.'],
              ['Woman', 'People often ask me who had the idea. A teacher lets us use this room, and the council gives us a little money. But the idea came from five neighbours on Hill Road. They noticed that each of them had a ladder, and nobody ever used it.'],
              ['Woman', 'We now have 400 objects. Which one is the most popular? Most visitors guess that it’s a drill, and we do have six of those. But in fact, it’s a tent. Families come back for it every weekend. The cake tins are popular, too, but only in December.'],
              ['Woman', 'We also have classes on Saturday mornings. Last month, it was bicycles, and this month, you can learn how to repair your clothes.'],
              ['Woman', 'And finally, can you help us? We have enough tools now, but we need more toys for children. If you have any at home, please bring them.']],
       post='Which trap caught you in the test? Show your partner the question on your test paper.'),
  dict(t='read', **{'from': (24, 2)}, timer=12, group='Reading', title='Reading again – Find the evidence', sub='The passage of Mock test 2 · 10 gaps · 12 minutes',
       say='Who said it? Who did it? In Matching features, the name is easy to find. The evidence is next to it.',
       pre=[['In Matching features, what do you look for first in the passage?', ['the names of the people', 'the longest paragraph', 'the numbers'], 0, 'Tìm tên người trước, rồi đọc kỹ những câu quanh tên đó.'],
            ['The statement says “for most of the day”. The passage says “I almost never used it”. The answer is …', ['TRUE', 'FALSE', 'NOT GIVEN'], 1, 'Thông tin trái ngược: FALSE.'],
            ['The passage says that Tom is angry about rubbish. The statement says that he asked for his money back. The answer is …', ['TRUE', 'FALSE', 'NOT GIVEN'], 2, 'Bài không nói gì về việc đòi lại tiền: NOT GIVEN.']],
       ev=['when her own car broke down', 'My car stood in the street for 23 hours a day', 'I almost never used it', 'all of them are electric', 'He did not like the idea at all in the beginning',
           'they have used the money for train trips across Europe', 'some people leave rubbish on the back seat', 'members of the club walk more than other people',
           'Dr Tan does not believe that car clubs will work everywhere', 'Hop will try to share tractors between farms'],
       qtitle='Questions 1–10', rub='These sentences explain the answers of the test. Complete each sentence with ONE WORD OR A NUMBER from the passage.',
       qs='<div class="notes"><h3>Why was that the answer?</h3>'
          '<p><b>Test question 1: A, Lina Osei</b></p><ul><li>She started the club when her own car {1} down.</li></ul>'
          '<p><b>Test question 6: FALSE</b></p><ul><li>Her car stood in the street for {2} hours a day.</li><li>She almost {3} used it.</li></ul>'
          '<p><b>Test question 7: TRUE</b></p><ul><li>All of the club’s cars are {4}, so they do not use petrol.</li></ul>'
          '<p><b>Test question 2: B, Tom Barrow</b></p><ul><li>He did not {5} the idea at all in the beginning.</li></ul>'
          '<p><b>Test question 4: B, Tom Barrow</b></p><ul><li>His family has used the money for {6} trips across Europe.</li></ul>'
          '<p><b>Test question 8: NOT GIVEN</b></p><ul><li>Only one thing makes Tom angry: some people leave {7} on the back seat. The passage says nothing about his money.</li></ul>'
          '<p><b>Test question 3: C, Dr Mei Tan</b></p><ul><li>Nobody expected this: members of the club {8} more than other people.</li></ul>'
          '<p><b>Test question 5: C, Dr Mei Tan</b></p><ul><li>She does not believe that car clubs will work {9}.</li></ul>'
          '<p><b>Test question 9: TRUE</b></p><ul><li>Next year, Hop will try to share {10} between farms.</li></ul></div>',
       ans=[['broke'], ['23', 'twenty-three'], ['never'], ['electric'], ['like'], ['train'], ['rubbish'], ['walk'], ['everywhere'], ['tractors']],
       ex=['her own car <b>broke</b> down = a problem with a car.', 'Xe đứng yên <b>23</b> giờ mỗi ngày, nghĩa là cô chỉ dùng khoảng một giờ.', 'almost <b>never</b> used it trái với for most of the day: FALSE.', '<b>electric</b> cars chạy bằng điện, không dùng xăng: TRUE.',
           'did not <b>like</b> the idea = was not sure about the club at first.', '<b>train</b> trips across Europe = spent money on travel.', 'Điều duy nhất làm Tom bực là <b>rubbish</b>. Bài không nhắc tới việc đòi tiền.',
           'members <b>walk</b> more: điều không ai ngờ tới = a surprising fact.', 'will not work <b>everywhere</b> = not right for every place.', '<b>tractors</b> = farm vehicles.'],
       post='Look at your test paper. For each wrong answer, underline the evidence in the passage.'),
  dict(t='page', group='Writing', boo='write', title='Writing – My weakest paragraph, again', sub='Use your teacher’s comments · rewrite one paragraph of Mock test 2',
       say='Do not rewrite the whole test. Choose the one paragraph that lost the most marks, and make it strong.',
       blocks=[{'b': 'text', 'html': '<h3>Three steps</h3><ol class="cues"><li><b>Read</b> all your teacher’s comments on Task 1 and Task 2.</li><li><b>Choose</b> the paragraph with the most comments. It can be from Task 1 or from Task 2.</li>'
                                    '<li><b>Ask</b> four questions about this paragraph:</li></ol><ul class="cues"><li>Does it do its job? (introduction, overview, body or conclusion)</li><li>Task 1: is every number the same as in the table? Task 2: does every reason have an explanation and an example?</li>'
                                    '<li>Does it have at least two formulas of Units 3 and 4?</li><li>Are the verbs correct?</li></ul>'},
               {'b': 'write', 'tag': 'Rewrite', 'title': 'My new paragraph', 'min': 50, 'model': '@mock', 'of': 24,
                'task': '<p><b>Task 1:</b> The table below shows where people of three age groups buy electronic devices.</p>'
                        '<p><b>Task 2:</b> Some people think that cars should not be allowed in city centres. To what extent do you agree or disagree?</p><p>Rewrite <b>ONE</b> paragraph of your test.</p>',
                'steps': [('My teacher’s comments', 'Copy the two most important comments about this paragraph.', 8), ('My new paragraph', 'Write the whole paragraph again. Change every sentence that your teacher marked.', 42)],
                'check': ['I chose the paragraph with the most comments', 'I changed every sentence that my teacher marked', 'I used at least two formulas of Units 3 and 4', 'I checked my verbs and my spelling']}]),
  dict(t='page', group='Speaking', boo='speak', title='Speaking Part 2 – Second try', sub='The cue card of Mock test 2 again · with ideas and a sample answer',
       say='Same card, better talk! Look at your teacher’s notes, plan with the table, then speak for two full minutes.',
       blocks=[{'b': 'text', 'html': '<h3>Before you speak again</h3><ol class="cues"><li>Read your teacher’s Speaking notes. What was the main problem: time, ideas, words or grammar?</li><li>In the table below, choose one idea in each box.</li>'
                                    '<li>Tell your partner what you are going to do better this time.</li></ol>'},
               {'b': 'cue', 'name': 'Mock test 2 · Part 2 again', 'title': 'Describe a device that you use every day.', 'last': 'how your life would be different without it',
                'points': [('What the device is', ['The device I use every day is| my smartphone.', 'It is| a small black phone with a large screen.']),
                           ('How long you have had it', ['I have had it| for two years.', 'My parents gave it to me| when I started secondary school.']),
                           ('What you use it for', ['I use it to| talk to my friends and to study English.', 'I also use it for| taking photos and reading the news.'])],
                'aime': (['Without it,| my life would be very different.'],
                         ['It is| light and easy to carry.', 'It has| a good camera and a dictionary.', 'There is| a map on it, so I never get lost.'],
                         ['I feel| lost when I leave it at home.', 'I enjoy| listening to music on the bus.', 'Personally, I think| it is the most useful thing that I own.'],
                         ['For example,| last month I used the map to find a friend’s house.', 'In the past,| I had to ask people for directions.', 'Nowadays,| I check everything on my phone.', 'In the future,| I want to use it less in the evening.']),
                'sample': '**The device I use every day is** my smartphone. **It is** a small black phone with a large screen. **I have had it** for two years. **My parents gave it to me** when I started secondary school.\n'
                          '**I use it to** talk to my friends and to study English, and **I also use it for** taking photos and reading the news.\n'
                          '**Without it,** my life would be very different. **It has** a good camera and a dictionary, and **there is** a map on it, so I never get lost. **I feel** lost when I leave it at home.\n'
                          '**For example,** last month I used the map to find a friend’s house. **In the past,** I had to ask people for directions. **In the future,** I want to use it less in the evening, because I sleep badly when I look at the screen at night.'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>Your partner checks</h3><ul class="cues"><li>The talk is longer than in the test. Aim for two minutes.</li><li>All four points are there.</li><li>There is at least one present perfect verb, and there are three words of Units 3 and 4.</li></ul>'
                                    '<p>Then change roles.</p>'}]),
  dict(t='page', group='Goals', boo='trophy', title='My goals for the next course', sub='One small goal for each skill · what comes next',
       say='You have finished the course IELTS 4.0–4.5. Well done! Now choose four small goals to take with you.',
       blocks=[{'b': 'score4', 'tag': 'Now', 'title': 'My scores in Mock test 2', 'key': 'mock2', 'r': '📝 These are the scores that you wrote at the start of the lesson. You can still change them.', 'rows': S4},
               {'b': 'write', 'tag': 'Next', 'title': 'One goal for each skill', 'min': 24,
                'task': '<p>Write <b>one goal for each skill</b> for the next course. Start with <b>I will …</b></p><p><b>Good goals are small and clear:</b></p>'
                        '<ul><li>I will wait for the last answer when a speaker changes his or her mind.</li><li>I will find the names first in every Matching features task.</li><li>I will check every number against the table before I submit my report.</li>'
                        '<li>I will give a direct answer, an explanation and an example in every Part 3 answer.</li></ul>',
                'steps': [('Listening', 'What cost you marks: changed answers, spelling or multiple choice?', 6), ('Reading', 'Time, Matching features, or True / False / Not Given?', 6),
                          ('Writing', 'Look at your teacher’s comments again.', 6), ('Speaking', 'Longer answers, better words or clearer sounds?', 6)],
                'check': ['Each goal starts with <b>I will</b>', 'Each goal says what I will do and how often', 'I showed my goals to my teacher'],
                'model': '<p><b>Listening:</b> I will read all three options before I listen to a multiple-choice question.</p><p><b>Reading:</b> I will underline the names in the passage before I answer a Matching features task.</p>'
                         '<p><b>Writing:</b> I will write one overview for a table every week.</p><p><b>Speaking:</b> I will use the present perfect in one Part 1 answer every day.</p>'},
               {'b': 'text', 'html': '<h3>What comes next: IELTS 4.5–5.0</h3><p>The next course has 30 lessons, like this one. You keep all your words and all your formulas, and you add new ones.</p>'
                                    '<ul class="cues"><li><b>Topics:</b> Animal world · Being human · Literacy skills · Tourist attractions (Units 5 to 8).</li><li><b>Writing Task 1:</b> line graphs. You will describe how numbers go up and down over time.</li>'
                                    '<li><b>Writing Task 2:</b> essays that answer one direct question, and essays that answer two questions.</li><li><b>Listening and Reading:</b> longer tests. Mock tests 3 and 4 have three reading passages and three or four listening parts.</li>'
                                    '<li><b>Speaking:</b> longer Part 2 talks and more Part 3 questions.</li></ul><p>Keep your test papers and your goals in your file. You will look at them again in the next course.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='tick', title='Reading skills – Who is it?', sub='Matching features: find the name, then the evidence · 20 questions',
       say='In Mock test 2, you matched ideas with people. Here are two more texts. Find the name first, then read the sentences around it!',
       blocks=[{'b': 'text', 'html': '<h3>Text 1 · Three colleagues, three journeys</h3><p><b>Maria Duarte</b> lives 30 kilometres from the office. She used to drive, but the traffic jams made her angry every morning. Two years ago, she changed to the train. The fare is not cheap, but she reads on the way and arrives relaxed.</p>'
                                    '<p><b>James Harker</b> lives only two kilometres away. He has cycled to work for ten years, in sun and rain. He has never bought a car, and he has spent the money that he saved on a holiday every year. His only problem is that there is no shower at the office.</p>'
                                    '<p><b>Dr Hana Sato</b> needs her car, because she visits patients in the villages after work. However, she shares it: every morning, she picks up two colleagues, and they pay for part of the fuel. She thinks that the city should build more car parks near the stations.</p>'},
               {'b': 'set', 'tag': 'Text 1', 'title': 'Who is it? · 10 questions', 'r': '🔎 Choose the right person.',
                'qs': [('Who has changed the way he or she travels to work?', 'Maria Duarte|James Harker|Dr Hana Sato', 'Two years ago, she changed to the train.'),
                       ('Who travels the shortest distance?', 'James Harker|Maria Duarte|Dr Hana Sato', 'lives only two kilometres away.'),
                       ('Who does something enjoyable during the journey?', 'Maria Duarte|James Harker|Dr Hana Sato', 'she reads on the way.'),
                       ('Who has used the same kind of transport for a decade?', 'James Harker|Maria Duarte|Dr Hana Sato', 'for ten years = for a decade.'),
                       ('Who gets money from other people for the journey?', 'Dr Hana Sato|Maria Duarte|James Harker', 'they pay for part of the fuel.'),
                       ('Who has an idea for the city?', 'Dr Hana Sato|Maria Duarte|James Harker', 'the city should build more car parks.'),
                       ('Who complains about something at the office?', 'James Harker|Maria Duarte|Dr Hana Sato', 'there is no shower at the office.'),
                       ('Who needs a vehicle for the job?', 'Dr Hana Sato|Maria Duarte|James Harker', 'she visits patients in the villages.'),
                       ('Who felt bad in the mornings in the past?', 'Maria Duarte|James Harker|Dr Hana Sato', 'the traffic jams made her angry every morning.'),
                       ('Who has used his or her savings for travel?', 'James Harker|Maria Duarte|Dr Hana Sato', 'he has spent the money that he saved on a holiday every year.')]},
               {'b': 'text', 'html': '<h3>Text 2 · Three people and their machines</h3><p><b>Mrs Olga Petrov</b>, 71, still uses the sewing machine that her mother bought in 1962. It has no electric parts, and it has never broken down. She has made all her children’s clothes on it, and now she repairs jeans for her neighbours for free.</p>'
                                    '<p><b>Hiro Tanabe</b>, 34, repairs old radios in his free time. He buys them at markets, and he has repaired more than 200. He does not sell them. He gives them to a museum, because he wants children to see how devices worked in the past.</p>'
                                    '<p><b>Sara Bell</b>, 19, designed a lamp at school that turns itself off when nobody is in the room. A company has bought her design, and the lamp will be in the shops next year. She is going to use the money to study at university.</p>'},
               {'b': 'set', 'tag': 'Text 2', 'title': 'Who is it? · 10 questions', 'r': '🔎 Choose the right person.',
                'qs': [('Who has earned money from an idea?', 'Sara Bell|Mrs Olga Petrov|Hiro Tanabe', 'A company has bought her design.'),
                       ('Who uses something that first belonged to a parent?', 'Mrs Olga Petrov|Hiro Tanabe|Sara Bell', 'the sewing machine that her mother bought.'),
                       ('Who does a job for people who live nearby and does not ask for money?', 'Mrs Olga Petrov|Hiro Tanabe|Sara Bell', 'she repairs jeans for her neighbours for free.'),
                       ('Who buys old devices?', 'Hiro Tanabe|Mrs Olga Petrov|Sara Bell', 'He buys them at markets.'),
                       ('Who has a plan for his or her education?', 'Sara Bell|Mrs Olga Petrov|Hiro Tanabe', 'to study at university.'),
                       ('Who wants young people to learn about the past?', 'Hiro Tanabe|Mrs Olga Petrov|Sara Bell', 'he wants children to see how devices worked in the past.'),
                       ('Who uses a machine that needs no electricity?', 'Mrs Olga Petrov|Hiro Tanabe|Sara Bell', 'It has no electric parts.'),
                       ('Who has made a device that saves energy?', 'Sara Bell|Mrs Olga Petrov|Hiro Tanabe', 'a lamp that turns itself off when nobody is in the room.'),
                       ('Who has repaired a large number of devices?', 'Hiro Tanabe|Mrs Olga Petrov|Sara Bell', 'he has repaired more than 200.'),
                       ('Who will see his or her product in the shops soon?', 'Sara Bell|Mrs Olga Petrov|Hiro Tanabe', 'the lamp will be in the shops next year.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing Task 2 – Repair it or replace it? (Body 2 and conclusion)', sub='Formulas 10–13 · 12 questions · finish the essay of Day 26',
       say='On Day 26, you wrote the introduction and Body 1. Today, you finish the essay!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'The second reason, the other side and the conclusion · 12 questions',
                'qs': [('[[Another]] reason is that repairing reduces waste.', 'Công thức 10: Another reason is that …'),
                       ('Another reason is ___ repairing reduces waste.', 'that|what|which', 'is that + mệnh đề.'),
                       ('This is [[because]] people throw away fewer devices.', 'This is because + mệnh đề.'),
                       ('For example, my town [[has]] opened a repair café, so people now bring their broken lamps there. (have)', 'Hiện tại hoàn thành, so + kết quả bây giờ.'),
                       ('[[If]] more people repair their things, there will be less rubbish.', 'Công thức 5: If + hiện tại đơn, will + V.'),
                       ('Some people may [[say]] that new devices are better and use less energy.', 'Công thức 12: Some people may say that …'),
                       ('Some people may say that new devices are better. ___, a repaired device is often good enough.', 'However|Although|Because', 'However, + mệnh đề.'),
                       ('Which sentence answers the other side?', 'However, most people only need a device that works.|However, new devices are better.|However, I like shopping.', 'Câu trả lời phải bảo vệ ý kiến của mình.'),
                       ('In [[conclusion]], I completely agree that it is better to repair old things.', 'Công thức 13: In conclusion, …'),
                       ('In conclusion, I completely agree that it is better to repair old things ___ this saves money and reduces waste.', 'because|so|but', 'because + lý do.'),
                       ('Schools [[should]] teach children how to repair simple things.', 'Câu cuối của kết bài: … should + V.'),
                       ('~In conclusion, I agree that repairing is better than buying.', 'In conclusion, I agree that + mệnh đề.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write Body 2 and the conclusion', 'min': 110,
                'task': '<p><b>Some people think that it is better to repair old things than to buy new ones. To what extent do you agree or disagree?</b></p>'
                        '<p>You wrote the introduction and Body 1 on Day 26. Now write <b>Body 2</b> (your second reason and the other side) and the <b>conclusion</b>.</p>',
                'steps': [['Body 2', '**Another reason is that** … **This is because** … **For example,** … **Some people may say that** … **However,** …', 75],
                          ['Conclusion', '**In conclusion, I completely agree that** … **because** … **and** … · … **should** …', 35]],
                'check': ['Body 2 has a new reason, not the reason of Body 1', 'I answered the other side with <b>However</b>', 'The conclusion repeats my opinion in new words', 'The last sentence says what people <b>should</b> do'],
                'model': '<p>Another reason is that repairing reduces waste. This is because people throw away fewer devices when they repair them. For example, my town has opened a repair café, so people now bring their broken lamps and radios there instead of putting them in the bin. '
                         'Some people may say that new devices are better and use less energy. However, most people only need a device that works, and making a new one also uses a lot of energy and materials.</p>'
                         '<p>In conclusion, I completely agree that it is better to repair old things than to buy new ones because this saves money and reduces waste. Schools should teach children how to repair simple things.</p>'}]),
  dict(t='dict', title='The end of the first course', segs=[[['Teacher', 'You have finished the first [[course]]. Well done!']], [['Student', 'My best skill was [[reading]] this time.']],
                                                            [['Teacher', 'What is your [[goal]] for the next course?']], [['Student', 'I will [[compare]] the numbers before I write.']],
                                                            [['Student', 'I will listen for the [[last]] answer, not the first.']], [['Teacher', 'Good. Small goals bring big [[results]].']]]),
  dict(t='warm', title='Word review', sub='12 words of Units 3 and 4', say='Twelve words about transport and inventions. Take them with you to the next course!',
       words=['reliable', 'convenient', 'delay', 'fare', 'reduce', 'solution', 'device', 'replace', 'repair', 'improve', 'success', 'depend on'])],
 lis=dict(t='listen', title='Extra listening – The walking bus', sub='Form completion · 10 questions', say='A father phones a school about the walking bus. Listen for the changes of mind!',
       rub='Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.',
       pre=[['A “walking bus” is probably …', ['a bus for tourists', 'a group of children who walk to school together', 'a very slow bus'], 1, 'Một nhóm học sinh đi bộ đến trường cùng người lớn, theo một tuyến cố định.'],
            ['Gap 2 is the child’s age. The father says two numbers. Which one do you write?', ['the first', 'the one after “Oh, no, sorry”', 'both'], 1, 'Oh, no, sorry: thông tin sau mới đúng.'],
            ['Gap 6 – “at ___ a.m.” What do you write?', ['only the time, for example 8.10', 'the time and a.m.', 'the word morning'], 0, 'Đã có a.m. nên chỉ viết giờ.']],
       form='<div class="notes"><h3>Birch Lane School · Walking bus registration</h3><p><b>The child</b></p><ul><li>name: Ella {1}</li><li>age: {2}</li><li>address: {3} Garden Road</li></ul>'
            '<p><b>The walk</b></p><ul><li>route: the {4} route</li><li>meeting point: outside the {5}</li><li>meet at {6} a.m.</li><li>days: Monday to {7}</li><li>bring every day: a {8}</li></ul>'
            '<p><b>The parent</b></p><ul><li>can help on {9} mornings</li><li>cost for the year: £ {10}</li></ul></div>',
       ans=[['Durant'], ['8', 'eight'], ['27', 'twenty-seven'], ['green'], ['library'], ['8.10', '8:10', 'ten past eight'], ['Thursday'], ['raincoat'], ['Wednesday'], ['5', 'five']],
       ex=['Đánh vần D-U-R-A-N-T.', 'She’s seven. Oh, no, sorry … she’s <b>eight</b>.', '<b>27</b> Garden Road.', 'she can take the <b>green</b> route. Tuyến đỏ xuất phát ở nhà ga.', 'Outside the <b>library</b>.',
           'at <b>ten past eight</b>. Quarter past là giờ cả nhóm xuất phát.', 'Thứ sáu bé đi bơi, nên chỉ đi từ thứ hai đến <b>Thursday</b>.', 'bring a <b>raincoat</b> every day. Áo vàng thì trường phát.', 'Anh làm ở nhà vào <b>Wednesday</b>. Thứ ba thì không được.',
           'Đi bộ thì miễn phí, nhưng đóng <b>five</b> pounds một năm cho áo vàng.'],
       audio=[['Man', 'Hello. Is that the walking bus office at Birch Lane School?'], ['Mrs Green', 'Yes, this is Mrs Green. How can I help?'],
              ['Man', 'I’d like my daughter to join the walking bus.'], ['Mrs Green', 'Lovely. What’s her name?'],
              ['Man', 'Ella Durant. That’s D, U, R, A, N, T.'], ['Mrs Green', 'And how old is Ella?'],
              ['Man', 'She’s seven. Oh, no, sorry. She had her birthday in March, so she’s eight.'], ['Mrs Green', 'Eight. And your address?'],
              ['Man', '27 Garden Road.'], ['Mrs Green', 'Garden Road. Then she can take the green route. The red route is shorter, but it starts at the station.'],
              ['Man', 'The green route. Where do the children meet?'], ['Mrs Green', 'Outside the library, at ten past eight. The group leaves at quarter past, and we can’t wait for anyone.'],
              ['Man', 'Ten past eight, outside the library. Does the walking bus go every day?'], ['Mrs Green', 'Every school day, yes.'],
              ['Man', 'Ella has swimming on Fridays, and I take her by car. So Monday to Thursday, please.'], ['Mrs Green', 'Monday to Thursday. Now, we give every child a yellow jacket. But she must bring a raincoat every day, even when it’s sunny.'],
              ['Man', 'A raincoat. OK.'], ['Mrs Green', 'We also need parents. Could you walk with the group one morning a week?'],
              ['Man', 'Not on Tuesdays, I’m afraid. But I work from home on Wednesdays, so Wednesday is possible.'], ['Mrs Green', 'Wednesday is perfect.'],
              ['Man', 'Is there anything to pay?'], ['Mrs Green', 'The walking bus is free, but we ask for five pounds a year for the yellow jackets.'],
              ['Man', 'Five pounds. No problem. When can she start?'], ['Mrs Green', 'Next Monday. See you then!']],
       post='How did you get to school when you were eight? Would a walking bus work in your town?'),
 red=dict(t='read', timer=20, title='Extra reading – The boat that eats rubbish', sub='Matching features, True / False / Not Given, Summary completion · 13 questions · 20 minutes',
       say='Three people and one strange boat. Find the three names in the text before you read the questions.',
       pre=[['Matching features: can you use the same person more than once?', ['Yes, if the instructions say so.', 'No, never.', 'Only the first person.'], 0, 'Đọc kỹ đề: You may use any letter more than once.'],
            ['“It cost as much as a bus.” This person thinks that the boat was …', ['cheap', 'expensive', 'slow'], 1, 'Một chiếc xe buýt rất đắt: expensive.'],
            ['The summary uses other words than the passage. What stays the same?', ['the missing words', 'every sentence', 'nothing'], 0, 'Từ cần điền lấy nguyên từ bài đọc.']],
       ptitle='The boat that eats rubbish',
       text='<p>Every morning at six, a strange orange boat moves slowly along the river in the city of Kelby. It has no crew, and its engine makes no noise. It looks like a large mouth, and it “eats”: plastic bottles, bags and cans disappear inside it. The locals call it Gulp.</p>\n'
            '<p>Gulp is the invention of Nora Falk, a 24-year-old engineer. <span class="ev" data-q="2">As a student, she rowed on the river every week</span>, and the rubbish made her angry. “The city paid four workers to clean the river from a small boat, but they could only collect about 50 kilos a day,” she says. She built the first model in her parents’ garage. <span class="ev" data-q="6">It failed three times before it could even float.</span></p>\n'
            '<p>The boat is electric and <span class="ev" data-q="10">gets its power from the sun</span>. <span class="ev" data-q="11">A camera finds the rubbish</span>, and two arms push it into a large basket inside. <span class="ev" data-q="7">When the basket is full, Gulp returns to the harbour by itself.</span> <span class="ev" data-q="12">It collects about 400 kilos a day.</span></p>\n'
            '<p>The mayor, Paul Renner, was not sure at first. <span class="ev" data-q="1">“It looked like a toy, and it cost as much as a bus,”</span> he says. He agreed to test it for one summer. <span class="ev" data-q="13">At the end of the test, the river was so clean that people started to swim in it again</span>, and <span class="ev" data-q="5">the city bought two more boats</span>. <span class="ev" data-q="9">The four workers did not lose their jobs: they now repair the boats and sort the rubbish.</span></p>\n'
            '<p>Dr Amy Okafor, who studies rivers, is happy but careful. <span class="ev" data-q="3">She has counted the fish in the river every year</span>, and their number has doubled since Gulp arrived. However, she says that the boat is not a solution. “Gulp collects what people throw away. It does not stop them,” she explains. <span class="ev" data-q="4">“We need fewer plastic bottles, not more boats.”</span> Nora agrees. Her next project is a machine for supermarkets that gives customers money back for empty bottles.</p>',
       qtitle='Questions 1–5', rub='Look at the statements and the list of people. Match each statement with the correct person, A, B or C. You may use any letter more than once.',
       qs='<p><b>A</b> Nora Falk &nbsp; <b>B</b> Paul Renner &nbsp; <b>C</b> Dr Amy Okafor</p>'
          '<p>{1} This person thought that the invention was too expensive.</p><p>{2} This person spent a lot of time on the river before the invention.</p><p>{3} This person has counted animals in the river.</p>'
          '<p>{4} This person thinks that the boat does not solve the real problem.</p><p>{5} This person changed his or her opinion after a test.</p>'
          '<h3>Questions 6–9</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{6:no} Nora’s first model worked immediately.</p>{6:tf}</div><div class="tfq"><p>{7:no} The boat can go back to the harbour without help.</p>{7:tf}</div>'
          '<div class="tfq"><p>{8:no} Other cities have ordered boats from Nora.</p>{8:tf}</div><div class="tfq"><p>{9:no} The workers who cleaned the river still have a job.</p>{9:tf}</div>'
          '<h3>Questions 10–13</h3><p>Complete the summary. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.</p>'
          '<div class="notes"><p>Gulp uses power from the {10}. A {11} finds the rubbish, and two arms push it into a basket. The boat collects about {12} kilos a day. After one summer, the river was clean, and people could {13} in it again.</p></div>',
       ans=[['B'], ['A'], ['C'], ['C'], ['B'], ['FALSE'], ['TRUE'], ['NOT GIVEN'], ['TRUE'], ['sun'], ['camera'], ['400'], ['swim']],
       ex=['Paul Renner: it cost as much as a bus.', 'Nora Falk: she rowed on the river every week.', 'Dr Amy Okafor: She has counted the fish in the river every year.', 'Dr Amy Okafor: We need fewer plastic bottles, not more boats.',
           'Paul Renner: lúc đầu ông chưa chắc, sau mùa hè thử nghiệm thành phố mua thêm hai chiếc.', 'It failed three times: trái với đề.', 'Gulp returns to the harbour by itself.', 'Bài không nói gì về các thành phố khác.',
           'The four workers did not lose their jobs.', 'gets its power from the <b>sun</b>.', 'A <b>camera</b> finds the rubbish.', 'about <b>400</b> kilos a day.', 'people started to <b>swim</b> in it again.'],
       post='Dr Okafor says: “We need fewer plastic bottles, not more boats.” Do you agree? Why?'),
)
