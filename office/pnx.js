/* Thông báo phiếu nhận xét cho Văn phòng / Dashboard: cô bấm "Hoàn thành" trên trang giáo viên → hiện ở đây,
   văn phòng bấm "Xem phiếu", thấy đủ thì xác nhận → Apps Script ghi vào file BÁO CÁO GIÁO VIÊN 2027, cô nhận chuông. Kèm các lớp đã test (giữa khoá, cuối khoá) cô chưa bấm.
   Danh sách nằm trong thanh "PNX cần làm" có Boo (office/pnx-thanh.js) và trang Phiếu nhận xét mở từ thanh menu (office/pnx-trang.js). */
(function () {
  var el = function (t, a, k) {
    var e = document.createElement(t);
    for (var x in a || {}) e.setAttribute(x, a[x]);
    (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); });
    return e;
  };
  var css = '.pnx-ok{all:unset;cursor:pointer;background:#00754f;color:#fff;font-weight:800;padding:5px 14px;border-radius:999px}.pnx-ok:focus-visible{outline:3px solid #F5931E;outline-offset:2px}' +
    '.pxd{width:min(1100px,96vw);height:94vh;height:94dvh;max-height:none;padding:0;border:0;border-radius:20px;overflow:hidden;box-shadow:0 10px 40px #0004;color:#22264A;font:600 16px/1.4 Nunito,system-ui,sans-serif}.pxd[open]{display:flex;flex-direction:column}.pxd::backdrop{background:#0006}.pxd iframe{flex:1;min-height:0;width:100%;border:0;display:block}:is(.pxd,.pxd-k) [hidden]{display:none!important}.pxd-k{flex:1;min-height:0;display:flex;flex-direction:column}' +
    ':is(.pxd,.pxd-k) button{font:800 16px/1.2 Nunito,system-ui,sans-serif;border-radius:99px;padding:11px 20px;cursor:pointer;border:2px solid #33479C;background:#fff;color:#33479C}:is(.pxd,.pxd-k) button.ok{background:#00754f;border-color:#00754f;color:#fff}:is(.pxd,.pxd-k) button[disabled]{opacity:.55;cursor:default}:is(.pxd,.pxd-k) :is(button,input):focus-visible{outline:3px solid #F5931E;outline-offset:2px}' +
    '.pxd-h{flex:none;display:flex;align-items:center;gap:10px;background:#33479C;color:#fff;padding:9px 16px}.pxd-h h2{flex:1;margin:0;color:#fff;font:800 20px/1.2 "Baloo 2",Nunito,system-ui,sans-serif}.pxd-b{flex:none;display:flex;align-items:center;gap:10px;flex-wrap:wrap;background:#FFE88A;padding:9px 16px}.pxd-b img{width:76px;height:68px;object-fit:contain}.pxd-b p{flex:1;min-width:180px;margin:0;font-weight:800;color:#33479C}.pxd-b p small{display:block;color:#C8102E;font-size:14px}' +
    '.pxd-b label{flex-basis:100%;font-weight:800}.pxd-b input{display:block;width:100%;box-sizing:border-box;margin-top:4px;height:44px;border:2px solid #33479C;border-radius:14px;padding:0 14px;font:600 16px Nunito,system-ui,sans-serif;background:#fff;color:#22264A}@media(max-width:640px){.pxd-b img{width:54px;height:48px}.pxd-b button{flex:1 1 130px;padding:10px}}';
  var dm = function (s) { var p = String(s).split(/[-\s]/); return +p[2] + '/' + +p[1]; };
  function post(EP, o) { return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }).then(function (r) { return r.json(); }); }
  /* nhãn nhỏ trên thẻ lớp đã kết khoá (Văn phòng / Dashboard): hạn phiếu, GV đã xong + nút Xác nhận, hoặc đã xác nhận */
  var D = null, tags = [], O = null, TB = null, TR = null, IMG = new URL('../theme/boo/', document.currentScript.src).href;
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
    } else {
      var i = TR && (D.xong || []).filter(function (x) { return x.lop === c.lop && !x.daIn; })[0];
      st('#00a884', '✅ Phiếu NX đã xác nhận ');
      if (i) { var bi = el('button', { class: 'pnx-ok', type: 'button', style: 'font-size:12px;padding:2px 10px' }, ['In phiếu']); bi.onclick = function () { PKPnx.mo(i); }; t.el.append(bi); }
    }
  }
  window.PKPnxTag = function (c) {
    var t = { c: c, el: el('div', { style: 'flex-basis:100%;font-size:12px;font-weight:800;margin-top:4px;display:flex;flex-wrap:wrap;gap:6px;align-items:center' }) };
    tags.push(t); fill(t); return t.el;
  };
  function goi(o) { return post(O.EP, Object.assign({ gv: O.u, pw: O.p }, o)).then(function (r) { if (!r.ok) throw new Error(/missing name/.test(r.error) ? 'Phần này chưa được bật.' : r.error || ''); return r; }); }
  function loi(e) { return e instanceof TypeError || !e.message ? 'Chưa kết nối được. Bấm lại giúp Boo nhé.' : e.message; }
  function lopCua(x) { return (O.classes || []).filter(function (c) { return c.lop === x.lop; })[0] || { lop: x.lop, gv: x.gv }; }

  /* xem phiếu của lớp rồi xác nhận, hoặc báo cô bổ sung. Trang phiếu (giaovien/pnx/app.js, kt=1) báo về bé nào còn thiếu mục nào */
  function link(x, in1) {   /* in1: bản để in, mở đúng tháng cô nộp phiếu */
    var u = new URL(O.url(lopCua(x))); u.searchParams.set('gv', x.gv); u.searchParams.set('kt', '1'); if (x.last) u.searchParams.set('test', String(x.last).slice(0, 10));   /* ngày test: để lấy đúng bài của kỳ đó */
    if (in1) { u.searchParams.set('in', '1'); u.searchParams.set('thang', String(x.done).slice(0, 7)); } return u.href;
  }
  /* phiếu tháng cũ trên Drive (x.fid, x.tab), xem và in được, không sửa */
  function linkCu(x) {
    var u = new URL(O.url({ lop: x.lop, gv: x.gv })); u.searchParams.set('gv', x.gv);
    [['kt', '1'], ['in', '1'], ['fid', x.fid], ['tab', x.tab], ['thang', x.thang]].forEach(function (a) { u.searchParams.set(a[0], a[1]); }); return u.href;
  }
  function khung(x, sau) {
    var fr = el('iframe', { src: link(x), title: 'Phiếu nhận xét ' + x.lop }), pic = el('img', { src: IMG + 'pairs.png', alt: '' }), chu = el('p', { role: 'status' }, ['Boo đang mở phiếu…']), er = el('small');
    var o = el('input', { type: 'text', maxlength: '280', placeholder: 'Ví dụ: Bé Na (Thái độ)' }), dien = el('label', { hidden: '' }, ['Cần cô bổ sung gì', o]);
    var ok = el('button', { type: 'button', class: 'ok', disabled: '' }, ['Đủ rồi, xác nhận']), no = el('button', { type: 'button' }, ['Báo cô sửa phiếu']);
    var d = el('div', { class: 'pxd-k' }, [fr, el('div', { class: 'pxd-b' }, [pic, chu].concat(window.PKVP && PKVP.ta() ? [] : [dien, no, ok]))]);
    function gui(o1) { ok.disabled = no.disabled = true; er.textContent = ''; goi(Object.assign({ lop: x.lop, teacher: x.gv, last: x.last }, o1)).then(sau).catch(function (e) { ok.disabled = no.disabled = false; er.textContent = loi(e); chu.append(er); }); }
    ok.onclick = function () { gui({ type: 'pnx_confirm' }); };
    no.onclick = function () { if (dien.hidden) { dien.hidden = false; no.textContent = 'Gửi cho cô'; o.focus(); return; } if (!o.value.trim()) { er.textContent = 'Ghi phần cần bổ sung trước nhé.'; chu.append(er); o.focus(); return; } gui({ type: 'pnx_thieu', nd: o.value.trim() }); };
    function nhan(e) {
      var k = e.data && e.data.pnxKt; if (!k || e.source !== fr.contentWindow || e.origin !== location.origin) return;
      var t = k.thieu, ten = t.map(function (s) { return s.ten; });
      var L = k.loi || [];   /* lỗi Boo soi được: chính tả, nhầm tên, chép lại */
      if (dien.hidden) o.value = t.map(function (s) { return s.ten + ' (' + s.muc.join(', ') + ')'; }).concat(L.map(function (l) { return l.ten + ', ' + l.muc + ': ' + l.chu; })).reduce(function (a, s) { var b = a ? a + '; ' + s : s; return b.length > 280 ? a || s.slice(0, 280) : b; }, '');
      ok.disabled = !k.co;   /* chưa có phiếu nào thì không xác nhận được */
      pic.src = IMG + (k.co && !t.length && !L.length ? 'tick' : 'pairs') + '.png';
      chu.textContent = !k.co ? 'Boo chưa thấy phiếu nào được lưu cho lớp này. Mình hỏi lại cô nhé!' : (t.length ? 'Phiếu của ' + (ten.length > 4 ? ten.slice(0, 4).join(', ') + ' và ' + (ten.length - 4) + ' bé nữa' : ten.join(', ')) + ' còn thiếu' + (L.length ? ', thêm ' + L.length + ' chỗ cần sửa' : '') + ', mình báo cô bổ sung nhé!' : L.length ? 'Phiếu đủ mục, có ' + L.length + ' chỗ cần xem lại. Mình bấm Sửa ngay ở trên, hoặc báo cô nhé!' : 'Đủ ' + k.n + '/' + k.n + ' bé rồi. Mình xem lại rồi xác nhận nhé!') + ' (tháng ' + +k.thang.slice(5) + ')' + (k.tab ? '. File chưa có tab tháng này, Boo đang mở tab ' + k.tab + ', mình xem đúng phiếu mới chưa nhé!' : '');
    }
    window.addEventListener('message', nhan);
    return { el: d, tat: function () { window.removeEventListener('message', nhan); } };
  }
  /* có trang Phiếu nhận xét thì mở lớp ở đó; trang Văn phòng mở trong Dashboard không có thì hiện khung nổi */
  function xem(x) {
    if (TR) { PKPnx.mo(x); return; }
    var dong = el('button', { type: 'button' }, ['Đóng']), k = khung(x, function () { d.close(); return tai(); });
    var d = el('dialog', { class: 'pxd', 'aria-label': 'Phiếu nhận xét ' + x.lop }, [el('div', { class: 'pxd-h' }, [el('h2', {}, [x.lop + ' · ' + x.gv]), dong]), k.el]);
    dong.onclick = function () { d.close(); }; d.addEventListener('close', function () { k.tat(); d.remove(); });
    document.body.append(d); d.showModal();
  }
  /* mục "📝 Phiếu nhận xét" trên thanh menu mở trang danh sách (PKPnx.trang), số đỏ = phiếu chờ xem + phiếu cần in.
     Dashboard tự vẽ nút và khung trang (tong/dash.js) rồi gán PKPnx.nut, PKPnx.hien; Văn phòng làm bằng PKPnx.nav() */
  function dem() {
    var b = PKPnx.nut; if (!b || !D) return; [].forEach.call(b.querySelectorAll('.pk-bub'), function (x) { x.remove(); });
    var c = (D.xong || []).filter(function (x) { return !x.daIn; }).length, xg = dsXin().length, n = D.wait.length + c + xg, t = D.wait.length + ' lớp chờ xem phiếu, ' + c + ' lớp cần in' + (xg ? ', ' + xg + ' lớp xin gia hạn' : ''); if (!n || !window.PKCenter) return;
    var x = PKCenter.bubble(n); x.title = t; x.setAttribute('aria-label', t); b.append(x);
  }
  /* gia hạn hoặc chưa đồng ý; lỗi thì trả câu báo */
  function duyet(x, b) { return goi(Object.assign({ type: 'pnx_duyet', lop: x.lop, teacher: x.gv, last: x.last }, b)).then(tai, function (e) { if (/vừa sửa/.test(e.message)) tai(); throw loi(e); }); }
  function ql() { return window.PKVP ? PKVP.tong(O.u) : O.u === 'Tổng'; }
  function dsXin() { return D && D.png && ql() ? D.due.filter(function (x) { return PKHan.tt(x) === 'cho'; }) : []; }
  /* phiếu cô vừa nộp: bong bóng cạnh Boo, mỗi phiếu báo một lần trên máy này */
  function baoMoi(W) {
    var K = 'pnx-thay', cu = []; try { cu = JSON.parse(localStorage.getItem(K) || '[]'); } catch (e) {}
    var ma = function (x) { return x.lop + '|' + x.last + '|' + x.luc; };
    var KX = 'pnx-thay-xin', cx = []; try { cx = JSON.parse(localStorage.getItem(KX) || '[]'); } catch (e) {}
    var X = dsXin(), mx = function (x) { return x.lop + '|' + x.xin.luc; }, XM = X.filter(function (x) { return cx.indexOf(mx(x)) < 0; });
    if (XM.length) { TB.baoXin(XM, function () { PKPnx.mo(); }, function () { try { localStorage.setItem(KX, JSON.stringify(X.map(mx))); } catch (e) {} baoMoi(W); }); return; }
    TB.baoNop(W.filter(function (x) { return cu.indexOf(ma(x)) < 0; }), function () { try { localStorage.setItem(K, JSON.stringify(W.map(ma))); } catch (e) {} });
  }
  function tai() {
    return post(O.EP, { type: 'pnx_list', gv: O.u, pw: O.p }).then(function (j) {
      if (!j.ok) return; D = j; j.due.forEach(function (x) { x.sua = x.thieu || !j.png ? 1 : 0; }); PKHan.dat(j.due, true); tags = tags.filter(function (t) { return t.el.isConnected; }); tags.forEach(fill); dem();
      var W = j.wait.map(function (x) { return { lop: x.lop, gv: x.gv, done: dm(x.done), luc: x.done, last: x.last }; });
      if (TB) TB.ve({ due: j.due.map(function (x) { return { lop: x.lop, gv: x.gv, left: con(x.han), last: x.last, test: x.test !== false, nhac: x.nhac, thieu: x.thieu, ghi: j.png ? PKHan.chu(x) || null : null }; }), wait: W, sheet: j.sheet });
      if (TB) baoMoi(W);
      j.due.forEach(function (x) { x.con = con(x.han); }); if (TR) TR.ve(j);
    }).catch(function () {});
  }
  /* gọi sau khi đăng nhập. o.url(lớp) = link trang phiếu nhận xét của lớp, o.classes = danh sách lớp */
  window.PKPnx = function (EP, u, p) {
    var moi = !O; O = Object.assign({ EP: EP, u: u, p: p }, PKPnx.o);
    if (!moi) { tai(); return; }
    var st = el('style', { id: 'pnx-css' }); st.textContent = css; document.head.append(st);
    if (window.parent === window) {   /* trang Văn phòng mở trong Dashboard: Dashboard đã có thanh */
      TB = PKThanh({ vai: 'vp', xem: xem, nhac: function (x) { TB.loi(''); goi({ type: 'pnx_nhac', lop: x.lop, teacher: x.gv, last: x.last }).then(tai).catch(function (e) { TB.loi(loi(e)); }); } });
      TB.an(); TR = PKTrang({ khung: khung, link: link, linkCu: linkCu, goi: goi, tai: tai, loi: loi, duyet: ql() ? duyet : null });
      setInterval(function () { if (!document.hidden) tai(); }, 3e5);
    }
    tai();
  };
  /* mở trang danh sách, có x thì mở luôn lớp đó */
  PKPnx.mo = function (x) { if (!TR) return; PKPnx.hien(); if (x) TR.chon(x); };
  PKPnx.trang = function (box) { if (TR && !box.firstChild) { box.setAttribute('data-pnp', ''); box.append(TR.el); } };
  PKPnx.nav = function () {
    var menu = document.querySelector('header nav'), home = menu && menu.querySelector('a.on'), wb = document.querySelector('#app .wr.body'); if (!home || !wb || !TR) return;
    var hero = wb.previousElementSibling, box = el('div', { class: 'wr body', hidden: '' }), a = PKPnx.nut = el('a', { href: '#phieu-nhan-xet' }, ['📝 Phiếu nhận xét']);
    home.after(a); wb.after(box); PKPnx.trang(box);
    function show(on) { box.hidden = !on; wb.hidden = on; hero.hidden = on; a.classList.toggle('on', on); home.classList.toggle('on', !on); scrollTo(0, 0); }
    PKPnx.hien = function () { if (!box.hidden) return; [].forEach.call(menu.querySelectorAll('a.on'), function (x) { if (x !== home) home.click(); }); show(true); };
    a.onclick = function (e) { e.preventDefault(); e.stopPropagation(); PKPnx.hien(); };
    menu.addEventListener('click', function (e) { var x = e.target.closest('a'); if (x && x !== a && !box.hidden) { show(false); if (x === home) { e.preventDefault(); e.stopPropagation(); } } }, true); dem();
  };
})();
