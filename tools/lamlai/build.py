#!/usr/bin/env python3
"""Dựng bài làm trực tiếp từ data/*.py (chữ thật thay cho ảnh trang sách). Máy: theme/live.js + live.css.
   python3 tools/lamlai/build.py [chuỗi lọc đường dẫn]     dựng trang
   python3 tools/lamlai/build.py --tranh                   cắt lại tranh minh họa từ ảnh cũ (chỉ khi ảnh cũ còn)
   python3 tools/lamlai/build.py --nghe                    tạo lại file nghe giọng máy (cần edge-tts, ffmpeg)"""
import html, importlib, json, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0, str(HERE / "data"))
sys.dont_write_bytecode = True
TOK = re.compile(r"\{\{([\s\S]+?)\}\}|\[\[([\s\S]+?)\]\]|\(\(([\s\S]+?)\)\)")
VER = 6

def pages():
    out = {}
    for f in sorted((HERE / "data").glob("[ab][0-9]*.py")):
        out.update(importlib.import_module(f.stem).P)
    return out

def walk(bl):
    for b in bl:
        yield b
        if "split" in b:
            yield from walk(b["split"][0]); yield from walk(b["split"][1])

def check(name, bl):
    """Đếm câu và bắt lỗi soạn: từ trong khung không khớp ô trống, câu trắc nghiệm không có đúng một đáp án."""
    n, bank, used = 0, None, []
    def close():
        if bank is not None:
            left = list(bank)
            for a in used:
                assert a[0] in left, f"{name}: '{a[0]}' không có trong khung từ"
                left.remove(a[0])
    for b in walk(bl):
        if "bank" in b:
            close(); bank, used = b["bank"], []
        texts = [b["p"]] if "p" in b else b.get("rows", []) if "rows" in b else [c for r in b["tbl"]["rows"] for c in r] if "tbl" in b else []
        for t in texts:
            for g, s, c in TOK.findall(t):
                n += 1; body, _, ex = (g or s or c).partition("~~")
                assert ex, f"{name}: thiếu giải thích: {body}"
                if s: used.append(body.split("|"))
                if c: assert body.count("*") == 1 and len(set(body.split("|"))) == 3, f"{name}: {body}"
        for q, *o in b.get("mcq", []):
            n += 1; assert o[-1][0] == "~", f"{name}: thiếu giải thích: {q}"
            assert sum(x[0] == "*" for x in o[:-1]) == 1 and len(set(o)) == len(o), f"{name}: {q}"
        n += len(b.get("want", []))
        n += len(b.get("uj", [])) + len(b.get("order", []))
    close()
    return n

DICT = json.loads((HERE / "data/dict.json").read_text(encoding="utf-8"))
BOO = {"2": "quiz", "3": "read", "4": "spell", "5": "pirate", "6": "write"}
SHELL = """<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>@title</title>
<link rel="icon" href="../../theme/boo/movers.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@600;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../../theme/peek.css?v=1">
<link rel="stylesheet" href="../../theme/bank.css?v=1">
<link rel="stylesheet" href="../../theme/ws.css?v=1">
<link rel="stylesheet" href="../../theme/live.css?v=@ver">
<script src="../../theme/peek.js?v=1"></script>
<script src="../../theme/bank.js?v=1"></script>
<script src="../../theme/live.js?v=@ver"></script>
</head>
<body class="ws ws-ex">
<div class="zbar"><a class="home" href="../">🏠 @home</a><div class="zoom" aria-label="Phóng to thu nhỏ"><button id="zout" type="button" aria-label="Thu nhỏ">−</button><span id="zv">100%</span><button id="zin" type="button" aria-label="Phóng to">+</button><button id="zreset" type="button" aria-label="Về 100%" style="font-size:14px">↺</button></div></div>
<div class="page">
<header class="ws-top ws-sm"><div class="ws-in"><div class="ws-hero"><div class="ws-txt"><span class="ws-pill">@pill</span><h1>@h1</h1><p>@n câu · làm trực tiếp trên trang</p></div><img class="ws-boo" src="../../theme/boo/@boo.png" alt=""></div></div></header>
<main class="wrap">
<section class="card wide"><h2><span class="tag">@tag</span> @head</h2><div id="m"></div></section>
@partb@nav
<p style="text-align:center;color:#9a8a6a;font-size:14px;margin-top:14px">PEEKABOO ENGLISH CENTER · Hotline 0888 545 159</p>
</main></div>
<script>
PK.zoom&&PK.zoom();
LIVE.page(document.getElementById('m'),@data);
</script>
@extra<script src="../../lookup/lookup.js" defer></script>
</body>
</html>
"""
def dump(bl): return json.dumps(bl, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")

def shell(name, bl, n, s):
    """Trang Movers: dựng khung mới, giữ tên bài và tiêu đề cũ."""
    k = name[-1]; d = name.split("/")[0]
    if "LIVE.page" in s:
        pill = re.search(r'ws-pill">([^<]*)<', s)[1]
    else:
        pill = re.search(r"</i>Peekaboo GRF ([^<]*) · Bài \d</span>", s)[1]
    title, h1 = re.search(r"<title>([^<]*)<", s)[1], re.search(r"<h1>([^<]*)</h1>", s)[1]
    home = " · ".join(pill.split(" · ")[:2]); head = re.sub(r"^Bài \d+ – (Dictation )?", "", h1)
    nav = '<nav class="nav">' + (f'<a href="../bai-{int(k)-1}/">← Bài {int(k)-1}</a>') + (f'<a href="../bai-{int(k)+1}/">Bài {int(k)+1} →</a>' if (ROOT / d / f"bai-{int(k)+1}").exists() else '<a href="../">🏠 Về trang Day</a>') + "</nav>"
    from tranh_b import moi
    day = int(d[-2:]) + (8 if d.startswith("movers-b3") else 0)
    data = re.sub(r"\.\./tranh/([\w-]+)\.jpg", lambda m: f"../{moi(day, m[1])}.jpg", dump(bl))
    if d.startswith("movers-b3"): data = re.sub(r"\.\./(tranh|img)/", rf"../../movers-c-day{day}/\1/", data)
    if d.startswith("movers-b3"): d = f"movers-c-day{int(d[-2:]) + 8}"
    dic = DICT.get(f"{d[-2:]}-{k}")
    partb = '<section class="card wide"><h2><span class="tag">Phần B</span> Dictation</h2><div id="d"></div></section>\n' if dic else ""
    extra = f'<script src="../../theme/dict.js?v={VER}"></script>\n<script>\nLIVE.dict(document.getElementById(\'d\'),{dump(dic)});\n</script>\n' if dic else ""
    tag = "Phần A" if dic else f"Bài {k}"
    v = dict(extra=extra, partb=partb, title=title, ver=VER, home=home, pill=pill, h1=h1, n=n, boo="listen" if dic else BOO[k], tag=tag, head=head, nav=nav, data=data)
    return re.sub(r"@(title|ver|home|pill|h1|boo|tag|head|nav|data|extra|partb|n(?!\w))", lambda m: str(v[m[1]]), SHELL)

def them(name, bl, s):
    """Trang đã có dictation tương tác: bỏ ảnh trang sách, thêm phần A phía trên."""
    s = re.sub(r"<!--A-->.*?<!--/A-->\n?", "", s, flags=re.S)
    s = re.sub(r'<p>(<img class="pic" src="img/l[^>]*>)+</p>', "", s)
    part = re.search(r"Listening Part (\d)", s)[1]
    s = s.replace("</head>", f'<!--A--><link rel="stylesheet" href="../../theme/live.css?v={VER}"><script src="../../theme/live.js?v={VER}"></script><!--/A-->\n</head>')
    s = s.replace('<section class="card">', f'<!--A--><section class="card wide"><h2><span class="tag">Phần A</span> Listening Part {part}</h2><div id="m"></div></section><!--/A-->\n<section class="card">', 1)
    s = s.replace('<span class="tag">Dictation</span> Listening', '<span class="tag">Phần B</span> Dictation · Listening')
    return s.replace('<script src="../../lookup/', f"<!--A--><script>\nLIVE.page(document.getElementById('m'),{dump(bl)});\n</script><!--/A-->\n" + '<script src="../../lookup/')

def tung_phan(name, parts, s):
    """parts: {id vùng câu hỏi cũ: khối LIVE}. Giữ tiêu đề từng phần, thay ruột bằng bài tương tác."""
    js = "".join(f"LIVE.page(document.getElementById('m-{k}'),{dump(b)});\n" for k, b in parts.items())
    if "<!--A-->" not in s:
        s = s.replace("</head>", f'<link rel="stylesheet" href="../../theme/live.css?v={VER}"><script src="../../theme/live.js?v={VER}"></script>\n</head>')
        for k in parts:
            s, n = re.subn(rf'(<section class="card)("><h2>(?:(?!</h2>).)*</h2>)(?:(?!</section>).)*<div id="{k}"></div>(?:(?!</section>).)*</section>', rf'\1 wide\2<div id="m-{k}"></div></section>', s, flags=re.S); assert n == 1, (name, k)
            s, n = re.subn(rf"^\{{const it=PK\.mcq\(document\.getElementById\('{k}'\).*\n", "", s, flags=re.M); assert n == 1, (name, k)
        s = s.replace('<script src="../../lookup/', '<!--A--><!--/A-->\n<script src="../../lookup/')
    return re.sub(r"<!--A-->.*?<!--/A-->", lambda m: f"<!--A--><script>\n{js}</script><!--/A-->", re.sub(r"(theme/live\.(?:css|js)\?v=)\d+", rf"\g<1>{VER}", s), flags=re.S)

def build(name, bl):
    n = sum(check(name, b) for b in bl.values()) if isinstance(bl, dict) else check(name, bl)
    f = ROOT / name / "index.html"
    s = f.read_text(encoding="utf-8")
    if name.startswith("grf-flyers"):
        f.write_text((tung_phan if isinstance(bl, dict) else them)(name, bl, s), encoding="utf-8"); return n
    if name.startswith("movers-"):
        f.write_text(shell(name, bl, n, s), encoding="utf-8")
        return n
    title = re.search(r"</span> ([^<]*)</h2>", s).group(1)
    s = re.sub(r'<p>[^<]*</p></div><img class="ws-boo"', f'<p>{n} câu · làm trực tiếp trên trang</p></div><img class="ws-boo"', s)
    s = re.sub(r'<section class="card.*?</section>', lambda m: f'<section class="card wide"><h2><span class="tag">Worksheet</span> {title}</h2><div id="m"></div></section>', s, flags=re.S)
    s = re.sub(r'<link rel="stylesheet" href="\.\./assets/ow\.css[^>]*>\n|<script src="\.\./assets/ow\.js[^>]*></script>\n', "", s)
    s = re.sub(r'<(link|script)[^>]*theme/live\.[^>]*>(</script>)?\n', "", s)
    s = s.replace("</head>", f'<link rel="stylesheet" href="../../theme/live.css?v={VER}">\n<script src="../../theme/live.js?v={VER}"></script>\n</head>')
    data = dump(bl)
    s = re.sub(r"<script>\nPK\.zoom.*?</script>", lambda m: "<script>\nPK.zoom&&PK.zoom();\nLIVE.page(document.getElementById('m')," + data + ");\n</script>", s, flags=re.S)
    assert "LIVE.page" in s and "OW." not in s and "/lw/" not in s, name
    f.write_text(s, encoding="utf-8")
    return n

# tranh minh họa cắt ra từ ảnh cũ: file mới -> (ảnh cũ, khung cắt)
TRANH = {
 "ket-a-day5-6": {"emma1": ("9302602/9302602001", (126, 413, 553, 698)), "emma2": ("9302602/9302602001", (557, 413, 899, 698)), "emma3": ("9302602/9302602001", (133, 719, 899, 1003))},
 "ket-a-day7": {"tanya": ("9328012/9328012002", (44, 251, 295, 513)), "gabriel": ("9328012/9328012002", (45, 649, 294, 910)), "alexander": ("9328012/9328012002", (48, 1050, 296, 1305)),
  "harry1": ("9328024/9328024001", (106, 398, 328, 540)), "harry2": ("9328024/9328024001", (370, 398, 592, 540)), "harry3": ("9328024/9328024001", (630, 393, 858, 539))},
 "ket-a-day12-13": {**{f"nghe{i}": ("9344451/9344451001", b) for i, b in enumerate([(72, 476, 372, 670), (72, 700, 374, 822), (72, 846, 374, 984), (72, 1010, 380, 1144), (72, 1176, 382, 1358)], 1)},
  "nancy1": ("9345250/9345250001", (47, 463, 350, 645)), "nancy2": ("9345250/9345250001", (371, 463, 653, 645)), "nancy3": ("9345250/9345250001", (674, 463, 957, 645))},
 "ket-a-day14": {"edinburgh": ("9356506/9356506001", (748, 202, 970, 330))},
 "flyers-c-day1-2": {"talent1": ("9360528/9360528001", (640, 483, 967, 776)), "talent2": ("9360542/9360542001", (654, 344, 967, 898))},
}
def tranh():
    from PIL import Image
    for d, m in TRANH.items():
        o = ROOT / d / "assets" / "tranh"; o.mkdir(exist_ok=True)
        for k, (src, box) in m.items():
            im = Image.open(ROOT / d / "assets/lw" / (src + ".jpg")).convert("RGB").crop(box)
            im.resize((im.width * 2, im.height * 2), Image.LANCZOS).save(o / f"{k}.jpg", quality=88)

THU = {125: "grf-flyers-c-day25"}
def tranh_b(day=None):
    from PIL import Image
    from tranh_b import B
    for d, m in B.items():
        if day and d != day: continue
        base = ROOT / THU.get(d, f"movers-c-day{d}"); o = base / "tranh"; o.mkdir(exist_ok=True)
        for (p, w), boxes in m.items():
            im = Image.open(base / (f"{p}.jpg" if "/" in str(p) else f"img/{p}.jpg" if isinstance(p, str) else f"img/p{p}.jpg")).convert("RGB"); k = im.width / w
            for f, b in boxes.items():
                c = im.crop([round(x * k) for x in b]); z = 1400 / c.width if f == "p5" else 2 if d == 125 else min(1, 1400 / c.width); c.resize((round(c.width * z), round(c.height * z)), Image.LANCZOS).save(o / f"{f}.jpg", quality=86)

def _vung(g, spec, k, ten=""):
    """Vùng tô của một vật: đa giác, hoặc loang từ các điểm tới nét vẽ."""
    from PIL import Image, ImageChops, ImageDraw, ImageFilter
    o = spec if isinstance(spec, dict) else {"pts": spec}; pts = o["pts"]; thr = o.get("thr", 190)
    mask = Image.new("L", g.size, 0)
    if isinstance(pts[0], list):
        for poly in pts: ImageDraw.Draw(mask).polygon([(x * k, y * k) for x, y in poly], fill=255)
        return mask
    line = g.point(lambda v: 0 if v < thr else 255).filter(ImageFilter.MinFilter(3))
    for pt in [(round(x * k), round(y * k)) for x, y in pts]:
        if line.getpixel(pt) != 255:  # lỡ rơi vào nét vẽ: lấy điểm trống gần nhất
            pt = min(((pt[0] + a, pt[1] + b) for a in range(-14, 15) for b in range(-14, 15) if line.getpixel((pt[0] + a, pt[1] + b)) == 255), key=lambda q: (q[0] - pt[0]) ** 2 + (q[1] - pt[1]) ** 2, default=pt)
        f = line.copy(); ImageDraw.floodfill(f, pt, 128)
        part = f.point(lambda v: 255 if v == 128 else 0); area = part.histogram()[255]
        if area > 260000 * g.width * g.height / 1.86e6: print("tràn", ten, pt, area); continue
        mask = ImageChops.lighter(mask, part)
    mask = mask.filter(ImageFilter.MaxFilter(5))
    if o.get("holes"):
        f = mask.copy(); ImageDraw.floodfill(f, (0, 0), 128); mask = f.point(lambda v: 0 if v == 128 else 255)
    return mask

def to_mau():
    """Bản đồ vùng tô màu: mỗi vật một số trong p5map.png; ghi điểm bấm thử vào tomau.json."""
    from PIL import Image, ImageChops
    from tranh_b import TO, P5, RONG, MAU
    at = {}
    for d, m in TO.items():
        base = ROOT / THU.get(d, f"movers-c-day{d}"); o = base / "tranh"; o.mkdir(exist_ok=True)
        if d in P5:  # tranh nét đen: tô sẵn vật ở câu ví dụ
            im = Image.open(base / (P5[d] + ".jpg")).convert("RGB"); g = im.convert("L")
            im.paste(ImageChops.multiply(im, Image.new("RGB", im.size, MAU[d][1])), (0, 0), _vung(g, MAU[d][0], g.width / RONG[d], f"{d} ví dụ")); im.save(o / "p5.jpg", quality=88)
        g = Image.open(o / "p5.jpg").convert("L"); k = g.width / RONG[d]
        out = Image.new("L", g.size, 0); at[d] = {}
        for i, (name, spec) in enumerate(m.items(), 1):
            out.paste(i, (0, 0), ImageChops.multiply(_vung(g, spec, k, f"{d} {name}"), out.point(lambda v: 0 if v else 255)))
        px = out.load(); W, H = g.size
        for i, name in enumerate(m, 1):
            pts = [(x, y) for y in range(4, H - 4, 3) for x in range(4, W - 4, 3) if all(px[x + a, y + b] == i for a in (-4, 0, 4) for b in (-4, 0, 4))]
            if not pts: print("trống", d, name); continue
            cx, cy = (sum(p[j] for p in pts) / len(pts) for j in (0, 1)); x, y = min(pts, key=lambda p: (p[0] - cx) ** 2 + (p[1] - cy) ** 2)
            at[d][name] = [round(100 * x / W, 2), round(100 * y / H, 2)]
        out.save(o / "p5map.png", optimize=True)
    (HERE / "data/tomau.json").write_text(json.dumps(at))

# bài nghe giọng máy: file -> (bài, câu dẫn, vai -> giọng)
GIRL, BOY, WOMAN, GUY = "en-GB-MaisieNeural", "en-US-AnaNeural", "en-GB-SoniaNeural", "en-US-GuyNeural"
NGHE = {
 "ket-a-day5-6/assets/audio/simon.mp3": ("ket-a-day5-6/bai-1", "You will hear Simon talking to his friend Amanda about his school day.", {"Simon": BOY, "Amanda": GIRL}),
 "ket-a-day5-6/assets/audio/kelly.mp3": ("ket-a-day5-6/bai-2", "You will hear Kelly talking to her mum about her singing lessons.", {"Kelly": GIRL, "Mum": WOMAN}),
 "ket-a-day7/assets/audio/frank.mp3": ("ket-a-day7/bai-5", "You will hear Frank talking to a friend about a holiday he had.", {"Frank": BOY, "Friend": GIRL}),
}
def script(bl):
    t = "".join(b["p"] for b in bl if "p" in b)
    t = TOK.sub(lambda m: (m[1] or m[2] or m[3]).split("~~")[0].split("|")[0], t)
    return [(a, html.unescape(re.sub(r"<[^>]+>", "", b)).replace("’", "'")) for a, b in re.findall(r"<p><b>(\w+):</b> (.*?)</p>", t)]
def nghe():
    import asyncio, os, subprocess, tempfile, certifi
    ca = os.path.expanduser("~/.ccr/ca-bundle.crt")
    if os.path.exists(ca): certifi.where = lambda: ca
    import edge_tts
    P = pages()
    async def go(job, d):
        name, lead, who = job
        lines = [(GUY, lead)] + [(who[a], b) for a, b in script(P[name])]
        sem = asyncio.Semaphore(4)
        async def one(i, v, t):
            async with sem:
                await edge_tts.Communicate(t, v, rate="-10%").save(f"{d}/{i:03}.mp3")
        await asyncio.gather(*(one(i, v, t) for i, (v, t) in enumerate(lines)))
        return len(lines)
    for out, job in NGHE.items():
        with tempfile.TemporaryDirectory() as d:
            n = asyncio.run(go(job, d))
            args = sum((["-i", f"{d}/{i:03}.mp3"] for i in range(n)), [])
            pad = "".join(f"[{i}]aresample=24000,apad=pad_dur={1.5 if i == 0 else .6}[a{i}];" for i in range(n))
            f = ROOT / out; f.parent.mkdir(exist_ok=True)
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *args, "-filter_complex", pad + "".join(f"[a{i}]" for i in range(n)) + f"concat=n={n}:v=0:a=1", "-b:a", "64k", str(f)], check=True)
            print(out, n, "lượt")

if __name__ == "__main__":
    a = sys.argv[1:]
    if a == ["--tranh"]: tranh(); tranh_b(); to_mau()
    elif a == ["--nghe"]: nghe()
    else:
        for k, v in pages().items():
            if not a or a[0] in k: print(k, build(k, v))
