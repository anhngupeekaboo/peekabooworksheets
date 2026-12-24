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
VER = 1

def pages():
    out = {}
    for f in sorted((HERE / "data").glob("a*.py")):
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
        n += len(b.get("uj", [])) + len(b.get("order", []))
    close()
    return n

def build(name, bl):
    n = check(name, bl)
    f = ROOT / name / "index.html"
    s = f.read_text(encoding="utf-8")
    title = re.search(r"</span> ([^<]*)</h2>", s).group(1)
    s = re.sub(r'<p>[^<]*</p></div><img class="ws-boo"', f'<p>{n} câu · làm trực tiếp trên trang</p></div><img class="ws-boo"', s)
    s = re.sub(r'<section class="card.*?</section>', lambda m: f'<section class="card wide"><h2><span class="tag">Worksheet</span> {title}</h2><div id="m"></div></section>', s, flags=re.S)
    s = re.sub(r'<link rel="stylesheet" href="\.\./assets/ow\.css[^>]*>\n|<script src="\.\./assets/ow\.js[^>]*></script>\n', "", s)
    s = re.sub(r'<(link|script)[^>]*theme/live\.[^>]*>(</script>)?\n', "", s)
    s = s.replace("</head>", f'<link rel="stylesheet" href="../../theme/live.css?v={VER}">\n<script src="../../theme/live.js?v={VER}"></script>\n</head>')
    data = json.dumps(bl, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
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
    if a == ["--tranh"]: tranh()
    elif a == ["--nghe"]: nghe()
    else:
        for k, v in pages().items():
            if not a or a[0] in k: print(k, build(k, v))
