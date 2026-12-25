/* Thông báo phiếu nhận xét cho Văn phòng / Dashboard: cô bấm "Hoàn thành" trên trang giáo viên → hiện ở đây,
   văn phòng bấm "Xem phiếu", thấy đủ thì xác nhận → Apps Script ghi vào file BÁO CÁO GIÁO VIÊN 2027, cô nhận chuông. Kèm các lớp đã test (giữa khoá, cuối khoá) cô chưa bấm.
   Danh sách nằm trong thanh "PNX cần làm" có Boo (office/pnx-thanh.js). */
(function () {
  var el = function (t, a, k) {
    var e = document.createElement(t);
    for (var x in a || {}) e.setAttribute(x, a[x]);
    (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); });
    return e;
  };
  var css = '.pnx-ok{all:unset;cursor:pointer;background:#00754f;color:#fff;font-weight:800;padding:5px 14px;border-radius:999px}.pnx-ok:focus-visible{outline:3px solid #F5931E;outline-offset:2px}' +
    '.pxd{width:min(1100px,96vw);height:94vh;height:94dvh;max-height:none;padding:0;border:0;border-radius:20px;overflow:hidden;box-shadow:0 10px 40px #0004;color:#22264A;font:600 16px/1.4 Nunito,system-ui,sans-serif}.pxd[open]{display:flex;flex-direction:column}.pxd::backdrop{background:#0006}.pxd iframe{flex:1;min-height:0;width:100%;border:0;display:block}.pxd [hidden]{display:none!important}' +
    '.pxd button{font:800 16px/1.2 Nunito,system-ui,sans-serif;border-radius:99px;padding:11px 20px;cursor:pointer;border:2px solid #33479C;background:#fff;color:#33479C}.pxd button.ok{background:#00754f;border-color:#00754f;color:#fff}.pxd button[disabled]{opacity:.55;cursor:default}.pxd button:focus-visible,.pxd input:focus-visible{outline:3px solid #F5931E;outline-offset:2px}' +
    '.pxd-h{flex:none;display:flex;align-items:center;gap:10px;background:#33479C;color:#fff;padding:9px 16px}.pxd-h h2{flex:1;margin:0;color:#fff;font:800 20px/1.2 "Baloo 2",Nunito,system-ui,sans-serif}.pxd-b{flex:none;display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#FFE88A;padding:9px 16px}.pxd-b img{width:76px;height:68px;object-fit:contain}.pxd-b p{flex:1;min-width:180px;margin:0;font-weight:800;color:#33479C}.pxd-b p small{display:block;color:#C8102E;font-size:14px}' +
    '.pxd-b label{flex-basis:100%;font-weight:800}.pxd-b input{display:block;width:100%;box-sizing:border-box;margin-top:4px;height:44px;border:2px solid #33479C;border-radius:14px;padding:0 14px;font:600 16px Nunito,system-ui,sans-serif;background:#fff;color:#22264A}@media(max-width:640px){.pxd-b img{width:54px;height:48px}.pxd-b button{flex:1 1 130px;padding:10px}}';
  var dm = function (s) { var p = String(s).split(/[-\s]/); return +p[2] + '/' + +p[1]; };
  function post(EP, o) { return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }).then(function (r) { return r.json(); }); }
  /* nhãn nhỏ trên thẻ lớp đã kết khoá (Văn phòng / Dashboard): hạn phiếu, GV đã xong + nút Xác nhận, hoặc đã xác nhận */
  var D = null, tags = [], O = null, TB = null, IMG = new URL('../theme/boo/', document.currentScript.src).href;
  function con(han) { var p = han.split('-'), now = new Date(); now.setHours(0, 0, 0, 0); return Math.round((new Date(+p[0], p[1] - 1, +p[2]) - now) / 864e5); }
  function fill(t) {
    var c = t.c; t.el.textContent = ''; if (!D) return;
    var w = D.wait.filter(function (x) { return x.lop === c.lop; })[0], d = D.due.filter(function (x) { return x.lop === c.lop; })[0];
    var st = function (col, txt) { t.el.style.color = col; t.el.append(txt); };
    if (w) {
      st('#00a884', '✅ ' + (c.gv || 'GV') + ' xong ' + dm(w.done) + (w.ok === 'Đúng hạn' ? '' : ' (trễ)') + ' ');
      var b = el('button', { class: 'pnx-ok', type: 'button', style: 'font-size:12px;padding:2px 10px' }, ['Xem phiếu']); b.onclick = function () { xem(w); };
      t.el.append(b);
    } else if (d) {
      var left = con(d.han);
      st(left < 0 ? '#d63031' : '#A65F00', '📝 Phiếu NX hạn ' + dm(d.han) + ' · ' + (left < 0 ? 'trễ ' + -left + ' ngày' : left === 0 ? 'hôm nay' : 'còn ' + left + ' ngày'));
    } else st('#00a884', '✅ Phiếu NX đã xác nhận');
  }
  window.PKPnxTag = function (c) {
    var t = { c: c, el: el('div', { style: 'flex-basis:100%;font-size:12px;font-weight:800;margin-top:4px;display:flex;flex-wrap:wrap;gap:6px;align-items:center' }) };
    tags.push(t); fill(t); return t.el;
  };
  function goi(o) { return post(O.EP, Object.assign({ gv: O.u, pw: O.p }, o)).then(function (r) { if (!r.ok) throw new Error(/missing name/.test(r.error) ? 'Phần này chưa được bật.' : r.error || ''); return r; }); }
  function loi(e) { return e instanceof TypeError || !e.message ? 'Chưa kết nối được. Bấm lại giúp Boo nhé.' : e.message; }
  function lopCua(x) { return (O.classes || []).filter(function (c) { return c.lop === x.lop; })[0] || { lop: x.lop, gv: x.gv }; }

  /* xem phiếu của lớp rồi xác nhận, hoặc báo cô bổ sung. Trang phiếu (giaovien/pnx/app.js, kt=1) báo về bé nào còn thiếu mục nào */
  function xem(x) {
    var u = new URL(O.url(lopCua(x))); u.searchParams.set('gv', x.gv); u.searchParams.set('kt', '1');
    var fr = el('iframe', { src: u.href, title: 'Phiếu nhận xét ' + x.lop }), pic = el('img', { src: IMG + 'pairs.png', alt: '' }), chu = el('p', { role: 'status' }, ['Boo đang mở phiếu…']), er = el('small');
    var o = el('input', { type: 'text', maxlength: '280', placeholder: 'Ví dụ: Bé Na (Thái độ)' }), dien = el('label', { hidden: '' }, ['Cần cô bổ sung gì', o]);
    var ok = el('button', { type: 'button', class: 'ok' }, ['Đủ rồi, xác nhận']), no = el('button', { type: 'button' }, ['Báo cô sửa phiếu']), dong = el('button', { type: 'button' }, ['Đóng']);
    var d = el('dialog', { class: 'pxd', 'aria-label': 'Phiếu nhận xét ' + x.lop }, [el('div', { class: 'pxd-h' }, [el('h2', {}, [x.lop + ' · ' + x.gv]), dong]), fr, el('div', { class: 'pxd-b' }, [pic, chu, dien, no, ok])]);
    function gui(o1) { ok.disabled = no.disabled = true; er.textContent = ''; goi(Object.assign({ lop: x.lop, teacher: x.gv, last: x.last }, o1)).then(function () { d.close(); return tai(); }).catch(function (e) { ok.disabled = no.disabled = false; er.textContent = loi(e); chu.append(er); }); }
    ok.onclick = function () { gui({ type: 'pnx_confirm' }); };
    no.onclick = function () { if (dien.hidden) { dien.hidden = false; no.textContent = 'Gửi cho cô'; o.focus(); return; } if (!o.value.trim()) { er.textContent = 'Ghi phần cần bổ sung trước nhé.'; chu.append(er); o.focus(); return; } gui({ type: 'pnx_thieu', nd: o.value.trim() }); };
    function nhan(e) {
      var k = e.data && e.data.pnxKt; if (!k || e.source !== fr.contentWindow || e.origin !== location.origin) return;
      var t = k.thieu, ten = t.map(function (s) { return s.ten; });
      var L = k.loi || [];   /* lỗi Boo soi được: chính tả, nhầm tên, chép lại */
      if (dien.hidden) o.value = t.map(function (s) { return s.ten + ' (' + s.muc.join(', ') + ')'; }).concat(L.map(function (l) { return l.ten + ', ' + l.muc + ': ' + l.chu; })).reduce(function (a, s) { var b = a ? a + '; ' + s : s; return b.length > 280 ? a || s.slice(0, 280) : b; }, '');
      pic.src = IMG + (k.co && !t.length && !L.length ? 'tick' : 'pairs') + '.png';
      chu.textContent = !k.co ? 'Boo chưa thấy phiếu nào được lưu cho lớp này. Mình hỏi lại cô nhé!' : (t.length ? 'Phiếu của ' + (ten.length > 4 ? ten.slice(0, 4).join(', ') + ' và ' + (ten.length - 4) + ' bé nữa' : ten.join(', ')) + ' còn thiếu' + (L.length ? ', thêm ' + L.length + ' chỗ cần sửa' : '') + ', mình báo cô bổ sung nhé!' : L.length ? 'Phiếu đủ mục, có ' + L.length + ' chỗ cần xem lại. Mình bấm Sửa ngay ở trên, hoặc báo cô nhé!' : 'Đủ ' + k.n + '/' + k.n + ' bé rồi. Mình xem lại rồi xác nhận nhé!') + ' (tháng ' + +k.thang.slice(5) + ')';
    }
    window.addEventListener('message', nhan); dong.onclick = function () { d.close(); }; d.addEventListener('close', function () { window.removeEventListener('message', nhan); d.remove(); });
    document.body.append(d); d.showModal();
  }
  /* mục "📝 Phiếu nhận xét" trên thanh menu: bấm là mở danh sách ngay tại chỗ, số đỏ = phiếu cô đã nộp đang chờ xem.
     Dashboard tự vẽ nút (tong/dash.js) rồi gán PKPnx.nut; Văn phòng thêm nút bằng PKPnx.nav() */
  function menu() {
    var b = PKPnx.nut; if (!b || !D) return; [].forEach.call(b.querySelectorAll('.pk-bub'), function (x) { x.remove(); });
    var n = D.wait.length, t = n + ' lớp đã nộp phiếu nhận xét, chờ xem'; if (!n || !window.PKCenter) return;
    var x = PKCenter.bubble(n); x.title = t; x.setAttribute('aria-label', t); b.append(x);
  }
  /* phiếu cô vừa nộp: bong bóng cạnh Boo, mỗi phiếu báo một lần trên máy này */
  function baoMoi(W) {
    var K = 'pnx-thay', cu = []; try { cu = JSON.parse(localStorage.getItem(K) || '[]'); } catch (e) {}
    var ma = function (x) { return x.lop + '|' + x.last + '|' + x.luc; };
    TB.baoNop(W.filter(function (x) { return cu.indexOf(ma(x)) < 0; }), function () { try { localStorage.setItem(K, JSON.stringify(W.map(ma))); } catch (e) {} });
  }
  function tai() {
    return post(O.EP, { type: 'pnx_list', gv: O.u, pw: O.p }).then(function (j) {
      if (!j.ok) return; D = j; tags = tags.filter(function (t) { return t.el.isConnected; }); tags.forEach(fill); menu();
      var W = j.wait.map(function (x) { return { lop: x.lop, gv: x.gv, done: dm(x.done), luc: x.done, last: x.last }; });
      if (TB) TB.ve({ due: j.due.map(function (x) { return { lop: x.lop, gv: x.gv, left: con(x.han), last: x.last, test: x.test !== false, nhac: x.nhac, thieu: x.thieu }; }), wait: W, sheet: j.sheet });
      if (TB) baoMoi(W);
    }).catch(function () {});
  }
  /* gọi sau khi đăng nhập. o.url(lớp) = link trang phiếu nhận xét của lớp, o.classes = danh sách lớp */
  window.PKPnx = function (EP, u, p) {
    var moi = !O; O = Object.assign({ EP: EP, u: u, p: p }, PKPnx.o);
    if (!moi) { tai(); return; }
    var st = el('style', { id: 'pnx-css' }); st.textContent = css; document.head.append(st);
    if (window.parent === window) {   /* trang Văn phòng mở trong Dashboard: Dashboard đã có thanh */
      TB = PKThanh({ vai: 'vp', xem: xem, nhac: function (x) { TB.loi(''); goi({ type: 'pnx_nhac', lop: x.lop, teacher: x.gv, last: x.last }).then(tai).catch(function (e) { TB.loi(loi(e)); }); } });
      TB.an();
      setInterval(function () { if (!document.hidden) tai(); }, 3e5);
    }
    tai();
  };
  PKPnx.mo = function () { if (TB) TB.mo(); };
  PKPnx.nav = function () {
    var home = document.querySelector('header nav a.on'); if (!home || !TB) return;
    var a = PKPnx.nut = el('a', { href: '#phieu-nhan-xet' }, ['📝 Phiếu nhận xét']); home.after(a);
    /* nghe ở document trước các nút menu khác, để mục đang mở vẫn đứng yên phía sau danh sách */
    document.addEventListener('click', function (e) { if (a.contains(e.target)) { e.preventDefault(); e.stopPropagation(); TB.mo(); } }, true); menu();
  };
})();
