"""Writing Task 1 dạng bản đồ (Đợt 3): cả khóa chưa có dạng này.
Day 58 (trên lớp, 15 phút): 3 công thức mới với bản đồ thị trấn Ashby, đánh số tiếp theo công thức của Unit 10.
Day 59 (trên lớp, 20 phút): viết bài đủ 150 chữ về chính hai bản đồ đó.
Day 65 (về nhà): bản đồ mới (làng Port Selby), 10 câu và một bài đủ.
add(DAYS) chạy trước bank.add để công thức mới vào Formula bank; mins(DAYS) chạy sau bank.add để mỗi buổi vẫn đủ 90 phút.
Để có chỗ: Day 58 chuyển trò Modals and adjectives sang bài về nhà (phần Bonus của Unit 10 – Test);
Day 59 chuyển phần «Repair this report» sang bài Writing về nhà, là phần tự chọn. Giải thích đáp án bằng tiếng Việt."""
import plans

ASHBY = {'kind': 'maps', 'title': 'The town of Ashby in 1995 and 2020', 'maps': [(1995, plans.ashby(1995)), (2020, plans.ashby(2020))]}
SELBY = {'kind': 'maps', 'title': 'The village of Port Selby in 1990 and 2020', 'maps': [(1990, plans.port_selby(1990)), (2020, plans.port_selby(2020))]}
TASK = '<p>The maps below show the {} in {} and in {}.</p><p>Summarise the information by selecting and reporting the main features, and make comparisons where relevant.</p><p>Write at least 150 words.</p>'

D58 = {'t': 'page', 'boo': 'report', 'group': 'Writing Task 1', 'title': 'Writing Task 1 – Maps: what changed?', 'sub': 'Three new formulas · Ashby in 1995 and 2020',
       'say': 'A new kind of Task 1! Two maps of the same town. Where is it, and what happened to it?',
       'blocks': [{'b': 'drill', 'chart': ASHBY, 'items': [
  ('Introduction and overview for maps', 'The two maps show how … changed between … and … · Overall, … became more …, while … remained unchanged.',
   '**The two maps show how** the town of Ashby **changed between** 1995 **and** 2020. **Overall,** the town **became more** modern, **while** the river and the roads **remained unchanged**.',
   'No numbers and no opinions · find the biggest change, and find what stayed the same', [
    ('The two maps [[show|illustrate]] how the town of Ashby changed. (show)', 'Hai bản đồ là số nhiều: show, không thêm s.'),
    ('… how the town changed ___ 1995 and 2020.', 'between|from|during', 'between … and ….'),
    ('Which is the best introduction?', 'The two maps show how Ashby changed between 1995 and 2020.|There is a factory in the south-east.|I think that Ashby is a nice town.', 'Mở bài nói bản đồ cho biết điều gì, chưa tả chi tiết và không nêu ý kiến.'),
    ('Overall, the town [[became]] more modern. (become)', 'Quá khứ của become là became.'),
    ('What do you write in the overview of a map report?', 'the biggest changes, and what stayed the same|every building on the map|the number of houses', 'Overview: thay đổi lớn nhất và phần giữ nguyên.'),
    ('The river and the bridge remained ___.', 'unchanged|unchanging|no change', 'remain unchanged: giữ nguyên.'),
    ('Overall, there were more buildings and [[less]] open land in 2020. (little)', 'land không đếm được nên dùng less.'),
    ('Which tense do you need for changes between 1995 and 2020?', 'past simple|present simple|future', 'Cả hai năm đều đã qua.'),
    ('The town became more modern, [[while]] the two main roads remained unchanged.', 'while nối hai ý trái ngược trong overview.'),
    ('~Overall, the town became much more modern.', 'Overall, + chủ ngữ + became + more + tính từ.')]),
  ('Say where it is', 'in the north-west of the town · to the north of … · next to … · on the site of …',
   'The farmland **in the north-west of** the town … · The school is **to the north of** Main Street. · A shopping centre was built **on the site of** the factory.',
   'Use the compass on the map: north-west, north-east, south-west, south-east', [
    ('In 1995, the farmland was in the ___ of the town.', 'north-west|north-east|south-west', 'Phía trên bên trái bản đồ là tây bắc.'),
    ('The factory was in the south-[[east]] of the town.', 'Phía dưới bên phải là đông nam.'),
    ('The school is [[to]] the north of Main Street.', 'to the north of + nơi chốn.'),
    ('The river is in the ___ of the town.', 'north|south|west', 'Con sông nằm ở phía trên bản đồ, tức là phía bắc.'),
    ('In 1995, the trees were ___ the market.', 'next to|opposite to|between', 'next to: bên cạnh.'),
    ('The market was to the [[west]] of Bridge Road.', 'Bên trái đường Bridge Road là phía tây.'),
    ('In 2020, the shopping centre stood on the [[site]] of the old factory.', 'on the site of: trên nền đất cũ của.'),
    ('Bridge Road ___ from north to south.', 'runs|walks|stays', 'A road runs from … to ….'),
    ('The houses in the north-east are [[next]] to the school.', 'next to.'),
    ('~The library is in the south-west of the town.', 'in the + hướng + of the town.')]),
  ('Say what happened', 'was / were + V3: built · demolished · replaced by · converted into · extended · cut down',
   'The factory **was demolished**, and a shopping centre **was built** on the site. · The market **was converted into** a library.',
   'We do not know who did it, so we use the passive · demolish = knock down', [
    ('The factory was ___.', 'demolished|demolish|demolishing', 'Bị động: was + V3.'),
    ('A shopping centre was [[built]] on the site. (build)', 'V3 của build là built.'),
    ('The farmland was replaced ___ new houses.', 'by|with by|of', 'be replaced by.'),
    ('The market was converted [[into]] a library.', 'be converted into: được chuyển thành.'),
    ('The school was ___, so it was about twice as large in 2020.', 'extended|expended|extensive', 'extend: mở rộng.'),
    ('The trees [[were]] cut down. (be)', 'trees là số nhiều nên dùng were.'),
    ('“demolished” = “knocked ___”', 'down|off|out', 'knock down = demolish.'),
    ('A car park was constructed in [[place]] of the trees.', 'in place of: thay cho.'),
    ('Which sentence is correct?', 'The houses in the north-east did not change.|The houses in the north-east did not changed.|The houses in the north-east was not change.', 'did not + động từ nguyên mẫu.'),
    ('~The market was converted into a library.', 'was converted into + danh từ.')])]}]}

D59 = {'t': 'page', 'boo': 'report', 'group': 'Writing Task 1', 'title': 'Writing Task 1 – A full map report', 'sub': 'Ashby in 1995 and 2020 · 20 minutes · at least 150 words',
       'say': 'On Day 58, you learned three formulas for maps. Today, you write the whole report in twenty minutes.',
       'blocks': [{'b': 'timer', 'mins': 20},
  {'b': 'write', 'tag': 'Test', 'title': 'Your report', 'min': 150, 'chart': ASHBY, 'task': TASK.format('town of Ashby', 1995, 2020),
   'steps': [['Introduction', '**The two maps show how** … **changed between** … **and** …', 20], ['Overview', '**Overall,** … **became more** … **, while** … **remained unchanged.**', 30],
             ['Body 1: north of Main Street', '**To the north of** … · **In the north-west,** … **was replaced by** … · … **was extended**', 50],
             ['Body 2: south of Main Street', '**To the south of** … · … **was demolished, and** … **was built on the site** · … **was converted into** …', 50]],
   'check': ['4 paragraphs and at least 150 words', 'An overview with the biggest change and with what stayed the same', 'Past simple passive: was / were + V3', 'I say where every place is: north-west, next to, to the south of'],
   'model': '<p>The two maps show how the town of Ashby changed between 1995 and 2020.</p>'
            '<p>Overall, the town became much more modern in this period. Houses, shops and a car park were built on open land and on the site of the old factory, while the river, the bridge and the two main roads remained unchanged.</p>'
            '<p>To the north of Main Street, the farmland in the north-west was replaced by a large number of new houses. The school in the north-east, which was quite small in 1995, was extended, so that it was about twice as large in 2020. The houses next to it did not change.</p>'
            '<p>To the south of Main Street, the biggest change was in the south-east, where the factory was demolished and a shopping centre was built on the site. In the south-west, the market was converted into a library. The trees to the west of it were cut down, and a car park was constructed in their place.</p>'}]}

H65 = {'t': 'page', 'boo': 'write', 'group': 'Writing', 'title': 'Writing – Port Selby (map report)', 'sub': 'The map formulas of Unit 10 · 10 questions and a full report · 20 minutes',
       'say': 'Two maps of a village by the sea. Remember: where is it, and what happened to it?',
       'blocks': [
  {'b': 'set', 'tag': 'Step 1', 'title': 'Read the maps · 10 questions', 'chart': SELBY, 'r': '🗺️ Look at the two maps and answer.', 'qs': [
    ('The two maps show how the village of Port Selby changed ___ 1990 and 2020.', 'between|from|since', 'between … and ….'),
    ('In 1990, there were [[fields]] in the north-west of the village.', 'Xem bản đồ 1990: phía tây bắc là fields.'),
    ('The fields were replaced ___ a hotel and a car park.', 'by|with by|into', 'be replaced by.'),
    ('The fish market was converted [[into]] restaurants.', 'be converted into: được chuyển thành.'),
    ('The pier was ___, so it was about twice as long in 2020.', 'extended|demolished|converted', 'extend: kéo dài, mở rộng.'),
    ('A footpath was [[built|constructed|added|made]] along the beach. (build)', 'Bị động: was built.'),
    ('The lighthouse is in the south-___ of the village.', 'east|west|north', 'Phía dưới bên phải bản đồ là đông nam.'),
    ('The cottages and the lighthouse remained [[unchanged]].', 'remain unchanged: giữ nguyên.'),
    ('Which sentence is a good overview?', 'Overall, the village became a place for tourists, while the cottages and the lighthouse remained unchanged.|Overall, the fish market was in the north-east.|Overall, I like the new hotel.', 'Overview: thay đổi lớn nhất và phần giữ nguyên, không nêu ý kiến.'),
    ('~The hotel is to the north of Sea Road.', 'to the north of + nơi chốn.')]},
  {'b': 'timer', 'mins': 20},
  {'b': 'write', 'tag': 'Step 2', 'title': 'Your report', 'min': 150, 'chart': SELBY, 'task': TASK.format('village of Port Selby', 1990, 2020),
   'steps': [['Introduction', '**The two maps show how** … **changed between** … **and** …', 20], ['Overview', '**Overall,** … **became** … **, while** … **remained unchanged.**', 30],
             ['Body 1: north of Sea Road', '**In the north-west,** … **were replaced by** … · … **was converted into** …', 50], ['Body 2: the coast', '**To the south of** … · … **was extended** · … **was built along** …', 50]],
   'check': ['4 paragraphs and at least 150 words', 'An overview with the biggest change and with what stayed the same', 'Past simple passive: was / were + V3', 'I say where every place is: north-west, next to, to the south of'],
   'model': '<p>The two maps show how the village of Port Selby changed between 1990 and 2020.</p>'
            '<p>Overall, the village became a place for tourists in this period. A hotel, a car park and restaurants appeared, while the cottages, the lighthouse and the two roads remained unchanged.</p>'
            '<p>To the north of Sea Road, the biggest change was in the north-west. In 1990, there were only fields in this part of the village. By 2020, they had been replaced by a large hotel and a car park next to it. On the other side of Hill Road, the fish market was converted into restaurants. The cottages to the north of it did not change.</p>'
            '<p>To the south of Sea Road, the pier in the south-west was extended, so that it was about twice as long in 2020. In addition, a footpath was built along the beach, from the pier to the lighthouse in the south-east. The lighthouse itself was still there in 2020.</p>'}]}

MINS = {58: [6, 4, 15, 7, 42, 16]}   # phút của Day 59 nằm trong bank.BANK

def add(DAYS):
    for d in DAYS:
        n = d['day']
        if n == 58:
            c = next(i for i, x in enumerate(d['cls']) if x['t'] == 'page' and 'challenge' in x['title']); x = d['cls'][c]
            game = next(b for b in x['blocks'] if b.get('title', '').startswith('Modals and adjectives')); x['blocks'] = [b for b in x['blocks'] if b is not game]
            x['sub'] = 'Essay patterns of Unit 10 · 1 game'
            t = next(p for p in d['hw'] if p.get('title', '').endswith('– Test')); t['blocks'] = t['blocks'] + [dict(game, tag='Bonus', title='Bonus game: ' + game['title'][0].lower() + game['title'][1:])]; t['sub'] += ' · bonus game'
            d['cls'] = d['cls'][:c] + [D58] + d['cls'][c:]
        if n == 59:
            c = next(i for i, x in enumerate(d['cls']) if x.get('title', '').startswith('Writing – The repair shop')); x = d['cls'][c]
            rep = next(b for b in x['blocks'] if b['b'] == 'write'); x['blocks'] = [b for b in x['blocks'] if b is not rep]
            h = next(p for p in d['hw'] if p['t'] == 'page' and p['title'].startswith('Writing –')); h['blocks'] = h['blocks'] + [dict(rep, tag='Extra', title='Your choice: repair this report')]; h['sub'] += ' · extra: repair a report'
            d['cls'] = d['cls'][:c + 1] + [D59] + d['cls'][c + 1:]
        if n == 65:
            k = next(i for i, x in enumerate(d['hw']) if x['t'] == 'page' and x['title'].startswith('Writing –'))
            d['hw'] = d['hw'][:k + 1] + [H65] + d['hw'][k + 1:]

def mins(DAYS):
    for d in DAYS:
        if d['day'] in MINS: d['mins'] = MINS[d['day']]
