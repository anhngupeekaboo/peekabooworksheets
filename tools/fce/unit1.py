"""FCE A Unit 1 tách theo buổi học: fce-a-day1 (SB 6–7) và fce-a-day2 (SB 9–11). Lịch và ý tưởng cô đã xem 31/12/2026.
Day 1: Flashcards · Matching · Use of English làm quen · Listening · Dictation. Day 2: handout công thức + 5 worksheets.
Câu hỏi, câu ví dụ tự soạn theo chủ đề bài trong sách; phần nghe trích câu ngắn từ script Track 02–03, đọc bằng edge-tts. Khung trang và khung chấm bài: build_ws.py.
Dùng: python3 tools/fce/unit1.py"""
import os, json, re, html, shutil, asyncio, hashlib, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import build_ws as W, ws_a, data_a1 as D
PC, ROOT, e, sec, en = W.PC, W.ROOT, html.escape, W.sec, W.en
SITE = 'https://anhngupeekaboo.github.io/peekabooworksheets/'
W.last = lambda b: 5
CSS = ('<style>.opn{border-top:1px solid #ffe58a;padding:10px 0}.opn:first-child{border:0}.opn p{margin:0 0 6px}.opn textarea{width:100%;box-sizing:border-box;min-height:64px;border:3px solid #ffd84d;border-radius:12px;padding:8px 12px;font:700 17px/1.6 Nunito,sans-serif;color:#33479e;background:#fffdf3;resize:vertical}'
       '.ev{background:#fffdf3;border:2px solid #ffe58a;border-radius:14px;padding:10px 14px;margin:0 0 12px}.ev p{margin:0 0 8px;font-weight:800}.sen{display:block;width:100%;text-align:left;border:0;background:none;font:700 17px/1.6 Nunito,sans-serif;color:#33304a;padding:6px 10px;border-radius:10px;cursor:pointer;min-height:44px}'
       '.sen:hover{background:#fff5cc}.sen[aria-pressed=true]{background:#dbe5ff;text-decoration:underline;text-decoration-thickness:3px;text-underline-offset:4px}.ev.ok .sen[aria-pressed=true],.sen.right{background:#c9f4da}.ev.bad .sen[aria-pressed=true]:not(.right){background:#ffdada}'
       '.two .opts{grid-template-columns:repeat(2,minmax(0,1fr))}.q .opts:has(>:nth-child(4)){grid-template-columns:repeat(2,minmax(0,1fr))}'
       '.hq{display:flex;gap:14px;align-items:center;justify-content:space-between}.hq svg{width:96px;height:96px;flex:none}.sbt{margin-top:8px}'
       '@media print{.opn textarea{min-height:52px;border-width:1.5px;background:none;resize:none}.sen{min-height:0;padding:2px 6px}.opn,.ev{break-inside:avoid}.mod[hidden]{display:none!important}}</style>')

# ------------------------------------------------------------------ Day 1
UNIT = ['anxiety', 'approach', 'at least', 'at once', 'celebrate', 'community', 'consequence', 'contribute', 'demanding', 'distinguish', 'energetic', 'enhance', 'expose', 'formal',
        'function', 'highlight', 'informal', 'involved', 'make a comparison', 'nature', 'obsession', 'participate', 'relieved', 'rely', 'significant', 'support', 'thrilling', 'tradition']
DEFS = {k: v for b in ws_a.BLOCKS[:2] for k, v in b['defs'].items()}
EXTRA_VI = {'involved': 'tham gia (involved in)', 'nature': 'thiên nhiên; bản tính'}
ALL = {c['w']: c for n in (1, 2, 3, 4) for c in D.cards(n)}
CARDS = [dict(ALL[w], vi=EXTRA_VI.get(w, ALL[w]['vi']), df=DEFS[w]) for w in UNIT]
ROUNDS = [(['celebrate', 'tradition', 'community', 'energetic', 'thrilling', 'formal', 'support', 'participate', 'enhance', 'at least'], ['anxiety', 'function']),
          (['anxiety', 'consequence', 'obsession', 'relieved', 'rely', 'distinguish', 'informal', 'contribute', 'demanding'], ['community', 'approach']),
          (['approach', 'nature', 'at once', 'expose', 'highlight', 'function', 'involved', 'significant', 'make a comparison'], ['rely', 'formal'])]
ME = [('I sometimes rely on … when …', 'I sometimes rely on my older sister when I don’t understand my homework.'),
      ('One tradition in my family is …', 'One tradition in my family is making spring rolls together before New Year.'),
      ('I felt relieved when …', 'I felt relieved when I found my phone under the sofa.'),
      ('The most thrilling thing I’ve ever done is …', 'The most thrilling thing I’ve ever done is ride a roller coaster in Da Nang.'),
      ('I would like to participate in … because …', 'I would like to participate in a singing contest because I love performing.')]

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
WHO = [('This person has lived in three countries.', 2, '<b>Jonathan</b>: his mum’s job took them to five cities and three countries.'), ('This person has lost some friends while growing up.', 1, '<b>Lyla</b>: the friendships that are left are stronger than ever.'),
       ('This person has separate groups from school, sport and childhood.', 0, '<b>The writer</b>: one group from school, one from basketball, one from early childhood.'), ('This person usually sees all their friends together only at a birthday party.', 1, '<b>Lyla</b> never arranges to see them all at once.'),
       ('This person puts a lot of time and energy into making friends.', 2, '<b>Jonathan</b> has always focused on forming friendships.'), ('This person worries about what to wear as well as about friends.', 0, '<b>The writer</b> says it is part of their nature.')]
TF = [('The writer has no close friends at all.', 1, 'False: “I’m lucky to have <b>the most amazing people</b> in my life”.'), ('Most of Lyla’s friends know each other.', 1, 'False: “they <b>don’t even know one another</b>”.'),
      ('Lyla’s brother often meets his old school friends.', 0, 'True: he “<b>regularly meets up</b>” with them.'), ('Jonathan sometimes feels jealous of people with one big group.', 0, 'True: “I do sometimes <b>envy</b> people”.'),
      ('Talking to classmates made the writer feel worse.', 1, 'False: their ideas have been “<b>extremely helpful</b>”.'), ('The writer thinks friendships are very important.', 0, 'True: they “play <b>a massive role</b> in our lives”.')]
SUM = [('Lyla has lost some friends, but …', 'Lyla has lost some friends, but the friendships she has kept are stronger than ever.'), ('Jonathan has moved many times, so …', 'Jonathan has moved many times, so he has friends all over the place but not one big group.'),
       ('The writer feels better now because …', 'The writer feels better now because other people have the same worries about friendship.')]
OPIN = [('Is it better to have many friends or a few close friends? Write 40–60 words. Give your opinion, two reasons and an example.',
         'In my opinion, it’s better to have a few close friends than a lot of friends. Firstly, close friends know you well, so they can give you better advice. Secondly, it’s easier to spend time together. For example, my two best friends always help me when I’m worried about an exam.')]

# ------------------------------------------------------------------ khối dùng chung
def openb(key, items, rows=2):
    return ''.join(f'<div class="opn"><p><b>{i+1}.</b> {e(q)}</p><textarea rows="{rows}" data-save="{key}-{i}" aria-label="Your answer {i+1}" spellcheck="false"></textarea>'
                   f'<button class="btn ghost sbt ctl" type="button" data-show>👀 Sample answer</button><div class="mod" hidden>{e(a)}</div></div>' for i, (q, a) in enumerate(items))
OPENJS = ("document.querySelectorAll('[data-show]').forEach(x=>x.onclick=()=>{const m=x.nextElementSibling;m.hidden=!m.hidden;x.textContent=m.hidden?'👀 Sample answer':'🙈 Hide the answer'});\n"
          "document.querySelectorAll('[data-save]').forEach(t=>{const k=t.dataset.save;try{t.value=localStorage.getItem(k)||'';t.oninput=()=>{try{localStorage.setItem(k,t.value)}catch(e){}}}catch(e){}});\n")
def gaps(gid, items): return en(PC.gaps_block(gid, items)) + f'<div id="f{gid}"></div>'
def gjs(gid): return en(PC.gap_script(gid, 'f' + gid))
def kwt(gid, items):
    return (f'<div id="{gid}">' + ''.join(f'<div class="q"><div class="qt"><span class="qn">{i+1}</span><div class="kwb"><p>{e(a)}</p><p><b class="kk">{k}</b></p><p>{en(PC.gap_html(s))}</p></div></div><div class="fb" hidden>{x}</div></div>'
            for i, (a, s, k, x) in enumerate(items)) + f'</div><div id="f{gid}"></div>')
def mcq(i): return f'<div id="{i}"></div><div id="f{i}"></div>'
def mjs(i, qs): return W.flow_mcq(i, 'f' + i, [q[:4] for q in qs])
def match(k, grp, extra, defs, tag, title, rub):
    order = PC.shuffled(grp, f'u1{k}'); vi = lambda w: f' (<i>{e(next((c["vi"] for c in CARDS if c["w"] == w), ""))}</i>)' if any(c['w'] == w for c in CARDS) else ''
    rows = ''.join(f'<div class="mrow"><span class="slot" data-k="{k}" data-a="{e(w)}"><span class="gno">{i+1}</span></span><div class="def">{e(defs[w])}</div>'
                   f'<div class="fb" hidden style="grid-column:1/-1"><span class="k">{i+1}. {e(w)}</span> – {e(defs[w])}{vi(w)}</div></div>' for i, w in enumerate(order))
    bank = PC.shuffled(grp + extra, f'u1b{k}')
    h = sec(tag, title, rub, f'<div class="wbank" id="wb{k}"><span class="lbl">🧩 Word Bank</span></div>\n<div class="mlist">{rows}</div>\n<div id="fm{k}"></div>')
    j = (f"{{const b=PK.wordBank(document.getElementById('wb{k}'),{json.dumps(bank, ensure_ascii=False)});const it=[...document.querySelectorAll('.slot[data-k=\"{k}\"]')].map(s=>b.slot(s,[s.dataset.a],s.parentElement.querySelector('.fb')));"
         f"PK.flow(document.getElementById('fm{k}'),it,{{onStage:s=>{{if(s==='first')b.unpick()}}}});}}\n")
    return h, j
def pg(b, n, title, sub, body, js, boo): return W.page(b, n, title, sub, CSS + body, js + OPENJS, boo)

# ------------------------------------------------------------------ trang Day 1
def flash(b):
    s = W.bai1(dict(b, days=[1]))
    data = json.dumps(CARDS, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    s = re.sub(r'const C=\[.*?\];\n', lambda m: f'const C={data};\n', s, count=1, flags=re.S)
    s = re.sub(r'<p>[^<]* · \d+ words · \d+ phrasal verbs</p>', '<p>Unit 1 wordlist · 28 words · word forms on the back</p>', s)
    s = re.sub(r'PKFlashFCE\(\'fx\',C,\{.*?\}\);', "PKFlashFCE('fx',C,{table:document.getElementById('fxt'),piles:'fce-a-day1'});", s, flags=re.S)
    s = s.replace('Look at the word, try to remember its meaning, then tap <b>Show meaning</b> to check. Flip the card to study word formation and phrasal verbs.',
                  'Look at the word and try to remember its meaning. Flip the card to see the definition and the word forms, then choose <b>I know it</b> or <b>Learn again</b>.')
    s = s.replace('flash-fce.js?v=4', 'flash-fce.js?v=5').replace('flash-fce.css?v=4', 'flash-fce.css?v=5')
    pages = ''
    sh = {'noun': 'n', 'verb': 'v', 'adjective': 'adj', 'adverb': 'adv', 'expression': 'phr'}
    for i in range(0, 28, 8):
        g = CARDS[i:i + 8]; g += [None] * (8 - len(g))
        front = ''.join(f'<div>{"<b>" + e(c["w"]) + "</b><small>" + sh[c["p"]] + "</small>" if c else ""}</div>' for c in g)
        back = ''.join((f'<div><i>{e(c["vi"])}</i><span>{e(c["df"])}</span>' + ('<u>' + ' · '.join(f'{e(x[0])} ({sh[x[1]]})' for x in c['wf']) + '</u>' if c['wf'] else '') + f'<em>{e(c["e"])}</em></div>') if c else '<div></div>'
                       for j in range(0, 8, 2) for c in (g[j + 1], g[j]))      # mặt sau đảo cột để in 2 mặt khớp nhau
        pages += f'<section class="cut">{front}</section><section class="cut bk">{back}</section>'
    css = ('<style>.cuts{display:none}@media print{body.pc>:not(.cuts):not(.wmk){display:none!important}body.pc .cuts{display:block}@page{margin:8mm}'
           '.cut{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(4,1fr);height:276mm;break-after:page}.cut>div{border:1px dashed #8a93b8;padding:4mm;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:1.5mm;color:#1f2d6e;font:700 10.5pt/1.3 Nunito,sans-serif}'
           '.cut b{font:800 25pt/1.1 "Baloo 2",sans-serif}.cut small{font-size:11pt}.cut i{font:800 14pt/1.2 Nunito,sans-serif;color:#c2410c}.cut u{text-decoration:none;color:#33479e}.cut em{font-weight:600;color:#333}}</style>')
    s = s.replace('</main>', '</main>\n' + css + f'<div class="cuts">{pages}</div>', 1)
    s = s.replace('🖨 Print word list</button></div>', '🖨 Word list</button><button id="prc" type="button" style="margin-left:-2px">✂️ Print cards</button></div>')
    s = s.replace("document.getElementById('prt').addEventListener('click',()=>window.print());",
                  "document.getElementById('prt').addEventListener('click',()=>window.print());\ndocument.getElementById('prc').addEventListener('click',()=>{document.body.classList.add('pc');window.print()});addEventListener('afterprint',()=>document.body.classList.remove('pc'));")
    return s
def d1_match(b):
    H = J = ''
    for k, (g, x) in enumerate(ROUNDS):
        h, j = match(k, g, x, DEFS, f'Round {k+1}', f'{len(g)} definitions', '👉 Tap a word, then tap the box next to its definition. There are <b>two extra words</b>.'); H += h; J += j
    H += sec('Your turn', 'Finish the sentences about you', '✍️ Use the Unit 1 words. Write true sentences.', openb('u1d1m', ME))
    return pg(b, 2, 'Matching', 'Match 28 Unit 1 words with their definitions', H, J, 'match')
def d1_uoe(b):
    H = (sec('Part 1', 'Choose the correct word', '✅ Two words are similar. Look at the words around the gap.', mcq('qa')) + sec('Part 2', 'Write one preposition', '✍️ Write one word in each gap: in, to, of or from.', gaps('gb', UOE['b']))
         + sec('Part 3', 'Change the word', '✍️ Use the word in capitals to make a new word. The type of word is given.', gaps('gc', UOE['c']))
         + sec('Part 4', 'Say it another way', '✍️ Complete the second sentence so that it means the same. Use the word given and write <b>two or three words</b>.', kwt('gd', UOE['d'])))
    return pg(b, 3, 'First steps in Use of English', 'Parts 1, 2, 3 and 4 with the words from SB page 7', '<div class="two">' + H + '</div>', mjs('qa', UOE['a']) + gjs('gb') + gjs('gc') + gjs('gd'), 'idea')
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
    return pg(b, 4, 'Listening', 'New Year celebrations · 6 questions · find the proof in the script (SB page 6)', H, J, 'listen')
def d1_dict(b):
    segs = [{'audio': f'audio/s{i+1}.mp3', 'lines': [[n, t]]} for i, (n, _, t) in enumerate(DICT)]
    H = sec('Section A', 'Listen and write the missing words', '🎧 Tap ▶, listen, then write the whole phrase. Each gap has 2 to 4 words.',
            '<div class="ctrl" style="margin:12px 0"><label for="rate">Speed:</label><select id="rate"><option value="0.7">Slow</option><option value="0.85">Medium</option><option value="1" selected>Normal</option></select></div><div id="dc"></div><div id="fm"></div>')
    H += sec('Section B', 'Write about your family', '✍️ Write 2 or 3 sentences about Tet in your family. Use <b>three</b> phrases from Section A.', openb('u1d1t', [('Tet in my family', 'We let off fireworks last year, but this year we stayed at home. I got Grandma to explain some old traditions. The evening was special for my family because everyone was there.')], 5))
    return pg(b, 5, 'Dictation', 'Ten phrases from the New Year recordings', H, f"PK.dictation(document.getElementById('dc'),{json.dumps(segs, ensure_ascii=False)});\n", 'write')

# ------------------------------------------------------------------ trang Day 2
def handout(b):
    import segno, io
    buf = io.BytesIO(); segno.make(SITE + 'fce-a-day2/handout/', error='m').save(buf, kind='svg', xmldecl=False, svgns=True, border=1, dark='#1f2d6e', omitsize=True)
    qr = buf.getvalue().decode()
    H = sec('Handout', 'Unit 1 grammar formulas', 'Read the formulas first. Then do the three questions under each table.', '').replace('<h2>', '<div class="hq"><div><h2>', 1).replace('</p></div></section>', f'</p></div></div>{qr}</div></section>', 1)
    J = ''
    T = Q = ''
    for i, (name, hd, rows, qs) in enumerate(BLOCKS):
        T = f'<section class="card ft"><h2><span class="tag">Formula {i+1}</span> {name}</h2>' + W.table(hd, rows) + '</section>'
        Q = f'<section class="card fq"><h2><span class="tag">Quick check {i+1}</span> {name}</h2>' + mcq(f'q{i}') + '</section>'
        H += T + Q; J += mjs(f'q{i}', qs)
    H = '<style>@media(min-width:600px){.fq .opts{grid-template-columns:repeat(3,minmax(0,1fr))}}@media print{main.wrap{display:flex;flex-direction:column;align-items:stretch;max-width:none!important;padding:0 8mm!important}main.wrap>.card{margin:0 0 4px!important;width:auto}.fq .q{margin:3px 0!important;padding:4px 8px!important}.fq .opts{gap:6px!important}.fq .opt{min-height:0!important;padding:2px 8px!important}.rub{display:none}.ws-top p{display:none}.ft{order:1}.fq{order:2}.fq:has(#q0){break-before:page}.nav,.nav~p{order:3}main>.card:not(.ft):not(.fq){order:0}.gt{font-size:9pt;margin:3px 0}.gt td{padding:2px 6px;line-height:1.22}.gt th{padding:3px 6px;font-size:10pt}.card{padding:6px 10px!important;margin-bottom:5px!important}.card h2{font-size:14pt!important;margin:0 0 2px}.hq svg{width:70px;height:70px}.ws-top{padding:4px 10px!important}.ws-top .ws-boo{display:none}}</style>' + H
    s = pg(b, 1, 'Grammar formulas', 'Present tenses, future forms, comparisons (SB pages 9, 81 and 82)', H, J, 'gram')
    return (s.replace('EXERCISE 1', 'CLASS HANDOUT').replace('Exercise 1 ·', 'Class handout ·').replace('← Exercise list', '← Day 2').replace('../bai-2/', '../bai-1/').replace('Exercise 2 →', 'Exercise 1 →'))
def d2_vocab(b):
    h, j = match(0, [w for w, _ in SYN], ['relieved', 'tradition'], dict(SYN), 'Section A', 'Find the word in the text', '👉 Look at the first paragraph on SB page 10. Match each meaning with a word. There are <b>two extra words</b>.')
    return pg(b, 1, 'Words from the text', 'Similar meanings and Use of English Part 1 (SB page 10)', h + sec('Section B', 'Choose A, B, C or D', '✅ Look at the words before and after the gap.', mcq('qb')), j + mjs('qb', V6), 'match')
def d2_tense(b):
    T = ''.join(f'<p class="gh">{n}</p>' + W.table(hd, rows) for n, hd, rows, _ in BLOCKS[:2])
    return pg(b, 2, 'Grammar – Present, future and state verbs', 'Formula tables first, then 10 questions (SB page 9)', f'<section class="card"><h2><span class="tag">Formula</span> Present and future</h2>{T}</section>' + sec('Quiz', 'Choose the correct answer', '✅ Find the signal word first, then choose. If you make a mistake, the Final Review shows you the formula.', mcq('qa')), mjs('qa', G10), 'gram')
def d2_comp(b):
    n, hd, rows, _ = BLOCKS[2]
    ph = '<div class="phs"><img src="img/friends-1.jpg" alt="Two friends sitting on their bikes on a path in a park"><img src="img/friends-2.jpg" alt="Two teenagers playing a computer game on a sofa"></div>'
    return pg(b, 3, 'Grammar – Comparisons', 'Formula table first, then compare two photographs (SB page 9)', f'<section class="card"><h2><span class="tag">Formula</span> {n}</h2>{W.table(hd, rows)}</section>' + sec('Section A', 'Choose the correct answer', '✅ Look at the formula table, then choose.', mcq('qa'))
              + sec('Section B', 'Compare the photographs', '✍️ Use the word in brackets in the correct form. You may need extra words. This helps you in Speaking Part 2.', ph + gaps('gb', C4)), mjs('qa', C6) + gjs('gb'), 'photo')
def d2_uoe(b):
    oc = ('<div id="go" class="wfp"><h3>A week in the countryside</h3><p>' + en(PC.gap_html(OC)) + '</p></div><div class="note" id="exo" hidden>' + '<br>'.join(OCX) + '</div><div id="fgo"></div>')
    js = "{const it=[...document.querySelectorAll('#go input.gap')].map(i=>PK.gapItem(i,{a:i.dataset.a.split('|')}));PK.flow(document.getElementById('fgo'),it,{onStage:s=>document.getElementById('exo').hidden=s!=='final'});}\n"
    return pg(b, 4, 'Grammar in Use of English', 'Part 4 rewriting and Part 2 open cloze with the new formulas', sec('Part 4', 'Say it another way', '✍️ Complete the second sentence with <b>two to five words</b>. Use the word given and do not change it.', kwt('ga', K5)) + sec('Part 2', 'Write one word in each gap', '✍️ Read the whole text first. Write <b>one word</b> only.', oc), gjs('ga') + js, 'write')
def d2_read(b):
    who = [(q, ['The writer', 'Lyla', 'Jonathan'], a, x) for q, a, x in WHO]; tf = [(q, ['True', 'False'], a, x) for q, a, x in TF]
    H = ('<div class="note">📖 Read <b>Having enough friends</b> in your Student’s Book, pages 10 and 11, before you start.</div>' + sec('Section A', 'Who is it?', '✅ Choose the writer, Lyla or Jonathan.', mcq('qa'))
         + '<div class="two">' + sec('Section B', 'True or false?', '✅ Underline the proof in your book, then choose.', mcq('qb')) + '</div>' + sec('Section C', 'Say it in one sentence', '✍️ Finish each sentence in your own words.', openb('u1d2s', SUM)) + sec('Section D', 'What do you think?', '💬 Your ideas will help you with the essay in the next lesson.', openb('u1d2o', OPIN, 6)))
    return pg(b, 5, 'After reading – Having enough friends', 'Understand the text and give your opinion (SB pages 10–11)', H, mjs('qa', who) + mjs('qb', tf), 'read')

DAYS = {1: {'title': 'Unit 1 – New Year celebrations', 'pages': 'Student’s Book pages 6–7 · Listening Part 3 · Use of English Part 1',
            'ws': [(flash, 'Flashcards', '28 words · definitions · word forms', 'flash'), (d1_match, 'Matching', '3 rounds · 28 definitions · 5 sentences about you', 'match'), (d1_uoe, 'First steps in Use of English', 'Parts 1, 2, 3 and 4 · 20 questions', 'idea'),
                   (d1_listen, 'Listening', '6 multiple-choice · find the proof', 'listen'), (d1_dict, 'Dictation', '10 phrases · writing about Tet', 'write')]},
        2: {'title': 'Unit 1 – Grammar and Reading', 'pages': 'Student’s Book pages 9–11 · Grammar · Reading Part 5',
            'ws': [(d2_vocab, 'Words from the text', '7 meanings · 6 multiple-choice', 'match'), (d2_tense, 'Grammar – Present, future and state verbs', 'Formula tables · 10 multiple-choice', 'gram'), (d2_comp, 'Grammar – Comparisons', 'Formula table · 6 multiple-choice · 2 photographs', 'photo'),
                   (d2_uoe, 'Grammar in Use of English', '5 rewrites · 1 text with 5 gaps', 'write'), (d2_read, 'After reading – Having enough friends', '12 questions · summary · opinion', 'read')]}}
def hub(n):
    d = DAYS[n]; r = lambda h, k, boo, t, s: f'<a class="ws-row" href="{h}"><b>{k}</b><img src="../theme/boo/{boo}.png" alt=""><span>{e(t)}<small>{e(s)}</small></span><i>›</i></a>\n'
    ho = '<h2 class="ws-h">In class</h2>\n' + r('handout/', '★', 'gram', 'Class handout – Grammar formulas', '3 formula tables · 9 quick questions') if n == 2 else ''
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
    sets = {'UOE': UOE['a'], 'LQ': LQ, 'V6': V6, 'G10': G10, 'C6': C6, **{b[0]: b[3] for b in BLOCKS}}
    for k, qs in sets.items():
        pos = [q[2] for q in qs]
        if max(pos.count(x) for x in set(pos)) > len(qs) / 2 + 1 or any('___' not in q[0] and k != 'LQ' or len(set(q[1])) != len(q[1]) for q in qs): bad.append(k)
    if sorted(w for g, _ in ROUNDS for w in g) != sorted(UNIT): bad.append('Matching thiếu từ')
    for g, x in ROUNDS:
        if set(g) & set(x): bad.append('từ thừa trùng')
    for a, s, k, _ in UOE['d'] + K5:
        for x in W.answers(s):
            if k.lower() not in x.lower() or not 2 <= W.nwords(x) <= 5: bad.append(f'KWT {x}')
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
            p = os.path.join(out, rel, 'index.html'); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf-8').write(W.no_vi(f'day{n}/{rel}', s) if chk else s)
        put('', hub(n))
        for i, w in enumerate(d['ws'], 1): put(f'bai-{i}', w[0](b), w[0] is not flash)
        if n == 2:
            put('handout', handout(b)); os.makedirs(os.path.join(out, 'bai-3', 'img'), exist_ok=True)
            for f in ('friends-1.jpg', 'friends-2.jpg'): shutil.copy(os.path.join(ROOT, 'fce-a-day1-2/bai-10/img', f), os.path.join(out, 'bai-3', 'img', f))
        else: audio(out)
    print('built fce-a-day1, fce-a-day2')
if __name__ == '__main__': build()
