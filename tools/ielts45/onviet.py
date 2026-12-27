"""Cuốn chiếu Writing (Đợt 3): ba bài viết về nhà nhắc lại dạng đã học từ Unit 1–3, đề mới, mỗi bài khoảng 20 phút.
Day 40: Task 2 advantages and disadvantages (Unit 2) · Day 44: biểu đồ tròn (Unit 1) · Day 56: bảng số liệu (Unit 3).
Trang mới đứng ngay sau bài Writing về nhà của Day đó. Giải thích đáp án bằng tiếng Việt."""

PIE = {'kind': 'pie', 'title': 'Why tourists visited Port Arlen in 2025', 'data': [['Beaches', 40, '🏖️'], ['Food', 25, '🍜'], ['History', 20, '🏛️'], ['Shopping', 10, '🛍️'], ['Other reasons', 5, '🧳']]}
TAB = {'kind': 'table', 'title': 'Types of homes in three cities (% of households)', 'cols': ['Harlow', 'Brinton', 'Westvale'],
       'rows': [['Flats', 62, 35, 18], ['Terraced houses', 21, 40, 27], ['Detached houses', 9, 15, 46], ['Other', 8, 10, 9]]}

PAGES = {
 40: {'t': 'page', 'boo': 'write', 'group': 'Writing', 'title': 'Writing flashback – E-books (advantages and disadvantages)', 'sub': 'Flashback to Unit 2 · introduction and one body paragraph · about 20 minutes',
      'say': 'A flashback to Unit 2! You wrote about advantages and disadvantages a long time ago. Let’s see what you remember.',
      'blocks': [
   {'b': 'set', 'tag': 'Step 1', 'title': 'Remember the formulas · 10 questions', 'r': '🔁 Choose or write the missing words.', 'qs': [
     ('An essay about advantages and disadvantages usually has ___ paragraphs.', 'four|two|six', 'Mở bài, thân bài 1 (lợi ích), thân bài 2 (bất lợi) và kết bài.'),
     ('One advantage [[of]] e-books is that they are light.', 'One advantage of + danh từ + is that + mệnh đề.'),
     ('One advantage of e-books is [[that]] you can carry a whole library in your bag.', 'is that + mệnh đề.'),
     ('You can carry hundreds of books on one device. ___ you never run out of things to read on holiday.', 'This means that|Although|For example', 'This means that: giải thích kết quả của ý vừa nêu.'),
     ('[[For]] example, my sister took thirty novels to the beach on one small tablet.', 'For example, + một ví dụ thật.'),
     ('Which word starts the paragraph about the disadvantages?', 'However,|Because|For example,', 'However, báo hiệu chuyển sang mặt trái.'),
     ('One [[disadvantage|drawback]] is that a screen makes your eyes tired.', 'disadvantage hoặc drawback: bất lợi.'),
     ('As a ___, many people cannot read on a screen for more than an hour.', 'result|reason|example', 'As a result: kết quả là.'),
     ('[[Although]] e-books have some drawbacks, I believe that their benefits are greater.', 'Although + mệnh đề, mệnh đề chính. Không dùng thêm but.'),
     ('~In conclusion, e-books have both good and bad sides.', 'In conclusion, + tóm tắt hai mặt.')]},
   {'b': 'write', 'tag': 'Step 2', 'title': 'Your introduction and first body paragraph', 'min': 110,
    'task': '<p><b>More and more people read books on a screen instead of on paper. What are the advantages and disadvantages of e-books?</b></p><p>Write only the introduction and the body paragraph about the advantages. Write at least 110 words.</p>',
    'steps': [['Introduction', '**These days, it is common for** … **Although this has some** …, **I believe that** …', 30],
              ['Body 1: advantages', '**One advantage of** … **is that** … **This means that** … **For example,** … **As a result,** … · **Another advantage is that** …', 80]],
    'check': ['2 paragraphs and at least 110 words', 'A background sentence and a thesis in the introduction', 'Idea, explanation, example and result in the body paragraph', 'Present simple for facts about today'],
    'model': '<p>These days, it is common for people to read novels and textbooks on a phone or a tablet. Although this has some drawbacks, I believe that e-books have made reading easier for most people.</p>'
             '<p>One advantage of e-books is that they are light and cheap. This means that readers can carry a whole library in one bag and buy a new title in a few seconds. For example, my sister took thirty novels to the beach last summer on one small tablet, and each of them cost less than a cup of coffee. As a result, she read far more than in other years. Another advantage is that readers can make the letters larger, which helps older people and children who are learning to read.</p>'}]},
 44: {'t': 'page', 'boo': 'write', 'group': 'Writing', 'title': 'Writing flashback – Port Arlen (pie chart)', 'sub': 'Flashback to Unit 1 · a short report about a pie chart · about 20 minutes',
      'say': 'A flashback to Unit 1! Do you remember the formulas for a pie chart? This time, you write the whole report.',
      'blocks': [
   {'b': 'set', 'tag': 'Step 1', 'title': 'Remember the formulas · 10 questions', 'chart': PIE, 'r': '📊 Look at the chart and answer.', 'qs': [
     ('___ of tourists came for the beaches.', '40%|The percentage|40 percents', 'Phía sau có of + danh từ nên mở đầu bằng con số.'),
     ('The percentage of tourists who came for the food [[was]] 25%.', 'Chủ ngữ the percentage là số ít; năm 2025 đã qua nên dùng was.'),
     ('25% = ___', 'a quarter|a fifth|a third', '25% là một phần tư.'),
     ('A [[fifth]] of tourists came for the history.', '20% là a fifth.'),
     ('The beaches were ___ the most popular reason.', 'by far|by much|far by', 'by far the most + tính từ: vượt xa.'),
     ('Four times as many tourists came for the beaches [[as]] for the shopping.', 'four times as many … as …: 40% so với 10%.'),
     ('40% of tourists came for the beaches, ___ only 10% for the shopping.', 'compared with|compare to|comparing', 'compared with + con số để so sánh.'),
     ('Only one tourist [[in]] ten came for the shopping.', 'one in ten = 10%.'),
     ('Which sentence is a good overview?', 'Overall, the beaches were the main reason, while shopping attracted few tourists.|Overall, 40% of tourists came for the beaches.|Overall, the chart shows tourists.', 'Overview nêu ý lớn nhất và nhỏ nhất, không có con số.'),
     ('~The chart shows why tourists visited Port Arlen in 2025.', 'The chart shows + why + mệnh đề.')]},
   {'b': 'write', 'tag': 'Step 2', 'title': 'Your report', 'min': 120, 'chart': PIE,
    'task': '<p>The pie chart below shows the main reason why tourists visited the town of Port Arlen in 2025.</p><p>Summarise the information by selecting and reporting the main features, and make comparisons where relevant.</p><p>Write at least 120 words.</p>',
    'steps': [['Introduction', '**The pie chart shows** … (use your own words)', 15], ['Overview', '**Overall,** … **while** … (no numbers)', 25],
              ['Body', '**X% of** … · **a quarter / a fifth of** … · … **times as many** … **as** … · **compared with** … · **Only one in ten** …', 80]],
    'check': ['3 paragraphs and at least 120 words', 'No numbers in the overview', 'Past simple, because 2025 is over', 'At least two comparisons'],
    'model': '<p>The pie chart shows the main reasons why tourists travelled to Port Arlen in 2025.</p><p>Overall, the beaches were by far the most important reason for a visit, while very few people came to the town to shop.</p>'
             '<p>40% of tourists chose Port Arlen because of its beaches, which was the largest group. A quarter of visitors came for the food, and a fifth were interested in the history of the town. Together, these three reasons were given by 85% of all tourists. In contrast, only one tourist in ten came for the shopping. This means that four times as many people visited the town for the beaches as for the shops. The percentage of tourists who had other reasons was the smallest, at only 5%, compared with 40% for the beaches.</p>'}]},
 56: {'t': 'page', 'boo': 'write', 'group': 'Writing', 'title': 'Writing flashback – Homes in three cities (table)', 'sub': 'Flashback to Unit 3 · a full report about a table · 20 minutes',
      'say': 'A flashback to Unit 3! One table, three cities and twenty minutes. Start with the big picture.',
      'blocks': [
   {'b': 'set', 'tag': 'Step 1', 'title': 'Remember the formulas · 10 questions', 'chart': TAB, 'r': '📊 Look at the table and answer.', 'qs': [
     ('The table ___ the types of homes in three cities.', 'compares|compare|is comparing', 'The table là số ít nên dùng compares.'),
     ('Which sentence is a good overview?', 'Overall, flats are the most common in Harlow, while detached houses are the most common in Westvale.|Overall, 62% of households in Harlow live in flats.|Overall, there are three cities in the table.', 'Overview nêu điểm nổi bật, không có con số.'),
     ('Looking first [[at]] flats, 62% of households in Harlow live in one.', 'Looking first at + chủ đề.'),
     ('62% of households in Harlow live in flats, compared [[with|to]] only 18% in Westvale.', 'compared with hoặc compared to + con số.'),
     ('The figure for flats in Harlow is more than ___ times as high as in Westvale.', 'three|two|five', '62 chia 18 lớn hơn 3.'),
     ('Terraced houses are [[the]] most common type of home in Brinton, at 40%.', 'So sánh nhất: the most common.'),
     ('___ to detached houses, the highest figure is in Westvale.', 'Turning|Turn|Turned', 'Turning to + chủ đề mới.'),
     ('In Westvale, 46% of households live in detached houses. In [[contrast]], the figure for Harlow is only 9%.', 'In contrast: ngược lại.'),
     ('In all three cities, about one household in ___ lives in another type of home.', 'ten|five|two', '8%, 10% và 9% đều khoảng một phần mười.'),
     ('~Detached houses are five times as common in Westvale as in Harlow.', 'five times as + tính từ + as: 46% so với 9%.')]},
   {'b': 'timer', 'mins': 20},
   {'b': 'write', 'tag': 'Step 2', 'title': 'Your report', 'min': 150, 'chart': TAB,
    'task': '<p>The table below shows the types of homes that households live in in three cities.</p><p>Summarise the information by selecting and reporting the main features, and make comparisons where relevant.</p><p>Write at least 150 words.</p>',
    'steps': [['Introduction', '**The table compares** …', 15], ['Overview', '**Overall,** … **while** … · **It is also clear that** … (no numbers)', 30],
              ['Body 1', '**Looking first at** … **compared with** … · … **times as high as** …', 50], ['Body 2', '**Turning to** … **In contrast,** … · **about one in ten** …', 55]],
    'check': ['4 paragraphs and at least 150 words', 'No numbers in the overview', 'At least four comparisons', 'Present simple, because there is no year'],
    'model': '<p>The table compares the types of homes in three cities, Harlow, Brinton and Westvale.</p><p>Overall, flats are the most common type of home in Harlow, while detached houses are the most common in Westvale. It is also clear that Brinton has the most even mix of the three main types.</p>'
             '<p>Looking first at flats, 62% of households in Harlow live in one, compared with 35% in Brinton and only 18% in Westvale. This means that the figure for Harlow is more than three times as high as the figure for Westvale. Terraced houses are the most common type in Brinton, at 40%, which is nearly twice the percentage in Harlow (21%).</p>'
             '<p>Turning to detached houses, nearly half of the households in Westvale live in one. In contrast, the figures for Brinton and Harlow are much lower, at 15% and 9%. In all three cities, about one household in ten lives in another type of home, so this group is small everywhere.</p>'}]},
}

def add(DAYS):
    for d in DAYS:
        p = PAGES.get(d['day'])
        if not p: continue
        k = next(i for i, x in enumerate(d['hw']) if x['t'] == 'page' and x['title'].startswith('Writing –'))
        d['hw'] = d['hw'][:k + 1] + [p] + d['hw'][k + 1:]
