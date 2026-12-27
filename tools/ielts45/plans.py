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
