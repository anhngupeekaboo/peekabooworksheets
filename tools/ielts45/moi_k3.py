"""Day mới của khóa IELTS 5.0–5.5 (Unit 9–12): 4 buổi luyện đề (p9–p12) và 2 buổi chữa bài thi (c5, c6).
Nội dung viết mới hoàn toàn. Không có từ mới, không có công thức mới: chỉ dùng từ, dạng câu hỏi và công thức đã học tới buổi đó.
t='warm': thẻ ôn các từ đã học (bakhoa lấy nghĩa và tiếng từ trang flashcard gốc) · 'from': dùng lại bài của đề thi thử để chữa, lấy nguyên văn từ đề."""
FOG = {'kind': 'multi', 'charts': [
  {'kind': 'flow', 'title': 'Diagram 1: Water from fog', 'steps': [('🥅', 'put up large nets on a hill'), ('🌫️', 'the wind pushes the fog through the nets'), ('💧', 'small drops of water collect on the net'), ('🪣', 'the drops run down into a tank'), ('🏡', 'take the water to the village through a pipe')]},
  {'kind': 'flow', 'title': 'Diagram 2: Water from the sea', 'steps': [('🌊', 'pump sea water into a factory'), ('🏖️', 'filter it to remove sand and plants'), ('⚙️', 'push the water through a very thin filter at high pressure: the salt stays behind'), ('🧪', 'add minerals to improve the taste'), ('🛢️', 'store the water in large tanks'), ('🏙️', 'pump it to the city')]}]}
HYD = {'kind': 'flow', 'title': 'How electricity is produced from river water', 'steps': [('🧱', 'build a dam across a river'), ('🌊', 'store the water in a large lake behind the dam'), ('🚪', 'open the gates'), ('⬇️', 'the water flows down through a wide pipe'),
       ('⚙️', 'the water turns a turbine (a large wheel)'), ('⚡', 'the turbine drives a generator: electricity is produced'), ('🗼', 'send the electricity through cables to towns'), ('🏞️', 'return the water to the river')]}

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
  dict(t='listen', once=True, group='Listening', title='Listening – My home is a boat', sub='Test practice · Sentence completion, Multiple choice · 10 questions · listen once',
       say='A reporter visits a woman who lives on a houseboat. Read the questions for 30 seconds, then listen once.',
       rub='Questions 1–5: complete the sentences. Write ONE WORD OR A NUMBER for each answer. Questions 6–10: choose the correct letter, A, B or C.',
       pre=[['Sentence 3 – “The ceiling in the kitchen is only ___ metres high.” What kind of answer is it?', ['a number with a point, such as 1.9', 'a colour', 'a year'], 0, 'Chiều cao: số thập phân, đọc là one point nine.'],
            ['Question 8 – “People think it’s cold. In fact, …” Where is the answer?', ['before “In fact”', 'after “In fact”', 'in the question'], 1, 'In fact báo hiệu thông tin đúng.'],
            ['Question 10 asks what she likes MOST. She will mention all three options. Choose …', ['the first one', 'the one after “but the best thing is”', 'the last word that you hear'], 1, 'but the best thing is … báo hiệu đáp án.']],
       form='<h3>Questions 1–5</h3><div class="notes"><h3>Ilse’s houseboat</h3><ul><li>The boat was built in {1}.</li><li>In the past, it carried {2}.</li><li>The ceiling in the kitchen is only {3} metres high.</li><li>Ilse grows vegetables on the {4}.</li><li>She pays {5} euros a month for her place on the canal.</li></ul></div>'
            '<h3>Questions 6–10</h3><div class="tfq mc"><p>{6:no} Why did Ilse move onto a boat?</p><p>A. Flats in the city were too expensive.<br>B. She loves sailing.<br>C. Her family owned the boat.</p>{6:abc}</div>'
            '<div class="tfq mc"><p>{7:no} What does she say about the space?</p><p>A. It is bigger than her old flat.<br>B. It is small, but well planned.<br>C. It is too small for guests.</p>{7:abc}</div>'
            '<div class="tfq mc"><p>{8:no} What is the biggest problem in winter?</p><p>A. The boat is cold.<br>B. The boat moves in the wind.<br>C. The water pipes freeze.</p>{8:abc}</div>'
            '<div class="tfq mc"><p>{9:no} What must happen every four years?</p><p>A. The roof must be painted.<br>B. The boat must be taken out of the water.<br>C. The engine must be replaced.</p>{9:abc}</div>'
            '<div class="tfq mc"><p>{10:no} What does Ilse like most about her home?</p><p>A. the neighbours<br>B. the view<br>C. the quiet</p>{10:abc}</div>',
       ans=[['1962'], ['potatoes'], ['1.9'], ['roof'], ['320'], ['A'], ['B'], ['C'], ['B'], ['A']],
       ex=['She was built in <b>1962</b>.', 'she carried <b>potatoes</b> from the farms to the city.', 'it’s only <b>1.9</b> metres.', 'I grow tomatoes and beans up on the <b>roof</b>.', 'I pay <b>320</b> euros a month. 900 là tiền thuê căn hộ cũ.',
           'I simply couldn’t pay the rent for a flat any more.', 'It’s smaller, but every corner is used.', 'The real problem is the <b>pipes</b>. When they freeze, I have no water.', 'the boat has to be lifted out of the water.', 'but the best thing is the <b>neighbours</b>.'],
       audio=[['Reporter', 'This week, I’m visiting people with unusual homes. Today, I’m on a canal in the city centre with Ilse, who lives on a houseboat. Ilse, tell me about your boat.'],
              ['Woman', 'Well, she’s older than I am. She was built in 1962. For thirty years, she carried potatoes from the farms to the city. You can still smell them on a hot day!'],
              ['Reporter', 'It’s very cosy in here. But I have to keep my head down.'], ['Woman', 'Yes, sorry. The living room is fine, but in the kitchen, the ceiling is low. It’s only 1.9 metres. My brother hits his head every time he visits.'],
              ['Reporter', 'And I saw some plants when I arrived.'], ['Woman', 'That’s my garden. There’s no space for one next to the boat, so I grow tomatoes and beans up on the roof.'],
              ['Reporter', 'Is it cheap to live like this?'], ['Woman', 'Cheaper than a flat. I pay 320 euros a month for my place on the canal. My old flat cost 900.'],
              ['Reporter', 'Is that why you moved here? Or do you love sailing?'], ['Woman', 'I’ve never sailed in my life, and nobody in my family had a boat. I simply couldn’t pay the rent for a flat any more.'],
              ['Reporter', 'How much space do you have?'], ['Woman', 'Thirty square metres. It’s smaller than my old flat, but every corner is used. The stairs are drawers, and the table folds into the wall. I’ve even had six guests for dinner.'],
              ['Reporter', 'What about winter? It must be freezing.'], ['Woman', 'People think it’s cold. In fact, my little stove heats the whole boat in ten minutes. And you get used to the wind. The real problem is the pipes. When they freeze, I have no water.'],
              ['Reporter', 'Is there a lot of work to do on a boat?'], ['Woman', 'Some. I paint the roof when it needs it. But every four years, the boat has to be lifted out of the water, so that the bottom can be checked. That’s expensive.'],
              ['Reporter', 'And what do you like most? The view must be lovely.'], ['Woman', 'It is, and it’s quiet at night. But the best thing is the neighbours. On the water, everybody helps each other. Last week, three of them repaired my engine.']],
       post='Could you live on a boat? Tell your partner one advantage and one problem.'),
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
