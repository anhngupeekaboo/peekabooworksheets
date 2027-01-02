"""Đọc bài soạn dạng chữ (k<khóa>/dNN.txt) thành dữ liệu mà build.py dựng ra trang web.
Mỗi file là một Day. Dòng đầu: «# số | tên Day | Boo | trang sách», rồi các dòng «mins», «path», «book», «app».
Mỗi phần bắt đầu bằng @: @flash, @use, @page, @read, @listen, @bank (trên lớp); sau dòng @hw là bài về nhà; @partc, @dict.
Trong @page, mỗi khối bắt đầu bằng +. Câu hỏi: «câu [[đáp án|đáp án khác]] :: giải thích», «câu ___ :: đúng|sai|sai :: giải thích», «~câu hoàn chỉnh. :: giải thích».
Trong bài đọc, {{3 câu chứa đáp án}} đánh dấu chỗ có đáp án câu 3. Câu hỏi của bài đọc, bài nghe tự đánh số:
T/Y = True/False hoặc Yes/No, C = chọn A B C (D), M = điền chữ cái, P/N/R = đoạn, gạch đầu dòng, HTML có ô trống, H = tiêu đề."""
import re, importlib
import khoa, plans

BY = {}      # từ -> dòng từ vựng của khóa này
FAM = {}
PICS = {}

def _q(l, w):
    p = [x.strip() for x in l.split(' :: ')]
    assert len(p) in (2, 3), (w, 'câu hỏi viết sai', l)
    if len(p) == 2: assert l[0] == '~' or p[0].count('[[') == 1, (w, 'câu hỏi viết sai', l)
    else: assert '|' in p[1], (w, l)
    return tuple(p)

IDEA = lambda s: [x.strip().replace(' | ', '| ') if '| ' in x else x.strip() for x in s.split(' // ')]
PARA = lambda ls: ''.join(l if l.startswith('<') else f'<p>{l}</p>' for l in ls)

def _items(lines, keys, w):
    """bảng Speaking: Q câu hỏi, rồi mỗi cột một dòng, S câu mẫu"""
    out, cur = [], None
    for l in lines:
        k, _, v = l.partition(' ')
        if k == 'Q': cur = [v]; out.append(cur)
        elif k == 'S': cur.append(v)
        else: assert k == keys[len(cur) - 1], (w, 'sai cột', l); cur.append(IDEA(v))
    assert all(len(x) == len(keys) + 2 for x in out), (w, 'thiếu cột', [x[0] for x in out if len(x) != len(keys) + 2])
    return [tuple(x) for x in out]

def _form(lines, w):
    """phần câu hỏi của bài đọc, bài nghe -> html, ans, ex"""
    h, ans, ex, ul = '', [], [], False
    def gaps(s, x):
        def g(m): ans.append(m[1].split('|')); return '{%d}' % len(ans)
        n = len(ans); s = re.sub(r'\[\[(.+?)\]\]', g, s); x = [t.strip() for t in x.split(' ;; ')] if x else []
        assert len(ans) - n == len(x), (w, 'số giải thích', s, len(ans) - n, len(x)); ex.extend(x); return s
    for l in lines:
        k, _, v = l.partition(' ')
        if k != 'N' and ul: h += '</ul>'; ul = False
        if k == 'H': h += f'<h3>{v}</h3>'; continue
        if k == 'S': f, *a = v.split(); h += getattr(plans, f)(*map(int, a)); continue   # bản đồ, sơ đồ vẽ sẵn: S tên số số
        if k in 'PNR' and len(k) == 1:
            s, _, x = v.partition(' :: '); s = gaps(s, x)
            if k == 'N':
                if not ul: h += '<ul class="notes">'; ul = True
                h += f'<li>{s}</li>'
            else: h += f'<p>{s}</p>' if k == 'P' else s
            continue
        p = [x.strip() for x in v.split(' :: ')]; assert len(p) == 3 and k in 'TYCM', (w, 'câu hỏi viết sai', l); ans.append([p[1]]); ex.append(p[2]); n = len(ans)
        if k == 'T': assert p[1] in ('TRUE', 'FALSE', 'NOT GIVEN'), (w, l); h += f'<div class="tfq"><p>{{{n}:no}} {p[0]}</p>{{{n}:tf}}</div>'
        if k == 'Y': assert p[1] in ('YES', 'NO', 'NOT GIVEN'), (w, l); h += f'<div class="tfq"><p>{{{n}:no}} {p[0]}</p>{{{n}:yn}}</div>'
        if k == 'M': assert re.fullmatch(r'[A-L]|[ivx]+', p[1]), (w, l); h += f'<p>{{{n}}} {p[0]}</p>'
        if k == 'C':
            o = [x.strip() for x in p[0].split(' | ')]; m = len(o) - 1; assert m in (3, 4) and p[1] in 'ABCD'[:m], (w, l)
            h += f'<div class="tfq mc"><p>{{{n}:no}} {o[0]}</p><p>' + '<br>'.join(f'{c}. {t}' for c, t in zip('ABCD', o[1:])) + f'</p>{{{n}:{"abcd"[:m]}}}</div>'
    return h + ('</ul>' if ul else ''), ans, ex

def _block(head, lines, C, w):
    k, _, rest = head.partition(' '); a = [x.strip() for x in rest.split(' | ')] if rest else []
    opt = {x.split('=', 1)[0]: x.split('=', 1)[1] for x in a if re.match(r'(chart|cls|t1|t2|r2)=', x)}; a = [x for x in a if not re.match(r'(chart|cls|t1|t2|r2)=', x)]
    b = {'b': k}
    if 'chart' in opt: b['chart'] = C[opt['chart']]
    if k == 'drill':
        items, mix, cur = [], [], None
        for l in lines:
            if l == '* MIX': cur = mix
            elif l.startswith('* '):
                f = [x.strip() for x in l[2:].split(' | ')]; assert len(f) == 4, (w, l); f[0], f[1] = (x.replace('**', '') for x in f[:2]); cur = []; items.append((*f, cur))
            else: cur.append(_q(l, w))
        assert all(len(x[4]) == 10 for x in items), (w, [(x[0], len(x[4])) for x in items]); b.update(items=items, **{x: opt[x] for x in ('t1', 't2', 'r2') if x in opt})
        if mix: assert 10 <= len(mix) <= 20, (w, 'mix', len(mix)); b['mix'] = mix
    elif k == 'set': b.update(tag=a[0], title=a[1], qs=[_q(l, w) for l in lines]); b['title'] = re.sub(r' · \d+ questions$', '', b['title']) + f' · {len(b["qs"])} questions'; b.update({'r': a[2]} if len(a) > 2 else {})
    elif k == 'cloze':
        t = PARA(lines); g = re.findall(r'\[\[(.+?)\]\]', t); assert len(set(g)) == len(g), (w, 'từ lặp', g); b.update(tag=a[0], title=f'{a[1]} · {len(g)} gaps', bank=sorted(g, key=str.lower), text=t)
    elif k == 'write':
        b.update(tag=a[0], title=a[1], min=int(a[2]), steps=[], check=[]); m = []; t = []
        for l in lines:
            if m or l == 'MODEL': m.append(l)
            elif l.startswith('STEP '): s = re.split(r'\s*\|\s*', l[5:]); b['steps'].append((s[0], s[1], int(s[2])))
            elif l.startswith('CHECK '): b['check'] = [x.strip() for x in l[6:].split(' | ')]
            else: t.append(l)
        b.update(task=PARA(t), model=PARA(m[1:])); assert b['steps'] and b['check'] and sum(s[2] for s in b['steps']) == b['min'], (w, 'steps', sum(s[2] for s in b['steps']), b['min'])
    elif k in ('aime', 'dee'): b.update(title=a[0], items=_items(lines, ['A', 'I', 'M', 'E'] if k == 'aime' else ['D', 'Ex', 'Eg'], w))
    elif k == 'cue':
        b.update(title=a[0], points=[]); x = {}
        for l in lines:
            q, _, v = l.partition(' ')
            if 'sample' in b and q not in ('S', 'P', 'L') or q not in ('S', 'P', 'L', *'AIME'): b['sample'] += '\n' + l; continue   # đoạn 2, 3… của bài mẫu
            if q == 'P': p, _, i = v.partition(' :: '); b['points'].append((p, IDEA(i)))
            elif q == 'L': b['last'] = v
            elif q == 'S': b['sample'] = b['sample'] + '\n' + v if 'sample' in b else v
            else: x[q] = IDEA(v)
        b['aime'] = tuple(x[q] for q in 'AIME')
    elif k == 'gram':
        b.update(title=a[0], tip=a[1].replace('**', ''), rows=[(lambda r: (r[0].replace('**', ''), *r[1:]))([x.strip() for x in l[2:].split(' | ')]) for l in lines if l.startswith('r ')], qs=[_q(l, w) for l in lines if not l.startswith('r ')]); assert all(len(r) == 3 for r in b['rows']), w
    elif k == 'pron': b.update(title=a[0], tip=a[1].replace('**', ''), **{'try': a[2].replace('**', '')}, rows=lines)
    elif k == 'ways':
        b.update(tag='Step 3' if not a else a[0], title='Say it two other ways', rows=[]); cur = None
        for l in lines:
            if l.startswith('o '): cur = [l[2:]]; b['rows'].append(cur)
            else: p = tuple(x.strip() for x in l.split(' :: ')); assert len(p) == 3 and '[[' in p[1], (w, l); cur.append(p)
        assert all(len(r) == 3 for r in b['rows']), (w, b['rows'])
    elif k in ('mcz', 'wform'):
        x = [l[2:] for l in lines if l.startswith('- ')]; t = PARA(l for l in lines if not l.startswith('- '))
        if k == 'mcz': b.update(tag='Part A', title=f'Multiple-choice cloze · {len(x)} gaps', name=a[0], text=t, qs=[tuple(y.strip() for y in l.split(' :: ')) for l in x])
        else: b.update(tag='Part B', title=f'Word formation · {len(x)} gaps', name=a[0], text=t, ex=x)
    elif k == 'text': b['html'] = '\n'.join(lines)
    elif k == 'timer': b.update({'mins': int(a[0])} if a else {})
    elif k == 'upgrade': b.update(title=a[0] if a else '', rows=[tuple(x.strip().replace('**', '') for x in l.split(' => ')) for l in lines])
    elif k == 'chart': pass
    else: raise SystemExit(f'{w}: khối lạ {k}')
    return b

def _vocab(lines, w, old):
    V = []; n = 0
    for l in lines:
        if l.startswith('old '):
            for x in l[4:].split(', '): v = BY.get(x) or old.get(x); assert v, (w, 'chưa học từ này:', x); V.append(v); n += 1
            continue
        p = [x.strip() for x in l.split(' | ')]; assert len(p) == 9, (w, 'dòng từ vựng', len(p), l)
        assert p[0] not in BY and p[0] not in old, (w, 'trùng từ cũ', p[0]); V.append(p[:6]); BY[p[0]] = p[:6]
        PICS[p[0]] = p[6]; FAM[p[0]] = tuple('' if x == '-' else x for x in p[7:9])
        assert all(x.count(' = ') == 1 for t in FAM[p[0]] if t for x in t.split(' · ')), (w, 'họ từ', l)
    return V, n

def load(path, C, unit, old):
    ls = [l.rstrip() for l in open(path, encoding='utf8')]; ls = [l for l in ls if l.strip() and not l.startswith('//')]
    h = [x.strip() for x in ls[0][2:].split(' | ')]; d = {'day': int(h[0]), 'title': h[1], 'en': h[1], 'boo': h[2], 'pages': h[3], 'unit': unit, 'cls': [], 'hw': []}
    i = next(j for j, l in enumerate(ls) if l[0] == '@'); part = 'cls'
    for l in ls[1:i]:
        k, _, v = l.partition(' ')
        d[k] = [int(x) for x in v.split()] if k == 'mins' else [x.strip() for x in v.split(' | ')] if k == 'path' else v
    secs = []
    for l in ls[i:]:
        if l[0] == '@': secs.append((l, []))
        else: secs[-1][1].append(l)
    for s, body in secs:
        k, _, rest = s[1:].partition(' '); a = [x.strip() for x in rest.split(' | ')] if rest else []; w = f'Day {d["day"]} {s[:60]}'
        if k == 'hw': part = 'hw'; continue
        if k == 'flash':
            V, n = _vocab(body, w, old); d[part].append({'t': 'flash', 'vocab': V, 'topic': a[0], 'old': n}); d['V'] = V; continue
        if k == 'use':
            v, df, ex, vi = a; q = [_q(l, w) for l in body]; assert len(q) == 10, (w, len(q))
            d[part].append({'t': 'page', 'boo': 'spell', 'group': 'Vocabulary', 'title': 'Vocabulary – Use the words', 'sub': 'Word families and collocations of today’s words · 10 questions', 'say': 'Good words travel with friends. Learn the friends, too!', 'blocks': [
                {'b': 'text', 'html': f'<div class="pv"><b>💡 Phrasal verb of the day</b><p><strong>{v}</strong> <em lang="vi">{vi}</em></p><p>= {df}</p><p><i>{ex}</i></p></div>'},
                {'b': 'set', 'tag': 'Use it', 'title': 'Use the words · 10 questions', 'r': '👉 Questions 1–4: choose the word that goes with the other words. Questions 5–8: choose the right form. Questions 9–10: change the word in CAPITALS.', 'qs': q, 'cls': ' o2'}]}); d['use'] = q; continue
        if k == 'partc':
            q = [_q(l, w) for l in body]; assert len(q) == 10, (w, len(q)); p = next(x for x in d['hw'] if x['t'] == 'page'); p['sub'] += ' · word families'
            p['blocks'].append({'b': 'set', 'tag': 'Part C', 'title': 'Word families · 10 questions', 'r': '🔤 Questions 1–5: change the word in CAPITALS so that it fits the gap. Questions 6–10: choose the word that goes with the other words.', 'qs': q, 'cls': ' o2'}); continue
        if k == 'dict':
            seg = [[[x.split(': ', 1)[0], x.split(': ', 1)[1]] for x in l.split(' // ')] for l in body]; assert not {y[0] for l in seg for y in l} - khoa.CO_GIONG, (w, 'chưa có giọng', seg); d[part].append({'t': 'dict', 'title': a[0], 'segs': seg}); continue
        if k == 'bank': d[part].append({'t': 'page', 'bank': 1, 'boo': 'tick', 'group': 'Formula bank', 'title': 'Formula bank', 'sub': '', 'say': a[0], 'blocks': [{'b': 'bank'}, {'b': 'set', 'tag': 'Step 2', 'title': f'Which formula do you need? · {len(body)} questions', 'qs': [_q(l, w) for l in body]}]}); continue
        if k == 'page':
            assert len(a) == 5, (w, len(a)); x = dict(zip(('boo', 'group', 'title', 'sub', 'say'), a), t='page', blocks=[]); bs = []
            for l in body:
                if l.startswith('+ '): bs.append((l[2:], []))
                else: bs[-1][1].append(l)
            x['blocks'] = [_block(q, z, C, w) for q, z in bs]; d[part].append(x); continue
        assert k in ('read', 'listen'), s
        tm = int(a.pop(0)) if a[0].isdigit() else 0; assert len(a) == 4, (w, len(a)); x = dict(zip(('group', 'title', 'sub', 'say'), a), t=k, pre=[]); f, txt = [], []; cur = None
        for l in body:
            q, _, v = l.partition(' ')
            if cur is None and q in ('rub', 'post', 'qtitle', 'ptitle'): x[q] = v
            elif cur is None and q == 'pre':
                p = [y.strip() for y in v.split(' :: ')]; o = p[1].split('|'); r = o[0]; import random; random.Random(p[0]).shuffle(o); x['pre'].append([p[0], o, o.index(r), p[2]])
            elif l == '---': cur = f if cur is None else txt
            else: cur.append(l)
        x['ans'], x['ex'] = [], []; form, x['ans'], x['ex'] = _form(f, w)
        if tm: x['timer'] = tm
        if k == 'listen': x['form'] = form; x['audio'] = [l.split(': ', 1) for l in txt]; assert all(len(l) == 2 for l in x['audio']), (w, [l for l in x['audio'] if len(l) != 2]); assert not {l[0] for l in x['audio']} - khoa.CO_GIONG, (w, 'chưa có giọng', {l[0] for l in x['audio']} - khoa.CO_GIONG)
        else:
            x['qs'] = form; t = '\n'.join(f'<p><b>{l[1]}</b> &nbsp;{l[4:]}</p>' if re.match(r'\[[A-K]\] ', l) else (l if l.startswith('<') else f'<p>{l}</p>') for l in txt)
            while re.search(r'\{\{\d+ ', t):
                t, n = re.subn(r'\{\{(\d+) ((?:(?!\{\{|\}\}).)*)\}\}', r'<span class="ev" data-q="\1">\2</span>', t); assert n, (w, 'dấu {{ }} không khớp')
            assert '{{' not in t and '}}' not in t, w; x['text'] = t
        d[part].append(x)
    if d.get('V') and not d.get('nomatch'): d['hw'].append({'t': 'match', 'vocab': d['V'], 'title': 'Matching game', 'sub': 'Match today’s words with their meanings', 'say': 'Do you still remember today’s words? Match them one more time!'})
    return d
