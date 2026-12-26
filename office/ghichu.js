/* 🗓 Lịch ghi chú và nhắc việc: một tab nằm trong mục Lịch dạy của Dashboard, Văn phòng, Giáo viên.
   PKNote.chung(root, veLich): vẽ 3 tab "Lịch dạy" | "Lịch ghi chú" | "English Club" (office/club.js, nạp trước file này) trong root; veLich(khung) vẽ lịch dạy như cũ
   PKNote.init(EP, u, p): gọi sau khi đăng nhập, tải ghi chú và hiện lời nhắc
   Dữ liệu: Apps Script nt, nt_luu, nt_xoa, nt_tat. Máy chủ chỉ trả phần tài khoản đó được thấy: sinh nhật (mọi người),
   báo cáo (Dashboard, Văn phòng), ghi chú (người viết và người được nhắc thêm).
   3 giao diện lịch: 1 lịch tháng, 2 danh sách, 3 bảng 12 tháng. Máy nhớ kiểu đã chọn. */
(function () {
  if (window.PKNote) return;
  var css = '.nt,.nt-dlg,.nt-nhac{font:500 16px/1.5 Nunito,"Segoe UI",system-ui,sans-serif;color:#22264A}.nt *,.nt-dlg *,.nt-nhac *{box-sizing:border-box;min-width:0}.nt h2,.nt h3,.nt-dlg h2,.nt-nhac h2{font-family:"Baloo 2",Nunito,sans-serif;font-weight:800;color:#32469D;margin:0;line-height:1.2}' +
    '.nt button,.nt-dlg button,.nt-nhac button{font:inherit;color:inherit;cursor:pointer}.nt :focus-visible,.nt-dlg :focus-visible,.nt-nhac :focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.nt-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0}.nt-tabs button{font:800 17px/1.2 "Baloo 2",Nunito,sans-serif;border:2px solid #32469D;background:#fff;color:#32469D;border-radius:14px;padding:9px 18px;min-height:44px;cursor:pointer}.nt-tabs button[aria-pressed=true]{background:#FFD84D;border-color:#E0B21A;color:#22264A}' +
    '.nt-seg{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px}.nt-seg button,.nt-who button{border:2px solid #32469D;background:#fff;color:#32469D;border-radius:99px;padding:6px 14px;min-height:42px;font-weight:800;font-size:15px}.nt-seg button[aria-pressed=true],.nt-who button[aria-pressed=true]{background:#32469D;color:#fff}' +
    '.nt-top{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;margin-bottom:14px}.nt-top h2{font-size:29px;margin-right:auto}.nt-nav{display:flex;gap:8px;align-items:center}' +
    '.nt .nt-b,.nt-dlg .nt-b,.nt-nhac .nt-b{border:0;border-radius:16px;background:#32469D;color:#fff;font-weight:800;padding:10px 20px;min-height:46px;box-shadow:0 4px 0 #1F2D6E;white-space:nowrap}.nt .nt-b.w,.nt-dlg .nt-b.w,.nt-nhac .nt-b.w{background:#fff;color:#32469D;box-shadow:0 0 0 2px #32469D inset}.nt-dlg .nt-b.r{background:#fff;color:#B3203A;box-shadow:0 0 0 2px #B3203A inset}.nt-b:disabled{opacity:.55}' +
    '.nt .nt-ar{border:2px solid #32469D;background:#fff;color:#32469D;border-radius:99px;width:44px;height:44px;font-weight:800;font-size:20px;line-height:1;padding:0}' +
    '.nt .sn{background:#FFD9E4;color:#8A1240}.nt .bc{background:#D9E6FF;color:#1F2D6E}.nt .gc{background:#FFE27A;color:#4A3500}.nt .ot{background:#D2F1F2;color:#07484F}.nt .ot.thi{background:#0B6E78;color:#fff}.nt .pnx{background:#FFD9B0;color:#6B3300}.nt .pnx.tre{background:#C8102E;color:#fff}.nt .pnx.moi{background:#00754F;color:#fff}.nt .pnx.hen{background:#fff;color:#32469D;box-shadow:inset 0 0 0 2px #32469D}.nt .pnx.cu{background:#F1F1F5;color:#5B5F78}.nt .nt-ch.pnx.cu span{text-decoration:line-through}.nt-card{background:#fff;border:2px solid #f1dfa0;border-radius:22px;padding:16px 18px}' +
    '.nt-m1{display:grid;grid-template-columns:minmax(0,1fr) 310px;gap:18px;align-items:start}.nt-grid{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));background:#fff;border:2px solid #f1dfa0;border-radius:22px;overflow:hidden}.nt-wd{background:#32469D;color:#fff;font-weight:800;text-align:center;padding:8px 0}' +
    '.nt-day{border-top:1px solid #f4ecd0;border-left:1px solid #f4ecd0;min-height:98px;padding:6px;cursor:pointer;display:flex;flex-direction:column;gap:4px}.nt-day:hover{background:#FFFBEA}.nt-day.nt-o{background:#FBFAF4;cursor:default}.nt .nt-n{border:0;background:none;font-weight:800;width:32px;height:32px;border-radius:50%;padding:0;text-align:center}.nt .nt-t .nt-n{background:#FFD204}' +
    '.nt .nt-ch{border:0;border-radius:9px;padding:4px 7px;font-weight:800;font-size:14px;line-height:1.25;text-align:left;width:100%;overflow-wrap:anywhere}.nt-ch i{font-style:normal}' +
    '.nt .nt-row{display:flex;gap:12px;align-items:center;width:100%;border:0;background:none;text-align:left;padding:9px 0;border-top:1px solid #f4ecd0}.nt h3+.nt-row{border-top:0}.nt-row .nt-d{flex:none;width:62px;height:56px;border-radius:15px;display:grid;place-content:center;text-align:center;font:800 23px/1 "Baloo 2",Nunito,sans-serif}.nt-row .nt-d small{font:700 13px/1.1 Nunito,sans-serif;display:block}' +
    '.nt-row .nt-g{flex:1;overflow-wrap:anywhere}.nt-row b{display:block;line-height:1.3}.nt-row .nt-g small{color:#5B5F80;font-weight:600;font-size:14px}.nt-row .nt-cd{flex:none;font-weight:800;color:#32469D;font-size:15px}' +
    '.nt-m2{display:grid;grid-template-columns:320px minmax(0,1fr);gap:22px;align-items:start}.nt-mini{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;gap:2px;margin-top:10px}.nt-mini span{font-weight:800;color:#5B5F80;font-size:14px}.nt .nt-mini button{border:0;background:none;border-radius:50%;aspect-ratio:1;font-weight:700;padding:0}.nt .nt-mini button.nt-t{box-shadow:0 0 0 2px #32469D inset}.nt .nt-mini button.sn{background:#FFD9E4}.nt .nt-mini button.bc{background:#D9E6FF}.nt .nt-mini button.gc{background:#FFE27A}.nt .nt-mini button.ot{background:#0B6E78;color:#fff}.nt .nt-mini button.pnx{background:#FFD9B0}.nt .nt-mini button.pnx.tre{background:#C8102E}.nt .nt-mini button.pnx.moi{background:#00754F}' +
    '.nt-ag h3{font-size:23px;margin:18px 0 8px}.nt .nt-ag .nt-row{background:#fff;border:2px solid #f1dfa0;border-radius:20px;padding:11px 16px 11px 11px;margin-bottom:10px}.nt-ag .nt-row b{font-size:18px}' +
    '.nt-m3{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.nt-mo{background:#fff;border:2px solid #f1dfa0;border-radius:22px;overflow:hidden;min-height:160px}.nt-mo header{background:#FFE98A;padding:6px 8px 6px 16px;display:flex;align-items:center;justify-content:space-between}.nt-mo.nt-now header{background:#32469D}.nt .nt-mo.nt-now h3,.nt .nt-mo.nt-now .nt-ad{color:#fff}.nt-mo h3{font-size:20px}.nt .nt-mo .nt-ad{border:0;background:none;color:#32469D;font-size:26px;line-height:1;width:44px;height:44px;font-weight:800;padding:0}' +
    '.nt-mo>div{padding:10px;display:grid;gap:7px}.nt-mo p{margin:0;padding:12px 16px;color:#5B5F80}.nt .nt-tk{border:0;border-radius:12px;padding:7px 10px;min-height:40px;text-align:left;display:flex;gap:9px;align-items:center;font-weight:700;font-size:15px;line-height:1.25;overflow-wrap:anywhere}.nt-tk b{font:800 21px/1 "Baloo 2",Nunito,sans-serif;flex:none;width:25px}' +
    '.nt-dlg{border:0;border-radius:24px;padding:22px;width:min(560px,94vw);max-height:92vh;max-height:92dvh;overflow:auto;box-shadow:0 14px 50px #0005}.nt-dlg::backdrop{background:#1F2D6E88}.nt-dlg h2{font-size:25px;margin-bottom:12px;overflow-wrap:anywhere}.nt-dlg label,.nt-lb{display:block;font-weight:800;margin:12px 0 5px}.nt-dlg input,.nt-dlg select{width:100%;height:48px;border:2px solid #F2E3A6;border-radius:14px;padding:0 13px;background:#fff;color:#22264A;font:700 16px Nunito,sans-serif;-webkit-user-select:text;user-select:text}' +
    '.nt-two{display:grid;grid-template-columns:1fr 1fr;gap:12px}.nt-who{display:flex;flex-wrap:wrap;gap:7px}.nt-who p,.nt-h{margin:0 0 6px;color:#5B5F80;font-size:15px}.nt-act{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}.nt-er{color:#B3203A;font-weight:800;margin:10px 0 0}.nt-er:empty{display:none}.nt-dlg dl{margin:0;display:grid;gap:8px}.nt-dlg dl div{display:flex;gap:10px}.nt-dlg dt{color:#5B5F80;font-weight:700;flex:none;width:100px}.nt-dlg dd{margin:0;font-weight:800;overflow-wrap:anywhere}' +
    '.nt-nhac:empty{display:none}.nt-nhac:not(:empty){position:fixed;inset:0;background:#1F2D6E88;display:grid;place-items:center;padding:16px;z-index:70}.nt-hop{background:#fff;overflow:hidden;border-radius:28px;width:min(520px,100%);max-height:88vh;max-height:88dvh;display:flex;flex-direction:column}.nt-dau{flex:none;background:#FFD204;display:flex;flex-direction:column;align-items:center;gap:4px;padding:14px 20px 10px;text-align:center}.nt-dau img{width:96px;height:auto}.nt-dau h2{font-size:25px;color:#1F2D6E}.nt-cot{flex:1;overflow:auto;padding:14px 20px;display:grid;gap:12px;align-content:start}.nt-cot h3{font-size:18px;margin-bottom:2px}.nt-nhac ul{list-style:none;margin:0;padding:0}.nt-nhac li{display:flex;align-items:center;gap:11px;padding:8px 0;border-top:1px solid #f4ecd0}.nt-nhac li:first-child{border-top:0}' +
    '.nt-nhac .nt-act{flex:none;margin:0;padding:12px 20px 18px;justify-content:center;border-top:1px solid #f4ecd0}.nt-nut{flex:none;display:flex;gap:7px}.nt .nt-tat.nt-xg{background:#32469D;color:#fff}.nt-ten{background:#EEF2FF;border-radius:18px;padding:11px 14px 13px}.nt-ten p{margin:0 0 8px;color:#5B5F80;font-size:15px}.nt-ten.nt-thieu{box-shadow:0 0 0 2px #B3203A inset}.nt-ten.nt-thieu p{color:#B3203A;font-weight:800}.nt .nt-who .nt-kh{border-style:dashed}.nt-ten input{width:100%;height:46px;border:2px solid #cfd8f5;border-radius:14px;padding:0 13px;font:700 16px Nunito,sans-serif;color:#22264A;background:#fff;-webkit-user-select:text;user-select:text}' +
    '.nt-ic{flex:none;width:38px;height:38px;border-radius:12px;display:grid;place-items:center;font-size:19px}.nt-nhac .nt-x{flex:1;overflow-wrap:anywhere}.nt-nhac .nt-x b{display:block;font-weight:800;line-height:1.3}.nt-nhac small{color:#5B5F80;font-size:14px;font-weight:600}.nt .nt-tat{flex:none;border:2px solid #32469D;background:#fff;color:#32469D;border-radius:99px;font-weight:800;font-size:15px;min-height:42px;padding:4px 16px}.nt .nt-tat:hover{background:#FFF1C2}' +
    '@media(max-width:900px){.nt-m1,.nt-m2{grid-template-columns:minmax(0,1fr)}.nt-m3{grid-template-columns:repeat(2,minmax(0,1fr))}}' +
    '@media(max-width:620px){.nt-nhac li{flex-wrap:wrap}.nt-nhac .nt-x{min-width:70%}.nt-nut{margin-left:auto}.nt-top h2{font-size:25px;flex:1 0 100%}.nt-top>.nt-b{flex:1}.nt .nt-top .nt-b{padding:10px 14px}.nt-seg button{padding:6px 11px;font-size:14px}.nt-day{min-height:62px;padding:3px;align-items:center;gap:2px}.nt .nt-ch{width:auto;padding:2px 6px;font-size:15px}.nt-ch span{display:none}.nt-m3{gap:10px}.nt-mo{min-height:120px}.nt-mo>div{padding:7px}.nt .nt-tk{padding:6px 7px;font-size:14px;gap:5px}.nt-mo h3{font-size:17px}.nt-mo header{padding-left:11px}.nt-row .nt-cd{font-size:14px}.nt-ag .nt-row b{font-size:16px}.nt-dau img{width:76px}.nt-dau h2{font-size:22px}.nt-cot{padding:12px 14px}.nt-nhac .nt-act{padding:10px 12px 14px;gap:8px}.nt-nhac .nt-act .nt-b{padding:9px 13px;font-size:15px}}' +
    '@media print{.nt-nhac,.nt-tabs{display:none!important}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); [].concat(k == null ? [] : k).forEach(function (c) { if (c != null) e.append(c); }); return e; }
  function addCss() { if (!document.getElementById('nt-css')) { var s = el('style', { id: 'nt-css' }); s.textContent = css; document.head.append(s); } }
  function p2(n) { return ('0' + n).slice(-2); }
  function iso(d) { return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function D(s) { var p = s.split('-'); return new Date(+p[0], p[1] - 1, +p[2]); }
  function add(s, n) { var d = D(s); d.setDate(d.getDate() + n); return iso(d); }
  function vn(s) { var d = D(s); return d.getDate() + '/' + (d.getMonth() + 1) + '/' + d.getFullYear(); }
  function cuoi(s) { return new Date(+s.slice(0, 4), +s.slice(5, 7), 0).getDate(); }
  function nay() { return iso(new Date()); }
  var TH = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'], WD = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], IC = { sn: '🎂', bc: '📋', gc: '📌', ot: '🎓', pnx: '📝' }, REP = [['0', 'Một lần'], ['w', 'Mỗi tuần'], ['m', 'Mỗi tháng'], ['y', 'Mỗi năm']], KIEU = ['Lịch tháng', 'Danh sách', 'Bảng 12 tháng'];
  var BOO = new URL('../theme/boo/mega.png', document.currentScript.src).href;
  function ten(a) { return a === 'Tổng' ? 'Dashboard' : a; }

  /* việc e có rơi vào ngày s không. Ngày 29, 30, 31 ở tháng ngắn thì tính vào ngày cuối tháng */
  function has(e, s) {
    if (s < e.d || e.skip.indexOf(s) >= 0) return false; if (e.rep === '0') return s === e.d; if (e.rep === 'w') return D(s).getDay() === D(e.d).getDay();
    if (e.rep === 'y' && s.slice(5, 7) !== e.d.slice(5, 7)) return false;
    return +s.slice(8) === Math.min(+e.d.slice(8), cuoi(s));
  }
  /* lời nhắc đang hiện: trước ngày (k 't') tắt riêng; từ đúng ngày (k 'n') hiện tới khi tắt. Ngày trước lúc ghi thì không nhắc */
  function due(items, now) {
    var R = [];
    items.forEach(function (e) {
      for (var s = add(now, e.pre); s >= e.tu; s = add(s, -1)) {
        if (!has(e, s)) continue; var k = s > now ? 't' : 'n';
        if (e.off.indexOf(k + s) < 0) R.push({ e: e, s: s, k: k }); if (k === 'n') break;
      }
    });
    return R.sort(function (a, b) { return a.s < b.s ? -1 : a.s > b.s ? 1 : 0; });
  }

  var EP, U, P, S = null, loi = '', roots = [], nhac = null, dlg = null, dem = 0, G = 1, F = '', now0 = new Date(), Y = now0.getFullYear(), M = now0.getMonth();
  try { G = +localStorage.getItem('pk-nt-kieu') || 1; } catch (e) {} if (G !== 2 && G !== 3) G = 1;
  function post(b) { b.gv = U; b.pw = P; b.ot = 1; return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }); }
  function nhan(j) { if (j.ok && j.items) { S = j; lanTai = Date.now(); loi = ''; ve(); return ''; } return j.error === 'missing name' ? 'Lịch ghi chú đang được cập nhật. Cô thử lại sau ít phút nhé.' : j.error || 'Máy chủ đang bận. Cô thử lại nhé.'; }
  var MANG = 'Chưa kết nối được. Cô kiểm tra mạng rồi thử lại nhé.';
  function gui(b) { dem++; return post(b).then(nhan, function () { return MANG; }); }
  function tai() { var n = dem; return post({ type: 'nt' }).then(function (j) { if (n !== dem) return; var e = nhan(j); if (e && !S) { loi = e; ve(); } }, function () { if (!S) { loi = MANG; ve(); } }); }   /* vừa lưu xong thì bỏ bản tải cũ */
  function ve() { roots = roots.filter(function (r) { return r.isConnected; }); roots.forEach(veLich); veNhac(); }

  /* hạn phiếu nhận xét lấy từ PKHan (office/pnx-han.js): chỉ xem, không lưu vào Sheet, Boo nhắc việc không nhắc lại */
  function moi() { return S.items.concat(window.PKHan ? PKHan.lich() : []); }
  document.addEventListener('pkhan', function () { if (S) { roots = roots.filter(function (r) { return r.isConnected; }); roots.forEach(veLich); } });
  function on(s) { return moi().filter(function (e) { return has(e, s); }); }
  function list(from, n) { var r = []; for (var i = 0, s = from; i < n; i++, s = add(s, 1)) on(s).forEach(function (e) { r.push([s, e]); }); return r; }
  function cells() { var lead = (new Date(Y, M, 1).getDay() + 6) % 7, n = new Date(Y, M + 1, 0).getDate(), r = []; for (var i = 0; i < Math.ceil((lead + n) / 7) * 7; i++) r.push(i < lead || i >= lead + n ? null : iso(new Date(Y, M, i - lead + 1))); return r; }
  function dau() { var f = iso(new Date(Y, M, 1)), t = nay(); return f.slice(0, 7) === t.slice(0, 7) ? t : f; }
  function lop(e) { return e.c + (e.thi ? ' thi' : e.c === 'pnx' && e.k ? ' ' + e.k : ''); }   /* ngày thi Cambridge: màu đậm hơn các mốc ôn */
  function ai(e) { return e.c === 'ot' ? e.nd.join(' · ') : e.c !== 'gc' ? '' : !e.chu ? ten(e.by) + ' ghi' : e.to.length ? 'Nhắc thêm: ' + e.to.map(ten).join(', ') : 'Chỉ mình tôi'; }
  /* người đã làm xong lần ngày s: ['Ms. Hoai', …] */
  function daXong(e, s) { var R = []; Object.keys(e.xem || {}).forEach(function (a) { Object.keys(e.xem[a]['x' + s] || {}).forEach(function (n) { n = a === 'Văn phòng' || a === 'Tổng' ? tenVp(n) : n; if (R.indexOf(n) < 0) R.push(n); }); }); return R; }
  function dau1(e, s) { return daXong(e, s).length ? '✅' : IC[e.c]; }
  function row(x, to) {
    var s = x[0], e = x[1], d = D(s), n = Math.round((d - D(nay())) / 864e5), xg = daXong(e, s), nho = [to ? TH[d.getDay()] : '', ai(e), xg.length ? 'Đã xong: ' + xg.join(', ') : ''].filter(Boolean).join(' · ');
    return el('button', { type: 'button', class: 'nt-row', onclick: function () { xem(e, s); } }, [el('span', { class: 'nt-d ' + lop(e) }, [String(d.getDate()), el('small', {}, 'tháng ' + (d.getMonth() + 1))]), el('span', { class: 'nt-g' }, [el('b', {}, dau1(e, s) + ' ' + e.t), nho ? el('small', {}, nho) : null]), to ? el('span', { class: 'nt-cd' }, n > 0 ? 'còn ' + n + ' ngày' : n ? 'đã qua' : 'hôm nay') : null]);
  }
  function qua(n) { if (G === 3) Y += n; else { var d = new Date(Y, M + n, 1); Y = d.getFullYear(); M = d.getMonth(); } ve(); }
  function top(t) {
    return el('div', { class: 'nt-top' }, [el('h2', {}, t), el('div', { class: 'nt-nav' }, [el('button', { type: 'button', class: 'nt-ar', 'aria-label': G === 3 ? 'Năm trước' : 'Tháng trước', onclick: function () { qua(-1); } }, '‹'),
      el('button', { type: 'button', class: 'nt-b w', onclick: function () { var d = new Date(); Y = d.getFullYear(); M = d.getMonth(); ve(); } }, 'Hôm nay'), el('button', { type: 'button', class: 'nt-ar', 'aria-label': G === 3 ? 'Năm sau' : 'Tháng sau', onclick: function () { qua(1); } }, '›')]),
      el('button', { type: 'button', class: 'nt-b', onclick: function () { form(); } }, '＋ Thêm ghi chú')]);
  }
  var VE = [null, function () {
    var co = {}, L = list(dau(), 366).filter(function (x) { if (x[1].rep !== 'w') return true; var c = co[x[1].id]; co[x[1].id] = 1; return !c; }).slice(0, 7), t = nay();   /* việc mỗi tuần chỉ hiện lần gần nhất */
    return [top('Tháng ' + (M + 1) + ', ' + Y), el('div', { class: 'nt-m1' }, [el('div', { class: 'nt-grid' }, WD.map(function (w) { return el('div', { class: 'nt-wd' }, w); }).concat(cells().map(function (s) {
      if (!s) return el('div', { class: 'nt-day nt-o' });
      return el('div', { class: 'nt-day' + (s === t ? ' nt-t' : ''), onclick: function () { form(s); } }, [el('button', { type: 'button', class: 'nt-n', 'aria-label': 'Thêm ghi chú ngày ' + vn(s) }, String(+s.slice(8)))].concat(on(s).map(function (e) {
        return el('button', { type: 'button', class: 'nt-ch ' + lop(e), 'aria-label': e.t, onclick: function (v) { v.stopPropagation(); xem(e, s); } }, [el('i', {}, dau1(e, s)), el('span', {}, ' ' + e.t)]);
      })));
    }))), el('aside', { class: 'nt-card' }, [el('h3', { style: 'font-size:24px' }, 'Sắp tới')].concat(L.length ? L.map(function (x) { return row(x); }) : [el('p', {}, 'Chưa có ghi chú nào.')]))])];
  }, function () {
    var out = [], mo = '', t = nay(), xa = add(dau(), 27);   /* việc mỗi tuần: chỉ 4 tuần tới */
    list(dau(), 366).forEach(function (x) { if (F && x[1].c !== F || x[1].rep === 'w' && x[0] > xa) return; var k = x[0].slice(0, 7); if (k !== mo) { mo = k; out.push(el('h3', {}, 'Tháng ' + +k.slice(5) + ', ' + k.slice(0, 4))); } out.push(row(x, 1)); });
    var loc = [['', 'Tất cả'], ['sn', '🎂 Sinh nhật'], ['bc', '📋 Việc văn phòng'], ['gc', '📌 Ghi chú'], ['ot', '🎓 Ôn thi'], ['pnx', '📝 Hạn phiếu']].filter(function (x) { return x[0] !== 'bc' && x[0] !== 'ot' && x[0] !== 'pnx' || moi().some(function (e) { return e.c === x[0]; }); });
    return [top('Tháng ' + (M + 1) + ', ' + Y), el('div', { class: 'nt-m2' }, [el('aside', { class: 'nt-card' }, el('div', { class: 'nt-mini', style: 'margin-top:0' }, WD.map(function (w) { return el('span', {}, w); }).concat(cells().map(function (s) {
      if (!s) return el('i'); var o = on(s);
      return el('button', { type: 'button', class: (o[0] ? lop(o[0]) : '') + (s === t ? ' nt-t' : ''), 'aria-label': vn(s) + (o.length ? ': ' + o.map(function (e) { return e.t; }).join(', ') : ''), onclick: function () { o.length ? ngay(s, o) : form(s); } }, String(+s.slice(8)));
    })))), el('section', { class: 'nt-ag' }, [el('div', { class: 'nt-seg' }, loc.map(function (x) { return el('button', { type: 'button', 'aria-pressed': String(F === x[0]), onclick: function () { F = x[0]; ve(); } }, x[1]); }))].concat(out.length ? out : [el('p', {}, 'Chưa có ghi chú nào.')]))])];
  }, function () {
    var t = nay(), R = [];
    for (var m = 0; m < 12; m++) (function (m) {
      var f = Y + '-' + p2(m + 1) + '-01', co = {}, L = list(f, cuoi(f)).filter(function (x) { if (x[1].rep !== 'w') return true; var c = co[x[1].id]; co[x[1].id] = 1; return !c; });   /* việc mỗi tuần: một dòng, ghi thứ */
      L.sort(function (a, b) { return (b[1].rep === 'w') - (a[1].rep === 'w'); });
      R.push(el('section', { class: 'nt-mo' + (f.slice(0, 7) === t.slice(0, 7) ? ' nt-now' : '') }, [el('header', {}, [el('h3', {}, 'Tháng ' + (m + 1)), el('button', { type: 'button', class: 'nt-ad', 'aria-label': 'Thêm ghi chú tháng ' + (m + 1), onclick: function () { form(f.slice(0, 7) === t.slice(0, 7) ? t : f); } }, '+')]),
        L.length ? el('div', {}, L.map(function (x) { return el('button', { type: 'button', class: 'nt-tk ' + lop(x[1]), onclick: function () { xem(x[1], x[0]); } }, [el('b', {}, x[1].rep === 'w' ? WD[(D(x[0]).getDay() + 6) % 7] : String(+x[0].slice(8))), el('span', {}, (x[1].rep !== 'w' && daXong(x[1], x[0]).length ? '✅ ' : '') + x[1].t)]); })) : el('p', {}, 'Chưa có ghi chú')]));
    })(m);
    return [top('Cả năm ' + Y), el('div', { class: 'nt-m3' }, R)];
  }];
  function veLich(root) {
    if (!S) { root.replaceChildren(el('p', {}, loi || 'Đang tải lịch ghi chú…')); if (loi) root.append(el('button', { type: 'button', class: 'nt-b', onclick: function () { loi = ''; ve(); tai(); } }, 'Tải lại')); return; }
    root.replaceChildren.apply(root, [el('div', { class: 'nt-seg', role: 'group', 'aria-label': 'Giao diện' }, KIEU.map(function (t, i) { return el('button', { type: 'button', 'aria-pressed': String(G === i + 1), onclick: function () { G = i + 1; try { localStorage.setItem('pk-nt-kieu', G); } catch (e) {} ve(); } }, t); }))].concat(VE[G]()));
  }

  function hop(kids) { if (!dlg) { dlg = el('dialog', { class: 'nt-dlg' }); document.body.append(dlg); } dlg.replaceChildren.apply(dlg, kids.filter(Boolean)); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }
  function dong() { dlg.close(); }
  function nutDong(t) { return el('button', { type: 'button', class: 'nt-b w', onclick: dong }, t || 'Đóng'); }
  /* gửi rồi đóng hộp; lỗi thì hiện trong hộp và giữ nguyên chữ đã nhập */
  function lam(b, er, xong) { var bs = dlg.querySelectorAll('.nt-act button'); [].forEach.call(bs, function (x) { x.disabled = true; }); er.textContent = ''; gui(b).then(function (e) { [].forEach.call(bs, function (x) { x.disabled = false; }); if (e) er.textContent = e; else { dong(); xong && xong(); } }); }
  /* một ngày có nhiều việc (lịch nhỏ của giao diện danh sách) */
  function ngay(s, o) { if (o.length === 1) return xem(o[0], s); hop([el('h2', {}, vn(s)), el('div', { class: 'nt' }, o.map(function (e) { return row([s, e]); })), el('div', { class: 'nt-act' }, [el('button', { type: 'button', class: 'nt-b', onclick: function () { form(s); } }, '＋ Thêm ghi chú'), nutDong()])]); }
  function xemPnx(e) {
    var x = e.px, q = x.xin, dl = [['Giáo viên', x.gv], ['Ngày test', vn(x.last)], ['Hạn nộp', vn(x.han)]];
    if (q) { dl.push(['Lý do trễ', q.ld], ['Cô hẹn nộp', vn(q.hen)], ['Gia hạn', q.tt === 'ok' ? 'Tới ' + vn(q.toi) : q.tt === 'khong' ? 'Dashboard chưa đồng ý' : 'Chờ Dashboard']); }
    hop([el('h2', {}, IC.pnx + ' Phiếu nhận xét ' + x.lop), el('dl', {}, dl.map(function (y) { return el('div', {}, [el('dt', {}, y[0]), el('dd', {}, y[1])]); })), el('p', { class: 'nt-h', style: 'margin-top:14px' }, 'Hạn phiếu tự ghi vào lịch. Nộp phiếu xong thì tự mất.'), el('div', { class: 'nt-act' }, [nutDong()])]);
  }
  function xem(e, s) {
    if (e.c === 'ot') { if (dlg && dlg.open) dong(); return PKOnThi.xem(e.g); }   /* mốc ôn thi Cambridge: mở nhóm (onthi.js), sửa ở nút Ôn thi Cambridge */
    var er = el('p', { class: 'nt-er', role: 'alert' }), cd = e.c !== 'gc', lap = e.rep !== '0', nam = e.rep === 'y';
    var xoa = function (all) { return function () { lam({ type: 'nt_xoa', id: e.id, ngay: all ? '' : s }, er); }; }, X = function (t, all) { return el('button', { type: 'button', class: 'nt-b r', onclick: xoa(all) }, t); };
    var dl = [['Ngày', TH[D(s).getDay()] + ', ' + vn(s)], ['Lặp lại', REP.filter(function (x) { return x[0] === e.rep; })[0][1]], ['Nhắc trước', e.pre ? e.pre + ' ngày' : 'Chỉ đúng ngày'], cd ? ['Ai thấy', e.c === 'sn' ? 'Mọi người' : 'Dashboard, Văn phòng'] : e.chu ? ['Ai thấy', ['Tôi'].concat(e.to.map(ten)).join(', ')] : ['Người ghi', ten(e.by)]];
    /* ai đã xem, lúc nào (Dashboard thấy mọi tài khoản với ngày cố định; người viết thấy với ghi chú của mình) */
    var luc = function (ks) { var xm = []; Object.keys(e.xem || {}).forEach(function (a) { ks.forEach(function (k) { var o = (e.xem[a] || {})[k + s] || {}; Object.keys(o).forEach(function (n) { xm.push((a === 'Văn phòng' || a === 'Tổng' ? tenVp(n) + ' (' + ten(a) + ')' : n) + (o[n].length > 10 ? ' ' + o[n].slice(11) + ' ngày ' + vn(o[n].slice(0, 10)).slice(0, -5) : '')); }); }); }); return xm.join(', '); }, xg = luc(['x']), dx = luc(['n', 't']);
    if (xg) dl.push(['Đã xong', xg]); if (dx) dl.push(['Đã xem', dx]);
    var boXong = (e.c === 'bc' ? daXong(e, s).length : (e.xem && e.xem[S.me] || {})['x' + s]) ? el('button', { type: 'button', class: 'nt-b w', onclick: function () { lam({ type: 'nt_tat', xong: -1, ds: [{ id: e.id, ngay: s }] }, er); } }, 'Chưa xong, nhắc lại') : null;
    hop([el('h2', {}, IC[e.c] + ' ' + e.t), el('dl', {}, dl.map(function (x) { return el('div', {}, [el('dt', {}, x[0]), el('dd', {}, x[1])]); })),
      el('p', { class: 'nt-h', style: 'margin-top:14px' }, !e.chu ? 'Xoá ở đây chỉ ẩn trên web của mình.' : cd ? 'Xoá ở Dashboard thì mất trên cả 3 web.' : e.to.length ? 'Xoá thì người được nhắc thêm cũng không thấy nữa.' : ''), er,
      el('div', { class: 'nt-act' }, [e.chu ? el('button', { type: 'button', class: 'nt-b', onclick: function () { form(s, e); } }, 'Sửa') : null, boXong].concat(lap ? [X(nam ? 'Xoá riêng năm ' + s.slice(0, 4) : 'Xoá riêng ngày này'), X(nam ? 'Xoá mọi năm' : e.rep === 'w' ? 'Xoá mọi tuần' : 'Xoá mọi tháng', 1)] : [X('Xoá', 1)], [nutDong()]))]);
  }
  function form(s, e) {
    if (!S) return;
    var to = e ? e.to.slice() : [], er = el('p', { class: 'nt-er', role: 'alert' }), who = el('div', { class: 'nt-who', role: 'group', 'aria-label': 'Nhắc thêm người khác' });
    var t = el('input', { id: 'nt-t', maxlength: 160, autocomplete: 'off', placeholder: 'Ghi gì vào lịch?' }), d = el('input', { id: 'nt-d', type: 'date' });
    var sel = function (id, L, v) { var x = el('select', { id: id }, L.map(function (o) { return el('option', { value: o[0] }, o[1]); })); x.value = v; return x; };
    var pre = [[0, 'Chỉ đúng ngày'], [1, 'Trước 1 ngày'], [2, 'Trước 2 ngày'], [3, 'Trước 3 ngày'], [7, 'Trước 1 tuần']];
    var r = sel('nt-r', REP, e ? e.rep : '0'), p = sel('nt-p', pre, e ? e.pre : 1); t.value = e ? e.t : ''; d.value = s || nay();
    var kh = S.acc.filter(function (a) { return a !== S.me; }), gvs = kh.filter(function (a) { return a !== 'Tổng' && a !== 'Văn phòng'; });
    function chip(n, o, f) { return el('button', { type: 'button', 'aria-pressed': String(o), onclick: function () { f(); chips(); } }, n); }
    function doi(a) { return function () { var i = to.indexOf(a); if (i < 0) to.push(a); else to.splice(i, 1); }; }
    function chips() {
      var all = gvs.length > 0 && gvs.every(function (g) { return to.indexOf(g) >= 0; });
      who.replaceChildren.apply(who, kh.filter(function (a) { return gvs.indexOf(a) < 0; }).map(function (a) { return chip(ten(a), to.indexOf(a) >= 0, doi(a)); }).concat(gvs.length > 1 ? [chip('Tất cả giáo viên', all, function () { to = to.filter(function (a) { return gvs.indexOf(a) < 0; }); if (!all) to = to.concat(gvs); })] : [], gvs.map(function (a) { return chip(a, to.indexOf(a) >= 0, doi(a)); })));
    }
    chips();
    var luu = function () {
      if (!t.value.trim()) { er.textContent = 'Cô ghi nội dung trước nhé.'; t.focus(); return; } if (!d.value) { er.textContent = 'Cô chọn ngày nhé.'; return; }
      var moi = d.value;
      /* ngày lặp lại mà không đổi ngày: giữ ngày bắt đầu cũ */
      lam({ type: 'nt_luu', id: e ? e.id : '', t: t.value.trim(), d: e && moi === s ? e.d : moi, rep: r.value, pre: +p.value, to: to }, er, function () { Y = +moi.slice(0, 4); M = moi.slice(5, 7) - 1; ve(); });
    };
    hop([el('h2', {}, e ? 'Sửa ghi chú' : 'Thêm ghi chú'), el('label', { for: 'nt-t' }, 'Nội dung'), t, el('div', { class: 'nt-two' }, [el('div', {}, [el('label', { for: 'nt-d' }, 'Ngày'), d]), el('div', {}, [el('label', { for: 'nt-p' }, 'Nhắc'), p])]), el('label', { for: 'nt-r' }, 'Lặp lại'), r,
      e && e.c !== 'gc' ? null : el('div', {}, [el('div', { class: 'nt-lb' }, 'Nhắc thêm người khác'), el('p', { class: 'nt-h' }, 'Không chọn ai thì chỉ mình tôi thấy.'), who]), er,
      el('div', { class: 'nt-act' }, [el('button', { type: 'button', class: 'nt-b', onclick: luu }, 'Lưu'), nutDong('Huỷ')])]);
  }

  /* ---------- lời nhắc trên trang của người nhận ---------- */
  /* hộp Boo giữa màn hình: hiện mỗi lần đăng nhập; "Để sau" thì 1 tiếng sau hiện lại. Bấm Tắt là ghi tên người đã xem.
     Văn phòng dùng chung một tài khoản: lời nhắc còn hiện tới khi mọi người trong ca đã xem, ca sau có người khác thì hiện tiếp cho người chưa xem trong ngày */
  var GIO = 36e5, deSau = {}, chonTen = [], moRong = false, thieuTen = false, tenKhac = '', henVe = 0, lanTai = 0;
  function khoa(x) { return x.e.id + '|' + x.k + x.s; }
  function tenVp(n) { return window.PKVP ? PKVP.full(n) : n; }
  function phut(h) { return +h.slice(0, 2) * 60 + +h.slice(3, 5); }
  /* người cần xem lúc này: đang trong ca (tính từ 15 phút trước giờ vào); giữa hai ca thì người có ca sắp tới */
  function trongCa(ca, now) {
    var m = now.getHours() * 60 + now.getMinutes(), co = function (f) { return ca.o.filter(function (c) { return c.g.some(f); }).map(function (c) { return c.ten; }); };
    var dang = co(function (g) { return m >= phut(g[0]) - 15 && m < (g[1] ? phut(g[1]) : 1440); }); return dang.length ? dang : co(function (g) { return m < phut(g[0]); });
  }
  /* những người còn phải xem; null = không cần hiện nữa; [] = ai xem cũng được */
  function conCho(x, ca, now) {
    var da = Object.keys((x.e.xem && x.e.xem[S.me] || {})[x.k + x.s] || {});
    if (!ca || ca.d !== iso(now) || !ca.o.length || x.s < iso(now)) return da.length ? null : [];   /* không có lịch ca hôm nay, hoặc việc của ngày đã qua: một người xem là đủ */
    var con = trongCa(ca, now).filter(function (n) { return da.indexOf(n) < 0; }); return con.length ? con : da.length ? null : [];
  }
  function canNhac(now) {
    var L = due(S.items, iso(now)); if (S.me !== 'Văn phòng') return L;
    return L.filter(function (x) { x.con = conCho(x, S.ca, now); if (toi() && x.con && ((x.e.xem[S.me] || {})[x.k + x.s] || {})[tenToi()]) x.con = null; return x.con; });
  }
  function hoanLai(L) { L.forEach(function (x) { deSau[khoa(x)] = Date.now() + GIO; }); }
  function toi() { return (S.me === 'Văn phòng' || S.me === 'Tổng') && window.PKVP && PKVP.toi ? PKVP.toi : null; }   /* tài khoản riêng: không hỏi tên */
  function tenToi() { return (S.ca ? S.ca.ng : []).filter(PKVP.cung)[0] || PKVP.toi.vp; }
  function tat(L, xong) { return function () {
    if (toi()) chonTen = [tenToi()];
    var vp = S.me === 'Văn phòng' || S.me === 'Tổng', ten = vp ? chonTen.concat(tenKhac.trim() ? [tenKhac.trim()] : []) : [S.me];
    if (!ten.length) { thieuTen = true; veNhac(); return; }
    if (S.me === 'Tổng') try { localStorage.setItem('pk-nt-ten', JSON.stringify(chonTen)); } catch (e) {}
    thieuTen = false; var now = new Date();
    L.forEach(function (x) {   /* ẩn ngay, rồi mới ghi lên máy chủ */
      if (xong) x.e.off.push('t' + x.s, 'n' + x.s); else if (S.me !== 'Văn phòng') { x.e.off.push(x.k + x.s); return; }
      var kk = (xong ? 'x' : x.k) + x.s, m = x.e.xem[S.me] = x.e.xem[S.me] || {}, o = m[kk] = m[kk] || {}; ten.forEach(function (n) { o[n] = o[n] || iso(now); });
    });
    /* người vừa chọn đã xem hết: đóng hộp, người còn lại sẽ thấy ở lần nhắc sau */
    if (S.me === 'Văn phòng' && !xong) { var con = canNhac(now); if (con.every(function (x) { var o = (x.e.xem[S.me] || {})[x.k + x.s] || {}; return ten.every(function (n) { return o[n]; }); })) { hoanLai(con); chonTen = []; tenKhac = ''; } }
    if (xong) ve(); else veNhac(); gui({ type: 'nt_tat', xong: xong ? 1 : 0, ds: L.map(function (x) { return { id: x.e.id, ngay: x.s, k: x.k }; }), ten: ten }).then(function (e) { if (e) { L.forEach(function (x) { delete deSau[khoa(x)]; }); tai(); } });
  }; }
  function dong1(x, t) {
    var da = S.me === 'Văn phòng' ? Object.keys((x.e.xem[S.me] || {})[x.k + x.s] || {}) : [];
    var phu = [x.s === t || x.s === add(t, 1) ? '' : TH[D(x.s).getDay()] + ' ' + vn(x.s), x.e.c === 'gc' && !x.e.chu ? ten(x.e.by) + ' nhắc' : '', da.length ? 'Đã xem: ' + da.map(tenVp).join(', ') : '', da.length && x.con.length ? 'còn ' + x.con.map(tenVp).join(', ') : ''].filter(Boolean).join(' · ');
    return el('li', {}, [el('span', { class: 'nt-ic ' + lop(x.e), 'aria-hidden': 'true' }, IC[x.e.c]), el('div', { class: 'nt-x' }, [el('b', {}, x.e.t), phu ? el('small', {}, phu) : null]), el('div', { class: 'nt-nut' }, [el('button', { type: 'button', class: 'nt-tat', 'aria-label': 'Tắt nhắc: ' + x.e.t, onclick: tat([x]) }, 'Tắt'), x.e.c === 'gc' || x.e.c === 'bc' ? el('button', { type: 'button', class: 'nt-tat nt-xg', 'aria-label': 'Đã xong: ' + x.e.t, onclick: tat([x], 1) }, '✓ Xong') : null])]);
  }
  /* chọn tên người đã xem (Dashboard, Văn phòng) */
  function hangTen(L) {
    var vp = S.me === 'Văn phòng', ng = S.ca ? S.ca.ng : [], can = [];
    if (vp) L.forEach(function (x) { x.con.forEach(function (n) { if (can.indexOf(n) < 0) can.push(n); }); });
    var hien = vp && can.length && !moRong ? can.concat(chonTen.filter(function (n) { return can.indexOf(n) < 0; })) : ng, o = el('div', { class: 'nt-who', role: 'group', 'aria-label': 'Tên của bạn' }, hien.map(function (n) {
      return el('button', { type: 'button', 'aria-pressed': String(chonTen.indexOf(n) >= 0), onclick: function () { var i = chonTen.indexOf(n); if (i < 0) chonTen.push(n); else chonTen.splice(i, 1); thieuTen = false; veNhac(); } }, tenVp(n));
    }));
    if (vp && can.length && !moRong && ng.length > can.length) o.append(el('button', { type: 'button', class: 'nt-kh', onclick: function () { moRong = true; veNhac(); } }, 'Người khác'));
    if (!ng.length) { var i = el('input', { id: 'nt-ten', placeholder: 'Ghi tên', maxlength: 40, autocomplete: 'off', 'aria-label': 'Tên của bạn' }); i.value = tenKhac; i.oninput = function () { tenKhac = i.value; }; o.append(i); }
    return el('div', { class: 'nt-ten' + (thieuTen ? ' nt-thieu' : '') }, [el('h3', {}, 'Tên của bạn'), el('p', { role: thieuTen ? 'alert' : null }, thieuTen ? 'Chọn tên trước rồi mới bấm được nhé.' : 'Tắt: đã xem. Xong: đã làm xong, tắt luôn việc đó.'), o]);
  }
  /* đang gõ, đang mở hộp khác, hoặc đang mở bài dạy (khung phủ của shell.js) thì chờ xong mới hiện, không chen ngang */
  function ban() { var a = document.activeElement; return document.documentElement.classList.contains('pks-on') || !!document.querySelector('dialog[open]') || !!a && /^(INPUT|TEXTAREA|SELECT|IFRAME)$/.test(a.tagName) && !(nhac && nhac.contains(a)); }
  function veNhac() {
    if (!S || !document.querySelector('#app .wr.body')) return;
    if (!nhac) { nhac = el('section', { class: 'nt nt-nhac', role: 'dialog', 'aria-label': 'Nhắc việc' }); document.body.append(nhac); if (S.me === 'Tổng') try { chonTen = JSON.parse(localStorage.getItem('pk-nt-ten')) || []; } catch (e) {} }
    if (!henVe) henVe = setInterval(function () { if (!document.hidden && !(nhac.contains(document.activeElement) && document.activeElement.tagName === 'INPUT')) veNhac(); }, 3e4);
    var now = new Date(), t = iso(now), mai = add(t, 1), dangHien = nhac.childElementCount > 0, L = canNhac(now).filter(function (x) { return !(deSau[khoa(x)] > Date.now()); });
    if (L.length && !dangHien && ban()) return;
    if (L.length && !dangHien && Date.now() - lanTai > 6e4) { tai(); return; }   /* máy khác có thể đã tắt: lấy bản mới rồi mới hiện */
    if (!L.length) { nhac.replaceChildren(); moRong = false; if (S.me === 'Văn phòng') { chonTen = []; tenKhac = ''; } return; }
    var nhom = [['Hôm nay, ' + TH[D(t).getDay()].toLowerCase() + ' ' + vn(t).slice(0, -5), function (s) { return s === t; }], ['Ngày mai, ' + TH[D(mai).getDay()].toLowerCase() + ' ' + vn(mai).slice(0, -5), function (s) { return s === mai; }], ['Sắp tới', function (s) { return s > mai; }], ['Đã qua, chưa tắt', function (s) { return s < t; }]].map(function (n) {
      var o = L.filter(function (x) { return n[1](x.s); }); return o.length ? el('div', {}, [el('h3', {}, n[0]), el('ul', {}, o.map(function (x) { return dong1(x, t); }))]) : null;
    }).filter(Boolean);
    var cu = nhac.querySelector('.nt-cot'), y = cu ? cu.scrollTop : 0;
    nhac.replaceChildren(el('div', { class: 'nt-hop' }, [el('div', { class: 'nt-dau' }, [el('img', { src: BOO, alt: '' }), el('h2', {}, 'Boo nhắc ' + L.length + ' việc')]),
      el('div', { class: 'nt-cot' }, ((S.me === 'Tổng' || S.me === 'Văn phòng') && !toi() ? [hangTen(L)] : []).concat(nhom)),
      el('div', { class: 'nt-act' }, [el('button', { type: 'button', class: 'nt-b', onclick: function () { hoanLai(L); chonTen = S.me === 'Tổng' ? chonTen : []; tenKhac = ''; thieuTen = false; veNhac(); } }, 'Để sau, 1 tiếng nữa nhắc'), L.length > 1 ? el('button', { type: 'button', class: 'nt-b w', onclick: tat(L) }, 'Tắt tất cả') : null])]));
    nhac.querySelector('.nt-cot').scrollTop = y;
  }

  /* trang nhúng trong Dashboard (kể cả xem màn hình giáo viên): chỉ có lịch dạy, vì ghi chú là của riêng từng tài khoản */
  var NHUNG = window.parent !== window;
  window.PKNote = {
    due: due, has: has, tai: function () { if (EP) tai(); },
    init: function (ep, u, p) {
      if (NHUNG) return; var lan1 = !EP; EP = ep; U = u; P = p; addCss(); tai(); PKClub.init(ep, u, p);
      if (lan1) setInterval(function () { if (!document.hidden && !(dlg && dlg.open)) tai(); }, 3e5);   /* trang mở sẵn: 5 phút xem lại 1 lần */
    },
    chung: function (root, veDay) {
      if (NHUNG) { veDay(root); return; } addCss();
      var a = el('div'), b = el('div', { class: 'nt', hidden: '' }), c = el('div', { hidden: '' }), day = el('div'), dai = el('div'), K = [a, b, c], bar = el('div', { class: 'nt-tabs', role: 'group', 'aria-label': 'Lịch' }, ['📅 Lịch dạy', '🗓 Lịch ghi chú', '🎈 English Club'].map(function (t, i) {
        return el('button', { type: 'button', 'aria-pressed': String(!i), onclick: function () { K.forEach(function (x, k) { x.hidden = k !== i; bar.children[k].setAttribute('aria-pressed', String(k === i)); }); } }, t);
      }));
      root.append(bar, a, b, c); a.append(dai, day); roots.push(b); PKClub.dai(dai); PKClub.mount(c); veDay(day); veLich(b);   /* English Club: office/club.js */
    }
  };
})();
