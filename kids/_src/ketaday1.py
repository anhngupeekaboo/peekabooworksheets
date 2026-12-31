"""Dòng Day 1 trong lesson plan GRF KET A theo góp ý của cô 31/12: cột Lesson chỉ ghi kỹ năng + số trang, rồi link bài giảng theo trình tự
Vocab → Matching vocab → Pre → While → Post; Handout ghi số trang sách + link cùng trình tự. root = '../' (trang lesson-plan/)."""
LOP, HAND, WS = 'grf-ket-a-day1-lop', 'grf-ket-a-day1-handout', 'grf-ket-a-day1'
R, L = [(0, 'Vocab'), (1, 'Matching vocab'), (2, 'Pre-reading'), (3, 'While-reading'), (4, 'Post-reading')], [(5, 'Pre-listening'), (6, 'While-listening'), (7, 'Post-listening')]
A = lambda href, t, cls='': f'<a{cls} href="{href}" target=_blank rel=noopener>{t}</a>'


def links(folder, rows, inn='', start=1):
    li = ''.join(f'<li>{A(f"../{folder}/bai-{n}/", t)}' + (f' · {A(f"../{LOP}/in-bai/#{inn}", "🖨 Print")}' if inn and t.startswith('While') else '') + '</li>' for n, t in rows)
    return f'<ol class=ls start={start}>{li}</ol>'


def lesson():
    return (A(f'../{LOP}/', '🖥 Bài giảng Day 1', ' class=full') + '<b>Reading Part 1 <span style="white-space:nowrap">(Page 12–13)</span></b>' + links(LOP, R, 'r1') + '<b>Listening Part 1 <span style="white-space:nowrap">(Page 54–55)</span></b>' + links(LOP, L, 'l1', 6)
            + '<br>' + A(f'../{HAND}/', '📝 Handout', ' class=full') + '<b>Reading Part 1 <span style="white-space:nowrap">(Page 14–15)</span></b>' + links(HAND, R, 'r2') + '<b>Listening Part 1 <span style="white-space:nowrap">(Page 56–57)</span></b>' + links(HAND, L, 'l2', 6))


def worksheets():
    return A(f'../{WS}/', '📂 Worksheets Day 1', ' class=full') + '<b>Reading Part 1</b>' + links(WS, R) + '<b>Listening Part 1</b>' + links(WS, L, '', 6)
