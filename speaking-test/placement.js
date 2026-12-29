/* 📝 Đề kiểm tra: PKPlace.mount(div, EP, u, p, { gv }) (Dashboard, Văn phòng, Giáo viên).
   Placement Test viết (làm online, in, giao cho từng bé), Placement Test Speaking (chấm từng câu, assets/cau.js mở trong khung), Mock test và kết quả (ketqua.js).
   gv: trang Giáo viên, không có Mock test; máy chủ chỉ trả các bé cô đã giao hoặc đã chấm. */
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
  /* ✍️ Placement Test – đề viết (Listening, Reading & Writing): placement-test/?l=…&d=…; mã mở đề lấy qua Apps Script pt_ds (chỉ Văn phòng, Tổng) */
  var PT_EP = 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec', PT_LINK = 'https://anhngupeekaboo.github.io/peekabooworksheets/placement-test/';
  var PTL = [['starters', 'Starters', 'Pre A1'], ['movers', 'Movers', 'A1'], ['flyers', 'Flyers', 'A2'], ['ket', 'KET', 'A2 Key'], ['pet', 'PET', 'B1 Preliminary']];
  var LVN = { starters: 'Starters', movers: 'Movers', flyers: 'Flyers', ket: 'KET', pet: 'PET' };
  function ptLink(l, d, key, inDe, g) { return PT_LINK + '?l=' + l + '&d=' + d + (inDe ? '&in=1' : '') + (g ? '&g=' + g : '') + (key ? '#k=' + encodeURIComponent(key) : ''); }
  function copy(t, b) {
    var done = function () { var o = b.textContent; b.textContent = '✔ Đã chép link'; setTimeout(function () { b.textContent = o; }, 1800); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, function () { prompt('Chép link này gửi học sinh:', t); }); else prompt('Chép link này gửi học sinh:', t);
  }
  function btn(t, f) { var b = el('button', { class: 'pill', type: 'button' }, [t]); b.onclick = function () { f(b); }; return b; }
  function goi(o, d) { return fetch(o.EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: o.u, pw: o.p }, d)) }).then(function (x) { return x.json(); }); }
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
    if (o && o.EP && !o.gv) {
      var wg = el('input', { type: 'number', min: '0', max: '100', placeholder: 'Writing %', value: r.wgv || '' }), nt = el('textarea', { rows: '2', placeholder: 'Ghi chú, xếp lớp…' }), ms = el('span', { class: 'ptm2' });
      nt.value = r.note || '';
      var sv = btn('💾 Lưu', function () {
        ms.textContent = 'Đang lưu…';
        fetch(o.EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'pt_cham', gv: o.u, pw: o.p, id: r.id, wgv: wg.value, note: nt.value, lop: r.lop }) })
          .then(function (x) { return x.json(); }).then(function (j) { ms.textContent = j.ok ? '✔ Đã lưu · tổng ' + j.tot + '%' : '⚠️ ' + j.error; if (j.ok) { r.wgv = wg.value; r.note = nt.value; r.tot = j.tot; } })
          .catch(function () { ms.textContent = '⚠️ Chưa lưu được, thử lại nhé.'; });
      });
      box.append(el('h4', {}, ['Giáo viên chấm lại Writing']), el('div', { class: 'plr' }, [wg, sv, ms]), nt);
      if (r.ng) box.append(el('p', { class: 'ptm2' }, ['Đã chấm: ' + r.ng + ' · ' + r.luc]));
    }
    return box;
  }
  function trangThai(r) { return r.nop || !r.giao ? '' : r.mo ? 'Đã mở đề' : 'Chưa mở'; }
  function results(o, st) {
    var s = el('section', { class: 'plx' }, [el('h2', {}, ['Kết quả Placement Test'])]), body = el('div', {}, ['Đang tải…']), J = null, mo = ''; s.append(body);
    if (!o || !o.EP) { body.textContent = 'Đăng nhập để xem kết quả.'; return s; }
    var f = el('select', { 'aria-label': 'Cấp độ' }, [el('option', { value: '' }, ['Tất cả cấp độ'])].concat(PTL.map(function (x) { return el('option', { value: x[0] }, [x[1]]); })));
    var q = el('input', { type: 'search', placeholder: 'Tìm tên học sinh', 'aria-label': 'Tìm tên học sinh' }), list = el('div', { class: 'ptl' });
    /* bài nộp sau lần mở bảng kết quả gần nhất trên máy này thì gắn chữ Mới nộp, nút trên đầu trang hiện số bài mới */
    var XK = 'pk-pt-xem', xemLuc = localStorage.getItem(XK) || '', cu = '';
    function moi(r) { return !!(r.nop && xemLuc && r.at > xemLuc && !daMo[r.id]); }
    var daMo = {};
    st.dem = function () { return J ? J.items.filter(moi).length : 0; };
    st.daXem = function () { if (!J) return; var m = J.items.reduce(function (a, r) { return r.nop && r.at > a ? r.at : a; }, ''); if (m) localStorage.setItem(XK, m); };
    function mot(r) {
      var tt = trangThai(r), diem = PKKQT.tong(r), d = el('details', { class: 'ptr' }), so = [['S', r.s], ['L', r.l], ['R', r.r], ['W', r.wgv !== '' && r.wgv != null ? r.wgv : r.w]].filter(function (x) { return x[1] !== '' && x[1] != null; });
      d.append(el('summary', {}, [el('span', { class: 'pt1' }, [el('b', {}, [r.ten, moi(r) ? el('em', { class: 'ptmoi' }, ['Mới nộp']) : null]), el('small', {}, [(r.tuoi ? r.tuoi + ' tuổi · ' : '') + (LVN[r.lv] || r.lv) + (r.de ? ' Đề ' + r.de : '') + ' · ' + (r.at ? r.at : 'giao ' + r.giao)])]),
        tt ? el('span', { class: 'ptg' }, [tt]) : null, r.lop ? el('span', { class: 'ptg x' }, [r.lop]) : null, diem != null ? el('span', { class: 'pts2' }, [so.map(function (x) { return x[0] + ' ' + x[1] + '%'; }).join(' · ') + ' · Tổng ' + diem + '%']) : null]));
      function mo1() {
        if (d.dataset.v) return; d.dataset.v = 1; mo = r.id;
        if (r.sdt) d.append(el('p', { class: 'ptm2' }, ['SĐT phụ huynh: ' + r.sdt]));
        var n = [btn(r.sp ? 'Sửa điểm Speaking' : 'Chấm Speaking', function () { st.khung(r.lv, r.de, r); })];
        if (!r.nop && r.giao) n.push(btn('Chép lại link bài test', function (b) { copy(ptLink(r.lv, r.de, st.key, 0, r.id), b); }));
        else if (!r.nop) n.push(btn('Giao Listening & Writing', function () { st.giao(r.lv, r.de || 1, r); }));
        if (r.nop) { var xb = btn('Xem cả bài, khoanh lỗi sai', function () { xemBai(st, r); }); xb.className = 'pill solid'; d.append(el('div', { class: 'plr dk-xb' }, [xb])); }
        if (diem == null) { d.append(el('div', { class: 'plr' }, n)); return; }
        d.append(PKKQT.view(r, { nut: n, onLop: function (l, ms) { ms.textContent = 'Đang lưu…'; goi(o, { type: 'pt_lop', id: r.id, lop: l }).then(function (j) { if (j.ok) r.lop = l; var m = d.querySelector('.kt-ms'); if (m) m.textContent = j.ok ? 'Đã lưu' : j.error; }).catch(function () { var m = d.querySelector('.kt-ms'); if (m) m.textContent = 'Chưa lưu được, thử lại nhé.'; }); } }));
        if (r.nop) { var ct = el('details', { class: 'kt-ct kt' }, [el('summary', {}, ['Bảng điểm từng part, chấm lại Writing'])]); ct.append(detail(r, o)); d.append(ct); }
      }
      d.addEventListener('toggle', function () { if (d.open) mo1(); }); if (mo === r.id) { d.open = true; mo1(); }
      return d;
    }
    function draw() {
      var k = q.value.trim().toLowerCase(), L = J.items.filter(function (r) { return (!f.value || r.lv === f.value) && (!k || r.ten.toLowerCase().indexOf(k) >= 0); });
      list.replaceChildren.apply(list, L.length ? L.map(mot) : ['Không có kết quả phù hợp.']);
    }
    f.onchange = draw; q.oninput = draw;
    st.tai = function (id) {
      if (id) mo = id;
      return goi(o, { type: 'pt_ds' }).then(function (j) {
        if (!j.ok) { body.textContent = j.error || 'Chưa xem được kết quả.'; return; }
        var nay = j.items.map(function (r) { return [r.id, r.at, r.tot, r.mo, r.lop].join(); }).join('|'), giong = J && nay === cu && !id; cu = nay; if (giong) return;
        J = j; if (!xemLuc) { xemLuc = '0'; st.daXem(); xemLuc = localStorage.getItem(XK) || '0'; } if (st.nhan) st.nhan(st.dem()); if (j.key && st.key !== j.key) { st.key = j.key; st.redraw && st.redraw(); }
        if (!j.items.length) { body.textContent = o.gv ? 'Cô chưa giao hoặc chấm bé nào.' : 'Chưa có học sinh nào làm test.'; return; }
        body.replaceChildren(el('div', { class: 'plr' }, [f, q]), list); draw();
      }).catch(function () { if (!J) body.textContent = 'Chưa tải được kết quả. Thử lại sau ít phút nhé.'; });
    };
    st.tai();
    /* trang mở sẵn cả ngày: tự hỏi lại mỗi 2 phút và khi quay lại tab, bài mới nộp hiện ra mà không cần tải lại trang */
    var hen = setInterval(function () { if (!s.isConnected) { if (s.dataset.co) { clearInterval(hen); document.removeEventListener('visibilitychange', ve2); } return; } s.dataset.co = 1; if (!document.hidden && !s.querySelector('dialog,:focus:is(input,textarea,select)')) st.tai(); }, 120000);
    function ve2() { if (!document.hidden && s.isConnected && !s.querySelector('dialog,:focus:is(input,textarea,select)')) st.tai(); }
    document.addEventListener('visibilitychange', ve2);
    return s;
  }

  /* chấm Speaking trong khung phủ cả màn hình; khung gửi điểm lên, trang này lưu bằng tài khoản đang mở */
  function khung(o, st, s, d, be) {
    var f = el('iframe', { src: BASE + s + '/?khung=1&t=' + (d || 1), title: 'Chấm Speaking' }), dl = el('dialog', { class: 'dk-khung' }, [f]), id = '';
    function gui(x) { f.contentWindow.postMessage(Object.assign({ pk: 'spk' }, x), location.origin); }
    function nghe(e) {
      if (e.source !== f.contentWindow || e.origin !== location.origin || !e.data || e.data.pk !== 'spk') return; var m = e.data;
      if (m.v === 'san' && be) gui({ v: 'be', be: be });
      if (m.v === 'dong') dl.close();
      if (m.v === 'luu') { var k = m.kq; goi(o, { type: 'pt_noi', id: k.id, name: k.ten, age: k.tuoi, phone: k.sdt, level: k.lv, de: k.de, s: k.s, sp: k.sp, lop: k.lop }).then(function (j) { if (j.ok) id = j.id; gui({ v: 'xong', ok: j.ok, id: j.id, error: j.error }); }).catch(function () { gui({ v: 'xong', ok: false }); }); }
    }
    window.addEventListener('message', nghe);
    dl.addEventListener('cancel', function (e) { e.preventDefault(); });
    dl.onclose = function () { window.removeEventListener('message', nghe); dl.remove(); document.documentElement.style.overflow = ''; if (id) st.tai(id).then(function () { var x = st.kq.querySelector('details[open]'); if (x) x.scrollIntoView({ block: 'start' }); }); };
    document.documentElement.style.overflow = 'hidden'; st.kq.append(dl); dl.showModal();
  }
  /* giao Listening, Reading, Writing cho một bé: máy chủ tạo dòng của bé rồi trả mã, link có mã nên bé không phải gõ tên */
  function giao(o, st, s, d, be) {
    var P = [['L', 'Listening'], ['R', 'Reading'], ['W', 'Writing']], ten = el('input', { type: 'text', autocomplete: 'off' }), tuoi = el('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off' }), sdt = el('input', { type: 'tel', autocomplete: 'off' }), ms = el('p', { class: 'ptm2', role: 'status' });
    if (be) { ten.value = be.ten; tuoi.value = be.tuoi || ''; sdt.value = be.sdt || ''; }
    var de = el('select', {}, [1, 2, 3].map(function (i) { return el('option', { value: i }, ['Đề ' + i]); })), ck = P.map(function (x) { var c = el('input', { type: 'checkbox', value: x[0] }); c.checked = true; return el('label', { class: 'dk-ck' }, [c, x[1]]); });
    de.value = d; var ok = el('button', { class: 'pill solid', type: 'submit' }, ['Giao test, chép link']), fm = el('form', { class: 'plx' }, [el('h2', {}, ['Giao test ' + LVN[s]]), el('label', {}, ['Họ và tên bé', ten]), el('div', { class: 'dk-2c' }, [el('label', {}, ['Tuổi', tuoi]), el('label', {}, ['SĐT phụ huynh (nếu có)', sdt])]), el('label', {}, ['Đề', de]), el('div', { class: 'plr', role: 'group', 'aria-label': 'Phần làm' }, ck), ms, el('div', { class: 'plr' }, [ok, btn('Đóng', function () { dl.close(); })])]), dl = el('dialog', { class: 'dk-giao' }, [fm]);
    fm.onsubmit = function (e) {
      e.preventDefault(); var ph = ck.filter(function (c) { return c.firstChild.checked; }).map(function (c) { return c.firstChild.value; }).join('');
      if (ten.value.trim().length < 2) { ms.textContent = 'Nhập tên bé trước nhé.'; ten.focus(); return; } if (!ph) { ms.textContent = 'Chọn ít nhất một phần.'; return; }
      ok.disabled = true; ms.textContent = 'Đang giao…';
      goi(o, { type: 'pt_giao', id: be ? be.id : '', name: ten.value, age: tuoi.value, phone: sdt.value, level: s, de: +de.value, phan: ph }).then(function (j) {
        ok.disabled = false; if (!j.ok) { ms.textContent = j.error || 'Chưa giao được.'; return; }
        var l = ptLink(s, +de.value, st.key, 0, j.id), oL = el('input', { type: 'text', readonly: '', 'aria-label': 'Link bài test' }); oL.value = l;
        fm.replaceChildren(el('h2', {}, ['Đã giao cho ' + ten.value.trim()]), el('p', {}, ['Gửi link này cho bé. Bé nộp xong, điểm và lỗi sai hiện ở phần kết quả.']), oL, el('div', { class: 'plr' }, [btn('Chép link', function (b) { copy(l, b); }), btn('Đóng', function () { dl.close(); })])); st.tai();
      }).catch(function () { ok.disabled = false; ms.textContent = 'Chưa giao được, thử lại nhé.'; });
    };
    dl.onclose = function () { dl.remove(); }; st.kq.append(dl); dl.showModal(); ten.focus();
  }
  /* 📄 cả bài của bé: mở đề trong khung, câu sai khoanh đỏ (cambridge/assets/bank.js, ptXem) */
  function xemBai(st, r) {
    var ct = r.ct || {}, f = el('iframe', { src: '../placement-test/?xem=1&l=' + r.lv + '&d=' + (r.de || 1) + (ct.test ? '&t=' + encodeURIComponent(ct.test) : '') + '#k=' + encodeURIComponent(st.key || ''), title: 'Bài làm của ' + r.ten }), dl = el('dialog', { class: 'dk-khung' }, [f]);
    function nghe(e) { if (e.source !== f.contentWindow || e.origin !== location.origin || !e.data || e.data.pk !== 'ptx') return; if (e.data.v === 'san') f.contentWindow.postMessage({ pk: 'ptx', v: 'bai', r: Object.assign({}, r, { sdt: '' }) }, location.origin); if (e.data.v === 'dong') dl.close(); }
    window.addEventListener('message', nghe);
    dl.onclose = function () { window.removeEventListener('message', nghe); dl.remove(); document.documentElement.style.overflow = ''; };
    document.documentElement.style.overflow = 'hidden'; st.kq.append(dl); dl.showModal();
  }
  function css() {
    if (document.getElementById('pk-place-css')) return;
    var s = el('style', { id: 'pk-place-css' });
    s.textContent = '.plx{margin:18px 0 10px}.plx>h2{margin:0 0 4px;font-size:24px}.plx>p{margin:0 0 10px;color:#5B5F80}' +
      '' +
      '.plc{background:#fff;border:2px solid #F2E3A6;border-radius:16px;padding:12px 14px}' +
      '.plc h3{margin:0 0 8px;font-size:20px}.plc h3 small{font-weight:600;font-size:14px;color:#5B5F80;margin-left:8px}' +
      '.plr{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:6px 0}.plr b{min-width:42px}' +
      '.ptl{display:grid;gap:8px}.ptr{background:#fff;border:2px solid #F2E3A6;border-radius:14px;padding:10px 14px}.ptr summary{cursor:pointer;font-weight:600}.pts2{display:block;font-weight:800;color:#32469D}' +
      '.ptd h4{margin:12px 0 4px}.ptt{border-collapse:collapse;width:100%;margin:4px 0}.ptt th,.ptt td{border-bottom:1px solid #F2E3A6;padding:5px 8px;text-align:left;vertical-align:top}' +
      '.ptc{background:#FFF1C2;border-radius:999px;padding:4px 12px;font-weight:700}.ptw{white-space:pre-wrap;background:#FFFBEA;border-radius:12px;padding:10px 12px}.pte{margin:6px 0;padding-left:18px}.pte del{color:#b3261e}.pte ins{color:#14663a;text-decoration:none;font-weight:800}.pte span{color:#5B5F80}' +
      '.ptm2{color:#5B5F80;font-size:14px}.plx select,.plx input,.plx textarea{font:600 15px Nunito,sans-serif;padding:8px 12px;border:2px solid #F2E3A6;border-radius:12px}.plx input[type=number]{width:120px}.plx textarea{width:100%;box-sizing:border-box;margin-top:6px}';
    s.textContent += CSS2 + '.ptmoi{font:800 14px Nunito,sans-serif;background:#A3172E;color:#fff;border-radius:8px;padding:2px 9px;margin-left:9px;vertical-align:2px}.ptso{background:#A3172E;color:#fff;border-radius:8px;padding:2px 9px;margin-left:9px}.dk .dk-xb{margin:14px 0 0}'; document.head.append(s);
  }

  /* ===== Mục Đề kiểm tra (Dashboard, Văn phòng): kiểu tờ đề thi ===== */
  var LV = [['starters', 'Starters', 'Pre A1', '#2563B8'], ['movers', 'Movers', 'A1', '#C2410C'], ['flyers', 'Flyers', 'A2', '#6B4FBF'], ['ket', 'KET', 'A2 Key', '#1B7F4F'], ['pet', 'PET', 'B1 Preliminary', '#B3203A']];
  var BASE = '../speaking-test/';
  function a(href, t, cls) { return el('a', { class: cls || 'pill', href: href, target: '_blank', rel: 'noopener' }, [t]); }
  function spk(s) { return L.filter(function (x) { return x.s === s; })[0]; }
  /* nút của 1 đề viết · 1 đề Speaking (d = 0: cấp độ chỉ có 1 đề) · Mock test */
  function nutViet(st, s, d) { return [a(ptLink(s, d, st.key), 'Làm online', 'pill solid'), a(ptLink(s, d, st.key, 1), 'In đề'), btn('Giao bài', function () { st.giao(s, d); })]; }
  function nutNoi(st, s, d) {
    var x = spk(s), c = btn('Chấm Speaking', function () { st.khung(s, d); }); c.className = 'pill solid'; if (d) return [c, pdf(BASE, s + '-de' + d + '-cau-hoi', 'Câu hỏi'), pdf(BASE, s + '-de' + d + '-tranh', 'Tranh')];
    return [c].concat(x.f.filter(function (f) { return f[1] !== 'phieu-cham'; }).map(function (f) { return pdf(BASE, s + '-' + f[1], f[0].replace(/ \(.*| test$/, '')); }));
  }
  function phieu(s) { return pdf(BASE, s + '-phieu-cham', 'Phiếu chấm'); }
  function soNoi(s) { return spk(s).de ? [1, 2, 3] : [0]; }
  function nutMock(s) { return [a('../cambridge/bank/' + s + '/', 'Mở 12 đề', 'pill solid')].concat(s === 'ket' ? [a('../cambridge/bank/ket-compact/', 'KET Compact')] : []); }
  function dau(t, o) { return el('div', { class: 'dk-h' }, [el('h2', {}, [t]), o || null]); }

  /* tờ đề thu nhỏ: logo, cấp độ, tên bài, số đề; tranh: ảnh trang tranh Speaking */
  var ANH = { starters: 'zoo', ket: 'hobbies', pet: 'part3' };
  function to(x, ten, so, dong, cls, anh) { return el('div', { class: 'dk-to ' + (cls || ''), style: '--c:' + x[3], 'aria-hidden': 'true' }, [el('img', { src: '../assets/home/logo.png', alt: '' }), el('i', {}, [x[2]]), el('b', {}, [x[1]]), el('span', {}, [ten]), el('u', {}, dong.map(function (d) { return el('s', {}, [d]); })), so ? el('em', {}, [so]) : null, anh ? el('img', { class: 'dk-anh', src: BASE + 'img/' + x[0] + '/' + anh + '.jpg', alt: '' }) : null]); }
  function o4(t, k) { return el('section', { class: 'dk-kh' }, [el('h3', {}, [t[0], el('small', {}, [t[1]])]), k]); }

  /* mỗi đề là một tờ giấy có bìa, nút ngay bên dưới */
  function trang(div, o, st) {
    var tab = el('div', { class: 'dk-tab', role: 'group', 'aria-label': 'Cấp độ' }), than = el('div'), chon = 'starters', kq = st.kq = results(o, st), len = btn('Kết quả đã nộp', function () { st.tai().then(function () { st.daXem(); }); kq.scrollIntoView({ behavior: 'smooth' }); });
    st.nhan = function (n) { len.replaceChildren('Kết quả đã nộp', n ? el('b', { class: 'ptso' }, [n + ' bài mới']) : ''); }; st.nhan(st.dem ? st.dem() : 0);
    function mot(t, nut) { return el('div', { class: 'dk-mot' }, [t, el('div', { class: 'plr' }, nut)]); }
    function ve() {
      [].forEach.call(tab.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.s === chon)); });
      var x = LV.filter(function (y) { return y[0] === chon; })[0];
      than.replaceChildren(el('div', { class: o && o.gv ? '' : 'dk-doi' }, [
        o4(['Placement Test Reading and Writing', 'Có cả Listening, nộp xong tự chấm'], el('div', { class: 'dk-ds' }, [1, 2, 3].map(function (d) { return mot(to(x, 'Placement Test', 'Đề ' + d, ['Listening', 'Reading', 'Writing']), nutViet(st, chon, d)); }))),
        o && o.gv ? null : o4(['Mock test', 'Làm trên web'], el('div', { class: 'dk-ds' }, [mot(to(x, 'Mock test', '12 đề', ['Listening', 'Reading', 'Writing'], 'chong'), nutMock(chon))]))].filter(Boolean)),
        o4(['Placement Test Speaking', 'Chấm trên web hoặc in ra giấy'], el('div', { class: 'dk-ds' }, soNoi(chon).map(function (d) { return mot(to(x, 'Speaking', d ? 'Đề ' + d : '', [], 'tranh', d ? 't' + d + '-story' : ANH[chon]), nutNoi(st, chon, d)); }).concat([mot(to(x, 'Phiếu chấm', '', ['Good', 'OK', 'Not yet'], 'bang'), [phieu(chon)])]))));
    }
    LV.forEach(function (x) { var b = el('button', { type: 'button', 'data-s': x[0], style: '--c:' + x[3] }, [x[1], el('small', {}, [x[2]])]); b.onclick = function () { chon = x[0]; ve(); }; tab.append(b); });
    st.khung = function (s, d, be) { khung(o, st, s, d, be); }; st.giao = function (s, d, be) { giao(o, st, s, d, be); };
    st.redraw = ve; ve(); div.append(dau(o && o.gv ? 'Placement Test' : 'Đề kiểm tra', len), tab, than, kq);
  }

  var CSS2 = '.dk{padding:14px 0 24px}.dk :is(h2,h3,h4,p){margin:0}.dk-h{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin:4px 0 16px}.dk-h h2{font-size:clamp(28px,4vw,36px)}.dk .plx{margin-top:32px}.dk .plx>h2{margin-bottom:10px}.dk .plx select{background:#fff;color:#22264A}.dk .ptl{margin-top:12px}.dk :is(button,a):focus-visible{outline:3px solid #F7921D;outline-offset:2px}.dk .plr{margin:0}.dk .plr b{min-width:0}.dk .pill{min-height:44px;white-space:nowrap}' +
    '.dk .ptr{padding:12px 16px}.dk .ptr summary{list-style:none;display:flex;flex-wrap:wrap;gap:2px 14px;align-items:center}.dk .ptr summary::-webkit-details-marker{display:none}.dk .pt1{flex:1 1 200px;min-width:0}.dk .pt1 b{display:block;font-size:17px}.dk .pt1 small{font-size:14.5px;font-weight:600;color:#5B5F80}' +
    '.ptg{background:#FFF1C2;color:#6B4E00;border-radius:8px;padding:3px 10px;font-weight:800;font-size:15px}.ptg.x{background:#DFF2E8;color:#125C38}.dk .ptr>.kt{margin-top:16px}.dk .plx .kt h3{margin:0 0 8px}.dk-khung{position:fixed;inset:0;width:100vw;height:100dvh;max-width:none;max-height:none;border:0;padding:0;margin:0}.dk-khung iframe{display:block;width:100%;height:100%;border:0}.dk-giao{border:0;border-radius:20px;padding:24px;width:min(520px,calc(100vw - 28px));box-sizing:border-box;color:#22264A}.dk-giao::backdrop{background:#22264a80}.dk .dk-giao .plx{margin:0;display:grid;gap:14px}.dk-giao label{font-weight:800;display:grid;gap:5px}.dk-giao :is(input:not([type=checkbox]),select){width:100%;box-sizing:border-box;min-height:46px}.dk-2c{display:grid;grid-template-columns:1fr 2fr;gap:12px}.dk-giao .dk-ck{display:flex;align-items:center;gap:8px;min-height:44px;margin-right:14px}.dk-ck input{width:20px;height:20px}' +
    '.dk-tab{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:22px}.dk-tab button{all:unset;box-sizing:border-box;cursor:pointer;font:800 20px/1.1 "Baloo 2",Nunito,sans-serif;color:var(--c);background:#fff;border-radius:14px;padding:10px 20px;min-height:48px;box-shadow:inset 0 0 0 2px #F2E3A6}.dk-tab small{font:700 14px Nunito,sans-serif;margin-left:8px;color:#5B5F80}.dk-tab button[aria-pressed=true]{background:var(--c);color:#fff;box-shadow:none}.dk-tab button[aria-pressed=true] small{color:#fff}' +
    '.dk-kh{margin-bottom:34px}.dk-kh>h3{font-size:24px;margin-bottom:14px}.dk-kh>h3 small{font:600 15px Nunito,sans-serif;color:#5B5F80;margin-left:12px}.dk-ds{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:22px 28px}.dk-mot .plr{margin-top:14px}.dk-mot .plr .pill{padding:5px 12px}' +
    '.dk-to{position:relative;background:#fff;aspect-ratio:210/250;padding:9% 10%;box-sizing:border-box;box-shadow:0 1px 2px #22264a26,0 8px 20px #22264a1f;border-top:9px solid var(--c);display:flex;flex-direction:column;container-type:inline-size}.cam .dk-to img{width:42%;height:auto;align-self:flex-start}.dk-to i{font:700 max(6.5cqw,13px)/1.2 Nunito,sans-serif;color:#5B5F80;margin-top:13cqw}.dk-to b{font:800 19cqw/1 "Baloo 2",Nunito,sans-serif;color:var(--c)}.dk-to span{font:800 9cqw/1.2 "Baloo 2",Nunito,sans-serif;color:#22264A}.dk-to u{text-decoration:none;margin-top:auto;display:grid;gap:3cqw;padding-right:34cqw}.dk-to s{text-decoration:none;font:600 max(6cqw,12px)/1.25 Nunito,sans-serif;color:#5B5F80;border-bottom:1px solid #D9DCEA;padding-bottom:1cqw}.dk-to em{position:absolute;right:8%;bottom:8%;font:800 10.5cqw/1 "Baloo 2",Nunito,sans-serif;color:#fff;background:var(--c);padding:3.5cqw 5cqw 2.5cqw;border-radius:8px}.dk-to.chong{box-shadow:6px 6px 0 -1px #fff,7px 7px 0 0 #D9DCEA,13px 13px 0 -1px #fff,14px 14px 0 0 #D9DCEA,0 1px 2px #22264a26}.dk-to.bang u{padding-right:0}.cam .dk-to .dk-anh{order:9;position:static;width:100%;height:42%;object-fit:cover;margin-top:auto;border-radius:6px}.dk-to.tranh em{bottom:auto;top:7%;font-size:9cqw}.dk-to.tranh i{margin-top:9cqw}.dk-doi{display:grid;grid-template-columns:3fr 1fr;gap:0 28px}.dk-doi>:first-child .dk-ds{grid-template-columns:repeat(3,minmax(0,1fr))}.dk-doi>:last-child .dk-ds{grid-template-columns:minmax(0,1fr)}' +
    '@media(max-width:1100px){.dk-ds{grid-template-columns:repeat(3,minmax(0,1fr))}}' +
    '@media(max-width:700px){.dk-doi{grid-template-columns:minmax(0,1fr)}.dk-doi>:first-child .dk-ds{grid-template-columns:minmax(0,1fr)}.dk-to.tranh em{font-size:12cqw}.dk-to i{display:none}.dk-to b{margin-top:8cqw}.dk-to s{font-size:10px}.dk-tab{gap:6px}.dk-tab button{font-size:17px;padding:8px 13px;min-height:44px}.dk-tab small{display:none}.dk-ds{grid-template-columns:minmax(0,1fr);gap:14px}.dk-kh>h3 small{display:block;margin:0}.dk-mot{display:grid;grid-template-columns:118px minmax(0,1fr);gap:16px;align-items:center}.dk-mot .plr{margin:0}.dk-to.chong{margin-right:10px}}';
  window.PKPlace = {
    TEN: '📝 Đề kiểm tra',
    mount: function (div, EP, u, p, x) { if (!div.firstChild) { css(); var st = {}, o = EP ? { EP: EP, u: u, p: p, gv: !!(x && x.gv) } : null; var w = el('div', { class: 'dk' }); trang(w, o, st); div.append(w); } }
  };
})();
