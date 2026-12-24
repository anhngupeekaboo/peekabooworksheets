/* 🐻 BOO NHẮC VIỆC: Boo đứng góc phải dưới trang Văn phòng, Dashboard và trang Giáo viên.
   Văn phòng, Dashboard: PKBoo.vp({ EP, u, p }) đọc Apps Script (type: boo) 3 phút 1 lần, gọi đúng tên người đang trực theo Lịch văn phòng.
     - Điểm danh: lớp đã học 30 phút mà chưa lưu điểm danh.
     - Gửi bài: từ 20:45 (hoặc 15 phút trước khi ca cuối tan) tới khi bấm Đã gửi / Không có bài; tới 21:00 thì gấp.
     - Thứ Bảy, Chủ nhật: chọn ca tuần sau (gọi tên người chưa chọn), lịch phụ đạo 2 tuần tới (Ms. Hoài).
     - Phiếu nhận xét: giáo viên còn 2 ngày hoặc đã trễ (office/pnx.js báo qua sự kiện pk:pnx).
   Giáo viên: PKBoo.gv([{ lop, left, go }], { gv, classes }) chỉ nhắc phiếu nhận xét của lớp mình.
   Bấm vào Boo: mở "Boo biết tuốt" để chat (office/boo-chat.js trả lời). Boo tự mở ra thì hiện phần Deadline trước.
   Sửa lời Boo: phần LOI. Sửa tên gọi: phần TEN (khoá viết hoa không dấu như office/ten-vp.js). */
(function () {
  var TEN = { HOAI: 'Hũ Hòi', GIANG: 'Ms. Giang', QUYNH: 'Trúc Quỳnh', 'V.ANH': 'Vân Anh', VY: 'Tường Vy', 'N.ANH': 'Ngọc Anh' };
  var LOI = {
    chao: 'Deadline gì chưa người đẹp?',
    xong: 'Deadline xong hết rồi, người đẹp giỏi quáaa!',
    dd: '{ten} đi điểm danh cho toiii',
    bg: '{ten} gửi bài cho lớp đi nèee',
    bgGap: '9 giờ rồi, {ten} gửi bài cho lớp liền nhaaa',
    vp: '{ten} vào chọn lịch làm việc ngay cho tôiiiiiii',
    vpChot: 'Mọi người chọn ca xong rồi, chốt lịch thôiii',
    pd: 'Hũ Hòi xếp lịch phụ đạoooo. Nhớ xếp 2 tuần nha hơmmm',
    nx: 'Phiếu nhận xét tới hạn rồi kìaaa'
  };
  /* dáng Boo (theme/boo, vẽ ở tools/theme/boo.py) cho từng việc */
  var HINH = { dd: 'het', bg: 'nan', bgGap: 'dongho', vp: 'mega', pd: 'boc', nx: 'boc', xong: 'quay', nhieu: 'xiu', chao: 'dieu', chat: 'bietuot' };
  var HOC = 30, GUI = 20 * 60 + 45, GAP = 21 * 60, LAU = 3 * 60e3, NGU = 10 * 60e3;
  var IMG = new URL('../theme/boo/', document.currentScript.src).href;
  var CSS = '.pkboo{position:fixed;right:14px;bottom:12px;z-index:45;display:flex;flex-direction:column;align-items:flex-end;gap:10px;font:600 16px/1.4 Nunito,sans-serif;color:#22264A;pointer-events:none}.pkboo>*{pointer-events:auto}.pkboo button{all:unset;box-sizing:border-box;cursor:pointer;pointer-events:auto}.pkboo [hidden]{display:none!important}' +
    '.pkboo .boo-m{position:relative;display:flex;flex-direction:column;align-items:center;width:132px}.boo-m img{display:block;width:112px;height:104px;object-fit:contain;object-position:50% 100%;filter:drop-shadow(0 4px 7px rgba(34,38,74,.25));transform-origin:50% 100%}.boo-m span{margin-top:-6px;position:relative;background:#33479C;color:#fff;border:2px solid #fff;border-radius:99px;padding:3px 12px 4px;font:800 15px/1.2 "Baloo 2",Nunito,sans-serif;white-space:nowrap;box-shadow:0 3px 8px rgba(34,38,74,.25);text-align:center}.boo-m span small{display:block;font:700 12px/1.2 Nunito,sans-serif;color:#FFE88A}.pkboo .boo-m:focus-visible span{outline:3px solid #F5931E}' +
    '.boo-m b{position:absolute;top:2px;right:8px;min-width:30px;height:30px;border-radius:99px;background:#C8102E;border:2px solid #fff;color:#fff;font:800 16px/26px Nunito,sans-serif;text-align:center;padding:0 6px;box-sizing:border-box}.boo-m b:empty{display:none}' +
    '.boo-b{position:relative;box-sizing:border-box;display:flex;flex-direction:column;width:min(410px,calc(100vw - 20px));max-height:min(600px,calc(100dvh - 180px));background:#FFFBEA;border:3px solid #FFD204;border-radius:26px;box-shadow:0 10px 32px rgba(34,38,74,.24);overflow:hidden}.boo-b.gap{border-color:#C8102E}' +
    '.boo-t{flex:none;display:flex;align-items:center;gap:6px;padding:10px 12px;background:#FFE88A}.pkboo .boo-t button{border-radius:99px;padding:6px 14px;font-weight:800;font-size:16px;color:#33479C}.pkboo .boo-t button[aria-pressed=true]{background:#33479C;color:#fff}.pkboo .boo-t .boo-x{margin-left:auto;font-size:15px;padding:6px 10px}.pkboo button:focus-visible{outline:3px solid #F5931E;outline-offset:1px}' +
    '.boo-c{flex:1;min-height:0;overflow:auto;padding:12px 14px 14px;overscroll-behavior:contain}.boo-h{display:flex;align-items:center;gap:10px}.boo-h img{flex:none;width:84px;height:78px;object-fit:contain}.boo-h h2{flex:1;margin:0;font:800 22px/1.25 "Baloo 2",Nunito,sans-serif;color:#33479C}' +
    '.boo-g{display:grid;grid-template-columns:72px 1fr;gap:2px 10px;margin:10px 0 0;padding:10px 12px;background:#fff;border-radius:18px;align-items:start}.boo-g>img{width:72px;height:68px;object-fit:contain}.boo-g>p{margin:0;align-self:center;font:800 18px/1.3 "Baloo 2",Nunito,sans-serif}.boo-g.gap>p{color:#C8102E}' +
    '.boo-g ul{grid-column:1/-1;list-style:none;margin:0;padding:0}.boo-g li{display:flex;flex-wrap:wrap;align-items:center;gap:6px 8px;padding:7px 0;border-top:1px solid #F4ECD0}.boo-g li>span{flex:1 1 130px;min-width:0;font-weight:800;font-size:16px}.boo-g small{display:block;font-weight:600;font-size:14px;color:#5B5F80}' +
    '.pkboo .boo-n{background:#33479C;color:#fff;font-weight:800;font-size:15px;border:2px solid #33479C;border-radius:99px;padding:6px 13px;white-space:nowrap}.pkboo .boo-n.w{background:#fff;color:#33479C}.pkboo .boo-n[disabled]{opacity:.55;cursor:default}.boo-e{margin:10px 0 0;color:#C8102E;font-weight:700}' +
    '.boo-l{display:flex;flex-direction:column;gap:10px}.boo-u{align-self:flex-end;max-width:80%;background:#33479C;color:#fff;border-radius:18px 18px 4px 18px;padding:8px 14px;font-weight:700;overflow-wrap:anywhere}.boo-r{display:grid;grid-template-columns:62px 1fr;gap:6px;align-items:end}.boo-r>img{width:62px;height:58px;object-fit:contain}.boo-r>div{justify-self:start;background:#fff;border-radius:18px 18px 18px 4px;padding:9px 14px;overflow-wrap:anywhere}.boo-r p{margin:0;font-weight:700}.boo-r :is(ul,ol){margin:4px 0 0;padding:0 0 0 20px}.boo-r li{margin:2px 0}.boo-r .boo-n{margin-top:8px}' +
    '.boo-k{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 0}.pkboo .boo-k button{border:2px solid #FFD204;background:#fff;border-radius:99px;padding:5px 12px;font-weight:700;font-size:15px;color:#33479C}' +
    '.boo-f{flex:none;display:flex;gap:8px;padding:10px 12px;border-top:2px solid #FFE88A;background:#fff}.boo-f input{flex:1;min-width:0;box-sizing:border-box;height:44px;border:2px solid #E7D68C;border-radius:99px;padding:0 16px;font:600 16px Nunito,sans-serif;color:#22264A;background:#fff}.boo-f input:focus{outline:none;border-color:#33479C}.pkboo .boo-f .boo-n{padding:0 18px;height:44px;line-height:40px}' +
    '@media(prefers-reduced-motion:no-preference){.boo-m.nhay img{animation:booN .45s 4}.boo-m:hover img{animation:booL .5s 2}.boo-g.gap>img{animation:booL .5s 3}}@keyframes booN{30%{transform:scale(1.08,.9)}60%{transform:translateY(-16px) scale(.96,1.06)}}@keyframes booL{25%{transform:rotate(-6deg)}75%{transform:rotate(6deg)}}' +
    '@media(max-width:560px){.pkboo{right:8px;bottom:8px}.pkboo .boo-m{width:104px}.boo-m img{width:80px;height:74px}.boo-m span{font-size:13.5px;padding:2px 10px 3px}.boo-m span small{display:none}.boo-m b{right:4px}.boo-b{max-height:calc(100dvh - 150px)}}@media print{.pkboo{display:none!important}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); }); return e; }
  function pm(t) { return +t.slice(0, 2) * 60 + +t.slice(3, 5); }
  function dm(d) { return +d.slice(8, 10) + '/' + +d.slice(5, 7); }
  function goi(s) { var k = String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'D').toUpperCase().replace(/^\s*MS\.?\s+/, '').replace(/\s+TA\s*$/, '').replace(/\s+/g, ''); return TEN[k] || (window.PKVP ? PKVP.short(s) : String(s)); }
  function noi(a) { a = a.map(goi); return a.length < 2 ? a[0] || '' : a.slice(0, -1).join(', ') + ' và ' + a[a.length - 1]; }
  function loi(k, ten) { var t = LOI[k].replace('{ten}', ten || 'Cả nhà'); return t; }

  /* người đang trực lúc m (phút); ngoài giờ trực thì lấy ca vừa tan gần nhất */
  function truc(ca, m) {
    var a = ca.filter(function (x) { return x.g.some(function (g) { return m >= pm(g[0]) && m < pm(g[1]); }); }); if (a.length) return a.map(function (x) { return x.ten; });
    var c = 0; ca.forEach(function (x) { x.g.forEach(function (g) { var e = pm(g[1]); if (e <= m && e > c) c = e; }); });
    return c ? ca.filter(function (x) { return x.g.some(function (g) { return pm(g[1]) === c; }); }).map(function (x) { return x.ten; }) : [];
  }
  /* dữ liệu + phút hiện tại → các nhóm việc. gap: gấp, hiện chữ đỏ */
  function viec(D, m, NX) {
    var out = [], ai = noi(truc(D.ca, m)), cuoi = 0; D.ca.forEach(function (x) { x.g.forEach(function (g) { cuoi = Math.max(cuoi, pm(g[1])); }); });
    var dd = D.lop.filter(function (x) { return !x.dd && m >= pm(x.gio) + HOC; });
    if (dd.length) out.push({ k: 'dd', gap: 1, t: loi('dd', ai), ds: dd.map(function (x) { var n = m - pm(x.gio); return { id: 'dd|' + x.lop, lop: x.lop, s: (x.gv ? x.gv + ', ' : '') + 'vào học ' + x.gio + (n < 100 ? ', đã ' + n + ' phút' : '') }; }) });
    var het = cuoi ? Math.min(GAP, cuoi) : GAP, tu = Math.min(GUI, het - 15), bg = m >= tu ? D.lop.filter(function (x) { return !x.bg && pm(x.gio) <= m; }) : [];
    if (bg.length) out.push({ k: 'bg', gap: m >= het, h: m >= het ? 'bgGap' : 'bg', t: loi(m >= GAP ? 'bgGap' : 'bg', ai), ds: bg.map(function (x) { return { id: 'bg|' + x.lop, lop: x.lop, s: (x.gv ? x.gv + ', ' : '') + 'chưa gửi bài' }; }) });
    var T = D.tuan; if (T) {
      var den = new Date(T.w + 'T00:00:00Z'); den = new Date(+den + 6 * 864e5).toISOString();
      if (!T.chot) out.push({ k: 'vp', t: T.chua.length ? loi('vp', noi(T.chua)) : LOI.vpChot, ds: [{ id: 'vp|' + T.w, lop: 'Lịch văn phòng ' + dm(T.w) + ' đến ' + dm(den), s: T.chua.length ? 'Còn ' + T.chua.length + ' người chưa chọn xong' : 'Đang chờ chốt', mo: 'Lịch văn phòng' }] });
      var tr = T.pd.filter(function (x) { return !x.n; });
      if (tr.length) out.push({ k: 'pd', t: LOI.pd, ds: tr.map(function (x) { return { id: 'pd|' + x.w, lop: 'Tuần từ ' + dm(x.w), s: 'Chưa có buổi phụ đạo nào', mo: 'Lịch dạy' }; }) });
    }
    var nx = (NX || []).filter(function (x) { return x.left <= 2; });
    if (nx.length) out.push({ k: 'nx', gap: nx.some(function (x) { return x.left < 0; }), t: LOI.nx, ds: nx.sort(function (a, b) { return a.left - b.left; }).map(function (x) { return { id: 'nx|' + x.lop + '|' + (x.left < 0), lop: x.lop, s: (x.gv ? x.gv + ', ' : '') + (x.left < 0 ? 'trễ ' + -x.left + ' ngày' : x.left ? 'còn ' + x.left + ' ngày' : 'hạn hôm nay'), nx: x }; }) });
    return out;
  }

  var goc = null, bong, nut, tabV, tabC, dong, than, noi2, nhatKy, form, o, xem = 'viec', matViec = 'dieu', LOP = [], GV = '', DS = [], D = null, NX = [], lech = 0, O = null, thay = {}, tay = false, ngu = 0, err = '', truoc = 0, ve0 = '';
  function phut() { var d = new Date(Date.now() + lech + 7 * 36e5); return d.getUTCHours() * 60 + d.getUTCMinutes(); }   /* giờ Việt Nam theo giờ máy chủ, máy sai giờ vẫn đúng */
  function img(k) { return el('img', { src: IMG + k + '.png', alt: '' }); }
  function dung() {
    if (goc) return; var st = el('style'); st.textContent = CSS; document.head.append(st);
    tabV = el('button', { type: 'button', onclick: function () { muc('viec'); } }, ['Deadline']); tabC = el('button', { type: 'button', onclick: function () { muc('chat'); } }, ['Boo biết tuốt']);
    dong = el('button', { type: 'button', class: 'boo-x', onclick: function () { dongLai(); nut.focus(); } }, ['Đóng']);
    than = el('div', { class: 'boo-c' }); noi2 = el('div', { class: 'boo-c', hidden: '', tabindex: '-1' }, [nhatKy = el('div', { class: 'boo-l', role: 'log', 'aria-live': 'polite' })]);
    o = el('input', { type: 'text', maxlength: '200', autocomplete: 'off', 'aria-label': 'Hỏi Boo', placeholder: 'Hỏi Boo gì nè?' });
    form = el('form', { class: 'boo-f', hidden: '', onsubmit: function (e) { e.preventDefault(); var q = o.value.trim(); if (!q) return; o.value = ''; hoi(q); } }, [o, el('button', { type: 'submit', class: 'boo-n' }, ['Hỏi'])]);
    bong = el('div', { class: 'boo-b', role: 'region', 'aria-label': 'Boo', hidden: '' }, [el('div', { class: 'boo-t' }, [tabV, tabC, dong]), than, noi2, form]);
    nut = el('button', { type: 'button', class: 'boo-m', 'aria-expanded': 'false' }, [img(HINH.chao), el('span', {}, ['Boo biết tuốt', el('small', {}, ['Bấm để chat'])]), el('b')]);
    nut.onclick = function () { if (!bong.hidden && xem === 'chat') return dongLai(); tay = true; muc('chat'); hien(true); };
    goc = el('div', { class: 'pkboo' }, [bong, nut]); document.body.append(goc);
    goc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !bong.hidden) { dongLai(); nut.focus(); } }); muc('viec');
  }
  function dongLai() { tay = false; ngu = Date.now() + NGU; hien(false); }
  function muc(k) {
    xem = k; var c = k === 'chat'; tabV.setAttribute('aria-pressed', String(!c)); tabC.setAttribute('aria-pressed', String(c)); than.hidden = c; noi2.hidden = form.hidden = !c;
    if (c && !nhatKy.firstChild) tra({ t: 'Boo biết tuốt đây! Người đẹp muốn hỏi gì nè?', img: HINH.chat, goi: PKBooChat.goiY(boi()) });
    if (c && !bong.hidden) o.focus({ preventScroll: true }); mat();
  }
  function hien(mo) { bong.hidden = !mo; nut.setAttribute('aria-expanded', String(mo)); if (mo && xem === 'chat' && tay) o.focus({ preventScroll: true }); mat(); }
  /* mặt Boo ở góc: đang chat thì đội khăn xem bói, còn lại theo việc gấp nhất */
  function mat() { var k = !bong.hidden && xem === 'chat' ? HINH.chat : matViec, a = IMG + k + '.png'; if (nut.firstChild.src !== a) nut.firstChild.src = a; }
  function boi() {   /* mọi thứ Boo biết, cho boo-chat.js */
    var d = new Date(Date.now() + lech + 7 * 36e5).toISOString().slice(0, 10), H = window.PKHD && PKHD.S, vai = GV ? ['gv', 'hs'] : ['vp', 'db', 'hs'], hd = [];
    if (H) vai.forEach(function (k) { if (H[k]) hd = hd.concat(H[k][1]); });
    return { classes: LOP, res: window.PKC && PKC.res, D: D, viec: DS, truc: D ? truc(D.ca, phut()) : [], ten: goi, nx: NX, hd: hd, gv: GV, nay: d };
  }
  function tra(a) {
    var b = el('div', {}, [el('p', {}, [a.t])]);
    if (a.ds) b.append(el(a.so ? 'ol' : 'ul', {}, a.ds.map(function (x) { return el('li', {}, [x]); })));
    if (a.lop && !GV) b.append(el('button', { type: 'button', class: 'boo-n', onclick: function () { dongLai(); moLop(a.lop, 1); } }, ['Mở bảng lớp']));
    var r = el('div', { class: 'boo-r' }, [img(a.img || HINH.chat), b]); nhatKy.append(r);
    if (a.goi) nhatKy.append(el('div', { class: 'boo-k' }, a.goi.map(function (q) { return el('button', { type: 'button', onclick: function () { hoi(q); } }, [q]); })));
    return r;
  }
  function hoi(q) {
    nhatKy.append(el('div', { class: 'boo-u' }, [q])); var u = nhatKy.lastChild; tra(PKBooChat.hoi(q, boi()));
    while (nhatKy.children.length > 60) nhatKy.firstChild.remove(); noi2.scrollTop = u.offsetTop - noi2.offsetTop - 8;
  }
  function mucMo(ten) { return [].filter.call(document.querySelectorAll('header button, .wr.body .flt .pill'), function (b) { return b.textContent.indexOf(ten) >= 0; })[0]; }
  function moLop(lop, xemThoi) {   /* mở bảng của lớp rồi bấm sẵn nút Điểm danh (giaovien/cls.js, office/phudao.js) */
    var key = function (s) { return String(s).toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^GRF/, ''); }, r = [].filter.call(document.querySelectorAll('.cc .res'), function (x) { return x._c && key(x._c.lop) === key(lop); })[0];
    if (!r) return false; r.click(); var d = document.querySelector('dialog[open]'), b = d && [].filter.call(d.querySelectorAll('button'), function (x) { return x.textContent === 'Điểm danh'; })[0]; if (b && !xemThoi) b.click(); return !!d;
  }
  function post(o) { return fetch(O.EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: O.u, pw: O.p }, o)) }).then(function (r) { return r.json(); }); }
  function nhan(j) { D = j; lech = j.luc - Date.now(); }
  function nutViec(g, x) {
    var b = function (t, f, c) { return el('button', { type: 'button', class: 'boo-n ' + (c || ''), onclick: f }, [t]); };
    if (g.k === 'dd') return [b('Điểm danh', function () { dongLai(); if (!moLop(x.lop)) { err = 'Chưa mở được lớp ' + x.lop + '. Bấm vào ô lớp để điểm danh nhé.'; muc('viec'); ve(true); hien(true); } })];
    if (g.k === 'bg') {
      var gui = function (st) { return function () {
        [].forEach.call(this.parentNode.querySelectorAll('button'), function (y) { y.disabled = true; }); err = '';
        post({ type: 'boo_gui', lop: x.lop, st: st, truc: noi(truc(D.ca, phut())) }).then(function (j) { if (!j.ok) throw new Error(j.error); nhan(j); ve(true); }).catch(function (e) { err = e instanceof TypeError ? 'Chưa kết nối được. Bấm lại giúp Boo nhé.' : e.message; ve(true); });
      }; };
      return [b('Đã gửi', gui('gui')), b('Không có bài', gui('khong'), 'w')];
    }
    if (x.mo) return mucMo(x.mo) ? [b('Mở lịch', function () { dongLai(); mucMo(x.mo).click(); })] : [];
    if (g.k === 'nx' && x.nx.go) return [b('Làm phiếu', x.nx.go)];
    return [];
  }
  function ve(ep) {
    if (!goc) return;
    var L = D ? viec(D, phut(), NX) : viec({ ca: [], lop: [], tuan: null }, 0, NX), n = L.reduce(function (s, g) { return s + g.ds.length; }, 0), gap = L.some(function (g) { return g.gap; }), khoa = JSON.stringify([L, err]);
    if (!ep && khoa === ve0) return; ve0 = khoa;   /* không vẽ lại khi không có gì đổi, để không mất chỗ đang bấm */
    var moi = false; L.forEach(function (g) { g.ds.forEach(function (x) { if (!thay[x.id]) moi = true; thay[x.id] = 1; }); });
    DS = L; bong.classList.toggle('gap', gap); tabV.textContent = n ? 'Deadline (' + n + ')' : 'Deadline'; dong.textContent = n ? 'Lát nữa' : 'Đóng';
    than.replaceChildren(el('div', { class: 'boo-h' }, [img(n ? HINH.chao : HINH.xong), el('h2', {}, [n ? LOI.chao : LOI.xong])]));
    L.forEach(function (g) {
      than.append(el('div', { class: 'boo-g' + (g.gap ? ' gap' : '') }, [img(HINH[g.h || g.k]), el('p', {}, [g.t]), el('ul', {}, g.ds.map(function (x) { return el('li', {}, [el('span', {}, [x.lop, el('small', {}, [x.s])])].concat(nutViec(g, x))); }))]));
    });
    if (err) than.append(el('p', { class: 'boo-e', role: 'alert' }, [err]));
    nut.lastChild.textContent = n || ''; nut.setAttribute('aria-label', 'Boo biết tuốt, bấm để chat' + (n ? '. Đang có ' + n + ' deadline' : ''));
    matViec = !n ? (truoc ? HINH.xong : HINH.chao) : n >= 8 ? HINH.nhieu : HINH[L[0].h || L[0].k]; mat();
    if (moi) { nut.classList.remove('nhay'); void nut.offsetWidth; nut.classList.add('nhay'); ngu = 0; }
    if (!n && truoc && !tay) { muc('viec'); hien(true); setTimeout(function () { if (!tay && !truoc) hien(false); }, 6000); }
    truoc = n; nhacLai();
  }
  /* tự mở khi có việc mới, hoặc đã hết 10 phút "Lát nữa"; đang mở hộp khác thì chờ */
  function nhacLai() { if (truoc && bong.hidden && Date.now() >= ngu && !document.querySelector('dialog[open]')) { muc('viec'); hien(true); } }
  function tai() { if (document.hidden) return Promise.resolve(); return post({ type: 'boo' }).then(function (j) { if (j.ok && j.lop) { nhan(j); ve(); } }).catch(function () {}); }

  document.addEventListener('pk:pnx', function (e) { NX = e.detail || []; ve(); });
  window.PKBoo = {
    vp: function (x) {
      if (O || window.parent !== window) return; O = x; LOP = x.classes || [];   /* trang mở trong khung của Dashboard: Boo của Dashboard đã nhắc */
      dung(); ve();   /* Apps Script bản cũ chưa có phần boo: vẫn chat được, phần nhắc chờ bản mới */
      tai(); setInterval(tai, LAU); setInterval(function () { ve(); nhacLai(); }, 30e3);
      document.addEventListener('visibilitychange', tai); document.addEventListener('pk:dd', tai);
    },
    gv: function (ds, x) { NX = ds || []; if (x) { GV = x.gv; LOP = x.classes || []; } dung(); ve(); },
    _viec: viec, _truc: truc
  };
})();
