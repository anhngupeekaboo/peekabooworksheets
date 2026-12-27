"""Hình, tên Unit và bài luyện thêm của khóa 5.5–6.0 (36 Day)."""
L = lambda t, x, *s, unit='%': {'kind': 'line', 'title': t, 'x': x, 'series': [list(a) for a in s], 'unit': unit}
G = lambda t, x, *s, unit='%': {'kind': 'gbar', 'title': t, 'x': x, 'series': [list(a) for a in s], 'unit': unit}
T = lambda t, cols, *rows: {'kind': 'table', 'title': t, 'cols': cols, 'rows': [list(r) for r in rows]}
P = lambda t, *d: {'kind': 'pie', 'title': t, 'data': list(d)}
W = lambda t, *s: {'kind': 'flow', 'title': t, 'steps': list(s)}
M = lambda *c: {'kind': 'multi', 'charts': list(c)}

CHARTS = {
 # Unit 13
 'langs': L('Students at Hillgate Language School, 2000–2025', [2000, 2005, 2010, 2015, 2020, 2025], ('French', [120, 130, 90, 60, 55, 60]), ('Mandarin', [10, 20, 45, 90, 110, 80]), ('Korean', [5, 5, 10, 20, 60, 125]), unit=''),
 'apps': L('How teenagers in Marsden practised English outside class, 2005–2025 (%)', [2005, 2010, 2015, 2020, 2025], ('Books', [60, 52, 40, 31, 30]), ('Films and series', [25, 38, 55, 62, 60]), ('Phone apps', [0, 5, 30, 70, 48])),
 'exam': L('Candidates who took three language tests in Oakland, 1995–2025', [1995, 2005, 2015, 2025], ('German', [800, 700, 450, 300]), ('Spanish', [200, 400, 650, 900]), ('Japanese', [100, 250, 250, 260]), unit=''),
 'home': L('Families in Ashford who spoke a second language at home, 1980–2020 (%)', [1980, 1990, 2000, 2010, 2020], ('North Ashford', [5, 8, 15, 26, 40]), ('South Ashford', [30, 28, 24, 20, 16]), ('Town centre', [12, 20, 34, 30, 28])),
 'dict': L('Copies of dictionaries sold in Belmont, 2000–2025 (thousands)', [2000, 2005, 2010, 2015, 2020, 2025], ('Paper dictionaries', [90, 75, 50, 28, 12, 10]), ('Pocket electronic dictionaries', [10, 35, 48, 20, 6, 2]), unit=''),
 'camp': L('Children at three summer camps, 2005–2025', [2005, 2010, 2015, 2020, 2025], ('Sports camp', [240, 260, 250, 200, 210]), ('Language camp', [60, 110, 170, 150, 280]), ('Computer camp', [90, 80, 60, 100, 140]), unit=''),
 'night': L('People who attended evening courses in Corby, 2000–2025', [2000, 2005, 2010, 2015, 2020, 2025], ('Languages', [310, 340, 280, 200, 150, 160]), ('Cooking', [80, 90, 150, 260, 240, 330]), ('Computers', [200, 290, 300, 180, 90, 60]), unit=''),
}
UNITS = {1: (13, 'Learning to speak'), 6: (14, 'School and study'), 11: ('13 + 14', 'Review'), 13: (15, 'New media'), 18: (16, 'Life online'), 23: ('15 + 16', 'Review'), 25: (17, 'The world in our hands'), 30: (18, 'Green choices'), 35: ('13 – 18', 'Final test')}
LABEL = {13: 'Task 1 · Trends with many points in time', 14: 'Task 2 · Both views and your opinion', 15: 'Task 2 · To what extent do you agree?', 16: 'Task 1 · Tables and mixed charts', 17: 'Task 1 · Processes and maps', 18: 'Task 2 · Causes and solutions'}
SKIP = {11, 23, 34}
_l = lambda d, n: f'/ielts-listening-dang-{d}/bai-{n}/'
_r = lambda n: f'/ielts-reading/bai-{n}/'
_c = lambda s: f'/ielts-cambridge/{s}/'
_t = lambda s: [_c(f'{s}p{i}') for i in (1, 2, 3)]
F = '/ielts-listening-full/'
EXTRA = {
 1: [_l(3, 17), _r(9)], 2: [_l(5, 2), _r(5)], 3: [_l(4, 8), _r(33)], 4: [_l(4, 5), _c('c16t2p2')], 5: [_l(2, 20)] + _t('c12t5'),
 6: [_l(2, 26), _c('c14t1p1')], 7: [_l(3, 7), _r(4)], 8: [_l(4, 3), _c('c15t3p2')], 9: [_l(3, 9), _c('c17t1p2')], 10: [F + 'test-1/', _r(15)], 11: [_l(3, 12), _c('c11t2p1')], 12: [_l(2, 22), _r(18)],
 13: [_l(2, 21), _c('c16t3p1')], 14: [_l(6, 4), _r(7)], 15: [_l(2, 32), _c('c12t8p1')], 16: [_l(4, 6), _c('c15t4p2')], 17: [_l(3, 5)] + _t('c12t6'),
 18: [_l(2, 8), _c('c10t1p1')], 19: [_l(2, 27), _r(13)], 20: [_l(3, 4), _r(27)], 21: [_l(3, 14), _c('c15t1p2')], 22: [F + 'cam11-test-2/', _r(31)], 23: [_l(4, 10), _r(35)], 24: [_l(2, 31), _c('c17t1p1')],
 25: [_l(2, 18), _c('c15t4p1')], 26: [_l(2, 28), _r(17)], 27: [_l(5, 4), _c('c17t2p2')], 28: [_l(6, 6), _c('c14t2p2')], 29: [_l(2, 15)] + _t('c13t1'),
 30: [_l(2, 30), _c('c16t1p1')], 31: [_l(6, 1), _r(20)], 32: [_l(6, 2), _c('c10t2p1')], 33: [_l(3, 15), _r(29)], 34: [F + 'cam11-test-3/', _r(32)], 35: [_l(5, 5), _r(24)], 36: [_l(2, 17), _c('c10t4p1')]}
