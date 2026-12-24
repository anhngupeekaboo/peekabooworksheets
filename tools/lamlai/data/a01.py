"""KET A Day 1–4"""
P = {}
Y = "They / I / you / we đi với <b>have</b>; he / she / it (một người) đi với <b>has</b>."
P['ket-a-day1-2/bai-3'] = [
 {"rub": "Read the grammar box. Then do Parts A to D."},
 {"tip": "<table><tr><th>Subject</th><th>(+)</th><th>(−)</th><th>(?)</th></tr>"
  "<tr><td>I / You / We / They</td><td>have got (’ve got)<br><i>I’ve got two brothers.</i></td><td>haven’t got<br><i>We haven’t got a sister.</i></td><td>Have … got?<br><i>Have you got a brother?</i></td></tr>"
  "<tr><td>He / She / It</td><td>has got (’s got)<br><i>She’s got long hair.</i></td><td>hasn’t got<br><i>He hasn’t got blue eyes.</i></td><td>Has … got?<br><i>Has she got long hair?</i></td></tr></table>"
  "<p>⭐ <b>Short answers:</b> Yes, I have. / No, she hasn’t. (không dùng “got”)</p>"},
 {"h": "Part A. Positive → Negative"},
 {"ex": "Tom has got blue eyes. → Tom <b>hasn’t got</b> blue eyes."},
 {"rows": [
  "Laura has got a younger brother.<br>→ {{Laura hasn’t got a younger brother.|Laura has not got a younger brother.~~Laura là một người (she) nên dùng <b>hasn’t got</b>.}}",
  "My friends have got new school bags.<br>→ {{My friends haven’t got new school bags.|My friends have not got new school bags.~~My friends là số nhiều (they) nên dùng <b>haven’t got</b>.}}",
  "Ben has got short, dark hair.<br>→ {{Ben hasn’t got short, dark hair.|Ben has not got short, dark hair.|Ben hasn’t got short dark hair.~~Ben là một người (he) nên dùng <b>hasn’t got</b>.}}"]},
 {"h": "Part B. Positive → Questions"},
 {"rows": [
  "Your sister has got green eyes.<br>→ {{Has your sister got green eyes?~~Đưa <b>Has</b> lên đầu câu, giữ “got” sau chủ ngữ.}}",
  "They have got a big family.<br>→ {{Have they got a big family?~~Đưa <b>Have</b> lên trước “they”.}}",
  "Your best friend has got a nickname.<br>→ {{Has your best friend got a nickname?~~Your best friend là một người nên câu hỏi bắt đầu bằng <b>Has</b>.}}"]},
 {"h": "Part C. Short answers"},
 {"rows": [
  "Has Anna got a sister? (Yes)<br>→ {{Yes, she has.~~Anna = she. Trả lời ngắn chỉ dùng <b>has</b>, không thêm “got”.}}",
  "Have your parents got a car? (No)<br>→ {{No, they haven’t.|No, they have not.~~Your parents = they, trả lời “No” nên dùng <b>haven’t</b>.}}"]},
 {"h": "Part D. Complete the sentences"},
 {"rows": [
  "My cousin {{has got|'s got~~My cousin là một người nên dùng <b>has got</b>.}} a new bicycle. (+)",
  "{{Have~~Your classmates là số nhiều (they) nên dùng <b>Have</b>.}} your classmates {{got~~Mẫu câu hỏi: Have + chủ ngữ + <b>got</b> …?}} any brothers or sisters? (?)"]},
]
P['ket-a-day1-2/bai-5'] = [
 {"rub": "Read the text. For each gap, choose <b>A, B or C</b>."},
 {"split": [[{"p": "<h4>My family and me</h4>"
  "<p>My name is Anna, and I live with my parents and my younger brother, Ben. We ((has|*have|had~~Chủ ngữ “We” + thì hiện tại đơn nên dùng <b>have</b>. “has” dùng cho he/she/it, “had” là quá khứ.)) a small house near my school. It has two bedrooms, so Ben and I ((*share|shares|sharing~~“Ben and I” = we, động từ giữ nguyên: <b>share</b> a room (ở chung phòng).)) a room. We usually get on well, although we sometimes argue about whose turn it is to tidy it.</p>"
  "<p>My mum is a teacher, and my dad works in an office. On school days, I ((had to|has to|*have to~~Việc phải làm mỗi ngày đi học (hiện tại), chủ ngữ “I” nên dùng <b>have to</b>.)) get up at seven o’clock because my first lesson starts at eight. Before I leave home, I always ((having|has|*have~~Sau “I always” dùng động từ nguyên mẫu: <b>have</b> breakfast.)) breakfast with my family. At weekends, we often visit my grandparents, who live in the countryside. We have a great time together, and my grandad sometimes ((tell|*tells|telling~~“My grandad” = he nên động từ thêm -s: <b>tells</b>.)) us funny stories about his childhood.</p>"
  "<p>I love my family because everyone helps each other. My brother is still young, so I often help him ((*with|to|at~~Cụm <b>help someone with something</b>: giúp ai việc gì.)) his homework. In return, he helps me when I cannot find my school things.</p>"}], []]},
]
W = ["Maya", "Jack", "Olivia"]
def who(q, a, ex): return [q] + [("*" if w == a else "") + w for w in W] + ["~" + ex]
P['ket-a-day1-2/bai-6'] = [
 {"rub": "Read about three people. For each question, choose <b>Maya, Jack or Olivia</b>."},
 {"split": [[{"p": "<h4>A · Maya</h4><p>There are six people in my family, and I really enjoy living with them. My mum’s parents live in the countryside, so I only see them in the summer. My friend Emma lives next door, and we often do our homework together. <i data-e=\"2\">I share a bedroom with my younger sister.</i> She sometimes helps me with my French homework, and <i data-e=\"5\">I help her with maths</i>. I think a big family is great because there is always someone to talk to.</p>"
  "<h4>B · Jack</h4><p>I live with my mum, dad and my older brother. We have separate bedrooms, but my brother and I often play computer games together. <i data-e=\"3\">My aunt and uncle live in the same street, and their son is my cousin. He visits us every weekend.</i> <i data-e=\"4\">My grandfather lives with us, too.</i> I like having a big family because <i data-e=\"6\">we can do lots of things together, especially at weekends</i>.</p>"
  "<h4>C · Olivia</h4><p>My family is quite small. I live with my mum and my grandmother, and I have one younger brother. We share a house, but my brother and I have our own bedrooms. <i data-e=\"1\">My aunt lives in Australia, so we usually talk online.</i> I often help my grandmother in the garden, and <i data-e=\"7\">she tells me stories about when she was young. I like spending time with her</i> because she is funny and kind.</p>"}],
  [{"mcq": [
   who("Which person has a family member who lives in another country?", "Olivia", "“My aunt lives in Australia” – cô (dì) của Olivia sống ở nước khác."),
   who("Which person shares a bedroom with a brother or sister?", "Maya", "“I share a bedroom with my younger sister.” Jack và Olivia đều có phòng riêng."),
   who("Which person often spends time with a cousin who lives nearby?", "Jack", "Cô chú của Jack ở cùng đường (same street), anh em họ đến chơi mỗi cuối tuần."),
   who("Which person lives with their grandfather?", "Jack", "“My grandfather lives with us, too.” Olivia sống với bà, không phải ông."),
   who("Which person helps a family member with schoolwork?", "Maya", "“I help her with maths” – Maya giúp em gái học toán."),
   who("Which person enjoys doing activities with their family at weekends?", "Jack", "“we can do lots of things together, especially at weekends”."),
   who("Which person likes listening to stories about the past?", "Olivia", "Bà kể chuyện hồi còn trẻ (when she was young) và Olivia thích ở bên bà.")]}]]},
]
def v(base, form, ex): return f"<b>{base}</b> → He / She / It {{{{{form}~~{ex}}}}}"
S, ES, IES = "Động từ thường: thêm <b>-s</b>.", "Tận cùng -s, -sh, -ch, -x, -o: thêm <b>-es</b>.", "Phụ âm + y: đổi y thành <b>-ies</b>."
VY = "Nguyên âm + y: giữ y, chỉ thêm <b>-s</b>."
P['ket-a-day3-4/bai-1'] = [
 {"rub": "Read the spelling rules. Then write the <b>he / she / it</b> form of each verb."},
 {"tip": "<table><tr><th>Verb</th><th>Rule</th><th>Example</th></tr>"
  "<tr><td>Most verbs</td><td>add <b>-s</b></td><td>play → plays; read → reads</td></tr>"
  "<tr><td>Verbs ending in -s, -sh, -ch, -x, -o</td><td>add <b>-es</b></td><td>pass → passes; wash → washes; go → goes</td></tr>"
  "<tr><td>Consonant + y</td><td>y → <b>-ies</b></td><td>cry → cries; try → tries</td></tr>"
  "<tr><td>Vowel + y</td><td>add <b>-s</b></td><td>stay → stays; buy → buys</td></tr>"
  "<tr><td>have</td><td colspan=2>Đặc biệt, không thêm -s như thường. Bạn nhớ dạng này không?</td></tr></table>"},
 {"ex": "open → He opens"},
 {"rows": [v("walk", "walks", S), v("watch", "watches", ES), v("study", "studies", IES), v("go", "goes", ES), v("do", "does", ES),
  v("enjoy", "enjoys", VY), v("wash", "washes", ES), v("fix", "fixes", ES), v("fly", "flies", IES), v("have", "has", "Động từ đặc biệt: have đổi thành <b>has</b>."),
  v("teach", "teaches", ES), v("play", "plays", VY), v("carry", "carries", IES), v("read", "reads", S), v("kiss", "kisses", ES)]},
]
P['ket-a-day3-4/bai-3'] = [
 {"rub": "Read the grammar box. Then complete the sentences with the verbs in brackets."},
 {"tip": "<table><tr><th></th><th>I / You / We / They</th><th>He / She / It</th></tr>"
  "<tr><th>(+)</th><td>V0 · <i>I play badminton.</i></td><td>V-s / V-es / V-ies · <i>Mia plays badminton.</i></td></tr>"
  "<tr><th>(−)</th><td>don’t + V0 · <i>They don’t watch TV.</i></td><td>doesn’t + V0 · <i>Ben doesn’t watch TV.</i></td></tr>"
  "<tr><th>(?)</th><td>Do + S + V0? · <i>Yes, they do. / No, they don’t.</i></td><td>Does + S + V0? · <i>Yes, she does. / No, she doesn’t.</i></td></tr></table>"
  "<p>⭐ Sau <b>don’t / doesn’t / does</b> luôn dùng động từ nguyên mẫu, không thêm -s.</p>"},
 {"h": "A. Positive sentences (+)"}, {"ex": "My brother <b>plays</b> (play) football on Saturdays."},
 {"rows": ["We {{have~~“We” đi với động từ nguyên mẫu: <b>have</b>.}} (have) English lessons on Mondays.",
  "Anna {{studies~~Anna = she; study tận cùng phụ âm + y nên thành <b>studies</b>.}} (study) English after dinner.",
  "My parents {{go~~My parents = they nên giữ nguyên <b>go</b>.}} (go) to work by car.",
  "Ben {{watches~~Ben = he; watch tận cùng -ch nên thêm <b>-es</b>.}} (watch) cartoons at the weekend."]},
 {"h": "B. Negative sentences (−)"}, {"ex": "Tom <b>doesn’t like</b> (not / like) coffee."},
 {"rows": ["I {{don’t get up~~“I” dùng <b>don’t</b> + động từ nguyên mẫu.}} (not / get up) late on school days.",
  "Mia {{doesn’t have~~Mia = she nên dùng <b>doesn’t</b> + have (không dùng has).}} (not / have) a pet.",
  "They {{don’t play~~“They” dùng <b>don’t</b> + play.}} (not / play) computer games before homework.",
  "My brother {{doesn’t do~~My brother = he nên dùng <b>doesn’t</b> + do.}} (not / do) his homework in the morning."]},
 {"h": "C. Questions and short answers (?)"}, {"ex": "<b>Does</b> your sister <b>like</b> (like) music? (Yes) → <b>Yes, she does.</b>"},
 {"rows": ["{{Do~~“you” dùng <b>Do</b>.}} you {{walk~~Sau Do dùng nguyên mẫu <b>walk</b>.}} (walk) to school? (No) → {{No, I don’t.|No, we don’t.~~Hỏi “you” thì trả lời “I”: No, I don’t.}}",
  "{{Does~~Jack = he nên dùng <b>Does</b>.}} Jack {{play~~Sau Does dùng nguyên mẫu <b>play</b>.}} (play) basketball? (Yes) → {{Yes, he does.~~Jack = he, trả lời với <b>does</b>.}}",
  "{{Do~~Your friends = they nên dùng <b>Do</b>.}} your friends {{have~~Sau Do dùng nguyên mẫu <b>have</b>.}} (have) lunch at school? (Yes) → {{Yes, they do.~~Your friends = they, trả lời với <b>do</b>.}}",
  "{{Does~~Emma = she nên dùng <b>Does</b>.}} Emma {{watch~~Sau Does dùng nguyên mẫu <b>watch</b>, không thêm -es.}} (watch) TV every evening? (No) → {{No, she doesn’t.~~Emma = she, trả lời “No” với <b>doesn’t</b>.}}"]},
]
