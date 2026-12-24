"""GRF Flyers C (Practise & Pass): phần nghe còn dán ảnh chụp sách → chọn tranh, chấm chữ cái."""
P = {}
D, X = "grf-flyers-c-day%d/bai-5", "img/x-%s.jpg"
def au(f): return f'<audio controls preload="none" src="audio/{f}.mp3"></audio> '
def pick(qs, n=1, abc="abc", pre="q"):
    return {"mcq": [[au(f) * bool(f) + q, *[("*" if i == a else "") + o for i, o in enumerate(opts)], "~" + e] for f, q, a, opts, e in qs], "imgs": [[X % f"{pre}{i}{x}" for x in abc] for i in range(n, n + len(qs))]}
def let(ls, pre): return {"bank": ls, "t": "Tap a letter, then tap the gap", "keep": 1, "img": [X % f"{pre}{l}" for l in ls]}
RUB = {"rub": "Listen and tap the correct picture: <b>A, B or C</b>."}
FULL = {"p": "Cả bài: " + au("full")}
P[D % 16] = {"qa": [RUB, FULL, {"ex": au("q0") + "What was the weather like? → <b>A</b> (snowy)"}, pick([
  ("q1", "Which snowman has Betty made?", 0, ("hat and scarf, no gloves", "hat, scarf and gloves", "hat and gloves, no scarf"), "“He’s wearing my old <b>hat</b>… my <b>scarf</b> too, but he <b>hasn’t got any gloves</b>.”"),
  ("q2", "Where is she going to go?", 2, ("the park", "the road", "the hill"), "“I’m going to climb the <b>hill</b>.” Bẫy: park, roads."),
  ("q3", "Who is she going to meet?", 0, ("Katy and her older brother", "Katy", "Katy and her mum"), "“Katy… Her mum’s at work. Her <b>older brother</b> is going to come with us.”"),
  ("q4", "What is she going to take?", 0, ("a camera", "a sledge", "a hat"), "Sledge bị hỏng, bạn ấy không thích mũ → “I’m going to take my <b>camera</b>.”"),
  ("q5", "What time does she have to come home?", 1, ("five o’clock", "half past five", "six o’clock"), "“Six o’clock? – No, that’s too late… <b>half past five</b>.”")])]}
P[D % 6] = {"qa": [{"rub": "Listen. Which holiday are they talking about? Tap a letter, then tap the gap."}, {"p": au("p10")}, let(list("ABC"), "o"), {"rows": [
  "<b>Holiday 1</b> – Helen [[C~~Helen: seaside, summer, <b>hotel</b>. Bẫy: “tent”.]]", "<b>Holiday 2</b> – Michael [[A~~Michael: mountains, last winter, <b>skiing</b>.]]", "<b>Holiday 3</b> – Katy [[B~~Katy: <b>camping</b>, tent, last spring.]]"]},
  {"rub": "What did they take? Listen and tap the correct picture."}, {"p": au("p11")}, pick([("", "Michael took …", 0, ("a sledge", "skis"), "“I took a <b>sledge</b>! I had races in the snow.”"), ("", "Katy took …", 0, ("a torch", "a football"), "“My <b>torch</b>. We went camping…”")], 1, "ab", "t")],
 "qb": [{"rub": "Listen. What is each person’s favourite holiday? Tap a letter, then tap the gap."}, FULL, {"ex": au("q0") + "→ <b>H</b> (a tent)"}, let(list("ABCDEFG"), "p"), {"rows": [f"{au(f'q{i}')}<b>{n}</b> [[{a}~~{e}]]" for i, (n, a, e) in enumerate([
  ("Richard", "B", "“He stayed in a hotel. He went to the <b>beach</b> every day.”"), ("Betty", "F", "“<b>Skiing</b> in the mountains. Betty went on holiday in the winter.”"), ("Sarah", "A", "“Sarah went on a trip with the school <b>volleyball</b> team.”"),
  ("Michael", "G", "“He went by train and he took a big <b>suitcase</b> with him.”"), ("Mrs Brown", "E", "“She likes running. She ran in a big <b>race</b>.” Tranh thừa: C, D.")], 1)]}]}
P[D % 11] = {"qa": [{"rub": "Listen and tap the correct answer."}, {"pics": [[X % "john", "John is working in the garden."]]}, pick([("p15", "What did John find in the bag?", 2, ("a glass jar with a key", "a blue plastic box", "a wooden box"), "“Inside, he found a box. It was made of <b>wood</b>, and there was a metal key in it.”")], 1, "abc", "j"),
  {"mcq": [[au("p16") + "The bag was made of …", "paper", "*plastic", "~“It was a <b>plastic</b> bag!”"], ["The box was made of …", "*wood", "wool", "~“It was made of <b>wood</b>.”"], ["The key in the box was made of …", "gold", "*metal", "~“a <b>metal</b> key”"], ["There was a … in the envelope.", "letter", "*card", "~“inside the envelope was a birthday <b>card</b>”"], ["The … was very old.", "*stamp", "comb", "~“The <b>stamp</b> on the envelope was very old.”"]]}],
 "qb": [RUB, FULL, {"ex": au("q0") + "What did Jane lose at the swimming pool? → <b>keys</b>"}, pick([
  ("q1", "Which bowl did William buy for his mother?", 0, ("the glass bowl", "the red bowl", "the green bowl"), "“It’s made of <b>glass</b>. You can put flowers in it, or fruit.”"),
  ("q2", "Where is the telephone in Emma’s house?", 1, ("on the cooker", "on the shelf next to the fridge", "on the table"), "“Is it on the table next to the letters? – <b>No</b>, I think it’s on the <b>shelf next to the fridge</b>.”"),
  ("q3", "Where did Harry go last summer?", 2, ("to the beach", "to the mountains", "to the countryside"), "“We usually go to the mountains, <b>but</b> last summer we went camping in the countryside… near some <b>trees</b>.”")])]}
def pt(m): return [[k, round(100 * (x - 866) / 816, 1), round(100 * (y - 104) / 758, 1)] for k, x, y in m]
P[D % 13] = {"qa2": [{"rub": "Listen. Who are they? Tap a letter, then tap the gap."}, {"p": au("p3")}, let(list("ABCDEF"), "l"), {"rows": [
  "<b>Harry</b> [[F~~a boy <b>kicking a ball</b>]]", "<b>David</b> [[A~~a man <b>singing</b>]]", "<b>Emma</b> [[C~~a girl <b>walking</b>]]", "<b>Emma’s mum</b> [[B~~a woman with a <b>microphone</b>]]", "<b>Robert’s dad</b> [[D~~a <b>businessman</b>]]", "<b>Peter and Helen</b> [[E~~two children <b>painting</b>]]"]}],
 "qb": [{"rub": "Listen. Who are they? Tap a letter, then tap the gap."}, FULL, {"ex": au("q0") + "→ <b>Betty</b>"}, {"map": X % "pass", "pins": pt([("A", 1022, 318), ("B", 1240, 350), ("C", 1366, 352), ("D", 1500, 370), ("E", 1284, 528), ("F", 1434, 484), ("G", 1554, 506), ("H", 1656, 288)]), "tag": pt([("Betty", 1010, 116)])},
  {"bank": list("ABCDEFGH"), "t": "Tap a letter, then tap the gap", "keep": 1}, {"rows": [f"{au(f'q{i}')}<b>{n}</b> [[{a}~~{e}]]" for i, (n, a, e) in enumerate([
  ("Richard", "E", "“He’s getting out of a <b>silver car</b>. He’s wearing PE <b>shorts</b>.”"), ("Michael", "A", "“He’s the boy with the <b>umbrella</b>.”"), ("Katy", "G", "“The girl with the small <b>brown dog</b>? … That’s Katy.”"),
  ("Emma", "C", "“It’s <b>white, with black spots</b>… She’s carrying her dog!”"), ("William", "B", "“the boy who’s <b>taking off his gloves</b>… that’s William.”")], 1)]}]}
