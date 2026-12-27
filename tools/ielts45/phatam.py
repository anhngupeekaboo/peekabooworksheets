"""Phát âm 5 phút ở đầu phần Speaking của buổi đầu mỗi Unit (Day 6 đã có đuôi -ed trong bài ngữ pháp).
Mỗi dòng: chữ hiện trên trang, hoặc (chữ hiện, chữ đọc). ** ** = phần nhấn, ‿ = nối âm, / = chỗ nghỉ, ↗ ↘ = lên xuống giọng."""
P = {
 1: dict(title='Word stress', sub='word stress',
    tip='In a long word, one part is louder and longer. Tap, listen and repeat. Say the dark part strongly.',
    rows=['**life**style', 'repu**ta**tion', '**out**skirts', '**live**ly', '**crowd**ed', 'in**dus**trial', 'his**tor**ic', '**scen**ery', 'spec**tac**ular',
          'I live in a **live**ly, his**tor**ic town.'],
    do='Say three of today’s words to your partner. Your partner claps on the strong part.'),
 13: dict(title='The last sound: -s and -es', sub='-s and -es endings',
    tip='Don’t drop the last sound. Say /s/ after p, t, k and f. Say /z/ after most other sounds. After s, sh, ch, x and ge, add one more part: /ɪz/.',
    rows=[('trip**s** · /s/', 'trips'), ('ticket**s** · /s/', 'tickets'), ('journey**s** · /z/', 'journeys'), ('passenger**s** · /z/', 'passengers'), ('fare**s** · /z/', 'fares'),
          ('delay**s** · /z/', 'delays'), ('bus**es** · /ɪz/', 'buses'), ('coach**es** · /ɪz/', 'coaches'),
          'The bus**es** are cheaper than the taxi**s**.', 'My sister commute**s** by train.'],
    do='Count the vehicles in your street: two cars, three buses … Don’t drop the last sound.'),
 18: dict(title='Strong words in a sentence', sub='sentence stress',
    tip='In a sentence, the important words are strong: nouns, main verbs and adjectives. Small words such as a, the, to and of are quick and quiet.',
    rows=['This **invention** **saves** a **lot** of **time**.', 'I **use** my **phone** every **day**.', 'My **laptop** is **useful** for **school**.',
          'I have **had** it for **two** **years**.', 'We **depend** on these **devices**.', 'I can’t **live** **without** it.'],
    do='Tell your partner about one thing that you use every day. Make the important words strong.'),
 25: dict(title='Join your words', sub='linking',
    tip='When a word ends with a consonant sound and the next word starts with a vowel sound, join them like one long word.',
    rows=['an‿endangered‿animal', 'look‿after‿a pet', 'a lot‿of wildlife', 'It lives‿in‿a nest.', 'Some‿animals‿are‿in danger.', 'I’m‿afraid‿of snakes.', 'I have‿a dog‿and‿a cat.'],
    do='Say: “I’d like to look after an animal in a zoo.” Join the words where you can.'),
 30: dict(title='Up or down?', sub='intonation in questions',
    tip='Your voice goes up ↗ at the end of a yes/no question. It goes down ↘ at the end of a Wh- question and at the end of an answer.',
    rows=['Are you stressed? ↗', 'Do you feel anxious before a test? ↗', 'How do you deal with stress? ↘', 'What makes you proud? ↘', 'I feel cheerful in the morning. ↘',
          'Is she generous ↗ or honest? ↘'],
    do='Ask your partner two yes/no questions and two Wh- questions about feelings.'),
 37: dict(title='Numbers and years', sub='numbers and years',
    tip='Numbers must be clear in Task 1 and in Listening. -teen is strong at the end: thirTEEN. -ty is strong at the start: THIRty.',
    rows=[('13 · thir**teen**', 'thirteen'), ('30 · **thir**ty', 'thirty'), ('15% · fif**teen** per cent', 'fifteen per cent'), ('50% · **fif**ty per cent', 'fifty per cent'),
          ('1990 · nine**teen** **nine**ty', 'nineteen ninety'), ('2015 · twenty fif**teen**', 'twenty fifteen'), ('3.5 million · three point five million', 'three point five million'),
          ('In 2010, 40% of adults read a novel every month.', 'In twenty ten, forty per cent of adults read a novel every month.')],
    do='Say three years and three percentages. Your partner writes them down.'),
 42: dict(title='Speak in groups of words', sub='pausing',
    tip='Don’t stop after every word. Speak in small groups of words, and take a short break at each / .',
    rows=['Last summer, / I went to Da Nang / with my family.', 'It is a popular destination / because the beaches are clean.',
          'We went sightseeing in the morning / and relaxed at the resort in the afternoon.', 'If I go abroad one day, / I would like to visit Japan.', 'In my opinion, / the best souvenir / is a photo.'],
    do='Tell your partner about your last trip in three sentences. Take a short break between the groups of words.'),
 49: dict(title='Quick small words', sub='weak forms',
    tip='Small words are weak and quick in a sentence: a, of, to, and, for, can. Say the dark words strongly and the small words quickly.',
    rows=['a **glass** of **water**', 'a **lot** of **rain**', '**floods** and **droughts**', 'We **need** to **save** it.', 'I can **swim**.',
          '**Water** is **important** for **life**.', 'There was a **shortage** of **water** last **summer**.'],
    do='Say: “We need to store a lot of water for the dry months.” Which words are quick?'),
 54: dict(title='Short forms', sub='short forms',
    tip='Short forms sound natural when you speak: I’d, I’ve, it’s, there’s, don’t, can’t, wouldn’t. Use them in the Speaking test, but not in Writing.',
    rows=['**I’d** like a balcony.', '**It’s** a cosy flat.', '**There’s** a lift in my building.', '**I’ve** lived there for ten years.', 'We **don’t** have a basement.',
          'I **can’t** stand low ceilings.', 'I **wouldn’t** live in a skyscraper.', '**They’re** building a new block.'],
    do='Describe your home in three sentences. Use three short forms.'),
 61: dict(title='Strong words to compare', sub='stress to compare',
    tip='When you compare two things, make the two different words strong.',
    rows=['I’m not **homesick**, I’m just **tired**.', 'My **flatmate** cooks, and **I** clean.', 'It’s a **temporary** job, not a **permanent** one.',
          'The **food** is different, but the **people** are friendly.', 'I came here to **study**, not to **work**.', '**Some** customs are easy to learn, but **others** take time.'],
    do='Compare your country with another country in two sentences. Make the two different words strong.'),
 66: dict(title='Put it all together', sub='review of all the skills',
    tip='Use everything together: strong important words, joined words, short forms, short breaks and clear numbers.',
    rows=['I **try** to **eat** a **healthy** **diet**.', 'a lot‿of fruit‿and vegetables', '**I’d** like a smaller portion.', 'Do you eat snacks? ↗', 'What do you eat for breakfast? ↘',
          'If I have time, / I cook at home / because it is more nutritious.', ('fif**teen** grams of sugar, not **fif**ty', 'fifteen grams of sugar, not fifty')],
    do='Answer: “What do you usually eat for lunch?” Speak for 20 seconds. Your partner listens for strong words and short forms.'),
}

def add(DAYS):
    for d in DAYS:
        p = P.get(d['day'])
        if not p: continue
        x = next(x for x in d['cls'] if x.get('boo') == 'speak')
        if x['blocks'][0]['b'] == 'pron': continue
        x['blocks'] = [{'b': 'pron', 'title': p['title'], 'tip': p['tip'], 'rows': p['rows'], 'try': p['do']}] + x['blocks']
        x['sub'] += ' · pronunciation: ' + p['sub']
