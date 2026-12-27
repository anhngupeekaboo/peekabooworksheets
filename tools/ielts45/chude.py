"""Đợt 4: bù chủ đề Speaking còn thiếu và đưa 19 từ ít gặp trở lại trong câu luyện Speaking.
TOPIC: Day -> (cách chèn, block). 'first' = đặt trước cue card (khởi động Part 1), 'after' = đặt ngay sau cue card đầu tiên.
  Day 3, 38: Part 1 work or study · Day 44: Part 3 giáo dục · Day 27: cue card quần áo · Day 63: cue card lễ hội.
  Trang Speaking vẫn giữ số phút cũ: Part 1 là phần khởi động 2–3 phút, cue card B là thẻ để chọn thay cho thẻ A.
MORE: Day -> câu thêm vào bài luyện (set) của trang Speaking trên lớp; mỗi câu dùng lại một từ trước đó chỉ gặp lại trong thẻ từ.
Nội dung viết mới. Web tiếng Anh, chỉ phần giải thích đáp án bằng tiếng Việt."""
import re

TOPIC = {
 3: ('first', {'b': 'aime', 'title': 'Part 1 warm-up: Work or study', 'items': [
  ('Do you work or are you a student?',
   ['I am| a student at a high school in my city.', 'At the moment,| I work in a small office.'],
   ['It is| a big school with about two thousand students.', 'There are| forty students in my class.', 'It has| a new library and a sports field.'],
   ['I study| six days a week.', 'I usually| go to school by bike.', 'I am preparing| for the IELTS test this year.'],
   ['For example,| I have extra English classes twice a week.', 'In the future,| I would like to study abroad.', 'Nowadays,| I am learning to write reports about charts.'],
   '**I am** a student at a high school in my city. **It is** a big school with about two thousand students. **I study** six days a week, and **I am preparing** for the IELTS test this year. **For example,** I have extra English classes twice a week.'),
  ('What do you like about your school or your job?',
   ['What I like most is| my classmates.', 'I really like| my English lessons.'],
   ['They are| friendly and funny.', 'The teachers are| kind and helpful.', 'There is| a quiet library on the second floor.'],
   ['I feel| happy when we work in groups.', 'I enjoy| learning new words every day.', 'Personally, I think| it is a good place to learn.'],
   ['For example,| last week we made a short video in English.', 'In the past,| I was shy and quiet in class.', 'Nowadays,| I ask a lot of questions.'],
   '**What I like most is** my classmates. **They are** friendly and funny, so **I feel** happy when we work in groups. **For example,** last week we made a short video in English. **In the past,** I was shy and quiet in class, but **nowadays,** I ask a lot of questions.')]},
  lambda s: 'Warm-up: work or study · ' + s, 'First, two short Part 1 questions about your work or your studies. '),
 38: ('first', {'b': 'aime', 'title': 'Part 1 warm-up: Work or study', 'items': [
  ('Why did you choose your subject or your job?',
   ['I chose it because| I have always been interested in languages.', 'To be honest,| my parents helped me to choose.'],
   ['It is| a subject that opens a lot of doors.', 'There are| many jobs for people who speak English well.', 'The course is| quite demanding, but never boring.'],
   ['I have studied| English since I was six.', 'I find it| easier than maths or physics.', 'I am| the first person in my family to learn a foreign language.'],
   ['For example,| my cousin got a job in a hotel because of her English.', 'When I was younger,| I wanted to be a pilot.', 'If I pass the IELTS test,| I will apply for a course abroad.'],
   '**I chose it because** I have always been interested in languages. **I have studied** English since I was six, and **I find it** easier than maths or physics. **It is** also a subject that opens a lot of doors. **For example,** my cousin got a job in a hotel because of her English. **If I pass the IELTS test,** I will apply for a course abroad.'),
  ('What are your plans for your studies or your work?',
   ['I am planning to| study business at university.', 'I haven’t decided yet, but| I would like to work with people.'],
   ['It is| a popular course, so I need good marks.', 'There are| two universities in my city that offer it.', 'The course takes| four years.'],
   ['I am going to| take the entrance exam next summer.', 'I hope to| get a qualification that employers respect.', 'I would rather| study in my own country first.'],
   ['For instance,| my sister studied there and found a job in three months.', 'In ten years,| I would like to run my own small company.', 'If I don’t get a place,| I will try again the following year.'],
   '**I am planning to** study business at university. **It is** a popular course, so I need good marks. **I am going to** take the entrance exam next summer, and **I hope to** get a qualification that employers respect. **For instance,** my sister studied there and found a job in three months. **In ten years,** I would like to run my own small company.')]},
  lambda s: 'Warm-up: work or study · ' + s, 'First, two Part 1 questions about your work or your studies, this time with reasons and plans. '),
 44: ('after', {'b': 'dee', 'title': 'Part 3: Education (a new topic)', 'items': [
  ('Why do many people continue studying after they leave school?',
   ['I think that| the main reason is to get a better job.', 'In my opinion,| most people want a qualification.'],
   ['This is because| employers often ask for a degree or a certificate.', 'This means that| people with a good qualification can earn more money.'],
   ['For example,| my aunt took an evening course in accounting and got a better position.', 'Take nurses, for example.| They cannot work without a diploma.'],
   '**I think that** the main reason is to get a better job. **This is because** employers often ask for a degree or a certificate. **This means that** people with a good qualification can earn more money. **For example,** my aunt took an evening course in accounting when she was thirty-five, and a year later she got a better position in the same company.'),
  ('Is it better to learn from books or from experience?',
   ['I believe that| we need both.', 'It depends on| what you want to learn.'],
   ['The main reason is that| books give you knowledge, but experience shows you how to use it.', 'This is because| reading improves your comprehension, while practice builds your skills.'],
   ['For instance,| nobody can learn to swim from a book.', 'Compared with a lesson in a classroom,| a week in a real workplace teaches you far more about people.'],
   '**I believe that** we need both. **The main reason is that** books give you knowledge, but experience shows you how to use it. Reading improves your comprehension, while practice builds your skills. **For instance,** nobody can learn to swim from a book! **Compared with** a lesson in a classroom, a week in a real workplace teaches you far more about people.')]},
  lambda s: s + ' · Part 3: education', ' After your talk, answer two Part 3 questions about education.'),
 27: ('after', {'b': 'cue', 'name': 'Cue card B · a new topic: clothes', 'title': 'Describe a piece of clothing that you like wearing.', 'last': 'why you like it',
  'points': [
   ('What it is', ['The piece of clothing I would like to talk about is| my old blue jacket.', 'I am going to describe| a T-shirt from my favourite band.']),
   ('Where you got it', ['I got it| from my older brother three years ago.', 'I bought it| at a small market near my school.']),
   ('When you wear it', ['I wear it| almost every day in winter.', 'I usually put it on| when I go out with my friends.'])],
  'aime': (
   ['I like it| for several reasons.', 'What I like most is that| it is so comfortable.'],
   ['It is| made of thick cotton, so it is warm.', 'It has| two big pockets for my phone and keys.', 'It goes with| almost everything in my wardrobe.'],
   ['I feel| relaxed and confident when I wear it.', 'I have worn it| so many times that the colour has faded.', 'I would never| throw it away.'],
   ['For example,| I wore it on my first school trip to the mountains.', 'Before that,| it had belonged to my brother for two years.', 'So, all in all,| it is more than just a jacket to me.']),
  'sample': '**The piece of clothing I would like to talk about is** my old blue jacket. **I got it** from my older brother three years ago, when it became too small for him. **I wear it** almost every day in winter, and I usually put it on when I go out with my friends.\n**I like it for several reasons.** **It is** made of thick cotton, so it is warm, and **it has** two big pockets for my phone and keys. **It goes with** almost everything in my wardrobe.\n**I feel** relaxed and confident when I wear it. **For example,** I wore it on my first school trip to the mountains, and it is in all the photos. **I have worn it** so many times that the colour has faded, but I would never throw it away.\n**So, all in all,** it is more than just a jacket to me. It is full of good memories.'},
  lambda s: s.replace('One cue card', 'Two cue cards to choose from,'), ' Card A is about an animal and card B is about clothes. Choose one card for your talk.'),
 63: ('after', {'b': 'cue', 'name': 'Cue card B · a new topic: festivals', 'title': 'Describe a festival that is important in your country.', 'last': 'why this festival is important',
  'points': [
   ('What the festival is', ['I’d like to talk about| Tet, the Lunar New Year.', 'The festival I’ve chosen is| the Mid-Autumn Festival.']),
   ('When it takes place', ['It takes place| in late January or early February.', 'It falls on| the fifteenth day of the eighth lunar month.']),
   ('What people do', ['Before the holiday,| families clean and decorate their homes.', 'During the festival,| people visit their relatives and give children lucky money.'])],
  'aime': (
   ['It is important because| it brings the whole family together.', 'For most people,| it is the only long holiday of the year.'],
   ['The streets are| far quieter than usual in the big cities.', 'There are| flower markets in every town.', 'It is| a time to forget the problems of the old year.'],
   ['I look forward to it| for months.', 'What I love most is| cooking with my grandmother.', 'I couldn’t imagine| a year without it.'],
   ['For example,| my uncle travels 1,500 kilometres to be with us.', 'Compared with ten years ago,| far more people travel abroad during the holiday.', 'If I lived in another country,| I would still fly home for it.']),
  'sample': '**I’d like to talk about** Tet, the Lunar New Year. **It takes place** in late January or early February, and the holiday lasts about a week. **Before the holiday,** families clean and decorate their homes, and **there are** flower markets in every town. **During the festival,** people visit their relatives and give children lucky money in red envelopes.\n**It is important because** it brings the whole family together. **For example,** my uncle travels 1,500 kilometres by train to be with us, and the house is suddenly full of noise.\n**What I love most is** cooking with my grandmother. We make rice cakes together, and she tells the same stories every year.\n**Compared with ten years ago,** far more people travel abroad during the holiday, and the streets of the big cities are far quieter than usual. Still, **I couldn’t imagine** a year without it. **If I lived in another country,** I would still fly home for it.'},
  lambda s: s.replace('One cue card', 'Two cue cards to choose from,'), ' Card A is about a person and card B is about a festival. Choose one card for your talk.'),
}

MORE = {
 42: [('On a plane, you must ___ your seat belt before take-off.', 'fasten|fast|fastened', 'Từ của Day 21: fasten = cài chặt. Sau must dùng động từ nguyên mẫu.')],
 44: [('A degree is a useful ___ if you want to work in tourism.', 'qualification|qualify|qualified', 'Từ của Day 38: qualification (danh từ) = bằng cấp. Sau a useful cần danh từ.'),
      ('Reading every day improves your ___ of long texts.', 'comprehension|comprehend|comprehensive', 'Từ của Day 39: comprehension (danh từ) = sự hiểu. Sau your cần danh từ.')],
 54: [('Our kitchen is ___, so we can cook anything at home.', 'fully equipped|full equipped|fully equipment', 'Từ của Day 2: fully equipped = đầy đủ tiện nghi. Trạng từ fully đứng trước tính từ equipped.')],
 55: [('My favourite ___ in the museum is a wooden boat from the 15th century.', 'exhibit|exhibited|exhibiting', 'Từ của Day 44: exhibit (danh từ) = hiện vật trưng bày. Sau my favourite cần danh từ.')],
 58: [('The sports centre has an ___ pool, so people can swim in winter.', 'indoor|indoors|inside of', 'Từ của Day 56: indoor (tính từ) đứng trước danh từ. indoors là trạng từ.')],
 62: [('When I feel homesick, I watch an old ___ from my childhood, and I laugh again.', 'cartoon|carton|canteen', 'Từ của Day 40: cartoon = phim hoạt hình. carton là hộp giấy, canteen là căng tin.')],
 63: [('My uncle has a warm ___, so he made friends quickly in his new city.', 'personality|personal|person', 'Từ của Day 30: personality (danh từ) = tính cách.')],
 64: [('Before you move abroad, you should learn some ___ phrases in the local language.', 'basic|base|basically', 'Từ của Day 45: basic (tính từ) = cơ bản. Trước danh từ phrases cần tính từ.'),
      ('Most people who live abroad ___ their family by video call every week.', 'contact|contract|connect', 'Từ của Day 62: contact someone = liên lạc với ai, không cần giới từ.')],
 65: [('When people move abroad, they often have to ___ their friends and their pets.', 'leave behind|leave out|leave off', 'Từ của Day 64: leave behind = bỏ lại.')],
 66: [('In my country, ___ is free for children under six.', 'health care|healthy care|health careful', 'Từ của Day 3: health care = chăm sóc sức khỏe.'),
      ('Some wild mushrooms contain ___, so you should never eat them.', 'poison|poisonous|poisoned', 'Từ của Day 28: poison (danh từ) = chất độc. Sau contain cần danh từ.')],
 67: [('Before the meal, the chef gave a short ___ of how to make fresh noodles.', 'demonstration|demonstrate|demonstrated', 'Từ của Day 44: demonstration (danh từ) = buổi trình diễn, minh họa. Sau a short cần danh từ.')],
 68: [('I used to be ___ to sweet drinks, but now I only drink water.', 'addicted|addict|addiction', 'Từ của Day 33: be addicted to = nghiện.'),
      ('I grow my own vegetables, and the ___ in our garden is dark and rich.', 'soil|soul|sole', 'Từ của Day 67: soil = đất trồng.')],
 69: [('People who are ___ under pressure at work often sleep badly.', 'constantly|constant|constants', 'Từ của Day 64: constantly (trạng từ) = liên tục.')],
 70: [('I cannot ___ my homework when I am hungry.', 'concentrate on|concentrate in|concentrate at', 'Từ của Day 68: concentrate on = tập trung vào.'),
      ('Sleep, good food and friends are all important for our ___.', 'well-being|well-done|well-known', 'Từ của Day 69: well-being = sức khỏe thể chất và tinh thần.')],
}

def speaking(d):
    return next(x for x in d['cls'] if x['t'] == 'page' and 'Speaking' in x.get('group', ''))

def add(DAYS):
    for d in DAYS:
        n = d['day']
        if n in TOPIC:
            how, b, sub, say = TOPIC[n]; p = speaking(d); B = p['blocks']
            if any(x.get('title') == b['title'] for x in B): continue   # đã chèn (lesson plan gọi lại)
            i = next(j for j, x in enumerate(B) if x['b'] == 'cue')
            if b['b'] == 'cue': B[i]['name'] = 'Cue card A'
            B.insert(i if how == 'first' else i + 1, b)
            p['sub'] = sub(p['sub'])
            p['say'] = say + p['say'] if how == 'first' else p['say'].replace(' Try to use two collocations', say + ' Try to use two collocations') if ' Try to use two collocations' in p['say'] else p['say'] + say
        if n in MORE:
            s = next(x for x in speaking(d)['blocks'] if x['b'] == 'set')
            if MORE[n][0] in s['qs']: continue
            s['qs'] = list(s['qs']) + MORE[n]
            assert 10 <= len(s['qs']) <= 20 and re.search(r'· \d+ questions$', s['title']), (n, s['title'])
            s['title'] = re.sub(r'· \d+ questions$', f'· {len(s["qs"])} questions', s['title'])
