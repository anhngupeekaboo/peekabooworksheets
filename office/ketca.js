/* ✅ Kết ca của Văn phòng: nhắc trong ca, checklist cuối ca, bàn giao việc, người phụ trách content (Apps Script nhóm kc*).
   PKKC.init(EP, u, p)   gọi sau khi đăng nhập ở Văn phòng, Dashboard, Giáo viên; giáo viên chỉ nhận việc bàn giao
   PKKC.mount(root)      vẽ mục "✅ Kết ca" (Văn phòng: điền checklist; Dashboard: xem cả đội, đổi người phụ trách content)
   Hộp nhắc:
   - Điểm danh: lớp vào học quá 30 phút mà web chưa có điểm danh. Hiện ở người có ca lúc đó và Dashboard. Không có nút đóng; bấm "Chưa" thì 5 phút sau hỏi lại
   - Video test: lớp có buổi TEST đã tan. Hiện ở mọi màn hình Văn phòng, Dashboard tới khi có người bấm "Đã up"
   - Kết ca: từ 10 phút trước khi hết ca cuối trong ngày tới khi gửi. Bàn giao: tới khi người nhận bấm nhận. Content: từ 2 ngày trước thứ Hai của tuần, đã lên lịch đủ bài thì thôi
   Khoá người: xem ghi chú ở phần Kết ca trong Apps Script. */
(function () {
  if (window.PKKC) return;
  var TRE = 30, LAI = 5 * 6e4, TRUOC = 10, SHEET = 'https://docs.google.com/spreadsheets/d/1vh9AHtvHfw3eXngpgk1lnv5GQuniql0MnveFSeXcIhM/edit';
  var BB = [['dd', 'Điểm danh'], ['ta', 'Trợ giảng'], ['den', 'Kiểm tra đèn, điện, máy lạnh']];
  /* việc hay làm, lấy từ file báo cáo hằng ngày của team tháng 12/2026 */
  var NHANH = [['Phụ huynh, học sinh', ['Đón, trả trẻ', 'Trả lời tin nhắn phụ huynh', 'Nhắn phụ huynh bé nghỉ', 'Gửi video test cho phụ huynh', 'Đổi quà cho học sinh', 'Thu học phí, nhập học phí']],
    ['Lớp học', ['Check bài tập', 'Gửi bài tập', 'Dạy, xếp phụ đạo', 'Chấm bài', 'Hỗ trợ học sinh test', 'Chuẩn bị giáo cụ cho giáo viên', 'In tài liệu']],
    ['Giấy tờ, tài liệu', ['Ghi danh sách điểm danh giấy', 'Cập nhật sĩ số, danh sách', 'Làm handout, worksheet']],
    ['Truyền thông', ['Quay content', 'Chỉnh video', 'Đăng Facebook, TikTok, Zalo']],
    ['Văn phòng', ['Soạn quà', 'Dọn dẹp văn phòng', 'Đóng cửa']]];
  var css = '.kc,.kc-n{font:600 16px/1.45 Nunito,"Segoe UI",system-ui,sans-serif;color:#22264A}.kc *,.kc-n *{box-sizing:border-box;min-width:0}.kc h2,.kc h3,.kc-n h2,.kc-n h3{font-family:"Baloo 2",Nunito,sans-serif;font-weight:800;color:#32469D;margin:0;line-height:1.2}.kc p,.kc-n p{margin:0}.kc small,.kc-n small{display:block;color:#555A7C;font-size:14.5px;font-weight:600}' +
    '.kc button,.kc-n button{font:800 16px/1.25 Nunito,sans-serif;cursor:pointer}.kc :focus-visible,.kc-n :focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.kc .kb,.kc-n .kb{border:2px solid #32469D;border-radius:99px;background:#fff;color:#32469D;padding:8px 18px;min-height:46px}.kc .kb:hover,.kc-n .kb:hover{background:#FFF1C2}.kc .kb.s,.kc-n .kb.s{background:#32469D;color:#fff}.kc .kb.g,.kc-n .kb.g{background:#00754F;border-color:#00754F;color:#fff}.kc button:disabled,.kc-n button:disabled{opacity:.5;cursor:default}' +
    '.kc input,.kc select,.kc textarea,.kc-n select{width:100%;min-height:46px;margin:0;border:2px solid #C5CBE4;border-radius:12px;background:#fff;color:#22264A;font:700 16px/1.4 Nunito,sans-serif;padding:8px 12px;-webkit-user-select:text;user-select:text}.kc textarea{min-height:170px;resize:vertical;font-weight:600}' +
    '.kc{display:grid;gap:16px;margin:16px 0}.kc-k{background:#fff;border:2px solid #F2E3A6;border-radius:22px;padding:16px 18px}.kc-k>h3{font-size:22px;margin-bottom:4px}.kc-top{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center}.kc-top h2{font-size:28px;margin-right:auto}.kc-hai{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:16px;align-items:start}.kc-hai>div{display:grid;gap:16px}' +
    '.kc ul,.kc-n ul{list-style:none;margin:6px 0 0;padding:0}.kc-d{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;border-top:1px solid #F2E3A6;padding:11px 0}.kc-d:first-child{border-top:0}.kc-d>.t{flex:1 1 210px;overflow-wrap:anywhere}.kc-d b{font-weight:800}.kc-w{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
    '.kc-g{display:inline-block;border-radius:12px;padding:4px 11px;font-weight:800;font-size:14.5px;line-height:1.3}.kc-g.x{background:#DDF3E6;color:#0B5F34}.kc-g.d{background:#FFE1E1;color:#A00C24}.kc-g.v{background:#FFE88A;color:#22264A}.kc-g.n{background:#E9ECF8;color:#26367E}' +
    '.kc-x{display:flex;gap:6px}.kc-x button{border:2px solid #C5CBE4;border-radius:12px;background:#fff;color:#22264A;padding:7px 14px;min-height:44px}.kc-x .a[aria-pressed=true]{background:#00754F;border-color:#00754F;color:#fff}.kc-x .b[aria-pressed=true]{background:#B8492C;border-color:#B8492C;color:#fff}' +
    '.kc-c{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 12px}.kc-c button{border:2px solid #C5CBE4;border-radius:99px;background:#fff;color:#22264A;font-size:15px;padding:6px 14px;min-height:42px}.kc-c button:hover{background:#FFF1C2}.kc-c button[aria-pressed=true]{background:#32469D;border-color:#32469D;color:#fff}.kc-lb{display:block;font-weight:800;color:#555A7C;font-size:15px;margin:0}' +
    '.kc-p{flex:1 1 100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:8px 10px;background:#FFF6E0;border-radius:14px;padding:10px 12px}.kc-p label{font-weight:800;font-size:15px}.kc .kc-bo{border:0;background:none;color:#8A2A12;text-decoration:underline;min-height:44px;padding:4px 6px;font-size:15px}.kc-them{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px}' +
    '.kc-er{color:#A00C24;font-weight:800}.kc-er:empty{display:none}.kc-ok{background:#DDF3E6;border-color:#9AD3B4}.kc-ds{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px}.kc-ds .kc-k{padding:14px 16px}.kc-ds li{border-top:1px solid #F2E3A6;padding:6px 0;overflow-wrap:anywhere}.kc-ds li:first-child{border:0}.kc a,.kc-n a{color:#26367E;font-weight:800}.kc-loi{white-space:pre-line;background:#EEF2FF;border-radius:16px;padding:12px 15px;margin:8px 0;overflow-wrap:anywhere}' +
    '.kc-n{border:0;border-radius:28px;padding:0;width:min(600px,calc(100vw - 24px));max-height:90vh;max-height:90dvh;box-shadow:0 14px 50px #0006}.kc-n[open]{display:flex;flex-direction:column}.kc-n::backdrop{background:#1F2D6EB0}.kc-h{flex:none;background:#FFD204;display:flex;align-items:center;justify-content:center;gap:14px;padding:12px 20px}.kc-h img{width:78px;height:auto}.kc-h h2{font-size:25px;color:#1F2D6E}.kc-h small{color:#22264A;font-weight:700}.kc-b{overflow:auto;padding:14px 20px 18px;display:grid;gap:16px}.kc-b h3{font-size:20px}.kc-b .kc-w{flex:0 1 auto}' +
    '@media(max-width:900px){.kc-hai{grid-template-columns:minmax(0,1fr)}}@media(max-width:560px){.kc-k{padding:14px}.kc-top h2{font-size:24px;flex:1 0 100%}.kc-p{grid-template-columns:minmax(0,1fr)}.kc-b{padding:12px 14px 16px}.kc-b .kc-d>.kc-w{flex:1 0 100%}.kc-b .kc-d .kb{flex:1 1 auto;padding:8px 10px}.kc-h img{width:60px}.kc-h h2{font-size:21px}}@media print{.kc-n{display:none!important}}';
  var BOO = new URL('../theme/boo/mega.png', document.currentScript.src).href, NHUNG = window.parent !== window;
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); [].concat(k == null ? [] : k).forEach(function (c) { if (c != null) e.append(c); }); return e; }
  function nut(t, c, f) { return el('button', { type: 'button', class: 'kb ' + (c || ''), onclick: f }, t); }
  function p2(n) { return ('0' + n).slice(-2); }
  function iso(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function D(s) { var p = s.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); }
  function add(s, n) { var d = D(s); d.setDate(d.getDate() + n); return iso(d); }
  function dm(s) { return +s.slice(8, 10) + '/' + +s.slice(5, 7); }
  var TH = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  function thu(s) { return TH[D(s).getDay()] + ' ' + dm(s); }
  function ph(t) { var m = String(t || '').match(/(\d{1,2}):(\d\d)/); return m ? +m[1] * 60 + +m[2] : 0; }
  function khoa(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'D').toUpperCase().trim().replace(/\s+/g, ' ').replace(/^MS\.?\s+/, '').replace(/\s+TA$/, '').replace(/\s+/g, ''); }
  function ten(k) { k = String(k || ''); return k === 'db' ? 'Dashboard' : /^gv:/.test(k) ? k.slice(3) : window.PKVP ? PKVP.full(k) : k; }
  function tat(k) { return ten(k).replace(/\s+TA$/, ''); }
  /* tên gọi thân mật trong lời dặn: "Ngoc Anh TA" → "Ngọc Anh" */
  function goi(k) { return { QUYNH: 'Quỳnh', 'V.ANH': 'Vân Anh', VY: 'Vy', 'N.ANH': 'Ngọc Anh', HOAI: 'Ms. Hoài' }[k] || tat(k); }

  var EP, U, P, S = null, lanTai = 0, hoan = {}, chon = '', hop = null, root = null, ngayXem = '', dem = 0, cham = 0, choTu = 0, loiN = '', F = null, moCt = '', bgMo = null;
  function vp() { return U && !/^M[sr]\./.test(U); }
  function ql() { return S && S.toi === 'db' || !!(window.PKVP && PKVP.tong(U)); }
  /* người đang dùng máy: tài khoản riêng thì có sẵn; tài khoản dùng chung thì tên vừa chọn */
  function toi() { return S.toi === 'db' ? 'db' : S.toi || chon; }
  function minh(k) { return k === toi() || ql() && (k === 'db' || window.PKVP && PKVP.toi && k === khoa(PKVP.toi.vp)); }
  function post(b) { return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: U, pw: P, ngay: ngayXem || undefined, ten: chon || undefined }, b)) }).then(function (r) { return r.json(); }); }
  function nhan(j) { if (!j.ok || !j.bg) return j.error === 'missing name' ? 'Phần Kết ca đang được cập nhật. Thử lại sau ít phút nhé.' : j.error || 'Máy chủ đang bận. Thử lại nhé.'; S = j; lanTai = Date.now(); return ''; }
  var MANG = 'Chưa kết nối được. Kiểm tra mạng rồi thử lại nhé.';
  function gui(b) { dem++; return post(b).then(nhan, function () { return MANG; }); }
  function tai() { var n = ++dem; return post({ type: 'kc' }).then(function (j) { if (n !== dem) return ''; var e = nhan(j), a = document.activeElement; if (!e) { if (!(root && root.contains(a) && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== 'date')) ve(); nhac(); } return e; }, function () { return MANG; }); }

  /* ---------- việc cần nhắc ---------- */
  function bam(loai, d, lop, tu) { return (S.bam || []).filter(function (r) { return r[1] === loai && r[0] === d && r[2] === lop && r[3] === tu; }); }
  function daBam(L) { return L.filter(function (r) { return r[4] === 'co'; }).slice(-1)[0] || null; }
  function ddXong(x) { return !!(S.dd[x.lop] || daBam(bam('dd', x.d, x.lop, x.tu))); }
  function caCua(k) { var r = []; ((S.ca && S.ca.o) || []).forEach(function (c) { if (khoa(c.ten) === k) r = r.concat(c.g); }); return r.filter(function (g) { return g[1]; }).sort(); }
  function trongCa(k, x) { return caCua(k).some(function (g) { return g[0] < x.den && g[1] > x.tu; }); }
  function xongCa(k, d) { return (S.kc || []).some(function (r) { return r.ai === k && r.d === d; }); }
  /* nhân viên có ca hôm nay phải điền kết ca (quản lý thì không) */
  function phai() { return (S.ng || []).filter(function (k) { return S.mien.indexOf(k) < 0 && caCua(k).length; }); }
  function mucId(m) { return [m.loai, m.id].join('|'); }
  function can(now) {
    var R = [], h = now.getHours() * 60 + now.getMinutes(), t = iso(now), k = toi(), Q = ql();
    if (S.lop && S.nay === t) {
      S.lop.forEach(function (x) {
        var id = [x.d, x.lop, x.tu].join('|');
        if (x.d === t && h >= ph(x.tu) + TRE && !ddXong(x) && (Q || !k || trongCa(k, x))) R.push({ loai: 'dd', id: id, x: x });
        if (x.t && (x.d < t || h >= ph(x.den)) && !daBam(bam('vd', x.d, x.lop, x.tu))) R.push({ loai: 'vd', id: id, x: x });
      });
      if (!Q) phai().forEach(function (n) { var g = caCua(n), het = ph(g[g.length - 1][1]); if ((!k || n === k) && h >= het - TRUOC && !xongCa(n, t)) R.push({ loai: 'kc', id: n, n: n }); });
      (S.ct || []).forEach(function (w) {
        if (w.ai && (w.trong || !w.bai.length || w.bai.some(function (b) { return !b[2]; })) && t >= add(w.tu, -2) && t <= w.den && (S.toi ? minh(w.ai) && w.ai !== 'db' : true) && !(S.bam || []).some(function (r) { return r[1] === 'ct' && r[0] === w.tu && r[4] === 'co' && r[5] === w.ai; })) R.push({ loai: 'ct', id: w.tu + w.ai, w: w });
      });
    }
    S.bg.forEach(function (b) { if (b.st === 'Chờ nhận' && (S.toi ? minh(b.den) : b.den !== 'db' && !/^gv:/.test(b.den))) R.push({ loai: 'bg', id: b.id, b: b }); });
    return R.filter(function (m) { return !(hoan[mucId(m)] > Date.now()); });
  }
  /* đang gõ chữ hoặc đang mở hộp khác thì chờ, nhưng không chờ quá 2 phút */
  function ban() { var a = document.activeElement; return Date.now() - cham < 12e3 && !!a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || [].some.call(document.querySelectorAll('dialog[open]'), function (d) { return d !== hop; }); }
  function nhac() {
    if (!S || NHUNG || !document.querySelector('#app .wr.body, #app .hero.s')) return;
    var L = can(new Date()), mo = hop && hop.open;
    if (!L.length) { if (mo) { hop.close(); loiN = ''; } choTu = 0; return; }
    if (!mo) {
      if (Date.now() - lanTai > 6e4) { tai(); return; }   /* máy khác có thể vừa bấm: lấy bản mới rồi mới hiện */
      if (ban()) { choTu = choTu || Date.now(); if (Date.now() - choTu < 12e4) return; }
    }
    choTu = 0; veHop(L); if (!hop.open) hop.showModal();
  }
  function de(m, ms) { hoan[mucId(m)] = Date.now() + ms; }
  /* tài khoản dùng chung chưa chọn tên thì chưa ghi được ai bấm */
  function lam(m, b, ms) {
    if (!S.toi && !chon) { loiN = 'Chọn tên của bạn trước rồi mới bấm được nhé.'; nhac(); hop.querySelector('.kc-b').scrollTop = 0; return; }
    [].forEach.call(hop.querySelectorAll('button'), function (x) { x.disabled = true; });
    gui(b).then(function (e) { loiN = e; if (!e && ms) de(m, ms); if (e) veHop(can(new Date())); nhac(); if (!e) ve(); });
  }
  function chips(ds, f) { return el('div', { class: 'kc-c', role: 'group', 'aria-label': 'Tên của bạn' }, ds.map(function (k) { return el('button', { type: 'button', 'aria-pressed': String(chon === k), onclick: function () { chon = k; loiN = ''; f(); } }, ten(k)); })); }
  function dongLop(m, loai) {
    var x = m.x, da = bam(loai, x.d, x.lop, x.tu).filter(function (r) { return r[4] === 'chua'; }), cu = da[da.length - 1];
    var o = function (kq) { return function () { lam(m, { type: 'kc_bam', loai: loai, ngay: x.d, lop: x.lop, tu: x.tu, kq: kq }, kq === 'chua' ? LAI : 0); }; };
    return el('li', { class: 'kc-d' }, [el('div', { class: 't' }, [el('b', {}, loai === 'vd' ? 'Upload video test lớp ' + x.lop + ' lên Drive' : x.lop), el('small', {}, [x.d < S.nay ? thu(x.d) : '', x.tu + ' - ' + x.den, x.gv, x.ta.length ? 'Trợ giảng ' + x.ta.map(tat).join(', ') : ''].filter(Boolean).join(' · ')), cu ? el('small', {}, tat(cu[5]) + ' bấm chưa lúc ' + cu[6].slice(11)) : null]),
      el('div', { class: 'kc-w' }, loai === 'dd' ? [nut('Đã điểm danh', 'g', o('co')), nut('Chưa điểm danh', '', o('chua'))] : [nut('Đã up', 'g', o('co')), nut('Chưa up', '', o('chua'))])]);
  }
  function loiDan(w) {
    if (w.loi) return w.loi;
    return goi(w.ai) + ' ơi, tuần ' + dm(w.tu) + ' đến ' + dm(w.den) + ' em phụ trách content nha. Hôm nào đi làm em lên lịch đăng nguyên tuần luôn.\n\nBài đăng gắn sẵn trong sheet, em bổ sung caption rồi lên lịch đăng vào buổi tối mỗi ngày, khoảng 19h.\n\nĐăng trên Facebook, TikTok, Zalo trung tâm. Zalo với TikTok không lên lịch được thì hôm nào đi làm thì đăng.';
  }
  function link(w) { return el('a', { href: SHEET + (w.sh != null ? '#gid=' + w.sh : ''), target: '_blank', rel: 'noopener' }, 'Mở sheet tuần ' + w.tab); }
  function veHop(L) {
    if (!hop) { hop = el('dialog', { class: 'kc-n', 'aria-label': 'Nhắc việc trong ca' }); hop.addEventListener('cancel', function (e) { e.preventDefault(); }); hop.addEventListener('keydown', function (e) { if (e.key === 'Escape') e.preventDefault(); }); document.body.append(hop); }
    var N = function (l) { return L.filter(function (m) { return m.loai === l; }); }, K = [], dd = N('dd'), vd = N('vd'), kc = N('kc'), ct = N('ct'), bg = N('bg');
    var y = hop.querySelector('.kc-b'), y0 = y ? y.scrollTop : 0;
    if (loiN) K.push(el('p', { class: 'kc-er', role: 'alert' }, loiN));
    if (!S.toi) K.push(el('div', {}, [el('h3', {}, 'Bạn là ai?'), chips(S.ng, function () { veHop(can(new Date())); })]));
    if (dd.length) K.push(el('section', {}, [el('h3', {}, 'Lớp đã điểm danh chưa?'), el('small', {}, 'Lớp vào học quá ' + TRE + ' phút mà web chưa có điểm danh. Bấm Chưa thì 5 phút nữa hỏi lại.'), el('ul', {}, dd.map(function (m) { return dongLop(m, 'dd'); }))]));
    if (vd.length) K.push(el('section', {}, [el('h3', {}, 'Video test đã lên Drive chưa?'), el('ul', {}, vd.map(function (m) { return dongLop(m, 'vd'); }))]));
    if (kc.length) K.push(el('section', {}, [el('h3', {}, 'Điền checklist kết ca'), el('ul', {}, kc.map(function (m) { var g = caCua(m.n); return el('li', { class: 'kc-d' }, [el('div', { class: 't' }, [el('b', {}, ten(m.n)), el('small', {}, 'Ca ' + g.map(function (x) { return x.join(' - '); }).join(', '))]), el('div', { class: 'kc-w' }, [nut('Điền ngay', 's', function () { if (!S.toi) chon = m.n; de(m, 6 * LAI); hop.close(); PKKC.mo(); nhac(); }), nut('5 phút nữa', '', function () { de(m, LAI); nhac(); })])]); }))]));
    if (bg.length) K.push(el('section', {}, [el('h3', {}, 'Việc được bàn giao cho ' + (S.toi ? 'bạn' : 'team')), el('ul', {}, bg.map(function (m) { var b = m.b, o = function (kq) { return function () { if (!S.toi) chon = b.den; lam(m, { type: 'kc_bg_tl', id: b.id, kq: kq }); }; }; return el('li', { class: 'kc-d' }, [el('div', { class: 't' }, [el('b', {}, b.t), b.gc ? el('p', {}, b.gc) : null, el('small', {}, ten(b.tu) + ' giao' + (S.toi ? '' : ' cho ' + ten(b.den)) + ' lúc ' + b.luc.slice(11) + ' ngày ' + dm(b.ngay))]), el('div', { class: 'kc-w' }, [nut('Đã nhận', 's', o('nhan')), nut('Đã làm xong', 'g', o('xong')), nut('Để sau', '', function () { de(m, 12 * LAI); nhac(); })])]); }))]));
    ct.forEach(function (m) { var w = m.w; K.push(el('section', {}, [el('h3', {}, 'Content tuần ' + w.tab + ': ' + goi(w.ai)), el('div', { class: 'kc-loi' }, loiDan(w)), el('p', {}, [link(w), w.bai.length ? ' · ' + w.bai.length + ' bài, đã lên lịch ' + w.bai.filter(function (b) { return b[2]; }).length : ' · chưa có bài nào']),
      el('div', { class: 'kc-w', style: 'margin-top:10px' }, [nut('Đã nhận', 's', function () { if (!S.toi) chon = w.ai; lam(m, { type: 'kc_bam', loai: 'ct', ngay: w.tu, kq: 'co' }); }), nut('Để sau, 1 tiếng nữa nhắc', '', function () { de(m, 12 * LAI); nhac(); })])])); });
    hop.replaceChildren(el('div', { class: 'kc-h' }, [el('img', { src: BOO, alt: '' }), el('div', {}, [el('h2', {}, 'Boo nhắc ' + L.length + ' việc'), el('small', {}, thu(iso(new Date())))])]), el('div', { class: 'kc-b' }, K));
    hop.querySelector('.kc-b').scrollTop = y0;
  }

  /* ---------- mục Kết ca ---------- */
  function chonDen(v, f) {
    var tr = toi(), o = function (k) { return el('option', { value: k }, ten(k)); }, s = el('select', { 'aria-label': 'Bàn giao cho' }, [el('option', { value: '' }, 'Chọn người nhận'), el('optgroup', { label: 'Văn phòng' }, S.ng.filter(function (k) { return k !== tr; }).map(o)), el('optgroup', { label: 'Dashboard' }, o('db')), el('optgroup', { label: 'Giáo viên' }, S.gvs.map(function (g) { return o('gv:' + g); }))]);
    s.value = v || ''; s.onchange = function () { f(s.value); }; return s;
  }
  function nhanDd(x) { var w = S.dd[x.lop], b = daBam(bam('dd', x.d, x.lop, x.tu)); return w ? el('span', { class: 'kc-g x' }, 'Đã điểm danh trên web · vắng ' + w[1]) : b ? el('span', { class: 'kc-g v' }, tat(b[5]) + ' báo đã điểm danh ' + b[6].slice(11) + ', web chưa có') : ph(x.tu) + TRE <= new Date().getHours() * 60 + new Date().getMinutes() ? el('span', { class: 'kc-g d' }, 'Chưa điểm danh') : el('span', { class: 'kc-g n' }, 'Chưa tới giờ'); }
  function nhanVd(x) { var b = daBam(bam('vd', x.d, x.lop, x.tu)), n = new Date(); return b ? el('span', { class: 'kc-g x' }, tat(b[5]) + ' đã up video ' + b[6].slice(11)) : x.d < S.nay || ph(x.den) <= n.getHours() * 60 + n.getMinutes() ? el('span', { class: 'kc-g d' }, 'Chưa up video test') : el('span', { class: 'kc-g n' }, 'Có test, up video sau ' + x.den); }
  function khungLop() {
    var L = S.lop.filter(function (x) { return x.d === S.nay || x.t && !daBam(bam('vd', x.d, x.lop, x.tu)); });
    return el('section', { class: 'kc-k' }, [el('h3', {}, 'Lớp hôm nay')].concat(L.length ? el('ul', {}, L.map(function (x) { return el('li', { class: 'kc-d' }, [el('div', { class: 't' }, [el('b', {}, x.lop), el('small', {}, [x.d < S.nay ? thu(x.d) : '', x.tu + ' - ' + x.den, x.gv].filter(Boolean).join(' · '))]), el('div', { class: 'kc-w' }, [x.d === S.nay ? nhanDd(x) : null, x.t ? nhanVd(x) : null].filter(Boolean))]); })) : el('p', {}, 'Hôm nay không có lớp.')));
  }
  function khungBg() {
    var er = el('p', { class: 'kc-er', role: 'alert' }), T = S.bg.slice().reverse(), dong = function (b) {
      var tl = function (kq) { return function () { gui({ type: 'kc_bg_tl', id: b.id, kq: kq }).then(function (e) { if (e) er.textContent = e; else ve(); }); }; }, nhanDuoc = b.st !== 'Đã xong' && (minh(b.den) || S.toi === 'db');
      return el('li', { class: 'kc-d' }, [el('div', { class: 't' }, [el('b', {}, b.t), b.gc ? el('p', {}, b.gc) : null, el('small', {}, ten(b.tu) + ' → ' + ten(b.den) + ' · ' + dm(b.ngay) + ' ' + b.luc.slice(11))]), el('span', { class: 'kc-g ' + (b.st === 'Đã xong' ? 'x' : b.st === 'Đã nhận' ? 'n' : 'v') }, b.st + (b.ai && b.ai !== b.den ? ' (' + tat(b.ai) + ')' : '')), nhanDuoc ? el('div', { class: 'kc-w' }, [b.st === 'Chờ nhận' ? nut('Đã nhận', '', tl('nhan')) : null, nut('Đã làm xong', 'g', tl('xong'))].filter(Boolean)) : null]);
    }, mo = T.filter(function (b) { return b.st !== 'Đã xong'; }), xg = T.filter(function (b) { return b.st === 'Đã xong'; }).slice(0, 5), form = null;
    if (bgMo) {
      var t = el('input', { placeholder: 'Việc cần bàn giao', maxlength: 200, 'aria-label': 'Việc cần bàn giao' }), g = el('input', { placeholder: 'Ghi chú', maxlength: 300, 'aria-label': 'Ghi chú' }); t.value = bgMo.t; g.value = bgMo.gc; t.oninput = function () { bgMo.t = t.value; }; g.oninput = function () { bgMo.gc = g.value; };
      form = el('div', { style: 'display:grid;gap:8px;margin:8px 0' }, [t, chonDen(bgMo.to, function (v) { bgMo.to = v; }), g, el('div', { class: 'kc-w' }, [nut('Gửi bàn giao', 's', function () { gui({ type: 'kc_bg', t: bgMo.t, gc: bgMo.gc, to: bgMo.to }).then(function (e) { if (e) er.textContent = e; else { bgMo = null; ve(); } }); }), nut('Huỷ', '', function () { bgMo = null; ve(); })])]);
    }
    return el('section', { class: 'kc-k' }, [el('div', { class: 'kc-top' }, [el('h3', { style: 'font-size:22px;margin-right:auto' }, 'Bàn giao'), bgMo ? null : nut('＋ Bàn giao việc', 's', function () { bgMo = { t: '', to: '', gc: '' }; ve(); })].filter(Boolean)), form, er, mo.length || xg.length ? el('ul', {}, mo.concat(xg).map(dong)) : el('p', {}, 'Chưa có việc bàn giao.')].filter(Boolean));
  }
  function khungCt() {
    if (!S.ct || !S.ct.length) return el('section', { class: 'kc-k' }, [el('h3', {}, 'Content'), el('p', {}, S.ctLoi ? 'Chưa đọc được sheet lịch đăng content.' : 'Sheet chưa có tab cho tuần này và tuần sau.')]);
    return el('section', { class: 'kc-k' }, [el('h3', {}, 'Phụ trách content')].concat(S.ct.map(function (w) {
      var ok = S.bam.filter(function (r) { return r[1] === 'ct' && r[0] === w.tu && r[5] === w.ai && r[4] === 'co'; })[0], sua = ql(), du = w.bai.length && !w.trong && w.bai.every(function (b) { return b[2]; }), K = [el('div', { class: 't' }, [el('b', {}, 'Tuần ' + w.tab + ': ' + (w.ai ? ten(w.ai) : 'chưa có người phụ trách')), el('small', {}, [w.bai.length + ' bài, đã lên lịch ' + w.bai.filter(function (b) { return b[2]; }).length, w.trong ? w.trong + ' dòng chưa có nội dung' : ''].filter(Boolean).join(' · ')), link(w)]), el('span', { class: 'kc-g ' + (ok || du ? 'x' : w.ai ? 'v' : 'd') }, du ? 'Đã lên lịch đủ bài' : ok ? 'Đã nhận ' + ok[6].slice(11) + ' ngày ' + dm(ok[6]) : w.ai ? S.nay < add(w.tu, -2) ? 'Báo từ ' + thu(add(w.tu, -2)) : 'Chờ bấm nhận' : 'Cần chọn người')];
      if (sua && w.ai && w.t2 && w.t2.length && w.t2.indexOf(w.ai) < 0) K.push(el('p', { class: 'kc-er', style: 'flex:1 0 100%' }, tat(w.ai) + ' không có ca ' + thu(w.tu) + '. Có ca hôm đó: ' + w.t2.map(tat).join(', ') + '.'));
      if (sua && moCt !== w.tu) K.push(nut('Đổi người, sửa lời dặn', '', function () { moCt = w.tu; ve(); }));
      if (sua && moCt === w.tu) {
        var s = el('select', { 'aria-label': 'Người phụ trách' }, S.ng.map(function (k) { return el('option', { value: k }, ten(k)); })), tx = el('textarea', { 'aria-label': 'Lời dặn', maxlength: 1500 }), er = el('p', { class: 'kc-er', role: 'alert' }), mau = !w.loi;
        s.value = w.ai; tx.value = loiDan(w); s.onchange = function () { if (mau) tx.value = loiDan(Object.assign({}, w, { ai: s.value, loi: '' })); }; tx.oninput = function () { mau = false; };
        K.push(el('div', { style: 'flex:1 0 100%;display:grid;gap:8px' }, [s, tx, er, el('div', { class: 'kc-w' }, [nut('Lưu', 's', function () { gui({ type: 'kc_ct', tuan: w.tu, ai: s.value, loi: mau ? '' : tx.value }).then(function (e) { if (e) er.textContent = e; else { moCt = ''; ve(); } }); }), nut('Huỷ', '', function () { moCt = ''; ve(); })])]));
      }
      return el('div', { class: 'kc-d' }, K);
    })));
  }
  /* bản nháp nhớ trên máy theo người và ngày, gửi xong thì xoá */
  function nhoK() { return 'pk-ketca|' + toi() + '|' + S.nay; }
  function luuNhap() { try { localStorage.setItem(nhoK(), JSON.stringify(F)); } catch (e) {} }
  function moi() {
    var k = toi(), cu = S.kc.filter(function (r) { return r.ai === k && r.d === S.nay && r.v && r.v.length; })[0], o = null;
    try { o = JSON.parse(localStorage.getItem(nhoK())); } catch (e) {}
    if (o && o.v) { F = o; F.k = k; return; }
    if (cu) { var ta = cu.v.filter(function (v) { return v.k === 'ta'; })[0]; F = { k: k, v: cu.v.map(function (v) { return Object.assign({}, v, { x: v.x ? 1 : 0 }); }), ta: ta && !/^Trợ giảng: không/.test(ta.t) ? ta.t.replace(/^Trợ giảng:\s*/, '').split(', ') : [], ko: !!ta && /^Trợ giảng: không/.test(ta.t) }; return; }
    F = { k: k, ta: S.lop.filter(function (x) { return x.d === S.nay && x.ta.indexOf(k) >= 0; }).map(function (x) { return x.lop; }), ko: false, v: BB.map(function (b) { return { k: b[0], t: b[1], x: null, gc: '', to: '' }; }) };
  }
  function xc(v, a, b) { var o = function (t, c, i) { return el('button', { type: 'button', class: c, 'aria-pressed': String(v.x === i), onclick: function () { v.x = i; if (i) v.to = ''; luuNhap(); ve(); } }, t); }; return el('div', { class: 'kc-x' }, [o(a || 'Xong', 'a', 1), o(b || 'Chưa xong', 'b', 0)]); }
  function dongViec(v, phu, bo) {
    var K = [el('div', { class: 't' }, [el('b', {}, v.t), phu ? el('small', {}, phu) : null]), xc(v), bo ? el('button', { type: 'button', class: 'kc-bo', 'aria-label': 'Bỏ việc: ' + v.t, onclick: bo }, 'Bỏ') : null];
    if (v.x === 0) { var g = el('input', { placeholder: 'Còn phần nào, cần lưu ý gì', maxlength: 300 }); g.value = v.gc; g.oninput = function () { v.gc = g.value; luuNhap(); }; K.push(el('div', { class: 'kc-p' }, [el('label', {}, ['Bàn giao cho', chonDen(v.to, function (x) { v.to = x; luuNhap(); })]), el('label', {}, ['Ghi chú', g])])); }
    return el('li', { class: 'kc-d' }, K);
  }
  function khungForm() {
    var k = toi(); if (!k) return el('section', { class: 'kc-k' }, [el('h3', {}, 'Checklist kết ca'), el('p', {}, 'Bạn là ai?'), chips(S.ng, ve)]);
    if (!F || F.k !== k) moi();
    var gui0 = S.kc.filter(function (r) { return r.ai === k && r.d === S.nay; })[0], ca = caCua(k), er = el('p', { class: 'kc-er', role: 'alert' }), bb = function (n) { return F.v.filter(function (v) { return v.k === n; })[0]; }, them = F.v.filter(function (v) { return !/^(dd|ta|den)$/.test(v.k); });
    var lop = S.lop.filter(function (x) { return x.d === S.nay; }), cuaMinh = lop.filter(function (x) { return !ca.length || trongCa(k, x); }), thieu = cuaMinh.filter(function (x) { return !ddXong(x); }), test = lop.filter(function (x) { return x.t && !daBam(bam('vd', x.d, x.lop, x.tu)); });
    var tenLop = lop.map(function (x) { return x.lop; }).concat(F.ta).filter(function (x, i, a) { return a.indexOf(x) === i; });
    var ta = el('li', { class: 'kc-d' }, [el('div', { class: 't' }, [el('b', {}, 'Trợ giảng'), el('small', {}, 'Lớp trong lịch dạy đã chọn sẵn, bấm để sửa.')]), el('div', { class: 'kc-c', style: 'flex:1 0 100%;margin:0' }, tenLop.map(function (t) { return el('button', { type: 'button', 'aria-pressed': String(F.ta.indexOf(t) >= 0), onclick: function () { var i = F.ta.indexOf(t); if (i < 0) F.ta.push(t); else F.ta.splice(i, 1); F.ko = false; luuNhap(); ve(); } }, t); }).concat(el('button', { type: 'button', 'aria-pressed': String(F.ko), onclick: function () { F.ko = !F.ko; if (F.ko) F.ta = []; luuNhap(); ve(); } }, 'Hôm nay không trợ giảng')))]);
    var themViec = function (t) { t = t.trim(); if (!t || F.v.some(function (v) { return v.t.toLowerCase() === t.toLowerCase(); })) return; F.v.push({ k: '', t: t, x: 1, gc: '', to: '' }); luuNhap(); ve(); };
    var o = el('input', { placeholder: 'Ghi việc khác', maxlength: 200, 'aria-label': 'Việc khác', enterkeyhint: 'done' }); o.onkeydown = function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); themViec(o.value); } };
    var guiDi = function (e) {
      if (o.value.trim()) themViec(o.value);
      var n = [['dd', 'Điểm danh'], ['den', 'Kiểm tra đèn, điện, máy lạnh']].filter(function (b) { return bb(b[0]).x == null; }).map(function (b) { return b[1]; }); if (!F.ta.length && !F.ko) n.splice(1, 0, 'Trợ giảng');
      if (n.length) { er.textContent = 'Còn mục bắt buộc chưa chọn: ' + n.join('; ') + '.'; return; }
      var V = F.v.map(function (v) { return v.k === 'ta' ? { k: 'ta', t: F.ko ? 'Trợ giảng: không có lớp' : 'Trợ giảng: ' + F.ta.join(', '), x: 1, gc: '', to: '' } : v; }), nutG = e.currentTarget; nutG.disabled = true; er.textContent = '';
      gui({ type: 'kc_luu', ngay: S.nay, ca: ca.map(function (g) { return g.join('-'); }).join(', '), viec: V }).then(function (x) { nutG.disabled = false; if (x) { er.textContent = x; return; } try { localStorage.removeItem(nhoK()); } catch (z) {} F = null; ve(); if (hop && hop.open) nhac(); scrollTo(0, 0); });
    };
    return el('section', { class: 'kc-k' }, [el('h3', {}, 'Checklist kết ca của ' + ten(k)), el('small', {}, ca.length ? 'Ca hôm nay ' + ca.map(function (g) { return g.join(' - '); }).join(', ') : 'Hôm nay không có ca trong Lịch văn phòng'),
      gui0 ? el('p', { class: 'kc-g x', style: 'margin:8px 0' }, 'Đã gửi lúc ' + gui0.luc.slice(11) + '. Sửa rồi gửi lại được.') : null,
      el('h3', { style: 'font-size:19px;margin-top:14px' }, 'Bắt buộc'), el('ul', {}, [dongViec(bb('dd'), !cuaMinh.length ? 'Không có lớp nào trong ca.' : thieu.length ? 'Web chưa thấy điểm danh: ' + thieu.map(function (x) { return x.lop; }).join(', ') : 'Đủ ' + cuaMinh.length + ' lớp trong ca.'), ta, dongViec(bb('den'))]),
      test.length ? el('p', { class: 'kc-er', style: 'margin:6px 0' }, 'Chưa up video test: ' + test.map(function (x) { return x.lop; }).join(', ')) : null,
      el('h3', { style: 'font-size:19px;margin:14px 0 6px' }, 'Hôm nay làm gì nữa?')].concat(NHANH.map(function (n) { return el('div', {}, [el('span', { class: 'kc-lb' }, n[0]), el('div', { class: 'kc-c', role: 'group', 'aria-label': n[0] }, n[1].map(function (t) { var co = F.v.filter(function (v) { return v.t === t; })[0]; return el('button', { type: 'button', 'aria-pressed': String(!!co), onclick: function () { if (co) { F.v.splice(F.v.indexOf(co), 1); luuNhap(); ve(); } else themViec(t); } }, t); }))]); }),
      el('div', { class: 'kc-them' }, [o, nut('Thêm', '', function () { themViec(o.value); })]), them.length ? el('ul', {}, them.map(function (v) { return dongViec(v, '', function () { F.v.splice(F.v.indexOf(v), 1); luuNhap(); ve(); }); })) : null,
      el('div', { style: 'margin-top:14px;display:grid;gap:10px;justify-items:start' }, [er, nut(gui0 ? 'Gửi lại kết ca' : 'Gửi kết ca', 's', guiDi)]))
      .filter(Boolean));
  }
  function khungDoi() {
    var d = S.ngay, nay = d === S.nay, R = S.kc.filter(function (r) { return r.d === d; }), ds = R.map(function (r) { return r.ai; }).concat(nay ? phai().filter(function (k) { return !xongCa(k, d); }) : []);
    return el('section', { class: 'kc-k' }, [el('h3', {}, 'Kết ca của team')].concat(ds.length ? el('div', { class: 'kc-ds', style: 'margin-top:10px' }, ds.map(function (k) {
      var r = R.filter(function (x) { return x.ai === k; })[0], v = r && r.v || [], ca = r ? r.ca : caCua(k).map(function (g) { return g.join('-'); }).join(', ');
      return el('div', { class: 'kc-k' }, [el('b', { style: 'font-size:18px' }, ten(k)), el('small', {}, ca ? 'Ca ' + ca : ''), el('span', { class: 'kc-g ' + (r ? 'x' : 'v') }, r ? 'Gửi lúc ' + r.luc.slice(11) : 'Chưa gửi'),
        v.length ? el('ul', {}, v.filter(function (x) { return !x.x; }).concat(v.filter(function (x) { return x.x; })).map(function (x) { return el('li', {}, [(x.x ? '✅ ' : '⏳ ') + x.t, x.gc || x.to ? el('small', {}, [x.gc, x.to ? 'Bàn giao cho ' + ten(x.to) : ''].filter(Boolean).join(' · ')) : null]); })) : null]);
    })) : el('p', {}, 'Ngày này chưa ai gửi kết ca.')));
  }
  function ve() {
    if (!root || !root.isConnected) return;
    if (!S) { root.replaceChildren(el('p', {}, 'Đang tải…')); return; }
    var Q = ql(), n = el('input', { type: 'date', 'aria-label': 'Ngày', max: S.nay, style: 'width:auto' }); n.value = S.ngay; n.onchange = function () { ngayXem = n.value && n.value !== S.nay ? n.value : ''; tai(); };
    root.replaceChildren(el('div', { class: 'kc' }, [el('div', { class: 'kc-top' }, [el('h2', {}, 'Kết ca · ' + thu(S.ngay)), Q ? n : null].filter(Boolean)),
      el('div', { class: 'kc-hai' }, [el('div', {}, Q ? [khungDoi(), khungLop()] : [khungForm()]), el('div', {}, Q ? [khungCt(), khungBg()] : [khungLop(), khungBg(), khungCt()])])]));
  }
  ['keydown', 'input'].forEach(function (k) { document.addEventListener(k, function () { cham = Date.now(); }, true); });
  window.PKKC = {
    TEN: '✅ Kết ca', can: function (t) { return can(t); }, mo: function () {},   /* trang chủ gán: mở mục Kết ca */
    init: function (ep, u, p) {
      var lan1 = !EP; EP = ep; U = u; P = p; if (!document.getElementById('kc-css')) document.head.append(el('style', { id: 'kc-css' }, css)); if (NHUNG) return; tai();
      if (lan1) { setInterval(function () { if (!document.hidden) nhac(); }, 5e3); setInterval(function () { if (!document.hidden && Date.now() - cham > 2e4) tai(); }, 24e4); }
    },
    mount: function (r) { root = r; ve(); if (!S || Date.now() - lanTai > 3e4) tai().then(function (e) { if (e && !S) r.replaceChildren(el('p', {}, e)); }); }
  };
})();
