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
  function stText(t) { var f = fold(t).trim(); return f === 'not' ? 'Đang học' : f === 'done' ? 'Kết khoá' : /^ngh/.test(f) ? 'Nghỉ học' : t; }
  function hsSt(h) { return h.off ? 'Nghỉ học' : stText(h.ttl); }
  function stKind(t) { t = fold(t); return /dang hoc|active/.test(t) ? 'ok' : /cho/.test(t) ? 'wait' : t ? 'stop' : ''; }
  var hcss = '.pkh-chips{display:flex;gap:6px;overflow:auto;margin:10px 0 4px;padding-bottom:2px}.pkh-chips button{all:unset;cursor:pointer;white-space:nowrap;background:#fff;border:2px solid #e5e8f5;border-radius:99px;padding:5px 13px;font-weight:800;font-size:13px;color:#33479C}.pkh-chips button[aria-pressed=true]{background:#33479C;color:#fff;border-color:#33479C}' +
    '.pkh-q{width:100%;font:inherit;font-weight:700;padding:11px 18px;border:0;border-radius:99px;background:#fff;box-shadow:0 3px 12px #33479c1a}' +
    '.pkh-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:12px}.pkh{position:relative;display:flex;gap:12px;align-items:center;background:#fff;border-radius:22px;padding:12px 14px;box-shadow:0 3px 12px #33479c14;border-left:7px solid var(--c);cursor:pointer;text-align:left}' +
    '.pkh:hover{box-shadow:0 5px 16px #33479c26}.pkh .av{width:46px;height:46px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-family:"Baloo 2",Nunito,sans-serif;font-weight:800;font-size:19px;color:#fff;background:var(--c);border:3px solid #fff;box-shadow:0 2px 6px #0002}' +
    '.pkh .t{flex:1;min-width:0}.pkh .nk{font-family:"Baloo 2",Nunito,sans-serif;color:var(--c);font-size:17px;font-weight:800;line-height:1.1}.pkh .nm{font-weight:900;font-size:15px}.pkh .ln{font-size:13px;color:#6b6784;font-weight:700;margin-top:2px}' +
    '.pkh .tg{margin-top:5px;display:flex;gap:5px;flex-wrap:wrap}.pkh .tag{border-radius:99px;padding:2px 9px;font-size:11.5px;font-weight:900}.pkh .ok{background:#E3F7EF;color:#00a884}.pkh .wait{background:#FFF1D6;color:#c27c00}.pkh .stop{background:#ECECF3;color:#777}.pkh .no{background:#FFE6E6;color:#d63031}' +
    '.pkh .call{width:40px;height:40px;border-radius:50%;background:#E3F7EF;display:flex;align-items:center;justify-content:center;font-size:19px;flex:none;text-decoration:none}';
  var dcss = '.pkd{border:0;padding:0;background:#FFF6DC;border-radius:26px;width:min(560px,calc(100vw - 20px));max-height:calc(100dvh - 24px);overflow:auto;color:#2b2840;font:16px/1.45 Nunito,sans-serif}.pkd::backdrop,.pkd-s::backdrop{background:rgba(31,45,110,.5)}' +
    '.pkd-in{padding:52px 14px 18px;display:grid;gap:12px}.pkd-in .pkh{padding:16px 14px}.pkd-x{all:unset;cursor:pointer;position:absolute;right:14px;top:10px;width:34px;height:34px;border-radius:50%;background:#fff;text-align:center;line-height:34px;font-weight:900;color:#33479C}.pkd-x:focus-visible{outline:3px solid #0984e3}' +
    '.pkd-b{background:#fff;border-radius:22px;padding:14px 16px;box-shadow:0 3px 12px #33479c14}.pkd h3{margin:0 0 8px;font:800 19px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:4px 10px}.pkd h3 small{font:800 13.5px Nunito,sans-serif;color:#6b6784}' +
    '.pkd dl{display:grid;grid-template-columns:112px 1fr;gap:5px 10px;margin:0}.pkd dt{color:#6b6784}.pkd dd{margin:0;font-weight:800;overflow-wrap:anywhere}.pkd-b>details{margin-top:8px}.pkd summary{cursor:pointer;font-weight:800;color:#33479C}.pkd-b>details dl{margin-top:8px}' +
    '.pkd-pg{height:10px;border-radius:9px;background:#ECEFF8;overflow:hidden}.pkd-pg i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#F5931E,#FFD84D)}.pkd-hw{list-style:none;margin:6px 0 0;padding:0}.pkd-hw li{display:flex;align-items:center;gap:11px;padding:8px 0;border-top:1px dashed #e5e8f5}.pkd-hw li>div{flex:1;min-width:0}.pkd-hw b,.pkd-hw small{display:block}.pkd-hw small{color:#6b6784;font-weight:700;font-size:13px}' +
    '.pkd-hw .ic{width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;flex:none}.ic.y{background:#E3F7EF}.ic.n{background:#FFE6E6}.pkd-hw em{font:800 18px "Baloo 2",sans-serif}.pkd-hw em.y{color:#008a69}.pkd-hw em.m{color:#a86a00}.pkd-hw em.n{color:#d63031}.pkd-more{all:unset;cursor:pointer;font-weight:800;color:#33479C;padding:8px 0 0;text-decoration:underline}' +
    '.pkd-px{background:#FFF6D6;border:2px dashed #FFE08A;border-radius:18px;padding:10px 14px;margin-bottom:8px}.pkd-px summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:10px;color:#2b2840}.pkd-px summary::-webkit-details-marker{display:none}.pkd-px summary b{background:#33479C;color:#fff;border-radius:99px;padding:5px 13px;font-size:13.5px;white-space:nowrap}.pkd-px[open] summary b{opacity:.6}.pkd-px dl{margin-top:10px}.pkd-px dd{white-space:pre-line;font-weight:600}' +
    '.pkd-no{background:#F7F8FE;border:2px dashed #DDE1F2;border-radius:18px;padding:10px 14px;margin:0 0 8px;font-weight:800}.pkd-fb{font-weight:800;color:#33479C}.pkd-ok{margin:0;background:#E3F7EF;color:#00694f;font-weight:800;border-radius:16px;padding:10px 14px}' +
    '.pkd-act{display:flex;gap:10px}.pkd-act button{all:unset;box-sizing:border-box;cursor:pointer;flex:1;text-align:center;border-radius:20px;padding:13px 10px;font-weight:900}.pkd-act button:focus-visible{outline:3px solid #33479C;outline-offset:2px}.pkd-act button[disabled]{opacity:.45;cursor:default}.pkd-act .mv{background:#EAF2FF;border:2px solid #A9C8F5;color:#0668b8}.pkd-act .off{background:#FFE6E6;border:2px solid #F3B4B4;color:#c02626}.pkd-act .back{background:#E3F7EF;border:2px solid #9adfc8;color:#00694f}' +
    '.pkd-act .no{flex:.5;background:#ECEFF8;color:#6b6784}.pkd-act .yes{background:#0874c9;color:#fff}.pkd-act .red{background:#c92a2a}' +
    '.pkd-s{border:0;margin:auto auto 0;width:min(560px,100vw);max-width:100vw;max-height:calc(100dvh - 40px);overflow:auto;border-radius:28px 28px 0 0;padding:20px 16px 22px;color:#2b2840;font:16px/1.45 Nunito,sans-serif}.pkd-s h3{font-size:22px}.pkd-s .pkh-q{box-sizing:border-box;background:#F7F8FE;margin:2px 0 10px}.pkd-s p{margin:6px 0 10px}' +
    '.pkd-l{display:grid;gap:8px;max-height:min(38dvh,330px);overflow:auto}.pkd-l label{display:flex;align-items:center;gap:13px;border:2px solid #E5E8F5;border-radius:18px;padding:9px 13px;cursor:pointer}.pkd-l label:has(input:checked){border-color:#0984e3;background:#EAF2FF}.pkd-l input{width:21px;height:21px;accent-color:#0984e3;flex:none}.pkd-l b,.pkd-l small{display:block}.pkd-l small{color:#6b6784;font-weight:700}' +
    '.pkd-sum{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#F7F8FE;border-radius:18px;padding:10px 12px;margin-top:10px;text-align:center}.pkd-sum[hidden]{display:none}.pkd-sum div{flex:1}.pkd-sum b,.pkd-sum small{display:block}.pkd-sum small{font-weight:900}.pkd-sum .dn{color:#c92a2a}.pkd-sum .up{color:#008060}@media(min-width:700px){.pkd-s{margin:auto;border-radius:28px}}';
  var OLD = 'Cần triển khai bản Apps Script mới để dùng phần này.';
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
    function hsTags(h) {
      var t = hsSt(h), tags = [];
      if (t) tags.push(el('span', { class: 'tag ' + stKind(t) }, [t]));
      if (h.con > 0) tags.push(el('span', { class: 'tag no' }, ['💸 Còn nợ']));
      return tags;
    }
    function hsTab() {
      if (!document.getElementById('pkh-css')) { var st2 = el('style', { id: 'pkh-css' }); st2.textContent = hcss; document.head.append(st2); }
      var hs = D.hs.slice().reverse(), q = el('input', { type: 'search', class: 'pkh-q', placeholder: '🔍 Tìm tên, nickname, SĐT, lớp…', 'aria-label': 'Tìm học sinh' });
      var fg = sel('Giáo viên', uniq(hs.map(function (h) { return h.gv; })), draw), cur = '';
      var ST = uniq(hs.map(hsSt)).sort(function (a, b) { return (stKind(a) === 'ok' ? 0 : stKind(a) === 'wait' ? 1 : 2) - (stKind(b) === 'ok' ? 0 : stKind(b) === 'wait' ? 1 : 2); }), chips = el('div', { class: 'pkh-chips', role: 'group', 'aria-label': 'Lọc' });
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
          return (!s || fold(h.ten + ' ' + h.sdt + ' ' + h.lop + ' ' + h.ph).indexOf(s) >= 0) && (!fg.value || h.gv === fg.value) && (!cur || (cur === '$no' ? h.con > 0 : hsSt(h) === cur));
        });
        info.textContent = list.length + ' bé · bấm vào thẻ để xem chi tiết' + (list.length > 300 ? ' · hiện 300 bé đầu, gõ để lọc thêm' : '');
        box.textContent = '';
        list.slice(0, 300).forEach(function (h) {
          var nk = nick(h.ten), nm = bare(h.ten), tags = hsTags(h);
          var call = h.sdt ? el('a', { class: 'call', href: 'tel:' + String(h.sdt).replace(/[^\d+]/g, ''), 'aria-label': 'Gọi phụ huynh ' + (h.ph || '') }, ['📞']) : null;
          if (call) call.onclick = function (e) { e.stopPropagation(); };
          var c = el('div', { class: 'pkh', role: 'button', tabindex: 0, style: '--c:' + gvCol(h.gv) }, [
            el('div', { class: 'av' }, [(nk || nm).charAt(0)]),
            el('div', { class: 't' }, [nk ? el('div', { class: 'nk' }, [nk]) : null, el('div', { class: 'nm' }, [nm]), el('div', { class: 'ln' }, ['🏫 ' + lopName(lopOf(h.lop), h.lop) + (h.gv ? ' · ' + h.gv : '')]), tags.length ? el('div', { class: 'tg' }, tags) : null]),
            call]);
          c.onclick = function () { hsCard(h, draw); }; c.onkeydown = function (e) { if (e.key === 'Enter' && e.target === c) hsCard(h, draw); };
          box.append(c);
        });
      }
      draw();
    }
    /* ---- Trang chi tiết bé: thông tin, bài tập, phiếu nhận xét, Chuyển lớp, Nghỉ học ---- */
    function api(o) { o.gv = u; o.pw = p; return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }).then(function (r) { return r.json(); }); }
    function ddmm(ms) { var d = new Date(ms); return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2); }
    function lopOf(id) { id = String(id || '').trim(); return D.lop.filter(function (x) { return x.id.trim() === id; })[0]; }
    function lopName(x, id) { return (x && x.lich) || shortLop(id); }
    function hsCard(h, done) {
      if (!document.getElementById('pkd-css')) { var s3 = el('style', { id: 'pkd-css' }); s3.textContent = dcss; document.head.append(s3); }
      var dlg = el('dialog', { class: 'pkd', 'aria-label': 'Thông tin ' + bare(h.ten) }), body = el('div', { class: 'pkd-in' }), changed = false;
      dlg.addEventListener('close', function () { dlg.remove(); if (changed && done) done(); });
      dlg.onclick = function (e) { if (e.target === dlg) dlg.close(); };
      var x = el('button', { class: 'pkd-x', type: 'button', 'aria-label': 'Đóng' }, ['✕']); x.onclick = function () { dlg.close(); };
      dlg.append(x, body); document.body.append(dlg);
      var hw = el('section', { class: 'pkd-b' }), px = el('section', { class: 'pkd-b' });
      paint(); dlg.showModal(); loadCard();

      function paint(note) {
        var nk = nick(h.ten), nm = bare(h.ten), L = lopOf(h.lop);
        var call = h.sdt ? el('a', { class: 'call', href: 'tel:' + String(h.sdt).replace(/[^\d+]/g, ''), 'aria-label': 'Gọi phụ huynh ' + (h.ph || '') }, ['📞']) : null;
        var dl = function (F) { return el('dl', {}, [].concat.apply([], F.filter(function (f) { return f[1] && f[1] !== '–'; }).map(function (f) { return [el('dt', {}, [f[0]]), el('dd', {}, [f[1]])]; }))); };
        var more = dl([['Mã lớp', h.lop], ['Giới tính', h.gt], ['Nghề nghiệp', h.nghe], ['Địa chỉ', h.dc], ['Năm học', h.nam], ['Học phí', vnd(h.hp)], ['Giảm giá', vnd(h.giam)], ['Tài liệu', vnd(h.tl)], ['Phải thu', vnd(h.phai)], ['Đã thu', vnd(h.da)], ['Ghi chú', h.note]]);
        var mv = el('button', { class: 'mv', type: 'button' }, ['🔁 Chuyển lớp']), off = el('button', { class: h.off ? 'back' : 'off', type: 'button' }, [h.off ? '▶️ Học lại' : '⏸️ Nghỉ học']);
        mv.onclick = moveSheet; off.onclick = offSheet;
        if (D.v >= 2) mv.disabled = !!h.off; else mv.disabled = off.disabled = true;
        body.textContent = '';
        body.append(
          el('div', { class: 'pkh', style: '--c:' + gvCol(h.gv) + ';cursor:default' }, [el('div', { class: 'av' }, [(nk || nm).charAt(0)]),
            el('div', { class: 't' }, [nk ? el('div', { class: 'nk' }, [nk]) : null, el('div', { class: 'nm' }, [nm]), el('div', { class: 'ln' }, ['🏫 ' + lopName(L, h.lop) + (h.gv ? ' · ' + h.gv : '')]), el('div', { class: 'tg' }, hsTags(h))]), call]),
          note ? el('p', { class: 'pkd-ok', role: 'status' }, [note]) : '',
          el('section', { class: 'pkd-b' }, [el('h3', {}, ['👧 Thông tin']),
            dl([['Ngày sinh', h.ns], ['Phụ huynh', h.ph], ['SĐT', h.sdt], ['Ngày đăng ký', vdate(h.dk)], ['Chương trình', L ? L.lich.replace(/ [A-D]\d+$/, '') + (L.buoi ? ' · ' + L.buoi + ' buổi' : '') : h.ct], ['Còn lại', h.con > 0 ? vnd(h.con) : h.phai ? 'Đã đóng đủ' : '']]),
            el('details', {}, [el('summary', {}, ['Xem thêm']), more])]),
          hw, px, el('div', { class: 'pkd-act' }, [mv, off]), D.v >= 2 ? '' : el('p', { class: 'pkc-m' }, [OLD]));
      }
      function loadCard() {
        var wait = function (b, t) { b.textContent = ''; b.append(el('h3', {}, [t]), el('p', { class: 'pkc-m' }, ['Đang tải…'])); };
        var bad = function (m) { [[hw, '📚 Bài tập về nhà'], [px, '📝 Phiếu nhận xét']].forEach(function (z) { z[0].textContent = ''; z[0].append(el('h3', {}, [z[1]]), el('p', { class: 'pkc-m' }, [m])); }); };
        if (!(D.v >= 2)) return bad(OLD);
        wait(hw, '📚 Bài tập về nhà'); wait(px, '📝 Phiếu nhận xét');
        var at = h.lop;
        api({ type: 'hs_card', ten: h.ten, lop: h.lop, dk: h.dk }).then(function (j) { if (at !== h.lop) return; if (!j.ok) return bad(j.error || 'Không tải được.'); paintHw(j); paintPx(j); })
          .catch(function () { if (at === h.lop) bad('Không kết nối được. Thử lại sau ít phút.'); });
      }
      function paintHw(j) {
        var ok = j.hw.filter(function (d) { return d.b != null; }), tb = ok.length ? (ok.reduce(function (a, d) { return a + d.b; }, 0) / ok.length / 10).toFixed(1) : '';
        hw.textContent = '';
        hw.append(el('h3', {}, ['📚 Bài tập về nhà', j.hw.length ? el('small', {}, ['nộp ' + ok.length + '/' + j.hw.length + ' bài' + (tb ? ' · TB ' + tb : '')]) : null]));
        if (!j.hw.length) { hw.append(el('p', { class: 'pkc-m' }, ['Chưa có bài tập nào trong 20 tuần gần đây.'])); return; }
        hw.append(el('div', { class: 'pkd-pg' }, [el('i', { style: 'width:' + Math.round(100 * ok.length / j.hw.length) + '%' })]));
        var ul = el('ul', { class: 'pkd-hw' }), rows = j.hw.map(function (d) {
          var v = d.b != null, s10 = Math.floor(d.b / 10), f10 = Math.floor(d.f / 10);
          return el('li', {}, [el('span', { class: 'ic ' + (v ? 'y' : 'n') }, [v ? '✅' : '⏳']),
            el('div', {}, [el('b', {}, [d.t]), el('small', {}, [v ? 'nộp ' + ddmm(d.at) + (f10 < s10 ? ' · lần đầu ' + f10 + '/10' : '') + (d.lop !== j.lop ? ' · lớp ' + d.lop : '') : 'chưa nộp'])]),
            el('em', { class: !v ? 'n' : s10 >= 8 ? 'y' : 'm' }, [v ? s10 + '/10' : '–'])]);
        });
        rows.slice(0, 6).forEach(function (r) { ul.append(r); }); hw.append(ul);
        if (rows.length > 6) { var b = el('button', { class: 'pkd-more', type: 'button' }, ['Xem tất cả ' + rows.length + ' bài']); b.onclick = function () { rows.slice(6).forEach(function (r) { ul.append(r); }); b.remove(); }; hw.append(b); }
      }
      function paintPx(j) {
        var key = function (l) { return fold(l).split('·')[0].replace(/[^a-z0-9]/g, '').replace(/ers(?=[a-d]\d)/, 'er'); }, cur = key(j.lop);
        px.textContent = ''; px.append(el('h3', {}, ['📝 Phiếu nhận xét']));
        j.pnx.forEach(function (f) {
          var F = [['Chủ đề', f.topic], ['Chuyên cần', f.att], ['Worksheets', f.ws], ['Workbook', f.workbook], ['Thuyết trình', f.presentation], ['Thái độ', f.behaviour], ['Ngôn ngữ', f.language], ['Hướng hỗ trợ', f.assistance]].filter(function (z) { return z[1]; });
          px.append(el('details', { class: 'pkd-px' }, [el('summary', {}, [el('span', {}, ['📄 ' + f.lop + ' · ' + mlabel(f.thang)]), el('b', {}, ['Mở phiếu'])]),
            el('dl', {}, [].concat.apply([], (f.gv ? [['Giáo viên', f.gv]] : []).concat(F).map(function (z) { return [el('dt', {}, [z[0]]), el('dd', {}, [String(z[1])])]; })))]));
        });
        if (!j.pnx.some(function (f) { return key(f.lop) === cur; })) px.append(el('p', { class: 'pkd-no' }, ['⏳ Lớp hiện tại: chưa có phiếu trên web']));
        if (/^https:\/\//.test(j.fb)) px.append(el('a', { class: 'pkd-fb', href: j.fb, target: '_blank', rel: 'noopener' }, ['📂 Mở file phiếu của lớp ' + j.lop]));
      }

      /* bảng xác nhận trượt từ dưới lên */
      function sheet(title, kids, okText, okCls, run) {
        var msg = el('p', { class: 'pkc-no', role: 'alert' }), no = el('button', { class: 'no', type: 'button' }, ['Huỷ']), ok = el('button', { class: okCls, type: 'button' }, [okText]);
        var sub = el('dialog', { class: 'pkd-s', 'aria-label': title }, [el('h3', {}, [title])].concat(kids, [msg, el('div', { class: 'pkd-act' }, [no, ok])]));
        var busy = false;
        no.onclick = function () { sub.close(); };
        sub.addEventListener('cancel', function (e) { if (busy) e.preventDefault(); });
        sub.addEventListener('close', function () { sub.remove(); });
        ok.onclick = function () {
          busy = true; ok.disabled = no.disabled = true; ok.textContent = 'Đang ghi…'; msg.textContent = '';
          var fail = function (m) { busy = false; ok.disabled = no.disabled = false; ok.textContent = okText; msg.textContent = m; };
          run().then(function (j) {
            if (!j.ok) return fail(j.error || 'Chưa ghi được, thử lại nhé.');
            busy = false; sub.close(); apply(j);
          }).catch(function () { fail('Mất kết nối, chưa chắc đã ghi xong. Tải lại trang để kiểm tra trước khi bấm lại.'); });
        };
        dlg.append(sub); sub.showModal();
        return ok;
      }
      function apply(j) {
        var from = h.lop, was = h.off, phai = h.phai;
        Object.keys(j.hs).forEach(function (k) { h[k] = j.hs[k]; });
        var bump = function (id, n) { var L = lopOf(id); if (!L) return; L.hs = Math.max(0, L.hs + n); if (h.con > 0) L.no = Math.max(0, L.no + n); if (opt.onSize) opt.onSize(L.lich, L.hs); };
        changed = true;
        if (from !== h.lop) { bump(from, -1); bump(h.lop, 1); } else if (was !== h.off) bump(h.lop, h.off ? -1 : 1);
        paint(from !== h.lop ? '✅ Đã chuyển sang ' + lopName(lopOf(h.lop), h.lop) + (phai !== h.phai ? '. Phải thu đổi từ ' + vnd(phai) + ' thành ' + vnd(h.phai) + ', còn lại ' + (h.con > 0 ? vnd(h.con) : h.con < 0 ? 'dư ' + vnd(-h.con) : '0 đ') : '') + '.' : h.off ? '✅ Đã ghi nghỉ học.' : '✅ Bé đã học lại.');
        body.parentNode.scrollTop = 0;
        if (from !== h.lop) loadCard();
      }
      function info(L) { var c = opt.cls && opt.cls(L.lich), g = c && c.gio ? Object.keys(c.gio).map(function (k) { return c.gio[k]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(', ') : ''; return [L.gv, c ? (c.days + ' ' + g).trim() : '', L.hs + ' bé'].filter(Boolean).join(' · '); }
      function moveSheet() {
        var from = lopOf(h.lop), pick = null, lv = function (L) { return L.lich.replace(/ [A-D]\d+$/, ''); };
        var all = D.lop.filter(function (L) { return /^not$/i.test(L.tt.trim()) && L.id.trim() !== h.lop.trim(); }).sort(function (a, b) { return (from ? (lv(b) === lv(from)) - (lv(a) === lv(from)) : 0) || a.lich.localeCompare(b.lich); });
        var q = el('input', { type: 'search', class: 'pkh-q', placeholder: '🔍 Tìm lớp, giáo viên…', 'aria-label': 'Tìm lớp' }), list = el('div', { class: 'pkd-l', role: 'radiogroup', 'aria-label': 'Lớp mới' }), sum = el('div', { class: 'pkd-sum' }), warn = el('p', { class: 'pkc-m' });
        var ok = sheet('🔁 Chuyển lớp cho ' + (nick(h.ten) || bare(h.ten)), [el('p', { class: 'pkc-m' }, ['Chọn lớp mới. Sĩ số trên Lịch dạy tự cập nhật.']), q, list, sum, warn], 'Xác nhận chuyển lớp', 'yes', function () { return api({ type: 'hs_move', ten: h.ten, lop: h.lop, row: h.row, to: pick.id.trim() }); });
        ok.disabled = true; sum.hidden = true; q.oninput = draw; draw();
        function draw() {
          var s = fold(q.value.trim()); list.textContent = '';
          all.filter(function (L) { return !s || fold(L.lich + ' ' + L.id + ' ' + L.gv).indexOf(s) >= 0; }).forEach(function (L) {
            var r = el('input', { type: 'radio', name: 'pkd-to' }); r.checked = pick === L;
            r.onchange = function () { pick = L; show(); };
            list.append(el('label', {}, [r, el('span', {}, [el('b', {}, [L.lich]), el('small', {}, [info(L)])])]));
          });
          if (!list.firstChild) list.append(el('p', { class: 'pkc-m' }, ['Không có lớp nào khớp.']));
        }
        function show() {
          ok.disabled = false; sum.hidden = false; sum.textContent = '';
          var side = function (n, a, b, c) { return el('div', {}, [el('b', {}, [n]), el('small', { class: c }, [a == null ? '' : a + ' → ' + b + ' bé'])]); };
          sum.append(side(lopName(from, h.lop), from ? from.hs : null, from ? Math.max(0, from.hs - 1) : 0, 'dn'), el('span', {}, ['➜']), side(pick.lich, pick.hs, pick.hs + 1, 'up'));
          var a = from ? from.hp + from.tl : 0, b = pick.hp + pick.tl;
          warn.textContent = from && a !== b ? '💰 Lớp mới có học phí + tài liệu ' + vnd(b) + ' (lớp cũ ' + vnd(a) + '), nên số phải thu của bé có thể đổi theo. Tiền đã đóng vẫn giữ.' : 'Tiền đã đóng ở lớp cũ vẫn được tính cho bé.';
        }
      }
      function offSheet() {
        var L = lopOf(h.lop), n = L ? L.hs : 0, nk = nick(h.ten) || bare(h.ten);
        sheet(h.off ? '▶️ Cho ' + nk + ' học lại?' : '⏸️ ' + nk + ' nghỉ học?', [el('p', { class: 'pkc-m' }, [(h.off ? 'Bé được tính lại vào lớp ' : 'Bé không còn được tính vào lớp ') + lopName(L, h.lop) + (L ? ' (' + n + ' → ' + (h.off ? n + 1 : Math.max(0, n - 1)) + ' bé)' : '') + '. ' + (h.off ? '' : 'Thông tin và bài tập của bé vẫn giữ, bấm Học lại bất cứ lúc nào.')])],
          h.off ? 'Xác nhận học lại' : 'Xác nhận nghỉ học', h.off ? 'yes' : 'yes red', function () { return api({ type: 'hs_off', ten: h.ten, lop: h.lop, row: h.row, off: h.off ? 0 : 1 }); });
      }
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
        table(['Học sinh', 'SĐT', 'Còn lại', 'Tình trạng'], hs.map(function (h) { return [h.ten, h.sdt, { n: h.con > 0 ? el('span', { class: 'pkc-no' }, [vnd(h.con)]) : '–' }, hsSt(h)]; }), function (i) { dlg.close(); hsCard(hs[i]); }), el('div', { class: 'cta' }, [close]));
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
