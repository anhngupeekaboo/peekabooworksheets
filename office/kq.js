/* 📊 Kết quả: xem kết quả bài tập ngay trong Dashboard và Office, không cần mở Google Sheet.
   Số liệu lấy qua Apps Script bằng tài khoản đang đăng nhập (type 'results': bài lesson plan; type 'alerts': bài Cambridge / IELTS đã giao),
   trang không chứa link hay mã của file Sheet.
   PKKq.mount(root, { classes, EP, u, p }): mục trong Dashboard · PKKq.nav(…): nút trên thanh menu Office
   Teacher: tab 📊 Kết quả (giaovien/index.html). Mở sẵn bảng tất cả học sinh; nút 📋 Bảng điểm từng lớp để xem theo lớp */
(function () {
  var CSS = '.kq{padding-top:18px}.kq-top{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin-bottom:14px}.kq-top h2{font-size:30px;margin-right:auto}' +
    '.kq-seg{display:inline-flex;background:#fff;border:2px solid #33479C;border-radius:999px;padding:3px}.kq-seg button{all:unset;cursor:pointer;font-weight:800;font-size:15px;padding:6px 14px;border-radius:999px;color:#33479C;white-space:nowrap}.kq-seg button[aria-pressed=true]{background:#33479C;color:#fff}' +
    '.kq-seg button:focus-visible,.kq-l button:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.kq select{font:800 15px Nunito,sans-serif;color:#33479C;background:#fff;border:2px solid #33479C;border-radius:999px;padding:7px 14px;min-height:42px}' +
    '.kq-box{background:#fff;border:2px solid #F2E3A6;border-radius:22px;padding:16px 18px}.kq-m{color:#5B5F80;font-weight:700;font-size:15px;margin:0}' +
    '.kq-lop{display:grid;grid-template-columns:270px 1fr;gap:16px;align-items:start}.kq-l{display:flex;flex-direction:column;gap:6px;max-height:680px;overflow:auto;padding:12px}' +
    '.kq-l button{all:unset;cursor:pointer;box-sizing:border-box;width:100%;border-radius:14px;padding:9px 12px;display:grid;grid-template-columns:1fr auto;gap:0 8px;color:#22264A}.kq-l button:hover{background:#FFF9DE}.kq-l button[aria-pressed=true]{background:#FFD204}' +
    '.kq-l b{font-size:16px}.kq-l small{color:#5B5F80;font-weight:700;font-size:13px}.kq-l button[aria-pressed=true] small{color:#22264A}.kq-l span{font-weight:800;font-size:15px;text-align:right}' +
    '.kq .kq-xb{cursor:pointer}.kq button.kq-xb{border:0;font-family:Nunito,sans-serif;min-height:40px}.kq .kq-xb:hover{box-shadow:inset 0 0 0 2px #33479C}.kq .kq-xb:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.kq-vb{margin:0 0 10px}.kq-sc{overflow-x:auto}.kq table{border-collapse:separate;border-spacing:4px;width:100%}.kq th{font-weight:800;color:#33479C;font-size:14px;padding:6px 8px;text-align:center;vertical-align:bottom;max-width:150px}.kq th:first-child,.kq td:first-child{text-align:left;position:sticky;left:0;background:#fff}' +
    '.kq td{padding:7px 8px;text-align:center;font-weight:700;font-size:15px}.kq td small{display:block;color:#5B5F80;font-size:13px;font-weight:700}.kq-v{border-radius:10px;font-weight:800;font-size:16px;white-space:nowrap}' +
    '.kq .kg{background:#CDEBD9;color:#12512F}.kq .ky{background:#FFE88A;color:#4A3A00}.kq .kr{background:#FBD0CC;color:#8A1B12}.kq .kn{background:#fff;color:#6B6F88;box-shadow:inset 0 0 0 2px #D5D7E2}' +
    '.kq-leg{display:flex;flex-wrap:wrap;gap:4px 16px;margin:12px 0 0;color:#5B5F80;font-weight:700;font-size:14px}.kq-leg i{display:inline-block;width:16px;height:16px;border-radius:5px;margin-right:6px;vertical-align:-3px}' +
    '.kq-all{font:800 15px Nunito,sans-serif;color:#22264A;background:#FFD204;border:2px solid #FFD204;border-radius:999px;padding:7px 16px;min-height:42px;cursor:pointer;white-space:nowrap}.kq-all[aria-expanded=true]{background:#fff;border-color:#33479C;color:#33479C}.kq-all:focus-visible,.kq-tim:focus-visible,.kq .kq-be:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.kq-loc{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin-bottom:8px}.kq-loc .kq-m{margin-right:auto}.kq-tim{font:700 15px Nunito,sans-serif;color:#22264A;background:#fff;border:2px solid #33479C;border-radius:999px;padding:7px 16px;min-height:42px;box-sizing:border-box;width:210px}' +
    '.kq table.kq-hs{border-collapse:collapse;border-spacing:0}.kq .kq-hs th,.kq .kq-hs td{text-align:left;padding:9px 10px;border-bottom:1px solid #F2E3A6}.kq .kq-hs .so{text-align:center}.kq .kq-hs .kq-g td{background:#FFF6CC;color:#33479C;font-weight:800;font-size:16px;padding:8px 10px}.kq-hs .kq-g small{display:inline;margin-left:8px}' +
    '.kq .kq-be{all:unset;cursor:pointer;box-sizing:border-box;display:block;width:100%;min-height:40px}.kq-be:hover b{text-decoration:underline}.kq-be b{font-size:16px}.kq-tt{display:inline-block;border-radius:999px;padding:4px 12px;font-weight:800;font-size:14px;white-space:nowrap}.kq-ct{display:flex;flex-wrap:wrap;gap:8px}.kq-ct .kq-v{font-size:14px;padding:5px 12px}' +
    '.kq-vd{background:#FFD204;border-radius:22px;padding:14px 20px;display:grid;grid-template-columns:86px 1fr auto;gap:8px 18px;align-items:center;margin-bottom:14px}.kq-vd img{width:86px;height:auto}.kq-vd h3,.kq-nam h3{font-size:25px}.kq-vd ol{list-style:none;margin:6px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px}.kq-vd li{background:#fff;border-radius:14px;padding:6px 14px 6px 8px;display:flex;gap:9px;align-items:center;line-height:1.25;font-size:16px;font-weight:700}.kq-vd li small{display:block;font-size:14px;color:#5B5F80}.kq-vd p{margin:4px 0 0;font-weight:700}' +
    '.kq-so{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font:800 18px "Baloo 2",Nunito,sans-serif;background:#F3CDA6;color:#22264A}.kq-so.n1{background:#F7921D}.kq-so.n2{background:#C9D3EE}.kq .kq-vd button{background:#fff;border-color:#fff;color:#22264A}.kq-nam{margin-bottom:14px}.kq-12{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin:12px 0 10px}.kq-12>div{border:2px solid #F2E3A6;border-radius:18px;padding:12px 14px}.kq-12>.o{background:#FFFDF3;border-style:dashed}.kq-12 h4{font:800 20px/1.15 "Baloo 2",Nunito,sans-serif;color:#33479C;margin:0}.kq-12 ul{margin:6px 0 0;padding:0;list-style:none;display:grid;gap:8px}.kq-12 li{line-height:1.3;font-weight:700;font-size:16px}.kq-12 li small{display:block;color:#5B5F80;font-size:14px}.kq-12 .m b{color:#A33A00}' +
    '.kq-f{position:relative;flex:1 1 220px;min-width:0}.kq .kq-f input{width:100%;min-height:48px;padding:8px 46px 8px 18px;font-size:16px}.kq-f input::-webkit-search-cancel-button{display:none}.kq-x{all:unset;cursor:pointer;position:absolute;right:4px;top:4px;width:40px;height:40px;text-align:center;font:800 20px/40px Nunito,sans-serif;color:#5B5F80}.kq-x[hidden]{display:none}.kq-g1{position:absolute;z-index:4;left:0;right:0;top:54px;background:#fff;border:2px solid #33479C;border-radius:18px;padding:6px;max-height:300px;overflow:auto;box-shadow:0 10px 24px #22264a33}.kq-g1[hidden]{display:none}.kq-g1 button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;justify-content:space-between;gap:8px;width:100%;border-radius:12px;padding:10px 12px;font-weight:800;font-size:16px;color:#22264A}.kq-g1 button:hover{background:#FFF1C2}.kq-g1 small{color:#5B5F80;font-weight:700}.kq-x:focus-visible,.kq-g1 button:focus-visible,.kq-ch button:focus-visible{outline:3px solid #F7921D;outline-offset:-2px}' +
    '.kq-ch{display:flex;flex-wrap:wrap;gap:8px;margin-right:auto}.kq-ch button{font:800 15px Nunito,sans-serif;color:#22264A;border:2px solid #C5CCEA;background:#fff;border-radius:999px;padding:7px 14px;min-height:44px;cursor:pointer}.kq-ch button[aria-pressed=true]{background:#33479C;border-color:#33479C;color:#fff}' +
    '.kq .kq-hs th{white-space:nowrap}.kq-c{position:relative;display:inline-flex;align-items:center;gap:5px;min-height:40px;border-radius:10px;padding:2px 8px;margin:0 -8px}.kq-c::after{content:"";border:5px solid transparent;border-top-color:currentColor;margin-top:5px}.kq-c:hover{background:#FFF1C2}.kq-c.on{background:#33479C;color:#fff}.kq .kq-c select{position:absolute;inset:0;width:100%;height:100%;min-height:0;padding:0;border:0;opacity:0;cursor:pointer;font-size:16px}.kq-c:focus-within{outline:3px solid #F7921D;outline-offset:1px}.kq-bo{all:unset;cursor:pointer;color:#33479C;font-weight:800;text-decoration:underline;padding:8px 6px}.kq-bo[hidden]{display:none}.kq-bo:focus-visible{outline:3px solid #F7921D}' +
    '@media(max-width:860px){.kq-c{padding:2px 4px;margin:0 -4px;gap:2px}.kq-c::after{border-width:4px}}@media(max-width:560px){.kq #kq-tatca{padding:14px 10px}.kq .kq-hs th{white-space:normal;line-height:1.2}.kq .kq-hs th,.kq .kq-hs td{padding:9px 3px}.kq-c{padding:2px 3px;margin:0 -3px}.kq-hs .so .kq-c{max-width:62px}.kq-hs .kq-tt{font-size:13px;padding:4px 8px}}@media(max-width:760px){.kq-vd{grid-template-columns:60px 1fr;padding:14px}.kq-vd img{width:60px}.kq-vd>div{display:contents}.kq-vd ol,.kq-vd p,.kq-vd button{grid-column:1/-1}.kq-vd ol{flex-direction:column}.kq-12{grid-template-columns:1fr 1fr;gap:8px}.kq-12>div{padding:9px 10px}}' +
    '.kq th small.kq-wk{display:block;width:max-content;margin:0 auto 3px;background:#33479C;color:#fff;border-radius:99px;padding:2px 10px;font-size:12.5px;font-weight:800;white-space:nowrap}.kq-hs small.dt{display:none}@media(max-width:860px){.kq-hs .cl,.kq-hs .ch{display:none}.kq .kq-hs small.dt{display:block;color:#33479C}.kq .kq-hs th,.kq .kq-hs td{padding:9px 5px;font-size:14px}.kq-lop{grid-template-columns:1fr}.kq-l{flex-direction:row;max-height:none}.kq-l button{width:170px;flex:none}.kq-top h2{flex-basis:100%}.kq-lop table{width:auto}}';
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
      el('thead', {}, [el('tr', {}, [el('th', {}, ['Học sinh'])].concat(c.cols.map(function (d) { var w = d.k && window.PKC && PKC.week ? PKC.week(d) : ''; return el('th', {}, [w ? el('small', { class: 'kq-wk' }, [w]) : null, d.t]); }), [el('th', {}, ['Đã làm']), el('th', {}, ['Điểm TB'])]))]),
      el('tbody', {}, c.s.map(function (s) {
        var t = stat(s);
        return el('tr', {}, [el('td', {}, [el('button', { class: 'kq-be', type: 'button', onclick: xem(c, s) }, [el('b', {}, [s.nick || s.name]), s.nick && s.nick !== s.name ? el('small', {}, [s.name]) : null])])].concat(c.cols.map(function (d, i) {
          var v = s.v[i]; if (v === undefined) return el('td', {}, ['']);
          return el('td', { class: 'kq-v ' + mau(v && v.b) + (v ? ' kq-xb' : ''), onclick: v ? xem(c, s, d) : null, title: v ? 'Bấm để xem bài của bé' : null }, [v ? (la(v) ? '⚠ ' : '') + (v.f < v.b ? ten(v.f) + ' → ' : '') + ten(v.b) : 'chưa']);
        }), [el('td', {}, [t.done + '/' + t.n]), el('td', {}, [t.avg == null ? '–' : ten(t.avg)])]));
      }))])]);
    box.append(el('div', { class: 'kq-lop' }, [list, el('div', { class: 'kq-box' }, [el('h3', { style: 'font-size:24px' }, [c.lop]), el('p', { class: 'kq-m', style: 'margin-bottom:8px' }, [short(c.gv) + ' · ' + c.s.length + ' học sinh · 7 → 9: lần đầu 7, làm lại được 9']), tbl, legend()])]));
    var tb0 = tbl.querySelector('table'), vb = el('div', { class: 'kq-vb' });
    if (tb0 && c.raw && window.PKVideo) { tbl.before(vb); PKVideo.mount(c.lop, c.raw, tb0, vb, tbl); }   /* 🎥 video Facebook + Zalo */
  }
  /* 🏆 bé làm nhiều bài nhất tháng, giống nbTop_ trong Apps Script: số bài, điểm TB, số video; bé học 2 lớp thì cộng cả hai.
     res[lớp].th[tháng][bé] = [số bài, điểm TB %]; máy chủ bản cũ chưa có th thì không hiện phần vinh danh */
  function topThang(ds, thang) {
    var by = {};
    ds.forEach(function (c) {
      var o = c.raw, m = (o.th || {})[thang] || {};
      Object.keys(m).forEach(function (i) {
        var s = o.s[i], k = norm(s[0]) + '|' + norm(s[1]), x = by[k] || (by[k] = { ten: s[0], nick: s[1], lop: c.lop, n: 0, d: 0, v: 0, max: 0 }), v = 0;
        (o.v || []).forEach(function (y) { if (y[0] === +i && y[1].slice(0, 7) === thang) v += y[4]; });
        x.n += m[i][0]; x.d += m[i][0] * m[i][1]; x.v = Math.max(x.v, v); if (m[i][0] > x.max) { x.max = m[i][0]; x.lop = c.lop; }
      });
    });
    return Object.keys(by).map(function (k) { var x = by[k]; x.tb = Math.round(10 * x.d / x.n) / 10; return x; }).sort(function (x, y) { return y.n - x.n || y.tb - x.tb || y.v - x.v; });
  }
  function thangKe(lui) { var d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - lui); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2); }
  /* danh sách vinh danh cả năm (Apps Script type 'vdnam'), 12 ô tháng */
  function veNam(box, j) {
    box.replaceChildren(el('h3', {}, ['Học sinh vinh danh ' + j.nam]), el('div', { class: 'kq-12' }, Array.apply(null, Array(12)).map(function (_, i) {
      var a = j.ds.filter(function (x) { return x.th === i + 1; }).sort(function (x, y) { return !!x.nd - !!y.nd; });
      return el('div', { class: a.length ? null : 'o' }, [el('h4', {}, ['Tháng ' + (i + 1)]), a.length ? el('ul', {}, a.map(function (x) {
        return el('li', { class: x.nd ? null : 'm' }, [el('b', {}, [x.nick || x.ten]), ' · ' + x.lop, el('small', {}, [x.nd || 'Làm nhiều bài nhất tháng: ' + x.n + ' bài, điểm TB ' + ten(x.tb * 10)])]);
      })) : el('p', { class: 'kq-m' }, ['Chưa có'])]);
    })), el('p', { class: 'kq-m' }, ['Bé làm nhiều bài nhất tự vào danh sách khi hết tháng. Các giải khác lấy từ mục 🏆 Vinh danh trong thẻ của bé.']));
  }
  var LOC = [['all', 'Tất cả', function () { return true; }], ['chua', 'Chưa làm bài nào', function (x) { return x.t.n && !x.t.done; }], ['thieu', 'Còn thiếu bài', function (x) { return x.t.done && x.thieu; }], ['du', 'Đã làm đủ', function (x) { return x.t.n && !x.thieu; }], ['cho', 'Chưa có bài', function (x) { return !x.t.n; }]];
  /* lọc ở đầu cột (Tình trạng dùng LOC ở trên, Lớp dùng ô Tìm lớp): S.f[cột] = mã đang chọn */
  var COT = {
    lam: [['0', 'Chưa làm bài nào', function (x) { return x.t.n && !x.t.done; }], ['1', 'Làm dưới một nửa', function (x) { return x.t.done && x.t.done * 2 < x.t.n; }], ['2', 'Làm từ một nửa, chưa đủ', function (x) { return x.thieu && x.t.done * 2 >= x.t.n; }], ['3', 'Làm đủ', function (x) { return x.t.n && !x.thieu; }]],
    diem: [['g', 'Từ 8 điểm', function (x) { return x.t.avg >= 80; }], ['y', '5 đến dưới 8', function (x) { return x.t.avg != null && x.t.avg >= 50 && x.t.avg < 80; }], ['r', 'Dưới 5', function (x) { return x.t.avg != null && x.t.avg < 50; }], ['n', 'Chưa có điểm', function (x) { return x.t.avg == null; }]],
    video: [['1', 'Có video', function (x) { return x.v > 0; }], ['0', 'Chưa có video', function (x) { return !x.v; }]]
  };
  var XEPS = [['nhieu', 'Làm nhiều ở trên'], ['thieu', 'Chưa làm ở trên'], ['lop', 'Xếp theo lớp'], ['ten', 'Tên A đến Z'], ['cao', 'Điểm cao ở trên'], ['thap', 'Điểm thấp ở trên'], ['vid', 'Nhiều video ở trên'], ['kvid', 'Ít video ở trên']];
  /* 👧 bảng tất cả học sinh: vinh danh tháng, tìm lớp, tìm học sinh, lọc; mỗi bé một dòng, bấm tên bé hiện điểm từng bài */
  function vTatCa(box, data, S, nam) {
    var th = thangKe(0), ds = [], coV = false, mo = [];
    data.forEach(function (c) {
      c.s.forEach(function (s, i) {
        var t = stat(s), v = null;
        if (c.raw && c.raw.v) { coV = true; v = 0; c.raw.v.forEach(function (x) { if (x[0] === i && x[1].slice(0, 7) === th) v += x[4]; }); }
        ds.push({ c: c, s: s, t: t, v: v, thieu: t.n - t.done, k: norm([s.nick, s.name].join(' ')) });
      });
    });
    var body = el('tbody'), cot = coV ? 6 : 5, note = el('p', { class: 'kq-m', role: 'status', style: 'margin:4px 0 8px' }), chips = el('div', { class: 'kq-ch', role: 'group', 'aria-label': 'Lọc học sinh' });
    /* gõ trúng tên một lớp thì chỉ lớp đó, chưa đủ thì mọi lớp có chữ đang gõ */
    function lopKhop() { var q = norm(S.ql), d = data.filter(function (c) { return norm(c.lop) === q; }); return d.length ? d : data.filter(function (c) { return norm(c.lop + ' ' + short(c.gv)).indexOf(q) >= 0; }); }
    function oTim(k, ph, goiY) {
      var i = el('input', { class: 'kq-tim', type: 'search', autocomplete: 'off', placeholder: ph, 'aria-label': ph, value: S[k] }), x = el('button', { class: 'kq-x', type: 'button', 'aria-label': 'Xoá ô ' + ph.toLowerCase() }, ['×']), g = goiY && el('div', { class: 'kq-g1', hidden: '' }), w = el('div', { class: 'kq-f' }, [i, x, g]);
      function dat(v) { S[k] = v; if (i.value !== v) i.value = v; x.hidden = !v; ve(); }
      function mo() {
        if (!g) return;
        var q = norm(i.value), dung = data.some(function (c) { return norm(c.lop) === q; }), L = data.filter(function (c) { return dung || norm(c.lop + ' ' + short(c.gv)).indexOf(q) >= 0; });
        g.replaceChildren.apply(g, (q && !dung ? [] : [['', 'Tất cả lớp', data.length + ' lớp']]).concat(L.map(function (c) { return [c.lop, c.lop, short(c.gv)]; })).map(function (y) { return el('button', { type: 'button', onclick: function () { dat(y[0]); i.focus(); g.hidden = true; } }, [y[1], el('small', {}, [y[2]])]); }));
        g.hidden = !g.firstChild;
      }
      x.hidden = !S[k]; x.onclick = function () { dat(''); i.focus(); mo(); };
      i.oninput = function () { dat(i.value); mo(); }; i.onfocus = i.onclick = mo;
      w.onkeydown = function (e) { if (!g) return; if (e.key === 'Escape') { g.hidden = true; } else if (e.key === 'Enter' && e.target === i && i.value && !g.hidden) { e.preventDefault(); var b = [].filter.call(g.children, function (y) { return y.firstChild.data !== 'Tất cả lớp'; })[0]; if (b) b.click(); } };
      w.addEventListener('focusout', function (e) { if (g && e.relatedTarget && !w.contains(e.relatedTarget)) g.hidden = true; });
      if (g) document.addEventListener('pointerdown', function dong(e) { if (!w.isConnected) return document.removeEventListener('pointerdown', dong); if (!w.contains(e.target)) g.hidden = true; });
      w.dat = dat; return w;
    }
    var xep = el('select', { 'aria-label': 'Sắp xếp', onchange: function () { S.xep = xep.value; ve(); } }, XEPS.filter(function (x) { return coV || !/vid/.test(x[0]); }).map(function (x) { return el('option', { value: x[0], selected: S.xep === x[0] ? '' : null }, [x[1]]); }));
    /* 🏆 dải vinh danh: tháng này, đầu tháng chưa ai có bài thì giữ tháng trước */
    var coTh = data.some(function (c) { return c.raw && c.raw.th; }), vd = el('div'), hop = el('div', { class: 'kq-box kq-nam', hidden: '' });
    var nut = el('button', { class: 'kq-all', type: 'button', onclick: function () { S.nam = !S.nam; veNut(); } });
    function veNut() {
      nut.textContent = S.nam ? 'Đóng danh sách' : 'Danh sách ' + Math.max(2027, new Date().getFullYear()); nut.setAttribute('aria-expanded', String(!!S.nam)); hop.hidden = !S.nam; if (!S.nam) return;
      hop.replaceChildren(el('p', { class: 'kq-m' }, ['Đang tải danh sách…']));
      nam().then(function (j) { veNam(hop, j); }, function () { hop.replaceChildren(el('p', { class: 'kq-m' }, ['Không tải được danh sách. Đóng rồi mở lại giúp nhé.'])); });
    }
    function veVd(L) {
      var t = thangKe(0), a = topThang(L, t); if (!a.length && topThang(data, t).length === 0) { t = thangKe(1); a = topThang(L, t); }
      vd.replaceChildren(el('div', { class: 'kq-vd' }, [el('img', { src: '../theme/boo/trophy.png', alt: '', width: 86, height: 80 }), el('div', {}, [el('h3', {}, ['Vinh danh tháng ' + +t.slice(5) + (S.ql && L.length === 1 ? ' · ' + L[0].lop : '')]),
        a.length ? el('ol', {}, a.slice(0, 3).map(function (x, i) { return el('li', {}, [el('span', { class: 'kq-so n' + (i + 1) }, [i + 1]), el('span', {}, [el('b', {}, [x.nick || x.ten]), ' · ' + x.lop, el('small', {}, [x.n + ' bài, điểm TB ' + ten(x.tb)])])]); })) : el('p', {}, ['Chưa có bé nào nộp bài trong tháng.'])]), nut]));
    }
    function dong(x) {
      var s = x.s, t = x.t, ct = null;
      function xo() {
        var o = x.c.cols.map(function (d, i) { var v = s.v[i]; return v === undefined ? null : el(v ? 'button' : 'span', { class: 'kq-v ' + mau(v && v.b) + (v ? ' kq-xb' : ''), type: v ? 'button' : null, onclick: v ? xem(x.c, s, d) : null }, [d.t + ': ' + (v ? (la(v) ? '⚠ ' : '') + (v.f < v.b ? ten(v.f) + ' → ' : '') + ten(v.b) : 'chưa làm')]); });
        return el('tr', {}, [el('td', { colspan: cot }, [el('div', { class: 'kq-ct' }, [el('button', { class: 'kq-all', type: 'button', onclick: xem(x.c, s) }, ['Xem trang của bé'])].concat(t.n ? o : ['Chưa có bài trong thời gian đang chọn.']))])]);
      }
      var b = el('button', { class: 'kq-be', type: 'button', onclick: function () {
        if (ct) { ct.remove(); ct = null; mo.splice(mo.indexOf(x), 1); } else { ct = xo(); tr.after(ct); mo.push(x); }
        b.setAttribute('aria-expanded', String(!!ct));
      } }, [el('b', {}, [s.nick || s.name]), s.nick && s.nick !== s.name ? el('small', {}, [s.name]) : null, S.xep !== 'lop' ? el('small', { class: 'dt' }, [x.c.lop]) : null]);
      var tr = el('tr', {}, [el('td', {}, [b]), el('td', { class: 'cl' }, [x.c.lop, el('small', {}, [short(x.c.gv)])]), el('td', { class: 'so' }, [t.n ? t.done + '/' + t.n : '–']), el('td', { class: 'so' }, [t.avg == null ? '–' : ten(t.avg)]),
        coV ? el('td', { class: 'so' }, [x.v ? String(x.v) : '–']) : null, el('td', {}, [el('span', { class: 'kq-tt ' + (!t.n ? 'kn' : !t.done ? 'kr' : x.thieu ? 'ky' : 'kg') }, [!t.n ? 'Chưa có bài' : !t.done ? 'Chưa làm' : x.thieu ? 'Thiếu ' + x.thieu + ' bài' : 'Đủ bài'])])]);
      if (mo.indexOf(x) >= 0) ct = xo();
      b.setAttribute('aria-expanded', String(!!ct));
      return ct ? [tr, ct] : [tr];
    }
    var XEP = {   /* bé chưa được giao bài nào luôn nằm cuối */
      nhieu: function (x, y) { return !x.t.n - !y.t.n || y.t.done - x.t.done || (y.t.avg || 0) - (x.t.avg || 0); },
      thieu: function (x, y) { return !x.t.n - !y.t.n || !!x.t.done - !!y.t.done || y.thieu - x.thieu || (x.t.avg || 0) - (y.t.avg || 0); },
      ten: function (x, y) { return (x.s.nick || x.s.name).localeCompare(y.s.nick || y.s.name, 'vi'); },
      cao: function (x, y) { return (x.t.avg == null) - (y.t.avg == null) || y.t.avg - x.t.avg; },
      thap: function (x, y) { return (x.t.avg == null) - (y.t.avg == null) || x.t.avg - y.t.avg; },
      vid: function (x, y) { return (y.v || 0) - (x.v || 0); },
      kvid: function (x, y) { return (x.v || 0) - (y.v || 0); }
    };
    /* đầu cột bấm được: danh sách chọn của máy phủ lên chữ, gồm phần Sắp xếp và phần Lọc */
    var tenLop = oTim('ql', 'Tìm lớp', true), dau = [];
    function dauCot(k, chu, xepC, loc) {
      var w = el('span', { class: 'kq-c' }, chu), c = el('select', { 'aria-label': 'Lọc cột ' + { ten: 'Học sinh', lop: 'Lớp', lam: 'Đã làm', diem: 'Điểm TB', video: 'Video', tt: 'Tình trạng' }[k] });
      c.append(el('option', { value: '' }, [loc.length ? 'Tất cả' : 'Không xếp theo tên']));
      if (loc.length) c.append(el('optgroup', { label: 'Lọc' }, loc.map(function (l) { return el('option', { value: 'l:' + l[0] }, [l[1]]); })));
      if (xepC.length) c.append(el('optgroup', { label: 'Sắp xếp' }, XEPS.filter(function (x) { return xepC.indexOf(x[0]) >= 0; }).map(function (x) { return el('option', { value: 'x:' + x[0] }, [x[1]]); })));
      c.onchange = function () {
        var v = c.value, m = v.slice(2);
        if (v.charAt(0) === 'x') S.xep = m; else if (k === 'ten') S.xep = 'nhieu'; else if (k === 'lop') return tenLop.dat(m); else if (k === 'tt') S.loc = m || 'all'; else S.f[k] = m;
        ve();
      };
      dau.push(function () {
        var m = k === 'lop' ? (loc.filter(function (l) { return norm(l[0]) === norm(S.ql); })[0] || [''])[0] : k === 'tt' ? (S.loc === 'all' ? '' : S.loc) : S.f[k] || '';
        c.value = k === 'ten' ? (S.xep === 'ten' ? 'x:ten' : '') : m ? 'l:' + m : ''; w.classList.toggle('on', !!m || k === 'lop' && !!S.ql);
      });
      w.append(c); return w;
    }
    var bo = el('button', { class: 'kq-bo', type: 'button', onclick: function () { S.f = {}; S.loc = 'all'; S.q = ''; hocSinh.dat(''); tenLop.dat(''); } }, ['Bỏ hết lọc']), hocSinh = oTim('q', 'Tìm học sinh');
    function quaCot(x) { return Object.keys(COT).every(function (k) { return !S.f[k] || k === 'video' && !coV || COT[k].filter(function (l) { return l[0] === S.f[k]; })[0][2](x); }); }
    function ve() {
      var q = norm(S.q), L = lopKhop(), hopLe = ds.filter(function (x) { return L.indexOf(x.c) >= 0 && x.k.indexOf(q) >= 0 && quaCot(x); }), a = hopLe.filter(LOC.filter(function (l) { return l[0] === S.loc; })[0][2]), truoc = null, out = [], dem = {};
      if (XEP[S.xep]) a.sort(XEP[S.xep]);
      a.forEach(function (x) {
        if (S.xep === 'lop' && x.c !== truoc) { truoc = x.c; out.push(el('tr', { class: 'kq-g' }, [el('td', { colspan: cot }, [x.c.lop, el('small', {}, [short(x.c.gv) + ' · ' + x.c.s.length + ' học sinh'])])])); }
        out.push.apply(out, dong(x)); dem[norm(x.s.name) + '|' + norm(x.s.nick)] = 1;
      });
      body.replaceChildren.apply(body, out);
      if (!chips.firstChild) LOC.slice(0, 4).forEach(function (l) { chips.append(el('button', { type: 'button', onclick: function () { S.loc = l[0]; ve(); } })); });
      LOC.slice(0, 4).forEach(function (l, i) { var b = chips.children[i]; b.textContent = l[1] + ' (' + hopLe.filter(l[2]).length + ')'; b.setAttribute('aria-pressed', String(S.loc === l[0])); });
      dau.forEach(function (f) { f(); }); xep.value = S.xep; bo.hidden = !(S.q || S.ql || S.loc !== 'all' || Object.keys(S.f).some(function (k) { return S.f[k]; }));
      note.textContent = !a.length ? 'Không có bé nào khớp. Thử xoá bớt ô tìm hoặc chọn lại bộ lọc.' : Object.keys(dem).length + ' học sinh. Bấm tên bé để xem từng bài, bấm vào điểm để xem bài làm và giao lại.';
      if (coTh) veVd(L);
    }
    if (coTh) box.append(vd, hop);
    box.append(el('div', { class: 'kq-box', id: 'kq-tatca' }, [el('div', { class: 'kq-loc' }, [tenLop, hocSinh]), el('div', { class: 'kq-loc' }, [chips, bo, xep]), note, el('div', { class: 'kq-sc' }, [el('table', { class: 'kq-hs' }, [
      el('thead', {}, [el('tr', {}, [el('th', {}, [dauCot('ten', ['Học sinh'], ['ten'], [])]), el('th', { class: 'cl' }, [dauCot('lop', ['Lớp'], ['lop'], data.map(function (c) { return [c.lop, c.lop]; }))]), el('th', { class: 'so' }, [dauCot('lam', ['Đã làm'], ['nhieu', 'thieu'], COT.lam)]), el('th', { class: 'so' }, [dauCot('diem', ['Điểm TB'], ['cao', 'thap'], COT.diem)]),
        coV ? el('th', { class: 'so' }, [dauCot('video', ['🎥', el('span', { class: 'ch' }, ['Video tháng ' + +th.slice(5)])], ['vid', 'kvid'], COT.video)]) : null, el('th', {}, [dauCot('tt', ['Tình trạng'], [], LOC.slice(1))])])]), body])])]));
    ve(); if (coTh) veNut();
  }
  /* bấm điểm hoặc tên bé → trang của bé (office/be.js) */
  function xem(c, s, d) { return function () { PKBe.mo({ lop: c.lop, n: s.name, k: s.nick !== s.name ? s.nick : '', day: d && d.k, u: d && d.u }); }; }
  function la(v) { return v && v.f < 50 && v.b >= 100; }   /* giống bucNgo_: lần đầu dưới 50% mà làm lại đúng hết */
  function legend() { return el('div', { class: 'kq-leg' }, [el('span', {}, ['⚠ Lần đầu dưới 5 điểm, làm lại đúng hết: nên hỏi lại bé'])].concat([['kg', 'Từ 8 điểm'], ['ky', '5 đến dưới 8'], ['kr', 'Dưới 5'], ['kn', 'Chưa làm']].map(function (x) { return el('span', {}, [el('i', { class: x[0] }), x[1]]); }))); }

  function mount(root, o) {
    if (!document.getElementById('kq-css')) document.head.append(el('style', { id: 'kq-css' }, [CSS]));
    var S = { src: 'bt', week: false, gv: '', lop: null, all: true, q: '', ql: '', loc: 'all', xep: 'nhieu', f: {}, nam: false }, NAM = null, R = null, X = null, XE = '';
    var body = el('div'), seg = function (k, opts) {
      var w = el('div', { class: 'kq-seg' }, opts.map(function (x) { return el('button', { type: 'button', 'aria-pressed': String(S[k] === x[0]), onclick: function (e) { S[k] = x[0]; [].forEach.call(w.children, function (b) { b.setAttribute('aria-pressed', String(b === e.currentTarget)); }); draw(); } }, [x[1]]); })); return w;
    };
    var gvs = o.classes.map(function (c) { return c.gv; }).filter(function (g, i, a) { return g && a.indexOf(g) === i; });
    var sel = el('select', { 'aria-label': 'Giáo viên', onchange: function () { S.gv = sel.value; draw(); } }, [el('option', { value: '' }, ['Tất cả giáo viên'])].concat(gvs.map(function (g) { return el('option', { value: g }, [short(g)]); })));
    var xo = el('button', { class: 'kq-all', type: 'button', onclick: function () { S.all = !S.all; nutXo(); draw(); } });
    function nutXo() { xo.textContent = S.all ? '📋 Bảng điểm từng lớp' : '👧 Tất cả học sinh'; }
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
      if (S.all && data.some(function (c) { return c.s.length; })) return vTatCa(body, data, S, nam);
      if (!data.length || !data.some(function (c) { return c.cols.length || (c.raw && c.raw.v); })) return msg('Chưa có bài nào trong thời gian đang chọn.');
      vLop(body, data, S, draw);
    }
    /* tải một lần, mở lại không phải đợi; lỗi thì lần sau thử lại */
    function nam() { return NAM || (NAM = post('vdnam').then(function (j) { if (!j.ok) throw 0; return j; }).catch(function (e) { NAM = null; throw e; })); }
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
