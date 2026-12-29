/* Điểm danh + Lớp Phụ Đạo cho Dashboard (tong/), Văn phòng (office/) và trang giáo viên (giaovien/). Dữ liệu: Apps Script type dd_*, pd_*.
   PKPD.init(EP, u, p, { vp: true })  gọi sau khi đăng nhập, trước khi vẽ các ô lớp. vp: tài khoản trung tâm, có nút Điểm danh trong bảng bài tập + nhãn trên ô lớp
                                      classes: danh sách lớp từ lịch dạy (?list=1), để biết cô chủ nhiệm khi dòng phụ đạo chưa ghi
   PKPD.setDay('2027-01-03')          ngày đang xem trên bảng lớp (nhãn Có mặt / Chưa điểm danh theo ngày này)
   PKPD.page(root)                    trang Phụ đạo (văn phòng: lịch buổi, xác nhận tên, bảng; giáo viên: các buổi mình dạy)
   PKPD.box(root)                     ô LỚP PHỤ ĐẠO của giáo viên chủ nhiệm: ghi nội dung cần hỗ trợ
   PKPD.nav(wb)                       nút Phụ đạo trên thanh menu Văn phòng */
(function () {
  var el = PKC.el, ROOT = new URL('../', document.currentScript.src).href, LINK = 'https://anhngupeekaboo.github.io/peekabooworksheets/phu-dao/';
  var EP, U, P, VP = false, LOP = [], D = null, DAYS = null, opened = null, TIM = '';   /* TIM: chữ đang tìm trên trang Phụ đạo, giữ lại khi mở buổi rồi quay về */
  var css = '.pd2{--r:#C23B4E;--r2:#8E2233;--pk:#FFE3E0;--ln:#F2A9AF;color:#22264A;font:500 16px/1.45 Nunito,system-ui,sans-serif}.pd2 *{box-sizing:border-box}.pd2 h2,.pd2 h3,.pd2 .nm{font-family:"Baloo 2",Nunito,sans-serif;line-height:1.15;margin:0;color:var(--r)}' +
    '.pd2 a{color:var(--r2);font-weight:800}.pd2 p{margin:0}.pd2 .mut{color:#4A4F75;font-size:15px}.pd2 .er{color:#A63A20;font-weight:800}.pd2 .er:empty{display:none}.pd2 .okm{color:#0A5C43;font-weight:800}' +
    '.pd2-b{font:800 16px/1.2 Nunito,sans-serif;min-height:46px;padding:9px 20px;border:2px solid transparent;border-radius:99px;cursor:pointer;background:#fff;color:#8E2233;white-space:nowrap}.pd2-b.r{background:#C23B4E;color:#fff}.pd2-b.o{border-color:#C23B4E;color:#8E2233;background:#fff}.pd2-b.c{border-color:#0E7A5A;color:#0A5C43}.pd2-b.c[aria-pressed=true]{background:#0E7A5A;color:#fff}.pd2-b.v{border-color:#B8492C;color:#A63A20}.pd2-b.v[aria-pressed=true]{background:#B8492C;color:#fff}.pd2-b:disabled{opacity:.55;cursor:default}.pd2-b:focus-visible,.pd2 button:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.pd2.pd2-pg{background:var(--pk);border-radius:32px;padding:22px 24px 26px;display:flex;flex-direction:column;gap:18px;margin-top:14px}.pd2 .hd{display:flex;align-items:center;gap:14px;flex-wrap:wrap}.pd2 .hd img{width:92px;height:auto}.pd2 .hd h2{font-size:34px}.pd2 .hd img+div:not(.sp){flex:1;min-width:0}.pd2 .sp{margin-left:auto;display:flex;gap:8px;flex-wrap:wrap}' +
    '.pd2 .ses{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px}.pd2 .se{font:500 16px/1.45 Nunito,sans-serif;color:#22264A;text-align:left;background:#fff;border:3px solid #fff;border-radius:24px;padding:14px 18px;cursor:pointer;display:flex;flex-direction:column;gap:2px}.pd2 .se:hover{border-color:var(--ln)}.pd2 .se .nm{font-size:20px;font-weight:800}.pd2 .se.n{background:#FFF3C4;border-color:#FFF3C4}.pd2 .se:disabled{background:#F6D3D0;border-color:#F6D3D0;color:#6E4A50;cursor:default}.pd2 .se:disabled .nm{color:#6E4A50}' +
    '.pd2 .tag{font:800 14px/1.3 Nunito,sans-serif;display:inline-block;padding:4px 12px;border-radius:99px;background:#FFE9A8;color:#5A4300;white-space:nowrap}.pd2 .tag.g{background:#CDEFE0;color:#0A5C43}.pd2 .tag.b{background:#DCE3FB;color:#1F2D6E}.pd2 .tag.k{background:#FBDAD2;color:#8A2A12}' +
    '.pd2 .tn{background:#fff;border:3px solid #E0B21A;border-radius:24px;padding:14px 18px;display:flex;align-items:center;gap:10px 14px;flex-wrap:wrap}.pd2 .tn>p{flex:1 1 280px}' +
    '.pd2 .wh{background:#fff;border-radius:28px;padding:8px 18px 14px;overflow-x:auto}.pd2 table{width:100%;border-collapse:collapse}.pd2 th{text-align:left;color:var(--r2);padding:10px 8px;font-weight:800}.pd2 td{padding:11px 8px;border-top:3px dotted #F6CFD0;vertical-align:middle}.pd2 td .tag{margin-top:3px}' +
    '.pd2 .flt2{display:flex;gap:8px;flex-wrap:wrap}.pd2 .flt2 .pd2-b{min-height:42px;padding:7px 16px}.pd2 .flt2 [aria-pressed=true]{background:#C23B4E;color:#fff}' +
    '.pd2 .tk2{display:grid;grid-template-columns:280px minmax(0,1fr);gap:20px;align-items:start}.pd2 .st{display:flex;flex-direction:column;gap:12px}.pd2 .stb{font:500 15px/1.4 Nunito,sans-serif;color:#22264A;text-align:left;cursor:pointer;border:0;border-radius:24px;background:#fff;padding:14px 16px;display:flex;align-items:center;gap:12px;width:100%}.pd2 .stb .f{width:62px;height:62px;border-radius:50%;background:#FFF3C4;display:grid;place-items:center;flex:none}.pd2 .stb img{width:50px;height:auto}.pd2 .stb .nm{font-size:22px;font-weight:800;color:inherit}.pd2 .stb[aria-pressed=true]{background:var(--r);color:#fff}' +
    '.pd2 .ve{background:#fff;border-radius:32px;min-width:0}.pd2 .ve>div{padding:18px 28px}.pd2 .v1{display:flex;align-items:center;gap:14px;flex-wrap:wrap}.pd2 .v1>div:first-child{flex:1 1 260px}.pd2 .v1 .nm{font-size:34px;color:#22264A;font-weight:800}.pd2 .ve .ct{display:flex;align-items:center;margin:0 -17px;padding:0}.pd2 .ct i{width:34px;height:34px;border-radius:50%;background:var(--pk);flex:none}.pd2 .ct b{flex:1;border-top:5px dotted var(--ln)}' +
    '.pd2 .v2{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:20px 30px}.pd2 .nd{background:#FFF3C4;border-radius:24px;padding:18px 20px;display:flex;gap:14px;align-items:center}.pd2 .nd img{width:84px;height:auto;flex:none}.pd2 .nd p{font-size:18px;white-space:pre-line;overflow-wrap:anywhere}.pd2 .sc{display:flex;flex-direction:column;gap:6px}.pd2 .sm{display:flex;flex-direction:column;gap:18px;justify-content:center}' +
    '.pd2 .sts{display:flex;gap:8px;flex-wrap:wrap}.pd2 .sts span{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font:800 18px "Baloo 2",sans-serif;border:3px dashed #E79AA3;color:#8E2233}.pd2 .sts span.y{background:var(--r);border:0;color:#fff}.pd2 .v3{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:18px;align-items:end}.pd2 .v3 .rr{display:flex;flex-direction:column;align-items:center;gap:8px}.pd2 .v3 img{width:80px;height:auto}' +
    '.pd2 textarea,.pd2 input,.pd2 select{font:500 16px/1.45 Nunito,sans-serif;width:100%;border:2px solid var(--ln);border-radius:16px;padding:11px 14px;color:#22264A;background:#fff}.pd2 label{display:block;font-weight:800;margin:10px 0 5px}' +
    '.pd2 .tim{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.pd2 .tim input{flex:1 1 220px;width:auto;min-width:0;min-height:50px;border-radius:99px;padding:9px 22px;font-size:17px}.pd2 .tim input::-webkit-search-cancel-button{display:none}.pd2 .tim .mut{flex:1 1 100%}.pd2 .tim .mut:empty{display:none}.pd2 mark{background:#FFE08A;color:inherit;border-radius:6px;padding:0 4px;font-weight:800}.pd2 .sl2 .tag{margin-top:5px}.pd2 .nut2{display:flex;gap:8px;flex-wrap:wrap}' +
    '.pd2.bx{background:var(--pk);border-radius:28px;padding:18px 20px;margin:6px 0 20px}.pd2.bx .hd{margin-bottom:12px}.pd2.bx .hd img{width:64px}.pd2.bx .hd h2{font-size:26px}.pd2 .kids{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}.pd2 .kid{font:500 15px/1.45 Nunito,sans-serif;color:#22264A;text-align:left;background:#fff;border:3px solid #fff;border-radius:22px;padding:12px 16px;cursor:pointer;display:flex;flex-direction:column;align-items:flex-start;gap:2px}.pd2 .kid .nm{font-size:20px;font-weight:800;color:#22264A}.pd2 .kid[aria-expanded=true]{border-color:var(--r)}.pd2 .ghi{background:#fff;border-radius:22px;padding:16px 18px;margin-top:12px;display:flex;flex-direction:column;gap:10px;align-items:flex-start}' +
    '.pd2-em{background:#fff;border-radius:24px;padding:18px 20px}dialog.pd2{border:0;border-radius:28px;padding:22px 24px;width:min(560px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto}dialog.pd2::backdrop{background:rgba(80,20,35,.45)}.pd2 .sl2{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:14px 0}.pd2 .sl2 button{font:500 15px/1.4 Nunito,sans-serif;color:#22264A;background:#FFF0EE;border:3px solid #FFF0EE;border-radius:18px;padding:10px 12px;cursor:pointer;text-align:left}.pd2 .sl2 button[aria-pressed=true]{border-color:var(--r);background:#fff}.pd2 .acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}' +
    '.pd2 .cap{display:flex;gap:8px}.pd2 .ddk .tag{margin-top:6px}.pd2 .dd2 .nm{font-size:20px}.pd2 .dd2 input{min-width:170px}.pd2 .dd2 .pd2-b{padding:9px 16px}.pd2 .dd2-f{background:#fff;border-radius:24px;padding:14px 20px;display:flex;gap:10px 16px;align-items:center;flex-wrap:wrap}.pd2 .dd2-f p{flex:1 1 220px}' +
    '.dd-t{align-self:flex-start;font:800 14px/1.3 Nunito,sans-serif;border-radius:99px;padding:4px 12px;background:#fff;color:#8A2A12;margin:2px 0 6px}.dd-t.y{background:#0E7A5A;color:#fff}.dd-t:empty{display:none}' +
    '.kq1 td.ddc{padding:4px 6px}.ddc .ddg{display:flex;gap:6px;justify-content:center}.ddc .pd2-b{min-height:44px;padding:6px 14px;font-size:15px}.kq1 th.ddh select{height:42px;width:auto;margin:0 auto;font-size:15px}.dd-ft{position:sticky;z-index:5;bottom:-26px;background:#fff;display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap;padding:12px 0;margin-top:8px;border-top:2px solid #EEF0F8}.dd-ft p{margin:0;flex:1 1 240px}.dd-ft .er{color:#A63A20;font-weight:800}.dd-ft .okm{color:#0A5C43;font-weight:800}' +
    '@media(max-width:820px){.pd2 .cap .pd2-b{flex:1}.pd2 .dd2-f .pd2-b{flex:1 1 100%}.pd2 .hd .sp{flex:1 1 100%;margin-left:0}.kq1 th.ddh select{font-size:13px;padding:0 4px;max-width:158px}.pd2.pd2-pg{padding:16px 14px 20px;border-radius:24px}.pd2 .tk2,.pd2 .v2{grid-template-columns:minmax(0,1fr)}.pd2 .st{flex-direction:row;overflow-x:auto;padding-bottom:4px}.pd2 .stb{min-width:215px;width:auto}.pd2 .ve>div{padding:16px 18px}.pd2 .ve .ct{padding:0;margin:0 -12px}.pd2 .hd h2{font-size:27px}.pd2 .hd img{width:66px}.pd2 .v3{grid-template-columns:minmax(0,1fr)}.pd2 .v3 img{display:none}.pd2 .v3 .rr{align-items:stretch}' +
      '.pd2 table,.pd2 tbody,.pd2 tr,.pd2 td{display:block}.pd2 thead{display:none}.pd2 tr{border-top:3px dotted #F6CFD0;padding:10px 0}.pd2 tr:first-child{border-top:0}.pd2 td{border:0;padding:3px 0}.pd2 td[data-l]::before{content:attr(data-l) ": ";font-weight:800;color:#8E2233}}';

  /* ---------- chung ---------- */
  function css1() { if (!document.getElementById('pd2-css')) document.head.append(el('style', { id: 'pd2-css' }, [css])); }
  function post(o) {
    return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: U, pw: P }, o)) }).then(function (r) { return r.json(); }, function () { throw 'Chưa kết nối được. Thử lại sau ít phút nhé.'; })
      .then(function (j) { if (!j.ok) throw j.error === 'missing name' ? 'Phần này chờ cập nhật Apps Script, chưa dùng được.' : j.error || 'Chưa lưu được. Thử lại nhé.'; return j; });
  }
  var loi = function (e) { return typeof e === 'string' ? e : 'Có lỗi, tải lại trang rồi thử lại nhé.'; };
  var W = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  function dmy(d) { return +d.slice(8, 10) + '/' + +d.slice(5, 7); }
  function thu(d) { return W[new Date(d + 'T00:00:00').getDay()]; }
  function thuDm(d) { return thu(d) + ' ' + dmy(d); }
  function co(g) { return String(g || '').replace(/^Ms\.\s*/, 'Ms '); }
  /* cô chủ nhiệm của bé: máy chủ ghi theo lịch dạy lúc điểm danh; dòng chưa có thì tra lớp trên lịch hiện tại */
  function chuNhiem(r) {
    if (r.gv) return r.gv; var k = function (t) { return fold(t).replace(/^grf /, '').replace(/ /g, ''); }, c = r.lop && LOP.filter(function (x) { return k(x.lop) === k(r.lop); })[0];
    return c ? c.gv : '';
  }
  /* buổi đã đặt nhưng lịch dạy đã đổi cô, đổi giờ, xoá hoặc cho nghỉ */
  function lechLich(r) { return r.st === 'dat' && r.ngay >= D.nay && !D.sl.some(function (s) { return s.s === r.s && !s.off; }); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function given(t) { var w = String(t).trim().split(/\s+/); return (w.length > 1 ? w.slice(1) : w).slice(-2).join(' '); }
  function ten(r) { return r.nick ? r.nick + ' (' + given(r.ten) + ')' : r.ten; }
  function ngan(r) { return r.nick || given(r.ten); }
  function fold(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
  function boo(n) { return el('img', { src: ROOT + 'theme/boo/' + n + '.png', alt: '' }); }
  function btn(t, c, fn) { var b = el('button', { class: 'pd2-b ' + (c || ''), type: 'button' }, [t]); b.onclick = function () { fn(b); }; return b; }
  function level(lop) { return String(lop).toUpperCase().replace(/(\b[A-D])\d+\b.*$/, '$1').trim(); }
  function days() { return DAYS || (DAYS = fetch(ROOT + 'office/days.json').then(function (r) { return r.json(); }).catch(function () { DAYS = null; return {}; })); }
  /* Day của buổi vắng trong danh sách worksheets: buổi 13 → "Day 13 – 14" */
  function dayOf(all, r) {
    if (!r.buoi) return null; var c = { lop: r.lop }, g = level(r.lop).toLowerCase().replace(/\s+/g, '-'), l = all[g + PKC.road(c)];
    var x = (l || []).filter(function (y) { var m = String(y.d).split('-'); return +m[0] <= r.buoi && r.buoi <= +(m[1] || m[0]); })[0];
    return x ? { t: 'Day ' + String(x.d).replace('-', ' – '), ex: x.ex, p: x.p || 'kids/' + g + '/day' + x.d + '/' } : null;
  }
  function planA(r, dd) {
    var lv = level(r.lop), u = PKC.planOf(lv, { lop: r.lop }), t = lv + (dd ? ', ' + dd.t : r.buoi ? ', Day ' + r.buoi : '');
    return u ? el('a', { href: ROOT + u.replace('../', '') + (r.buoi ? '#day=' + r.buoi : ''), target: '_blank', rel: 'opener' }, [t]) : el('span', {}, [t]);
  }
  function load() { return Promise.all([post({ type: 'pd' }), days()]).then(function (x) { D = x[0]; D.all = x[1]; return D; }); }
  function put(row) { D.rows = D.rows.map(function (r) { return r.id === row.id ? Object.assign({}, row, { goi: r.goi }) : r; }); }
  function inSes(r, s) { return r.s === s || r.lv.indexOf(s) >= 0; }
  function kidsOf(s) { return D.rows.filter(function (r) { return r.st !== 'ten' && inSes(r, s); }); }
  /* tìm không cần dấu, gõ vài chữ đầu là được: tên, nickname, lớp, tên cô, thứ (T7), ngày (3/1), giờ */
  function hop(q, chu, ngay) {
    var w = fold(chu.concat(ngay.map(function (d) { return thu(d) + ' ' + ['cn', 't2', 't3', 't4', 't5', 't6', 't7'][new Date(d + 'T00:00:00').getDay()]; })).join(' ')).split(' '), dm = ngay.map(dmy);
    return String(q).trim().split(/\s+/).every(function (t) {
      var n = t.match(/^0?(\d{1,2})[\/.-]0?(\d{1,2})$/); if (n) return dm.indexOf(+n[1] + '/' + +n[2]) >= 0;
      return fold(t).split(' ').every(function (x) { return !x || w.some(function (y) { return y.indexOf(x) === 0; }); });
    });
  }
  function chuBe(r) { return [r.ten, r.nick, r.lop, chuNhiem(r)]; }
  function hopBe(q, r) { return hop(q, chuBe(r).concat([r.gvpd, r.gio]), [r.vang, r.ngay].filter(Boolean)); }
  function hopBuoi(q, s, r) { return hop(q, [s.gio, s.gv].concat(r ? chuBe(r) : []), [s.d]); }
  function dlg(title, kids) {
    var d = el('dialog', { class: 'pd2' }, [el('h2', { style: 'font-size:26px' }, [title])].concat(kids)); d.addEventListener('close', function () { d.remove(); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); }); document.body.append(d); d.showModal(); return d;
  }

  /* kết quả của bé ở buổi s: c = có mặt, v = vắng, '' = chưa điểm danh */
  function kqOf(r, s) { return r.s === s && r.st === 'xong' ? 'c' : r.lv.indexOf(s) >= 0 ? 'v' : ''; }
  /* mở 1 buổi: buổi đã tới ngày hiện bảng điểm danh cả buổi; buổi sắp tới hoặc mở thẳng 1 bé (chuông, nút Xem) hiện vé */
  function session(root, s, back) { (opened || s.d > D.nay || !kidsOf(s.s).length ? veBuoi : bang)(root, s, back); }

  /* ---------- bảng điểm danh cả buổi: chọn cho mọi bé, ghi chú, lưu 1 lần ---------- */
  var NHAP = {};   /* phần chưa lưu, giữ lại khi mở vé của bé rồi quay về: { buổi|mã bé: { k, sau } } */
  function bang(root, s, back) {
    root.textContent = '';
    var ks = kidsOf(s.s), L = ks.map(function (r) { var n = NHAP[s.s + '|' + r.id] || {}, k = kqOf(r, s.s); return { r: r, k0: k, k: n.k || k, sau: n.sau == null ? r.sau : n.sau }; });
    var dem = el('strong'), msg = el('span', { class: 'mut', role: 'status' }), dang = false;
    function doi(x) { return x.k !== x.k0 || x.sau.trim() !== String(x.r.sau || '').trim(); }
    function giu(x) { var id = s.s + '|' + x.r.id; if (doi(x)) NHAP[id] = { k: x.k, sau: x.sau }; else delete NHAP[id]; }
    function noi(t, c) { msg.className = c || 'mut'; msg.textContent = t; }
    function tinh() {
      var n = function (k) { return L.filter(function (x) { return x.k === k; }).length; }, m = L.filter(doi).length;
      dem.textContent = 'Có mặt ' + n('c') + ' · Vắng ' + n('v') + (n('') ? ' · Chưa chọn ' + n('') : ''); luu.disabled = dang || !m;
      noi(m ? 'Có thay đổi chưa lưu ở ' + m + ' bé.' : 'Bé vắng tự về danh sách chờ lịch mới.');
    }
    var het = btn('Tất cả có mặt', 'c', function () { L.forEach(function (x) { if (!x.k && !x.tr.classList.contains('lcx-an')) { x.k = 'c'; giu(x); x.ve(); } }); tinh(); });
    var luu = btn('Lưu điểm danh', 'r', function () {
      var can = L.filter(doi), xong = 0, hong = []; dang = true; luu.disabled = het.disabled = true; [].forEach.call(root.querySelectorAll('.dd2 button,.dd2 input'), function (b) { b.disabled = true; });
      /* máy chủ nhận từng bé một: bé nào lỗi thì giữ lại để lưu lần nữa, các bé khác vẫn lưu */
      can.reduce(function (p, x) {
        return p.then(function () { luu.textContent = 'Đang lưu ' + (xong + hong.length + 1) + '/' + can.length + '…'; return post({ type: 'pd_hoc', id: x.r.id, s: s.s, kq: x.k === x.k0 ? '' : x.k, sau: x.sau.trim() }); })
          .then(function (j) { j.row.bai = x.r.bai; put(j.row); delete NHAP[s.s + '|' + x.r.id]; xong++; }, function (e) { hong.push(ngan(x.r) + ': ' + loi(e)); });
      }, Promise.resolve()).then(function () {
        if (!root.contains(luu)) return;
        bang(root, s, back)(hong.length ? 'Đã lưu ' + xong + ' bé. Chưa lưu được ' + hong.join(' ') : 'Đã lưu điểm danh ' + xong + ' bé.', hong.length ? 'er' : 'okm');
      });
    });
    function dong(x) {
      var r = x.r, bc = btn('Có mặt', 'c', function () { chon('c'); }), bv = btn('Vắng', 'v', function () { chon('v'); }), td = el('td', { 'data-l': 'Điểm danh', class: 'ddk' }, [el('div', { class: 'cap' }, [bc, bv])]);
      function chon(k) { x.k = k; giu(x); x.ve(); tinh(); }
      x.ve = function () { bc.setAttribute('aria-pressed', String(x.k === 'c')); bv.setAttribute('aria-pressed', String(x.k === 'v')); td.dataset.loc = x.k === 'c' ? 'Có mặt' : x.k === 'v' ? 'Vắng' : 'Chưa chọn'; };
      if (x.k0 === 'v') td.append(el('span', { class: 'tag k' }, [r.st === 'dat' ? 'Đã có lịch mới' : 'Chờ lịch mới']));
      var g = el('input', { 'aria-label': 'Ghi chú sau buổi học của ' + ngan(r), placeholder: 'Bé học thế nào?', maxlength: 1000 }); g.value = x.sau; g.oninput = function () { x.sau = g.value; giu(x); tinh(); }; x.ve();
      return x.tr = el('tr', {}, [el('td', { 'data-loc': r.lop }, [el('strong', { class: 'nm' }, [ten(r)]), el('br'), r.lop]), el('td', { 'data-l': 'GV chủ nhiệm' }, [co(chuNhiem(r)) || 'Chưa rõ']),
        el('td', { 'data-l': 'Vắng', style: 'white-space:nowrap' }, r.vang ? [dmy(r.vang) + (r.buoi ? ', Day ' + r.buoi : '')] : ['Học thêm']), td, el('td', {}, [g]),
        el('td', {}, [btn('Xem vé', 'o', function () { opened = r.id; veBuoi(root, s, back); })])]);
    }
    root.append(el('div', { class: 'hd' }, [boo('teacher'), el('div', {}, [el('h2', {}, ['Điểm danh ' + thuDm(s.d)]), s.gio + ' · ' + co(s.gv) + ' · ' + ks.length + ' bé']), el('div', { class: 'sp' }, [het].concat(back ? [btn('← Các buổi khác', '', back)] : []))]),
      el('div', { class: 'wh dd2' }, [el('table', {}, [el('thead', {}, [el('tr', {}, ['Bé', 'GV chủ nhiệm', 'Vắng', 'Điểm danh', 'Ghi chú sau buổi học', ''].map(function (x) { return el('th', { scope: 'col' }, [x]); }))]), el('tbody', {}, L.map(dong))])]),
      el('div', { class: 'dd2-f' }, [el('p', {}, [dem, el('br'), msg]), luu]));
    tinh(); return noi;
  }

  /* ---------- vé của từng bé trong buổi: nội dung cần học, lesson plan, worksheets ---------- */
  function veBuoi(root, s, back) {
    var ks = kidsOf(s.s), cur = ks.filter(function (r) { return opened && r.id === opened; })[0] || ks[0], list = el('div', { class: 'st' }), ve = el('div', { class: 've' });
    opened = null; root.textContent = '';
    root.append(el('div', { class: 'hd' }, [boo('teacher'), el('div', {}, [el('h2', {}, ['Lớp Phụ Đạo ' + thuDm(s.d)]), s.gio + ' · ' + co(s.gv)]), el('div', { class: 'sp' }, (ks.length && s.d <= D.nay ? [btn('← Bảng điểm danh', '', function () { bang(root, s, back); })] : []).concat(back ? [btn('← Các buổi khác', '', back)] : []))]));
    if (!ks.length) { root.append(el('p', { class: 'pd2-em' }, [s.off ? 'Buổi này nghỉ: ' + s.off + '.' : 'Chưa có bé nào trong buổi này.'])); return; }
    root.append(el('div', { class: 'tk2' }, [list, ve]));
    var face = ['cute', 'giggle', 'wink', 'love', 'cool', 'laugh', 'stars'];
    function kq(r) { return kqOf(r, s.s); }
    function paintList() {
      list.textContent = '';
      ks.forEach(function (r, i) {
        var k = kq(r), b = el('button', { class: 'stb', type: 'button', 'aria-pressed': String(r.id === cur.id) }, [el('span', { class: 'f' }, [boo(k === 'v' ? 'sleepy' : face[i % face.length])]),
          el('span', {}, [el('span', { class: 'nm' }, [ngan(r)]), el('br'), r.lop, el('br'), r.vang ? 'Vắng ' + dmy(r.vang) : 'Học thêm', k ? el('br') : '', k ? el('strong', {}, [k === 'c' ? 'Có mặt' : r.st === 'dat' ? 'Vắng, đã có lịch mới' : 'Vắng, chờ lịch mới']) : ''])]);
        b.onclick = function () { cur = r; paintList(); paint(); }; list.append(b);
      });
    }
    function paint() {
      var r = cur, dd = dayOf(D.all, r), k = kq(r), nh = NHAP[s.s + '|' + r.id] || {}, pick = k, future = s.d > D.nay;
      var bc = btn('Có mặt', 'c', function () { set('c'); }), bv = btn('Vắng', 'v', function () { set('v'); }), msg = el('p', { class: 'er', role: 'status' });
      function set(x) { pick = x; bc.setAttribute('aria-pressed', String(x === 'c')); bv.setAttribute('aria-pressed', String(x === 'v')); msg.textContent = ''; } set(nh.k || k);
      if (future) bc.disabled = bv.disabled = true;
      var sau = el('textarea', { rows: 2, 'aria-label': 'Ghi chú sau buổi học', placeholder: 'Bé học thế nào, cần luyện thêm gì?', maxlength: 1000 }); sau.value = nh.sau == null ? r.sau : nh.sau; sau.disabled = future;
      var ws = el('div', { class: 'sc' }, [el('h3', {}, ['Worksheets'])]);
      if (dd) {
        var st = el('div', { class: 'sts' }, dd.ex.map(function (x, i) { return el('span', { title: x }, [String(i + 1)]); })), sm = el('span', {}, ['Đang xem bài bé đã làm…']);
        ws.append(st, sm);
        var link = function (t) { sm.textContent = t + ' '; sm.append(el('a', { href: ROOT + dd.p, target: '_blank', rel: 'opener' }, ['Mở bài ' + dd.t])); };
        (r.bai ? Promise.resolve(r.bai) : post({ type: 'pd_bai', id: r.id }).then(function (j) { return (r.bai = j.bai); })).then(function (b) {
          var co1 = {}, le = {}; b.forEach(function (x) { var i = x[0].indexOf('/' + dd.p); if (i < 0) return; var m = x[0].slice(i).match(/\/bai-(\d+)/); if (m) co1[+m[1]] = Math.max(co1[+m[1]] || 0, x[2]); else le[x[1]] = 1; });
          var n = 0, them = Object.keys(le).length; [].forEach.call(st.children, function (o, i) { var y = co1[i + 1] != null || (them > 0 && them--); if (y) { n++; o.className = 'y'; if (co1[i + 1] != null) o.title += ': ' + co1[i + 1] + '%'; } });
          link('Đã làm ' + n + '/' + dd.ex.length + ' bài.');
        }).catch(function () { link('Chưa tải được bài bé đã làm.'); });
      } else ws.append(el('span', { class: 'mut' }, [r.buoi ? 'Day ' + r.buoi + ' chưa có bài online.' : 'Chưa có ngày vắng nên chưa biết Day.']));
      var luu = btn('Lưu buổi phụ đạo', 'r', function (b) {
        if (!pick) { msg.textContent = 'Chọn Có mặt hoặc Vắng trước nhé.'; return; }
        b.disabled = true; b.textContent = 'Đang lưu…'; msg.textContent = '';
        post({ type: 'pd_hoc', id: r.id, s: s.s, kq: pick === k ? '' : pick, sau: sau.value }).then(function (j) {
          j.row.bai = r.bai; put(j.row); delete NHAP[s.s + '|' + r.id]; ks = kidsOf(s.s); cur = ks.filter(function (x) { return x.id === r.id; })[0] || ks[0]; paintList(); paint();
          var m = ve.querySelector('.er'); m.className = 'okm'; m.textContent = pick === 'c' ? 'Đã lưu. ' + ngan(r) + ' đã phụ đạo xong buổi này.' : 'Đã lưu. ' + ngan(r) + ' vẫn nằm trong danh sách chờ phụ đạo.';
        }, function (e) { b.disabled = false; b.textContent = 'Lưu buổi phụ đạo'; msg.textContent = loi(e); });
      }); luu.disabled = future;
      var cut = function () { return el('div', { class: 'ct' }, [el('i'), el('b'), el('i')]); };
      ve.textContent = '';
      ve.append(el('div', { class: 'v1' }, [el('div', {}, [el('strong', { style: 'color:#C23B4E;font-weight:800' }, ['VÉ PHỤ ĐẠO']), el('div', { class: 'nm' }, [ten(r)]), r.lop + (r.vang ? ' · Vắng ' + thuDm(r.vang) + (r.buoi ? ', Day ' + r.buoi : '') : ' · Học thêm'), el('br'), 'Chủ nhiệm: ', el('strong', {}, [co(chuNhiem(r)) || 'chưa rõ']), ' · Phụ đạo: ', el('strong', {}, [co(s.gv)])]), bc, bv]), cut(),
        el('div', { class: 'v2' }, [el('div', { class: 'nd' }, [boo('speak'), el('div', { class: 'sc' }, [el('h3', {}, ['Con cần phụ đạo'])].concat(r.nd ? [el('p', {}, [r.nd]), el('span', { class: 'mut' }, [co(r.ngnd) + ' ghi'])] : [el('span', { class: 'mut' }, ['Giáo viên chủ nhiệm chưa ghi chú.'])]))]),
          el('div', { class: 'sm' }, [el('div', { class: 'sc' }, [el('h3', {}, ['Lesson plan']), planA(r, dd)]), ws])]), cut(),
        el('div', { class: 'v3' }, [el('div', { class: 'sc' }, [el('h3', {}, ['Ghi chú sau buổi học']), sau, msg]), el('div', { class: 'rr' }, [boo('tick'), luu])]));
      if (future) msg.textContent = 'Điểm danh mở vào ' + thuDm(s.d) + '.';
    }
    paintList(); paint();
  }

  /* ---------- trang Phụ đạo ---------- */
  function page(root, s0) {
    css1(); root.textContent = ''; var pg = el('div', { class: 'pd2 pd2-pg' }, [el('p', { class: 'pd2-em' }, ['Đang tải…'])]); root.append(pg);
    load().then(function () {
      var s = s0 && D.sl.filter(function (x) { return x.s === s0; })[0];
      if (!s && opened) { var r = D.rows.filter(function (x) { return x.id === opened; })[0]; if (r && !D.vp) s = D.sl.filter(function (x) { return inSes(r, x.s); })[0]; }
      s ? session(pg, s, function () { home(pg); }) : home(pg);
    }, function (e) { pg.textContent = ''; pg.append(el('p', { class: 'pd2-em' }, [loi(e)])); });
  }
  function home(pg) {
    pg.textContent = ''; opened = null;
    var cp = btn('Copy link cho phụ huynh', 'r', function (b) { navigator.clipboard.writeText('Ba mẹ chọn lịch phụ đạo cho con ở đây nhé: ' + LINK).then(function () { b.textContent = 'Đã copy'; setTimeout(function () { b.textContent = 'Copy link cho phụ huynh'; }, 1800); }, function () { prompt('Link cho phụ huynh', LINK); }); });
    pg.append(el('div', { class: 'hd' }, [boo('starters'), el('h2', {}, ['Lớp Phụ Đạo']), el('div', { class: 'sp' }, D.vp ? [cp] : [])]));
    var sl = D.sl.filter(function (s) { return s.d >= D.nay || kidsOf(s.s).length; }), cu = sl.filter(function (s) { return s.d < D.nay; }).reverse(), moi = sl.filter(function (s) { return s.d >= D.nay; });
    var o1 = el('input', { type: 'search', 'aria-label': 'Tìm trong lịch phụ đạo', placeholder: 'Tên bé, lớp, tên cô hoặc ngày (3/1)', autocomplete: 'off', enterkeyhint: 'search' }), bao = el('span', { class: 'mut', role: 'status' }), lich = el('div', { style: 'display:contents' }), veBang = null; o1.value = TIM;
    var xoa = btn('Xoá', '', function () { o1.value = ''; tim(); o1.focus(); });
    var tim = function () { TIM = o1.value.trim(); xoa.hidden = !TIM; var n = veLich(), m = veBang ? veBang() : null; bao.textContent = TIM ? 'Tìm thấy ' + n + ' buổi' + (m == null ? '' : ', ' + m + ' dòng trong danh sách bé') + '.' : ''; };
    o1.oninput = tim;
    pg.append(el('form', { class: 'tim', role: 'search' }, [o1, el('button', { class: 'pd2-b r', type: 'submit' }, ['🔍 Tìm kiếm']), xoa, bao])); pg.lastChild.onsubmit = function (e) { e.preventDefault(); tim(); if (!TIM) o1.focus(); };
    var tile = function (s) {
      var ks = kidsOf(s.s), ten1 = []; ks.forEach(function (r, i) { if (i) ten1.push(', '); ten1.push(TIM && !hopBuoi(TIM, s) && hopBuoi(TIM, s, r) ? el('mark', {}, [ngan(r)]) : ngan(r)); });
      var b = el('button', { class: 'se' + (s.d === D.nay ? ' n' : ''), type: 'button' }, [el('span', { class: 'nm' }, [(s.d === D.nay ? 'Hôm nay ' : thu(s.d) + ' ') + dmy(s.d) + ' · ' + s.gio]),
        el('span', {}, [D.vp ? co(s.gv) + ' · ' : '', D.vp ? el('strong', {}, [ks.length + ' bé']) : '']), el('span', {}, s.off ? ['Nghỉ: ' + s.off] : ks.length ? ten1 : ['Chưa có bé đăng ký'])]);
      b.disabled = !!s.off; b.onclick = function () { session(pg, s, function () { home(pg); }); scrollTo({ top: Math.max(0, pg.getBoundingClientRect().top + scrollY - 90) }); }; return b;
    };
    /* buổi có bé + 4 buổi gần nhất, các buổi trống phía sau gập lại. Đang tìm thì hiện mọi buổi khớp */
    function veLich() {
      var khop = function (s) { return !TIM || hopBuoi(TIM, s) || kidsOf(s.s).some(function (r) { return hopBuoi(TIM, s, r); }); }, m = moi.filter(khop), c = cu.filter(khop); lich.textContent = '';
      if (!sl.length) lich.append(el('p', { class: 'pd2-em' }, [D.vp ? 'Lịch dạy chưa có buổi PHỤ ĐẠO nào trong 4 tuần tới.' : 'Cô chưa có buổi phụ đạo nào trong 4 tuần tới.']));
      else if (!m.length && !c.length) lich.append(el('p', { class: 'pd2-em' }, ['Không có buổi phụ đạo nào khớp "' + TIM + '".']));
      if (m.length) {
        var gan = TIM ? m : m.filter(function (s, i) { return i < 4 || kidsOf(s.s).length; }), xa = m.length - gan.length, gd = el('div', { class: 'ses' }, gan.map(tile)); lich.append(gd);
        if (xa) { var mb = btn('Xem thêm ' + xa + ' buổi chưa có bé', '', function () { gd.replaceChildren.apply(gd, m.map(tile)); mb.remove(); }); mb.style.alignSelf = 'flex-start'; lich.append(mb); }
      }
      if (c.length) lich.append(el('h3', {}, ['Các buổi vừa qua']), el('div', { class: 'ses' }, c.map(tile)));
      return m.length + c.length;
    }
    pg.append(lich);
    if (!D.vp) { tim(); return; }
    /* phụ huynh tự nhập 1 tên, chọn vài ngày: gộp thành 1 ô, xác nhận 1 lần */
    var nh = {}; D.rows.forEach(function (r) { if (r.st === 'ten') { var k = fold(r.ten + '|' + r.nick + '|' + r.lop); (nh[k] = nh[k] || []).push(r); } });
    Object.keys(nh).forEach(function (k) { pg.append(tenBox(pg, nh[k])); });
    var F = [['Tất cả', null], ['Chờ lịch', 'cho'], ['Đã đặt lịch', 'dat'], ['Đã phụ đạo', 'xong']], fk = null, wh = el('div', { class: 'wh' }), fl = el('div', { class: 'flt2' });
    var all = D.rows.filter(function (r) { return r.st !== 'ten'; }), O = { cho: 0, dat: 1, xong: 2 };
    all.sort(function (a, b) { return O[a.st] - O[b.st] || (a.st === 'cho' ? (a.vang < b.vang ? -1 : 1) : a.st === 'dat' ? (a.s < b.s ? -1 : 1) : (a.s < b.s ? 1 : -1)); });
    F.forEach(function (f) { var b = btn(f[0], '', function () { fk = f[1]; tb(); }); b._k = f[1]; fl.append(b); });
    function gvTd(l, g, trong) { return el('td', { 'data-l': l, style: 'white-space:nowrap' }, [g ? el('strong', {}, [co(g)]) : el('span', { class: 'mut' }, [trong])]); }
    function tb() {
      [].forEach.call(fl.children, function (b) { b.setAttribute('aria-pressed', String(b._k === fk)); }); wh.textContent = '';
      var K = TIM ? all.filter(function (r) { return hopBe(TIM, r); }) : all, L = K.filter(function (r) { return !fk || r.st === fk; });
      [].forEach.call(fl.children, function (b, i) { b.textContent = F[i][0] + ' ' + K.filter(function (r) { return !b._k || r.st === b._k; }).length; });
      if (!L.length) { wh.append(el('p', { style: 'padding:14px 4px' }, [TIM ? 'Không có bé nào khớp "' + TIM + '"' + (fk ? ' ở mục này.' : '.') : 'Chưa có bé nào. Bé vắng sẽ tự vào đây sau khi điểm danh.'])); return K.length; }
      wh.append(el('table', {}, [el('thead', {}, [el('tr', {}, ['Bé', 'GV chủ nhiệm', 'Vắng', 'Lesson plan', 'Nội dung cần hỗ trợ', 'GV phụ đạo', 'Buổi phụ đạo', ''].map(function (x) { return el('th', { scope: 'col' }, [x]); }))]),
        el('tbody', {}, L.map(function (r) {
          var dd = dayOf(D.all, r), tr = el('tr', {}, [el('td', { 'data-loc': r.lop }, [el('strong', {}, [ten(r)]), el('br'), r.lop]), gvTd('GV chủ nhiệm', chuNhiem(r), 'Chưa rõ'), el('td', { 'data-l': 'Vắng', style: 'white-space:nowrap' }, r.vang ? [dmy(r.vang), el('br'), r.buoi ? 'Day ' + r.buoi : ''] : ['Chưa có']),
            el('td', { 'data-l': 'Lesson plan' }, [planA(r, dd)]), el('td', { 'data-l': 'Cần hỗ trợ', 'data-loc': r.nd ? 'Đã ghi chú' : 'Chưa ghi chú' }, r.nd ? [r.nd, el('br'), el('span', { class: 'mut' }, [co(r.ngnd) + ' ghi'])] : [el('span', { class: 'mut' }, ['Cô chưa ghi chú'])]),
            gvTd('GV phụ đạo', r.gvpd, 'Chưa có lịch'),
            el('td', { 'data-l': 'Buổi phụ đạo', 'data-loc': { cho: 'Chờ lịch', dat: 'Đã đặt lịch', xong: 'Đã phụ đạo' }[r.st] + (lechLich(r) ? '|Lịch dạy đã đổi' : '') }, [r.st === 'cho' ? '' : thu(r.ngay) + ' ' + dmy(r.ngay) + ', ' + r.gio, r.st === 'cho' ? '' : el('br'), el('span', { class: 'tag ' + { cho: 'k', dat: 'b', xong: 'g' }[r.st] }, [r.st === 'cho' ? (r.lv.length ? 'Vắng phụ đạo ' + dmy(r.lv[r.lv.length - 1]) + ', chờ lịch mới' : 'Chờ phụ huynh') : r.st === 'dat' ? 'Đã đăng ký' : 'Đã phụ đạo']), lechLich(r) ? el('br') : '', lechLich(r) ? el('span', { class: 'tag k' }, ['Lịch dạy đã đổi, bấm Sửa']) : '']),
            el('td', {}, [el('div', { class: 'nut2' }, [btn(r.st === 'cho' ? 'Nhập buổi' : r.st === 'dat' ? 'Sửa' : 'Xem', 'o', function () { r.st === 'xong' ? xem(pg, r) : xep(pg, r); }), r.st === 'xong' && D.nhieu ? btn('Thêm buổi', 'o', function () { xep(pg, r); }) : ''])])]);
          return tr;
        }))]));
      return K.length;
    }
    pg.append(fl, wh); veBang = tb; tim();
  }
  function lai(pg) { return load().then(function () { home(pg); }); }
  function xem(pg, r) { var s = D.sl.filter(function (x) { return x.s === r.s; })[0] || { s: r.s, d: r.ngay, gio: r.gio, gv: r.gvpd }; opened = r.id; session(pg, s, function () { home(pg); }); }
  /* văn phòng nhập, đổi, bỏ các buổi phụ đạo của 1 bé + sửa ghi chú. 1 bé chọn được nhiều buổi (D.nhieu = số buổi tối đa; Apps Script bản cũ không có thì chỉ 1 buổi) */
  function xep(pg, r) {
    var n = D.nhieu || 1, cung = D.rows.filter(function (x) { return fold(x.ten) === fold(r.ten) && x.lop === r.lop; }), cu = n > 1 ? cung.filter(function (x) { return x.st === 'dat'; }).map(function (x) { return x.s; }).filter(function (s, i, a) { return a.indexOf(s) === i; }) : r.s ? [r.s] : [];
    var chon = cu.slice(), msg = el('p', { class: 'er', role: 'alert' }), dem = el('strong', { role: 'status' }), box = el('div', { class: 'sl2' }), nd = el('textarea', { rows: 3, id: 'pd2-nd', maxlength: 1000 }), vang = cung.filter(function (x) { return x.vang && (x.st === 'cho' || x.st === 'dat'); }).length; nd.value = r.nd;
    var sl = D.sl.filter(function (s) { return s.d >= D.nay && !s.off; });
    /* buổi bé đang giữ mà lịch dạy đã đổi, hoặc đã qua chưa điểm danh: vẫn hiện để bỏ hoặc đổi */
    if (n > 1) cu.forEach(function (s) { if (!sl.some(function (x) { return x.s === s; })) { var p = s.split('|'); sl.push({ s: s, d: p[0], gio: p[1], gv: p[2], le: p[0] < D.nay ? 'Đã qua, chưa điểm danh' : 'Lịch dạy đã đổi' }); } });
    sl.sort(function (a, b) { return a.s < b.s ? -1 : 1; });
    function ve() { [].forEach.call(box.children, function (y) { if (y._s) y.setAttribute('aria-pressed', String(chon.indexOf(y._s) >= 0)); }); dem.textContent = 'Đã chọn ' + chon.length + ' buổi' + (vang ? ', bé vắng ' + vang + ' buổi cần bù.' : '.'); }
    sl.forEach(function (s) {
      var b = el('button', { type: 'button' }, [el('strong', {}, [thuDm(s.d)]), el('br'), s.gio + ', ' + co(s.gv), s.le ? el('br') : '', s.le ? el('span', { class: 'tag k', style: 'white-space:normal' }, [s.le]) : '']); b._s = s.s;
      b.onclick = function () {
        var i = chon.indexOf(s.s); msg.textContent = '';
        if (i >= 0) chon.splice(i, 1); else if (n === 1) chon = [s.s]; else if (chon.length < n) chon.push(s.s); else msg.textContent = 'Mỗi bé giữ tối đa ' + n + ' buổi. Bấm bỏ 1 buổi trước nhé.';
        ve();
      }; box.append(b);
    });
    if (!box.children.length) box.append(el('p', {}, ['Lịch dạy chưa có buổi phụ đạo nào sắp tới.'])); ve();
    var d = dlg(ten(r), [el('p', {}, [r.lop + (r.vang ? ' · Vắng ' + thuDm(r.vang) : '') + (chuNhiem(r) ? ' · Chủ nhiệm: ' + co(chuNhiem(r)) : '')]), n > 1 ? dem : '', box, el('p', { class: 'mut' }, [n > 1 ? 'Bấm chọn được nhiều buổi. Bấm lại buổi đang chọn để bỏ.' : 'Bấm lại buổi đang chọn để bỏ lịch, bé sẽ về danh sách chờ.'])].concat(r.st === 'xong' ? [] : [el('label', { for: 'pd2-nd' }, ['Nội dung cần hỗ trợ']), nd], [msg,
      el('div', { class: 'acts' }, [btn('Lưu', 'r', function (b) {
        var them = chon.filter(function (s) { return cu.indexOf(s) < 0; }), bo = cu.filter(function (s) { return chon.indexOf(s) < 0; }); b.disabled = true; msg.textContent = '';
        Promise.resolve(nd.value !== r.nd && post({ type: 'pd_ghi', id: r.id, nd: nd.value })).then(function () { return (them.length || bo.length) && post(n > 1 ? { type: 'pd_xep', id: r.id, them: them, bo: bo } : { type: 'pd_xep', id: r.id, s: chon[0] || '' }); }).then(function () { return lai(pg); }).then(function () { d.close(); }).catch(function (e) { b.disabled = false; msg.textContent = loi(e); });
      }), btn('Đóng', 'o', function () { d.close(); })])]));
  }
  /* tên phụ huynh tự nhập, chưa khớp bé nào */
  function tenBox(pg, rs) {
    var r = rs[0], g = (r.goi || [])[0], msg = el('p', { class: 'er', role: 'alert' }), go = function (b, o) { b.disabled = true; msg.textContent = ''; rs.reduce(function (p, x) { return p.then(function () { return post(Object.assign({ type: 'pd_ten', id: x.id }, o)); }); }, Promise.resolve()).then(function () { return lai(pg); }).catch(function (e) { b.disabled = false; msg.textContent = loi(e); }); };
    var chu = [r.ten, r.nick, r.lop].filter(Boolean).join(', ');
    return el('div', { class: 'tn' }, [el('span', { class: 'tag k' }, ['Cần xác nhận tên']), el('p', {}, ['Phụ huynh nhập ', el('strong', {}, ['"' + chu + '"']), ', ' + rs.map(function (x) { return thuDm(x.ngay); }).join(', ') + '. '].concat(g ? ['Gần giống ', el('strong', {}, [ten(g) + ', ' + g.lop]), '.'] : ['Không giống bé nào trong danh sách.']))].concat(
      g ? [btn('Đúng bé này', 'r', function (b) { go(b, { ten: g.ten, lop: g.lop }); })] : [], (r.goi || []).length > 1 ? [btn('Chọn bé khác', 'o', function () {
        var d = dlg('Chọn bé', [el('p', {}, ['Phụ huynh nhập "' + chu + '".']), el('div', { class: 'sl2' }, r.goi.slice(1).map(function (x) { return btn(ten(x) + ', ' + x.lop, 'o', function (b) { d.close(); go(b, { ten: x.ten, lop: x.lop }); }); })), el('div', { class: 'acts' }, [btn('Đóng', 'o', function () { d.close(); })])]);
      })] : [], [btn('Nhập lại', 'o', function () {
        var a = el('input', { id: 'pd2-a', value: r.ten, maxlength: 60 }), c = el('input', { id: 'pd2-c', value: r.lop, maxlength: 40 });
        var d = dlg('Nhập lại tên bé', [el('label', { for: 'pd2-a' }, ['Họ tên đầy đủ như trong danh sách học sinh']), a, el('label', { for: 'pd2-c' }, ['Lớp']), c, el('div', { class: 'acts' }, [btn('Lưu', 'r', function (b) { d.close(); go(b, { ten: a.value, lop: c.value, nick: r.nick }); }), btn('Đóng', 'o', function () { d.close(); })])]);
      }), btn('Bỏ', '', function (b) { if (confirm('Bỏ đăng ký "' + chu + '"?')) go(b, { bo: 1 }); }), msg]));
  }

  /* ---------- ô LỚP PHỤ ĐẠO của giáo viên chủ nhiệm ---------- */
  function box(root) {
    css1(); root.textContent = '';
    return load().then(function () {
      var L = D.rows.filter(function (r) { return r.gv === U && (r.st === 'cho' || r.st === 'dat'); }); if (!L.length) return;
      L.sort(function (a, b) { return !!a.nd - !!b.nd || ((a.ngay || '9') < (b.ngay || '9') ? -1 : 1); });
      var ghi = el('div'), kids = el('div', { class: 'kids' }), wrap = el('section', { class: 'pd2 bx', 'aria-label': 'Lớp Phụ Đạo' }, [el('div', { class: 'hd' }, [boo('starters'), el('div', {}, [el('h2', {}, ['LỚP PHỤ ĐẠO']), 'Bấm tên bé để ghi nội dung cần hỗ trợ.'])]), kids, ghi]);
      root.textContent = ''; root.append(wrap); var cur = L.filter(function (r) { return r.id === opened; })[0] || null; opened = null;
      function paint() {
        kids.textContent = '';
        L.forEach(function (r) {
          var b = el('button', { class: 'kid', type: 'button', 'aria-expanded': String(r === cur) }, [el('span', { class: 'nm' }, [ten(r)]), el('span', {}, [r.lop + (r.vang ? ' · Vắng ' + dmy(r.vang) : '')]), el('span', {}, [r.st === 'dat' ? thu(r.ngay) + ' ' + dmy(r.ngay) + ', ' + r.gio + ', ' + co(r.gvpd) : 'Phụ huynh chưa chọn buổi']), el('span', { class: 'tag ' + (r.nd ? 'g' : 'k') }, [r.nd ? 'Đã ghi chú' : 'Cần ghi chú'])]);
          b.onclick = function () { cur = cur === r ? null : r; paint(); }; kids.append(b);
        });
        ghi.textContent = ''; if (!cur) return;
        var r = cur, t = el('textarea', { rows: 3, id: 'pd2-ght', maxlength: 1000, placeholder: 'Bé cần ôn phần nào của buổi đã nghỉ?' }), msg = el('p', { class: 'er', role: 'status' }); t.value = r.nd;
        ghi.append(el('div', { class: 'ghi' }, [el('h3', { style: 'font-size:22px' }, [ten(r)]), el('span', {}, ['Lesson plan: ', planA(r, dayOf(D.all, r))]), el('label', { for: 'pd2-ght', style: 'margin:0' }, ['Nội dung cần hỗ trợ']), t, msg, btn('Lưu ghi chú', 'r', function (b) {
          b.disabled = true; msg.className = 'er'; msg.textContent = '';
          post({ type: 'pd_ghi', id: r.id, nd: t.value }).then(function (j) { r.nd = j.row.nd; r.ngnd = j.row.ngnd; put(j.row); paint(); var m = ghi.querySelector('.er'); m.className = 'okm'; m.textContent = 'Đã lưu ghi chú.'; }, function (e) { b.disabled = false; msg.textContent = loi(e); });
        })]));
      }
      paint();
    }, function () {});   /* Apps Script bản cũ: không hiện ô này */
  }

  /* ---------- nhãn điểm danh trên ô lớp ---------- */
  var ngay = iso(new Date()), DAY = {}, tags = [], subs = [];
  function onDay(c) { var wd = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][new Date(ngay + 'T00:00:00').getDay()]; return String(c.days || '').split(/\s*[–-]\s*/).indexOf(wd) >= 0 && !(c.last && c.last < ngay); }
  function fill(t) {
    var j = DAY[t.d], x = j && j.lop && (j.lop[t.c.lop]); t.el.className = 'dd-t'; t.el.textContent = '';
    if (!j || !j.lop) return; if (x) { t.el.className = 'dd-t y'; t.el.textContent = 'Có mặt ' + x.c + ' · Vắng ' + x.v; } else t.el.textContent = 'Chưa điểm danh';
  }
  function tag(c) { if (!VP || ngay > iso(new Date()) || !onDay(c)) return null; var t = { c: c, d: ngay, el: el('span', { class: 'dd-t' }) }; tags = tags.filter(function (x) { return x.el.isConnected || x.d === ngay; }); tags.push(t); fill(t); return t.el; }
  function fetchDay(d) {
    if (!VP) return; post({ type: 'dd_day', ngay: d }).then(function (j) { DAY[d] = j; }, function (e) { DAY[d] = { loi: loi(e) }; }).then(function () { tags.forEach(function (t) { if (t.d === d) fill(t); }); subs.forEach(function (f) { f(d, DAY[d]); }); });
  }
  function setDay(d) { var x = d !== ngay; ngay = d; if (VP && (x || !DAY[d])) { if (DAY[d]) subs.forEach(function (f) { setTimeout(function () { f(d, DAY[d]); }); }); else fetchDay(d); } }

  /* ---------- nút Điểm danh trong bảng bài tập của lớp ---------- */
  function diemDanh(c, d, r, bar) {
    css1(); var b = el('button', { class: 'pill solid', type: 'button' }, ['Điểm danh']), tb = d.querySelector('table'), on = false; bar.append(b);
    b.onclick = function () { if (!on) { on = true; mo(''); } };
    function mo(ng) {
      b.disabled = true; b.textContent = 'Đang tải…';
      post({ type: 'dd_load', lop: c.lop, ngay: ng }).then(function (j) { b.remove(); ve(j); }, function (e) { b.disabled = false; b.textContent = 'Điểm danh'; on = false; ft().replaceChildren(el('p', { class: 'er', role: 'alert' }, [loi(e)])); });
    }
    function ft() { var f = d.querySelector('.dd-ft'); if (!f) { f = el('div', { class: 'dd-ft' }); d.querySelector('.tb').after(f); } return f; }
    function ve(j) {
      if (window.PKCot) PKCot.goc(tb);   /* bảng đang lọc / sắp xếp thì trả về thứ tự danh sách lớp trước khi ghép cột điểm danh */
      [].forEach.call(d.querySelectorAll('.ddc,.ddh,tr.ddn'), function (x) { x.remove(); });
      var V = {}, moi = !j.ds.some(function (x) { return x.v; }), hr = tb.tHead.rows[0], body = tb.tBodies[0], da = {}; j.ds.forEach(function (x) { V[x.t] = x.v || 'c'; });
      var sel = el('select', { 'aria-label': 'Ngày điểm danh' }, j.buois.map(function (x) { return el('option', { value: x[0] }, [(x[0] === j.nay ? 'Hôm nay ' : ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][new Date(x[0] + 'T00:00:00').getDay()] + ' ') + dmy(x[0]) + (x[1] ? ' · Day ' + x[1] : '')]); }));
      sel.value = j.ngay; sel.onchange = function () { sel.disabled = true; mo(sel.value); }; hr.cells[0].after(el('th', { class: 'ddh', scope: 'col' }, [sel]));
      function cell(x) {
        if (!x) return el('td', { class: 'ddc' }); var g = el('div', { class: 'ddg' }), a = btn('Có mặt', 'c', function () { V[x.t] = 'c'; p(); dem(); }), v = btn('Vắng', 'v', function () { V[x.t] = 'v'; p(); dem(); });
        function p() { a.setAttribute('aria-pressed', String(V[x.t] === 'c')); v.setAttribute('aria-pressed', String(V[x.t] === 'v')); } p(); g.append(a, v); return el('td', { class: 'ddc' }, [g]);
      }
      [].forEach.call(body.rows, function (tr, i) { var s = r.s[i], x = s && j.ds.filter(function (y) { return !da[y.t] && fold(y.t) === fold(s[0]); })[0]; if (x) da[x.t] = 1; tr.cells[0].after(cell(x)); });
      j.ds.forEach(function (x) { if (!da[x.t]) body.append(el('tr', { class: 'ddn' }, [el('th', { class: 'n', scope: 'row' }, [x.n || given(x.t), el('small', {}, [x.n ? x.t : ''])]), cell(x)].concat(r.d.map(function () { return el('td', { class: 'kn' }, ['–']); }), [el('td', { class: 'kn av' }, ['–'])]))); });
      var f = ft(), t = el('p', { role: 'status' }), luu = el('button', { class: 'btn', type: 'button' }, ['Lưu điểm danh']); f.replaceChildren(t, luu);
      function dem(msg) {
        var vs = j.ds.filter(function (x) { return V[x.t] === 'v'; }).map(function (x) { return x.n || given(x.t); });
        t.replaceChildren(el('strong', {}, ['Có mặt ' + (j.ds.length - vs.length) + ' · Vắng ' + vs.length + '. ']), msg || (vs.length ? vs.join(', ') + ' vào danh sách chờ phụ đạo sau khi lưu.' : moi ? 'Bé nào vắng thì bấm Vắng, rồi Lưu.' : j.ai ? j.ai + ' điểm danh lúc ' + j.luc.slice(11) + ' ngày ' + dmy(j.luc) + '.' : ''));
      }
      if (!j.ds.length) { t.textContent = 'Lớp này chưa có học sinh trong DS HS.'; luu.remove(); return; }
      dem(); d.querySelector('.tb').scrollLeft = 0;
      luu.onclick = function () {
        luu.disabled = true; luu.textContent = 'Đang lưu…';
        post({ type: 'dd_save', lop: c.lop, ngay: j.ngay, ds: j.ds.map(function (x) { return [x.t, V[x.t]]; }) }).then(function (k) { luu.disabled = false; luu.textContent = 'Lưu điểm danh'; dem(el('span', { class: 'okm' }, ['Đã lưu điểm danh ' + dmy(k.ngay) + '.'])); fetchDay(k.ngay); },
          function (e) { luu.disabled = false; luu.textContent = 'Lưu điểm danh'; dem(el('span', { class: 'er' }, [loi(e)])); });
      };
    }
  }

  /* nút Phụ đạo trên thanh menu Văn phòng */
  function nav(wb) {
    var menu = document.querySelector('header nav'), home1 = menu.querySelector('a.on'), hero = wb.previousElementSibling, bx = el('div', { class: 'wr body', hidden: '' }), a = el('a', { href: '#phu-dao' }, ['🎟 Phụ đạo']);
    wb.after(bx); home1.after(a);
    function show(on) { bx.hidden = !on; wb.hidden = on; hero.hidden = on; a.classList.toggle('on', on); home1.classList.toggle('on', !on); if (on) page(bx); scrollTo(0, 0); }
    a.onclick = function (e) { e.preventDefault(); e.stopPropagation(); [].forEach.call(menu.querySelectorAll('a.on'), function (x) { if (x !== a && x !== home1) home1.click(); }); show(true); };
    menu.addEventListener('click', function (e) { var x = e.target.closest('a'); if (x && x !== a && !bx.hidden) { show(false); if (x === home1) { e.preventDefault(); e.stopPropagation(); } } }, true);
    PKPD.open = function (id) { opened = id; show(true); };
  }
  window.PKPD = {
    init: function (ep, u, p, o) { EP = ep; U = u; P = p; VP = !!(o && o.vp); LOP = o && o.classes || []; css1(); PKC.tag = VP ? tag : null; PKC.dd = VP ? diemDanh : null; if (VP) fetchDay(ngay); },
    setDay: setDay, onDay: function (f) { subs.push(f); if (DAY[ngay]) f(ngay, DAY[ngay]); }, page: page, cho: function () { return post({ type: 'pd' }).then(function (j) { return j.rows.filter(function (r) { return r.st === 'cho'; }); }); }, box: box, nav: nav, focus: function (id) { opened = id; }, thuDm: thuDm, open: null
  };
})();
