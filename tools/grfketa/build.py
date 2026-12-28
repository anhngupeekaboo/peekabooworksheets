"""GRF KET A: 6 bộ bài ôn sau Mock Test, giao sau khi lớp đã thi.
  Listening:          Day 7–8 (Mock Test 4), 17–18 (Mock Test 5), 27–28 (Mock Test 6)   → 5 bài, mỗi Part một bài
  Reading & Writing:  Day 9–10, 19–20, 29–30                                            → 7 bài, mỗi Part một bài
Mỗi bài: A Vocabulary (bảng từ có audio) · B Matching · C Dictation (Listening) hoặc làm lại đề có giải thích (Reading & Writing).
Từ vựng, tên bài, mẩu tin Part 1: tools/grfketa/data.py. Lời nghe, bài đọc, câu hỏi, giải thích: test.json của đề (để ngoài kho công khai).
Dùng:  python3 tools/grfketa/build.py [thư mục bank-src/ket]      (cần edge-tts, ffmpeg, pdfimages)
Audio đọc bằng giọng máy; file nào lời không đổi thì không đọc lại (tools/grfketa/audio.json).
Sau đó chạy: python3 kids/_src/lpweb_extra.py · python3 tools/search_index.py · python3 tools/game_words.py"""
import asyncio, hashlib, html, json, os, random, re, shutil, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..')); sys.path.insert(0, HERE)
import data
SRC = sys.argv[1] if len(sys.argv) > 1 else '/mnt/project-files/bank-src/ket'
ASSETS = os.path.join(ROOT, 'grf-ket-a-day12', 'assets')   # khung trang dùng chung với các Day khác của GRF KET A
SETS = [(4, 'L', '7-8', 8), (4, 'R', '9-10', 9), (5, 'L', '17-18', 18), (5, 'R', '19-20', 19), (6, 'L', '27-28', 28), (6, 'R', '29-30', 29)]   # đề, bài thi, Day, buổi thi
VOICE = {'N': 'en-US-GuyNeural', 'G': 'en-GB-MaisieNeural', 'B': 'en-US-AnaNeural', 'W': 'en-GB-SoniaNeural', 'M': 'en-GB-RyanNeural'}
POS = {'noun': 'noun', 'verb': 'verb', 'adj': 'adj', 'adv': 'adv', 'phrase': 'phrase', 'prep': 'prep'}
NUM = 'One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen Twenty'.split()
E = html.escape
MAN = os.path.join(HERE, 'audio.json'); DONE = json.load(open(MAN, encoding='utf-8')) if os.path.exists(MAN) else {}
JOBS = []   # (đường dẫn mp3 tính từ gốc kho, [(giọng, lời, nghỉ sau lời)])


# ---------- audio ----------
def say(t):
    """lời đưa cho máy đọc: bỏ dấu chỗ trống, giờ 8.15 đọc là 8:15, sb đọc là somebody"""
    t = re.sub(r'\[\[\d+:([^\]]+)\]\]', r'\1', t)
    t = re.sub(r'(?<![£$\d.])\b(\d{1,2})\.(\d\d)\b(?!\.\d)', r'\1:\2', t)
    t = re.sub(r'\bsb\b', 'somebody', t)
    return re.sub(r'\s*\(([^)]*)\)', r', \1', t) if re.fullmatch(r'[\w\' -]+ \([\w\' -]+\)', t) else t


def audio(path, lines):
    JOBS.append((path, [(v, say(t), p) for v, t, p in lines]))


async def speak():
    ca = os.path.expanduser('~/.ccr/ca-bundle.crt')
    import certifi
    if os.path.exists(ca): certifi.where = lambda: ca
    import edge_tts
    proxy = os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy'); sem = asyncio.Semaphore(8)
    sig = lambda L: hashlib.sha1(json.dumps([L, VOICE], ensure_ascii=False).encode()).hexdigest()[:16]
    todo = [(p, L) for p, L in JOBS if DONE.get(p) != sig(L) or not os.path.exists(os.path.join(ROOT, p))]
    print(len(JOBS), 'file audio,', len(todo), 'file cần đọc')

    async def one(v, t, f):
        async with sem:
            for k in range(6):
                try: await edge_tts.Communicate(t, VOICE[v], rate='-10%', proxy=proxy).save(f); return
                except Exception as e: err = e; await asyncio.sleep(2 * (k + 1))
            raise SystemExit(f'lỗi audio: {t} ({err})')

    async def job(p, L):
        out = os.path.join(ROOT, p); os.makedirs(os.path.dirname(out), exist_ok=True)
        with tempfile.TemporaryDirectory() as d:
            U = sorted({x[:2] for x in L}); await asyncio.gather(*(one(v, t, f'{d}/{i}.mp3') for i, (v, t) in enumerate(U)))
            inp = [z for v, t, _ in L for z in ('-i', f'{d}/{U.index((v, t))}.mp3')]
            trim = 'silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-50dB:start_silence=0.03,areverse'
            f = ''.join(f'[{i}:a]{trim},apad=pad_dur={x[2]}[a{i}];' for i, x in enumerate(L)) + ''.join(f'[a{i}]' for i in range(len(L))) + f'concat=n={len(L)}:v=0:a=1'
            await asyncio.to_thread(subprocess.run, ['ffmpeg', '-loglevel', 'error', '-y', *inp, '-filter_complex', f, '-ac', '1', '-ar', '24000', '-b:a', '48k', out], check=True)
        DONE[p] = sig(L)
    for i in range(0, len(todo), 40):
        await asyncio.gather(*(job(*j) for j in todo[i:i + 40]))
        json.dump(DONE, open(MAN, 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=True); print(' ', min(i + 40, len(todo)), '/', len(todo))


# ---------- khung trang ----------
HEAD = '''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · GRF KET A · Day {day} · PEEKABOO</title>
<link rel="icon" href="../assets/logo-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@600;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../assets/peek.css?v=1">
<link rel="stylesheet" href="../assets/day6.css?v=1">
<link rel="stylesheet" href="../assets/bank.css?v=1">
<style>.prt{{margin-left:8px;border:0;border-radius:999px;padding:6px 14px;font:800 14px Nunito,sans-serif;background:#ffd600;color:#33304a;cursor:pointer}}.pics{{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}}.pics figure{{margin:0;text-align:center}}.pics figcaption{{font-weight:800}}.pics img{{width:100%;border:2px solid #e6dcc4;border-radius:12px}}textarea.wr{{width:100%;min-height:170px;font:18px/1.7 Nunito,sans-serif;padding:12px;border:2px solid #a8e6d2;border-radius:14px;box-sizing:border-box}}.wc{{font-weight:800}}.model{{background:#f3fbf7;border-left:5px solid #17977a;border-radius:10px;padding:10px 14px;margin:10px 0}}
.story{{background:#fffdf3;border:2px solid #ffe68a;border-radius:14px;padding:10px 14px;margin:10px 0}}.story h4{{font-family:"Baloo 2";margin:6px 0 2px;color:#33479e}}.notice{{border:2px solid #e5d7b5;border-radius:10px;padding:8px 12px;background:#fffdf6;margin:4px 0 8px}}.cloze p{{line-height:2.1}}.fml{{display:inline-block;background:#eef4ff;border-radius:8px;padding:0 8px;font-weight:800;font-size:.92em;color:#33479e}}.tips{{background:#eef6ff;border-radius:12px;padding:8px 14px 8px 30px;margin:10px 0}}.tips li{{margin:3px 0}}.dseg .wbank{{position:static;margin:6px 0 8px;padding:8px 10px}}.dseg .ln.qn{{font-weight:800;color:#33479e}}.after{{background:#fff4e5;border:2px solid #ffc46b;border-radius:14px;padding:8px 14px;margin:0 0 14px;font-weight:800}}
@media print{{.prt{{display:none}}textarea.wr,.noprint,audio,.ctrl{{display:none!important}}.model{{display:none}}.pics img{{max-height:60mm;object-fit:contain}}}}</style>
<script src="../assets/peek.js?v=1"></script>
<script src="../assets/day6.js?v=1"></script>
<script src="../assets/bank.js?v=1"></script>
</head>
<body>
<div class="zbar"><a class="home" href="../">🏠 GRF KET A · Day {day}</a><div class="zoom" aria-label="Phóng to thu nhỏ"><button id="zout" type="button" aria-label="Thu nhỏ">−</button><span id="zv">100%</span><button id="zin" type="button" aria-label="Phóng to">+</button><button id="zreset" type="button" aria-label="Về 100%" style="font-size:14px">↺</button></div><button class="prt" id="prt" type="button">🖨 In bài / Tải PDF</button></div>
<div class="page">
<header class="top"><div class="hd"><div><span class="brand"><i>🐰</i>PEEKABOO · GRF KET A · DAY {day} · AFTER MOCK TEST {mock}</span><h1>{title}</h1><p class="sub">{sub}</p></div><div class="mascot" aria-hidden="true">{icon}</div></div></header>
<main class="wrap">
<p class="after">⚠️ Bài ôn lại đề {paper} của Mock Test {mock}: chỉ làm sau khi con đã thi trên lớp.</p>
'''
FOOT = '''<nav class="nav">{nav}</nav>
<p style="text-align:center;color:#9a8a6a;font-size:14px;margin-top:14px">PEEKABOO ENGLISH CENTER · anhngupeekaboo.com · A2 Key (KET)</p>
</main></div>
<script>
document.getElementById('prt').addEventListener('click',()=>window.print());
{js}
</script>
<script src="../../lookup/lookup.js" defer></script>
</body>
</html>
'''
J = lambda o: json.dumps(o, ensure_ascii=False).replace('</', '<\\/')


def vocab_cards(V, rnd):
    """A bảng từ vựng + B nối từ với định nghĩa → (html, js)"""
    order = V[:]; rnd.shuffle(order); bank = [v[0] for v in V]; rnd.shuffle(bank)
    if [v[0] for v in order] == bank: bank = bank[1:] + bank[:1]
    rows = ''.join(f'<div class="mrow"><span class="slot" data-a="{E(v[0])}"><span class="gno">{i}</span></span><div class="def">{E(v[2])}</div>'
                   f'<div class="fb" hidden style="grid-column:1/-1"><span class="k">{i}. {E(v[0])}</span> – {E(v[2])} (<i>{E(v[3])}</i>)</div></div>' for i, v in enumerate(order, 1))
    h = (f'<section class="card"><h2><span class="tag">A</span> Vocabulary – {len(V)} words</h2><div class="rub"><p>Listen and learn the words. <button class="btn ghost" type="button" id="playall">▶ Play all</button></p></div>'
         '<div class="tblwrap"><table class="tbl"><thead><tr><th class="n">#</th><th>Word</th><th>Loại từ</th><th>English definition</th><th>Nghĩa tiếng Việt</th><th>Câu ví dụ</th></tr></thead><tbody id="vt"></tbody></table></div></section>\n'
         f'<section class="card"><h2><span class="tag">B</span> Matching – {len(V)} words</h2><div class="rub"><p>Match the words with their meanings.</p></div>'
         f'<div class="wbank" id="wb0"><span class="lbl">🧩 Word Bank – {len(V)} từ</span></div><div class="mlist">{rows}</div><div id="fm0"></div></section>\n')
    js = (f"const V={J(V)};PK.vocabTable(document.getElementById('vt'),V,'audio/',document.getElementById('playall'));\n"
          f"{{const c=PK.wordBank(document.getElementById('wb0'),{J(bank)});PK.flow(document.getElementById('fm0'),[...document.querySelectorAll('.mrow .slot')].map(s=>c.slot(s,[s.dataset.a],s.parentElement.querySelector('.fb'))),{{unit:'từ'}});}}")
    return h, js


# ---------- Listening: dictation ----------
def segments(mock, p):
    """chia lời nghe thành các đoạn: Part 1, 4 mỗi câu hỏi một đoạn; Part 2, 3, 5 theo số câu của chỗ trống"""
    S = [x for x in p['script'] if not (x[0] == '' and re.match(r'(Part \d|Now listen again)', x[1]))]
    segs = []
    if p['code'] in ('L1', 'L4'):
        for s, t in S:
            m = s == '' and re.match(r'(%s)\. (.*)' % '|'.join(NUM), t)
            if m: segs.append([('', f'{NUM.index(m[1]) + 1}. {m[2]}', t)])
            else: segs[-1].append((s, t, t))
        return segs
    cur, top, wait = [('', p['intro'], p['intro'])], 0, []
    for s, t in S:
        if s == '': raise SystemExit(f'đề {mock} {p["code"]}: dòng người dẫn lạ: {t}')
        ns = [int(n) for n in re.findall(r'\[\[(\d+):', t)]
        if not ns: wait.append((s, t, t)); continue
        if top and min(ns) > top:   # sang câu mới: câu hỏi dẫn vào đi cùng đoạn mới, lời đáp ngắn ở lại đoạn cũ
            k = next((i for i, w in enumerate(wait) if w[1].rstrip().endswith('?')), len(wait))
            segs.append(cur + wait[:k]); cur = wait[k:]
        else: cur += wait
        wait = []; cur.append((s, t, t)); top = max(top, max(ns))
    segs.append(cur + wait)
    return segs


def listening(mock, p, folder, rnd):
    segs = segments(mock, p); gno = 0; out = ''; banks = {}; words = []
    for seg in segs: words.append([w for _, t, _ in seg for w in re.findall(r'\[\[\d+:([^\]]+)\]\]', t)])
    for k, seg in enumerate(segs, 1):
        own = words[k - 1]; other = [w for j, ws in enumerate(words) if j != k - 1 for w in ws if w.lower() not in {x.lower() for x in own}]
        bank = own + ([other[(k * 7) % len(other)]] if other else []); rnd.shuffle(bank); banks[k] = bank
        voices = {}; L = []; lines = ''
        for s, shown, t in seg:
            v = data.VOICE_FIX.get((mock, p['code'], s), data.VOICE_OF[s]); L.append((v, t, 0.9 if s == '' else 0.6))
            if s and voices.setdefault(v, s) != s: raise SystemExit(f'đề {mock} {p["code"]} đoạn {k}: {s} và {voices[v]} trùng giọng')

            def slot(m):
                nonlocal gno; gno += 1
                return f'<span class="slot" data-b="{k}" data-a="{E(m[1])}"><span class="gno">{gno}</span></span>'
            body = re.sub(r'\[\[\d+:([^\]]+)\]\]', slot, E(shown, quote=False))
            lines += f'<div class="ln qn">{body}</div>' if s == '' else f'<div class="ln"><span class=spk>{E(s)}:</span>{body}</div>'
        out += (f'<div class="dseg"><div class="pl"><span class="sn">🎧 Đoạn {k}</span><audio controls preload="none" src="audio/s{k}.mp3"></audio></div>'
                f'<div class="wbank" id="wb{k}"><span class="lbl">🧩 Word Bank</span></div>{lines}</div>')
        audio(f'{folder}/audio/s{k}.mp3', L)
    full = [x for seg in segs for x in [(data.VOICE_FIX.get((mock, p['code'], s), data.VOICE_OF[s]), t, 0.9 if s == '' else 0.6) for s, _, t in seg]]
    ends = [sum(len(s) for s in segs[:i + 1]) - 1 for i in range(len(segs) - 1)]
    audio(f'{folder}/audio/full.mp3', [(v, t, 4 if i in ends else pause) for i, (v, t, pause) in enumerate(full)])
    title = data.TITLE[mock][p['code']]
    h = (f'<section class="card"><h2><span class="tag">C</span> Dictation – {E(title)}</h2><div class="rub"><p>Listen and write the missing word. Mỗi đoạn có một Word Bank riêng (thừa 1 từ).</p></div>'
         '<div class="ctrl" style="margin:12px 0"><label>Cả bài:</label><audio class="fullaudio" controls preload="none" src="audio/full.mp3"></audio> '
         '<label for="rate">Tốc độ:</label><select id="rate"><option value="0.75">0.75×</option><option value="0.9">0.9×</option><option value="1" selected>1×</option></select></div>'
         f'{out}<div id="fm"></div></section>\n')
    js = (f"{{const W={J(banks)},B={{}};Object.keys(W).forEach(k=>B[k]=PK.wordBank(document.getElementById('wb'+k),W[k]));"
          "const it=[...document.querySelectorAll('.dseg .ln .slot')].map(s=>B[s.dataset.b].slot(s,s.dataset.a.split('|')));PK.flow(document.getElementById('fm'),it,{unit:'chỗ trống'});}\n"
          "const rs=document.getElementById('rate');const setR=()=>document.querySelectorAll('audio').forEach(a=>a.playbackRate=parseFloat(rs.value));rs.onchange=setR;\n"
          "document.querySelectorAll('audio').forEach(a=>{a.addEventListener('play',()=>{setR();PK.stopChain();document.querySelectorAll('audio').forEach(o=>{if(o!==a)o.pause()})})});")
    return h, js, f'Dictation {gno} chỗ trống', gno


# ---------- Reading & Writing: làm lại đề ----------
def paras(t): return ''.join(f'<p>{x}</p>' for x in t.split('\n') if x.strip())
def mcq_card(tag, title, rub, pre, items, start):
    h = f'<section class="card"><h2><span class="tag">C</span> {tag} – {E(title)}</h2><div class="rub"><p>{rub}</p></div>{pre}<div id="qa"></div><div id="fa" style="margin-top:14px"></div></section>\n'
    js = f"{{const it=PK.mcq(document.getElementById('qa'),{J(items)},{start});PK.flow(document.getElementById('fa'),it,{{unit:'câu'}});}}"
    return h, js, f'{len(items)} câu làm lại đề'


def write_card(tag, title, rub, pre, p):
    tips = '<ul class="tips">' + ''.join(f'<li>{x}</li>' for x in p['tips']) + '</ul>'
    models = ''.join(f'<p><b>Model answer {i}:</b><br>{E(m).replace(chr(10), "<br>")}</p>' for i, m in enumerate(p['models'], 1))
    h = (f'<section class="card"><h2><span class="tag">C</span> {tag} – {E(title)}</h2><div class="rub"><p><b>{E(rub)}</b></p></div>{pre}'
         f'<p><b>💡 Gợi ý:</b></p>{tips}<p>✅ Bài đạt: {E(p["crit"])}.</p>'
         f'<textarea class="wr" id="wr" placeholder="Write here… ({p["min"]}+ words)"></textarea>'
         '<p><b id="wc">0</b> words · <button class="btn" type="button" id="show">👀 Xem bài mẫu</button></p>'
         f'<div class="model" id="model" hidden>{models}</div></section>\n')
    js = "const ta=document.getElementById('wr');ta.addEventListener('input',()=>document.getElementById('wc').textContent=(ta.value.trim().match(/\\S+/g)||[]).length);document.getElementById('show').onclick=()=>{document.getElementById('model').hidden=false};"
    return h, js, f'Viết lại bài, có gợi ý và bài mẫu'


def reading(mock, p, folder):
    c = p['code']; title = data.TITLE[mock][c]; idx = lambda q: 'ABC'.index(q['answer'])
    if c == 'R1':
        N = data.NOTICE[mock]; assert len(N) == len(p['items']) == 6
        items = [{'q': f'<div class="notice">{N[i]}</div>' + (f'<div>{E(q["q"])}</div>' if q.get('q') else ''), 'opts': q['opts'], 'a': idx(q), 'ex': q['ex']} for i, q in enumerate(p['items'])]
        return mcq_card('Reading Part 1', title, E(p['rubric']), '', items, p['items'][0]['no'])
    if c == 'R2':
        pre = ''.join(f'<div class="story"><h4>{t["L"]} · {E(t["title"])}</h4>{paras(t["text"])}</div>' for t in p['texts'])
        names = [t['title'] for t in p['texts']]
        items = [{'q': E(q['q']), 'opts': names, 'a': idx(q), 'ex': q['ex']} for q in p['items']]
        return mcq_card('Reading Part 2', title, E(p['rubric']), f'<h3>{E(p["heading"])}</h3>{pre}', items, p['items'][0]['no'])
    if c == 'R3':
        items = [{'q': E(q['q']), 'opts': q['opts'], 'a': idx(q), 'ex': q['ex']} for q in p['items']]
        return mcq_card('Reading Part 3', title, E(p['rubric']), f'<div class="story"><h4>{E(p["heading"])}</h4>{paras(p["text"])}</div>', items, p['items'][0]['no'])
    if c == 'R4':
        text = re.sub(r'\{\{(\d+)\}\}', r'<b>(\1) _____</b>', p['text'])
        items = [{'q': f'Gap ({q["no"]})', 'opts': q['opts'], 'a': q['opts'].index(q['answer']), 'ex': q['ex']} for q in p['items']]
        return mcq_card('Reading Part 4', title, E(p['rubric']), f'<div class="story cloze"><h4>{E(p["heading"])}</h4>{paras(text)}</div>', items, p['items'][0]['no'])
    if c == 'R5':
        A = {q['no']: q for q in p['items']}

        def gap(m):
            n = int(m[1])
            if n == 0: return f'<b>(0) <u>{E(p["example"]["answer"])}</u></b>'
            return f'<b>({n})</b> <input class="gap" data-n="{n}" data-a="{E("|".join(A[n]["answer"]))}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:7em" aria-label="chỗ trống {n}">'
        text = ''.join(f'<p><b>{E(x)}</b></p>' if x.startswith('From:') else f'<p>{re.sub(r"\{\{(\d+)\}\}", gap, x)}</p>' for x in p['text'].split('\n') if x.strip())
        fbs = ''.join(f'<div class="fb" hidden id="x{q["no"]}"><span class="k">({q["no"]}) {E(q["answer"][0])}</span> – {q["ex"]}</div>' for q in p['items'])
        h = (f'<section class="card"><h2><span class="tag">C</span> Reading Part 5 – {E(title)}</h2><div class="rub"><p><b>{E(p["rubric"])}</b></p></div>'
             f'<div class="story cloze">{text}</div>{fbs}<div id="fa" style="margin-top:14px"></div></section>\n')
        js = "{const it=[...document.querySelectorAll('input.gap')].map(i=>PK.gapItem(i,{a:i.dataset.a.split('|'),ex:1},{hintOnRetry:true,fb:document.getElementById('x'+i.dataset.n)}));PK.flow(document.getElementById('fa'),it,{unit:'chỗ trống'});}"
        return h, js, f'{len(p["items"])} chỗ trống làm lại đề'
    if c == 'R6': return write_card('Writing Part 6', title, p['rubric'], f'<div class="story">{p["prompt"]}</div>', p)
    pics = ''.join(f'<figure><img src="img/w7-{i}.jpg" alt="Picture {i}" loading="lazy"><figcaption>{i}</figcaption></figure>' for i in (1, 2, 3))
    pdf = os.path.join(SRC, f'de-{mock:02d}', 'pdf', 'exam.pdf'); os.makedirs(os.path.join(ROOT, folder, 'img'), exist_ok=True)
    with tempfile.TemporaryDirectory() as d:   # 3 tranh của Part 7 nằm ở trang cuối của file đề
        last = int(re.search(r'Pages:\s*(\d+)', subprocess.run(['pdfinfo', pdf], capture_output=True, text=True, check=True).stdout)[1])
        subprocess.run(['pdfimages', '-j', '-f', str(last), '-l', str(last), pdf, d + '/p'], check=True)
        js_ = sorted(f for f in os.listdir(d) if f.endswith('.jpg')); assert len(js_) == 3, (mock, js_)
        for i, f in enumerate(js_, 1): shutil.copy(os.path.join(d, f), os.path.join(ROOT, folder, 'img', f'w7-{i}.jpg'))
    return write_card('Writing Part 7', title, p['rubric'], f'<div class="pics">{pics}</div>', p)


# ---------- dựng ----------
def main():
    for mock, paper, day, test_day in SETS:
        T = json.load(open(os.path.join(SRC, f'de-{mock:02d}', 'test.json'), encoding='utf-8'))
        P = [p for p in T['parts'] if (p['paper'] == 'Listening') == (paper == 'L')]; dn = day.replace('-', '–')
        name = 'Listening' if paper == 'L' else 'Reading & Writing'; out = os.path.join(ROOT, f'grf-ket-a-day{day}')
        keep = {}   # audio đã có: giữ lại, không đọc lại
        if os.path.isdir(out):
            for b in os.listdir(out):
                if os.path.isdir(f'{out}/{b}/audio'): keep[b] = tempfile.mkdtemp(); shutil.move(f'{out}/{b}/audio', keep[b] + '/audio')
            shutil.rmtree(out)
        os.makedirs(out); shutil.copytree(ASSETS, out + '/assets')
        links = ''
        for n, p in enumerate(P, 1):
            c = p['code']; rnd = random.Random(f'{mock}{c}'); folder = f'grf-ket-a-day{day}/bai-{n}'; os.makedirs(os.path.join(ROOT, folder))
            if f'bai-{n}' in keep: shutil.move(keep[f'bai-{n}'] + '/audio', os.path.join(ROOT, folder, 'audio'))
            tagv = f'{"Listening" if paper == "L" else "R&W"} Part {c[1]}'
            V = [[w, POS[pos], d, vi, ex, tagv] for w, pos, d, vi, ex in (l.split('|') for l in data.VOCAB[mock][c].split('\n'))]
            for i, v in enumerate(V, 1):
                for k, t in (('w', v[0]), ('d', v[2]), ('e', v[4])): audio(f'{folder}/audio/{k}{i:02d}.mp3', [('W', t, 0.15)])
            vh, vjs = vocab_cards(V, rnd)
            if paper == 'L': ch, cjs, note, _ = listening(mock, p, folder, rnd); icon = '🎧'
            else: ch, cjs, note = reading(mock, p, folder); icon = '✍️' if c in ('R6', 'R7') else '📖'
            part = f'{"Listening" if paper == "L" else "Writing" if c in ("R6", "R7") else "Reading"} Part {c[1]}'
            title = f'Bài {n} · {part} – {data.TITLE[mock][c]}'; sub = f'{len(V)} từ vựng · Matching · {note}'
            nav = (f'<a href="../bai-{n - 1}/">← Bài {n - 1}</a>' if n > 1 else '<a href="../">← Danh sách bài</a>') + (f'<a href="../bai-{n + 1}/">Bài {n + 1} →</a>' if n < len(P) else '<a href="../">Danh sách bài →</a>')
            h = HEAD.format(title=E(title), day=dn, mock=mock, sub=E(sub), icon=icon, paper=name) + vh + ch + FOOT.format(nav=nav, js=vjs + '\n' + cjs)
            open(os.path.join(ROOT, folder, 'index.html'), 'w', encoding='utf-8').write(h)
            links += f'<a href="bai-{n}/">{icon} {E(title)}<span>{E(sub)}</span></a>'
        hub = f'''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>GRF KET A · Day {dn} · Mock Test {mock} – {E(name)} (post-test) · PEEKABOO</title>
<link rel="icon" href="assets/logo-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@600;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/hub.css?v=1">
</head>
<body>
<main>
<div class="b"><a href="../">🐰 PEEKABOO ENGLISH CENTER</a> · GRF KET A · MOCK TEST {mock}</div>
<h1>Day {dn} · Mock Test {mock} – {E(name)} (post-test)</h1>
<p class="sub">⚠️ Giao bài sau khi lớp đã thi Mock Test {mock} – {E(name)} (Day {test_day}). Ôn lại đề vừa thi: mỗi Part một bài, có từ vựng, matching và {"dictation" if paper == "L" else "làm lại đề có giải thích"}.</p>
<h2>{"🎧 Listening" if paper == "L" else "📖 Reading & Writing"}</h2>{links}
</main>
<script src="../lookup/lookup.js" defer></script>
</body>
</html>
'''
        open(out + '/index.html', 'w', encoding='utf-8').write(hub); print(f'grf-ket-a-day{day}', len(P), 'bài')
    used = {p for p, _ in JOBS}
    for mock, paper, day, _ in SETS:   # audio không còn dùng
        for r, _, fs in os.walk(os.path.join(ROOT, f'grf-ket-a-day{day}')):
            for f in fs:
                rel = os.path.relpath(os.path.join(r, f), ROOT)
                if f.endswith('.mp3') and rel not in used: os.remove(os.path.join(r, f)); DONE.pop(rel, None)
    if os.environ.get('PK_NO_AUDIO'): return   # chỉ dựng trang để xem thử
    asyncio.run(speak())
    json.dump({k: v for k, v in DONE.items() if k in used}, open(MAN, 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=True)


if __name__ == '__main__': main()
