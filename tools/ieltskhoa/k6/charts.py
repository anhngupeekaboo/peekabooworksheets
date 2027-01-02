"""Hình, tên Unit và bài luyện thêm của khóa 6.5–7.0 (36 Day)."""
import plans
L = lambda t, x, *s, unit='%': {'kind': 'line', 'title': t, 'x': x, 'series': [list(a) for a in s], 'unit': unit}
G = lambda t, x, *s, unit='%': {'kind': 'gbar', 'title': t, 'x': x, 'series': [list(a) for a in s], 'unit': unit}
T = lambda t, cols, *rows: {'kind': 'table', 'title': t, 'cols': cols, 'rows': [list(r) for r in rows]}
P = lambda t, *d: {'kind': 'pie', 'title': t, 'data': list(d)}
W = lambda t, *s: {'kind': 'flow', 'title': t, 'steps': list(s)}
M = lambda *c: {'kind': 'multi', 'charts': list(c)}

CHARTS = {
 # Unit 25
 'degree': L('Young adults (25–34) with a university degree in four regions of Norland, 1985–2025 (%)', [1985, 1995, 2005, 2015, 2025],
             ('North', [12, 19, 30, 44, 52]), ('Coast', [24, 27, 31, 34, 36]), ('City', [28, 36, 45, 50, 51]), ('Islands', [10, 9, 12, 11, 12])),
 'study': L('How students at Norbury University study, 2000–2025 (hours a week)', [2000, 2005, 2010, 2015, 2020, 2025],
            ('Lectures', [18, 17, 15, 12, 9, 10]), ('In the library', [11, 9, 7, 5, 3, 4]), ('Online', [1, 2, 5, 10, 18, 17]), unit=''),
 'jobs': L('Students at Norbury University with a part-time job, 1995–2025 (%)', [1995, 2005, 2015, 2025],
           ('First year', [22, 28, 35, 44]), ('Second year', [31, 38, 45, 52]), ('Final year', [40, 38, 30, 21]), ('Postgraduates', [55, 54, 56, 55])),
 # Ôn 25 + 26, Mock 13
 'evening': L('Adults in evening classes at Norbury College, 1995–2025 (number of people)', [1995, 2005, 2015, 2025],
              ('Languages', [320, 340, 310, 300]), ('Computing', [180, 450, 300, 150]), ('Painting', [90, 110, 210, 330]), unit=''),
 'cars': L('The most popular colours of new cars in Norland, 1995–2025 (%)', [1995, 2005, 2015, 2025],
           ('White', [12, 10, 28, 36]), ('Silver or grey', [20, 42, 33, 30]), ('Red', [30, 16, 10, 8]), ('Blue', [24, 18, 14, 11])),
}
UNITS = {1: (25, 'Getting higher qualifications'), 6: (26, 'Colour my world'), 11: ('25 + 26', 'Review'), 13: (27, 'A healthy life'), 18: (28, 'Art and the artist'), 23: ('27 + 28', 'Review'), 25: (29, 'Cities on the move'), 30: (30, 'Law and order'), 35: ('25 – 30', 'Final test')}
LABEL = {25: 'Task 1 · Line graphs over time', 26: 'Task 2 · How true is this statement?'}
SKIP = set()
_l = lambda d, n: f'/ielts-listening-dang-{d}/bai-{n}/'
_r = lambda n: f'/ielts-reading/bai-{n}/'
_c = lambda s: f'/ielts-cambridge/{s}/'
F = '/ielts-listening-full/'
EXTRA = {1: [_l(2, 20)], 2: [_l(2, 31)], 3: [_c('c10t2p2')], 4: [_c('c13t1p2')], 5: [_l(6, 4)],
         6: [_l(4, 11)], 7: [_l(2, 9)], 8: [_c('c10t3p2')], 9: [_r(39)], 10: [_l(3, 17)], 11: [_c('c14t3p1')], 12: [_l(2, 21)]}
