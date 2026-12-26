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
            var d = el('details', { class: 'ptr' }), sm = el('summary', {}, [el('b', {}, [r.ten]), ' · ' + (r.tuoi ? r.tuoi + ' tuổi · ' : '') + (LVN[r.lv] || r.lv) + ' Đề ' + r.de + ' · ' + r.at,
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
  var LV = [['starters', 'Starters', 'Pre A1', '#2563B8', 'starters'], ['movers', 'Movers', 'A1', '#C2410C', 'movers'], ['flyers', 'Flyers', 'A2', '#6B4FBF', 'flyers'], ['ket', 'KET', 'A2 Key', '#1B7F4F', 'ket'], ['pet', 'PET', 'B1 Preliminary', '#1B7F4F', 'pet']];
  var BASE = '../speaking-test/', BOO = '../theme/boo/';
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

  /* A: kệ đề giống Tài liệu giảng dạy, bấm bìa thì mở các đề của cấp độ đó */
  function mauA(div, o, st) {
    var ke = el('div', { class: 'dk-ke' }), hop = el('section', { class: 'dk-hop' }), chon = 'starters', kq = results(o, st), len = btn('📊 Kết quả đã nộp', function () { kq.scrollIntoView({ behavior: 'smooth' }); });
    function ve() {
      [].forEach.call(ke.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.s === chon)); });
      var x = LV.filter(function (y) { return y[0] === chon; })[0]; hop.style.setProperty('--c', x[3]);
      hop.replaceChildren(el('h3', {}, [x[1], el('small', {}, [x[2]])]), el('div', { class: 'dk-3' }, [
        el('div', {}, [el('h4', {}, ['✍️ Placement Test viết']), el('p', {}, ['Listening, Reading & Writing, nộp xong tự chấm'])].concat([1, 2, 3].map(function (d) { return de('Đề ' + d, nutViet(st, chon, d)); }))),
        el('div', {}, [el('h4', {}, ['🎤 Placement Test Speaking']), el('p', {}, ['Chấm trên web hoặc in ra giấy'])].concat(soNoi(chon).map(function (d) { return de(d ? 'Đề ' + d : 'Đề', nutNoi(chon, d)); }), [el('div', { class: 'plr' }, [phieu(chon)])])),
        el('div', { class: 'dk-mock' }, [el('h4', {}, ['🏆 Mock test']), el('p', {}, ['Đề thi thử, làm trên web']), boo('trophy'), el('div', { class: 'plr' }, nutMock(chon))])]));
    }
    LV.forEach(function (x) {
      var b = el('button', { type: 'button', class: 'dk-bia', 'data-s': x[0], style: '--c:' + x[3] }, [el('i'), el('img', { class: 'dk-lg', src: '../assets/home/logo.png', alt: '' }), el('b', {}, [x[1]]), boo(x[4], 'dk-bo'), el('em', {}, [x[2]])]);
      b.onclick = function () { chon = x[0]; ve(); }; ke.append(b);
    });
    st.redraw = ve; ve(); div.append(dau(len), ke, hop, kq);
  }

  /* B: bảng gọn, 4 thẻ trên cùng, mỗi cấp độ một hàng */
  function mauB(div, o, st) {
    var T = [['v', '✍️ Placement viết'], ['n', '🎤 Placement Speaking'], ['m', '🏆 Mock test'], ['k', '📊 Kết quả']], the = 'v', kq = results(o, st), box = el('div');
    var seg = el('div', { class: 'dk-seg', role: 'group', 'aria-label': 'Loại đề' }, T.map(function (t) { var b = el('button', { type: 'button', 'data-t': t[0] }, [t[1]]); b.onclick = function () { the = t[0]; ve(); }; return b; }));
    function o1(t, nut, cls) { return el('div', { class: 'dk-o ' + (cls || '') }, [t ? el('b', {}, [t]) : null, el('div', { class: 'plr' }, nut)]); }
    function ve() {
      [].forEach.call(seg.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.t === the)); });
      if (the === 'k') { box.replaceChildren(kq); return; }
      box.replaceChildren(el('div', { class: 'dk-bang' }, LV.map(function (x) {
        var s = x[0], O = the === 'v' ? [1, 2, 3].map(function (d) { return o1('Đề ' + d, nutViet(st, s, d)); }) : the === 'm' ? [o1('', nutMock(s), 'rong')]
          : spk(s).de ? [1, 2, 3].map(function (d) { return o1('Đề ' + d, nutNoi(s, d)); }) : [o1('Đề', nutNoi(s, 0), 'rong')];
        return el('div', { class: 'dk-hg', style: '--c:' + x[3] }, [el('div', { class: 'dk-ten' }, [boo(x[4]), el('div', {}, [el('h3', {}, [x[1]]), el('small', {}, [x[2]]), the === 'n' ? phieu(s) : null])])].concat(O));
      })));
    }
    st.redraw = ve; ve(); div.append(dau(), seg, box);
  }

  /* C: chọn 3 bước (loại đề, cấp độ, đề số), nút to; kết quả vừa nộp ở cột bên phải */
  function mauC(div, o, st) {
    var S = { t: 'v', s: 'starters', d: 1 }, trai = el('div', { class: 'dk-c1' });
    var T = [['v', 'Placement viết', 'Bé mới, nghe đọc viết', 'write'], ['n', 'Placement Speaking', 'Bé mới, cô chấm nói', 'speak'], ['m', 'Mock test', 'Thi thử cho lớp đang học', 'trophy']];
    function chon(k, v, cls, kids, st2) { var b = el('button', { type: 'button', class: cls, 'aria-pressed': String(S[k] === v), style: st2 || '' }, kids); b.onclick = function () { S[k] = v; if (k !== 'd') S.d = 1; ve(); }; return b; }
    function buoc(n, t, k) { return el('section', { class: 'dk-b' }, [el('h3', {}, [el('span', {}, [String(n)]), t]), k]); }
    function ve() {
      var x = LV.filter(function (y) { return y[0] === S.s; })[0], nhieu = S.t === 'v' || S.t === 'n' && spk(S.s).de, loai = T.filter(function (t) { return t[0] === S.t; })[0];
      var nut = S.t === 'v' ? nutViet(st, S.s, S.d) : S.t === 'm' ? nutMock(S.s) : nutNoi(S.s, nhieu ? S.d : 0).concat([phieu(S.s)]);
      trai.replaceChildren(
        buoc(1, 'Loại đề', el('div', { class: 'dk-l' }, T.map(function (t) { return chon('t', t[0], 'dk-the', [boo(t[3]), el('span', {}, [el('b', {}, [t[1]]), el('small', {}, [t[2]])])]); }))),
        buoc(2, 'Cấp độ', el('div', { class: 'dk-cd' }, LV.map(function (y) { return chon('s', y[0], 'dk-lv', [boo(y[4]), el('b', {}, [y[1]]), el('small', {}, [y[2]])], '--c:' + y[3]); }))),
        nhieu ? buoc(3, 'Đề số', el('div', { class: 'dk-so' }, [1, 2, 3].map(function (d) { return chon('d', d, 'dk-s1', ['Đề ' + d]); }))) : '',
        el('section', { class: 'dk-xong' }, [el('div', {}, [el('small', {}, ['Đề đang chọn']), el('h3', {}, [loai[1] + ' · ' + x[1] + (nhieu ? ' · Đề ' + S.d : '')])]), el('div', { class: 'plr' }, nut)]));
    }
    st.redraw = ve; ve(); div.append(dau(), el('div', { class: 'dk-2' }, [trai, results(o, st)]));
  }
  var CSS2 = '.dk{padding:14px 0 24px}.dk h3,.dk h4{margin:0;color:#32469D}.dk-h{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin:4px 0 16px}.dk-h h2{font-size:clamp(26px,4vw,34px);margin:0}.dk .plx{margin-top:26px}.dk .plx select{background:#fff;color:#22264A}.dk .ptl{margin-top:10px}.dk button:focus-visible,.dk a:focus-visible{outline:3px solid #F7921D;outline-offset:2px}.dk .plr{margin:0}.dk .plr b{min-width:0}.dk .pill{min-height:44px;white-space:nowrap}' +
    '.dk-ke{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:0 34px;padding:0 34px;max-width:1040px;margin:12px auto 0}.dk-ke::after{content:"";grid-column:1/-1;height:16px;margin:0 -34px;border-radius:5px;background:#E3A857;box-shadow:inset 0 -5px 0 #C98A3A,0 8px 14px #8a5a1a2e}' +
    '.dk-bia{border:0;padding:0;background:#fff;width:100%;cursor:pointer;color:#fff;text-align:left;border-radius:4px 10px 10px 4px;overflow:hidden;aspect-ratio:210/270;position:relative;box-shadow:inset 0 0 0 1px #0001,4px 0 10px #5a3c0a40;transition:transform .15s;container-type:inline-size}.dk-bia:hover{transform:translateY(-5px)}.dk-bia[aria-pressed=true]{transform:translateY(-10px);box-shadow:0 0 0 4px #FFD204,4px 0 10px #5a3c0a40}' +
    '.dk-bia i{position:absolute;left:-30%;right:-30%;top:0;height:50%;background:var(--c)}.dk-bia i::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:26%;background:#fff;border-radius:50% 50% 0 0/100% 100% 0 0}.cam .dk-bia .dk-lg{position:absolute;left:8%;top:5%;width:44%;height:auto;background:#fff;border-radius:6px;padding:2.5%}.dk-bia b{position:absolute;left:8%;top:19%;font:800 15cqw/1 "Baloo 2",Nunito,sans-serif;text-transform:uppercase}.cam .dk-bia .dk-bo{position:absolute;left:14%;width:72%;height:44%;object-fit:contain;bottom:13%}.dk-bia em{position:absolute;left:8%;right:8%;bottom:4%;font:700 max(8cqw,12px)/1.2 Nunito,sans-serif;text-align:center;color:#22264A}' +
    '.dk-hop{background:#fff;border:2px solid #F2E3A6;border-top:8px solid var(--c);border-radius:20px;padding:18px 22px 22px;margin-top:26px}.dk-hop h3{font-size:28px;margin-bottom:12px}.dk h3 small{font:700 15px Nunito,sans-serif;color:#5B5F80;margin-left:10px}.dk-3{display:grid;grid-template-columns:1.25fr 1.25fr .7fr;gap:14px 30px}.dk-3 h4{font-size:19px}.dk-3 p{margin:2px 0 10px;color:#5B5F80;font-size:15px}.dk-de{padding:9px 0;border-top:1px solid #F2E3A6}.dk-de>b{display:block;margin-bottom:5px}.dk-mock img{display:block;width:120px;height:auto;margin:6px 0 12px}' +
    '.dk-seg{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px}.dk-seg button{all:unset;box-sizing:border-box;cursor:pointer;font-weight:800;font-size:17px;padding:10px 20px;min-height:46px;border-radius:14px;color:#32469D;background:#fff;border:2px solid #F2E3A6}.dk-seg button[aria-pressed=true]{background:#32469D;border-color:#32469D;color:#fff}' +
    '.dk-bang{background:#fff;border:2px solid #F2E3A6;border-radius:20px;overflow:hidden}.dk-hg{display:grid;grid-template-columns:200px repeat(3,minmax(0,1fr));align-items:center}.dk-hg+.dk-hg{border-top:2px solid #F2E3A6}.dk-ten{display:flex;gap:10px;align-items:center;padding:12px 12px 12px 16px;align-self:stretch;background:color-mix(in srgb,var(--c) 9%,#fff)}.dk-ten img{width:58px;height:58px;object-fit:contain;flex:none}.dk-ten h3{font-size:21px;color:var(--c);line-height:1.1}.dk-ten small{display:block;font-weight:700;font-size:14px;color:#5B5F80}.dk .dk-ten .pill{margin-top:6px;font-size:13px;padding:3px 10px;min-height:36px}.dk-o{padding:12px 6px 12px 14px}.dk-o>b{display:block;margin-bottom:6px}.dk-o .plr{gap:4px}.dk .dk-o .pill{font-size:13.5px;padding:5px 8px}.dk-o.rong{grid-column:2/-1}' +
    '.dk-2{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:26px;align-items:start}.dk .dk-2 .plx{margin:0}.dk .dk-2 .plx h2{font-size:23px;margin-bottom:10px}.dk-b{margin-bottom:20px}.dk-b h3{display:flex;align-items:center;gap:10px;font-size:21px;margin-bottom:10px}.dk-b h3 span{width:32px;height:32px;border-radius:50%;background:#32469D;color:#fff;display:grid;place-items:center;font-size:18px}.dk-l{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}.dk-cd{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}' +
    '.dk-the,.dk-lv,.dk-s1{all:unset;box-sizing:border-box;cursor:pointer;background:#fff;border:2px solid #F2E3A6;border-radius:18px}.dk-the:hover,.dk-lv:hover,.dk-s1:hover{border-color:#E0B21A}.dk-the[aria-pressed=true],.dk-s1[aria-pressed=true]{background:#FFD84D;border-color:#E0B21A}.dk-the{display:flex;align-items:center;gap:10px;padding:12px}.dk-the img{width:62px;height:62px;object-fit:contain;flex:none}.dk-the b{display:block;font-size:17px;line-height:1.2;color:#22264A}.dk-the small{display:block;font-size:14px;font-weight:600;color:#4A4E6E;line-height:1.3;margin-top:2px}' +
    '.dk-lv{text-align:center;padding:10px 6px}.dk-lv img{height:70px;width:100%;object-fit:contain}.dk-lv b{display:block;font-size:18px;color:var(--c)}.dk-lv small{font-size:13px;font-weight:700;color:#5B5F80}.dk-lv[aria-pressed=true]{background:var(--c);border-color:var(--c)}.dk-lv[aria-pressed=true] :is(b,small){color:#fff}.dk-so{display:flex;gap:10px}.dk-s1{font-weight:800;font-size:18px;padding:11px 26px;text-align:center}' +
    '.dk-xong{background:#fff;border:3px solid #32469D;border-radius:22px;padding:16px 20px;display:flex;flex-wrap:wrap;gap:12px 20px;align-items:center;justify-content:space-between}.dk-xong small{font-weight:700;color:#5B5F80}.dk-xong h3{font-size:23px}.dk .dk-xong .pill{font-size:17px;min-height:50px;padding:8px 20px}' +
    '@media(max-width:1100px){.dk-3{grid-template-columns:1fr 1fr}.dk-hg{grid-template-columns:1fr}.dk-ten{padding:10px 14px}.dk-o{border-top:1px solid #F2E3A6}.dk-o.rong{grid-column:auto}.dk-2{grid-template-columns:minmax(0,1fr)}}' +
    '@media(max-width:700px){.dk-ke{grid-template-columns:repeat(3,minmax(0,1fr));gap:0 14px;padding:0 12px}.dk-ke::after{margin:0 -12px}.dk-ke>:nth-child(-n+3){margin-bottom:18px}.dk-3{grid-template-columns:minmax(0,1fr)}.dk-hop{padding:14px 14px 18px}.dk .plr .pill{padding:5px 11px}.dk-mock img{width:90px}.dk-seg{display:grid;grid-template-columns:1fr 1fr}.dk-seg button{font-size:15px;padding:8px 6px;text-align:center}.dk-l{grid-template-columns:minmax(0,1fr)}.dk-the{padding:8px 12px}.dk-the img{width:50px;height:50px}.dk-cd{grid-template-columns:repeat(3,minmax(0,1fr))}.dk-lv img{height:54px}.dk-s1{flex:1;padding:11px 4px}}' +
    '@media(prefers-reduced-motion:reduce){.dk-bia{transition:none}}';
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
