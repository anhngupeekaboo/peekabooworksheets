/* 💸 Chi phí (Dashboard, Office) và giao diện 🔒 Doanh thu (Dashboard).
   PKChi.mount(box, EP, u, p): xem, ghi, sửa, xoá khoản chi trong tab KHOAN CHI (chi_, chiSave_ ở assign/apps-script.gs).
   Lương và ứng lợi nhuận chỉ hiện khi nhập đúng mã Doanh thu; mã nằm trong biến của lần mở đó, rời mục là mất.
   PKChi.doanhThu(box, D): vẽ mục Doanh thu từ dữ liệu center_ đã mở bằng mã. */
(function () {
  var el = function (t, a, k) {
    var e = document.createElement(t);
    for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); }
    (k || []).forEach(function (c) { if (c != null && c !== false) e.append(c.nodeType ? c : String(c)); });
    return e;
  };
  var vnd = function (n) { return Number(n || 0).toLocaleString('vi-VN') + ' đ'; };
  var gon = function (n) { var a = Math.abs(n); return a >= 1e6 ? (n / 1e6).toLocaleString('vi-VN', { maximumFractionDigits: 1 }) + ' tr' : a >= 1e3 ? Math.round(n / 1e3).toLocaleString('vi-VN') + 'K' : String(n); };
  var fold = function (s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/\s+/g, ' ').trim(); };
  var dmy = function (s) { return s ? s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4) : 'chưa có ngày'; }, ml = function (m) { return +m.slice(5) + '/' + m.slice(0, 4); };
  var themThang = function (m, n) { var t = +m.slice(0, 4) * 12 + +m.slice(5, 7) - 1 + n; return Math.floor(t / 12) + '-' + ('0' + (t % 12 + 1)).slice(-2); };
  var tong = function (a, k) { return a.reduce(function (s, x) { return s + x[k]; }, 0); };
  var THU = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
  var ngayTen = function (s) { return s ? THU[new Date(+s.slice(0, 4), s.slice(5, 7) - 1, +s.slice(8)).getDay()] + ', ' + s.slice(8) + '/' + s.slice(5, 7) : 'Chưa có ngày'; };
  var css = '.cp{font:16px/1.45 Nunito,sans-serif;color:#2b2840;margin:16px 0 30px}.cp *{box-sizing:border-box}.cp [hidden]{display:none!important}.cp h2,.cp h3,.cp-d h3{font-family:"Baloo 2",Nunito,sans-serif;color:#33479C;margin:0}.cp h2{font-size:27px;line-height:1.2}.cp h3{font-size:19px;line-height:1.25}.cp-top{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-bottom:14px}' +
    '.cp-th{display:inline-flex;align-items:center;background:#fff;border:2px solid #dfe3f3;border-radius:99px}.cp-th button,.cp-b,.cp-chip{all:unset;box-sizing:border-box;cursor:pointer;font:800 15px/1.3 Nunito,sans-serif}.cp-th button{padding:8px 15px;font-size:19px;color:#33479C}.cp-th button[disabled]{opacity:.25;cursor:default}.cp-th b{min-width:118px;text-align:center;color:#33479C}.cp-b{border-radius:99px;padding:11px 20px;text-align:center;background:#33479C;color:#fff}.cp-b.nhat{background:#fff;color:#33479C;border:2px solid #cfd6ef;padding:9px 18px}.cp-b.do{background:#c92a2a}.cp-b[disabled]{opacity:.5}.cp-top .cp-b{margin-left:auto}' +
    '.cp button:focus-visible,.cp-d button:focus-visible,.cp summary:focus-visible{outline:3px solid #F5931E;outline-offset:2px}' +
    '.cp-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-bottom:14px}.cp-k>div,.cp-c{background:#fff;border-radius:20px;box-shadow:0 3px 12px #33479c14}.cp-k>div{padding:14px 18px}.cp-k small,.cp-k em{display:block;font-style:normal;color:#5f5b78;font-weight:700;font-size:14px}.cp-k b{display:block;font-size:25px;line-height:1.3;font-weight:900}.cp-k .am{color:#b3261e}.cp-k .to{background:#33479C}.cp-k .to b,.cp-k .to small,.cp-k .to em{color:#fff}' +
    '.cp-c{padding:16px 18px;margin-bottom:14px;min-width:0}.cp-c>.cp-hd{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 12px;margin-bottom:10px}.cp-m{color:#5f5b78;font-size:14px;margin:6px 0 0}.cp-2{display:grid;grid-template-columns:minmax(280px,5fr) minmax(0,8fr);gap:14px;align-items:start}.cp-2.deu{grid-template-columns:1fr 1fr}' +
    '.cp-n{all:unset;box-sizing:border-box;display:grid;grid-template-columns:1fr auto;gap:1px 10px;width:100%;padding:7px 9px;border-radius:12px;font-weight:700}button.cp-n{cursor:pointer}button.cp-n:hover{background:#f3f5fc}.cp-n[aria-pressed=true]{background:#e6ebfa;box-shadow:inset 0 0 0 2px #33479C}.cp-n b{font-variant-numeric:tabular-nums;white-space:nowrap}.cp-n small{font-weight:700;color:#5f5b78}.cp-n small+small{text-align:right}.cp-n i{grid-column:1/-1;height:9px;border-radius:0 4px 4px 0;background:var(--m,#d9730d);min-width:2px;margin-top:3px}' +
    '.cp-lk{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;background:#fff8df;border:2px solid #f1dfa0;border-radius:16px;padding:9px 14px;margin-bottom:14px;font-weight:700}.cp-lk form{display:flex;gap:8px;margin-left:auto}.cp-lk input{width:120px;-webkit-text-security:disc}.cp input,.cp-d input,.cp-d select{font:700 16px Nunito,sans-serif;color:#2b2840;padding:10px 14px;border:2px solid #dfe3f3;border-radius:14px;background:#f8f9fe;min-width:0}.cp input:focus,.cp-d input:focus,.cp-d select:focus{outline:0;border-color:#33479C;background:#fff}.cp-tim{flex:1 1 200px;max-width:330px}' +
    '.cp-ng{font-weight:800;font-size:14px;color:#5f5b78;display:flex;justify-content:space-between;border-bottom:2px solid #eceef7;padding:12px 4px 5px}.cp-r{display:grid;grid-template-columns:34px minmax(0,1fr) auto 38px;gap:10px;align-items:center;padding:9px 4px;border-bottom:1px solid #f0f1f8}.cp-r .ic{font-size:20px;text-align:center}.cp-r .t{overflow-wrap:anywhere}.cp-r .t b{font-weight:800}.cp-r .t small{display:block;color:#5f5b78;font-weight:600;font-size:13.5px}.cp-r>b{font-weight:900;white-space:nowrap;font-variant-numeric:tabular-nums}.cp-r .s{all:unset;cursor:pointer;width:38px;height:38px;border-radius:50%;text-align:center;line-height:38px;background:#eaf2ff}.cp-r .th{color:#b3261e}' +
    '.cp-no{color:#b3261e;font-weight:800}.cp-ok{background:#e3f7ef;color:#00594a;font-weight:800;border-radius:14px;padding:9px 14px;margin:0 0 14px}.cp details>summary{cursor:pointer;font-weight:800;color:#33479C;padding:4px 0}.cp-xl{background:#fff3e0;border:2px solid #f5b461;border-radius:16px;padding:8px 14px;margin-bottom:14px}' +
    '.cp-d{border:0;border-radius:26px;padding:20px 18px;width:min(560px,calc(100vw - 16px));max-height:calc(100dvh - 24px);overflow:auto;font:16px/1.45 Nunito,sans-serif;color:#2b2840}.cp-d::backdrop{background:rgba(31,45,110,.5)}.cp-d *{box-sizing:border-box}.cp-d h3{font-size:23px;margin-bottom:10px}.cp-d label{display:block;font-weight:800;font-size:14px;color:#5f5b78;margin-bottom:11px}.cp-d label input:not([type=checkbox]),.cp-d label select{display:block;width:100%;margin-top:3px;font-size:17px}.cp-d .tien{font-size:23px!important;font-weight:900;text-align:right}.cp-h{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}.cp-chips{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 12px}.cp-chip{background:#f0f2fb;border:2px solid #f0f2fb;color:#33479C;border-radius:99px;padding:6px 13px;font-size:14px}.cp-chip[aria-pressed=true]{background:#33479C;border-color:#33479C;color:#fff}.cp-d .ck{display:flex;align-items:center;gap:9px}.cp-d .ck input{width:20px;height:20px;accent-color:#33479C}.cp-act{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px}.cp-act .cp-b{flex:1 1 120px}' +
    '.cp-bd{position:relative;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));height:230px;margin:26px 0 0 52px}.cp-bd .cp-gr{position:absolute;left:0;right:0;border-top:1px solid #eceef5;pointer-events:none}.cp-bd .cp-gr span{position:absolute;right:100%;margin-right:8px;top:-9px;font-size:12.5px;color:#5f5b78;white-space:nowrap}.cp-cot{all:unset;box-sizing:border-box;cursor:pointer;position:relative;display:flex;align-items:flex-end;justify-content:center;gap:2px;border-radius:8px 8px 0 0;z-index:1}.cp-cot:hover{background:#33479c0d}.cp-cot[aria-pressed=true]{background:#33479c17}.cp-cot i{width:min(20px,36%);border-radius:4px 4px 0 0;background:#0f9d7a}.cp-cot i+i{background:#d9730d}.cp-cot span{position:absolute;top:100%;margin-top:6px;font-size:12.5px;font-weight:700;color:#5f5b78;white-space:nowrap}.cp-cot[aria-pressed=true] span{color:#33479C;font-weight:900}.cp-x{height:30px}' +
    '.cp-tip{position:absolute;z-index:3;bottom:calc(100% - 20px);background:#fff;border:1px solid #d5daee;border-radius:12px;box-shadow:0 6px 20px #1f2d6e33;padding:9px 13px;font-size:14px;pointer-events:none;white-space:nowrap;text-align:left}.cp-tip b{display:block}.cp-tip div{display:flex;justify-content:space-between;gap:16px;font-variant-numeric:tabular-nums}.cp-lg{display:flex;gap:16px;font-size:14px;font-weight:700}.cp-lg span:before,.cp-tip .cp-ta:before,.cp-tip .cp-tc:before{content:"";display:inline-block;width:11px;height:11px;border-radius:3px;background:#0f9d7a;margin-right:6px}.cp-lg span+span:before,.cp-tip .cp-tc:before{background:#d9730d}' +
    '.cp-sc{overflow:auto;max-height:60vh;margin-top:8px}.cp-t{width:100%;border-collapse:collapse;font-size:14.5px}.cp-t th{position:sticky;top:0;background:#33479C;color:#fff;text-align:left;padding:8px 10px;white-space:nowrap}.cp-t td{padding:7px 10px;border-bottom:1px solid #eceef7}.cp-t .n{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}' +
    '@media(max-width:800px){.cp-2,.cp-2.deu{grid-template-columns:1fr}.cp-k{grid-template-columns:1fr 1fr;gap:8px}.cp-k>div{padding:11px 13px}.cp-k b{font-size:19px}.cp-k>div:first-child:nth-last-child(3){grid-column:1/-1}.cp-top .cp-b{margin-left:0;flex:1}.cp-c{padding:13px 12px}.cp-bd{margin-left:38px;height:190px}.cp-bd .cp-gr span{font-size:11px;margin-right:5px}.cp-cot span{font-size:11px}.cp-r{gap:7px;grid-template-columns:28px minmax(0,1fr) auto 36px}.cp-lk form{margin-left:0}}';
  function style() { if (!document.getElementById('cp-css')) { var s = el('style', { id: 'cp-css' }, [css]); document.head.append(s); } }

  function nutThang(m, den, tu, doi) {
    var a = el('button', { type: 'button', 'aria-label': 'Tháng trước' }, ['‹']), b = el('button', { type: 'button', 'aria-label': 'Tháng sau' }, ['›']);
    a.disabled = m <= tu; b.disabled = m >= den; a.onclick = function () { doi(themThang(m, -1)); }; b.onclick = function () { doi(themThang(m, 1)); };
    return el('div', { class: 'cp-th' }, [a, el('b', { 'aria-live': 'polite' }, ['Tháng ' + ml(m)]), b]);
  }
  function o(nhan, so, phu, cls) { return el('div', { class: cls || null }, [el('small', {}, [nhan]), el('b', { class: so < 0 ? 'am' : null }, [typeof so === 'number' ? vnd(so) : so]), el('em', {}, [phu || '\u00a0'])]); }
  /* so với tháng trước; tháng đang chạy thì so đến cùng ngày để khỏi thấy "giảm" oan */
  function so(a, b, nhan) { if (!b) return nhan + ' chưa có số để so'; var d = Math.round(100 * (a - b) / Math.abs(b)); return !d ? 'Bằng ' + nhan : (d > 0 ? '▲ tăng ' : '▼ giảm ') + Math.abs(d) + '% so với ' + nhan; }
  function kyTruoc(m, nay) { var t = themThang(m, -1), dang = nay && nay.slice(0, 7) === m; return { m: t, den: dang ? t + '-' + nay.slice(8) : t + '-31', nhan: dang ? '1 đến ' + (+nay.slice(8)) + '/' + (+t.slice(5)) : 'tháng ' + (+t.slice(5)) }; }
  function gomNhom(a, ten, tien) { var g = {}; a.forEach(function (x) { var k = ten(x); (g[k] = g[k] || { ten: k, n: 0, tien: 0 }).n++; g[k].tien += x[tien]; }); return Object.keys(g).map(function (k) { return g[k]; }).filter(function (x) { return x.tien; }).sort(function (x, y) { return y.tien - x.tien; }); }
  /* thanh ngang theo nhóm: 1 màu, số ghi ngay cạnh tên; chon(ten) thì bấm được để lọc */
  function thanh(ds, icon, mau, chon, dang, don) {
    var max = ds.length ? ds[0].tien : 1, t = tong(ds, 'tien') || 1;
    return el('div', { style: '--m:' + mau }, ds.map(function (g) {
      var k = [el('span', {}, [(icon(g.ten) + ' ' + g.ten).trim()]), el('b', {}, [vnd(g.tien)]), el('small', {}, [g.n + ' ' + (don || 'khoản')]), el('small', {}, [g.tien > 0 && g.tien / t < .005 ? 'dưới 1%' : Math.round(100 * g.tien / t) + '%']), el('i', { style: 'width:' + Math.max(0, 100 * g.tien / max) + '%' })];
      if (!chon) return el('div', { class: 'cp-n' }, k);
      var b = el('button', { class: 'cp-n', type: 'button', 'aria-pressed': String(dang === g.ten) }, k); b.onclick = function () { chon(g.ten); }; return b;
    }));
  }

  /* ===== 💸 Chi phí ===== */
  var CACH = ['Công ty chuyển tiền', 'Tiền mặt', 'Tài khoản Ms Giang'];
  var CACH_GHI = ['CÔNG TY GIÁO DỤC PEEKABOO CHUYỂN TIỀN', 'TIỀN MẶT', 'TÀI KHOẢN MS GIANG'];   /* đúng chữ đang dùng trong cột Ghi Chú */
  /* tách cột Ghi Chú cũ: cách trả, có hoá đơn, phần còn lại */
  function docNote(n) {
    var r = { cach: -1, hd: false, con: String(n || '') }, cat = function (re, f) { if (re.test(r.con)) { f(); r.con = r.con.replace(re, ' '); } };
    cat(/(CTY|CÔNG TY)\s+GIÁO DỤC\s+\S+\s+CHUYỂN TIỀN/i, function () { r.cach = 0; }); cat(/(THANH TOÁN |TRẢ BẰNG )?TIỀN MẶT/i, function () { r.cach = 1; }); cat(/TÀI KHOẢN MS GIANG/i, function () { r.cach = 2; });
    if (!/không có h/i.test(r.con)) cat(/CÓ H(OÁ|ÓA) ĐƠN/i, function () { r.hd = true; });
    r.con = r.con.replace(/^[\s·,]+|[\s·,]+$/g, '').replace(/\s+/g, ' '); return r;
  }
  function ghiNote(c, hd, con) { return [c >= 0 ? CACH_GHI[c] : '', hd ? 'CÓ HOÁ ĐƠN' : '', con.trim()].filter(Boolean).join(' · '); }
  function mount(box, EP, u, p) {
    style(); box.textContent = '';
    var goc = el('section', { class: 'cp' }), D = null, pin = '', thang = '', loc = '', tim = '', bao = '', dongBo = 0; box.append(goc);
    function goi(x) { return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: u, pw: p, pin: pin }, x)) }).then(function (r) { return r.json(); }); }
    var ic = function (t) { var n = D.nhom.filter(function (x) { return x.ten === t; })[0]; return n ? n.ic : '📦'; };
    goc.append(el('p', { class: 'cp-m' }, ['Đang tải chi phí…']));
    goi({ type: 'chi' }).then(function (j) {
      if (!j.ok) { goc.textContent = ''; goc.append(el('h2', {}, ['💸 Chi phí']), el('p', { class: 'cp-no' }, [j.error === 'missing name' ? 'Apps Script chưa cập nhật bản mới, cần dán bản mới rồi bấm Triển khai lại để mở mục này.' : j.error || 'Không tải được dữ liệu.'])); return; }
      D = j; thang = j.nay.slice(0, 7); ve();
    }).catch(function () { goc.textContent = ''; goc.append(el('p', { class: 'cp-no' }, ['Không kết nối được. Thử lại sau ít phút.'])); });

    function ve() {
      goc.textContent = '';
      var A = D.ds.filter(function (x) { return x.ngay.slice(0, 7) === thang; }), T = kyTruoc(thang, D.nay), B = D.ds.filter(function (x) { return x.ngay.slice(0, 7) === T.m && x.ngay <= T.den; });
      var von = function (x) { return x.nhom === 'Ứng lợi nhuận'; }, kv = function (x) { return !von(x); }, G = gomNhom(A.filter(kv), function (x) { return x.nhom; }, 'tien'), t = tong(A.filter(kv), 'tien'), rut = tong(A.filter(von), 'tien');
      if (loc && !A.some(function (x) { return x.nhom === loc; })) loc = '';
      var them = el('button', { class: 'cp-b', type: 'button' }, ['＋ Ghi khoản chi']); them.onclick = function () { bang(null); };
      goc.append(el('div', { class: 'cp-top' }, [el('h2', {}, ['💸 Chi phí']), nutThang(thang, D.nay.slice(0, 7), themThang(D.nay.slice(0, 7), -12), function (m) { thang = m; bao = ''; ve(); }), them]));
      if (bao) goc.append(el('p', { class: 'cp-ok', role: 'status' }, [bao]));
      if (!D.fin) goc.append(khoa());
      goc.append(el('div', { class: 'cp-k' }, [o(D.fin ? 'Tổng chi' : 'Tổng chi, chưa gồm lương', t, so(t, tong(B.filter(kv), 'tien'), T.nhan), 'to'), o('Nhóm chi nhiều nhất', G[0] ? G[0].ten : '–', G[0] ? vnd(G[0].tien) : ''), o('Số khoản', String(A.length), A.length ? 'gần nhất ' + dmy(A.map(function (x) { return x.ngay; }).sort().pop()).slice(0, 5) : ''), rut ? o('Ứng lợi nhuận', rut, 'không tính vào tổng chi') : null]));
      var thieu = A.filter(function (x) { return !x.tien || !x.nd; });
      if (thieu.length || D.sai.length) goc.append(el('details', { class: 'cp-xl' }, [el('summary', {}, ['⚠️ Cần xem lại: ' + (thieu.length + D.sai.length) + ' khoản']), D.sai.length ? el('p', { class: 'cp-m' }, ['Ngày ghi sai nên chưa tính vào tháng nào:']) : null].concat(D.sai.map(dong), [thieu.length ? el('p', { class: 'cp-m' }, ['Trong tháng này, thiếu số tiền hoặc nội dung:']) : null], thieu.map(dong))));
      var q = el('input', { type: 'search', class: 'cp-tim', placeholder: '🔍 Tìm nội dung, người nhận…', 'aria-label': 'Tìm khoản chi', value: tim }), ds = el('div'); q.oninput = function () { tim = q.value; veDs(); };
      var bo = el('button', { class: 'cp-chip', type: 'button' }); bo.onclick = function () { loc = ''; ve(); }; bo.hidden = !loc; bo.textContent = '✕ ' + loc;
      goc.append(el('div', { class: 'cp-2' }, [
        el('div', { class: 'cp-c' }, [el('div', { class: 'cp-hd' }, [el('h3', {}, ['Chi theo nhóm'])]), G.length ? thanh(G, ic, '#d9730d', function (k) { loc = loc === k ? '' : k; ve(); }, loc) : el('p', { class: 'cp-m' }, ['Tháng này chưa có khoản nào.']), G.length ? el('p', { class: 'cp-m' }, ['Bấm một nhóm để chỉ xem khoản của nhóm đó.']) : null]),
        el('div', { class: 'cp-c' }, [el('div', { class: 'cp-hd' }, [el('h3', {}, ['Các khoản chi']), bo, q]), ds])]));
      veDs(); if (D.role === 'admin') goc.append(phuBox());
      function veDs() {
        ds.textContent = ''; var k = fold(tim), L = A.filter(function (x) { return (!loc || x.nhom === loc) && (!k || fold([x.nd, x.nguoi, x.note, x.nhom, x.tien].join(' ')).indexOf(k) >= 0); }).sort(function (x, y) { return x.ngay < y.ngay ? 1 : x.ngay > y.ngay ? -1 : y.row - x.row; }), n = '';
        if (!L.length) ds.append(el('p', { class: 'cp-m' }, [A.length ? 'Không có khoản nào khớp.' : 'Bấm ＋ Ghi khoản chi để thêm khoản đầu tiên.']));
        L.forEach(function (x) { if (x.ngay !== n) { n = x.ngay; ds.append(el('div', { class: 'cp-ng' }, [el('span', {}, [ngayTen(n)]), el('span', {}, [vnd(tong(L.filter(function (y) { return y.ngay === n; }), 'tien'))])])); } ds.append(dong(x)); });
      }
    }
    function dong(x) {
      var b = el('button', { class: 's', type: 'button', 'aria-label': 'Sửa khoản ' + (x.nd || vnd(x.tien)) }, ['✏️']); b.onclick = function () { bang(x); };
      var n = docNote(x.note);
      return el('div', { class: 'cp-r' }, [el('span', { class: 'ic', title: x.nhom }, [ic(x.nhom)]), el('div', { class: 't' }, [el('b', { class: x.nd ? null : 'th' }, [x.nd || 'Chưa ghi nội dung']), el('small', {}, [[/^20/.test(x.ngay) && x.ngay.slice(0, 7) === thang ? '' : dmy(x.ngay), x.nguoi, n.cach >= 0 ? CACH[n.cach] : '', n.hd ? 'có hoá đơn' : '', n.con, x.nhap ? x.nhap + ' ghi' : ''].filter(Boolean).join(' · ')])]), el('b', { class: x.tien ? null : 'th' }, [x.tien ? vnd(x.tien) : 'thiếu tiền']), b]);
    }
    function phuBox() {
      var s = el('span', {}, ['📄 File phụ: đang kiểm tra…']), b = el('button', { class: 'cp-b nhat', type: 'button' }, ['Cập nhật ngay']), x = el('div', { class: 'cp-lk', role: 'status' }, [s, b]); b.style.marginLeft = 'auto';
      var ra = function (j) { b.disabled = false; if (j.tat || j.error === 'missing name') { x.hidden = true; return; } s.textContent = j.ok ? '📄 File phụ có khoản thu và khoản chi, cập nhật lúc ' + j.luc.slice(11) + ' ngày ' + dmy(j.luc.slice(0, 10)).slice(0, 5) + '.' : '⚠️ ' + (j.error || 'Chưa ghi được vào file phụ.'); };
      b.onclick = function () { b.disabled = true; s.textContent = '📄 Đang cập nhật file phụ…'; phu(EP, u, p, 1).then(ra); };
      phu(EP, u, p, dongBo).then(ra); dongBo = 0; return x;
    }
    function khoa() {
      if (D.role !== 'admin') return el('div', { class: 'cp-lk' }, ['🔒 Lương, thưởng và ứng lợi nhuận không hiện ở đây.']);
      var i = el('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', name: 'cp-' + Date.now(), 'aria-label': 'Mã doanh thu', placeholder: 'Mã' }), b = el('button', { class: 'cp-b nhat', type: 'submit' }, ['Mở']), s = el('span', {}, ['🔒 Lương, thưởng và ứng lợi nhuận đang ẩn. Nhập mã Doanh thu để xem đủ.']), f = el('form', {}, [i, b]);
      f.onsubmit = function (e) {
        e.preventDefault(); if (!i.value.trim()) return; pin = i.value.trim(); b.disabled = true; s.textContent = 'Đang mở…';
        goi({ type: 'chi' }).then(function (j) { if (j.ok) { D = j; bao = ''; return ve(); } pin = ''; b.disabled = false; i.value = ''; s.textContent = j.pinError ? (/quá 5 lần/.test(j.pinError) ? 'Sai quá 5 lần, đợi 15 phút rồi thử lại.' : 'Sai mã, thử lại nhé.') : j.error || 'Chưa mở được.'; }).catch(function () { pin = ''; b.disabled = false; s.textContent = 'Không kết nối được.'; });
      };
      return el('div', { class: 'cp-lk' }, [s, f]);
    }
    /* bảng ghi / sửa 1 khoản */
    function bang(x) {
      var n = docNote(x && x.note), cach = n.cach, tay = !!x, d = el('dialog', { class: 'cp-d', 'aria-label': x ? 'Sửa khoản chi' : 'Ghi khoản chi' });
      var inp = function (a) { return el('input', Object.assign({ autocomplete: 'off' }, a)); }, nhan = function (t, i, c) { return el('label', { class: c || null }, [t, i]); };
      var ngay = inp({ type: 'date', max: D.nay, min: '2025-01-01', value: x ? x.ngay : D.nay }), tien = inp({ class: 'tien', inputmode: 'numeric', placeholder: '0 đ', value: x && x.tien ? x.tien.toLocaleString('vi-VN') : '' }), nd = inp({ maxlength: 160, placeholder: 'Ví dụ: Tiền sách Fahasa', value: x ? x.nd : '' }), nguoi = inp({ maxlength: 80, value: x ? x.nguoi : '' }), con = inp({ maxlength: 120, value: n.con }), hd = inp({ type: 'checkbox' }); hd.checked = n.hd;
      var nhom = el('select', {}, [el('option', { value: '' }, ['Chọn nhóm…'])].concat(D.nhom.map(function (g) { return el('option', { value: g.ten }, [g.ic + ' ' + g.ten]); }))); if (x) nhom.value = x.nhom;
      tien.oninput = function () { var k = tien.value.replace(/\D/g, '').slice(0, 9); tien.value = k ? (+k).toLocaleString('vi-VN') : ''; };
      /* gõ nội dung thì tự chọn nhóm, trừ khi người ghi đã tự chọn */
      var doan = function () { if (tay) return; var g = nd.value.trim() ? D.nhom.filter(function (g) { return g.re && new RegExp(g.re).test(fold(nd.value)); })[0] : null; nhom.value = g ? g.ten : ''; };
      nd.oninput = doan; nhom.onchange = function () { tay = true; };
      var hay = el('div', { class: 'cp-chips', 'aria-label': 'Khoản hay ghi' }, ['Tiền sách Fahasa', 'Photo Bảo Trân', 'Nước uống học sinh', 'Mực máy in', 'Giấy A4', 'Quà học sinh', 'Tiền điện', 'Tiền nhà', 'Hoàn học phí'].map(function (t) { var b = el('button', { class: 'cp-chip', type: 'button' }, [t]); b.onclick = function () { nd.value = t; tay = false; doan(); tien.focus(); }; return b; }));
      var cc = CACH.map(function (t, i) { var b = el('button', { class: 'cp-chip', type: 'button', 'aria-pressed': String(cach === i) }, [t]); b.onclick = function () { cach = cach === i ? -1 : i; cc.forEach(function (y, k) { y.setAttribute('aria-pressed', String(k === cach)); }); }; return b; });
      var ai = D.role === 'admin' ? null : el('select', {}, [el('option', { value: '' }, ['Chọn tên…'])].concat(D.vp.map(function (v) { return el('option', { value: v }, [PKVP.full(v)]); })));
      var msg = el('p', { class: 'cp-no', role: 'alert' }), luu = el('button', { class: 'cp-b', type: 'submit' }, [x ? 'Lưu' : 'Ghi khoản chi']), huy = el('button', { class: 'cp-b nhat', type: 'button' }, ['Đóng']), xoa = x ? el('button', { class: 'cp-b do', type: 'button' }, ['Xoá']) : null, force = false, chac = false;
      var f = el('form', { novalidate: '' }, [el('h3', {}, [x ? 'Sửa khoản chi' : 'Ghi khoản chi']), x ? null : hay, nhan('Nội dung', nd), el('div', { class: 'cp-h' }, [nhan('Số tiền', tien), nhan('Ngày chi', ngay)]), nhan('Nhóm', nhom), el('div', { class: 'cp-chips', role: 'group', 'aria-label': 'Cách trả' }, cc), el('label', { class: 'ck' }, [hd, 'Có hoá đơn']), el('div', { class: 'cp-h' }, [nhan('Người nhận (nếu có)', nguoi), nhan('Ghi chú (nếu có)', con)]), ai ? nhan('Người ghi (bắt buộc)', ai) : null, msg, el('div', { class: 'cp-act' }, [huy, xoa, luu])]);
      var gui = function (viec, moi, xong) {
        if (ai && !ai.value) { msg.textContent = 'Chọn tên người ghi nhé.'; ai.focus(); return; }
        [luu, xoa].forEach(function (b) { if (b) b.disabled = true; }); msg.textContent = 'Đang lưu…';
        var q = { type: 'chi_save', viec: viec, moi: moi, force: force }; if (x) { q.row = x.row; q.cu = { ngay: x.ngay, nd: x.nd, tien: x.tien, nguoi: x.nguoi, note: x.note }; } if (ai) { q.ns = ai.value; q.nsTen = PKVP.full(ai.value); }
        goi(q).then(function (j) {
          [luu, xoa].forEach(function (b) { if (b) b.disabled = false; });
          if (j.ask) { force = true; msg.textContent = j.ask; luu.textContent = 'Vẫn ghi'; return; }
          if (!j.ok) { msg.textContent = j.error || j.pinError || 'Chưa lưu được.'; return; }
          dongBo = 1; if (D.role !== 'admin') { phu(EP, u, p, 1); dongBo = 0; }
          D = j; bao = xong; if (moi) thang = moi.ngay.slice(0, 7); d.close(); ve();
        }).catch(function () { [luu, xoa].forEach(function (b) { if (b) b.disabled = false; }); msg.textContent = 'Không kết nối được, chưa chắc đã lưu. Mở lại mục Chi phí để kiểm tra.'; });
      };
      f.onsubmit = function (e) {
        e.preventDefault(); var k = +tien.value.replace(/\D/g, ''), loi = !nd.value.trim() ? [nd, 'Ghi nội dung khoản chi nhé.'] : !k ? [tien, 'Nhập số tiền nhé.'] : !ngay.value || ngay.value > D.nay ? [ngay, 'Chọn ngày chi, không quá hôm nay.'] : !nhom.value ? [nhom, 'Chọn nhóm chi nhé.'] : null;
        if (loi) { msg.textContent = loi[1]; loi[0].focus(); return; }
        gui(x ? 'sua' : 'them', { ngay: ngay.value, nd: nd.value.trim(), tien: k, nhom: nhom.value, nguoi: nguoi.value.trim(), note: ghiNote(cach, hd.checked, con.value) }, (x ? 'Đã sửa: ' : 'Đã ghi: ') + nd.value.trim() + ', ' + vnd(k) + '.');
      };
      f.oninput = function () { if (force) { force = false; luu.textContent = 'Ghi khoản chi'; msg.textContent = ''; } };
      if (xoa) xoa.onclick = function () { if (!chac) { chac = true; xoa.textContent = 'Xoá thật?'; msg.textContent = 'Khoản này sẽ bị xoá khỏi file. Bấm Xoá thật? để xác nhận.'; return; } gui('xoa', null, 'Đã xoá: ' + (x.nd || vnd(x.tien)) + '.'); };
      huy.onclick = function () { d.close(); }; d.onclose = function () { d.remove(); }; d.append(f); document.body.append(d); d.showModal(); if (!x) nd.focus();
    }
  }

  /* ===== 🔒 Doanh thu ===== */
  function doanhThu(box, D) {
    style(); var goc = el('section', { class: 'cp' }), nay = new Date(), p2 = function (n) { return ('0' + n).slice(-2); }, homNay = nay.getFullYear() + '-' + p2(nay.getMonth() + 1) + '-' + p2(nay.getDate()), cuoi = homNay.slice(0, 7), thang = cuoi, xem = 'cap', bang = false; box.append(goc);
    var M = []; for (var i = -11; i <= 0; i++) M.push(themThang(cuoi, i));
    var von = function (x) { return x.nhom ? x.nhom === 'Ứng lợi nhuận' : /lợi nhuận/i.test(x.nd); }, chiDu = D.chi.filter(function (x) { return !von(x); }), coNhom = D.chi.some(function (x) { return x.nhom; });
    var trong = function (a, m, den) { return a.filter(function (x) { return x.ngay.slice(0, 7) === m && (!den || x.ngay <= den); }); };
    var S = M.map(function (m) { return { m: m, thu: tong(trong(D.thu, m), 'da'), chi: tong(trong(chiDu, m), 'tien') }; });
    var capCua = function (x) { var m = String(x.nd).match(/^(?:\d{4}_)?(.+?)-\d+-(?:MS|MR)/i); return m ? m[1].toUpperCase().replace(/_\d+$/, '').replace(/[-_]+/g, ' ').replace('TYNI', 'TINY').replace(/^(SMART|SUPER)$/, '$1KIDS').replace(/^PRE$/, 'PRE STARTERS').trim() : 'Khoản thu khác'; }, coCua = function (x) { var m = String(x.nd).match(/-(Ms\.?\s*[^-]+)-/i); return m ? m[1].trim().replace(/^ms\.?\s*/i, 'Ms ').replace(/^(Ms )(.+)$/, function (_, a, b) { return a + b.toLowerCase().replace(/(^|[\s.])(\S)/g, function (z, k, c) { return k + c.toUpperCase(); }); }) : 'Khoản thu khác'; };
    ve();
    function ve() {
      goc.textContent = '';
      var A = trong(D.thu, thang), C = trong(chiDu, thang), T = kyTruoc(thang, homNay), thu = tong(A, 'da'), chi = tong(C, 'tien'), thu0 = tong(trong(D.thu, T.m, T.den), 'da'), chi0 = tong(trong(chiDu, T.m, T.den), 'tien'), rut = tong(trong(D.chi, thang).filter(von), 'tien');
      var no = D.hs.filter(function (h) { return !h.off && h.con > 0; });
      goc.append(el('div', { class: 'cp-top' }, [el('h2', {}, ['Doanh thu']), nutThang(thang, cuoi, M[0], doi)]),
        el('div', { class: 'cp-k' }, [o('Đã thu', thu, so(thu, thu0, T.nhan), 'to'), o('Chi phí', chi, so(chi, chi0, T.nhan)), o('Lợi nhuận', thu - chi, thu ? 'bằng ' + Math.round(100 * (thu - chi) / thu) + '% tiền thu' : ''), o('Học phí chưa thu', tong(no, 'con'), no.length + ' lượt học sinh, tính đến hôm nay')]));
      if (rut) goc.append(el('p', { class: 'cp-lk' }, ['🏦 Tháng này có ứng lợi nhuận ' + vnd(rut) + ', không tính vào chi phí.']));
      goc.append(bieuDo());
      var chon = [['cap', 'Cấp độ'], ['co', 'Giáo viên']].map(function (t) { var b = el('button', { class: 'cp-chip', type: 'button', 'aria-pressed': String(xem === t[0]) }, [t[1]]); b.onclick = function () { xem = t[0]; ve(); }; return b; });
      goc.append(el('div', { class: 'cp-2 deu' }, [
        el('div', { class: 'cp-c' }, [el('div', { class: 'cp-hd' }, [el('h3', {}, ['Tiền thu theo ' + (xem === 'cap' ? 'cấp độ' : 'giáo viên')]), el('div', { class: 'cp-chips', style: 'margin:0' }, chon)]), A.length ? thanh(gomNhom(A, xem === 'cap' ? capCua : coCua, 'da'), function () { return ''; }, '#0f9d7a', null, '', 'phiếu thu') : el('p', { class: 'cp-m' }, ['Tháng này chưa có khoản thu.'])]),
        el('div', { class: 'cp-c' }, [el('div', { class: 'cp-hd' }, [el('h3', {}, ['Tiền chi theo nhóm'])]), !C.length ? el('p', { class: 'cp-m' }, ['Tháng này chưa có khoản chi.']) : coNhom ? thanh(gomNhom(C, function (x) { return x.nhom; }, 'tien'), function () { return ''; }, '#d9730d') : el('p', { class: 'cp-m' }, ['Cần dán Apps Script mới để chia khoản chi theo nhóm.'])])]),
        danhSach('Khoản thu', A, ['Ngày', 'Học sinh', 'Lớp', 'Đã thu', 'Người nộp', 'Số HĐ'], function (x) { return [dmy(x.ngay), x.id, x.nd, { n: vnd(x.da) }, x.nguoi, x.hd]; }),
        danhSach('Khoản chi', trong(D.chi, thang), ['Ngày', 'Nội dung', 'Số tiền', 'Nhóm', 'Người nhận', 'Ghi chú'], function (x) { return [dmy(x.ngay), x.nd, { n: vnd(x.tien) }, x.nhom || '', x.nguoi, x.note]; }));
    }
    function doi(m) { thang = m; ve(); }
    function bieuDo() {
      var max = Math.max.apply(null, S.map(function (x) { return Math.max(x.thu, x.chi); }).concat([1])), b10 = Math.pow(10, Math.floor(Math.log(max / 4) / Math.LN10)), buoc = [1, 2, 2.5, 5, 10].map(function (k) { return k * b10; }).filter(function (k) { return k * 4 >= max; })[0], dinh = Math.ceil(max / buoc) * buoc;
      var nut = el('button', { class: 'cp-chip', type: 'button', 'aria-pressed': String(bang) }, ['Xem dạng bảng']); nut.onclick = function () { bang = !bang; ve(); };
      var hd = el('div', { class: 'cp-hd' }, [el('h3', {}, ['12 tháng gần nhất']), el('div', { class: 'cp-lg' }, [el('span', {}, ['Đã thu']), el('span', {}, ['Chi phí'])]), nut]);
      if (bang) return el('div', { class: 'cp-c' }, [hd, el('div', { class: 'cp-sc' }, [tb(['Tháng', { n: 'Đã thu' }, { n: 'Chi phí' }, { n: 'Lợi nhuận' }], S.slice().reverse().map(function (x) { return [ml(x.m), { n: vnd(x.thu) }, { n: vnd(x.chi) }, { n: vnd(x.thu - x.chi) }]; }))])]);
      var bd = el('div', { class: 'cp-bd' }), tip = null, tat = function () { if (tip) tip.remove(); tip = null; };
      for (var v = 0; v <= dinh + 1; v += buoc) bd.append(el('div', { class: 'cp-gr', style: 'bottom:' + 100 * v / dinh + '%' }, [el('span', {}, [v ? gon(v) : '0'])]));
      S.forEach(function (x, k) {
        var b = el('button', { class: 'cp-cot', type: 'button', 'aria-pressed': String(x.m === thang), 'aria-label': 'Tháng ' + ml(x.m) + ': đã thu ' + vnd(x.thu) + ', chi phí ' + vnd(x.chi) + ', lợi nhuận ' + vnd(x.thu - x.chi) }, [el('i', { style: 'height:' + 100 * x.thu / dinh + '%' }), el('i', { style: 'height:' + 100 * x.chi / dinh + '%' }), el('span', { 'aria-hidden': 'true' }, ['T' + +x.m.slice(5)])]);
        var bat = function () { tat(); tip = el('div', { class: 'cp-tip', 'aria-hidden': 'true', style: (k < 6 ? 'left:' + 100 * k / 12 : 'right:' + 100 * (11 - k) / 12) + '%' }, [el('b', {}, ['Tháng ' + ml(x.m)]), el('div', {}, [el('span', { class: 'cp-ta' }, ['Đã thu']), el('span', {}, [vnd(x.thu)])]), el('div', {}, [el('span', { class: 'cp-tc' }, ['Chi phí']), el('span', {}, [vnd(x.chi)])]), el('div', {}, [el('span', {}, ['Lợi nhuận']), el('span', {}, [vnd(x.thu - x.chi)])])]); bd.append(tip); };
        b.onmouseenter = bat; b.onfocus = bat; b.onmouseleave = tat; b.onblur = tat; b.onclick = function () { doi(x.m); }; bd.append(b);
      });
      return el('div', { class: 'cp-c' }, [hd, bd, el('div', { class: 'cp-x' }), el('p', { class: 'cp-m' }, ['Bấm một cột để xem tháng đó.'])]);
    }
    function tb(h, rows) { var c = function (t) { return function (x) { return x && x.n != null ? el(t, { class: 'n' }, [x.n]) : el(t, {}, [x]); }; }; return el('table', { class: 'cp-t' }, [el('thead', {}, [el('tr', {}, h.map(c('th')))]), el('tbody', {}, rows.map(function (r) { return el('tr', {}, r.map(c('td'))); }))]); }
    function danhSach(ten, a, h, f) { return el('details', { class: 'cp-c' }, [el('summary', {}, [ten + ' trong tháng (' + a.length + ')']), el('div', { class: 'cp-sc' }, [tb(h, a.slice().sort(function (x, y) { return x.ngay < y.ngay ? 1 : -1; }).map(f))])]); }
  }
  /* 📄 file phụ: nhờ Apps Script chép khoản thu, khoản chi sang; chạy ngầm, lỗi thì thôi (mục Chi phí của Dashboard mới hiện kết quả) */
  function phu(EP, u, p, force) { return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'phu', gv: u, pw: p, force: force ? 1 : 0 }) }).then(function (r) { return r.json(); }).catch(function () { return { ok: false, error: 'Không kết nối được.' }; }); }
  window.PKChi = { mount: mount, doanhThu: doanhThu, phu: phu };
})();
