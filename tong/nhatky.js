/* 🧾 Nhật ký thao tác (Dashboard, Admin và Quản lý): ai đã làm gì, lúc nào. Máy chủ tự ghi theo tài khoản đăng nhập: assign/apps-script.gs (NK_VIEC, type nk_ds).
   PKNhatKy.mount(root, { EP, u, p }): mỗi lần mở mục thì tải lại; lọc theo người, mức quan trọng (ít quan trọng = Mở trang), ngày, tìm theo chữ. Ngày cũ hơn phần đã tải thì hỏi máy chủ riêng ngày đó. */
(function () {
  var BOO = new URL('../theme/boo/', document.currentScript.src).href, MOT = 100;
  var MAU = ['#33479C', '#8A4B00', '#00705A', '#A3265F', '#5A3EB0', '#A33A1D', '#0B6394', '#4F5B13'];
  var KIEU = '.nk{padding-top:18px;color:#22264A;font-size:16px}.nk h2{font-size:30px;line-height:1.15;margin:0}.nk h3{font-size:19px;color:#33479C;margin:18px 0 8px}.nk p{margin:0}.nk-top{display:flex;align-items:center;gap:14px;margin-bottom:14px}.nk-top img{width:84px;height:78px;object-fit:contain;flex:none}' +
    '.nk-f{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.nk-f label{font-weight:800}.nk-f :is(input,select){display:block;box-sizing:border-box;width:100%;height:46px;margin-top:4px;padding:0 13px;font:700 16px Nunito,sans-serif;color:#22264A;background:#fff;border:2px solid #A9B3DC;border-radius:14px}' +
    '.nk ul{list-style:none;margin:0;padding:0;background:#fff;border:2px solid #F2E3A6;border-radius:22px;overflow:hidden}.nk li{display:grid;grid-template-columns:56px minmax(0,220px) minmax(0,1fr);gap:4px 16px;padding:12px 18px;align-items:baseline}.nk li+li{border-top:1px solid #f0e6c2}.nk time{font-weight:800;font-variant-numeric:tabular-nums}.nk .ai{font-weight:800;overflow-wrap:anywhere}.nk .ai small{display:block;font-size:14.5px;font-weight:600;color:#5B5F80}.nk .v{overflow-wrap:anywhere}' +
    '.nk .them{all:unset;box-sizing:border-box;cursor:pointer;display:block;margin:16px auto 0;font:800 15.5px/1.2 Nunito,sans-serif;border:2px solid #33479C;border-radius:99px;padding:12px 20px;color:#33479C;background:#fff}.nk .them:focus-visible{outline:3px solid #F5B400;outline-offset:2px}.nk-e{color:#B3261E;font-weight:800}' +
    '@media(max-width:760px){.nk-f{grid-template-columns:1fr 1fr}.nk li{grid-template-columns:52px minmax(0,1fr)}.nk .v{grid-column:2}.nk-top img{width:62px;height:58px}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { if (c != null && c !== '') e.append(c.nodeType ? c : String(c)); }); return e; }
  function fold(s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase(); }
  function ngayChu(s) { return ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'][new Date(+s.slice(0, 4), s.slice(5, 7) - 1, +s.slice(8, 10)).getDay()] + ', ' + s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4); }
  function mau(t) { for (var h = 0, i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) >>> 0; return MAU[h % MAU.length]; }

  function mount(root, o) {
    if (root.__nk) return root.__nk();
    if (!document.getElementById('nk-css')) document.head.append(el('style', { id: 'nk-css' }, [KIEU]));
    var D = null, goc = null, het = 1, luot = 0, so = MOT, box = el('div', { class: 'nk' }), ds = el('div', { 'aria-live': 'polite' }), lai = function () { so = MOT; ve(); };
    var ai = el('select', { onchange: lai }), muc = el('select', { onchange: lai }, [['', 'Tất cả'], ['1', 'Quan trọng'], ['0', 'Ít quan trọng (mở trang)']].map(function (x) { return el('option', { value: x[0] }, [x[1]]); })), ngay = el('input', { type: 'date', onchange: doiNgay }), tim = el('input', { type: 'search', placeholder: 'Tên bé, lớp, việc…', autocomplete: 'off', oninput: lai });
    box.append(el('div', { class: 'nk-top' }, [el('img', { src: BOO + 'write.png', alt: '' }), el('div', {}, [el('h2', {}, ['🧾 Nhật ký thao tác']), el('p', {}, ['Web tự ghi tên theo tài khoản đã đăng nhập.'])])]),
      el('div', { class: 'nk-f' }, [el('label', {}, ['Nhân viên', ai]), el('label', {}, ['Mức', muc]), el('label', {}, ['Ngày', ngay]), el('label', {}, ['Tìm', tim])]), ds); root.append(box);
    function dsNguoi() { var cu = ai.value, T = D.map(function (r) { return r[1]; }).filter(function (x, i, a) { return a.indexOf(x) === i; }).sort(function (a, b) { return a.localeCompare(b, 'vi'); }); ai.replaceChildren.apply(ai, [el('option', { value: '' }, ['Tất cả mọi người'])].concat(T.map(function (t) { return el('option', { value: t }, [t]); }))); ai.value = T.indexOf(cu) < 0 ? '' : cu; }
    function ve() {
      if (!D) return; var q = fold(tim.value.trim()), L = D.filter(function (r) { return (!ai.value || r[1] === ai.value) && (!muc.value || (r[3] === 'Mở trang') === (muc.value === '0')) && (!ngay.value || r[0].slice(0, 10) === ngay.value) && (!q || fold(r.join(' ')).indexOf(q) >= 0); }), ul = null, truoc = ''; ds.replaceChildren();
      if (!L.length) { ds.append(el('p', { style: 'margin-top:18px' }, [D.length || goc && goc.length ? 'Không có thao tác nào khớp.' : 'Chưa có thao tác nào. Từ giờ ai làm gì trên web sẽ hiện ở đây.'])); return; }
      L.slice(0, so).forEach(function (r) {
        var n = r[0].slice(0, 10); if (n !== truoc) { truoc = n; ul = el('ul'); ds.append(el('h3', {}, [ngayChu(n)]), ul); }
        ul.append(el('li', {}, [el('time', {}, [r[0].slice(11, 16)]), el('span', { class: 'ai', style: 'color:' + mau(r[1]) }, [r[1], r[2] && r[2] !== r[1] ? el('small', {}, [r[2]]) : null]), el('span', { class: 'v' }, [el('b', {}, [r[3]]), r[4] ? ': ' + r[4] : ''])]));
      });
      if (L.length > so) ds.append(el('button', { type: 'button', class: 'them', onclick: function () { so += MOT; ve(); } }, ['Xem thêm (' + (L.length - so) + ')']));
    }
    function doiNgay() {
      so = MOT; if (!goc) return; var g = ngay.value; luot++;
      if (g && !het && goc.length && g <= goc[goc.length - 1][0].slice(0, 10)) { D = null; tai(g); return; }
      D = goc; dsNguoi(); ve();
    }
    function tai(g) {
      if (typeof g !== 'string') g = ''; var l = ++luot; if (!g) ngay.value = goc ? '' : ngay.value;
      if (!D) ds.replaceChildren(el('p', { role: 'status', style: 'margin-top:18px' }, ['Đang tải nhật ký…']));
      fetch(o.EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'nk_ds', gv: o.u, pw: o.p, ngay: g || undefined }) }).then(function (r) { return r.json(); }).then(function (j) {
        if (!j.ok) throw j.error === 'missing name' ? 'Mục này chưa được bật trên máy chủ.' : j.error; if (l !== luot) return; D = j.nk; if (!g) { goc = D; het = j.het !== 0; if (ngay.value) { doiNgay(); return; } } dsNguoi(); ve();
      }).catch(function (e) { if (l !== luot) return; ds.replaceChildren(el('p', { class: 'nk-e', role: 'alert', style: 'margin-top:18px' }, [typeof e === 'string' ? e : 'Chưa kết nối được. Thử lại sau ít phút nhé.']), el('button', { type: 'button', class: 'them', onclick: function () { tai(g); } }, ['Tải lại'])); });
    }
    root.__nk = tai; tai();
  }
  window.PKNhatKy = { mount: mount };
})();
