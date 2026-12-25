// 🐻 Boo giúp viết phiếu: soi lỗi (loi.js) và gợi ý câu cho từng ô (goi-y.js). Trang phiếu (app.js) gọi Boo(o).
// o: { D(), hist(), thang(), lop, level, key, muc, vp, kt, chon(i), ve(), touch(), luu(), chuaLuu(), web(), bao(lỗi) }
import { soi, cachViet, tuDien, RE_BE, tron, O } from './loi.js?v=1';
import { cauCua, CAU, NHOM } from './goi-y.js?v=1';
const IMG = '../theme/boo/', TEN = Object.fromEntries([['attendance', 'Chuyên cần']].concat(O));
const el = (t, a, k) => { const e = document.createElement(t); for (const x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } (k || []).forEach((c) => c != null && e.append(c)); return e; };
const CSS = `.bl{background:#fff;border:2px solid #F2D36B;border-radius:20px;padding:12px 16px;margin:0 0 14px;font:600 16px/1.4 Nunito,system-ui,sans-serif;color:#22264A}.bl [hidden]{display:none!important}
.bl-h{display:flex;align-items:center;gap:12px}.bl-h img{flex:none;width:60px;height:56px;object-fit:contain}.bl-h b{flex:1;font:800 19px/1.25 "Baloo 2",Nunito,sans-serif;color:#33479C}
.bl button,.bg button{font:800 15px/1.2 Nunito,system-ui,sans-serif;border-radius:99px;padding:9px 16px;min-height:40px;cursor:pointer;border:2px solid #33479C;background:#fff;color:#33479C;white-space:nowrap}.bl button.c,.bg button.c{background:#33479C;color:#fff}.bl button.x{border-color:transparent;color:#4E5376;padding:9px 10px}.bl button:focus-visible,.bg button:focus-visible,.bg input:focus-visible,.bv button:focus-visible{outline:3px solid #F5931E;outline-offset:2px}
.bl ul{list-style:none;margin:10px 0 0;padding:0;max-height:420px;overflow:auto}.bl li{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:10px 2px;border-top:2px solid #FFF3C4}.bl li>p{flex:1 1 170px;min-width:0;margin:0;overflow-wrap:anywhere}.bl li small{display:block;font-size:14px;color:#4E5376}.bl del{color:#A5281A;text-decoration-thickness:2px}.bl ins{color:#0A5C43;font-weight:800;text-decoration:none}.bl .t{all:unset;cursor:pointer;font-weight:800;color:#33479C;text-decoration:underline;min-height:0}.bl .t:focus-visible{outline:3px solid #F5931E}
.bl h4{margin:14px 0 0;font:800 16px/1.3 Nunito,sans-serif;color:#22264A}
.bg{background:#FFF9E0;border:2px solid #F2D36B;border-radius:18px;padding:12px 14px;margin:8px 0 12px;font:600 15.5px/1.4 Nunito,system-ui,sans-serif;color:#22264A}.bg-h{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.bg-h img{width:52px;height:48px;object-fit:contain}.bg-h b{flex:1 1 90px;font:800 17px/1.25 "Baloo 2",Nunito,sans-serif;color:#33479C}
.bg .n{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}.bg .n button{padding:7px 13px;min-height:38px}.bg button[aria-pressed=true]{background:#33479C;color:#fff}.bg input{box-sizing:border-box;width:100%;height:44px;margin:10px 0 0;border:2px solid #33479C;border-radius:14px;padding:0 14px;font:600 16px Nunito,system-ui,sans-serif;background:#fff;color:#22264A}
.bg ul{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:6px}.bg li button{display:block;width:100%;text-align:left;white-space:normal;overflow-wrap:anywhere;border-radius:14px;border-color:#F2D36B;color:#22264A;font-weight:700;line-height:1.4;padding:10px 14px}.bg li button:hover{background:#FFE88A}.bg p{margin:10px 0 0}
.bv{position:fixed;right:16px;bottom:16px;z-index:40;display:flex;align-items:flex-end;gap:8px;font:800 16px/1.35 Nunito,system-ui,sans-serif}.bv[hidden]{display:none}.bv button{font:inherit;cursor:pointer}.bv .b{all:unset;cursor:pointer}.bv img{display:block;width:104px;height:96px;object-fit:contain;filter:drop-shadow(0 4px 6px rgba(34,38,74,.25))}.bv div{position:relative;max-width:240px;background:#fff;color:#33479C;border:2px solid #33479C;border-radius:18px 18px 4px 18px;padding:12px 34px 12px 14px;margin-bottom:34px;box-shadow:0 6px 18px rgba(34,38,74,.18)}.bv .x{position:absolute;top:0;right:0;width:36px;height:36px;border:0;background:none;color:#4E5376;font-size:18px}
@media(max-width:640px){.bv img{width:80px;height:74px}.bv div{max-width:200px;font-size:15px}.bg{padding:12px 10px}.bg .n button{padding:7px 10px;font-size:14px}}@media print{.bl,.bg,.bv{display:none!important}}`;

export function Boo(o) {
  document.head.append(el('style', {}, [CSS]));
  let TD = null, L = [], C = [], het = false, moC = false, hen = 0, xung = 'con';
  const hop = el('section', { class: 'bl', 'aria-label': 'Boo soi lỗi phiếu nhận xét', hidden: '' }); document.querySelector('.wrap').before(hop);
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
    o.web(); o.chon(x.i); const t = document.querySelector('.stu.on [data-k="' + x.k + '"]'); if (!t) return;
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
    const n = kh.length + th.size + (dau.length ? 1 : 0), cuon = (hop.querySelector('ul') || {}).scrollTop || 0; hop.hidden = !coChu; if (!coChu) return;
    const rows = [...th].map(([i, v]) => el('li', {}, [el('p', {}, [nut('t', ten(i), () => toi(v[0])), el('small', {}, ['Còn thiếu: ' + v.map((x) => TEN[x.k]).join(', ')])]), nut('', 'Xem', () => toi(v[0]))]));
    if (dau.length) rows.push(el('li', {}, [el('p', {}, ['Dấu câu và dấu cách', el('small', {}, [dau.length + ' chỗ, ví dụ: thiếu dấu cách sau dấu chấm'])]), nut('c', 'Sửa hết', () => thay(dau))]));
    rows.push(...kh.map(dong));
    const it = het ? rows : rows.slice(0, 5), cv = moC ? cach() : [];
    hop.replaceChildren(el('div', { class: 'bl-h' }, [el('img', { src: IMG + (n ? 'thinking' : 'tick') + '.png', alt: '' }), el('b', { role: 'status' }, [n ? 'Boo thấy ' + n + ' chỗ cần xem lại' : 'Boo soi rồi, phiếu chưa thấy lỗi nào!']), o.chuaLuu() ? nut('c', 'Lưu phiếu', () => o.luu().then(() => ve(true))) : null]),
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

  /* ---------- gợi ý câu ở ô đang viết ---------- */
  const F = document.getElementById('form'), g = el('div', { class: 'bg', role: 'group', 'aria-label': 'Boo gợi ý câu' }), tim = el('input', { type: 'search', 'aria-label': 'Nhắn cho Boo', placeholder: 'Nhắn cho Boo, ví dụ: speaking' });
  let o1 = null, nhom = 'khen', trang = 0;
  const bs = () => o.D().students[+o1.dataset.i], chuan = (s) => tron(String(s).toLowerCase().normalize('NFC'));
  /* từ các cô hay nhắn mà trong câu viết khác */
  const DONG = [[/noi chuyen|on ao|mat trat tu/, 'noi chuyen rieng'], [/\bnoi\b|\bspeaking\b/, 'speaking'], [/\bdoc\b/, 'reading'], [/\bnghe\b|\blistening\b/, 'nghe'], [/\bviet\b|\bwriting\b/, 'viet'], [/nghi hoc|\bvang\b/, 'nghi'], [/btvn|bai tap/, 'bai'], [/long tieng|kidsaz|kids az/, 'long tieng'], [/cambridge|luyen de/, 'cambridge'], [/tu hoc/, 'tu hoc'], [/nhut nhat|rut re/, 'manh dan'], [/am cuoi|am duoi/, 'am cuoi']];
  function dsCau() {
    const k = o1.dataset.k, t = xung === 'ten' ? bs().nickname || '' : '', q = chuan(tim.value).trim();
    if (!q) return cauCua(k, o.level, t).filter((c) => c.n === nhom && !o1.value.includes(c.t));
    const m = DONG.find(([r]) => r.test(q)), tu = (m ? m[1] : q).split(/\s+/), het1 = [k].concat(Object.keys(CAU).filter((x) => x !== k)).flatMap((x) => cauCua(x, o.level, t));
    const diem = (c) => { const s = ' ' + chuan(c.t) + ' '; return tu.filter((w) => s.includes(w)).length + (s.includes(tu.join(' ')) ? 5 : 0); };
    const co = het1.map((c) => [diem(c), c]).filter(([d]) => d >= tu.length); return co.sort((a, b) => b[0] - a[0]).map(([, c]) => c);
  }
  function veG() {
    const ds = dsCau(), q = tim.value.trim(), n = 4; if (trang * n >= ds.length) trang = 0; const S = bs(), nick = S.nickname;
    const ul = el('ul', {}, ds.slice(trang * n, trang * n + n).map((c) => el('li', {}, [nut('', c.t, () => chen(c.t))])));
    g.querySelector('.v').replaceChildren(...[
      q ? null : el('div', { class: 'n' }, Object.entries(NHOM).map(([k, v]) => { const b = nut('', v, () => { nhom = k; trang = 0; veG(); }); b.setAttribute('aria-pressed', k === nhom); return b; })),
      ds.length ? ul : el('p', {}, [q ? 'Boo chưa có câu cho ý này. Mình thử từ khác nhé, ví dụ: speaking, chính tả, tập trung.' : 'Mình đã dùng hết câu ở nhóm này rồi, xem nhóm khác nhé!']),
      el('div', { class: 'n' }, [ds.length > n ? nut('', 'Câu khác', () => { trang++; veG(); }) : null].concat(nick ? [['con', 'Xưng con'], ['ten', 'Xưng ' + nick]].map(([k, v]) => { const b = nut('', v, () => { xung = k; veG(); }); b.setAttribute('aria-pressed', k === xung); return b; }) : []))].filter(Boolean));
  }
  function chen(t) {
    const v = o1.value.replace(/\s+$/, ''); o1.value = v + (v ? (/\/$/.test(v) ? '\n' : /[.!?:…]$/.test(v) ? ' ' : /[,;]$/.test(v) ? ' ' : '. ') : '') + t; o1.dispatchEvent(new Event('input', { bubbles: true }));
    if (nhom === 'khen' && !tim.value) nhom = 'luyen'; tim.value = ''; trang = 0; veG();
  }
  tim.oninput = () => { trang = 0; veG(); };
  function moG(t) {
    if (t === o1 && g.isConnected) return; o1 = t; nhom = t.value.trim() ? 'luyen' : 'khen'; trang = 0; tim.value = '';
    g.replaceChildren(el('div', { class: 'bg-h' }, [el('img', { src: IMG + 'idea.png', alt: '' }), el('b', {}, ['Boo gợi ý: ' + TEN[t.dataset.k]]), nut('', 'Ẩn', () => { an = true; g.remove(); if (hoi) hoi.hidden = false; })]), tim, el('div', { class: 'v' })); veG(); t.closest('label').after(g); if (hoi) hoi.hidden = true;
  }
  /* Boo đứng góc màn hình khi mở phiếu; bấm vào thì mở gợi ý ở ô đầu tiên chưa viết */
  let an = false, hoi = null;
  if (!o.kt) {
    F.addEventListener('focusin', (e) => { const t = e.target; if (!an && t.dataset && CAU[t.dataset.k] && t.closest('.stu')) moG(t); });
    const loi = el('div', {}, ['Nếu cần hỗ trợ viết phiếu thì nhắn cho Boo nhé!', el('button', { type: 'button', class: 'x', 'aria-label': 'Đóng lời nhắn', onclick: () => loi.remove() }, ['✕'])]);
    hoi = el('aside', { class: 'bv', 'aria-label': 'Boo giúp viết phiếu' }, [loi, el('button', { type: 'button', class: 'b', 'aria-label': 'Nhắn cho Boo', onclick: () => {
      an = false; loi.remove(); o.web(); const T = [...F.querySelectorAll('.stu.on [data-k]')].filter((t) => CAU[t.dataset.k]), t = T.find((x) => !x.value.trim()) || T[0]; if (!t) return;
      moG(t); g.scrollIntoView({ block: 'center' }); tim.focus({ preventScroll: true });
    } }, [el('img', { src: IMG + 'write.png', alt: '' })])]);
    /* phiếu mở trong khung của trang Giáo viên: đánh dấu khung để Boo PNX cần làm (office/pnx-thanh.js) nhường chỗ, không che Boo này */
    try { const kh = window.frameElement; if (kh) { kh.classList.add('pk-bv'); window.addEventListener('pagehide', () => kh.classList.remove('pk-bv')); window.addEventListener('pageshow', () => kh.classList.add('pk-bv')); } } catch (e) {}
    document.body.append(hoi); setTimeout(() => loi.remove(), 20000);
  }
  return { soi: () => { clearTimeout(hen); hen = setTimeout(chay, 700); }, ngay: chay, mat: () => { if (hoi) hoi.hidden = false; } };
}
