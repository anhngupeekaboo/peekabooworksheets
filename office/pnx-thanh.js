/* 🐻 THANH "PNX CẦN LÀM": Boo ló ra ở mép phải, bấm vào mở danh sách phiếu nhận xét.
   Văn phòng, Dashboard: office/pnx.js gọi. Giáo viên: giaovien/index.html gọi, chỉ lớp của cô.
   PKThanh({ vai: 'vp' | 'gv', ten, nhac(x), xem(x), lam(x), nop(x) }) trả về { ve({ due, wait, file }), baoNop(phiếu mới nộp, sau()), mo(), dong(), loi(chữ) }.
     due  = [{ lop, gv, left, last, nhac, thieu }] phiếu cô chưa nộp, mỗi buổi TEST một phiếu (left: số ngày còn lại, âm là trễ; last: ngày test yyyy-mm-dd; test false = lớp kết khoá không có buổi TEST)
     Mỗi lớp có một timeline từ ngày test tới hạn cuối (ngày test + 7 ngày), chấm to là hôm nay.
     wait = [{ lop, gv, done }] cô đã nộp, văn phòng chưa xác nhận
   Giáo viên có phiếu trễ: Boo khóc cầm lời nhắc đứng luôn trên trang chủ, không có nút đóng, tới khi nộp phiếu.
   Trang mở trong khung (bài tập, lesson plan) có thể đang chiếu cho học sinh nên chỉ còn nút Boo và số.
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
  var CSS = '.pxt,.pxt *,.pxn,.pxn *,.pxg,.pxg *{box-sizing:border-box}.pxt [hidden],.pxt[hidden],.pxn[hidden],.pxg[hidden],html.pks-on .pxg{display:none!important}.pxt button,.pxg button,.pxn{all:unset;box-sizing:border-box;cursor:pointer}.pxt button:focus-visible,.pxn:focus-visible{outline:3px solid #F5931E;outline-offset:2px}' +
    '.pxn{position:fixed;right:0;bottom:22px;z-index:52;width:112px;text-align:center;font:800 15px/1.2 "Baloo 2",Nunito,system-ui,sans-serif}.pxn img{display:block;width:104px;height:96px;object-fit:contain;margin:0 0 -10px 8px;filter:drop-shadow(0 4px 6px rgba(34,38,74,.25))}.pxn span{position:relative;display:block;background:#33479C;color:#fff;border:2px solid #fff;border-right:0;border-radius:16px 0 0 16px;padding:7px 6px 8px;box-shadow:-2px 4px 12px rgba(34,38,74,.28)}.pxn b{position:absolute;top:4px;left:4px;min-width:32px;height:32px;border-radius:99px;background:#C8102E;border:2px solid #fff;color:#fff;font:800 17px/28px Nunito,system-ui,sans-serif;padding:0 6px}.pxn b:empty{display:none}' +
    '.pxg{position:fixed;right:122px;bottom:26px;z-index:52;width:min(330px,calc(100vw - 132px));max-height:60vh;overflow:auto;display:flex;flex-direction:column;gap:8px;font:700 16px/1.4 Nunito,system-ui,sans-serif;color:#22264A}.pxg>div{background:#fff;border:3px solid #C8102E;border-radius:20px 20px 6px 20px;padding:12px 14px;box-shadow:0 8px 24px rgba(34,38,74,.24)}.pxg p{margin:0 0 9px}.pxg button{background:#C8102E;color:#fff;border-radius:99px;padding:8px 18px;font-weight:800;font-size:15px}.pxg button.w,.pxt li button.w{background:#fff;color:#33479C;border:2px solid #33479C;padding:6px 13px}.pxg button.w{margin-left:8px}.pxg>div.moi{border-color:#00754F}.pxg .moi button:not(.w){background:#00754F}.pxt li>div{display:flex;flex-direction:column;gap:6px;text-align:center}.pxt-e{margin:10px 0 0;color:#C8102E;font-weight:800}.pxt-s{display:inline-block;margin-top:16px;color:#33479C;font-weight:800}.pxg button:focus-visible{outline:3px solid #F5931E;outline-offset:2px}' +
    '.pxt{position:fixed;top:0;right:0;bottom:0;z-index:61;width:350px;background:#FFFBEA;box-shadow:-8px 0 28px rgba(34,38,74,.22);display:flex;flex-direction:column;font:600 15px/1.4 Nunito,system-ui,sans-serif;color:#22264A}' +
    '.pxt-h{flex:none;display:flex;align-items:center;gap:8px;background:#33479C;color:#fff;padding:12px 14px}.pxt-h h2{margin:0;color:#fff;font:800 20px/1.2 "Baloo 2",Nunito,system-ui,sans-serif}.pxt-h i{font-style:normal;background:#C8102E;border-radius:99px;min-width:28px;text-align:center;padding:2px 8px;font-weight:800}.pxt .pxt-x{margin-left:auto;font-weight:800;padding:8px 10px;border-radius:99px;background:#ffffff26}' +
    '.pxt-b{flex:none;display:flex;align-items:center;gap:6px;padding:12px 14px 12px 8px;background:#FFE88A}.pxt-b img{flex:none;width:104px;height:96px;object-fit:contain}.pxt-p{display:flex;flex-direction:column;gap:6px}.pxt-b p{position:relative;margin:0;background:#fff;border-radius:18px;padding:11px 14px;font:800 17px/1.3 "Baloo 2",Nunito,system-ui,sans-serif;color:#33479C}.pxt-b p:before{content:"";position:absolute;left:-9px;top:50%;margin-top:-8px;border:8px solid transparent;border-right-color:#fff;border-left:0}' +
    '.pxt-l{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:2px 14px 18px}.pxt h3{margin:16px 0 4px;font:800 16px/1.3 Nunito,system-ui,sans-serif;color:#22264A;display:flex;justify-content:space-between}.pxt ul{list-style:none;margin:0;padding:0}.pxt li{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:10px 12px;margin:6px 0;border-radius:14px;background:#EEF1FB}.pxt li>span{flex:1;min-width:0;font-weight:800;font-size:16px}.pxt small{display:block;font-weight:600;font-size:14px;color:#4E5376}.pxt .tre li{background:#FDE7E7}.pxt .nay li{background:#FFEFC2}.pxt .cho li{background:#DDF4EA}' +
    '.pxt button.pxt-s{text-decoration:underline}.pxt-f form{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.pxt-f input{flex:1;min-width:0;box-sizing:border-box;height:44px;border:2px solid #33479C;border-radius:14px;padding:0 14px;font:600 16px Nunito,system-ui,sans-serif;background:#fff;color:#22264A}.pxt-f input:focus-visible{outline:3px solid #F5931E}.pxt .pxt-f form button{background:#33479C;color:#fff;border-radius:99px;padding:10px 20px;font-weight:800}.pxt-f form button[disabled]{opacity:.55}.pxt-k{flex:1 0 100%;margin:0;color:#C8102E;font-weight:800}' +
    '.pxt li button{background:#33479C;color:#fff;border-radius:99px;padding:8px 14px;font-weight:800;font-size:14.5px;white-space:nowrap}.pxt .cho li button{background:#00754F}.pxt li button[disabled]{background:#fff;color:#00754F;cursor:default}' +
    '.pxt li>.pxd-t{flex:0 0 100%;flex-direction:row;align-items:center;gap:8px;margin-top:-4px;font-size:12.5px;line-height:1.2;font-weight:700;color:#4E5376;white-space:nowrap}.pxd-t b{color:#C8102E;font-weight:800}.pxd-c{flex:1;position:relative;display:flex;justify-content:space-between;align-items:center;height:14px}.pxd-c:before{content:"";position:absolute;left:3px;right:3px;top:6px;height:2px;background:#B9C0DC}.pxd-c i{position:relative;width:6px;height:6px;border-radius:99px;background:#B9C0DC}.pxd-c i.qua{background:#33479C}.pxd-c i.cuoi{width:8px;height:8px;background:#C8102E}.pxd-c i.nay{width:12px;height:12px;border:2px solid #fff;box-shadow:0 0 0 2px #33479C}.pxd-c i.cuoi.nay,.pxd-c i.sau{box-shadow:0 0 0 2px #C8102E}.pxd-c i.sau{background:#C8102E}' +
    '@media(prefers-reduced-motion:no-preference){.pxt{animation:pxV .25s ease-out}.pxn.nhay img{animation:pxN .45s 4}}@keyframes pxV{from{transform:translateX(100%)}}@keyframes pxN{30%{transform:scale(1.08,.9)}60%{transform:translateY(-14px) scale(.96,1.06)}}' +
    '@media(max-width:640px){.pxg{right:98px;bottom:18px;width:calc(100vw - 108px);font-size:15px}.pxn{bottom:18px;width:92px;font-size:13.5px}.pxn img{width:82px;height:76px}.pxt{top:auto;left:0;width:auto;height:min(82dvh,640px);border-radius:24px 24px 0 0;overflow:hidden;animation-name:pxD}.pxt-b img{width:84px;height:78px}}@keyframes pxD{from{transform:translateY(100%)}}@media print{.pxt,.pxn,.pxg{display:none!important}}';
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
  window.PKThanhNhac = loiNhac;
  window.PKThanh = function (O) {
    if (!document.getElementById('pxt-css')) { var st = el('style', { id: 'pxt-css' }); st.textContent = CSS; document.head.append(st); }
    var pic = el('img', { alt: '' }), so = el('b'), nut = el('button', { type: 'button', class: 'pxn', 'aria-expanded': 'false', onclick: mo }, [pic, el('span', {}, ['PNX cần làm']), so]);
    var dem = el('i'), dau = el('div', { class: 'pxt-b' }), ds = el('div', { class: 'pxt-l' }), x = el('button', { type: 'button', class: 'pxt-x', onclick: function () { dong(); nut.focus(); } }, ['Đóng']);
    var hop = el('aside', { class: 'pxt', 'aria-label': 'PNX cần làm', hidden: '' }, [el('div', { class: 'pxt-h' }, [el('h2', {}, ['PNX cần làm']), dem, x]), dau, ds]), cu = -1;
    hop.addEventListener('keydown', function (e) { if (e.key === 'Escape') { dong(); nut.focus(); } });
    /* văn phòng: bong bóng "cô vừa nộp phiếu" hiện cạnh nút Boo (baoNop), xem hoặc bấm Để sau thì ẩn */
    /* giáo viên có phiếu trễ hạn: Boo buồn cầm lời nhắc đứng luôn trên màn hình, không có nút đóng, tới khi nộp phiếu */
    var treo = el('div', { class: 'pxg', role: 'status', hidden: '' }), tre = false, moiNop = false;
    document.body.append(nut, treo, hop);
    function mo() { hop.hidden = false; nut.hidden = treo.hidden = true; nut.setAttribute('aria-expanded', 'true'); x.focus({ preventScroll: true }); }
    function dong() { hop.hidden = true; nut.hidden = false; treo.hidden = !tre && !moiNop; nut.setAttribute('aria-expanded', 'false'); }
    function nutNop(v) { return el('button', { type: 'button', class: 'w', title: 'Bấm khi đã viết xong phiếu cả lớp', onclick: function () { O.nop(v); } }, ['Nộp phiếu']); }
    function dongViec(k, v) {
      var s = (O.vai === 'gv' ? '' : v.gv + ' · ') + (k === 'cho' ? 'nộp ' + v.done : v.left < 0 ? 'trễ ' + -v.left + ' ngày' : v.left ? 'còn ' + v.left + ' ngày' : 'ngày cuối'), b = null;
      if (O.vai === 'gv') { if (k !== 'cho') b = el('div', {}, [el('button', { type: 'button', onclick: function () { O.lam(v); } }, ['Làm phiếu']), nutNop(v)]); }
      else if (k === 'cho') b = el('button', { type: 'button', onclick: function () { O.xem(v); } }, ['Xem phiếu']);
      else b = el('button', v.nhac ? { type: 'button', disabled: '' } : { type: 'button', onclick: function () { O.nhac(v); } }, [v.nhac ? 'Đã nhắc ✓' : 'Nhắc cô']);
      return el('li', {}, [el('span', {}, [v.lop, el('small', {}, [s, v.thieu ? el('br') : null, v.thieu ? 'Cần bổ sung: ' + v.thieu : null])]), b, k === 'cho' ? null : duong(v)]);
    }
    /* L: các phiếu cô vừa nộp mà văn phòng chưa thấy; sau(): đã thấy, lần sau không hiện lại */
    function baoNop(L, sau) {
      function tat() { moiNop = false; treo.hidden = true; sau(); }
      moiNop = !!L.length; if (!moiNop) { treo.hidden = true; return; }
      treo.replaceChildren(el('div', { class: 'moi' }, [el('p', {}, [L.length === 1 ? L[0].gv.replace('.', '') + ' vừa nộp phiếu nhận xét lớp ' + L[0].lop + '. Mình xem giúp Boo nhé!' : 'Có ' + L.length + ' lớp vừa nộp phiếu nhận xét: ' + L.slice(0, 3).map(function (v) { return v.lop; }).join(', ') + (L.length > 3 ? '…' : '') + '. Mình xem giúp Boo nhé!']),
        el('button', { type: 'button', onclick: function () { tat(); if (L.length === 1) O.xem(L[0]); else mo(); } }, [L.length === 1 ? 'Xem phiếu' : 'Xem danh sách']), el('button', { type: 'button', class: 'w', onclick: tat }, ['Để sau'])]));
      treo.hidden = !hop.hidden;
    }
    /* mở file báo cáo: hỏi mật khẩu, máy chủ kiểm rồi mới trả link. Mở tab trống ngay lúc bấm để trình duyệt không chặn */
    var mk = el('input', { type: 'password', autocomplete: 'off', 'aria-label': 'Mật khẩu mở file báo cáo', placeholder: 'Mật khẩu' }), mkB = el('button', { type: 'submit' }, ['Mở']), mkE = el('p', { role: 'alert', class: 'pxt-k', hidden: '' }), mkF = el('form', { hidden: '' }, [mk, mkB, mkE]);
    var moFile = el('div', { class: 'pxt-f' }, [el('button', { type: 'button', class: 'pxt-s', onclick: function () { mkF.hidden = !mkF.hidden; if (!mkF.hidden) { mk.focus(); mkF.scrollIntoView({ block: 'nearest' }); } } }, ['🔒 Mở file báo cáo phiếu nhận xét']), mkF]);
    mkF.onsubmit = function (e) {
      e.preventDefault(); mkE.hidden = true; if (!mk.value) { mk.focus(); return; }
      var w = window.open('', '_blank'); mkB.disabled = true;
      O.file(mk.value).then(function (u) { mk.value = ''; mkF.hidden = true; if (w) { w.opener = null; w.location.replace(u); } else location.href = u; }, function (x) { if (w) w.close(); mkE.textContent = x.message; mkE.hidden = false; mk.select(); mkE.scrollIntoView({ block: 'nearest' }); }).then(function () { mkB.disabled = false; });
    };
    function ve(D) {
      var G = nhom(D, O.vai !== 'gv'), n = O.vai === 'gv' ? D.due.length : D.due.length + D.wait.length, k = G.length ? G[0][0] : 'xong', L = LOI[O.vai], N = O.vai === 'gv' ? D.due.filter(function (v) { return v.nhac; }) : [];
      if (N.length) k = 'nhac';   /* văn phòng vừa nhắc: Boo nói tên lớp */
      var T = O.vai === 'gv' ? D.due.filter(function (v) { return v.left < 0; }) : []; tre = !!T.length;
      if (tre) k = 'buon';
      if (O.vai === 'gv') treo.replaceChildren.apply(treo, T.map(function (v) { return el('div', {}, [el('p', {}, [loiNhac(O.ten, v)]), el('button', { type: 'button', onclick: function () { O.lam(v); } }, ['Làm phiếu']), nutNop(v)]); }));
      treo.hidden = !tre && !moiNop || !hop.hidden; nut.hidden = !hop.hidden;
      var y = ds.scrollTop; so.textContent = dem.textContent = n || ''; dem.hidden = !n; pic.src = IMG + HINH[k] + '.png';
      nut.setAttribute('aria-label', 'PNX cần làm' + (n ? ', ' + n + ' lớp' : ', đã xong hết'));
      dau.className = 'pxt-b ' + k; dau.replaceChildren(el('img', { src: IMG + HINH[k] + '.png', alt: '' }), el('div', { class: 'pxt-p' }, tre || N.length ? T.concat(N.filter(function (v) { return v.left >= 0; })).map(function (v) { return el('p', {}, [loiNhac(O.ten, v)]); }) : [el('p', {}, [(L[k] || L.tre).replace('{ten}', O.ten || 'Cô').replace('{n}', G.length ? G[0][2].length : 0)])]));
      ds.replaceChildren.apply(ds, G.map(function (g) { return el('section', { class: g[0] }, [el('h3', {}, [el('span', {}, [g[1]]), g[2].length]), el('ul', {}, g[2].map(function (v) { return dongViec(g[0], v); }))]); }));
      if (D.file) ds.append(moFile);
      ds.scrollTop = y;
      if (n > cu) { nut.classList.remove('nhay'); void nut.offsetWidth; nut.classList.add('nhay'); } cu = n;
    }
    function loi(t) { var e = ds.querySelector('.pxt-e'); if (e) e.remove(); if (t) { ds.prepend(el('p', { class: 'pxt-e', role: 'alert' }, [t])); ds.scrollTop = 0; } }
    return { ve: ve, baoNop: baoNop, mo: mo, dong: dong, loi: loi, an: function () { nut.hidden = true; }, bo: function () { nut.remove(); treo.remove(); hop.remove(); } };
  };
})();
