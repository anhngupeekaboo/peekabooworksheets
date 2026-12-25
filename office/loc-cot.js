/* 🔽 Lọc và sắp xếp ở đầu cột cho MỌI bảng <table> trên Dashboard, Văn phòng, Giáo viên, cùng kiểu với bảng Kết quả (office/kq.js).
   Nạp file này là đủ: bảng nào vừa hiện ra cũng tự có mũi tên ở đầu cột, bảng làm thêm sau này cũng vậy.
   Không gắn vào: bảng tự có lọc (.kq-hs), lịch tuần, phiếu lương và bản in, bảng dưới 3 dòng, bảng có data-no-loc.
   Dòng bị lọc chỉ ẩn đi (class lcx-an), không xoá, nên số liệu và nút trong dòng giữ nguyên.
   Ô cần lọc theo chữ khác chữ đang hiện: đặt data-loc="…" cho ô đó (nhiều giá trị thì cách nhau bằng dấu |).
   PKCot.goc(bảng): trả các dòng về thứ tự ban đầu và bỏ hết lọc */
(function () {
  if (window.PKCot) return;
  var CSS = '.lcx{position:relative;display:inline-flex;align-items:center;gap:5px;min-height:34px;border-radius:10px;padding:1px 7px;margin:0 -7px;box-sizing:border-box;max-width:calc(100% + 14px);vertical-align:middle}.lcx::after{content:"";flex:none;border:5px solid transparent;border-top-color:currentColor;margin-top:5px}' +
    '.lcx:hover{box-shadow:inset 0 0 0 2px currentColor}.lcx.on{background:#FFD204;color:#22264A}.lcx:focus-within{outline:3px solid #F7921D;outline-offset:1px}' +
    '.lcx select.lcx-s{all:unset;position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer;font-size:16px}.lcx-s option,.lcx-s optgroup{color:#22264A;background:#fff}' +
    'tr.lcx-an{display:none!important}.lcx-b{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin:6px 0;font:700 15px Nunito,system-ui,sans-serif;color:#5B5F80}.lcx-b[hidden],.lcx-m[hidden],.lcx-n[hidden]{display:none!important}' +
    '.lcx-b .lcx-x{all:unset;cursor:pointer;color:#33479C;font-weight:800;text-decoration:underline;padding:8px 4px}.lcx-b .lcx-x:focus-visible{outline:3px solid #F7921D}' +
    '.lcx-m{display:flex;flex-wrap:wrap;gap:8px;flex:1 0 100%}.lcx-m .lcx{margin:0;max-width:100%;min-height:42px;padding:4px 13px;background:#fff;border:2px solid #33479C;border-radius:999px;color:#33479C;font-weight:800}.lcx-m .lcx.on{background:#33479C;color:#fff}' +
    '.lcx-b .lcx-o{all:unset;box-sizing:border-box;cursor:pointer;min-height:42px;padding:7px 18px;border:2px solid #33479C;border-radius:999px;background:#fff;color:#33479C;font-weight:800}.lcx-b .lcx-o[aria-expanded=true]{background:#33479C;color:#fff}.lcx-b .lcx-o:focus-visible{outline:3px solid #F7921D;outline-offset:2px}.lcx-b .lcx-o[hidden],.lcx-b .lcx-x[hidden]{display:none}' +
    '.lg-ct .lcx{gap:2px;padding:1px 3px;margin:0 -3px;max-width:none}.lg-ct .lcx::after{border-width:4px;margin-top:4px}' +
    '@media print{.lcx::after,.lcx-b{display:none!important}.lcx{background:none!important;color:inherit!important;padding:0;margin:0;min-height:0}}';
  var BO = '.kq-hs,.lct,[data-no-loc],.lk-wk table,.lc-dau table,.lc-scroll table,.lg-print table,.lg-f table:not(.lg-ct)';
  var EN = { nut: 'Filter, sort ▾', all: 'All', loc: 'Filter', xep: 'Sort', bo: 'Clear filters', trong: 'Empty', az: 'A to Z', za: 'Z to A', cao: 'Highest first', thap: 'Lowest first', moi: 'Newest first', cu: 'Oldest first', g: '8 or more', y: '5 to under 8', r: 'Below 5', n: 'Not done yet', tren: 'Average or above', duoi: 'Below average', cot: 'Filter column ', du: 'All done', thieu: 'Some missing', chua: 'None done', hien: function (a, b) { return 'Showing ' + a + ' of ' + b + ' rows'; } };
  var VI = { nut: 'Lọc, sắp xếp ▾', all: 'Tất cả', loc: 'Lọc', xep: 'Sắp xếp', bo: 'Bỏ hết lọc', trong: 'Để trống', az: 'A đến Z', za: 'Z đến A', cao: 'Cao ở trên', thap: 'Thấp ở trên', moi: 'Mới nhất ở trên', cu: 'Cũ nhất ở trên', g: 'Từ 8 điểm', y: '5 đến dưới 8', r: 'Dưới 5', n: 'Chưa làm', tren: 'Từ mức trung bình trở lên', duoi: 'Dưới mức trung bình', cot: 'Lọc cột ', du: 'Đủ', thieu: 'Còn thiếu', chua: 'Chưa có', hien: function (a, b) { return 'Đang hiện ' + a + '/' + b + ' dòng'; } };
  var PHU = 'small,button,em,select,.lg-ch,.lg-cx,.lg-vt,.lg-nut,.lg-them2', KHO = new WeakMap(), hen = new Set(), dat = 0;
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { e.append(c); }); return e; }
  function gon(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function rong(s) { return !s || /^([–—-]|chưa có)$/i.test(s); }
  /* chữ chính của ô: bỏ dòng phụ và nút, chỉ lấy đến chỗ xuống dòng đầu tiên */
  function chu(td) {
    if (!td.firstElementChild) return gon(td.textContent);
    var c = td.cloneNode(true), b; [].forEach.call(c.querySelectorAll(PHU), function (x) { x.remove(); });
    b = c.querySelector('br'); if (b && gon(c.textContent)) { var r = document.createRange(); r.setStart(c, 0); r.setEndBefore(b); var s = gon(r.toString()); if (s) return s; }
    return gon(c.textContent);
  }
  /* 1.234.567 đ · 7,5 · 12b · 80% · 7 → 9 (lấy số cuối) */
  function so(s) {
    s = gon(s).replace(/^.*→\s*/, '').replace(/−/g, '-'); var m = s.match(/^([+-]?)\s*([\d.,]+)\s*(?:đ|%|b|h|k|tr|giờ|buổi|đ\/giờ)?$/i); if (!m) return null;
    var t = m[2]; t = /^\d{1,3}(\.\d{3})+(,\d+)?$/.test(t) ? t.replace(/\./g, '').replace(',', '.') : t.replace(',', '.');
    return isNaN(t) ? null : (m[1] === '-' ? -1 : 1) * t;
  }
  function ngay(s) {
    var m = gon(s).match(/^(?:(?:CN|T[2-7]|Thứ \S+|Chủ nhật),?\s+)?(\d{1,2})\/(\d{1,2})(?:\/(\d{4}))?$/i); if (!m) { m = gon(s).match(/^(\d{1,2})\/(\d{4})$/); return m ? +m[2] * 1e4 + +m[1] * 100 : null; }
    return +m[2] > 12 || +m[1] > 31 ? null : (+m[3] || 0) * 1e4 + +m[2] * 100 + +m[1];
  }
  function tiSo(s) { var m = gon(s).match(/^(\d+)\/(\d+)$/); return m ? [+m[1], +m[2]] : null; }
  function dauOf(tb) { return tb.tHead ? tb.tHead.rows[0] : tb.rows[0]; }
  function dongOf(tb, h) { return [].filter.call(tb.rows, function (r) { return r !== h && r.parentNode.tagName !== 'THEAD' && r.parentNode.tagName !== 'TFOOT'; }); }
  function laCong(r) { return r.classList.contains('cong'); }

  /* đọc một cột: các giá trị để lọc, giá trị để xếp của từng dòng */
  function doc(rows, i, ten, L) {
    var co = 0, S = rows.map(function (r) {
      var td = r.cells[i], t = td ? chu(td) : ''; if (td && td.querySelector('input,textarea')) co = 1;
      return { td: td, t: rong(t) ? '' : t, d: td && td.dataset.loc != null ? td.dataset.loc.split('|') : null, k: td && (/(?:^| )(kg|ky|kr|kn)(?: |$)/.exec(td.className) || [])[1] };
    });
    if (co) return null;
    var day = S.filter(function (x) { return x.t; }), moi = function (f) { return day.length && day.every(f); }, o = { L: [], x: [], v: [] };
    if (!day.length && !S.some(function (x) { return x.k || x.d; })) return null;   /* cột trống hết */
    var ma = function (v, n) { if (!o.L.some(function (y) { return y[0] === v; })) o.L.push([v, n || v]); return v; };
    var tatCaSo = moi(function (x) { return so(x.t) != null; });
    if (S.some(function (x) { return x.k; })) {   /* ô điểm: lọc theo mức màu */
      var T = { kg: L.g, ky: L.y, kr: L.r, kn: L.n };
      o.v = S.map(function (x) { return x.k ? [x.k] : []; }); ['kg', 'ky', 'kr', 'kn'].forEach(function (k) { if (S.some(function (x) { return x.k === k; })) ma(k, T[k]); });
      o.s = S.map(function (x) { return x.k === 'kn' ? null : so(x.t.replace(/^✓\s*/, '')); }); o.x = [['g', L.cao], ['t', L.thap]];
      return o;
    }
    if (/đã làm|đúng|^done/i.test(ten) && moi(function (x) { return tiSo(x.t); })) {
      o.v = S.map(function (x) { var a = tiSo(x.t); return [!a || !a[0] ? 'c' : a[0] < a[1] ? 't' : 'd']; }); [['d', L.du], ['t', L.thieu], ['c', L.chua]].forEach(function (y) { if (o.v.some(function (v) { return v[0] === y[0]; })) ma(y[0], y[1]); });
      o.s = S.map(function (x) { var a = tiSo(x.t); return a && a[1] ? a[0] / a[1] : null; }); o.x = [['g', L.cao], ['t', L.thap]]; return o;
    }
    var laNgay = !tatCaSo && moi(function (x) { return ngay(x.t) != null; }), N = null;
    if (tatCaSo || laNgay) { N = S.map(function (x) { return x.t ? (laNgay ? ngay : so)(x.t) : null; }); o.x = laNgay ? [['g', L.moi], ['t', L.cu]] : [['g', L.cao], ['t', L.thap]]; }
    else o.x = [['t', L.az], ['g', L.za]];
    o.s = N || S.map(function (x) { return x.t || null; });
    /* cột nhiều mục trong một ô: "Các lớp" (cách bằng dấu phẩy), chi tiết lương theo cấp độ */
    var nhieu = /các lớp/i.test(ten), K = S.map(function (x) {
      if (x.d) return x.d.filter(Boolean); var lv = x.td && x.td.querySelector('.lg-lv');
      return lv ? [].map.call(lv.children, function (y) { return gon(y.textContent.split(/[:(]/)[0]); }) : !x.t ? [] : nhieu ? x.t.split(/,\s*/) : [x.t];
    });
    var dem = {}; K.forEach(function (a) { a.forEach(function (v) { dem[v] = 1; }); });
    var ds = Object.keys(dem), coSo = tatCaSo && !S.some(function (x) { return x.d; });
    if (coSo && ds.length > 12) {   /* cột số có quá nhiều giá trị: chia theo mức trung bình */
      var a = N.filter(function (n) { return n != null; }), tb = a.reduce(function (p, n) { return p + n; }, 0) / a.length;
      o.v = N.map(function (n) { return n == null ? [] : [n >= tb ? 'tren' : 'duoi']; }); ma('tren', L.tren); ma('duoi', L.duoi);
    } else {
      ds.sort(coSo ? function (p, q) { return so(p) - so(q); } : laNgay ? function (p, q) { return ngay(p) - ngay(q); } : function (p, q) { return p.localeCompare(q, 'vi', { numeric: true }); }).forEach(function (v) { ma(v); }); o.v = K;
    }
    if (o.v.some(function (v) { return !v.length; }) && o.L.length) { o.v = o.v.map(function (v) { return v.length ? v : ['']; }); o.L.push(['', L.trong]); }
    if (o.L.length < 2) o.L = [];
    return o;
  }

  /* một nút đầu cột: ô chọn của máy phủ lên chữ, giống bảng Kết quả */
  function nut(T, i, ten, trong) {
    var s = el('select', { class: 'lcx-s', 'aria-label': T.L.cot + ten }), w = el('span', { class: 'lcx' }, trong.concat([s]));
    s.onchange = function () {
      var v = s.value, m = v.slice(2);
      if (v.charAt(0) === 'x') T.xep = [i, m]; else if (v) T.f[i] = m; else { delete T.f[i]; if (T.xep && T.xep[0] === i) T.xep = null; }
      loc(T);
    };
    s.onclick = function (e) { e.stopPropagation(); };
    w._s = s; return w;
  }
  function veChon(T, i) {
    var o = T.c[i]; [T.n[i], T.m[i]].forEach(function (w) {
      var s = w._s, k = JSON.stringify([o.L, o.x]); w.hidden = false;
      if (s._k !== k) {
        s._k = k; s.replaceChildren(el('option', { value: '' }, [T.L.all]));
        if (o.L.length) s.append(el('optgroup', { label: T.L.loc }, o.L.map(function (y) { return el('option', { value: 'l:' + y[0] }, [y[1]]); })));
        s.append(el('optgroup', { label: T.L.xep }, o.x.map(function (y) { return el('option', { value: 'x:' + y[0] }, [y[1]]); })));
      }
      var x = T.xep && T.xep[0] === i, f = i in T.f; s.value = f ? 'l:' + T.f[i] : x ? 'x:' + T.xep[1] : ''; w.classList.toggle('on', !!(f || x));
    });
  }
  function thuTu(tb, A) {   /* chỉ dời dòng khi thứ tự đổi; dòng tổng luôn ở cuối */
    var p = A[0] && A[0].parentNode, cu = p && [].filter.call(p.rows, function (r) { return A.indexOf(r) >= 0; });
    if (!p || A.every(function (r, i) { return r === cu[i]; })) return;
    var sau = cu[cu.length - 1].nextSibling; A.forEach(function (r) { p.insertBefore(r, sau); });
  }
  function loc(T) {
    var R = T.R, hien = 0, ks = Object.keys(T.f);
    ks.forEach(function (i) { if (!T.c[i] || !T.c[i].L.some(function (y) { return y[0] === T.f[i]; })) delete T.f[i]; }); ks = Object.keys(T.f);
    R.forEach(function (r, n) { var ok = ks.every(function (i) { return T.c[i].v[n].indexOf(T.f[i]) >= 0; }); r.classList.toggle('lcx-an', !ok); if (ok) hien++; });
    var A = R.slice().sort(function (a, b) { return a._lcx - b._lcx; });
    if (T.xep && T.c[T.xep[0]]) {
      var S = T.c[T.xep[0]].s, d = T.xep[1] === 'g' ? -1 : 1, v = new Map(); R.forEach(function (r, n) { v.set(r, S[n]); });
      A.sort(function (a, b) { var x = v.get(a), y = v.get(b); return x == null || y == null ? (x == null) - (y == null) || a._lcx - b._lcx : d * (typeof x === 'number' ? x - y : x.localeCompare(y, 'vi', { numeric: true })) || a._lcx - b._lcx; });
    }
    thuTu(T.tb, A); cong(T, ks.length);
    Object.keys(T.c).forEach(function (i) { veChon(T, +i); });
    T.xoa.hidden = !(ks.length || T.xep); T.dem.textContent = ks.length ? T.L.hien(hien, R.length) : ''; khung(T);
    T.tb.dispatchEvent(new Event('pkcot'));
  }
  /* dòng TỔNG khi đang lọc: cộng lại các dòng đang hiện; ô nào vốn không phải tổng của cột thì để trống */
  function cong(T, dang) {
    [].filter.call(T.tb.rows, laCong).forEach(function (r) {
      if (!r._goc) r._goc = [].map.call(r.cells, function (c) { return c.textContent; });
      [].forEach.call(r.cells, function (c, i) {
        var g = r._goc[i], t = g;
        if (dang && g && !/tổng/i.test(g)) {
          var n = so(g), all = 0, xem = 0; T.R.forEach(function (x) { var v = so(chu(x.cells[i])) || 0; all += v; if (!x.classList.contains('lcx-an')) xem += v; });
          t = n != null && Math.abs(all - n) < .02 * Math.max(1, T.R.length) ? xem ? (Math.round(xem * 100) / 100).toLocaleString('vi-VN') : '–' : '';
        } else if (dang && g) t = g + ' đang lọc';
        if (c.textContent !== t) c.textContent = t;
      });
    });
  }
  /* điện thoại: nhiều bảng ẩn hàng đầu cột, khi đó các nút lọc nằm thành hàng phía trên bảng */
  function khung(T) {
    if (!T.tb.isConnected || !T.tb.offsetWidth) return;
    var an = !T.h.offsetHeight; T.nut.hidden = !an; T.mm.hidden = !an || !T.mo; T.bar.hidden = !an && T.xoa.hidden;
  }
  function choDat(tb) {
    var p = tb.parentNode, o = tb;
    for (var k = 0; p && k < 2 && p !== document.body; k++, p = p.parentNode) { if (/auto|scroll|hidden/.test(getComputedStyle(p).overflowX) && p.tagName !== 'DIALOG') { o = p; break; } }
    return o;
  }
  function quet(tb) {
    if (!tb.isConnected || tb.matches(BO) || tb.closest('table table')) return;
    var h = dauOf(tb), T = KHO.get(tb); if (!h || !h.cells.length || [].some.call(h.cells, function (c) { return c.tagName !== 'TH' || c.colSpan > 1; })) return;
    var R = dongOf(tb, h).filter(function (r) { return r.cells.length === h.cells.length && !laCong(r) && ![].some.call(r.cells, function (c) { return c.colSpan > 1; }); });
    if (!T) {
      if (R.length < 3) return;
      var L = /^student/i.test(gon(h.cells[0].textContent)) ? EN : VI; T = { tb: tb, L: L, f: {}, xep: null, c: {}, n: {}, m: {}, stt: 0 };
      T.xoa = el('button', { type: 'button', class: 'lcx-x', hidden: '' }, [L.bo]); T.xoa.onclick = function () { T.f = {}; T.xep = null; loc(T); };
      T.dem = el('span', { role: 'status' }); T.mm = el('div', { class: 'lcx-m', role: 'group', 'aria-label': L.loc, hidden: '' }); T.nut = el('button', { type: 'button', class: 'lcx-o', 'aria-expanded': 'false', hidden: '' }, [L.nut]); T.nut.onclick = function () { T.mo = !T.mo; T.nut.setAttribute('aria-expanded', String(T.mo)); khung(T); };
      T.bar = el('div', { class: 'lcx-b', hidden: '' }, [T.nut, T.dem, T.xoa, T.mm]);
      choDat(tb).before(T.bar); KHO.set(tb, T); TAT.push(new WeakRef(T));
    }
    T.h = h; T.R = R; R.forEach(function (r) { if (r._lcx == null) r._lcx = T.stt++; });
    /* cột chèn thêm sau (Video, Điểm danh…): số thứ tự cột đổi thì chuyển bộ lọc theo ô đầu cột */
    var cu = T.th || [], f = {}, xep = null, c = {}, n = {}, m = {}; T.th = [].slice.call(h.cells);
    T.th.forEach(function (th, i) {
      var j = cu.indexOf(th), w = th.querySelector('.lcx'); if (th.querySelector('button,input') || th.querySelector('select:not(.lcx-s)')) return;
      var ten = w ? th._ten : gon([].map.call(th.childNodes, function (x) { return x.tagName === 'SMALL' ? '' : x.textContent; }).join(' ')); if (!ten) { if (i) return; ten = 'Mục'; } if (ten === '#') return;
      var o = doc(R, i, ten, T.L); if (!o) return;
      if (!w || j !== i) { var trong = w ? [].filter.call(w.childNodes, function (x) { return x !== w._s; }) : [].slice.call(th.childNodes); if (!trong.length) trong = [ten]; th._ten = ten; w = nut(T, i, ten, [el('span', {}, trong)]); th.replaceChildren(w); }
      n[i] = w; m[i] = j === i && T.m[j] || nut(T, i, ten, [ten]); c[i] = o;
      if (j >= 0) { if (j in T.f) f[i] = T.f[j]; if (T.xep && T.xep[0] === j) xep = [i, T.xep[1]]; }
    });
    T.c = c; T.n = n; T.m = m; T.f = f; T.xep = xep;
    var M = Object.keys(m).map(function (i) { return m[i]; }); if (M.length !== T.mm.children.length || M.some(function (w, i) { return T.mm.children[i] !== w; })) T.mm.replaceChildren.apply(T.mm, M);
    loc(T);
  }
  var TAT = [];
  function chay() { dat = 0; var a = Array.from(hen); hen.clear(); a.forEach(function (tb) { try { quet(tb); } catch (e) { if (window.console) console.error('loc-cot', e); } }); mo.takeRecords(); }
  function xep1(tb) { hen.add(tb); if (!dat) { dat = 1; Promise.resolve().then(chay); } }
  var mo = new MutationObserver(function (ds) {
    ds.forEach(function (d) {
      var t = d.target; if (d.type === 'attributes') { var A = t.querySelectorAll('table'); [].forEach.call(A, function (tb) { var T = KHO.get(tb); if (T) khung(T); }); return; }
      if (t.closest && t.closest('.lcx,.lcx-b')) return; var tb = t.closest && t.closest('table'); if (tb) xep1(tb);
      [].forEach.call(d.addedNodes, function (n) { if (n.nodeType !== 1) return; if (n.tagName === 'TABLE') xep1(n); else [].forEach.call(n.getElementsByTagName('table'), xep1); });
    });
  });
  function lai() { TAT = TAT.filter(function (r) { var T = r.deref(); if (T && T.tb.isConnected) khung(T); return T; }); }
  window.PKCot = {
    goc: function (tb) { var T = KHO.get(tb); if (T) { T.f = {}; T.xep = null; loc(T); } },
    quet: quet
  };
  function bat() {
    document.head.append(el('style', { id: 'lcx-css' }, [CSS])); [].forEach.call(document.querySelectorAll('table'), xep1);
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'open'] }); addEventListener('resize', lai);
  }
  if (document.body) bat(); else document.addEventListener('DOMContentLoaded', bat);
})();
