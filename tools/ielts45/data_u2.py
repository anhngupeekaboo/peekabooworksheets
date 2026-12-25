"""IELTS 4.0–5.5 · Unit 2: People's lives (Day 6–10). Writing Task 2: advantages / disadvantages, 12 công thức mới.
Bài đọc, bài nghe tự viết theo đúng dạng bài của Complete IELTS 4–5; không chép nội dung sách. Cách ghi khối: xem build.py."""
UNIT = (2, 'People’s lives')

V = {  # từ: [từ, loại, định nghĩa, nghĩa, ví dụ, nhóm]
 'generation': ['generation', 'noun', 'all the people of about the same age in a family or in a society', 'thế hệ', 'Three generations live in my house.', 'Family'],
 'relative': ['relative', 'noun', 'a person in your family, for example an aunt or a cousin', 'họ hàng', 'We visit our relatives at Tet.', 'Family'],
 'sibling': ['sibling', 'noun', 'a brother or a sister', 'anh chị em ruột', 'I have three siblings.', 'Family'],
 'close-knit': ['close-knit', 'adjective', 'with people who care about and help each other a lot', 'gắn bó', 'I come from a close-knit family.', 'Family'],
 'look after': ['look after', 'phrasal verb', 'to take care of somebody or something', 'chăm sóc', 'My grandmother looked after me when I was small.', 'Family'],
 'responsible': ['responsible', 'adjective', 'able to do your duties well without being told', 'có trách nhiệm', 'Older children often become more responsible.', 'People'],
 'social skills': ['social skills', 'noun', 'the ability to talk to and get along with other people', 'kỹ năng giao tiếp', 'Children learn social skills when they play together.', 'Skill'],
 'lonely': ['lonely', 'adjective', 'sad because you have nobody to talk to', 'cô đơn', 'He felt lonely in the big city.', 'People'],
 'attention': ['attention', 'noun', 'time and interest that you give to somebody', 'sự quan tâm', 'Young children need a lot of attention.', 'Family'],
 'quarrel': ['quarrel', 'verb', 'to argue angrily with somebody', 'cãi nhau', 'My brother and I often quarrelled about toys.', 'Family'],
 'support': ['support', 'verb', 'to help somebody when they have a problem', 'giúp đỡ, ủng hộ', 'My parents always support me.', 'Family'],
 'housework': ['housework', 'noun', 'jobs such as cleaning and cooking that you do at home', 'việc nhà', 'We all shared the housework.', 'Family'],
 'explorer': ['explorer', 'noun', 'a person who travels to places that few people know', 'nhà thám hiểm', 'The explorer crossed the desert alone.', 'Travel'],
 'expedition': ['expedition', 'noun', 'a long and organised trip with a special purpose', 'chuyến thám hiểm', 'The expedition took five months.', 'Travel'],
 'remote': ['remote', 'adjective', 'far away from towns and cities', 'xa xôi, hẻo lánh', 'They visited a remote village in the mountains.', 'Travel'],
 'companion': ['companion', 'noun', 'a person who travels or spends time with you', 'bạn đồng hành', 'She needed a companion for the trip.', 'People'],
 'fluent': ['fluent', 'adjective', 'able to speak a language easily and well', 'trôi chảy', 'He is fluent in three languages.', 'Skill'],
 'experienced': ['experienced', 'adjective', 'having a lot of skill because you have done something many times', 'giàu kinh nghiệm', 'We need an experienced guide.', 'Skill'],
 'award': ['award', 'noun', 'a prize that you get for doing something well', 'giải thưởng', 'Her book won an award.', 'Life'],
 'set off': ['set off', 'phrasal verb', 'to start a journey', 'khởi hành', 'They set off early in the morning.', 'Travel'],
 'traditional': ['traditional', 'adjective', 'done in the same way for a very long time', 'truyền thống', 'He taught us a traditional song.', 'Life'],
 'memorise': ['memorise', 'verb', 'to learn something so that you can remember it exactly', 'học thuộc lòng', 'I memorised ten new words yesterday.', 'Skill'],
 'navigate': ['navigate', 'verb', 'to find the right way when you travel', 'tìm đường, định hướng', 'Sailors used the stars to navigate.', 'Travel'],
 'confident': ['confident', 'adjective', 'sure that you can do something well', 'tự tin', 'She felt confident before the test.', 'People'],
 'patient': ['patient', 'adjective', 'able to wait or explain something again without getting angry', 'kiên nhẫn', 'My teacher was very patient with us.', 'People'],
 'inspire': ['inspire', 'verb', 'to make somebody want to do something good', 'truyền cảm hứng', 'His story inspired many young people.', 'People'],
 'knowledge': ['knowledge', 'noun', 'the things that you know and understand', 'kiến thức', 'My grandfather has a lot of knowledge about plants.', 'Skill'],
 'strict': ['strict', 'adjective', 'making sure that people always follow the rules', 'nghiêm khắc', 'Our maths teacher was strict but fair.', 'People'],
 'career': ['career', 'noun', 'the job or jobs that you do for a long part of your life', 'sự nghiệp', 'She started her career as a nurse.', 'Life'],
 'opportunity': ['opportunity', 'noun', 'a chance to do something good', 'cơ hội', 'Cities offer more job opportunities.', 'Life'],
 'research': ['research', 'noun', 'careful study to find new information', 'nghiên cứu', 'They did research on sea animals.', 'Skill'],
 'pollution': ['pollution', 'noun', 'dirty or dangerous things in the air, water or land', 'sự ô nhiễm', 'Pollution is a problem for the river.', 'Life'],
 'childhood': ['childhood', 'noun', 'the time when you are a child', 'tuổi thơ', 'I had a happy childhood.', 'Life'],
 'get on with': ['get on with', 'phrasal verb', 'to have a friendly relationship with somebody', 'hòa hợp với', 'I get on with all my cousins.', 'People'],
 'lose touch with': ['lose touch with', 'phrase', 'to stop hearing from or writing to somebody', 'mất liên lạc với', 'I lost touch with my old classmates.', 'People'],
 'community': ['community', 'noun', 'the people who live in the same area and share things together', 'cộng đồng', 'The whole community helped to build the school.', 'Life'],
 # từ của Unit 1 gặp lại
 'reputation': ['reputation', 'noun', 'the opinion that people have about someone or something', 'danh tiếng', 'The city has a good reputation for its food.', 'Place'],
 'stranger': ['stranger', 'noun', 'a person you do not know', 'người lạ', 'A stranger helped me find the station.', 'People'],
}
def vv(*ws): return [V[w] for w in ws]
def tf(*qs): return ''.join(f'<div class="tfq"><p>{{{n}:no}} {t}</p>{{{n}:tf}}</div>' for n, t in qs)
def task(t): return f'<h3>📋 Đề bài</h3><p class="task"><b>{t}</b></p>'
T1 = 'In the past, many children grew up in large families with several brothers and sisters. What were the advantages and disadvantages of growing up in a large family? Give reasons for your answer and include any relevant examples from your own knowledge or experience.'
T2 = 'In the past, many people spent their whole lives in the town where they were born. Do you think there were more advantages or disadvantages to living in one place? Give reasons for your answer and include any relevant examples from your own knowledge or experience.'
T3 = 'In the past, most people lived in small villages where everybody knew each other. What were the advantages and disadvantages of living in a small community? Give reasons for your answer and include any relevant examples from your own knowledge or experience.'

DAYS = []

# ======================================================================= DAY 6
DAYS.append(dict(
 day=6, mins=[12, 8, 25, 25, 20], title='Kể chuyện ngày xưa', en='When I was a child', boo='love',
 pages='Complete SB trang 17 (Starting off), 20–21 (Speaking, Key grammar, Pronunciation), 24 (Writing)',
 path=['Present simple · 12 công thức Task 1 của Unit 1', '12 từ về gia đình · past simple · tìm ý lợi và hại', 'Dùng past simple để đọc tiểu sử và nối ý'],
 cls=[
  dict(t='flash', vocab=vv('generation','relative','sibling','close-knit','look after','responsible','social skills','lonely','attention','quarrel','support','housework'), topic='family & people'),
  dict(t='match'),
  dict(t='page', boo='gram', group='Grammar', title='Grammar – Past simple', sub='Chuyện đã xong trong quá khứ · cách đọc -ed',
   say='Unit 1 em tả nơi mình sống hôm nay. Unit 2 em kể chuyện ngày xưa, nên cần past simple.',
   blocks=[
    dict(b='formula', items=[
      ['Khẳng định', 'S + V-ed / động từ bất quy tắc', 'I **lived** with my grandparents. · We **went** to the river every day.', 'Dấu hiệu: in the past, when I was a child, ago, last year'],
      ['Phủ định, câu hỏi', 'did not + V · Did + S + V?', 'We **did not have** a car. · **Did** you **play** with your siblings?', 'Sau did, động từ trở về nguyên mẫu: did not have, không viết did not had'],
      ['To be', 'was / were', 'My family **was** close-knit. · My cousins **were** noisy.', 'I, he, she, it dùng was; you, we, they dùng were'],
      ['Cách đọc -ed', '/ɪd/ sau t, d · /t/ sau p, k, f, s, sh, ch · /d/ sau các âm còn lại', 'want**ed** /ɪd/ · help**ed** /t/ · play**ed** /d/', 'Chỉ sau t và d mới đọc thêm một tiếng']]),
    dict(b='mcq', tag='Phần A', title='Chọn dạng đúng', qs=[
      ['When I was a child, I ___ with ten relatives.', ['live', 'lived', 'was live'], 1, 'When I was a child là chuyện đã xong nên dùng <b>lived</b>.'],
      ['We ___ a television, so we played outside.', ['did not have', 'did not had', 'do not have'], 0, 'played cho biết đây là quá khứ. Sau did not, động từ giữ nguyên mẫu: <b>did not have</b>.'],
      ['My older sister ___ after me when my parents were at work.', ['looks', 'looked', 'was looked'], 1, 'were at work là quá khứ nên hai động từ cùng thì: <b>looked</b>.'],
      ['My brother and I ___ about toys every day.', ['quarrelled', 'are quarrelling', 'quarrels'], 0, 'Chuyện hồi nhỏ, nay đã hết: <b>quarrelled</b> (gấp đôi l rồi thêm ed).'],
      ['There ___ four generations in our house in 1990.', ['was', 'were', 'did'], 1, 'four generations là số nhiều và in 1990 là quá khứ nên dùng <b>were</b>.'],
      ['___ your grandmother teach you to cook?', ['Was', 'Does', 'Did'], 2, 'Có động từ thường teach và hỏi về quá khứ nên dùng <b>Did</b>.'],
      ['Từ nào có -ed đọc là /ɪd/?', ['needed', 'cooked', 'shared'], 0, 'need tận cùng bằng d nên -ed đọc thêm một tiếng: <b>needed</b>.'],
      ['Từ nào có -ed đọc là /t/?', ['played', 'started', 'helped'], 2, 'help tận cùng bằng âm p nên -ed đọc /t/: <b>helped</b>.']]),
    dict(b='gap', tag='Phần B', title='Chia động từ ở past simple', items=[
      ['My grandparents [[had]] (have) eight children.', 'have là động từ bất quy tắc: have, <b>had</b>.'],
      ['In the past, we [[spent]] (spend) every summer in the village.', 'spend là động từ bất quy tắc: spend, <b>spent</b>.'],
      ['My mother [[taught]] (teach) me to do the housework.', 'teach là động từ bất quy tắc: teach, <b>taught</b>.'],
      ['I [[studied]] (study) with my cousins in the evening.', 'study tận cùng bằng phụ âm + y nên đổi y thành i rồi thêm ed: <b>studied</b>.'],
      ['He [[felt]] (feel) lonely because he had no siblings.', 'feel là động từ bất quy tắc: feel, <b>felt</b>.'],
      ['My parents [[did not give|didn’t give|didn\'t give]] (not / give) me much attention because they were busy.', 'Phủ định quá khứ: did not + động từ nguyên mẫu, <b>did not give</b>.']]),
   ]),
  dict(t='page', boo='idea', group='Writing Task 2', title='Writing Task 2 – Tìm ý lợi và hại', sub='Công thức 1, 2, 3 · đề về gia đình đông người',
   say='Task 2 là bài viết ý kiến. Hôm nay mình chỉ cần hiểu đề và viết đúng từng ý.',
   blocks=[
    dict(b='text', html=task(T1)),
    dict(b='mcq', tag='Đọc đề', title='Hiểu đúng đề bài', qs=[
      ['Đề hỏi về thời gian nào?', ['hiện tại', 'quá khứ', 'tương lai'], 1, 'In the past và grew up cho biết phải viết bằng past simple.'],
      ['Bài viết bắt buộc phải có gì?', ['chỉ ý lợi', 'chỉ ý hại', 'cả ý lợi và ý hại'], 2, 'advantages <b>and</b> disadvantages: thiếu một bên là chưa trả lời đủ đề.'],
      ['Ý nào lạc đề?', ['Children in large families learned to share.', 'Large cities have a lot of traffic.', 'Parents had less time for each child.'], 1, 'Đề nói về gia đình đông người, không nói về thành phố lớn.']]),
    dict(b='text', html='<h3>⚖️ Bảng ý của đề này</h3><div class="two"><div class="g1"><b>👍 Advantages</b><br>• learn social skills<br>• help with the housework<br>• support each other, never lonely</div><div class="g2"><b>👎 Disadvantages</b><br>• less money for school<br>• less attention from parents<br>• quarrel, no quiet place to study</div></div>'),
    dict(b='formula', no=1, items=[
      ['Nói về ngày xưa', 'In the past, S + V-ed …', '**In the past**, many children **shared** a bedroom.', 'Task 2 về quá khứ: động từ chính dùng past simple'],
      ['Nêu lý do', 'Câu 1 + because + S + V', 'Children were not lonely **because** they had many siblings.', 'Sau because là một câu đủ chủ ngữ, động từ'],
      ['Nêu kết quả', 'Câu 1, so + câu 2', 'Parents had many children, **so** they had less time for each child.', 'Có dấu phẩy trước so. Không dùng because và so trong cùng một câu']]),
    dict(b='mcq', tag='Phần A', title='because hay so?', qs=[
      ['Older children looked after the younger ones, ___ they became responsible.', ['because', 'so', 'but'], 1, 'Trở nên có trách nhiệm là kết quả: <b>so</b>.'],
      ['Many children stopped going to school ___ their parents did not have enough money.', ['because', 'so', 'and'], 0, 'Không đủ tiền là lý do: <b>because</b>.'],
      ['Câu nào đúng?', ['Because they had many siblings, so they were not lonely.', 'They were not lonely because they had many siblings.', 'They were not lonely because had many siblings.'], 1, 'Không dùng because và so trong một câu, và sau because phải có chủ ngữ.']]),
    dict(b='gap', tag='Phần B', title='Hoàn thành ý của em', items=[
      ['In the past, children [[helped]] (help) with the housework.', 'In the past nên dùng past simple: <b>helped</b>.'],
      ['They learned social skills [[because]] they played together every day.', 'Chơi cùng nhau mỗi ngày là lý do: <b>because</b>.'],
      ['There were many children in one room, [[so]] it was difficult to study.', 'Khó học là kết quả của phòng đông người: <b>so</b>.'],
      ['Siblings often [[quarrelled]] (quarrel) about small things.', 'Chuyện ngày xưa, nhớ gấp đôi l: <b>quarrelled</b>.']]),
    dict(b='uj', tag='Phần C', title='Sắp xếp thành câu đúng', items=[
      ['Children were not lonely because they had many siblings.', 'Trẻ em không cô đơn vì có nhiều anh chị em.'],
      ['The family had less money, so some children did not go to school.', 'Gia đình có ít tiền hơn nên một số trẻ không đi học.']]),
   ]),
  dict(t='page', boo='speak', group='Speaking', title='Speaking Part 1 + 3 – My family', sub='3 câu Part 1 · bước đầu của Part 3',
   say='Part 1 vẫn là A-I-M-E của Unit 1. Part 3 có khung mới, hôm nay chỉ học bước đầu tiên!',
   blocks=[
    dict(b='aime', items=[
      ['Do you come from a large family or a small family?', [
        ['A', '', 'I come from a small family. There are only four people in my house.'],
        ['I', 'You know,', 'You know, we are a close-knit family, and we eat dinner together every evening.'],
        ['M', 'Personally,', 'Personally, I like it because my parents give me a lot of attention.'],
        ['E', 'When I was young,', 'When I was young, my grandparents lived with us, so the house was noisier.']]],
      ['As a child, did you spend more time with your family or your friends?', [
        ['A', '', 'I spent more time with my family.'],
        ['I', 'You know,', 'You know, my parents worked near our house, so they were always there.'],
        ['M', 'Personally,', 'Personally, I felt happy when I helped my mother in the kitchen.'],
        ['E', 'Nowadays,', 'Nowadays, I see my friends more often because we study together.']]],
      ['How did you spend your weekends when you were a child?', [
        ['A', '', 'I usually visited my relatives in the countryside.'],
        ['I', 'You know,', 'You know, my uncle had a big garden, and all the cousins played there.'],
        ['M', 'Personally,', 'Personally, I loved climbing trees, but I once fell and broke my arm!'],
        ['E', 'That’s why', 'That’s why I am more careful now.']]]]),
    dict(b='aime', title='Part 3: bước 1, trả lời thẳng', items=[
      ['Do you think families are smaller now than in the past?', [
        ['D', 'I think that', 'Yes, I do. I think that most families are much smaller now than in the past.']]]]),
    dict(b='mcq', tag='Thử tài', title='Câu nào là Direct answer tốt cho Part 3?', qs=[
      ['Do children today help their parents enough?', ['I help my mother every day.', 'I don’t think that most children help their parents enough.', 'My house is small.'], 1, 'Part 3 hỏi về mọi người nói chung, nên trả lời về <b>most children</b>, không kể về mình.'],
      ['Is it good to live with grandparents?', ['Yes, I believe that it is good for most children.', 'My grandmother is 70.', 'Grandparents.'], 0, 'Trả lời thẳng câu hỏi và có động từ ý kiến: <b>I believe that</b>.']]),
   ]),
 ],
 hw=[
  dict(t='page', boo='spell', group='Vocabulary + Grammar', title='Ôn từ vựng – My grandmother’s house', sub='12 từ của Day 6 trong một câu chuyện',
   say='Đây là chuyện ngày xưa nên các động từ đều ở past simple. Em để ý nhé!',
   blocks=[
    dict(b='cloze', tag='Phần A', title='Điền từ trong khung', bank=['attention','close-knit','generations','housework','lonely','look after','quarrelled','relatives','responsible','siblings','social skills','support'],
     text='<p>My grandmother grew up in a big house with three [[generations]]: her grandparents, her parents and the children. She had seven [[siblings]], four brothers and three sisters. Many other [[relatives]], such as aunts and uncles, lived in the same street.</p><p>Everybody shared the [[housework]]. My grandmother was the oldest girl, so she had to [[look after]] the babies. This made her very [[responsible]]. The children sometimes [[quarrelled]] about food, but they were always ready to [[support]] each other. It was a [[close-knit]] family.</p><p>“My parents had little time, so we did not get much [[attention]],” she says. “But I was never [[lonely]], and I learned good [[social skills]] because the house was always full of people.”</p>'),
    dict(b='gap', tag='Phần B', title='Chia động từ ở past simple', items=[
      ['They [[grew]] (grow) rice behind the house.', 'grow là động từ bất quy tắc: grow, <b>grew</b>.'],
      ['The children [[walked]] (walk) to school every day.', 'walk có quy tắc: thêm ed, đọc /t/.'],
      ['There [[was]] (be) only one bicycle for the whole family.', 'one bicycle là số ít và chuyện đã qua nên dùng <b>was</b>.'],
      ['She [[did not have|didn’t have|didn\'t have]] (not / have) her own bedroom.', 'Sau did not, động từ giữ nguyên mẫu: <b>did not have</b>.'],
      ['Her father [[bought]] (buy) a radio in 1965.', 'buy là động từ bất quy tắc: buy, <b>bought</b>.']])]),
  dict(t='page', boo='write', group='Writing + Grammar', title='Writing – Living in one place (tìm ý)', sub='Công thức 1, 2, 3 với một đề mới',
   say='Đề này sẽ theo em cả tuần: hôm nay tìm ý, Day 8 mở bài, Day 9 thân bài, Day 10 viết trọn bài.',
   blocks=[
    dict(b='text', html=task(T2)),
    dict(b='mcq', tag='Bước 1', title='Ý nào là lợi, ý nào là hại?', qs=[
      ['People knew all their neighbours.', ['advantage', 'disadvantage'], 0, 'Quen biết hàng xóm giúp mọi người hỗ trợ nhau: <b>advantage</b>.'],
      ['There were few job opportunities.', ['advantage', 'disadvantage'], 1, 'few nghĩa là rất ít. Ít cơ hội việc làm là <b>disadvantage</b>.'],
      ['Children saw their grandparents every day.', ['advantage', 'disadvantage'], 0, 'Gia đình gắn bó hơn: <b>advantage</b>.'],
      ['People did not learn about other cultures.', ['advantage', 'disadvantage'], 1, 'Ít hiểu biết về nơi khác: <b>disadvantage</b>.']]),
    dict(b='gap', tag='Bước 2', title='Tìm lỗi sai và viết lại từ đúng', items=[
      ['In the past, people <u>live</u> near their relatives. → [[lived]]', 'In the past nên động từ phải ở past simple: <b>lived</b>.'],
      ['They did not <u>travelled</u> very far. → did not [[travel]]', 'Sau did not, động từ trở về nguyên mẫu: <b>travel</b>.'],
      ['Because life was simple, <u>so</u> people were relaxed. → bỏ từ [[so]]', 'Một câu chỉ dùng because hoặc so, không dùng cả hai.'],
      ['Life was boring because <u>was</u> nothing to do. → because [[there was]] nothing to do', 'Sau because phải có chủ ngữ: <b>there was</b>.']]),
    dict(b='write', tag='Bước 3', title='Viết 4 câu ý tưởng', min=40, task='<p>Write <b>two advantages</b> and <b>two disadvantages</b> of living in one place in the past. Use <b>In the past, …</b>, <b>because</b> and <b>so</b>.</p>',
      check=['Động từ ở past simple', 'Có ít nhất một câu <b>because</b> và một câu <b>, so</b>', 'Không dùng because và so trong cùng một câu'],
      model='<p>In the past, people were not lonely because their relatives lived near them. They knew all their neighbours, so it was easy to ask for help. However, there were only a few kinds of jobs, so some people did not earn much money. Life was sometimes boring because nothing new happened.</p>')]),
  dict(t='dict', title='A noisy house', segs=[
    [['Nam', 'When I was a [[child]], I lived with my [[grandparents]].']],
    [['Nam', 'There were three [[generations]] in our small [[house]].']],
    [['Nam', 'I had four [[siblings]], so the house was very [[noisy]].']],
    [['Nam', 'We [[shared]] one bedroom, and we sometimes [[quarrelled]].']],
    [['Nam', 'My oldest sister [[looked]] after us when our [[parents]] worked.']],
    [['Nam', 'I was never [[lonely]], and I miss that [[time]].']]]),
 ],
 book='WB trang 15 (Grammar) · Destination B1 Unit 2', app='Speaking trên app: Part 1, câu 1–3 về gia đình',
 extra=[['L','Alice’s farm','../ielts-listening-dang-2/bai-2/'],['R','Alexander Henderson, câu 9–13','../ielts-cambridge/c14t2p1/'],['L','A part-time job','../ielts-listening-dang-2/bai-31/'],['R','Henry Moore, câu 8–13','../ielts-cambridge/c15t3p1/'],['L','Adventure holiday','../ielts-listening-dang-2/bai-28/'],['R','The importance of children’s play, câu 1–8','../ielts-cambridge/c14t1p1/']],
))

# ======================================================================= DAY 7
DAYS.append(dict(
 day=7, mins=[8, 5, 18, 19, 25, 15], title='Đọc tiểu sử, nối ý thành câu dài', en='A life of adventure', boo='road',
 pages='Complete SB trang 17–18 (Reading 1), 19–20 (Listening, Speaking)',
 path=['12 từ về gia đình · past simple · because, so', '8 từ mới · flow-chart, ghi chú · nối câu bằng who, by, although', 'Dùng câu dài để viết mở bài Task 2'],
 cls=[
  dict(t='flash', vocab=vv('explorer','expedition','remote','companion','fluent','experienced','award','set off','responsible','support','stranger','reputation'), topic='adventure & people', old=4),
  dict(t='match'),
  dict(t='read', group='Reading', title='Reading – The quiet road of Edith Marlow', post='Would you like to go on a five-month expedition? Why / Why not?', sub='Flow-chart completion, Short-answer questions · 9 câu', qtitle='Questions 1–9', rub='Choose NO MORE THAN TWO WORDS from the passage for each answer.',
   say='Flow-chart đi theo thời gian. Gạch chân các năm trong bài trước rồi mới điền.',
   pre=[['Flow-chart về cuộc đời một người thường xếp theo gì?', ['theo thời gian', 'theo bảng chữ cái', 'theo độ dài'], 0, 'Từ lúc sinh ra đến về sau, nên đáp án cũng theo thứ tự trong bài.'],['to begin a journey', ['set off', 'look after', 'give up'], 0, 'to begin a journey = <b>set off</b>.'],['far away from cities', ['fluent', 'remote', 'experienced'], 1, 'far away from cities = <b>remote</b>.']],
   ptitle='The quiet road of Edith Marlow',
   text='''<p>Edith Marlow was a British explorer who travelled at a time when most people believed that long journeys were only for men. She visited remote parts of Central Asia, usually with just one companion, a local guide.</p>
<p>Marlow was born in Bristol in 1886. She was the youngest of seven siblings, and her parents could not pay for all of them to go to school, so <span class="ev" data-q="1">she learned to read and write at home</span>. <span class="ev" data-q="7">Her father had a small shop that sold clocks</span>, and she helped him there until she was eighteen. Later, <span class="ev" data-q="2">she moved to London and worked as a nurse</span> in a large hospital.</p>
<p>In 1912, she won some money in a newspaper competition and spent all of it on a ticket to Samarkand. She stayed there for two years with a local family, and <span class="ev" data-q="3">this was how she became fluent in Uzbek</span>. Then war began in Europe, and she returned to England.</p>
<p>Her most famous expedition set off in 1921. For five months, <span class="ev" data-q="4">Marlow and her guide, Karim, crossed the mountains on horses</span>. Nobody in Europe had good information about the area, so <span class="ev" data-q="9">she drew a map every evening</span> by the light of a small lamp. The weather was terrible. Once, <span class="ev" data-q="8">they had to wait in a cave for nine days</span> because of the snow. “Karim told me stories so that I would not be afraid,” she wrote.</p>
<p>After the journey, she wrote a book called <i>The Quiet Road</i>, which sold 40,000 copies. Two years later, <span class="ev" data-q="5">she received a gold medal for the book</span>. Marlow did not spend her money on a big house. Instead, <span class="ev" data-q="6">she opened a library in Bristol</span>, where children from poor families could read for free. It is still there today, and her lamp stands next to the front door.</p>''',
   qs='''<h3>Edith Marlow</h3><div class="flow"><div>Born in Bristol in 1886</div><div>Learned to read and write at {1}</div><div>Worked as a {2} in London</div><div>Lived in Samarkand and became fluent in {3}</div><div>Crossed the mountains on {4} in 1921</div><div>Received a gold {5} for her book</div><div>Opened a {6} for poor children</div></div>
<h3>Answer the questions</h3><p>{7} What did Marlow’s father sell?</p><p>{8} How long did Marlow and Karim wait in a cave?</p><p>{9} What did Marlow draw every evening?</p>''',
   ans=[['home'],['nurse'],['Uzbek'],['horses'],['medal'],['library'],['clocks'],['nine days','9 days'],['a map','map']],
   ex=['Không đi học ở trường mà học ở <b>home</b>.','Worked as a = làm nghề: <b>nurse</b>.','became fluent in + ngôn ngữ: <b>Uzbek</b>.','crossed … on = đi bằng: <b>horses</b>.','a gold ___ : huy chương vàng, <b>medal</b>.','children from poor families = poor children: <b>library</b>.','sold là quá khứ của sell: <b>clocks</b>.','How long hỏi độ dài thời gian: <b>nine days</b>.','drew là quá khứ của draw: <b>a map</b>.']),
  dict(t='listen', group='Listening', title='Listening – A companion for the bike trip', post='What skills should a good travel companion have? Say three.', sub='Note completion · 10 câu', rub='Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
   say='Ở Unit 1 em điền form. Ghi chú cũng giống vậy: đọc tiêu đề từng phần rồi đoán loại từ.',
   pre=[['Ô 4 – has cycled across ___ : cần gì?', ['một nơi chốn', 'một nghề', 'một con số'], 0, 'cycled across + tên nơi chốn, thường là một nước.'],['Ô 7 – can speak ___ : cần gì?', ['một ngôn ngữ', 'một động từ', 'một ngày'], 0, 'speak + ngôn ngữ, nhớ viết hoa.'],['Ô 10 – call him after ___ : cần gì?', ['một giờ', 'một tên', 'một món ăn'], 0, 'after + giờ trong ngày.']],
   form='''<div class="notes"><h3>New companion for the bike trip</h3><p>Name: Oscar {1}</p><p>Age: {2}</p><p>Job: {3}</p><p><b>Other trips</b></p><ul><li>has cycled across {4}</li><li>walked along a {5} in Canada</li></ul><p><b>Skills</b></p><ul><li>did a {6} course last year</li><li>can speak {7}</li><li>knows how to repair {8}</li></ul><p><b>Free time:</b> enjoys {9}</p><p><b>Phone:</b> call him after {10} p.m.</p></div>''',
   ans=[['Whitby'],['27','twenty-seven'],['photographer'],['Portugal'],['river'],['first aid','first-aid'],['Spanish'],['bikes','bicycles'],['cooking'],['6.30','6:30','half past six','half past 6']],
   ex=['Đánh vần W-H-I-T-B-Y.','Ban đầu tưởng 25, sau đó nói đúng là 27.','Trước đây là giáo viên, bây giờ là <b>photographer</b>.','Không phải Spain mà là <b>Portugal</b>.','walked along a <b>river</b>.','khóa sơ cứu: <b>first aid</b>.','học ở trường: <b>Spanish</b>.','repair = fix: <b>bikes</b>.','likes cooking = enjoys <b>cooking</b>.','half past six = <b>6.30</b>.'],
   audio=[['Lucy','Hi, Ben. Good news! I think I’ve found somebody for our bike trip.'],['Ben','Really? That’s great. Who is it?'],['Lucy','His name’s Oscar Whitby. That’s W, H, I, T, B, Y. He’s a friend of my cousin.'],['Ben','OK, let me write this down. How old is he? About 25, like us?'],['Lucy','A little older. He’s 27.'],['Ben','And what does he do?'],['Lucy','Well, he was a teacher, but he left that job. Now he’s a photographer, so we’ll get some good pictures!'],['Ben','Nice. Has he done any long bike trips before?'],['Lucy','Yes, he has. Last summer he wanted to cross Spain, but it was too hot, so he cycled across Portugal instead.'],['Ben','That sounds good. Anything else?'],['Lucy','He once went to Canada and walked along a river for three weeks. He carried all his food with him.'],['Ben','Wow. So he’s experienced. But what can he do to help us?'],['Lucy','A lot, actually. He did a first aid course last year, so he can help if one of us has an accident.'],['Ben','That’s important. And our trip is in Mexico, so does he speak the language?'],['Lucy','He does. He studied Spanish at school, and he can have a simple conversation.'],['Ben','Perfect. My Spanish is terrible. And if we have a problem on the road?'],['Lucy','He knows how to fix bikes. He worked in a shop when he was a student.'],['Ben','He sounds like the right person! What does he like doing in his free time?'],['Lucy','He doesn’t like sports on television, but he loves cooking.'],['Ben','Good, because I can only make sandwiches. Can I call him tonight?'],['Lucy','Yes, but he works until six, so call him after half past six.'],['Ben','Great. I’ll do that.']]),
  dict(t='page', boo='idea', group='Writing Task 2', title='Writing Task 2 – Nối ý thành câu dài', sub='Công thức 4, 5, 6, 7 · who, by, although, which meant that',
   say='Hôm trước em viết từng ý ngắn. Hôm nay mình ghép chúng thành câu hay hơn, giống lúc nối hai con số ở Day 2.',
   blocks=[
    dict(b='gap', tag='Nhớ lại', title='Công thức 1–3 của Day 6', items=[
      ['In the past, many families [[had]] (have) six or seven children.', 'In the past đi với past simple: <b>had</b>.'],
      ['Children were not lonely [[because]] they had many siblings.', 'Có nhiều anh chị em là lý do: <b>because</b>.'],
      ['Parents were very busy, [[so]] they gave each child less attention.', 'Ít quan tâm hơn là kết quả: <b>so</b>.']]),
    dict(b='formula', no=4, items=[
      ['Tả thêm về người', 'N chỉ người + who + V', 'Children **who grew up in large families** learned to share.', 'who thay cho người, sau who là động từ, không thêm they'],
      ['Nói cách làm', 'by + V-ing', 'They learned social skills **by playing** with their siblings.', 'Sau by luôn là V-ing'],
      ['Hai ý trái ngược', 'Although + S + V, S + V', '**Although** they were poor, they were happy.', 'Có dấu phẩy ở giữa. Không dùng but trong cùng câu'],
      ['Nói hậu quả', '…, which meant that + S + V', 'The family had less money, **which meant that** some children left school early.', 'Thay cho so khi muốn câu trang trọng hơn']]),
    dict(b='mcq', tag='Phần A', title='Chọn đáp án đúng', qs=[
      ['People ___ lived in villages knew all their neighbours.', ['which', 'who', 'who they'], 1, 'People là người nên dùng <b>who</b>, phía sau không lặp lại they.'],
      ['Older children became responsible by ___ after the younger ones.', ['look', 'looked', 'looking'], 2, 'Sau by là V-ing: <b>looking</b>.'],
      ['Although they often quarrelled, ___ they loved each other.', ['but', 'so', '(không cần từ nào)'], 2, 'Đã có Although thì không dùng thêm but hay so.'],
      ['Many children shared one room, which ___ that it was hard to study.', ['means', 'meant', 'meaning'], 1, 'shared là quá khứ nên động từ sau which cũng ở quá khứ: <b>meant</b>.'],
      ['Which sentence is correct?', ['Children learned by help their parents.', 'Although life was hard, families were close-knit.', 'Parents which worked hard were tired.'], 1, 'Câu 1 cần helping, câu 3 cần who. Câu 2 đúng: Although + câu, câu.']]),
    dict(b='uj', tag='Phần B', title='Ghép thành một câu dài', items=[
      ['Children who had many siblings learned to share.', 'Trẻ có nhiều anh chị em học được cách chia sẻ.'],
      ['They helped their parents by doing the housework.', 'Các em giúp bố mẹ bằng cách làm việc nhà.'],
      ['Although the house was noisy, nobody was lonely.', 'Dù ngôi nhà ồn ào, không ai cô đơn.']]),
    dict(b='gap', tag='Phần C', title='Nâng cấp: nối hai câu thành một', items=[
      ['Some children had many siblings. They were never lonely. → Children [[who]] had many siblings were never lonely.', '<b>who</b> thay cho children, nhờ vậy hai câu thành một.'],
      ['They played together. They learned social skills. → They learned social skills by [[playing]] together.', 'Cách học được kỹ năng: by + <b>playing</b>.'],
      ['The family was poor. They supported each other. → [[Although]] the family was poor, they supported each other.', 'Hai ý trái ngược: <b>Although</b> đứng đầu câu.'],
      ['Parents worked all day. Children had less attention. → Parents worked all day, which [[meant]] that children had less attention.', 'Cả câu ở quá khứ: which <b>meant</b> that.']]),
   ]),
  dict(t='page', boo='speak', group='Speaking', title='Speaking Part 1 + 3 – School days', sub='2 câu Part 1 · Part 3 thêm Explanation',
   say='Part 3 hôm nay có hai bước: trả lời thẳng, rồi giải thích vì sao.',
   blocks=[
    dict(b='aime', items=[
      ['What did you enjoy most about primary school?', [
        ['A', '', 'I enjoyed the art lessons most.'],
        ['I', 'You know,', 'You know, our classroom was full of pictures, and we could paint anything.'],
        ['M', 'Personally,', 'Personally, I was not good at drawing, but I felt relaxed there.'],
        ['E', 'That’s why', 'That’s why I still draw when I am tired.']]],
      ['Who was your best teacher when you were a child?', [
        ['A', '', 'My best teacher was Mr Hung, who taught us English.'],
        ['I', 'You know,', 'You know, he was experienced, and he always told funny stories.'],
        ['M', 'Personally,', 'Personally, I was a shy student, and he supported me a lot.'],
        ['E', 'Nowadays,', 'Nowadays, I still visit him every November.']]]]),
    dict(b='aime', title='Part 3: bước 2, thêm lời giải thích', items=[
      ['Why do some people lose contact with their old friends?', [
        ['D', 'I think that', 'I think that people lose contact mainly because they move to new places.'],
        ['Ex', 'This is because', 'This is because they start a new job or a new school, so they do not have time to meet their old friends.']]]]),
    dict(b='gap', tag='Marker', title='Hoàn thành câu trả lời Part 3', items=[
      ['I [[think]] that travelling with a companion is better than travelling alone.', 'Direct answer mở đầu bằng I <b>think</b> that.'],
      ['This is [[because]] a companion can help you when you have a problem.', 'Explanation mở đầu bằng This is <b>because</b>.']]),
   ]),
 ],
 hw=[
  dict(t='page', boo='spell', group='Vocabulary + Grammar', title='Ôn từ vựng – The mountain nurse', sub='8 từ mới và 4 từ đã học',
   say='Đọc hết đoạn văn một lần, rồi mới điền từ đầu tiên nhé!',
   blocks=[
    dict(b='cloze', tag='Phần A', title='Điền từ trong khung', bank=['award','companion','expedition','experienced','explorer','fluent','look after','remote','responsible','set off','strangers','support'],
     text='<p>Greta Holm was not a famous [[explorer]], but she travelled more than most of them. She was a nurse who worked in [[remote]] villages in the mountains, where there was no hospital. Every Monday, she [[set off]] on foot at five in the morning with her only [[companion]], a big brown dog.</p><p>At first, people did not trust [[strangers]], so her job was difficult. After a year, she was [[fluent]] in their language, and families began to invite her in. She was [[responsible]] for 14 villages, and she had to [[look after]] more than 200 children.</p><p>In 1974, an [[expedition]] got lost in the snow near one village. Greta was the most [[experienced]] walker in the area, so she led the men home. The next year, she won an [[award]]. “I could not do this job without the [[support]] of the villagers,” she said.</p>'),
    dict(b='gap', tag='Phần B', title='Chia động từ ở past simple', items=[
      ['The explorers [[left]] (leave) the village at dawn.', 'leave là động từ bất quy tắc: leave, <b>left</b>.'],
      ['She [[carried]] (carry) medicine in a small bag.', 'carry tận cùng bằng phụ âm + y: đổi y thành i, <b>carried</b>.'],
      ['The bus [[stopped]] (stop) at the last village.', 'stop có một nguyên âm + một phụ âm cuối nên gấp đôi p: <b>stopped</b>.'],
      ['They [[did not find|didn’t find|didn\'t find]] (not / find) the road in the snow.', 'Sau did not, động từ giữ nguyên mẫu: <b>did not find</b>.']])]),
  dict(t='page', boo='write', group='Writing + Grammar', title='Writing – Living in one place (nối ý)', sub='Công thức 4, 5, 6, 7 với đề của tuần này',
   say='Lấy lại các ý em viết hôm trước, hôm nay mình ghép chúng cho hay hơn.',
   blocks=[
    dict(b='text', html=task(T2)),
    dict(b='gap', tag='Bước 1', title='Nối hai câu thành một', items=[
      ['Some people stayed in one town. They had close friends. → People [[who]] stayed in one town had close friends.', '<b>who</b> thay cho people, không viết they nữa.'],
      ['They helped their neighbours. They built a strong community. → They built a strong community by [[helping]] their neighbours.', 'Cách làm: by + <b>helping</b>.'],
      ['Life was simple. It was sometimes boring. → [[Although]] life was simple, it was sometimes boring.', 'Hai ý trái ngược nhau: <b>Although</b>.'],
      ['There was only one school. Children had no choice. → There was only one school, [[which]] meant that children had no choice.', '…, <b>which</b> meant that nêu hậu quả.']]),
    dict(b='mcq', tag='Bước 2', title='Lỗi ở đâu?', qs=[
      ['“Although people were poor, but they were happy.”', ['thừa but', 'sai thì', 'thiếu who'], 0, 'Đã có Although thì bỏ <b>but</b>.'],
      ['“People who they never moved knew everybody.”', ['thừa who', 'thừa they', 'sai moved'], 1, 'who đã là chủ ngữ nên bỏ <b>they</b>.'],
      ['“They saved money by grow vegetables.”', ['grow phải là growing', 'by phải là for', 'saved phải là save'], 0, 'Sau by là V-ing: <b>growing</b>.']]),
    dict(b='write', tag='Bước 3', title='Viết 4 câu dài', min=45, task='<p>Write <b>four sentences</b> about living in one place in the past. Use each formula once: <b>who</b>, <b>by + V-ing</b>, <b>Although</b>, <b>which meant that</b>.</p>',
      check=['Đủ 4 công thức', 'Không có Although … but', 'Tất cả động từ chính ở past simple'],
      model='<p>People who lived in the same town all their lives had many old friends. They supported each other by sharing food and tools. Although life was sometimes boring, most people felt safe. There were only a few companies in small towns, which meant that it was difficult to find a good job.</p>')]),
  dict(t='dict', title='The guide from the mountains', segs=[
    [['Tom', 'My grandfather was a [[guide]] in the mountains.']],
    [['Tom', 'He was very [[experienced]], and he knew every [[road]].']],
    [['Tom', 'In 1980, he joined an [[expedition]] to a remote [[lake]].']],
    [['Tom', 'They set [[off]] in May and came back in [[August]].']],
    [['Tom', 'Although the trip was [[difficult]], he never gave [[up]].']],
    [['Tom', 'He told us his [[stories]] by the fire every [[winter]].']]]),
 ],
 book='WB trang 15–16 (Vocabulary)', app='Speaking trên app: Part 1, câu 4–5 về trường học',
 extra=[['L','A volunteer club','../ielts-listening-dang-2/bai-23/'],['R','Stepwells, câu 6–8','../ielts-cambridge/c10t1p1/'],['L','Car for sale','../ielts-listening-dang-2/bai-8/'],['R','Roman tunnels, câu 11–13','../ielts-cambridge/c16t4p1/']],
))

# ======================================================================= DAY 8
DAYS.append(dict(
 day=8, mins=[8, 5, 19, 18, 25, 15], title='True, False, Not Given và mở bài', en='People who teach us', boo='teacher',
 pages='Complete SB trang 22–23 (Reading 2, Vocabulary), 24–25 (Writing) · WB trang 14 (Listening)',
 path=['8 từ về phiêu lưu · nối câu bằng who, by, although', '8 từ mới · True / False / Not Given · mở bài Task 2', 'Viết thân bài cho mở bài hôm nay'],
 cls=[
  dict(t='flash', vocab=vv('traditional','memorise','navigate','confident','patient','inspire','knowledge','strict','experienced','explorer','attention','support'), topic='learning & teaching', old=4),
  dict(t='match'),
  dict(t='read', group='Reading', title='Reading – The man who reads the desert', post='What traditional skill would you like to learn from an older person?', sub='True / False / Not Given · 8 câu', qtitle='Questions 1–8', rub='Do the statements agree with the information in the passage? Choose TRUE, FALSE or NOT GIVEN.',
   say='FALSE là bài nói ngược lại. NOT GIVEN là bài không nói gì về điều đó.',
   pre=[['Bài viết: “Tom has two sons.” Câu hỏi: “Tom has two daughters.”', ['TRUE', 'FALSE', 'NOT GIVEN'], 2, 'Bài chỉ nói về con trai, không nói Tom có con gái hay không: <b>NOT GIVEN</b>.'],['Bài viết: “Tom has never been abroad.” Câu hỏi: “Tom went to Japan last year.”', ['TRUE', 'FALSE', 'NOT GIVEN'], 1, 'never been abroad nói ngược với went to Japan: <b>FALSE</b>.'],['Bài viết: “Tom learned to swim when he was four.” Câu hỏi: “Tom could swim as a child.”', ['TRUE', 'FALSE', 'NOT GIVEN'], 0, 'Bốn tuổi là còn nhỏ, cùng ý nghĩa: <b>TRUE</b>.']],
   ptitle='The man who reads the desert',
   text='''<p>Yusuf Barka is 71 years old, and he has crossed the desert more than 200 times. He has never used a map, a phone or a compass. “The sand talks to me,” he says. Modern tour companies navigate with satellites, but <span class="ev" data-q="1">when their machines stop working, they still call Yusuf</span>.</p>
<p>He learned his traditional skills from an unusual teacher. In most families, it was the men who led the camels, but <span class="ev" data-q="2">Yusuf’s teacher was his grandmother</span>. <span class="ev" data-q="3">Every evening, she took him outside and taught him the names of the stars.</span> He had to memorise one new star each night and find it again the next evening. She was strict, but she was also very patient.</p>
<p>During the day, Yusuf looks at the shape of the sand. The wind in his region usually comes from the same direction, so it builds small hills that all point the same way. He also <span class="ev" data-q="4">watches the birds, because they fly towards water in the early morning</span>. In 1988, <span class="ev" data-q="5">this knowledge saved 12 travellers whose truck broke down</span>. Yusuf walked for two days, found water and came back with help.</p>
<p><span class="ev" data-q="6">His three children did not want to become guides. They live in the city and work in offices.</span> At first, Yusuf was sad because he thought that his skills would disappear. Then, in 2009, a teacher invited him to speak at a school. His stories inspired the students, and some of them asked him for lessons. Today, <span class="ev" data-q="7">he teaches 15 young people, and seven of them are girls</span>.</p>
<p>Yusuf has also changed his mind about one thing. In the past, desert guides never wrote their secrets down. Now <span class="ev" data-q="8">he lets his students draw the stars in their notebooks</span>. “It is better to share knowledge than to lose it,” he says.</p>''',
   qs=tf((1, 'Modern tour companies never ask Yusuf for help.'), (2, 'Yusuf learned his skills from a woman in his family.'), (3, 'Yusuf’s brothers also learned the names of the stars.'), (4, 'Birds can help people to find water in the desert.'), (5, 'The 12 travellers gave Yusuf money for his help.'), (6, 'Yusuf’s children are desert guides.'), (7, 'Most of Yusuf’s students are girls.'), (8, 'Yusuf’s students are allowed to make notes.')),
   ans=[['FALSE'],['TRUE'],['NOT GIVEN'],['TRUE'],['NOT GIVEN'],['FALSE'],['FALSE'],['TRUE']],
   ex=['Khi máy hỏng, họ vẫn gọi Yusuf, trái với never.','grandmother là một phụ nữ trong gia đình.','Bài không nhắc đến anh em của Yusuf.','Chim bay về phía có nước vào sáng sớm.','Bài kể ông đã cứu 12 người nhưng không nói họ có trả tiền hay không.','Ba người con làm việc ở văn phòng.','7 trong 15 là chưa đến một nửa, trái với most.','are allowed to = lets; make notes = draw … in their notebooks.']),
  dict(t='listen', group='Listening', title='Listening – An interview for City Life', post='Would you like to walk along the coast of your country? Why / Why not?', sub='Note completion · 10 câu', rub='Complete the notes. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
   say='Người nói hay sửa lại lời mình. Nghe hết câu rồi mới viết đáp án!',
   pre=[['Ô 3 – Total distance: ___ km cần gì?', ['một con số', 'một tháng', 'một nghề'], 0, 'Trước km là một con số.'],['Ô 4 – Started in ___ cần gì?', ['một tháng', 'một đồ vật', 'một con vật'], 0, 'Started in + tháng hoặc năm.'],['Ô 8 – the ___ award: cần gì?', ['tên giải thưởng', 'một giờ', 'một địa chỉ'], 0, 'Tên giải thưởng, thường viết hoa.']],
   form='''<div class="notes"><h3>City Life magazine: interview notes</h3><p>Name: Tom {1}</p><p>Job: bus {2}</p><p><b>The walk</b></p><ul><li>Total distance: {3} km along the coast</li><li>Started in {4}</li><li>Slept in a {5} most nights</li><li>Biggest problem: his {6}</li></ul><p><b>Why he did it</b></p><ul><li>to raise money for a {7}</li></ul><p>Won the {8} award</p><p>Next plan: write a {9}</p><p>Photos: meet him at the {10} on Saturday</p></div>''',
   ans=[['Fielding'],['driver'],['1,900','1900'],['March'],['tent'],['boots'],['hospital'],['Local Hero'],['book'],['beach']],
   ex=['Đánh vần F-I-E-L-D-I-N-G.','drive buses = là bus <b>driver</b>.','Kế hoạch là 1,500 nhưng thực tế đi <b>1,900</b>.','Không phải April mà là <b>March</b>.','Không ngủ khách sạn, ngủ trong <b>tent</b>.','Mưa không phải vấn đề, <b>boots</b> mới là vấn đề.','raise money = collect money: <b>hospital</b>.','Tên giải: <b>Local Hero</b>.','Không chạy marathon mà viết <b>book</b>.','Không ở nhà ga mà ở <b>beach</b>.'],
   audio=[['Anna','Hello, is that Tom? This is Anna from City Life magazine. Can I ask you a few questions about your walk?'],['Tom','Of course. Go ahead.'],['Anna','First, can you spell your surname for me?'],['Tom','It’s Fielding. F, I, E, L, D, I, N, G.'],['Anna','Thanks. And you’re not a professional sportsman, are you?'],['Tom','No, not at all! I drive buses. I’ve been a bus driver for 16 years.'],['Anna','And you walked along the coast. How far did you go?'],['Tom','The plan was 1,500 kilometres, but I got lost a few times, so in the end it was 1,900 kilometres.'],['Anna','Wow! When did you start?'],['Tom','I wanted to set off in April, but I was too excited to wait, so I started in March.'],['Anna','Wasn’t it cold? Did you stay in hotels?'],['Tom','Only twice. Most nights, I slept in a small tent.'],['Anna','What was the biggest problem? The rain, I suppose?'],['Tom','Actually, I didn’t mind the rain. The biggest problem was my boots. They were new, and they hurt my feet for weeks.'],['Anna','Oh dear. So why did you do it?'],['Tom','I wanted to collect money for a hospital. The doctors there looked after my son when he was very ill.'],['Anna','That’s a wonderful reason. And I heard that you won an award.'],['Tom','Yes, the Local Hero award. I was very surprised!'],['Anna','What are you going to do next? Another walk? A marathon?'],['Tom','No, no more walking for a while! I’m going to write a book about the people I met.'],['Anna','Lovely. We’d also like to take some photos. Can we meet at the station on Saturday?'],['Tom','The station isn’t very pretty. How about the beach? That’s where I finished my walk.'],['Anna','Good idea. The beach on Saturday, then. Thank you, Tom.']]),
  dict(t='page', boo='write', group='Writing Task 2', title='Writing Task 2 – Mở bài hai câu', sub='Công thức 8, 9 · đề về gia đình đông người',
   say='Mở bài Task 1 em đã viết ở Day 3. Mở bài Task 2 cũng đổi từ của đề, rồi thêm một câu cho biết bài sẽ viết gì.',
   blocks=[
    dict(b='text', html=task(T1)),
    dict(b='gap', tag='Nhớ lại', title='Công thức 4–7 của Day 7', items=[
      ['Children [[who]] had many siblings learned to share.', '<b>who</b> thay cho children.'],
      ['They became responsible by [[doing]] (do) the housework.', 'Sau by là V-ing: <b>doing</b>.'],
      ['[[Although]] they were poor, they supported each other.', 'Hai ý trái ngược: <b>Although</b>.']]),
    dict(b='formula', no=8, items=[
      ['Câu 1: Background', 'In the past, it was common for + người + to V …', '**In the past, it was common for** children **to grow up** with many siblings.', 'Đổi từ của đề: many children grew up → it was common for children to grow up'],
      ['Câu 2: Thesis', 'Although this had some drawbacks / benefits, I believe that …', '**Although this had some drawbacks, I believe that** there were more advantages.', 'Cho người chấm biết ý kiến và nội dung bài. drawback = disadvantage']]),
    dict(b='mcq', tag='Phần A', title='Mở bài nào tốt hơn?', qs=[
      ['Câu Background', ['In the past, many children grew up in large families with several brothers and sisters.', 'In the past, it was common for children to have many siblings.', 'I have two brothers and one sister.'], 1, 'Câu 1 chép nguyên đề, câu 3 kể chuyện riêng. Câu 2 giữ ý và đổi từ.'],
      ['Câu Thesis', ['Although this had some drawbacks, I believe that it was good for most children.', 'I will write about large families.', 'What do you think about large families?'], 0, 'Câu 1 có cả hai mặt và ý kiến rõ ràng.'],
      ['Từ nào thay được cho disadvantages?', ['benefits', 'drawbacks', 'relatives'], 1, 'disadvantages = <b>drawbacks</b>. benefits là lợi ích.'],
      ['Từ nào thay được cho brothers and sisters?', ['siblings', 'companions', 'generations'], 0, 'brothers and sisters = <b>siblings</b>.']]),
    dict(b='uj', tag='Phần B', title='Sắp xếp thành mở bài', items=[
      ['In the past, it was common for parents to have many children.', 'Background'],
      ['Although this had some drawbacks, I believe that there were more advantages.', 'Thesis']]),
    dict(b='write', tag='Phần C', title='Viết mở bài bằng từ của em', min=28, task='<p>Write your own <b>introduction</b> (two sentences) for this task.</p>',
      check=['Câu 1 đổi ít nhất 2 từ của đề', 'Câu 2 có ý kiến: <b>I believe that …</b>', 'Chưa nêu ví dụ, chưa kể chi tiết'],
      model='<p>In the past, it was common for people to live with many brothers, sisters and other relatives. Although this had some drawbacks, I believe that growing up in a large family was good for most children.</p>'),
   ]),
  dict(t='page', boo='speak', group='Speaking', title='Speaking Part 2 + 3 – A teacher I remember', sub='Một thẻ Part 2 · Part 3 thêm Example',
   say='Thẻ hôm nay kể về một người, nên nhớ dùng past simple và các từ patient, strict, inspire.',
   blocks=[
    dict(b='cue', title='Describe a teacher who has influenced you.', points=['who the teacher was', 'what subject they taught', 'what they were like'], last='how this teacher influenced you',
      rows=[
       ['Who', 'Trả lời thẳng', 'I’d like to talk about Ms Lan, my teacher in grade five.'],
       ['What', 'Trả lời thẳng', 'She taught us history, and she knew hundreds of stories.'],
       ['How', 'Trả lời thẳng', 'She was strict about homework, but she was very patient when we asked questions.'],
       ['A', 'There are many reasons why …', 'There are many reasons why she influenced me.'],
       ['I', 'You know, when it comes to …', 'You know, when it comes to teaching, she had her own way. She asked us to act like people in the past.'],
       ['M', 'As for me, …', 'As for me, I was a quiet child, and she helped me to become more confident.'],
       ['E', 'Looking ahead, …', 'Looking ahead, I hope that I can inspire other people as she inspired me.']]),
    dict(b='aime', title='Part 3: bước 3, thêm ví dụ', items=[
      ['What makes a good teacher?', [
        ['D', 'I believe that', 'I believe that a good teacher must be patient.'],
        ['Ex', 'This is because', 'This is because students learn at different speeds, and some of them need more time.'],
        ['Eg', 'For example,', 'For example, my maths teacher explained one problem four times, and in the end everybody understood it.']]]]),
    dict(b='timer'),
   ]),
 ],
 hw=[
  dict(t='page', boo='spell', group='Vocabulary + Grammar', title='Ôn từ vựng – The last boat builder', sub='8 từ mới và 4 từ đã học · có True / False / Not Given',
   say='Điền từ xong, em dùng luôn đoạn văn này để luyện True, False, Not Given.',
   blocks=[
    dict(b='cloze', tag='Phần A', title='Điền từ trong khung', bank=['attention','confident','experienced','explorers','inspired','knowledge','memorised','navigate','patient','strict','support','traditional'],
     text='<p>Mr Tam builds [[traditional]] wooden boats without any drawings. He learned the job from his father, who was a very [[strict]] teacher. “If I made a mistake, I had to start again,” he says. He [[memorised]] the size of every piece of wood, and after ten years he was finally [[confident]] enough to build a boat alone.</p><p>Long ago, [[explorers]] used boats like these to cross the sea, and they could [[navigate]] by the stars. Today, Mr Tam is the most [[experienced]] builder in his village. He wants to share his [[knowledge]], so he teaches a free class every Sunday. He is more [[patient]] than his father was, and he gives each student a lot of [[attention]].</p><p>His work has [[inspired]] a group of young engineers. With their [[support]], he is now building the longest boat of his life.</p>'),
    dict(b='mcq', tag='Phần B', title='True, False hay Not Given?', qs=[
      ['Mr Tam uses drawings when he builds boats.', ['TRUE', 'FALSE', 'NOT GIVEN'], 1, 'without any drawings: không dùng bản vẽ, nên câu này <b>FALSE</b>.'],
      ['Mr Tam’s students pay for the Sunday class.', ['TRUE', 'FALSE', 'NOT GIVEN'], 1, 'a <b>free</b> class: lớp miễn phí, nên câu này <b>FALSE</b>.'],
      ['Mr Tam’s father built more than 50 boats.', ['TRUE', 'FALSE', 'NOT GIVEN'], 2, 'Bài không nói bố ông đã đóng bao nhiêu chiếc thuyền: <b>NOT GIVEN</b>.'],
      ['Mr Tam’s father was less patient than Mr Tam.', ['TRUE', 'FALSE', 'NOT GIVEN'], 0, 'He is more patient than his father was: cùng ý, <b>TRUE</b>.']])]),
  dict(t='page', boo='write', group='Writing + Grammar', title='Writing – Living in one place (mở bài)', sub='Công thức 8, 9 cho đề của tuần này',
   say='Giữ mở bài này lại nhé. Ngày mai em viết tiếp thân bài cho chính đề này.',
   blocks=[
    dict(b='text', html=task(T2)),
    dict(b='mcq', tag='Bước 1', title='Đổi từ của đề', qs=[
      ['“spent their whole lives in the town where they were born” nghĩa là gì?', ['never moved to another town', 'often travelled', 'were born in a big city'], 0, 'Sống cả đời ở nơi mình sinh ra = <b>never moved to another town</b>.'],
      ['Thesis nào trả lời đúng câu hỏi “more advantages or disadvantages”?', ['There are many towns.', 'Although this had some benefits, I believe that there were more disadvantages.', 'I live in a small town.'], 1, 'Đề hỏi bên nào nhiều hơn nên thesis phải chọn một bên.']]),
    dict(b='gap', tag='Bước 2', title='Hoàn thành mở bài', items=[
      ['In the past, it was [[common]] for people to stay in the same town all their lives.', 'Khung câu: it was <b>common</b> for + người + to V.'],
      ['It was common for children [[to work]] (work) with their parents.', 'it was common for + người + <b>to</b> V.'],
      ['[[Although]] this had some benefits, I believe that there were more drawbacks.', 'Thesis nêu hai mặt nên bắt đầu bằng <b>Although</b>.'],
      ['Although this had some drawbacks, I [[believe]] that life was happier.', 'Nêu ý kiến: I <b>believe</b> that.']]),
    dict(b='write', tag='Bước 3', title='Viết mở bài của em', min=28, task='<p>Write a two-sentence <b>introduction</b>: background and thesis.</p>',
      check=['Không chép nguyên câu đề', 'Thesis chọn một bên: more advantages hay more disadvantages', 'Đúng thì quá khứ'],
      model='<p>In the past, it was common for people to live in the same town from childhood to old age. Although this had some drawbacks, I believe that there were more advantages for most families.</p>')]),
  dict(t='dict', title='My grandmother’s lessons', segs=[
    [['Lily', 'My grandmother was my first [[teacher]].']],
    [['Lily', 'She had a lot of [[knowledge]] about [[plants]].']],
    [['Lily', 'She was [[patient]], but she was also a little [[strict]].']],
    [['Lily', 'I had to [[memorise]] five new names every [[week]].']],
    [['Lily', 'Her stories [[inspired]] me to study [[science]].']],
    [['Lily', 'Now I am more [[confident]], and I want to be a [[doctor]].']]]),
 ],
 book='WB trang 16 (Key vocabulary), trang 17 (Spelling) · Destination B1 Unit 24', app='Speaking trên app: Part 2, Describe a teacher who has influenced you',
 extra=[['L','Thorndyke’s Builders','../ielts-listening-dang-2/bai-4/'],['R','The importance of children’s play, câu 9–13','../ielts-cambridge/c14t1p1/'],['L','Hiring a public room','../ielts-listening-dang-2/bai-6/'],['R','Alexander Henderson, câu 1–8','../ielts-cambridge/c14t2p1/'],['L','A conservation group','../ielts-listening-dang-2/bai-15/'],['R','Henry Moore, câu 1–7','../ielts-cambridge/c15t3p1/']],
))

# ======================================================================= DAY 9
DAYS.append(dict(
 day=9, mins=[6, 4, 17, 17, 28, 18], title='Đọc có bấm giờ, viết thân bài', en='People who changed something', boo='stars',
 pages='WB trang 12–14 (Reading 1, Reading 2) · Complete SB trang 24–25 (Writing)',
 path=['True / False / Not Given · mở bài hai câu', '8 từ mới · hai bài đọc 12 phút · thân bài có ví dụ', 'Thêm kết bài và viết trọn bài 40 phút'],
 cls=[
  dict(t='flash', vocab=vv('career','opportunity','research','pollution','childhood','get on with','lose touch with','community','lonely','inspire','patient','award'), topic='life & work', old=4),
  dict(t='match'),
  dict(t='read', timer=12, group='Reading', title='Reading – The blue library', post='What book was important in your childhood?', sub='Flow-chart completion · 7 câu · 12 phút', qtitle='Questions 1–7', rub='Complete the flow-chart. Choose ONE WORD from the passage for each answer.',
   say='Có đồng hồ rồi nhé. Đọc flow-chart trước, sau đó tìm từng bước trong bài.',
   pre=[['the time when you are a child', ['childhood', 'career', 'community'], 0, 'the time when you are a child = <b>childhood</b>.'],['a chance to do something', ['a research', 'an opportunity', 'an award'], 1, 'a chance = <b>an opportunity</b>.'],['the work you do for many years', ['career', 'pollution', 'housework'], 0, 'the work you do for many years = <b>career</b>.']],
   ptitle='The blue library',
   text='''<p>Samuel Okoro was born in a small village in 1979. There was no library in the area, and <span class="ev" data-q="1">the only book in his house was an old dictionary</span>. During his childhood, he read it so many times that he could remember whole pages. His classmates laughed at him, but his teacher noticed the boy and gave him extra lessons.</p>
<p><span class="ev" data-q="2">When Samuel was 15, his father became ill, so he had to leave school</span> and find a job. <span class="ev" data-q="3">He sold fruit at the market in the morning</span> and repaired radios in the evening. For six years, he gave most of his money to his family, but he always kept a few coins to buy old books.</p>
<p>In 2001, <span class="ev" data-q="4">he became a bus driver</span>, and this career changed his life. The bus often stopped in villages where children had nothing to read, so Samuel began to leave books on the seats. The children borrowed them and returned them the next week. When the company sold its old buses in 2006, Samuel bought one for a very low price. He took out the seats, painted the outside blue and <span class="ev" data-q="5">built wooden shelves inside</span>.</p>
<p>The first year was difficult because petrol was expensive and the bus often broke down. Then <span class="ev" data-q="6">a journalist wrote about the “blue library”</span>, and people from all over the country sent books and money. Today, the project has nine buses, and they visit more than 60 communities every month.</p>
<p>Samuel never finished school, but in 2019 a university gave him an award. <span class="ev" data-q="7">He used the prize money to buy computers</span>, so children now have the opportunity to do research on the bus. “A book was my first companion,” he says. “I want every child to have one.”</p>''',
   qs='''<h3>Samuel Okoro</h3><div class="flow"><div>Read the only book in his house, a {1}</div><div>Left school because his {2} was ill</div><div>Sold {3} and repaired radios</div><div>Got a job as a bus {4}</div><div>Bought an old bus and put {5} in it</div><div>Became well known after a {6} wrote about him</div><div>Won an award and bought {7} for the bus</div></div>''',
   ans=[['dictionary'],['father'],['fruit'],['driver'],['shelves'],['journalist'],['computers']],
   ex=['the only book in his house: <b>dictionary</b>.','was ill = became ill: <b>father</b>.','sold … at the market: <b>fruit</b>.','got a job as = became: <b>driver</b>.','put in it = built inside: <b>shelves</b>.','wrote about him: <b>journalist</b>.','bought = used the money to buy: <b>computers</b>.']),
  dict(t='read', timer=12, group='Reading', title='Reading – The doctor of the reef', post='What can your community do to protect rivers or the sea?', sub='Short answers, True / False / Not Given · 8 câu · 12 phút', qtitle='Questions 1–8', rub='Questions 1–3: answer with NO MORE THAN TWO WORDS from the passage. Questions 4–8: choose TRUE, FALSE or NOT GIVEN.',
   say='Bài này ghép hai dạng em đã học: trả lời ngắn của Day 7 và True / False / Not Given của Day 8.',
   pre=[['dirty things in the water', ['pollution', 'research', 'community'], 0, 'dirty things in the water = <b>pollution</b>.'],['Câu hỏi có What did she study thì cần tìm gì?', ['một môn học', 'một nơi', 'một năm'], 0, 'study + môn học.'],['Bài không nói gì về thông tin trong câu hỏi thì chọn gì?', ['FALSE', 'NOT GIVEN', 'TRUE'], 1, 'Không có thông tin là <b>NOT GIVEN</b>, không phải FALSE.']],
   ptitle='The doctor of the reef',
   text='''<p>Ines Duarte grew up in a city 300 kilometres from the sea. In her childhood, she saw the ocean only once, on a school trip, when she was nine. <span class="ev" data-q="1">She put her face in the water, saw an orange fish</span> and decided on her career that day.</p>
<p><span class="ev" data-q="2">She studied biology at university</span>, and in 2004 she moved to a small island to do research on coral. <span class="ev" data-q="4">Coral looks like a plant, but it is in fact a group of very small animals.</span> When the sea becomes too warm, coral turns white and may die. Duarte also found that pollution from hotels was making the problem worse.</p>
<p>Most scientists at that time only counted the damage, but Duarte wanted to repair it. <span class="ev" data-q="3">She cut small pieces of healthy coral and tied them to metal frames</span> under the water. Her friends said that the idea was crazy, and <span class="ev" data-q="5">the first 200 pieces died within a month</span>. She did not give up. She changed the place and the season, and in 2010 her first underwater garden started to grow.</p>
<p>Duarte knew that she could not save the sea alone, so she asked the local community for support. She taught fishermen to look after the gardens, and <span class="ev" data-q="6">she opened a small centre where visitors can learn about the ocean</span>. <span class="ev" data-q="7">Some fishermen now earn more from tourists than from fish.</span></p>
<p>Today, there are 35 gardens around the island, and many kinds of fish have come back. Duarte is 52, but <span class="ev" data-q="8">she still dives four times a week</span>. “People ask me when I am going to stop,” she says. “I tell them that coral grows only one centimetre a year, so I have to be patient.”</p>''',
   qs='<p>{1} What did Duarte see on her school trip?</p><p>{2} What did Duarte study at university?</p><p>{3} What did she tie the coral to?</p>' + tf((4, 'Coral is a kind of plant.'), (5, 'The first pieces of coral grew well.'), (6, 'Duarte wants to open a second centre for visitors.'), (7, 'Tourism helps some fishermen to earn more money.'), (8, 'Duarte does not dive any more.')),
   ans=[['orange fish','an orange fish','fish','a fish'],['biology'],['metal frames','frames'],['FALSE'],['FALSE'],['NOT GIVEN'],['TRUE'],['FALSE']],
   ex=['saw an <b>orange fish</b>.','studied <b>biology</b>.','tied them to <b>metal frames</b>.','Trông giống cây nhưng thật ra là động vật.','200 mảnh đầu tiên chết trong một tháng.','Bài chỉ nói bà đã mở một trung tâm, không nói về trung tâm thứ hai.','earn more from tourists than from fish.','still dives four times a week: vẫn còn lặn.']),
  dict(t='page', boo='write', group='Writing Task 2', title='Writing Task 2 – Thân bài có ví dụ', sub='Công thức 10, 11 · tiếp tục đề gia đình đông người',
   say='Mở bài đã xong ở Day 8. Mỗi thân bài có 4 bước: ý chính, giải thích, ví dụ, kết quả.',
   blocks=[
    dict(b='text', html='<h3>🍔 Một thân bài gồm 4 lớp</h3><div class="flow"><div><b>1. Ý chính:</b> One advantage of … was that …</div><div><b>2. Giải thích:</b> This meant that … / This was because …</div><div><b>3. Ví dụ:</b> For example, …</div><div><b>4. Kết quả:</b> As a result, …</div></div>'),
    dict(b='formula', no=10, items=[
      ['Ý chính và giải thích', 'One advantage of + N / V-ing + was that … · This meant that …', '**One advantage of** growing up in a large family **was that** children were never lonely. **This meant that** they learned social skills early.', 'Ý thứ hai mở đầu bằng Another advantage was that …'],
      ['Ví dụ và kết quả', 'For example, … · As a result, …', '**For example**, my grandfather played with his six siblings every day. **As a result**, he gets on with everybody.', 'Sau For example và As a result có dấu phẩy, rồi đến một câu đầy đủ']]),
    dict(b='mcq', tag='Phần A', title='Câu này thuộc lớp nào?', qs=[
      ['For example, my aunt left school at 12 because her parents needed help.', ['ý chính', 'giải thích', 'ví dụ', 'kết quả'], 2, 'For example mở đầu lớp <b>ví dụ</b>.'],
      ['One disadvantage of large families was that there was less money.', ['ý chính', 'giải thích', 'ví dụ', 'kết quả'], 0, 'One disadvantage of … was that là <b>ý chính</b> của cả đoạn.'],
      ['As a result, she could not have the career that she wanted.', ['ý chính', 'giải thích', 'ví dụ', 'kết quả'], 3, 'As a result mở đầu lớp <b>kết quả</b>.'],
      ['This meant that parents could not pay for school.', ['ý chính', 'giải thích', 'ví dụ', 'kết quả'], 1, 'This meant that làm rõ ý chính vừa nêu: <b>giải thích</b>.']]),
    dict(b='cloze', tag='Phần B', title='Hoàn thành hai thân bài', bank=['Although','Another','As a result','For example','However','One advantage','This meant','who'],
     text='<p>[[One advantage]] of growing up in a large family was that children were never lonely. [[This meant]] that they learned social skills at an early age. [[For example]], my grandfather, [[who]] had six siblings, can get on with everybody. [[Another]] advantage was that children became responsible by helping with the housework.</p><p>[[However]], there were also some disadvantages. [[Although]] parents worked hard, they often did not have enough money for all their children. [[As a result]], many children left school early and had fewer job opportunities.</p>'),
    dict(b='write', tag='Phần C', title='Viết một thân bài của em', min=60, task='<p>Write <b>one body paragraph</b> about the <b>disadvantages</b> of growing up in a large family. Use all four layers.</p>',
      check=['Có đủ 4 lớp: ý chính, giải thích, ví dụ, kết quả', 'Ví dụ kể về một người thật mà em biết', 'Dấu phẩy sau For example và As a result'],
      model='<p>However, there were also some disadvantages. One disadvantage of large families was that children did not get much attention. This meant that some of them felt sad, although the house was always full of people. For example, my grandmother had eight siblings, and her parents often forgot her birthday. As a result, she never told her parents when she had a problem at school.</p>'),
   ]),
  dict(t='page', boo='speak', group='Speaking', title='Speaking Part 2 + 3 – A childhood friend', sub='Useful markers · Part 3 đủ ba phần',
   say='Hôm nay Part 3 đủ cả ba bước, giống hệt một thân bài Writing em vừa viết!',
   blocks=[
    dict(b='cue', title='Describe a friend from your childhood.', points=['who this person was', 'how you met', 'what you did together'], last='why you remember this friend',
      rows=[
       ['Who', 'Trả lời thẳng', 'I’d like to talk about Minh, who was my best friend in primary school.'],
       ['How', 'Trả lời thẳng', 'We met on the first day of school because we both missed the bus.'],
       ['What', 'Trả lời thẳng', 'We played football after class, and we sometimes did our homework together.'],
       ['A', 'There are many reasons why …', 'There are many reasons why I still remember him.'],
       ['I', 'Talking about …', 'Talking about his personality, he was funny and confident, and he got on with everyone.'],
       ['M', 'As for me, …', 'As for me, I was lonely before I met him, so he changed my childhood.'],
       ['E', 'Looking back, …', 'Looking back, I am sad that we lost touch when his family moved away.']]),
    dict(b='aime', title='Part 3: đủ ba phần', items=[
      ['Is it important to have close friends?', [
        ['D', 'I believe that', 'Yes, I believe that close friends are very important.'],
        ['Ex', 'This is because', 'This is because we can share our problems with them, so we feel less lonely.'],
        ['Eg', 'For example,', 'For example, when my cousin changed schools, her best friend called her every evening, and she soon felt better.']]]]),
    dict(b='mcq', tag='Marker', title='Chọn marker đúng', qs=[
      ['___, I had a happy childhood in that small town.', ['Looking back', 'Looking ahead', 'For example'], 0, 'had là quá khứ, nhớ lại chuyện cũ: <b>Looking back</b>.'],
      ['___, my sister met her best friend at a chess club.', ['This is because', 'For example', 'I believe that'], 1, 'Kể một trường hợp cụ thể: <b>For example</b>.'],
      ['___ people have different interests when they grow up.', ['For example', 'Looking back', 'This is because'], 2, 'Nêu lý do ngay sau Direct answer: <b>This is because</b>.']]),
    dict(b='timer'),
   ]),
 ],
 hw=[
  dict(t='page', boo='spell', group='Vocabulary + Grammar', title='Ôn từ vựng – The river that came back', sub='8 từ mới và 4 từ đã học',
   say='Đoạn văn này có nhiều từ của Destination B1 Unit 24. Em làm xong thì mở sách ôn luôn nhé!',
   blocks=[
    dict(b='cloze', tag='Phần A', title='Điền từ trong khung', bank=['award','career','childhood','community','get on with','inspired','lonely','lost touch with','opportunity','patient','pollution','research'],
     text='<p>In her [[childhood]], Hoa swam in the river behind her house every summer. When she came back from university, the water was black because of [[pollution]] from a factory. She was a scientist at the start of her [[career]], so she did some [[research]] and wrote to the city council. Nobody answered.</p><p>At first, she felt [[lonely]] because she had [[lost touch with]] most of her old friends. Then she decided to ask the whole [[community]] for help. She was easy to [[get on with]], and soon 60 people came to clean the river every Sunday. The work was slow, so they had to be [[patient]].</p><p>After three years, the fish came back, and the group won a national [[award]]. Their story has [[inspired]] other towns. “This was the best [[opportunity]] to thank my hometown,” Hoa says.</p>'),
    dict(b='gap', tag='Phần B', title='Tìm lỗi sai và viết lại từ đúng', items=[
      ['One advantage of <u>live</u> near relatives was that children were safe. → [[living]]', 'Sau of là danh từ hoặc V-ing: <b>living</b>.'],
      ['As a result, they <u>was</u> never lonely. → [[were]]', 'they đi với <b>were</b>.'],
      ['This <u>means</u> that people had fewer opportunities in the past. → [[meant]]', 'Đang nói về quá khứ (had) nên dùng <b>meant</b>.'],
      ['He has lost touch <u>of</u> his classmates. → [[with]]', 'Cụm cố định: lose touch <b>with</b>.']])]),
  dict(t='page', boo='write', group='Writing + Grammar', title='Writing – Living in one place (thân bài)', sub='Công thức 10, 11 · hai thân bài',
   say='Mở lại mở bài em viết hôm trước. Thân bài phải đi cùng ý kiến trong mở bài nhé!',
   blocks=[
    dict(b='text', html=task(T2)),
    dict(b='gap', tag='Bước 1', title='Hoàn thành khung thân bài', items=[
      ['One [[advantage]] of staying in the same town was that people had strong friendships.', 'strong friendships là điều tốt: <b>advantage</b>.'],
      ['This [[meant]] that they could always ask somebody for help.', 'Giải thích ở quá khứ: This <b>meant</b> that.'],
      ['For [[example]], my grandparents never paid anyone to look after their children.', 'Mở đầu ví dụ: For <b>example</b>.'],
      ['As a [[result]], the whole community was close-knit.', 'Mở đầu kết quả: As a <b>result</b>.']]),
    dict(b='mcq', tag='Bước 2', title='Ví dụ nào hỗ trợ đúng ý chính?', qs=[
      ['Ý chính: One disadvantage was that there were few jobs.', ['For example, my uncle wanted to be a pilot, but there was only one factory in his town.', 'For example, the town had a beautiful park.', 'For example, I like my school.'], 0, 'Ví dụ phải nói về việc làm, giống ý chính.'],
      ['Ý chính: One advantage was that families were close-knit.', ['For example, the shops closed at six.', 'For example, my mother had lunch with her grandparents every day.', 'For example, people did not have cars.'], 1, 'Ăn trưa cùng ông bà mỗi ngày cho thấy gia đình gắn bó.']]),
    dict(b='write', tag='Bước 3', title='Viết hai thân bài', min=110, task='<p>Write <b>two body paragraphs</b>: one about advantages, one about disadvantages. Use four layers in each paragraph.</p>',
      check=['Mỗi đoạn có đủ 4 lớp', 'Đoạn 2 mở đầu bằng <b>However,</b>', 'Hai đoạn khớp với thesis trong mở bài', 'Có who, by + V-ing hoặc Although'],
      model='<p>One advantage of staying in the same town was that people had strong friendships. This meant that they could always ask somebody for help. For example, my grandparents never paid anyone to look after their children because the neighbours were happy to do it. As a result, the whole community was close-knit, and nobody felt lonely.</p><p>However, there were also some disadvantages. One disadvantage was that there were few job opportunities in small towns. This meant that many people did the same job as their parents, although they had other dreams. For example, my uncle wanted to be a pilot, but he worked in a shoe factory for 30 years. As a result, he often felt bored with his life.</p>')]),
  dict(t='dict', title='My best friend moved away', segs=[
    [['Mai', 'In my [[childhood]], my best friend was a girl called [[Rose]].']],
    [['Mai', 'We got [[on]] with each other from the first [[day]].']],
    [['Mai', 'She was [[funny]], and she was never [[angry]].']],
    [['Mai', 'When I was ten, her father had a job [[opportunity]] in another [[city]].']],
    [['Mai', 'We [[wrote]] letters for a year, but then we lost [[touch]].']],
    [['Mai', 'Last week, she found me on the [[internet]], and we [[talked]] for hours.']]]),
 ],
 book='WB trang 16–17 (Writing), ôn Destination B1 Unit 24', app='Speaking trên app: Part 2, Describe a friend from your childhood',
 extra=[['L','A crime report','../ielts-listening-dang-2/bai-16/'],['R','The London underground railway, câu 7–13','../ielts-cambridge/c17t1p1/'],['L','A study skills tutorial','../ielts-listening-dang-2/bai-20/'],['R','Tourism New Zealand website, câu 8–13','../ielts-cambridge/c13t1p1/']],
))

# ======================================================================= DAY 10
DAYS.append(dict(
 day=10, mins=[6, 4, 15, 45, 20], title='Viết trọn bài Task 2 trong 40 phút', en='Unit 2 Challenge', boo='trophy',
 pages='Sửa WB trang 12–17 · ôn toàn bộ Unit 2',
 path=['11 công thức · mở bài · hai thân bài', 'Công thức kết bài · viết trọn bài 40 phút · Part 3 đủ ba phần', 'Ôn Unit 1 + 2 và Mock test 1'],
 cls=[
  dict(t='flash', vocab=vv('generation','sibling','close-knit','responsible','social skills','attention','remote','experienced','confident','inspire','knowledge','opportunity','community','get on with','lose touch with'), topic='15 từ quan trọng nhất của Unit 2', old=15),
  dict(t='match'),
  dict(t='page', boo='quiz', group='Review', title='Thử thách 12 công thức', sub='11 công thức đã học và công thức 12: kết bài',
   say='Còn một công thức cuối cùng, sau đó em có đủ mọi thứ để viết trọn bài!',
   blocks=[
    dict(b='formula', no=12, items=[
      ['Kết bài', 'In conclusion, although + ý phụ, I believe that + ý kiến', '**In conclusion, although** large families had less money, **I believe that** they were better for children.', 'Nói lại ý kiến bằng từ khác. Không thêm ý mới, không thêm ví dụ']]),
    dict(b='gap', tag='Day 6 + 7', title='Công thức 1–7', items=[
      ['In the past, people [[did not have|didn’t have|didn\'t have]] (not / have) mobile phones.', 'Công thức 1: past simple, phủ định là did not + nguyên mẫu.'],
      ['He was happy [[because]] his relatives lived near him.', 'Công thức 2: phía sau là lý do nên dùng <b>because</b>.'],
      ['There was no bus, [[so]] they walked to school.', 'Công thức 3: đi bộ là kết quả nên dùng <b>so</b>.'],
      ['People [[who]] lived in villages knew each other.', 'Công thức 4: <b>who</b> thay cho people.'],
      ['She became fluent by [[speaking]] (speak) to local people.', 'Công thức 5: by + V-ing.'],
      ['[[Although]] the teacher was strict, we loved her.', 'Công thức 6: hai ý trái ngược, không dùng but.'],
      ['The road was closed, which [[meant]] (mean) that we were late.', 'Công thức 7: was là quá khứ nên dùng <b>meant</b>.']]),
    dict(b='gap', tag='Day 8 + 9', title='Công thức 8–12', items=[
      ['In the past, it was common [[for]] women to stay at home.', 'Công thức 8: it was common <b>for</b> + người + to V.'],
      ['Although this had some drawbacks, I [[believe]] that there were more advantages.', 'Công thức 9: thesis nêu ý kiến bằng I <b>believe</b> that.'],
      ['One advantage [[of]] living in a village was that it was safe.', 'Công thức 10: advantage <b>of</b> + V-ing.'],
      ['For [[example]], my parents never locked the door.', 'Công thức 11: mở đầu lớp ví dụ.'],
      ['In [[conclusion]], although life was simple, I believe that people were happier.', 'Công thức 12: mở đầu kết bài.']]),
    dict(b='mcq', tag='Kết bài', title='Kết bài nào tốt nhất?', qs=[
      ['Đề về gia đình đông người', ['In conclusion, large families are good. For example, my friend has six brothers.', 'In conclusion, although parents had less time, I believe that growing up in a large family was a good experience.', 'In conclusion, I have two siblings.'], 1, 'Câu 1 thêm ví dụ mới, câu 3 lạc ý. Câu 2 nhắc lại hai mặt và ý kiến.']]),
   ]),
  dict(t='page', boo='write', group='Writing Task 2', title='Writing Task 2 – Bài thi 40 phút', sub='Living in one place · tự viết trọn bài',
   say='Em đã viết từng phần của đề này ở nhà. Giờ gấp vở lại và viết trọn bài như thi thật nhé!',
   blocks=[
    dict(b='timer', mins=40, title='Đồng hồ 40 phút'),
    dict(b='text', html='<h3>📋 Đề bài</h3><p class="task">You should spend about 40 minutes on this task.</p><p class="task"><b>' + T2 + '</b></p><p class="task">Write at least 250 words.</p><h3>⏱ Chia thời gian</h3><div class="flow"><div>5 phút: đọc đề, ghi 2 ý lợi và 2 ý hại</div><div>30 phút: viết 4 đoạn</div><div>5 phút: đọc lại, sửa thì quá khứ và dấu phẩy</div></div>'),
    dict(b='write', tag='Viết', title='Bài viết của em', min=250, task='<p>Introduction (8, 9) → Body 1: advantages (10, 11) → Body 2: disadvantages (10, 11) → Conclusion (12)</p>',
      check=['Đủ 4 đoạn và ít nhất 250 từ', 'Thesis và kết bài cùng một ý kiến', 'Mỗi thân bài có giải thích, ví dụ và kết quả', 'Dùng ít nhất 8 trong 12 công thức', 'Đã sửa lỗi past simple'],
      model='<p>In the past, it was common for people to live in the same town from childhood to old age. Although this had some drawbacks, I believe that there were more advantages for most families.</p><p>One advantage of staying in one place was that people had strong friendships. This meant that they could always ask somebody for help. For example, my grandparents never paid anyone to look after their children because the neighbours were happy to do it. As a result, the whole community was close-knit, and nobody felt lonely. Another advantage was that children who lived near their grandparents could learn from them. They learned traditional skills by watching older people at work, and this knowledge stayed in the family for generations.</p><p>However, there were also some disadvantages. One disadvantage was that there were few job opportunities in small towns. This meant that many people did the same job as their parents, although they had other dreams. For example, my uncle wanted to be a pilot, but there was only one factory in his town, so he worked there for 30 years. Another drawback was that people did not meet anybody from other places, which meant that they knew very little about different cultures. As a result, some of them were afraid of strangers.</p><p>In conclusion, although people who never moved had fewer opportunities, I believe that their lives were happier. They had the support of their relatives and friends every day, and in my opinion, this was more important than an exciting career.</p>'),
   ]),
  dict(t='page', boo='speak', group='Speaking', title='Speaking – Nâng band', sub='Từ của Unit 2 · Part 3 đủ ba phần',
   say='Giữ nguyên ý của em, chỉ thay từ cho hay hơn, giống như ở Day 5.',
   blocks=[
    dict(b='upgrade', rows=[
      ['My family is very good to each other.', 'I come from a <b>close-knit</b> family.'],
      ['I have two brothers and a sister.', 'I have three <b>siblings</b>.'],
      ['My teacher made me want to study.', 'My teacher <b>inspired</b> me to study.'],
      ['I like all my classmates.', 'I <b>get on with</b> all my classmates.'],
      ['I don’t talk to him any more.', 'I have <b>lost touch with</b> him.'],
      ['She knows a lot about history.', 'She has a lot of <b>knowledge</b> about history.']]),
    dict(b='gap', tag='Luyện', title='Nâng cấp câu bằng một từ của Unit 2', items=[
      ['She is not afraid to speak in class. → She is very [[confident]].', 'Không sợ nói trước lớp = tự tin, <b>confident</b>.'],
      ['He has done this job for 20 years. → He is very [[experienced]].', 'Làm nghề 20 năm = giàu kinh nghiệm, <b>experienced</b>.'],
      ['My village is very far from the city. → My village is [[remote]].', 'very far from the city gói gọn trong một từ: <b>remote</b>.'],
      ['Young children need their parents’ time. → Young children need their parents’ [[attention]].', 'Thời gian và sự quan tâm: <b>attention</b>.']]),
    dict(b='aime', title='Part 3: đủ ba phần', items=[
      ['Should children live with their grandparents?', [
        ['D', 'I believe that', 'Yes, I believe that it is good for children to live with their grandparents.'],
        ['Ex', 'This is because', 'This is because older people have more time and a lot of knowledge about life.'],
        ['Eg', 'For example,', 'For example, my grandmother taught me to cook traditional food, and now I can look after myself.']]]]),
    dict(b='text', html='<h3>🎤 Nói theo cặp</h3><p>Chọn <b>một thẻ Part 2</b> và <b>một câu Part 3</b>. Bạn nghe đếm: ít nhất <b>5 từ của Unit 2</b> và <b>đủ ba phần</b> trong câu Part 3.</p><ol class="cues"><li>Describe a teacher who has influenced you.</li><li>Describe a friend from your childhood.</li><li>Do you think families are smaller now than in the past?</li><li>Why do some people lose contact with their old friends?</li></ol>'),
    dict(b='timer'),
   ]),
 ],
 hw=[
  dict(t='page', boo='quiz', group='Vocabulary + Grammar', title='Unit 2 – Kiểm tra cuối Unit', sub='20 câu: từ vựng, past simple, công thức',
   say='Bài kiểm tra nhỏ của Unit 2. Làm một mạch, không xem lại bài nhé!',
   blocks=[
    dict(b='mcq', tag='Phần A', title='Từ vựng', qs=[
      ['Three ___ of my family lived in that house.', ['generations', 'opportunities', 'careers'], 0, 'Ông bà, bố mẹ, con cái là ba thế hệ: <b>generations</b>.'],
      ['Children learn ___ when they play with other children.', ['pollution', 'social skills', 'housework'], 1, 'Chơi với bạn giúp học cách giao tiếp: <b>social skills</b>.'],
      ['She is ___ in English and French.', ['fluent', 'lonely', 'remote'], 0, 'fluent in + ngôn ngữ: nói trôi chảy.'],
      ['We had to ___ all the names before the test.', ['navigate', 'quarrel', 'memorise'], 2, 'Học thuộc tên trước bài kiểm tra: <b>memorise</b>.'],
      ['I ___ my old neighbours when we moved to Hanoi.', ['lost touch with', 'looked after', 'set off'], 0, 'moved to Hanoi là gợi ý: mất liên lạc, <b>lost touch with</b>.'],
      ['A good guide should be ___ and know the area well.', ['close-knit', 'experienced', 'crowded'], 1, 'know the area well là gợi ý: giàu kinh nghiệm, <b>experienced</b>.'],
      ['The village is so ___ that there is no road.', ['strict', 'patient', 'remote'], 2, 'no road là gợi ý: hẻo lánh, <b>remote</b>.'],
      ['His speech ___ many students to become doctors.', ['inspired', 'supported by', 'quarrelled'], 0, 'inspire + người + to V: truyền cảm hứng cho ai làm gì.']]),
    dict(b='gap', tag='Phần B', title='Chia động từ ở past simple', items=[
      ['My grandparents [[met]] (meet) in 1962.', 'meet là động từ bất quy tắc: meet, <b>met</b>.'],
      ['The bus [[stopped]] (stop) near our school.', 'Gấp đôi p rồi thêm ed: <b>stopped</b>.'],
      ['They [[did not know|didn’t know|didn\'t know]] (not / know) the way.', 'did not + động từ nguyên mẫu: <b>did not know</b>.'],
      ['We [[were]] (be) very tired after the expedition.', 'we đi với <b>were</b>.'],
      ['She [[wrote]] (write) a letter to me every month.', 'write là động từ bất quy tắc: write, <b>wrote</b>.']]),
    dict(b='gap', tag='Phần C', title='Công thức Task 2', items=[
      ['People [[who]] lived in villages helped each other.', '<b>who</b> thay cho people.'],
      ['They saved money by [[growing]] (grow) their own food.', 'Sau by là V-ing: <b>growing</b>.'],
      ['[[Although]] life was hard, people were happy.', 'Hai ý trái ngược: <b>Although</b>, không dùng but.'],
      ['It was common for children [[to help]] (help) on the farm.', 'it was common for + người + <b>to</b> V.'],
      ['One advantage [[of]] small communities was that they were safe.', 'advantage <b>of</b> + danh từ hoặc V-ing.'],
      ['As a [[result]], everybody trusted each other.', 'Mở đầu lớp kết quả: As a <b>result</b>.'],
      ['[[In conclusion]], I believe that village life was better.', 'Mở đầu kết bài: <b>In conclusion</b>.']])]),
  dict(t='page', boo='write', group='Writing + Grammar', title='Writing – Small communities (trọn bài)', sub='Tự viết trọn bài thứ hai, 40 phút',
   say='Đề mới, nhưng khung bài và công thức vẫn như trên lớp. Em làm được mà!',
   blocks=[
    dict(b='timer', mins=40, title='Đồng hồ 40 phút'),
    dict(b='text', html=task(T3) + '<p class="task">Write at least 250 words.</p>'),
    dict(b='write', tag='Viết', title='Bài viết của em', min=250, task='<p>Write a complete essay in four paragraphs.</p>',
      check=['Đủ 4 đoạn và ít nhất 250 từ', 'Có cả ý lợi và ý hại', 'Mỗi thân bài có ví dụ thật', 'Dùng ít nhất 8 công thức', 'Đã sửa các lỗi cô chữa trên lớp'],
      model='<p>In the past, it was common for people to live in small villages with only a few families. Although this had some clear benefits, I believe that it also made life difficult in several ways.</p><p>One advantage of living in a small community was that people supported each other. This meant that nobody had to solve a problem alone. For example, when my grandfather’s house burned down, his neighbours built a new one in ten days. As a result, he remembers that time with a smile. Another advantage was that villages were safe. Children who lived there could play outside until dark because every adult knew them and looked after them.</p><p>However, there were also some disadvantages. One disadvantage was that people did not have much privacy. Everybody knew everybody, which meant that news travelled very fast. For example, if a student got a bad mark, the whole village knew about it before dinner. Another drawback was that remote villages had few schools and hospitals. My great-aunt walked eight kilometres to school every day, and she gave up when she was eleven. As a result, she never had the opportunity to follow the career that she wanted.</p><p>In conclusion, small communities had both good and bad sides. They were safe and friendly, but life in them was not easy. Although people had less freedom and fewer opportunities, they were never lonely, and they learned to get on with all kinds of people. In my opinion, we can still learn a lot from their way of life today.</p>')]),
  dict(t='dict', title='Unit 2 in one minute', segs=[
    [['Lucy', 'In Unit 2, I learned to talk about my [[family]] and my [[childhood]].']],
    [['Lucy', 'I can use the past [[simple]] to tell a [[story]].']],
    [['Lucy', 'I read about people who [[inspired]] their [[communities]].']],
    [['Lucy', 'I can write an [[essay]] with two [[sides]].']],
    [['Lucy', 'First, I write the [[advantages]], and then I give an [[example]].']],
    [['Lucy', 'Next week, I have my first mock [[test]], and I feel [[confident]].']]]),
 ],
 book='Sửa lại các câu sai trong WB trang 12–17', app='Speaking trên app: một câu Part 3 đủ ba phần',
 extra=[['L','Mindfulness','../ielts-listening-dang-2/bai-24/'],['R','Research using twins, câu 1–4','../ielts-cambridge/c11t4p1/'],['L','The decline of the Irish language','../ielts-listening-dang-2/bai-22/'],['R','Cutty Sark, câu 1–8','../ielts-cambridge/c13t4p1/'],['L','Angkor Wat','../ielts-listening-dang-2/bai-17/'],['R','Roman shipbuilding and navigation, câu 1–5','../ielts-cambridge/c16t3p1/']],
))
