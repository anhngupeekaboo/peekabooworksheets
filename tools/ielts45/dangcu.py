"""Cuốn chiếu Reading (Đợt 3): thêm 2–3 câu dạng cũ vào cuối bài đọc trên lớp của Unit 7–12, để dạng đã học ở Unit 2–5 không bị quên.
Chỉ thêm vào bài đọc không bấm giờ, tổng số câu không quá 14, thời gian bài đọc trên lớp giữ nguyên.
ADD: Day -> dạng bài (ghi vào dòng phụ), phần câu hỏi thêm, đáp án, giải thích (tiếng Việt), câu trong bài chứa đáp án (để tô màu)."""
import re, plans

ADD = {
 39: ('Flow-chart completion',
      '<h3>Questions 12–14</h3><p>🔁 Flashback (Unit 2). Complete the flow-chart. Choose ONE WORD ONLY from the passage for each answer.</p><h3>How our eyes move along a line</h3>'
      '<ul class="notes"><li>The eyes {12} to a new place on the line</li><li>⬇ They stop there for a {13} of a second</li><li>⬇ During the stop, they take in seven or eight {14}</li><li>⬇ They move on, or go back to check a word</li></ul>',
      [['jump'], ['quarter'], ['letters']],
      ['Đoạn A: They <b>jump</b>, stop … and jump again.', 'stop for a <b>quarter</b> of a second.', 'we take in about seven or eight <b>letters</b>.'],
      ['They jump, stop for a quarter of a second, and jump again.', 'They jump, stop for a quarter of a second, and jump again.', 'During each stop, we take in about seven or eight letters']),
 43: ('Short answers',
      '<h3>Questions 12–14</h3><p>🔁 Flashback (Unit 2). Answer the questions. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.</p>'
      '<p>{12} How long do guests at the hotel have to walk to reach the ice today?</p><p>{13} In which year was the cave in France closed?</p><p>{14} What does every visitor to the island in the Pacific have to plant?</p>',
      [['two hours', '2 hours'], ['1963', 'in 1963'], ['a tree', 'tree', 'one tree']],
      ['Today, they have to walk for <b>two hours</b>.', 'In <b>1963</b>, the cave was closed.', 'every visitor has to plant <b>a tree</b> on the coast.'],
      ['Today, they have to walk for two hours.', 'In 1963, the cave was closed.', 'every visitor has to plant a tree on the coast']),
 51: ('Diagram labelling',
      '<h3>Questions 13–14</h3><p>🔁 Flashback (Unit 3). Label the diagram. Choose ONE WORD ONLY from the passage for each answer.</p>' + plans.water(13, 14) + '<p>{13} &nbsp; {14}</p>',
      [['stream'], ['pipe']],
      ['there is a small <b>stream</b> which never dries up.', 'the water runs down four kilometres of <b>pipe</b>.'],
      ['there is a small stream which never dries up', 'the water runs down four kilometres of pipe all by itself']),
 55: ('Flow-chart completion',
      '<h3>Questions 13–14</h3><p>🔁 Flashback (Unit 2). Complete the flow-chart. Choose ONE WORD ONLY from the passage for each answer.</p><h3>The story of the building</h3>'
      '<ul class="notes"><li>The owner asks for an office that looks like one of his baskets</li><li>⬇ Engineers calculate how the round shape will stand in strong {13}</li><li>⬇ 1997: the office is completed, and tourists arrive</li>'
      '<li>⬇ People stop buying expensive baskets, and the company gets smaller</li><li>⬇ 2016: the last workers move out, and the building is left {14}</li></ul>',
      [['wind', 'winds'], ['empty']],
      ['how the round shape would stand in strong <b>wind</b>.', 'the last workers moved out and left the building <b>empty</b>.'],
      ['Engineers had to calculate again and again how the round shape would stand in strong wind.', 'In 2016, the last workers moved out and left the building empty.']),
 59: ('Short answers',
      '<h3>Questions 12–14</h3><p>🔁 Flashback (Unit 2). Answer the questions. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.</p>'
      '<p>{12} How many people lived in Alda when the letter arrived?</p><p>{13} What did the children use to write numbers on the stones?</p><p>{14} Which building was the most difficult to move?</p>',
      [['412'], ['chalk'], ['the church', 'church']],
      ['The <b>412</b> people of Alda had to leave.', 'Children wrote numbers on the stones with <b>chalk</b>.', '<b>The church</b> was the hardest part.'],
      ['The 412 people of Alda had to leave.', 'Children wrote numbers on the stones with chalk', 'The church was the hardest part']),
 63: ('Multiple choice',
      '<h3>Questions 13–14</h3><p>🔁 Flashback (Unit 3). Choose the correct letter, A, B or C.</p>'
      '<div class="tfq mc"><p>{13:no} What does Tom Fairley believe was the reason for his problem in Sydney?</p><p>A. the language<br>B. the light<br>C. his job</p>{13:abc}</div>'
      '<div class="tfq mc"><p>{14:no} According to psychologists, what helps newcomers most?</p><p>A. phoning their old friends every evening<br>B. reading books about the new country<br>C. joining a group that meets every week</p>{14:abc}</div>',
      [['B'], ['C']],
      ['Tom: It was <b>the light</b>, I think. Anh ấy nói cùng một thứ tiếng nên không phải do ngôn ngữ.', 'A choir, a football team or a language course <b>helps more than any book</b>, vì tuần nào cũng gặp lại những người đó.'],
      ['It was the light, I think.', 'A choir, a football team or a language course helps more than any book, because you meet the same faces every week.']),
 67: ('Diagram labelling',
      '<h3>Questions 11–13</h3><p>🔁 Flashback (Unit 3). Label the diagram. Choose ONE WORD ONLY from the passage for each answer.</p>' + plans.farms(11, 12, 13) + '<p>{11} &nbsp; {12} &nbsp; {13}</p>',
      [['bees'], ['fish'], ['maize']],
      ['there are more birds, more <b>bees</b> and far more life in the soil.', 'children catch small <b>fish</b> in it.', 'another farmer grows <b>maize</b>.'],
      ['there are more birds, more bees and far more life in the soil', 'The water in his stream is so clean that children catch small fish in it.', 'where another farmer grows maize']),
}

def mark(text, sent, q):   # bọc câu chứa đáp án bằng <span class="ev" data-q>, kể cả khi câu đó đã nằm trong một span khác
    pos, plain = [], []
    i = 0
    while i < len(text):
        if text[i] == '<': i = text.index('>', i) + 1; continue
        pos.append(i); plain.append(text[i]); i += 1
    k = ''.join(plain).find(sent); assert k >= 0, sent
    a, b = pos[k], pos[k + len(sent) - 1] + 1
    while text[:a].endswith('">') and text[:a].rfind('<span class="ev"') > text[:a].rfind('</span>') and text[b:].startswith('</span>'):   # câu trùng đúng một span cũ: bọc ra ngoài
        a = text[:a].rfind('<span class="ev"'); b += 7
    cut = text[a:b]; assert cut.count('<span') == cut.count('</span>') and '<p' not in cut, (sent, cut)
    return text[:a] + f'<span class="ev" data-q="{q}">' + cut + '</span>' + text[b:]

def add(DAYS):
    for d in DAYS:
        if d['day'] not in ADD: continue
        kind, qs, ans, ex, ev = ADD[d['day']]
        x = next(p for p in d['cls'] if p['t'] == 'read'); n = len(x['ans'])
        assert not x.get('timer') and n + len(ans) <= 14 and len(ans) == len(ex) == len(ev), d['day']
        assert [int(m) for m in re.findall(r'\{(\d+)[:}]', qs) if True][0] == n + 1 and f'· {n} questions' in x['sub'], (d['day'], n)
        x['qs'] += qs; x['ans'] = x['ans'] + ans; x['ex'] = x['ex'] + ex
        x['sub'] = x['sub'].replace(f' · {n} questions', f', {kind} · {n + len(ans)} questions')
        for j, s in enumerate(ev): x['text'] = mark(x['text'], s, n + 1 + j)
