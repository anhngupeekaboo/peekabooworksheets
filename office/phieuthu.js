/* 🖨 IN PHIẾU THU: A5 ngang, đầu vàng có Boo, logo Peekaboo chìm giữa trang. Mở từ nút hiện ra sau khi ghi thu (thẻ của bé ở office/center.js, phiếu Thu - Chi ở office/chiphi.js).
   PKThu.nut(o) → nút "🖨 In phiếu thu"; PKThu.mo(o) mở phiếu, sửa được mọi ô trước khi in.
   o = { so, ngay: 'yyyy-mm-dd', be, lop, gv, nguoi, cach, mon: [{ nd, tien }], con: số còn lại (null: không in dòng này), nhap: người thu }
   Sửa ở đây chỉ đổi tờ giấy, không đổi sổ KHOAN THU. In đi qua mật khẩu của assign/print-lock.js. */
(function () {
  var ROOT = (document.currentScript.src || '').replace(/office\/[^\/]*$/, ''), SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  var CSS = '.pkpt{border:0;border-radius:20px;padding:16px;width:min(1180px,calc(100vw - 16px));max-height:calc(100dvh - 16px);overflow:auto;box-sizing:border-box;background:#fff;color:#22264A;font:700 15px/1.4 Nunito,sans-serif}.pkpt::backdrop{background:rgba(31,45,110,.6)}' +
    '.pkpt-b{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between;margin:0 0 12px}.pkpt-b h3{margin:0;font:800 21px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C}.pkpt-b div{display:flex;gap:8px}.pkpt button{border:2px solid #33479C;background:#33479C;color:#fff;border-radius:14px;min-height:44px;padding:0 16px;font:900 15px Nunito,sans-serif;cursor:pointer}.pkpt button.pt-g{background:#fff;color:#33479C}.pkpt button:disabled{opacity:.55}.pkpt button:focus-visible,.pkpt :is(input,select):focus-visible{outline:3px solid #0984e3;outline-offset:2px}' +
    '.pkpt-2{display:grid;grid-template-columns:330px minmax(0,1fr);gap:18px;align-items:start}.pkpt-k{overflow:hidden;border:1px solid #c9cde0;position:sticky;top:0}.pkpt-f{display:grid;grid-template-columns:1fr 1fr;gap:9px 10px;margin:0}.pkpt-f label{display:block;min-width:0;font-size:14px;color:#5B5F80}.pkpt-f .pt-w{grid-column:1/-1}.pkpt-f :is(input,select){display:block;box-sizing:border-box;width:100%;min-width:0;height:42px;margin:2px 0 0;padding:0 10px;border:2px solid #C9CEE3;border-radius:12px;background:#fff;color:#22264A;font:800 16px Nunito,sans-serif}' +
    '.pkpt-m{display:grid;grid-template-columns:minmax(0,1fr) 112px 44px;gap:6px;margin:0 0 6px}.pkpt-m button{padding:0}.pkpt-m .pt-n{text-align:right}.pkpt-n{margin:0;font-size:14px;color:#5B5F80}' +
    '.pkpt-t,.pkpt-t *{box-sizing:border-box}.pkpt-t{position:relative;overflow:hidden;width:210mm;height:147.6mm;padding:0 11mm;background:#fff;color:#22264A;font:400 11.5pt/1.4 Nunito,sans-serif;print-color-adjust:exact;-webkit-print-color-adjust:exact}.pkpt-t b{font-weight:800}.pkpt-t .pt-h{margin:0 -11mm;background:#FFDF5A;height:27mm;padding:0 11mm;display:flex;align-items:center;justify-content:space-between}.pkpt-t .pt-h img{height:13mm;width:auto}.pkpt-t .pt-h strong{display:block;font:800 27pt/1 "Baloo 2",Nunito,sans-serif;color:#33479C;text-align:right}.pkpt-t .pt-h span{display:block;text-align:right;font-weight:700;font-size:10.5pt}' +
    '.pkpt-t .pt-i{display:grid;grid-template-columns:1fr 1fr;gap:1.2mm 8mm;margin:4.5mm 0 3mm}.pkpt-t .pt-i div{display:flex;min-width:0}.pkpt-t .pt-i span{color:#5B5F80;width:25mm;flex:none}.pkpt-t .pt-i b{min-width:0;overflow-wrap:anywhere}.pkpt-t .pt-m div{display:flex;justify-content:space-between;gap:6mm;padding:1.4mm 0;border-bottom:.3mm solid #dfe2f0}.pkpt-t .pt-m span:last-child{white-space:nowrap}.pkpt-t.pt-d .pt-m{font-size:10pt}.pkpt-t.pt-d .pt-m div{padding:.3mm 0;line-height:1.2}.pkpt-t.pt-d .pt-i{margin:3mm 0 1.5mm}.pkpt-t.pt-d .pt-t{margin-top:2.5mm}' +
    '.pkpt-t .pt-t{display:flex;justify-content:space-between;align-items:center;gap:6mm;margin-top:3.5mm;background:#33479C;color:#fff;border-radius:4mm;padding:2.2mm 5mm}.pkpt-t .pt-t strong{font:800 21pt/1.1 "Baloo 2",Nunito,sans-serif;white-space:nowrap}.pkpt-t .pt-t small{display:block;font-size:10.5pt}.pkpt-t .pt-c{display:flex;justify-content:space-between;gap:6mm;margin-top:2mm;font-weight:700;min-height:5mm}' +
    '.pkpt-t .pt-k{position:absolute;left:11mm;right:53mm;bottom:10mm;height:31mm;display:flex;gap:12mm;text-align:center}.pkpt-t.pt-d .pt-k{height:25mm}.pkpt-t .pt-k div{flex:1;display:flex;flex-direction:column}.pkpt-t .pt-k small{font-size:9.5pt;color:#5B5F80}.pkpt-t .pt-k span{margin-top:auto}.pkpt-t .pt-boo{position:absolute;right:11mm;bottom:11mm;height:29mm;width:auto}.pkpt-t .pt-f{position:absolute;left:0;right:0;bottom:0;height:8mm;background:#FFF3C0;font-size:9.5pt;font-weight:700;display:flex;justify-content:space-between;align-items:center;padding:0 11mm}' +
    '.pkpt-t img.wm{display:block!important;position:absolute;left:50%;top:54%;width:62%;max-width:none;height:auto;opacity:.1;transform:translate(-50%,-50%) rotate(-14deg);pointer-events:none;z-index:3}' +
    '@media(max-width:860px){.pkpt-2{grid-template-columns:minmax(0,1fr)}.pkpt-k{position:static;order:-1}}' +
    '@media print{@page{size:210mm 148mm;margin:0}body.pkpt-on>*:not(.pkpt){display:none!important}body.pkpt-on{background:#fff!important;margin:0!important;padding:0!important}html:has(body.pkpt-on)>img.pk-wm.pk-wm{display:none!important}.pkpt{position:static!important;display:block!important;width:auto;max-width:none;max-height:none;margin:0;padding:0;overflow:visible;border-radius:0}.pkpt-b,.pkpt-f{display:none!important}.pkpt-2{display:block}.pkpt-k{border:0;overflow:visible;position:static}.pkpt-t{zoom:1!important}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (a[x] != null) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { if (c != null) e.append(c); }); return e; }
  function tienVn(n) { return (+n || 0).toLocaleString('vi-VN'); }
  function so(i) { return +i.value.replace(/\D/g, '') || 0; }
  function ngayVn(s) { return s ? s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4) : ''; }

  /* số tiền bằng chữ */
  function baSo(n, du) {
    var t = Math.floor(n / 100), c = Math.floor(n % 100 / 10), d = n % 10, a = [];
    if (t || du) a.push(SO[t], 'trăm');
    if (c > 1) a.push(SO[c], 'mươi'); else if (c) a.push('mười'); else if (d && (t || du)) a.push('lẻ');
    if (d) a.push(d === 1 && c > 1 ? 'mốt' : d === 5 && c ? 'lăm' : SO[d]);
    return a.join(' ');
  }
  function chu(n) {
    if (!n) return 'Không đồng';
    var U = ['', 'nghìn', 'triệu', 'tỷ'], g = [], a = []; while (n) { g.push(n % 1000); n = Math.floor(n / 1000); }
    for (var i = g.length - 1; i >= 0; i--) if (g[i]) a.push(baSo(g[i], i < g.length - 1), U[i]);
    var s = a.filter(Boolean).join(' ') + ' đồng'; return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function mo(o) {
    var inp = function (v, a) { return el('input', Object.assign({ autocomplete: 'off', value: v == null ? '' : v }, a)); }, nhan = function (t, i, w) { return el('label', w ? { class: 'pt-w' } : {}, [t, i]); };
    var oTien = function (v, a) { var i = inp(v == null ? '' : tienVn(v), Object.assign({ inputmode: 'numeric' }, a)); i.addEventListener('input', function () { var k = i.value.replace(/\D/g, '').slice(0, 9); i.value = k ? tienVn(k) : ''; }); return i; };
    var I = { so: inp(o.so, { maxlength: 12 }), ngay: inp(o.ngay, { type: 'date' }), be: inp(o.be, { maxlength: 60 }), lop: inp([o.lop, o.gv].filter(Boolean).join(' · '), { maxlength: 60 }), nguoi: inp(o.nguoi, { maxlength: 60 }),
      cach: el('select', {}, ['', 'Tiền mặt', 'Chuyển khoản'].map(function (t) { return el('option', { value: t }, [t || 'Để trống']); })), con: oTien(o.con == null ? null : Math.max(0, o.con)), ghi: inp(o.con != null && o.con <= 0 ? 'Bé đã đóng đủ học phí' : '', { maxlength: 60 }), nhap: inp(o.nhap, { maxlength: 40 }) };
    I.cach.value = o.cach || '';
    var M = o.mon.map(function (m) { return { nd: m.nd, tien: m.tien }; }), dm = el('div', { class: 'pt-w' }), them = el('button', { type: 'button', class: 'pt-g pt-w' }, ['＋ Thêm dòng']);
    var f = el('form', { class: 'pkpt-f', novalidate: '' }, [nhan('Số phiếu', I.so), nhan('Ngày', I.ngay), nhan('Học sinh', I.be, 1), nhan('Lớp', I.lop, 1), nhan('Người nộp', I.nguoi), nhan('Cách nộp', I.cach), dm, them, nhan('Còn lại', I.con), nhan('Người thu tiền', I.nhap), nhan('Lời ghi thêm', I.ghi, 1), el('p', { class: 'pkpt-n pt-w' }, ['Sửa ở đây chỉ đổi tờ phiếu in, sổ KHOAN THU giữ nguyên.'])]);
    f.onsubmit = function (e) { e.preventDefault(); };
    function veMon() {
      dm.textContent = ''; dm.append(el('div', {}, ['Nội dung và số tiền']));
      M.forEach(function (m, i) {
        var a = inp(m.nd, { maxlength: 80, 'aria-label': 'Nội dung ' + (i + 1) }), b = oTien(m.tien, { class: 'pt-n', 'aria-label': 'Số tiền ' + (i + 1) }), x = el('button', { type: 'button', class: 'pt-g', 'aria-label': 'Bỏ dòng ' + (i + 1) }, ['✕']);
        a.addEventListener('input', function () { m.nd = a.value; }); b.addEventListener('input', function () { m.tien = so(b); }); x.disabled = M.length < 2; x.onclick = function () { M.splice(i, 1); veMon(); ve(); };
        dm.append(el('div', { class: 'pkpt-m' }, [a, b, x]));
      });
      them.hidden = M.length >= 6;
    }
    them.onclick = function () { M.push({ nd: '', tien: null }); veMon(); ve(); dm.lastChild.firstChild.focus(); };

    var logo = el('img', { class: 'wm', src: ROOT + 'superkids/assets/logo.png', alt: '' }), dau = el('img', { src: ROOT + 'superkids/assets/logo.png', alt: 'Peekaboo English Center' }), boo = el('img', { class: 'pt-boo', src: ROOT + 'theme/boo/love.png', alt: '' });
    var t = el('div', { class: 'pkpt-t' }), k = el('div', { class: 'pkpt-k' }, [t]);
    function ve() {
      var v = function (x) { return I[x].value.trim(); }, L = M.filter(function (m) { return m.nd.trim() || m.tien; }), tong = L.reduce(function (s, m) { return s + (m.tien || 0); }, 0), dong = function (a, b) { return el('div', {}, [el('span', {}, [a]), el('b', {}, [b])]); };
      t.className = 'pkpt-t' + (L.length > 2 ? ' pt-d' : ''); t.textContent = '';
      t.append(el('div', { class: 'pt-h' }, [dau, el('div', {}, [el('strong', {}, ['PHIẾU THU']), el('span', {}, [[v('so') && 'Số ' + v('so'), v('ngay') && 'Ngày ' + ngayVn(v('ngay'))].filter(Boolean).join(' · ')])])]),
        el('div', { class: 'pt-i' }, [dong('Học sinh', v('be')), dong('Người nộp', v('nguoi')), dong('Lớp', v('lop')), dong('Cách nộp', v('cach'))]),
        el('div', { class: 'pt-m' }, L.map(function (m) { return el('div', {}, [el('span', {}, [m.nd]), el('span', {}, [tienVn(m.tien) + ' đ'])]); })),
        el('div', { class: 'pt-t' }, [el('div', {}, ['Đã thu lần này', el('small', {}, [chu(tong)])]), el('strong', {}, [tienVn(tong) + ' đ'])]),
        el('div', { class: 'pt-c' }, [el('span', {}, [v('con') ? 'Còn lại: ' + v('con') + ' đ' : '']), el('span', {}, [v('ghi')])]),
        el('div', { class: 'pt-k' }, [['Người nộp tiền', ''], ['Người thu tiền', v('nhap')]].map(function (x) { return el('div', {}, [el('b', {}, [x[0]]), el('small', {}, ['(Ký, ghi rõ họ tên)']), el('span', {}, [x[1]])]); })),
        boo, el('div', { class: 'pt-f' }, [el('span', {}, ['85 Hoàng Hoa Thám, P Phú Lợi, TP HCM · Hotline 0888 545 159']), el('span', {}, ['Cảm ơn phụ huynh!'])]), logo);
      /* nội dung dài phải xuống dòng: thu nhỏ chữ phần nội dung cho vừa tờ */
      var m = t.querySelector('.pt-m'), c = t.querySelector('.pt-c'), ky = t.querySelector('.pt-k'); for (var z = 10; z > 6 && c.getBoundingClientRect().bottom > ky.getBoundingClientRect().top; z -= .5) m.style.fontSize = z + 'pt';
    }
    f.addEventListener('input', ve); f.addEventListener('change', ve); veMon(); ve();

    var st = el('style', {}, [CSS]), inn = el('button', { type: 'button' }, ['🖨 In / tải PDF']), dong = el('button', { type: 'button', class: 'pt-g' }, ['Đóng']), ten = document.title;
    var d = el('dialog', { class: 'pkpt', 'aria-label': 'Phiếu thu của ' + o.be }, [el('div', { class: 'pkpt-b' }, [el('h3', {}, ['Phiếu thu · A5 ngang']), el('div', {}, [inn, dong])]), el('div', { class: 'pkpt-2' }, [f, k])]);
    function vua() { t.style.zoom = k.clientWidth / (210 * 96 / 25.4); }
    /* chờ logo chìm và chữ tải xong rồi mới in, không để bản in thiếu logo */
    inn.onclick = function () {
      inn.disabled = true;
      Promise.all([logo, dau, boo].map(function (i) { return i.decode(); }).concat(document.fonts ? document.fonts.ready : 0)).then(function () { inn.disabled = false; inn.textContent = '🖨 In / tải PDF'; document.title = ['Phieu-thu', I.so.value.trim(), I.be.value.trim()].filter(Boolean).join('-').replace(/[\s\/\\:]+/g, '-'); window.print(); },
        function () { inn.disabled = false; [logo, dau, boo].forEach(function (i) { i.src = i.src.split('?')[0] + '?r=' + Date.now(); }); inn.textContent = 'Logo chưa tải xong, bấm in lại'; });
    };
    dong.onclick = function () { d.close(); };
    d.addEventListener('close', function (e) { if (e.target !== d) return; removeEventListener('resize', vua); document.title = ten; document.body.classList.remove('pkpt-on'); d.remove(); st.remove(); });
    document.head.append(st); document.body.append(d); document.body.classList.add('pkpt-on'); d.showModal(); vua(); ve(); addEventListener('resize', vua);
  }
  function nut(o) {
    var b = el('button', { type: 'button', style: 'all:unset;box-sizing:border-box;cursor:pointer;display:block;width:fit-content;margin:8px 0 0;background:#FFDF5A;border:2px solid #33479C;color:#1f2a5a;border-radius:16px;padding:9px 18px;font:900 16px Nunito,sans-serif' }, ['🖨 In phiếu thu']);
    b.onfocus = function () { if (b.matches(':focus-visible')) b.style.outline = '3px solid #0984e3'; }; b.onblur = function () { b.style.outline = ''; };
    b.onclick = function () { mo(o); }; return b;
  }
  window.PKThu = { mo: mo, nut: nut, chu: chu };
})();
