"""Bài về nhà theo góp ý của cô (31/12): Vocab -> ứng dụng vocab -> Grammar -> ứng dụng grammar -> Writing -> Dictation,
Extra Reading và Extra Listening cùng chủ đề của Unit, mỗi bài đủ ba bước Pre, While, Post.
apply(DAYS, k): chỉ đổi Day của ba khóa 30 Day có trong NEW; khóa 72 Day không bị đụng tới.
Trang 'read' và 'listen' nhận thêm: preb, postb (danh sách khối) -> trang có ba nút Pre · While · Post.
Khối mới: vt (bảng từ có tiếng), mt (nối từ), seg (nghe từng đoạn, chọn A B C), dic (nghe chép từng câu)."""
import glob, html, json, os, random, re
HERE = os.path.dirname(os.path.abspath(__file__))
IPA = json.load(open(os.path.join(HERE, '..', '..', 'theme', 'fc', 'ipa.json'), encoding='utf-8')); IPA.setdefault('council', '/ˈkaʊnsl/')
for _l in open(os.path.join(HERE, 'bvn_ipa.txt'), encoding='utf-8'):   # phiên âm thêm cho từ chưa có trong kho thẻ từ
    _w, _i = _l.split(None, 1); IPA.setdefault(_w, '/' + _i.strip() + '/')
e, J = html.escape, lambda x: json.dumps(x, ensure_ascii=False).replace('</', '<\\/')
rub = lambda t: f'<div class="rub"><p>{t}</p></div>'

# ============================================================ Khóa 1 · Day 3 · Unit 1
V3 = [   # từ, loại từ, nghĩa tiếng Anh, nghĩa tiếng Việt, từ gần nghĩa
 ['newcomer', 'noun', 'a person who has just arrived in a place', 'người mới đến', 'a new person in town'],
 ['survey', 'noun', 'a set of questions that you ask many people', 'cuộc khảo sát', 'a list of questions'],
 ['rent', 'noun', 'the money you pay to live in a room or house', 'tiền thuê nhà', 'money for your room'],
 ['lonely', 'adjective', 'sad because you have no friends or people to talk to', 'cô đơn', 'sad and alone'],
 ['council', 'noun', 'the group of people who make decisions for a town', 'hội đồng (thị trấn)', 'local government'],
 ['turn into', 'phrasal verb', 'to change and become something different', 'biến thành', 'change into'],
 ['income', 'noun', 'the money that a person earns', 'thu nhập', 'the money you earn'],
 ['have access to', 'phrase', 'to be able to use or get something', 'được tiếp cận, được dùng', 'can use'],
 ['diverse', 'adjective', 'including many different types', 'đa dạng', 'varied'],
 ['dish', 'noun', 'food that is cooked in a particular way', 'món ăn', 'a kind of meal'],
 ['notice', 'noun', 'a piece of paper that gives people information', 'tờ thông báo', 'a sign'],
 ['accommodation', 'noun', 'a place where you live or stay', 'chỗ ở', 'a place to live'],
]
L3 = [
 ['survey', 'noun', 'a set of questions that you ask many people', 'cuộc khảo sát', 'a list of questions'],
 ['council', 'noun', 'the group of people who make decisions for a town', 'hội đồng (thị trấn)', 'local government'],
 ['newcomer', 'noun', 'a person who has just arrived in a place', 'người mới đến', 'a new person in town'],
 ['surname', 'noun', 'the name that you share with your family', 'họ', 'family name'],
 ['outskirts', 'noun', 'the parts of a city that are far from the centre', 'vùng ngoại ô, vùng ven', 'the edge of the city'],
 ['rent', 'verb', 'to pay money to live in a room or house', 'thuê', 'pay for a room'],
 ['landlady', 'noun', 'a woman who rents a room or house to people', 'bà chủ nhà cho thuê', 'the owner of the house'],
 ['downstairs', 'adverb', 'on a lower floor of a building', 'ở tầng dưới', 'on the floor below'],
 ['health centre', 'noun', 'a building where doctors and nurses see people', 'trung tâm y tế', 'a place to see a doctor'],
 ['once an hour', 'phrase', 'one time every sixty minutes', 'mỗi tiếng một lần', 'every hour'],
]
WORDS3 = [['citizen', 'noun', 'a person who belongs to a particular country or city', 'công dân', 'a citizen of Vietnam'], ['have access to', 'phrase', 'to be able to use or get something', 'được tiếp cận, được dùng', 'have access to the internet'],
 ['health care', 'noun', 'the work of keeping people healthy, for example by doctors', 'chăm sóc sức khỏe', 'free health care'], ['diverse', 'adjective', 'including many different types', 'đa dạng', 'a diverse population'],
 ['income', 'noun', 'the money that a person earns', 'thu nhập', 'a low income'], ['survey', 'noun', 'a set of questions that you ask many people', 'cuộc khảo sát', 'do a survey'],
 ['landlady', 'noun', 'a woman who rents a room or house to people', 'bà chủ nhà cho thuê', 'a kind landlady'], ['rent', 'noun', 'the money you pay to live in a room or house', 'tiền thuê nhà', 'pay the rent'],
 ['crime rate', 'noun', 'how much crime there is in a place', 'tỉ lệ tội phạm', 'a low crime rate'], ['outskirts', 'noun', 'the parts of a city that are far from the centre', 'vùng ngoại ô, vùng ven', 'on the outskirts'],
 ['newcomer', 'noun', 'a person who has just arrived in a place', 'người mới đến', 'welcome newcomers'], ['accommodation', 'noun', 'a place where you live or stay', 'chỗ ở', 'find accommodation']]

VOC3 = dict(t='page', boo='flash', group='Vocabulary', title='Vocabulary – Learn the words', sub='12 words from Day 3 · matching · quiz', say='Listen to each word and say it three times. Then do the two exercises.', blocks=[
 {'b': 'vt', 'tag': 'Words', 'title': 'Today’s 12 words', 'last': 'Use it', 'rows': WORDS3},
 {'b': 'mt', 'tag': 'Part A', 'title': 'Match the words with their meanings · 12 words', 'pairs': [[v[0], v[2], v[3]] for v in WORDS3]},
 {'b': 'set', 'tag': 'Part B', 'title': 'Word partners and synonyms · 12 questions', 'qs': [
  ('Every student has access [[to]] the library.', 'have access đi với <b>to</b>.'),
  ('The council wants to ___ a survey of young people.', 'do|make|play', '<b>do a survey</b>: làm khảo sát.'),
  ('The town has a diverse ___: people from 40 countries live there.', 'population|income|rent', '<b>a diverse population</b>: dân cư đa dạng.'),
  ('She pays her [[rent]] on the first day of every month. (r…)', '<b>pay the rent</b>: trả tiền thuê nhà.'),
  ('They live ___ the outskirts of the city.', 'on|in|at', '<b>on the outskirts</b>: ở vùng ven.'),
  ('Which word is closest to “diverse”?', 'varied|similar|famous', 'diverse = <b>varied</b>: đa dạng, nhiều loại khác nhau.'),
  ('Your income is the money that you ___.', 'earn|borrow|lose', '<b>income</b>: thu nhập, tiền mình kiếm được.'),
  ('The crime rate is low, so this area is ___.', 'safe|dangerous|crowded', 'Tỉ lệ tội phạm thấp nghĩa là nơi đó an toàn.'),
  ('We are looking for a cheap place to stay. = We are looking for cheap [[accommodation]]. (a…)', 'a place to stay = <b>accommodation</b>; từ này không đếm được.'),
  ('Older people travel free with a senior ___ card.', 'citizen|landlady|newcomer', '<b>senior citizen</b>: người cao tuổi.'),
  ('Mai arrived in town last week. She is a [[newcomer]]. (n…)', '<b>newcomer</b>: người mới đến.'),
  ('In this country, doctors are free. = Everyone has free ___.', 'health care|accommodation|income', '<b>health care</b>: chăm sóc sức khỏe.')]}])

GRA3 = dict(t='page', boo='gram', group='Grammar', title='Grammar – The most, the least, the -est', sub='Superlatives for your overview · 12 questions, then a review of Days 1–3', say='In class, you wrote “the most common” in your overview. Now learn the whole family!', blocks=[
 {'b': 'recap', 'tag': 'Rules', 'title': 'How to compare three or more things', 'tip': 'Read the four rules. Cover the examples and say your own sentence for each rule.', 'rows': [
  ('Short adjectives', 'the + adjective + -est', 'Lumera has **the lowest** crime rate in the country. (busy → the busiest, big → the biggest)'),
  ('Long adjectives', 'the most + adjective', 'Finding a job is **the most common** reason for moving.'),
  ('The opposite of “the most”', 'the least + adjective', 'Being near family is **the least common** reason.'),
  ('Special words', 'good → the best · bad → the worst', 'Bellmont has **the best** schools in the area.')]},
 {'b': 'set', 'tag': 'Part A', 'title': 'Superlatives · 12 questions', 'qs': [
  ('Flats on the outskirts are ___ in the city.', 'the cheapest|cheaper|the most cheap', 'cheap là tính từ ngắn: <b>the cheapest</b>.'),
  ('This is the [[busiest]] (busy) street in the old town.', 'Tính từ tận cùng là y: đổi y thành i rồi thêm est.'),
  ('Health care is ___ important topic in the survey.', 'the most|the more|most', 'important là tính từ dài: <b>the most important</b>.'),
  ('Only 3% of people chose nature, so it was the [[least]] common answer.', '3% là ít nhất: <b>the least common</b>.'),
  ('Which town has ___ crime rate?', 'the lowest|the most low|lower', 'low là tính từ ngắn: <b>the lowest</b>.'),
  ('The [[biggest]] (big) group of newcomers comes from the north.', 'big: gấp đôi g rồi thêm est.'),
  ('It is one of the most diverse ___ in the country.', 'cities|city|citys', 'one of the most … đi với danh từ số nhiều.'),
  ('August is ___ month to look for a room, because everyone is looking.', 'the worst|the baddest|worse', 'bad → <b>the worst</b>.'),
  ('The [[best]] (good) answer came from a ten-year-old girl.', 'good → <b>the best</b>.'),
  ('Find the mistake: “The most cheapest rooms are on the outskirts.”', 'most|rooms|on', 'Đã có cheapest thì bỏ most: The cheapest rooms.'),
  ('~Good schools are the most important thing for families.', 'Chủ ngữ + are + the most + tính từ dài + danh từ.'),
  ('~It is the least crowded beach on the island.', 'the least + tính từ: ít … nhất.')]}])

RED3 = dict(t='read', timer=20, group='Extra practice', title='Extra reading – The town with a shared kitchen', sub='Pre: 12 words · While: 12 questions · Post: 12 short translations', boo='read',
 say='First learn the words, then read, and then check that you understand every part.',
 pre=None, ptitle='The town with a shared kitchen',
 preb=[
  {'b': 'vt', 'tag': 'Pre 1', 'title': 'Words, phrases and synonyms · 12 words', 'last': 'Synonym', 'rows': V3},
  {'b': 'mt', 'tag': 'Pre 2', 'title': 'Match the synonyms · 12 words', 'r': '👉 Tap a word, then tap the box next to the words with the same meaning.', 'pairs': [[v[0], v[4], v[3]] for v in V3]},
  {'b': 'cloze', 'tag': 'Pre 3', 'title': 'Fill in · 12 gaps', 'bank': sorted(['newcomers', 'survey', 'rent', 'lonely', 'council', 'turned into', 'income', 'have access to', 'diverse', 'dish', 'notice', 'accommodation'], key=str.lower),
   'text': '<p>My aunt works for the town [[council]]. Last month, she did a [[survey]] of 200 [[newcomers]], and she read all their answers.</p><p>Many of them found cheap [[accommodation]] near the station, because the [[rent]] is low there. Some families have a small [[income]], but their children [[have access to]] free lessons after school.</p>'
           '<p>Some people felt [[lonely]] in the first weeks. Then one woman put a [[notice]] on the wall of the library: “Come and eat with us!” Fifty people came, and each person brought a [[dish]] from home. The group was very [[diverse]]: people came from nine countries. A quiet evening [[turned into]] a big party!</p>'}],
 text='<p>Ten years ago, Halden was a quiet town with a problem. <span class="ev" data-q="8">Many newcomers moved there because the rent was low</span>, but they did not know anyone. In a survey in 2014, <span class="ev" data-q="1">four out of ten citizens said that they often felt lonely</span>.</p>\n'
      '<p><span class="ev" data-q="2">A nurse called Ines Falk</span> read the results and had a simple idea. She asked the town council for <span class="ev" data-q="3">an empty shop near the station</span>, and she turned it into a shared kitchen. The council paid for the cooker and the fridges, and <span class="ev" data-q="4">a local factory gave 60 chairs</span>. The kitchen opened in March 2015.</p>\n'
      '<p>The rules are easy to remember. Anyone can come in, cook and eat. <span class="ev" data-q="9">People pay what they can</span>, so families with a low income have access to a hot meal every day. After dinner, everyone helps to clean the plates.</p>\n'
      '<p><span class="ev" data-q="10">At first, only a few people came, and some nights Falk ate alone.</span> Then she started a special evening. <span class="ev" data-q="5">Every Thursday, one person teaches the others a dish from home.</span> Halden has a diverse population, so in one month guests can learn to make Polish soup, Indian bread and Vietnamese spring rolls. Thursday is now the busiest evening of the week.</p>\n'
      '<p>The kitchen has changed more than dinner. <span class="ev" data-q="6">Landladies from the outskirts put notices about rooms on the wall</span>, and many students have found accommodation there. Doctors say that older people who eat in the kitchen visit the health centre less often.</p>\n'
      '<p>Not everybody was happy in the beginning. Some neighbours worried about noise, so <span class="ev" data-q="7">the kitchen now closes at nine o’clock</span>. In the latest survey, only one out of ten citizens said that they often felt lonely. Today, <span class="ev" data-q="12">three other towns in the region are planning to open a kitchen like this one</span>. “We don’t have a magic recipe,” Falk says. “We just have a long table.”</p>',
 qtitle='Questions 1–7', rub='Complete the notes. Choose ONE WORD OR A NUMBER from the passage for each answer.',
 qs='<div class="notes"><h3>Halden’s shared kitchen</h3><p><b>The problem</b></p><ul><li>2014 survey: {1} out of ten citizens often felt lonely</li></ul>'
    '<p><b>The idea</b></p><ul><li>came from a {2}</li><li>place: an empty {3} near the station</li><li>a factory gave 60 {4}</li></ul>'
    '<p><b>The kitchen today</b></p><ul><li>every Thursday: one person teaches the others a {5}</li><li>information about rooms: on the {6}</li><li>closes at {7} o’clock</li></ul></div>'
    '<h3>Questions 8–12</h3><p style="margin:0 0 8px">Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>'
    + ''.join(f'<div class="tfq"><p>{{{n}:no}} {s}</p>{{{n}:tf}}</div>' for n, s in [(8, 'Newcomers chose Halden because homes were cheap there.'), (9, 'Everyone pays the same price for a meal.'), (10, 'The kitchen was full from the first night.'), (11, 'Ines Falk was born in Halden.'), (12, 'Other towns want to copy the idea.')]),
 ans=[['four', '4'], ['nurse'], ['shop'], ['chairs'], ['dish'], ['wall'], ['nine', '9'], ['TRUE'], ['FALSE'], ['FALSE'], ['NOT GIVEN'], ['TRUE']],
 ex=['four out of ten citizens … often felt lonely: <b>four</b>.', 'A nurse … had a simple idea: ý tưởng của một <b>nurse</b>.', 'asked the council for an empty <b>shop</b> near the station.', 'a local factory gave 60 <b>chairs</b>.', 'teaches the others a <b>dish</b> from home: món ăn.', 'put notices about rooms on the <b>wall</b>: information = notices.', 'now closes at <b>nine</b> o’clock.',
     'the rent was low = homes were cheap.', 'People pay what they can: mỗi người trả một mức khác nhau.', 'At first, only a few people came: lúc đầu chỉ có vài người.', 'Bài không nói cô ấy sinh ra ở đâu.', 'three other towns … are planning to open a kitchen like this one = want to copy the idea.'],
 post='Would you like to eat in a shared kitchen? What dish from your home would you teach?',
 postb=[{'b': 'trans', 'tag': 'Post', 'title': 'Understand every part · 12 short parts', 'r': '🔎 Read each part of the passage again. Choose the correct Vietnamese translation.', 'qs': [
  ('Many newcomers moved there because the rent was low, but they did not know anyone.', 'Nhiều người mới đến chuyển tới đó vì tiền thuê nhà rẻ, nhưng họ không quen ai cả.|Nhiều người mới đến rời khỏi đó vì tiền thuê nhà tăng, và họ không quen ai cả.|Nhiều người mới đến chuyển tới đó vì thu nhập thấp, nhưng không ai biết họ là ai.', 'moved there: chuyển tới đó · rent: tiền thuê nhà · did not know anyone: không quen ai.'),
  ('In a survey in 2014, four out of ten citizens said that they often felt lonely.', 'Trong một cuộc khảo sát năm 2014, cứ mười người dân thì có bốn người nói rằng họ thường thấy cô đơn.|Trong một cuộc khảo sát năm 2014, có mười bốn người dân nói rằng họ thường thấy cô đơn.|Trong một cuộc khảo sát năm 2014, cứ mười người dân thì có bốn người nói rằng họ thích sống một mình.', 'four out of ten: bốn trên mười · feel lonely: thấy cô đơn, khác với live alone (sống một mình).'),
  ('She asked the town council for an empty shop near the station, and she turned it into a shared kitchen.', 'Cô xin hội đồng thị trấn một cửa hàng bỏ trống gần nhà ga và biến nó thành bếp ăn chung.|Cô hỏi hội đồng thị trấn đường tới một cửa hàng gần nhà ga rồi vào đó nấu ăn.|Cô mua một cửa hàng bỏ trống của hội đồng thị trấn và biến nhà ga thành bếp ăn chung.', 'ask … for: xin · empty: bỏ trống · turn … into: biến thành.'),
  ('The council paid for the cooker and the fridges, and a local factory gave 60 chairs.', 'Hội đồng trả tiền mua bếp nấu và tủ lạnh, còn một nhà máy trong vùng tặng 60 chiếc ghế.|Hội đồng trả lương cho người nấu ăn, còn một nhà máy trong vùng bán 60 chiếc ghế.|Hội đồng tặng 60 chiếc ghế, còn một nhà máy trong vùng trả tiền mua bếp nấu và tủ lạnh.', 'cooker là cái bếp nấu, còn cook mới là người nấu ăn · pay for: trả tiền cho.'),
  ('People pay what they can, so families with a low income have access to a hot meal every day.', 'Mọi người trả tùy khả năng, nên những gia đình thu nhập thấp ngày nào cũng có một bữa ăn nóng.|Mọi người trả cùng một giá, nên những gia đình thu nhập thấp không có bữa ăn nóng mỗi ngày.|Mọi người trả tùy khả năng, nên những gia đình thu nhập thấp phải nấu bữa ăn nóng mỗi ngày.', 'pay what they can: trả tùy khả năng · have access to: được dùng, có được.'),
  ('At first, only a few people came, and some nights Falk ate alone.', 'Lúc đầu chỉ có vài người đến, và có những tối Falk ăn một mình.|Lúc đầu có khá đông người đến, nhưng có những tối Falk ăn một mình.|Người đầu tiên chỉ đến vài lần, và tối nào Falk cũng ăn một mình.', 'at first: lúc đầu · only a few: chỉ vài · some nights: có những tối.'),
  ('Every Thursday, one person teaches the others a dish from home.', 'Thứ năm hằng tuần, một người dạy những người khác nấu một món ăn quê mình.|Thứ năm hằng tuần, một người mang từ nhà đến cho những người khác một chiếc đĩa.|Thứ ba hằng tuần, một người dạy những người khác nấu một món ăn quê mình.', 'dish ở đây là món ăn, không phải cái đĩa · Thursday: thứ năm.'),
  ('Halden has a diverse population, so in one month guests can learn to make Polish soup, Indian bread and Vietnamese spring rolls.', 'Dân cư ở Halden đa dạng, nên trong một tháng khách có thể học làm súp Ba Lan, bánh mì Ấn Độ và chả giò Việt Nam.|Halden rất đông dân, nên trong một tháng khách có thể mua súp Ba Lan, bánh mì Ấn Độ và chả giò Việt Nam.|Dân cư ở Halden đa dạng, nên mỗi khách phải làm súp Ba Lan, bánh mì Ấn Độ và chả giò Việt Nam trong một tháng.', 'diverse: đa dạng, khác với đông (large) · can learn to make: có thể học làm.'),
  ('Thursday is now the busiest evening of the week.', 'Bây giờ thứ năm là buổi tối đông khách nhất trong tuần.|Bây giờ thứ năm là buổi tối vắng khách nhất trong tuần.|Bây giờ tối thứ năm đông khách hơn tuần trước.', 'the busiest: so sánh nhất của busy, đúng bài Grammar hôm nay.'),
  ('Landladies from the outskirts put notices about rooms on the wall, and many students have found accommodation there.', 'Các bà chủ nhà ở vùng ven dán thông báo cho thuê phòng lên tường, và nhiều sinh viên đã tìm được chỗ ở nhờ đó.|Các bà chủ nhà ở trung tâm dán thông báo cho thuê phòng lên tường, và nhiều sinh viên đã tìm được việc làm nhờ đó.|Các bà chủ nhà ở vùng ven để ý đến những bức tường trong phòng, và nhiều sinh viên đã tìm được chỗ ở tại đó.', 'outskirts: vùng ven · notice ở đây là danh từ: tờ thông báo · accommodation: chỗ ở.'),
  ('Some neighbours worried about noise, so the kitchen now closes at nine o’clock.', 'Một số hàng xóm lo bị ồn, nên bây giờ bếp đóng cửa lúc chín giờ.|Một số hàng xóm lo bị ồn, nên bây giờ bếp mở cửa lúc chín giờ.|Một số hàng xóm gây ồn, nên bây giờ bếp đóng cửa lúc chín giờ.', 'worry about noise: lo bị ồn · close: đóng cửa.'),
  ('Today, three other towns in the region are planning to open a kitchen like this one.', 'Hiện nay, ba thị trấn khác trong vùng đang có kế hoạch mở một bếp ăn giống như thế này.|Hiện nay, ba thị trấn khác trong vùng đã mở một bếp ăn giống như thế này.|Hiện nay, thị trấn này đang có kế hoạch mở thêm ba bếp ăn khác trong vùng.', 'are planning to: đang có kế hoạch, chưa mở · three other towns: ba thị trấn khác.')]}])

T3 = [('Lucy', 'Excuse me. Do you have five minutes? I’m from Riverton Council, and we’re doing a survey of newcomers.'), ('Tom', 'Five minutes? Sure.'),
      ('Lucy', 'Great. Can I have your surname, please?'), ('Tom', 'It’s Harlow. That’s H, A, R, L, O, W.'),
      ('Lucy', 'Thanks, Mr Harlow. And when did you move to Riverton?'), ('Tom', 'In April. No, wait. I got the keys on the last day of March, so it’s March.'),
      ('Lucy', 'OK. And why did you choose our town? Was it for work?'), ('Tom', 'Not really. I work online, so I can live anywhere. I came because my sister lives here.'),
      ('Lucy', 'That’s nice. Which area do you live in?'), ('Tom', 'On the outskirts, in Mill Lane. It’s a long way from the centre, but it’s very quiet.'),
      ('Lucy', 'And what kind of accommodation is it? A flat?'), ('Tom', 'I wanted a flat, but they were too expensive. I’m renting a room in a house. My landlady lives downstairs.'),
      ('Lucy', 'How much is your rent, if you don’t mind me asking?'), ('Tom', 'It was 75 pounds a week, but from this month it’s 80.'),
      ('Lucy', 'Thank you. Now, what do you like best about Riverton?'), ('Tom', 'That’s easy. The people! My neighbours brought me a cake on my first day.'),
      ('Lucy', 'Lovely! And do you have access to everything you need? Health care, for example?'), ('Tom', 'Yes, the health centre is close to my house. But there’s no library in my area. I’d love one.'),
      ('Lucy', 'I’ll write that down. And how do you usually travel to the centre?'), ('Tom', 'There’s a bus, but it only comes once an hour. So I usually go by bike.'),
      ('Lucy', 'One last question. From one to ten, how happy are you here?'), ('Tom', 'Ten is perfect, and nothing is perfect. Let’s say nine.'),
      ('Lucy', 'Nine! Thank you very much, Mr Harlow.')]
seg = lambda *n: [list(T3[i]) for i in n]
LIS3 = dict(t='listen', group='Extra practice', title='Extra listening – A survey for newcomers', sub='Pre: 10 words and the form · While: 10 questions · Post: 10 short parts and a dictation', boo='listen',
 say='Learn the words, think about the gaps, listen, and then go back to every part.', pre=None,
 preb=[
  {'b': 'vt', 'tag': 'Pre 1', 'title': 'Words, phrases and synonyms · 10 words', 'last': 'Synonym', 'rows': L3},
  {'b': 'set', 'tag': 'Pre 2', 'title': 'Remember the words · 10 questions', 'qs': [
   ('The town [[council]] wants to build a new park. (c…)', '<b>council</b>: hội đồng thị trấn.'),
   ('Her first name is Anna, and her ___ is Reed.', 'surname|landlady|survey', '<b>surname</b> = family name: họ.'),
   ('We live on the [[outskirts]], far from the centre. (o…)', '<b>on the outskirts</b>: ở vùng ven.'),
   ('My bedroom is on the second floor, and the kitchen is ___.', 'downstairs|once an hour|a newcomer', '<b>downstairs</b>: ở tầng dưới.'),
   ('A bus at 8.00, a bus at 9.00, a bus at 10.00: the bus comes ___.', 'once an hour|once a day|every ten minutes', '<b>once an hour</b>: mỗi tiếng một chuyến.'),
   ('You feel ill, so you go to the ___.', 'health centre|council|outskirts', '<b>health centre</b>: trung tâm y tế.'),
   ('I [[rent]] a room from Mrs Hill. I pay her every week. (r…)', '<b>rent a room</b>: thuê một phòng.'),
   ('Mrs Hill owns the house, so she is my ___.', 'landlady|newcomer|citizen', '<b>landlady</b>: bà chủ nhà cho thuê.'),
   ('He moved here last week. He is a [[newcomer]]. (n…)', '<b>newcomer</b>: người mới đến.'),
   ('“Can I ask you some questions?” The woman is doing a ___.', 'survey|dish|rent', '<b>do a survey</b>: làm khảo sát.')]},
  {'b': 'set', 'tag': 'Pre 3', 'title': 'Before you listen: what is missing? · 10 questions', 'r': '🔎 Read the form. What kind of word or number do you need for each gap?', 'qs': [
   ('Look at the whole form. What is the conversation about?', 'a survey of people who are new in town|a job in a health centre|a holiday in Riverton', 'Tên bảng: Newcomers’ survey.'),
   ('1 · Surname: Mr ___', 'a family name that the speaker spells|a first name|a street name', 'Surname là họ; người nói thường đánh vần từng chữ.'),
   ('2 · Moved here in ___', 'a month|a price|a person', 'in + tháng.'),
   ('3 · Reason: his ___ lives here', 'a singular noun for a person|a verb|a number', 'Sau his là danh từ; lives là động từ số ít.'),
   ('4 · Address: Mill ___', 'a word like Street, Road or Lane|a number|an adjective', 'Sau tên riêng là loại đường.'),
   ('5 · Home: a ___ in a house', 'a singular noun|a plural noun|an adjective', 'Sau a là danh từ số ít.'),
   ('6 · Rent: £___ a week. The speaker says two numbers. You write …', 'the number for now|the number in the past|both numbers', 'Hỏi tiền thuê hiện tại nên nghe kỹ chữ “from this month”.'),
   ('8 · His area needs a ___', 'a place in a town|a kind of weather|a person’s name', 'needs a + danh từ chỉ nơi chốn.'),
   ('9 · Usually travels to the centre by ___', 'a kind of transport|a time|a reason', 'by + phương tiện.'),
   ('10 · Happy: ___ out of 10', 'a number|a place|an adjective', 'Điểm trên thang 10.')]}],
 rub='Complete the form. Write ONE WORD OR A NUMBER for each answer. You can listen twice.',
 form='<h3>Riverton Council – Newcomers’ survey</h3><table class="form"><tbody>\n<tr><th>Surname</th><td>Mr {1}</td></tr><tr><th>Moved here in</th><td>{2}</td></tr><tr><th>Reason</th><td>his {3} lives here</td></tr><tr><th>Address</th><td>Mill {4}</td></tr>\n'
      '<tr><th>Home</th><td>a {5} in a house</td></tr><tr><th>Rent</th><td>£ {6} a week</td></tr><tr><th>Likes best</th><td>the {7}</td></tr><tr><th>His area needs</th><td>a {8}</td></tr>\n<tr><th>Travels to the centre</th><td>usually by {9}</td></tr><tr><th>Happy</th><td>{10} out of 10</td></tr></tbody></table>',
 ans=[['Harlow'], ['March'], ['sister'], ['Lane'], ['room'], ['80', 'eighty'], ['people'], ['library'], ['bike'], ['9', 'nine']],
 ex=['Đánh vần H-A-R-L-O-W.', 'Lúc đầu nói April rồi sửa lại: <b>March</b>.', 'I came because my <b>sister</b> lives here.', 'in Mill <b>Lane</b>.', 'Muốn thuê căn hộ nhưng quá đắt, nên thuê một <b>room</b>.', 'Trước là 75, từ tháng này là <b>80</b>.', 'like best = <b>the people</b>.', 'there’s no <b>library</b> in my area, I’d love one.', 'Có xe buýt nhưng ít chuyến, nên thường đi bằng <b>bike</b>.', 'Ten is perfect … Let’s say <b>nine</b>.'],
 audio=[list(x) for x in T3], post='Imagine that you are a newcomer in your town. Answer Lucy’s questions.',
 postb=[
  {'b': 'seg', 'name': 'seg', 'tag': 'Post 1', 'title': 'Listen again, part by part · 10 short parts', 'rows': [
   (seg(0, 1), 'Why does the woman stop Tom?', 'She wants to ask him some questions.|She wants to sell him a house.|She does not know the way.', 'doing a survey: làm khảo sát nên cần hỏi vài câu.'),
   (seg(4, 5), 'When did Tom get the keys?', 'at the end of March|at the beginning of April|at the end of April', 'the last day of March: ngày cuối tháng ba.'),
   (seg(6, 7), 'Why can Tom live anywhere?', 'He works online.|He has a car.|He does not work.', 'I work online, so I can live anywhere.'),
   (seg(8, 9), 'What is true about Mill Lane?', 'It is quiet and far from the centre.|It is quiet and near the centre.|It is noisy and far from the centre.', 'a long way from the centre = far; very quiet.'),
   (seg(10, 11), 'Why didn’t Tom rent a flat?', 'Flats cost too much.|There were no flats.|He wanted a big house.', 'too expensive = cost too much.'),
   (seg(12, 13), 'What happened to the rent this month?', 'It went up by £5.|It went down by £5.|It stayed the same.', 'Từ 75 lên 80: tăng 5 bảng.'),
   (seg(14, 15), 'What did the neighbours do on Tom’s first day?', 'They gave him a cake.|They helped him carry his things.|They invited him to a party.', 'brought me a cake: mang bánh sang cho.'),
   (seg(16, 17), 'What is near Tom’s house?', 'a health centre|a library|a hospital and a library', 'the health centre is close to my house; no library.'),
   (seg(18, 19), 'Why does Tom usually go by bike?', 'The bus does not come often.|The bus costs too much.|The bus is always full.', 'only comes once an hour: mỗi tiếng chỉ có một chuyến.'),
   (seg(20, 21), 'What does Tom mean?', 'He is very happy here.|He is not happy here.|He does not know the answer.', 'Chấm 9 trên 10: rất hài lòng.')]},
  {'b': 'dic', 'name': 'dic', 'tag': 'Post 2', 'title': 'Dictation · 8 sentences, 17 gaps', 'rows': [
   ('Lucy', 'We’re doing a [[survey]] of [[newcomers]].'), ('Tom', 'I got the keys on the [[last]] day of [[March]].'), ('Tom', 'I work [[online]], so I can live [[anywhere]].'), ('Tom', 'It’s a long [[way]] from the [[centre|center]], but it’s very [[quiet]].'),
   ('Tom', 'My [[landlady]] lives [[downstairs]].'), ('Tom', 'My [[neighbours|neighbors]] brought me a [[cake]] on my first day.'), ('Tom', 'There’s no [[library]] in my [[area]].'), ('Tom', 'There’s a bus, but it only comes [[once]] an [[hour]].')]}])

# ============================================================ Bài soạn theo Unit: bvn_bai/k<khóa>u*.txt
# === <Day>, rồi từng phần: --- use | gram | build | cloze | para | lex lmiss lseg ldic (nghe) | rlex rmiss rtrans (đọc) | rnew lnew (bài luyện thêm mới)
# dòng câu hỏi:  câu có [[đáp án]] :: giải thích  ·  câu có ___ :: đúng|sai|sai :: giải thích  ·  ~câu xếp từ. :: giải thích
def doc(k):
    R = {}
    for f in sorted(glob.glob(os.path.join(HERE, 'bvn_bai', f'k{k}u*.txt'))):
        d = s = None
        for l in open(f, encoding='utf-8').read().split('\n'):
            if l.startswith('=== '): d = R.setdefault(int(l[4:]), {}); s = None
            elif l.startswith('--- '):
                n, _, h = l[4:].partition(' '); assert n not in d, (f, l); s = d[n] = {'h': h, 'l': []}
            elif l.strip(): s['l'].append(l.strip())
    return R
cut = lambda l, c='|': [x.strip() for x in l.split(c)]
def qs(L):
    r = []
    for l in L:
        p = cut(l, '::'); assert len(p) == (3 if len(p) == 3 else 2), l
        assert ('[[' in p[0] or p[0][0] == '~') == (len(p) == 2), l
        r.append(tuple([p[0], '|'.join(cut(p[1])), p[2]] if len(p) == 3 else p))
    return r
def lex(S, last='Synonym'):
    W = [cut(l) for l in S['l']]; assert all(len(w) == 6 and '[[' in w[5] for w in W), [w for w in W if len(w) != 6 or '[[' not in w[5]]
    return W, [(w[5], f'<b>{w[0]}</b>: {w[3]}.') for w in W]
def bd(l):   # biểu đồ: loại | tên | nhãn,số,hình ; …   (bảng và biểu đồ đường: xem charts.py)
    if l.strip()[0] == '{': return json.loads(l)
    k, t, c = cut(l)
    D = [[int(y) if re.fullmatch(r'\d+', y) else y for y in cut(x, ',')] for x in cut(c, ';')]; assert k not in ('bar', 'pie') or sum(x[1] for x in D) == 100, t
    return dict(kind=k, title=t, data=D)
def para(S, tag):
    g = {c: [l[2:].strip() for l in S['l'] if l[0] == c] for c in 'CTSKM'}; t, mn = cut(S['h']); ck = bd(g['C'][0]) if g['C'] else None
    return dict(b='write', tag=tag, title=t, min=int(mn), chart=ck, task='<p>' + g['T'][0] + '</p>', steps=[[a, b, int(c)] for a, b, c in map(cut, g['S'])], check=g['K'], model=''.join(f'<p>{x}</p>' for x in cut(g['M'][0], ' / ')))
def voc(d):
    V = next(x for x in d['cls'] if x['t'] == 'flash')['vocab']
    return dict(t='page', boo='flash', group='Vocabulary', title='Vocabulary – Learn the words', sub=f'{len(V)} words from Day {d["day"]} · matching · quiz', say='Listen to each word and say it three times. Then do the two exercises.', blocks=[
        {'b': 'vt', 'tag': 'Words', 'title': f'Today’s {len(V)} words', 'last': 'Example', 'rows': [v[:5] for v in V]},
        {'b': 'mt', 'tag': 'Part A', 'title': f'Match the words with their meanings · {len(V)} words', 'pairs': [[v[0], v[2], v[3]] for v in V]},
        {'b': 'set', 'tag': 'Part B', 'title': 'Word partners and synonyms · %d questions' % len(d['bai']['use']['l']), 'qs': qs(d['bai']['use']['l'])}])
def gram(S):
    t, sub, say = cut(S['h']); R = [cut(l[2:]) for l in S['l'] if l.startswith('R ')]; Q = qs([l for l in S['l'] if not l.startswith('R ')])
    return dict(t='page', boo='gram', group='Grammar', title='Grammar – ' + t, sub=sub, say=say, blocks=[
        {'b': 'recap', 'tag': 'Rules', 'title': t, 'tip': 'Read the rules. Cover the examples and say your own sentence for each rule.', 'rows': [tuple(re.sub(r'\*\*(.+?)\*\*', r'\1', c) if i == 1 else c for i, c in enumerate(r)) for r in R]},
        {'b': 'set', 'tag': 'Step 1', 'title': f'Build words · {len(Q)} questions', 'qs': Q}])
def build(B):
    t, sub, say = cut(B['build']['h']); L = B['build']['l']; Q = qs([l for l in L if l[:2] != 'C ']); bl = [{'b': 'set', 'tag': 'Step 2', 'title': f'Build sentences · {len(Q)} questions', 'qs': Q}]
    bl = [{'b': 'chart', 'tag': '', 'title': '', 'chart': bd(l[2:])} for l in L if l[:2] == 'C '] + bl
    if 'cloze' in B:
        T = B['cloze']['l']; G = re.findall(r'\[\[(.+?)\]\]', ' '.join(T)); tg, ct = cut(B['cloze']['h']); ct = re.sub(r'\d+ gaps', f'{len(G)} gaps', ct)
        bl.append({'b': 'cloze', 'tag': tg, 'title': ct, 'bank': sorted(G, key=str.lower), 'text': ''.join(f'<p>{x}</p>' for x in T)})
    if 'para' in B: bl.append(para(B['para'], 'Step 3' if 'cloze' not in B else 'Your turn'))
    return dict(t='page', boo='write', group='Writing', title=t, sub=sub, say=say, blocks=bl)
def pre_(x, L, M, more):
    W, Q = lex(L); Q += qs(M['l']) if M else []
    for p in (x.get('pre') or []):
        if len(Q) >= 20: break   # mỗi bài tối đa 20 câu
        if isinstance(p[2], int): o = p[1]; Q.append((p[0], '|'.join([o[p[2]]] + [y for i, y in enumerate(o) if i != p[2]]), p[3]))
    x['pre'] = None; n = len(W)
    return [{'b': 'vt', 'tag': 'Pre 1', 'title': f'Words, phrases and synonyms · {n} words', 'last': 'Synonym', 'rows': [w[:5] for w in W]},
            {'b': 'mt', 'tag': 'Pre 2', 'title': f'Match the synonyms · {n} words', 'r': '👉 Tap a word, then tap the box next to the words with the same meaning.', 'pairs': [[w[0], w[4], w[3]] for w in W]},
            {'b': 'set', 'tag': 'Pre 3', 'title': f'Use the words{more} · {len(Q)} questions', 'qs': Q}]
def nghe(x, B):
    x['preb'] = pre_(x, B['lex'], B['lmiss'], ', then look at the gaps'); A = x['audio']; R = []
    for l in B['lseg']['l']:
        r, q, o, ex = cut(l, '::'); a, _, b = r.partition('-'); R.append(([list(A[i]) for i in range(int(a), int(b or a) + 1)], q, '|'.join(cut(o)), ex))
    D = [tuple(cut(l, '::')) for l in B['ldic']['l']]; full = re.sub(r'\W+', ' ', ' '.join(t for _, t in A)).lower()
    for w, t in D:
        c = re.sub(r'\W+', ' ', re.sub(r'\[\[(.+?)\]\]', lambda m: m[1].split('|')[0], t)).strip().lower(); assert w in {a for a, _ in A}, (x['title'], w)
        if c not in full: print('  chép chính tả khác lời bài nghe:', x['title'], '·', t)
    x['postb'] = [{'b': 'seg', 'name': 'seg', 'tag': 'Post 1', 'title': f'Listen again, part by part · {len(R)} short parts', 'rows': R}, {'b': 'dic', 'name': 'dic', 'tag': 'Post 2', 'title': 'Dictation · %d sentences, %d gaps' % (len(D), sum(t.count('[[') for _, t in D)), 'rows': D}]
    x['sub'] = f'Pre: {len(B["lex"]["l"])} words and the gaps · While: {len(x["ans"])} questions · Post: {len(R)} short parts and a dictation'
def doc_(x, B):
    x['preb'] = pre_(x, B['rlex'], B.get('rmiss'), ''); T = [tuple(['|'.join(cut(y)) if i == 1 else y for i, y in enumerate(cut(l, '::'))]) for l in B['rtrans']['l']]; plain = re.sub(r'\W+', ' ', re.sub(r'<[^>]+>', '', x['text'])).lower()
    for t in T:
        if re.sub(r'\W+', ' ', t[0]).strip().lower() not in plain: print('  câu dịch khác bài đọc:', x['title'], '·', t[0])
    x['postb'] = [{'b': 'trans', 'tag': 'Post', 'title': f'Understand every part · {len(T)} short parts', 'r': '🔎 Read each part of the passage again. Choose the correct Vietnamese translation.', 'qs': T}]
    x['sub'] = f'Pre: {len(B["rlex"]["l"])} words · While: {len(x["ans"])} questions · Post: {len(T)} short translations'
TFN = lambda F: ''.join(f'<div class="tfq"><p>{{{n}:no}} {s}</p>{{{n}:tf}}</div>' for n, s in F)
def moi_doc(S):
    L = S['l']; P = [re.sub(r'<<(\d+):(.+?)>>', r'<span class="ev" data-q="\1">\2</span>', l[2:]) for l in L if l.startswith('P ')]; A = [cut(l[2:], '::') for l in L if l.startswith('A ')]; h = next(l[2:] for l in L if l.startswith('G ')); n = ''; op = 0
    for l in L:
        if l.startswith('N '): n += ('</ul>' if op else '') + f'<p><b>{l[2:]}</b></p><ul>'; op = 1
        elif l.startswith('- '): n += f'<li>{l[2:]}</li>'
    k = len(re.findall(r'\{\d+\}', n)); F = [l[2:] for l in L if l.startswith('F ')]; assert k + len(F) == len(A), S['h']
    return dict(t='read', timer=20, group='Extra practice', title='Extra reading – ' + S['h'], boo='read', say='First learn the words, then read, and then check that you understand every part.', pre=None, ptitle=S['h'], text='\n'.join(f'<p>{p}</p>' for p in P),
        qtitle=f'Questions 1–{k}', rub='Complete the notes. Choose ONE WORD OR A NUMBER from the passage for each answer.', qs=f'<div class="notes"><h3>{h}</h3>{n}</ul></div><h3>Questions {k+1}–{len(A)}</h3><p style="margin:0 0 8px">Do the statements agree with the passage? Choose TRUE, FALSE or NOT GIVEN.</p>' + TFN(enumerate(F, k + 1)),
        ans=[cut(a[0]) for a in A], ex=[a[1] for a in A], post=next(l[2:] for l in L if l.startswith('O ')))
def moi_nghe(S):
    L = S['l']; A = [cut(l[2:], '::') for l in L if l.startswith('A ')]; h = next(l[2:] for l in L if l.startswith('G ')); t = ''.join(f'<tr><th>{a}</th><td>{b}</td></tr>' for a, b in (cut(l[2:]) for l in L if l.startswith('- ')))
    T = [[y.strip() for y in l[2:].split(':', 1)] for l in L if l.startswith('V ')]; assert len(re.findall(r'\{\d+\}', t)) == len(A), S['h']
    return dict(t='listen', group='Extra practice', title='Extra listening – ' + S['h'], boo='listen', say='Learn the words, think about the gaps, listen, and then go back to every part.', pre=None, rub='Complete the form. Write ONE WORD OR A NUMBER for each answer. You can listen twice.',
        form=f'<h3>{h}</h3><table class="form"><tbody>{t}</tbody></table>', ans=[cut(a[0]) for a in A], ex=[a[1] for a in A], audio=T, post=next(l[2:] for l in L if l.startswith('O ')))

# Bài đề thi của từng Day: lấy trong kho Reading Cambridge và kho Listening trên web, gần chủ đề Unit nhất
DE = {1: {1: ('L', 'Changes in Barford', 'listening-dang-3/bai-1'), 2: ('L', 'Hostel accommodation in Darwin', 'listening-dang-2/bai-7'), 3: ('R', 'Better cities', 'reading/bai-30'), 4: ('L', 'Apartments', 'listening-dang-2/bai-9'), 5: ('L', 'Cities built by the sea', 'listening-dang-4/bai-1'), 6: ('L', 'Free activities in Burnham', 'listening-dang-3/bai-3'),
          7: ('R', 'The importance of children’s play', 'cambridge/c14t1p1'), 8: ('L', 'Adventure holiday', 'listening-dang-2/bai-28'), 9: ('R', 'Alexander Henderson', 'cambridge/c14t2p1'), 10: ('R', 'Henry Moore', 'cambridge/c15t3p1'), 11: ('L', 'An inspiring person', 'listening-dang-5/bai-6'), 12: ('R', 'Research using twins', 'cambridge/c11t4p1'),
          13: ('L', 'A volunteer club', 'listening-dang-2/bai-23'), 14: ('L', 'Health club customer research', 'listening-dang-2/bai-3'), 15: ('R', 'Life expectancy', 'reading/bai-1'),
          16: ('L', 'City transport lost property enquiry', 'listening-dang-2/bai-5'), 17: ('R', 'The development of the London underground railway', 'cambridge/c17t1p1'), 18: ('L', 'City bike-sharing schemes', 'listening-dang-5/bai-3'), 19: ('R', 'Cutty Sark: the fastest sailing ship of all time', 'cambridge/c13t4p1'), 20: ('L', 'A boat trip', 'listening-dang-3/bai-13'), 21: ('R', 'The growth of bike-sharing schemes around the world', 'cambridge/c14t1p2'),
          22: ('R', 'The history of glass', 'cambridge/c12t8p1'), 23: ('L', 'Air conditioning', 'listening-dang-4/bai-11'), 24: ('L', 'The history of the pencil', 'listening-dang-2/bai-21'), 25: ('L', 'Start-ups', 'listening-dang-2/bai-32'), 26: ('R', 'The story of silk', 'cambridge/c11t3p1'), 27: ('R', 'The Desolenator: producing clean water', 'cambridge/c15t3p2'),
          28: ('L', 'Boat trip round Tasmania', 'listening-dang-5/bai-4'), 29: ('L', 'Wind power', 'listening-dang-2/bai-18'), 30: ('R', 'Driverless cars', 'cambridge/c15t1p2')},
      2: {1: ('R', 'Wildlife', 'reading/bai-15'),
          2: ('L', 'Whale migration', 'listening-dang-2/bai-25'),
          3: ('R', 'Chimp sign language', 'reading/bai-9'),
          4: ('R', 'Flying tortoises', 'cambridge/c12t7p1'),
          5: ('L', 'A zoo', 'listening-dang-4/bai-9'),
          6: ('R', 'Bats to the rescue', 'cambridge/c17t4p1'),
          7: ('R', 'Oxytocin', 'cambridge/c13t2p2'),
          8: ('L', 'Mindfulness', 'listening-dang-2/bai-24'),
          9: ('R', 'Why being bored is stimulating – and useful, too', 'cambridge/c13t1p2'),
          10: ('L', 'A study skills tutorial', 'listening-dang-2/bai-20'),
          11: ('R', 'The secret of staying young', 'cambridge/c14t4p1'),
          12: ('R', 'Why we need to protect polar bears', 'cambridge/c16t1p1'),
          13: ('L', 'Animal park job enquiry', 'listening-dang-2/bai-11'),
          14: ('R', 'Saying thanks', 'reading/bai-48'),
          15: ('L', 'Sumatran Orangutan', 'listening-dang-2/bai-30'),
          16: ('R', 'Changes in reading habits', 'cambridge/c16t4p2'),
          17: ('R', 'Gifted children and learning', 'cambridge/c10t2p2'),
          18: ('R', 'Language’s information rate', 'reading/bai-8'),
          19: ('R', 'Silbo Gomero – the whistle ‘language’ of the Canary Islands', 'cambridge/c15t4p2'),
          20: ('L', 'Children’s literature', 'listening-dang-4/bai-5'),
          21: ('R', 'The Dead Sea Scrolls', 'cambridge/c17t2p1'),
          22: ('R', 'Ecotourism', 'reading/bai-28'),
          23: ('R', 'What destroyed the civilisation of Easter Island?', 'cambridge/c11t2p2'),
          24: ('R', 'The Lost City', 'cambridge/c12t6p2'),
          25: ('R', 'Case Study: Tourism New Zealand website', 'cambridge/c13t1p1'),
          26: ('L', 'Angkor Wat', 'listening-dang-2/bai-17'),
          27: ('R', 'The White Horse of Uffington', 'cambridge/c16t2p1'),
          28: ('R', 'The Context, Meaning and Scope of Tourism', 'cambridge/c10t3p1'),
          29: ('L', 'Silver Tulip Hotel', 'listening-dang-2/bai-1'),
          30: ('L', 'An ancient castle', 'listening-dang-5/bai-7')},
      3: {1: ('L', 'Working in agriculture and horticulture', 'listening-dang-5/bai-2'),
          2: ('R', 'An ancient turtle', 'reading/bai-2'),
          3: ('R', 'Blue whales', 'reading/bai-4'),
          4: ('L', 'Electricity account', 'listening-dang-2/bai-26'),
          5: ('R', 'Raising the Mary Rose', 'cambridge/c11t2p1'),
          6: ('R', 'Shipwreck', 'reading/bai-10'),
          7: ('L', 'Thorndyke’s Builders', 'listening-dang-2/bai-4'),
          8: ('R', 'Back to the future of skyscraper design', 'cambridge/c14t2p2'),
          9: ('R', 'Could urban engineers learn from dance?', 'cambridge/c15t2p1'),
          10: ('L', 'A cleaning service', 'listening-dang-2/bai-19'),
          11: ('R', 'Crop-growing skyscrapers', 'cambridge/c11t1p1'),
          12: ('R', 'Stepwells', 'cambridge/c10t1p1'),
          13: ('L', 'A local park', 'listening-dang-3/bai-15'),
          14: ('L', 'Hiring a public room', 'listening-dang-2/bai-6'),
          15: ('L', 'Booking a hotel room for an event', 'listening-dang-4/bai-4'),
          16: ('L', 'The decline of the Irish language', 'listening-dang-2/bai-22'),
          17: ('L', 'A part-time job', 'listening-dang-2/bai-31'),
          18: ('L', 'Linguistic studies', 'listening-dang-3/bai-17'),
          19: ('R', 'Language extinction', 'reading/bai-22'),
          20: ('L', 'Scandinavian Studies', 'listening-dang-6/bai-4'),
          21: ('R', 'Great Migrations', 'cambridge/c11t3p2'),
          22: ('L', 'A cookery course', 'listening-dang-2/bai-14'),
          23: ('R', 'Saving the soil', 'cambridge/c13t4p2'),
          24: ('R', 'Mental health', 'reading/bai-31'),
          25: ('R', 'The Intersection of Health Sciences and Geography', 'cambridge/c12t7p2'),
          26: ('R', 'Aspirin', 'reading/bai-5'),
          27: ('R', 'Thinking hard', 'reading/bai-16'),
          28: ('L', 'The benefits of playing video games', 'listening-dang-3/bai-5'),
          29: ('R', 'The concept of intelligence', 'cambridge/c14t3p1'),
          30: ('R', 'Nutmeg – a valuable spice', 'cambridge/c15t1p1')}}
# Day đã giao cho lớp trước 01/01/2027: giữ số bài cũ (điểm lưu theo đường dẫn), bài mới lấy số tiếp theo
GIU = {(1, 1), (1, 2)}
no = lambda x, n: x.get('no', n)   # số thư mục bai-N của một bài

def apply(DAYS, k):
    R = doc(k)
    for d in DAYS:
        n = d['day']
        if n not in R: continue
        B = d['bai'] = R[n]; H = d['hw']; d['bv'] = 1
        if (k, n) in GIU:
            for i, x in enumerate(H, 1): x['no'] = i
        g = lambda f: [x for x in H if f(x)]; tt = lambda x: x.get('title') or ''
        game = g(lambda x: x['t'] == 'match'); lis = g(lambda x: x['t'] == 'listen'); red = g(lambda x: x['t'] == 'read'); rev = g(lambda x: x['t'] == 'review'); dic = g(lambda x: x['t'] == 'dict')
        wri = g(lambda x: x['t'] == 'page' and 'Writing' in tt(x)); con = [x for x in H if x['t'] == 'page' and x not in wri]
        for x in con:
            if tt(x).startswith('Vocabulary review'):
                x.update(title=tt(x).replace('Vocabulary review', 'Use the words'), group='Vocabulary')
        gr = []
        if (k, n) == (1, 3):   # Day 3: trang Grammar và hai bài luyện thêm viết trong file này
            use = con[0]; rv = next(b for b in use['blocks'] if b['title'].startswith('Grammar review')); use['blocks'].remove(rv); use['blocks'][1]['tag'] = 'Part B'; rv['tag'] = 'Review'
            GRA3['blocks'][1].update(tag='Step 1', title='Build words · 12 questions'); GRA3['blocks'].append(rv); gr = [GRA3]
        if 'gram' in B: gr.append(gram(B['gram']))
        if 'build' in B: gr.append(build(B))
        nha = ([VOC3] if (k, n) == (1, 3) else [voc(d)] if 'use' in B else []) + con + gr + wri + dic + rev + ([d['on']] if 'on' in d and d['on'] not in rev else []) + (game if (k, n) in GIU else [])
        if (k, n) == (1, 3): lis, red = [LIS3], [RED3]
        if 'lnew' in B: lis.append(moi_nghe(B['lnew']))
        if 'rnew' in B: red.append(moi_doc(B['rnew']))
        if 'lex' in B: nghe(lis[-1], B)
        if 'rlex' in B: doc_(red[-1], B)
        d['hw'] = H = nha + lis + red; m = max([x.get('no', 0) for x in H])
        for i, x in enumerate(H, 1):
            if (k, n) in GIU and 'no' not in x: m += 1; x['no'] = m
            elif (k, n) not in GIU: x['no'] = i
        d['them'] = lis + red; assert d['them'], n
        kd, t, u = DE[k][n]; d['extra'] = [(c, x['title'].split(' – ', 1)[1], f'bai-{x["no"]}/') for c, L in (('L', lis), ('R', red)) for x in L] + [(kd, t, f'../ielts-{u}/')]

# ------------------------------------------------------------ khối mới (web)
def vt(b, ctx, voice):
    r = ''
    for w, p, d, v, s in b['rows']:
        f = voice(ctx, w); ip = IPA.get(w, ''); ip = ip if isinstance(ip, str) else next((b for a, b in ip if a and a in v), ip[-1][1])
        r += f'<tr><td><button type="button" class="vp" data-play="{f}" aria-label="Listen: {e(w)}">🔊</button></td><th>{e(w)}<small>{e(p)}{" · " + ip if ip else ""}</small></th><td>{e(d)}<em lang="vi">{e(v)}</em></td><td data-l="{e(b["last"])}">{e(s)}</td></tr>'
    return rub('🔊 Tap to listen. Say each word three times.') + f'<table class="vtb"><thead><tr><th></th><th>Word</th><th>Meaning</th><th>{e(b["last"])}</th></tr></thead><tbody>{r}</tbody></table>', ''
def mt(b, i):
    P = list(b['pairs']); random.Random(i + P[0][0]).shuffle(P)
    rows = ''.join(f'<div class="mrow"><span class="slot" data-a="{e(w)}"><span class="gno">{j}</span></span><div class="def">{e(d)}</div><div class="fb" hidden style="grid-column:1/-1"><span class="k">{j}. {e(w)}</span> = {e(d)} (<i>{e(v)}</i>)</div></div>' for j, (w, d, v) in enumerate(P, 1))
    return rub(b.get('r', '👉 Tap a word, then tap the box next to its meaning.')) + f'<div class="wbank" id="{i}b"><span class="lbl">🧩 Word bank: {len(P)} words</span></div><div class="mlist" id="{i}">{rows}</div><div id="{i}f"></div>', f'I45.bank("{i}",{J(sorted((p[0] for p in P), key=str.lower))});\n'
def mc(q, o, x):
    o = o.split('|'); r = o[0]; random.Random(q + r).shuffle(o); return {'q': q, 'opts': o, 'a': o.index(r), 'ex': x}
def trans(b, i):
    assert 10 <= len(b['qs']) <= 20
    return rub(b['r']) + f'<div class="qs trq" id="{i}"></div><div id="{i}f"></div>', f'/*vi*/I45.set("{i}",{J([mc(f"<span class=src>{e(q)}</span>", o, x) for q, o, x in b["qs"]])});/*vi*/\n'
def segb(b, i):
    Q = [mc(q, o, x) for _, q, o, x in b['rows']]
    for j, q in enumerate(Q, 1): q['q'] = f'<button type="button" class="vp sgp" data-play="audio/{b["name"]}{j:02d}.mp3">🔊 Part {j}</button> {e(q["q"])}'
    return rub('🎧 Listen to one short part, then choose A, B or C. You can listen again.') + f'<div class="qs" id="{i}"></div><div id="{i}f"></div>', f'I45.set("{i}",{J(Q)});\n'
def dic(b, i, gap):
    r = ''.join(f'<div class="q dq"><div class="qt"><span class="qn">{j}</span><div><button type="button" class="vp" data-play="audio/{b["name"]}{j:02d}.mp3" aria-label="Listen to sentence {j}">🔊</button> {gap(e(s, quote=False))}</div></div></div>' for j, (_, s) in enumerate(b['rows'], 1))
    x = f'<div class="exs" id="{i}x" hidden>' + ''.join(f'<p><b>{j}.</b> {re.sub(chr(92)+"[" + chr(92) + "[(.+?)" + chr(92) + "]" + chr(92) + "]", lambda m: "<b>" + m[1].split("|")[0] + "</b>", e(s, quote=False))}</p>' for j, (_, s) in enumerate(b['rows'], 1)) + '</div>'
    return rub('✍️ Listen to each sentence and write the missing words. You can listen again.') + f'<div class="qs" id="{i}">{r}</div><div id="{i}f"></div>{x}', f'I45.gaps("{i}",{{onStage:s=>document.getElementById("{i}x").hidden=s!=="final"}});\n'
def clips(x):
    """các đoạn tiếng của phần Post: (tên file, lời thoại)"""
    for b in x.get('postb') or []:
        if b['b'] == 'seg': yield from ((f'{b["name"]}{j:02d}', r[0]) for j, r in enumerate(b['rows'], 1))
        if b['b'] == 'dic': yield from ((f'{b["name"]}{j:02d}', [[w, re.sub(r'\[\[(.+?)\]\]', lambda m: m[1].split('|')[0], s)]]) for j, (w, s) in enumerate(b['rows'], 1))
