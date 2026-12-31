"""FCE A Unit 1 tách theo buổi học: fce-a-day1 (SB 6–7) và fce-a-day2 (SB 9–11). Lịch và ý tưởng cô đã xem 31/12/2026.
Day 1: Flashcards · Matching · Use of English làm quen · Listening · Dictation. Day 2: handout công thức + 5 worksheets.
Câu hỏi, câu ví dụ tự soạn theo chủ đề bài trong sách; phần nghe trích câu ngắn từ script Track 02–03, đọc bằng edge-tts. Khung trang và khung chấm bài: build_ws.py.
Dùng: python3 tools/fce/unit1.py"""
import os, json, re, html, shutil, asyncio, hashlib, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import build_ws as W, ws_a, data_a1 as D, unit1_day3 as T3
PC, ROOT, e, sec, en = W.PC, W.ROOT, html.escape, W.sec, W.en
SITE = 'https://anhngupeekaboo.github.io/peekabooworksheets/'
W.last = lambda b: 5
CSS = ('<style>.zbar a.home,.zbar .zoom,.zbar .prt{flex:none}.zbar .prt{white-space:nowrap}'
       '@media(max-width:560px){.zbar{gap:6px}.zbar a.home{font-size:14px;padding:7px 10px}#zreset,.zbar .prt span{display:none}.zoom span{min-width:44px!important}html body .pk-bk{left:1px;width:34px;height:34px}html body .pk-bk svg{width:18px;height:18px}.zbar .prt{margin:0;padding:0;width:40px;height:38px;font-size:18px;background:#fff}}'
       '.ev{background:#fffdf3;border:2px solid #ffe58a;border-radius:14px;padding:10px 14px;margin:0 0 12px}.ev p{margin:0 0 8px;font-weight:800}.sen{display:block;width:100%;text-align:left;border:0;background:none;font:700 17px/1.6 Nunito,sans-serif;color:#33304a;padding:6px 10px;border-radius:10px;cursor:pointer;min-height:44px}'
       '.sen:hover{background:#fff5cc}.sen[aria-pressed=true]{background:#dbe5ff;text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:4px}.ev.ok .sen[aria-pressed=true],.sen.right{background:#c9f4da}.ev.bad .sen[aria-pressed=true]:not(.right){background:#ffdada}'
       '.two .opts{grid-template-columns:repeat(2,minmax(0,1fr))}.q .opts:has(>:nth-child(4)){grid-template-columns:repeat(2,minmax(0,1fr))}'
       '.hq{display:flex;gap:14px;align-items:center;justify-content:space-between}.hq svg{width:96px;height:96px;flex:none}'
       '@media print{.sen{min-height:0;padding:2px 6px}.ev{break-inside:avoid}}</style>')

# ------------------------------------------------------------------ Day 1
UNIT = ['anxiety', 'approach', 'at least', 'at once', 'celebrate', 'community', 'consequence', 'contribute', 'demanding', 'distinguish', 'energetic', 'enhance', 'expose', 'formal',
        'function', 'highlight', 'informal', 'involved', 'make a comparison', 'nature', 'obsession', 'participate', 'relieved', 'rely', 'significant', 'support', 'thrilling', 'tradition']
DEFS = {k: v for b in ws_a.BLOCKS[:2] for k, v in b['defs'].items()}
EXTRA_VI = {'involved': 'tham gia (involved in)', 'nature': 'thiên nhiên; bản tính'}
ALL = {c['w']: c for n in (1, 2, 3, 4) for c in D.cards(n)}
CARDS = [dict(ALL[w], vi=EXTRA_VI.get(w, ALL[w]['vi']), df=DEFS[w]) for w in UNIT]
CARDS3 = [dict(ALL[w], df=T3.DEFS[w]) for w in T3.WORDS]
ROUNDS = [(['celebrate', 'tradition', 'community', 'energetic', 'thrilling', 'formal', 'support', 'participate', 'enhance', 'at least'], ['anxiety', 'function']),
          (['anxiety', 'consequence', 'obsession', 'relieved', 'rely', 'distinguish', 'informal', 'contribute', 'demanding'], ['community', 'approach']),
          (['approach', 'nature', 'at once', 'expose', 'highlight', 'function', 'involved', 'significant', 'make a comparison'], ['rely', 'formal'])]
ME_BOX = ['anxiety', 'participate', 'relieved', 'rely', 'support', 'thrilling', 'tradition']
ME = [('I often [[rely]] on my older sister when I don’t understand my homework.', '<b>rely on</b> somebody'),
      ('Making spring rolls together before New Year is a [[tradition]] in my family.', '<b>a tradition</b> = something a group of people has done for a long time'),
      ('I felt so [[relieved]] when I found my phone under the sofa.', '<b>relieved</b> = happy because something bad did not happen'),
      ('The roller coaster in Da Nang was the most [[thrilling]] ride of my life.', '<b>thrilling</b> = very exciting'),
      ('More than fifty students [[participated]] in the singing contest last month.', 'last month → past simple: <b>participated in</b>')]

UOE = {
 'a': [('It is hard to ___ the twins from each other.', ['distinguish', 'enhance'], 0, '<b>distinguish</b> A from B = see the difference.'),
       ('The posters ___ the good work that young people do.', ['expose', 'highlight'], 1, '<b>highlight</b> = make people notice something good or important. <i>expose</i> is for something bad or hidden.'),
       ('Our dance group ___ of six girls and four boys.', ['involves', 'consists'], 1, '<b>consist of</b> + the parts.'),
       ('Some fresh herbs will ___ the taste of the soup.', ['enhance', 'distinguish'], 0, '<b>enhance</b> = make something better.'),
       ('Local shops played a significant ___ in the festival.', ['function', 'role'], 1, '<b>play a role in</b> is a fixed phrase.')],
 'b': [('Are you involved [[in]] any school clubs?', 'be involved <b>in</b>'), ('Everyone contributed [[to]] the cost of the party.', 'contribute <b>to</b>'),
       ('Hundreds of teenagers took part [[in]] the clean-up.', 'take part <b>in</b> = participate in'), ('The show consists [[of]] three short plays.', 'consist <b>of</b>'),
       ('Can you distinguish a crocodile [[from]] an alligator?', 'distinguish A <b>from</b> B')],
 'c': [('Red is a [[traditional]] colour at New Year. <span class="stem">TRADITION</span> (adjective)', 'tradition → <b>traditional</b>'),
       ('The street [[celebration|celebrations]] went on until midnight. <span class="stem">CELEBRATE</span> (noun)', 'celebrate → <b>celebration</b>'),
       ('Thank you for your [[contribution|contributions]] to the project. <span class="stem">CONTRIBUTE</span> (noun)', 'contribute → <b>contribution</b>'),
       ('Every [[participant]] in the race got a T-shirt. <span class="stem">PARTICIPATE</span> (noun, a person)', 'participate → <b>participant</b>. <i>participation</i> is the activity.'),
       ('My parents are always very [[supportive]]. <span class="stem">SUPPORT</span> (adjective)', 'support → <b>supportive</b>')],
 'd': [('Many students joined the parade.', 'Many students [[participated in]] the parade.', 'PARTICIPATED', 'join = <b>participate in</b>'),
       ('There are eleven players in the team.', 'The team [[consists of]] eleven players.', 'CONSISTS', 'the whole + <b>consists of</b> + the parts'),
       ('The concert happened in the main square.', 'The concert [[took place]] in the main square.', 'PLACE', 'happen = <b>take place</b>'),
       ('I can’t see the difference between these two songs.', 'I can’t [[distinguish between]] these two songs.', 'DISTINGUISH', '<b>distinguish between</b> two things'),
       ('My cousins helped to organise the street party.', 'My cousins [[were involved in]] organising the street party.', 'INVOLVED', '<b>be involved in</b> + V-ing')]}

SPK = [('Anita', 'G', 'Mumbai, India', ['I celebrated last New Year’s Eve in Mumbai at home with loads of my family, including aunts, uncles and cousins.',
        'The first part of the evening went as expected: games followed by dancing to Bollywood songs.', 'But about half an hour before midnight, we’d all had enough.',
        'But then my eldest cousin suggested taking it in turns to talk about our year.', 'We all learnt so much about each other from sharing our thoughts.', 'It made us feel even closer as a family.']),
       ('Speaker 1', 'B', 'Hong Kong', ['In February, I celebrated Chinese New Year at my grandparents’ home in Hong Kong with family.', 'I felt just as much excitement as when I was a little kid.',
        'As we sat down to eat, I suddenly felt a strong curiosity about why we did all these things.', 'So over dinner, I got Grandma to explain what they meant.', 'She’s great at telling stories, so we all sat listening to her happily.']),
       ('Speaker 2', 'W', 'Bilbao, Spain', ['Most people here in Bilbao spend New Year’s Eve at home with their families and let off fireworks at midnight.', 'The last one was special for my family because in September, my sister’s going to live in New Zealand for two years.',
        'She did her best to cheer us up, and we had a lovely dinner.', 'Then at midnight we watched the celebrations in Madrid on TV and ate twelve grapes as usual.', 'It’s a custom that’s supposed to bring us good luck for the coming year.'])]
LQ = [('<b>Anita.</b> How did the family feel half an hour before midnight?', ['They wanted to start dancing.', 'They were tired of the games and the dancing.', 'They were waiting for more relatives.'], 1, '“we’d all <b>had enough</b>” = we didn’t want any more.', 0, 2),
      ('<b>Anita.</b> What was the best thing about the evening?', ['The family got to know each other better.', 'They met some cousins for the first time.', 'They made plans for a trip together.'], 0, '“We all <b>learnt so much about each other</b>.”', 0, 4),
      ('<b>Speaker 1.</b> How did he feel about the celebration?', ['He found the traditions a little boring.', 'He was less interested than when he was young.', 'He was as excited as he was in his childhood.'], 2, '“<b>just as much excitement as</b> when I was a little kid”', 1, 1),
      ('<b>Speaker 1.</b> What did Grandma do during the meal?', ['She cooked some more dishes.', 'She told them the meaning of the traditions.', 'She sang some old songs.'], 1, '“I <b>got Grandma to explain</b> what they meant.”', 1, 3),
      ('<b>Speaker 2.</b> Why was this New Year’s Eve special for the family?', ['Her sister was moving abroad later that year.', 'They were celebrating in Madrid.', 'There weren’t any fireworks in Bilbao.'], 0, '“my sister’s <b>going to live in New Zealand</b>”. They only watched Madrid on TV.', 2, 1),
      ('<b>Speaker 2.</b> Why do they eat twelve grapes at midnight?', ['Because grapes are good for you', 'Because their sister loves them', 'Because they hope for a lucky year'], 2, '“a custom that’s supposed to <b>bring us good luck</b>”', 2, 4)]
DICT = [('Anita', 'G', 'About half an hour before midnight, we’d all [[had enough]].'), ('Anita', 'G', 'My eldest cousin suggested [[taking it in turns]] to talk about our year.'),
        ('Anita', 'G', 'It made us feel [[even closer]] as a family.'), ('Speaker 1', 'B', 'I felt [[just as much excitement]] as when I was a little kid.'),
        ('Speaker 1', 'B', 'I suddenly felt [[a strong curiosity]] about why we did all these things.'), ('Speaker 1', 'B', 'So over dinner, I [[got Grandma to explain]] what they meant.'),
        ('Speaker 2', 'W', 'Most people here [[let off fireworks]] at midnight.'), ('Speaker 2', 'W', 'The last one was [[special for my family]].'),
        ('Speaker 2', 'W', 'She [[did her best]] to cheer us up, and we had a lovely dinner.'), ('Speaker 2', 'W', 'It’s a custom that’s [[supposed to bring]] us good luck.')]

TET_BOX = ['did her best', 'even closer', 'got Grandma to explain', 'had enough', 'let off fireworks', 'supposed to bring']
TET = [('At midnight the city [[let off fireworks]], and we watched them from the balcony.', '<b>let off fireworks</b>'),
       ('After three hours of card games, we’d all [[had enough]].', '<b>had enough</b> = didn’t want any more'),
       ('We didn’t understand some of the old customs, so we [[got Grandma to explain]] them.', '<b>get somebody to do</b> something'),
       ('My aunt was tired, but she [[did her best]] to cook everyone’s favourite dishes.', '<b>do your best</b> to do something'),
       ('We talked until late. It made us feel [[even closer]] as a family.', '<b>even</b> + comparative')]

# ------------------------------------------------------------------ Day 2
HEAD = ['', 'Formula', 'We use it for', 'Signal words', 'Example', 'Common mistake']
BLOCKS = [
 ('Present tenses', HEAD, [
   ['Present simple', '<b>V0 / V-s</b><br>don’t / doesn’t + V0', 'habits, permanent facts, general truths', 'every day, usually, often, on Saturdays', 'I <b>meet</b> my cousins on Sundays.', '<s>She walk</s> → She <b>walks</b>'],
   ['Present continuous', '<b>am / is / are + V-ing</b>', 'now, a temporary situation, a change', 'now, at the moment, this week', 'I<b>’m staying</b> with Grandma this week.', '<s>I staying</s> → I<b>’m</b> staying'],
   ['State verbs', '<b>present simple</b>, not -ing', 'thoughts, feelings, belonging, senses', 'know, want, like, prefer, believe, belong', 'I <b>know</b> the answer.', '<s>I’m knowing</s> → I <b>know</b>']],
  [('Nina usually ___ to school, but today she’s on the bus.', ['walks', 'is walking', 'walk'], 0, '<b>usually</b> = a habit → present simple.'),
   ('My brother ___ for a race this month, so he’s always tired.', ['trains', 'is training', 'training'], 1, '<b>this month</b> = temporary → present continuous.'),
   ('I ___ this song. Who’s the singer?', ['am loving', 'loving', 'love'], 2, '<b>love</b> is a state verb → present simple.')]),
 ('Talking about the future', HEAD, [
   ['will', '<b>will / won’t + V0</b>', 'a decision now, an offer, a promise, a prediction', 'I think, probably, maybe', 'The phone’s ringing. I<b>’ll get</b> it.', '<s>I will to go</s> → I will <b>go</b>'],
   ['be going to', '<b>am / is / are going to + V0</b>', 'an intention, a prediction from what we see', 'Look!, Be careful!', 'Look at the sky! It<b>’s going to rain</b>.', '<s>I going to</s> → I<b>’m</b> going to'],
   ['Present continuous', '<b>am / is / are + V-ing</b>', 'a plan that is already arranged', 'at six, tonight, on Friday', 'We<b>’re meeting</b> Tom at six.', '<s>We meet him tonight</s> → We<b>’re meeting</b> him'],
   ['Present simple', '<b>V0 / V-s</b>', 'timetables; after <b>when, before, after, until, as soon as</b>', 'at 8.15; when, until', 'I’ll call you <b>when I get</b> home.', '<s>when I will get</s> → when I <b>get</b>']],
  [('“I’m thirsty.” “Sit down. I ___ you some water.”', ['bring', '’ll bring', '’m bringing'], 1, 'an offer made <b>now</b> → will.'),
   ('We ___ the dentist at half past four. It’s in the diary.', ['’re seeing', 'saw', 'see'], 0, 'an <b>arranged plan</b> → present continuous.'),
   ('Don’t open the present until everyone ___ here.', ['will be', 'is going to be', 'is'], 2, '<b>until</b> + present, not will.')]),
 ('Comparisons', ['', 'Formula', 'We use it for', 'Example', 'Common mistake'], [
   ['Short adjective', '<b>adj-er than</b> · the adj-est', 'one syllable, or two with -y', 'Mia is <b>happier than</b> before.', '<s>more happier</s> → <b>happier</b>'],
   ['Long adjective', '<b>more + adj + than</b> · the most + adj', 'two or more syllables', 'Skiing is <b>more thrilling than</b> walking.', '<s>expensiver</s> → <b>more expensive</b>'],
   ['Equal', '<b>as + adj + as</b> · not as + adj + as', 'the same, or not the same', 'I’m <b>not as tall as</b> my brother.', '<s>as tall than</s> → as tall <b>as</b>'],
   ['Less', '<b>less + adj + than</b>', 'the opposite of <i>more</i>', 'Chatting online is <b>less fun than</b> meeting.', '<s>less fun as</s> → less fun <b>than</b>'],
   ['Big difference', '<b>much / far + comparative</b>', 'to make a comparison stronger', 'It’s <b>far healthier</b> to cycle.', '<s>very healthier</s> → <b>far</b> healthier'],
   ['Irregular', 'good → <b>better</b> → the best · bad → <b>worse</b> → the worst · far → <b>further</b> → the furthest', 'learn these by heart', 'This film is <b>better than</b> the book.', '<s>more good</s> → <b>better</b>']],
  [('The second photo is ___ than the first one.', ['more interesting', 'most interesting', 'interestinger'], 0, 'long adjective → <b>more … than</b>.'),
   ('My room isn’t as big ___ yours.', ['than', 'so', 'as'], 2, 'not as + adj + <b>as</b>.'),
   ('Cycling is ___ cheaper than driving.', ['very', 'much', 'more'], 1, '<b>much / far</b> + comparative.')])]
# Day 1, dạy trên lớp: đúng kỹ năng của trang 6–7 (Listening Part 3, Use of English Part 1) và 3 điểm ngữ pháp ghi ở lesson plan Day 1
BLOCKS1 = [
 ('Listening Part 3: same meaning, different words', ['', 'What to listen for', 'The speaker says', 'The statement says', 'Be careful'], [
   ['Same idea', 'different words with <b>the same meaning</b>', '“We <b>found out so much</b> about each other.”', 'I <b>got to know</b> people <b>better</b>.', 'The answer hardly ever repeats the speaker’s words.'],
   ['Feelings', 'what people <b>do</b> tells you how they <b>feel</b>', '“I <b>couldn’t stop smiling</b>.”', 'I was very <b>happy</b>.', 'The word <i>happy</i> may not be in the recording.'],
   ['Trap word', '<b>the same word</b>, but a different idea', '“Nobody asked me about my <b>plans</b>.”', '<s>We talked about our plans.</s>', 'One matching word is not enough.'],
   ['Change', '<b>but, however, in the end</b>', '“It started badly, <b>but in the end</b> we loved it.”', 'I <b>enjoyed</b> the evening.', 'Listen to the end. The answer often comes after <b>but</b>.']],
  [('“It was the first time Grandad had cooked, so nobody expected much. The food was amazing!” The speaker was ___ the meal.', ['disappointed by', 'surprised by', 'too tired for'], 1, '<b>nobody expected much</b> + <b>amazing</b> = surprised.'),
   ('“We wanted to watch the parade, but it was pouring with rain, so we played cards at home.” The speaker ___.', ['went to the parade', 'was too tired to go out', 'had to change the plan'], 2, '<b>but … so …</b> = a different plan. <i>Parade</i> is a trap word.'),
   ('“I spent the evening in the kitchen with my aunt. Now I can make spring rolls on my own.” The speaker ___.', ['learnt to do something new', 'missed all the food', 'cooked without any help'], 0, '<b>now I can</b> make … = learnt to do something new.')]),
 ('Use of English Part 1: verb patterns', ['', 'Pattern', 'Meaning', 'Example', 'Common mistake'], [
   ['participate', '<b>participate in</b> = <b>take part in</b> + N / V-ing', 'join an activity', 'Fifty schools <b>took part in</b> the event.', '<s>participate to</s> → participate <b>in</b>'],
   ['contribute', '<b>contribute</b> (sth) <b>to</b> + N / V-ing', 'help something to succeed', 'We all <b>contributed</b> ideas <b>to</b> the show.', '<s>contribute for</s> → contribute <b>to</b>'],
   ['consist', '<b>consist of</b> + N', 'be made of', 'The band <b>consists of</b> four students.', '<s>is consisted of</s> → <b>consists of</b>'],
   ['involve', '<b>be / get involved in</b> + N / V-ing', 'be part of', 'I’d like to <b>get involved in</b> helping people.', '<s>involved to help</s> → involved <b>in helping</b>'],
   ['distinguish', '<b>distinguish</b> A <b>from</b> B · <b>between</b> A <b>and</b> B', 'see the difference', 'Can you <b>distinguish</b> gold <b>from</b> silver?', '<s>distinguish A with B</s> → A <b>from</b> B'],
   ['highlight · expose · enhance', '<b>highlight</b> a problem · <b>expose</b> a secret · <b>enhance</b> a skill', 'show clearly · show something hidden · make better', 'The course <b>enhanced</b> my speaking skills.', '<s>expose a skill</s> → <b>enhance</b> a skill']],
  [('The council wants more teenagers to get ___ in local life.', ['involved', 'participated', 'contributed'], 0, 'get <b>involved in</b> something.'),
   ('The money from the concert will ___ to a new playground.', ['consist', 'contribute', 'support'], 1, '<b>contribute to</b>. We say <i>support a playground</i>, without <i>to</i>.'),
   ('This poster ___ the problem of plastic on our beaches.', ['enhances', 'distinguishes', 'highlights'], 2, '<b>highlight</b> a problem = make people notice it.')]),
 ('Part 4: present perfect or past simple?', HEAD, [
   ['Past simple', '<b>V2 / V-ed</b><br>didn’t + V0', 'a finished time in the past', 'yesterday, last year, in 2024, ago', 'We <b>moved</b> here two years <b>ago</b>.', '<s>have moved two years ago</s> → <b>moved</b>'],
   ['Present perfect', '<b>have / has + V3</b>', 'past to now, experiences', 'for, since, already, yet, just, ever, never', 'We<b>’ve lived</b> here <b>for</b> two years.', '<s>live here since 2024</s> → <b>have lived</b>'],
   ['start … ago', 'started + V-ing … <b>ago</b><br>= <b>have / has + V3 + for</b> …', 'an action that is still true now', 'started, began', 'I started playing chess a year ago. = I<b>’ve played</b> chess <b>for</b> a year.', '<s>played for a year</s> → <b>have played</b>'],
   ['the last time', 'The last time + V2<br>= <b>haven’t / hasn’t + V3 + since / for</b>', 'something that didn’t happen again', 'the last time', 'The last time I saw Nam was in May. = I <b>haven’t seen</b> Nam <b>since</b> May.', '<s>didn’t see since May</s> → <b>haven’t seen</b>'],
   ['Part 4 rule', '<b>2 to 5 words</b> with the word given', 'the second sentence has the same meaning', 'haven’t = 2 words', 'SINCE: I <b>haven’t seen him since</b> May. (5 words)', '<s>changing the word given</s>']],
  [('We ___ our cousins since the summer holidays.', ['didn’t see', 'haven’t seen', 'don’t see'], 1, '<b>since</b> → present perfect.'),
   ('My dad ___ a prize for his photos in 2023.', ['has won', 'wins', 'won'], 2, '<b>in 2023</b> = a finished time → past simple.'),
   ('The last time I ate sushi was a year ago. = I ___ sushi for a year.', ['haven’t eaten', 'didn’t eat', 'have eaten'], 0, '<b>the last time … ago</b> = <b>haven’t + V3 + for</b>.')]),
 ('Part 3: word formation, 4 questions', ['', 'Look at the gap', 'What you need', 'Example', 'Common mistake'], [
   ['1. Word class?', 'a / the / my + ___<br>be / very + ___', '<b>noun</b><br><b>adjective</b>', 'a big <b>celebration</b><br>very <b>supportive</b>', '<s>a big celebrate</s> → a big <b>celebration</b>'],
   ['2. Singular or plural?', 'many / these / all + ___', '<b>noun + -s</b>', 'many <b>participants</b>', '<s>many participant</s> → many <b>participants</b>'],
   ['3. Positive or negative?', 'read the whole sentence: but, so, because', '<b>un-, in-, im-, dis-, -less</b>', 'I was <b>unhappy</b> because we lost.', '<s>happy because we lost</s> → <b>unhappy</b>'],
   ['4. Verb form?', 'to / can + ___<br>last year, now, every day', '<b>V0</b><br><b>V-ed, V-ing, V-s</b>', 'The trip <b>strengthened</b> our friendship last year. (STRONG)', '<s>strengthen last year</s> → <b>strengthened</b>']],
  [('Thanks to all your ___, we collected 300 books. (CONTRIBUTE)', ['contribution', 'contributions', 'contributing'], 1, '<b>all your</b> + plural noun.'),
   ('The queue was so long that the wait felt ___. (END)', ['endless', 'ending', 'ended'], 0, '<b>so long that</b> → without an end: <b>-less</b>.'),
   ('Moving house was a very ___ time for my parents. (STRESS)', ['stress', 'stressed', 'stressful'], 2, '<b>very</b> + adjective. <i>Stressed</i> describes people, <i>stressful</i> describes the time.')])]
# {Day: (bảng + câu hỏi, tên trang, dòng phụ, tiêu đề thẻ đầu, tên các nút phần)}
HAND = {1: (BLOCKS1, 'Listening and Use of English', 'Listening Part 3, word patterns, tenses, word formation', 'Unit 1 skills and formulas', ['Listening', 'Patterns', 'Tenses', 'Word form']),
        2: (BLOCKS, 'Grammar formulas', 'Present tenses, future forms, comparisons', 'Unit 1 grammar formulas', ['Present', 'Future', 'Comparisons']),
        3: (T3.BLOCKS, 'Essay language and Use of English', 'The essay, linking words, although and despite, phrasal verbs', 'Essay and Use of English formulas', ['Essay', 'Linking', 'Although', 'Phrasal verbs'])}
SYN = [('insecure', 'not confident'), ('consequence', 'something that happens because of something else'), ('nature', 'type of personality'), ('characters', 'people in a book or film'), ('circle', 'group of friends'), ('find yourself', 'become aware that you are doing something without planning to'), ('anxiety', 'a worry')]
V6 = [('I can’t stop ___ myself to people I follow online.', ['separating', 'comparing', 'matching', 'joining'], 1, '<b>compare</b> A <b>to</b> B'),
      ('He was ___ to find out that he had passed the test.', ['relieved', 'insecure', 'demanding', 'obsessed'], 0, '<b>relieved</b> = happy because something bad did not happen'),
      ('Friendships ___ a massive role in our lives.', ['do', 'make', 'take', 'play'], 3, '<b>play a role</b> in'),
      ('She has a large ___ of friends who meet every week.', ['ring', 'crowd', 'circle', 'community'], 2, 'a <b>circle of friends</b>'),
      ('It isn’t in his ___ to talk about his problems.', ['tradition', 'nature', 'function', 'habit'], 1, 'be <b>in somebody’s nature</b> to do something'),
      ('You need to ___ time in your friendships.', ['invest', 'pay', 'contribute', 'cost'], 0, '<b>invest</b> time <b>in</b> something')]
G10 = [('We ___ a street party every summer.', ['have', 'are having', 'having'], 0, 'every summer = a habit. Formula: <b>present simple</b>, V0 / V-s.'),
       ('“Where’s Dad?” “He ___ dinner. It smells great!”', ['cooks', 'is cooking', 'cook'], 1, 'happening now. Formula: <b>am / is / are + V-ing</b>.'),
       ('This guitar ___ to my uncle.', ['is belonging', 'belong', 'belongs'], 2, 'belong is a state verb. Formula: <b>present simple</b>, no -ing.'),
       ('I’ll text you when I ___ home.', ['get', 'will get', 'am going to get'], 0, 'Formula: <b>when + present simple</b>, not will.'),
       ('I’m sure you ___ the match on Saturday.', ['win', 'will win', 'are winning'], 1, 'a prediction, I’m sure. Formula: <b>will + V0</b>.'),
       ('Watch out! That box ___ on your foot.', ['falls', 'will falling', 'is going to fall'], 2, 'we can see it. Formula: <b>be going to + V0</b>.'),
       ('What ___ about? You look worried.', ['are you thinking', 'do you think', 'you are thinking'], 0, 'think = an activity here. Formula: <b>are + S + V-ing?</b>'),
       ('The train to Hue ___ at 7.40 tomorrow morning.', ['left', 'leaves', 'leaving'], 1, 'a timetable. Formula: <b>present simple</b>.'),
       ('I can’t go shopping tomorrow. I ___ lunch with my aunt.', ['have', 'will having', 'am having'], 2, 'an arranged plan. Formula: <b>am / is / are + V-ing</b>.'),
       ('Don’t start the film before I ___ back.', ['come', 'will come', 'am coming'], 0, 'Formula: <b>before + present simple</b>, not will.')]
C6 = [('Walking with friends is ___ than exercising alone.', ['much more fun', 'as fun', 'the most fun'], 0, 'much + <b>more fun than</b>.'),
      ('Our new flat isn’t ___ the old one.', ['so big than', 'as big as', 'bigger as'], 1, '<b>not as + adj + as</b>.'),
      ('This is ___ day of my life!', ['the happier', 'happiest', 'the happiest'], 2, 'happy → <b>the happiest</b>.'),
      ('The park is ___ from here than the beach.', ['more far', 'further', 'furthest'], 1, 'far → <b>further than</b>.'),
      ('I think chess is ___ than football.', ['less thrilling', 'least thrilling', 'less thrilling as'], 0, '<b>less + adj + than</b>.'),
      ('My cooking is bad, but my brother’s is ___ worse!', ['very', 'more', 'far'], 2, '<b>far / much</b> + comparative.')]
C4 = [('The friends in the first picture are [[more active than|far more active than|much more active than]] the teenagers in the second one. (active)', 'long adjective → <b>more active than</b>'),
      ('Playing computer games isn’t [[as healthy as|so healthy as]] cycling. (healthy)', '<b>not as … as</b>'),
      ('The teenagers on the sofa look [[more excited than|far more excited than|much more excited than]] the friends in the park. (excited)', '<b>more excited than</b>'),
      ('For me, a park is a [[better|much better|far better]] place to talk than a living room. (good)', 'good → <b>better</b>')]
K5 = [('My brother is more energetic than me.', 'I’m not [[as energetic as|so energetic as]] my brother.', 'AS', 'more … than → <b>not as … as</b>'),
      ('My plan is to learn the drums next year.', 'I [[am going to learn|’m going to learn]] the drums next year.', 'GOING', 'an intention → <b>be going to + V0</b>'),
      ('This jacket is my dad’s.', 'This jacket [[belongs to]] my dad.', 'BELONGS', 'state verb: <b>belong to</b>'),
      ('Tom will arrive and then he will phone us.', 'Tom will phone us [[when he arrives|as soon as he arrives|after he arrives|once he arrives]].', 'ARRIVES', 'when / as soon as / after + <b>present simple</b>'),
      ('Nobody in my class is funnier than Mia.', 'Mia is [[the funniest person|the funniest student|the funniest girl|the funniest]] in my class.', 'FUNNIEST', 'nobody … funnier than → <b>the funniest</b>')]
OC = ('My best friend Duc and I <b>(1)</b> [[are]] staying with his grandparents in the countryside this week. Life here is quieter <b>(2)</b> [[than]] life in the city, but it isn’t as boring <b>(3)</b> [[as]] I expected. '
      'Tonight we’re <b>(4)</b> [[going|planning|hoping]] to cook dinner outside with his cousins. I’ll send you all my photos as soon as I <b>(5)</b> [[get|come|arrive|am|’m]] home on Sunday.')
OCX = ['(1) <b>are</b> staying: temporary, this week', '(2) quieter <b>than</b>', '(3) not as … <b>as</b>', '(4) be <b>going</b> to + V0 (planning, hoping are also correct)', '(5) as soon as + present simple: <b>get</b>']
# Bài đọc tự viết, cùng chủ đề tình bạn với SB 10–11: worksheet online phải có đủ dữ liệu ngay trên trang, không bắt bé mở sách. {n,m|…} = câu chứa đáp án của câu n, m.
T_TITLE = 'Counting friends'
TEXT = ['Last Saturday I was having a drink in a café when I noticed {7|a long table of teenagers laughing together. There must have been fifteen of them!} Do you ever find yourself counting other people’s friends? I do it all the time. Worrying is part of my nature, and my biggest anxiety isn’t exams or sport. It’s how many people would come to my birthday party. {3,8|My mum says it’s a consequence of changing schools twice.} I blame films, too. The characters never have lunch on their own, and their circle of friends grows in every scene. No wonder I feel insecure when I look at my own quiet weekends.',
 'So I decided to do something about it. For one week {5|I asked people at school about their friends, and I wrote their answers in a notebook.}',
 'Mai was the first. She’s in the year above me, and {1|she used to belong to a group of twelve girls.} ‘It looked perfect from the outside,’ she told me, ‘{13|but it was so demanding.} {4|My phone never stopped,} and if I missed one message, I didn’t know what everyone was talking about the next day. We argued about silly things, too. In the end I stopped going out with them. {9|Now I spend most of my free time with three people from my art class,} and I’ve never felt so relaxed.’',
 'Oscar’s story is completely different. {2|He has lived next door to his best friend, Sam, since they were both two years old.} ‘For years Sam was my only real friend, and I was happy with that,’ he said. ‘{14|Then last spring Sam broke his leg and couldn’t leave the house for weeks.} I suddenly realised I had nobody to sit with at lunch. {6|So I joined the school garden club,} {10|although I knew nothing about plants.} I was nervous at first, but I’ve met some great people there. Sam is still my best friend, of course. {11|He’s even joined the club himself!}’',
 'By Friday my notebook was full, and I noticed something interesting. {15|Nobody had given me a number. They had all talked about trust, jokes and having someone to call on a bad day.} I have two friends like that, Hana and Bea, and I had almost forgotten how lucky I am. I still look at the other tables in cafés, but I don’t count any more. Instead, {12|I’ve asked Hana and Bea to come to the garden club with me next week.} Who knows who we’ll meet?']
WHO = [('This person used to be part of a large group.', 1, '<b>Mai</b> “used to belong to a group of twelve girls”.'), ('This person has known their best friend since they were very young.', 2, '<b>Oscar</b> has lived next door to Sam “since they were both two years old”.'),
       ('This person has been to at least three different schools.', 0, '<b>The writer</b> has changed schools twice.'), ('This person got too many messages.', 1, '<b>Mai</b>: “My phone never stopped”.'),
       ('This person kept a record of other people’s answers.', 0, '<b>The writer</b> wrote the answers in a notebook.'), ('This person started a new hobby because a friend had to stay at home.', 2, '<b>Oscar</b> joined the garden club when Sam broke his leg.')]
TF = [('The writer was sitting with a group of fifteen teenagers in the café.', 1, 'False: the writer only <b>noticed</b> them at another table.'), ('The writer’s mum thinks that changing schools is one reason for the worries.', 0, 'True: “it’s <b>a consequence of</b> changing schools twice”.'),
      ('Mai goes out with more people now than she did before.', 1, 'False: she had a group of <b>twelve</b>, and now it is <b>three</b> people.'), ('Oscar knew a lot about gardening before he joined the club.', 1, 'False: “I knew <b>nothing about plants</b>”.'),
      ('Sam goes to the garden club now.', 0, 'True: “He’s even <b>joined the club himself</b>!”'), ('The writer is planning to go to the garden club with two friends.', 0, 'True: the writer has asked <b>Hana and Bea</b> to come next week.')]
SUM = [('Mai left the big group because ___.', ['it was hard work and there were arguments', 'the other girls moved to a different school', 'she wanted to join another club'], 0, 'It was “so <b>demanding</b>”, and they “<b>argued</b> about silly things”.'),
       ('Oscar felt lonely when ___.', ['Sam made some new friends', 'he moved to a new house', 'Sam couldn’t go to school'], 2, 'Sam “broke his leg and <b>couldn’t leave the house</b> for weeks”.'),
       ('At the end of the week, the writer understood that ___.', ['everybody needs a big group of friends', 'good friends matter more than numbers', 'it is easy to make new friends'], 1, '“Nobody had given me <b>a number</b>.” They talked about <b>trust</b> and having someone to call.')]
OP_BOX = ['For example', 'Firstly', 'However', 'In my opinion', 'Secondly', 'so']
OP = ('<b>(1)</b> [[In my opinion]], it’s better to have a few close friends than a lot of friends. <b>(2)</b> [[Firstly]], close friends know you well, <b>(3)</b> [[so]] they can give you better advice. '
      '<b>(4)</b> [[Secondly]], it’s easier to find time to meet. <b>(5)</b> [[For example]], my two best friends and I have lunch together every Saturday.')
OPX = ['(1) <b>In my opinion</b> = you say what you think', '(2) <b>Firstly</b> = the first reason', '(3) <b>so</b> + the result', '(4) <b>Secondly</b> = the second reason', '(5) <b>For example</b> + an example', '<b>However</b> is extra. We use it for a different idea.']

# ------------------------------------------------------------------ khối dùng chung
def box(ws): return '<div class="pvbox">' + ''.join(f'<span>{e(w)}</span>' for w in ws) + '</div>'
def cloze(i, title, text, ex): return f'<div id="g{i}" class="wfp"><h3>{e(title)}</h3><p>' + en(PC.gap_html(text)) + f'</p></div><div class="note" id="ex{i}" hidden>' + '<br>'.join(ex) + f'</div><div id="fg{i}"></div>'
def clozejs(i): return f"{{const it=[...document.querySelectorAll('#g{i} input.gap')].map(i=>PK.gapItem(i,{{a:i.dataset.a.split('|')}}));PK.flow(document.getElementById('fg{i}'),it,{{onStage:s=>document.getElementById('ex{i}').hidden=s!=='final'}});}}\n"
def gaps(gid, items): return en(PC.gaps_block(gid, items)) + f'<div id="f{gid}"></div>'
def gjs(gid): return en(PC.gap_script(gid, 'f' + gid))
def kwt(gid, items):
    return (f'<div id="{gid}">' + ''.join(f'<div class="q"><div class="qt"><span class="qn">{i+1}</span><div class="kwb"><p>{e(a)}</p><p><b class="kk">{k}</b></p><p>{en(PC.gap_html(s))}</p></div></div><div class="fb" hidden>{x}</div></div>'
            for i, (a, s, k, x) in enumerate(items)) + f'</div><div id="f{gid}"></div>')
def mcq(i): return f'<div id="{i}"></div><div id="f{i}"></div>'
def mjs(i, qs): return W.flow_mcq(i, 'f' + i, [q[:4] for q in qs])
def match(k, grp, extra, defs, tag, title, rub, cards=CARDS):
    order = PC.shuffled(grp, f'u1{k}'); vi = lambda w: f' (<i>{e(next((c["vi"] for c in cards if c["w"] == w), ""))}</i>)' if any(c['w'] == w for c in cards) else ''
    rows = ''.join(f'<div class="mrow"><span class="slot" data-k="{k}" data-a="{e(w)}"><span class="gno">{i+1}</span></span><div class="def">{e(defs[w])}</div>'
                   f'<div class="fb" hidden style="grid-column:1/-1"><span class="k">{i+1}. {e(w)}</span> – {e(defs[w])}{vi(w)}</div></div>' for i, w in enumerate(order))
    bank = PC.shuffled(grp + extra, f'u1b{k}')
    h = sec(tag, title, rub, f'<div class="wbank" id="wb{k}"><span class="lbl">🧩 Word Bank</span></div>\n<div class="mlist">{rows}</div>\n<div id="fm{k}"></div>')
    j = (f"{{const b=PK.wordBank(document.getElementById('wb{k}'),{json.dumps(bank, ensure_ascii=False)});const it=[...document.querySelectorAll('.slot[data-k=\"{k}\"]')].map(s=>b.slot(s,[s.dataset.a],s.parentElement.querySelector('.fb')));"
         f"PK.flow(document.getElementById('fm{k}'),it,{{onStage:s=>{{if(s==='first')b.unpick()}}}});}}\n")
    return h, j
def pg(b, n, title, sub, body, js, boo): return W.page(b, n, title, sub, CSS + body, js, boo).replace('>🖨 Print</button>', ' aria-label="Print">🖨<span> Print</span></button>')

# ------------------------------------------------------------------ trang Day 1
def flash(b, CARDS=CARDS, head='Unit 1 wordlist · 28 words · word forms on the back', pid='fce-a-day1'):
    s = W.bai1(dict(b))
    s = s.replace(f'<p>{e(b["title"])} · {e(b["pages"])}</p>', f'<p>{e(b["title"])}</p>')
    s = s.replace('</head>', '<style>@media(max-width:560px){html body .pk-bk{left:1px;width:34px;height:34px}html body .pk-bk svg{width:18px;height:18px}}</style></head>', 1)
    data = json.dumps(CARDS, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    s = re.sub(r'const C=\[.*?\];\n', lambda m: f'const C={data};\n', s, count=1, flags=re.S)
    s = re.sub(r'<p>[^<]* · \d+ words · \d+ phrasal verbs</p>', f'<p>{head}</p>', s)
    s = re.sub(r'PKFlashFCE\(\'fx\',C,\{.*?\}\);', "PKFlashFCE('fx',C,{table:document.getElementById('fxt'),piles:'" + pid + "'});", s, flags=re.S)
    s = s.replace('Look at the word, try to remember its meaning, then tap <b>Show meaning</b> to check. Flip the card to study word formation and phrasal verbs.',
                  'Look at the word and try to remember its meaning. Flip the card to see the definition and the word forms, then choose <b>I know it</b> or <b>Learn again</b>.')
    s = s.replace('flash-fce.js?v=4', 'flash-fce.js?v=5').replace('flash-fce.css?v=4', 'flash-fce.css?v=5')
    pages = ''
    sh = {'noun': 'n', 'verb': 'v', 'adjective': 'adj', 'adverb': 'adv', 'expression': 'phr', 'linking word': 'link', 'phrasal verb': 'phr v'}
    for i in range(0, len(CARDS), 8):
        g = CARDS[i:i + 8]; g += [None] * (8 - len(g))
        front = ''.join(f'<div>{"<b>" + e(c["w"]) + "</b><small>" + sh[c["p"]] + "</small>" if c else ""}</div>' for c in g)
        back = ''.join((f'<div><i>{e(c["vi"])}</i><span>{e(c["df"])}</span>' + ('<u>' + ' · '.join(f'{e(x[0])} ({sh[x[1]]})' for x in c['wf']) + '</u>' if c['wf'] else '') + f'<em>{e(c["e"])}</em></div>') if c else '<div></div>'
                       for j in range(0, 8, 2) for c in (g[j + 1], g[j]))      # mặt sau đảo cột để in 2 mặt khớp nhau
        pages += f'<section class="cut">{front}</section><section class="cut bk">{back}</section>'
    css = ('<style>.fx-zb a,.fx-zb button{white-space:nowrap;flex:none}@media(max-width:560px){.fx-zb{gap:6px}.fx-zb a,.fx-zb button{font-size:14px;padding-left:10px;padding-right:10px}.fx-zb button{text-transform:capitalize}.fx-zb button span{display:none}}.cuts{display:none}@media print{body.pc>:not(.cuts):not(.wmk){display:none!important}body.pc .cuts{display:block}@page{margin:8mm}'
           '.cut{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(4,1fr);height:276mm;break-after:page}.cut>div{border:1px dashed #8a93b8;padding:4mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:1.5mm;color:#1f2d6e;font:700 10.5pt/1.3 Nunito,sans-serif}'
           '.cut b{font:800 25pt/1.1 "Baloo 2",sans-serif}.cut small{font-size:11pt}.cut i{font:800 14pt/1.2 Nunito,sans-serif;color:#c2410c}.cut u{text-decoration:none;color:#33479e}.cut em{font-weight:600;color:#333}}</style>')
    s = s.replace('</main>', '</main>\n' + css + f'<div class="cuts">{pages}</div>', 1)
    s = s.replace('🖨 Print word list</button></div>', '🖨 <span>Word </span>list</button><button id="prc" type="button" style="margin-left:-2px">✂️ <span>Print </span>cards</button></div>')
    s = s.replace("document.getElementById('prt').addEventListener('click',()=>window.print());",
                  "document.getElementById('prt').addEventListener('click',()=>window.print());\ndocument.getElementById('prc').addEventListener('click',()=>{document.body.classList.add('pc');window.print()});addEventListener('afterprint',()=>document.body.classList.remove('pc'));")
    return s
def d1_match(b):
    H = J = ''
    for k, (g, x) in enumerate(ROUNDS):
        h, j = match(k, g, x, DEFS, f'Round {k+1}', f'{len(g)} definitions', '👉 Tap a word, then tap the box next to its definition. There are <b>two extra words</b>.'); H += h; J += j
    H += sec('Round 4', 'Complete the sentences', '✍️ Write one word from the box in each gap. Use the correct form. There are <b>two extra words</b>.', box(ME_BOX) + gaps('gm', ME))
    return pg(b, 2, 'Matching', 'Match 28 Unit 1 words with their definitions, then use them', H, J + gjs('gm'), 'match')
def d1_uoe(b):
    H = (sec('Part 1', 'Choose the correct word', '✅ Two words are similar. Look at the words around the gap.', mcq('qa')) + sec('Part 2', 'Write one preposition', '✍️ Write one word in each gap: in, to, of or from.', gaps('gb', UOE['b']))
         + sec('Part 3', 'Change the word', '✍️ Use the word in capitals to make a new word. The type of word is given.', gaps('gc', UOE['c']))
         + sec('Part 4', 'Say it another way', '✍️ Complete the second sentence so that it means the same. Use the word given and write <b>two or three words</b>.', kwt('gd', UOE['d'])))
    return pg(b, 3, 'First steps in Use of English', 'Parts 1, 2, 3 and 4 with the Unit 1 words', '<div class="two">' + H + '</div>', mjs('qa', UOE['a']) + gjs('gb') + gjs('gc') + gjs('gd'), 'idea')
def d1_listen(b):
    ev = [{'q': re.sub('<[^>]+>', '', q[0]), 's': SPK[q[4]][3], 'a': q[5]} for q in LQ]
    H = sec('Section A', 'Listen and choose', '🎧 Listen to three people talking about New Year. Choose A, B or C. You can listen twice.',
            '<div class="ctrl" style="margin:12px 0"><audio class="fullaudio" controls preload="none" src="audio/full.mp3"></audio></div>' + mcq('qa'))
    H += '<div id="sb" hidden>' + sec('Section B', 'Find the proof', '👀 Listen to each speaker again. Tap the sentence that gives you the answer.', ''.join(
        f'<p class="gh">{e(n)} · {e(pl)}</p><audio class="ctl" controls preload="none" src="audio/s{i+1}.mp3"></audio><div data-ev="{i}"></div>' for i, (n, _, pl, _s) in enumerate(SPK)) + '<div id="fe"></div>') + '</div>'
    H += '<div class="note" id="lock">🔒 Submit Section A first. Section B opens after that.</div>'
    J = (mjs('qa', LQ) + f"const EV={json.dumps(ev, ensure_ascii=False)},SP={json.dumps([q[4] for q in LQ])};\n"
         "{const it=EV.map((d,i)=>{const fb=PK.h('div',{class:'fb',hidden:true}),bs=d.s.map(s=>PK.h('button',{class:'sen',type:'button','aria-pressed':'false'},s)),el=PK.h('div',{class:'ev'},PK.h('p',{},(i+1)+'. '+d.q),bs,fb);document.querySelector('[data-ev=\"'+SP[i]+'\"]').append(el);let sel=-1;"
         "const set=j=>{sel=j;bs.forEach((x,k)=>x.setAttribute('aria-pressed',String(k===j)))};bs.forEach((x,j)=>x.onclick=()=>set(j));"
         "const o={ok:false,locked:false,answered:()=>sel>=0,correct:()=>sel===d.a,focus:()=>bs[0].focus(),mark:k=>{el.classList.toggle('ok',k);el.classList.toggle('bad',!k)},lock:b=>{o.locked=b;bs.forEach(x=>x.disabled=b)},retry:()=>{set(-1);el.classList.remove('bad')},reveal:()=>bs[d.a].classList.add('right'),reset:()=>{o.ok=false;set(-1);o.lock(false);el.className='ev';bs.forEach(x=>x.classList.remove('right'))}};return o});"
         "PK.flow(document.getElementById('fe'),it);document.addEventListener('pk:score',ev=>{if(ev.detail.el.id==='fqa'){document.getElementById('sb').hidden=false;document.getElementById('lock').hidden=true}})}\n")
    return pg(b, 4, 'Listening', 'New Year celebrations · 6 questions · find the proof in the script', H, J, 'listen')
def d1_dict(b):
    segs = [{'audio': f'audio/s{i+1}.mp3', 'lines': [[n, t]]} for i, (n, _, t) in enumerate(DICT)]
    H = sec('Section A', 'Listen and write the missing words', '🎧 Tap ▶, listen, then write the whole phrase. Each gap has 2 to 4 words.',
            '<div class="ctrl" style="margin:12px 0"><label for="rate">Speed:</label><select id="rate"><option value="0.7">Slow</option><option value="0.85">Medium</option><option value="1" selected>Normal</option></select></div><div id="dc"></div><div id="fm"></div>')
    H += sec('Section B', 'Tet in my family', '✍️ Complete the sentences with phrases from Section A. There is <b>one extra phrase</b>.', box(TET_BOX) + gaps('gt', TET))
    return pg(b, 5, 'Dictation', 'Ten phrases from the New Year recordings', H, f"PK.dictation(document.getElementById('dc'),{json.dumps(segs, ensure_ascii=False)});\n" + gjs('gt'), 'write')

# ------------------------------------------------------------------ trang Day 2
CLASSCSS = """<style>
@media screen{.ctabs{display:flex;gap:8px;max-width:1100px;margin:0 auto 12px}.ctabs button{flex:1;min-height:48px;border:2px solid #ffd84d;border-radius:14px;background:#fff;color:#33479e;font:800 17px/1.2 "Baloo 2",sans-serif;padding:6px 8px;cursor:pointer}.ctabs button[aria-pressed=true]{background:#33479e;border-color:#33479e;color:#fff}
.ft,.fq{display:none}.ft.on,.fq.on{display:block}.cq .q{display:none;border:0;background:none;padding:0;margin:0}.cq .q.on{display:block}.cq .qt{display:flex;gap:12px;align-items:flex-start}.cq .qt p{margin:0;font:800 clamp(22px,3vw,34px)/1.45 Nunito,sans-serif;color:#1f2d6e}.cq .qn{flex:none}
.fq .opts{gap:12px;margin:18px 0 0}.fq .opt{min-height:64px;font:800 clamp(19px,2.2vw,26px)/1.3 Nunito,sans-serif}.fq .opt.good{background:#c9f4da!important;border-color:#0c8a5b!important;color:#0b5c3e}.fq .opt.bad{background:#ffdada!important;border-color:#c92a50!important;color:#8c1836}.fq .opt:disabled{opacity:1;cursor:default}
.why{margin:16px 0 0;background:#eefaf0;border-radius:14px;padding:12px 16px;font:700 clamp(18px,2vw,24px)/1.5 Nunito,sans-serif;color:#1f2d6e}.why b{color:#c2410c}.why strong{display:block}
.cbar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;max-width:1100px;margin:0 auto 14px}.cbar .btn{min-height:50px;font-size:18px}.cbar .btn:disabled{opacity:.4}#cst{font:800 17px Nunito,sans-serif;color:#33479e}#cfin{text-align:center}
html.all .ft,html.all .fq,html.all .cq .q{display:block}html.all .cq .q{padding:10px 0}html.all .cq .qt p{font-size:19px}html.all .fq .opts{margin:8px 0 0}html.all .fq .opt{min-height:46px;font-size:17px}html.all .why{font-size:16px;margin:8px 0 0}html.all .ctabs,html.all .cbar,html.all #cfin{display:none}}
@media(max-width:480px){.ctabs button{font-size:14.5px;padding:6px 4px}}
@media print{.cq .qt{margin:0 0 2px;align-items:center}.cq .qt p{margin:0}.cq .qn{width:22px;height:22px;min-width:22px;font-size:12px}.ctabs,.cbar,#cfin,.why{display:none!important}.cq .opt.good,.cq .opt.bad{background:none!important}}
</style>"""
CLASSBAR = ('<section class="card" id="cfin" hidden><h2 style="justify-content:center">Well done!</h2><p id="cft" style="font:800 22px/1.5 Nunito,sans-serif"></p></section>'
            '<div class="cbar ctl"><button class="btn ghost" id="cb" type="button">← Back</button><span id="cst" aria-live="polite"></span><button class="btn ghost" id="cf" type="button">See the formula</button><button class="btn" id="cn" type="button">Next →</button></div>')
# Dạy trên lớp: bảng công thức trước, rồi hiện từng câu. Chọn đáp án là sửa ngay và có lý do. Bản in vẫn đủ 3 bảng và 9 câu.
CLASSJS = """{const $=x=>document.getElementById(x),T=[...document.querySelectorAll('.ft')],F=[...document.querySelectorAll('.fq')],tabs=[...document.querySelectorAll('.ctabs button')],res={};
let t=0,k=-1,see=false,end=false;const qs=i=>[...F[i].querySelectorAll('.q')],all=F.reduce((n,_,i)=>n+qs(i).length,0);
const show=()=>{const Q=qs(t),done=res[t+'-'+k]!==undefined;tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(!end&&i===t)));
T.forEach((x,i)=>x.classList.toggle('on',!end&&i===t&&(k<0||see)));F.forEach((x,i)=>x.classList.toggle('on',!end&&i===t&&k>=0));Q.forEach((q,i)=>q.classList.toggle('on',i===k));
$('cfin').hidden=!end;$('cb').disabled=!end&&t===0&&k<0;$('cf').hidden=end||k<0;$('cf').textContent=see?'Hide the formula':'See the formula';
$('cst').textContent=end?'':k<0?'Formula '+(t+1)+' of '+T.length:'Question '+(k+1)+' of '+Q.length;
$('cn').textContent=end?'Start again':k<0?'Start the questions →':k<Q.length-1?'Next question →':t<T.length-1?'Next formula →':'Finish →';$('cn').disabled=!end&&k>=0&&!done;
if(end){const g=Object.values(res).filter(Boolean).length,n=Object.keys(res).length;$('cft').textContent='Correct answers: '+g+' / '+n+(n<all?' ('+(all-n)+' not answered)':'')}};
const clear=q=>{q.querySelectorAll('.opt').forEach(o=>{o.disabled=false;o.classList.remove('good','bad')});q.querySelector('.why').hidden=true};
F.forEach((f,i)=>qs(i).forEach((q,j)=>{const O=[...q.querySelectorAll('.opt')],a=+q.dataset.a,w=q.querySelector('.why'),x=w.innerHTML;O.forEach((o,m)=>o.onclick=()=>{O.forEach(y=>y.disabled=true);O[a].classList.add('good');if(m!==a)o.classList.add('bad');
w.innerHTML='<strong>'+(m===a?'✓ Correct':'✗ Not quite. The answer is '+'ABC'[a]+'.')+'</strong>'+x;w.hidden=false;res[i+'-'+j]=m===a;show()})}));
const top=()=>document.querySelector('.ctabs').scrollIntoView({block:'start'});document.querySelector('.ctabs').style.scrollMarginTop='70px';
const go=()=>{see=false;show();top()};
$('cn').onclick=()=>{if(end){end=false;t=0;k=-1;for(const x in res)delete res[x];F.forEach((_,i)=>qs(i).forEach(clear))}else if(k<qs(t).length-1)k++;else if(t<T.length-1){t++;k=-1}else end=true;go()};
$('cb').onclick=()=>{if(end)end=false;else if(k>=0)k--;else{t--;k=qs(t).length-1}go()};
$('cf').onclick=()=>{see=!see;show()};tabs.forEach((b,i)=>b.onclick=()=>{end=false;t=i;k=-1;go()});show();
/* #1, #2, #3: mở đúng phần để dạy; #handout: xem cả tờ handout (lesson plan dẫn link) */
const at=()=>{const h=location.hash.slice(1);document.documentElement.classList.toggle('all',h==='handout');if(+h>0&&+h<=T.length){end=false;t=+h-1;k=-1;go()}};addEventListener('hashchange',at);at()}
"""
def passage(ps): return ''.join('<p>' + re.sub(r'\{([\d,]+)\|(.*?)\}', r'<span class="evd" data-n="\1">\2</span>', x) + '</p>' for x in ps)
# khung bài đọc và câu hỏi kéo riêng (mẫu KET Reading Part 3), thanh Submit luôn thấy
SPLIT_CSS = """<style>
@media screen{.ws-top{display:none}.wrap{padding-top:8px}.sph{max-width:1100px;margin:0 auto 6px;font:800 20px/1.3 "Baloo 2",sans-serif;color:#33479e}
.sp{--s:.46;max-width:1100px;margin:0 auto;display:flex;flex-direction:column;height:max(330px,calc(100vh - var(--off,150px)));height:max(330px,calc(100dvh - var(--off,150px)))}
.spa,.spb{min-height:0;min-width:0;overflow:auto;overscroll-behavior:contain;border:2px solid #f2e3a6;border-radius:16px;background:#fff;padding:8px 12px}.spa{flex:var(--s) 1 0;background:#fffdf4}.spb{flex:calc(1 - var(--s)) 1 0}
.spg{flex:0 0 22px;display:grid;place-items:center;cursor:row-resize;touch-action:none}.spg i{width:64px;height:7px;border-radius:9px;background:#33479e}
.spbar{max-width:1100px;margin:8px auto 18px;position:sticky;bottom:0;z-index:6;background:#fff1c2;border-radius:14px;padding:4px 10px}.spbar .sbar{margin:0;padding:4px 0;border:0;box-shadow:none;background:none;position:static}
@media(min-width:900px){.sp{flex-direction:row}.spg{flex:0 0 20px;cursor:col-resize}.spg i{width:7px;height:64px}}@media(max-width:560px){.sph{font-size:15px;white-space:nowrap}.spbar{padding:4px 8px 4px 40px;margin-top:6px;margin-bottom:8px;font-size:12px;line-height:1.3}.spbar .sbar{gap:4px 6px}.spbar *{font-size:12px!important;line-height:1.3!important}.spbar .btns{gap:6px;flex-wrap:nowrap}.spbar .btn{font-size:11px!important;padding:7px 6px!important;min-height:0!important;white-space:nowrap}.spbar .pill{padding:1px 7px}.spbar p,.spbar .msg{margin:2px 0!important;padding:0!important}}}
.spa h3{margin:0 0 6px;font:800 22px/1.3 "Baloo 2",sans-serif;color:#33479e}.spa p{margin:0 0 10px;font:600 17px/1.65 Nunito,sans-serif;color:#262a44}.spb h2{font-size:20px;margin:12px 0 6px}.spb h2:first-child{margin-top:2px}.spb .rub{margin:0 0 8px}
.show .evd{background:#fff0a8;border-radius:4px}.show .evd.now{background:#ffd84d}.show .spb .qn{cursor:pointer}
@media print{.wrap>.card{break-inside:avoid}.sph,.spg,.spbar{display:none}.spa{border:1px solid #d9c98a;border-radius:10px;padding:6px 12px;margin-bottom:8px}.spa p{font-size:11.5pt;line-height:1.5;margin:0 0 6px}}</style>"""
SPLIT_JS = """{const box=document.querySelector('.sp'),grip=box.querySelector('.spg'),bar=document.querySelector('.spbar'),top=document.querySelector('.zbar'),hd=document.querySelector('.sph');let on=false;
grip.addEventListener('pointerdown',e=>{on=true;grip.setPointerCapture(e.pointerId);e.preventDefault()});
grip.addEventListener('pointermove',e=>{if(!on)return;const r=box.getBoundingClientRect(),w=getComputedStyle(box).flexDirection==='row';box.style.setProperty('--s',Math.max(.2,Math.min(.8,w?(e.clientX-r.left)/r.width:(e.clientY-r.top)/r.height)))});
['pointerup','pointercancel'].forEach(n=>grip.addEventListener(n,()=>on=false));
const fit=()=>box.style.setProperty('--off',(top.offsetHeight+hd.offsetHeight+bar.offsetHeight+34)+'px');const ro=new ResizeObserver(fit);[top,bar,hd].forEach(x=>ro.observe(x));fit();
document.querySelectorAll('.spb .q').forEach((q,i)=>q.querySelector('.qn').addEventListener('click',()=>{if(!box.classList.contains('show'))return;const v=[...box.querySelectorAll('.evd')];v.forEach(x=>x.classList.remove('now'));
const t=v.find(x=>x.dataset.n.split(',').includes(String(i+1)));if(t){t.classList.add('now');const a=box.querySelector('.spa');a.scrollTo({top:t.getBoundingClientRect().top-a.getBoundingClientRect().top+a.scrollTop-40,behavior:'smooth'})}}));}
"""
def handout(b, n):
    import segno, io
    BL, title, sub, h1, names = HAND[n]
    buf = io.BytesIO(); segno.make(SITE + f'fce-a-day{n}/handout/', error='m').save(buf, kind='svg', xmldecl=False, svgns=True, border=1, dark='#1f2d6e', omitsize=True)
    qr = buf.getvalue().decode()
    H = sec('Handout', h1, 'Read the formulas first. Then answer the questions together, one at a time.', '').replace('<h2>', '<div class="hq"><div><h2>', 1).replace('</p></div></section>', f'</p></div></div>{qr}</div></section>', 1)
    T = Q = ''
    for i, (name, hd, rows, qs) in enumerate(BL):
        T = f'<section class="card ft"><h2><span class="tag">Formula {i+1}</span> {name}</h2>' + W.table(hd, rows) + '</section>'
        Q = f'<section class="card fq"><h2><span class="tag">Quick check {i+1}</span> {name}</h2>' + f'<div class="cq" id="q{i}">' + ''.join(f'<div class="q" data-a="{a}"><div class="qt"><span class="qn">{k+1}</span><p>{e(q)}</p></div><div class="opts">' + ''.join(f'<button class="opt" type="button"><b class="lt">{"ABC"[m]}</b> <span>{e(o)}</span></button>' for m, o in enumerate(ops)) + f'</div><div class="why" hidden>{x}</div></div>' for k, (q, ops, a, x) in enumerate(qs)) + '</div></section>'
        H += T + Q
    tabs = '<div class="ctabs ctl" role="group" aria-label="Topics">' + ''.join(f'<button type="button" data-t="{i}">{i+1}. {nm}</button>' for i, nm in enumerate(names)) + '</div>'
    H = H.replace('<section class="card ft">', tabs + '<section class="card ft">', 1) + CLASSBAR
    H = CLASSCSS + '<style>@media(min-width:600px){.fq .opts{grid-template-columns:repeat(3,minmax(0,1fr))}}@media print{main.wrap{display:flex;flex-direction:column;align-items:stretch;max-width:none!important;padding:0 8mm!important}main.wrap>.card{margin:0 0 4px!important;width:auto}.fq .q{margin:3px 0!important;padding:4px 8px!important}.fq .opts{gap:6px!important}.fq .opt{min-height:0!important;padding:2px 8px!important}.rub{display:none}.ws-top p{display:none}.ft{order:1}.fq{order:2}.fq:has(#q0){break-before:page}.nav,.nav~p{order:3}main>.card:not(.ft):not(.fq){order:0}.gt{font-size:9pt;margin:3px 0}.gt td{padding:2px 6px;line-height:1.22}.gt th{padding:3px 6px;font-size:10pt}.card{padding:6px 10px!important;margin-bottom:5px!important}.card h2{font-size:14pt!important;margin:0 0 2px}.hq svg{width:70px;height:70px}.ws-top{padding:4px 10px!important}.ws-top .ws-boo{display:none}}</style>' + H
    if len(BL) > 3:   # 4 bảng: in 2 trang, mỗi trang 2 bảng công thức rồi tới câu hỏi của 2 bảng đó
        od = lambda k, i: f'.f{k}:has(#x{k}{i}){{order:{(i // 2) * 2 + (1 if k == "t" else 2)}}}'
        for k in 'tq':
            for i in range(len(BL)): H = H.replace(f'<section class="card f{k}"><h2>', f'<section class="card f{k}"><h2 id="x{k}{i}">', 1)
        css = ('<style>@media print{' + ''.join(od(k, i) for k in 'tq' for i in range(len(BL))) + 'main.wrap>.card.fq:has(#q0){break-before:auto}main.wrap>.card.ft:has(#xt2){break-before:page}.nav,.nav~p{order:9}'
             'main.wrap>.card{margin:0 0 3px!important;padding:3px 9px!important;box-shadow:none!important}main .gt{font-size:8.5pt;margin:2px 0}main .gt td{padding:1px 6px;line-height:1.18}main .gt th{padding:2px 6px;font-size:9pt}main .hq svg{width:52px;height:52px}'
             'main .fq .q{border:0!important;box-shadow:none!important;margin:0!important;padding:1px 4px!important}main .fq .cq .qt p{font-size:10.5pt!important;line-height:1.25!important}main .fq .opts{margin:0 0 0 30px!important}main .fq .opt{border:0!important;box-shadow:none!important;padding:0!important;font-size:10.5pt!important}main .fq .opt .lt{width:18px;height:18px;min-width:18px;font-size:9pt}}</style>')
        H = H.replace('<section', css + '<section', 1)
    s = pg(b, 1, title, sub, H, CLASSJS, 'gram')
    return (s.replace('EXERCISE 1', 'CLASS HANDOUT').replace('Exercise 1 ·', 'Class handout ·').replace('← Exercise list', f'← Day {n}').replace('../bai-2/', '../bai-1/').replace('Exercise 2 →', 'Exercise 1 →'))
def d2_vocab(b):
    h, j = match(0, [w for w, _ in SYN], ['relieved', 'tradition'], dict(SYN), 'Section A', 'Find the word in the text', '👉 Read the text. Then match each meaning with a word. There are <b>two extra words</b>.')
    h = h.replace('<div class="wbank"', f'<div class="wfp" style="line-height:1.7"><h3>{T_TITLE}</h3>{passage(TEXT[:1])}</div><div class="wbank"', 1)
    return pg(b, 1, 'Words from the text', 'Similar meanings and Use of English Part 1', h + sec('Section B', 'Choose A, B, C or D', '✅ Look at the words before and after the gap.', mcq('qb')), j + mjs('qb', V6), 'match')
def d2_tense(b):
    T = ''.join(f'<p class="gh">{n}</p>' + W.table(hd, rows) for n, hd, rows, _ in BLOCKS[:2])
    return pg(b, 2, 'Grammar – Present, future and state verbs', 'Formula tables first, then 10 questions', f'<section class="card"><h2><span class="tag">Formula</span> Present and future</h2>{T}</section>' + sec('Quiz', 'Choose the correct answer', '✅ Find the signal word first, then choose. If you make a mistake, the Final Review shows you the formula.', mcq('qa')), mjs('qa', G10), 'gram')
def d2_comp(b):
    n, hd, rows, _ = BLOCKS[2]
    ph = '<div class="phs"><img src="img/friends-1.jpg" alt="Two friends sitting on their bikes on a path in a park"><img src="img/friends-2.jpg" alt="Two teenagers playing a computer game on a sofa"></div>'
    return pg(b, 3, 'Grammar – Comparisons', 'Formula table first, then compare two photographs', f'<section class="card"><h2><span class="tag">Formula</span> {n}</h2>{W.table(hd, rows)}</section>' + sec('Section A', 'Choose the correct answer', '✅ Look at the formula table, then choose.', mcq('qa'))
              + sec('Section B', 'Compare the photographs', '✍️ Use the word in brackets in the correct form with <b>than</b> or <b>as</b> if you need it. Write one to three words. This helps you in Speaking Part 2.', ph + gaps('gb', C4)), mjs('qa', C6) + gjs('gb'), 'photo')
def d2_uoe(b):
    oc, js = cloze('o', 'A week in the countryside', OC, OCX), clozejs('o')
    return pg(b, 4, 'Grammar in Use of English', 'Part 4 rewriting and Part 2 open cloze with the new formulas', sec('Part 4', 'Say it another way', '✍️ Complete the second sentence with <b>two to five words</b>. Use the word given and do not change it.', kwt('ga', K5)) + sec('Part 2', 'Write one word in each gap', '✍️ Read the whole text first. Write <b>one word</b> only.', oc), gjs('ga') + js, 'write')
def d2_read(b):
    who = [(q, ['The writer', 'Mai', 'Oscar'], a, x) for q, a, x in WHO]; tf = [(q, ['True', 'False'], a, x) for q, a, x in TF]
    h2 = lambda t, n, x: f'<h2><span class="tag">{t}</span> {n}</h2><div class="rub"><p>{x}</p></div>'
    H = (SPLIT_CSS + f'<p class="sph">📖 Read the text and answer the questions</p><section class="sp"><div class="spa" tabindex="0" aria-label="Text"><h3>{T_TITLE}</h3>{passage(TEXT)}</div><div class="spg" role="separator" aria-label="Drag to resize"><i></i></div><div class="spb" tabindex="0" aria-label="Questions">'
         + h2('Section A', 'Who is it?', '✅ Choose the writer, Mai or Oscar.') + '<div id="qa"></div>' + h2('Section B', 'True or false?', '✅ Find the proof in the text, then choose.') + '<div class="two"><div id="qb"></div></div>'
         + h2('Section C', 'Choose the best ending', '✅ Think about the whole text, not only one word.') + '<div id="qc"></div></div></section><div class="spbar"><div id="fq"></div></div>'
         + sec('Section D', 'Build an opinion paragraph', '✍️ Complete the answer to the question <b>Is it better to have many friends or a few close friends?</b> Use the words in the box. There is <b>one extra</b>. This paragraph helps you with the essay in the next lesson.', box(OP_BOX) + cloze('p', 'A few close friends', OP, OPX)))
    mj = lambda q: PC.mcq_json([x[:4] for x in q])
    J = (f"{{const it=[...PK.mcq(document.getElementById('qa'),{mj(who)}),...PK.mcq(document.getElementById('qb'),{mj(tf)},7),...PK.mcq(document.getElementById('qc'),{mj(SUM)},13)];"
         "PK.flow(document.getElementById('fq'),it,{onStage:s=>document.querySelector('.sp').classList.toggle('show',s==='final')});}\n" + SPLIT_JS)
    return pg(b, 5, 'Reading – ' + T_TITLE, 'Read the text on this page, answer 15 questions and build an opinion paragraph', H, J + clozejs('p'), 'read')

# ------------------------------------------------------------------ trang Day 3
CSS3 = '<style>@media print,(min-width:700px){.card>div:not(.spb) .opts{grid-template-columns:repeat(3,minmax(0,1fr))!important}}@media print{.card:has(.wfp){break-inside:avoid}.q{margin:4px 0!important;padding:5px 9px!important}.opt{min-height:0!important;padding:3px 9px!important}.card{margin-bottom:8px!important}.wfp p{line-height:1.9!important}}</style>'
def d3_flash(b): return flash(b, CARDS3, 'Linking words · friendship words · phrasal verbs · 24 cards', 'fce-a-day3')
def d3_link(b):
    h, j = match('a', T3.JOB, T3.JOBX, T3.JOBD, 'Section A', 'What does it do?', '👉 Tap a word, then tap the box next to its job. There are <b>two extra words</b>.', CARDS3)
    H = CSS3 + h + sec('Section B', 'Choose the correct linking word', '✅ Read both ideas first. Are they similar, different, or a reason and a result?', mcq('qb'))
    H += sec('Section C', 'My aunt and my uncle', '✍️ Complete the text with the words in the box. There is <b>one extra</b>.', box(T3.AU_BOX) + cloze('c', 'My aunt and my uncle', T3.AU, T3.AUX).replace('<h3>My aunt and my uncle</h3>', ''))
    return pg(b, 2, 'Linking words', 'Join your ideas: add, contrast, result, sum up', H, j + mjs('qb', T3.L8) + clozejs('c'), 'idea')
def d3_uoe(b):
    txt = [re.sub(r'<b>\((\d)\)</b> ____', r'<button type="button" class="gp" data-g="\1"><b>(\1)</b> <span>…………</span></button>', p) for p in T3.P1]
    css = '<style>.gp{border:0;border-bottom:3px solid #33479e;background:#eef1ff;border-radius:8px 8px 0 0;font:inherit;color:#1f2d6e;padding:0 8px;cursor:pointer}.gp.on{background:#fff0a8;font-weight:800}@media print{.gp{background:none;border-bottom:1px solid #333;padding:0 2px}}</style>'
    H = (SPLIT_CSS + css + f'<p class="sph">📖 Part 1: choose the best word for each gap</p><section class="sp"><div class="spa" tabindex="0" aria-label="Text"><h3>{T3.P1_T}</h3>{passage(txt)}</div><div class="spg" role="separator" aria-label="Drag to resize"><i></i></div>'
         '<div class="spb" tabindex="0" aria-label="Questions"><div id="qa"></div></div></section><div class="spbar"><div id="fq"></div></div>'
         + sec('Part 2', T3.P2_T, '✍️ Read the whole text first. Write <b>one word</b> in each gap.', cloze('o', T3.P2_T, T3.P2, T3.P2X).replace(f'<h3>{e(T3.P2_T)}</h3>', '')))
    # chọn A–D thì từ hiện ngay trong bài; bấm chỗ trống thì cuộn tới câu đó
    J = (f"PK.flow(document.getElementById('fq'),PK.mcq(document.getElementById('qa'),{PC.mcq_json([x[:4] for x in T3.P1_Q])}),{{onStage:s=>document.querySelector('.sp').classList.toggle('show',s==='final')}});\n" + SPLIT_JS
         + "{const qs=[...document.querySelectorAll('#qa .q')],gp=[...document.querySelectorAll('.gp')],O=" + json.dumps([q[1] for q in T3.P1_Q]) + ";"
         "const show=()=>gp.forEach((g,i)=>{const k=[...qs[i].querySelectorAll('.opt')].findIndex(o=>o.getAttribute('aria-pressed')==='true'||o.classList.contains('sel'));g.classList.toggle('on',k>=0);g.lastElementChild.textContent=k<0?'…………':O[i][k]});"
         "new MutationObserver(show).observe(document.getElementById('qa'),{subtree:true,attributes:true,attributeFilter:['class','aria-pressed']});"
         "gp.forEach((g,i)=>g.addEventListener('click',()=>{const b=document.querySelector('.spb');b.scrollTo({top:qs[i].getBoundingClientRect().top-b.getBoundingClientRect().top+b.scrollTop-8,behavior:'smooth'})}));}\n")
    return pg(b, 3, 'Use of English – Parts 1 and 2', 'Two texts about living with other people', H, J + clozejs('o'), 'read')
def d3_although(b):
    H = CSS3 + f'<section class="card"><h2><span class="tag">Formula</span> although · despite · in spite of</h2>{W.table(T3.CONH, T3.CON)}</section>'
    H += sec('Section A', 'Choose the correct answer', '✅ Look at the formula table, then choose.', mcq('qa'))
    k = '✍️ Complete the second sentence with <b>two to five words</b>. Use the word given and do not change it.'
    H += sec('Part 4', 'Say it another way', k, kwt('ga', T3.K5)) + sec('Review', 'Comparisons in Part 4', k, kwt('gb', T3.K3))
    return pg(b, 4, 'Although, despite, in spite of', 'Formula table, multiple-choice and Part 4 rewriting', H, mjs('qa', T3.A6) + gjs('ga') + gjs('gb'), 'gram')
def d3_words(b):
    H = CSS3 + sec('Part 3', T3.WF_T, '✍️ Use the word in capitals to make a <b>noun</b> that fits each gap. Is it singular or plural?', cloze('w', T3.WF_T, T3.WF, T3.WFX).replace(f'<h3>{e(T3.WF_T)}</h3>', ''))
    H += sec('Phrasal verbs', 'Choose the correct phrasal verb', '✅ Think about the meaning and the small words.', mcq('qb')) + sec('Part 2', 'Write one word in each gap', '✍️ These phrasal verbs come from Days 1 and 2.', gaps('gc', T3.PV4))
    return pg(b, 5, 'Use of English – Word formation and phrasal verbs', 'Part 3 text and family and friends phrasal verbs', H, clozejs('w') + mjs('qb', T3.PV6) + gjs('gc'), 'write')

DAYS = {1: {'title': 'Unit 1 – New Year celebrations', 'pages': 'Student’s Book pages 6–7 · Listening Part 3 · Use of English Part 1',
            'ws': [(flash, 'Flashcards', '28 words · definitions · word forms', 'flash'), (d1_match, 'Matching', '28 definitions · 5 sentences', 'match'), (d1_uoe, 'First steps in Use of English', 'Parts 1, 2, 3 and 4 · 20 questions', 'idea'),
                   (d1_listen, 'Listening', '6 multiple-choice · find the proof', 'listen'), (d1_dict, 'Dictation', '10 phrases · 5 sentences about Tet', 'write')]},
        2: {'title': 'Unit 1 – Grammar and Reading', 'pages': 'Student’s Book pages 9–11 · Grammar · Reading Part 5',
            'ws': [(d2_vocab, 'Words from the text', '7 meanings · 6 multiple-choice', 'match'), (d2_tense, 'Grammar – Present, future and state verbs', 'Formula tables · 10 multiple-choice', 'gram'), (d2_comp, 'Grammar – Comparisons', 'Formula table · 6 multiple-choice · 2 photographs', 'photo'),
                   (d2_uoe, 'Grammar in Use of English', '5 rewrites · 1 text with 5 gaps', 'write'), (d2_read, 'Reading – Counting friends', '1 text · 15 questions · opinion paragraph', 'read')]},
        3: {'title': 'Unit 1 – Family and friends', 'pages': 'Student’s Book pages 12–13 · Writing Part 1 · Use of English',
            'ws': [(d3_flash, 'Flashcards', '24 cards · linking words · phrasal verbs', 'flash'), (d3_link, 'Linking words', '7 jobs · 8 multiple-choice · 1 text', 'idea'), (d3_uoe, 'Use of English – Parts 1 and 2', '2 texts · 16 gaps', 'read'),
                   (d3_although, 'Although, despite, in spite of', 'Formula table · 6 multiple-choice · 8 rewrites', 'gram'), (d3_words, 'Use of English – Word formation and phrasal verbs', 'Part 3 text · 10 phrasal verbs', 'write')]}}
def hub(n):
    d = DAYS[n]; r = lambda h, k, boo, t, s: f'<a class="ws-row" href="{h}"><b>{k}</b><img src="../theme/boo/{boo}.png" alt=""><span>{e(t)}<small>{e(s)}</small></span><i>›</i></a>\n'
    ho = '<h2 class="ws-h">In class</h2>\n' + r('handout/', '★', 'gram', f'Class handout – {HAND[n][1]}', f'{len(HAND[n][0])} formula tables · {sum(len(x[3]) for x in HAND[n][0])} questions, one at a time')
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>FCE A · Day {n} · {e(d["title"])} · PEEKABOO</title>
<link rel="icon" href="assets/logo-icon.png">
{W.FONT}
<link rel="stylesheet" href="../theme/ws.css?v=1">
</head>
<body class="ws">
<header class="ws-top"><div class="ws-in">
<div class="ws-bar"><a class="ws-logo" href="../"><img src="../assets/home/logo.png" alt="Peekaboo English Center"></a></div>
<div class="ws-hero"><div class="ws-txt"><span class="ws-pill">FCE A · DAY {n}</span><h1>{e(d["title"])}</h1><p>{e(d["pages"])}</p></div><img class="ws-boo" src="../theme/boo/fce.png" alt=""></div>
</div></header>
<main class="ws-in ws-main">
{ho}<h2 class="ws-h">Worksheets</h2>
{''.join(r(f'bai-{i}/', i, boo, t, s) for i, (_, t, s, boo) in enumerate(d['ws'], 1))}<p class="ws-foot">PEEKABOO ENGLISH CENTER · {W.FOOT}</p>
</main>
<script src="../lookup/lookup.js" defer></script>
</body>
</html>
'''

def check():
    bad = []
    sets = {'UOE': UOE['a'], 'LQ': LQ, 'V6': V6, 'G10': G10, 'C6': C6, 'SUM': SUM, **{b[0]: b[3] for b in BLOCKS + BLOCKS1 + T3.BLOCKS}, 'L8': T3.L8, 'P1': T3.P1_Q, 'A6': T3.A6, 'PV6': T3.PV6}
    for k, qs in sets.items():
        pos = [q[2] for q in qs]
        if max(pos.count(x) for x in set(pos)) > len(qs) / 2 + 1 or any('___' not in q[0] and k != 'LQ' or len(set(q[1])) != len(q[1]) for q in qs): bad.append(k)
    if sorted(w for g, _ in ROUNDS for w in g) != sorted(UNIT): bad.append('Matching thiếu từ')
    for g, x in ROUNDS:
        if set(g) & set(x): bad.append('từ thừa trùng')
    for a, s, k, _ in UOE['d'] + K5 + T3.K5 + T3.K3:
        for x in W.answers(s):
            if k.lower() not in x.lower() or not 2 <= W.nwords(x) <= 5: bad.append(f'KWT {x}')
    ev = sorted(int(n) for m in re.findall(r'\{([\d,]+)\|', ' '.join(TEXT)) for n in m.split(','))
    if ev != list(range(1, 16)): bad.append(f'bài đọc thiếu chỗ chứa đáp án: {ev}')
    bad += [f'từ không có trong bài: {w}' for w, _ in SYN if w not in TEXT[0].replace('{', '')]
    if bad: raise SystemExit(bad)

def audio(out):
    import certifi; certifi.where = lambda: os.path.expanduser('~/.ccr/ca-bundle.crt')
    say = lambda t: W.spoken(t)
    L = {'voices': {}, 'segs': [[[n, ' '.join(s)]] for n, _, _, s in SPK]}; L['voices'] = {n: v for n, v, _, _ in SPK}
    W.build_audio({'listen': L}, os.path.join(out, 'bai-4', 'audio'))
    L2 = {'voices': {n: v for n, v, _ in DICT}, 'segs': [[[n, t]] for n, _, t in DICT]}
    ad = os.path.join(out, 'bai-5', 'audio'); W.build_audio({'listen': L2}, ad)
    f = os.path.join(ad, 'full.mp3'); os.path.exists(f) and os.remove(f)

def build():
    check()
    for n, d in DAYS.items():
        out = os.path.join(ROOT, f'fce-a-day{n}'); os.makedirs(os.path.join(out, 'assets'), exist_ok=True)
        for a in PC.ASSETS:
            if a in W.ENGINE_EN: open(os.path.join(out, 'assets', a), 'w', encoding='utf-8').write(W.engine_en(a))
            else: shutil.copy(os.path.join(PC.SRC_ASSETS, a), os.path.join(out, 'assets', a))
        b = {'days': [n], 'title': d['title'], 'pages': d['pages']}
        def put(rel, s, chk=True):
            if rel and re.search(r'Student’s Book|\bSB\b|your book', s): raise SystemExit(f'day{n}/{rel}: còn yêu cầu mở sách')
            p = os.path.join(out, rel, 'index.html'); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf-8').write(W.no_vi(f'day{n}/{rel}', s) if chk else s)
        put('', hub(n))
        for i, w in enumerate(d['ws'], 1): put(f'bai-{i}', w[0](b), w[0] not in (flash, d3_flash))
        put('handout', handout(b, n))   # ảnh của bai-3 nằm sẵn trong fce-a-day2/bai-3/img
        if n == 1: audio(out)
    print('built', *DAYS)
if __name__ == '__main__': build()
