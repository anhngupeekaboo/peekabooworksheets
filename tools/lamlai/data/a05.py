"""Flyers C Day 1–2"""
P = {}
P['flyers-c-day1-2/bai-3'] = [
 {"rub": "Read the story. Choose a word from the box for each gap. There are more words than you need."},
 {"bank": ["audience", "competition", "final", "judges", "live", "performer", "prize", "stage", "winner"]},
 {"p": "<img class=\"lside big\" src=\"../assets/tranh/talent1.jpg\" alt=\"Anna sings at the school talent show\">"
  "<p>Next Friday, our school is going to have a talent show. My friend Anna is a very good <b>singer</b>. She loves singing and she is going to sing her favourite song in the show.</p>"
  "<p>Many students, teachers and parents are going to come. There is going to be a big [[audience~~<b>audience</b> = khán giả: học sinh, thầy cô, phụ huynh đến xem.]] in the school hall. Everyone is excited about the show.</p>"
  "<p>Anna is going to walk onto the [[stage~~<b>walk onto the stage</b> = bước lên sân khấu.]] at seven o’clock. She is going to sing while her friends play the music.</p>"
  "<p>Three teachers are going to be the [[judges~~<b>judges</b> = giám khảo, người nghe và chọn thí sinh giỏi nhất.]]. They are going to listen to all the performers and choose the best one.</p>"
  "<p>At the end of the show, the teachers are going to choose the [[winner~~<b>winner</b> = người thắng cuộc.]]. Anna hopes she will do well, but she knows that taking part is fun, too.</p>"
  "<p>The school is going to give the winner a special [[prize~~<b>prize</b> = giải thưởng dành cho người thắng.]]. We are all going to enjoy the evening and cheer for our friends!</p>"},
 {"h": "Now choose the best name for the story"},
 {"mcq": [["The best name for the story is…", "Anna’s First Day at School", "*The School Talent Show", "A Visit to a Television Studio", "~Cả câu chuyện kể về <b>talent show</b> (cuộc thi tài năng) của trường."]]},
]
P['flyers-c-day1-2/bai-4'] = [
 {"rub": "Read the text. Choose the right word for each gap: <b>A, B or C</b>."},
 {"split": [[{"p": "<h4>A talent show on TV</h4><img class=\"lside\" src=\"../assets/tranh/talent2.jpg\" alt=\"A talent show on TV\">"
  "<p>Talent shows are popular television <b>programmes</b>. Many people enjoy watching them because they are exciting. Some shows are about singing, while ((another|*others|other~~<b>some… others…</b> = một số… số khác… “other” phải có danh từ đi sau.)) are about dancing or cooking.</p>"
  "<p>Before the show starts, the ((audiences|winners|*performers~~<b>performers</b> = người biểu diễn; họ tập hát và nhảy trước khi diễn.)) get ready backstage. They practise their songs and dances because they want to do well.</p>"
  "<p>During the show, each person performs on the ((*stage|studio|channel~~<b>on the stage</b> = trên sân khấu.)). The people watching in the theatre are called the audience.</p>"
  "<p>The ((fans|*judges|stars~~<b>judges</b> = giám khảo, người quyết định ai diễn hay nhất.)) listen carefully and decide who gives the best performance. People at home can also ((look at|listen to|*vote for~~<b>vote for</b> = bình chọn cho.)) their favourite performer.</p>"
  "<p>At the end of the competition, one person becomes the ((*winner|judge|runner-up~~<b>winner</b> = người thắng cuộc, vì được giải cho màn diễn hay nhất.)). This person receives a special ((programme|*prize|remote control~~<b>receive a prize</b> = nhận giải thưởng.)) for doing the best performance.</p>"
  "<p>Next Saturday, my family and I ((is going to|am going to|*are going to~~“my family and I” = we nên dùng <b>are going to</b>.)) watch a talent show on TV. My sister ((are going to|*is going to|am going to~~“My sister” = she nên dùng <b>is going to</b>.)) sing in the school show next month, too.</p>"
  "<p>We ((*aren’t going to|isn’t going to|am not going to~~“We” đi với <b>aren’t going to</b>.)) miss the programme because my dad is going to record it. We can watch it together later!</p>"}], []]},
]
def g(pre, a, post, ex): return f"{pre} {{{{{a}~~{ex}}}}} {post}".strip()
P['flyers-c-day1-2/bai-6'] = [
 {"h": "Exercise 1. Complete the sentences"}, {"rub": "Use <b>am / is / are going to</b> and the verb in brackets."},
 {"ex": "I <b>am going to watch</b> (watch) a cartoon tonight."},
 {"rows": [
  g("We", "are going to watch|'re going to watch", "(watch) the talent show tomorrow.", "“We” đi với <b>are going to</b> + động từ nguyên mẫu."),
  g("Ben", "isn’t going to use|is not going to use|'s not going to use", "(not / use) the remote control tonight.", "Ben = he, câu phủ định: <b>isn’t going to</b>."),
  g("", "Are you going to visit", "(you / visit) the television studio next week?", "Câu hỏi: đưa <b>Are</b> lên trước “you”."),
  g("My parents", "are going to record", "(record) the football match this evening.", "My parents = they nên dùng <b>are going to</b>."),
  g("The singers", "aren’t going to take part|are not going to take part", "(not / take part) in the competition.", "The singers = they, phủ định: <b>aren’t going to</b>."),
  g("I", "am going to take part|'m going to take part", "(take part) in the school talent show.", "“I” đi với <b>am going to</b>."),
  g("What", "is Lucy going to watch|'s Lucy going to watch", "(Lucy / watch) on TV tonight?", "Sau What, đưa <b>is</b> lên trước Lucy."),
  g("They", "aren’t going to go|are not going to go|'re not going to go", "(not / go) to the concert tomorrow.", "“They” phủ định: <b>aren’t going to</b>."),
  g("", "Is your brother going to watch", "(your brother / watch) the final with us?", "your brother = he nên câu hỏi bắt đầu bằng <b>Is</b>."),
  g("Our class", "is going to make", "(make) a programme about music next month.", "Our class là một lớp (số ít) nên dùng <b>is going to</b>.")]},
 {"h": "Exercise 2. Put the words in the correct order"}, {"ex": "I am going to watch a cartoon."},
 {"uj": [["We are going to watch the_talent_show tomorrow.", "Chủ ngữ + are + going to + động từ."], ["He isn’t going to use the_remote_control.", "Phủ định: isn’t going to + động từ."],
  ["Are you going to go to_the_concert tonight?", "Câu hỏi: Are + you + going to + động từ."], ["They are not going to record the_programme.", "Phủ định: are not going to + động từ."],
  ["What is she going to watch tonight?", "Từ để hỏi + is + she + going to + động từ."]]},
]
