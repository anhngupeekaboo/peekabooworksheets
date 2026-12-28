"""IELTS 4.0–5.5 (Complete IELTS 4–5): bài online trên lớp và bài về nhà cho từng buổi, theo khung Cambridge (petcompact).
Mỗi buổi có hai thư mục: ielts-45-day<N>/ (trên lớp) và ielts-45-day<N>-ve-nha/ (giao bài).
Dùng: python3 tools/ielts45/build.py [--audio] [--pdf] [--only N]
Dữ liệu: mỗi Unit một file data_u<số>.py (UNIT = (số, tên), DAYS). Khung chung: tools/petcompact/build.py, theme/ws.css; phần riêng: i45.css, i45.js."""
import inprint, charts, extra, ontu, phatam, bank, nguphap, hotu, haicach, dangcu, onviet, bando, chude, bakhoa
import os, sys, json, html, re, math, shutil, subprocess, asyncio, random, hashlib

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)
import importlib.util
from en import english, english_js, check
_s = importlib.util.spec_from_file_location('petcompact_build', os.path.join(ROOT, 'tools', 'petcompact', 'build.py'))
PC = importlib.util.module_from_spec(_s); _s.loader.exec_module(PC)
PC.rounds = lambda V: [V]   # Matching: một bài đủ 10–20 từ
_gap = PC.gap_html
PC.gap_html = lambda *a: _gap(*a).replace('chỗ trống', 'gap')
import glob, importlib
UNITS = [importlib.import_module(os.path.basename(f)[:-3]) for f in sorted(glob.glob(os.path.join(HERE, "data_u*.py")), key=lambda f: (int(re.search(r"\d+", os.path.basename(f))[0]), f))]
DAYS = [dict(d, unit=u.UNIT) for u in UNITS for d in u.DAYS]
assert [d['day'] for d in DAYS] == list(range(1, len(DAYS) + 1)), 'thiếu hoặc lặp Day'
LEFT = extra.fill(DAYS)   # số bài luyện chưa giao
for d in DAYS:   # bài nghe luyện thêm: bài cuối của phần về nhà
    if 'lis' in d: d['hw'] = d['hw'] + [d['lis']]
ontu.add(DAYS)   # thẻ ôn từ sau 1 tuần và 1 tháng
phatam.add(DAYS)   # phát âm 5 phút ở buổi đầu mỗi Unit
nguphap.add(DAYS)   # ngữ pháp thêm (Day 20, 30, 56, 66) và nhắc lại 5 phút (Day 40, 45, 56)
bando.add(DAYS)   # Task 1 bản đồ: công thức ở Day 58, bài đủ ở Day 59, bài về nhà ở Day 65
onviet.add(DAYS)   # ba bài viết về nhà nhắc lại dạng cũ (Day 40, 44, 56)
dangcu.add(DAYS)   # Unit 7–12: thêm 2–3 câu dạng cũ vào bài đọc trên lớp
haicach.add(DAYS)   # từ Day 49: bước «Say it two other ways» ở bài Writing về nhà
hotu.add(DAYS)   # họ từ và collocation: 10 câu ở bài về nhà, trang Use of English ở buổi ôn cuối Unit
chude.add(DAYS)   # Đợt 4: chủ đề Speaking còn thiếu (work or study, giáo dục, quần áo, lễ hội) và 19 từ ít gặp trong câu luyện Speaking
bank.add(DAYS)   # đánh số công thức Writing tới Unit 12 và chèn trang Formula bank vào các buổi ôn
bando.mins(DAYS)   # sau khi chèn Formula bank: phút mới của Day 58 và 59
for d in DAYS:   # link bài nghe luyện thêm: tính lại số trang sau khi các bước trên chèn thêm trang vào bài về nhà
    if 'lis' in d:
        u = f"bai-{next(i for i, x in enumerate(d['hw'], 1) if x is d['lis'])}/"
        d['extra'] = [(k, t, u if k == 'L' and v.startswith('bai-') else v) for k, t, v in d['extra']]

KH = int(sys.argv[sys.argv.index('--khoa') + 1]) if '--khoa' in sys.argv else 0   # 0: khóa 72 Day · 1, 2, 3: ba khóa 30 Day dựng từ cùng nguồn (bakhoa.py)
ONLY = int(sys.argv[sys.argv.index('--only') + 1]) if '--only' in sys.argv else 0
XL = '--xl' in sys.argv   # chỉ dựng bài kiểm tra xếp lớp của khóa (xeplop.py)
DAYS72 = DAYS
if KH: DAYS = bakhoa.course(DAYS, KH, ONLY, XL)
TEN = bakhoa.KHOA[KH]['ten'] if KH else 'IELTS 4.0–5.5'; PRE = bakhoa.pre(KH) if KH else 'ielts-45-day'
OLD = lambda d: d.get('old', d['day'])   # Day tương ứng trong khóa 72 Day: tốc độ bài nghe và luật nghe một lần theo đó

e, J = html.escape, lambda x: json.dumps(x, ensure_ascii=False).replace('</', '<\\/')
strip = lambda s: re.sub(r'<[^>]+>', '', s)
bold = lambda s: re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', s)
folder = lambda d, part: d.get('dir') or f'{PRE}{d["day"]}' + ('' if part == 'cls' else '-ve-nha')
LBL = lambda d, part='cls': 'Placement test' if d.get('xl') else f'Day {d["day"]}' + ('' if part == 'cls' else ' · Homework')   # tên buổi trên trang: Day N, hoặc bài kiểm tra xếp lớp

# ------------------------------------------------------------ biểu đồ (SVG, số ghi thẳng lên hình)
HUE = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac']

def chart(c):
    if c['kind'] == 'multi': return ''.join(chart(x) for x in c['charts'])
    x = charts.extra(c)
    if x: return f'<div class="cht"><h3>{e(c["title"])}</h3>{x}</div>'
    D = c['data']; u = c.get('unit', '%'); alt = c['title'] + ': ' + ', '.join(f'{n} {v}{u}' for n, v, _ in D)
    if c['kind'] == 'pie':
        C, R, a, seg, leg = 160, 152, -90.0, '', ''
        for (n, v, ic), h in zip(D, HUE):
            b = a + v * 3.6; m = math.radians((a + b) / 2)
            p = [C + R * f(math.radians(t)) for t in (a, b) for f in (math.cos, math.sin)]
            tx, ty = C + R * .66 * math.cos(m), C + R * .66 * math.sin(m)
            seg += (f'<g class="mk"><title>{e(n)}: {v}%</title><path d="M{C} {C}L{p[0]:.1f} {p[1]:.1f}A{R} {R} 0 {int(v > 50)} 1 {p[2]:.1f} {p[3]:.1f}Z" fill="{h}" stroke="#fff" stroke-width="3"/>'
                    f'<rect x="{tx-27:.1f}" y="{ty-15:.1f}" width="54" height="29" rx="14.5" fill="#fff"/><text x="{tx:.1f}" y="{ty+6:.1f}" text-anchor="middle" font-size="18">{v}%</text></g>')
            leg += f'<li><i style="background:{h}"></i>{ic} {e(n)} <em>{v}%</em></li>'; a = b
        body = f'<div class="pie"><svg viewBox="0 0 320 320" role="img" aria-label="{e(alt)}">{seg}</svg><ul>{leg}</ul></div>'
    else:
        mx = max(v for _, v, _ in D)
        body = f'<div class="bars" role="img" aria-label="{e(alt)}">' + ''.join(f'<span>{ic} {e(n)}</span><div title="{e(n)}: {v}{u}"><i style="width:{v/mx*86:.1f}%"></i><b>{v}{u}</b></div>' for n, v, ic in D) + '</div>'
    return f'<div class="cht"><h3>{e(c["title"])}</h3>{body}</div>'

# ------------------------------------------------------------ các khối trong một trang
def card(tag, title, body, cls=''):
    t = f'<span class="tag">{e(tag)}</span> ' if tag else ''
    return f'<section class="card{cls}">' + (f'<h2>{t}{e(title)}</h2>' if title else '') + body + '</section>\n'

def mcqs(qs): return [{'q': q[0] or 'Which sentence is correct?', 'opts': q[1], 'a': q[2], 'ex': q[3]} for q in qs]
def rub(t): return f'<div class="rub"><p>{t}</p></div>'

def mcq_card(i, tag, title, qs, r='✅ Choose one answer.'):
    return card(tag, title, rub(r) + f'<div class="qs" id="{i}"></div><div id="{i}f"></div>'), f'I45.mcq("{i}",{J(mcqs(qs))});\n'

def qset(qs):
    """câu hỏi viết gọn trong data:
    ('… [[đáp án|đáp án khác]] …', giải thích) = điền từ · ('câu hỏi', 'đúng|sai|sai', giải thích) = trắc nghiệm (tự trộn A B C)
    ('~câu hoàn chỉnh', giải thích) = xếp từ thành câu"""
    assert 10 <= len(qs) <= 20, f'mỗi bài 10–20 câu, bài này có {len(qs)}: {qs[0][0]}'
    out = []; seen = set()
    for q in qs:
        assert (q[0], q[1]) not in seen, 'trùng câu: ' + q[0]; seen.add((q[0], q[1]))
        if len(q) == 3:
            o = q[1].split('|'); r = o[0]; random.Random(q[0] + q[1]).shuffle(o); assert len(set(o)) == len(o) and len(o) > 1, q
            out.append({'q': q[0] or 'Which sentence is correct?', 'opts': o, 'a': o.index(r), 'ex': q[2]})
        elif q[0][0] == '~': out.append({'u': q[0][1:], 'ex': q[1]})
        else:
            assert q[0].count('[[') == 1, 'mỗi câu một ô: ' + q[0]
            out.append({'g': PC.gap_html(q[0]), 'ex': q[1]})
    return out

def once(x, d, part): return x['t'] == 'listen' and (x.get('once') or x['title'].startswith('Test – ') or (part == 'hw' and OLD(d) >= 37 and not d.get('moi')))   # nghe một lần: mọi bài thi thử, và bài nghe về nhà từ Day 37

def band_card(x, d, part):   # bài thi thử: đổi số câu đúng ra band
    k = next((s for s in ('Listening', 'Reading') if x['title'].startswith('Test – ' + s)), None)
    if not k: return '', ''
    P = [(i, len(y['ans']), y['title'].replace('Test – ', '')) for i, y in enumerate(d[part], 1) if y['t'] in ('read', 'listen') and y['title'].startswith('Test – ' + k)]
    return (f'<section class="card bnd" id="band" hidden><h2><span class="tag">Band</span> Your {k} band</h2><ul class="bdp"></ul><p class="bdr" role="status"></p><div class="gbw"><table class="bdt"></table></div><p class="bdn">This is a guide. It counts your first try only.</p></section>\n',
            f'I45.band("{k[0]}",{J(f"k{KH}-" + str(d["day"])) if KH else d["day"]},{next(i for i, y in enumerate(d[part], 1) if y is x)},{J(P)});\n')

KIND = dict(A=('Answer', 'Give a direct answer', ''), I=('Describe IT', 'Talk about the topic', 'It is… · It has… · There are… · It helps…'), M=('Talk about ME', 'Talk about yourself', 'I like… · I enjoy… · I feel… · In my opinion…'),
            E=('Extend', 'Say more', 'For example… · Nowadays… · In the past… · In the future… · According to…'),
            D=('Direct answer', 'Say what you think', 'I think… · I believe that… · In my opinion…'), Ex=('Explanation', 'Say why', 'This is because… · The main reason is that…'), Eg=('Example', 'Give one clear example', 'For example… · For instance…'))

def ideas(l): return '<ul>' + ''.join('<li>' + (f'<b>{e(x.split("|")[0])}</b>{e(x.split("|")[1])}' if '|' in x else e(x)) + '</li>' for x in l) + '</ul>'
def sample(s): return re.sub(r'\*\*(.+?)\*\*', r'<mark>\1</mark>', e(s))

def voice(ctx, s):   # tên file theo nội dung: đổi câu là có audio mới
    s = s.replace('*', '').replace('\n', ' '); f = f'audio/a{hashlib.sha1(s.encode()).hexdigest()[:8]}.mp3'; ctx['say'].append((f, s)); return f

def table(keys, rows, ctx, first='Question'):
    """bảng ngang: mỗi câu hỏi một hàng, mỗi cột một phần (A I M E hoặc D Ex Eg), câu mẫu mở ra ngay dưới hàng"""
    head = ''.join(f'<th class="{k}"><b>{k if len(k) == 1 and k != "D" else ""}</b><span>{KIND[k][0]}</span><small>{KIND[k][1]}</small>' + (f'<em>{KIND[k][2]}</em>' if KIND[k][2] else '') + '</th>' for k in keys)
    body = ''
    for n, (q, *cells, s) in enumerate(rows, 1):
        assert len(cells) == len(keys), q
        f = voice(ctx, s)
        body += (f'<tr><th><span class="qn">{n}</span>{e(q)}<div class="bt"><button type="button" data-show aria-expanded="false">👀 Sample answer</button><button type="button" data-play="{f}">🔊 Listen</button></div></th>'
                 + ''.join(f'<td class="{k}">{ideas(c)}</td>' for k, c in zip(keys, cells)) + f'</tr><tr class="mod" hidden><td colspan="{len(keys)+1}"><b>Sample answer {n}:</b> {sample(s)}</td></tr>')
    return f'<div class="tw4" tabindex="0" role="region" aria-label="Speaking table"><table class="t4 k{len(keys)}"><thead><tr><th class="q0">{e(first)}</th>{head}</tr></thead><tbody>{body}</tbody></table></div>'

def pinned(chart_html, right, name='Chart', cls=''):   # hình bên trái đứng yên (điện thoại: ghim ở trên, bấm để thu gọn)
    if name == 'Chart' and 'class="mps"' in chart_html: name = 'Maps'
    return f'<div class="sx{cls}"><div class="sxp"><button class="pinh" type="button" aria-expanded="true">📌 {name} <i>▲</i></button><div class="pinc">{chart_html}</div></div><div class="sxr">{right}</div></div>'

def block(b, i, ctx):
    """trả về (html, js)"""
    k, tag, title = b['b'], b.get('tag', ''), b.get('title', '')
    if k == 'drill':     # ô công thức bấm được, mỗi ô 10 câu; bên dưới là bài trộn
        n = b.get('no'); fs = b['items']
        cs = ''.join(f'<button type="button" class="fmc" aria-expanded="false" data-p="{i}p{j}"><span class="h4">{f"<b>{n+j}</b>" if n else ""}{e(f[0])}</span><span class="f">{e(f[1])}</span><span class="e">{bold(f[2])}</span><span class="n">💡 {bold(f[3])}</span><span class="go">▶ Practise {len(f[4])} questions</span></button>' for j, f in enumerate(fs))
        ps = ''.join(f'<div class="pan" id="{i}p{j}" hidden><div class="ph"><h2>{f"Formula {n+j}: " if n else ""}{e(f[0])}</h2><span class="dt"></span></div><p class="pf">{e(f[1])}</p><div class="qs" id="{i}q{j}"></div><div id="{i}q{j}f"></div></div>' for j, f in enumerate(fs))
        js = f'I45.drill("{i}",{J([qset(f[4]) for f in fs])});\n'
        c = chart(b['chart']) if b.get('chart') else ''
        s1 = f'<div class="fml">{cs}</div>'
        r1 = ps if not c else f'<div class="pans" hidden>{pinned(c, ps)}</div>'
        h = card('Step 1', b.get('t1', 'Practise each formula'), rub('👆 Tap a formula to open its exercise.') + s1 + r1, ' wide dr" id="' + i)
        if b.get('mix'):
            q = f'<div class="qs" id="{i}m"></div><div id="{i}mf"></div>'
            h += card('Step 2', b.get('t2', 'Mixed practice') + f' · {len(b["mix"])} questions', rub('🎯 ' + b.get('r2', 'The questions mix all the formulas above.')) + (pinned(c, q) if c else q), ' wide')
            js += f'I45.set("{i}m",{J(qset(b["mix"]))});\n'
        return h, js
    if k == 'set':       # một bài 10–20 câu, trộn nhiều kiểu câu; có thể ghim hình
        q = f'<div class="qs" id="{i}"></div><div id="{i}f"></div>'
        return card(tag, title, rub(b.get('r', '✍️ Answer all the questions.')) + (pinned(chart(b['chart']), q) if b.get('chart') else q), (' wide' if b.get('chart') else '') + b.get('cls', '')), f'I45.set("{i}",{J(qset(b["qs"]))});\n'
    if k == 'cloze':
        n = [0]
        def slot(m): n[0] += 1; return f'<span class="slot" data-a="{e(m[1])}"><span class="gno">{n[0]}</span></span>'
        t = re.sub(r'\[\[(.+?)\]\]', slot, b['text']); assert 10 <= n[0] <= 20, (title, n[0])
        return (card(tag, title, rub('👉 Tap a word, then tap a gap. Use each word once.') + f'<div class="wbank" id="{i}b"><span class="lbl">🧩 Word bank</span></div><div class="psg cz" id="{i}">{t}</div><div id="{i}f"></div>'),
                f'I45.bank("{i}",{J(b["bank"])});\n')
    if k == 'mcz':       # Multiple-choice cloze (kiểu FCE Part 1): đoạn văn có số, mỗi chỗ 4 lựa chọn; chọn xong thì từ hiện vào bài
        Q = []
        for a, x in b['qs']:
            o = a.split('|'); r = o[0]; random.Random(a).shuffle(o); assert len(set(o)) == 4, a; Q.append({'q': '', 'opts': o, 'a': o.index(r), 'ex': x})
        assert 10 <= len(Q) <= 20 and [int(n) for n in re.findall(r'\{(\d+)\}', b['text'])] == list(range(1, len(Q) + 1)), title
        t = re.sub(r'\{(\d+)\}', r'<button type="button" class="mg" data-n="\1" aria-label="Gap \1"><b>\1</b><span></span></button>', b['text'])
        return (card(tag, title, rub('👉 Read the text. For each gap, choose the word that fits best: A, B, C or D. Your word goes into the text.')
                     + pinned(f'<div class="psg mz" id="{i}t"><h3>{e(b["name"])}</h3>{t}</div>', f'<div class="qs" id="{i}"></div><div id="{i}f"></div>', 'Text', ' tx'), ' wide'), f'I45.mcz("{i}",{J(Q)});\n')
    if k == 'wform':     # Word formation (kiểu FCE Part 3): đổi dạng từ in hoa cho hợp chỗ trống; [[=GỐC>đáp án]] là câu mẫu số 0
        n = [0]; A = []
        def gap(m):
            eg, root, ans = m[1], m[2], m[3]
            if eg: return f'<span class="wg eg"><span class="wn"><b class="gno">0</b><u>{e(ans)}</u></span> <b class="kw">{e(root)}</b></span>'
            n[0] += 1; A.append(ans.split('|')[0])
            return (f'<span class="wg"><span class="wn"><b class="gno">{n[0]}</b><input class="gap" data-a="{e(ans)}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:{max(6.5, len(ans.split("|")[0]) * .66 + 2.4):.1f}em" aria-label="Gap {n[0]}, from {e(root)}"></span> '
                    f'<b class="kw">{e(root)}</b></span>')
        t = re.sub(r'\[\[(=?)([A-Z]+)>(.+?)\]\]', gap, b['text']); assert 10 <= n[0] <= 20 and n[0] == len(b['ex']), (title, n[0])
        x = f'<div class="exs" id="{i}x" hidden>' + ''.join(f'<p><b>{j}. {e(a)}</b>: {t2}</p>' for j, (a, t2) in enumerate(zip(A, b['ex']), 1)) + '</div>'
        return (card(tag, title, rub('🔤 Change the word in CAPITALS so that it fits the gap. Write ONE word. Spelling counts! Gap 0 is an example.')
                     + f'<div class="psg wf" id="{i}"><h3>{e(b["name"])}</h3>{t}</div><div id="{i}f"></div>{x}'), f'I45.gaps("{i}",' + shows(i + 'x') + '}});\n')
    if k == 'ways':      # viết lại câu công thức theo hai cách khác (kiểu Key word transformation): mỗi câu mẫu hai câu mới, từ khóa in hoa
        Q = [{'g': f'<span class="src">{e(o)}</span>' + PC.gap_html(e(t)) + f' <b class="kw">{key}</b>', 'ex': x} for o, *two in b['rows'] for key, t, x in two]
        assert 10 <= len(Q) <= 20, title
        return card(tag, title, rub('🔁 Read the grey sentence. Complete the new sentence so that it means the same. Use the word in CAPITALS and do not change it. Write 1–5 words.')
                    + f'<div class="qs wy" id="{i}"></div><div id="{i}f"></div>'), f'I45.set("{i}",{J(Q)});\n'
    if k == 'chart': return card('', '', chart(b['chart'])), ''
    if k == 'text': return card('', '', b['html']), ''
    if k == 'write':     # đề đứng yên một bên, phần viết một bên; nộp bài sang trang của cô
        chk = ''.join(f'<li><label><input type="checkbox"><span>{c}</span></label></li>' for c in b['check']); st = b.get('steps') or [('Your answer', '', b['min'])]
        tabs = '<div class="st3" role="tablist">' + ''.join(f'<button type="button" role="tab" aria-selected="{"true" if j == 0 else "false"}">{e(s[0])}</button>' for j, s in enumerate(st)) + '</div>' if len(st) > 1 else ''
        ta = ''.join(f'<div class="stp1"{"" if j == 0 else " hidden"}>' + (f'<h3>{e(s[0])}</h3>' if len(st) > 1 else '') + (f'<div class="hint">💡 {bold(s[1])}</div>' if s[1] else '') + f'<textarea class="wr" rows="{12 if len(st) == 1 and b["min"] > 100 else 6}" spellcheck="false" placeholder="Write here…" aria-label="{e(s[0])}"></textarea><p class="wc1" data-n="{s[2]}"></p></div>' for j, s in enumerate(st))
        c = chart(b['chart']) if b.get('chart') else ''
        return (card(tag, title, f'<div class="sp wsp" id="{i}"><div class="spa" tabindex="0" aria-label="Task"><button class="pinh" type="button" aria-expanded="true">📌 Task <i>▲</i></button><div class="pinc"><div class="tkx">{b["task"]}</div>{c}</div></div><div class="spg" role="separator" tabindex="0" aria-label="Drag to resize"><i></i></div>'
                     f'<div class="spb" tabindex="0" aria-label="Your writing">{tabs}{ta}<div class="wbar"><i></i></div><p class="wc"></p><b>✅ Check before you submit</b><ul class="chkl">{chk}</ul><div class="model" hidden><b>Sample answer</b>{b["model"]}</div></div></div>'
                     f'<div class="spbar wsb"><span class="sent"></span><button class="btn ghost hintbtn" type="button" data-m{"" if b["model"] else " hidden"}>👀 Sample answer</button><button class="btn" type="button" data-s>✔ Submit</button></div>', ' wide'), f'I45.write("{i}",{b["min"]});\n')
    if k in ('aime', 'dee'):
        p3 = k == 'dee'
        return card('Speaking', title, rub('🎤 Go from left to right. Choose one idea in each box and make full sentences.') + table(['D', 'Ex', 'Eg'] if p3 else list('AIME'), b['items'], ctx), ' wide'), ''
    if k == 'cue':
        n = len(b['points']); a, i_, m, x = b['aime']
        f = voice(ctx, b['sample'])
        li = ''.join(f'<li>{e(p)}</li>' for p, _ in b['points'])
        head = ''.join(f'<th class="{k}"><b>{k}</b><span>{KIND[k][0]}</span><small>{KIND[k][1]}</small>' + (f'<em>{KIND[k][2]}</em>' if KIND[k][2] else '') + '</th>' for k in 'AIME')
        r = ''.join(f'<tr><th><span class="qn">{j}</span>{e(p)}</th><td class="A" colspan="4">{ideas(v)}</td></tr>' for j, (p, v) in enumerate(b['points'], 1))
        r += f'<tr><th><span class="qn">{n+1}</span>{e(b["last"][0].upper() + b["last"][1:])}</th>' + ''.join(f'<td class="{k}">{ideas(v)}</td>' for k, v in zip('AIME', b['aime'])) + '</tr>'
        ps = ''.join(f'<p>{sample(s)}</p>' for s in b['sample'].split('\n'))
        return card('Part 2', b.get('name', 'Cue card'), f'<div class="cue"><h3>{e(b["title"])}</h3>You should say:<ul>{li}</ul><p>and explain {e(b["last"])}.</p></div>' + rub('🎤 Give a direct answer to each point. Then use A, I, M, E to explain why.') +
                    f'<div class="tw4" tabindex="0" role="region" aria-label="Speaking table"><table class="t4 k4"><thead><tr><th class="q0">Cue card</th>{head}</tr></thead><tbody>{r}<tr class="mod" hidden><td colspan="5"><b>Sample answer:</b>{ps}</td></tr></tbody></table></div>'
                    f'<div class="abar"><button class="btn ghost" type="button" data-show>👀 Sample answer</button><button class="btn" type="button" data-play="{f}">🔊 Listen</button></div>', ' wide'), ''
    if k == 'pron':      # phát âm 5 phút: bấm nghe rồi nhắc lại; phần in đậm là phần nhấn, ‿ là nối âm, / là chỗ nghỉ
        spoken = lambda s: re.sub(r'[↗↘]', '', re.sub(r'(?<![,.;:?!]) / ', ', ', s)).replace(' / ', ' ').replace('‿', ' ').strip()
        r = ''.join(f'<button type="button" data-play="{voice(ctx, s[1] if isinstance(s, tuple) else spoken(s))}"><span>{bold(e(s[0] if isinstance(s, tuple) else s))}</span><i>🔊</i></button>' for s in b['rows'])
        return card('Sounds', 'Pronunciation: ' + title + ' · 5 minutes', rub('👂 ' + e(b['tip'])) + f'<div class="pr">{r}</div>' + f'<p class="pt">🎤 {e(b["try"])}</p>'), ''
    if k == 'bank':      # Formula bank: mọi công thức đã học, xếp theo Unit; bấm một công thức để hiện câu mẫu
        us = ''.join(f'<details class="fbu" data-k="{lab[5]}"{" open" if j >= len(b["units"]) - 2 else ""}><summary><b>Unit {u}</b><span>{e(lab)}</span><em>{len(fs)} formulas</em></summary><div class="fbl">'
                     + ''.join(f'<button type="button" class="fbr" aria-expanded="false"><b>{n}</b><span class="h">{e(a)}</span><span class="f">{e(f)}</span><span class="e">{bold(x)}</span></button>' for n, a, f, x in fs)
                     + '</div></details>' for j, (u, lab, fs) in enumerate(b['units']))
        if b.get('truoc'):   # ba khóa 30 Day: công thức của khóa đang học mở sẵn, công thức khóa trước nằm trong một nhóm đóng
            cut = b['truoc']; fu = lambda u, lab, fs, op: (f'<details class="fbu" data-k="{lab[5]}"{" open" if op else ""}><summary><b>Unit {u}</b><span>{e(lab)}</span><em>{len(fs)} formulas</em></summary><div class="fbl">'
                     + ''.join(f'<button type="button" class="fbr" aria-expanded="false"><b>{n}</b><span class="h">{e(a)}</span><span class="f">{e(f)}</span><span class="e">{bold(x)}</span></button>' for n, a, f, x in fs) + '</div></details>')
            old = [x for x in b['units'] if x[0] <= cut]
            us = ''.join(fu(*x, True) for x in b['units'] if x[0] > cut) + (f'<details class="fbp"><summary><b>From the course{"s" if cut > 4 else ""} before</b><span>Units {old[0][0]}–{old[-1][0]}</span>'
                 f'<em>{sum(len(x[2]) for x in old)} formulas</em></summary>' + ''.join(fu(*x, False) for x in old) + '</details>' if old else '')
        chips = ('<div class="fbc"><button type="button" data-t="0" aria-pressed="true">All</button><button type="button" data-t="1" aria-pressed="false">Task 1</button><button type="button" data-t="2" aria-pressed="false">Task 2</button>'
                 '<button type="button" class="all" data-all aria-pressed="false">👀 Show all the examples</button></div>')
        return card('Step 1', title, rub('👆 Choose a formula and say your own sentence with it. Then tap the formula to see the example.') + f'<div class="fbk" id="{i}">{chips}{us}</div>', ' wide'), f'I45.fbank("{i}");\n'
    if k == 'gram':      # ngữ pháp 5 phút: bảng nhắc lại công thức rồi 10 câu hỏi nhanh
        r = ''.join(f'<div class="fbr gr"><b>{j}</b><span class="h">{e(a)}</span><span class="f">{e(f)}</span><span class="e">{bold(x)}</span></div>' for j, (a, f, x) in enumerate(b['rows'], 1))
        return card('Grammar', title + ' · 5 minutes', rub('🔁 ' + e(b['tip'])) + f'<div class="fbl gl">{r}</div><div class="qs" id="{i}"></div><div id="{i}f"></div>'), f'I45.set("{i}",{J(qset(b["qs"]))});\n'
    if k == 'score4':    # buổi chữa bài thi: học sinh ghi 4 điểm của mình; lưu trên máy theo tên bài thi, trang mục tiêu cuối buổi hiện lại
        r = ''.join(f'<tr><th>{e(a)}</th><td><input name="{a[0]}" inputmode="decimal" maxlength="5" autocomplete="off" aria-label="{e(a)}"><small>{e(u)}</small></td></tr>' for a, u in b['rows'])
        return (card(tag, title, rub(b['r']) + f'<table class="s4" id="{i}"><tbody>{r}</tbody></table>'),
                f'(()=>{{const K="k3s:{KH}{b["key"]}";let o={{}};try{{o=JSON.parse(localStorage.getItem(K))||{{}}}}catch(x){{}}document.querySelectorAll("#{i} input").forEach(t=>{{t.value=o[t.name]||"";t.addEventListener("input",()=>{{o[t.name]=t.value;try{{localStorage.setItem(K,JSON.stringify(o))}}catch(x){{}}}})}})}})();\n')
    if k == 'recap':     # bảng nhắc lại vài công thức đã học (không có câu hỏi; câu hỏi nằm ở khối set sau đó)
        r = ''.join(f'<div class="fbr gr"><b>{j}</b><span class="h">{e(a)}</span><span class="f">{e(f)}</span><span class="e">{bold(x)}</span></div>' for j, (a, f, x) in enumerate(b['rows'], 1))
        return card('Formulas', title, rub('🔁 ' + e(b['tip'])) + f'<div class="fbl gl">{r}</div>'), ''
    if k == 'timer':
        if b.get('mins'): bt, m = f'<button class="btn" type="button" data-s="{b["mins"]*60}">▶ Start {b["mins"]} minutes</button>', b['mins']
        else: bt, m = '<button class="btn gold" type="button" data-s="60">📝 Prepare: 1 minute</button><button class="btn" type="button" data-s="120">🎤 Speak: 2 minutes</button>', 2
        return card('', '', f'<div class="tm" id="{i}"><output>0:00</output>{bt}<button class="btn ghost" type="button" data-x>⟲ Reset</button></div>'), f'I45.timer("{i}",{m});\n'
    if k == 'upgrade':
        r = ''.join(f'<button type="button"><span>{e(a)}</span><i>➜</i><span class="b"><span>{x}</span></span></button>' for a, x in b['rows'])
        return card('Upgrade', title or 'Tap to see a better sentence', f'<div class="up">{r}</div>'), ''
    raise SystemExit('khối lạ: ' + k)

# ------------------------------------------------------------ các loại trang
def inputs(t, ans):
    """{1} -> nút số + ô điền"""
    def f(m):
        a = ans[int(m[1]) - 1]
        return (f'<span style="white-space:nowrap"><button class="no" type="button" data-q="{m[1]}" aria-label="Show where answer {m[1]} is">{m[1]}</button>'
                f'<input class="gap" data-a="{e("|".join(a))}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" style="width:{max(6, len(a[0])*.66+2.4):.1f}em" aria-label="Question {m[1]}"></span>')
    def tfng(m):   # True / False / Not Given: bấm nút để chọn
        b = ''.join(f'<button type="button" data-v="{v}">{v}</button>' for v in ('TRUE', 'FALSE', 'NOT GIVEN'))
        return f'<div class="tf"><input class="gap" data-a="{e(ans[int(m[1]) - 1][0])}" type="text" readonly tabindex="-1" aria-label="Question {m[1]}">{b}</div>'
    t = re.sub(r'\{(\d+):tf\}', tfng, t)
    t = re.sub(r'\{(\d+):yn\}', lambda m: tfng(m).replace('TRUE', 'YES').replace('FALSE', 'NO'), t)
    t = re.sub(r'\{(\d+):abc\}', lambda m: '<div class="tf">' + f'<input class="gap" data-a="{e(ans[int(m[1]) - 1][0])}" type="text" readonly tabindex="-1" aria-label="Question {m[1]}">' + ''.join(f'<button type="button" data-v="{v}">{v}</button>' for v in 'ABC') + '</div>', t)
    t = re.sub(r'\{(\d+):no\}', r'<button class="no" type="button" data-q="\1" aria-label="Show where answer \1 is">\1</button>', t)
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

ONE = '<p class="on1">🎧 Listen <b>once</b> only, like in the real test. You can listen again after you see the answers.</p>'
def exs(x, i): return f'<div class="exs" id="{i}x" hidden>' + ''.join(f'<p><b>{j+1}. {e(a[0])}</b>: {t}</p>' for j, (a, t) in enumerate(zip(x['ans'], x['ex']))) + '</div>'
def post(x, i): return f'<div class="note" id="{i}t" hidden><b>💬 After you finish:</b> {e(x["post"])}</div>'
def shows(*ids): return '{onStage:s=>{const f=s==="final";' + ''.join(f'document.getElementById("{i}").hidden=!f;' for i in ids)

def fam(ws):   # họ từ và collocation hiện ở mặt sau thẻ
    f = hotu.of(ws); return f'window.PKFAM={J(f)};\n' if f else ''

def body_of(x, d, part, ctx):
    t = x['t']
    if t == 'flash':
        V = ctx['V'] = x['vocab']
        o = x.get('old', 0); ctx['meta'] = f'{len(V)} words' + (f' · {o} words you know' if 0 < o < len(V) else ' · Unit review' if o else '')
        h = PC.bai1('a', dict(vocab=V, days='1', vtopic='', read=[]))
        return re.search(r'<main class="wrap">\n(.*?)\n<nav', h, re.S)[1] + '\n', fam([v[0] for v in V]) + re.search(r"window\.print\(\)\);\n(.*?)\n</script>", h, re.S)[1] + '\n'
    if t == 'review':
        n = len(x['quiz']); bf = x.get('before') or []; s0 = 1 if bf else 0   # từ của khóa trước: cho xem nghĩa trước khi hỏi
        look = card('Step 1', f'Look again · {len(bf)} words from the course before', rub('👀 Read each word and its meaning. Then cover the meanings and say them again.') + '<table class="form k3w"><tbody>'
                    + ''.join(f'<tr><th>{e(v[0])}<br><small>{e(v[1])}</small></th><td>{e(v[2])}<br><em lang="vi">{e(v[3])}</em></td></tr>' for v in bf) + '</tbody></table>') if bf else ''
        return ('<link rel="stylesheet" href="../../theme/flash.css?v=3"><script src="../../theme/flash.js?v=3"></script>\n' + look
            + card(f'Step {s0 + 1}', f'Flashcards · {len(x["words"])} words', rub('👉 Say the word, then tap the card to check. Tap 🔊 to listen.') + '<div id="pkfc"></div>')
            + card(f'Step {s0 + 2}', f'Check yourself · {n} questions', rub('✍️ Choose the right word or type the missing word. The first letter of each word helps you.') + '<div class="qs" id="rv"></div><div id="rvf"></div>')
            + card(f'Step {s0 + 3}', 'Word list', '<div id="ml"></div>'),
            fam([w['v'][0] for w in x['words']]) + f'PKFlash("pkfc",{J(ontu.cards(x["words"]))},{{list:"ml"}});\nI45.set("rv",{J(qset(x["quiz"]))});\n')
    if t == 'match':
        V = x.get('vocab') or ctx['V']; h = PC.bai2('a', dict(vocab=V, days=str(d['day']), vtopic='', read=[]))
        ctx['meta'] = 'Match each word with its definition'
        return re.search(r'<main class="wrap">\n(.*?)\n<nav', h, re.S)[1] + '\n', re.search(r"window\.print\(\)\);\n(.*?)\n</script>", h, re.S)[1] + '\n'
    if t == 'page':
        B = S = ''
        for n, b in enumerate(x['blocks']):
            h, s = block(b, f'k{n}', ctx); B += h; S += s
        return B, S
    pre = js = ''
    if x.get('pre'): pre, js = mcq_card('pre', 'Before', 'Warm-up', x['pre'], f'🔎 Answer {len(x["pre"])} quick questions before you ' + ('read.' if t == 'read' else 'listen.'))
    if t == 'read':
        tm = f'<div class="tm" id="tm" style="margin-bottom:10px"><output></output><button class="btn" type="button" data-s="{x["timer"]*60}">▶ Start {x["timer"]} minutes</button><button class="btn ghost" type="button" data-x>⟲ Reset</button></div>' if x.get('timer') else ''
        if tm: js += f'I45.timer("tm",{x["timer"]});\n'
        B = pre + card('While', 'Read and answer', tm + f'<div class="sp" id="sp"><div class="spa" tabindex="0" aria-label="Passage"><h3>{e(x["ptitle"])}</h3>{x["text"]}</div><div class="spg" role="separator" tabindex="0" aria-label="Drag to resize"><i></i></div>'
                       f'<div class="spb" tabindex="0" aria-label="Questions" id="r"><h3>{e(x["qtitle"])}</h3><p style="margin:0 0 8px">{e(x["rub"])}</p>{labels(inputs(x["qs"], x["ans"]))}{exs(x, "r")}{post(x, "r")}</div></div><div class="spbar" id="rf"></div>', ' wide')
        js += 'I45.gaps("r",' + shows('rx', 'rt') + 'document.getElementById("sp").classList.toggle("fin",f)}});\n'
        h, s = band_card(x, d, part); B += h; js += s
        return B, js
    if t == 'listen':
        A = ''.join(f'<p><b>{e(w)}:</b> {e(s)}</p>' for w, s in x['audio'])
        for a in x['ans']:   # tô đáp án trong lời thoại (chỗ xuất hiện cuối cùng)
            if d.get('xl') and re.fullmatch(r'[A-G]', a[0]): continue   # bài xếp lớp: đáp án là chữ cái thì không tô chữ «A» trong lời thoại
            A = max((re.sub(r'(?s)(.*)\b(' + re.escape(v) + r')\b', r'\1<mark>\2</mark>', A, count=1) for v in a[:2]), key=len) if any(re.search(r'\b' + re.escape(v) + r'\b', A) for v in a[:2]) else A
        one = once(x, d, part)
        if one: js += 'I45.once();\n'
        B = pre + card('While', 'Listen and complete', f'<div class="ctrl" style="margin:0 0 12px"><audio class="fullaudio{" once" if one else ""}" controls preload="none" src="audio/full.mp3"></audio></div>{ONE if one else ""}<p style="margin:0 0 10px">{e(x["rub"])}</p><div id="r">{inputs(x["form"], x["ans"])}</div><div id="rf"></div>{exs(x, "r")}{post(x, "r")}')
        B += f'<section class="card ts fin2" id="ts" hidden><h2><span class="tag">After</span> Transcript</h2>{A}</section>\n'
        js += 'I45.gaps("r",' + shows('rx', 'rt', 'ts') + '}});\n'
        h, s = band_card(x, d, part); B += h; js += s
        return B, js
    if t == 'dict':
        h = PC.bai5('a', dict(days='1', read=[], dict=dict(title=x['title'], short='', segs=x['segs'])))
        ctx['meta'] = x['title'] + f' · {sum(l[1].count("[[") for s in x["segs"] for l in s)} gaps'
        return re.search(r'<main class="wrap">\n(.*?)\n<nav', h, re.S)[1] + '\n', re.search(r"window\.print\(\)\);\n(.*?)\n</script>", h, re.S)[1] + '\n'

SAY = dict(flash='Tap a card, listen and repeat three times!', match='You have seen the flashcards. Now match the meanings!', dict='Listen to today’s words again in a short talk.')
META = dict(flash=('Vocabulary', 'Flashcards', 'flash'), match=('Vocabulary', 'Matching', 'match'), dict=('Dictation', 'Dictation', 'listen'), read=('', '', 'read'), listen=('', '', 'listen'))

def info(x):
    g, t, boo = META.get(x['t'], ('', '', ''))
    return x.get('group', g), (x['title'] if x['t'] != 'dict' else t + ' – ' + x['title']) if x.get('title') else t, x.get('boo', boo)

HEAD = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{t} · PEEKABOO</title>
<link rel="icon" href="{a}assets/logo-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:ital,wght@0,600;0,700;0,800;0,900;1,600&display=swap" rel="stylesheet">
'''

K3CSS = '\n<link rel="stylesheet" href="../assets/k3.css?v=1">' if KH else ''
def page(d, part, n, x, items, body, js, sub):
    g, title, boo = info(x); N = len(items)
    crumb = f'{TEN} · {LBL(d, part)}'
    TAB = {'Vocabulary + Grammar': 'Vocabulary', 'Vocabulary + Reading': 'Vocabulary', 'Writing + Grammar': 'Writing', 'Writing Task 1': 'Writing', 'Writing Task 2': 'Writing', 'Speaking Part 1': 'Speaking', 'Speaking Part 2': 'Speaking', 'Extra practice': 'Extra listening'}
    tab = lambda y: info(y)[1] if y['t'] in ('flash', 'match') else TAB.get(info(y)[0], info(y)[0])
    dots = ''.join(f'<li class="{"c" if i == n else "d" if i < n else ""}"><a href="../bai-{i}/" title="{e(info(y)[1])}"{" aria-current=page" if i == n else ""}><b>{i}</b>{e(tab(y))}</a></li>' for i, y in enumerate(items, 1))
    prev = ('../', '← All lessons') if n == 1 else (f'../bai-{n-1}/', f'← Part {n-1}')
    nxt = ('../', '🎉 Finished! All lessons →') if n == N else (f'../bai-{n+1}/', f'Next: {e(info(items[n])[1])} →')
    css = ''.join(f'<link rel="stylesheet" href="../assets/{c}?v=3">\n' for c in ('peek.css', 'day6.css', 'bank.css'))
    return HEAD.format(t=f'Part {n} · {e(title)} · {crumb}', a='../') + css + f'''<link rel="stylesheet" href="../../theme/ws.css?v=3">
<link rel="stylesheet" href="../assets/i45.css?v=12">{K3CSS}
<script src="../assets/peek.js?v=3"></script>
<script src="../assets/day6.js?v=3"></script>
<script src="../assets/bank.js?v=3"></script>
<script src="../assets/i45.js?v=8"></script>
</head>
<body class="ws ws-ex">
<div class="zbar"><a class="home" href="../">← {e(LBL(d, part))}</a><div class="zoom" aria-label="Zoom"><button id="zout" type="button" aria-label="Zoom out">−</button><span id="zv">100%</span><button id="zin" type="button" aria-label="Zoom in">+</button><button id="zreset" type="button" aria-label="100%" style="font-size:14px">↺</button></div><button class="prt" id="prt" type="button" title="Print" aria-label="Print">🖨</button></div>
<div class="page">
<ol class="stp" aria-label="Parts of this lesson">{dots}</ol>
<header class="hd"><img src="../../theme/boo/{boo}.png" alt=""><div><h1>{e(title)}</h1><p>{e(sub)}</p></div></header>
<main class="wrap">
<p class="sy">💬 {e(x.get("say", SAY.get(x["t"], "")))}</p>
{body}<nav class="nav"><a href="{prev[0]}">{prev[1]}</a><a href="{nxt[0]}">{nxt[1]}</a></nav>
<p style="text-align:center;color:#75694d;font-size:14px;margin-top:14px">PEEKABOO ENGLISH CENTER · anhngupeekaboo.com</p>
</main></div>
<script>
PK.zoom&&PK.zoom();
document.getElementById('prt').addEventListener('click',()=>location.href='../print/?p={n}');
{js}</script>
<script src="../../lookup/lookup.js" defer></script>
</body>
</html>
'''

def hub(d, part, items, subs):
    dn = d['day']; home = part != 'cls'; name = folder(d, part)
    def row(u, n, t, small, right='', boo='', out=''):
        im = f'<img src="../theme/boo/{boo}.png" alt="">' if boo else ''; tag = f'a href="{e(u)}"{out}' if u else 'div'
        return f'<{tag} class="rw"><b>{n}</b>{im}<span>{e(t)}<small>{e(small)}</small></span>{f"<em>{right}</em>" if right else ""}{"<i>›</i>" if u else ""}</{"a" if u else "div"}>\n'
    on = ''.join(row(f'bai-{n}/', '🔁' if x['t'] == 'review' else n, info(x)[1], subs[n-1], '' if home else f'{d["mins"][n-1]} min', info(x)[2]) for n, x in enumerate(items, 1) if x is not d.get('lis') and x is not d.get('red'))
    if home:
        on += row('', '🎤', d['app'].replace('Speaking app: ', 'Speaking: '), 'Record and submit in the Speaking app')
        bk = ''.join(row('', '✏️', t, 'Write in the book and bring it to the next lesson') for t in d['book'].split(' · '))
        ch = any(k == 'C' for k, t, u in d['extra']); KIND3 = {'L': ('🎧', 'Listening'), 'R': ('📖', 'Reading · Band 5.5–6.5' if ch else 'Reading'), 'C': ('🏆', 'Challenge reading · Band 6.5+ · optional')}   # từ Day 47: bài đọc bắt buộc và bài Challenge tự chọn
        ex = ''.join(row(u, KIND3[k][0], t, KIND3[k][1], '', '', (' target="_blank" rel="noopener"' if u.startswith('http') else '') + (' data-opt' if k == 'C' else '')) for k, t, u in d['extra'])
        must = len(d['extra']) - ch; how = f"Do these {'two' if must == 2 else 'three'} lessons on different days." if not ch else ('Do the listening and the reading on different days.' if must == 2 else 'Do the listening.') + ' The Challenge reading is optional: try it if you are aiming for Band 6.5 or higher.'
        rows = f'<div class="d3"><section class="s1"><h2>💻 Online worksheets</h2>\n{on}</section>\n<section class="s2"><h2>📗 Workbook</h2>\n{bk}</section>\n<section class="s3"><h2>🎧 Extra practice</h2>\n<p>{how}</p>{ex}</section></div>\n'
    elif d.get('xl'):   # bài kiểm tra xếp lớp: một trang, không có phần về nhà
        a, b, c = d['path']
        rows = f'<div class="aim"><p><b>In this test</b>{e(b)}</p><p class="t"><b>After the test</b>{e(c)}</p></div>\n<section class="s1 one"><h2>📝 Placement test <small>{sum(d["mins"])} minutes</small></h2>\n{on}</section>\n'
    else:
        a, b, c = d['path']
        rows = f'<div class="aim"><p><b>Remember</b>{e(a)}</p><p class="t"><b>Today</b>{e(b)}</p></div>\n<section class="s1 one"><h2>💻 In-class worksheets <small>{sum(d["mins"])} minutes</small></h2>\n{on}</section>\n'
    base = folder(d, 'cls'); sw = f'<nav class="dsw" aria-label="Day {dn}"><a href="../{base}/"{"" if home else " aria-current=page"}>In class</a><a href="../{base}-ve-nha/"{" aria-current=page" if home else ""}>Homework</a></nav>'
    if d.get('xl'): sw = ''; assert len(d['mins']) == len(items) and 30 <= sum(d['mins']) <= 40, 'bài kiểm tra xếp lớp: 30–40 phút'
    else: assert home or (len(d['mins']) == len(items) and sum(d['mins']) == 90), f'Day {dn}: thời gian các bài phải cộng đủ 90 phút'
    kk, h1 = (f'{TEN} · Before Day 1', e(d['en'])) if d.get('xl') else (f'{TEN} · Unit {d["unit"][0]}: {e(d["unit"][1])}', f'Day {dn} · {e(d["en"])}')
    return HEAD.format(t=f'{TEN} · {LBL(d, part)}' + ('' if d.get('xl') else f' · {e(d["title"])}'), a='') + f'''<link rel="stylesheet" href="../theme/ws.css?v=3">
<link rel="stylesheet" href="assets/i45.css?v=12">
</head>
<body class="ws day">
<header class="dtop"><div class="ws-in"><a class="ws-logo" href="../"><img src="../assets/home/logo.png" alt="Peekaboo English Center"></a>{sw}</div></header>
<main class="ws-in ws-main">
<div class="dh"><img src="../theme/boo/{"cheer" if home else d["boo"]}.png" alt=""><div><p class="k">{kk}</p><h1>{h1}</h1><p>{e("Finish each part and submit it to your teacher." if home else d["pages"])}</p></div><a class="prt" href="print/" title="Print" aria-label="Print">🖨</a></div>
{rows}<p class="ws-foot">PEEKABOO ENGLISH CENTER</p>
</main>
<script src="../lookup/lookup.js" defer></script>
</body>
</html>
'''

# ------------------------------------------------------------ audio
F, M = 'en-GB-SoniaNeural', 'en-GB-RyanNeural'
VOICE = {'Marco': M, 'Woman': F, 'Man': M, 'Teacher': F, 'Student': 'en-GB-LibbyNeural', 'Captain': F, 'Ada': F, 'Announcer': 'en-GB-ThomasNeural', 'Anna': F, 'Daniel': M, 'Ben': M, 'Lena': 'en-GB-LibbyNeural', 'Mai': 'en-GB-LibbyNeural', 'Tom': M, 'Mrs Green': F, 'Reporter': M, 'Rosa': F, 'Nam': 'en-GB-ThomasNeural', 'Lucy': 'en-GB-LibbyNeural', 'Lily': 'en-GB-LibbyNeural'}

NORMAL = int(os.environ.get('I45_NORMAL', '25'))   # I45_NORMAL=99: giữ mọi bài nghe ở tốc độ chậm
RATE = lambda d, x: '+0%' if NORMAL < 99 and (OLD(d) >= NORMAL or x['title'].startswith('Test – ')) else '-10%'   # bài nghe: chậm ở Day 1–24, tốc độ thường từ Day 25 và trong mọi bài thi thử

def lines_audio(jobs, joins, out, name, lines, gap, rate='-10%'):
    tmp = os.path.join('/tmp/i45_tts', out.replace(ROOT + '/', '').replace('/', '_')); os.makedirs(tmp, exist_ok=True); ps = []
    for i, (w, t) in enumerate(lines):
        p = f'{tmp}/{name}_{i:02d}_{hashlib.sha1((w + t).encode()).hexdigest()[:8]}{"" if rate == "-10%" else "n"}.mp3'; jobs.append((PC.clean_line(t), VOICE[w], p, rate)); ps.append(p)
    joins.append((ps, f'{out}/{name}.mp3', gap))

def concat(ps, dst, gap):
    sil = f'/tmp/i45_tts/sil{gap}.mp3'
    if not os.path.exists(sil): subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=24000:cl=mono', '-t', str(gap), '-b:a', '48k', sil], check=True)
    lst = f'/tmp/i45_tts/list{os.getpid()}.txt'   # mỗi tiến trình một file, để dựng nhiều Day cùng lúc không lẫn tiếng
    open(lst, 'w').write(''.join((f"file '{sil}'\n" if k else '') + f"file '{p}'\n" for k, p in enumerate(ps)))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-ar', '24000', '-ac', '1', '-b:a', '48k', dst], check=True)

def prints(d, part, items):   # trang in A4: chọn phần, kiểu, màu, xem trước rồi in
    name = LBL(d, part)
    rad = lambda n, v, t: f'<label><input type="radio" name="{n}" value="{v}"><span>{t}</span></label>'
    ps = ''.join(f'<label title="{e(info(x)[1])}"><input type="checkbox" name="p" value="{i}" checked><span>{i}</span></label>' for i, x in enumerate(items, 1))
    return HEAD.format(t=f'Print · {name} · {TEN}', a='../') + f'''<link rel="stylesheet" href="../assets/in45.css?v=3">
</head>
<body class="inp">
<form class="ipb" onsubmit="return false"><a href="../">← {e(name)}</a>
<fieldset><legend>Layout</legend>{rad('mode', 'book', 'Booklet')}{rad('mode', 'sheet', 'One part per sheet')}</fieldset>
<fieldset><legend>Ink</legend>{rad('bw', '1', 'Black and white')}{rad('bw', '0', 'Colour')}</fieldset>
<fieldset><legend>Parts</legend>{ps}</fieldset>
<fieldset class="tch"><label><input type="checkbox" name="key"><span>Answer key</span></label></fieldset>
<span id="ipn" role="status"></span><button class="go" id="ipgo" type="button">🖨 Print</button></form>
<div id="is" hidden>
{inprint.part_html(d, part, lambda x: 'Words' if x['t'] == 'flash' else info(x)[1])}</div>
<div id="ih"></div>
<script src="../assets/in45.js?v=1"></script>
<script>IN45.ui({{title:{json.dumps(TEN + ' · ' + name, ensure_ascii=False)},logo:'../../assets/home/logo.png',logobw:'../../theme/logo-bw.png'}});</script>
</body>
</html>
'''

def build(d, part, jobs, joins):
    out = os.path.join(ROOT, folder(d, part)); shutil.rmtree(out, ignore_errors=True) if '--clean' in sys.argv else None
    os.makedirs(out + '/assets', exist_ok=True)
    for a in PC.ASSETS: (open(out + '/assets/' + a, 'w', encoding='utf-8').write(english_js(open(os.path.join(PC.SRC_ASSETS, a), encoding='utf-8').read())) if a.endswith('.js') else shutil.copy(os.path.join(PC.SRC_ASSETS, a), out + '/assets/' + a))
    for a in ('i45.css', 'i45.js', 'in45.css', 'in45.js') + (('k3.css',) if KH else ()): shutil.copy(os.path.join(HERE, a), out + '/assets/' + a)
    items, ctx, subs = d[part], {}, []
    for n, x in enumerate(items, 1):
        ctx['say'], ctx['meta'] = [], ''
        body, js = body_of(x, d, part, ctx); sub = x.get('sub') or ctx['meta']; subs.append(sub)
        p = f'{out}/bai-{n}'; os.makedirs(p, exist_ok=True)
        open(p + '/index.html', 'w', encoding='utf-8').write(page(d, part, n, x, items, body, js, sub))
        if x['t'] in ('flash', 'listen', 'dict') or ctx['say']: os.makedirs(p + '/audio', exist_ok=True)
        if x['t'] == 'flash':
            for i, v in enumerate(x['vocab'], 1): jobs += [(v[c], F, f'{p}/audio/{k}{i:02d}.mp3', '-10%') for k, c in (('w', 0), ('d', 2), ('e', 4))]
        for old in set(glob.glob(p + '/audio/a[0-9]*.mp3') + glob.glob(p + '/audio/cue.mp3') + glob.glob(p + '/audio/a????????.mp3')):
            if 'audio/' + os.path.basename(old) not in [f for f, _ in ctx['say']]: os.remove(old)
        jobs += [(t, F if k % 2 else M, f'{p}/{f}', '-10%') for k, (f, t) in enumerate(ctx['say'])]
        if x['t'] == 'listen': lines_audio(jobs, joins, p + '/audio', 'full', x['audio'], .6, RATE(d, x))
        if x['t'] == 'dict':
            for i, s in enumerate(x['segs'], 1): lines_audio(jobs, joins, p + '/audio', f's{i}', s, .6)
            joins.append(([f'{p}/audio/s{i}.mp3' for i in range(1, len(x['segs']) + 1)], p + '/audio/full.mp3', 1.5))
    open(out + '/index.html', 'w', encoding='utf-8').write(hub(d, part, items, subs))
    os.makedirs(out + '/print', exist_ok=True); open(out + '/print/index.html', 'w', encoding='utf-8').write(prints(d, part, items))
    return folder(d, part)

if __name__ == '__main__':
    jobs, joins = [], []
    made = [build(d, p, jobs, joins) for d in DAYS if ONLY in (0, d['day']) for p in (('cls',) if d.get('xl') else ('cls', 'hw'))]
    if '--audio' in sys.argv:
        os.makedirs('/tmp/i45_tts', exist_ok=True); asyncio.run(PC.tts_jobs(jobs))
        for j in joins: concat(*j)
        if KH and not XL: print('tiếng: %d file dùng lại nguyên của khóa 72 Day · %d file thu mới ở các Day cũ (lời đọc đã sửa)' % bakhoa.giu_tieng(ROOT, DAYS72, DAYS, KH))
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'flash', 'apply.py'), *made] + (['--emoji', '/tmp/emo/package/assets'] if os.path.isdir('/tmp/emo/package/assets') else []), check=True)
    english(made)
    if KH: bakhoa.gom_tieng(ROOT, made, KH)   # tiếng của từ khóa trước: chép vào chính trang đó
    check(made)
    print(len(made), 'thư mục,', len(jobs), 'câu audio')
    if '--pdf' in sys.argv:   # PDF booklet đen trắng của cả Day từ trang print/; cần web chạy ở localhost:8123 (python3 -m http.server 8123)
        subprocess.run(['node', os.path.join(HERE, 'pdf.js'), '^(' + '|'.join(made) + ')$'], check=True)
