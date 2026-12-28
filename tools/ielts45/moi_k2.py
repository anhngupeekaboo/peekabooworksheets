"""Day mới của khóa IELTS 4.5–5.0 (Unit 5–8): 4 buổi luyện đề (p5–p8) và 2 buổi chữa bài thi (c3, c4).
Nội dung viết mới hoàn toàn. Không có từ mới, không có công thức mới: chỉ dùng từ, dạng câu hỏi và công thức đã học tới buổi đó.
t='warm': thẻ ôn các từ đã học (bakhoa lấy nghĩa và tiếng từ trang flashcard gốc) · 'from': dùng lại bài của đề thi thử để chữa, lấy nguyên văn từ đề."""
SKE = {'kind': 'multi', 'title': 'Skerry Island', 'charts': [{'kind': 'line', 'unit': '', 'title': 'A. Number of puffins on Skerry Island', 'x': [2000, 2005, 2010, 2015, 2020, 2025], 'series': [['Puffins', [900, 600, 300, 700, 1500, 2100]]]},
                                                             {'kind': 'gbar', 'unit': '', 'title': 'B. Number of visitors to the island each year', 'x': [2000, 2005, 2010, 2015, 2020, 2025], 'series': [['Visitors', [1000, 900, 800, 2000, 4500, 6000]]]}]}
LYN = {'kind': 'multi', 'title': 'Lyn Valley', 'charts': [{'kind': 'line', 'unit': '', 'title': 'A. Number of storks in the Lyn Valley', 'x': [2000, 2005, 2010, 2015, 2020, 2025], 'series': [['Storks', [40, 20, 10, 30, 70, 110]]]},
                                                          {'kind': 'gbar', 'unit': '', 'title': 'B. Number of factories on the River Lyn', 'x': [2000, 2005, 2010, 2015, 2020, 2025], 'series': [['Factories', [12, 14, 15, 9, 5, 3]]]}]}

NEW = {}
# ============================================================ p5 · Day 5 · luyện đề Unit 5
NEW['p5'] = dict(
 title='Unit 5 Test practice', en='Unit 5 Test practice', boo='quiz', unit=(5, 'Animal world'), mins=[6, 20, 24, 20, 20],
 pages='Test practice with the words, question types and formulas of Unit 5 · no new words · bring your report about Skerry Island',
 path=['The words of Unit 5 · notes · True / False / Not Given · short answers · Formulas 1–14',
       'One Listening part · one Reading passage in 20 minutes · a better body paragraph · Speaking Parts 1, 2 and 3 in pairs',
       'Unit 5 Challenge: two new charts and a full report in 20 minutes'],
 book='Finish the pages of WB Unit 5 that you have not done yet', app='Speaking app: Part 2, a wild animal that lives in your country',
 cls=[
  dict(t='warm', title='Warm-up – Words for today’s test', sub='10 words of Unit 5 that you will meet in today’s test', say='No new words today! Say each word before you turn the card over.',
       words=['species', 'breed', 'prey', 'hunt', 'attack', 'survive', 'feed', 'weigh', 'tame', 'bite']),
  dict(t='listen', once=True, group='Listening', title='Listening – The hedgehog hospital', sub='Test practice · Note completion, Multiple choice · 10 questions · listen once',
       say='This is like Part 2 of the test: one person speaks. Read the questions for 30 seconds, then listen once.',
       rub='Questions 1–6: complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. Questions 7–10: choose the correct letter, A, B or C.',
       pre=[['Gap 3 – “last year: helped ___ hedgehogs”. You will also hear how many animals the hospital has room for. Which number do you need?', ['the number of animals last year', 'the number of cages', 'the first number that you hear'], 0, 'Đọc kỹ từ quanh chỗ trống: last year, helped.'],
            ['Gap 4 – “main reason why hedgehogs arrive”. The speaker gives three reasons. Which one do you write?', ['the first reason', 'the reason after “But the main reason is”', 'all three'], 1, 'But the main reason is … báo hiệu đáp án.'],
            ['Gap 5 – “about ___ grams”. What kind of answer is it?', ['a number', 'a season', 'a place'], 0, 'Trước grams là một con số.']],
       form='<h3>Questions 1–6</h3><div class="notes"><h3>Greenway hedgehog hospital</h3><ul><li>opened in {1}</li><li>today: room for {2} animals</li><li>last year: helped {3} hedgehogs</li><li>main reason why hedgehogs arrive: {4}</li>'
            '<li>a healthy adult weighs about {5} grams</li><li>a hedgehog under 450 grams in autumn stays until {6}</li></ul></div>'
            '<h3>Questions 7–10</h3><div class="tfq mc"><p>{7:no} Where do new volunteers start?</p><p>A. in the garden<br>B. in the kitchen<br>C. with the baby hedgehogs</p>{7:abc}</div>'
            '<div class="tfq mc"><p>{8:no} Why must volunteers wear gloves?</p><p>A. The cages are dirty.<br>B. Hedgehogs may bite.<br>C. The rooms are cold.</p>{8:abc}</div>'
            '<div class="tfq mc"><p>{9:no} Volunteers should not talk loudly because</p><p>A. the animals are ill.<br>B. the animals must stay wild.<br>C. the neighbours complain.</p>{9:abc}</div>'
            '<div class="tfq mc"><p>{10:no} When does the hospital need the most help?</p><p>A. in the mornings<br>B. in the afternoons<br>C. in the evenings</p>{10:abc}</div>',
       ans=[['2009'], ['60', 'sixty'], ['480'], ['hunger'], ['800'], ['spring'], ['B'], ['B'], ['B'], ['C']],
       ex=['We opened in <b>2009</b>.', 'we have room for <b>60</b> animals. Ba cái chuồng là lúc mới mở.', 'Last year, we helped <b>480</b> hedgehogs.', 'But the main reason is <b>hunger</b>. Xe và chó là hai lý do khác.',
           'A healthy adult weighs about <b>800</b> grams. 450 là mức quá nhẹ.', 'it stays with us until <b>spring</b>.', 'New volunteers start in the <b>kitchen</b>. Cho nhím con ăn là việc về sau.', 'hedgehogs <b>bite</b> when they’re afraid.',
           'These are wild animals, not pets, and we don’t want them to become tame.', 'We need help most in the <b>evenings</b>, because hedgehogs sleep during the day.'],
       audio=[['Woman', 'Good evening, and thank you for coming. I’m Sally, and I look after the volunteers here at the Greenway hedgehog hospital.'],
              ['Woman', 'Let me start with some facts. We opened in 2009 with only three cages in my kitchen. Today, we have room for 60 animals. Last year, we helped 480 hedgehogs, and most of them went back to the wild.'],
              ['Woman', 'Why do they come to us? Some are hit by cars, and some are attacked by dogs. But the main reason is hunger. Hedgehogs feed on insects, and in dry summers they can’t find enough.'],
              ['Woman', 'When a hedgehog arrives, we first weigh it. A healthy adult weighs about 800 grams. If it weighs less than 450 grams in autumn, it can’t survive the winter, so it stays with us until spring.'],
              ['Woman', 'Now, what do volunteers do? You don’t need any experience. New volunteers start in the kitchen. You prepare the food and clean the bowls. After a month, you can help to clean the cages, and later you can feed the babies. That’s everybody’s favourite job.'],
              ['Woman', 'Please remember two things. First, wear gloves all the time, because hedgehogs bite when they’re afraid. Second, don’t talk loudly. These are wild animals, not pets, and we don’t want them to become tame.'],
              ['Woman', 'We need help most in the evenings, because hedgehogs sleep during the day. Each evening shift is from six to nine.'],
              ['Woman', 'And finally, we give every volunteer a free T-shirt and, of course, as much tea as you can drink.']],
       post='Would you like to work with wild animals? Tell your partner why or why not.'),
  dict(t='read', timer=20, group='Reading', title='Reading – Guard dogs for penguins', sub='Test practice · Note completion, True / False / Not Given, Short answers · 13 questions · 20 minutes',
       say='One passage, 13 questions, 20 minutes, like in the test. Do the notes first: the answers come in the same order as the text.',
       pre=[['How long can you spend on each question?', ['about 5 minutes', 'about 1 minute 30 seconds', '10 seconds'], 1, '20 phút chia cho 13 câu, khoảng 1 phút rưỡi mỗi câu.'],
            ['“NO MORE THAN TWO WORDS AND/OR A NUMBER”: which answer is wrong?', ['eight weeks', 'at eight weeks old', 'a film'], 1, 'at eight weeks old là bốn từ.'],
            ['The passage says nothing about the statement. You choose …', ['FALSE', 'TRUE', 'NOT GIVEN'], 2, 'Bài không nhắc tới: NOT GIVEN.']],
       ptitle='Guard dogs for penguins',
       text='<p>Stony Island is a small rock off the south coast of Australia. It is the home of the little penguin, <span class="ev" data-q="6">the smallest penguin species in the world</span>, which is only about 30 centimetres tall. Twenty-five years ago, <span class="ev" data-q="1">about 800 penguins</span> bred on the island. Every evening, visitors stood on the beach to watch them come home from the sea.</p>\n'
            '<p>Then the foxes arrived. The water between the island and the beach is not deep, and <span class="ev" data-q="2">at low tide, foxes could simply walk across</span>. <span class="ev" data-q="7">A fox kills more prey than it can eat</span>, and one animal can kill dozens of birds in a night. <span class="ev" data-q="3">By 2005, fewer than ten penguins were left.</span> The town tried fences and traps, but nothing worked.</p>\n'
            '<p>The solution came from <span class="ev" data-q="4">a chicken farmer</span>, Bill Hooper. For years, foxes attacked his chickens. Then he bought a large white sheepdog, and the attacks stopped. The dog did not hunt the foxes. It simply lived with the chickens, and its smell and its bark kept the foxes away. “If it works for chickens, it will work for penguins,” he told the town council. Many people laughed at the idea.</p>\n'
            '<p>In 2006, the council agreed to try. The first dog, Pepper, was sent to the island alone. <span class="ev" data-q="9">She felt so lonely that she swam back to the beach after three weeks.</span> The next year, <span class="ev" data-q="10">two dogs went together</span>, and they stayed. Since then, not one penguin has been killed by a fox.</p>\n'
            '<p>Today, <span class="ev" data-q="5">about 180 penguins</span> live on Stony Island again. <span class="ev" data-q="11">The dogs work five days a week</span> during the breeding season, and a team of volunteers looks after them. <span class="ev" data-q="12">New puppies start their training at the age of eight weeks</span>: they must learn the smell of penguins and never chase a bird. The island is now closed to tourists, but the dogs have become stars. <span class="ev" data-q="13">A film about them brought thousands of visitors to the town.</span></p>',
       qtitle='Questions 1–5', rub='Complete the notes. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.',
       qs='<div class="notes"><h3>The penguins of Stony Island</h3><ul><li>25 years ago: about {1} penguins</li><li>the problem: foxes walked to the island at low {2}</li><li>by 2005: fewer than {3} penguins</li><li>the idea came from a chicken {4}</li><li>today: about {5} penguins</li></ul></div>'
          '<h3>Questions 6–9</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{6:no} The little penguin is the smallest kind of penguin.</p>{6:tf}</div><div class="tfq"><p>{7:no} Foxes only kill the animals that they need for food.</p>{7:tf}</div>'
          '<div class="tfq"><p>{8:no} The town council paid Bill Hooper for his idea.</p>{8:tf}</div><div class="tfq"><p>{9:no} The first dog stayed on the island for a whole year.</p>{9:tf}</div>'
          '<h3>Questions 10–13</h3><p>Answer the questions. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.</p>'
          '<p>{10} How many dogs went to the island in the second year?</p><p>{11} How many days a week do the dogs work in the breeding season?</p><p>{12} How old are the puppies when their training begins?</p><p>{13} What brought thousands of visitors to the town?</p>',
       ans=[['800'], ['tide'], ['ten', '10'], ['farmer'], ['180'], ['TRUE'], ['FALSE'], ['NOT GIVEN'], ['FALSE'], ['two', '2', 'two dogs'], ['five', '5', 'five days'], ['eight weeks', '8 weeks'], ['a film', 'film']],
       ex=['about <b>800</b> penguins bred on the island.', 'at low <b>tide</b>, foxes could simply walk across.', 'fewer than <b>ten</b> penguins were left.', 'a chicken <b>farmer</b>, Bill Hooper.', 'about <b>180</b> penguins live on Stony Island again.',
           'the smallest penguin species in the world.', 'A fox kills more prey than it can eat: trái với đề.', 'Bài không nói ông có được trả tiền hay không.', 'she swam back to the beach after three weeks: trái với đề.',
           '<b>two</b> dogs went together.', 'The dogs work <b>five</b> days a week.', 'at the age of <b>eight weeks</b>.', '<b>A film</b> about them brought thousands of visitors.'],
       post='Many people laughed at Bill Hooper’s idea. Why do you think they laughed?'),
  dict(t='page', group='Writing Task 1', boo='report', title='Writing Task 1 – A better body paragraph', sub='Correct ten mistakes · rewrite one paragraph of your report about Skerry Island',
       say='Your teacher has marked your report about Skerry Island. Today, you make one paragraph better!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'Find and correct · 10 questions', 'chart': SKE, 'r': '🔎 Each sentence has ONE mistake. Correct it. Check the numbers against the charts!',
                'qs': [('“The number of puffins <u>fall</u> from 900 to 300 between 2000 and 2010.” Correct: [[fell]]', 'Quá khứ của fall là fell.'),
                       ('“The number of puffins decreased <u>sharp</u>.” Correct: [[sharply]]', 'Công thức 3: động từ + trạng từ.'),
                       ('“There was a <u>sharply</u> fall in the number of puffins.” Correct: [[sharp]]', 'Công thức 5: There was a + tính từ + danh từ.'),
                       ('“Between 2020 and 2025, the number of visitors rose <u>to</u> 1,500, from 4,500 to 6,000.” Correct: rose [[by]] 1,500', 'by + mức thay đổi: 6,000 − 4,500 = 1,500.'),
                       ('“<u>In</u> 2000 to 2010, both figures fell.” Correct: [[From|from]] 2000 to 2010', 'Công thức 4: from … to …'),
                       ('“The number of puffins <u>were</u> 2,100 in 2025.” Correct: [[was]]', 'The number of + danh từ số nhiều + động từ số ít.'),
                       ('“There was a rise <u>of</u> the number of visitors.” Correct: a rise [[in]] the number', 'a rise in + danh từ.'),
                       ('“The number of visitors rose more quickly <u>that</u> the number of puffins.” Correct: [[than]]', 'Công thức 9: more quickly than.'),
                       ('“The first chart shows the number of puffins, <u>during</u> the second one shows the number of visitors.” Correct: [[while]]', 'Công thức 10: The first chart shows …, while the second one …'),
                       ('~Overall, both figures fell at first and then rose sharply.', 'Công thức 11: overview nêu hai xu hướng, không có số.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Rewrite one body paragraph', 'min': 55, 'chart': SKE,
                'task': '<p><b>Open your report about Skerry Island with your teacher’s comments.</b> Choose the body paragraph with more mistakes and write it again.</p>'
                        '<p><b>No report today?</b> Rewrite this student’s paragraph. It has six mistakes.</p>'
                        '<p><i>In 2000 to 2010, both figures fell. The number of puffins decreased sharp from 900 to 300. Similarly, the number of visitors also go down. There was a slightly decrease from 1,000 in 900 in 2005, and then the figure fell to 800 in 2010. However, the number of puffins fell more quickly that the number of visitors.</i></p>',
                'steps': [('My teacher’s comments', 'Copy the two most important comments, or write the six mistakes that you found.', 10), ('My new paragraph', 'Numbers from both charts: **fell from … to …** · **Similarly,** … · **There was a slight / sharp** … **in** … · **more quickly than** …', 45)],
                'check': ['I corrected every mistake that my teacher marked', 'Every number is the same as in the charts', 'Past simple for finished years', 'I used <b>Similarly</b>, <b>while</b> or <b>during the same period</b>'],
                'model': '<p><b>The student’s paragraph without mistakes:</b></p><p><b>From</b> 2000 to 2010, both figures fell. The number of puffins decreased <b>sharply</b> from 900 to 300. Similarly, the number of visitors also <b>went</b> down. '
                         'There was a <b>slight</b> decrease from 1,000 <b>to</b> 900 in 2005, and then the figure fell to 800 in 2010. However, the number of puffins fell more quickly <b>than</b> the number of visitors.</p>'}]),
  dict(t='page', group='Speaking', boo='speak', title='Speaking – Parts 1, 2 and 3 as in the test', sub='In pairs: examiner and candidate · about 9 minutes each',
       say='One of you is the examiner. The examiner reads the questions and watches the clock. Then change!',
       blocks=[{'b': 'text', 'html': '<h3>Part 1 · 3 minutes</h3><p><b>Animals</b></p><ol class="cues"><li>Which animal would you like to see in the wild?</li><li>Were you afraid of any animal when you were a child?</li></ol>'
                                    '<p><b>Nature</b></p><ol class="cues"><li>Do you like spending time in nature?</li><li>Is there a park or a forest near your home?</li></ol>'},
               {'b': 'text', 'html': '<h3>Part 2 · 3 minutes</h3><p>You have <b>one minute</b> to prepare and <b>one to two minutes</b> to speak.</p><p><b>Describe a wild animal that lives in your country.</b></p><p>You should say:</p>'
                                    '<ul class="cues"><li>what it looks like</li><li>where it lives</li><li>what it eats</li></ul><p>and explain what you think about this animal.</p>'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>Part 3 · 3 minutes</h3><p>Give a <b>direct answer</b>, an <b>explanation</b> and an <b>example</b>.</p><ol class="cues"><li>Why do many people like watching films about animals?</li><li>Is it better to see animals in a zoo or in the wild?</li></ol>'
                                    '<h3>The examiner checks</h3><ul class="cues"><li>Part 1: every answer has at least three sentences.</li><li>Part 2: all four points are there, and the talk is longer than one minute.</li><li>Part 3: every answer has a direct answer, an explanation and an example.</li><li>The candidate uses at least five words of Unit 5.</li></ul>'
                                    '<h3>After the test</h3><p>Examiner, tell your partner <b>one thing that was good</b> and <b>one thing to do better</b>. Then change roles.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='tick', title='Reading skills – Find the heading', sub='What is the paragraph about? · 20 questions',
       say='A heading gives the main idea of the whole paragraph, not one detail. Read both sentences before you choose!',
       blocks=[{'b': 'set', 'tag': 'Practice', 'title': 'Headings and words · 20 questions', 'r': '🔎 Questions 1–10: choose the best heading for the short text in “ ”. Questions 11–19: write the Unit 5 word.',
                'qs': [('“Hedgehogs sleep all day under leaves. At night, they walk up to two kilometres to look for food.”', 'A busy night after a quiet day|What hedgehogs eat|Why hedgehogs are in danger', 'Cả hai câu: ngày ngủ, đêm đi kiếm ăn.'),
                       ('“A fox needs a safe place for its babies. It often digs a hole under a tree, or it uses an old one.”', 'A home for the family|How foxes hunt|Foxes in the city', 'Ý chính: chỗ ở an toàn cho con.'),
                       ('“In the past, people hunted the birds for their feathers. Today, the biggest danger is plastic in the sea.”', 'Old and new dangers|Beautiful feathers|Cleaning the sea', 'In the past … Today …: mối nguy xưa và nay.'),
                       ('“The young bird cannot fly, so both parents bring it fish. They make up to twenty trips a day.”', 'Hard-working parents|Learning to fly|The best fish', 'Ý chính: bố mẹ vất vả kiếm mồi.'),
                       ('“Penguins look slow on land. In the water, however, they swim faster than most fish.”', 'Slow on land, fast in water|What penguins eat|Life on the ice', 'however nối hai ý trái ngược.'),
                       ('“Every autumn, the birds leave the cold north. They fly 4,000 kilometres to spend the winter in Africa.”', 'A long journey south|The birds of Africa|A cold winter', 'Ý chính: chuyến bay dài về phương nam.'),
                       ('“The frog’s bright colours are a message. They tell other animals: I am full of poison, so do not eat me.”', 'Colours that warn|A beautiful pet|What frogs eat', 'Màu sắc là lời cảnh báo.'),
                       ('“Researchers put a small radio on each turtle. Now they can follow the animals on a computer.”', 'Following animals with technology|Why turtles swim so far|A new kind of radio', 'Ý chính: theo dõi động vật bằng công nghệ.'),
                       ('“Wolves do not hunt alone. The group works together, and each animal has its own job.”', 'Teamwork|A lonely hunter|What wolves fear', 'works together: làm việc theo nhóm.'),
                       ('“Twenty years ago, there were only 50 of these monkeys. Thanks to the new park, there are now more than 400.”', 'Good news for a rare species|A new park for tourists|Why monkeys disappear', 'Số lượng tăng từ 50 lên hơn 400: tin tốt.'),
                       ('The natural home of an animal is its [[habitat]].', 'habitat: môi trường sống.'),
                       ('A kind of animal or plant is a [[species]].', 'species: loài. Số ít và số nhiều giống nhau.'),
                       ('An animal that may soon disappear from the world is [[endangered]].', 'endangered: có nguy cơ tuyệt chủng.'),
                       ('Birds lay their eggs in a [[nest]].', 'nest: tổ.'),
                       ('An animal that another animal hunts and eats is its [[prey]].', 'prey: con mồi.'),
                       ('Some birds [[migrate]] to warmer countries every winter.', 'migrate: di cư.'),
                       ('An animal that is not afraid of people is [[tame]].', 'tame: đã thuần, dạn người.'),
                       ('To stay alive in a difficult situation is to [[survive]].', 'survive: sống sót.'),
                       ('A person who studies something carefully is a [[researcher]].', 'researcher: nhà nghiên cứu.'),
                       ('~A heading gives the main idea of the paragraph.', 'heading: tiêu đề đoạn.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing – Storks and factories (introduction, overview and Body 1)', sub='Formulas 1–14 on two new charts · 12 questions · write three paragraphs',
       say='Two new charts, the same formulas. This time, the two figures go in different directions!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'The formulas on two new charts · 12 questions', 'chart': LYN, 'r': '📊 Look at the charts and answer.',
                'qs': [('The first chart shows the number of storks in the Lyn Valley, [[while]] the second one shows the number of factories on the River Lyn.', 'Công thức 10: The first chart shows …, while the second one …'),
                       ('Which sentence is a good overview?', 'Overall, the number of storks fell at first and then rose sharply, while the number of factories rose slightly and then fell.|Overall, there were 40 storks in 2000 and 110 in 2025.|Overall, the charts show storks and factories.', 'Overview nêu hai xu hướng và không có số.'),
                       ('From 2000 to 2010, the number of storks [[fell|decreased|dropped]] from 40 to 10.', 'Từ 40 xuống 10: fell / decreased.'),
                       ('The number of storks fell ___ 30 between 2000 and 2010.', 'by|to|at', 'by + mức thay đổi: 40 − 10 = 30.'),
                       ('During the same [[period]], the number of factories rose slightly from 12 to 15.', 'Công thức 8: during the same period.'),
                       ('The number of factories rose ___ from 12 to 15.', 'slightly|sharply|quickly', 'Tăng 3 trong 10 năm: slightly.'),
                       ('After 2010, the number of storks increased ___ and reached 110 in 2025.', 'sharply|slightly|stable', 'Từ 10 lên 110: sharply.'),
                       ('There was a sharp [[fall|decrease|drop]] in the number of factories after 2010.', 'There was a + tính từ + danh từ + in.'),
                       ('After 2010, the number of storks rose, [[while|whereas]] the number of factories fell.', 'Công thức 9: …, while / whereas …'),
                       ('In 2025, there were 110 storks, which was ___ as in 2010.', 'eleven times as many|twice as many|half as many', '110 chia 10 bằng 11.'),
                       ('How do you divide the body paragraphs by time?', 'Body 1: 2000 to 2010 · Body 2: 2010 to 2025|Body 1: only 2025 · Body 2: only 2000|Body 1: the title · Body 2: the years', 'Công thức 12: chia theo thời điểm đổi chiều, năm 2010.'),
                       ('~As the number of factories fell, the number of storks rose.', 'Công thức 8: As + S + V, S + V.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write the introduction, the overview and Body 1', 'min': 80, 'chart': LYN,
                'task': '<p>The charts below show the number of storks in the Lyn Valley and the number of factories on the River Lyn from 2000 to 2025.</p><p>Write the introduction, the overview and Body 1 (2000 to 2010).</p>',
                'steps': [['Introduction', '**The first chart shows** …, **while the second one** …', 25], ['Overview', '**Overall,** … **fell at first and then** …, **while** … (no numbers)', 25],
                          ['Body 1: 2000 to 2010', '**From 2000 to 2010,** … **fell from … to …** · **During the same period,** …', 30]],
                'check': ['The introduction names both charts', 'No numbers in the overview', 'Body 1 has numbers from both charts', 'Every number is the same as in the charts'],
                'model': '<p>The first chart shows the number of storks in the Lyn Valley from 2000 to 2025, while the second one shows the number of factories on the River Lyn during the same period.</p>'
                         '<p>Overall, the number of storks fell at first and then rose sharply, while the number of factories rose slightly and then fell.</p>'
                         '<p>From 2000 to 2010, the number of storks decreased sharply from 40 to 10. During the same period, the number of factories rose slightly from 12 to 15, which was the highest figure in the second chart.</p>'}]),
  dict(t='dict', title='The dogs and the penguins', segs=[[['Lucy', 'The little penguin is the smallest [[species]] in the world.']], [['Lucy', 'Foxes [[attacked]] the birds at night.']],
                                                         [['Lucy', 'A fox kills more [[prey]] than it can eat.']], [['Lucy', 'The dogs do not [[hunt]] the foxes.']],
                                                         [['Lucy', 'Their smell keeps the foxes [[away]].']], [['Lucy', 'Today, the penguins [[breed]] on the island again.']]]),
  dict(t='warm', title='Word review', sub='12 more words of Unit 5', say='These twelve words were not in today’s test. Do you still remember them?',
       words=['wildlife', 'habitat', 'endangered', 'protect', 'nest', 'migrate', 'distance', 'researcher', 'creature', 'intelligent', 'curious', 'escape'])],
 lis=dict(t='listen', title='Extra listening – Saturday at the city farm', sub='Note completion, Matching · 10 questions', say='The farm manager welcomes new volunteers. Read the notes and the list A–F first!',
       rub='Questions 1–5: complete the notes. Write ONE WORD AND/OR A NUMBER for each answer. Questions 6–10: what does the speaker say about each animal? Write the correct letter, A–F.',
       pre=[['In a matching task, there are six letters but only five questions. Why?', ['One letter is not needed.', 'One question has two answers.', 'It is a mistake.'], 0, 'Luôn có lựa chọn thừa.'],
            ['Gap 3 – “volunteers start at ___ a.m.” You will also hear when the visitors arrive. Which time do you write?', ['when the visitors arrive', 'when the volunteers start', 'when the farm closes'], 1, 'Đọc kỹ từ quanh chỗ trống: volunteers start.'],
            ['The speaker talks about the animals …', ['in the same order as the questions', 'in a different order', 'only at the end'], 0, 'Bài nghe đi theo thứ tự câu hỏi.']],
       form='<h3>Questions 1–5</h3><div class="notes"><h3>Parkside City Farm · notes for volunteers</h3><ul><li>the farm opened in {1}</li><li>number of animals today: {2}</li><li>volunteers start at {3} a.m.</li><li>bring your own {4}</li><li>the shop sells eggs and {5}</li></ul></div>'
            '<h3>Questions 6–10</h3><ul class="notes"><li>A &nbsp;arrived last month</li><li>B &nbsp;is the oldest on the farm</li><li>C &nbsp;often escape</li><li>D &nbsp;must not be picked up</li><li>E &nbsp;will get a new home soon</li><li>F &nbsp;are afraid of children</li></ul>'
            '<p>{6} the goats</p><p>{7} the rabbits</p><p>{8} the ducks</p><p>{9} the donkey</p><p>{10} the chickens</p>',
       ans=[['1998'], ['75', 'seventy-five'], ['8.30', '8:30', 'half past eight'], ['lunch'], ['honey'], ['C'], ['D'], ['A'], ['B'], ['E']],
       ex=['The farm opened in <b>1998</b>.', 'today we have <b>75</b> animals. Bốn con gà là lúc mới mở.', 'Volunteers start at <b>half past eight</b>, một giờ trước khi khách đến.', 'please bring your own <b>lunch</b>. Găng tay và ủng thì trang trại phát.', 'our eggs and … our own <b>honey</b>.',
           'they often <b>escape</b>, so always close the gate.', 'visitors must not <b>pick them up</b>.', 'They <b>arrived last month</b> from a farm that closed.', 'He is 27 years old, so he is the <b>oldest</b> animal here.', 'next week we are going to build a <b>new one</b> for them.'],
       audio=[['Man', 'Welcome to Parkside City Farm, and thank you for giving us your Saturday.'],
              ['Man', 'The farm opened in 1998, in an old car park. We started with four chickens, and today we have 75 animals.'],
              ['Man', 'Volunteers start at half past eight, an hour before the visitors arrive, and finish at one o’clock. Wear old clothes, because you will get dirty. We give you gloves and boots, but please bring your own lunch.'],
              ['Man', 'There is a small shop next to the gate. It sells our eggs and, since last year, our own honey.'],
              ['Man', 'Now, let me introduce the animals. First, the goats. They are intelligent and curious, and they often escape, so always close the gate behind you.'],
              ['Man', 'The rabbits are in the wooden house on the left. Children love them, but visitors must not pick them up. Rabbits have thin bones, and a fall can kill them.'],
              ['Man', 'On the pond, you can see our six ducks. They arrived last month from a farm that closed, and they are still a little shy.'],
              ['Man', 'The grey donkey in the field is called Hector. He is 27 years old, so he is the oldest animal here.'],
              ['Man', 'And finally, the chickens. Their house is too small now, so next week we are going to build a new one for them. If you are good with a hammer, please tell me!']],
       post='Which job on the farm would you choose? Why?'),
 red=dict(t='read', timer=18, title='Extra reading – The engineers of the river', sub='Matching headings, Short answers, True / False / Not Given · 12 questions · 18 minutes',
       say='An animal that builds! Read the list of headings first, then read one paragraph at a time.',
       pre=[['A heading matches …', ['one word in the paragraph', 'the main idea of the whole paragraph', 'the first sentence only'], 1, 'Tiêu đề nêu ý chính của cả đoạn.'],
            ['There are seven headings and five paragraphs. So …', ['two headings are not needed', 'two paragraphs have two headings', 'the task is wrong'], 0, 'Luôn có tiêu đề thừa.'],
            ['“NO MORE THAN TWO WORDS AND/OR A NUMBER”: which answer is wrong?', ['fifteen minutes', 'for fifteen minutes', 'Norway'], 1, 'for fifteen minutes là ba từ.']],
       ptitle='The engineers of the river',
       text='<p><b>A</b> &nbsp;<span class="ev" data-q="1">Early in the morning, on a quiet river in Scotland, you may see a wall of wood and mud across the water. No person built it.</span> It is the work of a beaver, a brown animal about one metre long, with a flat tail and <span class="ev" data-q="6">orange front teeth</span> that never stop growing. With these teeth, it can cut down a small tree in a few minutes.</p>\n'
            '<p><b>B</b> &nbsp;<span class="ev" data-q="2">A beaver builds a dam for one reason: safety.</span> The dam stops the water, and a deep pond appears behind it. In the middle of the pond, the beaver builds its home from branches. The door is under the water, so other animals cannot get in. <span class="ev" data-q="10">A beaver is slow on land</span>, but it is an excellent swimmer and <span class="ev" data-q="7">can stay under water for fifteen minutes</span>.</p>\n'
            '<p><b>C</b> &nbsp;<span class="ev" data-q="3">Beavers once lived all over Britain. However, people hunted them for their thick fur, and about four hundred years ago, the last ones disappeared.</span> In 2009, researchers brought <span class="ev" data-q="8">a few families from Norway</span> to a forest in Scotland as a test. The animals survived and bred, and today there are more than a thousand.</p>\n'
            '<p><b>D</b> &nbsp;<span class="ev" data-q="4">The return of the beaver has helped many other species.</span> Fish, frogs and insects live in the new ponds, and birds come to feed on them. The dams also protect villages: <span class="ev" data-q="11">after heavy rain, they hold back the water, so the river rises more slowly and there are fewer floods</span>.</p>\n'
            '<p><b>E</b> &nbsp;<span class="ev" data-q="5">Not everybody welcomes the beavers.</span> <span class="ev" data-q="9">Farmers complain that the ponds cover their fields</span> and that the animals cut down their fruit trees. In some places, beavers are caught and moved to rivers far from farms. Researchers are now testing a simple solution: a pipe through the dam that keeps the pond small. The beavers do not seem to notice it.</p>',
       qtitle='Questions 1–5', rub='The passage has five paragraphs, A–E. Choose the correct heading for each paragraph from the list. There are two headings that you do not need.',
       qs='<ul class="notes"><li>i. &nbsp;Good news for other species</li><li>ii. &nbsp;How to catch a beaver</li><li>iii. &nbsp;Why a beaver needs a pond</li><li>iv. &nbsp;A builder without tools</li><li>v. &nbsp;Some people are not pleased</li><li>vi. &nbsp;The beaver’s favourite food</li><li>vii. &nbsp;Lost for centuries, then back</li></ul>'
          '<p>Paragraph A {1}</p><p>Paragraph B {2}</p><p>Paragraph C {3}</p><p>Paragraph D {4}</p><p>Paragraph E {5}</p>'
          '<h3>Questions 6–9</h3><p>Answer the questions. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.</p>'
          '<p>{6} What colour are a beaver’s front teeth?</p><p>{7} How long can a beaver stay under water?</p><p>{8} Which country did the new beavers come from?</p><p>{9} Who complains about the ponds?</p>'
          '<h3>Questions 10–12</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{10:no} Beavers move quickly on land.</p>{10:tf}</div><div class="tfq"><p>{11:no} Beaver dams help to prevent floods.</p>{11:tf}</div><div class="tfq"><p>{12:no} The pipes through the dams are expensive.</p>{12:tf}</div>',
       ans=[['iv'], ['iii'], ['vii'], ['i'], ['v'], ['orange'], ['fifteen minutes', '15 minutes'], ['Norway'], ['farmers', 'Farmers'], ['FALSE'], ['TRUE'], ['NOT GIVEN']],
       ex=['Đoạn A tả con vật xây một bức tường bằng răng của nó: <b>iv</b>.', 'Đoạn B giải thích vì sao nó đắp đập: để an toàn: <b>iii</b>.', 'Đoạn C: biến mất 400 năm rồi được đưa trở lại: <b>vii</b>.', 'Đoạn D: cá, ếch, chim và cả làng mạc được lợi: <b>i</b>.', 'Đoạn E: nông dân phàn nàn: <b>v</b>.',
           '<b>orange</b> front teeth.', 'can stay under water for <b>fifteen minutes</b>.', 'a few families from <b>Norway</b>.', '<b>Farmers</b> complain that the ponds cover their fields.',
           'A beaver is slow on land: trái với đề.', 'there are fewer floods.', 'Bài không nói gì về giá của ống.'],
       post='Should people bring back animals that disappeared long ago? Give one reason.'),
)

# ============================================================ p6 · Day 10 · luyện đề Unit 6
NEW['p6'] = dict(
 title='Unit 6 Test practice', en='Unit 6 Test practice', boo='quiz', unit=(6, 'Being human'), mins=[6, 20, 24, 20, 20],
 pages='Test practice with the words, question types and formulas of Unit 6 · no new words · bring your essay about changing a bad habit',
 path=['The words of Unit 6 · multiple choice · headings · sentence completion · True / False / Not Given · Formulas 1–9',
       'One Listening part · one Reading passage in 20 minutes · a better body paragraph · Speaking Parts 1, 2 and 3 in pairs',
       'Unit 6 Challenge: the conclusion and a full essay in 40 minutes'],
 book='Finish the pages of WB Unit 6 that you have not done yet', app='Speaking app: Part 2, a daily routine that you enjoy',
 cls=[
  dict(t='warm', title='Warm-up – Words for today’s test', sub='10 words of Unit 6 that you will meet in today’s test', say='No new words today! Say each word before you turn the card over.',
       words=['goal', 'give up', 'reward', 'achieve', 'effort', 'experiment', 'influence', 'positive', 'mood', 'stressed']),
  dict(t='listen', once=True, group='Listening', title='Listening – The laughter club', sub='Test practice · Multiple choice, Sentence completion · 10 questions · listen once',
       say='A radio reporter visits a club in a park. Read the questions for 30 seconds, then listen once.',
       rub='Questions 1–5: choose the correct letter, A, B or C. Questions 6–10: complete the sentences. Write ONE WORD AND/OR A NUMBER for each answer.',
       pre=[['Question 2 asks about “the first meeting”. You will also hear the number of members now. Which do you choose?', ['the number now', 'the number at the first meeting', 'the biggest number'], 1, 'Đọc kỹ câu hỏi: the first meeting.'],
            ['Question 4 asks about “today”. The speaker says “At first … These days …”. Where is the answer?', ['after “At first”', 'after “These days”', 'in both parts'], 1, 'These days = today.'],
            ['Gap 7 – “lasts ___ minutes”. What kind of answer is it?', ['a number', 'a day', 'a place'], 0, 'Trước minutes là một con số.']],
       form='<h3>Questions 1–5</h3><div class="tfq mc"><p>{1:no} Why did Rosa start the club?</p><p>A. Her doctor told her to laugh more.<br>B. She lost her job at the bank.<br>C. She went on holiday to India.</p>{1:abc}</div>'
            '<div class="tfq mc"><p>{2:no} How many people came to the first meeting?</p><p>A. three<br>B. five<br>C. thirty</p>{2:abc}</div>'
            '<div class="tfq mc"><p>{3:no} What do the members do in a meeting?</p><p>A. They tell jokes.<br>B. They watch funny videos.<br>C. They pretend to laugh.</p>{3:abc}</div>'
            '<div class="tfq mc"><p>{4:no} Who is the biggest group of members today?</p><p>A. retired people<br>B. office workers<br>C. students</p>{4:abc}</div>'
            '<div class="tfq mc"><p>{5:no} What must members do once a year?</p><p>A. pay a small fee<br>B. bring a friend<br>C. organise a meeting</p>{5:abc}</div>'
            '<h3>Questions 6–10</h3><p>The club does not meet on {6}.</p><p>A meeting lasts {7} minutes.</p><p>On rainy days, the club meets under the {8} near the lake.</p><p>Members should bring a bottle of {9}.</p><p>Next year, Rosa wants to start a club for {10}.</p>',
       ans=[['A'], ['A'], ['C'], ['B'], ['B'], ['Sunday', 'Sundays'], ['20', 'twenty'], ['bridge'], ['water'], ['teenagers']],
       ex=['My doctor told me to find a hobby that made me <b>laugh</b>.', '<b>Three</b>! My sister, my neighbour and me.', 'Nobody tells jokes. We just <b>pretend to laugh</b>.', 'These days, the biggest group is <b>office workers</b>. Lúc đầu là người đã nghỉ hưu.',
           'We only ask members to <b>bring a friend</b> once a year.', 'Every day except <b>Sunday</b>.', 'A meeting lasts <b>twenty</b> minutes.', 'Under the <b>bridge</b> near the lake.', 'Just a bottle of <b>water</b>.', 'a club for <b>teenagers</b> in schools.'],
       audio=[['Reporter', 'It’s seven o’clock on a cold morning, and I’m in Queen’s Park with about thirty people. They aren’t running, and they aren’t doing yoga. They’re laughing. Rosa, you started this laughter club. Why?'],
              ['Rosa', 'Four years ago, I worked in a bank, and I was stressed all the time. My doctor told me to find a hobby that made me laugh. Then I saw a video about laughter clubs in India, and I decided to start one here.'],
              ['Reporter', 'How many people came to the first meeting?'], ['Rosa', 'Three! My sister, my neighbour and me. We felt so embarrassed that we stood behind a tree.'],
              ['Reporter', 'And now?'], ['Rosa', 'Now about thirty members come every morning, and there are five more clubs in the city.'],
              ['Reporter', 'What happens in a meeting?'], ['Rosa', 'First, we move our arms and legs a little. Then we clap our hands and say “ho ho, ha ha ha”. Nobody tells jokes. We just pretend to laugh, and after a minute, the laughter becomes real.'],
              ['Reporter', 'Why does it work without jokes?'], ['Rosa', 'Because the body doesn’t know the difference. Researchers say that it has the same positive influence on our mood as real laughter.'],
              ['Reporter', 'Who comes to the club?'], ['Rosa', 'All kinds of people. At first, most members were retired. These days, the biggest group is office workers. They come before work.'],
              ['Reporter', 'Is it expensive?'], ['Rosa', 'It’s free. We only ask members to bring a friend once a year.'],
              ['Reporter', 'So, tell me the details. When do you meet?'], ['Rosa', 'Every day except Sunday, at seven o’clock. A meeting lasts twenty minutes.'],
              ['Reporter', 'Only twenty minutes?'], ['Rosa', 'Yes. That’s enough to change your mood for the whole day.'],
              ['Reporter', 'Where do you meet when it rains?'], ['Rosa', 'Under the bridge near the lake. It’s dry there, and the sound is wonderful.'],
              ['Reporter', 'Do people need to bring anything?'], ['Rosa', 'Just a bottle of water. Laughing makes you thirsty.'],
              ['Reporter', 'And what is your goal for next year?'], ['Rosa', 'I’d like to start a club for teenagers in schools. They’re more stressed than adults these days.'],
              ['Reporter', 'Rosa, thank you. Ho ho, ha ha ha!']],
       post='Would you join a laughter club? Tell your partner why or why not.'),
  dict(t='read', timer=20, group='Reading', title='Reading – One sweet now, or two later?', sub='Test practice · Matching headings, Sentence completion, True / False / Not Given · 13 questions · 20 minutes',
       say='One passage, 13 questions, 20 minutes, like in the test. Do the sentences first, then the headings: you will already know the text.',
       pre=[['A heading matches …', ['one word in the paragraph', 'the main idea of the whole paragraph', 'the last sentence only'], 1, 'Tiêu đề nêu ý chính của cả đoạn.'],
            ['“ONE WORD AND/OR A NUMBER”: which answer is wrong?', ['900', '900 children', 'nine hundred small children'], 2, 'nine hundred small children: quá giới hạn.'],
            ['“The writer thinks that …” Where do you often find the writer’s opinion?', ['in the title', 'in the last paragraph', 'in the first word'], 1, 'Ý kiến của người viết thường nằm ở đoạn cuối.']],
       ptitle='One sweet now, or two later?',
       text='<p><b>A</b> &nbsp;<span class="ev" data-q="1">In the 1960s, a researcher at an American university put a four-year-old child alone in a room with a sweet on a plate. The rule was simple.</span> “You can eat it now,” he said. “But if you wait until I come back, you will get two.” Then he left the room <span class="ev" data-q="6">for fifteen minutes</span>.</p>\n'
            '<p><b>B</b> &nbsp;<span class="ev" data-q="10">Some children ate the sweet at once.</span> Others made a great effort to wait. <span class="ev" data-q="2">They covered their eyes, sang songs, or turned their chairs around so that they could not see the plate.</span> One boy even fell asleep. In the end, <span class="ev" data-q="7">only about one child in three</span> waited long enough to get the reward.</p>\n'
            '<p><b>C</b> &nbsp;The surprise came years later. <span class="ev" data-q="3">The researcher followed the children as they grew up.</span> He found that <span class="ev" data-q="11">those who waited at the age of four got better marks at school</span> and dealt with stress more easily as teenagers. The experiment became famous, and many parents began to teach their children to wait.</p>\n'
            '<p><b>D</b> &nbsp;However, the story did not end there. <span class="ev" data-q="4">In 2018, a new team repeated the experiment</span> with <span class="ev" data-q="8">900 children</span> from many different kinds of families. This time, the difference between the two groups was much smaller. The team found that the family had a strong influence: <span class="ev" data-q="9">children from poorer homes gave up earlier</span>. In their lives, a promise of “more later” was not always kept, so taking the sweet at once was a sensible choice.</p>\n'
            '<p><b>E</b> &nbsp;<span class="ev" data-q="5">What can we learn from this?</span> First, waiting is not just part of our personality. <span class="ev" data-q="13">It is a skill, and we can practise it.</span> The children who waited were not stronger than the others. They simply had better tricks: they looked away and thought about something else. Second, we should be careful with simple answers. One sweet cannot tell us who a child will become.</p>',
       qtitle='Questions 1–5', rub='The passage has five paragraphs, A–E. Choose the correct heading for each paragraph from the list. There are two headings that you do not need.',
       qs='<ul class="notes"><li>i. &nbsp;A second look at the results</li><li>ii. &nbsp;How to say no to sweets</li><li>iii. &nbsp;A simple rule</li><li>iv. &nbsp;Lessons for all of us</li><li>v. &nbsp;Different ways of waiting</li><li>vi. &nbsp;Why children like sweets</li><li>vii. &nbsp;What happened to the children later</li></ul>'
          '<p>Paragraph A {1}</p><p>Paragraph B {2}</p><p>Paragraph C {3}</p><p>Paragraph D {4}</p><p>Paragraph E {5}</p>'
          '<h3>Questions 6–9</h3><p>Complete the sentences. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.</p>'
          '<p>The researcher left each child alone for {6} minutes.</p><p>About one child in {7} got the second sweet.</p><p>The second experiment tested {8} children.</p><p>Children from {9} homes stopped waiting sooner.</p>'
          '<h3>Questions 10–13</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{10:no} All the children tried to wait for the second sweet.</p>{10:tf}</div><div class="tfq"><p>{11:no} The children who waited did better at school later.</p>{11:tf}</div>'
          '<div class="tfq"><p>{12:no} The first researcher took part in the experiment of 2018.</p>{12:tf}</div><div class="tfq"><p>{13:no} The writer thinks that people can learn to wait.</p>{13:tf}</div>',
       ans=[['iii'], ['v'], ['vii'], ['i'], ['iv'], ['fifteen', '15'], ['three', '3'], ['900'], ['poorer'], ['FALSE'], ['TRUE'], ['NOT GIVEN'], ['TRUE']],
       ex=['Đoạn A giới thiệu luật chơi: ăn ngay một cái, hoặc chờ để được hai: <b>iii</b>.', 'Đoạn B tả các cách bọn trẻ cố chờ: che mắt, hát, quay ghế: <b>v</b>.', 'Đoạn C: theo dõi bọn trẻ khi lớn lên: <b>vii</b>.', 'Đoạn D: năm 2018 làm lại thí nghiệm, kết quả khác: <b>i</b>.', 'Đoạn E: What can we learn from this? <b>iv</b>.',
           'he left the room for <b>fifteen</b> minutes.', 'only about one child in <b>three</b>.', '<b>900</b> children from many different kinds of families.', 'children from <b>poorer</b> homes gave up earlier.',
           'Some children ate the sweet at once: trái với đề.', 'got better marks at school.', 'Bài chỉ nói a new team, không nói nhà nghiên cứu đầu tiên có tham gia hay không.', 'It is a skill, and we can practise it.'],
       post='Would you eat the sweet at once, or wait? What trick would you use?'),
  dict(t='page', group='Writing Task 2', boo='write', title='Writing Task 2 – A better body paragraph', sub='Correct ten mistakes · rewrite one paragraph of your essay about bad habits',
       say='Your teacher has marked your essay about changing a bad habit. Today, you make one paragraph better!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'Find and correct · 10 questions', 'r': '🔎 Each sentence has ONE mistake. Correct it.',
                'qs': [('“The most effective way to change a bad habit is <u>set</u> a small goal.” Correct: is [[to]] set a small goal', 'Công thức 7: The most effective way to … is to + V.'),
                       ('“<u>Set</u> a small goal makes the change easier.” Correct: [[Setting]] a small goal', 'Công thức 5: V-ing làm chủ ngữ.'),
                       ('“Setting small goals <u>make</u> the change easier.” Correct: [[makes]]', 'V-ing làm chủ ngữ: động từ số ít.'),
                       ('“If people <u>will choose</u> a small goal, they will not give up.” Correct: [[choose]]', 'Công thức 3: If + hiện tại đơn.'),
                       ('“A big goal is <u>very</u> difficult that people give up after a week.” Correct: [[so]] difficult that', 'Công thức 4: so + tính từ + that.'),
                       ('“For example, my brother used to <u>bit</u> his nails.” Correct: used to [[bite]]', 'used to + động từ nguyên mẫu.'),
                       ('“Then he <u>start</u> to wear gloves at home.” Correct: [[started]]', 'Chuyện đã xảy ra: quá khứ đơn.'),
                       ('“As a result, he <u>give</u> up the habit in two months.” Correct: [[gave]]', 'Quá khứ của give là gave.'),
                       ('People should start with a small goal. ___, they will give up quickly.', 'Otherwise|As a result|For example', 'Công thức 8: Otherwise = nếu không thì.'),
                       ('~Another useful method is to ask a friend for help.', 'Công thức 7: Another useful method is to + V.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Rewrite one body paragraph', 'min': 60,
                'task': '<p><b>Open your essay about changing a bad habit with your teacher’s comments.</b> Choose the body paragraph with more mistakes and write it again.</p>'
                        '<p><b>No essay today?</b> Rewrite this student’s paragraph. It has six mistakes.</p>'
                        '<p><i>The most effective way to change a bad habit is set a small goal. This is because a big goal is very difficult that people give up after a few days. If people will choose a small step, they will feel proud every day. For example, my brother used to drank four cans of cola a day. Then he start to replace one can with water each week. As a result, he give up cola completely in one month.</i></p>',
                'steps': [('My teacher’s comments', 'Copy the two most important comments, or write the six mistakes that you found.', 10), ('My new paragraph', '**The most effective way to … is to** … **This is because** … **If people …, they will** … **For example, … used to** … **As a result,** …', 50)],
                'check': ['I corrected every mistake that my teacher marked', 'The first sentence answers the question', 'An explanation with <b>if</b> or <b>otherwise</b>', 'An example with <b>used to</b> and a result'],
                'model': '<p><b>The student’s paragraph without mistakes:</b></p><p>The most effective way to change a bad habit is <b>to set</b> a small goal. This is because a big goal is <b>so</b> difficult that people give up after a few days. '
                         'If people <b>choose</b> a small step, they will feel proud every day. For example, my brother used to <b>drink</b> four cans of cola a day. Then he <b>started</b> to replace one can with water each week. As a result, he <b>gave</b> up cola completely in one month.</p>'}]),
  dict(t='page', group='Speaking', boo='speak', title='Speaking – Parts 1, 2 and 3 as in the test', sub='In pairs: examiner and candidate · about 9 minutes each',
       say='One of you is the examiner. The examiner reads the questions and watches the clock. Then change!',
       blocks=[{'b': 'text', 'html': '<h3>Part 1 · 3 minutes</h3><p><b>Feelings</b></p><ol class="cues"><li>What puts you in a good mood?</li><li>Are you usually cheerful in the morning?</li></ol>'
                                    '<p><b>Habits</b></p><ol class="cues"><li>What is the first thing that you do in the morning?</li><li>Is there a habit that you learned from your parents?</li></ol>'},
               {'b': 'text', 'html': '<h3>Part 2 · 3 minutes</h3><p>You have <b>one minute</b> to prepare and <b>one to two minutes</b> to speak.</p><p><b>Describe a daily routine that you enjoy.</b></p><p>You should say:</p>'
                                    '<ul class="cues"><li>what you do</li><li>when and where you do it</li><li>how long you have done it</li></ul><p>and explain why you enjoy it.</p>'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>Part 3 · 3 minutes</h3><p>Give a <b>direct answer</b>, an <b>explanation</b> and an <b>example</b>.</p><ol class="cues"><li>Why do many people find it hard to change their routines?</li><li>Do children need a fixed routine more than adults?</li></ol>'
                                    '<h3>The examiner checks</h3><ul class="cues"><li>Part 1: every answer has at least three sentences.</li><li>Part 2: all four points are there, and the talk is longer than one minute.</li><li>Part 3: every answer has a direct answer, an explanation and an example.</li><li>The candidate uses at least five words of Unit 6.</li></ul>'
                                    '<h3>After the test</h3><p>Examiner, tell your partner <b>one thing that was good</b> and <b>one thing to do better</b>. Then change roles.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='tick', title='Reading skills – Complete the summary', sub='Two short texts · the summary says the same in other words · 20 questions',
       say='A summary is the text in a few lines. The words around the gap change, but the missing word comes from the text!',
       blocks=[{'b': 'text', 'html': '<h3>Text 1 · The worry box</h3><p>Children at Hill Park School have a “worry box” in every classroom. When pupils feel anxious, they write the problem on a piece of paper and put it into the box. They do not have to write their names. Every Friday, the teacher reads the papers and talks about the three most common problems with the whole class. '
                                    'In the first year, the number of pupils who said that they felt stressed at school fell from 40% to 25%. The head teacher says that the box works because children find writing easier than speaking.</p>'},
               {'b': 'set', 'tag': 'Text 1', 'title': 'Summary of Text 1 · 10 questions', 'r': '🔎 Complete each sentence with ONE WORD OR A NUMBER from the text.',
                'qs': [('Every classroom at the school has a worry [[box]].', 'a “worry box” in every classroom.'),
                       ('Pupils who feel [[anxious]] write down their problem.', 'When pupils feel anxious, they write the problem.'),
                       ('They can leave out their [[names|name]].', 'They do not have to write their names.'),
                       ('The teacher reads the papers every [[Friday]].', 'Every Friday, the teacher reads the papers.'),
                       ('The class talks about the [[three|3]] most common problems.', 'the three most common problems.'),
                       ('After one year, only [[25]]% of the pupils felt stressed at school.', 'fell from 40% to 25%.'),
                       ('Children think that [[writing]] is easier than speaking.', 'children find writing easier than speaking.'),
                       ('In a summary, the words around the gap are usually …', 'different from the words in the text|the same as in the text|not important', 'Tóm tắt dùng từ khác để nói cùng một ý.'),
                       ('“They do not have to write their names.” Which sentence means the same?', 'Nobody knows who wrote the paper.|Pupils must sign the paper.|Pupils forget their names.', 'Không cần ghi tên: không ai biết ai viết.'),
                       ('The gap comes after “every”. What kind of word is probably missing?', 'a day or a time word|an adjective|a verb', 'every Friday, every week, every year.')]},
               {'b': 'text', 'html': '<h3>Text 2 · A week without my phone</h3><p>Last month, 60 students at Marsh College took part in an experiment: they gave their phones to a researcher for seven days. On the first day, most of them felt anxious and bored. By day three, however, their mood improved. '
                                    'They said that they slept longer, on average 50 minutes more each night, and that they talked more with their families. At the end of the week, 45 students said that they were proud of themselves. Only six wanted to repeat the experiment, but half of the group decided to switch off their phones during meals.</p>'},
               {'b': 'set', 'tag': 'Text 2', 'title': 'Summary of Text 2 · 10 questions', 'r': '🔎 Complete each sentence with ONE WORD OR A NUMBER from the text.',
                'qs': [('The experiment lasted [[seven|7]] days.', 'for seven days.'),
                       ('At the beginning, most students felt anxious and [[bored]].', 'On the first day, most of them felt anxious and bored.'),
                       ('They began to feel better by day [[three|3]].', 'By day three, their mood improved.'),
                       ('On average, they slept [[50|fifty]] minutes longer every night.', 'on average 50 minutes more each night.'),
                       ('They also [[talked]] more with their families.', 'they talked more with their families.'),
                       ('At the end, [[45|forty-five]] students felt proud of themselves.', '45 students said that they were proud of themselves.'),
                       ('Half of the group now switch off their phones during [[meals]].', 'to switch off their phones during meals.'),
                       ('“Only six wanted to repeat the experiment.” So most students …', 'did not want to do it again|wanted to do it again|did it twice', 'Only six: rất ít người muốn làm lại.'),
                       ('“Their mood improved.” Which words mean the same?', 'they felt better|they felt worse|they felt the same', 'improve = get better.'),
                       ('~The words in a summary are different from the text.', 'Tóm tắt dùng từ khác với bài đọc.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing – Studying at home (introduction and Body 1)', sub='Formulas 1–9 with a new question · 12 questions · write two paragraphs',
       say='A new question, the same formulas. Read the question word first: it tells you what the essay must give!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'The formulas with a new question · 12 questions',
                'r': '🔎 The question: “Many students find it difficult to study at home. What can they do to study better at home?”',
                'qs': [('What is the topic of the question?', 'studying at home|homework at school|mobile phones', 'Công thức 1: tìm chủ đề trước.'),
                       ('The question is “What can they do …?”. So the essay must give …', 'ways to study better|reasons for the problem|the history of schools', 'What can they do: bài phải đưa ra cách làm.'),
                       ('In my opinion, the best way is [[to]] make a fixed routine and to keep the phone in another room.', 'Công thức 6: the best way is to … and to …'),
                       ('The most effective way to study better at home is ___ a fixed routine.', 'to make|make|made', 'Công thức 7: is to + V.'),
                       ('[[Studying]] (study) at the same time every day makes it a habit.', 'Công thức 5: V-ing làm chủ ngữ.'),
                       ('Studying at the same time every day ___ it a habit.', 'makes|make|making', 'V-ing làm chủ ngữ: động từ số ít.'),
                       ('This is [[because]] the brain gets used to the routine.', 'This is because + mệnh đề.'),
                       ('If students [[start]] at seven every evening, they will not waste time. (start)', 'Công thức 3: If + hiện tại đơn.'),
                       ('[[Otherwise]], they may wait until late at night, when they are too tired.', 'Otherwise: nếu không thì.'),
                       ('Home is ___ comfortable that many students fall asleep on their beds.', 'so|very|too', 'Công thức 4: so + tính từ + that.'),
                       ('For example, my cousin used [[to]] do her homework after midnight.', 'used to + V.'),
                       ('~As a result, her marks improved in one term.', 'As a result + mệnh đề.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write the introduction and Body 1', 'min': 90,
                'task': '<p><b>Many students find it difficult to study at home. What can they do to study better at home?</b></p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p>'
                        '<p>Write the introduction and Body 1 (your first answer).</p>',
                'steps': [['Introduction', 'The topic in new words · **In my opinion, the best way is to** … **and to** …', 35],
                          ['Body 1: the first answer', '**The most effective way to … is to** … **This is because** … **If students …, they will** … **For example, … used to** … **As a result,** …', 55]],
                'check': ['Two sentences in the introduction: the topic and my two answers', 'Body 1 starts with my first answer', 'An explanation with <b>if</b> or <b>otherwise</b>', 'An example with <b>used to</b> and a result'],
                'model': '<p>Many students say that it is hard to study at home because there are so many things that take their attention. In my opinion, the best way is to make a fixed routine and to keep the phone in another room.</p>'
                         '<p>The most effective way to study better at home is to make a fixed routine. This is because studying at the same time every day makes it a habit. If students start at seven every evening, they will not waste time deciding when to begin. '
                         'Otherwise, they may wait until late at night, when they are too tired. For example, my cousin used to do her homework after midnight. Then she started to study from seven to nine every evening. As a result, her marks improved in one term.</p>'}]),
  dict(t='dict', title='The sweet on the plate', segs=[[['Anna', 'The children had a simple [[goal]]: to wait.']], [['Anna', 'The [[reward]] was a second sweet.']],
                                                      [['Anna', 'Some children [[gave]] up after one minute.']], [['Anna', 'The [[experiment]] became famous.']],
                                                      [['Anna', 'The family had a strong [[influence]] on the results.']], [['Anna', 'Waiting is not just part of our [[personality]].']]]),
  dict(t='warm', title='Word review', sub='12 more words of Unit 6', say='These twelve words were not in today’s test. Do you still remember them?',
       words=['habit', 'personality', 'anxious', 'embarrassed', 'proud', 'disappointed', 'cheerful', 'generous', 'honest', 'deal with', 'routine', 'challenge'])],
 lis=dict(t='listen', title='Extra listening – An evening art class', sub='Form completion · 10 questions', say='A woman phones about a painting class. Listen for the spellings and for the changes of mind.',
       rub='Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.',
       pre=[['Gap 1 is a surname. What must you do?', ['write what you think you hear', 'listen for the spelling and start with a capital letter', 'leave it empty'], 1, 'Tên riêng: nghe đánh vần và viết hoa chữ đầu.'],
            ['Gap 4 is the day of the class. She says one day, then the man says that this group is full. What do you write?', ['the first day', 'the day with free places', 'both days'], 1, 'Nhóm đầu đã kín chỗ: đáp án là ngày còn chỗ.'],
            ['Gap 5 – “class starts at ___ p.m.” You will also hear when the doors open. Which time do you write?', ['when the doors open', 'when the class starts', 'when the class ends'], 1, 'Đọc kỹ từ quanh chỗ trống: class starts.']],
       form='<div class="notes"><h3>Larks Art Club · New member</h3><p><b>About you</b></p><ul><li>name: Hannah {1}</li><li>job: {2}</li><li>painted before: only at {3}</li></ul>'
            '<p><b>The class</b></p><ul><li>day: {4}</li><li>class starts at {5} p.m.</li><li>place: the old {6} in Bridge Street</li><li>cost: £ {7} a month</li><li>next exhibition: in {8}</li><li>bring: an old {9}</li></ul>'
            '<p><b>Why do you want to join?</b></p><ul><li>to feel less {10} after work</li></ul></div>',
       ans=[['Lowry'], ['dentist'], ['school'], ['Tuesday', 'Tuesdays'], ['7.30', '7:30', 'half past seven'], ['cinema'], ['12', 'twelve'], ['June'], ['shirt'], ['stressed']],
       ex=['Đánh vần L-O-W-R-Y.', 'I’m a <b>dentist</b>.', 'Only at <b>school</b>. Ở đại học cô không có thời gian.', 'Nhóm thứ năm đã kín chỗ. Còn chỗ vào <b>Tuesday</b>.', 'we start painting at <b>half past seven</b>. Quarter past seven là giờ mở cửa.',
           'We use the old <b>cinema</b> in Bridge Street.', '<b>Twelve</b> pounds a month. Sinh viên đóng tám bảng.', 'Dự định là tháng năm, nhưng phòng không trống nên chuyển sang <b>June</b>.', 'Just an old <b>shirt</b>.', 'by the evening I’m often <b>stressed</b>.'],
       audio=[['Man', 'Hello, Larks Art Club. Paul speaking.'], ['Anna', 'Hi. I saw your poster at the library. I’d like to join the evening painting class.'],
              ['Man', 'Great! Can I take your name?'], ['Anna', 'Hannah Lowry. That’s L, O, W, R, Y.'],
              ['Man', 'Thank you, Hannah. What do you do?'], ['Anna', 'I’m a dentist. I work near the station.'],
              ['Man', 'A dentist. You’re our first one! Have you painted before?'], ['Anna', 'Only at school. I wanted to take a class at university, but I never had time.'],
              ['Man', 'No problem. We have two groups. One meets on Tuesdays and one on Thursdays.'], ['Anna', 'Thursday is better for me.'],
              ['Man', 'I’m afraid the Thursday group is full at the moment. There are free places on Tuesdays.'], ['Anna', 'OK, Tuesday, then. What time?'],
              ['Man', 'The doors open at quarter past seven, and we start painting at half past seven.'], ['Anna', 'Half past seven. And where do you meet? At the library?'],
              ['Man', 'No, the library is too small. We use the old cinema in Bridge Street.'], ['Anna', 'Oh, I know it. How much does it cost?'],
              ['Man', 'Twelve pounds a month. Students pay eight.'], ['Anna', 'Twelve is fine. Do you show the paintings to the public?'],
              ['Man', 'Yes. The next exhibition was planned for May, but the hall wasn’t free, so it’s in June.'], ['Anna', 'June. Lovely. Do I need to bring anything?'],
              ['Man', 'Just an old shirt. We give you the paint, the brushes and the paper.'], ['Anna', 'An old shirt. OK.'],
              ['Man', 'Can I ask why you’d like to join? We ask everybody.'], ['Anna', 'Well, my job is hard, and by the evening I’m often stressed. A friend told me that painting helps.'],
              ['Man', 'It does. Our members say that they forget their problems for two hours. See you on Tuesday, Hannah!']],
       post='What do you do to forget your problems after school or work?'),
 red=dict(t='read', timer=18, title='Extra reading – Why did I come in here?', sub='Multiple choice, Summary completion, True / False / Not Given · 12 questions · 18 minutes',
       say='It happens to everybody. Read the questions first, then find out why!',
       pre=[['In multiple choice, a wrong option often …', ['uses words from the text, but does not answer the question', 'is very short', 'has a number'], 0, 'Lựa chọn sai thường có từ giống trong bài nhưng không trả lời đúng câu hỏi.'],
            ['“Choose ONE WORD from the passage.” Can you change the word?', ['No, copy it exactly.', 'Yes, make it plural.', 'Yes, use a similar word.'], 0, 'Chép nguyên từ trong bài.'],
            ['The passage says the opposite of the statement. You choose …', ['TRUE', 'FALSE', 'NOT GIVEN'], 1, 'Thông tin trái ngược: FALSE.']],
       ptitle='Why did I come in here?',
       text='<p>You are sitting on the sofa when you remember that you need your glasses. You get up, walk into the bedroom and stop. <span class="ev" data-q="1">Why did you come in here? You have no idea.</span> You walk back to the sofa, and suddenly you remember. This small problem is so common that researchers have given it a name: the doorway effect.</p>\n'
            '<p><span class="ev" data-q="2">For a long time, people believed that it was a sign of old age or a poor memory.</span> However, <span class="ev" data-q="9">experiments at an American university showed that it happens to everybody, including students of twenty</span>. In the experiments, people carried an object in a box from one table to another. Sometimes they walked across a large room, and sometimes they walked the same distance through a door into a second room. Then they had to say what was in the box. <span class="ev" data-q="3">After walking through a door, they made far more mistakes.</span></p>\n'
            '<p>Why does a door confuse us? <span class="ev" data-q="4">The researchers believe that the brain does not store life as one long film.</span> <span class="ev" data-q="5">It cuts the day into short scenes</span>, and <span class="ev" data-q="6">a door is a natural place to end a scene</span>. When we enter a new room, <span class="ev" data-q="7">the brain opens a new file</span> and puts the old one away. The plan that we made on the sofa stays in the old file.</p>\n'
            '<p><span class="ev" data-q="11">This sounds like a weakness, but it is useful.</span> <span class="ev" data-q="8">The brain cannot keep every detail of every room</span>, so it throws away what it does not need. Most of the time, this makes us faster, not slower.</p>\n'
            '<p>What can we do about it? The researchers give simple advice. Repeat your goal to yourself while you walk, or carry something that reminds you of it. And if you still forget, do not worry. <span class="ev" data-q="12">Go back to the place where you had the idea. Very often, the memory is waiting for you there.</span></p>',
       qtitle='Questions 1–4', rub='Choose the correct letter, A, B or C.',
       qs='<div class="tfq mc"><p>{1:no} What happens to the person in the first paragraph?</p><p>A. The person loses a pair of glasses.<br>B. The person forgets why he or she entered a room.<br>C. The person falls asleep on the sofa.</p>{1:abc}</div>'
          '<div class="tfq mc"><p>{2:no} What did people once believe about this problem?</p><p>A. It only happens to old people or people with a poor memory.<br>B. It is dangerous.<br>C. It only happens at night.</p>{2:abc}</div>'
          '<div class="tfq mc"><p>{3:no} In the experiments, people made more mistakes when they</p><p>A. carried a heavy box.<br>B. walked a long distance.<br>C. went through a door.</p>{3:abc}</div>'
          '<div class="tfq mc"><p>{4:no} According to the researchers, the brain</p><p>A. stores life as one long film.<br>B. divides the day into short parts.<br>C. forgets everything in a new room.</p>{4:abc}</div>'
          '<h3>Questions 5–8</h3><p>Complete the summary. Choose ONE WORD from the passage for each answer.</p>'
          '<div class="notes"><p>The brain cuts the day into short {5}. A {6} is a natural place to end one. When we enter a new room, the brain opens a new {7}, and our plan stays in the old one. This helps us, because the brain cannot keep every {8} of every room.</p></div>'
          '<h3>Questions 9–12</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{9:no} Only people with a poor memory have this problem.</p>{9:tf}</div><div class="tfq"><p>{10:no} The people in the experiments were paid.</p>{10:tf}</div>'
          '<div class="tfq"><p>{11:no} The writer says that forgetting details can be useful.</p>{11:tf}</div><div class="tfq"><p>{12:no} Going back to the first room often helps people to remember.</p>{12:tf}</div>',
       ans=[['B'], ['A'], ['C'], ['B'], ['scenes'], ['door'], ['file'], ['detail'], ['FALSE'], ['NOT GIVEN'], ['TRUE'], ['TRUE']],
       ex=['Why did you come in here? You have no idea.', 'a sign of old age or a poor memory.', 'After walking through a door, they made far more mistakes. Quãng đường thì bằng nhau.', 'Não không lưu cuộc sống như một bộ phim dài, mà cắt thành các cảnh ngắn = divides the day into short parts.',
           'It cuts the day into short <b>scenes</b>.', 'a <b>door</b> is a natural place to end a scene.', 'the brain opens a new <b>file</b>.', 'cannot keep every <b>detail</b> of every room.',
           'it happens to everybody, including students of twenty: trái với đề.', 'Bài không nói họ có được trả tiền hay không.', 'This sounds like a weakness, but it is useful.', 'Go back to the place where you had the idea.'],
       post='When did this last happen to you? What were you looking for?'),
)

# ============================================================ c3 · Day 15 · chữa Mock test 3
S3 = [('Listening', 'correct answers out of 30'), ('Reading', 'correct answers out of 40'), ('Writing', 'band from your teacher'), ('Speaking', 'band from your teacher')]

NEW['c3'] = dict(
 title='Mock test 3: feedback and goals', en='Mock test 3: feedback and goals', boo='tick', unit=('5 + 6', 'Review and Mock test 3'), mins=[10, 20, 20, 20, 15, 5],
 pages='Feedback on Mock test 3 · bring your marked test: Listening, Reading, Writing Task 1 and 2, and your Speaking notes',
 path=['Mock test 3: your answers and your teacher’s comments',
       'Four scores · the hardest questions again · a better Task 1 paragraph · Part 2, second try · one goal for each skill',
       'Unit 7: books, courses and line graphs with several lines'],
 book='Keep your marked test in your file · Finish the pages of WB Units 5 and 6 that you have not done yet', app='Speaking app: record your new Part 2 talk about a time when you were proud of yourself',
 cls=[
  dict(t='page', group='Results', boo='report', title='My four scores', sub='Listening, Reading, Writing and Speaking · what each score means',
       say='Mock test 3 was longer than any test before: three listening parts and three reading passages. Let’s see what the scores tell you!',
       blocks=[{'b': 'score4', 'tag': 'Step 1', 'title': 'Write your four scores', 'key': 'mock3', 'r': '📝 Copy the scores from your test paper. They stay on this device, and you will see them again on the last page of today’s lesson.', 'rows': S3},
               {'b': 'text', 'html': '<h3>What do the numbers mean?</h3><p>Find your number of correct answers in the table. The band is on the left.</p>@bands:30:40'
                                    '<p>These bands are a guide from our centre, not an official IELTS result. For Writing and Speaking, your teacher uses the four IELTS criteria and gives you one band for each skill.</p>'
                                    '<h3>Talk to your partner</h3><ol class="cues"><li>Which reading passage gave you the most correct answers? Which one gave you the fewest?</li><li>Did you finish all three passages in 60 minutes?</li><li>Which listening part was the hardest: Part 1, 2 or 3?</li></ol>'}]),
  dict(t='listen', **{'from': (35, 0)}, group='Listening', title='Listening again – Catch the traps', sub='Ten short parts of Mock test 3 · 10 gaps',
       say='Three parts, and the same trick in each one: the wrong answer comes first. Today, you write the trap!',
       rub='Listen to ten short parts of Mock test 3 again. Complete what the speakers say. Write ONE WORD OR A NUMBER for each gap.',
       pre=[['“Tuesday. Oh, no, sorry, I have a Spanish class on Tuesdays. Thursday is better.” What do you write on the form?', ['Tuesday', 'Thursday', 'Spanish'], 1, 'Người nói tự sửa lại. Đáp án là thông tin sau cùng.'],
            ['“We wanted thirty, but … in the end we had forty.” Which words tell you that the real answer is coming?', ['We wanted', 'in the end', 'more people'], 1, 'in the end báo hiệu kết quả cuối cùng.'],
            ['“The colours are nice, and they’re easy to understand, but there are nine of them.” What is the teacher’s real opinion?', ['The charts are perfect.', 'There are too many charts.', 'The colours are wrong.'], 1, 'Sau but mới là ý chính.']],
       form='<h3>Part 1 · Green Lane Animal Centre</h3><table class="form"><tbody>\n'
            '<tr><th>Question 4<br>Answer: bank</th><td>“No, I worked in a {1} last year, and now I work in a bank.”</td></tr>\n'
            '<tr><th>Question 6<br>Answer: Thursday</th><td>“{2}. Oh, no, sorry, I have a Spanish class on Tuesdays. Thursday is better.”</td></tr></tbody></table>\n'
            '<h3>Part 2 · A walk in the forest</h3><table class="form"><tbody>\n'
            '<tr><th>Question 1<br>Answer: C, 900 years</th><td>“Most of the trees around you are about {3} years old. But the big oak behind me is nearly 900!”</td></tr>\n'
            '<tr><th>Question 2<br>Answer: A, deer</th><td>“Foxes and {4} live here, but they come out at night. In the morning, you have a very good chance of seeing deer.”</td></tr>\n'
            '<tr><th>Question 3<br>Answer: A, nests</th><td>“There’s nothing wrong with the path or the {5}, but some rare birds have built their nests there.”</td></tr>\n'
            '<tr><th>Question 5<br>Answer: C, pick flowers</th><td>“You can take as many {6} as you like, and you’re welcome to bring your own food. But please don’t pick the flowers.”</td></tr></tbody></table>\n'
            '<h3>Part 3 · A project about sleep</h3><table class="form"><tbody>\n'
            '<tr><th>Question 6<br>Answer: 40</th><td>“We wanted {7}, but more people were interested, so in the end we had forty.”</td></tr>\n'
            '<tr><th>Question 3<br>Answer: A, less sleep</th><td>“But we thought that people would sleep {8} at weekends, and in fact, they slept less!”</td></tr>\n'
            '<tr><th>Question 4<br>Answer: A, too many</th><td>“The colours are nice, and they’re easy to understand, but there are {9} of them. That’s too many for ten minutes.”</td></tr>\n'
            '<tr><th>Question 10<br>Answer: Wednesday</th><td>“You were going to speak on {10}, but the room isn’t free, so your presentation is next Wednesday.”</td></tr></tbody></table>',
       ans=[['café', 'cafe'], ['Tuesday'], ['200', 'two hundred'], ['owls'], ['bridge'], ['photos'], ['thirty', '30'], ['more'], ['nine', '9'], ['Monday']],
       ex=['<b>café</b> là chỗ làm năm ngoái (last year). Bây giờ cô làm ở bank.', '<b>Tuesday</b> là ý đầu tiên. Oh, no, sorry: cô đổi sang Thursday.', '<b>200</b> là tuổi của phần lớn cây. Cây già nhất gần 900 tuổi.',
           'Cáo và <b>owls</b> chỉ ra ngoài ban đêm. Buổi sáng dễ gặp deer.', 'Đường và <b>bridge</b> không hỏng gì. Lý do là chim làm tổ.', 'Chụp <b>photos</b> và mang đồ ăn đều được. Chỉ không được hái hoa.',
           'Dự định là <b>thirty</b>, cuối cùng có forty người.', 'Họ tưởng mọi người ngủ <b>more</b> vào cuối tuần, thực tế lại ít hơn.', 'Có tới <b>nine</b> biểu đồ: quá nhiều cho mười phút.', 'Dự định là <b>Monday</b>, nhưng phòng không trống nên chuyển sang Wednesday.'],
       audio=[['Woman', 'No, I worked in a café last year, and now I work in a bank.'], ['Woman', 'Tuesday. Oh, no, sorry, I have a Spanish class on Tuesdays. Thursday is better.'],
              ['Woman', 'This is one of the oldest forests in the country. Most of the trees around you are about 200 years old. But the big oak behind me, which we call “Grandfather”, is nearly 900!'],
              ['Woman', 'Everybody asks me about the animals. Foxes and owls live here, but they come out at night. In the morning, you have a very good chance of seeing deer, so please walk quietly.'],
              ['Woman', 'I’m afraid the path around the lake is closed this month. There’s nothing wrong with the path or the bridge, but some rare birds have built their nests there, and we don’t want to frighten them.'],
              ['Woman', 'We only have a few rules. You can take as many photos as you like, and you’re welcome to bring your own food. But please don’t pick the flowers. The insects need them more than you do.'],
              ['Ben', 'We wanted thirty, but more people were interested, so in the end we had forty.'],
              ['Anna', 'Well, on school nights, the average was only six and a half hours. We expected that. But we thought that people would sleep more at weekends, and in fact, they slept less!'],
              ['Teacher', 'Oh dear. That’s my fault, then! Now, I’ve looked at your charts. The colours are nice, and they’re easy to understand, but there are nine of them. That’s too many for ten minutes. Choose three.'],
              ['Teacher', 'Perfect. You were going to speak on Monday, but the room isn’t free, so your presentation is next Wednesday. Is that all right?']],
       post='Which trap caught you in the test? Show your partner the question on your test paper.'),
  dict(t='read', **{'from': (35, 5)}, timer=12, group='Reading', title='Reading again – Find the evidence', sub='Passage 3 of Mock test 3 · 10 gaps · 12 minutes',
       say='Passage 3 is always the hardest, and many students have no time left for it. Today, you have twelve minutes for this passage alone.',
       pre=[['Matching sentence endings: the beginnings follow …', ['the order of the passage', 'no order', 'the order of the alphabet'], 0, 'Các nửa câu đầu đi theo thứ tự bài đọc.'],
            ['The statement says “wasted their time”. The passage says “they did not think that they had wasted their time”. The answer is …', ['TRUE', 'FALSE', 'NOT GIVEN'], 1, 'Thông tin trái ngược: FALSE.'],
            ['The passage says nothing about women and men. The answer is …', ['TRUE', 'FALSE', 'NOT GIVEN'], 2, 'Bài không nhắc tới: NOT GIVEN.']],
       ev=['The people who had talked to a stranger enjoyed their journey the most', 'they said that they had been as productive as the others', 'I would like to talk, but the others would not',
           'people are afraid of the first sentence, not of the conversation', 'he has had thousands of free lessons in his car', 'I never ask about work or money first',
           'the girl in the coffee shop is the only person I speak to', 'It takes thirty seconds, but it changes my whole day',
           'someone who is wearing headphones or gives very short answers probably wants to be alone', 'children should follow their parents’ rules about strangers'],
       qtitle='Questions 1–10', rub='These sentences explain the answers of the test. Complete each sentence with ONE WORD from the passage.',
       qs='<div class="notes"><h3>Why was that the answer?</h3>'
          '<p><b>Test question 3: A</b></p><ul><li>The people who had talked to a stranger {1} their journey the most.</li></ul>'
          '<p><b>Test question 10: FALSE</b></p><ul><li>They said that they had been as {2} as the others, so they had not wasted their time.</li></ul>'
          '<p><b>Test question 6: A, Dr Helen Brandt</b></p><ul><li>Everyone thinks: “I would like to talk, but the {3} would not.”</li></ul>'
          '<p><b>Test question 4: D</b></p><ul><li>People are afraid of the first {4}, not of the conversation.</li></ul>'
          '<p><b>Test question 7: B, Omar Said</b></p><ul><li>He has had thousands of free {5} in his car.</li></ul>'
          '<p><b>Test question 11: FALSE</b></p><ul><li>He never asks about work or {6} first.</li></ul>'
          '<p><b>Test question 8: C, Grace Miller</b></p><ul><li>On some days, the girl in the coffee shop is the {7} person that she speaks to.</li></ul>'
          '<p><b>Test question 5: C</b></p><ul><li>The chat takes thirty {8}, but it changes her whole day.</li></ul>'
          '<p><b>Test question 9: A, Dr Helen Brandt</b></p><ul><li>Someone who is wearing {9} probably wants to be alone.</li></ul>'
          '<p><b>Test question 13: FALSE</b></p><ul><li>Children should follow the rules of their {10} about strangers.</li></ul></div>',
       ans=[['enjoyed'], ['productive'], ['others'], ['sentence'], ['lessons'], ['money'], ['only'], ['seconds'], ['headphones'], ['parents', 'parents’', "parents'"]],
       ex=['<b>enjoyed</b> their journey the most = felt the best about their journey.', 'as <b>productive</b> as the others: họ không thấy mất thời gian. Trái với đề: FALSE.', 'Ai cũng nghĩ người khác (<b>others</b>) không muốn nói chuyện.',
           'Sợ câu đầu tiên (<b>sentence</b>) = starting a conversation is the most difficult part.', 'free <b>lessons</b> = has learned many things from strangers.', 'Ông không bao giờ hỏi về work or <b>money</b> trước: trái với đề.',
           'the <b>only</b> person = talks to only one other person.', 'thirty <b>seconds</b> … changes my whole day = can make a day much better.', 'Người đeo <b>headphones</b> muốn ở một mình: ta nên để ý.', 'Trẻ em theo quy định của <b>parents</b>, không phải nói chuyện với mọi người lạ.'],
       post='Look at your test paper. For each wrong answer in Passage 3, underline the evidence in the passage.'),
  dict(t='page', group='Writing', boo='write', title='Writing – My weakest Task 1 paragraph, again', sub='Use your teacher’s comments · rewrite one paragraph of your report',
       say='At home, you already wrote one paragraph of your essay again. Today, you work on your report, with your teacher’s comments in front of you.',
       blocks=[{'b': 'text', 'html': '<h3>Three steps</h3><ol class="cues"><li><b>Read</b> all your teacher’s comments on Task 1.</li><li><b>Choose</b> the paragraph with the most comments: the introduction and overview, Body 1 or Body 2.</li>'
                                    '<li><b>Ask</b> four questions about this paragraph:</li></ol><ul class="cues"><li>Does it do its job? (introduction, overview or body)</li><li>Is every number the same as in the graph?</li>'
                                    '<li>Does it have at least two formulas of Unit 5: a verb with an adverb, <b>There was a</b> …, <b>Similarly</b>, <b>while</b>?</li><li>Are the verbs in the past simple?</li></ul>'},
               {'b': 'write', 'tag': 'Rewrite', 'title': 'My new paragraph', 'min': 50, 'model': '@mock', 'of': 36,
                'task': '<p><b>Task 1:</b> The graph below shows the number of members of three clubs at a sports centre from 2005 to 2025.</p><p>Rewrite <b>ONE</b> paragraph of your report.</p>',
                'steps': [('My teacher’s comments', 'Copy the two most important comments about this paragraph.', 8), ('My new paragraph', 'Write the whole paragraph again. Change every sentence that your teacher marked.', 42)],
                'check': ['I chose the paragraph with the most comments', 'I changed every sentence that my teacher marked', 'Every number is the same as in the graph', 'I checked my verbs and my spelling']}]),
  dict(t='page', group='Speaking', boo='speak', title='Speaking Part 2 – Second try', sub='The cue card of Mock test 3 again · with ideas and a sample answer',
       say='Same card, better talk! Look at your teacher’s notes, plan with the table, then speak for two full minutes.',
       blocks=[{'b': 'text', 'html': '<h3>Before you speak again</h3><ol class="cues"><li>Read your teacher’s Speaking notes. What was the main problem: time, ideas, words or grammar?</li><li>In the table below, choose one idea in each box.</li>'
                                    '<li>Tell your partner what you are going to do better this time.</li></ol>'},
               {'b': 'cue', 'name': 'Mock test 3 · Part 2 again', 'title': 'Describe a time when you were proud of yourself.', 'last': 'why you were proud of yourself',
                'points': [('When it happened', ['It happened| last year, at the end of the school year.', 'I was| sixteen at that time.']),
                           ('What you did', ['I gave| a speech in English in front of the whole school.', 'I practised| every evening for two weeks.']),
                           ('Who was with you', ['My parents were| in the second row.', 'My best friend| stood next to the stage and smiled at me.'])],
                'aime': (['I was proud of myself for| two reasons.'],
                         ['It was| the first time that I spoke in front of 500 people.', 'It was| in a foreign language.', 'There were| no notes in my hand.'],
                         ['I felt| anxious at first, but then I felt strong.', 'I enjoyed| the moment when everybody clapped.', 'Personally, I think| that day changed me.'],
                         ['For example,| before that day, I never raised my hand in class.', 'In the past,| I used to be very shy.', 'Nowadays,| I often offer to speak first.', 'In the future,| I want to give a speech without any fear.']),
                'sample': '**It happened** last year, at the end of the school year. **I was** sixteen at that time. **I gave** a speech in English in front of the whole school, and **I practised** every evening for two weeks.\n'
                          '**My parents were** in the second row, and **my best friend** stood next to the stage and smiled at me.\n'
                          '**I was proud of myself for** two reasons. **It was** the first time that I spoke in front of 500 people, and **it was** in a foreign language. **I felt** anxious at first, but then I felt strong, and **I enjoyed** the moment when everybody clapped.\n'
                          '**In the past,** I used to be very shy. **For example,** before that day, I never raised my hand in class. **Nowadays,** I often offer to speak first, and **in the future,** I want to give a speech without any fear.'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>Your partner checks</h3><ul class="cues"><li>The talk is longer than in the test. Aim for two minutes.</li><li>All four points are there.</li><li>There are at least three past simple verbs, one <b>used to</b> and three words of Units 5 and 6.</li></ul>'
                                    '<p>Then change roles.</p>'}]),
  dict(t='page', group='Goals', boo='trophy', title='My goals for Mock test 4', sub='One small goal for each skill',
       say='A good goal is small and clear. “I will give each passage twenty minutes” is better than “I will read faster”.',
       blocks=[{'b': 'score4', 'tag': 'Now', 'title': 'My scores in Mock test 3', 'key': 'mock3', 'r': '📝 These are the scores that you wrote at the start of the lesson. You can still change them.', 'rows': S3},
               {'b': 'write', 'tag': 'Next', 'title': 'One goal for each skill', 'min': 24,
                'task': '<p>Write <b>one goal for each skill</b> for the next four weeks. Start with <b>I will …</b></p><p><b>Good goals are small and clear:</b></p>'
                        '<ul><li>I will read all three options before each multiple-choice question starts.</li><li>I will stop after twenty minutes and move to the next passage.</li><li>I will write the overview before the body paragraphs in every report.</li>'
                        '<li>I will record one Part 2 talk every week and listen to it.</li></ul>',
                'steps': [('Listening', 'What cost you marks: Part 3, multiple choice or changed answers?', 6), ('Reading', 'Time, Passage 3, sentence endings or True / False / Not Given?', 6),
                          ('Writing', 'Look at your teacher’s comments again.', 6), ('Speaking', 'Longer answers, better words or clearer sounds?', 6)],
                'check': ['Each goal starts with <b>I will</b>', 'Each goal says what I will do and how often', 'I showed my goals to my teacher'],
                'model': '<p><b>Listening:</b> I will listen to one Part 3 conversation every week and write down who says what.</p><p><b>Reading:</b> I will do one passage in twenty minutes every weekend and stop when the time is over.</p>'
                         '<p><b>Writing:</b> I will check every number against the graph before I submit a report.</p><p><b>Speaking:</b> I will use one example from my own life in every Part 3 answer.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='tick', title='Reading skills – Find the ending', sub='Matching sentence endings: meaning first, then grammar · 20 questions',
       say='In Mock test 3, you matched sentence beginnings with endings. Find the place in the text first. Then choose the ending that says the same thing!',
       blocks=[{'b': 'text', 'html': '<h3>Text 1 · The talking bench</h3><p>In the park of a small English town, there is a yellow bench with a sign: “Sit here if you are happy to chat.” The idea came from a retired nurse, who noticed that many older visitors sat alone for hours. At first, people walked past the bench and laughed. '
                                    'After a local newspaper wrote about it, however, the bench was full every afternoon. Today, the town has six yellow benches, and the police say that fewer older people call them just to hear a voice. Other towns have copied the idea, and one of them has put a bench inside its hospital.</p>'},
               {'b': 'set', 'tag': 'Text 1', 'title': 'Find the ending · 10 questions', 'r': '🔎 Choose the ending that agrees with the text.',
                'qs': [('The sign on the bench invites people …', 'to talk to each other.|to sit alone.|to read a newspaper.', 'happy to chat = muốn trò chuyện.'),
                       ('The idea came from a woman who …', 'used to work with patients.|wrote for a newspaper.|worked for the police.', 'a retired nurse: y tá đã nghỉ hưu.'),
                       ('She noticed that many older people …', 'spent a long time alone in the park.|did not like the park.|walked too fast.', 'sat alone for hours.'),
                       ('At the beginning, people …', 'did not take the bench seriously.|sat on the bench every day.|painted the bench yellow.', 'walked past the bench and laughed.'),
                       ('The bench became popular after …', 'a newspaper reported on it.|the police visited it.|the nurse retired.', 'After a local newspaper wrote about it.'),
                       ('The number of yellow benches in the town …', 'has grown to six.|has fallen.|is still one.', 'Today, the town has six yellow benches.'),
                       ('According to the police, fewer older people …', 'phone them only because they feel lonely.|visit the park.|read the newspaper.', 'call them just to hear a voice.'),
                       ('One town has placed a bench …', 'in a hospital.|in a school.|at a station.', 'inside its hospital.'),
                       ('In this task, the two parts of the sentence must fit in meaning and in …', 'grammar.|length.|colour.', 'Hai nửa câu phải khớp cả nghĩa lẫn ngữ pháp.'),
                       ('In the test, there are usually …', 'more endings than beginnings.|more beginnings than endings.|no extra endings.', 'Luôn có vài đuôi câu thừa.')]},
               {'b': 'text', 'html': '<h3>Text 2 · Coffee with a stranger</h3><p>A company in Denmark tested a new rule: every Monday, a computer chose two workers who did not know each other and sent them for a fifteen-minute coffee together. The company paid for the coffee. Before the test, many workers complained that it was a waste of time. '
                                    'Three months later, 80% wanted to continue. Workers said that they now knew who to ask for help, and the number of e-mails inside the company fell by a fifth. The managers were surprised by one result: people from different floors started to eat lunch together.</p>'},
               {'b': 'set', 'tag': 'Text 2', 'title': 'Find the ending · 10 questions', 'r': '🔎 Choose the ending that agrees with the text.',
                'qs': [('Every Monday, two workers who were strangers …', 'had a short coffee break together.|wrote e-mails to each other.|changed offices.', 'sent them for a fifteen-minute coffee together.'),
                       ('The cost of the coffee …', 'was paid by the company.|was paid by the workers.|was a fifth of their pay.', 'The company paid for the coffee.'),
                       ('Before the test, many workers thought that the idea …', 'would waste their time.|would save money.|was too expensive.', 'complained that it was a waste of time.'),
                       ('After three months, most workers …', 'wanted the coffee meetings to go on.|wanted to stop.|left the company.', '80% wanted to continue.'),
                       ('After the test, workers found it easier …', 'to find the right person to help them.|to drink more coffee.|to work on Mondays.', 'they now knew who to ask for help.'),
                       ('The number of e-mails inside the company …', 'went down by 20%.|went up by a fifth.|stayed the same.', 'fell by a fifth: một phần năm = 20%.'),
                       ('The managers did not expect that …', 'workers from different floors would have lunch together.|workers would complain.|the coffee would be free.', 'The managers were surprised by one result.'),
                       ('“80% wanted to continue.” So one worker in five …', 'did not want to continue.|wanted to continue.|was a manager.', '100% trừ 80% còn 20%, tức một phần năm.'),
                       ('Before you read the endings, you should …', 'find the part of the text for each beginning.|read all the endings ten times.|choose the longest ending.', 'Tìm chỗ trong bài trước, rồi mới chọn đuôi câu.'),
                       ('~Both parts of the sentence must fit together.', 'fit together: khớp với nhau.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing Task 2 – Studying at home (Body 2 and conclusion)', sub='Formulas 7–10 · 12 questions · finish the essay of Day 10',
       say='On Day 10, you wrote the introduction and Body 1. Today, you finish the essay!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'The second answer and the conclusion · 12 questions',
                'qs': [('[[Another]] useful method is to keep the phone in another room.', 'Công thức 7: Another useful method is to + V.'),
                       ('Another useful method is ___ the phone in another room.', 'to keep|keep|kept', 'is to + V.'),
                       ('[[Keeping]] (keep) the phone far away helps students to finish their work faster.', 'Công thức 5: V-ing làm chủ ngữ.'),
                       ('This is because every message is ___ interesting that students stop working.', 'so|very|such', 'Công thức 4: so + tính từ + that.'),
                       ('If the phone [[is]] in another room, students will not look at it every five minutes. (be)', 'Công thức 3: If + hiện tại đơn.'),
                       ('Students should switch off the sound so [[that]] they can work without stopping.', 'so that + can.'),
                       ('For example, I [[used]] to check my phone every ten minutes.', 'Công thức 9: used to + V.'),
                       ('Then I started to leave it in the kitchen. As a ___, I now finish my homework in one hour instead of two.', 'result|reason|rule', 'As a result: kết quả là.'),
                       ('In [[conclusion]], students can study better at home if they follow a routine and stay away from their phones.', 'Công thức 10: In conclusion, …'),
                       ('Which sentence is a good last thought?', 'If they do these two simple things, home can be the best place to study.|I like studying at home.|Phones are very expensive.', 'Câu cuối: một suy nghĩ với if.'),
                       ('The conclusion gives my two answers …', 'in new words.|with a new idea.|with a new example.', 'Kết bài nhắc lại hai câu trả lời bằng từ khác, không thêm ý mới.'),
                       ('~Otherwise, they will lose time and feel stressed.', 'Otherwise: nếu không thì.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write Body 2 and the conclusion', 'min': 110,
                'task': '<p><b>Many students find it difficult to study at home. What can they do to study better at home?</b></p>'
                        '<p>You wrote the introduction and Body 1 on Day 10. Now write <b>Body 2</b> (your second answer) and the <b>conclusion</b>.</p>',
                'steps': [['Body 2: the second answer', '**Another useful method is to** … **This is because** … **If** …, **they will** … **Otherwise,** … **For example, I used to** … **As a result,** …', 75],
                          ['Conclusion', '**In conclusion,** + my two answers in new words + a last thought with **if**', 35]],
                'check': ['Body 2 gives a new answer, not the answer of Body 1', 'An explanation with <b>if</b> or <b>otherwise</b>', 'The conclusion repeats my two answers in new words', 'No new ideas in the conclusion'],
                'model': '<p>Another useful method is to keep the phone in another room. This is because every message is so interesting that students stop working to read it. If the phone is in the kitchen, they will not look at it every five minutes. '
                         'Otherwise, one hour of homework can easily become three. For example, I used to check my phone every ten minutes while I was studying. Then I started to leave it in the kitchen. As a result, I now finish my homework in one hour instead of two.</p>'
                         '<p>In conclusion, students can study better at home if they follow a routine and stay away from their phones. If they do these two simple things, home can be the best place to study.</p>'}]),
  dict(t='dict', title='Twenty minutes for each passage', segs=[[['Teacher', 'Mock test 3 had three reading [[passages]].']], [['Student', 'I did not [[finish]] the last one.']],
                                                                [['Teacher', 'Then your goal is to watch the [[time]].']], [['Student', 'I will give each passage twenty [[minutes]].']],
                                                                [['Student', 'I will read the [[questions]] first.']], [['Teacher', 'Good. Do not give [[up]]!']]]),
  dict(t='warm', title='Word review', sub='12 words of Units 5 and 6', say='Twelve words about animals and people. You will need them again in the second half of the course!',
       words=['species', 'habitat', 'endangered', 'survive', 'protect', 'migrate', 'habit', 'achieve', 'effort', 'influence', 'memory', 'accurate'])],
 lis=dict(t='listen', title='Extra listening – Kindness is free', sub='Multiple choice, Note completion · 10 questions', say='This is like Part 3 of the test: two students talk to their teacher about a project. Who says what?',
       rub='Questions 1–4: choose the correct letter, A, B or C. Questions 5–10: complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.',
       pre=[['In Part 3, how many people usually speak?', ['one', 'two or three', 'ten'], 1, 'Part 3 thường là hai hoặc ba người nói về việc học.'],
            ['Question 1 asks why they did NOT choose a topic. Listen for …', ['a problem with that topic', 'the name of the teacher', 'a date'], 0, 'Tìm lý do họ bỏ chủ đề đó.'],
            ['Gap 7 – “date of the presentation”. The date changes. Which one do you write?', ['the first date', 'the new date', 'both'], 1, 'Đáp án là ngày mới.']],
       form='<h3>Questions 1–4</h3><div class="tfq mc"><p>{1:no} Why did the students not choose the topic of exam stress?</p><p>A. It was too difficult.<br>B. Other groups had the same topic.<br>C. The teacher did not like it.</p>{1:abc}</div>'
            '<div class="tfq mc"><p>{2:no} How did people record their mood?</p><p>A. in interviews<br>B. with a score on their phone<br>C. in a paper diary</p>{2:abc}</div>'
            '<div class="tfq mc"><p>{3:no} What surprised the students?</p><p>A. Small kind things had the best results.<br>B. Giving money had the best results.<br>C. The mood of the group did not change.</p>{3:abc}</div>'
            '<div class="tfq mc"><p>{4:no} What was the hardest part for Daniel?</p><p>A. finding enough people<br>B. counting the scores<br>C. phoning people who forgot</p>{4:abc}</div>'
            '<h3>Questions 5–10</h3><div class="notes"><h3>The kindness project</h3><ul><li>people who finished the week: {5}</li><li>average mood on the last day: {6}</li><li>date of the presentation: the {7}</li><li>speaking time: {8} minutes</li><li>start with a {9} for the class</li><li>title: “Kindness is {10}”</li></ul></div>',
       ans=[['B'], ['B'], ['A'], ['C'], ['36', 'thirty-six'], ['7.1'], ['16th', '16', 'sixteenth'], ['12', 'twelve'], ['question'], ['free']],
       ex=['two other groups had the same topic.', 'everybody gave their mood a <b>score</b> from one to ten on their phone.', 'the <b>small things</b> had the best results.', 'I had to <b>phone</b> them every evening. That was the hardest part.',
           'We asked fifty, and <b>thirty-six</b> finished the week.', 'from 5.8 on the first day to <b>7.1</b> on the last day.', 'Dự định là ngày 14, nhưng hôm đó có chuyến đi nên chuyển sang the <b>sixteenth</b>.', '<b>Twelve</b> minutes, and then three minutes for questions.',
           'Start with a <b>question</b> for the class, not with numbers.', '“Kindness is <b>free</b>”.'],
       audio=[['Teacher', 'Lucy, Daniel, come in. How is your project going?'], ['Lucy', 'Quite well, I think. We finished the experiment last Friday.'],
              ['Teacher', 'Remind me. Why did you choose kindness?'], ['Daniel', 'At first, we wanted to study stress before exams, but two other groups had the same topic. Then Lucy read an article about kindness and mood, and we decided to test it.'],
              ['Teacher', 'Good. And how did you do it?'], ['Lucy', 'We asked people to do one kind thing every day for a week. Helping a neighbour, for example, or buying a friend a coffee.'],
              ['Teacher', 'How did you measure their mood?'], ['Daniel', 'We thought about interviews, but they take too long. In the end, everybody gave their mood a score from one to ten on their phone every evening.'],
              ['Teacher', 'And what did you find?'], ['Lucy', 'People felt better at the end of the week. But there was a surprise. We expected that big things, like giving money, would have the biggest influence. In fact, the small things had the best results. A smile, or a kind message.'],
              ['Teacher', 'Interesting. Any problems?'], ['Daniel', 'Some people forgot to send their scores, so I had to phone them every evening. That was the hardest part.'],
              ['Teacher', 'Now, I need some numbers for my notes. How many people finished?'], ['Lucy', 'We asked fifty, and thirty-six finished the week.'],
              ['Teacher', 'And the average mood?'], ['Daniel', 'It went up from 5.8 on the first day to 7.1 on the last day.'],
              ['Teacher', 'Very good. Your presentation is on the fourteenth, isn’t it?'], ['Lucy', 'It was, but there’s a school trip that day, so it’s on the sixteenth now.'],
              ['Teacher', 'The sixteenth. How long will you speak?'], ['Daniel', 'Twelve minutes, and then three minutes for questions.'],
              ['Teacher', 'Good. Start with a question for the class, not with numbers. And what’s your title?'], ['Daniel', '“Kindness is free”.'], ['Teacher', 'I like it.']],
       post='What kind thing did somebody do for you this week?'),
 red=dict(t='read', timer=20, title='Extra reading – Does your dog understand you?', sub='Matching sentence endings, True / False / Not Given, Multiple choice · 13 questions · 20 minutes',
       say='Twenty minutes for one passage, like in the test. Start the clock, and stop when the time is over!',
       pre=[['Matching sentence endings: what do you do first?', ['Find the place in the passage for each beginning.', 'Read all the endings and guess.', 'Start with the last question.'], 0, 'Tìm chỗ trong bài cho từng nửa câu đầu.'],
            ['There are seven endings and five beginnings. So …', ['two endings are not needed', 'two beginnings have two endings', 'the task is wrong'], 0, 'Luôn có đuôi câu thừa.'],
            ['“Wolves usually fail this test.” This means that wolves …', ['usually pass the test', 'usually cannot do the test', 'never take the test'], 1, 'fail: không làm được.']],
       ptitle='Does your dog understand you?',
       text='<p>Dog owners often say that their pet knows when they are sad. <span class="ev" data-q="6">For a long time, scientists did not take this seriously.</span> In the last twenty years, however, researchers in several countries have tested dogs in the same way as they test small children, and the results are surprising.</p>\n'
            '<p>In one experiment in Austria, dogs looked at photos of human faces on a screen. Some faces were happy, and some were angry. <span class="ev" data-q="1">The dogs received a reward when they touched the happy face with their nose.</span> They learned the game quickly. Then the researchers showed them new faces that they had never seen before. <span class="ev" data-q="2">The dogs still chose correctly</span>, <span class="ev" data-q="10">so they were not just remembering pictures</span>. They could tell the difference between a smile and an angry look.</p>\n'
            '<p>Dogs are also good at following our hands and eyes. When a person points at one of two cups, a dog goes to the right cup at once. This sounds easy, but <span class="ev" data-q="3"><span class="ev" data-q="11">wolves, the wild cousins of dogs</span>, usually fail this test, even when people have looked after them from birth</span>. <span class="ev" data-q="8">Chimpanzees, which are far more intelligent in other ways, find it difficult too.</span></p>\n'
            '<p>Why are dogs so good at reading us? Most researchers believe that the answer lies in their history. <span class="ev" data-q="12">Dogs have lived with humans for at least 15,000 years.</span> <span class="ev" data-q="4">During that time, the animals that understood people best got more food and better protection, so they survived and had more puppies.</span> Slowly, reading humans became part of the dog’s nature.</p>\n'
            '<p>This does not mean that dogs understand everything. <span class="ev" data-q="9">They react to the sound of our voice more than to the words</span>: <span class="ev" data-q="13">if you say something kind in an angry voice, your dog will hide</span>. And when a dog looks “guilty” after eating your shoe, it is probably not sorry at all. <span class="ev" data-q="5">Experiments show that dogs make this face whenever their owner is angry, even if they have done nothing wrong.</span></p>',
       qtitle='Questions 1–5', rub='Complete each sentence with the correct ending, A–G. There are two endings that you do not need.',
       qs='<ul class="notes"><li>A. &nbsp;had a better chance to survive.</li><li>B. &nbsp;were still able to choose correctly.</li><li>C. &nbsp;are more intelligent than chimpanzees.</li><li>D. &nbsp;is reacting to its owner’s anger.</li><li>E. &nbsp;were given a reward for choosing the happy face.</li><li>F. &nbsp;understand every word.</li><li>G. &nbsp;do not usually understand a pointing hand.</li></ul>'
          '<p>{1} In the experiment in Austria, the dogs</p><p>{2} When the dogs saw new faces, they</p><p>{3} Wolves that grow up with people</p><p>{4} Over thousands of years, the dogs that understood humans</p><p>{5} A dog that looks guilty</p>'
          '<h3>Questions 6–9</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{6:no} Scientists have always believed that dogs understand feelings.</p>{6:tf}</div><div class="tfq"><p>{7:no} The dogs in the Austrian experiment were all the same age.</p>{7:tf}</div>'
          '<div class="tfq"><p>{8:no} Chimpanzees are better than dogs at following a pointing hand.</p>{8:tf}</div><div class="tfq"><p>{9:no} Dogs pay more attention to the sound of a voice than to the words.</p>{9:tf}</div>'
          '<h3>Questions 10–13</h3><p>Choose the correct letter, A, B or C.</p>'
          '<div class="tfq mc"><p>{10:no} Why did the researchers show the dogs new faces?</p><p>A. to check that the dogs were not just remembering pictures<br>B. because the old photos were lost<br>C. to make the game more fun</p>{10:abc}</div>'
          '<div class="tfq mc"><p>{11:no} What does the writer say about wolves?</p><p>A. They are the wild relatives of dogs.<br>B. They are friendlier than dogs.<br>C. They cannot live with people.</p>{11:abc}</div>'
          '<div class="tfq mc"><p>{12:no} How long have dogs lived with humans?</p><p>A. about 1,500 years<br>B. at least 15,000 years<br>C. about 20 years</p>{12:abc}</div>'
          '<div class="tfq mc"><p>{13:no} What does a dog do when it hears kind words in an angry voice?</p><p>A. It comes to its owner.<br>B. It hides.<br>C. It barks.</p>{13:abc}</div>',
       ans=[['E'], ['B'], ['G'], ['A'], ['D'], ['FALSE'], ['NOT GIVEN'], ['FALSE'], ['TRUE'], ['A'], ['A'], ['B'], ['B']],
       ex=['The dogs received a reward when they touched the happy face: <b>E</b>.', 'The dogs still chose correctly: <b>B</b>.', 'wolves usually fail this test, even when people have looked after them from birth: <b>G</b>.', 'they survived and had more puppies: <b>A</b>.',
           'dogs make this face whenever their owner is angry: <b>D</b>.', 'scientists did not take this seriously: trái với đề.', 'Bài không nói gì về tuổi của các con chó.', 'Chimpanzees find it difficult too: trái với đề.',
           'They react to the sound of our voice more than to the words.', 'so they were not just remembering pictures.', 'the wild cousins of dogs = wild relatives.', 'for at least 15,000 years.', 'your dog will hide.'],
       post='Do you think animals understand our feelings? Give an example.'),
)

# ============================================================ p7 · Day 20 · luyện đề Unit 7
ELM = {'kind': 'line', 'unit': '', 'title': 'Items borrowed from Elmsford Library (thousands)', 'x': [2010, 2013, 2016, 2019, 2022, 2025],
       'series': [['Paper books', [90, 80, 60, 45, 40, 48]], ['E-books', [5, 20, 40, 50, 50, 52]], ['Audiobooks', [2, 3, 6, 15, 30, 45]]]}
DAL = {'kind': 'line', 'unit': '', 'title': 'How adults in Dalby read the news (thousands of people)', 'x': [2005, 2010, 2015, 2020, 2025],
       'series': [['Printed newspapers', [80, 60, 40, 30, 20]], ['News websites', [20, 40, 60, 55, 50]], ['News apps', [2, 5, 30, 60, 80]]]}

NEW['p7'] = dict(
 title='Unit 7 Test practice', en='Unit 7 Test practice', boo='quiz', unit=(7, 'Literacy skills'), mins=[6, 20, 24, 20, 20],
 pages='Test practice with the words, question types and formulas of Unit 7 · no new words · bring your report about Elmsford Library',
 path=['The words of Unit 7 · notes · matching information · tables · Formulas 1–11',
       'One Listening part · one Reading passage in 20 minutes · a better body paragraph · Speaking Parts 1, 2 and 3 in pairs',
       'Unit 7 Challenge: a new line graph and a full report in 20 minutes'],
 book='Finish the pages of WB Unit 7 that you have not done yet', app='Speaking app: Part 2, a story that you liked when you were a child',
 cls=[
  dict(t='warm', title='Warm-up – Words for today’s test', sub='10 words of Unit 7 that you will meet in today’s test', say='No new words today! Say each word before you turn the card over.',
       words=['author', 'publish', 'plot', 'character', 'deadline', 'certificate', 'illustration', 'translate', 'aloud', 'technique']),
  dict(t='listen', once=True, group='Listening', title='Listening – The Young Writers’ Prize', sub='Test practice · Note completion, Multiple choice · 10 questions · listen once',
       say='This is like Part 2 of the test: one person speaks. Read the questions for 30 seconds, then listen once.',
       rub='Questions 1–6: complete the notes. Write ONE WORD OR A NUMBER for each answer. Questions 7–10: choose the correct letter, A, B or C.',
       pre=[['Gap 2 – “maximum length: ___ words”. You will hear last year’s limit and this year’s limit. Which one do you write?', ['last year’s limit', 'this year’s limit', 'both numbers'], 1, 'Đáp án là giới hạn của năm nay.'],
            ['Gap 4 – “deadline: ___ April”. What kind of answer is it?', ['a date', 'a price', 'a name'], 0, 'Trước April là một ngày.'],
            ['Question 7 asks what the judges look for MOST. You will hear all three options. Choose …', ['the first option that you hear', 'the option that the speaker agrees with', 'the longest option'], 1, 'Cả ba lựa chọn đều được nhắc tới. Chọn ý mà người nói đồng ý.']],
       form='<h3>Questions 1–6</h3><div class="notes"><h3>The Young Writers’ Prize</h3><ul><li>for writers aged 14 to {1}</li><li>maximum length: {2} words</li><li>this year’s theme: “a {3}”</li><li>deadline: {4} April</li>'
            '<li>first prize: £ {5} and a certificate</li><li>the {6} best stories will be published in a book</li></ul></div>'
            '<h3>Questions 7–10</h3><div class="tfq mc"><p>{7:no} What do the judges look for most?</p><p>A. a plot with a big surprise<br>B. a character who feels real<br>C. long and difficult words</p>{7:abc}</div>'
            '<div class="tfq mc"><p>{8:no} Before they send their story, writers should</p><p>A. read it aloud.<br>B. ask a teacher to correct it.<br>C. show it to an author.</p>{8:abc}</div>'
            '<div class="tfq mc"><p>{9:no} What did last year’s winner write about?</p><p>A. a storm at sea<br>B. a journey on a ship<br>C. her grandmother’s kitchen</p>{9:abc}</div>'
            '<div class="tfq mc"><p>{10:no} Where will the winners receive their prizes?</p><p>A. at the library<br>B. at a school<br>C. at a bookshop</p>{10:abc}</div>',
       ans=[['18', 'eighteen'], ['1,500', '1500'], ['door'], ['30th', '30', 'thirtieth'], ['200'], ['ten', '10'], ['B'], ['A'], ['C'], ['C']],
       ex=['anybody between the ages of 14 and <b>18</b>.', 'no more than <b>1,500</b> words. 2,000 là giới hạn của năm ngoái.', 'this year the theme is “a <b>door</b>”. The sea là chủ đề năm ngoái.', 'The deadline is the <b>30th</b> of April.',
           'The winner receives <b>200</b> pounds and a certificate.', 'We publish the <b>ten</b> best stories in a book.', 'They want a <b>character</b> who feels like a real person. Plot và từ khó là ý người nói không đồng ý.',
           'read it <b>aloud</b>. Thầy cô chỉ góp ý, không sửa hộ.', 'She wrote about the smell of the sea in her grandmother’s <b>kitchen</b>, không phải bão hay tàu.', 'Not at the library this time … but at Lantern Books: một <b>bookshop</b>.'],
       audio=[['Woman', 'Good morning, everybody. My name’s Paula, and I’m here from the city library to tell you about this year’s Young Writers’ Prize.'],
              ['Woman', 'The prize is for anybody between the ages of 14 and 18. You write a short story of no more than 1,500 words. Last year, the limit was 2,000, but our judges asked for shorter stories, so please count your words carefully.'],
              ['Woman', 'Every year, we choose a different theme. Last year, it was “the sea”, and this year the theme is “a door”. Your story can be fiction, or it can be something that really happened to you.'],
              ['Woman', 'The deadline is the 30th of April. You can send your story by e-mail, or you can bring it to the library. Please don’t post it. Last year, three stories arrived too late.'],
              ['Woman', 'Now, the prizes. The winner receives 200 pounds and a certificate. But that’s not all. We publish the ten best stories in a book, and a local artist draws an illustration for each one.'],
              ['Woman', 'What makes a good story? People often think that the plot is the most important thing, with a big surprise at the end. Our judges disagree. They want a character who feels like a real person. And please don’t use long, difficult words to sound clever.'],
              ['Woman', 'Here’s my best advice. Before you send your story, read it aloud. You’ll hear every sentence that’s too long. Your teacher can give you advice, of course, but the words must be your own.'],
              ['Woman', 'Last year’s winner was a girl of fifteen. She didn’t write about a storm or a journey on a ship. She wrote about the smell of the sea in her grandmother’s kitchen. It was a very small story, and it was perfect.'],
              ['Woman', 'The prizes will be given on the 12th of June. Not at the library this time, because we’re painting the hall, but at Lantern Books in Market Street. A well-known author will be there to sign her new novel for you.']],
       post='What would you write about if the theme was “a door”? Tell your partner your idea in three sentences.'),
  dict(t='read', timer=20, group='Reading', title='Reading – Six dots that opened the world', sub='Test practice · Matching information, Table completion, True / False / Not Given · 13 questions · 20 minutes',
       say='One passage, 13 questions, 20 minutes, like in the test. Matching information takes the most time, so you can do the table first.',
       pre=[['Matching information: are the questions in the same order as the passage?', ['Yes, always.', 'No.', 'Only the first one.'], 1, 'Dạng này không theo thứ tự bài đọc.'],
            ['The table has ages and years on the left. They help you to …', ['find the right place in the passage quickly', 'guess the answer', 'skip the passage'], 0, 'Dùng tuổi và năm để scan tới đúng chỗ.'],
            ['“ONE WORD OR A NUMBER”: which answer is wrong?', ['twelve', 'a sharp tool', '12'], 1, 'a sharp tool là ba từ.']],
       ptitle='Six dots that opened the world',
       text='<p><b>A</b> &nbsp;Louis Braille was born in 1809 in a small village near Paris. His father made leather goods for horses, and little Louis loved to play in the workshop. One day, when he was three years old, <span class="ev" data-q="6">he hurt his eye with a sharp tool</span>. <span class="ev" data-q="2">The eye became infected, and the infection spread to the other eye.</span> By the age of five, he was completely blind.</p>\n'
            '<p><b>B</b> &nbsp;Louis was a bright child. He went to the village school, where he learned by listening and remembering. At ten, <span class="ev" data-q="7">he won a place at a school for blind children in Paris</span>, one of the first in the world. The pupils there learned to read with their fingers, but the technique was slow. <span class="ev" data-q="4">The books had large letters that stood up from the paper.</span> <span class="ev" data-q="11">They were so heavy that a child could not carry one</span>, and the school owned only a few of them. Reading one sentence took minutes, and there was no way to write.</p>\n'
            '<p><b>C</b> &nbsp;In 1821, a soldier called Charles Barbier visited the school. He had invented a code of dots for the army, so that soldiers could read messages at night without a light. <span class="ev" data-q="8">Each sign had up to twelve dots.</span> The pupils were excited, but the code was difficult. <span class="ev" data-q="1">The signs were too big for one finger, and they stood for sounds, not letters</span>, so correct spelling was impossible.</p>\n'
            '<p><b>D</b> &nbsp;Louis decided to make the code better. For three years, he worked on it in the evenings and during the holidays, often until late at night. He was only fifteen when he finished. <span class="ev" data-q="5">His system used just six dots</span>, small enough to fit under one fingertip. With these six dots, he could write every letter of the alphabet, as well as numbers and even music. <span class="ev" data-q="9">In 1829, he published a small book that explained the system.</span></p>\n'
            '<p><b>E</b> &nbsp;Louis Braille became a teacher at his old school, and his pupils loved the new system. <span class="ev" data-q="12">The teachers who could see, however, did not.</span> They did not want to learn a new alphabet, and one director even burned the books that the pupils had made. Louis Braille died in 1852, at the age of 43. <span class="ev" data-q="13">Only two years later, the school finally accepted his system.</span> Today, braille exists in almost every language. <span class="ev" data-q="3">It is on lift buttons, on medicine boxes and, in some countries, on banknotes</span>, and special screens translate the text on a computer into dots.</p>',
       qtitle='Questions 1–5', rub='The passage has five paragraphs, A–E. Which paragraph contains each piece of information? You can use a letter more than once.',
       qs='<p>{1} the reasons why an army code was not good enough for reading</p><p>{2} how Louis lost his sight</p><p>{3} examples of places where braille is used today</p><p>{4} a description of the first books for blind pupils</p><p>{5} the number of dots in Louis’s own system</p>'
          '<h3>Questions 6–9</h3><p>Complete the table. Choose ONE WORD OR A NUMBER from the passage for each answer.</p>'
          '<table class="form"><tbody><tr><th>Age 3</th><td>hurts his eye with a sharp {6}</td></tr><tr><th>Age 10</th><td>wins a place at a school in {7}</td></tr>'
          '<tr><th>1821</th><td>learns about an army code with up to {8} dots</td></tr><tr><th>1829</th><td>publishes a small {9} about his new system</td></tr></tbody></table>'
          '<h3>Questions 10–13</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{10:no} Louis Braille’s father was blind, too.</p>{10:tf}</div><div class="tfq"><p>{11:no} The books at the school in Paris were too heavy for a child to carry.</p>{11:tf}</div>'
          '<div class="tfq"><p>{12:no} All the teachers at the school welcomed the new system.</p>{12:tf}</div><div class="tfq"><p>{13:no} The school accepted Louis Braille’s system while he was still alive.</p>{13:tf}</div>',
       ans=[['C'], ['A'], ['E'], ['B'], ['D'], ['tool'], ['Paris'], ['twelve', '12'], ['book'], ['NOT GIVEN'], ['TRUE'], ['FALSE'], ['FALSE']],
       ex=['Đoạn <b>C</b>: too big for one finger, and they stood for sounds, not letters.', 'Đoạn <b>A</b>: the infection spread to the other eye.', 'Đoạn <b>E</b>: lift buttons, medicine boxes, banknotes.', 'Đoạn <b>B</b>: large letters that stood up from the paper.', 'Đoạn <b>D</b>: just six dots.',
           'he hurt his eye with a sharp <b>tool</b>.', 'a school for blind children in <b>Paris</b>.', 'Each sign had up to <b>twelve</b> dots.', 'he published a small <b>book</b>.',
           'Bài chỉ nói bố ông làm đồ da, không nói ông có bị mù hay không.', 'so heavy that a child could not carry one.', 'The teachers who could see, however, did not: trái với đề.', 'Only two years later (sau khi ông mất): trái với đề.'],
       post='Where have you seen braille in your town? Why is it important?'),
  dict(t='page', group='Writing Task 1', boo='report', title='Writing Task 1 – A better body paragraph', sub='Correct ten mistakes · rewrite one paragraph of your report about Elmsford Library',
       say='Your teacher has marked your report about Elmsford Library. Today, you make one paragraph better!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'Find and correct · 10 questions', 'chart': ELM, 'r': '🔎 Each sentence has ONE mistake. Correct it. Check the numbers against the graph!',
                'qs': [('“In 2010, paper books were <u>very</u> far the most popular items.” Correct: [[by]] far', 'by far + so sánh nhất.'),
                       ('“By 2019, this figure <u>has</u> halved to 45,000.” Correct: [[had]] halved', 'By + năm trong quá khứ, had + V3.'),
                       ('“The number of e-books <u>raised</u> from 5,000 to 50,000.” Correct: [[rose|grew|climbed|increased]]', 'rise – rose: tự tăng. raise cần có tân ngữ.'),
                       ('“There was a <u>steadily</u> decline in the number of paper books.” Correct: a [[steady]] decline', 'Công thức 4: tính từ + danh từ.'),
                       ('“E-books <u>overtaked</u> paper books in 2019.” Correct: [[overtook]]', 'overtake – overtook.'),
                       ('“<u>In</u> 2019 onwards, the picture was different.” Correct: [[From|from]] 2019 onwards', 'From … onwards: từ … trở đi.'),
                       ('“The number of e-books levelled <u>of</u> at about 50,000.” Correct: levelled [[off]]', 'Công thức 3: level off.'),
                       ('“Paper books fell to their lowest point in 2022, before <u>recover</u> to 48,000.” Correct: before [[recovering]]', 'Công thức 5: before + V-ing.'),
                       ('“The number of audiobooks <u>doubled</u> between 2019 and 2025, from 15,000 to 45,000.” Correct: [[tripled]]', '45 chia 15 bằng 3: tripled.'),
                       ('~While paper books declined, audiobooks grew dramatically.', 'Công thức 6: While A fell, B rose.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Rewrite one body paragraph', 'min': 55, 'chart': ELM,
                'task': '<p><b>Open your report about Elmsford Library with your teacher’s comments.</b> Choose the body paragraph with more mistakes and write it again.</p>'
                        '<p><b>No report today?</b> Rewrite this student’s paragraph. It has six mistakes.</p>'
                        '<p><i>In 2019 onwards, the picture was different. The number of e-books levelled of at about 50,000. Paper books fell to their lowest point, 40,000, in 2022, before recover to 48,000. The most dramatic grow was in audiobooks. The figure doubled between 2019 and 2025, from 15,000 to 45,000, and nearly catched up with the other two.</i></p>',
                'steps': [('My teacher’s comments', 'Copy the two most important comments, or write the six mistakes that you found.', 10), ('My new paragraph', '**From 2019 onwards,** … **levelled off** … · … **before recovering to** … · **The most dramatic growth was in** … · … **tripled** …', 45)],
                'check': ['I corrected every mistake that my teacher marked', 'Every number is the same as in the graph', 'All three lines are in my paragraph', 'At least three different trend verbs'],
                'model': '<p><b>The student’s paragraph without mistakes:</b></p><p><b>From</b> 2019 onwards, the picture was different. The number of e-books levelled <b>off</b> at about 50,000. Paper books fell to their lowest point, 40,000, in 2022, before <b>recovering</b> to 48,000. '
                         'The most dramatic <b>growth</b> was in audiobooks. The figure <b>tripled</b> between 2019 and 2025, from 15,000 to 45,000, and nearly <b>caught</b> up with the other two.</p>'}]),
  dict(t='page', group='Speaking', boo='speak', title='Speaking – Parts 1, 2 and 3 as in the test', sub='In pairs: examiner and candidate · about 9 minutes each',
       say='One of you is the examiner. The examiner reads the questions and watches the clock. Then change!',
       blocks=[{'b': 'text', 'html': '<h3>Part 1 · 3 minutes</h3><p><b>Reading</b></p><ol class="cues"><li>Where do you usually read?</li><li>Do you ever read anything in English?</li></ol>'
                                    '<p><b>Studying</b></p><ol class="cues"><li>Do you prefer to study alone or with friends?</li><li>What was your favourite subject at primary school?</li></ol>'},
               {'b': 'text', 'html': '<h3>Part 2 · 3 minutes</h3><p>You have <b>one minute</b> to prepare and <b>one to two minutes</b> to speak.</p><p><b>Describe a story that you liked when you were a child.</b></p><p>You should say:</p>'
                                    '<ul class="cues"><li>what the story was about</li><li>who told it to you, or where you read it</li><li>how often you heard or read it</li></ul><p>and explain why you liked this story.</p>'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>Part 3 · 3 minutes</h3><p>Give a <b>direct answer</b>, an <b>explanation</b> and an <b>example</b>.</p><ol class="cues"><li>Why do children like to hear the same story again and again?</li><li>Is it better for children to read stories or to watch cartoons?</li></ol>'
                                    '<h3>The examiner checks</h3><ul class="cues"><li>Part 1: every answer has at least three sentences.</li><li>Part 2: all four points are there, and the talk is longer than one minute.</li><li>Part 3: every answer has a direct answer, an explanation and an example.</li><li>The candidate uses at least five words of Unit 7.</li></ul>'
                                    '<h3>After the test</h3><p>Examiner, tell your partner <b>one thing that was good</b> and <b>one thing to do better</b>. Then change roles.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='tick', title='Reading skills – Which paragraph?', sub='Matching information: find the paragraph · 20 questions',
       say='In this task, the questions do not follow the order of the text. Underline the key words in the question first. Then look for the same idea in other words!',
       blocks=[{'b': 'text', 'html': '<h3>Text 1 · The Playground Post</h3><p><b>A</b> &nbsp;In 2019, the pupils of a small primary school in Wales complained that the local newspaper never wrote about children. Their teacher gave a simple answer: “Then write your own.” Three weeks later, the first edition of The Playground Post appeared. It had four pages and cost ten pence.</p>'
                                    '<p><b>B</b> &nbsp;Every Monday, the young reporters meet to choose their stories. They interview people during the week and write their articles on Thursday. Two older pupils check the spelling, and one draws the illustrations. On Friday morning, the paper is printed in the school office.</p>'
                                    '<p><b>C</b> &nbsp;The paper now sells 300 copies a week, and half of the readers are adults. The teachers have noticed a change, too. Children who used to hate writing now ask for more time, because they know that somebody will read their words.</p>'},
               {'b': 'set', 'tag': 'Text 1', 'title': 'Which paragraph? · 10 questions', 'r': '🔎 Questions 1–6: write A, B or C.',
                'qs': [('Which paragraph explains how the paper is made each week? Paragraph [[B]]', 'Đoạn B: Monday, Thursday, Friday.'),
                       ('Which paragraph gives the reason why the paper started? Paragraph [[A]]', 'Đoạn A: the local newspaper never wrote about children.'),
                       ('Which paragraph mentions the price of the paper? Paragraph [[A]]', 'Đoạn A: cost ten pence.'),
                       ('Which paragraph describes an effect on the pupils? Paragraph [[C]]', 'Đoạn C: Children who used to hate writing now ask for more time.'),
                       ('Which paragraph says who buys the paper? Paragraph [[C]]', 'Đoạn C: half of the readers are adults.'),
                       ('Which paragraph mentions the people who correct mistakes? Paragraph [[B]]', 'Đoạn B: Two older pupils check the spelling.'),
                       ('The question says “an effect on the pupils”. Which words in the text say this?', 'Children who used to hate writing now ask for more time.|It had four pages and cost ten pence.|The paper is printed in the school office.', 'Câu hỏi nói ý chung. Bài đọc cho ví dụ cụ thể.'),
                       ('In this task, the questions …', 'do not follow the order of the text.|follow the order of the text.|are always about numbers.', 'Câu hỏi không theo thứ tự bài đọc.'),
                       ('Can one paragraph be the answer to two questions?', 'Yes.|No, never.|Only the first paragraph.', 'Một đoạn có thể là đáp án của nhiều câu.'),
                       ('The first [[edition]] of the paper had four pages.', 'edition: số báo, ấn bản.')]},
               {'b': 'text', 'html': '<h3>Text 2 · Letters across the street</h3><p><b>A</b> &nbsp;A secondary school in Canada stands opposite a home for older people. For years, the two groups never spoke. Then an English teacher had an idea: each of her pupils would write a letter by hand to one person in the home, and wait for an answer.</p>'
                                    '<p><b>B</b> &nbsp;The beginning was not easy. Many pupils had never written a letter on paper, and some did not know where to put the address. The older people had a different problem: they could not read the teenagers’ handwriting. The teacher had to give two lessons on writing clearly.</p>'
                                    '<p><b>C</b> &nbsp;After six months, the pupils crossed the street to meet their new friends. Some pairs are still writing to each other three years later. The teacher says that her pupils’ spelling has improved, because nobody wants to make mistakes in a letter to a friend of eighty-five.</p>'},
               {'b': 'set', 'tag': 'Text 2', 'title': 'Which paragraph? · 10 questions', 'r': '🔎 Questions 1–6: write A, B or C.',
                'qs': [('Which paragraph describes a difficulty for the older people? Paragraph [[B]]', 'Đoạn B: they could not read the teenagers’ handwriting.'),
                       ('Which paragraph says where the two buildings are? Paragraph [[A]]', 'Đoạn A: stands opposite a home for older people.'),
                       ('Which paragraph mentions a meeting? Paragraph [[C]]', 'Đoạn C: crossed the street to meet their new friends.'),
                       ('Which paragraph explains what the pupils had to do? Paragraph [[A]]', 'Đoạn A: write a letter by hand and wait for an answer.'),
                       ('Which paragraph gives a result for the pupils’ writing? Paragraph [[C]]', 'Đoạn C: her pupils’ spelling has improved.'),
                       ('Which paragraph mentions extra lessons? Paragraph [[B]]', 'Đoạn B: two lessons on writing clearly.'),
                       ('The question says “a difficulty for the older people”. The text says …', 'they could not read the teenagers’ handwriting.|the pupils crossed the street.|each pupil would write a letter.', 'a difficulty = a problem.'),
                       ('The question says “a result for the pupils’ writing”. The text says …', 'her pupils’ spelling has improved.|some pairs are still writing.|the beginning was not easy.', 'a result: kết quả.'),
                       ('Before you read the paragraphs, you should …', 'underline the key words in each question.|read only the last paragraph.|write A for every question.', 'Gạch chân từ khóa trong câu hỏi trước.'),
                       ('~The answer is a letter, not a word.', 'Đáp án là chữ cái của đoạn văn.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing – The news in Dalby (introduction, overview and Body 1)', sub='Formulas 1–11 on a new graph · 12 questions · write three paragraphs',
       say='A new graph with three lines, and the same formulas. Find the turning point first!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'The formulas on a new graph · 12 questions', 'chart': DAL, 'r': '📊 Look at the graph and answer.',
                'qs': [('The line graph shows [[how]] the way adults in Dalby read the news changed over a period of 20 years.', 'Công thức 7: The line graph shows how … changed.'),
                       ('Which sentence is a good overview?', 'Overall, printed newspapers became much less popular, while news apps grew dramatically.|Overall, 80,000 people read printed newspapers in 2005.|Overall, the graph has three lines.', 'Công thức 8: overview nêu bức tranh lớn, không có số.'),
                       ('In 2005, printed newspapers were [[by]] far the most popular, with 80,000 readers.', 'by far + so sánh nhất.'),
                       ('By 2015, this figure had [[halved]] to 40,000. (÷ 2)', 'Công thức 2: halved. 80 chia 2 bằng 40.'),
                       ('The number of people who used news websites ___ between 2005 and 2010, from 20,000 to 40,000.', 'doubled|tripled|halved', '40 chia 20 bằng 2: doubled.'),
                       ('News websites reached a [[peak]] of 60,000 in 2015.', 'Công thức 3: reach a peak of.'),
                       ('When did news websites overtake printed newspapers?', 'between 2010 and 2015|in 2005|in 2025', 'Năm 2010: 40 và 60. Năm 2015: 60 và 40.'),
                       ('There was a dramatic [[growth|rise|increase]] in the number of people who used news apps after 2010.', 'Công thức 4: there was a dramatic growth in.'),
                       ('The number of app users was very low until 2010, ___ it began to climb.', 'when|before|while', 'Công thức 5: … until 2010, when it began to …'),
                       ('[[While|Whereas]] printed newspapers declined, news websites grew.', 'Công thức 6: While A fell, B rose.'),
                       ('Which year is the best turning point for the two body paragraphs?', '2015|2005|2025', 'Công thức 9: năm 2015, websites đạt đỉnh và apps bắt đầu tăng mạnh.'),
                       ('~By 2025, news apps were the most popular choice.', 'By + năm: tính tới năm đó.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write the introduction, the overview and Body 1', 'min': 80, 'chart': DAL,
                'task': '<p>The graph below shows how many adults in the town of Dalby read the news in printed newspapers, on news websites and in news apps from 2005 to 2025.</p><p>Write the introduction, the overview and Body 1 (2005 to 2015).</p>',
                'steps': [['Introduction', '**The line graph shows how** … **changed over a period of** … **years.**', 22], ['Overview', '**Overall,** … **became less popular, while** … · **By the end of the period,** … (no numbers)', 25],
                          ['Body 1: 2005 to 2015', '**In 2005,** … **were by far the most** …**, with** … · **By 2015,** … **had halved** … · **In contrast,** … **tripled** …', 33]],
                'check': ['The introduction does not copy the task', 'No numbers in the overview', 'All three lines are in Body 1', 'Every number is the same as in the graph'],
                'model': '<p>The line graph shows how the way adults in Dalby read the news changed over a period of 20 years, from 2005 to 2025.</p>'
                         '<p>Overall, printed newspapers became much less popular, while news apps grew dramatically. By the end of the period, apps were the most popular choice, and newspapers were in last place.</p>'
                         '<p>In 2005, printed newspapers were by far the most popular, with 80,000 readers. However, this figure declined steadily, and by 2015, it had halved to 40,000. In contrast, the number of people who used news websites tripled over the same period, from 20,000 to 60,000, and they overtook newspapers. '
                         'News apps were still in last place in 2015, at 30,000, but they were growing fast.</p>'}]),
  dict(t='dict', title='Reading with your fingers', segs=[[['Daniel', 'The first books for blind pupils were very [[heavy]].']], [['Daniel', 'An army code gave Louis a new [[idea]].']],
                                                         [['Daniel', 'He worked on his [[technique]] for three years.']], [['Daniel', 'In 1829, he [[published]] a small book.']],
                                                         [['Daniel', 'Special screens [[translate]] the text into dots.']], [['Daniel', 'Today, braille exists in almost every [[language]].']]]),
  dict(t='warm', title='Word review', sub='12 more words of Unit 7', say='These twelve words were not in today’s test. Do you still remember them?',
       words=['literacy', 'novel', 'chapter', 'fiction', 'biography', 'borrow', 'recommend', 'gripping', 'enrol', 'qualification', 'tutor', 'assignment'])],
 lis=dict(t='listen', title='Extra listening – Three book clubs', sub='Table completion, Multiple choice · 10 questions', say='A student asks about the book clubs at the city library. The table follows the conversation row by row.',
       rub='Questions 1–6: complete the table. Write ONE WORD OR A NUMBER for each answer. Questions 7–10: choose the correct letter, A, B or C.',
       pre=[['Look at the table. The gaps are numbered …', ['row by row, from left to right', 'from the bottom to the top', 'in no order'], 0, 'Các chỗ trống đi theo từng hàng, từ trái sang phải.'],
            ['Gap 2 – “£ ___ a month”. What kind of answer is it?', ['a number', 'a day', 'a country'], 0, 'Sau £ là một con số.'],
            ['Question 7 asks why Tom cannot join one club. Listen for …', ['a problem', 'a price', 'a title'], 0, 'Tìm lý do: một vấn đề.']],
       form='<h3>Questions 1–6</h3><table class="qt2"><thead><tr><th>Club</th><th>Day</th><th>This month’s book</th><th>Cost</th></tr></thead><tbody>\n'
            '<tr><th>Page Turners</th><td>Tuesday</td><td>a novel set in {1}</td><td>£ {2} a month</td></tr>\n<tr><th>True Stories</th><td>{3}</td><td>the biography of a {4}</td><td>free</td></tr>\n'
            '<tr><th>Teen Readers</th><td>Saturday</td><td>a classic with new {5}</td><td>free for people under {6}</td></tr></tbody></table>'
            '<h3>Questions 7–10</h3><div class="tfq mc"><p>{7:no} Why can Tom not join the Page Turners?</p><p>A. He works on Tuesday evenings.<br>B. It is too expensive.<br>C. The club is full.</p>{7:abc}</div>'
            '<div class="tfq mc"><p>{8:no} What do the members of True Stories do at the meeting?</p><p>A. They write a review.<br>B. They watch a film of the book.<br>C. They read some pages aloud.</p>{8:abc}</div>'
            '<div class="tfq mc"><p>{9:no} How will Tom get this month’s book?</p><p>A. He will buy it in a bookshop.<br>B. He will borrow it from the library.<br>C. He will read it on his phone.</p>{9:abc}</div>'
            '<div class="tfq mc"><p>{10:no} What must Tom bring to his first meeting?</p><p>A. his library card<br>B. a photo<br>C. his student card</p>{10:abc}</div>',
       ans=[['India'], ['3', 'three'], ['Thursday'], ['pilot'], ['illustrations'], ['18', 'eighteen'], ['A'], ['C'], ['B'], ['A']],
       ex=['a novel set in <b>India</b>.', 'It costs <b>three</b> pounds a month, for the coffee.', 'True Stories meets on <b>Thursday</b> afternoons.', 'the biography of a <b>pilot</b>.', 'a new edition with beautiful <b>illustrations</b>.',
           'it’s free for anybody under <b>18</b>.', 'I’ve got a part-time job in a restaurant on Tuesday evenings.', 'We read some pages <b>aloud</b> together. Không ai phải viết gì.', 'You can <b>borrow</b> one today. Không cần mua.', 'Just bring your <b>library card</b>. Không cần ảnh.'],
       audio=[['Tom', 'Hello. I saw a poster about book clubs at the library. Can you tell me more?'], ['Woman', 'Of course. We have three. The biggest one is the Page Turners. They meet on Tuesday evenings and read fiction.'],
              ['Tom', 'What are they reading at the moment?'], ['Woman', 'This month, it’s a novel set in India. It’s quite long, but the plot is gripping. The club costs three pounds a month, for the coffee.'],
              ['Tom', 'And the second one?'], ['Woman', 'That’s True Stories. It meets on Thursday afternoons. The members only read books about real people and real events.'],
              ['Tom', 'That sounds interesting. What’s this month’s book?'], ['Woman', 'It’s the biography of a pilot. She flew across Africa alone in the 1930s. And this club is free.'],
              ['Tom', 'Good. And the third?'], ['Woman', 'That’s Teen Readers, on Saturday mornings. This month, they’re reading a classic, Around the World in Eighty Days, in a new edition with beautiful illustrations. There’s no charge for young people. I mean, it’s free for anybody under 18.'],
              ['Tom', 'Well, I’m nineteen, so that’s not for me. And Tuesday’s difficult. I’ve got a part-time job in a restaurant on Tuesday evenings. So I’ll join True Stories.'],
              ['Woman', 'A good choice.'], ['Tom', 'Do I have to finish the book before the meeting? I’m not a fast reader.'],
              ['Woman', 'Don’t worry. We read some pages aloud together, and then we talk about them. Nobody has to write anything.'],
              ['Tom', 'Where can I get the book? Do I have to buy it?'], ['Woman', 'No, no. We keep ten copies behind the desk for club members. You can borrow one today.'],
              ['Tom', 'Great. And what do I need for the first meeting? A photo? My student card?'], ['Woman', 'Just bring your library card. That’s all.'], ['Tom', 'Thanks. See you on Thursday.']],
       post='Which of the three clubs would you join? Why?'),
 red=dict(t='read', timer=18, title='Extra reading – How a word gets into the dictionary', sub='Flow-chart completion, True / False / Not Given, Multiple choice · 12 questions · 18 minutes',
       say='A flow-chart follows the order of the passage. Find the first step, and the others come after it!',
       pre=[['A flow-chart shows …', ['the steps of a process in order', 'the opinion of the writer', 'a list of names'], 0, 'Flow-chart: các bước theo thứ tự.'],
            ['The answers of a flow-chart are usually …', ['in the same order as the passage', 'in no order', 'all in the last paragraph'], 0, 'Các bước đi theo thứ tự bài đọc.'],
            ['“ONE WORD ONLY”: which answer is correct?', ['definition', 'a short definition', 'the definition'], 0, 'Chỉ một từ.']],
       ptitle='How a word gets into the dictionary',
       text='<p>Every year, thousands of new words appear in English. Some come from technology, some from other languages, and some from teenagers who are simply playing with language. <span class="ev" data-q="6">Most of them disappear after a few months.</span> A few, however, end up in the dictionary. How does this happen?</p>\n'
            '<p>The work begins with reading. <span class="ev" data-q="1">The editors of a big dictionary spend part of every day reading newspapers, novels, websites and even the words of songs.</span> When they see a word that is new to them, <span class="ev" data-q="2">they mark it and copy the whole sentence into a huge collection</span>. The sentence is important, <span class="ev" data-q="10">because it shows how real people use the word</span>.</p>\n'
            '<p>Next, the editors wait. One example is not enough. A word must appear in many different places, and <span class="ev" data-q="3">writers must use it for several years</span>, before the editors take it seriously. A word that only one author uses, or that is popular for one summer, has no chance. The editors also check that people use it with the same meaning.</p>\n'
            '<p>When a word has passed this test, <span class="ev" data-q="4">an editor writes a definition</span>, which is a short explanation of the meaning. This is harder than it sounds. The definition must be clear, and <span class="ev" data-q="7">it cannot use words that are more difficult than the new word itself</span>. A second editor checks the text, and <span class="ev" data-q="5">another member of the team adds the pronunciation</span>. Finally, the word is published in the online edition, usually a few months before it appears on paper.</p>\n'
            '<p>Many people believe that dictionary editors decide which words are “correct”. The editors disagree. They say that <span class="ev" data-q="11">their job is to describe the language, not to control it</span>. If millions of people use a word, it belongs in the dictionary, even if teachers do not like it. <span class="ev" data-q="9">This is also why words are almost never removed.</span> An old word may be rare today, but somebody who is reading a book from 1850 still needs to look it up.</p>\n'
            '<p>So if you want your own word in the dictionary, do not write to the editors. <span class="ev" data-q="12">Just use it, and get a few million other people to do the same.</span></p>',
       qtitle='Questions 1–5', rub='Complete the flow-chart. Choose ONE WORD ONLY from the passage for each answer.',
       qs='<div class="flow"><div>Editors read newspapers, novels and websites every {1}.</div><div>They copy the whole {2} with the new word into a collection.</div><div>They wait: the word must be used in many places for several {3}.</div>'
          '<div>An editor writes a {4} of the word.</div><div>Another member of the team adds the {5}.</div><div>The word is published in the online edition.</div></div>'
          '<h3>Questions 6–9</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{6:no} Most new words stay in the language for a long time.</p>{6:tf}</div><div class="tfq"><p>{7:no} A definition must not contain words that are harder than the new word.</p>{7:tf}</div>'
          '<div class="tfq"><p>{8:no} The online edition has more words than the paper edition.</p>{8:tf}</div><div class="tfq"><p>{9:no} Editors often remove old words from the dictionary.</p>{9:tf}</div>'
          '<h3>Questions 10–12</h3><p>Choose the correct letter, A, B or C.</p>'
          '<div class="tfq mc"><p>{10:no} Why do the editors copy the whole sentence?</p><p>A. It shows how people really use the word.<br>B. It helps them to check the spelling.<br>C. It tells them who the author is.</p>{10:abc}</div>'
          '<div class="tfq mc"><p>{11:no} What do the editors say about their job?</p><p>A. They decide which words are correct.<br>B. They describe how people use the language.<br>C. They teach people to write well.</p>{11:abc}</div>'
          '<div class="tfq mc"><p>{12:no} What is the writer’s advice in the last paragraph?</p><p>A. Write a letter to the editors.<br>B. Get many people to use your word.<br>C. Invent a difficult word.</p>{12:abc}</div>',
       ans=[['day'], ['sentence'], ['years'], ['definition'], ['pronunciation'], ['FALSE'], ['TRUE'], ['NOT GIVEN'], ['FALSE'], ['A'], ['B'], ['B']],
       ex=['spend part of every <b>day</b> reading.', 'copy the whole <b>sentence</b>.', 'for several <b>years</b>.', 'an editor writes a <b>definition</b>.', 'adds the <b>pronunciation</b>.',
           'Most of them disappear after a few months: trái với đề.', 'it cannot use words that are more difficult than the new word itself.', 'Bài chỉ nói bản online ra trước, không so sánh số từ.', 'words are almost never removed: trái với đề.',
           'because it shows how real people use the word.', 'their job is to describe the language, not to control it.', 'Just use it, and get a few million other people to do the same.'],
       post='Which new word do you and your friends use? Do you think it will be in the dictionary one day?'),
)

# ============================================================ p8 · Day 26 · luyện đề Unit 8
NEW['p8'] = dict(
 title='Unit 8 Test practice', en='Unit 8 Test practice', boo='quiz', unit=(8, 'Tourist attractions'), mins=[6, 20, 24, 20, 20],
 pages='Test practice with the words, question types and formulas of Unit 8 · no new words · bring your essay about tourists in cities',
 path=['The words of Unit 8 · notes · matching · summary completion · Formulas 1–12',
       'One Listening part · one Reading passage in 20 minutes · a better body paragraph · Speaking Parts 1, 2 and 3 in pairs',
       'Unit 8 Challenge: a full two-question essay in 40 minutes'],
 book='Finish the pages of WB Unit 8 that you have not done yet', app='Speaking app: Part 2, a souvenir that you bought or received',
 cls=[
  dict(t='warm', title='Warm-up – Words for today’s test', sub='10 words of Unit 8 that you will meet in today’s test', say='No new words today! Say each word before you turn the card over.',
       words=['attraction', 'guide', 'entrance', 'narrow', 'demonstration', 'exhibit', 'souvenir', 'tower', 'view', 'basic']),
  dict(t='listen', once=True, group='Listening', title='Listening – Down into the salt mine', sub='Test practice · Note completion, Matching · 10 questions · listen once',
       say='This is like Part 2 of the test: a guide speaks to a group of visitors. Read the notes and the list A–F for 30 seconds, then listen once.',
       rub='Questions 1–5: complete the notes. Write ONE WORD OR A NUMBER for each answer. Questions 6–10: what can visitors do in each place? Write the correct letter, A–F.',
       pre=[['Gap 2 – “the tour goes down ___ steps”. What kind of answer is it?', ['a number', 'a colour', 'a name'], 0, 'Trước steps là một con số.'],
            ['In the matching task, there are six letters but only five places. Why?', ['One letter is not needed.', 'One place has two letters.', 'It is a mistake.'], 0, 'Luôn có lựa chọn thừa.'],
            ['“There used to be a restaurant here, but … now it’s a shop.” What can visitors do there today?', ['have a meal', 'buy something', 'both'], 1, 'used to: chuyện ngày trước. Bây giờ là cửa hàng.']],
       form='<h3>Questions 1–5</h3><div class="notes"><h3>Wendel Salt Mine · before the tour</h3><ul><li>the mine is {1} years old</li><li>the tour goes down {2} steps</li><li>temperature under the ground: {3} degrees</li><li>the tour lasts about {4} minutes</li><li>photos are allowed, but not with a {5}</li></ul></div>'
            '<h3>Questions 6–10</h3><ul class="notes"><li>A &nbsp;take a boat trip</li><li>B &nbsp;buy souvenirs</li><li>C &nbsp;listen to music</li><li>D &nbsp;have a meal</li><li>E &nbsp;watch a demonstration</li><li>F &nbsp;see an exhibit of old tools</li></ul>'
            '<p>{6} the Great Hall</p><p>{7} the Miners’ Room</p><p>{8} the Green Lake</p><p>{9} the Horse Room</p><p>{10} the Tower Room</p>',
       ans=[['700'], ['380'], ['14', 'fourteen'], ['90', 'ninety'], ['flash'], ['C'], ['E'], ['A'], ['F'], ['B']],
       ex=['People started to dig for salt here <b>700</b> years ago.', 'We’re going to walk down <b>380</b> steps.', 'It’s always <b>14</b> degrees down there.', 'The tour lasts about <b>90</b> minutes.', 'please don’t use a <b>flash</b>.',
           'you’ll listen to a short recording of their <b>music</b>.', 'One of my colleagues will give a <b>demonstration</b> there.', 'we’ll cross the lake in a small <b>boat</b>. Bơi thì không được phép.', 'the room has an <b>exhibit</b> of old tools and lamps.',
           'Now it’s a shop, where you can buy <b>souvenirs</b>. Nhà hàng đã đóng cửa hai năm trước.'],
       audio=[['Man', 'Good morning, and welcome to the Wendel Salt Mine. My name’s Viktor, and I’m your guide today. Before we leave the entrance hall, here’s some information.'],
              ['Man', 'People started to dig for salt here 700 years ago, and the last miners left in 1996. Today, the mine is one of the most popular attractions in the region.'],
              ['Man', 'We’re going to walk down 380 steps. Don’t worry, you won’t have to climb them again. A lift will bring us back up at the end.'],
              ['Man', 'It’s always 14 degrees down there, in summer and in winter, so please put on your jacket now. The tour lasts about 90 minutes, and there are no toilets on the way.'],
              ['Man', 'You’re welcome to take photos, but please don’t use a flash. The paths are narrow, and the bright light is unpleasant for the other visitors.'],
              ['Man', 'Now, let me tell you what you’ll see. Our first stop is the Great Hall. It’s as big as a church, and the sound is wonderful. An orchestra plays here every Sunday. Today, you’ll listen to a short recording of their music, with the lights off.'],
              ['Man', 'Next, we go to the Miners’ Room. One of my colleagues will give a demonstration there. He’ll show you how the miners cut the salt by hand. It’s harder than it looks.'],
              ['Man', 'After that, we reach the Green Lake. The water is so salty that you can’t sink. Swimming isn’t allowed, I’m afraid, but we’ll cross the lake in a small boat.'],
              ['Man', 'Then comes the Horse Room. Horses used to live and work down here, and some of them never saw the sun. Today, the room has an exhibit of old tools and lamps.'],
              ['Man', 'Our last stop is the Tower Room, next to the lift. There used to be a restaurant here, but it closed two years ago. Now it’s a shop, where you can buy souvenirs made of salt. The lamps are very popular.'],
              ['Man', 'Right. Is everybody ready? Then follow me, and please stay together.']],
       post='Which part of the mine would you like to see most? Why?'),
  dict(t='read', timer=20, group='Reading', title='Reading – A night to remember', sub='Test practice · Matching features, Summary completion, True / False / Not Given · 13 questions · 20 minutes',
       say='One passage, 13 questions, 20 minutes, like in the test. For matching features, underline the three hotel names in the passage first.',
       pre=[['Matching features: can you use a letter more than once?', ['Yes.', 'No, never.', 'Only the letter A.'], 0, 'Một chữ cái có thể dùng cho nhiều câu.'],
            ['The statement says “built again every year”. The passage will probably say this …', ['in other words', 'in the same words', 'in the title'], 0, 'Câu hỏi diễn đạt lại ý của bài bằng từ khác.'],
            ['“ONE WORD OR A NUMBER”: which answer is wrong?', ['five', 'minus five degrees', '5'], 1, 'minus five degrees là ba từ.']],
       ptitle='A night to remember',
       text='<p>Most hotel rooms look the same: a bed, a desk and a television. For some travellers, however, the room itself is the reason for the journey. Here are three places where guests pay for a night that they will never forget.</p>\n'
            '<p><b>The Ice Hotel, Sweden</b><br>Every winter, in a village in the far north of Sweden, builders and artists make <span class="ev" data-q="7">a hotel out of ice and snow from the local river</span>. <span class="ev" data-q="4">Each room is designed by a different artist</span>, so no two rooms are alike. Inside, <span class="ev" data-q="8">the temperature is about minus five degrees</span>. Guests sleep in thick sleeping bags on beds of ice, <span class="ev" data-q="9">which are covered with reindeer skins</span>, and most of them stay for only one night. In spring, the sun returns, and <span class="ev" data-q="10">the hotel slowly melts</span>. The water flows back to where it came from. <span class="ev" data-q="1">The next winter, the work begins again.</span></p>\n'
            '<p><b>The capsule hotel, Japan</b><br><span class="ev" data-q="11">The first capsule hotel opened in the city of Osaka in 1979.</span> <span class="ev" data-q="3">It was built for office workers who had missed the last train home</span> and did not want to pay for an expensive taxi. A capsule is a plastic box about two metres long and one metre wide. The rooms are basic: there is a bed, a light and sometimes a small screen. There is no space for a suitcase, so <span class="ev" data-q="5">guests leave their luggage in a locker near the entrance</span>. A night costs less than a dinner in a restaurant, and <span class="ev" data-q="12">today, tourists book capsules as often as business people do</span>.</p>\n'
            '<p><b>The cave hotel, Turkey</b><br>In the centre of Turkey, there is a region of soft rock, where wind and rain have made thousands of strange towers. <span class="ev" data-q="2">For more than a thousand years, families cut their homes into this rock.</span> <span class="ev" data-q="6">The thick walls keep the rooms cool in summer and warm in winter</span>, without any heating. In the last fifty years, many families have moved to modern houses, and some of the empty caves have become hotels. Guests sleep in rooms where farmers once kept their animals, and in the morning, they enjoy the view of hundreds of hot-air balloons that rise over the valley.</p>\n'
            '<p>The three hotels are very different, but their guests often say the same thing: they did not sleep very well, and they would do it again.</p>',
       qtitle='Questions 1–6', rub='Match each statement with the correct hotel, A, B or C. You can use a letter more than once.',
       qs='<ul class="notes"><li>A &nbsp;the Ice Hotel</li><li>B &nbsp;the capsule hotel</li><li>C &nbsp;the cave hotel</li></ul>'
          '<p>{1} It has to be built again every year.</p><p>{2} People lived there long before tourists came.</p><p>{3} It was first planned for people who could not get home at night.</p><p>{4} Every room is the work of a different artist.</p><p>{5} Guests cannot keep their bags in the room.</p><p>{6} The rooms have a pleasant temperature in every season.</p>'
          '<h3>Questions 7–10</h3><p>Complete the summary. Choose ONE WORD OR A NUMBER from the passage for each answer.</p>'
          '<div class="notes"><h3>The Ice Hotel</h3><p>The hotel is made of ice and snow that come from a local {7}. It is about minus {8} degrees inside, so guests need thick sleeping bags. Their beds are covered with the {9} of reindeer. When spring comes, the building {10}.</p></div>'
          '<h3>Questions 11–13</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{11:no} The first capsule hotel was in Tokyo.</p>{11:tf}</div><div class="tfq"><p>{12:no} Today, capsule hotels are popular with tourists as well as business people.</p>{12:tf}</div>'
          '<div class="tfq"><p>{13:no} The cave hotels are the most expensive of the three kinds of hotel.</p>{13:tf}</div>',
       ans=[['A'], ['C'], ['B'], ['A'], ['B'], ['C'], ['river'], ['five', '5'], ['skins'], ['melts'], ['FALSE'], ['TRUE'], ['NOT GIVEN']],
       ex=['The next winter, the work begins again: <b>A</b>.', 'For more than a thousand years, families cut their homes into this rock: <b>C</b>.', 'office workers who had missed the last train home: <b>B</b>.', 'Each room is designed by a different artist: <b>A</b>.',
           'guests leave their luggage in a locker: <b>B</b>.', 'cool in summer and warm in winter: <b>C</b>.', 'ice and snow from the local <b>river</b>.', 'about minus <b>five</b> degrees.', 'covered with reindeer <b>skins</b>.', 'the hotel slowly <b>melts</b>.',
           'in the city of Osaka: trái với đề.', 'tourists book capsules as often as business people do.', 'Bài không so sánh giá của ba loại khách sạn.'],
       post='Which of the three hotels would you choose for one night? Why?'),
  dict(t='page', group='Writing Task 2', boo='write', title='Writing Task 2 – A better body paragraph', sub='Correct ten mistakes · rewrite one paragraph of your essay about tourists in cities',
       say='Your teacher has marked your essay about tourists in cities. Today, you make one paragraph better!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'Find and correct · 10 questions', 'r': '🔎 Each sentence has ONE mistake. Correct it.',
                'qs': [('“The main reason <u>of</u> this is that travelling is much cheaper.” Correct: The main reason [[for]] this', 'Công thức 8: The main reason for this is that …'),
                       ('“There are many airlines <u>who</u> sell tickets at very low prices.” Correct: airlines [[which|that]] sell', 'which / that cho vật.'),
                       ('“People <u>which</u> own shops earn more money when visitors come.” Correct: People [[who|that]] own', 'who cho người.'),
                       ('“My aunt, <u>who</u> café is next to the station, employed three young people.” Correct: [[whose]] café', 'whose + danh từ: của người đó.'),
                       ('“A quiet town <u>which</u> a popular video was made can become a destination.” Correct: a town [[where]] a video was made', 'where cho nơi chốn.'),
                       ('“Another important <u>fact</u> is social media.” Correct: Another important [[factor]]', 'Công thức 8: Another important factor is …'),
                       ('“On <u>another</u> hand, life in the centre becomes more difficult.” Correct: On [[the]] other hand', 'Công thức 11: On the other hand.'),
                       ('“There are so <u>much</u> holiday flats that local families cannot find a home.” Correct: so [[many]] holiday flats', 'so many + danh từ đếm được số nhiều.'),
                       ('“<u>But</u> tourism creates jobs, it also brings problems.” Correct: [[Although|although|Though|though]] tourism creates jobs, …', 'Công thức 6: Although + câu, + câu.'),
                       ('~As a result, many people have to move to the outskirts.', 'As a result: kết quả là.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Rewrite one body paragraph', 'min': 60,
                'task': '<p><b>Open your essay about tourists in cities with your teacher’s comments.</b> Choose the body paragraph with more mistakes and write it again.</p>'
                        '<p><b>No essay today?</b> Rewrite this student’s paragraph. It has six mistakes.</p>'
                        '<p><i>This growth has both positive and negative effects for residents. On the one hand, tourism create jobs. People which own shops, taxis or restaurants earn more money when visitors come. On another hand, life in the centre becomes more difficult. There are so much holiday flats that local families cannot find a home. As a result, many people has to move to the outskirts.</i></p>',
                'steps': [('My teacher’s comments', 'Copy the two most important comments, or write the six mistakes that you found.', 10), ('My new paragraph', '**This growth has both … effects on** … · **On the one hand,** … · **On the other hand,** … **so many … that** … · **As a result,** …', 50)],
                'check': ['I corrected every mistake that my teacher marked', 'One good effect and one bad effect', 'One example from real life', '<b>who</b>, <b>which</b>, <b>where</b> or <b>whose</b> at least once'],
                'model': '<p><b>The student’s paragraph without mistakes:</b></p><p>This growth has both positive and negative effects <b>on</b> residents. On the one hand, tourism <b>creates</b> jobs. People <b>who</b> own shops, taxis or restaurants earn more money when visitors come. '
                         'On <b>the other</b> hand, life in the centre becomes more difficult. There are so <b>many</b> holiday flats that local families cannot find a home. As a result, many people <b>have</b> to move to the outskirts.</p>'}]),
  dict(t='page', group='Speaking', boo='speak', title='Speaking – Parts 1, 2 and 3 as in the test', sub='In pairs: examiner and candidate · about 9 minutes each',
       say='One of you is the examiner. The examiner reads the questions and watches the clock. Then change!',
       blocks=[{'b': 'text', 'html': '<h3>Part 1 · 3 minutes</h3><p><b>Holidays</b></p><ol class="cues"><li>Do you prefer holidays by the sea or in the mountains?</li><li>Who do you usually travel with?</li></ol>'
                                    '<p><b>Photos</b></p><ol class="cues"><li>Do you take many photos when you travel?</li><li>What do you do with your photos after a trip?</li></ol>'},
               {'b': 'text', 'html': '<h3>Part 2 · 3 minutes</h3><p>You have <b>one minute</b> to prepare and <b>one to two minutes</b> to speak.</p><p><b>Describe a souvenir that you bought or received.</b></p><p>You should say:</p>'
                                    '<ul class="cues"><li>what it is</li><li>where it comes from</li><li>who gave it to you, or where you bought it</li></ul><p>and explain why it is special to you.</p>'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>Part 3 · 3 minutes</h3><p>Give a <b>direct answer</b>, an <b>explanation</b> and an <b>example</b>.</p><ol class="cues"><li>Why do some people prefer to travel with a guide?</li><li>Are famous places always worth a visit?</li></ol>'
                                    '<h3>The examiner checks</h3><ul class="cues"><li>Part 1: every answer has at least three sentences.</li><li>Part 2: all four points are there, and the talk is longer than one minute.</li><li>Part 3: every answer has a direct answer, an explanation and an example.</li><li>The candidate uses at least five words of Unit 8.</li></ul>'
                                    '<h3>After the test</h3><p>Examiner, tell your partner <b>one thing that was good</b> and <b>one thing to do better</b>. Then change roles.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='tick', title='Reading skills – Which one is it?', sub='Matching features: three markets and three guides · 20 questions',
       say='In a matching features task, you match ideas with people or places. Find each name in the text first. Then read what the text says about it!',
       blocks=[{'b': 'text', 'html': '<h3>Text 1 · Three markets</h3><p><b>A · The floating market</b><br>Sellers sit in small boats that are full of fruit and vegetables. The market opens at five in the morning and is finished by nine, so visitors must get up early. Most tourists come on a boat tour, and prices are higher for them than for the locals.</p>'
                                    '<p><b>B · The night market</b><br>When the shops close, hundreds of stalls fill a narrow street in the old town. People come for the street food, not for souvenirs. It is so crowded at weekends that you can only walk slowly.</p>'
                                    '<p><b>C · The book market</b><br>Under a bridge by the river, sellers have offered second-hand books for more than a hundred years. It is quiet and peaceful, and nobody minds if you read for an hour without buying anything.</p>'},
               {'b': 'set', 'tag': 'Text 1', 'title': 'Which market? · 10 questions', 'r': '🔎 Questions 1–6: write A, B or C.',
                'qs': [('Which market has existed for over a century? Market [[C]]', 'C: for more than a hundred years.'),
                       ('Which market closes before lunchtime? Market [[A]]', 'A: is finished by nine.'),
                       ('At which market is eating the main activity? Market [[B]]', 'B: People come for the street food.'),
                       ('Which market is the best place for a quiet hour? Market [[C]]', 'C: quiet and peaceful.'),
                       ('At which market do visitors pay more than local people? Market [[A]]', 'A: prices are higher for them than for the locals.'),
                       ('Which market is difficult to walk through on Saturdays? Market [[B]]', 'B: so crowded at weekends that you can only walk slowly.'),
                       ('“The market is finished by nine” means that it …', 'closes at nine o’clock at the latest.|opens at nine o’clock.|is open for nine hours.', 'by nine: muộn nhất là chín giờ.'),
                       ('The question says “for over a century”. The text says …', 'for more than a hundred years.|at five in the morning.|at weekends.', 'a century = a hundred years.'),
                       ('The people who live in a place are the [[locals]].', 'locals: người dân địa phương.'),
                       ('A street that is not wide is [[narrow]].', 'narrow: hẹp.')]},
               {'b': 'text', 'html': '<h3>Text 2 · Three guides</h3><p><b>A · Irina</b> shows visitors the old town on foot. Her tours are free, and at the end, people give what they want. She has studied history, and she can answer every question about the ancient city walls.</p>'
                                    '<p><b>B · Marek</b> takes small groups through the city by bicycle. In three hours, they see twice as much as walkers do. He does not talk much about dates. Instead, he stops at the places where local people eat and shop.</p>'
                                    '<p><b>C · Zora</b> only works after dark. Her tour visits the castle and the old prison, and she tells ghost stories on the way. Children under ten are not allowed, because some of them get frightened.</p>'},
               {'b': 'set', 'tag': 'Text 2', 'title': 'Which guide? · 10 questions', 'r': '🔎 Questions 1–6: write A, B or C.',
                'qs': [('Which guide has a rule about age? Guide [[C]]', 'C: Children under ten are not allowed.'),
                       ('Which guide does not ask for a fixed price? Guide [[A]]', 'A: people give what they want.'),
                       ('Whose groups travel the longest distance? Guide [[B]]', 'B: they see twice as much as walkers do.'),
                       ('Which guide is the best choice for somebody who loves history? Guide [[A]]', 'A: She has studied history.'),
                       ('Which guide shows visitors everyday life in the city? Guide [[B]]', 'B: the places where local people eat and shop.'),
                       ('Which guide never works in the morning? Guide [[C]]', 'C: only works after dark.'),
                       ('“People give what they want” means that …', 'visitors decide how much they pay.|the tour is expensive.|visitors get a present.', 'Khách tự quyết định trả bao nhiêu.'),
                       ('In a matching features task, one letter …', 'can be the answer to more than one question.|can be used only once.|is never needed.', 'Một chữ cái có thể dùng nhiều lần.'),
                       ('Something that is very old is [[ancient]].', 'ancient: cổ xưa.'),
                       ('~Find the names in the text before you answer.', 'Tìm tên trong bài trước khi trả lời.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing – Holidays as a volunteer (introduction and Body 1)', sub='Formulas 1–9 with a new question · 12 questions · write two paragraphs',
       say='A new question with two parts. Today, you answer the first one: why?',
       blocks=[{'b': 'text', 'html': '<h3>The question</h3><p><b>More and more people spend their holidays as volunteers, for example on a farm or in a nature park. Why do they choose this kind of holiday? What effects does it have on the places that they visit?</b></p>'},
               {'b': 'set', 'tag': 'Step 1', 'title': 'Prepare · 12 questions',
                'qs': [('How many questions do you have to answer?', 'two|one|three', 'Công thức 1: đọc cả hai câu hỏi.'),
                       ('What goes in Body 1?', 'the reasons|the effects|my conclusion', 'Công thức 2: mỗi câu hỏi một đoạn. Body 1 trả lời câu hỏi 1.'),
                       ('The number of people who spend their holidays as volunteers [[has]] risen in recent years.', 'The number … has risen: hiện tại hoàn thành, chủ ngữ số ít.'),
                       ('There are several reasons [[for]] this trend, and it has both positive and negative effects on the places that they visit.', 'Công thức 7: There are several reasons for this trend.'),
                       ('The main reason for this [[is]] that many people are tired of ordinary holidays.', 'Công thức 8: The main reason for this is that …'),
                       ('People ___ work in an office all year want to do something useful with their hands.', 'who|which|where', 'Công thức 4: who cho người.'),
                       ('They choose farms ___ they can pick fruit or look after animals.', 'where|which|who', 'where cho nơi chốn.'),
                       ('For [[example|instance]], a friend of mine spent two weeks on a farm in Da Lat, where she helped with the harvest.', 'For example / For instance.'),
                       ('As a [[result]], she came home with new skills and new friends.', 'Công thức 9: lớp thứ tư là kết quả.'),
                       ('Another important [[factor]] is the cost.', 'Công thức 8: Another important factor is …'),
                       ('Volunteers often stay with a host family. This ___ that they do not have to pay for a hotel.', 'means|leads|makes', 'Công thức 3: This means that …'),
                       ('~Only the reasons go in the first body paragraph.', 'Body 1 chỉ có lý do.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write the introduction and Body 1', 'min': 100,
                'task': '<p><b>More and more people spend their holidays as volunteers, for example on a farm or in a nature park. Why do they choose this kind of holiday? What effects does it have on the places that they visit?</b></p>'
                        '<p>Write the <b>introduction</b> and <b>Body 1</b> (the reasons). You will write Body 2 and the conclusion on Day 30.</p>',
                'steps': [['Introduction', '… **has risen in recent years.** · **There are several reasons for this trend, and it has** … **effects on** …', 35],
                          ['Body 1: two reasons', '**The main reason for this is that** … · **For example,** … · **As a result,** … · **Another important factor is** …', 65]],
                'check': ['Both questions are in the introduction', 'Only reasons in Body 1', 'One example from real life', '<b>who</b>, <b>which</b> or <b>where</b> at least once'],
                'model': '<p>The number of people who spend their holidays as volunteers has risen in recent years. There are several reasons for this trend, and it has both positive and negative effects on the places that they visit.</p>'
                         '<p>The main reason for this is that many people are tired of ordinary holidays. People who work in an office all year want to do something useful with their hands, so they choose farms or nature parks where they can pick fruit or plant trees. '
                         'For example, a friend of mine spent two weeks on a farm in Da Lat, where she helped with the harvest. As a result, she came home with new skills and new friends. Another important factor is the cost. Volunteers often stay with a host family. '
                         'This means that they do not have to pay for a hotel, and a long holiday becomes possible for students, too.</p>'}]),
  dict(t='dict', title='A night in the ice', segs=[[['Lena', 'The Ice Hotel is a popular [[attraction]] in Sweden.']], [['Lena', 'The ice comes from the local [[river]].']],
                                                  [['Lena', 'A different artist designs each [[room]].']], [['Lena', 'Guests sleep in thick sleeping [[bags]].']],
                                                  [['Lena', 'In spring, the hotel slowly [[melts]].']], [['Lena', 'It was an [[unforgettable]] night.']]]),
  dict(t='warm', title='Word review', sub='12 more words of Unit 8', say='These twelve words were not in today’s test. Do you still remember them?',
       words=['tourism', 'destination', 'sightseeing', 'landmark', 'resort', 'reserve', 'abroad', 'peaceful', 'monument', 'coast', 'unforgettable', 'queue'])],
 lis=dict(t='listen', title='Extra listening – A day trip to the waterfall', sub='Sentence completion, Multiple choice · 10 questions', say='A tourist phones a tour company. Listen for the numbers and for the things that change!',
       rub='Questions 1–7: complete the sentences. Write ONE WORD OR A NUMBER for each answer. Questions 8–10: choose the correct letter, A, B or C.',
       pre=[['Sentence 1 – “The bus leaves from the ___.” You will hear two places. Which one do you write?', ['the place that the man corrects', 'the place where the bus really leaves', 'both places'], 1, 'Chọn nơi xe thật sự xuất phát.'],
            ['Sentence 2 – “takes ___ minutes”. Fifteen or fifty? Listen for …', ['the stress and the spelling: five-oh', 'the first sound only', 'the price'], 0, 'fifTEEN và FIFty: nghe trọng âm.'],
            ['Question 8 asks why one trip is cancelled. Listen for …', ['a reason', 'a time', 'a price'], 0, 'Tìm lý do.']],
       form='<h3>Questions 1–7</h3><div class="notes"><h3>Day trip to the Kessa Waterfall</h3><ul><li>The bus leaves from the {1} at 8.15.</li><li>The journey to the mountains takes {2} minutes.</li><li>The walk to the waterfall is {3} kilometres long.</li><li>Visitors should bring strong shoes and a {4}.</li>'
            '<li>Lunch is at a {5} in the village.</li><li>The trip costs £ {6} for an adult.</li><li>The bus is back in town at {7}.</li></ul></div>'
            '<h3>Questions 8–10</h3><div class="tfq mc"><p>{8:no} Why is there no trip on Wednesday?</p><p>A. The guide is ill.<br>B. The path is closed for repairs.<br>C. The bus is full.</p>{8:abc}</div>'
            '<div class="tfq mc"><p>{9:no} What does the man say about rain?</p><p>A. The trip goes in any weather.<br>B. The trip is cancelled when it rains.<br>C. Visitors get their money back.</p>{9:abc}</div>'
            '<div class="tfq mc"><p>{10:no} How will the woman pay?</p><p>A. online, before the trip<br>B. in cash, on the bus<br>C. by card, at the office</p>{10:abc}</div>',
       ans=[['theatre', 'theater'], ['50', 'fifty'], ['3', 'three'], ['towel'], ['farm'], ['32', 'thirty-two'], ['5.30', '5:30', 'half past five'], ['B'], ['A'], ['B']],
       ex=['It used to leave from the station, but now it leaves from the <b>theatre</b>.', 'About <b>fifty</b> minutes. Five-oh.', 'It’s <b>three</b> kilometres each way.', 'bring a <b>towel</b>, because you can swim below the waterfall.', 'We have lunch at a <b>farm</b> in the village.',
           'It’s <b>32</b> pounds for an adult. 20 là giá cho trẻ em.', 'we’re back in town at <b>half past five</b>.', 'the path is closed on Wednesday. They’re repairing the bridge.', 'We go in any weather.', 'You pay the driver on the day. Cash only.'],
       audio=[['Man', 'Mountain Day Tours. Good morning.'], ['Lucy', 'Hello. I’d like some information about your trip to the Kessa Waterfall, please.'],
              ['Man', 'Of course. The bus leaves at 8.15 every morning. It used to leave from the station, but now it leaves from the theatre, because there’s more space to park.'],
              ['Lucy', 'The theatre. Right. How long is the journey?'], ['Man', 'About fifty minutes. Five-oh. It’s a narrow road, so the bus can’t go fast, but the views are spectacular.'],
              ['Lucy', 'And is it a long walk to the waterfall?'], ['Man', 'It’s three kilometres each way. The path isn’t difficult, but you need strong shoes. And bring a towel, because you can swim in the pool below the waterfall.'],
              ['Lucy', 'Lovely. What about food?'], ['Man', 'We have lunch at a farm in the village. The family cooks everything themselves, and it’s included in the price.'],
              ['Lucy', 'How much is the trip?'], ['Man', 'It’s 32 pounds for an adult and 20 for a child.'], ['Lucy', 'And when do we get back?'],
              ['Man', 'We leave the village at half past four, and we’re back in town at half past five.'],
              ['Lucy', 'Good. Could I book two places for Wednesday?'], ['Man', 'I’m sorry, there’s no trip on Wednesday. The bus isn’t full, but the path is closed that day. They’re repairing the bridge. Thursday is possible.'],
              ['Lucy', 'Thursday’s fine. What happens if it rains? Do you cancel the trip?'], ['Man', 'No, we go in any weather. In fact, the waterfall is at its best after rain.'],
              ['Lucy', 'All right. Can I pay online?'], ['Man', 'Not yet, I’m afraid. You pay the driver on the day. Cash only.'], ['Lucy', 'No problem. Thank you very much.']],
       post='Would you go on this trip in the rain? Why or why not?'),
 red=dict(t='read', timer=18, title='Extra reading – A million coins in the water', sub='Short answers, True / False / Not Given, Summary completion · 12 questions · 18 minutes',
       say='Short answers first: the questions follow the order of the passage. Copy the words exactly!',
       pre=[['“NO MORE THAN THREE WORDS AND/OR A NUMBER”: which answer is wrong?', ['an American film', 'a film', 'an old American film'], 2, 'an old American film là bốn từ.'],
            ['Short-answer questions follow …', ['the order of the passage', 'no order', 'the alphabet'], 0, 'Câu hỏi đi theo thứ tự bài đọc.'],
            ['A summary says the same as the passage …', ['in other words', 'in the same words', 'in another language'], 0, 'Bản tóm tắt dùng từ khác với bài đọc.']],
       ptitle='A million coins in the water',
       text='<p>Every day, thousands of tourists stand with their backs to a fountain in the centre of Rome and throw a coin over their shoulder. The Trevi Fountain, <span class="ev" data-q="1">which was finished in 1762</span>, is one of the most famous landmarks in Italy, and this small tradition has made it one of the richest, too.</p>\n'
            '<p>According to the story, a visitor who throws one coin into the water will return to Rome one day. There is even a correct technique: <span class="ev" data-q="2">you must use your right hand</span> and throw the coin over your left shoulder. <span class="ev" data-q="5">Nobody knows how old the tradition is</span>, but it became popular all over the world in 1954, <span class="ev" data-q="3">when an American film about three young women in Rome showed it on the screen</span>.</p>\n'
            '<p>The result is surprising. <span class="ev" data-q="4">About 3,000 euros land in the water every day</span>, which is more than a million euros a year. <span class="ev" data-q="6">Several mornings a week, before the crowds arrive, the fountain is closed for about an hour.</span> City workers push the coins together with long brushes and collect them with a machine. They also find other objects, such as glasses, keys and jewellery.</p>\n'
            '<p>The money does not stay with the city. It goes to a charity that runs a supermarket and kitchens for poor families in Rome. For this reason, <span class="ev" data-q="8">taking coins out of the fountain is a crime</span>. For more than thirty years, one local man fished coins out of the water at night. The police stopped him many times, but he always came back, until the law became stricter.</p>\n'
            '<p>Popularity has a price. In summer, <span class="ev" data-q="9">the small square in front of the fountain was often so crowded that nobody could move</span>, and some tourists even climbed into the water. <span class="ev" data-q="10">The city has now set a limit</span>: only 400 people at a time may walk down to the edge of the fountain, and since 2026, <span class="ev" data-q="11">tourists have paid two euros for a ticket</span>. People who only want to look <span class="ev" data-q="12">can still stand in the square above for free</span>. So far, the queue has not stopped anybody. After all, most visitors have a promise to keep: they threw a coin the last time.</p>',
       qtitle='Questions 1–4', rub='Answer the questions. Choose NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage for each answer.',
       qs='<p>{1} When was the Trevi Fountain finished?</p><p>{2} Which hand should visitors use to throw a coin?</p><p>{3} What made the tradition popular all over the world in 1954?</p><p>{4} How much money lands in the water every day?</p>'
          '<h3>Questions 5–8</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{5:no} Nobody is sure how old the coin tradition is.</p>{5:tf}</div><div class="tfq"><p>{6:no} The coins are collected in the evening.</p>{6:tf}</div>'
          '<div class="tfq"><p>{7:no} The charity also receives money from the Italian government.</p>{7:tf}</div><div class="tfq"><p>{8:no} It is against the law to take coins from the fountain.</p>{8:tf}</div>'
          '<h3>Questions 9–12</h3><p>Complete the summary. Choose ONE WORD ONLY from the passage for each answer.</p>'
          '<div class="notes"><h3>Managing the crowds</h3><p>In summer, the {9} near the fountain used to be very crowded. Now there is a {10} of 400 visitors at one time. Tourists who want to go down to the water must buy a {11} for two euros. Looking from above is still {12}.</p></div>',
       ans=[['1762', 'in 1762'], ['right', 'right hand', 'the right hand', 'their right hand', 'the right', 'your right hand'], ['an American film', 'a film', 'film', 'American film'], ['3,000 euros', '3000 euros', '3,000', '3000', 'about 3,000 euros', 'about 3000 euros'],
            ['TRUE'], ['FALSE'], ['NOT GIVEN'], ['TRUE'], ['square'], ['limit'], ['ticket'], ['free']],
       ex=['which was finished in <b>1762</b>.', 'you must use your <b>right hand</b>.', '<b>an American film</b> about three young women in Rome.', 'About <b>3,000 euros</b> land in the water every day.',
           'Nobody knows how old the tradition is.', 'Several mornings a week, before the crowds arrive: trái với đề.', 'Bài không nói tổ chức từ thiện có nhận tiền của chính phủ hay không.', 'taking coins out of the fountain is a crime.',
           'the small <b>square</b> in front of the fountain.', 'The city has now set a <b>limit</b>.', 'tourists have paid two euros for a <b>ticket</b>.', 'stand in the square above for <b>free</b>.'],
       post='Is there a place in your country where visitors throw coins or leave something for good luck?'),
)

# ============================================================ c4 · Day 30 · chữa Mock test 4, kết thúc khóa
S40 = [('Listening', 'correct answers out of 40'), ('Reading', 'correct answers out of 40'), ('Writing', 'band from your teacher'), ('Speaking', 'band from your teacher')]

NEW['c4'] = dict(
 title='Mock test 4: feedback and goals', en='Mock test 4: feedback and goals', boo='tick', unit=('7 + 8', 'Review and Mock test 4'), mins=[10, 20, 20, 20, 15, 5],
 pages='Feedback on Mock test 4 · bring your marked test: Listening, Reading, Writing Task 1 and 2, and your Speaking notes',
 path=['Mock test 4: your answers and your teacher’s comments',
       'Four scores · the hardest questions again · a better paragraph · Part 2, second try · one goal for each skill',
       'The next course, IELTS 5.0–5.5: Units 9 to 12'],
 book='Keep your marked test in your file · Finish the pages of WB Units 7 and 8 that you have not done yet', app='Speaking app: record your new Part 2 talk about a journey that you will never forget',
 cls=[
  dict(t='page', group='Results', boo='report', title='My four scores', sub='Listening, Reading, Writing and Speaking · compare them with Mock test 3',
       say='Mock test 4 was your first test with four listening parts. Today, you can see how far you have come since Mock test 3!',
       blocks=[{'b': 'score4', 'tag': 'Step 1', 'title': 'Write your four scores of Mock test 4', 'key': 'mock4', 'r': '📝 Copy the scores from your test paper. They stay on this device, and you will see them again on the last page of today’s lesson.', 'rows': S40},
               {'b': 'score4', 'tag': 'Step 2', 'title': 'Your scores of Mock test 3', 'key': 'mock3', 'r': '📝 These are the scores that you wrote on Day 15. Is the table empty? Copy them from the test in your file. Remember: Mock test 3 had 30 listening questions, not 40.', 'rows': S3},
               {'b': 'text', 'html': '<h3>What do the numbers mean?</h3><p>Find your number of correct answers in the table. The band is on the left.</p>@bands:40:40'
                                    '<p>These bands are a guide from our centre, not an official IELTS result. For Writing and Speaking, your teacher uses the four IELTS criteria and gives you one band for each skill.</p>'
                                    '<h3>Talk to your partner</h3><ol class="cues"><li>Which skill went up the most since Mock test 3?</li><li>Which skill stayed the same or went down?</li><li>Look at your goals of Day 15. Which goal did you reach?</li></ol>'}]),
  dict(t='listen', **{'from': (48, 0)}, group='Listening', title='Listening again – Catch the traps', sub='Ten short parts of Mock test 4 · 10 gaps',
       say='In Parts 1 to 3, the wrong answer often comes first. In Part 4, nobody corrects the speaker: the answer is one word in a long sentence.',
       rub='Listen to ten short parts of Mock test 4 again. Complete what the speakers say. Write ONE WORD OR A NUMBER for each gap.',
       pre=[['“We used to meet on Mondays, but … now it’s every second Tuesday evening.” What do you write in the notes?', ['Mondays', 'Tuesday', 'both days'], 1, 'used to: chuyện ngày trước. Đáp án là thông tin hiện tại.'],
            ['“One of them is the lighthouse … But most people don’t come for that.” Why do most visitors come?', ['for the lighthouse', 'for another reason, which comes next', 'for the postcards'], 1, 'But most people don’t come for that: đáp án ở câu sau.'],
            ['Part 4 is a talk by one person. The notes use …', ['other words than the speaker', 'exactly the same sentences', 'only numbers'], 0, 'Ghi chú diễn đạt lại ý của bài nói. Chỉ từ cần điền là giống.']],
       form='<h3>Part 1 · Riverbank Book Club</h3><table class="form"><tbody>\n'
            '<tr><th>Question 2<br>Answer: Tuesday</th><td>“We used to meet on {1}, but a lot of people couldn’t come.”</td></tr>\n'
            '<tr><th>Question 5<br>Answer: 14</th><td>“There were {2} in the spring, and two more joined last week.”</td></tr>\n'
            '<tr><th>Question 6<br>Answer: 18</th><td>“It was £ {3} a year when we paid for the library room.”</td></tr></tbody></table>\n'
            '<h3>Part 2 · The ferry to Pine Island</h3><table class="form"><tbody>\n'
            '<tr><th>Question 3<br>Answer: B, birds</th><td>“One of them is the {4}, which is on every postcard. But most people don’t come for that.”</td></tr>\n'
            '<tr><th>Question 4<br>Answer: A, four</th><td>“On the mainland, shops are open until {5}, but this one closes at four.”</td></tr>\n'
            '<tr><th>Question 5<br>Answer: A, 5.30</th><td>“In summer, there’s a later one at {6}, but that doesn’t start until June.”</td></tr></tbody></table>\n'
            '<h3>Part 3 · Museums at night</h3><table class="form"><tbody>\n'
            '<tr><th>Question 4<br>Answer: B, quiet</th><td>“Some of them came for the live {7}, and a few said that the tickets were cheaper.”</td></tr>\n'
            '<tr><th>Question 6<br>Answer: 12</th><td>“How long will you speak? {8} minutes is the maximum.”</td></tr></tbody></table>\n'
            '<h3>Part 4 · The travel guide</h3><table class="form"><tbody>\n'
            '<tr><th>Question 2<br>Answer: pocket</th><td>“They were not {9}, and they fitted in a pocket.”</td></tr>\n'
            '<tr><th>Question 6<br>Answer: money</th><td>“The old guides, with their expensive {10}, were useless for them.”</td></tr></tbody></table>',
       ans=[['Mondays', 'Monday'], ['twelve', '12'], ['25', 'twenty-five'], ['lighthouse'], ['six', '6'], ['eight', '8'], ['music'], ['Fifteen', 'fifteen', '15'], ['heavy'], ['hotels']],
       ex=['<b>Mondays</b> là ngày họp trước kia (used to). Bây giờ là Tuesday.', 'Mùa xuân có <b>twelve</b> người, thêm hai người nữa là fourteen.', '<b>£25</b> là giá cũ. Bây giờ chỉ còn £18.', 'Hòn đảo nổi tiếng vì <b>lighthouse</b>, nhưng phần lớn khách tới để xem chim.',
           'Cửa hàng trên đất liền mở tới <b>six</b>. Cửa hàng trên đảo đóng lúc four.', 'Chuyến lúc <b>eight</b> chỉ có từ tháng Sáu. Hôm nay chuyến cuối là 5.30.', 'Một số người tới vì live <b>music</b>, nhưng phần lớn thích phòng yên tĩnh.',
           '<b>Fifteen</b> phút là tối đa. Hai bạn dự định nói twelve phút.', 'Sách nhỏ, không <b>heavy</b>, nên bỏ vừa túi áo (pocket).', 'Sách cũ giới thiệu <b>hotels</b> đắt tiền, vô dụng với người trẻ có ít money.'],
       audio=[['Woman', 'We used to meet on Mondays, but a lot of people couldn’t come. So now it’s every second Tuesday evening.'],
              ['Woman', 'There were twelve in the spring, and two more joined last week, so we’re fourteen now.'],
              ['Woman', 'It was £25 a year when we paid for the library room. The bakery is cheaper, so now it’s only £18. Tea and coffee are included.'],
              ['Man', 'The island is famous for two things. One of them is the lighthouse, which is on every postcard. But most people don’t come for that. They come in spring to see the seabirds. Thousands of them build their nests on the cliffs in the north, and you can get quite close with a guide.'],
              ['Man', 'If you’re staying the night, please remember that there’s only one shop. On the mainland, shops are open until six, but this one closes at four in the afternoon. So buy your food early, or you’ll have biscuits for dinner.'],
              ['Man', 'The last ferry back leaves at half past five. In summer, there’s a later one at eight, but that doesn’t start until June. If you miss the boat today, you’ll need a bed for the night, and the hotel has only nine rooms.'],
              ['Daniel', 'We asked sixty visitors. Some of them came for the live music, and a few said that the tickets were cheaper.'],
              ['Lucy', 'But most of them said the same thing. In the evening, there are no school groups, and the rooms are quiet. They loved that.'],
              ['Man', 'How long will you speak? Fifteen minutes is the maximum.'], ['Daniel', 'We’ve planned twelve, so there’s time for questions.'],
              ['Woman', 'Then the railway arrived, and suddenly teachers, doctors and shopkeepers could travel, too. They had no friends in Italy or Switzerland, so they needed help. In the 1830s, a German publisher began to print small red books. They were not heavy, and they fitted in a pocket. That was new. The older travel books were so large that people left them at home.'],
              ['Woman', 'The next big change came in the 1950s and 1960s, when cheap flights made it possible to travel to other continents. Young people wanted to see the world, but they had very little money. The old guides, with their expensive hotels, were useless for them. So a new kind of guide appeared. It told you where to find a bed for two dollars and which bus to take. One of the most famous was written by a young couple at their kitchen table, and they sold the first copies by hand.']],
       post='Which trap caught you in the test? Show your partner the question on your test paper.'),
  dict(t='read', **{'from': (47, 'hw', 5)}, timer=12, group='Reading', title='Reading again – Find the evidence', sub='Passage 3 of Mock test 4 · 10 gaps · 12 minutes',
       say='“Pen or keyboard?” has four people with four opinions. Today, you find the words that gave each answer.',
       pre=[['Matching features: what do you look for first?', ['the names of the people in the passage', 'the longest paragraph', 'the last sentence'], 0, 'Tìm tên người trong bài trước.'],
            ['The statement says “were happy about the pencil”. The passage says “teachers complained”. The answer is …', ['TRUE', 'FALSE', 'NOT GIVEN'], 1, 'complained: phàn nàn. Trái với đề: FALSE.'],
            ['The passage does not say which method the students preferred. The answer is …', ['TRUE', 'FALSE', 'NOT GIVEN'], 2, 'Bài không nhắc tới: NOT GIVEN.']],
       ev=['Half of them think that handwriting belongs in a museum', 'teachers complained that children would become lazy', 'adults write nothing by hand except a shopping list and their signature',
           'by pressing a key', 'That seems to prepare it for reading', 'The laptop group wrote down far more words', 'so you are forced to choose what is important',
           'these experiments were small', 'My hand could not keep up with my head', 'It only has to be fast enough and easy to read'],
       qtitle='Questions 1–10', rub='These sentences explain the answers of the test. Complete each sentence with ONE WORD from the passage.',
       qs='<div class="notes"><h3>Why was that the answer?</h3>'
          '<p><b>Test question 4: A, Maria Lopez</b></p><ul><li>Half of the parents think that handwriting belongs in a {1}. The other half are afraid.</li></ul>'
          '<p><b>Test question 6: FALSE</b></p><ul><li>The teachers {2} that children would become lazy, so they were not happy.</li></ul>'
          '<p><b>Test question 11: signature</b></p><ul><li>Adults write {3} by hand except a shopping list and their signature.</li></ul>'
          '<p><b>Test question 7: TRUE</b></p><ul><li>The third group learned the letters by pressing a {4}.</li></ul>'
          '<p><b>Test question 1: B, Dr Karen Holt</b></p><ul><li>Forming a letter by hand seems to {5} the brain for reading.</li></ul>'
          '<p><b>Test question 8: TRUE</b></p><ul><li>The laptop group wrote down far more {6}.</li></ul>'
          '<p><b>Test question 3: C, Professor Daniel Voss</b></p><ul><li>People who write by hand are forced to {7} what is important.</li></ul>'
          '<p><b>Test question 5: D, Sam Avery</b></p><ul><li>He points out that the experiments were {8}.</li></ul>'
          '<p><b>Test question 2: D, Sam Avery</b></p><ul><li>At school, his {9} could not keep up with his head.</li></ul>'
          '<p><b>Test question 10: FALSE</b></p><ul><li>Handwriting only has to be fast enough and {10} to read.</li></ul></div>',
       ans=[['museum'], ['complained'], ['nothing'], ['key'], ['prepare'], ['words'], ['choose'], ['small'], ['hand'], ['easy']],
       ex=['belongs in a <b>museum</b>: một nửa nghĩ thế này, nửa kia nghĩ khác = parents do not agree.', 'teachers <b>complained</b>: trái với “were happy”.', 'write <b>nothing</b> by hand except … = only use a pen for …',
           'by pressing a <b>key</b> = used a keyboard.', 'to <b>prepare</b> it for reading = to get ready for reading.', 'far more <b>words</b> = wrote more.', 'forced to <b>choose</b> what is important = have to decide what matters.',
           'these experiments were <b>small</b> = did not include many people.', 'My <b>hand</b> could not keep up with my head = using a pen was a serious problem.', 'fast enough and <b>easy</b> to read: không cần đẹp.'],
       post='Look at your test paper. For each wrong answer in Passage 3, underline the evidence in the passage.'),
  dict(t='page', group='Writing', boo='write', title='Writing – My weakest paragraph, again', sub='Use your teacher’s comments · rewrite one paragraph of Mock test 4',
       say='Do not rewrite the whole test. Choose the one paragraph that lost the most marks, and make it strong.',
       blocks=[{'b': 'text', 'html': '<h3>Three steps</h3><ol class="cues"><li><b>Read</b> all your teacher’s comments on Task 1 and Task 2.</li><li><b>Choose</b> the paragraph with the most comments. It can be from Task 1 or from Task 2.</li>'
                                    '<li><b>Ask</b> four questions about this paragraph:</li></ol><ul class="cues"><li>Does it do its job? (introduction, overview, body or conclusion)</li><li>Task 1: is every number the same as in the graph? Task 2: does each body paragraph answer one of the two questions?</li>'
                                    '<li>Does it have at least two formulas of Units 7 and 8?</li><li>Are the verbs correct?</li></ul>'},
               {'b': 'write', 'tag': 'Rewrite', 'title': 'My new paragraph', 'min': 50, 'model': '@mock', 'of': 48,
                'task': '<p><b>Task 1:</b> The graph below shows where visitors to Corva Island stayed from 2000 to 2025.</p>'
                        '<p><b>Task 2:</b> In many countries, people read fewer books than they did in the past. Why is this happening? What can be done to encourage people to read more?</p><p>Rewrite <b>ONE</b> paragraph of your test.</p>',
                'steps': [('My teacher’s comments', 'Copy the two most important comments about this paragraph.', 8), ('My new paragraph', 'Write the whole paragraph again. Change every sentence that your teacher marked.', 42)],
                'check': ['I chose the paragraph with the most comments', 'I changed every sentence that my teacher marked', 'I used at least two formulas of Units 7 and 8', 'I checked my verbs and my spelling']}]),
  dict(t='page', group='Speaking', boo='speak', title='Speaking Part 2 – Second try', sub='The cue card of Mock test 4 again · with ideas and a sample answer',
       say='Same card, better talk! Look at your teacher’s notes, plan with the table, then speak for two full minutes.',
       blocks=[{'b': 'text', 'html': '<h3>Before you speak again</h3><ol class="cues"><li>Read your teacher’s Speaking notes. What was the main problem: time, ideas, words or grammar?</li><li>In the table below, choose one idea in each box.</li>'
                                    '<li>Tell your partner what you are going to do better this time.</li></ol>'},
               {'b': 'cue', 'name': 'Mock test 4 · Part 2 again', 'title': 'Describe a journey that you will never forget.', 'last': 'why you will never forget it',
                'points': [('Where you went', ['I went to| Sa Pa, a small town in the mountains.', 'It was| a school trip at the end of Grade 9.']),
                           ('Who you travelled with', ['I travelled with| my class and two teachers.', 'There were| thirty of us on one bus.']),
                           ('What happened on the way', ['On the way,| our bus broke down on a narrow road.', 'We had to| walk the last three kilometres in the rain.'])],
                'aime': (['I will never forget this journey for| one simple reason.'],
                         ['It was| the first time that I travelled without my parents.', 'It was| cold, wet and completely dark.', 'There was| a spectacular view when the sun came up.'],
                         ['I felt| afraid at first, but then we started to sing.', 'I enjoyed| the hot soup that our host family gave us.', 'Personally, I think| a journey is better when something goes wrong.'],
                         ['For example,| nobody remembers the museum that we visited the next day.', 'In the past,| I used to hate walking.', 'Nowadays,| I go hiking with the same friends every summer.', 'In the future,| I would like to go back, by bus if possible.']),
                'sample': '**I went to** Sa Pa, a small town in the mountains. **It was** a school trip at the end of Grade 9. **I travelled with** my class and two teachers, and **there were** thirty of us on one bus.\n'
                          '**On the way,** our bus broke down on a narrow road, and **we had to** walk the last three kilometres in the rain.\n'
                          '**I will never forget this journey for** one simple reason: **it was** the first time that I travelled without my parents. **It was** cold, wet and completely dark, and **I felt** afraid at first, but then we started to sing. '
                          '**I enjoyed** the hot soup that our host family gave us, and **there was** a spectacular view when the sun came up.\n'
                          '**Personally, I think** a journey is better when something goes wrong. **For example,** nobody remembers the museum that we visited the next day. **In the past,** I used to hate walking. **Nowadays,** I go hiking with the same friends every summer.'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>Your partner checks</h3><ul class="cues"><li>The talk is longer than in the test. Aim for two minutes.</li><li>All four points are there.</li><li>There are at least three past simple verbs, one sentence with <b>who</b>, <b>which</b> or <b>where</b>, and three words of Units 7 and 8.</li></ul>'
                                    '<p>Then change roles.</p>'}]),
  dict(t='page', group='Goals', boo='trophy', title='My goals for the next course', sub='One small goal for each skill · what comes next',
       say='You have finished the course IELTS 4.5–5.0. Well done! Now choose four small goals to take with you.',
       blocks=[{'b': 'score4', 'tag': 'Now', 'title': 'My scores in Mock test 4', 'key': 'mock4', 'r': '📝 These are the scores that you wrote at the start of the lesson. You can still change them.', 'rows': S40},
               {'b': 'write', 'tag': 'Next', 'title': 'One goal for each skill', 'min': 24,
                'task': '<p>Write <b>one goal for each skill</b> for the next course. Start with <b>I will …</b></p><p><b>Good goals are small and clear:</b></p>'
                        '<ul><li>I will read the notes of Part 4 and guess the kind of word before I listen.</li><li>I will give each reading passage twenty minutes and then move on.</li><li>I will find the turning point of a line graph before I write.</li>'
                        '<li>I will compare the past and the present in one Part 3 answer every day.</li></ul>',
                'steps': [('Listening', 'What cost you marks: Part 4, changed answers or spelling?', 6), ('Reading', 'Time, Passage 3, Matching features or True / False / Not Given?', 6),
                          ('Writing', 'Look at your teacher’s comments again.', 6), ('Speaking', 'Longer answers, better words or clearer sounds?', 6)],
                'check': ['Each goal starts with <b>I will</b>', 'Each goal says what I will do and how often', 'I showed my goals to my teacher'],
                'model': '<p><b>Listening:</b> I will listen to one short talk in English every week and write notes with ten key words.</p><p><b>Reading:</b> I will underline the names in the passage before I answer a Matching features task.</p>'
                         '<p><b>Writing:</b> I will answer both questions of a two-question essay in my introduction.</p><p><b>Speaking:</b> I will record one Part 2 talk every week and check that it is two minutes long.</p>'},
               {'b': 'text', 'html': '<h3>What comes next: IELTS 5.0–5.5</h3><p>The next course has 30 lessons, like this one. You keep all your words and all your formulas, and you add new ones.</p>'
                                    '<ul class="cues"><li><b>Topics:</b> Every drop counts · Building design · Starting somewhere new · It’s good for you! (Units 9 to 12).</li><li><b>Writing Task 1:</b> processes, diagrams and maps, and reports about two different charts.</li>'
                                    '<li><b>Writing Task 2:</b> essays that discuss two views and give your opinion. At the end, you will know all four types of essay.</li><li><b>Listening and Reading:</b> full tests. Mock tests 5 and 6 have four listening parts and three reading passages.</li>'
                                    '<li><b>Speaking:</b> full Part 3 answers with a direct answer, an explanation, an example and a comparison.</li></ul><p>Keep your test papers and your goals in your file. You will look at them again in the next course.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='tick', title='Reading skills – True, False or Not Given?', sub='Two short texts · check every statement against the text · 20 questions',
       say='FALSE means that the text says the opposite. NOT GIVEN means that the text says nothing about it. Do not use what you know about the world!',
       blocks=[{'b': 'text', 'html': '<h3>Text 1 · The bookshop on the water</h3><p>Megan Stokes sells books from an old boat on a canal in the north of England. The boat is twenty metres long, and it holds about 4,000 second-hand books. Megan bought it eleven years ago, after she lost her job in a bank. '
                                    'In winter, the shop is so cold that she wears two coats, and customers get a free cup of tea. She does not sell books online, because she wants people to come in and talk. Last year, a storm damaged the roof, and readers from nine countries sent money for the repairs.</p>'},
               {'b': 'set', 'tag': 'Text 1', 'title': 'True, False or Not Given? · 10 questions', 'r': '🔎 Choose TRUE, FALSE or NOT GIVEN.',
                'qs': [('Megan’s shop is on a river.', 'FALSE|TRUE|NOT GIVEN', 'on a canal: trái với đề.'),
                       ('The boat holds about 4,000 books.', 'TRUE|FALSE|NOT GIVEN', 'it holds about 4,000 second-hand books.'),
                       ('All the books in the shop are new.', 'FALSE|TRUE|NOT GIVEN', 'second-hand books: sách cũ.'),
                       ('Megan used to work in a bank.', 'TRUE|FALSE|NOT GIVEN', 'after she lost her job in a bank.'),
                       ('Megan bought the boat from a friend.', 'NOT GIVEN|TRUE|FALSE', 'Bài không nói cô mua thuyền của ai.'),
                       ('In winter, customers have to pay for their tea.', 'FALSE|TRUE|NOT GIVEN', 'a free cup of tea.'),
                       ('Megan sells most of her books on the internet.', 'FALSE|TRUE|NOT GIVEN', 'She does not sell books online.'),
                       ('The storm happened in winter.', 'NOT GIVEN|TRUE|FALSE', 'Bài chỉ nói last year, không nói mùa nào.'),
                       ('People from other countries helped to pay for the roof.', 'TRUE|FALSE|NOT GIVEN', 'readers from nine countries sent money.'),
                       ('Megan wants to open a second shop.', 'NOT GIVEN|TRUE|FALSE', 'Bài không nhắc tới kế hoạch này.')]},
               {'b': 'text', 'html': '<h3>Text 2 · The man in the clock tower</h3><p>Every Sunday, 78-year-old Paul Ferris climbs the 142 steps of the clock tower in his town and waits for visitors. He is not paid, and the tour is free. Paul worked as a postman for forty years, so he knows every street that can be seen from the top. '
                                    'He tells stories about the houses, not about dates. Children like his tours best, because he lets them ring the small bell. The town council wanted to close the tower three years ago, but two thousand people signed a letter, and it stayed open.</p>'},
               {'b': 'set', 'tag': 'Text 2', 'title': 'True, False or Not Given? · 10 questions', 'r': '🔎 Choose TRUE, FALSE or NOT GIVEN.',
                'qs': [('Paul Ferris is seventy-eight years old.', 'TRUE|FALSE|NOT GIVEN', '78-year-old Paul Ferris.'),
                       ('The clock tower has more than 200 steps.', 'FALSE|TRUE|NOT GIVEN', 'the 142 steps.'),
                       ('Visitors pay Paul at the end of the tour.', 'FALSE|TRUE|NOT GIVEN', 'He is not paid, and the tour is free.'),
                       ('Paul used to deliver letters.', 'TRUE|FALSE|NOT GIVEN', 'worked as a postman for forty years.'),
                       ('Paul was born in the town.', 'NOT GIVEN|TRUE|FALSE', 'Bài không nói ông sinh ra ở đâu.'),
                       ('His tours are mainly about dates.', 'FALSE|TRUE|NOT GIVEN', 'stories about the houses, not about dates.'),
                       ('Children are allowed to ring a bell.', 'TRUE|FALSE|NOT GIVEN', 'he lets them ring the small bell.'),
                       ('The tower is the oldest building in the town.', 'NOT GIVEN|TRUE|FALSE', 'Bài không so sánh tháp với các tòa nhà khác.'),
                       ('The town council closed the tower three years ago.', 'FALSE|TRUE|NOT GIVEN', 'wanted to close … and it stayed open.'),
                       ('Two thousand people signed a letter to keep the tower open.', 'TRUE|FALSE|NOT GIVEN', 'two thousand people signed a letter, and it stayed open.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing Task 2 – Holidays as a volunteer (Body 2 and conclusion)', sub='Formulas 10–12 · 12 questions · finish the essay of Day 26',
       say='On Day 26, you wrote the introduction and Body 1. Today, you answer the second question and finish the essay!',
       blocks=[{'b': 'text', 'html': '<h3>The question</h3><p><b>More and more people spend their holidays as volunteers, for example on a farm or in a nature park. Why do they choose this kind of holiday? What effects does it have on the places that they visit?</b></p>'},
               {'b': 'set', 'tag': 'Step 1', 'title': 'The effects and the conclusion · 12 questions',
                'qs': [('This kind of holiday has [[both]] positive and negative effects on the places that volunteers visit.', 'Công thức 10: mở Body 2 bằng cả hai mặt.'),
                       ('On the one [[hand]], small farms and parks get help at the busiest time of the year.', 'On the one hand: một mặt.'),
                       ('A farmer ___ fruit must be picked in two weeks cannot do the work alone.', 'whose|who|which', 'whose + danh từ: của người đó.'),
                       ('For [[instance|example]], a family in my village was able to save its whole harvest last summer because six volunteers came.', 'For instance = For example.'),
                       ('On the [[other]] hand, volunteers are not always useful.', 'Công thức 11: On the other hand.'),
                       ('Some of them have ___ little experience that the hosts must teach them everything.', 'so|such|very', 'so little + danh từ không đếm được + that.'),
                       ('In some villages, there are so ___ volunteers that local workers lose their jobs.', 'many|much|more', 'so many + danh từ đếm được số nhiều.'),
                       ('As a [[result]], a project can cost the hosts more time than it saves.', 'As a result: kết quả là.'),
                       ('In [[conclusion]], people choose volunteer holidays because of new experiences and low costs.', 'Công thức 12: In conclusion, …'),
                       ('The conclusion gives …', 'a short answer to both questions.|a new reason.|a new example.', 'Kết bài trả lời ngắn gọn cả hai câu hỏi, không thêm ý mới.'),
                       ('[[If]] hosts choose their volunteers carefully, both sides will be happy.', 'Câu cuối: một suy nghĩ với if.'),
                       ('~Although volunteers want to help, they are not always useful.', 'Công thức 6: Although + câu, + câu.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write Body 2 and the conclusion', 'min': 120,
                'task': '<p><b>More and more people spend their holidays as volunteers, for example on a farm or in a nature park. Why do they choose this kind of holiday? What effects does it have on the places that they visit?</b></p>'
                        '<p>You wrote the introduction and Body 1 on Day 26. Now write <b>Body 2</b> (the effects) and the <b>conclusion</b>.</p>',
                'steps': [['Body 2: the effects', '**This kind of holiday has both** … **effects on** … · **On the one hand,** … · **For instance,** … · **On the other hand,** … **so little … that** … · **As a result,** …', 85],
                          ['Conclusion', '**In conclusion,** … **because of** …**, and this** … · **If** …**, both sides will** …', 35]],
                'check': ['One good effect and one bad effect', 'One example from real life', 'The conclusion answers both questions', 'No new ideas in the conclusion'],
                'model': '<p>This kind of holiday has both positive and negative effects on the places that volunteers visit. On the one hand, small farms and parks get help at the busiest time of the year. A farmer whose fruit must be picked in two weeks cannot do the work alone. '
                         'For instance, a family in my village was able to save its whole harvest last summer because six volunteers came. On the other hand, volunteers are not always useful. Some of them have so little experience that the hosts must teach them everything. '
                         'As a result, a project can cost the hosts more time than it saves.</p>'
                         '<p>In conclusion, people choose volunteer holidays because of new experiences and low costs, and this brings both help and problems to the places that they visit. If hosts choose their volunteers carefully, both sides will be happy.</p>'}]),
  dict(t='dict', title='The end of the second course', segs=[[['Teacher', 'You have finished [[thirty]] lessons.']], [['Student', 'My Reading score went up by [[four]].']],
                                                            [['Teacher', 'Your [[overview]] has no numbers. Well done!']], [['Student', 'I still find Part 4 [[difficult]].']],
                                                            [['Teacher', 'Then write a small, clear [[goal]].']], [['Teacher', 'See you in the next [[course]]!']]]),
  dict(t='warm', title='Word review', sub='12 words of Units 7 and 8', say='Twelve words about books and travel. Take them with you to the next course!',
       words=['literacy', 'publish', 'deadline', 'certificate', 'concentrate', 'genre', 'destination', 'landmark', 'ancient', 'damage', 'tradition', 'respect'])],
 lis=dict(t='listen', title='Extra listening – The story of the postcard', sub='Note completion · 10 questions', say='This is like Part 4 of the test: one speaker, one topic, ten notes. Read the notes first and guess the kind of word!',
       rub='Complete the notes. Write ONE WORD OR A NUMBER for each answer.',
       pre=[['This is like Part 4 of the test. How many speakers are there?', ['one', 'two', 'three'], 0, 'Part 4: một người nói về một chủ đề.'],
            ['In Part 4, the notes …', ['follow the order of the talk', 'are in no order', 'start at the end of the talk'], 0, 'Ghi chú đi theo thứ tự bài nói.'],
            ['Gap 2 – “cost ___ as much as a letter”. Which word fits?', ['half', 'cheap', 'money'], 0, 'half as much as: bằng một nửa.']],
       form='<div class="notes"><h3>The story of the postcard</h3><p><b>The first postcards</b></p><ul><li>first sold in Austria in {1}</li><li>cost {2} as much as a letter</li><li>people worried that the {3} would read their messages</li></ul>'
            '<p><b>Pictures arrive</b></p><ul><li>1889: visitors posted cards from the top of a famous {4} in Paris</li><li>early cards: the message was on the same side as the {5}</li></ul>'
            '<p><b>The golden age, 1900 to 1914</b></p><ul><li>in big cities, the post arrived {6} times a day</li><li>people used cards as we use text {7} today</li><li>many families kept their cards in an {8}</li></ul>'
            '<p><b>Today</b></p><ul><li>main reason for fewer cards: the {9} on our phones</li><li>a card is special because somebody wrote it by {10}</li></ul></div>',
       ans=[['1869'], ['half'], ['postman'], ['tower'], ['picture'], ['six', '6'], ['messages'], ['album'], ['camera'], ['hand']],
       ex=['The first postcards were sold in Austria in <b>1869</b>.', 'a card cost <b>half</b> as much as a letter.', 'Many people worried that the <b>postman</b> would read their messages.', 'a famous <b>tower</b> opened in Paris.', 'on the same side as the <b>picture</b>.',
           'the post arrived <b>six</b> times a day.', 'as we use text <b>messages</b> today.', 'kept their cards in an <b>album</b>.', 'The main reason is the <b>camera</b> on our phones.', 'wrote it by <b>hand</b>.'],
       audio=[['Man', 'Good afternoon. Today, I’d like to tell you the story of something small and cheap that you can buy in every tourist shop: the postcard.'],
              ['Man', 'The first postcards were sold in Austria in 1869. They had no picture at all. One side was for the address, and the other side was for a short message. People loved them for a simple reason: a card cost half as much as a letter.'],
              ['Man', 'Not everybody was happy, however. A letter is closed, but a card is open. Many people worried that the postman would read their messages, and some newspapers even called the postcard dangerous.'],
              ['Man', 'Pictures arrived about twenty years later. In 1889, a famous tower opened in Paris, and visitors could buy a card with a picture of it and post it from the top. Thousands did, and the picture postcard became the first modern souvenir.'],
              ['Man', 'These early cards look strange to us. The back was only for the address, so people had to write their message on the same side as the picture, in the small white space around it.'],
              ['Man', 'The years between 1900 and 1914 were the golden age of the postcard. In big cities, the post arrived six times a day, so a card that you posted at breakfast was often read before lunch. People used postcards as we use text messages today. “Arriving at four. Please meet me at the station.”'],
              ['Man', 'Collecting cards became a popular hobby, too. Many families kept their cards in an album, and they showed it to their guests on Sunday afternoons.'],
              ['Man', 'And today? We send far fewer cards than our grandparents did. The main reason is the camera on our phones. Why buy a picture of a beach if you can send your own in two seconds?'],
              ['Man', 'But the postcard hasn’t disappeared. A photo on a screen is forgotten by the evening. A card is different. Somebody chose it, wrote it by hand and walked to a postbox for you. That’s why so many of us still keep them on the fridge.']],
       post='When did you last send or receive a postcard? Who was it from?'),
 red=dict(t='read', timer=20, title='Extra reading – Does listening count as reading?', sub='Matching features, True / False / Not Given, Sentence completion · 13 questions · 20 minutes',
       say='This passage has the same question types as Passage 3 of Mock test 4. Twenty minutes, and find the names first!',
       pre=[['Matching features: there are five statements and three people. So …', ['some people are used more than once', 'two statements have no answer', 'every person is used only once'], 0, 'Có người được dùng nhiều lần.'],
            ['The statement says “Everybody agreed”. The passage says that one member laughed at the idea. The answer is …', ['TRUE', 'FALSE', 'NOT GIVEN'], 1, 'Có người không đồng ý: trái với đề.'],
            ['“ONE WORD ONLY”: which answer is correct?', ['finger', 'a finger', 'with a finger'], 0, 'Chỉ một từ.']],
       ptitle='Does listening count as reading?',
       text='<p><b>A</b> &nbsp;On her way to work, <span class="ev" data-q="6">Emma Fischer “reads” about forty novels a year</span> without opening a single book. She listens to them in the car. When she told her book club, <span class="ev" data-q="7">one member laughed and said that listening was cheating</span>. The discussion that followed lasted all evening, and it is going on in many countries. Sales of audiobooks have grown every year for more than a decade, and people want to know: does listening count?</p>\n'
            '<p><b>B</b> &nbsp;Dr Paul Ritter, who studies how the brain understands language, thinks that it does. In one of his experiments, one group read a story on paper, and another group listened to it. Afterwards, <span class="ev" data-q="10">both groups answered the same questions</span>, and their results were almost the same. “<span class="ev" data-q="2">For a simple story, the brain does not care how the words arrive</span>,” he says. He adds, however, that readers of difficult texts have one advantage: <span class="ev" data-q="5">they can stop and go back</span>. Listeners rarely do.</p>\n'
            '<p><b>C</b> &nbsp;The primary school teacher Ruth Calder sees a danger. “Children must learn to read with their eyes first,” she says. “<span class="ev" data-q="3">Spelling and punctuation cannot be heard.</span>” In her class, audiobooks are allowed only together with the printed text: <span class="ev" data-q="11">the children listen and follow the lines with a finger</span>. <span class="ev" data-q="8">She has noticed that weak readers enjoy this</span>, because for once they are not the slowest in the room.</p>\n'
            '<p><b>D</b> &nbsp;The novelist James Okello welcomes every listener. For thousands of years, he points out, <span class="ev" data-q="1">stories were told aloud around a fire, and reading in silence is a much younger habit</span>. He records his own books, and he often changes a sentence afterwards. “<span class="ev" data-q="12">If I cannot say it easily, it is badly written.</span>” His only complaint is about speed. Many apps let people listen at double speed, and <span class="ev" data-q="4">he believes that nobody can enjoy a story in that way</span>.</p>\n'
            '<p><b>E</b> &nbsp;For some people, the question has a simple answer. People who are blind, people with dyslexia and older people with weak eyes have always depended on recorded books. For them, an audiobook is not the easy way. <span class="ev" data-q="13">It is the only way.</span></p>\n'
            '<p><b>F</b> &nbsp;Perhaps the book club asked the wrong question. Listening and reading are different skills, and most of us need both. Emma Fischer has found her own answer. She now buys the paper book of every novel that she loved in the car, and reads it a second time, with a pencil in her hand.</p>',
       qtitle='Questions 1–5', rub='Match each statement with the correct person, A, B or C. You can use a letter more than once.',
       qs='<ul class="notes"><li>A &nbsp;Dr Paul Ritter</li><li>B &nbsp;Ruth Calder</li><li>C &nbsp;James Okello</li></ul>'
          '<p>{1} Stories were heard long before people read them in silence.</p><p>{2} For easy texts, listening and reading give the same result.</p><p>{3} Some parts of writing can only be learned with the eyes.</p><p>{4} Listening too fast spoils a story.</p><p>{5} Readers can return to a difficult part more easily than listeners.</p>'
          '<h3>Questions 6–9</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{6:no} Emma Fischer listens to about forty novels a year.</p>{6:tf}</div><div class="tfq"><p>{7:no} Everybody in Emma’s book club agreed that listening is reading.</p>{7:tf}</div>'
          '<div class="tfq"><p>{8:no} Weak readers in Ruth Calder’s class like listening while they follow the text.</p>{8:tf}</div><div class="tfq"><p>{9:no} James Okello earns more money from audiobooks than from printed books.</p>{9:tf}</div>'
          '<h3>Questions 10–13</h3><p>Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.</p>'
          '<p>In Dr Ritter’s experiment, both groups answered the same {10}.</p><p>In Ruth Calder’s class, children follow the lines of the text with a {11}.</p><p>James Okello changes a sentence if he cannot {12} it easily.</p><p>For blind people, an audiobook is the {13} way to enjoy a book.</p>',
       ans=[['C'], ['A'], ['B'], ['C'], ['A'], ['TRUE'], ['FALSE'], ['TRUE'], ['NOT GIVEN'], ['questions'], ['finger'], ['say'], ['only']],
       ex=['James Okello: stories were told aloud around a fire: <b>C</b>.', 'Dr Ritter: the brain does not care how the words arrive: <b>A</b>.', 'Ruth Calder: Spelling and punctuation cannot be heard: <b>B</b>.', 'James Okello: nobody can enjoy a story in that way: <b>C</b>.',
           'Dr Ritter: they can stop and go back: <b>A</b>.', '“reads” about forty novels a year … She listens to them in the car.', 'one member laughed and said that listening was cheating: trái với đề.', 'weak readers enjoy this.', 'Bài không nói gì về thu nhập của ông.',
           'both groups answered the same <b>questions</b>.', 'follow the lines with a <b>finger</b>.', 'If I cannot <b>say</b> it easily, it is badly written.', 'It is the <b>only</b> way.'],
       post='Do you think that listening to a book is the same as reading it? Give one reason.'),
)
