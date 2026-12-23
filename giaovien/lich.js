/* 📅 Lịch dạy trên trang giáo viên: "My schedule" (lớp của cô) hoặc "Whole center" (mọi lớp). Chỉ xem, không sửa.
   PKLich(root, classes, { teachers: [...], me: 'Ms. Trang' }) – classes từ ?list=1 (lop, gv, days, gio, hs, last) */
(function () {
  var css = '.lk-seg{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0 12px}.lk-seg button{font:800 15px Nunito,system-ui,sans-serif;padding:8px 16px;border-radius:999px;border:2px solid #d8dcef;background:#fff;color:#33479C;cursor:pointer}.lk-seg button.on{background:#33479C;border-color:#33479C;color:#fff}' +
    '.lk-wk{background:#fff;border-radius:18px;padding:12px;box-shadow:0 4px 0 #e7e9f5}.lk-scroll{overflow-x:auto}.lk-wk table{width:100%;min-width:760px;border-collapse:collapse;table-layout:fixed}' +
    '.lk-wk th{background:#eef1fb;padding:6px 4px;text-align:center;font-size:14px;color:#33479C}.lk-wk th small{display:block;font-size:11px;color:#7a80a0;font-weight:700}.lk-wk tr>th:first-child{width:62px}' +
    '.lk-wk td{vertical-align:top;padding:3px;border-bottom:1px solid #eef0f6}.lk-wk .lk-today{background:#fff8d9}.lk-wk th.lk-today{background:#FFD84D;color:#2d2a1e}' +
    '.lk-chip{color:#fff;border-radius:8px;padding:4px;margin:0 0 3px;text-align:center;line-height:1.15}.lk-chip b{display:block;font-size:12.5px}.lk-chip small{font-size:10.5px;opacity:.92}' +
    '.lk-leg{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px;font-weight:800;font-size:13px}.lk-ro{color:#7a80a0;font-size:13px;margin:8px 2px 0}';
  var PAL = ['#33479C', '#00a884', '#e17055', '#6c5ce7', '#0984e3', '#d63384', '#A65F00', '#2d3436'];
  var COLS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], EN = { T2: 'Mon', T3: 'Tue', T4: 'Wed', T5: 'Thu', T6: 'Fri', T7: 'Sat', CN: 'Sun' }, WD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { if (c != null) e.append(c); }); return e; }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  var short = function (g) { return String(g || '?').replace(/^Ms\.\s*/, 'Ms '); };
  window.PKLich = function (root, classes, o) {
    if (!document.getElementById('lk-css')) document.head.append(el('style', { id: 'lk-css' }, [css]));
    var allT = (o.teachers || []).filter(Boolean), me = o.me || '', mine = !!me && classes.some(function (c) { return c.gv === me; });
    var colOf = function (g) { var i = allT.indexOf(g); return i < 0 ? '#8a7d55' : PAL[i % PAL.length]; };
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var mon = new Date(+today - ((today.getDay() + 6) % 7) * 864e5), tw = WD[today.getDay()];
    var dsOf = function (i) { return iso(new Date(+mon + i * 864e5)); };
    var seg = el('div', { class: 'lk-seg' }), box = el('div', { class: 'lk-wk' });
    root.textContent = ''; root.append(seg, box, el('p', { class: 'lk-ro' }, ['View only. To change the schedule, please contact the office.']));
    function paint(all) {
      seg.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', (b.dataset.k === 'all') === all); });
      var slots = {}, cnt = COLS.map(function () { return 0; });
      classes.forEach(function (c) {
        if (!all && c.gv !== me) return;
        var ds = String(c.days || '').split(/\s*[–-]\s*/).map(function (x) { return x.trim(); });
        COLS.forEach(function (w, i) {
          if (ds.indexOf(w) < 0 || (c.last && c.last < dsOf(i))) return;
          var g = (c.gio && c.gio[w]) || '—'; ((slots[g] = slots[g] || {})[w] = slots[g][w] || []).push(c); cnt[i]++;
        });
      });
      box.textContent = '';
      if (all) box.append(el('div', { class: 'lk-leg' }, allT.filter(function (t) { return classes.some(function (c) { return c.gv === t; }); }).map(function (t) { var s = el('span', { style: 'color:' + colOf(t) }, ['● ' + short(t)]); return s; })));
      var head = el('tr', {}, [el('th', {}, ['Time'])].concat(COLS.map(function (w, i) {
        return el('th', { class: w === tw ? 'lk-today' : '' }, [EN[w] + (w === tw ? ' · today' : ''), el('small', {}, [cnt[i] + (cnt[i] === 1 ? ' class' : ' classes')])]);
      })));
      var keys = Object.keys(slots).sort();
      var rows = keys.map(function (g) {
        return el('tr', {}, [el('th', {}, [g === '—' ? '?' : g])].concat(COLS.map(function (w) {
          return el('td', { class: w === tw ? 'lk-today' : '' }, (slots[g][w] || []).sort(function (a, b) { return (a.gv || '').localeCompare(b.gv || '') || a.lop.localeCompare(b.lop); }).map(function (c) {
            return el('div', { class: 'lk-chip', style: 'background:' + colOf(c.gv), title: c.lop + ' · ' + short(c.gv) }, [el('b', {}, [c.lop]), el('small', {}, [(all ? short(c.gv) + ' · ' : '') + (c.hs ? c.hs + ' students' : '')])]);
          }));
        })));
      });
      if (!keys.length) rows = [el('tr', {}, [el('td', { colspan: 8, style: 'text-align:center;padding:18px;color:#7a80a0' }, ['No classes this week.'])])];
      box.append(el('div', { class: 'lk-scroll' }, [el('table', {}, [head].concat(rows))]));
    }
    [['me', 'My schedule'], ['all', 'Whole center']].forEach(function (x) {
      if (x[0] === 'me' && !mine) return;
      var b = el('button', { type: 'button' }, [x[1]]); b.dataset.k = x[0]; b.onclick = function () { paint(x[0] === 'all'); }; seg.append(b);
    });
    paint(!mine);
  };
})();
