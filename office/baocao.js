/* 📋 Báo cáo giáo viên 2027. Dữ liệu: assign/apps-script.gs (type bc, bc_luu, bc_ph, bc_tl, bc_dem).
   PKBC.mount(root, { EP, u, p }): tài khoản Tổng thấy mọi giáo viên, sửa ô nào thì ô đó giữ số sửa, bấm Done là trang giáo viên đổi theo;
   giáo viên chỉ xem báo cáo của mình và gửi phản hồi.
   PKBC.dem(o, cb): số phản hồi chưa xử lý (tài khoản Tổng), để hiện trên menu. */
(function () {
  var COT = [['lop', 'Số lớp'], ['siso', 'Sĩ số TB'], ['nghi', 'Ngày nghỉ'], ['tre', 'Đi trễ'], ['pnx', 'Phiếu nhận xét'], ['hd', 'Hoạt động trung tâm']];
  var SO = { lop: 1, siso: 1, nghi: 1, tre: 1 }, TEN = { giai: 'Học sinh đạt giải', khac: 'Mục khác' }; COT.forEach(function (c) { TEN[c[0]] = c[1]; });
  var GHI = 'Dữ liệu tự động cập nhật vì vậy có thể sai sót so với thực tế, giáo viên phản hồi ở đây nhé.';
  var BOO = new URL('../theme/boo/', document.currentScript.src).href;
  /* tên cô → màu nền, màu chữ, mascot */
  var CO = ['Ms. Trang', 'Ms. Phương Anh', 'Ms. Trâm', 'Ms. Lan', 'Ms. Nguyệt', 'Ms. Phương', 'Ms. Giang'];
  var MAU = [['#FFDCE8', '#B0134F', 'love'], ['#D9ECFF', '#145DB0', 'listen'], ['#DBF5E0', '#1A7538', 'fox'], ['#FFE07A', '#33479C', 'colour'], ['#E8DEFF', '#5630A8', 'cheer'], ['#FFE0CC', '#A63D08', 'pet'], ['#D3F3F0', '#00635A', 'hearteyes']];
  var KIEU = '.bc{padding-top:18px;color:#22264A}.bc-top{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;margin-bottom:14px}.bc-top img{width:84px;height:78px;object-fit:contain}.bc-top>div{flex:1 1 260px}.bc h2{font-size:30px;line-height:1.15}.bc h3{font-size:23px;margin:26px 0 10px}.bc-m{margin:2px 0 0;color:#5B5F80;font-weight:700;font-size:15.5px}' +
    '.bc-chip{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}.bc-chip button{all:unset;box-sizing:border-box;cursor:pointer;font-weight:800;font-size:15.5px;padding:8px 16px;border-radius:999px;border:2px solid #33479C;background:#fff;color:#33479C}.bc-chip button[aria-pressed=true]{background:#33479C;color:#fff}.bc-chip button.d:after{content:" ●";color:#F7921D}.bc button:focus-visible,.bc input:focus-visible,.bc textarea:focus-visible,.bc select:focus-visible{outline:3px solid #F7921D;outline-offset:1px}' +
    '.bc-box{background:#fff;border:2px solid #F2E3A6;border-radius:22px;padding:10px 14px}.bc table{width:100%;border-collapse:collapse}.bc th{text-align:left;font-weight:800;font-size:15px;color:#33479C;padding:8px;border-bottom:2px solid #F2E3A6;vertical-align:bottom}.bc td{padding:8px;border-bottom:1px solid #f4ecd0;vertical-align:top;font-weight:700;font-size:16px}.bc tbody tr:last-child td{border-bottom:0}.bc td:first-child{white-space:nowrap;font-weight:800;color:#33479C}' +
    '.bc :is(td,.bc-ct) small{display:block;font-size:14px;line-height:1.4;color:#5B5F80;font-weight:600;margin-top:3px;white-space:pre-line}.bc-n{font:800 20px/1.2 "Baloo 2",Nunito,sans-serif}.bc-tx{white-space:pre-line}.bc-x{color:#B3261E}.bc-0{color:#8b8ea6;font-weight:600}.bc-dk{display:inline-block;background:#FFE9B8;color:#6b4700;border-radius:999px;padding:1px 9px;font:800 13px/1.5 Nunito,sans-serif;white-space:nowrap}' +
    '.bc input,.bc textarea,.bc select{box-sizing:border-box;font:700 16px/1.4 Nunito,sans-serif;color:#22264A;background:#fff;border:2px solid #D8DCEF;border-radius:12px;padding:7px 10px;width:100%;-webkit-user-select:text;user-select:text}.bc textarea{resize:vertical;display:block;min-height:42px;field-sizing:content}.bc input.n{width:78px;text-align:center;font-weight:800;font-size:17px}.bc .s{border-color:#F0B429;background:#FFF8E1}.bc .m{border-color:#33479C;background:#EAF0FF}' +
    '.bc-l{all:unset;cursor:pointer;display:block;margin-top:4px;font-weight:800;font-size:14px;color:#33479C;text-decoration:underline;text-underline-offset:2px}.bc-hd{min-width:210px}.bc-px{min-width:200px}' +
    '.bc-bar{position:sticky;bottom:12px;z-index:6;display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;background:#33479C;color:#fff;border-radius:20px;padding:10px 16px;margin-top:16px;font-weight:800;box-shadow:0 8px 24px #1f2d6e44}.bc-bar span{flex:1 1 180px}.bc-bar button{all:unset;box-sizing:border-box;cursor:pointer;font-weight:800;padding:9px 20px;border-radius:999px;border:2px solid #fff}.bc-bar .ok{background:#FFD204;border-color:#FFD204;color:#22264A;font-size:18px;padding:9px 30px}.bc-bar button:disabled{opacity:.6;cursor:default}' +
    '.bc-note{background:#FFF1C2;border-radius:16px;padding:10px 16px;font-weight:800;margin:0 0 12px}.bc-f{display:grid;grid-template-columns:1fr 1fr;gap:10px}.bc-f textarea{grid-column:1/-1;min-height:96px}.bc-f label{font-weight:800;font-size:15px}.bc-f label>*{margin-top:4px}.bc-f .w{grid-column:1/-1}.bc-go{margin-top:12px}.bc-er{color:#B3261E;font-weight:800;margin:8px 0 0}.bc-er:empty{display:none}' +
    '.bc-p{background:#fff;border:2px solid #F2E3A6;border-radius:20px;padding:12px 16px;margin:0 0 12px}.bc-p.x{border-color:#F0B429}.bc-p h4{margin:0;font:800 17px/1.35 Nunito,sans-serif;color:#33479C}.bc-p p{margin:4px 0 0;white-space:pre-line;font-weight:600}.bc-p .t{background:#E7F6EA;border-radius:12px;padding:7px 12px;margin-top:8px}.bc-p .r{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;align-items:flex-start}.bc-p .r textarea{flex:1 1 260px;width:auto}.bc .pill{width:auto}' +
    '@media(max-width:1290px){.bc-bar{margin-left:44px}}@media(max-width:820px){.bc thead{display:none}.bc table,.bc tbody,.bc tr,.bc td{display:block;width:auto}.bc tbody tr{padding:8px 0 12px;border-bottom:2px solid #F2E3A6}.bc tbody tr:last-child{border-bottom:0}.bc td{border:0;padding:5px 2px;display:grid;grid-template-columns:128px minmax(0,1fr);gap:8px;align-items:start}.bc td:before{content:attr(data-l);font-weight:800;font-size:15px;color:#5B5F80;padding-top:2px}.bc td:first-child{display:block;font:800 21px/1.3 "Baloo 2",Nunito,sans-serif}.bc td:first-child:before{content:none}.bc-hd,.bc-px{min-width:0}.bc h2{font-size:26px}.bc-top img{width:64px;height:60px}.bc-k{grid-template-columns:1fr 1fr;gap:8px}.bc-k div{padding:8px 12px}.bc-k b{font-size:26px}}@media(max-width:480px){.bc-f{grid-template-columns:1fr}}';
  KIEU += '.bc-2{padding:12px}.bc-sc{overflow-x:auto}.bc table.bc-12{display:table;border-collapse:separate;border-spacing:0;min-width:900px}.bc .bc-12 thead{display:table-header-group}.bc .bc-12 tbody{display:table-row-group}.bc .bc-12 tr{display:table-row}.bc .bc-12 :is(td,th){display:table-cell;text-align:center;padding:9px 4px;border-bottom:1px solid #f4ecd0;vertical-align:middle;font-size:16px;white-space:nowrap}.bc .bc-12 td:before{content:none}.bc .bc-12 td:first-child{font:inherit}.bc .bc-12 tbody th,.bc .bc-12 thead th:first-child{text-align:left;position:sticky;left:0;background:#fff;padding-right:12px;color:#33479C}.bc .bc-12 td{font-weight:800;cursor:pointer}.bc .bc-12 .on{background:#FFF1C2}.bc .bc-12 .nam{background:#EAF0FF;color:#33479C;cursor:default;padding:0 10px}.bc-12 button{all:unset;box-sizing:border-box;cursor:pointer;width:44px;height:36px;line-height:36px;border-radius:12px;font-weight:800;color:#33479C}.bc-12 button[aria-pressed=true]{background:#FFD204;color:#22264A}.bc-ok{color:#1B7F3B}.bc h4{font:800 21px/1.3 "Baloo 2",Nunito,sans-serif;color:#33479C;margin:16px 6px 6px}.bc-ct{display:grid;grid-template-columns:repeat(auto-fit,minmax(158px,1fr));gap:12px;background:#FFF9DE;border-radius:16px;padding:12px}.bc-ct>div>span:first-child{display:block;font-weight:800;font-size:15px;color:#5B5F80;margin-bottom:4px}' +
    '.bc-the{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:18px 16px;margin-top:6px}.bc-the>button{all:unset;box-sizing:border-box;cursor:pointer;background:#fff;border:3px solid var(--n);border-radius:30px;padding:0 0 12px;color:#22264A;overflow:hidden;transition:transform .15s}.bc-the>button:hover{transform:translateY(-4px) rotate(-.5deg)}.bc-the>button:hover .dau img{transform:translateY(-3px) rotate(6deg)}' +
    '.bc-the .dau{background:var(--n);display:flex;align-items:flex-end;gap:8px;min-height:92px;padding:10px 12px 0 18px}.bc-the .dau h4{flex:1;margin:0;align-self:center;font-size:24px;line-height:1.15;color:var(--d)}.bc-the .dau .bc-dk{align-self:center;background:#fff;color:var(--d)}.bc-the .dau img{width:84px;height:82px;object-fit:contain;object-position:bottom;transition:transform .2s;flex:none}' +
    '.bc .to{display:grid;grid-template-columns:1fr 1fr;gap:10px}.bc .to>div{text-align:center;border-radius:20px;padding:6px 6px 9px;font-weight:700;font-size:14.5px}.bc .to b{display:block;font:800 34px/1.1 "Baloo 2",Nunito,sans-serif;color:var(--d)}.bc-the .to{margin:14px 14px 8px}.bc-the .to>div{background:color-mix(in srgb,var(--n) 45%,#fff)}' +
    '.bc-the p,.bc-to p{display:flex;align-items:center;gap:7px;margin:0;padding:5px 12px;font-weight:700;font-size:15.5px;letter-spacing:-.1px}.bc-the p span,.bc-to p span{flex:1;text-align:left}.bc-the p i,.bc-to p i{font-style:normal;font-size:16px;width:28px;height:28px;line-height:28px;text-align:center;border-radius:50%;background:color-mix(in srgb,var(--n) 55%,#fff);flex:none}.bc-the p b,.bc-to p b{border-radius:999px;padding:2px 9px;font-weight:800;white-space:nowrap;background:#F1F3FB;color:#22264A}.bc p b.ok{background:#DDF5E3;color:#17652F}.bc p b.x{background:#FFE3D3;color:#A3360A}.bc p b.o{background:none;color:#74779A;font-weight:700;padding-right:0}' +
    '.bc-to{display:flex;flex-wrap:wrap;align-items:center;gap:14px 24px;background:var(--n);border-radius:34px;padding:18px 24px;margin:0 0 18px}.bc-to>img{width:138px;height:134px;object-fit:contain;animation:bob 3s ease-in-out infinite}.bc-to .ten{flex:1 1 280px}.bc-to h4{margin:0 10px 10px 0;font-size:32px;line-height:1.1;display:inline-block;color:var(--d)}.bc-to .bc-dk{background:#fff;color:var(--d);vertical-align:6px}.bc-to .to>div{background:#fff}.bc-to .to b{font-size:42px}.bc-to .ds{flex:1 1 320px;background:#fff;border-radius:24px;padding:8px 2px}' +
    '.bc-2{border-color:var(--n)!important;border-width:3px!important;border-radius:28px!important}.bc .bc-12 :is(tbody th,thead th,thead th button){color:var(--d)!important}.bc .bc-12 button[aria-pressed=true]{background:var(--d);color:#fff!important}.bc .bc-12 .on{background:var(--n)}.bc .bc-12 .nam{background:color-mix(in srgb,var(--n) 40%,#fff);color:var(--d)}.bc-2 h4{color:var(--d)}.bc-2 .bc-ct{background:color-mix(in srgb,var(--n) 45%,#fff);border-radius:22px}.bc .bc-12 tr:last-child :is(th,td){border-bottom:0}' +
    '.bc h3{display:flex;align-items:center;gap:10px}.bc h3 img{width:58px;height:54px;object-fit:contain}@media(prefers-reduced-motion:reduce){.bc-to>img,.bc-the>button,.bc-the .dau img{animation:none;transition:none}}@media(max-width:560px){.bc-ct{grid-template-columns:1fr 1fr}.bc-the{grid-template-columns:1fr}.bc-to{padding:14px;gap:10px 12px;border-radius:28px}.bc-to>img{width:84px;height:82px}.bc-to .ten{flex:1 1 180px}.bc-to h4{font-size:27px;margin-bottom:0}.bc-to .to{gap:8px}.bc-to .to b{font-size:34px}.bc-to .ds{flex-basis:100%}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { if (c != null && c !== '') e.append(c.nodeType ? c : String(c)); }); return e; }
  function so(n) { return String(Math.round(n * 100) / 100).replace('.', ','); }
  function dm(s) { var p = String(s || '').slice(0, 10).split('-'); return p.length === 3 ? +p[2] + '/' + +p[1] : ''; }
  function post(o, d) { return fetch(o.EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: o.u, pw: o.p }, d)) }).then(function (r) { return r.json(); }); }
  function loi(e) { return (e && e.error) || 'Mạng đang chậm. Thử lại nhé.'; }

  function mount(root, o) {
    if (root.__bc) return root.__bc.lai();
    if (!document.getElementById('bc-css')) document.head.append(el('style', { id: 'bc-css' }, [KIEU]));
    var box = el('div', { class: 'bc' }), D = null, chon = '', nhap = {}, dang = false; root.append(box);   /* nhap[cô][mục|tháng] = nội dung đang sửa, null = về số tự động */

    function tai(im) {
      if (!im) box.replaceChildren(el('p', { class: 'bc-m', role: 'status' }, ['Đang tải báo cáo…']));
      return post(o, { type: 'bc' }).then(function (j) { if (!j.ok) throw j; D = j; if (!im || !dangSua()) ve(); }).catch(function (e) {
        if (im && D) return; var b = el('button', { class: 'pill', type: 'button' }, ['Tải lại']); b.onclick = function () { tai(); }; box.replaceChildren(el('p', { class: 'bc-er' }, ['Chưa mở được báo cáo. ' + loi(e)]), b);
      });
    }
    function dangSua() { return Object.keys(nhap).some(function (g) { return Object.keys(nhap[g]).length; }) || [].some.call(box.querySelectorAll('.bc-p textarea,.bc-f textarea'), function (t) { return t.value; }); }
    function cua(g) { return D.gv.filter(function (x) { return x.gv === g; })[0]; }
    /* trung bình các tháng có số; năm chưa bắt đầu thì lấy số dự kiến của tháng 1 */
    function tk(x, muc) {
      var v = [], t = 0; for (var i = 1; i <= 12; i++) { var c = x.o[muc + '|' + i]; if (c && typeof c.v === 'number') { v.push(c.v); t += c.v; } }
      return { n: v.length, tong: t, tb: v.length ? t / v.length : null };
    }
    function hs(x) { return String((x.o['giai|0'] || {}).v || '').split('\n').filter(function (s) { return s.trim(); }); }
    function dk() { return D.dk ? el('span', { class: 'bc-dk' }, ['dự kiến']) : null; }
    function phieu(x) { var ok = 0, xau = 0; for (var i = 1; i <= 12; i++) { var c = x.o['pnx|' + i]; if (c && c.v) c.xau ? xau++ : ok++; } return { ok: ok, xau: xau }; }
    function thamGia(x) { var n = 0; for (var i = 1; i <= 12; i++) if ((x.o['hd|' + i] || {}).v) n++; return n; }

    function ve() {
      box.replaceChildren(el('div', { class: 'bc-top' }, [el('img', { src: BOO + 'report.png', alt: '' }), el('div', {}, [el('h2', {}, ['Báo cáo giáo viên ' + D.nam]),
        el('p', { class: 'bc-m' }, [D.dk ? 'Số liệu tính từ 1/1/' + D.nam + '. Tháng 1 đang là số dự kiến theo lịch đã xếp.' : D.vp ? chon ? 'Bấm vào tháng để xem và chỉnh sửa.' : 'Bấm vào thẻ của cô để xem 12 tháng và chỉnh sửa.' : 'Số liệu tự cập nhật đến ' + dm(D.nay) + '.'])])]));
      if (D.loi.length) box.append(el('p', { class: 'bc-er', style: 'margin:0 0 12px' }, ['Chưa đọc được: ' + D.loi.join(', ') + '. Các mục còn lại vẫn đúng.']));
      if (!D.vp) { var x = D.gv[0]; if (x) { tom(x); bang(x, false); } ganPh(); return; }
      var chip = el('div', { class: 'bc-chip', role: 'group', 'aria-label': 'Chọn giáo viên' }); [''].concat(D.gv.map(function (g) { return g.gv; })).forEach(function (g) {
        var b = el('button', { type: 'button', 'aria-pressed': String(g === chon), class: g && nhap[g] && Object.keys(nhap[g]).length ? 'd' : '' }, [g || 'Tất cả giáo viên']); b.onclick = function () { chon = g; ve(); }; chip.append(b);
      });
      box.append(chip); if (chon && cua(chon)) { tom(cua(chon)); bang(cua(chon), true); } else tatCa(); ganPh(); nguon();
    }
    /* mỗi cô một màu và một bạn Boo riêng, giống nhau trên Dashboard và trang giáo viên */
    function mau(g) { var i = CO.indexOf(g); if (i < 0) i = D.gv.map(function (x) { return x.gv; }).indexOf(g); return MAU[Math.max(0, i) % MAU.length]; }
    function so2(x) {
      var L = tk(x, 'lop'), S = tk(x, 'siso'); return el('div', { class: 'to' }, [el('div', {}, [el('b', {}, [L.n ? so(L.tb) : '–']), 'lớp trung bình']), el('div', {}, [el('b', {}, [S.n ? so(S.tb) : '–']), 'bé mỗi lớp'])]);
    }
    function dong(x) {
      var N = tk(x, 'nghi'), T = tk(x, 'tre'), p = phieu(x), h = thamGia(x), g = hs(x).length, C = 'chưa có';
      return [['🌴', 'Ngày nghỉ', N.n ? so(N.tong) + ' ngày' : C, !N.n ? 'o' : N.tong ? '' : 'ok'], ['⏰', 'Đi trễ', T.n ? so(T.tong) + ' lần' : C, !T.n ? 'o' : T.tong ? '' : 'ok'], ['📝', 'Phiếu nhận xét', p.ok + p.xau ? (p.xau ? p.xau + ' tháng trễ' : 'Đúng hạn') : C, p.ok + p.xau ? (p.xau ? 'x' : 'ok') : 'o'], ['🎈', 'Hoạt động', h ? h + ' tháng' : C, h ? '' : 'o'], ['🏆', 'Học sinh đạt giải', g ? g + ' bé' : C, g ? 'ok' : 'o']].map(function (d) {
        return el('p', {}, [el('i', { 'aria-hidden': 'true' }, [d[0]]), el('span', {}, [d[1]]), el('b', { class: d[3] }, [d[2]])]);
      });
    }
    /* thẻ từng cô: bấm vào để xem 12 tháng và chỉnh sửa */
    function tatCa() {
      box.append(el('div', { class: 'bc-the' }, D.gv.map(function (x) {
        var m = mau(x.gv); return el('button', { type: 'button', style: '--n:' + m[0] + ';--d:' + m[1], onclick: function () { chon = x.gv; ve(); scrollTo(0, 0); } }, [el('div', { class: 'dau' }, [el('h4', {}, [x.gv]), D.dk && tk(x, 'lop').n ? dk() : null, el('img', { src: BOO + m[2] + '.png', alt: '' })]), so2(x)].concat(dong(x)));
      })));
    }
    /* thẻ lớn của một cô */
    function tom(x) {
      var m = mau(x.gv); box.style.setProperty('--n', m[0]); box.style.setProperty('--d', m[1]);
      box.append(el('section', { class: 'bc-to' }, [el('img', { src: BOO + m[2] + '.png', alt: '' }), el('div', { class: 'ten' }, [el('h4', {}, [x.gv]), D.dk && tk(x, 'lop').n ? dk() : null, so2(x)]), el('div', { class: 'ds' }, dong(x))]));
    }
    /* bảng 12 tháng như file 2026 (mục là dòng, tháng là cột); bấm một tháng thì chi tiết và ô sửa nằm ngay dưới */
    function toiThang(x) { var t = 1; for (var i = 1; i <= 12; i++) if (D.nam + '-' + ('0' + i).slice(-2) <= D.nay.slice(0, 7)) t = i; return t; }
    function gon(c, muc) {
      if (!c || c.v === '') return el('span', { class: 'bc-0' }, ['–']); if (SO[muc]) return so(c.v);
      if (muc === 'pnx') return el('span', { class: c.xau ? 'bc-x' : 'bc-ok', title: c.v }, [c.xau ? 'Trễ ' + c.xau : '✓']);
      return el('span', { class: 'bc-ok', title: c.v }, [/^đầy đủ/i.test(c.v) ? '✓' : '✎']);
    }
    var thg = 0;
    function bang(x, sua) {
      if (!thg) thg = toiThang(x); var bar = sua ? thanh(x) : null, w = el('div'), nut = [];
      var tb = el('table', { class: 'bc-12' }, [el('thead', {}, [el('tr', {}, [el('th', {}, [''])].concat(Array.apply(null, Array(12)).map(function (_, i) { var b = el('button', { type: 'button', 'aria-label': 'Tháng ' + (i + 1), onclick: function () { thg = i + 1; ct(); } }, ['T' + (i + 1)]); nut.push(b); return el('th', { scope: 'col' }, [b]); }), el('th', { scope: 'col' }, ['Cả năm'])))]),
        el('tbody', {}, COT.map(function (c) {
          var t = tk(x, c[0]), p = phieu(x), nam = c[0] === 'pnx' ? (p.ok + p.xau ? p.ok + '/' + (p.ok + p.xau) + ' đúng hạn' : '–') : c[0] === 'hd' ? (thamGia(x) || '–') + (thamGia(x) ? ' tháng' : '') : !t.n ? '–' : c[0] === 'nghi' || c[0] === 'tre' ? so(t.tong) + ' ngày' : 'TB ' + so(t.tb), r = [el('th', { scope: 'row' }, [c[1]])];
          for (var i = 1; i <= 12; i++) (function (i) { r.push(el('td', { 'data-t': i, onclick: function () { thg = i; ct(); } }, [gon(x.o[c[0] + '|' + i], c[0])])); })(i);
          return el('tr', {}, r.concat(el('td', { class: 'nam' }, [nam])));
        }))]);
      function ct() {
        nut.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i + 1 === thg)); }); [].forEach.call(tb.querySelectorAll('td[data-t]'), function (d) { d.classList.toggle('on', +d.getAttribute('data-t') === thg); });
        w.replaceChildren(el('h4', {}, ['Tháng ' + thg, D.dk && thg === 1 ? ' ' : null, D.dk && thg === 1 ? dk() : null]), el('div', { class: 'bc-ct' }, COT.map(function (c) { return el('div', {}, [el('span', {}, [c[1]])].concat(sua ? [oSua(x, c[0], thg, bar.dem)] : xem(x.o[c[0] + '|' + thg], c[0]))); })));
      }
      var cuon = el('div', { class: 'bc-sc' }, [tb]); ct(); setTimeout(function () { cuon.scrollLeft += nut[thg - 1].getBoundingClientRect().right - cuon.getBoundingClientRect().right + 8; }, 0); box.append(el('div', { class: 'bc-box bc-2' }, [cuon, w]), el('h3', {}, [el('img', { src: BOO + 'trophy.png', alt: '' }), 'Học sinh đạt giải']));
      if (sua) box.append(el('div', { class: 'bc-box' }, [oSua(x, 'giai', 0, bar.dem)]), bar.el); else box.append(el('div', { class: 'bc-box' }, [el('p', { class: 'bc-tx', style: 'margin:4px 0;font-weight:700' }, [hs(x).join('\n') || 'Chưa có học sinh nào được ghi.'])]));
    }
    function lopCt(c) { return Array.isArray(c.ct) ? c.ct.map(function (l) { return l[0] + (l[1] ? ' (' + l[1] + ')' : ''); }).join('\n') : c.ct || ''; }
    function xem(c, muc) {
      if (!c || c.v === '') return [el('span', { class: 'bc-0' }, ['–'])];
      return [el('div', {}, [el('div', { class: SO[muc] ? 'bc-n' : 'bc-tx' + (c.xau ? ' bc-x' : '') }, [SO[muc] ? so(c.v) : c.v]), lopCt(c) ? el('small', {}, [lopCt(c)]) : null])];
    }
    function oSua(x, muc, thang, dem) {
      var k = muc + '|' + thang, c = x.o[k] || { v: '' }, M = nhap[x.gv] = nhap[x.gv] || {}, chu = function (v) { return v == null ? '' : SO[muc] ? (v === '' ? '' : so(v)) : String(v); };
      var goc = c.sua ? c.goc : c.v, i = SO[muc] ? el('input', { class: 'n', inputmode: 'decimal', autocomplete: 'off', maxlength: 6 }) : el('textarea', { rows: muc === 'giai' ? 4 : 1, maxlength: muc === 'giai' ? 5000 : 500 }), w = el('div', {}, [i]), duoi = el('div'); w.append(duoi);
      i.setAttribute('aria-label', TEN[muc] + (thang ? ' tháng ' + thang : '')); if (muc === 'giai') i.placeholder = 'Mỗi dòng một bé. Ví dụ: Nguyễn An (Tom) – Starters 15/15 khiên';
      function sau() {
        var co = k in M, tay = !co && c.sua && goc != null; i.classList.toggle('m', co); i.classList.toggle('s', !!tay); duoi.replaceChildren();
        if (tay) duoi.append(el('small', {}, ['Đã sửa tay']));
        if ((co ? M[k] !== null : c.sua) && goc != null && goc !== '') duoi.append(el('button', { type: 'button', class: 'bc-l', onclick: function () { if (c.sua) M[k] = null; else delete M[k]; i.value = chu(goc); cao(); sau(); } }, ['↺ Số tự động' + (SO[muc] ? ': ' + so(goc) : '')]));
        if (muc === 'hd' && !i.value) duoi.append(el('button', { type: 'button', class: 'bc-l', onclick: function () { i.value = 'Đầy đủ'; i.oninput(); } }, ['✓ Đầy đủ']));
        if (lopCt(c)) duoi.append(el('small', {}, [lopCt(c)])); dem();
      }
      function cao() { if (i.tagName === 'TEXTAREA' && !(window.CSS && CSS.supports('field-sizing', 'content'))) setTimeout(function () { i.style.height = 'auto'; i.style.height = i.scrollHeight + 4 + 'px'; }, 0); }
      i.value = k in M ? (M[k] === null ? chu(goc) : M[k]) : chu(c.v);
      i.oninput = function () {
        var v = i.value; if (v.trim() === chu(c.v).trim()) delete M[k]; else M[k] = !v.trim() && (goc == null || goc === '') ? null : v; cao(); sau();
      };
      sau(); cao(); return w;
    }
    function thanh(x) {
      var t = el('span', { role: 'status' }), bo = el('button', { type: 'button' }, ['Bỏ sửa']), ok = el('button', { type: 'button', class: 'ok' }, ['Done']), e = el('div', { class: 'bc-bar', hidden: '' }, [t, bo, ok]);
      var dem = function () { var n = Object.keys(nhap[x.gv] || {}).length; e.style.display = n ? '' : 'none'; e.hidden = !n; t.textContent = 'Đã sửa ' + n + ' ô của ' + x.gv + '. Bấm Done để trang của cô cập nhật.'; };
      bo.onclick = function () { nhap[x.gv] = {}; ve(); };
      ok.onclick = function () {
        if (dang) return; dang = true; ok.disabled = bo.disabled = true; t.textContent = 'Đang lưu…'; var M = Object.assign({}, nhap[x.gv]), ds = Object.keys(M);
        post(o, { type: 'bc_luu', nam: D.nam, co: x.gv, sua: ds.map(function (k) { var a = k.split('|'); return { muc: a[0], thang: +a[1], v: M[k] }; }) }).then(function (j) {
          if (!j.ok) throw j; ds.forEach(function (k) { if (nhap[x.gv][k] === M[k]) delete nhap[x.gv][k]; });
          return post(o, { type: 'bc' }).then(function (y) { if (y.ok) D = y; dang = false; ve(); bao('✓ Đã lưu. Trang của ' + x.gv + ' đã cập nhật.'); });
        }).catch(function (er) { dang = false; ok.disabled = bo.disabled = false; dem(); if (!Object.keys(nhap[x.gv]).length) return tai(); t.textContent = 'Chưa lưu được. ' + loi(er); });
      };
      return { el: e, dem: dem };
    }
    function bao(s) { var b = el('div', { class: 'bc-bar', role: 'status', style: 'background:#1B7F3B' }, [el('span', {}, [s])]); box.append(b); setTimeout(function () { b.remove(); }, 4000); }

    /* ---------- phản hồi ---------- */
    function nhan(p) { return (TEN[p.muc] || TEN.khac) + (p.thang ? ' · tháng ' + p.thang : ''); }
    function ganPh() {
      var ds = D.ph.filter(function (p) { return !D.vp || !chon || p.gv === chon; }); box.append(el('h3', {}, [el('img', { src: BOO + 'chat.png', alt: '' }), 'Phản hồi giáo viên']));
      if (!D.vp) form();
      else if (!ds.length) box.append(el('p', { class: 'bc-m' }, ['Chưa có phản hồi nào.']));
      ds.slice().sort(function (a, b) { return (a.xong ? 1 : 0) - (b.xong ? 1 : 0); }).forEach(function (p) { box.append(the(p)); });
    }
    function form() {
      var m = el('select', {}, [el('option', { value: '' }, ['Chọn mục'])].concat(COT.map(function (c) { return c[0]; }).concat('giai', 'khac').map(function (k) { return el('option', { value: k }, [TEN[k]]); })));
      var t = el('select', {}, [el('option', { value: 0 }, ['Cả năm'])]), n = el('textarea', { maxlength: 1000, placeholder: 'Ví dụ: Ngày 13/1 em có dạy bù, không nghỉ.' }), er = el('p', { class: 'bc-er', role: 'alert' }), b = el('button', { type: 'button', class: 'btn bc-go' }, ['Gửi phản hồi']);
      for (var i = 1; i <= 12; i++) t.append(el('option', { value: i }, ['Tháng ' + i])); if (D.nay.slice(0, 4) === String(D.nam)) t.value = +D.nay.slice(5, 7);
      b.onclick = function () {
        if (!m.value) { er.textContent = 'Chọn mục cần phản hồi trước nhé.'; return m.focus(); } if (!n.value.trim()) { er.textContent = 'Ghi nội dung phản hồi trước nhé.'; return n.focus(); }
        b.disabled = true; er.textContent = ''; post(o, { type: 'bc_ph', nam: D.nam, muc: m.value, thang: +t.value, nd: n.value }).then(function (j) { if (!j.ok) throw j; D.ph.unshift(j.ph); ve(); bao('✓ Đã gửi. Trung tâm sẽ trả lời ở đây.'); }).catch(function (e) { b.disabled = false; er.textContent = loi(e); });
      };
      box.append(el('p', { class: 'bc-note' }, [GHI]), el('div', { class: 'bc-box', style: 'padding:14px 16px 18px;margin-bottom:14px' }, [el('div', { class: 'bc-f' }, [el('label', {}, ['Mục', m]), el('label', {}, ['Tháng', t]), el('label', { class: 'w' }, ['Nội dung', n])]), er, b]));
    }
    function the(p) {
      var a = el('article', { class: 'bc-p' + (p.xong ? '' : ' x') }, [el('h4', {}, [(D.vp ? p.gv + ' · ' : '') + nhan(p)]), el('p', {}, [p.nd]), el('p', { class: 'bc-m' }, ['Gửi ' + dm(p.luc) + (p.xong ? '' : D.vp ? ' · chưa xử lý' : ' · đang chờ trung tâm xem')])]);
      if (p.xong) a.append(el('p', { class: 't' }, ['✓ ' + (p.tl || 'Trung tâm đã xem và xử lý.')]));
      else if (D.vp) {
        var n = el('textarea', { rows: 1, maxlength: 1000, placeholder: 'Trả lời cô (không bắt buộc)', 'aria-label': 'Trả lời ' + p.gv }), b = el('button', { type: 'button', class: 'pill solid' }, ['Đã xử lý']), er = el('p', { class: 'bc-er', role: 'alert' });
        b.onclick = function () { b.disabled = true; er.textContent = ''; post(o, { type: 'bc_tl', id: p.id, tl: n.value }).then(function (j) { if (!j.ok) throw j; Object.assign(p, j.ph); a.replaceWith(the(p)); dem(); }).catch(function (e) { b.disabled = false; er.textContent = loi(e); }); };
        var x = chon ? null : el('button', { type: 'button', class: 'pill' }, ['Mở báo cáo']); if (x) x.onclick = function () { chon = p.gv; ve(); scrollTo(0, 0); }; a.append(el('div', { class: 'r' }, [n, b, x]), er);
      }
      return a;
    }
    function dem() { if (o.onDem && D && D.vp) o.onDem(D.ph.filter(function (p) { return !p.xong; }).length); }
    /* số liệu lấy từ đâu, file chấm công nào chưa đọc được */
    function nguon() {
      var c = D.cc, p = el('p', { class: 'bc-m', style: 'margin-top:22px' }, [c.n ? 'Chấm công: đã đọc ' + c.n + ' file' + (c.den ? ', đến ngày ' + dm(c.den) : '') + '. ' : 'Folder chấm công chưa có file, nên cột Đi trễ còn trống. Ngày nghỉ đang lấy từ Lịch dạy. ', el('a', { href: D.folder, target: '_blank', rel: 'noopener' }, ['Mở folder chấm công']), ' · ', el('a', { href: D.file, target: '_blank', rel: 'noopener' }, ['Mở file báo cáo'])]); box.append(p);
      (c.xau || []).forEach(function (f) { box.append(el('p', { class: 'bc-er' }, ['File "' + f[0] + '": ' + f[1] + '.'])); });
    }
    window.addEventListener('beforeunload', function (e) { if (Object.keys(nhap).some(function (g) { return Object.keys(nhap[g]).length; })) { e.preventDefault(); e.returnValue = ''; } });
    root.__bc = { lai: function () { if (D && !dangSua()) tai(true).then(dem); } }; return tai().then(dem);
  }
  window.PKBC = { mount: mount, dem: function (o, cb) { post(o, { type: 'bc_dem' }).then(function (j) { if (j.ok) cb(j.n); }).catch(function () {}); } };
})();
