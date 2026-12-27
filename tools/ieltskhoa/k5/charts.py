"""Hình, tên Unit và bài luyện thêm của khóa 6.0–6.5 (36 Day)."""
import plans
L = lambda t, x, *s, unit='%': {'kind': 'line', 'title': t, 'x': x, 'series': [list(a) for a in s], 'unit': unit}
G = lambda t, x, *s, unit='%': {'kind': 'gbar', 'title': t, 'x': x, 'series': [list(a) for a in s], 'unit': unit}
T = lambda t, cols, *rows: {'kind': 'table', 'title': t, 'cols': cols, 'rows': [list(r) for r in rows]}
P = lambda t, *d: {'kind': 'pie', 'title': t, 'data': list(d)}
W = lambda t, *s: {'kind': 'flow', 'title': t, 'steps': list(s)}
M = lambda *c: {'kind': 'multi', 'charts': list(c)}

CHARTS = {
 # Unit 20
}
UNITS = {1: (19, 'Making money, spending money'), 6: (20, 'Work and business'), 11: ('19 + 20', 'Review'), 13: (21, 'Relationships'), 18: (22, 'Families and generations'), 23: ('21 + 22', 'Review'), 25: (23, 'Fashion and design'), 30: (24, 'Museums and big ideas'), 35: ('19 – 24', 'Final test')}
LABEL = {19: 'Task 2 · Do the advantages outweigh the disadvantages?', 20: 'Task 1 · Two years, two charts', 21: 'Task 1 · A graph and a chart about age groups', 22: 'Task 2 · Two questions, one essay', 23: 'Task 2 · Both views at a higher band', 24: 'Task 1 · How it works and plans of a building'}
SKIP = {11, 23, 34}
_l = lambda d, n: f'/ielts-listening-dang-{d}/bai-{n}/'
_r = lambda n: f'/ielts-reading/bai-{n}/'
_c = lambda s: f'/ielts-cambridge/{s}/'
F = '/ielts-listening-full/'
EXTRA = {   # Day không có bài nghe ở đây thì có bài nghe viết riêng (Extra listening) trong phần về nhà
 1: [_l(2, 5), _r(43)], 2: [_l(3, 2), _c('c13t2p3')], 3: [_r(37)], 4: [_c('c11t3p3')], 5: [_l(1, 3), _c('c15t4p3'), _c('c12t8p3')],
 6: [_l(2, 19), _c('c16t1p3')], 7: [_l(3, 19), _c('c14t1p3')], 8: [_c('c14t2p3')], 9: [_c('c10t1p3')], 10: [F + 'test-3/', _c('c17t3p3')], 11: [_l(1, 8), _r(44)], 12: [_r(41)],
 13: [_l(2, 9), _r(48)], 14: [_l(2, 6), _c('c15t2p3')], 15: [_c('c15t3p3')], 16: [_c('c12t7p3')], 17: [_l(1, 4), _c('c13t4p3'), _c('c16t2p3')],
 18: [_l(2, 1), _r(45)], 19: [_l(2, 10), _c('c17t1p3')], 20: [_r(42)], 21: [_c('c14t3p3')], 22: [F + 'cam11-test-4/', _r(46)], 23: [_c('c17t2p3')], 24: [_r(38)],
 25: [_l(1, 7), _c('c11t2p3')], 26: [_l(2, 12), _r(39)], 27: [_c('c16t3p3')], 28: [_r(40)], 29: [_l(3, 10), _c('c16t4p3'), _c('c17t4p3')],
 30: [_l(4, 11), _c('c10t2p3')], 31: [_l(5, 7), _r(47)], 32: [_c('c11t4p3')], 33: [_c('c13t3p3')], 34: [_l(4, 1), _c('c15t1p3')], 35: [_c('c10t3p3')], 36: [_c('c10t4p3')]}
