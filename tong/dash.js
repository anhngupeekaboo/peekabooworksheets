/* Peekaboo Dashboard (trang tổng) kiểu CRM: thanh menu các mục, thẻ số liệu, lọc giáo viên + ngày học, lớp học trong ngày.
   Mục Học sinh, Lớp… do office/center.js vẽ; Văn phòng / Trang giáo viên / Teaching Map mở trong khung nhúng. */
(function () {
  var el = function (t, a, k) {
    var e = document.createElement(t);
    for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else e.setAttribute(x, a[x]); }
    (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); });
    return e;
  };
  /* giao diện kiểu Peekaboo CRM: thanh menu trắng trên cùng (mục đang mở màu vàng), hàng thẻ số liệu màu (KPI), bảng lớp học trong ngày */
  var css = '.bar1.pd-top{z-index:40}.bar1.pd-top .wr{max-width:none;flex-wrap:nowrap;gap:6px 14px;padding-top:7px;padding-bottom:7px}.bar1.pd-top .logo{flex:none}.bar1.pd-top .logo img{height:42px;display:block}.pd-in .hero{display:none}.pd-in .wr.body{padding-top:16px}' +
    '.bar1 .pd-nav{flex:1;min-width:0;display:flex;flex-wrap:wrap;gap:3px;align-items:center;justify-content:flex-start}' +
    '.pd-nav button,.pd-bye{all:unset;box-sizing:border-box;cursor:pointer;color:#33479C;font-weight:800;font-size:15px;line-height:1.3;padding:7px 11px;border-radius:999px;white-space:nowrap;position:relative}.pd-nav button:hover{background:#FFF3C4}.pd-nav button:focus-visible,.pd-bye:focus-visible{outline:3px solid #0984e3;outline-offset:1px}' +
    '.pd-nav button[aria-current=true]{background:#FFD84D}.pd-ar{margin-left:5px;font-size:.85em}.pd-gr.mo>button{background:#FFF3C4}.pd-sub2{display:none;position:absolute;top:calc(100% - 2px);flex-direction:column;gap:2px;background:#fff;border:2px solid #f1dfa0;border-radius:18px;padding:8px;box-shadow:0 10px 26px rgba(15,23,42,.2);z-index:2}.pd-gr.mo .pd-sub2{display:flex}.pd-nav .pd-sub2 button{font-size:15px;padding:9px 14px}.pd-bye{flex:none;border:2px solid #33479C;padding:6px 14px}.pd-bye:hover{background:#33479C;color:#fff}' +
    '@media(min-width:821px) and (max-width:1420px){.pd-nav button{font-size:14px;padding:6px 8px}.bar1 .pd-nav{gap:2px}.bar1.pd-top .wr{column-gap:10px;padding-left:12px}.pd-bye{font-size:14px;padding:5px 11px}}' +
    '@media(min-width:821px) and (max-width:1270px){.pd-nav button{font-size:13.5px;padding:6px 6px}.bar1.pd-top .logo img{height:36px;width:auto}}' +
    '@media(max-width:820px){.pd-nav :is([data-k=hs],[data-k=crm]){order:3}}@media(min-width:821px) and (max-width:1560px){.bar1 .pd-nav button{font-size:14px;padding:6px 8px}.bar1 .pd-nav{gap:2px}}@media(min-width:821px) and (max-width:1390px){.bar1 .pd-nav{gap:0}.bar1 .pd-nav button{font-size:13px;padding:6px 5px}.bar1 .pd-nav .pd-sub2 button{font-size:15px;padding:9px 14px}.bar1.pd-top .wr{column-gap:6px}.bar1.pd-top .logo img{height:34px;width:auto}.pd-ar{margin-left:2px}}' +
    '@media(max-width:375px){.bar1 .pd-nav button{font-size:12.5px;padding:7px 4px}}' +
    '@media(max-width:820px){.bar1.pd-top .wr{flex-flow:row wrap;justify-content:space-between}.bar1.pd-top .logo img{height:34px}.bar1 .pd-nav{order:3;flex:1 0 100%;gap:4px 0;padding:4px 0 2px}.pd-nav button{font-size:13.5px;padding:7px 6px}.pd-ar{margin-left:3px}.pd-nav .pk-bub{margin-left:6px;padding:4px 6px}.pd-nav [data-k=hd]{order:1}.pd-nav .pd-gr:nth-child(n+4){order:2}.pd-sub2{left:12px;right:12px}.pd-nav .pd-sub2 button{font-size:16px;padding:12px 14px}.pd-bye{margin-right:50px;font-size:14px;padding:5px 12px}}' +
    '.pd-tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:18px 0 18px}' +
    '.pd-tiles button{all:unset;cursor:pointer;border-radius:16px;padding:16px 18px;color:#fff;display:flex;align-items:center;gap:14px;box-shadow:0 6px 16px rgba(15,23,42,.12);transition:transform .1s}' +
    '.pd-tiles button:hover,.pd-tiles button:focus-visible{transform:translateY(-2px);outline:none}.pd-tiles i{font-style:normal;font-size:26px;width:48px;height:48px;border-radius:14px;background:rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center;flex-shrink:0}' +
    '.pd-tiles span{display:flex;flex-direction:column;min-width:0}.pd-tiles small{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.4px;opacity:.92}.pd-tiles b{font:900 22px "Baloo 2",sans-serif;line-height:1.2}.pd-tiles em{font-style:normal;font-size:12.5px;opacity:.9}' +
    '.pd-t4{margin-bottom:10px}.pd-t4 button{border-radius:22px}.pd-t4 small{order:1}.pd-t4 em{order:2}.pd-t4 b{font-size:32px}.pd-tiles.pd-t4 small{text-transform:none;font-size:15px;letter-spacing:0;opacity:1}.pd-t4 .m1{background:#32469D}.pd-t4 .m2{background:#B8492C}.pd-t4 .m3{background:#0B5A8F}.pd-t4 .m4{background:#FFD84D;color:#3A2A00}.pd-t4 em:empty{display:none}' +
    '.pd-t3{grid-template-columns:repeat(3,1fr);margin-top:0}.pd-t3 button{background:#fff!important;color:#33479C;border:2px solid #f1dfa0;box-shadow:none;padding:8px 16px}.pd-t3 b{font-size:20px}.pd-tiles.pd-t3 small{text-transform:none;letter-spacing:0;font-size:14px}.pd-t3 em{color:#5B5F80}@media(max-width:900px){.pd-tiles.pd-t3{grid-template-columns:repeat(3,1fr);gap:8px}.pd-t3 button{padding:8px 10px}}' +
    '.cls.pd-mcs{margin:8px 0 16px}.pd-mc.pd-mc{border-radius:22px;padding:14px 18px;display:flex;flex-direction:column;align-items:flex-start;gap:3px;min-width:0;cursor:pointer;text-align:left;font:500 16px/1.4 Nunito,sans-serif;color:#22264A}.pd-mc h3{font-size:20px;margin:0;color:#33479C}.pd-mc p{margin:0}.pd-mc.pd-pd{align-self:start;background:#FFD84D;border:2px solid #E0B21A}.pd-mc:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.pd-2l{display:block;text-decoration:none;font-size:.92em;opacity:.95;margin-top:2px}' +
    '.pd-tiles .k1{background:linear-gradient(135deg,#33479C,#6c8cff)}.pd-tiles .k2{background:linear-gradient(135deg,#00a884,#55efc4)}.pd-tiles .k3{background:linear-gradient(135deg,#e17055,#fdcb6e)}.pd-tiles .k4{background:linear-gradient(135deg,#6c5ce7,#a29bfe)}' +
    '.pd-tiles .k5{background:linear-gradient(135deg,#d63031,#ff7675)}.pd-tiles .k6{background:linear-gradient(135deg,#0984e3,#74b9ff)}.pd-tiles .k7{background:linear-gradient(135deg,#636e72,#b2bec3)}.pd-tiles .k8{background:linear-gradient(135deg,#A65F00,#F5931E)}' +
    '.pd-flt{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0 14px}.pd-flt .pill[aria-pressed=true]{background:#33479C;color:#fff}' +
    '.pd-flt input{font:inherit;padding:7px 12px;border:2px solid #33479C;border-radius:999px;color:#33479C;font-weight:800;background:#fff}' +
    '.pd-row{display:grid;grid-template-columns:1fr;gap:16px}.pd-box{background:#fff;border-radius:22px;padding:14px 18px;border:2px solid #f1dfa0}' +
    '.pd-box h2{font-size:22px;margin:0 0 8px}.pd-box table{width:100%;border-collapse:collapse;font-size:15px}.pd-box th{background:#fff3c4;text-align:left;padding:7px 8px}' +
    '.pd-box td{padding:7px 8px;border-bottom:1px solid #f4ecd0}.pd-no{color:#c0392b;font-weight:800}.pd-m{color:#8a7d55}' +
    '.pd-tag{font-size:12px;font-weight:800;padding:2px 8px;border-radius:999px;white-space:nowrap}.pd-y{background:#ffe27a}.pd-o{background:#ffb066}.pd-r{background:#e74c3c;color:#fff}' +
    '.pd-tiles small{text-transform:uppercase}.pd-hrow{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin:4px 0 8px}.pd-h{font-size:22px;margin:14px 0 8px}.pd-hrow .pd-h{margin:4px 0}' +
    '.pd-hrow input{font:inherit;padding:5px 10px;border:2px solid #33479C;border-radius:999px;color:#33479C;font-weight:800;background:#fff}' +
    '.pd-ca{display:grid;grid-template-columns:repeat(auto-fit,minmax(380px,1fr));gap:16px;align-items:start}.pd-shift{background:#fff;border:2px solid #f1dfa0;border-radius:20px;overflow:hidden}' +
    '.pd-shift h3{margin:0;background:#33479C;color:#fff;font-size:17px;padding:10px 16px}.pd-shift ul{list-style:none;margin:0;padding:0}' +
    '.pd-shift li{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 14px;border-bottom:1px solid #f4ecd0}.pd-shift li:last-child{border-bottom:0}' +
    '.pd-shift li>div:first-child b{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:15.5px}.pd-sub{font-size:14.5px;margin-top:2px}' +
    '.pd-bar{width:150px;flex-shrink:0}.pd-bar i{display:block;height:8px;border-radius:9px;background:#eee;overflow:hidden}.pd-bar i b{display:block;height:100%;border-radius:9px}.pd-bar small{font-size:12px;color:#8a7d55}' +
    '.pd-the{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}.pd-the button{all:unset;box-sizing:border-box;cursor:pointer;position:relative;font-weight:800;font-size:16px;padding:9px 18px;min-height:44px;border-radius:14px;color:#33479C;background:#fff;border:2px solid #f1dfa0}.pd-the button[aria-pressed=true]{background:#33479C;border-color:#33479C;color:#fff}.pd-the button:focus-visible{outline:3px solid #F7921D;outline-offset:2px}.pd-leg{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.pd-leg button{all:unset;cursor:pointer;font-weight:800;padding:4px 10px;border-radius:999px;border:2px solid transparent}.pd-leg button[aria-pressed=true]{border-color:currentColor;background:#fffbea}' +
    '.pd-cah{margin:14px 0 8px;font-size:19px;color:#33479C}.pd-who{margin:4px 0 0;font-weight:800;font-size:14px}.pd-leg button{margin-bottom:4px}' +
    '.pd-hai{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 0}.pd-hai button{all:unset;box-sizing:border-box;cursor:pointer;background:#fff;color:#33479C;border:2px solid #33479C;border-radius:999px;padding:9px 20px;font-weight:800;font-size:17px}.pd-hai button[aria-pressed=true]{background:#33479C;color:#fff}.pd-hai button:focus-visible{outline:3px solid #C2410C;outline-offset:2px}.pd-leg.pd-xem{margin:12px 0}.pd-xem button{font-size:17px;padding:9px 18px}.pd-back{margin:18px 0 0}.pd-share{display:block;margin:14px 0 0 auto}.pd-frame iframe{display:block;width:100%;height:calc(100vh - 150px);min-height:560px;border:3px solid #ffe58a;border-radius:18px;margin:14px 0 0;background:#fff}.pd-frame iframe[hidden]{display:none}@media(max-width:900px){.pd-tiles{grid-template-columns:repeat(2,1fr)}.pd-ca{grid-template-columns:1fr}.pd-bar{width:96px}.pd-row{grid-template-columns:1fr}}';
  var WD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  var key = function (s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toUpperCase().replace(/^(MS|MR|MRS)\.?\s*/, '').replace(/[^A-Z]/g, ''); };
  var vnd = function (n) { return Number(n).toLocaleString('vi-VN') + ' đ'; };
  var iso = function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };

  /* wb: phần thân trang (đã có Lớp & giao bài); list: kết quả ?list=1 (lớp đang dạy) */
  window.PKDash = function (wb, list, EP, u, p, extra) {   /* extra(c): các nút trên ô lớp, giống trang Văn phòng */
    var st = document.createElement('style'); st.textContent = css; document.head.append(st);
    var wk = el('div'), home = el('div'), back = el('nav', { class: 'pd-nav', 'aria-label': 'Mục' });
    var holder = el('div'), fwrap = el('div', { class: 'pd-frame' }), lg = el('div', { hidden: '' }), vp = el('div', { hidden: '' });
    while (wb.firstChild) holder.append(wb.firstChild);
    wb.append(back, home, wk, holder, fwrap, lg, vp);
    var kq = el('div', { hidden: '' }), kqD = el('div'), bv = el('div', { hidden: '' });   /* 📊 Kết quả: office/kq.js vẽ · ✍️ Bài viết: office/baiviet.js vẽ, là thẻ thứ hai của mục này */
    var kqT = el('div', { class: 'pd-the', role: 'group', 'aria-label': 'Kết quả' }, [el('button', { type: 'button', onclick: function () { goKq(); } }, ['📊 Điểm bài tập']), el('button', { type: 'button', onclick: function () { goBv(); } }, ['✍️ Bài viết'])]);
    kq.append(kqT, kqD, bv); wb.append(kq);
    function theKq(i) { kqD.hidden = !!i; bv.hidden = !i; [].forEach.call(kqT.children, function (b, k) { b.setAttribute('aria-pressed', String(k === i)); }); }
    fwrap.hidden = true; wk.hidden = true;
    /* thanh mục nằm ngay trên thanh trên cùng (cạnh logo), kèm nút Đăng xuất */
    var hd = document.querySelector('header.bar1 .wr'), bye = el('button', { class: 'pd-bye', type: 'button' }, ['Đăng xuất' + (PKVP.toi ? ' · ' + PKVP.toi.ten : '')]);
    bye.onclick = function () { PKGiu.xoa('tong'); sessionStorage.removeItem('pk-office'); sessionStorage.removeItem('pk-teacher'); location.reload(); };
    if (hd) { hd.parentNode.classList.add('pd-top'); hd.append(back, bye); document.body.classList.add('pd-in'); }
    var C = PKCenter.mount(holder, EP, u, p, { onData: paintData,
      onThu: function (n, tre, cu) { var b = back.querySelector('[data-k="Thu học phí"]'); if (b) { [].forEach.call(b.querySelectorAll('.pk-bub'), function (x) { x.remove(); }); b.append(PKCenter.bubble(n, tre, cu)); nhomDem(); } },
      cls: function (n) { return clsOf(n); }, all: (list && list.classes) || [],
      /* chuyển lớp / nghỉ học: sĩ số trên Tổng quan + Lịch dạy đổi ngay, không cần tải lại trang */
      onSize: function (n, hs) { var c = clsOf(n); if (c) { c.hs = hs; paint(); paintTotal(); } } });
    C.tabs.style.display = 'none';
    var nm = C.names;
    function open(name, then) {
      home.hidden = true; wk.hidden = true; fwrap.hidden = true; holder.hidden = false; mark(name); C.go(nm.indexOf(name)); scrollTo(0, 0);
      if (then) setTimeout(then, 50);
    }
    function goWeek() { home.hidden = true; holder.hidden = true; fwrap.hidden = true; wk.hidden = false; mark('lich'); if (!wk.firstChild) PKNote.chung(wk, function (r) { PKLich.mount(r, EP, u, p); }); scrollTo(0, 0); }
    function goVp() { home.hidden = true; holder.hidden = true; fwrap.hidden = true; wk.hidden = true; mark('vp'); if (!vp.firstChild) PKLichVP.mount(vp, EP, u, p); scrollTo(0, 0); }
    function goHome() { wk.hidden = true; home.hidden = false; holder.hidden = true; fwrap.hidden = true; mark('home'); scrollTo(0, 0); }
    /* 🔒 Tính lương: mỗi lần mở đều hỏi mã, rời mục là xoá hết số liệu lương khỏi trang (xem mark) */
    function goLuong() { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('luong'); PKLuong.mount(lg, EP, u, p); scrollTo(0, 0); }
    var de = el('div', { hidden: '' }); wb.append(de);   /* 📝 Đề Mock test, Placement Test: speaking-test/placement.js vẽ */
    function goDe() { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('de'); PKPlace.mount(de, EP, u, p); scrollTo(0, 0); }
    var tl = el('div', { hidden: '' }); wb.append(tl);   /* 📚 Tài liệu giảng dạy: office/tailieu.js vẽ */
    function goTl() { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('tl'); PKTL.mount(tl); scrollTo(0, 0); }
    var hs = el('div', { hidden: '' }); wb.append(hs);   /* 📁 Hồ sơ trung tâm: office/hoso.js vẽ, mỗi lần mở đều hỏi mã */
    function goHs() { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('hs'); PKHS.mount(hs, u, p); scrollTo(0, 0); }
    function goKq() { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('kq'); theKq(0); PKKq.mount(kqD, { classes: (list && list.classes) || [], EP: EP, u: u, p: p }); scrollTo(0, 0); }
    var bc = el('div', { hidden: '' }); wb.append(bc);   /* 📋 Báo cáo giáo viên: office/baocao.js vẽ */
    function bcDem(n) { var b = back.querySelector('[data-k="bc"]'); [].forEach.call(b.querySelectorAll('.pk-bub'), function (x) { x.remove(); }); if (n) { var x = PKCenter.bubble(n), t = n + ' phản hồi của giáo viên chưa xử lý'; x.title = t; x.setAttribute('aria-label', t); b.append(x); } nhomDem(); }
    function goBc() { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('bc'); PKBC.mount(bc, { EP: EP, u: u, p: p, onDem: bcDem }); scrollTo(0, 0); }
    /* 👩‍🏫 Giáo viên: chọn tên → màn hình của giáo viên đó, chỉ xem (khung tên pk-xem|…, giaovien/xem.js đọc) */
    var xem = el('div', { hidden: '' }), xemK = el('div', { class: 'pd-frame' }), xemN = el('p', { class: 'pd-m' }), xemC = el('div', { class: 'pd-leg pd-xem' }); wb.append(xem);
    function moXem(t) {
      [].forEach.call(xemC.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.t === t)); });
      xemN.textContent = 'Đang xem màn hình của ' + short(t) + '. Chỉ xem, không lưu thay đổi. Bấm lại tên để về màn hình đầu.';
      xemK.replaceChildren(el('iframe', { name: 'pk-xem|' + t, src: '../giaovien/', title: 'Màn hình của ' + t }));
    }
    function goXem() {
      home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('xem'); scrollTo(0, 0);
      if (xem.firstChild) return;
      xemN.textContent = 'Chọn giáo viên để xem màn hình của giáo viên đó.';
      ((list && list.teachers) || []).filter(Boolean).forEach(function (t) {
        var b = el('button', { type: 'button', 'data-t': t, 'aria-pressed': 'false', style: 'color:' + colOf(t) + ';background:' + pas(colOf(t), .82) }, [short(t)]);
        b.onclick = function () { moXem(t); }; xemC.append(b);
      });
      xem.append(el('h2', { class: 'pd-h' }, ['👩‍🏫 Màn hình giáo viên']), xemC, xemN, xemK);
    }
    function bvDem(n) { [back.querySelector('[data-k="kq"]'), kqT.lastChild].forEach(function (b) { [].forEach.call(b.querySelectorAll('.pk-bub'), function (x) { x.remove(); }); if (n) { var x = PKCenter.bubble(n), t = n + ' bài viết chưa chữa'; x.title = t; x.setAttribute('aria-label', t); b.append(x); } }); nhomDem(); }
    function goBv(id) { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('kq'); theKq(1); PKBV.mount(bv, { EP: EP, u: u, p: p, onDem: bvDem, mo: id }); scrollTo(0, 0); }
    PKBV.open = goBv;
    /* 🏆 Vinh danh: một mục, hai phần. Khóa học: office/khoahoc.js vẽ; Cách tính điểm: office/cachtinh.js vẽ, chỉ tài khoản Tổng */
    var kh = el('div', {}), ct = el('div', { hidden: '' }), vdT = el('div', { class: 'pd-hai', role: 'group', 'aria-label': 'Vinh danh' }), vd = el('div', { hidden: '' }, [vdT, kh, ct]); wb.append(vd);
    [['🥇 Vinh danh khóa học', kh, PKKH], ['⚙️ Cách tính điểm', ct, PKCT]].forEach(function (x, i) {
      var b = el('button', { type: 'button', 'aria-pressed': String(!i) }, [x[0]]); vdT.append(b);
      b.onclick = function () { [].forEach.call(vdT.children, function (y) { y.setAttribute('aria-pressed', String(y === b)); }); kh.hidden = x[1] !== kh; ct.hidden = x[1] !== ct; x[2].mount(x[1], { EP: EP, u: u, p: p }); };
    });
    function goVd() { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('vd'); vdT.firstChild.click(); scrollTo(0, 0); }
    var qv = el('div', { hidden: '' }); wb.append(qv);   /* 🎁 Quà của bé: office/qua.js vẽ */
    function goQv() { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('qv'); PKQV.mount(qv, { EP: EP, u: u, p: p }); scrollTo(0, 0); }
    var bdi = el('div', { hidden: '' }); wb.append(bdi);   /* 🏅 Điểm 9-10, đề cương phụ huynh gửi: office/baodiem.js vẽ */
    function goBd() { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('bd'); PKBD.mount(bdi, { EP: EP, u: u, p: p }); scrollTo(0, 0); }
    var tk = el('div', { hidden: '' }); wb.append(tk);   /* 👥 Tài khoản Văn phòng, Giáo viên: tong/taikhoan.js vẽ, chỉ tài khoản Tổng */
    function goTk() { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('tk'); PKTKhoan.mount(tk, { EP: EP, u: u, p: p }); scrollTo(0, 0); }
    var crm = el('div', { hidden: '' }); wb.append(crm);   /* 💬 CRM Zalo: office/crm.js vẽ */
    function goCrm() { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('crm'); PKCRM.mount(crm, { ql: true }); scrollTo(0, 0); }
    var nk = el('div', { hidden: '' }); wb.append(nk);   /* 🧾 Nhật ký thao tác: tong/nhatky.js vẽ, chỉ tài khoản Tổng */
    function goNk() { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('nk'); PKNhatKy.mount(nk, { EP: EP, u: u, p: p }); scrollTo(0, 0); }
    var bth = el('div', { hidden: '' }); wb.append(bth);   /* 🎓 Bé thi Cambridge: office/bethi.js vẽ */
    function goBt() { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('bt'); PKBeThi.mount(bth, { EP: EP, u: u, p: p }); scrollTo(0, 0); }
    PKBeThi.vao = goBt;
    var pdv = el('div', { hidden: '' }); wb.append(pdv);   /* 🎟 Lớp Phụ Đạo: office/phudao.js vẽ */
    function goPd(s) { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('pd'); PKPD.page(pdv, s); scrollTo(0, 0); }
    PKPD.open = function (id) { PKPD.focus(id); goPd(); };
    var pnx = el('div', { hidden: '' }); wb.append(pnx);   /* 📝 Phiếu nhận xét: office/pnx-trang.js vẽ */
    function goPnx() { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('pnx'); PKPnx.trang(pnx); scrollTo(0, 0); }
    PKPnx.hien = goPnx;
    var kca = el('div', { hidden: '' }); wb.append(kca);   /* ✅ Kết ca Văn phòng: office/ketca.js vẽ */
    function goKc() { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('kc'); PKKC.mount(kca); scrollTo(0, 0); }
    PKKC.mo = goKc;
    /* bảng xổ xuống nằm dưới cả thanh menu, thẳng mép trái của nhóm, nên không che nhóm khác khi thanh xuống 2 hàng */
    /* Lớp & giao bài không có trên menu: Tổng quan đã hiện đủ các lớp với cùng các nút */
    /* thanh menu 1 hàng: Tổng quan, 5 nhóm xổ xuống, ❓. Thêm mục mới thì thêm vào nhóm phù hợp: [mã, tên]; nhóm: { t: tên nhóm, m: các mục } */
    var MENU = [['home', '🏠 Tổng quan'], ['pnx', '📝 Phiếu nhận xét'],
      { t: '📅 Lịch', m: [['lich', '📅 Lịch dạy'], ['vp', '🕘 Lịch văn phòng'], ['pd', '🎟 Phụ đạo']] },
      { t: '👧 Học sinh & lớp', m: [['Học sinh', '👧 Học sinh'], ['Lớp', '📋 Danh sách lớp'], ['kq', '📊 Kết quả'], ['bt', PKBeThi.TEN], ['vd', '🏆 Vinh danh'], ['qv', '🎁 Quà của bé'], ['bd', PKBD.TEN]] },
      { t: '👩‍🏫 Giáo viên & VP', m: [['xem', '👩‍🏫 Giáo viên'], ['bc', '📋 Báo cáo GV'], ['kc', '✅ Kết ca VP'], ['../office/', '🏢 Văn phòng'], ['tk', '👥 Tài khoản'], ['nk', '🧾 Nhật ký thao tác']] },
      { t: '💰 Tài chính', m: [['Thu học phí', '💰 Thu Học Phí'], ['Chi phí', '💸 Thu - Chi'], ['Doanh thu', '🔒 Doanh thu'], ['luong', '🔒 Tính lương']] },
      { t: '📚 Tài liệu', m: [['../lesson-plan/', '📚 Lesson plan'], ['tl', PKTL.TEN], ['de', PKPlace.TEN], ['../', '🎓 Cambridge practice'], ['../goc-tu-hoc/', '🏡 Self-study at home'], ['../office/lotrinh.html', '🎯 Lộ trình của bé']] },
      ['hs', '📁 Hồ sơ trung tâm'], ['crm', PKCRM.TEN]];
    if (PKVP.toi) MENU.forEach(function (x) { if (x.m) x.m = x.m.filter(function (m) { return m[0] !== 'Doanh thu'; }); });   /* chỉ Admin xem Doanh thu; máy chủ cũng chặn (dtKhoa_) */
    else MENU.forEach(function (x) { if (x.m) x.m.forEach(function (m) { m[1] = m[1].replace('🔒 Doanh thu', '📈 Doanh thu').replace('🔒 Tính lương', '🧮 Tính lương'); }); });
    document.addEventListener('pk:nhatky', function () { goNk(); });   /* nút trong chuông */
    function dong(tru) { [].forEach.call(back.querySelectorAll('.pd-gr'), function (g) { if (g !== tru) { g.classList.remove('mo'); g.firstChild.setAttribute('aria-expanded', 'false'); } }); }
    function nhom(x) {
      var o = el('div', { class: 'pd-sub2' }), b = el('button', { type: 'button', 'aria-expanded': 'false' }, [x.t, el('span', { class: 'pd-ar', 'aria-hidden': 'true' }, ['▾'])]), g = el('div', { class: 'pd-gr' }, [b, o]);
      b.onclick = function () { dong(g); b.setAttribute('aria-expanded', String(g.classList.toggle('mo'))); };
      x.m.forEach(function (m) { o.append(nutMuc(m)); }); back.append(g);
    }
    /* số đỏ trên các mục trong nhóm (thu học phí, bài viết, báo cáo) cộng lại, hiện ngay trên tên nhóm */
    function nhomDem() {
      [].forEach.call(back.querySelectorAll('.pd-gr'), function (g) {
        var b = g.firstChild, cu = b.querySelector('.pk-bub'), A = [].slice.call(g.lastChild.querySelectorAll('.pk-bub')); if (cu) cu.remove(); if (!A.length) return;
        var x = PKCenter.bubble(A.reduce(function (s, y) { return s + (+y.textContent || 0); }, 0)), t = A.map(function (y) { return y.title; }).join('; '); x.title = t; x.setAttribute('aria-label', t);
        if (A.some(function (y) { return y.classList.contains('tre'); })) x.classList.add('tre'); b.append(x);
      });
    }
    document.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('.pd-gr')) dong(); });
    document.addEventListener('keydown', function (e) { var g = e.key === 'Escape' && back.querySelector('.pd-gr.mo'); if (g) { dong(); g.firstChild.focus(); } });
    window.addEventListener('blur', function () { dong(); });   /* bấm vào khung nhúng thì trang ngoài không nhận được click */
    function nutMuc(m) {
      var b = el('button', { type: 'button', 'data-k': m[0] }, [m[1]]);
      /* Cambridge practice, Self-study: bấm là hiện QR + poster; nút ← (shell.js bấm hộ) thì mở lại trang */
      b.onclick = function (e) { dong(); m[0] === 'hs' ? goHs() : m[0] === 'pnx' ? goPnx() : m[0] === 'home' ? goHome() : m[0] === 'lich' ? goWeek() : m[0] === 'kq' ? goKq() : m[0] === 'bt' ? goBt() : m[0] === 'de' ? goDe() : m[0] === 'tl' ? goTl() : m[0] === 'bc' ? goBc() : m[0] === 'xem' ? goXem() : m[0] === 'vd' ? goVd() : m[0] === 'qv' ? goQv() : m[0] === 'bd' ? goBd() : m[0] === 'tk' ? goTk() : m[0] === 'nk' ? goNk() : m[0] === 'crm' ? goCrm() : m[0] === 'kc' ? goKc() : m[0] === 'pd' ? goPd() : m[0] === 'vp' ? goVp() : m[0] === 'luong' ? goLuong() : /\//.test(m[0]) ? (e.isTrusted && PKC.shareTool(m[0].replace('../', ''), function () { frame(m[0]); })) || frame(m[0]) : open(m[0]); };
      return b;
    }
    MENU.forEach(function (m) { if (m.m) nhom(m); else back.append(nutMuc(m)); }); PKPnx.nut = back.querySelector('[data-k=pnx]'); if (window.PKBooGan) PKBooGan('dashboard');   /* Boo Biết Tuốt: tro-ly/gan.js */
    PKBC.dem({ EP: EP, u: u, p: p }, bcDem); PKBV.dem({ EP: EP, u: u, p: p }, bvDem);
    function mark(k) { kca.hidden = k !== 'kc'; vp.hidden = k !== 'vp'; pnx.hidden = k !== 'pnx'; pdv.hidden = k !== 'pd'; bth.hidden = k !== 'bt'; kq.hidden = k !== 'kq'; de.hidden = k !== 'de'; tl.hidden = k !== 'tl'; bc.hidden = k !== 'bc'; xem.hidden = k !== 'xem'; vd.hidden = k !== 'vd'; qv.hidden = k !== 'qv'; bdi.hidden = k !== 'bd'; nk.hidden = k !== 'nk'; crm.hidden = k !== 'crm'; tk.hidden = k !== 'tk'; if (tk.hidden) PKTKhoan.an(tk); lg.hidden = k !== 'luong'; if (lg.hidden) PKLuong.clear(lg); hs.hidden = k !== 'hs'; if (hs.hidden) PKHS.clear(hs); Array.prototype.forEach.call(back.querySelectorAll('button'), function (b) { var on = b.getAttribute('data-k') === k; b.setAttribute('aria-current', String(on)); }); [].forEach.call(back.querySelectorAll('.pd-gr'), function (g) { g.firstChild.setAttribute('aria-current', String(!!g.lastChild.querySelector('[aria-current=true]'))); }); }
    /* mở trang Văn phòng / Giáo viên / Teaching Map ngay trong Dashboard (khung nhúng, không chuyển trang) */
    var frames = {}, shr = null;
    window.addEventListener('message', function (e) {
      if (e.origin !== location.origin || !e.data || !e.data.pkReady) return;
      Object.keys(frames).forEach(function (k) { if (frames[k].contentWindow === e.source) e.source.postMessage({ pkAuto: { u: u, p: p } }, location.origin); });
    });
    function frame(url) {
      home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = false; mark(url);
      Object.keys(frames).forEach(function (k) { frames[k].hidden = k !== url; });
      if (shr) shr.remove(); shr = PKC.shareBtn(url.replace('../', '')); if (shr) { shr.className = 'pill solid pd-share'; fwrap.prepend(shr); }   /* Cambridge practice, Self-study: in poster, mã QR */
      if (!frames[url]) { frames[url] = el('iframe', { src: url, title: url }); fwrap.append(frames[url]); }
      scrollTo(0, 0);
    }
    holder.hidden = true; mark('home');

    var classes = (list && list.classes) || [];
    var D = null, lopKey = function (s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); };
    function clsOf(n) {
      var k = lopKey(n), f = function (x) { return classes.filter(function (c) { return lopKey(c.lop) === x; })[0]; };
      return f(k) || f(k.replace(/^GRF/, '')) || f('GRF' + k);
    }
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var week = new Date(+today + 7 * 864e5);
    var tests = classes.filter(function (c) { return c.test && new Date(c.test) >= today && new Date(c.test) < week; });
    var teachers = (list && list.teachers || []).filter(function (t) { return classes.some(function (c) { return c.gv === t; }); });

    /* trang chủ mẫu 3A-1: 4 thẻ số liệu, lớp hôm nay chia theo ca (các ca cạnh nhau); 📅 Lịch dạy do office/lich.js vẽ */
    var T = {}, PAL = ['#33479C', '#00a884', '#e17055', '#6c5ce7', '#0984e3', '#d63384', '#A65F00', '#2d3436'];
    var allT = ((list && list.teachers) || []).filter(function (t) { return classes.some(function (c) { return c.gv === t; }); });   /* cùng thứ tự với office/board.js để màu từng cô giống nhau */
    classes.forEach(function (c) { if (c.gv && allT.indexOf(c.gv) < 0) allT.push(c.gv); });
    var colOf = function (g) { var i = allT.indexOf(g); return i < 0 ? '#8a7d55' : PAL[i % PAL.length]; };
    var short = function (g) { return String(g || 'Chưa rõ GV').replace(/^Ms\.\s*/, 'Ms '); };
    var pas = function (h, k) { var n = parseInt(h.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255; return 'rgb(' + [r, g, b].map(function (x) { return Math.round(x + (255 - x) * k); }).join(',') + ')'; };
    var todayL = [], all0 = classes, curDs = '', dds = {};
    /* ô lớp giống trang Văn phòng và Giáo viên (PKC.card), nền pastel theo màu cô; lớp hôm nay và các lớp còn lại dùng chung */
    function card(c) {
      var x = PKC.card(c, extra(c), { pre: [el('p', { class: 'pd-who', style: 'color:' + colOf(c.gv) }, ['● ' + short(c.gv) + (c.hs ? ' · ' + c.hs + ' HS' : '') + (c.gio ? ' · ' + Object.keys(c.gio).map(function (w) { return c.gio[w]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(', ') : '')])] });
      x.style.background = pas(colOf(c.gv), .84); x.style.border = '2px solid ' + pas(colOf(c.gv), .6);
      return x;
    }
    var gioOf = function (c, wd) { return (c.gio && c.gio[wd]) || ''; };
    /* lớp chưa học buổi nào (khoá mới mở giữa tuần) chỉ hiện từ ngày buổi 1 trên lịch */
    var dayOf = function (c, wd, ds) { return String(c.days || '').split(/\s*–\s*/).indexOf(wd) >= 0 && !(c.last && c.last < ds) && !(!c.buoi && c.d0 && c.d0 > ds); };
    /* ô vàng LỚP PHỤ ĐẠO trong ca của nó */
    function pdTile(s) {
      return el('button', { type: 'button', class: 'pd-mc pd-pd', onclick: function () { goPd(s.d + '|' + s.gio + '|' + s.gv); } }, [el('h3', {}, ['LỚP PHỤ ĐẠO']), el('p', { style: 'font-weight:800' }, [short(s.gv)]), el('p', {}, [s.off ? 'Nghỉ: ' + s.off : s.n + ' bé đăng ký'])]);
    }
    function tile(id, big, small, go, k) {
      var b = el('button', { type: 'button', class: k }, [el('span', {}, [el('small', {}, [small]), el('b', {}, [big]), el('em', {}, [''])])]);
      b.onclick = go; T[id] = b; return b;
    }
    var tiles = el('div', { class: 'pd-tiles pd-t4' }, [
      tile('lop', '…', 'Lớp hôm nay', function () { box1.scrollIntoView({ behavior: 'smooth' }); }, 'm1'),
      tile('chua', '…', 'Lớp chưa điểm danh', function () { box1.scrollIntoView({ behavior: 'smooth' }); }, 'm2'),
      tile('vang', '…', 'Bé vắng hôm nay', function () { goPd(); }, 'm3'),
      tile('cho', '…', 'Bé chờ phụ đạo', function () { goPd(); }, 'm4')
    ]), tiles2 = el('div', { class: 'pd-tiles pd-t3' }, [
      tile('hs', '…', 'Học sinh', function () { open('Học sinh'); }, 'k1'),
      tile('gv', '…', 'Giáo viên dạy hôm nay', function () { open('Giáo viên'); }, 'k3'),
      tile('sp', String(tests.length), 'Test 7 ngày tới', function () { var L = tests.filter(F.ok); pickDate(L.length ? L.map(function (c) { return c.test; }).sort()[0] : iso(today)); }, 'k5')
    ]);
    var date = el('input', { type: 'date', 'aria-label': 'Ngày học', value: iso(today) });
    date.onchange = paint;
    /* thanh lọc đầu trang: ngày, giáo viên, cấp độ (office/loc.js); lọc cả thẻ số liệu lẫn các ô lớp */
    var F = PKLoc({ classes: classes, teachers: allT, date: date, short: short, color: colOf, onChange: function () { paint(); paintTotal(); } });
    function pickDate(v) { date.value = v; paint(); box1.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    var h1 = el('h2', { class: 'pd-h' }), box1 = el('div');
    var h3 = el('h2', { class: 'pd-h', style: 'font-size:22px;margin-top:20px' }), box3 = el('div');
    PKPnx(EP, u, p); home.append(F.el, tiles, tiles2, PKXL.hop(), PKMT.hop(), el('div', { class: 'pd-hrow' }, [h1]), box1, h3, box3);

    function bar(c) {
      if (PKBoTro.la(c.lop)) return el('div', { class: 'pd-bar' }, [el('small', {}, ['Bổ trợ · buổi ' + (c.buoi || 0)])]);
      var total = (window.PKC && PKC.total(c)) || 24, pct = Math.min(100, Math.round(100 * (c.buoi || 0) / total));
      return el('div', { class: 'pd-bar' }, [el('i', {}, [el('b', { style: 'width:' + pct + '%;background:' + colOf(c.gv) })]), el('small', {}, ['Buổi ' + (c.buoi || 0) + '/' + total])]);
    }
    function paint() {
      var d = date.value ? new Date(date.value + 'T00:00:00') : today, wd = WD[d.getDay()], ds = date.value || iso(today), isT = ds === iso(today);
      var day = classes.filter(function (c) { return F.ok(c) && dayOf(c, wd, ds); });
      T.sp.querySelector('b').textContent = String(tests.filter(F.ok).length);
      h1.textContent = '📅 Lớp học ' + (isT ? 'hôm nay · ' : '') + (wd === 'CN' ? 'Chủ nhật' : 'Thứ ' + ['', '', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy'][+wd.slice(1)]) + ' ' + d.getDate() + '/' + (d.getMonth() + 1) + (F.on() ? ' ·' + F.text() : '');
      PKPD.setDay(ds); curDs = ds; T.lop.querySelector('b').textContent = String(day.length); T.lop.querySelector('small').textContent = isT ? 'Lớp hôm nay' : 'Lớp ngày ' + d.getDate() + '/' + (d.getMonth() + 1);
      var gvs = {}; day.forEach(function (c) { if (c.gv) gvs[c.gv] = 1; });
      T.gv.querySelector('b').textContent = String(Object.keys(gvs).length);
      T.gv.querySelector('small').textContent = 'Giáo viên dạy ' + (isT ? 'hôm nay' : 'ngày ' + d.getDate() + '/' + (d.getMonth() + 1));
      var dd = dds[ds], ca = {}, pds = (dd && dd.pd || []).filter(function (s) { return !F.lv && F.match(s.gv, 'phụ đạo'); });   /* lớp phụ đạo gộp nhiều cấp độ: đang lọc cấp độ thì không hiện */
      day.forEach(function (c) { var g = gioOf(c, wd) || '—'; (ca[g] = ca[g] || []).push(c); });
      box1.textContent = '';
      pds.forEach(function (s) { ca[s.gio] = ca[s.gio] || []; });
      var ecs = PKClub.ngay(ds, F), ecG = function (x) { return x.tu + ' - ' + x.den; };   /* English Club: hiện ô, không tính vào số lớp */
      ecs.forEach(function (x) { ca[ecG(x)] = ca[ecG(x)] || []; });
      var ots = PKOnThi.ngay(ds, F).map(function (g) { var k = PKOnThi.gioCa(g, Object.keys(ca)); ca[k] = ca[k] || []; return [k, g]; }), otC = function (g) { return ots.filter(function (x) { return x[0] === g; }); };   /* Ôn thi Cambridge: office/onthi.js */
      var keys = Object.keys(ca).sort();
      if (!keys.length) box1.append(el('div', { class: 'pd-box' }, [el('p', { class: 'pd-m' }, ['Không có lớp' + (F.text() || ' nào') + ' trong ngày này.'])]));
      keys.forEach(function (g) {
        var cs = ca[g].sort(function (a, b) { return (a.gv || '').localeCompare(b.gv || '') || a.lop.localeCompare(b.lop); }), n = cs.reduce(function (s, c) { return s + (+c.hs || 0); }, 0);
        box1.append(PKCa({ ds: ds, gio: g, css: 'pd-cah', chu: '🕔 ' + (g === '—' ? 'Chưa rõ giờ' : 'Ca ' + g) + ' · ' + (cs.length ? cs.length + ' lớp' : pds.some(function (s) { return s.gio === g; }) ? 'Phụ đạo' : otC(g).length ? 'Ôn thi Cambridge' : 'English Club') + (n ? ' · ' + n + ' học sinh' : ''),
          o: el('div', { class: 'cls pd-mcs' }, cs.map(card).concat(pds.filter(function (s) { return s.gio === g; }).map(pdTile), ecs.filter(function (x) { return ecG(x) === g; }).map(PKClub.o), otC(g).map(function (x) { return PKOnThi.the(x[1], ds); }))) }));
      });
      todayL = day;
      paintAll();
      paintDay();
    }
    /* tất cả các lớp, thẻ giống trang giáo viên, chia theo cô (lọc theo tên cô) */
    function paintAll() {
      var classes = all0.filter(function (c) { return todayL.indexOf(c) < 0 && F.ok(c); });
      var ts = allT.filter(function (t) { return classes.some(function (c) { return c.gv === t; }); });
      var rest = classes.filter(function (c) { return allT.indexOf(c.gv) < 0; });
      h3.textContent = '🏫 Các lớp còn lại' + F.text() + ' · ' + classes.length + ' lớp';
      box3.textContent = '';
      box3.append(el('div', { class: 'pd-leg' }, [null].concat(allT.filter(function (t) { return all0.some(function (c) { return c.gv === t; }); })).map(function (t) {
        var b = el('button', { type: 'button', 'aria-pressed': String(F.gv === (t || '')), style: t ? 'color:' + colOf(t) + ';background:' + pas(colOf(t), .82) : '' }, [t ? short(t) : 'Tất cả']);
        b.onclick = function () { F.setGv(t); }; return b;
      })));
      ts.map(function (t) { return [t, classes.filter(function (c) { return c.gv === t; })]; }).concat(rest.length ? [['Chưa có giáo viên', rest]] : []).forEach(function (g) {
        box3.append(el('section', { class: 'tg' }, [el('h2', { style: 'color:' + colOf(g[0]) }, ['● ' + short(g[0]), el('small', {}, [' · ' + g[1].length + ' lớp'])]),
          el('div', { class: 'cls' }, g[1].map(card))]));
      });
    }
    function paintData(j, err) {
      D = j || false; paintTotal(err);
    }
    /* bé có thuộc cô / cấp độ đang lọc không: theo lớp cùng tên trên lịch dạy, lớp chưa có trên lịch thì theo DS HS */
    function hsOk(h, L) {
      var n = (L && L.lich) || h.lop, k = lopKey(n), c = classes.filter(function (x) { return lopKey(x.lop) === k; })[0];
      return c ? F.ok(c) : F.match(allT.filter(function (t) { return key(t) === key(h.gv); })[0], PKLoc.level(n));
    }
    function paintTotal(err) {
      var j = D;
      if (j) {
        /* chỉ đếm từ DS HS: lớp có tình trạng NOT, bỏ bé nghỉ, bé học 2 lớp tính 1 lần. Không cộng sĩ số trên lịch dạy: lớp sắp mở gõ sĩ số trước thì các bé đang học khoá hiện tại bị tính 2 lần */
        var be = {}, lop = {}, hai = [], tong = 0;   /* tên → các năm sinh: trùng tên mà khác năm sinh là 2 bé khác nhau */
        var ds = {}; (j.lop || []).forEach(function (x) { ds[String(x.id).trim()] = x; });
        j.hs.forEach(function (h) {
          if (h.off || !/^NOT$/i.test(String(h.ttl || '').trim()) || (F.on() && !hsOk(h, ds[String(h.lop || '').trim()]))) return;
          var k = String(h.ten).replace(/\s+/g, ' ').trim().toUpperCase(), n = String(h.ns || '').trim(); be[k] = be[k] || {}; if (n) be[k][n] = 1; (lop[k] = lop[k] || {})[h.lop] = h;
        });
        Object.keys(be).forEach(function (k) {
          var nam = Object.keys(be[k]).length, L = Object.keys(lop[k]); tong += Math.max(1, nam);
          if (nam < 2 && L.length > 1) hai.push((String(lop[k][L[0]].ten).match(/\(([^)]+)\)/) || [0, lop[k][L[0]].ten])[1].trim());
        });
        T.hs.querySelector('b').textContent = String(tong);
        var em = T.hs.querySelector('em'); em.textContent = F.on() ? 'đang học ·' + F.text() : 'đang học · theo DS HS';
        if (hai.length) em.append(el('u', { class: 'pd-2l' }, [hai.length + ' bé học 2 lớp' + (hai.length < 4 ? ': ' + hai.join(', ') : '')]));   /* các bé này chỉ tính 1 lần trong tổng */
      } else {
        T.hs.querySelector('em').textContent = err === 'missing name' ? 'Chờ cập nhật Apps Script' : 'Chưa tải được';
      }
    }
    var choDs = null;
    function lopOk(n, gv) { var c = classes.filter(function (x) { return lopKey(x.lop) === lopKey(n); })[0]; return c ? F.ok(c) : F.match(gv, PKLoc.level(n)); }
    PKPD.onDay(function (d, j) {   /* số liệu điểm danh của ngày đang xem */
      var moi = !dds[d] || JSON.stringify(dds[d].pd) !== JSON.stringify(j.pd); dds[d] = j; if (d !== curDs) return; if (moi) paint(); else paintDay();
    });
    function paintDay() {
      var d = curDs, j = dds[d]; if (!j) return;
      var set = function (k, v, em) { T[k].querySelector('b').textContent = v; T[k].querySelector('em').textContent = em || ''; }, isT = d === iso(today);
      if (!j.lop) return ['chua', 'vang', 'cho'].forEach(function (k) { set(k, '–', /Apps Script/.test(j.loi) ? 'Chờ cập nhật Apps Script' : 'Chưa tải được'); });
      set('chua', d > iso(today) ? '–' : String(todayL.filter(function (c) { return !j.lop[c.lop]; }).length)); set('vang', String(Object.keys(j.lop).reduce(function (s, k) { return s + (lopOk(k) ? j.lop[k].v : 0); }, 0)));
      if (!F.on()) { choDs = null; set('cho', String(j.cho), j.ten ? j.ten + ' tên cần xác nhận' : ''); }
      else {   /* máy chủ chỉ gửi tổng cả trung tâm: đang lọc thì đếm từ danh sách phụ đạo */
        var gv = F.gv, lv = F.lv; set('cho', '…');
        (choDs = choDs || PKPD.cho()).then(function (R) { if (gv === F.gv && lv === F.lv) set('cho', String(R.filter(function (r) { return lopOk(r.lop, r.gv); }).length)); },
          function () { choDs = null; if (gv === F.gv && lv === F.lv) set('cho', '–', 'Chưa tải được'); });
      }
      T.vang.querySelector('small').textContent = 'Bé vắng ' + (isT ? 'hôm nay' : 'ngày ' + (+d.slice(8)) + '/' + (+d.slice(5, 7)));
    }
    paint(); PKClub.theo(paint); PKOnThi.theo(box1, paint);
    return { frame: frame, open: open };
  };
})();
