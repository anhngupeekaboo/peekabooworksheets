/* Vẽ phiếu kết khoá thành ảnh ngay trên máy người dùng (canvas), chưa gửi gì đi đâu.
   PKVe.nhom(o)  → ảnh gửi nhóm lớp (1240×1754): khoá cũ → khoá mới, ngày học, lịch học, lộ trình của cấp độ.
   PKVe.rieng(o) → ảnh gửi riêng phụ huynh: thông báo kết khoá, bậc thang lộ trình nhỏ của bé, học phí khoá mới (bỏ o.phi thì chỉ có lộ trình, bậc thang to hết ảnh).
   Cả hai trả về Promise<canvas>; ảnh bậc thang có canvas.o = các ô khoá học để bấm thêm / bỏ dấu tích. */
(function () {
  var here = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, ''), A = here + 'phieu/';
  var VI = 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB';
  var FONT = [['PK Gs', 'grandstander', 800], ['PK Ma', 'mali', 600], ['PK Ba', 'baloo-2', 800], ['PK Vn', 'be-vietnam-pro', 500], ['PK Vn', 'be-vietnam-pro', 700]];
  /* Các cấp độ và khoá, đúng thứ tự trên ảnh lộ trình của trung tâm */
  var LV = [['MẦM NON', 24, ['TINYKIDS A', 'SMARTKIDS A', 'SMARTKIDS B', 'SMARTKIDS C', 'SUPERKIDS A', 'SUPERKIDS B']],
    ['STARTERS', 24, ['PRE STARTERS A', 'PRE STARTERS B', 'STARTERS A', 'STARTERS B', 'STARTERS C', 'GRF STARTERS A', 'GRF STARTERS B', 'GRF STARTERS C']]].concat(['MOVERS', 'FLYERS', 'KET', 'PET', 'FCE'].map(function (x) {
    return [x, 30, ['A', 'B', 'C'].map(function (a) { return x + ' ' + a; }).concat(['A', 'B', 'C'].map(function (a) { return 'GRF ' + x + ' ' + a; }))]; }));
  var DEP = { TINYKIDS: 'TinyKids', SMARTKIDS: 'SmartKids', SUPERKIDS: 'SuperKids', PRE: 'Pre', STARTERS: 'Starters', MOVERS: 'Movers', FLYERS: 'Flyers' };
  function dep(k) { return k.split(' ').map(function (w) { return DEP[w] || w; }).join(' '); }
  var san;
  function nap() {
    return san || (san = Promise.all([].concat.apply([], FONT.map(function (f) {
      return ['latin', 'vietnamese'].map(function (s) {
        var x = new FontFace(f[0], 'url(' + A + f[1] + '-' + s + '-' + f[2] + '-normal.woff2)', { weight: String(f[2]), unicodeRange: s === 'latin' ? 'U+0000-00FF,U+0131,U+2000-206F,U+20AC,U+2122' : VI });
        return x.load().then(function () { document.fonts.add(x); });
      });
    })))).catch(function (e) { san = null; throw e; });
  }
  var ANH = {};
  function anh(n) {
    return ANH[n] || (ANH[n] = new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { delete ANH[n]; no(new Error('Không tải được hình ' + n)); }; i.src = n === 'logo' ? here + '../superkids/assets/logo.png' : A + n + '.png'; }));
  }
  function giay(w, h, nen) { var c = document.createElement('canvas'); c.width = w; c.height = h; var g = c.getContext('2d'); g.fillStyle = nen; g.fillRect(0, 0, w, h); g.textBaseline = 'alphabetic'; c.g = g; return c; }
  /* t: chữ; max: bề ngang tối đa, dài hơn thì tự thu nhỏ */
  function chu(g, t, x, y, f, mau, max, can) {
    var m = f.match(/^(\d+) (\d+(?:\.\d+)?) (.+)$/), s = +m[2], dat = function () { g.font = m[1] + ' ' + s + 'px "PK ' + m[3] + '"'; }; dat();
    if (max) while (g.measureText(t).width > max && s > 14) { s -= 1; dat(); }
    g.textAlign = can || 'left'; g.fillStyle = mau; g.fillText(t, x, y); return g.measureText(t).width;
  }
  function doan(g, t, x, y, f, mau, max, cao) {
    var m = f.match(/^(\d+) (\d+) (.+)$/), l = '', n = 0; g.font = m[1] + ' ' + m[2] + 'px "PK ' + m[3] + '"';
    var L = []; t.split(' ').forEach(function (w) { var k = l ? l + ' ' + w : w; if (l && g.measureText(k).width > max) { L.push(l); l = w; } else l = k; }); L.push(l);
    L.forEach(function (z) { chu(g, z, x, y + n++ * cao, f, mau); }); return L.length * cao;
  }
  function o(g, x, y, w, h, r, mau) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); g.fillStyle = mau; g.fill(); }
  function net(g, d, mau, day, nen) { var p = new Path2D(d); if (nen) { g.fillStyle = nen; g.fill(p); } if (mau) { g.strokeStyle = mau; g.lineWidth = day; g.lineCap = g.lineJoin = 'round'; g.stroke(p); } }
  function dan(g, i, x, y, h, giua) { var w = i.naturalWidth * h / i.naturalHeight; g.drawImage(i, giua ? x - w / 2 : x, y, w, h); return w; }
  /* nét vẽ tay: chia đoạn, rung nhẹ, lần nào vẽ cũng ra y như nhau */
  function but() {
    var S = 7, R = function () { S = S * 16807 % 2147483647; return S / 2147483647 - .5; };
    return function (P, a, kin) {
      if (kin) P = P.concat([P[0]]); var d = 'M' + P[0].join(' ');
      P.slice(1).forEach(function (q, i) {
        var p = P[i], n = Math.max(2, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 90)), u = p;
        for (var k = 1; k <= n; k++) { var t = k / n, e = k === n ? 0 : a, v = [p[0] + (q[0] - p[0]) * t + R() * e, p[1] + (q[1] - p[1]) * t + R() * e]; d += 'Q' + ((u[0] + v[0]) / 2 + R() * a * 1.6).toFixed(1) + ' ' + ((u[1] + v[1]) / 2 + R() * a * 1.6).toFixed(1) + ' ' + v[0].toFixed(1) + ' ' + v[1].toFixed(1); u = v; }
      });
      return d + (kin ? 'Z' : '');
    };
  }
  function tich(g, x, y) { net(g, 'M' + x + ' ' + y + 'q5 3 9 12q7 -19 22 -29', '#2c8a3c', 5); }
  function khoanh(g, cx, cy, rx, ry) { var f = function (a, b) { return (cx + rx * a).toFixed(1) + ' ' + (cy + ry * b).toFixed(1) + ' '; }; net(g, 'M' + f(-.8, -.7) + 'C' + f(-.2, -1.35) + f(1.1, -1.15) + f(1, .05) + 'C' + f(.95, 1.2) + f(-.9, 1.3) + f(-1, .1) + 'C' + f(-1.05, -.6) + f(-.3, -1.1) + f(.35, -1.12), '#e2452f', 4.5); }

  var NAVY = '#26367f', NAU = '#6b4a00', XAM = '#8b8577', TIEN = function (n) { return Number(n || 0).toLocaleString('vi-VN') + ' đ'; };
  /* o: { ten, cu (khoá vừa xong), duoi (dòng dưới tựa của ảnh chỉ có lộ trình), xong: { 'FLYERS A': 1 }, moi: 'FLYERS B', chuMoi: 'sắp học', phi: { lop, ngay, lich, buoi, ny, hp, uu, tl, chuTl, giam, tong, nd, nhan } } */
  function rieng(d) {
    return Promise.all([nap(), anh('logo'), anh('boo-bag'), anh('qr-vcb'), d.phi ? anh(d.dau ? 'boo-rocket' : d.diem ? 'boo-study' : 'boo-cheer') : null]).then(function (I) {
      if (d.phi) return anhRieng(d, I);
      var c = giay(1920, 1080, '#FFFAEB'), g = c.g, at = capCua(d.moi); thang(g, d, I[2]);
      dan(g, I[1], 60, 38, 330 * I[1].naturalHeight / I[1].naturalWidth);
      chu(g, 'Lộ trình học', 60, 228, '800 86 Gs', NAVY); chu(g, 'tiếng Anh', 60, 322, '800 86 Gs', NAVY); chu(g, d.duoi || '', 64, 382, '600 33 Ma', '#3b3b3b', at === 1 ? 640 : at === 2 ? 540 : 660);
      chu(g, 'Anh Ngữ Peekaboo · 0888 545 159', 62, 1054, '600 28 Ma', '#3b3b3b');
      return c;
    });
  }
  function capCua(k) { for (var i = 0; i < LV.length; i++) if (LV[i][2].indexOf(k) >= 0) return i; return -1; }
  /* bậc thang 7 cấp độ, khung gốc 1920 × 1080 (nằm từ y = 120 tới 1060); muốn nhỏ thì translate + scale trước khi gọi */
  function thang(g, d, boo, khongCo) {
    var pen = but(), x0 = 62, W = 257, B = 1006, y = function (i) { return 606 - i * 53; }, at = capCua(d.moi);
    for (var i = 6; i >= 0; i--) (function (i) {
      var x = x0 + i * W, Y = y(i), l = LV[i], n = i === at, r = i < 6 ? 0 : 9, co = n || l[2].some(function (k) { return d.xong[k]; });
      net(g, pen([[x, Y + 30], [x + W, Y + 30], [x + W, B], [x, B]], 2, 1), NAU, 4, n ? '#FFE27A' : '#FFF3C4');
      net(g, pen([[x - 9, Y], [x + W + r, Y], [x + W + r, Y + 30], [x - 9, Y + 30]], 2, 1), NAU, 4, n ? '#F9A11B' : '#FFCB2E');
      chu(g, l[0], x + 20, Y + 80, '800 37 Gs', co ? NAVY : XAM); chu(g, l[1] + ' buổi/khóa', x + 20, Y + 112, '600 23 Ma', co ? '#6b5a2a' : XAM);
      l[2].forEach(function (k, j) {
        var yy = Y + 158 + j * 36.5, ok = d.xong[k], moi = k === d.moi, w = chu(g, dep(k), x + 20, yy, '600 25.5 Ma', ok || moi ? NAVY : XAM, 188);
        if (ok) tich(g, x + W - 37, yy - 9); if (moi) khoanh(g, x + 20 + w / 2, yy - 9, w / 2 + 17, 21);
      });
    })(i);
    net(g, pen([[24, B], [1896, B]], 4), NAU, 5);
    if (at !== 6 && !khongCo) { net(g, pen([[1790, y(6)], [1790, y(6) - 160]], 2), NAU, 7); net(g, 'M1790 ' + (y(6) - 158) + 'q34 -16 62 0q22 12 44 2l-10 34l12 32q-28 10 -50 -2q-28 -12 -58 2z', NAU, 4, '#e85a4a'); }
    if (at >= 0 && boo) { var bh = [180, 146, 172, 214, 214, 214, 214][at]; dan(g, boo, x0 + (at + .5) * W, y(at) - bh + 6, bh, 1); }
    tich(g, 1150, 1040); chu(g, 'đã học xong', 1192, 1054, '600 28 Ma', '#3b3b3b');
    if (at >= 0) { var kw = chu(g, 'khoanh', 1452, 1054, '600 28 Ma', '#3b3b3b'); khoanh(g, 1452 + kw / 2, 1045, kw / 2 + 18, 21); chu(g, 'là khóa ' + (d.chuMoi || 'sắp học'), 1452 + kw + 30, 1054, '600 28 Ma', '#3b3b3b'); }
  }
  function thangNho(g, d, boo, x, y, s, khongCo) { g.save(); g.translate(x, y); g.scale(s, s); thang(g, d, boo, khongCo); g.restore(); }
  /* các dòng học phí; trả về y của dòng tổng */
  function tienPhi(g, p, L, R, y, buoc, f, m) {
    var D = [], so = +f.split(' ')[1]; if (p.uu) D.push(['Học phí niêm yết', TIEN(p.ny), 1], ['Học phí ưu đãi của con', TIEN(p.hp)]); else D.push(['Học phí', TIEN(p.hp)]);
    D.push(['Tài liệu', p.tl ? TIEN(p.tl) : p.chuTl || '0 đ']); if (p.giam) D.push(['Giảm thêm', '−' + TIEN(p.giam)]);
    if (D.length > 3) buoc *= .82;
    D.forEach(function (r) { chu(g, r[0], L, y, f, '#3b3b3b'); var w = chu(g, r[1], R, y, f, r[2] ? XAM : m, (R - L) * .5, 'right'); if (r[2]) net(g, 'M' + (R - w - 6) + ' ' + (y - so * .27) + 'L' + (R + 6) + ' ' + (y - so * .38), '#e2452f', 4); y += buoc; });
    return y;
  }
  function anhQr(g, i, x, y, w, nen) { o(g, x - 10, y - 10, w + 20, w + 20, 14, nen || '#fff'); g.imageSmoothingEnabled = false; g.drawImage(i, x, y, w, w); g.imageSmoothingEnabled = true; }

  /* điểm bài test cuối khoá ôn thi: d.diem = [['Nghe', 18, 25], ['Đọc', 38, 44]]; phần trăm làm tròn xuống để 79,5% không thành 80% */
  function bangDiem(g, d) {
    o(g, 56, 682, 1128, 304, 34, '#fff'); chu(g, 'Bài test cuối khóa', 92, 744, '800 42 Ba', '#33479C'); chu(g, 'Mục tiêu 80% mỗi kĩ năng', 1146, 740, '500 27 Vn', '#5a6282', 500, 'right');
    d.diem.forEach(function (k, i) {
      var y = 806 + i * 64, p = Math.floor(k[1] / k[2] * 100), dat = k[1] / k[2] >= .8, m = dat ? '#187a3a' : '#c2520a';
      chu(g, k[0], 94, y, '700 34 Vn', '#1f2a5a'); chu(g, k[1] + '/' + k[2], 336, y, '500 32 Vn', '#1f2a5a', 0, 'right');
      o(g, 366, y - 26, 480, 28, 14, '#EDEFF7'); o(g, 366, y - 26, Math.max(28, 480 * p / 100), 28, 14, dat ? '#2c9a4b' : '#F08A24'); g.fillStyle = '#1f2a5a'; g.fillRect(366 + 384 - 2, y - 33, 4, 42);
      chu(g, p + "%", 966, y + 2, '800 42 Ba', m, 0, 'right'); chu(g, dat ? 'Đạt' : 'Cần luyện', 1146, y - 1, '700 28 Vn', m, 160, 'right');
    });
    chu(g, d.nhanXet, 94, 948, '700 29 Vn', '#1f2a5a', 1050);
  }
  /* thông báo kết khoá riêng phụ huynh: nền vàng, Boo to như ảnh nhóm lớp, ảnh đứng */
  function anhRieng(d, I) {
    var K = d.diem ? 322 : 0, c = giay(1240, 1960 + K, '#fff6cf'), g = c.g, p = d.phi, X = '#2a3b8f', D = '#33479C', M = '#1f2a5a';
    net(g, 'M0 0H1240V400Q1240 500 620 500Q0 500 0 400Z', null, 0, '#FFD84A'); dan(g, I[1], 64, 44, 360 * I[1].naturalHeight / I[1].naturalWidth);
    var b = I[4]; g.drawImage(b, 812, 62, 366, 366 * b.naturalHeight / b.naturalWidth); var tu = d.dau ? ['Lên cấp độ', d.dau + '!'] : d.diem ? ['Kết quả', 'ôn thi'] : ['Thông báo', 'kết khóa']; chu(g, tu[0], 64, 212, '800 88 Ba', X); chu(g, tu[1], 64, 296, '800 88 Ba', X); chu(g, d.dau || !d.diem ? 'Chúc mừng bé' : 'Bé', 66, 346, '500 33 Vn', M); chu(g, d.ten, 65, 396, '800 44 Ba', '#c62828', 735);
    o(g, 56, 434, 1128, 100, 34, D); g.font = '800 48px "PK Ba"'; if (d.lai) chu(g, d.lai, 620, 501, '800 48 Ba', '#fff', 1060, 'center'); else {
    var a = g.measureText(d.cu).width, e = g.measureText(p.lop).width, s = Math.min(1, 940 / (a + e)), f = '800 ' + Math.floor(48 * s) + ' Ba', px = 620 - (a * s + e * s + 100) / 2, mx = px + a * s + 34;
    chu(g, d.cu, px, 501, f, '#dfe4f7'); net(g, 'M' + mx + ' 484h30m-13 -13l13 13l-13 13', '#FFD84A', 8); chu(g, p.lop, px + a * s + 100, 501, f, '#fff'); }
    [['Ngày học', p.ngay], ['Lịch học', p.lich], ['Thời lượng', p.buoi + ' buổi']].forEach(function (r, i) { var x = 56 + i * 382; o(g, x, 552, 364, 112, 24, '#fff'); chu(g, r[0], x + 182, 594, '500 27 Vn', '#5a6282', 330, 'center'); chu(g, r[1] || '…', x + 182, 642, '800 37 Ba', '#c2520a', 336, 'center'); });
    if (d.diem) { bangDiem(g, d); g.translate(0, K); }
    o(g, 56, 682, 1128, 524, 34, '#fff'); chu(g, 'Lộ trình của con', 92, 744, '800 42 Ba', D); thangNho(g, d, null, 76, 594, .566, 1);
    o(g, 56, 1224, 1128, 418, 34, '#fff'); chu(g, 'Học phí khóa mới', 92, 1286, '800 42 Ba', D); var y = tienPhi(g, p, 94, 1146, 1352, 60, '500 32 Vn', M); g.fillStyle = '#EFE2AE'; g.fillRect(92, y - 26, 1056, 3); chu(g, 'Tổng cộng', 94, y + 30, '800 46 Ba', '#c62828'); chu(g, TIEN(p.tong), 1146, y + 30, '800 56 Ba', '#c62828', 560, 'right'); if (p.nhan) chu(g, p.nhan, 94, 1622, '500 26 Vn', M, 1050);
    o(g, 56, 1660, 1128, 222, 34, '#FFE58A'); anhQr(g, I[3], 88, 1680, 182); chu(g, 'Chuyển khoản Vietcombank', 306, 1708, '700 32 Vn', M); chu(g, '1072457979', 1150, 1712, '800 52 Ba', X, 400, 'right'); chu(g, 'CONG TY TNHH GIAO DUC PEEKABOO', 306, 1756, '500 30 Vn', M, 840); chu(g, 'Nội dung chuyển khoản', 306, 1808, '500 28 Vn', M); chu(g, p.nd, 306, 1852, '700 36 Vn', X, 844);
    g.fillStyle = D; g.fillRect(0, 1900, 1240, 60); chu(g, '85 Hoàng Hoa Thám, Phú Lợi', 64, 1940, '700 26 Vn', '#fff'); chu(g, 'Hotline 0888 545 159', 1176, 1940, '700 26 Vn', '#fff', 0, 'right');
    return c;
  }
  /* o: { kieu: 'nen' | 'on' | 'cap', tua, phu, cu, moi, ngay, lich, buoi, tenLt, khoa: ['FLYERS A', …], at: 1, y: [các dòng tích], qr: 'cambridge' | 'tu-hoc', chuQr: ['dòng 1', 'dòng 2'], cuoi } */
  function nhom(d) {
    var hinh = { nen: 'boo-cheer', on: 'boo-study', cap: 'boo-rocket' }[d.kieu];
    return Promise.all([nap(), anh('logo'), anh(hinh), anh('qr-' + d.qr)]).then(function (I) {
      var c = giay(1240, 1754, '#fff6cf'), g = c.g, X = '#2a3b8f', D = '#33479C', M = '#1f2a5a';
      net(g, 'M0 0H1240V490Q1240 600 620 600Q0 600 0 490Z', null, 0, '#FFD84A');
      dan(g, I[1], 70, 56, 420 * I[1].naturalHeight / I[1].naturalWidth); var bi = I[2], bw = 380, bh = bw * bi.naturalHeight / bi.naturalWidth; g.drawImage(bi, 804, 70, bw, bh);
      var ty = 280; d.tua.forEach(function (t) { chu(g, t, 70, ty, '800 96 Ba', X, 720); ty += 100; }); doan(g, d.phu, 70, ty - 28, '700 38 Vn', M, 700, 50);
      o(g, 60, 530, 1120, 106, 36, D); var f = '800 50 Ba'; g.font = '800 50px "PK Ba"';
      var a = g.measureText(d.cu).width, b = g.measureText(d.moi).width, s = Math.min(1, 940 / (a + b)), px = 620 - (a * s + b * s + 100) / 2; f = '800 ' + Math.floor(50 * s) + ' Ba';
      chu(g, d.cu, px, 600, f, '#dfe4f7'); var mx = px + a * s + 34; net(g, 'M' + mx + ' 582h30m-13 -13l13 13l-13 13', '#FFD84A', 8); chu(g, d.moi, px + a * s + 100, 600, f, '#fff');
      [['Ngày học', d.ngay], ['Lịch học', d.lich], ['Thời lượng', d.buoi + ' buổi']].forEach(function (r, i) { var x = 60 + i * 379.5; o(g, x, 664, 361, 132, 26, '#fff'); chu(g, r[0], x + 180, 714, '500 30 Vn', '#5a6282', 330, 'center'); chu(g, r[1] || '…', x + 180, 768, '800 39 Ba', '#c2520a', 336, 'center'); });
      o(g, 60, 824, 1120, 730, 36, '#fff');
      var hai = d.khoa.length > 3, yy = 900, q = hai ? 194 : 250;
      chu(g, d.tenLt, 104, yy, '800 50 Ba', D, 1030); yy += 26;
      if (hai) { yy += 42; chu(g, 'Khóa nền tảng', 104, yy, '800 38 Ba', '#c2520a'); chu(g, 'Khóa ôn thi', 634, yy, '800 38 Ba', '#c2520a'); yy += 18; }
      d.khoa.forEach(function (k, i) { var col = hai && i >= 3 ? 1 : 0, r = i - col * 3, x = 104 + col * 530, w = hai ? 502 : 1032, Y = yy + r * 86; o(g, x, Y, w, 70, 18, i === d.at ? '#FFD84A' : '#eef2ff'); g.beginPath(); g.arc(x + 39, Y + 35, 23, 0, 7); g.fillStyle = D; g.fill(); chu(g, String(r + 1), x + 39, Y + 45, '700 28 Vn', '#fff', 0, 'center'); chu(g, k, x + 76, Y + 48, '700 36 Vn', M, w - 90); });
      yy += 3 * 86 + 50;
      /* góc phải dưới: mã QR trang luyện đề (lớp ôn thi) hoặc trang tự học (lớp nền tảng) */
      var qx = 1136 - 280, qy = yy - 48; o(g, qx, qy, 280, 1530 - qy, 24, '#FFF1B8'); g.imageSmoothingEnabled = false; g.drawImage(I[3], qx + 140 - q / 2, qy + 12, q, q); g.imageSmoothingEnabled = true;
      d.chuQr.forEach(function (t, i) { chu(g, t, qx + 140, qy + q + (hai ? 40 : 48) + i * 31, '700 25 Vn', X, 264, 'center'); });
      d.y.forEach(function (t) { g.beginPath(); g.arc(125, yy - 13, 21, 0, 7); g.fillStyle = '#187a3a'; g.fill(); net(g, 'M116 ' + (yy - 13) + 'l6 7l13 -14', '#fff', 5); yy += doan(g, t, 164, yy, '500 36 Vn', M, 660, 48) + 16; });
      chu(g, d.cuoi, 620, 1616, '700 33 Vn', X, 1120, 'center');
      g.fillStyle = D; g.fillRect(0, 1650, 1240, 104); chu(g, 'ANH NGỮ PEEKABOO', 70, 1714, '700 33 Vn', '#fff'); chu(g, 'Hotline 0888 545 159', 1170, 1714, '700 33 Vn', '#fff', 0, 'right');
      return c;
    });
  }
  window.PKVe = { nhom: nhom, rieng: rieng, LV: LV, dep: dep };
})();
