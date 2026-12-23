# PET C – Compact Preliminary for Schools (2nd ed.) Unit 7–8 + handout · Ready for B1 Preliminary for Schools (Test 5–6)
# Lesson plan: PET C - LESSON PLAN (COMPACT) (tab PET C1: Day 1–14, PET C2: Day 15–30)
# vocab row: [word, part of speech, English definition, nghĩa tiếng Việt, example, tag]

BLOCKS = []

T5P2 = ['A The Classic Quartet', 'B The Snake', 'C Sounds Unfamiliar', 'D The Last Stand', 'E Under The Stars', 'F A Country Lady', 'G Graham Does It!', 'H The Human Touch']
T5P4 = ['A Of course, you need to make sure that you use the staycation in an active way.', 'B Thirdly, you don\'t have to spend much time or money.',
        'C Well, there are several reasons why it is a good idea.', 'D Secondly, staycations can be very cheap.',
        'E A staycation is a holiday where you stay in your own house.', 'F If you end up doing that, you won\'t feel like you\'ve had a holiday at all!',
        'G There are some disadvantages too, of course.', 'H We tend to think \'I can go there any time\', but then we never do!']
T6P2 = ['A Miniatures', 'B Rock me up!', 'C Know your pet', 'D DIY The Builder Training Centre', 'E The Good Boy Dog Training Academy', 'F The Music Factory', 'G World of Guitar', 'H Music Land']

# ============================================================ PET C1 · UNIT 7
BLOCKS.append(dict(
    days='1-2', title='Unit 7 – In the wild', pages='Compact PET Unit 7 SB trang 54–56 · Ready for B1 Test 5 Reading Part 2',
    sub='Animals & the natural world · Past perfect (F2 – mở rộng PET C) · Reading Part 2',
    vtopic='animals & the natural world',
    vocab=[
        ['wildlife', 'noun', 'animals and plants that live in nature', 'động vật hoang dã', 'We must protect the wildlife in our forests.', 'Nature'],
        ['species', 'noun', 'a group of animals or plants of the same type', 'loài', 'There are thousands of species of insect.', 'Nature'],
        ['rare', 'adjective', 'not common, difficult to find', 'hiếm', 'The snow leopard is a rare animal.', 'Nature'],
        ['endangered', 'adjective', 'in danger of disappearing for ever', 'có nguy cơ tuyệt chủng', 'Tigers are an endangered species.', 'Nature'],
        ['protect', 'verb', 'to keep something safe', 'bảo vệ', 'The park protects elephants from hunters.', 'Nature'],
        ['hunt', 'verb', 'to chase and kill animals for food', 'săn', 'Lions hunt in groups.', 'Animals'],
        ['fur', 'noun', 'the thick soft hair on an animal', 'bộ lông (thú)', 'Polar bears have thick white fur.', 'Animals'],
        ['wings', 'noun', 'the parts of a bird or bat used to fly', 'cánh', 'Bats have wings but they aren\'t birds.', 'Animals'],
        ['cruel', 'adjective', 'causing pain to people or animals', 'tàn nhẫn', 'It\'s cruel to keep big animals in small cages.', 'Nature'],
        ['zookeeper', 'noun', 'a person who looks after animals in a zoo', 'người chăm sóc thú ở sở thú', 'The zookeeper feeds the penguins at 3 p.m.', 'Animals'],
        ['by the time', 'phrase', 'before or when something happened', 'vào lúc mà', 'By the time we arrived, the show had started.', 'Past perfect'],
        ['already', 'adverb', 'before a certain time', 'đã … rồi', 'The tiger had already escaped when they came.', 'Past perfect'],
    ],
    gram=dict(
        name='Past perfect – mở rộng PET C (F2)', short='Past perfect (F2)',
        card='<p>📌 <b>had + V3</b>: hành động xảy ra <b>TRƯỚC</b> một hành động khác trong quá khứ.<br>'
             'When I arrived, the film <b>had</b> already <b>started</b>. (phim bắt đầu trước → had started; tôi đến sau → arrived)</p>'
             '<p>📌 Hay đi với: <b>when, before, after, by the time, already, never … until, just</b><br>'
             '📌 It was the first time I <b>had seen</b> a whale. · I <b>had never seen</b> a snake until I visited Australia.</p>'
             '<p>📌 Phủ định: <b>hadn\'t + V3</b> · Câu hỏi: <b>Had</b> you…?</p>',
        mrub='✅ Xác định việc nào xảy ra TRƯỚC → <b>had + V3</b>; việc xảy ra SAU → <b>past simple</b>.',
        mcq=[
            ['When we got to the zoo, the penguin show ___ .', ['finished', 'had finished', 'has finished'], 1, 'Show kết thúc trước khi đến → <b>had finished</b>.'],
            ['I ___ a whale until I went to Iceland.', ['never saw', 'had never seen', 'have never seen'], 1, 'never … until (quá khứ) → <b>had never seen</b>.'],
            ['After the zookeeper ___ the cage, the tiger escaped.', ['had opened', 'has opened', 'opens'], 0, 'Mở lồng trước → <b>had opened</b>.'],
            ['By the time the firefighters arrived, the fire ___ the forest.', ['destroyed', 'had destroyed', 'was destroying'], 1, 'by the time → <b>had destroyed</b>.'],
            ['It was the first time I ___ a real elephant.', ['saw', 'had seen', 'see'], 1, 'It was the first time + <b>had + V3</b>.'],
            ['She was tired because she ___ all day.', ['had walked', 'has walked', 'walks'], 0, 'Lý do xảy ra trước → <b>had walked</b>.'],
            ['Tigers are an ___ species. There are very few left.', ['endangered', 'cruel', 'wild'], 0, 'Có nguy cơ tuyệt chủng → <b>endangered</b>.'],
            ['Lions ___ zebras and other animals.', ['protect', 'hunt', 'feed'], 1, 'Săn mồi → <b>hunt</b>.'],
        ],
        gtitle='Past simple hay past perfect?', grub='Viết dạng đúng của động từ trong ngoặc.',
        grub_en='Write the past simple or past perfect.',
        gap=[
            ['The zookeeper discovered the tiger [[had escaped]] at lunchtime. (escape)', 'Trốn trước khi phát hiện → had escaped.'],
            ['Before I came to this school, I [[had not studied|hadn\'t studied]] English. (not study)', 'Trước khi đến trường → hadn\'t studied.'],
            ['I had never seen a snake in the wild until I [[visited]] Australia. (visit)', 'Việc sau → visited.'],
            ['When we arrived, the monkeys [[had already eaten]] their lunch. (already / eat)', 'had already eaten.'],
            ['We [[went]] to the safari park last summer. (go)', 'last summer → went.'],
            ['They were happy because they [[had seen]] a rare bird. (see)', 'Lý do (xảy ra trước) → had seen.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 2 (Ready for B1)', tag='Part 2', icon='🎭', title='Ready for B1 · Test 5 · An evening at the theatre – 5 câu',
        rub='📌 Gạch chân <b>tất cả</b> những điều mỗi người cần (thể loại, thời gian, giá vé…). Chọn chương trình đáp ứng <b>ĐỦ</b> các yêu cầu.',
        text='<p><b>The people below all want to spend the evening at the theatre in London. Decide which theatre visit would be the most suitable for each person.</b></p>'
             '<h3>Events Program</h3>'
             '<p><b>A The Classic Quartet</b> – An evening of classical music from the seventeenth century to the present day, with four of Britain\'s most promising performers. Mozart and Beethoven are sure to be among the selections for tonight\'s concert, as well as some more modern pieces. Tickets: £5–10 on the door.</p>'
             '<p><b>B The Snake</b> – A wonderful new comedy from the director Bob Manley, who never misses the chance to give us a good laugh. There isn\'t much surprising about this play – the story is familiar, but the ridiculous characters are certain to make you laugh out loud. If you like a good, old-fashioned funny play, you won\'t be disappointed.</p>'
             '<p><b>C Sounds Unfamiliar</b> – Come and listen to what England\'s got to offer! In this show the past meets the present day, with works from England\'s great composers played in today\'s popular styles. This show is sure to be different to anything you\'ve heard before! Be prepared to pay a little more as tickets are not cheap, but worth it for this unforgettable experience.</p>'
             '<p><b>D The Last Stand</b> – You will need to be wide awake to follow this modern drama, as the story takes many different turns. The music also adds to the excitement. We recommend this play to anyone, from experienced theatre-goer to those people who have never seen a play before. There\'s a good range of ticket prices on offer too.</p>'
             '<p><b>E Under The Stars</b> – This is the tenth year for this incredible show. The songs are well-known, the story is too, but that makes the whole night even more fun. Watch out for the spectacular light show in the final act! An American classic which has become a part of the London scene. Afternoon and evening performances.</p>'
             '<p><b>F A Country Lady</b> – Get to know a little bit of English theatre history with this classic play. It\'s perhaps best known for its wonderful use of language. The traditional costumes and set are brilliant and take the audience back into the past. Performances every evening, and Wednesday and Saturday afternoons.</p>'
             '<p><b>G Graham Does It!</b> – Just when you thought life was dull and boring, here comes Graham Ache, possibly England\'s funniest comic right now! He\'ll make your body hurt with laughter. Be warned – there\'s no hiding in this show! The audience is often asked to take part!</p>'
             '<p><b>H The Human Touch</b> – This play might seem a little strange at first, but the story with its amazing lighting and special effects will keep you watching until the end. There are some very funny moments, but this serious play will stay in your mind for a long time after the show has ended. It\'s on afternoons and evenings, and the theatre offers great souvenirs.</p>',
        qs=[
            ['<b>Joshua</b> plays the violin and is very keen on modern music. He enjoys listening to new music mixed with classical works. He wants to try something typically English while he is staying in London, and he doesn\'t mind if he has to pay a bit more for a ticket. The important thing for him is to have a new experience.', T5P2, 2,
             'C: nhạc cổ điển Anh chơi theo phong cách hiện đại, vé đắt nhưng là trải nghiệm khó quên.'],
            ['<b>Susimi</b> is interested in improving her language skills and her knowledge of English literature. She is often busy doing her homework during the evenings but is free at the weekends in the day. She likes most kinds of theatre, but she finds it difficult to follow shows that are very modern and different.', T5P2, 5,
             'F: vở kịch cổ điển nổi tiếng về ngôn ngữ, có suất chiều thứ Bảy.'],
            ['<b>Karl</b> wants to see something that will make him laugh. He doesn\'t like traditional theatre because he can\'t understand the jokes. He isn\'t shy so he\'d even quite like to be asked to get up on stage and to get involved.', T5P2, 6,
             'G: diễn viên hài, khán giả thường được mời tham gia. B là hài kiểu cũ (old-fashioned) → không hợp.'],
            ['<b>Jean</b> is visiting London for a few days. She wants to find a show which will interest her and keep her attention. She isn\'t really interested in musical shows, but the story and visual aspect of a show are very important in her opinion.', T5P2, 7,
             'H: câu chuyện + ánh sáng, hiệu ứng đặc biệt giữ bạn xem đến cuối; không phải nhạc kịch.'],
            ['<b>Tina</b> doesn\'t really know very much about the theatre. She usually prefers to see films or go to concerts. She\'s quite adventurous, though, so she would be happy to try anything which is exciting, but not too expensive.', T5P2, 3,
             'D: hợp cả người chưa từng xem kịch, gay cấn, nhiều mức giá vé.'],
        ],
    ),
    dict=dict(
        short='At the zoo', title='Nghe – A trip to the zoo',
        segs=[
            [['Girl', 'When we got to the zoo, the penguin show had already [[finished]].'],
             ['Boy', 'Oh no! What did you see then?']],
            [['Girl', 'We saw a [[rare]] white tiger. I had never seen one [[before]].'],
             ['Boy', 'Tigers are an [[endangered]] species, aren\'t they?'],
             ['Girl', 'Yes. The [[zookeeper]] said the zoo helps to [[protect]] them.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='3-4', title='Unit 7 – Reported speech', pages='Compact PET Unit 7 SB trang 57 · Ready for B1 Test 5 Reading Part 6',
    sub='Reported speech: statements, questions, commands (F23 – PET C) · Reading Part 6',
    vtopic='reporting & money',
    vocab=[
        ['say – said', 'verb', 'to tell someone something (no person after it)', 'nói', 'She said she was having a great time.', 'Reporting'],
        ['tell – told', 'verb', 'to say something to a person (person after it)', 'bảo, kể', 'My mum told me not to get lost.', 'Reporting'],
        ['ask – asked', 'verb', 'to say a question', 'hỏi', 'He asked me whether I liked whales.', 'Reporting'],
        ['whether / if', 'conjunction', 'used in reported yes/no questions', 'liệu … có … không', 'She asked if I had been to Antarctica.', 'Reporting'],
        ['pocket money', 'noun', 'money parents give children every week', 'tiền tiêu vặt', 'I get pocket money every Saturday.', 'Money'],
        ['earn', 'verb', 'to get money by working', 'kiếm (tiền)', 'You have to work hard to earn money.', 'Money'],
        ['save', 'verb', 'to keep money to use later', 'tiết kiệm', 'I\'m saving for a new bike.', 'Money'],
        ['spend', 'verb', 'to use money to buy things', 'tiêu (tiền)', 'Don\'t spend all your money on sweets.', 'Money'],
        ['household chores', 'noun', 'jobs you do at home', 'việc nhà', 'I do a few household chores every day.', 'Money'],
        ['appreciate', 'verb', 'to understand how good or important something is', 'trân trọng', 'Some teenagers don\'t appreciate the value of money.', 'Money'],
        ['manage', 'verb', 'to control or organise something', 'quản lý', 'We can learn to manage money by ourselves.', 'Money'],
        ['wisely', 'adverb', 'in a sensible way', 'một cách khôn ngoan', 'Pocket money teaches us to spend wisely.', 'Money'],
    ],
    gram=dict(
        name='Reported speech – câu tường thuật (F23 – PET C)', short='Reported speech (F23)',
        card='<p>📌 Lùi thì: am/is → <b>was</b> · are → <b>were</b> · V(s) → <b>V2</b> · will → <b>would</b> · can → <b>could</b> · have done / did → <b>had done</b></p>'
             '<p>📌 Câu kể: She <b>said (that)</b> she <b>was</b> tired. · She <b>told me (that)</b>…<br>'
             '📌 Câu hỏi Yes/No: He <b>asked (me) if / whether</b> I <b>had</b> a pet. (không đảo trợ động từ)<br>'
             '📌 Câu hỏi Wh-: She asked me <b>where I lived</b>.<br>'
             '📌 Mệnh lệnh: She told me <b>to</b> go. · She told me <b>not to</b> go.</p>'
             '<p>📌 Đổi: I → he/she · my → his/her · today → that day · tomorrow → the next day · here → there</p>',
        mrub='✅ <b>said</b> + (that) · <b>told</b> + người · <b>asked</b> + if / wh- · mệnh lệnh → <b>(not) to V</b>.',
        mcq=[
            ['"I\'m having a great time." → She said she ___ a great time.', ['is having', 'was having', 'has'], 1, 'am having → <b>was having</b>.'],
            ['"I will help you." → He said he ___ help me.', ['will', 'would', 'can'], 1, 'will → <b>would</b>.'],
            ['"Don\'t go to Antarctica!" → She told me ___ to Antarctica.', ['don\'t go', 'not to go', 'to not going'], 1, 'Mệnh lệnh phủ định → <b>not to go</b>.'],
            ['"Have you had a great time?" → She asked me ___ I\'d had a great time.', ['that', 'whether', 'what'], 1, 'Yes/No → <b>whether / if</b>.'],
            ['"Where do you live?" → He asked me where ___.', ['do I live', 'I lived', 'did I live'], 1, 'Không đảo → <b>I lived</b>.'],
            ['My teacher ___ us to bring our dictionaries.', ['said', 'told', 'asked if'], 1, '<b>told</b> + người + to V.'],
            ['She ___ that she was saving for a new phone.', ['said', 'told', 'asked'], 0, '<b>said</b> (that) + mệnh đề.'],
            ['"I can swim." → Tom said he ___ swim.', ['can', 'could', 'could to'], 1, 'can → <b>could</b>.'],
        ],
        gtitle='Viết câu tường thuật', grub='Điền <b>1 từ</b> vào mỗi chỗ trống.',
        grub_en='Write ONE word in each gap.',
        gap=[
            ['"I\'m tired." → Lan said she [[was]] tired.', 'am → was.'],
            ['"Do you like whales?" → He asked me [[whether|if]] I liked whales.', 'Yes/No → whether / if.'],
            ['"Don\'t get lost in the snow!" → My mum told me [[not]] to get lost in the snow.', 'not to.'],
            ['The doctor said [[it]] was important to eat well while camping.', 'said it was important…'],
            ['"I will call you." → She said she [[would]] call me.', 'will → would.'],
            ['"Close the window, please." → The teacher told me [[to]] close the window.', 'told + O + to V.'],
        ],
    ),
    read=dict(
        kind='open', short='Reading Part 6 (Ready for B1)', tag='Part 6', icon='💰', title='Ready for B1 · Test 5 · Teenagers and money – 6 chỗ trống',
        rub='📌 Viết <b>1 từ</b> cho mỗi chỗ trống: đại từ quan hệ, cụm cố định, đại từ tân ngữ, cụm động từ, giới từ.',
        text='<h3>Teenagers and Money</h3>'
             '<p>Most teenagers like me (27) [[who|that]] get pocket money from their parents understand the importance of money. (28) [[On]] the other hand, many teenagers whose parents pay for everything and give (29) [[them]] money whenever they want, do not appreciate its value.</p>'
             '<p>Lots of parents expect their children to do a few household chores, like loading and unloading the dishwasher, (30) [[making]] the bed or cutting the grass in order to get their pocket money.</p>'
             '<p>It is important that the (31) [[whole]] family understands that you have to work hard to earn money. This encourages us to spend it wisely and to save.</p>'
             '<p>With pocket money we can learn to manage money (32) [[by]] ourselves, which is an extremely important and useful skill for our future.</p>',
        ex='<b>Giải thích:</b> (27) teenagers <b>who</b> get… (đại từ quan hệ chỉ người) · (28) <b>On</b> the other hand = mặt khác · (29) give <b>them</b> money · (30) <b>making</b> the bed (song song với loading, cutting) · (31) the <b>whole</b> family = cả gia đình · (32) <b>by</b> ourselves = tự mình.',
    ),
    dict=dict(
        short='Pocket money', title='Nghe – What did Mum say?',
        segs=[
            [['Boy', 'Mum [[said]] she would give me more pocket money.'],
             ['Girl', 'Really? What did she ask you to do?']],
            [['Boy', 'She [[told]] me to do more household [[chores]].'],
             ['Boy', 'She also asked me [[whether]] I was saving any money.'],
             ['Girl', 'And are you?'], ['Boy', 'Yes! I\'m [[saving]] for a new bike.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='5-6', title='Unit 7 – Weather, landscapes & stories', pages='Compact PET Unit 7 SB trang 58–61 + Revision trang 76 · Ready for B1 Test 5 Writing Part 2 (story)',
    sub='The passive: present & past (F3 – mở rộng PET C) · weather & landscapes · Speaking Part 2 · Writing Part 2 story',
    vtopic='weather & landscapes',
    vocab=[
        ['freezing', 'adjective', 'extremely cold', 'lạnh cóng', 'It was freezing on the mountain.', 'Weather'],
        ['frozen', 'adjective', 'turned into ice', 'đóng băng', 'The lake was frozen in winter.', 'Weather'],
        ['humid', 'adjective', 'hot and wet (air)', 'nồm, ẩm', 'Summer in Hanoi is hot and humid.', 'Weather'],
        ['calm', 'adjective', '(sea) without big waves; peaceful', 'lặng, êm', 'The sea was calm in the morning.', 'Weather'],
        ['storm', 'noun', 'very bad weather with strong wind and rain', 'cơn bão', 'The storm lasted all night.', 'Weather'],
        ['lightning', 'noun', 'a bright flash of light in the sky in a storm', 'tia chớp', 'The tree was hit by lightning.', 'Weather'],
        ['flood', 'noun', 'a lot of water that covers land', 'lũ lụt', 'The village was damaged by floods.', 'Weather'],
        ['waterfall', 'noun', 'water falling from a high place', 'thác nước', 'We swam under a beautiful waterfall.', 'Landscape'],
        ['jungle', 'noun', 'a thick tropical forest', 'rừng rậm', 'Monkeys live in the jungle.', 'Landscape'],
        ['desert', 'noun', 'a large hot, dry area with sand', 'sa mạc', 'Camels can live in the desert.', 'Landscape'],
        ['soaked', 'adjective', 'completely wet', 'ướt sũng', 'We were soaked when we got home.', 'Story'],
        ['shelter', 'noun', 'a place that protects you from bad weather', 'chỗ trú', 'We found shelter in an old barn.', 'Story'],
    ],
    gram=dict(
        name='The passive: present & past (F3 – mở rộng PET C)', short='Passive (F3)',
        card='<p>📌 <b>be + V3</b> (+ by …): nhấn mạnh việc / đối tượng chịu tác động.<br>'
             'Present: The animals <b>are taken</b> to the river every day.<br>'
             'Past: The boat <b>was left</b> in the ice. · The trees <b>were damaged</b> by the storm.</p>'
             '<p>📌 Speaking Part 2: <i>I think this photo <b>was taken</b> in winter because… · Their clothes <b>are</b> probably <b>made</b> of wool.</i><br>'
             '📌 Đoán: <i>It <b>must</b> be very cold. · They\'re <b>probably</b>… · I\'m not <b>sure</b>, but… · It looks <b>like</b>…</i></p>',
        mrub='✅ Chủ ngữ không tự làm hành động → <b>bị động</b>; chia <b>be</b> theo thì của câu.',
        mcq=[
            ['The boat ___ in the ice because they couldn\'t get it out.', ['left', 'was left', 'is leaving'], 1, 'Bị động quá khứ → <b>was left</b>.'],
            ['I think this photo ___ in winter.', ['took', 'was taken', 'is taking'], 1, '<b>was taken</b>.'],
            ['The animals ___ to the river every day.', ['take', 'are taken', 'were take'], 1, 'Bị động hiện tại → <b>are taken</b>.'],
            ['Their clothes ___ probably made of wool.', ['are', 'were', 'is'], 0, '<b>are</b> made of (hiện tại, số nhiều).'],
            ['Many houses ___ by the flood last year.', ['destroyed', 'were destroyed', 'are destroyed'], 1, 'last year → <b>were destroyed</b>.'],
            ['They\'re wearing coats, so it ___ be cold.', ['must', 'can\'t', 'mustn\'t'], 0, 'Suy luận chắc chắn → <b>must</b>.'],
            ['We were completely ___ after walking in the rain.', ['soaked', 'humid', 'frozen'], 0, 'Ướt sũng → <b>soaked</b>.'],
            ['The tree was hit ___ lightning.', ['with', 'by', 'from'], 1, 'Tác nhân → <b>by</b>.'],
        ],
        gtitle='Viết câu bị động', grub='Viết dạng bị động của động từ trong ngoặc.',
        grub_en='Write the passive form.',
        gap=[
            ['English [[is spoken]] all over the world. (speak)', 'Hiện tại → is spoken.'],
            ['The bridge [[was built]] in 1990. (build)', 'Quá khứ → was built.'],
            ['These photos [[were taken]] by my dad on holiday. (take)', 'Quá khứ số nhiều → were taken.'],
            ['The penguins [[are fed]] twice a day. (feed)', 'Hiện tại số nhiều → are fed.'],
            ['Our school trip [[was cancelled]] because of the storm. (cancel)', 'was cancelled.'],
            ['Rubbish [[is collected]] every Monday. (collect)', 'is collected.'],
        ],
    ),
    read=dict(
        kind='write', short='Writing Part 2 – Story (Ready for B1)', tag='Part 2', icon='🌧️', title='Ready for B1 · Test 5 · Story: the wind was strong – about 100 words',
        rub='✍️ Viết câu chuyện khoảng <b>100 từ</b>, bắt đầu bằng câu cho sẵn. Dùng thì quá khứ (cả past perfect), từ vựng thời tiết, từ nối thời gian.',
        qtitle='Chuẩn bị ý tưởng', qrub='Chọn câu phù hợp nhất cho từng phần của câu chuyện.',
        qs=[
            ['Câu nào tiếp nối câu mở đầu hay nhất?', ['I was at home.', 'My friend and I were walking home from the beach when the storm started.', 'Weather is bad.'], 1, 'Past continuous tả bối cảnh + nhân vật.'],
            ['Câu nào dùng <b>past perfect</b> đúng?', ['We realised we had forgotten our umbrellas.', 'We had realise we forget umbrellas.', 'We have forgotten umbrellas yesterday.'], 0, 'Quên trước khi nhận ra → <b>had forgotten</b>.'],
            ['Câu nào tạo <b>cao trào</b>?', ['Suddenly, a huge tree fell across the road in front of us!', 'The tree was green.', 'We liked trees.'], 0, 'Suddenly + sự việc bất ngờ.'],
            ['Câu nào là <b>kết thúc</b> tốt?', ['When we finally got home, we were soaked but very relieved.', 'Finish.', 'It was a story.'], 0, 'Kết thúc + cảm xúc.'],
        ],
        write=dict(
            min=90,
            task='<p>Your class is collecting stories in English for a book that will be sold locally.</p>'
                 '<p>Your story must begin with this sentence:</p>'
                 '<div class="ntc">The wind was strong and the rain was terrible.</div>'
                 '<p><b>Write your story in about 100 words.</b></p>',
            check=['Bắt đầu <b>đúng câu cho sẵn</b>', 'Có bối cảnh, sự việc bất ngờ và kết thúc rõ ràng', 'Có ít nhất 1 câu <b>past perfect</b> (had + V3)',
                   'Từ vựng thời tiết: storm, lightning, soaked, freezing, shelter…', 'Khoảng <b>100 từ</b>, kiểm tra chính tả'],
            model='<p>The wind was strong and the rain was terrible. My cousin Nam and I were cycling home from the beach when the storm started. We realised we had left our raincoats at the café.</p>'
                  '<p>Suddenly, there was a flash of lightning and a huge tree fell across the road in front of us! We were so frightened that we jumped off our bikes. Luckily, we saw an old barn nearby and we ran inside to find shelter.</p>'
                  '<p>An hour later, the storm stopped. When we finally got home, we were soaked and freezing, but very relieved to be safe.</p><p><i>(about 110 words)</i></p>',
        ),
    ),
    dict=dict(
        short='Speaking Part 2', title='Nghe – Describing a photo (ice)',
        segs=[
            [['Student', 'I think this photo was [[taken]] in winter because everything is [[frozen]].'],
             ['Student', 'There is a ship in the ice. It [[must]] be very cold.']],
            [['Student', 'The people are [[probably]] scientists. Their clothes look really warm.'],
             ['Student', 'The sky is [[clear]] and the sea is completely [[calm]].']],
        ],
    ),
))

# ============================================================ PET C1 · UNIT 8
BLOCKS.append(dict(
    days='7-8', title='Unit 8 – We\'re off!', pages='Compact PET Unit 8 SB trang 62–63 · Ready for B1 Test 5 Reading Part 3',
    sub='Travel & transport · prefer / would rather (PET C) · Reading Part 3',
    vtopic='travel & transport',
    vocab=[
        ['boarding pass', 'noun', 'a card you need to get on a plane', 'thẻ lên máy bay', 'Show your boarding pass at the gate.', 'Plane'],
        ['check in', 'phrasal verb', 'to show your ticket and give your bags at the airport', 'làm thủ tục', 'We checked in two hours before the flight.', 'Plane'],
        ['take off', 'phrasal verb', '(plane) to leave the ground', 'cất cánh', 'The plane took off at 6 a.m.', 'Plane'],
        ['security', 'noun', 'the place where bags and people are checked', 'khu kiểm tra an ninh', 'There was a long queue at security.', 'Plane'],
        ['platform', 'noun', 'the place where you get on a train', 'sân ga', 'The train leaves from platform 4.', 'Train'],
        ['harbour', 'noun', 'an area of water where ships stay', 'bến cảng', 'The ship left the harbour at noon.', 'Ship'],
        ['rough', 'adjective', '(sea) with big waves', '(biển) động', 'The sea was rough and I felt sick.', 'Ship'],
        ['traffic jam', 'noun', 'a long line of cars that can\'t move', 'kẹt xe', 'We were stuck in a traffic jam for an hour.', 'Car'],
        ['seatbelt', 'noun', 'a belt that keeps you in your seat', 'dây an toàn', 'Always wear your seatbelt.', 'Car'],
        ['cottage', 'noun', 'a small house in the countryside', 'nhà tranh, nhà nhỏ ở quê', 'My grandmother has a cottage in the hills.', 'Reading'],
        ['disturb', 'verb', 'to interrupt someone', 'làm phiền', 'Nobody can disturb me there.', 'Reading'],
        ['would rather', 'phrase', 'would prefer to', 'thích … hơn', 'I\'d rather travel by train than by plane.', 'Prefer'],
    ],
    gram=dict(
        name='prefer / would prefer / would rather (PET C)', short='Prefer / would rather',
        card='<p>📌 <b>prefer + N / V-ing + to + N / V-ing</b> (sở thích chung): I <b>prefer</b> trains <b>to</b> planes. · I prefer walk<b>ing to</b> cycl<b>ing</b>.<br>'
             '📌 <b>would prefer + to V</b> (lúc này): I<b>\'d prefer to</b> stay at home tonight.<br>'
             '📌 <b>would rather + V0 + than + V0</b>: I<b>\'d rather</b> go by train <b>than</b> fly.<br>'
             '📌 Phủ định: I\'d rather <b>not</b> go.</p>'
             '<p>📌 Speaking Part 4: <i>I prefer… because… · I\'d rather… than… · It depends.</i></p>',
        mrub='✅ <b>prefer … to …</b> · <b>would rather … than …</b> (V0) · <b>would prefer to V</b>.',
        mcq=[
            ['I prefer trains ___ planes.', ['than', 'to', 'from'], 1, 'prefer A <b>to</b> B.'],
            ['I\'d rather ___ by car than by bus.', ['go', 'going', 'to go'], 0, 'would rather + <b>V0</b>.'],
            ['I\'d prefer ___ at home tonight.', ['stay', 'staying', 'to stay'], 2, 'would prefer + <b>to V</b>.'],
            ['She prefers ___ to flying.', ['sail', 'sailing', 'to sail'], 1, 'prefer + <b>V-ing</b>.'],
            ['I\'d rather walk ___ take a taxi.', ['to', 'than', 'that'], 1, 'would rather … <b>than</b>.'],
            ['Show your ___ at the gate.', ['seatbelt', 'boarding pass', 'platform'], 1, '<b>boarding pass</b>.'],
            ['The sea was very ___, so I felt sick on the ship.', ['calm', 'rough', 'crowded'], 1, 'Biển động → <b>rough</b>.'],
            ['We were stuck in a traffic ___ for two hours.', ['jam', 'light', 'queue'], 0, '<b>traffic jam</b>.'],
        ],
        gtitle='Prefer / would rather', grub='Điền <b>1 từ</b> vào mỗi chỗ trống.',
        grub_en='Write ONE word in each gap.',
        gap=[
            ['I prefer travelling by train [[to]] travelling by bus.', 'prefer … to …'],
            ['I\'d [[rather]] stay in a cottage than a big hotel.', 'would rather.'],
            ['She\'d prefer [[to]] sit by the window.', 'would prefer to V.'],
            ['We\'d rather [[not]] fly because it\'s expensive.', 'would rather not.'],
            ['I\'d rather cycle [[than]] walk.', 'than.'],
            ['We checked [[in]] two hours before the flight.', 'check in.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 3 (Ready for B1)', tag='Part 3', icon='🏡', title='Ready for B1 · Test 5 · A place in the country – 5 câu',
        rub='📌 Đọc câu hỏi trước, gạch chân từ khóa. Câu 1 và câu cuối hỏi về <b>mục đích / con người</b> của người viết → đọc lại cả bài.',
        text='<h3>A Place in the Country <small>Young writer Adam Spears tells us about his favourite place to write</small></h3>'
             '<p>I think everyone would like to have their own special place in the country, where no one can disturb them, and where they can do whatever they like, any time of day. I\'m lucky, because I\'ve found my own little private spot. Even though it\'s not mine – it\'s my grandmother\'s cottage – I\'m sure I\'ll enjoy it for years.</p>'
             '<p>It\'s probably because I live in London with my large, noisy family that I love being in the country so much. Being an author means having to find ideas and plan the books I\'m going to write. For me, this requires space, time and calm. I\'m not shy or unfriendly, but sometimes I need to have some time on my own so that I can think and do my most important work. Instead, in the hidden little cottage, I can sit at my desk and think for hours, without a single interruption, apart from my grandmother sometimes offering me some of her lovely homemade cake!</p>'
             '<p>In the afternoons I go for long walks in the hills which are all around the cottage, enjoying the fresh air. The weather here can be as wet or cold as anywhere in Britain, but it doesn\'t bother me being out in the cold. I can be sure of being alone with my thoughts, and, anyway all I need is a good, thick coat and a hot cup of tea as soon as I get inside again.</p>'
             '<p>I do a lot of my best thinking outdoors. It must be the wind and the soft colours of the countryside. If I\'m having difficulty thinking of a new story an afternoon spent in the woods and hills usually helps me to find a new idea.</p>'
             '<p>Once I\'ve planned a book, I go back to the city and finish it among my family and friends. Writing a book is easy to me – it\'s the original idea and the planning that takes an effort. I suppose you\'re wondering where my hidden cottage is? Well, you can be certain I\'ll never tell you: it\'s too important for me to share with anyone!</p>',
        qs=[
            ['11. What is the writer\'s main purpose in writing the text?', ['To explain why he is a writer.', 'To explain his ideas about writing.', 'To tell us where his cottage is.', 'To tell us why he likes to be in the country.'], 3, 'Cả bài nói lý do anh thích ở vùng quê (special place in the country).'],
            ['12. From the text, the reader understands that the writer is', ['very private and not very sociable.', 'a strong believer in the environment.', 'a writer who tries to produce good work.', 'more interested in the country than writing.'], 2, 'Cần không gian yên tĩnh để <i>do my most important work</i> → cố tạo tác phẩm tốt. A sai: “I\'m not shy or unfriendly”.'],
            ['13. The writer believes that', ['the cold weather is the same in all parts of Britain.', 'being outside can help him think.', 'people shouldn\'t be afraid of cold weather.', 'he can\'t work well indoors.'], 1, '<i>I do a lot of my best thinking outdoors.</i>'],
            ['14. Why doesn\'t the writer tell us where his cottage is?', ['The owner doesn\'t want people to know.', 'The writer wants it to remain a secret.', 'The writer\'s family want to share it with him.', 'The writer is worried about noise and pollution.'], 1, '<i>it\'s too important for me to share with anyone</i> → giữ bí mật.'],
            ['15. Which of the following best describes the writer?', ['A young writer who hates the city.', 'A lonely writer who wants to protect the countryside.', 'A writer who finds it easier to think among trees than people.', 'A hard-working writer who finds city life difficult.'], 2, 'Nghĩ ý tưởng ở rừng đồi, rồi về thành phố viết cùng gia đình → C. A sai vì anh không ghét thành phố.'],
        ],
    ),
    dict=dict(
        short='At the airport', title='Nghe – At the airport',
        segs=[
            [['Dad', 'We need to [[check]] in two hours before the flight.'],
             ['Girl', 'Have you got our [[boarding]] passes?']],
            [['Dad', 'Yes. Now let\'s go through [[security]].'],
             ['Girl', 'I\'d [[rather]] travel by train than by plane. I [[prefer]] looking out of the window!'],
             ['Dad', 'You can look out of the window when the plane takes [[off]]!']],
        ],
    ),
))

BLOCKS.append(dict(
    days='9-10', title='Unit 8 – Conditionals', pages='Compact PET Unit 8 SB trang 64–65 · Ready for B1 Test 5 Reading Part 4',
    sub='First & second conditional (F21 – mở rộng PET C) · holidays · Reading Part 4',
    vtopic='holidays & staycations',
    vocab=[
        ['destination', 'noun', 'the place you are travelling to', 'điểm đến', 'Da Nang is a popular holiday destination.', 'Holiday'],
        ['sightseeing', 'noun', 'visiting famous places as a tourist', 'tham quan', 'We went sightseeing in the old town.', 'Holiday'],
        ['tourist attraction', 'noun', 'a place tourists like to visit', 'điểm thu hút khách du lịch', 'The bridge is a famous tourist attraction.', 'Holiday'],
        ['abroad', 'adverb', 'in or to another country', 'ở / ra nước ngoài', 'Have you ever been abroad?', 'Holiday'],
        ['staycation', 'noun', 'a holiday spent at home, visiting local places', 'kỳ nghỉ tại nhà', 'We had a staycation this summer.', 'Holiday'],
        ['theme park', 'noun', 'a big park with rides and games', 'công viên giải trí', 'The theme park has a huge rollercoaster.', 'Holiday'],
        ['monument', 'noun', 'an old building or statue that is important', 'đài tưởng niệm, di tích', 'There are many monuments in Hue.', 'Holiday'],
        ['expenses', 'noun', 'money you spend on something', 'chi phí', 'Travelling expenses are low.', 'Money'],
        ['waste time', 'phrase', 'to use time badly', 'lãng phí thời gian', 'You waste a lot of time travelling.', 'Holiday'],
        ['end up', 'phrasal verb', 'to finally be in a situation you didn\'t plan', 'rốt cuộc lại', 'We ended up staying at home.', 'Holiday'],
        ['unless', 'conjunction', 'if … not', 'trừ khi', 'We won\'t go unless it\'s sunny.', 'Conditionals'],
        ['vital', 'adjective', 'very important', 'cực kỳ quan trọng', 'It\'s vital to plan your trip.', 'Holiday'],
    ],
    gram=dict(
        name='First & second conditional (F21 – mở rộng PET C)', short='Conditionals (F21)',
        card='<p>📌 <b>Loại 1</b> (có thể xảy ra): If + <b>present simple</b>, <b>will / won\'t / might / can</b> + V0<br>'
             'If it <b>rains</b> tomorrow, we <b>won\'t go</b> to the beach.</p>'
             '<p>📌 <b>Loại 2</b> (không có thật / khó xảy ra ở hiện tại): If + <b>past simple</b>, <b>would / wouldn\'t / could</b> + V0<br>'
             'If I <b>had</b> more money, I <b>would travel</b> abroad. · If I <b>were</b> you, I\'d…</p>'
             '<p>📌 <b>unless</b> = if … not: We won\'t go <b>unless</b> it\'s sunny.</p>',
        mrub='✅ Mệnh đề <b>if</b> KHÔNG dùng will / would.',
        mcq=[
            ['If we don\'t hurry, we ___ the bus.', ['miss', 'will miss', 'would miss'], 1, 'Loại 1 → <b>will miss</b>.'],
            ['I\'d be really sad if I ___ my watch.', ['lose', 'lost', 'will lose'], 1, 'Loại 2 → <b>lost</b>.'],
            ['If I ___ you, I\'d take a warm coat.', ['am', 'were', 'will be'], 1, '<b>If I were you</b>.'],
            ['We probably ___ shopping tomorrow if it snows.', ['won\'t go', 'wouldn\'t go', 'don\'t go'], 0, 'Loại 1 → <b>won\'t go</b>.'],
            ['If we woke up earlier, we ___ always be in a hurry.', ['won\'t', 'wouldn\'t', 'don\'t'], 1, 'Loại 2 → <b>wouldn\'t</b>.'],
            ['___ it\'s sunny, we\'ll stay at home.', ['If', 'Unless', 'When'], 1, '<b>Unless</b> = nếu không.'],
            ['If I had a lot of money, I ___ around the world.', ['will travel', 'would travel', 'travel'], 1, 'Loại 2 → <b>would travel</b>.'],
            ['It\'ll be great if our next holiday ___ a cruise!', ['is', 'will be', 'would be'], 0, 'Mệnh đề if → <b>is</b>.'],
        ],
        gtitle='Câu điều kiện', grub='Viết dạng đúng của động từ trong ngoặc.',
        grub_en='Write the correct form of the verb.',
        gap=[
            ['If it [[rains]] tomorrow, we will visit the museum. (rain)', 'Loại 1, mệnh đề if → rains.'],
            ['If I [[had]] a boat, I would sail to the islands. (have)', 'Loại 2 → had.'],
            ['We [[will miss|\'ll miss]] the train if we don\'t leave now. (miss)', 'Loại 1 → will miss.'],
            ['If I won the lottery, I [[would buy|\'d buy]] a house by the sea. (buy)', 'Loại 2 → would buy.'],
            ['If I [[were|was]] you, I would book the hotel early. (be)', 'If I were you.'],
            ['We won\'t go to the beach [[unless]] it\'s sunny.', 'unless.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 4 (Ready for B1)', tag='Part 4', icon='🏠', title='Ready for B1 · Test 5 · Staycations – 5 câu',
        rub='📌 Năm câu đã bị bỏ ra khỏi bài. Chọn câu A–H (có <b>3 câu thừa</b>). Chú ý từ nối thứ tự: <b>Firstly → Secondly</b>, và đại từ <b>that</b>.',
        text='<h3>Staycations <small>Have a holiday and stay at home too!</small></h3>'
             '<p>When thinking about a holiday, a lot of people imagine exotic beaches or distant capital cities, but the truth is that we don\'t always have enough time or money to actually get to those places. At the same time, it\'s very easy to forget the many wonderful places that we have closer to home. <b>(16)</b> ______ Think about it: how many of your friends have ever visited the most important tourist attractions in your town? And what about you?</p>'
             '<p>This is what a staycation is for. The word – a mix of \'stay\' and \'vacation\' – means staying at home during your holiday time and visiting somewhere for the day, but returning home to sleep in your own bed.</p>'
             '<p>So, what are the advantages of a staycation? <b>(17)</b> ______ Firstly, you can save time. If you only have a few days free, with a long distance holiday you can waste a lot of time travelling to your destination. By the time you get there, it\'s almost time to come home! <b>(18)</b> ______ You don\'t have to pay money for a hotel, and travelling expenses are low. This means you have more money to spend on the local attractions or eating out in restaurants, for example.</p>'
             '<p><b>(19)</b> ______ For example, you should visit things like castles, museums and monuments in your area, but also beaches if you are near the coast and attractions like theme parks if that\'s what interests you. It\'s vital that you avoid just spending the time doing housework or sitting in front of your TV. <b>(20)</b> ______ It only takes a little imagination to make a staycation active, fun and enjoyable for all the family.</p>'
             '<div class="note"><b>A</b> Of course, you need to make sure that you use the staycation in an active way.<br>'
             '<b>B</b> Thirdly, you don\'t have to spend much time or money.<br>'
             '<b>C</b> Well, there are several reasons why it is a good idea.<br>'
             '<b>D</b> Secondly, staycations can be very cheap.<br>'
             '<b>E</b> A staycation is a holiday where you stay in your own house.<br>'
             '<b>F</b> If you end up doing that, you won\'t feel like you\'ve had a holiday at all!<br>'
             '<b>G</b> There are some disadvantages too, of course.<br>'
             '<b>H</b> We tend to think \'I can go there any time\', but then we never do!</div>',
        qs=[
            ['(16)', T5P4, 7, 'H: nơi gần nhà hay bị quên → nghĩ “lúc nào đi cũng được” nhưng không bao giờ đi.'],
            ['(17)', T5P4, 2, 'C: trả lời câu hỏi “what are the advantages?” → có vài lý do; sau đó là <i>Firstly</i>.'],
            ['(18)', T5P4, 3, 'D: <i>Secondly</i> rẻ → câu sau “don\'t have to pay money for a hotel”.'],
            ['(19)', T5P4, 0, 'A: phải dùng staycation một cách năng động → <i>For example</i> thăm lâu đài, bảo tàng.'],
            ['(20)', T5P4, 5, 'F: <i>doing that</i> = làm việc nhà, ngồi xem TV → sẽ không thấy như đi nghỉ.'],
        ],
    ),
    dict=dict(
        short='Holiday plans', title='Nghe – Staycation or holiday abroad?',
        segs=[
            [['Girl', 'If I had more money, I would [[travel]] abroad.'],
             ['Boy', 'Why don\'t you have a [[staycation]]? It\'s cheaper.']],
            [['Girl', 'Maybe. If it\'s sunny, we\'ll go to the [[theme]] park.'],
             ['Boy', 'And if it rains, you can go [[sightseeing]] in the museums.'],
             ['Girl', 'Good idea. I don\'t want to [[waste]] time at home!']],
        ],
    ),
))

BLOCKS.append(dict(
    days='11-13', title='Unit 8 – Writing an email', pages='Compact PET Unit 8 SB trang 66–69 + Revision trang 77 · Ready for B1 Test 5 Writing Part 1 (email)',
    sub='Email: thanking, opinions & suggestions (F22) · past simple vs past continuous · Speaking Part 4 · Writing Part 1',
    vtopic='parties, music & food',
    vocab=[
        ['invitation', 'noun', 'a request to come to an event', 'lời mời', 'Thanks for the invitation to your party!', 'Party'],
        ['guest', 'noun', 'a person invited to a party', 'khách mời', 'How many guests are coming?', 'Party'],
        ['space', 'noun', 'an empty area', 'không gian, chỗ', 'We don\'t have much space in our house.', 'Party'],
        ['the whole class', 'phrase', 'all the students in a class', 'cả lớp', 'Should I invite the whole class?', 'Party'],
        ['taste in music', 'phrase', 'the kind of music you like', 'gu âm nhạc', 'You have really good taste in music.', 'Music'],
        ['playlist', 'noun', 'a list of songs to play', 'danh sách bài hát', 'I\'ll make a playlist for the party.', 'Music'],
        ['dance music', 'noun', 'music with a strong beat for dancing', 'nhạc nhảy', 'Dance music is great for parties.', 'Music'],
        ['finger food', 'noun', 'small food you eat with your hands', 'đồ ăn nhẹ cầm tay', 'Finger food like pizza is perfect for parties.', 'Food'],
        ['crisps', 'noun', 'thin fried potato slices in a packet', 'khoai tây chiên lát', 'Let\'s get some crisps and drinks.', 'Food'],
        ['I\'d love to come!', 'phrase', 'used to accept an invitation', 'Mình rất muốn đến!', 'A party? I\'d love to come!', 'Email'],
        ['If I were you, I\'d…', 'phrase', 'used to give advice', 'Nếu mình là bạn, mình sẽ…', 'If I were you, I\'d invite your best friends.', 'Email'],
        ['It\'s up to you.', 'phrase', 'you decide', 'Tùy bạn.', 'It\'s up to you, but I think…', 'Email'],
    ],
    gram=dict(
        name='Email language: thanking, opinions, suggestions (F22) + past simple / continuous', short='Email language (F22)',
        card='<p>📌 Cảm ơn / nhận lời: <i>Thanks for inviting me! · I\'d love to come.</i><br>'
             '📌 Ý kiến: <i>I think you should… · In my opinion,… · If I were you, I\'d…</i><br>'
             '📌 Gợi ý: <i>Why don\'t you…? · How about + V-ing? · You could…</i><br>'
             '📌 Nói cho bạn biết: <i>I think your mum should buy… because…</i><br>'
             '📌 Kết thư: <i>See you on Saturday! · Can\'t wait!</i></p>'
             '<p>📌 Past continuous (hành động dài) + <b>when</b> + past simple (hành động ngắn xen vào): I <b>was walking</b> along the road <b>when</b> I <b>saw</b> a man.</p>',
        mrub='✅ Email Part 1: trả lời <b>ĐỦ 4 ghi chú</b>, có lý do cho mỗi ý kiến.',
        mcq=[
            ['Thanks for ___ me to your party!', ['invite', 'inviting', 'to invite'], 1, 'Thanks for + <b>V-ing</b>.'],
            ['If I ___ you, I\'d invite only your best friends.', ['am', 'were', 'be'], 1, '<b>If I were you</b>.'],
            ['Why don\'t you ___ some rock and dance music?', ['play', 'playing', 'to play'], 0, 'Why don\'t you + <b>V0</b>.'],
            ['How about ___ pizza and crisps?', ['have', 'having', 'to have'], 1, 'How about + <b>V-ing</b>.'],
            ['I ___ to the party when my phone rang.', ['walked', 'was walking', 'walk'], 1, 'Hành động đang diễn ra → <b>was walking</b>.'],
            ['My phone rang ___ I was cycling to football practice.', ['while', 'during', 'then'], 0, '<b>while</b> + past continuous.'],
            ['You have really good ___ in music.', ['taste', 'test', 'tasty'], 0, '<b>taste in music</b>.'],
            ['I think it\'s better to invite your best friends ___ your house is small.', ['because', 'so', 'but'], 0, 'Lý do → <b>because</b>.'],
        ],
        gtitle='Hoàn thành email', grub='Điền <b>1 từ</b> vào mỗi chỗ trống.',
        grub_en='Write ONE word in each gap.',
        gap=[
            ['[[Thanks|Thank]] for inviting me to your party, Harry!', 'Thanks for…'],
            ['I\'d [[love]] to come.', 'I\'d love to.'],
            ['If I [[were|was]] you, I\'d just ask your best friends.', 'If I were you.'],
            ['Your house is quite small, [[so]] the whole class won\'t fit.', 'Kết quả → so.'],
            ['How [[about]] playing some rock and some dance music?', 'How about + V-ing.'],
            ['I think your mum [[should]] buy pizza, crisps and fruit juice.', 'should = nên.'],
        ],
    ),
    read=dict(
        kind='write', short='Writing Part 1 – Email (Ready for B1)', tag='Part 1', icon='🎉', title='Ready for B1 · Test 5 · Email to Harry – about 100 words',
        rub='✍️ Viết email khoảng <b>100 từ</b>, dùng <b>ĐỦ 4 ghi chú</b>. Có lời chào, chia đoạn, có lời kết.',
        qtitle='Nhận ra chức năng của câu', qrub='Mỗi câu dưới đây dùng cho ghi chú nào trong đề?',
        qs=[
            ['<i>Thanks so much for the invitation – I\'d love to come!</i>', ['thank Harry', 'suggest', 'tell Harry'], 0, '<b>thank Harry</b>.'],
            ['<i>If I were you, I\'d only invite your best friends because your house is small.</i>', ['give opinion', 'thank Harry', 'tell Harry'], 0, 'Ý kiến → <b>give opinion</b>.'],
            ['<i>How about playing some rock music and some dance music too?</i>', ['suggest', 'give opinion', 'thank Harry'], 0, 'Gợi ý nhạc → <b>suggest</b>.'],
            ['<i>I think pizza, crisps and fruit juice would be perfect.</i>', ['tell Harry', 'thank Harry', 'suggest'], 0, 'Đồ ăn → <b>tell Harry</b>.'],
        ],
        write=dict(
            min=90,
            task='<p>Read this email from your friend Harry and the notes you have made.</p>'
                 '<div class="ntc">From: Harry Jones · Subject: Party!</div>'
                 '<p>Dear (your name),</p><p>It\'s my birthday next Saturday and I want to invite you to my party! <i>(← thank Harry)</i></p>'
                 '<p>I\'m having the party at my house at 8 p.m., but we don\'t have much space. Do you think I should invite the whole class, or can I just ask my best friends? <i>(← give opinion)</i></p>'
                 '<p>I know you have really good taste in music, so I wanted to ask you to give me some ideas! I really like rock music. What kind of music do you think we should play? <i>(← suggest)</i></p>'
                 '<p>My mum wants to know what she needs to buy for the party. What kind of food do you think we should have? <i>(← tell Harry)</i></p>'
                 '<p>Reply soon!<br>Harry</p>'
                 '<p><b>Write your email to your friend Harry using all the notes. Write about 100 words.</b></p>',
            check=['Có lời chào <b>Hi Harry,</b> và lời kết', 'Dùng <b>đủ 4 ghi chú</b>: cảm ơn – ý kiến cả lớp hay bạn thân – gợi ý nhạc – món ăn',
                   'Mỗi ý kiến có lý do (because / so)', 'Khoảng <b>100 từ</b>, chia đoạn', 'Kiểm tra chính tả, dấu câu'],
            model='<p>Hi Harry,</p><p>Thanks so much for inviting me to your party – I\'d love to come!</p>'
                  '<p>If I were you, I\'d just ask your best friends. Your house isn\'t very big, so the whole class won\'t fit, and it\'s more fun with people you know well.</p>'
                  '<p>How about playing some rock music, because you love it, and some dance music too? Then everyone can dance at the end of the party.</p>'
                  '<p>For food, I think your mum should buy pizza, crisps and some fruit. Finger food is perfect because people can eat and dance at the same time.</p>'
                  '<p>See you on Saturday!<br>Mai</p><p><i>(about 110 words)</i></p>',
        ),
    ),
    dict=dict(
        short='Speaking Part 4', title='Nghe – Speaking Part 4 (holidays)',
        segs=[
            [['Miguel', 'I [[prefer]] going to the mountains to going to the beach.'],
             ['Karina', 'Really? I prefer going [[abroad]] because it\'s hot.']],
            [['Miguel', 'I don\'t like [[sunbathing]]. It\'s boring!'],
             ['Karina', 'I see. What about [[sightseeing]]?'],
             ['Miguel', 'I love it, especially in old cities. I\'d [[rather]] walk than take a bus.']],
        ],
    ),
))

# ============================================================ PET C2 · HANDOUT + Ready for B1 Test 6
BLOCKS.append(dict(
    days='15-16', title='Handout – Signs & messages', pages='Handout Simply B1 Preliminary for Schools · Ready for B1 Test 6 Reading Part 1',
    sub='Review: modals, reported messages & passive in notices · Reading Part 1',
    vtopic='notices, signs & messages',
    vocab=[
        ['out of order', 'phrase', 'not working', 'bị hỏng', 'This printer is out of order.', 'Notices'],
        ['instead', 'adverb', 'in place of something else', 'thay vào đó', 'Use the one in the hall instead.', 'Notices'],
        ['special offer', 'noun', 'a lower price for a short time', 'khuyến mãi đặc biệt', 'This month\'s special offer: buy two, get one free.', 'Notices'],
        ['for free', 'phrase', 'without paying', 'miễn phí', 'You get the third game for free.', 'Notices'],
        ['press', 'verb', 'to push a button', 'nhấn', 'Press the button to open the doors.', 'Notices'],
        ['give someone a lift', 'phrase', 'to take someone somewhere in your car', 'cho ai đi nhờ xe', 'Her mum is going to give us a lift.', 'Messages'],
        ['beyond', 'preposition', 'on the other side of', 'phía bên kia, vượt quá', 'No bicycles beyond the yellow line.', 'Notices'],
        ['permitted', 'adjective', 'allowed', 'được phép', 'Bicycles are not permitted here.', 'Notices'],
        ['forbidden', 'adjective', 'not allowed', 'bị cấm', 'It is forbidden to feed the animals.', 'Notices'],
        ['staff only', 'phrase', 'only workers can go here', 'chỉ dành cho nhân viên', 'This door is for staff only.', 'Notices'],
        ['until', 'preposition', 'up to the time when', 'cho đến khi', 'Don\'t press the button until the light is green.', 'Notices'],
        ['unless', 'conjunction', 'except if', 'trừ khi', 'You can\'t cycle unless you are beyond the line.', 'Notices'],
    ],
    gram=dict(
        name='Review: modals & language of notices (F6) + passive (F3)', short='Notices language',
        card='<p>📌 Cấm: <b>mustn\'t / not permitted / forbidden / No + V-ing / Do not…</b><br>'
             '📌 Bắt buộc: <b>must / have to / You need to</b> · Không cần: <b>don\'t have to / needn\'t</b><br>'
             '📌 Có thể: <b>can / may / It is possible to</b></p>'
             '<p>📌 Biển báo thường dùng bị động: <i>Bicycles <b>are not permitted</b>. · Food <b>must be kept</b> in the fridge.</i><br>'
             '📌 Tin nhắn hay dùng tường thuật: <i>Maria <b>said</b> your dad <b>doesn\'t need</b> to drive us.</i></p>'
             '<p>📌 Mẹo Part 1: đọc 3 đáp án, gạch bỏ đáp án có ý <b>ngược</b> hoặc <b>thêm thông tin</b> không có trong biển báo.</p>',
        mrub='✅ Cùng nghĩa chứ không cùng chữ: “No bicycles beyond…” = “Bicycles are not permitted after…”.',
        mcq=[
            ['NO PHONES IN THE LIBRARY = You ___ use your phone in the library.', ['mustn\'t', 'don\'t have to', 'might'], 0, 'Cấm → <b>mustn\'t</b>.'],
            ['Tickets are not needed for children = Children ___ buy tickets.', ['mustn\'t', 'don\'t have to', 'can\'t'], 1, 'Không cần → <b>don\'t have to</b>.'],
            ['Bicycles are not ___ in the park.', ['permit', 'permitted', 'permitting'], 1, 'Bị động → <b>permitted</b>.'],
            ['This lift is out of ___. Please use the stairs.', ['work', 'order', 'service'], 1, '<b>out of order</b>.'],
            ['Wait ___ the light is green before you cross.', ['until', 'unless', 'while'], 0, '<b>until</b> = cho đến khi.'],
            ['Her mum is going to give us a ___ to the party.', ['ride', 'lift', 'drive'], 1, '<b>give someone a lift</b>.'],
            ['You can\'t enter ___ you have a ticket.', ['if', 'unless', 'when'], 1, '<b>unless</b> = nếu không.'],
            ['Food ___ be kept in the fridge.', ['must', 'mustn\'t', 'doesn\'t'], 0, 'Bắt buộc → <b>must</b> be kept.'],
        ],
        gtitle='Viết lại biển báo', grub='Điền <b>1 từ</b> để câu có nghĩa giống biển báo.',
        grub_en='Write ONE word in each gap.',
        gap=[
            ['NO SWIMMING → You [[mustn\'t|must|cannot|can\'t]] swim here.', 'Cấm → mustn\'t / can\'t.'],
            ['THIS PRINTER IS OUT OF ORDER → This printer isn\'t [[working]].', 'out of order = not working.'],
            ['STAFF ONLY → Only people who work here [[may|can]] enter.', 'may / can = được phép.'],
            ['BUY TWO, GET ONE FREE → You get the third one [[for]] free.', 'for free.'],
            ['WAIT HERE TO BE SEATED → A waiter [[will]] take you to your table.', 'will.'],
            ['DO NOT FEED THE ANIMALS → Feeding the animals is not [[allowed|permitted]].', 'not allowed / not permitted.'],
        ],
    ),
    read=dict(
        kind='notice', short='Reading Part 1 (Ready for B1)', tag='Part 1', icon='🪧', title='Ready for B1 · Test 6 · Notices & messages – 5 câu',
        rub='📌 Mỗi văn bản: đọc xem đó là loại gì, ai viết, mục đích gì. Chọn câu A, B hoặc C có <b>cùng ý</b>.',
        qs=[
            ['<div class="ntc">THIS PRINTER<br>IS OUT OF ORDER<br>USE THE ONE<br>IN THE HALL INSTEAD</div>',
             ['You need to leave this room to print out your documents.', 'The new printer we have ordered is in the hall.', 'You can use the printer in the hall if this one isn\'t working.'], 0,
             'Máy in này hỏng → phải ra hội trường để in (A). C sai vì máy này chắc chắn đã hỏng, không phải “if”.'],
            ['<div class="ntc">This month\'s special offer:<br>BUY TWO VIDEO GAMES<br>and get<br>ANOTHER ONE FREE!</div>',
             ['You can buy three video games for the same price as two every month.', 'You can pay less for three video games this month.', 'You can get free video games for two months.'], 1,
             'Chỉ trong tháng này, mua 2 tặng 1 → trả ít hơn cho 3 trò chơi (B). A sai vì “every month”.'],
            ['<div class="ntc">Wait for green light<br>before pressing button<br>to open doors</div>',
             ['Do not press the button until the green light is on.', 'A green light will turn on when the doors open.', 'Press to turn on the green light on the doors.'], 0,
             'Chờ đèn xanh rồi mới nhấn nút → A.'],
            ['<div class="ntc">Gabrielle, Maria said your dad doesn\'t need to drive us. Her mum\'s going to give us a lift to the party so I\'ll meet you at her place at 8.<br>Emma</div>',
             ['Maria\'s mum will borrow a car to go to the party.', 'Gabrielle\'s dad isn\'t going to drive to the party.', 'Emma will meet them at Gabrielle\'s house.'], 1,
             'Bố Gabrielle không cần chở → B. C sai: gặp ở nhà Maria (her place).'],
            ['<div class="ntc">NO BICYCLES<br>BEYOND<br>THE YELLOW LINE</div>',
             ['You mustn\'t ride your bicycle before reaching the yellow line.', 'Bicycles are not permitted after you cross the yellow line.', 'You can\'t cycle unless you are beyond the yellow line.'], 1,
             '<i>beyond</i> = phía bên kia vạch → qua vạch vàng thì không được đi xe đạp (B).'],
        ],
    ),
    dict=dict(
        short='A phone message', title='Nghe – A message from Emma',
        segs=[
            [['Emma', 'Hi Gabrielle, it\'s Emma. Your dad doesn\'t [[need]] to drive us tonight.'],
             ['Emma', 'Maria\'s mum is going to give us a [[lift]] to the party.']],
            [['Emma', 'I\'ll meet you at Maria\'s [[place]] at eight.'],
             ['Emma', 'Don\'t be late – we have to [[leave]] at quarter past. See you [[later]]!']],
        ],
    ),
))

BLOCKS.append(dict(
    days='17-18', title='Handout – Our environment', pages='Handout Simply B1 Preliminary for Schools · Ready for B1 Test 6 Reading Part 5',
    sub='Environment vocabulary · quantifiers & adjective + preposition · Reading Part 5',
    vtopic='the environment',
    vocab=[
        ['global warming', 'noun', 'the increase in the Earth\'s temperature', 'sự nóng lên toàn cầu', 'Global warming is melting the ice.', 'Environment'],
        ['climate change', 'noun', 'changes in the Earth\'s weather', 'biến đổi khí hậu', 'Climate change causes more storms.', 'Environment'],
        ['pollution', 'noun', 'dirty air, water or land', 'ô nhiễm', 'Air pollution is a big problem in cities.', 'Environment'],
        ['heatwave', 'noun', 'a period of very hot weather', 'đợt nắng nóng', 'There was a heatwave last summer.', 'Environment'],
        ['natural disaster', 'noun', 'a flood, earthquake, storm etc.', 'thiên tai', 'Floods are a common natural disaster.', 'Environment'],
        ['litter', 'noun', 'rubbish left on the ground', 'rác xả bừa bãi', 'There\'s too much litter in the park.', 'Environment'],
        ['recycle', 'verb', 'to use something again', 'tái chế', 'We recycle paper and plastic.', 'Environment'],
        ['volunteer', 'noun', 'a person who works without pay to help', 'tình nguyện viên', 'They are looking for volunteers.', 'Environment'],
        ['clean energy', 'noun', 'energy that doesn\'t pollute, e.g. solar', 'năng lượng sạch', 'Solar power is a clean energy source.', 'Environment'],
        ['responsible for', 'adjective', 'having a duty to look after something', 'có trách nhiệm với', 'We are all responsible for the environment.', 'Adj + prep'],
        ['interested in', 'adjective', 'wanting to know or do more', 'quan tâm đến', 'Are you interested in helping the planet?', 'Adj + prep'],
        ['run out of', 'phrasal verb', 'to have no more of something', 'cạn kiệt', 'What will happen when we run out of oil?', 'Environment'],
    ],
    gram=dict(
        name='Quantifiers + adjective + preposition (review PET)', short='Quantifiers & adj + prep',
        card='<p>📌 <b>many</b> + danh từ đếm được số nhiều · <b>much</b> + không đếm được · <b>a lot of / lots of / plenty of</b> + cả hai<br>'
             '📌 <b>all (of) / each of / both of</b> + the / them · <b>the whole</b> + danh từ số ít</p>'
             '<p>📌 Adj + prep: responsible <b>for</b> · interested <b>in</b> · worried <b>about</b> · keen <b>on</b> · fond <b>of</b> · afraid <b>of</b> · good <b>at</b></p>'
             '<p>📌 <b>Whether</b> … or … (dù … hay …) · <b>although / even though</b> + mệnh đề · <b>despite</b> + danh từ / V-ing</p>',
        mrub='✅ Part 5: nhìn từ ĐI SAU chỗ trống (danh từ đếm được? giới từ gì?) trước khi chọn.',
        mcq=[
            ['There have been ___ floods this year.', ['much', 'many', 'a lot'], 1, 'Đếm được số nhiều → <b>many</b>.'],
            ['There isn\'t ___ clean water in the area.', ['many', 'much', 'a few'], 1, 'Không đếm được → <b>much</b>.'],
            ['Scientists are trying to solve ___ of them.', ['each', 'all', 'whole'], 1, '<b>all of</b> them.'],
            ['We are all responsible ___ the environment.', ['of', 'for', 'about'], 1, '<b>responsible for</b>.'],
            ['Are you interested ___ joining a project?', ['in', 'on', 'at'], 0, '<b>interested in</b>.'],
            ['I\'m very worried ___ climate change.', ['for', 'about', 'with'], 1, '<b>worried about</b>.'],
            ['___ you want to plant trees or clean beaches, there\'s a project for you.', ['Whether', 'Unless', 'Despite'], 0, '<b>Whether</b> … or … .'],
            ['What will happen when we run ___ of oil?', ['away', 'out', 'off'], 1, '<b>run out of</b>.'],
        ],
        gtitle='Điền từ', grub='Điền <b>1 từ</b> vào mỗi chỗ trống.',
        grub_en='Write ONE word in each gap.',
        gap=[
            ['There is too [[much]] litter on the streets.', 'Không đếm được → much.'],
            ['Are you keen [[on]] recycling?', 'keen on.'],
            ['My little brother is afraid [[of]] storms.', 'afraid of.'],
            ['[[Although]] it was raining, we cleaned the beach.', 'Although + mệnh đề.'],
            ['Solar power is a clean source [[of]] energy.', 'source of.'],
            ['The [[whole]] school took part in the tree-planting day.', 'the whole + N số ít.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 5 (Ready for B1)', tag='Part 5', icon='🌍', title='Ready for B1 · Test 6 · Help the environment – 6 câu',
        rub='📌 Chọn từ đúng A, B, C hoặc D. Nhìn từ trước và sau chỗ trống: lượng từ, giới từ đi với tính từ, từ nối, cụm từ cố định.',
        text='<h3>Help the Environment</h3>'
             '<p>The past years have been characterised by <b>(21)</b> ______ natural disasters taking place around the world: global warming, air pollution, heatwaves, tsunamis and floods are in the news every day. Although international teams of scientists are working to find a solution to <b>(22)</b> ______ them, we must remember we are responsible <b>(23)</b> ______ the environment as well.</p>'
             '<p>If you are <b>(24)</b> ______ in doing something for the environment, there are over 150 projects and a lot of volunteer opportunities you can take to help the future of the planet. <b>(25)</b> ______ you want to focus on green agriculture or to find clean sources of energy, there are several organisations worldwide which are dealing with different environmental <b>(26)</b> ______ . They are always looking for younger and older volunteers who want to join their projects to protect the environment and offer students the opportunity to help the earth.</p>',
        qs=[
            ['(21)', ['plenty', 'much', 'many', 'a lot'], 2, '<b>many</b> + danh từ số nhiều (disasters). plenty / a lot cần “of”.'],
            ['(22)', ['each of', 'everyone', 'the whole', 'all'], 0, 'a solution to <b>each of</b> them = cho từng vấn đề. (Đáp án sách in D “all”, nhưng “all them” sai ngữ pháp – phải là “all of them”.)'],
            ['(23)', ['of', 'for', 'in', 'about'], 1, '<b>responsible for</b>.'],
            ['(24)', ['worried', 'keen', 'fond', 'interested'], 3, '<b>interested in</b> (keen đi với on, fond với of).'],
            ['(25)', ['Whether', 'Unless', 'Despite', 'Although'], 0, '<b>Whether</b> … or … = dù … hay ….'],
            ['(26)', ['disaster', 'problem', 'issues', 'questions'], 2, 'environmental <b>issues</b> (số nhiều, sau “different”).'],
        ],
    ),
    dict=dict(
        short='Green project', title='Nghe – A school green project',
        segs=[
            [['Teacher', 'We are all [[responsible]] for the environment.'],
             ['Teacher', 'There is too much [[litter]] in the park near our school.']],
            [['Girl', 'Can we [[volunteer]] to clean it?'],
             ['Teacher', 'Yes! And we\'ll [[recycle]] the plastic bottles.'],
             ['Boy', 'I\'m really [[interested]] in helping. When do we start?']],
        ],
    ),
))

BLOCKS.append(dict(
    days='19-20', title='Handout – Writing an article', pages='Handout Simply B1 Preliminary for Schools · Ready for B1 Test 6 Writing Part 2 (article)',
    sub='Article: Are you green? · opinions, reasons & advice · Speaking Part 3 · Writing Part 2',
    vtopic='green living & recycling',
    vocab=[
        ['go green', 'phrase', 'to live in a way that protects the environment', 'sống xanh', 'Our school has decided to go green.', 'Green'],
        ['reusable', 'adjective', 'can be used again', 'tái sử dụng được', 'I carry a reusable water bottle.', 'Green'],
        ['single-use plastic', 'noun', 'plastic you use only once', 'nhựa dùng một lần', 'We should stop using single-use plastic.', 'Green'],
        ['recycling bin', 'noun', 'a container for things to recycle', 'thùng rác tái chế', 'Put the cans in the recycling bin.', 'Green'],
        ['waste', 'noun', 'things that are thrown away', 'rác thải', 'We produce too much waste.', 'Green'],
        ['save energy', 'phrase', 'to use less electricity', 'tiết kiệm năng lượng', 'Turn off the lights to save energy.', 'Green'],
        ['turn off', 'phrasal verb', 'to stop a machine or light', 'tắt', 'Turn off the TV when you leave.', 'Green'],
        ['public transport', 'noun', 'buses, trains etc. for everyone', 'phương tiện công cộng', 'I go to school by public transport.', 'Green'],
        ['make a difference', 'phrase', 'to have a good effect', 'tạo ra sự khác biệt', 'Small actions can make a difference.', 'Green'],
        ['should', 'modal', 'used to give advice or opinion', 'nên', 'People should recycle more.', 'Opinion'],
        ['as well as', 'phrase', 'and also', 'cũng như', 'I recycle paper as well as plastic.', 'Opinion'],
        ['first of all', 'phrase', 'used to introduce the first point', 'trước hết', 'First of all, recycling saves resources.', 'Opinion'],
    ],
    gram=dict(
        name='Article language: opinions, reasons & advice', short='Article language',
        card='<p>📌 Mở bài: câu hỏi người đọc (<i>Are you green? I try to be!</i>)<br>'
             '📌 Ý kiến: <b>I strongly believe… · In my opinion, people should…</b><br>'
             '📌 Lý do / ví dụ: <b>because, as, for example, such as</b><br>'
             '📌 Thêm ý: <b>First of all, … Also, … What\'s more, …</b><br>'
             '📌 Lời khuyên: <b>We should… · Why not…? · It\'s a good idea to…</b><br>'
             '📌 Kết bài: <b>If everyone…, we will…</b> (câu điều kiện loại 1)</p>'
             '<p>📌 Speaking Part 3: <i>Shall we talk about…? · What about…? · I agree / I\'m not sure. · So we\'ve decided…</i></p>',
        mrub='✅ Article: có tiêu đề, trả lời <b>tất cả câu hỏi</b>, có lý do + ví dụ thật của bản thân.',
        mcq=[
            ['In my opinion, people ___ recycle more.', ['should', 'shouldn\'t to', 'should to'], 0, '<b>should</b> + V0.'],
            ['I recycle paper as well ___ plastic.', ['so', 'as', 'like'], 1, '<b>as well as</b>.'],
            ['___ of all, recycling saves energy.', ['First', 'Firstly', 'At first'], 0, '<b>First of all</b>.'],
            ['If everyone recycles, we ___ less waste.', ['produce', 'will produce', 'would produced'], 1, 'Loại 1 → <b>will produce</b>.'],
            ['Turn ___ the lights when you leave the room.', ['off', 'out', 'down'], 0, '<b>turn off</b>.'],
            ['Small actions can make a ___.', ['change', 'difference', 'different'], 1, '<b>make a difference</b>.'],
            ['I always take a ___ bag when I go shopping.', ['reusable', 'single-use', 'recycling'], 0, 'Tái sử dụng → <b>reusable</b>.'],
            ['Why not ___ to school instead of going by car?', ['cycle', 'cycling', 'to cycle'], 0, 'Why not + <b>V0</b>.'],
        ],
        gtitle='Hoàn thành bài viết', grub='Điền <b>1 từ</b> vào mỗi chỗ trống.',
        grub_en='Write ONE word in each gap.',
        gap=[
            ['[[Are]] you green? I try to be!', 'Câu hỏi mở bài.'],
            ['I strongly believe people [[should]] recycle more.', 'should.'],
            ['This is [[because]] recycling saves energy and resources.', 'because.'],
            ['For [[example]], one recycled can saves enough energy to run a TV for three hours.', 'For example.'],
            ['I always turn [[off]] the lights when I leave a room.', 'turn off.'],
            ['If everyone does a little, we [[will|can]] make a big difference.', 'Loại 1 → will.'],
        ],
    ),
    read=dict(
        kind='write', short='Writing Part 2 – Article (Ready for B1)', tag='Part 2', icon='♻️', title='Ready for B1 · Test 6 · Article: Are you green? – about 100 words',
        rub='✍️ Viết bài báo khoảng <b>100 từ</b>, trả lời <b>tất cả câu hỏi</b> trong đề. Có tiêu đề, ý kiến, lý do và ví dụ.',
        qtitle='Chuẩn bị ý tưởng', qrub='Chọn câu phù hợp nhất cho từng phần của bài viết.',
        qs=[
            ['Câu nào là <b>mở bài</b> hay nhất?', ['Recycling.', 'How green are you? Be honest – could you do more?', 'I write about green.'], 1, 'Câu hỏi gây chú ý.'],
            ['Câu nào trả lời <b>Should people recycle more? Why?</b>', ['Yes, because there is too much rubbish in our cities and oceans.', 'Recycle is good.', 'Maybe.'], 0, 'Ý kiến + because + lý do.'],
            ['Câu nào trả lời <b>What do you do to help the environment?</b>', ['The environment is big.', 'I always take a reusable bottle to school and I cycle instead of going by car.', 'People help.'], 1, 'Ví dụ thật của bản thân.'],
            ['Câu nào là <b>kết bài</b> tốt?', ['If everyone makes small changes, we will make a big difference.', 'Bye bye.', 'That\'s all.'], 0, 'Câu điều kiện loại 1 + thông điệp.'],
        ],
        write=dict(
            min=90,
            task='<p>You see this advert in a wildlife magazine.</p>'
                 '<div class="ntc"><b>ARE YOU GREEN?</b><br>Do you think people should recycle more? Why? / Why not?<br>What do you do to help the environment?<br>Write an article answering these questions.<br>The best article will win a prize and be published on the school\'s One Earth website next month.</div>'
                 '<p><b>Write your article in about 100 words.</b></p>',
            check=['Có <b>tiêu đề</b> và câu mở bài hỏi người đọc', 'Trả lời đủ: có nên tái chế nhiều hơn + lý do + bạn làm gì để bảo vệ môi trường',
                   'Có ví dụ cụ thể của bản thân', 'Khoảng <b>100 từ</b>, có từ nối: first of all, also, what\'s more', 'Kiểm tra chính tả, dấu câu'],
            model='<p><b>Small Changes, Big Difference</b></p><p>How green are you? Be honest – could you do more?</p>'
                  '<p>I strongly believe that people should recycle more. First of all, there is too much rubbish in our cities and oceans, and it is killing sea animals. What\'s more, recycling saves energy and natural resources.</p>'
                  '<p>I try to help the environment every day. For example, I always take a reusable bottle to school and I never use plastic bags. I also cycle to school instead of going by motorbike, and I turn off the lights when I leave a room.</p>'
                  '<p>If everyone makes small changes like these, we will make a big difference!</p><p><i>(about 110 words)</i></p>',
        ),
    ),
    dict=dict(
        short='Speaking Part 3', title='Nghe – Making our school greener',
        segs=[
            [['Boy', 'Shall we talk about [[recycling]] bins first?'],
             ['Girl', 'Good idea. I think every classroom should have one.']],
            [['Boy', 'What [[about]] turning off the lights at break time?'],
             ['Girl', 'I [[agree]]. It\'s easy and it saves [[energy]].'],
             ['Boy', 'So we\'ve [[decided]] – recycling bins are the most important.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='21-22', title='Handout – Free-time courses', pages='Handout Simply B1 Preliminary for Schools · Ready for B1 Test 6 Reading Part 2',
    sub='Hobbies, music & pets · Review: used to / be good at / time expressions · Reading Part 2',
    vtopic='hobbies & leisure courses',
    vocab=[
        ['leisure', 'noun', 'free time when you are not working', 'thời gian rảnh, giải trí', 'What leisure activities do you enjoy?', 'Hobbies'],
        ['beginner', 'noun', 'a person who is starting to learn', 'người mới bắt đầu', 'This course is for beginners.', 'Hobbies'],
        ['instructor', 'noun', 'a person who teaches a skill', 'người hướng dẫn', 'All our instructors are professional musicians.', 'Hobbies'],
        ['bass guitar', 'noun', 'a guitar that plays low notes', 'đàn guitar bass', 'He plays the bass guitar in a band.', 'Music'],
        ['band', 'noun', 'a group of musicians', 'ban nhạc', 'He wants to play in a band.', 'Music'],
        ['wooden', 'adjective', 'made of wood', 'bằng gỗ', 'She built a wooden doll\'s house.', 'Making'],
        ['chest of drawers', 'noun', 'furniture with drawers for clothes', 'tủ ngăn kéo', 'Patricia wants to build a chest of drawers.', 'Making'],
        ['DIY', 'noun', 'do-it-yourself: making or fixing things yourself', 'tự làm, tự sửa', 'My dad loves DIY.', 'Making'],
        ['behaviour', 'noun', 'the way an animal or person acts', 'hành vi', 'He is interested in animal behaviour.', 'Pets'],
        ['vet', 'noun', 'an animal doctor', 'bác sĩ thú y', 'Craig wants to become a vet.', 'Pets'],
        ['certificate', 'noun', 'an official paper showing you finished a course', 'chứng chỉ', 'You get a certificate at the end of the course.', 'Hobbies'],
        ['optional', 'adjective', 'you can choose to do it or not', 'không bắt buộc, tùy chọn', 'The certificate is optional.', 'Hobbies'],
    ],
    gram=dict(
        name='Review: used to · be good at · time expressions (PET C)', short='Review: used to & time',
        card='<p>📌 <b>used to + V0</b>: thói quen quá khứ: Sabrina <b>used to play</b> the piano as a child.<br>'
             '📌 <b>be good at / be into / be interested in + N / V-ing</b>: Paul <b>is into</b> rock music. · Patricia <b>is good at</b> making things.</p>'
             '<p>📌 Thời gian: <b>from</b> 7 <b>to</b> 9 p.m. · <b>on</b> Saturdays · <b>at</b> weekends · <b>every</b> weekday · <b>after</b> 5 p.m. · <b>three times a week</b><br>'
             '📌 Reading Part 2: so <b>thời gian rảnh</b> của người với <b>giờ học</b> của khóa – rất hay là bẫy!</p>',
        mrub='✅ Mỗi người thường có 3 yêu cầu: <b>sở thích + mục tiêu + thời gian</b>. Khóa phải khớp cả 3.',
        mcq=[
            ['Sabrina ___ the piano when she was a child.', ['use to play', 'used to play', 'was used to play'], 1, '<b>used to play</b>.'],
            ['Paul is really ___ rock music.', ['into', 'on', 'at'], 0, '<b>be into</b> = rất thích.'],
            ['Patricia is very good ___ creating things with her hands.', ['in', 'at', 'on'], 1, '<b>good at</b>.'],
            ['Lessons are ___ 7 to 9 p.m.', ['from', 'since', 'between'], 0, '<b>from</b> … <b>to</b> ….'],
            ['Classes are ___ Saturdays.', ['in', 'on', 'at'], 1, '<b>on</b> + ngày.'],
            ['Craig wants to become a ___ because he loves animals.', ['vet', 'pet', 'instructor'], 0, 'Bác sĩ thú y → <b>vet</b>.'],
            ['The end-of-course certificate is ___ – you can choose.', ['optional', 'vital', 'free'], 0, 'Tùy chọn → <b>optional</b>.'],
            ['My dad loves ___ – he fixes everything at home.', ['DIY', 'leisure', 'behaviour'], 0, '<b>DIY</b>.'],
        ],
        gtitle='Điền từ', grub='Điền <b>1 từ</b> vào mỗi chỗ trống.',
        grub_en='Write ONE word in each gap.',
        gap=[
            ['I [[used]] to go to piano lessons every Saturday.', 'used to.'],
            ['Adam enjoys [[building]] things. (build)', 'enjoy + V-ing.'],
            ['Courses are available from 5 [[to|until|till]] 9 p.m.', 'from … to ….'],
            ['He\'s only free [[at|on]] weekends.', 'at weekends.'],
            ['She is interested [[in]] the history of classical music.', 'interested in.'],
            ['Lessons take place three [[times]] a week.', 'three times a week.'],
        ],
    ),
    read=dict(
        kind='mcq', short='Reading Part 2 (Ready for B1)', tag='Part 2', icon='🎸', title='Ready for B1 · Test 6 · Leisure courses – 5 câu',
        rub='📌 Gạch chân <b>3 yêu cầu</b> của mỗi người (sở thích, mục tiêu, thời gian rảnh). Chọn khóa học khớp <b>ĐỦ</b> các yêu cầu.',
        text='<p><b>The people below all want to do a leisure course. Decide which course would be the most suitable for each person.</b></p>'
             '<h3>Free time activities</h3>'
             '<p><b>A Miniatures</b> – This course will teach you how to make tiny toy furniture sets, cardboard houses or railway models using simple hand tools and cheap material like cardboard boxes, tins, old clothes or pencils. Classes are from 10 a.m. to midday every Saturday.</p>'
             '<p><b>B Rock me up!</b> – If you are interested in the history of rock, this is the right course for you. Our team of musicians will teach you how to recognise the various styles and the main bands from the past. Every weekend there will be a concert where tribute bands will perform live, playing the greatest rock hits of all time. Lessons three times a week from 7 to 9 p.m.</p>'
             '<p><b>C Know your pet</b> – This course will teach you how to communicate with your furry friend and stop any unwanted behaviour such as barking, biting, scratching or being frightened. Our experts will show you how to play games to make your cat or dog learn to sit or fetch things. An optional end-of-course certificate is available for £10.00.</p>'
             '<p><b>D DIY The Builder Training Centre</b> – Are you the kind of person that spends the weekend building and fixing things around the house? Our centre offers practical hands-on Do-It-Yourself training courses for students with little or no experience. Bring your own project and we\'ll help you to build it in no time. Courses are offered as both weekday afternoon classes and full-day workshops on Saturdays.</p>'
             '<p><b>E The Good Boy Dog Training Academy</b> – Quickly discover everything you need to know to turn your puppy into the perfect 4-legged companion. Our intensive weekend courses will train you to work with a dog\'s natural instincts in order to improve your pet\'s behaviour and help them get on with cats or other pets around the house.</p>'
             '<p><b>F The Music Factory</b> – These lessons provide hands-on instruction for beginners on the piano. Learn how to play with both hands, how to read music, play popular songs. You\'ll be a successful pianist on your way to great things! Lessons from 9 a.m. to 6 p.m. on Mondays, Wednesdays and Fridays.</p>'
             '<p><b>G World of Guitar</b> – Play all styles on any type of guitar from classical to jazz and rock music. All our music instructors have been professional musicians and music instructors for over 10 years. We are also looking for new talents for newly-formed bands across Britain. Courses available every day from 5 to 9 p.m. every weekday.</p>'
             '<p><b>H Music Land</b> – We provide guitar and piano lessons for any level of students when it is convenient for you. The Academy is owned by a professional pianist with over 30 years of teaching and performing experience. You will be able to interact with others through our concerts and events. Students will also learn about music history and theory on an online course they can access from home.</p>',
        qs=[
            ['<b>Paul</b> is really into rock music and plays the bass guitar, but he would like to improve. He\'d really like the chance to play in a band, too. He finishes school at 5 p.m. so he\'s looking for an evening class.', T6P2, 6,
             'G: mọi loại guitar kể cả rock, tìm tài năng cho ban nhạc mới, học 5–9 p.m. B chỉ dạy lịch sử nhạc rock, không dạy chơi đàn.'],
            ['<b>Adam</b> enjoys building things. He would like to learn how to make a wooden doll house to give his little sister. He can only attend morning courses from Friday to Sunday.', T6P2, 0,
             'A: làm nhà đồ chơi, đồ nội thất tí hon; học sáng thứ Bảy 10–12.'],
            ['<b>Sabrina</b> used to play the piano as a child and would like to get back to playing. She would also like to learn more about the history of classical music. She\'s only free on Saturday from 2 to 6 p.m.', T6P2, 7,
             'H: piano mọi trình độ, giờ học tùy bạn chọn, có khóa lịch sử âm nhạc online. F học thứ 2-4-6 và dành cho người mới.'],
            ['<b>Patricia</b> is very good at creating things with her hands and often helps her grandfather make furniture. She would like to learn how to work wood and build a chest of drawers. She is only free after 5 p.m. or at weekends.', T6P2, 3,
             'D: DIY, mang dự án của bạn đến (tủ ngăn kéo), có workshop cả ngày thứ Bảy.'],
            ['<b>Craig</b>\'s dream is to become a vet. He has always been interested in animal behaviour. He wants to learn how to understand his dog and cat and to train them well. He\'s looking for a Saturday course and would like to get a certificate at the end.', T6P2, 2,
             'C: cả chó và mèo, hành vi thú cưng, có chứng chỉ cuối khóa. E chỉ dạy chó và không có chứng chỉ.'],
        ],
    ),
    dict=dict(
        short='Choosing a course', title='Nghe – Choosing a leisure course',
        segs=[
            [['Girl', 'I used to [[play]] the piano, and I\'d like to start again.'],
             ['Boy', 'Music Land has lessons for any [[level]].']],
            [['Girl', 'But I\'m only [[free]] on Saturday afternoons.'],
             ['Boy', 'No problem. You can choose a time that\'s [[convenient]] for you.'],
             ['Girl', 'Great! I\'ll [[book]] a lesson today.']],
        ],
    ),
))

BLOCKS.append(dict(
    days='23-24', title='Handout – Writing an email (advice)', pages='Handout Simply B1 Preliminary for Schools · Ready for B1 Test 6 Writing Part 1 (email)',
    sub='Giving advice: should / had better / If I were you · technology · Writing Part 1',
    vtopic='phones & technology',
    vocab=[
        ['smartphone', 'noun', 'a mobile phone that can use the Internet and apps', 'điện thoại thông minh', 'My grandma has just bought a smartphone.', 'Technology'],
        ['by accident', 'phrase', 'not on purpose', 'vô tình', 'I dropped my phone by accident.', 'Technology'],
        ['screen', 'noun', 'the flat glass part where you see pictures', 'màn hình', 'Get a phone with a big screen.', 'Technology'],
        ['battery', 'noun', 'the part that gives a phone power', 'pin', 'The battery lasts two days.', 'Technology'],
        ['camera', 'noun', 'a device for taking photos', 'máy ảnh', 'It has a really good camera.', 'Technology'],
        ['storage', 'noun', 'space to keep photos and files', 'bộ nhớ', 'Ask for a phone with lots of storage.', 'Technology'],
        ['model', 'noun', 'a particular type of a product', 'mẫu, đời', 'Ask about the newest models.', 'Technology'],
        ['easy to use', 'phrase', 'simple, not difficult', 'dễ sử dụng', 'You need a phone that is easy to use.', 'Technology'],
        ['had better', 'modal', 'should (strong advice)', 'tốt hơn là nên', 'You\'d better buy a smartphone.', 'Advice'],
        ['too old for', 'phrase', 'not young enough for something', 'quá già để', 'You\'re never too old for a smartphone!', 'Advice'],
        ['I\'m sorry to hear that.', 'phrase', 'used when someone tells you bad news', 'Cháu rất tiếc khi nghe vậy.', 'I\'m sorry to hear about your phone.', 'Email'],
        ['go with', 'phrasal verb', 'to accompany someone', 'đi cùng', 'I can go with you to the shop.', 'Email'],
    ],
    gram=dict(
        name='Giving advice: should / had better / If I were you', short='Advice language',
        card='<p>📌 <b>should / shouldn\'t + V0</b>: You <b>should</b> ask about the battery.<br>'
             '📌 <b>had better (\'d better) + V0</b> (lời khuyên mạnh): You<b>\'d better</b> buy a smartphone. · You\'d better <b>not</b>…<br>'
             '📌 <b>If I were you, I\'d + V0</b> · <b>Why don\'t you…?</b> · <b>Make sure you…</b></p>'
             '<p>📌 Email Part 1: <i>I\'m sorry to hear that… · But anyway,… · I can go with you if you like. · Shall I come with you?</i></p>',
        mrub='✅ Sau <b>should / had better / would</b> → động từ <b>nguyên mẫu (V0)</b>.',
        mcq=[
            ['You ___ buy a phone with a big screen.', ['should', 'should to', 'shoulds'], 0, '<b>should</b> + V0.'],
            ['You\'d better ___ a smartphone.', ['buy', 'to buy', 'buying'], 0, 'had better + <b>V0</b>.'],
            ['You\'d better ___ drop it again!', ['not', 'don\'t', 'no'], 0, 'had better <b>not</b>.'],
            ['If I ___ you, I\'d ask about the battery.', ['am', 'were', 'will be'], 1, '<b>If I were you</b>.'],
            ['I dropped my phone by ___.', ['accident', 'mistake', 'chance'], 0, '<b>by accident</b>.'],
            ['I\'m sorry to ___ about your phone.', ['listen', 'hear', 'see'], 1, '<b>sorry to hear</b>.'],
            ['Make sure the phone is easy ___.', ['use', 'to use', 'using'], 1, 'easy + <b>to V</b>.'],
            ['___ I come with you to the shop?', ['Shall', 'Will', 'Do'], 0, '<b>Shall I…?</b> = đề nghị giúp.'],
        ],
        gtitle='Hoàn thành email', grub='Điền <b>1 từ</b> vào mỗi chỗ trống.',
        grub_en='Write ONE word in each gap.',
        gap=[
            ['I\'m sorry to [[hear]] about your phone, Aunt Daphne.', 'sorry to hear.'],
            ['But anyway, you\'re never too [[old]] for a smartphone!', 'too old.'],
            ['I think Tom is right. You\'d [[better]] get a smartphone.', 'had better.'],
            ['You [[should]] ask for a phone with a big screen and a good battery.', 'should.'],
            ['Make [[sure]] it\'s easy to use.', 'make sure.'],
            ['If you like, I can go [[with]] you to the shop on Saturday.', 'go with.'],
        ],
    ),
    read=dict(
        kind='write', short='Writing Part 1 – Email (Ready for B1)', tag='Part 1', icon='📱', title='Ready for B1 · Test 6 · Email to Aunt Daphne – about 100 words',
        rub='✍️ Viết email khoảng <b>100 từ</b>, dùng <b>ĐỦ 5 ghi chú</b>. Có lời chào, chia đoạn, có lời kết.',
        qtitle='Nhận ra chức năng của câu', qrub='Mỗi câu dưới đây dùng cho ghi chú nào trong đề?',
        qs=[
            ['<i>I\'m so sorry about your phone, but anyway, now you can get a better one!</i>', ['sorry, but anyway', 'suggest', 'offer to go with her'], 0, '<b>sorry, but anyway</b>.'],
            ['<i>You\'re never too old for a smartphone – Grandpa uses one every day!</i>', ['too old', 'give your opinion', 'suggest'], 0, 'Trả lời ý “quá già” → <b>too old</b>.'],
            ['<i>Ask for a phone with a big screen, a good camera and a long battery life.</i>', ['suggest', 'too old', 'sorry'], 0, 'Gợi ý hỏi gì ở cửa hàng → <b>suggest</b>.'],
            ['<i>I\'m free on Saturday morning, so I could come to the shop with you.</i>', ['offer to go with her', 'give your opinion', 'too old'], 0, 'Đề nghị đi cùng → <b>offer to go with her</b>.'],
        ],
        write=dict(
            min=90,
            task='<p>Read this email from your aunt Daphne and the notes you have made.</p>'
                 '<div class="ntc">From: Aunt Daphne · Subject: Advice on new smartphone</div>'
                 '<p>Dear (your name),</p><p>Yesterday I dropped my mobile phone by accident and it isn\'t working anymore. <i>(← sorry, but anyway)</i></p>'
                 '<p>I need to get a new one, but Tom says I\'d better buy a smartphone. <i>(← too old)</i> What do you think? <i>(← give your opinion)</i></p>'
                 '<p>Anyway, I have no idea about new models and their technology. What should I ask for when I go to the shop? <i>(← suggest)</i></p>'
                 '<p>Well, I really hope to hear from you soon. I\'m in a hurry because I have no other phone at home, that\'s why I\'m writing to you!</p>'
                 '<p>Write soon,<br>Love,<br>Aunt Daphne <i>(← offer to go with her)</i></p>'
                 '<p><b>Write your email to your aunt Daphne using all the notes. Write about 100 words.</b></p>',
            check=['Có lời chào <b>Dear Aunt Daphne,</b> và lời kết (Love, + tên)', 'Dùng <b>đủ 5 ghi chú</b>: tiếc – không quá già – ý kiến – gợi ý hỏi gì – đề nghị đi cùng',
                   'Dùng ngôn ngữ khuyên: should / had better / If I were you', 'Khoảng <b>100 từ</b>, chia đoạn', 'Kiểm tra chính tả, dấu câu'],
            model='<p>Dear Aunt Daphne,</p><p>I\'m sorry to hear about your phone, but anyway, now you can get a better one!</p>'
                  '<p>Don\'t worry – you\'re never too old for a smartphone. Grandpa uses one every day to video call us. I agree with Tom: a smartphone is a great idea because you can send photos and read the news too.</p>'
                  '<p>When you go to the shop, you should ask for a phone with a big screen, a good camera and a battery that lasts a long time. Make sure it\'s easy to use.</p>'
                  '<p>If you like, I can go with you to the shop on Saturday morning.</p><p>Love,<br>Nam</p><p><i>(about 110 words)</i></p>',
        ),
    ),
    dict=dict(
        short='At the phone shop', title='Nghe – Buying a smartphone',
        segs=[
            [['Aunt', 'I\'d like a new phone. Mine stopped working when I dropped it by [[accident]].'],
             ['Seller', 'Would you like a [[smartphone]]?']],
            [['Aunt', 'Yes, but it must be easy to [[use]].'],
             ['Seller', 'This model has a big [[screen]] and the [[battery]] lasts two days.'],
             ['Nam', 'And the [[camera]] is really good, Auntie!']],
        ],
    ),
))

BLOCKS.append(dict(
    days='25-27', title='Review Unit 7–8 + handout', pages='Compact PET Revision trang 76–77 + Handout · Ready for B1 Test 6 Reading Part 3 + Part 6',
    sub='Review grammar U7–8 (F2 / F3 / F21 / F23) · Reading Part 3 + Part 6',
    vtopic='review Unit 7–8: jobs & fashion',
    vocab=[
        ['set up', 'phrasal verb', 'to start a business', 'thành lập', 'She set up her shop in 2015.', 'Business'],
        ['afford', 'verb', 'to have enough money for something', 'đủ khả năng chi trả', 'I couldn\'t afford to stay at home.', 'Business'],
        ['make up your mind', 'phrase', 'to decide', 'quyết định', 'It took a few months to make up my mind.', 'Business'],
        ['compete with', 'verb', 'to try to be more successful than others', 'cạnh tranh với', 'We compete with famous local shops.', 'Business'],
        ['competition', 'noun', 'other people or companies trying to win', 'sự cạnh tranh', 'There is strong competition from online stores.', 'Business'],
        ['customer', 'noun', 'a person who buys from a shop', 'khách hàng', 'Regular customers come every week.', 'Business'],
        ['try on', 'phrasal verb', 'to put on clothes to see if they fit', 'mặc thử', 'Customers can try on what they like.', 'Fashion'],
        ['trend', 'noun', 'a new fashion', 'xu hướng', 'She follows fashion trends worldwide.', 'Fashion'],
        ['career', 'noun', 'the jobs you do in your life', 'sự nghiệp', 'He started his career as a clown.', 'Jobs'],
        ['agent', 'noun', 'a person who finds work for performers', 'người đại diện', 'I had an agent at the time.', 'Jobs'],
        ['on my own', 'phrase', 'alone, without help', 'một mình, tự mình', 'I wanted to work on my own.', 'Jobs'],
        ['commit to', 'verb', 'to give a lot of time and effort to something', 'cam kết, toàn tâm', 'You must commit to what you do.', 'Jobs'],
    ],
    gram=dict(
        name='Review Unit 7–8: past perfect · passive · conditionals · reported speech', short='Review U7–8',
        card='<p>📌 <b>Past perfect</b>: had + V3 (việc xảy ra trước) (F2)<br>'
             '📌 <b>Passive</b>: be + V3 (F3)<br>'
             '📌 <b>Conditionals</b>: If + present, will… · If + past, would… · unless (F21)<br>'
             '📌 <b>Reported speech</b>: lùi thì · said / told / asked if · told sb (not) to V (F23)<br>'
             '📌 <b>used to + V0</b> · <b>prefer / would rather</b></p>',
        mrub='✅ Ôn theo công thức: 2 / 3 / 6 / 7 / 8 / 9 / 11 / 13 / 19 / 20 / 21 / 22 / 23 trong tab PET FORMULAS.',
        mcq=[
            ['When she opened her shop, she ___ her job for 15 years.', ['did', 'had done', 'has done'], 1, 'Việc trước → <b>had done</b>.'],
            ['The shop ___ in 2015.', ['opened', 'was opened', 'is opening'], 1, 'Bị động → <b>was opened</b>.'],
            ['If I had my own shop, I ___ clothes from Japan.', ['will sell', 'would sell', 'sold'], 1, 'Loại 2 → <b>would sell</b>.'],
            ['She told me ___ worry.', ['not to', 'don\'t', 'to not'], 0, '<b>told me not to</b>.'],
            ['He asked me ___ I wanted to be a clown.', ['that', 'if', 'what'], 1, 'Yes/No → <b>if</b>.'],
            ['I ___ to work as a magician before I became a clown.', ['use', 'used', 'was used'], 1, '<b>used to</b>.'],
            ['You won\'t be successful ___ you love your job.', ['if', 'unless', 'when'], 1, '<b>unless</b>.'],
            ['I\'d rather ___ on my own.', ['work', 'working', 'to work'], 0, 'would rather + <b>V0</b>.'],
        ],
        gtitle='Review – viết dạng đúng', grub='Viết dạng đúng của từ trong ngoặc.',
        grub_en='Write the correct form of the word.',
        gap=[
            ['By the time I arrived, the show [[had started]]. (start)', 'had started.'],
            ['These clothes [[are made]] in North Africa. (make)', 'Bị động hiện tại → are made.'],
            ['If it [[rains]] tomorrow, we\'ll stay at home. (rain)', 'Loại 1 → rains.'],
            ['She said she [[was]] very happy with her new shop. (be)', 'is → was.'],
            ['If I [[had]] more time, I would learn to sew. (have)', 'Loại 2 → had.'],
            ['The circus owner advised me [[to spend]] a term at Clown School. (spend)', 'advise + O + to V.'],
        ],
    ),
    read=[
        dict(
            kind='mcq', short='Reading Part 3', tag='Part 3', icon='👗', title='Ready for B1 · Test 6 · Dressed for success! – 5 câu',
            rub='📌 Đọc câu hỏi trước, gạch chân từ khóa. Câu hỏi theo thứ tự bài. Câu cuối chọn <b>lời nhận xét</b> đúng với cửa hàng → đọc lại cả bài.',
            text='<h3>Dressed for success! <small>Lucienne Minou tells us about her clothes shop</small></h3>'
                 '<p>When I set up my little shop in 2015 I had just lost the job I\'d done for 15 years. As a single mother of two, I couldn\'t afford to stay at home, but because of my age it was getting hard to find a job. It took just a few months to make up my mind and in June I opened \'My Stylish Self\' in a pretty Parisian street. I didn\'t know I would end up opening three other stores around the city in the next couple of years.</p>'
                 '<p>I have always been keen on fashion from other countries and Paris is a melting pot of different cultures. There are millions of foreign people who live in Paris, so I decided to make my shop different, because I had to compete with a lot of local clothes shops which were already strong and famous.</p>'
                 '<p>First of all, I got in touch with clothes makers from all over Europe and North Africa. I needed to create a mix of styles that could only be bought in my shop or on the Internet.</p>'
                 '<p>At first I was afraid I would suffer strong competition from online stores. However, I soon found out that my customers preferred to buy from me because they could try on what they liked and ask for advice.</p>'
                 '<p>My shops are now really popular: women from all over the world who now live in Paris have become regular customers. They don\'t only buy clothes from their original country. They like to try new styles and my shop allows them to learn about fashion trends worldwide. This means that if they want to try on a kimono they don\'t need to fly to Tokyo: they can find a little corner of Japan in my boutique.</p>',
            qs=[
                ['11. Lucienne set up her clothes shop', ['because she didn\'t earn enough money to live on.', 'as soon as she quit her job in 2015.', 'in order to make her dream come true.', 'when she realised she wouldn\'t find a suitable job.'], 3, 'Vì tuổi tác nên khó tìm việc (<i>it was getting hard to find a job</i>) → D.'],
                ['12. Lucienne thought she should sell clothes from different countries because', ['it would be more interesting and fun, as she loved clothes from abroad.', 'she was more likely to fight off competition from well-known stores.', 'she had lived abroad and was an expert in fashion from different countries.', 'there were a lot of foreign people living in Paris and they would become her customers.'], 1, '<i>make my shop different, because I had to compete with… strong and famous</i> shops → B.'],
                ['13. What did Lucienne do first?', ['She went on a tour around Europe and North Africa.', 'She contacted producers from different countries.', 'She set up an online store of her clothes.', 'She looked for interesting ideas browsing other shops on the Internet.'], 1, '<i>First of all, I got in touch with clothes makers…</i> → B.'],
                ['14. Lucienne\'s customers', ['can learn about fashion in other countries.', 'can only find the clothes they like in her shop.', 'never buy their clothes online because the quality is not so good.', 'usually ask her to suggest what they should wear.'], 0, '<i>my shop allows them to learn about fashion trends worldwide</i> → A.'],
                ['15. Which of these reviews refers to Lucienne\'s shop?', ['If you are looking for a truly Parisian shop with lots of French designer clothes, this is the right place to go shopping.', 'I love the wide range of clothes! You just need to click on the item and the shop delivers to you everything in a couple of days.', 'I\'m very glad she opened another shop near me in Paris. I really liked her clothes but the other shop was too far from where I live.', 'This is one of the most famous shops in Paris along with other well-known world designers: don\'t miss it!'], 2,
                 'C: cô mở thêm 3 cửa hàng khác quanh Paris. (Đáp án sách in D, nhưng D sai vì cửa hàng phải cạnh tranh với các shop nổi tiếng; A sai vì bán đồ nhiều nước; B sai vì khách thích mua trực tiếp.)'],
            ],
        ),
        dict(
            kind='open', short='Reading Part 6', tag='Part 6', icon='🤡', title='Ready for B1 · Test 6 · Working as a clown – 6 chỗ trống',
            rub='📌 Viết <b>1 từ</b> cho mỗi chỗ trống: used to, từ để hỏi, giới từ, trạng từ, đại từ, từ nối.',
            text='<h3>Working as a clown <small>by Richard Kerr</small></h3>'
                 '<p>I started my career as a clown when I was in my twenties. I (27) [[used]] to work as a magician before a colleague of mine introduced me to his best friend, who was a circus clown and needed a partner for his shows. That\'s (28) [[how]] my career started.</p>'
                 '<p>I spent 10 years working in several circuses. Although I had an agent at the time, I wanted to work (29) [[on]] my own, so I decided to try and get a job with the Starry Sky Circus. When I met the circus owner, he advised me to spend a term at the Clown School since he (30) [[only]] wanted professional performers. After 6 months\' training, I joined the Starry Sky Circus and worked on the road for 5 years.</p>'
                 '<p>When others ask me how to become a great clown, I always tell (31) [[them]] that it depends on how much you enjoy the work: you won\'t be successful (32) [[unless]] you really love what you do and commit to it.</p>',
            ex='<b>Giải thích:</b> (27) <b>used</b> to work = từng làm · (28) That\'s <b>how</b> = đó là cách · (29) <b>on</b> my own = tự mình · (30) <b>only</b> wanted = chỉ muốn · (31) tell <b>them</b> (= others) · (32) <b>unless</b> = trừ khi.',
        ),
    ],
    dict=dict(
        short='Starting a business', title='Nghe – How I started my shop',
        segs=[
            [['Woman', 'I [[set]] up my shop in 2015, after I had lost my job.'],
             ['Woman', 'At first, I couldn\'t [[afford]] to rent a big place.']],
            [['Woman', 'My [[customers]] love it because they can [[try]] on the clothes.'],
             ['Woman', 'If you really love what you do, you will be [[successful]].']],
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
