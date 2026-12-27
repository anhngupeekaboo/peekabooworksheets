"""Họ từ (word family) và collocation trên flashcard, cùng bài tập Use of English kiểu FCE.
FAM: từ trên thẻ -> (các dạng cùng họ, các cụm hay đi cùng). Mỗi từ tối đa 3 dạng và 2 cụm, chỉ lấy dạng hay gặp ở mức 4.0–5.5;
     từ không có họ từ hữu ích thì để trống phần đầu. Các dạng này không tính là từ mới (Matching, Dictation không đổi).
USE: Day -> trang «Use the words» trên lớp, ngay sau Matching (5 phút, 10 câu theo chủ đề của Day): (phrasal verb của Day, 4 câu chọn từ đi cùng + 4 câu chọn dạng từ + 2 câu tự đổi dạng từ).
     Thời gian lấy từ Flashcards và Matching nên buổi học vẫn đủ 90 phút.
PARTC: Day -> 10 câu «Word family and collocations» ở trang Vocabulary review của bài về nhà (5 câu đổi dạng từ, 5 câu chọn từ đi cùng).
UOE: buổi ôn cuối Unit -> trang «Use of English» ở bài về nhà: Part A Multiple-choice cloze (kiểu FCE Part 1), Part B Word formation (kiểu FCE Part 3).
Chữ trên web là tiếng Anh, chỉ phần giải thích đáp án là tiếng Việt."""

FAM = {
 # Unit 1 · Day 1
 'lifestyle': ('', 'a healthy lifestyle · a relaxed lifestyle'),
 'reputation': ('', 'have a good reputation for · a bad reputation'),
 'crime rate': ('crime n · criminal n', 'a low crime rate · a high crime rate'),
 'outskirts': ('', 'on the outskirts of the city'),
 'locals': ('local adj · locally adv', 'friendly locals · local food'),
 'lively': ('life n · live v', 'a lively market · a lively atmosphere'),
 'crowded': ('crowd n · overcrowded adj', 'crowded streets · crowded with tourists'),
 'industrial': ('industry n', 'an industrial area · an industrial city'),
 'historic': ('history n · historian n · historical adj', 'historic buildings · a historic town'),
 'scenery': ('', 'beautiful scenery · mountain scenery'),
 'spectacular': ('spectacularly adv', 'a spectacular view · spectacular scenery'),
 'public transport': ('transport v · transportation n', 'use public transport · go by public transport'),
 # Day 2
 'newcomer': ('', 'welcome newcomers · a newcomer to the city'),
 'stranger': ('strange adj · strangely adv', 'a complete stranger · talk to strangers'),
 'relaxed': ('relax v · relaxing adj · relaxation n', 'feel relaxed · a relaxed lifestyle'),
 'in a hurry': ('hurry v', 'be in a hurry · leave in a hurry'),
 'accommodation': ('accommodate v', 'look for accommodation · cheap accommodation'),
 'fully equipped': ('equip v · equipment n', 'a fully equipped kitchen'),
 'available': ('availability n · unavailable adj', 'available in July · available for students'),
 'parking space': ('park v · parking n', 'find a parking space · a free parking space'),
 # Day 3
 'citizen': ('citizenship n', 'a citizen of Vietnam · senior citizens'),
 'have access to': ('access n · accessible adj', 'have access to clean water · easy access'),
 'health care': ('health n · healthy adj · unhealthy adj', 'free health care · good health care'),
 'diverse': ('diversity n', 'a diverse population · diverse cultures'),
 'income': ('', 'a low income · a monthly income'),
 'survey': ('survey v', 'do a survey · according to the survey'),
 'landlady': ('landlord n', 'pay the landlady · a kind landlady'),
 'rent': ('rent v', 'pay the rent · high rent'),
 # Day 4
 'cost of living': ('cost v · costly adj', 'a high cost of living · the rising cost of living'),
 'affordable': ('afford v · unaffordable adj', 'affordable housing · at an affordable price'),
 'climate': ('', 'a mild climate · a hot climate'),
 'campus': ('', 'live on campus · the university campus'),
 'cultural': ('culture n · culturally adv', 'cultural events · cultural activities'),
 'neighbourhood': ('neighbour n · neighbouring adj', 'a quiet neighbourhood · in my neighbourhood'),
 'questionnaire': ('question n', 'fill in a questionnaire · complete a questionnaire'),
 'satisfied': ('satisfy v · satisfaction n · dissatisfied adj', 'be satisfied with · satisfied customers'),
}

def of(words):
    """{từ: [[['history', 'n'], …], ['historic buildings', …]]} cho các từ có trên trang"""
    out = {}
    for w in words:
        if w in FAM:
            f, c = FAM[w]; out[w] = [[x.rsplit(' ', 1) for x in f.split(' · ')] if f else [], c.split(' · ') if c else []]
    return out

R_U = '👉 Questions 1–4: choose the word that goes with the other words. Questions 5–8: choose the right form. Questions 9–10: change the word in CAPITALS.'
USE = {
 1: {'pv': ('grow up', 'to be a child in a place and become an adult there', 'I grew up in Hue, but now I live in Da Nang.'), 'mins': (10, 5, 5),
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

def add(DAYS):
    for d in DAYS:
        n = d['day']
        if n in USE:
            u = USE[n]; v, df, ex = u['pv']; k = next(i for i, x in enumerate(d['cls']) if x['t'] == 'match') + 1
            page = {'t': 'page', 'boo': 'spell', 'group': 'Vocabulary', 'title': 'Vocabulary – Use the words', 'sub': 'Word families and collocations of today’s words · 10 questions', 'say': 'Good words travel with friends. Learn the friends, too!', 'blocks': [
                {'b': 'text', 'html': f'<div class="pv"><b>💡 Phrasal verb of the day</b><p><strong>{v}</strong> = {df}</p><p><i>{ex}</i></p></div>'},
                {'b': 'set', 'tag': 'Use it', 'title': 'Use the words · 10 questions', 'r': R_U, 'qs': u['qs'], 'cls': ' o2'}]}
            d['cls'] = d['cls'][:k] + [page] + d['cls'][k:]
            m = d['mins']; assert sum(u['mins']) == m[k - 2] + m[k - 1], (n, m); d['mins'] = m[:k - 2] + list(u['mins']) + m[k:]
            for x in d['cls']:
                if x['t'] == 'page' and x['group'].startswith('Speaking'): x['say'] += ' Try to use two collocations from today’s cards.'
        if n in PARTC:
            p = next(x for x in d['hw'] if x['t'] == 'page' and x['title'].startswith('Vocabulary review'))
            p['blocks'] = p['blocks'] + [{'b': 'set', 'tag': 'Part C', 'title': 'Word families · 10 questions', 'r': R_C, 'qs': PARTC[n], 'cls': ' o2'}]
            p['sub'] += ' · word families'
        if n in UOE:
            u = UOE[n]; a, b = u['a'], u['b']
            page = {'t': 'page', 'boo': 'spell', 'group': 'Vocabulary', 'title': u['title'], 'sub': u['sub'], 'say': u['say'], 'blocks': [
                {'b': 'mcz', 'tag': 'Part A', 'title': f'Multiple-choice cloze · {len(a["qs"])} gaps', 'name': a['name'], 'text': a['text'], 'qs': a['qs']},
                {'b': 'wform', 'tag': 'Part B', 'title': f'Word formation · {len(b["ex"])} gaps', 'name': b['name'], 'text': b['text'], 'ex': b['ex']}]}
            k = next((i for i, x in enumerate(d['hw']) if x['t'] == 'page' and 'Test' in x['title']), -1) + 1
            d['hw'] = d['hw'][:k] + [page] + d['hw'][k:]
