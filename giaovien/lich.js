/* 📅 Lịch dạy trên trang giáo viên: "My schedule" (lớp của cô) hoặc "Whole center" (mọi lớp). Chỉ xem, không sửa.
   PKLich(root, classes, { teachers: [...], me: 'Ms. Trang', look: 1|2|3 }) – classes từ ?list=1 (lop, gv, days, gio, hs, last)
   Thanh thứ + ngày đứng yên khi kéo (dải riêng, cuộn ngang theo bảng vì sticky không chạy trong khung overflow-x). */
(function () {
  /* mỗi cô 1 màu: [đậm (chữ, viền), pastel (nền ô), rất nhạt] */
  var PAL = [['#33479C', '#DCE3FB', '#EEF1FD'], ['#0E7A5A', '#CFF1E3', '#EAF8F2'], ['#B8492C', '#FCDCD1', '#FEF0EA'], ['#5B45C2', '#E4DDFB', '#F2EEFD'],
    ['#0B6FB8', '#D3E9FA', '#EBF5FD'], ['#B02A6E', '#F9D7E8', '#FCEDF4'], ['#8A5A00', '#F6E6C4', '#FBF4E4'], ['#4A5160', '#E2E5EA', '#F1F2F5']];
  var css = '.lk-seg{display:flex;gap:6px;flex-wrap:wrap;margin:14px 0 12px}.lk-seg button{font:800 15px Nunito,system-ui,sans-serif;padding:8px 16px;border-radius:999px;border:2px solid #d8dcef;background:#fff;color:#33479C;cursor:pointer}.lk-seg button.on{background:#33479C;border-color:#33479C;color:#fff}' +
    '.lk-wk{background:#fff;border-radius:18px;padding:12px;box-shadow:0 4px 0 #e7e9f5}.lk-sc{overflow-x:auto}.lk-hd{position:sticky;top:var(--lk-top,68px);z-index:3;overflow:hidden;background:#fff;margin:0 -12px;padding:0 12px}' +
    '.lk-wk table{width:100%;min-width:760px;border-collapse:separate;border-spacing:4px;table-layout:fixed}.lk-wk col.t{width:62px}' +
    '.lk-wk th{padding:7px 4px;text-align:center;font-size:14px;border-radius:12px}.lk-wk th small{display:block;font-size:11.5px;font-weight:700;opacity:.8}.lk-wk td{vertical-align:top;padding:4px;border-radius:12px}.lk-wk tbody th{font-size:13.5px}' +
    '.lk-chip{border-radius:10px;padding:5px 6px;margin:0 0 4px;text-align:center;line-height:1.2}.lk-chip b{display:block;font-size:12.5px}.lk-chip small{font-size:10.5px;font-weight:700}' +
    '.lk-leg{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px;font-weight:800;font-size:13px}.lk-leg button{font:inherit;border:2px solid transparent;cursor:pointer;min-height:36px;padding:4px 12px;border-radius:999px}.lk-leg button[aria-pressed=true]{border-color:currentColor}.lk-leg button:focus-visible{outline:3px solid #F7921D}.lk-ro{color:#7a80a0;font-size:13px;margin:8px 2px 0}' +
    /* mẫu 1: ô pastel, viền trái đậm theo cô */
    '.lk1 th{background:#F4F1FF;color:#4A4080}.lk1 th.lk-today{background:#FFE9A8;color:#5A4300}.lk1 td{background:#FBFAFF}.lk1 td.lk-today{background:#FFF8DC}.lk1 .lk-chip{border-left:5px solid}' +
    /* mẫu 2: cột ngày pastel xen kẽ, ô trắng viền pastel */
    '.lk2 th{background:#E8F4FF;color:#21527A}.lk2 th:nth-child(odd){background:#FFF0F5;color:#7A2E52}.lk2 th.lk-today{background:#FFD84D;color:#3A2F00}.lk2 td:nth-child(odd){background:#FFF8FB}.lk2 td:nth-child(even){background:#F5FAFF}.lk2 td.lk-today{background:#FFFBE6}' +
    '.lk2 .lk-chip{background:#fff!important;border:2px solid}.lk2 .lk-chip b::before{content:"● "}' +
    /* mẫu 3: thẻ pastel đặc, bo tròn, thanh ngày màu kem; cột giờ dạng viên thuốc */
    '.lk3 th{background:#FFF6E0;color:#7A5A12}.lk3 th.lk-today{background:#FFCF7A;color:#4A3000}.lk3 tbody th{background:#FFF6E0;border-radius:99px}.lk3 td{background:#FFFDF6}.lk3 td.lk-today{background:#FFF3D1}' +
    '.lk3 .lk-chip{border-radius:14px;box-shadow:0 2px 0 rgba(0,0,0,.06)}';
  var COLS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], EN = { T2: 'Mon', T3: 'Tue', T4: 'Wed', T5: 'Thu', T6: 'Fri', T7: 'Sat', CN: 'Sun' }, WD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { if (c != null) e.append(c); }); return e; }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  var short = function (g) { return String(g || '?').replace(/^Ms\.\s*/, 'Ms '); };
  window.PKLich = function (root, classes, o) {
    if (!document.getElementById('lk-css')) document.head.append(el('style', { id: 'lk-css' }, [css]));
    var look = o.look || +((location.search.match(/[?&]lich=([123])/) || [])[1]) || 1, allT = (o.teachers || []).filter(Boolean), me = o.me || '', mine = !!me && classes.some(function (c) { return c.gv === me; });
    var colOf = function (g) { var i = allT.indexOf(g); return PAL[(i < 0 ? 7 : i) % PAL.length]; };
    var today = o.today ? new Date(o.today + 'T00:00:00') : new Date(); today.setHours(0, 0, 0, 0);
    var mon = new Date(+today - ((today.getDay() + 6) % 7) * 864e5), tw = WD[today.getDay()];
    var dOf = function (i) { return new Date(+mon + i * 864e5); };
    /* Day (buổi thứ mấy của khóa) của lớp vào ngày w trong tuần này: c.buoi = buổi đã học tính tới hôm nay,
       cộng/trừ số buổi học giữa hôm nay và ngày đó theo thứ học của lớp */
    var dayNo = function (c, w) {
      var n = +c.buoi || 0; if (!n) return 0;
      var on = String(c.days || '').split(/\s*[–-]\s*/), d = dOf(COLS.indexOf(w)), x = new Date(+today), k = 0;
      if (d > today) for (; x < d;) { x.setDate(x.getDate() + 1); if (on.indexOf(WD[x.getDay()]) >= 0) k++; }
      else for (; x > d;) { if (on.indexOf(WD[x.getDay()]) >= 0) k--; x.setDate(x.getDate() - 1); }
      return n + k > 0 ? n + k : 0;
    };
    var seg = el('div', { class: 'lk-seg' }), box = el('div', { class: 'lk-wk lk' + look });
    root.textContent = ''; root.append(seg, box, el('p', { class: 'lk-ro' }, ['View only. To change the schedule, please contact the office.']));
    var bar = document.querySelector('header.bar1'); if (bar) box.style.setProperty('--lk-top', bar.offsetHeight + 'px');
    function cols() { return el('colgroup', {}, [el('col', { class: 't' })].concat(COLS.map(function () { return el('col'); }))); }
    var loc = '';   /* xem cả trung tâm: bấm tên cô để chỉ xem lịch của cô đó */
    var xemAll = false; addEventListener('pk-ot', function () { if (box.isConnected) paint(xemAll); });   /* nhóm ôn thi Cambridge vừa tải xong hoặc đổi */
    function paint(all) {
      xemAll = all;
      seg.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', (b.dataset.k === 'all') === all); });
      var slots = {}, cnt = COLS.map(function () { return 0; });
      classes.concat(window.PKOnThi ? PKOnThi.lop() : []).forEach(function (c) {
        if (all ? loc && c.gv !== loc : c.gv !== me) return;
        var ds = String(c.days || '').split(/\s*[–-]\s*/).map(function (x) { return x.trim(); });
        COLS.forEach(function (w, i) {
          if (ds.indexOf(w) < 0 || (c.last && c.last < iso(dOf(i))) || (c.first && c.first > iso(dOf(i)))) return;
          var g = (c.gio && c.gio[w]) || '—'; ((slots[g] = slots[g] || {})[w] = slots[g][w] || []).push(c); cnt[i]++;
        });
      });
      box.textContent = '';
      if (all) box.append(el('div', { class: 'lk-leg', role: 'group', 'aria-label': 'Filter by teacher' }, [''].concat(allT.filter(function (t) { return classes.some(function (c) { return c.gv === t; }); })).map(function (t) {
        var p = t ? colOf(t) : PAL[7], b = el('button', { type: 'button', 'aria-pressed': String(t === loc), style: 'background:' + p[1] + ';color:' + p[0] }, [t ? short(t) : 'All teachers']);
        b.onclick = function () { loc = loc === t ? '' : t; paint(true); }; return b;
      })));
      var head = el('tr', {}, [el('th', {}, ['Time'])].concat(COLS.map(function (w, i) {
        var d = dOf(i); return el('th', { class: w === tw ? 'lk-today' : '' }, [EN[w] + ' ' + d.getDate() + '/' + (d.getMonth() + 1) + (w === tw ? ' · today' : ''), el('small', {}, [cnt[i] + (cnt[i] === 1 ? ' class' : ' classes')])]);
      })));
      var keys = Object.keys(slots).sort();
      var rows = keys.map(function (g) {
        return el('tr', {}, [el('th', {}, [g === '—' ? '?' : g])].concat(COLS.map(function (w) {
          return el('td', { class: w === tw ? 'lk-today' : '' }, (slots[g][w] || []).sort(function (a, b) { return (a.gv || '').localeCompare(b.gv || '') || a.lop.localeCompare(b.lop); }).map(function (c) {
            if (c.ot) return PKOnThi.chip(c.ot, iso(dOf(COLS.indexOf(w))));
            var p = colOf(c.gv), dn = dayNo(c, w), t = (c.hs ? '[' + c.hs + '] ' : '') + c.lop + (dn ? ' [Day ' + dn + ']' : '');
            return el('div', { class: 'lk-chip', style: 'background:' + p[1] + ';color:' + p[0] + ';border-color:' + p[0], title: t + ' - ' + short(c.gv) }, [el('b', {}, [t]), el('small', {}, ['- ' + short(c.gv)])]);
          }));
        })));
      });
      if (!keys.length) rows = [el('tr', {}, [el('td', { colspan: 8, style: 'text-align:center;padding:18px;color:#7a80a0' }, ['No classes this week.'])])];
      var ht = el('table', {}, [cols(), el('thead', {}, [head])]), bt = el('table', {}, [cols(), el('tbody', {}, rows)]);
      var hd = el('div', { class: 'lk-hd' }, [ht]), sc = el('div', { class: 'lk-sc' }, [bt]);
      sc.addEventListener('scroll', function () { ht.style.transform = 'translateX(' + -sc.scrollLeft + 'px)'; });
      box.append(hd, sc);
    }
    [['me', 'My schedule'], ['all', 'Whole center']].forEach(function (x) {
      if (x[0] === 'me' && !mine) return;
      var b = el('button', { type: 'button' }, [x[1]]); b.dataset.k = x[0]; b.onclick = function () { paint(x[0] === 'all'); }; seg.append(b);
    });
    paint(o.all || !mine);
  };
})();
