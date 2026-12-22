/* Peekaboo Dashboard (trang tổng) kiểu CRM: thanh menu các mục, thẻ số liệu, lọc giáo viên + ngày học, lớp học trong ngày.
   Mục Học sinh, Lớp… do office/center.js vẽ; Văn phòng / Trang giáo viên / Teaching Map mở trong khung nhúng. */
(function () {
  var el = function (t, a, k) {
    var e = document.createElement(t);
    for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else e.setAttribute(x, a[x]); }
    (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); });
    return e;
  };
  /* giao diện kiểu Peekaboo CRM: thanh menu các mục ở trên, hàng thẻ số liệu màu (KPI), bảng lớp học trong ngày */
  var css = '.pd-nav{position:sticky;top:0;z-index:20;display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin:16px 0 0;padding:8px 10px;border-radius:18px;background:linear-gradient(135deg,#33479C 0%,#F5931E 100%);box-shadow:0 4px 18px rgba(51,71,156,.22)}' +
    '.pd-nav button{all:unset;cursor:pointer;color:rgba(255,255,255,.92);font-weight:800;font-size:15px;padding:7px 12px;border-radius:10px;white-space:nowrap}.pd-nav button:hover,.pd-nav button:focus-visible{background:rgba(255,255,255,.2);color:#fff}' +
    '.pd-nav button[aria-current=true]{background:#FFD84D;color:#33479C;box-shadow:0 3px 8px rgba(0,0,0,.16)}.pd-nav .sep{width:2px;height:24px;background:rgba(255,255,255,.4);margin:0 4px}' +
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
    '.pd-back{margin:18px 0 0}.pd-frame iframe{display:block;width:100%;height:calc(100vh - 150px);min-height:560px;border:3px solid #ffe58a;border-radius:18px;margin:14px 0 0;background:#fff}.pd-frame iframe[hidden]{display:none}@media(max-width:900px){.pd-tiles{grid-template-columns:repeat(2,1fr)}.pd-row{grid-template-columns:1fr}}';
  var WD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  var key = function (s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toUpperCase().replace(/^(MS|MR|MRS)\.?\s*/, '').replace(/[^A-Z]/g, ''); };
  var vnd = function (n) { return Number(n).toLocaleString('vi-VN') + ' đ'; };
  var iso = function (d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };

  /* wb: phần thân trang (đã có Lớp & giao bài); list: kết quả ?list=1 (lớp đang dạy) */
  window.PKDash = function (wb, list, EP, u, p) {
    var st = document.createElement('style'); st.textContent = css; document.head.append(st);
    var home = el('div'), back = el('nav', { class: 'pd-nav', 'aria-label': 'Mục' });
    var holder = el('div'), fwrap = el('div', { class: 'pd-frame' });
    while (wb.firstChild) holder.append(wb.firstChild);
    wb.append(back, home, holder, fwrap);
    fwrap.hidden = true;
    var C = PKCenter.mount(holder, EP, u, p, { onData: paintData });
    C.tabs.style.display = 'none';
    var nm = C.names;
    function open(name, then) {
      home.hidden = true; fwrap.hidden = true; holder.hidden = false; mark(name); C.go(nm.indexOf(name)); scrollTo(0, 0);
      if (then) setTimeout(then, 50);
    }
    function goHome() { home.hidden = false; holder.hidden = true; fwrap.hidden = true; mark('home'); scrollTo(0, 0); }
    var MENU = [['home', '🏠 Tổng quan'], ['Học sinh', '👧 Học sinh'], ['Lớp & giao bài', '🏫 Lớp & giao bài'], ['Lớp', '📋 Lớp'], ['Giáo viên', '👩‍🏫 Giáo viên'],
      ['Chương trình', '📚 Chương trình'], ['Chấm công', '🔒 Chấm công'], ['Doanh thu', '🔒 Doanh thu'], null,
      ['../office/', '🏢 Văn phòng'], ['../giaovien/', '🧑‍🏫 Trang giáo viên'], ['../lesson-plan/', '🗺 Teaching Map']];
    MENU.forEach(function (m) {
      if (!m) { back.append(el('span', { class: 'sep', 'aria-hidden': 'true' })); return; }
      var b = el('button', { type: 'button', 'data-k': m[0] }, [m[1]]);
      b.onclick = function () { m[0] === 'home' ? goHome() : /\//.test(m[0]) ? frame(m[0]) : open(m[0]); };
      back.append(b);
    });
    function mark(k) { Array.prototype.forEach.call(back.querySelectorAll('button'), function (b) { b.setAttribute('aria-current', String(b.getAttribute('data-k') === k)); }); }
    /* mở trang Văn phòng / Giáo viên / Teaching Map ngay trong Dashboard (khung nhúng, không chuyển trang) */
    var frames = {};
    window.addEventListener('message', function (e) {
      if (e.origin !== location.origin || !e.data || !e.data.pkReady) return;
      Object.keys(frames).forEach(function (k) { if (frames[k].contentWindow === e.source) e.source.postMessage({ pkAuto: { u: u, p: p } }, location.origin); });
    });
    function frame(url) {
      home.hidden = true; holder.hidden = true; fwrap.hidden = false; mark(url);
      Object.keys(frames).forEach(function (k) { frames[k].hidden = k !== url; });
      if (!frames[url]) { frames[url] = el('iframe', { src: url, title: url }); fwrap.append(frames[url]); }
      scrollTo(0, 0);
    }
    holder.hidden = true; mark('home');

    var classes = (list && list.classes) || [];
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var week = new Date(+today + 7 * 864e5);
    var tests = classes.filter(function (c) { return c.test && new Date(c.test) >= today && new Date(c.test) < week; });
    var teachers = (list && list.teachers || []).filter(function (t) { return classes.some(function (c) { return c.gv === t; }); });

    var T = {};
    function tile(id, icon, big, small, go, k) {
      var b = el('button', { type: 'button', class: k }, [el('i', {}, [icon]), el('span', {}, [el('small', {}, [small]), el('b', {}, [big]), el('em', {}, [''])])]);
      b.onclick = go; T[id] = b; return b;
    }
    var tiles = el('div', { class: 'pd-tiles' }, [
      tile('hs', '👧', '…', 'Học sinh đang học', function () { open('Học sinh'); }, 'k1'),
      tile('lop', '🏫', String(classes.length), 'Lớp đang chạy', function () { open('Lớp & giao bài'); }, 'k2'),
      tile('gv', '👩‍🏫', String(teachers.length), 'Giáo viên', function () { open('Giáo viên'); }, 'k3'),
      tile('ct', '📚', '…', 'Chương trình', function () { open('Chương trình'); }, 'k4'),
      tile('sp', '🗣', String(tests.length), 'Speaking test 7 ngày tới', function () { pickDate(tests.length ? tests.map(function (c) { return c.test; }).sort()[0] : iso(today)); }, 'k5'),
      tile('mk', '📝', 'Mock tests', 'Starters → PET', function () { open('Lớp & giao bài', function () { var m = holder.querySelector('.mock'); if (m) m.scrollIntoView({ behavior: 'smooth' }); }); }, 'k6'),
      tile('cc', '🔒', 'Chấm công', 'Cần nhập mã', function () { open('Chấm công'); }, 'k7'),
      tile('dt', '🔒', 'Doanh thu', 'Cần nhập mã', function () { open('Doanh thu'); }, 'k8')
    ]);

    var gvSel = null, flt = el('div', { class: 'pd-flt', role: 'group', 'aria-label': 'Lọc giáo viên' });
    var date = el('input', { type: 'date', 'aria-label': 'Ngày học', value: iso(today) });
    [null].concat(teachers).forEach(function (t) {
      var b = el('button', { class: 'pill', type: 'button', 'aria-pressed': String(t === null) }, [t || 'Tất cả']);
      b.onclick = function () { gvSel = t; Array.prototype.forEach.call(flt.querySelectorAll('.pill'), function (x) { x.setAttribute('aria-pressed', String(x === b)); }); paint(); };
      flt.append(b);
    });
    flt.append(el('span', { class: 'pd-m' }, ['📅 Ngày học']), date);
    date.onchange = paint;
    function pickDate(v) { date.value = v; paint(); date.scrollIntoView({ behavior: 'smooth', block: 'center' }); }

    var boxDay = el('div', { class: 'pd-box' });
    home.append(tiles, flt, el('div', { class: 'pd-row' }, [boxDay]));
    var D = null;

    function tag(c) {
      var total = +((c.lop.match(/-(\d+)-/) || [])[1]) || 0, pct = c.buoi && total ? Math.round(100 * c.buoi / total) : 0;
      return pct ? el('span', { class: 'pd-tag ' + (pct < 50 ? 'pd-y' : pct < 80 ? 'pd-o' : 'pd-r') }, [pct + '%']) : '';
    }
    function paint() {
      var d = date.value ? new Date(date.value + 'T00:00:00') : today, wd = WD[d.getDay()], ds = date.value;
      var day = classes.filter(function (c) { return (!gvSel || c.gv === gvSel) && String(c.days || '').split(/\s*–\s*/).indexOf(wd) >= 0 && !(c.last && c.last < ds); });
      boxDay.textContent = '';
      boxDay.append(el('h2', {}, ['Lớp học ' + (ds === iso(today) ? 'hôm nay' : wd + ' ' + d.getDate() + '/' + (d.getMonth() + 1))]),
        day.length ? el('table', {}, [el('tr', {}, ['Lớp', 'Giáo viên', 'Lịch', 'Buổi', ''].map(function (h) { return el('th', {}, [h]); }))].concat(day.map(function (c) {
          return el('tr', {}, [el('td', {}, [el('b', {}, [c.lop])]), el('td', {}, [c.gv]), el('td', {}, [c.days]), el('td', {}, [c.buoi || '']),
            el('td', {}, [c.test === ds ? el('span', { class: 'pd-tag pd-r' }, ['TEST']) : tag(c)])]);
        }))) : el('p', { class: 'pd-m' }, ['Không có lớp nào trong ngày này.']));
    }
    function paintData(j, err) {
      D = j || false;
      if (j) {
        /* sĩ số chuẩn = cộng số đầu mã lớp trong lịch dạy (như CRM); kèm số DS HS để đối chiếu */
        var act = j.hs.filter(function (h) { return !/DONE/i.test(h.ttl); }).length;
        var sis = classes.filter(function (c) { return !c.last || new Date(c.last + 'T00:00:00') >= today; }).reduce(function (a, c) { return a + (+c.hs || 0); }, 0);   /* bỏ lớp đã kết khoá */
        T.hs.querySelector('b').textContent = String(sis || act || j.hs.length);
        T.hs.querySelector('em').textContent = sis ? 'theo lịch dạy · DS HS: ' + act : '';
        T.ct.querySelector('b').textContent = String(j.ct.length);
      } else {
        T.hs.querySelector('em').textContent = T.ct.querySelector('em').textContent = err === 'missing name' ? 'Chờ cập nhật Apps Script' : 'Chưa tải được';
      }
    }
    paint();
    return { frame: frame, open: open };
  };
})();
