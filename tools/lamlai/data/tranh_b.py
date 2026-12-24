"""Tranh cho Movers C Day 16, 21–26 (Movers B3 dùng chung) và GRF Flyers C Day 25.
   Tranh mới đã nằm rời trong img/new thì trỏ thẳng tới (moi); tranh còn ghép trang thì cắt ra (B); TO là vùng tô màu."""
import json, pathlib

def moi(day, n):
    """Tên tranh trong bài -> file tranh mới của ngày đó."""
    if day == 16 or n in ("p5", "p5map"): return f"tranh/{n}"
    if n == "p1": return "img/l1-scene" if day == 21 else "img/new/p1-scene"
    if n == "p2": return "img/new/p2-head"
    if day in (22, 24, 26):
        x = {"p4": "p4-sandwich" if day == 22 else "p4-head", "p5a": "p5-1", "p5b": "p5-2", "p5c": "p5-3", "p6": "p6-park" if day == 22 else "p6-scene"}
        return "img/new/" + (x.get(n) or n.replace("w-", "p1-", 1).replace("t-", "p3-", 1))
    if n == "q5a" and day == 23: return "tranh/q5a"  # khăn che bài tập: tranh vẽ riêng
    if n[0] == "q": return f"img/new/p4-{n[1:]}"
    if n[0] == "l": return f"img/new/p3-{n[2:].lower()}"
    return "img/new/p3-" + ("p-" if day == 25 else "") + {"aunt-zoe": "zoe", "uncle-fred": "fred", "board-game": "boardgame", "mr-lily": "mrlily", "aunt-alice": "alice"}.get(n[2:], n[2:])

def let(m): return {f"l-{k}": v for k, v in m.items()}
def nam(m): return {"n-" + k: v for k, v in m.items()}
def tri(i, xs, ys): return {f"q{i + r}{'abc'[c]}": (x0, y0, x1, y1) for r, (y0, y1) in enumerate(ys) for c, (x0, x1) in enumerate(xs)}
_x = [(24, 209), (237, 422), (450, 635)]; _f = [(117, 382), (412, 676), (706, 972)]
# Khung cắt: tọa độ trên trang rộng W điểm. Khóa 16: movers-c-day16; khóa 125: grf-flyers-c-day25.
B = {
 16: {("p1", 982): {"p1": (39, 79, 943, 755)}, ("p2", 692): {"p2": (2, 478, 690, 690)},
      ("p3", 692): let({k: (x + 3, y + 3, x + 144, y + 143) for k, x, y in [("A", 18, 18), ("B", 18, 201), ("C", 18, 567), ("D", 527, 18), ("E", 527, 201), ("F", 527, 384), ("G", 527, 567)]}),
      ("p4a", 659): tri(1, _x, [(313, 497), (585, 769)]), ("p4b", 659): tri(3, _x, [(42, 226), (313, 497), (585, 769)])},
 125: {("bai-2/img/l1", 1092): {"p1": (81, 154, 1011, 1276)},
       ("bai-4/img/l3a", 868): nam({str(i): (49, a + 3, 262, b - 3) for i, (a, b) in enumerate([(276, 428), (461, 613), (647, 800), (832, 985), (1017, 1170)], 1)}),
       ("bai-4/img/l3b", 944): let({k: (137 + 413 * (i % 2), 145 + 350 * (i // 2), 395 + 414 * (i % 2), 404 + 350 * (i // 2)) for i, k in enumerate("ABCDEFGH") if k != "C"}),
       ("bai-5/img/l4a", 1092): tri(1, _f, [(650, 914), (1078, 1342)]), ("bai-5/img/l4b", 1092): tri(3, _f, [(351, 614), (808, 1072), (1234, 1500)]),
       ("bai-6/img/l5", 1042): {"p5": (0, 144, 1042, 1332)}},
}

# Tranh tô màu, tọa độ trên tranh rộng RONG điểm. Mỗi vật là danh sách điểm nằm trong nét khép kín, hoặc danh sách đa giác,
# hoặc {"pts", "thr": chỉ coi nét đậm hơn mức này là nét, "holes": tô luôn hoa văn bên trong}.
P5 = {21: "img/new/p5-scene", 23: "img/new/p5-scene", 25: "img/new/p5-scene", 16: "img/p5"}
RONG = {21: 733.7, 23: 733.5, 25: 733.5, 16: 792, 125: 2084}
MAU = {21: ([(46, 418), (76, 428), (35, 470), (75, 480)], (248, 113, 113)), 23: ([(585, 215), (612, 223), (640, 195)], (249, 168, 200)), 25: ([(96, 428), (70, 450), (78, 402), (92, 410)], (134, 209, 134)), 16: ([(596, 148), (676, 198), (756, 158)], (125, 190, 245))}
TO = {
 21: {"boy1": [(316, 500), (345, 485)], "blanket": {"pts": [(60, 855), (300, 920), (420, 930), (640, 850)], "thr": 110}, "sail": [(361, 233), (406, 233)], "bird": [(121, 512), (146, 488)],
      "bird2": [(205, 145)], "boy2": [(641, 490)], "man": [(581, 750), (520, 730), (615, 730)], "ship": [(596, 268)]},
 23: {"coat1": [(236, 500), (275, 470), (215, 440), (272, 560)], "coat2": [(320, 540), (345, 500), (300, 545)], "dog1": [(76, 830), (41, 836), (96, 780)], "dog2": [(686, 510), (676, 455)],
      "dress": {"pts": [(440, 700), (400, 500), (462, 525), (494, 800), (369, 800), (490, 520)], "holes": 1}, "flower": [[(96 + round(23 * __import__("math").cos(a / 3.82)), 450 + round(23 * __import__("math").sin(a / 3.82))) for a in range(24)]],
      "hat": [(50, 485), (140, 470)], "shirt": [(576, 490)]},
 25: {"lamp1": [(174, 125)], "truck1": [(136, 825), (106, 830), (186, 853), (211, 850), (146, 800), (141, 860)],
      "pine": [[(256, 393), (252, 368), (261, 358), (252, 343), (262, 343), (258, 331), (271, 324), (284, 331), (281, 343), (292, 340), (286, 356), (290, 370), (288, 390), (274, 396)]],
      "dress1": [(556, 495), (530, 485), (535, 550), (586, 560)], "dress2": [(646, 480), (690, 490), (650, 550), (690, 550)], "lamp2": [(350, 326), (364, 322), (357, 318)], "truck2": [(316, 850), (340, 855)], "sofa": [(476, 640)]},
 16: {"trousers": [(386, 348), (414, 372)], "dog": [(536, 360), (556, 368), (511, 363)], "climb": [(141, 133)], "ball": [[(242 + round(28 * __import__("math").cos(a / 3.82)), 509 + round(28 * __import__("math").sin(a / 3.82))) for a in range(24)]],
      "kick": [(116, 420)], "kickt": [(106, 473)], "top": [(386, 323)], "girl": [(601, 288)], "girl2": [(686, 295)], "sign": [(676, 468)]},
}
TO[125] = {"fence": [(100, 1140), (100, 1185), (400, 1120), (450, 1150), (650, 1060), (307, 1165), (720, 1030), (890, 895), (1400, 2040), (1400, 2075), (1400, 2250), (1525, 2200), (1640, 2040), (1640, 2075), (1640, 2250), (1780, 2200), (1900, 2040), (1900, 2075), (1900, 2250), (2015, 2200), (2070, 2075), (2070, 2250), (1335, 2200), (1205, 2200)],
  "shirt": [(1240, 870)], "cows": [(230, 870), (250, 720), (580, 720)], "boy": [(830, 950)], "boyt": [(820, 1080)], "girlt": [(1212, 960), (1262, 955)], "gate": [(400, 1340)], "trees": [(400, 300)], "bush": [(1300, 750)]}
_f = pathlib.Path(__file__).with_name("tomau.json")
AT = {int(k): v for k, v in json.loads(_f.read_text()).items()} if _f.exists() else {k: {} for k in TO}
