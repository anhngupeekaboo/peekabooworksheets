"""Ba khóa 30 Day (IELTS 4.0–4.5, 4.5–5.0, 5.0–5.5) dựng từ CÙNG nguồn với khóa 72 Day.
Mỗi khóa = 24 Day cũ (đúng thứ tự) + 6 Day mới: 4 buổi luyện đề (p1…p12, một buổi mỗi Unit) và 2 buổi chữa bài thi (c1…c6).
Sửa một bài trong data_u*.py thì cả khóa 72 Day và ba khóa mới cùng đổi. Trang của khóa 72 Day (ielts-45-day*) không bị đụng tới.
Dùng: python3 tools/ielts45/build.py --khoa 1|2|3 [--only N] [--audio] [--pdf]   ->   ielts-<id>-day<N>/ và ielts-<id>-day<N>-ve-nha/
course(DAYS, k) nhận 72 Day đã qua mọi bước của build.py và trả về các Day của khóa k (Day mới chưa soạn thì bỏ qua và báo)."""
import copy, glob, importlib, json, math, os, re, shutil
import ontu

HERE = os.path.dirname(os.path.abspath(__file__))
KHOA = {1: dict(id='4045', ten='IELTS 4.0–4.5', mock=(1, 2)), 2: dict(id='4550', ten='IELTS 4.5–5.0', mock=(3, 4)), 3: dict(id='5055', ten='IELTS 5.0–5.5', mock=(5, 6))}
LICH = {   # số = Day cũ của khóa 72 Day · chữ = Day mới (p: luyện đề của một Unit, c: chữa bài thi thử)
 1: [1, 2, 3, 4, 'p1', 5, 6, 7, 8, 9, 'p2', 10, 11, 12, 'c1', 13, 14, 15, 16, 'p3', 17, 18, 19, 20, 21, 'p4', 22, 23, 24, 'c2'],
 2: [25, 26, 27, 28, 'p5', 29, 30, 31, 32, 'p6', 33, 34, 35, 36, 'c3', 37, 38, 39, 40, 'p7', 41, 42, 43, 44, 45, 'p8', 46, 47, 48, 'c4'],
 3: [49, 50, 51, 52, 'p9', 53, 54, 55, 56, 57, 'p10', 58, 59, 60, 'c5', 61, 62, 63, 64, 'p11', 65, 66, 67, 68, 69, 'p12', 70, 71, 72, 'c6']}
assert all(len(v) == 30 and [x for x in v if isinstance(x, int)] == list(range(24 * k - 23, 24 * k + 1)) for k, v in LICH.items())
MAP = {x: (k, n) for k, v in LICH.items() for n, x in enumerate(v, 1)}   # Day cũ hoặc tên Day mới -> (khóa, Day mới)
CHEN = {(2, 1): 1, (3, 1): 1}   # số trang chèn vào ĐẦU buổi trên lớp (trang ôn khóa trước), để tính lại bai-N của trang flashcard
pre = lambda k: f'ielts-{KHOA[k]["id"]}-day'

# ------------------------------------------------------------ câu nhắc tới Day, Unit, Mock test của khóa khác: viết lại bằng tay (Day cũ -> [(câu cũ, câu mới)])
SUA = {
 24: [('Next week, we start Unit 5. It’s about [[animals]], so bring a [[photo]] of your pet.', 'The next course starts with Unit 5. It’s about [[animals]], so bring a [[photo]] of your pet.')],
 25: [('Upgrade of Day 23 · puffins on Skerry Island', 'Upgrade of your trend words · puffins on Skerry Island'),
      ('On Day 23 you wrote “The number rose in 2022”.', 'You can already write “The number rose in 2022”.')],
 28: [('Unit 3: markers for time to think. Unit 4: markers for opinions. Today: markers for stories.', 'You may know markers for time to think and markers for opinions. Today: markers for stories.')],
 30: [('In Unit 4, the question was “Do you agree?”. Today it is “What is the best way …?”.', 'Some essay questions ask “Do you agree?”. Today the question is “What is the best way …?”.')],
 31: [('Upgrade of Unit 2 and Unit 4 · changing a bad habit', 'Upgrade of your essay sentences · changing a bad habit'),
      ('In Unit 2, you used because, although and which. In Unit 4, you added “instead of”. Today, two more tools!', 'Because, although, which and “instead of” make longer sentences. Today, two more tools!')],
 32: [('Main idea, explanation, example, result. You built this in Unit 2 and Unit 4. Now use it with “if”.', 'Main idea, explanation, example, result: the four steps of a body paragraph. Now use them with “if”.')],
 33: [('Units 3, 4 and 5 gave you 18 markers. Today, use them', 'You already know a lot of useful markers. Today, use them')],
 34: [('You will write these in Units 8 and 10.', 'You will write these in Unit 8 and in the next course.'),
      ('Bài nêu ý kiến (Unit 4).', 'Bài nêu ý kiến (khóa IELTS 4.0–4.5).')],
 35: [('You are halfway there.', 'You can do it.'),
      ('Halfway! Mock test 3', 'Mock test 3'),
      ('Halfway review – The bus driver’s notebook', 'Review – The bus driver’s notebook'),
      ('Halfway there', 'After the test'),
      ('You have learned hundreds of words since Day 1.', 'You have learned a lot of words in this course.'),
      ('Everything from Units 1 to 6', 'Everything from Units 5 and 6'),
      ('12 key words from Units 1 to 6', '12 key words from this course and the course before'),
      ('Bốn lớp từ Unit 2.', 'Bốn lớp của một đoạn thân bài.')],
 36: [('Halfway! Mock test 3', 'Mock test 3'),
      ('Halfway there', 'After the test'),
      ('18 common mistakes from Units 1 to 6', '18 common mistakes of IELTS students')],
 39: [('You met Matching information on Day 11.', 'You already know Matching information.'),
      ('🔁 Flashback (Unit 2).', '🔁 Flashback (the course before).')],
 40: [('Flashback to Unit 2 · introduction', 'Flashback to the course before · introduction'),
      ('A flashback to Unit 2! You wrote about advantages and disadvantages a long time ago. Let’s see what you remember.', 'A flashback to the course before! Advantages and disadvantages: let’s see what you remember.')],
 43: [('🔁 Flashback (Unit 2).', '🔁 Flashback (the course before).'),
      ('You know “although” from Unit 2', 'You know “although” already')],
 44: [('You have used this since Unit 2', 'You have used this before'),
      ('Flashback to Unit 1 · a short report', 'Flashback to the course before · a short report'),
      ('A flashback to Unit 1! Do you remember', 'A flashback to the course before! Do you remember')],
 48: [('Next week, Unit 9 is about [[water]]. Please bring a [[bottle]], not an umbrella!', 'The next course starts with Unit 9. It’s about [[water]], so bring a [[bottle]], not an umbrella!'),
      ('Everything from Units 1 to 8 · the Reading test', 'Everything from Units 5 to 8 · the Reading test')],
 49: [('Your first process on Day 34 · who, which, where', 'The process diagram you already know · who, which, where'),
      ('You know these words from Unit 8', 'You know these words from the course before')],
 51: [('You know this from Day 34', 'You know this already'),
      ('🔁 Flashback (Unit 3).', '🔁 Flashback (an earlier course).')],
 54: [('Do you remember Day 1? You talked about your home there, too.', 'Do you remember your first talk about your home?')],
 55: [('🔁 Flashback (Unit 2).', '🔁 Flashback (an earlier course).')],
 56: [('Flashback to Unit 3 · a full report', 'Flashback to an earlier course · a full report'),
      ('A flashback to Unit 3! One table', 'A flashback to an earlier course! One table')],
 59: [('On Day 47, you learned the four questions of the examiner.', 'You already know the four questions of the examiner.'),
      ('🔁 Flashback (Unit 2).', '🔁 Flashback (an earlier course).')],
 60: [('Compare with Mock test 4. How many points did you win or lose?', 'Compare with your last mock test. How many points did you win or lose?'),
      ('Compare with Mock test 4.', 'Compare with your last mock test.'),
      ('Everything from Units 1 to 10 · the Reading test', 'Everything from Units 9 and 10 · the Reading test')],
 61: [('You learned “bigger” on Day 12.', 'You already know “bigger”.'),
      ('On Day 1, “I live in …” was enough.', 'When you started IELTS, “I live in …” was enough.'),
      ('Two charts from Unit 5 · comparatives from Unit 3', 'Reports with two charts · comparatives'),
      ('The upgrade of Unit 1 · 3 questions with A-I-M-E', 'The upgrade of your Part 1 answers · 3 questions with A-I-M-E')],
 63: [('🔁 Flashback (Unit 3).', '🔁 Flashback (an earlier course).')],
 64: [('whose (Unit 8) links Chart 1 and Chart 2', 'whose links Chart 1 and Chart 2')],
 67: [('🔁 Flashback (Unit 3).', '🔁 Flashback (an earlier course).')],
 70: [('Seventy lessons ago, you wrote your first title.', 'Many lessons ago, you wrote your first title.')],
 71: [('Compare with Mock test 3.', 'Compare with Mock test 5.'),
      ('compare them with Mock test 3', 'compare them with Mock test 5'),
      ('Everything from Units 1 to 12', 'Everything from Units 9 to 12'),
      ('12 key words from Units 7 to 12', '12 key words from this course and the course before')],
 72: [('20 common mistakes from the whole course', '20 common mistakes of IELTS students'),
      ('Compare Mock test 3 and Mock test 6', 'Compare Mock test 5 and Mock test 6'),
      ('Seventy-two lessons ago, you opened this page for the first time.', 'Some months ago, you opened this page for the first time.'),
      ('and I have written twelve reports and twelve essays.', 'and I have written a lot of reports and essays.'),
      ('Well, everyone, this is our [[last]] dictation.', 'Well, everyone, this is almost our [[last]] dictation.'),
      ('The last lesson', 'Almost the last lesson')],
}
# ------------------------------------------------------------ số trang sách: dò với mục lục chính thức của Cambridge (Complete IELTS Bands 4–5 SB: Unit 4 trang 37–45, Review 46–47, Unit 5 trang 48–56, Unit 6 trang 57–65, Review 66–67)
# Nguồn 72 Day ghi lệch các trang của Unit 4, 5, 6 (ví dụ Unit 6 «SB pages 68–71» trùng với Unit 7). File sách trong Drive là bản scan không đọc được chữ, nên ở ba khóa mới ghi theo Unit và khoảng trang đã dò, không ghi trang của từng phần.
# Chỉ sửa ở ba khóa mới: trang của khóa 72 Day giữ nguyên cho tới khi cô đồng ý sửa.
TRANG = {
 18: [('Complete SB pages 38 (Starting off), 42–43 (Vocabulary, Speaking), 45 (Key grammar)', 'Complete SB Unit 4, pages 37–45 (Starting off, Vocabulary, Speaking, Key grammar)')],
 19: [('Complete SB pages 39–41 (Reading 1), 41 (Listening), 44 (Writing)', 'Complete SB Unit 4, pages 37–45 (Reading 1, Listening, Writing)'), ('SB pages 39–41 (Reading 1)', 'SB Unit 4, pages 37–45 (Reading 1)')],
 20: [('Complete SB pages 41–42 (Reading 2), 44–45 (Writing)', 'Complete SB Unit 4, pages 37–45 (Reading 2, Writing)')],
 23: [('SB pages 48–49', 'SB pages 46–47')],
 25: [('Complete SB pages 50 (Starting off), 54–55 (Vocabulary, Speaking), 57 (Key grammar)', 'Complete SB Unit 5, pages 48–56 (Starting off, Vocabulary, Speaking, Key grammar)')],
 26: [('Complete SB pages 51–53 (Reading 1), 53 (Listening), 56 (Writing)', 'Complete SB Unit 5, pages 48–56 (Reading 1, Listening, Writing)'), ('SB pages 51–53 (Reading 1)', 'SB Unit 5, pages 48–56 (Reading 1)')],
 27: [('Complete SB pages 53–54 (Reading 2), 55–57 (Speaking, Writing)', 'Complete SB Unit 5, pages 48–56 (Reading 2, Speaking, Writing)')],
 30: [('Complete SB pages 60 (Starting off), 64–65 (Vocabulary), 67 (Key grammar)', 'Complete SB Unit 6, pages 57–65 (Starting off, Vocabulary, Key grammar)')],
 31: [('Complete SB pages 61–63 (Making a change), 63 (Successful people), 66 (Writing)', 'Complete SB Unit 6, pages 57–65 (Making a change, Successful people, Writing)'), ('SB pages 61–63 (Reading 1)', 'SB Unit 6, pages 57–65 (Reading 1)')],
 32: [('Complete SB pages 68–69 (Reading 2)', 'Complete SB Unit 6, pages 57–65 (Reading 2)')],
 34: [('SB pages 70–71', 'SB pages 66–67')],
}
GIU = {72: (1,)}   # Day cũ -> số Day giữ nguyên trong câu chữ: «Day 1» ở buổi cuối khóa 3 là buổi đầu của chính khóa đó
DAYRE = re.compile(r'\b(Days?) (\d+)((?:(?:, | and |–)\d+)*)')
SRC = re.compile(r'\.\./\.\./ielts-45-day(\d+)/bai-(\d+)/audio/')
UNITVI = re.compile(r', Unit (\d+)\.$')
UNITRE = re.compile(r'(?<!B1 )\bUnits? \d+(?:(?:, | and | to |–)(?:Unit )?\d+)*')
UNITOK = {'You know this frame from Unit 2, Unit 4 and Unit 6. Only the jobs of the paragraphs are new.'}   # câu thuộc công thức (có trong Formula bank): giữ nguyên

def _walk(o, f):
    """đổi mọi chuỗi trong một Day (giữ nguyên các đối tượng dùng chung như d['lis'], d['on'])"""
    if isinstance(o, str): return f(o)
    if isinstance(o, dict):
        for a in list(o): o[a] = _walk(o[a], f)
        return o
    if isinstance(o, list):
        for i, v in enumerate(o): o[i] = _walk(v, f)
        return o
    if isinstance(o, tuple): return tuple(_walk(v, f) for v in o)
    return o

def doi(d, k, log):
    """một Day cũ sang Day của khóa k: số Day trong câu chữ, đường dẫn tiếng của thẻ ôn"""
    old = d['old']
    for a, b in SUA.get(old, []) + TRANG.get(old, []):
        hit = [0]
        def f(s):
            if a in s: hit[0] += 1; return s.replace(a, b)
            return s
        _walk(d, f); assert hit[0], f'Day {old}: không thấy câu cần sửa: {a}'
    def src(m):
        kk, n = MAP[int(m[1])]; return f'../../{pre(kk)}{n}/bai-{int(m[2]) + CHEN.get((kk, n), 0)}/audio/'
    def num(m):
        def one(n):
            if n in GIU.get(old, ()): return str(n)
            kk, nn = MAP[n]
            if kk != k: raise SystemExit(f'Day {old}: câu nhắc tới Day {n} của khóa khác, cần thêm vào SUA: {m.string[max(0, m.start() - 60):m.end() + 60]}')
            return str(nn)
        s = f'{m[1]} {one(int(m[2]))}' + ''.join(one(int(x)) if x.isdigit() else x for x in re.findall(r'\d+|, | and |–', m[3]))
        if s != m[0]: log.append((old, m[0], s))
        return s
    vi = re.compile(r'Từ (?:mới )?của Day (\d+):'); ku = lambda n: (n - 1) // 4 + 1   # Unit -> khóa
    def f(s):
        s = SRC.sub(src, s)
        s = UNITVI.sub(lambda m: m[0] if ku(int(m[1])) >= k else f', khóa {KHOA[ku(int(m[1]))]["ten"]}.', s)   # giải thích đáp án «…, Unit N.»: từ học ở khóa trước
        s = vi.sub(lambda m: m[0] if MAP[int(m[1])][0] == k else f'Từ của khóa {KHOA[MAP[int(m[1])][0]]["ten"]}:', s)   # giải thích đáp án: từ học ở khóa trước
        return DAYRE.sub(num, s)
    _walk(d, f)
    # còn câu nào nhắc Unit của khóa trước thì báo (trang Formula bank giữ nhóm «From the course before» nên được nhắc)
    for part in ('cls', 'hw'):
        for x in d.get(part, []):
            if str(x.get('title', '')).startswith('Formula bank'): continue
            def g(s):
                for m in UNITRE.finditer(s):
                    if s not in UNITOK and any(int(n) < 4 * k - 3 for n in re.findall(r'\d+', m[0])): log.append((old, 'UNIT', s[max(0, m.start() - 50):m.end() + 50]))
                return s
            _walk(x, g)
    for s in d.get('path', []):
        if any(int(n) < 4 * k - 3 for m in UNITRE.finditer(s) for n in re.findall(r'\d+', m[0])): log.append((old, 'UNIT', s))

# ------------------------------------------------------------ thẻ ôn từ: từ của khóa trước
def on_tu(d, k):
    """Word review: từ học ở khóa trước ghi rõ «from the course before» và cho xem nghĩa trước khi hỏi"""
    lo = 24 * k - 23
    for x in d['hw']:
        if x['t'] != 'review' or not x.get('words'): continue
        tr = [w for w in x['words'] if w['n0'] < lo]
        if not tr: continue
        for w in x['words']: w['truoc'] = w['n0'] < lo
        a = sum(w['age'] == 'w' and not w['truoc'] for w in x['words']); b = sum(w['age'] != 'w' and not w['truoc'] for w in x['words'])
        x['sub'] = ' · '.join(s for s in (f'{a} words from last week' if a else '', f'{b} words from last month' if b else '', f'{len(tr)} words from the course before') if s)
        x['say'] = 'Some of these words are from the course before. Read their meanings first, then test yourself!'
        x['before'] = [w['v'] for w in tr]

# ------------------------------------------------------------ Day 1 của khóa 2 và 3: 10 phút ôn 10 từ và 5 công thức của khóa trước
ON = {   # khóa -> (10 từ, 5 công thức (Unit, số), phút mới của các bài cũ, 15 câu hỏi)
 2: dict(words=['increase', 'decrease', 'remain stable', 'peak', 'gradually', 'sharply', 'affordable', 'opportunity', 'reduce', 'improve'], fs=[(1, 8), (1, 9), (1, 11), (2, 6), (4, 11)], mins=[7, 3, 5, 23, 24, 18],
         qs=[('Sales went up from 20 to 50. = Sales ___.', 'increased|decreased|remained stable', 'increase: tăng.'),
             ('The price went down. = There was a [[decrease]] in the price. (d…)', 'decrease: sự giảm. Cũng là động từ: giảm.'),
             ('The number was 30 in 2020, 30 in 2021 and 30 in 2022. It ___.', 'remained stable|reached a peak|rose sharply', 'remain stable: giữ nguyên, ổn định.'),
             ('The highest point of a line on a graph is the [[peak]]. (p…)', 'peak: đỉnh, mức cao nhất.'),
             ('The number rose from 10 to 12 in ten years. It rose ___.', 'gradually|sharply|twice', 'gradually: dần dần, chậm.'),
             ('The number rose from 10 to 90 in one year. It rose [[sharply]]. (s…)', 'sharply: mạnh, đột ngột.'),
             ('Students need ___ rooms: rooms that are not too expensive.', 'affordable|available|reliable', 'affordable: giá phải chăng.'),
             ('A big city gives young people the [[opportunity]] to find a good job. (o…)', 'opportunity: cơ hội.'),
             ('New bus lanes can ___ traffic jams. Then there are fewer of them.', 'reduce|improve|cause', 'reduce: giảm bớt.'),
             ('I want to [[improve]] my writing. I want to make it better. (i…)', 'improve: cải thiện.'),
             ('The line graph [[illustrates|shows]] the number of visitors to a zoo.', 'Mở bài: The graph illustrates + danh từ.'),
             ('___, the number of visitors rose, while the number of tickets fell.', 'Overall|Looking first|For example', 'Câu ý chung mở bằng Overall.'),
             ('The figure for cats is 30%, [[compared]] with 12% for birds.', 'compared with: so với.'),
             ('___ the zoo is expensive, I believe that it is a good place for children.', 'Although|Because|So', 'Hai ý trái ngược: Although.'),
             ('~This is because animals need a lot of space.', 'This is because + lý do.')]),
 3: dict(words=['process', 'stage', 'collect', 'sort', 'pour', 'heat', 'melt', 'transport', 'protect', 'damage'], fs=[(6, 11), (6, 12), (6, 13), (8, 4), (8, 5)], mins=[7, 3, 5, 23, 24, 18],
         qs=[('Making new paper from old newspapers is a long ___: there are many steps.', 'process|stage|habit', 'process: quy trình, gồm nhiều bước.'),
             ('The first [[stage]] of the process is the collection of old paper. (s…)', 'stage: giai đoạn, một bước của quy trình.'),
             ('Every Monday, a van goes from house to house to ___ the old newspapers.', 'collect|melt|pour', 'collect: thu gom.'),
             ('Workers [[sort]] the paper into two groups: white paper and coloured paper. (s…)', 'sort: phân loại, chia thành nhóm.'),
             ('Then they ___ water onto the paper to make it soft.', 'pour|sort|heat', 'pour: rót, đổ chất lỏng.'),
             ('They [[heat]] the wet paper to 60 degrees to make it hot. (h…)', 'heat: đun nóng.'),
             ('Ice ___ when it is warm: it changes into water.', 'melts|collects|protects', 'melt: tan chảy.'),
             ('Vans [[transport]] the new paper from the factory to the shops. (t…)', 'transport (động từ): vận chuyển.'),
             ('A plastic cover can ___ the paper from the rain. It keeps the paper safe.', 'protect|damage|limit', 'protect: bảo vệ.'),
             ('Rain can [[damage]] paper: then the paper is not as good as before. (d…)', 'damage: làm hư hại.'),
             ('They collect the newspapers. = The newspapers [[are collected]].', 'Bị động hiện tại: are + V3. Newspapers là số nhiều.'),
             ('The paper ___ in hot water.', 'is washed|are washed|is wash', 'The paper là số ít: is + V3.'),
             ('___ the paper is clean, it is pressed.', 'Once|Finally|Next', 'Once + mệnh đề: ngay khi. Sau Finally và Next là dấu phẩy.'),
             ('Overall, there are six stages in the process, [[beginning]] with the collection of old paper and ending with the sale of new paper. (begin)', 'beginning with … and ending with …'),
             ('~There are machines which sort the paper by colour.', 'which + động từ: mệnh đề quan hệ chỉ vật.')]),
}

def on_dau(d, k, DAYS):
    c = ON.get(k)
    if not c: raise SystemExit(f'khóa {k}: chưa soạn phần ôn đầu khóa (ON)')
    truoc = KHOA[k - 1]['ten']; V = {v[0]: v for o in DAYS[:24 * (k - 1)] for x in o['cls'] if x['t'] == 'flash' for v in x['vocab']}
    ws = [V[w] for w in c['words']]; F = {}
    for o in DAYS[:24 * (k - 1)]:   # công thức: lấy ở Formula bank của khóa trước, số và chữ giữ nguyên
        for x in o['cls']:
            for b in x.get('blocks', []):
                if b['b'] == 'bank':
                    for u, lab, fs in b['units']:
                        for f in fs: F[(u, f[0])] = (lab, f)
    rows = ''.join(f'<tr><th>{w[0]}<br><small>{w[1]}</small></th><td>{w[2]}<br><em lang="vi">{w[3]}</em></td></tr>' for w in ws)
    fr = [(f'Unit {u} · Formula {n}: {F[(u, n)][1][1]}', F[(u, n)][1][2], F[(u, n)][1][3]) for u, n in c['fs']]
    page = {'t': 'page', 'title': f'Welcome back – Words and formulas from {truoc}', 'group': 'Review', 'boo': 'cheer', 'sub': f'{len(ws)} words and {len(fr)} formulas that you need today · {len(c["qs"])} questions',
            'say': 'A new course, but not a new start! You already know these words and formulas. Look at them again, then test yourself.',
            'blocks': [{'b': 'text', 'html': f'<h3>{len(ws)} words from {truoc}</h3><p>Read each word and its meaning. Cover the right side and say the meaning again.</p><table class="form k3w"><tbody>{rows}</tbody></table>'},
                       {'b': 'recap', 'title': f'{len(fr)} key formulas from {truoc}', 'tip': 'Say your own sentence with each formula.', 'rows': fr},
                       {'b': 'set', 'tag': 'Check', 'title': f'Words and formulas · {len(c["qs"])} questions', 'r': '✍️ Questions 1–10 are about the words. Questions 11–15 are about the formulas.', 'qs': c['qs']}]}
    assert len(c['mins']) == len(d['cls']) and 10 + sum(c['mins']) == 90, 'phút của buổi đầu khóa phải cộng đủ 90'
    d['cls'] = [page] + d['cls']; d['mins'] = [10] + c['mins']
    d['path'] = [f'{len(ws)} words and {len(fr)} formulas from {truoc}'] + d['path'][1:]

# ------------------------------------------------------------ Day mới
BT = {m[1]: json.loads(m[2]) for m in re.finditer(r'(\w):(\[\[[\d.,\[\]]+\]\])', re.search(r'const BT=\{(.*?)\};', open(os.path.join(HERE, 'i45.js'), encoding='utf8').read())[1])}
def band_table(NL, NR):
    """bảng đổi số câu đúng ra band của một đề thi thử (Listening NL câu, Reading NR câu), cùng công thức với I45.band: không đổi thang điểm"""
    def cut(k, N):
        c = []
        for m, b in BT[k]:
            x = math.ceil(m * N / 40)
            if not c or x != c[-1][0]: c.append((x, b))
        return {b: (f'{x}–{N}' if x < N else str(N)) if i == 0 else (f'{x}–{c[i-1][0]-1}' if c[i-1][0] - 1 > x else str(x)) for i, (x, b) in enumerate(c)}
    L, R = cut('L', NL), cut('R', NR)
    return ('<table class="tb k3b"><thead><tr><th>Band</th><th>Listening<br><small>correct answers out of ' + str(NL) + '</small></th><th>Reading<br><small>correct answers out of ' + str(NR) + '</small></th></tr></thead><tbody>'
            + ''.join(f'<tr><th>{b:.1f}</th><td>{L.get(b, "–")}</td><td>{R.get(b, "–")}</td></tr>' for b in sorted(set(L) | set(R), reverse=True)) + '</tbody></table>')

def moi(key, k, n, DAYS, truoc):
    """Day mới: lấy nội dung ở moi_k<khóa>.py; những phần dùng lại bài cũ (thẻ từ, đề thi thử) lấy thẳng từ nguồn 72 Day"""
    try: M = importlib.import_module(f'moi_k{k}')
    except ModuleNotFoundError: return None
    if key not in M.NEW: return None
    d = copy.deepcopy(M.NEW[key]); d['day'] = n; d['old'] = truoc; d['moi'] = key
    V = {v[0]: (v, o['day'], i, j) for o in DAYS for i, x in enumerate(o['cls'], 1) if x['t'] == 'flash' for j, v in enumerate(x['vocab'], 1) if not (o['day'] > truoc)}
    first = {}
    for o in DAYS:   # trang flashcard đầu tiên có từ đó (tiếng của thẻ nằm ở đó)
        for i, x in enumerate(o['cls'], 1):
            if x['t'] == 'flash':
                for j, v in enumerate(x['vocab'], 1): first.setdefault(v[0], (v, o['day'], i, j))
    for part in ('cls', 'hw'):
        for i, x in enumerate(d[part]):
            if x['t'] == 'warm':   # khởi động: thẻ ôn các từ đã học sẽ gặp trong bài hôm nay
                ws = []
                for w in x['words']:
                    v, n0, bi, j = first[w]; assert n0 <= truoc, f'{key}: từ {w} chưa học tới'
                    kk, nn = MAP[n0]; ws.append({'v': v, 'src': f'../../{pre(kk)}{nn}/bai-{bi + CHEN.get((kk, nn), 0)}/audio/', 'k': j, 'n0': n0, 'age': 'w'})
                seen = [{'v': v[0]} for v in V.values()]
                d[part][i] = {'t': 'review', 'group': 'Vocabulary', 'boo': 'cheer', 'title': x['title'], 'sub': x['sub'], 'say': x['say'], 'words': ws, 'vocab': [w['v'] for w in ws], 'quiz': ontu.quiz(ws, seen, n)}
            for b in x.get('blocks', []):
                if b.get('model') == '@mock':   # bài mẫu của đề thi thử: lấy nguyên từ đề
                    o = DAYS[b['of'] - 1]; ms = [(y['title'].replace('Test – ', ''), c['model']) for p in ('cls', 'hw') for y in o[p] for c in y.get('blocks', []) if c['b'] == 'write' and y['title'].startswith('Test – ')]
                    b['model'] = ''.join(f'<p><b>Sample answer · {t}</b></p>{m}' for t, m in ms)
                    ch = next((c['chart'] for p in ('cls', 'hw') for y in o[p] for c in y.get('blocks', []) if c['b'] == 'write' and c.get('chart')), None)   # biểu đồ Task 1 của đề (Mock 4: Task 1 nằm ở phần về nhà)
                    if ch: b['chart'] = ch
                if b['b'] == 'text' and '@bands' in b.get('html', ''):
                    b['html'] = re.sub(r'@bands:(\d+):(\d+)', lambda m: band_table(int(m[1]), int(m[2])), b['html'])
            if x.get('from'):   # bài đọc hoặc bài nghe của đề thi thử dùng lại để chữa: lấy nguyên văn từ đề, chỉ đánh dấu chứng cứ theo câu hỏi mới
                dn, *vt = x.pop('from'); o = DAYS[dn - 1][vt[0] if len(vt) == 2 else 'cls'][vt[-1]]   # (Day cũ, vị trí) hoặc (Day cũ, 'hw', vị trí)
                if x['t'] == 'read':
                    t = re.sub(r'</?span[^>]*>', '', o['text']); x['ptitle'] = o['ptitle']
                    for q, ph in enumerate(x.pop('ev'), 1):
                        assert t.count(ph) == 1, f'{key}: chứng cứ câu {q} phải có đúng một lần trong bài: {ph}'; t = t.replace(ph, f'<span class="ev" data-q="{q}">{ph}</span>')
                    x['text'] = t
                else:
                    lines = {s for y in DAYS[dn - 1]['cls'] if y['t'] == 'listen' for w, s in y['audio']}
                    assert all(s in lines for w, s in x['audio']), f'{key}: câu nghe lại phải lấy nguyên từ đề'
    for a, g in (('lis', 'Extra practice'), ('red', 'Extra reading')):   # Extra practice của Day mới: bài nghe và bài đọc mới, nằm trong phần về nhà
        d[a]['group'] = g; d['hw'] = d['hw'] + [d[a]]
    name = lambda t: t.split(' – ', 1)[-1]
    d['extra'] = [(a[0].upper(), name(d[a]['title']), f"bai-{d['hw'].index(d[a]) + 1}/") for a in ('lis', 'red')]
    return d

def xep(k):
    """bài kiểm tra xếp lớp của khóa k (2 hoặc 3), làm trước Day 1: nội dung ở xeplop.py, ra thư mục ielts-<id>-placement/"""
    import xeplop
    d = copy.deepcopy(xeplop.TEST[k]); d.update(day=0, old=24 * k - 23, xl=True, dir=f'ielts-{KHOA[k]["id"]}-placement', hw=[])
    return d

def course(DAYS, k, only=0, xl=False):
    if xl: course.log = []; return [xep(k)]
    out, log, thieu = [], [], []; truoc = 24 * k - 24
    for n, x in enumerate(LICH[k], 1):
        if isinstance(x, int): truoc = x
        if only and n != only: continue
        if isinstance(x, int):
            d = copy.deepcopy(DAYS[x - 1]); d['old'] = x; d['day'] = n
            doi(d, k, log)
            if k > 1:
                on_tu(d, k)
                for y in d['cls']:   # Formula bank: công thức của các khóa trước nằm trong nhóm đóng «From the course before»
                    for c in y.get('blocks', []):
                        if c['b'] == 'bank': c['truoc'] = 4 * (k - 1)
            if n == 1 and k > 1: on_dau(d, k, DAYS)
        else:
            d = moi(x, k, n, DAYS, truoc)
            if d is None: thieu.append(f'Day {n} ({x})'); continue
        out.append(d)
    if thieu: print(f'{KHOA[k]["ten"]}: chưa soạn', ', '.join(thieu))
    if not only and k > 1: out.append(xep(k))   # dựng cả khóa: có luôn bài kiểm tra xếp lớp
    for old, a, s in log:
        if a == 'UNIT': print(f'Day cũ {old}: còn nhắc Unit của khóa trước, cần thêm vào SUA: {s}')
    course.log = log
    return out


# ------------------------------------------------------------ tiếng của thẻ ôn từ khóa trước: chép vào chính trang đó, để mỗi khóa đứng riêng
def giu_tieng(root, DAYS, days, k):
    """các Day cũ: lời đọc không đổi thì dùng lại đúng file tiếng của khóa 72 Day (cùng một file, không thu lại); lời đọc có đổi thì giữ file mới"""
    loi = lambda x: json.dumps([x.get('audio'), x.get('segs'), [[v[0], v[2], v[4]] for v in x['vocab']] if x.get('t') == 'flash' else None], ensure_ascii=False, sort_keys=True, default=str)
    cu = moi = 0
    for d in days:
        if d.get('xl') or d.get('moi'): continue
        o = DAYS[d['old'] - 1]
        for part, suf in (('cls', ''), ('hw', '-ve-nha')):
            sh = CHEN.get((k, d['day']), 0) if part == 'cls' else 0   # trang ôn chèn ở đầu buổi: các trang cũ lùi một số
            for n, x in enumerate(d[part], 1):
                if n <= sh: continue
                a, b = f'{root}/ielts-45-day{d["old"]}{suf}/bai-{n - sh}/audio', f'{root}/{pre(k)}{d["day"]}{suf}/bai-{n}/audio'
                if not os.path.isdir(b): continue
                eq = loi(x) == loi(o[part][n - sh - 1])
                for f in os.listdir(b):
                    if not f.endswith('.mp3'): continue
                    if (eq or re.fullmatch(r'a[0-9a-f]{8}\.mp3', f)) and os.path.exists(f'{a}/{f}'): shutil.copyfile(f'{a}/{f}', f'{b}/{f}'); cu += 1
                    else: moi += 1
    return cu, moi

XREF = re.compile(r'\.\./\.\./ielts-(\d{4})-day(\d+)/bai-(\d+)/audio/([a-z]\d+\.mp3)')

def gom_tieng(root, made, k):
    """Trang của khóa k không được trỏ sang thư mục của khóa khác: tiếng của từ học ở khóa trước lấy từ trang flashcard gốc (khóa 72 Day) và chép vào audio/on<khóa>-<Day>-<bài>/ của chính trang đó"""
    ID = {v['id']: kk for kk, v in KHOA.items()}; n = [0]
    for f in made:
        for p in glob.glob(os.path.join(root, f, 'bai-*', 'index.html')):
            s = open(p, encoding='utf-8').read()
            def one(m):
                kk = ID[m[1]]
                if kk == k: return m[0]
                old = LICH[kk][int(m[2]) - 1]; src = os.path.join(root, f'ielts-45-day{old}', f'bai-{int(m[3]) - CHEN.get((kk, int(m[2])), 0)}', 'audio', m[4])
                sub = f'on{kk}-{m[2]}-{m[3]}'; dst = os.path.join(os.path.dirname(p), 'audio', sub); os.makedirs(dst, exist_ok=True)
                shutil.copy(src, os.path.join(dst, m[4])); n[0] += 1
                return f'audio/{sub}/{m[4]}'
            t = XREF.sub(one, s)
            if t != s: open(p, 'w', encoding='utf-8').write(t)
    return n[0]
