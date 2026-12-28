"""Dựng trang Day của FCE A (các buổi có bộ từ mới: Day 1–11 và Day 16–24): mỗi Day một trang danh sách bài + bài 1 Flashcards.
Day nào đã gộp vào cụm 2 Day có đủ 5 bài (tools/fce/ws_a.py, dựng bằng build_ws.py) thì bỏ qua ở đây.
Nội dung thẻ ở tools/fce/data_a1.py (A1) và data_a2.py (A2); khung thẻ ở theme/flash-fce.js. Chạy: python3 tools/fce/build_a1.py
Sau đó dựng lại lesson plan FCE A (kids/_src/lpweb_extra.py) để cột Worksheets có link từng Day."""
import os, sys, json, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import data_a1 as D, data_a2, ws_a
D.DAYS.update(data_a2.DAYS)      # cards() của data_a1 đọc chung một bảng DAYS

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
E = html.escape
FONT = ('<link rel="preconnect" href="https://fonts.googleapis.com">'
        '<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">')


def hub(n, title, src, C):
    nw = sum(c['p'] != 'phrasal verb' for c in C); npv = len(C) - nw
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>FCE A · Day {n} · {E(title)} · PEEKABOO</title>
<link rel="icon" href="../superkids/assets/logo-icon.png">
{FONT}
<link rel="stylesheet" href="../theme/ws.css?v=1">
</head>
<body class="ws">
<header class="ws-top"><div class="ws-in">
<div class="ws-bar"><a class="ws-logo" href="../"><img src="../assets/home/logo.png" alt="Peekaboo English Center"></a></div>
<div class="ws-hero"><div class="ws-txt"><span class="ws-pill">FCE A · DAY {n}</span><h1>{E(title)}</h1><p>Compact First for Schools · {E(src)}</p></div><img class="ws-boo" src="../theme/boo/fce.png" alt=""></div>
</div></header>
<main class="ws-in ws-main">
<div class="ws-acts"><a class="ws-btn" href="bai-1/">▶ Start</a></div>
<p class="ws-note">Vocabulary · word formation · phrasal verbs</p>
<h2 class="ws-h">Vocabulary</h2>
<a class="ws-row" href="bai-1/"><b>1</b><img src="../theme/boo/flash.png" alt=""><span>Flashcards<small>{nw} words · {npv} phrasal verbs · word formation</small></span><i>›</i></a>
<p class="ws-foot">PEEKABOO ENGLISH CENTER · B2 First for Schools</p>
</main>
<script src="../lookup/lookup.js" defer></script>
</body>
</html>
'''


def flash(n, title, src, C):
    nw = sum(c['p'] != 'phrasal verb' for c in C); npv = len(C) - nw
    data = json.dumps(C, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Exercise 1 · Flashcards · FCE A · Day {n} · PEEKABOO</title>
<link rel="icon" href="../../superkids/assets/logo-icon.png">
{FONT}
<link rel="stylesheet" href="../../theme/ws.css?v=1">
<link rel="stylesheet" href="../../theme/flash-fce.css?v=4"><script src="../../theme/flash-fce.js?v=4"></script>
</head>
<body class="ws ws-ex">
<div class="fx-zb"><a href="../">🏠 FCE A · Day {n}</a><button id="prt" type="button">🖨 Print word list</button></div>
<header class="ws-top ws-sm"><div class="ws-in"><div class="ws-hero"><div class="ws-txt"><span class="ws-pill">FCE A · DAY {n} · EXERCISE 1</span><h1>Flashcards</h1><p>{E(title)} · {nw} words · {npv} phrasal verbs</p></div><img class="ws-boo" src="../../theme/boo/flash.png" alt=""></div></div></header>
<main class="fx-wrap">
<section class="fx-box scr">
<h2><span class="fx-tag">Section A</span> Two-sided flashcards</h2>
<p>Look at the word, try to remember its meaning, then tap <b>Show meaning</b> to check. Flip the card to study word formation and phrasal verbs.</p>
<div id="fx"></div>
</section>
<section class="fx-box">
<h2><span class="fx-tag">Section B</span> Word list · Day {n}</h2>
<p>{E(title)} · {E(src)}</p>
<div class="fx-tw"><table class="fx-t"><thead><tr><th>#</th><th>Word</th><th>Vietnamese meaning</th><th>Word formation</th><th>Phrasal verbs · phrases</th><th>Example sentence</th></tr></thead><tbody id="fxt"></tbody></table></div>
</section>
<nav class="fx-nv"><a href="../">← Exercise list</a></nav>
<p class="ws-foot">PEEKABOO ENGLISH CENTER · anhngupeekaboo.com · B2 First for Schools</p>
</main>
<script>
const C={data};
PKFlashFCE('fx',C,{{table:document.getElementById('fxt')}});
document.getElementById('prt').addEventListener('click',()=>window.print());
window.VI_DICT=Object.fromEntries(C.flatMap(c=>[[c.w,c.vi],...c.wf.map(x=>[x[0],x[2]]),...c.pv.map(x=>[x[0],x[1]])]));
</script>
<script src="../../lookup/lookup.js" defer></script>
</body>
</html>
'''


def build():
    done = {d for b in ws_a.BLOCKS for d in b['days']}
    for n, (title, src, _) in D.DAYS.items():
        if n in done: continue
        C = D.cards(n); d = os.path.join(ROOT, f'fce-a-day{n}')
        os.makedirs(os.path.join(d, 'bai-1'), exist_ok=True)
        open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(hub(n, title, src, C))
        open(os.path.join(d, 'bai-1', 'index.html'), 'w', encoding='utf-8').write(flash(n, title, src, C))
        print(f'fce-a-day{n}: {len(C)} thẻ')


if __name__ == '__main__':
    build()
