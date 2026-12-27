/* 🕘 LỊCH VĂN PHÒNG: ca làm của từng người theo tuần. Web đọc và ghi thẳng vào file "LỊCH LÀM VIỆC TEAM VP" qua Apps Script
   (type: vp, vp_save, vp_undo). "Tổng" sửa được, "Văn phòng" chỉ xem. Kiểu dáng dùng chung với lich.js.
   PKLichVP.mount(root, EP, u, p) */
(function () {
  var THU = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
  var MAU = [['Sáng', '08:00', '11:30'], ['Sáng T7, CN', '07:30', '11:30'], ['Chiều', '14:00', '17:30'], ['Tối', '17:30', '21:00'], ['Chiều + tối', '14:00', '21:00'], ['TEST tối', '19:15', '21:00']];
  var CSS = '.lv .cc-r.me>span.b{outline:1.5px solid #e9dfc0}.lv-sum{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin:14px 0 0}.lv-sum div{background:#fff;border:2px solid #f1dfa0;border-left:6px solid;border-radius:14px;padding:9px 13px}.lv-sum b{display:block;font-size:15px}.lv-sum strong{font-size:22px;color:#22264A}.lv-sum small{display:block;font-size:13px;font-weight:700;color:#6b6140}' +
    '.lv-ca{display:flex;gap:8px;align-items:center;margin:0 0 8px}.lv-ca select{flex:1;min-width:0;height:44px;border:2px solid #E7D68C;border-radius:12px;padding:0 8px;font:700 16px Nunito,sans-serif;background:#fff;color:#22264A}.lv-ca select.mo{color:#8f8667;font-weight:600}.lv-q{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}.lv-q button{all:unset;cursor:pointer;font-weight:800;font-size:13.5px;border:2px solid #E7D68C;border-radius:999px;padding:6px 11px;background:#FFF9DE}.lv-q button:hover{border-color:#33479C}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); }); return e; }
  function btn(t, f, c, a) { return el('button', Object.assign({ type: 'button', class: 'lc-b ' + (c || ''), onclick: f }, a || {}), [t]); }
  function dow(d) { return new Date(d + 'T00:00:00Z').getUTCDay(); }
  function mon(d) { return lcAdd(d, -((dow(d) + 6) % 7)); }
  function dm(d) { return +d.slice(8) + '/' + +d.slice(5, 7); }
  function pm(t) { return +t.slice(0, 2) * 60 + +t.slice(3); }
  function hm(n) { return ('0' + (n / 60 | 0)).slice(-2) + ':' + ('0' + n % 60).slice(-2); }
  function gio(p) { return String(Math.round(p / 0.6) / 100).replace('.', ',') + 'h'; }
  function phut(g) { return g.reduce(function (a, x) { return a + (x[1] ? pm(x[1]) - pm(x[0]) : 0); }, 0); }
  var MOC = []; for (var i = 450; i <= 1275; i += 15) MOC.push(hm(i));

  function mount(root, EP, u, p) {
    PKLich.css(); if (!document.getElementById('lv-css')) { var st = el('style', { id: 'lv-css' }); st.textContent = CSS; document.head.append(st); }
    root.textContent = '';
    /* 2 phần: lịch chính thức / chọn ca tuần tới (chonca.js) */
    var goc = root, cho = el('div', { hidden: '' }), cc = null, tab = el('div', { class: 'lc-v', role: 'group', 'aria-label': 'Phần', style: 'margin:16px 0 0' }, ['🕘 Lịch chính thức', '🗓 Chọn ca tuần'].map(function (t, i) { return el('button', { type: 'button', 'aria-pressed': String(!i), onclick: function () { [].forEach.call(tab.children, function (b, k) { b.setAttribute('aria-pressed', String(k === i)); }); root.hidden = !!i; cho.hidden = !i; if (!i) load(); else if (cc) cc.reload(); else cc = PKChonCa.mount(cho, EP, u, p); } }, [t]); }));
    root = el('div'); goc.append(tab, root, cho);
    var n0 = new Date(), today = n0.getFullYear() + '-' + ('0' + (n0.getMonth() + 1)).slice(-2) + '-' + ('0' + n0.getDate()).slice(-2);
    var box = el('div', { class: 'lc lv' }), dlg = el('dialog', { class: 'lc-d' }), S = null, TA = {}, cho_ = {}, W = mon(today), busy = false, loc = '';
    root.append(box, dlg); box.append(el('p', { class: 'lc-note' }, ['Đang tải lịch văn phòng…']));
    function post(o) { o.gv = u; o.pw = p; return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }).then(function (r) { return r.json(); }); }
    function fail(t) { box.textContent = ''; box.append(el('p', { class: 'lc-err' }, [t])); }
    function take(j) { S = j; TA = {}; cho_ = {}; S.at = {}; j.o.forEach(function (c) { S.at[c.d + '|' + c.ten] = c; }); paint(); }
    function load() { return post({ type: 'vp' }).then(function (j) { j.ok ? take(j) : fail(j.error === 'missing name' ? 'Mục Lịch văn phòng cần bản Apps Script mới. Sau khi bấm Triển khai, tải lại trang.' : j.error); }).catch(function () { fail('Chưa tải được lịch văn phòng. Kiểm tra mạng rồi tải lại trang.'); }); }
    /* lịch TA của tuần đã chốt (từ tuần này trở đi) để đánh dấu ca trực bị trùng; không tải được thì lịch vẫn hiện như thường */
    function layTa(w) {
      if (TA[w] || w < mon(today) || w > lcAdd(mon(today), 35)) return cho_[w] || Promise.resolve(); var K = TA; K[w] = {};
      return cho_[w] = post({ type: 'vc', tuan: w }).then(function (j) { if (!j.ok || !j.chot || !j.ta) return; var ve = function (t) { K[w] = t; if (K === TA && w === W) paint(); }; ve(j.ta); return PKChonCa.taMoi(j.ta, w, post).then(ve); }).catch(function () {});
    }
    function names(ds) { var a = []; ds.forEach(function (d) { (S.nguoi[d] || S.mac).forEach(function (n) { if (a.indexOf(n) < 0) a.push(n); }); }); return a; }
    function col(n) { var i = S.mac.indexOf(n); return PKLich.VP[(i < 0 ? 5 : i) % PKLich.VP.length][1]; }
    function show(n) { return window.PKVP ? PKVP.full(n) : n.replace(/^MS\s/i, 'Ms ').replace(/\s+TA$/, ' (TA)'); }
    /* ca được tính giờ: không OFF; người tính theo giờ mà chỉ tô màu thì chưa tính */
    function tinh(c) { return !c || c.off != null || (c.mau && !S.thang[c.ten]) ? 0 : phut(c.g); }
    function thieu(c) { return c.off == null && ((c.mau && !S.thang[c.ten]) || c.g.some(function (x) { return !x[1]; })); }

    function paint() {
      box.textContent = ''; layTa(W);
      var ds = [0, 1, 2, 3, 4, 5, 6].map(function (i) { return lcAdd(W, i); }), tat = names(ds), ns;
      if (tat.indexOf(loc) < 0) loc = ''; ns = loc ? [loc] : tat;   /* lọc theo nhân viên */
      box.append(el('div', { class: 'lc-top' }, [
        el('div', {}, [btn('◀', function () { W = lcAdd(W, -7); paint(); }, '', { 'aria-label': 'Tuần trước', disabled: W <= S.tu ? '' : null }), el('h2', {}, ['Tuần ' + dm(W) + ' – ' + dm(ds[6])]), btn('▶', function () { W = lcAdd(W, 7); paint(); }, '', { 'aria-label': 'Tuần sau', disabled: lcAdd(W, 7) > S.den ? '' : null }), W !== mon(today) ? btn('Tuần này', function () { W = mon(today); paint(); }) : null]),
        el('div', {}, (S.sua ? [btn('📋 Chép ca tuần trước', copy, 'on'), btn('🕘 Lịch sử', history)] : []).concat([btn('🖨 In / Gửi nhóm', function () { var w = W; /* đợi lịch TA về rồi mới vẽ, để bản in không thiếu Boo; quá 8 giây thì vẽ luôn */ Promise.race([layTa(w), new Promise(function (r) { setTimeout(r, 8000); })]).then(function () { PKIn.vp({ days: ds, ten: tat, o: function (d, n) { return S.at[d + '|' + n]; }, ta: function (d, n) { var c = S.at[d + '|' + n]; return c ? PKChonCa.trungTa(TA[w], n, d, c.g) : []; }, mau: function (n) { return PKLich.VP[Math.max(0, tat.indexOf(n)) % PKLich.VP.length]; }, show: show, ngan: window.PKVP ? PKVP.short : show }); }); })]))]),
        el('p', { class: 'lc-note' }, [S.sua ? 'Bấm vào hàng của từng người để nhập ca, sửa giờ hoặc cho OFF. Giờ ở đây dùng để tính công.' : 'Đây là lịch đã chốt. Muốn chọn ca cho tuần tới, bấm Chọn ca tuần.']));
      box.append(el('div', { class: 'lc-leg', role: 'group', 'aria-label': 'Lọc theo nhân viên' }, [''].concat(tat).map(function (n) { return el('button', { type: 'button', 'aria-pressed': String(n === loc), style: n ? 'color:' + col(n) : null, onclick: function () { loc = n === loc ? '' : n; paint(); } }, [n ? show(n) : 'Tất cả']); })));
      box.append(PKChonCa.luoi(ds, ns, function (n, d) {
        if (S.nguoi[d] && S.nguoi[d].indexOf(n) < 0) return null; var c = S.at[d + '|' + n];
        return { g: c ? c.g : [], ta: c ? PKChonCa.trungTa(TA[W], n, d, c.g) : null, off: c && c.off != null ? c.off : null, nhac: c && thieu(c) ? (c.mau ? 'Chưa ghi giờ' : 'Thiếu giờ ra') : '', bam: S.sua ? function () { edit(d, n); } : null };
      }, true, today));
      /* tổng tháng của tuần đang xem (tháng chứa Thứ 5) */
      var ym = lcAdd(W, 3).slice(0, 7), T = {}; S.o.forEach(function (c) { if (c.d.slice(0, 7) !== ym) return; var t = T[c.ten] = T[c.ten] || { p: 0, n: 0, off: 0, thieu: [] }; if (c.off != null) t.off++; else { t.p += tinh(c); if (tinh(c)) t.n++; if (thieu(c)) t.thieu.push(dm(c.d)); } });
      box.append(el('h2', { style: 'margin:18px 0 0' }, ['Tổng tháng ' + +ym.slice(5)]), el('div', { class: 'lv-sum' }, tat.concat(Object.keys(T)).filter(function (n, i, a) { return a.indexOf(n) === i && (!loc || n === loc); }).map(function (n) {
        var t = T[n] || { p: 0, n: 0, off: 0, thieu: [] }, tuan = ds.reduce(function (a, d) { return a + tinh(S.at[d + '|' + n]); }, 0); return el('div', { style: 'border-left-color:' + col(n) }, [el('b', { style: 'color:' + col(n) }, [show(n)]), el('strong', {}, [gio(t.p)]), el('small', {}, ['Tuần này ' + gio(tuan)]), el('small', {}, [t.n + ' ngày làm' + (t.off ? ' · OFF ' + t.off : '') + (S.thang[n] ? ' · lương tháng' : '')]), t.thieu.length ? el('small', { style: 'color:#c0392b' }, ['Thiếu giờ: ' + t.thieu.join(', ')]) : null]);
      })));
    }

    /* ---------- hộp thoại ---------- */
    function open(k) { dlg.textContent = ''; k.forEach(function (x) { if (x) dlg.append(x); }); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }
    function close() { dlg.close(); }
    function save(viec, ch, err, ok) {
      if (busy) return; busy = true; ok.disabled = true; var t0 = ok.textContent; ok.textContent = 'Đang ghi…'; err.textContent = '';
      post({ type: 'vp_save', viec: viec, ch: ch }).then(function (j) { busy = false; if (!j.ok) { ok.disabled = false; ok.textContent = t0; err.textContent = j.error; return; } close(); take(j); })
        .catch(function () { busy = false; err.textContent = 'Mất kết nối, chưa biết đã ghi hay chưa. Tải lại trang để xem lịch mới nhất.'; });
    }
    function edit(d, n) {
      var c = S.at[d + '|' + n], luc = THU[dow(d)] + ' ' + dm(d), err = el('p', { class: 'lc-err', role: 'alert' }), ten = show(n);
      if (c && c.off != null) {
        var b = btn('✅ Đi làm lại', function () { save(ten + ' đi làm lại ' + dm(d), [{ d: d, ten: n, cu: c.s, moi: c.g.length ? { g: c.g } : null }], err, b); }, 'on');
        open([el('h2', {}, [ten + ' · ' + luc]), el('p', {}, ['OFF: ' + c.off + (c.g.length ? '. Ca cũ: ' + c.g.map(function (g) { return g.join(' – '); }).join(', ') : '')]), err, el('div', { class: 'lc-a' }, [b, btn('Đóng', close)])]); return;
      }
      var R = [0, 1, 2, 3].map(function (i) {
        var g = c && c.g[i] || ['', ''], s = g.map(function (v, k) { var e = el('select', { 'aria-label': (k ? 'Giờ ra ' : 'Giờ vào ') + 'ca ' + (i + 1) }, [el('option', { value: '' }, [k ? 'Giờ ra, VD: ' + ['11:30', '17:30', '21:00', '21:00'][i] : 'Giờ vào, VD: ' + ['08:00', '14:00', '17:30', '19:15'][i]])].concat(MOC.map(function (t) { return el('option', { value: t }, [t]); }))); e.value = v; e.onchange = tot; return e; });
        return { s: s, row: el('div', { class: 'lv-ca' }, [s[0], '–', s[1]]) };
      });
      var see = el('p', { class: 'lc-note' }), why = el('input', { type: 'text', placeholder: 'Lý do OFF, VD: ốm, bận học', maxlength: 60, style: 'width:100%;height:42px;border:2px solid #E7D68C;border-radius:12px;padding:0 11px;font:700 15px Nunito,sans-serif' });
      function val() { var g = []; for (var i = 0; i < 4; i++) { var a = R[i].s[0].value, b = R[i].s[1].value; if (!a && !b) continue; if (!a || !b) return 'Ca ' + (i + 1) + ' còn thiếu giờ vào hoặc giờ ra.'; if (a >= b) return 'Ca ' + (i + 1) + ': giờ ra phải sau giờ vào.'; g.push([a, b]); } g.sort(function (x, y) { return x[0] < y[0] ? -1 : 1; }); for (i = 1; i < g.length; i++) if (g[i][0] <= g[i - 1][1]) return 'Các ca bị chồng hoặc nối liền nhau. Nếu làm liền thì ghi thành một ca.'; return g; }
      function tot() { R.forEach(function (r) { r.s.forEach(function (e) { e.className = e.value ? '' : 'mo'; }); }); var g = val(); see.textContent = typeof g === 'string' ? g : g.length ? 'Tổng ' + gio(phut(g)) : 'Chưa có ca nào.'; }
      var ok = btn('Lưu', function () { var g = val(); if (typeof g === 'string') { err.textContent = g; return; } if (!g.length && !c) { err.textContent = 'Chọn giờ vào và giờ ra.'; return; } save((g.length ? (c ? 'Sửa ca ' : 'Thêm ca ') : 'Xoá ca ') + ten + ' ' + dm(d) + (g.length ? ': ' + g.map(function (x) { return x.join('–'); }).join(', ') : ''), [{ d: d, ten: n, cu: c ? c.s : '', moi: g.length ? { g: g } : null }], err, ok); }, 'on');
      var off = btn('🚫 OFF', function () { save('OFF ' + ten + ' ' + dm(d), [{ d: d, ten: n, cu: c.s, moi: { g: c.g, off: why.value.trim() || 'nghỉ' } }], err, off); }, 'red on');
      tot();
      open([el('h2', {}, [ten + ' · ' + luc]), c && c.g.every(function (g) { return g[1]; }) ? el('div', { class: 'lc-a', style: 'margin-top:10px' }, [el('div', { style: 'flex:1 1 200px' }, [why]), off]) : null, c ? el('hr', { class: 'lc-sep' }) : null,
        el('div', { class: 'lv-q' }, MAU.map(function (m) { return el('button', { type: 'button', onclick: function () { var r = R.filter(function (r) { return !r.s[0].value && !r.s[1].value; })[0]; if (!r) return; r.s[0].value = m[1]; r.s[1].value = m[2]; tot(); } }, ['＋ ' + m[0] + ' ' + m[1] + '–' + m[2]]); }).concat([el('button', { type: 'button', onclick: function () { R.forEach(function (r) { r.s[0].value = r.s[1].value = ''; }); tot(); } }, ['✕ Xoá hết'])]))].concat(R.map(function (r) { return r.row; }), [see, err, el('div', { class: 'lc-a' }, [ok, btn('Đóng', close)])]));
    }
    /* chép ca tuần trước vào các ô còn trống của tuần đang xem */
    function copy() {
      var ch = [], err = el('p', { class: 'lc-err', role: 'alert' }), by = {};
      for (var i = 0; i < 7; i++) { var d = lcAdd(W, i), a = lcAdd(d, -7); (S.nguoi[d] || S.mac).forEach(function (n) { var c = S.at[a + '|' + n]; if (S.at[d + '|' + n] || !c || c.off != null || thieu(c)) return; ch.push({ d: d, ten: n, cu: '', moi: { g: c.g } }); (by[n] = by[n] || []).push(THU[dow(d)].replace('Thứ ', 'T').replace('Chủ nhật', 'CN') + ' ' + c.g.map(function (g) { return g.join('–'); }).join(', ')); }); }
      if (!ch.length) { open([el('h2', {}, ['Không có ca nào để chép']), el('p', {}, ['Tuần này đã có lịch, hoặc tuần trước còn trống.']), el('div', { class: 'lc-a' }, [btn('Đóng', close)])]); return; }
      var ok = btn('Đồng ý, ghi vào lịch', function () { save('Chép ca sang tuần ' + dm(W), ch, err, ok); }, 'on');
      open([el('h2', {}, ['Chép ca sang tuần ' + dm(W) + ' – ' + dm(lcAdd(W, 6))]), el('p', {}, ['Chỉ điền vào ô còn trống, ca đã có giữ nguyên. Ngày OFF tuần trước không chép.']), el('ul', { class: 'lc-l lc-scr' }, Object.keys(by).map(function (n) { return el('li', {}, [el('b', {}, [show(n)]), el('small', {}, [by[n].join(' · ')])]); })), err, el('div', { class: 'lc-a' }, [ok, btn('Huỷ', close)])]);
    }
    function history() {
      var err = el('p', { class: 'lc-err', role: 'alert' });
      open([el('h2', {}, ['Lịch sử thay đổi']), err, S.log.length ? el('ul', { class: 'lc-l lc-scr' }, S.log.map(function (x) {
        var b = x.huy ? null : btn('↶ Hoàn tác', function () {
          if (b.dataset.ok !== '1') { b.dataset.ok = '1'; b.textContent = 'Bấm lần nữa để hoàn tác'; b.classList.add('red'); return; }
          b.disabled = true; post({ type: 'vp_undo', id: x.id }).then(function (j) { if (!j.ok) { b.disabled = false; err.textContent = j.error; return; } close(); take(j); }).catch(function () { err.textContent = 'Mất kết nối. Tải lại trang rồi xem lại.'; });
        });
        return el('li', {}, [el('b', {}, [x.viec]), el('small', {}, [x.luc + ' · ' + x.ai + (x.huy ? ' · đã hoàn tác' : '')]), b]);
      })) : el('p', {}, ['Chưa có thay đổi nào từ web.']), el('div', { class: 'lc-a' }, [btn('Đóng', close)])]);
    }
    load();
    return { reload: load };
  }
  window.PKLichVP = { mount: mount };
})();
