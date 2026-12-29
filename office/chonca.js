/* 🗓 CHỌN CA TUẦN: nhân viên văn phòng tự chọn ca cho tuần tới. Bấm vào hàng của mình trong một ngày, chọn 1 trong 5 kiểu ca.
   Ca được lưu riêng qua Apps Script (type: vc, vc_luu), chưa vào file lịch; admin nhập mật khẩu Tổng để chốt (vc_chot) thì mới ghi vào file.
   PKChonCa.mount(root, EP, u, p) */
(function () {
  var TH = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'], LO = 450, HI = 1275, BOO = new URL('../theme/boo/ta.png?v=1', document.currentScript.src).href;
  var CA = [['Sáng', '08:00', '11:30'], ['Chiều', '14:00', '17:30'], ['Tối', '17:30', '21:00'], ['Chiều + tối', '14:00', '21:00']];
  var CSS = '.cc-ta{background:#fff;border:2px solid #f1dfa0;border-radius:16px;padding:12px 14px;margin:0 0 10px}.cc-ta h3{margin:0 0 6px;color:#33479C;font-size:18px}.cc-ta ul{list-style:none;margin:0;padding:0}.cc-ta li{display:grid;grid-template-columns:150px 1fr auto;gap:2px 10px;align-items:baseline;padding:6px 0;border-top:2px solid #f4ecd0;font-size:15px}.cc-ta li span{color:#6b6140;font-weight:700}.cc-ta li i{font-style:normal;font-weight:800;color:#33479C}.cc-ta li i.e{color:#c0392b}.cc-ta li small{grid-column:3;color:#A65F00;font-weight:700;font-size:13px}.cc-ta .lc-note{margin:8px 0 0}@media(max-width:560px){.cc-ta li{grid-template-columns:1fr auto}.cc-ta li span{grid-column:1/-1}.cc-ta li small{grid-column:2}}' +
    '.cc-st{display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#fff;border:2px solid #f1dfa0;border-radius:16px;padding:10px 14px;margin:0 0 10px}.cc-st>span{border:2px solid var(--c);border-radius:999px;padding:3px 11px;font-weight:800;font-size:14px;background:#fff}.cc-st>span.ok{background:var(--n);color:var(--c)}.cc-st>b{margin-left:auto;color:#6b6140}.cc-me{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-weight:800;margin:0 0 10px}.cc-me select{height:42px;border:2px solid #33479C;border-radius:12px;padding:0 10px;font:800 16px Nunito,sans-serif;color:#22264A;background:#fff}.cc-me i{font-style:normal;font-size:14px;color:#1e7a3c}.cc-me i.e{color:#c0392b}' +
    '.cc-g{background:#fff;border:2px solid #f1dfa0;border-radius:18px;padding:6px 14px 10px}.cc-ax{display:flex;margin-left:92px}.cc-ax>span{width:86px;flex:none}.cc-ax>div{position:relative;flex:1;height:20px}.cc-ax i{position:absolute;font-style:normal;font-size:12px;font-weight:800;color:#6b6140;transform:translateX(-50%)}.cc-d{display:flex;border-top:2px solid #f4ecd0;padding:6px 0}.cc-d h3{width:92px;flex:none;margin:0;color:#33479C;font-size:17px;align-self:center}.cc-d h3 small{display:block;color:#6b6140;font-size:13px}.cc-rs{flex:1;min-width:0}' +
    '.cc-r{all:unset;box-sizing:border-box;display:flex;align-items:center;width:100%;height:22px;margin:1px 0}.cc-r>span{width:86px;flex:none;font-weight:800;font-size:13px;color:var(--c);white-space:nowrap}.cc-r>span.b{position:relative;flex:1;width:auto;min-width:0;height:100%;background:repeating-linear-gradient(90deg,#fafafa 0,#fafafa calc(100%/27.5 - 1px),#ececec calc(100%/27.5 - 1px),#ececec calc(100%/27.5))}.cc-r b{position:absolute;top:1px;bottom:1px;border-radius:7px;background:var(--n);box-shadow:inset 0 0 0 1.5px var(--c);color:var(--c);font-size:12.5px;font-weight:800;line-height:20px;text-align:center;white-space:nowrap;overflow:hidden}.cc-r.me{height:32px;cursor:pointer}.cc-r.me>span.b{outline:2px solid var(--c);border-radius:7px;background-color:#fff}.cc-r.me:hover>span.b{filter:brightness(.97)}.cc-r.me:focus-visible>span.b{outline:3px solid #F7921D}.cc-r.me b{font-size:13.5px;line-height:30px}.cc-r u{position:absolute;left:10px;top:6px;font-size:13px;color:#757575;text-decoration:none}.cc-r.cu b{opacity:.6}.cc-r em{position:absolute;right:6px;top:50%;transform:translateY(-50%);font-style:normal;font-size:11px;font-weight:800;border-radius:6px;padding:1px 6px;background:#fff;color:#b3261e;border:1px solid #b3261e}.cc-d.td h3{color:#1d5b2f}.cc-d.td{background:#f1fbf3}' +
    '.cc-n .b{display:flex;background:none!important}.cc-n s{flex:1;text-decoration:none;text-align:center;font-size:11.5px;font-weight:800;line-height:20px;border-right:1px solid #fff;color:#22264A}.cc-n{--c:#6b6140}' +
    '.cc-f{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:14px 0}.cc-f>span{margin-left:auto;font-weight:700}.cc-f>span b{font-size:20px}.lc-b.ok{background:#1b7f3f;border-color:#1b7f3f;color:#fff}.cc-ad{background:#eef1fb;border:2px dashed #33479C;border-radius:14px;padding:12px 14px;margin:0 0 12px;font-weight:700}.cc-ad form{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.cc-ad input,.cc-p input{height:42px;border:2px solid #b9c3ea;border-radius:12px;padding:0 11px;font:700 16px Nunito,sans-serif;width:200px;max-width:100%;box-sizing:border-box}.cc-ok{background:#e3f6e8;border:2px solid #1b7f3f;border-radius:14px;padding:12px 14px;margin:0 0 12px;font-weight:800}' +
    '.cc-c{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0}.cc-c button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;border:2px solid #ddd3ab;border-radius:14px;background:#fffdf4;padding:11px 4px;font-weight:700;font-size:14px;color:#4c5070}.cc-c button b{display:block;font-size:18px;color:#22264A}.cc-c button[aria-pressed=true]{background:var(--n);border-color:var(--c);color:var(--c)}.cc-c button[aria-pressed=true] b{color:var(--c)}.cc-c button:focus-visible{outline:3px solid #F7921D}.cc-c button:last-child{grid-column:span 2;border-style:dashed}.cc-t{display:flex;gap:8px;align-items:center;margin:0 0 10px}.cc-t[hidden]{display:none}.cc-t select{flex:1;min-width:0;height:44px;border:2px solid #E7D68C;border-radius:12px;padding:0 8px;font:700 16px Nunito,sans-serif;background:#fff;color:#22264A}.cc-x{display:flex;flex-wrap:wrap;gap:6px}.cc-x button{all:unset;cursor:pointer;background:var(--n);color:var(--c);border-radius:999px;padding:5px 12px;font-weight:800;font-size:14.5px}' +
    '.cc-r b.h,.cc-r.me b.h{font-size:9.5px;line-height:10px}.cc-r.me b.h{font-size:11px;line-height:14px}' +
    /* Boo TA đứng trên ô cam: đang trong ca trực nhưng đi làm TA */
    '.cc-r.tt,.cc-r.me.tt{height:58px}.cc-r.tt>span:first-child{padding-top:28px;box-sizing:border-box}.cc-r.tt b,.cc-r.me.tt b{top:29px;line-height:26px;box-sizing:border-box}.cc-k{position:absolute;top:29px;bottom:1px;z-index:2;display:flex;align-items:center;justify-content:center;white-space:nowrap;color:#7A2E00;font-weight:800;font-size:13px;line-height:1.2;background:repeating-linear-gradient(135deg,#FFE3C2 0,#FFE3C2 6px,#FFD3A1 6px,#FFD3A1 12px);box-shadow:inset 0 0 0 2px #C2570C;border-radius:5px}.cc-k img{position:absolute;left:50%;bottom:calc(100% - 4px);transform:translateX(-50%);height:32px;width:auto;max-width:none}.cc-kc{font-weight:800;font-size:14px;color:#7A2E00;margin:0 0 8px}.cc-kc img{display:inline-block;height:26px;width:auto;max-width:none;vertical-align:-7px;margin-right:6px}@media(max-width:900px){.cc-r.tt,.cc-r.me.tt{height:66px}.cc-r.tt b,.cc-r.me.tt b{padding:18px 0 0!important;line-height:17px}.cc-k{bottom:18px;font-size:11.5px}.cc-k img{height:30px;bottom:calc(100% - 3px)}}' +
    '@media(max-width:640px){.cc-r.me b.h{font-size:8px;line-height:18px;letter-spacing:-.4px}.cc-g{padding:4px 8px 8px}.cc-ax{margin-left:0}.cc-ax>span,.cc-r>span{width:58px;overflow:hidden}.cc-r>span{font-size:12px}.cc-d{display:block}.cc-d h3{width:auto;margin:0 0 3px}.cc-d h3 small{display:inline;margin-left:6px}.cc-r.me{height:40px}.cc-r.me b{line-height:38px;font-size:12.5px}.cc-r u{top:10px}.cc-r b{font-size:10.5px}.cc-n s{font-size:10px}.cc-st>b{margin-left:0}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); }); return e; }
  function btn(t, f, c, a) { return el('button', Object.assign({ type: 'button', class: 'lc-b ' + (c || ''), onclick: f }, a || {}), [t]); }
  function pm(t) { return +t.slice(0, 2) * 60 + +t.slice(3); }
  function hm(n) { return ('0' + (n / 60 | 0)).slice(-2) + ':' + ('0' + n % 60).slice(-2); }
  function ng(t) { return +t.slice(0, 2) + 'h' + (t.slice(3) === '00' ? '' : t.slice(3)); }
  function dm(d) { return +d.slice(8) + '/' + +d.slice(5, 7); }
  function pc(m) { return (m - LO) / (HI - LO) * 100; }
  function phut(g) { return g.reduce(function (a, x) { return a + pm(x[1]) - pm(x[0]); }, 0); }
  function gio(p) { return String(Math.round(p / 0.6) / 100).replace('.', ',') + 'h'; }
  function show(n) { return window.PKVP ? PKVP.short(n) : n.replace(/^MS\s/i, 'Ms ').replace(/\s+TA$/, ''); }
  function eq(a, b) { return a[0] === b[0] && a[1] === b[1]; }

  /* màu của một người: --n nền pastel, --c chữ và viền */
  function mau(ten, n) { var m = PKLich.VP[Math.max(0, ten.indexOf(n)) % PKLich.VP.length]; return '--n:' + m[0] + ';--c:' + m[1]; }
  function css() { PKLich.css(); if (!document.getElementById('cc-css')) { var st = el('style', { id: 'cc-css' }); st.textContent = CSS; document.head.append(st); } }
  /* buổi TA trùng giờ trực của một người trong một ngày. t: lịch TA của tuần (Apps Script taChia_), g: ca trực → [{ a, z: phút }] */
  function khoa(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'D').toUpperCase().replace(/^\s*MS\.?\s+/, '').replace(/\s+TA\s*$/, '').replace(/\s+/g, ''); }
  function trungTa(t, n, d, g) {
    return (t && t.ds || []).filter(function (x) { return x.d === d && x.ta && khoa(x.ta) === khoa(n); }).map(function (x) { var m = String(x.gio).match(/\d{1,2}:\d\d/g) || []; return { a: m[0] ? pm(('0' + m[0]).slice(-5)) : 0, z: m[1] ? pm(('0' + m[1]).slice(-5)) : 0 }; })
      .filter(function (x) { return x.z > x.a && g.some(function (c) { return c[1] && pm(c[0]) < x.z && x.a < pm(c[1]); }); });
  }
  /* Lịch TA máy chủ gửi là bản lưu lúc chốt. Đổi TA trong Lịch dạy sau đó thì bản này cũ, nên đọc lại TA ngay từ Lịch dạy.
     t: lịch TA đã lưu, w: thứ 2 của tuần, post: hàm gọi Apps Script. Không đọc được Lịch dạy thì giữ bản đã lưu. */
  var LD = null, LDt = 0;
  function docLich(post) {
    if (!LD || Date.now() - LDt > 60000) { LDt = Date.now(); LD = post({ type: 'lich' }).then(function (j) { if (!j.ok) throw j.error; return j.o; }); LD.catch(function () { LD = null; }); }
    return LD;
  }
  function taMoi(t, w, post) {
    return docLich(post).then(function (o) {
      var den = lcAdd(w, 6), ds = [], dem = JSON.parse(JSON.stringify(t.dem || {}));
      o.forEach(function (c) {
        if (c.d < w || c.d > den) return; var q = lcParse(c.t); if (q.off || !(q.test || q.k === 'pd')) return;
        (q.tas.length ? q.tas : ['']).forEach(function (n) { ds.push({ d: c.d, gio: c.gio, lop: q.k === 'pd' ? 'Phụ đạo ' + q.gv : q.ten, ta: n }); });
      });
      ds.sort(function (x, y) { return x.d < y.d ? -1 : x.d > y.d ? 1 : pm(('0' + x.gio.match(/\d{1,2}:\d\d/)).slice(-5)) - pm(('0' + y.gio.match(/\d{1,2}:\d\d/)).slice(-5)); });
      function cong(a, k) { (a || []).forEach(function (x) { var m = dem[x.d.slice(0, 7)]; if (m && x.ta) Object.keys(m).forEach(function (n) { if (khoa(n) === khoa(x.ta)) m[n] += k; }); }); }
      cong(t.ds, -1); cong(ds, 1);
      return Object.assign({}, t, { ds: ds, dem: dem });
    }).catch(function () { return t; });
  }
  /* chừa chỗ cho giờ của ca: căn giữa khoảng trống lớn nhất không bị ô cam che */
  function cho(a, ta) {
    var s = pm(a[0]), e = pm(a[1]), m = s, G = [s, s]; ta.slice().sort(function (x, y) { return x.a - y.a; }).concat([{ a: e, z: e }]).forEach(function (y) { var k = Math.min(y.a, e); if (k - m > G[1] - G[0]) G = [m, k]; m = Math.max(m, y.z); });
    return '0 ' + (pc(e) - pc(G[1])) + '% 0 ' + (pc(G[0]) - pc(s)) + '%';
  }
  function boo() { return el('img', { src: BOO, alt: '' }); }
  function chuThich() { return el('div', { class: 'cc-kc' }, [boo(), 'Trong ca trực nhưng đi làm TA']); }
  /* lưới thanh thời gian, dùng cho cả lịch chính thức và chọn ca. o(tên, ngày) → { g: ca, off: lý do, nhac: chữ nhắc, mo: vẽ mờ, ta: buổi TA trùng giờ (trungTa), bam: hàm khi bấm } */
  function luoi(ds, ten, o, demNguoi, nay) {
    css(); var moc = []; for (var h = 8; h <= 20; h += 2) moc.push(h);
    var co = false, g = el('div', { class: 'cc-g' }, [el('div', { class: 'cc-ax', 'aria-hidden': 'true' }, [el('span'), el('div', {}, moc.map(function (x) { return el('i', { style: 'left:' + pc(x * 60) + '%' }, [x + 'h']); }))])].concat(ds.map(function (d, i) {
      var O = ten.map(function (n) { return o(n, d); });
      return el('div', { class: 'cc-d' + (d === nay ? ' td' : '') }, [el('h3', {}, [TH[i], el('small', {}, [dm(d) + (d === nay ? ' · hôm nay' : '')])]), el('div', { class: 'cc-rs' }, ten.map(function (n, k) {
        var x = O[k]; if (!x) return null;
        var bar = x.off != null ? [] : x.g.map(function (a) { var e = a[1] ? pm(a[1]) : pm(a[0]) + 60; return el('b', { class: e - pm(a[0]) <= 60 && a[1] ? 'h' : null, style: 'left:' + pc(pm(a[0])) + '%;width:' + (pc(e) - pc(pm(a[0]))) + '%' }, e - pm(a[0]) <= 60 && a[1] ? [ng(a[0]), el('br'), ng(a[1])] : [ng(a[0]) + '–' + (a[1] ? ng(a[1]) : '?')]); });
        if (x.off != null) bar.push(el('u', {}, ['OFF · ' + x.off])); else if (x.nhac) bar.push(el('em', {}, [x.nhac])); else if (x.bam && !x.g.length) bar.push(el('u', {}, ['＋ chọn ca']));
        var ta = x.off == null && x.ta || [], chu = ta.map(function (y) { return 'đi TA ' + ng(hm(y.a)) + '–' + ng(hm(y.z)); }).join('; '); if (ta.length) { co = true; x.g.forEach(function (a, j) { if (a[1]) bar[j].style.padding = cho(a, ta); }); }
        ta.forEach(function (y) { bar.push(el('span', { class: 'cc-k', style: 'left:' + pc(y.a) + '%;width:' + (pc(y.z) - pc(y.a)) + '%' }, [boo(), 'TA'])); });
        return el(x.bam ? 'button' : 'div', { title: chu ? show(n) + ' ' + chu : null, type: x.bam ? 'button' : null, class: 'cc-r' + (x.bam ? ' me' : '') + (x.mo ? ' cu' : '') + (ta.length ? ' tt' : ''), style: mau(ten, n), onclick: x.bam || null, 'aria-label': x.bam ? show(n) + ', ' + TH[i] + ' ' + dm(d) + ': ' + (x.off != null ? 'OFF' : x.g.map(function (a) { return a.join(' đến '); }).join(', ') || 'chưa có ca') + (chu ? ', ' + chu : '') : null }, [el('span', {}, [show(n)]), el('span', { class: 'b' }, bar)]);
      }).concat([demNguoi ? dem(O, i) : null]))]);
    })));
    return co ? el('div', {}, [chuThich(), g]) : g;
  }
  /* số người trực từng nửa giờ; đỏ nhạt = giờ mở cửa mà chưa có ai */
  function dem(O, i) {
    var k = []; for (var m = LO; m < HI; m += 30) { var c = O.filter(function (x) { return x && x.off == null && x.g.some(function (a) { return a[1] && m >= pm(a[0]) && m < pm(a[1]); }); }).length, dong = (m >= 690 && m < 840) || m >= 1260 || (i < 5 && m < 480); k.push(el('s', { style: (m === 1260 ? 'flex:.5;' : '') + 'background:' + (c ? ['', '#fff5c9', '#dcf3e0', '#c0e8c9'][Math.min(c, 3)] : dong ? '#f3f1ea' : '#ffd3d3') }, [c || ''])); }
    return el('div', { class: 'cc-r cc-n' }, [el('span', {}, ['Số người']), el('span', { class: 'b' }, k)]);
  }

  function mount(root, EP, u, p) {
css();
    root.textContent = '';
    var box = el('div', { class: 'lc lcc' }), dlg = el('dialog', { class: 'lc-d' }), S = null, W = '', G = {}, me = '', ql = window.PKVP ? PKVP.tong(u) : u === 'Tổng', admin = ql, dirty = {}, dang = false, tin = '', loi = '';
    var rieng = !ql && window.PKVP && PKVP.toi;   /* tài khoản riêng: chỉ chọn ca của mình */
    try { me = localStorage.getItem('pk_chonca_ten') || ''; } catch (e) {}
    root.append(box, dlg); box.append(el('p', { class: 'lc-note' }, ['Đang tải lịch chọn ca…']));
    function post(o) { return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: u, pw: p }, o)) }).then(function (r) { return r.json(); }); }
    function days() { return TH.map(function (_, i) { return lcAdd(W, i); }); }
    function col(n) { return mau(S.ten, n); }
    /* ca đang có trong file (bỏ ngày OFF và ca thiếu giờ ra); lui = 7 để lấy tuần trước */
    function tuFile(n, lui) { var o = {}; days().forEach(function (d) { var x = S.file[lcAdd(d, -lui) + '|' + n], g = x && x.off == null ? x.g.filter(function (a) { return a[1]; }) : []; if (g.length) o[d] = g.map(function (a) { return a.slice(); }); }); return o; }
    function take(j) {
      S = j; W = j.tuan; var g = {}; if (j.chot && j.ta) taMoi(j.ta, W, post).then(function (t) { if (S !== j || t === j.ta) return; t.ds.forEach(function (x) { x.truc = S.ten.some(function (n) { return trungTa({ ds: [x] }, n, x.d, (S.file[x.d + '|' + n] || {}).g || []).length; }); }); j.ta = t; paint(); });
      S.ten.forEach(function (n) { g[n] = dirty[n] && G[n] ? G[n] : S.c[n] && !S.chot ? JSON.parse(JSON.stringify(S.c[n].g)) : tuFile(n, 0); });
      G = g; if (rieng) me = S.ten.filter(PKVP.cung)[0] || ''; if (S.ten.indexOf(me) < 0) me = ''; loi = j.loi || ''; paint();
    }
    function load(w) { dirty = {}; return post({ type: 'vc', tuan: w || undefined }).then(function (j) { if (!j.ok) throw j.error; take(j); }).catch(function (e) { box.textContent = ''; box.append(el('p', { class: 'lc-err' }, [e === 'missing name' ? 'Mục Chọn ca tuần cần bản Apps Script mới. Sau khi bấm Triển khai, tải lại trang.' : typeof e === 'string' ? e : 'Chưa tải được. Kiểm tra mạng rồi tải lại trang.'])); }); }
    /* mỗi lần đổi ca là tự lưu; đang lưu dở thì đợi xong rồi lưu tiếp */
    function luu(n, xong) {
      if (n) dirty[n] = { xong: xong != null ? xong : dirty[n] ? dirty[n].xong : !!(S.c[n] && S.c[n].x) };
      var k = Object.keys(dirty)[0]; if (!k || dang) { paint(); return; }
      dang = true; tin = 'Đang lưu…'; paint(); var gui = JSON.stringify(G[k]), x = dirty[k].xong, w = W;
      post({ type: 'vc_luu', tuan: w, ten: k, g: G[k], xong: x ? 1 : 0, v: S.c[k] ? S.c[k].v : 0 }).then(function (j) {
        dang = false; if (w !== W) return;
        if (!j.ok) { delete dirty[k]; tin = ''; loi = j.error; load(W).then(function () { loi = j.error; if (S) paint(); }); return; }
        if (JSON.stringify(G[k]) === gui && dirty[k] && dirty[k].xong === x) delete dirty[k];
        tin = 'Đã lưu'; take(j); if (Object.keys(dirty).length) luu();
      }).catch(function () { dang = false; tin = ''; loi = 'Mất kết nối, ca vừa chọn chưa lưu. Kiểm tra mạng rồi bấm lại.'; paint(); });
    }
    function sua(n) { return !S.chot && (admin || n === me); }

    function paint() {
      var ds = days(), xong = S.ten.filter(function (n) { return S.c[n] && S.c[n].x; }).length, y = scrollY; box.textContent = '';
      function toi(w) { if (Object.keys(dirty).length) { loi = 'Đợi lưu xong rồi chuyển tuần nhé.'; paint(); return; } tin = ''; load(w); }
      box.append(el('div', { class: 'lc-top' }, [el('div', {}, [btn('◀', function () { toi(lcAdd(W, -7)); }, '', { 'aria-label': 'Tuần trước', disabled: W <= S.min ? '' : null }), el('h2', {}, ['Chọn ca ' + dm(W) + ' – ' + dm(ds[6])]), btn('▶', function () { toi(lcAdd(W, 7)); }, '', { 'aria-label': 'Tuần sau', disabled: W >= lcAdd(S.min, 35) ? '' : null })]),
        el('div', { class: 'lc-note', style: 'margin:0' }, [S.chot ? '' : 'Hạn chọn: Chủ nhật ' + dm(lcAdd(W, -1))])]));
      box.append(el('div', { class: 'cc-st' }, S.ten.map(function (n) { var x = S.c[n] && S.c[n].x; return el('span', { class: x ? 'ok' : '', style: col(n) }, [(x ? '✓ ' : '… ') + show(n)]); }).concat([el('b', {}, ['Đã xong ' + xong + '/' + S.ten.length])])));
      if (S.chot) box.append(el('div', { class: 'cc-ok' }, ['🔒 Lịch tuần này đã chốt lúc ' + S.chot.slice(11) + ' ngày ' + dm(S.chot.slice(0, 10)) + '. Ca bên dưới là lịch chính thức.']), lichTa(S.ta));
      else {
        var s = el('select', { id: 'cc-ai', onchange: function () { if (s.value === '*') { vaoAdmin(); return; } if (!ql) admin = false; me = s.value; try { localStorage.setItem('pk_chonca_ten', me); } catch (e) {} paint(); } }, [el('option', { value: '' }, ['Chọn tên của bạn'])].concat(S.ten.map(function (n) { return el('option', { value: n }, [show(n)]); }), [el('option', { value: '*' }, ['🔒 Admin, sửa tất cả'])]));
        s.value = admin ? '*' : me; if (rieng && PKVP.ta()) { s.value = me; s.disabled = true; }
        box.append(el('div', { class: 'cc-me' }, [el('label', { for: 'cc-ai' }, ['Bạn là']), s, admin ? 'Bấm vào hàng của ai cũng sửa được.' : me ? 'Bấm vào hàng có viền để chọn ca.' : 'Chọn tên trước, rồi bấm vào hàng của mình.', tin ? el('i', { role: 'status' }, [tin]) : null]));
      }
      if (loi) box.append(el('p', { class: 'lc-err', role: 'alert' }, [loi]));
      box.append(luoi(ds, S.ten, function (n, d) {
        var g = G[n][d] || [], x = S.file[d + '|' + n];
        return { g: g, off: !g.length && x && x.off != null ? x.off : null, mo: !S.c[n] && !S.chot && !dirty[n], ta: S.chot ? trungTa(S.ta, n, d, g) : null, bam: sua(n) ? function () { chon(n, d, ds.indexOf(d)); } : null };
      }, true));
      if (!S.chot) box.append(el('div', { class: 'cc-f' }, admin ? S.ten.filter(function (n) { return !(S.c[n] && S.c[n].x); }).map(function (n) { return btn('✓ Xong giúp ' + show(n), function () { luu(n, true); }); }) : !me ? [] : [
        S.c[me] && S.c[me].x && !dirty[me] ? el('div', { class: 'lc-b ok', style: 'cursor:default' }, ['✓ Bạn đã chọn xong']) : btn(Object.keys(G[me]).length ? '✓ Lưu, mình chọn xong' : '✓ Lưu, tuần này không trực', function () { luu(me, true); }, 'ok'), btn('📋 Chép ca tuần trước', chep), el('span', {}, ['Tổng của bạn: ', el('b', {}, [gio(tong(me))])])]));
      if (admin) box.append(khungAdmin(xong));
      scrollTo(0, y);
    }
    /* lịch trợ giảng web tự chia lúc chốt (Apps Script: taChia_) */
    function lichTa(t) {
      if (!t) return '';
      var th = Object.keys(t.dem || {}).filter(function (m, i, a) { return a.indexOf(m) === i; });
      return el('div', { class: 'cc-ta' }, [el('h3', {}, ['Lịch TA buổi test và phụ đạo']), t.loi ? el('p', { class: 'lc-err', role: 'alert' }, [t.loi]) : null,
        t.ds && t.ds.length ? el('ul', {}, t.ds.map(function (x) { return el('li', {}, [el('span', {}, [TH[(new Date(x.d + 'T00:00:00').getDay() + 6) % 7] + ' ' + dm(x.d) + ' · ' + x.gio.slice(0, 5)]), el('b', {}, [x.lop]), el('i', { class: x.ta ? '' : 'e' }, [x.ta || 'Chưa có TA']), x.truc ? el('small', {}, ['trùng giờ trực']) : null]); })) : t.loi ? null : el('p', { class: 'lc-note' }, ['Tuần này không có buổi test hay phụ đạo.']),
        el('p', { class: 'lc-note' }, [th.map(function (m) { return 'Tổng tháng ' + +m.slice(5) + ': ' + Object.keys(t.dem[m]).map(function (n) { return n + ' ' + t.dem[m][n]; }).join(', '); }).concat(t.luc ? ['Chia lúc ' + t.luc.slice(11) + ' ngày ' + dm(t.luc.slice(0, 10)) + '. Đổi TA thì sửa trong Lịch dạy.'] : []).join(' · ')])]);
    }
    function tong(n) { return Object.keys(G[n]).reduce(function (a, d) { return a + phut(G[n][d]); }, 0); }
    function chep() { var g = tuFile(me, 7); if (!Object.keys(g).length) { loi = 'Tuần trước bạn không có ca nào trong lịch.'; paint(); return; } loi = ''; G[me] = g; luu(me); }

    /* ---------- bấm vào một ngày: 5 lựa chọn ca ---------- */
    function open(k) { dlg.textContent = ''; k.forEach(function (x) { if (x) dlg.append(x); }); if (!dlg.open) dlg.showModal(); }
    function chon(n, d, i) {
      var g = (G[n][d] || []).map(function (a) { return a.slice(); }), dau = JSON.stringify(g), mo = false, err = '';
      var P = CA.map(function (c) { return i > 4 && c[0] === 'Sáng' ? ['Sáng', '07:30', '11:30'] : c; });
      /* ca mới thay ca bị chồng giờ; hai ca nối liền nhau thì gộp thành một */
      function them(a) { g = g.filter(function (x) { return x[1] <= a[0] || x[0] >= a[1]; }); g.forEach(function (x) { if (x[1] === a[0]) { a = [x[0], a[1]]; x.bo = 1; } else if (x[0] === a[1]) { a = [a[0], x[1]]; x.bo = 1; } }); g = g.filter(function (x) { return !x.bo; }).concat([a]).sort(function (x, y) { return x[0] < y[0] ? -1 : 1; }); }
      function ve() {
        var t = [0, 1].map(function (k) { var s = el('select', { 'aria-label': k ? 'Giờ ra' : 'Giờ vào' }, [el('option', { value: '' }, [k ? 'Giờ ra' : 'Giờ vào'])]); for (var m = LO; m <= HI; m += 15) s.append(el('option', { value: hm(m) }, [hm(m)])); return s; });
        var khac = g.some(function (a) { return !P.some(function (c) { return eq(a, [c[1], c[2]]); }); });
        open([el('h2', {}, [show(n) + ' · ' + TH[i] + ' ' + dm(d)]), el('p', {}, ['Chọn một hoặc nhiều ca. Bấm lại để bỏ.']),
          el('div', { class: 'cc-c', style: col(n) }, P.map(function (c) { var a = [c[1], c[2]], on = g.some(function (x) { return eq(x, a); }); return el('button', { type: 'button', 'aria-pressed': String(on), onclick: function () { err = ''; if (on) g = g.filter(function (x) { return !eq(x, a); }); else them(a); ve(); } }, [el('b', {}, [c[0]]), c[1] + ' – ' + c[2]]); })
            .concat([el('button', { type: 'button', 'aria-pressed': String(khac), 'aria-expanded': String(mo), onclick: function () { mo = !mo; ve(); } }, [el('b', {}, ['Giờ khác']), 'tự chọn giờ vào, giờ ra'])])),
          mo ? el('div', { class: 'cc-t' }, [t[0], '–', t[1], btn('Thêm', function () { var a = [t[0].value, t[1].value]; if (!a[0] || !a[1] || a[0] >= a[1]) { err = 'Chọn giờ vào trước giờ ra nhé.'; ve(); return; } err = ''; mo = false; them(a); ve(); })]) : null,
          err ? el('p', { class: 'lc-err', role: 'alert' }, [err]) : null,
          g.length ? el('div', { class: 'cc-x', style: col(n) }, g.map(function (a) { return el('button', { type: 'button', 'aria-label': 'Bỏ ca ' + a.join(' đến '), onclick: function () { g = g.filter(function (x) { return x !== a; }); ve(); } }, [a.join(' – ') + '  ✕']); })) : el('p', { class: 'lc-note' }, ['Chưa có ca, tính là nghỉ.']),
          el('div', { class: 'lc-a' }, [btn('Lưu' + (g.length ? ' · ' + gio(phut(g)) : ''), function () { dlg.close(); if (JSON.stringify(g) === dau) return; loi = ''; if (g.length) G[n][d] = g; else delete G[n][d]; luu(n); }, 'on'), btn('Huỷ', function () { dlg.close(); })])]);
      }
      ve();
    }

    /* ---------- admin ---------- */
    function vaoAdmin() {
      var i = el('input', { type: 'password', placeholder: 'Mật khẩu Tổng', autocomplete: 'off' }), err = el('p', { class: 'lc-err', role: 'alert' }), ok = btn('Vào sửa', null, 'on', { type: 'submit' });
      var f = el('form', { class: 'cc-p', onsubmit: function (e) { e.preventDefault(); if (!i.value.trim()) return; ok.disabled = true; err.textContent = ''; post({ type: 'vc', tuan: W, gv: 'Tổng', pw: i.value.trim() }).then(function (j) { ok.disabled = false; if (!j.ok) { err.textContent = j.error; return; } admin = true; dlg.close(); take(j); }).catch(function () { ok.disabled = false; err.textContent = 'Mất kết nối, thử lại nhé.'; }); } }, [i, err, el('div', { class: 'lc-a' }, [ok, btn('Huỷ', function () { dlg.close(); })])]);
      paint(); open([el('h2', {}, ['Admin sửa lịch']), el('p', {}, ['Nhập mật khẩu tài khoản Tổng để sửa ca của mọi người.']), f]);
    }
    function khungAdmin(xong) {
      var i = el('input', { type: 'password', placeholder: 'Mật khẩu Tổng', 'aria-label': 'Mật khẩu Tổng', autocomplete: 'off' }), err = el('p', { class: 'lc-err', role: 'alert' }), chua = S.ten.filter(function (n) { return !S.c[n]; }), mien = ql && u !== 'Tổng', ok = btn(S.chot ? '🔓 Mở lại để sửa' : '🔒 Chốt lịch', null, 'on', { type: 'submit' });
      return el('div', { class: 'cc-ad' }, [S.chot ? 'Cần đổi lịch đã chốt thì mở lại, sửa xong chốt lần nữa, lịch TA cũng tự cập nhật.' : 'Chốt xong, ca được ghi vào file lịch văn phòng và nhân viên không sửa được nữa. TA cho các buổi test, phụ đạo trong tuần cũng tự chia luôn.' + (chua.length ? ' Chưa chọn: ' + chua.map(show).join(', ') + ', giữ nguyên lịch đang có trong file.' : '') + (S.mail ? ' Đã gửi mail báo lúc ' + S.mail.slice(11) + ' ngày ' + dm(S.mail.slice(0, 10)) + '.' : ''),
        el('form', { onsubmit: function (e) {
          e.preventDefault(); if (Object.keys(dirty).length || dang) { err.textContent = 'Đợi lưu xong rồi bấm lại nhé.'; return; } if (!mien && !i.value.trim()) { err.textContent = 'Nhập mật khẩu Tổng.'; return; }
          ok.disabled = true; ok.textContent = 'Đang ghi…'; err.textContent = '';
          post({ type: 'vc_chot', tuan: W, mk: i.value.trim(), mo: S.chot ? 1 : 0 }).then(function (j) { if (!j.ok) { ok.disabled = false; ok.textContent = 'Thử lại'; err.textContent = j.error; return; } tin = ''; take(j); var b = box.querySelector('.cc-ta'); if (b) b.scrollIntoView({ block: 'center' }); }).catch(function () { err.textContent = 'Mất kết nối, chưa biết đã ghi hay chưa. Tải lại trang để xem.'; });
        } }, mien ? [ok] : [i, ok]), err]);
    }
    load();
    return { reload: function () { if (!Object.keys(dirty).length) load(W); } };
  }
  window.PKChonCa = { mount: mount, luoi: luoi, trungTa: trungTa, taMoi: taMoi };
})();
