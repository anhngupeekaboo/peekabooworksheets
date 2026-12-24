"""Bài tập cho Day ôn, Day thi nói, Day thi thử (trước đây để trống) của GRF, Flyers C, KET, PET, Movers, Flyers A.
Mỗi Day: thẻ từ vựng, trò chơi từ vựng, ngữ pháp, viết câu, hỏi đáp Speaking, nghe điền từ.
Từ vựng lấy từ các Day trước trong khoá (vocab.py), hỏi đáp và bài nghe lấy từ kịch bản nói mẫu, ngữ pháp soạn theo lesson plan (data/*.txt).
Dùng: python3 tools/onday/build.py [thư mục Day ...]   (cần /mnt/project-files/kids-posters/scripts, chạy xong thì chạy lpweb_extra.py, lpweb.py)"""
import glob, html, importlib.util, json, os, random, re, shutil, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..', '..'))
sys.path.insert(0, HERE)
import vocab
sys.path.insert(0, os.path.join(ROOT, 'tools', 'movers24'))
sp = importlib.util.spec_from_file_location('m24', os.path.join(ROOT, 'tools', 'movers24', 'build.py'))
M = importlib.util.module_from_spec(sp); sp.loader.exec_module(M)
P = M.P
SCR = os.environ.get('SCRIPTS', '/mnt/project-files/kids-posters/scripts')
JD = json.load(open(os.path.join(ROOT, 'office', 'days.json'), encoding='utf-8'))
KIDS = r'(movers|flyers)-[abc]-day'   # các cấp này nằm ở kids/<cấp>/day<N>/


def name(slug):
    n = slug.replace('-24', '').replace('-2026', '').replace('pet-compact', 'pet').upper().replace('-', ' ')
    for a, b in (('STARTERS', 'Starters'), ('MOVERS', 'Movers'), ('FLYERS', 'Flyers')): n = n.replace(a, b)
    return n
def place(d):
    """thư mục Day trong repo, và số cấp thư mục tính tới gốc"""
    m = re.match(r'(movers-[abc]|flyers-a)-day(.+)$', d)
    return (f'kids/{m[1]}/day{m[2]}', 3) if m else (d, 1)


def data():
    D, cur = {}, None
    for f in sorted(glob.glob(os.path.join(HERE, 'data', '*.txt'))):
        for no, l in enumerate(open(f, encoding='utf-8'), 1):
            l = l.strip()
            if not l or l.startswith('//'): continue
            if l.startswith('== '):
                d, t, qa, au, v = [x.strip() for x in l[3:].split('|')]; assert d not in D, d
                cur = D[d] = {'title': t, 'qa': qa, 'au': au, 'voc': v, 'g': [], 's': [], 'Q': [], 'L': [], 'V': []}; continue
            if l[0] == '?':
                o = l.split(' => ')[1].split(' :: ')[0].split(' / '); assert len(o) == 3 and sum(x.strip()[0] == '*' for x in o) == 1 and len({x.strip(' *') for x in o}) == 3, (f, no, l)
                cur['g'].append(l)
            elif l[0] in '>_': cur['s'].append(l)
            elif l[:2] == 'V ': w = [x.strip() for x in l[2:].split('|')]; assert len(w) == 3, (f, no, l); cur['V'].append((*w, ''))
            elif l[:2] == 'Q ': cur['Q'].append([x.strip() for x in l[2:].split('|')])
            elif re.match(r'L [WGB]: ', l): cur['L'].append((l[2], l[5:]))
            else: raise SystemExit((f, no, l))
    return D


def scripts():
    S = {}
    for f in glob.glob(SCR + '/video-scripts-*.json'):
        for x in json.load(open(f, encoding='utf-8')): S.setdefault(re.sub(r'\s*2027|\s*- SAMPLE VIDEO', '', x['video']).strip(), []).extend(x['lines'])
    for x in json.load(open(os.path.join(ROOT, 'kids', '_src', 'speaking_24.json'), encoding='utf-8')): S[f"S24 {x['unit']} - {x['title'].split(' ·')[0]}"] = x['lines']
    return S
def script(S, key, prefer):
    """kịch bản theo tên đầy đủ, hoặc theo cấp + phần thi hợp với dạng bài"""
    ks = [k for k in S if k == key or k.startswith(key + ' ') or k.startswith(key + ' -')]
    for p in prefer:
        for k in ks:
            if p in k: return [dict(l, text=l['text'].replace('’', "'").strip()) for l in S[k]]
    if ks: return [dict(l, text=l['text'].replace('’', "'").strip()) for l in S[ks[0]]]
    raise SystemExit('không có kịch bản ' + key)


def pairs(L):
    """câu hỏi của người này, câu trả lời đầu tiên của người kia"""
    out, seen = [], set()
    for a, b in zip(L, L[1:]):
        q, r = a['text'], b['text']
        if not (q.endswith('?') or q.startswith(('Tell me', 'Please tell'))) or a.get('speaker') == b.get('speaker'): continue
        if len(r) > 95 or r in seen or q in {x[0] for x in out} or r.endswith('?') or len(q) > 110 or r.endswith(',') or re.search(r'pictures?\b|photograph|What about|^So,|^You.re right', q): continue
        short = len(r.split()) < 4
        out.append([q, r, short]); seen.add(r)
    yn = [x for x in out if x[2]]   # "Yes, I do." khớp nhiều câu hỏi: chỉ giữ tối đa một câu ngắn
    out = [x[:2] for x in out if not x[2]] + ([yn[0][:2]] if yn and len(out) - len(yn) < 8 else [])
    return out[:8]


STOP = set('''about there their these those would could should because really which where think always often usually sometimes with have what when this that your from they them were does doing going want like very much more most also some
then than here into just only other another every both after before while might yes hello thank goodbye picture different good great look looking pictures differences miss know people things thing something anything everything excellent
right sure agree back come been being will well make made want wants take takes took said says tell talk talking together first last next favourite many never ever lots both each called too say why not the are not isn don doesn didn how can has had got get his her she him our who one two see let put show now any having being years year'''.split())
def gaps(L, seed, seen, size=12, short=4):
    """chọn đoạn liền nhau 8–12 câu, mỗi câu một chỗ trống là từ có nghĩa, không lặp trong bài"""
    L = [l for l in L if not re.match(r'(?i)(hello|hi,|goodbye|thank you|excellent|very good|well done|i have some questions|i.d like to ask)', l['text'])]
    who = {}
    def vo(s):
        if s.startswith('Miss') or s == 'Teacher': return 'W'
        if s == 'Ben': return 'B'
        if s in ('Student',) or not s: return 'G'
        return 'G'
    L0 = L; L = L[:size]
    while L and L[-1]['text'][-1] in '?,': L.pop()
    full = ' '.join(l['text'] for l in L).lower(); out, used, say = [], [], []
    for l in L:
        v = vo(l.get('speaker', '')); t = l['text']; say.append((v, t)); c = []
        for m in re.finditer(r"[A-Za-z][a-z']+", t):
            w = m[0]
            if len(w) < short or w.lower() in STOP or "'" in w or (w[0].isupper() and m.start() > 0) or m.start() == 0 or w.lower() in used: continue
            if len(re.findall(rf'\b{w.lower()}\b', full)) > 1: continue
            c.append((w.lower() in seen, len(w), -m.start(), m))
        if c and len(used) < 9 and not (v == 'W' and len(L) > 9 and '?' in t and len(t) < 30):
            m = max(c, key=lambda x: x[:3])[3]; used.append(m[0].lower()); t = f'{t[:m.start()]}[{m[0]}]{t[m.end():]}'
        out.append((v, t))
    if len(used) < 7 and size < 26: return gaps(L0, seed, seen, size + 7, 3)   # kịch bản Starters câu rất ngắn: lấy đoạn dài hơn
    return say, out


SELF = set()
def pool(spec):
    """từ của các Day trong khoảng: chia đều cho từng Day; bỏ bài ôn sau khi thi (tránh lộ đề)"""
    k, r = spec.rsplit(':', 1); k, _, u = k.partition('/'); a, b = map(int, r.split('-')); out = []
    for x in JD[k]:
        n = [int(z) for z in re.findall(r'\d+', x['d'])]
        if x.get('a') or u and x.get('u') != u or n[0] < a or n[-1] > b or re.search(r'(?i)mock', x['t']): continue
        if (x.get('p') or f"{k}-day{x['d']}/")[:-1] in SELF: continue   # chính các Day ôn này
        w = vocab.words((x.get('p') or f'kids/{k}/day{x["d"]}/').rstrip('/'))
        w = [z for z in w if len(z[0]) < 22 and len(z[0].split()) <= 3 and z[1] and vocab.VI.search(z[2])]
        if w: out.append(w)
    return out
def pick(W, n, seed):
    R = random.Random(seed); W = [R.sample(w, len(w)) for w in W]; out, seen = [], set()
    while len(out) < n and any(W):
        for w in W:
            while w:
                z = w.pop(0); k = re.sub(r'^(a|an|the) ', '', z[0].lower()); k2 = re.sub(r'(es|s)$', '', k)
                if k2 not in seen: seen.add(k2); out.append((k if z[0][0].islower() or z[0].split()[0] in ('A', 'The') else z[0], z[1], z[2], z[3])); break
            if len(out) == n: break
    return out
def examples(W, seed):
    """câu ví dụ của thẻ từ → điền từ (chỉ khi câu có đúng từ đó, mỗi câu một từ khác nhau)"""
    out = []
    for w, d, vi, ex in W:
        m = re.search(rf'\b{re.escape(w)}\b', ex or '')
        if not re.match(r'[A-Z].*[.!?]$', ex or '') or re.search(r'(?i)\bcolour (the|her|his)|^draw |determiner|the final|bring a baseball|^(she|he).s on the|this picture', ex): continue
        if m and len(ex) < 90 and len(ex.split()) >= 4: out.append({'q': html.escape(ex[:m.start()] + '_' + ex[m.end():], quote=False), 'a': w})
    return out[:7]


def g_page(d, day, n, N, title, tag, boo, desc, bs, up):
    s = M.g_page(day, n, N, title, tag, boo, desc, bs)
    return s if up == 1 else s.replace('../../', '../' * (up + 1)).replace("'audio/" , "'audio/")


def main():
    D = data(); SELF.update(D); S = scripts(); only = sys.argv[1:]; todo = {}; tts = []; flash = []
    for d, c in D.items():
        if only and d not in only: continue
        slug, day = re.match(r'(.+)-day([\d-]+)$', d).groups(); out, up = place(d); NM = name(slug)
        M.NAME = NM; P.NAME = {slug: NM}; P.lvname = lambda level, NM=NM: NM; seed = d
        W = pool(c['voc']) if c['voc'] != '-' else []; pk = c['V'] or pick(W, 16, seed); assert len(pk) >= 14, (d, len(pk))
        pages, bs = [], []
        cards = [{'a': {'t': w}, 'b': {'t': f'{de} – {vi}' if de and vi else de or vi}} for w, de, vi, _ in pk]
        pages.append(('Flashcards – Review words', 'flash', f'{len(cards)} thẻ', cards))
        wp = M.words_page(sum(map(int, re.findall(r'\d+', day))), [{'a': {'t': w}, 'b': {'t': (de or vi) + ' – '}} for w, de, vi, _ in pk])
        ex = examples(pick(W, 60, seed + 'x'), seed)
        if len(ex) >= 5: wp.insert(len(wp) - (wp[-1]['t'] == 'ws'), {'t': 'bank', 'h': f"Part {sum(b['t'] != 'ws' for b in wp) + 1}. Complete the sentences", 'words': random.Random(d).sample([x['a'] for x in ex], len(ex)), 'items': ex})
        pages.append(('Word games – Review words', 'pairs', 'Trò chơi từ vựng', wp, 'Word games', 'Nối tranh, giải ô chữ, xếp chữ cái, điền từ vào câu, rồi chơi tìm từ ẩn.'))
        b, tag = M.g_section({'title': 'x', 'ls': list(enumerate(c['g']))}); pages.append(('Grammar review', 'gram', 'Ngữ pháp', b, 'Grammar', 'Đọc câu và chọn đáp án đúng.'))
        assert c['s'], d; typ = c['s'][0][0]; b, tag = M.g_section({'title': 'x', 'ls': list(enumerate(c['s']))})
        if typ == '_':   # gợi ý trong ngoặc đi sau câu
            for x in b[0]['items']: x['q'] = re.sub(r' \(([^()]*)\)$', r' <small>(\1)</small>', x['q'])
        pages.append(('Make sentences' if typ == '>' else 'Complete the sentences', 'write', 'Viết câu' if typ == '>' else 'Điền một từ', b, 'Writing', M.DESC[tag] if typ == '>' else 'Đọc câu rồi gõ một từ vào chỗ trống. Chú ý gợi ý trong ngoặc.'))
        q = c['Q'] or pairs(script(S, c['qa'], ['ASK AND ANSWER', 'PART 1 ', 'PART 4', 'INFORMATION', '']))
        if len(q) < 5 and not c['Q']:   # phần này ít câu hỏi: thêm từ các phần khác cùng cấp
            base = c['qa'].split(' - ')[0]
            for k in S:
                if k.startswith(base + ' ') and len(q) < 8: q += [x for x in pairs(script(S, k, [''])) if x[0] not in {y[0] for y in q} and x[1] not in {y[1] for y in q}]
        assert len(q) >= 5, (d, len(q)); e = lambda t: html.escape(t, quote=False)
        pages.append(('Speaking – Questions and answers', 'speak', 'Luyện nói', [{'t': 'note', 'html': '🗣 Nối câu hỏi với câu trả lời đúng. Làm xong, đọc to từng câu hỏi rồi trả lời bằng ý của mình.'}, {'t': 'match', 'txt': 1, 'one': 1, 'pairs': [[e(a), b] for a, b in q[:8]]}], 'Speaking', 'Bấm câu trả lời trong khung rồi bấm vào chỗ trống dưới câu hỏi đúng.'))
        known = {w[0].lower() for g in W for w in g}
        if c['L']: say = [(v, re.sub(r'[\[\]]', '', t)) for v, t in c['L']]; tx = c['L']
        else: say, tx = gaps(script(S, c['au'], ['PART 2', 'PART 1', 'PART 3', '']), d, known)
        ws = [x for _, t in tx for x in re.findall(r'\[([^\]]+)\]', t)]; assert len(ws) >= 5 , (d, len(ws))
        dis = [w[0] for g in W for w in g if re.fullmatch('[a-z]{4,10}', w[0]) and w[0] not in ' '.join(t for _, t in tx)]; words = ws + random.Random(d).sample(dis, min(2, len(dis)))
        random.Random(d + 'w').shuffle(words); NAMEV = {'W': '👩‍🏫', 'G': '👧', 'B': '👦'}
        c['say'] = say
        pages.append(('Listening – Complete the conversation', 'listen', 'Bài nghe', [{'t': 'bank', 'au': d, 'words': words, 'text': [NAMEV[v] + ' ' + e(t) for v, t in tx]}], 'Listening', 'Nghe đoạn nói mẫu rồi điền từ vào chỗ trống. Có thể nghe lại nhiều lần.'))
        todo[d] = (slug, day, out, up, NM, c, pages)
    M.audio({d: x[5] for d, x in todo.items()})   # grf/nghe/<mã>.mp3
    for d, (slug, day, out, up, NM, c, pages) in todo.items():
        M.NAME = NM; P.NAME = {slug: NM}; P.lvname = lambda level, NM=NM: NM
        full = os.path.join(ROOT, out)
        if os.path.isdir(full): shutil.rmtree(full)   # thư mục do chính script này sinh
        rows = []; N = len(pages); lab = day.replace('-', '–')
        for n, p in enumerate(pages, 1):
            if p[1] == 'flash': h = P.ww_page(slug, day, n, N, p[0], 'flash', p[3], len(p[3])); h = h if up == 1 else h.replace('../../', '../' * (up + 1)); rows.append((p[0], p[2], 'flash'))
            else:
                bs = p[3]
                for b in bs:
                    if b.get('au'): b['au'] = '../' * (up + 2) + 'grf/nghe/' + c['f']
                h = g_page(d, lab, n, N, p[0], p[4], p[1], p[5], bs, up) if up == 1 else M.g_page(lab, n, N, p[0], p[4], p[1], p[5], bs)
                if up > 1:
                    i = h.index('G.page('); j = h.index('</script>', i); h = h[:i].replace('../../', '../' * (up + 1)) + h[i:j] + h[j:].replace('../../', '../' * (up + 1))
                k = M.count(bs); rows.append((p[0], f'{p[2]} · {k} câu', p[1]))
            os.makedirs(f'{full}/bai-{n}'); open(f'{full}/bai-{n}/index.html', 'w', encoding='utf-8').write(h)
        h = P.hub(slug, day, c['title'], rows)
        h = h.replace('<span class="y26">2026</span>', '<span class="y26">2026</span>' if '2026' in slug else '<span class="y26">24 lessons</span>' if '-24' in slug else '').replace('<p>Lộ trình 2026 · giáo trình Prepare</p>', '<p>Ôn từ vựng, ngữ pháp và luyện nói</p>')
        pic = next(x for x in ('starters', 'movers', 'flyers', 'pet', 'ket') if x in slug)
        h = re.sub(r'(theme/boo/)\w+(\.png" alt=""></div>\n</div></header>)', rf'\g<1>{pic}\2', h)
        if up > 1: h = re.sub(r'(href|src)="\.\./', rf'\1="' + '../' * up, h)
        open(f'{full}/index.html', 'w', encoding='utf-8').write(h); flash.append(out)
        print(d, N, 'bài ·', c['title'], '·', [r[1] for r in rows][1:])
    r = subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'flash', 'apply.py'), *flash], capture_output=True, text=True, cwd=ROOT); print(r.stdout[-600:], r.stderr[-800:])


if __name__ == '__main__': main()
