/* ⏰ PHIẾU NHẬN XÉT TRỄ HẠN: khoá ô lớp, nhập lý do, gia hạn. Nạp trước pnx-trang.js, pnx.js, ghichu.js và phần chính của giaovien/index.html.
   Cô trễ hạn: ô lớp đó khoá bài học → cô nhập lý do (trên 10 từ) và ngày hẹn nộp (pnx_xin) → Dashboard gia hạn (pnx_duyet) thì mở tới hết ngày đó. Nộp phiếu thì mở ngay.
   Phiếu văn phòng trả lại để cô sửa thì không khoá. Máy chủ tính giống hệt ở pngKhoa_ (Apps Script), sửa thì sửa cả hai.
   Phiếu x: { lop, gv, last: ngày test, han, sua, xin: { luc, at, ld: lý do, hen: cô hẹn, tt: 'cho' | 'ok' | 'khong', toi: gia hạn tới } }
   Ở trang giáo viên: x.o = tên ô lớp đang bị khoá (lớp vừa lên khoá thì là tên khoá mới), '' = lớp đã kết khoá, không còn ô.
     PKHan.tt(x)                 'khoa' | 'cho' (đã gửi lý do, vẫn khoá) | 'mo' (đang gia hạn) | 'han' (chưa trễ, hoặc phiếu cần sửa)
     PKHan.the(hop, L, O)        các thẻ nhắc đầu trang giáo viên; O: { ten, buoi(x) ngày học tới, lam(x), nop(x), gui(x, gói) }
     PKHan.nhap(x, O)            khung nhập lý do
     PKHan.duyet(L, gui)         mục "Giáo viên xin gia hạn" ở Dashboard
     PKHan.dat(L), PKHan.lich()  hạn phiếu cho Lịch ghi chú (office/ghichu.js), đổi thì báo sự kiện "pkhan" */
(function () {
  var IMG = new URL('../theme/boo/', document.currentScript.src).href, TOI_THIEU = 11;
  var CSS = '.pkgh,.pkgh *,.pkgh-d,.pkgh-d *,.pkgh-x,.pkgh-x *,.pkgh-o,.pkgh-o *{box-sizing:border-box;min-width:0}.pkgh,.pkgh-d,.pkgh-x{font:600 16px/1.45 Nunito,system-ui,sans-serif;color:#22264A}:is(.pkgh,.pkgh-d,.pkgh-x) p{margin:0}:is(.pkgh,.pkgh-d,.pkgh-x) [hidden]{display:none!important}' +
    ':is(.pkgh,.pkgh-d,.pkgh-x) :is(h2,h3){font:800 24px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C;margin:0}' +
    ':is(.pkgh,.pkgh-d,.pkgh-x) button{font:800 16px/1.25 Nunito,system-ui,sans-serif;border:2px solid #33479C;border-radius:99px;background:#fff;color:#33479C;padding:8px 18px;min-height:44px;cursor:pointer;display:inline-block;text-align:center}:is(.pkgh,.pkgh-d,.pkgh-x) button:hover{background:#FFF1C2}:is(.pkgh,.pkgh-d,.pkgh-x) :is(button,textarea):focus-visible{outline:3px solid #F5931E;outline-offset:2px}:is(.pkgh,.pkgh-d,.pkgh-x) button:disabled{opacity:.55;cursor:default}' +
    '.pkgh{margin:14px 0;display:grid;gap:10px}.pkgh[hidden]{display:none}.pkgh-t{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 18px;align-items:center;border-radius:26px;padding:16px 22px;background:#C8102E;color:#fff}.pkgh-t>img{width:112px;height:100px;object-fit:contain;grid-row:1/3}.pkgh-t h3{color:inherit;font-size:clamp(20px,2.6vw,28px);text-wrap:balance}.pkgh-t p{margin-top:4px}.pkgh-n{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}' +
    '.pkgh-t.gon{padding:12px 22px}.pkgh-t.gon>img{width:64px;height:58px;margin:0 24px}.pkgh-t.gon h3{font-size:20px}' +
    '.pkgh .pkgh-t button{border-color:#fff;color:#C8102E}.pkgh .pkgh-t button.k{background:transparent;color:#fff}.pkgh .pkgh-t button.k:hover{background:#A00C24}.pkgh-t.cho{background:#33479C}.pkgh .pkgh-t.cho button{color:#33479C}.pkgh .pkgh-t.cho button.k{color:#fff}.pkgh .pkgh-t.cho button.k:hover{background:#1F2D6E}' +
    '.pkgh-t.mo{background:#DDF4EA;color:#22264A}.pkgh-t.mo h3{color:#00754F}.pkgh .pkgh-t.mo button{border-color:#00754F;color:#00754F}.pkgh-t.han{background:#FFE88A;color:#22264A}.pkgh .pkgh-t.han button{border-color:#33479C;color:#33479C}.pkgh .pkgh-t:is(.mo,.han) button:hover{background:#FFF6D2}' +
    '.pkgh-o{display:flex;gap:12px;align-items:center;background:#fff;border-radius:18px;padding:11px 14px;margin-top:8px;font:700 16px/1.35 Nunito,system-ui,sans-serif;color:#22264A}.pkgh-o svg{flex:none;width:36px;height:40px;color:#C8102E}.pkgh-o b{display:block;font-weight:800;color:#C8102E}.pkgh-o.cho svg,.pkgh-o.cho b{color:#33479C}.pkgh-o.mo svg,.pkgh-o.mo b{color:#00754F}.cam .cc:has(.pkgh-o.k){background:#ECECF0!important;border:3px solid #C8102E!important}.cc:has(.pkgh-o.k) :is(h3,.ln b){color:#63677F}.cc .pill.pkgh-m{width:100%;background:#C8102E;border-color:#C8102E;color:#fff}.cc .pill.pkgh-m:hover{background:#A00C24}.cc .pill.pkgh-m:disabled{background:#DEDFE8;border-color:#DEDFE8;color:#5B5F78;cursor:not-allowed}' +
    '.pkgh-d{border:0;border-radius:28px;padding:0;width:min(640px,calc(100vw - 20px));max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px);overflow:auto;background:#fff;box-shadow:0 16px 50px #22264a66}.pkgh-d::backdrop{background:#22264ab0}.pkgh-dd{background:#C8102E;display:flex;gap:16px;align-items:center;padding:14px 24px}.pkgh-dd img{width:92px;height:84px;object-fit:contain;flex:none}.pkgh-d .pkgh-dd h2{color:#fff;text-wrap:balance}.pkgh-d form{padding:18px 24px 22px;display:grid;gap:16px;margin:0}.pkgh-lb{display:block;font:800 19px/1.3 "Baloo 2",Nunito,sans-serif;color:#33479C;margin-bottom:6px}' +
    '.pkgh-d textarea{display:block;width:100%;min-height:100px;font:600 17px/1.45 Nunito,system-ui,sans-serif;color:#22264A;background:#fff;border:2px solid #9AA3CC;border-radius:16px;padding:12px 14px;resize:vertical}.pkgh-dm{display:flex;align-items:center;gap:12px;margin-top:8px;font-weight:800;color:#C8102E}.pkgh-dm i{flex:1;height:10px;border-radius:9px;background:linear-gradient(currentColor,currentColor) 0/var(--p,0%) 100% no-repeat #ECECF3}.pkgh-dm.du{color:#00754F}' +
    '.pkgh-ng{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:6px}:is(.pkgh-d,.pkgh-x) .pkgh-ng button{display:block;border-color:#C5CBE4;color:#22264A;border-radius:14px;padding:7px 0;min-height:60px;line-height:1.15}.pkgh-ng span{display:block;font-size:14px;color:#555A7C}:is(.pkgh-d,.pkgh-x) .pkgh-ng button[aria-pressed=true]{background:#33479C;border-color:#33479C;color:#fff}.pkgh-ng button[aria-pressed=true] span{color:#fff}.pkgh-e{color:#C8102E;font-weight:800}.pkgh-e:empty{display:none}.pkgh-d .pkgh-n,.pkgh-x .pkgh-n{margin:0}.pkgh-d .pkgh-n button{flex:1 1 200px}.pkgh-d button.r{background:#C8102E;border-color:#C8102E;color:#fff}.pkgh-d button.r:hover{background:#A00C24}' +
    '.pkgh-x{background:#fff;border:2px solid #F2E3A6;border-radius:20px;padding:14px 18px;margin-bottom:16px}.pkgh-x h2 i{font:800 16px/1 Nunito,sans-serif;background:#C8102E;color:#fff;border-radius:99px;padding:6px 11px;margin-left:8px;vertical-align:3px}.pkgh-r{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,400px);gap:12px 28px;padding:14px 0;border-top:2px solid #F2E3A6}.pkgh-x h2+.pkgh-r{border:0}.pkgh-r h3{font-size:21px}.pkgh-r b{color:#C8102E}.pkgh-r blockquote{margin:9px 0 0;background:#FFF3C4;border-radius:6px 20px 20px 20px;padding:11px 16px;font-size:17px;overflow-wrap:anywhere}.pkgh-r .pkgh-ng{margin:7px 0 12px}.pkgh-r .pkgh-n button{flex:1 1 130px}.pkgh-x button.g{background:#00754F;border-color:#00754F;color:#fff}.pkgh-x button.g:hover{background:#005C3E}' +
    '@media(max-width:760px){.pkgh-t{grid-template-columns:76px minmax(0,1fr);padding:14px 16px;gap:8px 12px}.pkgh-t>img{width:76px;height:70px;grid-row:auto}.pkgh-t.gon>img{width:56px;margin:0 10px}.pkgh-t .pkgh-n{grid-column:1/3;margin:0}.pkgh-t .pkgh-n button{flex:1 1 120px}.pkgh-dd{padding:12px 16px}.pkgh-dd img{width:70px;height:64px}.pkgh-d .pkgh-dd h2{font-size:20px}.pkgh-d form{padding:14px 16px 18px}.pkgh-d .pkgh-n button{flex-basis:130px}.pkgh-ng{grid-template-columns:repeat(4,minmax(0,1fr))}.pkgh-r{grid-template-columns:minmax(0,1fr)}.pkgh-x{padding:12px 14px}.pnp:has(.pnp-m.xem) .pkgh-x{display:none}}@media print{.pkgh,.pkgh-d{display:none!important}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); }); return e; }
  function css() { if (!document.getElementById('pkgh-css')) { var s = el('style', { id: 'pkgh-css' }); s.textContent = CSS; document.head.append(s); } }
  function boo(n) { return el('img', { src: IMG + n + '.png', alt: '' }); }
  function nut(t, f, c) { return el('button', { type: 'button', class: c || null, onclick: f }, [t]); }
  var THU = ['Chủ nhật', 'thứ 2', 'thứ 3', 'thứ 4', 'thứ 5', 'thứ 6', 'thứ 7'], TH = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function D(s) { var p = String(s).slice(0, 10).split('-'); return new Date(+p[0], p[1] - 1, +p[2]); }
  function cong(s, n) { var d = D(s); d.setDate(d.getDate() + n); return iso(d); }
  function nay() { return iso(new Date()); }
  function dm(s) { var d = D(s); return d.getDate() + '/' + (d.getMonth() + 1); }
  function ngay(s) { return (s === nay() ? 'hôm nay' : THU[D(s).getDay()]) + ' ' + dm(s); }
  function tre(x) { return Math.round((D(nay()) - D(x.han)) / 864e5); }
  function dem(s) { return (String(s).normalize('NFC').match(/[\p{L}\p{N}]+/gu) || []).length; }
  function goi(g) { return String(g || 'Cô').replace('.', ''); }
  function tt(x) {
    if (x.sua || x.han >= nay()) return 'han'; var q = x.xin;
    return q && q.tt === 'ok' && q.toi >= nay() ? 'mo' : q && q.tt === 'cho' ? 'cho' : 'khoa';
  }
  function khoa(x) { var t = tt(x); return t === 'khoa' || t === 'cho'; }

  /* ---------- giáo viên ---------- */
  function loi(x, O) {
    var b = O.buoi(x), t = goi(O.ten) + ' ơi, làm phiếu nhận xét lớp ' + x.lop;
    return t + (tt(x) === 'han' && x.han > nay() ? ' trước ' + dm(x.han) : '') + (b ? ' để ' + (b === nay() ? 'hôm nay' : THU[D(b).getDay()]) + ' mở được ô lớp' + (x.o && x.o !== x.lop ? ' ' + x.o : '') + ' nhé!' : ' nhé!');
  }
  function mot(x, O, gon) {
    var t = tt(x), q = x.xin || {}, h, p = '', b = [nut('Làm phiếu', function () { O.lam(x); })], n = tre(x);
    var nop = nut('Nộp phiếu', function () { O.nop(x); }, 'k'); nop.title = 'Bấm khi đã viết xong phiếu cả lớp';
    if (t === 'khoa') {
      h = loi(x, O); p = q.tt === 'khong' ? 'Dashboard chưa đồng ý gia hạn. ' + goi(O.ten) + ' làm phiếu ngay, hoặc gửi lại lý do.' : q.tt === 'ok' ? 'Đã qua ngày gia hạn ' + dm(q.toi) + ' nên ô lớp khoá lại.' : 'Hạn nộp là ' + dm(x.han) + ', đã trễ ' + n + ' ngày.' + (x.o ? ' Ô lớp ' + x.o + ' đang khoá.' : '');
      b.push(nut('Nhập lý do, xin gia hạn', function () { nhap(x, O); }, 'k'));
    } else if (t === 'cho') { h = 'Đã gửi lý do lớp ' + x.lop + '. Chờ Dashboard mở ô lớp nhé!'; p = goi(O.ten) + ' hẹn xong ' + ngay(q.hen) + '. Nộp phiếu sớm hơn thì ô lớp mở ngay.'; b.push(nut('Sửa lý do', function () { nhap(x, O); }, 'k')); }
    else if (t === 'mo') { h = 'Ô lớp ' + (x.o || x.lop) + ' đã mở, gia hạn tới hết ' + ngay(q.toi); p = 'Qua ngày này mà chưa nộp phiếu thì ô lớp khoá lại.'; }
    else if (x.thieu || x.sua) { h = 'Phiếu lớp ' + x.lop + ' cần bổ sung, ' + goi(O.ten) + ' sửa giúp Boo nhé!'; p = x.thieu ? 'Cần bổ sung: ' + x.thieu : ''; }
    else { h = loi(x, O); if (x.han === nay()) p = 'Hôm nay là ngày cuối nộp phiếu.'; }
    b.push(nop);
    return el('section', { class: 'pkgh-t ' + t + (gon || t === 'han' ? ' gon' : ''), role: t === 'khoa' ? 'alert' : null }, [boo({ khoa: 'cry', cho: 'thinking', mo: 'tick', han: 'write' }[t]), el('div', {}, [el('h3', {}, [h]), p ? el('p', {}, [p]) : null]), el('div', { class: 'pkgh-n' }, b)]);
  }
  function the(hop, L, O) {
    css(); hop.className = 'pkgh'; hop.hidden = !L.length; var n = 0;
    var kieu = JSON.stringify([nay(), O.ten, L.map(function (x) { return [x.lop, x.last, x.han, x.sua, x.thieu, x.xin]; })]);
    if (hop.dataset.kieu === kieu) return; hop.dataset.kieu = kieu;
    hop.replaceChildren.apply(hop, L.slice().sort(function (a, b) { return a.han < b.han ? -1 : a.han > b.han ? 1 : 0; }).map(function (x) { return mot(x, O, khoa(x) && n++ > 0); }));   /* thẻ đỏ đầu tiên to, các thẻ sau gọn */
  }
  /* 7 ngày để chọn, từ hôm nay */
  function chon(v, doi) {
    var g = el('div', { class: 'pkgh-ng', role: 'group', 'aria-label': 'Chọn ngày' }), ds = [0, 1, 2, 3, 4, 5, 6].map(function (n) { return cong(nay(), n); }); if (v && v > ds[6]) ds[6] = v;
    ds.forEach(function (s, i) { g.append(el('button', { type: 'button', 'aria-pressed': String(s === v), 'aria-label': ngay(s), onclick: function () { [].forEach.call(g.children, function (y) { y.setAttribute('aria-pressed', String(y === this)); }, this); doi(s); } }, [dm(s), el('span', {}, [i ? TH[D(s).getDay()] : 'nay'])])); });
    return g;
  }
  function nhap(x, O) {
    css(); var K = 'pk-lydo|' + x.lop + '|' + x.last, q = x.xin && x.xin.tt === 'cho' ? x.xin : {}, hen = q.hen >= nay() ? q.hen : '', cu = ''; try { cu = sessionStorage.getItem(K) || ''; } catch (e) {}
    var o = el('textarea', { id: 'pkgh-ld', maxlength: 500, placeholder: 'Viết rõ vì sao chưa xong và còn mấy bé' }), d = el('div', { class: 'pkgh-dm', role: 'status' }), er = el('p', { class: 'pkgh-e', role: 'alert' }), ok = el('button', { type: 'submit', class: 'r' }, ['Gửi Dashboard']);
    o.value = cu || q.ld || '';
    function soi() { var n = dem(o.value); d.classList.toggle('du', n >= TOI_THIEU); d.style.setProperty('--p', Math.min(100, n / TOI_THIEU * 100) + '%'); d.replaceChildren(el('i'), n >= TOI_THIEU ? 'Đủ rồi, ' + n + ' từ' : n + ' từ, cần thêm ' + (TOI_THIEU - n) + ' từ'); }
    o.oninput = function () { er.textContent = ''; try { sessionStorage.setItem(K, o.value); } catch (e) {} soi(); }; soi();
    var dl = el('dialog', { class: 'pkgh-d', 'aria-labelledby': 'pkgh-h' }, [el('div', { class: 'pkgh-dd' }, [boo('cry'), el('h2', { id: 'pkgh-h' }, [loi(x, O)])]), el('form', { novalidate: '', onsubmit: gui }, [
      el('p', {}, ['Phiếu trễ ' + tre(x) + ' ngày. Nhập đủ hai mục dưới đây, Dashboard xem rồi ' + (x.o ? 'mở lại ô lớp ' + x.o : 'gia hạn') + '.']),
      el('div', {}, [el('label', { class: 'pkgh-lb', for: 'pkgh-ld' }, ['Lý do trễ (trên 10 từ)']), o, d]), el('div', {}, [el('p', { class: 'pkgh-lb' }, ['Ngày sẽ nộp đủ phiếu']), chon(hen, function (s) { hen = s; er.textContent = ''; })]), er,
      el('div', { class: 'pkgh-n' }, [ok, nut('Để sau, lớp vẫn khoá', function () { dl.close(); })])])]);
    function gui(e) {
      e.preventDefault(); if (ok.disabled) return; var n = dem(o.value);
      if (n < TOI_THIEU || !hen) { er.textContent = [n < TOI_THIEU ? 'Lý do cần thêm ' + (TOI_THIEU - n) + ' từ.' : '', hen ? '' : 'Chọn ngày sẽ nộp đủ phiếu.'].join(' ').trim(); if (n < TOI_THIEU) o.focus(); return; }
      ok.disabled = true; ok.textContent = 'Boo đang gửi…';
      O.gui(x, { ld: o.value.trim(), hen: hen }).then(function () { try { sessionStorage.removeItem(K); } catch (e) {} dl.close(); }, function (m) { ok.disabled = false; ok.textContent = 'Gửi Dashboard'; er.textContent = typeof m === 'string' && m || 'Chưa gửi được. Cô kiểm tra mạng rồi bấm lại nhé.'; });
    }
    dl.addEventListener('close', function () { dl.remove(); }); document.body.append(dl); dl.showModal(); o.focus();
  }
  /* trong ô lớp: ổ khoá và trạng thái; k = nút lesson plan bị thay */
  function o(x) {
    css(); var t = tt(x), q = x.xin || {}; if (t === 'han') return null; var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 40 44'); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<path d="M11 20v-7a9 9 0 0 1 ' + (t === 'mo' ? '17-4' : '18 0v7') + '" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><rect x="4" y="19" width="32" height="23" rx="7" fill="currentColor"/><circle cx="20" cy="30.5" r="3.6" fill="#fff"/>';
    return el('div', { class: 'pkgh-o ' + t + (t === 'mo' ? '' : ' k') }, [s, el('span', {}, t === 'mo' ? [el('b', {}, ['Đã mở']), 'Hẹn nộp phiếu ' + ngay(q.toi)] : t === 'cho' ? [el('b', {}, ['Chờ Dashboard mở']), 'Lý do đã gửi'] : [el('b', {}, ['Ô lớp đang khoá']), 'Phiếu nhận xét trễ ' + tre(x) + ' ngày'])]);
  }

  /* ---------- Dashboard ---------- */
  var giu = {};   /* ngày đang chọn của từng lần gửi, giữ khi danh sách tải lại */
  function duyet(L, gui) {
    css(); L = L.filter(function (x) { return tt(x) === 'cho'; }); var h = el('section', { class: 'pkgh-x', hidden: L.length ? null : '' }, [el('h2', {}, ['Giáo viên xin gia hạn', el('i', {}, [L.length])])]);
    L.forEach(function (x) {
      var q = x.xin, k = x.lop + '|' + q.luc, er = el('p', { class: 'pkgh-e', role: 'alert' }), toi = giu[k] || (q.hen >= nay() ? q.hen : nay());
      function bam(ok) { return function () { [a, b].forEach(function (y) { y.disabled = true; }); er.textContent = ''; gui(x, { ok: ok, toi: toi, luc: q.luc }).catch(function (e) { a.disabled = b.disabled = false; er.textContent = e; }); }; }
      var a = nut('Gia hạn và mở lớp', bam(1), 'g'), b = nut('Chưa đồng ý', bam(0));
      h.append(el('div', { class: 'pkgh-r' }, [el('div', {}, [el('h3', {}, [x.lop + ' · ' + goi(x.gv)]), el('p', {}, ['Hạn nộp ' + dm(x.han) + ', ', el('b', {}, ['trễ ' + tre(x) + ' ngày'])]), el('blockquote', {}, [q.ld])]),
        el('div', {}, [el('p', {}, ['Cô hẹn xong ' + ngay(q.hen) + '. Gia hạn tới:']), chon(toi, function (s) { toi = giu[k] = s; }), er, el('div', { class: 'pkgh-n' }, [a, b])])]));
    });
    return h;
  }
  /* dòng nhỏ dưới tên lớp trong danh sách "Cô chưa nộp" */
  function chu(x) { var t = tt(x), q = x.xin || {}; return t === 'mo' ? 'Đã gia hạn tới ' + dm(q.toi) : t === 'cho' ? 'Đang khoá, chờ Dashboard gia hạn' : t === 'khoa' ? 'Đang khoá, ' + (q.tt === 'khong' ? 'chưa đồng ý gia hạn' : q.tt === 'ok' ? 'qua ngày gia hạn ' + dm(q.toi) : 'cô chưa nhập lý do') : ''; }

  /* ---------- Lịch ghi chú: chỉ xem, tự có và tự mất theo phiếu ---------- */
  var DS = [], cuDs = '[]', nhieu = false;
  function dat(L, moi) { var s = JSON.stringify(L.map(function (x) { return [x.lop, x.gv, x.last, x.han, x.sua, x.xin]; })); nhieu = !!moi; DS = L; if (s !== cuDs) { cuDs = s; document.dispatchEvent(new CustomEvent('pkhan')); } }
  function lich() {
    var R = []; DS.forEach(function (x) {
      var t = tt(x), q = x.xin || {}, ten = x.lop + (nhieu ? ' · ' + goi(x.gv) : ''), them = function (d, k, c) { R.push({ id: 'pnx', c: 'pnx', k: k, t: c + ' ' + ten, d: d, rep: '0', pre: 0, by: '', to: [], chu: 0, tu: d, skip: [], off: [], px: x }); };
      if (t === 'mo') { them(x.han, 'cu', 'Hạn cũ phiếu'); them(q.toi, 'moi', 'Hạn mới phiếu'); }
      else if (t === 'cho') { them(x.han, 'tre', 'Trễ phiếu'); them(q.hen, 'hen', 'Cô hẹn nộp phiếu'); }
      else if (t === 'khoa') them(q.tt === 'ok' ? q.toi : x.han, 'tre', 'Trễ phiếu'); else them(x.han, '', 'Hạn phiếu');
    });
    return R;
  }
  window.PKHan = { tt: tt, khoa: khoa, the: the, nhap: nhap, o: o, duyet: duyet, chu: chu, dat: dat, lich: lich, ngay: ngay, dm: dm };
})();
