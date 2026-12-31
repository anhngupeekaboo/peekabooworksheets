"""FCE A: bài tập online theo cụm 2 Day, 6 bài một cụm (KET và PET Compact: 5 bài).
Bài 1 Flashcards (thẻ FCE 2 mặt, lọc theo Day) · Bài 2 Matching · Bài 3 Phrasal verbs · Bài 4 Word formation (Part 3) · Bài 5 Key word transformations (Part 4) · Bài 6 Listening.
Thẻ từ: tools/fce/data_a1.py, data_a2.py. Nội dung bài 2–5: tools/fce/ws_a.py. Bài nghe: tools/fce/listen_a.py. Khung chấm bài dùng chung với PET Compact (tools/petcompact/build.py).
Dùng: python3 tools/fce/build_ws.py [--only 1-2] [--audio]
--audio: tạo lại audio bài 6 bằng edge-tts (cần mạng). Không có --audio mà lời thoại hoặc giọng đã đổi so với audio đang có thì bước dựng dừng lại.
Sau đó dựng lại lesson plan FCE A (kids/_src/lpweb_extra.py) để cột Worksheets và danh sách giao bài có cụm mới."""
import os, sys, re, json, html, shutil, importlib.util, hashlib, subprocess, asyncio

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)
import data_a1 as D, data_a2, ws_a, listen_a, more_a
D.DAYS.update(data_a2.DAYS)
_s = importlib.util.spec_from_file_location('petcompact_build', os.path.join(ROOT, 'tools', 'petcompact', 'build.py'))
PC = importlib.util.module_from_spec(_s); _s.loader.exec_module(PC)

e = html.escape
LV = 'FCE A'
FOOT = 'B2 First for Schools'
FONT = ('<link rel="preconnect" href="https://fonts.googleapis.com">'
        '<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@600;700;800;900&display=swap" rel="stylesheet">')
N = 6      # 6 bài cố định; bài 7 trở đi (ngữ pháp, part thi) lấy từ more_a.py
BOO = {1: 'flash', 2: 'match', 3: 'quiz', 4: 'spell', 5: 'write', 6: 'listen'}
CSS = ('.prt{margin-left:8px;border:0;border-radius:999px;padding:6px 14px;font:800 14px Nunito,sans-serif;background:#ffd600;color:#33304a;cursor:pointer}'
       '.wfp{background:#fffdf3;border:2px solid #ffe58a;border-radius:14px;padding:12px 16px;margin:10px 0;line-height:2.1}'
       '.wfp h3{margin:0 0 6px;font-family:"Baloo 2",sans-serif;color:#33479e;line-height:1.3}.wfp p{margin:0}'
       'h2 .tag{white-space:nowrap;flex:none}.nb{white-space:nowrap}'
       '.note{background:#fff;border:2px dashed #9fbdf0;border-radius:14px;padding:10px 14px;margin:8px 0}.note ol{margin:4px 0 0;padding-left:22px}'
       '.en{font-weight:800;color:#33479e}'
       '.pvbox{display:flex;flex-wrap:wrap;gap:8px;background:#fff5cc;border:2px solid #ffd84d;border-radius:14px;padding:10px 12px;margin:0 0 12px}'
       '.pvbox span{background:#fff;border:2px solid #ffd84d;border-radius:999px;padding:2px 12px;font-weight:800;color:#33479e}'
       '.wfg{display:inline-flex;flex-wrap:wrap;align-items:center;gap:2px 4px;max-width:100%;vertical-align:middle}.wfg .gap{max-width:100%}.wfn{display:inline-grid;place-items:center;min-width:24px;height:24px;border-radius:50%;background:#f5b800;color:#fff;'
       'font:800 13px/1 "Baloo 2",sans-serif}'
       '.stem{display:inline-block;background:#33479e;color:#fff;border-radius:8px;padding:0 8px;font-size:14px;line-height:1.7;letter-spacing:.3px}'
       '.kk{display:inline-block;background:#33479e;color:#fff;border-radius:8px;padding:1px 10px;font-size:15px;letter-spacing:.4px}'
       '.kwb p{margin:0 0 6px;line-height:1.9}.kwb p:last-child{margin:0}.kwb input.gap{max-width:100%;box-sizing:border-box}'
       '@media (max-width:560px){.mrow{grid-template-columns:1fr}.mrow .slot{justify-self:start}}'
       '.dg{display:inline-flex;align-items:center;max-width:100%;vertical-align:middle}.dg .gap{min-width:0;flex:0 1 auto}'   # số thứ tự đi liền ô điền của nó
       # bảng công thức ngữ pháp: đứng trước mọi bài tập ngữ pháp
       '.gt{width:100%;border-collapse:separate;border-spacing:0;border:2px solid #33479e;border-radius:14px;overflow:hidden;background:#fff;margin:10px 0}'
       '.gt th{background:#33479e;color:#fff;font:800 16px/1.3 "Baloo 2",sans-serif;padding:8px 12px;text-align:left}'
       '.gt td{padding:9px 12px;border-top:1px solid #d9e2f7;vertical-align:top;line-height:1.55}.gt td+td{border-left:1px solid #d9e2f7}'
       '.gt td:first-child{background:#fff5cc;font-weight:800;color:#33479e;width:19%}.gt b{color:#c2410c}.gt s,.warn s{color:#b91c1c}'
       '.warn{background:#fff1f0;border:2px solid #ffc9c4;border-radius:14px;padding:10px 14px;margin:10px 0}.warn p{margin:0 0 4px}.warn p:last-child{margin:0}'
       '.gh{font:800 18px/1.3 "Baloo 2",sans-serif;color:#33479e;margin:14px 0 0}.wrong{margin:0 0 4px;color:#4a4e66}'
       '.phs{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:12px 0}.phs img{width:100%;border-radius:12px;display:block}'
       '.spq{border-top:1px solid #ffe58a;padding:10px 0}.spq:first-child{border:0}.spq p{margin:0}.mod{background:#eefaf0;border-radius:12px;padding:10px 14px;margin-top:8px}.sbt{margin:8px 8px 0 0}'
       '.clk{font:800 22px "Baloo 2",sans-serif;color:#33479e;margin-left:6px}.g0{font-weight:800;color:#33479e;white-space:nowrap}'
       '@media (max-width:620px){.gt thead{display:none}.gt,.gt tbody,.gt tr,.gt td{display:block;width:auto!important}.gt td+td{border-left:0}.gt td[data-h]:not([data-h=""])::before{content:attr(data-h);display:block;font-weight:800;color:#33479e;font-size:13px}.phs{grid-template-columns:1fr}}'
       '.wmk{display:none}@media print{.wmk{display:block;position:fixed;top:50%;left:50%;width:62%;transform:translate(-50%,-50%) rotate(-24deg);opacity:.1;z-index:999;pointer-events:none}.gt,.q,.spq,.warn,.note,.phs{break-inside:avoid}h2,.rub,.gh{break-after:avoid}#qa .opts{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));gap:6px}#qa .opt{padding:4px 8px;min-height:0}.ctl,.clk{display:none}.gt *,.gt th{-webkit-print-color-adjust:exact;print-color-adjust:exact}}'
       '.wfp.ol8{line-height:1.5}.ol8 p{display:flex;gap:10px;align-items:flex-start;padding:4px 0}.ol8 .kk{flex:none;width:32px;text-align:center;padding:1px 0}'
       '@media print{html,body{min-height:0!important}body,main,.wrap{padding-bottom:0!important}.nav~p{margin:2px 0 0!important;font-size:11px!important}.rub{margin:6px 0!important}audio,.ctrl:has(>.fullaudio){display:none!important}.card{margin-bottom:8px}.ol8 p{padding:2px 0}#gb .q{margin:4px 0;padding-top:6px;padding-bottom:6px}#secb[hidden]{display:block!important}#lock{display:none!important}}')


def slug(b): return 'fce-a-day' + '-'.join(str(d) for d in b['days'])
def dl(b): return 'Day ' + '–'.join(str(d) for d in b['days'])
def cards(b): return [dict(c, d=n) for n in b['days'] for c in D.cards(n)]
def words(b, n): return [c for c in D.cards(n) if c['p'] != 'phrasal verb']
def pvs(b): return [c['w'] for c in cards(b) if c['p'] == 'phrasal verb']


def last(b): return N + len(more_a.MORE.get(tuple(b['days']), []))


def page(b, n, title, sub, body, script, boo=None):
    crumb = f'{LV} · {dl(b)}'
    prev = '../' if n == 1 else f'../bai-{n-1}/'
    prevt = '← Exercise list' if n == 1 else f'← Exercise {n-1}'
    nxt = '../' if n == last(b) else f'../bai-{n+1}/'
    nxtt = 'Exercise list →' if n == last(b) else f'Exercise {n+1} →'
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Exercise {n} · {e(title)} · {crumb} · PEEKABOO</title>
<link rel="icon" href="../assets/logo-icon.png">
{FONT}
<link rel="stylesheet" href="../assets/peek.css?v=1">
<link rel="stylesheet" href="../assets/day6.css?v=1">
<link rel="stylesheet" href="../assets/bank.css?v=1">
<link rel="stylesheet" href="../../theme/ws.css?v=1">
<style>{CSS}</style>
<script src="../assets/peek.js?v={EV}"></script>
<script src="../assets/day6.js?v={EV}"></script>
<script src="../assets/bank.js?v={EV}"></script>
</head>
<body class="ws ws-ex">
<img class="wmk" src="../../assets/home/logo.png" alt="">
<div class="zbar"><a class="home" href="../">🏠 {crumb}</a><div class="zoom" aria-label="Zoom"><button id="zout" type="button" aria-label="Zoom out">−</button><span id="zv">100%</span><button id="zin" type="button" aria-label="Zoom in">+</button><button id="zreset" type="button" aria-label="Reset zoom" style="font-size:14px">↺</button></div><button class="prt" id="prt" type="button">🖨 Print</button></div>
<div class="page">
<header class="ws-top ws-sm"><div class="ws-in"><div class="ws-hero"><div class="ws-txt"><span class="ws-pill">{e(LV)} · {e(dl(b).upper())} · EXERCISE {n}</span><h1>{e(title)}</h1><p>{sub}</p></div><img class="ws-boo" src="../../theme/boo/{boo or BOO[n]}.png" alt=""></div></div></header>
<main class="wrap">
{body}
<nav class="nav"><a href="{prev}">{prevt}</a><a href="{nxt}">{nxtt}</a></nav>
<p style="text-align:center;color:#9a8a6a;font-size:14px;margin-top:14px">PEEKABOO ENGLISH CENTER · anhngupeekaboo.com · {FOOT}</p>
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


# ---------------------------------------------------------------- khung chấm bài bằng tiếng Anh
# Khung chấm bài (peek.js, day6.js, bank.js) dùng chung với các cấp khác, chữ trên nút và thông báo là tiếng Việt.
# Trang FCE viết hướng dẫn bằng tiếng Anh, nên bản chép vào assets/ của từng cụm được đổi chữ theo bảng dưới đây.
# Mỗi dòng phải khớp đúng số lần ghi kèm (mặc định 1) và sau khi đổi không còn chữ tiếng Việt; khung gốc đổi thì bước dựng dừng lại để sửa bảng.
VI = re.compile('[ăâđêôơưáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]', re.I)
EV = 2     # số ?v= của khung chấm bài trong trang FCE; tăng khi bảng dưới đổi
ENGINE_EN = {
    'peek.js': [
        ("check:'✔ Nộp bài'", "check:'✔ Submit'"),
        ("recheck:'✔ Nộp lại câu sai'", "recheck:'✔ Submit again'"),
        ("retryBtn:'↻ Retry – làm lại câu sai'", "retryBtn:'↻ Retry – wrong answers only'"),
        ("finalBtn:'👀 Final Review – xem đáp án'", "finalBtn:'👀 Final Review – answers'"),
        ("reset:'⟲ Làm lại từ đầu'", "reset:'⟲ Start again'"),
        ("allowBlank:false,unit:'câu'}", "allowBlank:false,unit:'questions'}"),
        ("'📝 Lần 1 · '+L.first+' – làm tất cả các '+L.unit", "'📝 '+L.first+' – answer everything'"),
        ("PK.toast('Bạn còn '+blank+' '+L.unit+' chưa làm nhé!')", "PK.toast('Not answered yet: '+blank+'. Please finish before you submit.')"),
        ("'🎉 Tuyệt vời! Đúng hết '+N+'/'+N+'. Bấm Final Review để xem lại đáp án và giải thích.'",
         "'🎉 Excellent! All correct: '+N+'/'+N+'. Tap Final Review to see the answers and explanations.'"),
        ("'Bạn đúng '+sc+'/'+N+'. Có '+w+' '+L.unit+' sai (đánh dấu ✗). Đáp án chưa được hiện – hãy bấm Retry để làm lại chỉ những '+L.unit+' sai.'",
         "'You got '+sc+'/'+N+'. Wrong answers: '+w+' (marked ✗). The answers are not shown yet. Tap Retry to try the wrong ones again.'"),
        ("'Sau Retry: đúng '+sc+'/'+N+'. Bấm Final Review để xem đáp án đúng và giải thích.'",
         "'After Retry: '+sc+'/'+N+' correct. Tap Final Review to see the correct answers and explanations.'"),
        ("'🔁 Lần 2 · '+L.retry+' – chỉ làm lại '+wrong.length+' '+L.unit+' sai'", "'🔁 '+L.retry+' – wrong answers only ('+wrong.length+')'"),
        ("'👀 Lần 3 · '+L.final+' – đáp án & giải thích'", "'👀 '+L.final+' – answers and explanations'"),
        ("'Đáp án đúng đã hiện màu xanh. Đọc phần giải thích để hiểu vì sao nhé!'", "'The correct answers are shown in green. Read the explanations to understand why.'"),
        ("ok?'✓ Đúng':'✗ Sai'", "ok?'✓ Correct':'✗ Wrong'", 2),
        ("'<span class=\"k\">Đáp án: '", "'<span class=\"k\">Answer: '", 2),
        ("hint.textContent='gợi ý: '+w[0]", "hint.textContent='hint: '+w[0]"),
        ("'aria-label':'chỗ trống'", "'aria-label':'gap'"),
        ("PK.toast('Trình duyệt không hỗ trợ đọc từ')", "PK.toast('This browser cannot read words aloud')"),
        ("'aria-label':'Nghe đoạn '+(si+1)", "'aria-label':'Play part '+(si+1)"),
        ("PK.toast('Không phát được audio')", "PK.toast('The audio cannot be played')"),
        ("inp.setAttribute('aria-label','Chỗ trống '+gno)", "inp.setAttribute('aria-label','Gap '+gno)"),
        ("h('span',{class:'sn'},'Đoạn '+(si+1))", "h('span',{class:'sn'},'Part '+(si+1))"),
        ("{unit:'chỗ trống',allowBlank:true,first:'Lần 1 (không gợi ý)',retry:'Lần 2 (gợi ý chữ cái đầu)',final:'Lần 3 (đáp án)',",
         "{unit:'gaps',allowBlank:true,first:'Round 1 (no hints)',retry:'Round 2 (first-letter hints)',final:'Round 3 (answers)',"),
        ("check:'✔ Kiểm tra Lần 1',recheck:'✔ Kiểm tra Lần 2',retryBtn:'🔤 Lần 2 – làm lại với gợi ý chữ cái đầu',finalBtn:'👀 Lần 3 – hiện đáp án đúng',",
         "check:'✔ Check Round 1',recheck:'✔ Check Round 2',retryBtn:'🔤 Round 2 – try again with first-letter hints',finalBtn:'👀 Round 3 – show the correct answers',"),
        ("opt.submit||'✔ Submit – nộp bài'", "opt.submit||'✔ Submit'"),
        ("hidden:true},'⟲ Làm lại')", "hidden:true},'⟲ Try again')"),
        ("'📝 Làm tất cả '+N+' câu rồi bấm Submit'", "'📝 Answer all '+N+' questions, then tap Submit'"),
        ("PK.toast('Bạn còn '+blank+' câu chưa chọn đáp án nhé!')", "PK.toast('Not answered yet: '+blank+'. Please choose an answer for every question.')"),
        ("'🎯 Kết quả: <b", "'🎯 Score: <b"),
        ("'🎉 Tuyệt vời! Đúng hết. Đọc lại giải thích để ghi nhớ nhé.'", "'🎉 Excellent! All correct. Read the explanations again to remember them.'"),
        ("'Đáp án đúng hiện màu xanh, đáp án bạn chọn sai hiện màu hồng. Đọc phần giải thích bên dưới mỗi câu nhé!'",
         "'The correct answers are green and your wrong answers are pink. Read the explanation under each question.'"),
    ],
    'day6.js': [
        ("'aria-label':'Nghe '+v[0]", "'aria-label':'Listen to '+v[0]"),
        ("'aria-label':'Nghe định nghĩa'", "'aria-label':'Listen to the definition'"),
        ("'aria-label':'Nghe câu ví dụ'", "'aria-label':'Listen to the example sentence'"),
        ("btn.textContent='⏸ Dừng'", "btn.textContent='⏸ Stop'"),
        ("'👆 Bấm để lật thẻ'", "'👆 Tap to flip the card'"),
        ("'👆 Bấm để lật lại'", "'👆 Tap to flip back'"),
        ("'aria-label':'Thẻ '+(j+1)", "'aria-label':'Card '+(j+1)"),
        ("PK.toast('🔀 Đã trộn thẻ!')", "PK.toast('🔀 Cards shuffled!')"),
    ],
    'bank.js': [
        ("'👆 Bấm các từ bên dưới theo đúng thứ tự'", "'👆 Tap the words below in the correct order'"),
    ],
}


def engine_en(name):
    s = open(os.path.join(PC.SRC_ASSETS, name), encoding='utf-8').read()
    for vi, en, *n in ENGINE_EN[name]:
        if s.count(vi) != (n[0] if n else 1): raise SystemExit(f'{name}: "{vi[:50]}" có {s.count(vi)} lần trong khung gốc, bảng ENGINE_EN cần sửa')
        s = s.replace(vi, en)
    left = sorted({m.group(0) for m in re.finditer(r"[^'\"`;{}()<>]*" + VI.pattern + r"[^'\"`;{}()<>]*", s, re.I)})
    if left: raise SystemExit(f'{name}: còn chữ tiếng Việt chưa có trong bảng ENGINE_EN: {left[:5]}')
    return s


def en(s):
    """các hàm mượn của PET Compact (gap_html, gaps_block, gap_script) còn 2 chỗ chữ tiếng Việt"""
    return s.replace('aria-label="chỗ trống"', 'aria-label="gap"').replace(",{unit:'chỗ trống'}", '')


def no_vi(name, htm):
    """Hướng dẫn, tiêu đề, nút bấm phải là tiếng Anh. Chữ tiếng Việt chỉ còn ở nghĩa của từ: thẻ từ, dòng đáp án (.fb), phần giải thích (#exs) và dữ liệu trong <script>."""
    t = re.sub(r'<script>.*?</script>', '', htm, flags=re.S)
    t = re.sub(r'<div class="fb" hidden[^>]*>.*?</div>', '', t, flags=re.S)
    t = re.sub(r'<div class="note" id="exs" hidden>.*?</div>', '', t, flags=re.S)
    t = re.sub(r'\b(cafés?|fiancée?|clichés?|résumés?)\b', '', t)   # từ tiếng Anh có dấu
    left = sorted({m.group(0).strip() for m in re.finditer(r'[^<>"]*' + VI.pattern + r'[^<>"]*', t, re.I)})
    left += sorted({m.group(0).strip() for m in re.finditer(r'[^<>"]*\b(trang|sau|thay cho|theo|trong|khi)\b[^<>"]*', re.sub(r'<(style|head)>.*?</\1>', '', t, flags=re.S))})
    if left: raise SystemExit(f'{name}: còn chữ tiếng Việt ngoài nghĩa của từ: {left[:6]}')
    return htm


# ---------------------------------------------------------------- Bài 1 Flashcards
def bai1(b):
    C = cards(b); nw = sum(c['p'] != 'phrasal verb' for c in C); npv = len(C) - nw
    data = json.dumps(C, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    titles = json.dumps({n: D.DAYS[n][0] for n in b['days']}, ensure_ascii=False)
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Exercise 1 · Flashcards · {LV} · {dl(b)} · PEEKABOO</title>
<link rel="icon" href="../assets/logo-icon.png">
{FONT}
<link rel="stylesheet" href="../../theme/ws.css?v=1">
<link rel="stylesheet" href="../../theme/flash-fce.css?v=4"><script src="../../theme/flash-fce.js?v=4"></script>
</head>
<body class="ws ws-ex">
<style>.wmk{{display:none}}@media print{{.wmk{{display:block;position:fixed;top:50%;left:50%;width:62%;transform:translate(-50%,-50%) rotate(-24deg);opacity:.1;z-index:999}}}}</style><img class="wmk" src="../../assets/home/logo.png" alt="">
<div class="fx-zb"><a href="../">🏠 {LV} · {dl(b)}</a><button id="prt" type="button">🖨 Print word list</button></div>
<header class="ws-top ws-sm"><div class="ws-in"><div class="ws-hero"><div class="ws-txt"><span class="ws-pill">{LV} · {dl(b).upper()} · EXERCISE 1</span><h1>Flashcards</h1><p>{e(b["title"])} · {nw} words · {npv} phrasal verbs</p></div><img class="ws-boo" src="../../theme/boo/flash.png" alt=""></div></div></header>
<main class="fx-wrap">
<section class="fx-box scr">
<h2><span class="fx-tag">Section A</span> Two-sided flashcards</h2>
<p>{"Choose the <b>Day</b> you are studying. " if len(b["days"]) > 1 else ""}Look at the word, try to remember its meaning, then tap <b>Show meaning</b> to check. Flip the card to study word formation and phrasal verbs.</p>
<div id="fx"></div>
</section>
<section class="fx-box">
<h2><span class="fx-tag">Section B</span> Word list · {dl(b)}</h2>
<p>{e(b["title"])} · {e(b["pages"])}</p>
<div class="fx-tw"><table class="fx-t"><thead><tr><th>#</th><th>Word</th><th>Vietnamese meaning</th><th>Word formation</th><th>Phrasal verbs · phrases</th><th>Example sentence</th></tr></thead><tbody id="fxt"></tbody></table></div>
</section>
<nav class="fx-nv" style="gap:10px;flex-wrap:wrap"><a href="../">← Exercise list</a><a href="../bai-2/">Exercise 2 →</a></nav>
<p class="ws-foot">PEEKABOO ENGLISH CENTER · anhngupeekaboo.com · {FOOT}</p>
</main>
<script>
const C={data};
PKFlashFCE('fx',C,{{table:document.getElementById('fxt'){f',days:{json.dumps(list(b["days"]))},titles:{titles}' if len(b["days"]) > 1 else ''}}});
document.getElementById('prt').addEventListener('click',()=>window.print());
window.VI_DICT=Object.fromEntries(C.flatMap(c=>[[c.w,c.vi],...c.wf.map(x=>[x[0],x[2]]),...c.pv.map(x=>[x[0],x[1]])]));
</script>
<script src="../../lookup/lookup.js" defer></script>
</body>
</html>
'''


# ---------------------------------------------------------------- Bài 2 Matching
def rounds(b):
    """mỗi Day 2 lượt, mỗi lượt tối đa 8 từ"""
    out = []
    for n in b['days']:
        W = words(b, n); h = -(-len(W) // 2); f = b.get('first', {}).get(n)   # first: các từ của lượt đầu khi cần tách từ gần nghĩa
        if f: out += [(n, [c for c in W if c['w'] in f]), (n, [c for c in W if c['w'] not in f])]
        else: out += [(n, W[:h]), (n, W[h:])] if len(W) > 8 else [(n, W)]
    return [r for r in out if r[1]]


def bai2(b):
    body = ''; script = ''
    for k, (n, grp) in enumerate(rounds(b)):
        order = PC.shuffled(grp, f'fce-a{slug(b)}{k}')
        rows = ''.join(f'<div class="mrow"><span class="slot" data-k="{k}" data-a="{e(c["w"])}"><span class="gno">{i+1}</span></span>'
                       f'<div class="def">{e(b["defs"][c["w"]])}</div><div class="fb" hidden style="grid-column:1/-1"><span class="k">{i+1}. {e(c["w"])}</span> – {e(b["defs"][c["w"]])} (<i>{e(c["vi"])}</i>)</div></div>'
                       for i, c in enumerate(order))
        ws = [c['w'] for c in grp]
        body += (f'<section class="card">\n<h2><span class="tag">Round {k+1}</span> Day {n} · {len(grp)} words</h2>\n'
                 f'<div class="rub"><p>👉 Tap a word, then tap the box next to its definition.</p></div>\n'
                 f'<div class="wbank" id="wb{k}"><span class="lbl">🧩 Word Bank – {len(grp)} words</span></div>\n<div class="mlist">{rows}</div>\n<div id="fm{k}"></div>\n</section>\n')
        script += (f"{{const b=PK.wordBank(document.getElementById('wb{k}'),{json.dumps(ws, ensure_ascii=False)});\n"
                   f"const it=[...document.querySelectorAll('.slot[data-k=\"{k}\"]')].map(s=>b.slot(s,[s.dataset.a],s.parentElement.querySelector('.fb')));\n"
                   f"PK.flow(document.getElementById('fm{k}'),it,{{onStage:s=>{{if(s==='first')b.unpick()}}}});}}\n")
    nw = sum(len(g) for _, g in rounds(b))
    return page(b, 2, 'Matching', f'Match {nw} words with their English definitions', body, script)


# ---------------------------------------------------------------- Bài 3 Phrasal verbs
def bai3(b):
    p = b['pv']
    box = ''.join(f'<span>{e(x)}</span>' for x in p['box'])
    body = ('<section class="card"><h2><span class="tag">Section A</span> Choose the correct phrasal verb</h2><div class="rub"><p>✅ Choose the correct answer.</p></div>'
            '<div id="qa"></div><div id="fa"></div></section>'
            '<section class="card"><h2><span class="tag">Section B</span> Complete the sentences</h2>'
            '<div class="rub"><p>✍️ Complete each sentence with a phrasal verb from the box. Use the correct form of the verb.</p></div>'
            f'<div class="pvbox">{box}</div>' + en(PC.gaps_block('gb', p['gap'])) + '<div id="fb"></div></section>')
    script = (f"{{const it=PK.mcq(document.getElementById('qa'),{PC.mcq_json(p['mcq'])});PK.flow(document.getElementById('fa'),it);}}\n"
              + en(PC.gap_script('gb', 'fb')))
    return page(b, 3, 'Phrasal verbs', f'{len(pvs(b))} phrasal verbs from {dl(b)}', body, script)


# ---------------------------------------------------------------- Bài 4 Word formation (Part 3)
def nb(card):
    """hậu tố, tiền tố (-tion, un-) không bị ngắt dòng ở dấu gạch"""
    return re.sub(r'(?<=[\s(])(-[a-z]+|[a-z]+-)(?=[\s.,;:?)<]|$)', r'<span class="nb">\1</span>', card)


def wf_html(text):
    n = [0]
    def rep(m):
        n[0] += 1; ans = m.group(1)
        w = max(5.5, len(ans.split('|')[0]) * 0.6 + 1.6)
        return (f'<span class="wfg"><span class="wfn">{n[0]}</span><input class="gap" data-a="{e(ans)}" type="text" autocomplete="off" autocapitalize="off" '
                f'spellcheck="false" style="width:{w:.1f}em" aria-label="gap {n[0]}"><b class="stem">{m.group(2)}</b></span>')
    return re.sub(r'\[\[([^\]]+)\]\]\{([A-Z]+)\}', rep, text)


def bai4(b):
    w = b['wf']
    exs = ''.join(f'<li>{x}</li>' for x in w['ex'])
    body = (f'<section class="card"><h2><span class="tag">Formula</span> Word formation</h2><div class="rub">{nb(w["card"])}</div></section>'
            '<section class="card"><h2><span class="tag">Section A</span> Choose the correct form</h2><div class="rub"><p>✅ Ask the 4 questions about the gap, then choose the correct answer.</p></div>'
            '<div id="qa"></div><div id="fa"></div></section>'
            f'<section class="card"><h2><span class="tag">Section B</span> Reading and Use of English Part 3</h2>'
            f'<div class="rub"><p class="en">{e(ws_a.RUB3)}</p></div>'
            f'<div class="wfp" id="ga"><h3>{e(w["title"])}</h3>{wf_html(w["text"])}</div>'   # không dùng .psg: khung có chỗ trống thì không cần nút Ghim bài đọc
            f'<div class="note" id="exs" hidden><b>Explanations:</b><ol>{exs}</ol></div><div id="fg"></div></section>')
    script = (f"{{const it=PK.mcq(document.getElementById('qa'),{PC.mcq_json(w['mcq'])});PK.flow(document.getElementById('fa'),it);}}\n"
              "{const it=[...document.querySelectorAll('#ga input.gap')].map(i=>PK.gapItem(i,{a:i.dataset.a.split('|'),ex:1},{}));"
              "PK.flow(document.getElementById('fg'),it,{onStage:s=>{document.getElementById('exs').hidden=s!=='final'}});}\n")
    return page(b, 4, 'Word formation – Part 3', e(w['name']), body, script)


# ---------------------------------------------------------------- Bài 5 Key word transformations (Part 4)
def bai5(b):
    k = b['kwt']
    items = ''.join(f'<div class="q"><div class="qt"><span class="qn">{i+1}</span><div class="kwb"><p>{e(a)}</p><p><b class="kk">{e(key)}</b></p>'
                    f'<p>{en(PC.gap_html(e(s, quote=False)))}</p></div></div><div class="fb" hidden>{ex}</div></div>' for i, (a, key, s, ex) in enumerate(k['items']))
    body = (f'<section class="card"><h2><span class="tag">Formula</span> Key word transformations</h2><div class="rub">{nb(k["card"])}</div></section>'
            '<section class="card"><h2><span class="tag">Section A</span> Choose the correct answer</h2>'
            '<div class="rub"><p>✅ Choose the answer that keeps the key word unchanged, has 2–5 words and means the same as the first sentence.</p></div>'
            '<div id="qa"></div><div id="fa"></div></section>'
            f'<section class="card"><h2><span class="tag">Section B</span> Reading and Use of English Part 4</h2>'
            f'<div class="rub"><p class="en">{e(ws_a.RUB4)}</p></div>'
            f'<div id="kw">{items}</div><div id="fk"></div></section>')
    script = (f"{{const it=PK.mcq(document.getElementById('qa'),{PC.mcq_json(k['mcq'])});PK.flow(document.getElementById('fa'),it);}}\n"
              "{const it=[...document.querySelectorAll('#kw input.gap')].map(i=>PK.gapItem(i,{a:i.dataset.a.split('|'),ex:1},{fb:i.closest('.q').querySelector('.fb')}));"
              "PK.flow(document.getElementById('fk'),it);}\n")
    return page(b, 5, 'Key word transformations – Part 4', e(k['name']), body, script)


# ---------------------------------------------------------------- Bài 6 Listening
# Section A nghe cả bài rồi chọn A, B, C. Section B (nghe từng đoạn, điền từ) có in lời thoại, nên chỉ mở sau khi đã nộp Section A lần đầu.
def ngaps(L): return sum(len(re.findall(r'\[\[', t)) for s in L['segs'] for _, t in s)


def bai6(b):
    L = b['listen']
    segs = [{'audio': f'audio/s{i+1}.mp3', 'lines': s} for i, s in enumerate(L['segs'])]
    body = ('<section class="card"><h2><span class="tag">Section A</span> Listen and choose</h2>'
            '<div class="rub"><p>🎧 Listen to the whole recording, then choose the correct answer (A, B or C). You can listen twice, as in the exam.</p></div>'
            '<div class="ctrl" style="margin:12px 0"><audio class="fullaudio" controls preload="none" src="audio/full.mp3"></audio></div>'
            '<div id="qa"></div><div id="fa"></div></section>'
            '<section class="card"><h2><span class="tag">Section B</span> Listen again and complete</h2>'
            '<div class="note" id="lock">🔒 Submit Section A first. Section B opens after that.</div>'
            '<div id="secb" hidden>'
            '<div class="rub"><p>🎧 Tap ▶ to play each part, then type the missing words. They are words and phrasal verbs from your flashcards.</p></div>'
            '<div class="ctrl" style="margin:12px 0"><label for="rate">Speed:</label><select id="rate"><option value="0.75">0.75×</option><option value="0.9">0.9×</option><option value="1" selected>1×</option></select></div>'
            '<div class="lv" id="lv" style="margin-bottom:12px"><span class="on">Round 1 · No hints</span><span>Round 2 · First letters</span><span>Round 3 · Answers</span></div>'
            '<div id="dict"></div><div id="fm"></div></div></section>')
    script = (f"{{const it=PK.mcq(document.getElementById('qa'),{PC.mcq_json(L['mcq'])});"
              "PK.flow(document.getElementById('fa'),it,{onCheck:()=>{document.getElementById('secb').hidden=false;document.getElementById('lock').hidden=true}});}\n"
              f"PK.dictation(document.getElementById('dict'),{json.dumps(segs, ensure_ascii=False).replace('</', '<' + chr(92) + '/')});\n"
              "document.querySelectorAll('#dict .gn').forEach(g=>{const i=g.nextElementSibling,w=document.createElement('span');w.className='dg';g.before(w);w.append(g,i)});\n")
    return page(b, 6, 'Listening', e(L['title']), body, script)


# audio bài 6: mỗi lượt lời một file edge-tts, ghép thành s1.mp3, s2.mp3… (từng đoạn) và full.mp3 (cả bài)
VOICE = {'W': 'en-GB-SoniaNeural', 'M': 'en-GB-RyanNeural', 'G': 'en-GB-LibbyNeural', 'B': 'en-GB-ThomasNeural', 'G2': 'en-GB-MaisieNeural', 'I': 'en-IE-ConnorNeural', 'N': 'en-US-GuyNeural'}
RATE = '-5%'
PAUSE = (0.6, 1.2)     # giây im lặng giữa hai lượt lời, giữa hai đoạn
SIGS = os.path.join(HERE, 'audio_a.json')     # dấu vân của lời thoại + giọng đã dùng để tạo audio đang có trong từng cụm
TMP = '/tmp/fce_tts'


def spoken(t): return re.sub(r'\[\[([^\]|]+)[^\]]*\]\]', r'\1', t).replace('’', "'")


def audio_sig(b):
    L = b['listen']
    src = [[(VOICE[L['voices'][who]], spoken(t)) for who, t in s] for s in L['segs']]
    return hashlib.sha1(json.dumps([src, RATE, PAUSE], ensure_ascii=False).encode()).hexdigest()[:16]


def audio_files(b): return [f's{i+1}.mp3' for i in range(len(b['listen']['segs']))] + ['full.mp3']


def build_audio(b, out):
    L = b['listen']; os.makedirs(TMP, exist_ok=True); os.makedirs(out, exist_ok=True)
    def clip(who, t):
        v = VOICE[L['voices'][who]]; return os.path.join(TMP, hashlib.sha1(f'{v}{RATE}{spoken(t)}'.encode()).hexdigest()[:20] + '.mp3')
    asyncio.run(PC.tts_jobs([(spoken(t), VOICE[L['voices'][who]], clip(who, t), RATE) for s in L['segs'] for who, t in s]))
    def silence(sec):
        f = os.path.join(TMP, f'sil{sec}.mp3')
        if not os.path.exists(f): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', str(sec), '-b:a', '48k', f], check=True)
        return f
    def concat(parts, sec, dst):
        lst = os.path.join(TMP, 'list.txt')
        open(lst, 'w').write(''.join((f"file '{silence(sec)}'\n" if k else '') + f"file '{p}'\n" for k, p in enumerate(parts)))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-ar', '24000', '-ac', '1', '-b:a', '48k', '-map_metadata', '-1', '-fflags', '+bitexact', dst], check=True)
    segf = []
    for i, s in enumerate(L['segs']):
        segf.append(os.path.join(out, f's{i+1}.mp3')); concat([clip(who, t) for who, t in s], PAUSE[0], segf[-1])
    concat(segf, PAUSE[1], os.path.join(out, 'full.mp3'))
    for f in os.listdir(out):
        if f not in audio_files(b): os.remove(os.path.join(out, f))


# ---------------------------------------------------------------- Bài 7 trở đi: ngữ pháp và part thi (more_a.py)
def table(head, rows):
    return ('<table class="gt"><thead><tr>' + ''.join(f'<th>{h}</th>' for h in head) + '</tr></thead><tbody>'
            + ''.join('<tr>' + ''.join(f'<td data-h="{e(head[j]) if j else ""}">{c}</td>' for j, c in enumerate(r)) + '</tr>' for r in rows) + '</tbody></table>')


def sec(tag, title, rub, inner): return f'<section class="card"><h2><span class="tag">{tag}</span> {title}</h2><div class="rub"><p>{rub}</p></div>{inner}</section>'


def flow_mcq(box, mount, qs): return f"{{const it=PK.mcq(document.getElementById('{box}'),{PC.mcq_json(qs)});PK.flow(document.getElementById('{mount}'),it);}}\n"


def m_gram(b, n, m):
    body = ('<section class="card"><h2><span class="tag">Formula</span> ' + e(m['name']) + '</h2>' + table(m['head'], m['rows'])
            + '<p class="gh">' + e(m.get('ptitle', 'Useful patterns')) + '</p>' + table(['Pattern', 'Formula', 'Example'], m['patterns'])
            + '<div class="warn">' + ''.join(f'<p>⚠️ {w}</p>' for w in m['watch']) + '</div></section>')
    body += sec('Section A', 'Choose the correct answer', '✅ Look at the formula table, then choose the correct answer.', '<div id="qa"></div><div id="fa"></div>')
    body += sec('Section B', 'Complete the sentences', '✍️ ' + m.get('gaprub', 'Complete the sentences with the correct form of the verbs in brackets.'), en(PC.gaps_block('gb', m['gap'])) + '<div id="fb"></div>')
    fx = '<div id="gc">' + ''.join(f'<div class="q"><div class="qt"><span class="qn">{i+1}</span><div class="kwb"><p class="wrong">{e(a)}</p><p>{en(PC.gap_html(s))}</p></div></div><div class="fb" hidden>{x}</div></div>'
                                   for i, (a, s, x) in enumerate(m['fix'])) + '</div><div id="fc"></div>'
    body += sec('Section C', e(m.get('fixtitle', 'Correct the mistakes')), '✏️ ' + m.get('fixrub', 'Each first sentence has one mistake. Complete the correct sentence.'), fx)
    return page(b, n, 'Grammar – ' + m['name'], e(m['sub']), body, flow_mcq('qa', 'fa', m['mcq']) + en(PC.gap_script('gb', 'fb')) + en(PC.gap_script('gc', 'fc')), m['boo'])


def m_p1(b, n, m):
    t = ''.join('<p>' + re.sub(r'\{(\d)\}', r'<span class="wfn">\1</span> <span class="g0">______</span>', p) + '</p>' for p in m['text'])
    o, a = m['ex0']
    qs = [(f'Gap <b>{i+1}</b>', q[0], q[1], q[2]) for i, q in enumerate(m['q'])]
    body = sec('Text', 'Reading and Use of English Part 1', 'Read the text and decide which answer (A, B, C or D) best fits each gap. There is an example at the beginning (0).',
               f'<div class="wfp"><h3>{e(m["title"])}</h3>{t}</div><div class="note"><b>Example (0):</b> ' + ' · '.join(f'{"ABCD"[j]} {"<b class=kk>" + x + "</b>" if j == a else x}' for j, x in enumerate(o)) + '</div>')
    body += sec('Questions', 'Choose A, B, C or D', '✅ Look at the words before and after the gap: preposition, collocation, phrasal verb.', '<div id="qa"></div><div id="fa"></div>')
    return page(b, n, m['name'], e(m['sub']), body, flow_mcq('qa', 'fa', qs), m['boo'])


def m_sp12(b, n, m):
    ans = lambda t: f'<button class="btn ghost sbt ctl" type="button" data-show>👀 Sample answer</button><div class="mod" hidden>{e(t)}</div>'
    tm = lambda s: f'<button class="btn sbt ctl" type="button" data-sec="{s}">⏱ {s // 60}:{s % 60:02d} Start</button><span class="clk"></span>'
    body = '<section class="card"><h2><span class="tag">Formula</span> Compare two photographs</h2>' + table(['Step', 'Useful language'], m['phr']) + '</section>'
    body += sec('Part 1', 'Interview · 2 minutes', '🎙️ Give a full answer: answer + reason + detail (why, when, how).',
                ''.join(f'<div class="spq"><p><b>{i+1}.</b> {e(q)}</p>{ans(a)}</div>' for i, (q, a) in enumerate(m['p1'])))
    body += sec('Part 2', 'Long turn · 1 minute', m['task'], '<div class="phs">' + ''.join(f'<img src="img/{f}" alt="{e(a)}">' for f, a in m['photos']) + f'</div>{tm(60)}<br>{ans(m["model"])}')
    body += sec('Part 2', 'Follow-up question · 30 seconds', e(m['follow']), f'{tm(30)}<br>{ans(m["model2"])}')
    script = ("document.querySelectorAll('[data-show]').forEach(x=>x.onclick=()=>{const m=x.nextElementSibling;m.hidden=!m.hidden;x.textContent=m.hidden?'👀 Sample answer':'🙈 Hide the answer'});\n"
              "document.querySelectorAll('[data-sec]').forEach(x=>{let t=0;const c=x.nextElementSibling,l=x.textContent;const f=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');"
              "x.onclick=()=>{if(t){clearInterval(t);t=0;x.textContent=l;c.textContent='';return}let n=+x.dataset.sec;x.textContent='⏹ Stop';c.textContent=f(n);"
              "t=setInterval(()=>{n--;c.textContent=n>0?f(n):'Time is up!';if(n<=0){clearInterval(t);t=0;x.textContent=l}},1000)}});\n")
    return page(b, n, m['name'], e(m['sub']), body, script, m['boo'])


def m_l3(b, n, m):
    body = sec('Part 3', e(m['title']), '🎧 ' + e(m['about']) + ' You will hear the recording twice.',
               '<div class="ctrl" style="margin:12px 0"><audio class="fullaudio" controls preload="none" src="audio/full.mp3"></audio></div>'
               '<div class="wfp ol8">' + ''.join(f'<p><b class="kk">{"ABCDEFGH"[i]}</b><span>{e(o)}</span></p>' for i, o in enumerate(m['opts'])) + '</div>')
    body += sec('Answers', 'Write one letter (A–H) for each speaker', '✍️ Type the letter only.',
                en(PC.gaps_block('gb', [(f'Speaker {i+1}: [[{k}]]', x) for i, (k, x) in enumerate(m['key'])])) + '<div id="fb"></div>')
    scr = ''.join(f'<div class="spq"><p><b>Speaker {i+1}</b></p><audio class="ctl" controls preload="none" src="audio/s{i+1}.mp3"></audio><div class="mod">{e(s[-1][1])}</div></div>' for i, s in enumerate(m['segs']))
    body += '<div id="scr" hidden>' + sec('Script', 'Listen again and read', '👀 Find the words that give you each answer.', scr) + '</div>'
    script = en(PC.gap_script('gb', 'fb')) + ("\n{const g=document.getElementById('gb'),o=new MutationObserver(()=>{if([...g.querySelectorAll('.fb')].some(x=>!x.hidden)){document.getElementById('scr').hidden=false;o.disconnect()}});"
              "o.observe(g,{subtree:true,childList:true,attributes:true})}\n")
    return page(b, n, m['name'], e(m['sub']), body, script, m['boo'])


LISTENS = ('l3',)
KIND = {'gram': m_gram, 'p1': m_p1, 'l3': m_l3, 'sp12': m_sp12}


def more_check(b):
    bad = []
    for m in more_a.MORE.get(tuple(b['days']), []):
        t = m['name']
        if m['kind'] == 'gram':
            if len(m['rows']) < 2 or not m['patterns']: bad.append(f'{t}: thiếu bảng công thức')
            pos = [q[2] for q in m['mcq']]
            if max(pos.count(x) for x in set(pos)) > len(pos) / 2: bad.append(f'{t}: đáp án A dồn một vị trí')
            for i, q in enumerate(m['mcq']):
                if '___' not in q[0] or len(set(q[1])) != 3 or not 0 <= q[2] < 3 or not q[3]: bad.append(f'{t} A{i+1}: sai cấu trúc')
            for i, x in enumerate(m['gap'] + [f[1:] for f in m['fix']]):
                if x[0].count('[[') != 1 or not x[1]: bad.append(f'{t} B/C{i+1}: cần đúng 1 chỗ trống')
        if m['kind'] == 'p1':
            if len(m['q']) != 8 or [int(x) for x in re.findall(r'\{(\d)\}', ' '.join(m['text']))] != list(range(1, 9)): bad.append(f'{t}: cần đủ 8 chỗ trống')
            pos = [q[1] for q in m['q']]
            if any(len(set(q[0])) != 4 for q in m['q']) or max(pos.count(x) for x in range(4)) > 3: bad.append(f'{t}: lựa chọn chưa ổn')
        if m['kind'] == 'l3':
            ks = [k for k, _ in m['key']]
            if len(m['opts']) != 8 or len(m['segs']) != 5 or len(set(ks)) != 5 or not set(ks) <= set('ABCDEFGH'): bad.append(f'{t}: cần 5 người nói, 8 lựa chọn, đáp án không trùng')
    return bad


def hub_more(b):
    M = [(N + 1 + i, m) for i, m in enumerate(more_a.MORE.get(tuple(b['days']), []))]; out = ''
    for d in b['days']:
        R = [(n, m) for n, m in M if m['day'] == d]
        if R: out += f'<h2 class="ws-h">Day {d} · {more_a.LESSON[d]}</h2>\n' + ''.join(f'<a class="ws-row" href="bai-{n}/"><b>{n}</b><img src="../theme/boo/{m["boo"]}.png" alt=""><span>{"Grammar – " if m["kind"] == "gram" else ""}{e(m["name"])}<small>{e(m["small"])}</small></span><i>›</i></a>\n' for n, m in R)
    return out


# ---------------------------------------------------------------- hub
# dòng chữ nhỏ dưới tên bài viết tiếng Anh: lesson plan FCE (tiếng Anh) chép nguyên dòng này vào cột Worksheets
# nút Start dùng href="./bai-1/": lesson plan (kids/_src/lpweb_extra.py read_day) lấy mọi link href="bai-N/" làm tên bài và chỉ biết bỏ nút có chữ "Bắt đầu"
def hub(b):
    C = cards(b); nw = sum(c['p'] != 'phrasal verb' for c in C); npv = len(C) - nw
    p, w, k, L = b['pv'], b['wf'], b['kwt'], b['listen']
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{LV} · {dl(b)} · {e(b["title"])} · PEEKABOO</title>
<link rel="icon" href="assets/logo-icon.png">
{FONT}
<link rel="stylesheet" href="../theme/ws.css?v=1">
</head>
<body class="ws">
<header class="ws-top"><div class="ws-in">
<div class="ws-bar"><a class="ws-logo" href="../"><img src="../assets/home/logo.png" alt="Peekaboo English Center"></a></div>
<div class="ws-hero"><div class="ws-txt"><span class="ws-pill">{LV} · {dl(b).upper()}</span><h1>{e(b["title"])}</h1><p>{e(b["pages"])}</p></div><img class="ws-boo" src="../theme/boo/fce.png" alt=""></div>
</div></header>
<main class="ws-in ws-main">
<div class="ws-acts"><a class="ws-btn" href="./bai-1/">▶ Start</a></div>
<p class="ws-note">{e(b["sub"])} · listening</p>
<h2 class="ws-h">Vocabulary</h2>
<a class="ws-row" href="bai-1/"><b>1</b><img src="../theme/boo/{BOO[1]}.png" alt=""><span>Flashcards<small>{nw} words · {npv} phrasal verbs · word formation</small></span><i>›</i></a>
<a class="ws-row" href="bai-2/"><b>2</b><img src="../theme/boo/{BOO[2]}.png" alt=""><span>Matching<small>{nw} words · English definitions</small></span><i>›</i></a>
<h2 class="ws-h">Phrasal verbs</h2>
<a class="ws-row" href="bai-3/"><b>3</b><img src="../theme/boo/{BOO[3]}.png" alt=""><span>Phrasal verbs<small>{len(p["mcq"])} multiple-choice · {len(p["gap"])} gap-fill</small></span><i>›</i></a>
<h2 class="ws-h">Exam practice</h2>
<a class="ws-row" href="bai-4/"><b>4</b><img src="../theme/boo/{BOO[4]}.png" alt=""><span>{e(w["short"])}<small>{len(w["mcq"])} multiple-choice · 1 text with {len(w["ex"])} gaps</small></span><i>›</i></a>
<a class="ws-row" href="bai-5/"><b>5</b><img src="../theme/boo/{BOO[5]}.png" alt=""><span>{e(k["short"])}<small>{len(k["mcq"])} multiple-choice · {len(k["items"])} transformations</small></span><i>›</i></a>
<h2 class="ws-h">Listening</h2>
<a class="ws-row" href="bai-6/"><b>6</b><img src="../theme/boo/{BOO[6]}.png" alt=""><span>Listening<small>{e(L["kind"])} · {len(L["mcq"])} multiple-choice · {ngaps(L)} gaps</small></span><i>›</i></a>
{hub_more(b)}<p class="ws-foot">PEEKABOO ENGLISH CENTER · {FOOT}</p>
</main>
<script src="../lookup/lookup.js" defer></script>
</body>
</html>
'''


# ---------------------------------------------------------------- tự kiểm nội dung
def nwords(s):
    """số từ theo luật Part 4: dạng rút gọn tính 2 từ"""
    return sum(2 if re.search(r"[’']", t) else 1 for t in s.split())


IRR = {'found': 'find', 'got': 'get', 'met': 'meet', 'took': 'take', 'taken': 'take', 'went': 'go', 'gone': 'go', 'made': 'make', 'stood': 'stand',
       'came': 'come', 'gave': 'give', 'given': 'give', 'broke': 'break', 'broken': 'break', 'ran': 'run', 'brought': 'bring', 'fell': 'fall',
       'fallen': 'fall', 'held': 'hold', 'kept': 'keep', 'grew': 'grow', 'grown': 'grow', 'built': 'build', 'spoke': 'speak', 'spoken': 'speak', 'told': 'tell', 'hung': 'hang', 'dealt': 'deal', 'threw': 'throw', 'thrown': 'throw',
       'am': 'be', 'is': 'be', 'are': 'be', 'was': 'be', 'were': 'be', 'been': 'be', 'knocked': 'knock', 'ate': 'eat', 'eaten': 'eat'}


def same(ans, pv):
    """'carried out' là một dạng của 'carry out'; 'talked me into' là một dạng của 'talk sb into'"""
    v = pv.split(); k = v[0]
    forms = {k, k + 's', k + 'es', k + 'ed', k + 'd', k + 'ing', k[:-1] + 'ing', k[:-1] + 'ied', k[:-1] + 'ies', k + k[-1] + 'ed', k + k[-1] + 'ing'}
    t = ans.lower().split()
    if IRR.get(t[0], t[0]) not in forms: return False
    rest = r'(?:(?:it|them|him|her|me|us|you) )?' + ''.join(r'(?:\S+ ){0,3}' if x in ('sb', 'sth') else re.escape(x) + ' ' for x in v[1:])   # tân ngữ là đại từ đứng giữa
    return re.fullmatch(rest, ' '.join(t[1:]) + ' ') is not None


def answers(text): return [a for m in re.findall(r'\[\[([^\]]+)\]\]', text) for a in m.split('|')]


def on_cards(a, W, P):
    """'participated' là một dạng của từ 'participate' trên thẻ, 'told me off' là một dạng của 'tell sb off'"""
    a = a.lower()
    if any(same(a, v) for v in P): return True
    return any(a in (w, w + 's') or (' ' not in w and ' ' not in a and a.startswith(w[:max(4, len(w) - 1)])) for w in (x.lower() for x in W))


def check(b):
    bad = []
    C = cards(b); W = [c['w'] for c in C if c['p'] != 'phrasal verb']
    bad += [f'Matching: thiếu định nghĩa "{w}"' for w in W if w not in b['defs']]
    bad += [f'Matching: thừa định nghĩa "{w}"' for w in b['defs'] if w not in W]
    for n, grp in rounds(b):
        ds = [b['defs'][c['w']] for c in grp if c['w'] in b['defs']]
        if len(set(ds)) != len(ds): bad.append(f'Matching: Day {n} có 2 định nghĩa giống nhau')
    p = b['pv']; P = pvs(b); seen = set()
    for i, q in enumerate(p['mcq']):
        if len(q) < 5 or q[4] not in P: bad.append(f'Phrasal verbs A{i+1}: chưa ghi phrasal verb của câu (phần tử thứ 5)'); continue
        if not (same(q[1][q[2]], q[4]) or q[4].endswith(' ' + q[1][q[2]])): bad.append(f'Phrasal verbs A{i+1}: đáp án khác "{q[4]}"')
        seen.add(q[4])
    for i, (s, _) in enumerate(p['gap']):
        hit = [v for v in p['box'] if any(same(a, v) for a in answers(s))]
        if len(hit) != 1: bad.append(f'Phrasal verbs B{i+1}: đáp án không khớp đúng 1 cụm trong khung')
        seen.update(hit)
    bad += [f'Phrasal verbs B: "{v}" trong khung không phải phrasal verb của 2 buổi' for v in p['box'] if v not in P]
    bad += [f'Phrasal verbs: chưa có câu nào cho "{v}"' for v in P if v not in seen]
    for name, qs in (('Phrasal verbs A', p['mcq']), ('Word formation A', b['wf']['mcq']), ('Part 4 A', b['kwt']['mcq'])):
        for i, q in enumerate(qs):
            if not 0 <= q[2] < len(q[1]) or len(set(q[1])) != len(q[1]) or '___' not in q[0]: bad.append(f'{name}{i+1}: sai cấu trúc câu hỏi')
        pos = [q[2] for q in qs]
        if max(pos.count(x) for x in set(pos)) > len(qs) / 2 + 1: bad.append(f'{name}: đáp án đúng dồn về một vị trí')
    w = b['wf']
    gaps = re.findall(r'\[\[([^\]]+)\]\]\{([A-Z]+)\}', w['text'])
    if len(gaps) != len(w['ex']) or len(gaps) != len(re.findall(r'\[\[', w['text'])): bad.append('Word formation B: số chỗ trống khác số lời giải thích')
    # họ từ trên thẻ của các buổi từ đầu khoá đến hết cụm này (ôn cuốn chiếu được dùng lại họ từ của buổi trước)
    FAM = [{c['w'].lower()} | {x[0].lower() for x in c['wf']} for n in D.DAYS if n <= max(b['days']) for c in D.cards(n)]
    forms = lambda a: {a, a[:-1] if a[-1] in 'sd' else a, a[:-2] if a.endswith('ed') else a}   # số nhiều, quá khứ của một từ trong họ
    for ans, st in gaps:
        a = ans.split('|')[0].lower()
        k = st.lower(); root = k[:max(3, len(k) - 1)]   # LIKE ~ liking, PASS ~ passenger
        if not any(forms(a) & F and any(t == k or t.startswith(root) for m in F for t in m.split()) for F in FAM): bad.append(f'Word formation B: "{ans}" ({st}) không thuộc họ từ trên thẻ')
    for i, q in enumerate(w['mcq']):
        if not any(forms(q[1][q[2]].lower()) & F for F in FAM): bad.append(f'Word formation A{i+1}: "{q[1][q[2]]}" không thuộc họ từ trên thẻ')
    for i, (a, key, s, ex) in enumerate(b['kwt']['items']):
        for ans in answers(s):
            n = nwords(ans)
            if not 2 <= n <= 5: bad.append(f'Part 4 B{i+1}: "{ans}" có {n} từ')
            if not re.search(rf'\b{key.lower()}\b', ans.lower()): bad.append(f'Part 4 B{i+1}: "{ans}" thiếu từ khoá {key}')
    for i, q in enumerate(b['kwt']['mcq']):
        key = re.search(r'<b class="kk">([A-Z’]+)</b>', q[0]); ans = q[1][q[2]]
        if not key: bad.append(f'Part 4 A{i+1}: thiếu từ khoá'); continue
        if not 2 <= nwords(ans) <= 5 or not re.search(rf'\b{key[1].lower()}\b', ans.lower()): bad.append(f'Part 4 A{i+1}: đáp án sai luật')
    L = b['listen']
    for i, q in enumerate(L['mcq']):
        if len(q[1]) != 3 or not 0 <= q[2] < 3 or len(set(q[1])) != 3 or not q[3]: bad.append(f'Listening A{i+1}: sai cấu trúc câu hỏi')
    pos = [q[2] for q in L['mcq']]
    if len(L['mcq']) != 4 or max(pos.count(x) for x in set(pos)) > 2: bad.append('Listening A: cần 4 câu, đáp án đúng không dồn về một vị trí')
    bad += [f'Listening: vai "{who}" chưa có giọng' for s in L['segs'] for who, _ in s if VOICE.get(L['voices'].get(who)) is None]
    for si, s in enumerate(L['segs']):
        g = [m.split('|')[0] for _, t in s for m in re.findall(r'\[\[([^\]]+)\]\]', t)]
        if not 3 <= len(g) <= 5: bad.append(f'Listening B đoạn {si+1}: có {len(g)} chỗ trống')
        bad += [f'Listening B đoạn {si+1}: "{a}" không phải từ hay phrasal verb trên thẻ của cụm' for a in g if not on_cards(a, W, P)]
    if not 10 <= ngaps(L) <= 14: bad.append(f'Listening B: có {ngaps(L)} chỗ trống')
    nw = sum(len(spoken(t).split()) for s in L['segs'] for _, t in s)
    if not 140 <= nw <= 230: bad.append(f'Listening: lời thoại dài {nw} từ')
    return bad


def build(b, audio=False):
    b['listen'] = listen_a.LISTEN[b['days']]
    bad = check(b) + more_check(b)
    if bad: raise SystemExit(f'{slug(b)}: ' + '; '.join(bad))
    out = os.path.join(ROOT, slug(b))
    os.makedirs(os.path.join(out, 'assets'), exist_ok=True)
    for a in PC.ASSETS:
        if a in ENGINE_EN: open(os.path.join(out, 'assets', a), 'w', encoding='utf-8').write(engine_en(a))
        else: shutil.copy(os.path.join(PC.SRC_ASSETS, a), os.path.join(out, 'assets', a))
    open(os.path.join(out, 'index.html'), 'w', encoding='utf-8').write(no_vi(slug(b), hub(b)))
    for n, fn in enumerate([bai1, bai2, bai3, bai4, bai5, bai6], 1):
        d = os.path.join(out, f'bai-{n}'); os.makedirs(d, exist_ok=True)
        open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(fn(b) if n == 1 else no_vi(f'{slug(b)}/bai-{n}', fn(b)))
    for n, m in enumerate(more_a.MORE.get(tuple(b['days']), []), N + 1):
        d = os.path.join(out, f'bai-{n}'); os.makedirs(d, exist_ok=True)
        open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(no_vi(f'{slug(b)}/bai-{n}', KIND[m['kind']](b, n, m)))
    sigs = json.load(open(SIGS)) if os.path.exists(SIGS) else {}
    for n, m in enumerate(more_a.MORE.get(tuple(b['days']), []), N + 1):      # audio của các bài nghe thêm
        if m['kind'] not in LISTENS: continue
        x, k = {'listen': m}, f'{slug(b)}/bai-{n}'; ad = os.path.join(out, f'bai-{n}', 'audio')
        if sigs.get(k) != audio_sig(x) or not all(os.path.exists(os.path.join(ad, f)) for f in audio_files(x)):
            build_audio(x, ad); sigs[k] = audio_sig(x)
            json.dump(sigs, open(SIGS, 'w'), indent=1, sort_keys=True); open(SIGS, 'a').write('\n')
    adir = os.path.join(out, 'bai-6', 'audio')
    if audio:
        build_audio(b, adir); sigs[slug(b)] = audio_sig(b)
        json.dump(sigs, open(SIGS, 'w'), indent=1, sort_keys=True); open(SIGS, 'a').write('\n')
    if sigs.get(slug(b)) != audio_sig(b) or not all(os.path.exists(os.path.join(adir, f)) for f in audio_files(b)):
        raise SystemExit(f'{slug(b)}: lời thoại hoặc giọng bài 6 đã đổi so với audio đang có. Chạy lại với --audio')
    for n in b['days']:      # trang riêng từng Day (chỉ có Flashcards) đã gộp vào cụm này
        old = os.path.join(ROOT, f'fce-a-day{n}')
        if len(b['days']) > 1 and n not in (1, 2) and os.path.isdir(old): shutil.rmtree(old)   # Day 1, Day 2: trang riêng do unit1.py dựng
    print('built', slug(b), f'· {len(cards(b))} thẻ · {sum(len(g) for _, g in rounds(b))} từ Matching · {len(b["pv"]["mcq"]) + len(b["pv"]["gap"])} câu phrasal verbs · '
          f'{len(b["wf"]["mcq"]) + len(b["wf"]["ex"])} câu word formation · {len(b["kwt"]["mcq"]) + len(b["kwt"]["items"])} câu Part 4 · Listening {len(b["listen"]["mcq"])} câu + {ngaps(b["listen"])} chỗ trống')


if __name__ == '__main__':
    only = sys.argv[sys.argv.index('--only') + 1] if '--only' in sys.argv else None
    for b in ws_a.BLOCKS:
        if only and only != '-'.join(str(d) for d in b['days']): continue
        build(b, '--audio' in sys.argv)
