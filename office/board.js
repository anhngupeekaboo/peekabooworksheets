/* Bảng lớp dùng chung cho web giáo viên và văn phòng (giống Dashboard):
   lớp hôm nay ở trên, chia theo ca giờ; các lớp còn lại ở dưới, chia theo cô; mỗi cô 1 màu pastel (cùng màu lịch dạy).
   PKBoard(root, classes, { teachers: [...], extra: function (c) { return [nút…]; }, filter: true, loc: true, club: true }) · loc: thanh lọc ngày, giáo viên, cấp độ ở đầu bảng (office/loc.js) · club: thêm ô English Club của ngày đang xem (office/club.js) · ot: true thêm ô buổi Ôn thi Cambridge (office/onthi.js) */
(function () {
  var PAL = ['#33479C', '#00a884', '#e17055', '#6c5ce7', '#0984e3', '#d63384', '#A65F00', '#2d3436'];
  var WD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  var CSS = '.pb-hrow{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin:4px 0 8px}.pb-h{font-size:22px;margin:4px 0;color:#33479C}' +
    '.pb-hrow label{color:#8a7d55;font-weight:700}.pb-hrow input{font:inherit;padding:5px 10px;border:2px solid #33479C;border-radius:999px;color:#33479C;font-weight:800;background:#fff}' +
    '.pb-cah{margin:14px 0 8px;font-size:19px;color:#33479C}.pb-who{margin:4px 0 0;font-weight:800;font-size:14px}.pb-no{color:#8a7d55;background:#fff;border-radius:16px;padding:14px}' +
    '.pb-leg{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}.pb-leg button{all:unset;cursor:pointer;font-weight:800;padding:4px 10px;border-radius:999px;border:2px solid transparent}.pb-leg button[aria-pressed=true]{border-color:currentColor;background:#fffbea}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); }); return e; }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function pas(h, k) { var n = parseInt(h.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255; return 'rgb(' + [r, g, b].map(function (x) { return Math.round(x + (255 - x) * k); }).join(',') + ')'; }
  var short = function (g) { return String(g || 'Chưa rõ GV').replace(/^Ms\.\s*/, 'Ms '); };
  window.PKBoard = function (root, classes, o) {
    o = o || {};
    if (!document.getElementById('pb-css')) { var s = el('style', { id: 'pb-css' }); s.textContent = CSS; document.head.append(s); }
    var allT = (o.teachers || []).slice(); classes.forEach(function (c) { if (c.gv && allT.indexOf(c.gv) < 0) allT.push(c.gv); });
    var colOf = function (g) { var i = allT.indexOf(g); return i < 0 ? '#8a7d55' : PAL[i % PAL.length]; };
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var todayL = [], E = o.en;
    var DN = E ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] : null;
    var date = el('input', { type: 'date', 'aria-label': 'Ngày học', value: iso(today) }); date.onchange = paint;
    var F = o.loc ? PKLoc({ classes: classes, teachers: allT.filter(function (t) { return classes.some(function (c) { return c.gv === t; }); }), date: date, short: short, color: colOf, onChange: paint })
      : { gv: '', ok: function (c) { return !F.gv || c.gv === F.gv; }, on: function () { return !!F.gv; }, text: function () { return F.gv ? ' của ' + short(F.gv) : ''; }, setGv: function (t) { F.gv = t || ''; paint(); } };
    var h1 = el('h2', { class: 'pb-h' }), box1 = el('div'), h3 = el('h2', { class: 'pb-h', style: 'margin-top:20px' }), box3 = el('div');
    root.textContent = '';
    if (o.loc) root.append(F.el);
    root.append(el('div', { class: 'pb-hrow' }, [h1, o.loc ? null : el('label', {}, [E ? '📅 Other day ' : '📅 Xem ngày khác ', date])]), box1, h3, box3);
    /* lớp chưa học buổi nào (khoá mới mở giữa tuần) chỉ hiện từ ngày buổi 1 trên lịch */
    var dayOf = function (c, wd, ds) { return String(c.days || '').split(/\s*[–-]\s*/).map(function (x) { return x.trim(); }).indexOf(wd) >= 0 && !(c.last && c.last < ds) && !(!c.buoi && c.d0 && c.d0 > ds); };
    function card(c, wd) {
      var gio = c.gio ? Object.keys(c.gio).map(function (w) { return c.gio[w]; }).filter(function (v, i, a) { return v && a.indexOf(v) === i; }).join(', ') : '';
      var who = el('p', { class: 'pb-who', style: 'color:' + colOf(c.gv) }, ['● ' + (o.mine ? '' : short(c.gv) + ' · ') + (c.hs ? c.hs + ' HS' : '') + (gio ? (c.hs ? ' · ' : '') + gio : '')]);
      if (!who.textContent.replace(/[●·\s]/g, '')) who = null;
      var x = PKC.card(c, (o.extra ? o.extra(c) : []).filter(Boolean), Object.assign({}, o.cardOpt || {}, { pre: who ? [who] : [] }));
      x.style.background = pas(colOf(c.gv), .84); x.style.border = '2px solid ' + pas(colOf(c.gv), .6);
      return x;
    }
    function paint() {
      var d = date.value ? new Date(date.value + 'T00:00:00') : today, wd = WD[d.getDay()], ds = date.value || iso(today), isT = ds === iso(today);
      var day = classes.filter(function (c) { return F.ok(c) && dayOf(c, wd, ds); });
      if (window.PKPD) PKPD.setDay(ds);
      h1.textContent = E ? '📅 ' + (isT ? 'Today · ' : '') + DN[d.getDay()] + ' ' + d.getDate() + '/' + (d.getMonth() + 1)
        : '📅 Lớp học ' + (isT ? 'hôm nay · ' : '') + (wd === 'CN' ? 'Chủ nhật' : 'Thứ ' + ['', '', 'Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy'][+wd.slice(1)]) + ' ' + d.getDate() + '/' + (d.getMonth() + 1) + (o.loc && F.on() ? ' ·' + F.text() : '');
      var ca = {}; day.forEach(function (c) { var g = (c.gio && c.gio[wd]) || '—'; (ca[g] = ca[g] || []).push(c); });
      var ecs = o.club ? PKClub.ngay(ds, F) : [], ecG = function (x) { return x.tu + ' - ' + x.den; };   /* hiện ô, không tính vào số lớp */
      ecs.forEach(function (x) { ca[ecG(x)] = ca[ecG(x)] || []; });
      var ots = o.ot ? PKOnThi.ngay(ds, F).map(function (g) { var k = PKOnThi.gioCa(g, Object.keys(ca)); ca[k] = ca[k] || []; return [k, g]; }) : [], otC = function (g) { return ots.filter(function (x) { return x[0] === g; }); };
      box1.textContent = '';
      var keys = Object.keys(ca).sort();
      if (!keys.length) box1.append(el('p', { class: 'pb-no' }, [E ? 'No classes on this day.' : 'Không có lớp' + (F.text() || ' nào') + ' trong ngày này.']));
      keys.forEach(function (g) {
        var cs = ca[g].sort(function (a, b) { return (a.gv || '').localeCompare(b.gv || '') || a.lop.localeCompare(b.lop); }), n = cs.reduce(function (s, c) { return s + (+c.hs || 0); }, 0);
        box1.append(PKCa({ ds: ds, gio: g, css: 'pb-cah', en: E, chu: E ? '🕔 ' + (g === '—' ? 'Time not set' : g) + ' · ' + (cs.length || !otC(g).length ? cs.length + (cs.length > 1 ? ' classes' : ' class') : 'Cambridge exam prep') + (n ? ' · ' + n + ' students' : '')
          : '🕔 ' + (g === '—' ? 'Chưa rõ giờ' : 'Ca ' + g) + ' · ' + (cs.length ? cs.length + ' lớp' : otC(g).length ? 'Ôn thi Cambridge' : 'English Club') + (n ? ' · ' + n + ' học sinh' : ''),
          o: el('div', { class: 'cls' }, cs.map(function (c) { return card(c, wd); }).concat(ecs.filter(function (x) { return ecG(x) === g; }).map(PKClub.o), otC(g).map(function (x) { return PKOnThi.the(x[1], ds); }))) }));
      });
      todayL = isT ? day : [];
      paintAll();
    }
    function paintAll() {
      var rest = classes.filter(function (c) { return todayL.indexOf(c) < 0 && F.ok(c); });
      h3.textContent = E ? '🏫 ' + (todayL.length ? 'Other classes' : 'All classes') + ' · ' + rest.length
        : '🏫 ' + (todayL.length ? 'Các lớp còn lại' : 'Tất cả các lớp') + F.text() + ' · ' + rest.length + ' lớp';
      box3.textContent = '';
      if (o.filter !== false && allT.length > 1) box3.append(el('div', { class: 'pb-leg' }, [null].concat(allT.filter(function (t) { return classes.some(function (c) { return c.gv === t; }); })).map(function (t) {
        var b = el('button', { type: 'button', 'aria-pressed': String(F.gv === (t || '')), style: t ? 'color:' + colOf(t) + ';background:' + pas(colOf(t), .82) : '' }, [t ? short(t) : 'Tất cả']);
        b.onclick = function () { F.setGv(t); }; return b;
      })));
      if (o.mine) { box3.append(el('div', { class: 'cls' }, rest.map(card))); return; }
      var ts = allT.filter(function (t) { return rest.some(function (c) { return c.gv === t; }); }), none = rest.filter(function (c) { return allT.indexOf(c.gv) < 0; });
      ts.map(function (t) { return [t, rest.filter(function (c) { return c.gv === t; })]; }).concat(none.length ? [['', none]] : []).forEach(function (g) {
        box3.append(el('section', { class: 'tg' }, [el('h2', { style: 'color:' + colOf(g[0]) }, ['● ' + (g[0] ? short(g[0]) : 'Chưa có giáo viên'), el('small', {}, [' · ' + g[1].length + ' lớp'])]),
          el('div', { class: 'cls' }, g[1].map(card))]));
      });
    }
    paint(); if (o.club) PKClub.theo(paint); if (o.ot) PKOnThi.theo(box1, paint);
    return { repaint: paint };
  };
})();
