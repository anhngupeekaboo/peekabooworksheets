"""KET A Day 12–16"""
P = {}
def sp(n, t): return f"<p><b>{n}:</b> {t}</p>"
def ln(n, t): return f"<b>{n}:</b> {t}<br>"
P['ket-a-day12-13/bai-1'] = [
 {"rub": "Listen and complete the dialogue with words from the word bank. Use each word once."}, {"yt": "sARyOqgGKNo"},
 {"bank": ["all", "best", "classical", "club", "come", "go", "instrument", "jazz", "join", "kind", "kinds", "modern", "music", "perfect", "played", "pop", "rock", "teacher", "want", "week"]},
 {"p": "<h4>Music club</h4>"
  + sp("Julian", "Did you [[go~~<b>Did you + động từ nguyên mẫu</b>: go to music club.]] to music [[club~~<b>music club</b> = câu lạc bộ âm nhạc.]] yesterday?")
  + sp("Peter", "No, they [[played~~<b>play jazz</b>, quá khứ là played.]] [[jazz~~Phía sau có “I don’t like jazz much”.]], and I don’t like jazz much.")
  + sp("Julian", "What [[kind~~<b>What kind of…?</b> = loại … nào?]] of [[music~~<b>kind of music</b> = thể loại nhạc.]] do you like?")
  + sp("Peter", "[[rock|pop|classical~~<b>rock</b> = nhạc rock.]], [[pop|rock|classical~~<b>pop</b> = nhạc pop.]], [[classical|rock|pop~~<b>classical</b> = nhạc cổ điển.]] – most kinds, but not jazz!")
  + sp("Julian", "I’d like to [[come|go|join~~<b>I’d like to come, too</b> = mình cũng muốn đến.]], too. Can I just come or do I have to ask the [[teacher~~<b>ask the teacher</b> = hỏi thầy cô.]] first?")
  + sp("Peter", "Just come when you [[want~~<b>when you want to</b> = khi nào bạn muốn.]] to. Would you like to come with me next [[week~~<b>next week</b> = tuần sau.]]?")
  + sp("Julian", "Yes, please. I’d like to [[join|come|go~~<b>join</b> = tham gia câu lạc bộ.]] so I can learn to play an [[instrument~~<b>play an instrument</b> = chơi một nhạc cụ.]].")
  + sp("Peter", "Do you like [[all~~<b>all kinds of music</b> = mọi thể loại nhạc.]] [[kinds~~Sau “all” danh từ thêm -s: <b>kinds</b>.]] of music?")
  + sp("Julian", "I like [[modern~~<b>modern music</b> = nhạc hiện đại, trái với classical.]] music [[best~~<b>like … best</b> = thích nhất.]], but I’d like to learn more about classical music and jazz, too.")
  + sp("Peter", "Music club will be [[perfect~~<b>perfect for you</b> = rất hợp với bạn.]] for you!")},
]
D = "../assets/tranh/nghe%d.jpg"
def sc(n, t): return f"<img class=\"lside\" src=\"{D % n}\" alt=\"Conversation {n}\"><h4>Conversation {n}</h4>{t}"
P['ket-a-day12-13/bai-2'] = [
 {"rub": "Listen to five conversations. Complete the gaps with words from the word bank. Use each word once."}, {"yt": "Jz68-Mg3wSc"},
 {"bank": ["activity", "adventure", "amusing", "balls", "better", "boring", "city", "competition", "concert", "exciting", "exercise", "fields", "fun", "harder", "horror", "interested", "joining", "outside", "played", "songs", "sound", "square", "theatre", "win", "world"]},
 {"p": sc(1, sp("Boy", "It’s Art Club today. Are you coming?")
  + sp("Girl", "Yes – we’re going [[outside~~<b>go outside</b> = ra ngoài trời; bạn trai nói “painted outdoors”.]] to paint. I’m glad we are – it’s [[fun~~<b>it’s fun doing…</b> = làm việc đó rất vui.]] doing that.")
  + sp("Boy", "Absolutely. I really enjoyed it when we went to the [[city~~<b>city centre</b> = trung tâm thành phố.]] centre and painted outdoors in the town [[square~~<b>town square</b> = quảng trường.]].")
  + sp("Girl", "Me too. And it will be interesting to paint the [[fields~~<b>fields</b> = cánh đồng.]] and the lake.") + sp("Boy", "Yes, it will."))},
 {"p": sc(2, "<p><b>Girl:</b> I enjoyed the [[competition~~<b>competition</b> = cuộc thi.]]. I didn’t [[win~~didn’t + động từ nguyên mẫu <b>win</b> = không thắng.]], but I [[played~~<b>played well</b> = chơi tốt.]] well and I didn’t get too tired. But I missed a lot of [[balls~~<b>miss balls</b> = đánh hụt bóng.]]. I wish I’d practised more – I need to hit the ball [[harder~~<b>hit the ball harder</b> = đánh bóng mạnh hơn.]]. A lot of the people I played were better than me, but they were older, too. I’ll win more games when I’m older.</p>")},
 {"p": sc(3, "<p><b>Boy:</b> I’m [[joining~~<b>I’m joining</b> = mình sắp tham gia (hiện tại tiếp diễn).]] the dance club this month. I always do loads of [[exercise~~<b>do exercise</b> = tập thể dục.]] like playing basketball and swimming, but I’d like to do an [[activity~~<b>an activity</b> = một hoạt động (sau “an” là nguyên âm, số ít).]] I’ve never done before. At the club, they do dances from around the [[world~~<b>around the world</b> = khắp thế giới.]], so I’ll learn about all kinds of music too. I asked my friends to come along, but they’re not [[interested~~<b>not interested</b> = không hứng thú.]].</p>")},
 {"p": sc(4, sp("Boy", "What kind of films do you like, Kate?")
  + sp("Girl", "Er... I like a few types... though not [[adventure|horror~~<b>adventure films</b> = phim phiêu lưu.]] films. They’re a bit [[boring~~<b>boring</b> = chán.]]. Comedy films are too, I think, because nothing [[exciting|amusing~~<b>nothing exciting</b> = không có gì hồi hộp.]] happens. And often, they’re not even [[amusing|exciting~~<b>amusing</b> = buồn cười; phim hài mà không buồn cười.]]. But you’re never bored when you watch a [[horror~~<b>a horror film</b> = phim kinh dị. Trước “adventure” phải dùng “an”.]] film. They’re great."))},
 {"p": sc(5, sp("Girl", "Well, what did you think of the [[concert~~<b>concert</b> = buổi hòa nhạc; câu sau có “the last concert”.]]?")
  + sp("Boy", "Not bad! Definitely [[better~~So sánh hơn vì có “than”: <b>better than</b>.]] than the last concert we went to in that [[theatre~~<b>theatre</b> = nhà hát.]].")
  + sp("Girl", "Yes, that’s true. That was awful. But it’s always nice to go there – the [[sound~~<b>sound quality</b> = chất lượng âm thanh.]] quality is amazing. But they didn’t play many [[songs~~<b>many songs</b> = nhiều bài hát.]], did they?")
  + sp("Boy", "No. They only played for about an hour and a half which wasn’t enough."))},
]
P['ket-a-day12-13/bai-3'] = [
 {"rub": "Read the text. For each gap, choose <b>A, B or C</b>."},
 {"split": [[{"p": "<h4>What we do in our free time</h4>"
  "<p>I’m Ben, and I have <b>lots</b> of things to do in my free time. Music helps me relax, so I ((never|*usually|seldom~~“almost every evening” = gần như tối nào cũng nghe, nên chọn <b>usually</b>.)) listen to music when I’m doing my homework – almost every evening! I also enjoy ((take|to take|*taking~~<b>enjoy + V-ing</b>.)) photos when I go to the countryside with my family. Last month, I joined an art club at school because I wanted ((*to learn|learn|learning~~<b>want + to + động từ</b>.)) how to draw better pictures. We meet ((one|*once|first~~<b>once a week</b> = một lần một tuần.)) a week, on Friday afternoon.</p>"
  "<p>My best friend, Alex, has different interests. He likes watching films, but he doesn’t enjoy playing sport ((but|so|*because~~“he thinks it is tiring” là lý do nên dùng <b>because</b>.)) he thinks it is tiring. At weekends, we sometimes go to concerts together. Alex would like ((*to play|play|playing~~<b>would like + to + động từ</b>.)) a musical instrument one day, so he is thinking about joining the music club.</p>"}], []]},
]
P['ket-a-day12-13/bai-4'] = [
 {"rub": "Read the grammar box. Then write <b>ONE</b> word for each gap in the email."},
 {"tip": "<table><tr><th>Subject<br>(trước động từ)</th><th>Object<br>(sau động từ / giới từ)</th><th>Possessive<br>(trước danh từ)</th><th>Example</th></tr>"
  "<tr><td>I</td><td>me</td><td>my</td><td>My teacher tells <b>me</b> stories.</td></tr><tr><td>he</td><td>him</td><td>his</td><td>I sit next to <b>him</b>. That’s <b>his</b> bag.</td></tr>"
  "<tr><td>she</td><td>her</td><td>her</td><td>She plays <b>her</b> piano every day.</td></tr><tr><td>they</td><td>them</td><td>their</td><td>We visit <b>them</b> on Sundays.</td></tr></table>"
  "<p>⭐ tell someone + (giới từ) + something · (số lần) + a week, ví dụ <i>twice a week</i></p>"},
 {"p": "<h4>📧 New email</h4><p>Hi Sam,</p><p>Thanks <b>for</b> your email. I want to tell you {{about~~<b>tell someone about something</b> = kể cho ai về điều gì.}} the music club at my school. It meets {{once~~Chỉ họp vào chiều thứ Sáu nên là <b>once a week</b> (một lần một tuần).}} a week, every Friday afternoon.</p>"
  "<p>My friend Peter goes to the club. I often go with {{him~~Peter là nam, sau giới từ “with” dùng <b>him</b>.}} because we both enjoy music. Peter brings {{his|a|the~~Cây đàn của Peter: <b>his</b> guitar.}} guitar, and I sometimes sing along.</p>"
  "<p>Some students play instruments, and others listen to music together. They are friendly, and I like spending time with {{them~~Thay cho “students” (they), sau “with” dùng <b>them</b>.}}. I listen to music every day, but the club helps {{me~~Sau động từ “helps” dùng tân ngữ <b>me</b>.}} learn more about different kinds of music.</p><p>Write back soon!<br>Alex</p>"},
]
N = "../assets/tranh/nancy%d.jpg"
P['ket-a-day12-13/bai-5'] = [
 {"rub": "Look at the three pictures. Do the exercises to build the story about <b>Nancy and Tom</b>."},
 {"pics": [[N % 1, "Picture 1"], [N % 2, "Picture 2"], [N % 3, "Picture 3"]]},
 {"h": "Exercise 1. Complete the table for each picture"},
 {"bank": ["at a café", "chose a book", "in a park", "happy", "sat together", "waved hello", "in a bookshop", "read books", "on a bench", "looked at books", "relaxed", "sat on a bench", "bought a book", "met a man"]},
 {"tbl": {"head": ["Picture", "Actions", "Places", "Feelings"], "rows": [
  ["<b>Picture 1</b>", "[[looked at books|chose a book|bought a book~~Nancy xem sách trong tiệm.]] [[chose a book|looked at books|bought a book~~Nancy chọn một quyển.]] [[bought a book|chose a book|looked at books~~Nancy mua sách ở quầy.]]", "[[in a bookshop~~Có kệ sách và quầy tính tiền.]]", "[[happy|relaxed~~Nancy vui vì mua được sách.]]"],
  ["<b>Picture 2</b>", "[[sat on a bench|met a man|waved hello~~Nancy ngồi trên ghế đá.]] [[met a man|sat on a bench|waved hello~~Nancy gặp Tom.]] [[waved hello|met a man|sat on a bench~~Tom vẫy tay chào.]]", "[[in a park|on a bench~~Có cây xanh: công viên.]] [[on a bench|in a park~~Nancy ngồi ở ghế.]]", "–"],
  ["<b>Picture 3</b>", "[[sat together|read books~~Hai bạn ngồi cùng nhau.]] [[read books|sat together~~Tom đang đọc sách.]]", "[[at a café~~Có bàn, tách cà phê và mái che.]]", "[[relaxed|happy~~<b>relaxed</b> = thư giãn, thoải mái.]]"]]}},
 {"h": "Exercise 2. Make sentences"},
 {"uj": [["Nancy was_looking_at some_books in_a_bookshop.", "was/were + V-ing: đang xem sách."], ["She bought a_book and paid for_it.", "<b>pay for something</b> = trả tiền cho món gì; quá khứ là paid."],
  ["She was sitting on_a_bench in_the_park.", "was sitting = đang ngồi."], ["Tom came_over and waved_hello_to her.", "<b>wave hello to somebody</b> = vẫy tay chào ai."],
  ["They went to_a_café and sat_down together.", "Hai hành động nối bằng “and”."]]},
 {"h": "Exercise 3. Put the story in order"}, {"rub": "Tap the sentences in the correct order, 1 to 5."},
 {"order": ["<b>One day</b>, Nancy was going to a bookshop because she wanted to buy a book.", "<b>After that</b>, she paid for the book and left the shop. She was really happy.", "<b>Later</b>, she was sitting on a bench in the park.", "<b>Then</b>, Tom came over and waved hello to her.", "<b>Finally</b>, they went to a café and talked about the book. They were relaxed."]},
 {"h": "Exercise 4. Choose the best name for the story"},
 {"mcq": [["The best name for the story is…", "Boring Day at School", "*An Unexpected Meeting", "Lost in the Bookshop", "~<b>unexpected meeting</b> = cuộc gặp bất ngờ: Nancy tình cờ gặp Tom trong công viên."]]},
]
P['ket-a-day14/bai-3'] = [
 {"rub": "Read Emma’s story. Choose the best answer, <b>A, B, C or D</b>."},
 {"split": [[{"p": "<h4>🏕️ Summer camp</h4>"
  "<p><b>1.</b> I’ve just come back from a summer camp I did in Scotland and I’d like to tell you about it. <i data-e=\"1 2\">It was my very first holiday without my family so I was a little worried at first.</i> <i data-e=\"3\">My mother drove me to the airport early in the morning</i> and by quarter to seven I was on the plane by myself.</p>"
  "<p><b>2.</b> The flight lasted one hour and a half. <i data-e=\"4 6\">During the journey, I made friends with another girl, Ida, who was going to the same summer camp.</i> She was from Denmark but <i data-e=\"5\">her English was quite good</i>. When we arrived, we found a young lady waiting for us just outside the airport.</p>"
  "<p><b>3.</b> The summer camp only lasted twelve days, but I did so many things that it seemed much longer. In the morning we could do different activities: <i data-e=\"7\">I really enjoy art so I chose a drawing course</i> and improved my cartoon drawing skills. <i data-e=\"8\">We also did sports I often do</i>, like horse riding, table tennis and football. <i data-e=\"9\">Ida also asked me to join the guitar course so now I can play a few songs.</i></p>"
  "<p><b>4.</b> When I came back a few days ago <i data-e=\"10\">I was glad to see my family again, but I was also a little sad because I was going to miss my new friends</i> from the summer camp. Anyway, <i data-e=\"11\">Ida and I text each other every day</i> and <i data-e=\"12\">she promised she will visit me next month</i>.</p>"}],
  [{"mcq": [
   ["What made this holiday a new experience for Emma?", "She travelled to a country she had never visited.", "*It was the first time she had gone on holiday without her family.", "She stayed away from home for the whole summer.", "She travelled to the airport without any help.", "~“my very <b>first holiday without my family</b>”."],
   ["Why was Emma probably a little worried at first?", "She was going to meet her family at the airport.", "She did not know how to get to the airport.", "She thought the flight would be very long.", "*She had not been on a holiday without her family before.", "~Từ <b>so</b> nối lý do: lần đầu đi không có gia đình nên hơi lo."],
   ["What can we understand about Emma’s journey to the airport?", "*A family member took her there by car early in the morning.", "She travelled there with Ida by public transport.", "Her mother met her at the airport after the flight.", "She went there on foot because it was nearby.", "~“My mother <b>drove</b> me to the airport early in the morning”."],
   ["What happened while Emma was travelling to the camp?", "She met the young lady who was waiting at the airport.", "She decided to change to a different summer camp.", "*She got to know another girl who was going to the same camp.", "She practised speaking English with the flight crew.", "~“I <b>made friends with</b> another girl” = got to know."],
   ["Why is Ida’s English ability mentioned?", "*It suggests that the two girls could communicate quite well.", "It explains why Ida could not join the summer camp.", "It shows that Ida had lived in Scotland for a long time.", "It means Emma had to translate everything for Ida.", "~Tiếng Anh của Ida khá tốt, nên hai bạn nói chuyện được với nhau."],
   ["What do Emma and Ida have in common during the journey?", "They were both travelling with their families.", "*They were both going to attend the same camp.", "They were both returning home to Denmark.", "They were both meeting the same family at the airport.", "~“going to the <b>same summer camp</b>”."],
   ["Why did Emma choose the drawing course?", "She wanted to learn how to play the guitar.", "Her friends told her that it was the easiest course.", "*She already enjoyed art.", "It was the only activity available in the morning.", "~“I really <b>enjoy art so</b> I chose a drawing course”."],
   ["What does Emma say about the sports at the camp?", "They were all new sports that she had never tried.", "She chose them because Ida was interested in them.", "She only watched other students playing them.", "*They included activities she regularly did.", "~“sports I <b>often</b> do” = regularly did."],
   ["What new ability did Emma develop after Ida’s suggestion?", "*She became able to play some songs on the guitar.", "She learned to teach horse riding.", "She improved her table tennis skills.", "She learned to draw portraits of her friends.", "~Ida rủ học guitar, “now I can <b>play a few songs</b>”."],
   ["How did Emma feel when she returned home?", "She was only disappointed because the camp had ended.", "*She was pleased to see her family but sad to leave her new friends.", "She was worried that her family would not recognise her.", "She was angry because Ida could not come home with her.", "~“<b>glad</b> to see my family… but also a little <b>sad</b>”."],
   ["What are Emma and Ida doing to keep in touch?", "They call each other once a month.", "They write letters to the summer camp organiser.", "*They send messages to each other every day.", "They only contact each other when they arrange a visit.", "~“<b>text</b> each other every day” = nhắn tin mỗi ngày."],
   ["When does Ida plan to see Emma again?", "In a few days.", "At the end of the summer camp.", "At the beginning of next year.", "*During the month after Emma’s return.", "~“she will visit me <b>next month</b>”."]]}]]},
]
P['ket-a-day14/bai-4'] = [
 {"rub": "Read Emma’s article. For each question, choose <b>A, B or C</b>."},
 {"split": [[{"p": "<h4>Summer camp in Edinburgh</h4><p><i>by Emma Lee, age 12</i></p><img class=\"lside\" src=\"../assets/tranh/edinburgh.jpg\" alt=\"Edinburgh\">"
  "<p>I’ve just come back from a summer camp I did in Scotland and I’d like to tell you about it. <i data-e=\"1\">It was my very first holiday without my family so I was a little worried at first.</i> My mother drove me to the airport early in the morning and by quarter to seven I was on the plane by myself.</p>"
  "<p>The flight lasted one hour and a half. <i data-e=\"2\">During the journey, I made friends with another girl, Ida</i>, who was going to the same summer camp. She was from Denmark but her English was quite good. When we arrived, we found a young lady waiting for us just outside the airport.</p>"
  "<p><i data-e=\"3\">The summer camp only lasted twelve days</i>, but I did so many things that it seemed much longer. In the morning we could do different activities: I really enjoy art so I chose a drawing course and improved my cartoon drawing skills. We also did sports I often do, like horse riding, table tennis and football. <i data-e=\"4\">Ida also asked me to join the guitar course so now I can play a few songs.</i></p>"
  "<p>When I came back a few days ago I was glad to see my family again, but I was also a little sad because I was going to miss my new friends from the summer camp. Anyway, Ida and I text each other every day and <i data-e=\"5\">she promised she will visit me next month</i>.</p>"}],
  [{"mcq": [
   ["How did Emma feel about leaving?", "*a bit scared about travelling alone", "glad that she was going to a new country", "bored because she didn’t like travelling by plane", "~“a little <b>worried</b>” vì là chuyến đi đầu tiên không có gia đình."],
   ["What did Emma do during the journey?", "She chatted with her best friend, who was going to the same summer camp.", "*She started talking to somebody on the plane.", "She met a young lady who worked at the airport.", "~Emma <b>made friends with another girl</b> trên máy bay. Ida là bạn mới, chưa phải bạn thân."],
   ["How long did Emma’s stay at the summer camp last?", "a few days", "*less than two weeks", "20 days", "~<b>twelve days</b> (12 ngày) ít hơn hai tuần (14 ngày)."],
   ["Which new things did Emma learn at the summer camp?", "*to play a musical instrument", "to draw cartoons", "to play several sports", "~Emma mới học <b>guitar</b>. Vẽ tranh thì chỉ giỏi hơn (improved), thể thao thì vẫn thường chơi."],
   ["What’s Emma planning to do in the future?", "She’s going to a summer camp again next summer.", "She’s going to text her new friend every day.", "*She’s going to meet Ida soon.", "~Ida hứa sang thăm <b>tháng sau</b>. Việc nhắn tin mỗi ngày thì hai bạn đang làm rồi."]]}]]},
]
P['ket-a-day14/bai-5'] = [
 {"rub": "Read the grammar notes. Then choose the correct answer, <b>A, B, C or D</b>."},
 {"tip": "<table><tr><th>Cấu trúc</th><th>Cách dùng và ví dụ</th></tr>"
  "<tr><td>1. glad to hear (that) + clause</td><td>Vui khi nghe / biết tin rằng… · <i>I’m glad to hear you like your new school.</i></td></tr>"
  "<tr><td>2. Comparative + than</td><td>adj ngắn-er + than / more + adj dài + than · <i>Is it bigger than your old school?</i></td></tr>"
  "<tr><td>3. in / after + a few months</td><td>in a few months = trong vài tháng nữa (tính từ hiện tại); after a few months = sau vài tháng</td></tr>"
  "<tr><td>4. Be + adjective (câu hỏi)</td><td>Am / Is / Are + S + adj…? · <i>Are you hungry?</i></td></tr>"
  "<tr><td>5. a lot of + N</td><td>Nhiều… (N số nhiều hoặc không đếm được) · <i>There are a lot of students.</i></td></tr>"
  "<tr><td>6. send + someone + something</td><td>Gửi cho ai cái gì · <i>Send him a card.</i></td></tr>"
  "<tr><td>7. have to + V0</td><td>Phải làm gì · <i>We have to go now. / She has to work today.</i></td></tr></table>"},
 {"mcq": [
  ["I’m glad ____ you are enjoying your new school in Paris.", "hear", "*to hear", "hearing", "heard", "~<b>glad to hear</b> = vui khi biết tin."],
  ["Your new classroom is ____ than our old classroom in Bristol.", "large", "largest", "more large", "*larger", "~“large” là tính từ ngắn: <b>larger than</b>."],
  ["Don’t worry! Speaking French will get easier ____ a few months.", "*in", "on", "at", "of", "~<b>in a few months</b> = trong vài tháng nữa."],
  ["____ your new classmates friendly and helpful?", "Do", "Is", "*Are", "Does", "~Sau chủ ngữ là tính từ nên dùng <b>be</b>; classmates số nhiều nên dùng <b>Are</b>."],
  ["Do the teachers give you ____ homework every week?", "a lot", "*a lot of", "lot of", "many a", "~<b>a lot of</b> + homework (không đếm được)."],
  ["Please send ____ some pictures of your new school soon!", "I", "my", "mine", "*me", "~<b>send + someone</b>: sau động từ dùng tân ngữ <b>me</b>."],
  ["It’s getting late, so I ____ go home now.", "*have to", "has to", "having to", "am have to", "~Chủ ngữ “I” nên dùng <b>have to</b>."],
  ["We were very glad ____ that you arrived safely yesterday.", "hear", "heard", "*to hear", "hearing", "~<b>glad to hear that…</b>"],
  ["Snowboarding is ____ than skiing for many young people.", "exciting", "*more exciting", "most exciting", "much exciting", "~“exciting” là tính từ dài: <b>more exciting than</b>."],
  ["____ a few months, she felt completely at home in the new city.", "At", "On", "Between", "*After", "~Câu ở quá khứ (felt) nên dùng <b>After a few months</b> = sau vài tháng."],
  ["____ the new library at your school big and modern?", "*Is", "Are", "Do", "Does", "~library số ít + tính từ (big, modern) nên dùng <b>Is</b>."],
  ["There are ____ interesting clubs you can join after class.", "much", "lot", "*a lot of", "a little", "~clubs số nhiều: <b>a lot of</b> clubs."],
  ["Could you send ____ the link to the online timetable?", "*us", "our", "we", "ours", "~Sau “send” dùng tân ngữ <b>us</b>."],
  ["My mother ____ work this afternoon, so she can’t drive us.", "have to", "*has to", "is have to", "having to", "~My mother = she nên dùng <b>has to</b>."],
  ["This English exercise is ____ than the one we did yesterday.", "easy", "easiest", "*easier", "more easy", "~easy đổi y thành i rồi thêm -er: <b>easier than</b>."]]},
]
P['ket-a-day14/bai-6'] = [
 {"rub": "Read Andrew’s email. Write <b>ONE</b> word for each gap."},
 {"ex": "I’m glad to hear <b>that</b> you like your new school in Paris."},
 {"p": "<h4>📧 Email</h4><p><b>From:</b> Andrew · <b>To:</b> Sylvia</p><p>Hi Sylvia,</p>"
  "<p>I’m glad to hear that you like your new school in Paris. What’s it like? Is it bigger {{than~~So sánh hơn: bigger <b>than</b>.}} your old school here in Bristol? It must be hard to listen to everyone speak French all the time, but I’m sure it will get easier {{in|after~~<b>in a few months</b> = trong vài tháng nữa (after cũng được).}} a few months.</p>"
  "<p>{{Are~~classmates số nhiều + tính từ friendly nên dùng <b>Are</b>.}} your new classmates friendly? What about the teachers? Do they give you a {{lot~~<b>a lot of homework</b> = nhiều bài tập.}} of homework? Send {{me|us~~<b>send me</b> = gửi cho mình.}} some pictures, please!</p>"
  "<p>Well, I {{have|need~~<b>have to go</b> = phải đi.}} to go now.</p><p>Write soon!<br>Andrew</p>"},
]
P['ket-a-day14/bai-7'] = [
 {"rub": "Listen to five short recordings. For each question, choose <b>A, B or C</b>."}, {"yt": "UIK7u6iq1nA"},
 {"mcq": [
  ["You will hear a boy and a girl talking about a teacher, Ms Thompson. What does she teach?", "History", "Maths", "*Geography", "~Các bạn học về <b>countries</b> và <b>capital cities</b> nên đó là môn Địa lý."],
  ["You will hear a girl talking about her favourite sport. What sport is it?", "going to the gym", "*snowboarding", "skiing", "~“there’s <b>nothing better than snowboarding</b>”. Trượt tuyết (skiing) thì bạn ấy thấy hơi chán."],
  ["You will hear a boy talking with his mother. What does she want him to do?", "*make sandwiches for the trip", "buy some drinks for the day after", "take some books to the library", "~“here’s what you need to <b>make the sandwiches</b>”. Nước uống và sách thì bạn ấy làm xong rồi."],
  ["You will hear a football coach talking to one of the players. When is the next match?", "Monday", "*Thursday", "Friday", "~“We’re playing against Gillford Junior High on <b>Thursday</b>”. Thứ Hai chỉ là buổi tập."],
  ["You will hear two friends talking about what they will do tomorrow. What will the weather be like?", "cloudy", "rainy", "*sunny", "~Dự báo thời tiết nói chắc chắn trời <b>sunny</b>."]]},
]
P['ket-a-day14/bai-8'] = [
 {"rub": "Listen and complete each gap with a word from the word bank. Use each word once."}, {"yt": "JShK_NxrSRg"},
 {"bank": ["drinks", "rain", "winter", "skiing", "quarter", "explains", "cycling", "capital", "sunny", "boring", "bought", "history", "library", "interesting", "Tuesday", "practice", "forecast", "remember", "Thursday", "train", "yellow", "sandwiches", "snowboarding", "countries", "bike"]},
 {"p": "<h4>Recording 1 · Ms Thompson</h4>" + sp("A", "So what do you think about Ms Thompson?")
  + sp("B", "I really like the way she [[explains~~<b>explain things</b> = giải thích; she nên thêm -s.]] things. I mean, we’ve already found out lots of [[interesting~~<b>interesting things</b> = những điều thú vị.]] things about the [[countries~~<b>countries</b> = các quốc gia.]] we’re studying this term and not just learning about the [[capital~~<b>capital cities</b> = các thủ đô.]] cities. She also likes telling us about the [[history~~<b>history</b> = lịch sử của các nước.]] of these countries or what foods you can eat there.")
  + sp("A", "I suppose you’re right. Though I still prefer our Maths teacher’s lessons.")},
 {"p": "<h4>Recording 2 · A favourite sport</h4><p>I love all [[winter~~<b>winter sports</b> = các môn thể thao mùa đông.]] sports. I tried [[skiing|snowboarding~~<b>skiing</b> = trượt tuyết bằng hai ván.]] last winter and I really enjoyed it at first but then it got a bit [[boring~~<b>boring</b> = chán.]]. In my opinion, there’s nothing better than [[snowboarding|skiing~~<b>snowboarding</b> = trượt tuyết bằng một ván.]]. Of course, you need to be fit and it’s easier to get hurt. That’s why I always [[train~~<b>train at the gym</b> = tập luyện ở phòng gym.]] at the gym for a month before I go to the mountains.</p>"},
 {"p": "<h4>Recording 3 · Tomorrow’s trip</h4>" + sp("Boy", "Hi, Mum, I’m back.")
  + sp("Mum", "Did you [[remember~~<b>remember to do</b> = nhớ làm gì.]] to take the books back to the [[library~~Trả sách về <b>library</b> (thư viện).]]?")
  + sp("Boy", "Sure, and I’ve [[bought~~<b>I’ve bought</b> = con đã mua (V3 của buy).]] the [[drinks~~<b>drinks</b> = đồ uống.]] for tomorrow’s trip as well.")
  + sp("Mum", "OK, here’s what you need to make the [[sandwiches~~<b>make sandwiches</b> = làm bánh mì kẹp.]]. I can’t do that as I have to work this afternoon.") + sp("Boy", "OK, see you later Mum.")},
 {"p": "<h4>Recording 4 · The football coach</h4><p>Henry, don’t forget that this week football [[practice~~<b>football practice</b> = buổi tập bóng đá.]] is at a [[quarter~~<b>a quarter to five</b> = 5 giờ kém 15.]] to five on Monday, not on [[Tuesday~~Buổi tập là thứ Hai, <b>không phải</b> thứ Ba.]]. We’re playing against Gillford Junior High on [[Thursday~~<b>Thursday</b> là ngày thi đấu.]] at the same place where we played our last game on Sunday. Don’t forget to bring our team’s new [[yellow~~<b>yellow T-shirts</b> = áo thun màu vàng.]] T-shirts, of course.</p>"},
 {"p": "<h4>Recording 5 · Plans for tomorrow</h4>" + sp("A", "Shall we go for a [[bike~~<b>go for a bike ride</b> = đi dạo bằng xe đạp.]] ride tomorrow?")
  + sp("B", "I don’t know. I think it might [[rain~~<b>might + động từ</b>: có thể sẽ mưa.]] tomorrow...")
  + sp("A", "No, I don’t think so. The weather [[forecast~~<b>weather forecast</b> = dự báo thời tiết.]] said it’s definitely going to be [[sunny~~<b>sunny</b> = nắng.]].")
  + sp("B", "OK, let’s try it. The last time we went, it started raining while we were [[cycling~~<b>while we were cycling</b> = trong lúc đang đạp xe.]], but it stopped after a few minutes.") + sp("A", "Right, see you tomorrow then!")},
]
P['ket-a-day15-16/bai-5'] = [
 {"rub": "Read the text. For each gap, choose <b>A, B or C</b>."},
 {"split": [[{"p": "<h4>🍲 A family meal</h4>"
  "<p>At weekends, my family enjoys cooking together. My mother usually ((buy|*buys|buying~~My mother = she nên động từ thêm -s: <b>buys</b>.)) fresh vegetables from the market. First, she cuts them into small pieces and puts them in a large ((*bowl|bookshelf|mirror~~<b>bowl</b> = cái tô; bookshelf là kệ sách, mirror là cái gương.)).</p>"
  "<p>Then she asks me to ((borrow|arrive|*add~~<b>add salt to</b> = cho thêm muối vào.)) some salt to the soup. We also prepare ((*some|any|a~~“rice” không đếm được, câu khẳng định nên dùng <b>some</b>.)) rice to eat with the meal. My father makes a fresh salad with tomatoes and onions.</p>"
  "<p>After dinner, my brother and I ((look after|return|*wash up~~<b>wash up</b> = rửa chén; câu sau có “when they are clean”.)) the plates. We put them away in the cupboard when they are clean. Eating at home is good for our ((healthy|*health|healthily~~Sau “our” cần danh từ: <b>health</b> = sức khỏe.)) because we can choose fresh food.</p>"}], []]},
]
P['ket-a-day15-16/bai-6'] = [
 {"rub": "Read Emma’s message. Write <b>ONE</b> word for each gap."},
 {"p": "<h4>📧 New message</h4><p><b>From:</b> Emma · <b>To:</b> Mia</p><p>Hi Mia,</p>"
  "<p>I’m having a small dinner at home on Saturday. Would you like to come? Mum is making {{some|a~~“soup” không đếm được nên dùng <b>some</b>.}} delicious soup and some sandwiches.</p>"
  "<p>Can you help me {{in~~<b>in the kitchen</b> = trong bếp.}} the kitchen before everyone arrives? There {{is|'s~~“a big table” là số ít nên dùng <b>There is</b>.}} a big table next to the window, so we can all sit together.</p>"
  "<p>Please tell me {{if|whether~~<b>tell me if…</b> = cho mình biết bạn có đến được không.}} you can come by Friday. The dinner starts {{at~~Trước giờ cụ thể dùng <b>at</b>: at 6.30.}} 6.30, but you can arrive earlier.</p>"
  "<p>I’m looking forward to seeing you and eating {{with~~<b>eat with somebody</b> = ăn cùng ai.}} you.</p><p>See you soon,<br>Emma</p>"},
]
