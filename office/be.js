/* 👧 Trang của bé cho giáo viên, Văn phòng, Dashboard: mọi Day của khoá, điểm từng bài, từng câu bé trả lời; bài dưới 80% thì lấy lại link hoặc giao lại ngay trên trang của bé.
   PKBe.mo({ lop, n: họ tên hoặc tên gọi, k: nickname, day: khoá Day, u: địa chỉ bài }) · PKBe.chon(): chọn lớp rồi chọn bé.
   Dữ liệu: Apps Script hs_xem (giáo viên chỉ xem được bé lớp mình), ws_giao kèm be để giao lại cho một bé. Từng câu trả lời do assign/bai-lam.js gửi khi bé nộp. */
(function () {
  if (window.PKBe) return;
  var EP = window.PKA_ENDPOINT || 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec', ROOT = document.currentScript.src.replace(/office\/[^\/]*$/, ''), SITE = 'https://anhngupeekaboo.github.io/peekabooworksheets/', LAI = 80, D = null;
  var GVS = ['Ms. Trang', 'Ms. Phương Anh', 'Ms. Trâm', 'Ms. Lan', 'Ms. Nguyệt', 'Ms. Phương', 'Ms. Giang'];   /* thứ tự giống assign/assign.js */
  var CSS = '.xb{border:0;padding:0;border-radius:24px;width:min(860px,calc(100vw - 16px));max-width:none;max-height:calc(100dvh - 16px);background:#FFF9DE;color:#22264A;font:600 16px/1.45 Nunito,system-ui,sans-serif;overflow:auto}.xb::backdrop{background:rgba(30,34,70,.6)}.xb *{box-sizing:border-box;min-width:0}.xb h2,.xb h3{font-family:"Baloo 2",Nunito,sans-serif;color:#32469D;margin:0;line-height:1.15}' +
    '.xb-d{position:sticky;top:0;z-index:2;background:#FFD204;display:flex;align-items:center;gap:12px;padding:12px 16px}.xb-d img{width:58px;height:58px;object-fit:contain;flex:none}.xb-d div{flex:1}.xb-d h2{font-size:25px;color:#22264A}.xb-d p{margin:0;font-size:15px}.xb-t{padding:14px 16px 24px}' +
    '.xb button,.xb a.n{font:800 15px/1.2 Nunito,system-ui,sans-serif;min-height:42px;border:2px solid #32469D;background:#fff;color:#32469D;border-radius:99px;padding:8px 14px;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center}.xb button:hover,.xb a.n:hover{background:#EEF1FB}.xb button.c{background:#C2410C;border-color:#C2410C;color:#fff}.xb button.c:hover{background:#A33509}.xb button[aria-pressed=true]{background:#32469D;color:#fff}.xb button:disabled{opacity:.6;cursor:default}.xb button:focus-visible,.xb a:focus-visible,.xb select:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.xb-l{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.xb-g{background:#fff;border:3px solid #F7921D;border-radius:18px;padding:12px 14px;margin:0 0 14px;display:grid;gap:8px}.xb-g p{margin:0}.xb .ok{color:#17633F;font-weight:800}.xb .er{color:#A3121F;font-weight:800}' +
    '.xb-n{background:#fff;border:2px solid #F2E3A6;border-radius:18px;padding:12px 14px;margin:0 0 12px}.xb-n.tim{border-color:#32469D}.xb-n h3{font-size:21px}.xb-n .xb-w{background:#33479C;color:#fff;border-radius:99px;padding:3px 11px;font:800 13.5px/1.4 Nunito,sans-serif;white-space:nowrap}.xb-n h3 small{font:700 14.5px Nunito,sans-serif;color:#4A5078;margin-left:8px}' +
    '.xb-o{width:24px;height:24px;margin:0;flex:none;accent-color:#32469D;cursor:pointer}.xb-s{position:sticky;bottom:0;z-index:2;background:#fff;border:3px solid #32469D;border-radius:18px;padding:10px 14px;display:grid;gap:8px;box-shadow:0 -4px 16px #0002}.xb-s[hidden]{display:none}.xb-s p{margin:0}.xb-s p:empty{display:none}.xb-b{border-top:1px solid #F2E3A6;padding:9px 0;display:grid;grid-template-columns:auto minmax(0,1fr) auto auto;gap:6px 10px;align-items:center}.xb-b:first-of-type{margin-top:8px}.xb-b small{display:block;color:#4A5078;font-size:14px}.xb-p{font-weight:800;border-radius:10px;padding:5px 11px;white-space:nowrap;background:#fff;box-shadow:inset 0 0 0 2px #D5D7E2;color:#4A5078}.xb-p.xg{background:#CDEBD9;color:#12512F;box-shadow:none}.xb-p.xy{background:#FFE88A;color:#4A3A00;box-shadow:none}.xb-p.xr{background:#FBD0CC;color:#8A1B12;box-shadow:none}.xb-a{display:flex;flex-wrap:wrap;gap:6px;justify-content:flex-end}.xb-a button{min-height:40px;padding:7px 12px;font-size:14.5px}' +
    '.xb-c{grid-column:1/-1;background:#F4F6FF;border-radius:14px;padding:10px 12px}.xb-c ol{list-style:none;margin:8px 0 0;padding:0}.xb-c li{display:grid;grid-template-columns:26px minmax(0,1fr);gap:0 6px;padding:7px 0;border-top:1px solid #DCE2F6;overflow-wrap:anywhere}.xb-c li>b{color:#17633F}.xb-c li.s>b,.xb-c li.s i{color:#A3121F}.xb-c i{font-style:normal;font-weight:800}.xb-c li u{text-decoration:none;font-weight:800;color:#17633F}.xb-c img{height:54px;width:auto;border-radius:8px;vertical-align:middle;background:#fff}.xb-c p{margin:0 0 6px}' +
    '.xb select{font:800 16px Nunito,sans-serif;width:100%;min-height:46px;border:2px solid #32469D;border-radius:14px;padding:8px 12px;background:#fff;color:#22264A}.xb label{display:block;font-weight:800;margin:0 0 6px}.xb-k{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:8px;margin-top:14px}.xb-k button{border-radius:14px;flex-direction:column;align-items:flex-start;text-align:left}.xb-k small{font-weight:600;color:#4A5078}' +
    '.xb-boo{background:linear-gradient(#DCEBFF,#C9E8AE);border-radius:20px;padding:12px 14px;margin:0 0 14px;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 20px}.xb-boo>div:first-child{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:center;gap:4px 10px}.xb-boo figure{margin:0;text-align:center}.xb-boo img{display:block;margin:0 auto;height:auto}.xb-boo figcaption{font:800 15px/1.3 Nunito,sans-serif;color:#A33509}.xb-boo p{margin:0}.xb-boo b{display:block;font:800 23px/1.2 "Baloo 2",Nunito,sans-serif;color:#32469D}.xb-n h3{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px}.xb-n h3 small{margin-left:0!important;flex:1 1 120px}.xb-n h3 button{margin-left:auto}@media(max-width:560px){.xb-b{grid-template-columns:auto minmax(0,1fr) auto}.xb-s button{min-height:40px;padding:7px 12px;font-size:14.5px}.xb-a{grid-column:1/-1;justify-content:flex-start}.xb-t{padding:12px 10px 20px}.xb-d{padding:10px 12px}}@media print{.xb{display:none}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (x === 'on') e.onclick = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); [].concat(k == null ? [] : k).forEach(function (c) { if (c != null) e.append(c); }); return e; }
  function doc(s, k) { try { return JSON.parse(s.getItem(k)); } catch (e) { return null; } }
  function ai() { var o = doc(sessionStorage, 'pk-office'), t; if (o && o.u) return [o.u, o.p, 1]; t = doc(sessionStorage, 'pk-portal'); if (!t || !t[0]) t = window.PKMon && PKMon.vuon.nhanVien(); return t && t[0] ? [t[0], t[1], GVS.indexOf(t[0]) < 0] : null; }   /* trong Vườn Boo: tài khoản máy đã nhớ */
  function goi(b) { var s = ai(); if (!s) return Promise.resolve({ ok: false, error: 'Đăng nhập lại giúp nhé.' }); b.gv = s[0]; b.pw = s[1]; return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }).then(function (j) { if (!j.ok && j.error === 'missing name') j.error = 'Phần xem bài của bé chưa bật trên máy chủ.'; return j; }, function () { return { ok: false, error: 'Mạng đang chậm. Bấm lại giúp nhé.' }; }); }
  function gon(s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function ngay(t) { var d = new Date(t); return d.getDate() + '/' + (d.getMonth() + 1); }
  function gio(t) { var d = new Date(t); return ngay(t) + ' lúc ' + d.getHours() + ':' + ('0' + d.getMinutes()).slice(-2); }
  function ten(v) { return (Math.floor(v * 1000 + 1e-6) / 100).toFixed(1).replace(/\.0$/, ''); }
  function link(r, u, t, moi) { var g = GVS.indexOf(r.gv), a = [r.lop + (r.days ? ' · ' + r.days : ''), g >= 0 ? g : r.gv || ''], p = u.split('#'); if (t) a.push(t); return SITE + p[0] + '?b=' + btoa(unescape(encodeURIComponent(JSON.stringify(a)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') + (moi ? '' : '&bu=2') + (p[1] ? '#' + p[1] : ''); }
  function chep(t, b) {
    var cu = b.textContent, ok = function () { b.textContent = '✓ Đã copy'; setTimeout(function () { b.textContent = cu; }, 1800); }, alt = function () { var a = el('textarea', { style: 'position:fixed;opacity:0' }); a.value = t; b.closest('dialog').append(a); a.select(); try { document.execCommand('copy'); ok(); } catch (e) {} a.remove(); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(ok, alt); else alt();
  }
  function khung() {
    if (!document.getElementById('xb-css')) document.head.append(el('style', { id: 'xb-css' }, CSS));
    var d = el('dialog', { class: 'xb', 'aria-label': 'Trang của bé' }); d.addEventListener('close', function () { d.remove(); }); d.addEventListener('click', function (e) { e.stopPropagation(); if (e.target === d) d.close(); }); document.body.append(d); d.showModal(); return d;
  }
  function dau(d, anh, t, p) { return el('div', { class: 'xb-d' }, [el('img', { src: ROOT + 'theme/boo/' + anh + '.png', alt: '' }), el('div', {}, [el('h2', {}, t), p ? el('p', {}, p) : null]), el('button', { type: 'button', on: function () { d.close(); } }, 'Đóng')]); }

  /* các lần nộp của một bài → điểm lần đầu, điểm cao nhất (0 đến 1). Bài nhiều phần thì cộng các phần, giống bảng Kết quả */
  function cham(L) {
    var P = {}, f = 0, b = 0, t = 0; L.slice().sort(function (x, y) { return x.at - y.at; }).forEach(function (r) {
      var n = +r.n; if (!(n > 0) || r.l === '') return; var k = n + '|' + (/\/bai-\d+\//.test(r.u) && /Lần 1: /.test(r.s) ? '' : r.s.replace(/ · (Lần|Sửa) .*$/, '')), a = r.f === '' ? +r.l : +r.f, q = P[k];
      if (!q) P[k] = { f: a, b: Math.max(a, +r.l), n: n }; else q.b = Math.max(q.b, a, +r.l);
    });
    for (var k in P) { f += P[k].f; b += P[k].b; t += P[k].n; } return t ? { f: f / t, b: b / t } : { f: null, b: null };
  }
  function lo(r) {   /* lộ trình của lớp trong days.json, giống bai-cua-khoa/khoa.js */
    var s = String(r.lop).toUpperCase().replace(/^\s*BỔ TRỢ\s+/, '').replace(/(\b[A-D])\d+\b.*$/, '$1').trim().toLowerCase().replace(/\s+/g, '-'), x = window.PKC && PKC.road ? PKC.road({ lop: r.lop, gv: r.gv, buoi: r.buoi }) : ''; return D[s + x] ? s + x : D[s] ? s : D['grf-' + s] ? 'grf-' + s : '';
  }
  function nap() {
    var a = D ? Promise.resolve() : fetch(ROOT + 'office/days.json').then(function (x) { return x.json(); }).then(function (j) { D = j; }, function () { D = {}; });
    var b = window.PKC ? Promise.resolve() : new Promise(function (ok) { var s = el('script', { src: ROOT + 'giaovien/cls.js?v=43' }); s.onload = s.onerror = ok; document.head.append(s); });
    return Promise.all([a, b]);
  }
  /* → [{ ten, cd, k, bai: [{ t, u, L: các lần nộp, f, b }] }] : các Day của khoá, mới nhất trước, rồi bài khác bé đã nộp */
  function nhom(r) {
    var by = {}, da = {}, N = [], K = lo(r); r.bai.forEach(function (x) { var u = x.u.split('#')[0]; x.p = x.k ? u : x.u; (by[x.p] = by[x.p] || []).push(x); });
    var bai = function (t, u) { var L = by[u] || [], c = cham(L); da[u] = 1; return { t: t, u: u, L: L, f: c.f, b: c.b }; };
    (D[K] || []).filter(function (d) { return parseInt(d.d, 10) <= r.buoi; }).slice().reverse().forEach(function (d) {
      var p = d.p || 'kids/' + K + '/day' + d.d + '/', lech = /^superkids\/b/.test(p) ? 1 : 0, a = d.t.split('·');
      N.push({ ten: a.shift().trim(), cd: a.join('·').trim(), p: p, bai: d.ex.map(function (e, i) { var m = e.match(/^Exercise (\d+)/); return bai(e.replace(/^Exercise \d+\s*[–-]\s*/, ''), p + 'bai-' + ((m ? +m[1] : i + 1) - lech) + '/'); }) });
    });
    var con = {}; r.bai.forEach(function (x) {
      if (!x.k || da[x.p]) return; var g = N.filter(function (n) { return n.p && x.p.indexOf(n.p) === 0; })[0]; if (!g) g = con[x.k] || (con[x.k] = { ten: x.d || x.t, cd: x.k.split('/')[0].replace(/-/g, ' '), p: x.k + '/', khac: 1, bai: [] });
      g.bai.push(bai((x.s.replace(/ · (Lần|Sửa) .*$/, '') || x.t), x.p));
    });
    for (var k in con) { con[k].bai.sort(function (a, b) { return a.u.localeCompare(b.u, 'en', { numeric: true }); }); N.push(con[k]); }
    var cam = []; r.bai.forEach(function (x) { if (!x.k && !da[x.p]) cam.push(bai(x.t || x.s, x.p)); });
    var cho = []; (r.cho || []).forEach(function (x) { if (da[x.u]) return; var b = bai(x.t, x.u); b.cho = 1; b.han = x.han; cho.push(b); });   /* Cambridge đã giao mà bé chưa làm */
    return { day: N, cam: cho.concat(cam) };
  }
  function tuan(t) { return window.PKC && PKC.week ? PKC.week(t) : ''; }   /* Day 19 → Week 10 (giaovien/cls.js) */
  function mau(b) { return b == null ? '' : b >= .8 - 1e-9 ? 'xg' : b >= .5 ? 'xy' : 'xr'; }
  function caus(c) {
    return el('ol', {}, c.map(function (x) {
      var hinh = function (u) { return u && /^[\w\-\/.% ()]+\.(png|jpe?g|webp|svg|gif)$/i.test(u) ? el('img', { src: ROOT + u, alt: '', loading: 'lazy' }) : null; }, o = [];
      if (x[4]) o.push(hinh(x[4]), ' '); o.push(x[0] || '', el('br'), 'Bé trả lời: ', el('i', {}, [x[1] || (x[5] ? '' : 'Bỏ trống'), hinh(x[5])])); if (!x[2] && x[3]) o.push(el('br'), 'Đáp án: ', el('u', {}, x[3])); if (!x[2] && x[6]) o.push(el('br'), 'Giải thích: ' + x[6]);
      return el('li', { class: x[2] ? null : 's' }, [el('b', { 'aria-label': x[2] ? 'Đúng' : 'Sai' }, x[2] ? '✓' : '✗'), el('div', {}, o)]);
    }));
  }
  function xemBai(r, b, h) {   /* từng lần nộp, từng câu */
    var L = b.L.slice().sort(function (x, y) { return y.at - x.at; }), ds = el('div', { 'aria-live': 'polite' }, 'Đang mở bài của bé…'), id = [];
    h.append(ds); L.forEach(function (x) { if (x.id && id.indexOf(x.id) < 0) id.push(x.id); });
    Promise.all(id.slice(0, 6).map(function (i) { return goi({ type: 'hs_xem', lop: r.lop, n: r.ten, k: r.nick, id: i }).then(function (j) { var y = L.filter(function (x) { return x.id === i; })[0]; return (j.ok ? j.lan : []).map(function (z) { return { at: z.at, c: z.c, s: y.s.replace(/ · (Lần|Sửa) .*$/, '') }; }); }); })).then(function (A) {
      var T = [].concat.apply([], A).sort(function (x, y) { return x.at < y.at ? 1 : -1; }).slice(0, 10), nut = el('div', { class: 'xb-l' }), than = el('div'), de = el('a', { class: 'n', href: SITE + b.u, target: '_blank', rel: 'noopener' }, 'Mở đề');
      var lich = L.map(function (x) { return gio(x.at) + (+x.n > 0 && x.l !== '' ? ': ' + (x.f !== '' && +x.f !== +x.l ? x.f + '/' + x.n + ' → ' : '') + x.l + '/' + x.n : ': đã nộp'); });
      ds.replaceChildren(el('p', {}, 'Nộp ' + lich.slice(0, 6).join(' · ')), nut, than);
      if (!T.length) { than.append(el('p', {}, 'Bài này nộp trước khi web lưu từng câu nên chỉ có điểm.')); nut.append(de); return; }
      var nhieu = T.some(function (x) { return x.s !== T[0].s; }), ve = function (i) { [].forEach.call(nut.querySelectorAll('button'), function (n, j) { n.setAttribute('aria-pressed', String(i === j)); }); var s = T[i].c.filter(function (x) { return x[2]; }).length; than.replaceChildren(el('p', {}, el('b', {}, 'Đúng ' + s + '/' + T[i].c.length + ' câu')), caus(T[i].c)); };
      T.forEach(function (x, i) { nut.append(el('button', { type: 'button', on: function () { ve(i); } }, (nhieu ? x.s.slice(0, 40) + ' · ' : '') + +x.at.slice(8, 10) + '/' + +x.at.slice(5, 7) + ' ' + x.at.slice(11, 16))); }); nut.append(de); ve(0);
    });
  }
  function giaoLai(r, b, ngayTen) { return goi({ type: 'ws_giao', lop: r.lop, u: SITE + b.u, t: [ngayTen, b.t].filter(Boolean).join(' · '), be: { n: r.ten, k: r.nick } }); }
  function tin(r, L) { return '📚 ' + (r.nick || r.ten.split(' ').pop()) + ' ơi, con làm lại ' + (L.length > 1 ? L.length + ' bài' : 'bài') + ' này để được điểm cao hơn nhé!\n\n' + L.map(function (x) { return (x.g ? x.g + ' · ' : '') + x.b.t + ' (lần trước ' + ten(x.b.b) + '/10):\n' + link(r, x.b.u, x.g ? '' : x.b.t); }).join('\n\n'); }

  /* các bài đang tick → tin nhắn kèm link. Tick đủ cả Day thì gộp thành một link của Day đó */
  function gomLink(r, N, C) {
    var L = [], xong = {}; N.day.forEach(function (n) { if (n.khac || n.bai.length < 2 || !n.bai.every(function (b) { return C[b.u]; })) return; n.bai.forEach(function (b) { xong[b.u] = 1; }); L.push([n.ten + (n.cd ? ' · ' + n.cd : '') + ' (cả Day)', link(r, n.p, '', 1)]); });
    N.day.forEach(function (n) { n.bai.forEach(function (b) { if (C[b.u] && !xong[b.u]) L.push([n.ten + ' · ' + b.t + diemCu(b), link(r, b.u, '')]); }); });
    N.cam.forEach(function (b) { if (C[b.u]) L.push([b.t + diemCu(b), link(r, b.u, b.t, b.cho)]); }); return L;
  }
  function diemCu(b) { return b.b == null ? '' : ' (lần trước ' + ten(b.b) + '/10)'; }

  /* Baby Boo của bé: mỗi 2500gr là một Boo, Boo đủ gr đứng trước, Boo mới nhất đứng cuối (hình của vuon-boo) */
  var MOC = [[100, 'thành Baby Boo'], [300, 'thành Little Boo'], [600, 'thành Chubby Boo'], [1000, 'thành Round Boo'], [1500, 'đội nón lá'], [1800, 'đeo kính'], [2200, 'cầm cờ'], [2500, 'có thêm một Boo mới']], CAO = [58, 66, 76, 90, 108, 128, 132, 132];
  function khungBoo(g) {
    var L = [], n = Math.floor(g / 2500), m, i; for (i = 0; i < n && i < 11; i++) L.push(2500); L.push(g % 2500); m = MOC.filter(function (x) { return x[0] > g % 2500; })[0];
    return el('section', { class: 'xb-boo', 'aria-label': 'Baby Boo của bé' }, [el('div', {}, L.map(function (x) { var k = [0, 100, 300, 600, 1000, 1500, 1800, 2200].filter(function (y) { return x >= y; }).length - 1; return el('figure', {}, [el('img', { src: ROOT + 'vuon-boo/hinh/h' + k + '.svg', alt: '', style: 'width:' + Math.round(CAO[k] * .85) + 'px' }), n ? el('figcaption', {}, x + 'gr') : null]); })),
      el('div', {}, [el('b', {}, 'Baby Boo: ' + g + 'gr' + (n ? ', ' + (n + 1) + ' Boo' : '')), el('p', {}, g ? 'Còn ' + (m[0] - g % 2500) + 'gr nữa ' + (n && m[0] < 2500 ? 'Boo mới ' : '') + m[1] + '.' : 'Bé chưa nuôi Boo. Làm một bài là Boo có gr.')])]);
  }
  /* 🎓 giao đề Cambridge cho đúng bé này: dùng hộp giao bài của assign/teach.js, chọn sẵn lớp và bé */
  function giaoCam(r, nut) {
    var s = ai(), mo = function () { nut.disabled = false; PKTeach.assign({ lop: r.lop, be: { ten: r.ten, k: r.nick } }); };
    if (!doc(sessionStorage, 'pk-office') && !doc(sessionStorage, 'pk-portal')) sessionStorage.setItem(s[2] ? 'pk-office' : 'pk-portal', JSON.stringify(s[2] ? { u: s[0], p: s[1] } : [s[0], s[1]]));
    if (window.PKTeach) return mo(); nut.disabled = true; var c = el('script', { src: ROOT + 'assign/teach.js?v=29' }); c.onload = mo; c.onerror = function () { nut.disabled = false; }; document.head.append(c);
  }

  function mo(o) {
    var d = khung(), loc = 'all'; d.append(dau(d, 'thinking', o.k || o.n, o.lop), el('div', { class: 'xb-t', 'aria-live': 'polite' }, 'Đang tải bài của bé…'));
    Promise.all([goi({ type: 'hs_xem', lop: String(o.lop).split('·')[0].trim(), n: o.n || '', k: o.k || '' }), nap()]).then(function (x) {
      var r = x[0]; if (!d.isConnected) return; if (!r.ok) { d.lastChild.replaceChildren(el('p', { class: 'er' }, r.error || 'Không mở được trang của bé.')); return; }
      var N = nhom(r), tong = 0, xong = 0, thap = [], DG = {}; r.lai.forEach(function (y) { if (!DG[y.u] || DG[y.u].at < y.at) DG[y.u] = y; });
      N.day.forEach(function (n) { n.bai.forEach(function (b) { if (!n.khac) { tong++; if (b.L.length) xong++; } if (b.b != null && b.b < LAI / 100 - 1e-9) thap.push({ g: n.ten, b: b }); }); }); N.cam.forEach(function (b) { if (b.b != null && b.b < LAI / 100 - 1e-9) thap.push({ g: '', b: b }); });
      var than = el('div', { class: 'xb-t' }), nut = el('div', { class: 'xb-l', role: 'group', 'aria-label': 'Lọc bài' }), ds = el('div'), da = function (b) { var y = DG[b.u]; return b.cho || y && !y.nop; }, CH = {}, moiBai = [].concat.apply(N.cam, N.day.map(function (n) { return n.bai; }));
      N.day.forEach(function (n) { n.bai.forEach(function (b) { b.g = n.ten; }); });
      d.replaceChildren(dau(d, thap.length ? 'read' : 'stars', r.nick || r.ten, [r.nick && r.nick !== r.ten ? r.ten : '', r.lop, String(r.gv || '').replace(/^Ms\. /, 'Ms '), r.buoi ? 'Day ' + r.buoi + (tuan('Day ' + r.buoi) ? ' (' + tuan('Day ' + r.buoi) + ')' : '') : ''].filter(Boolean).join(' · ')), than);
      than.append(khungBoo(Math.max(+r.gr || 0, +o.g || 0)));
      if (r.co) { var cam = el('button', { type: 'button', on: function () { giaoCam(r, cam); } }, 'Giao bài Cambridge cho bé'); than.append(el('div', { class: 'xb-l' }, [cam])); }
      if (!r.co) than.append(el('p', { class: 'er' }, 'Bé chưa có trong danh sách lớp, nên chỉ lấy được link, chưa giao lại trên trang của bé được.'));
      if (thap.length) (function () {
        var chua = function () { return thap.filter(function (x) { return !da(x.b); }); }, bao = el('p', { role: 'status' }), g = el('button', { type: 'button', class: 'c' }), c = el('button', { type: 'button', on: function () { chep(tin(r, thap), c); } }, 'Copy tin nhắn kèm link');
        var ve = function () { var n = chua().length; g.textContent = n ? 'Giao lại ' + n + ' bài' : 'Đã giao lại hết'; g.disabled = !n || !r.co; };
        g.onclick = function () { var L = chua(), n = 0, loi = ''; g.disabled = true; L.reduce(function (p, x, i) { return p.then(function () { g.textContent = 'Đang giao ' + (i + 1) + '/' + L.length; return giaoLai(r, x.b, x.g).then(function (j) { if (j.ok) { DG[x.b.u] = { nop: '' }; n++; } else loi = j.error; }); }); }, Promise.resolve()).then(function () { bao.className = loi ? 'er' : 'ok'; bao.textContent = loi ? 'Giao được ' + n + ' bài. ' + loi : '✓ ' + n + ' bài đã hiện trên trang của bé.'; ve(); veDs(); }); };
        than._ve = ve; ve(); than.append(el('div', { class: 'xb-g' }, [el('p', {}, [el('b', {}, thap.length + ' bài dưới 80%. '), 'Giao lại thì bài tự hiện trên trang của bé, không cần gửi link.']), el('div', { class: 'xb-l', style: 'margin:0' }, [g, c]), bao]));
      })();
      var soCh = el('b', { role: 'status' }), bCh = el('p', { role: 'status' }), cCh = el('button', { type: 'button', on: function () { var L = gomLink(r, N, CH); chep('📚 ' + (r.nick || r.ten.split(' ').pop()) + ' ơi, con làm ' + (L.length > 1 ? 'các bài' : 'bài') + ' này giúp cô nhé!\n\n' + L.map(function (x) { return x[0] + ':\n' + x[1]; }).join('\n\n'), cCh); } }, 'Copy tin nhắn kèm link');
      var lCh = el('button', { type: 'button', on: function () { chep(gomLink(r, N, CH).map(function (x) { return x[1]; }).join('\n'), lCh); } }, 'Chỉ copy link'), gCh = el('button', { type: 'button', class: 'c' }), xCh = el('button', { type: 'button', on: function () { CH = {}; veChon(); } }, 'Bỏ chọn'), thanh = el('div', { class: 'xb-s', hidden: '' }, [soCh, el('div', { class: 'xb-l', style: 'margin:0' }, [cCh, lCh, gCh, xCh]), bCh]);
      gCh.onclick = function () {
        var L = daChon().filter(function (b) { return !da(b); }), n = 0, loi = ''; gCh.disabled = true;
        L.reduce(function (p, b, i) { return p.then(function () { gCh.textContent = 'Đang giao ' + (i + 1) + '/' + L.length; return giaoLai(r, b, b.g || '').then(function (j) { if (j.ok) { DG[b.u] = { nop: '' }; n++; } else loi = j.error; }); }); }, Promise.resolve()).then(function () { if (than._ve) than._ve(); veDs(); bCh.className = loi ? 'er' : 'ok'; bCh.textContent = loi ? 'Giao được ' + n + ' bài. ' + loi : '✓ ' + n + ' bài đã hiện trên trang của bé.'; });
      };
      var bChua = moiBai.filter(function (b) { return !b.L.length; }), nhanh = [[bChua, 'Chọn ' + bChua.length + ' bài chưa làm'], [thap.map(function (x) { return x.b; }), 'Chọn ' + thap.length + ' bài dưới 80%']].filter(function (x) { return x[0].length; }).map(function (x) { var b = el('button', { type: 'button', on: function () { var bat = b.getAttribute('aria-pressed') !== 'true'; x[0].forEach(function (y) { if (bat) CH[y.u] = y; else delete CH[y.u]; }); veChon(); } }, x[1]); b._B = x[0]; return b; });
      than.append(el('p', { style: 'margin:0 0 10px' }, tong ? 'Đã làm ' + xong + '/' + tong + ' bài của khoá trên web.' : 'Có ' + r.bai.length + ' lần nộp bài trên web.'), nhanh.length ? el('div', { class: 'xb-l', role: 'group', 'aria-label': 'Chọn nhanh nhiều bài' }, nhanh) : '', nut, ds, thanh);
      function dong(b, g) {
        var h = null, y = DG[b.u], a = el('div', { class: 'xb-a' }), e = el('div', { class: 'xb-b' }, [oTick([b], 'Chọn ' + b.t), el('div', {}, [b.t, el('small', {}, [b.cho ? 'đã giao, chờ bé làm' + (b.han ? (b.han < Date.now() ? ', quá hạn ' : ', hạn ') + ngay(b.han) : '') : '', b.L.length ? 'Nộp ' + ngay(Math.max.apply(null, b.L.map(function (z) { return z.at; }))) : '', y ? (y.nop ? 'đã làm bài cô giao' : 'đã giao, chờ bé làm') : ''].filter(Boolean).join(', '))]),
          el('span', { class: 'xb-p ' + mau(b.b) }, !b.L.length ? r.moi || b.cho ? 'Chưa làm' : 'Chưa có' : b.b == null ? 'Đã nộp' : (b.f < b.b - 1e-9 ? ten(b.f) + ' → ' : '') + ten(b.b) + '/10'), a]);
        if (b.L.length) { var m = el('button', { type: 'button', 'aria-expanded': 'false', on: function () { if (h) { h.remove(); h = null; } else { h = el('div', { class: 'xb-c' }); e.append(h); xemBai(r, b, h); } m.setAttribute('aria-expanded', String(!!h)); m.textContent = h ? 'Đóng bài' : 'Xem bài'; } }, 'Xem bài'); a.append(m); e._mo = m; }
        if (b.b != null && b.b < LAI / 100 - 1e-9) {
          var l = el('button', { type: 'button', on: function () { chep(link(r, b.u, g ? '' : b.t), l); } }, 'Copy link'), k = nutGiao(b, g, e, 'c');
          a.append(l, k);
        } else {
          if (!b.L.length) { var l2 = el('button', { type: 'button', on: function () { chep(link(r, b.u, g ? '' : b.t, b.cho), l2); } }, 'Copy link'); a.append(l2); }
          if (r.co) a.append(nutGiao(b, g, e, null));
        }
        return e;
      }
      /* ☑ chọn nhiều bài: ô tick ở từng bài và từng Day, thanh dưới cùng để copy hoặc giao lại một lần */
      function oTick(B, nhan) { var o = el('input', { type: 'checkbox', class: 'xb-o', 'aria-label': nhan }); o._B = B; o.onchange = function () { B.forEach(function (b) { if (o.checked) CH[b.u] = b; else delete CH[b.u]; }); veChon(); }; return o; }
      function daChon() { return moiBai.filter(function (b) { return CH[b.u]; }); }
      function veChon() {
        [].forEach.call(ds.querySelectorAll('.xb-o'), function (o) { var n = o._B.filter(function (b) { return CH[b.u]; }).length; o.checked = n === o._B.length; o.indeterminate = n > 0 && n < o._B.length; });
        var n = daChon().length, g = daChon().filter(function (b) { return !da(b); }).length; thanh.hidden = !n; soCh.textContent = 'Đã chọn ' + n + ' bài'; gCh.textContent = g ? 'Giao ' + g + ' bài trên trang của bé' : 'Đã giao hết'; gCh.disabled = !g || !r.co; bCh.textContent = '';
        nhanh.forEach(function (b) { b.setAttribute('aria-pressed', String(b._B.every(function (x) { return CH[x.u]; }))); });
      }
      function nutGiao(b, g, e, lop) {   /* giao một bài cho riêng bé: bài tự hiện trên trang của bé */
        var chu = b.L.length ? 'Giao lại' : 'Giao bài', k = el('button', { type: 'button', class: lop, on: function () { k.disabled = true; k.textContent = 'Đang giao…'; giaoLai(r, b, g).then(function (j) { if (!j.ok) { k.disabled = false; k.textContent = chu; e.querySelector('small').textContent = j.error; return; } DG[b.u] = { nop: '' }; k.textContent = '✓ Đã giao'; e.querySelector('small').textContent = 'Đã hiện trên trang của bé, chờ bé làm'; if (than._ve) than._ve(); }); } }, da(b) ? '✓ Đã giao' : chu);
        k.disabled = da(b) || !r.co; return k;
      }
      function giaoDay(n) {   /* giao các bài bé chưa làm của một Day, từng bài một để biết bé xong bài nào */
        var chua = function () { return n.bai.filter(function (b) { return !b.L.length && !da(b); }); }; if (!r.co || n.khac || chua().length < 2) return null;
        var k = el('button', { type: 'button', on: function () { var L = chua(), loi = ''; k.disabled = true; L.reduce(function (p, b, i) { return p.then(function () { k.textContent = 'Đang giao ' + (i + 1) + '/' + L.length; return giaoLai(r, b, n.ten).then(function (j) { if (j.ok) DG[b.u] = { nop: '' }; else loi = j.error; }); }); }, Promise.resolve()).then(function () { veDs(); if (loi) { var m = [].filter.call(ds.children, function (x) { return x._n === n; })[0]; if (m) m.querySelector('h3').after(el('p', { class: 'er', role: 'alert' }, loi)); } }); } }, 'Giao ' + chua().length + ' bài chưa làm'); return k;
      }
      function veDs() {
        var loai = { all: function () { return true; }, thap: function (b) { return b.b != null && b.b < LAI / 100 - 1e-9; }, da: function (b) { return b.L.length; }, chua: function (b) { return !b.L.length; } }[loc === 'cam' ? 'all' : loc], out = [];
        [].forEach.call(nut.children, function (n) { n.setAttribute('aria-pressed', String(n._l === loc)); });
        if (loc !== 'cam') N.day.forEach(function (n) { var L = n.bai.filter(loai); if (!L.length) return; var e = el('section', { class: 'xb-n' }, [el('h3', {}, [oTick(L, 'Chọn các bài của ' + n.ten), tuan(n.ten) ? el('span', { class: 'xb-w' }, tuan(n.ten)) : null, n.ten, n.cd ? el('small', {}, n.cd) : null, giaoDay(n)])].concat(L.map(function (b) { var x = dong(b, n.ten); x._b = b; return x; }))); e._n = n; out.push(e); });
        if (N.cam.length) { var C = N.cam.filter(loai); if (C.length) out[loc === 'cam' ? 'unshift' : 'push'](el('section', { class: 'xb-n' }, [el('h3', {}, 'Cambridge, IELTS')].concat(C.map(function (b) { var x = dong(b, ''); x._b = b; return x; })))); }
        ds.replaceChildren.apply(ds, out.length ? out : [el('p', {}, 'Chưa có bài nào ở mục này.')]); veChon();
      }
      [['all', 'Tất cả'], ['da', 'Đã làm'], bChua.length ? ['chua', 'Chưa làm (' + bChua.length + ')'] : null, thap.length ? ['thap', 'Dưới 80% (' + thap.length + ')'] : null, N.cam.length ? ['cam', 'Cambridge (' + N.cam.length + ')'] : null].filter(Boolean).forEach(function (l) { var b = el('button', { type: 'button', on: function () { loc = l[0]; veDs(); } }, l[1]); b._l = l[0]; nut.append(b); });
      veDs();
      /* mở từ một ô điểm hoặc thông báo: cuộn tới Day hoặc bài đó */
      if (o.u || o.day) { var u = String(o.u || '').replace(SITE, '').replace(/\?[^#]*/, '').replace(/index\.html/, ''), dich = null; if (u) dich = [].filter.call(ds.querySelectorAll('.xb-b'), function (e) { return e._b.u === u || u.indexOf('#') >= 0 && e._b.u.indexOf(u) === 0; })[0]; if (dich && dich._mo) dich._mo.click(); if (!dich && o.day) dich = [].filter.call(ds.children, function (e) { return e._n && e._n.p === o.day + '/'; })[0]; if (dich) { (dich.closest('.xb-n') || dich).classList.add('tim'); setTimeout(function () { d.scrollTop += dich.getBoundingClientRect().top - d.getBoundingClientRect().top - 96; }, 60); } }
    });
  }
  /* chọn lớp, chọn bé */
  function chon() {
    var s = ai(), d = khung(), c = el('select', { id: 'xb-lop' }), k = el('div', { class: 'xb-k', 'aria-live': 'polite' }); d.append(dau(d, 'read', 'Xem trang của bé', 'Chọn lớp rồi chọn tên bé'), el('div', { class: 'xb-t' }, [el('label', { for: 'xb-lop' }, 'Lớp'), c, k])); c.append(el('option', { value: '' }, 'Đang tải danh sách lớp…'));
    fetch(EP + '?list=1').then(function (r) { return r.json(); }).then(function (j) {
      var L = j.classes.filter(function (x) { return s && (s[2] || x.gv === s[0]); }); c.replaceChildren(el('option', { value: '' }, L.length ? 'Chọn lớp' : 'Chưa có lớp nào')); L.forEach(function (x) { c.append(el('option', { value: x.lop }, x.lop + (x.days ? ' · ' + x.days : '') + (s[2] ? ' · ' + x.gv : ''))); });
    }).catch(function () { c.replaceChildren(el('option', { value: '' }, 'Chưa tải được, đóng rồi mở lại giúp nhé')); });
    c.onchange = function () { var v = c.value; k.textContent = v ? 'Đang tải tên bé…' : ''; if (v) goi({ type: 'hs_xem', lop: v }).then(function (j) { if (c.value !== v) return; if (!j.ok) { k.replaceChildren(el('p', { class: 'er' }, j.error)); return; } k.replaceChildren.apply(k, j.ds.length ? j.ds.map(function (b) { return el('button', { type: 'button', on: function () { mo({ lop: j.lop, n: b[0], k: b[1] }); } }, [b[1] || b[0], b[1] ? el('small', {}, b[0]) : null]); }) : [el('p', {}, 'Lớp này chưa có danh sách bé.')]); }); };
  }
  /* giao lại từ hộp "Link làm lại" ở ô lớp (giaovien/cls.js): L = [{ u, t }] → câu báo */
  function giao(o, L) { var n = 0, loi = ''; return L.reduce(function (p, x) { return p.then(function () { return goi({ type: 'ws_giao', lop: o.lop, u: x.u.replace(/\?[^#]*/, ''), t: x.t, be: { n: o.n, k: o.k || '' } }).then(function (j) { if (j.ok) n++; else loi = j.error; }); }); }, Promise.resolve()).then(function () { return loi ? 'Giao được ' + n + ' bài. ' + loi : '✓ ' + n + ' bài đã hiện trên trang của bé.'; }); }
  window.PKBe = { mo: mo, chon: chon, giao: giao, link: link };
})();
