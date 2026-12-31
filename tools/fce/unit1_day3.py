"""FCE A Day 3 (SB 12–13, Writing Part 1). Cô chốt 31/12/2026: worksheets không đi sâu phần viết (giáo viên dạy trên lớp, giao viết ở nhà), tập trung Use of English.
Dữ liệu, unit1.py dựng trang. Câu và bài đều tự viết, không chép sách."""
WORDS = ['as a result', 'as for', 'for that reason', 'in addition', 'in contrast', 'in general', 'nevertheless', 'overall', 'therefore', 'yet', 'circle', 'envy', 'insecure', 'maintain', 'sociable', 'tendency',
         'bring up', 'deal with', 'fall out with', 'get on with', 'look after', 'make up with', 'talk sth over', 'turn up']
DEFS = {'as a result': 'because of what happened before', 'as for': 'used to start talking about another person or thing', 'for that reason': 'because of the fact that you have just mentioned', 'in addition': 'also; used to add another idea',
        'in contrast': 'used to compare two people or things that are very different', 'in general': 'usually, in most situations', 'nevertheless': 'in spite of what has just been said', 'overall': 'when you think about everything together',
        'therefore': 'so; used to introduce a result', 'yet': 'but; used to join a surprising idea', 'circle': 'a group of friends', 'envy': 'to wish that you had something that another person has', 'insecure': 'not confident about yourself',
        'maintain': 'to make something continue in the same way', 'sociable': 'friendly and happy to be with other people', 'tendency': 'something that a person often does or that often happens',
        'bring up': 'to start talking about a subject', 'deal with': 'to do something to solve a problem', 'fall out with': 'to have an argument and stop being friends with somebody', 'get on with': 'to have a good relationship with somebody',
        'look after': 'to take care of somebody or something', 'make up with': 'to become friends again after an argument', 'talk sth over': 'to discuss a problem before you make a decision', 'turn up': 'to arrive, often without telling people first'}
# bài 2
JOB = ['as for', 'in addition', 'in contrast', 'in general', 'overall', 'therefore', 'yet']
JOBX = ['for example', 'firstly']
JOBD = {k: DEFS[k] for k in JOB}
L8 = [('My brother is very sociable. ___, my sister prefers to stay at home.', ['In contrast', 'As a result', 'In addition'], 0, 'brother ≠ sister → <b>in contrast</b>.'),
      ('Our flat is close to the school. ___, it’s near the beach.', ['Therefore', 'In addition', 'Yet'], 1, 'one more good point → <b>in addition</b>.'),
      ('Dad starts work at five in the morning. ___, he goes to bed early.', ['Nevertheless', 'As for', 'As a result'], 2, 'reason → <b>result</b>.'),
      ('___ my grandparents, they’re always busy in their garden.', ['As for', 'Overall', 'In contrast'], 0, 'a new person + comma: <b>as for + noun</b>.'),
      ('The bus was an hour late, ___ nobody complained.', ['therefore', 'yet', 'overall'], 1, 'a surprise → <b>yet</b> = but.'),
      ('She lives alone and has no family nearby. ___, she often rings her old friends.', ['In contrast', 'Yet', 'For that reason'], 2, 'reason → <b>for that reason</b>.'),
      ('The film was too long. ___, I enjoyed it.', ['Nevertheless', 'Therefore', 'In addition'], 0, 'bad point, but a good feeling → <b>nevertheless</b>.'),
      ('There are good points and bad points. ___, I think living with your family is the better choice.', ['As for', 'Overall', 'As a result'], 1, 'your final opinion → <b>overall</b>.')]
AU_BOX = ['as for', 'in addition', 'in contrast', 'overall', 'therefore', 'yet']
AU = ('My aunt Linh is the most sociable person in our family. She sings in a choir and, <b>(1)</b> [[in addition]], she teaches yoga twice a week. She’s hardly ever at home, <b>(2)</b> [[yet]] she always finds time to ring me. '
      'My uncle, <b>(3)</b> [[in contrast]], is very quiet and loves reading. He works at night and <b>(4)</b> [[therefore]] sleeps in the morning, so I never call before lunch. <b>(5)</b> [[Overall]], I think they make a perfect couple.')
AUX = ['(1) <b>in addition</b> = also', '(2) <b>yet</b> = but, a surprise', '(3) <b>in contrast</b>: a sociable aunt, a quiet uncle', '(4) <b>therefore</b> = so, a result', '(5) <b>Overall</b> = the final opinion', '<b>as for</b> is extra. It needs a noun after it: as for my uncle, …']
# bài 3
P1_T = 'Three generations, one roof'
P1 = ['When my grandmother moved in with us last year, I wasn’t sure about it. {1|I had to <b>(1)</b> ____ my bedroom with my little brother}, and {2|I was afraid of losing my <b>(2)</b> ____ space}. In fact, it was one of the best things that has ever happened to our family.',
      'Gran makes friends easily, and {3|she <b>(3)</b> ____ on well with everybody}, including my noisy classmates. {4|She also <b>(4)</b> ____ me excellent advice.} If I have a problem at school, {5|we talk it <b>(5)</b> ____ while we’re cooking dinner}. My parents are often busy with work. {6|Gran, in <b>(6)</b> ____, always has time to listen.}',
      'Of course, life isn’t perfect. {7|Gran and I sometimes fall <b>(7)</b> ____ with each other}, usually about the television, but we always make up before bedtime. {8|And <b>(8)</b> ____ to my grandmother, I can now cook six different dishes!}']
P1_Q = [('I had to ___ my bedroom', ['divide', 'share', 'join', 'mix'], 1, '<b>share</b> a room <b>with</b> somebody'),
        ('my ___ space', ['single', 'alone', 'personal', 'only'], 2, '<b>personal space</b> = a place that is only for you'),
        ('she ___ on well with everybody', ['goes', 'keeps', 'comes', 'gets'], 3, '<b>get on well with</b> somebody'),
        ('She also ___ me excellent advice', ['gives', 'tells', 'makes', 'says'], 0, '<b>give</b> somebody <b>advice</b>'),
        ('we talk it ___', ['over', 'along', 'up', 'away'], 0, '<b>talk something over</b> = discuss a problem'),
        ('Gran, in ___, always has time', ['order', 'case', 'contrast', 'place'], 2, 'busy parents ≠ Gran → <b>in contrast</b>'),
        ('Gran and I sometimes fall ___', ['down', 'off', 'behind', 'out'], 3, '<b>fall out with</b> somebody = argue'),
        ('___ to my grandmother', ['because', 'thanks', 'except', 'instead'], 1, '<b>thanks to</b> somebody = because of their help')]
P2_T = 'My sister’s new life'
P2 = ('My sister Thu started university <b>(1)</b> [[in|last]] September. She decided <b>(2)</b> [[to]] live in a flat with two friends. At first it wasn’t easy. <b>(3)</b> [[Although|Though|While]] she had cooked at home before, she had never planned meals for a whole week. '
      'As <b>(4)</b> [[a]] result, the girls ate noodles almost every night! Life in the flat is much better now <b>(5)</b> [[than]] it was then. They take turns to cook, and they talk about their problems instead <b>(6)</b> [[of]] arguing. '
      'In spite <b>(7)</b> [[of]] living two hours away, Thu comes home every month. She misses us, <b>(8)</b> [[but|yet|though|although]] she says that living with friends has made her more independent.')
P2X = ['(1) <b>in</b> + month', '(2) decide <b>to</b> + V0', '(3) <b>Although</b> + S + V (Though is also correct)', '(4) as <b>a</b> result', '(5) better <b>than</b>', '(6) instead <b>of</b> + V-ing', '(7) in spite <b>of</b> + V-ing', '(8) <b>but</b> joins a different idea (yet, though are also correct)']
# bài 4
CON = [['although · though · even though', '<b>+ S + V</b>', '<b>Although</b> it was cold, we went out.', '<s>Although it was cold, but we</s> → <b>Although</b> it was cold, we'],
       ['despite · in spite of', '<b>+ noun / V-ing</b>', '<b>Despite</b> the cold, we went out.<br><b>In spite of</b> feeling cold, we went out.', '<s>despite of</s> → <b>despite</b> · in spite <b>of</b>'],
       ['despite the fact that', '<b>+ S + V</b>', 'We went out <b>despite the fact that</b> it was cold.', '<s>despite it was cold</s> → <b>despite the fact that</b> it was cold'],
       ['however · nevertheless', '<b>new sentence + comma</b>', 'It was cold. <b>Nevertheless,</b> we went out.', '<s>It was cold, however we</s> → It was cold. <b>However,</b> we']]
CONH = ['', 'Formula', 'Example', 'Common mistake']
A6 = [('___ it was raining, we walked to my cousin’s house.', ['Despite', 'Although', 'However'], 1, '<b>although + S + V</b>: it was raining.'),
      ('___ the traffic, everybody arrived on time.', ['In spite of', 'Even though', 'In spite'], 0, '<b>in spite of + noun</b>: the traffic.'),
      ('He finished the race despite ___ a bad knee.', ['he had', 'have', 'having'], 2, '<b>despite + V-ing</b>.'),
      ('We took a taxi. ___, we were still late.', ['Although', 'Nevertheless', 'Despite'], 1, 'new sentence + comma → <b>nevertheless</b>.'),
      ('I enjoyed the trip ___ the fact that I was ill.', ['although', 'even though', 'despite'], 2, '<b>despite the fact that + S + V</b>.'),
      ('___ she lives far away, we talk every day.', ['Even though', 'In spite of', 'Despite'], 0, '<b>even though + S + V</b>: she lives.')]
K5 = [('We went swimming although the water was cold.', 'We went swimming [[despite the cold water|despite the cold|despite the cold temperature|despite it being cold|despite the water being cold]].', 'DESPITE', '<b>despite + noun</b>'),
      ('Although he was tired, Nam helped me with my project.', 'In [[spite of being|spite of feeling]] tired, Nam helped me with my project.', 'SPITE', 'in <b>spite of + V-ing</b>'),
      ('Lan is afraid of dogs, but she looked after my puppy.', 'Lan looked after my puppy [[even though she is|even though she’s|though she is|though she’s]] afraid of dogs.', 'THOUGH', '<b>even though + S + V</b>'),
      ('In spite of having very little money, they travelled around Europe.', 'They travelled around Europe [[although they had]] very little money.', 'ALTHOUGH', '<b>although + S + V</b>: they had'),
      ('I was late, but the teacher wasn’t angry.', 'The teacher wasn’t angry [[despite the fact that|despite the fact]] I was late.', 'FACT', '<b>despite the fact that + S + V</b>')]
K3 = [('Living with friends is cheaper than living alone.', 'Living with friends isn’t [[as expensive as|so expensive as]] living alone.', 'AS', 'cheaper than → <b>not as expensive as</b>'),
      ('I have never met anyone more sociable than Vy.', 'Vy is [[the most sociable]] person I have ever met.', 'MOST', 'never … more than → <b>the most + adj</b>'),
      ('A flat is much more expensive than a room.', 'A room is [[far cheaper than|far less expensive than]] a flat.', 'FAR', '<b>far + comparative + than</b>')]
# bài 5
WF_T = 'Moving out'
WF = ('Leaving home is one of the biggest <b>(1)</b> [[decisions]] <span class="stem">DECIDE</span> that young people make. Living alone gives you <b>(2)</b> [[independence]] <span class="stem">INDEPENDENT</span>, but it also brings new <b>(3)</b> [[responsibilities]] <span class="stem">RESPONSIBLE</span>: '
      'you have to cook, clean and pay the bills. For many students, <b>(4)</b> [[loneliness]] <span class="stem">LONELY</span> is the hardest part, so new <b>(5)</b> [[friendships]] <span class="stem">FRIEND</span> are very important. '
      'My cousin Quan moved into student <b>(6)</b> [[accommodation]] <span class="stem">ACCOMMODATE</span> last year. His parents gave him a lot of <b>(7)</b> [[encouragement]] <span class="stem">ENCOURAGE</span>, and he soon felt at home. He says it was the best <b>(8)</b> [[preparation]] <span class="stem">PREPARE</span> for adult life.')
WFX = ['(1) one of the biggest + plural noun: decide → <b>decisions</b>', '(2) give you + noun: independent → <b>independence</b>', '(3) responsible → responsibility → <b>responsibilities</b> (cook, clean, pay the bills)', '(4) the subject is a noun: lonely → <b>loneliness</b>',
       '(5) are → plural: friend → <b>friendships</b>', '(6) accommodate → <b>accommodation</b> (cc, mm)', '(7) a lot of + noun: encourage → <b>encouragement</b>', '(8) the best + noun: prepare → <b>preparation</b>']
PV6 = [('Please don’t ___ money at dinner. It always starts an argument.', ['bring up', 'make up with', 'turn up'], 0, '<b>bring up</b> a subject = start talking about it.'),
       ('Hoa ___ her best friend last week, and now they aren’t speaking.', ['got on with', 'looked after', 'fell out with'], 2, '<b>fall out with</b> somebody = argue.'),
       ('Two days later, Hoa said sorry and ___ her friend.', ['fell out with', 'made up with', 'dealt with'], 1, '<b>make up with</b> somebody = become friends again.'),
       ('Why don’t we meet and ___ the problem?', ['talk over', 'turn up', 'get on with'], 0, '<b>talk over</b> a problem = discuss it.'),
       ('My aunt ___ difficult customers every day at work.', ['turns up', 'falls out', 'deals with'], 2, '<b>deal with</b> a person or a problem.'),
       ('Nobody had invited him, but he ___ anyway.', ['brought up', 'turned up', 'looked after'], 1, '<b>turn up</b> = arrive.')]
PV4 = [('My sister and I are very different, but we get [[on|along]] well with each other.', 'get <b>on</b> well with somebody'), ('I’m looking forward [[to]] seeing my cousins at Tet.', 'look forward <b>to</b> + V-ing'),
       ('Dad has taken [[up]] painting since he stopped working.', 'take <b>up</b> a hobby = start doing it'), ('Funny videos always cheer me [[up]] when I’m sad.', 'cheer somebody <b>up</b>')]
# dạy trên lớp
BLOCKS = [
 ('Writing Part 1: the essay', ['', 'What to write', 'Useful language', 'Formal style', 'Common mistake'], [
   ['Introduction', 'the topic <b>in your own words</b>', 'Many young people… · It is often said that…', '<b>many</b>, not <s>loads of</s>', '<s>copying the question</s>'],
   ['Notes 1 and 2', '<b>one paragraph</b> for each note, with a reason', 'Firstly, … · In addition, … · because, since', '<b>do not</b>, not <s>don’t</s>', '<s>a list of ideas without reasons</s>'],
   ['Your own idea', '<b>a new idea</b>, different from notes 1 and 2', 'Another important point is… · For example, …', '<b>children</b>, not <s>kids</s>', '<s>writing about note 1 again</s>'],
   ['Conclusion', '<b>your opinion</b>: answer the question', 'Overall, … · In conclusion, I believe that…', '<b>I believe</b>, not <s>I reckon</s>', '<s>adding a new idea here</s>'],
   ['Length', '<b>140 to 190 words</b>, 4 or 5 paragraphs', 'plan first, check at the end', 'no greeting, no name', '<s>Dear teacher,</s>']],
  [('Which words fit an essay? ___ teenagers spend most of the day at school.', ['Loads of', 'Many', 'Tons of'], 1, '<b>many</b> is formal enough for an essay.'),
   ('The notes say: 1 money, 2 free time, 3 (your own idea). You must write about ___.', ['all three notes', 'only two notes', 'one note in detail'], 0, 'You lose marks if a note is missing.'),
   ('The last paragraph starts like this: “___, I believe that living with friends is better for students.”', ['Firstly', 'For example', 'In conclusion'], 2, 'the last paragraph + your opinion → <b>in conclusion</b>.')]),
 ('Linking words', ['', 'Linking words', 'How to use them', 'Example', 'Common mistake'], [
   ['Add an idea', '<b>in addition, also</b>', 'new sentence + comma', 'It’s cheap. <b>In addition,</b> it’s near.', '<s>In addition it’s</s> → In addition<b>,</b> it’s'],
   ['Different idea', '<b>in contrast, yet, nevertheless</b>', '<b>yet</b> can join two parts of one sentence', 'It’s small, <b>yet</b> it feels like home.', '<s>In the contrast</s> → <b>In contrast</b>'],
   ['Result', '<b>therefore, as a result, for that reason</b>', 'reason first, result second', 'He was ill. <b>As a result,</b> he stayed in.', '<s>As result</s> → As <b>a</b> result'],
   ['New topic', '<b>as for + noun</b>', 'start of a sentence', '<b>As for</b> my friends, they live nearby.', '<s>As for they live</s> → As for <b>my friends</b>, they live'],
   ['Sum up', '<b>in general, overall</b>', 'final opinion', '<b>Overall,</b> I prefer living at home.', '<s>In generally</s> → <b>In general</b>']],
  [('Close friends often like the same films. ___, they enjoy the same music.', ['In contrast', 'As a result', 'In addition'], 2, 'one more thing they share → <b>in addition</b>.'),
   ('My older cousin has already been to university. ___, I always ask her for advice.', ['For that reason', 'Yet', 'As for'], 0, 'reason → result: <b>for that reason</b>.'),
   ('___ money, most students need some help from their parents.', ['Overall', 'As for', 'Therefore'], 1, 'a new topic + noun → <b>as for</b>.')]),
 ('Part 4: although, despite, in spite of', CONH, CON,
  [('___ he is only fifteen, he cooks for the whole family.', ['Despite', 'Although', 'In spite of'], 1, '<b>although + S + V</b>: he is.'),
   ('We had a good time despite ___ lost twice.', ['getting', 'we got', 'got'], 0, '<b>despite + V-ing</b>.'),
   ('The flat is tiny. ___, the rent is high.', ['Although', 'Despite', 'Nevertheless'], 2, 'new sentence + comma → <b>nevertheless</b>.')]),
 ('Phrasal verbs: family and friends', ['', 'Meaning', 'Grammar', 'Example', 'Common mistake'], [
   ['bring up', 'start talking about', 'bring <b>it</b> up', 'Don’t <b>bring up</b> the exam!', '<s>bring up it</s> → bring <b>it</b> up'],
   ['fall out', 'argue, stop being friends', 'fall out <b>with</b> somebody', 'I <b>fell out with</b> my cousin.', '<s>fall out to him</s> → fall out <b>with</b> him'],
   ['make up', 'become friends again', 'make up <b>with</b> somebody', 'We <b>made up</b> the next day.', '<s>made up him</s> → made up <b>with</b> him'],
   ['talk over', 'discuss a problem', 'talk <b>it</b> over', 'Let’s <b>talk it over</b> tonight.', '<s>talk over it</s> → talk <b>it</b> over'],
   ['deal with', 'solve, take action', 'deal with <b>it</b>', 'Mum <b>dealt with</b> the problem.', '<s>deal it</s> → deal <b>with</b> it']],
  [('They had a big argument, but they soon ___.', ['fell out', 'made up', 'brought up'], 1, '<b>make up</b> = become friends again.'),
   ('I don’t know how to ___ this problem. Can you help me?', ['deal with', 'turn up', 'fall out'], 0, '<b>deal with</b> a problem.'),
   ('That’s a difficult question. Let’s sit down and talk ___.', ['over it', 'it', 'it over'], 2, 'the pronoun goes in the middle: talk <b>it</b> over.')])]
