/* 📝 TRANG PHIẾU NHẬN XÉT của Văn phòng và Dashboard: danh sách lớp bên trái, phiếu và nút in bên phải.
   office/pnx.js gọi PKTrang(O) rồi đưa số liệu pnx_list vào ve(D).
   Mỗi lớp đi qua: Cô chưa nộp → Chờ mình xem → Cần in → Đã in. Danh sách lấy từ file báo cáo nên lớp đã kết khoá vẫn còn đủ.
   Phiếu để in là trang giaovien/phieu.html?kt=1&in=1 (giaovien/pnx/app.js); in xong cả lớp trang đó báo về, lớp tự qua mục Đã in.
   O: { khung(x, sau) → { el, tat } khung xem và xác nhận phiếu, link(x, in) địa chỉ trang phiếu, goi(gói) gửi máy chủ, tai() tải lại, loi(e) câu báo lỗi } */
(function () {
  var IMG = new URL('../theme/boo/', document.currentScript.src).href;
  var CSS = 'html:has([data-pnp]:not([hidden])) :is(.pxn,.pxg,.pxt){display:none!important}.pnp,.pnp *{box-sizing:border-box}.pnp [hidden]{display:none!important}.pnp{padding:6px 0 10px;font:600 16px/1.4 Nunito,system-ui,sans-serif;color:#22264A}' +
    '.pnp button,.pnp select,.pnp .nut{font:800 15px/1.2 Nunito,system-ui,sans-serif;border:2px solid #33479C;border-radius:99px;background:#fff;color:#33479C;padding:9px 16px;min-height:42px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}.pnp select{border-color:#CDD4EC;width:auto}.pnp :is(button,select,a):focus-visible{outline:3px solid #F5931E;outline-offset:2px}.pnp button[disabled]{opacity:.6;cursor:default}' +
    '.pnp-h{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;margin-bottom:14px}.pnp-h h2{flex:1 1 240px;margin:0;font:800 30px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C}' +
    '.pnp-m{display:grid;grid-template-columns:minmax(300px,370px) minmax(0,1fr);gap:16px;align-items:start}.pnp-l,.pnp-r{background:#fff;border:2px solid #F2E3A6;border-radius:20px}.pnp-l{padding:4px 8px 10px;max-height:max(560px,calc(100vh - 180px));overflow:auto}' +
    '.pnp-l h3{display:flex;justify-content:space-between;margin:0;padding:12px 8px 5px;font:800 18px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C}.pnp-l h3 button{all:unset;box-sizing:border-box;flex:1;display:flex;justify-content:space-between;cursor:pointer;font:inherit;color:inherit}' +
    '.pnp-l ul{list-style:none;margin:0;padding:0}.pnp-l li{display:flex;align-items:center;gap:8px;border-radius:14px}.pnp-l li.on{background:#FFD84D}.pnp-l li>:first-child{all:unset;box-sizing:border-box;flex:1;min-width:0;padding:8px 10px;border-radius:14px;font-weight:800;line-height:1.35;overflow-wrap:anywhere}.pnp-l li>button:first-child{cursor:pointer;display:flex;align-items:center;gap:8px}.pnp-l li>button:first-child:hover{background:#FFF6D2}.pnp-l li.on>button:first-child:hover{background:none}.pnp-l li>button:first-child:focus-visible{outline:3px solid #F5931E;outline-offset:-2px}' +
    '.pnp-l li span{flex:1;min-width:0}.pnp-l small{display:block;font-size:14px;font-weight:600;color:#555A7C}.pnp-l small b{color:#B3261E}.pnp-l li.on small{color:#3F3A1A}.pnp-l i{flex:none;font-style:normal;font-size:14px;background:#33479C;color:#fff;border-radius:99px;padding:6px 14px}.pnp-l .cho i{background:#FFD204;color:#22264A}.pnp-l .da i{background:#fff;color:#33479C;box-shadow:inset 0 0 0 2px #33479C}.pnp-l li.on i{display:none}.pnp-l li>button+button{flex:none;font-size:14px;padding:6px 13px;min-height:36px;margin-right:10px}' +
    '.pnp-r{overflow:hidden;display:flex;flex-direction:column;height:max(560px,calc(100vh - 180px))}.pnp-t{flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 16px;border-bottom:2px solid #F2E3A6}.pnp-t>div{flex:1 1 220px;min-width:0}.pnp-t h3{margin:0;font:800 20px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C}.pnp-t small{display:block;font-size:14px;color:#555A7C}' +
    '.pnp-r iframe{flex:1;min-height:0;width:100%;border:0;display:block}.pnp-r>.pxd-k{flex:1;min-height:0;display:flex;flex-direction:column}.pnp-0{margin:auto;padding:24px;text-align:center;font:800 19px/1.35 "Baloo 2",Nunito,sans-serif;color:#33479C}.pnp-0 img{display:block;width:150px;height:140px;object-fit:contain;margin:0 auto 8px}.pnp-b{margin:0;padding:9px 16px;font-weight:800;background:#E3F5EA;color:#12512F}.pnp-b.e{background:#FFE3DD;color:#9B1C10}.pnp-v{display:none!important}' +
    '@media(max-width:900px){.pnp-h h2{font-size:25px;flex-basis:100%}.pnp-m{grid-template-columns:minmax(0,1fr)}.pnp-l{max-height:none}.pnp-m:not(.xem) .pnp-r,.pnp-m.xem .pnp-l,.pnp:has(.pnp-m.xem)>.pnp-h{display:none}.pnp-t>div{order:-1;flex-basis:100%}.pnp-v{display:inline-flex!important}.pnp-r{height:calc(100vh - 120px);height:calc(100dvh - 120px)}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); }); return e; }
  function dm(s) { var p = String(s).split(/[-\s]/); return +p[2] + '/' + +p[1]; }
  function ma(x) { return x.lop + '|' + x.gv + '|' + x.last; }
  window.PKTrang = function (O) {
    if (!document.getElementById('pnp-css')) { var st = el('style', { id: 'pnp-css' }); st.textContent = CSS; document.head.append(st); }
    var D = null, dang = null, kh = null, moDa = false, fr = null;   /* dang: lớp đang mở { ma, muc }, kh: khung xác nhận, fr: khung in */
    var gv = el('select', { 'aria-label': 'Giáo viên', onchange: danh }), th = el('select', { 'aria-label': 'Tháng test', onchange: danh }), file = el('a', { class: 'nut', target: '_blank', rel: 'noopener', hidden: '' }, ['File báo cáo']);
    var trai = el('div', { class: 'pnp-l' }, ['Đang tải danh sách…']), phai = el('div', { class: 'pnp-r' }), bao = el('p', { class: 'pnp-b', role: 'status', hidden: '' }), m = el('div', { class: 'pnp-m' }, [trai, phai]);
    var root = el('div', { class: 'pnp' }, [el('div', { class: 'pnp-h' }, [el('h2', {}, ['Phiếu nhận xét']), gv, th, file]), m]);
    function noi(t, xau) { bao.hidden = !t; bao.textContent = t || ''; bao.classList.toggle('e', !!xau); }
    function trong(t) { phai.replaceChildren(el('div', { class: 'pnp-0' }, [el('img', { src: IMG + 'report.png', alt: '' }), t])); }
    function nhom() {
      var X = D.xong || [], moi = function (k) { return function (a, b) { return a[k] < b[k] ? 1 : -1; }; };
      return [['cho', 'Chờ mình xem', D.wait], ['can', 'Cần in', X.filter(function (x) { return !x.daIn; }).sort(moi('xn'))], ['chua', 'Cô chưa nộp', D.due.slice().sort(function (a, b) { return a.han < b.han ? -1 : 1; })], ['da', 'Đã in', X.filter(function (x) { return x.daIn; }).sort(moi('daIn'))]];
    }
    function loc(x) { return (!gv.value || x.gv === gv.value) && (!th.value || String(x.last).slice(0, 7) === th.value); }
    function chonLoc(s, dau, L) {   /* giữ lựa chọn đang có khi danh sách tải lại */
      var v = s.value; s.replaceChildren.apply(s, [el('option', { value: '' }, [dau])].concat(L.map(function (y) { return el('option', { value: y[0] }, [y[1]]); }))); s.value = v; if (s.selectedIndex < 0) s.value = '';
    }
    function phu(k, x) {
      var n = x.gv + ' · ';
      if (k === 'cho') return [n + 'nộp ' + dm(x.done)]; if (k === 'can') return [n + 'xác nhận ' + dm(x.xn)]; if (k === 'da') return [n + 'in ' + dm(x.daIn)];
      return [n, x.con < 0 ? el('b', {}, ['trễ ' + -x.con + ' ngày']) : x.con ? 'còn ' + x.con + ' ngày' : 'hạn hôm nay', x.thieu ? el('br') : null, x.thieu ? 'Cần bổ sung: ' + x.thieu : null];
    }
    function dong(k, x) {
      var chu = el('span', {}, [x.lop, el('small', {}, phu(k, x))]), on = dang && dang.ma === ma(x);
      if (k === 'chua') {
        var b = el('button', { type: 'button', disabled: x.nhac ? '' : null, onclick: function () { b.disabled = true; O.goi({ type: 'pnx_nhac', lop: x.lop, teacher: x.gv, last: x.last }).then(O.tai).catch(function (e) { b.disabled = false; b.textContent = 'Thử lại'; b.title = O.loi(e); }); } }, [x.nhac ? 'Đã nhắc ✓' : 'Nhắc cô']);
        return el('li', {}, [chu, b]);
      }
      return el('li', { class: on ? 'on' : null }, [el('button', { type: 'button', 'aria-current': on ? 'true' : null, onclick: function () { mo(k, x); } }, [chu, el('i', {}, [k === 'cho' ? 'Xem' : k === 'can' ? 'In' : 'In lại'])])]);
    }
    function danh() {
      if (!D) return; var y = trai.scrollTop, G = nhom(), co = 0;
      trai.replaceChildren.apply(trai, G.map(function (g) {
        var L = g[2].filter(loc), da = g[0] === 'da', an = da && !moDa; co += L.length; if (!L.length) return null;
        var dau = da ? el('button', { type: 'button', 'aria-expanded': String(moDa), onclick: function () { moDa = !moDa; danh(); trai.querySelector('.da h3 button').focus(); } }, [g[1], el('span', {}, [L.length + (moDa ? ' ▴' : ' ▾')])]) : null;
        return el('section', { class: g[0] }, [el('h3', {}, dau ? [dau] : [g[1], el('span', {}, [L.length])]), an ? null : el('ul', {}, L.map(function (x) { return dong(g[0], x); }))]);
      }).filter(Boolean)); trai.scrollTop = y;
      if (!co) trai.append(el('p', { style: 'padding:10px;margin:0' }, [gv.value || th.value ? 'Không có lớp nào khớp. Bạn chọn lại giáo viên hoặc tháng nhé.' : 'Xong hết phiếu rồi, chưa có lớp nào cần làm.']));
    }
    function dongPhai() { if (kh) kh.tat(); kh = fr = null; }
    function dau(x, phuDe, nut) { return el('div', { class: 'pnp-t' }, [el('button', { type: 'button', class: 'pnp-v', onclick: ve0 }, ['‹ Danh sách']), el('div', {}, [el('h3', {}, [x.lop]), el('small', {}, [phuDe])]), nut]); }
    function ve0() { dongPhai(); dang = null; m.classList.remove('xem'); danh(); trong('Bấm một lớp trong danh sách để xem phiếu và in.'); }
    function mo(k, x) {
      dongPhai(); noi(''); dang = { ma: ma(x), muc: k, x: x }; m.classList.add('xem');
      var p = x.gv + ' · test ' + dm(x.last);
      if (k === 'cho') { kh = O.khung(x, function () { return O.tai(); }); phai.replaceChildren(dau(x, p + ' · nộp ' + dm(x.done)), bao, kh.el); }
      else {
        var b = el('button', { type: 'button', onclick: function () { danhDau(k === 'da'); } }, [k === 'da' ? 'Đưa lại Cần in' : 'Đánh dấu đã in']);
        fr = el('iframe', { src: O.link(x, true), title: 'Phiếu nhận xét ' + x.lop });
        phai.replaceChildren(dau(x, p + ' · ' + (k === 'da' ? 'in ' + dm(x.daIn) : 'xác nhận ' + dm(x.xn)), b), bao, fr);
      }
      danh();
    }
    /* đổi mục Cần in / Đã in, giữ nguyên phiếu đang mở để in tiếp được */
    function danhDau(bo) {
      var x = dang.x, b = phai.querySelector('.pnp-t>button:last-child'), M = dang.ma; b.disabled = true;
      return O.goi({ type: 'pnx_in', lop: x.lop, teacher: x.gv, last: x.last, bo: bo ? 1 : 0 }).then(function () { return O.tai(); }).then(function () {
        if (dang && dang.ma === M) noi(bo ? 'Đã đưa ' + x.lop + ' về mục Cần in.' : x.lop + ' đã qua mục Đã in. Nếu chưa in được, bấm Đưa lại Cần in.');
      }).catch(function (e) { b.disabled = false; if (dang && dang.ma === M) noi(O.loi(e), true); });
    }
    window.addEventListener('message', function (e) {
      if (!e.data || !e.data.pnxIn || !fr || e.source !== fr.contentWindow || e.origin !== location.origin) return;
      if (dang.muc === 'can') danhDau(false);
    });
    function ve(d) {
      D = d; var A = D.wait.concat(D.xong || [], D.due), g = {}, t = {};
      A.forEach(function (x) { g[x.gv] = 1; t[String(x.last).slice(0, 7)] = 1; });
      chonLoc(gv, 'Mọi giáo viên', Object.keys(g).sort().map(function (n) { return [n, n]; })); chonLoc(th, 'Mọi tháng', Object.keys(t).sort().reverse().map(function (n) { return [n, 'Test tháng ' + +n.slice(5)]; }));
      file.hidden = !D.sheet; if (D.sheet) file.href = D.sheet;
      if (dang) {   /* lớp đang mở vừa đổi mục: xác nhận xong thì mở luôn bản in; Cần in ↔ Đã in chỉ đổi nút */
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
    return { el: root, ve: ve, chon: function (x) { if (!D) return; nhom().forEach(function (n) { n[2].forEach(function (y) { if (n[0] !== 'chua' && ma(y) === ma(x) && !(dang && dang.ma === ma(y))) mo(n[0], y); }); }); } };
  };
})();
