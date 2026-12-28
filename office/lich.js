/* 📅 LỊCH DẠY: xem và sửa lịch ngay trên web (Dashboard + Office). Web ghi thẳng vào file Lịch dạy qua Apps Script
   (type: lich, lich_save, lich_undo, lich_gv); phần tính dời buổi nằm ở lich-core.js.
   PKLich.mount(root, EP, u, p) */
(function () {
  /* mỗi cô một màu pastel [chữ và viền, nền], cùng bảng màu và thứ tự cô với giaovien/lich.js (Mẫu 1) */
  var PAL = [['#33479C', '#DCE3FB'], ['#0E7A5A', '#CFF1E3'], ['#B8492C', '#FCDCD1'], ['#5B45C2', '#E4DDFB'], ['#0B6FB8', '#D3E9FA'], ['#B02A6E', '#F9D7E8'], ['#8A5A00', '#F6E6C4'], ['#4A5160', '#E2E5EA']];
  var TH = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'], THU = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'], WD7 = [1, 2, 3, 4, 5, 6, 0];
  var CSS = '.lc{margin:16px 0 30px;color:#22264A}.lc-top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;margin:0 0 10px}.lc-top>div{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
    '.lc h2{font-size:24px;color:#33479C;margin:0 4px}.lc-b{font:800 15px/1.2 Nunito,sans-serif;border:2px solid #33479C;background:#fff;color:#33479C;border-radius:999px;padding:8px 14px;cursor:pointer;white-space:nowrap}.lc-b:hover{background:#FFF1C2}.lc-b.on{background:#33479C;color:#fff}.lc-b.red{border-color:#c0392b;color:#c0392b}.lc-b.red.on{background:#c0392b;color:#fff}.lc-b:disabled{opacity:.45;cursor:default}' +
    '.lc-leg{display:flex;flex-wrap:wrap;gap:4px;margin:0 0 8px}.lc-leg button{all:unset;cursor:pointer;font-weight:800;font-size:14.5px;padding:4px 10px;border-radius:999px;border:2px solid transparent}.lc-leg button[aria-pressed=true]{border-color:currentColor}' +
    '.lc-note{font-size:14px;font-weight:700;color:#6b6140;margin:0 0 8px}.lc-err{color:#c0392b;font-weight:800;margin:8px 0}.lc-dau{position:sticky;top:var(--dinh2,0);z-index:4;overflow:hidden;background:#fff;border:2px solid #E0DAF7;border-bottom:0;border-radius:18px 18px 0 0;box-shadow:0 4px 8px -4px rgba(34,38,74,.25)}.lc-scroll{overflow-x:auto;background:#fff;border:2px solid #E0DAF7;border-top:0;border-radius:0 0 18px 18px}.lc .lc-dy{position:sticky;top:var(--dinh,0);z-index:4;background:#FFF9DE;padding-top:6px}' +
    '.lc table{border-collapse:collapse;table-layout:fixed;width:100%;min-width:1040px}.lc th{background:#fff3c4;padding:6px 4px;font-size:15px;text-align:center;color:#33479C}.lc th small{display:block;font-size:12.5px;color:#6b6140;font-weight:700}.lc tr>th:first-child{width:58px;font-size:13px;position:sticky;left:0;z-index:2}.lc tr>th:first-child:before,.lc .lcf th.t2:before{content:"";position:absolute;top:0;bottom:0;left:-3px;width:4px;background:inherit}.lc th.td{background:#FFD84D}.lc th button{all:unset;cursor:pointer;display:block;width:100%}.lc th button:hover{text-decoration:underline}' +
    '.lc td{vertical-align:top;padding:4px;border:1px solid #f4ecd0}.lc td.td{background:#fffbea}.lc td.ng,.lc th.ng{background:repeating-linear-gradient(135deg,#f3f3f3,#f3f3f3 8px,#e9e9e9 8px,#e9e9e9 16px)}' +
    '.lc-c{all:unset;box-sizing:border-box;display:block;width:100%;cursor:pointer;border-radius:10px;padding:5px 7px;margin:0 0 4px;border-left:5px solid;line-height:1.22;color:#22264A}.lc-c:hover{filter:brightness(.96)}.lc-c:focus-visible,.lc-g:focus-visible{outline:3px solid #F7921D}.lc-c b{display:block;font-size:13.5px}.lc-c span{display:block;font-size:12px;font-weight:700}.lc-c em{display:inline-block;font-style:normal;font-size:11px;font-weight:800;border-radius:6px;padding:0 5px;margin-top:2px;background:#e74c3c;color:#fff}.lc-c em.m{background:#FFD84D;color:#5b3a00}.lc-c em.w{background:#fff;color:#c0392b;border:1px solid #c0392b}' +
    '.lc-c.off{background:#eee!important;border-color:#b5b5b5!important;color:#666!important}.lc-c.off b,.lc-c.off span{text-decoration:line-through}.lc-c.off em{background:#8a8a8a;text-decoration:none}' +
    '.lc-g{all:unset;box-sizing:border-box;display:block;width:100%;cursor:pointer;border:1.5px dashed #e3d9b4;border-radius:10px;padding:4px 6px;font-size:11.5px;line-height:1.25;color:#8f8667;font-weight:600}.lc-g:hover{border-color:#33479C;color:#33479C;background:#fff}' +
    /* lưới giống file: 2 cột Time, cột phòng, vạch hồng giữa các ca */
    '.lcf{font-family:Nunito,sans-serif}.lc table.lcf{min-width:1110px}.lcf .t{width:50px}.lcf .p{width:30px}.lc .lcf th,.lc .lcf tr>th:first-child{width:auto;color:#4A4080;background:#F4F1FF;border:1px solid #DDD8EE;font-size:15px;padding:4px 1px}.lc .lcf .h th.td{background:#FFE9A8;color:#5A4300}.lc .lcf .h th small{color:inherit;font-size:13px}.lc .lcf .h th.ng{background:#d9d9d9;color:#444}.lc .lcf th.t1,.lc .lcf th.t2{position:sticky;z-index:2}.lc .lcf th.t1,.lc .lcf th.t2{box-shadow:inset -1px -1px #DDD8EE}.lc .lcf th.bu{font-size:12px;position:sticky;left:0;z-index:2}.lc .lcf th.t1{left:0}.lc .lcf th.t2{left:50px}' +
    '.lc .lcf td{border:1px solid #DDD8EE;padding:0;vertical-align:middle;text-align:center;background:#FBFAFF}.lc .lcf td.x:hover{filter:brightness(.95)}.lc .lcf td.p{font-size:13px;font-weight:700;color:#4A4080}.lc .lcf td.ng{background:#eee}.lc .lcf tr.br td{background:#E0DAF7;height:8px;border-color:#E0DAF7}.lcf .lc-c{border:0;border-radius:0;background:none;margin:0;padding:3px 4px 3px 8px;text-align:center;color:inherit;line-height:1.2;overflow-wrap:anywhere}.lcf .lc-c b,.lcf .lc-c span{font-size:13px;font-weight:700}.lcf .lc-c em{font-family:Nunito,sans-serif}.lcf .lc-c.off{background:none!important;color:#666}.lcf .lc-c.off em{background:#666}.lcf .lc-g{border:0;border-radius:0;text-align:center;font-size:12px;padding:5px 3px;color:#757575}' +
    /* nút đổi kiểu xem + 3 kiểu: theo cô, theo phòng, danh sách */
    '.lc-v{display:flex;flex-wrap:wrap;gap:0;margin:0 0 10px}.lc-v button{all:unset;cursor:pointer;font-weight:800;font-size:14.5px;padding:7px 14px;border:2px solid #33479C;margin-left:-2px;background:#fff;color:#33479C}.lc-v button:first-child{border-radius:999px 0 0 999px;margin:0}.lc-v button:last-child{border-radius:0 999px 999px 0}.lc-v button[aria-pressed=true]{background:#33479C;color:#fff}.lc-v button:focus-visible,.lc-dy button:focus-visible{outline:3px solid #F7921D}' +
    '.lc-dy{display:flex;gap:6px;margin:0 0 10px}.lc-dy button{all:unset;box-sizing:border-box;cursor:pointer;flex:1;min-width:0;text-align:center;border:2px solid #E0DAF7;border-radius:12px;padding:5px 0;background:#fff;font-size:12.5px;font-weight:700;color:#6b6140}.lc-dy b{display:block;font-size:15px;color:#33479C}.lc-dy .td{background:#FFE9A8}.lc-dy .ng{background:#e6e6e6}.lc-dy button[aria-pressed=true]{background:#33479C;border-color:#33479C;color:#fff}.lc-dy button[aria-pressed=true] b{color:#fff}' +
    '.lc .lct th{background:#F4F1FF;color:#4A4080;border:1px solid #DDD8EE}.lc .lct th.td{background:#FFE9A8;color:#5A4300}.lc .lct th.ng,.lc .lct th.no{background:#e3e3e3}.lc .lct tr>th:first-child{width:104px;background:#F4F1FF;color:#4A4080;font-size:14px}.lc .lct th small{color:inherit}.lc .lct td{border:1px solid #DDD8EE;background:#FBFAFF}.lc .lct td.td{background:#FFF8DC}.lct .lc-g{text-align:center}' +
    '.lc-ds{background:#fff;border:2px solid #E0DAF7;border-radius:18px;padding:4px 12px 14px}.lc-ds h3{display:flex;align-items:baseline;gap:6px;margin:14px 0 6px;font-size:16px;color:#4A4080}.lc-ds h3 b{font-size:20px}.lc-ds h3 small{margin-left:auto;color:#6b6140;font-size:13px}.lc-r{display:flex;gap:8px;align-items:center;border:2px solid;border-left-width:5px;border-radius:14px;padding:7px 10px;margin:0 0 7px;background:#fff}.lc-r>i{font-style:normal;font-weight:900;font-size:16px;color:#111;border-radius:10px;width:44px;height:44px;display:grid;place-items:center;flex:none}.lc-r .lc-c{border:0;margin:0;padding:2px 4px;flex:1;min-width:0;width:auto;background:none!important}.lc-r .lc-c b{font-size:16px}.lc-r .lc-c span{font-size:13.5px}' +
    '.lc-d{border:0;border-radius:24px;padding:22px;width:min(640px,calc(100vw - 20px));max-height:calc(100vh - 20px);overflow:auto;color:#22264A;font:16px/1.45 Nunito,sans-serif}.lc-d::backdrop{background:rgba(31,45,110,.55)}.lc-d h2{font-size:24px;color:#33479C;margin:0 0 4px}.lc-d p{margin:6px 0}' +
    '.lc-f{display:grid;grid-template-columns:repeat(6,1fr);gap:10px 12px;margin:12px 0}.lc-f label{grid-column:span 2;font-weight:800;font-size:14px}.lc-f .w3{grid-column:span 3}.lc-f .w6{grid-column:span 6}.lc-f .w4{grid-column:span 4}.lc-f input,.lc-f select{display:block;width:100%;height:44px;margin-top:4px;border:2px solid #E7D68C;border-radius:12px;padding:0 11px;font:700 16px Nunito,sans-serif;color:#22264A;background:#fff}.lc-f input::placeholder{color:#a9a184;font-weight:600}.lc-f small{display:block;font-weight:600;color:#6b6140;font-size:12.5px;margin-top:3px}' +
    '.lc-ck{display:flex;flex-wrap:wrap;gap:6px 14px;margin:8px 0;font-weight:700}.lc-ck label{display:flex;align-items:center;gap:6px;cursor:pointer}.lc-ck input{width:19px;height:19px;accent-color:#33479C}.lc-see{background:#FFF9DE;border:2px solid #F2E3A6;border-radius:12px;padding:9px 12px;font-weight:700;white-space:pre-line;margin:8px 0}.lc-see i{font-style:normal;color:#a9a184}' +
    '.lc-a{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}.lc-sep{border:0;border-top:2px solid #F2E3A6;margin:16px 0 12px}.lc-l{list-style:none;margin:10px 0;padding:0}.lc-l li{border:2px solid #F2E3A6;border-radius:12px;padding:8px 12px;margin:0 0 8px}.lc-l li b{color:#33479C}.lc-l small{display:block;font-weight:700;color:#4c5070}.lc-l s{color:#8a8a8a}.lc-scr{max-height:46vh;overflow:auto}' +
    '.lc-tas{margin:4px 0 10px}.lc-tar{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) 44px;gap:8px 12px;align-items:end;margin:0 0 8px}.lc-tar label{font-weight:800;font-size:14px}.lc-tar input,.lc-f input,.lc-f select{box-sizing:border-box}.lc-tar input{display:block;width:100%;height:44px;margin-top:4px;border:2px solid #E7D68C;border-radius:12px;padding:0 11px;font:700 16px Nunito,sans-serif;color:#22264A;background:#fff}.lc-tar.k1{grid-template-columns:minmax(0,1fr) 44px}.lc-x{all:unset;box-sizing:border-box;cursor:pointer;width:44px;height:44px;border:2px solid #c0392b;border-radius:12px;color:#c0392b;font-weight:900;text-align:center}.lc-x:focus-visible{outline:3px solid #F7921D}.lc-d .lc-v{margin:10px 0 4px}' +
    '@media(max-width:640px){.lc-v{flex-wrap:nowrap}.lc-v button{flex:1;text-align:center;padding:8px 0;font-size:13.5px;white-space:nowrap}.lc-f label,.lc-f .w3,.lc-f .w4{grid-column:span 3}.lc-f .w6{grid-column:span 6}.lc-d{padding:16px}}';
  var KIEU = [['file', 'Giống file'], ['co', 'Theo cô'], ['phong', 'Theo phòng'], ['ds', 'Danh sách']];
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); }); return e; }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function dow(d) { return new Date(d + 'T00:00:00Z').getUTCDay(); }
  function mon(d) { return lcAdd(d, -((dow(d) + 6) % 7)); }
  function dm(d) { return +d.slice(8) + '/' + +d.slice(5, 7); }
  function thu(d) { return THU[dow(d)] + ' ' + dm(d); }
  function id(c) { return c.d + '|' + c.r; }

  function css() { if (!document.getElementById('lc-css')) { var s = el('style', { id: 'lc-css' }); s.textContent = CSS; document.head.append(s); } }
  function mount(root, EP, u, p) {
    css();
    root.textContent = '';
    var box = el('div', { class: 'lc' }), dlg = el('dialog', { class: 'lc-d' }), S = null, today = iso(new Date()), W = mon(today), D = today, V = '', gvSel = '', busy = false;
    try { V = localStorage.getItem('pk_lich_kieu') || ''; } catch (e) {}
    if (!KIEU.some(function (k) { return k[0] === V; })) V = innerWidth <= 640 ? 'ds' : 'file';
    root.append(box, dlg);
    box.append(el('p', { class: 'lc-note' }, ['Đang tải lịch dạy…']));

    function post(o) {
      o.gv = u; o.pw = p;
      return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }).then(function (r) { return r.json(); });
    }
    function load() {
      return post({ type: 'lich' }).then(function (j) {
        if (!j.ok) { box.textContent = ''; box.append(el('p', { class: 'lc-err' }, [j.error === 'missing name' ? 'Mục Lịch dạy cần bản Apps Script mới. Sau khi bấm Triển khai, tải lại trang.' : j.error])); return; }
        S = j; paint(); onThi();
      }).catch(function () { box.textContent = ''; box.append(el('p', { class: 'lc-err' }, ['Chưa tải được lịch dạy. Kiểm tra mạng rồi tải lại trang.'])); });
    }
    /* 🎓 nhóm ôn thi Cambridge (onthi.js): hiện cùng lịch nhưng không ghi vào file Lịch dạy */
    function onThi() {
      if (!onThi.co) { onThi.co = 1; addEventListener('pk-ot', function () { if (S && box.isConnected) paint(); }); PKOnThi.init(EP, u, p); } else PKOnThi.tai();
      PKOnThi.ctx({ ca: S.ca, gv: S.gv, phong: phong, be: function () { return trungTam().then(PKOnThi.hs); }, trung: function (f, co) {
        var g = (S.gv.filter(function (x) { return x.web === f.gv; })[0] || {}).ten, m = [];
        S.o.forEach(function (c) { var q = lcParse(c.t); if (c.gio !== f.gio || !q.k || q.off || !co(c.d)) return; var t = q.ten || q.one.trim(); if (g && same(q.gv, g)) m.push(gvShow(q.gv) + ' dạy ' + t + ' ' + thu(c.d)); else if (f.p && c.p.trim() === f.p) m.push('phòng ' + f.p + ' có ' + t + ' ' + thu(c.d)); });
        return m;
      } });
    }
    function ot(d, ca) { return S.nghi[d] != null ? [] : PKOnThi.o(d, ca, S.ca, S.gv); }
    /* đọc ô lịch, kèm nhóm ôn thi của ô (để tô màu riêng) */
    function doc(c) { var q = lcParse(c.t); q.ot = c.ot; return q; }
    /* cô: { ten: tên trên lịch ('MS TRANG'), web: tên trên web } */
    function gvIdx(n) { for (var i = 0; i < S.gv.length; i++) if (S.gv[i].ten === n || (S.gv[i].khac || []).indexOf(n) >= 0) return i; return -1; }
    function gvPal(n) { var i = gvIdx(n); return PAL[(i < 0 ? 7 : i) % PAL.length]; }
    function gvShow(n) { var i = gvIdx(n); return i < 0 ? n : S.gv[i].web.replace(/^Ms\.\s*/, 'Ms '); }
    function same(a, b) { var i = gvIdx(a); return a === b || (i >= 0 && i === gvIdx(b)); }
    function slotOf(r) { return S.ca.filter(function (c) { return r >= c.r0 && r <= c.r1; })[0]; }
    var btn = function (t, f, c, a) { return el('button', Object.assign({ type: 'button', class: 'lc-b ' + (c || ''), onclick: f }, a || {}), [t]); };

    function paint() {
      box.textContent = '';
      var days = WD7.map(function (_, i) { return lcAdd(W, i); }), seen = {};
      S.o.forEach(function (c) { if (c.d >= lcAdd(W, -7) && c.d <= lcAdd(W, 13)) { var g = lcParse(c.t).gv; if (g) seen[gvIdx(g) < 0 ? g : S.gv[gvIdx(g)].ten] = 1; } });
      days.forEach(function (d) { S.ca.forEach(function (ca) { ot(d, ca).forEach(function (c) { var g = gvIdx(lcParse(c.t).gv); if (g >= 0) seen[S.gv[g].ten] = 1; }); }); });
      box.append(el('div', { class: 'lc-top' }, [
        el('div', {}, [btn('◀', function () { W = lcAdd(W, -7); D = lcAdd(D, -7); paint(); }, '', { 'aria-label': 'Tuần trước', disabled: W <= mon(S.tu) ? '' : null }), el('h2', {}, ['Tuần ' + dm(W) + ' – ' + dm(lcAdd(W, 6))]),
          btn('▶', function () { W = lcAdd(W, 7); D = lcAdd(D, 7); paint(); }, '', { 'aria-label': 'Tuần sau', disabled: lcAdd(W, 7) > S.den ? '' : null }), W !== mon(today) ? btn('Tuần này', function () { W = mon(today); D = today; paint(); }) : null]),
        el('div', {}, (S.xem ? [] : [btn('＋ Thêm lớp', function () { addClass({}); }, 'on'), btn('＋ Lớp phụ đạo', function () { addPd({}); }, 'on'), btn('＋ Lớp bổ trợ', function () { addBt({}); }, 'on'), window.PKClub && btn('＋ English Club', PKClub.tao, 'on'), btn('＋ Ôn thi Cambridge', function () { PKOnThi.form(null, {}); }, 'ot'), btn('＋ Thêm giáo viên', addGv), btn('👩‍🏫 Giáo viên OFF', function () { offGv(); }, 'red'), btn('🏖 Trung tâm OFF', function () { offAll(); }, 'red'), btn('🕘 Lịch sử', history)]).concat([btn('🖨 In / Gửi nhóm', function () { PKIn.lich({ days: days, ca: S.ca, lop: lop, mau: mau, show: gvShow, nghi: S.nghi }); })]))]));
      var names = S.gv.map(function (g) { return g.ten; }).filter(function (g) { return seen[g]; }).concat(Object.keys(seen).filter(function (g) { return gvIdx(g) < 0; }));
      box.append(el('div', { class: 'lc-v', role: 'group', 'aria-label': 'Kiểu xem' }, KIEU.map(function (k) { return el('button', { type: 'button', 'aria-pressed': String(V === k[0]), onclick: function () { V = k[0]; try { localStorage.setItem('pk_lich_kieu', V); } catch (e) {} paint(); } }, [k[1]]); })));
      var otCho = PKOnThi.cho(); if (otCho) box.append(otCho);
      box.append(el('div', { class: 'lc-leg' }, [''].concat(names).map(function (g) { return el('button', { type: 'button', 'aria-pressed': String(gvSel === g), style: g ? 'background:' + gvPal(g)[1] + ';color:' + gvPal(g)[0] : null, onclick: function () { gvSel = g; paint(); } }, [g ? gvShow(g) : 'Tất cả']); })),
        el('p', { class: 'lc-note' }, [(S.xem ? 'Bạn chỉ xem được lịch. Cần đổi lịch thì báo nhân viên văn phòng nhé. ' : 'Bấm vào một lớp để sửa hoặc cho OFF. Bấm ô chữ mờ để thêm lớp hoặc buổi phụ đạo. ') + 'Lịch đã có đến ' + dm(S.den) + ', mỗi tuần web tự thêm 1 tuần mới.']));
      ({ file: xemFile, co: xemCo, phong: xemPhong, ds: xemDs })[V](days); dinh();
    }
    /* các lớp của ngày d trong ca (đã lọc theo cô đang chọn) */
    function lop(d, ca) { return S.o.filter(function (c) { return c.d === d && c.r >= ca.r0 && c.r <= ca.r1 && String(c.t).trim() && (!gvSel || same(lcParse(c.t).gv, gvSel)); }).concat(ot(d, ca).filter(function (c) { return !gvSel || same(lcParse(c.t).gv, gvSel); })); }
    function canAdd(d) { return !S.xem && S.nghi[d] == null && d >= today && d <= S.den; }
    function mau(q) { return q.ot ? '#D2F1F2' : q.off ? '#e6e6e6' : q.gv ? gvPal(q.gv)[1] : '#efefef'; }
    function dam(q) { return q.ot ? '#07484F' : q.off ? '#8a8a8a' : q.gv ? gvPal(q.gv)[0] : '#6f6f6f'; }
    function kieu(q) { return 'background:' + mau(q) + ';color:' + dam(q) + ';border-color:' + dam(q); }
    function them(d, ca, t, kv) { return el('button', { type: 'button', class: 'lc-g', title: 'Thêm lớp vào ' + thu(d) + ', ca ' + ca.gio, onclick: function () { addClass({ d: d, ca: ca, kv: kv }); } }, [t]); }
    function ngay(d) {
      var ng = S.nghi[d], n = S.o.filter(function (c) { var q = lcParse(c.t); return c.d === d && q.k === 'lop' && !q.off; }).length;
      return el('button', { type: 'button', title: S.xem ? null : 'Cho cả trung tâm nghỉ ngày này', onclick: function () { if (S.xem) return; ng != null ? openDay(d) : offAll(d); } }, [THU[dow(d)] + ' ' + dm(d), el('small', {}, [ng != null ? 'NGHỈ · ' + ng : (d === today ? 'Hôm nay · ' : '') + n + ' lớp'])]);
    }
    function cls(d) { return (d === today ? 'td' : '') + (S.nghi[d] != null ? ' ng' : ''); }
    function chonNgay(days) {
      box.append(el('div', { class: 'lc-dy', role: 'group', 'aria-label': 'Ngày' }, days.map(function (d) { return el('button', { type: 'button', class: cls(d), 'aria-pressed': String(d === D), 'aria-label': thu(d), onclick: function () { D = d; paint(); } }, [el('b', {}, [TH[dow(d)]]), dm(d)]); })));
      if (S.nghi[D] != null) box.append(el('p', { class: 'lc-note' }, ['Trung tâm nghỉ ' + thu(D) + ': ' + S.nghi[D]]));
    }
    function nhan(x, c, q) {
      if (q.off) x.append(el('em', {}, ['OFF · ' + q.why]));
      else {
        if (V !== 'file' && q.test) x.append(el('em', {}, ['TEST' + (q.ta ? ' · ' + q.tas.join(', ') : '')]));
        if (V !== 'file' && q.k === 'pd' && q.tas.length) x.append(el('span', {}, ['TA: ' + q.tas.join(', ')]));
        if (q.k === 'lop' && q.n === 1 && c.d >= today) x.append(el('em', { class: 'm' }, ['Khoá mới, kiểm tra tên'])); if (q.k === 'lop' && !q.gv && !q.ta) x.append(el('em', { class: 'w' }, ['Thiếu tên cô']));
      }
      return x;
    }
    /* thẻ lớp gọn, dòng phụ tuỳ kiểu xem */
    function the(c, q, phu) {
      if (c.ot) return PKOnThi.chip(c.ot, c.d);
      var ten = q.ten || q.one.replace(/\s*-\s*MS.*$/i, '');
      return nhan(el('button', { type: 'button', class: 'lc-c' + (q.off ? ' off' : ''), style: kieu(q), title: q.one, onclick: function () { edit(c); } }, [el('b', {}, [(q.hs ? q.hs + '_' : '') + ten + (q.n ? ' [' + q.n + ']' : '')]), phu ? el('span', {}, [phu]) : null]), c, q);
    }
    function gop(a) { return a.filter(Boolean).join(' · '); }
    function bang(head, rows) {
      cuon('lct', null, head, rows, 108);
    }
    /* thanh thứ + ngày nằm ở bảng riêng, đứng yên dưới thanh đầu trang khi kéo dọc, chạy theo bảng khi kéo ngang */
    function cuon(loai, cg, head, rows, le) {
      var dau = el('div', { class: 'lc-dau' }, [el('table', { class: loai }, [cg && cg.cloneNode(true), head])]), sc = el('div', { class: 'lc-scroll' }, [el('table', { class: loai }, [cg].concat(rows))]), td = head.querySelector('th.td');
      sc.addEventListener('scroll', function () { dau.scrollLeft = sc.scrollLeft; }); dau.addEventListener('scroll', function () { if (sc.scrollLeft !== dau.scrollLeft) sc.scrollLeft = dau.scrollLeft; });
      box.append(dau, sc); if (td) { sc.scrollLeft = td.offsetLeft - le; dau.scrollLeft = sc.scrollLeft; }   /* điện thoại: mở ra thấy ngay cột hôm nay */
    }
    function dinh() { var b = document.querySelector('.bar1'), h = b && /sticky|fixed/.test(getComputedStyle(b).position) ? b.offsetHeight : 0, d = box.querySelector('.lc-dy'); box.style.setProperty('--dinh', h + 'px'); box.style.setProperty('--dinh2', h + (d ? d.offsetHeight : 0) + 'px'); }
    addEventListener('resize', dinh);

    function xemCo(days) {
      var by = {}, key = S.gv.map(function (g) { return g.ten; });
      days.forEach(function (d) { S.ca.forEach(function (ca) { lop(d, ca).forEach(function (c) {
        var q = lcParse(c.t), i = gvIdx(q.gv), g = i < 0 ? q.gv : S.gv[i].ten; if (key.indexOf(g) < 0) key.push(g);
        var o = by[g] || (by[g] = { n: 0 }); if (!q.off) o.n++;
        (o[d] = o[d] || []).push(the(c, q, gop([ca.gio.split(' - ')[0], c.p.trim()])));
      }); }); });
      bang(el('tr', {}, [el('th', {}, ['Cô dạy'])].concat(days.map(function (d) { return el('th', { class: cls(d) }, [ngay(d)]); }))),
        key.filter(function (g) { return by[g]; }).map(function (g) {
          return el('tr', {}, [el('th', { style: g ? 'background:' + gvPal(g)[1] + ';color:' + gvPal(g)[0] : 'background:#efefef' }, [g ? gvShow(g) : 'Chưa có cô', el('small', {}, [by[g].n + ' buổi'])])].concat(days.map(function (d) { return el('td', { class: cls(d) }, by[g][d] || []); })));
        }));
    }
    function xemPhong(days) {
      chonNgay(days);
      var R = phong(), add = canAdd(D);
      bang(el('tr', {}, [el('th', {}, ['Ca'])].concat(R.map(function (x) { return el('th', {}, ['Phòng ' + x]); }), [el('th', { class: 'no' }, ['Chưa ghi phòng'])])), S.ca.map(function (ca) {
        var a = lop(D, ca), g = ca.gio.split(' - ');
        function o(p) { return a.filter(function (c) { return c.p.trim() === p; }).map(function (c) { var q = lcParse(c.t); return the(c, q, gop([q.gv ? gvShow(q.gv) : '', q.cd])); }); }
        return el('tr', {}, [el('th', {}, [g[0], el('small', {}, [g[1] || ''])])].concat(R.map(function (p) { var x = o(p); return el('td', {}, x.length || gvSel ? x : [add ? them(D, ca, '＋ trống', { p: p }) : null]); }), [el('td', {}, o(''))]));
      }));
    }
    function xemDs(days) {
      chonNgay(days);
      var ds = el('div', { class: 'lc-ds' }), co = 0; box.append(ds);
      S.ca.forEach(function (ca) {
        var a = lop(D, ca), g = ca.gio.split(' - '); if (!a.length && !canAdd(D)) return; co += a.length;
        ds.append(el('h3', {}, [el('b', {}, [g[0]]), '– ' + (g[1] || ''), el('small', {}, [a.length ? a.length + ' lớp' : 'trống'])]));
        a.forEach(function (c) {
          var q = doc(c), m = mau(q);
          ds.append(el('div', { class: 'lc-r', style: 'border-color:' + m + ';border-left-color:' + dam(q) }, [el('i', { style: 'background:' + m + ';color:' + dam(q), title: 'Phòng' }, [c.p.trim() || '?']), the(c, q, gop([q.gv ? gvShow(q.gv) : '', q.cd])),
            !S.xem && !c.ot && !q.off && D >= today ? btn('OFF', function () { var w = {}; w[id(c)] = 'cô nghỉ'; confirm('OFF ' + (q.ten || q.one) + ' ' + thu(c.d), lcShift(S.o, w), function () { edit(c); }); }, 'red') : null]));
        });
        if (canAdd(D)) ds.append(them(D, ca, '＋ Thêm lớp ca ' + g[0]));
      });
      if (!co) ds.append(el('p', { class: 'lc-note', style: 'margin-top:10px' }, ['Ngày này chưa có lớp.']));
    }
    function xemFile(days) {
      var cg = el('colgroup', {}, [el('col', { class: 't' }), el('col', { class: 't' })].concat([].concat.apply([], days.map(function () { return [el('col'), el('col', { class: 'p' })]; }))));
      var head = el('tr', { class: 'h' }, [el('th', { class: 'y t1' }, ['Time']), el('th', { class: 'y t2' }, ['Time'])].concat(days.map(function (d) {
        return el('th', { colspan: 2, class: cls(d) }, [ngay(d)]);
      })));
      var rows = [], buoi = '';
      S.ca.forEach(function (ca) {
        var gio = ca.gio.split(' - '), A = days.map(function (d) { return lop(d, ca); });
        var add = days.map(canAdd), h = Math.max.apply(null, [1].concat(A.map(function (a, k) { return a.length + (add[k] ? 1 : 0); })));
        var g0 = parseInt(gio[0], 10), b = g0 < 12 ? 'MORNING' : g0 < 17 ? 'AFTERNOON' : 'EVENING';
        if (b !== buoi) { buoi = b; rows.push(el('tr', {}, [el('th', { class: 'bu', colspan: 2 }, [b]), el('td', { colspan: 14 })])); }
        for (var i = 0; i < h; i++) (function (i) {
          var tr = el('tr', {}, i ? [] : [el('th', { class: 't1', rowspan: h }, [gio[0]]), el('th', { class: 't2', rowspan: h }, [gio[1] || ''])]);
          days.forEach(function (d, k) {
            var c = A[k][i], ng = S.nghi[d] != null ? ' ng' : '', q = c && doc(c), ph = c ? c.p.trim() : '';
            if (c) tr.append(el('td', { class: 'x', style: 'color:' + dam(q) + ';background:linear-gradient(90deg,' + dam(q) + ' 5px,' + mau(q) + ' 5px)' }, [chip(c, q)]), el('td', { class: 'p', style: ph ? 'background:' + (q.off ? '#e6e6e6' : '#F4F1FF') : null }, [ph]));
            else tr.append(el('td', { class: ng }, [i === A[k].length && add[k] ? them(d, ca, '＋ Sĩ số_Mã lớp [Buổi] · Cô dạy') : null]), el('td', { class: 'p' + ng }));
          });
          rows.push(tr);
        })(i);
        rows.push(el('tr', { class: 'br' }, [el('td', { colspan: 16 })]));
      });
      cuon('lcf', cg, head, rows, 104);
    }
    /* một ô lớp: ghi y như trong file (dòng lớp, dòng cô dạy) */
    function chip(c, q) {
      if (c.ot) return PKOnThi.chip(c.ot, c.d);
      return nhan(el('button', { type: 'button', class: 'lc-c' + (q.off ? ' off' : ''), title: q.off ? 'OFF: ' + q.why : S.xem ? null : 'Bấm để sửa', onclick: function () { edit(c); } }, [el('b', {}, [q.one.trim()]), q.rest ? el('span', {}, [q.rest]) : null]), c, q);
    }

    /* ---------- hộp thoại ---------- */
    function open(k) { dlg.textContent = ''; (k || []).forEach(function (x) { if (x) dlg.append(x); }); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }
    function close() { dlg.close(); }
    function fld(t, inp, cls, note) { return el('label', { class: cls || '' }, [t, inp, note ? el('small', {}, [note]) : null]); }
    function inp(v, ph, a) { return el('input', Object.assign({ type: 'text', value: v == null ? '' : v, placeholder: ph || '', autocomplete: 'off' }, a || {})); }
    function list(idn, arr) { return el('datalist', { id: idn }, arr.map(function (x) { return el('option', { value: x }); })); }
    function sel(arr, v) { var s = el('select', {}, arr.map(function (x) { return el('option', { value: x[0] }, [x[1]]); })); if (v != null) s.value = v; return s; }
    function gvSelBox(v) {
      var a = [['', 'Chọn cô']].concat(S.gv.map(function (g) { return [g.ten, gvShow(g.ten)]; })), i = gvIdx(v); if (v && i < 0) a.push([v, v]);
      return sel(a, i < 0 ? v || '' : S.gv[i].ten);
    }
    function phong() { var r = {}; S.o.forEach(function (c) { var x = c.p.trim(); if (x) r[x] = 1; }); PKOnThi.phong().forEach(function (x) { r[x] = 1; }); return Object.keys(r).sort(); }
    /* phòng đã có lớp khác dùng cùng ca, cùng ngày */
    function clash(arr) {
      var msg = [];
      arr.forEach(function (x) {
        var ca = slotOf(x.r), q = lcParse(x.moi); if (!ca || !q.k || q.off) return;
        S.o.concat(ot(x.d, ca)).forEach(function (c) {
          if (c.d !== x.d || c.r === x.r || c.r < ca.r0 || c.r > ca.r1) return; if (arr.some(function (y) { return y.d === c.d && y.r === c.r; })) return;
          var k = lcParse(c.t); if (!k.k || k.off) return;
          if (x.p2.trim() && c.p.trim() === x.p2.trim()) msg.push(thu(x.d) + ': phòng ' + c.p.trim() + ' đang có ' + (k.ten || k.one));
          if (q.gv && same(q.gv, k.gv)) msg.push(thu(x.d) + ': ' + gvShow(q.gv) + ' đang dạy ' + (k.ten || k.one));
          q.tas.forEach(function (t) { if (k.tas.indexOf(t) >= 0) msg.push(thu(x.d) + ': ' + t + ' đang trợ giảng ' + (k.ten || k.one)); });
        });
      });
      return msg.filter(function (m, i) { return msg.indexOf(m) === i; });
    }
    function apply(cells, ch) {
      var m = {}; ch.forEach(function (x) { m[x.d + '|' + x.r] = x; });
      var out = cells.map(function (c) { var x = m[id(c)]; if (!x) return c; delete m[id(c)]; return { d: c.d, r: c.r, gio: c.gio, t: x.moi, p: x.p2 }; });
      Object.keys(m).forEach(function (k) { var x = m[k], ca = slotOf(x.r); out.push({ d: x.d, r: x.r, gio: ca ? ca.gio : '', t: x.moi, p: x.p2 }); });
      return out;
    }
    /* bước xác nhận: tóm tắt từng lớp thay đổi gì, khoá học kết thúc ngày nào; chỉ ghi khi bấm Đồng ý */
    function confirm(viec, ch, back, more) {
      more = more || {};
      var goc = more.o || S.o, note = more.note || [];
      if (!ch.length && !more.nghi && !(more.luong || []).length) { open([el('h2', {}, ['Không có gì thay đổi']), el('div', { class: 'lc-a' }, [btn('Đóng', close)])]); return; }
      var after = apply(goc, ch), by = {}, key = [];
      ch.forEach(function (x) { var q = lcParse(x.cu.trim() ? x.cu : x.moi), z = (q.ten.match(/\d+$/) || [''])[0], ca = slotOf(x.r), k = (z || q.ten || q.one) + '|' + (ca ? ca.r0 : '') + '|' + (q.k !== 'lop' && q.k !== 'cho' ? q.k : ''); if (!by[k]) { by[k] = { ten: q.ten || q.one, k: q.k, ds: [] }; key.push(k); } by[k].ds.push(x); });
      var li = key.map(function (k) {
        var b = by[k], off = b.ds.filter(function (x) { return lcIsOff(x.moi) && !lcIsOff(x.cu); }), on = b.ds.filter(function (x) { return !lcIsOff(x.moi) && lcIsOff(x.cu); }), f = b.ds[0], L = [];
        if (off.length) L.push('OFF ' + off.map(function (x) { return thu(x.d); }).join(', '));
        if (on.length) L.push('Dạy lại ' + on.map(function (x) { return thu(x.d); }).join(', '));
        var s = b.ds.filter(function (x) { return !lcIsOff(x.moi) && !lcIsOff(x.cu); }).slice(0, 3).map(function (x) {
          var a = lcParse(x.cu), c = lcParse(x.moi), w = [];
          if (!a.k) return dm(x.d) + ': ' + (c.n ? 'buổi ' + c.n : 'thêm'); if (!c.k) return dm(x.d) + (a.k === 'cho' ? ': xoá ô chờ' : ': xoá buổi ' + (a.n || ''));
          if (a.k === 'cho' && c.k === 'lop') return dm(x.d) + ': ' + c.ten + ' buổi ' + c.n; if (a.k === 'lop' && c.k === 'cho') return dm(x.d) + ': chờ xếp lớp';
          if (a.ten !== c.ten) w.push(a.ten + ' → ' + c.ten); if (a.n !== c.n) w.push('buổi ' + a.n + ' → ' + c.n); if (a.gv !== c.gv) w.push((a.gv ? gvShow(a.gv) : 'chưa có cô') + ' → ' + (c.gv ? gvShow(c.gv) : 'chưa có cô')); if (a.hs !== c.hs) w.push('sĩ số ' + (a.hs || '?') + ' → ' + (c.hs || '?')); if (a.test !== c.test) w.push(c.test ? 'có TEST' : 'bỏ TEST'); if (a.cd !== c.cd && a.n === c.n) w.push('chủ đề ' + (c.cd || 'trống')); if (a.tas.join() !== c.tas.join() && a.n === c.n) w.push('trợ giảng ' + (c.tas.join(', ') || 'trống')); if (x.p.trim() !== x.p2.trim()) w.push('phòng ' + (x.p2.trim() || 'trống'));
          return dm(x.d) + ': ' + (w.join(', ') || 'sửa chữ');
        });
        if (s.length) L.push(s.join(' · ') + (b.ds.length - off.length - on.length > 3 ? ' · … (' + (b.ds.length - off.length - on.length) + ' buổi)' : ''));
        var e0 = b.k === 'lop' && !more.kt && f.cu.trim() ? lcEnd(S.o, f.d + '|' + f.r) : null, e1 = b.k === 'lop' && !more.kt ? lcEnd(after, f.d + '|' + f.r) : null;
        if (e0 && e1 && e0.ten === e1.ten && e0.d !== e1.d) L.push('Kết thúc khoá: ' + (e0.sure ? '' : '~') + dm(e0.d) + ' → ' + (e1.sure ? '' : '~') + dm(e1.d));
        else if (!e0 && e1) L.push('Kết thúc khoá: ' + (e1.sure ? '' : '~') + dm(e1.d));
        return el('li', {}, [el('b', {}, [b.ten])].concat(L.map(function (x) { return el('small', {}, [x]); })));
      });
      /* buổi TEST có trợ giảng bị dời ngày: nhắc xếp lại */
      var ta = ch.filter(function (x) { var c = lcParse(x.moi); return c.test && c.ta && !c.off && !lcParse(x.cu).test && x.cu.trim(); }).map(function (x) { var c = lcParse(x.moi); return c.ten + ' TEST dời sang ' + thu(x.d) + ', nhớ báo ' + c.ta; });
      var qua = more.qua ? ch.filter(function (x) { return x.d < today && (lcParse(x.cu).k || lcParse(x.moi).k); }).length : 0;
      var cl = clash(ch), err = el('p', { class: 'lc-err', role: 'alert' }), ok = btn('Đồng ý, ghi vào lịch', function () {
        if (busy) return; busy = true; ok.disabled = true; ok.textContent = 'Đang ghi…'; err.textContent = '';
        post({ type: 'lich_save', viec: viec, ch: ch, luong: more.luong || [], nghi: more.nghi || null, mo: more.mo || null, bt: more.bt || undefined, ns: more.ns, nsTen: more.nsTen }).then(function (j) {
          busy = false; if (!j.ok) { ok.disabled = false; ok.textContent = 'Thử lại'; err.textContent = j.error; return; }
          S.o = after.filter(function (c) { return c.d >= S.tu; }); if (j.log) S.log = j.log; if (j.nghi) S.nghi = j.nghi; close(); paint(); if (more.xong) more.xong();
        }).catch(function () { busy = false; ok.disabled = true; err.textContent = 'Mất kết nối, chưa biết đã ghi hay chưa. Tải lại trang để xem lịch mới nhất.'; });
      }, 'on');
      open([el('h2', {}, [viec]), el('p', {}, [ch.length ? 'Xem lại trước khi ghi: ' + key.length + ' lớp, ' + ch.length + ' ô lịch thay đổi.' : (more.luong || []).length ? 'Lịch giữ nguyên, chỉ đổi lương.' : 'Lịch những ngày này chưa xếp. Web sẽ nhớ ngày nghỉ và tự gạch khi xếp tới.']),
        note.length ? el('div', { class: 'lc-see' }, [note.join('\n')]) : null, el('ul', { class: 'lc-l lc-scr' }, li),
        qua ? el('p', { class: 'lc-err' }, ['⚠ Có ' + qua + ' ô của ngày đã qua bị sửa. Bảng lương các tháng đó sẽ tính lại theo lịch mới.']) : null, cl.length ? el('p', { class: 'lc-err' }, ['⚠ Trùng: ' + cl.slice(0, 4).join('; ') + (cl.length > 4 ? '; …' : '')]) : null, ta.length ? el('p', { class: 'lc-err' }, ['⚠ ' + ta.join('; ')]) : null, err,
        el('div', { class: 'lc-a' }, [ok, back ? btn('◀ Sửa lại', back) : null, btn('Huỷ', close)])]);
    }

    /* ---------- sửa 1 buổi ---------- */
    function edit(c) {
      if (S.xem) { open([el('h2', {}, [lcParse(c.t).ten || lcParse(c.t).one]), el('p', {}, [thu(c.d) + ', ' + c.gio + (c.p.trim() ? ', phòng ' + c.p.trim() : '')]), el('p', { style: 'white-space:pre-line' }, [c.t.trim()]), el('div', { class: 'lc-a' }, [btn('Đóng', close)])]); return; }   /* trợ giảng: chỉ xem */
      var q = lcParse(c.t), ca = slotOf(c.r) || { gio: c.gio }, back = function () { edit(c); };
      var ten = q.ten || q.one;
      if (q.off) {
        open([el('h2', {}, [ten + (q.n ? ' · buổi ' + q.n : '')]), el('p', {}, [thu(c.d) + ' · ca ' + ca.gio + ' · OFF: ' + q.why]), el('p', {}, ['Bấm Dạy lại thì buổi này trở lại lịch, các buổi sau và ngày kết thúc khoá cũng lùi về như cũ.']),
          el('div', { class: 'lc-a' }, [btn('✅ Dạy lại', function () { var on = {}; on[id(c)] = 1; confirm('Dạy lại ' + ten + ' ' + dm(c.d), lcShift(S.o, {}, on), back); }, 'on'), btn('Đóng', close)])]);
        return;
      }
      if (q.k === 'pd' && q.gv && /^PHỤ ĐẠO - /.test(lcPd(q.gv)) && lcPd(q.gv, q.tas) === lcUp_(q.one + ' ' + q.rest)) return editPd(c, q, ca);
      if (q.k === 'bt' && LC_NAME.test(q.ten)) return editBt(c, q, ca);
      if (q.k === 'cho' && q.cu) return editCho(c, q, ca);
      if (q.k !== 'lop') return editOther(c, q, ca);
      var F = { hs: inp(q.hs, 'VD: 9', { inputmode: 'numeric' }), ten: inp(q.ten, 'VD: STARTERS A57'), n: inp(q.n, 'VD: 1', { inputmode: 'numeric' }), cd: inp(q.cd, 'VD: MY HOUSE'), gv: gvSelBox(q.gv), p: inp(c.p.trim(), 'VD: F3', { list: 'lc-ph' }), ta: inp(q.ta, 'VD: QUỲNH'), test: el('input', { type: 'checkbox' }) };
      F.test.checked = q.test;
      var one = el('input', { type: 'radio', name: 'lcs', value: '1' }), all = el('input', { type: 'radio', name: 'lcs', value: '2' }); one.checked = true;
      var why = inp('', 'Lý do, VD: cô nghỉ'), err = el('p', { class: 'lc-err', role: 'alert' });
      function save() {
        var ten2 = lcUp_(F.ten.value), n2 = +F.n.value, m = ten2.match(LC_NAME), hs2 = +F.hs.value || '', gv2 = F.gv.value, p2 = lcUp_(F.p.value), ta2 = lcUp_(F.ta.value).replace(/\s*TA$/, '');
        if (!m || lcName_(m[1]) !== lcName_(ten2)) { err.textContent = 'Mã lớp cần có cấp độ và số lớp, ví dụ STARTERS A57 hoặc GRF MOVERS B9.'; return; }
        if (!(n2 >= 1 && n2 <= 60)) { err.textContent = 'Số buổi cần là số từ 1.'; return; }
        ten2 = lcName_(ten2); var sau = all.checked, out = [], z = lcSeries(S.o).filter(function (z) { return z.ds.some(function (x) { return id(x.c) === id(c); }); })[0], cd2 = lcUp_(F.cd.value);
        (sau ? z.ds : [{ c: c, p: q }]).forEach(function (x) {
          if (x.p.off || (x.c.d < c.d) || (x.c.d === c.d && x.c.gio < c.gio)) return;
          var me = id(x.c) === id(c), a = x.p, sameCourse = a.ten === q.ten, t = x.c.t, nn = sameCourse ? a.n + (n2 - q.n) : a.n; if (nn < 1) nn = 1;
          var cd = me ? cd2 : a.cd === q.cd && sameCourse ? cd2 : a.cd, gv = me ? gv2 : same(a.gv, q.gv) ? gv2 : a.gv;
          var o1 = lcSetHs(lcSetOne(a.one, sameCourse ? ten2 : a.ten, cd, nn), hs2 || a.hs), tst = me ? F.test.checked : a.test, ta = me ? ta2 : a.ta;
          var t2 = o1 + (same(gv, a.gv) && tst === a.test && ta === a.ta ? t.slice(a.one.length) : '\n' + lcRest(gv, tst, ta));
          var pp = me || (dow(x.c.d) === dow(c.d) && x.c.p.trim() === c.p.trim()) ? p2 : x.c.p; if (pp === x.c.p.trim()) pp = x.c.p;
          if (t2 !== t || pp !== x.c.p) out.push({ d: x.c.d, r: x.c.r, cu: t, moi: t2, p: x.c.p, p2: pp });
        });
        confirm('Sửa lịch ' + q.ten + (sau ? ' từ ' : ' ') + dm(c.d), out, back);
      }
      function off() { var m = {}; m[id(c)] = why.value.trim() || 'cô nghỉ'; confirm('OFF ' + ten + ' ' + thu(c.d), lcShift(S.o, m), back); }
      function end() {
        var z = lcSeries(S.o).filter(function (z) { return z.ds.some(function (x) { return id(x.c) === id(c); }); })[0];
        confirm('Kết thúc lớp ' + q.ten + ' từ ' + dm(c.d), z.ds.filter(function (x) { return x.c.d >= c.d; }).map(function (x) { return { d: x.c.d, r: x.c.r, cu: x.c.t, moi: '', p: x.c.p, p2: x.c.p }; }), back);
      }
      var e = lcEnd(S.o, id(c));
      open([el('h2', {}, [q.ten + ' · buổi ' + q.n + '/' + lcTotal(q.ten)]), el('p', {}, [thu(c.d) + ' · ca ' + ca.gio + (e ? ' · kết thúc khoá ' + (e.sure ? '' : 'khoảng ') + dm(e.d) : '')]),
        el('div', { class: 'lc-a', style: 'margin-top:10px' }, [el('div', { style: 'flex:1 1 220px' }, [why]), btn('🚫 OFF, dời sang buổi sau', off, 'red on')]), el('hr', { class: 'lc-sep' }),
        list('lc-ph', phong()), el('div', { class: 'lc-f' }, [fld('Sĩ số', F.hs), fld('Mã lớp', F.ten), fld('Buổi số', F.n), fld('Chủ đề', F.cd), fld('Cô dạy', F.gv), fld('Phòng', F.p), fld('Trợ giảng', F.ta)]),
        el('div', { class: 'lc-ck' }, [el('label', {}, [F.test, 'Buổi TEST']), el('label', {}, [one, 'Chỉ buổi này']), el('label', {}, [all, 'Từ buổi này về sau'])]), err,
        el('div', { class: 'lc-a' }, [btn('Lưu', save, 'on'), btn('Đóng', close), btn('📅 Đổi ngày bắt đầu', function () { batDau(c, q); }), btn('Lớp kết thúc từ buổi này', end, 'red')])]);
      styleInp(why);
    }
    function styleInp(i) { i.style.cssText = 'width:100%;height:42px;border:2px solid #E7D68C;border-radius:12px;padding:0 11px;font:700 15px Nunito,sans-serif'; }
    /* ô "CHỜ XẾP LỚP · <lớp cũ>": hết khoá, giữ chỗ tới khi xếp xong. Ghi lớp mới thì mọi ô chờ từ buổi này về sau thành lịch của lớp mới */
    function editCho(c, q, ca, kv) {
      kv = kv || {}; var ds = S.o.filter(function (x) { var y = lcParse(x.t); return y.k === 'cho' && y.cu === q.cu && x.d >= c.d; }).sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : a.gio < b.gio ? -1 : 1; });
      var cu = S.o.filter(function (x) { return lcParse(x.t).ten === q.cu; }).pop(), back = function () { edit(c); }, err = el('p', { class: 'lc-err', role: 'alert' }), see = el('div', { class: 'lc-see' });
      var F = { ten: inp(kv.ten || lcNextTen(q.cu), 'VD: STARTERS B57'), hs: inp(kv.hs != null ? kv.hs : cu ? lcParse(cu.t).hs : '', 'VD: 8', { inputmode: 'numeric' }), n: inp(kv.n || 1, 'VD: 1', { inputmode: 'numeric' }), gv: gvSelBox(kv.gv || q.gv), p: inp(kv.p != null ? kv.p : c.p.trim(), 'VD: F3', { list: 'lc-ph' }) };
      function val() { var t = lcUp_(F.ten.value), m = t.match(LC_NAME), ten = m && lcName_(m[1]) === lcName_(t) ? lcName_(t) : '', n = +F.n.value || 1; return { hs: +F.hs.value || '', ten: ten, n: n, cd: ten ? lcTopic(ten, n) : '', gv: F.gv.value, test: ten ? lcTests(ten, '', []).indexOf(n) >= 0 : false }; }
      function show() { var v = val(); see.textContent = 'Ô trên lịch sẽ ghi: ' + (v.ten ? lcBuild(v).replace('\n', ' / ') : '…'); }
      ['ten', 'hs', 'n', 'gv'].forEach(function (k) { F[k].oninput = F[k].onchange = show; }); show();
      function save() {
        var v = val(), fail = !v.ten ? 'Mã lớp cần có cấp độ và số lớp, ví dụ STARTERS A57 hoặc GRF MOVERS B9.' : !(v.n >= 1 && v.n <= lcTotal(v.ten)) ? 'Số buổi cần từ 1 đến ' + lcTotal(v.ten) + '.' : !v.gv ? 'Chọn cô dạy.' : '';
        if (!fail && S.o.some(function (x) { return x.d >= today && lcParse(x.t).ten === v.ten; })) fail = 'Lớp ' + v.ten + ' đã có trên lịch. Nếu các bé vào học chung lớp đó thì bấm Bỏ các ô chờ.';
        if (fail) { err.textContent = fail; return; }
        var t = lcBuild(v), had = [], first = true, truoc = '', p2 = lcUp_(F.p.value), out = ds.map(function (x) {
          var y = lcParse(x.t); if (!first && x.d !== truoc) t = lcBump(t, had); var z = lcParse(t); if (z.test && had.indexOf(z.n) < 0) had.push(z.n);
          first = y.off; if (!y.off) truoc = x.d;
          return { d: x.d, r: x.r, cu: x.t, moi: y.off ? lcOff(t, y.why) : t, p: x.p, p2: x.p.trim() === c.p.trim() && p2 !== c.p.trim() ? p2 : x.p };
        });
        confirm('Xếp ' + v.ten + ' sau ' + q.cu + ' từ ' + dm(c.d), out, function () { editCho(c, q, ca, { ten: F.ten.value, hs: F.hs.value, n: F.n.value, gv: F.gv.value, p: F.p.value }); });
      }
      function off() { var m = {}; m[id(c)] = 'nghỉ'; confirm('OFF ' + q.ten + ' ' + dm(c.d), lcShift(S.o, m), back); }
      function bo() { confirm('Bỏ các ô chờ của ' + q.cu + ' từ ' + dm(c.d), ds.map(function (x) { return { d: x.d, r: x.r, cu: x.t, moi: '', p: x.p, p2: x.p }; }), back); }
      open([el('h2', {}, ['Chờ xếp lớp · ' + q.cu]), el('p', {}, [thu(c.d) + ' · ca ' + ca.gio + '. Lớp ' + q.cu + ' đã hết khoá, ca này đang giữ chỗ cho các bé. Tên lớp mới bên dưới là gợi ý theo lộ trình.']), list('lc-ph', phong()),
        el('div', { class: 'lc-f' }, [fld('Lớp mới', F.ten, 'w3'), fld('Sĩ số', F.hs), fld('Bắt đầu từ buổi', F.n), fld('Cô dạy', F.gv), fld('Phòng', F.p)]), see, err,
        el('div', { class: 'lc-a' }, [btn('Xem trước', save, 'on'), btn('Đóng', close), btn('🚫 OFF ngày này', off, 'red'), btn('Bỏ các ô chờ', bo, 'red')])]);
    }
    function editOther(c, q, ca) {
      var back = function () { edit(c); }, one = inp(q.one, ''), r2 = inp(q.rest, 'VD: MS LAN'), ph = inp(c.p.trim(), 'VD: F3', { list: 'lc-ph' });
      open([el('h2', {}, [q.ten || q.one]), el('p', {}, [thu(c.d) + ' · ca ' + ca.gio]), list('lc-ph', phong()), el('div', { class: 'lc-f' }, [fld('Nội dung', one, 'w6'), fld('Cô dạy', r2, 'w3'), fld('Phòng', ph, 'w3')]),
        el('div', { class: 'lc-a' }, [btn('Lưu', function () { var t = lcUp_(one.value) + (r2.value.trim() ? '\n' + lcUp_(r2.value) : ''); confirm('Sửa ' + (q.ten || 'lịch') + ' ' + dm(c.d), t === c.t && lcUp_(ph.value) === c.p.trim() ? [] : [{ d: c.d, r: c.r, cu: c.t, moi: t, p: c.p, p2: lcUp_(ph.value) }], back); }, 'on'),
          btn('🚫 OFF', function () { var m = {}; m[id(c)] = 'nghỉ'; confirm('OFF ' + (q.ten || q.one) + ' ' + dm(c.d), lcShift(S.o, m), back); }, 'red'), btn('Xoá ô này', function () { confirm('Xoá ' + (q.ten || q.one) + ' ' + dm(c.d), [{ d: c.d, r: c.r, cu: c.t, moi: '', p: c.p, p2: c.p }], back); }, 'red'), btn('Đóng', close)])]);
    }

    /* ---------- đổi ngày bắt đầu của lớp đang có ---------- */
    function batDau(c, q, kv) {
      kv = kv || {};
      var cells = kv.cells || S.o, k = lcKhoa(cells, id(c)), back = function () { edit(c); };
      /* buổi đầu nằm trước phần lịch đã tải: hỏi thêm các tháng trước */
      if (!kv.cells && k && k.dau[0].c.d < lcAdd(S.tu, 7) && S.pdl) {
        open([el('h2', {}, ['Ngày bắt đầu · ' + q.ten]), el('p', {}, ['Đang tìm buổi đầu tiên trong lịch các tháng trước…']), el('div', { class: 'lc-a' }, [btn('Huỷ', close)])]);
        var luot = dlg.firstChild;
        post({ type: 'lich', tu: lcAdd(S.tu, -240) }).then(function (j) {
          if (!dlg.open || dlg.firstChild !== luot) return;
          var c2 = j.ok && j.o.filter(function (x) { return id(x) === id(c); })[0];
          if (!j.ok || !c2 || c2.t !== c.t) { open([el('h2', {}, ['Chưa đổi được']), el('p', { class: 'lc-err' }, [j.ok ? 'Lịch vừa có người sửa. Tải lại trang rồi làm lại nhé.' : j.error]), el('div', { class: 'lc-a' }, [btn('Đóng', close)])]); return; }
          batDau(c, q, { cells: j.o });
        }).catch(function () { if (dlg.open && dlg.firstChild === luot) open([el('h2', {}, ['Chưa đổi được']), el('p', { class: 'lc-err' }, ['Mất kết nối. Thử lại nhé.']), el('div', { class: 'lc-a' }, [btn('◀ Quay lại', back), btn('Đóng', close)])]); });
        return;
      }
      if (!k) return;
      var d0 = k.dau[0].c.d, n0 = k.dau[0].p.n, thieu = n0 > 1 && d0 < lcAdd(S.tu, 7) && !S.pdl, W2 = {}; k.U.slice(-8).forEach(function (u) { W2[dow(u[0].c.d)] = 1; });
      var moi = el('input', { type: 'date', value: kv.moi || d0, max: S.den }), info = el('div', { class: 'lc-see' }), err = el('p', { class: 'lc-err', role: 'alert' }), r = null;
      function show() {
        err.textContent = ''; r = moi.value ? lcStart(cells, id(c), moi.value, S.nghi) : null;
        info.textContent = !r ? 'Chọn ngày bắt đầu mới.' : r.loi ? r.loi : !r.ch.length ? 'Đang bắt đầu ' + thu(d0) + '. Chọn ngày khác để đổi.' : 'Buổi ' + n0 + ' chuyển từ ' + thu(r.tu) + ' sang ' + thu(r.den) + (r.den !== moi.value ? ' (ngày học đầu tiên từ ngày đã chọn)' : '') + '. Các buổi sau, chủ đề và buổi TEST tự xếp theo.';
      }
      moi.onchange = moi.oninput = show; show();
      function save() {
        show(); if (!r || r.loi || !r.ch.length) { err.textContent = r && r.loi ? r.loi : 'Chọn một ngày bắt đầu khác nhé.'; return; }
        var after = apply(cells, r.ch), a = lcEnd(cells, id(k.dau[0].c)), m = after.filter(function (x) { return x.d === r.den && lcParse(x.t).ten === k.ten; })[0], b = m && lcEnd(after, id(m));
        var kt = function (e) { return (e.sure ? '' : 'khoảng ') + dm(e.d); };
        confirm('Đổi ngày bắt đầu ' + k.ten + ' sang ' + dm(r.den), r.ch, function () { batDau(c, q, { cells: cells, moi: moi.value }); },
          { o: cells, kt: true, qua: true, note: ['Ngày bắt đầu: ' + dm(r.tu) + ' → ' + dm(r.den)].concat(a && b ? ['Kết thúc khoá: ' + kt(a) + ' → ' + kt(b)] : []) });
      }
      open([el('h2', {}, ['Ngày bắt đầu · ' + k.ten]), el('p', {}, [thieu ? 'Lớp học từ trước ' + dm(d0) + '. Cần bản Apps Script mới để đọc các tháng trước.' : 'Đang bắt đầu ' + thu(d0) + (n0 > 1 ? ' (buổi ' + n0 + ' là buổi đầu tiên có trên lịch)' : '') + ' · học ' + WD7.filter(function (x) { return W2[x]; }).map(function (x) { return TH[x]; }).join(', ')])]
        .concat(thieu ? [el('div', { class: 'lc-a' }, [btn('◀ Quay lại', back), btn('Đóng', close)])] : [el('div', { class: 'lc-f' }, [fld('Ngày bắt đầu mới', moi, 'w3')]), info, err, el('div', { class: 'lc-a' }, [btn('Xem trước', save, 'on'), btn('◀ Quay lại', back), btn('Huỷ', close)])]));
    }

    /* ---------- lớp phụ đạo ---------- */
    /* lương chỉ tài khoản Tổng nhập; chỉ ghi, không hiện lại mức đang dùng (xem ở mục Tính lương) */
    var sep = window.PKVP ? PKVP.tong(u) : u === 'Tổng';
    function tien(v) { var t = String(v || '').trim().toLowerCase(), m; if (!t) return null; m = t.match(/^(\d{1,3}(?:[.,]\d{3})+|\d+)\s*(k|đ|d)?$/); if (!m) return NaN; var n = +m[1].replace(/[.,]/g, ''); return m[2] === 'k' || (n > 0 && n < 1000) ? n * 1000 : n; }
    function luongInp(v) {
      var i = inp(v, 'VD: 150.000', { inputmode: 'numeric', disabled: S.pdl ? null : '' }); i.onblur = function () { var n = tien(i.value); if (n) i.value = n.toLocaleString('vi-VN'); }; return i;
    }
    /* danh sách TA: mỗi dòng một người, thêm bao nhiêu cũng được */
    function taBox(kv) {
      var box2 = el('div', { class: 'lc-tas' }), rows = [], max = S.pdl ? 6 : 1, names = {};
      S.o.forEach(function (c) { lcParse(c.t).tas.forEach(function (t) { names[t] = 1; }); });
      var add = btn('＋ Thêm TA', function () { row({}); rows[rows.length - 1].t.focus(); });
      function row(x) {
        var r = { t: inp(x.ten, 'VD: QUỲNH', { list: 'lc-ta' }), l: luongInp(x.l) };
        r.e = el('div', { class: 'lc-tar' + (sep ? '' : ' k1') }, [el('label', {}, ['Trợ giảng', r.t]), sep ? el('label', {}, ['Lương TA 1 buổi', r.l]) : null, el('button', { type: 'button', class: 'lc-x', 'aria-label': 'Bỏ trợ giảng này', onclick: function () { r.e.remove(); rows.splice(rows.indexOf(r), 1); add.disabled = rows.length >= max; } }, ['✕'])]);
        rows.push(r); box2.insertBefore(r.e, add); add.disabled = rows.length >= max;
      }
      box2.append(list('lc-ta', Object.keys(names).sort()), add); (kv && kv.length ? kv : []).forEach(row);
      return { e: box2, raw: function () { return rows.map(function (r) { return { ten: r.t.value, l: r.l.value }; }); },
        val: function () { return rows.map(function (r) { return { ten: lcUp_(r.t.value).replace(/\s*TA$/, ''), gia: tien(r.l.value) }; }).filter(function (x) { return x.ten || x.gia != null; }); } };
    }
    function loiPd(gv, gia, tas) {
      if (!gv) return 'Chọn cô dạy.';
      if (tas.some(function (t) { return !/^[A-ZÀ-Ỹ][A-ZÀ-Ỹ.]*$/.test(t.ten); })) return 'Tên trợ giảng ghi một từ như trên lịch, ví dụ QUỲNH hoặc V.ANH.';
      if (tas.some(function (t, i) { return tas.some(function (y, j) { return j < i && y.ten === t.ten; }); })) return 'Một trợ giảng đang bị ghi hai lần.';
      if ([gia].concat(tas.map(function (t) { return t.gia; })).some(function (n) { return n != null && !(n >= 0 && n <= 5e6); })) return 'Lương một buổi ghi bằng số, ví dụ 150.000, tối đa 5 triệu.';
      return '';
    }
    /* lương gửi kèm: mỗi người, mỗi thứ trong tuần một dòng. moi: lớp mới, ô trống nghĩa là dùng giá chung */
    function goiLuong(ngay, den, ca, gv, gia, tas, moi) {
      if (!sep || !S.pdl) return []; var out = [];
      ngay.forEach(function (d) { [{ ten: gv, vt: 'GV', gia: gia }].concat(tas.map(function (t) { return { ten: t.ten, vt: 'TA', gia: t.gia }; })).forEach(function (x) { if (x.gia != null || moi) out.push({ tu: d, den: den ? d : '', ca: ca.gio.slice(0, 5), vt: x.vt, ten: x.ten, gia: x.gia || 0 }); }); });
      return out;
    }
    function noiLuong(gv, gia, tas, moi) {
      if (!sep) return []; var f = function (n) { return n ? n.toLocaleString('vi-VN') + ' đ/buổi' : n === 0 || moi ? 'giá chung' : 'giữ như cũ'; };
      return ['Lương: ' + [gvShow(gv) + ' ' + f(gia)].concat(tas.map(function (t) { return t.ten + ' ' + f(t.gia); })).join(' · ')];
    }
    function chuLuong(moi) { return !sep ? null : el('p', { class: 'lc-note' }, [!S.pdl ? 'Lương riêng và từ 2 trợ giảng trở lên cần bản Apps Script mới.' : (moi ? 'Để trống ô lương thì tính theo giá chung (LUONG GV, SETTING).' : 'Để trống ô lương thì giữ mức đang dùng, ghi 0 thì quay về giá chung.') + ' Xem số tiền ở mục 🔒 Tính lương.']); }
    function tabThem(k, o) {   /* k: 0 lớp học, 1 phụ đạo, 2 bổ trợ */
      var p0 = o.p || (o.kv && o.kv.p) || '', F = [addClass, addPd, addBt];
      return el('div', { class: 'lc-v', role: 'group', 'aria-label': 'Loại lớp' }, ['Lớp học', 'Phụ đạo', 'Bổ trợ'].map(function (t, i) { return el('button', { type: 'button', 'aria-pressed': String(i === k), onclick: function () { if (i !== k) F[i]({ d: o.d, ca: o.ca, p: p0, kv: i || !p0 ? null : { p: p0 } }); } }, [t]); }));
    }
    function addPd(o) {
      var kv = o.kv || {}, d0 = o.d || (today < S.den ? today : S.den), ca0 = o.ca || S.ca[S.ca.length - 2] || S.ca[0];
      var gv = gvSelBox(kv.gv), ph = inp(kv.p != null ? kv.p : o.p, 'VD: F3', { list: 'lc-ph' }), d = el('input', { type: 'date', value: kv.d || d0, min: today, max: S.den }), ca = sel(S.ca.map(function (c) { return [c.r0, c.gio]; }), kv.ca != null ? kv.ca : ca0.r0), l = luongInp(kv.l), T = taBox(kv.tas);
      var lap = el('input', { type: 'radio', name: 'lcl' }), le = el('input', { type: 'radio', name: 'lcl' }), w = {}, err = el('p', { class: 'lc-err', role: 'alert' });
      lap.checked = !kv.le; le.checked = !!kv.le;
      var ck = el('div', { class: 'lc-ck' }, WD7.map(function (k) { var i = el('input', { type: 'checkbox' }); i.checked = kv.w ? !!kv.w[k] : k === dow(d0); w[k] = i; return el('label', {}, [i, TH[k]]); })), thu7 = el('div', {}, [el('b', {}, ['Ngày học trong tuần']), ck]);
      lap.onchange = le.onchange = function () { thu7.hidden = le.checked; }; thu7.hidden = le.checked;
      function save() {
        var tas = T.val(), gia = tien(l.value), st = d.value, C = S.ca.filter(function (c) { return c.r0 === +ca.value; })[0], W2 = WD7.filter(function (k) { return w[k].checked; }), cuoi = lcAdd(S.den, -7);
        var fail = loiPd(gv.value, gia, tas) || (!st || st < today || st > S.den ? 'Ngày cần nằm từ hôm nay đến ' + dm(S.den) + '.' : le.checked && st > cuoi ? 'Buổi lẻ chọn đến ' + dm(cuoi) + ' nhé. Tuần cuối của lịch được web lặp lại cho các tuần sau.' : !le.checked && !W2.length ? 'Chọn ít nhất một ngày học trong tuần.' : '');
        if (fail) { err.textContent = fail; return; }
        var ds = []; if (le.checked) ds = [st]; else for (var x = st; x <= S.den; x = lcAdd(x, 1)) if (W2.indexOf(dow(x)) >= 0) ds.push(x);
        ds = ds.filter(function (x) { return S.nghi[x] == null || !le.checked; });
        if (!ds.length) { err.textContent = le.checked ? 'Ngày này trung tâm nghỉ.' : 'Không có ngày học nào từ ' + dm(st) + ' đến ' + dm(S.den) + '.'; return; }
        var at = {}; S.o.forEach(function (c) { at[id(c)] = c; });
        var trung = S.o.filter(function (c) { var q = lcParse(c.t); return q.k === 'pd' && ds.indexOf(c.d) >= 0 && c.r >= C.r0 && c.r <= C.r1 && same(q.gv, gv.value); })[0];
        if (trung) { err.textContent = gvShow(gv.value) + ' đã có buổi phụ đạo ca này ngày ' + dm(trung.d) + '. Bấm vào buổi đó để sửa.'; return; }
        var r = -1; for (var i = C.r0; i <= C.r1 && r < 0; i++) if (ds.every(function (x) { return !at[x + '|' + i] || !at[x + '|' + i].t.trim(); })) r = i;
        if (r < 0) { err.textContent = 'Ca này đã kín chỗ vào các ngày đó. Chọn ca hoặc ngày khác.'; return; }
        var t = lcPd(gv.value, tas.map(function (y) { return y.ten; })), pp = lcUp_(ph.value), dau = {};
        ds.forEach(function (x) { if (!dau[dow(x)]) dau[dow(x)] = x; });
        var out = ds.map(function (x) { var c = at[x + '|' + r] || { t: '', p: '' }; return { d: x, r: r, cu: c.t, moi: S.nghi[x] != null ? lcOff(t, S.nghi[x]) : t, p: c.p, p2: pp || c.p }; });
        var keep = { gv: gv.value, p: ph.value, d: st, ca: C.r0, l: l.value, tas: T.raw(), le: le.checked, w: {} }; WD7.forEach(function (k) { keep.w[k] = w[k].checked; });
        confirm('Thêm lớp phụ đạo ' + gvShow(gv.value), out, function () { addPd({ kv: keep }); }, { luong: goiLuong(Object.keys(dau).map(function (k) { return dau[k]; }), le.checked, C, gv.value, gia, tas, true),
          note: [le.checked ? thu(st) + ' · ' + C.gio : 'Mỗi ' + W2.map(function (k) { return TH[k]; }).join(', ') + ' · ' + C.gio + ' · từ ' + thu(ds[0]), 'Trợ giảng: ' + (tas.map(function (y) { return y.ten; }).join(', ') || 'chưa có')].concat(noiLuong(gv.value, gia, tas, true)) });
      }
      open([el('h2', {}, ['Thêm lớp phụ đạo']), tabThem(1, o), list('lc-ph', phong()), el('div', { class: 'lc-f' }, [fld('Cô dạy', gv, 'w3'), sep ? fld('Lương cô 1 buổi', l, 'w3') : null, fld('Ca học', ca, 'w3'), fld('Phòng', ph, 'w3'), fld('Ngày bắt đầu', d, 'w3')]),
        el('div', { class: 'lc-ck' }, [el('label', {}, [lap, 'Lặp lại hằng tuần']), el('label', {}, [le, 'Chỉ một buổi'])]), thu7, T.e, chuLuong(true),
        el('p', { class: 'lc-note' }, ['Lịch đã có đến ' + dm(S.den) + '. Các tuần web tự thêm sau đó để trống trợ giảng và tự chia khi chốt lịch văn phòng.']), err, el('div', { class: 'lc-a' }, [btn('Xem trước', save, 'on'), btn('Huỷ', close)])]);
    }
    function editPd(c, q, ca, kv) {
      kv = kv || {}; var goc = q.tas.map(function (t) { return { ten: t }; }), back = function () { editPd(c, q, ca, giu()); }, ten = 'phụ đạo ' + gvShow(q.gv);
      var gv = gvSelBox(kv.gv || q.gv), ph = inp(kv.p != null ? kv.p : c.p.trim(), 'VD: F3', { list: 'lc-ph' }), l = luongInp(kv.l), T = taBox(kv.tas || goc), one = el('input', { type: 'radio', name: 'lcp' }), all = el('input', { type: 'radio', name: 'lcp' }), err = el('p', { class: 'lc-err', role: 'alert' }); one.checked = !kv.sau; all.checked = !!kv.sau;
      function giu() { return { gv: gv.value, p: ph.value, l: l.value, tas: T.raw(), sau: all.checked }; }
      function cac() { return all.checked ? S.o.filter(function (x) { var y = lcParse(x.t); return x.r === c.r && x.d >= c.d && dow(x.d) === dow(c.d) && y.k === 'pd' && !y.off && same(y.gv, q.gv); }) : [c]; }
      function save() {
        var tas = T.val(), gia = tien(l.value), fail = loiPd(gv.value, gia, tas); if (fail) { err.textContent = fail; return; }
        var tt = tas.map(function (t) { return t.ten; }), doiTa = tt.join() !== q.tas.join(), doiGv = !same(gv.value, q.gv), p2 = lcUp_(ph.value);
        var out = cac().map(function (x) { var y = lcParse(x.t), pp = x.p.trim() === c.p.trim() && p2 !== c.p.trim() ? p2 : x.p; return { d: x.d, r: x.r, cu: x.t, moi: doiTa || doiGv ? lcPd(doiGv ? gv.value : y.gv, doiTa ? tt : y.tas) : x.t, p: x.p, p2: pp }; }).filter(function (x) { return x.moi !== x.cu || x.p2 !== x.p; });
        var lg = goiLuong([c.d], !all.checked, ca, gv.value, gia, tas, false);
        confirm('Sửa ' + ten + (all.checked ? ' từ ' : ' ') + dm(c.d), out, back, { luong: lg, qua: true, note: lg.length ? noiLuong(gv.value, gia, tas, false) : [] });
      }
      function off() { var m = {}; m[id(c)] = 'nghỉ'; confirm('OFF ' + ten + ' ' + dm(c.d), lcShift(S.o, m), back); }
      function xoa() { confirm('Xoá ' + ten + (all.checked ? ' từ ' : ' ') + dm(c.d), cac().map(function (x) { return { d: x.d, r: x.r, cu: x.t, moi: '', p: x.p, p2: x.p }; }), back, { qua: true }); }
      open([el('h2', {}, ['Phụ đạo · ' + gvShow(q.gv)]), el('p', {}, [thu(c.d) + ' · ca ' + ca.gio]), list('lc-ph', phong()), el('div', { class: 'lc-f' }, [fld('Cô dạy', gv, 'w3'), sep ? fld('Lương cô 1 buổi', l, 'w3') : null, fld('Phòng', ph, 'w3')]), T.e, chuLuong(false),
        el('div', { class: 'lc-ck' }, [el('label', {}, [one, 'Chỉ buổi này']), el('label', {}, [all, 'Từ buổi này về sau'])]), err, el('div', { class: 'lc-a' }, [btn('Lưu', save, 'on'), btn('🚫 OFF', off, 'red'), btn('Xoá', xoa, 'red'), btn('Đóng', close)])]);
    }

    /* ---------- lớp bổ trợ: chọn các bé đang học ở lớp khác, học phí riêng từng bé (office/botro.js) ---------- */
    var TT = null;   /* dữ liệu trung tâm: danh sách bé, lớp, giáo viên, văn phòng */
    function trungTam() { return TT || (TT = post({ type: 'center' }).then(function (j) { if (!j.ok) throw j.error; if (!(j.v >= 10)) throw 'Lớp bổ trợ cần bản Apps Script mới.'; return j; }).catch(function (e) { TT = null; throw typeof e === 'string' ? e : 'Mất kết nối, chưa tải được danh sách bé.'; })); }
    function addBt(o) {
      open([el('h2', {}, ['Thêm lớp bổ trợ']), tabThem(2, o), el('p', { role: 'status' }, ['Đang tải danh sách bé đang học…']), el('div', { class: 'lc-a' }, [btn('Huỷ', close)])]);
      var cho = dlg.lastChild; trungTam().then(function (D) { if (dlg.open && cho.isConnected) btForm(D, o); }, function (e) { if (cho.isConnected) open([el('h2', {}, ['Thêm lớp bổ trợ']), tabThem(2, o), el('p', { class: 'lc-err' }, [e]), el('div', { class: 'lc-a' }, [btn('Thử lại', function () { addBt(o); }, 'on'), btn('Đóng', close)])]); });
    }
    /* tên cô ghi ở SETTING (dùng trong mã lớp) ứng với cô trên lịch */
    function gvSetting(D, ten) {
      var g = S.gv[gvIdx(ten)] || {}, k = function (x) { return lcUp_(String(x || '')).replace(/[.\s]+/g, ' ').trim(); }, a = [g.web, g.ten].concat(g.khac || []).filter(Boolean).map(k);
      return ((D.gv || []).filter(function (x) { return a.indexOf(k(x.ten)) >= 0; })[0] || { ten: '' }).ten.trim();
    }
    function btForm(D, o) {
      var kv = o.kv || {}, d0 = o.d || (today < S.den ? today : S.den), ca0 = o.ca || S.ca[S.ca.length - 2] || S.ca[0], cap = kv.cap || 'STARTERS A', co = D.lop.map(function (l) { return l.lich; }).concat(S.o.map(function (c) { return lcParse(c.t).ten; }));
      var ten = el('p', { class: 'bt-ten', 'aria-live': 'polite' }), T, gv = gvSelBox(kv.gv), ph = inp(kv.p != null ? kv.p : o.p, 'VD: F3', { list: 'lc-ph' }), d = el('input', { type: 'date', value: kv.d || (d0 < today ? today : d0), min: today, max: S.den }), ca = sel(S.ca.map(function (c) { return [c.r0, c.gio]; }), kv.ca != null ? kv.ca : ca0.r0), w = {}, err = el('p', { class: 'lc-err', role: 'alert' });
      var ck = el('div', { class: 'lc-ck' }, WD7.map(function (k) { var i = el('input', { type: 'checkbox' }); i.checked = kv.w ? !!kv.w[k] : k === dow(d0); w[k] = i; return el('label', {}, [i, TH[k]]); }));
      var be = PKBoTro.chon({ D: D, cap: cap, giu: kv.be }), nh = PKBoTro.nhac(kv.nhac || 'ket'), ns = D.role === 'admin' ? null : PKVP.khoa(sel([['', 'Chọn tên…']].concat(D.vp.map(function (v) { return [v.ten.trim(), PKVP.full(v.ten.trim())]; }).filter(function (v) { return v[0]; })), kv.ns || ''));
      var c0 = cap.replace(/ [ABC]$/, ''), k0 = cap.slice(-1), doi = function () { cap = c0 + ' ' + k0; be.capMoi(cap); veTen(); };
      var CB = PKBoTro.CAP.map(function (x) { return el('button', { type: 'button', onclick: function () { c0 = x[0]; doi(); } }, [x[1]]); }), KB = PKBoTro.KHOA.map(function (x) { return el('button', { type: 'button', onclick: function () { k0 = x; doi(); } }, [x]); });
      function veTen() { T = PKBoTro.ten(cap, co); ten.textContent = T.ten; CB.forEach(function (b, i) { b.setAttribute('aria-pressed', String(PKBoTro.CAP[i][0] === c0)); }); KB.forEach(function (b, i) { b.setAttribute('aria-pressed', String(PKBoTro.KHOA[i] === k0)); }); } veTen();
      function save() {
        var st = d.value, C = S.ca.filter(function (c) { return c.r0 === +ca.value; })[0], W2 = WD7.filter(function (k) { return w[k].checked; }), B = be.val(), cg = gvSetting(D, gv.value);
        var fail = !gv.value ? 'Chọn cô dạy.' : !cg ? 'Chưa thấy ' + gvShow(gv.value) + ' trong SETTING, cần thêm tên cô vào cột giáo viên trước.' : !st || st < today || st > S.den ? 'Ngày bắt đầu cần nằm từ hôm nay đến ' + dm(S.den) + '.' : !W2.length ? 'Chọn ít nhất một ngày học trong tuần.' : !B.length ? 'Chọn ít nhất một bé.' : ns && !ns.value ? 'Chọn tên người sửa.' : '';
        if (fail) { err.textContent = fail; return; }
        var ds = []; for (var x = st; x <= S.den; x = lcAdd(x, 1)) if (W2.indexOf(dow(x)) >= 0) ds.push(x);
        if (!ds.length) { err.textContent = 'Không có ngày học nào từ ' + dm(st) + ' đến ' + dm(S.den) + '.'; return; }
        var at = {}; S.o.forEach(function (c) { at[id(c)] = c; });
        var r = -1; for (var i = C.r0; i <= C.r1 && r < 0; i++) if (ds.every(function (x) { return !at[x + '|' + i] || !at[x + '|' + i].t.trim(); })) r = i;
        if (r < 0) { err.textContent = 'Ca này đã kín chỗ vào các ngày đó. Chọn ca hoặc ngày khác.'; return; }
        var t = B.length + '_' + T.ten + ' [1]\n' + lcUp_(gv.value), pp = lcUp_(ph.value), first = true, out = ds.map(function (x) {
          var c = at[x + '|' + r] || { t: '', p: '' }, off = S.nghi[x] != null; if (!off) { if (!first) t = lcBump(t, []); first = false; }
          return { d: x, r: r, cu: c.t, moi: off ? lcOff(first ? t : lcBump(t, []), S.nghi[x]) : t, p: c.p, p2: pp || c.p };
        });
        var keep = { cap: cap, gv: gv.value, p: ph.value, d: st, ca: C.r0, w: {}, be: be.F, nhac: nh.v, ns: ns && ns.value }; WD7.forEach(function (k) { keep.w[k] = w[k].checked; });
        var tong = B.reduce(function (s, b) { return s + (+b.t || (+b.n || 0) * (+b.gia || 0)); }, 0), chua = B.filter(function (b) { return b.t === '' && b.n === ''; }).length;
        confirm('Thêm lớp ' + T.ten, out, function () { btForm(D, { d: o.d, ca: o.ca, kv: keep }); }, { bt: { cap: T.cap, so: T.so, cogiao: cg, ngay: ds[0], nhac: nh.v, be: B }, ns: ns ? ns.value : undefined, nsTen: ns ? PKVP.full(ns.value) : undefined,
          note: [B.length + ' bé, vẫn giữ lớp chính: ' + B.map(function (b) { var m = b.ten.match(/\(([^)]+)\)/); return m ? m[1] : b.ten; }).join(', '), 'Học phí: ' + tong.toLocaleString('vi-VN') + ' đ' + (chua ? ' · ' + chua + ' bé chưa tính' : ''), 'Nhắc học phí: ' + (nh.v === 'ket' ? 'sau khi lớp kết' : 'nhắc ngay')],
          xong: function () { TT = null; dispatchEvent(new Event('pk-lop-moi')); } });
      }
      open([el('h2', {}, ['Thêm lớp bổ trợ']), tabThem(2, o), list('lc-ph', phong()), el('b', { class: 'bt-h' }, ['Cấp độ bổ trợ']), el('div', { class: 'bt-ch', role: 'group', 'aria-label': 'Cấp độ bổ trợ' }, CB), el('b', { class: 'bt-h' }, ['Khoá bổ trợ (lesson plan mở theo khoá này)']), el('div', { class: 'bt-ch', role: 'group', 'aria-label': 'Khoá' }, KB), ten,
        el('div', { class: 'lc-f' }, [fld('Cô dạy', gv, 'w3'), fld('Phòng', ph, 'w3'), fld('Ngày bắt đầu', d, 'w3'), fld('Ca học', ca, 'w3')]), el('b', {}, ['Ngày học trong tuần']), ck, be.e,
        el('b', { class: 'bt-h' }, ['Nhắc học phí']), nh.e, ns ? el('div', { class: 'lc-f' }, [fld('Người sửa (bắt buộc)', ns, 'w6')]) : null, err, el('div', { class: 'lc-a' }, [btn('Xem trước', save, 'on'), btn('Huỷ', close)])]);
    }
    function editBt(c, q, ca, kv) {
      kv = kv || {}; var hs0 = +(q.one.match(LC_HS) || [])[2] || '', hs = inp(kv.hs != null ? kv.hs : hs0, 'VD: 3', { inputmode: 'numeric' }), gv = gvSelBox(kv.gv || q.gv), ph = inp(kv.p != null ? kv.p : c.p.trim(), 'VD: F3', { list: 'lc-ph' }), one = el('input', { type: 'radio', name: 'lcb' }), all = el('input', { type: 'radio', name: 'lcb' }), err = el('p', { class: 'lc-err', role: 'alert' }); one.checked = !kv.sau; all.checked = !!kv.sau;
      var back = function () { editBt(c, q, ca, { hs: hs.value, gv: gv.value, p: ph.value, sau: all.checked }); };
      function cac() { return all.checked ? S.o.filter(function (x) { return x.d >= c.d && lcParse(x.t).ten === q.ten; }) : [c]; }
      function save() {
        if (!gv.value) { err.textContent = 'Chọn cô dạy.'; return; } var p2 = lcUp_(ph.value), doi = !same(gv.value, q.gv), so = +hs.value.replace(/\D/g, '') || hs0;
        confirm('Sửa ' + q.ten + (all.checked ? ' từ ' : ' ') + dm(c.d), cac().map(function (x) { var y = lcParse(x.t); return { d: x.d, r: x.r, cu: x.t, moi: !y.off && (doi || so !== hs0) ? lcSetHs(y.one, so) + '\n' + (doi ? lcUp_(gv.value) : y.rest) : x.t, p: x.p, p2: p2 !== c.p.trim() && x.p.trim() === c.p.trim() ? p2 : x.p }; }).filter(function (x) { return x.moi !== x.cu || x.p2 !== x.p; }), back, { qua: true });
      }
      function off() { var m = {}; m[id(c)] = 'nghỉ'; confirm('OFF ' + q.ten + ' ' + dm(c.d), lcShift(S.o, m), back); }
      function xoa() { confirm('Xoá ' + q.ten + (all.checked ? ' từ ' : ' ') + dm(c.d), cac().map(function (x) { return { d: x.d, r: x.r, cu: x.t, moi: '', p: x.p, p2: x.p }; }), back, { qua: true, kt: 1 }); }
      open([el('h2', {}, [q.ten + ' · buổi ' + q.n]), el('p', {}, [thu(c.d) + ' · ca ' + ca.gio]), list('lc-ph', phong()), el('div', { class: 'lc-f' }, [fld('Sĩ số', hs), fld('Cô dạy', gv), fld('Phòng', ph)]),
        el('div', { class: 'lc-ck' }, [el('label', {}, [one, 'Chỉ buổi này']), el('label', {}, [all, 'Từ buổi này về sau'])]), el('p', { class: 'lc-note' }, ['Lớp học xong: chọn Từ buổi này về sau rồi bấm Xoá, sau đó Kết khoá ở mục Danh sách lớp. Học phí và danh sách bé cũng sửa ở đó.']), err,
        el('div', { class: 'lc-a' }, [btn('Lưu', save, 'on'), btn('🚫 OFF', off, 'red'), btn('Xoá', xoa, 'red'), btn('Đóng', close)])]);
    }

    /* ---------- thêm lớp ---------- */
    function addClass(o) {
      var kv = o.kv || {}, d0 = o.d || (today < S.den ? today : S.den), ca0 = o.ca || S.ca[S.ca.length - 2] || S.ca[0];
      var F = { hs: inp(kv.hs, 'VD: 8', { inputmode: 'numeric' }), ten: inp(kv.ten, 'VD: STARTERS A57', { list: 'lc-cap' }), n: inp(kv.n, 'VD: 1', { inputmode: 'numeric' }), cd: inp(kv.cd, 'Tự điền theo cấp độ'), gv: gvSelBox(kv.gv), p: inp(kv.p, 'VD: F3', { list: 'lc-ph' }), d: el('input', { type: 'date', value: kv.d || d0, min: S.tu, max: S.den }), ca: sel(S.ca.map(function (c) { return [c.r0, c.gio]; }), kv.ca || ca0.r0) };
      var w = {}, ck = WD7.map(function (k) { var i = el('input', { type: 'checkbox' }); i.checked = kv.w ? !!kv.w[k] : k === dow(d0); w[k] = i; return el('label', {}, [i, TH[k]]); });
      var see = el('div', { class: 'lc-see' }), err = el('p', { class: 'lc-err', role: 'alert' });
      function val() { var t = lcUp_(F.ten.value), m = t.match(LC_NAME), ten = m && lcName_(m[1]) === lcName_(t) ? lcName_(t) : ''; var n = +F.n.value || 1; return { hs: +F.hs.value || '', ten: ten, n: n, cd: lcUp_(F.cd.value) || (ten ? lcTopic(ten, n) : ''), gv: F.gv.value }; }
      function show() {
        var v = val(); see.textContent = '';
        if (!F.ten.value.trim()) see.append('Ô trên lịch sẽ ghi: ', el('i', {}, ['8_STARTERS A57 - CLOTHES [1] / MS LAN']));
        else { F.cd.placeholder = v.ten ? lcTopic(v.ten, v.n) || 'Có thể để trống' : 'Tự điền theo cấp độ'; see.append('Ô trên lịch sẽ ghi: ' + (v.ten ? lcBuild(v).replace('\n', ' / ') + '\nKhoá ' + lcTotal(v.ten) + ' buổi, TEST buổi ' + lcTests(v.ten, '', []).join(', ') : '…')); }
      }
      ['hs', 'ten', 'n', 'cd', 'gv'].forEach(function (k) { F[k].oninput = show; F[k].onchange = show; }); show();
      function save() {
        var v = val(), W2 = WD7.filter(function (k) { return w[k].checked; }), ca = S.ca.filter(function (c) { return c.r0 === +F.ca.value; })[0], st = F.d.value;
        var fail = !v.ten ? 'Mã lớp cần có cấp độ và số lớp, ví dụ STARTERS A57 hoặc GRF MOVERS B9.' : !v.gv ? 'Chọn cô dạy.' : !W2.length ? 'Chọn ít nhất một ngày học trong tuần.' : !st || st < S.tu || st > S.den ? 'Ngày bắt đầu cần nằm từ ' + dm(S.tu) + ' đến ' + dm(S.den) + '.' : '';
        if (!fail && S.o.some(function (c) { return c.d >= (st < today ? st : today) && lcParse(c.t).ten === v.ten; })) fail = 'Lớp ' + v.ten + ' đã có trên lịch. Bấm vào lớp đó để sửa hoặc đổi ngày bắt đầu.';
        if (fail) { err.textContent = fail; return; }
        var ds = []; for (var d = st; d <= S.den; d = lcAdd(d, 1)) if (W2.indexOf(dow(d)) >= 0) ds.push(d);
        if (!ds.length) { err.textContent = 'Không có ngày học nào từ ' + dm(st) + ' đến ' + dm(S.den) + '.'; return; }
        /* hàng trống trong ca cho tất cả các ngày; web tự chọn, không đè lên lớp khác */
        var at = {}; S.o.forEach(function (c) { at[id(c)] = c; });
        var r = -1; for (var i = ca.r0; i <= ca.r1 && r < 0; i++) if (ds.every(function (x) { return !at[x + '|' + i] || !at[x + '|' + i].t.trim(); })) r = i;
        if (r < 0) { err.textContent = 'Ca này đã kín chỗ vào các ngày đó. Chọn ca hoặc ngày khác.'; return; }
        var t = lcBuild(v), had = [], pp = lcUp_(F.p.value), out = [], ten = v.ten, first = true;
        t = lcParse(t).one + '\n' + lcRest(v.gv, lcTests(ten, '', []).indexOf(v.n) >= 0, '');
        ds.forEach(function (x) {
          var c = at[x + '|' + r] || { t: '', p: '' }; if (!first) t = lcBump(t, had); if (S.nghi[x] == null) first = false;
          var q = lcParse(t); if (q.ten !== ten) { ten = q.ten; had = []; } if (q.test) had.push(q.n);
          out.push({ d: x, r: r, cu: c.t, moi: S.nghi[x] != null ? lcOff(t, S.nghi[x]) : t, p: c.p, p2: pp || c.p }); if (S.nghi[x] != null) first = true;
        });
        var keep = { hs: F.hs.value, ten: F.ten.value, n: F.n.value, cd: F.cd.value, gv: F.gv.value, p: F.p.value, d: st, ca: ca.r0, w: {} }; WD7.forEach(function (k) { keep.w[k] = w[k].checked; });
        confirm('Thêm lớp ' + v.ten, out, function () { addClass({ kv: keep }); }, { qua: true });
      }
      open([el('h2', {}, ['Thêm lớp mới']), tabThem(0, o), el('p', {}, ['Nhập theo chữ mờ trong ô. Web tự đánh số buổi và chủ đề cho các tuần sau.']), list('lc-ph', phong()), list('lc-cap', ['TINYKIDS A', 'SMARTKIDS A', 'SUPERKIDS A', 'PRE STARTERS A', 'STARTERS A', 'GRF STARTERS A', 'MOVERS A', 'GRF MOVERS A', 'FLYERS A', 'GRF FLYERS A', 'KET A', 'PET A']),
        el('div', { class: 'lc-f' }, [fld('Sĩ số', F.hs), fld('Mã lớp', F.ten), fld('Bắt đầu từ buổi', F.n), fld('Chủ đề', F.cd), fld('Cô dạy', F.gv), fld('Phòng', F.p), fld('Ngày bắt đầu', F.d, 'w3'), fld('Ca học', F.ca, 'w3')]),
        el('b', {}, ['Ngày học trong tuần']), el('div', { class: 'lc-ck' }, ck), see, err, el('div', { class: 'lc-a' }, [btn('Xem trước', save, 'on'), btn('Huỷ', close)])]);
    }

    /* ---------- thêm giáo viên ---------- */
    function addGv() {
      var web = inp('', 'VD: Ms. Hoài'), ten = inp('', 'VD: MS HOÀI'), err = el('p', { class: 'lc-err', role: 'alert' }), auto = true;
      web.oninput = function () { if (auto) ten.value = lcUp_(web.value).replace(/^(MS|MR)\.?\s*/, '$1 '); }; ten.oninput = function () { auto = false; };
      var ok = btn('Thêm', function () {
        var a = web.value.trim(), b = lcUp_(ten.value); if (!/^(Ms|Mr)\.?\s+\S/i.test(a) || !/^(MS|MR) \S/.test(b)) { err.textContent = 'Tên cần bắt đầu bằng Ms. hoặc Mr., ví dụ Ms. Hoài.'; return; }
        ok.disabled = true; post({ type: 'lich_gv', web: a, ten: b }).then(function (j) { ok.disabled = false; if (!j.ok) { err.textContent = j.error; return; } S.gv = j.gvs; paint(); open([el('h2', {}, ['Đã thêm ' + a]), el('p', {}, ['Có thể chọn ' + a + ' trong ô Cô dạy ngay bây giờ.']), el('p', {}, ['Để cô đăng nhập và có bảng lương, thêm mật khẩu ở tab "🔐 Tài khoản GV" và đơn giá ở tab LUONG GV.']), el('div', { class: 'lc-a' }, [btn('Đóng', close, 'on')])]); })
          .catch(function () { ok.disabled = false; err.textContent = 'Mất kết nối. Tải lại trang rồi xem cô đã có trong danh sách chưa.'; });
      }, 'on');
      open([el('h2', {}, ['Thêm giáo viên']), el('div', { class: 'lc-f' }, [fld('Tên trên web', web, 'w3'), fld('Tên ghi trên lịch', ten, 'w3')]), el('p', { class: 'lc-note' }, ['Đang có: ' + S.gv.map(function (g) { return gvShow(g.ten); }).join(', ')]), err, el('div', { class: 'lc-a' }, [ok, btn('Huỷ', close)])]);
    }

    /* ---------- giáo viên nghỉ / trung tâm nghỉ ---------- */
    function range(a, b) { var o = []; for (var d = a; d <= b && o.length < 62; d = lcAdd(d, 1)) o.push(d); return o; }
    function offGv(kv) {
      kv = kv || {}; var g = gvSelBox(kv.g || gvSel), a = el('input', { type: 'date', value: kv.a || today, min: S.tu }), b = el('input', { type: 'date', value: kv.b || kv.a || today, min: S.tu, max: S.den }), why = inp(kv.why, 'VD: cô nghỉ phép'), thay = gvSelBox(kv.thay || ''), info = el('div', { class: 'lc-see' }), err = el('p', { class: 'lc-err', role: 'alert' });
      thay.options[0].textContent = 'Không, dời sang buổi sau';
      function hit() { return S.o.filter(function (c) { var q = lcParse(c.t); return c.d >= a.value && c.d <= b.value && q.k && !q.off && g.value && same(q.gv, g.value); }); }
      function show() { var h = hit(); info.textContent = !g.value ? 'Chọn cô nghỉ để xem các buổi bị ảnh hưởng.' : h.length ? h.map(function (c) { var q = lcParse(c.t); return thu(c.d) + ', ' + c.gio.split(' - ')[0] + ': ' + (q.ten || q.one) + (q.n ? ' [' + q.n + ']' : ''); }).join('\n') : gvShow(g.value) + ' không có buổi dạy trong những ngày này.'; }
      a.onchange = function () { if (b.value < a.value) b.value = a.value; show(); }; g.onchange = b.onchange = show; show();
      function save() {
        if (!g.value || !a.value || !b.value || b.value < a.value) { err.textContent = 'Chọn cô và ngày nghỉ.'; return; } var h = hit(); if (!h.length) { err.textContent = 'Không có buổi nào để OFF.'; return; }
        if (thay.value && same(thay.value, g.value)) { err.textContent = 'Cô dạy thay phải khác cô nghỉ.'; return; }
        var back = function () { offGv({ g: g.value, a: a.value, b: b.value, why: why.value, thay: thay.value }); }, luc = a.value === b.value ? dm(a.value) : dm(a.value) + ' – ' + dm(b.value);
        if (thay.value) { confirm(gvShow(thay.value) + ' dạy thay ' + gvShow(g.value) + ' ' + luc, h.map(function (c) { return { d: c.d, r: c.r, cu: c.t, moi: swap(c.t, thay.value), p: c.p, p2: c.p }; }), back); return; }
        var m = {}; h.forEach(function (c) { m[id(c)] = why.value.trim() || 'cô nghỉ'; }); confirm(gvShow(g.value) + ' OFF ' + luc, lcShift(S.o, m), back);
      }
      open([el('h2', {}, ['Giáo viên OFF']), el('div', { class: 'lc-f' }, [fld('Cô nghỉ', g, 'w3'), fld('Lý do', why, 'w3'), fld('Từ ngày', a, 'w3'), fld('Đến ngày', b, 'w3'), fld('Có cô dạy thay không?', thay, 'w6', 'Có cô dạy thay thì lớp vẫn học, không dời buổi.')]), info, err, el('div', { class: 'lc-a' }, [btn('Xem trước', save, 'red on'), btn('Huỷ', close)])]);
    }
    function swap(t, gv) { var q = lcParse(t), i = lcUp_(t).indexOf(q.gv); if (q.rest) return q.one + '\n' + lcRest(gv, q.test, q.ta) ; var re = new RegExp(q.gv.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/ /g, '\\s+'), 'i'); return i < 0 ? t : t.replace(re, gv); }
    function offAll(d, kv) {
      kv = kv || {}; var a = el('input', { type: 'date', value: kv.a || d || today, min: today }), b = el('input', { type: 'date', value: kv.b || d || today, min: today }), why = inp(kv.why, 'VD: Tết Dương lịch'), err = el('p', { class: 'lc-err', role: 'alert' });
      a.onchange = function () { if (b.value < a.value) b.value = a.value; };
      function save() {
        var w = why.value.replace(/[·\n\[\]()=+@]/g, ' ').replace(/\s+/g, ' ').replace(/^[\s\-]+/, '').slice(0, 60).trim() || 'trung tâm nghỉ', ds = a.value && b.value && a.value >= today ? range(a.value, b.value) : [], m = {}, map = {}; if (!ds.length || ds.length > 45) { err.textContent = 'Chọn ngày nghỉ từ hôm nay, tối đa 45 ngày một lần.'; return; }
        ds.forEach(function (x) { map[x] = w; }); S.o.forEach(function (c) { var q = lcParse(c.t); if (map[c.d] != null && q.k && q.k !== 'khac' && !q.off) m[id(c)] = w; });
        confirm('Trung tâm OFF ' + (ds.length > 1 ? dm(a.value) + ' – ' + dm(b.value) : dm(a.value)) + ' · ' + w, lcShift(S.o, m), function () { offAll(null, { a: a.value, b: b.value, why: why.value }); }, { nghi: { ngay: ds, why: w } });
      }
      open([el('h2', {}, ['Trung tâm OFF']), el('p', {}, ['Tất cả lớp trong những ngày này được gạch và làm mờ. Bài học, buổi TEST và ngày kết thúc khoá tự dời theo.']), el('div', { class: 'lc-f' }, [fld('Lý do nghỉ', why, 'w6'), fld('Từ ngày', a, 'w3'), fld('Đến ngày', b, 'w3')]), err, el('div', { class: 'lc-a' }, [btn('Xem trước', save, 'red on'), btn('Huỷ', close)])]);
    }
    function openDay(d) {
      open([el('h2', {}, [thu(d) + ' · Trung tâm nghỉ']), el('p', {}, ['Lý do: ' + S.nghi[d]]), el('p', {}, ['Mở lại thì tất cả lớp ngày này học bình thường, các buổi sau lùi về như cũ.']),
        el('div', { class: 'lc-a' }, [btn('✅ Mở lại ngày này', function () { var on = {}; S.o.forEach(function (c) { if (c.d === d && lcIsOff(c.t) && lcWhy(c.t) === S.nghi[d]) on[id(c)] = 1; }); confirm('Mở lại ngày ' + dm(d), lcShift(S.o, {}, on), function () { openDay(d); }, { nghi: {}, mo: d }); }, 'on'), btn('Đóng', close)])]);
    }

    /* ---------- lịch sử ---------- */
    function history() {
      var err = el('p', { class: 'lc-err', role: 'alert' });
      open([el('h2', {}, ['Lịch sử thay đổi']), err, S.log.length ? el('ul', { class: 'lc-l lc-scr' }, S.log.map(function (x) {
        var b = x.huy ? null : btn('↶ Hoàn tác', function () {
          if (b.dataset.ok !== '1') { b.dataset.ok = '1'; b.textContent = 'Bấm lần nữa để hoàn tác'; b.classList.add('red'); return; }
          b.disabled = true; post({ type: 'lich_undo', id: x.id }).then(function (j) { if (!j.ok) { b.disabled = false; err.textContent = j.error; return; } close(); load(); }).catch(function () { err.textContent = 'Mất kết nối. Tải lại trang rồi xem lại.'; });
        });
        return el('li', {}, [el('b', {}, [x.viec]), el('small', {}, [x.luc + ' · ' + x.ai + ' · ' + x.n + ' ô' + (x.huy ? ' · đã hoàn tác' : '')]), b]);
      })) : el('p', {}, ['Chưa có thay đổi nào từ web.']), el('div', { class: 'lc-a' }, [btn('Đóng', close)])]);
    }
    load();
    return { reload: load };
  }
  /* màu từng người trong lịch văn phòng: [nền pastel, chữ đậm] */
  var VP = [['#c4ecda', '#1f6b4a'], ['#f8cfe6', '#97306d'], ['#ffd0c9', '#a13d30'], ['#cbe2fb', '#285f98'], ['#ffdcb5', '#8f5310'], ['#e5dafa', '#5d429c'], ['#fff2a6', '#6f5c0a']];
  window.PKLich = { VP: VP, mount: mount, css: css };
})();
