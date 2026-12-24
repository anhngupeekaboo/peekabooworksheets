"""Thay hướng dẫn dài dòng trong khung div.rub (trang bài học sinh) bằng 1 câu lệnh tiếng Anh ngắn.
- Giữ câu đề thi tiếng Anh có sẵn (For each question, choose the correct answer. …).
- Giữ audio / nút / ảnh / ô nhập trong khung.
- Phần tiếng Việt, danh sách Lần 1/2/3, First Attempt/Retry, khung 💡 Mẹo… bị bỏ; thay bằng câu lệnh theo dạng bài.
Dùng: python3 tools/maua/gon_huongdan.py [--thu] [thư mục …]   (--thu: chỉ đếm). Chạy lại được."""
import collections, html, os, re, subprocess, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); os.chdir(ROOT)
BO_QUA = ('lesson-plan/', 'kids/_src/', 'tools/')
TUONG_TAC = re.compile(r'<(audio|button|img|input|select|textarea|video|iframe|canvas|svg|a|div)\b', re.I)
VUNG = re.compile(r'<(audio|button|img|input|select|textarea|video|iframe|canvas|svg|div)\b', re.I)
VI = re.compile(r'[ăâđêôơưàáạảãấầẩẫậắằẳẵặèéẹẻẽếềểễệìíịỉĩòóọỏõốồổỗộớờởỡợùúụủũứừửữựỳýỵỷỹ]', re.I)
KHOI = re.compile(r'<(ul|ol)\b[^>]*>.*?</\1>|<p\b[^>]*>.*?</p>', re.S)
LUAT = [  # (mẫu trên chữ thường, câu lệnh); None = bỏ
    (r'^💡|^mẹo|^📌', None),
    (r'lật', 'Flip the cards and learn the words.'),
    (r'nghe.*(điền|gõ|viết|chép|còn thiếu|chỗ trống)', 'Listen and write the missing word.'),
    (r'nghe phát âm|để nghe từ\b|bấm 🔊|bấm vào từ, 📖|giọng đọc', 'Listen and learn the words.'),
    (r'bản dịch', 'Choose the best translation.'),
    (r'nghĩa tiếng việt', 'Choose the correct meaning.'),
    (r'cùng nghĩa|đồng nghĩa|tương đương|cách nói', 'Match the words with the same meaning.'),
    (r'loại từ.*(đổi|ngoặc)|đổi từ', 'Write the correct form of the word.'),
    (r'bài đọc được chia', 'Read and learn the new words.'),
    (r'nghe.*màu|màu.*nghe', 'Listen and colour.'),
    (r'nghe.*tranh', 'Listen and choose the correct picture.'),
    (r'nghe.*(chọn|đáp án)', 'Listen and choose the correct answer.'),
    (r'nghe', 'Listen and answer the questions.'),
    (r'trò chơi|ô chữ', 'Play the word games.'),
    (r'chữ cái.*thứ tự|thứ tự.*chữ cái|sắp xếp chữ|xếp chữ cái thành', 'Put the letters in the correct order.'),
    (r'thứ tự', 'Put the words in the correct order.'),
    (r'định nghĩa|nghĩa|cột phải|nối', 'Match the words with their meanings.'),
    (r'yes.*no', 'Look and read. Choose Yes or No.'),
    (r'tên hay nhất', 'Choose the best name for the story.'),
    (r'(word bank|khung).*(chỗ trống|ô trống)', 'Fill in the blanks with the words in the box.'),
    (r'chỗ trống|ô trống|điền|gõ', 'Fill in the blanks.'),
    (r'tranh.*(câu hỏi|trả lời)', 'Look at the picture and answer the questions.'),
    (r'chọn|đáp án', 'Choose the correct answer.'),
    (r'viết', 'Write your answer.'),
]
def chu(x): return re.sub(r'\s+', ' ', html.unescape(re.sub('<[^>]+>', ' ', x))).strip()
def lenh(t):
    t = t.lower()
    for p, en in LUAT:
        if re.search(p, t): return en
def dau_tieng_anh(b):
    """Các câu tiếng Anh ở đầu đoạn (trước câu tiếng Việt đầu tiên)."""
    t = re.sub(r'<(?!/?(b|i|em|strong)\b)[^>]+>', ' ', b); t = re.sub(r'\s+', ' ', t).strip()
    out = []
    for s in re.split(r'(?<=[.!?])\s+', t):
        if VI.search(s) or not re.search('[A-Za-z]{3}', chu(s)): break
        out.append(s)
    r = ' '.join(out)
    for tag in ('b', 'i', 'em', 'strong'):
        r = re.sub(fr'^</{tag}>\s*', '', r); r += f'</{tag}>' * max(0, r.count(f'<{tag}>') - r.count(f'</{tag}>'))
        r = re.sub(fr'<{tag}>\s*</{tag}>', '', r)
    return r.strip()
def gon(inner):
    goc = chu(inner)
    if not VI.search(goc) and len(goc) <= 160: return inner          # đã gọn / tiếng Anh sẵn
    khoi = [m[0] for m in KHOI.finditer(inner)]
    if not khoi:
        if TUONG_TAC.search(inner): return inner
        khoi = [f'<p>{inner}</p>']
    giu, en_co = [], False
    for b in khoi:
        if VUNG.search(b):                                           # có audio/nút/ảnh: giữ, bỏ chữ Việt đứng trước
            m = re.match(r'(<p[^>]*>)(.*?)(?=<(img|audio|button|div|input|select)\b)', b, re.S)
            if m and VI.search(chu(m[2])): b = m[1] + b[m.end():]
            giu.append(b); continue
        if b.startswith(('<ul', '<ol')): continue
        e = dau_tieng_anh(b)
        if e: giu.append(f'<p>{e}</p>'); en_co = True
    if not en_co:
        en = lenh(goc)
        if en: giu.insert(0, f'<p>{en}</p>')
    rest = KHOI.sub('', inner).strip() if KHOI.search(inner) else ''
    if rest and TUONG_TAC.search(rest): giu.append(rest)            # vd. <div class="aud">… ngoài <p>
    return ''.join(giu)
def tim_rub(s):
    """(đầu, cuối, inner) của từng div.rub, tính đúng div lồng nhau."""
    out, i = [], 0
    while (a := s.find('<div class="rub">', i)) >= 0:
        j, d = a + 17, 1
        for m in re.finditer(r'<div\b|</div>', s[j:]):
            d += 1 if m[0] == '<div' else -1
            if d == 0: e = j + m.start(); out.append((a, e + 6, s[j:e])); break
        else: break
        i = a + 17
    return out
def bo_meo(inner):
    for m in reversed(list(re.finditer(r'<div class="flow"[^>]*>.*?</ol></div>', inner, re.S))):
        if '💡' in m[0]: inner = inner[:m.start()] + inner[m.end():]
    return inner
def main(args):
    thu = '--thu' in args; dirs = [a for a in args if a != '--thu'] or ['.']
    fs = subprocess.run(['grep', '-rl', '--include=index.html', 'class="rub"'] + dirs, capture_output=True, text=True).stdout.split()
    trang = 0; dem = collections.Counter()
    for f in fs:
        if any(f.lstrip('./').startswith(b) for b in BO_QUA): continue
        s = s2 = open(f, encoding='utf-8').read()
        for a, e, inner in reversed(tim_rub(s)):
            g = gon(bo_meo(inner))
            if g == inner: dem['giữ'] += 1; continue
            if not g.strip():
                dem['xoá'] += 1
                a2 = len(s2[:a].rstrip(' \t')); e2 = e + (s2[e:e + 1] == '\n')
                s2 = s2[:a2] + s2[e2:]; continue
            dem[chu(g)[:60] if not TUONG_TAC.search(g) else 'có audio/nút: ' + chu(g)[:40]] += 1
            s2 = s2[:a] + '<div class="rub">' + g + '</div>' + s2[e:]
        if s2 != s:
            trang += 1
            if not thu: open(f, 'w', encoding='utf-8').write(s2)
    print(trang, 'trang'); [print(v, k) for k, v in dem.most_common(40)]
if __name__ == '__main__': main(sys.argv[1:])
