/* 🐻 THANH "PNX CẦN LÀM": Boo ló ra ở mép phải, bấm vào mở danh sách phiếu nhận xét.
   Văn phòng, Dashboard: office/pnx.js gọi. Giáo viên: giaovien/index.html gọi, chỉ lớp của cô.
   PKThanh({ vai: 'vp' | 'gv', ten, nhac(x), xem(x), lam(x), nop(x) }) trả về { ve({ due, wait, sheet }), baoNop(phiếu mới nộp, sau()), mo(), dong(), loi(chữ) }.
     due  = [{ lop, gv, left, last, nhac, thieu }] phiếu cô chưa nộp, mỗi buổi TEST một phiếu (left: số ngày còn lại, âm là trễ; last: ngày test yyyy-mm-dd; test false = lớp kết khoá không có buổi TEST)
     Mỗi lớp có một timeline từ ngày test tới hạn cuối (ngày test + 7 ngày), chấm to là hôm nay.
     wait = [{ lop, gv, done }] cô đã nộp, văn phòng chưa xác nhận
   Giáo viên có phiếu trễ: Boo khóc; lời cảnh báo và khoá ô lớp nằm ở đầu trang giáo viên (office/pnx-han.js).
   Trang mở trong khung (bài tập, lesson plan) có thể đang chiếu cho học sinh nên chỉ còn nút Boo và số.
   Boo kéo đi được bằng chuột hoặc ngón tay, máy nhớ chỗ đã đặt (PKKeo, trang viết phiếu giaovien/pnx/boo.js dùng chung).
   Sửa lời Boo ở phần LOI và loiNhac. */
(function () {
  var LOI = {
    vp: { tre: 'Có {n} lớp trễ phiếu rồi, mình nhắc cô giúp Boo nhé!', nay: 'Hôm nay có {n} lớp tới hạn phiếu, mình để ý giúp Boo nhé!', sap: 'Có {n} lớp sắp tới hạn phiếu nè.', cho: 'Có {n} lớp cô đã nộp phiếu, mình xem giúp Boo nhé!', xong: 'Xong hết phiếu rồi. Cảm ơn mọi người nhiều nha!' },
    gv: { tre: '{ten} ơi, còn {n} lớp trễ phiếu. Cô làm giúp Boo nhé!', nay: '{ten} ơi, hôm nay có {n} lớp tới hạn phiếu nè.', sap: '{ten} ơi, có {n} lớp sắp tới hạn phiếu nè.', cho: 'Cô nộp phiếu rồi, đang chờ Peekaboo xem nha.', xong: 'Xong hết phiếu rồi. Cảm ơn {ten} nhiều nha!' }
  };
  /* lời nhắc giáo viên: Boo và chuông dùng chung một câu */
  function loiNhac(ten, x) {
    return (ten || 'Cô').replace('.', '') + ' ơi lớp ' + x.lop + ' có phiếu nhận xét ' + (x.left < 0 ? 'đã trễ hạn ' + -x.left + ' ngày' : x.left ? 'còn ' + x.left + ' ngày nữa tới hạn' : 'hôm nay tới hạn') + ', ' + (ten || 'cô').replace('.', '') + ' làm xong gửi ngay cho Peekaboo nhé ' + (x.left < 0 ? '🥺' : '😍');
  }
  var IMG = new URL('../theme/boo/', document.currentScript.src).href;
  var HINH = { tre: 'cute', nay: 'write', sap: 'report', cho: 'office', xong: 'love', nhac: 'mail', buon: 'cry' };
  var CSS = '.pxt,.pxt *,.pxn,.pxn *,.pxg,.pxg *{box-sizing:border-box}.pxt [hidden],.pxt[hidden],.pxn[hidden],.pxg[hidden],html.pks-on .pxg{display:none!important}html:has(iframe.pk-bv) .pxn{display:none!important}.pxt button,.pxg button,.pxn{all:unset;box-sizing:border-box;cursor:pointer}.pxt button:focus-visible,.pxn:focus-visible{outline:3px solid #F5931E;outline-offset:2px}' +
    '.pxn{position:fixed;right:12px;bottom:16px;z-index:52;width:104px;text-align:center;font:800 14px/1.2 "Baloo 2",Nunito,system-ui,sans-serif}.pxn img{display:block;box-sizing:border-box;width:88px;height:88px;object-fit:contain;margin:0 auto -8px;padding:8px 6px 10px;background:#FFF3C4;border:3px solid #33479C;border-radius:50% 50% 50% 14px;box-shadow:0 6px 16px rgba(34,38,74,.3)}.pxn span{position:relative;display:inline-block;background:#33479C;color:#fff;border:2px solid #fff;border-radius:99px;padding:5px 10px 6px;white-space:nowrap;box-shadow:0 3px 10px rgba(34,38,74,.28)}.pxn b{position:absolute;top:-4px;right:2px;min-width:30px;height:30px;box-sizing:border-box;border-radius:99px;background:#C8102E;border:2px solid #fff;color:#fff;font:800 16px/26px Nunito,system-ui,sans-serif;padding:0 6px}.pxn b:empty{display:none}.pxn{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.pxn img{-webkit-user-drag:none;pointer-events:none}.pxn.keo{cursor:grabbing;opacity:.92}' +
    '.pxg{position:fixed;right:122px;bottom:26px;z-index:52;width:min(330px,calc(100vw - 132px));max-height:60vh;overflow:auto;display:flex;flex-direction:column;gap:8px;font:700 16px/1.4 Nunito,system-ui,sans-serif;color:#22264A}.pxg>div{background:#fff;border:3px solid #C8102E;border-radius:20px 20px 6px 20px;padding:12px 14px;box-shadow:0 8px 24px rgba(34,38,74,.24)}.pxg p{margin:0 0 9px}.pxg button{background:#C8102E;color:#fff;border-radius:99px;padding:8px 18px;font-weight:800;font-size:15px}.pxg button.w,.pxt li button.w{background:#fff;color:#33479C;border:2px solid #33479C;padding:6px 13px}.pxg button.w{margin-left:8px}.pxg>div.moi{border-color:#00754F}.pxg .moi button:not(.w){background:#00754F}.pxt li>div{display:flex;flex-direction:column;gap:6px;text-align:center}.pxt-e{margin:10px 0 0;color:#C8102E;font-weight:800}.pxt-s{display:inline-block;margin-top:16px;color:#33479C;font-weight:800}.pxg button:focus-visible{outline:3px solid #F5931E;outline-offset:2px}' +
    '.pxt{position:fixed;top:0;right:0;bottom:0;z-index:61;width:350px;background:#FFFCF2;box-shadow:-8px 0 28px rgba(34,38,74,.22);display:flex;flex-direction:column;font:600 15px/1.4 Nunito,system-ui,sans-serif;color:#22264A}' +
    '.pxt-h{flex:none;display:flex;align-items:center;gap:8px;background:#FFD84D;color:#22264A;padding:12px 14px}.pxt-h h2{margin:0;color:#22264A;font:800 20px/1.2 "Baloo 2",Nunito,system-ui,sans-serif}.pxt-h i{font-style:normal;background:#33479C;color:#fff;border-radius:99px;min-width:28px;text-align:center;padding:2px 8px;font-weight:800}.pxt .pxt-x{margin-left:auto;font-weight:800;padding:8px 10px;border-radius:99px;background:#fff;color:#22264A}' +
    '.pxt-b{flex:none;display:flex;align-items:center;gap:6px;padding:12px 14px 12px 8px;background:#FFF3C4}.pxt-b img{flex:none;width:104px;height:96px;object-fit:contain}.pxt-p{display:flex;flex-direction:column;gap:6px}.pxt-b p{position:relative;margin:0;background:#fff;border-radius:18px;padding:11px 14px;font:800 17px/1.3 "Baloo 2",Nunito,system-ui,sans-serif;color:#33479C}.pxt-b p:before{content:"";position:absolute;left:-9px;top:50%;margin-top:-8px;border:8px solid transparent;border-right-color:#fff;border-left:0}' +
    '.pxt-l{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:2px 14px 18px}.pxt h3{margin:16px 0 4px;font:800 16px/1.3 Nunito,system-ui,sans-serif;color:#22264A;display:flex;justify-content:space-between;align-items:center}.pxt h3 span{border-radius:99px;padding:3px 13px;font-size:15px}.pxt .cho h3 span{background:#33479C;color:#fff}.pxt .tre h3 span{background:#FFDAD3;color:#9B1C10}.pxt .nay h3 span{background:#FFD84D}.pxt .sap h3 span{background:#E6EAF8;color:#33479C}.pxt ul{list-style:none;margin:0;padding:0}.pxt li{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:10px 12px;margin:6px 0;border-radius:14px;background:#fff;border:2px solid #F6E7B0}.pxt li>span{flex:1;min-width:0;font-weight:800;font-size:16px}.pxt small{display:block;font-weight:600;font-size:14px;color:#4E5376}' +
    '.pxt li button{background:#33479C;color:#fff;border-radius:99px;padding:8px 14px;font-weight:800;font-size:14.5px;white-space:nowrap}.pxt .cho li button{background:#F5931E;color:#22264A}.pxt li button[disabled]{background:#fff;color:#00754F;cursor:default}' +
    '.pxt li>.pxd-t{flex:0 0 100%;flex-direction:row;align-items:center;gap:8px;margin-top:-4px;font-size:12.5px;line-height:1.2;font-weight:700;color:#4E5376;white-space:nowrap}.pxd-t b{color:#C8102E;font-weight:800}.pxd-c{flex:1;position:relative;display:flex;justify-content:space-between;align-items:center;height:14px}.pxd-c:before{content:"";position:absolute;left:3px;right:3px;top:6px;height:2px;background:#B9C0DC}.pxd-c i{position:relative;width:6px;height:6px;border-radius:99px;background:#B9C0DC}.pxd-c i.qua{background:#33479C}.pxd-c i.cuoi{width:8px;height:8px;background:#C8102E}.pxd-c i.nay{width:12px;height:12px;border:2px solid #fff;box-shadow:0 0 0 2px #33479C}.pxd-c i.cuoi.nay,.pxd-c i.sau{box-shadow:0 0 0 2px #C8102E}.pxd-c i.sau{background:#C8102E}' +
    '@media(prefers-reduced-motion:no-preference){.pxt{animation:pxV .25s ease-out}.pxn.nhay img{animation:pxN .45s 4}}@keyframes pxV{from{transform:translateX(100%)}}@keyframes pxN{30%{transform:scale(1.08,.9)}60%{transform:translateY(-14px) scale(.96,1.06)}}' +
    '@media(max-width:640px){.pxg{right:98px;bottom:18px;width:calc(100vw - 108px);font-size:15px}.pxn{right:8px;bottom:14px;width:96px;font-size:13px}.pxn img{width:74px;height:74px}.pxt{top:auto;left:0;width:auto;height:min(82dvh,640px);border-radius:24px 24px 0 0;overflow:hidden;animation-name:pxD}.pxt-b img{width:84px;height:78px}}@keyframes pxD{from{transform:translateY(100%)}}@media print{.pxt,.pxn,.pxg{display:none!important}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); }); return e; }
  /* timeline: 8 chấm, từ ngày test (chấm 0) tới hạn cuối (chấm 7); trễ thì thêm chấm hôm nay ở sau hạn */
  function ngay(s, n) { var p = s.split('-'), d = new Date(+p[0], p[1] - 1, +p[2] + n); return d.getDate() + '/' + (d.getMonth() + 1); }
  function duong(v) {
    if (!v.last) return null;
    var qua = 7 - v.left, tre = v.left < 0, i, o = [], hc = ngay(v.last, 7), dau = (v.test === false ? 'Học xong ' : 'Test ') + ngay(v.last, 0);
    for (i = 0; i < 8; i++) o.push(el('i', { class: (i <= qua ? 'qua' : '') + (i === qua ? ' nay' : '') + (i === 7 ? ' cuoi' : '') }));
    if (tre) o.push(el('i', { class: 'qua nay sau' }));
    return el('div', { class: 'pxd-t', role: 'img', 'aria-label': dau + ', hạn cuối ' + hc + ', hôm nay ' + ngay(v.last, qua) }, [dau, el('div', { class: 'pxd-c' }, o), el('b', {}, ['Hạn cuối ' + hc])]);
  }
  function nhom(D, vp) {
    var g = [['tre', 'Trễ hạn', []], ['nay', 'Hôm nay là ngày cuối', []], ['sap', 'Sắp tới hạn', []], ['cho', 'Đã nộp, chờ xem phiếu', []]];
    D.due.slice().sort(function (a, b) { return a.left - b.left; }).forEach(function (x) { g[x.left < 0 ? 0 : x.left ? 2 : 1][2].push(x); });
    g[3][2] = D.wait; if (vp) g.unshift(g.pop());   /* văn phòng: phiếu cô đã nộp lên đầu để xem và xác nhận */
    return g.filter(function (x) { return x[2].length; });
  }
  /* Kéo Boo b đi chỗ khác. hop: khung đi theo Boo (lời nhắc, khung nhắn tin). Chỗ đặt nhớ trên máy theo tỉ lệ màn hình nên đổi cỡ màn hình Boo vẫn nằm trong khung */
  window.PKKeo = function (b, hop, luon) {
    var KHOA = 'pk-boo-cho', cho = null, bd = null, vuaKeo = 0;
    try { cho = JSON.parse(localStorage.getItem(KHOA) || 'null'); } catch (e) {}
    if (cho && !(cho.x >= 0 && cho.x <= 1 && cho.y >= 0 && cho.y <= 1)) cho = null;
    function kep(v, a, c) { return Math.max(a, Math.min(v, Math.max(a, c))); }
    function dat() {
      if (cho && b.offsetWidth) { b.style.left = cho.x * (innerWidth - b.offsetWidth) + 'px'; b.style.top = cho.y * (innerHeight - b.offsetHeight) + 'px'; b.style.right = b.style.bottom = 'auto'; }
      theo();
    }
    function theo() {
      if (!hop || !hop.offsetWidth || !b.offsetWidth || !(cho || luon)) return;
      var r = b.getBoundingClientRect(), w = hop.offsetWidth, h = hop.offsetHeight, x, y = r.bottom - h;
      if (r.left >= w + 12) x = r.left - w - 8; else if (innerWidth - r.right >= w + 12) x = r.right + 8;
      else { x = r.left + r.width / 2 - w / 2; y = r.top >= h + 12 ? r.top - h - 6 : r.bottom + 6; }
      hop.style.left = kep(x, 8, innerWidth - w - 8) + 'px'; hop.style.top = kep(y, 8, innerHeight - h - 8) + 'px'; hop.style.right = hop.style.bottom = 'auto';
    }
    b.addEventListener('pointerdown', function (e) { if (e.button) return; var r = b.getBoundingClientRect(); vuaKeo = 0; bd = { x: e.clientX, y: e.clientY, l: r.left, t: r.top, id: e.pointerId, di: false }; try { b.setPointerCapture(e.pointerId); } catch (x) {} });
    b.addEventListener('pointermove', function (e) {
      if (!bd || e.pointerId !== bd.id) return; var dx = e.clientX - bd.x, dy = e.clientY - bd.y;
      if (!bd.di) { if (Math.abs(dx) + Math.abs(dy) < 8) return; bd.di = true; b.classList.add('keo'); }
      cho = { x: kep((bd.l + dx) / Math.max(1, innerWidth - b.offsetWidth), 0, 1), y: kep((bd.t + dy) / Math.max(1, innerHeight - b.offsetHeight), 0, 1) }; dat();
    });
    function tha() { if (!bd) return; if (bd.di) { vuaKeo = Date.now(); try { localStorage.setItem(KHOA, JSON.stringify(cho)); } catch (e) {} } bd = null; b.classList.remove('keo'); }
    b.addEventListener('pointerup', tha); b.addEventListener('pointercancel', tha);
    b.addEventListener('dragstart', function (e) { e.preventDefault(); });
    /* vừa kéo xong thì không tính là bấm */
    b.addEventListener('click', function (e) { if (Date.now() - vuaKeo < 400) { vuaKeo = 0; e.preventDefault(); e.stopImmediatePropagation(); } }, true);
    window.addEventListener('resize', dat);
    /* trang viết phiếu cũng có Boo này: kéo ở đó thì về đây Boo đứng đúng chỗ mới */
    window.addEventListener('storage', function (e) { if (e.key === KHOA && e.newValue) { try { cho = JSON.parse(e.newValue); } catch (x) {} dat(); } });
    if (window.ResizeObserver) { var ro = new ResizeObserver(dat); ro.observe(b); if (hop) ro.observe(hop); } else setTimeout(dat, 300);
    dat(); return dat;
  };
  window.PKThanhNhac = loiNhac;
  window.PKThanh = function (O) {
    if (!document.getElementById('pxt-css')) { var st = el('style', { id: 'pxt-css' }); st.textContent = CSS; document.head.append(st); }
    var pic = el('img', { alt: '' }), so = el('b'), nut = el('button', { type: 'button', class: 'pxn', 'aria-expanded': 'false', onclick: mo }, [pic, el('span', {}, ['PNX cần làm']), so]);
    var dem = el('i'), dau = el('div', { class: 'pxt-b' }), ds = el('div', { class: 'pxt-l' }), x = el('button', { type: 'button', class: 'pxt-x', onclick: function () { dong(); nut.focus(); } }, ['Đóng']);
    var hop = el('aside', { class: 'pxt', 'aria-label': 'PNX cần làm', hidden: '' }, [el('div', { class: 'pxt-h' }, [el('h2', {}, ['PNX cần làm']), dem, x]), dau, ds]), cu = -1;
    hop.addEventListener('keydown', function (e) { if (e.key === 'Escape') { dong(); nut.focus(); } });
    /* văn phòng: bong bóng "cô vừa nộp phiếu" hiện cạnh nút Boo (baoNop), xem hoặc bấm Để sau thì ẩn */
    var treo = el('div', { class: 'pxg', role: 'status', hidden: '' }), tre = false, moiNop = false;
    document.body.append(nut, treo, hop); window.PKKeo(nut, treo);
    function mo() { hop.hidden = false; nut.hidden = treo.hidden = true; nut.setAttribute('aria-expanded', 'true'); x.focus({ preventScroll: true }); }
    function dong() { hop.hidden = true; nut.hidden = false; treo.hidden = !moiNop; nut.setAttribute('aria-expanded', 'false'); }
    function nutNop(v) { return el('button', { type: 'button', class: 'w', title: 'Bấm khi đã viết xong phiếu cả lớp', onclick: function () { O.nop(v); } }, ['Nộp phiếu']); }
    function dongViec(k, v) {
      var s = (O.vai === 'gv' ? '' : v.gv + ' · ') + (k === 'cho' ? 'nộp ' + v.done : v.left < 0 ? 'trễ ' + -v.left + ' ngày' : v.left ? 'còn ' + v.left + ' ngày' : 'ngày cuối'), b = null;
      if (O.vai === 'gv') { if (k !== 'cho') b = el('div', {}, [el('button', { type: 'button', onclick: function () { O.lam(v); } }, ['Làm phiếu']), nutNop(v)]); }
      else if (k === 'cho') b = el('button', { type: 'button', onclick: function () { O.xem(v); } }, ['Xem phiếu']);
      else b = el('button', v.nhac ? { type: 'button', disabled: '' } : { type: 'button', onclick: function () { O.nhac(v); } }, [v.nhac ? 'Đã nhắc ✓' : 'Nhắc cô']);
      return el('li', {}, [el('span', {}, [v.lop, el('small', {}, [s, v.thieu ? el('br') : null, v.thieu ? 'Cần bổ sung: ' + v.thieu : null, v.ghi ? el('br') : null, v.ghi])]), b, k === 'cho' ? null : duong(v)]);
    }
    /* L: các phiếu cô vừa nộp mà văn phòng chưa thấy; sau(): đã thấy, lần sau không hiện lại */
    function baoNop(L, sau) {
      function tat() { moiNop = false; treo.hidden = true; sau(); }
      moiNop = !!L.length; if (!moiNop) { treo.hidden = true; return; }
      treo.replaceChildren(el('div', { class: 'moi' }, [el('p', {}, [L.length === 1 ? L[0].gv.replace('.', '') + ' vừa nộp phiếu nhận xét lớp ' + L[0].lop + '. Mình xem giúp Boo nhé!' : 'Có ' + L.length + ' lớp vừa nộp phiếu nhận xét: ' + L.slice(0, 3).map(function (v) { return v.lop; }).join(', ') + (L.length > 3 ? '…' : '') + '. Mình xem giúp Boo nhé!']),
        el('button', { type: 'button', onclick: function () { tat(); if (L.length === 1) O.xem(L[0]); else mo(); } }, [L.length === 1 ? 'Xem phiếu' : 'Xem danh sách']), el('button', { type: 'button', class: 'w', onclick: tat }, ['Để sau'])]));
      treo.hidden = !hop.hidden;
    }
    /* Dashboard: giáo viên vừa gửi lý do trễ phiếu. L: [{ lop, gv }], xem(): mở trang có lý do */
    function baoXin(L, xem, sau) {
      function tat() { moiNop = false; treo.hidden = true; sau(); } moiNop = true;
      treo.replaceChildren(el('div', {}, [el('p', {}, [L.length === 1 ? L[0].gv.replace('.', '') + ' xin gia hạn phiếu nhận xét lớp ' + L[0].lop + '. Mình xem lý do giúp Boo nhé!' : 'Có ' + L.length + ' lớp xin gia hạn phiếu nhận xét. Mình xem lý do giúp Boo nhé!']), el('button', { type: 'button', onclick: function () { tat(); xem(); } }, ['Xem lý do']), el('button', { type: 'button', class: 'w', onclick: tat }, ['Để sau'])]));
      treo.hidden = !hop.hidden;
    }
    function ve(D) {
      var G = nhom(D, O.vai !== 'gv'), n = O.vai === 'gv' ? D.due.length : D.due.length + D.wait.length, k = G.length ? G[0][0] : 'xong', L = LOI[O.vai], N = O.vai === 'gv' ? D.due.filter(function (v) { return v.nhac; }) : [];
      if (N.length) k = 'nhac';   /* văn phòng vừa nhắc: Boo nói tên lớp */
      var T = O.vai === 'gv' ? D.due.filter(function (v) { return v.left < 0; }) : []; tre = !!T.length;
      if (tre) k = 'buon';
      treo.hidden = !moiNop || !hop.hidden; nut.hidden = !hop.hidden;
      var y = ds.scrollTop; so.textContent = dem.textContent = n || ''; dem.hidden = !n; pic.src = IMG + HINH[k] + '.png';
      nut.setAttribute('aria-label', 'PNX cần làm' + (n ? ', ' + n + ' lớp' : ', đã xong hết'));
      dau.className = 'pxt-b ' + k; dau.replaceChildren(el('img', { src: IMG + HINH[k] + '.png', alt: '' }), el('div', { class: 'pxt-p' }, tre || N.length ? T.concat(N.filter(function (v) { return v.left >= 0; })).map(function (v) { return el('p', {}, [loiNhac(O.ten, v)]); }) : [el('p', {}, [(L[k] || L.tre).replace('{ten}', O.ten || 'Cô').replace('{n}', G.length ? G[0][2].length : 0)])]));
      ds.replaceChildren.apply(ds, G.map(function (g) { return el('section', { class: g[0] }, [el('h3', {}, [el('span', {}, [g[1]]), g[2].length]), el('ul', {}, g[2].map(function (v) { return dongViec(g[0], v); }))]); }));
      if (D.sheet) ds.append(el('a', { class: 'pxt-s', href: D.sheet, target: '_blank', rel: 'noopener' }, ['Mở file báo cáo phiếu nhận xét']));
      ds.scrollTop = y;
      if (n > cu) { nut.classList.remove('nhay'); void nut.offsetWidth; nut.classList.add('nhay'); } cu = n;
    }
    function loi(t) { var e = ds.querySelector('.pxt-e'); if (e) e.remove(); if (t) { ds.prepend(el('p', { class: 'pxt-e', role: 'alert' }, [t])); ds.scrollTop = 0; } }
    return { ve: ve, baoNop: baoNop, baoXin: baoXin, mo: mo, dong: dong, loi: loi, an: function () { nut.hidden = true; }, bo: function () { nut.remove(); treo.remove(); hop.remove(); } };
  };
})();
