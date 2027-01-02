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
 # Unit 35
 'coffee': M(W('How used coffee grounds become mushrooms', ('☕', 'used coffee grounds are collected from cafés'), ('🥣', 'they are mixed with straw and tiny pieces of mushroom'), ('🛍️', 'the mixture is filled into plastic bags'), ('🌑', 'the bags hang in a warm, dark room for 3 weeks'), ('✂️', 'holes are cut into the bags'), ('🚿', 'the bags are moved to a cool, light room and sprayed with water twice a day'), ('🍄', 'after 10 days, the mushrooms are picked'), ('🌱', 'the rest is sold to gardeners')),
           G('What Norland’s cafés did with their coffee grounds (%)', ['Thrown away', 'Gardens', 'Mushrooms', 'Fuel'], ('2010', [84, 13, 1, 2]), ('2025', [38, 27, 24, 11]))),
 'tower': M(W('How lettuce is grown in a tower farm', ('🌱', 'seeds are placed on small pieces of wet cloth'), ('🌡️', 'they are kept in a dark, warm room for 2 days'), ('🪴', 'the young plants are moved to long trays'), ('🏢', 'the trays are stacked on ten levels'), ('💡', 'lamps shine for 16 hours a day'), ('💧', 'water with plant food flows under the roots and is used again'), ('✂️', 'after 30 days, the lettuce is cut'), ('🚲', 'it reaches the shops within 3 hours')),
          G('Water needed to grow one kilogram of food (litres)', ['Lettuce', 'Tomatoes', 'Strawberries'], ('Open field', [240, 180, 300]), ('Greenhouse', [30, 60, 90]), ('Tower farm', [6, 15, 20]), unit='')),
 'seaweed': M(W('How seaweed is farmed', ('🧵', 'tiny plants are fixed to strings in a tank'), ('🚤', 'in autumn, the strings are taken out to sea and tied to long ropes'), ('🌊', 'the plants grow for 5 months, up to 2 metres long'), ('🪝', 'in spring, the ropes are lifted into a boat'), ('🚿', 'the seaweed is washed and cut into strips'), ('☀️', 'the strips are dried in the sun or in an oven'), ('📦', 'they are packed and sent to the shops')),
            L('Seaweed produced in Norland (in tonnes)', ['2005', '2010', '2015', '2020', '2025'], ('For food', [40, 60, 150, 320, 480]), ('For animal feed', [200, 210, 190, 160, 110]), ('For medicine', [10, 12, 25, 60, 140]), unit='')),
}
UNITS = {1: (31, 'Stepping back in time'), 6: (32, 'IT society'), 13: (33, 'Our relationship with nature'), 18: (34, 'Across the universe'), 25: (35, 'Food for the future'), 30: (36, 'Playing to win')}
LABEL = {31: 'Task 1 · A diagram in stages', 32: 'Task 2 · Do the advantages outweigh the disadvantages?', 33: 'Task 1 · Charts with many categories', 34: 'Task 2 · Two questions in one task', 35: 'Task 1 · A process and a chart together', 36: 'Task 2 · Mixed question types'}
SKIP = set()
_l = lambda d, n: f'/ielts-listening-dang-{d}/bai-{n}/'
_r = lambda n: f'/ielts-reading/bai-{n}/'
_c = lambda s: f'/ielts-cambridge/{s}/'
EXTRA = {1: [_r(14)], 2: [_r(2)], 3: [_r(42)], 4: [_c('c11t2p1')], 5: [_l(2, 17)],
         6: [_r(6)], 7: [_c('c16t4p2')], 8: [_c('c16t4p3')], 9: [_l(2, 18)], 10: [_c('c13t1p1')], 11: [_c('c17t2p1')], 12: [_l(2, 22)],
         13: [_c('c16t1p1')], 14: [_l(2, 25)], 15: [_c('c17t4p1')], 16: [_c('c12t8p2')], 17: [_l(2, 30)],
         18: [_c('c15t1p3')], 19: [_r(26)], 20: [_c('c10t3p3')], 21: [_r(37)], 22: ['/ielts-listening-full/test-2/'],
         23: [_c('c15t2p2')], 24: [_l(2, 27)],
         25: [_c('c13t3p1')], 26: [_l(2, 14)], 27: [_c('c11t1p1')], 28: [_c('c12t6p1')], 29: ['/ielts-listening-full/test-1/'],
         30: [_c('c17t1p2')], 31: [_l(2, 28)], 32: [_l(2, 23)], 33: [_r(16)], 34: ['/ielts-listening-full/test-3/']}
CHARTS['post'] = M(L('Letters and parcels delivered in Norland, 2005–2025 (millions)', [2005, 2010, 2015, 2020, 2025], ('Letters', [420, 360, 270, 180, 110]), ('Parcels', [40, 75, 140, 225, 290]), unit=''),
                   T('Parcels that were sent back, by contents (%)', ['2015', '2025'], ('Clothes and shoes', 28, 41), ('Electronic goods', 12, 9), ('Books', 4, 3), ('Food', 1, 2)))
EXTRA.update({35: [_c('c13t2p1')], 36: ['/ielts-listening-full/cam11-test-1/']})
