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
 # Unit 27
 'active': M(G('Adults in Norland who exercise at least three times a week, by age (%)', ['18–29', '30–44', '45–59', '60 and over'], ('2005', [52, 41, 30, 18]), ('2025', [43, 40, 38, 36])),
             T('Average time spent sitting (hours per day)', ['2005', '2025'], ['18–29', 6, 10], ['30–44', 7, 9], ['45–59', 7, 8], ['60 and over', 8, 7])),
 'sleep': M(G('People in Holmby who sleep at least seven hours a night (%)', ['Teenagers', 'Students', 'Parents', 'Pensioners'], ('2010', [68, 55, 38, 61]), ('2025', [44, 47, 42, 63])),
            T('Average time with a screen in bed (minutes per night)', ['2010', '2025'], ['Teenagers', 15, 70], ['Students', 30, 65], ['Parents', 10, 35], ['Pensioners', 5, 15])),
 'clinic': M(G('How patients in Holmby contacted their doctor (%)', ['In person', 'By phone', 'Online'], ('2010', [74, 24, 2]), ('2025', [41, 28, 31])),
             T('Average waiting time for an appointment (days)', ['2010', '2025'], ['In person', 6, 9], ['By phone', 3, 4], ['Online', 2, 1])),
 'lunch': M(G('Employees in Holmby who go for a walk in their lunch break (%)', ['Office workers', 'Teachers', 'Shop staff', 'Drivers'], ('2005', [12, 20, 15, 30]), ('2025', [38, 24, 33, 11])),
             T('Average length of the lunch break (minutes)', ['2005', '2025'], ['Office workers', 30, 45], ['Teachers', 35, 36], ['Shop staff', 25, 40], ['Drivers', 50, 20])),
 'museum': M(G('People in Norland who visited a museum at least once a year, by age (%)', ['Under 30', '30–44', '45–59', '60 and over'], ('2005', [14, 22, 33, 40]), ('2025', [35, 31, 34, 48])),
             T('Average length of a visit (minutes)', ['2005', '2025'], ['Under 30', 90, 50], ['30–44', 100, 70], ['45–59', 105, 95], ['60 and over', 110, 135])),
 'cars': L('The most popular colours of new cars in Norland, 1995–2025 (%)', [1995, 2005, 2015, 2025],
           ('White', [12, 10, 28, 36]), ('Silver or grey', [20, 42, 33, 30]), ('Red', [30, 16, 10, 8]), ('Blue', [24, 18, 14, 11])),
}
UNITS = {1: (25, 'Getting higher qualifications'), 6: (26, 'Colour my world'), 11: ('25 + 26', 'Review'), 13: (27, 'A healthy life'), 18: (28, 'Art and the artist'), 23: ('27 + 28', 'Review'), 25: (29, 'Cities on the move'), 30: (30, 'Law and order'), 35: ('25 – 30', 'Final test')}
LABEL = {25: 'Task 1 · Line graphs over time', 26: 'Task 2 · How true is this statement?', 27: 'Task 1 · A chart and a table together', 28: 'Task 2 · To what extent do you agree?'}
SKIP = {23, 34}
_l = lambda d, n: f'/ielts-listening-dang-{d}/bai-{n}/'
_r = lambda n: f'/ielts-reading/bai-{n}/'
_c = lambda s: f'/ielts-cambridge/{s}/'
F = '/ielts-listening-full/'
EXTRA = {1: [_l(2, 20)], 2: [_l(2, 31)], 3: [_c('c10t2p2')], 4: [_c('c13t1p2')], 5: [_l(6, 4)],
         6: [_l(4, 11)], 7: [_l(2, 9)], 8: [_c('c10t3p2')], 9: [_r(39)], 10: [_l(3, 17)], 11: [_c('c14t3p1')], 12: [_l(2, 21)], 13: [_r(5)], 14: [_l(2, 24)], 15: [_c('c14t4p1')], 16: [_r(31)], 17: [_l(2, 3)], 18: [_c('c11t2p3')], 19: [_l(4, 5)], 20: [_c('c13t1p3')], 21: [_r(47)], 22: [_l(4, 10)], 23: [_c('c12t7p2')], 24: [_l(5, 6)]}
_m = lambda t, f, a: {'kind': 'maps', 'title': t, 'maps': [(a, getattr(plans, f)(a)), ('Today', getattr(plans, f)(2025)), ('Plan for 2040', getattr(plans, f)(2040))]}
CHARTS.update(milbury=_m('The centre of Milbury in 1970, today and in 2040', 'milbury', 1970), larkby=_m('The area around Larkby station in 1985, today and in 2040', 'larkby', 1985), sandy=_m('Sandy Bay in 1990, today and in 2040', 'sandy_bay', 1990))
EXTRA.update({25: [_l(5, 3)], 26: [_c("c14t1p2")], 27: [_c("c17t1p1")], 28: [_l(4, 1)], 29: [_c("c15t1p2")]})
LABEL[29] = 'Task 1 · Three maps: past, present and plan'
EXTRA.update({30: [_c('c17t2p3')], 31: [_l(3, 5)], 32: [_c('c17t4p3')], 33: [_l(2, 32)], 34: [_c('c13t2p2')]})
LABEL[30] = 'Task 2 · Discuss both views and give your opinion'
CHARTS['holmby'] = _m('The area around the old prison in Holmby in 1980, today and in 2040', 'holmby', 1980)
EXTRA.update({35: [_c('c14t2p2')], 36: [_l(3, 1)]})
