"""Handout Test 5 cho KET C 2026 Day 22–25 (ket-c-2026-day22-test5 … day25-test5): Reading Part 2–5 và Listening Part 2–5.
Chữ đọc thẳng từ file Word Handout 2 trong ket-c-dayNN/handouts, file nghe là Track 22–25.
python3 test5.py <thư mục Track 22.mp3…25.mp3>"""
from de_web import *
import docx
from docx.oxml.ns import qn
TK = Path(sys.argv[1])


def nap(n):
    """các dòng chữ và ảnh của handout theo đúng thứ tự"""
    d = docx.Document(next((ROOT / f'ket-c-day{n}/handouts').glob('*Handout-2_Test5*.docx'))); L, anh = [], []
    for p in d.element.body.iter(qn('w:p')):
        for b in p.iter(qn('a:blip')): anh.append(d.part.related_parts[b.get(qn('r:embed'))].blob); L.append('[IMG]')
        t = ''.join(x.text or '' for x in p.iter(qn('w:t'))).strip()
        if t: L.append(t)
    return L, anh


def doan(L, a, b): i = next(i for i, x in enumerate(L) if x.startswith(a)); return L[i + 1:next(j for j in range(i + 1, len(L)) if L[j].startswith(b))]
def khoa(L, ten):
    """khóa trong ANSWER KEY; bỏ phần giải thích trong ngoặc"""
    i = next(i for i, x in enumerate(L) if x.startswith('ANSWER KEY')); j = next(j for j in range(i, len(L)) if L[j].startswith(ten))
    return [m[1].strip() for m in re.finditer(r'\d+ (.+?)(?=\s{2,}\d+ |$)', re.sub(r' \([^)]*\)', '', L[j + 1]))]
def abc(L):
    """'14  câu hỏi' rồi 'A  …', 'B  …', 'C  …'"""
    q = []
    for x in L:
        m = re.match(r'(\d+)\s{2,}(.*)', x); o = re.match(r'([A-H])\s{2}(.*)', x)
        if m: q.append([int(m[1]), m[2], []])
        elif o and q: q[-1][2].append(o[2])
    return q
def loi(L, tach=False):
    """lời thoại; tach: mỗi câu một đoạn"""
    i = next(i for i, x in enumerate(L) if x.startswith('Transcript')); s = [[]]
    for x in L[i + 1:]:
        if x.startswith(('Source:', 'You will hear')): continue
        if tach and re.match(r'\d+\s{2}', x):
            s.append([]); continue
        m = re.match(r'(\w+):\s+(.*)', x); s[-1].append((m[1], m[2]) if m else ('', x))
    return [g for g in s if g]
def lam(n, title, anh, P):
    out = ROOT / f'ket-c-2026-day{n}-test5'; shutil.rmtree(out, ignore_errors=True); (out / 'audio').mkdir(parents=True); (out / 'img').mkdir()
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(TK / f'{n}.mp3'), '-ac', '1', '-b:a', '64k', str(out / 'audio/full.mp3')], check=True)
    from PIL import Image
    import io
    for i, a in enumerate(anh, 1): Image.open(io.BytesIO(a)).convert('RGB').save(out / f'img/{i}.webp', quality=86)
    dung(out.name, n, ' · Test 5', title, P)
A = 'ABCDEFGH'
hinh = lambda i, alt: f'<img class="pic" style="display:block;margin:6px 0 10px;border-radius:12px" src="../img/{i}.webp" alt="{alt}">'

L, anh = nap(22); TEN = ['Ariel', 'Clive', 'Vicky']
R = [re.match(r'(\d+) (.*\?)$', x) for x in doan(L, 'Reading – Part 2', 'FREE TIME')]; R = [m for m in R if m]
V = doan(L, 'FREE TIME', 'Listening –'); V = {t: V[V.index(t.upper()) + 1] for t in TEN}
G = doan(L, 'PHOTO COMPETITION', 'ANSWER KEY'); G = list(zip(G[::2], G[1::2])); K = khoa(L, 'Listening')
THEM = {'nature': 'nature', 'school office': 'school office|the school office', 'Tuesday': 'Tuesday', '3': '3|three', 'backpack': 'backpack|a backpack'}
lam(22, 'KET Test 5 · Reading & Listening Part 2', anh, [
    doc('Reading Part 2 · KET Test 5', [M(m[2], TEN, k, no=int(m[1])) for m, k in zip(R, khoa(L, 'Reading'), strict=True)], [f'<b>{t.upper()}</b>{hinh(i, t)}{V[t]}' for i, t in enumerate(TEN, 1)], tieude='FREE TIME & HOBBIES', split=True),
    nghe('Listening Part 2 · KET Test 5', [dict(t='gap', no=i, q=f'{a} [[{THEM[k]}]]') for i, ((a, _), k) in enumerate(zip(G[1:], K, strict=True), 6)], loi(L),
         rub='For each question, write the correct answer in the gap. Write one word or a number or a date or a time.', pre=f'<div class="pr-note">You will hear a teacher telling some boys and girls about a photo competition.<br><b>PHOTO COMPETITION</b> · {G[0][0]} {G[0][1]}</div>')])

L, anh = nap(23); R = doan(L, 'Reading – Part 3', 'Listening –'); i = R.index('[IMG]')
lam(23, 'KET Test 5 · Reading & Listening Part 3', anh, [
    doc('Reading Part 3 · KET Test 5', [M(q, o, k, no=n) for (n, q, o), k in zip(abc(R[i:]), khoa(L, 'Reading'), strict=True)], R[3:i] + [hinh(1, 'Learning to save money')], tieude=f'{R[1]} · {R[2]}', split=True),
    nghe('Listening Part 3 · KET Test 5', [M(q, o, k, no=n) for (n, q, o), k in zip(abc(doan(L, 'Listening – Part 3', 'ANSWER KEY')), khoa(L, 'Listening'), strict=True)], loi(L), rub='You will hear Monica and her friend Jonathan talking about a holiday. For each question, choose the correct answer.')])

L, anh = nap(24); R = doan(L, 'Reading – Part 4', 'Listening –'); i = R.index('19'); O = [x[2:].strip() for x in R[i:] if re.match(r'[ABC] ', x)]
lam(24, 'KET Test 5 · Reading & Listening Part 4', anh, [
    doc('Reading Part 4 · KET Test 5', [M('', O[3 * j:3 * j + 3], k, no=19 + j) for j, k in enumerate(khoa(L, 'Reading'))], [re.sub(r'\((\d+)\) …+', r'{\1}', x) for x in R[2:i]] + [hinh(1, 'The Grand Canyon')], tieude=R[1], split=True),
    nghe('Listening Part 4 · KET Test 5', [M(q, o, k, no=n) for (n, q, o), k in zip(abc(doan(L, 'Listening – Part 4', 'ANSWER KEY')), khoa(L, 'Listening'), strict=True)], loi(L, True), 'Question')])

L, anh = nap(25); R = doan(L, 'EMAIL', 'Listening –'); K = iter(x.replace(' / ', '|') for x in khoa(L, 'Reading'))
van = [re.sub(r'\(0\) …+from…+', '<u>from</u>', x) for x in R[1:] if x != '[IMG]']; van = [re.sub(r'\(\d+\) …+', lambda _: f'[[{next(K)}]]', x) for x in van]
f, t = re.match(r'From: (\w+)\s+To: (\w+)', R[0]).groups()
S = doan(L, 'Example:  0', 'ANSWER KEY'); mon = [re.sub(r'^[A-H]\s+', '', x) for x in S if re.match(r'[A-H]\s{2}', x)]; nguoi = [re.match(r'(\d+) (\w+)', x) for x in S if re.match(r'\d+ \w', x)]
KL = khoa(L, 'Listening'); assert KL[4] == 'A'; KL[4] = 'H'      # khóa in ghi 25 A nhưng file nghe nói Colin "is really into Science" (H)
lam(25, 'KET Test 5 · Reading & Listening Part 5', anh, [
    doc('Reading Part 5 · KET Test 5', [], [f'<b>From:</b> {f}<br><b>To:</b> {t}'] + van + [hinh(1, 'Japan')], rub='For each question, write the correct answer. Write ONE word for each gap. Example: (0) from', tieude='EMAIL', n=6),
    nghe('Listening Part 5 · KET Test 5', [M(m[2], mon, k, no=int(m[1])) for m, k in zip(nguoi, KL, strict=True)], loi(L), rub='You will hear Sam talking to his father about school subjects. Which subject does each of his classmates like? Example: Sam – C English')])
