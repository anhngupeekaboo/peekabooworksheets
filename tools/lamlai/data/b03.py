"""Movers C Day 16 (Practise & Pass Practice Test, Listening) và Flyers C Day 25 (Fantastic Flyers PT, Listening).
   Flyers C Day 25: chỉ thêm phần A, giữ nguyên bài dictation sẵn có của trang."""
import b02 as L
from b02 import segs, letters, T
from tranh_b import AT
P = {}
def add(path, *bl): P[path] = list(bl)
M, F = "movers-c-day16/bai-%d", "grf-flyers-c-day25/bai-%d"
def fsegs(): return {"segs": [["Ex" if i == 0 else str(i), f"audio/s{i}.mp3"] for i in range(6)]}
def who(path, sg, pins, tag, ex, rows):
    add(path, {"rub": "<b>Part 1.</b> Listen. Who are they? Tap a letter, then tap the gap."}, sg, {"ex": ex}, {"map": T % "p1", "pins": pins, "tag": tag}, letters([p[0] for p in pins]), {"rows": [f"<b>{n}</b> [[{a}~~{e}]]" for n, a, e in rows]})
def pick(path, sg, ex, qs):
    add(path, {"rub": "<b>Part 4.</b> Listen and tap the correct picture: <b>A, B or C</b>."}, sg, {"ex": ex},
        {"mcq": [[q, *[("*" if i == a else "") + o for i, o in enumerate(opts)], "~" + e] for q, a, opts, e in qs], "imgs": [[T % f"q{i}{x}" for x in "abc"] for i in range(1, 6)]})
def pins(box, m): return [[k, round(100 * (x - box[0]) / (box[2] - box[0]), 1), round(100 * (y - box[1]) / (box[3] - box[1]), 1)] for k, (x, y) in m.items()]

bx = (22, 418, 2240, 2112)
who(M % 2, segs(), pins(bx, {"A": (480, 1270), "B": (1040, 1195), "C": (1225, 1010), "D": (160, 1390), "E": (1905, 1165), "F": (2100, 1165), "G": (1700, 1490), "H": (1330, 1655), "I": (2010, 1585)}), pins(bx, {"the teacher": (440, 2080)}),
    "The woman wearing a pink sweater and a green skirt → <b>the teacher</b>", [
 ("Sally", "F", "Hai bạn gái đang cười và nhảy, Sally mặc <b>green trousers and pink shoes</b>."), ("Paul", "C", "“Who’s the boy <b>sitting under the tree</b>? – That’s Paul.”"), ("Fred", "D", "“He’s <b>carrying a ball</b>.”"),
 ("Peter", "G", "“The boy who’s <b>eating a sandwich</b>… wearing an <b>orange T-shirt</b>.”"), ("Mary", "H", "“Wearing a <b>blue T-shirt</b>. She’s got long, straight brown hair”, đang ăn táo.")])
add(M % 3, {"rub": "<b>Part 2.</b> Listen and write <b>one word or a number</b>."}, segs(), {"pics": [[T % "p2", "Fred is writing an email about his birthday party."]]}, {"h": "Fred’s birthday party"}, {"ex": "When: <b>Saturday</b>"}, {"rows": [
 "Where: {{Green~~“Capital G-R-E-E-N”: <b>Green</b> Park.}} Park", "The weather: {{sunny~~“It was <b>sunny</b>.”}}", "How many children: {{six|6~~Three boys, two girls and me: “That’s <b>six</b> people.”}}",
 "Activities: eating cake and playing {{football~~“We ate cake and we played <b>football</b>.”}}", "Favourite present: a {{DVD~~“A <b>DVD</b> of my favourite film.”}}"]})
add(M % 4, {"rub": "<b>Part 3.</b> Where did they go on Saturday? Listen and tap the letter."}, segs(), {"ex": "Mum → <b>the hospital</b>"}, letters(list("ABCDEFG"), True), {"rows": [f"<b>{n}</b> [[{a}~~{e}]]" for n, a, e in [
 ("Dad", "F", "“He went to the <b>market</b> and bought some fruit and vegetables.”"), ("Jack", "E", "Không đến thư viện: “He went to the <b>swimming pool</b>.”"), ("Paul", "C", "“He went to the <b>sports centre</b> with his friend.”"),
 ("Lily", "G", "“She went to the <b>library</b> on Saturday.”"), ("Mary", "B", "“We went to a <b>café</b> in town with her parents.”")]]})
pick(M % 5, segs(), "What did the children do yesterday? → <b>They had a picnic.</b>", [
 ("What did they take?", 2, ("skates", "comics", "a camera"), "“I took my <b>camera</b> because I wanted to take photos.”"), ("What was the weather like?", 0, ("hot and sunny", "snowy", "cloudy"), "“It was <b>hot and sunny</b>.”"),
 ("What did they find?", 1, ("a bowl", "a map", "a dog"), "“An old <b>map</b>. It was in an old box.”"), ("What was in the tree?", 1, ("a monkey", "a parrot", "a coconut"), "“There was a beautiful <b>parrot</b> in the tree.”"),
 ("What did they do at home?", 2, ("read a book", "wrote in a notebook", "wrote an email on the computer"), "“We looked at our photos on the <b>computer</b> and we wrote an <b>email</b>.”")])
def paint(path, sg, ex, k, want, rows):
    add(path, {"rub": "<b>Part 5.</b> Listen. Tap a colour, then tap the picture. Then write."}, sg, {"ex": ex}, {"paint": T % "p5", "zones": "../tranh/p5map.png", "at": AT.get(k, {}), "want": want}, {"rows": rows})
paint(M % 6, segs(), "the lake → <b>blue</b>", 16, [["trousers", "pink", "Quần của <b>bạn gái nhảy dây</b> (the girl’s trousers)."], ["dog", "brown", "Chú chó đang <b>ngủ trên cỏ</b>."], ["climb", "red", "T-shirt của bạn trai <b>đang trèo cây</b>."], ["ball", "green", "<b>Quả bóng</b> (the football)."]],
      ["Write the name of the park on the sign: {{King’s|Kings|King’s Park~~“Capital K-I-N-G-S, that’s <b>King’s</b>.”}} Park"])

bx = (79, 152, 1013, 1278); mp = lambda X, Y: ((X - 4) / .597, (Y - 2) / .597)
who(F % 2, fsegs(), pins(bx, {k: mp(*v) for k, v in {"A": (306, 133), "B": (354, 176), "C": (98, 292), "D": (262, 312), "E": (503, 300), "F": (152, 390), "G": (487, 543)}.items()}), pins(bx, {"Matt": mp(250, 104)}),
    "The boy skiing down the mountain in a red scarf → <b>Matt</b>", [
 ("Emma", "D", "“The girl wearing a <b>pink sweater</b>. She’s <b>taking a photo</b>.”"), ("George", "F", "“Is he the boy with the <b>sledge</b>? – Yes.”"), ("Jack", "G", "“He’s eating a bar of <b>chocolate</b>! He’s Jack.”"),
 ("Peter", "E", "Bạn trai cạnh quán cà phê, đang <b>making a snowball</b>."), ("Jane", "C", "“Who’s the <b>girl skiing near Matt</b>?… her name’s Jane.”")])
add(F % 4, {"rub": "<b>Part 3.</b> Daisy is talking about her holiday photos. Where was each photo? Listen and tap the letter."}, fsegs(), {"ex": "Daisy and Jane on a boat → <b>the lake</b>"}, letters(list("ABDEFGH"), True), {"rows": [
 f'<img class="lnm big" src="{T % f"n-{i}"}" alt="Photo {i}"> [[{a}~~{e}]]' for i, (a, e) in enumerate([("G", "“That is at the <b>police station</b>. Jane lost her bag at the airport!”"), ("E", "“He’s outside the <b>hotel</b> in Como.”"), ("F", "“We are at the <b>circus</b>!”"),
 ("D", "“We went on a day trip to a <b>village</b> near the lake.”"), ("A", "“We went to an <b>island</b> for the day.”")], 1)]})
pick(F % 5, fsegs(), "What were Jill’s dad’s favourite movies when he was young? → <b>films about space and aliens</b>", [
 ("What were Jill’s dad’s favourite books?", 1, ("love stories", "history books", "space books"), "“But I liked <b>history</b> books more.”"), ("What sport did Jill’s dad like watching on TV?", 1, ("basketball", "football", "tennis"), "“I always watched the <b>football</b> match on Sunday.”"),
 ("How did Jill’s dad spend his free time?", 2, ("having picnics", "playing football", "cycling"), "“We loved going <b>cycling</b> with our friends.”"), ("What was Jill’s dad’s favourite food?", 0, ("pasta", "vegetables", "hamburgers"), "“I liked hamburgers, but I loved <b>pasta</b> the best!”"),
 ("Where did Jill’s dad go on holiday?", 1, ("to the beach", "to a farm with horses", "to the mountains"), "“She lived on a <b>farm with horses</b>.”")])
paint(F % 6, fsegs(), "the car → <b>pink</b>", 125, [["fence", "orange", "<b>Hàng rào</b> (the fence)."], ["shirt", "red", "Áo của <b>bạn gái</b>. “Just the shirt.”"], ["cows", "brown", "<b>Đàn bò</b> (the cows)."]],
      ["Write the name of the farm on the gate: {{Strawberry~~“Write <b>Strawberry</b> on the gate, please.”}} Farm", "Write the name of the fruit stall on the sign: {{Delicious~~“Write <b>Delicious</b> on the sign.”}} Fruits"])
