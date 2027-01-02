/* 📄 Thông báo học phí gửi phụ huynh, nhất là bé vào lớp giữa khoá (mẫu cô gửi 29/12/2026). Mở từ thẻ của bé và ngay sau khi thêm bé (office/center.js).
   PKHp.mo(o): o = { ten: 'BẢO NGỌC', lop: 'MOVERS B19', cap: 'MOVERS', tong: 30, hp, giam, tl, tru, ngay, kg: ngày khai giảng, nd: chữ đã sửa tay ('' = theo mẫu),
     dem(ngay) → Promise {tru, kg} đếm buổi trên Lịch dạy, ng: ô Người sửa (hoặc null), luu(vao, phi) → Promise trả lời của hs_vgk, xong(j) }
   Chuyển lớp giữa khoá (o.cl): cl = { lop: lớp cũ, tong, tru: buổi lớp cũ đã học trước khi bé vào, hoc: buổi lớp cũ đã học tới ngày chuyển, hp: học phí bé phải đóng ở lớp cũ (không tính sách), no: còn nợ lớp cũ, du: tiền dư }
     Tiền dư = số buổi còn lại × giá một buổi bé đã đóng − còn nợ lớp cũ; sách lớp cũ không hoàn. Cần đóng = học phí lớp mới − các buổi lớp mới đã học − tiền dư + sách.
     Kèm gia: [niêm yết, ưu đãi], demCu(ngay): đếm buổi lớp cũ, ck: tên bé trong nội dung chuyển khoản, nut: chữ nút lưu
   Một bản chữ dùng cho cả tin Zalo, ảnh và tờ in; bấm ✏️ Sửa nội dung để gõ lại tuỳ ý. Ảnh vẽ bằng canvas trên máy người dùng, logo chìm vẽ sẵn trong ảnh. */
(function () {
  var here = (document.currentScript.src || '').replace(/[^\/]*$/, '');
  var CSS = '.pkhp{border:0;border-radius:22px;padding:18px;width:min(1060px,calc(100vw - 16px));max-height:calc(100dvh - 16px);overflow:auto;box-sizing:border-box;background:#fff;color:#22264A;font:700 15.5px/1.45 Nunito,sans-serif}.pkhp::backdrop{background:rgba(31,45,110,.6)}.pkhp *{box-sizing:border-box}.pkhp [hidden]{display:none!important}.pkhp h3{margin:0 0 12px;font:800 23px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C}' +
    '.pkhp-2{display:grid;grid-template-columns:minmax(300px,380px) minmax(0,1fr);gap:20px;align-items:start}.pkhp-2>div:last-child{position:sticky;top:0}.pkhp-2>div:last-child img{display:block;width:100%;border:1px solid #c9cde0;border-radius:6px;min-height:200px}' +
    '.pkhp label{display:block;margin:0 0 10px;font-size:14px;color:#5B5F80;min-width:0}.pkhp label :is(input,select){display:block;width:100%;min-width:0;height:44px;margin-top:3px;padding:0 12px;border:2px solid #C9CEE3;border-radius:12px;background:#fff;color:#22264A;font:800 16px Nunito,sans-serif}.pkhp-h{display:grid;grid-template-columns:1fr 1fr;gap:0 10px}' +
    '.pkhp-i{background:#FFF0D2;color:#6B3F00;border-radius:14px;padding:9px 13px;margin:0 0 12px}.pkhp-t{display:flex;justify-content:space-between;font:800 20px/1.3 "Baloo 2",Nunito,sans-serif;color:#33479C;border-top:3px solid #33479C;padding:8px 0;margin-bottom:8px}' +
    '.pkhp textarea{display:block;width:100%;height:420px;margin:3px 0 10px;padding:12px;border:2px solid #33479C;border-radius:14px;font:600 15.5px/1.5 Nunito,sans-serif;color:#22264A;resize:vertical}' +
    '.pkhp-b{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px}.pkhp button{border:2px solid #33479C;background:#33479C;color:#fff;border-radius:14px;min-height:44px;padding:0 15px;font:900 15px Nunito,sans-serif;cursor:pointer}.pkhp button.g{background:#fff;color:#33479C}.pkhp button.y{background:#FFDF5A;color:#22264A}.pkhp button:disabled{opacity:.55;cursor:default}.pkhp :is(button,input,select,textarea):focus-visible{outline:3px solid #0984e3;outline-offset:2px}.pkhp-m{min-height:22px;margin:0;font-weight:800;color:#0b7a5e}.pkhp-m.x{color:#b3261e}' +
    '.pkhp-in{display:none}@media(max-width:800px){.pkhp{padding:14px}.pkhp-2{grid-template-columns:minmax(0,1fr)}.pkhp-2>div:last-child{position:static}}' +
    '@media print{@page{size:A4 portrait;margin:0}body.pkhp-on>*:not(.pkhp-in){display:none!important}body.pkhp-on{background:#fff!important;margin:0!important;padding:0!important}html:has(body.pkhp-on)>img.pk-wm.pk-wm{display:none!important}.pkhp-in{display:block!important;margin:0 auto;max-width:210mm;max-height:296mm;width:auto;height:auto}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (a[x] != null) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { if (c != null) e.append(c); }); return e; }
  var so = function (n) { return Number(n || 0).toLocaleString('vi-VN'); }, dm = function (s) { return s ? +s.slice(8) + '/' + +s.slice(5, 7) : ''; };
  var kd = function (s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D'); };

  /* ---------- chuyển lớp giữa khoá ---------- */
  function clCon(c) { return Math.max(0, c.tong - Math.max(c.hoc, c.tru || 0)); }
  function clGia(c) { return c.hp / Math.max(1, c.tong - (c.tru || 0)); }
  function clDu(c) { return Math.round(clCon(c) * clGia(c) / 1000) * 1000 - (c.no || 0); }
  function duOf(o) { return o.cl ? o.cl.du : 0; }
  function can(o) { return o.hp - o.giam - duOf(o) + o.tl; }   /* âm = bé còn dư sau khi đóng khoá mới */
  function bt(b, t) { var g = t / b; return b && g % 1 === 0 ? ' (' + b + ' × ' + so(g) + ')' : ''; }
  function dongCK(o) { return ['Phụ huynh có thể đóng tiền mặt trực tiếp tại trung tâm địa chỉ số 85, Hoàng Hoa Thám, Phường Phú Lợi, TP Hồ Chí Minh hoặc chuyển khoản qua số tài khoản:', '', 'Thông tin chuyển khoản:', 'CÔNG TY TNHH GIÁO DỤC PEEKABOO', 'Ngân hàng: Vietcombank', 'Số tài khoản: 1072457979',
      'Nội dung chuyển khoản: Hoc phi ' + kd(o.ck || o.ten) + ' ' + kd(o.lop), '', 'Sau khi hoàn tất chuyển khoản, Quý phụ huynh vui lòng gửi hình ảnh giao dịch qua Zalo của trung tâm để được xác nhận.', '', 'Peekaboo xin cảm ơn^^']; }
  /* mẫu chuyển lớp cô gửi 2/1/2027 */
  function mauCl(o) {
    var c = o.cl, n = clCon(c), k = can(o), hoc = o.hp - o.giam - c.du, ve = ['THÔNG BÁO HỌC PHÍ LỚP ' + o.lop, ''];
    ve.push((o.kg ? 'Lớp ' + o.lop + ' khai giảng ngày ' + dm(o.kg) + '. ' : '') + o.ten + ' chuyển qua lớp mới từ ngày ' + dm(o.ngay) + ', lớp cũ ' + c.lop + ' con tham gia được ' + Math.max(0, c.hoc - (c.tru || 0)) + ' buổi, còn lại ' + n + ' buổi' + (n ? ', vì vậy trung tâm trừ học phí ' + n + ' buổi là ' + so(c.du + (c.no || 0)) : '') + '.' + (c.no > 0 ? ' Học phí lớp cũ còn chưa đóng là ' + so(c.no) + ', nên ' + (c.du >= 0 ? 'học phí dư của con là ' + so(c.du) : 'con cần đóng thêm cho lớp cũ ' + so(-c.du)) + '.' : ''));
    ve.push('Học phí ' + (o.gia && o.hp === o.gia[0] ? 'niêm yết ' : '') + 'cho cấp độ ' + o.cap + ' là ' + so(o.hp) + ' cho lộ trình học ' + o.tong + ' buổi.' + (o.tru ? ' Lớp mới đã học ' + o.tru + ' buổi trước khi con vào, trung tâm trừ học phí ' + o.tru + ' buổi là ' + so(o.giam) + '.' : ''));
    ve.push(o.tl ? 'Khóa này con cần tài liệu là ' + so(o.tl) + '.' : 'Khóa này con tiếp tục sử dụng tài liệu.');
    ve.push('Vậy học phí của con được tính như sau: ' + so(o.hp) + (o.giam ? ' - ' + so(o.giam) : '') + (c.du ? (c.du > 0 ? ' - ' : ' + ') + so(Math.abs(c.du)) : '') + ' = ' + so(hoc), '');
    ve.push('Vậy tổng học phí' + (o.tl ? ' và tài liệu' : '') + ' của con là: ' + so(Math.max(0, k)));
    if (k < 0) ve.push('Con không cần đóng thêm, học phí còn dư là ' + so(-k) + '.');
    return ve.concat('', k > 0 ? dongCK(o) : ['Peekaboo xin cảm ơn^^']).join('\n');
  }

  /* chữ theo đúng mẫu của cô */
  function mau(o) {
    if (o.cl) return mauCl(o);
    var k = Math.max(0, o.hp - o.giam + o.tl), ve = [];
    ve.push('THÔNG BÁO HỌC PHÍ LỚP ' + o.lop, '', 'Học phí niêm yết cho cấp độ ' + o.cap + ' là ' + so(o.hp) + ' cho lộ trình học ' + o.tong + ' buổi.');
    if (o.tl) ve.push('Khóa này con cần tài liệu là ' + so(o.tl) + '.');
    var a = [o.kg ? 'Lớp ' + o.lop + ' khai giảng ngày ' + dm(o.kg) + '.' : '', o.ngay ? o.ten + ' bắt đầu tham gia lớp từ ngày ' + dm(o.ngay) + (o.tru ? ' sau các bạn ' + o.tru + ' buổi, Peekaboo trừ học phí ' + o.tru + ' buổi là ' + so(o.giam) : '') + '.' : '', !o.tru && o.giam ? 'Peekaboo giảm học phí cho con ' + so(o.giam) + '.' : ''].filter(Boolean).join(' ');
    ve.push(a, 'Vậy tổng học phí của con là: ' + so(k), '');
    ve = ve.concat(dongCK(o));
    return ve.join('\n');
  }

  /* mã VietQR của tài khoản trung tâm (cùng tài khoản với phieu/qr-vcb.png), kèm sẵn số tiền và nội dung */
  function vietQr(tien, nd) {
    var t = function (m, v) { return m + ('0' + v.length).slice(-2) + v; }, c = 0xFFFF;
    nd = kd(nd || '').replace(/[^\w .-]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 50);
    var s = t('00', '01') + t('01', tien ? '12' : '11') + t('38', t('00', 'A000000727') + t('01', t('00', '970436') + t('01', '1072457979')) + t('02', 'QRIBFTTA')) + t('53', '704') + (tien ? t('54', String(tien)) : '') + t('58', 'VN') + (nd ? t('62', t('08', nd)) : '') + '6304';
    for (var i = 0; i < s.length; i++) { c ^= s.charCodeAt(i) << 8; for (var b = 0; b < 8; b++) c = (c & 0x8000 ? c << 1 ^ 0x1021 : c << 1) & 0xFFFF; }
    return s + ('000' + c.toString(16).toUpperCase()).slice(-4);
  }

  /* ---------- vẽ ảnh ---------- */
  var san;
  function napQr() { return window.qrcode ? Promise.resolve() : new Promise(function (ok, no) { var x = el('script', { src: here + '../giaovien/pnx/vendor/qrcode.js' }); x.onload = ok; x.onerror = no; document.head.append(x); }); }
  function nap() {
    return san || (san = Promise.all([['PKHP', 'be-vietnam-pro', 500], ['PKHP', 'be-vietnam-pro', 700], ['PKHPB', 'baloo-2', 800]].reduce(function (a, f) {
      return a.concat([['latin', 'U+0000-00FF,U+0131,U+2000-206F,U+20AC,U+2122'], ['vietnamese', 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB']].map(function (s) {
        var x = new FontFace(f[0], 'url(' + here + 'phieu/' + f[1] + '-' + s[0] + '-' + f[2] + '-normal.woff2)', { weight: String(f[2]), unicodeRange: s[1] }); return x.load().then(function () { document.fonts.add(x); });
      }));
    }, []).concat(napQr(), new Promise(function (ok, no) { var i = new Image(); i.onload = function () { ok(i); }; i.onerror = no; i.src = here + '../superkids/assets/logo.png'; }))).then(function (r) { return r[r.length - 1]; }).catch(function (e) { san = null; throw e; }));
  }
  function ve(nd, o) {
    return nap().then(function (logo) {
      var W = 1240, L = 70, R = W - 70, c = document.createElement('canvas'), g = c.getContext('2d'), VIEC = [], y = 0, TIEN = 0;
      var chu = function (n, s) { return n + ' ' + s + 'px PKHP, Arial, sans-serif'; };
      /* tô đậm: số tiền, ngày, tên bé, số tài khoản */
      var DAM = new RegExp('(' + [o.ten.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), '\\d{1,3}(?:\\.\\d{3})+', '\\d{1,2}/\\d{1,2}(?:/\\d{4})?', '\\d{8,}'].filter(Boolean).join('|') + ')', 'g');
      function doan(t, x, x2, s, mau, dam) {
        var tu = []; t.split(DAM).forEach(function (p, i) { p.split(/(\s+)/).forEach(function (w) { if (w) tu.push([w, dam || i % 2 === 1]); }); });
        /* ghép phần chữ dính nhau (không có khoảng trắng ở giữa) thành một cụm để không bị ngắt trước dấu chấm */
        var cum = []; tu.forEach(function (w) { var kt = /^\s+$/.test(w[0]), z = cum[cum.length - 1]; if (!kt && z && !z.kt) z.w.push(w); else cum.push({ kt: kt, w: [w] }); });
        var cao = s * 1.5, X = x; y += cao;
        cum.forEach(function (k) {
          var r = k.w.reduce(function (a, w) { g.font = chu(w[1] ? 700 : 500, s); return a + g.measureText(w[0]).width; }, 0);
          if (!k.kt && X > x && X + r > x2) { X = x; y += cao; } if (k.kt && X === x) return;
          k.w.forEach(function (w) { var f = chu(w[1] ? 700 : 500, s), a = X, b = y; g.font = f; VIEC.push(function () { g.font = f; g.textAlign = 'left'; g.fillStyle = mau || '#22264A'; g.fillText(w[0], a, b); }); X += g.measureText(w[0]).width; });
        });
      }
      function dong(a, b, to) { var s = to ? 38 : 31, h = to ? 78 : 66, Y = y; y += h; VIEC.push(function () { g.fillStyle = to ? '#33479C' : '#22264A'; g.font = chu(to ? 700 : 500, s); g.textAlign = 'left'; g.fillText(a, L, Y + h - 22); g.font = chu(700, s); g.textAlign = 'right'; g.fillText(b, R, Y + h - 22); g.strokeStyle = to ? '#33479C' : '#d5d9ea'; g.lineWidth = to ? 4 : 2; var ky = to ? Y + 6 : Y + h - 2; g.beginPath(); g.moveTo(L, ky); g.lineTo(R, ky); g.stroke(); }); }
      var D = nd.replace(/\r/g, '').split('\n').map(function (t) { return t.trim(); }), i = 0; y = 150;
      while (i < D.length && !D[i]) i++;
      /* dòng đầu là tựa */
      if (i < D.length) (function (t) { var s = 48; do { g.font = '800 ' + s + 'px PKHPB, Arial, sans-serif'; s -= 2; } while (g.measureText(t).width > R - L && s > 24); var f = g.font; y += 86; var Y = y; VIEC.push(function () { g.font = f; g.textAlign = 'center'; g.fillStyle = '#33479C'; g.fillText(t, W / 2, Y); }); y += 22; })(D[i++]);
      for (; i < D.length; i++) {
        var t = D[i], m = t.match(/^(?:Vậy )?(tổng học phí[^:\d]*)[:\s]\s*(\d{1,3}(?:\.\d{3})+)\s*(?:đ|đồng|vnđ)?\s*\.?$/i);
        if (!t) { y += 20; continue; }
        if (m) {
          var k = TIEN = +m[2].replace(/\./g, ''); y += 14;
          if (o.cl && k === Math.max(0, can(o))) {
            var q = o.cl, n = clCon(q), du0 = q.du + (q.no || 0), dau = function (t) { var Y = y + 12; y += 62; VIEC.push(function () { g.fillStyle = '#FFF3C4'; g.fillRect(L, Y, R - L, 48); g.fillStyle = '#33479C'; g.font = chu(700, 28); g.textAlign = 'left'; g.fillText(t, L + 14, Y + 34); }); };
            dau('1. Học phí dư của lớp ' + q.lop); dong('Còn lại ' + n + ' trên ' + q.tong + ' buổi' + bt(n, du0), so(du0) + ' đ'); if (q.no > 0) { dong('Học phí lớp cũ chưa đóng', '−' + so(q.no) + ' đ'); dong(q.du < 0 ? 'Còn thiếu lớp cũ' : 'Học phí dư', so(Math.abs(q.du)) + ' đ'); }
            dau('2. Học phí khóa mới ' + o.lop); dong('Học phí ' + o.tong + ' buổi', so(o.hp) + ' đ'); if (o.giam) dong(o.tru ? 'Trừ ' + o.tru + ' buổi chưa học' + bt(o.tru, o.giam) : 'Giảm học phí', '−' + so(o.giam) + ' đ'); if (q.du) dong(q.du > 0 ? 'Trừ học phí dư lớp cũ' : 'Cộng phần còn thiếu lớp cũ', (q.du > 0 ? '−' : '+') + so(Math.abs(q.du)) + ' đ'); if (o.tl) dong('Học phí cần đóng', so(o.hp - o.giam - q.du) + ' đ');
            dau('3. Tài liệu'); dong(o.tl ? 'Tài liệu khóa mới' : 'Tiếp tục dùng tài liệu cũ', so(o.tl) + ' đ');
          } else if (!o.cl && k === o.hp - o.giam + o.tl) { dong('Học phí ' + o.tong + ' buổi', so(o.hp) + ' đ'); if (o.giam) { var b1 = o.hp / o.tong; dong(o.tru ? 'Trừ ' + o.tru + ' buổi đã qua' + (o.tru * b1 === o.giam && b1 % 1 === 0 ? ' (' + o.tru + ' × ' + so(b1) + ')' : '') : 'Giảm học phí', '−' + so(o.giam) + ' đ'); } if (o.tl) dong('Tài liệu', so(o.tl) + ' đ'); }   /* chữ đã sửa tổng khác số trên phiếu thì chỉ in dòng tổng */
          dong(o.cl ? 'Tổng cần đóng' : 'Tổng học phí của con', m[2] + ' đ', true); y += 8; continue;
        }
        if (/^CÔNG TY TNHH/i.test(t)) {   /* khung tài khoản: từ tên công ty tới dòng trống */
          var Y0 = y + 14, at = VIEC.length, K = []; y = Y0 + 14; for (var j = i; j < D.length && D[j]; j++) K.push(D[j]);
          /* chữ sửa tay sang tài khoản khác thì không in mã QR */
          var nk = (K.join('\n').match(/Nội dung[^:\n]*:\s*(.+)/i) || [])[1], qr = /(^|\D)1072457979(\D|$)/.test(K.join(' ')) && window.qrcode ? window.qrcode(0, 'M') : null, QW = 300; if (qr) { qr.addData(vietQr(TIEN, nk)); qr.make(); }
          for (var dau = true; i < D.length && D[i]; i++, dau = false) doan(D[i].replace(/^([^:]+:\s*)(.+)$/, '$1$2'), L + 32, R - 32 - (qr ? QW + 24 : 0), 31, '', dau || /^Nội dung/i.test(D[i]) && false); i--;
          y += 30; if (qr) { y = Math.max(y, Y0 + QW + 84);
            (function (q, x, t) { VIEC.push(function () { g.fillStyle = '#fff'; g.fillRect(x, t, QW, QW); var n = q.getModuleCount(), o = Math.floor(QW / (n + 6)), d = (QW - o * n) / 2 | 0; g.fillStyle = '#000'; for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (q.isDark(r, c)) g.fillRect(x + d + c * o, t + d + r * o, o, o); g.fillStyle = '#33479C'; g.font = chu(700, 24); g.textAlign = 'center'; g.fillText('Quét mã để chuyển khoản', x + QW / 2, t + QW + 36); }); })(qr, R - 24 - QW, Y0 + 24); }
          (function (a, b) { VIEC.splice(at, 0, function () { g.fillStyle = '#EEF3FF'; g.beginPath(); g.roundRect ? g.roundRect(L, a, R - L, b - a, 22) : g.rect(L, a, R - L, b - a); g.fill(); }); })(Y0, y); y += 6; continue;
        }
        doan(t, L, R, 31); y += 6;
      }
      var H = Math.max(1300, Math.ceil(y + 70)); c.width = W; c.height = H; g = c.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.fillStyle = '#FFDF5A'; g.fillRect(0, 0, W, 148);
      var lh = 92, lw = logo.naturalWidth * lh / logo.naturalHeight; g.drawImage(logo, L, 28, lw, lh); g.font = chu(700, 32); g.textAlign = 'right'; g.fillStyle = '#22264A'; g.fillText('Hotline 0888 545 159', R, 86);
      VIEC.forEach(function (f) { f(); });
      g.save(); g.globalAlpha = .1; g.translate(W / 2, H * .55); g.rotate(-Math.PI / 9); var ww = 860, hh = logo.naturalHeight * ww / logo.naturalWidth; g.drawImage(logo, -ww / 2, -hh / 2, ww, hh); g.restore();
      return c;
    });
  }

  function mo(o) {
    o = Object.assign({ tru: 0, giam: 0, tl: 0, hp: 0, tong: 0, nd: '' }, o); var cl = o.cl, khoa = function () { return [o.tru, o.giam, o.tl].concat(cl ? [o.hp, cl.hoc, cl.du, o.ngay] : []).join('|'); }, cu = o.nut ? '' : khoa(), dmo = !!o.nd, tay = o.nd || '', lan = 0, url = '', blob = null, ten0 = document.title;
    var am = cl && cl.du < 0, cho = 0; var st = el('style', {}, [CSS]), msg = el('p', { class: 'pkhp-m', role: 'status' }), bao = function (t, x) { msg.textContent = t; msg.classList.toggle('x', !!x); };
    var oTien = function (v, nhan) { var i = el('input', { inputmode: 'numeric', autocomplete: 'off', value: so(v), 'aria-label': nhan }); i.addEventListener('input', function () { var k = i.value.replace(/\D/g, '').slice(0, 8); i.value = k ? so(k) : ''; }); return i; }, lay = function (i) { return +i.value.replace(/\D/g, '') || 0; };
    var ngay = el('input', { type: 'date', value: o.ngay }), tru = el('input', { inputmode: 'numeric', autocomplete: 'off', maxlength: 3, value: o.tru }), giam = oTien(o.giam, 'Tiền trừ'), tl = oTien(o.tl, 'Tài liệu'), nhan = function (t, i) { return el('label', {}, [t, i]); };
    /* ô riêng khi chuyển lớp: buổi đã học ở lớp cũ, tiền dư, học phí lớp mới */
    var hoc = cl && el('input', { inputmode: 'numeric', autocomplete: 'off', maxlength: 3, value: cl.hoc }), du = cl && oTien(Math.abs(cl.du), 'Tiền dư lớp cũ'), chuD = el('span', {}, ['Tiền dư lớp cũ']), hp = cl && oTien(o.hp, 'Học phí lớp mới'), chip = cl && o.gia ? el('div', { class: 'pkhp-b' }, [['Niêm yết', 0], ['Ưu đãi', 1]].filter(function (x) { return o.gia[x[1]] > 0; }).map(function (x) { var b = el('button', { type: 'button', class: 'g' }, [x[0] + ' ' + so(o.gia[x[1]])]); b.onclick = function () { hp.value = so(o.gia[x[1]]); theo(); doi(); }; return b; })) : null;
    var tin = el('div', { class: 'pkhp-i', role: 'status' }), tong = el('b'), chuG = el('span', {}, ['Tiền trừ']), lg = el('label', {}, [chuG, giam]);
    var txt = el('textarea', { 'aria-label': 'Nội dung phiếu', spellcheck: 'false' }), lt = el('label', { hidden: '' }, ['Gõ sửa tuỳ ý. Tin Zalo, ảnh và tờ in đều theo chữ này. Dòng đầu là tựa.', txt]);
    var N = function (c, t, f) { var b = el('button', { type: 'button', class: c }, [t]); b.onclick = f; return b; };
    var sua = N('y', '✏️ Sửa nội dung', function () { lt.hidden = !lt.hidden; sua.textContent = lt.hidden ? '✏️ Sửa nội dung' : '✓ Xong phần sửa'; if (!lt.hidden) txt.focus(); }), ml = N('g', '↺ Lấy lại chữ theo mẫu', function () { dmo = false; ml.hidden = true; doi(); }); ml.hidden = !dmo;
    var img = el('img', { alt: 'Phiếu thông báo học phí' });
    var luu = N('', o.nut || '💾 Lưu', function () {
      if (o.ng && !o.ng.ok()) return bao('Chọn tên người sửa trước nhé.', 1);
      var phi = khoa() !== cu; if (!ngay.value) return bao('Chọn ngày vào học nhé.', 1); if (cl && (cho || !o.hp || cl.hoc > cl.tong || hoc.value === '')) return bao(cho ? 'Đang đếm buổi, chờ một chút nhé.' : !o.hp ? 'Điền học phí lớp mới nhé.' : 'Số buổi đã học ở lớp cũ chưa đúng.', 1); if (o.tru >= o.tong || o.giam > o.hp) return bao('Số buổi trừ hoặc tiền trừ chưa đúng.', 1);
      luu.disabled = true; bao('Đang lưu…');
      o.luu({ ngay: ngay.value, tru: o.tru, tong: o.tong, hp: o.hp, giam: o.giam, tl: o.tl, nd: dmo ? txt.value.trim() : '', cl: cl || undefined }, phi).then(function (j) { luu.disabled = false; if (!j.ok) return bao(j.error || 'Chưa lưu được.', 1); cu = khoa(); if (o.nut) { o.nut = ''; luu.textContent = '💾 Lưu'; } bao('✅ Đã lưu.' + (phi ? ' Phải thu của bé: ' + so(j.hs.phai) + ' đ.' : '')); if (o.xong) o.xong(j); }, function () { luu.disabled = false; bao('Không kết nối được, chưa chắc đã lưu. Tải lại trang để kiểm tra.', 1); });
    });
    var chep = N('', '📋 Chép tin Zalo', function () { var ok = function () { bao('✅ Đã chép tin. Mở Zalo của phụ huynh rồi dán vào.'); }, alt = function () { var a = el('textarea', { style: 'position:fixed;opacity:0' }); a.value = txt.value; d.append(a); a.select(); try { document.execCommand('copy'); ok(); } catch (e) { bao('Máy này không cho chép. Bấm Sửa nội dung rồi chép bằng tay nhé.', 1); } a.remove(); }; if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt.value).then(ok, alt); else alt(); });
    var tf = function () { return kd(['Hoc phi', o.ten, o.lop].join(' ')).replace(/[^\w]+/g, '-'); };
    var tai = N('g', '⬇️ Tải ảnh', function () { if (!blob) return; var a = el('a', { href: url, download: tf() + '.png' }); a.click(); bao('✅ Đã tải ảnh.'); });
    var inn = N('g', '🖨 In', function () { if (!blob) return; var b = el('img', { class: 'pkhp-in', src: url, alt: '' }); document.body.append(b); document.body.classList.add('pkhp-on'); document.title = tf(); addEventListener('afterprint', function () { b.remove(); document.body.classList.remove('pkhp-on'); document.title = ten0; }, { once: true }); b.decode().then(function () { window.print(); }, function () { window.print(); }); });
    var dong = N('g', 'Đóng', function () { d.close(); });
    var trai = el('div', {}, [tin, cl ? el('div', {}, [el('div', { class: 'pkhp-h' }, [nhan('Ngày vào lớp mới', ngay), nhan('Lớp cũ đã học (buổi)', hoc), el('label', {}, [chuD, du]), nhan('Học phí lớp mới', hp)]), chip, el('div', { class: 'pkhp-h' }, [nhan('Lớp mới đã học (buổi)', tru), lg, nhan('Tiền sách lớp mới', tl)])]) : el('div', { class: 'pkhp-h' }, [nhan('Ngày vào học', ngay), nhan('Số buổi trừ', tru), lg, nhan('Tài liệu', tl)]), el('div', { class: 'pkhp-t' }, [cl ? 'Tổng cần đóng' : 'Tổng học phí', tong]), el('div', { class: 'pkhp-b' }, [sua, ml]), lt, o.ng ? o.ng.box : null, el('div', { class: 'pkhp-b' }, [chep, tai, inn]), el('div', { class: 'pkhp-b' }, [luu, dong]), msg]);
    var d = el('dialog', { class: 'pkhp', 'aria-label': 'Thông báo học phí' }, [el('h3', {}, ['📄 Thông báo học phí · ' + o.ten]), el('div', { class: 'pkhp-2' }, [trai, el('div', {}, [img])])]);
    function veLai() { var n = ++lan; ve(txt.value, o).then(function (c) { return new Promise(function (ok) { c.toBlob(ok, 'image/png'); }); }).then(function (b) { if (n !== lan) return; blob = b; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(b); img.src = url; }).catch(function () { if (n === lan) bao('Chưa vẽ được phiếu. Kiểm tra mạng rồi mở lại nhé.', 1); }); }
    function doi() {
      o.ngay = ngay.value; o.tru = +tru.value.replace(/\D/g, '') || 0; o.giam = lay(giam); o.tl = lay(tl); if (cl) { o.hp = lay(hp); cl.hoc = +hoc.value.replace(/\D/g, '') || 0; cl.du = (am ? -1 : 1) * lay(du); chuD.textContent = am ? 'Còn thiếu lớp cũ' : 'Tiền dư lớp cũ'; } tong.textContent = so(Math.max(0, can(o))) + ' đ'; chuG.textContent = o.tru ? 'Trừ ' + o.tru + ' buổi' : 'Tiền trừ';
      if (cl) tin.textContent = cl.lop + ': đã học ' + cl.hoc + ', còn ' + clCon(cl) + ' trên ' + cl.tong + ' buổi, mỗi buổi ' + so(Math.round(clGia(cl))) + ' đ.' + (cl.no > 0 ? ' Còn nợ lớp cũ ' + so(cl.no) + ' đ.' : '') + ' ' + o.lop + ': đã học ' + o.tru + ', bé vào từ buổi ' + (o.tru + 1) + '.' + (can(o) < 0 ? ' Bé còn dư ' + so(-can(o)) + ' đ.' : '');
      else tin.textContent = o.tru ? (o.kg ? 'Khai giảng ' + dm(o.kg) + ', lớp' : 'Lớp') + ' đã học ' + o.tru + ' buổi. Bé vào từ buổi ' + (o.tru + 1) + ', còn học ' + (o.tong - o.tru) + ' trên ' + o.tong + ' buổi.' : 'Bé học đủ ' + o.tong + ' buổi.' + (o.kg ? ' Lớp khai giảng ' + dm(o.kg) + '.' : '');
      if (!dmo) txt.value = mau(o); else if (dmo) bao('Chữ trên phiếu đang theo bản cô sửa tay. Đổi số ở đây thì bấm "Lấy lại chữ theo mẫu" hoặc sửa chữ cho khớp.'); veLai();
    }
    function theoCu() { cl.hoc = +hoc.value.replace(/\D/g, '') || 0; var d = clDu(cl); am = d < 0; du.value = so(Math.abs(d)); }
    function theo() { if (cl) o.hp = lay(hp); giam.value = so(Math.round(o.hp / (o.tong || 1) * (+tru.value.replace(/\D/g, '') || 0) / 1000) * 1000); }
    if (cl) { hoc.addEventListener('input', function () { theoCu(); doi(); }); du.addEventListener('input', doi); hp.addEventListener('input', function () { theo(); doi(); }); }
    var hen = 0; txt.value = tay; txt.addEventListener('input', function () { dmo = true; ml.hidden = false; clearTimeout(hen); hen = setTimeout(veLai, 350); });
    tru.addEventListener('input', function () { theo(); doi(); }); [giam, tl].forEach(function (i) { i.addEventListener('input', doi); });
    ngay.addEventListener('change', function () { doi(); if (ngay.value) dem(1); });
    /* ghi: đổi ngày vào thì tính lại số buổi; lúc mới mở chỉ lấy ngày khai giảng */
    function demCu() { if (!cl || !o.demCu || !ngay.value) return; var n = ngay.value; cho++; o.demCu(n).then(function (j) { cho--; if (n !== ngay.value) return; if (!j.ok || j.tru == null) return bao('Chưa đếm được buổi của lớp cũ trên Lịch dạy, cô điền số buổi lớp cũ đã học nhé.', 1); hoc.value = j.tru; theoCu(); doi(); }, function () { cho--; bao('Chưa đếm được buổi lớp cũ, cô điền số buổi nhé.', 1); }); }
    function dem(ghi) { if (ghi) demCu(); if (!o.dem || !ngay.value) return; var n = ngay.value; if (ghi) bao('Đang đếm buổi trên Lịch dạy…'); o.dem(n).then(function (j) { if (n !== ngay.value) return; if (!j.ok) return ghi && bao(j.error || 'Chưa đếm được.', 1); if (j.kg) o.kg = j.kg; if (ghi) { if (!msg.classList.contains('x')) bao(''); if (j.tru == null) bao('Lịch dạy chưa có buổi nào của lớp này, cô điền số buổi trừ nhé.', 1); else { tru.value = j.tru; theo(); } } if (!dmo || ghi) doi(); }, function () { if (ghi) bao('Chưa đếm được, cô điền số buổi trừ nhé.', 1); }); }
    d.addEventListener('close', function (e) { if (e.target !== d) return; if (url) URL.revokeObjectURL(url); d.remove(); st.remove(); if (o.dong) o.dong(); });
    document.head.append(st); document.body.append(d); d.showModal(); doi(); if (dmo) bao(''); dem(o.nut ? 1 : 0);
  }
  window.PKHp = { mo: mo, mau: mau, ve: ve, du: clDu, can: can, qr: vietQr };
})();
