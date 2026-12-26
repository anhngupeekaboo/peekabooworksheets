/* Nút kính lúp 🔍: tìm mọi thứ có trên web Peekaboo (Ctrl K / ⌘ K cũng mở).
   Nạp ở trang chủ Cambridge, Góc tự học, cambridge/<cấp>/, ielts/, giaovien/, office/, tong/; trang lesson plan nạp qua assign/gate.js.
   - Trang học sinh: bài Cambridge, Góc tự học, Speaking Test, chữ trên trang. Không hiện bài tập theo Day (Day khoá theo lớp) và không hiện khi đang làm bài được giao.
   - IELTS: chỉ bài IELTS.
   - Mỗi web chỉ tìm trong web đó. Riêng Dashboard tìm được mọi web (cả Cambridge, Góc tự học, Speaking Test), trừ IELTS.
   - Giáo viên, Văn phòng, Dashboard: nút chỉ hiện sau khi đăng nhập, trang gọi PKSearch.staff({ role: 'gv' | 'vp' | 'tong', classes }). Học sinh, lớp lấy từ dữ liệu trang
     đã tải bằng tài khoản đang đăng nhập, không ghi ra file nào. Giáo viên chỉ thấy lớp, học sinh, lesson plan, Day của cấp độ mình đang dạy.
   Dữ liệu tạo sẵn: search/cambridge.json, search/words.json (tools/search_index.py). Trang mở trong khung thì dùng kính lúp của trang ngoài. */
(function () {
  if (window !== window.top) return;
  var SITE = new URL('../', document.currentScript.src).href, V = '?v=1', P = location.pathname, S = null;   /* S: phiên giáo viên / văn phòng / tổng */
  var GTH = /\/goc-tu-hoc\//.test(P), IE = /\/ielts\//.test(P), LP = /\/(peekaboolessonplan|lesson-plan)\//.test(P), NV = /\/(peekaboo(teacher|office|dashboard)|giaovien|office|tong)\//.test(P);
  var CAP = { starters: 'Starters', movers: 'Movers', flyers: 'Flyers', ket: 'KET', pet: 'PET' };
  function get(k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } }
  if (!NV && !LP && get('pka-assign')) return;   /* bé đang làm bài được giao */

  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { if (c != null) e.append(c); }); return e; }
  function fold(s) { return String(s || '').toLowerCase().replace(/đ/g, 'd').replace(/’/g, "'").normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim(); }
  function sach(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function tai(u, k) { return fetch(SITE + u).then(function (r) { if (!r.ok) throw r; return r[k || 'json'](); }); }
  var kho = {}; function mot(k, f) { return kho[k] || (kho[k] = Promise.resolve().then(f).catch(function () { delete kho[k]; return null; })); }

  var CSS = '.pk-sb{flex:none;width:44px;height:44px;padding:0;border-radius:50%;border:2px solid #FFD204;background:#33479C;color:#fff;cursor:pointer;display:inline-grid;place-items:center;-webkit-tap-highlight-color:transparent}.pk-sb svg{width:22px;height:22px;display:block}.pk-sb:hover{background:#22367f}.pk-sb:focus-visible{outline:3px solid #F5931E;outline-offset:2px}' +
    '.top .pk-sb{background:#FFD204;color:#1F2B6B}#tabs .pk-sb{position:sticky;right:0;margin-left:auto}.zbar .pk-sb{margin-left:8px}.bar1.pd-top .pk-sb{width:40px;height:40px;order:1}.bar1.pd-top .pd-bye{order:2}' +
    '@media(max-width:820px){.bar1{position:sticky}.bar1 .wr>.pk-sb{position:absolute;right:62px;top:8px;width:40px;height:40px}.bar1.pd-top .wr>.pd-bye{margin-right:98px}}@media(max-width:400px){.bar1.pd-top .wr{column-gap:6px}.bar1.pd-top .wr>.logo img{height:28px}}@media(max-width:560px){.zbar .pk-sb{width:38px;height:38px;margin-left:4px}.zbar #zv{display:none}}' +
    '.pk-sd{border:0;padding:0;margin:min(8vh,64px) auto auto;width:min(720px,calc(100vw - 20px));max-width:none;max-height:min(84vh,820px);border-radius:24px;overflow:hidden;background:#fff;color:#22264A;box-shadow:0 18px 60px #0005;font:600 16px/1.4 Nunito,"Be Vietnam Pro",system-ui,sans-serif}.pk-sd[open]{display:flex;flex-direction:column}.pk-sd::backdrop{background:#1b214799}.pk-sd *{box-sizing:border-box;min-width:0}' +
    '.pk-sh{flex:none;display:flex;align-items:center;gap:10px;padding:12px 14px;background:#FFD204}.pk-sh>svg{flex:none;width:24px;height:24px;color:#33479C}.pk-sh input{flex:1;font:700 18px Nunito,"Be Vietnam Pro",system-ui,sans-serif;color:#22264A;background:#fff;border:2px solid #fff;border-radius:14px;padding:11px 14px;margin:0;width:100%;-webkit-appearance:none;appearance:none}.pk-sh input:focus{outline:0;border-color:#33479C}' +
    '.pk-sh button{flex:none;font:800 15px Nunito,system-ui,sans-serif;border:0;border-radius:12px;background:#33479C;color:#fff;min-height:44px;padding:0 14px;cursor:pointer}' +
    '.pk-sr{overflow:auto;overscroll-behavior:contain;padding:8px 12px 16px;min-height:120px}.pk-sr h3{font:800 15px/1.3 Nunito,system-ui,sans-serif;color:#C2410C;margin:14px 6px 6px;letter-spacing:0;text-transform:none}.pk-sr h3 small{font-weight:700;color:#5B5F80;font-size:13px}' +
    '.pk-si{display:flex;align-items:center;gap:8px;border-radius:14px}.pk-si:hover,.pk-si:focus-within{background:#FFF6D0}.pk-sm{all:unset;box-sizing:border-box;flex:1;min-width:0;cursor:pointer;padding:9px 10px;border-radius:14px;color:#22264A}.pk-sm:focus-visible{outline:3px solid #33479C;outline-offset:-3px}' +
    '.pk-sm b,.pk-sm small{display:block;overflow-wrap:anywhere}.pk-sm b{font-weight:800}.pk-sm small{color:#5B5F80;font-weight:600;font-size:14px}.pk-sd mark{background:#FFE36B;color:inherit;border-radius:4px;padding:0 1px}' +
    '.pk-s2{flex:none;text-decoration:none;font-weight:800;font-size:13.5px;color:#33479C;background:#fff;border:2px solid #33479C;border-radius:99px;padding:5px 12px;margin-right:8px;white-space:nowrap}.pk-s2:focus-visible{outline:3px solid #F5931E}' +
    '.pk-sx{font:800 14px Nunito,system-ui,sans-serif;color:#33479C;background:none;border:0;text-decoration:underline;cursor:pointer;padding:8px 10px;min-height:40px}.pk-sn{margin:18px 8px;color:#5B5F80}.pk-sg{display:flex;flex-wrap:wrap;gap:8px;margin:0 8px}.pk-sg button{font:800 14.5px Nunito,system-ui,sans-serif;color:#33479C;background:#FFF6D0;border:2px solid #F2E3A6;border-radius:99px;padding:7px 14px;cursor:pointer}' +
    '.pk-sl{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.pk-hl{outline:4px solid #F5931E!important;outline-offset:4px;border-radius:8px}@media(max-width:560px){.pk-sd{margin:8px auto auto;max-height:calc(100dvh - 16px)}.pk-si{flex-wrap:wrap}.pk-s2{margin:0 0 8px 10px}}@media print{.pk-sb,.pk-sd{display:none!important}}';
  var KINH = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>';
  function css() { if (!document.getElementById('pk-s-css')) { var s = el('style', { id: 'pk-s-css', 'data-pka': '' }); s.textContent = CSS; document.head.append(s); } }
  function nut() { css(); var b = el('button', { type: 'button', class: 'pk-sb', title: 'Tìm kiếm (Ctrl K)', 'aria-label': 'Tìm kiếm' }); b.innerHTML = KINH; b.onclick = mo; return b; }

  /* ---------- nguồn tìm ---------- 1 kết quả: { t: tên, s: dòng phụ, k: chữ để tìm thêm, u: link | f: việc làm khi bấm, m: [nhãn, link] nút phụ, at: thẻ trên trang } */
  function camLevel(j, lv, only) {
    var A = [], goc = SITE + 'cambridge/' + lv + '/', C = CAP[lv];
    A.push({ t: C + ': luyện từng Part', s: 'Cambridge', u: goc }, { t: C + ': luyện full đề', s: 'Cambridge', k: 'thi thu', u: goc + '#/full' });
    (j[lv] || []).forEach(function (r) {
      A.push({ t: C + ' · ' + r[1], s: r[2] || 'Cambridge', k: (/^R&W/.test(r[1]) ? 'reading writing ' : '') + 'cambridge', u: goc + '#/t/' + r[0] });
      r[3].forEach(function (p) { A.push({ t: p[2] || r[1], s: C + ' · ' + r[1] + ' · ' + (p[1] || 'Bài ' + p[0].replace(/\D/g, '')), k: /^R&W/.test(r[1]) ? 'reading writing' : '', u: goc + '#/t/' + r[0] + '/p/' + p[0] }); });
    });
    return A;
  }
  function cam() {
    return mot('cam', function () {
      return tai('search/cambridge.json' + V).then(function (j) {
        var here = (P.match(/\/cambridge\/([a-z]+)\//) || [])[1], L = Object.keys(CAP).sort(function (a, b) { return (b === here) - (a === here); });   /* đang ở cấp nào thì cấp đó lên trước */
        return [].concat.apply([], L.map(function (lv) { return camLevel(j, lv); }));
      });
    });
  }
  function speaking() { return Object.keys(CAP).map(function (lv) { return { t: 'Speaking Test đầu vào · ' + CAP[lv], s: 'Trang chủ', u: SITE + 'speaking-test/' + lv + '/' }; }); }
  /* Góc tự học: đọc thẳng trang nên tài khoản, mật khẩu app luôn đúng bản mới nhất */
  function tuHoc() {
    return mot('tu', function () {
      return (GTH ? Promise.resolve(document) : tai('goc-tu-hoc/', 'text').then(function (h) { return new DOMParser().parseFromString(h, 'text/html'); })).then(function (d) {
        var A = [];
        [].forEach.call(d.querySelectorAll('.view'), function (v) {
          var id = v.id.replace(/^v-/, ''), h = v.querySelector('h1,h2'), app = h ? sach((h.firstChild || h).textContent) : id, u = SITE + 'goc-tu-hoc/#' + id, co = {};
          A.push({ t: app, s: 'Góc tự học', k: h ? h.textContent : '', u: u });
          [].forEach.call(v.querySelectorAll('.row,li,p,.lv,.part,.tip'), function (x) {
            if (x.querySelector('li,p,.row')) return;
            var c = x.cloneNode(true); [].forEach.call(c.querySelectorAll('button'), function (b) { b.remove(); }); [].forEach.call(c.querySelectorAll('small,.k,.v,h3,h4,span,br'), function (y) { y.before(' '); y.after(' '); });
            var t = sach(c.textContent); if (t.length < 4 || co[t]) return; co[t] = 1;
            A.push({ t: t, s: 'Góc tự học · ' + app, k: app, u: u, sau: t });
          });
        });
        return A;
      });
    });
  }
  /* IELTS: danh sách bài nằm sẵn trong ielts/index.html */
  function ielts() {
    return mot('ie', function () {
      return tai('ielts/', 'text').then(function (h) {
        var goc = SITE + 'ielts/', ten = { L: 'IELTS Listening', R: 'IELTS Reading', C: 'IELTS Reading Test' }, m = /const D=(\[\[.*?\]\]),\s*[A-Z]+=/.exec(h), A = [], d = new DOMParser().parseFromString(h, 'text/html');
        [].forEach.call(d.querySelectorAll('.sec .card'), function (a) { var b = a.querySelector('b'); A.push({ t: b.textContent, s: a.closest('.sec').querySelector('h2').textContent + ' · ' + sach(a.querySelector('.d').textContent), u: new URL(a.getAttribute('href'), goc).href }); });
        JSON.parse(m[1]).forEach(function (x) { A.push({ t: x[2], s: (ten[x[0]] || 'IELTS') + (x[3] ? ' · ' + x[3] : ''), k: 'ielts dang ' + [].concat(x[4]).join(' dang '), u: new URL(x[1], goc).href }); });
        return A;
      });
    });
  }
  /* ---- giáo viên, văn phòng, Dashboard ---- */
  function slug(c) { return String(c.level || c.lop).toUpperCase().replace(/^\s*BỔ TRỢ\s+/, '').replace(/(\b[A-D])\d+\b.*$/, '$1').trim().toLowerCase().replace(/\s+/g, '-') + (window.PKC ? PKC.road(c) : ''); }
  function capDo() { var o = {}; S.classes.forEach(function (c) { o[slug(c)] = 1; }); return o; }
  function tenCap(k) { var y = /-2026$/.test(k); return k.replace(/-2026$/, '').replace(/-/g, ' ').toUpperCase() + (y ? ' (2026)' : ''); }
  function ngay() {
    return mot('ngay', function () {
      return Promise.all([tai('office/days.json'), tai('search/words.json' + V).catch(function () { return null; })]).then(function (x) {
        var A = [], vi = {}, duoc = S && S.role === 'gv' ? capDo() : null;
        Object.keys(x[0]).forEach(function (k) {
          if (duoc && !duoc[k]) return;
          x[0][k].forEach(function (d, i) {
            var u = SITE + (d.p || 'kids/' + k + '/day' + d.d + '/'), r = { t: tenCap(k) + ' · ' + d.t, s: '', k: '', u: u, ex: d.ex || [], m: ['Lesson plan', SITE + 'lesson-plan/' + k + '.html#day=' + parseInt(d.d, 10)] };
            vi[k + '|' + i] = r; A.push(r);
          });
        });
        if (x[1]) A.tu = { w: x[1].w, d: x[1].d.map(function (y) { return vi[y[0] + '|' + y[1]]; }), ten: x[1].d };
        return A;
      });
    });
  }
  function giaoAn() {
    return mot('lp', function () {
      return tai('office/days.json').then(function (j) {
        var duoc = S.role === 'gv' ? capDo() : null;
        return Object.keys(j).filter(function (k) { return !duoc || duoc[k]; }).map(function (k) { return { t: 'Lesson plan ' + tenCap(k), s: j[k].length + ' Day có bài tập online', u: SITE + 'lesson-plan/' + k + '.html' }; });
      });
    });
  }
  function lop() {
    var A = S.classes.map(function (c) {
      return { t: c.lop, s: [String(c.gv || '').replace(/^Ms\.\s*/, 'Ms '), c.days, c.hs ? c.hs + ' học sinh' : '', c.buoi ? 'buổi ' + c.buoi : ''].filter(Boolean).join(' · '), k: 'lop ' + (c.level || ''), f: function () { PKC.bang(c); } };
    });
    if (S.role !== 'tong') return A;
    var co = {}; A.forEach(function (r) { co[fold(r.t)] = 1; });   /* Dashboard: thêm các lớp đã kết khoá, bấm thì mở Danh sách lớp */
    return PKCenter.nguoi().then(function (x) {
      return A.concat(x ? x.lop.filter(function (l) { return !co[fold(l.lich || '')] && !co[fold(l.id)]; }).map(function (l) { return { t: l.lich || l.id, s: [l.gv, /done/i.test(l.tt) ? 'Đã kết khoá' : ''].filter(Boolean).join(' · '), k: 'lop ' + l.id, f: function () { bamMuc('Lớp'); } }; }) : []);
    }, function () { return A; });
  }
  /* Dashboard: giáo viên và nhân viên văn phòng */
  function nguoi() {
    return PKCenter.nguoi().then(function (x) {
      if (!x) return [];
      return x.gv.map(function (t) {
        var L = S.classes.filter(function (c) { return fold(c.gv).replace(/^ms\.? */, '') === fold(t).replace(/^ms\.? */, ''); }).map(function (c) { return c.lop; });
        return { t: t, s: 'Giáo viên' + (L.length ? ' · ' + L.join(', ') : ''), f: function () { bamMuc('xem'); } };
      }).concat(x.vp.map(function (t) { var d = window.PKVP ? PKVP.full(t) : t; return { t: d, s: 'Văn phòng', k: t, f: function () { bamMuc('vp'); } }; }));
    });
  }
  function bamMuc(k) {
    if (document.querySelector('.pks') && window.PKShell) { PKShell.home(); if (document.querySelector('.pks')) return; }
    var b = document.querySelector('.pd-nav button[data-k="' + k + '"]'); if (b) b.click();
  }
  function hocSinh() {
    if (window.PKCenter && PKCenter.tim) return PKCenter.tim().then(function (L) { return L || []; }, function () { return null; });
    var A = [], R = (window.PKC && PKC.res) || {};
    S.classes.forEach(function (c) { ((R[c.lop] || {}).s || []).forEach(function (h) { A.push({ t: h[0], s: [h[1], c.lop].filter(Boolean).join(' · '), f: function () { PKC.bang(c); } }); }); });
    return A;
  }
  function chu(b) { var c = b.cloneNode(true); [].forEach.call(c.querySelectorAll('.pk-bub,.pd-ar'), function (x) { x.remove(); }); return sach(c.textContent); }
  function muc() {
    var A = [], co = {};
    [].forEach.call(document.querySelectorAll('.pd-nav button[data-k],[data-pktabs] button[data-k],header nav a[href],.wr.body>div>.flt[aria-label="Mục"]>button'), function (b) {
      var t = b.dataset.k === 'hd' ? 'Hướng dẫn' : chu(b); if (!t || co[t]) return; co[t] = 1;
      var g = b.closest('.pd-gr');
      A.push({ t: t, s: g ? 'Menu ' + chu(g.firstChild) : 'Menu', k: 'muc trang', f: function () {
        if (document.querySelector('.pks') && window.PKShell) { PKShell.home(); if (document.querySelector('.pks')) return; }   /* đang mở trang con: về trang chủ tài khoản trước (phiếu viết dở thì trang hỏi) */
        var ve = b.closest('.flt') && !b.getClientRects().length && document.querySelector('header nav a[href="./"]'); if (ve) ve.click();
        b.click();
      } });
    });
    return A;
  }
  /* ---- chữ đang hiện trên trang (kể cả khung con đang mở) ---- */
  var O = 'p,li,td,th,h1,h2,h3,h4,h5,h6,button,a,label,summary,dt,dd,figcaption,small,b,span,div,input,textarea';
  function docs() {
    var out = [], box = document.querySelector('.pks iframe');
    function them(d) {
      if (!d || !d.body) return; out.push(d);
      [].forEach.call(d.querySelectorAll('iframe'), function (f) { try { if (f.getClientRects().length) them(f.contentDocument); } catch (e) {} });
    }
    if (box) { try { them(box.contentDocument); } catch (e) {} } else them(document);
    return out;
  }
  function chuCua(x) { return /^(INPUT|TEXTAREA)$/.test(x.tagName) ? (/^(password|hidden|checkbox|radio|date|submit|button)$/.test(x.type) ? '' : x.value) : x.textContent; }
  function trang(q) {
    var A = [], nhan = [];
    docs().some(function (d) {
      return [].some.call(d.body.querySelectorAll(O), function (x) {
        if (/^(DIV|SPAN|B|SMALL)$/.test(x.tagName) && x.firstElementChild) return false;
        var t = chuCua(x); if (!t || t.length > 600 || t.length < 2 || !khop(fold(t), q)) return false;
        if (x.closest('.pk-sd,script,style,.pd-nav,.pks-b,.pk-side,header nav,[data-pktabs],.flt[aria-label="Mục"]') || nhan.some(function (y) { return y.contains(x) || x.contains(y); })) return false;
        var gap = x.closest('details:not([open])'); if (gap && x.closest('summary')) gap = null;
        if (!gap && !hien(x)) return false;
        nhan.push(x); var h = x.closest('section,article,dialog,.cc,.card'), hh = h && h.querySelector('h1,h2,h3'); hh = hh && hh !== x && !hh.contains(x) ? sach(hh.textContent).slice(0, 80) : '';
        A.push({ t: catGon(sach(x.innerText || t), q), s: hh, at: x, f: function () { toi(x); } });
        return A.length >= 40;
      });
    });
    return A;
  }
  function hien(x) { return x.checkVisibility ? x.checkVisibility({ visibilityProperty: true }) : !!x.getClientRects().length; }
  function catGon(t, q) {
    if (t.length <= 150) return t;
    var i = Math.max(0, fold(t).indexOf(q[0]) - 50); return (i ? '…' : '') + t.slice(i, i + 140) + '…';
  }
  function toi(x) {
    for (var d = x.closest('details:not([open])'); d; d = d.parentElement && d.parentElement.closest('details:not([open])')) d.open = true;
    x.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    var o = [x.style.outline, x.style.outlineOffset]; x.style.outline = '4px solid #F5931E'; x.style.outlineOffset = '3px';
    setTimeout(function () { x.style.outline = o[0]; x.style.outlineOffset = o[1]; }, 3000);
  }

  /* ---------- so khớp ---------- mọi từ gõ vào đều phải có và khớp từ đầu chữ ("ket" không ra "market"); số khớp trọn ("part 1" không ra "part 10");
     "day 14" ra cả "Day 13 – 14"; dãy số dài (SĐT) khớp ở giữa cũng được */
  function tach(ca) {
    var q = []; ca.split(' ').filter(Boolean).forEach(function (w) { var c = q[q.length - 1]; if (/^\d{1,3}$/.test(w) && /^(part|bai|day|test|track|dang|level|unit|exercise|passage|thu)$/.test(c)) q[q.length - 1] = c + ' ' + w; else q.push(w); });
    return q;
  }
  var RX = {};
  function rx(w) { return RX[w] || (RX[w] = new RegExp((/^\d{4,}$/.test(w) ? '' : '(^|[^a-z0-9])') + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + (/^\d{1,3}$|\s\d+$/.test(w) ? '(?!\\d)' : /^[a-z]$/.test(w) ? '(?![a-z0-9])' : ''))); }
  function co(t, w) {
    var d = /^day (\d+)$/.exec(w), m, re = /day (\d+)\s*[–-]\s*(\d+)/g;
    if (d) while ((m = re.exec(t))) if (+m[1] <= +d[1] && +d[1] <= +m[2]) return true;
    return rx(w).test(t);
  }
  function khop(t, q) { return q.every(function (w) { return co(t, w); }); }
  function diem(r, q, ca) {
    var t = r._t || (r._t = fold(r.t)), all = r._a || (r._a = t + ' | ' + fold(r.s) + ' | ' + fold(r.k));
    if (!khop(all, q)) return 0;
    var d = 1; if (khop(t, q)) d += 4; if (rx(ca).test(t)) d += 4; if (t === ca) d += 8; else if (t.indexOf(ca) === 0) d += 3;
    q.forEach(function (w) { if ((' ' + t).indexOf(' ' + w) >= 0) d += 1; }); return d;
  }
  function loc(L, q, ca) { return (L || []).map(function (r, i) { return [diem(r, q, ca), i, r]; }).filter(function (x) { return x[0]; }).sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; }).map(function (x) { return x[2]; }); }
  /* Day: khớp tên Day → khớp tên bài tập → có từ đó trong bài */
  function locNgay(L, q, ca) {
    if (!L) return [];
    var ten = [], bai = [], tu = [], da = new Set();
    L.forEach(function (r) {
      var t = r._t || (r._t = fold(r.t));
      if (khop(t, q)) { da.add(r); ten.push(Object.assign({}, r, { s: r.ex.length + ' bài tập' })); return; }
      var e = r.ex.filter(function (x) { return khop(t + ' ' + fold(x), q); }); if (e.length) { da.add(r); bai.push(Object.assign({}, r, { s: e[0] + (e.length > 1 ? ' (và ' + (e.length - 1) + ' bài khác)' : '') })); }
    });
    if (L.tu && ca.length > 2) {
      var W = L.tu.w, dem = new Map(), dau = new RegExp('(^|[^a-z0-9])' + ca.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      Object.keys(W).forEach(function (w) {
        if (!dau.test(w)) return; var n = 0; W[w].forEach(function (b) { n += b; var r = L.tu.d[n]; if (r && !da.has(r)) { var o = dem.get(r) || []; if (o.length < 3) o.push(w); dem.set(r, o); } });
      });
      dem.forEach(function (o, r) { tu.push(Object.assign({}, r, { s: 'Trong bài có: ' + o.join(', ') })); });
    }
    return ten.concat(bai, tu);
  }
  function nhom() {   /* [tên nhóm, nguồn(q, ca) → danh sách hoặc Promise, số dòng hiện trước] */
    var L = function (f) { return function (q, ca) { return Promise.resolve(f()).then(function (x) { return x && loc(x, q, ca); }); }; }, day = function (q, ca) { return ngay().then(function (x) { return x && locNgay(x, q, ca); }); };
    var chuT = ['👀 Chữ trên trang đang mở', function (q) { return trang(q); }, 6];
    if (S) {   /* giáo viên, văn phòng: chỉ những gì thuộc trang của mình; Dashboard: tìm mọi web, trừ IELTS */
      var T = S.role === 'tong', N = [['👧 Học sinh', L(hocSinh), 6], ['🏫 Lớp', L(lop), 5]];
      if (T) N.push(['👩‍🏫 Giáo viên & Văn phòng', L(nguoi), 5]);
      N.push(['📌 Mục trên web', L(muc), 5], ['📚 Lesson plan', L(giaoAn), 4], ['📝 Bài tập theo Day', day, 6]);
      if (window.PKTL && PKTL.tim) N.push(['📂 Tài liệu giảng dạy', L(PKTL.tim), 4]);
      if (T) N.push(['🎓 Cambridge', L(cam), 5], ['🏡 Góc tự học', L(tuHoc), 4], ['🗣 Speaking Test', L(speaking), 5]);
      return N.concat([chuT]);
    }
    if (LP) return [chuT];
    if (IE) return [['🎧 Bài IELTS', L(ielts), 10], chuT];
    var a = ['🎓 Bài Cambridge', L(cam), 8], b = ['🏡 Góc tự học', L(tuHoc), 6], c = ['🗣 Speaking Test', L(speaking), 5];
    return (GTH ? [b, a, c] : [a, b, c, chuT]);
  }
  function goiY() { return S ? (S.role === 'gv' ? ['Lesson plan', 'Phụ đạo', 'Flashcards'] : ['Học phí', 'Lịch dạy', 'Phụ đạo', 'Flashcards']) : IE ? ['Matching Headings', 'Multiple Choice', 'Track 1'] : LP ? [] : ['Movers Reading Part 3', 'Listening Part 1', 'Razkids', 'Mật khẩu']; }

  /* ---------- khung tìm ---------- */
  var dlg = null, o = null, kq = null, bao = null, luot = 0, hen = 0, daVe = '';
  function toDam(t, q) {   /* tô vàng chữ khớp; so theo chữ đã bỏ dấu, từng ký tự một để giữ đúng vị trí */
    var s = '', vt = []; Array.from(t).forEach(function (c, i) { var f = c === ' ' ? ' ' : fold(c); for (var k = 0; k < f.length; k++) vt.push(i); s += f; });
    var A = Array.from(t), on = [], out = document.createDocumentFragment(), cu = null, m = null;
    q.forEach(function (w) { for (var i = s.indexOf(w); i >= 0; i = s.indexOf(w, i + w.length)) for (var k = i; k < i + w.length; k++) on[vt[k]] = 1; });
    A.forEach(function (c, i) { if (!cu || !!on[i] !== m) { m = !!on[i]; cu = document.createElement(m ? 'mark' : 'span'); out.append(cu); } cu.textContent += c; });
    return out;
  }
  function dong(r, q) {
    var k = [el('b', {}, [toDam(r.t, q)]), r.s ? el('small', {}, [toDam(r.s, q)]) : null], x;
    if (r.u) {
      x = el('a', { class: 'pk-sm', href: r.u }, k);
      if (r.moi) { x.target = '_blank'; x.rel = 'noopener'; }
      x.addEventListener('click', function () { if (r.sau) { try { sessionStorage.setItem('pk-toi', r.sau); } catch (e) {} } setTimeout(function () { dlg.close(); if (r.sau && GTH) denCho(); }, 0); });
    } else { x = el('button', { type: 'button', class: 'pk-sm' }, k); x.onclick = function () { dlg.close(); r.f(); }; }
    var d = el('div', { class: 'pk-si' }, [x]);
    if (r.m) { var a = el('a', { class: 'pk-s2', href: r.m[1] }, [r.m[0]]); a.addEventListener('click', function () { setTimeout(function () { dlg.close(); }, 0); }); d.append(a); }
    return d;
  }
  function ve() {
    var ca = fold(o.value), q = tach(ca), so = ++luot, tong = 0, cho = 0, loi = 0; daVe = o.value;
    kq.textContent = '';
    if (ca.length < 2) {
      bao.textContent = ''; var g = goiY();
      kq.append(el('p', { class: 'pk-sn' }, [S ? 'Gõ tên học sinh, lớp, bài tập, từ vựng, tên mục… Có dấu hay không dấu đều được.' : LP ? 'Gõ chữ cần tìm trong trang này. Có dấu hay không dấu đều được.' : 'Gõ tên bài, Part, tên app… Có dấu hay không dấu đều được.']),
        el('div', { class: 'pk-sg' }, g.map(function (t) { var b = el('button', { type: 'button' }, [t]); b.onclick = function () { o.value = t; o.focus(); ve(); }; return b; })));
      return;
    }
    var cuoi = el('p', { class: 'pk-sn' }, ['Đang tìm…']), N = nhom(); cho = N.length;
    N.forEach(function (n) {
      var h = el('section'); kq.append(h);
      Promise.resolve().then(function () { return n[1](q, ca); }).catch(function () { return null; }).then(function (R) {
        if (so !== luot) return; cho--;
        if (!R) { loi++; R = []; }
        if (R.length) {
          tong += R.length; var d = el('div'), them = null, hienToi = 0;
          var veThem = function (c) { R.slice(hienToi, hienToi + c).forEach(function (r) { d.append(dong(r, q)); }); hienToi += c; if (them) them.hidden = hienToi >= R.length; };
          h.append(el('h3', {}, [n[0] + ' ', el('small', {}, ['(' + R.length + ')'])]), d); veThem(n[2]);
          if (R.length > n[2]) { them = el('button', { type: 'button', class: 'pk-sx' }, ['Xem thêm']); them.onclick = function () { var i = d.children.length; veThem(20); var y = d.children[i]; if (y) y.firstChild.focus(); }; h.append(them); }
        }
        if (!cho) { cuoi.textContent = (tong ? '' : 'Không tìm thấy “' + o.value.trim() + '”. Thử gõ ngắn hơn nhé.') + (loi ? ' Một phần dữ liệu chưa tải được, thử lại sau ít phút.' : ''); bao.textContent = tong ? tong + ' kết quả' : 'Không có kết quả'; }
      });
    });
    kq.append(cuoi); kq.scrollTop = 0;
  }
  function mo() {
    css();
    if (!dlg || !dlg.isConnected) {
      o = el('input', { type: 'search', placeholder: 'Tìm trên web Peekaboo…', 'aria-label': 'Tìm trên web Peekaboo', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'search' });
      kq = el('div', { class: 'pk-sr' }); bao = el('div', { class: 'pk-sl', role: 'status' });
      var x = el('button', { type: 'button' }, ['Đóng']), dau = el('div', { class: 'pk-sh' }); dau.innerHTML = KINH; dau.append(o, x);
      dlg = el('dialog', { class: 'pk-sd', 'aria-label': 'Tìm kiếm', 'data-pka': '' }, [dau, bao, kq]);
      x.onclick = function () { dlg.close(); }; dlg.onclick = function (e) { if (e.target === dlg) dlg.close(); };
      o.oninput = function () { clearTimeout(hen); hen = setTimeout(ve, 160); };
      dlg.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && e.target === o) { e.preventDefault(); var f = o.value === daVe && kq.querySelector('.pk-sm'); if (f) f.focus(); else { clearTimeout(hen); ve(); } return; }
        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
        var L = [o].concat([].slice.call(kq.querySelectorAll('.pk-sm'))), i = L.indexOf(document.activeElement), y = L[Math.max(0, i) + (e.key === 'ArrowDown' ? 1 : -1)];
        if (y) { e.preventDefault(); y.focus(); }
      });
      document.body.append(dlg);
    }
    if (dlg.open) return;
    dlg.showModal(); o.focus(); o.select(); ve();
  }
  /* bấm một dòng của Góc tự học: tới đúng chỗ có dòng đó */
  function denCho() {
    var t = null; try { t = sessionStorage.getItem('pk-toi'); sessionStorage.removeItem('pk-toi'); } catch (e) {}
    if (!t || !GTH) return;
    setTimeout(function () {
      var w = fold(t).slice(0, 60).replace(/ /g, ''), x = [].filter.call(document.querySelectorAll('.view.on .row,.view.on li,.view.on p,.view.on .lv,.view.on .part,.view.on .tip'), function (y) { return !y.querySelector('li,p,.row') && fold(y.textContent).replace(/ /g, '').indexOf(w) === 0; })[0];
      if (x) toi(x);
    }, 350);
  }

  /* ---------- đặt nút ---------- */
  function dat() {
    if (document.querySelector('.pk-sb') || NV && !S) return;
    var b = nut(), menu = document.querySelector('header .tel') && document.querySelector('header nav'), tab = document.querySelector('nav #tabs'), z = document.querySelector('.zbar'), bar = document.querySelector('header.bar1 .wr');
    if (bar) { var bye = bar.querySelector('.pd-bye'); if (bye) bye.before(b); else bar.append(b); }
    else if (menu) menu.append(b); else if (tab) tab.append(b); else if (z) z.append(b); else return;
    document.addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && /^k$/i.test(e.key)) { e.preventDefault(); mo(); } });
  }
  window.PKSearch = {
    staff: function (x) { S = { role: x.role, classes: x.classes || [] }; kho = {}; dat(); },
    btn: function () { return S || LP ? nut() : null; },   /* thanh Home / Back của trang con (assign/shell.js) */
    open: mo
  };
  function start() { dat(); denCho(); }
  if (document.readyState !== 'loading') start(); else document.addEventListener('DOMContentLoaded', start);
})();
