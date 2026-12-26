/* 🧩 LỚP BỔ TRỢ: chọn bé đang học và nhập học phí từng bé. Dùng chung ở Lịch dạy (lich.js) và Danh sách lớp, Thu Học Phí (center.js).
   Học phí = số buổi × giá một buổi; chưa biết số buổi thì để trống; gõ thẳng thành tiền cũng được.
   Apps Script: lich_save kèm bt (tạo lớp), bt_them (thêm bé), bt_phi (học phí 1 bé), bt_nhac (lúc nhắc học phí). */
(function () {
  var CAP = [['STARTERS', 'Starters'], ['MOVERS', 'Movers'], ['FLYERS', 'Flyers'], ['KET', 'KET'], ['PET', 'PET']], KHOA = ['A', 'B', 'C'], LOP = '(cả lớp)';
  var CSS = '.bt-ch{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 10px}.bt-ch button{border:2px solid #33479C;background:#fff;color:#33479C;border-radius:99px;min-height:42px;padding:4px 14px;font:800 15px Nunito,sans-serif;cursor:pointer}.bt-ch button[aria-pressed=true]{background:#33479C;color:#fff}' +
    '.bt-ten{background:#FFF3B8;border-radius:14px;padding:10px 14px;margin:0 0 6px;font-weight:900;font-size:20px;color:#33479C}.bt-h{display:block;color:#33479C;margin:14px 0 4px;font-weight:900}' +
    '.bt-q{box-sizing:border-box;width:100%;height:44px;border:2px solid #d5d9ee;border-radius:12px;padding:0 12px;font:700 16px Nunito,sans-serif}.bt-ds{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px;margin:8px 0;max-height:300px;overflow:auto}.bt-ds label{display:flex;gap:10px;align-items:center;border:2px solid #d5d9ee;border-radius:14px;padding:7px 11px;cursor:pointer;font-weight:800}.bt-ds label:has(:checked){border-color:#00805f;background:#E3F7EF}.bt-ds input{width:21px;height:21px;accent-color:#00805f;flex:none}.bt-ds small,.bt-b small{display:block;font-size:13.5px;font-weight:700;color:#5f5b78}' +
    '.bt-b{border-top:1px solid #e8eaf5;padding:10px 0;display:grid;grid-template-columns:1fr minmax(0,330px);gap:10px;align-items:center}.bt-b>div>b{color:#33479C}.bt-3{display:grid;grid-template-columns:1fr 1.15fr 1.3fr;gap:8px}.bt-3 label{font-weight:700;font-size:13.5px;color:#5f5b78}.bt-3 input{display:block;box-sizing:border-box;width:100%;height:44px;margin-top:3px;border:2px solid #d5d9ee;border-radius:12px;padding:0 8px;text-align:right;font:800 16px Nunito,sans-serif;color:#22264A;background:#fff}.bt-3 input.tay{border-color:#d9ab00;background:#FFF3B8}.bt-3 input::placeholder{color:#77738c;font-size:14px}.bt-s{border-top:2px dashed #d5d9ee;margin:4px 0 0;padding-top:10px;font-size:18px;font-weight:900;color:#33479C}' +
    '.bt-ch button:focus-visible,.bt-3 input:focus-visible,.bt-q:focus-visible{outline:3px solid #0984e3;outline-offset:1px}@media(max-width:560px){.bt-b{grid-template-columns:1fr}.bt-ds{grid-template-columns:1fr 1fr}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); }); return e; }
  function css() { if (!document.getElementById('bt-css')) { var s = el('style', { id: 'bt-css' }); s.textContent = CSS; document.head.append(s); } }
  function vnd(n) { return (+n || 0).toLocaleString('vi-VN') + ' đ'; }
  function la(s) { return /BỔ TRỢ/i.test(String(s || '').normalize('NFC')); }
  function nick(t) { var m = String(t || '').match(/\(\s*([^)]+?)\s*\)/); return m ? m[1] : ''; }
  function bare(t) { return String(t || '').replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim(); }
  function so(v, max) { v = String(v == null ? '' : v).replace(/\D/g, ''); return v === '' ? null : Math.min(max, +v); }
  function mo(L) { return /^not$/i.test(String(L.tt).trim()); }
  /* cấp độ của một lớp, kèm khoá A, B, C: 'MOVERS B' (lesson plan của lớp bổ trợ mở theo chữ này) */
  function capOf(lich) { var m = String(lich || '').toUpperCase().match(/(PRE STARTERS|STARTERS|MOVERS|FLYERS|KET|PET)\s+([A-D])\d+/); return m ? m[1] + ' ' + m[2] : ''; }
  /* giá gợi ý một buổi = học phí khoá đang áp dụng chia số buổi (SETTING), làm tròn nghìn */
  function gia(D, cap) {
    var c = cap.replace(/ [ABC]$/, ''), a = (D.ct || []).filter(function (x) { return x.hp && x.buoi && !/^2024_/.test(x.id) && String(x.id).toUpperCase().replace(/^\d{4}_/, '').replace(/[-_]\d+$/, '').replace(/[-_ ]+/g, ' ').trim().replace(/ [ABC]$/, '') === c; }), w = c === 'STARTERS' ? 24 : 30;
    var x = a.filter(function (y) { return y.buoi === w; })[0] || a[0]; return x ? Math.round(x.hp / x.buoi / 1000) * 1000 : null;
  }
  /* tên lớp kế tiếp còn trống: { cap: 'STARTERS', so: 'B2', ten: 'BỔ TRỢ STARTERS B2' }; co: các tên đang có trên lịch và trong DS CHUONG TRINH */
  function ten(cap, co) {
    var m = cap.match(/^(.*) ([ABC])$/), c = m ? m[1] : cap, k = m ? m[2] : 'A', n = 0, re = new RegExp('^BỔ TRỢ ' + c + ' ' + k + '(\\d+)$');
    co.forEach(function (t) { var x = String(t || '').normalize('NFC').toUpperCase().match(re); if (x) n = Math.max(n, +x[1]); });
    return { cap: c, so: k + (n + 1), ten: 'BỔ TRỢ ' + c + ' ' + k + (n + 1) };
  }
  /* 3 ô Số buổi, Giá một buổi, Thành tiền. f = { n, gia, t }: t khác null khi tự gõ thành tiền */
  function phi(f, ai, doi) {
    var I = function (chu, v, ph) { var i = el('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', placeholder: ph, 'aria-label': chu + ' của ' + ai }); i.value = v == null ? '' : v.toLocaleString('vi-VN'); return i; };
    var a = I('Số buổi', f.n, 'Nhập sau'), b = I('Giá một buổi', f.gia, '0'), c = I('Thành tiền', null, 'Chưa tính');
    function tinh() { return f.t != null ? f.t : f.n != null && f.gia != null ? f.n * f.gia : null; }
    function ve() { var t = tinh(); c.value = t == null ? '' : t.toLocaleString('vi-VN'); c.classList.toggle('tay', f.t != null); if (doi) doi(); }
    var dong = function (i, max) { var v = so(i.value, max); i.value = v == null ? '' : v.toLocaleString('vi-VN'); return v; };
    a.oninput = function () { f.n = dong(a, 200) || null; if (!f.n) a.value = ''; f.t = null; ve(); }; b.oninput = function () { f.gia = dong(b, 5000000); f.t = null; ve(); };
    c.oninput = function () { f.t = dong(c, 50000000); c.classList.toggle('tay', f.t != null); if (doi) doi(); }; c.onchange = ve; ve();
    return { e: el('div', { class: 'bt-3' }, [el('label', {}, ['Số buổi', a]), el('label', {}, ['Giá một buổi', b]), el('label', {}, ['Thành tiền', c])]), tien: tinh, o: a };
  }
  function gui(f) { var z = function (v) { return v == null ? '' : String(v); }; return { n: z(f.n), gia: z(f.gia), t: z(f.t) }; }
  /* từ dữ liệu đã lưu { n, gia, tien } → f để sửa tiếp */
  function tu(x, g) { x = x || {}; var n = x.n == null ? null : x.n, p = x.gia == null ? g : x.gia, t = x.tien == null ? null : x.tien; return { n: n, gia: p, t: t != null && n != null && p != null && n * p === t ? null : t }; }
  /* danh sách chọn bé + học phí. o = { D, cap, giu: { row: f } (giữ lựa chọn khi quay lại sửa), tru: { tên: 1 } bé đã có trong lớp } */
  function chon(o) {
    css(); var D = o.D, cap = o.cap, F = o.giu || {}, L = {}; D.lop.forEach(function (l) { L[l.id.trim()] = l; });
    var HS = D.hs.filter(function (h) { var l = L[h.lop.trim()]; return !h.off && l && mo(l) && !la(l.lich) && !(o.tru || {})[h.ten.trim()]; }).map(function (h) { var l = L[h.lop.trim()]; return { h: h, l: l, cap: capOf(l.lich), ten: nick(h.ten) || bare(h.ten) }; }).sort(function (a, b) { return a.l.lich.localeCompare(b.l.lich, 'vi', { numeric: true }) || a.ten.localeCompare(b.ten, 'vi'); });
    var fold = function (s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase(); };
    /* lọc theo cấp độ bé đang học ở lớp chính; mở ra là cấp của lớp bổ trợ, chọn cấp khác được (bé KET bổ trợ Flyers) */
    var goc = function (c) { return c.replace(/ [A-D]$/, ''); }, loc = goc(cap), tay = false, LC = [['', 'Tất cả']].concat(CAP), LB = LC.map(function (x) { return el('button', { type: 'button', onclick: function () { loc = x[0]; tay = true; veDs(); } }, [x[1]]); }), q = el('input', { type: 'search', class: 'bt-q', placeholder: '🔍 Tìm tên bé hoặc lớp', 'aria-label': 'Tìm bé', oninput: function () { veDs(); } });
    var ds = el('div', { class: 'bt-ds' }), be = el('div'), sum = el('p', { class: 'bt-s', 'aria-live': 'polite' }), P = [];
    function veDs() {
      LB.forEach(function (b, i) { b.setAttribute('aria-pressed', String(LC[i][0] === loc)); }); ds.textContent = ''; var k = fold(q.value.trim());
      var A = HS.filter(function (x) { return k ? fold(x.h.ten + ' ' + x.l.lich).indexOf(k) >= 0 : !loc || goc(x.cap) === loc || F[x.h.row]; });
      A.forEach(function (x) { var i = el('input', { type: 'checkbox' }); i.checked = !!F[x.h.row]; i.onchange = function () { if (i.checked) F[x.h.row] = { n: null, gia: gia(D, cap), t: null }; else delete F[x.h.row]; veBe(); }; ds.append(el('label', {}, [i, el('span', {}, [x.ten, el('small', {}, [x.l.lich])])])); });
      if (!A.length) ds.append(el('p', {}, [k ? 'Không tìm thấy bé nào.' : 'Cấp độ này chưa có bé đang học. Bấm Tất cả.']));
    }
    function cong() { var t = 0, c = 0; P.forEach(function (p) { var v = p.tien(); if (v == null) c++; else t += v; }); sum.textContent = P.length + ' bé · ' + vnd(t) + (c ? ' · ' + c + ' bé chưa tính' : ''); }
    function veBe() {
      P = []; be.textContent = ''; HS.forEach(function (x) { var f = F[x.h.row]; if (!f) return; var p = phi(f, x.ten, function () { cong(); }); P.push(p); be.append(el('div', { class: 'bt-b' }, [el('div', {}, [el('b', {}, [x.ten]), el('small', {}, [(x.ten === bare(x.h.ten) ? '' : bare(x.h.ten) + ' · ') + x.l.lich])]), p.e])); });
      if (!P.length) be.append(el('p', {}, ['Chưa chọn bé nào.'])); cong();
    }
    veDs(); veBe();
    return { e: el('div', {}, [el('b', { class: 'bt-h' }, ['Chọn bé, theo cấp độ bé đang học']), el('div', { class: 'bt-ch', role: 'group', 'aria-label': 'Cấp độ bé đang học' }, LB), q, ds, el('b', { class: 'bt-h' }, ['Học phí từng bé']), el('small', {}, ['Chưa biết số buổi thì để trống, nhập sau. Thành tiền tự tính, sửa tay được.']), be, sum]),
      F: F, capMoi: function (c) { var cu = gia(D, cap), m = gia(D, c); Object.keys(F).forEach(function (r) { if (F[r].gia === cu) F[r].gia = m; }); cap = c; if (!tay) loc = goc(c); veDs(); veBe(); },
      val: function () { return HS.filter(function (x) { return F[x.h.row]; }).map(function (x) { return Object.assign({ ten: x.h.ten, lop: x.h.lop, row: x.h.row }, gui(F[x.h.row])); }); } };
  }
  /* chọn lúc nhắc: v 'ngay' | 'ket' */
  function nhac(v, doi) {
    css(); var o = { v: v }, B = [['ngay', 'Nhắc ngay'], ['ket', '🔔 Sau khi lớp kết']].map(function (x) { return el('button', { type: 'button', onclick: function () { if (o.v === x[0]) return; o.v = x[0]; ve(); if (doi) doi(o.v); } }, [x[1]]); });
    function ve() { B.forEach(function (b, i) { b.setAttribute('aria-pressed', String((i ? 'ket' : 'ngay') === o.v)); }); } o.ve = ve; ve(); o.e = el('div', { class: 'bt-ch', role: 'group', 'aria-label': 'Nhắc học phí' }, B); return o;
  }
  window.PKBoTro = { CAP: CAP, KHOA: KHOA, LOP: LOP, css: css, la: la, gia: gia, ten: ten, capOf: capOf, phi: phi, gui: gui, tu: tu, chon: chon, nhac: nhac };
})();
