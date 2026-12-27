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
