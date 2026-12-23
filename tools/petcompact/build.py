"""PET A/B/C (Compact Preliminary for Schools): bai tap online theo lesson plan (5 bai / 2 Day) + PDF in khung Peekaboo.
Bai 1-3: tu vung + ngu phap theo Unit Compact; Bai 4: luyen dang bai thi tu Ready for B1 (8 tests); Bai 5: dictation.
Dung: python3 tools/petcompact/build.py [a|b|c ...] [--audio] [--pdf] [--only day1-2]
Du lieu: tools/petcompact/data_a.py ... (BLOCKS = [ {...}, ... ])."""
import os, sys, json, html, re, shutil, subprocess, importlib.util, asyncio

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
HERE = os.path.dirname(os.path.abspath(__file__))
SRC_ASSETS = os.path.join(ROOT, 'grf-flyers-c-day1', 'assets')
e = html.escape
LV_NAME = {'a': 'PET A', 'b': 'PET B', 'c': 'PET C'}

def load(lv):
    spec = importlib.util.spec_from_file_location('d_' + lv, os.path.join(HERE, f'data_{lv}.py'))
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    return m.BLOCKS

def slug(lv, b): return f'pet-compact-{lv}-day{b["days"]}'
def dlabel(b): return 'Day ' + b['days'].replace('-', '–')

FLOW_RUB = ('<ul style="margin:6px 0 0"><li><b>First Attempt:</b> làm hết rồi bấm Nộp bài – hiện điểm và câu đúng/sai, <b>chưa hiện đáp án</b>.</li>'
            '<li><b>Retry:</b> chỉ làm lại những câu sai.</li><li><b>Final Review:</b> hiện đáp án đúng và giải thích tiếng Việt.</li></ul>')

BOO = {1: 'flash', 2: 'match', 3: 'gram', 5: 'listen'}

def page(lv, b, n, title, sub, mascot, body, script, extra_css=''):
    crumb = f'{LV_NAME[lv]} · {dlabel(b)}'
    prev = '../' if n == 1 else f'../bai-{n-1}/'
    prevt = '← Danh sách bài' if n == 1 else f'← Bài {n-1}'
    nxt = '../' if n == 5 else f'../bai-{n+1}/'
    nxtt = 'Danh sách bài →' if n == 5 else f'Bài {n+1} →'
    boo4 = 'write' if any(x.get('kind') == 'write' for x in reads(b)) else 'read'
    return f'''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bài {n} · {e(title)} · {crumb} · PEEKABOO</title>
<link rel="icon" href="../assets/logo-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@600;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/peek.css?v=1">
<link rel="stylesheet" href="../assets/day6.css?v=1">
<link rel="stylesheet" href="../assets/bank.css?v=1">
<link rel="stylesheet" href="../../theme/ws.css?v=1">
<style>.prt{{margin-left:8px;border:0;border-radius:999px;padding:6px 14px;font:800 14px Nunito,sans-serif;background:#ffd600;color:#33304a;cursor:pointer}}.psg{{background:#fffdf3;border:2px solid #ffe58a;border-radius:14px;padding:12px 16px;margin:10px 0;line-height:1.65}}.psg h3{{margin:0 0 6px;font-family:"Baloo 2",sans-serif;color:#33479e}}.note{{background:#fff;border:2px dashed #9fbdf0;border-radius:14px;padding:10px 14px;margin:8px 0}}.ntc{{display:inline-block;background:#fff;border:2px solid #33479e;border-radius:12px;padding:8px 12px;margin:4px 0 6px;font-weight:700}}textarea.wr{{width:100%;min-height:170px;font:18px/1.7 Nunito,sans-serif;padding:12px;border:2px solid #a8e6d2;border-radius:14px;box-sizing:border-box}}.model{{background:#f3fbf7;border-left:5px solid #17977a;border-radius:10px;padding:10px 14px;margin:10px 0}}.wc{{font-weight:800}}{extra_css}</style>
<script src="../assets/peek.js?v=1"></script>
<script src="../assets/day6.js?v=1"></script>
<script src="../assets/bank.js?v=1"></script>
</head>
<body class="ws ws-ex">
<div class="zbar"><a class="home" href="../">🏠 {crumb}</a><div class="zoom" aria-label="Phóng to thu nhỏ"><button id="zout" type="button" aria-label="Thu nhỏ">−</button><span id="zv">100%</span><button id="zin" type="button" aria-label="Phóng to">+</button><button id="zreset" type="button" aria-label="Về 100%" style="font-size:14px">↺</button></div><button class="prt" id="prt" type="button">🖨 In bài</button></div>
<div class="page">
<header class="ws-top ws-sm"><div class="ws-in"><div class="ws-hero"><div class="ws-txt"><span class="ws-pill">{e(LV_NAME[lv])} · {e(dlabel(b).upper())} · BÀI {n}</span><h1>{e(title)}</h1><p>{sub}</p></div><img class="ws-boo" src="../../theme/boo/{BOO[n] if n != 4 else boo4}.png" alt=""></div></div></header>
<main class="wrap">
{body}
<nav class="nav"><a href="{prev}">{prevt}</a><a href="{nxt}">{nxtt}</a></nav>
<p style="text-align:center;color:#9a8a6a;font-size:14px;margin-top:14px">PEEKABOO ENGLISH CENTER · anhngupeekaboo.com · Cambridge B1 Preliminary for Schools</p>
</main></div>
<script>
PK.zoom&&PK.zoom();
document.getElementById('prt').addEventListener('click',()=>window.print());
{script}
</script>
<script src="../../lookup/lookup.js" defer></script>
</body>
</html>
'''

def gap_html(text, cls='gap'):
    """'I [[can|could]] swim' -> input.gap"""
    def rep(m):
        ans = m.group(1)
        w = max(4.5, len(ans.split('|')[0]) * 0.62 + 2.2)
        return (f'<input class="{cls}" data-a="{e(ans)}" type="text" autocomplete="off" autocapitalize="off" '
                f'spellcheck="false" style="width:{w:.1f}em" aria-label="chỗ trống">')
    return re.sub(r'\[\[([^\]]+)\]\]', rep, text)

def blank_text(text):
    return re.sub(r'\[\[([^\]]+)\]\]', '<span class="bl"></span>', text)

def ans_of(text):
    return [a.split('|')[0] for a in re.findall(r'\[\[([^\]]+)\]\]', text)]

# ---------------------------------------------------------------- Bài 1 Vocabulary
def bai1(lv, b):
    V = b['vocab']
    body = f'''<section class="card">
<h2><span class="tag">Phần 1</span> Flashcards – tự động phát âm</h2>
<div class="rub"><p>👉 Mỗi khi chuyển thẻ, audio tự đọc <b>từ</b>. Bấm vào thẻ để lật: audio đọc <b>định nghĩa tiếng Anh</b> rồi <b>câu ví dụ</b>; mặt sau có thêm <b>nghĩa tiếng Việt</b>. Dùng nút ← → hoặc phím mũi tên.</p></div>
<div class="fc" style="margin-top:14px">
<div class="fcard" id="fcard" role="button" tabindex="0" aria-label="Lật thẻ"></div>
<div class="fcbar"><button class="btn ghost" type="button" id="fprev" aria-label="Thẻ trước">←</button><button class="btn" type="button" id="fsay">🔊 Nghe lại</button><span class="cnt" id="fcnt"></span><button class="btn ghost" type="button" id="fnext" aria-label="Thẻ sau">→</button></div>
<div class="fcbar"><label class="chk"><input type="checkbox" id="fauto" checked> Tự động phát âm</label><button class="btn ghost" type="button" id="fshuf">🔀 Trộn thẻ</button></div>
<div class="fdots" id="fdots"></div>
</div>
</section>
<section class="card">
<h2><span class="tag">Phần 2</span> Bảng từ vựng – {len(V)} từ</h2>
<div class="rub"><p>🔊 Bấm vào <b>từ</b> để nghe phát âm, 📖 để nghe định nghĩa, 💬 để nghe câu ví dụ.</p><p><button class="btn ghost" type="button" id="playall">▶ Tự động đọc cả {len(V)} từ</button></p></div>
<div class="tblwrap"><table class="tbl"><thead><tr><th class="n">#</th><th>Word</th><th>Loại từ</th><th>English definition</th><th>Nghĩa tiếng Việt</th><th>Câu ví dụ</th></tr></thead><tbody id="vt"></tbody></table></div>
</section>'''
    script = (f'const V={json.dumps(V, ensure_ascii=False)};\n'
              "PK.vocabTable(document.getElementById('vt'),V,'audio/',document.getElementById('playall'));\n"
              "PK.flashcards(V,'audio/');\nwindow.VI_DICT=Object.fromEntries(V.map(v=>[v[0],v[3]]));")
    return page(lv, b, 1, 'Vocabulary – Flashcards', f'{len(V)} từ · {e(b["vtopic"])} · audio giọng Anh', '📚', body, script)

# ---------------------------------------------------------------- Bài 2 Matching
def rounds(V):
    n = len(V); k = 1 if n <= 10 else 2
    size = -(-n // k)
    return [V[i:i + size] for i in range(0, n, size)]

def shuffled(lst, seed):
    import random
    r = random.Random(seed); x = list(lst); r.shuffle(x); return x

def bai2(lv, b):
    body = ''; script = ''
    for k, grp in enumerate(rounds(b['vocab'])):
        order = shuffled(grp, f'{lv}{b["days"]}{k}')
        rows = ''.join(f'<div class="mrow"><span class="slot" data-k="{k}" data-a="{e(v[0])}"><span class="gno">{i+1}</span></span>'
                       f'<div class="def">{e(v[2])}</div><div class="fb" hidden style="grid-column:1/-1"><span class="k">{i+1}. {e(v[0])}</span> – {e(v[2])} (<i>{e(v[3])}</i>)</div></div>'
                       for i, v in enumerate(order))
        words = [v[0] for v in grp]
        body += (f'<section class="card">\n<h2><span class="tag">Lượt {k+1}</span> Matching – {len(grp)} từ</h2>\n'
                 f'<div class="rub"><p>👉 Bấm vào một <b>từ</b> trong khung vàng rồi bấm vào <b>ô trống</b> cạnh định nghĩa đúng (máy tính có thể <b>kéo thả</b>). Bấm vào ô đã điền để trả từ về khung.</p>{FLOW_RUB}</div>\n'
                 f'<div class="wbank" id="wb{k}"><span class="lbl">🧩 Word Bank – {len(grp)} từ</span></div>\n<div class="mlist">{rows}</div>\n<div id="fm{k}"></div>\n</section>\n')
        script += (f"{{const b=PK.wordBank(document.getElementById('wb{k}'),{json.dumps(words, ensure_ascii=False)});\n"
                   f"const it=[...document.querySelectorAll('.slot[data-k=\"{k}\"]')].map(s=>b.slot(s,[s.dataset.a],s.parentElement.querySelector('.fb')));\n"
                   f"PK.flow(document.getElementById('fm{k}'),it,{{unit:'từ',onStage:s=>{{if(s==='first')b.unpick()}}}});}}\n")
    return page(lv, b, 2, 'Matching', 'Nối từ với định nghĩa tiếng Anh', '🧩', body, script)

# ---------------------------------------------------------------- Bài 3 Grammar
def nolet(o, j):
    """'C Latin courses' -> 'Latin courses' (chữ cái A–H đã có trên nút)."""
    return o[2:] if len(o) > 2 and o[0] == 'ABCDEFGH'[j] and o[1] == ' ' else o

def mcq_json(qs):
    return json.dumps([{'q': q[0], 'opts': [nolet(o, j) for j, o in enumerate(q[1])], 'a': q[2], 'ex': q[3]} for q in qs], ensure_ascii=False)

def gaps_block(gid, items):
    out = f'<div id="{gid}">'
    for i, (s, ex) in enumerate(items):
        out += f'<div class="q"><div class="qt"><span class="qn">{i+1}</span><div>{gap_html(s)}</div></div><div class="fb" hidden>{ex}</div></div>'
    return out + '</div>'

def gap_script(gid, fid):
    return (f"{{const it=[...document.querySelectorAll('#{gid} input.gap')].map(i=>PK.gapItem(i,{{a:i.dataset.a.split('|'),ex:1}},{{fb:i.closest('.q').querySelector('.fb')}}));"
            f"PK.flow(document.getElementById('{fid}'),it,{{unit:'chỗ trống'}});}}\n")

def bai3(lv, b):
    g = b['gram']
    body = f'<section class="card"><h2><span class="tag">Công thức</span> {e(g["name"])}</h2><div class="rub">{g["card"]}</div></section>'
    body += (f'<section class="card"><h2><span class="tag">Phần A</span> Chọn đáp án đúng</h2><div class="rub"><p>{g.get("mrub", "✅ Đọc cả câu rồi chọn đáp án đúng.")}</p>{FLOW_RUB}</div>'
             '<div id="qa"></div><div id="fa"></div></section>')
    body += (f'<section class="card"><h2><span class="tag">Phần B</span> {e(g.get("gtitle", "Điền vào chỗ trống"))}</h2><div class="rub"><p>✍️ {g.get("grub", "Viết dạng đúng vào chỗ trống.")}</p></div>'
             + gaps_block('gb', g['gap']) + '<div id="fb"></div></section>')
    script = (f"{{const it=PK.mcq(document.getElementById('qa'),{mcq_json(g['mcq'])});PK.flow(document.getElementById('fa'),it);}}\n"
              + gap_script('gb', 'fb'))
    return page(lv, b, 3, 'Grammar – ' + g['short'], e(g['name']), '📗', body, script)

# ---------------------------------------------------------------- Bài 4 Exam practice
def read_sec(r):
    body = ''; script = ''
    intro = f'<div class="rub"><p>{r["rub"]}</p>{FLOW_RUB if r["kind"] != "write" else ""}</div>'
    if r['kind'] in ('mcq', 'notice'):
        txt = f'<div class="psg">{r["text"]}</div>' if r.get('text') else ''
        body = f'<section class="card"><h2><span class="tag">{e(r["tag"])}</span> {e(r["title"])}</h2>{intro}{txt}<div id="qa"></div><div id="fa"></div></section>'
        script = f"{{const it=PK.mcq(document.getElementById('qa'),{mcq_json(r['qs'])});PK.flow(document.getElementById('fa'),it);}}\n"
    elif r['kind'] == 'open':
        body = (f'<section class="card"><h2><span class="tag">{e(r["tag"])}</span> {e(r["title"])}</h2>{intro}'
                f'<div class="psg" id="ga">{gap_html(r["text"])}</div><div class="note" id="exs" hidden>{r["ex"]}</div><div id="fa"></div></section>')
        script = ("{const it=[...document.querySelectorAll('#ga input.gap')].map(i=>PK.gapItem(i,{a:i.dataset.a.split('|'),ex:1},{}));"
                  "PK.flow(document.getElementById('fa'),it,{unit:'chỗ trống',onStage:s=>{document.getElementById('exs').hidden=s!=='final'}});}\n")
    elif r['kind'] == 'write':
        w = r['write']
        prep = ''
        if r.get('qs'):
            prep = (f'<section class="card"><h2><span class="tag">Bước 1</span> {e(r.get("qtitle", "Chuẩn bị"))}</h2><div class="rub"><p>{r.get("qrub", "Chọn đáp án đúng.")}</p>{FLOW_RUB}</div>'
                    '<div id="qa"></div><div id="fa"></div></section>')
            script = f"{{const it=PK.mcq(document.getElementById('qa'),{mcq_json(r['qs'])});PK.flow(document.getElementById('fa'),it);}}\n"
        chk = ''.join(f'<li>{c}</li>' for c in w['check'])
        body = prep + (f'<section class="card"><h2><span class="tag">{e(r["tag"])}</span> {e(r["title"])}</h2><div class="rub"><p>{r["rub"]}</p></div>'
                       f'<div class="psg">{w["task"]}</div>'
                       f'<textarea class="wr" id="wr" placeholder="Viết bài của em ở đây…"></textarea><p class="wc" id="wc">0 từ</p>'
                       f'<div class="note"><b>✅ Tự kiểm tra:</b><ul style="margin:4px 0 0">{chk}</ul></div>'
                       f'<p><button class="btn ghost" type="button" id="shm">👀 Xem bài mẫu</button></p><div class="model" id="mdl" hidden>{w["model"]}</div></section>')
        script += ("{const t=document.getElementById('wr'),c=document.getElementById('wc'),mn=" + str(w['min']) +
                   ";const u=()=>{const n=(t.value.match(/[A-Za-z0-9’']+/g)||[]).length;c.textContent=n+' từ'+(n>=mn?' ✔ đủ '+mn+'+ từ':' (cần '+mn+'+ từ)')};"
                   "t.addEventListener('input',u);u();document.getElementById('shm').onclick=()=>{const m=document.getElementById('mdl');m.hidden=!m.hidden}}\n")
    return body, script

IDS = ['qa', 'fa', 'ga', 'exs', 'wr', 'wc', 'shm', 'mdl']

def reads(b): return b['read'] if isinstance(b['read'], list) else [b['read']]

def bai4(lv, b):
    rs = reads(b); body = ''; script = ''
    for k, r in enumerate(rs):
        bo, sc = read_sec(r)
        if k:
            for n in IDS:
                bo = bo.replace(f'id="{n}"', f'id="{n}{k}"')
                sc = sc.replace(f"'{n}'", f"'{n}{k}'").replace(f"#{n} ", f"#{n}{k} ")
        body += bo; script += sc
    r = rs[0]
    short = ' + '.join(x['short'].replace(' (Ready for B1)', '') for x in rs) + (' (Ready for B1)' if len(rs) > 1 else '')
    title = ' · '.join(x['title'] for x in rs)
    return page(lv, b, 4, short if len(rs) > 1 else r['short'], e(title), r.get('icon', '📖'), body, script)


# ---------------------------------------------------------------- Bài 5 Dictation
def bai5(lv, b):
    d = b['dict']
    segs = [{'audio': f'audio/s{i+1}.mp3', 'lines': s} for i, s in enumerate(d['segs'])]
    body = f'''<section class="card">
<h2><span class="tag">Dictation</span> {e(d["title"])}</h2>
<div class="rub"><p>🎧 {d.get("rub", "Bài nghe được chia thành nhiều đoạn, audio đặt ngay trước mỗi đoạn. Bấm ▶ để nghe (nghe lại bao nhiêu lần cũng được), rồi điền <b>từ em nghe được</b> vào chỗ trống.")}</p>
<ul><li><b>First Attempt:</b> không gợi ý – hiện điểm và chỗ đúng/sai, chưa hiện đáp án.</li><li><b>Retry:</b> chỉ làm lại chỗ sai, có <b>gợi ý chữ cái đầu</b>.</li><li><b>Final Review:</b> hiện đáp án đúng.</li></ul></div>
<div class="ctrl" style="margin:12px 0"><label>Cả bài:</label><audio class="fullaudio" controls preload="none" src="audio/full.mp3"></audio>
<label for="rate">Tốc độ đoạn:</label><select id="rate"><option value="0.75">0.75×</option><option value="0.9">0.9×</option><option value="1" selected>1×</option></select></div>
<div class="lv" id="lv" style="margin-bottom:12px"><span class="on">First Attempt · Không gợi ý</span><span>Retry · Chữ cái đầu</span><span>Final Review · Đáp án</span></div>
<div id="dict"></div>
<div id="fm"></div>
</section>'''
    script = f"const S={json.dumps(segs, ensure_ascii=False)};\nPK.dictation(document.getElementById('dict'),S);"
    return page(lv, b, 5, 'Dictation – ' + d['short'], e(d['title']), '🎧', body, script)

# ---------------------------------------------------------------- hub
HUB = """<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{lvn} · {dl} · {title} · PEEKABOO</title>
<link rel="icon" href="assets/logo-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../theme/ws.css?v=1">
</head>
<body class="ws">
<header class="ws-top"><div class="ws-in">
<div class="ws-bar"><a class="ws-logo" href="../"><img src="../assets/home/logo.png" alt="Peekaboo English Center"></a></div>
<div class="ws-hero"><div class="ws-txt"><span class="ws-pill">{lvn_up} · {dl_up}</span><h1>{title}</h1><p>{pages}</p></div><img class="ws-boo" src="../theme/boo/pet.png" alt=""></div>
</div></header>
<main class="ws-in ws-main">
<div class="ws-acts"><a class="ws-btn" href="bai-1/">▶ Bắt đầu</a><a class="ws-btn ws-ghost" href="{pdf}" download>📄 Tải PDF</a></div>
{res}
<p class="ws-note">{sub}</p>
<h2 class="ws-h">Vocabulary</h2>
<a class="ws-row" href="bai-1/"><b>1</b><img src="../theme/boo/flash.png" alt=""><span>Flashcards<small>{nv} từ · {vt} · audio giọng Anh</small></span><i>›</i></a>
<a class="ws-row" href="bai-2/"><b>2</b><img src="../theme/boo/match.png" alt=""><span>Matching<small>Nối từ – định nghĩa tiếng Anh</small></span><i>›</i></a>
<h2 class="ws-h">Grammar – Công thức</h2>
<a class="ws-row" href="bai-3/"><b>3</b><img src="../theme/boo/gram.png" alt=""><span>{gname}<small>{nm} câu trắc nghiệm · {ng} câu điền từ</small></span><i>›</i></a>
<h2 class="ws-h">Luyện dạng bài thi</h2>
<a class="ws-row" href="bai-4/"><b>4</b><img src="../theme/boo/{rboo}.png" alt=""><span>{rshort}<small>{rtitle}</small></span><i>›</i></a>
<a class="ws-row" href="bai-5/"><b>5</b><img src="../theme/boo/listen.png" alt=""><span>Dictation<small>{dtitle}</small></span><i>›</i></a>
<p class="ws-foot">PEEKABOO ENGLISH CENTER · Cambridge B1 Preliminary for Schools</p>
</main>
<script src="../lookup/lookup.js" defer></script>
</body>
</html>
"""

# Tài liệu theo nửa khóa (lấy từ cột H lesson plan: Canva thuyết trình Speaking, video mẫu, sample answer AIME)
RES = {
    'a1': dict(pres='https://www.canva.com/design/DAHehJifIFA/view', video='https://drive.google.com/drive/folders/1XheBrXSY-Q0K3PoPBS-O78sTr2Wyh0sp', sample='https://docs.google.com/spreadsheets/d/1Iq3sHgycmWIxuTOVEnaZTlgrKJzgJfamrHsRfIai9RQ/edit'),
    'a2': dict(pres='https://www.canva.com/design/DAHehJ9UP4k/view', video='https://drive.google.com/drive/folders/1clV7y99N3_jsQWSkzrpTg86R0bTn_EhD', sample='https://docs.google.com/spreadsheets/d/1Iq3sHgycmWIxuTOVEnaZTlgrKJzgJfamrHsRfIai9RQ/edit'),
    'b1': dict(pres='https://www.canva.com/d/THKCiBdo8sdFP9q', sample='https://docs.google.com/spreadsheets/d/1gwYX6MdCvvg3xXGM72VuBkGxx5kQG5y0RM7Zh1XB7es/edit'),
    'b2': dict(pres='https://www.canva.com/d/HX9pfnML0hRIfkH', sample='https://docs.google.com/spreadsheets/d/1gwYX6MdCvvg3xXGM72VuBkGxx5kQG5y0RM7Zh1XB7es/edit'),
    'c1': dict(pres='https://www.canva.com/d/V-ujkHqcwAMzLdp', sample='https://docs.google.com/spreadsheets/d/11csEHkWPiubVzIwY3H0S1wXgA3-rqkak4dxpEwZKAJQ/edit'),
    'c2': dict(pres='https://www.canva.com/d/LmxVPWbbhpvje7E', sample='https://docs.google.com/spreadsheets/d/11csEHkWPiubVzIwY3H0S1wXgA3-rqkak4dxpEwZKAJQ/edit'),
}

def res_row(lv, b):
    half = lv + ('1' if int(b['days'].split('-')[0]) < 14 else '2')
    r = dict(RES.get(half, {}), **b.get('res', {}))
    items = [('pres', '🎤', 'Presentation'), ('poster', '🖼', 'Poster'), ('canva', '🎨', 'Canva'), ('video', '🎬', 'Video mẫu'), ('sample', '📝', 'Sample answer')]
    out = ''.join(f'<a class="ws-res" href="{e(r[k])}" target="_blank" rel="noopener"><i>{ic}</i>{lb}</a>' for k, ic, lb in items if r.get(k))
    return f'<div class="ws-ress" aria-label="Tài liệu Speaking {LV_NAME[lv]}{half[-1]}">{out}</div>' if out else ''

def hub(lv, b):
    rs = reads(b)
    rboo = 'write' if any(x.get('kind') == 'write' for x in rs) else 'read'
    return HUB.format(lvn=LV_NAME[lv], lvn_up=LV_NAME[lv].upper(), dl=dlabel(b), dl_up=dlabel(b).upper(), title=e(b['title']), pages=e(b['pages']), sub=e(b['sub']),
                      pdf=slug(lv, b) + '.pdf', res=res_row(lv, b), nv=len(b['vocab']), vt=e(b['vtopic']), gname=e(b['gram']['name']), nm=len(b['gram']['mcq']),
                      ng=len(b['gram']['gap']), rboo=rboo, rshort=e(' + '.join(x['short'] for x in rs)), rtitle=e(' · '.join(x['title'] for x in rs)),
                      dtitle=e(b['dict']['title']))

# ---------------------------------------------------------------- audio
VOICES = ['en-GB-SoniaNeural', 'en-GB-RyanNeural', 'en-GB-LibbyNeural', 'en-GB-ThomasNeural']

async def tts_jobs(jobs):
    import certifi
    certifi.where = lambda: os.path.expanduser('~/.ccr/ca-bundle.crt')
    import edge_tts
    sem = asyncio.Semaphore(6)
    async def one(text, voice, out, rate):
        if os.path.exists(out) and os.path.getsize(out) > 0: return
        async with sem:
            for k in range(4):
                try:
                    await edge_tts.Communicate(text, voice, rate=rate).save(out); return
                except Exception as ex:
                    if k == 3: raise
                    await asyncio.sleep(2 + k * 2)
    await asyncio.gather(*[one(*j) for j in jobs])

def clean_line(t): return re.sub(r'\[\[([^\]|]+)[^\]]*\]\]', r'\1', t)

def build_audio(lv, b, out):
    jobs = []
    a1 = os.path.join(out, 'bai-1', 'audio'); os.makedirs(a1, exist_ok=True)
    for i, v in enumerate(b['vocab']):
        p = f'{i+1:02d}'
        jobs += [(v[0], VOICES[0], f'{a1}/w{p}.mp3', '-10%'), (v[2], VOICES[0], f'{a1}/d{p}.mp3', '-10%'), (v[4], VOICES[0], f'{a1}/e{p}.mp3', '-10%')]
    a5 = os.path.join(out, 'bai-5', 'audio'); tmp = os.path.join('/tmp/grfket_tts', slug(lv, b)); os.makedirs(a5, exist_ok=True); os.makedirs(tmp, exist_ok=True)
    spk = {}
    for si, seg in enumerate(b['dict']['segs']):
        for li, (who, txt) in enumerate(seg):
            if who not in spk: spk[who] = VOICES[len(spk) % 4]
            jobs.append((clean_line(txt), spk[who], f'{tmp}/s{si+1}_{li+1:02d}.mp3', '-5%'))
    asyncio.run(tts_jobs(jobs))
    sil = os.path.join(tmp, 'sil.mp3')
    if not os.path.exists(sil):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', '0.5', '-b:a', '48k', sil], check=True)
    def concat(parts, dst):
        lst = dst + '.txt'
        with open(lst, 'w') as f:
            for k, p in enumerate(parts):
                if k: f.write(f"file '{sil}'\n")
                f.write(f"file '{p}'\n")
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-ar', '24000', '-ac', '1', '-b:a', '48k', dst], check=True)
        os.remove(lst)
    segfiles = []
    for si, seg in enumerate(b['dict']['segs']):
        parts = [f'{tmp}/s{si+1}_{li+1:02d}.mp3' for li in range(len(seg))]
        dst = f'{a5}/s{si+1}.mp3'; concat(parts, dst); segfiles.append(dst)
    concat(segfiles, f'{a5}/full.mp3')

# ---------------------------------------------------------------- PDF
PCSS = '''@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@600;700;800;900&display=swap');
*{box-sizing:border-box}body{margin:0;font:600 11pt/1.5 Nunito,sans-serif;color:#33304a}
h2{font:800 15pt/1.2 "Baloo 2",sans-serif;color:#33479e;margin:0 0 6px;display:flex;align-items:center;gap:8px;break-after:avoid}
h2 .t{background:#ffd84d;color:#4a3200;border-radius:999px;padding:1px 12px;font-size:11pt}
.sec{margin:0 0 14px}.rd{break-inside:avoid;margin:0 0 8px}
.rub{background:#fffbea;border:2px dashed #ffe58a;border-radius:12px;padding:5px 12px;margin:0 0 8px;font-weight:700}
table{width:100%;border-collapse:collapse;font-size:10pt}th,td{border:1.5px solid #f1dfa0;padding:4px 6px;text-align:left;vertical-align:top}th{background:#fff1b8;color:#4a3200}
td.w{font-weight:900;color:#33479e;white-space:nowrap}td.vi{width:28%}
.wb{display:flex;flex-wrap:wrap;gap:6px;background:#fff5cc;border:2px solid #ffd84d;border-radius:12px;padding:6px 10px;margin:0 0 8px}.wb span{background:#fff;border-radius:999px;padding:1px 10px;font-weight:800;border:1.5px solid #ffd84d}
.mr{display:flex;gap:10px;align-items:baseline;padding:4px 0;border-bottom:1px dashed #e6dcc4;break-inside:avoid}.mr .n{font-weight:900;color:#4a3200;min-width:22px}.mr .bx{display:inline-block;min-width:120px;border-bottom:1.6px dotted #555}
.q{break-inside:avoid;margin:6px 0}.q .qn{display:inline-grid;place-items:center;min-width:22px;height:22px;border-radius:50%;background:#ffd84d;color:#4a3200;font:900 10pt Nunito;margin-right:6px}
.opts{display:flex;flex-wrap:wrap;gap:2px 22px;margin:2px 0 0 30px}.opts b{color:#33479e}
.bl{display:inline-block;min-width:100px;border-bottom:1.6px dotted #555;height:1.1em}
.card{background:#fff;border:2px solid #f1dfa0;border-radius:12px;padding:6px 12px;margin:0 0 8px;break-inside:avoid}
.psg{border:2px solid #ffe58a;border-radius:12px;padding:8px 12px;margin:0 0 8px;line-height:1.6}.psg h3{margin:0 0 4px;font:800 12.5pt "Baloo 2";color:#33479e}
.ntc{display:inline-block;border:2px solid #33479e;border-radius:10px;padding:4px 10px;margin:2px 0 4px;font-weight:700}
.lines div{border-bottom:1.3px dashed #aaa;height:30px}
.spk{font-weight:900;color:#33479e;margin-right:4px}.seg{margin:0 0 6px;break-inside:avoid}.seg .sn{font:800 10pt Nunito;color:#7a5a00}
.ans{font-size:9.5pt;color:#555}
'''

def pdf_html(lv, b):
    V = b['vocab']; S = []
    rows = ''.join(f'<tr><td>{i+1}</td><td class="w">{e(v[0])}</td><td>{e(v[1])}</td><td>{e(v[2])}</td><td class="vi"></td></tr>' for i, v in enumerate(V))
    S.append(f'<div class="sec"><h2><span class="t">Bài 1</span> Vocabulary – {e(b["vtopic"])}</h2><div class="rub">Đọc từ và định nghĩa. Viết nghĩa tiếng Việt vào cột cuối.</div>'
             f'<table><tr><th>#</th><th>Word</th><th>Loại từ</th><th>English definition</th><th>Nghĩa tiếng Việt</th></tr>{rows}</table></div>')
    m = ''
    for k, grp in enumerate(rounds(V)):
        order = shuffled(grp, f'{lv}{b["days"]}{k}')
        m += '<div class="rd"><div class="wb">' + ''.join(f'<span>{e(v[0])}</span>' for v in sorted(grp, key=lambda v: v[0].lower())) + '</div>'
        m += ''.join(f'<div class="mr"><span class="n">{i+1}</span><span class="bx"></span><span>{e(v[2])}</span></div>' for i, v in enumerate(order)) + '</div>'
    S.append(f'<div class="sec"><h2><span class="t">Bài 2</span> Matching</h2><div class="rub">Viết từ trong khung vào chỗ trống cạnh định nghĩa đúng.</div>{m}</div>')
    g = b['gram']
    mc = ''.join(f'<div class="q"><span class="qn">{i+1}</span>{re.sub("___", "<span class=bl></span>", q[0])}<div class="opts">' +
                 ''.join(f'<span><b>{"ABCDEFGH"[j]}</b> {e(o)}</span>' for j, o in enumerate(q[1])) + '</div></div>' for i, q in enumerate(g['mcq']))
    gp = ''.join(f'<div class="q"><span class="qn">{i+1}</span>{blank_text(s)}</div>' for i, (s, ex) in enumerate(g['gap']))
    S.append(f'<div class="sec"><h2><span class="t">Bài 3</span> Grammar – {e(g["name"])}</h2><div class="card">{g["card"]}</div>'
             f'<div class="rub">A. Choose the correct answer.</div>{mc}<div class="rub" style="margin-top:8px">B. {e(g.get("grub_en", "Complete the sentences."))}</div>{gp}</div>')
    for r in reads(b):
        if r['kind'] in ('mcq', 'notice'):
            txt = f'<div class="psg">{r["text"]}</div>' if r.get('text') else ''
            qs = ''.join(f'<div class="q"><span class="qn">{i+1}</span>{q[0]}<div class="opts">' + ''.join(f'<span><b>{"ABCDEFGH"[j]}</b> {nolet(o, j)}</span>' for j, o in enumerate(q[1])) + '</div></div>' for i, q in enumerate(r['qs']))
            rb = txt + qs
        elif r['kind'] == 'open':
            n = [0]
            def rp(mm):
                n[0] += 1; return '<span class="bl"></span>'
            rb = '<div class="psg">' + re.sub(r'\[\[([^\]]+)\]\]', rp, r['text']) + '</div>'
        else:
            w = r['write']; rb = ''
            if r.get('qs'):
                rb += ''.join(f'<div class="q"><span class="qn">{i+1}</span>{q[0]}<div class="opts">' + ''.join(f'<span><b>{"ABCDEFGH"[j]}</b> {nolet(o, j)}</span>' for j, o in enumerate(q[1])) + '</div></div>' for i, q in enumerate(r['qs']))
            rb += f'<div class="psg">{w["task"]}</div><div class="lines">' + '<div></div>' * 9 + '</div>'
        S.append(f'<div class="sec"><h2><span class="t">Bài 4</span> {e(r["short"])} – {e(r["title"])}</h2><div class="rub">{re.sub("<[^>]+>", "", r["rub"])}</div>{rb}</div>')
    d = b['dict']; segs = ''
    gno = [0]
    def rq(mm):
        gno[0] += 1; return f'<b>({gno[0]})</b> <span class="bl"></span>'
    for si, seg in enumerate(d['segs']):
        segs += f'<div class="seg"><div class="sn">Đoạn {si+1}</div>' + ''.join(
            f'<div>{"<span class=spk>" + e(w) + ":</span>" if w else ""}{re.sub(r"\[\[([^\]]+)\]\]", rq, t)}</div>' for w, t in seg) + '</div>'
    S.append(f'<div class="sec"><h2><span class="t">Bài 5</span> Dictation – {e(d["title"])}</h2><div class="rub">Nghe audio trên trang bài tập online (Bài 5) và điền từ em nghe được.</div>{segs}</div>')
    return f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>{PCSS}</style></head><body>{"".join(S)}</body></html>'

def logo_b64():
    import base64
    return base64.b64encode(open(os.path.join(ROOT, 'superkids/assets/logo.png'), 'rb').read()).decode()

def build_pdfs(jobs):
    """jobs: [(html_path, out_pdf, header_title)]"""
    lg = logo_b64()
    spec = []
    for h, out, ttl in jobs:
        head = (f'<div style="width:100%;margin:0 12mm;display:flex;align-items:center;gap:10px;font-family:Nunito,Arial,sans-serif;'
                f'background:#ffd84d;border-radius:12px;padding:5px 12px;-webkit-print-color-adjust:exact">'
                f'<img src="data:image/png;base64,{lg}" style="height:24px">'
                f'<div style="flex:1;font-size:12px;font-weight:800;color:#4a3200">{e(ttl)}</div>'
                f'<div style="font-size:10px;color:#4a3200;font-weight:700">Name: ............................ Class: ...............</div></div>')
        foot = ('<div style="width:100%;margin:0 12mm;display:flex;justify-content:space-between;align-items:center;font-family:Nunito,Arial,sans-serif;'
                'font-size:9px;color:#7a5a00;border-top:2px solid #ffd84d;padding-top:3px">'
                '<span>PEEKABOO ENGLISH CENTER · Hotline 0888 545 159</span><span>Cambridge B1 Preliminary for Schools</span>'
                '<span style="background:#ffd84d;border-radius:999px;padding:1px 8px;font-weight:800;color:#4a3200;-webkit-print-color-adjust:exact"><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>')
        spec.append([h, out, head, foot])
    jf = '/tmp/grfket_pdf_jobs.json'; json.dump(spec, open(jf, 'w'))
    js = r"""
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  const jobs = JSON.parse(require('fs').readFileSync(process.argv[2], 'utf8'));
  for (const [h, out, head, foot] of jobs) {
    await p.goto('file://' + h); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
    await p.pdf({ path: out, format: 'A4', printBackground: true, displayHeaderFooter: true, headerTemplate: head, footerTemplate: foot,
      margin: { top: '24mm', bottom: '17mm', left: '13mm', right: '13mm' } });
  }
  await b.close();
})();
"""
    open('/tmp/grfket_pdf.js', 'w').write(js)
    subprocess.run(['node', '/tmp/grfket_pdf.js', jf], check=True)
    for _, out, _, _ in spec:
        t = out + '.gs.pdf'
        r = subprocess.run(['gs', '-q', '-o', t, '-sDEVICE=pdfwrite', '-dCompatibilityLevel=1.5', '-dPDFSETTINGS=/printer', out]) if shutil.which('gs') else None
        if r and r.returncode == 0 and os.path.getsize(t) < os.path.getsize(out): os.replace(t, out)
        elif os.path.exists(t): os.remove(t)

# ---------------------------------------------------------------- main
ASSETS = ['peek.js', 'peek.css', 'day6.js', 'day6.css', 'bank.js', 'bank.css', 'logo-icon.png']

def build(lv, b, audio, pdfjobs):
    out = os.path.join(ROOT, slug(lv, b))
    os.makedirs(os.path.join(out, 'assets'), exist_ok=True)
    for a in ASSETS: shutil.copy(os.path.join(SRC_ASSETS, a), os.path.join(out, 'assets', a))
    pj = os.path.join(out, 'assets', 'peek.js')  # nút chọn A–H cho Reading Part 2 / Part 4
    js = open(pj).read().replace("'ABCDE'", "'ABCDEFGH'"); open(pj, 'w').write(js)
    open(os.path.join(out, 'index.html'), 'w').write(hub(lv, b))
    for n, fn in enumerate([bai1, bai2, bai3, bai4, bai5], 1):
        d = os.path.join(out, f'bai-{n}'); os.makedirs(d, exist_ok=True)
        open(os.path.join(d, 'index.html'), 'w').write(fn(lv, b))
    if audio: build_audio(lv, b, out)
    if pdfjobs is not None:
        h = f'/tmp/grfket_print_{slug(lv, b)}.html'; open(h, 'w').write(pdf_html(lv, b))
        pdfjobs.append((h, os.path.join(out, slug(lv, b) + '.pdf'), f'{LV_NAME[lv]} · {dlabel(b).upper()} · {b["title"]}'))
    print('built', slug(lv, b))

if __name__ == '__main__':
    lvs = [a for a in sys.argv[1:] if a in LV_NAME] or list(LV_NAME)
    made = []
    only = sys.argv[sys.argv.index('--only') + 1] if '--only' in sys.argv else None
    pj = [] if '--pdf' in sys.argv else None
    for lv in lvs:
        if not os.path.exists(os.path.join(HERE, f'data_{lv}.py')): continue
        for b in load(lv):
            if only and only != 'day' + b['days']: continue
            build(lv, b, '--audio' in sys.argv, pj); made.append(slug(lv, b))
    if made: subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'flash', 'apply.py'), *made], check=True)  # thẻ 2 mặt dùng chung
    if pj: build_pdfs(pj)
