"""Lesson plan gốc của KET, GRF KET, PET (file .xlsx tải từ Google Sheets) → lesson-plan-src/plans.json (30 buổi, chỉ nội dung dạy).
Repo công khai: bỏ mọi link, mật khẩu, tài khoản, ghi chú mở đề; link bài online và Mock Test do lpweb_extra.py / mock.py gắn.
Chạy: python3 kids/_src/plans_import.py ket-a=duong/dan/ket-a.xlsx pet-b=... (cấp không nêu thì giữ nguyên)"""
import json, os, re, sys
import openpyxl
OUT = os.path.join(os.environ.get('LP_SRC', '/mnt/project-files/lesson-plan-src'), 'plans.json')  # bản gốc không để trong kho công khai (tools/lp_lock.py)
HEAD = [('LESSONS', 'lesson'), ('SB', 'sb'), ('WB', 'wb'), ('VOCABULARY', 'voc'), ('GRAMMAR', 'gr'), ('TỪ VỰNG / NGỮ PHÁP', 'gr'), ('DAY', 'day')]
SECRET = re.compile(r'(?i)mật khẩu|tài khoản|ilove|\bpass(word)?\s*[:=]|\bmk\s*[:=]')
SKIP = re.compile(r'(?i)^(ws (day|full|cùng|sửa)|mô phỏng|đề mô phỏng|link |note\b|trong link|\+ (class|practice|có nút|writing)|handout\b(?! \d)|hd\b|\[hd\]|ngân hàng đề|audio)|\.docx?\b')


def clean(v):
    out = []
    for l in str(v or '').split('\n'):
        if SECRET.search(l): continue
        l = re.sub(r'\s+', ' ', re.sub(r'\(?https?://\S+\)?', '', l)).strip().lstrip("'").strip()
        l = re.sub(r'^- ', '', l)
        if l and re.search(r'\w', l) and not SKIP.search(l): out.append(l)
    return out


def read(path):
    L = []
    for s in openpyxl.load_workbook(path):
        m = re.search(r'(?:KET|PET) ([ABC]\d)$', s.title.strip())
        if not m: continue
        col = {}
        for r in s.iter_rows(min_row=1, max_row=3):
            for c in r:
                t = re.sub(r'\s+', ' ', str(c.value or '')).strip().upper()
                k = next((k for h, k in HEAD if t == h or t.startswith(h + ' ')), None)
                if k and len(t) < 90: col.setdefault(k, c.column)
        for r in range(3, s.max_row + 1):
            d = s.cell(r, col['day']).value
            if not isinstance(d, (int, float)): continue
            x = {'part': m[1], 'day': int(d)}
            for k in ('lesson', 'sb', 'wb', 'voc', 'gr'):
                t = clean(s.cell(r, col[k]).value) if k in col else []
                if t: x[k] = t
            L.append(x)
    return L


def compact(slug, L):
    """KET, PET Compact (văn phòng chốt 24/12/2026): Speaking Test buổi 14 và 30, Mock Test buổi 28 (Listening) + 29 (Reading & Writing).
    File gốc đã sửa theo lịch này ngày 24/12/2026; bản tải trước đó (Speaking Test buổi 7, 21, 28, Mock Test gộp buổi 29) cũng ra kết quả như nhau."""
    if slug[:4] not in ('ket-', 'pet-'): return L
    D = {x['day']: x for x in L}
    new = any('SPEAKING TEST' in t for t in D[30].get('sb', []))
    num = next(re.search(r'MOCK TEST (\d+)', t)[1] for t in D[29]['lesson'] if 'MOCK TEST' in t)
    old, full = D[28]['sb'][0], [t for t in D[29].get('sb', []) if t.startswith('FULL MOCK')]
    book = re.search(r'\(.*?\)', full[0])[0] if full else ''
    note = [t for t in D[29]['lesson'] + D[29].get('sb', []) if t.startswith('(')]
    for n in (7, 21):
        if D[n].get('sb', [''])[0].startswith('SPEAKING TEST / '): D[n]['sb'][0] = D[n]['sb'][0].split(' / ')[1]
    last = {'part': D[30]['part'], 'day': 30}
    if slug[:3] == 'ket':
        if not new: D[27]['sb'].append(old.split(' / ')[1])
        last['sb'] = ['SPEAKING TEST / ' + D[30]['lesson'][0]]
    else:
        last['sb'] = D[30]['sb'] if new else [old] + D[30]['sb']
        if D[30 if new else 28].get('gr'): last['gr'] = D[30 if new else 28]['gr']
    gr = D[29].get('gr')
    for n, k in ((28, 'LISTENING'), (29, 'READING & WRITING')):
        D[n] = {'part': last['part'], 'day': n, 'lesson': [f'MOCK TEST {num} – {k}'] + ([book] if book else []) + note, **({'gr': gr} if gr else {})}
    D[30] = last
    return [D[x['day']] for x in L]


if __name__ == '__main__':
    P = json.load(open(OUT, encoding='utf-8')) if os.path.exists(OUT) else {}
    for a in sys.argv[1:]:
        slug, path = a.split('=', 1); P[slug] = compact(slug, read(path)); print(slug, len(P[slug]), 'buổi')
    t = json.dumps(P, ensure_ascii=False, indent=0, sort_keys=True)
    if SECRET.search(t) or 'http' in t: raise SystemExit('còn link hoặc mật khẩu trong dữ liệu')
    open(OUT, 'w', encoding='utf-8').write(t + '\n')
