"""IELTS 4.0–5.5 (Complete IELTS 4–5): bài online trên lớp và bài về nhà cho từng buổi, theo khung Cambridge (petcompact).
Mỗi buổi có hai thư mục: ielts-45-day<N>/ (trên lớp) và ielts-45-day<N>-ve-nha/ (giao bài).
Dùng: python3 tools/ielts45/build.py [--audio] [--pdf] [--only N]
Dữ liệu: mỗi Unit một file data_u<số>.py (UNIT = (số, tên), DAYS). Khung chung: tools/petcompact/build.py, theme/ws.css; phần riêng: i45.css, i45.js."""
import os, sys, json, html, re, math, shutil, subprocess, asyncio, random

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)
import importlib.util
_s = importlib.util.spec_from_file_location('petcompact_build', os.path.join(ROOT, 'tools', 'petcompact', 'build.py'))
PC = importlib.util.module_from_spec(_s); _s.loader.exec_module(PC)
import glob, importlib
UNITS = [importlib.import_module(os.path.basename(f)[:-3]) for f in sorted(glob.glob(os.path.join(HERE, "data_u*.py")), key=lambda f: int(re.search(r"\d+", os.path.basename(f))[0]))]
DAYS = [dict(d, unit=u.UNIT) for u in UNITS for d in u.DAYS]

e, J = html.escape, lambda x: json.dumps(x, ensure_ascii=False).replace('</', '<\\/')
strip = lambda s: re.sub(r'<[^>]+>', '', s)
bold = lambda s: re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
folder = lambda d, part: f'ielts-45-day{d["day"]}' + ('' if part == 'cls' else '-ve-nha')

# ------------------------------------------------------------ biểu đồ (SVG, số ghi thẳng lên hình)
HUE = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac']

def chart(c):
    D = c['data']; alt = c['title'] + ': ' + ', '.join(f'{n} {v}%' for n, v, _ in D)
    if c['kind'] == 'pie':
        C, R, a, seg, leg = 160, 152, -90.0, '', ''
        for (n, v, ic), h in zip(D, HUE):
            b = a + v * 3.6; m = math.radians((a + b) / 2)
            p = [C + R * f(math.radians(t)) for t in (a, b) for f in (math.cos, math.sin)]
            tx, ty = C + R * .66 * math.cos(m), C + R * .66 * math.sin(m)
            seg += (f'<g class="mk"><title>{e(n)}: {v}%</title><path d="M{C} {C}L{p[0]:.1f} {p[1]:.1f}A{R} {R} 0 {int(v > 50)} 1 {p[2]:.1f} {p[3]:.1f}Z" fill="{h}" stroke="#fff" stroke-width="3"/>'
                    f'<rect x="{tx-27:.1f}" y="{ty-15:.1f}" width="54" height="29" rx="14.5" fill="#fff"/><text x="{tx:.1f}" y="{ty+6:.1f}" text-anchor="middle" font-size="18">{v}%</text></g>')
            leg += f'<li><i style="background:{h}"></i>{ic} {e(n)}</li>'; a = b
        body = f'<div class="pie"><svg viewBox="0 0 320 320" role="img" aria-label="{e(alt)}">{seg}</svg><ul>{leg}</ul></div>'
    else:
        mx = max(v for _, v, _ in D)
        body = f'<div class="bars" role="img" aria-label="{e(alt)}">' + ''.join(f'<span>{ic} {e(n)}</span><div title="{e(n)}: {v}%"><i style="width:{v/mx*86:.1f}%"></i><b>{v}%</b></div>' for n, v, ic in D) + '</div>'
    return f'<div class="cht"><h3>{e(c["title"])}</h3>{body}</div>'

# ------------------------------------------------------------ các khối trong một trang
def card(tag, title, body, cls=''):
    t = f'<span class="tag">{e(tag)}</span> ' if tag else ''
    return f'<section class="card{cls}">' + (f'<h2>{t}{e(title)}</h2>' if title else '') + body + '</section>\n'

def mcqs(qs): return [{'q': q[0] or 'Which sentence is correct?', 'opts': q[1], 'a': q[2], 'ex': q[3]} for q in qs]
def rub(t): return f'<div class="rub"><p>{t}</p></div>'

def mcq_card(i, tag, title, qs, r='✅ Chọn một đáp án.'):
    return card(tag, title, rub(r) + f'<div class="qs" id="{i}"></div><div id="{i}f"></div>'), f'I45.mcq("{i}",{J(mcqs(qs))});\n'

def marked(t, mk):
    return f'<mark>{e(mk)}</mark>{e(t[len(mk):])}' if mk and t.startswith(mk) else e(t)

NAMES = {'A': 'Answer: trả lời thẳng', 'I': 'Describe IT: tả nơi đó, việc đó', 'M': 'Talk about ME: nói về bản thân', 'E': 'Extend: mở rộng thêm',
         'D': 'Direct answer: trả lời thẳng', 'Ex': 'Explanation: giải thích vì sao', 'Eg': 'Example: ví dụ cụ thể'}

def aime_rows(rows):
    out = ''
    for k, mk, t in rows:
        known = k in NAMES
        cue = f'<span class="mk0">{e(mk)}</span>' if mk and (known or mk != 'Trả lời thẳng') else ''
        out += (f'<div class="ai {k if known else "g0"}"><b>{e(k)}</b><div><small>{NAMES.get(k, "Trả lời thẳng gợi ý này")} {cue}</small>'
                f'<p hidden>{marked(t, mk.rstrip(" …"))}</p></div></div>')
    return out

def abar(src): return f'<div class="abar"><button class="btn ghost" type="button" data-show>👀 Xem câu mẫu</button><button class="btn" type="button" data-play="{src}">🔊 Nghe câu mẫu</button></div>'

def block(b, i, ctx):
    """trả về (html, js)"""
    k, tag, title = b['b'], b.get('tag', ''), b.get('title', '')
    if k == 'formula':
        n = b.get('no')
        cs = ''.join(f'<div class="fmc"><h4>{f"<b>{n+j}</b>" if n else ""}{e(t)}</h4><div class="f">{e(f)}</div><div class="e">{bold(x)}</div><div class="n">💡 {e(nt)}</div></div>' for j, (t, f, x, nt) in enumerate(b['items']))
        return card('Công thức', 'Học trong 3 phút', f'<div class="fml">{cs}</div>'), ''
    if k == 'mcq': return mcq_card(i, tag, title, b['qs'])
    if k == 'gap':
        q = ''.join(f'<div class="q"><div class="qt"><span class="qn">{j+1}</span><div>{PC.gap_html(s)}</div></div><div class="fb" hidden>{ex}</div></div>' for j, (s, ex) in enumerate(b['items']))
        return card(tag, title, rub('✍️ Viết từ đúng vào chỗ trống.') + f'<div class="qs" id="{i}">{q}</div><div id="{i}f"></div>'), f'I45.gaps("{i}");\n'
    if k == 'uj':
        q = ''.join(f'<div class="uj"><p><span class="qn">{j+1}</span>{e(h)}</p><div></div><div class="fb" hidden><span class="k">{e(s)}</span></div></div>' for j, (s, h) in enumerate(b['items']))
        return card(tag, title, rub('👆 Bấm các từ theo đúng thứ tự.') + f'<div id="{i}">{q}</div><div id="{i}f"></div>'), f'I45.uj("{i}",{J([s for s, _ in b["items"]])});\n'
    if k == 'cloze':
        n = [0]
        def slot(m): n[0] += 1; return f'<span class="slot" data-a="{e(m[1])}"><span class="gno">{n[0]}</span></span>'
        t = re.sub(r'\[\[(.+?)\]\]', slot, b['text'])
        return (card(tag, title, rub('👉 Bấm một từ, rồi bấm vào ô trống. Mỗi từ dùng một lần.') + f'<div class="wbank" id="{i}b"><span class="lbl">🧩 Word Bank</span></div><div class="psg cz" id="{i}">{t}</div><div id="{i}f"></div>'),
                f'I45.bank("{i}",{J(b["bank"])});\n')
    if k == 'chart': return card('', '', chart(b['chart'])), ''
    if k == 'text': return card('', '', b['html']), ''
    if k == 'write':
        chk = ''.join(f'<li><label><input type="checkbox"><span>{c}</span></label></li>' for c in b['check'])
        return (card(tag, title, f'<div class="psg">{b["task"]}</div><textarea class="wr" id="{i}" rows="{12 if b["min"] > 100 else 6}" spellcheck="false" placeholder="Viết bài của em ở đây…" aria-label="{e(title)}"></textarea>'
                     f'<div class="wbar"><i id="{i}p"></i></div><p class="wc" id="{i}c"></p><b>✅ Tự kiểm tra trước khi nộp</b><ul class="chkl">{chk}</ul>'
                     f'<button class="btn ghost hintbtn" type="button" id="{i}s">👀 Xem bài mẫu</button><div class="model" id="{i}m" hidden>{b["model"]}</div>'), f'I45.write("{i}",{b["min"]});\n')
    if k == 'aime':
        q = ''; p3 = b['items'][0][1][0][0] == 'D'
        for j, (t, rows) in enumerate(b['items']):
            f = f'audio/a{len(ctx["say"])+1}.mp3'; ctx['say'].append((f, ' '.join(r[2] for r in rows)))
            q += f'<div class="aq"><h3><span class="qn">{j+1}</span>{e(t)}</h3>{aime_rows(rows)}{abar(f)}</div>'
        return card('Nói', b.get('title', 'Em nói trước, xem câu mẫu sau'), rub('🎤 Nói theo ' + ('Direct answer, Explanation, Example' if p3 else 'A, I, M, E') + '. Bấm nút để xem và nghe câu mẫu.') + q), ''
    if k == 'cue':
        f = 'audio/cue.mp3'; ctx['say'].append((f, ' '.join(r[2] for r in b['rows'])))
        li = ''.join(f'<li>{e(p)}</li>' for p in b['points'])
        return card('Thẻ gợi ý', 'Part 2', f'<div class="cue"><h3>{e(b["title"])}</h3>You should say:<ul>{li}</ul><p>and explain {e(b["last"])}.</p></div>'
                    f'<div class="aq"><h3>💬 Dàn ý của em</h3>{aime_rows(b["rows"])}{abar(f)}</div>'), ''
    if k == 'timer':
        if b.get('mins'): bt, m = f'<button class="btn" type="button" data-s="{b["mins"]*60}">▶ Bắt đầu {b["mins"]} phút</button>', b['mins']
        else: bt, m = '<button class="btn gold" type="button" data-s="60">📝 Chuẩn bị 1 phút</button><button class="btn" type="button" data-s="120">🎤 Nói 2 phút</button>', 2
        return card('', '', f'<div class="tm" id="{i}"><output>0:00</output>{bt}<button class="btn ghost" type="button" data-x>⟲ Đặt lại</button></div>'), f'I45.timer("{i}",{m});\n'
    if k == 'upgrade':
        r = ''.join(f'<button type="button"><span>{e(a)}</span><i>➜</i><span class="b"><span>{x}</span></span></button>' for a, x in b['rows'])
        return card('Nâng band', 'Bấm để xem câu hay hơn', f'<div class="up">{r}</div>'), ''
    raise SystemExit('khối lạ: ' + k)

# ------------------------------------------------------------ các loại trang
def inputs(t, ans):
    """{1} -> nút số + ô điền"""
    def f(m):
        a = ans[int(m[1]) - 1]
        return (f'<span style="white-space:nowrap"><button class="no" type="button" data-q="{m[1]}" aria-label="Xem chỗ chứa đáp án câu {m[1]}">{m[1]}</button>'
                f'<input class="gap" data-a="{e("|".join(a))}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:{max(6, len(a[0])*.66+2.4):.1f}em" aria-label="Câu {m[1]}"></span>')
    def tfng(m):   # True / False / Not Given: bấm nút để chọn
        b = ''.join(f'<button type="button" data-v="{v}">{v}</button>' for v in ('TRUE', 'FALSE', 'NOT GIVEN'))
        return f'<div class="tf"><input class="gap" data-a="{e(ans[int(m[1]) - 1][0])}" type="text" readonly tabindex="-1" aria-label="Câu {m[1]}">{b}</div>'
    t = re.sub(r'\{(\d+):tf\}', tfng, t)
    t = re.sub(r'\{(\d+):no\}', r'<button class="no" type="button" data-q="\1" aria-label="Xem chỗ chứa đáp án câu \1">\1</button>', t)
    return re.sub(r'\{(\d+)\}', f, t)

def labels(t):
    """bảng xếp dọc trên điện thoại: mỗi ô mang tên cột"""
    h = [strip(x) for x in re.findall(r'<th>(.*?)</th>', t[:t.find('</thead>')])]
    if 'qt2' not in t: return t
    head, body = t.split('</thead>')
    def row(m):
        n = [0]
        def td(_): n[0] += 1; return f'<td data-l="{e(h[n[0]])}">'
        return re.sub(r'<td>', td, m[0])
    return head + '</thead>' + re.sub(r'<tr>.*?</tr>', row, body, flags=re.S)

def exs(x, i): return f'<div class="exs" id="{i}x" hidden>' + ''.join(f'<p><b>{j+1}. {e(a[0])}</b>: {t}</p>' for j, (a, t) in enumerate(zip(x['ans'], x['ex']))) + '</div>'
def post(x, i): return f'<div class="note" id="{i}t" hidden><b>💬 Sau khi làm xong:</b> {e(x["post"])}</div>'
def shows(*ids): return '{onStage:s=>{const f=s==="final";' + ''.join(f'document.getElementById("{i}").hidden=!f;' for i in ids)

def body_of(x, d, part, ctx):
    t = x['t']
    if t == 'flash':
        V = ctx['V'] = x['vocab']
        o = x.get('old', 0); ctx['meta'] = f'{len(V)} từ' + (f' · có {o} từ đã học' if 0 < o < len(V) else ' · ôn cả Unit' if o else '')
        h = PC.bai1('a', dict(vocab=V, days='1', vtopic='', read=[]))
        return re.search(r'<main class="wrap">\n(.*?)\n<nav', h, re.S)[1] + '\n', re.search(r"window\.print\(\)\);\n(.*?)\n</script>", h, re.S)[1] + '\n'
    if t == 'match':
        V = ctx['V']; h = PC.bai2('a', dict(vocab=V, days=str(d['day']), vtopic='', read=[]))
        ctx['meta'] = 'Nối từ với định nghĩa tiếng Anh'
        return re.search(r'<main class="wrap">\n(.*?)\n<nav', h, re.S)[1] + '\n', re.search(r"window\.print\(\)\);\n(.*?)\n</script>", h, re.S)[1] + '\n'
    if t == 'page':
        B = S = ''
        for n, b in enumerate(x['blocks']):
            h, s = block(b, f'k{n}', ctx); B += h; S += s
        return B, S
    pre = ''
    if x.get('pre'): pre, js = mcq_card('pre', 'Pre', 'Khởi động', x['pre'], '🔎 Làm nhanh 3 câu trước khi ' + ('đọc.' if t == 'read' else 'nghe.'))
    if t == 'read':
        tm = f'<div class="tm" id="tm" style="margin-bottom:10px"><output></output><button class="btn" type="button" data-s="{x["timer"]*60}">▶ Bắt đầu {x["timer"]} phút</button><button class="btn ghost" type="button" data-x>⟲ Đặt lại</button></div>' if x.get('timer') else ''
        if tm: js += f'I45.timer("tm",{x["timer"]});\n'
        B = pre + card('While', 'Đọc và điền', tm + f'<div class="sp" id="sp"><div class="spa" tabindex="0" aria-label="Bài đọc"><h3>{e(x["ptitle"])}</h3>{x["text"]}</div><div class="spg" role="separator" tabindex="0" aria-label="Kéo để đổi cỡ hai khung"><i></i></div>'
                       f'<div class="spb" tabindex="0" aria-label="Câu hỏi" id="r"><h3>{e(x["qtitle"])}</h3><p style="margin:0 0 8px">{e(x["rub"])}</p>{labels(inputs(x["qs"], x["ans"]))}{exs(x, "r")}{post(x, "r")}</div></div><div class="spbar" id="rf"></div>', ' wide')
        js += 'I45.gaps("r",' + shows('rx', 'rt') + 'document.getElementById("sp").classList.toggle("fin",f)}});\n'
        return B, js
    if t == 'listen':
        A = ''.join(f'<p><b>{e(w)}:</b> {e(s)}</p>' for w, s in x['audio'])
        for a in x['ans']:   # tô đáp án trong lời thoại (chỗ xuất hiện cuối cùng)
            A = max((re.sub(r'(?s)(.*)\b(' + re.escape(v) + r')\b', r'\1<mark>\2</mark>', A, count=1) for v in a[:2]), key=len) if any(re.search(r'\b' + re.escape(v) + r'\b', A) for v in a[:2]) else A
        B = pre + card('While', 'Nghe và điền', f'<div class="ctrl" style="margin:0 0 12px"><audio class="fullaudio" controls preload="none" src="audio/full.mp3"></audio></div><p style="margin:0 0 10px">{e(x["rub"])}</p><div id="r">{inputs(x["form"], x["ans"])}</div><div id="rf"></div>{exs(x, "r")}{post(x, "r")}')
        B += f'<section class="card ts fin2" id="ts" hidden><h2><span class="tag">Post</span> Lời thoại</h2>{A}</section>\n'
        js += 'I45.gaps("r",' + shows('rx', 'rt', 'ts') + '}});\n'
        return B, js
    if t == 'dict':
        h = PC.bai5('a', dict(days='1', read=[], dict=dict(title=x['title'], short='', segs=x['segs'])))
        ctx['meta'] = x['title'] + f' · {sum(l[1].count("[[") for s in x["segs"] for l in s)} chỗ trống'
        return re.search(r'<main class="wrap">\n(.*?)\n<nav', h, re.S)[1] + '\n', re.search(r"window\.print\(\)\);\n(.*?)\n</script>", h, re.S)[1] + '\n'

SAY = dict(flash='Bấm thẻ, nghe và đọc theo ba lần nhé!', match='Em vừa xem flashcards. Giờ thử nhớ nghĩa nào!', dict='Nghe lại từ của buổi hôm nay trong một đoạn nói ngắn.')
META = dict(flash=('Vocabulary', 'Flashcards', 'flash'), match=('Vocabulary', 'Matching', 'match'), dict=('Dictation', 'Dictation', 'listen'), read=('', '', 'read'), listen=('', '', 'listen'))

def info(x):
    g, t, boo = META.get(x['t'], ('', '', ''))
    return x.get('group', g), (x['title'] if x['t'] != 'dict' else t + ' – ' + x['title']) if x.get('title') else t, x.get('boo', boo)

HEAD = '''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t} · PEEKABOO</title>
<link rel="icon" href="{a}assets/logo-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:ital,wght@0,600;0,700;0,800;0,900;1,600&display=swap" rel="stylesheet">
'''

def page(d, part, n, x, items, body, js, sub):
    g, title, boo = info(x); N = len(items)
    crumb = f'IELTS 4.0–5.5 · Day {d["day"]}' + ('' if part == 'cls' else ' · Về nhà')
    dots = ''.join(f'<li class="{"c" if i == n else "d" if i < n else ""}"><a href="../bai-{i}/" title="{e(info(y)[1])}"{" aria-current=page" if i == n else ""}>{i}</a></li>' for i, y in enumerate(items, 1))
    prev = ('../', '← Danh sách bài') if n == 1 else (f'../bai-{n-1}/', f'← Bài {n-1}')
    nxt = ('../', '🎉 Xong rồi! Danh sách bài →') if n == N else (f'../bai-{n+1}/', f'Tiếp: {e(info(items[n])[1])} →')
    css = ''.join(f'<link rel="stylesheet" href="../assets/{c}?v=1">\n' for c in ('peek.css', 'day6.css', 'bank.css'))
    return HEAD.format(t=f'Bài {n} · {e(title)} · {crumb}', a='../') + css + f'''<link rel="stylesheet" href="../../theme/ws.css?v=1">
<link rel="stylesheet" href="../assets/i45.css?v=1">
<style>.prt{{border:0;border-radius:999px;padding:6px 14px;min-height:38px;font:800 14px Nunito,sans-serif;background:#ffd600;color:#33304a;cursor:pointer}}</style>
<script src="../assets/peek.js?v=1"></script>
<script src="../assets/day6.js?v=1"></script>
<script src="../assets/bank.js?v=1"></script>
<script src="../assets/i45.js?v=1"></script>
</head>
<body class="ws ws-ex">
<div class="zbar"><a class="home" href="../">🏠 {e(f"Day {d['day']}" + ("" if part == "cls" else " · Về nhà"))}</a><div class="zoom" aria-label="Phóng to thu nhỏ"><button id="zout" type="button" aria-label="Thu nhỏ">−</button><span id="zv">100%</span><button id="zin" type="button" aria-label="Phóng to">+</button><button id="zreset" type="button" aria-label="Về 100%" style="font-size:14px">↺</button></div><button class="prt" id="prt" type="button">🖨 In bài</button></div>
<div class="page">
<header class="ws-top ws-sm"><div class="ws-in"><div class="ws-hero"><div class="ws-txt"><span class="ws-pill">{e(crumb.upper())} · BÀI {n}</span><h1>{e(title)}</h1><p>{e(sub)}</p></div><img class="ws-boo" src="../../theme/boo/{boo}.png" alt=""></div></div></header>
<ol class="stp" aria-label="Các bài của buổi này">{dots}</ol>
<main class="wrap">
<div class="bub"><img src="../../theme/boo/chat.png" alt=""><p>{e(x.get("say", SAY.get(x["t"], "")))}</p></div>
{body}<nav class="nav"><a href="{prev[0]}">{prev[1]}</a><a href="{nxt[0]}">{nxt[1]}</a></nav>
<p style="text-align:center;color:#75694d;font-size:14px;margin-top:14px">PEEKABOO ENGLISH CENTER · anhngupeekaboo.com</p>
</main></div>
<script>
PK.zoom&&PK.zoom();
document.getElementById('prt').addEventListener('click',()=>window.print());
{js}</script>
<script src="../../lookup/lookup.js" defer></script>
</body>
</html>
'''

def hub(d, part, items, subs):
    dn = d['day']; home = part != 'cls'; name = folder(d, part)
    rows, last = '', None
    for n, x in enumerate(items, 1):
        g, t, boo = info(x)
        if g != last: rows += f'<h2 class="ws-h">{e(g)}</h2>\n'; last = g
        rows += f'<a class="ws-row" href="bai-{n}/"><b>{n}</b><img src="../theme/boo/{boo}.png" alt=""><span>{e(t)}<small>{e(subs[n-1])}{"" if home else f" · ⏱ {d["mins"][n-1]} phút"}</small></span><i>›</i></a>\n'
    a, b, c = d['path']
    path = f'<ol class="pth"><li><b>⏪ {"Trước Unit 1" if dn == 1 else f"Day {dn-1}"}</b>{e(a)}</li><li class="t"><b>⭐ Hôm nay</b>{e(b)}</li><li><b>⏩ {f"Day {dn+1}"}</b>{e(c)}</li></ol>'
    if home:
        ex = ''
        for m in range(0, len(d['extra']), 2):
            ex += f'<h2 class="ws-h">Luyện thêm · Ngày {m//2+1}</h2>\n'
            for k, t, u in d['extra'][m:m+2]:
                out = ' target="_blank" rel="noopener"' if u.startswith('http') else ''
                ex += f'<a class="ws-row" href="{e(u)}"{out}><b>{k}</b><img src="../theme/boo/{"listen" if k == "L" else "read"}.png" alt=""><span>{e(t)}<small>{"Listening" if k == "L" else "Reading"}</small></span><i>›</i></a>\n'
        rows += f'<h2 class="ws-h">Speaking và sách</h2>\n<div class="ws-row" style="cursor:default"><b>🎤</b><img src="../theme/boo/speak.png" alt=""><span>{e(d["app"])}<small>Thu âm và nộp trên app</small></span><i></i></div>\n<div class="ws-row" style="cursor:default"><b>✏️</b><img src="../theme/boo/write.png" alt=""><span>{e(d["book"])}<small>Làm vào sách, mang theo buổi sau</small></span><i></i></div>\n' + ex
    links = f'<a class="ws-btn ws-ghost" href="{name}.pdf" download>📄 Tải PDF</a>'
    sub = 'Làm xong từng bài rồi nộp cho cô nhé!' if home else d['pages']
    assert home or (len(d['mins']) == len(items) and sum(d['mins']) == 90), f'Day {dn}: thời gian các bài phải cộng đủ 90 phút'
    return HEAD.format(t=f'IELTS 4.0–5.5 · Day {dn}{" · Về nhà" if home else ""} · {e(d["title"])}', a='') + f'''<link rel="stylesheet" href="../theme/ws.css?v=1">
<link rel="stylesheet" href="assets/i45.css?v=1">
</head>
<body class="ws">
<header class="ws-top"><div class="ws-in">
<div class="ws-bar"><a class="ws-logo" href="../"><img src="../assets/home/logo.png" alt="Peekaboo English Center"></a></div>
<div class="ws-hero"><div class="ws-txt"><span class="ws-pill">IELTS 4.0–5.5 · UNIT {d["unit"][0]} · DAY {dn}{" · VỀ NHÀ" if home else ""}</span><h1>{e(d["en"] if not home else "Homework: " + d["en"])}</h1><p>{e(sub)}</p></div><img class="ws-boo" src="../theme/boo/{"cheer" if home else d["boo"]}.png" alt=""></div>
</div></header>
<main class="ws-in ws-main">
<div class="ws-acts"><a class="ws-btn" href="bai-1/">▶ Bắt đầu</a>{links}</div>
{path}
{rows}<p class="ws-foot">PEEKABOO ENGLISH CENTER · Unit {d["unit"][0]}: {e(d["unit"][1])}</p>
</main>
<script src="../lookup/lookup.js" defer></script>
</body>
</html>
'''

# ------------------------------------------------------------ audio
F, M = 'en-GB-SoniaNeural', 'en-GB-RyanNeural'
VOICE = {'Anna': F, 'Daniel': M, 'Ben': M, 'Lena': 'en-GB-LibbyNeural', 'Mai': 'en-GB-LibbyNeural', 'Tom': M, 'Mrs Green': F, 'Reporter': M, 'Rosa': F, 'Nam': 'en-GB-ThomasNeural', 'Lucy': 'en-GB-LibbyNeural', 'Lily': 'en-GB-LibbyNeural'}

def lines_audio(jobs, joins, out, name, lines, gap):
    tmp = os.path.join('/tmp/i45_tts', out.replace(ROOT + '/', '').replace('/', '_')); os.makedirs(tmp, exist_ok=True); ps = []
    for i, (w, t) in enumerate(lines):
        p = f'{tmp}/{name}_{i:02d}.mp3'; jobs.append((PC.clean_line(t), VOICE[w], p, '-10%')); ps.append(p)
    joins.append((ps, f'{out}/{name}.mp3', gap))

def concat(ps, dst, gap):
    sil = f'/tmp/i45_tts/sil{gap}.mp3'
    if not os.path.exists(sil): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', str(gap), '-b:a', '48k', sil], check=True)
    lst = '/tmp/i45_tts/list.txt'; open(lst, 'w').write(''.join((f"file '{sil}'\n" if k else '') + f"file '{p}'\n" for k, p in enumerate(ps)))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-ar', '24000', '-ac', '1', '-b:a', '48k', dst], check=True)

def build(d, part, jobs, joins):
    out = os.path.join(ROOT, folder(d, part)); shutil.rmtree(out, ignore_errors=True) if '--clean' in sys.argv else None
    os.makedirs(out + '/assets', exist_ok=True)
    for a in PC.ASSETS: shutil.copy(os.path.join(PC.SRC_ASSETS, a), out + '/assets/' + a)
    for a in ('i45.css', 'i45.js'): shutil.copy(os.path.join(HERE, a), out + '/assets/' + a)
    items, ctx, subs = d[part], {}, []
    for n, x in enumerate(items, 1):
        ctx['say'], ctx['meta'] = [], ''
        body, js = body_of(x, d, part, ctx); sub = x.get('sub') or ctx['meta']; subs.append(sub)
        p = f'{out}/bai-{n}'; os.makedirs(p, exist_ok=True)
        open(p + '/index.html', 'w', encoding='utf-8').write(page(d, part, n, x, items, body, js, sub))
        if x['t'] in ('flash', 'listen', 'dict') or ctx['say']: os.makedirs(p + '/audio', exist_ok=True)
        if x['t'] == 'flash':
            for i, v in enumerate(x['vocab'], 1): jobs += [(v[c], F, f'{p}/audio/{k}{i:02d}.mp3', '-10%') for k, c in (('w', 0), ('d', 2), ('e', 4))]
        jobs += [(t, F if k % 2 else M, f'{p}/{f}', '-10%') for k, (f, t) in enumerate(ctx['say'])]
        if x['t'] == 'listen': lines_audio(jobs, joins, p + '/audio', 'full', x['audio'], .6)
        if x['t'] == 'dict':
            for i, s in enumerate(x['segs'], 1): lines_audio(jobs, joins, p + '/audio', f's{i}', s, .6)
            joins.append(([f'{p}/audio/s{i}.mp3' for i in range(1, len(x['segs']) + 1)], p + '/audio/full.mp3', 1.5))
    open(out + '/index.html', 'w', encoding='utf-8').write(hub(d, part, items, subs))
    return folder(d, part)

if __name__ == '__main__':
    only = int(sys.argv[sys.argv.index('--only') + 1]) if '--only' in sys.argv else 0
    jobs, joins = [], []
    made = [build(d, p, jobs, joins) for d in DAYS if only in (0, d['day']) for p in ('cls', 'hw')]
    if '--audio' in sys.argv:
        os.makedirs('/tmp/i45_tts', exist_ok=True); asyncio.run(PC.tts_jobs(jobs))
        for j in joins: concat(*j)
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'flash', 'apply.py'), *made] + (['--emoji', '/tmp/emo/package/assets'] if os.path.isdir('/tmp/emo/package/assets') else []), check=True)
    print(len(made), 'thư mục,', len(jobs), 'câu audio')
    if '--pdf' in sys.argv:   # in từng trang bài (có logo chìm) rồi ghép; cần web chạy ở localhost:8123 (python3 -m http.server 8123)
        from pypdf import PdfWriter
        shutil.rmtree('/tmp/pdf45', ignore_errors=True)
        subprocess.run(['node', os.path.join(HERE, 'pdf.js'), '^(' + '|'.join(made) + ')$'], check=True)
        for n in made:
            w = PdfWriter(); k = 1
            while os.path.exists(f'/tmp/pdf45/{n}/bai-{k}.pdf'): w.append(f'/tmp/pdf45/{n}/bai-{k}.pdf'); k += 1
            w.compress_identical_objects(remove_identicals=True, remove_orphans=True); w.write(os.path.join(ROOT, n, n + '.pdf'))
