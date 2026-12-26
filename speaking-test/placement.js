/* 🎤 Placement Test (Speaking đầu vào) cho Dashboard và Office:
   mỗi cấp độ một thẻ, có nút mở bản web và nút tải PDF (phiếu chấm, câu hỏi test, tranh).
   Mục TEN gồm đề Mock test (trang làm bài trên web) và Placement Test: PKPlace.mount(div) (Office, Dashboard).
   Dùng: PKPlace.box(base) → trả về một <section>; base là đường dẫn tới thư mục speaking-test/ (vd '../speaking-test/'). */
(function () {
  var L = [
    { n: 'Starters', s: 'starters', c: 'Pre A1', f: [['Phiếu chấm', 'phieu-cham'], ['Câu hỏi test', 'cau-hoi'], ['Tranh', 'tranh']] },
    { n: 'Movers', s: 'movers', c: 'A1', de: 3 },
    { n: 'Flyers', s: 'flyers', c: 'A2', de: 3 },
    { n: 'KET', s: 'ket', c: 'A2 Key', f: [['Phiếu chấm', 'phieu-cham'], ['Đề test (câu hỏi + tranh)', 'de-test']] },
    { n: 'PET', s: 'pet', c: 'B1 Preliminary', f: [['Phiếu chấm', 'phieu-cham'], ['Đề test (câu hỏi + tranh)', 'de-test']] }
  ];
  function el(t, a, kids) {
    var e = document.createElement(t);
    Object.keys(a || {}).forEach(function (k) { e.setAttribute(k, a[k]); });
    (kids || []).forEach(function (k) { if (k != null) e.append(k); });
    return e;
  }
  function pdf(base, file, label) {
    return el('a', { class: 'pill', href: base + 'pdf/' + file + '.pdf', download: '', target: '_blank', rel: 'noopener' }, ['⬇ ' + label]);
  }
  function card(base, x) {
    var rows = [];
    if (x.de) {
      rows.push(el('div', { class: 'plr' }, [pdf(base, x.s + '-phieu-cham', 'Phiếu chấm')]));
      for (var i = 1; i <= x.de; i++) {
        rows.push(el('div', { class: 'plr' }, [el('b', {}, ['Đề ' + i]),
          el('a', { class: 'pill', href: base + x.s + '/?t=' + i, target: '_blank', rel: 'noopener' }, ['Mở trên web']),
          pdf(base, x.s + '-de' + i + '-cau-hoi', 'Câu hỏi test'), pdf(base, x.s + '-de' + i + '-tranh', 'Tranh')]));
      }
    } else {
      rows.push(el('div', { class: 'plr' }, [el('a', { class: 'pill', href: base + x.s + '/', target: '_blank', rel: 'noopener' }, ['Mở trên web'])]
        .concat(x.f.map(function (f) { return pdf(base, x.s + '-' + f[1], f[0]); }))));
    }
    return el('div', { class: 'plc' }, [el('h3', {}, [x.n, el('small', {}, [x.c])])].concat(rows));
  }
  /* đề Mock test trên web: giáo viên đã có link từng đề trong lesson plan */
  function mock() {
    var B = [['Starters', 'starters'], ['Movers', 'movers'], ['Flyers', 'flyers'], ['KET', 'ket'], ['KET Compact', 'ket-compact'], ['PET', 'pet']];
    return el('section', { class: 'plx' }, [el('h2', {}, ['📝 Mock test']), el('p', {}, ['Đề thi thử theo cấp độ, học sinh làm bài trên web.']),
      el('div', { class: 'plr' }, B.map(function (b) { return el('a', { class: 'pill', href: '../cambridge/bank/' + b[1] + '/', target: '_blank', rel: 'noopener' }, [b[0]]); }))]);
  }
  /* ✍️ Placement Test – đề viết (Listening, Reading & Writing): placement-test/?l=…&d=…; mã mở đề lấy qua Apps Script pt_ds (chỉ Văn phòng, Tổng) */
  var PT_EP = 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec', PT_LINK = 'https://anhngupeekaboo.github.io/peekabooworksheets/placement-test/';
  var PTL = [['starters', 'Starters', 'Pre A1'], ['movers', 'Movers', 'A1'], ['flyers', 'Flyers', 'A2'], ['ket', 'KET', 'A2 Key'], ['pet', 'PET', 'B1 Preliminary']];
  var LVN = { starters: 'Starters', movers: 'Movers', flyers: 'Flyers', ket: 'KET', pet: 'PET' };
  function ptLink(l, d, key, inDe) { return PT_LINK + '?l=' + l + '&d=' + d + (inDe ? '&in=1' : '') + (key ? '#k=' + encodeURIComponent(key) : ''); }
  function copy(t, b) {
    var done = function () { var o = b.textContent; b.textContent = '✔ Đã chép link'; setTimeout(function () { b.textContent = o; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, function () { prompt('Chép link này gửi học sinh:', t); }); else prompt('Chép link này gửi học sinh:', t);
  }
  function btn(t, f) { var b = el('button', { class: 'pill', type: 'button' }, [t]); b.onclick = function () { f(b); }; return b; }
  function written(st) {
    var g = el('div', { class: 'plg' });
    function draw() {
      g.textContent = '';
      PTL.forEach(function (x) {
        var rows = [1, 2, 3].map(function (d) {
          return el('div', { class: 'plr' }, [el('b', {}, ['Đề ' + d]),
            el('a', { class: 'pill', href: ptLink(x[0], d, st.key), target: '_blank', rel: 'noopener' }, ['Làm online']),
            el('a', { class: 'pill', href: ptLink(x[0], d, st.key, 1), target: '_blank', rel: 'noopener' }, ['🖨 In đề']),
            btn('📤 Giao bài', function (b) { copy(ptLink(x[0], d, st.key), b); })]);
        });
        g.append(el('div', { class: 'plc' }, [el('h3', {}, [x[1], el('small', {}, [x[2]])])].concat(rows)));
      });
    }
    st.redraw = draw; draw();
    return el('section', { class: 'plx' }, [el('h2', {}, ['✍️ Placement Test – Listening, Reading & Writing']),
      el('p', {}, ['Mỗi cấp độ 3 đề. Làm online thì nộp xong tự chấm và gửi kết quả về đây; In đề để làm trên giấy. Giao bài: chép link gửi học sinh qua Zalo.']), g]);
  }
  function pc(x) { return x === '' || x == null ? '–' : x + '%'; }
  function detail(r, o) {
    var ct = r.ct || {}, box = el('div', { class: 'ptd' });
    var S = ct.S || {}, sk = [['🎧 Listening', S.L, r.l], ['📖 Reading', S.R, r.r], ['✍️ Writing', S.W, r.wgv !== '' && r.wgv != null ? r.wgv : r.w]];
    box.append(el('table', { class: 'ptt' }, [el('tr', {}, [el('th', {}, ['Kỹ năng']), el('th', {}, ['Đúng']), el('th', {}, ['%'])])].concat(sk.map(function (s) {
      return el('tr', {}, [el('td', {}, [s[0]]), el('td', {}, [s[1] && s[1][1] ? s[1][0] + '/' + s[1][1] : '–']), el('td', {}, [pc(s[2])])]); }))));
    if (ct.parts) box.append(el('h4', {}, ['Từng part']), el('table', { class: 'ptt' }, [el('tr', {}, [el('th', {}, ['Part']), el('th', {}, ['Đúng']), el('th', {}, ['%'])])].concat(ct.parts.filter(function (p) { return p.t; }).map(function (p) {
      return el('tr', {}, [el('td', {}, [p.n + (p.s === 'W' ? ' (Writing)' : '')]), el('td', {}, [p.c + '/' + p.t]), el('td', {}, [Math.round(100 * p.c / p.t) + '%'])]); }))));
    var cats = ct.cats || {}, ks = Object.keys(cats).sort(function (a, b) { return cats[b] - cats[a]; });
    if (ks.length) box.append(el('h4', {}, ['Nhóm lỗi']), el('div', { class: 'plr' }, ks.map(function (k) { return el('span', { class: 'ptc' }, [k + ': ' + cats[k]]); })));
    if (ct.wrong && ct.wrong.length) {
      var dt = el('details', {}, [el('summary', {}, ['Các câu sai (' + ct.wrong.length + ')'])]);
      dt.append(el('table', { class: 'ptt' }, [el('tr', {}, [el('th', {}, ['Câu']), el('th', {}, ['Bé làm']), el('th', {}, ['Đáp án']), el('th', {}, ['Lỗi'])])].concat(ct.wrong.map(function (w) {
        return el('tr', {}, [el('td', {}, [w.p + ' · ' + w.no]), el('td', {}, [w.a || '(bỏ trống)']), el('td', {}, [w.k]), el('td', {}, [w.cat])]); }))));
      box.append(dt);
    }
    (ct.wr || []).forEach(function (w) {
      box.append(el('h4', {}, ['✍️ ' + w.n + ' · ' + w.words + '/' + w.min + ' từ · ' + (w.pct == null ? 'chưa chấm tự động' : 'tự chấm ' + w.pct + '%')]),
        el('div', { class: 'ptw' }, [w.text || '(chưa viết)']));
      if (w.errs && w.errs.length) box.append(el('ul', { class: 'pte' }, w.errs.map(function (e) {
        return el('li', {}, [el('b', {}, [e.cat + ': ']), e.bad ? el('del', {}, [e.bad]) : null, e.fix ? el('ins', {}, [' → ' + e.fix]) : null, el('span', {}, [' ' + e.msg])]); })));
    });
    if (o && o.EP) {
      var wg = el('input', { type: 'number', min: '0', max: '100', placeholder: 'Writing %', value: r.wgv || '' }), nt = el('textarea', { rows: '2', placeholder: 'Ghi chú, xếp lớp…' }), ms = el('span', { class: 'ptm2' });
      nt.value = r.note || '';
      var sv = btn('💾 Lưu', function () {
        ms.textContent = 'Đang lưu…';
        fetch(o.EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'pt_cham', gv: o.u, pw: o.p, id: r.id, wgv: wg.value, note: nt.value }) })
          .then(function (x) { return x.json(); }).then(function (j) { ms.textContent = j.ok ? '✔ Đã lưu · tổng ' + j.tot + '%' : '⚠️ ' + j.error; if (j.ok) { r.wgv = wg.value; r.note = nt.value; r.tot = j.tot; } })
          .catch(function () { ms.textContent = '⚠️ Chưa lưu được, thử lại nhé.'; });
      });
      box.append(el('h4', {}, ['Giáo viên chấm lại Writing']), el('div', { class: 'plr' }, [wg, sv, ms]), nt);
      if (r.ng) box.append(el('p', { class: 'ptm2' }, ['Đã chấm: ' + r.ng + ' · ' + r.luc]));
    }
    return box;
  }
  function results(o, st) {
    var s = el('section', { class: 'plx' }, [el('h2', {}, ['📊 Kết quả Placement Test'])]), body = el('div', {}, ['Đang tải…']); s.append(body);
    if (!o || !o.EP) { body.textContent = 'Đăng nhập Văn phòng hoặc Tổng để xem kết quả.'; return s; }
    fetch(o.EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'pt_ds', gv: o.u, pw: o.p }) })
      .then(function (x) { return x.json(); }).then(function (j) {
        if (!j.ok) { body.textContent = j.error || 'Chưa xem được kết quả.'; return; }
        if (j.key) { st.key = j.key; st.redraw && st.redraw(); }
        body.textContent = '';
        if (!j.items.length) { body.textContent = 'Chưa có học sinh nào nộp bài.'; return; }
        var f = el('select', { 'aria-label': 'Cấp độ' }, [el('option', { value: '' }, ['Tất cả cấp độ'])].concat(PTL.map(function (x) { return el('option', { value: x[0] }, [x[1]]); })));
        var q = el('input', { type: 'search', placeholder: 'Tìm tên học sinh' }), list = el('div', { class: 'ptl' });
        function draw() {
          list.textContent = ''; var k = q.value.trim().toLowerCase();
          j.items.filter(function (r) { return (!f.value || r.lv === f.value) && (!k || r.ten.toLowerCase().indexOf(k) >= 0); }).forEach(function (r) {
            var d = el('details', { class: 'ptr' }), sm = el('summary', {}, [boo(mat(r.tot)), el('span', { class: 'pt1' }, [el('b', {}, [r.ten]), el('small', {}, [(r.tuoi ? r.tuoi + ' tuổi · ' : '') + (LVN[r.lv] || r.lv) + ' Đề ' + r.de + ' · ' + r.at])]),
              el('span', { class: 'pts2' }, ['L ' + pc(r.l) + ' · R ' + pc(r.r) + ' · W ' + pc(r.wgv !== '' && r.wgv != null ? r.wgv : r.w) + ' · Tổng ' + pc(r.tot)])]);
            d.append(sm); if (r.sdt) d.append(el('p', { class: 'ptm2' }, ['SĐT phụ huynh: ' + r.sdt]));
            d.addEventListener('toggle', function () { if (d.open && !d.dataset.v) { d.dataset.v = 1; d.append(detail(r, o)); } });
            list.append(d);
          });
          if (!list.firstChild) list.textContent = 'Không có kết quả phù hợp.';
        }
        f.onchange = draw; q.oninput = draw; body.append(el('div', { class: 'plr' }, [f, q]), list); draw();
      }).catch(function () { body.textContent = 'Chưa tải được kết quả. Thử lại sau ít phút nhé.'; });
    return s;
  }
  function css() {
    if (document.getElementById('pk-place-css')) return;
    var s = el('style', { id: 'pk-place-css' });
    s.textContent = '.plx{margin:18px 0 10px}.plx>h2{margin:0 0 4px;font-size:24px}.plx>p{margin:0 0 10px;color:#5B5F80}' +
      '.plg{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:12px}' +
      '.plc{background:#fff;border:2px solid #F2E3A6;border-radius:16px;padding:12px 14px}' +
      '.plc h3{margin:0 0 8px;font-size:20px}.plc h3 small{font-weight:600;font-size:14px;color:#5B5F80;margin-left:8px}' +
      '.plr{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:6px 0}.plr b{min-width:42px}' +
      '.ptl{display:grid;gap:8px}.ptr{background:#fff;border:2px solid #F2E3A6;border-radius:14px;padding:10px 14px}.ptr summary{cursor:pointer;font-weight:600}.pts2{display:block;font-weight:800;color:#32469D}' +
      '.ptd h4{margin:12px 0 4px}.ptt{border-collapse:collapse;width:100%;margin:4px 0}.ptt th,.ptt td{border-bottom:1px solid #F2E3A6;padding:5px 8px;text-align:left;vertical-align:top}' +
      '.ptc{background:#FFF1C2;border-radius:999px;padding:4px 12px;font-weight:700}.ptw{white-space:pre-wrap;background:#FFFBEA;border-radius:12px;padding:10px 12px}.pte{margin:6px 0;padding-left:18px}.pte del{color:#b3261e}.pte ins{color:#14663a;text-decoration:none;font-weight:800}.pte span{color:#5B5F80}' +
      '.ptm2{color:#5B5F80;font-size:14px}.plx select,.plx input,.plx textarea{font:600 15px Nunito,sans-serif;padding:8px 12px;border:2px solid #F2E3A6;border-radius:12px}.plx input[type=number]{width:120px}.plx textarea{width:100%;box-sizing:border-box;margin-top:6px}';
    s.textContent += CSS2; document.head.append(s);
  }

  /* ===== 3 mẫu giao diện (PK_MAU = a | b | c, bản xem thử) ===== */
var LV = [['starters', 'Starters', 'Pre A1', 'cuoi'], ['movers', 'Movers', 'A1', 'mu'], ['flyers', 'Flyers', 'A2', 'soi'], ['ket', 'KET', 'A2 Key', 'tai'], ['pet', 'PET', 'B1 Preliminary', 'kinh']];
  var BASE = '../speaking-test/', BOO = '../theme/boo/phang/';
  function a(href, t, cls) { return el('a', { class: cls || 'pill', href: href, target: '_blank', rel: 'noopener' }, [t]); }
  function boo(n, cls) { return el('img', { src: BOO + n + '.png', alt: '', class: cls || '' }); }
  function spk(s) { return L.filter(function (x) { return x.s === s; })[0]; }
  /* nút của 1 đề viết · 1 đề Speaking (d = 0: cấp độ chỉ có 1 đề) · Mock test */
  function nutViet(st, s, d) { return [a(ptLink(s, d, st.key), 'Làm online', 'pill solid'), a(ptLink(s, d, st.key, 1), '🖨 In đề'), btn('📤 Giao bài', function (b) { copy(ptLink(s, d, st.key), b); })]; }
  function nutNoi(s, d) {
    var x = spk(s); if (d) return [a(BASE + s + '/?t=' + d, 'Mở trên web', 'pill solid'), pdf(BASE, s + '-de' + d + '-cau-hoi', 'Câu hỏi'), pdf(BASE, s + '-de' + d + '-tranh', 'Tranh')];
    return [a(BASE + s + '/', 'Mở trên web', 'pill solid')].concat(x.f.filter(function (f) { return f[1] !== 'phieu-cham'; }).map(function (f) { return pdf(BASE, s + '-' + f[1], f[0].replace(/ \(.*| test$/, '')); }));
  }
  function phieu(s) { return pdf(BASE, s + '-phieu-cham', 'Phiếu chấm'); }
  function soNoi(s) { return spk(s).de ? [1, 2, 3] : [0]; }
  function nutMock(s) { return [a('../cambridge/bank/' + s + '/', 'Mở 12 đề', 'pill solid')].concat(s === 'ket' ? [a('../cambridge/bank/ket-compact/', 'KET Compact')] : []); }
  function de(t, nut) { return el('div', { class: 'dk-de' }, [el('b', {}, [t]), el('div', { class: 'plr' }, nut)]); }
  function dau(o) { return el('div', { class: 'dk-h' }, [el('h2', {}, ['📝 Đề kiểm tra']), o || null]); }

  /* mặt Boo theo điểm tổng: cười, đeo kính, xụ mặt, khóc (chỉ quản lý, văn phòng thấy) */
  function mat(t) { return t === '' || t == null ? 'ngai' : t >= 80 ? 'cuoi' : t >= 60 ? 'kinh' : t >= 40 ? 'chan' : 'khoc'; }
  function cotViet(st, s) { return [1, 2, 3].map(function (d) { return de('Đề ' + d, nutViet(st, s, d)); }); }
  function cotNoi(s) { return soNoi(s).map(function (d) { return de(d ? 'Đề ' + d : 'Đề Speaking', nutNoi(s, d)); }).concat([de('Dùng khi chấm', [phieu(s)])]); }

  /* A: tờ sticker Boo trên nền vàng, bấm một Boo thì mở các đề của cấp độ đó */
  function mauA(div, o, st) {
    var to = el('div', { class: 'dk-to' }), hop = el('section', { class: 'dk-hop' }), chon = 'starters', kq = results(o, st), len = btn('📊 Kết quả đã nộp', function () { kq.scrollIntoView({ behavior: 'smooth' }); });
    function cot(b, t, p, k) { return el('div', { class: 'dk-cot' }, [el('div', { class: 'dk-ct' }, [boo(b), el('div', {}, [el('h4', {}, [t]), el('p', {}, [p])])])].concat(k)); }
    function ve() {
      [].forEach.call(to.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.s === chon)); });
      hop.replaceChildren(cot('ngai', 'Placement viết', 'Nghe, đọc, viết. Nộp xong tự chấm', cotViet(st, chon)), cot('wow', 'Placement Speaking', 'Chấm trên web hoặc in ra giấy', cotNoi(chon)), cot('kinh', 'Mock test', 'Đề thi thử, làm trên web', [de('12 đề', nutMock(chon))]));
    }
    LV.forEach(function (x) { var b = el('button', { type: 'button', class: 'dk-st', 'data-s': x[0] }, [boo(x[3]), el('b', {}, [x[1]]), el('small', {}, [x[2]])]); b.onclick = function () { chon = x[0]; ve(); }; to.append(b); });
    st.redraw = ve; ve(); div.append(el('div', { class: 'dk-nen' }, [dau(len), to]), hop, kq);
  }

  /* B: bảng gọn, 4 thẻ có mặt Boo, mỗi cấp độ một hàng */
  function mauB(div, o, st) {
    var T = [['v', 'Placement viết', 'ngai'], ['n', 'Placement Speaking', 'wow'], ['m', 'Mock test', 'kinh'], ['k', 'Kết quả', 'soi']], the = 'v', kq = results(o, st), box = el('div');
    var seg = el('div', { class: 'dk-seg', role: 'group', 'aria-label': 'Loại đề' }, T.map(function (t) { var b = el('button', { type: 'button', 'data-t': t[0] }, [boo(t[2]), t[1]]); b.onclick = function () { the = t[0]; ve(); }; return b; }));
    function o1(t, nut, cls) { return el('div', { class: 'dk-o ' + (cls || '') }, [t ? el('b', {}, [t]) : null, el('div', { class: 'plr' }, nut)]); }
    function ve() {
      [].forEach.call(seg.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.t === the)); });
      if (the === 'k') { box.replaceChildren(kq); return; }
      box.replaceChildren(el('div', { class: 'dk-bang' }, LV.map(function (x) {
        var s = x[0], O = the === 'v' ? [1, 2, 3].map(function (d) { return o1('Đề ' + d, nutViet(st, s, d)); }) : the === 'm' ? [o1('', nutMock(s), 'rong')]
          : spk(s).de ? [1, 2, 3].map(function (d) { return o1('Đề ' + d, nutNoi(s, d)); }) : [o1('Đề', nutNoi(s, 0), 'rong')];
        return el('div', { class: 'dk-hg' }, [el('div', { class: 'dk-ten' }, [boo(x[3]), el('div', {}, [el('h3', {}, [x[1]]), el('small', {}, [x[2]]), the === 'n' ? phieu(s) : null])])].concat(O));
      })));
    }
    st.redraw = ve; ve(); div.append(dau(), seg, box);
  }

  /* C: Boo to đứng bên trái hỏi từng bước, chọn gì thì Boo đổi mặt; phải là các ô chọn */
  function mauC(div, o, st) {
    var S = { t: 'v', s: 'starters', d: 1 }, khung = el('div', { class: 'dk-bo' });
    var T = [['v', 'Placement viết'], ['n', 'Placement Speaking'], ['m', 'Mock test']];
    function hang(ten, k, A) { return el('div', { class: 'dk-hang' }, [el('h3', {}, [ten]), el('div', { class: 'dk-chon' }, A.map(function (x) { var b = el('button', { type: 'button', 'aria-pressed': String(S[k] === x[0]) }, [x[1]]); b.onclick = function () { S[k] = x[0]; if (k !== 'd') S.d = 1; ve(); }; return b; }))]); }
    function ve() {
      var x = LV.filter(function (y) { return y[0] === S.s; })[0], nhieu = S.t === 'v' || S.t === 'n' && spk(S.s).de, loai = T.filter(function (t) { return t[0] === S.t; })[0];
      var nut = S.t === 'v' ? nutViet(st, S.s, S.d) : S.t === 'm' ? nutMock(S.s) : nutNoi(S.s, nhieu ? S.d : 0).concat([phieu(S.s)]);
      khung.replaceChildren(el('div', { class: 'dk-boo' }, [boo(x[3])]), el('div', { class: 'dk-buoc' }, [
        hang('Loại đề', 't', T), hang('Cấp độ', 's', LV.map(function (y) { return [y[0], y[1]]; })), nhieu ? hang('Đề số', 'd', [[1, 'Đề 1'], [2, 'Đề 2'], [3, 'Đề 3']]) : '',
        el('div', { class: 'dk-noi' }, [el('p', {}, ['Boo lấy đề này nhé!']), el('h3', {}, [loai[1] + ' · ' + x[1] + (nhieu ? ' · Đề ' + S.d : '')]), el('div', { class: 'plr' }, nut)])]));
    }
    st.redraw = ve; ve(); div.append(dau(), khung, results(o, st));
  }
  /* màu lấy từ mascot: vàng #FFD62E, vàng nhạt #FFF59A, xanh lá #2F7A17, cam #FF9A3C */
  var CSS2 = '.dk{padding:14px 0 24px;--x:#2F7A17;--v:#FFD62E;--n:#FFF59A;color:#23400F}.dk :is(h2,h3,h4){margin:0;color:#23540F}.dk p{margin:0}.dk-h{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin:4px 0 16px}.dk-h h2{font-size:clamp(28px,4vw,36px)}.dk .plx{margin-top:30px}.dk .plx>h2{margin-bottom:10px}.dk .plx :is(select,input,textarea){background:#fff;color:#23400F;border-color:var(--v)}.dk .ptl{margin-top:12px}.dk :is(button,a):focus-visible{outline:3px solid #FF9A3C;outline-offset:2px}.dk .plr{margin:0}.dk .plr b{min-width:0}' +
    '.dk .pill{min-height:44px;white-space:nowrap;border-color:var(--x);color:var(--x)}.dk .pill:hover{background:var(--n)}.dk .pill.solid{background:var(--x);color:#fff}.dk .pill.solid:hover{background:#23540F}' +
    '.dk .ptr{border:0;border-radius:18px;padding:8px 16px 8px 10px}.dk .ptr summary{list-style:none;display:flex;flex-wrap:wrap;gap:4px 14px;align-items:center}.dk .ptr summary::-webkit-details-marker{display:none}.dk .ptr summary img{width:54px;height:54px;object-fit:contain}.dk .ptr .pt1{flex:1 1 200px;min-width:0}.dk .ptr .pt1 b{display:block;font-size:18px}.dk .ptr .pt1 small{font-size:14.5px;color:#4d6640}.dk .pts2{color:var(--x);font-size:16px}' +
    '.dk-nen{background:var(--v);border-radius:28px 28px 0 0;padding:18px 28px 0}.dk-to{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px;align-items:end}.dk-st{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;padding:16px 8px 14px;border-radius:24px 24px 0 0}.dk-st img{display:block;height:130px;width:100%;object-fit:contain;transition:transform .15s}.dk-st:hover img{transform:translateY(-6px) rotate(-3deg)}.dk-st b{display:block;font:800 23px/1.2 "Baloo 2",Nunito,sans-serif;color:#23540F;margin-top:6px}.dk-st small{font-size:15px;font-weight:700;color:#3f4a05}.dk-st[aria-pressed=true]{background:#fff}' +
    '.dk-hop{background:#fff;border-radius:0 0 28px 28px;padding:22px 28px 26px;display:grid;grid-template-columns:1.2fr 1.2fr .75fr;gap:20px 34px}.dk-ct{display:flex;align-items:center;gap:12px;margin-bottom:8px}.dk-ct img{width:68px;height:68px;object-fit:contain;flex:none}.dk-ct h4{font-size:21px;line-height:1.2}.dk-ct p{font-size:15px;color:#4d6640}.dk-de{padding:8px 0}.dk-de>b{display:block;margin-bottom:5px}' +
    '.dk-seg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.dk-seg button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;font-weight:800;font-size:18px;line-height:1.2;padding:8px 14px;border-radius:20px 20px 0 0;background:var(--n);color:#23540F}.dk-seg img{width:60px;height:60px;object-fit:contain;flex:none}.dk-seg button[aria-pressed=true]{background:var(--x);color:#fff}' +
    '.dk-bang{background:#fff;border-top:8px solid var(--x);border-radius:0 0 24px 24px;overflow:hidden}.dk-hg{display:grid;grid-template-columns:214px repeat(3,minmax(0,1fr));align-items:center}.dk-hg+.dk-hg{border-top:3px solid #FFFBD6}.dk-ten{display:flex;gap:10px;align-items:center;padding:10px 12px;align-self:stretch;background:var(--v)}.dk-hg:nth-child(even) .dk-ten{background:var(--n)}.dk-ten img{width:78px;height:78px;object-fit:contain;flex:none}.dk-ten h3{font-size:22px;line-height:1.1}.dk-ten small{display:block;font-weight:700;font-size:14px;line-height:1.25;color:#3f4a05}.dk .dk-ten .pill{margin-top:6px;font-size:13px;padding:3px 9px;min-height:36px}.dk-o{padding:10px 4px 10px 14px}.dk-o>b{display:block;margin-bottom:5px}.dk-o .plr{gap:4px}.dk .dk-o .pill{font-size:13.5px;padding:5px 7px}.dk-o.rong{grid-column:2/-1}' +
    '.dk-bo{display:grid;grid-template-columns:300px minmax(0,1fr);background:#fff;border-radius:28px;overflow:hidden}.dk-boo{background:var(--v);display:flex;align-items:center;justify-content:center;padding:24px 16px}.dk-boo img{width:210px;height:auto}.dk-buoc{padding:22px 28px 26px;display:grid;gap:16px}.dk-hang h3{font-size:19px;margin-bottom:7px}.dk-chon{display:flex;flex-wrap:wrap;gap:8px}.dk-chon button{all:unset;box-sizing:border-box;cursor:pointer;font-weight:800;font-size:17px;padding:10px 20px;min-height:46px;border-radius:14px;background:#FFFAC8;color:#23540F}.dk-chon button:hover{background:var(--n)}.dk-chon button[aria-pressed=true]{background:var(--x);color:#fff}' +
    '.dk-noi{position:relative;background:var(--n);border-radius:22px;padding:16px 20px 18px}.dk-noi::before{content:"";position:absolute;left:-20px;bottom:34px;border:12px solid transparent;border-right-color:var(--n);border-left:0;border-right-width:21px}.dk-noi p{font-weight:700;color:#3f5a2c}.dk-noi h3{font-size:25px;margin-bottom:12px}.dk .dk-noi .pill{font-size:17px;min-height:50px;padding:8px 20px}.dk .dk-noi .pill:not(.solid){background:#fff}' +
    '@media(max-width:1100px){.dk-hop{grid-template-columns:1fr 1fr}.dk-hg{grid-template-columns:1fr}.dk-o{border-top:1px solid #F5EFB4}.dk-o.rong{grid-column:auto}.dk-bo{grid-template-columns:200px minmax(0,1fr)}.dk-boo img{width:170px}.dk-seg button{font-size:16px;padding:8px}}' +
    '@media(max-width:700px){.dk-nen{padding:14px 12px 12px;border-radius:22px 22px 0 0}.dk-to{grid-template-columns:repeat(6,minmax(0,1fr));gap:8px}.dk-st{grid-column:span 2;border-radius:18px;padding:8px 4px}.dk-st:nth-child(4){grid-column:2/span 2}.dk-st img{height:84px}.dk-st b{font-size:19px;margin-top:2px}.dk-st small{font-size:13px}.dk-hop{grid-template-columns:minmax(0,1fr);padding:16px 14px 20px;border-radius:0 0 22px 22px}.dk .plr .pill{padding:5px 11px}' +
    '.dk-seg{grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}.dk-seg button{border-radius:16px;font-size:15px}.dk-seg img{width:44px;height:44px}.dk-bang{border-radius:20px}.dk-ten img{width:62px;height:62px}.dk-bo{grid-template-columns:minmax(0,1fr)}.dk-boo{padding:12px 0}.dk-boo img{width:120px}.dk-buoc{padding:16px 14px 18px}.dk-chon button{padding:9px 13px;font-size:16px}.dk-noi{padding:14px}.dk-noi::before{display:none}.dk-noi h3{font-size:21px}.dk .dk-noi .pill{padding:6px 14px;font-size:16px}}' +
    '@media(prefers-reduced-motion:reduce){.dk-st img{transition:none}}';
  window.PKPlace = {
    TEN: '📝 Đề kiểm tra',
    box: function (base) {
      css();
      return el('section', { class: 'plx' }, [el('h2', {}, ['🎤 Placement Test – Speaking']),
        el('p', {}, ['Speaking test đầu vào 2027. Mở trên web để chấm trực tiếp, hoặc tải PDF để in.']),
        el('div', { class: 'plg' }, L.map(function (x) { return card(base, x); }))]);
    },
    mount: function (div, EP, u, p) { if (!div.firstChild) { css(); var st = {}, o = EP ? { EP: EP, u: u, p: p } : null; var m = { a: mauA, b: mauB, c: mauC }[window.PK_MAU || 'a'], w = el('div', { class: 'dk' }); m(w, o, st); div.append(w); } }
  };
})();
