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
  function khung(H, ten, days, A) {
    var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d'); x.textBaseline = 'alphabetic'; x.fillStyle = '#fffaf0'; x.fillRect(0, 0, W, H);
    /* đầu trang vàng nhạt, mép dưới lượn sóng */
    x.fillStyle = '#ffeda8'; x.beginPath(); x.moveTo(0, 0); x.lineTo(W, 0); x.lineTo(W, 140); for (var i = 0; i < 20; i++) { var a = W - i * W / 20; x.quadraticCurveTo(a - W / 40, 176, a - W / 20, 140); } x.closePath(); x.fill();
    if (A[0]) x.drawImage(A[0], M, 22, 100 * A[0].width / A[0].height, 100);
    chu(x, ten, 0, 98, W, 72, 900, XANH, true); font(x, 72, 900); var w = x.measureText(ten).width; if (A[1]) { var g = 128 * A[1].width / A[1].height; x.drawImage(A[1], W / 2 + w / 2 + 24, 8, g, 128); }
    font(x, 46, 900); var t = dm(days[0]) + ' – ' + dm(days[6]) + '/' + nam(days[6]), tw = x.measureText(t).width; o(x, W - M - tw - 52, 34, tw + 52, 76, 38, '#fff'); x.fillStyle = '#c2455a'; x.textAlign = 'left'; x.fillText(t, W - M - tw - 26, 88);
    return { c: c, x: x };
  }
  function dauNgay(x, days, x0, cw, y, nghi) { days.forEach(function (d, i) { var a = x0 + i * cw, z = i > 4; o(x, a + 4, y, cw - 8, 84, 14, nghi && nghi[d] != null ? '#dedede' : z ? '#ffd3dd' : '#d5e6fd'); chu(x, TH[dow(d)] + '  ' + dm(d), a, y + 55, cw, 36, 900, z ? '#a5324d' : '#2b4a86', true); }); }

  /* lịch dạy: hàng = ca, cột = ngày; ca không có lớp nào trong tuần thì bỏ */
  function veLich(p, A) {
    var x0 = M + 150, cw = (W - M - x0) / 7, OH = 74, y = 200 + 84 + 14;
    var R = p.ca.map(function (ca) { var a = p.days.map(function (d) { return p.lop(d, ca); }); return { ca: ca, a: a, n: Math.max.apply(null, a.map(function (z) { return z.length; })) }; }).filter(function (r) { return r.n; });
    var H = y + R.reduce(function (s, r) { return s + r.n * (OH + 6) + 22; }, 0) + 70, k = khung(H, 'LỊCH DẠY', p.days, A), x = k.x, gv = {};
    dauNgay(x, p.days, x0, cw, 200, p.nghi);
    R.forEach(function (r) {
      var h = r.n * (OH + 6) + 8, g = r.ca.gio.split(' - '); o(x, M, y, 138, h - 4, 14, '#fff0b5'); chu(x, g[0], M, y + h / 2, 138, 38, 900, '#c2455a', true); chu(x, g[1] || '', M, y + h / 2 + 36, 138, 28, 800, '#7a6a35', true);
      p.days.forEach(function (d, i) {
        var a = x0 + i * cw + 4, w = cw - 8; o(x, a, y, w, h - 4, 14, p.nghi[d] != null ? '#ececec' : '#ffffff');
        r.a[i].forEach(function (c, j) {
          var q = lcParse(c.t), b = y + 4 + j * (OH + 6), m = q.off ? '#dcdcdc' : p.mau(q), ph = c.p.trim(), pw = ph ? 56 : 0, ten = q.ten || q.one.replace(/\s*-\s*MS.*$/i, ''); if (q.gv && !q.off) gv[p.show(q.gv)] = m;
          o(x, a + 4, b, w - 8, OH, 10, m); if (ph) { o(x, a + w - 8 - pw, b + 6, pw, 32, 16, '#fff'); chu(x, ph, a + w - 8 - pw, b + 31, pw, 26, 900, NAVY, true); }
          var t = chu(x, (q.hs ? q.hs + '_' : '') + ten + (q.n ? ' [' + q.n + ']' : ''), a + 14, b + 32, w - 30 - pw, 29, 900, q.off ? '#777' : '#111');
          if (q.off) { x.fillRect(a + 14, b + 22, t, 3); }
          var d2 = q.off ? 'OFF · ' + q.why : [q.gv ? p.show(q.gv) : '', q.cd].filter(Boolean).join(' · '), tag = !q.off && q.test ? 'TEST' + (q.ta ? ' ' + q.ta : '') : !q.off && q.ta ? '+ ' + q.ta : '', tw = 0;
          if (tag) { font(x, 21, 900); tw = Math.min(x.measureText(tag).width + 16, w * .5); o(x, a + w - 8 - tw, b + 42, tw, 28, 14, q.test ? '#ff9fae' : '#fff'); chu(x, tag, a + w - 8 - tw, b + 64, tw, 21, 900, q.test ? '#6d1226' : '#2b4a86', true); }
          chu(x, d2, a + 14, b + 62, w - 32 - tw, 23, 800, q.off ? '#a11d0c' : '#222');
        });
        if (p.nghi[d] != null && !r.a[i].length) chu(x, 'NGHỈ', a, y + h / 2 + 8, w, 34, 900, '#777', true);
      });
      y += r.n * (OH + 6) + 22;
    });
    var a = M; Object.keys(gv).forEach(function (n) { o(x, a, y + 8, 34, 34, 6, gv[n]); font(x, 27, 800); x.fillStyle = NAVY; x.textAlign = 'left'; x.fillText(n, a + 44, y + 35); a += 44 + x.measureText(n).width + 40; });
    return k.c;
  }
  /* lịch văn phòng: thanh thời gian như trên web; mỗi ngày một khung, mỗi người một hàng */
  function veVp(p, A) {
    var RH = 50, LO = 450, HI = 1275, xn = M + 250, x0 = xn + 190, w = W - M - 24 - x0, y = 250, n = p.ten.length, KH = n * RH + 24, pm = function (t) { return +t.slice(0, 2) * 60 + +t.slice(3); }, ng = function (t) { return +t.slice(0, 2) + 'h' + (t.slice(3) === '00' ? '' : t.slice(3)); }, px = function (m) { return x0 + (m - LO) / (HI - LO) * w; };
    var k = khung(y + 7 * (KH + 14) + 30, 'LỊCH VĂN PHÒNG', p.days, A), x = k.x, h;
    for (h = 8; h <= 21; h++) chu(x, h + 'h', px(h * 60) - 50, 232, 100, 28, 900, '#8a7a48', true);
    p.days.forEach(function (d, i) {
      var z = i > 4; o(x, M, y, W - 2 * M, KH, 24, '#fff'); o(x, M, y, 226, KH, 24, z ? '#ffd3dd' : '#d5e6fd'); chu(x, TH[dow(d)], M + 14, y + KH / 2 + 2, 198, 42, 900, z ? '#a5324d' : '#2b4a86', true); chu(x, dm(d), M, y + KH / 2 + 46, 226, 36, 800, z ? '#a5324d' : '#2b4a86', true);
      x.fillStyle = '#f0ebdc'; for (h = 8; h <= 21; h++) x.fillRect(px(h * 60) - 1, y + 10, 2, KH - 20);
      p.ten.forEach(function (t, j) {
        var c = p.o(d, t), m = p.mau(t), b = y + 12 + j * RH; chu(x, p.show(t).replace(' (TA)', ''), xn, b + 35, 176, 30, 900, m[1]); if (!c) return;
        if (c.off != null) { o(x, x0, b + 5, w, RH - 10, 14, '#f0f0f0'); chu(x, 'OFF · ' + c.off, x0, b + 34, w, 26, 800, '#777', true); return; }
        c.g.forEach(function (g) { var a = px(pm(g[0])), e = px(g[1] ? pm(g[1]) : pm(g[0]) + 60); o(x, a, b + 4, e - a, RH - 8, 16, m[0]); if (g[1] && e - a < 170) { chu(x, ng(g[0]), a, b + 23, e - a, 21, 900, m[1], true); chu(x, ng(g[1]), a, b + 42, e - a, 21, 900, m[1], true); } else chu(x, ng(g[0]) + ' – ' + (g[1] ? ng(g[1]) : '?'), a + 4, b + 35, e - a - 8, 28, 900, m[1], true); });
      });
      y += KH + 14;
    });
    return k.c;
  }

  var CSS = '.pkin{border:0;border-radius:20px;padding:16px;width:min(1200px,calc(100vw - 20px));max-height:calc(100vh - 20px);overflow:auto;box-sizing:border-box}.pkin::backdrop{background:rgba(31,45,110,.6)}.pkin img{display:block;width:100%;height:auto;border:1px solid #ddd;border-radius:8px}.pkin>div{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.pkin p{font:700 14px Nunito,sans-serif;color:#5b5b5b;margin:0 0 10px}' +
    '@media print{@page{size:A4 landscape;margin:6mm}body.pkin-on>*:not(.pkin){display:none!important}body.pkin-on{background:#fff!important}.pkin{position:static!important;display:block!important;width:auto;max-width:none;max-height:none;padding:0;overflow:visible;border-radius:0}.pkin>div,.pkin p{display:none!important}.pkin img{border:0;border-radius:0;width:auto;max-width:100%;max-height:196mm;margin:0 auto}}';
  function mo(ve, p, file) {
    if (!document.getElementById('pkin-css')) { var s = document.createElement('style'); s.id = 'pkin-css'; s.textContent = CSS; document.head.append(s); }
    var A = [], doi = [700, 800, 900].map(function (w) { return document.fonts.load(w + ' 30px Nunito', 'Lịch dạy ỆẾỮ'); }).concat(['assets/home/logo.png', 'cambridge/assets/mascot/glasses.png'].map(function (u, i) { return new Promise(function (r) { var g = new Image(); g.onload = function () { A[i] = g; r(); }; g.onerror = r; g.src = root + u; }); }));
    return Promise.all(doi).then(function () { var c = ve(p, A); return new Promise(function (r) { c.toBlob(r, 'image/png'); }); }).then(function (blob) {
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
