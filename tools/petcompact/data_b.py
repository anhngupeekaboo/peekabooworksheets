# PET B – Compact Preliminary for Schools (2nd ed.) Unit 4–6 + handout · Ready for B1 Preliminary for Schools (Test 3–4)
# Lesson plan: PET B - LESSON PLAN (COMPACT) (tab PET B1: Day 1–14, PET B2: Day 15–30)
# vocab row: [word, part of speech, English definition, nghĩa tiếng Việt, example, tag]
# mcq: [question, [options], index đúng, giải thích]; gap: [câu có [[đáp án|đáp án khác]], giải thích]

BLOCKS = []

T3P2 = ['A Outdoors!', 'B Top Act', 'C Planeta', 'D The Latest', 'E Youth News Brief', 'F Country Explorer', 'G Go Do It!', 'H Human Touch']
T3P4 = ['A For example, many work as volunteers on social or environmental projects.', 'B You will also need to find out if you need to get a visa for any of the countries you plan to visit.',
        'C But there are lots of difficulties related to gap years, too.', 'D After finishing school, it can be lots of fun to take time off before going back to studying.',
        'E Student\'s parents always pay for the gap year.', 'F Saving enough can be difficult, so most people work for a period before travelling.',
        'G You can do a gap year before going to university.', 'H They want to see new places and meet new people.']
T4P2 = ['A The man you will be', 'B Have we met before?', 'C The man who loved poetry', 'D Too good to be true', 'E The mysteries of the Arctic Sea', 'F The picture of Oscar Wilde', 'G Who\'s that boy?', 'H The Writers\' Club']

# ============================================================ PET B1 · UNIT 4
BLOCKS.append(dict(
    days='1-2', title='Unit 4 – Star quality', pages='Compact PET Unit 4 SB trang 30–31 · Ready for B1 Test 3 Reading Part 4',
    sub='Celebrities & entertainment · -ED / -ING adjectives (F19 – PET B) · Reading Part 4',
    vtopic='celebrities & entertainment',
    vocab=[
        ['celebrity', 'noun', 'a famous person, especially in entertainment', 'người nổi tiếng', 'Lots of celebrities came to the film premiere.', 'Fame'],
        ['fan', 'noun', 'a person who likes a famous person or team very much', 'người hâm mộ', 'The fans waited outside the hotel for hours.', 'Fame'],
        ['autograph', 'noun', 'a famous person\'s name, written by them', 'chữ ký (người nổi tiếng)', 'She asked the singer for his autograph.', 'Fame'],
        ['audience', 'noun', 'the people who watch a show or concert', 'khán giả', 'The audience clapped at the end of the show.', 'Shows'],
        ['perform', 'verb', 'to sing, dance or act in front of people', 'biểu diễn', 'The band performed three new songs.', 'Shows'],
        ['talent show', 'noun', 'a competition where people show what they can do', 'cuộc thi tài năng', 'My sister won a talent show at school.', 'Shows'],
        ['talented', 'adjective', 'having a natural ability to do something well', 'tài năng', 'He is a very talented guitar player.', 'Fame'],
        ['famous for', 'phrase', 'known by many people because of something', 'nổi tiếng về', 'Hoi An is famous for its old town.', 'Fame'],
        ['amazed / amazing', 'adjective', 'very surprised / very surprising and good', 'kinh ngạc / tuyệt vời', 'I was amazed by her amazing voice.', '-ed / -ing'],
        ['bored / boring', 'adjective', 'not interested / not interesting', 'chán / nhàm chán', 'The film was boring, so I was bored.', '-ed / -ing'],
        ['embarrassed / embarrassing', 'adjective', 'feeling shy and silly / making you feel shy and silly', 'ngượng / đáng xấu hổ', 'Falling on stage was so embarrassing!', '-ed / -ing'],
        ['disappointed / disappointing', 'adjective', 'sad because something wasn\'t good / not as good as you hoped', 'thất vọng / gây thất vọng', 'The ending was disappointing.', '-ed / -ing'],
    ],
    gram=dict(
        name='-ED / -ING adjectives (F19 – mở rộng PET B)', short='-ed / -ing adjectives (F19)',
        card='<p>📌 <b>-ED</b> = cảm xúc của NGƯỜI: I am <b>bored</b> / <b>excited</b> / <b>amazed</b>.<br>'
             '📌 <b>-ING</b> = đặc điểm của VẬT / VIỆC gây ra cảm xúc: The film is <b>boring</b> / <b>exciting</b> / <b>amazing</b>.</p>'
             '<p>📌 Cặp hay gặp PET: amazed / amazing · annoyed / annoying · disappointed / disappointing · embarrassed / embarrassing · frightened / frightening · relaxed / relaxing · surprised / surprising · worried / worrying.</p>'
             '<p>📌 Writing Part 2: dùng tính từ cảm xúc thay cho <i>good / bad</i>.</p>',
        mrub='✅ Hỏi: ai / cái gì <b>cảm thấy</b> → -ed; cái gì <b>gây ra</b> cảm xúc → -ing.',
        mcq=[
            ['The concert was really ___. Everyone was dancing.', ['excited', 'exciting', 'excite'], 1, 'Buổi hòa nhạc gây hứng thú → <b>exciting</b>.'],
            ['I was ___ when the actor forgot his words.', ['embarrassed', 'embarrassing', 'embarrass'], 0, 'Cảm xúc của người → <b>embarrassed</b>.'],
            ['We were ___ that the show was cancelled.', ['disappointing', 'disappointed', 'disappoint'], 1, 'Người thất vọng → <b>disappointed</b>.'],
            ['Her voice is ___ – she should go on a talent show!', ['amazed', 'amazing', 'amaze'], 1, 'Giọng hát gây kinh ngạc → <b>amazing</b>.'],
            ['The horror film was so ___ that I couldn\'t sleep.', ['frightened', 'frightening', 'fright'], 1, 'Phim gây sợ → <b>frightening</b>.'],
            ['Are you ___ in becoming an actor?', ['interested', 'interesting', 'interest'], 0, '<b>interested in</b> (người quan tâm).'],
            ['It\'s ___ when people talk on their phones in the cinema.', ['annoyed', 'annoying', 'annoy'], 1, 'Hành động gây khó chịu → <b>annoying</b>.'],
            ['She is famous ___ her funny videos.', ['of', 'for', 'with'], 1, '<b>famous for</b>.'],
        ],
        gtitle='-ed hay -ing?', grub='Viết dạng đúng của tính từ trong ngoặc (-ed hoặc -ing).',
        grub_en='Write the correct -ed or -ing adjective.',
        gap=[
            ['I felt very [[relaxed]] (relax) after the yoga class.', 'Cảm xúc của người → relaxed.'],
            ['The singer\'s new song is really [[surprising]] (surprise).', 'Bài hát gây ngạc nhiên → surprising.'],
            ['My parents were [[worried]] (worry) because I came home late.', 'Người lo lắng → worried.'],
            ['That was the most [[boring]] (bore) programme I\'ve ever seen.', 'Chương trình gây chán → boring.'],
            ['The fans were [[excited]] (excite) to see the band.', 'Người háo hức → excited.'],
            ['Losing the final was very [[disappointing]] (disappoint).', 'Việc thua gây thất vọng → disappointing.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 4 (Ready for B1)', tag='Part 4', icon='🎒', title='Ready for B1 · Test 3 · Gap years – 5 câu',
        rub='📌 Năm câu đã bị bỏ ra khỏi bài. Chọn câu A–H điền vào mỗi chỗ trống (có <b>3 câu thừa</b>). Đọc câu <b>trước và sau</b> chỗ trống, chú ý từ nối (But, For example, also) và đại từ (They).',
        text='<h3>Gap Years</h3>'
             '<p>Have you decided what you want to do when you finish school? Do you think you\'ll go to university? Today, having a gap year is something that many students do between leaving school and starting university. <b>(16)</b> ______ But a gap year can also be great for opening your mind, building your character and finding out about the world.</p>'
             '<p>Many students use the gap year as a chance to travel around the world on a long holiday. <b>(17)</b> ______ But the idea is really to use this time to learn new skills and have new experiences before university, so lots of young people prefer to do something useful to help others. <b>(18)</b> ______ Companies like Raleigh International organise projects like this in different parts of the world, such as South America or Africa. Participants help local people and in return they learn a lot about themselves and develop new skills which are useful for their future.</p>'
             '<p>Of course, if you are planning to have a gap year, you\'ll need money. <b>(19)</b> ______ Many do evening and weekend jobs while they are still at school in order to finance their gap year. Some also find jobs in the different countries they visit while they are on the gap year, but you need to find out if you\'ll be allowed to work in each country before you leave home. For example, in many places you may need a special work permit. <b>(20)</b> ______ You won\'t want any unexpected surprises when you arrive at a border!</p>'
             '<div class="note"><b>A</b> For example, many work as volunteers on social or environmental projects.<br>'
             '<b>B</b> You will also need to find out if you need to get a visa for any of the countries you plan to visit.<br>'
             '<b>C</b> But there are lots of difficulties related to gap years, too.<br>'
             '<b>D</b> After finishing school, it can be lots of fun to take time off before going back to studying.<br>'
             '<b>E</b> Student\'s parents always pay for the gap year.<br>'
             '<b>F</b> Saving enough can be difficult, so most people work for a period before travelling.<br>'
             '<b>G</b> You can do a gap year before going to university.<br>'
             '<b>H</b> They want to see new places and meet new people.</div>',
        qs=[
            ['(16)', T3P4, 3, 'D: nghỉ một thời gian cho vui (fun) → câu sau <i>But</i> … cũng tốt cho việc mở mang đầu óc.'],
            ['(17)', T3P4, 7, 'H: <i>They</i> = many students đi du lịch → muốn thấy nơi mới, gặp người mới.'],
            ['(18)', T3P4, 0, 'A: <i>For example</i> làm tình nguyện = ví dụ cho “something useful to help others”; câu sau “projects like this”.'],
            ['(19)', T3P4, 5, 'F: cần tiền → tiết kiệm khó nên đi làm trước; câu sau “Many do evening and weekend jobs”.'],
            ['(20)', T3P4, 1, 'B: <i>also</i> visa (sau work permit) → không muốn bất ngờ ở biên giới.'],
        ],
    ),
    dict=dict(
        short='Talent show', title='Nghe – After the talent show',
        segs=[
            [['Girl', 'Did you watch the [[talent]] show last night?'],
             ['Boy', 'Yes! The singer from our school was [[amazing]]. The [[audience]] loved her.']],
            [['Girl', 'I was a bit [[disappointed]] with the dancers, though.'],
             ['Boy', 'Me too. Their show was quite [[boring]]. But I want to get her [[autograph]]!']],
        ],
    ),
))

BLOCKS.append(dict(
    days='3-4', title='Unit 4 – Present perfect', pages='Compact PET Unit 4 SB trang 32–33 · Ready for B1 Test 3 Reading Part 5',
    sub='Present perfect: for / since / ever / never / just / already / yet (F2 – PET B) · adjective + preposition · Reading Part 5',
    vtopic='experiences & achievements',
    vocab=[
        ['ever', 'adverb', 'at any time (in questions)', 'đã từng', 'Have you ever met a famous person?', 'Present perfect'],
        ['never', 'adverb', 'not at any time', 'chưa bao giờ', 'I\'ve never been on TV.', 'Present perfect'],
        ['already', 'adverb', 'before now, sooner than expected', 'đã … rồi', 'She has already finished her homework.', 'Present perfect'],
        ['yet', 'adverb', 'until now (in questions and negatives)', 'chưa / … chưa?', 'Have you seen the new film yet?', 'Present perfect'],
        ['just', 'adverb', 'a very short time ago', 'vừa mới', 'The band has just arrived.', 'Present perfect'],
        ['since', 'preposition', 'from a time in the past until now', 'kể từ (mốc thời gian)', 'I\'ve lived here since 2020.', 'Present perfect'],
        ['achieve', 'verb', 'to succeed in doing something after trying hard', 'đạt được', 'She has achieved her dream of becoming a singer.', 'Success'],
        ['proud of', 'adjective', 'feeling pleased about something you have done', 'tự hào về', 'I\'m proud of my exam results.', 'Adj + prep'],
        ['jealous of', 'adjective', 'unhappy because someone has something you want', 'ghen tị với', 'He\'s jealous of his brother\'s new phone.', 'Adj + prep'],
        ['afraid of', 'adjective', 'frightened of something', 'sợ', 'Are you afraid of spiders?', 'Adj + prep'],
        ['take up', 'phrasal verb', 'to start a new hobby or activity', 'bắt đầu (sở thích)', 'I\'ve just taken up the guitar.', 'Take'],
        ['take part in', 'phrase', 'to join an activity or competition', 'tham gia', 'Have you ever taken part in a competition?', 'Take'],
    ],
    gram=dict(
        name='Present perfect – mở rộng PET (F2 – PET B) + adjective + preposition', short='Present perfect (F2)',
        card='<p>📌 <b>have / has + V3</b>: kinh nghiệm, việc vừa xảy ra, việc kéo dài đến bây giờ.<br>'
             '📌 <b>for</b> + khoảng thời gian (for two years) · <b>since</b> + mốc (since 2020) · How long have you…?<br>'
             '📌 <b>ever / never</b>: Have you <b>ever</b> been…? – I\'ve <b>never</b> seen… · <b>just / already</b> (giữa have và V3) · <b>yet</b> (cuối câu phủ định / hỏi)<br>'
             '📌 <b>been</b> (đã đi và về) ≠ <b>gone</b> (đã đi, chưa về).<br>'
             '📌 Có thời gian cụ thể (yesterday, last year, ago) → <b>past simple</b>.</p>'
             '<p>📌 Adjective + preposition: afraid <b>of</b> · proud <b>of</b> · jealous <b>of</b> · keen <b>on</b> · interested <b>in</b> · worried / excited <b>about</b> · good <b>at</b>.</p>',
        mrub='✅ Có <b>yesterday / ago / last…</b> → quá khứ đơn; có <b>for / since / ever / yet</b> → hiện tại hoàn thành.',
        mcq=[
            ['I ___ this film three times.', ['saw', 'have seen', 'have saw'], 1, 'Kinh nghiệm, không có thời gian cụ thể → <b>have seen</b>.'],
            ['We have known each other ___ primary school.', ['for', 'since', 'ago'], 1, 'Mốc thời gian → <b>since</b>.'],
            ['She has played the piano ___ six years.', ['for', 'since', 'already'], 0, 'Khoảng thời gian → <b>for</b>.'],
            ['Have you finished your project ___?', ['already', 'just', 'yet'], 2, 'Câu hỏi, cuối câu → <b>yet</b>.'],
            ['I ___ to the concert last Saturday.', ['have gone', 'went', 'have been'], 1, '<i>last Saturday</i> → past simple <b>went</b>.'],
            ['"Where\'s Tom?" "He\'s ___ to the shop. He\'ll be back soon."', ['been', 'gone', 'went'], 1, 'Đi chưa về → <b>gone</b>.'],
            ['My little sister is afraid ___ the dark.', ['about', 'of', 'at'], 1, '<b>afraid of</b>.'],
            ['I\'m really proud ___ my brother. He won the race!', ['of', 'with', 'for'], 0, '<b>proud of</b>.'],
        ],
        gtitle='Hoàn thành câu', grub='Điền <b>1 từ</b>: for / since / ever / never / yet / just / of / in.',
        grub_en='Write ONE word in each gap.',
        gap=[
            ['Have you [[ever]] met a celebrity?', 'Hỏi kinh nghiệm → ever.'],
            ['I\'ve [[never]] been to a music festival. I\'d love to go!', 'Chưa bao giờ → never.'],
            ['They\'ve lived in this city [[since]] 2018.', 'Mốc → since.'],
            ['I haven\'t watched the final episode [[yet]].', 'Phủ định, cuối câu → yet.'],
            ['The show has [[just]] started – come quickly!', 'Vừa mới → just.'],
            ['Have you ever taken part [[in]] a talent show?', 'take part in.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 5 (Ready for B1)', tag='Part 5', icon='🐶', title='Ready for B1 · Test 3 · Man\'s best friend – 6 câu',
        rub='📌 Chọn từ đúng A, B, C hoặc D. Nhìn từ <b>trước và sau</b> chỗ trống: cụm cố định (make you feel, let us know), giới từ thời gian, nghĩa của câu.',
        text='<h3>Man\'s Best Friend</h3>'
             '<p>Scientific research suggests that having a pet at home is good for your health. We\'ve known for centuries that a dog will <b>(21)</b> ______ leave you, and will stay by your side in good times and bad, but <b>(22)</b> ______ is new is our understanding of the health benefits pets can bring to us.</p>'
             '<p>Cats, dogs and even canaries can <b>(23)</b> ______ you feel good. Detailed research has shown that the presence of a pet can alter our moods and <b>(24)</b> ______ stress. We like to have a companion when we arrive home late <b>(25)</b> ______ night, who greets us with great affection, and a few barks or miaows from our pet <b>(26)</b> ______ us know we\'re not alone.</p>'
             '<p>In fact, if we think about it, it\'s not surprising that pets prolong our lives: they give us so much extra pleasure and happiness, it can only be good for us.</p>',
        qs=[
            ['(21)', ['never', 'always', 'sometimes', 'often'], 0, 'Chó trung thành → will <b>never</b> leave you (sẽ không bao giờ bỏ bạn).'],
            ['(22)', ['that', 'what', 'how', 'which'], 1, '<b>what</b> is new = điều mới là…'],
            ['(23)', ['make', 'give', 'do', 'offer'], 0, '<b>make</b> + sb + V0: make you feel good.'],
            ['(24)', ['reduce', 'subtract', 'change', 'decline'], 0, '<b>reduce</b> stress = giảm căng thẳng.'],
            ['(25)', ['before', 'after', 'at', 'in'], 2, '<b>at</b> night.'],
            ['(26)', ['make', 'let', 'tell', 'want'], 1, '<b>let</b> us know = cho chúng ta biết.'],
        ],
    ),
    dict=dict(
        short='Experiences', title='Nghe – Have you ever…?',
        segs=[
            [['Boy', 'Have you [[ever]] been on TV?'],
             ['Girl', 'No, I\'ve [[never]] been on TV, but I\'ve taken [[part]] in a singing competition.']],
            [['Boy', 'Really? How long have you sung?'],
             ['Girl', 'I\'ve sung [[since]] I was six. I\'ve [[just]] started guitar lessons too.'],
             ['Boy', 'Wow, your parents must be very [[proud]] of you!']],
        ],
    ),
))

BLOCKS.append(dict(
    days='5-6', title='Unit 4 – Writing a story', pages='Compact PET Unit 4 SB trang 34–37 + Revision trang 72 · Ready for B1 Test 3 Writing Part 2 (story)',
    sub='Story writing: past tenses + linking words + feelings · Speaking Part 2 (describe a photo) · Writing Part 2',
    vtopic='story language & feelings',
    vocab=[
        ['suddenly', 'adverb', 'quickly and when you do not expect it', 'đột nhiên', 'Suddenly, the lights went out.', 'Story'],
        ['at first', 'phrase', 'at the beginning', 'lúc đầu', 'At first, I didn\'t want to play.', 'Story'],
        ['in the end', 'phrase', 'finally, after a long time', 'cuối cùng', 'In the end, we won the game.', 'Story'],
        ['as soon as', 'conjunction', 'immediately after', 'ngay khi', 'As soon as I got home, I called my friend.', 'Story'],
        ['dangerous', 'adjective', 'likely to hurt you', 'nguy hiểm', 'It was the most dangerous game they had ever played.', 'Story'],
        ['scream', 'verb', 'to shout loudly because you are afraid', 'hét lên', 'Everyone screamed when the ball hit the window.', 'Story'],
        ['frightened', 'adjective', 'afraid', 'sợ hãi', 'The children were frightened of the dark.', 'Feelings'],
        ['relieved', 'adjective', 'happy because something bad did not happen', 'nhẹ nhõm', 'We were relieved when Tom was OK.', 'Feelings'],
        ['nervous', 'adjective', 'worried about something that will happen', 'lo lắng, hồi hộp', 'I was nervous before the match.', 'Feelings'],
        ['delighted', 'adjective', 'very pleased', 'rất vui mừng', 'Mum was delighted with her present.', 'Feelings'],
        ['take off', 'phrasal verb', '(plane) leave the ground; remove clothes', 'cất cánh; cởi ra', 'He took off his helmet and smiled.', 'Take'],
        ['take after', 'phrasal verb', 'to look or behave like an older family member', 'giống (bố mẹ)', 'She takes after her mum – they both love singing.', 'Take'],
    ],
    gram=dict(
        name='Story language: past simple / past continuous + linking words', short='Story language',
        card='<p>📌 <b>Past continuous</b> (bối cảnh): It <b>was raining</b> and we <b>were playing</b> football…<br>'
             '📌 <b>Past simple</b> (sự việc chính): Suddenly, the ball <b>hit</b> the window.<br>'
             '📌 <b>While</b> + past continuous · <b>When</b> + past simple</p>'
             '<p>📌 Linking words: <b>first, then, after that, as soon as, suddenly, at first, in the end, finally</b><br>'
             '📌 Lý do / kết quả: <b>because, so</b> · Đối lập: <b>but, however, although</b></p>'
             '<p>📌 Speaking Part 2: <i>In this photo, I can see… · It looks like… · I think this photo was taken in… · If you don\'t know a word: It\'s a kind of… / something you use to…</i></p>',
        mrub='✅ Câu chuyện hay: bối cảnh (past continuous) → bất ngờ (Suddenly…) → cảm xúc → kết thúc (In the end…).',
        mcq=[
            ['We ___ football in the park when it started to rain.', ['played', 'were playing', 'play'], 1, 'Hành động đang diễn ra → <b>were playing</b>.'],
            ['___ I was walking home, I saw a strange light.', ['While', 'During', 'Then'], 0, '<b>While</b> + past continuous.'],
            ['___ the end, everyone was safe.', ['At', 'In', 'On'], 1, '<b>In the end</b>.'],
            ['As soon ___ I heard the noise, I ran outside.', ['as', 'that', 'when'], 0, '<b>as soon as</b>.'],
            ['I was really ___ before my first match.', ['nervous', 'nervously', 'nerve'], 0, 'Tính từ sau be → <b>nervous</b>.'],
            ['___, the door opened and a dog ran in!', ['Suddenly', 'At first', 'Finally'], 0, 'Bất ngờ → <b>Suddenly</b>.'],
            ['We were ___ when we found the lost cat.', ['relieved', 'relieving', 'relief'], 0, 'Cảm xúc người → <b>relieved</b>.'],
            ['She ___ after her dad. They both love football.', ['takes', 'gets', 'looks'], 0, '<b>take after</b> = giống.'],
        ],
        gtitle='Hoàn thành câu chuyện', grub='Điền <b>1 từ</b> vào mỗi chỗ trống.',
        grub_en='Write ONE word in each gap.',
        gap=[
            ['It [[was]] the most dangerous game they had ever played.', 'Câu mở đầu đề bài → It was…'],
            ['The boys [[were]] climbing the old tree in the garden.', 'Bối cảnh → were climbing.'],
            ['[[Suddenly]], a branch broke and Leo fell to the ground.', 'Bất ngờ → Suddenly.'],
            ['Everyone screamed [[because]] they thought he was hurt.', 'Lý do → because.'],
            ['[[When]] Mum arrived, Leo was already standing up.', 'Hành động ngắn → When.'],
            ['In the [[end]], they promised never to play that game again.', 'In the end.'],
        ],
    ),
    read=dict(
        kind='write', short='Writing Part 2 – Story (Ready for B1)', tag='Part 2', icon='⚠️', title='Ready for B1 · Test 3 · Story: the most dangerous game – about 100 words',
        rub='✍️ Viết câu chuyện khoảng <b>100 từ</b>, bắt đầu bằng câu cho sẵn. Dùng thì quá khứ, từ nối thời gian và tính từ cảm xúc.',
        qtitle='Chuẩn bị ý tưởng', qrub='Chọn câu phù hợp nhất cho từng phần của câu chuyện.',
        qs=[
            ['Câu nào hay nhất để <b>tả bối cảnh</b> ngay sau câu mở đầu?', ['They play.', 'It was a hot afternoon and the boys were climbing an old tree.', 'The game was good.'], 1, 'Past continuous + chi tiết thời gian / nơi chốn.'],
            ['Câu nào tạo <b>bất ngờ</b>?', ['Suddenly, a branch broke with a loud crack!', 'The tree was big.', 'They liked trees.'], 0, '<b>Suddenly</b> + sự việc bất ngờ.'],
            ['Câu nào tả <b>cảm xúc</b> tốt nhất?', ['They were bad.', 'Everyone was so frightened that nobody could speak.', 'It was not good.'], 1, 'so + adj + that… = tả cảm xúc rõ.'],
            ['Câu nào là <b>kết thúc</b> hay?', ['In the end, Leo was fine and they promised never to play that game again.', 'The end.', 'They went.'], 0, '<b>In the end</b> + bài học.'],
        ],
        write=dict(
            min=90,
            task='<p>Your class is collecting stories in English for a book that will be sold locally.</p>'
                 '<p>Your story must begin with this sentence:</p>'
                 '<div class="ntc">It was the most dangerous game they had ever played.</div>'
                 '<p><b>Write your story in about 100 words.</b></p>',
            check=['Bắt đầu <b>đúng câu cho sẵn</b>', 'Có bối cảnh (past continuous), sự việc bất ngờ (Suddenly…) và kết thúc (In the end…)',
                   'Có tính từ cảm xúc: frightened, nervous, relieved, delighted…', 'Khoảng <b>100 từ</b>, có từ nối thời gian', 'Kiểm tra chính tả, dấu câu'],
            model='<p>It was the most dangerous game they had ever played. Leo and his friends were bored, so they decided to climb the old tree at the bottom of the garden. It was very tall and the branches were thin.</p>'
                  '<p>At first, everything was fine and they were laughing. Then Leo climbed higher than the others. Suddenly, there was a loud crack and the branch broke! Leo fell into the bushes and everyone screamed. They were so frightened that nobody could move.</p>'
                  '<p>As soon as Leo stood up, they were relieved – he only had a few scratches. In the end, they promised never to play that game again.</p><p><i>(about 115 words)</i></p>',
        ),
    ),
    dict=dict(
        short='Describe a photo', title='Nghe – Speaking Part 2 sample',
        segs=[
            [['Student', 'In this photo, I can see a [[crowd]] of fans at a concert.'],
             ['Student', 'I think this photo was [[taken]] in a big stadium.']],
            [['Student', 'On the left, a girl is holding a [[sign]]. She looks really [[excited]].'],
             ['Student', 'It [[looks]] like an amazing night!']],
        ],
    ),
))

# ============================================================ PET B1 · UNIT 5
BLOCKS.append(dict(
    days='7-8', title='Unit 5 – Extreme diets', pages='Compact PET Unit 5 SB trang 38–40 · Ready for B1 Test 3 Reading Part 1',
    sub='Food & diets · Future forms (F20 – PET B) · Modals for rules (F6) · Reading Part 1 notices',
    vtopic='food, diets & healthy eating',
    vocab=[
        ['diet', 'noun', 'the food you usually eat', 'chế độ ăn', 'A healthy diet has lots of fruit and vegetables.', 'Food'],
        ['junk food', 'noun', 'unhealthy food like crisps and burgers', 'đồ ăn vặt không lành mạnh', 'I try not to eat too much junk food.', 'Food'],
        ['snack', 'noun', 'a small amount of food between meals', 'bữa ăn nhẹ', 'I have a snack after school.', 'Food'],
        ['vegetarian', 'noun', 'a person who doesn\'t eat meat or fish', 'người ăn chay', 'My sister is a vegetarian.', 'Food'],
        ['portion', 'noun', 'the amount of food for one person', 'khẩu phần', 'The portions in this restaurant are huge.', 'Food'],
        ['ingredient', 'noun', 'one of the foods used to make a dish', 'nguyên liệu', 'Eggs, flour and milk are the ingredients.', 'Food'],
        ['contain', 'verb', 'to have something inside', 'chứa', 'This cake may contain nuts.', 'Food'],
        ['allergic to', 'adjective', 'becoming ill after eating or touching something', 'dị ứng với', 'I\'m allergic to peanuts.', 'Health'],
        ['healthy', 'adjective', 'good for your body', 'lành mạnh, tốt cho sức khỏe', 'Fresh fruit is a healthy snack.', 'Health'],
        ['put on weight', 'phrase', 'to become heavier', 'tăng cân', 'He put on weight during the holidays.', 'Put'],
        ['be going to', 'phrase', 'used for plans and predictions with evidence', 'sẽ (dự định)', 'I\'m going to cook dinner tonight.', 'Future'],
        ['might', 'modal verb', 'used when something is possible', 'có thể (không chắc)', 'I might go cycling on Sunday.', 'Future'],
    ],
    gram=dict(
        name='Future forms – mở rộng PET (F20 – PET B) + modals (F6)', short='Future forms (F20)',
        card='<p>📌 <b>Present continuous</b> = kế hoạch đã sắp xếp: I\'<b>m meeting</b> Tom at 6.<br>'
             '📌 <b>Present simple</b> = lịch trình: The train <b>leaves</b> at 7.<br>'
             '📌 <b>be going to</b> = dự định / dự đoán có căn cứ: Look at the clouds – it\'<b>s going to</b> rain.<br>'
             '📌 <b>will</b> = quyết định ngay, lời hứa, dự đoán theo ý kiến: I think I\'<b>ll</b> have the soup.<br>'
             '📌 <b>might</b> = có thể (không chắc chắn).</p>'
             '<p>📌 Modals – Reading Part 1: <b>must / have to</b> = bắt buộc · <b>mustn\'t</b> = cấm · <b>don\'t have to</b> = không cần · <b>may</b> = có thể.</p>',
        mrub='✅ Có căn cứ trước mắt → <b>going to</b>; quyết định ngay lúc nói → <b>will</b>; lịch đã hẹn → <b>present continuous</b>.',
        mcq=[
            ['"I\'m thirsty." "I ___ get you some water."', ['will', '\'m going to', '\'m getting'], 0, 'Quyết định ngay → <b>will</b>.'],
            ['Look at those black clouds! It ___ rain.', ['will', 'is going to', 'rains'], 1, 'Có căn cứ → <b>is going to</b>.'],
            ['I ___ my grandparents on Saturday. We booked the tickets.', ['visit', 'am visiting', 'will visit'], 1, 'Kế hoạch đã sắp xếp → <b>am visiting</b>.'],
            ['The cooking class ___ at 4 p.m. every Friday.', ['starts', 'is starting', 'will start'], 0, 'Lịch trình → <b>starts</b>.'],
            ['I\'m not sure, but I ___ become a vegetarian.', ['might', 'must', 'am'], 0, 'Không chắc → <b>might</b>.'],
            ['You ___ eat in the library. It\'s not allowed.', ['don\'t have to', 'mustn\'t', 'might not'], 1, 'Cấm → <b>mustn\'t</b>.'],
            ['You ___ bring food – lunch is free.', ['mustn\'t', 'don\'t have to', 'can\'t'], 1, 'Không cần → <b>don\'t have to</b>.'],
            ['He ate too much over the holidays and put ___ weight.', ['on', 'off', 'up'], 0, '<b>put on weight</b> = tăng cân.'],
        ],
        gtitle='Chọn dạng tương lai', grub='Viết dạng đúng của động từ trong ngoặc (will / be going to / present continuous / present simple).',
        grub_en='Write the correct future form.',
        gap=[
            ['We [[are having|\'re having]] a barbecue on Sunday. Do you want to come? (have)', 'Kế hoạch đã sắp xếp → are having.'],
            ['I promise I [[will help|\'ll help]] you with the washing-up. (help)', 'Lời hứa → will help.'],
            ['Be careful! You [[are going to drop|\'re going to drop]] those eggs! (drop)', 'Có căn cứ → are going to drop.'],
            ['The film [[starts]] at 7.30, so let\'s eat first. (start)', 'Lịch trình → starts.'],
            ['I think healthy food [[will be|\'ll be]] more popular in the future. (be)', 'Dự đoán theo ý kiến → will be.'],
            ['Next year, I [[am going to learn|\'m going to learn]] how to cook. (learn)', 'Dự định → am going to learn.'],
        ],
    ),
    read=dict(
        kind='notice', short='Reading Part 1 (Ready for B1)', tag='Part 1', icon='🪧', title='Ready for B1 · Test 3 · Notices & messages – 5 câu',
        rub='📌 Mỗi văn bản: đọc xem đó là loại gì (tin nhắn, biển báo), ai viết, mục đích gì. Chọn câu A, B hoặc C có <b>cùng ý</b> – đừng chỉ tìm từ giống nhau.',
        qs=[
            ['<div class="ntc">DO NOT LEAVE<br>WITHOUT ASKING<br>THE TUTOR</div>',
             ['Speak to the tutor before leaving.', 'The tutor will leave with you.', 'The tutor asks to be left alone.'], 0,
             '<i>Without asking</i> = phải hỏi gia sư trước khi về → A.'],
            ['<div class="ntc">PLEASE<br>WAIT HERE<br>TO BE SEATED</div>',
             ['You may sit here while you wait.', 'The waiter will take you to your place.', 'The waiter will move the seats.'], 1,
             'Đợi ở đây để được xếp chỗ → người phục vụ sẽ dẫn bạn tới bàn (B).'],
            ['<div class="ntc">Jane called.<br>Said she would call again after 7 this evening.</div>',
             ['You should call Jane after 7 p.m.', 'Jane promised to call this evening.', 'Jane will telephone around 6 p.m.'], 1,
             'Jane nói sẽ gọi lại tối nay sau 7 giờ → B.'],
            ['<div class="ntc">Hi Mike! I think I left my scarf at your place yesterday. Could you bring it to school tomorrow? It\'s cold, so I need it!</div>',
             ['Mike should use the scarf since it\'s cold.', 'Mike should bring the scarf with him.', 'Mike can keep the scarf for tonight.'], 1,
             'Nhờ Mike mang khăn tới trường → B.'],
            ['<div class="ntc">MAY CONTAIN<br>MILK PRODUCTS<br>AND NUTS</div>',
             ['Nuts are present in this food.', 'There are no nuts in this food.', 'It is possible to find nuts in this food.'], 2,
             '<i>may contain</i> = có thể có → C (không chắc chắn có).'],
        ],
    ),
    dict=dict(
        short='Weekend plans', title='Nghe – Weekend plans',
        segs=[
            [['Boy', 'What are you [[doing]] this weekend?'],
             ['Girl', 'I\'m [[going]] to cook lunch for my family. I\'m making a healthy [[salad]].']],
            [['Boy', 'Great! I [[might]] go cycling with my dad.'],
             ['Girl', 'Be careful – the weather forecast says it\'s going to [[rain]]!'],
             ['Boy', 'Then I\'ll stay at home and [[eat]] some snacks!']],
        ],
    ),
))

BLOCKS.append(dict(
    days='9-10', title='Unit 5 – Reading Part 1 & Part 6', pages='Compact PET Unit 5 SB trang 41–43 · Ready for B1 Test 3 Reading Part 6',
    sub='Phrasal verbs with PUT · open cloze words (all, as, who, most…) · Reading Part 6',
    vtopic='sports centres & phrasal verbs with put',
    vocab=[
        ['put on', 'phrasal verb', 'to dress yourself in clothes', 'mặc vào', 'Put on your coat – it\'s cold.', 'Put'],
        ['put off', 'phrasal verb', 'to move to a later time', 'hoãn lại', 'They put off the match because of the rain.', 'Put'],
        ['put away', 'phrasal verb', 'to put something back in its place', 'cất đi', 'Put away your toys, please.', 'Put'],
        ['put up with', 'phrasal verb', 'to accept something annoying', 'chịu đựng', 'I can\'t put up with this noise!', 'Put'],
        ['put out', 'phrasal verb', 'to stop a fire burning', 'dập tắt', 'The firefighters put out the fire.', 'Put'],
        ['instructor', 'noun', 'a person who teaches a sport or skill', 'huấn luyện viên', 'Our swimming instructor is very patient.', 'Sport'],
        ['qualified', 'adjective', 'having passed exams to do a job', 'có trình độ, có chứng chỉ', 'All the teachers are qualified.', 'Sport'],
        ['equipment', 'noun', 'the things you need for an activity', 'dụng cụ, thiết bị', 'The gym has modern equipment.', 'Sport'],
        ['competition', 'noun', 'an event where people try to win', 'cuộc thi', 'There\'s a badminton competition on Saturday.', 'Sport'],
        ['available', 'adjective', 'possible to get or use', 'có sẵn', 'One-to-one lessons are also available.', 'Sport'],
        ['pensioner', 'noun', 'an old person who has stopped working', 'người hưu trí', 'The course is for everyone, from children to pensioners.', 'Sport'],
        ['maximum', 'noun', 'the largest number allowed', 'tối đa', 'There is a maximum of 20 people in each class.', 'Sport'],
    ],
    gram=dict(
        name='Phrasal verbs with PUT (PET B) + từ hay gặp ở Part 6', short='Phrasal verbs – PUT',
        card='<p>📌 <b>put on</b> = mặc / tăng (cân) · <b>put off</b> = hoãn lại · <b>put away</b> = cất đi · <b>put up with</b> = chịu đựng · <b>put out</b> = dập tắt · <b>put down</b> = đặt xuống</p>'
             '<p>📌 Reading Part 6 hay hỏi: giới từ sau tính từ (interested <b>in</b>), lượng từ (<b>all</b> ages), cụm cố định (as well <b>as</b>), đại từ quan hệ (anyone <b>who</b>), so sánh nhất (the <b>most</b> modern).</p>',
        mrub='✅ Part 6: đọc cả câu, xác định từ loại còn thiếu (giới từ? đại từ? lượng từ?).',
        mcq=[
            ['It\'s raining. ___ your raincoat!', ['Put on', 'Put off', 'Put out'], 0, 'Mặc vào → <b>Put on</b>.'],
            ['We had to ___ the picnic until next week.', ['put away', 'put off', 'put up'], 1, 'Hoãn → <b>put off</b>.'],
            ['Please ___ your books before dinner.', ['put away', 'put on', 'put out'], 0, 'Cất đi → <b>put away</b>.'],
            ['I can\'t put up ___ my brother\'s loud music any more.', ['to', 'with', 'for'], 1, '<b>put up with</b>.'],
            ['The courses are for people of ___ ages.', ['every', 'all', 'each'], 1, '<b>all</b> ages (số nhiều).'],
            ['We offer judo as well ___ tennis.', ['as', 'so', 'like'], 0, '<b>as well as</b> = cũng như.'],
            ['Is there anyone ___ wants to join the team?', ['which', 'who', 'what'], 1, 'Chỉ người → <b>who</b>.'],
            ['Are you interested ___ learning a new sport?', ['on', 'at', 'in'], 2, '<b>interested in</b>.'],
        ],
        gtitle='Điền phrasal verb', grub='Điền <b>1 từ</b> để hoàn thành phrasal verb.',
        grub_en='Write ONE word to complete the phrasal verb.',
        gap=[
            ['The firefighters quickly put [[out]] the fire.', 'put out = dập tắt.'],
            ['Don\'t put [[off]] your homework until Sunday night.', 'put off = trì hoãn.'],
            ['Put [[on]] your helmet before you ride your bike.', 'put on = đội / mặc.'],
            ['I had to put [[up]] with the noise from the building work.', 'put up with.'],
            ['Can you put [[away]] the shopping, please?', 'put away = cất.'],
            ['Put the box [[down]] carefully – it\'s heavy.', 'put down = đặt xuống.'],
        ],
    ),
    read=dict(
        kind='open', short='Reading Part 6 (Ready for B1)', tag='Part 6', icon='🏸', title='Ready for B1 · Test 3 · Loftwood Sports Centre – 6 chỗ trống',
        rub='📌 Viết <b>1 từ</b> cho mỗi chỗ trống. Thường là từ ngữ pháp: giới từ, đại từ quan hệ, lượng từ, từ trong cụm cố định.',
        text='<h3>Loftwood Sports Centre</h3>'
             '<p>Are you interested (27) [[in]] learning a new sport? Come to our friendly sports centre and learn with our team of qualified instructors. There are courses for people of (28) [[all]] ages, from children to teenagers, adults and pensioners. We offer courses in volleyball, netball, badminton, archery and judo as well (29) [[as]] many others. In the summer we can also teach you tennis and athletics.</p>'
             '<p>All our courses (30) [[last|run]] for 16 weeks, with two lessons every week. There are extra activities and competitions at the weekend for anyone (31) [[who|that]] is interested. There is a maximum of 20 people on each course, but one-to-one lessons are also available.</p>'
             '<p>Our sports centre is extremely bright and clean with all the (32) [[most|latest]] modern equipment, and there is a large car park. Call us on 3748921 for more information!</p>',
        ex='<b>Giải thích:</b> (27) interested <b>in</b> · (28) <b>all</b> ages · (29) as well <b>as</b> · (30) courses <b>last</b> for 16 weeks = kéo dài · (31) anyone <b>who</b> (đại từ quan hệ chỉ người) · (32) the <b>most</b> modern = hiện đại nhất.',
    ),
    dict=dict(
        short='At the sports centre', title='Nghe – Joining a course',
        segs=[
            [['Girl', 'Hi, I\'m interested in the badminton course. How long does it [[last]]?'],
             ['Man', 'It lasts for sixteen weeks, with two [[lessons]] every week.']],
            [['Girl', 'Do I need my own [[equipment]]?'],
             ['Man', 'No, we have everything. But please put [[on]] your trainers before you go in.'],
             ['Man', 'And don\'t put [[off]] booking – there\'s a [[maximum]] of twenty people!']],
        ],
    ),
))

BLOCKS.append(dict(
    days='11-13', title='Unit 5 – Writing an email', pages='Compact PET Unit 5 SB trang 44–45 + Revision trang 74 · Ready for B1 Test 3 Writing Part 1 (email)',
    sub='Email: invitations, suggestions & requests (F22) · Speaking Part 1 · Writing Part 1',
    vtopic='invitations, suggestions & celebrations',
    vocab=[
        ['celebrate', 'verb', 'to do something special for an important day', 'tổ chức, ăn mừng', 'How do you celebrate your birthday?', 'Party'],
        ['picnic', 'noun', 'a meal you eat outdoors', 'buổi dã ngoại', 'Let\'s have a picnic in the park.', 'Party'],
        ['present', 'noun', 'something you give to someone', 'quà tặng', 'What present should I buy for Mum?', 'Party'],
        ['invite', 'verb', 'to ask someone to come to an event', 'mời', 'I\'d like to invite you to my party.', 'Party'],
        ['suggest', 'verb', 'to give an idea for someone to think about', 'gợi ý', 'I suggest taking sandwiches.', 'Email'],
        ['How about + V-ing?', 'phrase', 'used to make a suggestion', 'Hay là…?', 'How about having a barbecue?', 'Email'],
        ['Why don\'t we…?', 'phrase', 'used to make a suggestion', 'Sao chúng ta không…?', 'Why don\'t we buy a cake?', 'Email'],
        ['Would you mind + V-ing?', 'phrase', 'a polite way to ask someone to do something', 'Bạn có phiền…?', 'Would you mind bringing some drinks?', 'Email'],
        ['homemade', 'adjective', 'made at home, not bought', 'tự làm ở nhà', 'A homemade cake is more special.', 'Food'],
        ['the whole family', 'phrase', 'all the people in a family', 'cả gia đình', 'The whole family is coming.', 'Party'],
        ['look forward to', 'phrasal verb', 'to feel happy about something in the future', 'mong chờ', 'I\'m looking forward to seeing you.', 'Email'],
        ['That\'s a great idea!', 'phrase', 'used to agree with a suggestion', 'Ý hay đấy!', 'A picnic? That\'s a great idea!', 'Email'],
    ],
    gram=dict(
        name='Email – invitations & suggestions (F22 – PET B)', short='Email language (F22)',
        card='<p>📌 Mở thư: <i>Dear Uncle George, / Hi Harry, · Thanks for your email.</i><br>'
             '📌 Đồng ý / vui: <i>That\'s a great idea! · I\'d love to come!</i><br>'
             '📌 Gợi ý: <i>Why don\'t we…? · How about + V-ing? · Let\'s… · We could… · I suggest + V-ing</i><br>'
             '📌 Giải thích: <i>because…, so… · I think it\'s better to… because…</i><br>'
             '📌 Yêu cầu lịch sự: <i>Could you…? · Would you mind + V-ing?</i><br>'
             '📌 Kết thư: <i>See you soon! · Love, / Best wishes,</i></p>',
        mrub='✅ Email Part 1: trả lời <b>ĐỦ 4 ghi chú</b>, khoảng 100 từ, có mở và kết thư.',
        mcq=[
            ['How about ___ a picnic in the park?', ['have', 'having', 'to have'], 1, 'How about + <b>V-ing</b>.'],
            ['Why don\'t we ___ a cake for Mum?', ['buy', 'buying', 'to buy'], 0, 'Why don\'t we + <b>V0</b>.'],
            ['Would you mind ___ some sandwiches?', ['make', 'making', 'to make'], 1, 'Would you mind + <b>V-ing</b>.'],
            ['I suggest ___ some fruit and salad.', ['take', 'taking', 'to take'], 1, 'suggest + <b>V-ing</b>.'],
            ['I\'m looking forward to ___ you on Saturday.', ['see', 'seeing', 'saw'], 1, 'look forward to + <b>V-ing</b>.'],
            ['It\'s better ___ a cake because Aunt Sarah is busy.', ['buy', 'to buy', 'buying'], 1, 'It\'s better + <b>to V</b>.'],
            ['___ for your email! A picnic is a great idea.', ['Thank', 'Thanks', 'Thanking'], 1, '<b>Thanks for</b> your email.'],
            ['I think she would love a book ___ she enjoys reading.', ['so', 'because', 'but'], 1, 'Lý do → <b>because</b>.'],
        ],
        gtitle='Hoàn thành email', grub='Điền <b>1 từ</b> vào mỗi chỗ trống.',
        grub_en='Write ONE word in each gap.',
        gap=[
            ['[[Thanks]] for your email, Uncle George.', 'Thanks for your email.'],
            ['A picnic in the park is a [[great|good]] idea!', 'That\'s a great idea.'],
            ['[[How]] about taking sandwiches, fruit and lemonade?', 'How about + V-ing.'],
            ['I think it\'s better to buy a cake [[because]] Aunt Sarah is very busy.', 'Lý do → because.'],
            ['[[Why]] don\'t you get Mum a new scarf? She loves blue.', 'Why don\'t you…?'],
            ['I\'m looking [[forward]] to seeing everyone on Saturday!', 'look forward to.'],
        ],
    ),
    read=dict(
        kind='write', short='Writing Part 1 – Email (Ready for B1)', tag='Part 1', icon='🎂', title='Ready for B1 · Test 3 · Email to Uncle George – about 100 words',
        rub='✍️ Viết email khoảng <b>100 từ</b>, dùng <b>ĐỦ 4 ghi chú</b>. Có lời chào, chia đoạn, có lời kết.',
        qtitle='Nhận ra chức năng của câu', qrub='Mỗi câu dưới đây dùng cho ghi chú nào trong đề?',
        qs=[
            ['<i>A day out in the park is a brilliant idea!</i>', ['great!', 'suggest', 'explain'], 0, 'Khen ý tưởng → <b>great!</b>'],
            ['<i>How about taking sandwiches, fruit and some lemonade?</i>', ['tell Uncle', 'suggest', 'great!'], 1, 'Gợi ý món ăn → <b>suggest</b>.'],
            ['<i>I think it\'s better to buy one because Aunt Sarah is very busy.</i>', ['explain', 'great!', 'suggest'], 0, 'Đưa lý do → <b>explain</b>.'],
            ['<i>Mum would love a new handbag – her old one is broken.</i>', ['suggest', 'tell Uncle', 'explain'], 1, 'Nói cho bác biết quà → <b>tell Uncle</b>.'],
        ],
        write=dict(
            min=90,
            task='<p>Read this email from your uncle George (your mother\'s brother) and the notes you have made.</p>'
                 '<div class="ntc">From: Uncle George · Subject: Your mum\'s birthday</div>'
                 '<p>Dear (your name),</p><p>I\'ve got some ideas about how to celebrate your mum\'s birthday next Saturday.</p>'
                 '<p>There is a fantastic park near my house. How about having a day out there? We could have a picnic with the whole family (all your cousins are free that day)! <i>(← great!)</i></p>'
                 '<p>What type of food do you think we should take? <i>(← suggest)</i></p>'
                 '<p>Would you like Aunt Sarah to make the birthday cake, or is it better to buy one? <i>(← explain)</i></p>'
                 '<p>I need to get your mum a present too. What do you think she would like? <i>(← tell Uncle George)</i></p>'
                 '<p>Reply soon!<br>Uncle George</p>'
                 '<p><b>Write your email to your uncle George using all the notes. Write about 100 words.</b></p>',
            check=['Có lời chào <b>Dear Uncle George,</b> và lời kết (Love, + tên)', 'Dùng <b>đủ 4 ghi chú</b>: khen ý tưởng – gợi ý đồ ăn – giải thích chuyện bánh – nói món quà',
                   'Khoảng <b>100 từ</b>, chia đoạn', 'Có cấu trúc gợi ý: How about + V-ing / Why don\'t we…', 'Kiểm tra chính tả, dấu câu'],
            model='<p>Dear Uncle George,</p><p>Thanks for your email. A picnic in the park is a great idea – Mum loves being outdoors!</p>'
                  '<p>How about taking sandwiches, some fresh fruit and a big bottle of lemonade? The cousins love pizza too, so we could bring some.</p>'
                  '<p>I think it\'s better to buy a cake because Aunt Sarah is always so busy at the weekend. There\'s a great bakery near our house.</p>'
                  '<p>For her present, why don\'t you get Mum a new handbag? Her old one is broken and she loves the colour blue.</p>'
                  '<p>See you on Saturday!<br>Love,<br>Linh</p><p><i>(about 105 words)</i></p>',
        ),
    ),
    dict=dict(
        short='Speaking Part 1', title='Nghe – Speaking Part 1 (Unit 5)',
        segs=[
            [['Examiner', 'What\'s your favourite restaurant?'],
             ['Student', 'It\'s a small noodle restaurant near my house. I\'m [[mad]] about noodles!']],
            [['Examiner', 'What are you going to do this weekend?'],
             ['Student', 'It [[depends]]. If the weather is nice, I [[might]] go cycling.'],
             ['Student', 'If it rains, I\'ll stay at home and [[help]] my mum make dinner.']],
        ],
    ),
))

# ============================================================ PET B2 · UNIT 6
BLOCKS.append(dict(
    days='15-16', title='Unit 6 – My home', pages='Compact PET Unit 6 SB trang 46–48 · Ready for B1 Test 3 Reading Part 3',
    sub='Homes & places to live · USED TO + V0 (F6 – PET B) · Reading Part 3',
    vtopic='homes, places & neighbourhoods',
    vocab=[
        ['balcony', 'noun', 'a small area outside an upstairs window', 'ban công', 'Our flat has a balcony with a great view.', 'Home'],
        ['cosy', 'adjective', 'warm, comfortable and relaxing', 'ấm cúng', 'My bedroom is small but cosy.', 'Home'],
        ['convenient', 'adjective', 'easy and useful for you', 'thuận tiện', 'Living near school is very convenient.', 'Home'],
        ['crowded', 'adjective', 'full of people', 'đông đúc', 'The city centre is crowded at weekends.', 'Places'],
        ['peaceful', 'adjective', 'quiet and calm', 'yên bình', 'The countryside is very peaceful.', 'Places'],
        ['lively', 'adjective', 'full of activity and energy', 'sôi động', 'Our street is lively at night.', 'Places'],
        ['countryside', 'noun', 'land outside towns and cities', 'vùng quê', 'My grandparents live in the countryside.', 'Places'],
        ['neighbourhood', 'noun', 'the area around your home', 'khu phố', 'There\'s a park in my neighbourhood.', 'Places'],
        ['view', 'noun', 'what you can see from a place', 'quang cảnh', 'There\'s an amazing view of the sea.', 'Home'],
        ['used to', 'modal', 'did regularly in the past, but not now', 'đã từng (thói quen trong quá khứ)', 'I used to live in a small town.', 'Used to'],
        ['advice', 'noun', 'an opinion about what someone should do', 'lời khuyên', 'He gave us some useful advice.', 'Reading'],
        ['take risks', 'phrase', 'to do things that might be dangerous or fail', 'chấp nhận rủi ro', 'Scientists must be ready to take risks.', 'Reading'],
    ],
    gram=dict(
        name='USED TO + V0 (PET B) – thói quen trong quá khứ', short='Used to (F6)',
        card='<p>📌 <b>used to + V0</b>: thói quen / tình trạng trong QUÁ KHỨ, bây giờ không còn.<br>'
             '(+) I <b>used to live</b> in a flat. · (−) I <b>didn\'t use to</b> like fish. · (?) <b>Did</b> you <b>use to</b>…?<br>'
             '✗ I use to → <b>used to</b> (câu khẳng định) · ✗ didn\'t used to → <b>didn\'t use to</b></p>'
             '<p>📌 So sánh: I <b>used to</b> walk to school (trước đây, giờ không). · I <b>walk</b> to school (bây giờ).</p>',
        mrub='✅ Câu phủ định / câu hỏi có <b>did</b> → dùng <b>use to</b> (không có d).',
        mcq=[
            ['When I was little, I ___ be afraid of the dark.', ['use to', 'used to', 'was used to'], 1, 'Khẳng định → <b>used to</b>.'],
            ['We ___ live in the countryside, but now we live in the city.', ['used to', 'use to', 'are used to'], 0, '<b>used to</b> + V0.'],
            ['I didn\'t ___ like vegetables, but now I love them.', ['used to', 'use to', 'using to'], 1, 'Sau didn\'t → <b>use to</b>.'],
            ['Did you ___ have a pet when you were young?', ['use to', 'used to', 'using'], 0, 'Câu hỏi với Did → <b>use to</b>.'],
            ['My grandfather used to ___ a farmer.', ['be', 'being', 'was'], 0, 'used to + <b>V0</b>.'],
            ['There ___ be a cinema here, but they closed it.', ['use to', 'used to', 'uses to'], 1, '<b>used to</b> be.'],
            ['The city centre is very ___ – there are people everywhere.', ['peaceful', 'crowded', 'cosy'], 1, 'Đông người → <b>crowded</b>.'],
            ['Our new flat is near the shops, so it\'s very ___.', ['convenient', 'freezing', 'traditional'], 0, 'Thuận tiện → <b>convenient</b>.'],
        ],
        gtitle='Used to', grub='Viết <b>used to / use to</b> + động từ trong ngoặc.',
        grub_en='Write the correct form of used to + verb.',
        gap=[
            ['I [[used to walk]] to school, but now I go by bus. (walk)', 'Khẳng định → used to walk.'],
            ['She [[didn\'t use to like|did not use to like]] cats, but now she has two! (not like)', 'Phủ định → didn\'t use to like.'],
            ['[[Did]] you use to play in the street when you were a child?', 'Câu hỏi → Did.'],
            ['My parents [[used to have]] a small house with a garden. (have)', 'used to have.'],
            ['There [[used to be]] a lot of trees here. (be)', 'used to be.'],
            ['We [[didn\'t use to live|did not use to live]] in a flat. (not live)', 'didn\'t use to live.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 3 (Ready for B1)', tag='Part 3', icon='🔬', title='Ready for B1 · Test 3 · The way to do science – 5 câu',
        rub='📌 Đọc câu hỏi trước, gạch chân từ khóa. Tìm đoạn văn tương ứng (câu hỏi theo thứ tự bài). Câu cuối hỏi về <b>mục đích / người viết</b> → đọc lại cả bài.',
        text='<h3>The Way to do Science <small>14-year-old Jim Doherty tells us the secret to be a good scientist</small></h3>'
             '<p>Whenever you want to know the right way to do something, it\'s always best to ask an expert. So last week I met with Doctor Watson, a successful scientist who has recently published a book on how to be a good scientist. As I would love to go to university to study science when I\'m older, I was really interested to hear what he had to say. Here I\'ll try to give you his most useful advice.</p>'
             '<p>First, and most important of all, never do things that bore you. If you\'re really interested in what you\'re doing, you\'ll probably produce valuable results, but if you\'re not, you will only waste your time, and probably discover nothing new at all.</p>'
             '<p>Next, and rather strangely, Watson says you should always try to work with people who are cleverer than you are. \'It\'s a bit like learning to play tennis,\' he says, \'you know you only really get better when you\'re playing someone who makes you work harder and try to reach that higher level.\' It sounds like hard work to me!</p>'
             '<p>Thirdly, you have to be ready to take risks. You can\'t stay in the \'safety zone\' all the time, feeling comfortable and knowing all the answers. Instead, science is about the difficult questions we haven\'t answered yet, and it\'s also about making some mistakes.</p>'
             '<p>Last, and this is Watson\'s secret, you must always be willing to let others examine your work and ideas and listen to their views and opinions. Of course, you don\'t have to agree with every opinion you hear, but informed judgement from other scientists is the best way to check your work is correct and of value. If other experts approve of your work, it will make you more confident, and their doubts will certainly help your thinking.</p>'
             '<p>By the time I left our meeting, I was beginning to see myself as another Galileo or Einstein. Of course, that\'s foolish, but I\'m sure they would agree with the rules for science I had learnt from Dr Watson!</p>',
        qs=[
            ['11. The writer met with Dr Watson to', ['give him some advice.', 'write a book about him.', 'find out how to be a good scientist.', 'get a job as a scientist.'], 2, 'Đoạn 1: muốn biết cách làm nhà khoa học giỏi (want to know the right way…).'],
            ['12. Watson believes that if you are not interested in your subject', ['other people will see that you are bored.', 'you will not be able to persuade people to help you.', 'people will think you are wasting their time.', 'your discoveries will look old and out of date.'], 3, 'Đoạn 2: <i>discover nothing new at all</i> → phát hiện không có gì mới (D).'],
            ['13. Watson says that a scientist should', ['only spend time with intelligent people.', 'use sport to get to a higher level of work.', 'avoid taking too many risks.', 'not be worried about making mistakes.'], 3, 'Đoạn 4: khoa học cũng là <i>making some mistakes</i> → không sợ mắc lỗi.'],
            ['14. According to Dr Watson, other scientists\' opinions', ['can help you check your work is correct.', 'will make you less confident.', 'are always correct.', 'will make you doubt their work.'], 0, 'Đoạn 5: <i>the best way to check your work is correct</i>.'],
            ['15. Which of the following best describes the writer of this article?', ['A curious young scientist who is keen to learn.', 'A friendly writer who is happy to share what he learns.', 'A scientist who dreams of success instead of working for it.', 'A writer who believes we have to work hard to understand science.'], 1, 'Theo đáp án sách: B – Jim chia sẻ lại lời khuyên (<i>Here I\'ll try to give you his most useful advice</i>).'],
        ],
    ),
    dict=dict(
        short='My old home', title='Nghe – Where I used to live',
        segs=[
            [['Girl', 'Where did you [[use]] to live?'],
             ['Boy', 'I [[used]] to live in the countryside. It was very [[peaceful]].']],
            [['Boy', 'Now we live in a flat in the city. It\'s [[crowded]], but it\'s very [[convenient]].'],
             ['Girl', 'Do you have a [[balcony]]?'],
             ['Boy', 'Yes, with a great view of the river!']],
        ],
    ),
))

BLOCKS.append(dict(
    days='17-18', title='Unit 6 – Verb + to V / V-ing', pages='Compact PET Unit 6 SB trang 48–49 · Ready for B1 Test 3 Reading Part 2',
    sub='Verb + to-infinitive / -ing (F9 – PET B) · DO / MAKE / HAVE / GO (F13) · Reading Part 2',
    vtopic='hobbies, magazines & housework',
    vocab=[
        ['enjoy + V-ing', 'verb', 'to like doing something', 'thích làm gì', 'I enjoy reading magazines.', 'Verb + ing'],
        ['avoid + V-ing', 'verb', 'to try not to do something', 'tránh làm gì', 'Avoid eating too much sugar.', 'Verb + ing'],
        ['decide + to V', 'verb', 'to choose to do something', 'quyết định làm gì', 'We decided to paint my room.', 'Verb + to'],
        ['hope + to V', 'verb', 'to want something to happen', 'hy vọng', 'I hope to visit London one day.', 'Verb + to'],
        ['do the housework', 'collocation', 'to clean and tidy the home', 'làm việc nhà', 'I do the housework on Saturdays.', 'Do / make'],
        ['make a mess', 'collocation', 'to make a place untidy', 'bày bừa', 'My little brother always makes a mess.', 'Do / make'],
        ['make your bed', 'collocation', 'to tidy your bed after sleeping', 'dọn giường', 'I make my bed every morning.', 'Do / make'],
        ['have a party', 'collocation', 'to organise a party', 'tổ chức tiệc', 'Let\'s have a party for Tet!', 'Have / go'],
        ['sociable', 'adjective', 'enjoying being with other people', 'hòa đồng', 'Shula is very sociable.', 'Reading'],
        ['charity', 'noun', 'an organisation that helps people in need', 'tổ chức từ thiện', 'He wants to help a local charity.', 'Reading'],
        ['trend', 'noun', 'a new fashion or way of doing something', 'xu hướng', 'He loves the latest trends in technology.', 'Reading'],
        ['get involved', 'phrase', 'to take part in an activity', 'tham gia', 'Find a local group and get involved!', 'Reading'],
    ],
    gram=dict(
        name='Verb + to V0 / V-ing (PET B) + DO / MAKE / HAVE / GO', short='Verb + to / -ing',
        card='<p>📌 <b>+ to V0</b>: want, hope, decide, plan, need, would like, agree, offer, refuse, manage, learn<br>'
             '📌 <b>+ V-ing</b>: enjoy, mind, finish, suggest, consider, avoid, miss, can\'t stand, keep, imagine<br>'
             '✗ consider to make → <b>consider making</b> · ✗ forget go → <b>forget to go</b></p>'
             '<p>📌 <b>do</b>: homework, the housework, the washing-up, exercise · <b>make</b>: a mess, a decision, your bed, a noise, friends<br>'
             '📌 <b>have</b>: a party, a shower, fun, a rest · <b>go</b>: shopping, swimming, for a walk, on holiday</p>',
        mrub='✅ Học thuộc theo nhóm: enjoy / mind / finish / avoid + <b>-ing</b>; want / hope / decide / plan + <b>to V</b>.',
        mcq=[
            ['I really enjoy ___ in the countryside.', ['walk', 'walking', 'to walk'], 1, 'enjoy + <b>V-ing</b>.'],
            ['We decided ___ a party at the weekend.', ['have', 'having', 'to have'], 2, 'decide + <b>to V</b>.'],
            ['Do you mind ___ the washing-up tonight?', ['doing', 'to do', 'do'], 0, 'mind + <b>V-ing</b>.'],
            ['She hopes ___ an actress one day.', ['becoming', 'to become', 'become'], 1, 'hope + <b>to V</b>.'],
            ['Please don\'t ___ a mess in the kitchen!', ['do', 'make', 'have'], 1, '<b>make</b> a mess.'],
            ['I always ___ my homework before dinner.', ['make', 'do', 'have'], 1, '<b>do</b> homework.'],
            ['Let\'s ___ shopping on Saturday.', ['go', 'do', 'make'], 0, '<b>go</b> shopping.'],
            ['He avoided ___ his parents about the broken window.', ['to tell', 'telling', 'tell'], 1, 'avoid + <b>V-ing</b>.'],
        ],
        gtitle='to V hay V-ing?', grub='Viết dạng đúng của động từ trong ngoặc.',
        grub_en='Write the correct form of the verb.',
        gap=[
            ['I\'d like [[to visit]] my e-pal in Canada. (visit)', 'would like + to V.'],
            ['Have you finished [[cleaning]] your room? (clean)', 'finish + V-ing.'],
            ['They planned [[to move]] to a bigger house. (move)', 'plan + to V.'],
            ['I can\'t stand [[waiting]] for the bus in the rain. (wait)', 'can\'t stand + V-ing.'],
            ['Don\'t forget [[to make]] your bed! (make)', 'forget + to V (việc phải làm).'],
            ['Would you consider [[joining]] our charity group? (join)', 'consider + V-ing.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 2 (Ready for B1)', tag='Part 2', icon='📰', title='Ready for B1 · Test 3 · Magazines – 5 câu',
        rub='📌 Gạch chân <b>tất cả</b> những điều mỗi người cần. Chọn tạp chí đáp ứng <b>ĐỦ</b> các yêu cầu, không chỉ trùng 1 từ.',
        text='<p><b>The people below are all looking for a magazine to buy. Read the descriptions of eight magazines. Decide which magazine would be the most suitable for each person.</b></p>'
             '<h3>Our Newsstand</h3>'
             '<p><b>A Outdoors!</b> – A great new magazine for anyone who likes to get out and be active, come rain or shine. Lots of ideas and advice on camping, climbing, as well as things you can do in your own house and garden.</p>'
             '<p><b>B Top Act</b> – A magazine for young fans of the theatre. We let you know what\'s on near you, from classic and traditional plays to modern and interesting productions. You can also find a youth theatre group near you on our local contacts page.</p>'
             '<p><b>C Planeta</b> – Take a look at our free monthly newsletter, printed on 100% recycled paper. It\'s full of work opportunities for those young people who have left school and want to protect our planet. Don\'t miss the chance to help and earn some money, while learning the latest trends about ecology.</p>'
             '<p><b>D The Latest</b> – There\'s nothing old-fashioned about our magazine! Each week, we have a different focus on the latest developments in the world of either science, fashion, theatre or music. If something new is happening, you\'ll know about it here first!</p>'
             '<p><b>E Youth News Brief</b> – In a few pages you can get all the latest facts you need about the world we live in. Illustrated with maps and diagrams, charts and tables, Youth News Brief gives you the news that young people want to read!</p>'
             '<p><b>F Country Explorer</b> – A magazine for those who love nature and the countryside. This magazine gives you information to help you plan your adventures in the wild. We also organise trips for small groups, so come along and make new friends! Forget your boring town life and experience the beautiful countryside with our help.</p>'
             '<p><b>G Go Do It!</b> – Do you have big ideas for saving the planet? Do you want to stop climate change? Would you like to be part of a project with other young people that can make a difference? At last, here\'s the magazine that tells you how to find a local group and how to get involved.</p>'
             '<p><b>H Human Touch</b> – If you want to get in touch with people like you, and to read about the latest styles and trends, then this is your new monthly. We have everything from knitting and sewing patterns to our letters page, from news on technology to techno!</p>',
        qs=[
            ['<b>Peter</b> likes cycling and hillwalking, but what he really loves is finding out about the latest trends – technology, fast cars and music. He lives for the future and really isn\'t interested in finding out about the past.', T3P2, 3,
             'D: <i>nothing old-fashioned</i>, the latest developments (science, music) – hợp người “lives for the future”.'],
            ['<b>Shula</b> is very sociable and likes meeting new people. She\'s into fashion and makes her own clothes as a hobby in her free time.', T3P2, 7,
             'H: get in touch with people like you + latest styles + sewing patterns (tự may đồ).'],
            ['<b>Kieran</b> would like to help a local charity but isn\'t sure what to do. He\'s a vegetarian and interested in the environment. He\'s still at school so he isn\'t looking for a job at the moment.', T3P2, 6,
             'G: tìm nhóm địa phương bảo vệ môi trường. C sai vì dành cho người đã rời trường, tìm việc.'],
            ['<b>Jessica</b> loves art in all its forms and really enjoys being outdoors. One problem is finding people who are interested in the same thing.', T3P2, 1,
             'Theo đáp án sách: B – tạp chí nghệ thuật sân khấu, có trang tìm nhóm youth theatre gần bạn (người cùng sở thích).'],
            ['<b>Sonia</b> has lots of hobbies. Her favourite way to spend time is going to the mountains and hillwalking, but as her family lives in a city, that\'s not always possible. Whatever the weather, you can be sure to find her busy and happy, even if it\'s at home.', T3P2, 0,
             'A: hoạt động ngoài trời <i>come rain or shine</i> + ý tưởng làm ở nhà và vườn.'],
        ],
    ),
    dict=dict(
        short='Housework', title='Nghe – Helping at home',
        segs=[
            [['Mum', 'Can you help me [[do]] the housework this morning?'],
             ['Boy', 'Sure. I don\'t mind [[doing]] the washing-up.']],
            [['Mum', 'Thanks. And please [[make]] your bed – your room is a mess!'],
             ['Boy', 'OK. Can I go [[swimming]] after that?'],
             ['Mum', 'Yes. We\'re going to [[have]] a party tonight, so be back by six.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='19-20', title='Unit 6 – Writing an article', pages='Compact PET Unit 6 SB trang 50–53 + Revision trang 75 · Ready for B1 Test 4 Writing Part 2 (article)',
    sub='Article writing: opinions, reasons & examples · Speaking Part 3 · Writing Part 2',
    vtopic='reading & opinions',
    vocab=[
        ['novel', 'noun', 'a long story in a book', 'tiểu thuyết', 'I\'m reading a detective novel.', 'Books'],
        ['fiction', 'noun', 'stories about imaginary people and events', 'truyện hư cấu', 'I prefer fiction to real-life stories.', 'Books'],
        ['biography', 'noun', 'a book about a real person\'s life', 'tiểu sử', 'She wrote a biography of a famous singer.', 'Books'],
        ['imagination', 'noun', 'the ability to make pictures in your mind', 'trí tưởng tượng', 'Reading develops your imagination.', 'Books'],
        ['vocabulary', 'noun', 'all the words you know', 'vốn từ vựng', 'Reading helps you learn new vocabulary.', 'Books'],
        ['improve', 'verb', 'to get better or make something better', 'cải thiện', 'Reading can improve your life.', 'Opinion'],
        ['in my opinion', 'phrase', 'used to give your opinion', 'theo ý kiến của tôi', 'In my opinion, books are better than films.', 'Opinion'],
        ['for example', 'phrase', 'used to give an example', 'ví dụ', 'For example, I love fantasy stories.', 'Opinion'],
        ['what\'s more', 'phrase', 'used to add another idea', 'hơn nữa', 'What\'s more, reading is relaxing.', 'Opinion'],
        ['on the other hand', 'phrase', 'used to give a different idea', 'mặt khác', 'On the other hand, some books are boring.', 'Opinion'],
        ['take … rather than …', 'phrase', 'choose one thing instead of another', 'mang … thay vì …', 'They should take a raincoat rather than an umbrella.', 'Speaking P3'],
        ['That\'s a good idea, isn\'t it?', 'phrase', 'used to agree and ask for agreement', 'Ý hay đấy, phải không?', 'A guidebook? That\'s a good idea, isn\'t it?', 'Speaking P3'],
    ],
    gram=dict(
        name='Article language: giving opinions & reasons (PET B)', short='Article language',
        card='<p>📌 Mở bài: hỏi người đọc một câu (<i>Do you love reading as much as I do?</i>)<br>'
             '📌 Ý kiến: <b>In my opinion, … · I think / believe … · Personally, …</b><br>'
             '📌 Lý do: <b>because, as, so</b> · Thêm ý: <b>also, what\'s more, as well</b> · Ví dụ: <b>for example, such as</b><br>'
             '📌 Đối lập: <b>but, however, on the other hand, although</b><br>'
             '📌 Kết bài: <b>To sum up, … / That\'s why …</b></p>'
             '<p>📌 Speaking Part 3: <i>What do you think? · How about taking…? · I think … would be more useful. · They should take … rather than …</i></p>',
        mrub='✅ Article: trả lời <b>tất cả câu hỏi</b> trong đề, có tiêu đề, mở bài hỏi người đọc, kết bài rõ ràng.',
        mcq=[
            ['___ my opinion, reading is the best hobby.', ['On', 'In', 'At'], 1, '<b>In</b> my opinion.'],
            ['I love fantasy novels, ___ Harry Potter.', ['for example', 'such as', 'however'], 1, '<b>such as</b> + danh từ.'],
            ['Reading is relaxing. ___, it helps you learn new words.', ['What\'s more', 'However', 'Although'], 0, 'Thêm ý → <b>What\'s more</b>.'],
            ['Films are exciting. ___, books use your imagination more.', ['Also', 'On the other hand', 'For example'], 1, 'Đối lập → <b>On the other hand</b>.'],
            ['___ I\'m busy, I read every night before bed.', ['Although', 'Because', 'So'], 0, 'Mặc dù → <b>Although</b>.'],
            ['Reading can help you ___ your English.', ['improve', 'improving', 'to improving'], 0, 'help + O + <b>V0</b>.'],
            ['They should take a raincoat ___ than an umbrella.', ['better', 'rather', 'more'], 1, '<b>rather than</b>.'],
            ['A guidebook? That\'s a good idea, ___ it?', ['is', 'isn\'t', 'doesn\'t'], 1, 'Câu hỏi đuôi → <b>isn\'t it</b>.'],
        ],
        gtitle='Hoàn thành bài viết', grub='Điền <b>1 từ</b> vào mỗi chỗ trống.',
        grub_en='Write ONE word in each gap.',
        gap=[
            ['Do you love reading as [[much]] as I do?', 'as much as.'],
            ['I enjoy all kinds of books, [[especially|particularly]] adventure stories.', 'especially = đặc biệt là.'],
            ['In my [[opinion]], reading can really improve your life.', 'In my opinion.'],
            ['[[What\'s]] more, it helps you relax after a long day.', 'What\'s more.'],
            ['For [[example]], I learnt a lot about history from one novel.', 'For example.'],
            ['That\'s [[why]] I think everyone should read every day.', 'That\'s why.'],
        ],
    ),
    read=dict(
        kind='write', short='Writing Part 2 – Article (Ready for B1)', tag='Part 2', icon='📚', title='Ready for B1 · Test 4 · Article: The joys of reading – about 100 words',
        rub='✍️ Viết bài báo khoảng <b>100 từ</b>, trả lời <b>tất cả câu hỏi</b> trong đề. Có tiêu đề, ý kiến, lý do và ví dụ.',
        qtitle='Chuẩn bị ý tưởng', qrub='Chọn câu phù hợp nhất cho từng phần của bài viết.',
        qs=[
            ['Câu nào là <b>mở bài</b> hay nhất?', ['Books.', 'Do you ever get lost in a good book? I do – every night!', 'I will write about books.'], 1, 'Câu hỏi gây chú ý người đọc.'],
            ['Câu nào trả lời <b>What sort of books do you enjoy?</b>', ['I love adventure stories, especially ones about space.', 'Reading is good.', 'My friend reads.'], 0, 'Nêu loại sách + chi tiết.'],
            ['Câu nào trả lời <b>Can reading improve your life?</b> có lý do', ['Yes.', 'I think reading improves your life because you learn new words and ideas.', 'Life is reading.'], 1, 'Ý kiến + <b>because</b> + lý do.'],
            ['Câu nào là <b>kết bài</b> tốt?', ['That\'s why I think everyone should read for at least 20 minutes a day.', 'Bye.', 'The end of my article.'], 0, 'That\'s why + lời khuyên.'],
        ],
        write=dict(
            min=90,
            task='<p>You see this notice in a bookshop.</p>'
                 '<div class="ntc"><b>THE JOYS OF READING</b><br>What sort of books do you enjoy reading?<br>Can reading help you to improve your life? Why / Why not?<br>Write an article answering these questions and we will publish the best one in the bookshop\'s weekly magazine.</div>'
                 '<p><b>Write your article in about 100 words.</b></p>',
            check=['Có <b>tiêu đề</b> và câu mở bài hỏi người đọc', 'Trả lời đủ: loại sách yêu thích + đọc sách có cải thiện cuộc sống không + lý do',
                   'Có ví dụ (for example / such as)', 'Khoảng <b>100 từ</b>, có từ nối: also, what\'s more, however', 'Kiểm tra chính tả, dấu câu'],
            model='<p><b>Lost in a Good Book</b></p><p>Do you ever get lost in a good book? I do – almost every night!</p>'
                  '<p>I enjoy reading all kinds of books, especially adventure stories and detective novels. My favourite is <i>Sherlock Holmes</i> because the mysteries are so clever.</p>'
                  '<p>In my opinion, reading can really improve your life. First, you learn lots of new vocabulary, which helps you at school. What\'s more, books take you to new places and help you understand other people. Reading is also a great way to relax after a busy day.</p>'
                  '<p>That\'s why I think everyone should read for at least twenty minutes a day!</p><p><i>(about 110 words)</i></p>',
        ),
    ),
    dict=dict(
        short='Speaking Part 3', title='Nghe – A trip to a castle (SB Unit 6)',
        segs=[
            [['Saskia', 'What do you think they should take with them on the trip, Oscar?'],
             ['Oscar', 'I think it would be useful to take a [[guidebook]].']],
            [['Saskia', 'That\'s a good idea, [[isn\'t]] it? And how about taking an [[umbrella]]?'],
             ['Oscar', 'I think a coat would be more [[useful]] for them. It could be cold and windy!'],
             ['Saskia', 'OK, well, I think they should take an umbrella [[rather]] than a coat.']],
        ],
    ),
))

# ============================================================ PET B2 · HANDOUT (Simply B1 Test 2) + Ready for B1 Test 4
BLOCKS.append(dict(
    days='21-22', title='Handout – Cinema & entertainment', pages='Handout Simply B1 Preliminary for Schools · Ready for B1 Test 4 Reading Part 2',
    sub='Review: relative clauses & time expressions · cinema vocabulary · Reading Part 2',
    vtopic='films & cinema',
    vocab=[
        ['science fiction', 'noun', 'stories about the future, space or technology', 'khoa học viễn tưởng', 'Ryan loves science fiction films.', 'Films'],
        ['comedy', 'noun', 'a funny film or play', 'phim hài', 'We watched a comedy and laughed all night.', 'Films'],
        ['thriller', 'noun', 'an exciting film about crime or danger', 'phim ly kỳ, giật gân', 'Thrillers keep you on the edge of your seat.', 'Films'],
        ['documentary', 'noun', 'a film about real facts and events', 'phim tài liệu', 'We saw a documentary about the Arctic.', 'Films'],
        ['visual effects', 'noun', 'images added to a film with computers', 'hiệu ứng hình ảnh', 'The visual effects were amazing.', 'Films'],
        ['ending', 'noun', 'the last part of a story', 'cái kết', 'I didn\'t expect that ending!', 'Films'],
        ['based on', 'phrase', 'using a story or real event as the starting point', 'dựa trên', 'The film is based on a true story.', 'Films'],
        ['book in advance', 'phrase', 'to reserve before the day', 'đặt trước', 'You need to book in advance for groups.', 'Cinema'],
        ['discount', 'noun', 'a reduction in price', 'giảm giá', 'Students get a 50% discount.', 'Cinema'],
        ['screening', 'noun', 'a showing of a film', 'suất chiếu', 'There\'s a morning screening for schools.', 'Cinema'],
        ['twists and turns', 'phrase', 'unexpected changes in a story', 'tình tiết bất ngờ', 'The story has lots of twists and turns.', 'Films'],
        ['mystery', 'noun', 'something strange that nobody can explain', 'điều bí ẩn', 'The detective solved the mystery.', 'Films'],
    ],
    gram=dict(
        name='Review: relative clauses (F11) + time expressions', short='Relative clauses (F11)',
        card='<p>📌 <b>who</b> = người · <b>which</b> = vật · <b>that</b> = người / vật (mệnh đề xác định) · <b>where</b> = nơi chốn · <b>whose</b> = của ai<br>'
             'A film <b>which</b> makes you laugh. · An actor <b>who</b> lives in Hanoi. · The cinema <b>where</b> we met.</p>'
             '<p>📌 Thời gian: <b>at</b> 7 p.m. / at the weekend · <b>on</b> Saturday / on Saturday morning · <b>in</b> the evening / in 2050 · <b>from</b> 3 <b>until / to</b> 5 · <b>after</b> dinner · <b>by</b> 6 p.m. (trước hoặc đúng 6 giờ)</p>',
        mrub='✅ Reading Part 2: chú ý thời gian (morning / evening), giá (discount), cách đặt vé (online / email).',
        mcq=[
            ['I like films ___ have surprising endings.', ['who', 'which', 'where'], 1, 'Vật → <b>which</b>.'],
            ['That\'s the actor ___ won the prize.', ['who', 'which', 'whose'], 0, 'Người → <b>who</b>.'],
            ['This is the cinema ___ we saw our first film.', ['which', 'where', 'who'], 1, 'Nơi chốn → <b>where</b>.'],
            ['The girl ___ brother is an actor sits next to me.', ['who', 'whose', 'which'], 1, 'Của ai → <b>whose</b>.'],
            ['The film starts ___ 7.30 p.m.', ['on', 'in', 'at'], 2, '<b>at</b> + giờ.'],
            ['We\'re going to the cinema ___ Saturday evening.', ['in', 'on', 'at'], 1, '<b>on</b> + ngày (+ buổi).'],
            ['The film is set ___ 2050.', ['in', 'on', 'at'], 0, '<b>in</b> + năm.'],
            ['Shows run ___ 2.15 p.m. to 10.30 p.m.', ['since', 'from', 'by'], 1, '<b>from</b> … <b>to</b> ….'],
        ],
        gtitle='Đại từ quan hệ & giới từ', grub='Điền <b>1 từ</b> vào mỗi chỗ trống.',
        grub_en='Write ONE word in each gap.',
        gap=[
            ['It\'s a comedy [[which|that]] will make you laugh out loud.', 'Vật → which / that.'],
            ['Detective Marlowe is a man [[who|that]] solves mysteries.', 'Người → who / that.'],
            ['Is there a cinema [[where]] we can watch films in 3D?', 'Nơi chốn → where.'],
            ['The film is based [[on]] the life of Oscar Wilde.', 'based on.'],
            ['Students can get tickets [[at]] a 50% discount.', 'at a discount.'],
            ['Book [[in]] advance on the website.', 'in advance.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 2 (Ready for B1)', tag='Part 2', icon='🎬', title='Ready for B1 · Test 4 · Latest movies – 5 câu',
        rub='📌 Gạch chân <b>tất cả</b> những điều mỗi người cần (thể loại phim, giờ chiếu, cách đặt vé, giảm giá…). Chọn phim đáp ứng <b>ĐỦ</b> các yêu cầu.',
        text='<p><b>The people below all want to go to the cinema. Read the descriptions of eight films. Decide which film would be the most suitable for each person.</b></p>'
             '<h3>Latest movies out now</h3>'
             '<p><b>A The Odeon: The man you will be</b> – In 2050, a spaceship on a mission to Mars goes missing under mysterious circumstances. Mark Riverdale leaves Earth in search of it and finds out something incredible. If you enjoy stories about time travel this is the film for you. Book online at www.theodeon.co.uk. Shows from 6.30 p.m. to 11.30 p.m.</p>'
             '<p><b>B Movieplex West: Have we met before?</b> – Because of a mistake a famous actor who has just died is sent back to Earth as a hairdresser. When he finds out his ex-girlfriend is a regular customer, he learns about her real feelings for him. This is the ideal choice if you love laughing and enjoy movies with the final surprise. Showtimes: 3.00 p.m. – 5.00 p.m. – 7.00 p.m. – 9.00 p.m.</p>'
             '<p><b>C Lumiere\'s Hall: The man who loved poetry</b> – After three women disappear, Detective Marlowe receives a poem from someone who signs himself William Shakespeare: it contains clues for the police to find the missing women. Will Marlowe manage to solve the case? Get ready for a lot of twists and turns. Shows from 2.15 p.m. to 10.30 p.m.</p>'
             '<p><b>D Ariston Movie Theatre: Too good to be true</b> – In 2055 Herman and his family move to New Arcadia. Computers have replaced the government and everything is perfect. What they don\'t know is that one person in their family is a robot, too. Morning to evening shows starting from 8.30 a.m. until 6.30 p.m. Book in advance on www.aristmov.com.</p>'
             '<p><b>E Cineapolis: The mysteries of the Arctic Sea</b> – Discover the North Pole\'s hidden underwater treasures with this marine wildlife documentary. Morning shows available for school groups at a discount. For information and bookings send an inquiry to the cinema by email.</p>'
             '<p><b>F The Blockbuster: The picture of Oscar Wilde</b> – This biographic film will take you back to the late Victorian Age to discover the life of Oscar Wilde, the famous writer of plays and poetry. Morning screening for groups of more than 8 people can be arranged. Write to the cinema for information or to book. Tickets for school and university students are 50% off.</p>'
             '<p><b>G Kineworld: Who\'s that boy?</b> – A new boy has come to Anna\'s high school: he\'s great fun and popular, but nobody knows anything about his life outside school. When Anna discovers his secret, an incredible adventure starts. Enjoy this movie that combines comedy, teen romance and aliens in 3D. Pre-booking available online. Morning screenings for large groups on Saturdays only.</p>'
             '<p><b>H Chaplin\'s Friends: The Writers\' Club</b> – This film is based on the real story of a retired middle-aged reviewer who sets up a creative writing workshop: one of the women among his students is actually a well-known novelist that he has always disliked. Showtimes: 3.45 p.m. to 11.45 p.m.</p>',
        qs=[
            ['<b>Ryan</b> is fond of science fiction. He really loves stories set in a future world run by robots or adventures in distant parts of the universe. He would prefer to book an early afternoon ticket online.', T4P2, 3,
             'D: thế giới tương lai, máy tính cai trị + robot; chiếu từ sáng tới 6.30 p.m.; đặt online. A chỉ chiếu buổi tối.'],
            ['<b>Emma and her sister Roberta</b> enjoy comedies with a bit of action. They prefer films with an unexpected ending. They would like to go to the cinema after dinner.', T4P2, 1,
             'B: phim hài + <i>final surprise</i>; có suất 9.00 p.m. (sau bữa tối).'],
            ['<b>Sharon and her father</b> would like to go to the cinema together. She enjoys films about people her age, but her father usually finds them boring. They both like adventure movies with a lot of visual effects.', T4P2, 6,
             'G: phim tuổi teen + phiêu lưu + người ngoài hành tinh 3D (hiệu ứng).'],
            ['<b>Ian and his classmates</b> would like to organise a morning trip to the cinema to see a film based on the real life of a famous writer. They need to book in advance and possibly get a student discount.', T4P2, 5,
             'F: phim tiểu sử Oscar Wilde, suất sáng cho nhóm, giảm 50% cho học sinh. H không có suất sáng.'],
            ['<b>Elizabeth and Margaret</b> are keen on thrillers. They would like to see a film about a mystery. They would like to go in the evening, as they are both at school until 5.30 p.m.', T4P2, 2,
             'C: phim trinh thám bí ẩn, chiếu tới 10.30 p.m.'],
        ],
    ),
    dict=dict(
        short='At the cinema', title='Nghe – Booking cinema tickets',
        segs=[
            [['Girl', 'Hi, are there any tickets for the [[comedy]] tonight?'],
             ['Man', 'Yes, there\'s a show [[at]] nine o\'clock. Do you have a student card?']],
            [['Girl', 'Yes. Is there a [[discount]] for students?'],
             ['Man', 'Yes, fifty percent off. You can also [[book]] in advance online.'],
             ['Girl', 'Great. Two tickets, please. I hope it has a surprising [[ending]]!']],
        ],
    ),
))

BLOCKS.append(dict(
    days='23-24', title='Handout – Writing an email (school life)', pages='Handout Simply B1 Preliminary for Schools · Ready for B1 Test 4 Writing Part 1 (email)',
    sub='Review: present simple, frequency & time · school subjects & sports · Writing Part 1',
    vtopic='school life & timetables',
    vocab=[
        ['subject', 'noun', 'something you study at school', 'môn học', 'My favourite subject is science.', 'School'],
        ['timetable', 'noun', 'a list of times of lessons', 'thời khóa biểu', 'Our timetable changes every term.', 'School'],
        ['secondary school', 'noun', 'a school for children aged 11–18', 'trường trung học', 'I\'m in Year 8 at secondary school.', 'School'],
        ['term', 'noun', 'one of the periods of the school year', 'học kỳ', 'The first term starts in September.', 'School'],
        ['uniform', 'noun', 'special clothes all students wear', 'đồng phục', 'We wear a uniform every day.', 'School'],
        ['break time', 'noun', 'a short rest between lessons', 'giờ ra chơi', 'We play football at break time.', 'School'],
        ['PE', 'noun', 'physical education – sport lessons at school', 'môn thể dục', 'We have PE twice a week.', 'Sport'],
        ['team', 'noun', 'a group of people who play a sport together', 'đội', 'I\'m on the school badminton team.', 'Sport'],
        ['practise', 'verb', 'to do something regularly to get better', 'luyện tập', 'We practise every Wednesday.', 'Sport'],
        ['give details', 'phrase', 'to give more information', 'đưa thông tin chi tiết', 'Please give details about your school day.', 'Email'],
        ['let me know', 'phrase', 'tell me', 'cho mình biết', 'Let me know if you need more information.', 'Email'],
        ['Bye for now!', 'phrase', 'an informal way to end an email', 'Tạm biệt nhé!', 'Write soon. Bye for now!', 'Email'],
    ],
    gram=dict(
        name='Review: present simple + adverbs of frequency + time prepositions', short='Present simple review',
        card='<p>📌 Present simple cho thói quen, lịch học: School <b>starts</b> at 7 a.m. · We <b>don\'t go</b> to school on Saturdays.<br>'
             '📌 Trạng từ tần suất đứng <b>trước động từ thường</b>, <b>sau be</b>: I <b>usually</b> walk to school. · I\'m <b>always</b> tired on Mondays.<br>'
             '📌 Cụm tần suất cuối câu: twice a week, every day, once a month.</p>'
             '<p>📌 Email Part 1: <i>I\'d be happy to tell you… · At my school, we study… · I think you\'d prefer… because… · Let me know if you need more information!</i></p>',
        mrub='✅ Ngôi 3 số ít (he / she / school) → động từ thêm <b>-s / -es</b>.',
        mcq=[
            ['School ___ at 7 a.m. and finishes at 4.30 p.m.', ['start', 'starts', 'starting'], 1, 'Ngôi 3 → <b>starts</b>.'],
            ['We ___ go to school on Saturdays.', ['don\'t', 'doesn\'t', 'aren\'t'], 0, 'We → <b>don\'t</b>.'],
            ['I ___ have lunch at school.', ['usually', 'am usually', 'usual'], 0, 'Trước động từ thường → <b>usually</b>.'],
            ['She is ___ late for school.', ['never', 'nevers', 'not never'], 0, 'Sau be → <b>never</b>.'],
            ['We have PE ___ a week.', ['two', 'twice', 'second'], 1, '<b>twice</b> a week.'],
            ['I think you\'d prefer badminton ___ you love fast sports.', ['so', 'because', 'but'], 1, 'Lý do → <b>because</b>.'],
            ['Let me ___ if you need more information.', ['know', 'to know', 'knowing'], 0, 'let + O + <b>V0</b>.'],
            ['Our lessons start ___ 7 o\'clock.', ['in', 'on', 'at'], 2, '<b>at</b> + giờ.'],
        ],
        gtitle='Hoàn thành email', grub='Viết dạng đúng của động từ hoặc điền 1 từ.',
        grub_en='Complete the email.',
        gap=[
            ['At my school, we [[study]] maths, science, literature and English. (study)', 'We → study.'],
            ['My favourite subject [[is]] English because the teacher is fun. (be)', 'subject → is.'],
            ['School [[finishes]] at 4.30 p.m. every day. (finish)', 'Ngôi 3 → finishes.'],
            ['We don\'t go to school [[on]] Saturdays.', 'on + ngày.'],
            ['We play football and badminton. I think you\'d [[prefer]] football.', 'you\'d prefer.'],
            ['Let me know [[if]] you need more information!', 'if = nếu.'],
        ],
    ),
    read=dict(
        kind='write', short='Writing Part 1 – Email (Ready for B1)', tag='Part 1', icon='🏒', title='Ready for B1 · Test 4 · Email to Aidan – about 100 words',
        rub='✍️ Viết email khoảng <b>100 từ</b>, dùng <b>ĐỦ 4 ghi chú</b>. Có lời chào, chia đoạn, có lời kết.',
        qtitle='Nhận ra chức năng của câu', qrub='Mỗi câu dưới đây dùng cho ghi chú nào trong đề?',
        qs=[
            ['<i>At my school we study maths, literature, English and science.</i>', ['explain', 'give details', 'suggest'], 0, 'Giải thích môn học → <b>explain</b>.'],
            ['<i>School starts at 7 a.m. and we don\'t go on Saturdays.</i>', ['give details', 'great!', 'offer to give more info'], 0, 'Chi tiết giờ học → <b>give details</b>.'],
            ['<i>As you love hockey, I think you\'d enjoy our football team.</i>', ['suggest', 'explain', 'great!'], 0, 'Gợi ý môn thể thao → <b>suggest</b>.'],
            ['<i>Just ask me if you want to know anything else!</i>', ['offer to give more info if needed', 'give details', 'suggest'], 0, 'Đề nghị giúp thêm → <b>offer to give more info</b>.'],
        ],
        write=dict(
            min=90,
            task='<p>Read this email from your e-pal Aidan and the notes you have made.</p>'
                 '<div class="ntc">From: Aidan · Subject: School in your country</div>'
                 '<p>Hi (your name),</p><p>I\'m going to spend a year in your country and learn the language. Since I\'ll have to go to school there I\'d like to know what it\'s like to be a student there. <i>(← great!)</i></p>'
                 '<p>Here in Canada I\'m in Year 9 and I study many interesting subjects like English, French, Maths and Social Sciences. Can you tell me about the subjects you study at secondary school? <i>(← explain)</i></p>'
                 '<p>Also, what time does school start and finish in your country? Do you go to school on Saturdays? <i>(← give details)</i></p>'
                 '<p>I\'m also on my school\'s hockey team and I love sports. What kind of sports do you practise at school? Which do you think I would prefer? <i>(← suggest)</i></p>'
                 '<p>Thank you so much for your help. Bye for now!<br>Aidan <i>(← offer to give more info if needed)</i></p>'
                 '<p><b>Write your email to your friend Aidan using all the notes. Write about 100 words.</b></p>',
            check=['Có lời chào <b>Hi Aidan,</b> và lời kết', 'Dùng <b>đủ 5 ghi chú</b>: great – môn học – giờ học / thứ Bảy – gợi ý môn thể thao – đề nghị giúp thêm',
                   'Khoảng <b>100 từ</b>, chia đoạn', 'Dùng present simple đúng (School starts…, We don\'t…)', 'Kiểm tra chính tả, dấu câu'],
            model='<p>Hi Aidan,</p><p>That\'s great news! I\'m so happy you\'re coming to Vietnam.</p>'
                  '<p>At my secondary school we study maths, literature, English, science, history and IT. My favourite subject is English because our teacher is really fun.</p>'
                  '<p>School starts at 7 a.m. and finishes at 4.30 p.m., with a long lunch break. Luckily, we don\'t go to school on Saturdays!</p>'
                  '<p>We play football, badminton and basketball in PE. As you love hockey, I think you\'d prefer football because it\'s fast and you play in a team.</p>'
                  '<p>Let me know if you need any more information. See you soon!<br>Minh</p><p><i>(about 110 words)</i></p>',
        ),
    ),
    dict=dict(
        short='School day', title='Nghe – My school day',
        segs=[
            [['Boy', 'School [[starts]] at seven o\'clock and finishes at half past four.'],
             ['Boy', 'We wear a [[uniform]] every day.']],
            [['Boy', 'We have PE [[twice]] a week. I\'m on the football [[team]].'],
             ['Boy', 'We [[practise]] every Wednesday after school. We never have lessons on [[Saturdays]].']],
        ],
    ),
))

BLOCKS.append(dict(
    days='25-27', title='Review Unit 4–6 + handout', pages='Compact PET Revision trang 72–75 + Handout · Ready for B1 Test 4 Reading Part 5 + Part 6',
    sub='Review grammar U4–6 (F2 / F6 / F9 / F19 / F20 / F22) · Reading Part 5 + Part 6',
    vtopic='review Unit 4–6',
    vocab=[
        ['memory', 'noun', 'the ability to remember things', 'trí nhớ', 'Sleep can improve your memory.', 'Study'],
        ['revise', 'verb', 'to study again before a test', 'ôn tập', 'I need to revise for my exam.', 'Study'],
        ['take notes', 'phrase', 'to write down important information', 'ghi chép', 'Take notes while the teacher is speaking.', 'Study'],
        ['session', 'noun', 'a period of time for an activity', 'buổi, phiên', 'Short study sessions are better.', 'Study'],
        ['find out', 'phrasal verb', 'to discover information', 'tìm ra', 'Scientists have found out something new.', 'Study'],
        ['accommodation', 'noun', 'a place to stay', 'chỗ ở', 'The hotel offers cheap accommodation.', 'Travel'],
        ['guesthouse', 'noun', 'a small hotel', 'nhà khách', 'We stayed in a small guesthouse.', 'Travel'],
        ['unusual', 'adjective', 'different from what is normal', 'khác thường', 'It\'s an unusual place to sleep.', 'Travel'],
        ['shelf', 'noun', 'a flat board for books', 'kệ, giá sách', 'The beds are along rows of shelves.', 'Travel'],
        ['instead of', 'preposition', 'in place of', 'thay vì', 'Instead of rooms, guests sleep among books.', 'Grammar'],
        ['of course', 'phrase', 'certainly', 'tất nhiên', 'There are books in English and, of course, Japanese.', 'Grammar'],
        ['used to be', 'phrase', 'was in the past, but not now', 'từng là', 'This building used to be a hotel.', 'Grammar'],
    ],
    gram=dict(
        name='Review Unit 4–6: present perfect · future forms · used to · verb + to / -ing', short='Review U4–6',
        card='<p>📌 <b>Present perfect</b>: have / has + V3 · for / since · ever / never / just / already / yet (F2)<br>'
             '📌 <b>Future</b>: will / be going to / present continuous / might (F20)<br>'
             '📌 <b>used to + V0</b> (thói quen quá khứ) (F6)<br>'
             '📌 <b>Verb + to V / V-ing</b>: decide to, hope to · enjoy -ing, mind -ing (F9)<br>'
             '📌 <b>-ed / -ing</b> adjectives (F19) · <b>Email</b>: How about + V-ing? Why don\'t we…? (F22)</p>',
        mrub='✅ Ôn theo công thức: 2 / 6 / 8 / 9 / 13 / 19 / 20 / 22 trong tab PET FORMULAS.',
        mcq=[
            ['I ___ this book twice already.', ['read', 'have read', 'am reading'], 1, 'already → <b>have read</b>.'],
            ['We ___ live in a small town, but now we live in Hanoi.', ['use to', 'used to', 'are used to'], 1, '<b>used to</b>.'],
            ['Look at the sky! It ___ snow.', ['is going to', 'will', 'might to'], 0, 'Có căn cứ → <b>is going to</b>.'],
            ['I enjoy ___ to music while I study.', ['listen', 'listening', 'to listen'], 1, 'enjoy + <b>V-ing</b>.'],
            ['The museum tour was really ___.', ['interested', 'interesting', 'interest'], 1, 'Vật → <b>interesting</b>.'],
            ['How about ___ a film tonight?', ['watch', 'watching', 'to watch'], 1, 'How about + <b>V-ing</b>.'],
            ['She decided ___ the guitar.', ['learning', 'to learn', 'learn'], 1, 'decide + <b>to V</b>.'],
            ['I haven\'t seen him ___ last summer.', ['for', 'since', 'ago'], 1, 'Mốc → <b>since</b>.'],
        ],
        gtitle='Review – viết dạng đúng', grub='Viết dạng đúng của từ trong ngoặc.',
        grub_en='Write the correct form of the word.',
        gap=[
            ['I [[have never been|\'ve never been]] to Japan, but I\'d love to go. (never / be)', 'Kinh nghiệm → have never been.'],
            ['When I was young, I [[used to read]] comics every day. (read)', 'used to read.'],
            ['We [[are flying|\'re flying]] to Da Nang next Friday – we have the tickets. (fly)', 'Kế hoạch → are flying.'],
            ['Do you mind [[closing]] the window? (close)', 'mind + V-ing.'],
            ['I was really [[surprised]] by the ending of the film. (surprise)', 'Cảm xúc người → surprised.'],
            ['I hope [[to see]] you soon! (see)', 'hope + to V.'],
        ],
    ),
    read=[
        dict(
            kind='mcq', short='Reading Part 5', tag='Part 5', icon='🧠', title='Ready for B1 · Test 4 · How can you improve your memory? – 6 câu',
            rub='📌 Chọn từ đúng A, B, C hoặc D. Nhìn từ trước và sau chỗ trống: cụm cố định, từ nối, so sánh.',
            text='<h3>How can you improve your memory?</h3>'
                 '<p>Whether it\'s new technology, a foreign language, or an advanced skill, scientists have proved there are four <b>(21)</b> ______ you can improve your memory and learn something faster.</p>'
                 '<p>First of all, if you imagine you are teaching someone <b>(22)</b> ______ the subject you are studying, you can speed up your learning and remember more. Experts also suggest that short, frequent learning sessions are <b>(23)</b> ______ better than longer ones: anything less than 30 minutes is just not enough, but you shouldn\'t study new material for more than an hour <b>(24)</b> ______ the information is too much for the brain to take in.</p>'
                 '<p>Another important discovery is that <b>(25)</b> ______ it\'s faster to take notes on a laptop, using a pen and paper will help you learn better. When students write down what they listen to they can identify important ideas more quickly.</p>'
                 '<p>Finally, a team of researchers have <b>(26)</b> ______ out that getting some sleep in between study sessions can greatly improve your memory and reduce the time you spend revising.</p>',
            qs=[
                ['(21)', ['systems', 'paths', 'ways', 'modes'], 2, 'four <b>ways</b> (that) you can… = bốn cách.'],
                ['(22)', ['else', 'other', 'on', 'what'], 0, 'someone <b>else</b> = người khác.'],
                ['(23)', ['more', 'much', 'many', 'most'], 1, '<b>much</b> + so sánh hơn (much better).'],
                ['(24)', ['when', 'because', 'if', 'as long as'], 1, 'Lý do → <b>because</b>.'],
                ['(25)', ['however', 'despite', 'unless', 'although'], 3, '<b>although</b> + mệnh đề = mặc dù.'],
                ['(26)', ['kept', 'got', 'worked', 'found'], 3, '<b>find out</b> = phát hiện ra → have <b>found</b> out.'],
            ],
        ),
        dict(
            kind='open', short='Reading Part 6', tag='Part 6', icon='🛏️', title='Ready for B1 · Test 4 · Book it! – 6 chỗ trống',
            rub='📌 Viết <b>1 từ</b> cho mỗi chỗ trống: từ nối, cụm cố định, trạng từ, used to, đại từ quan hệ.',
            text='<h3>Book it!</h3>'
                 '<p>It\'s called \'Book &amp; Bed\' and if you are fond of reading you might love spending a night there; however, (27) [[if]] you want to try it you must fly as far as Japan since it is in Tokyo.</p>'
                 '<p>Just like traditional bed and breakfast, this unique book temple offers cheap accommodation, but (28) [[instead]] of checking into traditional rooms, the guests sleep in beds along rows of shelves. There are nearly two thousand books in a wide range of languages, including English and Japanese, of (29) [[course]].</p>'
                 '<p>The \'Book &amp; Bed\' hotel is also very convenient as you (30) [[just|only]] have to cross the road to find restaurants of all kinds. Before turning into a very unusual guesthouse, \'Book &amp; Bed\' (31) [[used]] to be a ryokan, which is a traditional Japanese-style hotel.</p>'
                 '<p>Although the \'Book &amp; Bed\' hotel can\'t compete with 5-star hotels, it is the right choice for tourists that enjoy being in an unusual, interesting place (32) [[where]] they can have a good time and relax.</p>',
            ex='<b>Giải thích:</b> (27) <b>if</b> = nếu · (28) <b>instead</b> of = thay vì · (29) of <b>course</b> = tất nhiên · (30) <b>just</b> have to = chỉ cần · (31) <b>used</b> to be = từng là · (32) a place <b>where</b> = nơi mà.',
        ),
    ],
    dict=dict(
        short='Study tips', title='Nghe – How to revise',
        segs=[
            [['Teacher', 'Short study [[sessions]] are better than long ones.'],
             ['Teacher', 'Try to [[take]] notes with a pen and paper.']],
            [['Teacher', 'Scientists have [[found]] out that sleep improves your [[memory]].'],
             ['Teacher', 'So don\'t stay up all night before an exam. Get some [[sleep]] instead!']],
        ],
    ),
))


# Trộn vị trí đáp án của phần chuẩn bị ý tưởng (Writing) để đáp án đúng không luôn ở cùng một chữ cái
def _mix(blocks):
    import random
    for b in blocks:
        rs = b['read'] if isinstance(b['read'], list) else [b['read']]
        for r in rs:
            if r.get('kind') != 'write':
                continue
            for q in r['qs']:
                rnd = random.Random('mix' + b['days'] + q[0])
                opts = list(q[1]); right = opts[q[2]]
                rnd.shuffle(opts)
                q[1] = opts; q[2] = opts.index(right)


_mix(BLOCKS)
