"""Formula bank: mọi công thức Writing đã học, cộng dồn theo Unit, mở ở các buổi ôn (Day 11, 23, 34, 47, 59, 70).
number(DAYS): đánh số công thức Writing trong từng Unit. Unit 1 và 2 có sẵn số trong data; Unit 3–12 được đánh ở đây.
add(DAYS): chèn trang Formula bank vào ngay trước trang Writing của buổi ôn và đổi phút (MINS) để buổi học vẫn đủ 90 phút.
Mỗi trang có 2 bước: xem lại công thức (bấm để hiện câu mẫu) và một bài 12 câu “Which formula do you need?”."""
import re

LABEL = {1: 'Task 1 · One chart with percentages', 2: 'Task 2 · Advantages and disadvantages', 3: 'Task 1 · Tables', 4: 'Task 2 · Agree or disagree',
         5: 'Task 1 · Line graphs and two charts', 6: 'Task 2 · One direct question', 7: 'Task 1 · Line graphs with several lines', 8: 'Task 2 · Two questions in one essay',
         9: 'Task 1 · Processes and diagrams', 10: 'Task 2 · Both views and your opinion · Task 1 · Maps', 11: 'Task 1 · Two different charts', 12: 'Task 2 · All four types of essay'}
SKIP = {47, 59}   # 4 tiêu chí chấm bài, không phải công thức

def unit_of(d):
    u = d['unit'][0]
    return u if isinstance(u, int) else int(str(u).split('+')[-1]) + 1   # công thức dạy ở buổi ôn (Day 23) thuộc Unit kế tiếp

def drills(d):
    return [b for x in d['cls'] if x['t'] == 'page' and (x['title'].startswith('Writing') or 'challenge' in x['title']) for b in x['blocks'] if b['b'] == 'drill']

def number(DAYS):
    nxt = {}
    for d in DAYS:
        if d['day'] in SKIP: continue
        u = unit_of(d)
        for b in drills(d):
            if b.get('no'): nxt[u] = b['no'] + len(b['items']); continue
            b['items'] = [(re.sub(r'^\d+ ', '', f[0]),) + tuple(f[1:]) for f in b['items']]
            b['no'] = nxt.get(u, 1); nxt[u] = b['no'] + len(b['items'])

def units(DAYS, upto):
    """[(unit, label, [(số, tên, công thức, câu mẫu)])] của mọi công thức dạy trước Day upto"""
    U = {}
    for d in DAYS:
        if d['day'] >= upto or d['day'] in SKIP: continue
        for b in drills(d):
            U.setdefault(unit_of(d), []).extend((b['no'] + j, f[0], f[1], f[2]) for j, f in enumerate(b['items']))
    return [(u, LABEL[u], U[u]) for u in sorted(U)]

# Day: (phút của từng phần sau khi chèn, 12 câu hỏi). Câu hỏi viết mới, không trùng bài nào khác.
BANK = {
 11: ([6, 6, 20, 8, 25, 25], [
  ('You want to begin a report: say the task again in new words.', 'The bar chart illustrates …|Overall, A is the most popular …|Looking first at …', 'Công thức 8, Unit 1: mở bài viết lại đề bằng từ mới, không ghi con số.'),
  ('You want to give the main point of the chart, with no numbers.', 'Overall, A is the most popular …, while B is the least popular.|A accounts for X%, followed by B at Y%.|The figure for A is X%, compared with Y% for B.', 'Công thức 9, Unit 1: overview nêu cái cao nhất và cái thấp nhất, không ghi con số.'),
  ('All the parts of the chart make 100%. You want to give the number for one part.', 'N + accounts for + X%|Looking first at …,|Overall, …', 'Công thức 4, Unit 1: account for dùng khi các phần cộng lại thành 100%.'),
  ('You want to add a comment about the smallest number, in the same sentence.', '…, which is the lowest figure.|…, while B accounts for Y%.|…, followed by B at Y%.', 'Công thức 7, Unit 1: dấu phẩy + which is để thêm nhận xét vào cùng câu.'),
  ('You want to go from the highest number to the next one.', 'A accounts for X%, followed by B at Y%.|The percentage of A is X%.|Regarding the other activities, …', 'Công thức 10, Unit 1: followed by đi từ số cao xuống số kế tiếp.'),
  ('Formula 3: 52% of visitors is just [[over]] half.', 'Công thức 3, Unit 1: just over là hơn một chút, nearly là gần bằng.'),
  ('You want to say HOW people learned something.', 'by + V-ing|because + S + V|…, so + result', 'Công thức 5, Unit 2: by + V-ing nói cách làm.'),
  ('You want to put two opposite ideas in one sentence.', 'Although + S + V, S + V|Idea, so + result|People + who + V', 'Công thức 6, Unit 2: Although nối hai ý trái ngược, không dùng thêm but.'),
  ('You want to write the first sentence of the introduction (the background).', 'In the past, it was common for people to …|In conclusion, although …, I believe that …|One advantage of … was that …', 'Công thức 8, Unit 2: câu nền của mở bài.'),
  ('You want to give your opinion in the introduction (the thesis).', 'Although this had some drawbacks, I believe that …|For example, … As a result, …|In the past, S + V-ed …', 'Công thức 9, Unit 2: câu nêu quan điểm của mình.'),
  ('You want to start a body paragraph with a main idea, and then explain it.', 'One advantage of … was that … This meant that …|In conclusion, although …, I believe that …|In the past, it was common for … to …', 'Công thức 10, Unit 2: ý chính, rồi giải thích bằng This meant that.'),
  ('Formula 7: Villages had no secondary school, which [[meant]] that many teenagers stopped studying at twelve.', 'Công thức 7, Unit 2: which meant that nêu kết quả của cả ý đứng trước.'),
 ]),
 23: ([7, 5, 20, 7, 30, 21], [
  ('You want to say that one number is two times bigger than another.', 'A is twice as long as B|A is slightly longer than B|A and B are similar', 'Công thức 2, Unit 3: twice as … as là gấp đôi.'),
  ('Two numbers are almost the same: 31% and 32%.', 'A and B are similar, at X and Y|A is twice as high as B|In contrast, …', 'Công thức 3, Unit 3: hai số gần bằng nhau thì dùng similar.'),
  ('You want to begin a report about a table.', 'The table compares …|Overall, A is the most popular …|It is also clear that …', 'Công thức 7, Unit 3: mở bài cho bảng số liệu dùng The table compares hoặc gives information about.'),
  ('You want to add a second main point to your overview.', 'It is also clear that …|Looking first at …|For example, …', 'Công thức 9, Unit 3: ý chính thứ hai của overview.'),
  ('Formula 12, Unit 3: The figures for Spain, Italy and Greece are similar, at 21%, 22% and 23% [[respectively]].', 'Công thức 12, Unit 3: respectively nghĩa là theo đúng thứ tự vừa nêu.'),
  ('The question asks: “To what extent do you agree or disagree?” You want to give your opinion in the introduction.', 'I completely agree with this view because … and …|Some people may say that … However, …|In conclusion, I agree that …', 'Công thức 8, Unit 4: câu 2 của mở bài nêu quan điểm và hai lý do.'),
  ('You agree with only one part of the statement.', 'Although it is true that …, I believe that …|I completely agree that …|Thanks to + noun, S + V', 'Công thức 9, Unit 4: đồng ý một phần.'),
  ('You want to answer people who do not agree with you.', 'Some people may say that … However, …|The main reason why I agree is that …|This is because …', 'Công thức 12, Unit 4: nêu ý của phía bên kia rồi phản bác bằng However.'),
  ('You want to say what people do in place of another action.', 'Instead of + V-ing, S + V|If + S + present simple, S + will + V|Because of + noun, S + V', 'Công thức 4, Unit 4: Instead of + V-ing là thay vì.'),
  ('Formula 3, Unit 4: Thanks [[to]] online maps, drivers can find a quicker road.', 'Công thức 3, Unit 4: Thanks to + danh từ.'),
  ('You are writing about a bar chart with percentages. You want to compare 40% and 15% in one sentence.', 'The figure for A is 40%, compared with 15% for B.|The percentage of A is 40%.|Overall, A is the most popular.', 'Công thức 11, Unit 1: compared with để so sánh hai con số.'),
  ('You want to say what happened as a result of a past situation.', '…, which meant that + S + V|People + who + V|by + V-ing', 'Công thức 7, Unit 2: which meant that nêu kết quả.'),
 ]),
 34: ([7, 5, 20, 7, 30, 21], [
  ('A number went down a little.', 'S + fell slightly|S + rose sharply|S + remained stable', 'Công thức 1 và 3, Unit 5: fell là giảm, slightly là nhẹ.'),
  ('You want to give the first number and the last number of a change.', 'from A to B|by + the difference|at X', 'Công thức 2, Unit 5: from A to B là từ số đầu đến số cuối, by là mức chênh lệch.'),
  ('You want to start a sentence about a change with “There”.', 'There was a sharp rise in + noun|S + rose sharply in + year|After falling to X, …', 'Công thức 5, Unit 5: There was a + tính từ + danh từ + in.'),
  ('Two lines move in the same direction.', 'Similarly, …|…, whereas …|In contrast, …', 'Công thức 7, Unit 5: Similarly dùng khi hai xu hướng giống nhau.'),
  ('Formula 10, Unit 5: The first chart shows the number of visitors, [[while]] the second one shows ticket prices.', 'Công thức 10, Unit 5: mở bài cho hai biểu đồ nối bằng while.'),
  ('The question is “What is the best way to …?” You want to write the main idea of Body 1.', 'The most effective way to … is to …|Some people believe that …|One advantage of … was that …', 'Công thức 7, Unit 6: ý chính là một câu trả lời cho câu hỏi.'),
  ('You want to say what will happen if people do NOT follow your idea.', 'Otherwise, …|As a result, …|For example, …', 'Công thức 8, Unit 6: Otherwise là nếu không thì.'),
  ('You want to use an action as the subject of a sentence.', 'V-ing … + is / makes / helps|so + adjective + that|If + people + present simple', 'Công thức 5, Unit 6: V-ing làm chủ ngữ, động từ chia số ít.'),
  ('Formula 4, Unit 6: Many teenagers are [[so]] busy that they forget to sleep.', 'Công thức 4, Unit 6: so + tính từ + that + kết quả.'),
  ('You are describing a table. You want to show that country B is different from country A.', 'In contrast, …|Similarly, …|It is also clear that …', 'Công thức 6, Unit 3: In contrast nêu điều trái ngược.'),
  ('You want to give a reason with a noun, not with a full sentence.', 'Because of + noun, S + V|This is because + S + V|If + S + V, S + will + V', 'Công thức 3, Unit 4: Because of và Thanks to đi với danh từ.'),
  ('You want to say more about a group of people in the same sentence.', 'People + who + V|by + V-ing|Although + S + V, S + V', 'Công thức 4, Unit 2: who thay cho người, không thêm they.'),
 ]),
 47: ([7, 5, 20, 7, 30, 21], [
  ('A number became two times bigger.', 'S + doubled|S + halved|S + levelled off', 'Công thức 2, Unit 7: doubled là tăng gấp đôi, halved là giảm một nửa.'),
  ('A line stops rising and stays at the same level.', 'level off|reach a peak|recover', 'Công thức 3, Unit 7: level off là chững lại.'),
  ('You want to change “grew steadily” into a sentence with a noun.', 'There was a steady growth in …|… grew more steadily than …|… had grown steadily', 'Công thức 4, Unit 7: trạng từ đổi thành tính từ, động từ đổi thành danh từ.'),
  ('Formula 5, Unit 7: Sales rose until 2022, [[when]] they began to fall.', 'Công thức 5, Unit 7: until + năm, when + thay đổi tiếp theo.'),
  ('The essay has two questions: “Why …?” and “What effects …?” How many body paragraphs do you plan?', 'Two: one for each question|One: both questions together|Three: reasons, effects and my opinion', 'Công thức 2, Unit 8: mỗi câu hỏi một đoạn thân bài.'),
  ('You want to write the second sentence of the introduction for a two-question essay.', 'There are several reasons for this, and it has both positive and negative effects on …|I completely agree with this view because …|In conclusion, … because of …', 'Công thức 7, Unit 8: câu 2 của mở bài báo trước cả hai câu trả lời.'),
  ('You want to describe a place and what happens there.', 'areas where + S + V|families whose + noun + V|people who + V', 'Công thức 5, Unit 8: where dùng cho nơi chốn.'),
  ('You want to start Body 1 with the most important reason.', 'The main reason for this is that …|On the other hand, …|This growth has both positive and negative effects on …', 'Công thức 8, Unit 8: Body 1 nêu lý do chính trước.'),
  ('You are describing a process. The person who does the action is not important.', 'is / are + V3|have / has + V3|will + V', 'Công thức 11, Unit 6: câu bị động ở hiện tại.'),
  ('Formula 2, Unit 5: The number of visitors rose [[by]] 200, from 300 to 500.', 'Công thức 2, Unit 5: by + mức chênh lệch.'),
  ('You want to finish an opinion essay.', 'In conclusion, I agree that … because …|Some people believe that …|The main reason why I agree is that …', 'Công thức 13, Unit 4: kết bài nhắc lại quan điểm và lý do.'),
  ('You want to compare one row of a table across three countries.', 'X is the highest in A, at …%, compared with …% in B and …% in C|In A, X is the most common …, at …%|The table compares …', 'Công thức 11, Unit 3: so sánh một hàng qua nhiều cột.'),
 ]),
 59: ([6, 4, 20, 6, 16, 20, 18], [   # có thêm trang viết bài bản đồ 20 phút (bando.py)
  ('You have the note “remove leaves”. You want a sentence for a process report.', 'Leaves are removed.|Leaves remove.|Leaves have removed.', 'Công thức 1, Unit 9: đổi ghi chú thành câu bị động.'),
  ('You want to join two steps: the first step is finished, then the second one starts.', 'Once + is / are + V3, …|while + S + V|so that + S + can + V', 'Công thức 5, Unit 9: Once + bị động là ngay khi xong bước trước.'),
  ('You want to write the overview of ONE process.', 'Overall, there are … stages, beginning with … and ending with …|Overall, both methods …|The diagram shows how …', 'Công thức 8, Unit 9: overview nêu số bước, bước đầu và bước cuối.'),
  ('Formula 3, Unit 9: The water is pumped into a tank, [[where]] it is stored for two days.', 'Công thức 3, Unit 9: dấu phẩy + where nối hai bước ở cùng một nơi.'),
  ('The question says “Discuss both views and give your own opinion.” You want to introduce the two views in one sentence.', 'Some people believe that …, while others think that …|I completely agree that …|There are several reasons for this.', 'Công thức 2, Unit 10: nêu hai quan điểm trong một câu bằng while.'),
  ('You want to start the paragraph about the first view.', 'On the one hand, there are good reasons why …|On the other hand, there are also strong arguments for …|In my opinion, …', 'Công thức 4, Unit 10: On the one hand mở đoạn về quan điểm thứ nhất.'),
  ('You want to say which of two things you prefer.', 'Personally, I would rather + V … than + V …|They argue that …|For those who love …, …', 'Công thức 9, Unit 10: would rather + V + than + V.'),
  ('You want to show that an idea belongs to other people, not to you.', 'They argue that …|In my opinion, …|I strongly believe that …', 'Công thức 3, Unit 10: They argue that cho thấy đây là lý do của người khác.'),
  ('You want to say what a situation leads to.', 'This leads to …|One reason for this is that …|This is because …', 'Công thức 3, Unit 8: This leads to nêu kết quả, One reason nêu nguyên nhân.'),
  ('One line goes above another line on the graph.', 'A overtook B|A levelled off|A halved', 'Công thức 6, Unit 7: overtake là vượt qua.'),
  ('Formula 9, Unit 5: Sales in the north rose quickly, [[whereas|while]] sales in the south fell.', 'Công thức 9, Unit 5: whereas hoặc while nối hai xu hướng khác nhau.'),
  ('You want to end a paragraph with what happened because of your example.', 'As a result, …|For example, …|Although …, …', 'Công thức 11, Unit 2: As a result nêu kết quả sau ví dụ.'),
 ]),
 70: ([5, 3, 7, 12, 43, 20], [
  ('One number is much bigger than another.', 'far higher than|slightly higher than|almost the same as', 'Công thức 1, Unit 11: far higher là cao hơn nhiều.'),
  ('You want to say that 600 is three times 200.', 'three times as many … as|a third as many … as|by far the most common', 'Công thức 2, Unit 11: three times as many … as là gấp ba.'),
  ('You have finished the first chart and want to move to the second one.', 'Turning to the second chart, …|Overall, …|In 2010, …', 'Công thức 11, Unit 11: câu bắc cầu sang biểu đồ thứ hai.'),
  ('Formula 7, Unit 11: The first chart compares the number of students in two years, while the [[second]] one shows why they chose the college.', 'Công thức 7, Unit 11: The first chart …, while the second one …'),
  ('The question ends with “Do the advantages outweigh the disadvantages?” Which plan fits?', 'Body 1: the good side · Body 2: the bad side|Body 1: view 1 · Body 2: view 2|Body 1: answer 1 · Body 2: answer 2', 'Công thức 2, Unit 12: dạng advantages and disadvantages viết một đoạn mặt tốt, một đoạn mặt xấu.'),
  ('The question is “Why is this happening? What can be done?” Which sentence starts your answer?', 'There are several reasons for this, but it can be changed.|While some people …, others …|I agree that …', 'Công thức 3, Unit 12: dạng hai câu hỏi thì mở bài báo trước cả hai câu trả lời.'),
  ('You want to move from the problems to the solutions.', 'As for the solutions, …|One of the main reasons is that …|A good example of this is …', 'Công thức 9, Unit 12: As for the solutions mở đoạn giải pháp.'),
  ('You want to finish an essay about advantages and disadvantages.', 'In conclusion, although … has some drawbacks, its benefits are greater.|In conclusion, I strongly believe that …|In conclusion, … is mainly caused by …', 'Công thức 12, Unit 12: kết bài cho dạng advantages and disadvantages.'),
  ('You want to put two different things in one sentence, for example flats and houses.', 'A …, whereas B …|Once A …, B …|A …, so that B …', 'Công thức 8, Unit 10: whereas và while nối hai điều khác nhau.'),
  ('You want to compare the second process with the first one.', 'Unlike the first method, …|First of all, …|Overall, there are … stages', 'Công thức 12, Unit 9: Unlike the first method nêu điểm khác.'),
  ('Formula 6, Unit 5: After [[falling]] to 20 in 2015, the number rose again.', 'Công thức 6, Unit 5: After + V-ing nối hai thay đổi trong một câu.'),
  ('You want to say that the same thing is NOT true in another country.', 'The opposite is true in …|The figures for … are similar|X is more common in A than in B', 'Công thức 6, Unit 3: The opposite is true in … nêu điều ngược lại.'),
 ]),
}

def names(us):
    n = [u for u, _, _ in us]
    return f'Units {n[0]} and {n[1]}' if len(n) == 2 else f'Units {n[0]}–{n[-1]}'

def add(DAYS):
    number(DAYS)
    for d in DAYS:
        if d['day'] not in BANK or any(x.get('boo') == 'idea' and x['title'].startswith('Formula bank') for x in d['cls']): continue
        mins, quiz = BANK[d['day']]; us = units(DAYS, d['day']); n = sum(len(f) for _, _, f in us)
        i = next(i for i, x in enumerate(d['cls']) if x['t'] == 'page' and ('challenge' in x['title'] or x['title'].startswith('Writing')))   # đứng ngay trước phần ôn công thức hoặc phần Writing
        x = {'t': 'page', 'boo': 'idea', 'group': 'Formulas', 'title': f'Formula bank – {names(us)}', 'sub': f'{n} Writing formulas in one place · 12 quick questions',
             'say': 'All your Writing formulas live here. Choose one, say your own sentence, then tap it to check the example.',
             'blocks': [{'b': 'bank', 'title': f'Your formulas · {names(us)}', 'units': us},
                        {'b': 'set', 'tag': 'Step 2', 'title': 'Which formula do you need? · 12 questions', 'r': '🎯 Read what you want to do. Choose the formula that does the job, or complete it.', 'qs': quiz}]}
        d['cls'] = d['cls'][:i] + [x] + d['cls'][i:]; d['mins'] = mins
        d['path'] = [d['path'][0], 'Formula bank · ' + d['path'][1]] + d['path'][2:]
        assert len(mins) == len(d['cls']) and sum(mins) == 90, d['day']
