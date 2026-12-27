"""Họ từ (word family) và collocation trên flashcard, cùng bài tập Use of English kiểu FCE.
FAM: từ trên thẻ -> (các dạng cùng họ, các cụm hay đi cùng), mỗi mục ghi «tiếng Anh = nghĩa tiếng Việt» (nghĩa hiện sẵn cạnh mục đó ở mặt sau thẻ và trong bản in). Mỗi từ tối đa 3 dạng và 2 cụm, chỉ lấy dạng hay gặp ở mức 4.0–5.5;
     từ không có họ từ hữu ích thì để trống phần đầu. Các dạng này không tính là từ mới (Matching, Dictation không đổi).
USE: Day -> trang «Use the words» trên lớp, ngay sau Matching (5 phút, 10 câu theo chủ đề của Day): (phrasal verb của Day, 4 câu chọn từ đi cùng + 4 câu chọn dạng từ + 2 câu tự đổi dạng từ).
     Thời gian lấy từ Flashcards và Matching nên buổi học vẫn đủ 90 phút.
PARTC: Day -> 10 câu «Word family and collocations» ở trang Vocabulary review của bài về nhà (5 câu đổi dạng từ, 5 câu chọn từ đi cùng).
UOE: buổi ôn cuối Unit -> trang «Use of English» ở bài về nhà: Part A Multiple-choice cloze (kiểu FCE Part 1), Part B Word formation (kiểu FCE Part 3).
Chữ trên web là tiếng Anh, chỉ phần giải thích đáp án là tiếng Việt."""

FAM = {
 # Unit 1 · Day 1
 'lifestyle': ('', 'a healthy lifestyle = lối sống lành mạnh · a relaxed lifestyle = lối sống thư thả'),
 'reputation': ('', 'have a good reputation for = có tiếng tốt về · a bad reputation = tiếng xấu'),
 'crime rate': ('crime n = tội phạm, tội ác · criminal n = kẻ phạm tội', 'a low crime rate = tỉ lệ tội phạm thấp · a high crime rate = tỉ lệ tội phạm cao'),
 'outskirts': ('', 'on the outskirts of the city = ở vùng ven thành phố'),
 'locals': ('local adj = thuộc địa phương · locally adv = tại địa phương', 'friendly locals = người địa phương thân thiện · local food = món ăn địa phương'),
 'lively': ('life n = cuộc sống · live v = sống', 'a lively market = khu chợ nhộn nhịp · a lively atmosphere = không khí sôi động'),
 'crowded': ('crowd n = đám đông · overcrowded adj = quá đông đúc', 'crowded streets = đường phố đông đúc · crowded with tourists = đông nghẹt khách du lịch'),
 'industrial': ('industry n = ngành công nghiệp', 'an industrial area = khu công nghiệp · an industrial city = thành phố công nghiệp'),
 'historic': ('history n = lịch sử · historian n = nhà sử học · historical adj = thuộc về lịch sử', 'historic buildings = các tòa nhà cổ · a historic town = thị trấn cổ'),
 'scenery': ('', 'beautiful scenery = phong cảnh đẹp · mountain scenery = phong cảnh núi non'),
 'spectacular': ('spectacularly adv = một cách ngoạn mục', 'a spectacular view = quang cảnh ngoạn mục · spectacular scenery = phong cảnh hùng vĩ'),
 'public transport': ('transport v = vận chuyển · transportation n = sự vận chuyển, giao thông', 'use public transport = dùng phương tiện công cộng · go by public transport = đi bằng phương tiện công cộng'),
 # Day 2
 'newcomer': ('', 'welcome newcomers = chào đón người mới đến · a newcomer to the city = người mới đến thành phố'),
 'stranger': ('strange adj = lạ, kỳ lạ · strangely adv = một cách kỳ lạ', 'a complete stranger = người hoàn toàn xa lạ · talk to strangers = nói chuyện với người lạ'),
 'relaxed': ('relax v = thư giãn · relaxing adj = giúp thư giãn · relaxation n = sự thư giãn', 'feel relaxed = cảm thấy thoải mái · a relaxed lifestyle = lối sống thư thả'),
 'in a hurry': ('hurry v = vội, làm gấp', 'be in a hurry = đang vội · leave in a hurry = vội vã rời đi'),
 'accommodation': ('accommodate v = cung cấp chỗ ở', 'look for accommodation = tìm chỗ ở · cheap accommodation = chỗ ở giá rẻ'),
 'fully equipped': ('equip v = trang bị · equipment n = thiết bị', 'a fully equipped kitchen = nhà bếp đầy đủ tiện nghi'),
 'available': ('availability n = sự có sẵn · unavailable adj = không có sẵn', 'available in July = còn trống vào tháng 7 · available for students = dành sẵn cho sinh viên'),
 'parking space': ('park v = đậu xe · parking n = việc đậu xe, chỗ đậu xe', 'find a parking space = tìm chỗ đậu xe · a free parking space = chỗ đậu xe còn trống'),
 # Day 3
 'citizen': ('citizenship n = quyền công dân, quốc tịch', 'a citizen of Vietnam = công dân Việt Nam · senior citizens = người cao tuổi'),
 'have access to': ('access n = quyền sử dụng, lối vào · accessible adj = dễ tiếp cận', 'have access to clean water = được dùng nước sạch · easy access = dễ dàng tiếp cận'),
 'health care': ('health n = sức khỏe · healthy adj = khỏe mạnh, lành mạnh · unhealthy adj = không lành mạnh', 'free health care = chăm sóc y tế miễn phí · good health care = dịch vụ y tế tốt'),
 'diverse': ('diversity n = sự đa dạng', 'a diverse population = dân cư đa dạng · diverse cultures = các nền văn hóa đa dạng'),
 'income': ('', 'a low income = thu nhập thấp · a monthly income = thu nhập hằng tháng'),
 'survey': ('survey v = khảo sát', 'do a survey = làm khảo sát · according to the survey = theo khảo sát'),
 'landlady': ('landlord n = ông chủ nhà', 'pay the landlady = trả tiền cho bà chủ nhà · a kind landlady = bà chủ nhà tốt bụng'),
 'rent': ('rent v = thuê', 'pay the rent = trả tiền thuê nhà · high rent = tiền thuê cao'),
 # Day 4
 'cost of living': ('cost v = có giá, tốn · costly adj = tốn kém', 'a high cost of living = chi phí sinh hoạt cao · the rising cost of living = chi phí sinh hoạt tăng'),
 'affordable': ('afford v = đủ tiền chi trả · unaffordable adj = quá đắt, không kham nổi', 'affordable housing = nhà ở giá phải chăng · at an affordable price = với giá phải chăng'),
 'climate': ('', 'a mild climate = khí hậu ôn hòa · a hot climate = khí hậu nóng'),
 'campus': ('', 'live on campus = sống trong khuôn viên trường · the university campus = khuôn viên trường đại học'),
 'cultural': ('culture n = văn hóa · culturally adv = về mặt văn hóa', 'cultural events = sự kiện văn hóa · cultural activities = hoạt động văn hóa'),
 'neighbourhood': ('neighbour n = hàng xóm · neighbouring adj = lân cận, bên cạnh', 'a quiet neighbourhood = khu phố yên tĩnh · in my neighbourhood = trong khu phố của tôi'),
 'questionnaire': ('question n = câu hỏi', 'fill in a questionnaire = điền phiếu khảo sát · complete a questionnaire = hoàn thành phiếu khảo sát'),
 'satisfied': ('satisfy v = làm hài lòng · satisfaction n = sự hài lòng · dissatisfied adj = không hài lòng', 'be satisfied with = hài lòng với · satisfied customers = khách hàng hài lòng'),
}

def of(words):
    """{từ: [[['history', 'n', 'lịch sử'], …], [['historic buildings', 'các tòa nhà cổ'], …]]} cho các từ có trên trang; nghĩa tiếng Việt đứng cạnh từng dạng, từng cụm"""
    out = {}
    for w in words:
        if w in FAM:
            f, c = (([y.strip() for y in x.split(' = ')] for x in t.split(' · ')) if t else [] for t in FAM[w])
            out[w] = [[x[0].rsplit(' ', 1) + [x[1]] for x in f], [list(x) for x in c]]
            assert all(len(x) == 3 for x in out[w][0]) and all(len(x) == 2 for x in out[w][1]), w
    return out

R_U = '👉 Questions 1–4: choose the word that goes with the other words. Questions 5–8: choose the right form. Questions 9–10: change the word in CAPITALS.'
USE = {
 1: {'pv': ('grow up', 'to be a child in a place and become an adult there', 'I grew up in Hue, but now I live in Da Nang.', 'lớn lên'), 'mins': (10, 5, 5),
     'qs': [
      ('My city has a good reputation ___ its seafood.', 'for|of|with|about', '<b>have a good reputation for</b> + điều làm nơi đó nổi tiếng.'),
      ('We live ___ the outskirts of the city, far from the centre.', 'on|in|at|by', 'Luôn nói <b>on the outskirts of</b>.'),
      ('The beach is crowded ___ tourists in summer.', 'with|of|by|from', '<b>crowded with</b>: đông nghẹt người nào đó.'),
      ('My father works in a factory in an industrial ___ of the city.', 'area|place|land|room', 'Cụm cố định: <b>an industrial area</b>, khu công nghiệp.'),
      ('Tourists love the ___ buildings in the old town.', 'historic|history|historian|historically', 'Trước danh từ buildings cần tính từ: <b>historic</b>.'),
      ('The ___ are very friendly to visitors.', 'locals|local|locally|location', 'Sau the và trước are cần danh từ số nhiều chỉ người: <b>locals</b>.'),
      ('There is a lot of heavy ___ in the north of the city.', 'industry|industrial|industries|industrially', 'Sau a lot of heavy cần danh từ không đếm được: <b>industry</b>.'),
      ('The view from the bridge is ___ beautiful at night.', 'spectacularly|spectacular|spectacle|spectacles', 'Bổ nghĩa cho tính từ beautiful cần trạng từ: thêm <b>-ly</b>.'),
      ('The buses are always [[crowded|overcrowded]] at eight o’clock. (CROWD)', 'Sau are always cần tính từ: crowd thêm <b>-ed</b>.'),
      ('I [[grew]] up in a small town near the sea, but I moved to the city last year. (GROW)', 'Phrasal verb <b>grow up</b>: lớn lên. Việc đã qua nên dùng quá khứ: grew.'),
     ]},
}

R_C = '🔤 Questions 1–5: change the word in CAPITALS so that it fits the gap. Questions 6–10: choose the word that goes with the other words.'
PARTC = {
 1: [
  ('There are many factories here, so it is an [[industrial]] city. (INDUSTRY)', 'Trước danh từ city cần tính từ: industry đổi thành <b>industrial</b>.'),
  ('A big [[crowd]] is waiting outside the stadium. (CROWDED)', 'Sau a big cần danh từ: <b>crowd</b>, đám đông.'),
  ('My uncle is a [[historian]]. He writes books about our town. (HISTORY)', 'Chỉ người nghiên cứu lịch sử: <b>historian</b>.'),
  ('These vegetables are grown [[locally]], on farms near the town. (LOCAL)', 'Bổ nghĩa cho động từ grown cần trạng từ: local thêm <b>-ly</b>.'),
  ('The police are looking for the [[criminal]] who stole the car. (CRIME)', 'Người phạm tội là <b>criminal</b>; crime là tội, vụ phạm tội.'),
  ('People here eat well and walk a lot. They have a healthy ___.', 'lifestyle|living|lifetime|live', 'Cụm cố định: <b>a healthy lifestyle</b>, lối sống lành mạnh.'),
  ('The night market has a lively ___, with music and street food.', 'atmosphere|weather|climate|air', '<b>a lively atmosphere</b>: không khí sôi động. Weather và climate chỉ thời tiết, khí hậu.'),
  ('Most people ___ public transport to get to work.', 'use|make|do|drive', '<b>use public transport</b>. Không nói make hay do; drive chỉ đi với xe mình tự lái.'),
  ('The crime rate here is very ___, so people feel safe.', 'low|small|little|short', 'Với rate dùng <b>low</b> và high, không dùng small hay little.'),
  ('From the top of the hill, there is a spectacular ___ of the sea.', 'view|look|scene|watch', '<b>a spectacular view of</b>: cảnh nhìn thấy từ một chỗ.'),
 ],
}

UOE = {
 5: {'title': 'Use of English – Unit 1', 'sub': 'Collocations and word families from Day 1 to Day 4 · 20 questions',
     'say': 'Read the whole text first. Then look at the words before and after each gap.',
     'a': {'name': 'My first month in Da Lat',
           'text': '<p>I {1} up in a small village, so moving to Da Lat was a big change. Before I arrived, I spent two weeks {2} for accommodation on the internet. In the end, I found a room {3} the outskirts of the city. I {4} the rent on the first day of every month, and the landlady is very kind.</p>'
                   '<p>Da Lat is famous for its cool climate and its mountain {5}. At weekends, the centre is {6} with tourists, but my neighbourhood is quiet. I am never {7} a hurry here.</p>'
                   '<p>Last week, the university asked all the newcomers to {8} in a questionnaire. Most of us are satisfied {9} our new life. The {10} of living is not too high, and students have access to a free library and a sports centre.</p>',
           'qs': [
            ('grew|went|got|came', 'Phrasal verb <b>grow up</b>: lớn lên.'),
            ('looking|finding|watching|seeing', 'Phrasal verb <b>look for</b>: tìm kiếm. Find không đi với for.'),
            ('on|in|at|by', 'Luôn nói <b>on the outskirts of</b>.'),
            ('pay|spend|give|buy', 'Cụm cố định: <b>pay the rent</b>, trả tiền thuê nhà.'),
            ('scenery|scene|nature|sight', 'Cụm cố định: <b>mountain scenery</b>, phong cảnh núi non.'),
            ('crowded|full|complete|heavy', '<b>crowded with</b> tourists. Full phải đi với of.'),
            ('in|on|at|with', 'Cụm cố định: <b>in a hurry</b>, đang vội.'),
            ('fill|write|put|make', 'Phrasal verb <b>fill in</b> a questionnaire: điền vào phiếu.'),
            ('with|of|about|for', '<b>satisfied with</b>: hài lòng với.'),
            ('cost|price|money|fee', 'Cụm cố định: <b>the cost of living</b>, chi phí sinh hoạt.'),
           ]},
     'b': {'name': 'The best small city?', 'eg': ('WIN', 'winner'),
           'text': '<p>Every year, a travel magazine asks its readers to vote for the best small city in the country. This year, the [[=WIN>winner]] is Hue.</p>'
                   '<p>Hue is one of the most [[HISTORY>historic|historical]] cities in Vietnam, and there are [[CULTURE>cultural]] events almost every month. Most of the food in its markets is grown [[LOCAL>locally]], so it is fresh and cheap. The centre is lively, but the streets are never too [[CROWD>crowded]].</p>'
                   '<p>Readers also like the prices. Hotels and restaurants are [[AFFORD>affordable]], even for students. Life is slow and [[RELAX>relaxed|relaxing]], and nobody is in a hurry. In the magazine’s survey, nine out of ten visitors were [[SATISFY>satisfied]] with their stay.</p>'
                   '<p>The writers also love the [[DIVERSE>diversity]] of the city’s food. Every [[NEIGHBOUR>neighbourhood]] has its own special dish. There is only one problem: in summer, cheap rooms are often [[AVAILABLE>unavailable]], so you should book early.</p>',
           'ex': [
            'Trước danh từ cities cần tính từ. <b>historic</b>: quan trọng trong lịch sử.',
            'Trước danh từ events cần tính từ: culture bỏ e rồi thêm <b>-al</b>.',
            'Bổ nghĩa cho động từ is grown cần trạng từ: local thêm <b>-ly</b>.',
            'Sau too cần tính từ: crowd thêm <b>-ed</b>.',
            'Sau are cần tính từ: afford thêm <b>-able</b>, nghĩa là vừa túi tiền.',
            'Sau slow and cần thêm một tính từ: <b>relaxed</b>. Relaxing cũng đúng.',
            '<b>be satisfied with</b>: satisfy đổi y thành i rồi thêm -ed.',
            'Sau the và trước of cần danh từ: diverse bỏ e rồi thêm <b>-ity</b>.',
            'Sau every cần danh từ số ít: neighbour thêm <b>-hood</b>.',
            'Phải đặt phòng sớm, nên nghĩa là không còn phòng: thêm tiền tố <b>un-</b>.',
           ]}},
}

import importlib as _il, os as _os, re as _re
for _f in sorted(_os.listdir(_os.path.dirname(_os.path.abspath(__file__))), key=lambda x: (len(x), x)):   # dữ liệu từng Unit: hotu_u2.py … hotu_u12.py
    if _re.fullmatch(r'hotu_u\d+\.py', _f):
        _m = _il.import_module(_f[:-3])
        for _a, _b in ((FAM, 'FAM'), (USE, 'USE'), (PARTC, 'PARTC'), (UOE, 'UOE')):
            _n = getattr(_m, _b, {}); assert not set(_a) & set(_n), (_f, _b, set(_a) & set(_n)); _a.update(_n)

def check(n, u, pc):
    """Mỗi Day: 4 câu chọn từ đi cùng + 4 câu chọn dạng từ + 2 câu tự đổi dạng từ; bài về nhà 5 câu đổi dạng từ + 5 câu chọn từ đi cùng."""
    gap = lambda q: len(q) == 2 and q[0].count('[[') == 1 and _re.search(r'\([A-Z][A-Z ]+\)$', q[0])
    mc = lambda q: len(q) == 3 and q[1].count('|') == 3 and len(set(q[1].split('|'))) == 4 and '___' in q[0] or len(q) == 3 and q[0].endswith('?')
    if u:
        q = u['qs']; assert len(q) == 10 and all(mc(x) for x in q[:8]) and all(gap(x) for x in q[8:]), ('USE', n, [i + 1 for i, x in enumerate(q) if not (mc(x) if i < 8 else gap(x))])
        assert len(u['pv']) == 4 and len(u['mins']) in (2, 3), ('USE pv/mins', n)
    if pc:
        assert len(pc) == 10 and all(gap(x) for x in pc[:5]) and all(mc(x) for x in pc[5:]), ('PARTC', n, [i + 1 for i, x in enumerate(pc) if not (gap(x) if i < 5 else mc(x))])
    if u and pc:
        s1, s2 = {x[0] for x in u['qs']}, {x[0] for x in pc}; assert not s1 & s2, ('trùng câu', n)

MISSING = []   # từ mới chưa có họ từ, collocation (để dò khi soạn)

def add(DAYS):
    for d in DAYS:
        n = d['day']; check(n, USE.get(n), PARTC.get(n))
        for x in d['cls']:
            if x['t'] == 'flash': MISSING.extend((n, v[0]) for v in x['vocab'][:len(x['vocab']) - x.get('old', 0)] if v[0] not in FAM)
        if n in USE:
            u = USE[n]; v, df, ex, vi = u['pv']; k = next(i for i, x in enumerate(d['cls']) if x['t'] == 'match') + 1
            page = {'t': 'page', 'boo': 'spell', 'group': 'Vocabulary', 'title': 'Vocabulary – Use the words', 'sub': 'Word families and collocations of today’s words · 10 questions', 'say': 'Good words travel with friends. Learn the friends, too!', 'blocks': [
                {'b': 'text', 'html': f'<div class="pv"><b>💡 Phrasal verb of the day</b><p><strong>{v}</strong> <em lang="vi">{vi}</em></p><p>= {df}</p><p><i>{ex}</i></p></div>'},
                {'b': 'set', 'tag': 'Use it', 'title': 'Use the words · 10 questions', 'r': R_U, 'qs': u['qs'], 'cls': ' o2'}]}
            m = d['mins']; assert sum(u['mins']) == m[k - 2] + m[k - 1], (n, m, u['mins']); d['mins'] = m[:k - 2] + list(u['mins']) + m[k:]
            if len(u['mins']) == 3: d['cls'] = d['cls'][:k] + [page] + d['cls'][k:]   # buổi đầu Unit (12 từ): Flashcards, Matching, Use the words
            else:   # buổi 8 từ: Use the words thế chỗ Matching trên lớp; Matching thành trò chơi cuối bài về nhà
                fl = next(x for x in d['cls'] if x['t'] == 'flash')
                d['hw'] = d['hw'] + [dict(d['cls'][k - 1], vocab=fl['vocab'], title='Matching game', sub='Match today’s words with their meanings', say='Do you still remember today’s words? Match them one more time!')]
                d['cls'] = d['cls'][:k - 1] + [page] + d['cls'][k:]
            for x in d['cls']:
                if x['t'] == 'page' and x['group'].startswith('Speaking'): x['say'] += ' Try to use two collocations from today’s cards.'
        if n in PARTC:
            p = next(x for x in d['hw'] if x['t'] == 'page' and x['title'].startswith(('Vocabulary review', 'Review – ')))
            p['blocks'] = p['blocks'] + [{'b': 'set', 'tag': 'Part C', 'title': 'Word families · 10 questions', 'r': R_C, 'qs': PARTC[n], 'cls': ' o2'}]
            p['sub'] += ' · word families'
        if n in UOE:
            u = UOE[n]; a, b = u['a'], u['b']
            page = {'t': 'page', 'boo': 'spell', 'group': 'Vocabulary', 'title': u['title'], 'sub': u['sub'], 'say': u['say'], 'blocks': [
                {'b': 'mcz', 'tag': 'Part A', 'title': f'Multiple-choice cloze · {len(a["qs"])} gaps', 'name': a['name'], 'text': a['text'], 'qs': a['qs']},
                {'b': 'wform', 'tag': 'Part B', 'title': f'Word formation · {len(b["ex"])} gaps', 'name': b['name'], 'text': b['text'], 'ex': b['ex']}]}
            k = next((i for i, x in enumerate(d['hw']) if x['t'] == 'page' and 'Test' in x['title']), -1) + 1
            d['hw'] = d['hw'][:k] + [page] + d['hw'][k:]
