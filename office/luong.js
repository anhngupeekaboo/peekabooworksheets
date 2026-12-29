/* Mục 🔒 Tính lương của Dashboard: bảng lương tháng + phiếu lương in được, hình thức theo bảng lương và phiếu lương của Peekaboo CRM.
   Số liệu do Apps Script tính (luong_ trong assign/apps-script.gs) và chỉ trả về khi đúng mã.
   Mã không lưu vào trình duyệt: chỉ nằm trong biến khi mục này đang mở, rời mục là mất. */
(function () {
  var LOGO = new URL('../assets/home/logo.png', document.currentScript ? document.currentScript.src : location.href).href;
  var el = function (t, a, k) {
    var e = document.createElement(t);
    for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else e.setAttribute(x, a[x]); }
    (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); });
    return e;
  };
  var css = '.lg-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:18px 0 14px}.lg-bar h2{margin:0;font-size:24px;flex:1 1 auto}.lg-bar select{font:inherit;font-weight:800;color:#8a4f00;border:2px solid #c77b01;border-radius:999px;padding:7px 14px;background:#fff}' +
    '.lg-w{background:#fff3e0;border:2px solid #f5b461;border-radius:16px;padding:10px 14px;margin:16px 0}.lg-w p{margin:4px 0}.lg-m{color:#75693f;font-size:14px}.lg-no{color:#b3261e;font-weight:800}' +
    '.lg-lock{background:#fff;border:2px solid #f1dfa0;border-radius:20px;padding:20px;margin:18px 0;max-width:440px}.lg-lock input{font:inherit;font-size:20px;padding:9px 14px;border:2px solid #33479C;border-radius:12px;width:180px;-webkit-text-security:disc;margin:0 8px 8px 0}' +
    '.lg-dlg{border:0;border-radius:18px;padding:16px;max-width:800px;width:calc(100% - 24px)}.lg-dlg::backdrop{background:rgba(20,28,66,.55)}.lg-act{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 12px;position:sticky;top:0;z-index:1}' +
    /* tờ bảng lương + tờ phiếu, theo mẫu CRM */
    '.lg-s{background:#fff;color:#1f1f1f;font-family:Nunito,Arial,sans-serif;font-size:14px;line-height:1.4;border-radius:18px;padding:18px}.lg-hd{display:flex;justify-content:space-between;align-items:center;gap:12px;color:#fff;background:linear-gradient(135deg,#9e5c05,#c77b01);border-radius:16px;padding:14px 18px}' +
    '.lg-hd b{display:block;font-size:18px;font-weight:900}.lg-hd span{font-weight:800;font-size:13.5px}.lg-hd div:last-child{text-align:right;font-size:12px;font-weight:800}.lg-hd small{display:block;font-size:11.5px;font-weight:400}' +
    '.lg-k{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:14px 0}.lg-k>div{display:flex;align-items:center;gap:12px;border-radius:16px;padding:14px;color:#fff}.lg-k i{font-style:normal;font-size:22px;width:44px;height:44px;flex-shrink:0;border-radius:12px;background:rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center}' +
    '.lg-k small{display:block;font-weight:900;font-size:12.5px}.lg-k b{display:block;font-size:20px;font-weight:900;white-space:nowrap}.lg-k em{display:block;font-style:normal;font-size:12px}.lg-k .k1{background:linear-gradient(135deg,#ffc61d,#fdde5f);color:#3d2f00}.lg-k .k2{background:linear-gradient(135deg,#6a5be0,#8d83f5)}.lg-k .k3{background:linear-gradient(135deg,#ffa240,#ffc653);color:#3d2400}.lg-k .k4{background:linear-gradient(135deg,#08c29b,#4febbc);color:#00382b}' +
    '.lg-s h3{font-size:15px;margin:16px 0 12px;color:#2a2a2a}.lg-tb{border:2px solid #ffe08a;border-radius:14px;overflow:hidden}.lg-t{width:100%;border-collapse:collapse}.lg-t th{background:#fff0bf;color:#6b4a00;font-size:12.5px;font-weight:900;text-transform:uppercase;padding:11px 8px;border-bottom:2px solid #ffe08a;white-space:nowrap}' +
    '.lg-t td{padding:12px 8px;text-align:center;border-bottom:1px solid #f3f0e6}.lg-t tr:last-child td{border-bottom:0}.lg-t .n,.lg-t th.n{text-align:right;white-space:nowrap;font-size:15px}.lg-t th.n{font-size:12.5px}.lg-nm{color:#8a5200;font-size:15px}.lg-g{color:#137a4c;font-weight:900;font-size:15px}.lg-b{color:#6b4a00;font-weight:900;font-size:15px}.lg-t .o{color:#a35a00}.lg-t .g{color:#137a4c}' +
    '.lg-vt,.lg-ch,.lg-cx{display:block;width:fit-content;white-space:nowrap;margin:3px auto 0;border-radius:999px;font-size:11px;font-weight:900;padding:2px 9px}.lg-vt{background:#9e5c05;color:#fff}.lg-vt.ta{background:#17c1e8;color:#00313c}.lg-ch{background:#ffc61d;color:#3d2f00}.lg-cx{border-radius:6px;background:#f9d3d6;color:#a3182a}' +
    '.lg-lv{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:300px;margin:auto}.lg-lv span{background:#cfe6da;color:#0b3b25;border:1px solid #a9d3bf;border-radius:6px;padding:2px 7px;font-size:11.5px;font-weight:800;white-space:nowrap}.lg-lv .lo{background:#fff1cc;color:#4d3800;border-color:#ffe08a}' +
    '.lg-pb{all:unset;cursor:pointer;display:block;width:fit-content;margin:6px auto 0;color:#33479C;font-weight:800;font-size:13px;text-decoration:underline;padding:4px}.lg-pb:focus-visible{outline:2px solid #33479C;border-radius:6px}' +
    '.lg-ft{display:flex;justify-content:space-between;gap:10px;border-top:1px dashed #ccc;margin-top:20px;padding-top:10px;font-size:12px;font-weight:800;color:#4b5363}' +
    /* phiếu lương Mẫu 1: trang 1 tổng hợp, trang 2 chi tiết từng buổi */
    '.lg-f,.lg-f *{box-sizing:border-box}.lg-f{padding:26px 30px}.lg-f p,.lg-f h1,.lg-f h4{margin:0}.lg-ft1{display:flex;justify-content:space-between;align-items:center;gap:14px;border-bottom:4px solid #F5931E;padding-bottom:12px}.lg-ft1 img{height:54px}.lg-ft1 div{text-align:right}.lg-ft1 h1{font:800 26px/1.15 "Baloo 2",Nunito,sans-serif;color:#33479C}' +
    '.lg-hi{display:flex;justify-content:space-between;align-items:center;gap:14px;margin:18px 0;background:#33479C;color:#fff;border-radius:16px;padding:16px 22px}.lg-hi b{display:block;font:800 25px/1.3 "Baloo 2",Nunito,sans-serif}.lg-hi div:last-child{text-align:right}.lg-hi div:last-child b{font-size:34px;color:#FFD84D;white-space:nowrap}.lg-hi i{font-size:12.5px}' +
    '.lg-f h4{color:#33479C;font-size:16px;margin:16px 0 6px}.lg-u{width:100%;border-collapse:collapse}.lg-u th{background:#33479C;color:#fff;text-align:left;padding:8px 10px;font-size:13px;white-space:nowrap}.lg-u td{padding:7px 10px;border-bottom:1px solid #e2e6f3}.lg-u .mid{text-align:center}.lg-u .n{text-align:right;white-space:nowrap}' +
    '.lg-sum{margin:16px 0 20px;border:2px solid #dfe4f5;border-radius:14px;padding:12px 20px}.lg-sum p{display:flex;justify-content:space-between;gap:10px;padding:2px 0}.lg-sum .big{border-top:2px solid #F5931E;margin-top:6px;padding-top:8px;font-size:18px;font-weight:800}.lg-sum .big b{color:#b85f00;white-space:nowrap}' +
    '.lg-sg{display:flex;justify-content:space-between;text-align:center;padding:0 50px 80px}.lg-sg b{display:block}.lg-dt{border-top:4px solid #F5931E;padding-top:6px;margin-top:10px}.lg-2c{display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:start}.lg-2c .lg-u{font-size:12.5px}.lg-2c .lg-u th{padding:6px 5px;font-size:11.5px}.lg-2c .lg-u td{padding:4px 5px;white-space:nowrap}.lg-2c .lg-u td.lop{white-space:normal}.lg-2c small{display:block;color:#7a4300;font-size:11px;font-weight:800}.lg-2c .t td{background:#fff3c4}.lg-key{font-size:12.5px;color:#4b5363;margin:0 0 8px!important}' +
    '.lg-tab{display:inline-flex;border:2px solid #33479C;border-radius:999px;overflow:hidden}.lg-tab button{all:unset;cursor:pointer;padding:8px 16px;font-weight:800;color:#33479C;background:#fff}.lg-tab button[aria-pressed=true]{background:#33479C;color:#fff}.lg-tab button:focus-visible{outline:3px solid #F5931E;outline-offset:-3px}.lg-mt{background:#eef4ff;border-color:#a9bdf0}.lg-mt div{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.lg-mt select,.lg-mt input{font:inherit;padding:8px 12px;border:2px solid #33479C;border-radius:12px;background:#fff}.lg-mt input{width:150px;text-align:right}' +
    '.lg-nut{display:flex;flex-wrap:wrap;justify-content:center;gap:2px 12px}.lg-nut .lg-pb{margin:6px 0 0}.lg-cuon{overflow-x:auto;margin-top:14px}.lg-cuon:focus-visible{outline:2px solid #33479C}.lg-ct td{white-space:nowrap}.lg-ct .cong td{background:#fff3c4;font-weight:800;border-top:2px solid #F5931E}.lg-them{margin-top:12px!important;font-size:16px;text-align:right}@media screen and (max-width:760px){.lg-nut{justify-content:flex-start}.lg-act .btn{font-size:14px;padding:9px 12px}.lg-ct{font-size:12.5px}.lg-ct td,.lg-ct th{padding-left:4px;padding-right:4px;font-size:12.5px}.lg-dlg .lg-ct tr>:first-child{display:none}}@media print{.lg-print .lg-cuon{overflow:visible}.lg-print .lg-ct{font-size:11.5px}.lg-print .lg-ct td{padding:3px 5px;white-space:normal}.lg-print .lg-ct th{padding:6px 5px;font-size:11px}.lg-print .lg-nut{display:none}}' +
    '.lg-u.lg-gio th{white-space:normal}.lg-them2{display:block;font-size:12.5px;font-weight:700;color:#4b5363}.lg-them2 b{color:#137a4c;font-weight:900}.lg-print{display:none}' +
    '@media screen and (max-width:760px){.lg-s{padding:10px}.lg-k{grid-template-columns:1fr 1fr;gap:8px}.lg-k>div{padding:10px;gap:8px}.lg-k i{display:none}.lg-k b{font-size:17px}.lg-big thead{display:none}.lg-big .lg-t,.lg-big tbody{display:block}.lg-big tr{display:grid;grid-template-columns:1fr auto;gap:4px 10px;padding:12px;border-bottom:2px solid #f3e6bd}.lg-big tr:last-child{border-bottom:0}.lg-big td{display:block;padding:0;border:0;text-align:left}' +
    '.lg-big td.n{grid-column:1/-1;text-align:left}.lg-big td[data-l]:before{content:attr(data-l) ": ";color:#5c5c5c;font-size:13px;font-weight:400}.lg-big td.lvc{grid-column:1/-1;order:9}.lg-big .lg-lv{justify-content:flex-start;max-width:none;margin:4px 0}.lg-big .lg-vt,.lg-big .lg-ch,.lg-big .lg-cx{display:inline-block;margin:0 0 0 6px}.lg-big .lg-pb{margin:2px 0 0}.lg-big .sumc{grid-column:1/-1;order:8;font-size:18px;font-weight:900}.lg-big .sumc:before{font-size:15px!important}' +
    '.lg-dlg{padding:10px}.lg-dlg .lg-s{padding:0}.lg-dlg .lg-f{padding:4px}.lg-ft1 img{height:38px}.lg-ft1 h1{font-size:20px}.lg-hi{flex-direction:column;align-items:flex-start;padding:14px 16px;gap:8px}.lg-hi div:last-child{text-align:left}.lg-hi div:last-child b{font-size:30px}.lg-u td,.lg-u th{padding-left:5px;padding-right:5px}.lg-u{font-size:13px}.lg-sum{padding:10px 12px}.lg-sum .big{font-size:16px}.lg-sg{padding:0 6px 60px}.lg-2c{grid-template-columns:1fr;gap:0}.lg-2c>table+table thead{display:none}.lg-2c .lg-u{table-layout:fixed}.lg-2c .lg-u .a{width:26px}.lg-2c .lg-u .b{width:74px}.lg-2c .lg-u .c4{width:38px}.lg-2c .lg-u .n{width:66px}.lg-hd{padding:10px 12px;flex-direction:column;align-items:flex-start;gap:4px}.lg-hd div:last-child{text-align:left}.lg-hd small{display:inline;margin-left:8px}.lg-hd b{font-size:15px}.lg-hd span{font-size:12px}}' +
    '@media print{@page{size:A4;margin:9mm}body.lg-pr>*:not(.lg-print){display:none!important}body.lg-pr{background:#fff!important}body.lg-pr .lg-print{display:block}.lg-print .lg-s{padding:0;border-radius:0;break-after:page;font-size:12.5px;-webkit-print-color-adjust:exact;print-color-adjust:exact}.lg-print .lg-s:last-child{break-after:auto}.lg-print .lg-f{font-size:13.5px}.lg-print .lg-dt{break-before:page;margin-top:0;border-top:0;padding-top:0}.lg-print .lg-dt h4{margin-top:0}.lg-dt.mot{margin-bottom:24px}.lg-print .lg-dt.mot{break-before:auto;border-top:4px solid #F5931E;padding-top:8px}.lg-print .lg-2c .lg-u td{padding:1.5px 5px;line-height:1.35}.lg-print .lg-2c .lg-u{font-size:12px}.lg-print .lg-dt+.lg-ft{margin-top:10px}.lg-print .lg-pb{display:none}' +
    '.lg-s tr,.lg-sum,.lg-ft,.lg-k{break-inside:avoid}.lg-print .lg-k b{font-size:16px}.lg-print .lg-k i{display:none}.lg-print .lg-t td{padding:6px 3px}.lg-print .lg-t th{font-size:9.5px;padding:7px 3px;white-space:normal}.lg-print .lg-t .n{font-size:11.5px;padding-right:6px}.lg-print .lg-t th.n{font-size:9.5px}.lg-print .lg-lv span{font-size:9px;padding:1px 4px}.lg-print .lg-lv{gap:3px;max-width:224px}.lg-print .lg-nm{font-size:13px}}';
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
    var m = {}; o.ds.forEach(function (x) { var pd = x.cd === 'Phụ đạo', hi = pd || x.hs >= 6, k = x.cd + '|' + hi + '|' + x.gia; (m[k] = m[k] || { cd: x.cd, pd: pd, hi: hi, gia: x.gia, n: 0 }).n++; });
    return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return b.n - a.n; });
  }
  var pad = function (n) { return ('0' + n).slice(-2); };
  function ky(m) { var y = +m.slice(0, 4), t = +m.slice(5); return '01/' + pad(t) + '/' + y + ' - ' + pad(new Date(y, t, 0).getDate()) + '/' + pad(t) + '/' + y; }
  function head(title, thang, more) {
    var d = new Date();
    return el('div', { class: 'lg-hd' }, [el('div', {}, [el('b', {}, ['🧸 PEEKABOO ENGLISH CENTER']), el('span', {}, [title])]),
      el('div', {}, ['Kỳ: ' + ky(thang) + (more || ''), el('small', {}, ['Xuất lúc: ' + pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes())])])]);
  }
  function foot() { return el('div', { class: 'lg-ft' }, [el('span', {}, ['📍 85 Hoàng Hoa Thám, Phú Lợi, TP.HCM']), el('span', {}, ['📞 Hotline: 0888 54 51 59'])]); }
  var td = function (c, k) { return el('td', c ? { class: c } : {}, k); }, th = function (c, t) { return el('th', c ? { class: c } : {}, [t]); };

  /* bảng chi tiết từng buổi dạy / trợ giảng, và từng ca văn phòng */
  function partDay(gv, a, from) {
    return el('table', { class: 'lg-u' }, [el('thead', {}, [el('tr', {}, [th('a', '#'), th('b', 'Ngày'), th('lop', gv ? 'Lớp [buổi]' : 'Trợ giảng lớp'), th('mid c4', 'Sĩ số'), th('n', 'Tiền')])]),
      el('tbody', {}, a.map(function (x, k) {
        var note = [x.bonus ? (x.test ? 'TEST, ' : '') + 'bonus ' + kk(x.bonus) : '', x.ct ? (x.ct > 0 ? 'cộng ' : 'trừ ') + vnd(Math.abs(x.ct)) : ''].filter(Boolean).join(' · ');
        return el('tr', x.bonus ? { class: 't' } : {}, [td('a', [from + k + 1]), td('b', [x.thu + ' ' + dm(x.ngay)]), td('lop', [el('b', {}, [x.lop]), x.buoi === '' ? '' : ' [' + x.buoi + ']', note ? el('small', {}, [note]) : null]),
          td('mid c4', [x.cd === 'Phụ đạo' ? '–' : x.hs || '–']), td('n', [el('b', {}, [Number(x.gia + x.bonus + x.ct).toLocaleString('vi-VN')])])]);
      }))]);
  }
  function partCa(o, a, from) {
    return el('table', { class: 'lg-u' }, [el('thead', {}, [el('tr', {}, [th('a', '#'), th('b', 'Ngày'), th('lop', 'Giờ làm'), th('mid c4', 'Số giờ')].concat(o.thang ? [] : [th('n', 'Tiền')]))]),
      el('tbody', {}, a.map(function (x, k) { return el('tr', {}, [td('a', [from + k + 1]), td('b', [thu(x.ngay) + ' ' + dm(x.ngay)]), td('lop', [x.vao + ' - ' + x.ra, x.tru ? el('small', {}, ['trừ ' + so2(x.tru) + ' giờ trợ giảng']) : null]), td('mid c4', [el('b', {}, [so2(x.gio)])])].concat(o.thang ? [] : [td('n', [Math.round(x.gio * o.gia).toLocaleString('vi-VN')])])); }))]);
  }
  function hai(ds, part) { var h = Math.ceil(ds.length / 2); return el('div', { class: 'lg-2c' }, [part(ds.slice(0, h), 0), h < ds.length ? part(ds.slice(h), h) : null]); }
  function dauPhieu(thang) { return el('div', { class: 'lg-ft1' }, [el('img', { src: LOGO, alt: 'Peekaboo English Center' }), el('div', {}, [el('h1', {}, ['PHIẾU LƯƠNG']), el('b', {}, ['Tháng ' + ml(thang)])])]); }
  function ky2() { return el('div', { class: 'lg-sg' }, [el('div', {}, [el('b', {}, ['Người nhận']), el('i', {}, ['(Ký, ghi rõ họ tên)'])]), el('div', {}, [el('b', {}, ['Người lập phiếu']), el('i', {}, ['(Ký, ghi rõ họ tên)'])])]); }
  /* phiếu lương của 1 người (Mẫu 1): trang 1 tổng hợp, trang 2 bảng chi tiết từng buổi.
     vp = phần giờ làm văn phòng của chính người đó: gộp chung một phiếu, tiền giờ làm và tiền trợ giảng cộng lại */
  function slip(o, thang) { return phieu([o], null, thang); }
  function phieu(D, vp, thang) {
    var lop = {}, i = 1, ten = vp ? PKVP.full(vp.ten) : D[0].ten, S = function (k) { return D.reduce(function (a, o) { return a + o[k]; }, 0); };
    var T = [].concat.apply([], D.map(function (o) { return o.ds; })).filter(function (x) { return x.bonus; }), tong = S('tong') + (vp ? vp.tong : 0), gvs = D.filter(function (o) { return o.vt === 'GV'; });
    D.forEach(function (o) { o.ds.forEach(function (x) { lop[x.lop] = 1; }); });
    var row = function (t, n, c) { return el('p', c ? { class: c } : {}, [el('span', {}, [t]), el('b', {}, [typeof n === 'number' ? vnd(n) : n])]); };
    var bangCd = function (o) {
      return [el('h4', {}, [i++ + '. ' + (vp ? (o.vt === 'GV' ? 'Lương dạy' : 'Lương trợ giảng') : 'Lương') + ' theo cấp độ']),
        el('table', { class: 'lg-u' }, [el('thead', {}, [el('tr', {}, [th('', 'Cấp độ'), th('', 'Sĩ số'), th('mid', 'Số buổi'), th('n', 'Đơn giá'), th('n', 'Thành tiền')])]),
          el('tbody', {}, groups(o).map(function (g) { return el('tr', {}, [td('', [el('b', {}, [g.cd])]), td('', [g.pd ? 'Giá cố định' : g.hi ? 'Từ 6 HS' : 'Dưới 6 HS']), td('mid', [g.n]), td('n', [vnd(g.gia)]), td('n', [el('b', {}, [vnd(g.n * g.gia)])])]); }))])];
    };
    var chucVu = (vp ? ['Văn phòng'] : []).concat(gvs.length ? ['Giáo viên'] : [], D.length > gvs.length ? ['Trợ giảng'] : []).join(' + ');
    var K = [dauPhieu(thang),
      el('div', { class: 'lg-hi' }, [el('div', {}, ['Họ tên', el('b', {}, [ten]), chucVu + (vp ? ' · ' + vp.ds.length + ' ca' : '') + ' · ' + S('n') + ' buổi · ' + Object.keys(lop).length + ' lớp']),
        el('div', {}, ['Tổng thực lãnh', el('b', {}, [vnd(tong)]), el('i', {}, [chu(tong) + ' chẵn'])])])];
    D.forEach(function (o) { K = K.concat(bangCd(o)); });
    if (vp) K.push(el('h4', {}, [i++ + '. Lương giờ làm văn phòng']), el('table', { class: 'lg-u lg-gio' }, [el('thead', {}, [el('tr', {}, [th('', 'Giờ theo lịch'), th('', 'Trừ giờ trùng lớp'), th('mid', 'Giờ tính lương'), th('n', 'Đơn giá'), th('n', 'Thành tiền')])]),
      el('tbody', {}, [el('tr', {}, [td('', [el('b', {}, [so2(vp.gio + (vp.tru || 0)) + ' giờ'])]), td('', [vp.tru ? '- ' + so2(vp.tru) + ' giờ' : '–']), td('mid', [so2(vp.gio)]), td('n', [vnd(vp.gia)]), td('n', [el('b', {}, [vnd(vp.tong)])])])])]));
    if (T.length) K.push(el('h4', {}, [i++ + '. Bonus buổi TEST']), el('p', {}, [T.map(function (x) { return x.lop + (x.buoi === '' ? '' : ' [' + x.buoi + ']') + ' ngày ' + dm(x.ngay) + ': ' + kk(x.bonus); }).join(' · ')]));
    K.push(el('div', { class: 'lg-sum' }, D.map(function (o) { return row(o.vt === 'GV' ? 'Lương tiết dạy' : 'Lương trợ giảng', o.tiet); }).concat([vp ? row('Lương giờ làm văn phòng', vp.tong) : null, row('Bonus video', S('bonus')), row('Cộng / trừ khác', S('ct')), row('TỔNG THỰC LÃNH', tong, 'big')])), ky2());
    D.forEach(function (o, k) {
      K.push(el('div', { class: 'lg-dt' + (k ? ' mot' : '') }, [el('h4', {}, [i++ + '. Chi tiết từng buổi' + (vp && o.vt !== 'GV' ? ' trợ giảng' : '') + ': ' + ten + ', tháng ' + ml(thang)]), o.ds.some(function (x) { return x.bonus; }) ? el('p', { class: 'lg-key' }, ['Dòng màu vàng là buổi có bonus, số tiền đã gồm bonus.']) : null,
        hai(o.ds, function (a, from) { return partDay(o.vt === 'GV', a, from); })]));
    });
    if (vp && vp.ds.length) K.push(el('div', { class: 'lg-dt mot' }, [el('h4', {}, [i + '. Chi tiết từng ca văn phòng']), hai(vp.ds, function (a, from) { return partCa(vp, a, from); })]));
    return el('article', { class: 'lg-s lg-f' }, K.concat([foot()]));
  }
  /* nối người trong bảng Giáo viên với chính họ trong bảng Văn phòng: "QUỲNH TA" là QUYNH, "MS HOÀI" chỉ là "Ms Hoài" */
  function cung(o, n) { return khoa(o.ten) === khoa(n.ten) && (o.vt !== 'GV' || /^\s*MS\b/i.test(n.ten)); }
  function gop(j, v) {
    if (!j || !j.ok || !v || !v.ok) return;
    v.ds.forEach(function (n) {
      if (n.thang) return;
      n.day = j.ds.filter(function (o) { return o.n && cung(o, n); }); n.day.forEach(function (o) { o.vp = n; });
      n.them = n.day.reduce(function (a, o) { return a + o.tong; }, 0);
    });
  }
  /* tờ bảng lương cả trung tâm */
  function sheet(j, thang, open) {
    var S = function (k, vt) { return j.ds.reduce(function (a, o) { return a + (!vt || o.vt === vt ? o[k] : 0); }, 0); };
    var tr = function (n) { return (n / 1e6).toFixed(1) + ' tr'; };
    var card = function (c, i, a, b, d) { return el('div', { class: c }, [el('i', { 'aria-hidden': 'true' }, [i]), el('div', {}, [el('small', {}, [a]), el('b', {}, [b]), d ? el('em', {}, [d]) : null])]); };
    var cell = function (c, l, k) { var t = td(c, k); if (l) t.setAttribute('data-l', l); return t; };
    return el('article', { class: 'lg-s' }, [head('BẢNG CHẤM CÔNG & LƯƠNG GIÁO VIÊN', thang, ' • Ngưỡng ≥6 / <6 HS • Tất cả GV & TA'),
      el('div', { class: 'lg-k' }, [card('k1', '📅', 'Tổng Buổi Dạy', S('n', 'GV'), S('cham', 'GV') + ' đã chấm • ' + (S('n', 'GV') - S('cham', 'GV')) + ' chờ'),
        card('k2', '👥', 'Phân Bổ Sĩ Số', S('hi', 'GV') + ' / ' + S('lo', 'GV'), '≥6 HS (' + S('hi', 'GV') + 'b) • <6 HS (' + S('lo', 'GV') + 'b)'),
        card('k3', '🎁', 'Bonus & Cộng/Trừ', vnd(S('bonus') + S('ct'))),
        card('k4', '👛', 'Tổng Thực Lãnh', vnd(S('tong')), 'GV: ' + tr(S('tong', 'GV')) + ' • TA: ' + tr(S('tong', 'TA')))]),
      el('h3', {}, ['📋 BẢNG TỔNG HỢP CÔNG & LƯƠNG THEO CẤP ĐỘ — SĨ SỐ (LUONG GV)']),
      el('div', { class: 'lg-tb lg-big' }, [el('table', { class: 'lg-t' }, [el('thead', {}, [el('tr', {}, [th('', 'Giáo viên / TA'), th('', 'Buổi (chấm)'), th('', '≥6 HS'), th('', '<6 HS'), th('', 'Chi tiết theo cấp độ & mức giá'), th('n', 'Lương tiết'), th('n', 'Bonus/khác'), th('n', 'Thực lãnh')])]),
        el('tbody', {}, j.ds.map(function (o) {
          var b = null; if (open) { b = el('button', { class: 'lg-pb', type: 'button', 'aria-label': 'Phiếu lương ' + o.ten }, ['🖨 Phiếu lương']); b.onclick = function () { open(o); }; b = el('div', { class: 'lg-nut' }, [nutCt(o, thang), b]); }
          return el('tr', {}, [td('', [el('span', { class: 'lg-nm' }, [o.ten]), el('span', { class: 'lg-vt' + (o.vt === 'TA' ? ' ta' : '') }, [o.vt]), o.ds.some(function (x) { return !x.ok; }) ? el('span', { class: 'lg-cx' }, [o.vt === 'TA' ? 'Chưa có đơn giá' : 'Chưa có LUONG GV']) : null, o.coDinh ? el('span', { class: 'lg-ch' }, ['Lương tháng cố định']) : null, b]),
            td('', [el('b', {}, [o.n + 'b']), el('span', { class: 'lg-ch' }, [o.cham + '/' + o.n])]), cell('lg-g', '≥6 HS', [o.hi]), cell('lg-b', '<6 HS', [o.lo]),
            td('lvc', [el('div', { class: 'lg-lv' }, groups(o).map(function (g) { return el('span', g.hi ? {} : { class: 'lo' }, [g.cd + (g.pd ? ': ' : g.hi ? ' (≥6): ' : ' (<6): ') + g.n + 'b' + (o.coDinh ? '' : ' × ' + kk(g.gia))]); }))]),
            cell('n', 'Lương tiết', [vnd(o.tiet)]), cell('n o', 'Bonus/khác', [vnd(o.bonus + o.ct)]), cell('n g sumc', 'Thực lãnh', [vnd(o.tong)])]);
        }))])]), foot()]);
  }
  /* rà file Lịch dạy từ chính các buổi vừa tính: tien = ảnh hưởng tiền lương, so = chỉ là số buổi ghi lệch */
  function raLich(j) {
    var tien = [], so = [], lop = {}, at = function (x) { return dm(x.ngay) + ' (' + x.gio + ')'; };
    j.ds.forEach(function (o) {
      if (o.vt !== 'GV') return; var ca = {};
      o.ds.forEach(function (x) {
        if (x.gio) { var k = x.ngay + '|' + x.gio; (ca[k] = ca[k] || []).push(x); }
        if (x.cd === 'Phụ đạo' || /^BỔ TRỢ/.test(x.lop)) return;
        if (!x.hs) tien.push('Lớp ' + x.lop + ' ngày ' + at(x) + ' của ' + o.ten + ' chưa ghi sĩ số, đang tính giá dưới 6 HS.');
        (lop[x.lop] = lop[x.lop] || []).push(x);
      });
      Object.keys(ca).forEach(function (k) { var a = ca[k]; if (a.length > 1) tien.push(o.ten + ' có ' + a.length + ' lớp cùng giờ ngày ' + at(a[0]) + ': ' + a.map(function (x) { return x.lop; }).join(', ') + '. Đang tính tiền cả ' + a.length + ' lớp.'); });
    });
    j.trong.forEach(function (x) { if (typeof x.buoi === 'number') (lop[x.lop] = lop[x.lop] || []).push(x); });
    Object.keys(lop).forEach(function (n) {
      var a = lop[n].sort(function (x, y) { return x.ngay < y.ngay ? -1 : x.ngay > y.ngay ? 1 : x.gio < y.gio ? -1 : 1; }), doi = [];
      a.forEach(function (x, i) {
        var t = a[i - 1]; if (!t) return;
        if (t.hs && x.hs && (t.hs >= 6) !== (x.hs >= 6)) doi.push('từ ' + dm(x.ngay) + ' là ' + x.hs + ' HS (trước đó ' + t.hs + ')');
        if (t.ngay === x.ngay || typeof t.buoi !== 'number' || typeof x.buoi !== 'number' || x.buoi === t.buoi + 1) return;
        so.push('Lớp ' + n + ': ngày ' + dm(t.ngay) + ' ghi buổi ' + t.buoi + ', ngày ' + dm(x.ngay) + ' ghi buổi ' + x.buoi + (x.buoi === t.buoi ? ' (trùng số).' : x.buoi > t.buoi ? ' (thiếu ' + (x.buoi - t.buoi - 1) + ' buổi ở giữa).' : ' (số bị lùi).'));
      });
      if (doi.length) tien.push('Lớp ' + n + ' đổi mức giá vì sĩ số qua mốc 6: ' + doi.join('; ') + '.');
    });
    return { tien: tien, so: so };
  }
  /* ===== Văn phòng: tính theo giờ trong Lịch làm việc, ai hưởng lương tháng thì cố định ===== */
  var so2 = function (n) { return (Math.round(n * 100) / 100).toLocaleString('vi-VN'); };
  var THU = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'], thu = function (s) { return THU[new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)).getDay()]; };
  var ngayLam = function (o) { var m = {}; o.ds.forEach(function (x) { m[x.ngay] = 1; }); return Object.keys(m).length; };
  var phut = function (t) { var m = String(t).match(/(\d{1,2}):(\d\d)/); return m ? +m[1] * 60 + +m[2] : 0; };
  /* giờ trực trùng giờ trợ giảng / dạy: trừ khỏi giờ văn phòng, buổi đó tính tiền ở bảng giáo viên. Người lương tháng không trừ gì. */
  function truGio(j) {
    if (!j.ok) return j;
    j.daTru = [];
    j.ds.forEach(function (o) {
      if (o.thang) return;
      j.trung.filter(function (t) { return t.ten === o.ten; }).forEach(function (t) {
        var h = t.gio.split(' - '), a = phut(h[0]), b = phut(h[1]), tru = 0;
        o.ds.forEach(function (x) {
          if (x.ngay !== t.ngay) return;
          /* đếm từng 5 phút, để 2 buổi chồng nhau không bị trừ hai lần */
          x.bo = x.bo || {}; for (var m = Math.max(a, phut(x.vao)); m < Math.min(b, phut(x.ra)); m += 5) if (!x.bo[m]) { x.bo[m] = 1; tru += 5; }
        });
        if (tru) j.daTru.push({ ten: o.ten, ngay: t.ngay, gio: t.gio, lop: t.lop, tru: tru / 60, tien: Math.round(tru / 60 * o.gia) });
      });
      o.tru = 0; o.ds.forEach(function (x) { x.tru = Object.keys(x.bo || {}).length * 5 / 60; x.gio -= x.tru; o.tru += x.tru; });
      if (!o.tru) return;
      var S = function (f) { return o.ds.reduce(function (a, x) { return a + (f(x) ? x.gio : 0); }, 0); };
      o.gio = S(function () { return true; }); o.daLam = S(function (x) { return x.ngay <= j.homNay; }); o.tong = Math.round(o.gio * o.gia);
    });
    return j;
  }
  /* người đã hưởng lương tháng ở Văn phòng: buổi dạy vẫn hiện nhưng không tính tiền */
  var khoa = function (s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'D').toUpperCase().replace(/^\s*MS\.?\s+/, '').replace(/\s+TA\s*$/, '').replace(/\s+/g, ''); };
  function coDinh(j, v) {
    j.coDinh = []; if (!v || !v.ok) { j.vpLoi = (v && v.error) || 'Không kết nối được.'; return j; }
    v.ds.filter(function (o) { return o.thang; }).forEach(function (n) {
      j.ds.forEach(function (o) {
        if (!cung(o, n)) return;
        o.coDinh = true; o.tiet = o.bonus = o.ct = o.tong = 0;
        o.ds.forEach(function (x) { x.gia = x.bonus = x.ct = 0; x.ok = true; x.tu = false; x.quy = 0; }); j.coDinh.push(o);
      });
    });
    j.ds.sort(function (a, b) { return a.vt === b.vt ? b.tong - a.tong : a.vt === 'GV' ? -1 : 1; });
    return j;
  }
  /* mỗi người 1 hàng để lưu vào Google Sheets: tên, vai trò, số buổi, giờ VP, lương dạy, lương TA, lương VP, bonus, cộng trừ, tổng */
  function hangLuu(j, v) {
    var hang = function (ten, D, n) {
      var S = function (k, vt) { return D.reduce(function (a, o) { return a + (!vt || o.vt === vt ? o[k] : 0); }, 0); }, vai = (n ? [n.ngoai ? 'Lương tháng' : 'Văn phòng'] : []).concat(D.some(function (o) { return o.vt === 'GV'; }) ? ['Giáo viên'] : [], D.some(function (o) { return o.vt === 'TA'; }) ? ['Trợ giảng'] : []).join(' + ');
      return [ten, vai, S('n'), n ? Math.round(n.gio * 100) / 100 : 0, S('tiet', 'GV'), S('tiet', 'TA'), n ? n.tong : 0, S('bonus'), S('ct'), S('tong') + (n ? n.tong : 0)];
    };
    return v.ds.map(function (n) { return hang(PKVP.full(n.ten), n.thang ? j.ds.filter(function (o) { return cung(o, n); }) : n.day || [], n); }).concat(j.ds.filter(function (o) { return !o.vp && !o.coDinh; }).map(function (o) { return hang(o.ten, [o], null); })).filter(function (r) { return r[9]; });
  }
  function slipVp(o, thang) {
    if (o.day && o.day.length) return phieu(o.day, o, thang);
    var row = function (t, v, c) { return el('p', c ? { class: c } : {}, [el('span', {}, [t]), el('b', {}, [v])]); };
    return el('article', { class: 'lg-s lg-f' }, [dauPhieu(thang),
      el('div', { class: 'lg-hi' }, [el('div', {}, ['Họ tên', el('b', {}, [PKVP.full(o.ten)]), o.ngoai ? 'Lương tháng cố định' : 'Văn phòng · ' + o.ds.length + ' ca · ' + ngayLam(o) + ' ngày']), el('div', {}, ['Tổng thực lãnh', el('b', {}, [vnd(o.tong)]), el('i', {}, [chu(o.tong) + ' chẵn'])])]),
      el('div', { class: 'lg-sum' }, [o.ngoai ? null : row('Tổng giờ làm theo lịch', so2(o.gio + (o.tru || 0)) + ' giờ'), o.tru ? row('Trừ giờ trùng lớp trợ giảng', '- ' + so2(o.tru) + ' giờ') : null, o.tru ? row('Giờ tính lương', so2(o.gio) + ' giờ') : null, o.thang ? row('Lương tháng cố định', vnd(o.thang)) : row('Đơn giá một giờ', vnd(o.gia)), row('TỔNG THỰC LÃNH', vnd(o.tong), 'big')]), ky2(),
      o.ds.length ? el('div', { class: 'lg-dt' }, [el('h4', {}, ['Chi tiết từng ca: ' + PKVP.full(o.ten) + ', tháng ' + ml(thang)]), hai(o.ds, function (a, from) { return partCa(o, a, from); })]) : null,
      foot()]);
  }
  function sheetVp(j, thang, open) {
    var S = function (k) { return j.ds.reduce(function (a, o) { return a + o[k]; }, 0); }, theoGio = j.ds.reduce(function (a, o) { return a + (o.thang ? 0 : o.tong); }, 0);
    var card = function (c, i, a, b, d) { return el('div', { class: c }, [el('i', { 'aria-hidden': 'true' }, [i]), el('div', {}, [el('small', {}, [a]), el('b', {}, [b]), el('em', {}, [d])])]); };
    var cell = function (c, l, k) { var t = td(c, k); t.setAttribute('data-l', l); return t; };
    return el('article', { class: 'lg-s' }, [head('BẢNG CHẤM CÔNG & LƯƠNG VĂN PHÒNG', thang),
      el('div', { class: 'lg-k' }, [card('k1', '🕘', 'Tổng Giờ Làm', so2(S('gio')) + ' giờ', 'đến nay: ' + so2(S('daLam')) + ' giờ'), card('k2', '👥', 'Nhân Viên', String(j.ds.length), j.ds.reduce(function (a, o) { return a + o.ds.length; }, 0) + ' ca làm'),
        card('k3', '⏱', 'Lương Theo Giờ', vnd(theoGio), 'giá ở SETTING cột K'), card('k4', '👛', 'Tổng Lương Văn Phòng', vnd(S('tong')), 'lương tháng: ' + vnd(S('tong') - theoGio))]),
      el('h3', {}, ['📋 BẢNG TỔNG HỢP GIỜ LÀM & LƯƠNG VĂN PHÒNG']),
      el('div', { class: 'lg-tb lg-big' }, [el('table', { class: 'lg-t' }, [el('thead', {}, [el('tr', {}, [th('', 'Nhân viên'), th('', 'Ca / ngày'), th('', 'Giờ cả tháng'), th('', 'Đã làm đến nay'), th('n', 'Đơn giá'), th('n', 'Lương văn phòng')])]),
        el('tbody', {}, j.ds.map(function (o) {
          var b = null; if (open) { b = el('button', { class: 'lg-pb', type: 'button', 'aria-label': 'Phiếu lương ' + PKVP.full(o.ten) }, ['🖨 Phiếu lương']); b.onclick = function () { open(o); }; b = el('div', { class: 'lg-nut' }, [nutCt(o, thang), b]); }
          return el('tr', {}, [td('', [el('span', { class: 'lg-nm' }, [PKVP.el(o.ten)]), !o.thang && !o.gia ? el('span', { class: 'lg-cx' }, ['Chưa có đơn giá']) : null, b]), cell('', 'Ca / ngày', [o.ngoai ? 'Không theo ca' : o.ds.length + ' ca / ' + ngayLam(o) + ' ngày']),
            cell('lg-g', 'Giờ cả tháng', [so2(o.gio)]), cell('lg-b', 'Đã làm đến nay', [so2(o.daLam)]), cell('n', 'Đơn giá', [o.thang ? 'Lương tháng' : vnd(o.gia) + '/giờ']), cell('n g sumc', 'Lương văn phòng', [vnd(o.tong), o.them ? el('span', { class: 'lg-them2' }, ['+ trợ giảng ' + vnd(o.them)]) : null, o.them ? el('span', { class: 'lg-them2' }, ['Phiếu gộp: ', el('b', {}, [vnd(o.tong + o.them)])]) : null])]);
        }))])]), foot()]);
  }
  function showVp(body, j, thang, save) {
    body.textContent = '';
    if (!j.ok) { body.append(el('p', { class: 'lg-no' }, [j.error === 'missing name' ? 'Apps Script chưa cập nhật bản mới, cần bấm Triển khai lại để mở lương Văn phòng.' : j.error || 'Không tải được dữ liệu.'])); return; }
    var W = [];
    if (j.dayLoi) W.push('Chưa tải được buổi trợ giảng (' + j.dayLoi + '). Phiếu lương đang chỉ có giờ văn phòng, bấm lại tab này trước khi in.');
    j.loi.forEach(function (x) { W.push(PKVP.full(x.ten) + ' ngày ' + dm(x.ngay) + ' chưa ghi đủ giờ vào và ra (' + x.o + '), chưa tính giờ này.'); });
    j.ds.forEach(function (o) {
      if (!o.thang && !o.gia && o.ds.length) W.push(PKVP.full(o.ten) + ' chưa có giá một giờ ở SETTING cột J-K, đang tính 0 đ.');
      if (o.thang && !o.ngoai && (!o.ds.length || +o.ds[0].ngay.slice(8) > 7)) W.push(PKVP.full(o.ten) + (o.ds.length ? ' có ca đầu tiên ngày ' + dm(o.ds[0].ngay) : ' chưa có ca nào trong lịch') + ', đang tính đủ lương cả tháng.');
    });
    if (j.homNay.slice(0, 7) === thang) W.push('Tháng chưa hết: Thực lãnh đang tính cả các ca đã xếp sau ngày ' + dm(j.homNay) + '.');
    var b1 = el('button', { class: 'btn', type: 'button' }, ['🖨 In bảng lương']), b2 = el('button', { class: 'btn', type: 'button' }, ['🖨 In tất cả phiếu']);
    b1.onclick = function () { print([sheetVp(j, thang)]); }; b2.onclick = function () { print(j.ds.filter(function (o) { return o.tong || o.them; }).map(function (o) { return slipVp(o, thang); })); };
    body.append(el('div', { class: 'lg-act', style: 'position:static' }, [b1, b2]), sheetVp(j, thang, function (o) { hop(PKVP.full(o.ten), function () { return slipVp(o, thang); }); }));
    if (W.length) body.append(el('div', { class: 'lg-w', role: 'note' }, [el('b', {}, ['⚠️ Cần xem lại (phần này không in ra)'])].concat(W.map(function (w) { return el('p', {}, ['• ' + w]); }))));
    if (j.daTru.length) body.append(el('div', { class: 'lg-w', role: 'note', style: 'background:#eefaf4;border-color:#9ed8bd' }, [el('b', {}, ['✂️ Đã tự trừ giờ trực trùng giờ lớp'])].concat(j.daTru.map(function (x) { return el('p', {}, ['• ' + PKVP.full(x.ten) + ' ngày ' + dm(x.ngay) + ': lớp ' + x.lop + ' (' + x.gio + '), trừ ' + so2(x.tru) + ' giờ văn phòng = ' + vnd(x.tien) + '. Buổi này tính tiền trợ giảng, đã có trong phiếu lương.']); }))));
    var ai = el('select', { 'aria-label': 'Nhân viên' }, j.ds.map(function (o) { return el('option', { value: o.ten }, [PKVP.full(o.ten)]); })), tien = el('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'Lương một tháng' }), ok = el('button', { class: 'btn', type: 'submit' }, ['Lưu']), note = el('p', { class: 'lg-m', role: 'status' });
    var fill = function () { var o = j.ds.filter(function (x) { return x.ten === ai.value; })[0]; tien.value = o.thang ? o.thang.toLocaleString('vi-VN') : ''; note.textContent = o.thang ? 'Đang hưởng lương tháng.' : 'Đang tính theo giờ.'; };
    tien.oninput = function () { var n = tien.value.replace(/\D/g, ''); tien.value = n ? (+n).toLocaleString('vi-VN') : ''; };
    ai.onchange = fill;
    var f = el('form', { class: 'lg-w lg-mt', autocomplete: 'off' }, [el('b', {}, ['📌 Lương tháng cố định']), el('p', { class: 'lg-m' }, ['Nhập cho ai hưởng lương tháng, áp dụng từ tháng ' + ml(thang) + ' trở đi. Để trống rồi Lưu là quay về tính theo giờ.']), el('div', {}, [ai, tien, ok]), note]);
    f.onsubmit = function (e) {
      e.preventDefault(); var n = +tien.value.replace(/\D/g, '') || 0; if (n && n < 1e6) { note.textContent = 'Nhập đủ số tiền, ít nhất 1.000.000.'; return; }
      ok.disabled = true; note.textContent = 'Đang lưu…'; save({ ten: ai.value, muc: n }, function (m) { ok.disabled = false; note.textContent = m; });
    };
    if (j.ds.some(function (o) { return o.thang; })) ai.value = j.ds.filter(function (o) { return o.thang; })[0].ten;
    fill(); body.append(f);
  }
  /* ===== Chi tiết từng ca / từng buổi của 1 người: xem trên màn hình, lưu file Excel, in hoặc lưu PDF ===== */
  function nutCt(o, thang) { var b = el('button', { class: 'lg-pb', type: 'button', 'aria-label': 'Chi tiết ' + o.ten }, ['🔎 Chi tiết']); b.onclick = function () { chiTiet(o, thang); }; return b; }
  function bang(o) {
    var d = function (s) { return thu(s) + ' ' + s.split('-').reverse().join('/'); };
    if (o.vt) return { cot: ['#', 'Ngày', 'Giờ', 'Lớp', 'Buổi', 'Sĩ số', 'Đơn giá', 'Bonus', 'Cộng/trừ', 'Tiền'], tien: 6,
      dong: o.ds.map(function (x, i) { return [i + 1, d(x.ngay), x.gio, x.lop, x.buoi, x.cd === 'Phụ đạo' ? '' : x.hs || '', x.gia, x.bonus, x.ct, x.gia + x.bonus + x.ct]; }), cong: ['', 'TỔNG', o.n + ' buổi', '', '', '', o.tiet, o.bonus, o.ct, o.tong] };
    var ca = o.ds.map(function (x, i) { var a = [i + 1, d(x.ngay), x.vao, x.ra, Math.round(x.gio * 100) / 100]; return o.thang ? a : a.concat([o.gia, Math.round(x.gio * o.gia)]); }), t = ['', 'TỔNG', ngayLam(o) + ' ngày', o.ds.length + ' ca', Math.round(o.gio * 100) / 100];
    if (o.tru) return { cot: ['#', 'Ngày', 'Giờ vào', 'Giờ ra', 'Số giờ', 'Đơn giá', 'Tiền', 'Ghi chú'], tien: 5, dong: ca.map(function (a, i) { return a.concat([o.ds[i].tru ? 'trừ ' + so2(o.ds[i].tru) + 'h TA' : '']); }), cong: t.concat(['', o.tong, '']) };
    if (!o.thang) return { cot: ['#', 'Ngày', 'Giờ vào', 'Giờ ra', 'Số giờ', 'Đơn giá', 'Tiền'], tien: 5, dong: ca, cong: t.concat(['', o.tong]) };
    return { cot: ['#', 'Ngày', 'Giờ vào', 'Giờ ra', 'Số giờ'], tien: 9, dong: ca, cong: t, them: ['Lương tháng cố định', o.tong] };
  }
  function chiTiet(o, thang) {
    var ten = o.vt ? o.ten : PKVP.full(o.ten);
    var B = bang(o), so = function (v, i) { return typeof v !== 'number' ? v : i >= B.tien ? (v ? v.toLocaleString('vi-VN') : '–') : so2(v); };
    var tr = function (a, c) { return el('tr', c ? { class: c } : {}, a.map(function (v, i) { if (i === 1) v = v.replace(/\/20\d\d$/, ''); return td(i >= B.tien ? 'n' : '', [so(v, i)]); })); };
    var tao = function () {
      return el('article', { class: 'lg-s lg-f' }, [el('div', { class: 'lg-ft1' }, [el('img', { src: LOGO, alt: 'Peekaboo English Center' }), el('div', {}, [el('h1', {}, [o.vt ? 'CHI TIẾT BUỔI DẠY' : 'CHI TIẾT CA LÀM']), el('b', {}, [ten + ' · Tháng ' + ml(thang)])])]),
        el('div', { class: 'lg-cuon', tabindex: '0', role: 'region', 'aria-label': 'Bảng chi tiết' }, [el('table', { class: 'lg-u lg-ct' }, [el('thead', {}, [el('tr', {}, B.cot.map(function (t, i) { return th(i >= B.tien ? 'n' : '', t); }))]), el('tbody', {}, B.dong.map(function (a) { return tr(a); }).concat([tr(B.cong, 'cong')]))])]),
        B.them ? el('p', { class: 'lg-them' }, [B.them[0] + ': ', el('b', {}, [vnd(B.them[1])])]) : null]);
    };
    var tai = el('button', { class: 'btn', type: 'button' }, ['⬇ Lưu file Excel']);
    tai.onclick = function () {
      var f = [['CHI TIẾT LƯƠNG THÁNG ' + ml(thang)], [ten], [], B.cot].concat(B.dong, [B.cong], B.them ? [[], B.them] : []);
      var a = el('a', { href: URL.createObjectURL(xlsx(f, 3)), download: 'chi-tiet-luong-' + ten.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').replace(/[^\w]+/g, '-').toLowerCase() + '-' + thang + '.xlsx' });
      document.body.append(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 60000);
    };
    hop(ten, tao, tai, 'Chi tiết ', '🖨 In / Lưu PDF');
  }
  /* file .xlsx tối giản (zip không nén), khỏi tải thư viện ngoài; hang = dòng tiêu đề in đậm */
  function xlsx(rows, hang) {
    var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }, NS = 'http://schemas.openxmlformats.org/', H = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
    var sh = rows.map(function (r, i) { return '<row r="' + (i + 1) + '">' + r.map(function (v, c) { var ref = ' r="' + String.fromCharCode(65 + c) + (i + 1) + '"', b = i <= hang || (r[1] === 'TỔNG'); return v === '' ? '' : typeof v === 'number' ? '<c' + ref + ' s="' + ((Math.abs(v) >= 1000 ? 2 : 0) + (b ? 1 : 0)) + '"><v>' + v + '</v></c>' : '<c' + ref + ' s="' + (b ? 1 : 0) + '" t="inlineStr"><is><t>' + esc(v) + '</t></is></c>'; }).join('') + '</row>'; }).join('');
    var rong = rows[hang].map(function (_, c) { var w = Math.max.apply(null, rows.slice(hang).map(function (r) { return String(r[c] == null ? '' : r[c]).length; })); return '<col min="' + (c + 1) + '" max="' + (c + 1) + '" width="' + (Math.min(w, 44) + 4) + '" customWidth="1"/>'; }).join('');
    var F = [['[Content_Types].xml', '<Types xmlns="' + NS + 'package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
      ['_rels/.rels', '<Relationships xmlns="' + NS + 'package/2006/relationships"><Relationship Id="rId1" Type="' + NS + 'officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
      ['xl/workbook.xml', '<workbook xmlns="' + NS + 'spreadsheetml/2006/main" xmlns:r="' + NS + 'officeDocument/2006/relationships"><sheets><sheet name="Chi tiet" sheetId="1" r:id="rId1"/></sheets></workbook>'],
      ['xl/_rels/workbook.xml.rels', '<Relationships xmlns="' + NS + 'package/2006/relationships"><Relationship Id="rId1" Type="' + NS + 'officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="' + NS + 'officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
      ['xl/styles.xml', '<styleSheet xmlns="' + NS + 'spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="11"/><name val="Arial"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="3" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/><xf numFmtId="3" fontId="1" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>'],
      ['xl/worksheets/sheet1.xml', '<worksheet xmlns="' + NS + 'spreadsheetml/2006/main"><cols>' + rong + '</cols><sheetData>' + sh + '</sheetData></worksheet>']];
    var T = [], n, k, c; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; T[n] = c >>> 0; }
    var crc = function (u) { var x = -1; for (var i = 0; i < u.length; i++) x = T[(x ^ u[i]) & 255] ^ (x >>> 8); return (x ^ -1) >>> 0; };
    var le = function (a) { var o = []; a.forEach(function (p) { for (var i = 0; i < p[1]; i++) o.push((p[0] >>> (8 * i)) & 255); }); return new Uint8Array(o); }, E = new TextEncoder(), body = [], dir = [], at = 0, dl = 0;
    F.forEach(function (f) {
      var nm = E.encode(f[0]), u = E.encode(H + f[1]), x = crc(u), chung = [[20, 2], [0, 2], [0, 2], [0, 2], [33, 2], [x, 4], [u.length, 4], [u.length, 4], [nm.length, 2], [0, 2]];
      var h = le([[0x04034b50, 4]].concat(chung)), d = le([[0x02014b50, 4], [20, 2]].concat(chung, [[0, 2], [0, 2], [0, 2], [0, 4], [at, 4]]));
      body.push(h, nm, u); dir.push(d, nm); at += h.length + nm.length + u.length; dl += d.length + nm.length;
    });
    return new Blob(body.concat(dir, [le([[0x06054b50, 4], [0, 2], [0, 2], [F.length, 2], [F.length, 2], [dl, 4], [at, 4], [0, 2]])]), { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }
  /* hộp xem phiếu trên màn hình, dùng chung cho giáo viên và văn phòng */
  function hop(ten, tao, them, nhan, in_) {
    var dlg = el('dialog', { class: 'lg-dlg', 'aria-label': (nhan || 'Phiếu lương ') + ten }), go = el('button', { class: 'btn', type: 'button' }, [in_ || '🖨 In phiếu']), x = el('button', { class: 'btn white', type: 'button' }, ['Đóng']);
    go.onclick = function () { print([tao()]); }; x.onclick = function () { dlg.close(); }; dlg.onclose = function () { dlg.remove(); };
    dlg.append(el('div', { class: 'lg-act' }, [them || null, go, x]), tao()); document.body.append(dlg); dlg.showModal();
  }
  function unprint() { var p = document.querySelector('.lg-print'); if (p) p.remove(); document.body.classList.remove('lg-pr'); }
  function print(pages) {
    unprint();
    var box = el('div', { class: 'lg-print' }, pages);
    document.body.append(box); document.body.classList.add('lg-pr');
    /* chờ logo tải xong rồi mới mở hộp thoại in */
    Promise.all([].map.call(box.querySelectorAll('img'), function (m) { return m.complete ? 0 : new Promise(function (ok) { m.onload = m.onerror = ok; }); })).then(function () { if (box.isConnected) window.print(); });
  }

  var st;
  function clear(box) { box.textContent = ''; box._run = 0; unprint(); [].forEach.call(document.querySelectorAll('.lg-dlg'), function (d) { d.remove(); }); }
  function mount(box, EP, u, p) {
    if (!st) { st = el('style', {}, [css]); document.head.append(st); }
    clear(box);
    var run = box._run = Math.random(), pin = '', now = new Date(), months = [];
    for (var i = -1; i < 12; i++) { var d = new Date(now.getFullYear(), now.getMonth() - i, 1); months.push(d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2)); }
    var thang = months[1], turn = 0, vp = false;
    function goi(type, m, dat) { return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: type, gv: u, pw: p, pin: pin, thang: m, dat: dat }) }).then(function (r) { return r.json(); }); }
    /* hai bảng cần nhau: bảng giáo viên phải biết ai hưởng lương tháng, phiếu văn phòng gộp cả buổi trợ giảng.
       Lần đầu hỏi lần lượt để gõ sai mã chỉ bị đếm một lần */
    function load(dat) {
      var m = thang, sai = function () { return null; };
      if (vp) return Promise.all([goi('luongVp', m, dat), goi('luong', m).catch(sai)]).then(function (a) {
        var v = truGio(a[0]), j = a[1]; if (!v.ok) return v;
        if (j && j.ok) { gop(coDinh(j, v), v); v.luu = hangLuu(j, v); } else v.dayLoi = (j && (j.error || j.pinError)) || 'Không kết nối được.';
        return v;
      });
      return goi('luong', m).then(function (j) { return j.ok ? goi('luongVp', m).catch(sai).then(function (v) { if (v) v = truGio(v); j = coDinh(j, v); gop(j, v); if (v && v.ok) j.luu = hangLuu(j, v); return j; }) : j; });
    }
    var inp = el('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', name: 'lg-' + Date.now(), 'aria-label': 'Mã tính lương' }), msg = el('p', { class: 'lg-no', role: 'alert' });
    var f = el('form', { class: 'lg-lock', autocomplete: 'off' }, [el('h3', { style: 'margin-top:0' }, ['🔒 Tính lương']), el('p', {}, ['Nhập mã riêng để xem bảng lương. Mã này giống mã mục Doanh thu.']), inp, el('button', { class: 'btn', type: 'submit' }, ['Mở']), msg]);
    f.onsubmit = function (e) {
      e && e.preventDefault(); pin = inp.value.trim(); if (!pin && u !== 'Tổng') return; msg.textContent = 'Đang tính lương…';
      load().then(function (j) {
        if (box._run !== run) return;
        if (j.pinError) { pin = ''; msg.textContent = /quá 5 lần/.test(j.pinError) ? 'Sai quá 5 lần, đợi 15 phút rồi thử lại.' : 'Sai mã.'; return; }
        inp.value = ''; page(j);
      }).catch(function () { pin = ''; msg.textContent = 'Không kết nối được. Thử lại sau ít phút.'; });
    };
    if (u === 'Tổng') { box.append(msg); f.onsubmit(); } else { box.append(f); inp.focus(); }   /* Admin: không hỏi mã */

    function page(j) {
      box.textContent = '';
      var sel = el('select', { 'aria-label': 'Tháng' }, months.map(function (m) { return el('option', { value: m }, ['Tháng ' + ml(m)]); })), body = el('div');
      var tabs = [['👩‍🏫 Giáo viên', false], ['🗂 Văn phòng', true]].map(function (t) { var b = el('button', { type: 'button', 'aria-pressed': String(vp === t[1]) }, [t[0]]); b.onclick = function () { if (vp === t[1]) return; vp = t[1]; tabs.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); again(); }; return b; });
      function ve(x) { if (vp) showVp(body, x, thang, save); else show(body, x, thang); if (x.ok && x.luu && x.luu.length) luuBox(x.luu); }
      function luuBox(R) {
        var m = thang, b = el('button', { class: 'btn', type: 'button' }, ['📄 Lưu bảng lương']), s = el('p', { class: 'lg-m', role: 'status' }, ['Lưu tháng ' + ml(m) + ' vào tab BANG LUONG: ' + R.length + ' người, tổng ' + vnd(R.reduce(function (a, r) { return a + r[9]; }, 0)) + '. Lưu lại thì thay số cũ của tháng này.']);
        b.onclick = function () {
          b.disabled = true; s.textContent = 'Đang lưu…';
          fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'luong_luu', gv: u, pw: p, pin: pin, thang: m, rows: R }) }).then(function (r) { return r.json(); }).then(function (j) {
            b.disabled = false; s.textContent = j.ok ? '✅ Đã lưu ' + j.n + ' người, tháng ' + ml(m) + ', vào file Quản lý trung tâm' + (j.phu ? ' và file phụ.' : '. ' + (j.phuLoi || '')) : j.error === 'missing name' ? 'Apps Script chưa cập nhật bản mới, cần bấm Triển khai lại.' : j.error || 'Chưa lưu được.';
          }).catch(function () { b.disabled = false; s.textContent = 'Không kết nối được, chưa chắc đã lưu.'; });
        };
        body.append(el('div', { class: 'lg-w lg-mt' }, [el('b', {}, ['📄 Lưu vào Google Sheets']), s, b]));
      }
      function save(dat, bao) {
        var my = turn;
        load(dat).then(function (x) { if (box._run !== run || my !== turn) return; if (x.ok) ve(x); else bao(x.error || 'Chưa lưu được.'); }).catch(function () { if (box._run === run && my === turn) bao('Không kết nối được, chưa chắc đã lưu. Mở lại mục này để kiểm tra.'); });
      }
      function again() {
        var my = ++turn; body.textContent = ''; body.append(el('p', { class: 'lg-m' }, ['Đang tính lương tháng ' + ml(thang) + '…']));
        load().then(function (x) { if (box._run === run && my === turn) ve(x); }).catch(function () { if (box._run === run && my === turn) { body.textContent = ''; body.append(el('p', { class: 'lg-no' }, ['Không kết nối được.'])); } });
      }
      sel.value = thang; sel.onchange = function () { thang = sel.value; again(); };
      box.append(el('div', { class: 'lg-bar' }, [el('h2', {}, ['💰 Tính lương']), el('div', { class: 'lg-tab', role: 'group', 'aria-label': 'Bảng lương' }, tabs), sel]), body);
      ve(j);
    }
  }
  function show(body, j, thang) {
    body.textContent = '';
    if (!j.ok) { body.append(el('p', { class: 'lg-no' }, [j.error === 'missing name' ? 'Apps Script chưa cập nhật bản mới, cần bấm Triển khai lại để mở mục này.' : j.error || 'Không tải được dữ liệu.'])); return; }
    if (!j.ds.length) { body.append(el('p', { class: 'lg-m' }, ['Tháng này chưa có buổi dạy nào trong file Lịch dạy.'])); return; }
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
    /* bonus buổi TEST: phần tự cộng, và chỗ cần kiểm tra */
    var T = [], tien = 0, so = 0;
    j.ds.forEach(function (o) {
      if (o.vt !== 'GV') return;
      var l = o.ds.filter(function (x) { return x.tu; }); if (l.length) T.push([o.ten, l]);
      l.forEach(function (x) { so++; tien += x.bonus; if (!x.ro) W.push('Lớp ' + x.lop + ' TEST buổi ' + x.buoi + ' ngày ' + dm(x.ngay) + ' chưa rõ khoá có 2 hay 3 buổi test, đang cộng ' + kk(x.bonus) + ' cho ' + o.ten + '.'); });
      o.ds.forEach(function (x) {
        if (x.quy) W.push(o.ten + ' lớp ' + x.lop + ' ngày ' + dm(x.ngay) + ' chấm công ghi bonus ' + kk(x.bonus) + ', theo quy định là ' + kk(x.quy) + '. Đang lấy số trong chấm công.');
        if (x.bonus && !x.test) W.push(o.ten + ' có bonus ' + kk(x.bonus) + ' ở buổi ' + x.lop + ' ngày ' + dm(x.ngay) + ', nhưng buổi này không ghi TEST trong Lịch dạy. Đang cộng theo chấm công.');
      });
    });
    if (j.vpLoi) W.push('Chưa xem được ai hưởng lương tháng cố định bên Văn phòng (' + j.vpLoi + '). Buổi dạy của người đó có thể đang bị tính tiền.');
    var G = j.ds.filter(function (o) { return o.vp && o.tong; }); if (G.length) W.push('Phiếu lương của ' + G.map(function (o) { return o.ten; }).join(', ') + ' đã gộp cả giờ làm văn phòng, nên nút In tất cả phiếu của họ nằm ở tab Văn phòng.');
    j.coDinh.forEach(function (o) { W.push(o.ten + ' hưởng lương tháng cố định ở Văn phòng nên ' + o.n + ' buổi dạy tháng này không tính tiền.'); });
    var b1 = el('button', { class: 'btn', type: 'button' }, ['🖨 In bảng lương']), b2 = el('button', { class: 'btn', type: 'button' }, ['🖨 In tất cả phiếu']);
    b1.onclick = function () { print([sheet(j, thang)]); }; b2.onclick = function () { print(j.ds.filter(function (o) { return o.tong && !o.vp; }).map(function (o) { return slip(o, thang); })); };
    body.append(el('div', { class: 'lg-act', style: 'position:static' }, [b1, b2]), sheet(j, thang, open));
    if (W.length) body.append(el('div', { class: 'lg-w', role: 'note' }, [el('b', {}, ['⚠️ Cần xem lại (phần này không in ra)'])].concat(W.map(function (w) { return el('p', {}, ['• ' + w]); }))));
    var L = raLich(j), li = function (t, a) { return a.length ? [el('p', {}, [el('b', {}, [t])])].concat(a.map(function (w) { return el('p', {}, ['• ' + w]); })) : []; };
    body.append(el('div', { class: 'lg-w lg-ra', role: 'note', style: 'background:#eef4ff;border-color:#a9bdf0' }, [el('b', {}, ['📅 Rà file Lịch dạy (phần này không in ra)'])].concat(li('Ảnh hưởng tiền lương', L.tien), li('Số buổi ghi lệch, không đổi tiền dạy nhưng có thể lệch ngày TEST', L.so), L.tien.length + L.so.length ? [] : [el('p', {}, ['Không thấy chỗ nào ghi lệch.'])])));
    if (T.length) body.append(el('div', { class: 'lg-w', role: 'note', style: 'background:#eefaf4;border-color:#9ed8bd' }, [el('b', {}, ['🎁 Đã tự cộng bonus cho ' + so + ' buổi TEST: ' + vnd(tien)]), el('p', { class: 'lg-m' }, ['Khoá 3 buổi test: 200K một buổi. Khoá 2 buổi test: 300K một buổi. Buổi nào đã nhập bonus trong chấm công thì lấy số đã nhập.'])]
      .concat(T.map(function (t) { return el('p', {}, [el('b', {}, [t[0]]), ' (' + t[1].length + '): ' + t[1].map(function (x) { return x.lop + ' [' + x.buoi + '] ' + kk(x.bonus); }).join(', ')]); }))));
    function open(o) { hop(o.ten, function () { return o.vp ? slipVp(o.vp, thang) : slip(o, thang); }); }
  }
  window.PKLuong = { mount: mount, clear: clear, chu: chu };
})();
