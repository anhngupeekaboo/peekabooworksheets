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
}
UNITS = {1: (31, 'Stepping back in time'), 6: (32, 'IT society')}
LABEL = {31: 'Task 1 · A diagram in stages', 32: 'Task 2 · Do the advantages outweigh the disadvantages?'}
SKIP = set()
_l = lambda d, n: f'/ielts-listening-dang-{d}/bai-{n}/'
_r = lambda n: f'/ielts-reading/bai-{n}/'
_c = lambda s: f'/ielts-cambridge/{s}/'
EXTRA = {1: [_r(14)], 2: [_r(2)], 3: [_r(42)], 4: [_c('c11t2p1')], 5: [_l(2, 17)],
         6: [_r(6)], 7: [_c('c16t4p2')], 8: [_c('c16t4p3')], 9: [_l(2, 18)], 10: [_c('c13t1p1')]}
