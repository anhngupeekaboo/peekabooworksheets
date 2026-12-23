"""Lesson plan gốc của KET, GRF KET, PET (file .xlsx tải từ Google Sheets) → kids/_src/plans.json (30 buổi, chỉ nội dung dạy).
Repo công khai: bỏ mọi link, mật khẩu, tài khoản, ghi chú mở đề; link bài online và Mock Test do lpweb_extra.py / mock.py gắn.
Chạy: python3 kids/_src/plans_import.py ket-a=duong/dan/ket-a.xlsx pet-b=... (cấp không nêu thì giữ nguyên)"""
import json, os, re, sys
import openpyxl
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'plans.json')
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


if __name__ == '__main__':
    P = json.load(open(OUT, encoding='utf-8')) if os.path.exists(OUT) else {}
    for a in sys.argv[1:]:
        slug, path = a.split('=', 1); P[slug] = read(path); print(slug, len(P[slug]), 'buổi')
    t = json.dumps(P, ensure_ascii=False, indent=0, sort_keys=True)
    if SECRET.search(t) or 'http' in t: raise SystemExit('còn link hoặc mật khẩu trong dữ liệu')
    open(OUT, 'w', encoding='utf-8').write(t + '\n')
