"""Bản đồ và sơ đồ vẽ bằng SVG cho bài nghe có Map / Plan labelling (cùng kiểu với sơ đồ Day 68).
Khung vẽ hẹp (480) để chữ trên bản đồ vẫn đọc được trên điện thoại."""
def _svg(label, w, h, body):
    return f'<svg class="plt" viewBox="0 0 {w} {h}" role="img" aria-label="{label}">{body}</svg>'
R = lambda x, y, w, h, extra='': f'<rect x="{x}" y="{y}" width="{w}" height="{h}"{extra}/>'
T = lambda x, y, s, size=18, extra='': f'<text x="{x}" y="{y}" font-size="{size}"{extra}>{s}</text>'

def old_town():   # Day 44: đi bộ trong phố cổ, đứng ở tourist office nhìn lên phía sông
    blocks = (R(20, 110, 96, 78) + R(124, 110, 88, 78) + R(268, 110, 88, 78) + R(364, 110, 96, 78)      # B C | D E
              + R(20, 232, 192, 74) + R(268, 232, 192, 74)                                             # F | library
              + R(24, 318, 124, 90) + R(332, 318, 124, 90)                                             # A | church
              + R(280, 6, 140, 44) + R(60, 6, 140, 44, ' stroke-dasharray="7 5"')                      # G | park
              + R(158, 420, 164, 34) + R(222, 58, 36, 44))                                             # tourist office | bridge
    return _svg('Map of the old town with places A to G', 480, 460,
        '<rect x="0" y="62" width="480" height="36" fill="#d9ecfb"/>'
        + R(164, 318, 152, 90, ' fill="#fbf6e3" stroke="#999" stroke-width="1.5" stroke-dasharray="4 4"')
        + '<circle cx="240" cy="366" r="13" fill="#d9ecfb" stroke="#444" stroke-width="2"/>'
        + f'<g fill="#fff" stroke="#444" stroke-width="2.5">{blocks}</g>'
        + '<g text-anchor="middle" fill="#222">'
        + T(40, 86, 'river', 16, ' font-style="italic"') + T(440, 86, 'river', 16, ' font-style="italic"') + T(214, 86, 'bridge ▸', 15, ' text-anchor="end"')
        + T(130, 35, 'park') + T(364, 276, 'library') + T(394, 369, 'church') + T(240, 342, 'main square', 16) + T(240, 401, 'fountain', 15)
        + T(240, 443, '★ You are here', 17)
        + T(240, 215, 'Candle Street', 15, ' transform="rotate(-90 240 215)" dy="5"') + T(116, 216, 'Market Street', 15) + T(364, 216, 'Market Street', 15)
        + T(86, 373, 'A', 26) + T(68, 159, 'B', 26) + T(168, 159, 'C', 26) + T(312, 159, 'D', 26) + T(412, 159, 'E', 26) + T(116, 279, 'F', 26) + T(350, 38, 'G', 26)
        + '</g>')

def stadium():   # Day 56: sơ đồ tầng trệt sân vận động, đứng ở cổng chính nhìn lên sân cỏ
    rooms = (R(24, 24, 128, 84) + R(162, 24, 156, 84) + R(328, 24, 128, 84)        # D | B | G
             + R(24, 120, 96, 80) + R(24, 230, 96, 80)                             # H | E
             + R(360, 120, 96, 85) + R(360, 215, 96, 95)                           # A | F
             + R(24, 322, 128, 76) + R(328, 322, 128, 76))                         # ticket office | C
    return _svg('Plan of the stadium with rooms A to H', 480, 450,
        '<rect x="10" y="10" width="460" height="400" rx="36" fill="#fbf6e3" stroke="#444" stroke-width="3"/>'
        + '<rect x="150" y="150" width="180" height="120" rx="8" fill="#dff3df" stroke="#444" stroke-width="2.5"/>'
        + '<path d="M240 150v120" stroke="#444" stroke-width="1.5"/><circle cx="240" cy="210" r="20" fill="none" stroke="#444" stroke-width="1.5"/>'
        + R(120, 204, 30, 22, ' fill="#fff" stroke="#444" stroke-width="1.5" stroke-dasharray="4 3"')
        + '<rect x="162" y="398" width="156" height="14" fill="#fbf6e3"/>'
        + f'<g fill="#fff" stroke="#444" stroke-width="2.5">{rooms}</g>'
        + '<g text-anchor="middle" fill="#222">'
        + T(240, 138, 'pitch', 17) + T(88, 356, 'ticket', 16) + T(88, 376, 'office', 16) + T(240, 366, 'main entrance', 16) + T(240, 388, '▲', 14)
        + T(72, 220, 'tunnel', 14) + T(240, 438, '★ You are here', 17)
        + T(88, 76, 'D', 26) + T(240, 76, 'B', 26) + T(392, 76, 'G', 26) + T(72, 170, 'H', 26) + T(72, 280, 'E', 26)
        + T(408, 172, 'A', 26) + T(408, 272, 'F', 26) + T(392, 370, 'C', 26)
        + '</g>')

NB = lambda x, y, n: f'<circle cx="{x}" cy="{y}" r="14" fill="#1f2d6e"/><text x="{x}" y="{y + 5.5}" font-size="16" font-weight="900" fill="#fff" text-anchor="middle">{n}</text>'

def water(a, b):   # Day 51 (Reading): hệ thống nước của làng, hai nhãn cần điền là a và b
    house = lambda x, y: f'<path d="M{x} {y}h30v-18l-15 -13l-15 13z" fill="#fff" stroke="#444" stroke-width="2"/>'
    return _svg('Diagram of the village water system', 480, 270,
        '<path d="M0 270V120L190 120L320 212L480 222V270z" fill="#f6eed6" stroke="#444" stroke-width="2.5"/>'
        + '<path d="M6 115q14 -9 28 0t28 0t28 0t28 0" fill="none" stroke="#3f8fd8" stroke-width="6" stroke-linecap="round"/>'
        + '<rect x="120" y="90" width="10" height="31" fill="#777" stroke="#444" stroke-width="2"/>'
        + '<rect x="132" y="90" width="52" height="30" fill="#d9ecfb" stroke="#444" stroke-width="2.5"/>'
        + '<path d="M184 112L198 120L322 208L410 214" fill="none" stroke="#3f8fd8" stroke-width="5" stroke-dasharray="12 5"/>'
        + '<path d="M412 217v-22h14v6" fill="none" stroke="#444" stroke-width="4" stroke-linecap="round"/><path d="M426 204v10" stroke="#3f8fd8" stroke-width="3" stroke-dasharray="3 3"/>'
        + house(356, 214) + house(444, 220)
        + '<g fill="#222">'
        + NB(22, 28, a) + T(42, 34, '…………', 17) + T(8, 58, 'it never dries up', 14, ' font-style="italic"')
        + T(125, 82, 'wall', 16, ' text-anchor="middle"') + T(192, 104, 'tank', 16)
        + T(258, 118, 'four kilometres of', 14, ' font-style="italic"') + NB(272, 140, b) + T(292, 146, '…………', 17)
        + T(419, 186, 'tap', 16, ' text-anchor="middle"') + T(408, 252, 'the village', 15, ' text-anchor="middle"') + T(28, 176, 'the hills', 15, ' font-style="italic"')
        + '</g>')

def farms(a, b, c):   # Day 67 (Reading): hai trang trại hai bên đường, ba nhãn cần điền
    rows = lambda x, col: ''.join(f'<path d="M{x + 12 + 26 * i} {118 + 22 * j}v-10m-5 3l5 -5l5 5" fill="none" stroke="{col}" stroke-width="2.5" stroke-linecap="round"/>' for i in range(7) for j in range(2))
    wave = lambda x, col: f'<path d="M{x} 232q12 -10 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0" fill="none" stroke="{col}" stroke-width="7" stroke-linecap="round"/>'
    return _svg('Diagram of two farms on the two sides of a road', 480, 290,
        '<rect x="6" y="6" width="210" height="278" rx="10" fill="#f1f8e8" stroke="#444" stroke-width="2.5"/><rect x="264" y="6" width="210" height="278" rx="10" fill="#fbf3dc" stroke="#444" stroke-width="2.5"/>'
        + '<rect x="224" y="0" width="32" height="290" fill="#ddd"/><path d="M240 6v278" stroke="#fff" stroke-width="3" stroke-dasharray="14 10"/>'
        + rows(14, '#3c9a3c') + rows(272, '#c79a1e') + wave(16, '#3f8fd8') + wave(274, '#9b6a3a')
        + '<g fill="#222">'
        + T(111, 32, 'Peter’s organic farm', 17, ' text-anchor="middle" font-weight="900"') + T(369, 32, 'The farm across the road', 16, ' text-anchor="middle" font-weight="900"')
        + T(16, 62, 'more birds and more', 15) + NB(30, 84, a) + T(50, 90, '…………', 17)
        + T(16, 172, 'clean water with small', 15) + NB(30, 196, b) + T(50, 202, '…………', 17)
        + T(274, 62, 'the crop here is', 15) + NB(288, 84, c) + T(308, 90, '…………', 17)
        + T(274, 196, 'brown water', 15) + T(111, 268, 'stream', 14, ' text-anchor="middle" font-style="italic"') + T(369, 268, 'stream', 14, ' text-anchor="middle" font-style="italic"')
        + T(240, 150, 'road', 14, ' text-anchor="middle" transform="rotate(-90 240 150)" dy="5"')
        + '</g>')

# ---- Bản đồ Writing Task 1 (hai bản đồ của cùng một nơi ở hai năm) ----
_tree = lambda x, y: f'<path d="M{x} {y + 10}v9" stroke="#7a5a3a" stroke-width="3"/><circle cx="{x}" cy="{y}" r="11" fill="#bfe3b0" stroke="#3c7a3c" stroke-width="2"/>'
_hs = lambda x, y, w=30, h=24: f'<path d="M{x} {y + h}h{w}v-{h - 9}l-{w / 2:g} -9l-{w / 2:g} 9z" fill="#fff" stroke="#444" stroke-width="2"/>'
_north = lambda x, y: f'<path d="M{x} {y + 18}v-18m-6 7l6 -8l6 8" fill="none" stroke="#222" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>' + T(x, y + 34, 'N', 15, ' text-anchor="middle" font-weight="900"')
_box = lambda x, y, w, h, fill='#fff', extra='': f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" stroke="#444" stroke-width="2.5"{extra}/>'
M = ' text-anchor="middle"'

def ashby(year):   # Day 58, 59: thị trấn Ashby năm 1995 và 2020
    new = year != 1995
    s = ('<rect x="0" y="0" width="480" height="330" fill="#fbf8ee"/><rect x="0" y="14" width="480" height="34" fill="#d9ecfb"/>'
         '<rect x="226" y="0" width="28" height="330" fill="#e2e2e2"/><rect x="0" y="158" width="480" height="26" fill="#e2e2e2"/>'
         '<rect x="222" y="10" width="36" height="42" fill="#fff" stroke="#444" stroke-width="2"/>')
    if new: s += ''.join(_hs(20 + 39 * i, 62 + 32 * j) for i in range(5) for j in range(2))
    else: s += (_box(14, 62, 200, 86, '#eaf5dc', ' stroke-dasharray="7 5"') + ''.join(f'<path d="M{30 + 24 * i} {76 + 50 * j}l5 9l5 -9" fill="none" stroke="#5a8a3a" stroke-width="2.5"/>' for i in range(8) for j in range(2)))
    s += _box(270, 64, 118, 66) if new else _box(270, 64, 74, 44)
    s += ''.join(_hs(404 + 36 * i, 62 + 34 * j) for i in range(2) for j in range(2))
    s += (_box(14, 198, 96, 112, '#ececec') if new else ''.join(_tree(32 + 30 * i, 214 + 34 * j) for i in range(3) for j in range(3))) + _box(124, 198, 90, 62)
    s += _box(270, 198, 196, 104, '#fde7ef', ' rx="14"') if new else _box(270, 198, 196, 104, '#e9e3da') + '<rect x="426" y="206" width="18" height="36" fill="#999" stroke="#444" stroke-width="2"/>'
    t = (T(60, 37, 'River Ash', 15, ' font-style="italic"' + M) + T(264, 37, 'bridge', 14) + T(120, 176, 'Main Street', 14, M) + T(360, 176, 'Main Street', 14, M)
         + T(240, 262, 'Bridge Road', 13, M + ' transform="rotate(-90 240 262)" dy="5"') + _north(456, 12)
         + (T(114, 144, 'new houses', 16, M) if new else T(114, 112, 'farmland', 17, M))
         + (T(329, 103, 'school', 17, M) if new else T(307, 92, 'school', 16, M)) + T(437, 146, 'houses', 15, M)
         + (T(62, 250, 'P', 32, M + ' font-weight="900"') + T(62, 282, 'car park', 15, M) if new else T(62, 324, 'trees', 15, M))
         + T(169, 235, 'library' if new else 'market', 16, M)
         + (T(368, 246, 'shopping', 18, M) + T(368, 268, 'centre', 18, M) if new else T(356, 258, 'factory', 18, M)))
    return _svg(f'Map of the town of Ashby in {year}', 480, 330, s + f'<g fill="#222">{t}</g>')

def port_selby(year):   # Day 65 (bài về nhà): làng Port Selby năm 1990 và 2020
    new = year != 1990
    s = ('<rect x="0" y="0" width="480" height="330" fill="#fbf8ee"/><rect x="0" y="258" width="480" height="72" fill="#d9ecfb"/><rect x="0" y="232" width="480" height="26" fill="#f6e3a8"/>'
         '<rect x="226" y="0" width="28" height="196" fill="#e2e2e2"/><rect x="0" y="194" width="480" height="24" fill="#e2e2e2"/>'
         + f'<rect x="60" y="232" width="16" height="{92 if new else 46}" fill="#b98d5a" stroke="#444" stroke-width="2"/>'
         + '<path d="M446 256v-26h12v26z" fill="#fff" stroke="#444" stroke-width="2"/><path d="M443 230h18l-9 -11z" fill="#e2574c" stroke="#444" stroke-width="2"/>')
    if new: s += _box(14, 30, 128, 96, '#fde7ef', ' rx="12"') + _box(152, 30, 62, 96, '#ececec') + '<path d="M84 238H438" fill="none" stroke="#7a5a3a" stroke-width="3" stroke-dasharray="6 5"/>'
    else: s += (_box(14, 20, 200, 74, '#eaf5dc', ' stroke-dasharray="7 5"') + _box(14, 102, 200, 76, '#eaf5dc', ' stroke-dasharray="7 5"')
                + ''.join(f'<path d="M{30 + 24 * i} {34 + 82 * j}l5 9l5 -9" fill="none" stroke="#5a8a3a" stroke-width="2.5"/>' for i in range(8) for j in range(2)))
    s += ''.join(_hs(270 + 40 * i, 18 + 34 * j) for i in range(5) for j in range(2)) + _box(270, 126, 120, 56)
    t = (T(240, 302, 'sea', 16, ' font-style="italic"' + M) + T(300, 254, 'beach', 13, ' font-style="italic"' + M) + T(120, 211, 'Sea Road', 14, M) + T(350, 211, 'Sea Road', 14, M)
         + T(240, 100, 'Hill Road', 13, M + ' transform="rotate(-90 240 100)" dy="5"') + _north(24, 280)
         + T(86, 290, 'pier', 15) + T(472, 274, 'lighthouse', 13, ' text-anchor="end"') + T(366, 112, 'cottages', 15, M)
         + T(330, 160, 'restaurants' if new else 'fish market', 16, M)
         + (T(78, 84, 'hotel', 18, M) + T(183, 76, 'P', 28, M + ' font-weight="900"') + T(183, 100, 'car park', 12, M) + T(150, 229, 'footpath', 13) if new else T(114, 64, 'fields', 17, M) + T(114, 146, 'fields', 17, M)))
    return _svg(f'Map of the village of Port Selby in {year}', 480, 330, s + f'<g fill="#222">{t}</g>')

# ---- Khóa 5.5–6.0 ----
_blue = '#d9ecfb'
def brook_hill(year):   # Day 28 (trên lớp): mỏ đá Brook Hill năm 1995 và 2025
    new = year != 1995
    s = ('<rect x="0" y="0" width="480" height="340" fill="#fbf8ee"/><rect x="0" y="206" width="480" height="24" fill="#e2e2e2"/><rect x="0" y="242" width="480" height="32" fill="#d9ecfb"/>'
         + ''.join(_hs(300 + 40 * i, 288) for i in range(4)))
    if new:
        s += ('<ellipse cx="122" cy="96" rx="92" ry="60" fill="#d9ecfb" stroke="#444" stroke-width="2.5"/><ellipse cx="122" cy="96" rx="110" ry="80" fill="none" stroke="#7a5a3a" stroke-width="3" stroke-dasharray="6 5"/>'
              + _box(290, 34, 172, 60, '#fde7ef', ' rx="10"') + _box(290, 124, 78, 70, '#ececec') + ''.join(_tree(394 + 28 * i, 134 + 32 * j) for i in range(3) for j in range(2))
              + '<rect x="222" y="236" width="18" height="44" fill="#fff" stroke="#444" stroke-width="2"/>')
    else:
        s += (_box(18, 22, 214, 168, '#ddd') + ''.join(f'<path d="M{34 + 14 * i} {38 + 16 * i}h{182 - 28 * i}" stroke="#999" stroke-width="2.5"/>' for i in range(3))
              + _box(290, 34, 172, 60, '#e9e3da') + '<rect x="424" y="14" width="16" height="22" fill="#999" stroke="#444" stroke-width="2"/>' + _box(290, 124, 172, 70, '#efe4cf', ' stroke-dasharray="7 5"'))
    t = (T(70, 263, 'river', 15, ' font-style="italic"' + M) + T(120, 223, 'Quarry Road', 14, M) + T(270, 308, 'houses', 15, M) + _north(24, 290)
         + (T(122, 101, 'lake', 18, M) + T(122, 197, 'footpath', 13, M) + T(376, 69, 'visitor centre', 17, M) + T(329, 160, 'P', 28, M + ' font-weight="900"') + T(329, 184, 'car park', 13, M) + T(422, 121, 'trees', 14, M) + T(214, 296, 'footbridge', 13, M)
            if new else T(125, 126, 'quarry', 20, M) + T(376, 69, 'cement factory', 17, M) + T(376, 164, 'waste ground', 16, M)))
    return _svg(f'Map of Brook Hill in {year}', 480, 340, s + f'<g fill="#222">{t}</g>')

def marlow(year):   # Day 28 (về nhà): đảo Marlow năm 2000 và 2025
    new = year != 2000
    s = ('<rect x="0" y="0" width="480" height="340" fill="#d9ecfb"/><path d="M60 170C50 70 150 24 250 28C370 30 446 90 436 176C430 262 340 306 236 304C130 304 68 262 60 170z" fill="#fbf8ee" stroke="#444" stroke-width="2.5"/>'
         '<path d="M84 238C124 292 190 304 236 304C270 304 306 300 336 288L322 262C270 280 170 276 112 220z" fill="#f6e3a8" stroke="#444" stroke-width="1.5"/>'
         + ''.join(_hs(112 + 38 * i, 142 + 34 * j) for i in range(3) for j in range(2)))
    if new:
        s += ('<path d="M232 170H398" stroke="#ccc" stroke-width="20"/>' + _box(262, 56, 92, 66, '#fde7ef', ' rx="10"') + ''.join(_tree(166 + 28 * i, 66 + 32 * j) for i in range(3) for j in range(2))
              + ''.join(f'<path d="M{262 + 34 * i} {236}l8 -24h20l-8 24z" fill="#cfe0ff" stroke="#444" stroke-width="2"/>' for i in range(3)) + _box(396, 142, 76, 56, '#ececec'))
    else:
        s += ('<path d="M232 170H424" stroke="#7a5a3a" stroke-width="3" stroke-dasharray="6 5"/>' + ''.join(_tree(166 + 30 * i, 66 + 32 * j) for i in range(7) for j in range(2))
              + _box(424, 160, 40, 20, '#b98d5a'))
    t = (T(440, 322, 'sea', 16, ' font-style="italic"' + M) + T(222, 296, 'beach', 14, ' font-style="italic"' + M) + T(168, 228, 'village', 15, M) + _north(24, 14)
         + (T(308, 95, 'hotel', 18, M) + T(194, 128, 'forest', 14, M) + T(312, 175, 'road', 14, M) + T(310, 254, 'solar panels', 13, M) + T(434, 166, 'ferry', 14, M) + T(434, 184, 'port', 14, M)
            if new else T(256, 128, 'forest', 16, M) + T(326, 162, 'footpath', 13, M) + T(462, 200, 'pier', 14, M)))
    return _svg(f'Map of Marlow Island in {year}', 480, 340, s + f'<g fill="#222">{t}</g>')

def reserve():   # Day 31 (Listening): bản đồ khu bảo tồn, đứng ở cổng (dưới), nhìn lên hồ
    rooms = (_box(24, 356, 96, 54) + _box(354, 356, 102, 54) + _box(24, 246, 90, 58) + _box(366, 246, 90, 58) + _box(24, 146, 82, 56) + _box(374, 146, 82, 56) + _box(196, 14, 88, 48) + _box(196, 178, 88, 48))
    return _svg('Map of the nature reserve with places A to H', 480, 470,
        '<rect x="0" y="0" width="480" height="470" fill="#eef7e4"/><path d="M240 440V240M240 330H114M240 330H366M114 274H60M240 330V250" fill="none" stroke="#e8d9b0" stroke-width="16"/>'
        '<ellipse cx="240" cy="122" rx="118" ry="50" fill="#d9ecfb" stroke="#444" stroke-width="2.5"/><path d="M122 122C96 60 150 34 196 34M358 122C388 60 330 34 284 34M122 122C116 180 160 200 196 202M358 122C366 180 320 200 284 202" fill="none" stroke="#7a5a3a" stroke-width="3" stroke-dasharray="6 5"/>'
        + rooms + ''.join(_tree(146 + 26 * i, 366 + 30 * j) for i in range(2) for j in range(2)) + ''.join(_tree(296 + 26 * i, 366 + 30 * j) for i in range(2) for j in range(2))
        + '<g fill="#222">' + T(240, 128, 'lake', 18, M) + T(240, 462, '★ You are here (main gate)', 16, M) + T(405, 389, 'car park', 16, M) + T(180, 326, 'path', 13, M) + T(300, 326, 'path', 13, M)
        + T(72, 393, 'A', 26, M) + T(69, 284, 'B', 26, M) + T(411, 284, 'C', 26, M) + T(65, 183, 'D', 26, M) + T(240, 211, 'E', 26, M) + T(415, 183, 'F', 26, M) + T(240, 47, 'G', 26, M) + '</g>')

def wind_tower(a, b, c, d):   # Day 32 (Reading): tháp đón gió, bốn nhãn cần điền
    arrow = lambda p, col: f'<path d="{p}" fill="none" stroke="{col}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#wt)"/>'
    return _svg('Diagram of a house with a wind tower', 480, 380,
        '<defs><marker id="wt" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L10 5L0 10z" fill="#444"/></marker></defs>'
        '<rect x="0" y="250" width="480" height="130" fill="#efe0c2"/>'
        + _box(70, 40, 66, 210, '#fbf3dc') + '<path d="M70 58h66M70 72h66M70 86h66" stroke="#444" stroke-width="2"/>' + _box(136, 136, 216, 114, '#fff') + _box(70, 250, 282, 74, '#fff')
        + '<path d="M212 136C214 104 274 104 276 136z" fill="#fbf3dc" stroke="#444" stroke-width="2.5"/><rect x="236" y="104" width="16" height="12" fill="#fff" stroke="#444" stroke-width="2"/>'
        + '<rect x="110" y="300" width="160" height="20" fill="#9ecbf0" stroke="#444" stroke-width="2"/>'
        + '<rect x="138" y="244" width="60" height="12" fill="#fff"/><rect x="72" y="242" width="62" height="14" fill="#fff"/>'
        + arrow('M8 72H60', '#3f8fd8') + arrow('M102 100V270', '#3f8fd8') + arrow('M130 284C168 288 172 262 172 214', '#3f8fd8') + arrow('M244 200V88', '#e2574c')
        + '<g fill="#222">' + T(8, 58, 'wind', 15, ' font-style="italic"') + NB(156, 48, a) + T(176, 54, '…………: faces the wind', 15) + T(262, 90, 'hot air goes out', 14, ' font-style="italic"')
        + T(290, 184, 'living', 15, M) + T(290, 202, 'room', 15, M) + NB(372, 196, b) + T(392, 192, '…………', 15) + T(364, 226, 'walls: 60 cm thick', 13)
        + NB(372, 280, c) + T(392, 278, '…………', 15) + T(364, 308, 'under the house', 14) + NB(290, 309, d) + T(308, 314, '………', 15) + T(290, 346, 'cools the air', 14) + '</g>')

def farm_day():   # Day 35 (Mock test 9, Listening Part 2): nông trại ngày mở cửa, đứng ở cổng phía dưới
    s = ('<rect x="0" y="0" width="480" height="450" fill="#f6f3e4"/><path d="M240 420V60M60 236H420" fill="none" stroke="#e2d5ae" stroke-width="22"/>'
         + _box(206, 14, 68, 60) + _box(20, 40, 110, 64) + _box(350, 40, 110, 64) + _box(20, 130, 110, 72) + _box(350, 130, 110, 72, '#eaf5dc', ' stroke-dasharray="7 5"')
         + _box(20, 262, 110, 64) + _box(350, 262, 110, 64) + _box(20, 346, 110, 60) + _box(350, 346, 110, 60)
         + '<circle cx="240" cy="236" r="30" fill="#d9ecfb" stroke="#444" stroke-width="2.5"/>')
    t = (T(240, 241, 'pond', 15, M) + T(405, 172, 'field', 16, M) + T(75, 170, 'farmhouse', 16, M) + T(240, 442, '★ You are here (gate)', 16, M)
         + ''.join(T(x, y, c, 26, M) for x, y, c in [(75, 385, 'A'), (405, 385, 'B'), (75, 303, 'C'), (405, 303, 'D'), (75, 81, 'E'), (240, 53, 'F'), (405, 81, 'G')]))
    return _svg('Map of the farm with places A to G', 480, 450, s + f'<g fill="#222">{t}</g>')

def school_yard(year):   # Day 36 (Mock test 9, Task 1): sân trường Fairfield năm 2010 và 2025
    new = year != 2010
    s = ('<rect x="0" y="0" width="480" height="340" fill="#fbf8ee"/><rect x="0" y="300" width="480" height="28" fill="#e2e2e2"/>' + _box(150, 24, 180, 86) + ''.join(_tree(24, 40 + 40 * i) for i in range(6)))
    if new:
        s += (_box(48, 24, 84, 86, '#fde7ef', ' rx="8"') + _box(48, 136, 150, 74, '#eaf5dc', ' stroke-dasharray="7 5"') + '<ellipse cx="124" cy="256" rx="52" ry="26" fill="#d9ecfb" stroke="#444" stroke-width="2.5"/>'
              + _box(226, 136, 236, 140, '#dff3df') + ''.join(f'<path d="M{364 + 34 * i} 100l8 -30h22l-8 30z" fill="#cfe0ff" stroke="#444" stroke-width="2"/>' for i in range(3)))
    else:
        s += _box(48, 136, 150, 140, '#ddd') + _box(226, 136, 236, 140, '#dff3df') + _box(350, 24, 112, 86, '#ececec')
    t = (T(240, 73, 'school', 19, M) + T(240, 319, 'School Road', 14, M) + _north(24, 262)
         + (T(90, 72, 'library', 16, M) + T(123, 178, 'vegetable garden', 15, M) + T(124, 261, 'pond', 15, M) + T(344, 212, 'sports field', 18, M) + T(414, 122, 'solar panels', 13, M)
            if new else T(123, 212, 'playground', 18, M) + T(344, 212, 'sports field', 18, M) + T(404, 66, 'P', 28, M + ' font-weight="900"') + T(404, 92, 'car park', 13, M)))
    return _svg(f'Map of Fairfield School in {year}', 480, 340, s + f'<g fill="#222">{t}</g>')

def kelby(year):   # Day 28 (bài về nhà, xây câu): nông trại Kelby năm 2000 và 2025
    new = year != 2000
    s = ('<rect x="0" y="0" width="480" height="340" fill="#fbf8ee"/><rect x="0" y="240" width="480" height="24" fill="#e2e2e2"/><path d="M0 296C120 276 240 316 480 290" fill="none" stroke="#9ecbf0" stroke-width="16"/>'
         + _box(24, 148, 104, 72))
    if new:
        s += (_box(24, 24, 260, 100, '#eaf5dc') + ''.join(f'<path d="M{42 + 46 * i} {74 + 40 * j}l8 -26h26l-8 26z" fill="#cfe0ff" stroke="#444" stroke-width="2"/>' for i in range(5) for j in range(2))
              + _box(160, 148, 124, 72, '#fde7ef', ' rx="8"') + _box(316, 148, 140, 72, '#ececec') + ''.join(_tree(336 + 30 * i, 44 + 34 * j) for i in range(4) for j in range(2)))
    else:
        s += (_box(24, 24, 260, 100, '#eaf5dc', ' stroke-dasharray="7 5"') + ''.join(f'<path d="M{40 + 26 * i} {42 + 54 * j}l5 9l5 -9" fill="none" stroke="#5a8a3a" stroke-width="2.5"/>' for i in range(9) for j in range(2))
              + _box(160, 148, 124, 72, '#e9e3da') + _box(316, 148, 140, 72, '#eaf5dc', ' stroke-dasharray="7 5"') + ''.join(_tree(336 + 30 * i, 44 + 34 * j) for i in range(4) for j in range(2)))
    t = (T(76, 190, 'farmhouse', 16, M) + T(240, 257, 'Kelby Lane', 14, M) + T(70, 322, 'stream', 15, ' font-style="italic"' + M) + T(388, 116, 'wood', 15, M) + _north(456, 14)
         + (T(154, 141, 'solar panels', 14, M) + T(222, 190, 'farm shop', 17, M) + T(386, 184, 'P', 28, M + ' font-weight="900"') + T(386, 208, 'car park', 13, M)
            if new else T(154, 80, 'wheat field', 18, M) + T(222, 190, 'old barn', 17, M) + T(386, 190, 'vegetable field', 16, M)))
    return _svg(f'Map of Kelby Farm in {year}', 480, 340, s + f'<g fill="#222">{t}</g>')

def tanner(year):   # Day 28 (bài về nhà, xây đoạn): quảng trường Tanner’s Square năm 2000 và 2025
    new = year != 2000
    s = ('<rect x="0" y="0" width="480" height="340" fill="#fbf8ee"/>' + f'<rect x="0" y="100" width="480" height="28" fill="{"#dff3df" if new else "#e2e2e2"}"/>'
         + _box(20, 18, 130, 66) + _box(330, 18, 130, 66, '#fde7ef' if new else '#e9e3da') + _box(190, 18, 100, 66) + _box(110, 150, 260, 130, '#eaf5dc' if new else '#ececec', ' rx="12"' if new else ''))
    if new: s += ''.join(_tree(136 + 32 * i, 172 + 84 * j) for i in range(7) for j in range(2)) + '<circle cx="240" cy="212" r="24" fill="#d9ecfb" stroke="#444" stroke-width="2.5"/>'
    t = (T(85, 57, 'library' if new else 'bank', 18, M) + T(240, 57, 'theatre', 18, M) + T(395, 57, 'bicycle shop' if new else 'petrol station', 17, M) + T(240, 119, 'cycle path' if new else 'Market Road', 14, M)
         + _north(24, 284) + (T(302, 217, 'fountain', 14, M) + T(240, 304, 'small park', 15, M) if new else T(240, 210, 'P', 34, M + ' font-weight="900"') + T(240, 242, 'car park', 16, M)))
    return _svg(f'Map of Tanner’s Square in {year}', 480, 340, s + f'<g fill="#222">{t}</g>')

def camp(year):   # Day 36 (bài về nhà, xây câu): khu cắm trại Pine Lake năm 2010 và 2025
    new = year != 2010
    tent = lambda x, y: f'<path d="M{x} {y + 26}l17 -26l17 26z" fill="#ffe3a8" stroke="#444" stroke-width="2"/>'
    s = ('<rect x="0" y="0" width="480" height="340" fill="#fbf8ee"/><ellipse cx="92" cy="150" rx="78" ry="116" fill="#d9ecfb" stroke="#444" stroke-width="2.5"/>'
         + ('<path d="M196 300H480" stroke="#ccc" stroke-width="22"/>' if new else '<path d="M196 300H480" stroke="#7a5a3a" stroke-width="3" stroke-dasharray="6 5"/>')
         + _box(206, 200, 104, 66))
    if new: s += ''.join(_hs(216 + 50 * i, 40 + 54 * j) for i in range(3) for j in range(2)) + _box(376, 24, 92, 140, '#fde7ef', ' rx="10"') + _box(336, 200, 132, 66, '#ececec') + _box(150, 128, 40, 34, '#b98d5a')
    else: s += ''.join(tent(212 + 50 * i, 36 + 54 * j) for i in range(3) for j in range(2)) + ''.join(_tree(392 + 30 * i, 44 + 38 * j) for i in range(3) for j in range(3)) + _box(336, 200, 132, 66, '#eaf5dc', ' stroke-dasharray="7 5"')
    t = (T(88, 156, 'lake', 18, ' font-style="italic"' + M) + T(258, 238, 'kitchen', 17, M) + _north(24, 288) + T(338, 305 if new else 290, 'road' if new else 'footpath', 14, M)
         + T(284, 164, 'wooden houses' if new else 'tents', 15, M)
         + (T(422, 98, 'playground', 15, M) + T(402, 236, 'P', 28, M + ' font-weight="900"') + T(402, 258, 'car park', 13, M) + T(214, 183, 'boat house', 13, M) if new else T(424, 176, 'pine trees', 15, M) + T(402, 238, 'field', 17, M)))
    return _svg(f'Map of Pine Lake campsite in {year}', 480, 340, s + f'<g fill="#222">{t}</g>')

# ---- Khóa 6.0–6.5 ----
def _floor(label, rooms, doors=(), extra='', h=340):
    """Mặt bằng một tầng: rooms = (x, y, rộng, cao, chữ [mỗi dòng cách nhau bằng /], màu); doors = (x, y, rộng, cao) che tường làm cửa."""
    s = '<rect x="0" y="0" width="480" height="%d" fill="#fbf8ee"/>' % h
    for x, y, w, hh, t, *f in rooms: s += _box(x, y, w, hh, *(f or ['#fff']))
    s += ''.join(f'<rect x="{x}" y="{y}" width="{w}" height="{hh}" fill="#fff"/>' for x, y, w, hh in doors)
    t = ''
    for x, y, w, hh, tx, *f in rooms:
        ls = tx.split('/') if tx else []
        for i, l in enumerate(ls): t += T(x + w / 2, y + hh / 2 + 6 + 20 * (i - (len(ls) - 1) / 2), l, 26 if len(l) == 1 else 16, M)
    return _svg(label, 480, h, s + f'<g fill="#222">{t}{extra}</g>')
_stairs = lambda x, y, n=5: ''.join(f'<path d="M{x + 9 * i} {y}v34" stroke="#444" stroke-width="2"/>' for i in range(n)) + f'<path d="M{x} {y}h{9 * (n - 1)}M{x} {y + 34}h{9 * (n - 1)}" stroke="#444" stroke-width="2"/>'

def norbury(year):   # Day 33 (trên lớp): tầng trệt bảo tàng Norbury năm 2005 và 2025
    new = year != 2005
    ent = T(240, 334, '▲ main entrance', 14, M)
    if new:
        return _floor(f'Plan of the ground floor of Norbury Museum in {year}',
            [(14, 14, 112, 128, 'children’s/workshop', '#fde7ef'), (126, 14, 114, 128, 'sculpture/gallery'), (240, 14, 114, 128, 'modern/art'), (354, 14, 112, 128, 'café', '#fdf0d0'),
             (14, 142, 112, 172, 'shop', '#e7f0ff'), (126, 142, 228, 172, ''), (354, 142, 112, 172, 'cloakroom')],
            [(60, 138, 30, 8), (166, 138, 30, 8), (284, 138, 30, 8), (122, 220, 8, 30), (350, 220, 8, 30), (394, 138, 30, 8), (210, 310, 60, 8)],
            T(240, 262, 'entrance hall', 16, M) + _stairs(146, 160) + T(164, 212, 'stairs', 13, M) + _box(296, 158, 40, 40, '#ddd') + T(316, 183, 'lift', 14, M) + ent)
    return _floor(f'Plan of the ground floor of Norbury Museum in {year}',
        [(14, 14, 112, 128, 'storeroom', '#e9e3da'), (126, 14, 228, 128, 'main gallery'), (354, 14, 112, 128, 'director’s/office', '#e9e3da'),
         (14, 142, 112, 172, 'ticket/office'), (126, 142, 228, 172, ''), (354, 142, 112, 172, 'cloakroom')],
        [(60, 138, 30, 8), (225, 138, 30, 8), (122, 220, 8, 30), (350, 220, 8, 30), (394, 138, 30, 8), (210, 310, 60, 8)],
        T(240, 262, 'entrance hall', 16, M) + _stairs(146, 160) + T(164, 212, 'stairs', 13, M) + ent)

def ashton(year):   # Day 33 (về nhà): thư viện Ashton năm 2000 và 2025
    new = year != 2000
    ent = T(240, 334, '▲ entrance', 14, M)
    if new:
        return _floor(f'Plan of Ashton Library in {year}',
            [(14, 14, 226, 130, 'books'), (240, 14, 57, 65, 'study'), (297, 14, 57, 65, 'study'), (240, 79, 57, 65, 'study'), (297, 79, 57, 65, 'study'), (354, 14, 112, 130, 'computers', '#e7f0ff'),
             (14, 144, 150, 170, 'children’s/library', '#fde7ef'), (164, 144, 152, 170, ''), (316, 144, 150, 170, 'café', '#fdf0d0')],
            [(180, 140, 30, 8), (160, 214, 8, 30), (312, 214, 8, 30), (210, 310, 60, 8)], T(240, 210, 'machines for', 14, M) + T(240, 228, 'borrowing', 14, M) + ent)
    return _floor(f'Plan of Ashton Library in {year}',
        [(14, 14, 226, 130, 'books'), (240, 14, 114, 130, 'reading/room'), (354, 14, 112, 130, 'newspapers'), (14, 144, 150, 90, 'children’s/corner', '#fde7ef'), (14, 234, 150, 80, 'staff room', '#e9e3da'),
         (164, 144, 152, 170, ''), (316, 144, 150, 170, 'lecture/room')],
        [(180, 140, 30, 8), (160, 176, 8, 30), (160, 260, 8, 30), (312, 214, 8, 30), (210, 310, 60, 8), (280, 140, 30, 8)], _box(196, 186, 88, 34, '#ddd') + T(240, 208, 'front desk', 14, M) + ent)

def regal(year):   # Day 36 (Mock test 12, Task 1): rạp phim Regal năm 1995 và 2025
    new = year != 1995
    ent = T(240, 334, '▲ entrance', 14, M)
    if new:
        return _floor(f'Plan of the Regal Cinema in {year}',
            [(14, 14, 226, 158, 'Screen 1/(180 seats)'), (240, 14, 226, 79, 'Screen 2 (90 seats)'), (240, 93, 226, 79, 'Screen 3 (60 seats)'), (14, 172, 120, 142, 'restaurant', '#fdf0d0'), (134, 172, 212, 142, ''), (346, 172, 120, 71, 'games room', '#fde7ef'), (346, 243, 120, 71, 'toilets', '#e9e3da')],
            [(180, 168, 30, 8), (270, 168, 30, 8), (130, 230, 8, 30), (342, 200, 8, 24), (342, 270, 8, 24), (210, 310, 60, 8)], T(240, 234, 'ticket machines', 15, M) + T(240, 280, 'entrance hall', 15, M) + ent)
    return _floor(f'Plan of the Regal Cinema in {year}',
        [(14, 14, 452, 158, 'one large hall/(650 seats)'), (14, 172, 120, 142, 'sweet shop', '#fdf0d0'), (134, 172, 212, 142, ''), (346, 172, 120, 71, 'smoking room', '#e9e3da'), (346, 243, 120, 71, 'toilets', '#e9e3da')],
        [(225, 168, 30, 8), (130, 230, 8, 30), (342, 200, 8, 24), (342, 270, 8, 24), (210, 310, 60, 8)], _box(186, 210, 108, 34, '#ddd') + T(240, 232, 'ticket desk', 15, M) + T(240, 280, 'entrance hall', 15, M) + ent)

def fenby(year):   # Day 33 (bài về nhà, xây câu): tầng trệt trường Fenby năm 1990 và 2025
    new = year != 1990
    ent = T(240, 334, '▲ main door', 14, M)
    if new:
        return _floor(f'Plan of the ground floor of Fenby School in {year}',
            [(14, 14, 113, 130, 'classroom 1'), (127, 14, 113, 130, 'classroom 2'), (240, 14, 226, 130, 'sports hall', '#e7f0ff'),
             (14, 144, 120, 170, 'computer/room', '#fde7ef'), (134, 144, 212, 170, 'entrance hall'), (346, 144, 120, 170, 'canteen', '#fdf0d0')],
            [(150, 140, 30, 8), (123, 64, 8, 30), (270, 140, 30, 8), (130, 214, 8, 30), (342, 214, 8, 30), (210, 310, 60, 8)], ent)
    return _floor(f'Plan of the ground floor of Fenby School in {year}',
        [(14, 14, 226, 130, 'large classroom'), (240, 14, 226, 130, 'sports hall', '#e7f0ff'),
         (14, 144, 120, 170, 'library', '#fde7ef'), (134, 144, 212, 170, 'entrance hall'), (346, 144, 120, 85, 'head’s office', '#e9e3da'), (346, 229, 120, 85, 'staff room', '#e9e3da')],
        [(150, 140, 30, 8), (270, 140, 30, 8), (130, 214, 8, 30), (342, 170, 8, 30), (342, 256, 8, 30), (210, 310, 60, 8)], ent)

def harbour(year):   # Day 33 (bài về nhà, xây đoạn): tầng trệt khách sạn Harbour năm 2000 và 2025
    new = year != 2000
    ent = T(240, 334, '▲ entrance', 14, M)
    if new:
        return _floor(f'Plan of the ground floor of the Harbour Hotel in {year}',
            [(14, 14, 300, 130, 'restaurant', '#fdf0d0'), (314, 14, 152, 130, 'kitchen', '#e9e3da'),
             (14, 144, 130, 170, 'gym', '#e7f0ff'), (144, 144, 192, 170, ''), (336, 144, 130, 85, 'café', '#fde7ef'), (336, 229, 130, 85, 'bicycle/room', '#e9e3da')],
            [(200, 140, 30, 8), (310, 64, 8, 30), (140, 214, 8, 30), (332, 170, 8, 30), (332, 256, 8, 30), (210, 310, 60, 8)],
            _box(196, 196, 88, 34, '#ddd') + T(240, 218, 'reception', 14, M) + T(240, 274, 'lobby', 16, M) + ent)
    return _floor(f'Plan of the ground floor of the Harbour Hotel in {year}',
        [(14, 14, 150, 130, 'bar', '#fde7ef'), (164, 14, 150, 130, 'restaurant', '#fdf0d0'), (314, 14, 152, 130, 'kitchen', '#e9e3da'),
         (14, 144, 130, 170, 'smoking/room', '#e9e3da'), (144, 144, 192, 170, ''), (336, 144, 130, 170, 'garage')],
        [(176, 140, 30, 8), (160, 64, 8, 30), (310, 64, 8, 30), (140, 214, 8, 30), (210, 310, 60, 8)],
        _box(196, 196, 88, 34, '#ddd') + T(240, 218, 'reception', 14, M) + T(240, 274, 'lobby', 16, M) + ent)

def toy_museum():   # Day 31 (Listening): sơ đồ bảo tàng đồ chơi, đứng ở quầy vé phía dưới nhìn lên
    return _floor('Plan of the toy museum with rooms A to H',
        [(14, 14, 110, 96, 'A'), (124, 14, 116, 96, 'B'), (240, 14, 116, 96, 'C'), (356, 14, 110, 96, 'D'), (14, 170, 110, 92, 'E'), (356, 170, 110, 92, 'F'), (14, 322, 110, 92, 'G'), (356, 322, 110, 92, 'H'),
         (172, 210, 136, 72, 'courtyard', '#eaf5dc'), (172, 356, 136, 58, 'ticket desk', '#ddd')],
        [(54, 106, 30, 8), (166, 106, 30, 8), (282, 106, 30, 8), (396, 106, 30, 8), (120, 200, 8, 30), (352, 200, 8, 30), (120, 352, 8, 30), (352, 352, 8, 30)],
        T(240, 148, 'long corridor', 15, M) + T(240, 442, '★ You are here', 16, M), 456)

def otis(a, b, c, d):   # Day 32 (Reading): thang máy có phanh an toàn, bốn nhãn cần điền
    teeth = lambda x, s: ''.join(f'<path d="M{x} {26 + 20 * i}l{s * 14} 10l{-s * 14} 10z" fill="#999" stroke="#444" stroke-width="1.5"/>' for i in range(15))
    return _svg('Diagram of a lift with a safety brake', 480, 350,
        _box(96, 20, 16, 312, '#ccc') + _box(330, 20, 16, 312, '#ccc') + teeth(112, 1) + teeth(330, -1)
        + '<path d="M221 0V96" stroke="#444" stroke-width="5"/>'
        + '<path d="M136 138Q221 66 306 138" fill="none" stroke="#e2574c" stroke-width="7" stroke-linecap="round"/><path d="M136 138l-14 12M306 138l14 12" stroke="#444" stroke-width="7" stroke-linecap="round"/>'
        + '<path d="M142 150V262M300 150V262" stroke="#7a5a3a" stroke-width="7"/><path d="M138 150H304" stroke="#7a5a3a" stroke-width="7"/>'
        + _box(134, 262, 174, 16, '#b98d5a') + _box(166, 208, 52, 54, '#f1dcb6') + _box(226, 224, 46, 38, '#f1dcb6')
        + '<g fill="#222">' + NB(244, 24, a) + T(262, 30, '………', 15) + NB(196, 124, b) + T(214, 130, '…………', 15) + NB(364, 60, c) + T(384, 58, '…………', 15) + T(354, 90, 'on both sides', 14) + T(8, 144, 'hook', 15) + '<path d="M44 140H112" stroke="#222" stroke-width="1.5"/>'
        + NB(190, 302, d) + T(210, 308, '…………', 15) + T(168, 334, 'made of wood', 14) + '</g>')

# ---- Khóa 6.5–7.0: ba bản đồ của cùng một nơi (trước đây, hôm nay, kế hoạch) ----
_LB = lambda x, y, s, z=15, e='': ''.join(T(x, y + (z + 2) * i, p, z, M + e) for i, p in enumerate(s.split('/')))
def _B(x, y, w, h, s, fill='#fff', z=16, e=''):
    n = s.count('/'); return _box(x, y, w, h, fill, e), _LB(x + w / 2, y + h / 2 + 5 - n * (z + 2) / 2, s, z)
_F = lambda x, y, w, h, s, z=16: _B(x, y, w, h, s, '#eaf5dc', z, ' stroke-dasharray="7 5"')
def _P(x, y, w, h): return _box(x, y, w, h, '#ececec'), T(x + w / 2, y + h / 2 + 4, 'P', 28, M + ' font-weight="900"') + T(x + w / 2, y + h / 2 + 22, 'car park', 14, M)
def _TR(x, y, nx, ny, s='', dx=30, dy=32): return ''.join(_tree(x + dx * i, y + dy * j) for i in range(nx) for j in range(ny)), (_LB(x + dx * (nx - 1) / 2, y + dy * ny + 6, s, 14) if s else '')
def _H(x, y, nx, ny, s='houses'): return ''.join(_hs(x + 38 * i, y + 34 * j) for i in range(nx) for j in range(ny)), (_LB(x + 19 * nx - 4, y + 34 * ny + 10, s, 14) if s else '')
def _S(x, y, w, h, s, fill='#e2e2e2', z=14, v=False, lx=None):   # đường, sông: dải màu có tên
    cx, cy = (x + w / 2 if lx is None else lx), y + h / 2
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}"/>', (T(x + w / 2, cy, s, z, M + f' transform="rotate(-90 {x + w / 2} {cy})" dy="5"') if v else T(cx, cy + 5, s, z, M + (' font-style="italic"' if fill == '#d9ecfb' else '')))
_BR = lambda x, y, h=44, w=18: (f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#fff" stroke="#444" stroke-width="2"/>', '')
_D = lambda d, s='', x=0, y=0, c='#7a5a3a': (f'<path d="{d}" fill="none" stroke="{c}" stroke-width="3.5" stroke-dasharray="7 5"/>', _LB(x, y, s, 13) if s else '')
_RL = lambda y: (f'<path d="M0 {y}H480" stroke="#444" stroke-width="9"/><path d="M0 {y}H480" stroke="#fff" stroke-width="5" stroke-dasharray="12 10"/>', '')
_N = lambda x, y: ('', _north(x, y))
def _map(s, *el, h=320): return _svg(s, 480, h, f'<rect x="0" y="0" width="480" height="{h}" fill="#fbf8ee"/>' + ''.join(a for a, _ in el) + '<g fill="#222">' + ''.join(b for _, b in el) + '</g>')
_W = '#d9ecfb'; _PK = '#fde7ef'; _GR = '#dff3df'

def milbury(y):   # Day 25–28 (trên lớp): trung tâm Milbury năm 1970, hôm nay, kế hoạch 2040
    c = [_N(456, 276), _B(18, 210, 116, 86, 'school'), _H(346, 24, 3, 2)]
    if y == 1970: m = [_S(0, 138, 480, 38, 'River Mil', _W, 15, lx=90), _BR(300, 134, 46), ('', T(330, 196, 'footbridge', 13, '')), _B(18, 22, 116, 86, 'old mill', '#e9e3da'), _B(160, 22, 156, 86, 'market square', '#f6eed6'), _H(166, 214, 4, 2), _F(346, 210, 96, 64, 'football/field', 14)]
    elif y == 2025: m = [_S(0, 128, 480, 56, 'four-lane road', z=16, lx=240), ('<path d="M0 142H480M0 170H480" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/>', ''), _B(18, 22, 116, 86, 'museum', _PK), _P(160, 22, 156, 86), _B(160, 210, 160, 86, 'shopping centre', _PK), _B(346, 210, 96, 64, 'bus/station', '#fff', 14)]
    else: m = [_S(0, 144, 480, 34, 'River Mil', _W, 15, lx=74), _BR(196, 140, 42), _BR(390, 140, 42), _D('M0 132H480', 'footpath and cycle path', 250, 124, '#3c7a3c'), _B(18, 22, 116, 82, 'museum', _PK), (_box(160, 22, 156, 82, _GR, ' rx="12"'), ''), _TR(178, 44, 5, 1), ("", _LB(238, 88, "park", 17)), _B(160, 210, 160, 86, 'shopping centre', _PK), _B(346, 210, 96, 64, 'tram/station', '#cfe0ff', 14), _TR(230, 190, 5, 1)]
    return _map(f'Map of Milbury town centre, {y}', *c, *m)

def larkby(y):   # Day 25–28 (về nhà): khu ga Larkby năm 1985, hôm nay, kế hoạch 2040
    c = [_RL(96), _H(266, 210, 5, 2), _N(456, 12 if y == 1985 else 276)]
    if y == 1985: m = [_F(18, 14, 400, 64, 'fields', 18), _B(190, 110, 100, 42, 'station'), _B(18, 110, 140, 42, 'goods yard', '#e9e3da'), _S(0, 164, 480, 24, 'Station Road'), _B(18, 204, 200, 96, 'factory', '#e9e3da', 18)]
    elif y == 2025: m = [_B(18, 14, 190, 64, 'offices', '#fff', 17), _P(262, 14, 200, 64), _BR(226, 74), _B(190, 116, 100, 38, 'station'), _B(18, 110, 140, 42, 'supermarket', _PK), _S(0, 164, 480, 24, 'Station Road'), _B(18, 204, 200, 96, 'flats', '#fff', 18), ('', T(298, 140, '◂ footbridge', 13))]
    else: m = [_B(18, 14, 190, 64, 'offices', '#fff', 17), _B(262, 14, 92, 64, 'school', _PK), _B(366, 14, 96, 64, 'playground', _GR, 14), _BR(226, 74), _B(190, 116, 200, 38, 'larger station', '#cfe0ff'), _B(18, 110, 140, 42, 'bicycle park', _GR), _S(0, 164, 480, 24, 'Station Road (no cars)', _GR), _B(18, 204, 200, 96, 'flats', '#fff', 18)]
    return _map(f'Map of the area around Larkby station, {y}', *c, *m)

def sandy_bay(y):   # Day 29 (bài thi trên lớp): Sandy Bay năm 1990, hôm nay, kế hoạch 2040
    c = [_S(0, 240, 480, 80, '', _W), _S(0, 216, 480, 24, 'beach', '#f6e3a8', lx=240), ('', T(200, 292, 'sea', 17, M + ' font-style="italic"')), _H(18, 160, 4, 1, 'village'), _N(24, 262)]
    if y == 1990: m = [_TR(30, 28, 7, 3, ''), _F(262, 14, 200, 100, 'farmland', 18), ('', _LB(120, 122, 'forest')), _D('M0 142H480', 'narrow road', 330, 136), _B(360, 222, 96, 44, 'harbour', '#b98d5a', 15)]
    elif y == 2025: m = [_TR(30, 28, 3, 3, ''), ('', _LB(60, 122, 'forest')), _B(126, 14, 116, 100, 'campsite', _GR, 17), _B(262, 14, 200, 100, 'holiday flats', _PK, 18), _S(0, 128, 480, 24, 'main road'), _B(200, 160, 120, 50, 'hotel', _PK, 17), _P(346, 158, 116, 54), _B(336, 222, 126, 62, 'marina', '#cfe0ff', 17)]
    else: m = [_TR(30, 28, 7, 3, ''), ('', _LB(120, 122, 'forest')), _B(262, 14, 200, 100, 'holiday flats', _PK, 18), _S(0, 128, 480, 24, 'tram line and cycle path', _GR), _B(200, 160, 120, 50, 'hotel', _PK, 17), _B(346, 158, 116, 52, 'tram/station', '#cfe0ff', 14), _B(336, 222, 126, 62, 'marina', '#cfe0ff', 17), (''.join(f'<path d="M{70 + 44 * i} 308v-26m0 0l-9 -7m9 7l9 -7m-9 7v-12" fill="none" stroke="#444" stroke-width="2.5" stroke-linecap="round"/>' for i in range(3)), _LB(114, 262, 'wind turbines', 13))]
    return _map(f'Map of Sandy Bay, {y}', *c, *m)

def ridley(y):   # Day 25–28 (bài về nhà, xây câu): làng Ridley năm 1990, hôm nay, kế hoạch 2040
    c = [_H(296, 170, 4, 2), _N(24, 276)]
    if y == 1990: m = [_S(226, 0, 28, 320, 'village street', v=True), (_box(20, 20, 184, 104, _GR, ' rx="12"'), _LB(112, 104, 'village green')), _TR(46, 44, 5, 1), _B(20, 150, 120, 66, 'school'), _B(290, 20, 172, 104, 'farm', '#efe4cf', 18), (f'<ellipse cx="130" cy="272" rx="66" ry="32" fill="{_W}" stroke="#444" stroke-width="2.5"/>', _LB(130, 277, 'pond', 15, ' font-style="italic"'))]
    elif y == 2025: m = [_S(212, 0, 56, 320, 'busy main road', z=16, v=True), _P(20, 20, 176, 104), _B(20, 150, 120, 66, 'school'), _B(290, 20, 172, 104, 'supermarket', _PK, 18), _B(62, 242, 134, 60, 'petrol station', '#e9e3da', 15)]
    else: m = [_S(212, 0, 56, 320, 'street without cars', _GR, 16, True), ('<path d="M474 0V320" stroke="#bbb" stroke-width="12"/>', T(458, 262, 'new road', 13, M + ' transform="rotate(-90 458 262)"')), (_box(20, 20, 176, 104, _GR, ' rx="12"'), _LB(108, 104, 'village green')), _TR(46, 44, 5, 1), _B(20, 150, 176, 66, 'larger school', '#cfe0ff'), _B(290, 20, 166, 104, 'supermarket', _PK, 18), _B(62, 242, 134, 60, 'garden for all', _GR, 15)]
    return _map(f'Map of Ridley, {y}', *c, *m)

def tolland(y):   # Day 25–28 (bài về nhà, xây đoạn): sân bay cũ Tolland năm 1975, hôm nay, kế hoạch 2040
    c = [_N(456, 276)]
    if y == 1975: m = [_B(18, 24, 130, 76, 'hangar', '#e9e3da', 17), _B(172, 24, 150, 76, 'terminal', '#fff', 17), _P(346, 24, 116, 76), _S(0, 118, 480, 22, 'airport road'), _B(18, 176, 430, 46, 'runway', '#cfcfcf', 18), _F(18, 244, 410, 56, 'grass', 16)]
    elif y == 2025: m = [_B(18, 24, 130, 76, 'climbing hall', '#cfe0ff'), _B(172, 24, 150, 76, 'museum', _PK, 17), _B(346, 24, 116, 76, 'vegetable/gardens', _GR, 15), _S(0, 118, 480, 22, 'airport road'), _B(18, 176, 430, 46, 'cycle track', _GR, 18), _TR(40, 256, 13, 1), ('', _LB(222, 306, 'park', 16))]
    else: m = [_B(18, 24, 130, 76, 'climbing hall', '#cfe0ff'), _B(172, 24, 150, 76, 'museum', _PK, 17), _B(346, 24, 116, 76, 'school', '#fff', 17), _S(0, 118, 480, 22, 'tram line', '#cfe0ff'), _B(18, 176, 190, 46, 'cycle track', _GR, 17), _H(234, 168, 6, 2, '500 new homes'), (f'<ellipse cx="96" cy="272" rx="70" ry="30" fill="{_W}" stroke="#444" stroke-width="2.5"/>', _LB(96, 277, 'lake', 15, ' font-style="italic"')), _TR(200, 272, 7, 1)]
    return _map(f'Map of Tolland airport, {y}', *c, *m)

def denby_park(y):   # Day 29 (bài về nhà, xây câu): công viên Denby năm 1985, hôm nay, kế hoạch 2040
    c = [(f'<ellipse cx="104" cy="112" rx="84" ry="74" fill="{_W}" stroke="#444" stroke-width="2.5"/>', _LB(104, 117, 'lake', 17, ' font-style="italic"')), _N(24, 272), _D('M240 320V196', 'entrance', 284, 312), _TR(216, 30, 1, 5)]
    if y == 1985: m = [_B(250, 18, 210, 120, 'small zoo', '#efe4cf', 19), _B(290, 190, 170, 86, 'rose garden', _PK, 17), _B(70, 218, 100, 56, 'café')]
    elif y == 2025: m = [_B(250, 18, 210, 120, 'skate park', '#cfe0ff', 19), _P(290, 190, 170, 86), _B(70, 218, 100, 56, 'café')]
    else: m = [_B(250, 18, 210, 120, 'skate park', '#cfe0ff', 19), _B(290, 190, 170, 86, 'open-air/theatre', _PK, 17), _B(54, 208, 140, 74, 'larger café', '#fff', 17)]
    return _map(f'Map of Denby Park, {y}', *c, *m)

def holmby(y):   # Day 36 (Mock test 15, Task 1): khu nhà tù Holmby năm 1980, hôm nay, kế hoạch 2040
    c = [_S(0, 196, 480, 28, 'Station Road'), _N(24, 282), _H(36, 236, 4, 2)]
    if y == 1980: m = [_B(150, 18, 180, 110, 'prison', '#e9e3da', 20), _B(150, 128, 180, 52, 'prison yard', '#d9d9d9', 16), _F(18, 18, 116, 162, 'prison/farm', 17), _B(346, 18, 116, 162, 'factory', '#cfcfcf', 18), _F(226, 240, 236, 64, 'field', 17)]
    elif y == 2025: m = [_B(150, 18, 180, 110, 'hotel', _PK, 20), _P(150, 128, 180, 52), _TR(40, 40, 3, 4), ('', _LB(76, 180, 'wood')), _B(346, 18, 116, 162, 'empty/land', '#f4efe2', 18), _B(226, 240, 236, 64, 'supermarket', _PK, 18)]
    else: m = [_B(150, 18, 180, 110, 'hotel', _PK, 20), _B(150, 128, 180, 52, 'hotel garden', _GR, 16), _TR(40, 40, 3, 4), ('', _LB(76, 180, 'wood')), _B(346, 18, 116, 74, 'library', '#cfe0ff', 18), (_hs(356, 112) + _hs(392, 112) + _hs(428, 112) + _hs(356, 146) + _hs(392, 146) + _hs(428, 146), ''), _B(226, 240, 236, 64, 'supermarket', _PK, 18)]
    return _map(f'Map of the prison area in Holmby, {y}', *c, *m)

def interchange():   # Day 26 (Listening): bến xe trung tâm, đứng ở cổng chính phía dưới nhìn lên tháp đồng hồ
    rooms = ''.join(_box(*r) for r in ((24, 316, 120, 84), (24, 206, 120, 84), (24, 96, 120, 84), (160, 18, 160, 58), (336, 96, 120, 84), (336, 206, 120, 84), (336, 316, 120, 84), (176, 326, 52, 44)))
    return _svg('Plan of the bus interchange with places A to H', 480, 450,
        '<rect x="10" y="8" width="460" height="404" rx="20" fill="#fbf6e3" stroke="#444" stroke-width="3"/>' + _box(160, 96, 160, 62, '#e2e2e2') + '<path d="M192 96v62M224 96v62M256 96v62M288 96v62" stroke="#444" stroke-width="1.5"/>'
        + f'<circle cx="240" cy="244" r="58" fill="{_GR}" stroke="#444" stroke-width="2"/>' + _box(224, 222, 32, 44) + '<rect x="190" y="402" width="100" height="14" fill="#fbf6e3"/>' + rooms
        + '<g fill="#222">' + T(240, 92, '', 14) + T(240, 133, 'platforms 1–5', 16, M) + T(240, 284, 'clock tower', 13, M) + T(262, 388, 'main entrance', 15, M) + T(240, 438, '★ You are here', 17, M)
        + ''.join(T(x, y, l, 26, M) for l, x, y in (('A', 84, 367), ('B', 84, 257), ('C', 84, 147), ('D', 240, 56), ('E', 396, 147), ('F', 396, 257), ('G', 396, 367), ('H', 202, 357))) + '</g>')

# ---- Khóa 7.0–7.5 ----
def rock_wall():   # Day 2 (Listening): vách đá trong bảo tàng, năm lớp, tám nhãn A–H
    L = lambda y, h, c: f'<rect x="10" y="{y}" width="460" height="{h}" fill="{c}"/>'
    N = lambda x, y, t: f'<rect x="{x - 17}" y="{y - 21}" width="34" height="30" rx="6" fill="#fff" stroke="#444" stroke-width="2"/>' + T(x, y + 3, t, 22, M + ' font-weight="900"')
    fish = '<path d="M150 250q46 -40 120 -8l34 -24v48l-34 -24q-74 32 -120 8z" fill="#fff" stroke="#444" stroke-width="2.5"/><circle cx="172" cy="243" r="4" fill="#444"/><path d="M196 230v34M212 226v42M228 226v42M244 229v36" stroke="#888" stroke-width="2.5"/>'
    ladder = '<path d="M428 20V372M456 20V372" stroke="#7a5a3a" stroke-width="5"/>' + ''.join(f'<path d="M428 {y}H456" stroke="#7a5a3a" stroke-width="4"/>' for y in range(38, 370, 24))
    return _svg('Diagram of a rock wall with five layers and places A to H', 480, 400,
        L(14, 24, '#b9d99a') + L(38, 74, '#f7e7b0') + L(112, 9, '#222') + L(121, 74, '#d9cfc4') + L(195, 105, '#f6f6f2') + L(300, 76, '#b5b0ac')
        + '<rect x="10" y="14" width="460" height="362" fill="none" stroke="#444" stroke-width="2.5"/>' + fish + ladder
        + '<g fill="#222">' + T(200, 32, 'soil', 16, M) + T(222, 80, 'sand', 17, M) + T(222, 110, '', 12) + T(222, 164, 'clay', 17, M) + T(222, 292, 'chalk', 17, M) + T(222, 344, 'dark rock', 17, M)
        + T(300, 138, '▲ ash', 14, M) + T(442, 394, 'ladder', 15, M)
        + N(60, 80, 'A') + N(396, 80, 'B') + N(60, 152, 'C') + N(396, 166, 'D') + N(60, 252, 'E') + N(368, 252, 'F') + N(60, 344, 'G') + N(396, 344, 'H') + '</g>')

def nature_reserve():   # Day 14 (Listening): khu bảo tồn, đứng ở bãi đỗ xe phía dưới nhìn lên hồ
    N = lambda x, y, t: f'<circle cx="{x}" cy="{y}" r="18" fill="#fff" stroke="#444" stroke-width="2"/>' + T(x, y + 8, t, 22, M + ' font-weight="900"')
    tree = lambda x, y: f'<path d="M{x} {y}l-11 22h22z" fill="#8fbf7f" stroke="#4f7f45" stroke-width="1.5"/><path d="M{x} {y+22}v7" stroke="#7a5a3a" stroke-width="3"/>'
    forest = ''.join(tree(x, y) for x, y in ((40, 28), (72, 22), (104, 28), (136, 22), (34, 72), (146, 68), (40, 120), (74, 128), (108, 128), (142, 118)))
    return _svg('Plan of a nature reserve with places A to G', 480, 450,
        '<rect x="0" y="0" width="480" height="450" fill="#eef6e2"/><rect x="14" y="14" width="156" height="150" rx="26" fill="#d5e8c5"/>' + forest
        + '<path d="M0 214q120 -24 240 0t240 0v28q-120 24 -240 0t-240 0z" fill="#d9ecfb"/><ellipse cx="342" cy="100" rx="76" ry="46" fill="#d9ecfb" stroke="#8ab8dc" stroke-width="2"/>'
        + '<path d="M240 398V120q0 -40 10 -62" fill="none" stroke="#c9a56b" stroke-width="7" stroke-dasharray="10 5"/><rect x="222" y="200" width="36" height="58" fill="#c9a56b" stroke="#444" stroke-width="2"/>'
        + '<rect x="372" y="268" width="72" height="44" fill="#fff" stroke="#444" stroke-width="2.5"/><rect x="176" y="398" width="128" height="34" fill="#e2e2e2" stroke="#444" stroke-width="2.5"/>'
        + '<g fill="#222">' + T(92, 74, 'forest', 16, M) + T(342, 106, 'lake', 17, M) + T(60, 232, 'river', 16, M) + T(212, 196, 'bridge', 15, ' text-anchor="end"') + T(408, 295, 'mill', 16, M) + T(240, 420, '★ car park', 16, M) + T(122, 330, 'meadow', 16, M)
        + N(92, 102, 'A') + N(252, 38, 'B') + N(446, 100, 'C') + N(178, 232, 'D') + N(292, 274, 'E') + N(38, 400, 'F') + N(430, 346, 'G') + '</g>')
def tower_farm():   # Day 26 (Listening): tầng trệt của tòa nhà trồng rau, đứng ở cửa phía dưới nhìn lên
    N = lambda x, y, t: f'<circle cx="{x}" cy="{y}" r="18" fill="#fff" stroke="#444" stroke-width="2"/>' + T(x, y + 8, t, 22, M + ' font-weight="900"')
    room = lambda x, y, w, h, f='#e6f3dc': _box(x, y, w, h, f)
    return _svg('Plan of the ground floor of a tower farm with places A to G', 480, 430,
        '<rect x="14" y="14" width="452" height="366" fill="#fbf8ee" stroke="#444" stroke-width="4"/>'
        + room(14, 14, 146, 96) + room(160, 14, 160, 96) + room(320, 14, 146, 96) + room(14, 168, 116, 92) + room(350, 140, 116, 70) + room(350, 210, 116, 74)
        + room(14, 308, 130, 72, '#e2e2e2') + room(336, 308, 130, 72, '#e2e2e2') + _box(196, 150, 88, 66, '#d9ecfb') + '<path d="M240 150V216" stroke="#444" stroke-width="2"/>'
        + '<circle cx="240" cy="284" r="32" fill="#d9ecfb" stroke="#8ab8dc" stroke-width="2.5"/><rect x="204" y="374" width="72" height="12" fill="#fff"/>'
        + '<g fill="#222">' + T(218, 189, 'lift', 16, M) + T(262, 189, 'lift', 16, M) + T(79, 350, 'cloakroom', 17, M) + T(401, 350, 'shop', 17, M) + T(240, 414, '★ entrance', 17, M)
        + N(87, 62, 'A') + N(240, 62, 'B') + N(393, 62, 'C') + N(72, 214, 'D') + N(408, 175, 'E') + N(408, 247, 'F') + N(240, 284, 'G') + '</g>')
def seed_vault(a, b, c, d):   # Day 27 (Reading): kho hạt giống trong núi, bốn nhãn cần điền
    shelf = ''.join(f'<path d="M{x} 226V286" stroke="#7a5a3a" stroke-width="3"/>' + ''.join(f'<rect x="{x + 3}" y="{y}" width="14" height="12" fill="#c9a56b" stroke="#444" stroke-width="1"/>' for y in (228, 244, 260, 274)) for x in (372, 392, 412))
    return _svg('Diagram of a seed vault inside a mountain', 480, 400,
        '<path d="M0 300L60 262L120 150L210 62L300 34L400 52L480 96V400H0z" fill="#dfe6ee" stroke="#8a97a8" stroke-width="2.5"/><path d="M168 103L210 62L300 34L400 52L448 79Q380 84 340 66Q300 88 262 74Q220 92 168 103z" fill="#fff"/>'
        + _box(40, 222, 30, 62, '#b9b9b9') + '<rect x="70" y="248" width="230" height="24" fill="#fff" stroke="#444" stroke-width="2.5"/>'
        + _box(300, 140, 150, 50, '#fff') + _box(300, 212, 150, 78, '#fff') + _box(300, 312, 150, 50, '#fff') + '<path d="M300 165H286V337H300" fill="none" stroke="#444" stroke-width="3"/>' + shelf
        + '<path d="M330 56V134" stroke="#444" stroke-width="2"/><path d="M324 64l6-10 6 10M324 126l6 10 6-10" fill="none" stroke="#444" stroke-width="2"/>'
        + '<g fill="#222">' + NB(54, 196, a) + T(20, 318, 'entrance, made of', 14) + T(20, 336, '…………………', 15) + T(184, 240, 'tunnel, over 100 m', 14, M)
        + NB(236, 110, b) + T(254, 116, '………', 15) + T(206, 138, '40 to 60 m thick', 14) + NB(326, 240, c) + T(308, 272, '………', 15)
        + NB(326, 337, d) + T(344, 342, '…………', 15) + T(375, 170, 'hall', 15, M) + T(400, 386, 'hall', 15, M) + '</g>')
