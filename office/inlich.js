/* 🖨 IN / GỬI LỊCH: vẽ lịch tuần thành một ảnh ngang (gần khổ A4) để gửi nhóm Zalo, lưu ảnh hoặc in ra PDF.
   PKIn.lich({ days, ca, lop, mau, show, nghi }) · PKIn.vp({ days, ten, o, mau, show }) */
(function () {
  var TH = ['CHỦ NHẬT', 'THỨ 2', 'THỨ 3', 'THỨ 4', 'THỨ 5', 'THỨ 6', 'THỨ 7'], W = 2800, M = 40, NAVY = '#22264A', XANH = '#33479C', root = (document.currentScript.src || '').replace(/office\/[^\/]*$/, '');
  function dm(d) { return +d.slice(8) + '/' + +d.slice(5, 7); }
  function dow(d) { return new Date(d + 'T00:00:00Z').getUTCDay(); }
  function nam(d) { return d.slice(0, 4); }
  function font(x, co, day) { x.font = (day || 700) + ' ' + co + 'px Nunito, sans-serif'; }
  function o(x, a, b, w, h, r, mau) { x.fillStyle = mau; x.beginPath(); x.roundRect ? x.roundRect(a, b, w, h, r) : x.rect(a, b, w, h); x.fill(); }
  /* chữ vừa bề ngang: thu nhỏ dần, quá nhỏ thì cắt bớt */
  function chu(x, t, a, b, rong, co, day, mau, giua) { var c = co; font(x, c, day); while (c > co * .72 && x.measureText(t).width > rong) font(x, --c, day); while (t.length > 2 && x.measureText(t).width > rong) t = t.replace(/.…?$/, '…'); x.fillStyle = mau; x.textAlign = giua ? 'center' : 'left'; x.fillText(t, giua ? a + rong / 2 : a, b); return x.measureText(t).width; }
  function toi(h) { var n = parseInt(String(h).slice(1), 16) || 0; return ((n >> 16) * 299 + (n >> 8 & 255) * 587 + (n & 255) * 114) / 1000 < 140; }
  function nhat(h, k) { var n = parseInt(String(h).slice(1), 16) || 0; return 'rgb(' + [n >> 16, n >> 8 & 255, n & 255].map(function (v) { return Math.round(v + (255 - v) * k); }).join(',') + ')'; }

  /* màu quá nhạt (xanh nhạt của V.Anh) thì đậm lên cho vạch ca dễ thấy */
  function dam(h) { var n = parseInt(String(h).slice(1), 16) || 0, a = [n >> 16, n >> 8 & 255, n & 255], k = Math.min.apply(null, a) > 170 ? .68 : 1; return 'rgb(' + a.map(function (v) { return Math.round(v * k); }).join(',') + ')'; }

  function khung(H, ten, days, logo) {
    var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d'); x.textBaseline = 'alphabetic'; x.fillStyle = '#fff'; x.fillRect(0, 0, W, H);
    o(x, 0, 0, W, 150, 0, '#FFD204'); if (logo) x.drawImage(logo, M, 27, 96 * logo.width / logo.height, 96);
    chu(x, ten, 0, 98, W, 68, 900, XANH, true); font(x, 46, 900); x.fillStyle = '#b5301c'; x.textAlign = 'right'; x.fillText(dm(days[0]) + ' – ' + dm(days[6]) + '/' + nam(days[6]), W - M, 95);
    return { c: c, x: x };
  }
  function dauNgay(x, days, x0, cw, y, nghi) { days.forEach(function (d, i) { var a = x0 + i * cw, z = i > 4; o(x, a + 4, y, cw - 8, 84, 14, nghi && nghi[d] != null ? '#9a9a9a' : z ? '#c4472b' : XANH); chu(x, TH[dow(d)] + '  ' + dm(d), a, y + 55, cw, 36, 900, '#fff', true); }); }

  /* lịch dạy: hàng = ca, cột = ngày; ca không có lớp nào trong tuần thì bỏ */
  function veLich(p, logo) {
    var x0 = M + 150, cw = (W - M - x0) / 7, OH = 74, y = 180 + 84 + 14;
    var R = p.ca.map(function (ca) { var a = p.days.map(function (d) { return p.lop(d, ca); }); return { ca: ca, a: a, n: Math.max.apply(null, a.map(function (z) { return z.length; })) }; }).filter(function (r) { return r.n; });
    var H = y + R.reduce(function (s, r) { return s + r.n * (OH + 6) + 22; }, 0) + 70, k = khung(H, 'LỊCH DẠY', p.days, logo), x = k.x, gv = {};
    dauNgay(x, p.days, x0, cw, 180, p.nghi);
    R.forEach(function (r) {
      var h = r.n * (OH + 6) + 8, g = r.ca.gio.split(' - '); o(x, M, y, 138, h - 4, 14, '#ffd966'); chu(x, g[0], M, y + h / 2, 138, 38, 900, '#a11d0c', true); chu(x, g[1] || '', M, y + h / 2 + 36, 138, 28, 800, '#5b4a10', true);
      p.days.forEach(function (d, i) {
        var a = x0 + i * cw + 4, w = cw - 8; o(x, a, y, w, h - 4, 14, p.nghi[d] != null ? '#e9e9e9' : '#f6f4ea');
        r.a[i].forEach(function (c, j) {
          var q = lcParse(c.t), b = y + 4 + j * (OH + 6), m = q.off ? '#dcdcdc' : p.mau(q), ph = c.p.trim(), pw = ph ? 56 : 0, ten = q.ten || q.one.replace(/\s*-\s*MS.*$/i, ''); if (q.gv && !q.off) gv[p.show(q.gv)] = m;
          o(x, a + 4, b, w - 8, OH, 10, m); if (ph) { o(x, a + w - 8 - pw, b + 6, pw, 32, 8, '#fff'); chu(x, ph, a + w - 8 - pw, b + 31, pw, 26, 900, NAVY, true); }
          var t = chu(x, ten + (q.n ? ' [' + q.n + ']' : ''), a + 14, b + 32, w - 30 - pw, 29, 900, q.off ? '#777' : '#111');
          if (q.off) { x.fillRect(a + 14, b + 22, t, 3); }
          var d2 = q.off ? 'OFF · ' + q.why : [q.gv ? p.show(q.gv) : '', q.cd].filter(Boolean).join(' · '), tag = !q.off && q.test ? 'TEST' + (q.ta ? ' ' + q.ta : '') : !q.off && q.ta ? '+ ' + q.ta : '', tw = 0;
          if (tag) { font(x, 21, 900); tw = Math.min(x.measureText(tag).width + 16, w * .5); o(x, a + w - 8 - tw, b + 42, tw, 28, 7, q.test ? '#c4261a' : NAVY); chu(x, tag, a + w - 8 - tw, b + 64, tw, 21, 900, '#fff', true); }
          chu(x, d2, a + 14, b + 62, w - 32 - tw, 23, 800, q.off ? '#a11d0c' : '#222');
        });
        if (p.nghi[d] != null && !r.a[i].length) chu(x, 'NGHỈ', a, y + h / 2 + 8, w, 34, 900, '#777', true);
      });
      y += r.n * (OH + 6) + 22;
    });
    var a = M; Object.keys(gv).forEach(function (n) { o(x, a, y + 8, 34, 34, 6, gv[n]); font(x, 27, 800); x.fillStyle = NAVY; x.textAlign = 'left'; x.fillText(n, a + 44, y + 35); a += 44 + x.measureText(n).width + 40; });
    return k.c;
  }
  /* lịch văn phòng: hàng = nhân viên, cột = ngày; trong ô có giờ vào, giờ ra và vạch cho thấy ca nằm ở đâu trong ngày */
  function veVp(p, logo) {
    var x0 = M + 300, cw = (W - M - x0) / 7, y = 180 + 84 + 14, pm = function (t) { return +t.slice(0, 2) * 60 + +t.slice(3); };
    var R = p.ten.map(function (n) { var a = p.days.map(function (d) { return p.o(d, n); }), k = Math.max.apply(null, [2].concat(a.map(function (c) { return c ? c.g.length : 0; }))); return { n: n, a: a, h: k * 56 + 76 }; });
    var H = y + R.reduce(function (s, r) { return s + r.h + 14; }, 0) + 60, k = khung(H, 'LỊCH VĂN PHÒNG', p.days, logo), x = k.x; dauNgay(x, p.days, x0, cw, 180);
    R.forEach(function (r) {
      var m = p.mau(r.n); o(x, M, y, 288, r.h, 16, m); chu(x, p.show(r.n), M + 10, y + r.h / 2 + 16, 268, 46, 900, toi(m) ? '#fff' : '#111', true);
      p.days.forEach(function (d, i) {
        var c = r.a[i], a = x0 + i * cw + 4, w = cw - 8, co = c && c.g.length && c.off == null; o(x, a, y, w, r.h, 14, co ? nhat(m, .72) : '#f6f4ea');
        if (c && c.off != null) { chu(x, 'OFF', a, y + r.h / 2, w, 40, 900, '#a11d0c', true); chu(x, c.off, a + 8, y + r.h / 2 + 38, w - 16, 26, 700, '#777', true); return; }
        if (!co) { chu(x, '–', a, y + r.h / 2 + 12, w, 36, 700, '#8a8a8a', true); return; }
        var y1 = y + (r.h - 40 - c.g.length * 56) / 2 + 42; c.g.forEach(function (g, j) { chu(x, g[0] + ' – ' + (g[1] || '?'), a + 8, y1 + j * 56, w - 16, 42, 900, '#111', true); });
        o(x, a + 16, y + r.h - 32, w - 32, 16, 8, '#fff'); c.g.forEach(function (g) { if (!g[1]) return; var s = (pm(g[0]) - 450) / 825, e = (pm(g[1]) - 450) / 825; o(x, a + 16 + s * (w - 32), y + r.h - 32, (e - s) * (w - 32), 16, 6, dam(m)); });
      });
      y += r.h + 14;
    });
    chu(x, 'Vạch dưới mỗi ô: ca nằm ở khoảng nào trong ngày, từ 7:30 đến 21:15.', M, y + 32, W - 2 * M, 26, 700, '#5b5b5b');
    return k.c;
  }

  var CSS = '.pkin{border:0;border-radius:20px;padding:16px;width:min(1200px,calc(100vw - 20px));max-height:calc(100vh - 20px);overflow:auto;box-sizing:border-box}.pkin::backdrop{background:rgba(31,45,110,.6)}.pkin img{display:block;width:100%;height:auto;border:1px solid #ddd;border-radius:8px}.pkin>div{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.pkin p{font:700 14px Nunito,sans-serif;color:#5b5b5b;margin:0 0 10px}' +
    '@media print{@page{size:A4 landscape;margin:6mm}body.pkin-on>*:not(.pkin){display:none!important}body.pkin-on{background:#fff!important}.pkin{position:static!important;display:block!important;width:auto;max-width:none;max-height:none;padding:0;overflow:visible;border-radius:0}.pkin>div,.pkin p{display:none!important}.pkin img{border:0;border-radius:0;width:auto;max-width:100%;max-height:196mm;margin:0 auto}}';
  function mo(ve, p, file) {
    if (!document.getElementById('pkin-css')) { var s = document.createElement('style'); s.id = 'pkin-css'; s.textContent = CSS; document.head.append(s); }
    var logo = new Image(), doi = [700, 800, 900].map(function (w) { return document.fonts.load(w + ' 30px Nunito', 'Lịch dạy ỆẾỮ'); }).concat([new Promise(function (r) { logo.onload = function () { r(); }; logo.onerror = function () { logo = null; r(); }; logo.src = root + 'assets/home/logo.png'; })]);
    return Promise.all(doi).then(function () { var c = ve(p, logo); return new Promise(function (r) { c.toBlob(r, 'image/png'); }); }).then(function (blob) {
      var url = URL.createObjectURL(blob), d = document.createElement('dialog'), bar = document.createElement('div'), img = new Image(), note = document.createElement('p'), f = null; d.className = 'pkin'; img.src = url; img.alt = 'Lịch tuần để in hoặc gửi nhóm';
      try { f = new File([blob], file + '.png', { type: 'image/png' }); if (!navigator.canShare || !navigator.canShare({ files: [f] })) f = null; } catch (e) { f = null; }
      function nut(t, fn, on) { var b = document.createElement('button'); b.type = 'button'; b.className = 'lc-b' + (on ? ' on' : ''); b.textContent = t; b.onclick = fn; bar.append(b); }
      if (f) nut('📤 Gửi nhóm', function () { navigator.share({ files: [f] }).catch(function () {}); }, true);
      nut('⬇ Lưu ảnh', function () { var a = document.createElement('a'); a.href = url; a.download = file + '.png'; a.click(); }, !f); nut('🖨 In / PDF', function () { window.print(); }); nut('Đóng', function () { d.close(); });
      note.textContent = f ? 'Bấm Gửi nhóm rồi chọn Zalo, hoặc lưu ảnh về máy.' : 'Lưu ảnh rồi gửi vào nhóm Zalo, hoặc in ra giấy A4 ngang.';
      d.onclose = function () { document.body.classList.remove('pkin-on'); d.remove(); URL.revokeObjectURL(url); }; d.append(bar, note, img); document.body.append(d); document.body.classList.add('pkin-on'); d.showModal();
    });
  }
  window.PKIn = { lich: function (p) { return mo(veLich, p, 'Lich-day-' + p.days[0]); }, vp: function (p) { return mo(veVp, p, 'Lich-van-phong-' + p.days[0]); } };
})();
