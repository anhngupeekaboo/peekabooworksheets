/* 📝 Điểm Mock test, dùng chung cho Giáo viên, Văn phòng, Dashboard (Apps Script nhóm mt*).
   PKMT.init(EP, u, p, { vp: 1 })   gọi sau khi đăng nhập, trước khi vẽ ô lớp: gắn khung Mock test vào ô lớp (PKC.mt)
   PKMT.hop(EP, u, p)               khung "Kết quả Mock test mới" ở Văn phòng, Dashboard, có nút Đã nhận kết quả
   Giáo viên nhập số câu đúng, máy tính %, tổng (trung bình 2 phần trăm) và gợi ý kĩ năng cần ôn; giáo viên chọn câu khác hoặc tự ghi.
   Cô chốt 28/12/2026: mỗi kĩ năng từ 80% là đạt; ở đợt Mock test cuối khoá giáo viên chọn thêm cho từng bé (h.vc: 0 cho vượt cấp, 1 đạt nhưng cần rèn thêm, 2 chưa đạt, xem xét học lại).
   Lớp có Mock test thì bảng điểm này thay cho bảng chọn kết quả cuối khoá (office/xacnhan.js), giáo viên không phải chọn 2 lần.
   PKMT.cho(): lớp vừa Mock test xong mà chưa có điểm; PKMT.moi(): lớp mới gửi điểm trong 7 ngày; PKMT.lop(tên lớp): trạng thái Mock test của 1 lớp. office/xacnhan.js vẽ lời nhắc từ đây, vẽ lại khi có sự kiện pk-mt. */
(function () {
  var el = PKC.el, EP = '', U = '', P = '', VP = false, DS = {}, NV = [], SAN = false, o = [], hop = null, KHI = null, SS = window.sessionStorage, CL = [];
  var CM = ['Cho vượt cấp', 'Đạt nhưng cần rèn thêm', 'Chưa đạt, xem xét học lại'];
  /* số câu tối đa Nghe, Đọc theo cấp độ, giáo viên sửa được khi nhập */
  var TOIDA = { MOVERS: [25, 35], FLYERS: [25, 44], KET: [25, 30], PET: [25, 32] }, DAT = 80, TU = '✏️ Tự ghi…', GC0 = 'Ghi chú của giáo viên (nếu có)';
  var GOI = ['Ôn thêm kĩ năng Nghe', 'Ôn thêm kĩ năng Đọc', 'Ôn thêm kĩ năng Nghe và Đọc', 'Luyện thêm từ vựng', 'Luyện thêm ngữ pháp', 'Luyện thêm chính tả', 'Giữ vững phong độ, làm thêm đề ở nhà'];
  var css = '.mt-c[hidden],.mt-s[hidden],.mt-d [hidden]{display:none!important}.mt-c{background:#F1EAFE;border:2px solid #B79AF0;border-radius:18px;padding:12px;margin:6px 0 8px;display:grid;gap:8px;cursor:default;color:#2B2250}.mt-c .t{font:800 17px/1.25 "Baloo 2",Nunito,sans-serif;color:#5B2BB5;margin:0}.mt-c small{font-size:14px;font-weight:700;line-height:1.35;color:#4A4F75}.mt-c.x{background:#E3F5EA;border-color:#8FD0AB}.mt-c.x .t{color:#0B6B3A}' +
    '.mt-b{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;font:800 16px/1.2 Nunito,sans-serif;border-radius:99px;padding:11px 16px;background:#5B2BB5;color:#fff;border:2px solid #5B2BB5}.mt-b.n{background:#fff;color:#5B2BB5}.mt-b.y{background:#0E7A5A;border-color:#0E7A5A}.mt-b:focus-visible{outline:3px solid #33479C;outline-offset:2px}.mt-b:disabled{opacity:.55;cursor:default}' +
    '.mt-d .hd2{align-items:center;gap:10px}.mt-d .m{color:#4A4F75;font-weight:700;margin:4px 0 12px}.mt-m{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;background:#F4F6FF;border-radius:16px;padding:10px 14px;margin:0 0 8px;font-weight:800}.mt-d label{display:inline-flex;align-items:center;gap:8px;margin:0;font-weight:800}' +
    '.mt-d input{box-sizing:border-box;border:2px solid #C9CEE3;border-radius:12px;background:#fff;color:#22264A;font:800 17px Nunito,sans-serif;height:44px;padding:0 10px}.mt-d input.s{width:58px;text-align:center;padding:0}.mt-d input:focus,.mt-d select:focus{outline:3px solid #B79AF0;border-color:#5B2BB5}.mt-d input[aria-invalid=true]{border-color:#C8102E;background:#FFF1F1}' +
    '.mt-h{border-top:1px solid #E3E6F3;padding:14px 0;display:grid;grid-template-columns:minmax(150px,1fr) auto auto 92px;gap:10px 18px;align-items:center}.mt-h .n{font-weight:800;font-size:17px;line-height:1.3}.mt-h .p{min-width:46px;font-weight:800}.mt-h .p.mg{color:#0B6B3A}.mt-h .p.mr{color:#B3400A}.mt-h .tg{background:#F4F6FF;border-radius:12px;text-align:center;padding:5px 6px;font-weight:800;line-height:1.2}.mt-h .tg small{display:block;font-size:12.5px;color:#4A4F75}.mt-h .tg.mg{background:#DDF3E6;color:#0B6B3A}.mt-h .tg.mr{background:#FFEBD9;color:#9A3A05}' +
    '.mt-h .g2{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:10px}.mt-d .g2 select,.mt-d .g2 input{width:100%;border:2px solid #C9CEE3;height:46px;font:700 16px Nunito,sans-serif;margin:0}.mt-h .g2 div{display:grid;gap:8px;align-content:start}.mt-f{position:sticky;bottom:-26px;background:#fff;padding:12px 0 26px;margin:0 0 -26px;border-top:2px solid #E3E6F3;display:grid;gap:8px}.mt-e{color:#B3101F;font-weight:800;margin:0}.mt-e:empty{display:none}' +
    '.mt-v{list-style:none;margin:0;padding:0}.mt-v li{border-top:1px solid #E3E6F3;padding:12px 0;display:grid;grid-template-columns:minmax(150px,1fr) auto;gap:4px 14px;align-items:center}.mt-v b{font-size:17px}.mt-v .q{display:flex;flex-wrap:wrap;gap:6px}.mt-v .q span{border-radius:10px;padding:4px 10px;font-weight:800;background:#F4F6FF}.mt-v .q .mg{background:#DDF3E6;color:#0B6B3A}.mt-v .q .mr{background:#FFEBD9;color:#9A3A05}.mt-v p{grid-column:1/-1;margin:0;font-weight:700;color:#4A4F75;line-height:1.4}' +
    '.mt-s{background:#fff;border:2px solid #B79AF0;border-radius:20px;padding:14px 16px;margin:14px 0;color:#22264A}.mt-s h3{margin:0 0 4px;font-size:20px;color:#5B2BB5}.mt-s h3 span{background:#C8102E;color:#fff;border-radius:99px;font-size:14px;padding:2px 9px;margin-left:8px}.mt-s ul{list-style:none;margin:0;padding:0}.mt-s li{border-top:1px solid #E7DFFA;padding:12px 0;display:flex;flex-wrap:wrap;align-items:center;gap:10px}.mt-s li:first-child{border:0}.mt-s li>div{flex:1 1 230px}.mt-s li b{font-size:18px}.mt-s li small{display:block;font-size:15px;font-weight:700;color:#4A4F75;line-height:1.4}.mt-s select{height:46px;border:2px solid #C9CEE3;border-radius:12px;font:700 16px Nunito,sans-serif;padding:0 8px;background:#fff;color:#22264A}' +
    '.mt-k{display:inline-block;border-radius:10px;padding:2px 10px;margin-left:8px;font:800 14px/1.5 Nunito,sans-serif;vertical-align:2px}.mt-k:empty{display:none}.mt-k.g{background:#DDF3E6;color:#0B6B3A}.mt-k.d{background:#FFE1E1;color:#A00C24}.mt-k.n{background:#E6EAFB;color:#26367E}.mt-v p .mt-k{margin:0}' +
    '.mt-o{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.mt-o button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;min-height:46px;border:2px solid #C9CEE3;border-radius:14px;background:#fff;color:#22264A;font:800 15.5px/1.2 Nunito,sans-serif;padding:6px;display:grid;place-items:center}.mt-o button:focus-visible{outline:3px solid #F5931E;outline-offset:2px}.mt-o button[aria-pressed=true]{color:#fff}.mt-o .c0[aria-pressed=true]{background:#00754F;border-color:#00754F}.mt-o .c1[aria-pressed=true]{background:#32469D;border-color:#32469D}.mt-o .c2[aria-pressed=true]{background:#B8492C;border-color:#B8492C}' +
    '@media(max-width:640px){.mt-o button{font-size:14px;padding:6px 3px}.mt-d{padding:18px 16px!important}.mt-h{grid-template-columns:1fr 1fr;gap:10px}.mt-h .n{grid-column:1}.mt-h .tg{grid-column:2;grid-row:1;justify-self:end;min-width:84px}.mt-h label{gap:6px;font-size:15px}.mt-h .p{min-width:0}.mt-d .mt-h input.s{width:50px}.mt-h .g2{grid-template-columns:1fr}.mt-f{bottom:-18px;padding-bottom:18px;margin-bottom:-18px}.mt-v li{grid-template-columns:1fr}.mt-s li .mt-b,.mt-s li select{flex:1 1 100%}}';
  function css1() { if (!document.getElementById('mt-css')) document.head.append(el('style', { id: 'mt-css' }, [css])); }
  function kh(s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function post(b) { return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: U, pw: P }, b)) }).then(function (r) { return r.json(); }); }
  function loi(e) { return typeof e === 'string' ? e : 'Chưa kết nối được. Thử lại sau ít phút nhé.'; }
  function luc(s) { var m = String(s || '').match(/^\d+-(\d+)-(\d+) (\d+:\d+)/); return m ? m[3] + ' ngày ' + +m[2] + '/' + +m[1] : ''; }
  function be(h) { return h.k ? h.t + ' (' + h.k + ')' : h.t; }
  function pt(v, m) { return v == null || v === '' || !m ? null : Math.floor(v * 100 / m); }
  function tong(a, b) { return a == null || b == null ? null : Math.floor((a + b) / 2); }
  function datChu(a, b) { return a == null || b == null ? '' : a >= DAT && b >= DAT ? 'Đạt' : 'Chưa đạt'; }
  function goiY(a, b) {
    if (a == null && b == null) return '';
    var n = a != null && a < DAT, d = b != null && b < DAT; return n && d ? GOI[2] : n ? GOI[0] : d ? GOI[1] : a != null && b != null ? GOI[6] : '';
  }
  function toiDa(c) { return TOIDA[(String(c.level || c.lop).toUpperCase().match(/MOVERS|FLYERS|KET|PET/) || [''])[0]] || ['', '']; }
  function tb(r, k, i) { var a = r.hs.map(function (h) { return pt(h[k], r.max[i]); }).filter(function (x) { return x != null; }); return a.length ? Math.floor(a.reduce(function (x, y) { return x + y; }, 0) / a.length) : null; }
  function gon(r) { return [['Nghe', tb(r, 'ng', 0)], ['Đọc', tb(r, 'doc', 1)]].filter(function (x) { return x[1] != null; }).map(function (x) { return x[0] + ' ' + x[1] + '%'; }).join(' · '); }
  function so(r) { return r.hs.filter(function (h) { return h.ng != null || h.doc != null; }).length; }

  /* ---------- khung trên ô lớp ---------- */
  function ve(t) {
    var c = t.c, m = PKC.mocks(c), n = +c.buoi || 0, r = DS[kh(c.lop)], e = t.el; if (r && !VP && cu(r, m, n)) r = null; e.textContent = ''; e.className = 'mt-c' + (r ? ' x' : '');
    e.hidden = !SAN || !m.length || (!r && (VP || n < m[0])); if (e.hidden) return;
    var nut = function (chu, lop, f) { var b = el('button', { type: 'button', class: 'mt-b ' + lop }, [chu]); b.onclick = f; return b; };
    if (!r) {
      var nay = m.indexOf(n) >= 0 && homNay(c);
      e.append(el('p', { class: 't' }, [nay ? '📝 Hôm nay có Mock test' : '📝 Mock test chưa có điểm']), el('small', {}, ['Buổi ' + m.filter(function (x) { return x <= n; }).join(', ') + (c.hs ? ' · ' + c.hs + ' bé' : '')]), nut('Ghi điểm Mock test', '', function () { nhap(c, r); })); return;
    }
    e.append(el('p', { class: 't' }, ['📝 Điểm Mock test · ' + so(r) + '/' + r.hs.length + ' bé']), el('small', {}, ['Trung bình lớp: ' + gon(r)]));
    if (VP) { e.append(nut('Xem điểm', 'n', function () { xem(r); })); if (!daNhan(r)) e.append(nutNhan(r)); else e.append(el('small', {}, ['✓ Đã nhận lúc ' + luc(r[TOI()].at) + (r[TOI()].ai ? ', ' + r[TOI()].ai : '')])); return; }
    e.append(el('small', {}, [r.vp || r.tong ? '✓ ' + [r.vp && 'Văn phòng đã nhận lúc ' + luc(r.vp.at), r.tong && 'Quản lý đã nhận lúc ' + luc(r.tong.at)].filter(Boolean).join('. ') : 'Đã gửi lúc ' + luc(r.at) + ', chờ văn phòng nhận']), nut('Xem hoặc sửa điểm', 'n', function () { nhap(c, r); }));
  }
  /* lớp có 3 đợt Mock test (GRF): tới đợt mới thì điểm của đợt trước không tính nữa, ô lớp nhắc ghi điểm lại */
  function cu(r, m, n) {
    var qua = m.filter(function (x) { return x <= n; }).pop(), d = new Date(String(r.at).slice(0, 10) + 'T00:00:00');
    return m.length > 2 && !!qua && +d > 0 && (new Date() - d) / 864e5 > 14 + (n - qua) * 3.5;
  }
  function homNay(c) { return String(c.days || '').split(/\s*[–-]\s*/).indexOf(['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][new Date().getDay()]) >= 0; }
  function the(c) { var t = { c: c, el: el('div', { class: 'mt-c', hidden: '' }) }; o.push(t); ve(t); return t.el; }
  function dat(L) { SAN = true; DS = {}; (L || []).forEach(function (r) { DS[kh(r.lop)] = r; }); o = o.filter(function (t, i) { return t.el.isConnected || i >= o.length - 300; }); o.forEach(ve); if (hop) veHop(); if (KHI) KHI(); bao(); }
  function bao() { dispatchEvent(new Event('pk-mt')); }
  /* ---------- lời nhắc sau buổi Mock test ----------
     vong: đợt Mock test gần nhất đã tới (qua) và buổi đầu của đợt cuối khoá (g0). Lớp có 2 buổi liền nhau (28 + 29) thì chờ hết buổi sau. */
  function vong(c) {
    var m = PKC.mocks(c), n = +c.buoi || 0, qua = m.filter(function (x) { return x <= n; }).pop(), i = m.length - 1; if (!qua) return null;
    while (i > 0 && m[i - 1] === m[i] - 1) i--; return { m: m, n: n, qua: qua, g0: m[i] };
  }
  function cuoi(c) { var v = vong(c); return !!v && v.qua >= v.g0; }
  /* buổi Mock test là hôm nay: tính là xong sau giờ vào lớp 90 phút; chưa biết giờ học thì coi như đã xong */
  function tanLop(c) {
    var g = c.gio && c.gio[['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][new Date().getDay()]], d = new Date(); if (!homNay(c) || !g) return true;
    return d.getHours() * 60 + d.getMinutes() >= +g.slice(0, 2) * 60 + +g.slice(3, 5) + 90;
  }
  function canNhap(c) {
    var v = vong(c), r = DS[kh(c.lop)]; if (!v || het(c) || (r && !cu(r, v.m, v.n))) return false;
    if (v.n === v.qua && (v.m.indexOf(v.n + 1) >= 0 || !tanLop(c))) return false;
    return v.n - v.qua <= 8;   /* đợt giữa khoá bỏ lỡ quá 8 buổi thì thôi nhắc ở đầu trang, ô lớp vẫn ghi "chưa có điểm" */
  }
  /* lớp kết khoá quá 14 ngày thì thôi nhắc */
  function het(c) { return !!c.last && (new Date() - new Date(c.last + 'T00:00:00')) / 864e5 > 15; }
  /* trạng thái Mock test của 1 lớp: { c, cuoi (đợt cuối khoá), buoi, r (điểm còn tính, hoặc null), cho (đang chờ giáo viên nhập điểm) }; lớp không có Mock test: null */
  function tt(c) {
    var m = PKC.mocks(c), v = vong(c), r = DS[kh(c.lop)] || null; if (!SAN || !m.length) return null; if (r && v && cu(r, v.m, v.n)) r = null;
    return { c: c, cuoi: cuoi(c), buoi: v ? v.qua : m[0], sap: m.filter(function (x) { return x >= (+c.buoi || 0); })[0] || m[m.length - 1], r: r, cho: canNhap(c) };
  }
  function tatCa() { return CL.map(tt).filter(Boolean); }
  function cho() { return tatCa().filter(function (x) { return x.cho; }); }
  function moi() { return tatCa().filter(function (x) { return x.r && !het(x.c) && Date.now() - new Date(String(x.r.at).replace(' ', 'T')) < 7 * 864e5; }); }
  function lop(ten) { var c = CL.filter(function (x) { return kh(x.lop) === kh(ten); })[0]; return c ? tt(c) : null; }

  /* ---------- giáo viên nhập điểm ---------- */
  function hopThoai(ten) {
    var d = el('dialog', { class: 'dlg xl mt-d', 'aria-label': ten }), x = el('button', { type: 'button', class: 'pill' }, ['✕ Đóng']); d.addEventListener('close', function () { d.remove(); });
    d.append(el('div', { class: 'hd2' }, [el('h2', {}, [ten]), x])); document.body.append(d); d.showModal(); return { d: d, x: x };
  }
  function nhap(c, r) {
    var H = hopThoai('📝 Điểm Mock test · ' + c.lop), d = H.d, tin = el('p', { class: 'm' }, ['Đang tải danh sách lớp…']), K = 'pkmt-' + kh(c.lop), doi = false; d.append(tin);
    H.x.onclick = function () { if (!doi || confirm('Điểm chưa gửi. Đóng bảng điểm?')) d.close(); }; d.addEventListener('cancel', function (e) { if (doi) { e.preventDefault(); H.x.click(); } });
    post({ type: 'mt', lop: c.lop }).then(function (j) { if (!j.ok) throw j.error; bang(j.be || []); }).catch(function (e) { tin.textContent = loi(e); });
    function bang(ds) {
      var max = (r ? r.max : toiDa(c)).slice(), L = ds.map(function (b) { var cu = r && r.hs.filter(function (h) { return h.t === b.t && h.k === b.k; })[0]; return Object.assign({ t: b.t, k: b.k, ng: null, doc: null, gy: '', gc: '', vc: null }, cu); });
      var VC = cuoi(c) || !!(r && r.hs.some(function (h) { return h.vc != null; }));   /* đợt Mock test cuối khoá: chọn thêm kết quả cho từng bé */
      if (r) r.hs.forEach(function (h) { if (!L.some(function (x) { return x.t === h.t && x.k === h.k; })) L.push(Object.assign({}, h)); });
      tin.textContent = 'Nhập số câu đúng, máy tự tính phần trăm và gợi ý. Bé vắng thì để trống. Mỗi kĩ năng từ ' + DAT + '% là đạt.' + (VC ? ' Đây là Mock test cuối khoá: chọn thêm kết quả cho từng bé, kể cả bé vắng. Bé đủ điểm vẫn có thể chọn "' + CM[1] + '".' : '');
      var err = el('p', { class: 'mt-e', role: 'alert' }), gui = el('button', { type: 'button', class: 'mt-b' }, [r ? 'Gửi lại điểm cho văn phòng' : 'Gửi điểm cho văn phòng']), lai = [];
      var oSo = function (ten, v, f) {
        var i = el('input', { class: 's', type: 'text', inputmode: 'numeric', maxlength: 3, autocomplete: 'off', 'aria-label': ten }); i.value = v == null ? '' : v;
        i.oninput = function () { doi = true; err.textContent = ''; var s = i.value.trim(), ok = s === '' || /^\d+$/.test(s); i.setAttribute('aria-invalid', String(!ok)); if (ok) f(s === '' ? null : +s, i); }; return i;
      };
      d.append(el('div', { class: 'mt-m' }, ['Số câu tối đa'].concat(['Nghe', 'Đọc'].map(function (t, k) { return el('label', {}, [t, oSo('Số câu tối đa ' + t, max[k], function (v) { max[k] = v || ''; lai.forEach(function (f) { f(); }); })]); }))));
      L.forEach(function (h) {
        var tg = el('div', { class: 'tg' }), kq = el('span', { class: 'mt-k' }), pn = [el('span', { class: 'p' }), el('span', { class: 'p' })], tay = h.gy && GOI.indexOf(h.gy) < 0, tuChon = !!h.gy && h.gy !== goiY(pt(h.ng, max[0]), pt(h.doc, max[1]));
        var se = el('select', { 'aria-label': 'Gợi ý ôn tập cho ' + be(h) }, ['Gợi ý ôn tập'].concat(GOI, TU).map(function (t, i) { return el('option', { value: i ? t : '' }, [t]); })), tu = el('input', { type: 'text', maxlength: 160, placeholder: 'Ghi gợi ý cho bé', 'aria-label': 'Tự ghi gợi ý cho ' + be(h) }), gc = el('input', { type: 'text', maxlength: 300, placeholder: GC0, 'aria-label': 'Ghi chú cho ' + be(h) });
        tu.value = tay ? h.gy : ''; gc.value = h.gc || ''; se.value = tay ? TU : h.gy;
        var O = ['ng', 'doc'].map(function (k, i) { return oSo((i ? 'Đọc ' : 'Nghe ') + be(h), h[k], function (v) { h[k] = v; tinh(); }); });
        function tinh() {
          var a = pt(h.ng, max[0]), b = pt(h.doc, max[1]), t = tong(a, b);
          [a, b].forEach(function (x, i) { pn[i].textContent = x == null ? '' : x + '%'; pn[i].className = 'p ' + (x >= DAT ? 'mg' : 'mr'); O[i].setAttribute('aria-invalid', String(x > 100)); });
          tg.className = 'tg' + (t == null ? '' : t >= DAT ? ' mg' : ' mr'); tg.replaceChildren(el('small', {}, ['Tổng']), t == null ? '–' : t + '%');
          kq.textContent = datChu(a, b); kq.className = 'mt-k ' + (kq.textContent === 'Đạt' ? 'g' : 'd');
          if (!tuChon) { h.gy = goiY(a, b); se.value = h.gy; } tu.hidden = se.value !== TU;
        }
        se.onchange = function () { doi = true; tuChon = !!se.value; h.gy = se.value === TU ? tu.value.trim() : se.value; tinh(); if (se.value === TU) tu.focus(); };
        tu.oninput = function () { doi = true; h.gy = tu.value.trim(); }; gc.oninput = function () { doi = true; h.gc = gc.value.trim(); gc.removeAttribute('aria-invalid'); err.textContent = ''; };
        var VB = CM.map(function (t, i) { var x = el('button', { type: 'button', class: 'c' + i, 'aria-pressed': String(h.vc === i) }, [t]); x.onclick = function () { doi = true; err.textContent = ''; h.vc = h.vc === i ? null : i; VB.forEach(function (y, k) { y.setAttribute('aria-pressed', String(h.vc === k)); }); gc.placeholder = h.vc > 0 ? 'Ghi chú: bé cần rèn thêm gì (cần ghi)' : GC0; gc.removeAttribute('aria-invalid'); }; return x; });
        if (VC && h.vc > 0) gc.placeholder = 'Ghi chú: bé cần rèn thêm gì (cần ghi)';
        lai.push(tinh); tinh();
        d.append(el('div', { class: 'mt-h' }, [el('div', { class: 'n' }, [be(h), kq]), el('label', {}, ['Nghe', O[0], pn[0]]), el('label', {}, ['Đọc', O[1], pn[1]]), tg, VC ? el('div', { class: 'mt-o', role: 'group', 'aria-label': 'Kết quả của ' + be(h) }, VB) : null, el('div', { class: 'g2' }, [el('div', {}, [se, tu]), el('div', {}, [gc])])].filter(Boolean)));
      });
      d.append(el('div', { class: 'mt-f' }, [err, gui]));
      gui.onclick = function () {
        var sai = d.querySelector('input.s[aria-invalid=true]'); err.textContent = ''; if (sai) { err.textContent = sai.getAttribute('aria-label') + ': số câu chưa đúng.'; sai.focus(); return; }
        if (!max[0] || !max[1]) { err.textContent = 'Nhập số câu tối đa trước nhé.'; return; } if (!L.some(function (h) { return h.ng != null || h.doc != null; })) { err.textContent = 'Nhập điểm ít nhất 1 bé trước nhé.'; return; }
        var thieu = VC && L.filter(function (h) { return h.vc == null; })[0]; if (thieu) { err.textContent = 'Chọn kết quả cho bé ' + be(thieu) + ' trước nhé.'; var o1 = d.querySelector('[aria-label="Kết quả của ' + be(thieu).replace(/["\\]/g, '\\$&') + '"] button'); if (o1) o1.focus(); return; }
        var note = VC && L.filter(function (h) { return h.vc > 0 && !h.gc; })[0]; if (note) { err.textContent = 'Ghi chú cho bé ' + be(note) + ': bé cần rèn thêm gì?'; var o2 = d.querySelector('input[aria-label="Ghi chú cho ' + be(note).replace(/["\\]/g, '\\$&') + '"]'); if (o2) { o2.setAttribute('aria-invalid', 'true'); o2.focus(); } return; }
        gui.disabled = true; gui.textContent = 'Đang gửi…';
        post({ type: 'mt_luu', lop: c.lop, max: max, hs: L }).then(function (j) { if (!j.ok) throw j.error; doi = false; dat(j.mt); d.close(); }).catch(function (e) { gui.disabled = false; gui.textContent = 'Gửi điểm cho văn phòng'; err.textContent = loi(e); });
      };
    }
  }

  /* ---------- Văn phòng, Dashboard: nhận kết quả ---------- */
  function TOI() { return (window.PKVP ? PKVP.tong(U) : U === 'Tổng') ? 'tong' : 'vp'; }
  function daNhan(r) { return !!r[TOI()]; }
  function nutNhan(r) {
    var b = el('button', { type: 'button', class: 'mt-b y' }, ['✓ Đã nhận kết quả']);
    b.onclick = function () {
      var s = b.parentNode.querySelector('select'), ng = window.PKVP && PKVP.toi ? PKVP.toi.vp : s ? s.value : SS.getItem('pkmt-ng') || ''; if (TOI() === 'vp' && NV.length && !ng) { if (s) s.focus(); else xem(r); return; }
      if (ng) SS.setItem('pkmt-ng', ng); b.disabled = true; b.textContent = 'Đang ghi…'; var dl = b.closest('dialog');
      post({ type: 'mt_nhan', lop: r.lop, at: r.at, ns: ng, nsTen: window.PKVP ? PKVP.full(ng) : ng }).then(function (j) { if (!j.ok) throw j.error; if (dl) dl.close(); dat(j.mt); }).catch(function (e) { b.disabled = false; b.textContent = '✓ Đã nhận kết quả'; b.after(el('p', { class: 'mt-e', role: 'alert' }, [loi(e)])); });
    }; return b;
  }
  function chonTen() {
    if (TOI() !== 'vp' || !NV.length) return null; var s = el('select', { 'aria-label': 'Người nhận' }, ['Người nhận'].concat(NV).map(function (n, i) { return el('option', { value: i ? n : '' }, [i && window.PKVP ? PKVP.full(n) : n]); })); s.value = SS.getItem('pkmt-ng') || ''; return window.PKVP ? PKVP.khoa(s) : s;
  }
  function xem(r) {
    var H = hopThoai('📝 Điểm Mock test · ' + r.lop), d = H.d; H.x.onclick = function () { d.close(); };
    d.append(el('p', { class: 'm' }, [r.gv + ' gửi lúc ' + luc(r.at) + ' · ' + so(r) + '/' + r.hs.length + ' bé · Trung bình lớp: ' + gon(r)]), el('ul', { class: 'mt-v' }, r.hs.map(function (h) {
      var a = pt(h.ng, r.max[0]), b = pt(h.doc, r.max[1]), t = tong(a, b), o1 = function (ten, x, chu) { return el('span', { class: x == null ? '' : x >= DAT ? 'mg' : 'mr' }, [ten + ' ' + (x == null ? '–' : chu + x + '%')]); };
      return el('li', {}, [el('b', {}, [be(h)]), el('div', { class: 'q' }, a == null && b == null ? [el('span', {}, ['Chưa có điểm'])] : [o1('Nghe', a, h.ng + '/' + r.max[0] + ' · '), o1('Đọc', b, h.doc + '/' + r.max[1] + ' · '), o1('Tổng', t, '')].concat(datChu(a, b) ? [el('span', { class: datChu(a, b) === 'Đạt' ? 'mg' : 'mr' }, [datChu(a, b)])] : []))].concat(h.vc != null && CM[h.vc] ? [el('p', {}, [el('span', { class: 'mt-k ' + ['g', 'n', 'd'][h.vc] }, [CM[h.vc]])])] : [], h.gy ? [el('p', {}, ['💡 ' + h.gy])] : [], h.gc ? [el('p', {}, ['✏️ ' + h.gc])] : []));
    })));
    d.append(el('div', { class: 'mt-f' }, daNhan(r) ? [el('small', {}, ['✓ Đã nhận lúc ' + luc(r[TOI()].at)])] : [chonTen(), nutNhan(r)].filter(Boolean)));
  }
  function veHop() {
    var L = Object.keys(DS).map(function (k) { return DS[k]; }).filter(function (r) { return !daNhan(r); }).sort(function (a, b) { return a.at < b.at ? 1 : -1; }); hop.hidden = !L.length; hop.textContent = ''; if (!L.length) return;
    hop.append(el('h3', {}, ['📝 Kết quả Mock test mới', el('span', {}, [String(L.length)])]), el('ul', {}, L.map(function (r) {
      var x = el('button', { type: 'button', class: 'mt-b n' }, ['Xem điểm']); x.onclick = function () { xem(r); };
      return el('li', {}, [el('div', {}, [el('b', {}, [r.lop + ' · ' + r.gv]), el('small', {}, [so(r) + '/' + r.hs.length + ' bé · ' + gon(r)]), el('small', {}, ['Gửi lúc ' + luc(r.at)])]), x, chonTen(), nutNhan(r)].filter(Boolean));
    })));
  }
  /* Apps Script bản cũ chưa có phần này: không gắn khung vào ô lớp */
  function init(ep, u, p, k) { EP = ep; U = u; P = p; VP = !!(k && k.vp); CL = (k && k.classes) || []; css1(); PKC.mt = the; return post({ type: 'mt' }).then(function (j) { if (!j.ok) { PKC.mt = null; o.forEach(function (t) { t.el.remove(); }); return; } NV = j.nv || []; dat(j.mt); }).catch(function () {}); }
  window.PKMT = { init: init, hop: function () { css1(); hop = el('section', { class: 'mt-s', hidden: '', 'aria-live': 'polite' }); veHop(); return hop; }, pt: pt, tong: tong, nhap: nhap, xem: xem, cho: cho, moi: moi, lop: lop, lai: bao, CM: CM, cua: function (lop) { return DS[kh(lop)]; }, khi: function (f) { KHI = f; } };
})();
