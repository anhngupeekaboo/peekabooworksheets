"""Bản in của một Day: dựng các khối nội dung nhẹ mực cho in45.js xếp vào trang A4.
part_html(d, 'cls'|'hw') -> html các <section class="ip">, mỗi khối .b không bị cắt ngang; .w = trải hết chiều ngang."""
import hotu
import html, math, random, re, charts
e = lambda s: re.sub(r'&lt;(/?[bu])&gt;', r'<\1>', html.escape(str(s), quote=False))
bold = lambda s: re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', e(s))
strip = lambda s: re.sub(r'<[^>]+>', '', s)
line = lambda n=0: '<i class="ln"' + (f' style="min-width:{n:.0f}mm"' if n else '') + '></i>'
rule = lambda n: '<div class="rl"></div>' * n
B = lambda h, c='': f'<div class="b {c}">{h}</div>'

def chart(c):
    if c['kind'] == 'multi': return ''.join(chart(x) for x in c['charts'])
    x = charts.extra(c, True)
    if x: return f'<div class="ch"><b>{e(c["title"])}</b>{x}</div>'
    D = c['data']; un = c.get('unit', '%'); HUE = ['#8ab8ee', '#f8b493', '#8fdcc6', '#f8d583', '#f6bbd4', '#cfc6e6']
    if c['kind'] == 'pie':
        C, R, a, s = 100, 78, -90.0, ''
        for (n, v, _), h in zip(D, HUE):
            b = a + v * 3.6; m = math.radians((a + b) / 2); p = [C + R * f(math.radians(t)) for t in (a, b) for f in (math.cos, math.sin)]
            s += f'<path d="M{C} {C}L{p[0]:.1f} {p[1]:.1f}A{R} {R} 0 {int(v > 50)} 1 {p[2]:.1f} {p[3]:.1f}Z" fill="{h}" class="hu"/><text x="{C+R*.6*math.cos(m):.0f}" y="{C+R*.6*math.sin(m)+5:.0f}" text-anchor="middle" font-size="14">{v}%</text>'; a = b
        g = f'<div class="pi"><svg viewBox="20 20 160 160">{s}</svg><ul>' + ''.join(f'<li><i style="background:{h}" class="hu"></i>{e(n)}: {v}%</li>' for (n, v, _), h in zip(D, HUE)) + '</ul></div>'
    else:
        mx = max(v for _, v, _ in D); g = '<div class="ba">' + ''.join(f'<span>{e(n)}</span><div><i style="width:{v/mx*80:.0f}%" class="hu"></i>{v}{un}</div>' for n, v, _ in D) + '</div>'
    return f'<div class="ch"><b>{e(c["title"])}</b>{g}</div>'

def qs(Q, key, long=False):
    out = []
    for n, q in enumerate(Q, 1):
        if len(q) == 3 and isinstance(q[1], str):
            o = q[1].split('|'); r = o[0]; random.Random(q[0] + q[1]).shuffle(o); key.append((n, 'ABCDE'[o.index(r)]))
            t = q[0] or 'Which sentence is correct?'; op = ''.join(f'<span><b>{"ABCDE"[i]}</b> {e(x)}</span>' for i, x in enumerate(o)); c = 'op st' if max(map(len, o)) > 22 else 'op'
            out.append(B(f'<b class="n">{n}</b> {e(t)}<div class="{c}">{op}</div>', 'q'))
        elif q[0][0] == '~':
            s = q[0][1:]; w = s.split(); random.Random(s).shuffle(w); key.append((n, s)); out.append(B(f'<b class="n">{n}</b> {e(" / ".join(w))}<div class="rl"></div>', 'q'))
        else:
            a = re.search(r'\[\[(.+?)\]\]', q[0])[1].split('|')[0]; key.append((n, a)); L = line(max(16, len(a) * 2.6))
            out.append(B(f'<b class="n">{n}</b> ' + re.sub(r'\[\[.+?\]\]', lambda m: L, e(q[0])), 'q'))
    return ''.join(out)

ideas = lambda l: '<ul>' + ''.join('<li>' + (f'<b>{e(x.split("|")[0])}</b>{e(x.split("|")[1])}' if '|' in x else e(x)) + '</li>' for x in l) + '</ul>'
def grid(heads, rows, c=''):
    return f'<table class="tb {c}"><thead><tr>' + ''.join(f'<th>{h}</th>' for h in heads) + '</tr></thead><tbody>' + ''.join('<tr>' + ''.join(f'<td>{x}</td>' for x in r) + '</tr>' for r in rows) + '</tbody></table>'
def words(V, n=4):   # bảng từ cắt thành từng khúc nhỏ để tự sang trang, không tràn khi có hơn 14 từ
    return ''.join(B(grid(['Word', 'Meaning', 'Example'], [vrow(w) for w in V[i:i + n]], 'vo' + (' nh' if i else '')), 'w ti') for i in range(0, len(V), n))
H = lambda t: f'<h3 class="b hh">{e(t)}</h3>'
note = lambda t: B(e(t), 'nt')
tf = '<span class="tf"><span>TRUE</span><span>FALSE</span><span>NOT GIVEN</span></span>'
def ins(t, n0=1):
    t = re.sub(r'<button[^>]*>.*?</button>', '', t)
    t = re.sub(r'\{(\d+):abcd\}', '<span class="tf"><span>A</span><span>B</span><span>C</span><span>D</span></span>', t); t = re.sub(r'\{(\d+):abc\}', '<span class="tf"><span>A</span><span>B</span><span>C</span></span>', t); t = re.sub(r'\{(\d+):tf\}', tf, t); t = re.sub(r'\{(\d+):yn\}', tf.replace('TRUE', 'YES').replace('FALSE', 'NO'), t); t = re.sub(r'\{(\d+):no\}', r'<b class="n">\1</b> ', t)
    return re.sub(r'\{(\d+)\}', lambda m: f'<b class="n">{m[1]}</b>{line(20)}', t)
def paras(t): return ''.join(B(p, 'ps') for p in re.findall(r'<p[^>]*>.*?</p>', t, re.S)) or B(t)

def block(b, K):
    k = b['b']; t = b.get('title', '')
    if k == 'drill':
        n0 = b.get('no'); h = f'<div class="b w fs{" f4" if len(b["items"]) == 4 else ""}">' + ''.join(f'<div><b>{f"{n0+j}. " if n0 else ""}{e(f[0])}</b><p class="fo">{e(f[1])}</p><p>{bold(f[2])}</p><p class="nt">{bold(f[3])}</p></div>' for j, f in enumerate(b['items'])) + '</div>'
        if b.get('chart'): h += B(chart(b['chart']), 'w')
        for j, f in enumerate(b['items']):
            key = []; name = f'{f"Formula {n0+j}: " if n0 else ""}{f[0]}'; h += H(name) + qs(f[4], key); K.append((name, key))
        if b.get('mix'): key = []; h += H('Mixed practice') + qs(b['mix'], key); K.append(('Mixed practice', key))
        return h
    if k == 'set':
        key = []; h = H(t) + (B(chart(b['chart']), 'w') if b.get('chart') else '') + qs(b['qs'], key); K.append((t, key)); return h
    if k == 'cloze':
        n = [0]; key = []
        def g(m): n[0] += 1; key.append((n[0], m[1])); return f'<b class="n">{n[0]}</b>{line(22)}'
        x = re.sub(r'\[\[(.+?)\]\]', g, b['text']); K.append((t, key)); return H(t) + B(' &nbsp;·&nbsp; '.join(map(e, b['bank'])), 'w bk') + paras(x).replace('class="b ps"', 'class="b ps cz"')
    if k == 'mcz':
        key = []; rows = []
        for n, (a, _) in enumerate(b['qs'], 1):
            o = a.split('|'); r = o[0]; random.Random(a).shuffle(o); key.append((n, 'ABCD'[o.index(r)] + ' ' + r)); rows.append([f'<b>{n}</b>'] + [f'<b>{"ABCD"[j]}</b> {e(x)}' for j, x in enumerate(o)])
        K.append((t, key)); x = re.sub(r'\{(\d+)\}', lambda m: f'<b class="n">{m[1]}</b>{line(14)}', b['text'])
        return H(t) + note('For each gap, choose the word that fits best: A, B, C or D.') + H(b['name']) + paras(x).replace('class="b ps"', 'class="b ps cz"') + B(grid(['', '', '', '', ''], rows, 'mz'), 'w')
    if k == 'wform':
        n = [0]; key = []
        def g(m):
            if m[1]: return f'<b class="n">0</b> <u>{e(m[3])}</u> <b>{e(m[2])}</b>'
            n[0] += 1; key.append((n[0], m[3].split('|')[0])); return f'<b class="n">{n[0]}</b>{line(24)} <b>{e(m[2])}</b>'
        x = re.sub(r'\[\[(=?)([A-Z]+)>(.+?)\]\]', g, b['text']); K.append((t, key))
        return H(t) + note('Change the word in CAPITALS so that it fits the gap. Write ONE word. Gap 0 is an example.') + H(b['name']) + paras(x).replace('class="b ps"', 'class="b ps cz"')
    if k == 'recap': return H(t) + note(b['tip']) + B(grid(['', 'Formula', 'Example'], [[f'<b>{j}</b>', f'<b>{e(a)}</b><br>{e(f)}', bold(x)] for j, (a, f, x) in enumerate(b['rows'], 1)], 'fbt'), 'w')
    if k == 'ways':
        key = []; out = []; n = 0
        for o, *two in b['rows']:
            for kw, tx, _ in two:
                n += 1; a = re.search(r'\[\[(.+?)\]\]', tx)[1].split('|')[0]; key.append((n, a))
                out.append(B(f'<b class="n">{n}</b> <i>{e(o)}</i><br>' + re.sub(r'\[\[.+?\]\]', lambda m: line(max(22, len(a) * 2.4)), e(tx)) + f' <b>{kw}</b>', 'q'))
        K.append((t, key)); return H(t) + note('Complete the new sentence so that it means the same as the sentence in italics. Use the word in CAPITALS and do not change it. Write 1–5 words.' if all(w == w.upper() for r in b['rows'] for w, _, _ in r[1:]) else 'Read the sentence in italics and the tip in bold. Then complete the better answer. Write ONE word in each gap.') + ''.join(out)
    if k == 'vt': return H(t) + B(grid(['Word', 'Meaning', b['last']], [[f'<b>{e(w)}</b> <small>{e(p)}</small>', f'{e(d)}<br><em lang="vi">{e(v)}</em>', e(s)] for w, p, d, v, s in b['rows']], 'vo'), 'w')
    if k == 'mt':
        P = list(b['pairs']); random.Random(P[0][0]).shuffle(P); K.append((t, [(j, p[0]) for j, p in enumerate(P, 1)]))
        return H(t) + B(' &nbsp;·&nbsp; '.join(e(w) for w in sorted((p[0] for p in P), key=str.lower)), 'w bk') + ''.join(B(f'<b class="n">{j}</b>{line(26)} {e(p[1])}', 'q') for j, p in enumerate(P, 1))
    if k == 'trans':
        key = []; h = H(t) + note('Choose the correct Vietnamese translation.') + re.sub(r'(<b>[A-E]</b>) ([^<]+)', r'\1 <em lang="vi">\2</em>', qs(b['qs'], key)); K.append((t, key)); return h
    if k == 'seg':
        key = []; h = H(t) + note('Listen to each part online, then choose A, B or C.') + qs([r[1:] for r in b['rows']], key); K.append((t, key)); return h
    if k == 'dic':
        n = [0]; key = []
        def g(m): n[0] += 1; key.append((n[0], m[1].split('|')[0])); return f'<b class="n">{n[0]}</b>{line(20)}'
        h = H(t) + note('Listen to each sentence online and write the missing words.') + ''.join(B(re.sub(r'\[\[(.+?)\]\]', g, e(s)), 'q cz') for _, s in b['rows']); K.append((t, key)); return h
    if k == 'chart': return B(chart(b['chart']), 'w')
    if k == 'text': return B(b['html'], 'w')
    if k == 'write':
        st = b.get('steps') or []; h = H(t or 'Writing') + B((f'<div class="{"tf1" if {"flow", "maps"} & set([(b.get("chart") or {}).get("kind")] + [c["kind"] for c in (b.get("chart") or {}).get("charts", [])]) else "tk"}"><div>{b["task"]}' + '</div>' + (chart(b['chart']) if b.get('chart') else '') + '</div>'), 'w')
        if st: h += ''.join(B(f'<b>{e(s[0])}:</b> {bold(s[1])}' + rule(max(1, math.ceil(s[2] / 9))), 'w') for s in st)
        else: h += ''.join(B(rule(2), 'w rr') for _ in range(math.ceil(b['min'] / 20)))
        K.append((t or 'Writing', [('Sample', strip(re.sub(r'</p>\s*<p>', ' ', b['model'])))])); return h + B('<b>Check:</b> ' + ' '.join(f'<span class="ck">☐ {c}</span>' for c in b['check']), 'w nt')
    if k in ('aime', 'dee'):
        hd = ['Question'] + (['Direct answer', 'Explanation', 'Example'] if k == 'dee' else ['A · Answer', 'I · Describe IT', 'M · Talk about ME', 'E · Extend'])
        return H(t) + ''.join(B(grid(hd, [[f'<b>{j}. {e(r[0])}</b>'] + [ideas(c) for c in r[1:len(hd)]]], 'ai' + (' nh' if j > 1 else '')), 'w ti') for j, r in enumerate(b['items'], 1))
    if k == 'cue':
        h = B(f'<div class="cu"><b>{e(b["title"])}</b><br>You should say:<ul>' + ''.join(f'<li>{e(p)}</li>' for p, _ in b['points']) + f'</ul>and explain {e(b["last"])}.</div>', 'w')
        h += B(grid(['You should say', 'Ideas'], [[e(p), ideas(v)] for p, v in b['points']], 'p2'), 'w')
        return h + B(f'<b>{e(b["last"][0].upper() + b["last"][1:])}</b>' + grid(['A · Answer', 'I · Describe IT', 'M · Talk about ME', 'E · Extend'], [[ideas(v) for v in b['aime']]], 'ai a4'), 'w') + B('<b>My notes</b>' + rule(3), 'w')
    if k == 'pron': return H('Pronunciation: ' + t) + note(b['tip']) + B(' &nbsp;·&nbsp; '.join(bold(s[0] if isinstance(s, tuple) else s) for s in b['rows']), 'w') + note(b['try'])
    if k == 'bank':
        return H(t) + note('Cover the examples. Say your own sentence with each formula, then check.') + ''.join(
            H(f'Unit {u} · {lab}') + B(grid(['No.', 'Formula', 'Example'], [[f'<b>{n}</b>', f'<b>{e(a)}</b><br>{e(f)}', bold(x)] for n, a, f, x in fs], 'fbt'), 'w') for u, lab, fs in b['units'])
    if k == 'gram':
        key = []; h = H(t + ' · 5 minutes') + note(b['tip']) + B(grid(['', 'Form', 'Example'], [[f'<b>{e(a)}</b>', bold(f), bold(x)] for a, f, x in b['rows']]), 'w') + qs(b['qs'], key); K.append((t, key)); return h
    if k == 'upgrade':
        K.append(('Better sentences', [(i, strip(x)) for i, (_, x) in enumerate(b['rows'], 1)])); return H('Say it better') + ''.join(B(f'<b class="n">{i}</b> {e(a)}<div class="rl"></div>', 'q') for i, (a, _) in enumerate(b['rows'], 1))
    return ''

def vrow(w):   # một dòng của bảng từ: họ từ dưới từ, collocation dưới câu ví dụ
    f = hotu.of([w[0]]).get(w[0], [[], []])
    fam = '<div class="fa">' + ' · '.join(f'{e(a)} <i>({e(p)})</i> <em lang="vi">{e(v)}</em>' for a, p, v in f[0]) + '</div>' if f[0] else ''
    co = '<div class="fa co">' + ' · '.join(f'{e(a)} <em lang="vi">{e(v)}</em>' for a, v in f[1]) + '</div>' if f[1] else ''
    return [f'<b>{e(w[0])}</b> <small>{e(w[1])}</small>{fam}', e(w[2]), e(w[4]) + co]

def part_html(d, part, title_of):
    out, V = '', None
    for i, x in enumerate(d[part], 1):
        K = []; t = x['t']; wide = ''
        if t == 'flash':
            V = x['vocab']; h = words(V)
        elif t == 'review':
            key = []; h = words(x['vocab']) + H('Check yourself') + note('Cover the table first. Choose the right word or write the missing word.') + qs(x['quiz'], key); K.append(('Word review', key))
        elif t == 'match':
            V = x.get('vocab', V); W = list(V); random.Random(d['day']).shuffle(W); K.append(('Matching', [(j, w[0]) for j, w in enumerate(W, 1)]))
            h = B(' &nbsp;·&nbsp; '.join(e(w) for w in sorted(w[0] for w in V)), 'w bk') + ''.join(B(f'<b class="n">{j}</b>{line(26)} {e(w[2])}', 'q') for j, w in enumerate(W, 1))
        elif t == 'page': h = ''.join(block(b, K) for b in x['blocks'])
        elif t in ('read', 'listen'):
            h = ''.join(block(b, K) for b in x.get('preb') or [])
            if x.get('pre'):
                Q = [(q[0], '|'.join([q[1][q[2]]] + [o for m, o in enumerate(q[1]) if m != q[2]]), '') for q in x['pre']]; key = []; h += H('Warm-up') + qs(Q, key); K.append(('Warm-up', key))
            if t == 'read':
                h += H(x['ptitle']) + paras(re.sub(r'</?span[^>]*>', '', x['text'])) + H(x['qtitle']) + note(strip(x['rub'])); s = x['qs']
                for c in re.split(r'(?=<div class="tfq">)|(?=<h3>)', s):
                    if c.strip(): h += B(ins(c), 'q' if 'tfq' in c[:20] else '')
            else: h += H('Listen and complete') + note(('Listen ONCE only. ' if True else '') + strip(x['rub'])) + B(ins(x['form']))
            K.append((x.get('qtitle', 'Answers') if t == 'listen' else 'Answers', [(j, a[0]) for j, a in enumerate(x['ans'], 1)]))
            h += ''.join(block(b, K) for b in x.get('postb') or [])
        else:
            n = [0]; key = []; h = note('Listen and write the missing words.')
            def g(m): n[0] += 1; key.append((n[0], m[1].split('|')[0])); return f'<b class="n">{n[0]}</b>{line(22)}'
            for s in x['segs']: h += B(' '.join(re.sub(r'\[\[(.+?)\]\]', g, e(l[1])) for l in s), 'q cz')
            K.append(('Dictation', key))
        ky = ''.join(f'<div class="b ky"><b>{e(a)}</b> ' + ' '.join(f'<span><b>{n}</b> {e(v)}</span>' for n, v in l) + '</div>' for a, l in K)
        out += f'<section class="ip" data-n="{i}"><h2>{i}. {e(title_of(x))}</h2>{h}<div class="key">{ky}</div></section>\n'
    return out
