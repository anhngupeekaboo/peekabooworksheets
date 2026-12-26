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
    var s = el('section', { class: 'plx' }, [el('h2', {}, ['Kết quả Placement Test'])]), body = el('div', {}, ['Đang tải…']); s.append(body);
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
            var d = el('details', { class: 'ptr' }), sm = el('summary', {}, [el('span', { class: 'pt1' }, [el('b', {}, [r.ten]), el('small', {}, [(r.tuoi ? r.tuoi + ' tuổi · ' : '') + (LVN[r.lv] || r.lv) + ' Đề ' + r.de + ' · ' + r.at])]),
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
var LV = [['starters', 'Starters', 'Pre A1', '#2563B8'], ['movers', 'Movers', 'A1', '#C2410C'], ['flyers', 'Flyers', 'A2', '#6B4FBF'], ['ket', 'KET', 'A2 Key', '#1B7F4F'], ['pet', 'PET', 'B1 Preliminary', '#B3203A']];
  var BASE = '../speaking-test/';
  function a(href, t, cls) { return el('a', { class: cls || 'pill', href: href, target: '_blank', rel: 'noopener' }, [t]); }
  function spk(s) { return L.filter(function (x) { return x.s === s; })[0]; }
  /* nút của 1 đề viết · 1 đề Speaking (d = 0: cấp độ chỉ có 1 đề) · Mock test */
  function nutViet(st, s, d) { return [a(ptLink(s, d, st.key), 'Làm online', 'pill solid'), a(ptLink(s, d, st.key, 1), 'In đề'), btn('Giao bài', function (b) { copy(ptLink(s, d, st.key), b); })]; }
  function nutNoi(s, d) {
    var x = spk(s); if (d) return [a(BASE + s + '/?t=' + d, 'Mở trên web', 'pill solid'), pdf(BASE, s + '-de' + d + '-cau-hoi', 'Câu hỏi'), pdf(BASE, s + '-de' + d + '-tranh', 'Tranh')];
    return [a(BASE + s + '/', 'Mở trên web', 'pill solid')].concat(x.f.filter(function (f) { return f[1] !== 'phieu-cham'; }).map(function (f) { return pdf(BASE, s + '-' + f[1], f[0].replace(/ \(.*| test$/, '')); }));
  }
  function phieu(s) { return pdf(BASE, s + '-phieu-cham', 'Phiếu chấm'); }
  function soNoi(s) { return spk(s).de ? [1, 2, 3] : [0]; }
  function nutMock(s) { return [a('../cambridge/bank/' + s + '/', 'Mở 12 đề', 'pill solid')].concat(s === 'ket' ? [a('../cambridge/bank/ket-compact/', 'KET Compact')] : []); }
  function de(t, nut) { return el('div', { class: 'dk-de' }, [el('b', {}, [t]), el('div', { class: 'plr' }, nut)]); }
  function dau(o) { return el('div', { class: 'dk-h' }, [el('h2', {}, ['Đề kiểm tra']), o || null]); }

  /* tờ đề thu nhỏ: logo, cấp độ, tên bài, số đề; tranh: ảnh trang tranh Speaking */
  var ANH = { starters: 'zoo', ket: 'hobbies', pet: 'part3' };
  function to(x, ten, so, dong, cls, anh) { return el('div', { class: 'dk-to ' + (cls || ''), style: '--c:' + x[3], 'aria-hidden': 'true' }, [el('img', { src: '../assets/home/logo.png', alt: '' }), el('i', {}, [x[2]]), el('b', {}, [x[1]]), el('span', {}, [ten]), el('u', {}, dong.map(function (d) { return el('s', {}, [d]); })), so ? el('em', {}, [so]) : null, anh ? el('img', { class: 'dk-anh', src: BASE + 'img/' + x[0] + '/' + anh + '.jpg', alt: '' }) : null]); }
  function o4(t, k) { return el('section', { class: 'dk-kh' }, [el('h3', {}, [t[0], el('small', {}, [t[1]])]), k]); }

  /* A: tờ đề thi, mỗi đề là một tờ giấy có bìa, nút ngay bên dưới */
  function mauA(div, o, st) {
    var tab = el('div', { class: 'dk-tab', role: 'group', 'aria-label': 'Cấp độ' }), than = el('div'), chon = 'starters', kq = results(o, st), len = btn('Kết quả đã nộp', function () { kq.scrollIntoView({ behavior: 'smooth' }); });
    function mot(t, nut) { return el('div', { class: 'dk-mot' }, [t, el('div', { class: 'plr' }, nut)]); }
    function ve() {
      [].forEach.call(tab.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.s === chon)); });
      var x = LV.filter(function (y) { return y[0] === chon; })[0];
      than.replaceChildren(el('div', { class: 'dk-doi' }, [
        o4(['Placement Test viết', 'Nộp xong tự chấm'], el('div', { class: 'dk-ds' }, [1, 2, 3].map(function (d) { return mot(to(x, 'Placement Test', 'Đề ' + d, ['Listening', 'Reading', 'Writing']), nutViet(st, chon, d)); }))),
        o4(['Mock test', 'Làm trên web'], el('div', { class: 'dk-ds' }, [mot(to(x, 'Mock test', '12 đề', ['Listening', 'Reading', 'Writing'], 'chong'), nutMock(chon))]))]),
        o4(['Placement Test Speaking', 'Chấm trên web hoặc in ra giấy'], el('div', { class: 'dk-ds' }, soNoi(chon).map(function (d) { return mot(to(x, 'Speaking', d ? 'Đề ' + d : '', [], 'tranh', d ? 't' + d + '-story' : ANH[chon]), nutNoi(chon, d)); }).concat([mot(to(x, 'Phiếu chấm', '', ['Good', 'OK', 'Not yet'], 'bang'), [phieu(chon)])]))));
    }
    LV.forEach(function (x) { var b = el('button', { type: 'button', 'data-s': x[0], style: '--c:' + x[3] }, [x[1], el('small', {}, [x[2]])]); b.onclick = function () { chon = x[0]; ve(); }; tab.append(b); });
    st.redraw = ve; ve(); div.append(dau(len), tab, than, kq);
  }

  /* B: bìa hồ sơ, tai bìa là cấp độ, bên trong là danh sách đề theo hàng */
  function mauB(div, o, st) {
    var tai = el('div', { class: 'dk-tai', role: 'group', 'aria-label': 'Cấp độ' }), hs = el('div', { class: 'dk-hs' }), chon = 'starters';
    function hg(ten, mo, nut) { return el('div', { class: 'dk-hg' }, [el('div', {}, [el('b', {}, [ten]), el('small', {}, [mo])]), el('div', { class: 'plr' }, nut)]); }
    function ve() {
      [].forEach.call(tai.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.s === chon)); });
      hs.style.setProperty('--c', LV.filter(function (y) { return y[0] === chon; })[0][3]);
      hs.replaceChildren(
        el('h3', {}, ['Placement Test viết']), el('div', {}, [1, 2, 3].map(function (d) { return hg('Đề ' + d, 'Listening, Reading & Writing', nutViet(st, chon, d)); })),
        el('h3', {}, ['Placement Test Speaking']), el('div', {}, soNoi(chon).map(function (d) { return hg(d ? 'Đề ' + d : 'Đề Speaking', 'Câu hỏi và tranh', nutNoi(chon, d)); }).concat([hg('Phiếu chấm', 'Dùng chung cho cấp độ này', [phieu(chon)])])),
        el('h3', {}, ['Mock test']), el('div', {}, [hg('12 đề thi thử', 'Học sinh làm trên web', nutMock(chon))]));
    }
    LV.forEach(function (x) { var b = el('button', { type: 'button', 'data-s': x[0], style: '--c:' + x[3] }, [x[1]]); b.onclick = function () { chon = x[0]; ve(); }; tai.append(b); });
    st.redraw = ve; ve(); div.append(dau(), el('div', { class: 'dk-2' }, [el('div', {}, [tai, hs]), results(o, st)]));
  }

  /* C: 5 cột màu, mỗi cột một cấp độ; bấm số đề thì các nút mở ngay dưới số đó */
  function mauC(div, o, st) {
    var S = {}, cot = el('div', { class: 'dk-5' }), kq = results(o, st), len = btn('Kết quả đã nộp', function () { kq.scrollIntoView({ behavior: 'smooth' }); });
    function khoi(s, k, ten, A, nut) {
      var m = s + k, d = S[m] == null ? A[0] : S[m];
      return el('div', { class: 'dk-k' }, [el('h4', {}, [ten]), A.length > 1 ? el('div', { class: 'dk-so' }, A.map(function (n) { var b = el('button', { type: 'button', 'aria-pressed': String(n === d), 'aria-label': ten + ' đề ' + n }, [String(n)]); b.onclick = function () { S[m] = n; ve(); }; return b; })) : null, el('div', { class: 'dk-nut' }, nut(d))]);
    }
    function ve() {
      cot.replaceChildren.apply(cot, LV.map(function (x) {
        var s = x[0]; return el('section', { class: 'dk-cot', style: '--c:' + x[3] }, [el('header', {}, [el('h3', {}, [x[1]]), el('small', {}, [x[2]])]),
          khoi(s, 'v', 'Placement viết', [1, 2, 3], function (d) { return nutViet(st, s, d); }), khoi(s, 'n', 'Speaking', soNoi(s), function (d) { return nutNoi(s, d).concat([phieu(s)]); }), khoi(s, 'm', 'Mock test', [0], function () { return nutMock(s); })]);
      }));
    }
    st.redraw = ve; ve(); div.append(dau(len), cot, kq);
  }
  var CSS2 = '.dk{padding:14px 0 24px}.dk :is(h2,h3,h4,p){margin:0}.dk-h{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin:4px 0 16px}.dk-h h2{font-size:clamp(28px,4vw,36px)}.dk .plx{margin-top:32px}.dk .plx>h2{margin-bottom:10px}.dk .plx select{background:#fff;color:#22264A}.dk .ptl{margin-top:12px}.dk :is(button,a):focus-visible{outline:3px solid #F7921D;outline-offset:2px}.dk .plr{margin:0}.dk .plr b{min-width:0}.dk .pill{min-height:44px;white-space:nowrap}' +
    '.dk .ptr{padding:12px 16px}.dk .ptr summary{list-style:none;display:flex;flex-wrap:wrap;gap:2px 14px;align-items:center}.dk .ptr summary::-webkit-details-marker{display:none}.dk .pt1{flex:1 1 200px;min-width:0}.dk .pt1 b{display:block;font-size:17px}.dk .pt1 small{font-size:14.5px;font-weight:600;color:#5B5F80}' +
    '.dk-tab{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px}.dk-tab button{all:unset;box-sizing:border-box;cursor:pointer;font:800 20px/1.1 "Baloo 2",Nunito,sans-serif;color:var(--c);background:#fff;border-radius:14px;padding:10px 20px;min-height:48px;box-shadow:inset 0 0 0 2px #F2E3A6}.dk-tab small{font:700 14px Nunito,sans-serif;margin-left:8px;color:#5B5F80}.dk-tab button[aria-pressed=true]{background:var(--c);color:#fff;box-shadow:none}.dk-tab button[aria-pressed=true] small{color:#fff}' +
    '.dk-kh{margin-bottom:34px}.dk-kh>h3{font-size:24px;margin-bottom:14px}.dk-kh>h3 small{font:600 15px Nunito,sans-serif;color:#5B5F80;margin-left:12px}.dk-ds{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px 28px}.dk-mot .plr{margin-top:14px}.dk-mot .plr .pill{padding:5px 12px}' +
    '.dk-to{position:relative;background:#fff;aspect-ratio:210/250;padding:9% 10%;box-sizing:border-box;box-shadow:0 1px 2px #22264a26,0 8px 20px #22264a1f;border-top:9px solid var(--c);display:flex;flex-direction:column;container-type:inline-size}.cam .dk-to img{width:42%;height:auto;align-self:flex-start}.dk-to i{font:700 max(6.5cqw,13px)/1.2 Nunito,sans-serif;color:#5B5F80;margin-top:13cqw}.dk-to b{font:800 19cqw/1 "Baloo 2",Nunito,sans-serif;color:var(--c)}.dk-to span{font:800 9cqw/1.2 "Baloo 2",Nunito,sans-serif;color:#22264A}.dk-to u{text-decoration:none;margin-top:auto;display:grid;gap:3cqw;padding-right:34cqw}.dk-to s{text-decoration:none;font:600 max(6cqw,12px)/1.25 Nunito,sans-serif;color:#5B5F80;border-bottom:1px solid #D9DCEA;padding-bottom:1cqw}.dk-to em{position:absolute;right:8%;bottom:8%;font:800 10.5cqw/1 "Baloo 2",Nunito,sans-serif;color:#fff;background:var(--c);padding:3.5cqw 5cqw 2.5cqw;border-radius:8px}.dk-to.chong{box-shadow:6px 6px 0 -1px #fff,7px 7px 0 0 #D9DCEA,13px 13px 0 -1px #fff,14px 14px 0 0 #D9DCEA,0 1px 2px #22264a26}.dk-to.bang u{padding-right:0}.cam .dk-to .dk-anh{order:9;position:static;width:100%;height:42%;object-fit:cover;margin-top:auto;border-radius:6px}.dk-to.tranh em{bottom:auto;top:7%;font-size:9cqw}.dk-to.tranh i{margin-top:9cqw}.dk-doi{display:grid;grid-template-columns:3fr 1fr;gap:0 28px}.dk-doi>:first-child .dk-ds{grid-template-columns:repeat(3,minmax(0,1fr))}.dk-doi>:last-child .dk-ds{grid-template-columns:minmax(0,1fr)}' +
    '.dk-2{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);gap:28px;align-items:start}.dk .dk-2 .plx{margin:0}.dk .dk-2 .plx h2{font-size:23px}.dk-tai{display:flex;gap:4px;padding:0 18px}.dk-tai button{all:unset;box-sizing:border-box;cursor:pointer;flex:1;text-align:center;font:800 20px/1 "Baloo 2",Nunito,sans-serif;color:#fff;background:var(--c);padding:13px 6px 11px;min-height:46px;border-radius:14px 14px 0 0;margin-top:8px}.dk-tai button[aria-pressed=true]{margin-top:0;padding-top:18px}.dk-tai button:not([aria-pressed=true]){background:color-mix(in srgb,var(--c) 16%,#fff);color:var(--c)}' +
    '.dk-hs{background:#fff;border-top:10px solid var(--c);border-radius:18px;padding:18px 24px 20px;box-shadow:0 8px 20px #22264a14}.dk-hs h3{font-size:21px;color:var(--c);margin-top:20px}.dk-hs h3:first-child{margin-top:0}.dk-hg{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;justify-content:space-between;padding:9px 0;border-bottom:1px solid #E6E8F2}.dk-hg b{display:block;font-size:17px;line-height:1.25}.dk-hg small{font-size:14.5px;font-weight:600;color:#5B5F80}' +
    '.dk-5{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:12px}.dk-cot{background:#fff;border-radius:20px;overflow:hidden;padding-bottom:14px}.dk-cot header{background:var(--c);color:#fff;padding:14px 16px 11px}.dk-cot header h3{color:#fff;font-size:28px;line-height:1}.dk-cot header small{font-weight:700;font-size:14px}.dk-k{padding:12px 14px 0}.dk-k h4{font:800 16px/1.3 Nunito,sans-serif;color:#22264A;margin-bottom:7px}.dk-so{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:6px}.dk-so button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;font-weight:800;font-size:17px;min-height:42px;line-height:42px;border-radius:10px;color:var(--c);background:color-mix(in srgb,var(--c) 11%,#fff)}.dk-so button[aria-pressed=true]{background:var(--c);color:#fff}.dk-nut{display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1fr);gap:4px}.dk .dk-nut .pill:last-child:nth-child(even){grid-column:1/-1}.dk .dk-nut .pill{font-size:13px;padding:4px 0;border-radius:10px;border-color:#D9DCEA}.dk .dk-nut .pill.solid{grid-column:1/-1;background:#32469D;border-color:#32469D}' +
    '@media(max-width:1100px){.dk-ds{grid-template-columns:repeat(3,minmax(0,1fr))}.dk-2{grid-template-columns:minmax(0,1fr)}.dk-5{grid-template-columns:repeat(auto-fit,minmax(210px,1fr))}}' +
    '@media(max-width:700px){.dk-doi{grid-template-columns:minmax(0,1fr)}.dk-doi>:first-child .dk-ds{grid-template-columns:minmax(0,1fr)}.dk-to.tranh em{font-size:12cqw}.dk-to i{display:none}.dk-to b{margin-top:8cqw}.dk-to s{font-size:10px}.dk-tab{gap:6px}.dk-tab button{font-size:17px;padding:8px 13px;min-height:44px}.dk-tab small{display:none}.dk-ds{grid-template-columns:minmax(0,1fr);gap:14px}.dk-kh>h3 small{display:block;margin:0}.dk-mot{display:grid;grid-template-columns:118px minmax(0,1fr);gap:16px;align-items:center}.dk-mot .plr{margin:0}.dk-to.chong{margin-right:10px}.dk-tai{padding:0 8px;gap:3px}.dk-tai button{font-size:15.5px;padding:12px 2px 10px}.dk-hs{padding:14px 14px 18px}.dk-hs .plr .pill{padding:5px 12px}.dk-5{grid-template-columns:minmax(0,1fr)}}';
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
