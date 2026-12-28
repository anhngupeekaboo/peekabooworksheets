"""GRF KET B: xếp lại 45 bộ bài online từ số Day cũ (B1, B2, B3 · Day 1–30, khoá 90 buổi) sang 30 Day mới (khung GRF Flyers C).
Mỗi bộ: đổi tên thư mục thành grf-ket-b-day<N> (bộ thứ hai của Day: grf-ket-b-day<N>-b), sửa tên Day trên trang,
để lại trang chuyển hướng ở địa chỉ cũ (trang Day và từng bài) nên link đã gửi vẫn mở được.
Chạy một lần:  python3 tools/grfketb30/move.py   (sau đó chạy kids/_src/lpweb.py để dựng lại lesson plan, days.json)."""
import os, re, subprocess, sys
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
# Day mới: (bộ chính, bộ thứ hai) theo đuôi thư mục cũ grf-ket-b<phần>-day<…>
MAP = {1: ('1-day13-14',), 2: ('2-day13-14',), 3: ('1-day11-12',), 4: ('2-day11-12',), 5: ('1-day5-6',), 6: ('2-day5-6',),
       7: ('1-day15-16',), 8: ('1-day7',), 9: ('2-day7',), 10: ('1-day18-20',),
       11: ('1-day3-4',), 12: ('2-day3-4',), 13: ('1-day1-2',), 14: ('2-day1-2', '1-day27'), 15: ('2-day15-16', '3-day17'),
       16: ('3-day13-14', '1-day21-22'), 17: ('3-day11-12', '2-day27'), 18: ('3-day5-6', '1-day23-24'), 19: ('3-day7', '1-day25-26'), 20: ('1-day8-10', '1-day17'),
       21: ('1-day28-30', '3-day3-4'), 22: ('2-day8-10', '3-day1-2'), 23: ('2-day18-20', '3-day15-16'), 24: ('2-day28-30', '2-day21-22'),
       25: ('3-day18-20', '2-day23-24'), 26: ('3-day28-30', '2-day25-26'), 27: ('2-day17', '3-day27'), 28: ('3-day21-22',), 29: ('3-day23-24', '3-day25-26'), 30: ('3-day8-10',)}
MOVE = {'grf-ket-b' + s: (f'grf-ket-b-day{d}' + ('-b' if i else ''), d) for d, sets in MAP.items() for i, s in enumerate(sets)}
assert len(MOVE) == 45 and len({v[0] for v in MOVE.values()}) == 45
# Bộ ôn kèm đề Speaking (tools/onday): tên mới theo Day mới
TITLE = {10: 'Review after Mock Test + Speaking Test 1', 20: 'Review after Mock Test + Speaking Test 2', 30: 'Final review + Speaking Test 3',
         21: 'Review + Speaking practice · B1 Test 3', 22: 'Review + Speaking practice · B2 Test 1', 23: 'Review + Speaking practice · B2 Test 2',
         24: 'Review + Speaking practice · B2 Test 3', 25: 'Review + Speaking practice · B3 Test 2', 26: 'Review + Speaking practice · B3 Test 3'}
OLDT = r'(?:Review after Mock Test \+ Speaking Test [12]|Final review \+ Speaking Test 3)'
# Bộ Review R…: "Vocabulary review – Day <cũ>" chỉ các Day học part đó, đổi sang Day mới
REV = {'Day 1–4': 'Day 11–14', 'Day 5–6 &amp; 11–12': 'Day 3–6', 'Day 5–6, 11–12': 'Day 3–6', 'Day 13–16': 'Day 1–4'}
TEXT = ('.html', '.js', '.json', '.css', '.txt')
STUB = ('<!DOCTYPE html>\n<html lang="vi">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
        '<title>{t}</title>\n<meta name="robots" content="noindex">\n<meta http-equiv="refresh" content="0; url={u}">\n'
        '<script>location.replace("{u}" + location.search + location.hash)</script>\n</head>\n<body><a href="{u}">{t}</a></body>\n</html>\n')


def label(old):
    m = re.match(r'grf-ket-b(\d)-day(\d+)(?:-(\d+))?$', old)
    return m[1], m[2] + ('–' + m[3] if m[3] else '')


def fix(s, old, new, n):
    p, lab = label(old)
    for a, b in (('Day', 'Day'), ('DAY', 'DAY')): s = s.replace(f'GRF KET B{p} · {a} {lab}', f'GRF KET B · {b} {n}')
    s = s.replace(old, new)
    if n in TITLE and re.search(r'-day\d+-\d+$', old):   # bộ ôn kèm đề Speaking
        s = re.sub(rf'Day {lab} · {OLDT}', f'Day {n} · {TITLE[n]}', s); s = re.sub(OLDT, TITLE[n], s)
    if re.search(r'-day2[135]-', old): s = re.sub('|'.join(re.escape(k) for k in REV), lambda m: REV[m[0]], s)
    if old.endswith('-day27'): s = s.replace('từ vựng Day 1–17', 'từ vựng các chủ đề đã học').replace('các chủ đề Day 1–17', 'các chủ đề đã học')
    return s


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
            open(os.path.join(src, sub, 'index.html'), 'w', encoding='utf-8').write(STUB.format(t=f'GRF KET B · Day {n}', u=u))
    # còn sót tên cũ?
    left = subprocess.run('grep -rlE "GRF KET B[123] ·|grf-ket-b[123]-day" --include=*.html --include=*.js --include=*.json ' + ' '.join(v[0] for v in MOVE.values()),
                          shell=True, cwd=ROOT, capture_output=True, text=True).stdout.split()
    print(len(MOVE), 'bộ đã chuyển;', 'còn sót tên cũ: ' + ', '.join(left) if left else 'không còn tên cũ')


if __name__ == '__main__': main()
