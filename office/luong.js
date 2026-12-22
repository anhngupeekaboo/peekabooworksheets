/* Mục 🔒 Tính lương của Dashboard: bảng lương tháng + phiếu lương in được, bố cục theo bảng lương của Peekaboo CRM.
   Số liệu do Apps Script tính (luong_ trong assign/apps-script.gs) và chỉ trả về khi đúng mã.
   Mã không lưu vào trình duyệt: chỉ nằm trong biến khi mục này đang mở, rời mục là mất. */
(function () {
  var el = function (t, a, k) {
    var e = document.createElement(t);
    for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else e.setAttribute(x, a[x]); }
    (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); });
    return e;
  };
  var css = '.lg-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:18px 0 14px}.lg-bar h2{margin:0;font-size:24px;flex:1 1 auto}.lg-bar select{font:inherit;font-weight:800;color:#33479C;border:2px solid #33479C;border-radius:999px;padding:7px 14px;background:#fff}' +
    '.lg-k{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:0 0 16px}.lg-k div{border-radius:16px;padding:14px 16px;color:#fff;box-shadow:0 6px 16px rgba(15,23,42,.12)}.lg-k small{display:block;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.4px}.lg-k b{font:900 22px "Baloo 2",sans-serif}' +
    '.lg-k div:nth-child(1){background:linear-gradient(135deg,#33479C,#5570d6)}.lg-k div:nth-child(2){background:linear-gradient(135deg,#00806a,#00a884)}.lg-k div:nth-child(3){background:linear-gradient(135deg,#5546c4,#7a6cf0)}.lg-k div:nth-child(4){background:linear-gradient(135deg,#A65F00,#c97712)}' +
    '.lg-box{background:#fff;border:2px solid #f1dfa0;border-radius:20px;padding:12px 14px;margin:0 0 16px}.lg-box h3{margin:2px 0 10px;font-size:18px;color:#33479C}.lg-sc{overflow-x:auto}' +
    '.lg-t{width:100%;border-collapse:collapse;font-size:14.5px}.lg-t th{background:#33479C;color:#fff;padding:8px;text-align:left;white-space:nowrap}.lg-t td{padding:8px;border-bottom:1px solid #f4ecd0;vertical-align:middle}.lg-t .n{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}' +
    '.lg-t tbody tr:nth-child(even){background:#fffbea}.lg-2 tbody tr:nth-child(n){background:#fff}.lg-2 tbody tr:nth-child(4n+3),.lg-2 tbody tr:nth-child(4n){background:#fffbea}.lg-2 tbody tr:not(.lvr) td{border-bottom:0;padding-bottom:2px}.lg-t tfoot td{background:#FFD84D;font-weight:900;color:#33479C}.lg-t .pill{white-space:nowrap}.lg-t .sum{font-weight:900;color:#00705c}.lg-lv{display:flex;flex-wrap:wrap;gap:4px;min-width:220px}.lg-lv span{background:#eef1ff;color:#33479C;border-radius:8px;padding:2px 7px;font-size:12.5px;font-weight:700;white-space:nowrap}.lg-lv .lo{background:#ffeedd;color:#8a4b00}' +
    '.lg-vt{font-size:12px;font-weight:800;border-radius:999px;padding:2px 9px;background:#dff5ef;color:#00604f}.lg-vt.ta{background:#efeaff;color:#4a3cb0}.lg-w{background:#fff3e0;border:2px solid #f5b461;border-radius:16px;padding:10px 14px;margin:0 0 16px}.lg-w p{margin:4px 0}.lg-m{color:#75693f;font-size:14px}' +
    '.lg-cards{display:none}.lg-lock{background:#fff;border:2px solid #f1dfa0;border-radius:20px;padding:20px;margin:18px 0;max-width:440px}.lg-lock input{font:inherit;font-size:20px;padding:9px 14px;border:2px solid #33479C;border-radius:12px;width:180px;-webkit-text-security:disc;margin:0 8px 8px 0}.lg-no{color:#b3261e;font-weight:800}' +
    '.lg-dlg{border:0;border-radius:18px;padding:16px;max-width:820px;width:calc(100% - 24px)}.lg-dlg::backdrop{background:rgba(20,28,66,.55)}.lg-act{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 12px}.lg-act label{font-weight:700}' +
    '.lg-slip{background:#fff;color:#1d2440;font-family:Nunito,Arial,sans-serif;font-size:14px;border:2px solid #33479C;border-radius:14px;padding:18px 20px}.lg-slip header{display:flex;justify-content:space-between;align-items:center;gap:14px;border-bottom:3px solid #F5931E;padding-bottom:10px}.lg-slip header img{height:46px;width:auto}.lg-slip header p{margin:0;text-align:right;font-size:12px;line-height:1.45}' +
    '.lg-slip h1{font-size:23px;text-align:center;margin:14px 0 2px;color:#33479C}.lg-slip .mo{text-align:center;margin:0 0 12px;font-weight:800}.lg-slip dl{display:grid;grid-template-columns:auto 1fr auto 1fr;gap:4px 12px;margin:0 0 12px}.lg-slip dt{color:#555f85}.lg-slip dd{margin:0;font-weight:800}' +
    '.lg-slip table{width:100%;border-collapse:collapse}.lg-slip th{background:#33479C;color:#fff;padding:6px 8px;text-align:left}.lg-slip td{padding:6px 8px;border:1px solid #cfd5ea}.lg-slip .n{text-align:right;white-space:nowrap}.lg-slip .tot td{background:#fff3c4;font-weight:900;font-size:16px}.lg-slip .chu{margin:10px 0 0;font-style:italic}' +
    '.lg-slip .sg{display:grid;grid-template-columns:1fr 1fr;text-align:center;margin:18px 0 0}.lg-slip .sg p{margin:0 0 62px;font-weight:800}.lg-slip .sg small{display:block;font-weight:400;font-style:italic}.lg-slip .ct{font-size:11.5px;margin-top:14px}.lg-slip .ct th,.lg-slip .ct td{padding:3px 6px}.lg-print{display:none}' +
    '@media(max-width:760px){.lg-k{grid-template-columns:1fr 1fr}.lg-k b{font-size:18px}.lg-big{display:none}.lg-cards{display:grid;gap:10px}.lg-c{border:2px solid #e3e7f7;border-radius:16px;padding:12px}.lg-c>div:first-child{display:flex;justify-content:space-between;gap:8px;align-items:center;font-size:17px}.lg-c .sum{font-weight:900;color:#00705c}.lg-c p{margin:4px 0 8px;font-size:14px}.lg-slip{padding:12px}.lg-slip dl{grid-template-columns:auto 1fr}.lg-dlg{padding:10px}.lg-dlg .lg-slip{font-size:12px;padding:10px}.lg-dlg .lg-slip>table th,.lg-dlg .lg-slip>table td{padding:6px 4px}.lg-dlg .lg-slip .tot td{font-size:13px}.lg-dlg .lg-slip .ct{overflow-x:auto}}' +
    '@media print{@page{size:A4;margin:12mm}body.lg-pr>*:not(.lg-print){display:none!important}body.lg-pr{background:#fff!important}body.lg-pr .lg-print{display:block}.lg-print .lg-slip{border:0;padding:0;break-after:page;-webkit-print-color-adjust:exact;print-color-adjust:exact}.lg-print .lg-slip:last-child{break-after:auto}.lg-slip .sg,.lg-slip tr{break-inside:avoid}.lg-slip dl{grid-template-columns:auto 1fr auto 1fr}}';
  var vnd = function (n) { return Number(n || 0).toLocaleString('vi-VN') + ' đ'; };
  var kk = function (n) { return Math.round(n / 1000) + 'K'; };
  var dm = function (s) { return s.slice(8, 10) + '/' + s.slice(5, 7); };
  var ml = function (m) { return +m.slice(5) + '/' + m.slice(0, 4); };

  /* đọc số tiền bằng chữ */
  var SO = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín'];
  function ba(n, full) {
    var t = Math.floor(n / 100), c = Math.floor(n / 10) % 10, d = n % 10, o = [];
    if (full || t) o.push(SO[t], 'trăm');
    if (c > 1) o.push(SO[c], 'mươi'); else if (c === 1) o.push('mười'); else if (d && (full || t)) o.push('lẻ');
    if (d) o.push(c > 1 && d === 1 ? 'mốt' : c > 0 && d === 5 ? 'lăm' : SO[d]);
    return o.join(' ');
  }
  function chu(n) {
    if (!n) return 'Không đồng';
    var g = [], a = Math.abs(n), U = ['', ' nghìn', ' triệu', ' tỷ'], o = [];
    while (a) { g.push(a % 1000); a = Math.floor(a / 1000); }
    for (var i = g.length - 1; i >= 0; i--) if (g[i]) o.push(ba(g[i], i < g.length - 1) + U[i]);
    var s = (n < 0 ? 'âm ' : '') + o.join(' ') + ' đồng'; return s.charAt(0).toUpperCase() + s.slice(1);
  }
  /* gom các buổi cùng cấp độ + mức sĩ số + đơn giá */
  function groups(o) {
    var m = {}; o.ds.forEach(function (x) { var hi = x.hs >= 6, k = x.cd + '|' + hi + '|' + x.gia; (m[k] = m[k] || { cd: x.cd, hi: hi, gia: x.gia, n: 0 }).n++; });
    return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return b.n - a.n; });
  }
  function tbl(cls, head, rows, foot) {
    var tr = function (r, tag) { return el('tr', {}, r.map(function (c) { return el(tag, c && c.n != null ? { class: 'n' + (c.c ? ' ' + c.c : '') } : {}, [c && c.n != null ? c.n : c]); })); };
    return el('table', { class: cls }, [el('thead', {}, [tr(head, 'th')]), el('tbody', {}, rows.map(function (r) { return tr(r, 'td'); }))].concat(foot ? [el('tfoot', {}, [tr(foot, 'td')])] : []));
  }

  function slip(o, thang, detail) {
    var g = groups(o), rows = g.map(function (x) { return [x.cd, x.hi ? '≥ 6 HS' : '< 6 HS', { n: x.n }, { n: vnd(x.gia) }, { n: vnd(x.n * x.gia) }]; });
    var t = tbl('', ['Cấp độ', 'Sĩ số', { n: 'Buổi' }, { n: 'Đơn giá' }, { n: 'Thành tiền' }], rows), b = t.querySelector('tbody');
    function line(name, v, c) { b.append(el('tr', c ? { class: c } : {}, [el('td', { colspan: 4 }, [name]), el('td', { class: 'n' }, [vnd(v)])])); }
    line('Lương tiết dạy (' + o.n + ' buổi)', o.tiet); if (o.vt === 'GV') line('Thưởng video', o.bonus); line('Cộng / trừ khác', o.ct); line('TỔNG THỰC LÃNH', o.tong, 'tot');
    return el('article', { class: 'lg-slip' }, [
      el('header', {}, [el('img', { src: '../assets/home/logo.png', alt: 'Peekaboo English Center' }), el('p', {}, [el('b', {}, ['ANH NGỮ PEEKABOO']), el('br'), '85 Hoàng Hoa Thám, P Phú Lợi, TP HCM', el('br'), 'Hotline 0888 545 159'])]),
      el('h1', {}, ['PHIẾU LƯƠNG']), el('p', { class: 'mo' }, ['Tháng ' + ml(thang)]),
      el('dl', {}, [el('dt', {}, ['Họ tên']), el('dd', {}, [o.ten]), el('dt', {}, ['Vai trò']), el('dd', {}, [o.vt === 'GV' ? 'Giáo viên' : 'Trợ giảng']),
        el('dt', {}, ['Tổng số buổi']), el('dd', {}, [o.n]), el('dt', {}, ['Từ 6 HS / dưới 6 HS']), el('dd', {}, [o.hi + ' / ' + o.lo])]),
      t, el('p', { class: 'chu' }, ['Bằng chữ: ' + chu(o.tong) + '.']),
      el('div', { class: 'sg' }, [el('p', {}, ['Người nhận', el('small', {}, ['(Ký, ghi rõ họ tên)'])]), el('p', {}, ['Người lập phiếu', el('small', {}, ['(Ký, ghi rõ họ tên)'])])]),
      detail ? el('div', { class: 'ct' }, [el('h3', {}, ['Chi tiết từng buổi']), tbl('', ['Ngày', 'Giờ', 'Lớp', 'Buổi', 'Sĩ số', { n: 'Đơn giá' }, { n: 'Thưởng' }, { n: 'Cộng/trừ' }, { n: 'Thành tiền' }],
        o.ds.map(function (x) { return [x.thu + ' ' + dm(x.ngay), x.gio, x.lop, x.buoi, x.hs, { n: vnd(x.gia) }, { n: x.bonus ? vnd(x.bonus) : '' }, { n: x.ct ? vnd(x.ct) : '' }, { n: vnd(x.gia + x.bonus + x.ct) }]; }))]) : null]);
  }
  function unprint() { var p = document.querySelector('.lg-print'); if (p) p.remove(); document.body.classList.remove('lg-pr'); }
  function print(list, thang, detail) {
    unprint();
    var box = el('div', { class: 'lg-print' }, list.map(function (o) { return slip(o, thang, detail); }));
    document.body.append(box); document.body.classList.add('lg-pr');
    /* chờ logo tải xong rồi mới mở hộp in */
    var im = box.querySelector('img'); (im.decode ? im.decode() : Promise.resolve()).then(function () { window.print(); }, function () { window.print(); });
  }

  var st;
  function clear(box) { box.textContent = ''; box._run = 0; unprint(); [].forEach.call(document.querySelectorAll('.lg-dlg'), function (d) { d.remove(); }); }
  function mount(box, EP, u, p) {
    if (!st) { st = el('style', {}, [css]); document.head.append(st); }
    clear(box);
    var run = box._run = Math.random(), pin = '', now = new Date(), months = [];
    for (var i = -1; i < 12; i++) { var d = new Date(now.getFullYear(), now.getMonth() - i, 1); months.push(d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2)); }
    var thang = months[1], turn = 0;
    function load() { return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'luong', gv: u, pw: p, pin: pin, thang: thang }) }).then(function (r) { return r.json(); }); }
    var inp = el('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', name: 'lg-' + Date.now(), 'aria-label': 'Mã tính lương' }), msg = el('p', { class: 'lg-no', role: 'alert' });
    var f = el('form', { class: 'lg-lock', autocomplete: 'off' }, [el('h3', { style: 'margin-top:0' }, ['🔒 Tính lương']), el('p', {}, ['Nhập mã riêng để xem bảng lương. Mã này giống mã mục Doanh thu.']), inp, el('button', { class: 'btn', type: 'submit' }, ['Mở']), msg]);
    f.onsubmit = function (e) {
      e.preventDefault(); pin = inp.value.trim(); if (!pin) return; msg.textContent = 'Đang tính lương…';
      load().then(function (j) {
        if (box._run !== run) return;
        if (j.pinError) { pin = ''; msg.textContent = /quá 5 lần/.test(j.pinError) ? 'Sai quá 5 lần, đợi 15 phút rồi thử lại.' : 'Sai mã.'; return; }
        inp.value = ''; page(j);
      }).catch(function () { pin = ''; msg.textContent = 'Không kết nối được. Thử lại sau ít phút.'; });
    };
    box.append(f); inp.focus();

    function page(j) {
      box.textContent = '';
      var sel = el('select', { 'aria-label': 'Tháng' }, months.map(function (m) { return el('option', { value: m }, ['Tháng ' + ml(m)]); })), body = el('div');
      sel.value = thang;
      sel.onchange = function () {
        thang = sel.value; var my = ++turn; body.textContent = ''; body.append(el('p', { class: 'lg-m' }, ['Đang tính lương tháng ' + ml(thang) + '…']));
        load().then(function (x) { if (box._run === run && my === turn) show(body, x, thang); }).catch(function () { if (box._run === run && my === turn) { body.textContent = ''; body.append(el('p', { class: 'lg-no' }, ['Không kết nối được.'])); } });
      };
      box.append(el('div', { class: 'lg-bar' }, [el('h2', {}, ['💰 Bảng chấm công & tính lương']), sel]), body);
      show(body, j, thang);
    }
  }
  function show(body, j, thang) {
    body.textContent = '';
    if (!j.ok) { body.append(el('p', { class: 'lg-no' }, [j.error === 'missing name' ? 'Apps Script chưa cập nhật bản mới, cần bấm Triển khai lại để mở mục này.' : j.error || 'Không tải được dữ liệu.'])); return; }
    if (!j.ds.length) { body.append(el('p', { class: 'lg-m' }, ['Tháng này chưa có buổi dạy nào trong file Lịch dạy.'])); return; }
    var S = function (k, vt) { return j.ds.reduce(function (a, o) { return a + (!vt || o.vt === vt ? o[k] : 0); }, 0); };
    body.append(el('div', { class: 'lg-k' }, [['Tổng buổi dạy', S('n', 'GV')], ['Lương giáo viên', vnd(S('tong', 'GV'))], ['Lương trợ giảng', vnd(S('tong', 'TA'))], ['Tổng thực lãnh', vnd(S('tong'))]].map(function (x) { return el('div', {}, [el('small', {}, [x[0]]), el('b', {}, [x[1]])]); })));
    var W = [], zero = {};
    j.ds.forEach(function (o) { o.ds.forEach(function (x) { if (!x.ok) zero[o.ten] = x.gia; }); });
    Object.keys(zero).forEach(function (n) { W.push(n + ' chưa có trong bảng giá LUONG GV, ' + (zero[n] ? 'đang tính theo SETTING ' + vnd(zero[n]) + ' một buổi.' : 'đang tính 0 đ. Cần thêm đơn giá.')); });
    j.trong.forEach(function (x) { W.push('Lớp ' + x.lop + ' ngày ' + dm(x.ngay) + ' (' + x.gio + ') chưa ghi tên giáo viên trong Lịch dạy, chưa tính lương cho ai.'); });
    j.lac.filter(function (x) { return x.bonus || x.ct; }).forEach(function (x) { W.push('Chấm công lớp ' + x.lop + ' ngày ' + dm(x.ngay) + ' của ' + x.gv + ' có ' + vnd(x.bonus + x.ct) + ' nhưng không khớp buổi nào trong Lịch dạy, chưa cộng vào lương.'); });
    j.ds.forEach(function (o) {
      if (o.vt !== 'GV') return; var m = {};
      o.ds.forEach(function (x) { var k = x.ngay + '|' + x.lop + '|' + x.buoi; if (typeof x.buoi !== 'number') return; (m[k] = m[k] || []).push(x); });
      var two = {};
      Object.keys(m).forEach(function (k) { var a = m[k]; if (a.length > 1) (two[a[0].lop] = two[a[0].lop] || []).push(a); });
      Object.keys(two).forEach(function (lop) { var a = two[lop]; W.push(o.ten + ' có ' + a[0].length + ' ca lớp ' + lop + ' ghi cùng số buổi trong 1 ngày (' + a.map(function (d) { return dm(d[0].ngay); }).join(', ') + '; giờ ' + a[0].map(function (x) { return x.gio; }).join(' và ') + '), đang tính đủ tiền các ca.'); });
    });
    if (W.length) body.append(el('div', { class: 'lg-w', role: 'note' }, [el('b', {}, ['⚠️ Cần xem lại'])].concat(W.map(function (w) { return el('p', {}, ['• ' + w]); }))));
    var vt = function (o) { return el('span', { class: 'lg-vt' + (o.vt === 'TA' ? ' ta' : '') }, [o.vt]); };
    var lv = function (o) { return el('div', { class: 'lg-lv' }, groups(o).map(function (g) { return el('span', g.hi ? {} : { class: 'lo' }, [g.cd + (g.hi ? ' ≥6' : ' <6') + ': ' + g.n + 'b × ' + kk(g.gia)]); })); };
    var btn = function (o) { var b = el('button', { class: 'pill', type: 'button' }, ['🖨 Phiếu']); b.onclick = function () { open(o); }; return b; };
    var all = el('button', { class: 'btn', type: 'button' }, ['🖨 In tất cả phiếu']); all.onclick = function () { print(j.ds, thang, false); };
    /* mỗi người 2 dòng: số tiền, rồi chi tiết cấp độ & mức giá */
    var big = tbl('lg-t lg-2', ['STT', 'Giáo viên / TA', 'Vai trò', { n: 'Tổng buổi' }, { n: 'Đã chấm' }, { n: '≥ 6 HS' }, { n: '< 6 HS' }, { n: 'Lương tiết' }, { n: 'Bonus video' }, { n: 'Cộng/trừ' }, { n: 'Tổng thực lãnh' }, ''],
        j.ds.map(function (o, i) { return [i + 1, el('b', {}, [o.ten]), vt(o), { n: o.n }, { n: o.cham }, { n: o.hi }, { n: o.lo }, { n: vnd(o.tiet) }, { n: vnd(o.bonus) }, { n: vnd(o.ct) }, { n: vnd(o.tong), c: 'sum' }, btn(o)]; }),
        ['', 'TỔNG CỘNG', '', { n: S('n') }, { n: S('cham') }, { n: S('hi') }, { n: S('lo') }, { n: vnd(S('tiet')) }, { n: vnd(S('bonus')) }, { n: vnd(S('ct')) }, { n: vnd(S('tong')) }, '']);
    [].slice.call(big.tBodies[0].rows).forEach(function (r, i) { r.after(el('tr', { class: 'lvr' }, [el('td'), el('td', { colspan: 11 }, [lv(j.ds[i])])])); });
    body.append(el('div', { class: 'lg-box' }, [el('div', { class: 'lg-bar', style: 'margin:0 0 10px' }, [el('h3', { style: 'flex:1 1 auto;margin:0' }, ['I. Tổng hợp công & lương theo giáo viên / trợ giảng']), all]),
      el('div', { class: 'lg-sc lg-big' }, [big]),
      el('div', { class: 'lg-cards' }, j.ds.map(function (o) { return el('div', { class: 'lg-c' }, [el('div', {}, [el('b', {}, [o.ten, ' ', vt(o)]), el('span', { class: 'sum' }, [vnd(o.tong)])]),
        el('p', {}, [o.n + ' buổi · ' + o.hi + ' buổi ≥ 6 HS · ' + o.lo + ' buổi < 6 HS' + (o.bonus ? ' · bonus ' + vnd(o.bonus) : '') + (o.ct ? ' · cộng/trừ ' + vnd(o.ct) : '')]), lv(o), el('p', { style: 'margin:8px 0 0' }, [btn(o)])]); }))]));
    /* chi tiết từng buổi: chọn 1 người */
    function detail(vtr, title) {
      var P = j.ds.filter(function (o) { return o.vt === vtr; }); if (!P.length) return;
      var s = el('select', { 'aria-label': 'Người dạy' }, P.map(function (o, i) { return el('option', { value: i }, [o.ten + ' (' + o.n + ' buổi)']); })), t = el('div', { class: 'lg-sc' });
      s.onchange = function () { var o = P[s.value]; t.textContent = ''; t.append(tbl('lg-t', ['Ngày', 'Giờ học', 'Phòng', 'Lớp học', 'Cấp độ', { n: 'Buổi' }, { n: 'Sĩ số' }, { n: 'Đơn giá' }, { n: 'Bonus' }, { n: 'Cộng/trừ' }, { n: 'Thành tiền' }],
        o.ds.map(function (x) { return [x.thu + ' ' + dm(x.ngay), x.gio, x.phong, x.lop, x.cd, { n: x.buoi }, { n: x.hs }, { n: vnd(x.gia) }, { n: x.bonus ? vnd(x.bonus) : '' }, { n: x.ct ? vnd(x.ct) : '' }, { n: vnd(x.gia + x.bonus + x.ct), c: 'sum' }]; }))); };
      s.onchange(); body.append(el('div', { class: 'lg-box' }, [el('div', { class: 'lg-bar', style: 'margin:0 0 10px' }, [el('h3', { style: 'flex:1 1 auto;margin:0' }, [title]), s]), t]));
    }
    detail('GV', 'II. Chi tiết từng buổi dạy của giáo viên'); detail('TA', 'III. Chi tiết từng buổi trợ giảng');
    function open(o) {
      var ck = el('input', { type: 'checkbox' }), view = el('div', { class: 'lg-sc' }), dlg = el('dialog', { class: 'lg-dlg', 'aria-label': 'Phiếu lương ' + o.ten });
      var go = el('button', { class: 'btn', type: 'button' }, ['🖨 In phiếu']), x = el('button', { class: 'btn white', type: 'button' }, ['Đóng']);
      ck.onchange = function () { view.textContent = ''; view.append(slip(o, thang, ck.checked)); }; ck.onchange();
      go.onclick = function () { print([o], thang, ck.checked); }; x.onclick = function () { dlg.close(); }; dlg.onclose = function () { dlg.remove(); };
      dlg.append(el('div', { class: 'lg-act' }, [go, x, el('label', {}, [ck, ' Kèm chi tiết từng buổi'])]), view); document.body.append(dlg); dlg.showModal();
    }
  }
  window.PKLuong = { mount: mount, clear: clear, chu: chu };
})();
