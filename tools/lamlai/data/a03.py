"""KET A Day 8–11"""
P = {}
def sp(n, t): return f"<p><b>{n}:</b> {t}</p>"
P['ket-a-day8-9/bai-3'] = [
 {"rub": "Read the grammar box. Then put the words in the correct order."},
 {"tip": "<table><tr><th>Rule</th><th>Example</th></tr><tr><td>1. Before ordinary verbs</td><td>I <b>usually</b> read books before bedtime.</td></tr><tr><td>2. After the verb <b>be</b></td><td>She is <b>always</b> cheerful and happy.</td></tr><tr><td>3. Between don’t / doesn’t and the main verb</td><td>He doesn’t <b>often</b> eat sweets.</td></tr><tr><td>4. Frequency expressions at the end</td><td>We visit Grandma <b>twice a month</b>.</td></tr></table><p>📌 always (100%) – usually (80%) – often (60%) – sometimes (40%) – never (0%)</p>"},
 {"uj": [["I always listen_to_songs after_school.", "<b>always</b> đứng trước động từ thường “listen”."],
  ["My_sister is usually interested_in taking_photos.", "<b>usually</b> đứng sau động từ to be “is”."],
  ["We go_to_concerts twice_a_year.", "Cụm <b>twice a year</b> đứng cuối câu."],
  ["My_brother never plays computer_games before_doing_his_homework.", "<b>never</b> đứng trước động từ thường “plays”."],
  ["They are sometimes worried before_competitions.", "<b>sometimes</b> đứng sau “are”."],
  ["I don’t often watch_films on_weekdays.", "<b>often</b> đứng giữa don’t và động từ chính."],
  ["Our_Music_Club meets every_Friday.", "Cụm <b>every Friday</b> đứng cuối câu."],
  ["Sarah usually takes_photos of_nature.", "<b>usually</b> đứng trước “takes”."],
  ["My_friends_and_I go_camping once_a_year.", "Cụm <b>once a year</b> đứng cuối câu."],
  ["He is never late for_Music_Club.", "<b>never</b> đứng sau “is”."]]},
]
P['ket-a-day8-9/bai-4'] = [
 {"rub": "You will hear five short recordings. Complete each script with words from the word bank. Use each word once."},
 {"yt": "1xmQ-hlNSR8"},
 {"bank": ["countryside", "booking", "scary", "hall", "sunny", "adventure", "fresh", "tomorrow", "awful", "downloaded", "enjoyable", "outside", "tight", "message", "regularly"]},
 {"p": "<h4>Recording 1 · A film</h4><p><i>Two friends are talking about a film they’ve just seen. What type of film was it?</i></p>"
  + sp("Boy", "I really liked that film.")
  + sp("Girl", "Me too! Usually I prefer [[adventure~~<b>adventure stories</b> = truyện phiêu lưu.]] stories, and I’ve never liked [[scary~~<b>scary films</b> = phim đáng sợ; bạn trai nói “fun to be frightened”.]] films before, but that one was great – really [[enjoyable~~<b>enjoyable</b> = thú vị, đáng xem.]].")
  + sp("Boy", "I know! It’s strange, isn’t it, that we think it’s fun to be frightened.") + sp("Girl", "Yeah, that’s funny, isn’t it? But we only like it when we know it’s not real.")},
 {"p": "<h4>Recording 2 · A camping trip</h4><p><i>A boy is talking about a camping trip. Who did he go camping with?</i></p>"
  "<p>We had a great time camping. The weather was good, so my uncle and I cooked [[outside~~<b>cook outside</b> = nấu ăn ngoài trời vì thời tiết đẹp.]] every day. His cooking isn’t as good as my mum’s, but it’s OK. Because it was [[sunny~~Ban ngày <b>sunny</b> (nắng) nên ban đêm vẫn ấm.]] during the day, it was still quite warm at night, too. I’m lucky – I’ve never been camping when it’s rainy. My brother has. He says it’s [[awful~~<b>awful</b> = tệ, kinh khủng (cắm trại lúc mưa).]]!</p>"},
 {"p": "<h4>Recording 3 · Basketball lessons</h4><p><i>James is talking to his mother about basketball lessons. What does James ask his mother to do?</i></p>"
  + sp("Mum", "Did you see the information about your basketball lessons, James?")
  + sp("James", "Yeah – thanks for [[booking~~<b>thanks for + V-ing</b>; book lessons = đăng ký buổi học.]] those, Mum. I read the information so I know when the lessons start.")
  + sp("Mum", "Yes – next week! Do you need new T-shirts and shorts?")
  + sp("James", "Mm. I have some shorts, but they’re a bit [[tight~~<b>tight</b> = chật.]]. Can you get me some new ones?") + sp("Mum", "Yes, I’ll do that [[tomorrow~~<b>tomorrow</b> = ngày mai (I’ll = tương lai).]].")},
 {"p": "<h4>Recording 4 · Dance practice</h4><p><i>Two friends are discussing a practice for their dance group. What do they still need to do?</i></p>"
  + sp("Boy", "Is everything ready for dance practice tomorrow?") + sp("Girl", "Nearly. I’ve [[downloaded~~<b>download a video</b> = tải video về máy.]] a video of the dance we chose on my phone.")
  + sp("Boy", "Great! We picked a good one! Mr. Davies has agreed that we can use the [[hall~~<b>hall</b> = hội trường, chỗ rộng để nhảy.]], so we have somewhere to dance.")
  + sp("Girl", "Good. One more thing – I’m not sure if everyone knows what time to come.") + sp("Boy", "OK. I’ll send a [[message~~<b>send a message</b> = gửi tin nhắn.]].")},
 {"p": "<h4>Recording 5 · Horse riding</h4><p><i>A girl is talking about horse riding. Why does she like horse riding?</i></p>"
  "<p>I started horse riding last year. I didn’t really know anything about horses before, but my friend goes riding, and she invited me to go with her. I go [[regularly~~<b>regularly</b> = thường xuyên, đều đặn.]] now. It’s really fun. It’s great to be out in the [[countryside~~<b>in the countryside</b> = ở vùng quê.]], in the [[fresh~~<b>fresh air</b> = không khí trong lành.]] air – much better than being in a sports centre.</p>"},
]
P['ket-a-day8-9/bai-5'] = [
 {"rub": "Read the text. For each gap, choose <b>A, B or C</b>."},
 {"split": [[{"p": "<h4>📷 My favourite hobby</h4>"
  "<p>My name is Lucy and I really enjoy taking photos. Last year, I ((went|*joined|arrived~~<b>join a club</b> = tham gia câu lạc bộ. “went” và “arrived” cần giới từ đi sau.)) a photography club at my school because I wanted to learn how to use a camera.</p>"
  "<p>At first, I wasn’t very good at it, but my teacher gave me some useful ((*advice|homework|messages~~<b>useful advice</b> = lời khuyên hữu ích.)). Now I often take photos of flowers, birds and other things in ((countryside|kitchen|*nature~~<b>in nature</b> = trong thiên nhiên, không cần “the”. “countryside” và “kitchen” phải có “the”.)). I usually go to the park with my friends at weekends to practise.</p>"
  "<p>Our club meets twice a week, and we sometimes have small competitions. Last month, I entered a photo ((*competition|club|concert~~<b>enter a competition</b> = tham gia cuộc thi; phía sau có “win” và “judges”.)) for the first time. I didn’t win, but I was very happy because the judges liked my pictures.</p>"
  "<p>My best friend is also ((afraid|*interested|worried~~<b>interested in</b> = quan tâm, thích.)) in photography. She often comes with me, and we help each other. I hope we can ((teach|tell|*learn~~<b>learn more about</b> = học thêm về.)) more about photography this year.</p>"}], []]},
]
P['ket-a-day8-9/bai-6'] = [
 {"rub": "Read Emma’s email. Write <b>ONE</b> word for each gap."},
 {"ex": "I’m writing <b>about</b> the new photography club at our school."},
 {"p": "<h4>📧 Photography Club</h4><p><b>From:</b> Emma · <b>To:</b> Lily</p><p>Hi Lily,</p>"
  "<p>I’m writing about the new photography club at our school. Thanks so {{much~~<b>Thanks so much for…</b> = cảm ơn rất nhiều vì.}} for telling me you want to join.</p>"
  "<p>Why don’t you come to the club {{after|before~~<b>after school</b> = sau giờ học (before school cũng đúng ngữ pháp).}} school on Fridays? We {{usually|often|always|sometimes|can|will~~Trước động từ “take” cần trạng từ chỉ mức độ thường xuyên: <b>usually / often / always / sometimes</b>.}} take photos in the park and learn how to use a camera.</p>"
  "<p>My friend Mia is also interested {{in~~<b>interested in</b> = thích, quan tâm.}} photography. There {{are~~“lots of flowers and birds” là số nhiều nên dùng <b>There are</b>.}} lots of beautiful flowers and birds in the park. I think it will be a great way to spend time {{together|outside|outdoors~~<b>spend time together</b> = dành thời gian bên nhau.}} and make new friends.</p><p>See you on Friday!<br>Emma</p>"},
]
P['ket-a-day10-11/bai-4'] = [
 {"rub": "Put the words in the correct order to make sentences or questions."},
 {"tip": "💡 <b>Check your work:</b><ul><li>Start questions with Do / Does or Would.</li><li>like / enjoy / prefer + V-ing</li><li>Would you like + <b>to</b> + verb?</li><li>adjective + preposition + V-ing (<i>keen on swimming</i>)</li></ul>"},
 {"uj": [["Do you like listening_to_music?", "Do + you + like + V-ing."], ["Would you like to join our_school_club?", "<b>Would you like to</b> + động từ nguyên mẫu: lời mời."],
  ["My_sister enjoys taking_photos.", "<b>enjoy + V-ing</b>."], ["He is good at playing_basketball.", "<b>good at + V-ing</b> = giỏi việc gì."],
  ["Do your_friends like trying_new_food?", "Do + chủ ngữ số nhiều + like + V-ing."], ["Would you like to come to_the_cinema?", "<b>Would you like to</b> + động từ nguyên mẫu."],
  ["I’m interested in learning_English.", "<b>interested in + V-ing</b>."], ["My_brother is terrible at dancing.", "<b>terrible at + V-ing</b> = rất dở việc gì."],
  ["I prefer reading_books to watching_films.", "<b>prefer A to B</b> = thích A hơn B."], ["Would they like to go_camping?", "Would + chủ ngữ + like to + động từ."]]},
]
P['ket-a-day10-11/bai-5'] = [
 {"rub": "Read the interview with Kris. For each question, choose <b>A, B or C</b>."},
 {"split": [[{"p": "<h4>🎨 A young painter</h4><p>Kris Davies started painting when he was 12. He’s now 15, and has a website of his own paintings. Our journalist Tamara Yafai went to meet him.</p>"
  "<p><b>How did you become interested in painting, Kris?</b><br>It’s strange. My mother’s a painter – you can see her best paintings on her website – but I’ve never been interested in the type of paintings she does. Then, a few years ago, <i data-e=\"1\">my sister asked me to paint a card for a friend’s birthday</i>. <i data-e=\"2\">Her friend loved it</i>, and I haven’t stopped painting ever since.</p>"
  "<p><b>What happened next?</b><br>About a year later, I decided to enter a painting competition. I wanted to use my mum’s brushes, but <i data-e=\"3\">she was using them all the time</i>. So <i data-e=\"4\">my uncle bought me some</i>, which were fantastic. I came first in that competition!</p>"
  "<p><b>Where do your ideas come from?</b><br><i data-e=\"5\">Seeing different places is really interesting. They help me think of new things to paint.</i> Often <i data-e=\"6\">I use my phone to film places I see, to help me remember them</i>. People have given me beautiful books of paintings, but they don’t help me get new ideas.</p>"
  "<p><b>What type of painting are you interested in?</b><br>Well, all my favourite artists paint people. But I love animals and being in the countryside, so <i data-e=\"7\">I hope to be a painter of nature</i>. <i data-e=\"8\">I’ve tried painting buildings. That was too hard for me.</i></p>"
  "<p><b>Do you have any advice for other young painters?</b><br><i data-e=\"9\">The best painters never stop painting. That’s how they become so good</i>, and it’s how you will get better. Also, <i data-e=\"10\">remember to ask other people what they think of your paintings</i> – even if you don’t like what they say.</p>"}],
  [{"mcq": [
   ["How did Kris first become interested in painting?", "He saw some interesting paintings online.", "A member of his family is a painter.", "*He painted something for a friend.", "~Kris vẽ thiệp sinh nhật cho một người bạn (của chị/em gái). Mẹ là họa sĩ nhưng Kris không thích kiểu tranh của mẹ."],
   ["What happened after Kris painted the birthday card?", "*His sister’s friend liked the card.", "His mother showed him how to paint.", "He decided to make a painting website.", "~“Her friend <b>loved it</b>”."],
   ["Why didn’t Kris use his mother’s brushes?", "He thought they were not very good.", "*His mother was using them frequently.", "He wanted to buy a different kind himself.", "~“she was using them <b>all the time</b>” = mẹ dùng suốt."],
   ["What did Kris’s uncle do?", "He gave Kris some money for the competition.", "He helped Kris practise for the competition.", "*He bought Kris some painting brushes.", "~“my uncle <b>bought me some</b>” – some = some brushes."],
   ["What gives Kris ideas for his paintings?", "*Visiting and looking at different places.", "Reading books about other painters.", "Watching videos made by other artists.", "~“<b>Seeing different places</b>… help me think of new things to paint”. Sách tranh thì không giúp."],
   ["Why does Kris film places with his phone?", "He wants to share the videos with artists.", "*The videos help him remember the places.", "He uses the videos to make painting lessons.", "~“to help me <b>remember</b> them”."],
   ["What kind of painter does Kris hope to become?", "A painter who mainly paints buildings.", "A painter who mainly paints people.", "*A painter who paints the natural world.", "~“a painter of <b>nature</b>” = the natural world."],
   ["Why does Kris not choose to paint buildings?", "*He found painting buildings too difficult.", "He thinks buildings are not interesting.", "He prefers painting buildings outdoors.", "~“That was <b>too hard</b> for me” = too difficult."],
   ["According to Kris, how can young painters improve?", "By buying better painting equipment.", "*By continuing to practise painting.", "By painting only the things they enjoy.", "~“The best painters <b>never stop painting</b>”."],
   ["What does Kris advise young painters to do?", "*Ask other people for their opinions.", "Only listen to comments they agree with.", "Avoid showing their paintings to others.", "~“ask other people <b>what they think</b> of your paintings”."]]}]]},
]
P['ket-a-day10-11/bai-6'] = [
 {"rub": "Read Hasan’s letter. For each gap, choose <b>A, B or C</b>."},
 {"split": [[{"p": "<h4>💌 A letter from Hasan</h4><p>Hi Alex,</p>"
  "<p>My name ((am|*is|are~~“My name” là số ít nên dùng <b>is</b>.)) Hasan and I ((*am|is|are~~“I” luôn đi với <b>am</b>.)) 13 years old. I ((has|*have|am~~<b>I have got</b> = tôi có.)) got two older sisters. ((They|Them|*Their~~Trước danh từ “names” cần tính từ sở hữu <b>Their</b> (của họ).)) names are Ayla and Zeynep. Ayla is 16 and ((*she|her|they~~Làm chủ ngữ, chỉ Ayla (nữ): <b>she</b>.)) likes listening to music. Zeynep is 14. I often go out with ((they|*them|their~~Sau giới từ “with” dùng đại từ tân ngữ <b>them</b>.)) at the weekend.</p>"
  "<p>I love music, too. I usually ((*listen|listens|listening~~“I” + động từ nguyên mẫu: <b>listen</b> to music.)) to music after school. I want ((for|*to|at~~<b>want to</b> + động từ.)) learn to play the guitar, but I can’t play it yet. My sisters and I have got a music club at school. We meet ((one|*once|first~~<b>once a week</b> = một lần một tuần.)) a week, on Fridays. ((They|Their|*There~~<b>There are</b> = có (nhiều).)) are lots of friendly students in the club, and our teacher is very nice.</p>"
  "<p>At the weekend, I sometimes go to the cinema. I like ((*it|them|they~~“the cinema” là số ít nên thay bằng <b>it</b>.)) very much because I can watch exciting films there. My best friend is Tom. I often tell ((he|*him|his~~Tom là nam, đứng sau động từ “tell” nên dùng tân ngữ <b>him</b>.)) about my hobbies, and he tells me about ((he|him|*his~~Trước danh từ “favourite sports” dùng <b>his</b> (của bạn ấy).)) favourite sports. He has got a new football, and I sometimes play with ((*it|its|them~~“a new football” là một quả bóng (số ít) nên thay bằng <b>it</b>.)) in the park.</p>"
  "<p>What about you? Have you got any brothers or sisters? What do you like doing in your free time? Please write soon and tell me ((with|*about|for~~<b>tell somebody about something</b> = kể cho ai nghe về điều gì.)) your family.</p><p>Best wishes,<br>Hasan</p>"}], []]},
]
