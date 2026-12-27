/* 🖨 IN / GỬI LỊCH: vẽ lịch tuần thành ảnh đúng khổ A4 ngang, mỗi lịch 3 mẫu, để gửi nhóm Zalo, lưu ảnh hoặc in ra PDF.
   PKIn.lich({ days, ca, lop, mau, show, nghi }) · PKIn.vp({ days, ten, o, ta, mau, show, ngan }); ta(ngày, tên) → buổi TA trùng ca trực [{ a, z: phút }] */
(function () {
  var TH = ['CHỦ NHẬT', 'THỨ 2', 'THỨ 3', 'THỨ 4', 'THỨ 5', 'THỨ 6', 'THỨ 7'], W = 3508, H = 2480, M = 44, NAVY = '#22264A', XANH = '#33479C', root = (document.currentScript.src || '').replace(/office\/[^\/]*$/, '');
  function dm(d) { return +d.slice(8) + '/' + +d.slice(5, 7); }
  function dow(d) { return new Date(d + 'T00:00:00Z').getUTCDay(); }
  function nam(d) { return d.slice(0, 4); }
  function font(x, co, day) { x.font = (day || 700) + ' ' + co + 'px Nunito, sans-serif'; }
  function o(x, a, b, w, h, r, mau) { x.fillStyle = mau; x.beginPath(); x.roundRect ? x.roundRect(a, b, w, h, r) : x.rect(a, b, w, h); x.fill(); }
  /* chữ vừa bề ngang: thu nhỏ dần, quá nhỏ thì cắt bớt */
  function chu(x, t, a, b, rong, co, day, mau, giua) { var c = co; font(x, c, day); while (c > co * .72 && x.measureText(t).width > rong) font(x, --c, day); while (t.length > 2 && x.measureText(t).width > rong) t = t.replace(/.…?$/, '…'); x.fillStyle = mau; x.textAlign = giua ? 'center' : 'left'; x.fillText(t, giua ? a + rong / 2 : a, b); return x.measureText(t).width; }
  function khung(ten, days, A) {
    var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d'); x.textBaseline = 'alphabetic'; x.fillStyle = '#fffaf0'; x.fillRect(0, 0, W, H);
    /* đầu trang vàng nhạt, mép dưới lượn sóng */
    x.fillStyle = '#ffeda8'; x.beginPath(); x.moveTo(0, 0); x.lineTo(W, 0); x.lineTo(W, 146); for (var i = 0; i < 24; i++) { var a = W - i * W / 24; x.quadraticCurveTo(a - W / 48, 182, a - W / 24, 146); } x.closePath(); x.fill();
    if (A[0]) x.drawImage(A[0], M, 20, 112 * A[0].width / A[0].height, 112);
    chu(x, ten, 0, 106, W, 80, 900, XANH, true); font(x, 80, 900); var w = x.measureText(ten).width; if (A[1]) { var g = 136 * A[1].width / A[1].height; x.drawImage(A[1], W / 2 + w / 2 + 26, 8, g, 136); }
    font(x, 52, 900); var t = dm(days[0]) + ' – ' + dm(days[6]) + '/' + nam(days[6]), tw = x.measureText(t).width; o(x, W - M - tw - 60, 32, tw + 60, 86, 43, '#fff'); x.fillStyle = '#c2455a'; x.textAlign = 'left'; x.fillText(t, W - M - tw - 30, 93);
    return { c: c, x: x };
  }
  function nen(z, nghi) { return nghi ? '#dedede' : z ? '#ffd3dd' : '#d5e6fd'; }
  function dam(z) { return z ? '#a5324d' : '#2b4a86'; }
  function dauNgay(x, d, a, w, y, h, nghi) { var z = dow(d) % 6 === 0; o(x, a, y, w, h, 16, nen(z, nghi && nghi[d] != null)); chu(x, TH[dow(d)] + '  ' + dm(d), a, y + h / 2 + 15, w, 42, 900, dam(z), true); }
  function cotGio(x, ca, a, y, w, h) { var g = ca.gio.split(' - '); o(x, a, y, w, h, 16, '#fff0b5'); chu(x, g[0], a, y + h / 2, w, 42, 900, '#c2455a', true); chu(x, g[1] || '', a, y + h / 2 + 38, w, 31, 800, '#7a6a35', true); }
  function chuThich(x, gv) { var a = M; Object.keys(gv).forEach(function (n) { o(x, a, H - 62, 38, 38, 8, gv[n]); font(x, 31, 800); x.fillStyle = NAVY; x.textAlign = 'left'; x.fillText(n, a + 50, H - 32); a += 50 + x.measureText(n).width + 46; }); }

  /* một lớp. Thẻ thấp: "sĩ số_tên lớp [buổi]" + phòng / cô · chủ đề + TEST. Thẻ hẹp mà cao: tách mã lớp xuống dòng 2 để chữ không bị cắt. gio = ghi giờ thay tên cô */
  function the(x, p, c, a, b, w, h, gv, gio) {
    var q = lcParse(c.t), ph = c.p.trim(), ten = (q.hs ? q.hs + '_' : '') + (q.ten || q.one.replace(/\s*-\s*MS.*$/i, '')), n = q.n ? '[' + q.n + ']' : '', cao = w < 420 && h >= 78, L = [], f = Math.min(38, h * (cao ? .27 : .43)), f2 = Math.min(31, h * (cao ? .215 : .335));
    var ai = q.off ? 'OFF · ' + q.why : gio || (q.gv ? p.show(q.gv) : ''), cd = q.off ? '' : q.cd, tag = !q.off && (q.test || q.ta) ? (q.test ? 'TEST' + (q.ta ? ' ' + q.tas.join(', ') : '') : '+ ' + q.tas.join(', ')) : '', dam = q.off ? '#777' : '#111', nhat = q.off ? '#a11d0c' : '#222', m = q.off ? '#dcdcdc' : p.mau(q), k = ten.match(/^(.*\S)\s+(\S*\d)$/);
    if (q.gv && !q.off) gv[p.show(q.gv)] = m;
    if (!cao) L = [[(ten + ' ' + n).trim(), f, 900, dam, ph], [[ai, cd].filter(Boolean).join(' · '), f2, 800, nhat, tag, 1]];
    else { L = [[k ? k[1] : ten, f, 900, dam], [((k ? k[2] + ' ' : '') + n).trim(), f, 900, dam, ph]]; if (!L[1][0] && !ph) L.pop(); if ((cd || tag) && h >= 165) L.push([ai, f2, 800, nhat], [cd, f2, 700, '#444', tag, 1]); else L.push([tag ? ai : [ai, cd].filter(Boolean).join(' · '), f2, 800, nhat, tag, 1]); }
    var g = cao ? Math.min(12, h * .05) : 5, y = b + (h - L.reduce(function (s, l) { return s + l[1] * .8 + g; }, -g) - (L.length - 1) * f * .12) / 2; o(x, a, b, w, h, 14, m);
    L.forEach(function (l, i) {
      var co = l[1], y1, r = 0; y += co * .8; y1 = y; y += g + f * .12;
      if (l[4]) { var tf = co * (l[5] && cao ? .84 : .92); font(x, tf, 900); r = Math.min(Math.max(x.measureText(l[4]).width + 24, l[5] ? 0 : 60), w * .62); o(x, a + w - 8 - r, y1 - tf * .98, r, tf * 1.26, tf * .63, l[5] && q.test ? '#ff9fae' : '#fff'); chu(x, l[4], a + w - 4 - r, y1 - tf * .02, r - 8, tf, 900, l[5] && q.test ? '#6d1226' : '#2b4a86', true); }
      if (l[0]) { var t = chu(x, l[0], a + 14, y1, w - 26 - (r ? r + 8 : 0), co, l[2], l[3]); if (q.off && l[2] === 900) x.fillRect(a + 14, y1 - co * .34, t, 3); }
    });
  }
  function nghiO(x, p, d, a, y, w, h, trong) { o(x, a, y, w, h, 16, p.nghi[d] != null ? '#ececec' : '#ffffff'); if (p.nghi[d] != null && trong) chu(x, 'NGHỈ', a, y + h / 2 + 14, w, 40, 900, '#777', true); }
  /* khối ca × ngày; cot = số thẻ đứng cạnh nhau trong một ô */
  function khoi(x, p, days, x0, rong, y0, y1, tg, cot, gv) {
    var cw = (rong - tg) / days.length, R = p.ca.map(function (ca) { var a = days.map(function (d) { return p.lop(d, ca); }); return { ca: ca, a: a, n: Math.ceil(Math.max.apply(null, a.map(function (z) { return z.length; })) / cot) }; }).filter(function (r) { return r.n; }), tong = R.reduce(function (s, r) { return s + r.n; }, 0) || 1;
    days.forEach(function (d, i) { dauNgay(x, d, x0 + tg + i * cw + 5, cw - 10, y0, 84, p.nghi); });
    var y = y0 + 96, OH = Math.min(190, (y1 - y - R.length * 22) / tong);
    R.forEach(function (r) {
      var h = r.n * OH + 10; cotGio(x, r.ca, x0, y, tg - 5, h);
      days.forEach(function (d, i) { var a = x0 + tg + i * cw + 5, w = cw - 10, tw = (w - 6) / cot; nghiO(x, p, d, a, y, w, h, !r.a[i].length); r.a[i].forEach(function (c, j) { the(x, p, c, a + 6 + j % cot * tw, y + 8 + Math.floor(j / cot) * OH, tw - 6, OH - 6, gv); }); });
      y += h + 12;
    });
  }
  /* mẫu 1: bảng tuần như file */
  function lichBang(p, A) { var k = khung('LỊCH DẠY', p.days, A), gv = {}; khoi(k.x, p, p.days, M, W - 2 * M, 200, H - 76, 160, 1, gv); chuThich(k.x, gv); return k.c; }
  /* mẫu 2: ngày thường và cuối tuần thành hai khối, cuối tuần hai lớp một hàng, chữ to hơn */
  function lichTach(p, A) { var k = khung('LỊCH DẠY', p.days, A), gv = {}, a = 1850; khoi(k.x, p, p.days.slice(0, 5), M, a - 20, 200, H - 76, 140, 1, gv); khoi(k.x, p, p.days.slice(5), M + a + 10, W - 2 * M - a - 10, 200, H - 76, 140, 2, gv); chuThich(k.x, gv); return k.c; }
  /* mẫu 3: mỗi cô một hàng, trong ô ghi giờ dạy */
  function lichCo(p, A) {
    var k = khung('LỊCH DẠY THEO CÔ', p.days, A), x = k.x, G = {}, gv = {}, TW = 250, u = (W - 2 * M - TW) / 9, y = 296;
    p.days.forEach(function (d, i) { p.ca.forEach(function (ca) { p.lop(d, ca).forEach(function (c) { var q = lcParse(c.t), n = q.gv ? p.show(q.gv) : 'Khác', g = G[n] = G[n] || { m: '#efefef', o: [[], [], [], [], [], [], []] }; if (!q.off && q.gv) g.m = p.mau(q); g.o[i].push([c, ca]); }); }); });
    var L = Object.keys(G).map(function (n) { G[n].n = Math.max.apply(null, G[n].o.map(function (a, i) { return Math.ceil(a.length / (i > 4 ? 2 : 1)); })); return n; }), tong = L.reduce(function (s, n) { return s + G[n].n; }, 0) || 1, OH = Math.min(170, (H - 30 - y - L.length * 24) / tong);
    p.days.forEach(function (d, i) { dauNgay(x, d, M + TW + (i > 5 ? 7 : i) * u + 5, (i > 4 ? 2 : 1) * u - 10, 200, 84, p.nghi); });
    L.forEach(function (n) {
      var g = G[n], h = g.n * OH + 10; o(x, M, y, TW - 5, h, 16, g.m); chu(x, n, M + 8, y + h / 2 + 14, TW - 21, 40, 900, NAVY, true);
      p.days.forEach(function (d, i) { var cot = i > 4 ? 2 : 1, a = M + TW + (i > 5 ? 7 : i) * u + 5, w = cot * u - 10, tw = (w - 6) / cot; nghiO(x, p, d, a, y, w, h, !g.o[i].length); g.o[i].forEach(function (e, j) { the(x, p, e[0], a + 6 + j % cot * tw, y + 8 + Math.floor(j / cot) * OH, tw - 6, OH - 6, gv, e[1].gio.split(' - ')[0]); }); });
      y += h + 14;
    });
    return k.c;
  }

  function pm(t) { return +t.slice(0, 2) * 60 + +t.slice(3); }
  function hm(n) { return ('0' + (n / 60 | 0)).slice(-2) + ':' + ('0' + n % 60).slice(-2); }
  function ng(t) { return +t.slice(0, 2) + 'h' + (t.slice(3) === '00' ? '' : t.slice(3)); }
  function ten_(p, t, ngan) { return (ngan ? p.ngan || p.show : p.show)(t).replace(' (TA)', ''); }
  var LO = 450, HI = 1275;
  /* Boo TA: đoạn đang trong ca trực nhưng đi làm TA */
  function buoiTa(p, d, t, c) { return c && c.off == null && p.ta && p.ta(d, t) || []; }
  function oTa(x, a, b, w, h, r) {
    x.save(); x.beginPath(); x.roundRect ? x.roundRect(a, b, w, h, r) : x.rect(a, b, w, h); x.clip(); x.fillStyle = '#FFE3C2'; x.fillRect(a, b, w, h);
    x.strokeStyle = '#FFD3A1'; x.lineWidth = 14; for (var i = -h; i < w; i += 40) { x.beginPath(); x.moveTo(a + i, b + h); x.lineTo(a + i + h, b); x.stroke(); }
    x.restore(); x.strokeStyle = '#C2570C'; x.lineWidth = 5; x.beginPath(); x.roundRect ? x.roundRect(a + 2, b + 2, w - 4, h - 4, r) : x.rect(a + 2, b + 2, w - 4, h - 4); x.stroke();
  }
  function booTa(x, A, a, b, h) { if (!A[2]) return 0; var w = h * A[2].width / A[2].height; x.drawImage(A[2], a, b, w, h); return w; }
  /* chú thích trên đầu trang, chỉ khi tuần đó có ca trùng */
  function ghiTa(x, p, A) { if (!p.days.some(function (d) { return p.ten.some(function (t) { return buoiTa(p, d, t, p.o(d, t)).length; }); })) return; var w = booTa(x, A, 2420, 26, 96); chu(x, 'Đang trực, đi làm TA', 2420 + w + 14, 88, 400, 36, 900, '#7A2E00'); }
  /* khoảng trống lớn nhất của ca không bị đoạn TA che: [từ, đến] tính bằng phút */
  function trong_(s, e, T) { var m = s, G = [s, s]; T.slice().sort(function (u, v) { return u.a - v.a; }).concat([{ a: e, z: e }]).forEach(function (y) { var k = Math.min(y.a, e); if (k - m > G[1] - G[0]) G = [m, k]; m = Math.max(m, y.z); }); return G; }
  /* mẫu 1: thanh thời gian như trên web; mỗi ngày một khung, mỗi người một hàng */
  function vpThanh(p, A) {
    var xn = M + 290, x0 = xn + 220, w = W - M - 30 - x0, y = 254, KH = (H - 30 - y) / 7 - 14, RH = (KH - 20) / p.ten.length, f = Math.min(34, RH * .62), px = function (m) { return x0 + (m - LO) / (HI - LO) * w; }, k = khung('LỊCH VĂN PHÒNG', p.days, A), x = k.x, h;
    ghiTa(x, p, A); for (h = 8; h <= 21; h++) chu(x, h + 'h', px(h * 60) - 50, 236, 100, 34, 900, '#8a7a48', true);
    p.days.forEach(function (d, i) {
      var z = i > 4; o(x, M, y, W - 2 * M, KH, 24, '#fff'); o(x, M, y, 262, KH, 24, nen(z)); chu(x, TH[dow(d)], M + 14, y + KH / 2, 234, 50, 900, dam(z), true); chu(x, dm(d), M, y + KH / 2 + 50, 262, 42, 800, dam(z), true);
      x.fillStyle = '#f0ebdc'; for (h = 8; h <= 21; h++) x.fillRect(px(h * 60) - 1, y + 10, 2, KH - 20);
      p.ten.forEach(function (t, j) {
        var c = p.o(d, t), m = p.mau(t), b = y + 10 + j * RH, yc = b + RH / 2; chu(x, ten_(p, t, 1), xn, yc + f * .36, 200, f + 2, 900, m[1]); if (!c) return;
        if (c.off != null) { o(x, x0, b + 5, w, RH - 10, 14, '#f0f0f0'); chu(x, 'OFF · ' + c.off, x0, yc + f * .36, w, f - 2, 800, '#777', true); return; }
        var T = buoiTa(p, d, t, c);
        c.g.forEach(function (g) { var s = pm(g[0]), z = g[1] ? pm(g[1]) : s + 60, a = px(s), e = px(z), hep; o(x, a, b + 4, e - a, RH - 8, 16, m[0]);
          if (T.length) { var G = trong_(s, z, T); if (px(G[1]) - px(G[0]) >= 100) { a = px(G[0]); e = px(G[1]); } else hep = T.filter(function (y) { return y.a < z && y.z > s; })[0]; }
          if (hep) { hep.gio = [ng(g[0]), g[1] ? ng(g[1]) : '?']; return; }
          if (g[1] && e - a < 230) { chu(x, ng(g[0]), a, yc - 2, e - a, f * .72, 900, m[1], true); chu(x, ng(g[1]), a, yc + f * .66, e - a, f * .72, 900, m[1], true); } else chu(x, ng(g[0]) + ' – ' + (g[1] ? ng(g[1]) : '?'), a + 4, yc + f * .36, e - a - 8, f, 900, m[1], true); });
        T.forEach(function (y) { var a = px(y.a), v = px(y.z) - a, bh = RH + 8, gw = y.gio ? 160 : 0, q; oTa(x, a, b + 4, v, RH - 8, 12); q = bh * 152 / 150 + 58; q = a + (v - gw - q) / 2; q += booTa(x, A, q, b + RH - 6 - bh, bh) + 8; chu(x, 'TA', q, yc + f * .36, 60, f, 900, '#7A2E00'); if (gw) { chu(x, y.gio.join(' – '), a + v - gw - 8, yc + f * .34, gw, f * .9, 900, m[1], true); } });
      });
      y += KH + 14;
    });
    return k.c;
  }
  /* mẫu 2: mỗi người một hàng, mỗi ngày một ô, giờ ghi to */
  function vpNguoi(p, A) {
    var k = khung('LỊCH VĂN PHÒNG', p.days, A), x = k.x, TW = 330, cw = (W - 2 * M - TW) / 7, y = 318, KH = (H - 30 - y) / p.ten.length - 16;
    ghiTa(x, p, A); p.days.forEach(function (d, i) { dauNgay(x, d, M + TW + i * cw + 6, cw - 12, 204, 98); });
    p.ten.forEach(function (t) {
      var m = p.mau(t); o(x, M, y, W - 2 * M, KH, 26, '#fff'); o(x, M, y, TW - 6, KH, 26, m[0]); chu(x, ten_(p, t), M + 12, y + KH / 2 + 20, TW - 30, 58, 900, m[1], true);
      p.days.forEach(function (d, i) {
        var c = p.o(d, t), a = M + TW + i * cw + 12, w = cw - 24, n; if (i) { x.fillStyle = '#f3ecd6'; x.fillRect(a - 13, y + 18, 2, KH - 36); }
        if (!c || (c.off == null && !c.g.length)) { chu(x, '–', a, y + KH / 2 + 14, w, 44, 800, '#c9c2ac', true); return; }
        if (c.off != null) { o(x, a, y + KH / 2 - 50, w, 100, 24, '#f0f0f0'); chu(x, 'OFF', a, y + KH / 2 - 2, w, 40, 900, '#777', true); chu(x, c.off, a + 8, y + KH / 2 + 34, w - 16, 28, 700, '#777', true); return; }
        n = c.g.length; var T = buoiTa(p, d, t, c), th = T.length ? Math.min(84, (KH - 30) / (n + T.length) - 12) : 0, con = T.length * (th + 12), ph = Math.min(112, (KH - 30 - con) / n - 12), b = y + (KH - n * (ph + 12) - con + 12) / 2;
        c.g.forEach(function (g) { o(x, a, b, w, ph, Math.min(30, ph / 2), m[0]); chu(x, ng(g[0]) + ' – ' + (g[1] ? ng(g[1]) : '?'), a + 10, b + ph / 2 + 17, w - 20, 48, 900, m[1], true); b += ph + 12; });
        /* mẫu này không có trục giờ nên ghi luôn giờ đi TA */
        T.forEach(function (y) { oTa(x, a, b, w, th, 22); var q = a + 14 + booTa(x, A, a + 14, b + 4, th - 8) + 10; chu(x, 'TA ' + ng(hm(y.a)) + ' – ' + ng(hm(y.z)), q, b + th / 2 + 13, a + w - 12 - q, 37, 900, '#7A2E00', true); b += th + 12; });
      });
      y += KH + 16;
    });
    return k.c;
  }
  /* mẫu 3: cột giờ đứng, nhìn ngang là biết giờ đó có ai */
  function vpCot(p, A) {
    var k = khung('LỊCH VĂN PHÒNG', p.days, A), x = k.x, TW = 110, cw = (W - 2 * M - TW) / 7, y0 = 380, h1 = H - 40 - y0, py = function (m) { return y0 + (m - LO) / (HI - LO) * h1; }, h, n = p.ten.length; ghiTa(x, p, A);
    p.days.forEach(function (d, i) {
      var a = M + TW + i * cw + 6, w = cw - 12, lw = (w - 12) / n; dauNgay(x, d, a, w, 204, 92); o(x, a, 306, w, H - 26 - 306, 20, '#fff');
      x.fillStyle = '#efe9d8'; for (h = 8; h <= 21; h++) x.fillRect(a + 6, py(h * 60) - 1, w - 12, 2);
      p.ten.forEach(function (t, j) {
        var c = p.o(d, t), m = p.mau(t), b = a + 6 + j * lw, q = b + lw / 2; chu(x, ten_(p, t, 1).replace(/^Ms\.? /, '').replace(/ TA$/, ''), b + 4, 352, lw - 8, 25, 900, m[1], true); if (!c) return;
        if (c.off != null) { o(x, b + 4, y0, lw - 8, h1, 18, '#f0f0f0'); chu(x, 'OFF', b, y0 + h1 / 2, lw, 28, 900, '#777', true); return; }
        var T = buoiTa(p, d, t, c); c.g.forEach(function (g) { var s = py(pm(g[0])), e = py(g[1] ? pm(g[1]) : pm(g[0]) + 60); o(x, b + 4, s + 2, lw - 8, e - s - 4, 18, m[0]); });
        T.forEach(function (y) {
          var s = py(y.a), e = py(y.z), tren = 0, duoi = 0;
          /* giờ vào, giờ ra nằm sát ô cam: ô cam lùi lại một chút; nằm hẳn trong ô cam: chừa chỗ cho chữ */
          c.g.forEach(function (g) { var u = pm(g[0]), v = g[1] ? pm(g[1]) : u + 60; if (v <= y.a || u >= y.z) return; if (u < y.a) s = Math.max(s, py(u) + 46); else tren = 46; if (v > y.z) e = Math.min(e, py(v) - 46); else duoi = 40; });
          var bw = lw - 10, bh = Math.max(20, Math.min(bw * 150 / 152, e - s - 44 - tren - duoi)), k = s + tren + (e - s - tren - duoi - bh - 36) / 2;
          oTa(x, b + 4, s + 2, lw - 8, e - s - 4, 14); booTa(x, A, q - bh * 152 / 150 / 2, k, bh); chu(x, 'TA', b + 4, k + bh + 30, lw - 8, 34, 900, '#7A2E00', true);
        });
        c.g.forEach(function (g) { var s = py(pm(g[0])), e = py(g[1] ? pm(g[1]) : pm(g[0]) + 60); chu(x, ng(g[0]), b + 4, s + (e - s < 100 ? 32 : 40), lw - 8, 29, 900, m[1], true); chu(x, g[1] ? ng(g[1]) : '?', b + 4, e - (e - s < 100 ? 12 : 20), lw - 8, 29, 900, m[1], true); });
      });
    });
    for (h = 8; h <= 21; h++) chu(x, h + 'h', M, py(h * 60) + 12, TW - 8, 34, 900, '#8a7a48', true);
    return k.c;
  }

  var CSS = '.pkin{border:0;border-radius:20px;padding:16px;width:min(1200px,calc(100vw - 20px));max-height:calc(100vh - 20px);overflow:auto;box-sizing:border-box}.pkin::backdrop{background:rgba(31,45,110,.6)}.pkin img{display:block;width:100%;height:auto;border:1px solid #ddd;border-radius:8px}.pkin>div{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.pkin b{font:800 15px Nunito,sans-serif;color:#33479C;align-self:center}.pkin p{font:700 14px Nunito,sans-serif;color:#5b5b5b;margin:0 0 10px}' +
    '@media print{@page{size:A4 landscape;margin:4mm}.pkin::backdrop{display:none}body.pkin-on>*:not(.pkin){display:none!important}body.pkin-on{background:#fff!important}.pkin{position:static!important;display:block!important;width:auto;max-width:none;max-height:none;padding:0;overflow:visible;border-radius:0}.pkin>div,.pkin p{display:none!important}.pkin img{border:0;border-radius:0;width:auto;max-width:100%;max-height:200mm;margin:0 auto}}';
  var MAU = { lich: [['Bảng tuần', lichBang], ['Tách cuối tuần', lichTach], ['Theo cô', lichCo]], vp: [['Thanh thời gian', vpThanh], ['Theo người', vpNguoi], ['Cột giờ', vpCot]] };
  /* logo Peekaboo chìm giữa trang, nằm sẵn trong ảnh nên Lưu ảnh, Gửi nhóm và In / PDF đều có */
  function logoChim(c, g) { if (!g) return c; var x = c.getContext('2d'), w = W * .62, h = w * g.height / g.width; x.save(); x.globalAlpha = .08; x.translate(W / 2, H / 2); x.rotate(-Math.PI / 9); x.drawImage(g, -w / 2, -h / 2, w, h); x.restore(); return c; }
  function mo(loai, p, file) {
    if (!document.getElementById('pkin-css')) { var s = document.createElement('style'); s.id = 'pkin-css'; s.textContent = CSS; document.head.append(s); }
    var A = [], KEY = 'pk_in_' + loai, chon = 1, url = '', f = null, luot = 0, d = document.createElement('dialog'), bar = document.createElement('div'), hang = document.createElement('div'), img = new Image(), note = document.createElement('p'); try { var cu = localStorage.getItem(KEY); if (cu != null) chon = +cu; } catch (e) {} if (!MAU[loai][chon]) chon = 1;
    function nut(o, t, fn, on) { var b = document.createElement('button'); b.type = 'button'; b.className = 'lc-b' + (on ? ' on' : ''); b.textContent = t; b.onclick = fn; o.append(b); return b; }
    function ve() {
      var l = ++luot; return new Promise(function (r) { logoChim(MAU[loai][chon][1](p, A), A[0]).toBlob(r, 'image/png'); }).then(function (blob) {
        if (l !== luot) return; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(blob); img.src = url;
        try { f = new File([blob], file + '.png', { type: 'image/png' }); if (!navigator.canShare || !navigator.canShare({ files: [f] })) f = null; } catch (e) { f = null; }
        hang.textContent = ''; bar.textContent = ''; var b = document.createElement('b'); b.textContent = 'Mẫu:'; hang.append(b);
        MAU[loai].forEach(function (m, i) { nut(hang, m[0], function () { chon = i; try { localStorage.setItem(KEY, i); } catch (e) {} ve(); }, i === chon).setAttribute('aria-pressed', String(i === chon)); });
        if (f) nut(bar, '📤 Gửi nhóm', function () { navigator.share({ files: [f] }).catch(function () {}); }, true);
        nut(bar, '⬇ Lưu ảnh', function () { var a = document.createElement('a'); a.href = url; a.download = file + '.png'; a.click(); }, !f); nut(bar, '🖨 In / PDF', function () { window.print(); }); nut(bar, 'Đóng', function () { d.close(); });
        note.textContent = f ? 'Bấm Gửi nhóm rồi chọn Zalo, hoặc lưu ảnh về máy.' : 'Lưu ảnh rồi gửi vào nhóm Zalo, hoặc in ra giấy A4 ngang.';
      });
    }
    return Promise.all([700, 800, 900].map(function (w) { return document.fonts.load(w + ' 30px Nunito', 'Lịch dạy ỆẾỮ'); }).concat(['assets/home/logo.png', 'cambridge/assets/mascot/glasses.png', 'theme/boo/ta.png'].map(function (u, i) { return new Promise(function (r) { var g = new Image(); g.onload = function () { A[i] = g; r(); }; g.onerror = r; g.src = root + u; }); }))).then(ve).then(function () {
      d.className = 'pkin'; img.alt = 'Lịch tuần để in hoặc gửi nhóm';
      d.onclose = function () { luot++; document.body.classList.remove('pkin-on'); d.remove(); URL.revokeObjectURL(url); }; d.append(hang, bar, note, img); document.body.append(d); document.body.classList.add('pkin-on'); d.showModal();
    });
  }
  window.PKIn = { lich: function (p) { return mo('lich', p, 'Lich-day-' + p.days[0]); }, vp: function (p) { return mo('vp', p, 'Lich-van-phong-' + p.days[0]); } };
})();
