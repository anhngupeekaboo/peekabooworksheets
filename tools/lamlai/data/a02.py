"""KET A Day 5–7"""
P = {}
def sp(n, t): return f"<p><b>{n}:</b> {t}</p>"
P['ket-a-day5-6/bai-1'] = [
 {"rub": "Listen to Simon and Amanda. Complete the script with words from the word bank. Use each word once."},
 {"audio": "../assets/audio/simon.mp3"},
 {"bank": ["because", "really", "early", "boat", "half", "wakes", "leave", "island", "another", "twelve", "finishes", "near", "dinner", "interesting", "longer"]},
 {"p": "<h4>Simon’s school day</h4>"
  + sp("Amanda", "Hi, Simon! How are you?") + sp("Simon", "Oh hi, Amanda! I’m tired!")
  + sp("Amanda", "Me too! I go to sleep [[really~~<b>really late</b> = rất muộn, đứng trước tính từ / trạng từ.]] late [[because~~<b>because</b> = bởi vì, nêu lý do ngủ muộn.]] my brother watches TV in his room, and I can hear it.")
  + sp("Simon", "Oh, that’s a shame! But you don’t have to get up really [[early~~<b>get up early</b> = dậy sớm.]], like I do!")
  + sp("Amanda", "Get up really early? Why’s that?")
  + sp("Simon", "I take the [[boat~~<b>take the boat</b> = đi thuyền; Simon sống trên đảo.]] to school now. It goes at [[half~~<b>half past seven</b> = 7 giờ rưỡi.]] past seven, so Mum [[wakes~~<b>wake somebody up</b> = đánh thức ai dậy; Mum = she nên thêm -s.]] us up at a quarter past six. We have breakfast and [[leave~~<b>leave home</b> = rời khỏi nhà.]] home at seven.")
  + sp("Amanda", "So you’ve changed schools?")
  + sp("Simon", "Yes. The school on our [[island~~<b>island</b> = hòn đảo.]] is for six to eleven year olds. Now I’m [[twelve~~Trường cũ chỉ nhận đến 11 tuổi, nên giờ Simon 12 tuổi.]], I go to school on [[another~~<b>another island</b> = một hòn đảo khác.]] island with my sister Tanya. She’s fourteen now.")
  + sp("Amanda", "Oh. What about getting home?")
  + sp("Simon", "The boat goes two hours after school [[finishes~~<b>school finishes</b> = tan học.]]. Mum’s sister lives [[near~~<b>near the school</b> = gần trường.]] the school so we have [[dinner~~<b>have dinner</b> = ăn tối.]] there.")
  + sp("Amanda", "So that’s your school day! It’s not like mine – much more [[interesting~~So sánh hơn với tính từ dài: <b>more interesting</b>.]] – and [[longer~~<b>longer</b> = dài hơn (long + -er).]]!")
  + sp("Simon", "It’s what everyone my age on the island does.")
  + sp("Amanda", "Some people probably think it’s fun, or even exciting, but I don’t like boats.") + sp("Simon", "Well, it’s the only way!")},
]
P['ket-a-day5-6/bai-2'] = [
 {"rub": "Listen to Kelly and her mum. Complete the script with words from the word bank. Use each word once."},
 {"audio": "../assets/audio/kelly.mp3"},
 {"bank": ["Thursday", "music", "before", "lesson", "dance", "cheaper", "spoke", "there", "missing", "bookshop", "next", "library", "late", "teacher", "August"]},
 {"p": "<h4>Kelly’s singing lessons</h4>"
  + sp("Mum", "Kelly, I [[spoke~~<b>spoke to</b> = nói chuyện với (quá khứ của speak), vì có “last night”.]] to your singing teacher last night. You haven’t got a [[lesson~~<b>singing lesson</b> = buổi học hát.]] this week.")
  + sp("Kelly", "OK, so when’s my [[next~~<b>next lesson</b> = buổi học tiếp theo.]] lesson?")
  + sp("Mum", "It’ll be on the 15th of [[August~~Phía sau có “the 8th of August” nên đây cũng là tháng 8.]] – you’re [[missing~~<b>miss a lesson</b> = nghỉ, lỡ một buổi học.]] this week, which is the 8th of August, and on the 22nd of August, your [[teacher~~Người vắng mặt (away) là cô giáo dạy hát.]]’s away again.")
  + sp("Kelly", "Right.") + sp("Mum", "She said you need a new [[music~~<b>music book</b> = sách nhạc.]] book, too.") + sp("Kelly", "Oh, OK. Where can we get that?")
  + sp("Mum", "Well, they haven’t got any music at the [[library~~<b>library</b> = thư viện.]], I’ve looked [[before~~<b>I’ve looked before</b> = mẹ đã tìm trước đây rồi.]]. The [[bookshop~~<b>bookshop</b> = nhà sách, được so với music shop.]]’s [[cheaper~~So sánh hơn vì có “than”: <b>cheaper than</b>.]] than the music shop, so we’ll get it [[there~~<b>there</b> = ở đó (ở nhà sách).]].")
  + sp("Kelly", "OK.") + sp("Mum", "Which day shall we go?")
  + sp("Kelly", "How about [[Thursday~~Thứ Ba và thứ Tư đều bận nên Kelly chọn thứ Năm.]]? You work [[late~~<b>work late</b> = làm việc đến muộn.]] on Tuesdays and I’ve got [[dance~~<b>dance club</b> = câu lạc bộ nhảy.]] club on Wednesday.")},
]
P['ket-a-day5-6/bai-3'] = [
 {"rub": "Read the text. For each gap, choose <b>A, B or C</b>."},
 {"split": [[{"p": "<h4>Kelly’s singing lessons</h4>"
  "<p>Kelly’s mum ((*spoke|told|said~~<b>spoke to somebody</b> = nói chuyện với ai. “told” đi liền với người, không có “to”; “said” cần nói rõ đã nói gì.)) to her singing teacher last night. Kelly hasn’t got a lesson this week because her teacher is away. Her ((last|early|*next~~Buổi học ngày 15/8 là buổi <b>tiếp theo</b> (will be = tương lai).)) lesson will be on the 15th of August. She will miss the lesson on the 8th of August, and on the 22nd of August, her teacher will be away again.</p>"
  "<p>Kelly also needs a new music book. Her mum has looked at the library, but there isn’t any music there. The ((library|*bookshop|music~~Thư viện không có, nên hai mẹ con mua ở <b>bookshop</b> (nhà sách).)) is ((cheap|cheapest|*cheaper~~Có “than” nên dùng so sánh hơn: <b>cheaper than</b>.)) than the music shop, so they will get the book there. They decide to go ((at|*on|in~~Trước các thứ trong tuần dùng <b>on</b>: on Thursday.)) Thursday because Kelly’s mum ((*works|working|work~~Kelly’s mum = she nên động từ thêm -s: <b>works</b>.)) late on Tuesdays and Kelly has dance club on Wednesdays.</p>"}], []]},
]
P['ket-a-day5-6/bai-4'] = [
 {"rub": "Read Kelly’s message. Write <b>ONE</b> word for each gap."},
 {"p": "<h4>💌 Kelly’s message</h4><p>Hi Mum,</p>"
  "<p>Thanks {{for~~<b>Thanks for + V-ing</b>: cảm ơn vì đã làm gì.}} telling me about my next singing lesson. I know it will be {{on~~Trước ngày tháng cụ thể dùng <b>on</b>: on the 15th of August.}} the 15th of August, because my teacher is away this week. I also need a new music book, but we couldn’t find {{any|one|it~~Câu phủ định (couldn’t) nên dùng <b>any</b>; “one” hoặc “it” cũng đúng.}} at the library.</p>"
  "<p>You said the bookshop is cheaper {{than~~So sánh hơn: cheaper <b>than</b>.}} the music shop, so we can get it there. Shall we go {{on~~Trước các thứ trong tuần dùng <b>on</b>.}} Thursday? I can’t go on Wednesday because I have dance club, and you work late {{on~~on Tuesdays = vào các ngày thứ Ba.}} Tuesdays.</p><p>See you later,<br>Kelly</p>"},
]
E1 = "../assets/tranh/emma1.jpg"; E2 = "../assets/tranh/emma2.jpg"; E3 = "../assets/tranh/emma3.jpg"
P['ket-a-day5-6/bai-5'] = [
 {"rub": "Look at the three pictures. The girl is Emma. The man is her dad. Do the exercises to build the story."},
 {"pics": [[E1, "Picture 1"], [E2, "Picture 2"], [E3, "Picture 3"]]},
 {"h": "Exercise 1. Complete the table for each picture"},
 {"bank": ["woke up", "called", "had breakfast", "asked", "didn’t finish in time", "missed the bus", "in the bedroom", "at the breakfast table", "at the bus stop", "happy", "angry", "worried"]},
 {"tbl": {"head": ["Picture", "Actions", "Places", "Feelings"], "rows": [
  ["<b>Picture 1</b>", "[[woke up|called~~Emma vừa thức dậy.]] [[called|woke up~~Emma gọi điện cho bạn.]]", "[[in the bedroom~~Emma ngồi trên giường trong phòng ngủ.]]", "[[happy~~Emma cười khi nói chuyện điện thoại.]]"],
  ["<b>Picture 2</b>", "[[had breakfast|asked|didn’t finish in time~~Emma đang ăn sáng.]] [[asked|had breakfast|didn’t finish in time~~Bố hỏi Emma và chỉ lên đồng hồ.]] [[didn’t finish in time|had breakfast|asked~~Emma ăn không kịp giờ.]]", "[[at the breakfast table~~Hai bố con ở bàn ăn sáng.]]", "[[angry~~Bố chỉ đồng hồ và nói lớn: bố giận.]]"],
  ["<b>Picture 3</b>", "[[missed the bus~~Xe buýt chạy mất, Emma đuổi theo.]]", "[[at the bus stop~~Xe buýt vừa rời trạm.]]", "[[worried~~Emma lo vì sắp trễ học.]]"]]}},
 {"h": "Exercise 2. Make sentences"},
 {"uj": [["Emma woke_up and called her_friend in_her_bedroom.", "Chủ ngữ + hai hành động nối bằng “and” + nơi chốn."],
  ["Her_dad got angry because Emma was_late.", "<b>because</b> + lý do: vì Emma trễ giờ."],
  ["Emma didn’t_finish breakfast in_time.", "didn’t + động từ nguyên mẫu; <b>in time</b> = kịp giờ."],
  ["She missed the_school_bus.", "<b>miss the bus</b> = lỡ xe buýt."]]},
 {"h": "Exercise 3. Put the story in order"}, {"rub": "Tap the sentences in the correct order, 1 to 5."},
 {"order": ["<b>First</b>, Emma stayed in her bedroom and called her friend after she woke up.", "<b>Then</b>, Emma talked for a long time and arrived late at the breakfast table.", "<b>Suddenly</b>, her dad got very angry and told her to eat quickly.", "<b>Unfortunately</b>, Emma didn’t finish breakfast in time and hurried outside.", "<b>Finally</b>, Emma ran outside, but the school bus had already gone."]},
]
W = ["Tanya", "Gabriel", "Alexander"]
def who(q, a, ex): return [q] + [("*" if w == a else "") + w for w in W] + ["~" + ex]
P['ket-a-day7/bai-4'] = [
 {"rub": "Read about three teenagers. For each question, choose <b>Tanya, Gabriel or Alexander</b>."},
 {"split": [[{"p": "<h4>📷 Photo contest</h4><img class=\"lface\" src=\"../assets/tranh/tanya.jpg\" alt=\"Tanya\"><h4>A · Tanya</h4><p>Last November my parents gave me a camera for my birthday. I started taking photos of flowers, butterflies and <i data-e=\"2\">cats</i> and used some of them for a school project with the Art teacher. When she saw them she told me I should take part in the school photo contest because this year’s theme was ‘Creatures’. <i data-e=\"5\">I couldn’t believe it when I found out my photo was chosen as the best of all!</i></p>"
  "<img class=\"lface\" src=\"../assets/tranh/gabriel.jpg\" alt=\"Gabriel\"><h4>B · Gabriel</h4><p><i data-e=\"4\">I often use my mobile to take photos</i> when I see a beautiful landscape. My favourite subjects are sunsets, especially at sea. Last summer <i data-e=\"1 7\">I took a photo of the sun going down when I was on holiday in Spain</i>. It looked as if it was actually diving into the water! I decided to enter the school photo contest because all my friends loved it and said its colours were amazing. I didn’t win any prize but the judges told me it was a lovely picture.</p>"
  "<img class=\"lface\" src=\"../assets/tranh/alexander.jpg\" alt=\"Alexander\"><h4>C · Alexander</h4><p>My uncle is a magazine photographer and I’m his greatest fan. A few years ago he gave me an old camera he didn’t need any more. <i data-e=\"6\">I had to learn how to turn film into photographs.</i> It’s not like printing them out as it takes a long time and you need a dark room and special equipment. Anyway, my father said I should enter the school photo contest with <i data-e=\"3\">a picture I took of a spider web on a wet day</i>. I’m glad I did because I got the second prize!</p>"}],
  [{"mcq": [
   who("Who took a photo in the evening?", "Gabriel", "“the sun going down” = mặt trời lặn, tức là buổi chiều tối."),
   who("Who took photos of pets?", "Tanya", "Tanya chụp <b>cats</b> (mèo) – con vật nuôi trong nhà."),
   who("Who took a photo in the rain?", "Alexander", "“on a wet day” = vào một ngày mưa ướt."),
   who("Who didn’t use a camera to take a photo?", "Gabriel", "“I often use my mobile” – Gabriel dùng điện thoại."),
   who("Who won the first prize?", "Tanya", "“my photo was chosen as the best of all” = giải nhất. Alexander chỉ được giải nhì."),
   who("Who didn’t understand how their camera worked?", "Alexander", "“I had to learn how to turn film into photographs” – lúc đầu Alexander chưa biết dùng máy phim."),
   who("Who took a photo in a different country?", "Gabriel", "“I was on holiday in Spain” – đang đi nghỉ ở Tây Ban Nha.")]}]]},
]
P['ket-a-day7/bai-5'] = [
 {"rub": "Listen to Frank and his friend. Complete each gap with a word or phrase from the word bank. Use each one once."},
 {"audio": "../assets/audio/frank.mp3"},
 {"bank": ["amazing", "beach", "best friend", "brilliant", "campsite", "foreign towns", "fully booked", "half an hour", "holiday", "indoor swimming pool", "longer", "mostly sunny", "mountains", "tennis courts", "weather"]},
 {"p": "<h4>Frank’s holiday</h4>"
  + sp("Friend", "Hi Frank, I hear you’ve just come back. How was your [[holiday~~<b>How was your holiday?</b> = Kỳ nghỉ của bạn thế nào?]]?")
  + sp("Frank", "It was [[amazing|brilliant~~<b>amazing</b> = tuyệt vời.]]! I’ve always loved going to the [[beach~~<b>go to the beach</b> = đi biển.]] or visiting other countries in summer, but the two weeks I spent in the [[mountains~~<b>in the mountains</b> = ở vùng núi. Cuối bài Frank nhắc lại “in the mountains”.]] were absolutely [[brilliant|amazing~~<b>absolutely brilliant</b> = vô cùng tuyệt vời.]].")
  + sp("Friend", "I’d love to go too. Is it far from here?")
  + sp("Frank", "No, actually it’s quite close, just [[half an hour~~<b>half an hour by car</b> = nửa tiếng đi xe hơi.]] by car. There’s a wonderful hotel with [[tennis courts~~<b>tennis courts</b> = các sân quần vợt.]] and an [[indoor swimming pool~~<b>an indoor swimming pool</b> = hồ bơi trong nhà (có “an” trước nguyên âm).]]. I’m sure you would love it.")
  + sp("Friend", "Cool! Did you stay there?")
  + sp("Frank", "Unfortunately I couldn’t. It was [[fully booked~~<b>fully booked</b> = hết phòng.]]; there was a nice [[campsite~~<b>campsite</b> = khu cắm trại.]] near the hotel but it was too cold; anyway, my father’s [[best friend~~<b>best friend</b> = bạn thân nhất (của bố).]] lives there, so we stayed there all the time.")
  + sp("Friend", "I’m really glad you had a great time... What was the [[weather~~<b>What was the weather like?</b> = Thời tiết thế nào?]] like?")
  + sp("Frank", "It was [[mostly sunny~~<b>mostly sunny</b> = hầu như có nắng.]] and warm. I was afraid it would rain a lot: you know it may be a little boring when it rains in the mountains. I hope next time we’ll stay [[longer~~<b>stay longer</b> = ở lâu hơn, vì hai tuần chưa đủ.]]. Two weeks isn’t enough!")
  + sp("Friend", "You mean you’re going there again next year?")
  + sp("Frank", "Actually, my parents told me they’d like to do something different next summer. They love visiting [[foreign towns~~<b>foreign towns</b> = các thành phố nước ngoài.]] so we’ll see what to do before June.")
  + sp("Friend", "That’s the best thing to do. There’s still a lot of time before next summer.")},
]
P['ket-a-day7/bai-6'] = [
 {"rub": "Listen to Frank talking about a holiday he had. For each question, choose <b>A, B or C</b>."},
 {"audio": "../assets/audio/frank.mp3"},
 {"mcq": [
  ["Where did Frank go?", "*to the mountains", "to the seaside", "to the country", "~“the two weeks I spent <b>in the mountains</b>”. Biển chỉ là nơi Frank thích từ trước."],
  ["How long did it take to get there?", "1h30", "*30 minutes", "almost an hour", "~“just <b>half an hour</b> by car” = 30 phút."],
  ["Where did Frank stay?", "at a hotel", "*at a friend’s house", "in a campsite", "~Khách sạn hết phòng, khu cắm trại thì lạnh, nên cả nhà ở nhà <b>bạn thân của bố</b>."],
  ["Frank thinks the holiday was", "boring.", "too long.", "*too short.", "~“I hope next time we’ll stay longer. <b>Two weeks isn’t enough!</b>”"],
  ["Where’s Frank going next year?", "to the same place", "He’ll visit a foreign city.", "*He hasn’t decided yet.", "~“<b>we’ll see what to do</b> before June” – gia đình chưa quyết định."]]},
]
H = "../assets/tranh/harry%d.jpg"
P['ket-a-day7/bai-7'] = [
 {"rub": "Look at the three pictures. Do the exercises to build the story <b>Harry and the cat</b>."},
 {"pics": [[H % 1, "Picture 1"], [H % 2, "Picture 2"], [H % 3, "Picture 3"]]},
 {"h": "Exercise 1. Complete the table for each picture"},
 {"bank": ["saw a cat", "was stuck", "called the police", "answered the phone", "climbed a ladder", "rescued the cat", "through the window", "in a tree", "at home (on the phone)", "in the garden", "in front of the house", "surprised", "worried", "worried", "anxious", "happy", "relieved"]},
 {"tbl": {"head": ["Picture", "Actions", "Places", "Feelings"], "rows": [
  ["<b>Picture 1</b>", "[[saw a cat|was stuck~~Harry nhìn thấy một con mèo.]] [[was stuck|saw a cat~~<b>was stuck</b> = bị mắc kẹt (con mèo).]]", "[[through the window|in a tree~~Harry nhìn qua cửa sổ.]] [[in a tree|through the window~~Con mèo ở trên cây.]]", "[[surprised|worried|anxious~~Harry ngạc nhiên.]] [[worried|surprised|anxious~~Harry lo cho con mèo.]]"],
  ["<b>Picture 2</b>", "[[called the police|answered the phone~~Harry gọi cảnh sát.]] [[answered the phone|called the police~~Chú cảnh sát nghe điện thoại.]]", "[[at home (on the phone)~~Harry ở nhà gọi điện.]]", "[[anxious|worried~~<b>anxious</b> = lo lắng, bồn chồn.]] [[worried|anxious~~Harry vẫn lo.]]"],
  ["<b>Picture 3</b>", "[[climbed a ladder|rescued the cat~~Chú cảnh sát trèo thang.]] [[rescued the cat|climbed a ladder~~<b>rescue</b> = giải cứu.]]", "[[in the garden|in front of the house~~Mọi người ở trong vườn.]] [[in front of the house|in the garden~~Xe cảnh sát đậu trước nhà.]]", "[[happy|relieved~~Mọi người vui vẻ.]] [[relieved|happy~~<b>relieved</b> = nhẹ nhõm.]]"]]}},
 {"h": "Exercise 2. Make sentences"},
 {"uj": [["One_day, Harry was_playing in_his_bedroom.", "“One day” mở đầu câu chuyện; was playing = đang chơi."],
  ["He looked_outside and saw a_cat in_a_tree.", "Hai hành động nối bằng “and”."],
  ["Harry called the_police for_help.", "<b>call the police for help</b> = gọi cảnh sát nhờ giúp."],
  ["The_police_officer arrived with a_ladder.", "<b>arrive with</b> = đến và mang theo."]]},
 {"h": "Exercise 3. Put the story in order"}, {"rub": "Tap the sentences in the correct order, 1 to 5."},
 {"order": ["<b>One day</b>, Harry was playing in his bedroom when he looked outside and saw a cat in a tree.", "<b>Unfortunately</b>, the cat was stuck high up in the tree and could not get down.", "<b>Then</b>, Harry quickly called the police and asked for help.", "<b>Soon afterwards</b>, a friendly police officer arrived at Harry’s house with a ladder.", "<b>Finally</b>, the police officer climbed the ladder and rescued the cat."]},
]
