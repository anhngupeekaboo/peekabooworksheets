/* 🎓 ÔN THI CAMBRIDGE: nhóm ôn thi trong Lịch dạy, dùng chung cho Dashboard, Văn phòng, Giáo viên. Không gắn lesson plan.
   PKOnThi.init(EP, u, p) · tai() tải lại · o(d, ca, cas) các ô ôn thi của một ca (office/lich.js) · lop() dạng lớp cho lịch giáo viên (giaovien/lich.js)
   chip(g, d) ô trên lịch · ngay(d, F), the(g, d) ô trong mục Lớp học hôm nay · form(g, ctx) tạo, sửa · xem(id) timeline, giờ thi, kết quả từng bé. Dữ liệu đổi thì trang nhận sự kiện 'pk-ot'.
   bang() bảng 🎓 Bé sắp thi ở My classes, trongLop(c) khung bé thi trong ô lớp (giaovien/index.html).
   Apps Script: ot, ot_luu, ot_xoa; giao bài: assign kèm ot (assign/teach.js, trên trang luyện thi). */
(function () {
  if (window.PKOnThi) return;
  var SITE = new URL('../', document.currentScript.src).href;
  var CAP = [['STARTERS', 'Starters'], ['MOVERS', 'Movers'], ['FLYERS', 'Flyers'], ['KET', 'KET'], ['PET', 'PET']];
  /* kĩ năng và thời lượng, thứ tự giống OT_KN trong Apps Script */
  var KN = { STARTERS: [['Listening', 'khoảng 20 phút'], ['Reading & Writing', '20 phút'], ['Speaking', '3–5 phút']], MOVERS: [['Listening', 'khoảng 25 phút'], ['Reading & Writing', '30 phút'], ['Speaking', '5–7 phút']], FLYERS: [['Listening', 'khoảng 25 phút'], ['Reading & Writing', '40 phút'], ['Speaking', '7–9 phút']], KET: [['Reading & Writing', '60 phút'], ['Listening', 'khoảng 30 phút'], ['Speaking', '8–10 phút']], PET: [['Reading', '45 phút'], ['Writing', '45 phút'], ['Listening', 'khoảng 30 phút'], ['Speaking', '10–12 phút']] };
  var TH = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'], TUAN = [1, 2, 3, 4, 5, 6, 0], CHO = 'Phần Ôn thi Cambridge đang được cập nhật. Cô thử lại sau ít phút nhé.';
  var CSS = '.ot-d,.ot-d *,.ot-d :before,.ot-o,.ot-o *{box-sizing:border-box}.ot-d{border:0;border-radius:24px;padding:22px;width:min(760px,calc(100vw - 20px));max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px);overflow:auto;color:#22264A;font:600 16px/1.5 Nunito,"Segoe UI",system-ui,sans-serif}.ot-d::backdrop{background:#1F2D6E88}.ot-d *{min-width:0}.ot-d h2{font:800 25px/1.2 "Baloo 2",Nunito,sans-serif;color:#32469D;margin:0 0 4px}.ot-d p{margin:0}.ot-d small{font-size:14px;font-weight:700;color:#5B5F80}' +
    '.ot-d button,.ot-d input,.ot-d select{font:inherit;color:inherit}.ot-d button{cursor:pointer}.ot-d :focus-visible,.ot-o:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.ot-h{display:block;color:#32469D;font-weight:900;margin:16px 0 6px}.ot-f{display:grid;grid-template-columns:repeat(2,1fr);gap:10px 12px}.ot-d label.i{font-size:14px;font-weight:800}.ot-d input:not([type=checkbox]),.ot-d select{display:block;width:100%;height:46px;margin-top:4px;border:2px solid #E7D68C;border-radius:12px;padding:0 11px;font-size:16px;font-weight:700;background:#fff;-webkit-user-select:text;user-select:text}.ot-d input[type=checkbox]{width:21px;height:21px;accent-color:#0B6E78;flex:none;margin:0}' +
    '.ot-ch{display:flex;flex-wrap:wrap;gap:8px}.ot-ch button{border:2px solid #32469D;background:#fff;color:#32469D;border-radius:99px;padding:6px 15px;min-height:42px;font-weight:800;font-size:15px}.ot-ch button[aria-pressed=true]{background:#32469D;color:#fff}.ot-ten{background:#FFF3B8;border-radius:14px;padding:10px 14px;margin-top:12px;font:800 21px/1.3 "Baloo 2",Nunito,sans-serif;color:#32469D}' +
    '.ot-thu{display:flex;flex-wrap:wrap;gap:6px 14px;margin-top:8px}.ot-thu label{display:flex;gap:6px;align-items:center;font-weight:800;min-height:40px;cursor:pointer}' +
    '.ot-tim{position:relative}.ot-d .ot-tim input{height:52px;border-color:#0B6E78;margin:0;padding-left:44px;font-size:17px}.ot-tim:before{content:"🔍";position:absolute;left:14px;top:13px;font-size:18px;line-height:26px;z-index:1}.ot-kq{border:2px solid #0B6E78;border-radius:14px;margin-top:6px;overflow:auto;max-height:268px;background:#fff}.ot-kq:empty{display:none}.ot-kq button{display:flex;width:100%;gap:10px;align-items:center;justify-content:space-between;border:0;border-bottom:1px solid #DDF0F1;background:#fff;text-align:left;padding:9px 14px;min-height:52px;line-height:1.3}.ot-kq button:last-child{border:0}.ot-kq button:hover,.ot-kq button.on{background:#E9F9F9}.ot-kq b{display:block;font-weight:800}.ot-kq small{display:block}.ot-kq em{flex:none;font-style:normal;font-weight:800;color:#0B6E78;font-size:15px}.ot-kq p{padding:12px 14px}' +
    '.ot-be{display:grid;gap:8px;margin-top:10px}.ot-be>div{display:grid;grid-template-columns:minmax(0,1fr) 190px 46px;gap:10px;align-items:end;border:2px solid #B5DEE1;background:#E9F9F9;border-radius:14px;padding:8px 10px 8px 14px}.ot-be>div>span{align-self:center;line-height:1.3;font-weight:800}.ot-be small{display:block}.ot-be .x{border:2px solid #B3203A;background:#fff;color:#B3203A;border-radius:12px;height:46px;font-weight:900;padding:0}' +
    '.ot-kn{border:2px solid #B5DEE1;border-radius:18px;padding:12px 14px}.ot-kn .s{display:grid;grid-template-columns:1.05fr 1.1fr 1fr 1.35fr;gap:8px;align-items:end;padding:8px 0;border-top:1px solid #DDF0F1}.ot-kn .s>b{align-self:center;line-height:1.25}.ot-kn .s small{display:block}.ot-n{font-size:14px;color:#5B5F80}.ot-n.t{margin:8px 0 4px!important}' +
    '.ot-cd{font:800 20px/1.3 "Baloo 2",Nunito,sans-serif;color:#0B6E78}.ot-tl{position:relative;margin:12px 0 4px;padding:0;list-style:none;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr)}.ot-tl:before{content:"";position:absolute;left:0;right:0;top:15px;height:6px;border-radius:9px;background:#C9E6E8}.ot-tl li{position:relative;padding:36px 6px 0 0;font-size:14px;line-height:1.3;font-weight:700}.ot-tl li:before{content:"";position:absolute;top:7px;left:0;width:22px;height:22px;border-radius:50%;background:#fff;border:5px solid #0B6E78}.ot-tl li.q:before{background:#0B6E78}.ot-tl li.thi:before{background:#FFD204;border-color:#C8102E}.ot-tl b{display:block;font-size:15px;color:#32469D}.ot-tl li.thi b{color:#B3203A}.ot-tl small{display:block}' +
    '.ot-act{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}.ot-act button{border:0;border-radius:16px;background:#32469D;color:#fff;font-weight:800;padding:10px 20px;min-height:46px;box-shadow:0 4px 0 #1F2D6E}.ot-act .w{background:#fff;color:#32469D;box-shadow:0 0 0 2px #32469D inset}.ot-act .o{background:#0B6E78;box-shadow:0 4px 0 #07484F}.ot-act .r{background:#fff;color:#B3203A;box-shadow:0 0 0 2px #B3203A inset}.ot-act button:disabled{opacity:.55}.ot-er{color:#B3203A;font-weight:800;margin-top:10px!important}.ot-er:empty,.ot-tr:empty{display:none}.ot-tr{background:#FFF1E6;border-radius:12px;padding:9px 12px;margin-top:10px!important;font-weight:800;color:#8A3B00;white-space:pre-line}' +
    '.ot-gio{list-style:none;margin:0;padding:0;border:2px solid #B5DEE1;border-radius:16px}.ot-gio li{display:grid;grid-template-columns:170px 150px minmax(0,1fr);gap:4px 12px;padding:9px 14px;border-top:1px solid #DDF0F1}.ot-gio li:first-child{border:0}.ot-gio span{font-weight:800}' +
    '.ot-kid{border-top:1px solid #e8eaf5;padding:12px 0}.ot-kid .t{display:flex;flex-wrap:wrap;gap:2px 12px;justify-content:space-between}.ot-bai{display:grid;grid-template-columns:minmax(0,1fr) 130px 78px;gap:10px;align-items:center;font-size:15px;padding:4px 0;line-height:1.35}.ot-bai i{display:block;height:10px;border-radius:9px;background:#E9ECF7;overflow:hidden}.ot-bai i u{display:block;height:100%;background:#0B6E78}.ot-bai.lo i u{background:#D9600B}.ot-bai em{font-style:normal;text-align:right;font-weight:900}.ot-bai em.chua{white-space:nowrap;font-size:14px;color:#5B5F80;font-weight:700}.ot-bai em.qua{color:#B3203A}' +
    /* ô trên lịch */
    '.ot-o{display:block;width:100%;border:2px solid #0B6E78;border-left-width:6px;border-radius:10px;background:#D2F1F2;color:#07484F;padding:5px 7px;margin:0 0 4px;text-align:left;font:700 13px/1.25 Nunito,sans-serif;cursor:pointer}.ot-o:hover{filter:brightness(.96)}.ot-o b,.ot-o span{display:block}.ot-o b{font-size:13.5px;font-weight:900}.ot-o .k{background:#fff;border-radius:7px;padding:2px 6px;margin-top:3px}.lcf .ot-o{border:0;border-radius:0;background:none;margin:0;padding:4px 5px 5px 10px;text-align:center}' +
    '.ot-the{border:2px solid #0B6E78;background:#D2F1F2;color:#07484F;border-radius:22px;padding:14px 18px;display:flex;flex-direction:column;align-items:flex-start;align-self:start;gap:3px;min-width:0;cursor:pointer;text-align:left;font:500 16px/1.4 Nunito,"Segoe UI",sans-serif}.ot-the h3{font:800 20px/1.25 "Baloo 2",Nunito,sans-serif;margin:0;color:#07484F}.ot-the p{margin:0;max-width:100%;overflow-wrap:anywhere}.ot-the .b{font-weight:800}.ot-the .k{background:#fff;border-radius:9px;padding:2px 9px;margin-top:4px;font-weight:700}.ot-the:hover{filter:brightness(.97)}.ot-the:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.ot-cho{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0;font:700 15px/1.3 Nunito,sans-serif;color:#07484F}.ot-cho button{border:2px solid #0B6E78;border-radius:12px;background:#D2F1F2;color:#07484F;padding:7px 13px;min-height:42px;font:inherit;text-align:left;cursor:pointer}.ot-cho button:hover{filter:brightness(.96)}.ot-d label.ot-chua{display:flex;gap:9px;align-items:center;min-height:42px;margin-bottom:6px;font-weight:800;cursor:pointer}' +
    /* My classes: bảng bé sắp thi, khung trong ô lớp */
    '.ot-sap:empty{display:none}.ot-sap .g{display:inline-block;background:#E6EBFB;color:#33479C;border-radius:99px;padding:2px 12px;font-weight:800}.ot-sap .g.gan{background:#FFE3E6;color:#A3121F}.ot-bang{background:#fff;border:2px solid #F5C400;border-radius:24px;padding:14px 18px;margin:14px 0;color:#22264A}.ot-bang .d{display:flex;align-items:center;justify-content:space-between;gap:10px}.ot-bang h3{margin:0;color:#33479C;font:800 22px/1.25 "Baloo 2",Nunito,sans-serif}.ot-bang .pill{margin:0;width:auto}.ot-bang .r{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) minmax(0,1fr) auto;gap:4px 16px;align-items:center;padding:12px 0;border-top:1px solid #ECEBF3}.ot-bang .d+.r{margin-top:12px}.ot-bang .r:last-child{padding-bottom:0}.ot-bang .n{display:flex;gap:8px}.ot-bang .r b{display:block;font-size:18px;line-height:1.3}.ot-bang .r small{display:block;font-size:15px;font-weight:700;color:#5B5F80}' +
    '.ot-khung{display:grid;gap:8px;margin-top:10px}.ot-khung>div{background:#D2F1F2;border:2px solid #0B6E78;border-radius:16px;padding:10px 12px;color:#07484F;font-weight:700;font-size:15px;line-height:1.35}.ot-khung b{display:block;font-size:16.5px}' +
    '.lc-b.ot{background:#0B6E78;border-color:#0B6E78;color:#fff;box-shadow:0 0 0 3px #FFD204}.lc-b.ot:hover{background:#07484F}.lc-top>div:has(.lc-b.ot){row-gap:11px}' +
    '@media(max-width:640px){.ot-bang h3{font-size:19px}.ot-bang .r{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.ot-bang .r .n{grid-column:1/-1}.ot-bang .n .pill{flex:1}.ot-d{padding:16px}.ot-d .ot-f{grid-template-columns:1fr 1fr!important}.ot-kn .s{grid-template-columns:1fr 1fr}.ot-kn .s>b,.ot-kn .s label:last-child{grid-column:1/-1}.ot-be>div{grid-template-columns:minmax(0,1fr) 46px}.ot-be>div>span{grid-column:1/-1}.ot-tl{grid-auto-flow:row;gap:12px}.ot-tl:before{left:8px;right:auto;top:8px;bottom:20px;width:6px;height:auto}.ot-tl li{padding:0 0 0 34px}.ot-tl li:before{top:0}.ot-bai{grid-template-columns:minmax(0,1fr) 56px 66px}.ot-gio li{grid-template-columns:1fr 1fr}.ot-gio small{grid-column:1/-1}.ot-gio small:empty{display:none}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } [].concat(k == null ? [] : k).forEach(function (c) { if (c != null) e.append(c); }); return e; }
  function css() { if (!document.getElementById('ot-css')) { var s = el('style', { id: 'ot-css' }); s.textContent = CSS; document.head.append(s); } }
  function U(d) { return new Date(d + 'T00:00:00Z'); }
  function add(d, n) { var x = U(d); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); }
  function dow(d) { return U(d).getUTCDay(); }
  function gap(a, b) { return Math.round((U(b) - U(a)) / 864e5); }
  function dm(d) { return +d.slice(8) + '/' + +d.slice(5, 7); }
  function thu(d) { return TH[dow(d)] + ' ' + dm(d); }
  function nay() { return new Date(Date.now() + 252e5).toISOString().slice(0, 10); }   /* giờ Việt Nam */
  function fold(s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function capT(c) { return (CAP.filter(function (x) { return x[0] === c; })[0] || ['', c])[1]; }
  function goi(b) { return b.k || (b.n.split(' ').length < 3 ? b.n : b.n.split(/\s+/).slice(-2).join(' ')); }
  function ten(g) { return 'ÔN THI ' + g.cap; }
  function co(g) { return !g.gv ? 'Chưa chọn cô' : String(g.gv).replace(/^(M[sr])\.\s*/, '$1 '); }
  function thiCua(g, b) { return b.thi || g.thi; }
  function cuoi(g) { return g.be.reduce(function (a, b) { var t = thiCua(g, b); return t > a ? t : a; }, g.be.length ? '' : g.thi); }
  function dau(g, ng) { return ng !== g.thi ? ng : g.kn.reduce(function (a, k) { return k.d && k.d < a ? k.d : a; }, ng); }

  var EP, ME, PW, L = [], san = false, loi = '', dlg = null, mo = '', CTX = null;
  function post(b) { b.gv = ME; b.pw = PW; return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }); }
  function nhan(j) {
    if (!j.ok || !j.nhom) return j.error === 'missing name' ? CHO : j.error || 'Máy chủ đang bận. Cô thử lại nhé.';
    var doi = !san || JSON.stringify(L) !== JSON.stringify(j.nhom); L = j.nhom; san = true; loi = ''; if (doi) dispatchEvent(new Event('pk-ot')); return '';
  }
  function tai() { return post({ type: 'ot' }).then(nhan, function () { return 'Chưa kết nối được. Cô kiểm tra mạng rồi thử lại nhé.'; }).then(function (e) { loi = e; return e; }); }
  function tim(id) { return L.filter(function (g) { return g.id === id; })[0]; }

  /* ---------- buổi ôn trên lịch: các thứ đã chọn, từ ngày bắt đầu tới trước ngày thi cuối cùng của nhóm ---------- */
  function coBuoi(g, d) { return d >= g.tu && d < cuoi(g) && g.thu.indexOf(dow(d)) >= 0; }
  function phut(s) { var m = String(s).match(/(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : 0; }
  function khop(g, cas) { return cas.reduce(function (a, c) { return Math.abs(phut(c.gio) - phut(g.gio)) < Math.abs(phut(a.gio) - phut(g.gio)) ? c : a; }, cas[0]); }
  function gvLich(g, gvs) { var x = (gvs || []).filter(function (y) { return y.web === g.gv; })[0]; return x ? x.ten : g.gv ? co(g).toUpperCase() : ''; }
  function o(d, ca, cas, gvs) { return L.filter(function (g) { return coBuoi(g, d) && khop(g, cas) === ca; }).map(function (g) { return { d: d, r: ca.r0 + .5, gio: ca.gio, t: g.si + '_' + ten(g) + '\n' + gvLich(g, gvs), p: g.p || '', ot: g }; }); }
  function kq(g) {
    var n = 0, x = 0, s = 0, m = 0; g.kq.forEach(function (b) { b.s.forEach(function (k) { n++; if (!k[1]) return; x++; if (+k[3] > 0 && k[2] !== '') { s += k[2] / k[3]; m++; } }); });
    return n ? 'Bài ôn: ' + x + '/' + n + ' đã làm' + (m ? ' · TB ' + Math.round(s / m * 100) + '%' : '') : 'Chưa giao bài';
  }
  function chip(g, d) {
    css(); var c = g.be.map(function (b) { return thiCua(g, b); }).filter(function (t) { return t > d; }).sort()[0] || cuoi(g);
    return el('button', { type: 'button', class: 'ot-o', title: 'Bấm để xem timeline và kết quả', onclick: function (e) { e.stopPropagation(); xem(g.id); } }, [el('b', {}, ten(g) + ' [' + g.si + ' bé]'), el('span', {}, co(g) + (g.p ? ' · ' + g.p : '')), el('span', {}, 'Còn ' + gap(d, c) + ' ngày là thi'), el('span', { class: 'k' }, kq(g))]);
  }
  /* mục Lớp học hôm nay (office/board.js, tong/dash.js): các buổi ôn của ngày d theo bộ lọc F (office/loc.js); trang giáo viên chỉ có nhóm cô đang hỗ trợ */
  function ngay(d, F) { return L.filter(function (g) { return coBuoi(g, d) && (g.sua || g.ht) && (!F.lv || F.lv === g.cap) && (!F.gv || F.gv === g.gv) && (!F.tim || F.match(g.gv, g.cap)); }); }
  /* tên ca trong bảng keys của trang: trùng giờ bắt đầu thì nằm chung ca với các lớp */
  function gioCa(g, keys) { return keys.filter(function (k) { return phut(k) && phut(k) === phut(g.gio); })[0] || g.gio; }
  function the(g, d) {
    css(); var c = g.be.map(function (b) { return thiCua(g, b); }).filter(function (t) { return t > d; }).sort()[0] || cuoi(g);
    return el('button', { type: 'button', class: 'ot-the', onclick: function () { xem(g.id); } }, [el('h3', {}, '🎓 ' + ten(g)), el('p', { class: 'b' }, co(g) + (g.p ? ' · Phòng ' + g.p : '')), el('p', {}, g.si + ' bé: ' + g.be.map(goi).join(', ')), el('p', {}, 'Thi ' + thu(c) + ' · còn ' + gap(d, c) + ' ngày'), el('p', { class: 'k' }, kq(g))]);
  }
  /* lịch giáo viên: chỉ nhóm cô đang hỗ trợ. Cô chủ nhiệm nhận kết quả ở chuông và Lịch ghi chú */
  function lop() { return L.filter(function (g) { return g.ht; }).map(function (g) { var gio = {}, w = g.thu.map(function (t) { return TH[t]; }), m = phut(g.gio); w.forEach(function (t) { gio[t] = ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); }); return { lop: ten(g), gv: g.gv, days: w.join(' – '), gio: gio, hs: g.si, first: g.tu, last: add(cuoi(g), -1), ot: g }; }); }

  /* ---------- My classes của giáo viên: bé chưa thi xong. Máy chủ chỉ gửi bé lớp cô chủ nhiệm và bé trong nhóm cô hỗ trợ ---------- */
  function sapThi() {
    var A = []; L.forEach(function (g) { g.be.forEach(function (b) { var t = thiCua(g, b); if (t >= nay()) A.push({ g: g, b: b, t: t, n: gap(nay(), t) }); }); });
    return A.sort(function (x, y) { return x.t < y.t ? -1 : x.t > y.t ? 1 : goi(x.b).localeCompare(goi(y.b), 'vi'); });
  }
  /* bài luyện thi của bé: bài giao cho nhóm ôn thi và bài cô giao riêng trong lớp (chuông, assign/teach.js), cùng cấp độ thi */
  function baiCua(x) {
    var M = {}, dir = '/cambridge/' + x.g.cap.toLowerCase() + '/', ghi = function (u, s) { if (!M[u] || s[1] && !M[u][1]) M[u] = s; };
    x.g.kq.forEach(function (k) { k.s.forEach(function (s) { if (s[0] === x.b.n) ghi(k.u, s); }); });
    (window.PKTeach ? PKTeach.items() : []).forEach(function (k) { if (/^ot:/.test(k.id) || k.lop !== x.b.lop || String(k.u).indexOf(dir) < 0) return; k.s.forEach(function (s) { if (s[0] === goi(x.b)) ghi(k.u, s); }); });
    var S = Object.keys(M).map(function (u) { return M[u]; }), lam = S.filter(function (s) { return s[1]; }), diem = lam.filter(function (s) { return +s[3] > 0 && s[2] !== ''; });
    return { n: S.length, chu: S.length ? lam.length + '/' + S.length + ' bài đã làm' : 'Chưa giao bài', tb: diem.length ? 'Trung bình ' + Math.round(diem.reduce(function (a, s) { return a + s[2] / s[3]; }, 0) / diem.length * 100) + '%' : '' };
  }
  function conNgay(x) { return x.n ? 'Còn ' + x.n + ' ngày' : 'Hôm nay thi'; }
  function thuDai(d) { return (dow(d) ? 'Thứ ' + ['Hai', 'Ba', 'Tư', 'Năm', 'Sáu', 'Bảy'][dow(d) - 1] : 'Chủ nhật') + ' ' + dm(d); }
  /* mở kho đề đúng cấp độ, chọn sẵn bé này (assign/teach.js, pkt-be). Cô hỗ trợ giao theo nhóm ôn thi, cô chủ nhiệm giao theo lớp của bé */
  function giaoBe(x) {
    try {
      sessionStorage.setItem('pkt-be', JSON.stringify({ n: x.b.n, k: x.b.k, cap: x.g.cap, lop: x.g.giao ? '' : x.b.lop, ot: x.g.giao ? x.g.id : '' }));
      if (x.g.giao) sessionStorage.setItem('pkt-ot', JSON.stringify(x.g.id)); else { sessionStorage.removeItem('pkt-ot'); localStorage.setItem('pkt-cls', JSON.stringify(x.b.lop)); }
    } catch (e) {}
    moKho(x.g.cap);
  }
  function nutBe(x, chu) { return window.PK_XEM ? null : el('button', { type: 'button', class: 'pill solid', 'aria-label': chu + ' cho ' + goi(x.b), onclick: function () { giaoBe(x); } }, '📤 ' + chu); }
  /* 🎓 mở mục Bé thi Cambridge đúng bé này: bài làm, nhận xét (office/bethi.js) */
  function nutXem(x) { return window.PKBeThi && PKBeThi.vao ? el('button', { type: 'button', class: 'pill', 'aria-label': 'Xem bài của ' + goi(x.b), onclick: function () { PKBeThi.open(x.b.n, x.b.k, x.g.cap); } }, 'Xem bài') : null; }
  function veBang(o) {
    var A = sapThi(), K = 'pk-ot-an:' + ME, an = false; try { an = localStorage.getItem(K) === '1'; } catch (e) {}
    if (!A.length) { o.replaceChildren(); return; }
    var nut = el('button', { type: 'button', class: 'pill', 'aria-expanded': String(!an), onclick: function () { try { if (an) localStorage.removeItem(K); else localStorage.setItem(K, '1'); } catch (e) {} veBang(o); o.querySelector('.d .pill').focus(); } }, an ? 'Hiện' : 'Ẩn');
    o.replaceChildren(el('section', { class: 'ot-bang', 'aria-label': 'Bé sắp thi Cambridge' }, [el('div', { class: 'd' }, [el('h3', {}, '🎓 Bé sắp thi Cambridge · ' + A.length), nut])].concat(an ? [] : A.map(function (x) {
      var k = baiCua(x);
      return el('div', { class: 'r' }, [el('div', {}, [el('b', {}, goi(x.b) + ' · ' + x.b.lop), el('small', {}, 'Thi ' + capT(x.g.cap))]), el('div', {}, [el('span', { class: 'g' + (x.n <= 14 ? ' gan' : '') }, conNgay(x)), el('small', {}, thuDai(x.t))]),
        el('div', {}, [el('b', {}, k.chu), k.tb ? el('small', {}, k.tb) : null]), el('div', { class: 'n' }, [nutXem(x), nutBe(x, 'Giao bài')])]);
    }))));
  }
  function veKhung(o) {
    o.replaceChildren.apply(o, sapThi().filter(function (x) { return x.b.lop === o.dataset.lop; }).map(function (x) {
      return el('div', {}, [el('b', {}, '🎓 ' + goi(x.b) + ' thi ' + capT(x.g.cap) + ' · ' + dm(x.t)), conNgay(x) + ' · ' + baiCua(x).chu, nutBe(x, 'Giao bài Cambridge')]);
    }));
  }
  function bang() { var o = el('div', { class: 'ot-sap', 'data-bang': '' }); veBang(o); return o; }
  function trongLop(c) { var o = el('div', { class: 'ot-sap ot-khung', 'data-lop': c.lop }); veKhung(o); return o; }
  function veSap() { document.querySelectorAll('.ot-sap').forEach(function (o) { if (o.dataset.lop) veKhung(o); else veBang(o); }); }
  addEventListener('pk-ot', veSap); document.addEventListener('pkt:items', veSap);

  /* nhóm chưa xếp lịch ôn, còn ngày thi phía trước: không có ô trên lịch nên hiện thành một hàng phía trên (office/lich.js) */
  function cho() {
    var A = L.filter(function (g) { return !g.thu.length && cuoi(g) >= nay(); }).sort(function (a, b) { return cuoi(a) < cuoi(b) ? -1 : 1; }); if (!A.length) return null; css();
    return el('div', { class: 'ot-cho' }, [el('b', {}, '🎓 Chưa xếp lịch ôn')].concat(A.map(function (g) { return el('button', { type: 'button', onclick: function () { xem(g.id); } }, [el('b', {}, capT(g.cap) + ': ' + g.be.map(goi).join(', ')), ' · thi ' + thu(cuoi(g))]); })));
  }

  /* ---------- timeline ---------- */
  function moc(g) {
    var ng = g.be.length && g.be.every(function (b) { return b.thi; }) ? cuoi(g) : g.thi, n = 0; for (var d = g.tu; d < ng; d = add(d, 1)) if (g.thu.indexOf(dow(d)) >= 0) n++;
    var gio = ng === g.thi ? g.kn.map(function (k, i) { return k.g ? KN[g.cap][i][0] + ' ' + k.g + (k.d && k.d !== g.thi ? ' (' + dm(k.d) + ')' : '') : ''; }).filter(Boolean).join(', ') : '';
    return [g.thu.length ? [g.tu, 'Bắt đầu ôn', n + ' buổi tới ngày thi'] : [], [g.t1, 'Thi thử lần 1', 'Làm trọn 1 đề'], [g.t2, 'Thi thử lần ' + (g.t1 ? 2 : 1), 'Sửa phần còn yếu'], [add(dau(g, ng), -1), 'Dặn dò ba mẹ', 'Giờ thi, giấy tờ'], [ng, 'NGÀY THI', gio || 'Chưa có giờ thi']]
      .filter(function (x) { return x[0] && x[0] >= g.tu && x[0] <= ng; }).sort(function (a, b) { return a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0; });
  }
  function tl(g) {
    if (!g.thi || !(g.thi > g.tu)) return el('p', { class: 'ot-n' }, 'Chọn ngày thi sau ngày bắt đầu, timeline hiện ngay ở đây.');
    var M = moc(g), c = gap(nay(), M[M.length - 1][0]);
    return el('div', {}, [el('p', { class: 'ot-cd' }, c > 0 ? 'Còn ' + c + ' ngày tới ngày thi' : c ? 'Đã thi' : 'Hôm nay thi'), el('ol', { class: 'ot-tl' }, M.map(function (x) { return el('li', { class: x[1] === 'NGÀY THI' ? 'thi' : x[0] <= nay() ? 'q' : null }, [el('b', {}, thu(x[0])), x[1], el('small', {}, x[2])]); }))]);
  }

  /* ---------- hộp thoại ---------- */
  function hop(k, giu) { css(); if (!dlg) { dlg = el('dialog', { class: 'ot-d' }); dlg.addEventListener('close', function () { mo = ''; }); document.body.append(dlg); } var y = giu ? dlg.scrollTop : 0; dlg.replaceChildren.apply(dlg, k.filter(Boolean)); if (!dlg.open) dlg.showModal(); dlg.scrollTop = y; }
  function nut(t, f, c) { return el('button', { type: 'button', class: c || null, onclick: f }, t); }
  function dong() { dlg.close(); }
  function lb(t, i) { return el('label', { class: 'i' }, [t, i]); }

  /* timeline, giờ thi từng kĩ năng, kết quả từng bé. Cô chủ nhiệm chỉ thấy bé lớp mình (máy chủ lọc) */
  function xem(id) { var g = tim(id); if (g) { veXem(g); mo = id; } else hop([el('h2', {}, 'Ôn thi Cambridge'), el('p', {}, 'Đang tải…')]); if (!g) mo = id;
    tai().then(function (e) { if (mo !== id) return; var m = tim(id); if (m) veXem(m, 1); else hop([el('h2', {}, 'Ôn thi Cambridge'), el('p', {}, e || 'Nhóm ôn thi này không còn nữa.'), el('div', { class: 'ot-act' }, nut('Đóng', dong, 'w'))]); }); }
  function veXem(g, giu) {
    var chung = g.be.some(function (b) { return !b.thi; }), gio = chung ? g.kn.map(function (k, i) { return el('li', {}, [el('span', {}, KN[g.cap][i][0]), el('span', {}, thu(k.d || g.thi) + ' · ' + (k.g || 'chưa có giờ')), el('small', {}, k.n || '')]); }) : [];
    var kid = g.be.map(function (b) {
      var bai = [], yeu = null; g.kq.forEach(function (x) { x.s.forEach(function (s) {
        if (s[0] !== b.n) return; var p = s[1] && +s[3] > 0 && s[2] !== '' ? Math.round(s[2] / s[3] * 100) : null, t = x.t.replace(new RegExp('^' + capT(g.cap) + ' · '), ''), tre = !s[1] && x.due && x.due < Date.now(); if (p != null && p < 80 && (!yeu || p < yeu[0])) yeu = [p, t];
        bai.push(el('div', { class: 'ot-bai' + (p != null && p < 80 ? ' lo' : '') }, [el('span', {}, t), el('i', {}, p == null ? null : el('u', { style: 'width:' + p + '%' })), s[1] ? el('em', {}, p == null ? 'Đã làm' : s[2] + '/' + s[3]) : el('em', { class: 'chua' + (tre ? ' qua' : '') }, tre ? 'Quá hạn' : 'Chưa làm')]));
      }); });
      return el('div', { class: 'ot-kid' }, [el('div', { class: 't' }, [el('b', {}, [goi(b) + ' ', el('small', {}, b.lop + (b.gv ? ' · Chủ nhiệm ' + b.gv.replace('. ', ' ') : ''))]), el('small', {}, 'Thi ' + thu(thiCua(g, b)))])].concat(bai.length ? bai : [el('small', {}, 'Chưa có bài.')], yeu ? [el('small', {}, 'Cần ôn thêm: ' + yeu[1])] : []));
    });
    var XEM = window.PK_XEM;
    hop([el('h2', {}, ten(g)), el('p', {}, co(g) + (g.p ? ' · Phòng ' + g.p : '') + ' · ' + (g.thu.length ? TUAN.filter(function (t) { return g.thu.indexOf(t) >= 0; }).map(function (t) { return TH[t]; }).join(', ') + ' · ' + g.gio : 'Chưa xếp lịch ôn')), tl(g), g.ghi ? el('p', { class: 'ot-tr' }, g.ghi) : null,
      gio.length ? el('b', { class: 'ot-h' }, 'Giờ thi từng kĩ năng') : null, gio.length ? el('ul', { class: 'ot-gio' }, gio) : null, el('b', { class: 'ot-h' }, 'Kết quả từng bé'), el('div', {}, kid),
      el('div', { class: 'ot-act' }, [g.giao && !XEM ? nut('📤 Giao bài ôn', function () { giao(g); }, 'o') : null, g.sua && CTX ? nut(g.thu.length ? 'Sửa nhóm' : 'Sửa, xếp lịch ôn', function () { form(g); }) : null, nut('Đóng', dong, 'w')])], giu);
  }
  /* mở kho đề đúng cấp độ; nút 📤 Giao bài ở đó chọn sẵn nhóm này (assign/teach.js) */
  function giao(g) { try { sessionStorage.setItem('pkt-ot', JSON.stringify(g.id)); sessionStorage.removeItem('pkt-be'); } catch (e) {} dong(); moKho(g.cap); }
  function moKho(cap) { var u = SITE + 'cambridge/' + cap.toLowerCase() + '/'; if (window.PKShell && PKShell.open) PKShell.open(u); else location.href = u; }

  /* ---------- tạo, sửa. CTX = { ca, gv, den, phong(), bé(), trung(f) } do office/lich.js đưa vào ---------- */
  function goiY(F) { if (F.thi && F.thi > F.tu) { var n = gap(F.tu, F.thi); F.t1 = n > 2 ? add(F.tu, Math.round(n / 2)) : ''; F.t2 = n > 14 ? add(F.thi, -7) : ''; } else F.t1 = F.t2 = ''; }
  function form(g, o) {
    o = o || {}; mo = ''; var K = function (c, cu) { return KN[c].map(function (k, i) { var x = cu && cu[i] || {}; return { d: x.d || '', g: x.g || '', n: x.n || '' }; }); }, d0 = o.d || nay(), ca0 = o.ca || CTX.ca[CTX.ca.length - 2] || CTX.ca[0];
    var F = g ? JSON.parse(JSON.stringify({ id: g.id, cap: g.cap, gv: g.gv, p: g.p, tu: g.tu, thu: g.thu, gio: g.gio, thi: g.thi, t1: g.t1, t2: g.t2, kn: K(g.cap, g.kn), ghi: g.ghi, be: g.be })) : { id: '', cap: 'STARTERS', gv: '', p: '', tu: d0, thu: [dow(d0)], gio: ca0.gio, thi: '', t1: '', t2: '', kn: K('STARTERS'), ghi: '', be: [] };
    var HS = null, xin = '', ban = false;
    var I = function (v, a) { var i = el('input', Object.assign({ autocomplete: 'off' }, a)); i.value = v || ''; return i; }, ngayO = function (v, f, min) { var i = I(v, { type: 'date', min: min || null }); i.onchange = function () { f(i.value); }; return i; };
    var tenO = el('div', { class: 'ot-ten', 'aria-live': 'polite' }), tlO = el('div'), knO = el('div'), mocO = el('div'), beO = el('div', { class: 'ot-be' }), kqO = el('div', { class: 'ot-kq', role: 'listbox', 'aria-label': 'Học sinh tìm thấy' }), er = el('p', { class: 'ot-er', role: 'alert' }), tr = el('p', { class: 'ot-tr', role: 'status' });
    var capB = CAP.map(function (c) { return nut(c[1], function () { if (F.cap === c[0]) return; F.cap = c[0]; F.kn = K(F.cap); veCap(); veKn(); veTl(); timBe(); }); });
    var gv = el('select', {}, [el('option', { value: '' }, 'Chưa chọn cô')].concat(CTX.gv.map(function (x) { return el('option', { value: x.web }, x.web); }))); gv.value = F.gv; gv.onchange = function () { F.gv = gv.value; veTrung(); };
    var ph = I(F.p, { list: 'ot-ph', placeholder: 'VD: F3', maxlength: 20 }); ph.onchange = function () { F.p = ph.value.trim().toUpperCase(); ph.value = F.p; veTrung(); };
    var ca = el('select', {}, CTX.ca.map(function (c) { return el('option', { value: c.gio }, c.gio); })); ca.value = F.gio ? khop(F, CTX.ca).gio : ca0.gio; F.gio = ca.value; ca.onchange = function () { F.gio = ca.value; veTrung(); };
    var tu = ngayO(F.tu, function (v) { F.tu = v; goiY(F); veMoc(); veTl(); veTrung(); });
    var thuO = el('div', { class: 'ot-thu', role: 'group', 'aria-label': 'Ngày học trong tuần' }, TUAN.map(function (t) { var i = el('input', { type: 'checkbox' }); i.checked = F.thu.indexOf(t) >= 0; i.onchange = function () { F.thu = F.thu.filter(function (x) { return x !== t; }); if (i.checked) F.thu.push(t); veTl(); veTrung(); }; return el('label', {}, [i, TH[t]]); }));
    /* chưa xếp lịch ôn: ẩn phòng, ca, thứ; vẫn theo dõi ngày thi */
    var chua = el('input', { type: 'checkbox' }), caO; chua.checked = !!g && !g.thu.length; chua.onchange = function () { if (!chua.checked && !F.thu.length) { F.thu = [dow(F.tu || nay())]; [].forEach.call(thuO.querySelectorAll('input'), function (i, k) { i.checked = F.thu.indexOf(TUAN[k]) >= 0; }); } veChua(); veTl(); veTrung(); };
    function thuF() { return chua.checked ? [] : F.thu; }
    function veChua() { caO.hidden = thuO.hidden = chua.checked; caO.style.display = thuO.style.display = chua.checked ? 'none' : ''; }
    var thi = ngayO(F.thi, function (v) { var cu = F.thi; F.thi = v; F.be.forEach(function (b) { if (b.thi === v) b.thi = ''; }); if (cu !== v) F.kn.forEach(function (k) { if (k.d === v) k.d = ''; }); goiY(F); veKn(); veMoc(); veBe(); veTl(); }, add(F.tu || nay(), 1));
    var ghi = I(F.ghi, { maxlength: 400, placeholder: 'VD: Mang giấy khai sinh, bút chì 2B' }); ghi.onchange = function () { F.ghi = ghi.value.trim(); };
    /* 🔍 tìm bé: theo tên, tên tiếng Anh hoặc lớp. Chưa gõ gì thì gợi ý bé đang học đúng cấp độ thi */
    var q = el('input', { type: 'search', placeholder: 'Gõ tên bé hoặc lớp', 'aria-label': 'Tìm học sinh', autocomplete: 'off', maxlength: 60 });
    q.oninput = q.onfocus = function () { xin = '1'; timBe(); }; q.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); var b = kqO.querySelector('button'); if (b && q.value.trim()) b.click(); } else if (e.key === 'Escape' && kqO.firstChild) { e.preventDefault(); e.stopPropagation(); xin = ''; timBe(); } };
    var timO = el('div', { class: 'ot-tim' }, q);
    function chon(x) { return F.be.some(function (b) { return b.n === x.n && b.k === x.k; }); }
    function timBe() {
      kqO.textContent = ''; if (!xin) return; if (!HS) { kqO.append(el('p', {}, 'Đang tải danh sách học sinh…')); return; } if (typeof HS === 'string') { kqO.append(el('p', {}, HS)); return; }
      var t = fold(q.value), w = t.split(' '), A = HS.filter(function (x) { return !chon(x) && (t ? w.every(function (y) { return x.f.indexOf(y) >= 0; }) : x.cap === F.cap); });
      if (t) A.sort(function (a, b) { var s = function (x) { return fold(x.k) === t ? 0 : fold(x.k).indexOf(t) === 0 ? 1 : 2; }; return s(a) - s(b); });
      A.slice(0, 40).forEach(function (x) { kqO.append(el('button', { type: 'button', role: 'option', onclick: function () { F.be.push({ n: x.n, k: x.k, lop: x.lop, gv: x.gv, thi: '' }); q.value = ''; veBe(); veCap(); timBe(); q.focus({ preventScroll: true }); } }, [el('span', {}, [el('b', {}, x.k ? x.k + ' · ' + x.n : x.n), el('small', {}, x.lop + (x.gv ? ' · Chủ nhiệm ' + x.gv : ''))]), el('em', {}, '＋ Thêm')])); });
      if (!A.length) kqO.append(el('p', {}, t ? 'Không tìm thấy bé nào chưa chọn có tên hoặc lớp "' + q.value.trim() + '".' : 'Không còn bé nào đang học ' + capT(F.cap) + '. Cô gõ tên để tìm ở mọi lớp.'));
    }
    function veCap() { capB.forEach(function (b, i) { b.setAttribute('aria-pressed', String(CAP[i][0] === F.cap)); }); tenO.textContent = ten(F) + (F.be.length ? ' · ' + F.be.length + ' bé' : ''); }
    function veBe() {
      beO.replaceChildren.apply(beO, F.be.map(function (b) {
        var i = ngayO(b.thi || F.thi, function (v) { b.thi = v && v !== F.thi ? v : ''; if (!v) i.value = F.thi; veTl(); }, add(F.tu || nay(), 1));
        return el('div', {}, [el('span', {}, [b.k ? b.k + ' · ' + b.n : b.n, el('small', {}, b.lop + (b.gv ? ' · Chủ nhiệm ' + b.gv.replace('. ', ' ') : ''))]), lb('Ngày thi của bé', i), el('button', { type: 'button', class: 'x', 'aria-label': 'Bỏ ' + goi(b) + ' khỏi nhóm', onclick: function () { F.be.splice(F.be.indexOf(b), 1); veBe(); veCap(); veTl(); timBe(); } }, '✕')]);
      })); if (!F.be.length) beO.append(el('p', { class: 'ot-n' }, 'Chưa chọn bé nào.'));
    }
    function veKn() {
      knO.replaceChildren.apply(knO, KN[F.cap].map(function (k, i) {
        var x = F.kn[i], g0 = I(x.g, { type: 'time' }), n0 = I(x.n, { maxlength: 120, placeholder: 'Phòng thi, giấy tờ' }), d0 = ngayO(x.d || F.thi, function (v) { x.d = v && v !== F.thi ? v : ''; veTl(); }, add(F.tu || nay(), 1));
        g0.onchange = function () { x.g = g0.value; veTl(); }; n0.onchange = function () { x.n = n0.value.trim(); };
        return el('div', { class: 's' }, [el('b', {}, [k[0], el('small', {}, k[1])]), lb('Ngày', d0), lb('Giờ', g0), lb('Ghi chú', n0)]);
      }));
    }
    function veMoc() { mocO.replaceChildren(); if (F.thi > F.tu) mocO.append(el('div', { class: 'ot-f' }, [lb('Thi thử lần 1', ngayO(F.t1, function (v) { F.t1 = v; veTl(); }, F.tu)), lb('Thi thử lần 2', ngayO(F.t2, function (v) { F.t2 = v; veTl(); }, F.tu))]), el('p', { class: 'ot-n t' }, 'Ngày thi thử web tự gợi ý, sửa hoặc xoá được. Các mốc này tự lên Lịch ghi chú của Dashboard, Văn phòng, cô hỗ trợ và cô chủ nhiệm của từng bé.')); }
    function veTl() { tlO.replaceChildren(tl(Object.assign({}, F, { thu: thuF() }))); }
    function veTrung() { var m = F.tu && F.gv && CTX.trung ? CTX.trung(F, function (d) { return d >= F.tu && (!F.thi || d < F.thi) && thuF().indexOf(dow(d)) >= 0; }) : []; tr.textContent = m.length ? '⚠ Trùng giờ: ' + m.slice(0, 3).join('; ') + (m.length > 3 ? '; …' : '') + '. Vẫn lưu được nếu cô đã sắp xếp.' : ''; }
    function luu(e) {
      if (ban) return; var b = e.currentTarget; F.p = ph.value.trim().toUpperCase(); F.ghi = ghi.value.trim();
      var bai = F.be.filter(function (x) { return x.thi && x.thi <= F.tu; })[0];
      er.textContent = !F.tu ? 'Chọn ngày bắt đầu.' : !chua.checked && !F.thu.length ? 'Chọn ít nhất một ngày học trong tuần, hoặc đánh dấu Chưa xếp lịch ôn.' : !F.be.length ? 'Chọn ít nhất một bé.' : !F.thi ? 'Chọn ngày thi.' : F.thi <= F.tu ? 'Ngày thi phải sau ngày bắt đầu.' : bai ? 'Ngày thi của bé ' + goi(bai) + ' phải sau ngày bắt đầu.' : [F.t1, F.t2].some(function (t) { return t && (t <= F.tu || t >= F.thi); }) ? 'Ngày thi thử phải nằm giữa ngày bắt đầu và ngày thi.' : F.kn.some(function (k) { return k.d && k.d <= F.tu; }) ? 'Ngày thi từng kĩ năng phải sau ngày bắt đầu.' : '';
      if (er.textContent) return;
      ban = true; b.disabled = true; b.textContent = 'Đang lưu…';
      post({ type: 'ot_luu', id: F.id, nhom: Object.assign({}, F, { thu: thuF() }) }).then(function (j) { var x = nhan(j); if (x) throw x; if (window.PKNote && PKNote.tai) PKNote.tai(); veXem(tim(j.id)); mo = j.id; }).catch(function (x) { ban = false; b.disabled = false; b.textContent = 'Lưu lại'; er.textContent = typeof x === 'string' ? x : 'Mất kết nối, chưa biết đã lưu hay chưa. Cô tải lại trang để xem trước khi lưu lại.'; });
    }
    function xoa(e) {
      var b = e.currentTarget; if (b.dataset.ok !== '1') { b.dataset.ok = '1'; b.textContent = 'Bấm lần nữa để xoá nhóm'; return; } if (ban) return; ban = true; b.disabled = true;
      post({ type: 'ot_xoa', id: F.id }).then(function (j) { var x = nhan(j); if (x) throw x; if (window.PKNote && PKNote.tai) PKNote.tai(); dong(); }).catch(function (x) { ban = false; b.disabled = false; er.textContent = typeof x === 'string' ? x : 'Mất kết nối. Cô thử lại nhé.'; });
    }
    veCap(); veBe(); veKn(); veMoc(); veTl(); veTrung();
    hop([el('h2', {}, F.id ? 'Sửa nhóm ôn thi' : 'Thêm nhóm Ôn thi Cambridge'), el('b', { class: 'ot-h' }, 'Cấp độ ôn thi'), el('div', { class: 'ot-ch', role: 'group', 'aria-label': 'Cấp độ ôn thi' }, capB), el('p', { class: 'ot-n t' }, 'Không gắn lesson plan. Cô hỗ trợ giao bài từ kho đề Cambridge.'), tenO,
      el('b', { class: 'ot-h' }, 'Thời gian ôn'), el('datalist', { id: 'ot-ph' }, CTX.phong().map(function (p) { return el('option', { value: p }); })), el('label', { class: 'ot-chua' }, [chua, 'Chưa xếp lịch ôn, chỉ theo dõi ngày thi']), lb('Giáo viên hỗ trợ', gv), caO = el('div', { class: 'ot-f', style: 'margin-top:10px;grid-template-columns:repeat(3,1fr)' }, [lb('Phòng', ph), lb('Ngày bắt đầu', tu), lb('Ca học', ca)]), thuO, tr,
      el('b', { class: 'ot-h' }, 'Chọn bé'), timO, kqO, beO,
      el('b', { class: 'ot-h' }, 'Ngày thi'), el('div', { class: 'ot-kn' }, [el('div', { class: 'ot-f' }, [lb('Ngày thi của cả nhóm', thi)]), el('p', { class: 'ot-n t' }, 'Giờ thi từng kĩ năng, theo giấy báo thi. Kĩ năng thi khác ngày thì đổi ngày ở dòng đó. Bé thi khác ngày thì đổi ở tên bé phía trên.'), knO]),
      el('b', { class: 'ot-h' }, 'Timeline tới ngày thi'), tlO, mocO, el('div', { class: 'ot-f', style: 'grid-template-columns:1fr;margin-top:8px' }, lb('Ghi chú chung', ghi)), er,
      el('div', { class: 'ot-act' }, [nut(F.id ? 'Lưu thay đổi' : 'Tạo nhóm ôn thi', luu, 'o'), F.id ? nut('Xoá nhóm', xoa, 'r') : null, nut('Đóng', dong, 'w')])]);
    veChua(); CTX.be().then(function (x) { HS = x; }, function (e) { HS = typeof e === 'string' ? e : 'Chưa tải được danh sách học sinh.'; }).then(timBe);
  }
  /* danh sách học sinh đang học từ dữ liệu trung tâm (Apps Script center): tên giống hệt danh sách lớp trên máy chủ */
  function hs(D) {
    var M = {}; D.lop.forEach(function (l) { M[l.id.trim()] = l; });
    return D.hs.filter(function (h) { var l = M[h.lop.trim()]; return !h.off && h.ten && l && /^not$/i.test(String(l.tt).trim()) && !/BỔ TRỢ/i.test(String(l.lich).normalize('NFC')); }).map(function (h) {
      var l = M[h.lop.trim()], m = h.ten.match(/^(.*?)\s*\(([^)]*)\)\s*$/), n = (m ? m[1] : h.ten).trim().toLowerCase().replace(/(^|\s)(\S)/g, function (x, a, b) { return a + b.toUpperCase(); }), k = m ? m[2].trim() : '', c = String(l.lich).toUpperCase().match(/PRE STARTERS|STARTERS|MOVERS|FLYERS|KET|PET/);
      return { n: n, k: k, lop: l.lich, gv: l.gv || '', cap: c ? c[0] : '', f: fold(n + ' ' + k + ' ' + l.lich) };
    }).sort(function (a, b) { return a.lop.localeCompare(b.lop, 'vi', { numeric: true }) || (a.k || a.n).localeCompare(b.k || b.n, 'vi'); });
  }
  window.PKOnThi = {
    init: function (ep, u, p) { var lan1 = !EP; EP = ep; ME = u; PW = p; css(); tai(); if (lan1) { setInterval(function () { if (!document.hidden && !(dlg && dlg.open)) tai(); }, 3e5); addEventListener('popstate', function () { if (!document.querySelector('.pks')) try { sessionStorage.removeItem('pkt-be'); } catch (e) {} if (san) tai(); }); } },   /* popstate: vừa đóng kho đề sau khi giao bài */
    ctx: function (c) { CTX = c; }, form: form, xem: xem, chip: chip, cho: cho, ngay: ngay, gioCa: gioCa, the: the, bang: bang, trongLop: trongLop, theo: function (r, cb) { addEventListener('pk-ot', function f() { if (r.isConnected) cb(); else if (r.dataset.ot) removeEventListener('pk-ot', f); r.dataset.ot = 1; }); }, o: o, lop: lop, phong: function () { return L.map(function (g) { return g.p; }).filter(Boolean); }, hs: hs, tai: tai, loi: function () { return loi; }
  };
})();
