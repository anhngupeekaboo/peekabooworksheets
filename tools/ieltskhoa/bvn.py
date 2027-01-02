"""Bài về nhà theo góp ý của cô (31/12): Vocab -> ứng dụng vocab -> Grammar -> ứng dụng grammar -> Writing -> Dictation,
Extra Reading và Extra Listening cùng chủ đề của Unit, mỗi bài đủ ba bước Pre, While, Post.
apply(DAYS, k): hai khóa 36 Day (k = 4, 5). Bản của ba khóa 30 Day: tools/ielts45/bvn.py.
Trang 'read' và 'listen' nhận thêm: preb, postb (danh sách khối) -> trang có ba nút Pre · While · Post.
Khối mới: vt (bảng từ có tiếng), mt (nối từ), seg (nghe từng đoạn, chọn A B C), dic (nghe chép từng câu)."""
import glob, html, json, os, random, re
HERE = os.path.dirname(os.path.abspath(__file__))
IPA = json.load(open(os.path.join(HERE, '..', '..', 'theme', 'fc', 'ipa.json'), encoding='utf-8')); IPA.setdefault('council', '/ˈkaʊnsl/')
for _l in open(os.path.join(HERE, 'bvn_ipa.txt'), encoding='utf-8'):   # phiên âm thêm cho từ chưa có trong kho thẻ từ
    _w, _i = _l.split(None, 1); IPA.setdefault(_w, '/' + _i.strip() + '/')
for _w, _i in {'steering wheel': 'ˈstɪərɪŋ wiːl', 'hand in': 'ˌhænd ˈɪn', 'end up in': 'ˌend ˈʌp ɪn', 'take notice of': 'teɪk ˈnəʊtɪs əv', 'wave around': 'ˌweɪv əˈraʊnd', 'come off': 'ˌkʌm ˈɒf', 'poppy seed': 'ˈpɒpi siːd', 'just in case': 'ˌdʒʌst ɪn ˈkeɪs', 'flea market': 'ˈfliː mɑːkɪt', 'turn down': 'ˌtɜːn ˈdaʊn', 'have no intention of': 'hæv ˌnəʊ ɪnˈtenʃn əv', 'spread out': 'ˌspred ˈaʊt', 'fall in love with': 'ˌfɔːl ɪn ˈlʌv wɪð', 'out of fashion': 'ˌaʊt əv ˈfæʃn', 'keep your word': 'ˌkiːp jɔː ˈwɜːd', 'cut down': 'kʌt ˈdaʊn', 'for good': 'fə ˈɡʊd', 'stretch out': 'ˌstretʃ ˈaʊt', 'on board': 'ɒn ˈbɔːd', 'walking stick': 'ˈwɔːkɪŋ stɪk', 'in charge': 'ɪn ˈtʃɑːdʒ', 'on strike': 'ɒn ˈstraɪk', 'take apart': 'teɪk əˈpɑːt', 'fill in': 'fɪl ˈɪn', 'split up': 'splɪt ˈʌp', 'knock off': 'nɒk ˈɒf', 'inside out': 'ˌɪnsaɪd ˈaʊt', 'mix up': 'mɪks ˈʌp', 'turn out': 'tɜːn ˈaʊt', 'out of date': 'aʊt əv ˈdeɪt', 'in theory': 'ɪn ˈθɪəri', 'fairy tale': 'ˈfeəri teɪl', 'switch on': 'swɪtʃ ˈɒn', 'short cut': 'ˈʃɔːt kʌt', 'belong to': 'bɪˈlɒŋ tə', 'shake hands': 'ʃeɪk ˈhændz', 'by heart': 'baɪ ˈhɑːt', 'vacuum cleaner': 'ˈvækjuəm kliːnə', 'share out':'ʃeər ˈaʊt','worn out':'wɔːn ˈaʊt','hardly ever': 'ˌhɑːdli ˈevə', 'run out': 'rʌn ˈaʊt', 'apart from': 'əˈpɑːt frəm'}.items(): IPA.setdefault(_w, '/' + _i + '/')
e, J = html.escape, lambda x: json.dumps(x, ensure_ascii=False).replace('</', '<\\/')
rub = lambda t: f'<div class="rub"><p>{t}</p></div>'

# ============================================================ Bài soạn theo Unit: bvn_bai/k<khóa>u*.txt
# === <Day>, rồi từng phần: --- use | gram | build | cloze | para | lex lmiss lseg ldic (nghe) | rlex rmiss rtrans (đọc) | rnew lnew (bài luyện thêm mới)
# dòng câu hỏi:  câu có [[đáp án]] :: giải thích  ·  câu có ___ :: đúng|sai|sai :: giải thích  ·  ~câu xếp từ. :: giải thích
def doc(k):
    R = {}
    for f in sorted(glob.glob(os.path.join(HERE, 'bvn_bai', f'k{k}u*.txt'))):
        d = s = None
        for l in open(f, encoding='utf-8').read().split('\n'):
            if l.startswith('=== '): d = R.setdefault(int(l[4:]), {}); s = None
            elif l.startswith('--- '):
                n, _, h = l[4:].partition(' '); assert n not in d, (f, l); s = d[n] = {'h': h, 'l': []}
            elif l.strip(): s['l'].append(l.strip())
    return R
cut = lambda l, c='|': [x.strip() for x in l.split(c)]
def qs(L):
    r = []
    for l in L:
        p = cut(l, '::'); assert len(p) == (3 if len(p) == 3 else 2), l
        assert ('[[' in p[0] or p[0][0] == '~') == (len(p) == 2), l
        r.append(tuple([p[0], '|'.join(cut(p[1])), p[2]] if len(p) == 3 else p))
    return r
def lex(S, last='Synonym'):
    W = [cut(l) for l in S['l']]; assert all(len(w) == 6 and '[[' in w[5] for w in W), [w for w in W if len(w) != 6 or '[[' not in w[5]]
    return W, [(w[5], f'<b>{w[0]}</b>: {w[3]}.') for w in W]
def bd(l):   # biểu đồ: loại | tên | nhãn,số,hình ; …   (bảng và biểu đồ đường: xem charts.py)
    if l.strip()[0] == '{':
        c = json.loads(l)
        for x in [c] + c.get('charts', []):   # bản đồ: "maps":[["2000","kelby:2000"], …] vẽ bằng hàm trong plans.py
            if x['kind'] == 'maps': import plans; x['maps'] = [(t, getattr(plans, g.split(':')[0])(int(g.split(':')[1]))) for t, g in x['maps']]
        return c
    k, t, c = cut(l)
    D = [[int(y) if re.fullmatch(r'\d+', y) else y for y in cut(x, ',')] for x in cut(c, ';')]; assert k not in ('bar', 'pie') or sum(x[1] for x in D) == 100, t
    return dict(kind=k, title=t, data=D)
def para(S, tag):
    g = {c: [l[2:].strip() for l in S['l'] if l[0] == c] for c in 'CTSKM'}; t, mn = cut(S['h']); ck = bd(g['C'][0]) if g['C'] else None
    return dict(b='write', tag=tag, title=t, min=int(mn), chart=ck, task='<p>' + g['T'][0] + '</p>', steps=[[a, b, int(c)] for a, b, c in map(cut, g['S'])], check=g['K'], model=''.join(f'<p>{x}</p>' for x in cut(g['M'][0], ' / ')))
def voc(d):
    V = next(x for x in d['cls'] if x['t'] == 'flash')['vocab']
    return dict(t='page', boo='flash', group='Vocabulary', title='Vocabulary – Learn the words', sub=f'{len(V)} words from Day {d["day"]} · matching · quiz', say='Listen to each word and say it three times. Then do the two exercises.', blocks=[
        {'b': 'vt', 'tag': 'Words', 'title': f'Today’s {len(V)} words', 'last': 'Example', 'rows': [v[:5] for v in V]},
        {'b': 'mt', 'tag': 'Part A', 'title': f'Match the words with their meanings · {len(V)} words', 'pairs': [[v[0], v[2], v[3]] for v in V]},
        {'b': 'set', 'tag': 'Part B', 'title': 'Word partners and synonyms · %d questions' % len(d['bai']['use']['l']), 'qs': qs(d['bai']['use']['l'])}])
def gram(S):
    t, sub, say = cut(S['h']); R = [cut(l[2:]) for l in S['l'] if l.startswith('R ')]; Q = qs([l for l in S['l'] if not l.startswith('R ')])
    return dict(t='page', boo='gram', group='Grammar', title='Grammar – ' + t, sub=sub, say=say, blocks=[
        {'b': 'recap', 'tag': 'Rules', 'title': t, 'tip': 'Read the rules. Cover the examples and say your own sentence for each rule.', 'rows': [tuple(re.sub(r'\*\*(.+?)\*\*', r'\1', c) if i == 1 else c for i, c in enumerate(r)) for r in R]},
        {'b': 'set', 'tag': 'Step 1', 'title': f'Build words · {len(Q)} questions', 'qs': Q}])
def build(B):
    t, sub, say = cut(B['build']['h']); L = B['build']['l']; Q = qs([l for l in L if l[:2] != 'C ']); bl = [{'b': 'set', 'tag': 'Step 2', 'title': f'Build sentences · {len(Q)} questions', 'qs': Q}]
    bl = [{'b': 'chart', 'tag': '', 'title': '', 'chart': bd(l[2:])} for l in L if l[:2] == 'C '] + bl
    if 'cloze' in B:
        T = B['cloze']['l']; G = re.findall(r'\[\[(.+?)\]\]', ' '.join(T)); tg, ct = cut(B['cloze']['h']); ct = re.sub(r'\d+ gaps', f'{len(G)} gaps', ct)
        bl.append({'b': 'cloze', 'tag': tg, 'title': ct, 'bank': sorted(G, key=str.lower), 'text': ''.join(f'<p>{x}</p>' for x in T)})
    if 'para' in B: bl.append(para(B['para'], 'Step 3' if 'cloze' not in B else 'Your turn'))
    return dict(t='page', boo='write', group='Writing', title=t, sub=sub, say=say, blocks=bl)
def pre_(x, L, M, more):
    W, Q = lex(L); Q += qs(M['l']) if M else []
    for p in (x.get('pre') or []):
        if len(Q) >= 20: break   # mỗi bài tối đa 20 câu
        if isinstance(p[2], int): o = p[1]; Q.append((p[0], '|'.join([o[p[2]]] + [y for i, y in enumerate(o) if i != p[2]]), p[3]))
    x['pre'] = None; n = len(W)
    return [{'b': 'vt', 'tag': 'Pre 1', 'title': f'Words, phrases and synonyms · {n} words', 'last': 'Synonym', 'rows': [w[:5] for w in W]},
            {'b': 'mt', 'tag': 'Pre 2', 'title': f'Match the synonyms · {n} words', 'r': '👉 Tap a word, then tap the box next to the words with the same meaning.', 'pairs': [[w[0], w[4], w[3]] for w in W]},
            {'b': 'set', 'tag': 'Pre 3', 'title': f'Use the words{more} · {len(Q)} questions', 'qs': Q}]
def nghe(x, B):
    x['preb'] = pre_(x, B['lex'], B['lmiss'], ', then look at the gaps'); A = x['audio']; R = []
    for l in B['lseg']['l']:
        r, q, o, ex = cut(l, '::'); a, _, b = r.partition('-'); R.append(([list(A[i]) for i in range(int(a), int(b or a) + 1)], q, '|'.join(cut(o)), ex))
    D = [tuple(cut(l, '::')) for l in B['ldic']['l']]; full = re.sub(r'\W+', ' ', ' '.join(t for _, t in A)).lower()
    for w, t in D:
        c = re.sub(r'\W+', ' ', re.sub(r'\[\[(.+?)\]\]', lambda m: m[1].split('|')[0], t)).strip().lower(); assert w in {a for a, _ in A}, (x['title'], w)
        if c not in full: print('  chép chính tả khác lời bài nghe:', x['title'], '·', t)
    x['postb'] = [{'b': 'seg', 'name': 'seg', 'tag': 'Post 1', 'title': f'Listen again, part by part · {len(R)} short parts', 'rows': R}, {'b': 'dic', 'name': 'dic', 'tag': 'Post 2', 'title': 'Dictation · %d sentences, %d gaps' % (len(D), sum(t.count('[[') for _, t in D)), 'rows': D}]
    x['sub'] = f'Pre: {len(B["lex"]["l"])} words and the gaps · While: {len(x["ans"])} questions · Post: {len(R)} short parts and a dictation'
def doc_(x, B):
    x['preb'] = pre_(x, B['rlex'], B.get('rmiss'), ''); T = [tuple(['|'.join(cut(y)) if i == 1 else y for i, y in enumerate(cut(l, '::'))]) for l in B['rtrans']['l']]; plain = re.sub(r'\W+', ' ', re.sub(r'<[^>]+>', '', x['text'])).lower()
    for t in T:
        if re.sub(r'\W+', ' ', t[0]).strip().lower() not in plain: print('  câu dịch khác bài đọc:', x['title'], '·', t[0])
    x['postb'] = [{'b': 'trans', 'tag': 'Post', 'title': f'Understand every part · {len(T)} short parts', 'r': '🔎 Read each part of the passage again. Choose the correct Vietnamese translation.', 'qs': T}]
    x['sub'] = f'Pre: {len(B["rlex"]["l"])} words · While: {len(x["ans"])} questions · Post: {len(T)} short translations'
def moi(S, t):
    """--- lnew | rnew  Tên bài | dạng bài · số câu | lời dẫn ; các dòng rub, post, qtitle ; --- ; câu hỏi (H C T Y M P N R, {{n …}} trong bài đọc) ; --- ; lời bài nghe hoặc bài đọc"""
    import khoa, mk
    w = 'Extra ' + S['h'][:40]; ti, sub, say = cut(S['h']); x = dict(t=t, group='Extra practice', title=('Extra listening – ' if t == 'listen' else 'Extra reading – ') + ti, kind=sub, boo=t, say=say, pre=None); cur = None; F, T = [], []
    for l in S['l']:
        q, _, v = l.partition(' ')
        if l == '---': cur = F if cur is None else T
        elif cur is None: assert q in ('rub', 'post', 'qtitle'), (w, l); x[q] = v
        else: cur.append(l)
    form, x['ans'], x['ex'] = mk._form(F, w); assert 'post' in x and 'rub' in x, w
    if t == 'listen':
        x['form'] = form; x['audio'] = [l.split(': ', 1) for l in T]; assert all(len(l) == 2 for l in x['audio']), (w, [l for l in x['audio'] if len(l) != 2]); z = {l[0] for l in x['audio']} - khoa.CO_GIONG; assert not z, (w, 'chưa có giọng', z)
    else:
        x.update(qs=form, timer=20, ptitle=ti); x.setdefault('qtitle', f'Questions 1–{len(x["ans"])}'); h = '\n'.join(f'<p><b>{l[1]}</b> &nbsp;{l[4:]}</p>' if re.match(r'\[[A-K]\] ', l) else f'<p>{l}</p>' for l in T)
        while re.search(r'\{\{\d+ ', h):
            h, n = re.subn(r'\{\{(\d+) ((?:(?!\{\{|\}\}).)*)\}\}', r'<span class="ev" data-q="\1">\2</span>', h); assert n, (w, 'dấu {{ }} không khớp')
        assert '{{' not in h and '}}' not in h, w; z = {str(i) for i in range(1, len(x['ans']) + 1)} - set(re.findall(r'data-q="(\d+)"', h)); z and print('  ', w, 'câu chưa đánh dấu chỗ có đáp án:', sorted(z, key=int)); x['text'] = h
    return x

# Bài đề thi của từng Day: lấy trong kho Reading Cambridge và kho Listening trên web, gần chủ đề Unit nhất
# 02/01/2027: 49 bài của khóa 6, 7 đã đổi trên web, danh sách đúng ở extra49/log49.json (sửa trang đang chạy, không dựng lại từ DE)
DE = {4: {1: ('R', 'How baby talk gives infant brains a boost', 'cambridge/c13t3p2'), 2: ('L', 'Test 1 · Part 3', 'listening-dang-3/bai-7'), 3: ('R', 'The benefits of being bilingual', 'cambridge/c12t6p3'), 4: ('L', 'Test 2 · Part 3', 'listening-dang-3/bai-8'), 5: ('R', 'What’s the purpose of gaining knowledge?', 'cambridge/c12t5p3'),
          6: ('R', 'Does education fuel economic growth?', 'cambridge/c17t4p2'), 7: ('L', 'Test 3 · Part 3', 'listening-dang-3/bai-9'), 8: ('R', 'Maths', 'reading/bai-34'), 9: ('L', 'Test 5 · Part 3', 'listening-dang-3/bai-11'), 10: ('R', 'Logic', 'reading/bai-36'), 11: ('L', 'Test 6 · Part 3', 'listening-dang-3/bai-12'), 12: ('R', 'Time', 'reading/bai-33'),
          13: ('R', 'ChatGPT', 'reading/bai-27'), 14: ('L', 'Analysing newspaper articles', 'listening-dang-4/bai-6'), 15: ('R', 'An introduction to film sound', 'cambridge/c11t4p2'), 16: ('L', 'An advertising conference', 'listening-dang-4/bai-10'), 17: ('R', 'Artificial artists', 'cambridge/c13t1p3'),
          18: ('R', 'Collecting as a hobby', 'cambridge/c12t5p2'), 19: ('L', 'Car for sale (Mini)', 'listening-dang-2/bai-8'), 20: ('R', 'AI-created images', 'reading/bai-13'), 21: ('L', 'A marketing presentation', 'listening-dang-3/bai-14'), 22: ('R', 'Smartphone and bridge', 'reading/bai-3'), 23: ('L', 'A sociology assignment', 'listening-dang-5/bai-8'), 24: ('R', 'PTSD', 'reading/bai-25'),
          25: ('R', 'A second attempt at domesticating the tomato', 'cambridge/c17t2p2'), 26: ('L', 'Tourism Case Study: Horton Castle', 'listening-dang-6/bai-5'), 27: ('R', 'Reducing the effects of climate change', 'cambridge/c11t1p3'), 28: ('L', 'Climate change', 'listening-dang-2/bai-29'), 29: ('R', 'Chelsea Rochman and ocean trash', 'cambridge/c14t4p3'),
          30: ('R', 'Palm oil', 'cambridge/c17t3p2'), 31: ('L', 'A conservation group', 'listening-dang-2/bai-15'), 32: ('R', 'Public transport', 'reading/bai-35'), 33: ('L', 'Biogas Plant & Lesson Plan', 'listening-dang-6/bai-6'), 34: ('R', 'European transport systems 1990–2010', 'cambridge/c10t1p2'), 35: ('L', 'An animal park', 'listening-dang-4/bai-7'), 36: ('R', 'COP27', 'reading/bai-29')},
      5: {1: ('L', 'What’s on this weekend', 'listening-dang-3/bai-2'), 2: ('L', 'A crime report', 'listening-dang-2/bai-16'), 3: ('R', 'Making the most of trends', 'cambridge/c13t2p3'), 4: ('R', 'Environmental practices of big businesses', 'cambridge/c15t4p3'), 5: ('L', 'An adventure park', 'listening-dang-5/bai-5'), 6: ('L', 'The future of work', 'listening-dang-3/bai-6'),
          7: ('L', 'An internship', 'listening-dang-3/bai-18'), 8: ('R', 'The future of work', 'cambridge/c16t1p3'), 9: ('R', 'Motivational factors and the hospitality industry', 'cambridge/c14t1p3'), 10: ('L', 'An office park', 'listening-dang-3/bai-19'), 11: ('R', 'Why companies should welcome disorder', 'cambridge/c14t2p3'), 12: ('R', 'UK companies need more effective boards of directors', 'cambridge/c12t8p3'),
          13: ('L', 'Test 4 · Part 2', 'listening-dang-3/bai-10'), 14: ('L', 'Sentence completion', 'listening-dang-2/bai-12'), 15: ('R', 'Having a laugh', 'cambridge/c15t2p3'), 16: ('R', 'How to make wise decisions', 'cambridge/c16t2p3'), 17: ('L', 'School marching band', 'listening-dang-4/bai-3'), 18: ('L', 'A hiking holiday', 'listening-dang-2/bai-13'),
          19: ('L', 'Woolly mammoths', 'listening-dang-4/bai-2'), 20: ('R', 'Early humans', 'reading/bai-41'), 21: ('R', 'The power of play', 'cambridge/c14t3p3'), 22: ('L', 'Fiddy Working Heritage Farm', 'listening-dang-6/bai-1'), 23: ('R', 'The happiness industry', 'cambridge/c13t4p3'), 24: ('R', 'Why fairy tales are really scary tales', 'cambridge/c15t3p3'),
          25: ('L', 'A workshop centre', 'listening-dang-3/bai-16'), 26: ('L', 'Art projects', 'listening-dang-5/bai-1'), 27: ('R', 'Music and the emotions', 'cambridge/c12t7p3'), 28: ('R', 'How the other half thinks', 'cambridge/c11t3p3'), 29: ('L', 'New staff at the theatre', 'listening-dang-6/bai-2'), 30: ('L', 'The Museum', 'listening-dang-6/bai-3'),
          31: ('L', 'Restoring paintings', 'listening-dang-3/bai-4'), 32: ('R', 'The psychology of innovation', 'cambridge/c10t1p3'), 33: ('R', 'Museums of fine art and their public', 'cambridge/c10t2p3'), 34: ('L', 'Art history', 'listening-dang-4/bai-8'), 35: ('L', 'Elephant translocation', 'listening-dang-2/bai-10'), 36: ('R', 'This marvellous invention', 'cambridge/c11t4p3')},
      6: {1: ('L', 'A study skills tutorial', 'listening-dang-2/bai-20'), 2: ('L', 'A part-time job', 'listening-dang-2/bai-31'), 3: ('R', 'Gifted children and learning', 'cambridge/c10t2p2'), 4: ('R', 'Why being bored is stimulating', 'cambridge/c13t1p2'), 5: ('L', 'Scandinavian Studies', 'listening-dang-6/bai-4'),
          6: ('L', 'Air conditioning', 'listening-dang-4/bai-11'), 7: ('L', 'Apartments', 'listening-dang-2/bai-9'), 8: ('R', 'Autumn leaves', 'cambridge/c10t3p2'), 9: ('R', 'Light exposure', 'reading/bai-39'), 10: ('L', 'Linguistic studies', 'listening-dang-3/bai-17'),
          11: ('R', 'The concept of intelligence', 'cambridge/c14t3p1'), 12: ('L', 'The history of the pencil', 'listening-dang-2/bai-21'),
          13: ('R', 'Aspirin', 'reading/bai-5'), 14: ('L', 'Mindfulness', 'listening-dang-2/bai-24'), 15: ('R', 'The secret of staying young', 'cambridge/c14t4p1'),
          16: ('R', 'Mental health', 'reading/bai-31'), 17: ('L', 'Health club customer research', 'listening-dang-2/bai-3'),
          18: ('R', 'Neuroaesthetics', 'cambridge/c11t2p3'), 19: ('L', 'Children’s literature', 'listening-dang-4/bai-5'), 20: ('R', 'Artificial artists', 'cambridge/c13t1p3'),
          21: ('R', 'Prehistoric cave art', 'reading/bai-47'), 22: ('L', 'An advertising conference', 'listening-dang-4/bai-10'),
          23: ('R', 'The intersection of health sciences and geography', 'cambridge/c12t7p2'), 24: ('L', 'An inspiring person', 'listening-dang-5/bai-6'),
          25: ('L', 'City bike-sharing schemes', 'listening-dang-5/bai-3'), 26: ('R', 'The growth of bike-sharing schemes around the world', 'cambridge/c14t1p2'), 27: ('R', 'The development of the London underground railway', 'cambridge/c17t1p1'),
          28: ('L', 'Cities built by the sea', 'listening-dang-4/bai-1'), 29: ('R', 'Driverless cars', 'cambridge/c15t1p2'),
          30: ('R', 'Insight or evolution?', 'cambridge/c17t2p3'), 31: ('L', 'The benefits of playing video games', 'listening-dang-3/bai-5'), 32: ('R', 'Timur Gareyev, blindfold chess champion', 'cambridge/c17t4p3'), 33: ('L', 'Start-ups', 'listening-dang-2/bai-32'),
          34: ('R', 'Oxytocin', 'cambridge/c13t2p2'),
          35: ('R', 'Back to the future of skyscraper design', 'cambridge/c14t2p2'), 36: ('L', 'Changes in Barford', 'listening-dang-3/bai-1')},
      7: {1: ('R', 'A skull', 'reading/bai-14'), 2: ('R', 'An ancient turtle', 'reading/bai-2'), 3: ('R', 'Homo sapiens', 'reading/bai-42'), 4: ('R', 'Raising the Mary Rose', 'cambridge/c11t2p1'), 5: ('L', 'Angkor Wat', 'listening-dang-2/bai-17'), 6: ('R', 'Robot inspector', 'reading/bai-6'), 7: ('R', 'Changes in reading habits', 'cambridge/c16t4p2'), 8: ('R', 'Attitudes towards Artificial Intelligence', 'cambridge/c16t4p3'), 9: ('L', 'Wind power', 'listening-dang-2/bai-18'), 10: ('R', 'Tourism New Zealand website', 'cambridge/c13t1p1'),
          11: ('R', 'The Dead Sea Scrolls', 'cambridge/c17t2p1'), 12: ('L', 'The decline of the Irish language', 'listening-dang-2/bai-22'),
          13: ('R', 'Why we need to protect polar bears', 'cambridge/c16t1p1'), 14: ('L', 'Whale migration', 'listening-dang-2/bai-25'), 15: ('R', 'Bats to the rescue', 'cambridge/c17t4p1'),
          16: ('R', 'Bring back the big cats', 'cambridge/c12t8p2'), 17: ('L', 'The Sumatran orangutan', 'listening-dang-2/bai-30'),
          18: ('R', 'What is exploration?', 'cambridge/c15t1p3'), 19: ('R', 'The ISS', 'reading/bai-26'), 20: ('R', 'Beyond the blue horizon', 'cambridge/c10t3p3'), 21: ('R', 'Physical reality', 'reading/bai-37'), 22: ('L', 'Full Test 2 · with a lecture on space traffic', 'listening-full/test-2'),
          23: ('R', 'Should we try to bring extinct species back to life?', 'cambridge/c15t2p2'), 24: ('L', 'El Nino', 'listening-dang-2/bai-27'),
          25: ('R', 'The coconut palm', 'cambridge/c13t3p1'), 26: ('L', 'A cookery course', 'listening-dang-2/bai-14'), 27: ('R', 'Crop-growing skyscrapers', 'cambridge/c11t1p1'), 28: ('R', 'The risks agriculture faces', 'cambridge/c12t6p1'), 29: ('L', 'Full Test 1', 'listening-full/test-1'),
          30: ('R', 'Stadiums: past, present and future', 'cambridge/c17t1p2'), 31: ('L', 'Adventure holiday', 'listening-dang-2/bai-28'), 32: ('L', 'A volunteer club', 'listening-dang-2/bai-23'), 33: ('R', 'Thinking hard', 'reading/bai-16'), 34: ('L', 'Full Test 3', 'listening-full/test-3'), 35: ('R', 'Bringing cinnamon to Europe', 'cambridge/c13t2p1'), 36: ('L', 'Full Test 4', 'listening-full/cam11-test-1')}}
_kho = {x['p'].replace('/ielts-', '', 1).strip('/'): x for x in json.load(open(os.path.join(HERE, 'kho.json'), encoding='utf-8'))}
for _k in DE:
    for _n, (_c, _t, _u) in DE[_k].items(): assert _kho[_u]['k'] == _c, (_k, _n, _u)

def apply(DAYS, k):
    R = doc(k)
    for d in DAYS:
        n = d['day']
        if n not in R: continue
        B = d['bai'] = R[n]; H = d['hw']; d['bv'] = 1
        g = lambda f: [x for x in H if f(x)]; tt = lambda x: x.get('title') or ''; ex = lambda x: x.get('group') == 'Extra practice'
        lis = g(lambda x: x['t'] == 'listen' and ex(x)); red = g(lambda x: x['t'] == 'read' and ex(x)); tes = g(lambda x: x['t'] in ('read', 'listen') and not ex(x)); rev = g(lambda x: x['t'] == 'review'); dic = g(lambda x: x['t'] == 'dict')
        wri = g(lambda x: x['t'] == 'page' and 'Writing' in tt(x)); con = [x for x in H if x['t'] == 'page' and x not in wri]
        for x in con:
            if tt(x).startswith('Vocabulary review'): x.update(title=tt(x).replace('Vocabulary review', 'Use the words'), group='Vocabulary')
        gr = [gram(B['gram'])] if 'gram' in B else []
        if 'build' in B: gr.append(build(B))
        nha = ([voc(d)] if 'use' in B else []) + con + gr + wri + dic + rev + tes
        if 'lnew' in B: lis.append(moi(B['lnew'], 'listen'))
        if 'rnew' in B: red.append(moi(B['rnew'], 'read'))
        if 'lex' in B: nghe(lis[-1], B)
        if 'rlex' in B: doc_(red[-1], B)
        d['hw'] = H = nha + lis + red
        for i, x in enumerate(H, 1): x['no'] = i
        d['them'] = lis + red; assert d['them'], n
        kd, t, u = DE[k][n]; d['extra'] = [(c, x['title'].split(' – ', 1)[1], f'bai-{x["no"]}/') for c, L in (('L', lis), ('R', red)) for x in L] + [(kd, t, f'../ielts-{u}/')]

# ------------------------------------------------------------ khối mới (web)
def vt(b, ctx, voice):
    r = ''
    for w, p, d, v, s in b['rows']:
        f = voice(ctx, w); ip = IPA.get(w, ''); ip = ip if isinstance(ip, str) else next((b for a, b in ip if a and a in v), ip[-1][1])
        r += f'<tr><td><button type="button" class="vp" data-play="{f}" aria-label="Listen: {e(w)}">🔊</button></td><th>{e(w)}<small>{e(p)}{" · " + ip if ip else ""}</small></th><td>{e(d)}<em lang="vi">{e(v)}</em></td><td data-l="{e(b["last"])}">{e(s)}</td></tr>'
    return rub('🔊 Tap to listen. Say each word three times.') + f'<table class="vtb"><thead><tr><th></th><th>Word</th><th>Meaning</th><th>{e(b["last"])}</th></tr></thead><tbody>{r}</tbody></table>', ''
def mt(b, i):
    P = list(b['pairs']); random.Random(i + P[0][0]).shuffle(P)
    rows = ''.join(f'<div class="mrow"><span class="slot" data-a="{e(w)}"><span class="gno">{j}</span></span><div class="def">{e(d)}</div><div class="fb" hidden style="grid-column:1/-1"><span class="k">{j}. {e(w)}</span> = {e(d)} (<i>{e(v)}</i>)</div></div>' for j, (w, d, v) in enumerate(P, 1))
    return rub(b.get('r', '👉 Tap a word, then tap the box next to its meaning.')) + f'<div class="wbank" id="{i}b"><span class="lbl">🧩 Word bank: {len(P)} words</span></div><div class="mlist" id="{i}">{rows}</div><div id="{i}f"></div>', f'I45.bank("{i}",{J(sorted((p[0] for p in P), key=str.lower))});\n'
def mc(q, o, x):
    o = o.split('|'); r = o[0]; random.Random(q + r).shuffle(o); return {'q': q, 'opts': o, 'a': o.index(r), 'ex': x}
def trans(b, i):
    assert 10 <= len(b['qs']) <= 20
    return rub(b['r']) + f'<div class="qs trq" id="{i}"></div><div id="{i}f"></div>', f'/*vi*/I45.set("{i}",{J([mc(f"<span class=src>{e(q)}</span>", o, x) for q, o, x in b["qs"]])});/*vi*/\n'
def segb(b, i):
    Q = [mc(q, o, x) for _, q, o, x in b['rows']]
    for j, q in enumerate(Q, 1): q['q'] = f'<button type="button" class="vp sgp" data-play="audio/{b["name"]}{j:02d}.mp3">🔊 Part {j}</button> {e(q["q"])}'
    return rub('🎧 Listen to one short part, then choose A, B or C. You can listen again.') + f'<div class="qs" id="{i}"></div><div id="{i}f"></div>', f'I45.set("{i}",{J(Q)});\n'
def dic(b, i, gap):
    r = ''.join(f'<div class="q dq"><div class="qt"><span class="qn">{j}</span><div><button type="button" class="vp" data-play="audio/{b["name"]}{j:02d}.mp3" aria-label="Listen to sentence {j}">🔊</button> {gap(e(s, quote=False))}</div></div></div>' for j, (_, s) in enumerate(b['rows'], 1))
    x = f'<div class="exs" id="{i}x" hidden>' + ''.join(f'<p><b>{j}.</b> {re.sub(chr(92)+"[" + chr(92) + "[(.+?)" + chr(92) + "]" + chr(92) + "]", lambda m: "<b>" + m[1].split("|")[0] + "</b>", e(s, quote=False))}</p>' for j, (_, s) in enumerate(b['rows'], 1)) + '</div>'
    return rub('✍️ Listen to each sentence and write the missing words. You can listen again.') + f'<div class="qs" id="{i}">{r}</div><div id="{i}f"></div>{x}', f'I45.gaps("{i}",{{onStage:s=>document.getElementById("{i}x").hidden=s!=="final"}});\n'
def clips(x):
    """các đoạn tiếng của phần Post: (tên file, lời thoại)"""
    for b in x.get('postb') or []:
        if b['b'] == 'seg': yield from ((f'{b["name"]}{j:02d}', r[0]) for j, r in enumerate(b['rows'], 1))
        if b['b'] == 'dic': yield from ((f'{b["name"]}{j:02d}', [[w, re.sub(r'\[\[(.+?)\]\]', lambda m: m[1].split('|')[0], s)]]) for j, (w, s) in enumerate(b['rows'], 1))
