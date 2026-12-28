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
