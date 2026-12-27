"""Hình, tên Unit và bài luyện thêm của khóa 5.5–6.0 (36 Day)."""
import plans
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
 # Unit 16
 'week': T('Hours per week that people in Halton spend online, by age group, 2025', ['Messages', 'Films', 'Games', 'News', 'Shopping'], ['16–24', 14, 12, 9, 1, 2], ['25–44', 9, 8, 4, 3, 3], ['45–64', 5, 6, 2, 5, 2], ['65 and over', 3, 4, 1, 7, 1]),
 'spare': T('How people in four towns spend their free time, 2025 (hours per week)', ['TV', 'Sport', 'Reading', 'Cooking', 'Friends'], ['Alby', 9, 6, 2, 3, 8], ['Corran', 16, 2, 3, 4, 5], ['Denholm', 11, 4, 7, 5, 6], ['Easton', 14, 3, 2, 9, 4]),
 'order': M(L('Online orders in Norwell, 2015–2025 (thousands a month)', [2015, 2017, 2019, 2021, 2023, 2025], ('Clothes', [10, 14, 20, 45, 50, 58]), ('Food', [2, 3, 5, 40, 30, 32]), unit=''),
            P('Why people in Norwell sent goods back, 2025', ('wrong size', 46, '👗'), ('looked different', 27, '📸'), ('damaged', 15, '📦'), ('arrived too late', 8, '🐌'), ('other reasons', 4, '❓'))),
 'video': M(G('How people in Wexton watched films, 2010 and 2025', [2010, 2025], ('Cinema', [48, 22]), ('TV', [80, 41]), ('Online', [6, 71])),
            P('What people in Wexton watched online, 2025', ('series', 44, '📺'), ('films', 26, '🎬'), ('sport', 14, '⚽'), ('news', 9, '📰'), ('other', 7, '❓'))),
 'cafe': M(G('Homes with an Internet connection in three areas, 2005–2025', [2005, 2015, 2025], ('City', [52, 88, 97]), ('Suburbs', [40, 81, 95]), ('Villages', [12, 45, 78])),
           P('Where people without a connection at home go online, 2025', ('library', 41, '📚'), ('at work', 23, '🏢'), ('at a friend’s home', 19, '🏠'), ('café', 11, '☕'), ('other places', 6, '❓'))),
 'club': T('Members of five clubs at Redmoor College, 2010–2025', [2010, 2015, 2020, 2025], ['Chess', 25, 20, 64, 90], ['Football', 120, 118, 95, 110], ['Film', 80, 60, 42, 30], ['Coding', 15, 45, 85, 130], ['Cooking', 30, 34, 28, 60]),
 # Unit 17
 'gas': W('How kitchen waste becomes electricity', ('🍌', 'collect kitchen waste in green bins'), ('🚛', 'take it to the plant by lorry'), ('✋', 'remove plastic and metal'), ('🌀', 'cut the waste into small pieces and mix it with water'), ('🦠', 'keep it in a closed tank at 38°C for 20 days: bacteria produce gas'), ('🔥', 'burn the gas in an engine to make electricity'), ('💡', 'send the electricity to homes'), ('🌾', 'dry what is left in the tank and use it on farms')),
 'coat': W('How plastic bottles become a jacket', ('🗑️', 'collect used plastic bottles'), ('🎨', 'sort them by colour'), ('🏷️', 'remove the caps and the labels'), ('🚿', 'wash them in hot water'), ('✂️', 'cut them into small, thin pieces'), ('🔥', 'melt the pieces at 260°C'), ('🧵', 'press the liquid through tiny holes to make threads'), ('🧥', 'make warm jackets out of the threads')),
 'quarry': {'kind': 'maps', 'title': 'Brook Hill in 1995 and 2025', 'maps': [(1995, plans.brook_hill(1995)), (2025, plans.brook_hill(2025))]},
 'island': {'kind': 'maps', 'title': 'Marlow Island in 2000 and 2025', 'maps': [(2000, plans.marlow(2000)), (2025, plans.marlow(2025))]},
 'school': {'kind': 'maps', 'title': 'Fairfield School in 2010 and 2025', 'maps': [(2010, plans.school_yard(2010)), (2025, plans.school_yard(2025))]},
 'choc': W('From the cocoa tree to the chocolate bar', ('🌴', 'pick the cocoa fruit by hand'), ('🔪', 'open the fruit and take out the beans'), ('🍃', 'cover the beans with leaves for 6 days'), ('☀️', 'dry the beans in the sun for a week'), ('🚢', 'take them to the factory by ship'), ('🔥', 'roast the beans at 130°C'), ('⚙️', 'remove the shells and press the beans into a thick paste'), ('🍫', 'mix the paste with sugar and milk, and form it into bars')),
 'bike': W('How a bamboo bicycle is made', ('🎋', 'cut the bamboo when it is 3 years old'), ('☀️', 'dry it for 4 months'), ('📏', 'sort the bamboo by size'), ('🪚', 'cut it to the right length'), ('🧴', 'join the pieces with glue'), ('🧵', 'cover the corners with plant fibre'), ('🖌️', 'paint the frame with clear oil'), ('🚲', 'add the wheels, the chain and the brakes')),
 'salmon': W('The life of a salmon', ('🥚', 'autumn: eggs on the bottom of a river'), ('🐟', 'after 3 months: tiny fish come out of the eggs'), ('🏞️', 'they live in the river for 2 years'), ('🌊', 'they swim down to the sea'), ('🦐', 'they grow in the sea for 3 years: food = small fish and shrimps'), ('🧭', 'they return to the same river'), ('💦', 'they swim up the river and jump over waterfalls'), ('🔁', 'they lay their eggs, and stage 1 begins again')),
 'turtle': W('The life of a sea turtle', ('🏖️', 'a female digs a hole on the beach at night'), ('🥚', 'she lays about 100 eggs'), ('☀️', 'the sand covers the eggs and keeps them warm for 60 days'), ('🐢', 'the young turtles climb out of the sand'), ('🌙', 'they run to the sea at night'), ('🌊', 'they live in the open sea for 10 years'), ('🌱', 'they move closer to the coast and eat sea grass'), ('🔁', 'at about 25, the females return to the same beach to lay eggs')),
 'tea': W('How black tea is produced', ('🌿', 'pick the young leaves by hand'), ('🌬️', 'dry the leaves in moving air for 18 hours'), ('⚙️', 'roll the leaves in a machine: the leaves break'), ('🟤', 'leave them in a cool, wet room for 2 hours: they turn brown'), ('🔥', 'dry them in an oven at 100°C'), ('📏', 'sort the tea by size'), ('👅', 'taste the tea'), ('📦', 'pack it into boxes and send it to the shops')),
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
 1: [_l(3, 17), _r(9)], 2: [_l(5, 2), _r(5)], 3: [_l(4, 8), _c('c14t4p1')], 4: [_l(4, 5), _r(2)], 5: [_l(2, 20), _c('c12t5p1'), _c('c12t5p3')],
 6: [_l(2, 26), _c('c14t1p1')], 7: [_l(3, 7), _r(4)], 8: [_l(4, 3), _c('c13t4p1')], 9: [_l(3, 9), _c('c15t3p1')], 10: [F + 'test-1/', _r(15)], 11: [_l(3, 12), _c('c11t2p1')], 12: [_l(2, 22), _r(18)],
 13: [_l(2, 21), _c('c16t3p1')], 14: [_l(6, 4), _r(7)], 15: [_l(2, 32), _c('c12t8p1')], 16: [_l(4, 6), _c('c11t3p1')], 17: [_l(3, 5), _c('c12t6p1'), _c('c12t6p3')],
 18: [_l(2, 8), _c('c10t1p1')], 19: [_l(2, 27), _r(13)], 20: [_l(3, 4), _c('c17t4p1')], 21: [_l(3, 14), _c('c14t4p2')], 22: [F + 'cam11-test-2/', _c('c15t1p1')], 23: [_l(4, 10), _c('c13t3p1')], 24: [_l(2, 31), _c('c17t1p1')],
 25: [_l(2, 18), _c('c15t4p1')], 26: [_l(2, 28), _r(17)], 27: [_l(5, 4), _c('c14t4p3')], 28: [_l(6, 6), _r(10)], 29: [_l(2, 15), _c('c13t1p1'), _c('c13t1p3')],
 30: [_l(2, 30), _c('c16t1p1')], 31: [_l(6, 1), _r(20)], 32: [_l(6, 2), _c('c10t2p1')], 33: [_l(3, 15), _c('c16t4p1')], 34: [F + 'cam11-test-3/', _c('c11t1p3')], 35: [_l(5, 5), _r(24)], 36: [_l(2, 17), _c('c10t4p1')]}
