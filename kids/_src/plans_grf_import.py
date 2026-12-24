"""Lesson plan gốc của GRF Starters, GRF Movers, GRF Flyers, Flyers C (file .xlsx tải từ Google Sheets) → lesson-plan-src/plans.json.
Chỉ lấy nội dung dạy: buổi, bài, trang sách, từ vựng, ngữ pháp. Link, mật khẩu, tài khoản bị bỏ (repo công khai);
bài online, video mẫu và Mock Test do lpweb_extra.py / mock.py gắn.
Chạy: python3 kids/_src/plans_grf_import.py grf-movers-a=duong/dan/a.xlsx flyers-c=... (cấp không nêu thì giữ nguyên)"""
import json, os, re, sys
import openpyxl
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from plans_import import OUT, SECRET
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'tools', 'onday'))
from vocab import ROOT, words
DAYS = json.load(open(os.path.join(ROOT, 'office', 'days.json'), encoding='utf-8'))
HEAD = [('DAY', 'day'), ('UNIT', 'lesson'), ('SKILLS', 'lesson'), ('LESSONS', 'lesson'), ('COURSE BOOK', 'sb'), ('COLLINS', 'sb'), ('PRACTICE TESTS', 'sb'),
        ('SB', 'sb'), ('WB', 'wb'), ('HANDOUT', 'hd'), ('VOCABULARY', 'voc'), ('GRAMMAR', 'gr'), ('CONTENT', 'mix')]
SKIP = re.compile(r'(?i)^(\[?hd\]?\b|\[hd |trang tổng|bài \d+ ?[–-]|exercise \d+ ?[–-]|link\b|folder\b|canva\b|audio\b|https?:|ws (day|full)|note:|\+ (class|practice) mode|\[tài liệu|handout (r&w|listening)|day \d+ không có|buổi này không có|file nghe$|hoặc xem|1\. ?file$|\(lấy từ vựng|thông báo kết quả|(wb \+ )?ws\b|wb \+ ws|giáo viên có thể sửa|đối với các lớp đã nắm|\[day \d+\]|giáo viên chuẩn bị|\[demo|vocab unit \d+$|từ vựng theo đề|dùng lại |chấm sửa tại lớp, thông báo|formulas 1|nội dung luyện:$|xử lí các bài còn lại|test \d+ - (listening|reading)$)|\.docx?\b|\bcanva\b|^nguồn')


def clean(v):
    out, seen = [], set()
    for l in str(v or '').split('\n'):
        if SECRET.search(l): continue
        l = re.sub(r'\s+', ' ', re.sub(r'\(?https?://\S+\)?', '', l)).strip().lstrip("'").strip()
        l = re.sub(r'\.0$', '', re.sub(r'^[-–•] ?', '', l)).rstrip(' :') if not re.search(r': ?\w', l) else re.sub(r'^[-–•] ?', '', l)
        if re.search(r'(?i)in đề|nói văn phòng', l): l = 'Nhắn văn phòng in đề trước buổi test'
        l = re.sub(r'(?i) ?[(–-]* ?(đề (tự soạn|trong sách) – )?xem cột PRESENTATION\)?', '', l).replace('đề trong sách', '').strip(' "')
        if l and re.search(r'\w', l) and not SKIP.search(l) and l.strip('(). ').upper() not in seen: out.append(l); seen.add(l.strip('(). ').upper())
    return out


def split(L):
    """ô CONTENT gộp cả từ vựng và ngữ pháp: tách theo dòng tiêu đề VOCABULARY / GRAMMAR"""
    out, k = {'voc': [], 'gr': []}, 'voc'
    if not any(re.match(r'(?i)(vocabulary|grammar)\b', l) for l in L) and any(re.search(r"(?i)have got|can/|a/an|like|there is|can't|possessive|this is|preposition|much/|want to \+|would you like to", l) for l in L): k = 'gr'
    for l in L:
        m = re.match(r'(?i)(vocabulary|grammar)\b *:?$', l)
        if m: k = 'voc' if m[1][0] in 'vV' else 'gr'
        else: out[k].append(l)
    return out


def read(path, slug):
    L = []; lv = slug[-1].upper(); book = {}
    for i, s in enumerate(openpyxl.load_workbook(path).worksheets[:3], 1):
        col, top = {}, 0
        for r in s.iter_rows(min_row=1, max_row=3):
            if any(re.match(r'(?i)(day )?\d', str(c.value or '').strip()) for c in r[:2]): break
            for c in r:
                t = re.sub(r'\s+', ' ', str(c.value or '')).strip().upper()
                if len(t) > 400 or (c.row == 1 and t.startswith(('GRF', 'BOOK', 'PLUS'))): continue
                k = next((k for h, k in HEAD if re.match(re.escape(h) + r'\b', t)), None)
                if k and k not in col: col[k] = c.column; top = max(top, c.row); book[(i, k)] = str(c.value)
        if slug == 'flyers-c': col.setdefault('day', 2)
        if slug == 'grf-starters-a' and 'voc' in col: col['mix'] = col.pop('voc')  # phần A2: cột VOCABULARY ghi cả ngữ pháp
        if 'voc' in col: col.pop('mix', None)
        # ô gộp nhiều dòng: chỉ ghi ở dòng đầu, kèm số dòng
        span = {(m.min_row, m.min_col): m.max_row - m.min_row + 1 for m in s.merged_cells.ranges}
        for r in range(top + 1, s.max_row + 1):
            d = re.match(r'(?:DAY *)?(\d+)(?:\.0)?(?: *[-–+] *(\d+))?\s*$', str(s.cell(r, col['day']).value or '').strip(), re.I)
            if not d: continue
            a = int(d[1]); b = int(d[2] or a); off = 10 if slug == 'grf-movers-b' and i == 3 else 0
            x = {'part': f'{lv}{i}', 'day': a + off}
            if b > a: x['to'] = b + off
            for k in ('lesson', 'sb', 'hd', 'wb', 'voc', 'gr', 'mix'):
                if k not in col: continue
                t = clean(s.cell(r, col[k]).value)
                if not t: continue
                n = span.get((r, col[k]), 1)
                if k == 'mix': x.update({y: z for y, z in split(t).items() if z}); continue
                x[k] = t
                if n > 1 and k in ('voc', 'gr', 'lesson'): x.setdefault('span', {})[k] = n
            L.append(x)
    return finish(slug, L)


def compact(V):
    """danh sách mỗi dòng một từ → một dòng, giữ riêng các dòng tiêu đề (UNIT…, 1. FAMILY)"""
    out, run = [], []
    for l in V + [None]:
        if l and len(l) < 40 and not re.match(r'(?i)\d+\.|unit|review|revision|ôn |words tr', l) and ':' not in l: run.append(l.strip(' ,;')); continue
        if run: out.append(', '.join(x.lower() if len(run) > 3 else x for x in run)); run = []
        if l: out.append(l)
    return out


def finish(slug, L):
    """Flyers C: các bước A, B, C… đi cùng trang sách; buổi chưa ghi nội dung hoặc từ vựng thì lấy tên và từ của trang Day trên web"""
    W = {}
    for d in DAYS[slug]:
        n = [int(z) for z in re.findall(r'\d+', d['d'])]
        for k in range(n[0], n[-1] + 1): W.setdefault(k, []).append(d)
    for x in L:
        if slug == 'flyers-c':
            st = [l for l in x.get('voc', []) if re.match(r'[A-F]\. ', l)]
            if st: x['sb'] = x.get('sb', []) + st; x.pop('voc')
        D = W.get(x['day'], [])
        mocked = any(re.search(r'(?i)mock|post-test', d['t']) for d in D)
        if slug == 'flyers-c' and not x.get('lesson') and x['day'] >= 13:
            x['lesson'] = ['Review 5 (Unit 17–20)' if x['day'] < 15 else 'Speaking Test' if x['day'] == 30 else re.sub(r'^Day [\d –-]+ · ', '', D[0]['t'])]
        test = re.search(r'(?i)mock|speaking test', ' '.join(x.get('lesson', [])))
        if x.get('voc'): x['voc'] = compact(x['voc'])
        for d in [] if test or mocked else D:   # một từ đã có trong lesson plan thì giữ nguyên lesson plan
            if d.get('a') or len(' '.join(x.get('voc', []))) > 60: continue
            if x['day'] != int(re.match(r'\d+', d['d'])[0]): continue
            w = [z[0] for z in words(d['p'])][:24]
            if len(w) >= 6: x['voc'] = x.get('voc', []) + [', '.join(w)]; break
    return L


if __name__ == '__main__':
    P = json.load(open(OUT, encoding='utf-8'))
    for a in sys.argv[1:]:
        slug, path = a.split('=', 1); P[slug] = read(path, slug); print(slug, len(P[slug]), 'dòng', [x['day'] for x in P[slug]])
    t = json.dumps(P, ensure_ascii=False, indent=0, sort_keys=True)
    if SECRET.search(t) or 'http' in t: raise SystemExit('còn link hoặc mật khẩu trong dữ liệu')
    open(OUT, 'w', encoding='utf-8').write(t + '\n')
