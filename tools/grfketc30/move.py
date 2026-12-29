"""GRF KET C: xếp lại 45 bộ bài online từ số Day cũ (C1, C2, C3 · Day 1–30, khoá 90 buổi) sang 30 Day mới.
Sườn 30 Day: Day 1–6 Test 1 theo cặp part, Day 7 ôn, Day 8–9 Mock Test 10, Day 10 Speaking Test 1; Day 11–20 Test 2 như vậy;
Day 21–26 Practice Test 3, 4, 5, Day 27 ôn bằng Test 6, Day 28–29 Mock Test 12, Day 30 Speaking Test 3.
Mỗi bộ: đổi tên thư mục thành grf-ket-c-day<N> (bộ thứ hai của Day: grf-ket-c-day<N>-b), sửa tên Day trên trang,
để lại trang chuyển hướng ở địa chỉ cũ (trang Day và từng bài) nên link đã gửi vẫn mở được.
Chạy một lần:  python3 tools/grfketc30/move.py   (sau đó dựng lại lesson plan, days.json)."""
import os, re, subprocess
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
# Day mới: (bộ chính, bộ thứ hai) theo đuôi thư mục cũ grf-ket-c<phần>-day<…>
MAP = {1: ('1-day1-2',), 2: ('1-day3-4',), 3: ('1-day5-6',), 4: ('1-day11-12',), 5: ('1-day13-14',), 6: ('1-day15-16',),
       7: ('1-day17', '1-day7'), 8: ('1-day8-10', '3-day21-22'), 9: ('1-day18-20',), 10: ('1-day28-30',),
       11: ('2-day1-2',), 12: ('2-day3-4',), 13: ('2-day5-6',), 14: ('2-day11-12',), 15: ('2-day13-14',), 16: ('2-day15-16',),
       17: ('2-day17', '2-day7'), 18: ('2-day8-10', '3-day23-24'), 19: ('2-day18-20', '3-day7'), 20: ('2-day28-30',),
       21: ('1-day21-22', '1-day23-24'), 22: ('1-day25-26', '1-day27'), 23: ('2-day21-22', '2-day23-24'), 24: ('2-day25-26', '2-day27'),
       25: ('3-day1-2', '3-day3-4'), 26: ('3-day5-6', '3-day11-12'), 27: ('3-day13-14', '3-day15-16'),
       28: ('3-day8-10', '3-day25-26'), 29: ('3-day18-20', '3-day17'), 30: ('3-day28-30', '3-day27')}
MOVE = {'grf-ket-c' + s: (f'grf-ket-c-day{d}' + ('-b' if i else ''), d) for d, sets in MAP.items() for i, s in enumerate(sets)}
assert len(MOVE) == 45 and len({v[0] for v in MOVE.values()}) == 45
# Bộ ôn kèm đề Speaking (tools/onday): tên mới theo đề Canva luyện lại ở Day đó
TITLE = {8: 'Review + Speaking practice · C1 Test 1', 9: 'Review + Speaking practice · C1 Test 2', 10: 'Review + Speaking practice · C1 Test 3',
         18: 'Review + Speaking practice · C2 Test 1', 19: 'Review + Speaking practice · C2 Test 2', 20: 'Review + Speaking practice · C2 Test 3',
         28: 'Review + Speaking practice · C3 Test 1', 29: 'Review + Speaking practice · C3 Test 2', 30: 'Final review + Speaking practice · C3 Test 3'}
OLDT = r'(?:Review after Mock Test \+ Speaking Test [12]|Final review \+ Speaking Test 3)'
# Bộ tổng ôn: tên cũ nhắc số mock của khoá 90 buổi
RENAME = {'grf-ket-c1-day27': [('Tổng ôn trước mock 3', 'Tổng ôn Test 1 + Practice Test 3'), ('ôn tập cả khóa C1', 'ôn tập Test 1 + Practice Test 3'), ('Tổng ôn ngữ pháp C1', 'Tổng ôn ngữ pháp')],
          'grf-ket-c2-day27': [('Tổng ôn trước mock 3', 'Tổng ôn Test 2 + Practice Test 4'), ('ôn tập cả khóa C2', 'ôn tập Test 2 + Practice Test 4'), ('Tổng ôn ngữ pháp C2', 'Tổng ôn ngữ pháp')],
          'grf-ket-c3-day27': [('Tổng ôn trước mock 3', 'Tổng ôn cuối khóa'), ('ôn tập cả khóa C3', 'ôn tập cuối khóa'), ('Tổng ôn ngữ pháp C3', 'Tổng ôn ngữ pháp')],
          'grf-ket-c3-day17': [('Tổng ôn chiến thuật 12 dạng bài + chữa lỗi mock 1', 'Tổng ôn chiến thuật 12 dạng bài')]}
TEXT = ('.html', '.js', '.json', '.css', '.txt')
STUB = ('<!DOCTYPE html>\n<html lang="vi">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
        '<title>{t}</title>\n<meta name="robots" content="noindex">\n<meta http-equiv="refresh" content="0; url={u}">\n'
        '<script>location.replace("{u}" + location.search + location.hash)</script>\n</head>\n<body><a href="{u}">{t}</a></body>\n</html>\n')


def label(old):
    m = re.match(r'grf-ket-c(\d)-day(\d+)(?:-(\d+))?$', old)
    return m[1], m[2] + ('–' + m[3] if m[3] else '')


def fix(s, old, new, n):
    p, lab = label(old)
    for a in ('Day', 'DAY'): s = s.replace(f'GRF KET C{p} · {a} {lab}', f'GRF KET C · {a} {n}')
    s = s.replace(old, new)
    if old in ONDAY: s = re.sub(rf'Day {lab} · {OLDT}', f'Day {n} · {TITLE[n]}', s); s = re.sub(OLDT, TITLE[n], s)   # bộ ôn kèm đề Speaking
    s = s.replace(f'<h1>Day {lab} · ', f'<h1>Day {n} · ').replace(f'GRF KET C{p} ·', 'GRF KET C ·').replace(f'GRF KET C{p}<', 'GRF KET C<')
    for a, b in RENAME.get(old, ()): s = s.replace(a, b)
    return s


ONDAY = {o for o in MOVE if re.search(r'-day(8-10|18-20|28-30)$', o)}


def main():
    for old, (new, n) in sorted(MOVE.items()):
        src, dst = os.path.join(ROOT, old), os.path.join(ROOT, new)
        if os.path.isdir(dst): continue
        subprocess.run(['git', 'mv', old, new], cwd=ROOT, check=True)
        pdf = os.path.join(dst, old + '.pdf')
        if os.path.exists(pdf): subprocess.run(['git', 'mv', os.path.join(new, old + '.pdf'), os.path.join(new, new + '.pdf')], cwd=ROOT, check=True)
        subs = []
        for d, _, fs in os.walk(dst):
            for f in fs:
                if not f.endswith(TEXT): continue
                p = os.path.join(d, f); s = open(p, encoding='utf-8').read(); t = fix(s, old, new, n)
                if t != s: open(p, 'w', encoding='utf-8').write(t)
                if f == 'index.html': subs.append(os.path.relpath(d, dst))
        for sub in subs:   # trang chuyển hướng ở địa chỉ cũ
            up = '../' * (1 + (0 if sub == '.' else sub.count(os.sep) + 1))
            u = up + new + '/' + ('' if sub == '.' else sub.replace(os.sep, '/') + '/')
            os.makedirs(os.path.join(src, sub), exist_ok=True)
            open(os.path.join(src, sub, 'index.html'), 'w', encoding='utf-8').write(STUB.format(t=f'GRF KET C · Day {n}', u=u))
    # còn sót tên cũ?
    left = subprocess.run('grep -rlE "GRF KET C[123]( ·|<)|grf-ket-c[123]-day|trước mock 3|chữa lỗi mock 1|Speaking Test [123]|khóa C[123]|ngữ pháp C[123]" --include=*.html --include=*.js --include=*.json ' + ' '.join(v[0] for v in MOVE.values()),
                          shell=True, cwd=ROOT, capture_output=True, text=True).stdout.split()
    print(len(MOVE), 'bộ đã chuyển;', 'còn sót tên cũ: ' + ', '.join(left) if left else 'không còn tên cũ')


if __name__ == '__main__': main()
