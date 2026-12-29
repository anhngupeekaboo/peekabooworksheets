/* 🎁 Quà của bé (Văn phòng và Dashboard): danh sách nhận quà theo ca học, lượt đang chờ mở, quà đã phát, kho quà và nút Cho quay.
   Dữ liệu: assign/apps-script.gs (qua_ds, qua_phat, qua_kho, qua_cho). Trang của bé: assign/qua.js. Ảnh: theme/qua/<mã>.webp.
   PKQV.mount(root, { EP, u, p }): mỗi lần mở mục này thì tải lại. */
(function () {
  var GOC = new URL('../', document.currentScript.src).href, THU = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  var LOAI = { ws: ['Xong bài, từ 90%', '1'], vid: ['Xong bài và có video', '1, 2'], tuan: ['Vinh danh tuần', '2, 3'], thang: ['Vinh danh tháng', '3, 4'], quy: ['Vinh danh quý', '4'], boo: ['Nuôi lớn một Boo', '2, 3'] };
  var KIEU = '.qv{padding-top:18px;color:#22264A;font-size:16px;line-height:1.45;text-align:left}.qv *{box-sizing:border-box;min-width:0}.qv h2{font-size:30px;line-height:1.15;margin:0}.qv h3{font-size:20px;line-height:1.2;margin:0;color:#33479C}.qv p{margin:4px 0;color:#5B5F80;font-weight:600;font-size:15px}.qv-d{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.qv-d h2{margin-right:auto}.qv .loi{color:#B3261E;font-weight:800}' +
    '.qv button{font:800 15px/1.2 Nunito,sans-serif;min-height:44px;border-radius:999px;border:2px solid #33479C;background:#fff;color:#33479C;padding:6px 16px;cursor:pointer;margin:0}.qv button:hover{background:#FFF1C2}.qv button:disabled{opacity:.55;cursor:default}.qv button.s,.qv button[aria-pressed=true]{background:#33479C;color:#fff}.qv button.c{background:#C2410C;border-color:#C2410C;color:#fff}.qv button.c:hover{background:#9A330A}.qv button.u{border:0;background:none;text-decoration:underline;padding:6px 8px}.qv :focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.qv-m{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}.qv-b{background:#fff;border:2px solid #F2E3A6;border-radius:22px;padding:14px 18px;margin:0 0 14px}.qv-r{display:grid;grid-template-columns:62px minmax(0,1fr) auto;gap:12px;align-items:center;padding:11px 0;border-top:2px solid #F6EDCB}.qv-b>.qv-d+.qv-r{margin-top:10px}.qv img.a{display:block;width:62px;height:62px;border-radius:14px;object-fit:cover;background:#FFF9DE}.qv-r b{display:block;font:800 18px/1.2 "Baloo 2",Nunito,sans-serif;color:#1F2D6E;overflow-wrap:anywhere}.qv-r .m{font-weight:800;color:#A3320A}.qv-r small{display:block;font-size:14px;line-height:1.35;color:#5B5F80;font-weight:600}.qv-r .n{display:flex;align-items:center;gap:6px;justify-content:flex-end}' +
    '.qv .so{font:800 22px/1 "Baloo 2",Nunito,sans-serif;color:#1F2D6E;min-width:46px;text-align:center}.qv .tron{width:44px;padding:0;font-size:22px}.qv i.t{display:inline-block;font-style:normal;font-size:13px;font-weight:800;border-radius:99px;padding:1px 10px;background:#FFE3CC;color:#8A2F08}.qv i.t.h{background:#B3261E;color:#fff}.qv-f{display:grid;gap:12px;max-width:560px}.qv-f label,.qv-f .lb{display:grid;gap:4px;font-weight:800;color:#33479C}.qv-f :is(input:not([type=checkbox]),select){font:600 16px Nunito,sans-serif;min-height:46px;padding:8px 12px;border:2px solid #C9CEE8;border-radius:12px;background:#fff;color:#22264A;width:100%}.qv-o{display:flex;flex-wrap:wrap;gap:8px}.qv-o label{display:flex;align-items:center;gap:8px;min-height:44px;border:2px solid #C9CEE8;border-radius:12px;padding:4px 12px;color:#22264A;font-weight:700;cursor:pointer}.qv-o input{width:20px;height:20px;accent-color:#33479C}' +
    '@media(max-width:560px){.qv-b{padding:12px}.qv-r{grid-template-columns:52px minmax(0,1fr)}.qv img.a{width:52px;height:52px}.qv-r .n{grid-column:1/-1;justify-content:flex-start}}' +
    '.qv-in{display:none}@media print{body.qv-p>*:not(.qv-in){display:none!important}body.qv-p{background:#fff!important}body.qv-p .qv-in{display:block;color:#000;font:600 13px/1.35 Nunito,sans-serif}.qv-in h1{font:800 22px/1.2 "Baloo 2",Nunito,sans-serif;margin:0 0 4px;color:#1F2D6E}.qv-in table{width:100%;border-collapse:collapse;margin:8px 0 14px;position:relative}.qv-in th,.qv-in td{border:1px solid #7A80A8;padding:6px 8px;text-align:left}.qv-in tr{break-inside:avoid}.qv-in td:last-child{width:22%}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (x === 'on') e.addEventListener('click', a.on); else if (a[x] != null) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { if (c != null && c !== '') e.append(c.nodeType ? c : String(c)); }); return e; }
  function nut(t, f, c, a) { return el('button', Object.assign({ type: 'button', class: c || '', on: f }, a), [t]); }
  function ngay(s) { return s ? +s.slice(8, 10) + '/' + +s.slice(5, 7) + s.slice(10, 16) : ''; }
  function anh(ma) { var i = el('img', { class: 'a', src: GOC + 'theme/qua/' + (ma || 'x') + '.webp', alt: '', loading: 'lazy' }); i.onerror = function () { i.onerror = null; i.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="#E8508A" d="M12 28h40v26H12zM9 18h46v11H9z"/><path fill="#FFD204" d="M28 18h8v36h-8zM32 18Q18 4 14 10q-2 7 18 8 20-1 18-8-4-6-18 8z"/></svg>'); }; return i; }
  function lopK(s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }

  function mount(root, o) {
    if (!document.getElementById('qv-css')) document.head.append(el('style', { id: 'qv-css' }, [KIEU]));
    var box = el('div', { class: 'qv' }), D = null, LOP = [], muc = 'phat', nay = null, loi = '', ban = 0; root.replaceChildren(box);
    function post(d) { return fetch(o.EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: o.u, pw: o.p }, d)) }).then(function (r) { return r.json(); }); }
    function bao(t, lai) { box.replaceChildren(el('h2', {}, ['Quà của bé']), el('p', { role: 'status' }, [t]), lai ? nut('Tải lại', tai, 's') : ''); }
    function tai() {
      bao('Đang tải danh sách quà.');
      Promise.all([post({ type: 'qua_ds' }), fetch(o.EP + '?list=1').then(function (r) { return r.json(); }).catch(function () { return {}; })]).then(function (x) {
        if (!x[0].ok) return bao(x[0].error === 'missing name' ? 'Máy chủ chưa có phần này. Báo Tổng giúp nhé.' : x[0].error || 'Chưa tải được.', true); D = x[0]; LOP = x[1].classes || []; ve();
      }, function () { bao('Chưa kết nối được. Thử lại sau vài phút nhé.', true); });
    }
    /* gửi một thay đổi, máy chủ trả lại cả danh sách mới */
    function gui(d, xong) {
      if (ban) return; ban = 1; loi = ''; [].forEach.call(box.querySelectorAll('button'), function (b) { b.disabled = true; });
      post(d).then(function (j) { ban = 0; if (j.ok) { D = j; if (xong) xong(); } else loi = j.error || 'Chưa lưu được.'; ve(); }, function () { ban = 0; loi = 'Chưa kết nối được nên chưa lưu. Bấm lại nhé.'; ve(); });
    }
    function loc(st) { return D.luot.filter(function (x) { return x.st === st; }); }
    function lop(x) { return LOP.filter(function (c) { return lopK(c.lop) === lopK(x); })[0] || {}; }
    function gio(l) { var c = lop(l), t = THU[new Date().getDay()]; return c.gio && c.gio[t] || ''; }
    function be(x) { return x.ten + (x.nick ? ' (' + x.nick + ')' : ''); }
    /* theo lớp; lớp học hôm nay lên đầu, theo giờ vào học */
    function nhom(ds) { var m = {}, a = []; ds.forEach(function (x) { (m[x.lop] || (m[x.lop] = [], a.push(x.lop), m[x.lop])).push(x); }); return a.map(function (l) { return { lop: l, g: gio(l), ds: m[l] }; }).sort(function (a, b) { return (a.g || '99').localeCompare(b.g || '99') || a.lop.localeCompare(b.lop); }); }
    function phat(ds, st) { gui({ type: 'qua_phat', st: st, ds: ds.map(function (x) { return { k: x.k, ten: x.ten, nick: x.nick }; }) }); }
    function dong(x, nuts, them) { var q = D.kho.filter(function (k) { return k.ma === x.ma; })[0]; return el('div', { class: 'qv-r' }, [anh(x.ma), el('div', {}, [el('b', {}, [be(x)]), x.mon ? el('span', { class: 'm' }, [x.mon + (q && q.dv ? ' (1 ' + q.dv + ')' : '')]) : '', el('small', {}, [LOAI[x.loai][0] + ': ' + x.ly + (them ? '. ' + them : '')])]), el('div', { class: 'n' }, nuts)]); }

    function vePhat() {
      var N = nhom(loc('Chưa phát')), h = N.filter(function (g) { return g.g; }); if (nay == null) nay = !!h.length; var X = nay ? h : N;
      return [el('div', { class: 'qv-m', role: 'group', 'aria-label': 'Lọc theo ngày học' }, [nut('Lớp học hôm nay (' + h.reduce(function (a, g) { return a + g.ds.length; }, 0) + ')', function () { nay = true; ve(); }, '', { 'aria-pressed': String(nay) }), nut('Tất cả lớp (' + loc('Chưa phát').length + ')', function () { nay = false; ve(); }, '', { 'aria-pressed': String(!nay) }), X.length ? nut('🖨 In danh sách', function () { inDs(X); }) : ''])].concat(X.length ? X.map(function (g) {
        return el('div', { class: 'qv-b' }, [el('div', { class: 'qv-d' }, [el('h3', { style: 'margin-right:auto' }, [(g.g ? 'Ca ' + g.g + ' · ' : '') + g.lop]), g.ds.length > 1 ? nut('Đã phát cả ' + g.ds.length + ' bé', function () { phat(g.ds, 1); }, 's') : ''])].concat(g.ds.map(function (x) { return dong(x, [nut('Đã phát', function () { phat([x], 1); }, 'c', { 'aria-label': 'Đã phát quà cho ' + be(x) })], 'Trúng lúc ' + ngay(x.quay)); })));
      }) : [el('p', {}, [nay ? 'Các lớp học hôm nay không có quà nào chờ phát.' : 'Chưa có bé nào chờ nhận quà.'])]);
    }
    function veCho() {
      var N = nhom(loc('Chờ quay')); return [el('p', {}, ['Bé có lượt nhưng chưa mở quà. Bé vào web, bấm nút Quà để mở.'])].concat(N.map(function (g) { return el('div', { class: 'qv-b' }, [el('h3', {}, [g.lop])].concat(g.ds.map(function (x) { return dong(x, [nut('Huỷ lượt', function (e) { var b = e.currentTarget; if (b.dataset.h) return phat([x], -1); b.dataset.h = 1; b.textContent = 'Bấm lần nữa để huỷ'; b.classList.add('c'); }, '', { 'aria-label': 'Huỷ lượt của ' + be(x) })], 'Có lượt lúc ' + ngay(x.at)); }))); }));
    }
    function veDa() {
      var L = loc('Đã phát').slice(0, 150); return L.length ? [el('div', { class: 'qv-b' }, L.map(function (x) { return dong(x, [nut('Bỏ dấu đã phát', function () { phat([x], 0); }, 'u')], x.lop + ', phát lúc ' + ngay(x.phat) + ', ' + x.ng); }))] : [el('p', {}, ['Chưa phát món nào.'])];
    }
    function veKho() {
      var K = D.kho.slice().sort(function (a, b) { return a.file.localeCompare(b.file) || a.mon.localeCompare(b.mon, 'vi'); }), het = K.filter(function (k) { return !k.con; });
      return [el('p', {}, ['Bé trúng món nào thì số còn lại tự trừ. Món hết tự ẩn khỏi trang của bé, thêm số lượng thì hiện lại.' + (het.length ? ' Đang hết: ' + het.map(function (k) { return k.mon; }).join(', ') + '.' : '')]), el('div', { class: 'qv-m' }, [nut('Thêm món quà', function () { suaKho({ ma: '', mon: '', dv: 'cái', file: '', con: 1 }); }, 's')]), el('div', { class: 'qv-b' }, K.map(function (k) {
        var doi = function (n) { gui({ type: 'qua_kho', ma: k.ma, mon: k.mon, dv: k.dv, file: k.file, con: k.con + n, cu: k.con }); };
        return el('div', { class: 'qv-r' }, [anh(k.ma), el('div', {}, [el('b', {}, [k.mon]), el('small', {}, ['Nhóm quà ' + k.file.split('').join(', ') + '. Đã trúng ' + k.trung + '/' + k.dau + ' ' + k.dv + '. ', k.con ? k.con <= 3 ? el('i', { class: 't' }, ['Sắp hết']) : '' : el('i', { class: 't h' }, ['Hết, đang ẩn'])])]), el('div', { class: 'n' }, [nut('−', function () { doi(-1); }, 'tron', { 'aria-label': 'Bớt 1 ' + k.mon, disabled: k.con ? null : '' }), el('span', { class: 'so', 'aria-label': 'Còn ' + k.con }, [k.con]), nut('+', function () { doi(1); }, 'tron', { 'aria-label': 'Thêm 1 ' + k.mon }), nut('Sửa', function () { suaKho(k); }, 'u', { 'aria-label': 'Sửa ' + k.mon })])]);
      }))];
    }
    function o1(t, a) { var i = el('input', a); return [i, el('label', {}, [t, i])]; }
    function suaKho(k) {
      var m = o1('Tên món quà', { value: k.mon, maxlength: 60 }), d = o1('Đơn vị (cái, cục, tờ…)', { value: k.dv, maxlength: 12 }), c = o1('Số còn lại trong tủ', { type: 'number', min: 0, max: 9999, value: k.con }), l = el('p', { class: 'loi', role: 'alert' });
      var F = ['1', '2', '3', '4'].map(function (f) { var i = el('input', { type: 'checkbox', value: f }); i.checked = k.file.indexOf(f) >= 0; return i; });
      khungF(k.ma ? 'Sửa ' + k.mon : 'Thêm món quà', [m[1], d[1], el('div', { class: 'lb', role: 'group', 'aria-label': 'Nhóm quà' }, ['Nhóm quà', el('div', { class: 'qv-o' }, F.map(function (i) { return el('label', {}, [i, 'Nhóm ' + i.value]); }))]), c[1], k.ma ? '' : el('p', {}, ['Món mới hiện hình hộp quà cho tới khi có ảnh.']), l], function () {
        var f = F.filter(function (i) { return i.checked; }).map(function (i) { return i.value; }).join(''); if (!m[0].value.trim() || !f || !/^\d+$/.test(c[0].value)) { l.textContent = 'Cần tên quà, ít nhất một nhóm và số lượng.'; return; }
        gui({ type: 'qua_kho', ma: k.ma, mon: m[0].value.trim(), dv: d[0].value.trim(), file: f, con: +c[0].value, cu: k.ma ? k.con : 0 });
      });
    }
    function choQuay() {
      var s = el('select', {}, [el('option', { value: '' }, ['Chọn lớp'])].concat(LOP.map(function (c) { return el('option', { value: c.lop }, [c.lop]); }))), dsb = el('div', { class: 'qv-o' }, ['Chọn lớp trước nhé.']), lo = el('select', {}, Object.keys(LOAI).map(function (k) { return el('option', { value: k }, [LOAI[k][0] + ' (quà nhóm ' + LOAI[k][1] + ')']); })), ly = o1('Lý do (bé sẽ thấy)', { maxlength: 90, placeholder: 'Ví dụ: Con phát biểu rất tốt' }), l = el('p', { class: 'loi', role: 'alert' }), R = [];
      s.onchange = function () { var v = s.value; R = []; dsb.replaceChildren(v ? 'Đang tải tên các bé.' : 'Chọn lớp trước nhé.'); if (!v) return; fetch(o.EP + '?roster=' + encodeURIComponent(v)).then(function (r) { return r.json(); }).then(function (j) { if (s.value !== v) return; R = (j.students || []).map(function (x) { var i = el('input', { type: 'checkbox' }); i._b = [x.n, x.k]; return i; }); dsb.replaceChildren.apply(dsb, R.length ? R.map(function (i) { return el('label', {}, [i, i._b[0] + (i._b[1] && i._b[1] !== i._b[0] ? ' (' + i._b[1] + ')' : '')]); }) : ['Lớp này chưa có danh sách.']); }, function () { dsb.replaceChildren('Chưa tải được tên các bé. Chọn lại lớp nhé.'); }); };
      khungF('Cho bé quay quà', [el('label', {}, ['Lớp', s]), el('div', { class: 'lb', role: 'group', 'aria-label': 'Các bé' }, ['Các bé', dsb]), el('label', {}, ['Loại lượt', lo]), ly[1], l], function () { var B = R.filter(function (i) { return i.checked; }).map(function (i) { return i._b; }); if (!B.length) { l.textContent = 'Chọn lớp và ít nhất một bé nhé.'; return; } gui({ type: 'qua_cho', lop: s.value, be: B, loai: lo.value, ly: ly[0].value.trim() }, function () { muc = 'cho'; }); }, 'Cho quay');
    }
    function khungF(ten, k, luu, chu) { var f = el('form', { class: 'qv-b qv-f' }, [el('h3', {}, [ten])].concat(k, [el('div', { class: 'qv-d' }, [el('button', { class: 'c' }, [chu || 'Lưu']), nut('Thôi', ve)])])); f.onsubmit = function (e) { e.preventDefault(); luu(); }; box.replaceChildren(el('h2', { style: 'margin-bottom:14px' }, ['Quà của bé']), f); f.querySelector('input,select').focus(); }

    /* logo Peekaboo chìm trên mọi trang in: assign/print-lock.js tự thêm khi gọi window.print */
    function inDs(N) {
      var d = new Date(), t = el('div', { class: 'qv-in' }, [el('h1', {}, ['Danh sách nhận quà ngày ' + d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear()])].concat(N.map(function (g) {
        return el('table', {}, [el('thead', {}, [el('tr', {}, [el('th', { colspan: 4 }, [(g.g ? 'Ca ' + g.g + ' · ' : '') + g.lop])]), el('tr', {}, ['Bé', 'Món quà', 'Lý do', 'Ký nhận'].map(function (x) { return el('th', {}, [x]); }))]), el('tbody', {}, g.ds.map(function (x) { return el('tr', {}, [be(x), x.mon, LOAI[x.loai][0] + ': ' + x.ly, ''].map(function (y) { return el('td', {}, [y]); })); }))]);
      })));
      document.body.append(t); document.body.classList.add('qv-p'); var het = function () { removeEventListener('afterprint', het); document.body.classList.remove('qv-p'); t.remove(); }; addEventListener('afterprint', het);
      window.print();
    }
    function ve() {
      var M = [['phat', 'Chờ phát', loc('Chưa phát').length], ['cho', 'Chưa mở quà', loc('Chờ quay').length], ['da', 'Đã phát', 0], ['kho', 'Kho quà', 0]];
      box.replaceChildren.apply(box, [el('div', { class: 'qv-d' }, [el('h2', {}, ['Quà của bé']), nut('Cho bé quay', choQuay, 'c'), nut('Tải lại', tai)]), loi ? el('p', { class: 'loi', role: 'alert' }, [loi]) : '', el('div', { class: 'qv-m', role: 'group', 'aria-label': 'Mục' }, M.map(function (m) { return nut(m[1] + (m[2] ? ' (' + m[2] + ')' : ''), function () { muc = m[0]; loi = ''; ve(); }, '', { 'aria-pressed': String(muc === m[0]) }); }))].concat({ phat: vePhat, cho: veCho, da: veDa, kho: veKho }[muc]()));
    }
    tai();
  }
  window.PKQV = { mount: mount };
})();
