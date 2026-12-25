# IELTS 4.0–5.0 · Unit 1 Great places to be (Day 1–5)
# Khung theo Complete IELTS 4–5 (SB trang 8–15, WB trang 6–11); bài đọc, bài nghe, số liệu và câu hỏi do Peekaboo soạn mới.
# vocab: [từ, loại từ, định nghĩa Anh, nghĩa Việt, ví dụ, nhóm] · mcq: [câu, [lựa chọn], đáp án, giải thích] · gap: [câu có [[đáp án|cách viết khác]], giải thích]

V = {
 'lifestyle': ['lifestyle', 'noun', 'the way a person or a group of people lives', 'lối sống', 'People in my town have a relaxed lifestyle.', 'People'],
 'reputation': ['reputation', 'noun', 'the opinion that people have about someone or something', 'danh tiếng', 'The city has a good reputation for its food.', 'Place'],
 'crime rate': ['crime rate', 'noun', 'how much crime there is in a place', 'tỉ lệ tội phạm', 'The crime rate is very low here, so I feel safe.', 'Place'],
 'outskirts': ['outskirts', 'noun', 'the parts of a city that are far from the centre', 'vùng ngoại ô, vùng ven', 'We live on the outskirts of the city.', 'Place'],
 'locals': ['locals', 'noun', 'the people who live in a particular place', 'người dân địa phương', 'The locals are friendly and helpful.', 'People'],
 'lively': ['lively', 'adjective', 'full of energy and interesting things to do', 'sôi động, nhộn nhịp', 'The night market is very lively.', 'Describe'],
 'crowded': ['crowded', 'adjective', 'full of people', 'đông đúc', 'The buses are crowded in the morning.', 'Describe'],
 'industrial': ['industrial', 'adjective', 'having a lot of factories', 'thuộc công nghiệp', 'My uncle works in an industrial area.', 'Describe'],
 'historic': ['historic', 'adjective', 'old and important in history', 'có tính lịch sử', 'Visitors love the historic buildings in Hoi An.', 'Describe'],
 'scenery': ['scenery', 'noun', 'the beautiful things you see around you in the countryside', 'phong cảnh', 'The mountain scenery is beautiful.', 'Place'],
 'spectacular': ['spectacular', 'adjective', 'very exciting or beautiful to look at', 'hùng vĩ, ngoạn mục', 'There is a spectacular view from the bridge.', 'Describe'],
 'public transport': ['public transport', 'noun', 'buses, trains and other vehicles that everyone can use', 'phương tiện công cộng', 'Public transport is cheap in this city.', 'Place'],
 'newcomer': ['newcomer', 'noun', 'a person who has just arrived in a place', 'người mới đến', 'The neighbours always welcome newcomers.', 'People'],
 'stranger': ['stranger', 'noun', 'a person you do not know', 'người lạ', 'A stranger helped me find the station.', 'People'],
 'relaxed': ['relaxed', 'adjective', 'calm and not worried', 'thoải mái, thư thả', 'Life in the village is slow and relaxed.', 'Describe'],
 'in a hurry': ['in a hurry', 'phrase', 'wanting to do something quickly because you have little time', 'đang vội', 'People in big cities are often in a hurry.', 'People'],
 'accommodation': ['accommodation', 'noun', 'a place where you live or stay', 'chỗ ở', 'We are looking for cheap accommodation near the beach.', 'Home'],
 'fully equipped': ['fully equipped', 'phrase', 'having all the things that you need', 'đầy đủ tiện nghi', 'The flat has a fully equipped kitchen.', 'Home'],
 'available': ['available', 'adjective', 'free for you to use or buy', 'còn trống, có sẵn', 'Is the apartment available in July?', 'Home'],
 'parking space': ['parking space', 'noun', 'a place where you can leave your car', 'chỗ đậu xe', 'There is a parking space behind the building.', 'Home'],
 'citizen': ['citizen', 'noun', 'a person who belongs to a particular country or city', 'công dân', 'The citizens of this island live long lives.', 'People'],
 'have access to': ['have access to', 'phrase', 'to be able to use or get something', 'được tiếp cận, được dùng', 'All children have access to free education.', 'Life'],
 'health care': ['health care', 'noun', 'the work of keeping people healthy, for example by doctors', 'chăm sóc sức khỏe', 'Good health care helps people live longer.', 'Life'],
 'diverse': ['diverse', 'adjective', 'including many different types', 'đa dạng', 'The city has a diverse population.', 'Describe'],
 'income': ['income', 'noun', 'the money that a person earns', 'thu nhập', 'Families with a low income pay less for the bus.', 'Life'],
 'survey': ['survey', 'noun', 'a set of questions that you ask many people', 'cuộc khảo sát', 'The survey asks people about their free time.', 'Life'],
 'landlady': ['landlady', 'noun', 'a woman who rents a room or house to people', 'bà chủ nhà cho thuê', 'My landlady lives on the ground floor.', 'Home'],
 'rent': ['rent', 'noun', 'the money you pay to live in a room or house', 'tiền thuê nhà', 'The rent includes water and electricity.', 'Home'],
 'cost of living': ['cost of living', 'noun', 'the money you need for food, a home and other basic things', 'chi phí sinh hoạt', 'The cost of living is high in the capital.', 'Life'],
 'affordable': ['affordable', 'adjective', 'not too expensive for most people', 'giá phải chăng', 'Students need affordable rooms.', 'Describe'],
 'climate': ['climate', 'noun', 'the usual weather in a place', 'khí hậu', 'Da Lat has a cool climate.', 'Place'],
 'campus': ['campus', 'noun', 'the land and buildings of a university', 'khuôn viên trường đại học', 'The library is in the centre of the campus.', 'Place'],
 'cultural': ['cultural', 'adjective', 'connected with art, music and traditions', 'thuộc văn hóa', 'The city has many cultural events.', 'Describe'],
 'neighbourhood': ['neighbourhood', 'noun', 'the area of a town where you live', 'khu phố, khu dân cư', 'My neighbourhood is quiet and clean.', 'Place'],
 'questionnaire': ['questionnaire', 'noun', 'a list of questions on paper or online that many people answer', 'bảng câu hỏi', 'Please fill in this short questionnaire.', 'Life'],
 'satisfied': ['satisfied', 'adjective', 'pleased because you have what you want', 'hài lòng', 'Most residents are satisfied with the parks.', 'Describe'],
}
def vv(*ws): return [V[w] for w in ws]

PIE1 = dict(kind='pie', title='Main reasons why tourists come to Sandy Bay', data=[['Beaches', 45, '🏖️'], ['Local food', 25, '🍜'], ['Festivals', 18, '🎉'], ['Shopping', 12, '🛍️']])
PIE2 = dict(kind='pie', title='Types of homes people live in, Greenhill', data=[['Apartments', 48, '🏢'], ['Terraced houses', 27, '🏘️'], ['Detached houses', 16, '🏡'], ['Student rooms', 9, '🎒']])
BAR1 = dict(kind='bar', title='Favourite activity of visitors to Port Marina', data=[['Swimming', 38, '🏊'], ['Eating out', 24, '🍽️'], ['Shopping', 18, '🛍️'], ['Visiting museums', 12, '🏛️'], ['Cycling', 8, '🚲']])
BAR2 = dict(kind='bar', title='Where residents of Riverton do most of their shopping', data=[['Supermarkets', 42, '🛒'], ['Local markets', 26, '🧺'], ['Online shops', 17, '💻'], ['Shopping centres', 11, '🏬'], ['Corner shops', 4, '🏪']])
HP1 = dict(kind='pie', title='Favourite places of young people in Maple Town', data=[['Cafés', 40, '☕'], ['Parks', 30, '🌳'], ['Cinemas', 20, '🎬'], ['Libraries', 10, '📚']])
HP2 = dict(kind='pie', title='Where visitors to Hilltop stay', data=[['Hotels', 52, '🏨'], ['Holiday apartments', 22, '🏢'], ['Campsites', 15, '⛺'], ["Friends’ homes", 11, '🏠']])
HB1 = dict(kind='bar', title='Main reason why people move to Brookfield', data=[['Jobs', 36, '💼'], ['Cheaper homes', 28, '🏠'], ['Good schools', 19, '🏫'], ['Beautiful scenery', 10, '🌄'], ['Family', 7, '👪']])
HB2 = dict(kind='bar', title='What residents like most about Fairview', data=[['Friendly people', 34, '😊'], ['Local food', 27, '🍜'], ['Parks', 20, '🌳'], ['Festivals', 13, '🎉'], ['Public transport', 6, '🚌']])

UNIT = (1, 'Great places to be')
DAYS = []

# ======================================================================= DAY 1
DAYS.append(dict(
 day=1, mins=[12, 8, 25, 25, 20], title='Tả nơi mình sống', en='The place where I live', boo='road',
 pages='Complete SB trang 8 (Starting off), 12–13 (Vocabulary, Speaking), 14 (Key grammar)',
 path=['Từ vựng PET: tả người, nơi chốn đơn giản', '12 từ tả nơi ở · hiện tại đơn, hiện tại tiếp diễn · đọc số phần trăm', 'Dùng lại từ hôm nay để đọc bảng và nghe điền form'],
 cls=[
  dict(t='flash', vocab=vv('lifestyle','reputation','crime rate','outskirts','locals','lively','crowded','industrial','historic','scenery','spectacular','public transport'), topic='places & people'),
  dict(t='match'),
  dict(t='page', boo='gram', group='Grammar', title='Grammar – Present simple & present continuous', sub='Điều luôn đúng và điều đang thay đổi',
   say='Em vừa học 12 từ tả nơi ở. Giờ mình ghép chúng vào câu nhé!',
   blocks=[
    dict(b='formula', items=[
      ['Present simple', 'S + V / V-s / V-es', 'The crime rate **is** low. · Many tourists **visit** my town.', 'Dùng cho điều luôn đúng, thói quen: always, usually, every year'],
      ['Present continuous', 'S + am / is / are + V-ing', 'My town **is growing** fast. · They **are building** a new bridge now.', 'Dùng cho điều đang thay đổi: now, at the moment, these days'],
      ['Động từ không chia -ing', 'like · love · know · want · need · have (= sở hữu)', 'I **like** my neighbourhood. (không viết: I am liking)', 'Kể cả khi có now, vẫn dùng present simple']]),
    dict(b='mcq', tag='Phần A', title='Chọn dạng đúng', qs=[
      ['Every summer, thousands of tourists ___ our historic town.', ['visit', 'are visiting', 'visits'], 0, 'every summer là thói quen, chủ ngữ số nhiều nên dùng <b>visit</b>.'],
      ['The council ___ a new bus station at the moment.', ['builds', 'is building', 'build'], 1, 'at the moment là đang diễn ra nên dùng <b>is building</b>.'],
      ['The city ___ a reputation for good food.', ['is having', 'have', 'has'], 2, 'have = có, không dùng -ing; the city là số ít nên dùng <b>has</b>.'],
      ['More and more people ___ to the outskirts these days.', ['are moving', 'moves', 'is moving'], 0, 'these days và more and more chỉ sự thay đổi; people là số nhiều nên dùng <b>are moving</b>.'],
      ['Public transport ___ very cheap in my city.', ['are', 'is being', 'is'], 2, 'Điều luôn đúng; public transport không đếm được nên dùng <b>is</b>.'],
      ['I ___ the lively night market near my house.', ['am loving', 'love', 'loves'], 1, 'love không dùng -ing, chủ ngữ I nên dùng <b>love</b>.'],
      ['Look! The locals ___ the streets for the festival.', ['are decorating', 'decorate', 'decorates'], 0, 'Look! chỉ việc đang diễn ra nên dùng <b>are decorating</b>.'],
      ['My uncle ___ in an industrial area, but this month he ___ from home.', ['works / is working', 'is working / works', 'work / is working'], 0, 'Câu đầu là việc lâu dài: <b>works</b>. this month là tạm thời: <b>is working</b>.']]),
    dict(b='gap', tag='Phần B', title='Chia động từ trong ngoặc', items=[
      ['My family [[lives]] (live) on the outskirts of the city.', 'Điều luôn đúng, my family là số ít: lives.'],
      ['The population [[is growing|is increasing]] (grow) very quickly these days.', 'these days là đang thay đổi: is growing.'],
      ['The crime rate [[is]] (be) low, so I feel safe at night.', 'crime rate là số ít: is.'],
      ['They [[are opening]] (open) a new park near my school this week.', 'this week, việc đang diễn ra: are opening.'],
      ['The locals usually [[help]] (help) visitors with the map.', 'usually là thói quen, locals là số nhiều: help.'],
      ['My grandmother [[does not like|doesn’t like|doesn\'t like]] (not / like) crowded places.', 'like không dùng -ing: does not like.']]),
   ]),
  dict(t='page', boo='idea', group='Writing Task 1', title='Writing Task 1 – Viết đúng con số', sub='Công thức 1, 2, 3 · biểu đồ tròn Sandy Bay',
   say='Câu tả biểu đồ cũng dùng present simple như phần Grammar vừa rồi đó!',
   blocks=[
    dict(b='formula', no=1, items=[
      ['Bắt đầu bằng con số', 'X% of + N số nhiều + V', '**45% of tourists come** to Sandy Bay for the beaches.', 'Động từ chia theo danh từ sau of: tourists là số nhiều nên dùng come'],
      ['Bắt đầu bằng the percentage', 'The percentage of + N (who + V) + is + X%', '**The percentage of tourists** who come for the food **is** 25%.', 'Có the, không có số ngay sau; động từ luôn là is'],
      ['Nói số gần đúng', 'nearly · just over · about + số', '18% = **nearly** a fifth · 25% = **a quarter** · 45% = **nearly** half', 'nearly là thấp hơn một chút, just over là cao hơn một chút']]),
    dict(b='chart', chart=PIE1),
    dict(b='mcq', tag='Phần A', title='Nhìn biểu đồ, chọn đáp án đúng', qs=[
      ['___ of tourists come for the festivals.', ['The percentage', '18%', 'Percentage'], 1, 'Có of + danh từ số nhiều và động từ come nên mở đầu bằng <b>18%</b>.'],
      ['The ___ of tourists who come for shopping is 12%.', ['percent', 'percents', 'percentage'], 2, 'Sau the và không có số nên dùng <b>percentage</b>.'],
      ['Nearly half of tourists ___ for the beaches.', ['comes', 'come', 'is coming'], 1, 'tourists là số nhiều nên dùng <b>come</b>.'],
      ['___ of tourists come for the local food.', ['A quarter', 'A half', 'A fifth'], 0, '25% là <b>a quarter</b>.'],
      ['The percentage of tourists who come for the food ___ 25%.', ['are', 'is', 'have'], 1, 'Chủ ngữ là the percentage, số ít nên dùng <b>is</b>.'],
      ['Which sentence is correct?', ['12 percents of tourists go shopping.', 'The percentage tourists go shopping 12%.', '12% of tourists come for shopping.'], 2, 'percent không thêm s; the percentage phải có of và is.']]),
    dict(b='gap', tag='Phần B', title='Hoàn thành câu về Sandy Bay', items=[
      ['[[45]]% of tourists come to Sandy Bay for the beaches.', 'Phần lớn nhất của biểu đồ: 45%.'],
      ['The [[percentage]] of tourists who come for the festivals is 18%.', 'Có <b>the</b> phía trước và không có số đi kèm nên dùng <b>percentage</b>, không dùng percent.'],
      ['Nearly a [[fifth]] of tourists come for the festivals.', '18% gần bằng 20%, là a fifth.'],
      ['12% [[of]] tourists come for shopping.', 'Sau con số phần trăm luôn cần <b>of</b> rồi mới đến danh từ: 12% of tourists.'],
      ['A quarter of tourists [[come]] (come) for the local food.', 'Động từ chia theo danh từ sau of. tourists là số nhiều nên động từ không thêm s: <b>come</b>.']]),
    dict(b='uj', tag='Phần C', title='Sắp xếp thành câu đúng', items=[
      ['Nearly half of tourists come for the beaches.', 'Gần một nửa du khách đến vì bãi biển.'],
      ['The percentage of tourists who come for shopping is 12%.', 'Tỉ lệ du khách đến để mua sắm là 12%.'],
      ['A quarter of tourists come for the local food.', 'Một phần tư du khách đến vì món ăn địa phương.']]),
   ]),
  dict(t='page', boo='speak', group='Speaking Part 1', title='Speaking Part 1 – My hometown', sub='4 câu hỏi về quê hương theo khung A-I-M-E',
   say='Bây giờ em dùng 12 từ và 2 thì vừa học để nói về nơi mình sống.',
   blocks=[
    dict(b='aime', items=[
      ['Where do you come from?', [
        ['A', '', 'I come from Thu Dau Mot, a city in the south of Vietnam.'],
        ['I', 'You know,', 'You know, it is a lively city with a lot of historic buildings.'],
        ['M', 'Personally,', 'Personally, I live on the outskirts, so my neighbourhood is quiet.'],
        ['E', 'Nowadays,', 'Nowadays, the city is growing fast, and more people are moving here.']]],
      ['What do you like about the area where you live?', [
        ['A', '', 'I like the locals most because they are very friendly.'],
        ['I', 'You know,', 'You know, people here have a relaxed lifestyle, and the crime rate is low.'],
        ['M', 'Personally,', 'Personally, I enjoy walking by the river in the evening.'],
        ['E', 'When I was young,', 'When I was young, I played there with my cousins every weekend.']]],
      ['What do you not like about your town?', [
        ['A', '', 'I do not like the traffic because the streets are crowded.'],
        ['I', 'You know,', 'You know, public transport is not very good, so most people use motorbikes.'],
        ['M', 'Personally,', 'Personally, I feel tired when I go to school in the morning.'],
        ['E', 'That’s why', 'That’s why I usually leave home at 6.30.']]],
      ['Is your town a good place for visitors?', [
        ['A', '', 'Yes, it is. It is a great place for visitors.'],
        ['I', 'You know,', 'You know, my town has a good reputation for its food.'],
        ['M', 'Personally,', 'Personally, I always take my friends to the night market.'],
        ['E', 'That’s why', 'That’s why many tourists come back every year.']]]]),
    dict(b='mcq', tag='Thử tài', title='Câu này thuộc phần nào: A, I, M hay E?', qs=[
      ['“Personally, I love the lively night market.”', ['Answer', 'Describe it', 'Me', 'Extend'], 2, 'Personally là nói về bản thân: <b>M</b>.'],
      ['“You know, the old town is full of historic houses.”', ['Answer', 'Describe it', 'Me', 'Extend'], 1, 'You know và câu tả nơi chốn: <b>I</b>.'],
      ['“When I was young, my town was very quiet.”', ['Answer', 'Describe it', 'Me', 'Extend'], 3, 'Mở rộng về quá khứ: <b>E</b>.'],
      ['“I come from a small town near the sea.”', ['Answer', 'Describe it', 'Me', 'Extend'], 0, 'Trả lời thẳng câu hỏi: <b>A</b>.']]),
   ]),
 ],
 hw=[
  dict(t='page', boo='spell', group='Vocabulary + Grammar', title='Ôn từ vựng – Welcome to my town', sub='12 từ của Day 1 trong một đoạn văn',
   say='Hôm nay em đã học 12 từ. Đọc cả câu rồi mới điền nhé!',
   blocks=[
    dict(b='cloze', tag='Phần A', title='Điền từ trong khung', bank=['crime rate','crowded','historic','industrial','lifestyle','lively','locals','outskirts','public transport','reputation','scenery','spectacular'],
     text='<p>I live on the [[outskirts]] of a small city near the mountains. The centre is always full of people, so it is very [[crowded]] at weekends. There are cafés, music and street food, so it is a [[lively]] place at night. Tourists like the [[historic]] buildings because some of them are 300 years old.</p><p>The mountain [[scenery]] is beautiful, and there is a [[spectacular]] view from the top. In the north, there is an [[industrial]] area with many factories. Most people go to work by bus because [[public transport]] is cheap.</p><p>The [[locals]] are friendly, and the [[crime rate]] is low, so I feel safe. People here are never in a hurry. They have a relaxed [[lifestyle]]. My city also has a good [[reputation]] for its food.</p>'),
    dict(b='gap', tag='Phần B', title='Chia động từ: present simple hay present continuous?', items=[
      ['Many tourists [[come]] (come) to my city every summer.', 'every summer là thói quen: come.'],
      ['The council [[is planting]] (plant) trees along the river at the moment.', 'at the moment cho biết việc đang diễn ra; the council là số ít nên dùng <b>is planting</b>.'],
      ['My parents [[love]] (love) the quiet lifestyle here.', 'love chỉ cảm xúc nên không dùng -ing; chủ ngữ số nhiều nên viết <b>love</b>.'],
      ['The number of cars [[is rising|is increasing]] (rise) these days.', 'these days, đang thay đổi: is rising.'],
      ['The night market [[opens]] (open) at 6 p.m. every day.', 'every day, the market là số ít: opens.']])]),
  dict(t='page', boo='write', group='Writing + Grammar', title='Writing – Maple Town', sub='Công thức 1, 2, 3 với biểu đồ mới',
   say='Vẫn là 3 công thức trên lớp, nhưng lần này là một biểu đồ khác.',
   blocks=[
    dict(b='chart', chart=HP1),
    dict(b='mcq', tag='Bước 1', title='Nhớ lại', qs=[
      ['___ of young people like cafés best.', ['40%', 'The percentage', '40 percents'], 0, 'Phía sau có of + danh từ nên mở đầu bằng con số: <b>40%</b>. percent cũng không bao giờ thêm s.'],
      ['The percentage of young people who like libraries ___ 10%.', ['are', 'is', 'have'], 1, 'Chủ ngữ là the percentage (một con số), không phải young people, nên dùng <b>is</b>.'],
      ['A fifth of young people ___ cinemas best.', ['likes', 'is liking', 'like'], 2, 'young people là số nhiều, like không dùng -ing.']]),
    dict(b='gap', tag='Bước 2', title='Tìm lỗi sai và viết lại từ đúng', items=[
      ['30 <u>percents</u> of young people like parks. → 30 [[percent]] of young people', 'percent đứng sau con số thì giữ nguyên, không thêm s: 30 <b>percent</b>.'],
      ['The percentage of young people who like cafés <u>are</u> 40%. → [[is]]', 'Chủ ngữ là the percentage: is.'],
      ['<u>Percentage</u> of young people who like cinemas is 20%. → [[The percentage]]', 'percentage đứng đầu câu và có of phía sau thì phải có the: <b>The percentage of</b>.'],
      ['20% of young people <u>likes</u> cinemas best. → [[like]]', 'young people là số nhiều: like.']]),
    dict(b='write', tag='Bước 3', title='Tự viết 3 câu', min=30, task='<p><b>Write THREE sentences about the pie chart.</b> Use each formula once: <b>X% of …</b>, <b>The percentage of … is …</b>, and <b>nearly / a quarter / a fifth …</b></p>',
      check=['Động từ sau <b>X% of + danh từ số nhiều</b> không thêm s', 'Có <b>the</b> trước percentage và <b>is</b> phía sau', 'Dùng present simple, không dùng increase hay decrease'],
      model='<p>40% of young people in Maple Town like cafés best. The percentage of young people who like parks is 30%. A fifth of young people like cinemas best, but only 10% of them like libraries best.</p>')]),
  dict(t='dict', title='My neighbourhood', segs=[
    [['Mai', 'I live on the [[outskirts]] of a busy city.']],
    [['Mai', 'My [[neighbourhood]] is quiet, but the centre is very [[lively]].']],
    [['Mai', 'Most [[locals]] go to work by [[motorbike]].']],
    [['Mai', 'At the moment, they are [[building]] a new bridge over the [[river]].']],
    [['Mai', 'About [[forty|40]] percent of visitors come for the [[food]].']],
    [['Mai', 'I think my city has a good [[reputation]].']]]),
 ],
 book='WB trang 8–9 (Vocabulary), trang 10 (Grammar) · Destination B1 Unit 1', app='Speaking trên app: Part 1, câu 1–4 về quê hương',
 extra=[['L','Đánh vần tên thành phố','../ielts-listening-dang-1/bai-1/'],['R','Ants','../ielts-reading/bai-12/'],['L','Đánh vần họ','../ielts-listening-dang-1/bai-4/'],['R','A body odour chemical','../ielts-reading/bai-18/']],
))

# ======================================================================= DAY 2
DAYS.append(dict(
 day=2, mins=[8, 5, 18, 19, 25, 15], title='Đọc bảng, nghe điền form', en='Finding a friendly place', boo='read',
 pages='Complete SB trang 8–9 (Reading 1), 10 (Listening), 13 (Speaking), 14–15 (Writing)',
 path=['12 từ tả nơi ở · 3 công thức về con số', '8 từ mới · điền bảng, điền form · nối hai số liệu trong một câu', 'Viết mở bài và Overview từ các câu hôm nay'],
 cls=[
  dict(t='flash', vocab=vv('newcomer','stranger','relaxed','in a hurry','accommodation','fully equipped','available','parking space','lifestyle','reputation','lively','locals'), topic='people & homes', old=4),
  dict(t='match'),
  dict(t='read', group='Reading', title='Reading – Towns that say hello', post='Which town would you like to live in? Why?', sub='Table completion · 5 câu', qtitle='Questions 1–5', rub='Complete the table. Choose ONE WORD from the passage for each answer.',
   say='Mẹo: tìm từ đồng nghĩa trong bài trước, rồi mới điền.',
   pre=[['people who live in a town', ['locals', 'visitors', 'drivers'], 0, 'people who live in a town = <b>locals</b>.'],['not in a hurry', ['crowded', 'relaxed', 'noisy'], 1, 'not in a hurry = <b>relaxed</b>.'],['to be famous for', ['to be known for', 'to look for', 'to ask for'], 0, 'be famous for = <b>be known for</b>.']],
   ptitle='Towns that say hello',
   text='''<p>What makes a place feel friendly? Last year, a travel club asked 600 people who had just moved house to describe their first month in a new town. Three towns got very different results.</p>
<p>Elmford is a small town by a lake. Newcomers say that life there is relaxed, and <span class="ev" data-q="1">neighbours often bring cakes to a new family’s door</span>. In fact, 91 percent of newcomers felt welcome in the first week. However, <span class="ev" data-q="2">there are not many jobs</span>, so some people have to travel to the next town to work.</p>
<p>Newcomers with children were especially positive about Elmford. The primary school invites every new family to a picnic by the water in September, and parents said that this was the day when they stopped feeling like strangers. “I came alone and went home with six telephone numbers,” one mother wrote.</p>
<p>Kingsport is much bigger. It is known for its theatres and lively festivals, and newcomers can easily find something to do in the evening. Still, only 48 percent felt welcome. People there tend to be in a hurry, and <span class="ev" data-q="3">many newcomers said that the streets were full of noise</span> until late at night.</p>
<p>Ashby is an old industrial town. It does not have beautiful scenery, but <span class="ev" data-q="4">homes there are cheap</span>, and 76 percent of newcomers felt welcome. The locals run a free club where strangers can meet and learn to cook together. <span class="ev" data-q="5">The main problem is the buses</span>, which stop at seven in the evening.</p>
<p>So what can we learn from the three towns? The travel club believes that size and money are not the most important things. A welcoming town gives people a reason to talk to each other, and it does this in the first few weeks, when a new home still feels unfamiliar.</p>''',
   qs='''<table class="qt2"><thead><tr><th>Town</th><th>Good points</th><th>Bad points</th><th>Felt welcome</th></tr></thead><tbody>
<tr><th>Elmford</th><td>Neighbours give new families {1}</td><td>Not enough {2}</td><td>91%</td></tr>
<tr><th>Kingsport</th><td>Theatres and festivals</td><td>There is a lot of {3} at night</td><td>48%</td></tr>
<tr><th>Ashby</th><td>Accommodation is {4}</td><td>The {5} finish early</td><td>76%</td></tr></tbody></table>''',
   ans=[['cakes'],['jobs'],['noise'],['cheap'],['buses']],
   ex=['give new families = bring … to a new family’s door: <b>cakes</b>.','not enough = not many: <b>jobs</b>.','a lot of = full of: <b>noise</b>.','accommodation = homes: <b>cheap</b>.','finish early = stop at seven: <b>buses</b>.']),
  dict(t='listen', group='Listening', title='Listening – Seaview Holiday Flats', post='What do you need when you rent a holiday flat? Say three things.', sub='Form completion · 10 câu', rub='Complete the form. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
   say='Trước khi nghe, đoán xem mỗi ô cần tên, số hay danh từ.',
   pre=[['Ô 1 – Surname: cần nghe gì?', ['một tên được đánh vần', 'một con số', 'một tính từ'], 0, 'Họ thường được đánh vần từng chữ cái.'],['Ô 3 – Phone number: cần viết gì?', ['chữ', 'số', 'chữ và số'], 1, 'Số điện thoại. Nhớ: oh = 0, double 5 = 55.'],['Ô 8 – a balcony with a view of the ___: cần loại từ nào?', ['động từ', 'danh từ', 'tính từ'], 1, 'Sau the cần danh từ.']],
   form='''<h3>Seaview Holiday Flats – Booking form</h3><table class="form"><tbody>
<tr><th>First name</th><td>Daniel</td></tr><tr><th>Surname</th><td>{1}</td></tr><tr><th>Address</th><td>18 {2} Road, Leeds</td></tr><tr><th>Phone number</th><td>{3}</td></tr>
<tr><th>Number of people</th><td>{4}</td></tr><tr><th>Arrival date</th><td>{5} July</td></tr><tr><th>Length of stay</th><td>{6}</td></tr><tr><th>Price per night</th><td>£ {7}</td></tr>
<tr><th>Other needs</th><td>• a balcony with a view of the {8}<br>• a fully equipped {9}<br>• a {10} for one car</td></tr></tbody></table>''',
   ans=[['Harland'],['Orchard'],['0770 455 912','0770455912'],['5','five'],['14','14th','fourteenth','fourteen'],['ten days','10 days'],['65'],['harbour','harbor'],['kitchen'],['parking space']],
   ex=['Đánh vần H-A-R-L-A-N-D.','Đánh vần O-R-C-H-A-R-D.','oh = 0, double seven = 77, double five = 55.','Ban đầu là bốn, sau đó thêm mẹ: năm người.','Bẫy: the 12th đã kín phòng nên đổi sang the 14th.','from the 14th to the 24th: ten days.','Giá tháng 7 là 65 bảng, 55 là giá tháng 5.','Không có view biển, chỉ có view bến cảng: harbour.','để nấu ăn: kitchen.','để đậu xe: parking space.'],
   audio=[['Anna','Good morning, Seaview Holiday Flats. Anna speaking. How can I help you?'],['Daniel','Hello. I’d like to book a flat for the summer, please.'],['Anna','Of course. Can I have your name first?'],['Daniel','Yes, it’s Daniel Harland. That’s H, A, R, L, A, N, D.'],['Anna','Thank you, Mr Harland. And what’s your address?'],['Daniel','It’s 18 Orchard Road, in Leeds. Orchard is O, R, C, H, A, R, D.'],['Anna','Great. And a phone number, please?'],['Daniel','It’s oh, double seven, oh, four, double five, nine, one, two.'],['Anna','Lovely. How many people will be staying?'],['Daniel','Well, there are four of us. Oh, wait, my mother is coming too, so five people.'],['Anna','Five. And when would you like to arrive?'],['Daniel','On the 12th of July, if possible.'],['Anna','Let me see. I’m sorry, nothing is available on the 12th. We have a flat from the 14th.'],['Daniel','The 14th is fine.'],['Anna','And how long would you like to stay?'],['Daniel','Until the 24th, so ten days.'],['Anna','Perfect. The price in May is 55 pounds a night, but in July it’s 65 pounds a night.'],['Daniel','That’s all right. Does the flat have a balcony? We’d love to see the sea.'],['Anna','It has a nice balcony. You can’t see the sea from there, but there’s a lovely view of the harbour.'],['Daniel','That sounds good. We’d like to cook, so we need a fully equipped kitchen.'],['Anna','No problem. Every flat has one. Anything else?'],['Daniel','Yes, we’re coming by car. Is there a parking space?'],['Anna','Yes, there’s one parking space behind the building.'],['Daniel','Excellent. Thank you very much.']]),
  dict(t='page', boo='idea', group='Writing Task 1', title='Writing Task 1 – Nối hai con số', sub='Công thức 4, 5, 6, 7 · biểu đồ nhà ở Greenhill',
   say='Hôm trước em viết từng câu một. Hôm nay mình nối chúng lại cho hay hơn.',
   blocks=[
    dict(b='gap', tag='Nhớ lại', title='Công thức 1–3 của Day 1', items=[
      ['[[48]]% of people in Greenhill live in apartments.', 'Nhìn biểu đồ bên dưới: 48%.'],
      ['The percentage of people who live in student rooms [[is]] 9%.', 'Chủ ngữ là the percentage, luôn là số ít, dù people là số nhiều: <b>is</b>.'],
      ['Just over a [[quarter]] of people live in terraced houses.', '27% cao hơn 25% một chút.']]),
    dict(b='chart', chart=PIE2),
    dict(b='formula', no=4, items=[
      ['chiếm', 'N + accounts for / account for + X% (of + N)', 'Apartments **account for** 48% of homes.', 'Dùng khi tổng các phần là 100%'],
      ['cao nhất', 'N + has / have the highest percentage, at X%', 'Apartments **have the highest percentage, at** 48%.', 'at + con số, có dấu phẩy phía trước'],
      ['trong khi', 'Câu 1, while câu 2', 'Apartments account for 48%, **while** student rooms account for only 9%.', 'Nối hai số liệu trái ngược nhau'],
      ['điều này là', '…, which is the highest / lowest figure', 'Student rooms account for 9%, **which is the lowest figure**.', 'Thêm nhận xét mà không cần câu mới']]),
    dict(b='mcq', tag='Phần A', title='Chọn đáp án đúng', qs=[
      ['Terraced houses ___ 27% of homes.', ['account for', 'account', 'accounts for'], 0, 'Có for; houses là số nhiều: <b>account for</b>.'],
      ['Apartments have the highest percentage, ___ 48%.', ['in', 'at', 'with of'], 1, '<b>at</b> + con số.'],
      ['Detached houses account for 16%, ___ terraced houses account for 27%.', ['which', 'at', 'while'], 2, 'Nối hai câu đủ chủ ngữ và động từ: <b>while</b>.'],
      ['Apartments account for 48%, which ___ the highest figure.', ['is', 'are', 'has'], 0, 'which thay cho con số: <b>is</b>.'],
      ['Which sentence is correct?', ['Student rooms account 9%.', 'Student rooms account for 9% of homes.', 'Student rooms are account for 9%.'], 1, 'account luôn đi với for, không thêm are.']]),
    dict(b='uj', tag='Phần B', title='Ghép thành một câu dài', items=[
      ['Apartments account for 48% of homes, which is the highest figure.', 'Căn hộ chiếm 48%, là con số cao nhất.'],
      ['Terraced houses account for 27%, while detached houses account for 16%.', 'Nhà liền kề chiếm 27%, trong khi nhà riêng chiếm 16%.'],
      ['Student rooms have the lowest percentage, at 9%.', 'Phòng sinh viên có tỉ lệ thấp nhất, 9%.']]),
    dict(b='gap', tag='Phần C', title='Nâng cấp: nối hai câu thành một', items=[
      ['Apartments account for 48%. Student rooms account for 9%. → Apartments account for 48%, [[while]] student rooms account for 9%.', '<b>while</b> nối hai số liệu trái ngược (48% và 9%) thành một câu, phía trước có dấu phẩy.'],
      ['Student rooms account for 9%. This is the lowest figure. → Student rooms account for 9%, [[which is]] the lowest figure.', 'Không dùng dấu phẩy để nối hai câu độc lập. <b>which is</b> thay cho This is nên câu mới đúng ngữ pháp.'],
      ['Apartments have the highest percentage. The percentage is 48%. → Apartments have the highest percentage, [[at]] 48%.', 'Con số đi sau highest percentage dùng giới từ <b>at</b>, không dùng in hay with.']]),
   ]),
  dict(t='page', boo='speak', group='Speaking Part 1', title='Speaking Part 1 – My changing town', sub='4 câu tiếp theo, thêm markers',
   say='Hôm trước em nói về nơi mình sống. Hôm nay thêm nơi đó đang thay đổi ra sao.',
   blocks=[
    dict(b='aime', items=[
      ['How is your area changing?', [
        ['A', '', 'My area is changing very quickly.'],
        ['I', 'You know,', 'You know, they are building new apartments and a big shopping centre.'],
        ['M', 'Personally,', 'Personally, I like the new park, but I do not like the noise.'],
        ['E', 'When I was young,', 'When I was young, there were only rice fields here.']]],
      ['What do people in your area do in their free time?', [
        ['A', '', 'Most people go to cafés or walk in the park.'],
        ['I', 'You know,', 'You know, the locals have a relaxed lifestyle, especially at weekends.'],
        ['M', 'Personally,', 'Personally, I play badminton with my neighbours.'],
        ['E', 'Nowadays,', 'Nowadays, more young people are joining sports clubs.']]],
      ['Are people friendly to newcomers in your town?', [
        ['A', '', 'Yes, I think they are very friendly.'],
        ['I', 'You know,', 'You know, neighbours often bring fruit when a new family arrives.'],
        ['M', 'Personally,', 'Personally, I always say hello to strangers in my street.'],
        ['E', 'That’s why', 'That’s why my town has a good reputation.']]],
      ['What should visitors see in your town?', [
        ['A', '', 'They should see the old market in the centre.'],
        ['I', 'You know,', 'You know, it is lively in the evening, and the food is great.'],
        ['M', 'Personally,', 'Personally, I go there every Saturday with my family.'],
        ['E', 'That’s why', 'That’s why I know the best places to eat.']]]]),
    dict(b='gap', tag='Thử tài', title='Điền marker: You know / Personally / That’s why / Nowadays', items=[
      ['[[Personally]], I prefer quiet places. (nói về bản thân)', 'Câu nói về sở thích của chính mình, là phần M nên mở đầu bằng <b>Personally</b>.'],
      ['[[You know]], the centre is always lively at night. (tả nơi đó)', 'Câu tả nơi chốn, là phần I nên mở đầu bằng <b>You know</b>.'],
      ['The buses are crowded. [[That’s why|That\'s why]] I go to school by bike. (kết quả)', 'Xe buýt đông là lý do, đi xe đạp là kết quả, nên dùng <b>That’s why</b>.'],
      ['[[Nowadays]], many newcomers are moving to my area. (hiện nay)', 'Câu nói về thay đổi hiện nay (are moving) nên mở đầu bằng <b>Nowadays</b>.']]),
   ]),
 ],
 hw=[
  dict(t='page', boo='spell', group='Vocabulary + Grammar', title='Ôn từ vựng – A new home', sub='8 từ mới và 4 từ của Day 1',
   say='Trong bài có 4 từ của Day 1. Em còn nhớ không?',
   blocks=[
    dict(b='cloze', tag='Phần A', title='Điền từ trong khung', bank=['accommodation','available','fully equipped','in a hurry','lifestyle','lively','locals','newcomer','parking space','relaxed','reputation','stranger'],
     text='<p>Hi Linh,</p><p>I am a [[newcomer]] in Elm Bay. I arrived last week! It was not easy to find [[accommodation]], but now I have a small flat. It was the only one [[available]] in June. The kitchen is [[fully equipped]], so I can cook every day, and there is a [[parking space]] for my motorbike.</p><p>In my old city, everyone was always [[in a hurry]]. Here, people have a slow and [[relaxed]] [[lifestyle]]. On my first day, I got lost, and a [[stranger]] walked with me to my door! The [[locals]] are so kind. The town has a [[reputation]] for seafood, and the harbour is [[lively]] on Friday nights.</p><p>Come and visit me soon!</p>'),
    dict(b='mcq', tag='Phần B', title='Từ đồng nghĩa trong đề IELTS', qs=[
      ['a place to stay', ['accommodation', 'reputation', 'scenery'], 0, 'a place to stay = accommodation.'],
      ['It has everything you need.', ['It is available.', 'It is fully equipped.', 'It is crowded.'], 1, 'có đủ mọi thứ = fully equipped.'],
      ['a person who has just moved here', ['a local', 'a stranger', 'a newcomer'], 2, 'mới chuyển đến = newcomer.'],
      ['People have very little time.', ['People are in a hurry.', 'People are relaxed.', 'People are lively.'], 0, 'ít thời gian = in a hurry.']])]),
  dict(t='page', boo='write', group='Writing + Grammar', title='Writing – Hilltop', sub='Công thức 4, 5, 6, 7 với biểu đồ mới',
   say='Bước 1 là công thức Day 1, sau đó mới đến công thức hôm nay.',
   blocks=[
    dict(b='chart', chart=HP2),
    dict(b='gap', tag='Bước 1', title='Nhớ lại Day 1', items=[
      ['Just over half of visitors [[stay]] (stay) in hotels.', 'Động từ chia theo danh từ sau of. visitors là số nhiều nên dùng <b>stay</b>.'],
      ['The [[percentage]] of visitors who stay at campsites is 15%.', 'Có the và of, không có số đi kèm, nên dùng <b>percentage</b>.'],
      ['Nearly a [[quarter]] of visitors stay in holiday apartments.', '22% thấp hơn 25% một chút nên nói nearly a <b>quarter</b>.']]),
    dict(b='mcq', tag='Bước 2', title='Câu nào đúng?', qs=[
      ['', ['Hotels account for 52% of visitors’ choices.', 'Hotels account 52% of visitors’ choices.', 'Hotels are accounting for 52%.'], 0, 'account phải đi với <b>for</b>, và số liệu cố định dùng present simple, không dùng -ing.'],
      ['', ['Hotels have the highest percentage, in 52%.', 'Hotels have the highest percentage, at 52%.', 'Hotels has the highest percentage, at 52%.'], 1, 'Hotels là số nhiều: have; at + số.'],
      ['', ['Friends’ homes account for 11%, which are the lowest figure.', 'Friends’ homes account for 11%, this is the lowest figure.', 'Friends’ homes account for 11%, which is the lowest figure.'], 2, 'Không nối hai câu chỉ bằng dấu phẩy; dùng which is.']]),
    dict(b='gap', tag='Bước 3', title='Nối hai câu thành một', items=[
      ['Hotels account for 52%. Campsites account for 15%. → Hotels account for 52%, [[while]] campsites account for 15%.', 'Hai số liệu trái ngược nhau được nối bằng <b>while</b>, phía trước có dấu phẩy.'],
      ['Hotels account for 52%. This is the highest figure. → Hotels account for 52%, [[which is]] the highest figure.', '<b>which is</b> thay cho This is để ghép lời nhận xét vào cùng một câu.'],
      ['Holiday apartments [[account for]] 22%.', 'apartments là số nhiều: account for.']]),
    dict(b='write', tag='Bước 4', title='Tự viết 4 câu', min=40, task='<p><b>Write FOUR sentences about the pie chart.</b> Use: <b>account for</b>, <b>the highest percentage, at</b>, <b>while</b>, and <b>which is</b>.</p>',
      check=['<b>account for</b>, không thiếu for', '<b>have / has</b> đúng với chủ ngữ', 'Hai câu nối bằng <b>while</b> hoặc <b>which is</b>, không chỉ bằng dấu phẩy'],
      model='<p>Hotels have the highest percentage, at 52%. They are followed by holiday apartments, which account for 22% of visitors’ choices. Campsites account for 15%, while friends’ homes account for only 11%. The figure for friends’ homes is 11%, which is the lowest figure.</p>')]),
  dict(t='dict', title='Calling about a flat', segs=[
    [['Tom', 'Hello. Is the [[flat]] on Hill Road still [[available]]?'], ['Mrs Green', 'Yes, it is. Can I have your [[name]], please?']],
    [['Tom', 'It’s Tom Fraser. That’s F, R, A, [[S]], E, R.']],
    [['Mrs Green', 'And your phone number?'], ['Tom', 'Oh, seven, double eight, [[three|3]], double [[one|1]], six, four.']],
    [['Tom', 'Does the flat have a fully [[equipped]] kitchen?'], ['Mrs Green', 'Yes, and it has a parking [[space]] too.']],
    [['Tom', 'Great. How much is it per [[week]]?'], ['Mrs Green', 'It’s [[ninety|90]] pounds.']],
    [['Tom', 'Can I see it on [[Thursday]]?'], ['Mrs Green', 'Of course. Come at [[half]] past four.']]]),
 ],
 book='Ôn từ vựng SB trang 9 và 10', app='Speaking trên app: Part 1, câu 5–8',
 extra=[['L','Số điện thoại','../ielts-listening-dang-1/bai-5/'],['R','Thinking hard','../ielts-reading/bai-16/'],['L','Tên đường','../ielts-listening-dang-1/bai-7/'],['R','Tourism New Zealand website','../ielts-cambridge/c13t1p1/'],['L','Silver Tulip Hotel','../ielts-listening-dang-2/bai-1/'],['R','Stepwells','../ielts-cambridge/c10t1p1/']],
))

# ======================================================================= DAY 3
DAYS.append(dict(
 day=3, mins=[8, 5, 18, 19, 25, 15], title='Đọc ghi chú, viết mở bài và Overview', en='What makes people happy?', boo='love',
 pages='Complete SB trang 11 (Reading 2), 15 (Writing) · WB trang 8 (Listening)',
 path=['Điền bảng, điền form · nối số liệu bằng while, which is', '8 từ mới · điền ghi chú · mở bài và Overview', 'Chia số liệu thành hai nhóm để viết thân bài'],
 cls=[
  dict(t='flash', vocab=vv('citizen','have access to','health care','diverse','income','survey','landlady','rent','crime rate','outskirts','newcomer','accommodation'), topic='happiness & renting', old=4),
  dict(t='match'),
  dict(t='read', group='Reading', title='Reading – The island that counts smiles', post='What makes people in your town happy?', sub='Note completion · 6 câu', qtitle='Questions 1–6', rub='Complete the notes. Choose ONE WORD OR A NUMBER from the passage for each answer.',
   say='Đọc tiêu đề của ghi chú trước để biết phải tìm ở đoạn nào.',
   pre=[['the people of a country', ['citizens', 'surveys', 'incomes'], 0, 'the people of a country = <b>citizens</b>.'],['the money people earn', ['health care', 'income', 'rent'], 1, 'the money people earn = <b>income</b>.'],['Ô “Started in ___” cần gì?', ['một năm', 'một tên người', 'một tính từ'], 0, 'in + năm.']],
   ptitle='The island that counts smiles',
   text='''<p>Lumera is a small island with green hills, quiet beaches and diverse wildlife. Its citizens are not rich, and most families have an average income. However, everyone has access to free health care and good schools, and the crime rate is very low.</p>
<p>Life on Lumera has not always been so calm. Thirty years ago, many young people left because there was little work, and some villages were almost empty. The government built a new harbour and a modern college, and slowly the families began to return. Even so, some islanders felt that nobody was asking the right question: were people really happy?</p>
<p>The island is also famous for an unusual survey called the Smile Report. <span class="ev" data-q="1">A teacher, Rosa Venn, created it in 2011</span> because she wanted the government to think about more than money. At first, only her own village answered the questions. Today, <span class="ev" data-q="2">the report covers 24 towns and villages</span> on the island.</p>
<p>The report looks at three things. The first is health: <span class="ev" data-q="3">people write down how many hours they sleep</span> each night. The second is time. The survey asks <span class="ev" data-q="4">how often people eat dinner with their family</span>. The third is nature. Visitors to each home <span class="ev" data-q="5">count the trees in the street</span>, because Venn believes that green places make people calm.</p>
<p>The answers are not always good. In one report, people in the capital said that they were tired and saw their friends only once a month. As a result, the council closed the main road to cars on Sundays, and today families walk, cycle and play music there.</p>
<p>Every spring, the results are printed in the island newspaper, and the happiest town does not win any money. Instead, <span class="ev" data-q="6">it receives a new bench</span>, which is painted yellow and placed in the main square. “It is a place for talking,” Venn says, “and talking makes us smile.”</p>''',
   qs='''<div class="notes"><h3>The Smile Report</h3><p>Started in {1}</p><p>Number of towns and villages in the report: {2}</p><p><b>It measures happiness by looking at:</b></p><ul><li>health: the number of hours people {3}</li><li>time: how often families have {4} together</li><li>nature: the number of {5} in each street</li></ul><p>Prize for the happiest town: a yellow {6}</p></div>''',
   ans=[['2011'],['24'],['sleep'],['dinner'],['trees'],['bench']],
   ex=['Started = created: <b>2011</b>.','covers 24 towns and villages: <b>24</b>.','the number of hours = how many hours: <b>sleep</b>.','have together = eat with their family: <b>dinner</b>.','the number of = count: <b>trees</b>.','prize = receives; painted yellow: <b>bench</b>.']),
  dict(t='listen', group='Listening', title='Listening – A room for a student', post='Would you like to live in a shared house? Why / Why not?', sub='Form completion · 10 câu', rub='Complete the form. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
   say='Giống form của Day 2, nhưng lần này người nói đổi ý nhiều hơn.',
   pre=[['Người nói: “It’s 15 minutes. No, sorry, 50.” Em viết gì?', ['15', '50', '15 và 50'], 1, 'Sau No, sorry là thông tin đúng.'],['Ô 7 – Maximum rent: £ ___ cần gì?', ['một con số', 'một đồ vật', 'một tên đường'], 0, 'Sau £ là số tiền.'],['Ô 10 – She will send a ___ : cần loại từ nào?', ['danh từ', 'tính từ', 'động từ'], 0, 'Sau a cần danh từ.']],
   form='''<h3>City Student Homes – Enquiry form</h3><table class="form"><tbody>
<tr><th>Name</th><td>Lena {1}</td></tr><tr><th>Phone number</th><td>{2}</td></tr><tr><th>Heard about us from</th><td>a {3}</td></tr><tr><th>Course</th><td>{4}</td></tr><tr><th>Type of accommodation</th><td>a {5} in a shared house</td></tr>
<tr><th>Location</th><td>close to the {6}</td></tr><tr><th>Maximum rent</th><td>£ {7} per week, including {8}</td></tr><tr><th>First visit</th><td>41 {9} Street, on Wednesday</td></tr><tr><th>We will send</th><td>a {10} to the customer</td></tr></tbody></table>''',
   ans=[['Novak'],['0161 332 846','0161332846'],['friend'],['nursing'],['single room'],['hospital'],['95'],['internet','the internet'],['Park'],['map']],
   ex=['Đánh vần N-O-V-A-K.','oh = 0, double three = 33.','Không phải trên mạng mà từ một người bạn: friend.','Khóa học: nursing (điều dưỡng).','a single room.','Không cần gần ga, cần gần bệnh viện: hospital.','Ban đầu 90, sau đó nói tối đa 95.','including the internet.','41 Park Street.','I’ll send you a map.'],
   audio=[['Ben','City Student Homes, Ben speaking. Can I help you?'],['Lena','Hello, yes. I’m looking for accommodation from September.'],['Ben','Sure. What’s your name, please?'],['Lena','It’s Lena Novak. N, O, V, A, K.'],['Ben','Thanks, Lena. And your phone number?'],['Lena','It’s oh, one, six, one, double three, two, eight, four, six.'],['Ben','Great. Did you find us on the internet?'],['Lena','No, a friend told me about you. She rented a room from you last year.'],['Ben','Oh, that’s nice. What are you going to study here?'],['Lena','I’m doing a course in nursing.'],['Ben','Good for you. Now, would you like a flat, or a room in a shared house?'],['Lena','A shared house is fine, but I’d like a single room, please.'],['Ben','OK. And do you want to be near the station?'],['Lena','Not really. I’ll have classes at the hospital, so I need to be close to that.'],['Ben','I see. How much rent can you pay each week?'],['Lena','About 90 pounds. Well, 95 is the maximum.'],['Ben','And does that include anything?'],['Lena','Yes, I’d like it to include the internet, because I need it for my course.'],['Ben','That’s no problem. I think I have a good place for you. It’s 41 Park Street. The landlady is very friendly.'],['Lena','Lovely. Can I see it on Monday?'],['Ben','She’s away on Monday, I’m afraid. How about Wednesday?'],['Lena','Wednesday is fine.'],['Ben','Good. I’ll send you a map, so you can find the house easily.'],['Lena','Thank you very much.']]),
  dict(t='page', boo='write', group='Writing Task 1', title='Writing Task 1 – Mở bài và Overview', sub='Công thức 8, 9 · biểu đồ cột Port Marina',
   say='Em đã viết được từng câu. Bây giờ mình viết hai đoạn đầu của bài thi!',
   blocks=[
    dict(b='chart', chart=BAR1),
    dict(b='mcq', tag='Nhớ lại', title='Công thức 4–7 của Day 2', qs=[
      ['Swimming ___ 38% of visitors’ choices.', ['accounts for', 'account for', 'accounts'], 0, 'Swimming là số ít: <b>accounts for</b>.'],
      ['Swimming accounts for 38%, ___ cycling accounts for only 8%.', ['which is', 'while', 'at'], 1, 'Nối hai câu: <b>while</b>.'],
      ['Cycling accounts for 8%, ___ the lowest figure.', ['which is', 'while', 'this is'], 0, 'Sau dấu phẩy cần <b>which is</b>. Viết this is ở đây sẽ thành hai câu dính liền, là lỗi hay gặp.']]),
    dict(b='text', html='<h3>📋 Đề bài</h3><p class="task">The bar chart below shows the percentage of visitors to Port Marina who choose each activity as their favourite.</p><p class="task">Summarise the information by selecting and reporting the main features, and make comparisons where relevant.</p>'),
    dict(b='formula', no=8, items=[
      ['Mở bài: viết lại đề bằng từ khác', 'The bar chart illustrates + N / what / how …', 'The bar chart **illustrates** the favourite activities of **people who visit** Port Marina.', 'shows đổi thành illustrates; visitors đổi thành people who visit; không ghi số liệu'],
      ['Overview: điều nổi bật nhất', 'Overall, A is the most popular …, while B is the least popular.', '**Overall**, swimming is the most popular activity, **while** cycling is the least popular.', 'Nêu cao nhất và thấp nhất, không ghi con số']]),
    dict(b='mcq', tag='Phần A', title='Câu nào tốt hơn cho bài thi?', qs=[
      ['Mở bài', ['The bar chart shows the percentage of visitors to Port Marina who choose each activity as their favourite.', 'The bar chart illustrates the activities that people visiting Port Marina like most.', 'The bar chart illustrates that swimming is 38%.'], 1, 'Câu 1 chép nguyên đề, câu 3 có số liệu chi tiết.'],
      ['Overview', ['Overall, swimming accounts for 38% and cycling accounts for 8%.', 'Overall, visitors go to Port Marina.', 'Overall, swimming is the most popular activity, while cycling is the least popular.'], 2, 'Overview nêu cao nhất, thấp nhất và không ghi con số.'],
      ['Từ nào thay được cho shows?', ['illustrates', 'increases', 'includes'], 0, '<b>illustrates</b> cũng nghĩa là thể hiện. increases là tăng, includes là bao gồm.'],
      ['Từ nào thay được cho favourite?', ['most available', 'most popular', 'most crowded'], 1, 'điều được thích nhất = <b>most popular</b>. available là có sẵn, crowded là đông.']]),
    dict(b='uj', tag='Phần B', title='Sắp xếp thành câu đúng', items=[
      ['The bar chart illustrates the favourite activities of people who visit Port Marina.', 'Mở bài'],
      ['Overall, swimming is the most popular activity, while cycling is the least popular.', 'Overview']]),
    dict(b='write', tag='Phần C', title='Viết lại bằng từ của em', min=30, task='<p>Write your own <b>introduction</b> (1 sentence) and <b>overview</b> (1–2 sentences) for the Port Marina chart.</p>',
      check=['Mở bài không chép nguyên câu đề', 'Overview bắt đầu bằng <b>Overall,</b>', 'Cả hai phần không có con số'],
      model='<p>The bar chart illustrates what people who visit Port Marina like to do most.</p><p>Overall, swimming is the most popular activity, while cycling is the least popular. It is also clear that more visitors prefer eating out to shopping.</p>'),
   ]),
  dict(t='page', boo='speak', group='Speaking Part 2', title='Speaking Part 2 – A place to recommend', sub='Thẻ gợi ý đầu tiên · A-I-M-E dùng cho câu cuối',
   say='Part 1 trả lời ngắn. Part 2 nói 1 đến 2 phút, nhưng vẫn là A-I-M-E quen thuộc.',
   blocks=[
    dict(b='cue', title='Describe a place that you would recommend to visitors.', points=['where it is', 'what people can do there', 'when you usually go there'], last='why you would recommend it',
      rows=[
       ['Where', 'Trả lời thẳng', 'I’d like to talk about Bach Dang Pier. It is by the river, in the centre of my city.'],
       ['What', 'Trả lời thẳng', 'People can walk, eat street food, or take photos of the spectacular sunset.'],
       ['When', 'Trả lời thẳng', 'I usually go there on Sunday evening with my family.'],
       ['A', 'There are many reasons why …', 'There are many reasons why I would recommend this place.'],
       ['I', 'You know, when it comes to …', 'You know, when it comes to relaxing, it is perfect because the scenery is beautiful and the air is fresh.'],
       ['M', 'As for me, …', 'As for me, I feel happy when I sit by the river after a busy week.'],
       ['E', 'Looking ahead, …', 'Looking ahead, they are building a new walking street there, so I think it will be even better.']]),
    dict(b='mcq', tag='Thử tài', title='Chọn marker đúng', qs=[
      ['___ food, my town has a very good reputation.', ['You know, when it comes to', 'Looking ahead,', 'There are many reasons why'], 0, 'Mở phần I: when it comes to + chủ đề.'],
      ['___, I love this place because it is quiet.', ['Looking ahead', 'As for me', 'When it comes to'], 1, 'Nói về bản thân: As for me.'],
      ['___, I hope to go there again with my friends.', ['As for me', 'There are many reasons why', 'Looking ahead'], 2, 'Nói về tương lai: Looking ahead.']]),
    dict(b='timer'),
   ]),
 ],
 hw=[
  dict(t='page', boo='spell', group='Vocabulary + Grammar', title='Ôn từ vựng – The happy town survey', sub='8 từ mới và 4 từ đã học',
   say='Đoạn văn này giống bài đọc trên lớp, nhưng là một thị trấn khác.',
   blocks=[
    dict(b='cloze', tag='Phần A', title='Điền từ trong khung', bank=['accommodation','citizens','crime rate','diverse','have access to','health care','income','landlady','newcomers','outskirts','rent','survey'],
     text='<p>Every two years, the town of Bellmont asks people to answer a short [[survey]]. This year, more than 3,000 [[citizens]] answered it. The results show that people are happy because they [[have access to]] good schools and free [[health care]]. The [[crime rate]] is low, too.</p><p>Bellmont has a [[diverse]] population because people from 40 countries live there. Many [[newcomers]] say that it is easy to find [[accommodation]]. Homes on the [[outskirts]] are cheaper than homes in the centre, so they are good for people with a low [[income]].</p><p>“I pay £80 a week in [[rent]],” says Omar, a student. “My [[landlady]] is kind, and she sometimes cooks dinner for me!”</p>'),
    dict(b='gap', tag='Phần B', title='Ôn ngữ pháp Day 1 và Day 2', items=[
      ['More people [[are moving]] (move) to Bellmont these days.', 'these days cho biết sự thay đổi đang diễn ra; people là số nhiều nên dùng <b>are moving</b>.'],
      ['Every citizen [[has]] (have) access to free health care.', 'every citizen là số ít: has.'],
      ['Schools account [[for]] 30% of the money.', 'account luôn đi với <b>for</b> rồi đến con số.'],
      ['Food accounts for 45%, [[which is]] the highest figure.', '<b>which is</b> thay cho This is để ghép lời nhận xét vào cùng một câu.']])]),
  dict(t='page', boo='write', group='Writing + Grammar', title='Writing – Brookfield (phần 1)', sub='Mở bài và Overview cho biểu đồ mới',
   say='Giữ bài này lại nhé. Ngày mai em viết tiếp thân bài cho chính biểu đồ này.',
   blocks=[
    dict(b='chart', chart=HB1),
    dict(b='text', html='<h3>📋 Đề bài</h3><p class="task">The bar chart below shows the percentage of people who give each reason as their main reason for moving to Brookfield.</p>'),
    dict(b='gap', tag='Bước 1', title='Nhớ lại Day 2', items=[
      ['Jobs have the highest percentage, [[at]] 36%.', 'Con số đi sau highest percentage dùng giới từ <b>at</b>, không dùng in hay with.'],
      ['Jobs account for 36%, [[while]] family accounts for only 7%.', 'Hai số liệu trái ngược nhau được nối bằng <b>while</b>, phía trước có dấu phẩy.'],
      ['Family accounts for 7%, [[which is]] the lowest figure.', '<b>which is</b> thay cho This is để ghép lời nhận xét vào cùng một câu.']]),
    dict(b='mcq', tag='Bước 2', title='Lỗi ở đâu?', qs=[
      ['“Overall, jobs account for 36%, while family accounts for 7%.” Lỗi của Overview này là gì?', ['Thiếu Overall', 'Có số liệu chi tiết', 'Sai thì'], 1, 'Overview không ghi con số.'],
      ['“The bar chart illustrate why people move to Brookfield.” Lỗi là gì?', ['illustrate phải là illustrates', 'why phải là which', 'people phải là peoples'], 0, 'The bar chart là số ít: illustrates.'],
      ['Câu nào viết lại được “main reason for moving”?', ['the most common reason why people move', 'the reason main people move', 'why reason people moving'], 0, 'main = most common; for moving = why people move.']]),
    dict(b='write', tag='Bước 3', title='Viết mở bài và Overview', min=30, task='<p>Write an <b>introduction</b> and an <b>overview</b> for the Brookfield chart. Do not write any numbers.</p>',
      check=['Dùng <b>illustrates</b> và đổi ít nhất 2 từ của đề', 'Có <b>Overall, … while …</b>', 'Không có con số, không dùng increase hay decrease'],
      model='<p>The bar chart illustrates the most common reasons why people move to Brookfield.</p><p>Overall, finding a job is the most common reason, while being near family is the least common. It is also clear that the price of homes is important to many people.</p>')]),
  dict(t='dict', title='The Smile Report on the radio', segs=[
    [['Reporter', 'Good evening. Today, we are talking about [[happiness]].']],
    [['Reporter', 'Every spring, the island of Lumera does a [[survey]] of its [[citizens]].']],
    [['Rosa', 'We ask people about their [[sleep]], their families and the [[trees]] in their street.']],
    [['Reporter', 'And what makes people [[happy]]?'], ['Rosa', 'Not a high [[income]]! Good friends are more [[important]].']],
    [['Rosa', 'Everyone here has [[access]] to free health [[care]].']],
    [['Reporter', 'So the answer is simple. Eat [[dinner]] with your family tonight!']]]),
 ],
 book='WB trang 9 (Key vocabulary), trang 11 (Spelling) · từ vựng Destination B1 Unit 9', app='Speaking trên app: Part 2, một nơi muốn giới thiệu',
 extra=[['L','A hiking holiday','../ielts-listening-dang-2/bai-13/'],['R','A mummy','../ielts-reading/bai-23/'],['L','A cleaning service','../ielts-listening-dang-2/bai-19/'],['R','The London underground railway','../ielts-cambridge/c17t1p1/']],
))

# ======================================================================= DAY 4
DAYS.append(dict(
 day=4, mins=[6, 4, 17, 17, 28, 18], title='Đọc nhanh hơn, viết thân bài', en='Choosing the best city', boo='thinking',
 pages='Complete WB trang 6 (Reading 1), 7 (Reading 2), 10–11 (Writing)',
 path=['Mở bài và Overview của Port Marina', '8 từ mới · hai bài đọc bấm giờ · viết hai đoạn thân bài', 'Ghép tất cả thành một bài hoàn chỉnh'],
 cls=[
  dict(t='flash', vocab=vv('cost of living','affordable','climate','campus','cultural','neighbourhood','questionnaire','satisfied','public transport','survey','citizen','available'), topic='cities & surveys', old=4),
  dict(t='match'),
  dict(t='read', timer=12, group='Reading', title='Reading – Three cities for students', post='Which is more important for a student: low rent or a lively city?', sub='Table completion · 8 câu · 12 phút', qtitle='Questions 1–8', rub='Complete the table. Choose ONE WORD from the passage for each answer.',
   say='Hôm nay có đồng hồ. Đọc bảng trước, rồi mới đọc bài.',
   pre=[['not expensive', ['affordable', 'cultural', 'satisfied'], 0, 'not expensive = <b>affordable</b>.'],['the usual weather', ['campus', 'climate', 'culture'], 1, 'the usual weather = <b>climate</b>.'],['too many people', ['relaxed', 'crowded', 'available'], 1, 'too many people = <b>crowded</b>.']],
   ptitle='Three cities for students',
   text='''<p>A student magazine recently asked 900 university students to choose the best city to study in. Three cities received the most votes, and each one has its own strong points.</p>
<p>The magazine did not ask only about universities. Students also gave their opinion on rent, transport, free time and the weather, because these things decide what daily life is really like. Many of them had lived in more than one city, so they could compare their experiences.</p>
<p><span class="ev" data-q="1">Norwick came first</span>. Students said that the cost of living was low, and that rooms near the campus were affordable. <span class="ev" data-q="2">They also loved its library</span>, which stays open all night during exams. The city is not perfect, however. <span class="ev" data-q="3">Many students complained about the rain</span>, which falls on more than 200 days a year.</p>
<p>In second place was Port Dale, a lively city on the south coast. <span class="ev" data-q="4">It has a warm climate</span>, and students can swim or surf after class. Port Dale is also a good place to find part-time work, because <span class="ev" data-q="5">there are many cafés that need staff</span>. On the other hand, <span class="ev" data-q="6">the buses are crowded in summer</span>, when thousands of tourists arrive.</p>
<p>The capital, Halden, took third place. For cultural life, no other city is better: <span class="ev" data-q="7">most museums are free for students</span>, and there is a concert almost every evening. The biggest problem is money. <span class="ev" data-q="8">Halden has the highest rents in the country</span>, so many students live on the outskirts and spend an hour on the train each morning.</p>
<p>The results surprised the magazine’s editor, who had expected the capital to win easily. She now thinks that most students choose a place where they can live well on a small income. “A famous city is exciting for a weekend,” she writes, “but you study there for three or four years.”</p>''',
   qs='''<table class="qt2"><thead><tr><th>City</th><th>Position</th><th>Good points</th><th>Bad points</th></tr></thead><tbody>
<tr><th>Norwick</th><td>{1}</td><td>Low cost of living<br>The {2} does not close at exam time</td><td>There is a lot of {3}</td></tr>
<tr><th>Port Dale</th><td>second</td><td>The weather is {4}<br>Students can work in {5}</td><td>Too many people on the {6} in summer</td></tr>
<tr><th>Halden</th><td>third</td><td>Students do not pay to visit most {7}</td><td>{8} are very high</td></tr></tbody></table>''',
   ans=[['first'],['library'],['rain'],['warm'],['cafés','cafes'],['buses'],['museums'],['rents']],
   ex=['came first: <b>first</b>.','does not close = stays open all night: <b>library</b>.','complained about the <b>rain</b>.','weather = climate: <b>warm</b>.','work = need staff: <b>cafés</b>.','too many people = crowded: <b>buses</b>.','do not pay = free: <b>museums</b>.','very high = the highest: <b>rents</b>.']),
  dict(t='read', timer=12, group='Reading', title='Reading – Give your street a score', post='Give your street a score from 1 to 5. Explain your answer.', sub='Note completion · 7 câu · 12 phút', qtitle='Questions 1–7', rub='Complete the notes. Choose ONE WORD OR A NUMBER from the passage for each answer.',
   say='Bài thứ hai nhanh hơn bài đầu một chút nhé!',
   pre=[['a list of questions', ['a questionnaire', 'a campus', 'a score'], 0, 'a list of questions = <b>questionnaire</b>.'],['happy with something', ['available', 'satisfied', 'diverse'], 1, 'happy with something = <b>satisfied</b>.'],['the area where you live', ['neighbourhood', 'accommodation', 'scenery'], 0, 'the area where you live = <b>neighbourhood</b>.']],
   ptitle='Give your street a score',
   text='''<p>Most lists of the best places to live are made by experts who have never visited them. The Street Score project is different. It believes that <span class="ev" data-q="1">the people who know a neighbourhood best are its residents</span>, so it asks them to judge their own streets.</p>
<p>The idea came from two friends in the city of Marlow, who were tired of reading only bad news about their area. <span class="ev" data-q="2">The project now takes place every three years</span>. Anyone over the age of 12 can join, and <span class="ev" data-q="3">the questionnaire has just 10 questions</span>, so it takes only a few minutes. People give each part of life in their street a score from one to five. They think about safety, public transport, noise and shops, and <span class="ev" data-q="4">they also write a few words about the smell of their street</span>!</p>
<p>People can answer online, but <span class="ev" data-q="5">many older residents prefer to use paper</span>, so there are copies in every library. When all the answers are ready, the results appear on a coloured map. Green streets are places where people are satisfied, and red streets are places with problems.</p>
<p>Not everybody liked the idea at first. Some people were worried that a red street would get a bad reputation and that house prices there would fall. For this reason, the map never shows the names of people or the numbers of their houses, and each street can add a short comment about its own plans.</p>
<p>The map is useful for several groups. Families use it when they want to choose a new home. <span class="ev" data-q="6">Shop owners study it before they open a new business</span>. Most importantly, the city council looks at the red streets first. Last year, for example, <span class="ev" data-q="7">it put new lights in 40 streets</span> because people said that they did not feel safe after dark.</p>''',
   qs='''<div class="notes"><h3>The Street Score project</h3><ul><li>Scores are given by the {1} of each street</li><li>Happens every {2} years</li><li>The questionnaire has {3} questions</li><li>People also describe the {4} of their street</li><li>Older people often answer on {5}</li></ul><p><b>The map helps:</b></p><ul><li>families to choose a home</li><li>people who want to open a {6}</li><li>the council to make streets better, for example with new {7}</li></ul></div>''',
   ans=[['residents'],['three','3'],['10','ten'],['smell'],['paper'],['business'],['lights']],
   ex=['given by = asks them to judge: <b>residents</b>.','<b>three</b> years.','just <b>10</b> questions.','describe = write a few words about: <b>smell</b>.','older people = older residents: <b>paper</b>.','open a new <b>business</b>.','new <b>lights</b>.']),
  dict(t='page', boo='write', group='Writing Task 1', title='Writing Task 1 – Hai đoạn thân bài', sub='Công thức 10, 11, 12 · tiếp tục Port Marina',
   say='Mở bài và Overview đã xong ở Day 3. Giờ mình viết tiếp phần có con số!',
   blocks=[
    dict(b='chart', chart=BAR1),
    dict(b='text', html='<h3>✂️ Chia số liệu thành hai nhóm</h3><div class="two"><div class="g1"><b>Thân bài 1: nhóm cao</b><br>Swimming 38% · Eating out 24%</div><div class="g2"><b>Thân bài 2: nhóm còn lại</b><br>Shopping 18% · Visiting museums 12% · Cycling 8%</div></div>'),
    dict(b='formula', no=10, items=[
      ['theo sau là', 'A accounts for X%, followed by B at Y%', 'Swimming accounts for 38%, **followed by** eating out **at** 24%.', 'Xếp thứ tự từ cao xuống thấp'],
      ['so với', 'The figure for A is X%, compared with Y% for B', 'The figure for shopping is 18%, **compared with** 12% **for** visiting museums.', 'So sánh hai con số cụ thể'],
      ['Mở đoạn', 'Looking first at … , / Regarding … ,', '**Looking first at** the most popular activities, … · **Regarding** the other activities, …', 'Đặt ở đầu mỗi thân bài']]),
    dict(b='mcq', tag='Phần A', title='Chọn đáp án đúng', qs=[
      ['Swimming accounts for 38%, ___ eating out at 24%.', ['following by', 'followed by', 'follow'], 1, '<b>followed by</b> + tên hạng mục + at + số.'],
      ['The figure for shopping is 18%, compared ___ 8% for cycling.', ['with', 'for', 'at'], 0, '<b>compared with</b>.'],
      ['___ the other activities, shopping accounts for 18%.', ['Looking', 'Regard', 'Regarding'], 2, '<b>Regarding</b> + danh từ, có dấu phẩy phía sau.'],
      ['Nhóm nào nên viết ở thân bài 1?', ['Cycling và shopping', 'Swimming và eating out', 'Visiting museums và swimming'], 1, 'Hai con số cao nhất đi cùng nhau.']]),
    dict(b='cloze', tag='Phần B', title='Hoàn thành hai thân bài', bank=['accounts for','at','compared with','followed by','Looking first at','Regarding','which is','while'],
     text='<p>[[Looking first at]] the most popular activities, swimming [[accounts for]] 38% of visitors’ choices, [[which is]] the highest figure. It is [[followed by]] eating out at 24%.</p><p>[[Regarding]] the other activities, the figure for shopping is 18%, [[compared with]] 12% for visiting museums. Finally, cycling has the lowest percentage, [[at]] 8%, [[while]] all the other activities are above 10%.</p>'),
    dict(b='write', tag='Phần C', title='Viết hai thân bài của em', min=60, task='<p>Write <b>two body paragraphs</b> for the Port Marina chart. Start with <b>Looking first at …</b> and <b>Regarding …</b>.</p>',
      check=['Mỗi đoạn có 2 đến 3 câu', 'Đủ 5 con số của biểu đồ', 'Dùng ít nhất 3 trong các cụm: followed by, compared with, while, which is'],
      model='<p>Looking first at the most popular activities, swimming accounts for 38% of visitors’ choices, which is the highest figure. Eating out is in second place, at 24%, which is nearly a quarter of visitors’ choices.</p><p>Regarding the other activities, shopping accounts for 18%, followed by visiting museums at 12%. The figure for cycling is only 8%, compared with 38% for the most popular activity, swimming.</p>'),
   ]),
  dict(t='page', boo='speak', group='Speaking Part 2', title='Speaking Part 2 – My hometown', sub='Useful markers cho bài nói 2 phút',
   say='Thẻ hôm nay dùng lại ý của Part 1 Day 1 và Day 2, nên em đã có sẵn ý rồi.',
   blocks=[
    dict(b='cue', title='Describe your hometown.', points=['where it is', 'what it is famous for', 'what the people there are like'], last='why you like or dislike living there',
      rows=[
       ['Where', 'Trả lời thẳng', 'My hometown is a small town on the outskirts of a big city in the south of Vietnam.'],
       ['Famous', 'Trả lời thẳng', 'It is famous for its fruit gardens and historic temples.'],
       ['People', 'Trả lời thẳng', 'The locals are friendly and have a relaxed lifestyle.'],
       ['A', 'There are many reasons why …', 'There are many reasons why I like living there.'],
       ['I', 'Talking about …', 'Talking about daily life, the cost of living is low, and the neighbourhood is very safe.'],
       ['M', 'If you’d ask me, I find …', 'If you’d ask me, I find it a wonderful place for children.'],
       ['E', 'Looking back, …', 'Looking back, I remember cycling to school with my best friend every day.'],
       ['E', 'As a result, …', 'These days, the town is getting bigger. As a result, public transport is improving.']]),
    dict(b='gap', tag='Thử tài', title='Điền marker', items=[
      ['[[Talking about]] food, my town has a good reputation. (mở phần I)', '<b>Talking about</b> + danh từ (food) mở ra điều sắp kể, sau đó có dấu phẩy.'],
      ['[[Looking back]], I had a happy childhood there. (nhớ lại)', 'had a happy childhood là chuyện đã qua nên dùng <b>Looking back</b>.'],
      ['New shops are opening. [[As a result]], there are more jobs. (kết quả)', 'Có thêm cửa hàng nên có thêm việc làm: câu sau là kết quả, dùng <b>As a result</b>.']]),
    dict(b='timer'),
   ]),
 ],
 hw=[
  dict(t='page', boo='spell', group='Vocabulary + Grammar', title='Ôn từ vựng – Moving to a university city', sub='8 từ mới và 4 từ đã học',
   say='Đây là đoạn văn cuối trước bài ôn của Unit. Cố lên!',
   blocks=[
    dict(b='cloze', tag='Phần A', title='Điền từ trong khung', bank=['affordable','available','campus','citizens','climate','cost of living','cultural','neighbourhood','public transport','questionnaire','satisfied','survey'],
     text='<p>Last month, my university did a [[survey]] about student life. We answered 15 questions in an online [[questionnaire]]. I said that I was [[satisfied]] with the city because life here is easy.</p><p>First, the [[cost of living]] is low. I found an [[affordable]] room in a quiet [[neighbourhood]], and it is only ten minutes from the [[campus]]. Second, [[public transport]] is good, and bikes are [[available]] at every station. The [[climate]] is cool, so I can walk a lot. Finally, there are many [[cultural]] events, such as concerts and festivals. Some of them are free for all [[citizens]] of the city.</p>'),
    dict(b='mcq', tag='Phần B', title='Từ đồng nghĩa trong đề IELTS', qs=[
      ['Rents are not too high.', ['Rents are affordable.', 'Rents are crowded.', 'Rents are diverse.'], 0, 'not too high = affordable.'],
      ['people who live in an area', ['strangers', 'residents', 'landladies'], 1, 'people who live there = residents, locals.'],
      ['Students do not pay.', ['It is free for students.', 'It is available to students.', 'It is near the campus.'], 0, 'do not pay = free.'],
      ['the buses and trains', ['parking space', 'public transport', 'health care'], 1, 'buses and trains = public transport.']])]),
  dict(t='page', boo='write', group='Writing + Grammar', title='Writing – Brookfield (phần 2)', sub='Viết tiếp thân bài cho biểu đồ của Day 3',
   say='Mở lại mở bài và Overview em viết ở Day 3. Hôm nay mình viết nốt!',
   blocks=[
    dict(b='chart', chart=HB1),
    dict(b='gap', tag='Bước 1', title='Nhớ lại Day 3', items=[
      ['The bar chart [[illustrates|shows]] why people move to Brookfield.', 'The bar chart là số ít, có s.'],
      ['[[Overall]], jobs are the most common reason, while family is the least common.', 'Câu nêu điểm nổi bật nhất và không có số liệu là Overview, mở đầu bằng <b>Overall</b>.']]),
    dict(b='gap', tag='Bước 2', title='Hoàn thành câu bằng công thức 10–12', items=[
      ['Jobs account for 36%, [[followed]] by cheaper homes [[at]] 28%.', 'Hạng mục đứng sau đi với <b>followed by</b>, con số của nó đi với <b>at</b>.'],
      ['The figure for good schools is 19%, [[compared]] with 10% [[for]] beautiful scenery.', '<b>compared with</b> + con số, rồi <b>for</b> + tên hạng mục.'],
      ['[[Regarding]] the other reasons, good schools account for 19%.', '<b>Regarding</b> + danh từ giúp chuyển sang nhóm số liệu còn lại.']]),
    dict(b='uj', tag='Bước 3', title='Sắp xếp thành câu đúng', items=[
      ['Jobs account for 36%, followed by cheaper homes at 28%.', 'Thân bài 1'],
      ['The figure for beautiful scenery is 10%, compared with 7% for family.', 'Thân bài 2']]),
    dict(b='write', tag='Bước 4', title='Viết hai thân bài', min=60, task='<p>Write <b>two body paragraphs</b> for the Brookfield chart. Group 1: jobs and cheaper homes. Group 2: good schools, beautiful scenery and family.</p>',
      check=['Mở đoạn bằng <b>Looking first at</b> và <b>Regarding</b>', 'Đủ 5 con số', 'Có <b>followed by</b> và <b>compared with</b>'],
      model='<p>Looking first at the most common reasons, jobs account for 36%, which is the highest figure. They are followed by cheaper homes at 28%, or just over a quarter of the answers.</p><p>Regarding the other reasons, good schools account for 19%, while beautiful scenery accounts for 10%. Family has the lowest percentage, at only 7%, compared with 36% for the most common reason, jobs.</p>')]),
  dict(t='dict', title='Which city is best?', segs=[
    [['Nam', 'Which city do you want to [[study]] in?'], ['Lucy', 'I like Port Dale because it has a warm [[climate]].']],
    [['Nam', 'But the [[cost]] of living is lower in Norwick.']],
    [['Lucy', 'That’s true. Rooms near the [[campus]] are very [[affordable]].']],
    [['Nam', 'And the [[library]] is open all night. It’s great for [[exams]].']],
    [['Lucy', 'Halden has the best [[museums]], but the [[rent]] is too high.']],
    [['Nam', 'So let’s make a list and [[compare]] all [[three|3]] cities.']]]),
 ],
 book='WB trang 10–11 (Writing)', app='Speaking trên app: Part 2, quê hương, có markers',
 extra=[['L','Holiday cottage booking','https://www.liveworksheets.com/worksheet/en/language-arts-vocabulary/8484602'],['R','The Dead Sea Scrolls','../ielts-cambridge/c17t2p1/'],['L','Campsites','https://www.liveworksheets.com/worksheet/en/language-arts-vocabulary/8492020'],['R','Why we need to protect polar bears','../ielts-cambridge/c16t1p1/'],['L','City transport lost property','../ielts-listening-dang-2/bai-5/'],['R','The coconut palm','../ielts-cambridge/c13t3p1/']],
))

# ======================================================================= DAY 5
DAYS.append(dict(
 day=5, mins=[8, 7, 15, 40, 20], title='Ghép tất cả thành bài hoàn chỉnh', en='Unit 1 Challenge', boo='trophy',
 pages='Sửa WB trang 6–11 · ôn toàn bộ Unit 1',
 path=['12 công thức · hai thân bài · hai thẻ Part 2', 'Trò chơi ôn từ · viết trọn bài trong 20 phút · nâng band Speaking', 'Unit 2: kể chuyện ngày xưa và viết Task 2'],
 cls=[
  dict(t='flash', vocab=vv('lifestyle','reputation','crime rate','outskirts','scenery','stranger','newcomer','accommodation','available','citizen','income','diverse','cost of living','affordable','neighbourhood'), topic='15 từ quan trọng nhất của Unit 1', old=15),
  dict(t='match'),
  dict(t='page', boo='stars', group='Review', title='Thử thách 12 công thức', sub='Tất cả công thức Writing của Unit 1 trong một trò chơi',
   say='Mỗi câu là một công thức em đã học từ Day 1 đến Day 4. Xem em nhớ được mấy câu!',
   blocks=[
    dict(b='gap', tag='Day 1 + 2', title='Công thức 1–7', items=[
      ['30% [[of]] citizens [[live]] (live) on the outskirts.', 'Công thức 1: X% of + số nhiều + V.'],
      ['The [[percentage]] of people who rent their homes is 40%.', 'Công thức 2: có the và of, không có số đi kèm nên dùng <b>percentage</b>.'],
      ['24% is nearly a [[quarter]].', 'Công thức 3: 24% thấp hơn 25% một chút nên nói nearly a <b>quarter</b>.'],
      ['Food accounts [[for]] 45% of the cost of living.', 'Công thức 4: account luôn đi với <b>for</b> rồi đến con số.'],
      ['Food has the highest percentage, [[at]] 45%.', 'Công thức 5: con số sau highest percentage đi với <b>at</b>.'],
      ['Food accounts for 45%, [[while]] clothes account for 5%.', 'Công thức 6: hai số liệu trái ngược được nối bằng <b>while</b>.'],
      ['Clothes account for 5%, which [[is]] the lowest figure.', 'Công thức 7: which thay cho một con số nên động từ là <b>is</b>.']]),
    dict(b='gap', tag='Day 3 + 4', title='Công thức 8–12', items=[
      ['The pie chart [[illustrates]] how people spend their income. (shows)', 'Công thức 8: the pie chart là số ít nên <b>illustrates</b> có s.'],
      ['[[Overall]], food is the biggest cost, while clothes are the smallest.', 'Công thức 9: câu nêu ý chung, không có số liệu, mở đầu bằng <b>Overall</b>.'],
      ['Food accounts for 45%, [[followed]] by rent at 30%.', 'Công thức 10: <b>followed by</b> + hạng mục xếp sau + at + con số.'],
      ['The figure for rent is 30%, [[compared]] with 12% for transport.', 'Công thức 11: <b>compared with</b> + con số + for + tên hạng mục.'],
      ['[[Regarding]] the other costs, transport accounts for 12%.', 'Công thức 12: <b>Regarding</b> + danh từ để chuyển sang nhóm còn lại.']]),
    dict(b='mcq', tag='Tìm lỗi', title='Câu nào đúng?', qs=[
      ['', ['The percentage of newcomers are 20%.', 'The percentage of newcomers is 20%.', 'Percentage of newcomers is 20%.'], 1, 'Có the, động từ is.'],
      ['', ['Overall, the figure increases to 45%.', 'Overall, food is the biggest cost.', 'Overall, food accounts for 45%.'], 1, 'Biểu đồ tĩnh không có increase; Overview không có số.'],
      ['', ['The city is having a good reputation.', 'The city have a good reputation.', 'The city has a good reputation.'], 2, 'have = có, không dùng -ing.']]),
   ]),
  dict(t='page', boo='write', group='Writing Task 1', title='Writing Task 1 – Bài thi 20 phút', sub='Biểu đồ mới Riverton · tự viết trọn bài',
   say='Em đã có đủ 4 phần: mở bài, Overview, thân bài 1, thân bài 2. Bắt đầu nhé!',
   blocks=[
    dict(b='timer', mins=20, title='Đồng hồ 20 phút'),
    dict(b='text', html='<h3>📋 Đề bài</h3><p class="task">You should spend about 20 minutes on this task.</p><p class="task"><b>The bar chart below shows the percentage of residents in Riverton who do most of their shopping in each type of place.</b></p><p class="task"><b>Summarise the information by selecting and reporting the main features, and make comparisons where relevant.</b></p><p class="task">Write at least 150 words.</p>'),
    dict(b='chart', chart=BAR2),
    dict(b='write', tag='Viết', title='Bài viết của em', min=150, task='<p>Introduction → Overview → Body 1 (Looking first at …) → Body 2 (Regarding …)</p>',
      check=['Đủ 4 đoạn và ít nhất 150 từ', 'Mở bài đổi từ của đề; Overview không có số', 'Dùng ít nhất 6 trong 12 công thức', 'Không dùng increase, decrease, rise, fall', 'Đã đọc lại để sửa s / es và the'],
      model='<p>The bar chart illustrates where people who live in Riverton usually do their shopping.</p><p>Overall, supermarkets are the most popular place to shop, while corner shops are the least popular. It is also clear that more residents choose local markets than online shops.</p><p>Looking first at the most popular places, supermarkets account for 42% of residents’ choices, which is the highest figure on the chart. They are followed by local markets at 26%, or just over a quarter of residents. This means that more than two thirds of people in Riverton shop at a supermarket or a local market.</p><p>Regarding the other places, 17% of residents do most of their shopping online. The figure for shopping centres is lower, at 11%. Corner shops have the lowest percentage, at only 4%, compared with 42% for supermarkets. In other words, the percentage of residents who use supermarkets is more than ten times higher than the percentage of residents who use corner shops, which is a very big difference.</p>'),
   ]),
  dict(t='page', boo='speak', group='Speaking', title='Speaking – Nâng band', sub='Thay từ quen bằng từ của Unit 1',
   say='Câu trả lời của Day 1 đến Day 4 giữ nguyên ý, chỉ thay từ cho hay hơn.',
   blocks=[
    dict(b='upgrade', rows=[
      ['People here live slowly.', 'The locals have a <b>relaxed lifestyle</b>.'],
      ['My house is far from the centre.', 'I live <b>on the outskirts</b> of the city.'],
      ['The view is very beautiful.', 'The <b>scenery</b> is <b>spectacular</b>.'],
      ['There are not many bad people.', 'The <b>crime rate</b> is low, so I feel safe.'],
      ['Things are not expensive.', 'The <b>cost of living</b> is <b>affordable</b>.'],
      ['Many people know my town for food.', 'My town <b>has a good reputation for</b> its food.']]),
    dict(b='gap', tag='Luyện', title='Nâng cấp câu bằng một từ của Unit 1', items=[
      ['Rooms here are cheap for students. → Rooms here are [[affordable]].', 'cheap là từ quen thuộc; <b>affordable</b> nghĩa là giá phải chăng, hợp với tiền thuê nhà.'],
      ['People from many countries live here. → The population is [[diverse]].', 'Có người từ nhiều nước: dân cư <b>diverse</b> (đa dạng).'],
      ['I live far from the centre. → I live on the [[outskirts]].', 'far from the centre = on the <b>outskirts</b>, luôn có the và s.'],
      ['People here don’t worry much. → People here have a [[relaxed]] lifestyle.', 'không lo lắng nhiều = lối sống <b>relaxed</b>.'],
      ['The area near my house is quiet. → My [[neighbourhood]] is quiet.', 'the area near my house gói gọn trong một từ: <b>neighbourhood</b>.']]),
    dict(b='text', html='<h3>🎤 Nói theo cặp</h3><p>Chọn <b>một câu Part 1</b> và <b>một thẻ Part 2</b> của Unit 1. Bạn nghe đếm số từ mới: ít nhất <b>5 từ của Unit 1</b> và <b>3 markers</b>.</p><ol class="cues"><li>What do you like about the area where you live?</li><li>How is your area changing?</li><li>Describe a place that you would recommend to visitors.</li><li>Describe your hometown.</li></ol>'),
    dict(b='timer'),
   ]),
 ],
 hw=[
  dict(t='page', boo='quiz', group='Vocabulary + Grammar', title='Unit 1 – Kiểm tra cuối Unit', sub='20 câu: từ vựng, ngữ pháp, công thức',
   say='Đây là bài kiểm tra nhỏ của Unit 1. Làm một mạch, không xem lại bài nhé!',
   blocks=[
    dict(b='mcq', tag='Phần A', title='Từ vựng', qs=[
      ['The city has a good ___ for its festivals.', ['reputation', 'income', 'climate'], 0, 'have a good <b>reputation</b> for + điều nổi tiếng. income là thu nhập, climate là khí hậu.'],
      ['We live on the ___ of the city, far from the centre.', ['locals', 'outskirts', 'scenery'], 1, 'far from the centre là gợi ý: on the <b>outskirts</b> of.'],
      ['All children have ___ to free education.', ['survey', 'rent', 'access'], 2, 'have <b>access</b> to + dịch vụ: được sử dụng dịch vụ đó.'],
      ['Students want ___ rooms because they have little money.', ['affordable', 'crowded', 'industrial'], 0, 'have little money là gợi ý: cần phòng giá phải chăng, <b>affordable</b>.'],
      ['Is this apartment still ___ in August?', ['satisfied', 'available', 'lively'], 1, 'Hỏi căn hộ còn trống không: <b>available</b>. satisfied và lively không hợp nghĩa.'],
      ['Many ___ find it hard to make friends in the first month.', ['newcomers', 'landladies', 'climates'], 0, 'in the first month là gợi ý: người mới đến, <b>newcomers</b>.'],
      ['The ___ is low, so people feel safe at night.', ['cost of living', 'crime rate', 'public transport'], 1, 'crime rate thấp nên thấy an toàn.'],
      ['The population is ___: people come from 50 countries.', ['relaxed', 'historic', 'diverse'], 2, 'people come from 50 countries là gợi ý: <b>diverse</b> (đa dạng).']]),
    dict(b='gap', tag='Phần B', title='Chia động từ', items=[
      ['My city [[has]] (have) a lively night market.', 'have nghĩa là có nên không dùng -ing; my city là số ít: <b>has</b>.'],
      ['They [[are building]] (build) a new campus at the moment.', 'at the moment cho biết việc đang diễn ra: <b>are building</b>.'],
      ['Many citizens [[use]] (use) public transport every day.', 'every day là thói quen, citizens là số nhiều nên dùng <b>use</b>.'],
      ['The town [[is becoming]] (become) more crowded these days.', 'these days cho biết sự thay đổi đang diễn ra: <b>is becoming</b>.'],
      ['Tourists [[love]] (love) the spectacular scenery.', 'love chỉ cảm xúc nên không dùng -ing; chủ ngữ số nhiều nên viết <b>love</b>.']]),
    dict(b='gap', tag='Phần C', title='Công thức Writing', items=[
      ['Parks account [[for]] 20%.', 'account luôn đi với <b>for</b> rồi đến con số.'],
      ['The percentage of people who cycle [[is]] 15%.', 'Chủ ngữ là the percentage nên luôn dùng <b>is</b>.'],
      ['Hotels account for 50%, [[followed]] by campsites at 30%.', 'Hạng mục xếp sau đi với <b>followed by</b>, con số đi với at.'],
      ['The figure for hotels is 50%, [[compared]] with 30% for campsites.', 'So sánh hai con số: <b>compared with</b> 30% for campsites.'],
      ['[[Overall]], hotels are the most popular choice.', 'Câu nêu ý chung và không có con số nên mở đầu bằng <b>Overall</b>.'],
      ['Campsites account for 30%, [[while]] hotels account for 50%.', 'Hai số liệu trái ngược nhau được nối bằng <b>while</b>, phía trước có dấu phẩy.'],
      ['Hotels have the highest percentage, [[at]] 50%.', 'Con số đi sau highest percentage dùng giới từ <b>at</b>.']])]),
  dict(t='page', boo='write', group='Writing + Grammar', title='Writing – Fairview (trọn bài)', sub='Tự viết trọn bài thứ hai, 20 phút',
   say='Lần này không có gợi ý. Em làm được mà!',
   blocks=[
    dict(b='timer', mins=20, title='Đồng hồ 20 phút'),
    dict(b='text', html='<h3>📋 Đề bài</h3><p class="task"><b>The bar chart below shows the percentage of residents in Fairview who choose each thing as what they like most about their city.</b></p><p class="task"><b>Summarise the information by selecting and reporting the main features, and make comparisons where relevant.</b></p><p class="task">Write at least 150 words.</p>'),
    dict(b='chart', chart=HB2),
    dict(b='write', tag='Viết', title='Bài viết của em', min=150, task='<p>Write a complete report in four paragraphs.</p>',
      check=['Đủ 4 đoạn và ít nhất 150 từ', 'Overview không có số', 'Đủ 5 con số trong hai thân bài', 'Dùng ít nhất 6 công thức', 'Đã sửa các lỗi cô chữa trên lớp'],
      model='<p>The bar chart illustrates what people who live in Fairview like most about their city.</p><p>Overall, the friendly people are the most popular thing about the city, while public transport is the least popular. It is also clear that food is very important to the residents of Fairview.</p><p>Looking first at the most popular choices, friendly people account for 34% of the answers, which is the highest figure on the chart. They are followed by local food at 27%, or just over a quarter of the answers. Together, these two choices account for more than 60% of the total.</p><p>Regarding the other choices, a fifth of residents like the parks most. The figure for festivals is 13%, compared with 20% for parks. Finally, public transport has the lowest percentage, at only 6%. This means that very few people think that the buses and trains are the best thing about Fairview, while more than five times as many residents choose the friendly people.</p>')]),
  dict(t='dict', title='Unit 1 in one minute', segs=[
    [['Lily', 'In Unit 1, I learned how to [[describe]] my hometown.']],
    [['Lily', 'I live in a quiet [[neighbourhood]] with friendly [[locals]].']],
    [['Lily', 'The [[scenery]] is spectacular, and the crime [[rate]] is low.']],
    [['Lily', 'I can also write about a [[chart]] with five [[numbers]].']],
    [['Lily', '[[Overall]], the first unit was not very [[difficult]].']],
    [['Lily', 'In Unit 2, I am going to talk about [[people]] in the [[past]].']]]),
 ],
 book='Sửa lại các câu sai trong WB trang 6–11', app='Speaking trên app: Part 1 và Part 2, dùng từ nâng band',
 extra=[['L','Junior cycle camp','https://www.liveworksheets.com/worksheet/en/language-arts-vocabulary/8494384'],['R','The thylacine','../ielts-cambridge/c17t3p1/'],['L','Electricity account','../ielts-listening-dang-2/bai-26/'],['R','Earthquakes','../ielts-reading/bai-32/']],
))
