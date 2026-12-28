"""Day mới của khóa IELTS 4.0–4.5 (Unit 1–4): 4 buổi luyện đề (p1–p4) và 2 buổi chữa bài thi (c1, c2).
Nội dung viết mới hoàn toàn. Không có từ mới, không có công thức mới: chỉ dùng từ, dạng câu hỏi và công thức đã học tới buổi đó.
t='warm': thẻ ôn các từ đã học (bakhoa lấy nghĩa và tiếng từ trang flashcard gốc) · 'from': dùng lại bài của đề thi thử để chữa · lis / red: bài nghe và bài đọc Extra practice."""
BROOK = {'kind': 'bar', 'title': 'Main reason why people move to Brookfield', 'data': [['Jobs', 36, '💼'], ['Cheaper homes', 28, '🏠'], ['Good schools', 19, '🏫'], ['Beautiful scenery', 10, '🌄'], ['Family', 7, '👪']]}
TOL = {'kind': 'bar', 'title': 'How people travel to the centre of Tolbury', 'data': [['On foot', 38, '🚶'], ['Bus', 27, '🚌'], ['Bicycle', 19, '🚲'], ['Car park and walk', 12, '🚗'], ['Taxi', 4, '🚕']]}

NEW = {}
# ============================================================ p1 · Day 5 · luyện đề Unit 1
NEW['p1'] = dict(
 title='Unit 1 Test practice', en='Unit 1 Test practice', boo='quiz', unit=(1, 'Great places to be'), mins=[6, 20, 24, 20, 20],
 pages='Test practice with the words, question types and formulas of Unit 1 · no new words · bring your Brookfield report',
 path=['The words of Unit 1 · forms, tables and notes · True / False / Not Given · Formulas 1–12',
       'One Listening part · one Reading passage in 20 minutes · a better body paragraph · Speaking Parts 1 and 2 in pairs',
       'Unit 1 Challenge: the 12-formula game and a full report in 20 minutes'],
 book='Finish the pages of WB Unit 1 that you have not done yet', app='Speaking app: Part 2, a town or city that you would like to visit',
 cls=[
  dict(t='warm', title='Warm-up – Words for today’s test', sub='10 words of Unit 1 that you will meet in today’s test', say='No new words today! Say each word before you turn the card over.',
       words=['crowded', 'historic', 'outskirts', 'affordable', 'lively', 'available', 'public transport', 'neighbourhood', 'locals', 'accommodation']),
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
  dict(t='read', timer=20, group='Reading', title='Reading – A town centre without cars', sub='Test practice · Note completion, True / False / Not Given · 13 questions · 20 minutes',
       say='One passage, 13 questions, 20 minutes, like in the test. Do the notes first: the answers come in the same order as the text.',
       pre=[['How long can you spend on each question?', ['about 5 minutes', 'about 1 minute 30 seconds', '10 seconds'], 1, '20 phút chia cho 13 câu, khoảng 1 phút rưỡi mỗi câu.'],
            ['“ONE WORD AND/OR A NUMBER”: which answer is wrong?', ['60', 'sixty shops', 'new sixty shops'], 2, 'Ba từ là quá giới hạn.'],
            ['The passage says nothing about the statement. You choose …', ['FALSE', 'TRUE', 'NOT GIVEN'], 2, 'Bài không nhắc tới: NOT GIVEN.']],
       ptitle='A town centre without cars',
       text='<p>Twenty years ago, the centre of Tolbury was not a pleasant place. Every morning, <span class="ev" data-q="1">about 14,000 cars drove through its narrow streets</span>. The air was dirty, the noise was terrible, and drivers used the main square as a car park. Many shops closed, and <span class="ev" data-q="2">young families moved to the outskirts</span>.</p>\n'
            '<p>In 2005, a new mayor, Clara Dunn, decided to change this. She closed the historic centre to private cars. <span class="ev" data-q="9">Only buses, taxis and delivery vans could enter</span>, and <span class="ev" data-q="3">the vans had to leave before 10 a.m.</span> Other drivers could leave their cars in large free car parks on the edge of the town and <span class="ev" data-q="4">walk to the centre in less than fifteen minutes</span>. <span class="ev" data-q="10">At first, many shop owners were angry.</span> They believed that their customers would stop coming.</p>\n'
            '<p>The opposite happened. Because the streets were quiet and safe, people stayed longer and spent more money. Within five years, <span class="ev" data-q="5">sixty new shops and cafés opened</span> in the centre. The main square is now the home of <span class="ev" data-q="6">a weekly market</span>, and there are concerts there in summer. The town also planted <span class="ev" data-q="7">more than 500 trees</span> along the streets, so the centre is cooler on hot days.</p>\n'
            '<p>The change was good for people’s health, too. <span class="ev" data-q="11">Today, about 70% of children walk to school</span>, compared with only 20% in 2004. <span class="ev" data-q="12">In that year, there were 30 serious road accidents in the centre. Last year, there were none.</span> Doctors in the town say that the air is much cleaner, and they see fewer children with breathing problems.</p>\n'
            '<p>Tolbury is now more popular than ever. About 3,000 people moved back to the centre in the last ten years, and visitors come from other countries to study the town’s ideas. However, the plan did not solve every problem. Flats in the centre are no longer affordable for many young people, and the buses from the car parks are often crowded. The mayor says that the next step is clear: the town needs cheaper homes, so that Tolbury remains a place for everyone.</p>',
       qtitle='Questions 1–7', rub='Complete the notes. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.',
       qs='<div class="notes"><h3>Tolbury: a town centre without cars</h3><p><b>Before 2005</b></p><ul><li>about {1} cars in the centre every morning</li><li>young families moved to the {2}</li></ul>'
          '<p><b>The new rules</b></p><ul><li>delivery vans must leave before {3} a.m.</li><li>free car parks: a walk of less than {4} minutes to the centre</li></ul>'
          '<p><b>The results</b></p><ul><li>{5} new shops and cafés in five years</li><li>a {6} in the main square every week</li><li>more than 500 {7} along the streets</li></ul></div>'
          '<h3>Questions 8–13</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{8:no} Clara Dunn was born in Tolbury.</p>{8:tf}</div><div class="tfq"><p>{9:no} Taxis can drive in the historic centre.</p>{9:tf}</div>'
          '<div class="tfq"><p>{10:no} Shop owners liked the plan from the beginning.</p>{10:tf}</div><div class="tfq"><p>{11:no} Most children in Tolbury now walk to school.</p>{11:tf}</div>'
          '<div class="tfq"><p>{12:no} There were more serious road accidents in the centre last year than in 2004.</p>{12:tf}</div><div class="tfq"><p>{13:no} Other towns in the same country have copied the plan.</p>{13:tf}</div>',
       ans=[['14,000', '14000', '14.000'], ['outskirts'], ['10', 'ten'], ['fifteen', '15'], ['sixty', '60'], ['market'], ['trees'], ['NOT GIVEN'], ['TRUE'], ['FALSE'], ['TRUE'], ['FALSE'], ['NOT GIVEN']],
       ex=['about <b>14,000</b> cars drove through its narrow streets.', 'young families moved to the <b>outskirts</b>.', 'the vans had to leave before <b>10</b> a.m.', 'in less than <b>fifteen</b> minutes.',
           '<b>sixty</b> new shops and cafés opened.', 'a weekly <b>market</b> = a market every week.', 'more than 500 <b>trees</b> along the streets.', 'Bài chỉ nói bà là thị trưởng mới, không nói bà sinh ra ở đâu.',
           'Only buses, <b>taxis</b> and delivery vans could enter.', 'many shop owners were <b>angry</b>: trái với đề.', 'about 70% of children: hơn một nửa = most.', 'Năm 2004 có 30 vụ, năm ngoái <b>none</b>: trái với đề.',
           'Khách nước ngoài đến tìm hiểu, nhưng bài không nói thị trấn nào đã làm theo.'],
       post='Would this plan work in your town? Give one reason.'),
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
               {'b': 'text', 'html': '<h3>Part 2 · 3 minutes</h3><p>You have <b>one minute</b> to prepare and <b>one to two minutes</b> to speak.</p><p><b>Describe a town or city that you would like to visit.</b></p><p>You should say:</p>'
                                    '<ul class="cues"><li>where it is</li><li>how you know about it</li><li>what you would like to do there</li></ul><p>and explain why you would like to visit this place.</p>'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>The examiner checks</h3><ul class="cues"><li>Part 1: every answer has at least three sentences.</li><li>Part 2: all four points are there, and the talk is longer than one minute.</li><li>The candidate uses at least five words of Unit 1.</li></ul>'
                                    '<h3>After the test</h3><p>Examiner, tell your partner <b>one thing that was good</b> and <b>one thing to do better</b>. Then change roles.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='tick', title='After the test – Same meaning, different words', sub='The question and the text say the same thing in different words · 20 questions',
       say='In the test, the question never uses the same words as the text. Find the pairs from today’s test!',
       blocks=[{'b': 'set', 'tag': 'Practice', 'title': 'Same meaning · 20 questions', 'r': '🔎 Choose or write the words that mean the same.',
                'qs': [('not too expensive for most people = ___', 'affordable|available|crowded', 'affordable: giá phải chăng.'),
                       ('the areas of a town that are far from the centre = the [[outskirts]]', 'outskirts: vùng ven, luôn có s.'),
                       ('full of people = ___', 'crowded|lively|historic', 'crowded: đông đúc.'),
                       ('“The vans had to leave before 10 a.m.” = The vans could not stay in the centre ___ 10 a.m.', 'after|before|at', 'Phải rời đi trước 10 giờ = không được ở lại sau 10 giờ.'),
                       ('“Drivers do not pay for the car parks.” = The car parks are [[free]].', 'free: miễn phí.'),
                       ('“in less than fifteen minutes” = in ___ fifteen minutes', 'under|over|exactly', 'less than = under: chưa tới.'),
                       ('“The opposite happened.” = The shop owners were ___.', 'wrong|right|early', 'Họ nghĩ khách sẽ không đến nữa, nhưng thực tế ngược lại: họ đã nghĩ sai.'),
                       ('“Last year, there were none.” = Last year, there were ___ serious accidents.', 'no|few|some', 'none = không có vụ nào.'),
                       ('“The River Tour is full.” = There are no places ___ on the River Tour.', 'available|affordable|diverse', 'available: còn chỗ.'),
                       ('half past nine = 9.[[30]]', 'half past = 30 phút.'),
                       ('“It’s 12 pounds each.” Three people pay ___ pounds.', '36|12|24', 'each = mỗi người: 3 × 12 = 36.'),
                       ('a place where you live or stay = [[accommodation]]', 'accommodation: chỗ ở. Danh từ không đếm được, không thêm s.'),
                       ('“The buses are full of people in the morning.” = The buses are ___ in the morning.', 'crowded|relaxed|historic', 'full of people = crowded: đông đúc.'),
                       ('the people who live in a particular place = the [[locals]]', 'locals: người dân địa phương.'),
                       ('“Sixty new shops and cafés opened in the centre.” = The centre now has sixty ___ shops and cafés than before.', 'more|fewer|older', 'Mở thêm 60 cửa hàng = nhiều hơn trước 60 cửa hàng.'),
                       ('buses, trains and other vehicles that everyone can use = public [[transport]]', 'public transport: phương tiện công cộng.'),
                       ('“About 70% of children walk to school.” = ___ children walk to school.', 'Most|Few|All', '70% là phần lớn (most), không phải tất cả (all).'),
                       ('“Tolbury is now more popular than ever.” = ___ people want to live in Tolbury now.', 'More|Fewer|No', 'more popular: được nhiều người thích hơn.'),
                       ('“Cars cannot enter the centre.” = The centre is ___ to cars.', 'closed|open|free', 'Xe hơi không được vào: khu trung tâm đóng với xe hơi.'),
                       ('~Flats in the centre are no longer affordable.', 'no longer = không còn nữa.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing – Tolbury (introduction, overview and Body 1)', sub='Formulas 1–12 on a new chart · 12 questions · write three paragraphs',
       say='A new chart, the same formulas. Do it like you did in class today: check every number against the chart!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'The formulas on a new chart · 12 questions', 'chart': TOL, 'r': '📊 Look at the chart and answer.',
                'qs': [('The bar chart [[illustrates|shows]] how people travel to the centre of Tolbury.', 'The bar chart là số ít, động từ có s.'),
                       ('Which sentence is a good overview?', 'Overall, walking is the most popular way, while the taxi is the least popular.|Overall, 38% of people walk and 4% take a taxi.|Overall, the chart has five bars.', 'Overview nêu điểm nổi bật nhất và không có số.'),
                       ('It is also [[clear]] that most people walk or take the bus.', 'It is also clear that + mệnh đề.'),
                       ('Looking first [[at]] the most common ways, people who walk account for 38%.', 'Looking first at + danh từ.'),
                       ('People who walk [[account]] for 38%, which is the highest figure. (account)', 'People là số nhiều: account for, không thêm s.'),
                       ('People who walk account for 38%, ___ by people who take the bus at 27%.', 'followed|following|follow', 'followed by + danh từ: theo sau là.'),
                       ('[[Regarding]] the other ways, the bicycle accounts for 19%.', 'Regarding + danh từ: về phần.'),
                       ('The figure ___ the bicycle is 19%.', 'for|of|in', 'The figure for + danh từ.'),
                       ('The figure for the bicycle is 19%, [[compared]] with 4% for the taxi.', 'compared with: so với.'),
                       ('27% is ___.', 'just over a quarter|nearly a fifth|exactly a third', '25% là một phần tư. 27% là hơn một phần tư một chút.'),
                       ('Only 4% of people take a taxi, which is the ___ figure.', 'lowest|highest|most', 'Số nhỏ nhất: the lowest figure.'),
                       ('~The taxi is the least popular way to travel.', 'the least popular: ít phổ biến nhất.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write the introduction, the overview and Body 1', 'min': 80, 'chart': TOL,
                'task': '<p>The bar chart below shows the percentage of visitors who choose each way of travelling to the centre of Tolbury.</p><p>Write the introduction, the overview and Body 1.</p>',
                'steps': [['Introduction', '**The bar chart illustrates** how …', 15], ['Overview', '**Overall,** … **while** … · **It is also clear that** … (no numbers)', 30],
                          ['Body 1', 'Walking and the bus: **Looking first at** … **account for** … **followed by** …', 35]],
                'check': ['The introduction says the task in new words', 'No numbers in the overview', 'Body 1 starts with <b>Looking first at</b>', 'Every number is the same as on the chart'],
                'model': '<p>The bar chart illustrates how people travel to the centre of Tolbury.</p><p>Overall, walking is the most popular way to reach the centre, while taking a taxi is the least popular. It is also clear that most people walk or take the bus.</p>'
                         '<p>Looking first at the most common ways, people who go on foot account for 38%, which is the highest figure, followed by people who take the bus at 27%.</p>'}]),
  dict(t='dict', title='A town without cars', segs=[[['Lucy', 'Twenty years ago, the centre of our town was very [[crowded]].']], [['Lucy', 'Now, cars cannot enter the [[historic]] centre.']],
                                                  [['Lucy', 'People leave their cars on the [[outskirts]] and [[walk]].']], [['Lucy', 'There is a [[lively]] market in the main [[square]] every week.']],
                                                  [['Lucy', 'About [[seventy|70]] percent of children walk to [[school]].']], [['Lucy', 'However, flats in the centre are not [[affordable]].']]]),
  dict(t='warm', title='Word review', sub='12 more words of Unit 1', say='These twelve words were not in today’s test. Do you still remember them?',
       words=['reputation', 'crime rate', 'scenery', 'spectacular', 'newcomer', 'in a hurry', 'fully equipped', 'have access to', 'diverse', 'income', 'cost of living', 'satisfied'])],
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
 red=dict(t='read', timer=15, title='Extra reading – The village of books', sub='Note completion, True / False / Not Given · 11 questions · 15 minutes',
       say='A small village found a new life. Read the notes first, then look for the numbers and the names.',
       pre=[['“a retired teacher”: the person …', ['is a teacher now', 'was a teacher in the past', 'wants to be a teacher'], 1, 'retired: đã nghỉ hưu.'],
            ['Where is the answer to question 1 probably?', ['in the last paragraph', 'in the first paragraph', 'in the title'], 1, 'Các câu điền từ đi theo thứ tự của bài.'],
            ['The passage says the opposite of the statement. You choose …', ['NOT GIVEN', 'TRUE', 'FALSE'], 2, 'Thông tin trái ngược: FALSE.']],
       ptitle='The village of books',
       text='<p>Forty years ago, Carrow was a quiet farming village with one shop and a serious problem. <span class="ev" data-q="1">There were no jobs</span>, so most young people left as soon as they finished school. <span class="ev" data-q="2">The village school had only eleven pupils</span>, and the bus to the nearest town ran twice a week.</p>\n'
            '<p>The change began <span class="ev" data-q="3">in 1986</span>, when <span class="ev" data-q="4">a retired teacher called Tom Pryce</span> opened a second-hand bookshop in an empty farm building. <span class="ev" data-q="7">People in the village laughed at him.</span> However, book lovers heard about the shop and started to drive to Carrow at weekends. Pryce could not find room for all his books, so he asked his neighbours to help. Soon, there was a bookshop in the old bakery, <span class="ev" data-q="8">another in the fire station</span> and even one in a garden shed.</p>\n'
            '<p>Today, Carrow has only 900 residents, but <span class="ev" data-q="5">it has 24 bookshops</span>. About 150,000 visitors come every year. <span class="ev" data-q="6">Most of them arrive in May</span>, when the village holds <span class="ev" data-q="9">a ten-day book festival</span> with talks by famous writers. During the festival, every spare room in the village is full, and many locals rent their gardens to campers.</p>\n'
            '<p>The bookshops gave the village a new life. There are now five cafés, a small hotel and a daily bus service. Young people can find work without moving away, and the school has more than sixty pupils.</p>\n'
            '<p>Not everyone is happy, however. In summer, the narrow streets are crowded, and <span class="ev" data-q="10">it is difficult to find a parking space</span>. Some older residents also say that the village now belongs to tourists. Pryce, who is 89, does not agree. “Before the books, Carrow was dying,” he says. “Now, you can hear children in the street again.”</p>',
       qtitle='Questions 1–6', rub='Complete the notes. Choose ONE WORD OR A NUMBER from the passage for each answer.',
       qs='<div class="notes"><h3>Carrow: the village of books</h3><p><b>Carrow in the past</b></p><ul><li>young people left because there were no {1}</li><li>only {2} pupils at the village school</li></ul>'
          '<p><b>The first bookshop</b></p><ul><li>opened in {3}</li><li>owner: Tom Pryce, a retired {4}</li></ul><p><b>Carrow today</b></p><ul><li>number of bookshops: {5}</li><li>a book festival every {6}</li></ul></div>'
          '<h3>Questions 7–11</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{7:no} People in Carrow liked Tom Pryce’s idea from the start.</p>{7:tf}</div><div class="tfq"><p>{8:no} One of the bookshops is in a fire station.</p>{8:tf}</div>'
          '<div class="tfq"><p>{9:no} The book festival lasts for more than a week.</p>{9:tf}</div><div class="tfq"><p>{10:no} It is easy to park in the village in summer.</p>{10:tf}</div>'
          '<div class="tfq"><p>{11:no} Tom Pryce still works in his bookshop every day.</p>{11:tf}</div>',
       ans=[['jobs'], ['eleven', '11'], ['1986'], ['teacher'], ['24'], ['May'], ['FALSE'], ['TRUE'], ['TRUE'], ['FALSE'], ['NOT GIVEN']],
       ex=['There were no <b>jobs</b>.', 'only <b>eleven</b> pupils.', 'The change began in <b>1986</b>.', 'a retired <b>teacher</b> called Tom Pryce.', 'it has <b>24</b> bookshops.', 'Most of them arrive in <b>May</b>, khi làng có lễ hội sách.',
           'People in the village <b>laughed at him</b>: trái với đề.', 'another in the <b>fire station</b>.', 'a <b>ten-day</b> festival: mười ngày là hơn một tuần.', 'it is <b>difficult</b> to find a parking space: trái với đề.',
           'Bài chỉ nói ông 89 tuổi và ý kiến của ông, không nói ông còn làm việc ở tiệm hay không.'],
       post='Would you like to live in a village like Carrow? Why / Why not?'))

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
