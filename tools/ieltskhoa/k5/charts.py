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
 'kelso': M(P('Where people in Kelso worked, 1990', ('factories', 42, '🏭'), ('farms', 21, '🚜'), ('shops', 17, '🛍️'), ('offices', 12, '🖥️'), ('hotels and cafés', 8, '☕')),
            P('Where people in Kelso worked, 2025', ('factories', 15, '🏭'), ('farms', 6, '🚜'), ('shops', 18, '🛍️'), ('offices', 37, '🖥️'), ('hotels and cafés', 24, '☕'))),
 'why': M(P('Why people in Arden left their jobs, 2005', ('low pay', 38, '💶'), ('no promotion', 22, '🪜'), ('moved house', 18, '🏠'), ('long hours', 14, '⏰'), ('other reasons', 8, '❓')),
          P('Why people in Arden left their jobs, 2025', ('low pay', 24, '💶'), ('no promotion', 16, '🪜'), ('moved house', 12, '🏠'), ('long hours', 31, '⏰'), ('other reasons', 17, '❓'))),
 'hours': M(G('Average working week in four jobs, 1995 and 2025 (hours)', ['Nurses', 'Chefs', 'Teachers', 'Drivers'], ('1995', [42, 58, 40, 52]), ('2025', [37, 49, 45, 41]), unit=''),
            T('Average pay per hour in the same jobs (euros)', ['1995', '2025'], ['Nurses', 9, 19], ['Chefs', 7, 14], ['Teachers', 14, 24], ['Drivers', 10, 17])),
 'firms': T('Staff of four companies, 2010 and 2025', ['Staff 2010', 'Staff 2025', 'Women 2010', 'Women 2025'], ['Baxter Foods', '1,200', '800', '35%', '48%'], ['Nordline', '300', '900', '12%', '30%'], ['Green & Sons', '450', '460', '52%', '55%'], ['Velora', '80', '640', '60%', '41%']),
 'travel': M(P('How staff at Lorimer Ltd travelled to work, 2015', ('car', 58, '🚗'), ('train', 16, '🚆'), ('bus', 14, '🚌'), ('bike', 7, '🚲'), ('on foot', 5, '🚶')),
             P('How staff at Lorimer Ltd travelled to work, 2025', ('car', 29, '🚗'), ('train', 22, '🚆'), ('bus', 11, '🚌'), ('bike', 24, '🚲'), ('on foot', 14, '🚶'))),
 'spend': M(P('What families in Holmby spent their money on, 1995', ('housing', 22, '🏠'), ('food', 30, '🥖'), ('transport', 16, '🚌'), ('clothes', 14, '👕'), ('free time', 10, '🎡'), ('other', 8, '❓')),
            P('What families in Holmby spent their money on, 2025', ('housing', 35, '🏠'), ('food', 17, '🥖'), ('transport', 14, '🚌'), ('clothes', 7, '👕'), ('free time', 18, '🎡'), ('other', 9, '❓'))),
 # Unit 21
 'meet': M(L('How couples in Fenwick met, 1995–2025 (%)', [1995, 2005, 2015, 2025], ('Online', [1, 12, 31, 46]), ('Through friends', [35, 30, 24, 17]), ('At work', [20, 19, 14, 11])),
           G('Couples who met online or through friends, by age group, 2025 (%)', ['18–34', '35–54', '55 and over'], ('Online', [61, 42, 18]), ('Through friends', [14, 18, 26]))),
 'chat': M(L('Minutes a day that people in Ostwick spend with friends, 2005–2025', [2005, 2010, 2015, 2020, 2025], ('Face to face', [95, 84, 66, 40, 52]), ('On the phone', [30, 34, 28, 38, 25]), ('Writing messages', [10, 25, 58, 80, 76]), unit=''),
           G('Minutes a day by age group, 2025', ['16–29', '30–59', '60 and over'], ('Face to face', [44, 46, 71]), ('Writing messages', [121, 70, 18]), unit='')),
 'alone': M(L('People in Wexley who live alone, 1985–2025 (%)', [1985, 1995, 2005, 2015, 2025], ('Men', [8, 12, 16, 21, 24]), ('Women', [17, 19, 21, 22, 23])),
            G('People in Wexley who often feel lonely, by age group, 2025 (%)', ['16–24', '25–44', '45–64', '65 and over'], ('Living alone', [38, 27, 22, 19]), ('Living with others', [24, 13, 9, 8]))),
 'dinner': M(L('Children in Linden who eat dinner with their whole family every day, 1985–2025 (%)', [1985, 1995, 2005, 2015, 2025], ('Under 12', [86, 80, 73, 66, 64]), ('13–18', [78, 65, 48, 33, 36])),
             G('People in Linden who look at a screen during dinner, by age group, 2025 (%)', ['under 12', '13–18', '19–39', '40 and over'], ('Eating with others', [18, 29, 24, 12]), ('Eating alone', [52, 88, 81, 47]))),
 # Unit 24
 'lock': W('How a boat climbs a hill: a canal lock', ('🚤', 'the lower gates open, and the boat enters the chamber'), ('🚪', 'the lower gates close behind it'), ('🔧', 'a valve in the upper gates is opened with a handle'), ('💧', 'water flows from the upper canal into the chamber'), ('⬆️', 'the water level rises, and the boat rises with it'), ('⚖️', 'the water in the chamber and in the upper canal is equally high'), ('🚪', 'the upper gates open'), ('🚤', 'the boat leaves on the higher level')),
 'moka': W('How a coffee pot for the stove works', ('💧', 'cold water: the lower part'), ('☕', 'ground coffee: the metal filter in the middle'), ('🔩', 'the upper part is screwed on tightly'), ('🔥', 'the pot is put on the stove, and the water gets hot'), ('💨', 'steam is produced and presses on the water'), ('⬆️', 'the hot water is pushed up through the coffee'), ('🫖', 'the coffee collects in the upper part'), ('👂', 'a loud noise: the lower part is empty')),
 'sprinkler': W('How a fire sprinkler works', ('🚰', 'a pipe in the ceiling is always full of water'), ('🧪', 'a small glass tube with a red liquid keeps the pipe closed'), ('🔥', 'a fire starts, and hot air rises to the ceiling'), ('🌡️', 'at 68 °C, the liquid expands'), ('💥', 'the glass tube breaks'), ('🔓', 'the pipe opens, and water shoots out'), ('🛞', 'a small metal wheel spreads the water in a circle'), ('🔔', 'the moving water starts an alarm')),
 'museum': {'kind': 'maps', 'title': 'The ground floor of Norbury Museum in 2005 and 2025', 'maps': [(2005, plans.norbury(2005)), (2025, plans.norbury(2025))]},
 'library': {'kind': 'maps', 'title': 'Ashton Library in 2000 and 2025', 'maps': [(2000, plans.ashton(2000)), (2025, plans.ashton(2025))]},
 'cinema': {'kind': 'maps', 'title': 'The Regal Cinema in 1995 and 2025', 'maps': [(1995, plans.regal(1995)), (2025, plans.regal(2025))]},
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
