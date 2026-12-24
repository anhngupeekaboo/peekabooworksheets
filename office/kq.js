/* 📊 Kết quả: xem kết quả bài tập ngay trong Dashboard và Office, không cần mở Google Sheet.
   Số liệu lấy qua Apps Script bằng tài khoản đang đăng nhập (type 'results': bài lesson plan; type 'alerts': bài Cambridge / IELTS đã giao),
   trang không chứa link hay mã của file Sheet.
   PKKq.mount(root, { classes, EP, u, p }): mục trong Dashboard · PKKq.nav(…): nút trên thanh menu Office
   Teacher: tab 📊 Kết quả (giaovien/index.html), moHet: true để mở sẵn danh sách tất cả học sinh của cô */
(function () {
  var CSS = '.kq{padding-top:18px}.kq-top{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin-bottom:14px}.kq-top h2{font-size:30px;margin-right:auto}' +
    '.kq-seg{display:inline-flex;background:#fff;border:2px solid #33479C;border-radius:999px;padding:3px}.kq-seg button{all:unset;cursor:pointer;font-weight:800;font-size:15px;padding:6px 14px;border-radius:999px;color:#33479C;white-space:nowrap}.kq-seg button[aria-pressed=true]{background:#33479C;color:#fff}' +
    '.kq-seg button:focus-visible,.kq-l button:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.kq select{font:800 15px Nunito,sans-serif;color:#33479C;background:#fff;border:2px solid #33479C;border-radius:999px;padding:7px 14px;min-height:42px}' +
    '.kq-box{background:#fff;border:2px solid #F2E3A6;border-radius:22px;padding:16px 18px}.kq-m{color:#5B5F80;font-weight:700;font-size:15px;margin:0}' +
    '.kq-lop{display:grid;grid-template-columns:270px 1fr;gap:16px;align-items:start}.kq-l{display:flex;flex-direction:column;gap:6px;max-height:680px;overflow:auto;padding:12px}' +
    '.kq-l button{all:unset;cursor:pointer;box-sizing:border-box;width:100%;border-radius:14px;padding:9px 12px;display:grid;grid-template-columns:1fr auto;gap:0 8px;color:#22264A}.kq-l button:hover{background:#FFF9DE}.kq-l button[aria-pressed=true]{background:#FFD204}' +
    '.kq-l b{font-size:16px}.kq-l small{color:#5B5F80;font-weight:700;font-size:13px}.kq-l button[aria-pressed=true] small{color:#22264A}.kq-l span{font-weight:800;font-size:15px;text-align:right}' +
    '.kq-vb{margin:0 0 10px}.kq-sc{overflow-x:auto}.kq table{border-collapse:separate;border-spacing:4px;width:100%}.kq th{font-weight:800;color:#33479C;font-size:14px;padding:6px 8px;text-align:center;vertical-align:bottom;max-width:150px}.kq th:first-child,.kq td:first-child{text-align:left;position:sticky;left:0;background:#fff}' +
    '.kq td{padding:7px 8px;text-align:center;font-weight:700;font-size:15px}.kq td small{display:block;color:#5B5F80;font-size:13px;font-weight:700}.kq-v{border-radius:10px;font-weight:800;font-size:16px;white-space:nowrap}' +
    '.kq .kg{background:#CDEBD9;color:#12512F}.kq .ky{background:#FFE88A;color:#4A3A00}.kq .kr{background:#FBD0CC;color:#8A1B12}.kq .kn{background:#fff;color:#6B6F88;box-shadow:inset 0 0 0 2px #D5D7E2}' +
    '.kq-leg{display:flex;flex-wrap:wrap;gap:4px 16px;margin:12px 0 0;color:#5B5F80;font-weight:700;font-size:14px}.kq-leg i{display:inline-block;width:16px;height:16px;border-radius:5px;margin-right:6px;vertical-align:-3px}' +
    '.kq-all{font:800 15px Nunito,sans-serif;color:#22264A;background:#FFD204;border:2px solid #FFD204;border-radius:999px;padding:7px 16px;min-height:42px;cursor:pointer;white-space:nowrap}.kq-all[aria-expanded=true]{background:#fff;border-color:#33479C;color:#33479C}.kq-all:focus-visible,.kq-tim:focus-visible,.kq .kq-be:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.kq-loc{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin-bottom:8px}.kq-loc .kq-m{margin-right:auto}.kq-tim{font:700 15px Nunito,sans-serif;color:#22264A;background:#fff;border:2px solid #33479C;border-radius:999px;padding:7px 16px;min-height:42px;box-sizing:border-box;width:210px}' +
    '.kq table.kq-hs{border-collapse:collapse;border-spacing:0}.kq .kq-hs th,.kq .kq-hs td{text-align:left;padding:9px 10px;border-bottom:1px solid #F2E3A6}.kq .kq-hs .so{text-align:center}.kq .kq-hs .kq-g td{background:#FFF6CC;color:#33479C;font-weight:800;font-size:16px;padding:8px 10px}.kq-hs .kq-g small{display:inline;margin-left:8px}' +
    '.kq .kq-be{all:unset;cursor:pointer;box-sizing:border-box;display:block;width:100%;min-height:40px}.kq-be:hover b{text-decoration:underline}.kq-be b{font-size:16px}.kq-tt{display:inline-block;border-radius:999px;padding:4px 12px;font-weight:800;font-size:14px;white-space:nowrap}.kq-ct{display:flex;flex-wrap:wrap;gap:8px}.kq-ct .kq-v{font-size:14px;padding:5px 12px}' +
    '.kq-hs small.dt{display:none}@media(max-width:860px){.kq-hs .cl{display:none}.kq .kq-hs small.dt{display:block;color:#33479C}.kq .kq-hs th,.kq .kq-hs td{padding:9px 5px;font-size:14px}.kq-tim{width:100%}.kq-lop{grid-template-columns:1fr}.kq-l{flex-direction:row;max-height:none}.kq-l button{width:170px;flex:none}.kq-top h2{flex-basis:100%}.kq-lop table{width:auto}}';
  var el = function (t, a, k) {
    var e = document.createElement(t);
    for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); }
    (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); });
    return e;
  };
  var norm = function (s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toUpperCase().trim(); };
  var short = function (g) { return String(g || 'Chưa rõ GV').replace(/^Ms\.\s*/, 'Ms '); };
  var ten = function (v) { return (v / 10).toFixed(1).replace(/\.0$/, ''); };              /* % → thang 10 */
  var mau = function (v) { return v == null ? 'kn' : v >= 80 ? 'kg' : v >= 50 ? 'ky' : 'kr'; };
  var tb = function (a) { return a.length ? a.reduce(function (s, x) { return s + x; }, 0) / a.length : null; };
  function monday() { var d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (d.getDay() + 6) % 7); return +d; }

  /* gộp về một dạng: mỗi lớp { lop, gv, cols: [{ t, at }], s: [{ name, nick, v: [ô…] }] }
     ô: null = chưa làm · undefined = không giao cho bé này · { b: % cuối, f: % lần 1 } */
  function lessons(res, classes, from) {
    return classes.map(function (c) {
      var o = res[c.lop] || { s: [], d: [] }, d = o.d.filter(function (x) { return x.at >= from; });
      return { lop: c.lop, gv: c.gv, raw: o, cols: d, s: o.s.map(function (x, i) { return { name: x[0], nick: x[1], v: d.map(function (y) { var m = y.m[i]; return m ? { b: m[1], f: m[0] } : null; }) }; }) };
    });
  }
  function exams(items, res, from) {
    var by = {};
    items.filter(function (x) { return x.at >= from; }).sort(function (a, b) { return a.at - b.at; }).forEach(function (it) {
      var o = by[it.lop] || (by[it.lop] = { lop: it.lop, gv: it.gv, cols: [], s: [] }), n = o.cols.length; o.cols.push(it);
      it.s.forEach(function (x) {
        var k = norm(x[0]), s = o.s.filter(function (y) { return norm(y.nick) === k; })[0];
        if (!s) {
          /* bảng bài giao chỉ có nickname: lấy họ tên từ danh sách lớp khi khớp đúng một bé */
          var full = ((res[it.lop] || {}).s || []).filter(function (y) { return norm(y[1]) === k; });
          s = { nick: x[0], name: full.length === 1 ? full[0][0] : x[0], v: [] }; o.s.push(s);
        }
        var p = x[1] && +x[3] > 0 ? Math.floor(100 * x[2] / x[3] + 1e-6) : null;
        s.v[n] = p == null ? null : { b: p, f: p };
      });
    });
    return Object.keys(by).sort().map(function (k) { return by[k]; });
  }
  function stat(s) { var g = [], done = [], n = 0; for (var i = 0; i < s.v.length; i++) if (s.v[i] !== undefined) { n++; if (s.v[i]) done.push(s.v[i].b); } return { n: n, done: done.length, avg: tb(done) }; }

  /* chọn lớp bên trái, bảng điểm từng bài của cả lớp bên phải */
  function vLop(box, data, S, redraw) {
    if (!data.some(function (c) { return c.lop === S.lop; })) S.lop = data[0].lop;
    var c = data.filter(function (x) { return x.lop === S.lop; })[0];
    var list = el('div', { class: 'kq-box kq-l' }, data.map(function (x) {
      var n = 0, d = 0; x.s.forEach(function (s) { var t = stat(s); n += t.n; d += t.done; });
      return el('button', { type: 'button', 'aria-pressed': String(x === c), onclick: function () { S.lop = x.lop; redraw(); } }, [el('b', {}, [x.lop]), el('span', {}, [n ? Math.round(100 * d / n) + '%' : '–']), el('small', {}, [short(x.gv)]), el('small', {}, [n ? 'đã làm' : ''])]);
    }));
    var tbl = !c.cols.length && !(c.raw && c.raw.v) ? el('p', { class: 'kq-m' }, ['Lớp này chưa có bài nộp trong thời gian đang chọn.']) : el('div', { class: 'kq-sc' }, [el('table', {}, [
      el('thead', {}, [el('tr', {}, [el('th', {}, ['Học sinh'])].concat(c.cols.map(function (d) { return el('th', {}, [d.t]); }), [el('th', {}, ['Đã làm']), el('th', {}, ['Điểm TB'])]))]),
      el('tbody', {}, c.s.map(function (s) {
        var t = stat(s);
        return el('tr', {}, [el('td', {}, [s.nick || s.name, s.nick && s.nick !== s.name ? el('small', {}, [s.name]) : null])].concat(c.cols.map(function (d, i) {
          var v = s.v[i]; if (v === undefined) return el('td', {}, ['']);
          return el('td', { class: 'kq-v ' + mau(v && v.b) }, [v ? (v.f < v.b ? ten(v.f) + ' → ' : '') + ten(v.b) : 'chưa']);
        }), [el('td', {}, [t.done + '/' + t.n]), el('td', {}, [t.avg == null ? '–' : ten(t.avg)])]));
      }))])]);
    box.append(el('div', { class: 'kq-lop' }, [list, el('div', { class: 'kq-box' }, [el('h3', { style: 'font-size:24px' }, [c.lop]), el('p', { class: 'kq-m', style: 'margin-bottom:8px' }, [short(c.gv) + ' · ' + c.s.length + ' học sinh · 7 → 9: lần đầu 7, làm lại được 9']), tbl, legend()])]));
    var tb0 = tbl.querySelector('table'), vb = el('div', { class: 'kq-vb' });
    if (tb0 && c.raw && window.PKVideo) { tbl.before(vb); PKVideo.mount(c.lop, c.raw, tb0, vb, tbl); }   /* 🎥 video Facebook + Zalo */
  }
  /* 👧 xổ tất cả học sinh: mỗi bé một dòng, bấm tên bé hiện điểm từng bài */
  function vTatCa(box, data, S) {
    var th = new Date().getFullYear() + '-' + ('0' + (new Date().getMonth() + 1)).slice(-2), ds = [], coV = false, dem = {};
    data.forEach(function (c) {
      c.s.forEach(function (s, i) {
        var t = stat(s), v = null;
        if (c.raw && c.raw.v) { coV = true; v = 0; c.raw.v.forEach(function (x) { if (x[0] === i && x[1].slice(0, 7) === th) v += x[4]; }); }
        dem[norm(s.name) + '|' + norm(s.nick)] = 1;
        ds.push({ c: c, s: s, t: t, v: v, thieu: t.n - t.done, k: norm([s.nick, s.name, c.lop].join(' ')) });
      });
    });
    var body = el('tbody'), cot = coV ? 6 : 5, note = el('p', { class: 'kq-m', role: 'status' });
    var tim = el('input', { class: 'kq-tim', type: 'search', placeholder: 'Tìm tên hoặc lớp', 'aria-label': 'Tìm tên hoặc lớp', value: S.q, oninput: function () { S.q = tim.value; ve(); } });
    var xep = el('select', { 'aria-label': 'Sắp xếp', onchange: function () { S.xep = xep.value; ve(); } }, [['lop', 'Xếp theo lớp'], ['thieu', 'Thiếu nhiều bài trước']].map(function (x) { return el('option', { value: x[0], selected: S.xep === x[0] ? '' : null }, [x[1]]); }));
    function dong(x) {
      var s = x.s, t = x.t, ct = null;
      var b = el('button', { class: 'kq-be', type: 'button', 'aria-expanded': 'false', onclick: function () {
        if (ct) { ct.remove(); ct = null; } else {
          var o = x.c.cols.map(function (d, i) { var v = s.v[i]; return v === undefined ? null : el('span', { class: 'kq-v ' + mau(v && v.b) }, [d.t + ': ' + (v ? (v.f < v.b ? ten(v.f) + ' → ' : '') + ten(v.b) : 'chưa làm')]); });
          ct = el('tr', {}, [el('td', { colspan: cot }, [el('div', { class: 'kq-ct' }, t.n ? o : ['Chưa có bài trong thời gian đang chọn.'])])]); tr.after(ct);
        }
        b.setAttribute('aria-expanded', String(!!ct));
      } }, [el('b', {}, [s.nick || s.name]), s.nick && s.nick !== s.name ? el('small', {}, [s.name]) : null, S.xep === 'thieu' ? el('small', { class: 'dt' }, [x.c.lop]) : null]);
      var tr = el('tr', {}, [el('td', {}, [b]), el('td', { class: 'cl' }, [x.c.lop, el('small', {}, [short(x.c.gv)])]), el('td', { class: 'so' }, [t.n ? t.done + '/' + t.n : '–']), el('td', { class: 'so' }, [t.avg == null ? '–' : ten(t.avg)]),
        coV ? el('td', { class: 'so' }, [x.v ? String(x.v) : '–']) : null, el('td', {}, [el('span', { class: 'kq-tt ' + (!t.n ? 'kn' : x.thieu ? 'kr' : 'kg') }, [!t.n ? 'Chưa có bài' : x.thieu ? 'Thiếu ' + x.thieu + ' bài' : 'Đủ bài'])])]);
      return tr;
    }
    function ve() {
      var q = norm(S.q), a = ds.filter(function (x) { return x.k.indexOf(q) >= 0; }), truoc = null, out = [];
      if (S.xep === 'thieu') a.sort(function (x, y) { return y.thieu - x.thieu; });
      a.forEach(function (x) {
        if (S.xep === 'lop' && x.c !== truoc) { truoc = x.c; out.push(el('tr', { class: 'kq-g' }, [el('td', { colspan: cot }, [x.c.lop, el('small', {}, [short(x.c.gv) + ' · ' + x.c.s.length + ' học sinh'])])])); }
        out.push(dong(x));
      });
      body.replaceChildren.apply(body, out);
      note.textContent = !a.length ? 'Không tìm thấy bé nào.' : q ? a.length + ' dòng khớp. Bấm tên bé để xem từng bài.' : Object.keys(dem).length + ' học sinh, ' + data.filter(function (c) { return c.s.length; }).length + ' lớp. Bấm tên bé để xem từng bài.';
    }
    ve();
    box.append(el('div', { class: 'kq-box', id: 'kq-tatca' }, [el('div', { class: 'kq-loc' }, [note, tim, xep]), el('div', { class: 'kq-sc' }, [el('table', { class: 'kq-hs' }, [
      el('thead', {}, [el('tr', {}, [el('th', {}, ['Học sinh']), el('th', { class: 'cl' }, ['Lớp']), el('th', { class: 'so' }, ['Đã làm']), el('th', { class: 'so' }, ['Điểm TB']), coV ? el('th', { class: 'so' }, ['🎥 Video tháng ' + +th.slice(5)]) : null, el('th', {}, ['Tình trạng'])])]), body])])]));
  }
  function legend() { return el('div', { class: 'kq-leg' }, [['kg', 'Từ 8 điểm'], ['ky', '5 đến dưới 8'], ['kr', 'Dưới 5'], ['kn', 'Chưa làm']].map(function (x) { return el('span', {}, [el('i', { class: x[0] }), x[1]]); })); }

  function mount(root, o) {
    if (!document.getElementById('kq-css')) document.head.append(el('style', { id: 'kq-css' }, [CSS]));
    var S = { src: 'bt', week: false, gv: '', lop: null, all: !!o.moHet, q: '', xep: 'lop' }, R = null, X = null, XE = '';
    var body = el('div'), seg = function (k, opts) {
      var w = el('div', { class: 'kq-seg' }, opts.map(function (x) { return el('button', { type: 'button', 'aria-pressed': String(S[k] === x[0]), onclick: function (e) { S[k] = x[0]; [].forEach.call(w.children, function (b) { b.setAttribute('aria-pressed', String(b === e.currentTarget)); }); draw(); } }, [x[1]]); })); return w;
    };
    var gvs = o.classes.map(function (c) { return c.gv; }).filter(function (g, i, a) { return g && a.indexOf(g) === i; });
    var sel = el('select', { 'aria-label': 'Giáo viên', onchange: function () { S.gv = sel.value; draw(); } }, [el('option', { value: '' }, ['Tất cả giáo viên'])].concat(gvs.map(function (g) { return el('option', { value: g }, [short(g)]); })));
    var xo = el('button', { class: 'kq-all', type: 'button', onclick: function () { S.all = !S.all; nutXo(); draw(); } });
    function nutXo() { xo.setAttribute('aria-expanded', String(S.all)); xo.textContent = S.all ? '▴ Thu gọn, xem theo lớp' : '👧 Tất cả học sinh ▾'; }
    nutXo();
    root.textContent = '';
    root.append(el('div', { class: 'kq' }, [el('div', { class: 'kq-top' }, [el('h2', {}, ['📊 Kết quả']), seg('src', [['bt', 'Bài tập'], ['cam', 'Cambridge, IELTS']]), seg('week', [[true, 'Tuần này'], [false, 'Tất cả']]), gvs.length > 1 ? sel : null, xo]), body]));
    function draw() {
      body.textContent = '';
      var msg = function (t) { body.append(el('div', { class: 'kq-box' }, [el('p', { class: 'kq-m' }, [t])])); };
      if (!R) return msg('Đang tải kết quả…');
      if (S.src === 'cam' && !X) return msg(XE);
      var from = S.week ? monday() : 0;
      var data = (S.src === 'bt' ? lessons(R, o.classes, from) : exams(X, R, from)).filter(function (c) { return !S.gv || c.gv === S.gv; });
      if (S.all && data.some(function (c) { return c.s.length; })) return vTatCa(body, data, S);
      if (!data.length || !data.some(function (c) { return c.cols.length || (c.raw && c.raw.v); })) return msg('Chưa có bài nào trong thời gian đang chọn.');
      vLop(body, data, S, draw);
    }
    draw();
    var post = function (t) { return fetch(o.EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: t, gv: o.u, pw: o.p }) }).then(function (r) { return r.json(); }); };
    Promise.all([post('results'), post('alerts').catch(function () { return {}; })]).then(function (r) {
      if (!r[0].ok) throw 0;
      X = r[1].ok && r[1].items; XE = 'Phần Cambridge, IELTS chưa bật trên máy chủ.'; R = r[0].res; draw();
    }).catch(function () { body.textContent = ''; body.append(el('div', { class: 'kq-box' }, [el('p', { class: 'kq-m' }, ['Không tải được kết quả. Đợi vài phút rồi mở lại mục này nhé.'])])); });
  }
  /* Office: nút 📊 Kết quả trên thanh menu đầu trang, chỉ hiện sau khi đăng nhập; bấm Office để về các lớp */
  function nav(wb, o) {
    var menu = document.querySelector('header nav'), home = menu.querySelector('a.on'), box = el('div', { class: 'wr body', hidden: '' }), hero = wb.previousElementSibling;
    var a = el('a', { href: '#ket-qua' }, ['📊 Kết quả']); home.after(a); wb.after(box);
    function show(on) { box.hidden = !on; wb.hidden = on; hero.hidden = on; a.classList.toggle('on', on); home.classList.toggle('on', !on); if (on) mount(box, o); scrollTo(0, 0); }
    a.onclick = function (e) { e.preventDefault(); show(true); };
    home.onclick = function (e) { if (!e.metaKey && !e.ctrlKey) { e.preventDefault(); show(false); } };
  }
  window.PKKq = { mount: mount, nav: nav };
})();
