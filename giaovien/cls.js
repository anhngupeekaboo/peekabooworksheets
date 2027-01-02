/* Thẻ lớp dùng chung cho cổng giáo viên (giaovien/) và trang văn phòng (office/). */
(function () {
  function el(t, a, kids) { var e = document.createElement(t); for (var k in a || {}) e.setAttribute(k, a[k]); (kids || []).forEach(function (c) { e.append(c); }); return e; }
  /* lớp còn học lộ trình cũ (24 buổi): mở lesson-plan/grf-movers-b-24.html và danh sách Day của lộ trình này.
     Lớp nào học xong lộ trình cũ thì xoá khỏi danh sách. */
  var OLD = ['GRF MOVERS B32', 'GRF MOVERS B9'];
  function old(c) { return OLD.indexOf(String(c.lop).toUpperCase().trim()) >= 0; }
  /* lớp KET, PET còn học lộ trình 2026 (giáo trình Prepare): thẻ lớp có nhãn xám "2026", link sang lesson plan và danh sách Day của lộ trình này.
     Lớp nào học xong lộ trình cũ thì xoá khỏi danh sách. */
  var Y26 = ['KET B5', 'KET B9', 'KET C9', 'KET C5', 'KET C6', 'PET C2', 'PET C3'];
  function y26(c) { return Y26.indexOf(String(c.lop).toUpperCase().trim()) >= 0; }
  /* đuôi của lộ trình trong tên lesson plan và trong office/days.json, và nhãn ghi sau tên cấp */
  function road(c) { return old(c) ? '-24' : y26(c) ? '-2026' : ''; }
  function roadTag(c) { return old(c) ? ' (24 lessons)' : y26(c) ? ' (2026)' : ''; }
  /* tổng số buổi 1 khoá theo file Lịch dạy: Starters trở xuống 24 buổi, Movers trở lên 30 buổi */
  function total(c) {
    if (/BỔ TRỢ/i.test(c.lop)) return 0;   /* lớp bổ trợ: không có số buổi cố định, không có buổi test */
    if (old(c)) return 24;
    var l = String(c.level || c.lop).toUpperCase();
    return /STARTERS|KIDS/.test(l) ? 24 : /MOVERS|FLYERS|KET|PET/.test(l) ? 30 : 0;
  }
  /* KET, PET Compact (không phải GRF, không phải lộ trình 2026): Speaking test buổi 14, 30. */
  function compact(c) { return /^(KET|PET)\b/i.test(String(c.level || c.lop).trim()) && !/^GRF/i.test(String(c.lop).trim()) && !y26(c); }
  /* Buổi Mock test theo file "Lộ trình test các cấp độ" của cô (27/12/2026). Cấp nào không có trong file thì không có Mock test.
     Cô chốt 27/12/2026: GRF Starters C và PET Compact theo lesson plan (GRF Starters C: Mock 5, 6, 7 ở buổi 7, 15, 23; PET Compact: buổi 28, 29);
     GRF PET theo sườn GRF KET (8 + 9, 18 + 19, 28 + 29). File đã có dòng PET và GRF PET từ 27/12/2026. */
  function mocks(c) {
    if (/BỔ TRỢ/i.test(c.lop) || old(c)) return [];
    var g = /^GRF/i.test(String(c.lop).trim()) || /^GRF/i.test(String(c.level || '').trim()), m = String(c.level || c.lop).toUpperCase().replace(/^GRF\s*/, '').match(/^(STARTERS|MOVERS|FLYERS|KET|PET)\s*([ABC])/);
    if (!m) return [];
    if (g) return m[1] === 'STARTERS' ? (m[2] === 'C' ? [7, 15, 23] : [23]) : [8, 9, 18, 19, 28, 29];
    if (m[1] === 'STARTERS') return m[2] === 'A' ? [] : [23];
    if (m[1] === 'MOVERS' || m[1] === 'FLYERS' || y26(c)) return m[2] === 'C' ? [29] : [];
    return m[1] === 'KET' ? [29] : [28, 29];
  }
  /* [8, 9, 18, 19] → "8 + 9 · 18 + 19" */
  function mockTxt(c) { return mocks(c).map(function (x, i, a) { return (i ? (x === a[i - 1] + 1 ? ' + ' : ' · ') : '') + x; }).join(''); }
  /* các buổi test speaking của khoá, theo lịch dạy thật: khoá 24 buổi test buổi 8, 16, 24; khoá 30 buổi test buổi 15, 30;
     GRF 30 buổi test buổi 10, 20, 30. Buổi test gần nhất trên lịch (c.lt) lệch 1-2 buổi thì lấy theo lịch */
  function tests(c) {
    var t = total(c), n = +c.buoi || 0, lt = +c.lt || 0;
    var at = t === 30 ? (/^GRF/i.test(String(c.lop).trim()) ? [10, 20, 30] : compact(c) ? [14, 30] : [15, 30]) : t === 24 ? [8, 16, 24] : t ? [15, t] : [];
    return at.map(function (x) { return lt && lt <= n && Math.abs(x - lt) <= 2 ? lt : x; });
  }
  /* thanh tiến độ chia theo từng buổi test (giáo viên, văn phòng, Dashboard): xanh = đã test, đỏ = test sắp tới kèm ngày.
     day0: hiện cả khi test đúng hôm nay (trang giáo viên không có nhãn 📍 Today) */
  function testBar(c, day0) {
    var n = +c.buoi || 0, at = tests(c), from = 0, seen = false, nt = nextTest(c);
    return [el('div', { class: 'sg' }, at.map(function (x, i) {
      var ok = x <= n, next = !ok && !seen && n > 0, w = Math.max(0, Math.min(1, (n - from) / (x - from))) * 100, kids, len = x - from;
      if (!ok) seen = true;
      from = x;
      kids = [el('span', { class: 'br', 'aria-hidden': 'true' }, [el('i', { style: 'width:' + Math.round(w) + '%' })]), el('b', {}, [(ok ? '✓ ' : '🗣 ') + 'Test ' + (i + 1)]), el('small', {}, ['Lesson ' + x])];
      if (next && nt && (day0 || nt.d > today())) kids.push(el('small', { class: 'dt' }, [(nt.sure ? '' : '~ ') + nt.d.toLocaleString('en', { weekday: 'short' }) + ' ' + dm(nt.d)]));
      return el('div', { class: ok ? 'ok' : next ? 'nxt' : '', style: 'flex:' + len + ' 1 0' }, kids);
    }))].concat(mocks(c).length ? [el('p', { class: 'mk1' }, [(n >= mocks(c).slice(-1)[0] ? '✓' : '📝') + ' Mock test · Lesson ' + mockTxt(c)])] : []);
  }
  function lessons(c, day0) {
    var n = +c.buoi || 0, t = total(c), out = [];
    if (!t) { if (n) out.push(el('p', { class: 'ln' }, ['Lessons done: ', el('b', {}, [String(n)])])); return out; }
    if (n > t) t = n;
    out.push(el('p', { class: 'ln' }, ['Lessons done: ', el('b', {}, [n + ' / ' + t]), n ? ' · ' + weekOf('Day ' + n) : '']));
    out = out.concat(testBar(c, day0));
    if (old(c)) out.push(el('p', { class: 'old' }, ['Old course · 24 lessons']));
    return out;
  }
  function daysEn(d) {
    var W = { T2: 'Mon', T3: 'Tue', T4: 'Wed', T5: 'Thu', T6: 'Fri', T7: 'Sat', CN: 'Sun' };
    return String(d || '').replace(/T[2-7]|CN/g, function (x) { return W[x]; });
  }
  function today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function date(s) { return new Date(s + 'T00:00:00'); }
  function dm(d) { return d.getDate() + ' ' + d.toLocaleString('en', { month: 'short' }); }
  function isEnded(c) { return !!c.last && date(c.last) < today(); }
  function ended(c) {
    if (!isEnded(c)) return [];
    var hide = date(c.last); hide.setDate(hide.getDate() + 7);
    return [el('p', { style: 'color:#c0392b' }, [hide < today() ? 'Course finished' : 'Course finished · hidden after ' + dm(hide)])];
  }
  /* Buổi test speaking sắp tới.
     c.test: ngày có chữ TEST trong file Lịch dạy (Apps Script trả về). Chưa xếp lịch thì ước tính theo
     mốc buổi test của khoá (tests) và thứ học của lớp; bỏ mốc vừa test sớm hơn 1-3 buổi (c.lt = buổi test gần nhất). */
  function nextTest(c) {
    if (c.test && date(c.test) >= today()) return { d: date(c.test), sure: true };
    if (isEnded(c)) return null;
    var n = +c.buoi || 0, lt = +c.lt || 0, W = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    var on = String(c.days || '').split(/\s*–\s*/).filter(function (x) { return W.indexOf(x) >= 0; });
    var at = tests(c).filter(function (x) { return x > n && !(lt && lt < x && x - lt <= 3); })[0];
    if (!at || !on.length || !n) return null;
    var d = today();
    for (var left = at - n, i = 0; left > 0 && i < 200; i++) { d.setDate(d.getDate() + 1); if (on.indexOf(W[d.getDay()]) >= 0) left--; }
    return { d: d, sure: false, at: at };
  }
  function testTag(c) {
    var t = nextTest(c); if (!t) return [];
    var wd = t.d.toLocaleString('en', { weekday: 'short' });
    /* màu theo tiến độ khóa (buổi đã học / tổng buổi): dưới 50% vàng, 50–79% cam, từ 80% đỏ */
    var n = +c.buoi || 0, tt = total(c) || 24, p = n / tt, lvl = p >= .8 ? 'r' : p >= .5 ? 'o' : 'y';
    return [el('div', { class: 'tst tst-' + lvl + (t.sure ? '' : ' est'), title: t.sure ? 'From the teaching schedule' : 'Not in the schedule yet: estimated for lesson ' + t.at },
      ['Speaking test', el('b', {}, [(t.sure ? '' : '~ ') + wd + ' ' + dm(t.d)])])];
  }
  /* nhắc buổi test trước 1 ngày: "⏰ Tomorrow" (đỏ: Speaking test, tím: Mock test), đúng ngày đổi thành "📍 Today" (xanh).
     Mock test = các buổi trong mocks(c), tính theo thứ học của lớp; c.buoi đã gồm buổi hôm nay. */
  function soon(c) {
    if (isEnded(c)) return null;
    var W = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'], on = String(c.days || '').split(/\s*–\s*/);
    var d0 = today(), d1 = today(); d1.setDate(d1.getDate() + 1);
    var cls0 = on.indexOf(W[d0.getDay()]) >= 0, cls1 = on.indexOf(W[d1.getDay()]) >= 0, n = +c.buoi || 0, mk = mocks(c);
    if (cls0 && mk.indexOf(n) >= 0) return { k: 'td', t: '📍 Today: Mock test' };
    var t = nextTest(c), sp0 = t && +t.d === +d0, sp1 = t && +t.d === +d1;
    if (sp0) return { k: 'td', t: '📍 Today: Speaking test' };
    if (cls1 && mk.indexOf(n + 1) >= 0) return { k: 'mk', t: '⏰ Tomorrow: Mock test' };
    if (sp1) return { k: 'sp', t: '⏰ Tomorrow: Speaking test' };
    return null;
  }
  function soonTag(c) { var x = soon(c); return x ? [el('div', { class: 'nx nx-' + x.k, title: x.k === 'mk' ? 'Lesson ' + (+c.buoi + 1) + ' of ' + total(c) : '' }, [x.t])] : []; }
  /* opt.noSoon: trang giáo viên không hiện thông báo test (⏰ Tomorrow / 📍 Today) cho gọn */
  function card(c, links, opt) {
    var lite = opt && opt.noSoon;
    return el('div', { class: 'cc' }, (y26(c) ? [el('span', { class: 'y26', title: 'Lộ trình 2026 (Prepare)' }, ['2026'])] : []).concat([el('div', { class: 'top tst-first' }, (lite ? [] : testTag(c)).concat([el('div', {}, [el('h3', {}, [c.lop]), el('p', {}, [daysEn(c.days)])])]))])
      .concat(lite ? [] : soonTag(c), lessons(c, lite), ended(c), window.PKC.kh ? [window.PKC.kh(c)] : [], (opt && opt.pre) || [], tagOf(c), window.PKC.mt ? [window.PKC.mt(c)] : [], window.PKC.vd ? [window.PKC.vd(c)] : [], resBox(c), window.PKC.hs ? [window.PKC.hs(c)] : [], links));   /* PKC.hs: nút 👧 Học sinh, chỉ có ở Văn phòng và Dashboard (office/center.js) */
  }
  /* PKC.vd: nhắc chụp ảnh vinh danh trong ngày bé có lớp (office/vinhdanh.js) */
  function tagOf(c) { var t = window.PKC.tag && window.PKC.tag(c); return t ? [t] : []; }   /* nhãn điểm danh trong ngày: office/phudao.js */
  /* trang lesson plan của cấp độ (nút Lesson plan trên ô lớp ở trang giáo viên và văn phòng); '' = cấp độ chưa có trang */
  var LPW = ['tinykids-a', 'smartkids-a', 'smartkids-b', 'smartkids-c', 'superkids-a', 'superkids-b', 'pre-starters-a', 'pre-starters-b', 'starters-a', 'starters-b', 'starters-c', 'movers-a', 'movers-b', 'movers-c', 'flyers-a', 'flyers-b', 'flyers-c',
    'grf-starters-a', 'grf-starters-b', 'grf-starters-c', 'grf-movers-a', 'grf-movers-b', 'grf-movers-c', 'grf-flyers-a', 'grf-flyers-b', 'grf-flyers-c',
    'ket-a', 'ket-b', 'ket-c', 'grf-ket-a', 'grf-ket-b', 'grf-ket-c', 'pet-a', 'pet-b', 'pet-c', 'fce-a'];
  function planOf(level, c) { var g = String(level || '').toLowerCase().trim().replace(/\s+/g, '-'); if (c && road(c)) return '../lesson-plan/' + g + road(c) + '.html'; return LPW.indexOf(g) >= 0 ? '../lesson-plan/' + g + '.html' : ''; }
  /* Luyện Cambridge + Góc tự học ở nhà. share = true: thêm copy link, mã QR, poster (Teaching Map, văn phòng) */
  var ROOT = new URL('../', document.currentScript.src).href, WEB = 'https://anhngupeekaboo.github.io/peekabooworksheets/';
  var STUDY = [
    { t: 'Cambridge practice', d: 'Starters · Movers · Flyers · KET · PET', p: '', k: 'cambridge', u: 'https://anhngupeekaboo.github.io/peekaboocambridge/' },
    { t: 'Self-study at home', d: 'Razkids · Acellus · Little Fox · TAK12 · Tiếng Anh 123 · Flyer', p: 'goc-tu-hoc/', k: 'tu-hoc' }];
  function copyText(t, b) {
    var old = b.textContent, ok = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = old; }, 1800); };
    var alt = function () { var a = el('textarea', { style: 'position:fixed;opacity:0' }); a.value = t; (b.closest('dialog') || document.body).append(a); a.select(); try { document.execCommand('copy'); ok(); } catch (e) {} a.remove(); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(ok, alt); else alt();
  }
  /* in poster vừa một trang giấy, không kèm trang web xung quanh */
  function printPoster(src) {
    var f = el('iframe', { title: 'Poster', style: 'position:fixed;left:-9999px;width:800px;height:1100px;border:0' }), done = function () { f.remove(); };
    document.body.append(f);
    var d = f.contentDocument, i = d.createElement('img'), s = d.createElement('style');
    s.textContent = '@page{margin:8mm}html,body{margin:0;height:100%}img{display:block;margin:0 auto;width:100%;height:100vh;object-fit:contain}img.wm{position:fixed;left:19%;top:50%;width:62%;height:auto;opacity:.08;transform:translateY(-50%) rotate(-20deg)}';
    d.head.append(s); f.contentWindow.onafterprint = function () { setTimeout(done, 500); };
    var w = d.createElement('img'), cho = function () { f.contentWindow.focus(); f.contentWindow.print(); }; w.className = 'wm'; w.alt = '';   /* logo chìm như mọi trang in */
    i.onload = function () { w.onload = w.onerror = cho; w.src = ROOT + 'superkids/assets/logo.png'; d.body.append(w); }; i.onerror = done; i.src = src; d.body.append(i);
  }
  function shareDialog(x, go) {
    var d = el('dialog', { class: 'dlg w' }), url = x.u || WEB + x.p, qr = ROOT + 'share/qr-' + x.k + '.png?v=2', po = ROOT + 'share/poster-' + x.k + '.jpg?v=2';
    var cp = el('button', { class: 'btn', type: 'button' }, ['Copy link']), no = el('button', { class: 'btn white', type: 'button' }, ['Close']), pr = el('button', { class: 'btn', type: 'button', style: 'margin-top:12px' }, ['🖨 Print poster']);
    var op = el('button', { class: 'btn', type: 'button' }, ['Open']); op.onclick = function () { d.close(); go(); };
    cp.onclick = function () { copyText(url, cp); }; no.onclick = function () { d.close(); };
    d.addEventListener('close', function () { d.remove(); });
    d.append(el('h2', {}, [x.t]), el('p', { class: 'lk' }, [url]), el('div', { class: 'cta', style: 'margin-top:12px' }, go ? [op, cp, no] : [cp, no]),
      el('div', { class: 'shr' }, [
        el('div', {}, [el('img', { src: qr, alt: 'QR code', width: 600, height: 600 }), el('a', { class: 'btn', href: qr, download: 'Peekaboo-QR-' + x.k + '.png' }, ['Download QR'])]),
        el('div', {}, [el('img', { src: po, alt: 'Poster', width: 1080, height: 1920 }), el('a', { class: 'btn', href: po, download: 'Peekaboo-poster-' + x.k + '.jpg' }, ['Download poster']), pr])]));
    pr.onclick = function () { printPoster(po); };
    document.body.append(d); d.showModal();
  }
  /* bấm Cambridge practice / Self-study trên thanh công cụ Office, Dashboard: hiện ngay QR + poster; nút Open (go) mới mở trang */
  function shareTool(path, go) { var x = STUDY.filter(function (s) { return s.p === path; })[0]; if (x) shareDialog(x, go); return !!x; }
  /* nút 🖨 QR & poster cho trang Cambridge practice / Self-study đang mở trong Office, Dashboard; trang khác: null */
  function shareBtn(path) {
    var x = STUDY.filter(function (s) { return s.p === String(path).replace(/index\.html$/, ''); })[0]; if (!x) return null;
    var b = el('button', { type: 'button' }, ['🖨 QR & poster']); b.onclick = function () { shareDialog(x); }; return b;
  }
  function study(share) {
    return el('div', { class: 'std' }, STUDY.map(function (x) {
      var row = [el('a', { class: 'pill solid', href: ROOT + x.p, target: '_blank', rel: 'opener' }, ['Open'])];
      if (share) {
        var c = el('button', { class: 'pill', type: 'button' }, ['Copy link']), q = el('button', { class: 'pill', type: 'button' }, ['QR code & poster']);
        c.onclick = function () { copyText(x.u || WEB + x.p, c); }; q.onclick = function () { shareDialog(x); }; row.push(c, q);
      }
      return el('div', {}, [el('h3', {}, [x.t]), el('p', {}, [x.d]), el('div', { class: 'row' }, row)]);
    }));
  }
  function printNote() { return el('p', { class: 'note' }, ['Giáo viên cần in tài liệu thì nhắn văn phòng hỗ trợ nhé']); }
  /* ---------- kết quả làm bài: chấm màu trên thẻ lớp + bảng điểm theo Day ----------
     Dữ liệu từ Apps Script (type: 'results'); số bài của mỗi Day từ office/days.json. */
  var DAYS = null, RES = null;
  function exOf(k) {   /* số bài tập của 1 Day: "kids/movers-a/day1-2" */
    var m = k.match(/^kids\/([a-z0-9-]+)\/day([\d-]+)$/) || k.match(/^([kp]et-[abc]-2026)-day([\d-]+)$/), l = m && DAYS && DAYS[m[1]], x = l && l.filter(function (y) { return y.d === m[2]; })[0];
    if (!x && DAYS) for (var g in DAYS) { x = DAYS[g].filter(function (y) { return y.p === k + '/'; })[0]; if (x) break; }   /* GRF, Flyers C, KET, PET: thư mục Day nằm ở trường p */
    return x ? x.ex.length : 0;
  }
  function mark(v, k) {   /* [% lần 1, % tốt nhất, số bài đã nộp] */
    if (!v) return { c: 'k0', s: '–', w: 'not done yet' };
    var n = exOf(k), part = n && v[2] < n, ten = function (p) { return Math.floor(p / 10); };
    return { c: v[1] >= 80 && !part ? 'k3' : 'k2', s: String(ten(v[1])), f: ten(v[0]) < ten(v[1]) ? String(ten(v[0])) : '', p: part ? v[2] + '/' + n : '', w: v[1] + '%' + (part ? ', ' + v[2] + ' of ' + n + ' exercises' : '') };
  }
  function nick(s) { return s[1] || s[0].split(' ').slice(-1)[0]; }
  function legend() {
    return el('div', { class: 'leg' }, [['k3', '80% or more'], ['k2', 'Below 80% or not finished'], ['k0', 'Not done yet']].map(function (x) { return el('span', {}, [el('i', { class: x[0] }), x[1]]); }).concat([el('span', {}, ['⚠ First try below 5, then full marks: please check with the student'])]));
  }
  /* 🎓 bài Cambridge cô giao thêm (nút 📤 Giao bài trên web Cambridge), lấy từ danh sách của chuông (assign/teach.js: PKTeach.items).
     Mỗi bài: { lop, t, u, at, due, s: [[tên gọi, lúc nộp, số câu đúng, số câu]…] } */
  var CAM_CSS = '.cgb{background:#fff;border-radius:16px;padding:10px 12px;margin-top:10px;font:700 15px/1.35 Nunito,sans-serif;color:#22264A}.cgb>b{display:flex;white-space:nowrap;justify-content:space-between;gap:8px;color:#33479C;font-size:15px;font-weight:800}' +
    '.cgb ul{list-style:none;margin:4px 0 0;padding:0}.cgb li{display:grid;grid-template-columns:22px 1fr auto;gap:0 8px;padding:6px 0;border-top:1px solid #ECEBF3}.cgb li:first-child{border:0}.cgb li small{grid-column:2/4;font-size:13px;font-weight:700;color:#5B5F80}.cgb li.tre small{color:#A3121F}' +
    '.cgb i{width:20px;height:20px;box-sizing:border-box;border-radius:6px;border:2px solid #9AA0BF;font:800 14px/16px Nunito,sans-serif;text-align:center;color:#fff}.cgb li.du i{background:#1B7F4F;border-color:#1B7F4F}.cgb em{font-style:normal;font-weight:800;white-space:nowrap}' +
    '.tb thead th.cg{background:#FFE3CC;color:#7A3A00;border-radius:12px;min-width:120px}.tb thead th.cg small{display:block;font-size:12px;font-weight:700}.tb thead th.cg.tre small{color:#A3121F}.tb td.cx{background:#fff}';
  function vn(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toUpperCase().replace(/\s+/g, ' ').trim(); }
  function dmy(t) { var d = new Date(t); return d.getDate() + '/' + (d.getMonth() + 1); }
  function camOf(c) {
    var k = function (x) { return vn(x).replace(/ /g, ''); };
    return (window.PKTeach && PKTeach.items && PKTeach.items() || []).filter(function (x) { return /\/cambridge\//.test(x.u) && k(x.lop) === k(c.lop); }).map(function (x) {
      var n = x.s.filter(function (y) { return y[1]; }).length;
      return { x: x, t: String(x.t).replace(/^[^·]+ · /, '').replace(/PRACTICE /, 'Practice\u00a0').replace(/Part /, 'Part\u00a0'), done: n, du: n === x.s.length, tre: n < x.s.length && x.due && x.due < Date.now() };
    });
  }
  function camBox(c) {
    var L = camOf(c); if (!L.length) return null;
    if (!document.getElementById('cam-css')) document.head.append(el('style', { id: 'cam-css' }, [CAM_CSS]));
    return el('div', { class: 'cgb' }, [el('b', {}, [el('span', {}, ['🎓 Cambridge giao thêm']), el('span', {}, [L.filter(function (a) { return a.du; }).length + '/' + L.length + ' xong'])]),
      el('ul', {}, L.slice(0, 3).map(function (a) {
        return el('li', { class: a.du ? 'du' : a.tre ? 'tre' : '' }, [el('i', { 'aria-hidden': 'true' }, [a.du ? '✓' : '']), el('span', {}, [a.t]), el('em', {}, [a.done + '/' + a.x.s.length + ' bé']),
          el('small', {}, ['Giao ' + dmy(a.x.at) + (a.x.due ? (a.tre ? ' · quá hạn ' : ' · hạn ') + dmy(a.x.due) : '')])]);
      }))].concat(L.length > 3 ? [el('small', { style: 'color:#5B5F80' }, ['Còn ' + (L.length - 3) + ' bài nữa, bấm Xem kết quả để xem đủ.'])] : [], (function () {
        var n = L.filter(function (a) { return a.tre; }).length, N = [];
        if (L.some(function (a) { return !a.du; })) { var g = el('button', { class: 'mini warm', type: 'button', 'aria-label': 'Copy tin nhắc bé chưa nộp bài Cambridge' }, ['🔔 Nhắc bé chưa nộp']); g.onclick = function () { copyText(tinCam(c, camOf(c)), g); }; N.push(g); }
        if (n && coHan()) { var b = el('button', { class: 'mini han', type: 'button' }, ['⏰ Gia hạn ' + n + ' bài quá hạn']); b.onclick = function () { PKTeach.han(c.lop); }; N.push(b); }
        return N.length ? el('div', { class: 'cgn' }, N) : [];
      })()));
  }
  function coHan() { return window.PKTeach && PKTeach.han && !window.PK_XEM; }
  function hanBe(x, y) { return y && y[6] || x.due; }   /* hạn của riêng bé (đã gia hạn), không thì hạn của bài */
  /* bài Cambridge → y[i]: dòng của bé thứ i trong bảng lớp; con: bé được giao mà không có trong bảng. Hai bé trùng tên gọi: lần lượt theo thứ tự danh sách lớp */
  function camKhop(a, r) {
    var con = a.x.s.slice(); return { con: con, y: r.s.map(function (s) { var y = con.filter(function (k) { return k[4] ? vn(k[4]) === vn(s[0]) && vn(k[5]) === vn(s[1]) : vn(k[0]) === vn(nick(s)) || vn(k[0]) === vn(s[0]); })[0] || con.filter(function (k) { return vn(k[0]) === vn(nick(s)) || vn(k[0]) === vn(s[0]); })[0]; if (y) con.splice(con.indexOf(y), 1); return y; }) };
  }
  /* bảng của lớp: thêm mỗi bài Cambridge một cột sau các Day; không tính vào điểm trung bình của lesson plan */
  function camCols(c, r, tb) {
    var L = camOf(c).reverse(), H = tb.tHead.rows[0], R = [].slice.call(tb.tBodies[0].rows); if (!L.length) return;
    var V = L.map(function (a) {
      var sm = el('small'), nh = el('button', { class: 'lai-b', type: 'button', 'aria-label': 'Giao lại, gia hạn ' + a.t }, ['⏰ Gia hạn']), ng = el('button', { class: 'lai-b', type: 'button', 'aria-label': 'Copy tin nhắc bé chưa nộp ' + a.t }, ['🔔 Nhắc']), th = el('th', { scope: 'col', class: 'cg' }, ['🎓 ' + a.t, sm, ng, nh]), O = []; H.append(th);
      ng.hidden = a.du; ng.onclick = function (e) { e.stopPropagation(); copyText(tinCam(c, camOf(c).filter(function (y) { return y.x.id === a.x.id; })), ng); };
      nh.onclick = function (e) { e.stopPropagation(); PKTeach.han(c.lop, a.x.id); };
      var K = camKhop(a, r), con = K.con;
      R.forEach(function (tr, i) {
        var y = K.y[i];
        var v = y && y[1] && +y[3] > 0 ? 100 * y[2] / y[3] : null;
        var td = !y ? el('td', { class: 'cx', title: 'không giao cho bé này' }, ['']) : el('td', { class: !y[1] ? 'kn' : v == null ? 'kg' : v >= 80 ? 'kg' : v >= 50 ? 'ky' : 'kr' }, [y[1] ? '✓ ' + (v == null ? '' : (Math.floor(v + 1e-6) / 10).toFixed(1).replace(/\.0$/, '')) : 'chưa']);
        tr.append(y && y[1] && v != null && v < LAI ? oLai(td, c, r.s[i], { ten: a.x.t, p: Math.floor(v + 1e-6), u: a.x.u, t: a.x.t }) : y && y[1] ? xemO(td, c, r.s[i], '', a.x.u) : y ? oChua(td, c, r.s[i], a.t, linkGiao(c, a.x.u, a.x.t)) : td);
        if (y && !y[1]) {
          var h = el('em'), g = el('button', { class: 'lai-b', type: 'button', 'aria-label': 'Gia hạn ' + a.t + ' cho ' + nick(r.s[i]) }, ['⏰ Gia hạn']); g.onclick = function (e) { e.stopPropagation(); PKTeach.han(c.lop, a.x.id, [y[4], y[5]]); };
          td.insertBefore(h, td.querySelector('.lai-b')); td.append(g); O.push([i, h, g]);
        }
      });
      if (con.length) H.lastChild.append(el('small', {}, ['Ngoài danh sách: ' + con.map(function (y) { return y[0] + (y[1] ? ' ✓' : ' chưa'); }).join(', ')]));
      return function (D) {   /* hạn và nút gia hạn, vẽ lại khi vừa gia hạn xong */
        var m = D.filter(function (y) { return y.x.id === a.x.id; })[0] || a, x = m.x, y = camKhop(m, r).y;
        th.classList.toggle('tre', !!m.tre); sm.textContent = x.due ? (m.tre ? 'quá hạn ' : 'hạn ') + dmy(x.due) : 'giao ' + dmy(x.at); nh.hidden = !m.tre || !coHan();
        O.forEach(function (o) { var k = y[o[0]], t = hanBe(x, k); o[1].textContent = t && t !== x.due ? 'hạn ' + dmy(t) : ''; o[2].hidden = !(k && k[4] && !k[1] && t && t < Date.now() && coHan()); });
      };
    });
    var ve = function () { var D = camOf(c); V.forEach(function (f) { f(D); }); }, d = tb.closest('dialog'); ve();
    document.addEventListener('pkt:items', ve); if (d) d.addEventListener('close', function () { document.removeEventListener('pkt:items', ve); });
  }
  /* tin nhắc bé chưa nộp: nop = tên bé đã nộp (rỗng thì bỏ dòng "đã nhận"), chua = tên bé chưa nộp, u = link bài */
  function tinNhac(nop, chua, u) {
    var ai = (chua.length > 1 ? 'các bạn ' : 'bạn ') + chua.join(', ');
    return '[NHẮC] - HOÀN THÀNH BÀI TẬP\n' + (nop.length ? 'Peekaboo đã nhận được bài của các bạn: ' + nop.join(', ') + '\nCòn ' + ai : ai[0].toUpperCase() + ai.slice(1)) +
      ' cố gắng hoàn thành sớm để tránh dồn bài và có thể học tiếp bài mới nhé.' + (u ? '\n=> ' + u : '');
  }
  /* tin nhắc chung mọi bài Cambridge còn bé chưa nộp, copy một lần; L: từ camOf */
  function tinCam(c, L) {
    var ten = function (a, nop) { return a.x.s.filter(function (y) { return !y[1] === !nop; }).map(function (y) { return y[0]; }); };
    L = L.filter(function (a) { return !a.du; });
    return '[NHẮC] - HOÀN THÀNH BÀI TẬP CAMBRIDGE\nLớp ' + c.lop + '\n\n' + L.map(function (a, i) {
      var nop = ten(a, true), han = a.x.due ? ' (' + (a.tre ? 'đã quá hạn ' : 'hạn ') + dmy(a.x.due) + ')' : '';
      return (L.length > 1 ? i + 1 + '. ' : '') + a.x.t + han + (nop.length ? '\nĐã nộp: ' + nop.join(', ') : '') + '\nChưa nộp: ' + ten(a, false).join(', ') + '\n=> ' + linkGiao(c, a.x.u, a.x.t);
    }).join('\n\n') + '\n\nCác bạn chưa nộp cố gắng hoàn thành sớm để tránh dồn bài và có thể học tiếp bài mới nhé.';
  }
  /* ô lớp mẫu 2: nộp bài tuần này · điểm TB · bé chưa nộp (bài giao gần nhất) + Xem kết quả + Nhắc bé chưa nộp */
  function paintResults(box) {
    var c = box._c, r = RES && RES[c.lop], cam = camBox(c); box.textContent = '';
    if (!r) { if (cam) box.append(cam); return; }
    box.classList.add('has-kq');
    var d = baiCuoi(r);
    var b = el('button', { class: 'mini', type: 'button' }, ['📊 Xem kết quả']); b.onclick = function () { table(c, r); };
    if (!d) { box.append(el('p', { class: 'nores' }, ['Chưa bé nào nộp bài'])); if (r.v || cam) box.append(el('div', { class: 'st3b' }, [b])); if (cam) box.append(cam); return; }
    var idx = Object.keys(d.m), done = idx.length, tot = r.s.length, miss = r.s.filter(function (_, i) { return !d.m[i]; });
    var avg = done ? idx.reduce(function (t, i) { return t + (d.m[i][1] || 0); }, 0) / done / 10 : 0;
    var st = function (big, small, col) { return el('div', {}, [el('b', col ? { style: 'color:' + col } : {}, [big]), el('small', {}, [small])]); };
    box.append(el('div', { class: 'st3', title: d.t }, [st(done + '/' + tot, 'nộp bài tuần này'), st(done ? avg.toFixed(1) : '–', 'điểm TB /10'), st(String(miss.length), 'bé chưa nộp', miss.length ? '#C8102E' : '#00a884')]));
    var row = el('div', { class: 'st3b' }, [b]);
    if (miss.length) {
      var n = el('button', { class: 'mini warm', type: 'button' }, ['🔔 Nhắc bé chưa nộp']);
      n.onclick = function () { copyText(tinNhac(r.s.filter(function (_, i) { return d.m[i]; }).map(nick), miss.map(nick), dayDir(d.k) ? linkGiao(c, new URL(dayDir(d.k), WEB).href) : ''), n); };
      row.append(n);
    }
    box.append(row); if (cam) box.append(cam);
  }
  /* tuần của khoá: mỗi tuần 2 buổi, nên Day 1-2 = Week 1, Day 3 = Week 2, Day 4-5 = Week 2 – 3, Day 19 = Week 10.
     x: cột bài { t }, hoặc chữ "Day 19 · …", "KET C · Day 21 · Test 6". Không có số Day: '' */
  function weekOf(x) {
    var n = String(x && x.t != null ? x.t : x || '').match(/\bDay\s*(\d+)(?:\s*[-–]\s*(\d+)\b)?/i); if (!n || !+n[1]) return '';
    var w = function (d) { return Math.ceil(d / 2); }, z = +n[2] > +n[1] && n[2] - n[1] < 4 ? +n[2] : +n[1], a = w(+n[1]), b = w(z);
    return 'Week ' + a + (b > a ? ' – ' + b : '');
  }
  function dayHead(x) {
    var w = weekOf(x);
    return el('th', { scope: 'col' }, w ? [el('small', { class: 'wk' }, [w]), x.t] : [x.t]);
  }
  /* ---------- 🔁 link làm lại cho bé dưới 80% (bấm vào ô điểm) ----------
     Link là link giao bài thường (?b=): bé làm lại thì điểm tự cập nhật vào bảng, giữ lần cao nhất. */
  var LAI = 80, TOI = null, GVS = ['Ms. Trang', 'Ms. Phương Anh', 'Ms. Trâm', 'Ms. Lan', 'Ms. Nguyệt', 'Ms. Phương', 'Ms. Giang'];   /* thứ tự giống assign/assign.js */
  function linkGiao(c, u, t) {
    var g = GVS.indexOf(c.gv), a = [c.lop + (c.days ? ' · ' + c.days : ''), g >= 0 ? g : c.gv || ''], p = u.split('#'); if (t) a.push(t);
    return p[0] + '?b=' + btoa(unescape(encodeURIComponent(JSON.stringify(a)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') + (p[1] ? '#' + p[1] : '');
  }
  function dayDir(k) {   /* thư mục của Day; '' = bài cũ, không biết link */
    for (var g in DAYS || {}) if (DAYS[g].some(function (y) { return y.p === k + '/'; })) return k + '/';   /* thư mục không có chữ "day": ket-c-test6-part2 */
    if (/^(kids|superkids)\/[a-z0-9-]+\/day[\d-]+$/.test(k) || /^[a-z0-9-]*day[\d-]*[a-z0-9-]*$/.test(k)) return k + '/';
    return /^superkids\/[a-z0-9-]+$/.test(k) ? k + '/' : '';
  }
  /* Day giao gần nhất để nhắc: bỏ qua bài không phải bài tập của Day (Shadowing…), vì bài đó không có link để gửi */
  function baiCuoi(r) { return r.d.filter(function (d) { return dayDir(d.k); }).pop() || r.d[r.d.length - 1]; }
  /* link cả Day cho chuông (assign/teach.js); thông tin lớp lấy từ ô lớp đang hiện */
  function linkDay(lop, k) { var b = [].filter.call(document.querySelectorAll('.cc .res'), function (x) { return x._c && x._c.lop === lop; })[0], dir = dayDir(k); return b && dir ? linkGiao(b._c, new URL(dir, WEB).href) : ''; }
  /* các bài của Day, đọc từ trang Day: [{ t: tên bài, u: link }] */
  function dayEx(dir) {
    var goc = new URL(dir, WEB).href, ds = []; for (var g in DAYS || {}) DAYS[g].forEach(function (y) { if ((y.p || 'kids/' + g + '/day' + y.d + '/') === dir) ds = y.ex; });
    return fetch(ROOT + dir).then(function (r) { if (!r.ok) throw new Error(); return r.text(); }).then(function (h) {
      var L = []; [].forEach.call(new DOMParser().parseFromString(h, 'text/html').querySelectorAll('a[href]'), function (a) {
        var m = a.getAttribute('href').match(/^(?:\.\/)?(bai-[^\/?#]+)\//); if (!m || L.some(function (x) { return x.u === goc + m[1] + '/'; })) return;
        L.push({ u: goc + m[1] + '/', t: (a.querySelector('b,strong,h2,h3') || a).textContent.replace(/\s+/g, ' ').trim() });
      });
      if (ds.length === L.length) L.forEach(function (x, i) { x.t = ds[i]; });
      return L;
    });
  }
  /* điểm từng bài của một bé: { link: [% lần 1, % cao nhất] } (Apps Script bai_kq) */
  function dayScore(c, s, us) {
    if (!TOI || !us.length) return Promise.resolve(null);
    var post = function (extra) {
      return fetch(TOI.ep, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'bai_kq', gv: TOI.gv, pw: TOI.pw, lop: c.lop, items: us, extra: extra }) }).then(function (r) { return r.json(); });
    };
    var la = function (b) { return vn(b.k) === vn(s[1]) && (' ' + vn(s[0])).slice(-vn(b.n).length - 1) === ' ' + vn(b.n); };
    var ra = function (j, f) { var b = j.ok && j.be ? j.be.filter(f) : [], o = {}; if (b.length !== 1) return null; us.forEach(function (u, i) { var k = j.kq[i][b[0].i]; if (k && k[1] != null) o[u] = k; }); return o; };
    return post([]).then(function (j) {
      if (!j.ok || (j.be || []).some(la)) return ra(j, la);
      return post([s[0]]).then(function (q) { return ra(q, function (b) { return b.i === s[0] + '|'; }); });   /* bé chưa có trong DS HS */
    });
  }
  /* o = { ten: tên Day hoặc bài, sub, p: % cao nhất, dir (Day) hoặc u + t (bài Cambridge) } */
  function lamLai(c, s, o) {
    var be = nick(s), d = el('dialog', { class: 'dlg lai' }), no = el('button', { class: 'pill', type: 'button' }, ['✕ Đóng']), ds = el('div', { 'aria-live': 'polite' }, [el('p', { class: 'sub' }, ['Đang tìm bài điểm thấp…'])]);
    no.onclick = function () { d.close(); }; d.addEventListener('close', function () { d.remove(); });
    d.append(el('div', { class: 'hd2' }, [el('h2', {}, ['🔁 Link làm lại · ' + be]), no]), el('p', { class: 'sub' }, [[c.lop, o.sub, o.ten, 'đang được ' + o.p + '%'].filter(Boolean).join(' · ')]), ds);
    document.body.append(d); d.showModal();
    var ve = function (L, ca, nhac) {   /* L: bài cần làm lại [{ t, u, p }]; ca: link cả Day */
      var tin = '📚 ' + be + ' ơi, con làm lại bài này để được điểm cao hơn nhé!\n' + [c.lop, o.sub, o.ten].filter(Boolean).join(' · ') + '\n\n' + L.map(function (x) { return x.t + (x.p == null ? '' : ' (lần trước ' + x.p + '%)') + ':\n' + x.u; }).join('\n\n');
      var cp = el('button', { class: 'btn', type: 'button' }, ['📋 Copy tin nhắn']); cp.onclick = function () { copyText(tin, cp); };
      ds.replaceChildren.apply(ds, (nhac ? [el('p', { class: 'sub' }, [nhac])] : []).concat([el('ul', {}, L.map(function (x) {
        var b = el('button', { class: 'pill', type: 'button', 'aria-label': 'Copy link ' + x.t }, ['Copy link']); b.onclick = function () { copyText(x.u, b); };
        return el('li', {}, [el('span', {}, [x.t]), el('b', {}, [x.p == null ? '' : x.p + '%']), b]);
      })), el('div', { class: 'msg' }, [tin]), el('div', { class: 'cta' }, [cp].concat(ca ? [ca] : [])), window.PKBe ? (function () {
        var bao = el('p', { class: 'sub', role: 'status' }), g = el('button', { class: 'btn', type: 'button' }, ['Giao lại trên trang của bé']); g.onclick = function () { g.disabled = true; bao.textContent = 'Đang giao…'; PKBe.giao({ lop: c.lop, n: s[0], k: s[1] }, L.map(function (x) { return { u: x.u, t: o.u ? x.t : /^Cả /.test(x.t) ? o.ten : o.ten + ' · ' + x.t }; })).then(function (t) { bao.textContent = t; g.disabled = /^✓/.test(t); }); };
        return el('div', { style: 'margin-top:10px' }, [g, bao]);
      })() : '']));
    };
    if (o.u) return ve([{ t: o.ten, u: linkGiao(c, o.u, o.t), p: o.p }]);
    var url = new URL(o.dir, WEB).href, caDay = { t: 'Cả ' + o.ten, u: linkGiao(c, url), p: o.p };
    var nut = function () { var b = el('button', { class: 'btn white', type: 'button' }, ['Copy link cả ' + o.ten]); b.onclick = function () { copyText(caDay.u, b); }; return b; };
    dayEx(o.dir).then(function (E) {
      return dayScore(c, s, E.map(function (x) { return x.u; })).catch(function () { return null; }).then(function (k) {
        if (!d.isConnected) return;
        var L = k ? E.filter(function (x) { return k[x.u] && k[x.u][1] < LAI; }).map(function (x) { return { t: x.t, u: linkGiao(c, x.u), p: k[x.u][1] }; }) : [];
        if (L.length) ve(L, nut(), 'Các bài dưới ' + LAI + '%:');
        else ve([caDay], null, 'Chưa xem được điểm từng bài, nên đây là link cả ' + o.ten + '.');
      });
    }).catch(function () { if (d.isConnected) ve([caDay], null, 'Chưa xem được điểm từng bài, nên đây là link cả ' + o.ten + '.'); });
  }
  /* ô điểm dưới 80%: thêm nút 🔁 Link, bấm cả ô cũng được */
  function oLai(td, c, s, o) {
    var b = el('button', { class: 'lai-b', type: 'button', 'aria-label': 'Lấy link làm lại ' + o.ten + ' cho ' + nick(s) }, ['🔁 Link']);
    td.classList.add('lai-o'); td.append(b); b.onclick = function (e) { e.stopPropagation(); lamLai(c, s, o); }; return xemO(td, c, s, o.dir ? o.dir.replace(/\/$/, '') : '', o.u); 
  }
  /* ô bé chưa làm: nút copy link bài đó */
  function oChua(td, c, s, t, u) {
    var b = el('button', { class: 'lai-b', type: 'button', 'aria-label': 'Copy link ' + t + ' cho ' + nick(s) }, ['🔗 Link']); td.classList.add('chua-o');
    b.onclick = function (e) { e.stopPropagation(); copyText(u, b); }; td.append(b); return td;
  }
  /* mọi bài bé chưa xong, mới nhất trước: k = 'chua' (chưa làm), 'thieu' (chưa làm đủ), 'thap' (dưới 80%) */
  function chuaXong(c, r, i) {
    var L = [];
    camOf(c).forEach(function (a) {
      var y = camKhop(a, r).y[i], v = y && y[1] && +y[3] > 0 ? Math.floor(100 * y[2] / y[3] + 1e-6) : null; if (!y || y[1] && (v == null || v >= LAI)) return;
      L.push({ k: y[1] ? 'thap' : 'chua', t: a.x.t, u: linkGiao(c, a.x.u, a.x.t), g: y[1] ? v + '%' : hanBe(a.x, y) ? (hanBe(a.x, y) < Date.now() ? 'quá hạn ' : 'hạn ') + dmy(hanBe(a.x, y)) : 'chưa làm' });
    });
    r.d.slice().reverse().forEach(function (x) {
      var v = x.m[i], n = exOf(x.k), dir = dayDir(x.k), k = !v ? 'chua' : n && v[2] < n ? 'thieu' : v[1] < LAI ? 'thap' : ''; if (!dir || !k) return;
      L.push({ k: k, t: [weekOf(x), x.t].filter(Boolean).join(' · '), u: linkGiao(c, new URL(dir, WEB).href), g: k === 'chua' ? 'chưa làm' : k === 'thieu' ? 'làm ' + v[2] + '/' + n + ' bài' : v[1] + '%' });
    });
    return L;
  }
  /* nút dưới tên bé → chọn nhiều bài, copy một lần */
  function chonBai(c, s, L) {
    var be = nick(s), d = el('dialog', { class: 'dlg lai chn' }), no = el('button', { class: 'pill', type: 'button' }, ['✕ Đóng']), O = [];
    var loai = [['chua', 'Chưa làm'], ['thieu', 'Chưa làm đủ'], ['thap', 'Dưới ' + LAI + '%']].filter(function (k) { return L.some(function (x) { return x.k === k[0]; }); });
    var ul = el('ul', {}, L.map(function (x) {
      var o = el('input', { type: 'checkbox' }), b = el('button', { class: 'pill', type: 'button', 'aria-label': 'Copy link ' + x.t }, ['Copy link']); o.checked = x.k !== 'thap'; o.onchange = ve; O.push(o); b.onclick = function () { copyText(x.u, b); };
      return el('li', {}, [el('label', {}, [o, el('span', {}, [x.t])]), el('b', {}, [x.g]), b]);
    }));
    var loc = loai.map(function (k) { var b = el('button', { class: 'pill', type: 'button' }, [k[1] + ' (' + L.filter(function (x) { return x.k === k[0]; }).length + ')']); b._k = k[0]; b.onclick = function () { var bat = b.getAttribute('aria-pressed') !== 'true'; L.forEach(function (x, i) { if (x.k === k[0]) O[i].checked = bat; }); ve(); }; return b; });
    var msg = el('div', { class: 'msg' }), cp = el('button', { class: 'btn', type: 'button' }), lk = el('button', { class: 'btn white', type: 'button' }, ['Chỉ copy link']);
    var chon = function () { return L.filter(function (x, i) { return O[i].checked; }); };
    function ve() {
      var C = chon(); loc.forEach(function (b) { b.setAttribute('aria-pressed', String(L.every(function (x, i) { return x.k !== b._k || O[i].checked; }))); });
      cp.textContent = '📋 Copy tin nhắn (' + C.length + ' bài)'; cp.disabled = lk.disabled = !C.length;
      msg.textContent = C.length ? '📚 ' + be + ' ơi, con làm ' + (C.length > 1 ? C.length + ' bài' : 'bài') + ' này giúp cô nhé!\nLớp ' + c.lop + '\n\n' + C.map(function (x) { return x.t + (x.k === 'chua' ? '' : ' (' + (x.k === 'thap' ? 'lần trước ' : 'mới ') + x.g + ')') + ':\n' + x.u; }).join('\n\n') : 'Tick chọn bài để có tin nhắn.';
    }
    cp.onclick = function () { copyText(msg.textContent, cp); }; lk.onclick = function () { copyText(chon().map(function (x) { return x.u; }).join('\n'), lk); };
    no.onclick = function () { d.close(); }; d.addEventListener('close', function () { d.remove(); });
    d.append(el('div', { class: 'hd2' }, [el('h2', {}, ['Bài chưa xong · ' + be]), no]), el('p', { class: 'sub' }, [c.lop + ' · Tick chọn bài rồi copy một lần để gửi lại.']), el('div', { class: 'chn-l', role: 'group', 'aria-label': 'Chọn nhanh' }, loc), ul, msg, el('div', { class: 'cta' }, [cp, lk]));
    ve(); document.body.append(d); d.showModal();
  }
  /* bấm ô điểm hoặc tên bé → trang của bé (office/be.js) */
  function xemO(td, c, s, day, u) {
    if (!window.PKBe) return td; td.style.cursor = 'pointer'; td.title = 'Bấm để xem bài của ' + nick(s); td.onclick = function () { PKBe.mo({ lop: c.lop, n: s[0], k: s[1], day: day, u: u }); }; return td;
  }
  /* Mẫu 1 "bảng điểm từng lớp": 4 ô số liệu, mỗi bé một dòng, mỗi Day một cột, ô màu theo điểm /10, cột điểm TB */
  function table(c, r) {
    var d = el('dialog', { class: 'dlg xl kq1' }), no = el('button', { class: 'pill', type: 'button' }, ['✕ Close']);
    no.onclick = function () { d.close(); }; d.addEventListener('close', function () { d.remove(); });
    var col = function (v) { return v == null ? 'kn' : v >= 80 ? 'kg' : v >= 50 ? 'ky' : 'kr'; }, ten = function (p) { return (p / 10).toFixed(1).replace(/\.0$/, ''); };
    var avgOf = function (a) { a = a.filter(function (x) { return x != null; }); return a.length ? a.reduce(function (t, x) { return t + x; }, 0) / a.length : null; };
    var best = function (x, i) { return x.m[i] ? x.m[i][1] : null; };
    var cells = 0, done = 0, all = [], low = 0;
    var head = el('tr', {}, [el('th', { class: 'n', scope: 'col' }, ['Student'])].concat(r.d.map(dayHead), [el('th', { scope: 'col' }, ['Average'])]));
    var rows = r.s.map(function (s, i) {
      var vs = r.d.map(function (x) { return best(x, i); }), a = avgOf(vs);
      vs.forEach(function (v) { cells++; if (v != null) { done++; all.push(v); } });
      if (a != null && a < 50) low++;
      return el('tr', {}, [xemO(el('th', { class: 'n', scope: 'row', title: s[0] }, [nick(s), el('small', {}, [s[1] ? s[0] : ''])]), c, s)].concat(r.d.map(function (x) {
        var v = x.m[i], k = mark(v, x.k);
        var td = el('td', { class: col(v ? v[1] : null), title: k.w }, [v && v[0] < 50 && v[1] >= 100 ? '⚠ ' : '', k.f ? el('small', {}, [k.f + ' → ']) : '', v ? ten(v[1]) : '–', k.p ? el('em', {}, [k.p + ' exercises']) : '']), dir = v && v[1] < LAI && dayDir(x.k);
        return dir ? oLai(td, c, s, { ten: x.t, sub: weekOf(x), p: v[1], dir: dir }) : v ? xemO(td, c, s, x.k) : dayDir(x.k) ? oChua(td, c, s, x.t, linkGiao(c, new URL(dayDir(x.k), WEB).href)) : td;
      }), [el('td', { class: col(a) + ' av' }, [a == null ? '–' : ten(a)])]));
    });
    var ca = avgOf(all), tot = PKC.total(c);
    var tile = function (big, small) { return el('div', {}, [el('b', {}, [big]), el('small', {}, [small])]); };
    var bar = el('div', { style: 'display:flex;gap:8px;flex-wrap:wrap;margin-left:auto;min-width:min-content' });
    d.append(el('div', { class: 'hd2' }, [el('h2', {}, [c.lop + ' · Homework results']), bar]),
      el('p', { class: 'sub' }, [[String(c.gv || '').replace(/^Ms\.\s*/, 'Ms '), daysEn(c.days), r.s.length + ' students', c.buoi ? 'Lesson ' + c.buoi + '/' + tot : ''].filter(Boolean).join(' · ')]),
      el('div', { class: 'kq1s' }, [tile(cells ? Math.round(100 * done / cells) + '%' : '–', 'homework handed in'), tile(ca == null ? '–' : ten(ca) + '/10', 'class average'),
        tile(String(low), 'students need help (below 5)'), tile(String(r.d.length), 'homework days assigned')]),
      el('div', { class: 'tb', tabindex: '0' }, [el('table', {}, [el('thead', {}, [head]), el('tbody', {}, rows)])]),
      el('div', { class: 'kq1l' }, [['kg', '8 or more'], ['ky', '5 – 7.9'], ['kr', 'below 5'], ['kn', 'not done yet']].map(function (x) { return el('span', {}, [el('i', { class: x[0] }), x[1]]); })),
      el('p', { class: 'tip' }, ['Scores are out of 10. "7 → 10" means 7 on the first try and 10 after trying again. Below 80%: press 🔁 Link to get the link for the student to try again. Not done yet: press 🔗 Link to copy that link, or 📋 under the name to pick several.']));
    camCols(c, r, d.querySelector('table'));
    [].forEach.call(d.querySelector('table').tBodies[0].rows, function (tr, i) {
      var L = chuaXong(c, r, i), n = L.filter(function (x) { return x.k !== 'thap'; }).length; if (!n) return;
      var b = el('button', { class: 'lai-b', type: 'button', 'aria-label': 'Chọn bài chưa xong của ' + nick(r.s[i]) + ' để gửi lại' }, ['📋 ' + n + ' bài chưa xong']); b.onclick = function (e) { e.stopPropagation(); chonBai(c, r.s[i], L); }; tr.cells[0].append(b);
    });
    if (window.PKVideo) PKVideo.mount(c.lop, r, d.querySelector('table'), bar, d.querySelector('.tb'));   /* 🎥 video Facebook + Zalo (office/video.js) */
    if (window.PKC.dd) window.PKC.dd(c, d, r, bar);   /* tài khoản trung tâm: nút Điểm danh (office/phudao.js) */
    bar.append(no); document.body.append(d); d.showModal(); var tb = d.querySelector('.tb'); tb.scrollLeft = tb.scrollWidth;
  }
  document.addEventListener('pkt:items', function () { [].forEach.call(document.querySelectorAll('.cc .res'), paintResults); });
  /* bấm tên lớp trên ô lớp → bảng điểm của lớp */
  /* bấm vào ô lớp (chỗ không phải nút / link) → danh sách học sinh + bảng điểm của lớp */
  document.addEventListener('click', function (e) {
    if (!e.target.closest || e.target.closest('a,button,select,input,label,dialog,.leg,.vd-n,.mt-c')) return;
    var cc = e.target.closest('.cc'), b = cc && cc.querySelector('.res'); if (!b || !b._c) return;
    bang(b._c);
  });
  function bang(c) {   /* bảng điểm của lớp; kính lúp (search/search.js) cũng mở bằng hàm này */
    var r = RES && RES[c.lop];
    if (r || window.PKC.dd) return table(c, r || { s: [], d: [] });
    var d = el('dialog', { class: 'dlg' }), no = el('button', { class: 'pill', type: 'button' }, ['✕ Close']);
    no.onclick = function () { d.close(); }; d.addEventListener('close', function () { d.remove(); });
    d.append(el('div', { class: 'hd2' }, [el('h2', {}, [c.lop]), no]), el('p', {}, [RES ? 'No students or homework results for this class yet.' : 'Homework results are still loading. Please try again in a moment.']));
    document.body.append(d); d.showModal();
  }
  function resBox(c) { var b = el('div', { class: 'res' }); b._c = c; paintResults(b); return b; }
  function loadResults(ep, gv, pw) {
    TOI = { ep: ep, gv: gv, pw: pw };
    if (window.PKVideo) PKVideo.init(ep, gv, pw);
    return Promise.all([fetch(ep, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'results', gv: gv, pw: pw }) }).then(function (r) { return r.json(); }),
      fetch(ROOT + 'office/days.json').then(function (r) { return r.json(); }).catch(function () { return {}; })]).then(function (x) {
      if (!x[0].ok || !x[0].res) return;   /* Apps Script bản cũ chưa có phần này: thẻ lớp giữ như trước */
      RES = x[0].res; DAYS = x[1]; window.PKC.res = RES; document.dispatchEvent(new CustomEvent('pkc:results'));
      [].forEach.call(document.querySelectorAll('.cc .res'), paintResults);
      var k = document.getElementById('leg'); if (k) k.replaceChildren(legend());
    }).catch(function () {});
  }
  (function () {   /* nhãn Speaking test đứng đầu tên lớp, màu vàng → cam → đỏ theo tiến độ khóa */
    var st = document.createElement('style');
    st.textContent = '.cc:has(>.y26){position:relative}.cc>.y26{position:absolute;top:10px;right:10px;background:#8b8f9c;color:#fff;border-radius:99px;padding:2px 10px;font-weight:800;font-size:12.5px;line-height:1.4}' +
      '.top.tst-first{justify-content:flex-start;gap:12px}.top.tst-first .tst{margin:0;order:-1}' +
      '.tst.tst-y{background:#FFD84D;color:#33479C}.tst.tst-o{background:#F5931E;color:#fff}.tst.tst-r{background:#C8102E;color:#fff}' +
      '.cc .nx{align-self:flex-start;border-radius:99px;padding:5px 14px;font-weight:800;font-size:16px;margin:2px 0 8px;color:#fff}.nx-sp{background:#C8102E;animation:pkNx 1.6s infinite}.nx-mk{background:#7B3FE4;animation:pkNx 1.6s infinite}.nx-td{background:#0E8A4B}' +
      '@keyframes pkNx{0%,100%{box-shadow:0 0 0 0 rgba(200,16,46,.45)}50%{box-shadow:0 0 0 8px rgba(200,16,46,0)}}@media (prefers-reduced-motion:reduce){.cc .nx{animation:none}}' +
      '.sg{display:flex;gap:5px;margin:8px 0 4px}.sg>div{min-width:0}.sg .br{display:block;height:14px;border-radius:99px;background:#fff;overflow:hidden;margin-bottom:6px}.sg .br i{display:block;height:100%;background:#F5931E}.sg .ok .br i{background:#0E8A4B}.sg b{display:block;font-size:15px;line-height:1.2;color:#5B5F80}.sg small{display:block;font-size:13px;font-weight:700;line-height:1.35;color:#5B5F80}.sg .ok b{color:#0B6B3A}.sg .nxt b,.sg .nxt .dt{color:#B3101F}.cc p.mk1{font-size:14px;font-weight:800;color:#5B2BB5;margin:4px 0 0}' +
      '.kq1 .sub{color:#5B5F80;font-weight:700;margin:0 0 12px}.kq1s{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:0 0 14px}.kq1s>div{background:#F4F6FF;border-radius:16px;padding:10px 14px}.kq1s b{display:block;font:800 26px "Baloo 2",Nunito,sans-serif;color:#33479C}.kq1s small{font-weight:700;color:#5B5F80;font-size:13px}' +
      '.kq1 table{border-collapse:separate;border-spacing:4px}.kq1 td{border-radius:10px;font-weight:800;text-align:center;padding:7px 8px}.kq1 td.kg{background:#CDEBD9;color:#12512F}.kq1 td.ky{background:#FFE88A;color:#4A3A00}.kq1 td.kr{background:#FBD0CC;color:#8A1B12}.kq1 td.kn{background:#fff;color:#9a9db3;box-shadow:inset 0 0 0 2px #D5D7E2}.kq1 td small,.kq1 td em{display:block;font-size:11px;font-weight:700;font-style:normal;opacity:.8}' +
      '.kq1l{display:flex;flex-wrap:wrap;gap:4px 16px;margin:12px 0 0;color:#5B5F80;font-weight:700;font-size:14px}.kq1l i{display:inline-block;width:16px;height:16px;border-radius:5px;margin-right:6px;vertical-align:-3px}.kq1l .kg{background:#CDEBD9}.kq1l .ky{background:#FFE88A}.kq1l .kr{background:#FBD0CC}.kq1l .kn{background:#fff;box-shadow:inset 0 0 0 2px #D5D7E2}@media(max-width:700px){.kq1s{grid-template-columns:1fr 1fr}}' +
      '.kq1 th small.wk{display:block;width:max-content;margin:0 auto 3px;background:#33479C;color:#fff;border-radius:99px;padding:2px 10px;font-size:12.5px;font-weight:800;white-space:nowrap}' +
      '.kq1 td.lai-o{cursor:pointer}.lai-b{display:block;margin:4px auto 0;font:800 12.5px/1 Nunito,sans-serif;white-space:nowrap;background:#fff;color:#33479C;border:2px solid #33479C;border-radius:99px;padding:5px 9px;cursor:pointer}.lai-o:hover .lai-b{background:#33479C;color:#fff}.lai-b:focus-visible{outline:3px solid #F5931E;outline-offset:2px}' +
      '.lai .cta .btn.white{border:2px solid #33479C;box-shadow:none}.lai .sub{color:#5B5F80;font-weight:700;margin:0 0 10px}.lai ul{list-style:none;margin:0 0 12px;padding:0}.lai li{display:grid;grid-template-columns:1fr auto auto;gap:10px;align-items:center;padding:8px 0;border-top:1px solid #ECEBF3;font-weight:700}.lai li b{color:#A3121F}.lai .msg{white-space:pre-wrap;overflow-wrap:anywhere;max-height:220px;overflow:auto;background:#FFFBE8;border:2px dashed #FFD36B;border-radius:12px;padding:10px 12px;font-size:14.5px;margin:0 0 12px}' +
      '.lai-b[hidden]{display:none}.cgn{display:flex;flex-wrap:wrap;gap:7px;margin-top:9px}.cgn .mini{min-height:40px;padding:8px 14px;font-size:14px}.mini.han{min-height:40px;padding:8px 14px;font-size:14px;background:#33479C;color:#fff}.kq1 td em:empty{display:none}.kq1 th.n .lai-b{margin:5px 0 0}.chn li{grid-template-columns:minmax(0,1fr) auto auto}.chn li label{display:flex;gap:10px;align-items:center;min-height:44px;cursor:pointer;overflow-wrap:anywhere}.chn input{width:24px;height:24px;flex:none;margin:0;accent-color:#33479C}.chn li b{white-space:nowrap;font-size:14px}.chn-l{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 6px}.chn-l .pill[aria-pressed=true]{background:#33479C;color:#fff}.chn .btn:disabled{opacity:.5;cursor:default}@media(max-width:560px){.chn li{grid-template-columns:minmax(0,1fr) auto;gap:2px 10px}.chn li label{grid-column:1/-1}.chn li b{padding-left:34px}}' +
      '.cc:has(.res){cursor:pointer}.cc:has(.res.has-kq) h3:hover{text-decoration:underline}' +
      '.st3{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:10px 0 6px}.st3>div{background:rgba(255,255,255,.75);border-radius:10px;padding:6px 4px;text-align:center}.st3 b{display:block;font-size:17px;color:#33304a}.st3 small{display:block;font-size:11px;color:#8a7d55;line-height:1.2}' +
      '.st3b{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px}.mini{font:800 12.5px/1 "Nunito",system-ui,sans-serif;border:2px solid #33479C;background:#fff;color:#33479C;border-radius:99px;padding:6px 10px;cursor:pointer}.mini.warm{background:#F5931E;border-color:#F5931E;color:#fff}' +
      '.tst.est.tst-y{background:#fff;color:#8a6d00;box-shadow:inset 0 0 0 2px #FFD84D}.tst.est.tst-o{background:#fff;color:#c66a00;box-shadow:inset 0 0 0 2px #F5931E}.tst.est.tst-r{background:#fff;color:#C8102E;box-shadow:inset 0 0 0 2px #C8102E}';
    document.head.appendChild(st);
  })();
  window.PKC = { linkDay: linkDay, baiCuoi: baiCuoi, bang: bang, week: weekOf, planOf: planOf, total: total, loadResults: loadResults, study: study, shareBtn: shareBtn, shareTool: shareTool, printNote: printNote, el: el, old: old, y26: y26, road: road, roadTag: roadTag, card: card, resBox: resBox, soon: soon, tests: tests, mocks: mocks, nextTest: nextTest, isEnded: isEnded };
})();
