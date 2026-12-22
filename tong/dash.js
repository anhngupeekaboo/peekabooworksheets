/* Peekaboo Dashboard (trang tổng): ô lớn màu vàng, lọc giáo viên + ngày học, lớp học trong ngày, học sinh còn nợ.
   Bấm một ô → mở mục tương ứng của office/center.js (Học sinh, Lớp, Giáo viên…), nút ← Dashboard để quay lại. */
(function () {
  var el = function (t, a, k) {
    var e = document.createElement(t);
    for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else e.setAttribute(x, a[x]); }
    (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); });
    return e;
  };
  var css = '.pd-tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:18px 0 20px}' +
    '.pd-tiles button{all:unset;cursor:pointer;background:#fff;border-radius:22px;padding:16px 18px;border:3px solid #ffe58a;box-shadow:0 5px 0 #ffe58a;transition:transform .1s}' +
    '.pd-tiles button:hover,.pd-tiles button:focus-visible{transform:translateY(-2px);border-color:#ffd400;outline:none}' +
    '.pd-tiles i{font-style:normal;font-size:30px;display:block}.pd-tiles b{display:block;font:800 20px "Baloo 2",sans-serif;color:#33479C;margin-top:4px}.pd-tiles small{color:#8a7d55;font-weight:700}' +
    '.pd-flt{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0 14px}.pd-flt .pill[aria-pressed=true]{background:#33479C;color:#fff}' +
    '.pd-flt input{font:inherit;padding:7px 12px;border:2px solid #33479C;border-radius:999px;color:#33479C;font-weight:800;background:#fff}' +
    '.pd-row{display:grid;grid-template-columns:1fr 1fr;gap:16px}.pd-box{background:#fff;border-radius:22px;padding:14px 18px;border:2px solid #f1dfa0}' +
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
    var home = el('div'), back = el('button', { class: 'pill pd-back', type: 'button' }, ['← Dashboard']);
    var holder = el('div'), fwrap = el('div', { class: 'pd-frame' });
    while (wb.firstChild) holder.append(wb.firstChild);
    wb.append(home, back, holder, fwrap);
    fwrap.hidden = true;
    var C = PKCenter.mount(holder, EP, u, p, { onData: paintData });
    C.tabs.style.display = 'none';
    var nm = C.names;
    function open(name, then) {
      home.hidden = true; fwrap.hidden = true; holder.hidden = false; back.style.display = ''; C.go(nm.indexOf(name)); scrollTo(0, 0);
      if (then) setTimeout(then, 50);
    }
    back.onclick = function () { home.hidden = false; holder.hidden = true; fwrap.hidden = true; back.style.display = 'none'; scrollTo(0, 0); };
    /* mở trang Văn phòng / Giáo viên / Teaching Map ngay trong Dashboard (khung nhúng, không chuyển trang) */
    var frames = {};
    window.addEventListener('message', function (e) {
      if (e.origin !== location.origin || !e.data || !e.data.pkReady) return;
      Object.keys(frames).forEach(function (k) { if (frames[k].contentWindow === e.source) e.source.postMessage({ pkAuto: { u: u, p: p } }, location.origin); });
    });
    function frame(url) {
      home.hidden = true; holder.hidden = true; fwrap.hidden = false; back.style.display = '';
      Object.keys(frames).forEach(function (k) { frames[k].hidden = k !== url; });
      if (!frames[url]) { frames[url] = el('iframe', { src: url, title: url }); fwrap.append(frames[url]); }
      scrollTo(0, 0);
    }
    holder.hidden = true; back.style.display = 'none';

    var classes = (list && list.classes) || [];
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var week = new Date(+today + 7 * 864e5);
    var tests = classes.filter(function (c) { return c.test && new Date(c.test) >= today && new Date(c.test) < week; });
    var teachers = (list && list.teachers || []).filter(function (t) { return classes.some(function (c) { return c.gv === t; }); });

    var T = {};
    function tile(id, icon, big, small, go) {
      var b = el('button', { type: 'button' }, [el('i', {}, [icon]), el('b', {}, [big]), el('small', {}, [small])]);
      b.onclick = go; T[id] = b; return b;
    }
    var tiles = el('div', { class: 'pd-tiles' }, [
      tile('hs', '👧', 'Học sinh', 'Đang tải…', function () { open('Học sinh'); }),
      tile('lop', '🏫', classes.length + ' lớp', 'Lớp & giao bài', function () { open('Lớp & giao bài'); }),
      tile('gv', '👩‍🏫', teachers.length + ' giáo viên', 'Giáo viên', function () { open('Giáo viên'); }),
      tile('ct', '📚', 'Chương trình', 'Đang tải…', function () { open('Chương trình'); }),
      tile('cc', '🔒', 'Chấm công', 'Nhập mã để mở', function () { open('Chấm công'); }),
      tile('dt', '🔒', 'Doanh thu', 'Nhập mã để mở', function () { open('Doanh thu'); }),
      tile('mk', '📝', 'Mock tests', 'Starters → PET', function () { open('Lớp & giao bài', function () { var m = holder.querySelector('.mock'); if (m) m.scrollIntoView({ behavior: 'smooth' }); }); }),
      tile('no', '💰', 'Còn nợ', 'Đang tải…', function () { boxDebt.scrollIntoView({ behavior: 'smooth', block: 'center' }); }),
      tile('sp', '🗣', tests.length + ' Speaking test', '7 ngày tới', function () { pickDate(tests.length ? tests.map(function (c) { return c.test; }).sort()[0] : iso(today)); })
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

    var boxDay = el('div', { class: 'pd-box' }), boxDebt = el('div', { class: 'pd-box' });
    home.append(tiles, flt, el('div', { class: 'pd-row' }, [boxDay, boxDebt]));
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
      paintDebt();
    }
    function paintDebt() {
      boxDebt.textContent = '';
      boxDebt.append(el('h2', {}, ['Học sinh còn nợ']));
      if (!D) { boxDebt.append(el('p', { class: 'pd-m' }, [D === false ? 'Chưa tải được dữ liệu học sinh.' : 'Đang tải…'])); return; }
      var k = gvSel ? key(gvSel) : '';
      var debt = D.hs.filter(function (h) { return h.con > 0 && !/DONE/i.test(h.ttl) && (!k || key(h.gv) === k); }).sort(function (a, b) { return b.con - a.con; });
      var sum = debt.reduce(function (a, h) { return a + h.con; }, 0);
      var more = el('button', { class: 'pill', type: 'button' }, ['Xem tất cả']); more.onclick = function () { open('Học sinh'); };
      boxDebt.append(el('p', { class: 'pd-m' }, [debt.length + ' học sinh · ' + vnd(sum)]),
        el('table', {}, [el('tr', {}, ['Học sinh', 'Lớp', 'Còn lại'].map(function (h) { return el('th', {}, [h]); }))].concat(debt.slice(0, 10).map(function (h) {
          return el('tr', {}, [el('td', {}, [h.ten]), el('td', {}, [h.lop]), el('td', { class: 'pd-no' }, [vnd(h.con)])]);
        }))), more);
    }
    function paintData(j, err) {
      D = j || false;
      if (j) {
        /* sĩ số chuẩn = cộng số đầu mã lớp trong lịch dạy (như CRM); kèm số DS HS để đối chiếu */
        var act = j.hs.filter(function (h) { return !/DONE/i.test(h.ttl); }).length;
        var sis = classes.filter(function (c) { return !c.last || new Date(c.last + 'T00:00:00') >= today; }).reduce(function (a, c) { return a + (+c.hs || 0); }, 0);   /* bỏ lớp đã kết khoá */
        T.hs.querySelector('b').textContent = (sis || act || j.hs.length) + ' học sinh';
        T.hs.querySelector('small').textContent = sis ? 'đang học (lịch dạy) · DS HS: ' + act : act ? 'đang học' : 'Học sinh';
        var nd = j.hs.filter(function (h) { return h.con > 0 && !/DONE/i.test(h.ttl); });
        T.no.querySelector('b').textContent = vnd(nd.reduce(function (a, h) { return a + h.con; }, 0));
        T.no.querySelector('small').textContent = nd.length + ' học sinh còn nợ';
        T.ct.querySelector('b').textContent = j.ct.length + ' chương trình';
        T.ct.querySelector('small').textContent = 'Chương trình';
      } else {
        T.hs.querySelector('small').textContent = T.ct.querySelector('small').textContent = T.no.querySelector('small').textContent = err === 'missing name' ? 'Chờ cập nhật Apps Script' : 'Chưa tải được';
      }
      paintDebt();
    }
    paint();
    return { frame: frame, open: open };
  };
})();
