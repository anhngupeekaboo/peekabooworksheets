// 🐻 Boo giúp viết phiếu: soi lỗi (loi.js) và nhắn tin gợi ý câu cho từng ô (goi-y.js). Trang phiếu (app.js) gọi Boo(o).
// o: { D(), hist(), thang(), lop, level, key, muc, vp, kt, chon(i), ve(), touch(), luu(), chuaLuu(), web(), bao(lỗi) }
import { soi, cachViet, tuDien, RE_BE, tron, O } from './loi.js?v=1';
import { cauCua, CAU, NHOM } from './goi-y.js?v=1';
const IMG = '../theme/boo/', TEN = Object.fromEntries([['attendance', 'Chuyên cần']].concat(O));
const el = (t, a, k) => { const e = document.createElement(t); for (const x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } (k || []).forEach((c) => c != null && e.append(c)); return e; };
const CSS = `.bl{background:#fff;border:2px solid #F2D36B;border-radius:20px;padding:12px 16px;margin:0 0 14px;font:600 16px/1.4 Nunito,system-ui,sans-serif;color:#22264A}.bl [hidden]{display:none!important}
.bl-h{display:flex;align-items:center;gap:12px}.bl-h img{flex:none;width:60px;height:56px;object-fit:contain}.bl-h b{flex:1;font:800 19px/1.25 "Baloo 2",Nunito,sans-serif;color:#33479C}
.bl button{font:800 15px/1.2 Nunito,system-ui,sans-serif;border-radius:99px;padding:9px 16px;min-height:40px;cursor:pointer;border:2px solid #33479C;background:#fff;color:#33479C;white-space:nowrap}.bl button.c{background:#33479C;color:#fff}.bl button.x{border-color:transparent;color:#4E5376;padding:9px 10px}.bl button:focus-visible{outline:3px solid #F5931E;outline-offset:2px}
.bl ul{list-style:none;margin:10px 0 0;padding:0;max-height:420px;overflow:auto}.bl li{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 2px;border-top:2px solid #FFF3C4}.bl li>p{flex:1 1 170px;min-width:0;margin:0;overflow-wrap:anywhere}.bl li small{display:block;font-size:14px;color:#4E5376}.bl del{color:#A5281A;text-decoration-thickness:2px}.bl ins{color:#0A5C43;font-weight:800;text-decoration:none}.bl .t{all:unset;cursor:pointer;font-weight:800;color:#33479C;text-decoration:underline;min-height:0}.bl .t:focus-visible{outline:3px solid #F5931E}
.bl h4{margin:14px 0 0;font:800 16px/1.3 Nunito,sans-serif;color:#22264A}
.bt{position:fixed;right:132px;bottom:20px;z-index:45;width:360px;height:min(620px,calc(100vh - 40px));display:flex;flex-direction:column;overflow:hidden;background:#FFFCF2;border:2px solid #33479C;border-radius:22px;box-shadow:0 10px 32px rgba(34,38,74,.28);font:600 16px/1.4 Nunito,system-ui,sans-serif;color:#22264A}.bt[hidden]{display:none}
.bt button,.bi{font:800 15px/1.2 Nunito,system-ui,sans-serif;border-radius:99px;padding:9px 14px;min-height:40px;cursor:pointer;border:2px solid #33479C;background:#fff;color:#33479C}.bt button:focus-visible,.bt input:focus-visible,.bi:focus-visible{outline:3px solid #F5931E;outline-offset:2px}
.bt-h{flex:none;display:flex;align-items:center;gap:8px;background:#FFD84D;padding:8px 10px}.bt-h img{flex:none;width:50px;height:46px;object-fit:contain}.bt-h p{flex:1;min-width:0;margin:0;font:800 18px/1.2 "Baloo 2",Nunito,sans-serif;color:#22264A}.bt-h small{display:block;font:700 14px/1.3 Nunito,sans-serif;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bt-h button{flex:none;border-color:transparent}.bt-h .v{background:#C8102E;color:#fff}
.bt-l{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;padding:12px;display:flex;flex-direction:column;gap:8px}.bt-l>*{flex:none}.bt-l>p{position:relative;margin:0;max-width:80%;box-sizing:border-box;padding:9px 14px;border-radius:18px;overflow-wrap:anywhere;font-weight:700}.bt-l .b{align-self:flex-start;margin-left:44px;background:#fff;border:2px solid #F2D36B;border-bottom-left-radius:4px}.bt-l .b:before{content:"";position:absolute;left:-46px;bottom:-4px;width:36px;height:36px;border-radius:50%;background:#FFE88A url(${IMG}face.png) center/30px auto no-repeat}.bt-l .b:after{content:"";position:absolute;left:-8px;bottom:-2px;width:14px;height:12px;background:#fff;border:solid #F2D36B;border-width:0 0 2px 2px;border-radius:0 0 0 4px;clip-path:polygon(0 100%,100% 100%,100% 0,62% 0)}.bt-l .m{align-self:flex-end;margin-right:8px;background:#33479C;color:#fff;border-bottom-right-radius:4px}.bt-l .m:after{content:"";position:absolute;right:-7px;bottom:0;width:12px;height:12px;background:#33479C;clip-path:polygon(0 0,0 100%,100% 100%)}
.bt-l .go{display:flex;gap:5px;padding:13px 16px}.bt-l .go i{width:8px;height:8px;border-radius:50%;background:#33479C;animation:btG 1s infinite}.bt-l .go i:nth-child(2){animation-delay:.15s}.bt-l .go i:nth-child(3){animation-delay:.3s}@keyframes btG{0%,60%,100%{opacity:.3;transform:none}30%{opacity:1;transform:translateY(-4px)}}@media(prefers-reduced-motion:reduce){.bt-l .go i{animation:none}}
.bt-l ul{list-style:none;margin:0;padding:0;display:grid;gap:6px;margin-left:44px}.bt-l li button{display:block;width:100%;text-align:left;white-space:normal;overflow-wrap:anywhere;border-radius:16px;border-color:#F2D36B;color:#22264A;font-weight:700;line-height:1.4;padding:10px 14px}.bt-l li button:hover{background:#FFE88A}.bt-l li button[disabled]{background:#E3F5EA;border-color:#8CCBA6;color:#12512F;cursor:default}.bt-l .ht{align-self:flex-start;margin-left:44px;min-height:36px;padding:6px 14px}
.bt-n{flex:none;display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px 0;border-top:2px solid #FFF3C4}.bt-n button{flex:none;white-space:nowrap;padding:6px 10px;min-height:36px;font-size:14px}.bt-f{flex:none;display:flex;gap:8px;padding:8px 10px 10px}.bt-f input{flex:1;min-width:0;box-sizing:border-box;height:44px;border:2px solid #33479C;border-radius:99px;padding:0 16px;font:600 16px Nunito,system-ui,sans-serif;background:#fff;color:#22264A}.bt-f button{background:#33479C;color:#fff}
.bv{all:unset;box-sizing:border-box;cursor:pointer;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.bv{position:fixed;right:12px;bottom:16px;z-index:40;width:104px;text-align:center;font:800 14px/1.2 "Baloo 2",Nunito,system-ui,sans-serif}.bv img{display:block;box-sizing:border-box;width:88px;height:88px;object-fit:contain;margin:0 auto -8px;padding:8px 6px 10px;background:#FFF3C4;border:3px solid #33479C;border-radius:50% 50% 50% 14px;box-shadow:0 6px 16px rgba(34,38,74,.3)}.bv span{position:relative;display:inline-block;background:#33479C;color:#fff;border:2px solid #fff;border-radius:99px;padding:5px 10px 6px;white-space:nowrap;box-shadow:0 3px 10px rgba(34,38,74,.28)}.bv b{position:absolute;top:-4px;right:2px;min-width:30px;height:30px;box-sizing:border-box;border-radius:99px;background:#C8102E;border:2px solid #fff;color:#fff;font:800 16px/26px Nunito,system-ui,sans-serif;padding:0 6px}.bv[hidden]{display:none}.bv img{pointer-events:none;-webkit-user-drag:none}.bv.keo{cursor:grabbing;opacity:.92}.bv b:empty{display:none}.bv:focus-visible{outline:3px solid #F5931E;outline-offset:2px}
.bn{position:fixed;right:122px;bottom:60px;z-index:41;box-sizing:border-box;max-width:240px;background:#fff;color:#33479C;border:2px solid #33479C;border-radius:18px 18px 4px 18px;padding:12px 38px 12px 14px;font:800 16px/1.35 Nunito,system-ui,sans-serif;box-shadow:0 6px 18px rgba(34,38,74,.18)}.bn button{position:absolute;top:0;right:0;width:40px;height:40px;border:0;background:none;color:#4E5376;font-size:18px;cursor:pointer}
.bi{display:flex;align-items:center;gap:8px;margin:6px 0 10px;padding:4px 16px 4px 8px;border-color:#F2D36B;background:#FFF9E0}.bi img{width:36px;height:34px;object-fit:contain}
@media(max-width:640px){.bv{right:8px;bottom:14px;width:96px;font-size:13px}.bv img{width:74px;height:74px}.bn{right:98px;max-width:200px;font-size:15px}.bt-n{flex-wrap:nowrap;overflow-x:auto}.bt{left:0!important;right:0!important;top:auto!important;bottom:0!important;width:auto;height:min(74dvh,600px);border-radius:22px 22px 0 0;border-width:2px 0 0}}@media print{.bl,.bt,.bv,.bn,.bi{display:none!important}}`;

export function Boo(o) {
  document.head.append(el('style', {}, [CSS]));
  let TD = null, L = [], C = [], het = false, moC = false, hen = 0, xung = 'con';
  const hop = el('section', { class: 'bl', 'aria-label': 'Boo soi lỗi phiếu nhận xét', hidden: '' }); document.querySelector('.wrap').before(hop); let moL = !!o.kt, soL = 0;
  fetch('pnx/tu-dien.json?v=1').then((r) => r.json()).then((j) => { TD = tuDien(j); chay(); }).catch(() => {});

  const ten = (i) => { const s = o.D().students[i]; return s.nickname || String(s.name).split(' ').slice(-2).join(' ') || 'Bé ' + (i + 1); };
  /* lỗi đã bấm Bỏ qua: nhớ trên máy này, theo lớp và tháng */
  const kho = () => 'pnx-boqua-' + o.lop + '-' + o.thang(), ma = (x) => [o.key(o.D().students[x.i].name || ten(x.i)), x.k, x.loai, x.tu || ''].join('|');
  const daBo = () => { try { return JSON.parse(localStorage.getItem(kho()) || '[]'); } catch (e) { return []; } };
  function bo(x) { try { localStorage.setItem(kho(), JSON.stringify(daBo().concat(ma(x)).slice(-300))); } catch (e) {} chay(); }

  function chay() {
    const D = o.D(); if (!D || !TD) return; const coChu = D.students.some((s) => O.some(([k]) => String(s[k] || '').trim())), b = daBo();
    L = soi(D, TD, { muc: coChu ? o.muc : [], hist: o.hist(), key: o.key }).filter((x) => !b.includes(ma(x))); C = cachViet(D).filter((x) => !b.includes(ma(x)));
    if (o.bao) o.bao(L.filter((x) => x.loai !== 'dau' && x.loai !== 'thieu').map((x) => ({ ten: ten(x.i), muc: TEN[x.k], loai: x.loai, chu: tomTat(x) })), L.filter((x) => x.loai === 'dau').length);
    ve(coChu);
  }
  function tomTat(x) {
    return x.loai === 'chinhta' ? '"' + x.tu + '"' + (x.sua ? ' nên là "' + x.sua + '"' : ' sai chính tả') : x.loai === 'lap' ? 'lặp chữ "' + x.tu + '"' : x.loai === 'ten' ? 'có tên bạn khác: ' + x.tu : x.loai === 'cc' ? (x.k === 'attendance' ? 'số buổi ' + x.cc + ' chưa đúng' : 'nghỉ học (' + x.cc + ') mà ghi "' + x.tu + '"') : x.loai === 'giong' ? (x.be != null ? 'giống hệt phiếu của ' + ten(x.be) : 'giống hệt phiếu tháng ' + +String(x.thang).slice(5)) : '';
  }
  /* thay chữ trong ô, từ cuối lên đầu để vị trí không lệch */
  function thay(ds) {
    const S = o.D().students;
    ds.slice().sort((a, b) => b.vt - a.vt).forEach((x) => { const t = String(S[x.i][x.k]); if (t.substr(x.vt, x.tu.length) === x.tu) S[x.i][x.k] = t.slice(0, x.vt) + x.sua + t.slice(x.vt + x.tu.length); });
    o.touch(); o.ve(); chay();
  }
  function toi(x) {
    o.web(); o.chon(x.i); if (o.mo) o.mo(x.k); const t = document.querySelector('.stu.on [data-k="' + x.k + '"]'); if (!t) return;
    t.focus({ preventScroll: true }); if (x.vt != null && t.setSelectionRange) t.setSelectionRange(x.vt, x.vt + (x.tu || '').length); t.scrollIntoView({ block: 'center' });
  }
  const nut = (c, chu, f) => el('button', { type: 'button', class: c, onclick: f }, [chu]);
  function dong(x) {
    const p = el('p', {}, [nut('t', ten(x.i), () => toi(x)), ' · ' + TEN[x.k]]);
    const g = el('small'); p.append(g);
    if (x.loai === 'chinhta' || x.loai === 'lap') g.append(x.loai === 'lap' ? 'Lặp chữ: ' : 'Chính tả: ', el('del', {}, [x.tu]), ...(x.sua ? [' → ', el('ins', {}, [x.sua])] : [' (chữ này chưa đúng)']));
    else { const t = tomTat(x); g.append(t[0].toUpperCase() + t.slice(1)); }
    return el('li', {}, [p, x.sua ? nut('c', 'Sửa', () => thay([x])) : nut('', 'Xem', () => toi(x)), nut('x', 'Bỏ qua', () => bo(x))]);
  }
  function ve(coChu) {
    const dau = L.filter((x) => x.loai === 'dau'), kh = L.filter((x) => x.loai !== 'dau' && x.loai !== 'thieu'), th = new Map(); L.filter((x) => x.loai === 'thieu').forEach((x) => th.set(x.i, (th.get(x.i) || []).concat(x)));
    const n = kh.length + th.size + (dau.length ? 1 : 0), cuon = (hop.querySelector('ul') || {}).scrollTop || 0; soL = coChu ? n : 0; if (o.dem) o.dem(soL); hop.hidden = !coChu || !moL; if (!coChu) return;
    const rows = [...th].map(([i, v]) => el('li', {}, [el('p', {}, [nut('t', ten(i), () => toi(v[0])), el('small', {}, ['Còn thiếu: ' + v.map((x) => TEN[x.k]).join(', ')])]), nut('', 'Xem', () => toi(v[0]))]));
    if (dau.length) rows.push(el('li', {}, [el('p', {}, ['Dấu câu và dấu cách', el('small', {}, [dau.length + ' chỗ, ví dụ: thiếu dấu cách sau dấu chấm'])]), nut('c', 'Sửa hết', () => thay(dau))]));
    rows.push(...kh.map(dong));
    const it = het ? rows : rows.slice(0, 5), cv = moC ? cach() : [];
    hop.replaceChildren(el('div', { class: 'bl-h' }, [el('img', { src: IMG + (n ? 'thinking' : 'tick') + '.png', alt: '' }), el('b', { role: 'status' }, [n ? 'Boo thấy ' + n + ' chỗ cần xem lại' : 'Boo soi rồi, phiếu chưa thấy lỗi nào!']), o.kt ? null : nut('x', 'Đóng', () => { moL = false; hop.hidden = true; })]),
      ...(rows.length ? [el('ul', {}, it)] : []), ...(rows.length > 5 ? [nut('x', het ? 'Thu gọn' : 'Xem tất cả ' + rows.length + ' chỗ', () => { het = !het; ve(true); })] : []),
      ...(C.length && !o.kt ? [nut('x', (moC ? 'Ẩn' : 'Xem') + ' gợi ý cách viết', () => { moC = !moC; ve(true); }), ...cv] : []));
    const u = hop.querySelector('ul'); if (u) u.scrollTop = cuon;
  }
  function cach() {
    const be = C.filter((x) => x.loai === 'be'), nh = C.filter((x) => x.loai === 'nhung'), kh = C.filter((x) => x.loai === 'khen'), r = [];
    if (be.length) r.push(el('li', {}, [el('p', {}, ['Phiếu còn xưng "bé"', el('small', {}, [be.reduce((a, x) => a + x.n, 0) + ' chỗ, mình xưng "con" hoặc tên học sinh nhé'])]), nut('c', 'Đổi thành con', () => {
      const S = o.D().students; be.forEach((x) => { S[x.i][x.k] = String(S[x.i][x.k]).normalize('NFC').replace(RE_BE, (m) => (m === 'Bé' ? 'Con' : 'con')); }); o.touch(); o.ve(); chay(); })]));
    nh.concat(kh).forEach((x) => r.push(el('li', {}, [el('p', {}, [nut('t', ten(x.i), () => toi(x)), ' · ' + TEN[x.k], el('small', {}, [x.loai === 'khen' ? 'Khen con một câu trước rồi mới nói phần cần luyện' : 'Có chữ "nhưng". Thử viết: "Riêng phần speaking, con cần dành thời gian luyện thêm."'])]), nut('', 'Xem', () => toi(x)), nut('x', 'Bỏ qua', () => bo(x))])));
    return [el('ul', {}, r)];
  }

  /* ---------- nhắn tin với Boo: gợi ý câu cho ô đang viết ----------
     Boo ở đây là Boo "PNX cần làm" của trang Giáo viên (cùng hình, cùng số, cùng chỗ đứng), kéo đi được (PKKeo trong office/pnx-thanh.js).
     Đổi sang ô khác thì cuộc nhắn tin bắt đầu lại, để câu của bé này không lọt sang bé khác. */
  const F = document.getElementById('form'), nhap = el('input', { type: 'text', 'aria-label': 'Nhắn cho Boo', placeholder: 'Nhắn cho Boo, ví dụ: speaking', autocomplete: 'off', enterkeyhint: 'send' });
  let S1 = null, k1 = '', nhom = 'khen', trang = 0, hoiGi = '';
  const chuan = (s) => tron(String(s).toLowerCase().normalize('NFC')), oViet = () => (S1 && F.querySelector('.stu.on [data-k="' + k1 + '"][data-i="' + o.D().students.indexOf(S1) + '"]')) || null, goi = () => S1.nickname || String(S1.name).split(' ').slice(-2).join(' ') || 'con';
  /* từ các cô hay nhắn mà trong câu viết khác */
  const DONG = [[/noi chuyen|on ao|mat trat tu/, 'noi chuyen rieng'], [/\bnoi\b|\bspeaking\b/, 'speaking'], [/\bdoc\b/, 'reading'], [/\bnghe\b|\blistening\b/, 'nghe'], [/\bviet\b|\bwriting\b/, 'viet'], [/nghi hoc|\bvang\b/, 'nghi'], [/btvn|bai tap/, 'bai'], [/long tieng|kidsaz|kids az/, 'long tieng'], [/cambridge|luyen de/, 'cambridge'], [/tu hoc/, 'tu hoc'], [/nhut nhat|rut re/, 'manh dan'], [/am cuoi|am duoi/, 'am cuoi']];
  function dsCau() {
    const t = xung === 'ten' ? S1.nickname || '' : '', q = chuan(hoiGi).trim(), da = String(S1[k1] || '');
    if (!q) return cauCua(k1, o.level, t).filter((c) => c.n === nhom && !da.includes(c.t));
    const m = DONG.find(([r]) => r.test(q)), tu = (m ? m[1] : q).split(/\s+/), het1 = [k1].concat(Object.keys(CAU).filter((x) => x !== k1)).flatMap((x) => cauCua(x, o.level, t));
    const diem = (c) => { const s = ' ' + chuan(c.t) + ' '; return tu.filter((w) => s.includes(w)).length + (s.includes(tu.join(' ')) ? 5 : 0); };
    return het1.map((c) => [diem(c), c]).filter(([d, c]) => d >= tu.length && !da.includes(c.t)).sort((a, b) => b[0] - a[0]).map(([, c]) => c);
  }
  const log = el('div', { class: 'bt-l', role: 'log', 'aria-label': 'Tin nhắn với Boo' }), chip = el('div', { class: 'bt-n' }), dang = el('small'), viec = nut('v', '', () => { dong1(); try { parent.document.querySelector('.pxn').click(); } catch (e) {} });
  const hopT = el('section', { class: 'bt', role: 'dialog', 'aria-label': 'Nhắn tin với Boo', hidden: '' }, [
    el('div', { class: 'bt-h' }, [el('img', { src: IMG + 'chat.png', alt: '' }), el('p', {}, ['Boo', dang]), viec, el('button', { type: 'button', 'aria-label': 'Đóng khung nhắn tin', onclick: () => { an = true; dong1(); hoi.focus({ preventScroll: true }); } }, ['✕'])]), log, chip,
    el('form', { class: 'bt-f', onsubmit: (e) => { e.preventDefault(); const q = nhap.value.trim(); if (!q) return; nhap.value = ''; if (hep()) nhap.blur(); tin('m', q); hoiGi = q; trang = 0; dapLai(); } }, [nhap, el('button', { type: 'submit' }, ['Gửi'])])]);
  const hep = () => innerWidth <= 980;   /* màn hình hẹp: khung nhắn tin che ô viết nên không tự mở */
  function tin(c, chu) { const p = el('p', { class: c }, [chu]); log.append(p); while (log.children.length > 40) log.firstChild.remove(); return p; }
  function cuon() { log.scrollTop = log.scrollHeight; }
  /* Boo đang nhắn: ba chấm rồi mới trả lời; đổi ô giữa chừng thì bỏ */
  let cho = 0;
  function dapLai(loi) { clearTimeout(cho); log.querySelectorAll('.go').forEach((e) => e.remove()); const p = el('p', { class: 'b go', 'aria-hidden': 'true' }, [el('i'), el('i'), el('i')]); log.append(p); cuon(); cho = setTimeout(() => { p.remove(); traLoi(loi); }, 550); }
  function traLoi(loi) {
    let ds = dsCau(); const n = 3; if (trang * n >= ds.length) trang = 0; ds = ds.slice(trang * n, trang * n + n);
    const dau = tin('b', !ds.length ? (hoiGi ? 'Boo chưa có câu cho ý này. Bạn thử từ khác nhé, ví dụ: speaking, chính tả, tập trung.' : 'Mình đã dùng hết câu ở nhóm này rồi, bạn xem nhóm khác nhé!') : loi || (hoiGi ? 'Boo tìm được mấy câu nè, bấm câu nào là vào phiếu câu đó:' : 'Bạn thử câu này nhé:'));
    if (ds.length) log.append(el('ul', {}, ds.map((c) => el('li', {}, [el('button', { type: 'button', onclick: (e) => chen(c.t, e.currentTarget) }, [c.t])]))));
    veChip(); if (dau.previousSibling) cuon(); else log.scrollTop = 0;
  }
  function veChip() {
    const b = (chu, f) => nut('', chu, () => { tin('m', chu); f(); }), nick = S1.nickname;
    chip.replaceChildren(b('Câu khác', () => { trang++; dapLai(); }), ...Object.entries(NHOM).map(([k, v]) => b(v, () => { hoiGi = ''; nhom = k; trang = 0; dapLai(); })), ...(nick ? [b(xung === 'con' ? 'Xưng ' + nick : 'Xưng con', () => { xung = xung === 'con' ? 'ten' : 'con'; dapLai(); })] : []));
  }
  function chen(t, b) {
    const x = oViet(); if (!x) return; const cu = x.value, v = cu.replace(/\s+$/, ''), ghi = (s) => { const y = oViet(); if (!y) return; y.value = s; y.dispatchEvent(new Event('input', { bubbles: true })); };
    ghi(v + (v ? (/\/$/.test(v) ? '\n' : /[.!?:…,;]$/.test(v) ? ' ' : '. ') : '') + t); const moi = x.value; b.disabled = true; b.textContent = '✓ ' + t;
    log.querySelectorAll('.ht').forEach((e) => e.remove());
    tin('b', 'Boo thêm vào ô ' + TEN[k1] + ' của ' + goi() + ' rồi nè!');
    log.append(nut('ht', 'Bỏ câu vừa thêm', (e) => { const y = oViet(); if (y && y.value === moi) { ghi(cu); b.disabled = false; b.textContent = t; tin('b', 'Boo bỏ câu đó ra rồi nha.'); } else tin('b', 'Ô này đã sửa thêm rồi, bạn xoá câu đó trong ô giúp Boo nhé.'); e.currentTarget.remove(); cuon(); }));
    /* khen trước, rồi mới tới phần cần luyện */
    if (nhom === 'khen' && !hoiGi) { nhom = 'luyen'; trang = 0; if (dsCau().length) return dapLai('Khen con rồi, giờ mình viết phần cần luyện thêm nhé:'); }
    cuon();
  }
  function sangO(S, k) {
    if (S === S1 && k === k1) return; S1 = S; k1 = k; nhom = String(S[k] || '').trim() ? 'luyen' : 'khen'; trang = 0; hoiGi = ''; clearTimeout(cho); log.replaceChildren();
    dang.textContent = goi() + ' · ' + TEN[k]; traLoi('Ô ' + TEN[k] + ' của ' + goi() + ', bạn thử câu này nhé. Cần ý nào thì nhắn cho Boo!');
  }
  /* ô đầu tiên chưa viết của bé đang mở */
  function oDau() { const T = [...F.querySelectorAll('.stu.on [data-k]')].filter((t) => CAU[t.dataset.k]); return T.find((x) => !x.value.trim()) || T[0]; }
  const cua = (t) => sangO(o.D().students[+t.dataset.i], t.dataset.k);
  function mo1() { const t = oViet() || oDau(); if (!t) return; loiChao.remove(); cua(t); hopT.hidden = false; hoi.setAttribute('aria-expanded', 'true'); if (innerWidth <= 640) hoi.hidden = true; setTimeout(neCho, 0); }
  /* phiếu rộng hết khung: khung nhắn tin mở bên nào thì phiếu thu lại bên đó, để không che chữ cô đang gõ */
  function neCho() {
    const w = document.querySelector('.wrap'), cu = w.style.padding; w.style.padding = ''; let p = '';
    if (!hopT.hidden && !hep()) { const a = w.getBoundingClientRect(), b = hopT.getBoundingClientRect(), ph = a.right - b.left + 12, tr = b.right - a.left + 12; if (ph > 12 && tr > 12) p = ph <= tr ? (a.width - ph > 480 ? '0 ' + Math.round(ph) + 'px 0 0' : '') : a.width - tr > 480 ? '0 0 0 ' + Math.round(tr) + 'px' : ''; }
    w.style.padding = p; if (p !== cu) o.cao();
  }
  function dong1() { hopT.hidden = true; setTimeout(neCho, 0); hoi.hidden = false; hoi.setAttribute('aria-expanded', 'false'); }
  let an = false, hoi = null; const so = el('b'), anh = el('img', { src: IMG + 'write.png', alt: '' });
  const loiChao = el('div', { class: 'bn', role: 'status' }, ['Nếu cần hỗ trợ viết phiếu thì nhắn cho Boo nhé!', el('button', { type: 'button', 'aria-label': 'Đóng lời nhắn', onclick: () => loiChao.remove() }, ['✕'])]);
  const nutO = el('button', { type: 'button', class: 'bi', onclick: () => { if (document.activeElement) document.activeElement.blur(); an = false; mo1(); } }, [el('img', { src: IMG + 'idea.png', alt: '' }), 'Nhắn Boo gợi ý câu']);
  if (!o.kt) {
    hoi = el('button', { type: 'button', class: 'bv', 'aria-expanded': 'false', 'aria-label': 'Nhắn cho Boo', onclick: () => { if (!hopT.hidden) { an = true; return dong1(); } an = false; o.web(); mo1(); if (!hep()) nhap.focus({ preventScroll: true }); } }, [anh, el('span', {}, ['Nhắn Boo']), so]);
    F.addEventListener('focusin', (e) => {
      const t = e.target; if (!t.dataset || !CAU[t.dataset.k] || !t.closest('.stu')) return; loiChao.remove();
      cua(t); if (hep()) t.closest('label').after(nutO); else if (!an) mo1();
    });
    hopT.addEventListener('keydown', (e) => { if (e.key === 'Escape') { an = true; dong1(); hoi.focus({ preventScroll: true }); } });
    document.body.append(hoi, loiChao, hopT); setTimeout(() => loiChao.remove(), 20000);
    if (window.PKKeo) { window.PKKeo(hoi, hopT, true); new ResizeObserver(() => canhChao()).observe(hoi); hoi.addEventListener('pointermove', () => canhChao()); window.addEventListener('resize', () => { canhChao(); setTimeout(neCho, 0); }); hoi.addEventListener('pointerup', () => setTimeout(neCho, 0)); }
    /* phiếu mở trong khung của trang Giáo viên: đánh dấu khung để Boo ở ngoài nhường chỗ (office/pnx-thanh.js), lấy hình và số lớp cần làm phiếu của Boo đó */
    try { const kh = window.frameElement; if (kh) { kh.classList.add('pk-bv'); window.addEventListener('pagehide', () => kh.classList.remove('pk-bv')); window.addEventListener('pageshow', () => kh.classList.add('pk-bv')); } } catch (e) {}
    laySo(); setInterval(laySo, 4000);
  }
  function laySo() {
    let n = '', src = ''; try { const p = parent !== window && parent.document.querySelector('.pxn'); if (p) { n = p.querySelector('b').textContent; src = p.querySelector('img').src; } } catch (e) {}
    so.textContent = n; viec.hidden = !n; viec.textContent = 'PNX: ' + n; viec.setAttribute('aria-label', 'Mở danh sách PNX cần làm, ' + n + ' lớp'); if (src && anh.src !== src) anh.src = src;
  }
  function canhChao() {
    if (!loiChao.isConnected || !hoi.offsetWidth) return; const r = hoi.getBoundingClientRect(), w = loiChao.offsetWidth, h = loiChao.offsetHeight, x = r.left >= w + 12 ? r.left - w - 6 : innerWidth - r.right >= w + 12 ? r.right + 6 : Math.max(8, Math.min(r.left, innerWidth - w - 8)), ben = r.left >= w + 12 || innerWidth - r.right >= w + 12;
    Object.assign(loiChao.style, { left: x + 'px', top: Math.max(8, ben ? r.top + 10 : r.top >= h + 12 ? r.top - h - 6 : r.bottom + 6) + 'px', right: 'auto', bottom: 'auto' });
  }
  /* phiếu vẽ lại (đổi bé, sửa lỗi): khung đang mở thì chuyển theo bé đang mở */
  function veLai() { if (o.kt || hopT.hidden) return; if (oViet()) return; const t = oDau(); if (t) cua(t); else dong1(); }
  /* nút Kiểm tra lỗi: soi ngay và mở bảng lỗi */
  function kiem() { moL = true; chay(); if (!TD) return; if (hop.hidden) { hop.hidden = false; hop.replaceChildren(el('div', { class: 'bl-h' }, [el('img', { src: IMG + 'thinking.png', alt: '' }), el('b', { role: 'status' }, ['Phiếu chưa có nhận xét nào để kiểm tra.']), nut('x', 'Đóng', () => { moL = false; hop.hidden = true; })])); } hop.scrollIntoView({ block: 'center' }); }
  return { kiem, soLoi: () => soL, soi: () => { clearTimeout(hen); hen = setTimeout(chay, 700); }, ngay: chay, mat: () => setTimeout(veLai, 0) };
}
