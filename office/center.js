/* Trang tổng: dữ liệu trung tâm (file QUAN LY TRUNG TAM) qua Apps Script, thay dần Peekaboo CRM.
   PKCenter.mount(wrap, EP, u, p): thêm thanh mục lên đầu wrap; mục đầu là nội dung sẵn có (Lớp & giao bài).
   Doanh thu, lương, chấm công: nhập thêm mã, kiểm tra ở Apps Script (không lưu mã trong trang). */
(function () {
  var el = function (t, a, k) {
    var e = document.createElement(t);
    for (var x in a || {}) { if (x === 'html') e.innerHTML = a[x]; else if (x.slice(0, 2) === 'on') e[x] = a[x]; else e.setAttribute(x, a[x]); }
    (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); });
    return e;
  };
  var vnd = function (n) { return n ? Number(n).toLocaleString('vi-VN') + ' đ' : '–'; };
  var vdate = function (s) { return s ? s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4) : ''; };
  var fold = function (s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase(); };
  var css = '.pkc-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0}.pkc-tabs button[aria-selected=true]{background:#33479C;color:#fff;border-color:#33479C}' +
    '.pkc-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:10px 0}.pkc-bar input,.pkc-bar select{font:inherit;padding:8px 12px;border:2px solid #d9dcef;border-radius:12px;background:#fff}' +
    '.pkc-t{width:100%;border-collapse:collapse;background:#fff;font-size:15px}.pkc-t th{background:#33479C;color:#fff;text-align:left;padding:8px;position:sticky;top:0}' +
    '.pkc-t td{border-bottom:1px solid #eceef7;padding:7px 8px;vertical-align:top}.pkc-t tr.c{cursor:pointer}.pkc-t tr.c:hover td{background:#fff8dc}.pkc-t td.n{text-align:right;white-space:nowrap}' +
    '.pkc-sc{overflow:auto;max-height:70vh;border-radius:14px;border:2px solid #eceef7}.pkc-k{display:flex;flex-wrap:wrap;gap:12px;margin:12px 0}' +
    '.pkc-k div{background:#fff;border:2px solid #eceef7;border-radius:16px;padding:12px 16px;min-width:150px}.pkc-k b{display:block;font-size:22px;color:#33479C}.pkc-k small{color:#777}' +
    '.pkc-no{color:#c0392b;font-weight:700}.pkc-m{color:#777;margin:6px 0}.pkc-lock{background:#fff;border:2px solid #eceef7;border-radius:16px;padding:18px;max-width:380px}' +
    '.pkc-dl{display:grid;grid-template-columns:150px 1fr;gap:6px 12px;margin:10px 0}.pkc-dl dt{color:#777}.pkc-dl dd{margin:0;font-weight:700}' +
    '.pkc-bars{display:grid;gap:4px;margin:10px 0}.pkc-bars div{display:grid;grid-template-columns:80px 1fr 1fr;gap:8px;align-items:center;font-size:13px}.pkc-bars i{display:block;height:12px;border-radius:6px}';

  function table(head, rows, onRow) {
    var tb = el('tbody');
    rows.forEach(function (r, i) {
      var tr = el('tr', onRow ? { class: 'c', tabindex: 0 } : {}, r.map(function (c) { return el('td', typeof c === 'object' && c && c.n != null ? { class: 'n' } : {}, [c && c.n != null ? c.n : c]); }));
      if (onRow) { tr.onclick = function () { onRow(i); }; tr.onkeydown = function (e) { if (e.key === 'Enter') onRow(i); }; }
      tb.append(tr);
    });
    return el('div', { class: 'pkc-sc' }, [el('table', { class: 'pkc-t' }, [el('thead', {}, [el('tr', {}, head.map(function (h) { return el('th', {}, [h]); }))]), tb])]);
  }
  function sel(label, opts, on) {
    var s = el('select', { 'aria-label': label }, [el('option', { value: '' }, [label])].concat(opts.map(function (o) { return el('option', { value: o }, [o]); })));
    s.onchange = on; return s;
  }
  function uniq(a) { return a.filter(function (x, i) { return x && a.indexOf(x) === i; }).sort(); }
  function months(list) { return uniq(list.map(function (x) { return (x.ngay || '').slice(0, 7); })).reverse(); }
  function mlabel(m) { return m ? m.slice(5) + '/' + m.slice(0, 4) : ''; }

  var HPAL = ['#00a884', '#6c5ce7', '#e17055', '#d63384', '#33479C', '#0984e3', '#A65F00', '#00897b', '#8e44ad', '#c0392b'];
  function gvCol(g) { var n = 0; String(g || '').split('').forEach(function (ch) { n = (n * 31 + ch.charCodeAt(0)) % 997; }); return HPAL[n % HPAL.length]; }
  function nick(t) { var m = String(t || '').match(/\(\s*([^)]+?)\s*\)/); if (!m) return ''; var x = m[1]; return x === x.toUpperCase() ? x.charAt(0) + x.slice(1).toLowerCase() : x; }
  function bare(t) { return String(t || '').replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim(); }
  function shortLop(l) { var m = String(l || '').match(/^(.+?)_\d.*-([A-Z]{0,3}\d+)\s*$/i); return m ? m[1].replace(/[-_]+/g, ' ').trim() + ' ' + m[2] : String(l || ''); }
  function stKind(t) { t = fold(t); return /dang hoc|active/.test(t) ? 'ok' : /cho/.test(t) ? 'wait' : t ? 'stop' : ''; }
  var hcss = '.pkh-chips{display:flex;gap:6px;overflow:auto;margin:10px 0 4px;padding-bottom:2px}.pkh-chips button{all:unset;cursor:pointer;white-space:nowrap;background:#fff;border:2px solid #e5e8f5;border-radius:99px;padding:5px 13px;font-weight:800;font-size:13px;color:#33479C}.pkh-chips button[aria-pressed=true]{background:#33479C;color:#fff;border-color:#33479C}' +
    '.pkh-q{width:100%;font:inherit;font-weight:700;padding:11px 18px;border:0;border-radius:99px;background:#fff;box-shadow:0 3px 12px #33479c1a}' +
    '.pkh-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:12px}.pkh{position:relative;display:flex;gap:12px;align-items:center;background:#fff;border-radius:22px;padding:12px 14px;box-shadow:0 3px 12px #33479c14;border-left:7px solid var(--c);cursor:pointer;text-align:left}' +
    '.pkh:hover{box-shadow:0 5px 16px #33479c26}.pkh .av{width:46px;height:46px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-family:"Baloo 2",Nunito,sans-serif;font-weight:800;font-size:19px;color:#fff;background:var(--c);border:3px solid #fff;box-shadow:0 2px 6px #0002}' +
    '.pkh .t{flex:1;min-width:0}.pkh .nk{font-family:"Baloo 2",Nunito,sans-serif;color:var(--c);font-size:17px;font-weight:800;line-height:1.1}.pkh .nm{font-weight:900;font-size:15px}.pkh .ln{font-size:13px;color:#6b6784;font-weight:700;margin-top:2px}' +
    '.pkh .tg{margin-top:5px;display:flex;gap:5px;flex-wrap:wrap}.pkh .tag{border-radius:99px;padding:2px 9px;font-size:11.5px;font-weight:900}.pkh .ok{background:#E3F7EF;color:#00a884}.pkh .wait{background:#FFF1D6;color:#c27c00}.pkh .stop{background:#ECECF3;color:#777}.pkh .no{background:#FFE6E6;color:#d63031}' +
    '.pkh .call{width:40px;height:40px;border-radius:50%;background:#E3F7EF;display:flex;align-items:center;justify-content:center;font-size:19px;flex:none;text-decoration:none}';
  function mount(wrap, EP, u, p, opt) {
    opt = opt || {};
    var st = document.createElement('style'); st.textContent = css; document.head.append(st);
    var first = el('div'); while (wrap.firstChild) first.append(wrap.firstChild);
    var tabs = el('div', { class: 'pkc-tabs', role: 'tablist' }), panel = el('div');
    wrap.append(tabs, panel);
    var D = null, loading = null;
    function load(withPin) {
      loading = fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'center', gv: u, pw: p, pin: withPin || '' }) })
        .then(function (r) { return r.json(); });
      return loading;
    }
    var T = [['Lớp & giao bài', function () { panel.append(first); }], ['Học sinh', hsTab], ['Lớp', lopTab], ['Giáo viên', gvTab], ['Chương trình', ctTab], ['Chấm công', ccTab, 1], ['Doanh thu', dtTab, 1]];
    function go(i) {
      Array.prototype.forEach.call(tabs.children, function (b, k) { b.setAttribute('aria-selected', String(k === i)); });
      panel.textContent = '';
      if (i === 0) return T[0][1]();
      if (T[i][2] && !(D && D.fin)) return lock(i);
      if (D) return T[i][1]();
      panel.append(el('p', { class: 'pkc-m' }, ['Đang tải dữ liệu trung tâm…']));
      (loading || load()).then(function (j) {
        if (!j.ok) { panel.textContent = ''; panel.append(el('p', { class: 'pkc-no' }, [j.error === 'missing name' ? 'Apps Script chưa cập nhật bản mới, cần triển khai lại (Deploy) để mở mục này.' : j.error || 'Không tải được dữ liệu.'])); loading = null; return; }
        D = j; panel.textContent = ''; T[i][1]();
      }).catch(function () { loading = null; panel.textContent = ''; panel.append(el('p', { class: 'pkc-no' }, ['Không kết nối được. Thử lại sau ít phút.'])); });
    }
    function lock(i) {
      var inp = el('input', { type: 'password', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'Mã doanh thu' }), msg = el('p', { class: 'pkc-no', role: 'alert' });
      var f = el('form', { class: 'pkc-lock' }, [el('h3', {}, ['🔒 ' + T[i][0]]), el('p', {}, ['Mục này cần nhập mã riêng.']), inp, ' ', el('button', { class: 'btn', type: 'submit' }, ['Mở']), msg]);
      f.onsubmit = function (e) {
        e.preventDefault(); msg.textContent = 'Đang kiểm tra…';
        load(inp.value.trim()).then(function (j) {
          if (!j.ok) { loading = null; msg.textContent = j.pinError ? (/quá 5 lần/.test(j.pinError) ? 'Sai quá 5 lần, đợi 15 phút rồi thử lại.' : 'Sai mã.') : (j.error || 'Lỗi.'); return; }
          D = j; inp.value = ''; go(i);
        }).catch(function () { loading = null; msg.textContent = 'Không kết nối được.'; });
      };
      panel.append(f); inp.focus();
    }
    T.forEach(function (t, i) {
      var b = el('button', { class: 'pill', type: 'button', role: 'tab' }, [(t[2] ? '🔒 ' : '') + t[0]]);
      b.onclick = function () { go(i); }; tabs.append(b);
    });
    if (opt.onData) (loading || load()).then(function (j) { if (j.ok) { D = j; opt.onData(j); } else { loading = null; opt.onData(null, j.error); } }, function () { loading = null; opt.onData(null, 'net'); });
    go(0);
    return { go: go, tabs: tabs, panel: panel, names: T.map(function (t) { return t[0]; }) };

    /* ---- Học sinh: thẻ từng bé (nickname to, lớp · cô, nhãn tình trạng, nút gọi phụ huynh) ---- */
    function hsTab() {
      if (!document.getElementById('pkh-css')) { var st2 = el('style', { id: 'pkh-css' }); st2.textContent = hcss; document.head.append(st2); }
      var hs = D.hs.slice().reverse(), q = el('input', { type: 'search', class: 'pkh-q', placeholder: '🔍 Tìm tên, nickname, SĐT, lớp…', 'aria-label': 'Tìm học sinh' });
      var fg = sel('Giáo viên', uniq(hs.map(function (h) { return h.gv; })), draw), cur = '';
      var ST = uniq(hs.map(function (h) { return h.ttl; })).sort(function (a, b) { return (stKind(a) === 'ok' ? 0 : stKind(a) === 'wait' ? 1 : 2) - (stKind(b) === 'ok' ? 0 : stKind(b) === 'wait' ? 1 : 2); }), chips = el('div', { class: 'pkh-chips', role: 'group', 'aria-label': 'Lọc' });
      [['', 'Tất cả']].concat(ST.map(function (t) { return [t, t]; })).concat([['$no', '💸 Còn nợ']]).forEach(function (c) {
        var b = el('button', { type: 'button', 'aria-pressed': String(c[0] === cur) }, [c[1]]);
        b.onclick = function () { cur = c[0]; Array.prototype.forEach.call(chips.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); }); draw(); };
        chips.append(b);
      });
      var box = el('div', { class: 'pkh-list' }), info = el('p', { class: 'pkc-m' });
      q.oninput = draw;
      panel.append(q, chips, el('div', { class: 'pkc-bar' }, [fg]), info, box);
      function draw() {
        var s = fold(q.value.trim()), list = hs.filter(function (h) {
          return (!s || fold(h.ten + ' ' + h.sdt + ' ' + h.lop + ' ' + h.ph).indexOf(s) >= 0) && (!fg.value || h.gv === fg.value) && (!cur || (cur === '$no' ? h.con > 0 : h.ttl === cur));
        });
        info.textContent = list.length + ' bé · bấm vào thẻ để xem chi tiết' + (list.length > 300 ? ' · hiện 300 bé đầu, gõ để lọc thêm' : '');
        box.textContent = '';
        list.slice(0, 300).forEach(function (h) {
          var nk = nick(h.ten), nm = bare(h.ten), k = stKind(h.ttl), tags = [];
          if (h.ttl) tags.push(el('span', { class: 'tag ' + k }, [h.ttl]));
          if (h.tths && h.tths !== h.ttl) tags.push(el('span', { class: 'tag stop' }, [h.tths]));
          if (h.con > 0) tags.push(el('span', { class: 'tag no' }, ['💸 Còn nợ']));
          var call = h.sdt ? el('a', { class: 'call', href: 'tel:' + String(h.sdt).replace(/[^\d+]/g, ''), 'aria-label': 'Gọi phụ huynh ' + (h.ph || '') }, ['📞']) : null;
          if (call) call.onclick = function (e) { e.stopPropagation(); };
          var c = el('div', { class: 'pkh', role: 'button', tabindex: 0, style: '--c:' + gvCol(h.gv) }, [
            el('div', { class: 'av' }, [(nk || nm).charAt(0)]),
            el('div', { class: 't' }, [nk ? el('div', { class: 'nk' }, [nk]) : null, el('div', { class: 'nm' }, [nm]), el('div', { class: 'ln' }, ['🏫 ' + shortLop(h.lop) + (h.gv ? ' · ' + h.gv : '')]), tags.length ? el('div', { class: 'tg' }, tags) : null]),
            call]);
          c.onclick = function () { hsCard(h); }; c.onkeydown = function (e) { if (e.key === 'Enter') hsCard(h); };
          box.append(c);
        });
      }
      draw();
    }
    function hsCard(h) {
      var dlg = document.getElementById('dlg'); dlg.textContent = '';
      var F = [['Ngày đăng ký', vdate(h.dk)], ['Ngày sinh', h.ns], ['Giới tính', h.gt], ['Phụ huynh', h.ph], ['SĐT', h.sdt], ['Nghề nghiệp', h.nghe], ['Địa chỉ', h.dc], ['Lớp', h.lop], ['Giáo viên', h.gv], ['Chương trình', h.ct], ['Năm học', h.nam],
        ['Học phí', vnd(h.hp)], ['Giảm giá', vnd(h.giam)], ['Tài liệu', vnd(h.tl)], ['Phải thu', vnd(h.phai)], ['Đã thu', vnd(h.da)], ['Còn lại', vnd(h.con)], ['Tình trạng lớp', h.ttl], ['Tình trạng HS', h.tths], ['Ghi chú', h.note]];
      var close = el('button', { class: 'btn white', type: 'button' }, ['Đóng']); close.onclick = function () { dlg.close(); };
      dlg.append(el('h2', {}, [h.ten]), el('dl', { class: 'pkc-dl' }, [].concat.apply([], F.filter(function (f) { return f[1] && f[1] !== '–'; }).map(function (f) { return [el('dt', {}, [f[0]]), el('dd', {}, [f[1]])]; }))), el('div', { class: 'cta' }, [close]));
      dlg.showModal();
    }

    /* ---- Lớp ---- */
    function lopTab() {
      var L = D.lop.slice().reverse(), q = el('input', { type: 'search', placeholder: 'Tìm lớp…', 'aria-label': 'Tìm lớp' });
      var ft = sel('Tình trạng', uniq(L.map(function (x) { return x.tt; })), draw), fg = sel('Giáo viên', uniq(L.map(function (x) { return x.gv; })), draw);
      var from = el('input', { type: 'date', 'aria-label': 'Học từ ngày' }), to = el('input', { type: 'date', 'aria-label': 'Đến ngày' });
      from.onchange = to.onchange = draw; q.oninput = draw;
      var hasDone = L.some(function (x) { return /done/i.test(x.tt); }); if (hasDone) ft.value = '';
      var box = el('div'), info = el('p', { class: 'pkc-m' });
      panel.append(el('div', { class: 'pkc-bar' }, [q, ft, fg, el('span', {}, ['Ngày học từ']), from, el('span', {}, ['đến']), to]), info, box);
      function draw() {
        var s = fold(q.value.trim()), list = L.filter(function (x) {
          return (!s || fold(x.id + ' ' + x.ct + ' ' + x.ten).indexOf(s) >= 0) && (ft.value ? x.tt === ft.value : !/done/i.test(x.tt)) && (!fg.value || x.gv === fg.value) &&
            (!from.value || (x.kt || x.d1) >= from.value) && (!to.value || (x.d1 || '') <= to.value);
        });
        info.textContent = list.length + ' lớp' + (ft.value ? '' : ' (chưa tính lớp DONE – chọn Tình trạng để xem)') + ' · ' + list.reduce(function (a, x) { return a + x.hs; }, 0) + ' học sinh';
        box.textContent = '';
        box.append(table(['Mã lớp', 'Giáo viên', 'Số buổi', 'Ngày học', 'Kết khoá', 'Học sinh', 'Còn nợ', 'Học phí', 'Tình trạng'], list.map(function (x) {
          return [x.id, x.gv, { n: x.buoi }, [vdate(x.d1), vdate(x.d2)].filter(Boolean).join(' · '), vdate(x.kt), { n: x.hs }, { n: x.no || '' }, { n: vnd(x.hp) }, x.tt];
        }), function (i) { lopCard(list[i]); }));
      }
      draw();
    }
    function lopCard(x) {
      var dlg = document.getElementById('dlg'); dlg.textContent = '';
      var hs = D.hs.filter(function (h) { return h.lop.trim() === x.id.trim(); });
      var close = el('button', { class: 'btn white', type: 'button' }, ['Đóng']); close.onclick = function () { dlg.close(); };
      dlg.append(el('h2', {}, [x.id]), el('p', {}, [x.gv + ' · ' + x.buoi + ' buổi · ' + [vdate(x.d1), vdate(x.d2)].filter(Boolean).join(', ') + (x.kt ? ' → kết khoá ' + vdate(x.kt) : '')]),
        table(['Học sinh', 'SĐT', 'Còn lại', 'Tình trạng'], hs.map(function (h) { return [h.ten, h.sdt, { n: h.con > 0 ? el('span', { class: 'pkc-no' }, [vnd(h.con)]) : '–' }, h.tths || h.ttl]; })), el('div', { class: 'cta' }, [close]));
      dlg.showModal();
    }

    /* ---- Giáo viên ---- */
    function gvTab() {
      var names = uniq(D.gv.map(function (g) { return g.ten; }).concat(D.lop.map(function (x) { return x.gv; })));
      var rows = names.map(function (n) {
        var mine = D.lop.filter(function (x) { return x.gv === n && !/done/i.test(x.tt); }), g = D.gv.filter(function (x) { return x.ten === n; })[0] || {};
        var r = [n, { n: mine.length }, { n: mine.reduce(function (a, x) { return a + x.hs; }, 0) }, mine.map(function (x) { return x.id; }).join(', ')];
        if (D.fin) r.splice(1, 0, { n: vnd(g.buoi) });
        return r;
      }).filter(function (r) { return r[D.fin ? 2 : 1].n || (D.fin && r[1].n !== '–'); });
      panel.append(el('p', { class: 'pkc-m' }, [D.fin ? 'Học phí 1 buổi lấy từ tab SETTING.' : 'Mở mục 🔒 Doanh thu bằng mã để xem lương 1 buổi.']),
        table(['Giáo viên'].concat(D.fin ? ['Lương 1 buổi'] : []).concat(['Lớp đang dạy', 'Học sinh', 'Các lớp']), rows));
      if (D.vp.length) panel.append(el('h3', {}, ['Văn phòng']), table(['Nhân viên'].concat(D.fin ? ['Phí 1 giờ'] : []), D.vp.map(function (v) { return [v.ten].concat(D.fin ? [{ n: vnd(v.gio) }] : []); })));
    }

    /* ---- Chương trình ---- */
    function ctTab() {
      panel.append(table(['Mã', 'Chương trình', 'Số buổi', 'Học phí', 'Tài liệu'], D.ct.map(function (c) { return [c.id, c.ten, { n: c.buoi }, { n: vnd(c.hp) }, { n: vnd(c.tl) }]; })));
    }

    /* ---- Chấm công (cần mã) ---- */
    function ccTab() {
      var ms = months(D.cc), fm = el('select', { 'aria-label': 'Tháng' }, ms.map(function (m) { return el('option', { value: m }, ['Tháng ' + mlabel(m)]); }));
      var fg = sel('Giáo viên', uniq(D.cc.map(function (x) { return x.gv.toUpperCase(); })), draw), box = el('div');
      fm.onchange = draw;
      panel.append(el('div', { class: 'pkc-bar' }, [fm, fg]), box);
      function draw() {
        var list = D.cc.filter(function (x) { return x.ngay.slice(0, 7) === fm.value && (!fg.value || x.gv.toUpperCase() === fg.value); }).sort(function (a, b) { return a.ngay < b.ngay ? -1 : 1; });
        var by = {}; list.forEach(function (x) { var k = x.gv.toUpperCase(), o = by[k] || (by[k] = { n: 0, b: 0 }); o.n++; o.b += x.bonus + x.ct; });
        box.textContent = '';
        box.append(el('div', { class: 'pkc-k' }, Object.keys(by).sort().map(function (k) { return el('div', {}, [el('b', {}, [by[k].n + ' buổi']), k, by[k].b ? el('small', {}, [' · thưởng/cộng trừ ' + vnd(by[k].b)]) : '']); })),
          table(['Ngày', 'Ca', 'Lớp', 'Buổi', 'Giáo viên', 'Sĩ số', 'Vắng', 'Thưởng', 'Cộng/trừ', 'Trợ giảng', 'Ghi chú'],
            list.map(function (x) { return [vdate(x.ngay), x.ca, x.lop, { n: x.buoi }, x.gv, { n: x.ss }, { n: x.vang || '' }, { n: x.bonus ? vnd(x.bonus) : '' }, { n: x.ct ? vnd(x.ct) : '' }, x.ta, x.note]; })));
      }
      draw();
    }

    /* ---- Doanh thu (cần mã) ---- */
    function dtTab() {
      var ks = Object.keys(D.thang).sort().reverse(), last = ks.slice(0, 12).reverse(), max = 1;
      last.forEach(function (k) { max = Math.max(max, D.thang[k].thu, D.thang[k].chi); });
      var fm = el('select', { 'aria-label': 'Tháng' }, ks.filter(function (k) { return k >= months(D.thu.concat(D.chi)).slice(-1)[0]; }).map(function (m) { return el('option', { value: m }, ['Tháng ' + mlabel(m)]); }));
      var box = el('div'); fm.onchange = draw;
      panel.append(el('h3', {}, ['12 tháng gần nhất']), el('div', { class: 'pkc-bars' }, last.map(function (k) {
        var t = D.thang[k];
        return el('div', {}, [mlabel(k), el('i', { style: 'background:#2e9e5b;width:' + (100 * t.thu / max) + '%', title: 'Thu ' + vnd(t.thu) }), el('i', { style: 'background:#e67e22;width:' + (100 * t.chi / max) + '%', title: 'Chi ' + vnd(t.chi) })]);
      })), el('p', { class: 'pkc-m' }, ['Xanh: đã thu · Cam: chi']), el('div', { class: 'pkc-bar' }, [fm]), box);
      function draw() {
        var m = fm.value, t = D.thang[m] || { thu: 0, chi: 0 };
        var thu = D.thu.filter(function (x) { return x.ngay.slice(0, 7) === m; }), chi = D.chi.filter(function (x) { return x.ngay.slice(0, 7) === m; });
        box.textContent = '';
        box.append(el('div', { class: 'pkc-k' }, [el('div', {}, [el('b', {}, [vnd(t.thu)]), 'Đã thu']), el('div', {}, [el('b', {}, [vnd(t.chi)]), 'Chi']), el('div', {}, [el('b', {}, [vnd(t.thu - t.chi)]), 'Còn lại'])]),
          el('h3', {}, ['Khoản thu (' + thu.length + ')']), table(['Ngày', 'Người nộp', 'Mã HS', 'Nội dung', 'Phải thu', 'Đã thu', 'Số HĐ'], thu.map(function (x) { return [vdate(x.ngay), x.nguoi, x.id, x.nd, { n: vnd(x.phai) }, { n: vnd(x.da) }, x.hd]; })),
          el('h3', {}, ['Khoản chi (' + chi.length + ')']), table(['Ngày', 'Nội dung', 'Số tiền', 'Người nhận', 'Ghi chú'], chi.map(function (x) { return [vdate(x.ngay), x.nd, { n: vnd(x.tien) }, x.nguoi, x.note]; })));
      }
      draw();
    }
  }
  window.PKCenter = { mount: mount };
})();
