"""Day mới của khóa IELTS 5.0–5.5 (Unit 9–12): 4 buổi luyện đề (p9–p12) và 2 buổi chữa bài thi (c5, c6).
Nội dung viết mới hoàn toàn. Không có từ mới, không có công thức mới: chỉ dùng từ, dạng câu hỏi và công thức đã học tới buổi đó.
t='warm': thẻ ôn các từ đã học (bakhoa lấy nghĩa và tiếng từ trang flashcard gốc) · 'from': dùng lại bài của đề thi thử để chữa, lấy nguyên văn từ đề."""
FOG = {'kind': 'multi', 'charts': [
  {'kind': 'flow', 'title': 'Diagram 1: Water from fog', 'steps': [('🥅', 'put up large nets on a hill'), ('🌫️', 'the wind pushes the fog through the nets'), ('💧', 'small drops of water collect on the net'), ('🪣', 'the drops run down into a tank'), ('🏡', 'take the water to the village through a pipe')]},
  {'kind': 'flow', 'title': 'Diagram 2: Water from the sea', 'steps': [('🌊', 'pump sea water into a factory'), ('🏖️', 'filter it to remove sand and plants'), ('⚙️', 'push the water through a very thin filter at high pressure: the salt stays behind'), ('🧪', 'add minerals to improve the taste'), ('🛢️', 'store the water in large tanks'), ('🏙️', 'pump it to the city')]}]}
HYD = {'kind': 'flow', 'title': 'How electricity is produced from river water', 'steps': [('🧱', 'build a dam across a river'), ('🌊', 'store the water in a large lake behind the dam'), ('🚪', 'open the gates'), ('⬇️', 'the water flows down through a wide pipe'),
       ('⚙️', 'the water turns a turbine (a large wheel)'), ('⚡', 'the turbine drives a generator: electricity is produced'), ('🗼', 'send the electricity through cables to towns'), ('🏞️', 'return the water to the river')]}

MAR = {'kind': 'multi', 'charts': [{'kind': 'gbar', 'unit': '', 'title': 'Chart 1: Newcomers to the city of Marlow (thousands)', 'x': [2010, 2015, 2020, 2025], 'series': [['From other cities', [12, 14, 15, 16]], ['From abroad', [4, 7, 12, 20]]]},
       {'kind': 'gbar', 'unit': '%', 'title': 'Chart 2: Main reason for moving to Marlow, 2025 (%)', 'x': ['Work', 'Study', 'Family', 'Climate'], 'series': [['From other cities', [45, 15, 30, 10]], ['From abroad', [35, 40, 20, 5]]]}]}   # hai biểu đồ của bài viết trên lớp Unit 11
LAN = {'kind': 'multi', 'charts': [{'kind': 'gbar', 'unit': '', 'title': 'Chart 1: Adults who learned a language in Welford', 'x': [2010, 2015, 2020, 2025], 'series': [['In a classroom', [900, 1000, 800, 600]], ['Online', [100, 300, 900, 1800]]]},
       {'kind': 'gbar', 'unit': '%', 'title': 'Chart 2: Main reason for learning a language, 2025 (%)', 'x': ['Work', 'Travel', 'Family', 'Fun'], 'series': [['In a classroom', [20, 25, 15, 40]], ['Online', [45, 30, 15, 10]]]}]}
S40 = [('Listening', 'correct answers out of 40'), ('Reading', 'correct answers out of 40'), ('Writing', 'band from your teacher'), ('Speaking', 'band from your teacher')]
NEW = {}
# ============================================================ p9 · Day 5 · luyện đề Unit 9
NEW['p9'] = dict(
 title='Unit 9 Test practice', en='Unit 9 Test practice', boo='quiz', unit=(9, 'Every drop counts'), mins=[6, 20, 24, 20, 20],
 pages='Test practice with the words, question types and formulas of Unit 9 · no new words · bring your report about water from fog and from the sea',
 path=['The words of Unit 9 · flow-charts · matching headings · sentence completion · Formulas 1–12',
       'One Listening part · one Reading passage in 20 minutes · a better body paragraph · Speaking Parts 1, 2 and 3 in pairs',
       'Unit 9 Challenge: a new process and a full report in 20 minutes'],
 book='Finish the pages of WB Unit 9 that you have not done yet', app='Speaking app: Part 2, a time when there was no water or no electricity at home',
 cls=[
  dict(t='warm', title='Warm-up – Words for today’s test', sub='10 words of Unit 9 that you will meet in today’s test', say='No new words today! Say each word before you turn the card over.',
       words=['pump', 'filter', 'remove', 'tank', 'evaporate', 'fresh', 'well', 'dig', 'bucket', 'supply']),
  dict(t='listen', once=True, group='Listening', title='Listening – Behind the scenes at the swimming pool', sub='Test practice · Multiple choice, Flow-chart completion · 10 questions · listen once',
       say='This is like Part 2 of the test: the manager of a swimming pool talks to a group of students. Read the questions for 30 seconds, then listen once.',
       rub='Questions 1–5: choose the correct letter, A, B or C. Questions 6–10: complete the flow-chart. Write ONE WORD ONLY for each answer.',
       pre=[['Question 1 – you will hear two numbers: one for this pool and one for an Olympic pool. Which one do you need?', ['the number for this pool', 'the bigger number', 'the first number'], 0, 'Câu hỏi hỏi về hồ bơi này.'],
            ['Question 5 – “We used to heat the water with gas.” Is gas the answer?', ['Yes.', 'No. Listen for what they use now.', 'Perhaps.'], 1, 'used to: chuyện ngày trước. Đáp án là cách hiện nay.'],
            ['A flow-chart shows the steps …', ['in the order in which they happen', 'in alphabetical order', 'in no order'], 0, 'Các bước theo đúng thứ tự xảy ra.']],
       form='<h3>Questions 1–5</h3><div class="tfq mc"><p>{1:no} How much water does the main pool hold?</p><p>A. 50,000 litres<br>B. 500,000 litres<br>C. 2.5 million litres</p>{1:abc}</div>'
            '<div class="tfq mc"><p>{2:no} How often is the pool emptied?</p><p>A. once a year<br>B. every week<br>C. every day</p>{2:abc}</div>'
            '<div class="tfq mc"><p>{3:no} What is the biggest problem for the water?</p><p>A. sun cream<br>B. hair<br>C. leaves</p>{3:abc}</div>'
            '<div class="tfq mc"><p>{4:no} What is the temperature of the main pool?</p><p>A. 26 degrees<br>B. 28 degrees<br>C. 32 degrees</p>{4:abc}</div>'
            '<div class="tfq mc"><p>{5:no} Where does most of the heat for the pool come from today?</p><p>A. gas<br>B. the sun<br>C. the ice rink next door</p>{5:abc}</div>'
            '<h3>Questions 6–10</h3><div class="flow"><div>The water leaves the pool through openings in the {6}.</div><div>A basket removes {7} and other large things.</div><div>The water is pumped through a tank that is full of {8}.</div>'
            '<div>The water is heated, and a little {9} is added to kill germs.</div><div>The clean water returns to the pool through the {10}.</div></div>',
       ans=[['B'], ['A'], ['A'], ['B'], ['C'], ['floor'], ['hair'], ['sand'], ['chlorine'], ['walls', 'wall']],
       ex=['it holds <b>500,000</b> litres. Hai triệu rưỡi lít là hồ Olympic.', 'we only empty it <b>once a year</b>, in August.', 'The real problem is <b>sun cream</b>. Tóc thì dễ lọc, còn lá cây thì không có trong nhà.', 'The main pool is <b>28</b> degrees. 32 là hồ trẻ em, 26 là mong muốn của người bơi thể thao.',
           'most of our heat has come from the <b>ice rink</b> next door. Gas là cách cũ.', 'through openings in the <b>floor</b>.', 'a basket, which removes <b>hair</b> and other large things.', 'It’s a tank full of <b>sand</b>, không phải giấy.', 'a small amount of <b>chlorine</b> is added to kill germs.',
           'the water returns to the pool through the <b>walls</b>.'],
       audio=[['Woman', 'Good morning, and welcome to the Northgate Pool. My name’s Helga, and I’m the manager. You’ve all swum here, but today you’ll see what happens behind the scenes.'],
              ['Woman', 'Let’s start with some numbers. An Olympic pool holds two and a half million litres of water. Ours is smaller. It’s 25 metres long, and it holds 500,000 litres.'],
              ['Woman', 'Many people think that we empty the pool every week. In fact, we only empty it once a year, in August, for repairs. The rest of the time, the same water goes round and round. We only add some fresh water every day, because a little evaporates.'],
              ['Woman', 'What makes the water dirty? Hair is easy to remove, and we don’t get leaves in an indoor pool. The real problem is sun cream. It makes the water cloudy. So please, take a shower before you swim.'],
              ['Woman', 'The main pool is 28 degrees. The children’s pool is warmer, at 32. Serious swimmers would like 26, but then the families complain.'],
              ['Woman', 'Heating so much water is expensive. We used to heat it with gas. Since 2021, however, most of our heat has come from the ice rink next door. The machines that freeze the ice produce a lot of heat, and a pipe brings it to us.'],
              ['Woman', 'Now, let me explain how the water is cleaned. First, it leaves the pool through openings in the floor. You can see them at the deep end. Next, it passes a basket, which removes hair and other large things.'],
              ['Woman', 'After that, the water is pumped through a large filter. It isn’t made of paper, as many people think. It’s a tank full of sand, and the dirt stays between the grains.'],
              ['Woman', 'The water is then heated, and a small amount of chlorine is added to kill germs. Finally, the water returns to the pool through the walls, just below the surface. The whole journey takes about four hours.'],
              ['Woman', 'Right. Put on these blue shoes, please, and follow me to the pump room.']],
       post='Were you surprised by anything that the manager said? Tell your partner.'),
  dict(t='read', timer=20, group='Reading', title='Reading – The rivers that run under the desert', sub='Test practice · Matching headings, Sentence completion, True / False / Not Given · 13 questions · 20 minutes',
       say='One passage, 13 questions, 20 minutes, like in the test. Read the list of headings first, then read one paragraph at a time.',
       pre=[['A heading matches …', ['one word in the paragraph', 'the main idea of the whole paragraph', 'the first sentence only'], 1, 'Tiêu đề nêu ý chính của cả đoạn.'],
            ['There are seven headings and five paragraphs. So …', ['two headings are not needed', 'two paragraphs have two headings', 'the task is wrong'], 0, 'Luôn có tiêu đề thừa.'],
            ['“ONE WORD OR A NUMBER”: which answer is wrong?', ['33', 'leather buckets', 'bowl'], 1, 'leather buckets là hai từ.']],
       ptitle='The rivers that run under the desert',
       text='<p><b>A</b> &nbsp;<span class="ev" data-q="1">From the air, the deserts of central Iran show a strange pattern: long lines of small holes that run from the mountains to the villages.</span> Each hole is the top of a well, and the wells are connected by a tunnel deep under the ground. The system is called a qanat, and <span class="ev" data-q="10">it has supplied towns and farms with fresh water for about 3,000 years</span>.</p>\n'
            '<p><b>B</b> &nbsp;The idea is simple. Rain and snow fall on the mountains, and the water collects under the ground at their foot. Workers dig a tunnel from this place to a village, which may be many kilometres away. The tunnel is not flat. <span class="ev" data-q="6">It slopes down very gently</span>, <span class="ev" data-q="2">so that the water flows to the village by itself. No pump is needed</span>, and because the water stays in the dark, cool tunnel, <span class="ev" data-q="11">very little of it evaporates on the way</span>.</p>\n'
            '<p><b>C</b> &nbsp;<span class="ev" data-q="3">Building a qanat was slow and dangerous.</span> A team of four men could dig only a few metres a day. Every twenty or thirty metres, they dug a well from the surface down to the tunnel. Through these wells, <span class="ev" data-q="7">the soil was pulled up in leather buckets</span>, and fresh air reached the workers. Tunnels sometimes fell in, and the diggers, who learned the job from their fathers, were highly respected. A long qanat could take many years to finish.</p>\n'
            '<p><b>D</b> &nbsp;The water belonged to the whole village, and <span class="ev" data-q="4">it was shared by time, not by amount. Each farmer could use the stream for a fixed number of minutes.</span> A “water master” measured the time with a simple clock: <span class="ev" data-q="8">a metal bowl with a small hole</span>, which floated in a pot of water and sank after a certain number of minutes. When a farmer’s time was over, the water was sent to his neighbour’s fields.</p>\n'
            '<p><b>E</b> &nbsp;Some qanats are still working. One of the oldest, in the town of Gonabad, is about 2,700 years old and <span class="ev" data-q="9">33 kilometres long</span>, and it still supplies thousands of people. Many others, however, have run dry. In the twentieth century, <span class="ev" data-q="13">farmers began to use electric pumps and deep wells, which take water faster than rain can replace it</span>. <span class="ev" data-q="5">Today, engineers are studying the old tunnels again.</span> In a hot, dry future, a method that needs no energy and wastes almost no water may be worth more than ever.</p>',
       qtitle='Questions 1–5', rub='The passage has five paragraphs, A–E. Choose the correct heading for each paragraph from the list. There are two headings that you do not need.',
       qs='<ul class="notes"><li>i. &nbsp;A dangerous job under the ground</li><li>ii. &nbsp;Why the tunnels are expensive to repair</li><li>iii. &nbsp;Lines of holes in the desert</li><li>iv. &nbsp;Minutes of water for every farmer</li><li>v. &nbsp;Water that travels without a machine</li><li>vi. &nbsp;Old tunnels and a new interest</li><li>vii. &nbsp;How the villages paid the diggers</li></ul>'
          '<p>Paragraph A {1}</p><p>Paragraph B {2}</p><p>Paragraph C {3}</p><p>Paragraph D {4}</p><p>Paragraph E {5}</p>'
          '<h3>Questions 6–9</h3><p>Complete the sentences. Choose ONE WORD OR A NUMBER from the passage for each answer.</p>'
          '<p>The tunnel of a qanat slopes down very {6}.</p><p>Soil was lifted out of the tunnel in {7} that were made of leather.</p><p>The water master measured time with a metal {8}.</p><p>The qanat of Gonabad is {9} kilometres long.</p>'
          '<h3>Questions 10–13</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{10:no} Qanats have been used for around three thousand years.</p>{10:tf}</div><div class="tfq"><p>{11:no} A lot of water is lost from the tunnels because of the heat.</p>{11:tf}</div>'
          '<div class="tfq"><p>{12:no} The diggers of the tunnels usually came from other countries.</p>{12:tf}</div><div class="tfq"><p>{13:no} Modern pumps are one reason why many qanats have no water today.</p>{13:tf}</div>',
       ans=[['iii'], ['v'], ['i'], ['iv'], ['vi'], ['gently'], ['buckets'], ['bowl'], ['33', 'thirty-three'], ['TRUE'], ['FALSE'], ['NOT GIVEN'], ['TRUE']],
       ex=['Đoạn A: long lines of small holes: <b>iii</b>.', 'Đoạn B: the water flows by itself. No pump is needed: <b>v</b>.', 'Đoạn C: slow and dangerous: <b>i</b>.', 'Đoạn D: shared by time … a fixed number of minutes: <b>iv</b>.', 'Đoạn E: engineers are studying the old tunnels again: <b>vi</b>.',
           'It slopes down very <b>gently</b>.', 'pulled up in leather <b>buckets</b>.', 'a metal <b>bowl</b> with a small hole.', '<b>33</b> kilometres long.',
           'for about 3,000 years.', 'very little of it evaporates on the way: trái với đề.', 'Bài chỉ nói họ học nghề từ cha, không nói họ từ đâu tới.', 'electric pumps and deep wells, which take water faster than rain can replace it.'],
       post='Why may this old method be useful again in the future? Explain it to your partner in two sentences.'),
  dict(t='page', group='Writing Task 1', boo='report', title='Writing Task 1 – A better body paragraph', sub='Correct ten mistakes · rewrite one paragraph of your report about two ways of producing fresh water',
       say='Your teacher has marked your report about water from fog and from the sea. Today, you make one paragraph better!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'Find and correct · 10 questions', 'chart': FOG, 'r': '🔎 Each sentence has ONE mistake. Correct it. Check the steps against the diagrams!',
                'qs': [('“Large nets <u>is</u> put up on a hill.” Correct: nets [[are]] put up', 'Công thức 1: chủ ngữ số nhiều + are + V3.'),
                       ('“Sea water is <u>pump</u> into a factory.” Correct: is [[pumped]]', 'Bị động: is + V3.'),
                       ('“The water is filtered <u>for</u> remove sand and plants.” Correct: [[to]] remove', 'Công thức 2: to + V chỉ mục đích.'),
                       ('“The drops then <u>are run</u> down into a tank.” Correct: the drops then [[run]] down', 'Nước tự chảy: dùng chủ động.'),
                       ('“Sea water is pumped into a factory, <u>which</u> it is filtered.” Correct: a factory, [[where]] it is filtered', 'Công thức 3: …, where it is …'),
                       ('“The water is pushed <u>in</u> a very thin filter.” Correct: [[through]] a very thin filter', 'through: xuyên qua.'),
                       ('“Once the water <u>filtered</u>, minerals are added.” Correct: Once the water [[is]] filtered', 'Công thức 5: Once + is / are + V3.'),
                       ('“<u>Like</u> the first method, the second one needs a factory.” Correct: [[Unlike|unlike]] the first method', 'Công thức 12: Unlike the first method, …'),
                       ('“Overall, both methods <u>produces</u> fresh water.” Correct: both methods [[produce]]', 'both + danh từ số nhiều + động từ số nhiều.'),
                       ('~As in the first method, the water is stored in tanks.', 'Công thức 12: As in the first method, …')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Rewrite one body paragraph', 'min': 55, 'chart': FOG,
                'task': '<p><b>Open your report about the two diagrams with your teacher’s comments.</b> Choose the body paragraph with more mistakes and write it again.</p>'
                        '<p><b>No report today?</b> Rewrite this student’s paragraph. It has six mistakes.</p>'
                        '<p><i>The second method is more complicated. First, sea water is pump into a factory, which it is filtered for remove sand and plants. The water is then pushed in a very thin filter at high pressure. After that, minerals is added to improve the taste. Like in the first method, the water is stored in tanks, but it is then pumped to a city.</i></p>',
                'steps': [('My teacher’s comments', 'Copy the two most important comments, or write the six mistakes that you found.', 10), ('My new paragraph', '**The second method is more complicated. First,** … **, where** … · **The water is then** … · **After that,** … · **As in the first method,** …', 45)],
                'check': ['I corrected every mistake that my teacher marked', 'All the steps of the diagram are there', '<b>is</b> or <b>are</b> + V3 in every passive sentence', 'At least one comparison with the other method'],
                'model': '<p><b>The student’s paragraph without mistakes:</b></p><p>The second method is more complicated. First, sea water is <b>pumped</b> into a factory, <b>where</b> it is filtered <b>to</b> remove sand and plants. The water is then pushed <b>through</b> a very thin filter at high pressure. '
                         'After that, minerals <b>are</b> added to improve the taste. <b>As</b> in the first method, the water is stored in tanks, but it is then pumped to a city.</p>'}]),
  dict(t='page', group='Speaking', boo='speak', title='Speaking – Parts 1, 2 and 3 as in the test', sub='In pairs: examiner and candidate · about 9 minutes each',
       say='One of you is the examiner. The examiner reads the questions and watches the clock. Then change!',
       blocks=[{'b': 'text', 'html': '<h3>Part 1 · 3 minutes</h3><p><b>Swimming</b></p><ol class="cues"><li>Can you swim? When did you learn?</li><li>Do you prefer to swim in the sea or in a pool?</li></ol>'
                                    '<p><b>Drinks</b></p><ol class="cues"><li>What is your favourite drink?</li><li>Do you drink more tea or more coffee?</li></ol>'},
               {'b': 'text', 'html': '<h3>Part 2 · 3 minutes</h3><p>You have <b>one minute</b> to prepare and <b>one to two minutes</b> to speak.</p><p><b>Describe a time when there was no water or no electricity at your home.</b></p><p>You should say:</p>'
                                    '<ul class="cues"><li>when it happened</li><li>how long it lasted</li><li>what you and your family did</li></ul><p>and explain how you felt about it.</p>'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>Part 3 · 3 minutes</h3><p>Give a <b>direct answer</b>, an <b>explanation</b> and an <b>example</b>.</p><ol class="cues"><li>Should people pay more for the water that they use?</li><li>What can a city do when there is a drought?</li></ol>'
                                    '<h3>The examiner checks</h3><ul class="cues"><li>Part 1: every answer has at least three sentences.</li><li>Part 2: all four points are there, and the talk is longer than one minute.</li><li>Part 3: every answer has a direct answer, an explanation and an example.</li><li>The candidate uses at least five words of Unit 9.</li></ul>'
                                    '<h3>After the test</h3><p>Examiner, tell your partner <b>one thing that was good</b> and <b>one thing to do better</b>. Then change roles.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='tick', title='Reading skills – Follow the process', sub='Two short texts about a process · find each step in the text · 20 questions',
       say='In a flow-chart task, the steps follow the order of the text. Find the sequence words first: first, next, once, finally!',
       blocks=[{'b': 'text', 'html': '<h3>Text 1 · How an ice rink is made</h3><p>An indoor ice rink starts with a concrete floor. Under the floor, there are kilometres of pipes, which are filled with a very cold liquid. When the floor is cold enough, water is sprayed onto it in a very thin layer, which freezes in seconds. This is repeated about ten times. '
                                    'Next, the ice is painted white, and the lines are added by hand. After that, another twenty to thirty thin layers are sprayed on top. Finally, a special machine drives over the ice to make it smooth. The whole process takes about four days.</p>'},
               {'b': 'set', 'tag': 'Text 1', 'title': 'Follow the process · 10 questions', 'r': '🔎 Questions 1–6: write ONE WORD from the text.',
                'qs': [('The pipes under the floor are filled with a very cold [[liquid]].', 'filled with a very cold liquid.'),
                       ('Water is [[sprayed]] onto the floor in a very thin layer.', 'water is sprayed onto it.'),
                       ('Each thin layer freezes in [[seconds]].', 'which freezes in seconds.'),
                       ('Next, the ice is painted [[white]].', 'the ice is painted white.'),
                       ('The lines are added by [[hand]].', 'the lines are added by hand.'),
                       ('Finally, a machine makes the ice [[smooth]].', 'to make it smooth.'),
                       ('What happens before the ice is painted?', 'About ten thin layers of water are frozen.|The lines are added.|A machine drives over the ice.', 'This is repeated about ten times. Next, the ice is painted.'),
                       ('Which word tells you that a step is the last one?', 'Finally|Next|After that', 'Finally: cuối cùng.'),
                       ('“Water is sprayed onto the floor.” Who sprays it?', 'The text does not say, because it is not important.|The skaters.|The machine that makes the ice smooth.', 'Bị động: không cần nói ai làm.'),
                       ('~The whole process takes about four days.', 'take + thời gian: mất bao lâu.')]},
               {'b': 'text', 'html': '<h3>Text 2 · How a lock lifts a boat</h3><p>A lock is a kind of water lift for boats on a canal. It is a long box with a gate at each end. First, the boat enters the lock through the lower gate, which is then closed behind it. Next, small doors in the upper gate are opened, and water from the higher part of the canal flows into the lock. '
                                    'As the lock fills, the boat slowly rises. Once the water inside is as high as the water outside, the upper gate is opened. Finally, the boat leaves the lock and continues its journey. No pump is needed, because the water moves by itself.</p>'},
               {'b': 'set', 'tag': 'Text 2', 'title': 'Follow the process · 10 questions', 'r': '🔎 Questions 1–6: write ONE WORD from the text.',
                'qs': [('The boat enters the lock through the [[lower]] gate.', 'through the lower gate.'),
                       ('The gate is then [[closed]] behind the boat.', 'which is then closed behind it.'),
                       ('Water flows into the lock through small [[doors]] in the upper gate.', 'small doors in the upper gate are opened.'),
                       ('As the lock fills, the boat slowly [[rises]].', 'the boat slowly rises.'),
                       ('When the water is high enough, the [[upper]] gate is opened.', 'the upper gate is opened.'),
                       ('No [[pump]] is needed.', 'No pump is needed.'),
                       ('When is the upper gate opened?', 'once the water inside is as high as the water outside|before the boat enters the lock|while the lock is empty', 'Once the water inside is as high as the water outside.'),
                       ('“Once the water is high enough, the gate is opened.” Here, once means …', 'as soon as|one time|before', 'Once + câu: ngay khi.'),
                       ('“The boat slowly rises.” Why is this verb active?', 'The boat moves up by itself, with the water.|Nobody knows who does it.|It happened in the past.', 'Sự việc tự xảy ra: dùng chủ động.'),
                       ('~The water moves by itself.', 'by itself: tự nó.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing – Electricity from a river (introduction, overview and Body 1)', sub='Formulas 1–8 on a new diagram · 12 questions · write three paragraphs',
       say='A new process with eight steps. Change the notes into the passive, but be careful: water flows by itself!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'The formulas on a new diagram · 12 questions', 'chart': HYD, 'r': '📊 Look at the diagram and answer.',
                'qs': [('The diagram shows how electricity [[is]] produced from river water.', 'Công thức 7: The diagram shows how … is + V3.'),
                       ('Which sentence is a good overview?', 'Overall, there are eight stages, beginning with the building of a dam and ending with the return of the water to the river.|Overall, a dam is built across a river.|Overall, I think that this is a clean kind of energy.', 'Công thức 8: số bước, bước đầu và bước cuối. Không nêu ý kiến.'),
                       ('First, a dam is [[built]] across a river. (build)', 'build – built – built.'),
                       ('The water is [[stored]] in a large lake behind the dam. (store)', 'is + V3.'),
                       ('When the gates ___, the water flows down through a wide pipe.', 'are opened|is opened|opening', 'gates số nhiều: are opened.'),
                       ('“The water flows down.” Why is this verb active?', 'The water moves by itself.|Nobody knows who does it.|It is in the past.', 'Sự việc tự xảy ra: dùng chủ động.'),
                       ('The water turns a turbine, [[which]] drives a generator.', 'Công thức 3: …, which + động từ.'),
                       ('As a [[result]], electricity is produced.', 'Công thức 6: As a result, …'),
                       ('The electricity is then [[sent]] through cables to towns. (send)', 'send – sent – sent.'),
                       ('___, the water is returned to the river.', 'Finally|Firstly|Once', 'Công thức 4: Finally, …'),
                       ('___ the water has passed the turbine, it is returned to the river.', 'Once|Finally|Then', 'Công thức 5: Once + câu, + câu.'),
                       ('~No water is lost in this process.', 'No + danh từ + is + V3.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write the introduction, the overview and Body 1', 'min': 70, 'chart': HYD,
                'task': '<p>The diagram below shows how electricity is produced from river water.</p><p>Write the introduction, the overview and Body 1 (steps 1 to 4).</p>',
                'steps': [['Introduction', '**The diagram shows how** … **is** …', 12], ['Overview', '**Overall, there are** … **stages, beginning with** … **and ending with** …', 23],
                          ['Body 1: steps 1 to 4', '**First,** … **is built** … **, and** … **is stored** … · **When** … **are opened,** … · … **then flows** …', 35]],
                'check': ['The introduction does not copy the title of the diagram', 'The overview has the number of stages, the first one and the last one', '<b>is</b> or <b>are</b> + V3, but “the water flows”', 'A different sequence word for each step'],
                'model': '<p>The diagram shows how electricity is produced from river water.</p>'
                         '<p>Overall, there are eight stages, beginning with the building of a dam and ending with the return of the water to the river.</p>'
                         '<p>First, a dam is built across a river, and the water is stored in a large lake behind it. When electricity is needed, the gates are opened. The water then flows down through a wide pipe, where it moves faster and faster.</p>'}]),
  dict(t='dict', title='Under the desert', segs=[[['Nam', 'The tunnels [[supply]] villages with fresh water.']], [['Nam', 'Workers [[dig]] a well every thirty metres.']],
                                                [['Nam', 'The soil is pulled up in leather [[buckets]].']], [['Nam', 'No [[pump]] is needed.']],
                                                [['Nam', 'Very little water [[evaporates]] on the way.']], [['Nam', 'The water is shared by [[time]].']]]),
  dict(t='warm', title='Word review', sub='12 more words of Unit 9', say='These twelve words were not in today’s test. Do you still remember them?',
       words=['drought', 'flood', 'humid', 'shortage', 'leak', 'effect', 'benefit', 'disease', 'essential', 'crop', 'predict', 'artificial'])],
 lis=dict(t='listen', title='Extra listening – Hiring a boat for the day', sub='Form completion · 10 questions', say='A man phones a boat hire company at a lake. Listen for spelling, numbers and things that change!',
       rub='Complete the form. Write ONE WORD OR A NUMBER for each answer.',
       pre=[['Gap 1 is a family name. The speaker will probably …', ['spell it', 'whisper it', 'say it only once, very fast'], 0, 'Tên riêng thường được đánh vần.'],
            ['Gap 2 – “number of people”. The man says “four adults and my son”. What do you write?', ['4', '5', '1'], 1, 'Bốn người lớn và một trẻ em là năm người.'],
            ['Gap 5 – “from 10 a.m. to ___ p.m.” You will hear when the company closes and when the half day ends. Which time do you write?', ['when the company closes', 'when the half day ends', 'both times'], 1, 'Ông ấy thuê nửa ngày.']],
       form='<table class="form"><tbody><tr><th>Lake View Boats</th><td><b>Booking form</b></td></tr><tr><th>Name</th><td>Mr {1}</td></tr><tr><th>Number of people</th><td>{2}</td></tr><tr><th>Type of boat</th><td>{3} boat</td></tr>'
            '<tr><th>Date</th><td>Saturday {4} June</td></tr><tr><th>Time</th><td>from 10 a.m. to {5} p.m.</td></tr><tr><th>Price</th><td>£ {6}</td></tr><tr><th>Deposit</th><td>£ {7}</td></tr>'
            '<tr><th>Bring</th><td>a {8} for each person</td></tr><tr><th>Meet at</th><td>the {9} next to the café</td></tr><tr><th>Phone</th><td>07700 {10}</td></tr></tbody></table>',
       ans=[['Larkin'], ['5', 'five'], ['electric'], ['14th', '14', 'fourteenth'], ['2', 'two'], ['45', 'forty-five'], ['20', 'twenty'], ['hat'], ['bridge'], ['900 215', '900215']],
       ex=['L, A, R, K, I, N: <b>Larkin</b>.', 'four adults and my son: <b>five</b> người.', 'the <b>electric</b> one, please. Thuyền chèo thì bố ông không chèo được.', 'Saturday the <b>14th</b>. Ngày 7 đã hết thuyền.', 'the half day ends at <b>two</b>. Sáu giờ là giờ đóng cửa.',
           'A half day is <b>45</b> pounds. 70 là giá cả ngày.', 'a deposit of <b>20</b> pounds.', 'bring a <b>hat</b> for each person. Áo phao thì công ty có sẵn.', 'at the wooden <b>bridge</b> next to the café.', '07700 <b>900 215</b>.'],
       audio=[['Woman', 'Lake View Boats. Can I help you?'], ['Man', 'Yes, please. I’d like to hire a boat for my family.'],
              ['Woman', 'Certainly. Can I have your name, please?'], ['Man', 'It’s Larkin. That’s L, A, R, K, I, N.'],
              ['Woman', 'Thank you, Mr Larkin. How many people are you?'], ['Man', 'Four adults and my son, who’s seven.'],
              ['Woman', 'So five in all. We have rowing boats and electric boats for groups of that size.'], ['Man', 'My father has a bad back, so he can’t row. The electric one, please.'],
              ['Woman', 'No problem. Which day would you like?'], ['Man', 'Saturday the 7th of June, if possible.'],
              ['Woman', 'I’m afraid everything is booked on the 7th. What about the Saturday after, the 14th?'], ['Man', 'All right. Saturday the 14th.'],
              ['Woman', 'We open at ten and close at six. You can have the boat for the whole day, or for a half day, which ends at two.'], ['Man', 'A half day is enough. Ten to two, then. How much is that?'],
              ['Woman', 'A whole day is 70 pounds, and a half day is 45. We also ask for a deposit of 20 pounds, which you get back when you return the boat.'],
              ['Man', 'That’s fine. Do we need to bring life jackets?'], ['Woman', 'No, we have those in all sizes. But there’s no shade on the lake, so please bring a hat for each person.'],
              ['Man', 'Good idea. Where do we meet you?'], ['Woman', 'Not at the office, because it’s too far from the water. Come to the wooden bridge next to the café. You can’t miss it.'],
              ['Man', 'And can I have a number, in case we’re late?'], ['Woman', 'Of course. It’s 07700 900 215.'], ['Man', '900 215. Thank you very much.']],
       post='Would you choose a rowing boat or an electric boat? Why?'),
 red=dict(t='read', timer=20, title='Extra reading – The lake that comes and goes', sub='Matching headings, True / False / Not Given, Pick from a list, Sentence completion · 13 questions · 20 minutes',
       say='Twenty minutes for one passage. Do the headings first, one paragraph at a time!',
       pre=[['Before you choose a heading, you should read …', ['the whole paragraph', 'only the first word', 'only the last word'], 0, 'Đọc cả đoạn rồi mới chọn tiêu đề.'],
            ['“Which TWO things …?” How do you write the two letters?', ['in alphabetical order', 'in any order, twice', 'only one letter'], 0, 'Viết hai chữ cái theo thứ tự bảng chữ cái.'],
            ['“ONE WORD ONLY”: which answer is correct?', ['sponge', 'a sponge', 'like a sponge'], 0, 'Chỉ một từ.']],
       ptitle='The lake that comes and goes',
       text='<p><b>A</b> &nbsp;<span class="ev" data-q="1">In spring, Lake Cerknica in Slovenia is the largest lake in the country. Boats cross it, and thousands of birds rest on the water. By the end of summer, the same place is a wide green field.</span> Cows eat grass where the fish swam, and walkers follow paths across the bottom of the lake. <span class="ev" data-q="6">Nobody has pumped the water away.</span> The lake has simply gone, as it does almost every year.</p>\n'
            '<p><b>B</b> &nbsp;The explanation lies under the ground. <span class="ev" data-q="12">The rock in this region is full of holes and caves, like a sponge.</span> In autumn and winter, heavy rain and melting snow fill the valley faster than the holes can carry the water away, and the lake appears. When the dry season begins, less water arrives, and <span class="ev" data-q="2">the lake slowly empties through the holes in its floor</span>. <span class="ev" data-q="7">The water continues its journey through underground caves and reaches the surface again many kilometres away, as a river.</span></p>\n'
            '<p><b>C</b> &nbsp;<span class="ev" data-q="3">For centuries, the disappearing lake was a mystery. Some people believed that it was the work of magic.</span> In the seventeenth century, a local scientist studied the lake for years and explained the system of holes and underground channels with careful drawings. His description was read with great interest in London, and he was invited to join the most famous club of scientists in England.</p>\n'
            '<p><b>D</b> &nbsp;<span class="ev" data-q="4">The people of the valley have learned to live with both lakes, the wet one and the dry one.</span> In the past, they fished in spring and <span class="ev" data-q="10">cut the grass on the lake floor in summer</span>, so the same land gave them food for the family and food for the animals. <span class="ev" data-q="13">In hard winters, the lake freezes, and people skate on it.</span> When the water starts to leave, the fish collect in the last deep pools. <span class="ev" data-q="11">Then volunteers catch thousands of them with nets and carry them to a nearby river</span>, so that they survive the summer.</p>\n'
            '<p><b>E</b> &nbsp;Today, the lake is a protected area. More than 250 species of birds have been seen there, and visitors come in every season: bird-watchers in spring, walkers in summer and skaters in winter. Scientists are watching the lake carefully, too. <span class="ev" data-q="9">In recent years, it has sometimes stayed dry for longer than before</span>, and <span class="ev" data-q="5">nobody can predict exactly when it will return</span>. For the people of Cerknica, however, waiting for the water is simply part of the year.</p>',
       qtitle='Questions 1–5', rub='The passage has five paragraphs, A–E. Choose the correct heading for each paragraph from the list. There are two headings that you do not need.',
       qs='<ul class="notes"><li>i. &nbsp;One place, many uses</li><li>ii. &nbsp;The largest fish in Slovenia</li><li>iii. &nbsp;Water in one season, grass in the next</li><li>iv. &nbsp;From magic to science</li><li>v. &nbsp;Where the water goes</li><li>vi. &nbsp;A plan to keep the lake full</li><li>vii. &nbsp;Visitors and an uncertain future</li></ul>'
          '<p>Paragraph A {1}</p><p>Paragraph B {2}</p><p>Paragraph C {3}</p><p>Paragraph D {4}</p><p>Paragraph E {5}</p>'
          '<h3>Questions 6–9</h3><p>Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{6:no} People pump the water out of the lake every summer.</p>{6:tf}</div><div class="tfq"><p>{7:no} The water of the lake comes back to the surface as a river.</p>{7:tf}</div>'
          '<div class="tfq"><p>{8:no} The scientist travelled to London to talk about the lake.</p>{8:tf}</div><div class="tfq"><p>{9:no} The lake has recently stayed dry for longer periods.</p>{9:tf}</div>'
          '<h3>Questions 10–11</h3><p>Which TWO things do local people do when the lake is dry or is losing its water? Write the letters in alphabetical order.</p>'
          '<ul class="notes"><li>A. They cut grass on the floor of the lake.</li><li>B. They grow rice.</li><li>C. They move fish to a river.</li><li>D. They build boats.</li><li>E. They sell the water.</li></ul><p>{10} and {11}</p>'
          '<h3>Questions 12–13</h3><p>Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.</p>'
          '<p>The writer compares the rock in the region to a {12}.</p><p>In cold winters, people can {13} on the lake.</p>',
       ans=[['iii'], ['v'], ['iv'], ['i'], ['vii'], ['FALSE'], ['TRUE'], ['NOT GIVEN'], ['TRUE'], ['A'], ['C'], ['sponge'], ['skate']],
       ex=['Đoạn A: mùa xuân là hồ, cuối hè là đồng cỏ: <b>iii</b>.', 'Đoạn B: nước rút qua các lỗ dưới đáy hồ: <b>v</b>.', 'Đoạn C: từ magic tới lời giải thích của nhà khoa học: <b>iv</b>.', 'Đoạn D: câu cá, cắt cỏ, trượt băng: <b>i</b>.', 'Đoạn E: du khách bốn mùa và không ai đoán được hồ trở lại khi nào: <b>vii</b>.',
           'Nobody has pumped the water away: trái với đề.', 'reaches the surface again many kilometres away, as a river.', 'Bài chỉ nói bài viết của ông được đọc ở London, không nói ông tới đó.', 'it has sometimes stayed dry for longer than before.',
           '<b>A</b>: cut the grass on the lake floor in summer.', '<b>C</b>: carry them to a nearby river.', 'full of holes and caves, like a <b>sponge</b>.', 'people <b>skate</b> on it.'],
       post='Would you like to visit this lake in spring or in summer? Why?'),
)

# ============================================================ p10 · Day 11 · luyện đề Unit 10
NEW['p10'] = dict(
 title='Unit 10 Test practice', en='Unit 10 Test practice', boo='quiz', unit=(10, 'Building design'), mins=[6, 20, 24, 20, 20],
 pages='Test practice with the words, question types and formulas of Unit 10 · no new words · bring your essay about a flat in the city centre or a house in a suburb',
 path=['The words of Unit 10 · sentence completion · sentence endings · Yes / No / Not Given · Formulas 1–12',
       'One Listening part · one Reading passage in 20 minutes · a better body paragraph · Speaking Parts 1, 2 and 3 in pairs',
       'Unit 10 Challenge: maps, and a full both-views essay in 40 minutes'],
 book='Finish the pages of WB Unit 10 that you have not done yet', app='Speaking app: Part 2, a home that you visited and liked',
 cls=[
  dict(t='warm', title='Warm-up – Words for today’s test', sub='10 words of Unit 10 that you will meet in today’s test', say='No new words today! Say each word before you turn the card over.',
       words=['ceiling', 'cosy', 'spacious', 'furniture', 'architect', 'impressive', 'admire', 'complete', 'stubborn', 'restore']),
  dict(t='listen', once=True, group='Listening', title='Listening – My home was a railway station', sub='Test practice · Sentence completion, Multiple choice · 10 questions · listen once',
       say='A reporter visits a woman who lives in an old railway station. Read the questions for 30 seconds, then listen once.',
       rub='Questions 1–5: complete the sentences. Write ONE WORD OR A NUMBER for each answer. Questions 6–10: choose the correct letter, A, B or C.',
       pre=[['Sentence 3 – “The ceiling in the living room is ___ metres high.” What kind of answer is it?', ['a number with a point, such as 4.5', 'a colour', 'a year'], 0, 'Chiều cao: số thập phân, đọc là four point five.'],
            ['Question 8 – “People think that … In fact, … The real problem is …” Which words come just before the answer?', ['People think that', 'The real problem is', 'In fact'], 1, 'People think giới thiệu ý sai. The real problem is … báo hiệu đáp án.'],
            ['Question 10 asks what she likes MOST. She will mention all three options. Choose …', ['the first one', 'the one after “but the best thing is”', 'the last word that you hear'], 1, 'but the best thing is … báo hiệu đáp án.']],
       form='<h3>Questions 1–5</h3><div class="notes"><h3>Ilse’s home</h3><ul><li>The station was built in {1}.</li><li>In the past, the trains carried {2} to the city.</li><li>The ceiling in the living room is {3} metres high.</li><li>Ilse grows vegetables on the {4}.</li><li>She pays {5} euros a month.</li></ul></div>'
            '<h3>Questions 6–10</h3><div class="tfq mc"><p>{6:no} Why did Ilse move to the station?</p><p>A. Flats in the city were too expensive.<br>B. She loves trains.<br>C. Her family worked for the railway.</p>{6:abc}</div>'
            '<div class="tfq mc"><p>{7:no} What does she say about the rooms?</p><p>A. They are too dark.<br>B. She has more space than she needs.<br>C. She uses every room.</p>{7:abc}</div>'
            '<div class="tfq mc"><p>{8:no} What is the biggest problem in winter?</p><p>A. The road is closed by snow.<br>B. The trains cannot pass.<br>C. The rooms are hard to heat.</p>{8:abc}</div>'
            '<div class="tfq mc"><p>{9:no} What must Ilse do, according to her contract?</p><p>A. paint the outside of the building<br>B. keep the station clock right<br>C. cut the grass along the line</p>{9:abc}</div>'
            '<div class="tfq mc"><p>{10:no} What does Ilse like most about her home?</p><p>A. the view<br>B. her garden<br>C. the passengers who wave</p>{10:abc}</div>',
       ans=[['1887'], ['milk'], ['4.5'], ['platform'], ['480'], ['A'], ['B'], ['C'], ['B'], ['C']],
       ex=['It was built in <b>1887</b>.', 'trains … carried <b>milk</b> from the farms to the city.', 'The ceiling is <b>4.5</b> metres high.', 'I grow tomatoes and beans on the <b>platform</b>.', 'I pay <b>480</b> euros a month. 900 là tiền thuê căn hộ cũ.',
           'I simply couldn’t pay the rent for a flat any more.', 'it’s far more than one person needs.', 'The real problem is the <b>heating</b>.', 'The station clock must always show the right time.', 'But the best thing is the <b>passengers</b> … the people at the windows wave to me.'],
       audio=[['Reporter', 'This week, I’m visiting people with unusual homes. Today, I’m in a small village in the hills with Ilse, whose house used to be a railway station. Ilse, tell me about this building.'],
              ['Woman', 'Well, it’s much older than I am. It was built in 1887. For eighty years, trains stopped here every morning and carried milk from the farms to the city. Then the farmers bought lorries, and the station closed.'],
              ['Reporter', 'This room is so spacious. Was it the waiting room?'], ['Woman', 'Yes, it’s my living room now. Look up. The ceiling is 4.5 metres high. I need a very long ladder when I change a lamp.'],
              ['Reporter', 'And I saw some plants outside when I arrived.'], ['Woman', 'That’s my garden. There’s no land behind the house, so I grow tomatoes and beans on the platform, where the passengers used to stand.'],
              ['Reporter', 'Is it expensive to live like this?'], ['Woman', 'Not at all. I pay 480 euros a month to the railway company. My old flat in the city cost 900.'],
              ['Reporter', 'Is that why you moved here? Or do you love trains?'], ['Woman', 'I’ve never been interested in trains, and nobody in my family worked for the railway. I simply couldn’t pay the rent for a flat any more.'],
              ['Reporter', 'How much space do you have?'], ['Woman', 'Two hundred square metres. People think that an old station must be dark, but the windows are huge. To be honest, it’s far more than one person needs. I only use three of the rooms, and I haven’t got enough furniture for the others.'],
              ['Reporter', 'What about winter? It must be hard up here in the hills.'], ['Woman', 'People think that the snow is the problem. In fact, the road is cleared every morning, and the trains are never late. The real problem is the heating. The ceilings are so high that all the warm air goes up, and my feet are always cold. It isn’t exactly cosy in January.'],
              ['Reporter', 'Is there a lot of work to do in a building like this?'], ['Woman', 'Less than you think. The railway company paints the outside, and a farmer cuts the grass along the line. But one thing is in my contract. The station clock must always show the right time, so I climb up and check it every week.'],
              ['Reporter', 'And what do you like most? The view must be lovely.'], ['Woman', 'It is, and I’m proud of my garden. But the best thing is the passengers. Four trains still pass every day, and the people at the windows wave to me. I always wave back.']],
       post='Could you live in an old station? Tell your partner one advantage and one problem.'),
  dict(t='read', timer=20, group='Reading', title='Reading – The postman’s palace', sub='Test practice · Multiple choice, Matching sentence endings, Yes / No / Not Given · 13 questions · 20 minutes',
       say='One passage, 13 questions, 20 minutes, like in the test. In Yes / No / Not Given, you look for the writer’s opinion: “in my view”, “it seems to me”.',
       pre=[['Yes / No / Not Given questions ask about …', ['the opinions of the writer', 'the dates in the passage', 'the title'], 0, 'Yes / No / Not Given hỏi về quan điểm của người viết.'],
            ['The writer says: “In my view, it is not beautiful in the usual sense.” The statement says: “The palace is beautiful in the traditional sense.” The answer is …', ['YES', 'NO', 'NOT GIVEN'], 1, 'Người viết nói ngược lại: NO.'],
            ['Matching sentence endings: there are seven endings and five beginnings. So …', ['two endings are not needed', 'two beginnings have no ending', 'every ending is used'], 0, 'Luôn có đuôi câu thừa.']],
       ptitle='The postman’s palace',
       text='<p>In April 1879, a country postman called Ferdinand Cheval was walking his usual round near the village of Hauterives in the south of France when he almost fell over a stone. He picked it up, <span class="ev" data-q="1">because its shape was so strange</span>, and put it in his pocket. The next day, he went back to the same place and found more. If nature can make shapes like these, he thought, then I can be the builder. He was in his forties, and he had never built anything in his life.</p>\n'
            '<p>For the next 33 years, Cheval collected stones on his round, which was about thirty kilometres long. <span class="ev" data-q="5">At first, he carried them in his pockets</span>, then in a basket, and finally in a wheelbarrow. <span class="ev" data-q="6">He built in his garden in the evenings</span>, often by the light of an oil lamp, and he slept only a few hours a night. He had no drawings and no training. <span class="ev" data-q="2">His ideas came from the postcards and magazines that he delivered</span>: a temple in India, a castle in Switzerland, a mosque in Egypt. He mixed them all in one building.</p>\n'
            '<p>The result is like nothing else in the world. The “Ideal Palace” is 26 metres long and as high as a three-floor house. <span class="ev" data-q="7">Its walls are covered with stone animals, giants, columns, stairs and caves, and Cheval wrote short poems and messages on them.</span> One of them says: “The work of one man.” <span class="ev" data-q="10">In my view, it is not beautiful in the usual sense.</span> However, <span class="ev" data-q="11">it is one of the most impressive buildings in France</span>, because every centimetre of it shows the stubborn love of its maker.</p>\n'
            '<p>His neighbours were not impressed. They thought that the postman had gone mad, and <span class="ev" data-q="8">for years, people laughed at him in the street</span>. Cheval did not listen. When the palace was complete, in 1912, he was 76. He wished to be buried inside it, but French law did not allow this. So the old man started again: <span class="ev" data-q="3">he spent eight more years building his own tomb in the village cemetery</span>, in the same style. He died in 1924, two years after it was finished.</p>\n'
            '<p><span class="ev" data-q="4">Artists were the first to admire the palace.</span> Painters and writers came to see it in the 1930s, and <span class="ev" data-q="9">in 1969 the French government decided to protect it as a national monument</span>. Some experts were against the idea and called the building ugly. <span class="ev" data-q="13">Architects with years of training have built far duller things.</span> Today, the palace is carefully restored every year, and more than 150,000 people visit it. The villagers no longer laugh. The postman’s “madness” now brings visitors, and work, to the whole village.</p>',
       qtitle='Questions 1–4', rub='Choose the correct letter, A, B or C.',
       qs='<div class="tfq mc"><p>{1:no} Why did Cheval pick up the first stone?</p><p>A. He needed it for his garden.<br>B. Its shape was unusual.<br>C. He wanted to sell it.</p>{1:abc}</div>'
          '<div class="tfq mc"><p>{2:no} Where did Cheval get the ideas for his building?</p><p>A. from pictures that passed through his hands<br>B. from his journeys abroad<br>C. from an architect in the village</p>{2:abc}</div>'
          '<div class="tfq mc"><p>{3:no} What did Cheval do when he was not allowed to be buried in the palace?</p><p>A. He asked the government to change the law.<br>B. He stopped building.<br>C. He built a tomb in another place.</p>{3:abc}</div>'
          '<div class="tfq mc"><p>{4:no} Who were the first people to praise the palace?</p><p>A. his neighbours<br>B. the French government<br>C. artists</p>{4:abc}</div>'
          '<h3>Questions 5–9</h3><p>Complete each sentence with the correct ending, A–G. There are two endings that you do not need.</p>'
          '<ul class="notes"><li>A. &nbsp;has been protected by the state.</li><li>B. &nbsp;made fun of the postman for a long time.</li><li>C. &nbsp;in the pockets of his clothes.</li><li>D. &nbsp;are decorated with figures and written messages.</li><li>E. &nbsp;after he had finished his round.</li><li>F. &nbsp;was designed by a famous architect.</li><li>G. &nbsp;with the help of his neighbours.</li></ul>'
          '<p>{5} At the beginning, Cheval carried the stones</p><p>{6} Cheval usually worked on the palace</p><p>{7} The walls of the palace</p><p>{8} The people of the village</p><p>{9} Since 1969, the palace</p>'
          '<h3>Questions 10–13</h3><p>Do the statements agree with the views of the writer? Choose YES, NO or NOT GIVEN.</p>'
          '<div class="tfq"><p>{10:no} The palace is beautiful in the traditional sense.</p>{10:yn}</div><div class="tfq"><p>{11:no} The palace is one of the most impressive buildings in France.</p>{11:yn}</div>'
          '<div class="tfq"><p>{12:no} Cheval should have been allowed to be buried in his palace.</p>{12:yn}</div><div class="tfq"><p>{13:no} Some trained architects have produced less interesting buildings than Cheval’s.</p>{13:yn}</div>',
       ans=[['B'], ['A'], ['C'], ['C'], ['C'], ['E'], ['D'], ['B'], ['A'], ['NO'], ['YES'], ['NOT GIVEN'], ['YES']],
       ex=['because its shape was so strange.', 'the postcards and magazines that he delivered.', 'building his own tomb in the village cemetery.', 'Artists were the first to admire the palace.',
           'At first, he carried them in his pockets: <b>C</b>.', 'He built in his garden in the evenings: <b>E</b>.', 'covered with stone animals … poems and messages: <b>D</b>.', 'for years, people laughed at him in the street: <b>B</b>.', 'in 1969 the French government decided to protect it: <b>A</b>.',
           'In my view, it is not beautiful in the usual sense: trái với đề.', 'it is one of the most impressive buildings in France.', 'Người viết không nêu ý kiến về việc này.', 'Architects with years of training have built far duller things.'],
       post='Was Cheval stubborn, mad or a real artist? Give your opinion and one reason.'),
  dict(t='page', group='Writing Task 2', boo='write', title='Writing Task 2 – A better body paragraph', sub='Correct ten mistakes · rewrite one paragraph of your essay about a flat or a house',
       say='Your teacher has marked your essay about a flat in the city centre or a house in a suburb. Today, you make one paragraph better!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'Find and correct · 10 questions', 'r': '🔎 Each sentence has ONE mistake. Correct it.',
                'qs': [('“On the one hand, there are good reasons <u>because</u> many people choose a flat in the city centre.” Correct: good reasons [[why]]', 'Công thức 4: there are good reasons why …'),
                       ('“Schools, shops and offices are close <u>with</u> their home.” Correct: close [[to]] their home', 'close to.'),
                       ('“They can <u>to walk</u> to work.” Correct: they can [[walk]]', 'Công thức 5: can + V nguyên mẫu, không có to.'),
                       ('“My aunt <u>use</u> to spend two hours a day on the bus.” Correct: [[used]] to spend', 'used to + V: thói quen trong quá khứ.'),
                       ('“Another reason is <u>because</u> there is always something to do.” Correct: Another reason is [[that]]', 'Công thức 6: Another reason is that …'),
                       ('“On the other hand, there are also strong arguments <u>of</u> a house in a quiet suburb.” Correct: arguments [[for]]', 'Công thức 7: strong arguments for …'),
                       ('“A house is much <u>spacious</u> than a flat.” Correct: much [[more]] spacious', 'Tính từ dài: more + tính từ + than.'),
                       ('“<u>But</u> their father’s journey to work is longer, he says that he sleeps better.” Correct: [[Although|although|Though|though|While|while]] their father’s journey …', 'Công thức 8: Although + câu, + câu.'),
                       ('“Personally, I would rather <u>to live</u> near my friends in the centre.” Correct: I would rather [[live]]', 'Công thức 9: would rather + V nguyên mẫu.'),
                       ('~In my opinion, the best place depends on your age.', 'Công thức 9: In my opinion, …')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Rewrite one body paragraph', 'min': 65,
                'task': '<p><b>Open your essay about a flat or a house with your teacher’s comments.</b> Choose the body paragraph with more mistakes and write it again.</p>'
                        '<p><b>No essay today?</b> Rewrite this student’s paragraph. It has six mistakes.</p>'
                        '<p><i>On the one hand, there are good reasons because many people choose a flat in the city centre. The most obvious one is the location. Schools, shops and offices are close with their home, so they can to walk to work, and they must not sit in a traffic jam every morning. For example, my aunt use to spend two hours a day on the bus. Another reason is because there is always something to do.</i></p>',
                'steps': [('My teacher’s comments', 'Copy the two most important comments, or write the six mistakes that you found.', 10), ('My new paragraph', '**On the one hand, there are good reasons why** … · **They can** … **, and they do not have to** … · **For example,** … · **Another reason is that** …', 55)],
                'check': ['I corrected every mistake that my teacher marked', 'Only one view in this paragraph', 'Two reasons and one example', '<b>can</b>, <b>do not have to</b> or <b>might</b> at least once'],
                'model': '<p><b>The student’s paragraph without mistakes:</b></p><p>On the one hand, there are good reasons <b>why</b> many people choose a flat in the city centre. The most obvious one is the location. Schools, shops and offices are close <b>to</b> their home, so they can <b>walk</b> to work, '
                         'and they <b>do not have to</b> sit in a traffic jam every morning. For example, my aunt <b>used</b> to spend two hours a day on the bus. Another reason is <b>that</b> there is always something to do.</p>'}]),
  dict(t='page', group='Speaking', boo='speak', title='Speaking – Parts 1, 2 and 3 as in the test', sub='In pairs: examiner and candidate · about 9 minutes each',
       say='One of you is the examiner. The examiner reads the questions and watches the clock. Then change!',
       blocks=[{'b': 'text', 'html': '<h3>Part 1 · 3 minutes</h3><p><b>Your street</b></p><ol class="cues"><li>What is the street where you live like?</li><li>Is there a building in your area that you do not like?</li></ol>'
                                    '<p><b>Neighbours</b></p><ol class="cues"><li>Do you know your neighbours well?</li><li>What makes somebody a good neighbour?</li></ol>'},
               {'b': 'text', 'html': '<h3>Part 2 · 3 minutes</h3><p>You have <b>one minute</b> to prepare and <b>one to two minutes</b> to speak.</p><p><b>Describe a home that you visited and liked.</b></p><p>You should say:</p>'
                                    '<ul class="cues"><li>whose home it was</li><li>where it was</li><li>what it looked like inside</li></ul><p>and explain why you liked it.</p>'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>Part 3 · 3 minutes</h3><p>Give a <b>direct answer</b>, an <b>explanation</b> and an <b>example</b>, and <b>compare</b> if you can.</p><ol class="cues"><li>What makes a house feel like a home?</li><li>Why are homes in big cities getting smaller?</li></ol>'
                                    '<h3>The examiner checks</h3><ul class="cues"><li>Part 1: every answer has at least three sentences.</li><li>Part 2: all four points are there, and the talk is longer than one minute.</li><li>Part 3: every answer has a direct answer, an explanation and an example.</li><li>The candidate uses at least five words of Unit 10.</li></ul>'
                                    '<h3>After the test</h3><p>Examiner, tell your partner <b>one thing that was good</b> and <b>one thing to do better</b>. Then change roles.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='tick', title='Reading skills – Yes, No or Not Given?', sub='Two short texts with opinions · what does the writer think? · 20 questions',
       say='YES: the writer agrees. NO: the writer thinks the opposite. NOT GIVEN: the writer does not say what he or she thinks about it.',
       blocks=[{'b': 'text', 'html': '<h3>Text 1 · Glass in every city</h3><p>Every large city now has a group of glass office buildings, and I find most of them boring. They look the same in Dubai, in London and in Hanoi, so a visitor cannot tell where he is. Glass is also a poor choice for hot countries, because the offices need air conditioning all day. '
                                    'I admit that the views from the top floors are spectacular. However, a building should be designed for the people in the street, too, and from below, a glass wall gives them nothing to look at. Architects ought to study the old houses of each region before they draw a single line.</p>'},
               {'b': 'set', 'tag': 'Text 1', 'title': 'Yes, No or Not Given? · 10 questions', 'r': '🔎 Do the statements agree with the views of the writer?',
                'qs': [('Most glass office buildings are interesting to look at.', 'NO|YES|NOT GIVEN', 'I find most of them boring.'),
                       ('These buildings look similar in different countries.', 'YES|NO|NOT GIVEN', 'They look the same in Dubai, in London and in Hanoi.'),
                       ('Glass is a good material for buildings in hot places.', 'NO|YES|NOT GIVEN', 'a poor choice for hot countries.'),
                       ('Glass buildings cost more to build than brick ones.', 'NOT GIVEN|YES|NO', 'Người viết không nói gì về chi phí xây.'),
                       ('The views from the upper floors are excellent.', 'YES|NO|NOT GIVEN', 'the views from the top floors are spectacular.'),
                       ('People in the street enjoy looking at glass walls.', 'NO|YES|NOT GIVEN', 'a glass wall gives them nothing to look at.'),
                       ('Buildings should also be planned for the people who walk past them.', 'YES|NO|NOT GIVEN', 'designed for the people in the street, too.'),
                       ('Architects should learn from the traditional houses of a region.', 'YES|NO|NOT GIVEN', 'ought to study the old houses of each region.'),
                       ('Glass buildings will disappear in the future.', 'NOT GIVEN|YES|NO', 'Người viết không nói gì về tương lai.'),
                       ('The writer works in a glass office building.', 'NOT GIVEN|YES|NO', 'Bài không nói người viết làm việc ở đâu.')]},
               {'b': 'text', 'html': '<h3>Text 2 · Why I love my small flat</h3><p>My flat has only 28 square metres, and my friends feel sorry for me. They should not. A small home is quick to clean and cheap to heat, and I cannot buy things that I do not need, because there is no place to put them. It is true that I cannot invite ten people for dinner. '
                                    'But I believe that we meet friends more often when we go out, so my social life is better than before. In my opinion, cities should build many more small flats instead of large ones. Young people do not need a spare room. They need a home that they can pay for.</p>'},
               {'b': 'set', 'tag': 'Text 2', 'title': 'Yes, No or Not Given? · 10 questions', 'r': '🔎 Do the statements agree with the views of the writer?',
                'qs': [('The writer’s friends are right to feel sorry for the writer.', 'NO|YES|NOT GIVEN', 'They should not.'),
                       ('A small flat is easy to keep clean.', 'YES|NO|NOT GIVEN', 'quick to clean.'),
                       ('Heating a small flat costs a lot of money.', 'NO|YES|NOT GIVEN', 'cheap to heat.'),
                       ('Living in a small flat stops people from buying too much.', 'YES|NO|NOT GIVEN', 'I cannot buy things that I do not need.'),
                       ('A small flat is a good place for a big dinner party.', 'NO|YES|NOT GIVEN', 'I cannot invite ten people for dinner.'),
                       ('The writer’s social life has become worse.', 'NO|YES|NOT GIVEN', 'my social life is better than before.'),
                       ('The writer’s flat is in the city centre.', 'NOT GIVEN|YES|NO', 'Bài không nói căn hộ nằm ở đâu.'),
                       ('Cities should build more small flats.', 'YES|NO|NOT GIVEN', 'cities should build many more small flats.'),
                       ('Young people need a spare room for guests.', 'NO|YES|NOT GIVEN', 'Young people do not need a spare room.'),
                       ('Small flats are cheaper in the writer’s city than in other cities.', 'NOT GIVEN|YES|NO', 'Bài không so sánh giá giữa các thành phố.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing – Rent or buy? (introduction and Body 1)', sub='Formulas 1–6 and 10 with a new question · 12 questions · write two paragraphs',
       say='A new both-views question. Today, you write the introduction and the first view. Speak for other people first!',
       blocks=[{'b': 'text', 'html': '<h3>The question</h3><p><b>Some people think that it is better to rent a home. Others believe that everybody should try to buy one. Discuss both views and give your own opinion.</b></p>'},
               {'b': 'set', 'tag': 'Step 1', 'title': 'Prepare · 12 questions',
                'qs': [('How many jobs does this question give you?', 'three: view 1, view 2 and my opinion|one: my opinion|two: advantages and disadvantages', 'Công thức 1: quan điểm 1, quan điểm 2 và ý kiến của mình.'),
                       ('People have different opinions [[about]] the best way to have a home.', 'Công thức 10: People have different opinions about …'),
                       ('[[While|Whereas]] some people prefer to rent, others believe that everybody should try to buy a home.', 'While some …, others …'),
                       ('This essay will [[discuss]] both views.', 'This essay will discuss both views.'),
                       ('On the one hand, there are good reasons [[why]] many people rent their home.', 'Công thức 4: there are good reasons why …'),
                       ('Those who rent ___ that they are free to move.', 'argue|argument|arguing', 'Công thức 3: They argue that …'),
                       ('When they find a job in another city, they ___ move in a few weeks.', 'can|must|should', 'Công thức 5: can chỉ khả năng.'),
                       ('When the roof leaks, they ___ pay for the repairs, because the owner does it.', 'do not have to|must not|cannot', 'do not have to: không cần phải. must not: không được phép.'),
                       ('For [[example|instance]], my uncle has rented flats in three cities, and each time he lived close to his office.', 'Công thức 6: For example, …'),
                       ('Another reason is [[that]] renting needs less money at the start.', 'Công thức 6: Another reason is that …'),
                       ('Which sentence must NOT be in Body 1?', 'I think that buying is better.|They do not have to borrow money from a bank.|They can change flats easily.', 'Body 1 chỉ nói quan điểm 1, chưa nêu ý kiến của mình.'),
                       ('~From their point of view, freedom is more important.', 'Công thức 3: From their point of view, …')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write the introduction and Body 1', 'min': 100,
                'task': '<p><b>Some people think that it is better to rent a home. Others believe that everybody should try to buy one. Discuss both views and give your own opinion.</b></p>'
                        '<p>Write the <b>introduction</b> and <b>Body 1</b> (view 1: renting). You will write Body 2, your opinion and the conclusion on Day 15.</p>',
                'steps': [['Introduction', '**People have different opinions about** … · **While some** … **, others** … · **This essay will discuss both views, and I will explain why** …', 40],
                          ['Body 1: view 1', '**On the one hand, there are good reasons why** … · **They can** … · **They do not have to** … · **For example,** … · **Another reason is that** …', 60]],
                'check': ['Both views are in the introduction', 'Only view 1 in Body 1', 'Two reasons and one full example', 'No “I think” in Body 1'],
                'model': '<p>People have different opinions about the best way to have a home. While some people prefer to rent, others believe that everybody should try to buy a house or a flat. This essay will discuss both views, and I will explain why I believe that the answer depends on a person’s age and job.</p>'
                         '<p>On the one hand, there are good reasons why many people rent their home. The most obvious one is freedom. When they find a better job in another city, they can move in a few weeks. They also do not have to pay for repairs, because the owner is responsible for the building. '
                         'For example, my uncle has rented flats in three cities, and each time he lived close to his office. Another reason is that renting needs less money at the start. Young people do not have to borrow a large sum from a bank.</p>'}]),
  dict(t='dict', title='One man and his stones', segs=[[['Ben', 'The postman picked up a [[strange]] stone.']], [['Ben', 'He had no training as an [[architect]].']],
                                                      [['Ben', 'He built in the evenings for 33 [[years]].']], [['Ben', 'His neighbours did not [[admire]] his work.']],
                                                      [['Ben', 'The palace was [[complete]] in 1912.']], [['Ben', 'Today, it is carefully [[restored]] every year.']]]),
  dict(t='warm', title='Word review', sub='12 more words of Unit 10', say='These twelve words were not in today’s test. Do you still remember them?',
       words=['balcony', 'basement', 'brick', 'skyscraper', 'suburb', 'construct', 'structure', 'controversial', 'temporary', 'demolish', 'preserve', 'developer'])],
 lis=dict(t='listen', title='Extra listening – Open Doors Weekend', sub='Matching, Note completion · 10 questions', say='A radio presenter talks about five buildings that you can visit this weekend. Read the list A–F first!',
       rub='Questions 1–5: what is special about each building? Write the correct letter, A–F. Questions 6–10: complete the notes. Write ONE WORD OR A NUMBER for each answer.',
       pre=[['In the matching task, there are six letters but only five buildings. Why?', ['One letter is not needed.', 'One building has two letters.', 'It is a mistake.'], 0, 'Luôn có lựa chọn thừa.'],
            ['The speaker talks about the buildings …', ['in the same order as the questions', 'in a different order', 'only at the end'], 0, 'Bài nghe đi theo thứ tự câu hỏi.'],
            ['Gap 6 – “20 and ___ September”. What kind of answer is it?', ['a date', 'a price', 'a place'], 0, 'Một ngày trong tháng.']],
       form='<h3>Questions 1–5</h3><ul class="notes"><li>A &nbsp;It has a garden on the roof.</li><li>B &nbsp;It is closed to visitors for the rest of the year.</li><li>C &nbsp;It has no windows.</li><li>D &nbsp;It is the oldest building in the city.</li><li>E &nbsp;It used to be a factory.</li><li>F &nbsp;Visitors can climb to the top.</li></ul>'
            '<p>{1} the Fire Tower</p><p>{2} the City Bank</p><p>{3} the Mill Arts Centre</p><p>{4} the Central Library</p><p>{5} St Anne’s Hall</p>'
            '<h3>Questions 6–10</h3><div class="notes"><h3>Open Doors Weekend</h3><ul><li>dates: 20 and {6} September</li><li>opening hours: 10 a.m. to {7} p.m.</li><li>all visits are {8}</li><li>guided tours: book on the {9}</li><li>wear comfortable {10}</li></ul></div>',
       ans=[['F'], ['B'], ['E'], ['A'], ['D'], ['21', '21st', 'twenty-first'], ['5', 'five'], ['free'], ['website'], ['shoes']],
       ex=['you can climb the 190 steps to the top: <b>F</b>.', 'This is the only weekend of the year when the public can go inside: <b>B</b>.', 'For a hundred years, it was a cotton factory: <b>E</b>.', 'the garden on the roof: <b>A</b>.', 'It was built in 1420, and nothing in the city is older: <b>D</b>.',
           'Saturday the 20th and Sunday the <b>21st</b> of September.', 'from ten in the morning until <b>five</b> in the afternoon.', 'every visit is <b>free</b>.', 'you have to book on the <b>website</b>.', 'wear comfortable <b>shoes</b>.'],
       audio=[['Announcer', 'And now for something special. This weekend is Open Doors Weekend, when some of the most interesting buildings in our city open to the public. Here are five that you shouldn’t miss.'],
              ['Announcer', 'Let’s start with the Fire Tower in Park Road. It’s a solid brick structure from 1890. Firemen used to watch over the city from it, and normally you can only admire it from outside. This weekend, you can climb the 190 steps to the top. The view is spectacular.'],
              ['Announcer', 'Next, the City Bank in the main square. Everybody knows its columns, but very few people have seen the hall behind them, with its glass ceiling. This is the only weekend of the year when the public can go inside.'],
              ['Announcer', 'Number three is the Mill Arts Centre. For a hundred years, it was a cotton factory. The developer wanted to demolish it, but the city refused, and today, artists work where the machines used to stand.'],
              ['Announcer', 'The Central Library is our newest building, and it’s still controversial. Some people call it ugly. But go up to the fifth floor and see the garden on the roof, with its fruit trees and its bees. You may change your mind.'],
              ['Announcer', 'And finally, St Anne’s Hall. It was built in 1420, and nothing in the city is older. The roof was restored last year, and it’s as impressive as ever.'],
              ['Announcer', 'Now, some practical information. Open Doors Weekend is on Saturday the 20th and Sunday the 21st of September. All the buildings are open from ten in the morning until five in the afternoon.'],
              ['Announcer', 'You don’t need a ticket, and every visit is free. Some buildings also offer guided tours. For those, you have to book on the website, because each group is limited to fifteen people.'],
              ['Announcer', 'One last thing. There are a lot of stairs, and not every building has a lift, so wear comfortable shoes. Enjoy your weekend!']],
       post='Which of the five buildings would you visit first? Why?'),
 red=dict(t='read', timer=20, title='Extra reading – Homes that come out of a printer', sub='Yes / No / Not Given, Flow-chart completion, Multiple choice · 13 questions · 20 minutes',
       say='The writer gives opinions in this passage. Look for “in my opinion”, “I do not believe” and “I disagree”!',
       pre=[['Which words show the writer’s opinion?', ['in my opinion · it seems to me', 'in 1969 · in Mexico', 'first · next · finally'], 0, 'in my opinion, it seems to me: quan điểm của người viết.'],
            ['The writer says nothing about the statement. You choose …', ['YES', 'NO', 'NOT GIVEN'], 2, 'Người viết không nói gì: NOT GIVEN.'],
            ['A flow-chart follows …', ['the order of the steps in the passage', 'the alphabet', 'the opinions of the writer'], 0, 'Flow-chart đi theo thứ tự các bước trong bài.']],
       ptitle='Homes that come out of a printer',
       text='<p>Imagine a house that is not built by hand but printed, like a page from your computer. It sounds like science fiction, but thousands of people already live in such homes, and <span class="ev" data-q="1">in my opinion, we will see many more of them</span>.</p>\n'
            '<p>The process is easier to understand than you might think. First, <span class="ev" data-q="6">an architect designs the house on a computer</span>. Next, a huge printer is taken to the place where the house will stand, and <span class="ev" data-q="7">it is set up on metal rails</span>. A special mixture of concrete is then <span class="ev" data-q="8">pumped through a pipe to the head of the printer</span>, which moves slowly along the lines of the plan. <span class="ev" data-q="9">It lays down a thin layer of concrete</span>, then another on top, and another, until the walls are complete. <span class="ev" data-q="10">For a small house, this takes about two days.</span> Finally, workers add the roof, the windows and the doors by hand, because the machine cannot print those.</p>\n'
            '<p>The advantages are clear. A printer needs only two or three people to watch it, and it does not get tired. <span class="ev" data-q="11">It also uses exactly as much concrete as the walls need</span>, so very little is wasted. Round walls, which are expensive in a normal house, cost nothing extra. In Mexico, a whole neighbourhood of printed homes has been built <span class="ev" data-q="12">for families who earned very little</span>.</p>\n'
            '<p>However, <span class="ev" data-q="2">I do not believe that printers will replace builders soon</span>. The machines are still expensive, and they cannot work in heavy rain or strong wind. Most of them can only print one or two floors, so they are no solution for crowded cities, where people need tall buildings. Besides, concrete is not a green material: producing it causes a great deal of pollution. Researchers are testing mixtures with earth and recycled materials, and <span class="ev" data-q="3">this seems to me the most important step</span>.</p>\n'
            '<p>Some architects say that printed houses all look the same and have no soul. <span class="ev" data-q="5">I disagree.</span> A printer can give every family a different shape for the same price, which no factory of the past could do. The real question is not how the walls are made. <span class="ev" data-q="13">It is whether the people inside can pay for them.</span> If printing makes good homes cheaper, we should welcome it.</p>',
       qtitle='Questions 1–5', rub='Do the statements agree with the views of the writer? Choose YES, NO or NOT GIVEN.',
       qs='<div class="tfq"><p>{1:no} The number of printed houses will grow.</p>{1:yn}</div><div class="tfq"><p>{2:no} Printers will soon do the work of all builders.</p>{2:yn}</div>'
          '<div class="tfq"><p>{3:no} The search for greener mixtures is the most important development.</p>{3:yn}</div><div class="tfq"><p>{4:no} Printed houses are warmer in winter than brick houses.</p>{4:yn}</div>'
          '<div class="tfq"><p>{5:no} Printed houses all look the same.</p>{5:yn}</div>'
          '<h3>Questions 6–9</h3><p>Complete the flow-chart. Choose ONE WORD ONLY from the passage for each answer.</p>'
          '<div class="flow"><div>An architect designs the house on a {6}.</div><div>The printer is set up on metal {7}.</div><div>Concrete is pumped through a {8} to the head of the printer.</div><div>The printer lays down one thin {9} after another.</div><div>Workers add the roof, the windows and the doors by hand.</div></div>'
          '<h3>Questions 10–13</h3><p>Choose the correct letter, A, B or C.</p>'
          '<div class="tfq mc"><p>{10:no} How long does it take to print the walls of a small house?</p><p>A. about two weeks<br>B. a few months<br>C. about two days</p>{10:abc}</div>'
          '<div class="tfq mc"><p>{11:no} Why is very little concrete wasted?</p><p>A. The walls are very thin.<br>B. The printer uses only what the walls need.<br>C. Workers collect what is left.</p>{11:abc}</div>'
          '<div class="tfq mc"><p>{12:no} Who were the printed homes in Mexico built for?</p><p>A. families with little money<br>B. tourists<br>C. the builders of the printers</p>{12:abc}</div>'
          '<div class="tfq mc"><p>{13:no} According to the writer, what is the real question?</p><p>A. how the walls are made<br>B. whether the houses look different<br>C. whether people can pay for the houses</p>{13:abc}</div>',
       ans=[['YES'], ['NO'], ['YES'], ['NOT GIVEN'], ['NO'], ['computer'], ['rails'], ['pipe'], ['layer'], ['C'], ['B'], ['A'], ['C']],
       ex=['in my opinion, we will see many more of them.', 'I do not believe that printers will replace builders soon: trái với đề.', 'this seems to me the most important step.', 'Người viết không so sánh độ ấm của hai loại nhà.', 'Some architects say … I disagree: trái với đề.',
           'designs the house on a <b>computer</b>.', 'set up on metal <b>rails</b>.', 'pumped through a <b>pipe</b>.', 'a thin <b>layer</b> of concrete.',
           'For a small house, this takes about two days.', 'It uses exactly as much concrete as the walls need.', 'for families who earned very little.', 'It is whether the people inside can pay for them.'],
       post='Would you like to live in a printed house? Why or why not?'),
)

# ============================================================ c5 · Day 15 · chữa Mock test 5
NEW['c5'] = dict(
 title='Mock test 5: feedback and goals', en='Mock test 5: feedback and goals', boo='tick', unit=('9 + 10', 'Review and Mock test 5'), mins=[10, 20, 20, 20, 15, 5],
 pages='Feedback on Mock test 5 · bring your marked test: Listening, Reading, Writing Task 1 and 2, and your Speaking notes',
 path=['Mock test 5: your answers and your teacher’s comments',
       'Four scores · the hardest questions again · a better paragraph · Part 2, second try · one goal for each skill',
       'Unit 11: Starting somewhere new'],
 book='Keep your marked test in your file · Finish the pages of WB Units 9 and 10 that you have not done yet', app='Speaking app: record your new Part 2 talk about an old building that you have visited',
 cls=[
  dict(t='page', group='Results', boo='report', title='My four scores', sub='Listening, Reading, Writing and Speaking · what each score means',
       say='Mock test 5 was the first full test of this course: four listening parts and three reading passages. Let’s see what the scores tell you!',
       blocks=[{'b': 'score4', 'tag': 'Step 1', 'title': 'Write your four scores', 'key': 'mock5', 'r': '📝 Copy the scores from your test paper. They stay on this device, and you will see them again on the last page of today’s lesson.', 'rows': S40},
               {'b': 'text', 'html': '<h3>What do the numbers mean?</h3><p>Find your number of correct answers in the table. The band is on the left.</p>@bands:40:40'
                                    '<p>These bands are a guide from our centre, not an official IELTS result. For Writing and Speaking, your teacher uses the four IELTS criteria and gives you one band for each skill.</p>'
                                    '<h3>Talk to your partner</h3><ol class="cues"><li>Which reading passage gave you the most correct answers? Which one gave you the fewest?</li><li>Did you finish all three passages in 60 minutes?</li><li>Which listening part was the hardest: Part 1, 2, 3 or 4?</li></ol>'}]),
  dict(t='listen', **{'from': (60, 0)}, group='Listening', title='Listening again – Catch the traps', sub='Ten short parts of Mock test 5 · 10 gaps',
       say='In Mock test 5, the first thing that you heard was often not the answer: an old age, a price for one person, a place where you must not go.',
       rub='Listen to ten short parts of Mock test 5 again. Complete what the speakers say. Write ONE WORD OR A NUMBER for each gap.',
       pre=[['“He was ten when I promised him this course. He’s eleven now.” What do you write for his age?', ['10', '11', '10 or 11'], 1, 'was: chuyện đã qua. Đáp án là thông tin hiện tại (now).'],
            ['“It’s £150 for each person … So that’s £270 for both of you.” The form says “Price for both”. You write …', ['150', '270', '300'], 1, 'Đọc kỹ đề: price for both, không phải for each person.'],
            ['“It isn’t the answer for everybody. … But for cities near the coast, I think it’s an excellent idea.” The lecturer’s opinion comes …', ['before “But”', 'after “But”', 'in the first sentence'], 1, 'Ý kiến của người nói nằm sau But.']],
       form='<h3>Part 1 · Lakeside Sailing School</h3><table class="form"><tbody>\n'
            '<tr><th>Question 2<br>Answer: 11</th><td>“He was {1} when I promised him this course.”</td></tr>\n'
            '<tr><th>Question 5<br>Answer: 270</th><td>“It’s £ {2} for each person. But when a parent and a child come together, you get ten per cent off.”</td></tr>\n'
            '<tr><th>Question 9<br>Answer: hut</th><td>“Don’t go to the big white {3}. That’s for members only.”</td></tr></tbody></table>\n'
            '<h3>Part 2 · The open-air museum</h3><table class="form"><tbody>\n'
            '<tr><th>Question 6<br>Answer: 5</th><td>“We usually close at {4}, but there’s a wedding here tonight.”</td></tr>\n'
            '<tr><th>Question 8<br>Answer: goats</th><td>“The {5} are always hungry, and you can give them some corn.”</td></tr>\n'
            '<tr><th>Question 10<br>Answer: church</th><td>“It doesn’t stop at the {6} any more.”</td></tr></tbody></table>\n'
            '<h3>Part 3 · The new library</h3><table class="form"><tbody>\n'
            '<tr><th>Question 2<br>Answer: B, paper</th><td>“We started with an online form, but after a week, only {7} people had answered.”</td></tr>\n'
            '<tr><th>Question 10<br>Answer: C</th><td>“I sent your first draft to the {8}, and she liked it. But she isn’t the person who decides about money.”</td></tr></tbody></table>\n'
            '<h3>Part 4 · Living on water</h3><table class="form"><tbody>\n'
            '<tr><th>Question 5<br>Answer: factory</th><td>“They’re not built in the {9}. That would be too difficult.”</td></tr>\n'
            '<tr><th>Question 10<br>Answer: coast</th><td>“If you live in the {10}, you don’t need a floating house.”</td></tr></tbody></table>',
       ans=[['ten', '10'], ['150'], ['clubhouse'], ['six', '6'], ['chickens'], ['gate'], ['fifteen', '15'], ['architect'], ['harbour', 'harbor'], ['mountains']],
       ex=['Lúc hứa thì con trai mới <b>ten</b> tuổi. Bây giờ đã eleven.', '<b>£150</b> là giá cho một người. Hai cha con được giảm 10%, còn £270.', '<b>clubhouse</b> màu trắng chỉ dành cho hội viên. Điểm hẹn là blue hut ở phía sau.',
           'Thường ngày đóng cửa lúc <b>six</b>. Hôm nay có đám cưới nên khách phải ra trước five.', 'Được cho <b>chickens</b> ăn. Không được cho goats ăn.', 'Xe buýt không còn dừng ở <b>gate</b>. Bây giờ xe đi từ church.',
           'Chỉ <b>fifteen</b> người trả lời trên mạng. Hầu hết trả lời trên giấy.', '<b>architect</b> thích bản nháp, nhưng người nghe thuyết trình là director of the college.',
           'Nhà không được xây ở <b>harbour</b> mà ở factory trên đất liền.', 'Sống ở <b>mountains</b> thì không cần nhà nổi. Ý tưởng này hợp với thành phố gần coast.'],
       audio=[['Man', 'He was ten when I promised him this course. He’s eleven now, so I really must keep my promise.'],
              ['Woman', 'It’s £150 for each person. But when a parent and a child come together, you get ten per cent off. So that’s £270 for both of you.'],
              ['Woman', 'Leave your car in the car park by the main road, and walk down to the water. Don’t go to the big white clubhouse. That’s for members only. We meet at the blue hut, just behind it. You’ll see our flag.'],
              ['Woman', 'Now, a few useful facts. We usually close at six, but there’s a wedding here tonight, so please leave by five.'],
              ['Woman', 'You’ll meet some animals on your way. The chickens are always hungry, and you can give them some corn. But please don’t feed the goats. They’ve already eaten two maps and a scarf this week.'],
              ['Woman', 'And finally, the bus to the station. It doesn’t stop at the gate any more. It leaves from the church, every half an hour. Enjoy your day in the past!'],
              ['Mai', 'We started with an online form, but after a week, only fifteen people had answered. So we printed the questions and stood at the entrance for three days. Almost everybody answered on paper.'],
              ['Teacher', 'You are. It’s the most interesting part! And I have some news. I sent your first draft to the architect, and she liked it. But she isn’t the person who decides about money. The director of the college has asked you to present your results to him next month.'],
              ['Woman', 'They’re not built in the harbour. That would be too difficult. They’re built in a factory on land, and then they’re pulled to their place by a small boat. The journey is quite exciting, because some of the bridges are very low. The builders have to measure everything twice.'],
              ['Woman', 'So is this the future? It isn’t the answer for everybody. If you live in the mountains, you don’t need a floating house. But for cities near the coast, I think it’s an excellent idea. Next week, we’ll look at homes under the ground.']],
       post='Which trap caught you in the test? Show your partner the question on your test paper.'),
  dict(t='read', **{'from': (59, 'hw', 5)}, timer=12, group='Reading', title='Reading again – Find the evidence', sub='Passage 3 of Mock test 5 · 10 gaps · 12 minutes',
       say='Passage 3 gives the writer’s opinions. Look for “I think”, “in my view” and “I believe”. Today, you have twelve minutes for this passage alone.',
       pre=[['The writer says: “I think that we should be grateful for them.” The statement says that concrete and steel were important. The answer is …', ['YES', 'NO', 'NOT GIVEN'], 0, 'Người viết đồng ý: YES.'],
            ['The statement talks about prices “within ten years”. The passage only talks about prices “at the moment”. The answer is …', ['YES', 'NO', 'NOT GIVEN'], 2, 'Bài không nói gì về tương lai: NOT GIVEN.'],
            ['Summary completion: the words of the summary are …', ['different from the passage, but the missing word is the same', 'exactly the same as the passage', 'always from the first paragraph'], 0, 'Tóm tắt diễn đạt lại bài đọc. Từ cần điền lấy nguyên từ bài.']],
       ev=['I think that we should be grateful for them', 'in my view, it belongs to the past as well', 'a wooden tower costs a little more than a concrete one', 'I believe that governments must check this strictly',
           'It would also be foolish to use wood for everything', 'The parts are cut in a factory', 'this black layer protects the wood inside', 'it becomes soft in a very hot fire',
           'Because wood is much lighter than concrete', 'because there is far less noise and dust'],
       qtitle='Questions 1–10', rub='These sentences explain the answers of the test. Complete each sentence with ONE WORD from the passage.',
       qs='<div class="notes"><h3>Why was that the answer?</h3>'
          '<p><b>Test question 1: YES</b></p><ul><li>The writer thinks that we should be {1} for concrete and steel.</li></ul>'
          '<p><b>Test question 2: NO</b></p><ul><li>In the writer’s view, the fear of fire belongs to the {2}.</li></ul>'
          '<p><b>Test question 3: NOT GIVEN</b></p><ul><li>At the moment, a wooden tower costs a little {3} than a concrete one. The passage says nothing about the next ten years.</li></ul>'
          '<p><b>Test question 4: YES</b></p><ul><li>The writer believes that governments must {4} this strictly.</li></ul>'
          '<p><b>Test question 5: NO</b></p><ul><li>It would be {5} to use wood for everything.</li></ul>'
          '<p><b>Test question 7: B</b></p><ul><li>The parts are {6} in a factory.</li></ul>'
          '<p><b>Test question 8: D</b></p><ul><li>The black layer {7} the wood inside.</li></ul>'
          '<p><b>Test question 9: A</b></p><ul><li>Steel becomes {8} in a very hot fire.</li></ul>'
          '<p><b>Test question 13: foundations</b></p><ul><li>The foundations can be smaller because wood is much {9} than concrete.</li></ul>'
          '<p><b>Test question 14: neighbours</b></p><ul><li>The neighbours suffer less because there is far less noise and {10}.</li></ul></div>',
       ans=[['grateful'], ['past'], ['more'], ['check'], ['foolish'], ['cut'], ['protects'], ['soft'], ['lighter'], ['dust']],
       ex=['we should be <b>grateful</b> for them: người viết công nhận vai trò của bê tông và thép: YES.', 'Nỗi sợ thuộc về quá khứ (<b>past</b>): theo người viết, không cần sợ nữa: NO.',
           'Bài chỉ nói hiện nay đắt hơn một chút (a little <b>more</b>). Không nói gì về mười năm tới: NOT GIVEN.', 'governments must <b>check</b> this strictly = should control where the wood comes from: YES.',
           '<b>foolish</b>: dại dột. Người viết không muốn dùng gỗ cho mọi thứ: NO.', 'are <b>cut</b> in a factory = are prepared in a factory.', 'this black layer <b>protects</b> the wood inside = are protected by a black layer.',
           'becomes <b>soft</b> in a very hot fire = at very high temperatures.', 'Gỗ <b>lighter</b> hơn bê tông nên foundations nhỏ hơn.', 'Ít noise và <b>dust</b> hơn nên neighbours đỡ khổ.'],
       post='Look at your test paper. For each wrong answer in Passage 3, underline the evidence in the passage.'),
  dict(t='page', group='Writing', boo='write', title='Writing – My weakest paragraph, again', sub='Use your teacher’s comments · rewrite one paragraph of Mock test 5',
       say='Do not rewrite the whole test. Choose the one paragraph that lost the most marks, and make it strong.',
       blocks=[{'b': 'text', 'html': '<h3>Three steps</h3><ol class="cues"><li><b>Read</b> all your teacher’s comments on Task 1 and Task 2.</li><li><b>Choose</b> the paragraph with the most comments. It can be from Task 1 or from Task 2.</li>'
                                    '<li><b>Ask</b> four questions about this paragraph:</li></ol><ul class="cues"><li>Does it do its job? (introduction, overview, body or conclusion)</li><li>Task 1: is every stage of the diagram there, in the right order? Task 2: is there only one view in each body paragraph?</li>'
                                    '<li>Does it have at least two formulas of Units 9 and 10?</li><li>Are the passive verbs correct: <b>is collected</b>, <b>are removed</b>?</li></ul>'},
               {'b': 'write', 'tag': 'Rewrite', 'title': 'My new paragraph', 'min': 50, 'model': '@mock', 'of': 60,
                'task': '<p><b>Task 1:</b> The diagram below shows how used paper is recycled.</p>'
                        '<p><b>Task 2:</b> Some people believe that governments should make laws to stop people from wasting water. Others think that it is better to teach people how to save it. Discuss both views and give your own opinion.</p><p>Rewrite <b>ONE</b> paragraph of your test.</p>',
                'steps': [('My teacher’s comments', 'Copy the two most important comments about this paragraph.', 8), ('My new paragraph', 'Write the whole paragraph again. Change every sentence that your teacher marked.', 42)],
                'check': ['I chose the paragraph with the most comments', 'I changed every sentence that my teacher marked', 'I used at least two formulas of Units 9 and 10', 'I checked my verbs and my spelling']}]),
  dict(t='page', group='Speaking', boo='speak', title='Speaking Part 2 – Second try', sub='The cue card of Mock test 5 again · with ideas and a sample answer',
       say='Same card, better talk! Look at your teacher’s notes, plan with the table, then speak for two full minutes.',
       blocks=[{'b': 'text', 'html': '<h3>Before you speak again</h3><ol class="cues"><li>Read your teacher’s Speaking notes. What was the main problem: time, ideas, words or grammar?</li><li>In the table below, choose one idea in each box.</li>'
                                    '<li>Tell your partner what you are going to do better this time.</li></ol>'},
               {'b': 'cue', 'name': 'Mock test 5 · Part 2 again', 'title': 'Describe an old building that you have visited.', 'last': 'how you felt when you were there',
                'points': [('Where it is', ['It is| in the centre of Hanoi, about two kilometres from Hoan Kiem Lake.', 'I visited it| with my class two years ago.']),
                           ('What it looks like', ['It looks like| a quiet garden behind a high brick wall.', 'There are| five courtyards and wooden halls with red columns.']),
                           ('What it was used for', ['In the past, it was| the first university in Vietnam.', 'Students used to| study there for the royal exams.'])],
                'aime': (['I felt calm and proud for| two reasons.'],
                         ['It is| almost a thousand years old.', 'It has been| carefully restored.', 'There is| no noise from the traffic inside.'],
                         ['I felt| far away from the busy city.', 'I admired| the old roofs and the stone tablets.', 'Personally, I think| every student should see it once.'],
                         ['For example,| the names of the best students are still written on stone.', 'In the past,| only a few young men could study there.', 'Nowadays,| students visit it before important exams.', 'In the future,| I want to take my foreign friends there.']),
                'sample': '**It is** in the centre of Hanoi, about two kilometres from Hoan Kiem Lake. It is called the Temple of Literature, and **I visited it** with my class two years ago.\n'
                          '**It looks like** a quiet garden behind a high brick wall. **There are** five courtyards and wooden halls with red columns.\n'
                          '**In the past, it was** the first university in Vietnam, and **students used to** study there for the royal exams.\n'
                          '**I felt calm and proud for** two reasons. **It is** almost a thousand years old, and **it has been** carefully restored. **I felt** far away from the busy city, and **I admired** the old roofs and the stone tablets.\n'
                          '**For example,** the names of the best students are still written on stone. **In the past,** only a few young men could study there. **Nowadays,** students visit it before important exams, and **in the future,** I want to take my foreign friends there.'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>Your partner checks</h3><ul class="cues"><li>The talk is longer than in the test. Aim for two minutes.</li><li>All four points are there.</li><li>There are at least two passive verbs (<b>was built</b>, <b>was used</b>, <b>has been restored</b>), one <b>used to</b> and three words of Units 9 and 10.</li></ul>'
                                    '<p>Then change roles.</p>'}]),
  dict(t='page', group='Goals', boo='trophy', title='My goals for Mock test 6', sub='One small goal for each skill',
       say='A good goal is small and clear. “I will read the form before I write a number” is better than “I will listen better”.',
       blocks=[{'b': 'score4', 'tag': 'Now', 'title': 'My scores in Mock test 5', 'key': 'mock5', 'r': '📝 These are the scores that you wrote at the start of the lesson. You can still change them.', 'rows': S40},
               {'b': 'write', 'tag': 'Next', 'title': 'One goal for each skill', 'min': 24,
                'task': '<p>Write <b>one goal for each skill</b> for the next four weeks. Start with <b>I will …</b></p><p><b>Good goals are small and clear:</b></p>'
                        '<ul><li>I will wait until the speaker has finished before I write a number.</li><li>I will underline “I think” and “in my view” in every passage with opinions.</li><li>I will write the overview of a process before I describe the stages.</li>'
                        '<li>I will give a direct answer, an explanation and an example in every Part 3 answer.</li></ul>',
                'steps': [('Listening', 'What cost you marks: Part 4, numbers that changed or spelling?', 6), ('Reading', 'Time, Passage 3, Yes / No / Not Given or sentence endings?', 6),
                          ('Writing', 'Look at your teacher’s comments again.', 6), ('Speaking', 'Longer answers, better words or clearer sounds?', 6)],
                'check': ['Each goal starts with <b>I will</b>', 'Each goal says what I will do and how often', 'I showed my goals to my teacher'],
                'model': '<p><b>Listening:</b> I will listen to one short lecture in English every week and write ten key words.</p><p><b>Reading:</b> I will do one passage with opinions every weekend and stop after twenty minutes.</p>'
                         '<p><b>Writing:</b> I will check every passive verb before I submit a process report.</p><p><b>Speaking:</b> I will record one Part 2 talk every week and check that it is two minutes long.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='tick', title='Reading skills – One word only', sub='Sentence completion and summary completion: copy the word from the text · 20 questions',
       say='In Mock test 5, you completed sentences and a summary with ONE WORD from the passage. Find the place first, then copy the word exactly!',
       blocks=[{'b': 'text', 'html': '<h3>Text 1 · A house of snow</h3><p>In the far north of Canada, hunters used to build a house in about an hour. They used the only material that they had: snow. With a long knife, the builder cut hard blocks out of the ground and laid them in a circle. '
                                    'Each row leaned a little more towards the middle, until the walls met in a dome. Snow is full of air, so it keeps the heat inside. The entrance was a low tunnel, because cold air is heavy and stays near the floor. '
                                    'The family slept on a high platform, where the air was warmest, and a small hole in the roof let the smoke out. When it was minus forty outside, the temperature inside could reach sixteen degrees.</p>'},
               {'b': 'set', 'tag': 'Text 1', 'title': 'Complete the sentences · 10 questions', 'r': '🔎 Write ONE WORD from the text in each gap.',
                'qs': [('A snow house could be built in about an [[hour]].', 'build a house in about an hour.'),
                       ('The builder cut the blocks with a long [[knife]].', 'With a long knife.'),
                       ('The blocks were cut out of the [[ground]].', 'cut hard blocks out of the ground.'),
                       ('The first blocks were laid in a [[circle]].', 'laid them in a circle.'),
                       ('At the top, the walls met in a [[dome]].', 'until the walls met in a dome.'),
                       ('Snow keeps the heat inside because it is full of [[air]].', 'Snow is full of air.'),
                       ('People entered the house through a low [[tunnel]].', 'The entrance was a low tunnel.'),
                       ('Cold air stays near the [[floor]].', 'cold air is heavy and stays near the floor.'),
                       ('The family slept on a high [[platform]].', 'slept on a high platform.'),
                       ('The smoke left the house through a small [[hole]].', 'a small hole in the roof let the smoke out.')]},
               {'b': 'text', 'html': '<h3>Text 2 · The cardboard cathedral</h3><p>In 2011, an earthquake destroyed the stone cathedral of Christchurch, a city in New Zealand. The city needed a new one quickly, and a Japanese architect offered a surprising design. '
                                    'The roof of his building is made of 98 huge cardboard tubes. They are covered with a special liquid which protects them from rain and fire. The walls stand on eight steel containers, which are used as offices and a kitchen. '
                                    'The cathedral was opened in 2013, and it has seats for 700 people. A large triangle of coloured glass at the front fills the hall with light. It was planned as a temporary building, but it should last for fifty years.</p>'},
               {'b': 'set', 'tag': 'Text 2', 'title': 'Complete the summary · 10 questions', 'r': '🔎 The summary uses other words than the text. Write ONE WORD OR A NUMBER from the text in each gap.',
                'qs': [('The old cathedral was made of [[stone]].', 'the stone cathedral.'),
                       ('It was ruined by an [[earthquake]].', 'an earthquake destroyed the stone cathedral. ruined = destroyed.'),
                       ('The new building was designed by an [[architect]] from Japan.', 'a Japanese architect.'),
                       ('Its roof consists of large tubes of [[cardboard]].', 'made of 98 huge cardboard tubes. consists of = is made of.'),
                       ('A special [[liquid]] keeps the tubes safe from water and flames.', 'covered with a special liquid which protects them from rain and fire.'),
                       ('Under the walls, there are eight [[containers]] of steel.', 'The walls stand on eight steel containers.'),
                       ('There are offices and a [[kitchen]] in them.', 'used as offices and a kitchen.'),
                       ('The cathedral has room for [[700]] people.', 'seats for 700 people.'),
                       ('The light comes through coloured [[glass]] at the front.', 'A large triangle of coloured glass.'),
                       ('The building was meant to be [[temporary]], but it should stand for half a century.', 'planned as a temporary building. half a century = fifty years.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing Task 2 – Rent or buy? (Body 2 and conclusion)', sub='Formulas 5–9 and 11 · 12 questions · finish the essay of Day 11',
       say='On Day 11, you wrote the introduction and Body 1. Today, you add the second view and your own opinion!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'The second view, my opinion and the conclusion · 12 questions',
                'qs': [('On the other [[hand]], there are also strong arguments for buying a home.', 'Công thức 7: On the other hand, …'),
                       ('There are also strong arguments ___ buying a home.', 'for|of|about', 'Công thức 7: strong arguments for …'),
                       ('People who rent pay every month for years, ___ owners pay for something that will be theirs one day.', 'whereas|because|so', 'Công thức 8: whereas so sánh hai nhóm người.'),
                       ('Owners can ___ the kitchen or paint the walls without asking anybody.', 'change|to change|changing', 'Công thức 5: can + V nguyên mẫu.'),
                       ('They do not [[have]] to move when the owner wants the flat back.', 'Công thức 5: do not have to + V.'),
                       ('For [[instance|example]], my parents bought a small flat twenty years ago.', 'Công thức 6: For instance, … · For example, …'),
                       ('[[Although|Though]] it was hard at the beginning, today they pay nothing for their home.', 'Công thức 8: Although + câu, + câu.'),
                       ('Personally, I would rather ___ a small flat than rent a big one.', 'buy|to buy|buying', 'Công thức 9: would rather + V nguyên mẫu.'),
                       ('Personally, I would rather buy a small flat [[than]] rent a big one.', 'Công thức 9: would rather … than …'),
                       ('In conclusion, [[both]] renting and buying have advantages.', 'Công thức 11: both … have advantages.'),
                       ('[[While|Although]] renting is the better choice for young people who move often, I believe that a family should try to buy a home.', 'Công thức 11: While …, I believe that …'),
                       ('~In my opinion, owning a home makes a family feel safe.', 'Công thức 9: In my opinion, …')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write Body 2 and the conclusion', 'min': 110,
                'task': '<p><b>Some people think that it is better to rent a home. Others believe that everybody should try to buy one. Discuss both views and give your own opinion.</b></p>'
                        '<p>You wrote the introduction and Body 1 on Day 11. Now write <b>Body 2</b> (view 2 and your own opinion) and the <b>conclusion</b>.</p>',
                'steps': [['Body 2: view 2 and my opinion', '**On the other hand, there are also strong arguments for** … **whereas** … **They can** … **For instance,** … **Although** … **In my opinion,** … **Personally, I would rather** … **than** …', 80],
                          ['Conclusion', '**In conclusion, both** … **have advantages. While** … **, I believe that** …', 30]],
                'check': ['Body 2 gives the second view, not the view of Body 1', 'One sentence with <b>whereas</b> or <b>although</b>', 'My own opinion is clear', 'No new ideas in the conclusion'],
                'model': '<p>On the other hand, there are also strong arguments for buying a home. First of all, the money is not lost. People who rent pay every month for years, whereas owners pay for something that will be theirs one day. '
                         'Owners can also change the kitchen or paint the walls without asking anybody, and they do not have to move when the owner wants the flat back. For instance, my parents bought a small flat twenty years ago. '
                         'Although it was hard at the beginning, today they pay nothing for their home. In my opinion, owning a home makes a family feel safe. Personally, I would rather buy a small flat than rent a big one.</p>'
                         '<p>In conclusion, both renting and buying have advantages. While renting is the better choice for young people who move often, I believe that a family should try to buy a home as soon as it can.</p>'}]),
  dict(t='dict', title='Wait for the last number', segs=[[['Teacher', 'In Mock test 5, the first number was often a [[trap]].']], [['Student', 'I wrote the price for one [[person]].']],
                                                       [['Teacher', 'Then your goal is to read the form more [[carefully]].']], [['Student', 'I will wait until the speaker has [[finished]].']],
                                                       [['Student', 'I will look for the writer’s [[opinion]], too.']], [['Teacher', 'Excellent. See you at Mock test [[six]]!']]]),
  dict(t='warm', title='Word review', sub='12 words of Units 9 and 10', say='Twelve words about water and buildings. You will need them again in the second half of the course!',
       words=['drought', 'shortage', 'filter', 'evaporate', 'supply', 'essential', 'spacious', 'structure', 'construct', 'demolish', 'preserve', 'temporary'])],
 lis=dict(t='listen', title='Extra listening – Homes under the ground', sub='Note completion · 10 questions', say='This is like Part 4 of the test: one lecturer, no breaks. Read the notes first and guess the kind of word!',
       rub='Complete the notes. Write ONE WORD OR A NUMBER for each answer.',
       pre=[['This is like Part 4: one person gives a talk. How often does somebody else speak?', ['never', 'after each part', 'twice'], 0, 'Part 4 là bài giảng liền một mạch, không có ai ngắt lời.'],
            ['Gap 3 – “found by a boy in ___”. What kind of answer is it?', ['a year', 'a name', 'an adjective'], 0, 'in + năm.'],
            ['Gap 5 – you will hear “forty”, “fifty” and one more number. Which one do you need?', ['the temperature outside', 'the temperature in the homes', 'the age of the boy'], 1, 'Đọc kỹ ghi chú: temperature in the homes.']],
       form='<div class="notes"><h3>Homes under the ground</h3><p><b>An example from Australia</b></p><ul><li>a small town in the {1}</li><li>it exists because of opals, which are valuable {2}</li><li>the first opals were found by a boy in {3}</li>'
            '<li>about {4} of the inhabitants live under the ground</li><li>temperature in the homes: about {5} degrees all year</li></ul>'
            '<p><b>How the homes are built</b></p><ul><li>they are dug into the side of a {6}</li><li>tall pipes bring fresh {7} to the rooms at the back</li></ul>'
            '<p><b>Advantages</b></p><ul><li>no heating and no air conditioning, so the {8} are low</li><li>dark and quiet: people {9} very well</li></ul>'
            '<p><b>A problem</b></p><ul><li>only the rooms at the front have {10}</li></ul></div>',
       ans=[['desert'], ['stones'], ['1915'], ['half'], ['23', 'twenty-three'], ['hill'], ['air'], ['bills'], ['sleep'], ['windows']],
       ex=['a small town in the Australian <b>desert</b>.', 'They’re valuable <b>stones</b> that shine in many colours.', 'In <b>1915</b>, a boy of fourteen found some of them.', 'about <b>half</b> of the inhabitants live under the ground.',
           'about <b>23</b> degrees all year. Forty và fifty là nhiệt độ ngoài trời.', 'dug into the side of a <b>hill</b>.', 'They bring fresh <b>air</b> into the rooms at the back.', 'so their <b>bills</b> are very low.',
           'they <b>sleep</b> better there than anywhere else.', 'Only the rooms at the front have <b>windows</b>.'],
       audio=[['Woman', 'Good afternoon. Last week, we went out onto the water and looked at floating homes. Today, as I promised, we’re going down. Why would anyone choose to live under the ground? In most cases, the answer is the climate.'],
              ['Woman', 'Our example today is Coober Pedy, a small town in the Australian desert. The nearest big city is more than eight hundred kilometres away. In summer, the temperature often climbs above forty degrees, and on some days, it’s close to fifty.'],
              ['Woman', 'The town exists because of opals. They’re valuable stones that shine in many colours. In 1915, a boy of fourteen found some of them on the ground while he was looking for water. A few years later, hundreds of men were digging there.'],
              ['Woman', 'These men soon noticed something. In their mines, it was pleasantly cool. So they stopped building houses and started to dig them. Today, about half of the inhabitants live under the ground. And the temperature in their homes is about 23 degrees all year, in January and in July.'],
              ['Woman', 'How is such a home built? Nobody digs straight down. The homes are dug into the side of a hill, so you walk in through a normal front door. The kitchen and the living room are near the entrance, and the bedrooms are at the back, deep inside the rock.'],
              ['Woman', 'Of course, people need to breathe. That’s why every home has tall pipes, which look like chimneys from outside. They bring fresh air into the rooms at the back.'],
              ['Woman', 'What are the advantages? The owners need no heating in winter and no air conditioning in summer, so their bills are very low. The homes are also dark and completely quiet. Many people say that they sleep better there than anywhere else.'],
              ['Woman', 'There are problems as well. Only the rooms at the front have windows, so some people miss the daylight. And the rock produces a lot of dust, so the walls have to be painted with a special liquid.'],
              ['Woman', 'So are underground homes a good idea for the rest of us? In my opinion, they’re an excellent solution for hot, dry regions. In a wet country, though, your bedroom would soon be a swimming pool. Next week, we’ll look at homes that are made of earth.']],
       post='Would you like to live under the ground? Give one reason.'),
 red=dict(t='read', timer=20, title='Extra reading – The bridges that grow', sub='Matching information, Summary completion, True / False / Not Given · 13 questions · 20 minutes',
       say='Three task types of Mock test 5 in one passage. In “Which paragraph?”, the questions do not follow the order of the passage!',
       pre=[['“Which paragraph contains the following information?” The questions follow …', ['the order of the passage', 'no order', 'the order of the alphabet'], 1, 'Dạng Matching information không theo thứ tự bài đọc.'],
            ['In a summary, the missing words come …', ['from the passage, without changes', 'from your own ideas', 'from the title only'], 0, 'Từ cần điền lấy nguyên từ bài đọc.'],
            ['A statement is NOT GIVEN when …', ['the passage says the opposite', 'the passage does not say if it is true', 'the statement has a number in it'], 1, 'NOT GIVEN: bài không cho biết điều đó đúng hay sai.']],
       ptitle='The bridges that grow',
       text='<p><b>A</b> &nbsp;In the hills of Meghalaya, in the north-east of India, it rains more than almost anywhere else on Earth. One village there receives more than eleven metres of rain in a year. During the summer months, small streams become wild rivers in a few hours, and the villages on the steep hills are cut off from each other. For centuries, the Khasi people who live there had the same problem: <span class="ev" data-q="4">every bridge that they built from wood or bamboo went soft and broke after two or three wet seasons</span>.</p>\n'
            '<p><b>B</b> &nbsp;Their answer was to stop building bridges and to start growing them. On the banks of the rivers grows a kind of rubber tree with strong roots that hang down from its branches. <span class="ev" data-q="6">The villagers cut the trunk of a palm tree in half</span> and take out the inside, so that it becomes a long, empty pipe. They lay it across the river and <span class="ev" data-q="2">guide the young roots through it</span>. The roots slowly grow towards the other side, <span class="ev" data-q="7">where they are planted in the ground</span>. Over the years, more roots are tied together, <span class="ev" data-q="8">stones are placed in the gaps to make a path</span>, and thinner roots are trained to form handrails.</p>\n'
            '<p><b>C</b> &nbsp;Nothing about this is fast. <span class="ev" data-q="9">It takes about fifteen years before a bridge can carry a person</span>, and the people who plant the roots know that they are working for their children rather than for themselves. But a root bridge has an advantage that no other bridge has: <span class="ev" data-q="10">it does not get weaker with age</span>. As long as the tree is healthy, the roots become thicker, and the bridge becomes stronger every year. <span class="ev" data-q="11">Some of the bridges are thought to be several hundred years old</span>, and <span class="ev" data-q="5">the strongest can carry fifty people at the same time</span>. The longest are more than fifty metres long, and in one village, there is even a bridge with two levels, one above the other.</p>\n'
            '<p><b>D</b> &nbsp;For a long time, the outside world knew nothing about these bridges. Then photographs of them appeared, and tourists began to arrive. They bring money to villages that have very little: families rent out rooms, and young people work as guides. But success has a price. The bridge with two levels now receives thousands of visitors a year, and <span class="ev" data-q="1">too many feet damage the young roots</span>. In some villages, <span class="ev" data-q="13">people have started to build steel bridges instead, because nobody wants to wait fifteen years</span>.</p>\n'
            '<p><b>E</b> &nbsp;Fortunately, the old skill is not lost. In several villages, young people are learning it from their grandparents, and new bridges have been started. In 2022, India proposed the bridges for the UNESCO list of World Heritage sites. <span class="ev" data-q="3">Researchers from a German university have measured the bridges</span>, because they want to use living trees in the cities of the future. A structure that repairs itself, grows stronger and costs almost nothing is a dream for any architect. The Khasi have had one for centuries.</p>',
       qtitle='Questions 1–5', rub='Which paragraph contains the following information? Write the correct letter, A–E.',
       qs='<p>{1} an example of harm that is caused by visitors</p><p>{2} a description of how the roots are led across the water</p><p>{3} a mention of scientific interest from another continent</p>'
          '<p>{4} the reason why ordinary bridges did not last</p><p>{5} the number of people that a bridge can hold</p>'
          '<h3>Questions 6–10</h3><p>Complete the summary. Choose ONE WORD ONLY from the passage for each answer.</p>'
          '<div class="notes"><h3>How a root bridge is made</h3><p>First, the trunk of a {6} tree is cut in half and emptied. It is laid across the river, and young roots are led through it. When they reach the other side, they are planted in the {7}. '
          'Later, {8} are put in the gaps, so that people can walk on the bridge. After about {9} years, the bridge is ready. Unlike other bridges, it does not become weaker with {10}.</p></div>'
          '<h3>Questions 11–13</h3><p>Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{11:no} In this region, bamboo bridges last longer than root bridges.</p>{11:tf}</div><div class="tfq"><p>{12:no} The bridge with two levels was grown by one family.</p>{12:tf}</div>'
          '<div class="tfq"><p>{13:no} Some villages have chosen steel bridges because they take less time.</p>{13:tf}</div>',
       ans=[['D'], ['B'], ['E'], ['A'], ['C'], ['palm'], ['ground'], ['stones'], ['fifteen', '15'], ['age'], ['FALSE'], ['NOT GIVEN'], ['TRUE']],
       ex=['too many feet damage the young roots: đoạn <b>D</b>.', 'guide the young roots through it: đoạn <b>B</b>.', 'Researchers from a German university: đoạn <b>E</b>.', 'went soft and broke after two or three wet seasons: đoạn <b>A</b>.', 'can carry fifty people at the same time: đoạn <b>C</b>.',
           'cut the trunk of a <b>palm</b> tree in half.', 'planted in the <b>ground</b>.', '<b>stones</b> are placed in the gaps to make a path.', 'It takes about <b>fifteen</b> years.', 'it does not get weaker with <b>age</b>.',
           'Cầu tre hỏng sau hai, ba mùa mưa. Cầu rễ cây tồn tại hàng trăm năm: trái với đề.', 'Bài không nói ai đã trồng cây cầu hai tầng.', 'nobody wants to wait fifteen years: cầu thép làm nhanh hơn.'],
       post='Would you plant something that only your children can use? Tell your partner.'),
)

# ============================================================ p11 · Day 20 · luyện đề Unit 11
NEW['p11'] = dict(
 title='Unit 11 Test practice', en='Unit 11 Test practice', boo='quiz', unit=(11, 'Starting somewhere new'), mins=[6, 20, 24, 20, 20],
 pages='Test practice with the words, question types and formulas of Unit 11 · no new words · bring your report about the newcomers to Marlow',
 path=['The words of Unit 11 · form and table completion · True / False / Not Given · Formulas 1–12',
       'One Listening part · one Reading passage in 20 minutes · a better body paragraph · Speaking Parts 1, 2 and 3 in pairs',
       'Unit 11 Challenge: a full report about two charts in 20 minutes'],
 book='Finish Complete 5–6.5 WB pages 6–11 if you have not done them yet', app='Speaking app: Part 2, a time when you were new somewhere',
 cls=[
  dict(t='warm', title='Warm-up – Words for today’s test', sub='10 words of Unit 11 that you will meet in today’s test', say='No new words today! Say each word before you turn the card over.',
       words=['surname', 'nationality', 'occupation', 'current', 'permanent', 'contact', 'flatmate', 'newcomer', 'foreign', 'abroad']),
  dict(t='listen', once=True, group='Listening', title='Listening – A bank account for a newcomer', sub='Test practice · Form completion, Multiple choice · 10 questions · listen once',
       say='A student who has just arrived opens her first bank account. Read the form for 30 seconds, then listen once.',
       rub='Questions 1–7: complete the form. Write ONE WORD OR A NUMBER for each answer. Questions 8–10: choose the correct letter, A, B or C.',
       pre=[['Gap 1 – “Surname”. The speaker will probably …', ['spell it', 'say it very fast', 'not say it'], 0, 'Tên riêng thường được đánh vần.'],
            ['Gap 2 – the date of arrival. You hear two dates. Which one do you write?', ['the first one', 'the one that the clerk writes on the form', 'both'], 1, 'Nghe tới khi nhân viên chốt lại thông tin.'],
            ['Gap 6 – “Money paid in today”. You will hear a minimum and another number. You need …', ['the minimum', 'the money that she really pays in', 'the monthly cost'], 1, 'Đọc kỹ nhãn: money paid in today.']],
       form='<h3>Questions 1–7</h3><h3>Westgate Bank – New account</h3><table class="form"><tbody><tr><th>Surname</th><td>{1}</td></tr><tr><th>Nationality</th><td>Vietnamese</td></tr><tr><th>Date of arrival</th><td>{2} September</td></tr>'
            '<tr><th>Occupation</th><td>student of {3}</td></tr><tr><th>Current address</th><td>Flat 6, 27 {4} Road</td></tr><tr><th>Kind of account</th><td>{5} account</td></tr><tr><th>Money paid in today</th><td>£ {6}</td></tr>'
            '<tr><th>Contact number</th><td>07700 {7}</td></tr></tbody></table>'
            '<h3>Questions 8–10</h3><div class="tfq mc"><p>{8:no} What must Mai bring to the bank tomorrow?</p><p>A. her passport<br>B. a letter from her college<br>C. a photo</p>{8:abc}</div>'
            '<div class="tfq mc"><p>{9:no} When will her bank card arrive?</p><p>A. in three days<br>B. in a week<br>C. in ten days</p>{9:abc}</div>'
            '<div class="tfq mc"><p>{10:no} Why did Mai choose this bank?</p><p>A. It is next to her college.<br>B. Her flatmate recommended it.<br>C. It is the biggest bank in the city.</p>{10:abc}</div>',
       ans=[['Vuong'], ['3', '3rd', 'third'], ['tourism'], ['Abbey'], ['student'], ['50', 'fifty'], ['900 481', '900481'], ['B'], ['C'], ['B']],
       ex=['V, U, O, N, G.', 'Máy bay cất cánh ngày 2nd, nhưng dấu trong hộ chiếu là ngày <b>3rd</b>.', 'I’m doing a course in <b>tourism</b>.', 'A, double B, E, Y.', 'The basic account mất phí. Mai chọn <b>student</b> account.',
           'Tối thiểu là twenty. Mai nộp <b>fifty</b>.', '07700 <b>900 481</b>.', 'please bring the letter from your college tomorrow. Hộ chiếu đã xem rồi, ảnh thì không cần.', 'Thường là a week, nhưng lần này là <b>ten days</b>.',
           'my flatmate has been with you for two years. Ngân hàng cạnh trường là ngân hàng khác.'],
       audio=[['Man', 'Good morning. Welcome to Westgate Bank. How can I help you?'], ['Mai', 'Good morning. I arrived in this country two weeks ago, and I’d like to open a bank account.'],
              ['Man', 'Of course. Let me fill in the form with you. What’s your surname?'], ['Mai', 'It’s Vuong. That’s V, U, O, N, G.'],
              ['Man', 'Thank you, Miss Vuong. And your nationality?'], ['Mai', 'I’m Vietnamese.'],
              ['Man', 'When did you arrive? I need the exact date.'], ['Mai', 'My flight left on the 2nd of September, but it landed after midnight. So the stamp in my passport says the 3rd.'],
              ['Man', 'Then we’ll write the 3rd of September. What’s your occupation?'], ['Mai', 'I’m a student. I’m doing a course in tourism at the city college.'],
              ['Man', 'And your current address?'], ['Mai', 'Flat 6, 27 Abbey Road. Abbey is A, double B, E, Y.'],
              ['Man', 'Is that a permanent address?'], ['Mai', 'For this year, yes. I share the flat with two other students.'],
              ['Man', 'Fine. Now, we have two kinds of account for you. The basic account costs five pounds a month. The student account is free, but you have to show us a letter from your college.'],
              ['Mai', 'Then I’ll take the student account, please.'],
              ['Man', 'Good choice. You need to pay in some money today to open it. The minimum is twenty pounds.'], ['Mai', 'I’ve got fifty with me. Can I pay in all of it?'],
              ['Man', 'Certainly. I’ll write fifty. And a number where we can contact you?'], ['Mai', 'It’s 07700 900 481.'],
              ['Man', 'Thank you. Now, I’ve already seen your passport, so you don’t need to bring that again. But please bring the letter from your college tomorrow. A photo isn’t necessary.'],
              ['Mai', 'All right. And when will I get my bank card?'],
              ['Man', 'It usually takes a week. But it’s the start of term, and we’re very busy, so it will be ten days this time. We’ll send it to your flat.'],
              ['Mai', 'That’s fine.'], ['Man', 'May I ask why you chose us? There’s a bigger bank right next to your college.'],
              ['Mai', 'I know. But my flatmate has been with you for two years, and she told me that the staff here are very patient with newcomers.'],
              ['Man', 'That’s kind of her. We do our best.']],
       post='What does a newcomer have to do in the first week? Make a list of five things with your partner.'),
  dict(t='read', timer=20, group='Reading', title='Reading – The island of hope and tears', sub='Test practice · True / False / Not Given, Table completion, Multiple choice · 13 questions · 20 minutes',
       say='One passage, 13 questions, 20 minutes, like in the test. In the table, write the word exactly as it is in the passage.',
       pre=[['Table completion: the answers in the table usually follow …', ['the order of the passage', 'the alphabet', 'no order'], 0, 'Các ô trong bảng đi theo thứ tự bài đọc.'],
            ['“Write ONE WORD OR A NUMBER.” Which answer is wrong?', ['29', 'chalk', 'the doctors'], 2, 'the doctors là hai từ.'],
            ['The statement is about something that the passage never mentions. You choose …', ['TRUE', 'FALSE', 'NOT GIVEN'], 2, 'Bài không nhắc tới: NOT GIVEN.']],
       ptitle='The island of hope and tears',
       text='<p>For more than sixty years, a small island in the harbour of New York was the door to a new life. Between 1892 and 1954, about twelve million people passed through the buildings on Ellis Island, where the United States checked newcomers before it let them in. The first of them was Annie Moore, a teenage girl from Ireland, <span class="ev" data-q="1">who arrived with her two younger brothers</span> on the first of January 1892. She was given a gold coin as a welcome. Today, it is said that about four in ten Americans have at least one relative who came through the island.</p>\n'
            '<p>Not everybody had to go there. Passengers who had paid for the first or second class <span class="ev" data-q="2">were checked quickly on the ship</span> and could walk straight into the city. The inspectors believed that a person who could afford an expensive ticket would not become a problem for the country. Ellis Island was for the others: the poor travellers of the third class, who had spent a week or more at the bottom of the ship. They were taken to the island by ferry, often after hours of waiting.</p>\n'
            '<p>Inside the main building, the newcomers first <span class="ev" data-q="6">left their luggage in the baggage room</span> on the ground floor. Then they climbed a long staircase to the Great Hall. They did not know that the test had already begun. <span class="ev" data-q="7">Doctors stood at the top and watched them.</span> Anyone who was out of breath or walked with difficulty <span class="ev" data-q="8">received a letter in chalk</span> on his or her coat: H for the heart, E for the eyes. These people were taken aside for a longer examination. For the others, the “six-second examination” was over. In the Great Hall, they waited on long wooden benches until an inspector called them. With the help of a translator, <span class="ev" data-q="9">he asked 29 questions</span>: What is your name? What is your occupation? How much money do you have? The answers had to be the same as those on the list of the ship.</p>\n'
            '<p>For most people, <span class="ev" data-q="10">the whole visit lasted between three and five hours</span>, and <span class="ev" data-q="4">about ninety-eight per cent of them were allowed to enter the country</span>. Downstairs, they could change their money and buy railway tickets to every part of the continent. Friends and relatives were waiting at a place that was soon called the “kissing post”. The other two per cent were sent back across the ocean, <span class="ev" data-q="11">usually because of a serious illness or because the inspectors thought that they would not be able to work</span>. For these families, who had often sold everything that they owned to pay for the journey, Ellis Island was not the island of hope. It was the “island of tears”.</p>\n'
            '<p>After 1924, new laws limited the number of newcomers, and <span class="ev" data-q="12">they were checked in their own countries before they left</span>. The island became quieter, and in 1954, it closed. For thirty years, the buildings stood empty, and the rain came through the roofs. Then they were restored, and in 1990, <span class="ev" data-q="5">the main building opened again as a museum</span>. Visitors can sit on the benches of the Great Hall, climb the same stairs and <span class="ev" data-q="13">search the lists of the ships for the names of their great-grandparents</span>. Many of them cry when they find one.</p>',
       qtitle='Questions 1–5', rub='Choose TRUE, FALSE or NOT GIVEN.',
       qs='<div class="tfq"><p>{1:no} Annie Moore travelled to America alone.</p>{1:tf}</div><div class="tfq"><p>{2:no} First-class passengers were inspected on Ellis Island.</p>{2:tf}</div>'
          '<div class="tfq"><p>{3:no} Most third-class passengers came from Italy.</p>{3:tf}</div><div class="tfq"><p>{4:no} Most newcomers were allowed into the country.</p>{4:tf}</div>'
          '<div class="tfq"><p>{5:no} The main building is open to the public today.</p>{5:tf}</div>'
          '<h3>Questions 6–9</h3><p>Complete the table. Choose ONE WORD OR A NUMBER from the passage for each answer.</p>'
          '<table class="qt2"><thead><tr><th>Place</th><th>What happened there</th></tr></thead><tbody><tr><th>the baggage room</th><td>newcomers left their {6}</td></tr><tr><th>the staircase</th><td>{7} watched how people climbed</td></tr>'
          '<tr><th>the top of the stairs</th><td>people with a health problem got a letter in {8} on their coat</td></tr><tr><th>the Great Hall</th><td>an inspector asked {9} questions</td></tr></tbody></table>'
          '<h3>Questions 10–13</h3><p>Choose the correct letter, A, B or C.</p>'
          '<div class="tfq mc"><p>{10:no} How long did most people spend on the island?</p><p>A. one night<br>B. about a week<br>C. a few hours</p>{10:abc}</div>'
          '<div class="tfq mc"><p>{11:no} Why were some people sent back?</p><p>A. They had no ticket.<br>B. They were ill or seemed unable to work.<br>C. They could not speak English.</p>{11:abc}</div>'
          '<div class="tfq mc"><p>{12:no} What changed after 1924?</p><p>A. Newcomers were checked before they left home.<br>B. More people arrived than before.<br>C. The island became a museum.</p>{12:abc}</div>'
          '<div class="tfq mc"><p>{13:no} What can visitors do in the museum today?</p><p>A. talk to former inspectors<br>B. look for the names of relatives<br>C. buy old railway tickets</p>{13:abc}</div>',
       ans=[['FALSE'], ['FALSE'], ['NOT GIVEN'], ['TRUE'], ['TRUE'], ['luggage'], ['Doctors', 'doctors'], ['chalk'], ['29', 'twenty-nine'], ['C'], ['B'], ['A'], ['B']],
       ex=['who arrived with her two younger brothers: trái với alone.', 'were checked quickly on the ship: không phải trên đảo.', 'Bài không nói hành khách hạng ba từ nước nào tới.', 'about ninety-eight per cent of them were allowed to enter.', 'the main building opened again as a museum.',
           'left their <b>luggage</b> in the baggage room.', '<b>Doctors</b> stood at the top and watched them.', 'received a letter in <b>chalk</b>.', 'he asked <b>29</b> questions.',
           'between three and five hours = a few hours.', 'a serious illness … would not be able to work.', 'they were checked in their own countries before they left.', 'search the lists of the ships for the names of their great-grandparents.'],
       post='Imagine the six-second examination. How would you feel on those stairs? Tell your partner.'),
  dict(t='page', group='Writing Task 1', boo='report', title='Writing Task 1 – A better body paragraph', sub='Correct ten mistakes · rewrite one paragraph of your report about the newcomers to Marlow',
       say='Your teacher has marked your report about the two charts of Marlow. Today, you make one paragraph better!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'Find and correct · 10 questions', 'chart': MAR, 'r': '🔎 Each sentence has ONE mistake. Correct it. Check the numbers against the charts!',
                'qs': [('“In 2010, the number from other cities was <u>very</u> higher than the number from abroad.” Correct: [[far|much]] higher', 'Công thức 1: far higher than.'),
                       ('“Three times as <u>much</u> people came from other cities.” Correct: as [[many]] people', 'Công thức 2: as many + danh từ đếm được.'),
                       ('“Three times as many people came from other cities <u>than</u> from abroad.” Correct: [[as]] from abroad', 'Công thức 2: as many … as.'),
                       ('“Work was by far <u>most</u> common reason for people from other cities.” Correct: by far [[the]] most common reason', 'Công thức 3: by far the most common reason.'),
                       ('“The first chart compares the number of newcomers, <u>when</u> the second one shows their reasons.” Correct: [[while|whereas]] the second one', 'Công thức 7: …, while the second one shows …'),
                       ('“Overall, the number from abroad rose much <u>fast</u> than the number from other cities.” Correct: much [[faster]]', 'Công thức 8: so sánh hơn.'),
                       ('“By 2025, it <u>has</u> overtaken the other figure.” Correct: it [[had]] overtaken', 'Công thức 10: By + năm trong quá khứ: had + V3.'),
                       ('“It stood <u>in</u> 20,000.” Correct: stood [[at]] 20,000', 'stood at + số.'),
                       ('“It was five times as <u>higher</u> as in 2010.” Correct: five times as [[high]] as', 'as + tính từ nguyên mẫu + as.'),
                       ('~As for the reasons, there were clear differences.', 'Công thức 11: As for the reasons, …')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Rewrite one body paragraph', 'min': 55, 'chart': MAR,
                'task': '<p><b>Open your report about Marlow with your teacher’s comments.</b> Choose the body paragraph with more mistakes and write it again.</p>'
                        '<p><b>No report today?</b> Rewrite this student’s paragraph. It has six mistakes.</p>'
                        '<p><i>In 2010, three times as much people came from other cities than from abroad. Over the period, the first figure rose only slight and reached 16,000. In contrast, the number of newcomers from abroad grew faster and faster. '
                        'By 2025, it has overtaken the other figure and stood in 20,000, which was five times as higher as in 2010.</i></p>',
                'steps': [('My teacher’s comments', 'Copy the two most important comments, or write the six mistakes that you found.', 10), ('My new paragraph', '**In 2010,** … **times as many** … **as** … · **Over the period,** … · **In contrast,** … · **By 2025, it had** … **and stood at** …', 45)],
                'check': ['I corrected every mistake that my teacher marked', 'Every number is the same as in the chart', 'One comparison with <b>as many … as</b> or <b>as high as</b>', '<b>By 2025</b> + <b>had</b> + V3'],
                'model': '<p><b>The student’s paragraph without mistakes:</b></p><p>In 2010, three times as <b>many</b> people came from other cities <b>as</b> from abroad. Over the period, the first figure rose only <b>slightly</b> and reached 16,000. '
                         'In contrast, the number of newcomers from abroad grew faster and faster. By 2025, it <b>had</b> overtaken the other figure and stood <b>at</b> 20,000, which was five times as <b>high</b> as in 2010.</p>'}]),
  dict(t='page', group='Speaking', boo='speak', title='Speaking – Parts 1, 2 and 3 as in the test', sub='In pairs: examiner and candidate · about 9 minutes each',
       say='One of you is the examiner. The examiner reads the questions and watches the clock. Then change!',
       blocks=[{'b': 'text', 'html': '<h3>Part 1 · 3 minutes</h3><p><b>Messages</b></p><ol class="cues"><li>Do you prefer to send messages or to make phone calls?</li><li>When did you last write something by hand?</li></ol>'
                                    '<p><b>First days</b></p><ol class="cues"><li>Do you remember your first day at school?</li><li>How do you feel when you meet new people?</li></ol>'},
               {'b': 'text', 'html': '<h3>Part 2 · 3 minutes</h3><p>You have <b>one minute</b> to prepare and <b>one to two minutes</b> to speak.</p><p><b>Describe a time when you were new somewhere.</b></p><p>You should say:</p>'
                                    '<ul class="cues"><li>where it was</li><li>when it happened</li><li>who you met there</li></ul><p>and explain how you felt at the end of the first day.</p>'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>Part 3 · 3 minutes</h3><p>Give a <b>direct answer</b>, an <b>explanation</b> and an <b>example</b>, and <b>compare</b> if you can.</p><ol class="cues"><li>How can schools help new students to settle in?</li><li>Why do some people adapt to a new place faster than others?</li></ol>'
                                    '<h3>The examiner checks</h3><ul class="cues"><li>Part 1: every answer has at least three sentences.</li><li>Part 2: all four points are there, and the talk is longer than one minute.</li><li>Part 3: every answer has a direct answer, an explanation and an example.</li><li>The candidate uses at least five words of Unit 11.</li></ul>'
                                    '<h3>After the test</h3><p>Examiner, tell your partner <b>one thing that was good</b> and <b>one thing to do better</b>. Then change roles.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='tick', title='Reading skills – Which paragraph has it?', sub='Matching information: find the paragraph · 20 questions',
       say='In this task, the questions do not follow the order of the text. Underline the key words in the question. Then look for the same idea in other words!',
       blocks=[{'b': 'text', 'html': '<h3>Text 1 · The team with nine languages</h3><p><b>A</b> &nbsp;In a small town in the north of Europe, a retired bus driver noticed that the teenagers who had just arrived from other countries always stood at the edge of the football field and watched. They did not know anybody, and nobody asked them to play. So he bought twelve balls with his own money and put up a notice: “Training on Tuesdays. Everybody is welcome.”</p>'
                                    '<p><b>B</b> &nbsp;Eight boys and two girls came to the first training. They spoke nine different languages, and the coach spoke only one. At first, he used his hands and feet to explain the exercises. After a few weeks, the players had invented their own mix of words, and the local teenagers who had joined the team were using it, too.</p>'
                                    '<p><b>C</b> &nbsp;Today, the club has four teams and a waiting list. The town has changed as well. Parents who never spoke to each other now stand together at the side of the field every Saturday, and the local shop sells food from six countries, because the families of the players asked for it.</p>'},
               {'b': 'set', 'tag': 'Text 1', 'title': 'Which paragraph? · 10 questions', 'r': '🔎 Questions 1–6: write A, B or C.',
                'qs': [('Which paragraph describes how the players and the coach understood each other? Paragraph [[B]]', 'Đoạn B: he used his hands and feet … their own mix of words.'),
                       ('Which paragraph gives the reason why the team was started? Paragraph [[A]]', 'Đoạn A: nobody asked them to play.'),
                       ('Which paragraph mentions an effect on the adults of the town? Paragraph [[C]]', 'Đoạn C: Parents … now stand together.'),
                       ('Which paragraph says how many people came to the first training? Paragraph [[B]]', 'Đoạn B: Eight boys and two girls.'),
                       ('Which paragraph mentions who paid for the equipment? Paragraph [[A]]', 'Đoạn A: he bought twelve balls with his own money.'),
                       ('Which paragraph says that not everybody can join at once? Paragraph [[C]]', 'Đoạn C: a waiting list.'),
                       ('The question says “who paid for the equipment”. Which words in the text say this?', 'he bought twelve balls with his own money|Training on Tuesdays|the club has four teams', 'Câu hỏi nói ý chung (equipment). Bài đọc cho ví dụ cụ thể (balls).'),
                       ('“Not everybody can join at once” means that the club has …', 'a waiting list.|four teams.|nine languages.', 'waiting list: danh sách chờ.'),
                       ('In this task, the questions …', 'do not follow the order of the text.|follow the order of the text.|are always about numbers.', 'Câu hỏi không theo thứ tự bài đọc.'),
                       ('The local shop now sells food from six [[countries]].', 'food from six countries.')]},
               {'b': 'text', 'html': '<h3>Text 2 · The book of first words</h3><p><b>A</b> &nbsp;When Amira arrived in Ireland at the age of nine, she could say three words in English: hello, thank you and toilet. Twenty years later, she is a teacher, and she has not forgotten how frightened she was in her first week at school.</p>'
                                    '<p><b>B</b> &nbsp;That memory gave her an idea. With her pupils, she makes small picture books for children who have just arrived. Each book has forty useful words and sentences, such as “canteen”, “homework” and “Can I play?”, with a drawing and the word in the child’s own language. The pupils do the drawings, and parents help with the translations.</p>'
                                    '<p><b>C</b> &nbsp;So far, the class has produced books in fourteen languages, and other schools have asked for copies. The pupils have learned something, too. “They used to laugh at children who could not speak English,” says Amira. “Now they ask them how to say hello.”</p>'},
               {'b': 'set', 'tag': 'Text 2', 'title': 'Which paragraph? · 10 questions', 'r': '🔎 Questions 1–6: write A, B or C.',
                'qs': [('Which paragraph explains how the books are made? Paragraph [[B]]', 'Đoạn B: The pupils do the drawings, and parents help with the translations.'),
                       ('Which paragraph describes a personal experience from the past? Paragraph [[A]]', 'Đoạn A: how frightened she was in her first week at school.'),
                       ('Which paragraph shows that the idea has spread? Paragraph [[C]]', 'Đoạn C: other schools have asked for copies.'),
                       ('Which paragraph gives examples of what is in a book? Paragraph [[B]]', 'Đoạn B: “canteen”, “homework” and “Can I play?”.'),
                       ('Which paragraph describes a change in the behaviour of the pupils? Paragraph [[C]]', 'Đoạn C: They used to laugh … Now they ask them how to say hello.'),
                       ('Which paragraph tells you what Amira’s job is now? Paragraph [[A]]', 'Đoạn A: she is a teacher.'),
                       ('“The idea has spread.” Which words in the text say this?', 'other schools have asked for copies|parents help with the translations|she could say three words', 'has spread: đã lan rộng.'),
                       ('“A personal experience from the past” is …', 'her first week at school.|the forty useful words.|the fourteen languages.', 'Trải nghiệm của chính cô ấy khi còn nhỏ.'),
                       ('Can one paragraph be the answer to two questions?', 'Yes.|No, never.|Only the last paragraph.', 'Một đoạn có thể là đáp án của nhiều câu.'),
                       ('Each book has [[forty|40]] useful words and sentences.', 'forty useful words and sentences.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing Task 1 – Language classes in Welford (introduction, overview and Body 1)', sub='Formulas 1–10 on two new charts · 12 questions · write three paragraphs',
       say='Two new charts with the same two groups. Read them for one minute before you write a single word!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'The formulas on two new charts · 12 questions', 'chart': LAN, 'r': '📊 Look at the charts and answer.',
                'qs': [('The first chart [[compares|shows]] the number of adults who learned a language in a classroom and online.', 'Công thức 7: The first chart compares …'),
                       ('…, ___ the second one shows their main reasons for learning.', 'while|when|because', 'Công thức 7: …, while the second one shows …'),
                       ('What do the two charts have in common?', 'the same two groups of learners|the same years|the same unit', 'Công thức 4: hai nhóm người học giống nhau.'),
                       ('Chart 2 is only about the year [[2025]].', 'Đọc tiêu đề của biểu đồ 2.'),
                       ('In 2010, the number in classrooms was ___ higher than the number online.', 'far|slightly|twice', 'Công thức 1: 900 và 100: khác nhiều.'),
                       ('In 2010, nine times as [[many]] adults learned in a classroom as online.', 'Công thức 2: nine times as many … as.'),
                       ('In 2025, three times as many adults learned online [[as]] in a classroom.', '1,800 và 600: three times as many … as.'),
                       ('In 2020, the two figures were ___ the same.', 'almost|far|twice', 'Công thức 1: 800 và 900: almost the same.'),
                       ('By 2020, the number of online learners [[had]] overtaken the other figure.', 'Công thức 10: By + năm: had + V3.'),
                       ('In 2025, it stood [[at]] 1,800.', 'stood at + số.'),
                       ('Which sentence is a good overview?', 'Overall, online classes grew much faster than classroom lessons, and the two groups learned for different reasons.|Overall, 900 adults learned in a classroom in 2010.|Overall, I think that online classes are better.', 'Công thức 8: một ý cho mỗi biểu đồ, không có số liệu, không có ý kiến riêng.'),
                       ('~Between 2015 and 2025, the number in classrooms fell steadily.', 'fell steadily: giảm đều.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write the introduction, the overview and Body 1', 'min': 100, 'chart': LAN,
                'task': '<p>The charts below show how many adults learned a language in a classroom and online in the town of Welford between 2010 and 2025, and their main reasons for learning in 2025.</p>'
                        '<p>Write the <b>introduction</b>, the <b>overview</b> and <b>Body 1</b> (Chart 1). You do not need to write Body 2 today.</p>',
                'steps': [['Introduction', '**The first chart compares** … **, while the second one shows** …', 25], ['Overview', '**Overall,** … (Chart 1) **, and** … (Chart 2)', 25],
                          ['Body 1: Chart 1', '**In 2010,** … **times as many** … **as** … · **Over the period,** … · **By 2020,** … **had** … · **In 2025, it stood at** …', 50]],
                'check': ['The introduction names both charts, the place and the years', 'The overview has no numbers', 'Body 1 has at least four numbers from Chart 1', 'One sentence with <b>times as many … as</b>'],
                'model': '<p>The first chart compares the number of adults who learned a language in a classroom and online in the town of Welford between 2010 and 2025, while the second one shows their main reasons for learning in 2025.</p>'
                         '<p>Overall, online classes grew much faster than classroom lessons, and they were far more popular at the end of the period. It is also clear that the two groups learned for different reasons.</p>'
                         '<p>In 2010, nine times as many adults learned in a classroom as online (900 and 100 respectively). Over the period, the first figure rose slightly to 1,000 in 2015, but then it fell steadily to 600. '
                         'In contrast, the number of online learners grew faster and faster. By 2020, it had overtaken the other figure, and in 2025, it stood at 1,800, which was three times as high as the figure for classrooms.</p>'}]),
  dict(t='dict', title='Six seconds on the stairs', segs=[[['Ben', 'Twelve million people passed through the [[island]].']], [['Ben', 'Doctors watched them on the [[stairs]].']],
                                                         [['Ben', 'The examination took six [[seconds]].']], [['Ben', 'An inspector asked about their [[occupation]].']],
                                                         [['Ben', 'Most of them were [[allowed]] to enter.']], [['Ben', 'Today, the main building is a [[museum]].']]]),
  dict(t='warm', title='Word review', sub='12 more words of Unit 11', say='These twelve words were not in today’s test. Do you still remember them?',
       words=['homesick', 'adapt', 'settle in', 'cope with', 'belong', 'custom', 'majority', 'previous', 'polite', 'rude', 'bilingual', 'culture shock'])],
 lis=dict(t='listen', title='Extra listening – The Language Café', sub='Multiple choice, Sentence completion · 10 questions', say='A reporter talks to the woman who started a café evening for people who want to practise languages.',
       rub='Questions 1–5: choose the correct letter, A, B or C. Questions 6–10: complete the sentences. Write ONE WORD OR A NUMBER for each answer.',
       pre=[['Question 2 asks about the FIRST evening. You will hear three numbers. Listen for …', ['“On the first evening”', '“Now”', '“I had expected”'], 0, 'Số người buổi đầu tiên đi với On the first evening.'],
            ['Question 4 – “the most popular NOW”. The speaker says “for the first two years, that was true. But since last winter …”. The answer comes …', ['before “But”', 'after “But”', 'in the question'], 1, 'Thông tin hiện tại nằm sau But.'],
            ['Gap 8 – “arrive at about ___”. What kind of answer is it?', ['a time', 'a price', 'a name'], 0, 'at about + giờ.']],
       form='<h3>Questions 1–5</h3><div class="tfq mc"><p>{1:no} Why did Lena start the Language Café?</p><p>A. She wanted to teach German.<br>B. She needed people to talk to.<br>C. Her company asked her to do it.</p>{1:abc}</div>'
            '<div class="tfq mc"><p>{2:no} How many people came to the first evening?</p><p>A. six<br>B. twenty<br>C. sixty</p>{2:abc}</div>'
            '<div class="tfq mc"><p>{3:no} What do visitors have to pay for?</p><p>A. a small fee<br>B. the room<br>C. a drink</p>{3:abc}</div>'
            '<div class="tfq mc"><p>{4:no} Which table is the most popular now?</p><p>A. English<br>B. Korean<br>C. Polish</p>{4:abc}</div>'
            '<div class="tfq mc"><p>{5:no} What does Lena find most difficult?</p><p>A. organising the evenings<br>B. dealing with rude visitors<br>C. finding helpers for some languages</p>{5:abc}</div>'
            '<h3>Questions 6–10</h3><div class="notes"><ul><li>Each table has a small {6}.</li><li>People can change tables after {7} minutes.</li><li>Shy visitors should arrive at about {8}.</li><li>It is a good idea to bring a {9}.</li>'
            '<li>The person who makes the most mistakes gets a piece of {10}.</li></ul></div>',
       ans=[['B'], ['A'], ['C'], ['B'], ['C'], ['flag'], ['25', 'twenty-five'], ['6.30', '6:30', 'half past six'], ['photo', 'photograph', 'picture'], ['cake']],
       ex=['I needed people to talk to.', 'On the first evening, <b>six</b>. Twenty là số cô ấy mong đợi, sixty là bây giờ.', 'The only rule is that everybody buys one <b>drink</b>.', 'since last winter, the <b>Korean</b> table has been the biggest.', 'The difficult thing is finding native speakers for the small languages.',
           'Each table has a small <b>flag</b>.', 'You talk for <b>twenty-five</b> minutes, and then a bell rings.', 'Come early, at about <b>half past six</b>.', 'Bring a <b>photo</b> of your family or your hometown.', 'gets a free piece of <b>cake</b>.'],
       audio=[['Reporter', 'Every Thursday evening, the Corner Café is full of people who want to talk. But they don’t just chat. They practise languages. I’m here with Lena, who started the Language Café. Lena, how did it begin?'],
              ['Lena', 'Three years ago, I moved here from Germany for my job. My English was fine for the office, but I couldn’t make a joke or talk about the weather. I didn’t want another course, and I had enough books. I needed people to talk to. So I asked the owner of this café if I could use two tables.'],
              ['Reporter', 'And how many people came?'], ['Lena', 'On the first evening, six. I had expected about twenty, so I was a little disappointed. But they came back, and they brought their friends. Now there are usually about sixty of us.'],
              ['Reporter', 'Does it cost anything?'], ['Lena', 'There’s no fee. People sometimes want to give me money, and I always say no. The only rule is that everybody buys one drink, because the café gives us the room for free.'],
              ['Reporter', 'Which language is the most popular?'], ['Lena', 'You’d think it’s English, and for the first two years, that was true. But since last winter, the Korean table has been the biggest. A lot of teenagers come because of the music and the films.'],
              ['Reporter', 'What’s the hardest part for you?'], ['Lena', 'Not the organisation. That only takes an hour a week. And people are never rude. The difficult thing is finding native speakers for the small languages. We’ve been looking for somebody for the Polish table for months.'],
              ['Reporter', 'So how does an evening work?'], ['Lena', 'Each table has a small flag. If you want to practise Spanish, you sit at the Spanish table. At every table, there’s one native speaker who helps. You talk for twenty-five minutes, and then a bell rings, and you can change tables.'],
              ['Reporter', 'Do you have any advice for a newcomer who is shy?'], ['Lena', 'Yes. Come early, at about half past six, when it’s still quiet. Bring a photo of your family or your hometown. It’s much easier to talk when you have something to show. And don’t worry about mistakes. Here, the person who makes the most mistakes gets a free piece of cake at the end of the evening.'],
              ['Reporter', 'That sounds like my kind of school. Thank you, Lena.']],
       post='Which table would you sit at? What would you bring to show?'),
 red=dict(t='read', timer=20, title='Extra reading – The illness called home', sub='Matching information, Sentence completion, True / False / Not Given · 13 questions · 20 minutes',
       say='Three task types of Unit 11 in one passage. Read the questions first, and underline the key words!',
       pre=[['“Which paragraph contains the following information?” The questions follow …', ['the order of the passage', 'no order', 'the order of the alphabet'], 1, 'Dạng Matching information không theo thứ tự bài đọc.'],
            ['Sentence completion: “Choose ONE WORD ONLY from the passage.” You must …', ['copy the word exactly', 'change the form of the word', 'use your own word'], 0, 'Chép nguyên từ trong bài, không đổi dạng.'],
            ['The passage says: “Nobody found a medicine that worked.” The statement says that a doctor invented a medicine. The answer is …', ['TRUE', 'FALSE', 'NOT GIVEN'], 1, 'Thông tin trái ngược: FALSE.']],
       ptitle='The illness called home',
       text='<p><b>A</b> &nbsp;In 1688, a young medical student in Switzerland, Johannes Hofer, described a strange illness. <span class="ev" data-q="5">His patients were Swiss soldiers</span> who were working for foreign kings, far from their mountains. They could not eat or sleep, they cried easily, and they thought about their villages all day. Some of them became so weak that their officers feared for their lives. Hofer gave the illness a new name, <span class="ev" data-q="3">which he built from two Greek words</span> for “return home” and “pain”: nostalgia.</p>\n'
            '<p><b>B</b> &nbsp;For the next two hundred years, doctors took the illness very seriously. One of them believed that <span class="ev" data-q="6">the cause was the heavy air of the low countries</span>, which pressed on bodies that were used to the thin air of the mountains. It was also said that an old song of the Swiss farmers made the soldiers so homesick that they ran away, so <span class="ev" data-q="7">anybody who sang it could be punished</span>. <span class="ev" data-q="10">Nobody found a medicine that worked.</span> <span class="ev" data-q="1">The only cure, the doctors agreed, was to send the patient home</span>, and many recovered on the journey, as soon as they saw the mountains.</p>\n'
            '<p><b>C</b> &nbsp;In the nineteenth century, the illness crossed the ocean. During the American Civil War, army doctors recorded thousands of cases among young soldiers who had never left their farms before. After that, however, the word slowly changed its meaning. Doctors stopped using it, and today, “nostalgia” is simply <span class="ev" data-q="8">the warm, slightly sad feeling that we have when we remember the past</span>. The old illness got a simpler name: homesickness.</p>\n'
            '<p><b>D</b> &nbsp;Modern researchers no longer think that homesickness is an illness, but they agree with Hofer on one point: it is real, and it can hurt. In several studies, more than half of the students who had left home for university said that they had felt homesick in the first weeks. <span class="ev" data-q="12">The feeling has little to do with the place itself.</span> <span class="ev" data-q="4">What people miss is the routine</span>, the feeling that they belong, and being known: at home, nobody had to ask their name. That is why even a person who has moved to a better house in a more beautiful city can feel lost.</p>\n'
            '<p><b>E</b> &nbsp;What helps? Surprisingly, calling home every day does not. People who spend every evening on the phone to their old friends <span class="ev" data-q="9">do not make new friends</span>. Researchers suggest that <span class="ev" data-q="2">newcomers should bring a few familiar objects</span>, build new routines quickly, for example a walk at the same time every morning, and <span class="ev" data-q="13">join a group in the first month</span>, even if they do not feel like it. Above all, they should talk about their feelings. Homesickness is not a sign of weakness. It shows that there is a place where somebody was happy, and with time, there can be a second one.</p>',
       qtitle='Questions 1–4', rub='Which paragraph contains the following information? Write the correct letter, A–E.',
       qs='<p>{1} a treatment that worked</p><p>{2} advice for people who have just moved</p><p>{3} the origin of a word</p><p>{4} a description of what people really miss</p>'
          '<h3>Questions 5–9</h3><p>Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.</p>'
          '<div class="notes"><ul><li>The first patients of Hofer were Swiss {5}.</li><li>One doctor thought that the heavy {6} of the low countries caused the illness.</li><li>People could be punished because of a {7}.</li>'
          '<li>Today, the word “nostalgia” describes a feeling about the {8}.</li><li>People who call home every evening do not make new {9}.</li></ul></div>'
          '<h3>Questions 10–13</h3><p>Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{10:no} Doctors found a medicine against the illness.</p>{10:tf}</div><div class="tfq"><p>{11:no} In the American Civil War, more soldiers died of nostalgia than in battles.</p>{11:tf}</div>'
          '<div class="tfq"><p>{12:no} Homesickness is mainly about missing a place.</p>{12:tf}</div><div class="tfq"><p>{13:no} Researchers advise newcomers to join a group soon after they arrive.</p>{13:tf}</div>',
       ans=[['B'], ['E'], ['A'], ['D'], ['soldiers'], ['air'], ['song'], ['past'], ['friends'], ['FALSE'], ['NOT GIVEN'], ['FALSE'], ['TRUE']],
       ex=['The only cure … was to send the patient home: đoạn <b>B</b>.', 'newcomers should bring a few familiar objects: đoạn <b>E</b>.', 'built from two Greek words: đoạn <b>A</b>.', 'What people miss is the routine: đoạn <b>D</b>.',
           'His patients were Swiss <b>soldiers</b>.', 'the heavy <b>air</b> of the low countries.', 'an old <b>song</b> … anybody who sang it could be punished.', 'when we remember the <b>past</b>.', 'do not make new <b>friends</b>.',
           'Nobody found a medicine that worked: trái với đề.', 'Bài chỉ nói có hàng nghìn ca bệnh, không so sánh với số người chết trong trận đánh.', 'The feeling has little to do with the place itself: trái với đề.', 'join a group in the first month.'],
       post='Have you ever felt homesick? What helped you?'),
)

# ============================================================ p12 · Day 26 · luyện đề Unit 12
NEW['p12'] = dict(
 title='Unit 12 Test practice', en='Unit 12 Test practice', boo='quiz', unit=(12, 'It’s good for you!'), mins=[6, 20, 24, 20, 20],
 pages='Test practice with the words, question types and formulas of Unit 12 · no new words · bring your essay about unhealthy food',
 path=['The words of Unit 12 · matching headings · choose two answers · True / False / Not Given · Formulas 1–12',
       'One Listening part · one Reading passage in 20 minutes · a better body paragraph · Speaking Parts 1, 2 and 3 in pairs',
       'Unit 12 Challenge: a full essay in 40 minutes, then Mock test 6'],
 book='Finish Complete 5–6.5 WB pages 12–17 if you have not done them yet', app='Speaking app: Part 2, something that you do to relax after a busy day',
 cls=[
  dict(t='warm', title='Warm-up – Words for today’s test', sub='10 words of Unit 12 that you will meet in today’s test', say='No new words today! Say each word before you turn the card over.',
       words=['organic', 'chemical', 'soil', 'crop', 'raw', 'regularly', 'harmful', 'evidence', 'prove', 'disease']),
  dict(t='listen', once=True, group='Listening', title='Listening – Welcome to the community garden', sub='Test practice · Multiple choice, Matching · 10 questions · listen once',
       say='A woman welcomes new members to a garden where neighbours grow vegetables together. Read the questions for 30 seconds, then listen once.',
       rub='Questions 1–5: choose the correct letter, A, B or C. Questions 6–10: what does the speaker say about each plant? Choose A, B or C. You can use a letter more than once.',
       pre=[['Question 2 asks about THIS year and ONE person. You will hear three prices. Listen for …', ['“last year”', '“this year … for one person”', '“a family”'], 1, 'Đọc kỹ câu hỏi: this year, one person.'],
            ['Question 3 – “must NOT bring”. The speaker mentions two things that are allowed. The answer comes after …', ['“You don’t need to”', '“But there’s one thing”', '“welcome”'], 1, 'Đáp án đi sau But there’s one thing …'],
            ['Questions 6–10: how often can you use each letter?', ['only once', 'more than once', 'never'], 1, 'Một chữ cái có thể dùng nhiều lần.']],
       form='<h3>Questions 1–5</h3><div class="tfq mc"><p>{1:no} When can members visit the garden?</p><p>A. every day<br>B. only at weekends<br>C. only on Fridays</p>{1:abc}</div>'
            '<div class="tfq mc"><p>{2:no} How much does one person pay this year?</p><p>A. £10<br>B. £15<br>C. £25</p>{2:abc}</div>'
            '<div class="tfq mc"><p>{3:no} What must members NOT bring?</p><p>A. their own tools<br>B. dogs<br>C. chemicals</p>{3:abc}</div>'
            '<div class="tfq mc"><p>{4:no} What happens to the vegetables that members do not take home?</p><p>A. They are sold at the market.<br>B. They go to a school kitchen.<br>C. They are given to the neighbours.</p>{4:abc}</div>'
            '<div class="tfq mc"><p>{5:no} What is new this year?</p><p>A. the pond<br>B. the beehives<br>C. the greenhouse</p>{5:abc}</div>'
            '<h3>Questions 6–10 · What does the speaker say about each plant?</h3><p>A = good for beginners · B = needs a lot of water · C = not ready to pick yet</p>'
            '<div class="tfq mc"><p>{6:no} the tomatoes</p>{6:abc}</div><div class="tfq mc"><p>{7:no} the beans</p>{7:abc}</div><div class="tfq mc"><p>{8:no} the carrots</p>{8:abc}</div>'
            '<div class="tfq mc"><p>{9:no} the salad</p>{9:abc}</div><div class="tfq mc"><p>{10:no} the pumpkins</p>{10:abc}</div>',
       ans=[['A'], ['B'], ['C'], ['B'], ['C'], ['B'], ['A'], ['C'], ['A'], ['C']],
       ex=['you can come in every day. Chỉ kho dụng cụ mở vào cuối tuần.', 'this year, we’re asking for <b>fifteen</b> pounds for one person. Ten là năm ngoái, twenty-five là cả gia đình.', 'there’s one thing that you must leave at home: <b>chemicals</b>.',
           'a van … takes the vegetables to the kitchen of the primary school. Bán ở chợ là chuyện trước kia.', 'What’s new is the <b>greenhouse</b>. Cái ao có từ đầu, tổ ong thì mùa xuân sau mới có.',
           'they’re always thirsty: <b>B</b>.', 'If you’ve never grown anything before, start with beans: <b>A</b>.', 'Please leave them in the ground until the end of the month: <b>C</b>.', 'It’s perfect for your first season: <b>A</b>.', 'They need the sun of September … Please wait: <b>C</b>.'],
       audio=[['Woman', 'Good morning, everybody, and welcome to the Meadow Lane Community Garden. I’ve been a member for nine years, and this year, I’m the secretary. Before you pick up a spade, let me tell you how things work here.'],
              ['Woman', 'First, the opening hours. As a member, you get the code for the gate, so you can come in every day, from early in the morning until it gets dark. Only the tool shed has fixed hours. It’s open at weekends, when one of us is here to help.'],
              ['Woman', 'Then there’s the membership fee. Last year, it was ten pounds. The water bill has gone up, I’m afraid, so this year, we’re asking for fifteen pounds for one person. A family pays twenty-five.'],
              ['Woman', 'Now, the rules. There aren’t many. You don’t need to bring your own tools, but you can if you like. Dogs are welcome, as long as they stay out of the vegetable beds. But there’s one thing that you must leave at home: chemicals. This is an organic garden. We don’t use anything that could be harmful to the soil or to the insects.'],
              ['Woman', 'People often ask what happens to the crops. You can take home what you need for your family. In the past, we sold the rest at the Saturday market, but that was a lot of work. Now, a van comes every Friday and takes the vegetables to the kitchen of the primary school. The children eat our carrots raw, as a snack.'],
              ['Woman', 'And we have something new this year. Some of you have seen the pond, but that has been here since the beginning. And the beehives are planned for next spring. What’s new is the greenhouse, behind the apple trees. It was finished in March, so now we can grow things in winter, too.'],
              ['Woman', 'Let me finish with some advice about five plants, because the same questions come up every year. Tomatoes first. They’re wonderful, but they’re always thirsty. In July, you’ll have to come regularly, every evening if you can, with the watering can.'],
              ['Woman', 'Beans are the opposite. Put them in the ground, give them a stick to climb, and forget them. If you’ve never grown anything before, start with beans.'],
              ['Woman', 'The carrots. I know, they look ready. But they were planted late this year, and they’re still as thin as pencils. Please leave them in the ground until the end of the month.'],
              ['Woman', 'Salad is like beans. It grows fast, nothing can go wrong, and children love to pick it. It’s perfect for your first season.'],
              ['Woman', 'And finally, the pumpkins. Every year, somebody takes one home in August, and it tastes of nothing. They need the sun of September. There’s a label on each one with a date. Please wait for it.'],
              ['Woman', 'That’s all from me. The kettle is on in the shed. Let’s have a cup of tea, and then I’ll show you your beds.']],
       post='Which vegetable would you grow first? Why?'),
  dict(t='read', timer=20, group='Reading', title='Reading – The doctor who washed his hands', sub='Test practice · Matching headings, Pick from a list, Sentence completion, True / False / Not Given · 13 questions · 20 minutes',
       say='One passage, 13 questions, 20 minutes, like in the test. For the headings, read the first and the last sentence of each paragraph first.',
       pre=[['Matching headings: a heading describes …', ['the main idea of the whole paragraph', 'one detail in the paragraph', 'the first word of the paragraph'], 0, 'Tiêu đề nêu ý chính của cả đoạn.'],
            ['“Choose TWO letters, A–E.” How many of the five options are wrong?', ['three', 'two', 'one'], 0, 'Năm lựa chọn, hai đúng, ba sai.'],
            ['An option uses words from the passage, but about another person. It is …', ['a trap', 'always correct', 'the heading'], 0, 'Từ giống bài đọc chưa chắc là đáp án.']],
       ptitle='The doctor who washed his hands',
       text='<p><b>A</b> &nbsp;Vienna, 1846. The General Hospital has one of the largest departments for mothers and babies in Europe, and it is divided into two parts. In the first, babies are delivered by doctors and medical students. In the second, the work is done by midwives, women who are trained to help mothers. The two parts are in the same building, but <span class="ev" data-q="1">they have a very different reputation</span>. Women who arrive at the hospital beg the nurses on their knees: “Not the first one, please.” Some of them prefer to have their baby in the street.</p>\n'
            '<p><b>B</b> &nbsp;They had good reason to be afraid. In the department of the doctors, about one mother in ten died of a fever a few days after her baby was born. In the department of the midwives, the number was much lower: fewer than four in a hundred. <span class="ev" data-q="2">Nobody could explain the difference.</span> <span class="ev" data-q="6">The professors blamed bad air</span>, <span class="ev" data-q="7">the weather</span>, even the fear of the patients themselves. A young Hungarian doctor, Ignaz Semmelweis, was not satisfied with these answers. He began to compare the two departments in every detail: the food, the beds, the temperature of the rooms. He found nothing.</p>\n'
            '<p><b>C</b> &nbsp;Then, in 1847, a friend and colleague of Semmelweis <span class="ev" data-q="8">was cut by the knife of a student</span> during the examination of a dead body. He fell ill and died within days, and his illness looked exactly like the fever of the mothers. <span class="ev" data-q="3">Suddenly, Semmelweis understood.</span> The doctors and students of the first department began every morning with the examination of dead bodies. Afterwards, they walked straight to the women and examined them with the same hands. The midwives never touched the dead. Something from the bodies, he thought, was carried to the mothers on the fingers of the doctors.</p>\n'
            '<p><b>D</b> &nbsp;Semmelweis ordered everyone to <span class="ev" data-q="9">wash their hands in a strong chemical liquid</span> before they entered the rooms of the patients. The result was dramatic. Within a few months, the number of deaths in the first department fell from about ten per cent to between one and two per cent. He had the evidence. However, he could not explain what the “something” was, <span class="ev" data-q="10">because nobody knew about bacteria yet</span>. And his discovery contained an unpleasant message: the doctors themselves had caused the deaths. Many of them felt insulted, and <span class="ev" data-q="4">most of his colleagues refused to believe it</span>.</p>\n'
            '<p><b>E</b> &nbsp;Semmelweis was not a patient man. He wrote angry letters and called his critics murderers, which did not help. <span class="ev" data-q="11">He lost his job in Vienna</span> and returned to Hungary, where he had the same success in another hospital, but the rest of Europe took no notice. He died in 1865, at the age of forty-seven, in a hospital for the mentally ill. <span class="ev" data-q="5">Only a few years later, scientists proved that tiny living things cause disease</span>, and <span class="ev" data-q="13">doctors everywhere began to wash their hands</span>. Today, Semmelweis is called the “saviour of mothers”, and a university in Budapest carries his name. His story is often told to medical students as a warning: evidence alone does not change the habits of people.</p>',
       qtitle='Questions 1–5', rub='The passage has five paragraphs, A–E. Choose the correct heading for each paragraph from the list. There are two headings that you do not need.',
       qs='<ul class="notes"><li>i. &nbsp;A solution that worked, but was not accepted</li><li>ii. &nbsp;Two departments, two reputations</li><li>iii. &nbsp;A death that gave the answer</li><li>iv. &nbsp;The first hospital in Europe</li>'
          '<li>v. &nbsp;Numbers without an explanation</li><li>vi. &nbsp;Recognised too late</li><li>vii. &nbsp;How bacteria were discovered</li></ul>'
          '<p>Paragraph A {1}</p><p>Paragraph B {2}</p><p>Paragraph C {3}</p><p>Paragraph D {4}</p><p>Paragraph E {5}</p>'
          '<h3>Questions 6–7</h3><p>Which TWO explanations did the professors give for the deaths? Choose TWO letters, A–E, in alphabetical order.</p>'
          '<ul class="notes"><li>A. &nbsp;bad air</li><li>B. &nbsp;dirty beds</li><li>C. &nbsp;the weather</li><li>D. &nbsp;poor food</li><li>E. &nbsp;cold rooms</li></ul><p>Answers: {6} and {7}</p>'
          '<h3>Questions 8–10</h3><p>Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.</p>'
          '<div class="notes"><ul><li>The friend of Semmelweis fell ill after he was cut by a {8}.</li><li>Everybody had to wash their hands in a chemical {9}.</li><li>Semmelweis could not explain his discovery because {10} were still unknown.</li></ul></div>'
          '<h3>Questions 11–13</h3><p>Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{11:no} Semmelweis kept his job in Vienna until the end of his life.</p>{11:tf}</div><div class="tfq"><p>{12:no} The hospital in Hungary was bigger than the hospital in Vienna.</p>{12:tf}</div>'
          '<div class="tfq"><p>{13:no} Doctors accepted the idea of washing their hands some years after the death of Semmelweis.</p>{13:tf}</div>',
       ans=[['ii'], ['v'], ['iii'], ['i'], ['vi'], ['A'], ['C'], ['knife'], ['liquid'], ['bacteria'], ['FALSE'], ['NOT GIVEN'], ['TRUE']],
       ex=['Hai khoa trong cùng một tòa nhà nhưng tiếng tăm khác hẳn: <b>ii</b>.', 'Có số liệu nhưng không ai giải thích được: <b>v</b>.', 'Cái chết của người bạn giúp ông hiểu ra: <b>iii</b>.', 'Rửa tay có hiệu quả, nhưng đồng nghiệp không tin: <b>i</b>.', 'Sau khi ông mất, người ta mới công nhận: <b>vi</b>.',
           'The professors blamed <b>bad air</b>. Beds, food và temperature là những thứ Semmelweis so sánh.', '… <b>the weather</b>.', 'was cut by the <b>knife</b> of a student.', 'a strong chemical <b>liquid</b>.', 'nobody knew about <b>bacteria</b> yet.',
           'He lost his job in Vienna: trái với đề.', 'Bài không so sánh độ lớn của hai bệnh viện.', 'Only a few years later … doctors everywhere began to wash their hands.'],
       post='“Evidence alone does not change habits.” Do you agree? Give an example from your own life.'),
  dict(t='page', group='Writing Task 2', boo='write', title='Writing Task 2 – A better body paragraph', sub='Correct ten mistakes · rewrite one paragraph of your essay about unhealthy food',
       say='Your teacher has marked your essay about unhealthy food. Today, you make one paragraph better!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'Find and correct · 10 questions', 'r': '🔎 Each sentence has ONE mistake. Correct it.',
                'qs': [('“One of the main <u>reason</u> is that many people have no time to cook.” Correct: one of the main [[reasons]]', 'Công thức 5: One of the main reasons is that …'),
                       ('“One of the main reasons is <u>because</u> many people have no time to cook.” Correct: is [[that]]', 'Công thức 5: … is that …'),
                       ('“This <u>mean</u> that they buy something quick on their way home.” Correct: This [[means]] that', 'Công thức 5: This means that …'),
                       ('“Quick food is usually full <u>with</u> salt, fat and sugar.” Correct: full [[of]]', 'full of.'),
                       ('“She is too tired <u>for</u> stand in the kitchen.” Correct: too tired [[to]] stand', 'too + tính từ + to + V.'),
                       ('“One effective way would be <u>for</u> teach cooking at school.” Correct: would be [[to]] teach', 'Công thức 9: One effective way would be to + V.'),
                       ('“What is <u>most</u>, healthy food should be the cheapest choice.” Correct: What is [[more]],', 'Công thức 9: What is more, …'),
                       ('“A good example <u>for</u> this is my school.” Correct: a good example [[of]] this', 'Công thức 8: A good example of this is …'),
                       ('“The canteen sells healthy snacks, such <u>like</u> fruit and nuts.” Correct: such [[as]]', 'Công thức 8: such as …'),
                       ('~As a result, children would learn what is in their food.', 'Công thức 9: As a result, …')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Rewrite one body paragraph', 'min': 65,
                'task': '<p><b>Open your essay about unhealthy food with your teacher’s comments.</b> Choose the body paragraph with more mistakes and write it again.</p>'
                        '<p><b>No essay today?</b> Rewrite this student’s paragraph. It has six mistakes.</p>'
                        '<p><i>One of the main reason is because many people have no time to cook. This mean that they buy something quick on their way home, and quick food is usually full with salt, fat and sugar. '
                        'For example, my aunt works in a hospital until eight, and she is often too tired for stand in the kitchen, so she orders a pizza. Other reason is advertising.</i></p>',
                'steps': [('My teacher’s comments', 'Copy the two most important comments, or write the six mistakes that you found.', 10), ('My new paragraph', '**One of the main reasons is that** … · **This means that** … · **For example,** … · **Another reason is** …', 55)],
                'check': ['I corrected every mistake that my teacher marked', 'Idea, explanation and example are all there', 'The paragraph answers only one of the two questions', 'I checked my verbs and my spelling'],
                'model': '<p><b>The student’s paragraph without mistakes:</b></p><p>One of the main <b>reasons</b> is <b>that</b> many people have no time to cook. This <b>means</b> that they buy something quick on their way home, and quick food is usually full <b>of</b> salt, fat and sugar. '
                         'For example, my aunt works in a hospital until eight, and she is often too tired <b>to</b> stand in the kitchen, so she orders a pizza. <b>Another</b> reason is advertising.</p>'}]),
  dict(t='page', group='Speaking', boo='speak', title='Speaking – Parts 1, 2 and 3 as in the test', sub='In pairs: examiner and candidate · about 9 minutes each',
       say='One of you is the examiner. The examiner reads the questions and watches the clock. Then change!',
       blocks=[{'b': 'text', 'html': '<h3>Part 1 · 3 minutes</h3><p><b>Sleep</b></p><ol class="cues"><li>How many hours do you usually sleep?</li><li>Do you ever sleep in the afternoon?</li></ol>'
                                    '<p><b>Sport</b></p><ol class="cues"><li>Which sport did you like when you were a child?</li><li>Do you prefer to watch sport or to do it?</li></ol>'},
               {'b': 'text', 'html': '<h3>Part 2 · 3 minutes</h3><p>You have <b>one minute</b> to prepare and <b>one to two minutes</b> to speak.</p><p><b>Describe something that you do to relax after a busy day.</b></p><p>You should say:</p>'
                                    '<ul class="cues"><li>what it is</li><li>where you do it</li><li>how long it takes</li></ul><p>and explain why it helps you to relax.</p>'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>Part 3 · 3 minutes</h3><p>Give a <b>direct answer</b>, an <b>explanation</b> and an <b>example</b>, and <b>compare</b> if you can.</p><ol class="cues"><li>Why do many people find it hard to change an unhealthy habit?</li><li>Should companies be allowed to advertise sweets to children?</li></ol>'
                                    '<h3>The examiner checks</h3><ul class="cues"><li>Part 1: every answer has at least three sentences.</li><li>Part 2: all four points are there, and the talk is longer than one minute.</li><li>Part 3: every answer has a direct answer, an explanation and an example.</li><li>The candidate uses at least five words of Unit 12.</li></ul>'
                                    '<h3>After the test</h3><p>Examiner, tell your partner <b>one thing that was good</b> and <b>one thing to do better</b>. Then change roles.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='tick', title='Reading skills – Choose two answers', sub='Pick from a list: check every option against the text · 20 questions',
       say='In a “Choose TWO” question, three options are wrong. Some of them use words from the text. Check each option before you choose!',
       blocks=[{'b': 'text', 'html': '<h3>Text 1 · Water on every desk</h3><p>Two years ago, a secondary school allowed its pupils to drink water during lessons. Before that, bottles had to stay in the bags. Some teachers were against the change, because they were afraid of wet books and of pupils who would ask to leave the room all the time. '
                                    'Neither of these things happened. Instead, the school nurse now sees fewer pupils with a headache in the afternoon, and the pupils say that they can concentrate for longer. The school has also removed the machine that sold sweet drinks. '
                                    'The only complaint comes from the cleaner, who finds forgotten bottles under the desks every evening.</p>'},
               {'b': 'set', 'tag': 'Text 1', 'title': 'Choose two · 10 questions', 'r': '🔎 Read the three statements. Which TWO agree with the text?',
                'qs': [('What were some teachers afraid of? (A) wet books (B) noisy lessons (C) pupils who leave the room', 'A and C|A and B|B and C', 'afraid of wet books and of pupils who would ask to leave the room.'),
                       ('What has changed since the new rule? (A) fewer headaches (B) better concentration (C) shorter lessons', 'A and B|A and C|B and C', 'fewer pupils with a headache … they can concentrate for longer.'),
                       ('What is true about the school today? (A) Bottles must stay in the bags. (B) Pupils may drink water in class. (C) The machine with sweet drinks has gone.', 'B and C|A and B|A and C', 'allowed its pupils to drink water … removed the machine.'),
                       ('What does the text say about the cleaner? (A) She likes the new rule. (B) She has a complaint. (C) She finds bottles in the evening.', 'B and C|A and B|A and C', 'The only complaint comes from the cleaner, who finds forgotten bottles.'),
                       ('The new rule started [[two|2]] years ago.', 'Two years ago.'),
                       ('The school [[nurse]] sees fewer pupils with a headache.', 'the school nurse now sees fewer pupils.'),
                       ('The forgotten bottles are under the [[desks]].', 'under the desks.'),
                       ('“Neither of these things happened.” So the fears of the teachers were …', 'wrong.|right.|not mentioned.', 'Neither … happened: cả hai điều đều không xảy ra.'),
                       ('In a “Choose TWO” question with five options, how many options are wrong?', 'three|two|one', 'Năm lựa chọn, hai đúng, ba sai.'),
                       ('An option uses words from the text, but it says something different. It is …', 'a trap.|always correct.|the title.', 'Từ giống bài đọc chưa chắc là đáp án.')]},
               {'b': 'text', 'html': '<h3>Text 2 · Breakfast in the classroom</h3><p>Three years ago, the head teacher of a primary school noticed that many pupils were tired and could not concentrate on their work before lunch. She found out that one child in four came to school without breakfast. '
                                    'Some families had no time in the morning, and others had no money at the end of the month. Now, every pupil gets a free bowl of porridge and a piece of fruit at half past eight. The food is paid for by a local supermarket. '
                                    'Since then, fewer children arrive late, and the teachers say that the first lesson is much quieter. The pupils have only one complaint: they would like chocolate cereal instead.</p>'},
               {'b': 'set', 'tag': 'Text 2', 'title': 'Choose two · 10 questions', 'r': '🔎 Read the three statements. Which TWO agree with the text?',
                'qs': [('What did the head teacher notice? (A) Pupils were rude. (B) Pupils were tired. (C) Pupils could not concentrate.', 'B and C|A and B|A and C', 'many pupils were tired and could not concentrate.'),
                       ('Why did some children have no breakfast? (A) no time (B) no money (C) no kitchen', 'A and B|A and C|B and C', 'no time in the morning … no money at the end of the month.'),
                       ('What do the pupils get? (A) fruit (B) chocolate cereal (C) porridge', 'A and C|A and B|B and C', 'a free bowl of porridge and a piece of fruit.'),
                       ('What has changed? (A) Fewer children are late. (B) The first lesson is quieter. (C) Lunch is free, too.', 'A and B|A and C|B and C', 'fewer children arrive late … the first lesson is much quieter.'),
                       ('One child in [[four|4]] came to school without breakfast.', 'one child in four.'),
                       ('Breakfast is served at half past [[eight|8]].', 'at half past eight.'),
                       ('The food is paid for by a local [[supermarket]].', 'paid for by a local supermarket.'),
                       ('“They would like chocolate cereal instead.” So chocolate cereal is …', 'not on the menu.|served every day.|served on Fridays.', 'would like … instead: các em muốn có, nghĩa là hiện không có.'),
                       ('Before you choose, read …', 'every option.|only the first two options.|only the longest option.', 'Đọc hết cả năm lựa chọn rồi mới chọn.'),
                       ('The pupils have only one [[complaint]].', 'only one complaint.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing Task 2 – Children who never play outside (introduction and Body 1)', sub='Formulas 1–8 with a new question · 12 questions · write two paragraphs',
       say='A new question with two parts: why, and what can be done. Today, you write the introduction and the reasons!',
       blocks=[{'b': 'text', 'html': '<h3>The question</h3><p><b>Many children today spend less time playing outside than children did in the past. Why is this happening? What can be done to change it?</b></p>'},
               {'b': 'set', 'tag': 'Step 1', 'title': 'Prepare · 12 questions',
                'qs': [('Which type of question is this?', 'two questions|opinion|both views', 'Công thức 1: Why …? What can be done …? = hai câu hỏi.'),
                       ('Which plan fits?', 'Body 1: reasons · Body 2: solutions|Body 1: view 1 · Body 2: view 2|Body 1: advantages · Body 2: disadvantages', 'Công thức 2: hai câu hỏi, mỗi đoạn thân bài trả lời một câu.'),
                       ('It is [[true]] that many children spend less time outside than their parents did.', 'Công thức 7: It is true that …'),
                       ('There are several reasons ___ this, but there are also ways to change it.', 'for|of|about', 'Công thức 7: several reasons for this.'),
                       ('One of the main [[reasons]] is that screens are more exciting than the street.', 'Công thức 5: One of the main reasons is that …'),
                       ('This [[means]] that many children stay in their rooms after school.', 'Công thức 5: This means that …'),
                       ('For [[example|instance]], my cousin has not kicked a real ball for months.', 'Công thức 8: For example, + người thật, việc thật.'),
                       ('Another reason is that many parents are ___ of the traffic.', 'afraid|danger|fear', 'be afraid of.'),
                       ('Parks are often far away, ___ children are not allowed to go there alone.', 'so|because|but', 'so: nêu kết quả.'),
                       ('Which idea is a REASON, not a solution?', 'There are far more cars in the streets than in the past.|Schools should open their playgrounds at weekends.|Cities should build more parks.', 'Body 1 chỉ nêu nguyên nhân.'),
                       ('Which sentence must NOT be in Body 1?', 'One effective way would be to close some streets to cars on Sundays.|This means that children stay inside.|For example, my cousin plays football on his phone.', 'Giải pháp thuộc về Body 2.'),
                       ('~There are several reasons for this trend.', 'Công thức 7: There are several reasons for …')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write the introduction and Body 1', 'min': 90,
                'task': '<p><b>Many children today spend less time playing outside than children did in the past. Why is this happening? What can be done to change it?</b></p>'
                        '<p>Write the <b>introduction</b> and <b>Body 1</b> (the reasons). You will write Body 2 and the conclusion on Day 30.</p>',
                'steps': [['Introduction', '**It is true that** … · **There are several reasons for this, such as** … **, but there are also ways to** …', 30],
                          ['Body 1: the reasons', '**One of the main reasons is that** … · **This means that** … · **For example,** … · **Another reason is that** …', 60]],
                'check': ['The introduction mentions both questions', 'Body 1 has two reasons', 'One explanation with <b>This means that</b>', 'One example with a real person, place or number'],
                'model': '<p>It is true that many children today spend less time playing outside than their parents did. There are several reasons for this, such as screens and traffic, but there are also ways to change it.</p>'
                         '<p>One of the main reasons is that screens are more exciting than the street. This means that many children stay in their rooms after school, because their games and their friends are on their phones. '
                         'For example, my ten-year-old cousin knows the names of a hundred football players, but he has not kicked a real ball for months. Another reason is that many parents are afraid of the traffic. '
                         'There are far more cars than in the past, and parks are often far away, so children are not allowed to go out alone.</p>'}]),
  dict(t='dict', title='Clean hands', segs=[[['Ben', 'One mother in ten died of a [[fever]].']], [['Ben', 'A young doctor compared the two [[departments]].']],
                                          [['Ben', 'The students examined dead [[bodies]] every morning.']], [['Ben', 'He ordered everyone to [[wash]] their hands.']],
                                          [['Ben', 'The number of deaths fell [[quickly]].']], [['Ben', 'His colleagues refused to [[believe]] him.']]]),
  dict(t='warm', title='Word review', sub='12 more words of Unit 12', say='These twelve words were not in today’s test. Do you still remember them?',
       words=['diet', 'ingredient', 'portion', 'snack', 'vitamin', 'nutritious', 'overweight', 'prevent', 'treatment', 'label', 'consumer', 'balanced'])],
 lis=dict(t='listen', title='Extra listening – Where do 10,000 steps come from?', sub='Note completion · 10 questions', say='This is like Part 4 of the test: one speaker, no breaks. Read the notes first and guess the kind of word!',
       rub='Complete the notes. Write ONE WORD OR A NUMBER for each answer.',
       pre=[['Gap 1 – “first used in ___”. What kind of answer is it?', ['a country or a year', 'an adjective', 'a verb'], 0, 'in + nơi chốn hoặc năm.'],
            ['Gap 6 – you will hear three numbers of steps. Which one do you need?', ['the number where the benefits stopped growing', 'the smallest number', 'the first number'], 0, 'Đọc kỹ ghi chú: the benefits stopped growing at about …'],
            ['In Part 4, the notes …', ['follow the order of the talk', 'are in a different order', 'repeat every sentence of the talk'], 0, 'Ghi chú đi theo thứ tự bài nói.']],
       form='<div class="notes"><h3>Ten thousand steps</h3><p><b>Where the number comes from</b></p><ul><li>first used in {1} in the 1960s</li><li>a company wanted to sell a small {2} that counted steps</li><li>the number sounded good and was easy to {3}</li></ul>'
            '<p><b>What a study found</b></p><ul><li>researchers followed more than 16,000 older {4}</li><li>4,400 steps a day: people lived {5} than with 2,700 steps</li><li>the benefits stopped growing at about {6} steps</li><li>the {7} of walking made little difference</li></ul>'
            '<p><b>Advice</b></p><ul><li>take the {8}, not the lift</li><li>get off the bus one {9} early</li><li>walk around while you are on the {10}</li></ul></div>',
       ans=[['Japan'], ['machine'], ['remember'], ['women'], ['longer'], ['7,500', '7500', '7.500'], ['speed'], ['stairs'], ['stop'], ['phone']],
       ex=['a company in <b>Japan</b>.', 'a small <b>machine</b> that counted steps.', 'easy to <b>remember</b>.', 'more than sixteen thousand older <b>women</b>.', 'lived <b>longer</b> than those who walked only 2,700.',
           'At about <b>7,500</b> steps, the benefits stopped growing.', 'The <b>speed</b> made little difference.', 'Take the <b>stairs</b> and not the lift.', 'Get off the bus one <b>stop</b> early.', 'walk around while you’re on the <b>phone</b>.'],
       audio=[['Woman', 'Good morning. Today’s talk is about a number that many of you carry in your pocket. Your phone tells you every evening if you’ve reached it. Ten thousand steps. But where does this number come from? Most people think that it comes from doctors. In fact, it comes from an advert.'],
              ['Woman', 'In the 1960s, soon after the Olympic Games in Tokyo, a company in Japan started to sell a small machine that counted steps. They gave it a name that means “ten thousand steps counter”. There was no research behind the number. It was chosen because it sounded good and was easy to remember.'],
              ['Woman', 'For decades, nobody tested it. Then, a few years ago, researchers in the United States followed more than sixteen thousand older women for about four years. Each of them wore a counter for a week.'],
              ['Woman', 'The results were surprising. The women who walked about 4,400 steps a day lived longer than those who walked only 2,700. More steps were even better, but only up to a point. At about 7,500 steps, the benefits stopped growing.'],
              ['Woman', 'And there was a second surprise. The speed made little difference. A slow walk to the shops counted as much as a fast walk in the park.'],
              ['Woman', 'So what does this mean for you? First, ten thousand isn’t a magic number. It’s a good goal if you enjoy it, but don’t give up because you can’t reach it. Second, small changes count. Take the stairs and not the lift. Get off the bus one stop early. And when a friend calls you, walk around while you’re on the phone.'],
              ['Woman', 'A final thought. That company in Japan wanted to sell machines, not to make people healthy. But sometimes, a good advert does both.']],
       post='How many steps do you take on a normal day? How could you add a thousand more?'),
 red=dict(t='read', timer=20, title='Extra reading – A room with a view', sub='Matching information, True / False / Not Given, Multiple choice · 13 questions · 20 minutes',
       say='A short piece of research that changed hospitals. Read the questions first, and underline the key words!',
       pre=[['“Which paragraph contains the following information?” The questions follow …', ['the order of the passage', 'no order', 'the order of the alphabet'], 1, 'Dạng Matching information không theo thứ tự bài đọc.'],
            ['The passage says “in bed at home”. The statement says “in hospital”. The answer is …', ['TRUE', 'FALSE', 'NOT GIVEN'], 1, 'Thông tin trái ngược: FALSE.'],
            ['In multiple choice, the wrong options often …', ['use words from the passage', 'are very short', 'are in capital letters'], 0, 'Lựa chọn sai thường dùng lại từ của bài đọc.']],
       ptitle='A room with a view',
       text='<p><b>A</b> &nbsp;In the early 1980s, a young researcher called Roger Ulrich <span class="ev" data-q="3">remembered something from his own childhood</span>. As a boy, he had often been ill, and <span class="ev" data-q="5">he had spent long weeks in bed at home</span>. What had helped him most, he felt, was not a medicine but a tree: a tall pine outside his window, which he watched for hours. Did other patients feel the same? Ulrich decided to look for evidence.</p>\n'
            '<p><b>B</b> &nbsp;He found it in the records of a hospital in the United States. On one floor, <span class="ev" data-q="1">some of the rooms looked out on a small group of trees, while the others faced a brown brick wall</span>. <span class="ev" data-q="6">The rooms were the same in every other way</span>, and the nurses did not choose who got which room. Ulrich studied 46 people <span class="ev" data-q="7">who had had the same operation</span> between 1972 and 1981. Half of them had looked at leaves, and half had looked at bricks.</p>\n'
            '<p><b>C</b> &nbsp;The difference was clear. The patients with the trees went home almost a day earlier than the others. <span class="ev" data-q="8">They needed fewer strong drugs against pain</span>, and the nurses wrote fewer negative notes about them, such as “upset and crying”. When the study was published in 1984, many doctors were surprised. They had always thought of a hospital as a kind of machine for repairing bodies. <span class="ev" data-q="10">Nobody had asked what the patients could see.</span></p>\n'
            '<p><b>D</b> &nbsp;Since then, many other studies have tested the idea. Not all of them have found such a strong effect, and <span class="ev" data-q="11">researchers still argue about the reasons</span>. <span class="ev" data-q="2">Some believe that people relax when they see plants</span>, because for most of human history, green places meant water and food. Others think that a view simply takes the mind of the patient off the pain. It seems that even a picture of a landscape on the wall helps a little, <span class="ev" data-q="12">although a real window works better</span>.</p>\n'
            '<p><b>E</b> &nbsp;The study has changed the way hospitals are built. <span class="ev" data-q="4">Many new ones have gardens between the buildings</span>, large windows next to the beds, and plants in the waiting rooms. Of course, a tree cannot replace a good doctor, and no hospital should spend its money on flowers and save on staff. But <span class="ev" data-q="13">the idea of Ulrich is cheap, and it has no harmful effects</span>. A window, it seems, is a kind of medicine for the mood.</p>',
       qtitle='Questions 1–4', rub='Which paragraph contains the following information? Write the correct letter, A–E.',
       qs='<p>{1} a description of two different views</p><p>{2} possible explanations for the effect</p><p>{3} a personal memory that led to a study</p><p>{4} examples of how hospital buildings have changed</p>'
          '<h3>Questions 5–9</h3><p>Choose TRUE, FALSE or NOT GIVEN.</p>'
          '<div class="tfq"><p>{5:no} Ulrich spent a long time in hospital when he was a child.</p>{5:tf}</div><div class="tfq"><p>{6:no} The rooms with trees were larger than the other rooms.</p>{6:tf}</div>'
          '<div class="tfq"><p>{7:no} All the patients in the study had had the same operation.</p>{7:tf}</div><div class="tfq"><p>{8:no} The patients with a view of trees needed less medicine against pain.</p>{8:tf}</div>'
          '<div class="tfq"><p>{9:no} Ulrich received a prize for his study.</p>{9:tf}</div>'
          '<h3>Questions 10–13</h3><p>Choose the correct letter, A, B or C.</p>'
          '<div class="tfq mc"><p>{10:no} Why were many doctors surprised in 1984?</p><p>A. They did not believe the numbers.<br>B. They had never thought about what patients could see.<br>C. They had done the same study before.</p>{10:abc}</div>'
          '<div class="tfq mc"><p>{11:no} What do researchers disagree about?</p><p>A. why a view of nature helps<br>B. whether patients like plants<br>C. how many windows a room needs</p>{11:abc}</div>'
          '<div class="tfq mc"><p>{12:no} What does the writer say about pictures of landscapes?</p><p>A. They work as well as a real window.<br>B. They have no effect.<br>C. They help less than a real view.</p>{12:abc}</div>'
          '<div class="tfq mc"><p>{13:no} What is the opinion of the writer in the last paragraph?</p><p>A. Hospitals should spend less on staff.<br>B. Trees are more important than doctors.<br>C. The idea is useful and costs little.</p>{13:abc}</div>',
       ans=[['B'], ['D'], ['A'], ['E'], ['FALSE'], ['FALSE'], ['TRUE'], ['TRUE'], ['NOT GIVEN'], ['B'], ['A'], ['C'], ['C']],
       ex=['a small group of trees … a brown brick wall: đoạn <b>B</b>.', 'Some believe … Others think …: đoạn <b>D</b>.', 'remembered something from his own childhood: đoạn <b>A</b>.', 'gardens, large windows, plants in the waiting rooms: đoạn <b>E</b>.',
           'in bed at home, không phải trong bệnh viện.', 'The rooms were the same in every other way.', 'who had had the same operation.', 'They needed fewer strong drugs against pain.', 'Bài không nói gì về giải thưởng.',
           'Nobody had asked what the patients could see.', 'researchers still argue about the reasons.', 'although a real window works better.', 'cheap, and it has no harmful effects.'],
       post='What can you see from your window? Does it help you to relax?'),
)

# ============================================================ c6 · Day 30 · chữa Mock test 6, kết thúc khóa
NEW['c6'] = dict(
 title='Mock test 6: feedback and goals', en='Mock test 6: feedback and goals', boo='tick', unit=('11 + 12', 'Review and Mock test 6'), mins=[10, 20, 20, 20, 15, 5],
 pages='Feedback on Mock test 6 · bring your marked test: Listening, Reading, Writing Task 1 and 2, and your Speaking notes · bring your goals of Day 15',
 path=['Mock test 6: your answers and your teacher’s comments',
       'Four scores · the hardest questions again · a better paragraph · Part 2, second try · one goal for each skill',
       'After the course: your plan for the real IELTS test'],
 book='Keep your marked tests in your file · Finish Complete 5–6.5 WB pages 6–17 if you have not done them yet', app='Speaking app: record your new Part 2 talk about something that was difficult to learn',
 cls=[
  dict(t='page', group='Results', boo='report', title='My four scores', sub='Listening, Reading, Writing and Speaking · compare them with Mock test 5',
       say='Mock test 6 was the last test of this course. Today, you can see how far you have come since Mock test 5!',
       blocks=[{'b': 'score4', 'tag': 'Step 1', 'title': 'Write your four scores of Mock test 6', 'key': 'mock6', 'r': '📝 Copy the scores from your test paper. They stay on this device, and you will see them again on the last page of today’s lesson.', 'rows': S40},
               {'b': 'score4', 'tag': 'Step 2', 'title': 'Your scores of Mock test 5', 'key': 'mock5', 'r': '📝 These are the scores that you wrote on Day 15. Is the table empty? Copy them from the test in your file.', 'rows': S40},
               {'b': 'text', 'html': '<h3>What do the numbers mean?</h3><p>Find your number of correct answers in the table. The band is on the left.</p>@bands:40:40'
                                    '<p>These bands are a guide from our centre, not an official IELTS result. For Writing and Speaking, your teacher uses the four IELTS criteria and gives you one band for each skill.</p>'
                                    '<h3>Talk to your partner</h3><ol class="cues"><li>Which skill went up the most since Mock test 5?</li><li>Which skill stayed the same or went down?</li><li>Look at your goals of Day 15. Which goal did you reach?</li></ol>'}]),
  dict(t='listen', **{'from': (71, 0)}, group='Listening', title='Listening again – Catch the traps', sub='Ten short parts of Mock test 6 · 10 gaps',
       say='A date that is not free, a number that grows, an old plan: in Mock test 6, the first thing that you heard was often not the answer.',
       rub='Listen to ten short parts of Mock test 6 again. Complete what the speakers say. Write ONE WORD OR A NUMBER for each gap.',
       pre=[['“Her birthday is on the 13th of June.” “I’m afraid somebody has already booked that evening. But the 14th is free.” Which date goes on the form?', ['13', '14', 'both'], 1, 'Ngày 13 đã có người đặt. Đáp án là ngày còn trống.'],
            ['“Thirty. Oh, wait, she’s invited her neighbours, too. So 35.” The words “Oh, wait” tell you that …', ['the first number is the answer', 'the speaker is going to change the number', 'the speaker is angry'], 1, 'Oh, wait: người nói sắp sửa lại thông tin.'],
            ['“Last year, there were 3,000, and this time, we’re expecting 5,000.” The question asks about THIS year. You choose …', ['3,000', '5,000', '8,000'], 1, 'this time = this year.']],
       form='<h3>Part 1 · River Star</h3><table class="form"><tbody>\n'
            '<tr><th>Question 4<br>Answer: 14</th><td>“Her birthday is on the {1} of June. Is that possible?”</td></tr>\n'
            '<tr><th>Question 5<br>Answer: 35</th><td>“{2}. Oh, wait, she’s invited her neighbours, too.”</td></tr>\n'
            '<tr><th>Question 6<br>Answer: 6.30</th><td>“We usually leave at {3}, but in June, we can start earlier.”</td></tr></tbody></table>\n'
            '<h3>Part 2 · The city marathon</h3><table class="form"><tbody>\n'
            '<tr><th>Question 1<br>Answer: B, 5,000</th><td>“Last year, there were {4}, and this time, we’re expecting 5,000.”</td></tr>\n'
            '<tr><th>Question 2<br>Answer: B</th><td>“But it won’t finish at the {5} this year.”</td></tr>\n'
            '<tr><th>Question 5<br>Answer: C</th><td>“We can’t pay you, and only the runners get a {6}.”</td></tr></tbody></table>\n'
            '<h3>Part 3 · The film project</h3><table class="form"><tbody>\n'
            '<tr><th>Question 1<br>Answer: A</th><td>“First, we wanted to film the old {7}, but it’s closed now.”</td></tr>\n'
            '<tr><th>Question 2<br>Answer: B, ten</th><td>“Only ten? I thought it was {8}.”</td></tr></tbody></table>\n'
            '<h3>Part 4 · A short history of chocolate</h3><table class="form"><tbody>\n'
            '<tr><th>Question 1<br>Answer: drink</th><td>“But nobody {9} chocolate then.”</td></tr>\n'
            '<tr><th>Question 5<br>Answer: rich</th><td>“But sugar was {10}, too, so for the next 200 years, only rich people could buy chocolate.”</td></tr></tbody></table>',
       ans=[['13th', '13', 'thirteenth'], ['Thirty', 'thirty', '30'], ['seven', '7'], ['3,000', '3000', '3.000'], ['market'], ['medal'], ['cinema'], ['fifteen', '15'], ['ate'], ['expensive']],
       ex=['Sinh nhật là ngày <b>13th</b>, nhưng tối đó đã có người đặt. Tiệc tổ chức ngày 14th.', 'Lúc đầu là <b>thirty</b> khách. Thêm hàng xóm nữa là 35.', 'Thường ngày tàu đi lúc <b>seven</b>. Lần này đi lúc half past six.',
           'Năm ngoái có <b>3,000</b> người chạy. Năm nay là 5,000.', 'Năm nay đích không còn ở <b>market</b> mà ở sân vận động mới.', 'Chỉ người chạy mới có <b>medal</b>. Tình nguyện viên được bữa sáng miễn phí.',
           'Lúc đầu hai bạn định quay <b>cinema</b> cũ. Sau đó chọn cô đầu bếp của trường.', '<b>fifteen</b> phút là quy định năm ngoái. Năm nay tối đa là ten phút.',
           'Thời đó chưa ai ăn (<b>ate</b>) sô-cô-la. Nó là một thức uống (drink).', 'Đường cũng <b>expensive</b>, nên chỉ người giàu (rich) mới mua được.'],
       audio=[['Man', 'Her birthday is on the 13th of June. Is that possible?'], ['Woman', 'I’m afraid somebody has already booked that evening. But the 14th is free.'],
              ['Man', 'Thirty. Oh, wait, she’s invited her neighbours, too. So 35.'],
              ['Woman', 'No problem. The boat can carry 50. We usually leave at seven, but in June, we can start earlier.'], ['Man', 'Some of the guests are quite old, so could we leave at half past six?'],
              ['Man', 'Three years ago, there were 800 runners. Last year, there were 3,000, and this time, we’re expecting 5,000. So we really need your help. The oldest runner is 84, and she’s coming with her two grandsons. She told me that they were too slow for her.'],
              ['Man', 'The race will start at eight in front of the town hall, as always. But it won’t finish at the market this year. There’s too little space. The last kilometre goes into the new stadium, and there are seats for all the families. There’ll also be a big screen, so that you can watch the runners on their way.'],
              ['Man', 'We can’t pay you, and only the runners get a medal. But if you come at six, there’s a big free breakfast. The pancakes are famous! I can say that because I make them.'],
              ['Tom', 'We’ve finally got a topic, Miss. First, we wanted to film the old cinema, but it’s closed now.'], ['Rosa', 'So we thought about somebody that everyone knows, but nobody really knows. Mrs Bell!'],
              ['Teacher', 'I had no idea! Remember that the film can’t be longer than ten minutes.'], ['Rosa', 'Only ten? I thought it was fifteen.'],
              ['Teacher', 'The story begins thousands of years ago in Central America. But nobody ate chocolate then. It was a drink, and it was cold. The beans grow inside a large fruit, directly on the trunk of the tree. People dried them in the sun, broke them on a hot stone and mixed them with water.'],
              ['Teacher', 'In the 16th century, the Spanish brought the beans to Europe. They took out the chilli and added sugar. Suddenly, everybody at the king’s court was crazy about it. But sugar was expensive, too, so for the next 200 years, only rich people could buy chocolate. In London, there were special houses where gentlemen met to drink it, read the newspaper and talk about politics. Doctors gave it to their patients, too, and I’m sure that nobody complained.']],
       post='Which trap caught you in the test? Show your partner the question on your test paper.'),
  dict(t='read', **{'from': (71, 6)}, timer=12, group='Reading', title='Reading again – Find the evidence', sub='Passage 3 of Mock test 6 · 10 gaps · 12 minutes',
       say='“The island that whistles” mixes facts with the opinions of the writer. Today, you find the words that gave each answer.',
       pre=[['Matching information: “a disadvantage of using your voice”. In the passage, you look for …', ['the same words', 'the same idea in other words', 'the first paragraph'], 1, 'Câu hỏi nói ý chung. Bài đọc cho ví dụ cụ thể.'],
            ['The writer says: “I cannot agree with them.” So the answer to their opinion is …', ['YES', 'NO', 'NOT GIVEN'], 1, 'Người viết không đồng ý: NO.'],
            ['Nothing in the passage compares the whistled language with Spanish lessons. The answer is …', ['YES', 'NO', 'NOT GIVEN'], 2, 'Bài không nói tới: NOT GIVEN.']],
       ev=['after a few minutes, you had no voice', 'There are only two whistles for the five vowels', 'many families left the island because there was no work', 'Researchers have looked at the brains of the whistlers',
           'every child on La Gomera has had whistling lessons at school', 'I cannot agree with them', 'The island teaches us how flexible the human brain is', 'I think that they are too strict',
           'The listener has to understand the meaning from the rest of the sentence', 'some of them use it to talk in secret when there are too many tourists around'],
       qtitle='Questions 1–10', rub='These sentences explain the answers of the test. Complete each sentence with ONE WORD from the passage.',
       qs='<div class="notes"><h3>Why was that the answer?</h3>'
          '<p><b>Test question 1: A</b></p><ul><li>You could shout, but after a few minutes, you had no {1}.</li></ul>'
          '<p><b>Test question 2: B</b></p><ul><li>There are only two whistles for the five {2}.</li></ul>'
          '<p><b>Test question 3: C</b></p><ul><li>Many families left the island because there was no {3}.</li></ul>'
          '<p><b>Test question 4: D</b></p><ul><li>Researchers have looked at the {4} of the whistlers.</li></ul>'
          '<p><b>Test question 5: E</b></p><ul><li>Every child on the island has had whistling {5} at school.</li></ul>'
          '<p><b>Test question 6: NO</b></p><ul><li>The writer cannot {6} with people who say that the language should be allowed to disappear.</li></ul>'
          '<p><b>Test question 7: YES</b></p><ul><li>The island teaches us how {7} the human brain is.</li></ul>'
          '<p><b>Test question 8: NO</b></p><ul><li>The writer thinks that the people who find the shows terrible are too {8}.</li></ul>'
          '<p><b>Test question 13: sentence</b></p><ul><li>The listener has to understand the {9} from the rest of the sentence.</li></ul>'
          '<p><b>Test question 14: secret</b></p><ul><li>Young people talk in secret when there are too many {10} around.</li></ul></div>',
       ans=[['voice'], ['vowels'], ['work'], ['brains'], ['lessons'], ['agree'], ['flexible'], ['strict'], ['meaning'], ['tourists']],
       ex=['you had no <b>voice</b> = a disadvantage of using your voice.', 'two whistles for the five <b>vowels</b> = the number of different sounds.', 'there was no <b>work</b>: một lý do khiến ít người huýt sáo hơn.',
           'looked at the <b>brains</b> = a scientific study.', 'whistling <b>lessons</b> at school = how young people learn the language.', 'I cannot <b>agree</b> with them: người viết không đồng ý: NO.',
           'how <b>flexible</b> the human brain is: ngôn ngữ này dạy ta một điều về bộ não: YES.', 'they are too <b>strict</b>: người viết không muốn cấm các buổi diễn: NO.',
           'understand the <b>meaning</b> from the rest of the sentence = look at the whole sentence.', 'too many <b>tourists</b> around = when tourists are near.'],
       post='Look at your test paper. For each wrong answer in Passage 3, underline the evidence in the passage.'),
  dict(t='page', group='Writing', boo='write', title='Writing – My weakest paragraph, again', sub='Use your teacher’s comments · rewrite one paragraph of Mock test 6',
       say='Do not rewrite the whole test. Choose the one paragraph that lost the most marks, and make it strong.',
       blocks=[{'b': 'text', 'html': '<h3>Three steps</h3><ol class="cues"><li><b>Read</b> all your teacher’s comments on Task 1 and Task 2.</li><li><b>Choose</b> the paragraph with the most comments. It can be from Task 1 or from Task 2.</li>'
                                    '<li><b>Ask</b> four questions about this paragraph:</li></ol><ul class="cues"><li>Does it do its job? (introduction, overview, body or conclusion)</li><li>Task 1: is every number the same as in the charts? Task 2: is there only one view in each body paragraph?</li>'
                                    '<li>Does it have at least two formulas of Units 11 and 12?</li><li>Are the verbs correct?</li></ul>'},
               {'b': 'write', 'tag': 'Rewrite', 'title': 'My new paragraph', 'min': 50, 'model': '@mock', 'of': 72,
                'task': '<p><b>Task 1:</b> The charts below show how many hours people of different ages exercised per week in the town of Weston in 2005 and 2025, and the main reasons for exercise in two age groups in 2025.</p>'
                        '<p><b>Task 2:</b> Some people believe that governments should put a high tax on sugary drinks and snacks. Others think that people should be free to decide what they eat and drink. Discuss both views and give your own opinion.</p><p>Rewrite <b>ONE</b> paragraph of your test.</p>',
                'steps': [('My teacher’s comments', 'Copy the two most important comments about this paragraph.', 8), ('My new paragraph', 'Write the whole paragraph again. Change every sentence that your teacher marked.', 42)],
                'check': ['I chose the paragraph with the most comments', 'I changed every sentence that my teacher marked', 'I used at least two formulas of Units 11 and 12', 'I checked my verbs and my spelling']}]),
  dict(t='page', group='Speaking', boo='speak', title='Speaking Part 2 – Second try', sub='The cue card of Mock test 6 again · with ideas and a sample answer',
       say='Same card, better talk! Look at your teacher’s notes, plan with the table, then speak for two full minutes.',
       blocks=[{'b': 'text', 'html': '<h3>Before you speak again</h3><ol class="cues"><li>Read your teacher’s Speaking notes. What was the main problem: time, ideas, words or grammar?</li><li>In the table below, choose one idea in each box.</li>'
                                    '<li>Tell your partner what you are going to do better this time.</li></ol>'},
               {'b': 'cue', 'name': 'Mock test 6 · Part 2 again', 'title': 'Describe something that you learned and that was difficult at first.', 'last': 'how you felt when you could finally do it',
                'points': [('What it was', ['I’d like to talk about| typing with ten fingers.', 'I learned it| last summer, when I was sixteen.']),
                           ('Why you wanted to learn it', ['I wanted to learn it because| I was going to take a test on a computer.', 'My aim was| to write an essay in forty minutes.']),
                           ('Who or what helped you', ['What helped me most was| a free website with short exercises.', 'My sister helped, too:| she covered my hands with a towel.'])],
                'aime': (['When I could finally do it, I felt| proud and a little surprised.'],
                         ['It was| very slow at first, only eight words a minute.', 'There were| mistakes in every line.', 'It took| three months of practice.'],
                         ['I wanted to| give up after the first week.', 'I enjoyed| the day when I stopped looking at my hands.', 'Personally, I think| everybody should learn it at school.'],
                         ['For example,| it took me ten minutes to type my own address.', 'In the past,| I used to look at my fingers all the time.', 'Nowadays,| I type forty words a minute.', 'In the future,| I want to type just as fast in English.']),
                'sample': '**I’d like to talk about** typing with ten fingers. **I learned it** last summer, when I was sixteen.\n'
                          '**I wanted to learn it because** I was going to take a test on a computer, and I typed with two fingers, like my grandfather. **My aim was** to write an essay in forty minutes.\n'
                          '**What helped me most was** a free website with short exercises. **My sister helped, too:** she covered my hands with a towel, so that I could not look at the keys.\n'
                          '**When I could finally do it, I felt** proud and a little surprised. **It was** very slow at first, only eight words a minute, and **there were** mistakes in every line. **I wanted to** give up after the first week.\n'
                          '**For example,** it took me ten minutes to type my own address. **In the past,** I used to look at my fingers all the time. **Nowadays,** I type forty words a minute, and **in the future,** I want to type just as fast in English.'},
               {'b': 'timer'},
               {'b': 'text', 'html': '<h3>Your partner checks</h3><ul class="cues"><li>The talk is longer than in the test. Aim for two minutes.</li><li>All four points are there.</li><li>There are at least three past simple verbs, one <b>used to</b> and one comparison between then and now.</li></ul>'
                                    '<p>Then change roles.</p>'}]),
  dict(t='page', group='Goals', boo='trophy', title='My goals for the real test', sub='One small goal for each skill · what comes after this course',
       say='You have finished the course IELTS 5.0–5.5. Well done! Now choose four small goals to take with you.',
       blocks=[{'b': 'score4', 'tag': 'Now', 'title': 'My scores in Mock test 6', 'key': 'mock6', 'r': '📝 These are the scores that you wrote at the start of the lesson. You can still change them.', 'rows': S40},
               {'b': 'write', 'tag': 'Next', 'title': 'One goal for each skill', 'min': 24,
                'task': '<p>Write <b>one goal for each skill</b> for the weeks before your test. Start with <b>I will …</b></p><p><b>Good goals are small and clear:</b></p>'
                        '<ul><li>I will wait for words such as “Oh, wait” and “but” before I write a number.</li><li>I will give each reading passage twenty minutes and then move on.</li><li>I will write Task 1 in twenty minutes and stop.</li>'
                        '<li>I will record one Part 2 talk every week and check that it is two minutes long.</li></ul>',
                'steps': [('Listening', 'What cost you marks: Part 3, Part 4, numbers that changed or spelling?', 6), ('Reading', 'Time, Passage 3, Yes / No / Not Given or the summary?', 6),
                          ('Writing', 'Look at your teacher’s comments again.', 6), ('Speaking', 'Longer answers, better words or clearer sounds?', 6)],
                'check': ['Each goal starts with <b>I will</b>', 'Each goal says what I will do and how often', 'I showed my goals to my teacher'],
                'model': '<p><b>Listening:</b> I will do one Part 4 every week and check every answer that I changed.</p><p><b>Reading:</b> I will do one full reading test every two weeks with a clock on the table.</p>'
                         '<p><b>Writing:</b> I will write one report and one essay every week and count my words.</p><p><b>Speaking:</b> I will answer three Part 3 questions every day with an explanation and an example.</p>'},
               {'b': 'text', 'html': '<h3>What comes next</h3><p>You have finished the course IELTS 5.0–5.5. In 30 lessons, you have written reports about processes, maps and two charts, and you now know all four types of essay.</p>'
                                    '<ul class="cues"><li><b>Compare</b> your scores in Mock tests 5 and 6. Two tests show your level better than one.</li><li><b>Ask your teacher</b> when you are ready for the real test, and which course is right for you now.</li>'
                                    '<li><b>Keep the rhythm:</b> one listening part, one reading passage and one Part 2 talk every week.</li><li><b>Keep your file:</b> your test papers, your goals and your Formula bank are your best revision book.</li></ul>'
                                    '<p>Remember: mock test scores are a guide from our centre. They are not an official IELTS result, and they do not promise a band in the real test.</p>'}])],
 hw=[
  dict(t='page', group='Review', boo='tick', title='Reading skills – True, False or Not Given?', sub='Two short texts · check every statement against the text · 20 questions',
       say='TRUE: the text says the same. FALSE: the text says the opposite. NOT GIVEN: the text does not tell you. Do not use what you know about the world!',
       blocks=[{'b': 'text', 'html': '<h3>Text 1 · Tomasz and the dark</h3><p>Tomasz moved from Poland to Norway in October to work as a nurse. He had learned Norwegian for a year, so the language was not his biggest problem. The darkness was. In December, the sun rose at ten and set at three, and he felt tired all day. '
                                    'A colleague told him to go outside every day at noon, whatever the weather, and to take vitamin D. She also invited him to join her choir, although he could not sing. By February, Tomasz felt better. '
                                    'He still cannot sing, but he has stayed in the choir, because that is where he met his best friends.</p>'},
               {'b': 'set', 'tag': 'Text 1', 'title': 'True, False or Not Given? · 10 questions', 'r': '🔎 Choose TRUE, FALSE or NOT GIVEN.',
                'qs': [('Tomasz moved to Norway to study.', 'FALSE|TRUE|NOT GIVEN', 'to work as a nurse: trái với đề.'),
                       ('He had studied Norwegian before he arrived.', 'TRUE|FALSE|NOT GIVEN', 'He had learned Norwegian for a year.'),
                       ('The language was his biggest problem.', 'FALSE|TRUE|NOT GIVEN', 'the language was not his biggest problem.'),
                       ('In December, there were only about five hours of daylight.', 'TRUE|FALSE|NOT GIVEN', 'the sun rose at ten and set at three.'),
                       ('His colleague had also moved from another country.', 'NOT GIVEN|TRUE|FALSE', 'Bài không nói đồng nghiệp là người nước nào.'),
                       ('She advised him to go outside in the middle of the day.', 'TRUE|FALSE|NOT GIVEN', 'go outside every day at noon.'),
                       ('Tomasz took vitamin D every day.', 'NOT GIVEN|TRUE|FALSE', 'Đồng nghiệp khuyên như vậy, nhưng bài không nói anh ấy có làm theo không.'),
                       ('Tomasz was a good singer.', 'FALSE|TRUE|NOT GIVEN', 'he could not sing.'),
                       ('He left the choir in February.', 'FALSE|TRUE|NOT GIVEN', 'he has stayed in the choir.'),
                       ('He met his best friends in the choir.', 'TRUE|FALSE|NOT GIVEN', 'that is where he met his best friends.')]},
               {'b': 'text', 'html': '<h3>Text 2 · Lunch without phones</h3><p>Last year, a secondary school with 800 pupils decided that phones must stay in the lockers during the lunch break. The idea came from the pupils themselves, not from the teachers. A survey had shown that most pupils ate their lunch in ten minutes and then looked at a screen until the bell rang. '
                                    'At first, there were complaints, especially from the oldest classes. After a few weeks, however, the pupils started a table-tennis competition, and the library reported that it had lent twice as many books as before. '
                                    'At the end of the year, the pupils voted on the rule. About two thirds wanted to keep it. They are now planning one day a month without phones for the teachers, too.</p>'},
               {'b': 'set', 'tag': 'Text 2', 'title': 'True, False or Not Given? · 10 questions', 'r': '🔎 Choose TRUE, FALSE or NOT GIVEN.',
                'qs': [('Phones are not allowed in the school at any time.', 'FALSE|TRUE|NOT GIVEN', 'Chỉ trong giờ nghỉ trưa: during the lunch break.'),
                       ('The idea came from the pupils.', 'TRUE|FALSE|NOT GIVEN', 'The idea came from the pupils themselves.'),
                       ('Most pupils spent only a short time eating.', 'TRUE|FALSE|NOT GIVEN', 'ate their lunch in ten minutes.'),
                       ('The oldest pupils complained the most.', 'TRUE|FALSE|NOT GIVEN', 'especially from the oldest classes.'),
                       ('The school has a new sports hall.', 'NOT GIVEN|TRUE|FALSE', 'Bài không nhắc tới nhà thể thao.'),
                       ('The table-tennis competition was organised by the teachers.', 'FALSE|TRUE|NOT GIVEN', 'the pupils started a table-tennis competition.'),
                       ('The library lent more books than before.', 'TRUE|FALSE|NOT GIVEN', 'twice as many books as before.'),
                       ('The marks of the pupils improved during the year.', 'NOT GIVEN|TRUE|FALSE', 'Bài không nói gì về điểm số.'),
                       ('Most pupils voted against the rule.', 'FALSE|TRUE|NOT GIVEN', 'About two thirds wanted to keep it.'),
                       ('The pupils want a day without phones for the teachers.', 'TRUE|FALSE|NOT GIVEN', 'planning one day a month without phones for the teachers.')]}]),
  dict(t='page', group='Writing', boo='write', title='Writing Task 2 – Children who never play outside (Body 2 and conclusion)', sub='Formulas 6, 8, 9 and 10 · 12 questions · finish the essay of Day 26',
       say='On Day 26, you wrote the introduction and the reasons. Today, you add the solutions and the conclusion!',
       blocks=[{'b': 'set', 'tag': 'Step 1', 'title': 'The solutions and the conclusion · 12 questions',
                'qs': [('As [[for]] the solutions, one effective way would be to make the streets safer.', 'Công thức 9: As for the solutions, …'),
                       ('One effective way would be ___ the streets safer.', 'to make|make|making', 'Công thức 9: would be to + V.'),
                       ('Cities could close some streets to cars on Sundays, so [[that]] children can play there.', 'so that + can.'),
                       ('As a [[result]], parents would worry less.', 'Công thức 9: As a result, …'),
                       ('What is [[more]], schools should open their playgrounds at weekends.', 'Công thức 9: What is more, …'),
                       ('A good example [[of]] this is a school near my home.', 'Công thức 8: A good example of this is …'),
                       ('Turn the problem into a solution: “The streets are dangerous.”', 'Close some streets to cars on Sundays.|Buy more phones.|Build more car parks.', 'Công thức 6: từ vấn đề tới giải pháp.'),
                       ('Turn the problem into a solution: “Children have no place to play.”', 'Open the school playgrounds after lessons.|Give more homework.|Close the parks at night.', 'Công thức 6: từ vấn đề tới giải pháp.'),
                       ('In conclusion, the lack of outdoor play is mainly [[caused]] by screens and dangerous traffic.', 'Công thức 10: … is mainly caused by …'),
                       ('…, but it can be changed ___ cities make their streets safer.', 'if|so|because', 'Công thức 10: but it can be changed if …'),
                       ('The conclusion of a two-question essay …', 'answers both questions once more.|gives a new solution.|tells a personal story.', 'Kết bài trả lời lại cả hai câu hỏi, không thêm ý mới.'),
                       ('~Every afternoon, about fifty children play there.', 'Ví dụ tốt có con số cụ thể.')]},
               {'b': 'write', 'tag': 'Step 2', 'title': 'Write Body 2 and the conclusion', 'min': 110,
                'task': '<p><b>Many children today spend less time playing outside than children did in the past. Why is this happening? What can be done to change it?</b></p>'
                        '<p>You wrote the introduction and Body 1 on Day 26. Now write <b>Body 2</b> (the solutions) and the <b>conclusion</b>.</p>',
                'steps': [['Body 2: the solutions', '**As for the solutions, one effective way would be to** … **so that** … **As a result,** … **What is more,** … **A good example of this is** …', 75],
                          ['Conclusion', '**In conclusion,** … **is mainly caused by** … **, but it can be changed if** …', 35]],
                'check': ['Body 2 has two solutions', 'Each solution answers one of the reasons in Body 1', 'One example with a real place or number', 'No new ideas in the conclusion'],
                'model': '<p>As for the solutions, one effective way would be to make the streets safer. Cities could close some streets to cars on Sundays, so that children can ride their bikes and play football there. '
                         'As a result, parents would worry less, and families would meet their neighbours. What is more, schools should open their playgrounds in the afternoon and at weekends. '
                         'A good example of this is a school near my home, where the gate is now open until six. Every afternoon, about fifty children play there, and a parent watches them.</p>'
                         '<p>In conclusion, the lack of outdoor play is mainly caused by screens and dangerous traffic, but it can be changed if cities make their streets safer and if schools open their playgrounds.</p>'}]),
  dict(t='dict', title='After the last mock test', segs=[[['Teacher', 'Mock test 6 was the last test of this [[course]].']], [['Student', 'My reading score went up by four [[points]].']],
                                                       [['Teacher', 'Compare it with your [[goals]] of Day 15.']], [['Student', 'I reached three of the [[four]].']],
                                                       [['Teacher', 'Then write new ones for the real [[test]].']], [['Student', 'I will. Thank you for your [[patience]], Miss.']]]),
  dict(t='warm', title='Word review', sub='12 words of Units 11 and 12', say='Twelve words about new places and healthy living. Take them with you to the real test!',
       words=['homesick', 'adapt', 'belong', 'permanent', 'occupation', 'majority', 'nutritious', 'harmful', 'prevent', 'evidence', 'encourage', 'well-being'])],
 lis=dict(t='listen', title='Extra listening – Breakfast in five countries', sub='Table completion · 10 questions', say='A radio programme takes you to five breakfast tables. Read the table first: what kind of word is missing in each gap?',
       rub='Complete the table. Write ONE WORD ONLY for each answer.',
       pre=[['Table completion: the speaker talks about the table …', ['row by row, from left to right', 'column by column', 'in no order'], 0, 'Bài nghe đi theo từng hàng, từ trái sang phải.'],
            ['Gap 4 – “people drink ___, not coffee”. You will hear both drinks. You write …', ['coffee', 'the other drink', 'both'], 1, 'not coffee: đáp án là thức uống còn lại.'],
            ['Gap 8 – “most people only eat it at the ___”. What kind of word is it?', ['a time, such as weekend', 'a kind of food', 'a country'], 0, 'at the + thời gian.']],
       form='<table class="qt2"><thead><tr><th>Country</th><th>People eat</th><th>Good to know</th></tr></thead><tbody>'
            '<tr><th>Japan</th><td>rice, soup and grilled {1}</td><td>on working days, many families eat {2}</td></tr>'
            '<tr><th>Turkey</th><td>cheese, olives, tomatoes and bread with {3}</td><td>people drink {4}, not coffee</td></tr>'
            '<tr><th>Mexico</th><td>eggs and beans with a hot {5}</td><td>the main meal of the day is {6}</td></tr>'
            '<tr><th>England</th><td>eggs, bacon, beans and {7}</td><td>most people only eat it at the {8}</td></tr>'
            '<tr><th>Vietnam</th><td>noodle soup with beef or {9}</td><td>people usually eat it in the {10}</td></tr></tbody></table>',
       ans=[['fish'], ['bread'], ['honey'], ['tea'], ['sauce'], ['lunch'], ['toast'], ['weekend'], ['chicken'], ['street']],
       ex=['a piece of grilled <b>fish</b>.', 'many families now eat <b>bread</b>, because it’s faster.', 'bread with <b>honey</b>.', 'many small glasses of <b>tea</b>. Không ai uống coffee vào bữa sáng.', 'eggs and beans with a hot <b>sauce</b>.',
           'the main meal of the day is <b>lunch</b>.', 'eggs, bacon, beans and <b>toast</b>.', 'only have time for it at the <b>weekend</b>.', 'with beef or <b>chicken</b>.', 'They eat it in the <b>street</b>, không nấu ở nhà.'],
       audio=[['Woman', 'Welcome to Food for Thought. Tell me what you eat in the morning, and I’ll tell you where you come from. Today, we’re travelling to five countries before lunch. Have your pen ready for the table.'],
              ['Woman', 'We begin in Japan. A traditional breakfast there looks like a small dinner: a bowl of rice, a bowl of soup and a piece of grilled fish. It’s light and nutritious, but it takes time. So on working days, many families now eat bread, because it’s faster.'],
              ['Woman', 'In Turkey, breakfast covers the whole table. There’s white cheese, olives, tomatoes and cucumber, and something sweet: bread with honey. And nobody drinks coffee with it, although the country is famous for it. Breakfast comes with many small glasses of tea.'],
              ['Woman', 'Now to Mexico. A typical breakfast is a plate of eggs and beans with a hot sauce, and warm corn bread on the side. It’s a big meal, but it isn’t the biggest. In Mexico, the main meal of the day is lunch, which many families eat in the middle of the afternoon.'],
              ['Woman', 'In England, visitors expect the famous cooked breakfast every day: eggs, bacon, beans and toast. The truth is that most English people only have time for it at the weekend. From Monday to Friday, it’s a bowl of cereal or nothing at all.'],
              ['Woman', 'And finally, Vietnam, where breakfast is a hot noodle soup with beef or chicken and a lot of fresh herbs. People don’t usually cook it at home, because the soup needs many hours. They eat it in the street, on small plastic chairs, before they go to work.'],
              ['Woman', 'So, five countries and five breakfasts: hot or cold, sweet or salty. Which one would you like to try tomorrow?']],
       post='Describe a typical breakfast in your family. Is it the same at the weekend?'),
 red=dict(t='read', timer=20, title='Extra reading – Why we forget', sub='Yes / No / Not Given, Summary completion, Multiple choice · 13 questions · 20 minutes',
       say='The last extra reading of the course is about your own memory. Look for the opinions of the writer: “in my view”, “I believe”, “it seems to me”.',
       pre=[['Yes / No / Not Given questions ask about …', ['the views of the writer', 'the dates in the passage', 'the title'], 0, 'Yes / No / Not Given hỏi về quan điểm của người viết.'],
            ['Summary completion: “Choose ONE WORD ONLY from the passage.” You must …', ['copy the word exactly', 'change the form of the word', 'use your own word'], 0, 'Chép nguyên từ trong bài.'],
            ['The writer says nothing about the statement. You choose …', ['YES', 'NO', 'NOT GIVEN'], 2, 'Người viết không nói gì: NOT GIVEN.']],
       ptitle='Why we forget',
       text='<p><b>A</b> &nbsp;In 1885, a German researcher, Hermann Ebbinghaus, published the results of an unusual experiment. <span class="ev" data-q="6">He had only one subject: himself.</span> For months, <span class="ev" data-q="7">he learned lists of short syllables without meaning</span>, such as “zof” and “wid”, and tested how many he could still remember after an hour, a day and a week. The results were depressing. After one hour, more than half of the syllables had gone. <span class="ev" data-q="8">After a day, he had lost about two thirds.</span></p>\n'
            '<p><b>B</b> &nbsp;Ebbinghaus drew his results as a line that falls steeply at first and then more slowly: the “forgetting curve”. Students who see it for the first time often lose hope. In my view, they read it the wrong way. <span class="ev" data-q="1">The curve does not show that learning is useless.</span> It shows when we should repeat. Ebbinghaus himself found that each time he studied a list again, <span class="ev" data-q="9">the curve became flatter</span>. After four or five repetitions, <span class="ev" data-q="10">with longer and longer breaks between them</span>, most of the list stayed in his memory for months.</p>\n'
            '<p><b>C</b> &nbsp;This is the reason why <span class="ev" data-q="2">one long evening before a test is such a poor method</span>. A student who reads her notes for five hours on Sunday will forget most of them by Wednesday. A student who studies for one hour on five different days will spend the same time and remember far more. Schools know this, yet most of them still teach a topic once, test it once and never return to it. <span class="ev" data-q="3">I believe that this is a serious mistake.</span></p>\n'
            '<p><b>D</b> &nbsp;A second discovery is more recent. Researchers asked two groups of students to learn a text. The first group read it four times. <span class="ev" data-q="11">The second group read it once and then tried to write down everything that they remembered</span>, three times. A week later, the second group knew much more. It seems that the effort of pulling something out of the memory makes it stronger. <span class="ev" data-q="12">Reading feels easy and pleasant, which is exactly why it does not work so well.</span></p>\n'
            '<p><b>E</b> &nbsp;What does this mean for somebody who is learning a language? First, short and regular practice beats long and rare practice. <span class="ev" data-q="13">Ten minutes every day are worth more than two hours on Saturday.</span> Second, close the book and test yourself: cover the meaning of a word, say it aloud, and then check. It is not pleasant to discover how much you have forgotten. However, it seems to me that <span class="ev" data-q="5">this unpleasant moment is where the real learning happens</span>.</p>',
       qtitle='Questions 1–5', rub='Do the statements agree with the views of the writer? Choose YES, NO or NOT GIVEN.',
       qs='<div class="tfq"><p>{1:no} The forgetting curve shows that learning is a waste of time.</p>{1:yn}</div><div class="tfq"><p>{2:no} Studying for many hours on the evening before a test is a good method.</p>{2:yn}</div>'
          '<div class="tfq"><p>{3:no} Schools are wrong to teach a topic only once.</p>{3:yn}</div><div class="tfq"><p>{4:no} Ebbinghaus should have tested other people, too.</p>{4:yn}</div>'
          '<div class="tfq"><p>{5:no} The uncomfortable feeling of testing yourself is useful.</p>{5:yn}</div>'
          '<h3>Questions 6–10</h3><p>Complete the summary. Choose ONE WORD ONLY from the passage for each answer.</p>'
          '<div class="notes"><h3>The experiment of Ebbinghaus</h3><p>Ebbinghaus did his experiment on {6}. He learned lists of {7} that had no meaning. After a day, about two {8} of them were lost. '
          'When he repeated a list, the curve became {9}. The best results came when the {10} between the repetitions grew longer.</p></div>'
          '<h3>Questions 11–13</h3><p>Choose the correct letter, A, B or C.</p>'
          '<div class="tfq mc"><p>{11:no} In the more recent study, what did the second group do?</p><p>A. They read the text four times.<br>B. They read the text once and then tested themselves.<br>C. They listened to the text.</p>{11:abc}</div>'
          '<div class="tfq mc"><p>{12:no} According to the writer, why does reading work less well than testing?</p><p>A. It takes too long.<br>B. It is too easy.<br>C. It is boring.</p>{12:abc}</div>'
          '<div class="tfq mc"><p>{13:no} What advice does the writer give to language learners?</p><p>A. Practise for a short time every day.<br>B. Study for two hours on Saturdays.<br>C. Read the book again and again.</p>{13:abc}</div>',
       ans=[['NO'], ['NO'], ['YES'], ['NOT GIVEN'], ['YES'], ['himself'], ['syllables'], ['thirds'], ['flatter'], ['breaks'], ['B'], ['B'], ['A']],
       ex=['The curve does not show that learning is useless: trái với đề.', 'such a poor method: trái với đề.', 'I believe that this is a serious mistake.', 'Người viết không nêu ý kiến về việc này.', 'this unpleasant moment is where the real learning happens.',
           'He had only one subject: <b>himself</b>.', 'lists of short <b>syllables</b> without meaning.', 'he had lost about two <b>thirds</b>.', 'the curve became <b>flatter</b>.', 'with longer and longer <b>breaks</b> between them.',
           'read it once and then tried to write down everything that they remembered.', 'Reading feels easy and pleasant, which is exactly why it does not work so well.', 'Ten minutes every day are worth more than two hours on Saturday.'],
       post='How will you repeat the words of this course? Make a plan for the next four weeks.'),
)
