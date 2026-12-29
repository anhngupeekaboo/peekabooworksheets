/* Thanh lọc của Tổng quan (Dashboard: tong/dash.js) và mục Các lớp (Văn phòng: office/board.js): ô tìm lớp, ngày, giáo viên, cấp độ.
   var F = PKLoc({ classes, teachers, date: <input type=date>, short: tên cô rút gọn, color: màu của cô, onChange })
   F.el: thanh lọc · F.gv, F.lv: đang chọn ('' = tất cả) · F.tim: chữ đang tìm (tên lớp, giáo viên) · F.ok(c): lớp có khớp không · F.on(): có đang lọc không · F.setGv(tên) · F.text(): chữ mô tả
   PKLoc.level('GRF STARTERS A40') → 'GRF STARTERS' */
(function () {
  var ORD = ['TINYKIDS', 'SMARTKIDS', 'SUPERKIDS', 'PRE STARTERS', 'STARTERS', 'GRF STARTERS', 'MOVERS', 'GRF MOVERS', 'FLYERS', 'GRF FLYERS', 'KET', 'GRF KET', 'PET', 'GRF PET', 'FCE', 'CAE'];
  var CSS = '.pl{position:relative;margin:14px 0;display:flex;flex-wrap:wrap;gap:10px;align-items:center}' +
    '.pl .t{height:48px;padding:0 18px;border:0;border-radius:999px;background:#33479C;color:#fff;font:800 16px/1 Nunito,sans-serif;cursor:pointer;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 0 #22306e}' +
    '.pl .t.on{background:#FFD84D;color:#3A2A00;box-shadow:0 4px 0 #d9ab00}' +
    '.pl label.t{padding-right:8px}' +
    '.pl .tm{flex:1 1 260px;max-width:420px;height:48px;box-sizing:border-box;border:2px solid #33479C;padding:0 18px}.pl .tm.on{background:#FFF3B8}.pl .tm:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.pl input{height:34px;border:0;border-radius:999px;padding:0 10px;background:#fff;color:#33479C;font:800 16px/1 Nunito,sans-serif}' +
    '.pl .x{height:48px;border:0;background:none;color:#B8492C;font:800 16px/1 Nunito,sans-serif;cursor:pointer;text-decoration:underline}' +
    '.pl [hidden]{display:none!important}' +
    '.pl .pp{flex:1 0 100%;background:#fff;border:2px solid #33479C;border-radius:20px;padding:14px}' +
    '.pl .row{display:flex;flex-wrap:wrap;gap:8px}' +
    '@media(max-width:640px){.pl{display:grid;grid-template-columns:1fr 1fr;gap:12px 10px}' +
    '.pl .tm,.pl label.t,.pl .pp,.pl .x{grid-column:1/-1}.pl .tm{width:100%;max-width:none}' +
    '.pl .t{justify-content:center;padding:0 8px}' +
    '.pl label.t input{flex:1;min-width:0}' +
    '.pl .x{height:32px}}' +
    '.ch{height:42px;padding:0 8px 0 14px;border:2px solid var(--c,#33479C);border-radius:999px;background:#fff;color:var(--c,#33479C);font:800 15px/1 Nunito,sans-serif;cursor:pointer;display:inline-flex;align-items:center;gap:8px;white-space:nowrap;flex:none}.ch small{font:800 12.5px/1 Nunito,sans-serif;min-width:24px;box-sizing:border-box;padding:6px 6px;border-radius:999px;background:#FFF3C4;color:#3A2A00;text-align:center}.ch[aria-pressed=true]{background:var(--c,#33479C);color:#fff}.ch[aria-pressed=true] small{background:#FFD84D}.ch:disabled{opacity:.35;cursor:default}.ch:focus-visible,.pl button:focus-visible{outline:3px solid #F7921D;outline-offset:2px}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { e.append(c); }); return e; }
  function level(n) { return String(n || '').toUpperCase().replace(/[-_\s]+/g, ' ').trim().replace(/\s+[A-D]?\s?\d+\b.*$/, '').trim(); }
  function fold(s) { return String(s || '').toLowerCase().replace(/đ/g, 'd').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[-_.\s]+/g, ' ').trim(); }
  function rank(l) { var i = ORD.indexOf(l); return i < 0 ? ORD.length : i; }
  window.PKLoc = function (o) {
    if (!document.getElementById('pl-css')) { var s = el('style', { id: 'pl-css' }); s.textContent = CSS; document.head.append(s); }
    var F = { gv: '', lv: '', tim: '' };
    function thay(t) { return !F.tim || fold(t).indexOf(F.tim) >= 0; }
    var lvs = o.classes.map(function (c) { return level(c.lop); }).filter(function (l, i, a) { return l && a.indexOf(l) === i; }).sort(function (a, b) { return rank(a) - rank(b) || a.localeCompare(b); });
    F.match = function (gv, lv) { return (!F.gv || gv === F.gv) && (!F.lv || lv === F.lv) && thay(lv + ' ' + gv); };
    F.ok = function (c) { return (!F.gv || c.gv === F.gv) && (!F.lv || level(c.lop) === F.lv) && thay(c.lop + ' ' + c.gv); };
    F.on = function () { return !!(F.gv || F.lv || F.tim); };
    F.text = function () { return (F.lv ? ' ' + F.lv : '') + (F.gv ? ' của ' + o.short(F.gv) : '') + (F.tim ? ' khớp “' + tm.value.trim() + '”' : ''); };
    /* số lớp trên mỗi nút tính theo bộ lọc kia; nút không có lớp nào thì khoá. Bấm chọn xong bảng tự đóng */
    function nG(t) { return o.classes.filter(function (c) { return (!t || c.gv === t) && thay(c.lop + ' ' + c.gv) && (!F.lv || level(c.lop) === F.lv); }).length; }
    function nL(v) { return o.classes.filter(function (c) { return (!v || level(c.lop) === v) && thay(c.lop + ' ' + c.gv) && (!F.gv || c.gv === F.gv); }).length; }
    function chip(txt, n, on, go, col) {
      var b = el('button', { type: 'button', class: 'ch', 'aria-pressed': String(on) }, [txt, el('small', {}, [String(n)])]);
      if (col) b.style.setProperty('--c', col); if (!n && !on) b.disabled = true; b.onclick = go; return b;
    }
    function chon(gv, lv) { var b = mo === 'g' ? tg : tl; mo = ''; set(gv, lv); b.focus({ preventScroll: true }); }
    function chips(box, what) {
      box.textContent = '';
      if (what === 'g') { box.append(chip('Tất cả', nG(''), !F.gv, function () { chon('', F.lv); })); o.teachers.forEach(function (t) { box.append(chip(o.short(t), nG(t), F.gv === t, function () { chon(F.gv === t ? '' : t, F.lv); }, o.color(t))); }); }
      else { box.append(chip('Tất cả', nL(''), !F.lv, function () { chon(F.gv, ''); })); lvs.forEach(function (v) { box.append(chip(v, nL(v), F.lv === v, function () { chon(F.gv, F.lv === v ? '' : v); })); }); }
    }
    var bg = el('div', { class: 'row' }), tm = el('input', { type: 'search', class: 'tm', placeholder: '🔍 Tìm lớp, giáo viên', 'aria-label': 'Tìm lớp hoặc giáo viên', autocomplete: 'off' });
    tm.oninput = function () { var t = fold(tm.value); if (t === F.tim) return; F.tim = t; draw(); o.onChange(); };
    var mo = '', tg = el('button', { type: 'button', class: 't' }), tl = el('button', { type: 'button', class: 't' }), pp = el('div', { class: 'pp', hidden: '' }), xx = el('button', { type: 'button', class: 'x' }, ['Xoá lọc']);
    function draw() {
      tg.textContent = '👩‍🏫 ' + (F.gv ? o.short(F.gv) : 'Giáo viên') + ' ▾'; tl.textContent = '🎓 ' + (F.lv || 'Cấp độ') + ' ▾';
      tg.className = 't' + (F.gv ? ' on' : ''); tl.className = 't' + (F.lv ? ' on' : ''); xx.hidden = !F.on(); tm.classList.toggle('on', !!F.tim);
      tg.setAttribute('aria-expanded', String(mo === 'g')); tl.setAttribute('aria-expanded', String(mo === 'l'));
      pp.hidden = !mo; if (mo) { chips(bg, mo); pp.replaceChildren(bg); }
    }
    function set(gv, lv) { F.gv = gv || ''; F.lv = lv || ''; draw(); o.onChange(); }
    /* chọn cô bằng nút tên bên dưới: cô đó không dạy cấp độ đang lọc thì bỏ lọc cấp độ, không để trang trống */
    F.setGv = function (t) { set(t, t && F.lv && !o.classes.some(function (c) { return c.gv === t && level(c.lop) === F.lv; }) ? '' : F.lv); };
    tg.onclick = function () { mo = mo === 'g' ? '' : 'g'; draw(); }; tl.onclick = function () { mo = mo === 'l' ? '' : 'l'; draw(); };
    xx.onclick = function () { mo = ''; F.tim = tm.value = ''; set('', ''); tg.focus({ preventScroll: true }); };
    F.el = el('div', { class: 'pl', role: 'group', 'aria-label': 'Lọc lớp' }, [tm, el('label', { class: 't' }, ['📅 Ngày ', o.date]), tg, tl, xx, pp]);
    draw();
    return F;
  };
  window.PKLoc.level = level;
})();
