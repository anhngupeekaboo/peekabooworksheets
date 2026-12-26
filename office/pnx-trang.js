/* 📝 TRANG PHIẾU NHẬN XÉT của Văn phòng và Dashboard: phiếu và nút in bên trái, một cột danh sách bên phải (việc cần làm, dưới là các phiếu đã gửi).
   office/pnx.js gọi PKTrang(O) rồi đưa số liệu pnx_list vào ve(D).
   Mỗi lớp đi qua: Cô chưa nộp → Chờ mình xem → Cần in → Đã gửi (đã in cả lớp). Danh sách lấy từ file báo cáo nên lớp đã kết khoá vẫn còn đủ.
   Phiếu để in là trang giaovien/phieu.html?kt=1&in=1 (giaovien/pnx/app.js); in xong cả lớp trang đó báo về, lớp tự qua mục Đã gửi.
   Mục Đã gửi chia theo tháng: phiếu in trên web (báo cáo) và phiếu các tháng cũ lấy từ file Drive (máy chủ pnx_cu, tải khi mở trang).
   O: { khung(x, sau) → { el, tat } khung xem và xác nhận phiếu, link(x, in) địa chỉ trang phiếu, linkCu(x) địa chỉ phiếu cũ trên Drive, goi(gói) gửi máy chủ, tai() tải lại, loi(e) câu báo lỗi } */
(function () {
  var IMG = new URL('../theme/boo/', document.currentScript.src).href;
  var CSS = 'html:has([data-pnp]:not([hidden])) :is(.pxn,.pxg,.pxt){display:none!important}.pnp,.pnp *{box-sizing:border-box}.pnp [hidden]{display:none!important}.pnp{padding:6px 0 10px;font:600 16px/1.4 Nunito,system-ui,sans-serif;color:#22264A}' +
    '.pnp button,.pnp select,.pnp .nut{font:800 15px/1.2 Nunito,system-ui,sans-serif;border:2px solid #33479C;border-radius:99px;background:#fff;color:#33479C;padding:9px 16px;min-height:42px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}.pnp select{border-color:#CDD4EC;width:auto}.pnp :is(button,select,a):focus-visible{outline:3px solid #F5931E;outline-offset:2px}.pnp button[disabled]{opacity:.6;cursor:default}' +
    '.pnp-h{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;margin-bottom:14px}.pnp-h h2{flex:1 1 240px;margin:0;font:800 30px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C}' +
    'html .wr[data-pnp],html .wr:has(>[data-pnp]:not([hidden])){max-width:1320px}.pnp-m{display:grid;grid-template-columns:minmax(0,1fr) minmax(290px,350px);gap:16px;align-items:start}.pnp-l,.pnp-r{background:#fff;border:2px solid #F2E3A6;border-radius:20px}.pnp-l{padding:4px 8px 10px;max-height:max(560px,calc(100vh - 180px));overflow:auto}' +
    '.pnp-l h3{display:flex;justify-content:space-between;margin:0;padding:12px 8px 5px;font:800 18px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C}.pnp-l h3 button{all:unset;box-sizing:border-box;flex:1;display:flex;justify-content:space-between;cursor:pointer;font:inherit;color:inherit}' +
    '.pnp-l ul{list-style:none;margin:0;padding:0}.pnp-l li{display:flex;align-items:center;gap:8px;border-radius:14px}.pnp-l li.on{background:#FFD84D}.pnp-l li>:first-child{all:unset;box-sizing:border-box;flex:1;min-width:0;padding:8px 10px;border-radius:14px;font-weight:800;line-height:1.35;overflow-wrap:anywhere}.pnp-l li>button:first-child{cursor:pointer;display:flex;align-items:center;gap:8px}.pnp-l li>button:first-child:hover{background:#FFF6D2}.pnp-l li.on>button:first-child:hover{background:none}.pnp-l li>button:first-child:focus-visible{outline:3px solid #F5931E;outline-offset:-2px}' +
    '.pnp-l li span{flex:1;min-width:0}.pnp-l small{display:block;font-size:14px;font-weight:600;color:#555A7C}.pnp-l small b{color:#B3261E}.pnp-l li.on small{color:#3F3A1A}.pnp-l i{flex:none;font-style:normal;font-size:14px;background:#33479C;color:#fff;border-radius:99px;padding:6px 14px}.pnp-l .cho i{background:#FFD204;color:#22264A}.pnp-l .da i{background:#fff;color:#33479C;box-shadow:inset 0 0 0 2px #33479C}.pnp-l li.on i{display:none}.pnp-l li>button+button{flex:none;font-size:14px;padding:6px 13px;min-height:36px;margin-right:10px}' +
    '.pnp-r{overflow:hidden;display:flex;flex-direction:column;height:max(560px,calc(100vh - 180px))}.pnp-t{flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 16px;border-bottom:2px solid #F2E3A6}.pnp-t>div{flex:1 1 220px;min-width:0}.pnp-t h3{margin:0;font:800 20px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C}.pnp-t small{display:block;font-size:14px;color:#555A7C}' +
    '.pnp-r iframe{flex:1;min-height:0;width:100%;border:0;display:block}.pnp-r>.pxd-k{flex:1;min-height:0;display:flex;flex-direction:column}.pnp-0{margin:auto;padding:24px;text-align:center;font:800 19px/1.35 "Baloo 2",Nunito,sans-serif;color:#33479C}.pnp-0 img{display:block;width:150px;height:140px;object-fit:contain;margin:0 auto 8px}.pnp-b{margin:0;padding:9px 16px;font-weight:800;background:#E3F5EA;color:#12512F}.pnp-b.e{background:#FFE3DD;color:#9B1C10}.pnp-v{display:none!important}' +
    '.pnp-cd{position:sticky;top:-4px;z-index:1;background:#fff;padding:8px 2px 6px}.pnp-cd input{width:100%;height:42px;border:2px solid #CDD4EC;border-radius:99px;padding:0 16px;font:600 16px Nunito,system-ui,sans-serif;color:#22264A;background:#fff}.pnp-cd input:focus-visible{outline:3px solid #F5931E;outline-offset:1px}.pnp-dg{border-top:2px solid #F2E3A6;margin-top:10px}.pnp-dg>p{margin:2px 8px 4px;font-size:14px;color:#555A7C}.pnp-dg section h3{font-size:16px;padding:0}.pnp-dg section h3 button{padding:9px 8px;border-radius:12px}.pnp-dg section h3 button:hover{background:#FFF6D2}.pnp-dg section h3 button:focus-visible{outline:3px solid #F5931E;outline-offset:-2px}' +
    '@media(min-width:901px){html .wr[data-pnp],html .wr:has(>[data-pnp]:not([hidden])){padding-left:66px}}' +   /* chừa chỗ cho nút quay lại nổi ở mép trái */
    '@media(max-width:900px){.pnp-h h2{font-size:25px;flex-basis:100%}.pnp-m{grid-template-columns:minmax(0,1fr)}.pnp-l{max-height:none}.pnp-r{grid-row:2}.pnp-m:not(.xem) .pnp-r,.pnp-m.xem .pnp-l,.pnp:has(.pnp-m.xem)>.pnp-h{display:none}.pnp-t>div{order:-1;flex-basis:100%}.pnp-v{display:inline-flex!important}.pnp-r{height:calc(100vh - 120px);height:calc(100dvh - 120px)}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); }); return e; }
  function dm(s) { var p = String(s).split(/[-\s]/); return +p[2] + '/' + +p[1]; }
  function ma(x) { return x.fid ? x.fid + '|' + x.tab : x.lop + '|' + x.gv + '|' + x.last; }
  function thangCua(x) { return x.fid ? x.thang : String(x.done || x.last).slice(0, 7); }
  function tenThang(t) { return t ? 'Tháng ' + +t.slice(5) + '/' + t.slice(0, 4) : 'Tab không ghi rõ tháng'; }
  window.PKTrang = function (O) {
    if (!document.getElementById('pnp-css')) { var st = el('style', { id: 'pnp-css' }); st.textContent = CSS; document.head.append(st); }
    var D = null, dang = null, kh = null, mo1 = {}, cu = null, fr = null;   /* dang: lớp đang mở { ma, muc }, kh: khung xác nhận, fr: khung in, mo1: tháng đang mở ở mục Đã gửi, cu: phiếu cũ máy chủ trả về */
    var gv = el('select', { 'aria-label': 'Giáo viên', onchange: danh }), th = el('select', { 'aria-label': 'Tháng test', onchange: danh }), file = el('a', { class: 'nut', target: '_blank', rel: 'noopener', hidden: '' }, ['File báo cáo']);
    var trai = el('div', {}, ['Đang tải danh sách…']), phai = el('div', { class: 'pnp-r' }), bao = el('p', { class: 'pnp-b', role: 'status', hidden: '' }), tim = el('input', { type: 'search', placeholder: 'Tìm lớp', 'aria-label': 'Tìm lớp', oninput: danh }), tin = el('p', { role: 'status', hidden: '' }), so = el('span'), ds = el('div'), cot = el('div', { class: 'pnp-l' }, [el('div', { class: 'pnp-cd' }, [tim]), trai, el('div', { class: 'pnp-dg' }, [el('h3', {}, ['Đã gửi', so]), tin, ds])]), m = el('div', { class: 'pnp-m' }, [phai, cot]);
    var xinB = el('div');   /* Dashboard: giáo viên xin gia hạn phiếu trễ (office/pnx-han.js) */
    var root = el('div', { class: 'pnp' }, [el('div', { class: 'pnp-h' }, [el('h2', {}, ['Phiếu nhận xét']), gv, th, file]), xinB, m]);
    function noi(t, xau) { bao.hidden = !t; bao.textContent = t || ''; bao.classList.toggle('e', !!xau); }
    function trong(t) { phai.replaceChildren(el('div', { class: 'pnp-0' }, [el('img', { src: IMG + 'report.png', alt: '' }), t])); }
    function nhom() {
      var X = D.xong || [], moi = function (k) { return function (a, b) { return a[k] < b[k] ? 1 : -1; }; };
      return [['cho', 'Chờ mình xem', D.wait], ['can', 'Cần in', X.filter(function (x) { return !x.daIn; }).sort(moi('xn'))], ['chua', 'Cô chưa nộp', D.due.slice().sort(function (a, b) { return a.han < b.han ? -1 : 1; })], ['da', 'Đã gửi', X.filter(function (x) { return x.daIn; }).concat(cu ? cu.da : []).sort(moi('daIn'))]];
    }
    function khop(x) { return tim.value.toUpperCase().split(/\s+/).every(function (w) { return x.lop.indexOf(w) >= 0 || x.lop.replace(/ /g, '').indexOf(w) >= 0; }); }   /* gõ một phần tên lớp */
    function loc(x) { return khop(x) && (!gv.value || x.gv === gv.value) && (!th.value || String(x.last).slice(0, 7) === th.value); }
    function chonLoc(s, dau, L) {   /* giữ lựa chọn đang có khi danh sách tải lại */
      var v = s.value; s.replaceChildren.apply(s, [el('option', { value: '' }, [dau])].concat(L.map(function (y) { return el('option', { value: y[0] }, [y[1]]); }))); s.value = v; if (s.selectedIndex < 0) s.value = '';
    }
    function phu(k, x) {
      var n = x.gv + ' · ';
      if (k === 'cho') return [n + 'nộp ' + dm(x.done)]; if (k === 'can') return [n + 'xác nhận ' + dm(x.xn)]; if (k === 'da') return [n + 'gửi ' + dm(x.daIn)]; if (k === 'cu') return [n + (x.thang ? 'từ Drive' : 'tab ' + x.tab.trim())];
      return [n, x.con < 0 ? el('b', {}, ['trễ ' + -x.con + ' ngày']) : x.con ? 'còn ' + x.con + ' ngày' : 'hạn hôm nay', x.thieu ? el('br') : null, x.thieu ? 'Cần bổ sung: ' + x.thieu : null, D.png && PKHan.chu(x) ? el('br') : null, D.png ? PKHan.chu(x) : null];
    }
    function dong(k, x) {
      var chu = el('span', {}, [x.lop, el('small', {}, phu(k, x))]), on = dang && dang.ma === ma(x);
      if (k === 'chua') {
        var b = el('button', { type: 'button', disabled: x.nhac ? '' : null, onclick: function () { b.disabled = true; O.goi({ type: 'pnx_nhac', lop: x.lop, teacher: x.gv, last: x.last }).then(O.tai).catch(function (e) { b.disabled = false; b.textContent = 'Thử lại'; b.title = O.loi(e); }); } }, [x.nhac ? 'Đã nhắc ✓' : 'Nhắc cô']);
        return el('li', {}, [chu, b]);
      }
      return el('li', { class: on ? 'on' : null }, [el('button', { type: 'button', 'aria-current': on ? 'true' : null, onclick: function () { mo(k, x); } }, [chu, el('i', {}, [k === 'cho' ? 'Xem' : k === 'can' ? 'In' : 'Xem'])])]);
    }
    function danh() {
      if (!D) return; var y = cot.scrollTop, G = nhom(), co = 0;
      trai.replaceChildren.apply(trai, G.slice(0, 3).map(function (g) {
        var L = g[2].filter(loc); co += L.length; if (!L.length) return null;
        return el('section', { class: g[0] }, [el('h3', {}, [g[1], el('span', {}, [L.length])]), el('ul', {}, L.map(function (x) { return dong(g[0], x); }))]);
      }).filter(Boolean));
      if (!co) trai.append(el('p', { style: 'padding:10px;margin:0' }, [gv.value || th.value || tim.value ? 'Không có việc cần làm nào khớp.' : 'Xong hết phiếu rồi, chưa có lớp nào cần làm.']));
      danhCu(); cot.scrollTop = y;
    }
    /* mục Đã gửi: mỗi tháng một nhóm, tháng mới nhất mở sẵn. Đang tìm lớp thì mở hết các tháng có lớp đó */
    function danhCu() {
      if (!D) return; var tu = tim.value.trim(), T = {}, n = 0;
      function vao(k) { return function (x) {
        if (gv.value && x.gv !== gv.value || th.value && thangCua(x) !== th.value || !khop(x)) return;
        var t = thangCua(x); (T[t] = T[t] || []).push([k, x]); n++;
      }; }
      nhom()[3][2].forEach(vao('da')); (cu ? cu.cu : []).forEach(vao('cu'));
      var K = Object.keys(T).sort().reverse(); so.textContent = n;
      ds.replaceChildren.apply(ds, K.map(function (t, i) {
        var mo2 = tu ? true : t in mo1 ? mo1[t] : i === 0;
        return el('section', { class: 'da', 'data-t': t }, [el('h3', {}, [el('button', { type: 'button', 'aria-expanded': String(mo2), onclick: function () { mo1[t] = !mo2; if (tu) { tim.value = ''; danh(); } else danhCu(); var b = ds.querySelector('[data-t="' + t + '"] h3 button'); if (b) b.focus(); } }, [tenThang(t), el('span', {}, [T[t].length + (mo2 ? ' ▴' : ' ▾')])])]),
          mo2 ? el('ul', {}, T[t].map(function (y) { return dong(y[0], y[1]); })) : null]);
      }));
      if (!n && cu) ds.append(el('p', { style: 'padding:10px;margin:0' }, [tu || gv.value || th.value ? 'Chưa có lớp nào khớp.' : 'Chưa có phiếu nào đã gửi.']));
    }
    /* phiếu cũ: lần đầu máy chủ phải đọc hết các file trên Drive nên trả về từng phần */
    function taiCu() {
      tin.hidden = false; if (!cu) tin.textContent = 'Boo đang tìm phiếu các tháng cũ…';
      O.goi({ type: 'pnx_cu' }).then(function (r) {
        cu = { cu: r.cu, da: r.da }; danhCu(); if (r.con) { tin.textContent = 'Boo đang đọc thêm ' + r.con + ' file trên Drive…'; taiCu(); } else tin.hidden = true;
      }).catch(function (e) { tin.replaceChildren(O.loi(e) + ' ', el('button', { type: 'button', onclick: taiCu }, ['Tải lại'])); });
    }
    function dongPhai() { if (kh) kh.tat(); kh = fr = null; }
    function dau(x, phuDe, nut) { return el('div', { class: 'pnp-t' }, [el('button', { type: 'button', class: 'pnp-v', onclick: ve0 }, ['‹ Danh sách']), el('div', {}, [el('h3', {}, [x.lop]), el('small', {}, [phuDe])]), nut]); }
    function ve0() { dongPhai(); dang = null; m.classList.remove('xem'); danh(); trong('Bấm một lớp trong danh sách để xem phiếu và in.'); }
    function mo(k, x) {
      dongPhai(); noi(''); dang = { ma: ma(x), muc: k, x: x }; m.classList.add('xem');
      var p = x.gv + ' · test ' + dm(x.last);
      if (k === 'cu') { fr = el('iframe', { src: O.linkCu(x), title: 'Phiếu nhận xét ' + x.lop }); phai.replaceChildren(dau(x, x.gv + ' · ' + (x.thang ? 'phiếu tháng ' + +x.thang.slice(5) + '/' + x.thang.slice(0, 4) + ', ' : '') + 'từ Drive, tab ' + x.tab.trim(), null), bao, fr); }
      else if (k === 'cho') { kh = O.khung(x, function () { return O.tai(); }); phai.replaceChildren(dau(x, p + ' · nộp ' + dm(x.done)), bao, kh.el); }
      else {
        var b = el('button', { type: 'button', onclick: function () { danhDau(k === 'da'); } }, [k === 'da' ? 'Đưa lại Cần in' : 'Đánh dấu đã in']);
        fr = el('iframe', { src: O.link(x, true), title: 'Phiếu nhận xét ' + x.lop });
        phai.replaceChildren(dau(x, p + ' · ' + (k === 'da' ? 'gửi ' + dm(x.daIn) : 'xác nhận ' + dm(x.xn)), b), bao, fr);
      }
      danh();
    }
    /* đổi mục Cần in / Đã gửi, giữ nguyên phiếu đang mở để in tiếp được */
    function danhDau(bo) {
      var x = dang.x, b = phai.querySelector('.pnp-t>button:last-child'), M = dang.ma; b.disabled = true;
      return O.goi({ type: 'pnx_in', lop: x.lop, teacher: x.gv, last: x.last, bo: bo ? 1 : 0 }).then(function () { return O.tai(); }).then(function () {
        if (dang && dang.ma === M) noi(bo ? 'Đã đưa ' + x.lop + ' về mục Cần in.' : x.lop + ' đã qua mục Đã gửi. Nếu chưa in được, bấm Đưa lại Cần in.');
      }).catch(function (e) { b.disabled = false; if (dang && dang.ma === M) noi(O.loi(e), true); });
    }
    window.addEventListener('message', function (e) {
      if (!e.data || !e.data.pnxIn || !fr || e.source !== fr.contentWindow || e.origin !== location.origin) return;
      if (dang.muc === 'can') danhDau(false);
    });
    function ve(d) {
      D = d; if (O.duyet && D.png) xinB.replaceChildren(PKHan.duyet(D.due, O.duyet)); var A = D.wait.concat(D.xong || [], D.due), g = {}, t = {};
      A.forEach(function (x) { g[x.gv] = 1; t[String(x.last).slice(0, 7)] = 1; });
      chonLoc(gv, 'Mọi giáo viên', Object.keys(g).sort().map(function (n) { return [n, n]; })); chonLoc(th, 'Mọi tháng', Object.keys(t).sort().reverse().map(function (n) { return [n, 'Test tháng ' + +n.slice(5)]; }));
      file.hidden = !D.sheet; if (D.sheet) file.href = D.sheet;
      if (dang && dang.muc !== 'cu') {   /* lớp đang mở vừa đổi mục: xác nhận xong thì mở luôn bản in; Cần in ↔ Đã gửi chỉ đổi nút */
        var nay = null; nhom().forEach(function (n) { n[2].forEach(function (x) { if (ma(x) === dang.ma) nay = [n[0], x]; }); });
        if (!nay || nay[0] === 'chua') ve0();
        else if (nay[0] !== dang.muc) {
          var kho = dang.muc !== 'cho' && fr; dang.muc = nay[0]; dang.x = nay[1];
          if (!kho) { mo(nay[0], nay[1]); noi('Đã xác nhận. Mình in luôn cho phụ huynh nhé!'); }
          else { var b = phai.querySelector('.pnp-t>button:last-child'); b.disabled = false; b.textContent = nay[0] === 'da' ? 'Đưa lại Cần in' : 'Đánh dấu đã in'; b.onclick = function () { danhDau(nay[0] === 'da'); }; }
        } else dang.x = nay[1];
      }
      danh();
    }
    trong('Bấm một lớp trong danh sách để xem phiếu và in.');
    var xem1 = new IntersectionObserver(function (e) { if (e.some(function (x) { return x.isIntersecting; })) { xem1.disconnect(); taiCu(); } }); xem1.observe(root);   /* chỉ tải khi mở trang này */
    return { el: root, ve: ve, chon: function (x) { if (!D) return; nhom().forEach(function (n) { n[2].forEach(function (y) { if (n[0] !== 'chua' && ma(y) === ma(x) && !(dang && dang.ma === ma(y))) mo(n[0], y); }); }); } };
  };
})();
