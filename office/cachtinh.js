/* 🏆 Cách tính vinh danh (Dashboard, chỉ tài khoản Tổng). Dữ liệu: assign/apps-script.gs (type buc_cd, buc_luu; bucCham_).
   PKCT.mount(root, { EP, u, p }): sửa điểm từng loại bài, xem thử thứ hạng ngay trên máy, bấm Lưu thì bục trên trang học sinh mới đổi theo.
   Trang học sinh không nhận cách tính này. */
(function () {
  var BOO = new URL('../theme/boo/', document.currentScript.src).href, CU = { dv: 1, dw: 1, dg: 1, fl: 1, fr: 1, fb: 2, doc: 1, viet: 1, ngan: 1, pt: 0, cau: 0, cap: 0, cao: 0, max: 0, tru: 0, hien: 1 };
  var KIEU = '.ct{padding-top:18px;color:#22264A;font-size:16px}.ct h2{font-size:30px;line-height:1.15}.ct h3{font-size:21px;margin:0 0 8px;color:#33479C}.ct p{margin:0}.ct-top{display:flex;align-items:center;gap:14px;margin-bottom:14px}.ct-top img{width:84px;height:78px;object-fit:contain;flex:none}.ct-top p{color:#5B5F80;font-weight:700}' +
    '.ct-l{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:16px;align-items:start}.ct-b{background:#fff;border:2px solid #F2E3A6;border-radius:22px;padding:16px 18px;margin:0 0 16px}.ct-r{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:9px 0;border-bottom:1px solid #f4ecd0;font-weight:800}.ct-r:last-child{border:0;padding-bottom:0}.ct-r small{display:block;font-weight:600;font-size:14px;line-height:1.4;color:#5B5F80}' +
    '.ct-n{display:flex;align-items:center;gap:6px;flex:none}.ct-n button{all:unset;box-sizing:border-box;cursor:pointer;width:42px;height:42px;border-radius:50%;background:#FFF3C4;color:#33479C;text-align:center;font:800 24px/40px Nunito,sans-serif}.ct-n button:hover{background:#FFD84D}.ct-n b{min-width:34px;text-align:center;font:800 24px/1 "Baloo 2",Nunito,sans-serif;color:#1F2D6E}' +
    '.ct select{font:800 16px/1.3 Nunito,sans-serif;color:#22264A;background:#fff;border:2px solid #D8DCEF;border-radius:12px;padding:9px 10px;flex:none;max-width:170px}.ct input[type=checkbox]{width:26px;height:26px;flex:none;accent-color:#33479C;margin:0 8px}.ct :is(button,select,input):focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.ct-c{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.ct-c button{all:unset;box-sizing:border-box;cursor:pointer;font-weight:800;font-size:15.5px;padding:9px 16px;border-radius:999px;border:2px solid #33479C;background:#fff;color:#33479C}.ct-c button[aria-pressed=true]{background:#33479C;color:#fff}' +
    '.ct table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}.ct th{text-align:right;font-size:14px;color:#33479C;padding:6px;border-bottom:2px solid #F2E3A6;vertical-align:bottom}.ct td{text-align:right;padding:8px 6px;border-bottom:1px solid #f4ecd0;font-weight:700}.ct :is(th,td):nth-child(-n+2){text-align:left}.ct td b{font-size:17px;color:#1F2D6E}.ct td small{display:block;font-weight:600;font-size:13px;line-height:1.3;color:#5B5F80}.ct tr.t5 td:first-child{color:#C2410C}.ct td:first-child{font:800 19px/1 "Baloo 2",Nunito,sans-serif}.ct .bo{color:#8b8ea6}.ct .ln{color:#1A7538}.ct .xg{color:#B3261E}' +
    '.ct-g{color:#5B5F80;font-weight:600;font-size:14.5px;line-height:1.45;margin-top:10px!important}.ct-s{display:flex;flex-wrap:wrap;align-items:center;gap:10px}.ct-s .ok{all:unset;box-sizing:border-box;cursor:pointer;background:#33479C;color:#fff;font-weight:800;font-size:18px;padding:12px 28px;border-radius:999px}.ct-s .ve{all:unset;cursor:pointer;color:#33479C;font-weight:800;text-decoration:underline;text-underline-offset:3px;padding:10px 4px}.ct-s button:disabled{opacity:.5;cursor:default}.ct-m{flex:1 0 100%;font-weight:800;color:#1A7538}.ct-m.x{color:#B3261E}.ct-m:empty{display:none}' +
    '@media(max-width:900px){.ct-l{grid-template-columns:minmax(0,1fr)}}@media(max-width:480px){.ct-b{padding:14px 12px}.ct :is(th,td){padding-left:3px;padding-right:3px}.ct th{font-size:12.5px}.ct-n b{min-width:28px}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { if (c != null && c !== '') e.append(c.nodeType ? c : String(c)); }); return e; }
  function post(o, d) { return fetch(o.EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: o.u, pw: o.p }, d)) }).then(function (r) { return r.json(); }); }
  function dm(s) { return +s.slice(8, 10) + '/' + +s.slice(5, 7); }
  /* giống hệt bucCham_ trong assign/apps-script.gs, sửa thì sửa cả hai */
  var KK = [0, ''];   /* [điểm khích lệ, từ ngày]: máy chủ gửi về */
  function cham(viec, cachNgay) {
    var by = {}, dem = {}, du = {}, cap2 = {};
    var diem = function (x) {
      var c = cachNgay(x.d); if (!c) return x.loai === 'viet' ? 0 : 1; if (x.o === 'v') return c.dv; if (x.di * 100 + 1e-6 < c.pt) return 0;
      if (!x.giao && (x.so < c.cau || (c.cap && x.cap && x.cap < x.l))) return 0;
      var p = x.loai ? c[x.loai] : c.dw; return x.giao ? Math.max(c.dg, p) : p;   /* điểm chưa trừ */
    };
    var kk = function (x, c) { return KK[0] && c && x.d >= KK[1] && x.o !== 'v' && !x.ngo && x.di * 100 + 1e-6 < c.pt && (x.giao || !(x.so < c.cau || (c.cap && x.cap && x.cap < x.l))); };
    viec.forEach(function (x) { if ((x.loai === 'fl' || x.loai === 'fr') && cachNgay(x.d) && diem(x)) du[x.id + '|' + x.de + '|' + x.kn] = 1; });
    viec.forEach(function (x) {
      var b = by[x.id] || (by[x.id] = { t: 0, w: 0, v: 0, x: 0, bo: 0, ng: 0, s: 0, m: 0 }), c = cachNgay(x.d), p = diem(x), full = x.loai === 'fl' || x.loai === 'fr', k = x.id + '|' + x.d;
      if (c && p && !full && x.de && du[x.id + '|' + x.de + '|' + x.kn]) p = 0;
      if (c && p && c.max && x.o !== 'v' && !x.giao && !full) { dem[k] = (dem[k] || 0) + 1; if (dem[k] > c.max) p = 0; }
      if (!p && kk(x, c) && !(!full && x.de && du[x.id + '|' + x.de + '|' + x.kn])) {   /* điểm khích lệ: bài chưa đủ mức tính điểm */
        if (x.giao || !c.max || (dem[k + '|kk'] = (dem[k + '|kk'] || 0) + 1) <= c.max) { b.t += KK[0] * x.n; b.kk = (b.kk || 0) + 1; return; }
      }
      if (!p) { b.bo += x.n; return; }
      if (c && full) { var e = x.id + '|' + x.de, q = cap2[e] || (cap2[e] = {}); if (!q[x.kn]) q[x.kn] = p; if (q.L && q.R && !q.xong) { q.xong = 1; p = c.fb - (x.kn === 'L' ? q.R : q.L); } }
      if (c && x.ngo) { b.ng++; if (c.tru) p = Math.round(p * (100 - c.tru) / 100); }
      if (c && c.cao && x.hon && !x.ngo && x.di >= 0.9 - 1e-9 && x.d >= '2026-12-27') p += c.cao * x.hon;   /* thưởng bài cấp cao hơn */
      b.t += p * x.n; b[x.o] += x.n; if (x.o !== 'v') { b.s += x.di; b.m++; }
    });
    Object.keys(by).forEach(function (i) { var b = by[i]; b.tb = b.m ? b.s / b.m : 0; });
    return by;
  }
  function theo(L) { return function (d) { var c = null; L.forEach(function (x) { if (x.tu <= d) c = x.c; }); return c; }; }

  function mount(root, o) {
    if (root.__ct) return root.__ct();
    if (!document.getElementById('ct-css')) document.head.append(el('style', { id: 'ct-css' }, [KIEU]));
    var box = el('div', { class: 'ct' }), D = null, c = null, tu = 'tuan', xem = 'tuan', dang = false; root.append(box);

    function tai() {
      box.replaceChildren(el('p', { class: 'ct-g', role: 'status' }, ['Đang tải bài của các bé, khoảng 10 giây…']));
      return post(o, { type: 'buc_cd' }).then(function (j) {
        if (!j.ok) throw j.error || 0;
        D = j; D.viec = j.viec.map(function (x) { return { id: x[0], d: x[1], o: x[2], n: x[3], di: x[4], so: x[5], giao: x[6], cap: x[7], l: x[8], loai: x[9], de: x[10], kn: x[11], ngo: x[12], w: x[13] || x[1], hon: x[14] || 0, tu: x[15] || '' }; }); KK = j.kk || KK;
        var cuoi = D.cach[D.cach.length - 1]; c = Object.assign({}, CU, cuoi ? cuoi.c : D.dau); ve();
      }).catch(function (e) {
        var b = el('button', { type: 'button', class: 'pill solid', onclick: tai }, ['Thử lại']); D = null;
        box.replaceChildren(el('div', { class: 'ct-b' }, [el('p', { role: 'alert' }, [typeof e === 'string' && e ? e : 'Chưa tải được. Cô thử lại sau ít phút nhé.']), el('p', { style: 'margin-top:10px' }, [b])]));
      });
    }
    function hang(viec, L, k) {
      viec = viec.filter(function (x) { return x.w >= D.ky[k][0] && x.w <= D.ky[k][1]; }); var T = {}, by = {};
      /* tháng = cộng điểm từng tuần, giống bucTinh_ trên máy chủ */
      viec.forEach(function (x) { var t = /^tuan/.test(k) ? '' : x.tu; (T[t] = T[t] || []).push(x); });
      Object.keys(T).forEach(function (t) { var b = cham(T[t], theo(L)); Object.keys(b).forEach(function (i) { var o = by[i]; if (!o) { by[i] = b[i]; return; } for (var c in b[i]) o[c] = (o[c] || 0) + b[i][c]; o.tb = o.m ? o.s / o.m : 0; }); });
      return Object.keys(by).map(function (i) { return Object.assign(by[i], { id: i, k: D.be[i][0], l: D.be[i][1] }); })
        .sort(function (a, b) { return b.t - a.t || b.tb - a.tb || b.v - a.v || String(a.k).localeCompare(String(b.k)); });
    }
    function ngayTu(t) { return t === 'thang' ? D.nay.slice(0, 7) + '-01' : t === 'tuan' ? D.t2 : D.sau || cong7(D.t2); }
    function cong7(s) { var p = s.split('-'), d = new Date(Date.UTC(+p[0], p[1] - 1, +p[2] + 7)); return d.toISOString().slice(0, 10); }
    function so(k, ten, ghi) {
      var b = el('b', { 'aria-live': 'polite' }, [String(c[k])]), nut = function (d, t, a) { return el('button', { type: 'button', 'aria-label': a + ' điểm ' + ten.toLowerCase(), onclick: function () { c[k] = Math.max(0, Math.min(k === 'fb' ? 100 : 50, c[k] + d)); b.textContent = c[k]; veBang(); } }, [t]); };
      return el('div', { class: 'ct-r' }, [el('span', {}, [ten, el('small', {}, [ghi])]), el('span', { class: 'ct-n' }, [nut(-1, '−', 'Bớt'), b, nut(1, '+', 'Thêm')])]);
    }
    function chon(k, ten, ghi, L) {
      if (!L.some(function (x) { return x[0] === c[k]; })) L.push([c[k], String(c[k])]);
      var s = el('select', { onchange: function () { c[k] = +s.value; veBang(); } }, L.map(function (x) { return el('option', { value: x[0] }, [x[1]]); })); s.value = c[k];
      return el('label', { class: 'ct-r' }, [el('span', {}, [ten, el('small', {}, [ghi])]), s]);
    }
    function bat(k, ten, ghi) {
      var i = el('input', { type: 'checkbox', onchange: function () { c[k] = i.checked ? 1 : 0; veBang(); } }); i.checked = !!c[k];
      return el('label', { class: 'ct-r' }, [el('span', {}, [ten, el('small', {}, [ghi])]), i]);
    }
    function nhom(ten, L, giaTri, khi) {
      var g = el('div', { class: 'ct-c', role: 'group', 'aria-label': ten }, L.map(function (x) {
        return el('button', { type: 'button', 'aria-pressed': String(x[0] === giaTri), onclick: function (e) { [].forEach.call(g.children, function (b) { b.setAttribute('aria-pressed', String(b === e.currentTarget)); }); khi(x[0]); veBang(); } }, [x[1]]);
      })); return g;
    }
    var bang = el('div'), bao = el('p', { class: 'ct-m', role: 'status' });
    function veBang() {
      bao.textContent = '';
      var t = ngayTu(tu), moi = hang(D.viec, D.cach.filter(function (x) { return x.tu < t; }).concat([{ tu: t, c: c }]), xem), cu = {};
      hang(D.viec, D.cach, xem).forEach(function (x, i) { if (x.t) cu[x.id] = i + 1; });
      var L = moi.filter(function (x) { return x.t > 0; }).slice(0, 10);
      if (!L.length) { bang.replaceChildren(el('p', { class: 'ct-g' }, ['Chưa có bé nào được tính trong thời gian này.'])); return; }
      bang.replaceChildren(el('table', {}, [el('thead', {}, [el('tr', {}, ['Hạng', 'Bé', 'Video', 'Bài', 'Không tính', 'Điểm'].map(function (h) { return el('th', { scope: 'col' }, [h]); }))]),
        el('tbody', {}, L.map(function (x, i) {
          var h = i + 1, q = cu[x.id], doi = !q ? ['ln', 'mới lên'] : q > h ? ['ln', 'trước hạng ' + q] : q < h ? ['xg', 'trước hạng ' + q] : null;
          return el('tr', h <= 5 ? { class: 't5' } : {}, [el('td', {}, [h]), el('td', {}, [el('b', {}, [x.k]), el('small', {}, [x.l.split('·')[0].trim()]), doi ? el('small', { class: doi[0] }, [doi[1]]) : null]), el('td', {}, [x.v]), el('td', {}, [x.w + x.x]), el('td', { class: x.bo ? '' : 'bo' }, [x.bo]), el('td', {}, [el('b', {}, [x.t])])]);
        }))]), el('p', { class: 'ct-g' }, ['Từ ' + dm(D.ky[xem][0]) + ' đến ' + dm(D.ky[xem][1]) + '. Mười bé đầu có hạng trên web. ' + (t > D.ky[xem][1] ? 'Cách tính này bắt đầu từ ' + dm(t) + ' nên thời gian này chưa đổi.' : t > D.ky[xem][0] ? 'Bài trước ngày ' + dm(t) + ' vẫn tính theo cách trước đó.' : '')]));
    }
    function luu(q) {
      if (dang) return; dang = true; bao.className = 'ct-m'; bao.textContent = 'Đang lưu…';
      post(o, { type: 'buc_luu', tu: tu, c: q }).then(function (j) {
        if (!j.ok) throw j.error || 0;
        D.cach = j.cach; if (!q) c = Object.assign({}, CU); ve(); bao.className = 'ct-m'; bao.textContent = '✓ Đã lưu. Bục trên trang học sinh đổi theo sau khoảng 2 phút.';
      }).catch(function (e) { bao.className = 'ct-m x'; bao.textContent = typeof e === 'string' && e ? e : 'Chưa lưu được. Cô thử lại nhé.'; }).then(function () { dang = false; });
    }
    function dangDung() {
      var d = theo(D.cach)(D.nay), sau = D.cach.filter(function (x) { return x.tu > D.nay; })[0];
      return (d ? 'Đang áp dụng: video ' + d.dv + ' điểm, worksheet ' + d.dw + ' điểm, bài cô giao ' + d.dg + ' điểm, đủ cả đề Cambridge ' + d.fb + ' điểm.' : 'Đang áp dụng: mỗi bài và mỗi video đều 1 điểm.') + (sau ? ' Cách mới đã lưu, bắt đầu từ ' + dm(sau.tu) + '.' : '');
    }
    function ve() {
      var ve0 = el('button', { type: 'button', class: 've', onclick: function () { luu(null); } }, ['Về cách cũ (mỗi bài 1 điểm)']); ve0.disabled = !theo(D.cach)('9999-12-31');
      box.replaceChildren(el('div', { class: 'ct-top' }, [el('img', { src: BOO + 'trophy.png', alt: '' }), el('div', {}, [el('h2', {}, ['Cách tính vinh danh']), el('p', {}, ['Chỉ tài khoản Tổng thấy trang này. ' + dangDung()])])]),
        el('div', { class: 'ct-l' }, [el('div', {}, [
          el('section', { class: 'ct-b' }, [el('h3', {}, ['Điểm mỗi bài']), so('dv', 'Video', 'Mỗi video bé đã nộp'), so('dw', 'Worksheet theo lịch lớp', 'Mỗi bài trong các Day'), so('dg', 'Bài cô giao', 'Mỗi bài mở từ link cô giao'), so('viet', 'Bài writing', 'Mỗi bài viết bé đã gửi cho giáo viên')]),
          el('section', { class: 'ct-b' }, [el('h3', {}, ['Điểm web Cambridge']), so('fl', 'Đủ kĩ năng Listening', 'Làm hết phần Listening của một đề thi thử'), so('fr', 'Đủ kĩ năng Reading', 'Làm hết phần Reading của một đề thi thử'), so('fb', 'Đủ cả đề', 'Tổng điểm khi làm đủ Listening và Reading của cùng một đề'),
            so('doc', 'Part đọc dài', 'Movers, Flyers: Part 3, 5. KET: Part 2, 3. PET: Part 2, 3, 4'), so('ngan', 'Part ngắn', 'Use of English và các part còn lại, kể cả Listening từng part')]),
          el('section', { class: 'ct-b' }, [el('h3', {}, ['Bài nào được tính']),
            chon('pt', 'Đúng ít nhất', KK[0] ? 'Bài dưới mức này được ' + String(KK[0]).replace('.', ',') + ' điểm khích lệ' : 'Bài dưới mức này không có điểm', [[0, 'Không cần'], [50, '50%'], [60, '60%'], [70, '70%'], [80, '80%'], [90, '90%']]),
            bat('cap', 'Tự luyện đúng cấp độ của lớp', 'Bé Movers làm đề Starters thì không có điểm'),
            chon('cao', 'Thưởng bài cấp cao hơn', 'Đúng từ 90%. Hơn từ 2 cấp thì thưởng gấp đôi. Tính từ 27/12', [[0, 'Không thưởng'], [1, '+1 mỗi cấp'], [2, '+2 mỗi cấp'], [3, '+3 mỗi cấp']]),
            chon('cau', 'Tự luyện có ít nhất', 'Bài ngắn hơn không có điểm', [[0, 'Không cần'], [5, '5 câu'], [6, '6 câu'], [8, '8 câu'], [10, '10 câu'], [15, '15 câu']]),
            chon('max', 'Tự luyện tính mỗi ngày', 'Không tính các đề làm đủ kĩ năng', [[0, 'Không giới hạn'], [3, '3 bài'], [5, '5 bài'], [10, '10 bài'], [15, '15 bài']]),
            chon('tru', 'Trừ điểm bài bất thường', 'Làm nhanh quá, hoặc tự luyện lần đầu dưới 50% mà lần 2 đúng hết', [[0, 'Không trừ'], [50, 'Trừ 50%'], [70, 'Trừ 70%'], [100, 'Trừ hết']]),
            bat('hien', 'Hiện tổng điểm trên bục', 'Tắt thì bục chỉ hiện tên và thứ hạng')])]),
        el('div', {}, [
          el('section', { class: 'ct-b' }, [el('h3', {}, ['Xem thử thứ hạng']), nhom('Thời gian xem thử', [['tuan', 'Tuần này'], ['tuanT', 'Tuần trước'], ['thang', 'Tháng này']], xem, function (v) { xem = v; }), bang]),
          el('section', { class: 'ct-b' }, [el('h3', {}, ['Áp dụng từ']), nhom('Áp dụng từ', [['tuan', 'Đầu tuần này, ' + dm(D.t2)], ['thang', 'Đầu tháng này, 1/' + +D.nay.slice(5, 7)], ['sau', 'Tuần sau, ' + dm(ngayTu('sau'))]], tu, function (v) { tu = v; }),
            el('div', { class: 'ct-s' }, [el('button', { type: 'button', class: 'ok', onclick: function () { luu(c); } }, ['Lưu cách tính']), ve0, bao])])])]));
      veBang();
    }
    root.__ct = tai; return tai();
  }
  window.PKCT = { mount: mount, cham: cham };
})();
