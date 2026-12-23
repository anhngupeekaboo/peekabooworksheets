/* 📊 Kết quả: xem kết quả bài tập ngay trong Dashboard và Office, không cần mở Google Sheet.
   Số liệu lấy qua Apps Script bằng tài khoản đang đăng nhập (type 'results': bài lesson plan; type 'alerts': bài Cambridge / IELTS đã giao),
   trang không chứa link hay mã của file Sheet.
   PKKq.mount(root, { classes, EP, u, p, view })   view: 'lop' | 'hs' | 'viec' */
(function () {
  var CSS = '.kq{padding-top:18px}.kq-top{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin-bottom:14px}.kq-top h2{font-size:30px;margin-right:auto}' +
    '.kq-seg{display:inline-flex;background:#fff;border:2px solid #33479C;border-radius:999px;padding:3px}.kq-seg button{all:unset;cursor:pointer;font-weight:800;font-size:15px;padding:6px 14px;border-radius:999px;color:#33479C;white-space:nowrap}.kq-seg button[aria-pressed=true]{background:#33479C;color:#fff}' +
    '.kq-seg button:focus-visible,.kq-l button:focus-visible,.kq-hs tr:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.kq select,.kq input{font:800 15px Nunito,sans-serif;color:#33479C;background:#fff;border:2px solid #33479C;border-radius:999px;padding:7px 14px;min-height:42px}.kq input::placeholder{color:#6B6F88;font-weight:700}' +
    '.kq-box{background:#fff;border:2px solid #F2E3A6;border-radius:22px;padding:16px 18px}.kq-m{color:#5B5F80;font-weight:700;font-size:15px;margin:0}' +
    '.kq-lop{display:grid;grid-template-columns:270px 1fr;gap:16px;align-items:start}.kq-l{display:flex;flex-direction:column;gap:6px;max-height:680px;overflow:auto;padding:12px}' +
    '.kq-l button{all:unset;cursor:pointer;box-sizing:border-box;width:100%;border-radius:14px;padding:9px 12px;display:grid;grid-template-columns:1fr auto;gap:0 8px;color:#22264A}.kq-l button:hover{background:#FFF9DE}.kq-l button[aria-pressed=true]{background:#FFD204}' +
    '.kq-l b{font-size:16px}.kq-l small{color:#5B5F80;font-weight:700;font-size:13px}.kq-l button[aria-pressed=true] small{color:#22264A}.kq-l span{font-weight:800;font-size:15px;text-align:right}' +
    '.kq-sc{overflow-x:auto}.kq table{border-collapse:separate;border-spacing:4px;width:100%}.kq th{font-weight:800;color:#33479C;font-size:14px;padding:6px 8px;text-align:center;vertical-align:bottom;max-width:150px}.kq th:first-child,.kq td:first-child{text-align:left}' +
    '.kq td{padding:7px 8px;text-align:center;font-weight:700;font-size:15px}.kq td small,.kq-c small{display:block;color:#5B5F80;font-size:13px;font-weight:700}.kq-v{border-radius:10px;font-weight:800;font-size:16px;white-space:nowrap}' +
    '.kq .kg{background:#CDEBD9;color:#12512F}.kq .ky{background:#FFE88A;color:#4A3A00}.kq .kr{background:#FBD0CC;color:#8A1B12}.kq .kn{background:#fff;color:#6B6F88;box-shadow:inset 0 0 0 2px #D5D7E2}' +
    '.kq-leg{display:flex;flex-wrap:wrap;gap:4px 16px;margin:12px 0 0;color:#5B5F80;font-weight:700;font-size:14px}.kq-leg i{display:inline-block;width:16px;height:16px;border-radius:5px;margin-right:6px;vertical-align:-3px}' +
    '.kq-hs table{border-spacing:0}.kq-hs th{text-align:left;border-bottom:2px solid #F2E3A6}.kq-hs td{text-align:left;border-bottom:1px solid #F4ECD0;padding:10px 8px}.kq-hs tr.p{cursor:pointer}.kq-hs tr.p:hover td{background:#FFFBEA}' +
    '.kq-bar{display:flex;align-items:center;gap:8px;white-space:nowrap}.kq-bar i{display:block;width:90px;height:9px;border-radius:9px;background:#ECEDF4;overflow:hidden}.kq-bar i b{display:block;height:100%;background:#33479C;border-radius:9px}' +
    '.kq-tag{display:inline-block;border-radius:999px;padding:3px 11px;font-weight:800;font-size:14px;white-space:nowrap}.kq-det{display:flex;flex-wrap:wrap;gap:8px}.kq-det span{border-radius:10px;padding:5px 10px;font-weight:800;font-size:14px}' +
    '.kq-3{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;align-items:start}.kq-3 h3{font-size:22px;display:flex;justify-content:space-between;gap:8px}.kq-3 .kq-m{margin:2px 0 12px}' +
    '.kq-c{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:10px 0;border-top:1px solid #F4ECD0;font-weight:800}.kq-c .kq-tag{flex:none}.kq-more{margin:10px auto 0}.kq-copy{margin:0 0 10px;width:100%}' +
    '@media(max-width:860px){.kq-lop,.kq-3{grid-template-columns:1fr}.kq-l{flex-direction:row;max-height:none}.kq-l button{width:170px;flex:none}.kq-top h2{flex-basis:100%}.kq-hs .o{display:none}.kq-lop table{width:auto}}';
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
      return { lop: c.lop, gv: c.gv, cols: d, s: o.s.map(function (x, i) { return { name: x[0], nick: x[1], v: d.map(function (y) { var m = y.m[i]; return m ? { b: m[1], f: m[0] } : null; }) }; }) };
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

  /* ---- Mẫu 1: theo lớp ---- */
  function vLop(box, data, S, redraw) {
    if (!data.some(function (c) { return c.lop === S.lop; })) S.lop = data[0].lop;
    var c = data.filter(function (x) { return x.lop === S.lop; })[0];
    var list = el('div', { class: 'kq-box kq-l' }, data.map(function (x) {
      var n = 0, d = 0; x.s.forEach(function (s) { var t = stat(s); n += t.n; d += t.done; });
      return el('button', { type: 'button', 'aria-pressed': String(x === c), onclick: function () { S.lop = x.lop; redraw(); } }, [el('b', {}, [x.lop]), el('span', {}, [n ? Math.round(100 * d / n) + '%' : '–']), el('small', {}, [short(x.gv)]), el('small', {}, [n ? 'đã làm' : ''])]);
    }));
    var tbl = !c.cols.length ? el('p', { class: 'kq-m' }, ['Lớp này chưa có bài nộp trong thời gian đang chọn.']) : el('div', { class: 'kq-sc' }, [el('table', {}, [
      el('thead', {}, [el('tr', {}, [el('th', {}, ['Học sinh'])].concat(c.cols.map(function (d) { return el('th', {}, [d.t]); }), [el('th', {}, ['Đã làm']), el('th', {}, ['Điểm TB'])]))]),
      el('tbody', {}, c.s.map(function (s) {
        var t = stat(s);
        return el('tr', {}, [el('td', {}, [s.nick || s.name, s.nick && s.nick !== s.name ? el('small', {}, [s.name]) : null])].concat(c.cols.map(function (d, i) {
          var v = s.v[i]; if (v === undefined) return el('td', {}, ['']);
          return el('td', { class: 'kq-v ' + mau(v && v.b) }, [v ? (v.f < v.b ? ten(v.f) + ' → ' : '') + ten(v.b) : 'chưa']);
        }), [el('td', {}, [t.done + '/' + t.n]), el('td', {}, [t.avg == null ? '–' : ten(t.avg)])]));
      }))])]);
    box.append(el('div', { class: 'kq-lop' }, [list, el('div', { class: 'kq-box' }, [el('h3', { style: 'font-size:24px' }, [c.lop]), el('p', { class: 'kq-m', style: 'margin-bottom:8px' }, [short(c.gv) + ' · ' + c.s.length + ' học sinh · 7 → 9: lần đầu 7, làm lại được 9']), tbl, legend()])]));
  }
  function legend() { return el('div', { class: 'kq-leg' }, [['kg', 'Từ 8 điểm'], ['ky', '5 đến dưới 8'], ['kr', 'Dưới 5'], ['kn', 'Chưa làm']].map(function (x) { return el('span', {}, [el('i', { class: x[0] }), x[1]]); })); }

  /* ---- Mẫu 2: danh sách học sinh ---- */
  function people(data) {
    var o = []; data.forEach(function (c) { c.s.forEach(function (s) { var t = stat(s); if (t.n) o.push({ s: s, c: c, t: t }); }); }); return o;
  }
  function find(list, q) { q = norm(q); return q ? list.filter(function (x) { return norm(x.s.name + ' ' + x.s.nick + ' ' + x.c.lop).indexOf(q) >= 0; }) : list; }
  function tag(t) { return t.done < t.n ? el('span', { class: 'kq-tag kr' }, ['Thiếu ' + (t.n - t.done) + ' bài']) : t.avg < 50 ? el('span', { class: 'kq-tag ky' }, ['Cần kèm thêm']) : el('span', { class: 'kq-tag kg' }, ['Đủ bài']); }
  function more(S, k, n, redraw) { return n > S[k] ? el('button', { class: 'pill kq-more', type: 'button', onclick: function () { S[k] += 30; redraw(); } }, ['Xem thêm ' + Math.min(30, n - S[k]) + ' học sinh']) : null; }
  function vHs(box, data, S, redraw) {
    var l = find(people(data), S.q).sort(function (a, b) { return (b.t.n - b.t.done) - (a.t.n - a.t.done) || a.t.avg - b.t.avg; });
    var body = el('tbody');
    l.slice(0, S.max).forEach(function (x) {
      var id = x.c.lop + '|' + x.s.name + '|' + x.s.nick, on = S.open === id, flip = function () { S.open = on ? null : id; redraw(); };
      body.append(el('tr', { class: 'p', tabindex: 0, 'aria-expanded': String(on), onclick: flip, onkeydown: function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } } }, [
        el('td', {}, [x.s.nick || x.s.name, x.s.nick !== x.s.name ? el('small', {}, [x.s.name]) : null]), el('td', {}, [x.c.lop, el('small', {}, [short(x.c.gv)])]),
        el('td', { class: 'o' }, [el('div', { class: 'kq-bar' }, [el('i', {}, [el('b', { style: 'width:' + Math.round(100 * x.t.done / x.t.n) + '%' })]), x.t.done + '/' + x.t.n])]),
        el('td', {}, [x.t.avg == null ? '–' : ten(x.t.avg)]), el('td', {}, [tag(x.t)])]));
      if (on) body.append(el('tr', {}, [el('td', { colspan: 5 }, [el('div', { class: 'kq-det' }, x.c.cols.map(function (d, i) { var v = x.s.v[i]; return v === undefined ? null : el('span', { class: mau(v && v.b) }, [d.t + ': ' + (v ? ten(v.b) : 'chưa làm')]); }))])]));
    });
    box.append(el('div', { class: 'kq-box kq-hs' }, [el('p', { class: 'kq-m' }, [l.length + ' học sinh, bé thiếu nhiều bài ở trên. Bấm vào một bé để xem từng bài.']),
      el('table', {}, [el('thead', {}, [el('tr', {}, [el('th', {}, ['Học sinh']), el('th', {}, ['Lớp']), el('th', { class: 'o' }, ['Bài đã làm']), el('th', {}, ['Điểm TB']), el('th', {}, ['Tình trạng'])])]), body]), more(S, 'max', l.length, redraw)]));
  }

  /* ---- Mẫu 3: việc cần làm ---- */
  function vViec(box, data, S, redraw) {
    var l = find(people(data), S.q);
    var A = l.filter(function (x) { return x.t.done < x.t.n; }).sort(function (a, b) { return (b.t.n - b.t.done) - (a.t.n - a.t.done); });
    var B = l.filter(function (x) { return x.t.avg != null && x.t.avg < 50; }).sort(function (a, b) { return a.t.avg - b.t.avg; });
    var D = l.filter(function (x) { return x.t.done === x.t.n && x.t.avg >= 80; }).sort(function (a, b) { return b.t.avg - a.t.avg; });
    function col(title, note, L, key, right, extra) {
      return el('section', { class: 'kq-box' }, [el('h3', {}, [title, el('span', {}, [L.length])]), el('p', { class: 'kq-m' }, [note]), L.length ? extra : null].concat(L.slice(0, S[key]).map(function (x) {
        return el('div', { class: 'kq-c' }, [el('div', {}, [x.s.nick || x.s.name, el('small', {}, [x.c.lop + ' · ' + short(x.c.gv)])]), right(x)]);
      }), [more(S, key, L.length, redraw)]));
    }
    var copy = el('button', { class: 'pill solid kq-copy', type: 'button' }, ['Copy danh sách nhắc bài']);
    copy.onclick = function () {
      var by = {}; A.forEach(function (x) { (by[x.c.lop] = by[x.c.lop] || []).push((x.s.nick || x.s.name) + ' (thiếu ' + x.c.cols.filter(function (d, i) { return x.s.v[i] === null; }).map(function (d) { return d.t; }).join(', ') + ')'); });
      navigator.clipboard.writeText(Object.keys(by).map(function (k) { return k + ': ' + by[k].join('; '); }).join('\n')).then(function () { copy.textContent = 'Đã copy'; }, function () { copy.textContent = 'Không copy được'; });
    };
    var diem = function (x) { return el('span', { class: 'kq-tag ' + mau(x.t.avg) }, [ten(x.t.avg) + ' điểm']); };
    box.append(el('div', { class: 'kq-3' }, [
      col('Chưa làm đủ', 'Cần nhắc phụ huynh', A, 'a', function (x) { return el('span', { class: 'kq-tag kr' }, ['Thiếu ' + (x.t.n - x.t.done) + '/' + x.t.n]); }, copy),
      col('Cần kèm thêm', 'Điểm trung bình dưới 5', B, 'b', diem), col('Làm tốt', 'Đủ bài và từ 8 điểm', D, 'd', diem)]));
  }

  var VIEW = { lop: vLop, hs: vHs, viec: vViec };
  function mount(root, o) {
    o = Object.assign({ view: 'hs' }, o);
    if (!document.getElementById('kq-css')) document.head.append(el('style', { id: 'kq-css' }, [CSS]));
    var S = { src: 'bt', week: false, gv: '', q: '', lop: null, open: null, max: 30, a: 8, b: 8, d: 8 }, R = null, X = null, XE = '';
    var body = el('div'), seg = function (k, opts) {
      var w = el('div', { class: 'kq-seg' }, opts.map(function (x) { return el('button', { type: 'button', 'aria-pressed': String(S[k] === x[0]), onclick: function (e) { S[k] = x[0]; [].forEach.call(w.children, function (b) { b.setAttribute('aria-pressed', String(b === e.currentTarget)); }); draw(); } }, [x[1]]); })); return w;
    };
    var gvs = o.classes.map(function (c) { return c.gv; }).filter(function (g, i, a) { return g && a.indexOf(g) === i; });
    var sel = el('select', { 'aria-label': 'Giáo viên', onchange: function () { S.gv = sel.value; draw(); } }, [el('option', { value: '' }, ['Tất cả giáo viên'])].concat(gvs.map(function (g) { return el('option', { value: g }, [short(g)]); })));
    var q = o.view === 'lop' ? null : el('input', { type: 'search', placeholder: 'Tìm tên hoặc lớp', 'aria-label': 'Tìm tên hoặc lớp', oninput: function () { S.q = q.value; draw(); } });
    root.textContent = '';
    root.append(el('div', { class: 'kq' }, [el('div', { class: 'kq-top' }, [el('h2', {}, ['📊 Kết quả']), seg('src', [['bt', 'Bài tập'], ['cam', 'Cambridge, IELTS']]), seg('week', [[true, 'Tuần này'], [false, 'Tất cả']]), sel, q]), body]));
    function draw() {
      body.textContent = '';
      var msg = function (t) { body.append(el('div', { class: 'kq-box' }, [el('p', { class: 'kq-m' }, [t])])); };
      if (!R) return msg('Đang tải kết quả…');
      if (S.src === 'cam' && !X) return msg(XE);
      var from = S.week ? monday() : 0;
      var data = (S.src === 'bt' ? lessons(R, o.classes, from) : exams(X, R, from)).filter(function (c) { return !S.gv || c.gv === S.gv; });
      if (!data.length || !people(data).length) return msg('Chưa có bài nào trong thời gian đang chọn.');
      VIEW[o.view](body, data, S, draw);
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
