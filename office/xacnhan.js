/* ⬆️ Xác nhận lên cấp, dùng chung cho Giáo viên, Văn phòng, Dashboard (Apps Script nhóm xl*).
   PKXL.hop()                       khung thông báo, đặt vào trang trước; trống thì tự ẩn
   PKXL.init(EP, u, p, { vp: 1 })   gọi sau khi đăng nhập. vp: xem và nhắc mọi lớp; so: thêm 3 thẻ số ở Dashboard. Không có vp: giáo viên chọn kết quả từng bé
   Lớp vừa Mock test xong mà chưa có điểm (PKMT.cho, office/mock.js): giáo viên thấy khung tím, Văn phòng và Dashboard thấy lớp trong danh sách.
   Có kết quả rồi thì Văn phòng, Dashboard bấm Xếp lớp: chọn bé, chọn lớp đang mở hoặc tạo lớp mới ngay tại đó (Apps Script xl_lop, xl_xep, xl_ket).
   Lớp còn 2 buổi trở xuống là hiện; giáo viên gửi xong thì lời nhắc đỏ đổi thành khung xanh. Lịch dạy không tự lên khoá nữa, xem LC_CHO trong lich-core.js. */
(function () {
  var el = PKC.el, EP = '', U = '', P = '', K = {}, DS = [], hop = null, luc0 = 0, XEP = null, BOO = new URL('../theme/boo/', document.currentScript.src).href;
  var CH = ['Lên cấp tiếp theo', 'Học tốt, test chuyển cấp', 'Học chậm, xem xét học lại'];
  var css = '.xl-k[hidden]{display:none!important}.xl-k{display:grid;gap:12px;margin:14px 0;color:#22264A;font:600 16px/1.45 Nunito,"Segoe UI",sans-serif}.xl-k h3,.xl-d h2{font-family:"Baloo 2",Nunito,sans-serif}.xl-k p,.xl-d p{margin:0}' +
    '.xl-b{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;min-height:44px;font:800 16px/1.25 Nunito,sans-serif;border:2px solid #32469D;border-radius:99px;background:#fff;color:#32469D;padding:9px 18px}.xl-b:hover{background:#FFF1C2}.xl-b.s{background:#32469D;color:#fff}.xl-b.r{background:#C8102E;border-color:#C8102E;color:#fff}.xl-b:focus-visible,.xl-o button:focus-visible{outline:3px solid #F5931E;outline-offset:2px}.xl-b:disabled{opacity:.5;cursor:default}' +
    '.xl-a{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 18px;align-items:center;background:#C8102E;color:#fff;border-radius:26px;padding:16px 22px}.xl-a img{width:100px;height:auto;grid-row:1/3}.xl-a h3{margin:0;color:inherit;font-size:clamp(20px,2.6vw,27px);line-height:1.15}.xl-a .w{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center}.xl-a .xl-b{color:#C8102E;border-color:#fff}.xl-a.ok{background:#DDF4EA;color:#22264A}.xl-a.ok h3{color:#00754F}.xl-a.ok .xl-b{color:#32469D;border-color:#32469D}.xl-a.ok img{width:76px}.xl-a.m{background:#5B2BB5}.xl-a.m .xl-b{color:#5B2BB5}' +
    '.xl-c{background:#fff;border:2px solid #F2E3A6;border-radius:22px;padding:16px 18px}.xl-c h3{margin:0;font-size:25px;line-height:1.2;color:#32469D}.xl-c h3 span{background:#C8102E;color:#fff;border-radius:99px;font:800 15px Nunito,sans-serif;padding:3px 10px;vertical-align:3px;margin-left:8px}.xl-c ul{list-style:none;margin:6px 0 0;padding:0}.xl-c li{border-top:2px solid #F2E3A6;padding:12px 0;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1.2fr) auto;gap:8px 18px;align-items:center}.xl-c li:first-child{border:0}.xl-c li b{font:800 21px/1.2 "Baloo 2",Nunito,sans-serif;color:#32469D;display:block}.xl-c small{display:block;color:#555A7C;font-size:15px;font-weight:600}.xl-c .w{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}' +
    '.xl-t{display:inline-block;border-radius:14px;padding:4px 12px;font-weight:800;font-size:15px;line-height:1.3}.xl-t.d{background:#FFE1E1;color:#A00C24}.xl-t.w{background:#FFE88A;color:#22264A}.xl-t.g{background:#DDF3E6;color:#0B6B3A}.xl-t.n{background:#E6EAFB;color:#26367E}' +
    '.xl-n{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}.xl-n div{border-radius:20px;padding:12px 16px;color:#fff;font-weight:800;line-height:1.25}.xl-n b{display:block;font:800 32px/1.1 "Baloo 2",sans-serif}' +
    '.xl-d{font-family:Nunito,"Segoe UI",sans-serif;font-weight:700;color:#22264A}.xl-d .hd2{align-items:center;gap:10px}.xl-d .m{color:#555A7C;font-weight:700;margin:4px 0 12px}.xl-h{border-top:2px solid #F2E3A6;padding:14px 0;display:grid;grid-template-columns:minmax(150px,230px) minmax(0,1fr);gap:8px 18px;align-items:start}.xl-h>div:first-child{grid-row:1/3;font-weight:700;color:#555A7C;font-size:15px;line-height:1.4}.xl-h b{display:block;font-size:18px;color:#22264A}.xl-h>input,.xl-h>p,.xl-h>.xl-e{grid-column:2}' +
    '.xl-o{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.xl-o button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;min-height:50px;border:2px solid #C5CBE4;border-radius:14px;background:#fff;color:#22264A;font:800 16px/1.2 Nunito,sans-serif;padding:8px;display:grid;place-items:center}.xl-o button[aria-pressed=true]{color:#fff}.xl-o .c0[aria-pressed=true]{background:#00754F;border-color:#00754F}.xl-o .c1[aria-pressed=true]{background:#32469D;border-color:#32469D}.xl-o .c2[aria-pressed=true]{background:#B8492C;border-color:#B8492C}' +
    '.xl-d input{box-sizing:border-box;width:100%;min-height:46px;margin:0;border:2px solid #C5CBE4;border-radius:12px;background:#fff;color:#22264A;font:700 16px Nunito,sans-serif;padding:6px 12px}.xl-d input[aria-invalid=true]{border-color:#C8102E;background:#FFF6F6}.xl-d input:focus{outline:3px solid #F5931E}.xl-e{color:#B3101F!important;font-weight:800;margin:0}.xl-e:empty{display:none}' +
    '.xl-f{position:sticky;bottom:-26px;background:#fff;border-top:2px solid #F2E3A6;padding:12px 0 26px;margin:0 0 -26px;display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center}.xl-f .xl-e{flex:1 1 100%}.xl-pg{height:12px;border-radius:9px;background:#ECECF3;overflow:hidden;flex:1 1 140px}.xl-pg i{display:block;height:100%;background:#00754F}' +
    '.xl-d input[type=checkbox]{width:24px;min-height:24px;height:24px;padding:0;margin:2px 10px 0 0;accent-color:#32469D;flex:none}.xl-d select{box-sizing:border-box;width:100%;min-height:46px;margin:0;border:2px solid #C5CBE4;border-radius:12px;background:#fff;color:#22264A;font:700 16px Nunito,sans-serif;padding:6px 10px}.xl-d select:focus{outline:3px solid #F5931E}' +
    '.xl-x{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;align-items:start}.xl-x section{border:2px solid #F2E3A6;border-radius:18px;padding:12px 16px}.xl-x h3{margin:0 0 8px;font-size:20px;color:#32469D}.xl-x .w{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 6px}.xl-x .w .xl-b{min-height:40px;padding:6px 14px;font-size:15px}' +
    '.xl-l{display:flex;gap:10px;align-items:flex-start;border-top:1px solid #F2E3A6;padding:10px 0;cursor:pointer}.xl-l>span{flex:1 1 auto;min-width:0}.xl-l b{font-size:17px;margin-right:6px}.xl-l small{display:block;color:#555A7C;font-size:14.5px;font-weight:600}.xl-l em{display:block;font-style:normal;font-weight:800;color:#00754F}.xl-l .xl-t{font-size:14px;padding:2px 10px}' +
    '.xl-p{display:grid;gap:8px;margin:0 0 8px}.xl-p button{all:unset;box-sizing:border-box;cursor:pointer;border:2px solid #C5CBE4;border-radius:14px;padding:9px 14px;font:700 15px/1.35 Nunito,sans-serif;color:#555A7C}.xl-p button b{display:block;font-size:17px;color:#22264A}.xl-p button[aria-pressed=true]{border-color:#32469D;background:#EEF1FC}.xl-p button:focus-visible{outline:3px solid #F5931E;outline-offset:2px}.xl-g{display:grid;gap:4px;font-size:14.5px;color:#555A7C;margin:0 0 8px}.xl-g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.xl-s{background:#F4F6FF;border-radius:12px;padding:8px 12px;margin:0 0 8px!important;font-size:15px}.xl-s:empty{display:none}' +
    '@media(max-width:720px){.xl-x{grid-template-columns:minmax(0,1fr)}.xl-c li,.xl-h{grid-template-columns:minmax(0,1fr)}.xl-h>input,.xl-h>p,.xl-h>.xl-e{grid-column:1}.xl-h>div:first-child{grid-row:auto}.xl-c .w{justify-content:flex-start}.xl-a{grid-template-columns:70px minmax(0,1fr);padding:14px 16px}.xl-a img,.xl-a.ok img{width:70px;grid-row:1}.xl-a .w{grid-column:1/3}.xl-o button{font-size:14.5px;padding:8px 4px}.xl-n{gap:8px}.xl-n div{padding:10px 12px;font-size:14px}.xl-d{padding:18px 16px!important}.xl-f{bottom:-18px;padding-bottom:18px;margin-bottom:-18px}.xl-f .xl-b{flex:1 1 auto}}';
  function css1() { if (!document.getElementById('xl-css')) document.head.append(el('style', { id: 'xl-css' }, [css])); }
  function post(b) { return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: U, pw: P }, b)) }).then(function (r) { return r.json(); }).then(function (j) { if (!j.ok) throw j.error || 'Chưa làm được. Thử lại sau ít phút nhé.'; return j; }); }
  function loi(e) { return typeof e === 'string' ? e : 'Chưa kết nối được. Thử lại sau ít phút nhé.'; }
  function luc(s) { var m = String(s || '').match(/^\d+-(\d+)-(\d+) (\d+:\d+)/); return m ? m[3] + ' ngày ' + +m[2] + '/' + +m[1] : ''; }
  function nay(s) { var d = new Date(), q = function (n) { return ('0' + n).slice(-2); }; return String(s).slice(0, 10) === d.getFullYear() + '-' + q(d.getMonth() + 1) + '-' + q(d.getDate()); }
  function co(c) { return String(c.gv || 'giáo viên').replace(/^Ms\.\s*/, 'Ms '); }
  function be(h) { return h.k ? h.k + ' (' + h.t + ')' : h.t; }
  function xong(h) { return h.o != null && (!h.o || !!String(h.nt).trim()); }
  function dem(c) { return c.hs.filter(xong).length; }
  function con(c) { var n = c.tong - c.buoi; return n > 0 ? 'còn ' + n + ' buổi là kết khoá' : 'đã tới buổi cuối khoá'; }
  function nut(t, k, f) { var b = el('button', { type: 'button', class: 'xl-b ' + (k || '') }, [t]); b.onclick = f; return b; }
  function hoa(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  /* đi học: điểm danh trên máy chủ; bài tập: bảng điểm của lớp trên trang này (PKC.res) */
  function soLieu(c, h) {
    var a = [], r = PKC.res && PKC.res[c.lop], g = function (s) { return String(s || '').toUpperCase().replace(/\s+/g, ' ').trim(); }, i = -1;
    if (h.di + h.vang) a.push('Đi học ' + h.di + '/' + (h.di + h.vang) + ' buổi');
    if (r) r.s.forEach(function (s, j) { if (g(s[0]) === g(h.t)) i = j; });
    if (i >= 0 && r.d.length) {
      var L = r.d.map(function (x) { return x.m[i]; }).filter(Boolean); a.push('Nộp ' + L.length + '/' + r.d.length + ' bài');
      if (L.length) a.push('Điểm bài tập ' + (L.reduce(function (t, x) { return t + x[1]; }, 0) / L.length / 10).toFixed(1).replace(/\.0$/, '').replace('.', ','));
    }
    return a;
  }

  /* ---------- khung thông báo ---------- */
  function ve() {
    if (!hop) return; hop.textContent = '';
    var L = DS.slice().sort(function (a, b) { return !!a.gui - !!b.gui || (a.tong - a.buoi) - (b.tong - b.buoi) || (a.lop < b.lop ? -1 : 1); });
    /* lớp có Mock test: bảng điểm Mock test thay cho bảng chọn kết quả, trừ lớp giáo viên đã gửi kết quả từ trước */
    var MT = window.PKMT && PKMT.lop ? PKMT : null, T = {}, M = [];
    L.forEach(function (c) { var t = !c.gui && MT && MT.lop(c.lop); if (t) { T[c.lop] = t; t.xl = c; M.push(t); } });
    if (MT) MT.cho().concat(K.vp ? [] : MT.moi()).forEach(function (t) { if (M.every(function (x) { return x.c.lop !== t.c.lop; })) { t.xl = L.filter(function (c) { return c.lop === t.c.lop; })[0]; M.push(t); } });
    L = L.filter(function (c) { return !T[c.lop]; });
    if (K.vp) veVp(L, M); else {
      L.forEach(function (c) { if (!c.gui) hop.append(nhacGv(c)); else if (Date.now() - new Date(c.gui.replace(' ', 'T')) < 7 * 864e5) hop.append(guiXong(c)); });
      M.forEach(function (x) { if (x.cho) hop.append(nhacMock(x)); else if (x.r && Date.now() - new Date(String(x.r.at).replace(' ', 'T')) < 7 * 864e5) hop.append(mockXong(x)); });
    }
    hop.hidden = !hop.firstChild;
  }
  function nhacGv(c) {
    return el('section', { class: 'xl-a' }, [el('img', { src: BOO + 'write.png', alt: '' }), el('div', {}, [el('h3', {}, [co(c) + ' ơi, lớp ' + c.lop + ' ' + con(c) + '!']),
      el('p', {}, ['Chọn kết quả cho từng bé nhé. Đã chọn ' + dem(c) + '/' + c.hs.length + ' bé.' + (c.nhac ? ' Trung tâm nhắc lúc ' + luc(c.nhac) + '.' : '')])]),
      el('div', { class: 'w' }, [nut('Chọn kết quả', '', function () { chon(c); }), el('span', {}, ['Lời nhắc còn hiện tới khi gửi xong.'])])]);
  }
  function guiXong(c) {
    return el('section', { class: 'xl-a ok' }, [el('img', { src: BOO + 'tick.png', alt: '' }), el('h3', {}, ['Đã gửi kết quả lớp ' + c.lop]),
      el('div', { class: 'w' }, [el('span', {}, ['Gửi lúc ' + luc(c.gui) + '. Văn phòng sẽ xếp lớp cho các bé.']), nut('Xem hoặc sửa', '', function () { chon(c); })])]);
  }
  function nhacMock(x) {
    return el('section', { class: 'xl-a m' }, [el('img', { src: BOO + 'plan.png', alt: '' }), el('div', {}, [el('h3', {}, ['Lớp ' + x.c.lop + ' vừa Mock test xong!']),
      el('p', {}, ['Nhập điểm từng kĩ năng' + (x.cuoi ? ' và chọn kết quả cho từng bé' : '') + ' nhé. Máy tự tính phần trăm.' + (x.xl && x.xl.nhac ? ' Trung tâm nhắc lúc ' + luc(x.xl.nhac) + '.' : '')])]),
      el('div', { class: 'w' }, [nut('Nhập điểm Mock test', '', function () { PKMT.nhap(x.c, null); }), el('span', {}, ['Lời nhắc còn hiện tới khi gửi xong.'])])]);
  }
  function mockXong(x) {
    return el('section', { class: 'xl-a ok' }, [el('img', { src: BOO + 'tick.png', alt: '' }), el('h3', {}, ['Đã gửi điểm Mock test lớp ' + x.c.lop]),
      el('div', { class: 'w' }, [el('span', {}, ['Gửi lúc ' + luc(x.r.at) + '.' + (x.cuoi ? ' Văn phòng sẽ xếp lớp cho các bé.' : '')]), nut('Xem hoặc sửa', '', function () { PKMT.nhap(x.c, x.r); })])]);
  }
  function veVp(L, M) {
    if (!L.length && !M.length) return; var cho = L.filter(function (c) { return !c.gui; }), sap = M.filter(function (x) { return x.xl; }), xong = M.filter(function (x) { return x.xl && x.r && x.cuoi; });
    M.sort(function (a, b) { return !!b.cho - !!a.cho || !!a.r - !!b.r || (a.c.lop < b.c.lop ? -1 : 1); });
    if (K.so) hop.append(el('div', { class: 'xl-n' }, [['#32469D', L.length + sap.length, 'Lớp sắp kết khoá'], ['#C8102E', cho.length, 'Lớp chờ giáo viên chọn'], ['#5B2BB5', M.filter(function (x) { return x.cho; }).length, 'Lớp chờ điểm Mock test'], ['#00754F', L.filter(function (c) { return c.gui; }).length + xong.length, 'Lớp chờ xếp lớp']].map(function (x) { return el('div', { style: 'background:' + x[0] }, [el('b', {}, [String(x[1])]), x[2]]); })));
    hop.append(el('section', { class: 'xl-c' }, [el('h3', {}, [M.some(function (x) { return !x.xl; }) ? '⬆️ Lớp sắp kết khoá, lớp vừa Mock test' : '⬆️ Lớp sắp kết khoá', el('span', {}, [String(L.length + M.length)])]), el('ul', {}, M.map(function (x) {
      var c = x.xl, err = el('p', { class: 'xl-e', role: 'alert' }), w = el('div', { class: 'w' }), sl = x.c.hs ? ', ' + x.c.hs + ' bé' : '';
      if (x.r) w.append(nut('Xem điểm', '', function () { PKMT.xem(x.r); })); else if (c && x.cho) w.append(nutNhac(c, err));
      if (c && x.r && x.cuoi) w.append(nut('Xếp lớp', 's', function () { xep(c.lop); }));
      return el('li', {}, [el('div', {}, [el('b', {}, [x.c.lop]), el('small', {}, [co(x.c) + '. ' + (x.r || x.cho ? 'Vừa Mock test buổi ' + x.buoi : 'Sắp Mock test buổi ' + x.sap) + (c ? ', ' + con(c) : '') + sl])]),
        el('div', {}, [el('span', { class: 'xl-t ' + (x.r ? 'g' : x.cho ? 'd' : 'w') }, [x.r ? 'Đã có điểm Mock test' + (c && x.cuoi ? ', ' + daXep(c) : '') : x.cho ? 'Chờ giáo viên nhập điểm Mock test' : 'Chưa tới buổi Mock test']),
          x.r ? el('small', {}, ['Gửi lúc ' + luc(x.r.at)]) : c && c.nhac ? el('small', {}, [(c.ai || 'Trung tâm') + ' nhắc lúc ' + luc(c.nhac)]) : '', err]), w]);
    }).concat(L.map(function (c) {
      var n = dem(c), err = el('p', { class: 'xl-e', role: 'alert' }), w = el('div', { class: 'w' });
      if (n || c.gui) w.append(nut('Xem kết quả', '', function () { xem(c); }));
      if (c.gui) w.append(nut('Xếp lớp', 's', function () { xep(c.lop); }));
      if (!c.gui) w.append(nutNhac(c, err));
      return el('li', {}, [el('div', {}, [el('b', {}, [c.lop]), el('small', {}, [co(c) + '. ' + hoa(con(c)) + ', ' + c.hs.length + ' bé'])]),
        el('div', {}, [el('span', { class: 'xl-t ' + (c.gui ? 'g' : n ? 'w' : 'd') }, [c.gui ? 'Giáo viên đã gửi, ' + daXep(c) : n ? 'Giáo viên đã chọn ' + n + '/' + c.hs.length + ' bé' : 'Giáo viên chưa chọn bé nào']),
          c.gui ? el('small', {}, ['Gửi lúc ' + luc(c.gui)]) : c.nhac ? el('small', {}, [(c.ai || 'Trung tâm') + ' nhắc lúc ' + luc(c.nhac)]) : '', err]), w]);
    })))]));
  }
  function nutNhac(c, err) {
    var b = nut(nay(c.nhac) ? 'Đã nhắc hôm nay' : 'Nhắc ' + co(c), nay(c.nhac) ? '' : 'r', function () {
      b.disabled = true; b.textContent = 'Đang gửi…'; err.textContent = '';
      post({ type: 'xl_nhac', lop: c.lop }).then(dat).catch(function (e) { b.disabled = false; b.textContent = 'Nhắc ' + co(c); err.textContent = loi(e); });
    }); b.disabled = nay(c.nhac); return b;
  }
  function dat(j) { DS = j.xl || []; luc0 = Date.now(); ve(); if (XEP) XEP(); }
  function daXep(c) { var n = c.hs.filter(function (h) { return h.x; }).length; return !n ? 'chờ xếp lớp' : n < c.hs.length ? 'đã xếp ' + n + '/' + c.hs.length + ' bé' : c.het ? 'đã xếp xong, chờ kết khoá' : 'đã xếp xong'; }

  /* ---------- hộp thoại ---------- */
  function mo(ten) {
    var d = el('dialog', { class: 'dlg xl xl-d', 'aria-label': ten }), x = el('button', { type: 'button', class: 'pill' }, ['✕ Đóng']); d.addEventListener('close', function () { d.remove(); });
    d.append(el('div', { class: 'hd2' }, [el('h2', {}, [ten]), x])); document.body.append(d); d.showModal(); return { d: d, x: x };
  }
  function dauDe(c) { return 'Buổi ' + c.buoi + '/' + c.tong + '. Khoá tiếp theo theo lộ trình: ' + c.tiep + '.'; }
  function tenBe(c, h) { return el('div', {}, [el('b', {}, [be(h)])].concat(soLieu(c, h).map(function (t) { return el('span', { style: 'display:block' }, [t]); }))); }
  function xem(c) {
    var H = mo('Kết quả cuối khoá ' + c.lop); H.x.onclick = function () { H.d.close(); };
    H.d.append(el('p', { class: 'm' }, [dauDe(c) + ' ' + (c.gui ? co(c) + ' gửi lúc ' + luc(c.gui) + '.' : co(c) + ' chưa gửi, đây là phần đang chọn.')]));
    c.hs.forEach(function (h) { H.d.append(el('div', { class: 'xl-h' }, [tenBe(c, h), el('div', {}, [el('span', { class: 'xl-t ' + (h.o == null ? 'w' : ['g', 'n', 'd'][h.o]) }, [h.o == null ? 'Chưa chọn' : CH[h.o]])]), h.nt ? el('p', {}, ['✏️ ' + h.nt]) : ''])); });
  }
  /* ---------- Văn phòng, Dashboard: xếp lớp ---------- */
  function vnd(n) { return (+n || 0).toLocaleString('vi-VN') + ' đ'; }
  function kh(s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function capCt(id) { var s = String(id).toUpperCase().replace(/^\d{4}_/, '').replace(/(?:_\d+)?(?:[-_]\d+)?$/, '').replace(/[-_]+/g, ' ').replace('TYNI', 'TINY').trim(); return { PRE: 'PRE STARTERS', SMART: 'SMARTKIDS', SUPER: 'SUPERKIDS' }[s] || s; }
  function xep(lop) {
    var H = mo('Xếp lớp cho ' + lop), d = H.d, than = el('div'), LM = null, bo = {}, S = { kieu: 'goiy', khac: '' }, F = null, ban = false, err = el('p', { class: 'xl-e', role: 'alert' }), tin = el('p', { class: 'xl-s', role: 'status' });
    H.x.onclick = function () { if (!ban) d.close(); }; d.addEventListener('close', function () { XEP = null; }); d.append(than); than.append(el('p', { class: 'm' }, ['Đang tải danh sách lớp…']));
    function tai() { return post({ type: 'xl_lop' }).then(function (j) { LM = j; }); }
    function cur() { return DS.filter(function (c) { return c.lop === lop; })[0]; }
    function kq(c, h) {   /* kết quả giáo viên chọn: bảng chọn cuối khoá hoặc bảng điểm Mock test */
      var t = window.PKMT && PKMT.lop ? PKMT.lop(c.lop) : null, m = t && t.r ? t.r.hs.filter(function (x) { return x.t === h.t && x.k === h.k; })[0] : null;
      if (h.o != null) return { o: h.o, chu: CH[h.o], nt: h.nt }; if (m && m.vc != null) return { o: m.vc, chu: PKMT.CM[m.vc], nt: m.gc }; return { o: null, chu: 'Chưa có kết quả', nt: '' };
    }
    function ve2() {
      var c = cur(); if (!c) { d.close(); return; } if (!LM) return;
      var cu = LM.lop.filter(function (l) { return kh(l.lich) === kh(c.lop) || kh(l.lich).replace(/^GRF/, '') === kh(c.lop).replace(/^GRF/, ''); })[0], capLop = function (t) { return String(t).replace(/\s*\d+$/, ''); }, gan = function (l) { return capLop(l.lich) === capLop(c.lop) ? 0 : capLop(l.lich).replace(/\s*[A-D]$/, '') === capLop(c.lop).replace(/\s*[A-D]$/, '') ? 1 : 2; }, mo2 = LM.lop.filter(function (l) { return l !== cu; }).sort(function (x, y) { return gan(x) - gan(y) || (x.lich < y.lich ? -1 : 1); }), goi = mo2.filter(function (l) { return kh(l.lich) === kh(c.tiep); })[0];
      var con = c.hs.filter(function (h) { return !h.x; }), chon = function () { return c.hs.filter(function (h) { return bo[be(h)]; }); };
      var ck = [], ds = el('div', { role: 'group', 'aria-label': 'Các bé của lớp ' + c.lop }, c.hs.map(function (h) {
        var k = kq(c, h), i = el('input', { type: 'checkbox', 'aria-label': be(h) }); i.checked = !!bo[be(h)]; i.onchange = function () { bo[be(h)] = i.checked; lai(); }; ck.push([h, i]);
        return el('label', { class: 'xl-l' }, [i, el('span', {}, [el('b', {}, [be(h)]), el('span', { class: 'xl-t ' + (k.o == null ? 'w' : ['g', 'n', 'd'][k.o]) }, [k.chu]), k.nt ? el('small', {}, ['✏️ ' + k.nt]) : '', h.x ? el('em', {}, [h.x === 'Không học tiếp' ? '⏸ Không học tiếp' : '✓ Đã xếp vào ' + h.x]) : ''])]);
      }));
      var dat1 = function (f) { ck.forEach(function (x) { bo[be(x[0])] = x[1].checked = f(x[0]); }); lai(); };
      var trai = el('section', {}, [el('h3', {}, ['Các bé · đã xếp ' + (c.hs.length - con.length) + '/' + c.hs.length]), el('div', { class: 'w' }, [nut('Chọn bé chưa xếp', '', function () { dat1(function (h) { return !h.x; }); }), nut('Chọn bé lên cấp', '', function () { dat1(function (h) { return !h.x && kq(c, h).o === 0; }); }), nut('Bỏ chọn', '', function () { dat1(function () { return false; }); })]), ds]);
      /* lớp mới */
      var nP = function (k, a, b) { var x = el('button', { type: 'button', 'aria-pressed': String(S.kieu === k) }, [el('b', {}, [a]), b]); x.onclick = function () { S.kieu = k; ve2(); }; return x; };
      var khac = el('select', { 'aria-label': 'Chọn lớp khác đang mở' }, [el('option', { value: '' }, ['Chọn lớp khác đang mở…'])].concat(mo2.filter(function (l) { return l !== goi; }).map(function (l) { return el('option', { value: l.id }, [l.lich + ' · ' + l.gv + ' · ' + l.hs + ' bé' + (gan(l) ? '' : ' · cùng cấp độ, cho bé học lại')]); }))); khac.value = S.kieu === 'khac' ? S.khac : '';
      khac.onchange = function () { S.khac = khac.value; S.kieu = khac.value ? 'khac' : 'goiy'; ve2(); };
      var tao = S.kieu === 'tao' || (S.kieu === 'goiy' && !goi), form = '';
      if (tao) {
        var ten = S.kieu === 'goiy' ? c.tiep : (F && F.ten) || c.tiep, m = String(ten).match(/^(.*?)\s*([A-D]\d{1,3})$/) || ['', ten, ''], cap = m[1].trim(), nam = cu ? (cu.ct.match(/^\d{4}_/) || [''])[0] : '';
        var ung = LM.ct.filter(function (x) { return capCt(x.id) === cap; }).sort(function (a, b) { return (a.id.indexOf(nam) === 0 && nam ? 0 : 1) - (b.id.indexOf(nam) === 0 && nam ? 0 : 1); })[0];
        var sCt = el('select', { 'aria-label': 'Chương trình' }, [el('option', { value: '' }, ['Chọn…'])].concat(LM.ct.map(function (x) { return el('option', { value: x.id }, [x.id + ' · ' + x.buoi + ' buổi · ' + vnd(x.hp)]); })));
        var sGv = el('select', { 'aria-label': 'Giáo viên' }, [el('option', { value: '' }, ['Chọn…'])].concat(LM.gv.map(function (g) { return el('option', { value: g }, [g]); }))), iSo = el('input', { type: 'text', maxlength: 4, autocomplete: 'off', placeholder: 'B56', 'aria-label': 'Tên lớp' });
        var gv0 = LM.gv.filter(function (g) { return kh(g) === kh(cu ? cu.gv : c.gv); })[0] || '';
        sCt.value = F && F.kieu === S.kieu ? F.ct : ung ? ung.id : ''; sGv.value = F && F.kieu === S.kieu ? F.gv : gv0; iSo.value = F && F.kieu === S.kieu ? F.so : m[2];
        F = { kieu: S.kieu, ct: sCt.value, gv: sGv.value, so: iSo.value, ten: ten }; var xem = el('p', { class: 'xl-s' });
        var doi = function () { F.ct = sCt.value; F.gv = sGv.value; F.so = iSo.value.trim().toUpperCase(); lai(); }; sCt.onchange = sGv.onchange = iSo.oninput = doi;
        form = el('div', {}, [el('label', { class: 'xl-g' }, ['Chương trình (học phí theo chương trình này)', sCt]), el('div', { class: 'xl-g2' }, [el('label', { class: 'xl-g' }, ['Giáo viên', sGv]), el('label', { class: 'xl-g' }, ['Tên lớp, ví dụ B56', iSo])]), xem,
          el('p', { class: 'm' }, ['Lịch dạy: lớp mới lấy luôn ca và phòng của lớp ' + c.lop + ' ở các ô Chờ xếp lớp. Muốn đổi ca thì sửa ở Lịch dạy.'])]); form.xem = xem;
      }
      var them = nut('', 's', function () { gui(false); }), nghi = nut('', '', function () { gui(true); }), ket = nut('Kết khoá lớp ' + c.lop, 'r', function () {
        if (!confirm('Kết khoá lớp ' + c.lop + '? Lớp sẽ sang mục đã kết khoá, các ô Chờ xếp lớp còn lại trên Lịch dạy được bỏ.')) return; chay(post({ type: 'xl_ket', lop: c.lop }), function () { return 'Đã kết khoá lớp ' + c.lop + '.'; });
      });
      var phai = el('section', {}, [el('h3', {}, ['Lớp mới']), el('div', { class: 'xl-p' }, [nP('goiy', c.tiep, goi ? 'Gợi ý theo lộ trình. Lớp đang mở, ' + goi.gv + ', ' + goi.hs + ' bé.' : 'Gợi ý theo lộ trình. Chưa có lớp này, điền bên dưới để tạo.'), nP('tao', '＋ Tạo lớp khác', 'Tự đặt chương trình, giáo viên và tên lớp.')]), khac, el('div', { style: 'height:8px' }), form,
        el('p', { class: 'm' }, ['Mỗi bé được thêm một dòng mới ở lớp mới trong DS HS, học phí tính theo lớp mới.']), el('div', { class: 'w' }, [them, nghi])]);
      var dich = function () { if (tao) return F.ct && F.gv && /^[A-D]\d{1,3}$/.test(F.so) ? { ct: F.ct, cogiao: F.gv, so: F.so, id: F.ct + '-' + F.gv + '-' + F.so } : null; var l = S.kieu === 'khac' ? mo2.filter(function (x) { return x.id === S.khac; })[0] : goi; if (!l) return null; var q = l.id.match(/^(.*)-([^-]+)-([A-D]\d{1,3})$/i); return q ? { ct: q[1], cogiao: q[2], so: q[3].toUpperCase(), id: l.id, lich: l.lich } : null; };
      function lai() {
        var n = chon().length, z = dich(), co = z && tao ? LM.lop.filter(function (l) { return l.id === z.id; })[0] : null, ct = z && LM.ct.filter(function (x) { return x.id === z.ct; })[0];
        if (form) form.xem.textContent = !z ? 'Chọn đủ chương trình, giáo viên và tên lớp (ví dụ B56).' : (co ? '➡️ Lớp đang mở: ' : '🆕 Tạo lớp: ') + z.id + (ct ? ' · học phí ' + vnd(ct.hp) + ' · sách ' + vnd(ct.tl) + ' · ' + ct.buoi + ' buổi' : '');
        them.textContent = tao && !co ? 'Tạo lớp và thêm ' + n + ' bé' : 'Thêm ' + n + ' bé vào lớp' + (z && z.lich ? ' ' + z.lich : ''); nghi.textContent = n + ' bé không học tiếp';
        them.disabled = ban || !n || !z || (cu && z.id === cu.id); nghi.disabled = ban || !n; ket.disabled = ban || !c.het || con.length > 0;
      }
      function gui(khong) {
        var z = dich(), hs = chon().map(function (h) { return { t: h.t, k: h.k }; }), n = hs.length; if (!n || (!khong && !z)) return;
        chay(post(khong ? { type: 'xl_xep', lop: c.lop, nghi: 1, hs: hs } : { type: 'xl_xep', lop: c.lop, ct: z.ct, cogiao: z.cogiao, so: z.so, hs: hs }), function (j) {
          return khong ? 'Đã ghi ' + n + ' bé không học tiếp.' : '✅ ' + (j.tao ? 'Đã tạo lớp ' + j.moi + ' và thêm ' : 'Đã thêm vào lớp ' + j.moi + ' ') + j.n + ' bé' + (j.skip ? ' (' + j.skip + ' bé đã có sẵn trong lớp)' : '') + '.' + (j.tao ? (j.lich ? ' Lịch dạy đã ghi ' + j.lich + ' buổi của lớp mới vào các ô chờ.' : j.loiLich ? ' Lịch dạy chưa ghi được: ' + j.loiLich : ' Lịch dạy chưa có ô chờ của lớp cũ, tuần sau máy thêm lịch sẽ tự ghi lớp mới.') : '');
        });
      }
      function chay(pr, noi) {
        ban = true; err.textContent = ''; tin.textContent = 'Đang ghi…'; lai();
        pr.then(function (j) { bo = {}; S = { kieu: 'goiy', khac: '' }; F = null; var t = noi(j); return tai().then(function () { ban = false; tin.textContent = t; dat(j); if (!cur()) alert(t); }); }).catch(function (e) { ban = false; tin.textContent = ''; err.textContent = loi(e); lai(); });
      }
      than.textContent = ''; than.append(el('p', { class: 'm' }, [dauDe(c) + ' Chọn bé ở bên trái, chọn lớp mới ở bên phải rồi bấm Thêm. Bé học lại hoặc sang lớp khác thì chọn riêng từng nhóm.']), el('div', { class: 'xl-x' }, [trai, phai]),
        el('div', { class: 'xl-f' }, [tin, err, con.length ? '' : ket, el('span', {}, [con.length ? 'Còn ' + con.length + ' bé chưa xếp.' : c.het ? 'Đã xếp hết, bấm Kết khoá để đóng lớp cũ.' : 'Đã xếp hết. Lớp ' + con2(c) + ', học xong rồi kết khoá.'])]));
      lai();
    }
    XEP = ve2; tai().then(ve2).catch(function (e) { than.textContent = ''; than.append(el('p', { class: 'xl-e' }, [loi(e)])); });
  }
  function con2(c) { var n = c.tong - c.buoi; return n > 0 ? 'còn ' + n + ' buổi' : 'chưa qua buổi cuối'; }
  function chon(c) {
    var H = mo('Kết quả cuối khoá ' + c.lop), d = H.d, L = c.hs.map(function (h) { return Object.assign({}, h); }), doi = false, ban = false, O = [], chiXem = !!window.PK_XEM;
    var dong = el('span', { 'aria-live': 'polite' }), thanh = el('i'), err = el('p', { class: 'xl-e', role: 'alert' });
    var tat = nut('Chọn tất cả: Lên cấp tiếp theo', '', function () { L.forEach(function (h) { if (h.o == null) { h.o = 0; doi = true; } }); lai(); });
    var sau = nut(c.gui ? 'Đóng' : 'Để sau', '', thoat), gui = nut(c.gui ? 'Gửi lại văn phòng' : 'Gửi văn phòng', 's', function () { luu(1); });
    function lai() {
      var n = L.filter(xong).length; O.forEach(function (f) { f(); }); dong.textContent = 'Đã xong ' + n + '/' + L.length + ' bé'; thanh.style.width = n / L.length * 100 + '%';
      gui.disabled = ban || chiXem || n < L.length; sau.disabled = ban; tat.disabled = L.every(function (h) { return h.o != null; });
    }
    function thoat() { if (ban) return; if (!doi || chiXem) d.close(); else if (!c.gui) luu(0); else if (confirm('Phần vừa sửa chưa gửi. Đóng bảng này?')) d.close(); }
    function luu(g) {
      ban = true; err.textContent = ''; lai(); var b = g ? gui : sau, chu = b.textContent; b.textContent = 'Đang lưu…';
      post({ type: 'xl_luu', lop: c.lop, gui: g ? 1 : 0, hs: L.map(function (h) { return { t: h.t, k: h.k, o: h.o, nt: h.nt }; }) }).then(function (j) { doi = false; dat(j); d.close(); }).catch(function (e) { ban = false; b.textContent = chu; err.textContent = loi(e); lai(); });
    }
    H.x.onclick = thoat; d.addEventListener('cancel', function (e) { if (doi || ban) { e.preventDefault(); thoat(); } });
    d.append(el('p', { class: 'm' }, [dauDe(c)]), tat);
    L.forEach(function (h) {
      var B = CH.map(function (t, i) { var b = el('button', { type: 'button', class: 'c' + i }, [t]); b.onclick = function () { h.o = i; doi = true; err.textContent = ''; lai(); }; return b; });
      var nt = el('input', { type: 'text', maxlength: 300, 'aria-label': 'Ghi chú cho ' + be(h) }); nt.value = h.nt || ''; nt.oninput = function () { h.nt = nt.value; doi = true; lai(); };
      O.push(function () { B.forEach(function (b, i) { b.setAttribute('aria-pressed', String(h.o === i)); }); nt.placeholder = h.o ? 'Cần ghi chú lý do' : 'Ghi chú (nếu có)'; nt.setAttribute('aria-invalid', String(!!h.o && !String(h.nt).trim())); });
      d.append(el('div', { class: 'xl-h' }, [tenBe(c, h), el('div', { class: 'xl-o', role: 'group', 'aria-label': 'Kết quả của ' + be(h) }, B), nt]));
    });
    tat.style.marginBottom = '14px'; d.append(el('div', { class: 'xl-f' }, [err, dong, el('div', { class: 'xl-pg' }, [thanh]), sau, gui])); lai();
  }

  /* Apps Script bản cũ chưa có phần này, hoặc tài khoản không được xem: khung ẩn, không báo lỗi */
  function tai() { luc0 = Date.now(); return post({ type: 'xl' }).then(dat).catch(function () {}); }
  function init(ep, u, p, k) { EP = ep; U = u; P = p; K = k || {}; css1(); return tai(); }
  /* tab mở cả ngày: quay lại sau 10 phút thì tải lại để lời nhắc mới hiện ra */
  addEventListener('pk-mt', ve);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && EP && Date.now() - luc0 > 6e5 && !document.querySelector('dialog.xl-d[open]')) tai(); });
  window.PKXL = { init: init, hop: function () { css1(); hop = el('div', { class: 'xl-k', hidden: '', 'aria-live': 'polite' }); ve(); return hop; } };
})();
