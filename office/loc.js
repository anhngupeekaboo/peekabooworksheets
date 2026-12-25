/* Thanh lọc của Tổng quan (Dashboard: tong/dash.js) và mục Các lớp (Văn phòng: office/board.js): ngày, giáo viên, cấp độ.
   var F = PKLoc({ classes, teachers, date: <input type=date>, short: tên cô rút gọn, onChange })
   F.el: thanh lọc · F.gv, F.lv: đang chọn ('' = tất cả) · F.ok(c): lớp có khớp không · F.on(): có đang lọc không · F.setGv(tên) · F.text(): chữ mô tả
   PKLoc.level('GRF STARTERS A40') → 'GRF STARTERS' */
(function () {
  var ORD = ['TINYKIDS', 'SMARTKIDS', 'SUPERKIDS', 'PRE STARTERS', 'STARTERS', 'GRF STARTERS', 'MOVERS', 'GRF MOVERS', 'FLYERS', 'GRF FLYERS', 'KET', 'GRF KET', 'PET', 'GRF PET', 'FCE', 'CAE'];
  var CSS = '.pl{display:flex;flex-wrap:wrap;align-items:flex-end;gap:10px 14px;margin:14px 0;padding:12px 16px;background:#fff;border:2px solid #f1dfa0;border-radius:20px}' +
    '.pl label{display:flex;flex-direction:column;gap:3px;min-width:0;color:#5B5F80;font-weight:800;font-size:14px}' +
    '.pl select,.pl input{box-sizing:border-box;width:100%;min-width:0;height:44px;margin:0;font:800 16px/1.2 Nunito,sans-serif;padding:0 14px;border:2px solid #33479C;border-radius:999px;color:#33479C;background:#fff}' +
    '.pl select{min-width:210px;cursor:pointer}.pl select.on{background:#FFD84D}.pl select:focus-visible,.pl input:focus-visible,.pl button:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.pl button{height:44px;padding:0 16px;border:0;border-radius:999px;background:#33479C;color:#fff;font:800 15px/1 Nunito,sans-serif;cursor:pointer}.pl button[hidden]{display:none}' +
    '@media(max-width:640px){.pl{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:12px}.pl label:first-child,.pl button{grid-column:1/-1}.pl select{min-width:0;padding:0 8px;font-size:16px}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { e.append(c); }); return e; }
  function level(n) { return String(n || '').toUpperCase().replace(/[-_\s]+/g, ' ').trim().replace(/\s+[A-D]?\s?\d+\b.*$/, '').trim(); }
  function rank(l) { var i = ORD.indexOf(l); return i < 0 ? ORD.length : i; }
  window.PKLoc = function (o) {
    if (!document.getElementById('pl-css')) { var s = el('style', { id: 'pl-css' }); s.textContent = CSS; document.head.append(s); }
    var F = { gv: '', lv: '' };
    var lvs = o.classes.map(function (c) { return level(c.lop); }).filter(function (l, i, a) { return l && a.indexOf(l) === i; }).sort(function (a, b) { return rank(a) - rank(b) || a.localeCompare(b); });
    var g = el('select'), l = el('select'), x = el('button', { type: 'button' }, ['✕ Xoá lọc']);
    F.match = function (gv, lv) { return (!F.gv || gv === F.gv) && (!F.lv || lv === F.lv); };
    F.ok = function (c) { return F.match(c.gv, level(c.lop)); };
    F.on = function () { return !!(F.gv || F.lv); };
    F.text = function () { return (F.lv ? ' ' + F.lv : '') + (F.gv ? ' của ' + o.short(F.gv) : ''); };
    /* số lớp cạnh mỗi lựa chọn tính theo ô lọc kia; lựa chọn không có lớp nào thì khoá */
    function fill(sel, first, list, cur, name, n) {
      sel.textContent = ''; sel.append(el('option', { value: '' }, [first]));
      list.forEach(function (v) { var k = n(v), p = el('option', { value: v }, [name(v) + ' (' + k + ')']); if (!k && v !== cur) p.disabled = true; sel.append(p); });
      sel.value = cur; sel.className = cur ? 'on' : '';
    }
    function draw() {
      fill(g, 'Tất cả giáo viên', o.teachers, F.gv, o.short, function (t) { return o.classes.filter(function (c) { return c.gv === t && (!F.lv || level(c.lop) === F.lv); }).length; });
      fill(l, 'Tất cả cấp độ', lvs, F.lv, String, function (v) { return o.classes.filter(function (c) { return level(c.lop) === v && (!F.gv || c.gv === F.gv); }).length; });
      x.hidden = !F.on();
    }
    function set(gv, lv) { F.gv = gv || ''; F.lv = lv || ''; draw(); o.onChange(); }
    /* chọn cô bằng nút tên bên dưới: cô đó không dạy cấp độ đang lọc thì bỏ lọc cấp độ, không để trang trống */
    F.setGv = function (t) { set(t, t && F.lv && !o.classes.some(function (c) { return c.gv === t && level(c.lop) === F.lv; }) ? '' : F.lv); };
    g.onchange = function () { set(g.value, F.lv); }; l.onchange = function () { set(F.gv, l.value); };
    x.onclick = function () { set('', ''); g.focus(); };
    F.el = el('div', { class: 'pl', role: 'group', 'aria-label': 'Lọc lớp' }, [el('label', {}, ['📅 Ngày', o.date]), el('label', {}, ['👩‍🏫 Giáo viên', g]), el('label', {}, ['🎓 Cấp độ', l]), x]);
    draw();
    return F;
  };
  window.PKLoc.level = level;
})();
