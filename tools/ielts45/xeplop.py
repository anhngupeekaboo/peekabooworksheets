"""Bài kiểm tra xếp lớp (Placement test) của khóa 2 (IELTS 4.5–5.0) và khóa 3 (IELTS 5.0–5.5): làm TRƯỚC Day 1, khoảng 35 phút.
Mỗi bài có 4 phần: Words and sentences (20 câu), Listening (10 câu, nghe một lần), Reading (10 câu, 12 phút), Writing (một đoạn ngắn, cô chấm).
Chỉ hỏi những gì khóa trước đã dạy (từ, công thức, dạng câu hỏi). Bài nghe, bài đọc và đề viết đều viết mới, không chép sách.
Dựng: python3 tools/ielts45/build.py --khoa 2|3 --xl [--audio]   ->   ielts-<id>-placement/
Hướng dẫn chấm và mức điểm gợi ý nằm trong lesson plan (không nằm trong kho công khai)."""

DALTON = {'kind': 'bar', 'title': 'How people in Dalton travel to work', 'data': [['Car', 38, '🚗'], ['Bus', 27, '🚌'], ['Bicycle', 18, '🚲'], ['On foot', 12, '🚶'], ['Train', 5, '🚆']]}

RULES = 'Work alone. Do not use a dictionary or your notes. Answer every question, then submit.'

TEST = {}

# ------------------------------------------------------------ khóa 2: kiểm tra nội dung của IELTS 4.0–4.5 (Unit 1–4)
TEST[2] = dict(
 title='Placement test', en='Placement test', boo='quiz', unit=('1–4', 'What you need before this course'), mins=[7, 6, 12, 10],
 pages='Do this test before Day 1. It takes 35 minutes. Work alone and do not use a dictionary.',
 path=['Words, sentences and question types from IELTS 4.0–4.5', '20 words and sentences · Listening, 10 questions · Reading, 10 questions · Writing, four sentences about a chart', 'Your teacher looks at your four parts and tells you which course is right for you'],
 cls=[
  {'t': 'page', 'title': 'Placement test – Words and sentences', 'group': 'Vocabulary + Grammar', 'boo': 'spell', 'sub': '20 questions · 7 minutes', 'say': RULES,
   'blocks': [
    {'b': 'set', 'tag': 'Part A', 'title': 'Words · 10 questions', 'r': '✍️ Choose the correct answer, or write ONE word. The first letter is there to help you.', 'qs': [
     ('We live on the ___ of the city, a long way from the centre.', 'outskirts|platform|campus', 'outskirts: vùng ngoại ô, rìa thành phố.'),
     ('The rent is low, so the flat is ___ for students.', 'affordable|crowded|spectacular', 'affordable: giá phải chăng, trả được.'),
     ('The buses here are always on time. They are very ___.', 'reliable|lonely|lazy', 'reliable: đáng tin cậy, đúng giờ.'),
     ('My father has a long [[commute]]: he travels for two hours to work every day. (c…)', 'commute: quãng đường đi làm hằng ngày.'),
     ('I have two ___: one brother and one sister.', 'siblings|strangers|passengers', 'sibling: anh chị em ruột.'),
     ('When my parents are at work, my grandmother ___ me.', 'looks after|sets off|takes off', 'look after: chăm sóc.'),
     ('The telephone was an important [[invention]] of the 19th century. (i…)', 'invention: phát minh.'),
     ('This battery is dead. I need to ___ it with a new one.', 'replace|depend|reduce', 'replace A with B: thay A bằng B.'),
     ('There were too many people on the train. It was very [[crowded]]. (c…)', 'crowded: đông đúc.'),
     ('There was a long ___ at the airport: our flight left three hours late.', 'delay|fare|crew', 'delay: sự chậm trễ.')]},
    {'b': 'set', 'tag': 'Part B', 'title': 'Sentences for Writing · 10 questions', 'r': '✍️ Choose the correct answer, write ONE word, or put the words in the correct order.', 'qs': [
     ('The bar chart [[illustrates|shows]] the percentage of students who walk to school. (i…)', 'Mở bài Task 1: The bar chart illustrates + danh từ.'),
     ('___, walking is the most popular way to travel, while the train is the least popular.', 'Overall|Looking first|In conclusion', 'Câu ý chung (overview) mở bằng Overall.'),
     ('Cars ___ 40% of all journeys.', 'account for|accounts for|are account for', 'Cars là số nhiều: account for + số phần trăm.'),
     ('The figure for buses is 25%, [[compared]] with 10% for trains. (c…)', 'compared with: so với.'),
     ('The bus fare is £2, ___ the train fare is £5.', 'while|because|so', 'while nối hai số liệu trái ngược trong một câu.'),
     ('The journey by bus takes 40 minutes and the journey by train takes 20 minutes. The bus journey is [[twice]] as long as the train journey. (t…)', 'twice as + tính từ + as: gấp đôi.'),
     ('___ the flat is small, I like it very much.', 'Although|Because|If', 'Hai ý trái ngược: Although + S + V, S + V.'),
     ('I completely [[agree]] that cars should not enter the city centre. I think it is a very good idea. (a…)', 'I completely agree that + S + V: tôi hoàn toàn đồng ý rằng.'),
     ('People can save money ___ repairing old things.', 'by|for|with', 'by + V-ing: bằng cách.'),
     ('~In conclusion, I believe that small towns are better for children.', 'Kết bài: In conclusion, I believe that + ý kiến.')]}]},
  {'t': 'listen', 'once': True, 'group': 'Listening', 'title': 'Placement test – Listening', 'sub': 'Form completion, Multiple choice · 10 questions · listen once', 'say': 'Read the questions for 30 seconds. Then listen once only, like in the real test.',
   'rub': 'Questions 1–6: complete the form. Write ONE WORD AND/OR A NUMBER for each answer. Questions 7–10: choose the correct letter, A, B or C.',
   'form': '<h3>Questions 1–6</h3><h3>Bramley Driving School – New student</h3><table class="form"><tbody>\n'
           '<tr><th>Surname</th><td>{1}</td></tr><tr><th>Age</th><td>{2}</td></tr><tr><th>Phone number</th><td>{3}</td></tr><tr><th>Address</th><td>14 {4} Road</td></tr>\n'
           '<tr><th>First lesson: day</th><td>{5}</td></tr><tr><th>First lesson: time</th><td>{6} p.m.</td></tr></tbody></table>'
           '<h3>Questions 7–10</h3>'
           '<div class="tfq mc"><p>{7:no} How much will Daniel pay for each lesson?</p><p>A. £24<br>B. £28<br>C. £30</p>{7:abc}</div>'
           '<div class="tfq mc"><p>{8:no} Where does the first lesson start?</p><p>A. outside Daniel’s house<br>B. at the bus station<br>C. at the office of the school</p>{8:abc}</div>'
           '<div class="tfq mc"><p>{9:no} What must Daniel bring to the first lesson?</p><p>A. a photo<br>B. his ID card<br>C. his glasses</p>{9:abc}</div>'
           '<div class="tfq mc"><p>{10:no} Why does Daniel want to learn to drive now?</p><p>A. He needs to drive to his new job.<br>B. He wants to visit his parents more often.<br>C. His brother has given him a car.</p>{10:abc}</div>',
   'ans': [['Penwick'], ['19', 'nineteen'], ['07725 480 916', '07725480916', '07725 480916'], ['Orchard'], ['Thursday'], ['5.15', '5:15'], ['A'], ['C'], ['B'], ['A']],
   'ex': ['Đánh vần P-E-N-W-I-C-K.', 'I’m <b>nineteen</b>. Mười bảy là tuổi anh trai bắt đầu học.', 'oh = 0, double seven = 77.', 'Đánh vần O-R-C-H-A-R-D.', 'Thứ ba Daniel đi làm, nên chọn <b>Thursday</b>.', 'Thứ năm không còn giờ 4.30, thầy rảnh lúc a quarter past five = <b>5.15</b>.',
          'Một buổi lẻ 30 bảng, mười buổi 28 bảng mỗi buổi, giá sinh viên là <b>24</b> bảng mỗi buổi.', 'Từ buổi thứ hai thầy mới đón ở nhà. Buổi đầu phải đến <b>văn phòng</b> để ký giấy.', 'Trường tự chụp ảnh. Chỉ cần mang <b>ID card</b>. Kính chỉ dùng khi đọc.', 'Tháng ba Daniel bắt đầu việc mới và không có xe buýt tới nhà máy.'],
   'audio': [['Anna', 'Good afternoon, Bramley Driving School. Anna speaking.'],
             ['Daniel', 'Hello. I’d like to book some driving lessons, please. I’m a complete beginner.'],
             ['Anna', 'No problem. Let me take a few details first. What’s your surname?'],
             ['Daniel', 'It’s Penwick. That’s P, E, N, W, I, C, K.'],
             ['Anna', 'Thank you. And how old are you, Mr Penwick?'],
             ['Daniel', 'I’m nineteen. My brother started at seventeen, but I never had the time.'],
             ['Anna', 'That’s fine. Can I have a phone number, please?'],
             ['Daniel', 'Yes. It’s oh, double seven, two, five. Four, eight, oh. Nine, one, six.'],
             ['Anna', 'Thank you. And your address?'],
             ['Daniel', 'Fourteen Orchard Road. Orchard is O, R, C, H, A, R, D.'],
             ['Anna', 'Good. Now, when would you like your first lesson? We have a place on Tuesday at half past four.'],
             ['Daniel', 'I work on Tuesdays, I’m afraid. Is there anything on Thursday?'],
             ['Anna', 'Let me look. Yes, Thursday is possible, but not at half past four. The teacher is free at a quarter past five.'],
             ['Daniel', 'A quarter past five on Thursday is perfect.'],
             ['Anna', 'Lovely. I’ll write that down.'],
             ['Daniel', 'How much are the lessons?'],
             ['Anna', 'One lesson is thirty pounds. If you book ten lessons together, each one is twenty-eight pounds. Are you a student?'],
             ['Daniel', 'Yes, I study at the college in the evenings.'],
             ['Anna', 'Then you pay the student price for ten lessons, which is twenty-four pounds each.'],
             ['Daniel', 'Great. I’ll take the ten lessons. Can the teacher pick me up outside my house?'],
             ['Anna', 'From the second lesson, yes. But for the first one, please come to our office, because you need to sign some papers. We’re next to the bus station.'],
             ['Daniel', 'OK. Do I need to bring a photo?'],
             ['Anna', 'No, we take a photo here. Just bring your ID card. Do you wear glasses?'],
             ['Daniel', 'Only for reading, not for driving.'],
             ['Anna', 'Then you don’t need them. Can I ask why you want to learn now?'],
             ['Daniel', 'I start a new job in March, and there is no bus to the factory. My parents live near me, so I don’t need a car to see them.'],
             ['Anna', 'That’s a good reason. See you on Thursday, Mr Penwick.'],
             ['Daniel', 'Thank you. Goodbye.']],
   'post': 'Check your spelling and your numbers before you go to the next part.'},
  {'t': 'read', 'timer': 12, 'group': 'Reading', 'title': 'Placement test – Reading', 'sub': 'Note completion, True / False / Not Given · 10 questions · 12 minutes', 'say': 'One passage, 10 questions, 12 minutes. Start the clock and work alone.',
   'ptitle': 'The trolley that nobody wanted',
   'text': '<p>Today, almost every supermarket in the world has shopping trolleys. <span class="ev" data-q="1">However, when the first trolleys appeared in 1937, customers did not want to touch them.</span></p>\n'
           '<p>The inventor was Sylvan Goldman, who owned a group of supermarkets in Oklahoma City in the United States. Goldman noticed a problem in his stores. <span class="ev" data-q="2">Customers carried a small basket, and they stopped shopping when the basket became too heavy.</span> Goldman wanted them to buy more, so he needed a way to make shopping easier.</p>\n'
           '<p><span class="ev" data-q="3">One evening in his office, he looked at a wooden folding chair and had an idea.</span> What if he put a basket on the seat and wheels on the legs? <span class="ev" data-q="6">With a mechanic called Fred Young</span>, he then designed <span class="ev" data-q="4">a metal frame that carried two baskets, one above the other</span>. <span class="ev" data-q="5">When the store closed, the frames could be folded and stored in a small space.</span></p>\n'
           '<p>Goldman put his new trolleys near the entrance of the store and waited. <span class="ev" data-q="7">Nothing happened.</span> <span class="ev" data-q="8">Young men thought that a trolley made them look weak.</span> Many women said that it reminded them of pushing a baby around, and they did not want to do that in a shop too. Older customers did not want other people to think that they needed help.</p>\n'
           '<p>Goldman did not give up. He paid several men and women of different ages to walk around the store all day and fill their trolleys. He also asked a friendly woman to stand at the entrance and offer a trolley to every customer. When shoppers saw other people with trolleys, they decided to try one too. Within a few weeks, the trolleys were popular in all his stores.</p>\n'
           '<p>Other supermarkets soon wanted them, and Goldman started a company to produce them. The invention made him a very rich man. <span class="ev" data-q="10">The design has changed since then: a modern trolley has one large basket and a seat for a child.</span> The idea, however, is the same. When carrying is easy, people buy more.</p>',
   'qtitle': 'Questions 1–5', 'rub': 'Complete the notes. Choose ONE WORD OR A NUMBER from the passage for each answer.',
   'qs': '<div class="notes"><h3>The first shopping trolley</h3><ul><li>first used in the year {1}</li><li>the problem: customers stopped shopping when their basket was too {2}</li><li>the idea came from a folding {3}</li><li>the first design: a metal frame with {4} baskets</li><li>at night: the frames were folded and kept in a small {5}</li></ul></div>'
         '<h3>Questions 6–10</h3><p>Do the statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
         '<div class="tfq"><p>{6:no} Goldman designed the metal frame without any help.</p>{6:tf}</div>'
         '<div class="tfq"><p>{7:no} Customers started to use the trolleys on the first day.</p>{7:tf}</div>'
         '<div class="tfq"><p>{8:no} Young men worried about how they looked with a trolley.</p>{8:tf}</div>'
         '<div class="tfq"><p>{9:no} The people who Goldman paid were members of his family.</p>{9:tf}</div>'
         '<div class="tfq"><p>{10:no} Modern trolleys look different from the first ones.</p>{10:tf}</div>',
   'ans': [['1937'], ['heavy'], ['chair'], ['two', '2'], ['space'], ['FALSE'], ['FALSE'], ['TRUE'], ['NOT GIVEN'], ['TRUE']],
   'ex': ['the first trolleys appeared in <b>1937</b>.', 'they stopped shopping when the basket became too <b>heavy</b>.', 'he looked at a wooden folding <b>chair</b> and had an idea.', 'a metal frame that carried <b>two</b> baskets.', 'folded and stored in a small <b>space</b>.',
          'Ông thiết kế cùng một người thợ máy tên Fred Young: trái với đề.', '<b>Nothing happened</b>: lúc đầu không ai dùng.', 'Young men thought that a trolley made them look weak.', 'Bài chỉ nói ông thuê nhiều người ở các độ tuổi khác nhau, không nói họ là người nhà.', 'The design has changed: một giỏ lớn và ghế cho trẻ em.'],
   'post': 'Which question type was harder for you: the notes or True / False / Not Given?'},
  {'t': 'page', 'title': 'Placement test – Writing', 'group': 'Writing Task 1', 'boo': 'write', 'sub': 'Four sentences about a chart · 10 minutes · at least 50 words', 'say': 'No help in this part. Your teacher will read your answer and mark it.',
   'blocks': [{'b': 'write', 'tag': 'Writing', 'title': 'Four sentences about a bar chart', 'chart': DALTON, 'min': 50,
               'task': '<p><b>The bar chart shows how people in the town of Dalton travel to work.</b></p><p>Write <b>four sentences</b> about the chart:</p><ul><li>one sentence that says what the chart shows, in your own words</li><li>one sentence about the main point of the chart</li><li>two sentences that compare numbers from the chart</li></ul><p>Write at least <b>50 words</b>. You have 10 minutes.</p>',
               'check': ['I wrote four full sentences', 'Every number is the same as on the chart', 'I checked the <b>s</b> on my verbs', 'I checked my spelling'],
               'model': ''}]}])

# ------------------------------------------------------------ khóa 3: kiểm tra nội dung của IELTS 4.5–5.0 (Unit 5–8)
TEST[3] = dict(
 title='Placement test', en='Placement test', boo='quiz', unit=('5–8', 'What you need before this course'), mins=[7, 6, 12, 10],
 pages='Do this test before Day 1. It takes 35 minutes. Work alone and do not use a dictionary.',
 path=['Words, sentences and question types from IELTS 4.5–5.0', '20 words and sentences · Listening, 10 questions · Reading, 10 questions · Writing, one paragraph', 'Your teacher looks at your four parts and tells you which course is right for you'],
 cls=[
  {'t': 'page', 'title': 'Placement test – Words and sentences', 'group': 'Vocabulary + Grammar', 'boo': 'spell', 'sub': '20 questions · 7 minutes', 'say': RULES,
   'blocks': [
    {'b': 'set', 'tag': 'Part A', 'title': 'Words · 10 questions', 'r': '✍️ Choose the correct answer, or write ONE word. The first letter is there to help you.', 'qs': [
     ('Only a few hundred of these birds are left. They are an ___ species.', 'endangered|intelligent|unforgettable', 'endangered: có nguy cơ tuyệt chủng.'),
     ('The forest is the natural [[habitat]] of these monkeys: they live and find their food there. (h…)', 'habitat: môi trường sống tự nhiên.'),
     ('Camels can ___ for many days without water.', 'survive|migrate|breed', 'survive: sống sót, tồn tại.'),
     ('I felt ___ when I forgot my teacher’s name in front of the class. My face went red.', 'embarrassed|generous|cheerful', 'embarrassed: ngượng, xấu hổ.'),
     ('The exercise was hard, but she did not give [[up]]. She tried again and again.', 'give up: bỏ cuộc.'),
     ('If you make an effort every day, you can [[achieve]] your goal. (a…)', 'achieve a goal: đạt được mục tiêu.'),
     ('I did not buy the novel. I ___ it from the library for two weeks.', 'borrowed|published|recommended', 'borrow: mượn.'),
     ('The [[deadline]] for the assignment is Friday. You cannot hand it in after that day. (d…)', 'deadline: hạn chót.'),
     ('The old town is a popular tourist ___: millions of people travel there every year.', 'destination|souvenir|tradition', 'destination: điểm đến.'),
     ('We waited in a long ___ for an hour to buy tickets for the tower.', 'queue|coast|view', 'queue: hàng người xếp hàng.')]},
    {'b': 'set', 'tag': 'Part B', 'title': 'Sentences for Writing · 10 questions', 'r': '✍️ Choose the correct answer, write ONE word, or put the words in the correct order.', 'qs': [
     ('The number of visitors ___ from 2,000 to 5,000 between 2015 and 2020.', 'rose|raised|was risen', 'rise (rose): tự tăng, không có tân ngữ. raise cần tân ngữ.'),
     ('The number of tigers fell sharply. = There was a sharp [[fall|decrease|drop|decline]] in the number of tigers.', 'There was a + tính từ + danh từ: a sharp fall / decrease / drop / decline.'),
     ('Sales fell ___ 10%, from 50% to 40%.', 'by|to|at', 'by + mức chênh lệch. to + con số cuối.'),
     ('The number of readers did not change. It remained [[stable]] at 300 for three years. (s…)', 'remain stable: giữ nguyên, ổn định.'),
     ('First, the tea leaves ___ by hand.', 'are picked|is picked|are pick', 'Bị động hiện tại: leaves là số nhiều nên are + V3.'),
     ('[[Once]] the leaves are dry, they are packed into boxes. (O…)', 'Once + mệnh đề: ngay khi.'),
     ('If people read every day, they ___ their vocabulary.', 'will improve|improved|improving', 'If + hiện tại đơn, will + V.'),
     ('The film was so boring ___ I fell asleep.', 'that|than|what', 'so + tính từ + that + kết quả.'),
     ('There are many websites [[which|that]] sell cheap flights.', 'which / that + động từ: mệnh đề quan hệ chỉ vật.'),
     ('~On the other hand, tourism can damage ancient monuments.', 'On the other hand, + ý trái ngược.')]}]},
  {'t': 'listen', 'once': True, 'group': 'Listening', 'title': 'Placement test – Listening', 'sub': 'Multiple choice, Note completion · 10 questions · listen once', 'say': 'Read the questions for 30 seconds. Then listen once only, like in the real test.',
   'rub': 'Questions 1–5: choose the correct letter, A, B or C. Questions 6–10: complete the notes. Write ONE WORD OR A NUMBER for each answer.',
   'form': '<h3>Questions 1–5</h3>'
           '<div class="tfq mc"><p>{1:no} The boats are quiet because they</p><p>A. are moved by hand.<br>B. have electric engines.<br>C. are very small.</p>{1:abc}</div>'
           '<div class="tfq mc"><p>{2:no} Why do fireflies flash their lights?</p><p>A. to find a partner<br>B. to keep warm<br>C. to frighten birds</p>{2:abc}</div>'
           '<div class="tfq mc"><p>{3:no} On the boat, visitors must not</p><p>A. talk.<br>B. take photos.<br>C. use a flash.</p>{3:abc}</div>'
           '<div class="tfq mc"><p>{4:no} Compared with twenty years ago, the number of fireflies on the river is now</p><p>A. about the same.<br>B. about half.<br>C. about double.</p>{4:abc}</div>'
           '<div class="tfq mc"><p>{5:no} Some of the ticket money is used to</p><p>A. plant trees.<br>B. buy new boats.<br>C. build a road.</p>{5:abc}</div>'
           '<h3>Questions 6–10</h3><div class="notes"><h3>Corran River firefly tour</h3><ul><li>the trip takes {6} minutes</li><li>each boat carries {7} passengers</li><li>wear a {8}</li><li>the best month to visit: {9}</li><li>after the trip: free {10} at the café</li></ul></div>',
   'ans': [['B'], ['A'], ['C'], ['B'], ['A'], ['45', 'forty-five', 'forty five'], ['6', 'six'], ['jacket'], ['July'], ['tea']],
   'ex': ['Nhiều khách nghĩ thuyền được chèo tay, nhưng thật ra thuyền có <b>electric engines</b>.', 'Không phải để giữ ấm hay dọa chim: con đực nháy sáng để <b>thu hút con cái</b>.', 'Được nói nhỏ và chụp ảnh, nhưng phải <b>tắt flash</b>.', 'Hai mươi năm trước số đom đóm nhiều gấp đôi bây giờ, tức là nay còn <b>khoảng một nửa</b>.', 'Phần còn lại của tiền vé dùng để <b>trồng cây</b> dọc sông. Thuyền mới hai năm tuổi nên không cần mua.',
          'The trip takes <b>forty-five</b> minutes.', 'Each boat carries <b>six</b> passengers.', 'Trời lạnh trên mặt nước nên mặc <b>jacket</b>. Không cần mũ hay ô.', 'Tháng tốt nhất là <b>July</b>. Tháng mười hai đông khách nhưng hay mưa.', 'Mỗi khách có một tách <b>tea</b> nóng miễn phí. Mì và cơm thì phải mua.'],
   'audio': [['Rosa', 'Good evening, everyone, and welcome to the Corran River firefly tour. My name is Rosa, and I’m your guide tonight.'],
             ['Rosa', 'Before we get into the boats, let me tell you about what you are going to see.'],
             ['Rosa', 'First, you will notice that our boats are very quiet. Some visitors think that we move them by hand, but in fact they have small electric engines. Engines that burn fuel are not allowed on this part of the river.'],
             ['Rosa', 'The fireflies live in the trees along the river. Thousands of them sit in one tree and flash their lights together. People often ask me why. Is it to keep warm? Is it to frighten birds? No. The males flash their lights to attract a female.'],
             ['Rosa', 'On the boat, you can talk quietly, and you can take photos. But please turn off the flash on your phone or camera. A sudden bright light confuses the insects, and they stop flashing for several minutes.'],
             ['Rosa', 'I’m sorry to say that these insects are in danger. Twenty years ago, there were about twice as many fireflies on this river as there are today. The main cause is the light from new houses and roads.'],
             ['Rosa', 'So where does your ticket money go? Part of it pays the boatmen, who all come from this village. The rest is used to plant young trees along the river, because the fireflies need them. We don’t need new boats. These ones are only two years old.'],
             ['Rosa', 'Now, some practical information. The trip takes forty-five minutes, so we will be back at about a quarter past eight.'],
             ['Rosa', 'Each boat carries six passengers. If your family is bigger than that, please make two groups.'],
             ['Rosa', 'It can be cold on the water at night, so please wear a jacket. You don’t need a hat or an umbrella. There is no rain tonight.'],
             ['Rosa', 'If you want to come again, the best month is July, when the nights are dry and very dark. A lot of tourists come in December, but it often rains then.'],
             ['Rosa', 'After the trip, please come to the café next to the car park. There is a cup of hot tea for every passenger, and it is free. The café also sells noodles and rice, if you are hungry.'],
             ['Rosa', 'Right. Please follow me to the boats, and mind your step.']],
   'post': 'Check your spelling and your numbers before you go to the next part.'},
  {'t': 'read', 'timer': 12, 'group': 'Reading', 'title': 'Placement test – Reading', 'sub': 'Matching headings, Summary completion · 10 questions · 12 minutes', 'say': 'One passage, 10 questions, 12 minutes. Start the clock and work alone.',
   'ptitle': 'The puppets that dance on water',
   'text': '<p><b>A</b> &nbsp;About a thousand years ago, farmers in the villages of the Red River Delta in northern Vietnam had the same problem every year. When the heavy rain came, their rice fields disappeared under water. <span class="ev" data-q="1">Instead of waiting for the water to go down, they decided to use it.</span> They built a simple stage in a pond or a flooded field and gave shows with wooden puppets. <span class="ev" data-q="6">The shows were a way to celebrate the end of the harvest.</span></p>\n'
           '<p><b>B</b> &nbsp;<span class="ev" data-q="2">A water puppet has a hard life, so it must be made with care.</span> <span class="ev" data-q="7">It is cut from the wood of the fig tree, which is light and easy to shape.</span> Then it is painted several times with a thick paint that protects it from the water. A large puppet can weigh up to fifteen kilos. Even with good paint, a puppet that works every day lasts only a few months.</p>\n'
           '<p><b>C</b> &nbsp;During a show, the audience sees dragons, fishermen and buffaloes that move across the water, but it does not see any people. <span class="ev" data-q="8">The puppeteers stand behind a bamboo screen, in water up to their waists.</span> <span class="ev" data-q="9">They move the puppets with long poles and strings</span>, <span class="ev" data-q="3">which are hidden under the surface</span>. The water is dark, so nobody can see how it is done.</p>\n'
           '<p><b>D</b> &nbsp;<span class="ev" data-q="4">For centuries, each village kept its techniques secret.</span> <span class="ev" data-q="10">A father taught them only to his sons.</span> He did not teach his daughters, because a daughter might marry a man from another village and take the secrets with her. Today, anybody can learn the skill at a theatre school, but it takes at least three years.</p>\n'
           '<p><b>E</b> &nbsp;<span class="ev" data-q="5">Water puppets have now left the village pond.</span> The best-known theatre, in the centre of Hanoi, gives several shows a day, and its seats are filled with visitors from all over the world. Some people say that the shows have become too short for tourists. However, the money from the tickets gives young puppeteers a job, and it keeps an old tradition alive.</p>',
   'qtitle': 'Questions 1–5', 'rub': 'The passage has five paragraphs, A–E. Choose the correct heading for each paragraph from the list. There are two headings that you do not need.',
   'qs': '<ul class="notes"><li>i. &nbsp;A skill that stayed in the family</li><li>ii. &nbsp;Stories that children love</li><li>iii. &nbsp;What the audience cannot see</li><li>iv. &nbsp;From the village to the city theatre</li><li>v. &nbsp;How farmers used a problem</li><li>vi. &nbsp;The high price of a ticket</li><li>vii. &nbsp;Wood that must live in water</li></ul>'
         '<p>Paragraph A {1}</p><p>Paragraph B {2}</p><p>Paragraph C {3}</p><p>Paragraph D {4}</p><p>Paragraph E {5}</p>'
         '<h3>Questions 6–10</h3><p>Complete the summary. Choose ONE WORD ONLY from the passage for each answer.</p>'
         '<div class="notes"><p>Water puppet shows began in northern Vietnam, where farmers gave them at the end of the {6}. The puppets are made of wood from the {7} tree. During a show, the puppeteers stand in the water behind a {8} made of bamboo. They control the puppets with poles and {9}. In the past, a father taught the techniques only to his {10}.</p></div>',
   'ans': [['v'], ['vii'], ['iii'], ['i'], ['iv'], ['harvest'], ['fig'], ['screen'], ['strings'], ['sons']],
   'ex': ['Nông dân không chờ nước rút mà <b>dùng luôn</b> ruộng ngập làm sân khấu.', 'Cả đoạn nói về gỗ, sơn và tuổi thọ của con rối trong nước.', 'Khán giả không thấy người điều khiển, sào và dây đều <b>nằm dưới mặt nước</b>.', 'Kỹ thuật là bí mật, cha chỉ dạy cho con trai.', 'Múa rối đã rời ao làng để vào nhà hát giữa Hà Nội.',
          'to celebrate the end of the <b>harvest</b>.', 'the wood of the <b>fig</b> tree.', 'behind a bamboo <b>screen</b>.', 'with long poles and <b>strings</b>.', 'A father taught them only to his <b>sons</b>.'],
   'post': 'Which question type was harder for you: the headings or the summary?'},
  {'t': 'page', 'title': 'Placement test – Writing', 'group': 'Writing Task 2', 'boo': 'write', 'sub': 'One body paragraph · 10 minutes · at least 60 words', 'say': 'No help in this part. Your teacher will read your answer and mark it.',
   'blocks': [{'b': 'write', 'tag': 'Writing', 'title': 'One body paragraph', 'min': 60,
               'task': '<p><b>Many children today do not read books in their free time. What is the best way to encourage children to read more?</b></p><p>Write <b>one body paragraph</b>:</p><ul><li>give one way</li><li>explain why it works</li><li>give an example and say what the result is</li></ul><p>Write at least <b>60 words</b>. You have 10 minutes. Do not write an introduction or a conclusion.</p>',
               'check': ['My first sentence gives one clear way', 'I explained why it works', 'I gave an example and a result', 'I checked my verbs and my spelling'],
               'model': ''}]}])
