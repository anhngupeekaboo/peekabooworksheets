/* Peekaboo Dashboard (trang tổng) kiểu CRM: thanh menu các mục, thẻ số liệu, lọc giáo viên + ngày học, lớp học trong ngày.
   Mục Học sinh, Lớp… do office/center.js vẽ; Văn phòng / Trang giáo viên / Teaching Map mở trong khung nhúng. */
(function () {
  var el = function (t, a, k) {
    var e = document.createElement(t);
    for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else e.setAttribute(x, a[x]); }
    (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); });
    return e;
  };
  /* giao diện kiểu Peekaboo CRM: thanh menu trắng trên cùng (mục đang mở màu vàng), hàng thẻ số liệu màu (KPI), bảng lớp học trong ngày */
  var css = '.bar1.pd-top{z-index:40}.bar1.pd-top .wr{max-width:none;flex-wrap:nowrap;gap:6px 14px;padding-top:7px;padding-bottom:7px}.bar1.pd-top .logo{flex:none}.bar1.pd-top .logo img{height:42px;display:block}.pd-in .hero{display:none}.pd-in .wr.body{padding-top:16px}' +
    '.bar1 .pd-nav{flex:1;min-width:0;display:flex;flex-wrap:wrap;gap:3px;align-items:center;justify-content:flex-start}' +
    '.pd-nav button,.pd-bye{all:unset;box-sizing:border-box;cursor:pointer;color:#33479C;font-weight:800;font-size:15px;line-height:1.3;padding:7px 11px;border-radius:999px;white-space:nowrap;position:relative}.pd-nav button:hover{background:#FFF3C4}.pd-nav button:focus-visible,.pd-bye:focus-visible{outline:3px solid #0984e3;outline-offset:1px}' +
    '.pd-nav button[aria-current=true]{background:#FFD84D}.pd-nav .sep{width:2px;height:22px;background:#E5E8F5;margin:0 4px}.pd-bye{flex:none;border:2px solid #33479C;padding:6px 14px}.pd-bye:hover{background:#33479C;color:#fff}' +
    '@media(min-width:821px) and (max-width:1420px){.pd-nav button{font-size:14px;padding:6px 8px}.bar1 .pd-nav{gap:2px}.bar1.pd-top .wr{column-gap:10px;padding-left:12px}.pd-bye{font-size:14px;padding:5px 11px}}' +
    '@media(max-width:820px){.bar1.pd-top .wr{flex-flow:row wrap;justify-content:space-between}.bar1.pd-top .logo img{height:34px}.bar1 .pd-nav{order:3;flex:1 0 100%;flex-wrap:nowrap;overflow-x:auto;padding:9px 6px 3px 0;margin-top:-6px;scrollbar-width:none;justify-content:flex-start}.pd-nav::-webkit-scrollbar{display:none}.bar1 .pd-nav button{flex:none;padding:7px 12px}.pd-bye{margin-right:50px;font-size:14px;padding:5px 12px}}' +
    '.pd-tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:18px 0 18px}' +
    '.pd-tiles button{all:unset;cursor:pointer;border-radius:16px;padding:16px 18px;color:#fff;display:flex;align-items:center;gap:14px;box-shadow:0 6px 16px rgba(15,23,42,.12);transition:transform .1s}' +
    '.pd-tiles button:hover,.pd-tiles button:focus-visible{transform:translateY(-2px);outline:none}.pd-tiles i{font-style:normal;font-size:26px;width:48px;height:48px;border-radius:14px;background:rgba(255,255,255,.22);display:flex;align-items:center;justify-content:center;flex-shrink:0}' +
    '.pd-tiles span{display:flex;flex-direction:column;min-width:0}.pd-tiles small{font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.4px;opacity:.92}.pd-tiles b{font:900 22px "Baloo 2",sans-serif;line-height:1.2}.pd-tiles em{font-style:normal;font-size:12.5px;opacity:.9}' +
    '.pd-tiles .k1{background:linear-gradient(135deg,#33479C,#6c8cff)}.pd-tiles .k2{background:linear-gradient(135deg,#00a884,#55efc4)}.pd-tiles .k3{background:linear-gradient(135deg,#e17055,#fdcb6e)}.pd-tiles .k4{background:linear-gradient(135deg,#6c5ce7,#a29bfe)}' +
    '.pd-tiles .k5{background:linear-gradient(135deg,#d63031,#ff7675)}.pd-tiles .k6{background:linear-gradient(135deg,#0984e3,#74b9ff)}.pd-tiles .k7{background:linear-gradient(135deg,#636e72,#b2bec3)}.pd-tiles .k8{background:linear-gradient(135deg,#A65F00,#F5931E)}' +
    '.pd-flt{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0 14px}.pd-flt .pill[aria-pressed=true]{background:#33479C;color:#fff}' +
    '.pd-flt input{font:inherit;padding:7px 12px;border:2px solid #33479C;border-radius:999px;color:#33479C;font-weight:800;background:#fff}' +
    '.pd-row{display:grid;grid-template-columns:1fr;gap:16px}.pd-box{background:#fff;border-radius:22px;padding:14px 18px;border:2px solid #f1dfa0}' +
    '.pd-box h2{font-size:22px;margin:0 0 8px}.pd-box table{width:100%;border-collapse:collapse;font-size:15px}.pd-box th{background:#fff3c4;text-align:left;padding:7px 8px}' +
    '.pd-box td{padding:7px 8px;border-bottom:1px solid #f4ecd0}.pd-no{color:#c0392b;font-weight:800}.pd-m{color:#8a7d55}' +
    '.pd-tag{font-size:12px;font-weight:800;padding:2px 8px;border-radius:999px;white-space:nowrap}.pd-y{background:#ffe27a}.pd-o{background:#ffb066}.pd-r{background:#e74c3c;color:#fff}' +
    '.pd-tiles small{text-transform:uppercase}.pd-hrow{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin:4px 0 8px}.pd-h{font-size:22px;margin:14px 0 8px}.pd-hrow .pd-h{margin:4px 0}' +
    '.pd-hrow input{font:inherit;padding:5px 10px;border:2px solid #33479C;border-radius:999px;color:#33479C;font-weight:800;background:#fff}' +
    '.pd-ca{display:grid;grid-template-columns:repeat(auto-fit,minmax(380px,1fr));gap:16px;align-items:start}.pd-shift{background:#fff;border:2px solid #f1dfa0;border-radius:20px;overflow:hidden}' +
    '.pd-shift h3{margin:0;background:#33479C;color:#fff;font-size:17px;padding:10px 16px}.pd-shift ul{list-style:none;margin:0;padding:0}' +
    '.pd-shift li{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:9px 14px;border-bottom:1px solid #f4ecd0}.pd-shift li:last-child{border-bottom:0}' +
    '.pd-shift li>div:first-child b{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-size:15.5px}.pd-sub{font-size:14.5px;margin-top:2px}' +
    '.pd-bar{width:150px;flex-shrink:0}.pd-bar i{display:block;height:8px;border-radius:9px;background:#eee;overflow:hidden}.pd-bar i b{display:block;height:100%;border-radius:9px}.pd-bar small{font-size:12px;color:#8a7d55}' +
    '.pd-leg{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.pd-leg button{all:unset;cursor:pointer;font-weight:800;padding:4px 10px;border-radius:999px;border:2px solid transparent}.pd-leg button[aria-pressed=true]{border-color:currentColor;background:#fffbea}' +
    '.pd-scroll{overflow-x:auto}.pd-wk table{width:100%;min-width:820px;border-collapse:collapse;table-layout:fixed}.pd-wk th{background:#fff3c4;padding:5px;text-align:center;font-size:14px}.pd-wk th small{display:block;font-size:11px;color:#8a7d55}' +
    '.pd-wk tr>th:first-child{width:62px}.pd-wk td{vertical-align:top;padding:3px;border-bottom:1px solid #f4ecd0}.pd-wk .pd-today{background:#fff7d6}.pd-wk th.pd-today{background:#FFD84D}' +
    '.pd-chip{color:#fff;border-radius:7px;padding:3px 4px;margin:0 0 3px;text-align:center;line-height:1.15}.pd-chip b{display:block;font-size:12.5px}.pd-chip small{font-size:10.5px;opacity:.9}' +
    '.pd-cah{margin:14px 0 8px;font-size:19px;color:#33479C}.pd-who{margin:4px 0 0;font-weight:800;font-size:14px}.pd-leg button{margin-bottom:4px}' +
    '.pd-back{margin:18px 0 0}.pd-frame iframe{display:block;width:100%;height:calc(100vh - 150px);min-height:560px;border:3px solid #ffe58a;border-radius:18px;margin:14px 0 0;background:#fff}.pd-frame iframe[hidden]{display:none}@media(max-width:900px){.pd-tiles{grid-template-columns:repeat(2,1fr)}.pd-ca{grid-template-columns:1fr}.pd-bar{width:96px}.pd-row{grid-template-columns:1fr}}';
  var WD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  var key = function (s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toUpperCase().replace(/^(MS|MR|MRS)\.?\s*/, '').replace(/[^A-Z]/g, ''); };
  var vnd = function (n) { return Number(n).toLocaleString('vi-VN') + ' đ'; };
  var iso = function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };

  /* wb: phần thân trang (đã có Lớp & giao bài); list: kết quả ?list=1 (lớp đang dạy) */
  window.PKDash = function (wb, list, EP, u, p) {
    var st = document.createElement('style'); st.textContent = css; document.head.append(st);
    var wk = el('div'), home = el('div'), back = el('nav', { class: 'pd-nav', 'aria-label': 'Mục' });
    var holder = el('div'), fwrap = el('div', { class: 'pd-frame' }), lg = el('div', { hidden: '' });
    while (wb.firstChild) holder.append(wb.firstChild);
    wb.append(back, home, wk, holder, fwrap, lg);
    var kq = el('div', { hidden: '' }); wb.append(kq);   /* 📊 Kết quả: office/kq.js vẽ */
    fwrap.hidden = true; wk.hidden = true;
    /* thanh mục nằm ngay trên thanh trên cùng (cạnh logo), kèm nút Đăng xuất */
    var hd = document.querySelector('header.bar1 .wr'), bye = el('button', { class: 'pd-bye', type: 'button' }, ['Đăng xuất']);
    bye.onclick = function () { sessionStorage.removeItem('pk-office'); sessionStorage.removeItem('pk-teacher'); location.reload(); };
    if (hd) { hd.parentNode.classList.add('pd-top'); hd.append(back, bye); document.body.classList.add('pd-in'); }
    var C = PKCenter.mount(holder, EP, u, p, { onData: paintData,
      onThu: function (n, tre) { var b = back.querySelector('[data-k="Thu học phí"]'); if (b) { [].forEach.call(b.querySelectorAll('.pk-bub'), function (x) { x.remove(); }); b.append(PKCenter.bubble(n, tre)); } },
      cls: function (n) { return clsOf(n); }, all: (list && list.classes) || [],
      /* chuyển lớp / nghỉ học: sĩ số trên Tổng quan + Lịch dạy đổi ngay, không cần tải lại trang */
      onSize: function (n, hs) { var c = clsOf(n); if (c) { c.hs = hs; paint(); paintTotal(); } } });
    C.tabs.style.display = 'none';
    var nm = C.names;
    function open(name, then) {
      home.hidden = true; wk.hidden = true; fwrap.hidden = true; holder.hidden = false; mark(name); C.go(nm.indexOf(name)); scrollTo(0, 0);
      if (then) setTimeout(then, 50);
    }
    function goWeek() { home.hidden = true; holder.hidden = true; fwrap.hidden = true; wk.hidden = false; mark('lich'); scrollTo(0, 0); }
    function goHome() { wk.hidden = true; home.hidden = false; holder.hidden = true; fwrap.hidden = true; mark('home'); scrollTo(0, 0); }
    /* 🔒 Tính lương: mỗi lần mở đều hỏi mã, rời mục là xoá hết số liệu lương khỏi trang (xem mark) */
    function goLuong() { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('luong'); PKLuong.mount(lg, EP, u, p); scrollTo(0, 0); }
    function goKq() { home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = true; mark('kq'); PKKq.mount(kq, { classes: (list && list.classes) || [], EP: EP, u: u, p: p }); scrollTo(0, 0); }
    var MENU = [['home', '🏠 Tổng quan'], ['lich', '📅 Lịch dạy'], ['kq', '📊 Kết quả'], ['Học sinh', '👧 Học sinh'], ['Lớp', '📋 Danh sách lớp'], ['Lớp & giao bài', '🏫 Lớp & giao bài'], ['Thu học phí', '💰 Thu Học Phí'], ['Doanh thu', '🔒 Doanh thu'], ['luong', '🔒 Tính lương'], null,
      ['../office/lotrinh.html', '🎯 Lộ trình của bé'], ['../office/', '🏢 Văn phòng'], ['../huong-dan/dashboard.html', '❓ Hướng dẫn']];
    MENU.forEach(function (m) {
      if (!m) { back.append(el('span', { class: 'sep', 'aria-hidden': 'true' })); return; }
      var b = el('button', { type: 'button', 'data-k': m[0] }, [m[1]]);
      b.onclick = function () { m[0] === 'home' ? goHome() : m[0] === 'kq' ? goKq() : m[0] === 'lich' ? goWeek() : m[0] === 'luong' ? goLuong() : /\//.test(m[0]) ? frame(m[0]) : open(m[0]); };
      back.append(b);
    });
    function mark(k) { kq.hidden = k !== 'kq'; lg.hidden = k !== 'luong'; if (lg.hidden) PKLuong.clear(lg); Array.prototype.forEach.call(back.querySelectorAll('button'), function (b) { var on = b.getAttribute('data-k') === k; b.setAttribute('aria-current', String(on)); if (on && back.scrollWidth > back.clientWidth) back.scrollLeft = b.offsetLeft - 16; }); }
    /* mở trang Văn phòng / Giáo viên / Teaching Map ngay trong Dashboard (khung nhúng, không chuyển trang) */
    var frames = {};
    window.addEventListener('message', function (e) {
      if (e.origin !== location.origin || !e.data || !e.data.pkReady) return;
      Object.keys(frames).forEach(function (k) { if (frames[k].contentWindow === e.source) e.source.postMessage({ pkAuto: { u: u, p: p } }, location.origin); });
    });
    function frame(url) {
      home.hidden = true; wk.hidden = true; holder.hidden = true; fwrap.hidden = false; mark(url);
      Object.keys(frames).forEach(function (k) { frames[k].hidden = k !== url; });
      if (!frames[url]) { frames[url] = el('iframe', { src: url, title: url }); fwrap.append(frames[url]); }
      scrollTo(0, 0);
    }
    holder.hidden = true; mark('home');

    var classes = (list && list.classes) || [];
    var D = null, lopKey = function (s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); };
    function clsOf(n) {
      var k = lopKey(n), f = function (x) { return classes.filter(function (c) { return lopKey(c.lop) === x; })[0]; };
      return f(k) || f(k.replace(/^GRF/, '')) || f('GRF' + k);
    }
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var week = new Date(+today + 7 * 864e5);
    var tests = classes.filter(function (c) { return c.test && new Date(c.test) >= today && new Date(c.test) < week; });
    var teachers = (list && list.teachers || []).filter(function (t) { return classes.some(function (c) { return c.gv === t; }); });

    /* trang chủ mẫu 3A-1: 4 thẻ số liệu, lớp hôm nay chia theo ca (các ca cạnh nhau), lịch tuần màu theo giáo viên */
    var T = {}, PAL = ['#33479C', '#00a884', '#e17055', '#6c5ce7', '#0984e3', '#d63384', '#A65F00', '#2d3436'];
    var allT = (list && list.teachers) || [];
    var colOf = function (g) { var i = allT.indexOf(g); return i < 0 ? '#8a7d55' : PAL[i % PAL.length]; };
    var short = function (g) { return String(g || 'Chưa rõ GV').replace(/^Ms\.\s*/, 'Ms '); };
    var pas = function (h, k) { var n = parseInt(h.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255; return 'rgb(' + [r, g, b].map(function (x) { return Math.round(x + (255 - x) * k); }).join(',') + ')'; };
    var todayL = [], all0 = classes;
    /* ô lớp giống trang giáo viên, nền pastel theo màu cô; lớp kết khoá có hạn phiếu nhận xét ngay trên ô */
    function card(c) {
      var x = PKC.card(c, [el('p', { class: 'pd-who', style: 'color:' + colOf(c.gv) }, ['● ' + short(c.gv) + (c.hs ? ' · ' + c.hs + ' HS' : '') + (c.gio ? ' · ' + Object.keys(c.gio).map(function (w) { return c.gio[w]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(', ') : '')])].concat(PKC.isEnded(c) ? [PKPnxTag(c)] : []));
      x.style.background = pas(colOf(c.gv), .84); x.style.border = '2px solid ' + pas(colOf(c.gv), .6);
      return x;
    }
    var gioOf = function (c, wd) { return (c.gio && c.gio[wd]) || ''; };
    var dayOf = function (c, wd, ds) { return String(c.days || '').split(/\s*–\s*/).indexOf(wd) >= 0 && !(c.last && c.last < ds); };
    function tile(id, big, small, go, k) {
      var b = el('button', { type: 'button', class: k }, [el('span', {}, [el('small', {}, [small]), el('b', {}, [big]), el('em', {}, [''])])]);
      b.onclick = go; T[id] = b; return b;
    }
    var tiles = el('div', { class: 'pd-tiles' }, [
      tile('hs', '…', 'Học sinh', function () { open('Học sinh'); }, 'k1'),
      tile('lop', '…', 'Lớp hôm nay', function () { box1.scrollIntoView({ behavior: 'smooth' }); }, 'k2'),
      tile('gv', '…', 'Giáo viên dạy hôm nay', function () { open('Giáo viên'); }, 'k3'),
      tile('sp', String(tests.length), 'Test 7 ngày tới', function () { pickDate(tests.length ? tests.map(function (c) { return c.test; }).sort()[0] : iso(today)); }, 'k5')
    ]);
    var gvSel = null;
    var date = el('input', { type: 'date', 'aria-label': 'Ngày học', value: iso(today) });
    date.onchange = paint;
    function pickDate(v) { date.value = v; paint(); box1.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    var h1 = el('h2', { class: 'pd-h' }), box1 = el('div');
    var h2 = el('h2', { class: 'pd-h' }, ['🗓 Lịch tuần (màu theo giáo viên)']), box2 = el('div', { class: 'pd-box pd-wk' });
    var h3 = el('h2', { class: 'pd-h', style: 'font-size:22px;margin-top:20px' }), box3 = el('div');
    PKPnx(EP, u, p); home.append(tiles, el('div', { class: 'pd-hrow' }, [h1, el('label', { class: 'pd-m' }, ['📅 Xem ngày khác ', date])]), box1, h3, box3);
    wk.append(h2, box2);   /* lịch tuần: tab riêng 📅 Lịch dạy */

    function bar(c) {
      var total = (window.PKC && PKC.total(c)) || 24, pct = Math.min(100, Math.round(100 * (c.buoi || 0) / total));
      return el('div', { class: 'pd-bar' }, [el('i', {}, [el('b', { style: 'width:' + pct + '%;background:' + colOf(c.gv) })]), el('small', {}, ['Buổi ' + (c.buoi || 0) + '/' + total])]);
    }
    function paint() {
      var d = date.value ? new Date(date.value + 'T00:00:00') : today, wd = WD[d.getDay()], ds = date.value || iso(today), isT = ds === iso(today);
      var day = classes.filter(function (c) { return (!gvSel || c.gv === gvSel) && dayOf(c, wd, ds); });
      h1.textContent = '📅 Lớp học ' + (isT ? 'hôm nay · ' : '') + (wd === 'CN' ? 'Chủ nhật' : 'Thứ ' + ['', '', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy'][+wd.slice(1)]) + ' ' + d.getDate() + '/' + (d.getMonth() + 1);
      T.lop.querySelector('b').textContent = String(day.length); T.lop.querySelector('small').textContent = isT ? 'Lớp hôm nay' : 'Lớp ngày ' + d.getDate() + '/' + (d.getMonth() + 1);
      var gvs = {}; day.forEach(function (c) { if (c.gv) gvs[c.gv] = 1; });
      T.gv.querySelector('b').textContent = String(Object.keys(gvs).length);
      T.gv.querySelector('small').textContent = 'Giáo viên dạy ' + (isT ? 'hôm nay' : 'ngày ' + d.getDate() + '/' + (d.getMonth() + 1));
      var ca = {};
      day.forEach(function (c) { var g = gioOf(c, wd) || '—'; (ca[g] = ca[g] || []).push(c); });
      box1.textContent = '';
      var keys = Object.keys(ca).sort();
      if (!keys.length) box1.append(el('div', { class: 'pd-box' }, [el('p', { class: 'pd-m' }, ['Không có lớp nào trong ngày này' + (gvSel ? ' của ' + gvSel : '') + '.'])]));
      keys.forEach(function (g) {
        var cs = ca[g].sort(function (a, b) { return (a.gv || '').localeCompare(b.gv || '') || a.lop.localeCompare(b.lop); }), n = cs.reduce(function (s, c) { return s + (+c.hs || 0); }, 0);
        box1.append(el('h3', { class: 'pd-cah' }, ['🕔 ' + (g === '—' ? 'Chưa rõ giờ' : 'Ca ' + g) + ' · ' + cs.length + ' lớp' + (n ? ' · ' + n + ' học sinh' : '')]),
          el('div', { class: 'cls' }, cs.map(card)));
      });
      todayL = day;
      paintAll(); paintWeek(ds);
    }
    /* tất cả các lớp, thẻ giống trang giáo viên, chia theo cô (lọc theo tên cô ở lịch tuần) */
    function paintAll() {
      var classes = all0.filter(function (c) { return todayL.indexOf(c) < 0; });
      var ts = allT.filter(function (t) { return (!gvSel || t === gvSel) && classes.some(function (c) { return c.gv === t; }); });
      var rest = gvSel ? [] : classes.filter(function (c) { return allT.indexOf(c.gv) < 0; });
      h3.textContent = '🏫 Các lớp còn lại' + (gvSel ? ' của ' + short(gvSel) : '') + ' · ' + classes.filter(function (c) { return !gvSel || c.gv === gvSel; }).length + ' lớp';
      box3.textContent = '';
      box3.append(el('div', { class: 'pd-leg' }, [null].concat(allT.filter(function (t) { return all0.some(function (c) { return c.gv === t; }); })).map(function (t) {
        var b = el('button', { type: 'button', 'aria-pressed': String(gvSel === t), style: t ? 'color:' + colOf(t) + ';background:' + pas(colOf(t), .82) : '' }, [t ? short(t) : 'Tất cả']);
        b.onclick = function () { gvSel = t; paint(); }; return b;
      })));
      ts.map(function (t) { return [t, classes.filter(function (c) { return c.gv === t; })]; }).concat(rest.length ? [['Chưa có giáo viên', rest]] : []).forEach(function (g) {
        box3.append(el('section', { class: 'tg' }, [el('h2', { style: 'color:' + colOf(g[0]) }, ['● ' + short(g[0]), el('small', {}, [' · ' + g[1].length + ' lớp'])]),
          el('div', { class: 'cls' }, g[1].map(card))]));
      });
    }
    function paintWeek(ds) {
      var d0 = new Date(ds + 'T00:00:00'), mon = new Date(+d0 - ((d0.getDay() + 6) % 7) * 864e5), cols = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
      var dsOf = function (i) { return iso(new Date(+mon + i * 864e5)); }, todayWd = WD[d0.getDay()];
      var slots = {}, cnt = cols.map(function () { return 0; });
      classes.forEach(function (c) {
        if (gvSel && c.gv !== gvSel) return;
        cols.forEach(function (w, i) {
          if (!dayOf(c, w, dsOf(i))) return;
          var g = gioOf(c, w) || '—'; ((slots[g] = slots[g] || {})[w] = slots[g][w] || []).push(c); cnt[i]++;
        });
      });
      box2.textContent = '';
      var leg = el('div', { class: 'pd-leg' }, [null].concat(allT.filter(function (t) { return classes.some(function (c) { return c.gv === t; }); })).map(function (t) {
        var b = el('button', { type: 'button', 'aria-pressed': String(gvSel === t), style: t ? 'color:' + colOf(t) : '' }, [t ? '● ' + short(t) : 'Tất cả']);
        b.onclick = function () { gvSel = t; paint(); }; return b;
      }));
      var head = el('tr', {}, [el('th', {}, ['Giờ'])].concat(cols.map(function (w, i) {
        return el('th', { class: w === todayWd ? 'pd-today' : '' }, [w + (w === todayWd && ds === iso(today) ? ' · hôm nay' : ''), el('small', {}, [cnt[i] + ' lớp'])]);
      })));
      var rows = Object.keys(slots).sort().map(function (g) {
        return el('tr', {}, [el('th', {}, [g === '—' ? 'Chưa rõ' : g])].concat(cols.map(function (w) {
          return el('td', { class: w === todayWd ? 'pd-today' : '' }, (slots[g][w] || []).sort(function (a, b) { return (a.gv || '').localeCompare(b.gv || '') || a.lop.localeCompare(b.lop); }).map(function (c) {
            return el('div', { class: 'pd-chip', style: 'background:' + colOf(c.gv), title: c.lop + ' · ' + short(c.gv) }, [el('b', {}, [c.lop]), el('small', {}, [short(c.gv) + (c.hs ? ' · ' + c.hs + ' bé' : '')])]);
          }));
        })));
      });
      box2.append(leg, el('div', { class: 'pd-scroll' }, [el('table', {}, [head].concat(rows))]));
    }
    function paintData(j, err) {
      D = j || false; paintTotal(err);
    }
    function paintTotal(err) {
      var j = D;
      if (j) {
        /* sĩ số = cộng sĩ số các lớp trên lịch dạy (đếm từ DS HS); kèm tổng DS HS để đối chiếu */
        var act = j.hs.filter(function (h) { return !h.off && !/DONE/i.test(h.ttl); }).length;
        var sis = classes.filter(function (c) { return !c.last || new Date(c.last + 'T00:00:00') >= today; }).reduce(function (a, c) { return a + (+c.hs || 0); }, 0);   /* bỏ lớp đã kết khoá */
        T.hs.querySelector('b').textContent = String(sis || act || j.hs.length);
        T.hs.querySelector('em').textContent = sis ? 'đang học · DS HS: ' + act : '';
      } else {
        T.hs.querySelector('em').textContent = err === 'missing name' ? 'Chờ cập nhật Apps Script' : 'Chưa tải được';
      }
    }
    paint();
    return { frame: frame, open: open };
  };
})();
