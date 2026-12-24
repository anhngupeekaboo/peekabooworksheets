"""Movers Test 1–3, Listening: Movers C Day 21, 23, 25 và Movers B3 Day 13, 15, 17.
   Phần A làm đúng dạng đề; phần B (dict.json) là bài nghe chép chính tả cũ."""
P = {}
def add(day, n, *bl): P[f"movers-c-day{day}/bai-{n}"] = P[f"movers-b3-day{day - 8}/bai-{n}"] = list(bl)
T = "../tranh/%s.jpg"
def segs(first="Ex"): return {"segs": [[first if i == 0 else str(i if first == "Ex" else i + 1), f"audio/seg{i}.mp3"] for i in range(6)]}
def letters(ls, img=False):
    b = {"bank": ls, "keep": 1, "t": "Tap a letter, then tap the gap"}
    if img: b["img"] = [T % f"l-{x}" for x in ls]
    return b
def part1(day, pins, ex, exs, rows):
    add(day, 2, {"rub": "<b>Part 1.</b> Listen. Who are they? Tap a letter, then tap the gap."}, segs(),
        {"ex": exs}, {"map": T % "p1", "pins": pins, "tag": ex}, letters([p[0] for p in pins]),
        {"rows": [f"<b>{n}</b> [[{a}~~{e}]]" for n, a, e in rows]})
def part2(day, title, alt, ex, rows):
    add(day, 3, {"rub": "<b>Part 2.</b> Listen and write <b>one word or a number</b>."}, segs(), {"pics": [[T % "p2", alt]]}, {"h": title}, {"ex": ex}, {"rows": rows})
def part3(day, rub, exs, ls, rows):
    add(day, 4, {"rub": "<b>Part 3.</b> " + rub}, segs("1"), {"ex": exs}, letters(ls, True),
        {"rows": [f'<img class="lnm" src="{T % ("n-" + n.lower().replace(" ", "-"))}" alt=""> <b>{n}</b> [[{a}~~{e}]]' for n, a, e in rows]})
def part4(day, exq, qs):
    add(day, 5, {"rub": "<b>Part 4.</b> Listen and tap the correct picture: <b>A, B or C</b>."}, segs(), {"ex": exq},
        {"mcq": [[q, *[("*" if i == a else "") + o for i, o in enumerate(opts)], "~" + e] for q, a, opts, e in qs],
         "imgs": [[T % f"q{i}{x}" for x in "abc"] for i in range(1, 6)]})
def part5(day, ex, at, want, wq):
    add(day, 6, {"rub": "<b>Part 5.</b> Listen. Tap a colour, then tap the picture. Then write one word."}, segs(), {"ex": ex},
        {"paint": T % "p5", "zones": "../tranh/p5map.png", "at": at, "want": want}, {"rows": [wq]})

part1(21, [["A", 5.9, 28.9], ["B", 45.6, 19.5], ["C", 62.9, 28.9], ["D", 78.4, 22.2], ["E", 92.8, 30.1], ["F", 43.9, 60.8]], [["Vicky", 26.5, 18.4]],
      "The girl drawing a house on the board → <b>Vicky</b>",
      [("Nick", "B", "“He’s the boy who’s <b>painting a picture</b>… It’s a dolphin.”"), ("Sally", "C", "“The one with the longer hair who’s <b>wearing a sweater</b>”, đang chơi máy tính."),
       ("Bill", "E", "“He’s next to the cupboard and he’s <b>reading a book</b>… he’s laughing.”"), ("Alex", "D", "“That boy with brown hair who’s <b>looking out of the window</b>.”"),
       ("Tom", "F", "“That boy who’s <b>sitting under the desk</b>… eating an apple.”")])
part1(23, [["A", 30.0, 15.0], ["B", 58.3, 16.2], ["C", 89.8, 12.3], ["D", 38.2, 48.8], ["E", 50.0, 50.6], ["F", 70.2, 54.5], ["G", 88.7, 59.0], ["H", 15.2, 75.1]], [["Mary", 16.6, 6.9]],
      "The girl playing basketball → <b>Mary</b>",
      [("Peter", "G", "“He’s wearing a <b>green T-shirt</b>. He’s got short black hair.”"), ("Ben", "F", "Bạn chơi bóng đá <b>mặc quần đỏ</b> (red trousers)."),
       ("Sue", "B", "“She’s playing tennis. She’s the tallest girl”, mặc <b>pink skirt</b>."), ("Anna", "H", "“That girl who’s <b>sitting under the tree</b>.”"),
       ("Kim", "D", "“The girl with the shorter hair”, đội <b>purple hat</b>, xem bóng rổ.")])
part1(25, [["A", 31.8, 7.0], ["B", 40.8, 26.2], ["C", 87.6, 24.4], ["D", 93.2, 17.2], ["E", 9.4, 40.4], ["F", 43.8, 63.9], ["G", 60.1, 32.3]], [["May", 83.9, 38.5]],
      "The woman giving food to the chickens → <b>May</b>",
      [("Tom", "B", "“He’s wearing a <b>green scarf</b>… carrying lots of bottles of milk.”"), ("Jane", "E", "“The girl with the <b>long blonde curly hair</b> who’s playing with the puppies.”"),
       ("Fred", "G", "“The boy who’s wearing the <b>red coat</b>”, đang chỉ vào đàn cừu."), ("Bill", "A", "Bạn đang <b>climbing the tree</b>, tóc nâu xoăn."),
       ("Lucy", "C", "“That girl next to the cows is <b>angry</b>… the one with the shorter hair.”")])

part2(21, "Sports centre homework", "A girl is asking a man some questions.", "Comes: every <b>Saturday</b>", [
 "Favourite sport: {{tennis~~“I like playing <b>tennis</b> more than having a swim.”}}", "Comes to sports centre by: {{car~~“I come by <b>car</b> because it’s quicker than the bus.”}}",
 "Comes to sports centre with: his {{son~~“I always come with my <b>son</b>.”}}", "Likes sports centre because: it’s {{clean~~“I like this centre because it’s <b>clean</b>.”}}", "Name: Mr {{Pitt~~“It’s P-I-double T”: <b>Pitt</b>.}}"])
part2(23, "Mrs Jack’s weekend", "Mrs Jack at the weekend", "Mrs Jack went to: the <b>mountains</b>", [
 "She went with: her {{brother~~“I went with my <b>brother</b>. His name is Peter.”}} Peter", "Her friend’s house is: next to {{Calm~~“It’s C-A-L-M”: <b>Calm</b> Lake.}} Lake", "She was there for: {{two|2~~“We were there for <b>two</b> nights, Friday and Saturday.”}} nights",
 "They went for: long {{walks~~“We went for long <b>walks</b>.”}}", "She went by: {{train~~“We went by <b>train</b> because it’s quicker than the car.”}}"])
part2(25, "Mr Beard’s new pet", "Mr Beard is talking to his class.", "Mr Beard’s pet is a: <b>kitten</b>", [
 "Colour: {{black~~“I saw a little <b>black</b> kitten and I loved him!”}}", "Age: {{10|ten~~“I think he’s <b>10</b> weeks old.”}} weeks", "Likes to: run and {{jump~~“He likes to run and <b>jump</b> inside.”}}",
 "Eats: kitten {{food~~“He eats kitten <b>food</b>.”}}", "Name: {{Soot~~“It’s S-double O-T”: <b>Soot</b>.}}"])

part3(21, "What did each person do? Listen and tap the letter.", "Mum → <b>the swimming pool</b>", list("ABCDFGH"), [
 ("Dad", "G", "“He was <b>reading his new e-book</b>.”"), ("Aunt Zoe", "B", "Đưa các em đi xiếc: “Aunt Zoe liked the <b>clowns</b> best.”"), ("Uncle Fred", "F", "“My Uncle Fred <b>sailed his boat</b>.”"),
 ("Grandpa", "H", "“He had a picnic next to a <b>waterfall</b>.” Tuần này ông không câu cá."), ("Clare", "A", "“My sister Clare went <b>roller skating</b>.”")])
part3(23, "Where does Charlie put these things? Listen and tap the letter.", "blanket → <b>the back of the sofa</b>", list("ABCDEGH"), [
 ("laptop", "G", "“Can you put it in the <b>cupboard</b>, please?”"), ("board game", "E", "“Put it on the <b>table</b> over there… next to the lamp.”"), ("radio", "B", "“Put it on the <b>bookcase</b>, please.”"),
 ("plant", "H", "“Put it on the <b>kitchen table</b>, next to the bowl of fruit.”"), ("sweater", "A", "“Can you put that on the <b>stairs</b>?”")])
part3(25, "What did each person buy? Listen and tap the letter.", "Mrs Lily → <b>a blue bicycle helmet</b>", list("ABDEFGH"), [
 ("Mr Lily", "H", "Không thích cây vợt nào: “He got some new <b>tennis balls</b>.”"), ("Aunt Alice", "D", "“She got some <b>toothpaste</b> from the supermarket.”"), ("Sally", "B", "“She got a <b>red scarf</b>.”"),
 ("Dan", "G", "“I got him a new <b>comic</b>.”"), ("Zoe", "E", "“She got a new, <b>green skirt</b>.”")])

part4(21, "What’s the matter with Paul? → <b>He has an earache.</b>", [
 ("Which man is Mary’s father?", 0, ("brown hair, a moustache and a beard", "blonde curly hair", "only a moustache"), "Tóc nâu, có <b>moustache</b> và có cả <b>beard</b>."),
 ("What’s Jane doing now?", 1, ("playing football", "watching a DVD", "playing tennis"), "“Now she’s <b>watching a DVD</b> about football.” Tennis là buổi sáng."),
 ("What did Fred have for breakfast today?", 2, ("an orange", "egg and tomato", "a banana and an apple"), "“I had <b>a banana and an apple</b>.” Egg and tomato là của bạn gái."),
 ("What work does Sue’s mum do?", 0, ("a doctor", "a teacher", "a farmer"), "“She works at the hospital. She’s a <b>doctor</b>.”"),
 ("What present did Kim get yesterday?", 0, ("a puppy", "a radio", "a bike"), "“It was a new <b>puppy</b>!”")])
part4(23, "What pet does Sally want to get? → <b>a mouse</b>", [
 ("Where’s Alex now?", 1, ("at the supermarket", "in the park", "at school"), "“I’m playing football <b>in the park</b>.”"),
 ("Which is Pat’s teacher?", 0, ("curly black hair, a green sweater", "curly red hair", "big glasses"), "Tóc đen xoăn, <b>green sweater</b>, không đeo kính."),
 ("What’s the weather like today?", 2, ("rainy", "sunny", "cloudy"), "“But now it’s <b>cloudy</b> and cold.” Nắng là lúc mẹ thức dậy."),
 ("What’s the film that Jane is watching about?", 1, ("a pirate", "a girl who dances", "a monster"), "“It’s about a girl who’s very good at <b>dancing</b>.”"),
 ("Where’s Jill’s homework?", 0, ("under the towel", "on the desk", "in the school bag"), "“Why was it <b>under your towel</b>?”")])
part4(25, "What does Nick want to do today? → <b>read his new book</b>", [
 ("What part of her body did Pat hurt?", 1, ("her leg", "her arm", "her head"), "“But my <b>arm</b> hurts.” Đầu và chân đều ổn."),
 ("What animal did Sally see at the farm?", 0, ("chickens", "sheep", "horses"), "“We saw a lot of <b>chickens</b>!”"),
 ("What does Peter want to do on his birthday?", 1, ("go to the sports centre", "go to the zoo", "go to the cinema"), "“Can we go to the <b>zoo</b>?”"),
 ("What did Mary lose at the park?", 2, ("her coat", "her doll", "her scarf"), "“I lost my new purple <b>scarf</b>.” Áo khoác thì tìm thấy rồi."),
 ("What does Tom have to drink?", 1, ("milk", "orange juice", "lemonade"), "“How about some <b>orange juice</b>?” – “Yes, please!”")])

from tranh_b import AT
part5(21, "the man who’s fishing → <b>red trousers</b>", AT[21], [["boy1", "green", "T-shirt của bạn trai chơi cát <b>gần biển hơn</b> (nearer to the sea)."], ["blanket", "purple", "Tấm <b>blanket</b> hai người đang ngồi."],
 ["sail", "yellow", "Cánh buồm của chiếc thuyền <b>nhỏ hơn</b> (the smaller boat)."], ["bird", "pink", "Chú chim đậu trên bãi biển, <b>cạnh chú câu cá</b>."]], "Write this word on the <b>bigger boat</b>: {{wet~~“Write the word ‘<b>wet</b>’ on one of the boats.”}}")
part5(23, "the clock → <b>pink</b>", AT[23], [["coat1", "green", "Áo khoác của bạn gái <b>cao hơn</b> (the taller girl)."], ["dog1", "brown", "Chú chó ngồi <b>dưới ghế</b> (under the chair)."],
 ["dress", "orange", "Váy của cô tóc dài thẳng <b>đang nghe nhạc</b>."], ["flower", "yellow", "<b>Bông hoa</b> trên mũ của cô đang đọc sách."]], "Write this word on the man’s <b>big bag</b>: {{bag~~“Can you write the word ‘<b>bag</b>’ on it?”}}")
part5(25, "the girl who’s eating the soup → <b>green sweater</b>", AT[25], [["lamp1", "yellow", "Cây đèn <b>cạnh kệ sách</b> (next to the bookcase)."], ["truck1", "blue", "Chiếc xe tải <b>to hơn</b> (the bigger one)."],
 ["pine", "grey", "Trái <b>pineapple</b> (khóm) trong tô trái cây."], ["dress1", "purple", "Đồ của bạn gái <b>tóc dài thẳng</b> đang xem TV."]], "Write this word on the wall, under the <b>bottom picture</b>: {{sun~~“Can you write the word ‘<b>sun</b>’ on the wall under the picture?”}}")
