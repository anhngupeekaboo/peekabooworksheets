"""Khuôn dùng chung cho các Day luyện đề Movers, Flyers: lời đọc bài nghe và các dạng Part lặp lại nhiều lần."""
NUM = 'One Two Three Four Five Six Seven'.split()


def lines(s, end=.5):
    """'G: Hello.\\nM: Hi!' -> [(giọng, câu, giây nghỉ)]"""
    L = [tuple(x.strip().split(': ', 1)) for x in s.strip().split('\n') if x.strip()]
    return [(v, t, .5) for v, t in L[:-1]] + [(*L[-1], end)]


def exam(part, start, example, go, qs, wait=3):
    """bài nghe như đề thi: lời dẫn, ví dụ, năm câu, rồi nghe lại một lần nữa"""
    q = [z for i, x in enumerate(qs) for z in [('N', NUM[i] + '.', .6), *lines(x, wait)]]
    return [('N', start, 1.2), *(lines(example, 1.2) if example else []), *([('N', go, 1.5)] if go else []), *q, ('N', 'Now listen again.', 1), *q, ('N', f'That is the end of Part {part}.', .5)]


def dictation(s, voice='G'):
    """mỗi dòng một câu; [từ] là chỗ trống, [từ|cách viết khác] -> (khối bài, lời đọc)"""
    import re
    T = [x.strip() for x in s.strip().split('\n')]; say = [re.sub(r'\[([^\]|]+)[^\]]*\]', r'\1', x) for x in T]
    return [{'t': 'cloze', 'au': 'dic', 'text': T}], {'dic': [(voice, x, 1 if x is say[-1] else 2.5 + .7 * T[i].count('[')) for i, x in enumerate(say)]}


def defs(W, h='Match the words and the meanings'):
    """nối nghĩa tiếng Anh với từ, mỗi khối tối đa 6 từ"""
    return [{'t': 'match', 'txt': 1, 'h': f'Part {i // 6 + 1}. {h}', 'pairs': [[d[0].upper() + d[1:] + '.', w] for w, d, _ in W[i:i + 6]]} for i in range(0, len(W) - 3, 6)]


def letters(au, ask, pics, ex, names):
    """Listening Part 3: tranh A, B, C...; viết chữ cái cạnh từng tên. pics: tên tranh; ex, names: {tên: tên tranh}"""
    A = {p: 'ABCDEFGH'[i] for i, p in enumerate(pics)}; (n0, p0), = ex.items()
    g = ''.join(f'<figure><b>{A[p]}</b><img src="{{pics}}{p}.webp" alt="Tranh {A[p]}" loading="lazy"></figure>' for p in pics)
    return [{'t': 'note', 'html': f'{ask}<div class="g-abc">{g}</div><b>Example:</b> {n0} → <b>{A[p0]}</b>'},
            {'t': 'bank', 'au': au, 'words': [A[p] for p in pics if p != p0], 'items': [{'q': f'{n} _', 'a': A[p]} for n, p in names.items()]}]


def story_box(title, text, words, ask, titles):
    """Reading Part 3: đoạn văn thiếu từ, khung từ, rồi chọn tên truyện"""
    return [{'t': 'bank', 'h': title, 'words': words, 'text': text}, {'t': 'choice', 'one': 1, 'h': ask, 'items': [{'q': 'The best name for this story is _.', 'o': titles}]}]


def gaps(title, text, items):
    """Reading Part 4: đoạn văn có chỗ trống (1), (2)...; mỗi chỗ ba lựa chọn, đáp án đúng đứng đầu"""
    import re
    n = iter(range(1, 30)); h = ''.join(f'<p>{re.sub(chr(95), lambda _: f"<b>({next(n)}) ______</b>", p)}</p>' for p in text)
    assert next(n) == len(items) + 1, title
    return [{'t': 'read', 'html': f'<h3>{title}</h3>{h}', 'parts': [{'t': 'choice', 'items': [{'o': list(o), 'q': '_'} for o in items]}]}]


def finish(title, text, ex, items):
    """Reading Part 5: đọc truyện, hoàn thành câu bằng 1, 2 hoặc 3 từ"""
    return [{'t': 'read', 'html': f'<h3>{title}</h3>' + ''.join(f'<p>{p}</p>' for p in text), 'parts': [{'t': 'note', 'html': f'<b>Example:</b> {ex}'}, {'t': 'type', 'items': [{'q': q, 'a': a.split('|')} for q, a in items]}]}]


def talk(a, b, intro, example, items):
    """Reading Part 2: hội thoại, chọn câu trả lời; items: (câu hỏi, đúng, sai, sai, giải thích)"""
    return [{'t': 'note', 'html': f'Read the text and choose the best answer. {intro}<br><br><b>Example:</b><br><b>{a}:</b> {example[0]}<br><b>{b}:</b> <b>{example[1]}</b> ✓'},
            {'t': 'choice', 'one': 1, 'items': [{'q': f'<b>{a}:</b> {q}<br><b>{b}:</b> _', 'o': [r, w1, w2], 'x': x} for q, r, w1, w2, x in items]}]


def mc(s):
    """mỗi dòng: câu có _ | đúng | sai | sai | giải thích"""
    return [{'t': 'choice', 'items': [dict(q=a[0], o=a[1:4], x=a[4]) for a in ([z.strip() for z in l.split('|')] for l in s.strip().split('\n'))]}]


def words(s):
    """mỗi dòng: từ | nghĩa tiếng Anh | nghĩa tiếng Việt"""
    return [tuple(z.strip() for z in l.split('|')) for l in s.strip().split('\n')]


MATCH = ('Matching', 'pairs', 'Nối từ', 'Bấm từ trong khung rồi bấm ô trống đúng.')
GRAM = ('Grammar', 'gram', 'Ngữ pháp', 'Đọc câu và chọn từ đúng.')
DICT = ('Dictation', 'write', 'Nghe chép', 'Nghe từng câu rồi gõ từ còn thiếu. Nghe lại được nhiều lần.')
R = {2: 'Đọc hội thoại rồi chọn câu trả lời đúng nhất.', 3: 'Đọc truyện, chọn từ trong khung cho từng chỗ trống, rồi chọn tên truyện hay nhất.',
     4: 'Đọc bài, chọn từ đúng cho từng chỗ trống.', 5: 'Đọc truyện rồi viết 1, 2 hoặc 3 từ để hoàn thành câu.'}
LS = {1: 'Nghe rồi nối tên với đúng người: bấm vào tên, sau đó bấm vào người trong tranh. Đường màu xanh dương là ví dụ. Có một tên không dùng đến.',
      2: 'Nghe rồi viết một từ hoặc một số vào từng chỗ trống.', 3: 'Nghe rồi chọn chữ cái của tranh đúng cho từng ô. Có tranh không dùng đến.', 4: 'Nghe rồi chọn tranh đúng cho từng câu hỏi.'}


def part(t, kind, bs, au=None):
    """kind: MATCH, GRAM, DICT hoặc ('R', số Part, tên đề), ('L', số Part, tên đề)"""
    if len(kind) == 4: tag, boo, note, desc = kind
    else:
        k, n, lv = kind; s = 'Reading' if k == 'R' else 'Listening'
        tag, boo, note, desc = f'{s} Part {n}', 'read' if k == 'R' else 'listen', f'Đề {lv} · {s} Part {n}', (R if k == 'R' else LS)[n]
        if lv == 'Flyers' and s == 'Reading': desc = {2: 'Đọc hội thoại, chọn câu trả lời trong khung cho từng lượt nói. Có câu không dùng đến.', 5: desc.replace('1, 2 hoặc 3', '1, 2, 3 hoặc 4')}.get(n, desc)
        t = f'{lv} {s} Part {n} – {t}'
    return (t, tag, boo, note, desc, bs, au or {})
