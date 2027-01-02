"""Hình, tên Unit và bài luyện thêm của khóa 7.0–7.5 (36 Day)."""
import plans
L = lambda t, x, *s, unit='%': {'kind': 'line', 'title': t, 'x': x, 'series': [list(a) for a in s], 'unit': unit}
G = lambda t, x, *s, unit='%': {'kind': 'gbar', 'title': t, 'x': x, 'series': [list(a) for a in s], 'unit': unit}
T = lambda t, cols, *rows: {'kind': 'table', 'title': t, 'cols': cols, 'rows': [list(r) for r in rows]}
W = lambda t, *s: {'kind': 'flow', 'title': t, 'steps': list(s)}
M = lambda *c: {'kind': 'multi', 'charts': list(c)}

CHARTS = {
 # Unit 31
 'fossil': W('How a dinosaur became a fossil', ('🦕', 'a dinosaur dies at the edge of a lake'), ('🐟', 'the soft parts of its body rot away or are eaten within weeks'), ('🟤', 'mud and sand cover the bones'), ('🪨', 'more layers build up, and the mud turns to rock over millions of years'), ('💧', 'minerals in the water slowly replace the bone'), ('⛰️', 'movements of the earth push the rock upwards'), ('🌧️', 'wind and rain wear the rock away'), ('🔍', 'a bone appears, and scientists dig it out')),
 'sand': W('The village of Fenwick, 1650 to today', ('🏘️', '1650: 300 people live in a village near the sea'), ('🪓', 'they cut down the trees on the dunes for firewood'), ('💨', 'the wind blows the loose sand inland'), ('🏚️', 'storms bury the houses up to the roof'), ('🚶', 'the last families leave'), ('🌾', 'grass grows over the sand, and the village is forgotten'), ('🌊', '1990: a storm carries the sand away'), ('🏛️', 'archaeologists uncover the walls and open a small museum')),
 'wreck': W('How a ship came to lie under a car park', ('⛵', '1100: a trading ship sinks at the mouth of a river'), ('🌊', 'mud fills the ship and keeps the air out'), ('🧱', '1600: the river becomes narrower, and people build on the new land'), ('🏭', '1850: a factory is built above the ship'), ('🚜', '1975: the factory is pulled down, and a car park takes its place'), ('📡', '2020: a radar picture shows the shape of a ship'), ('⛏️', 'workers open the ground and keep the wood wet'), ('🏛️', 'the ship is dried for 5 years and then shown in a museum')),
 'ash': W('The town of Marento, 1200 to today', ('🏘️', '1200: a small town grows at the foot of a volcano'), ('🌋', '1342: the volcano erupts'), ('🌫️', 'hot ash buries the town, 5 metres deep'), ('🪨', 'the ash cools and hardens into rock'), ('🍇', '1700: farmers grow grapes on top of it'), ('🧱', '1905: workers dig a well and find a painted wall'), ('⛏️', 'archaeologists remove the ash, house by house'), ('🚶', 'today: 2,000 visitors a day walk through the streets')),
 'book': W('The life of a medieval book, 1250 to today', ('🐑', '1250: sheep skins are soaked in water and lime'), ('🪵', 'the skins are stretched on a wooden frame and scraped'), ('✂️', 'they are cut into pages'), ('🪶', 'monks copy the text with feathers and ink'), ('📖', 'the pages are sewn together and bound in leather'), ('🕸️', '1540: the library closes, and the book is forgotten in a cellar'), ('🔍', '1998: a builder finds it behind a wall'), ('💻', 'today: experts clean and scan each page, and anyone can read it online')),
 # Unit 33
 'waste': G('Household waste recycled in Norland, by kind, 2005 and 2025 (%)', ['Paper', 'Glass', 'Metal', 'Garden waste', 'Plastic bottles', 'Batteries', 'Food', 'Clothes', 'Old phones', 'Plastic film'], ('2005', [55, 51, 42, 30, 12, 8, 4, 11, 5, 2]), ('2025', [81, 78, 70, 66, 48, 35, 25, 14, 9, 4])),
 'rescue': M(G('Animals brought to Fenwick Rescue Centre, 2010 and 2025', ['Birds', 'Hedgehogs', 'Foxes', 'Bats'], ('2010', [310, 240, 60, 25]), ('2025', [480, 590, 75, 110]), unit=''),
           G('Why the animals were brought in, 2025 (%)', ['Traffic', 'Pets', 'Weather', 'Machines', 'Other'], ('2025', [34, 27, 18, 14, 7]))),
 'gardens': G('Gardens in Fenwick where these animals were seen, 2000 and 2025 (%)', ['Snails', 'Sparrows', 'Butterflies', 'Hedgehogs', 'Frogs', 'Squirrels', 'Crows', 'Foxes', 'Deer'], ('2000', [95, 92, 85, 60, 41, 38, 30, 12, 2]), ('2025', [96, 61, 40, 18, 20, 40, 64, 45, 15])),
 # Day 23–24
 'museum': G('Visitors to the Fenwick Space Museum (in thousands)', ['Moon rocks', 'Planetarium', 'Film room', 'Old telescopes', 'Star maps', 'Rocket simulator', 'Mars robot', 'Space kitchen'], ('2015', [88, 80, 60, 52, 44, 28, 20, 15]), ('2025', [90, 83, 25, 21, 17, 84, 75, 62]), unit=''),
 'park': G('Why people visited Norland National Park, 2005 and 2025 (%)', ['Walking', 'Picnics', 'Fishing', 'Camping', 'Watching birds', 'Taking photos', 'Running', 'Stargazing', 'Peace and quiet'], ('2005', [72, 58, 34, 29, 12, 21, 6, 2, 25]), ('2025', [75, 31, 11, 27, 38, 64, 22, 19, 57])),
}
UNITS = {1: (31, 'Stepping back in time'), 6: (32, 'IT society'), 13: (33, 'Our relationship with nature'), 18: (34, 'Across the universe')}
LABEL = {31: 'Task 1 · A diagram in stages', 32: 'Task 2 · Do the advantages outweigh the disadvantages?', 33: 'Task 1 · Charts with many categories', 34: 'Task 2 · Two questions in one task'}
SKIP = set()
_l = lambda d, n: f'/ielts-listening-dang-{d}/bai-{n}/'
_r = lambda n: f'/ielts-reading/bai-{n}/'
_c = lambda s: f'/ielts-cambridge/{s}/'
EXTRA = {1: [_r(14)], 2: [_r(2)], 3: [_r(42)], 4: [_c('c11t2p1')], 5: [_l(2, 17)],
         6: [_r(6)], 7: [_c('c16t4p2')], 8: [_c('c16t4p3')], 9: [_l(2, 18)], 10: [_c('c13t1p1')], 11: [_c('c17t2p1')], 12: [_l(2, 22)],
         13: [_c('c16t1p1')], 14: [_l(2, 25)], 15: [_c('c17t4p1')], 16: [_c('c12t8p2')], 17: [_l(2, 30)],
         18: [_c('c15t1p3')], 19: [_r(26)], 20: [_c('c10t3p3')], 21: [_r(37)], 22: ['/ielts-listening-full/test-2/'],
         23: [_c('c15t2p2')], 24: [_l(2, 27)]}
