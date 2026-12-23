/* Peekaboo – chế độ giáo viên cho web luyện thi (Cambridge, IELTS) + chuông thông báo.
   PKTeach.page(): assign.js gọi trên trang luyện thi khi tab được mở từ web giáo viên (giaovien/), văn phòng (office/),
     Dashboard (tong/), hoặc đã mở khoá 🔑. Hiện thanh "Chế độ giáo viên": giao bài cho cả lớp hoặc từng bé, có hạn nộp.
   PKTeach.bell(): chuông góc phải trên; ba trang quản lý gọi sau khi đăng nhập.
   Dữ liệu: Apps Script (assign/apps-script.gs) type 'assign' và 'alerts'; kết quả luyện thi ở file Sheet riêng. */
(function () {
  if (window.PKTeach) return;
  var EP = window.PKA_ENDPOINT || 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec';
  var SITE = 'https://anhngupeekaboo.github.io/peekabooworksheets/', ROOT = new URL('../', document.currentScript.src).href;
  var TEACHERS = ['Ms. Trang', 'Ms. Phương Anh', 'Ms. Trâm', 'Ms. Lan', 'Ms. Nguyệt', 'Ms. Phương', 'Ms. Giang'];   /* thứ tự giống assign/assign.js */
  var OFFICE = ['Văn phòng', 'Tổng'], SS = sessionStorage, LS = localStorage;
  function get(st, k) { try { return JSON.parse(st.getItem(k)); } catch (e) { return null; } }
  function put(st, k, v) { try { st.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function el(t, a, kids) { var e = document.createElement(t); for (var k in a || {}) if (k === 'on') e.onclick = a[k]; else e.setAttribute(k, a[k]); [].concat(kids || []).forEach(function (c) { e.append(c); }); return e; }
  /* tài khoản đang đăng nhập trong tab này */
  function staff() {
    var o = get(SS, 'pk-office'); if (o && o.u) return { gv: o.u, pw: o.p, all: true };
    var t = get(SS, 'pk-portal'); return t && t[0] ? { gv: t[0], pw: t[1], all: OFFICE.indexOf(t[0]) >= 0 } : null;
  }
  function post(b) {
    var s = staff() || {}; if (!b.gv) { b.gv = s.gv; b.pw = s.pw; }
    return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(b) }).then(function (r) { return r.json(); });
  }
  function enc(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function dm(t) { var d = new Date(t); return d.getDate() + '/' + (d.getMonth() + 1); }
  function copy(t, b) {
    var old = b.textContent, ok = function () { b.textContent = '✓ Đã copy'; setTimeout(function () { b.textContent = old; }, 1800); };
    var alt = function () { var a = el('textarea', { style: 'position:fixed;opacity:0' }); a.value = t; (b.closest('.pkt-box') || document.body).append(a); a.select(); try { document.execCommand('copy'); ok(); } catch (e) {} a.remove(); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(ok, alt); else alt();
  }

  var IELTS = /\/ielts[a-z0-9-]*\//.test(location.pathname);
  var css = '.pkt-bg{position:fixed;inset:0;z-index:2147483100;background:rgba(30,30,50,.45);display:flex;align-items:center;justify-content:center;padding:12px}' +
    '.pkt-box{background:#fff;color:#22264A;border-radius:22px;width:100%;max-width:560px;max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);overflow:auto;padding:18px;font:600 16px/1.45 "Nunito",system-ui,sans-serif;box-shadow:0 20px 50px #0005}.pkt-box *,.pkt-pan *,.pkt-top *{box-sizing:border-box}' +
    '.pkt-box h3{font:800 23px/1.2 "Baloo 2","Nunito",sans-serif;color:#32469D;margin:0 0 4px}.pkt-box label,.pkt-box .lb{display:block;font-weight:800;margin:13px 0 5px}' +
    '.pkt-box select,.pkt-box input{width:100%;font:inherit;padding:10px 12px;border:2px solid #cfd8f5;border-radius:12px;background:#fff;color:inherit}.pkt-box select:focus,.pkt-box input:focus{outline:3px solid #ffd204;border-color:#32469D}' +
    '.pkt-ch{display:flex;flex-wrap:wrap;gap:7px;max-height:176px;overflow:auto;padding:2px}.pkt-ch button{font:800 15px/1.15 "Nunito",sans-serif;border:2px solid #cfd8f5;background:#fff;color:#22264A;border-radius:12px;padding:9px 12px;cursor:pointer;min-height:42px}.pkt-ch button[aria-pressed=true]{background:#32469D;border-color:#32469D;color:#fff}' +
    '.pkt-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:15px}.pkt-b{font:800 16px/1 "Nunito",sans-serif;border:0;border-radius:13px;padding:13px 18px;cursor:pointer;background:#32469D;color:#fff}.pkt-b.y{background:#FFD204;color:#22264A}.pkt-b.g{background:#eef1fb;color:#22264A}.pkt-b:disabled{opacity:.55}' +
    '.pkt-err{color:#c2185b;font-weight:800;margin-top:9px}.pkt-err:empty{display:none}.pkt-ok{color:#1f7a45;font-weight:800;margin-top:9px}.pkt-msg{white-space:pre-wrap;word-break:break-word;background:#fffbe8;border:2px dashed #ffd36b;border-radius:12px;padding:10px 12px;font-size:14.5px;margin-top:8px;max-height:220px;overflow:auto}' +
    '.pkt-top{display:flex;align-items:center;gap:8px;background:#22264A;color:#fff;font:800 14px/1.2 "Nunito",system-ui,sans-serif;padding:7px max(2vw,10px)}.pkt-top span{flex:1;min-width:0}.pkt-top button{font:800 14px/1 "Nunito",sans-serif;border:0;border-radius:99px;padding:9px 14px;cursor:pointer;background:#FFD204;color:#22264A;white-space:nowrap}.pkt-top button.l{background:none;color:#cfd8f5;padding:9px 4px;text-decoration:underline}' +
    '.pkt-bell{position:relative;flex:none;width:42px;height:42px;border-radius:50%;border:2px solid #FFD204;background:#fff;font-size:20px;line-height:1;cursor:pointer;display:inline-grid;place-items:center;padding:0}.pkt-bell.fx{position:fixed;top:10px;right:12px;z-index:60;box-shadow:0 3px 10px #0002}' +
    '.pkt-bell b{position:absolute;top:-6px;right:-7px;min-width:21px;height:21px;border-radius:99px;background:#C8102E;color:#fff;font:800 12.5px/21px "Nunito",sans-serif;padding:0 5px;text-align:center}.pkt-bell b:empty{display:none}' +
    '.pkt-pan{position:fixed;top:60px;right:10px;z-index:2147483000;width:min(410px,calc(100vw - 20px));max-height:calc(100vh - 80px);max-height:calc(100dvh - 80px);overflow:auto;background:#fff;color:#22264A;border-radius:20px;box-shadow:0 16px 44px #0004;padding:14px;font:600 15px/1.4 "Nunito",system-ui,sans-serif}' +
    '.pkt-pan h3{font:800 20px/1.2 "Baloo 2","Nunito",sans-serif;color:#32469D;margin:0 0 6px}.pkt-pan h4{font:800 15px/1.2 "Nunito",sans-serif;margin:14px 0 6px;color:#32469D}.pkt-n{border:2px solid #e3e8f7;border-radius:14px;padding:10px 12px;margin:0 0 8px}.pkt-n.late{border-color:#f0a5b0;background:#fff5f6}.pkt-n.all{border-color:#9ad8ad;background:#f3fbf5}' +
    '.pkt-n strong{display:block;font-size:16px}.pkt-n small{display:block;color:#5c6385;font-size:13.5px}.pkt-n p{margin:5px 0 0}.pkt-n .m{color:#C8102E;font-weight:800}.pkt-n .d{color:#1f7a45;font-weight:800}.pkt-n button{font:800 13.5px/1 "Nunito",sans-serif;border:0;border-radius:99px;background:#F5931E;color:#fff;padding:9px 13px;margin-top:8px;cursor:pointer}.pkt-em{color:#5c6385;margin:4px 0}.pkt-pan a{color:#32469D;font-weight:800}' +
    '@media(min-width:700px){body.pkt-fx .bar1 .wr{padding-right:70px}}@media(max-width:560px){body.pkt-on .zbar a.home{display:none}}@media print{.pkt-top,.pkt-bell,.pkt-pan,.pkt-bg{display:none!important}}html.pka-snap .pkt-top,html.pka-snap .pkt-pan{display:none!important}';
  function addCss() { if (!document.getElementById('pkt-css')) { var s = el('style', { id: 'pkt-css' }); s.textContent = css; document.head.append(s); } }
  function box(kids) {
    var b = el('div', { class: 'pkt-box', role: 'dialog', 'aria-modal': 'true' }, kids), bg = el('div', { class: 'pkt-bg' }, [b]);
    b.close = function () { bg.remove(); document.removeEventListener('keydown', esc); }; function esc(e) { if (e.key === 'Escape') b.close(); }
    bg.onclick = function (e) { if (e.target === bg) b.close(); }; document.addEventListener('keydown', esc); document.body.append(bg); return b;
  }

  /* ---------- đăng nhập ngay trên trang (khi mở bằng 🔑 hoặc hết phiên) ---------- */
  function login(after) {
    var who = el('select', { id: 'pkt-u' }, [el('option', { value: '' }, '– Chọn tên –')].concat(TEACHERS.concat(OFFICE).map(function (t) { return el('option', { value: t }, t); })));
    var pw = el('input', { id: 'pkt-p', type: 'password', autocomplete: 'current-password' }), err = el('div', { class: 'pkt-err', role: 'alert' }), go = el('button', { class: 'pkt-b', type: 'submit' }, 'Đăng nhập');
    var f = el('form', {}, [el('h3', {}, '🔑 Đăng nhập để giao bài'), el('div', {}, 'Dùng tên và mật khẩu của web giáo viên hoặc văn phòng.'), el('label', { for: 'pkt-u' }, 'Tên'), who, el('label', { for: 'pkt-p' }, 'Mật khẩu'), pw, err,
      el('div', { class: 'pkt-row' }, [go, el('button', { class: 'pkt-b g', type: 'button', on: function () { b.close(); } }, 'Đóng')])]);
    var b = box([f]);
    f.onsubmit = function (e) {
      e.preventDefault(); var u = who.value, p = pw.value.trim(); if (!u || !p) { err.textContent = 'Cô chọn tên và nhập mật khẩu nhé.'; return; }
      go.disabled = true; err.textContent = '';
      post({ type: 'login', gv: u, pw: p }).then(function (j) {
        go.disabled = false; if (!j.ok) { err.textContent = j.error || 'Sai tên hoặc mật khẩu.'; return; }
        if (OFFICE.indexOf(u) >= 0) put(SS, 'pk-office', { u: u, p: p }); else put(SS, 'pk-portal', [u, p]);
        b.close(); bar(); bell(); after && after();
      }, function () { go.disabled = false; err.textContent = 'Chưa kết nối được. Cô thử lại sau ít phút nhé.'; });
    };
  }

  /* ---------- bài đang mở ---------- */
  function clean(u) { u = new URL(u, location.href); return SITE + u.href.slice(ROOT.length).replace(/\?[^#]*/, '').replace(/#(?!\/).*$/, '').replace(/index\.html(?=#|$)/, ''); }
  var LV = { starters: 'Starters', movers: 'Movers', flyers: 'Flyers', ket: 'KET', pet: 'PET' };
  function here() {
    var m = location.pathname.match(/\/cambridge\/([a-z-]+)\//), r = decodeURIComponent(location.hash).match(/^#\/t\/([^\/]+)(\/.+)?$/), kids = {}, list = [];
    var tidy = function (s) { return String(s).replace(/[←→⏱]/g, '').replace(/\s+/g, ' ').trim(); };
    if (m) {
      if (!r) return { list: [] };
      var c = document.querySelector('.crumb'), parts = c ? c.textContent.split('›').map(tidy) : [], lv = LV[m[1]] || m[1].toUpperCase(), test = tidy((parts[1] || r[1]).split('·')[0]);
      if (r[2]) { var last = parts[parts.length - 1] || test; return { one: { t: lv + ' · ' + (last.indexOf(test) >= 0 ? last : test + ' · ' + last), u: clean(location.href) } }; }
      [].forEach.call(document.querySelectorAll('a[href^="#/t/' + r[1] + '/"]'), function (a) {
        var h = a.getAttribute('href'), n = tidy((a.querySelector('b,strong') || a).textContent); if (kids[h] || a.closest('.pk-side')) return; kids[h] = 1;
        var full = /\/full\//.test(h), p = full ? 'Cả đề ' + n.replace(/^Start full /, '') : (/^Part/.test(n) && /\/p\/L\d/.test(h) ? 'Listening ' : /^Part/.test(n) ? (/\/p\/W\d/.test(h) ? 'Writing ' : /\/p\/RW/.test(h) ? 'R&W ' : 'Reading ') : '') + n;
        list.push({ s: p, t: lv + ' · ' + test + ' · ' + p, u: clean(h) });
      });
      return { name: lv + ' · ' + test, list: list };
    }
    var t = tidy((document.title || '').replace(/·?\s*PEEKABOO.*$/i, '')).slice(0, 150), dir = location.pathname.replace(/[^\/]*$/, '');
    [].forEach.call(document.querySelectorAll('a[href]'), function (a) {
      var u; try { u = new URL(a.getAttribute('href'), location.href); } catch (e) { return; }
      var q = u.pathname.replace(/index\.html$/, ''); if (u.origin !== location.origin || q.indexOf(dir) !== 0 || q === dir || !/\/$/.test(q) || kids[q]) return; kids[q] = 1;
      var n = tidy((a.querySelector('b,strong,h2,h3') || a).textContent).slice(0, 70); list.push({ s: n, t: (t + ' · ' + n).slice(0, 190), u: clean(u.origin + q) });
    });
    return list.length ? { name: t, list: list } : { one: { t: t, u: clean(location.href) } };
  }

  /* ---------- 📤 Giao bài ---------- */
  var classP = null;
  function classes() { return classP || (classP = fetch(EP + '?list=1').then(function (r) { return r.json(); }).then(function (j) { return j.classes || []; }).catch(function (e) { classP = null; throw e; })); }
  function assign() {
    var s = staff(); if (!s) return login(assign);
    var h = here(), picked = {}, who = {}, kids = [], cls = null, chosen = null;
    if (!h.one && !h.list.length) {
      var x = box([el('h3', {}, '📤 Giao bài'), el('p', {}, 'Cô chọn một part hoặc một đề trước, rồi bấm Giao bài nhé.'), el('div', { class: 'pkt-row' }, [el('button', { class: 'pkt-b', type: 'button', on: function () { x.close(); } }, 'Đã hiểu')])]); return;
    }
    var chip = function (txt, on, fn) { var b = el('button', { type: 'button', 'aria-pressed': String(!!on) }, txt); b.onclick = function () { fn(b); }; return b; };
    var none = false, items = el('div', { class: 'pkt-ch' }), names = el('div', { class: 'pkt-ch' }), c = el('select', { id: 'pkt-c' }, [el('option', { value: '' }, 'Đang tải danh sách lớp…')]);
    var own = el('input', { id: 'pkt-c2', placeholder: 'Tên lớp, ví dụ: IELTS tối T3 – T5', 'aria-label': 'Tên lớp tự nhập', style: 'display:none;margin-top:8px', maxlength: 60 }), more = el('input', { id: 'pkt-m', placeholder: 'Ví dụ: Minh Anh, Gia Bảo', autocomplete: 'off' }), nmBox = el('div', {}, [el('div', { class: 'lb' }, 'Học sinh'), names]), moreLb = el('label', { for: 'pkt-m' }, '');
    var due = el('input', { id: 'pkt-d', type: 'date' }), err = el('div', { class: 'pkt-err', role: 'alert' }), out = el('div'), go = el('button', { class: 'pkt-b', type: 'button' }, '📤 Giao bài');
    var d = new Date(Date.now() + 3 * 864e5), z = function (n) { return ('0' + n).slice(-2); }; due.value = d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate());
    var b = box([el('h3', {}, '📤 Giao bài cho học sinh'), el('div', {}, h.one ? h.one.t : h.name)].concat(h.one ? [] : [el('div', { class: 'lb' }, 'Chọn bài (chọn được nhiều bài)'), items],
      [el('label', { for: 'pkt-c' }, 'Lớp'), c, own, nmBox, moreLb, more, el('label', { for: 'pkt-d' }, 'Hạn nộp'), due, err,
        el('div', { class: 'pkt-row' }, [go, el('button', { class: 'pkt-b g', type: 'button', on: function () { b.close(); } }, 'Đóng')]), out]));
    (h.list || []).forEach(function (it) { items.append(chip(it.s, false, function (q) { var on = !picked[it.u]; if (on) picked[it.u] = it; else delete picked[it.u]; q.setAttribute('aria-pressed', String(on)); reset(); })); });
    names.append('Chọn lớp trước nhé.');
    function typed() { return more.value.split(/[,;\n]+/).map(function (x) { return x.replace(/\s+/g, ' ').trim(); }).filter(function (x, i, l) { return x && l.indexOf(x) === i; }); }
    function free() { return c.value === '*'; }
    function mode() { own.style.display = free() ? '' : 'none'; nmBox.style.display = free() ? 'none' : ''; moreLb.textContent = free() ? 'Tên học sinh (cách nhau bằng dấu phẩy)' : 'Nhập thêm tên khác (không bắt buộc)'; }
    function reset() { out.textContent = ''; err.textContent = ''; go.style.display = ''; }
    function paintKids() {
      names.textContent = ''; var some = Object.keys(who).length || none;
      names.append(chip('👥 Cả lớp (' + kids.length + ')', !some, function () { none = !some; who = {}; reset(); paintKids(); }));
      kids.forEach(function (k) { var id = k.n + '|' + k.k; names.append(chip(k.k ? k.k + (k.n ? ' · ' + k.n : '') : k.n, who[id], function () { if (who[id]) delete who[id]; else who[id] = k; none = !Object.keys(who).length; reset(); var y = names.scrollTop; paintKids(); names.scrollTop = y; })); });
    }
    function loadKids() {
      who = {}; none = false; kids = []; reset(); mode(); if (free()) { cls = null; own.focus(); return; }
      cls = (c._l || [])[+c.value] || null; if (c.value === '' || !cls) { cls = null; names.textContent = 'Chọn lớp trước nhé.'; return; }
      var my = cls; names.textContent = 'Đang tải tên học sinh…'; put(LS, 'pkt-cls', cls.lop);
      fetch(EP + '?roster=' + encodeURIComponent(cls.lop)).then(function (r) { return r.json(); }).then(function (j) { if (my !== cls) return; kids = j.students || []; if (kids.length) paintKids(); else names.textContent = 'Lớp này chưa có danh sách. Cô nhập tên ở ô bên dưới nhé.'; }, function () { if (my === cls) names.textContent = 'Chưa tải được tên học sinh. Cô chọn lại lớp nhé.'; });
    }
    c.onchange = loadKids; due.onchange = own.oninput = more.oninput = reset; mode();
    var freeOpt = function () { return el('option', { value: '*' }, '✏️ Lớp khác (tự nhập)'); };
    classes().then(function (L) {
      L = L.filter(function (x) { return s.all || x.gv === s.gv; }).sort(function (a, q) { return (a.gv + a.lop).localeCompare(q.gv + q.lop, 'vi'); }); c._l = L; c.textContent = '';
      c.append(el('option', { value: '' }, L.length ? '– Chọn lớp –' : 'Chưa có lớp trong lịch dạy'));
      L.forEach(function (x, i) { c.append(el('option', { value: i }, x.lop + (x.days ? ' · ' + x.days : '') + (s.all ? ' · ' + x.gv : ''))); });
      c.append(freeOpt()); if (IELTS) { c.value = '*'; mode(); return; }
      var last = get(LS, 'pkt-cls'), i = L.findIndex(function (x) { return x.lop === last; }); if (i >= 0) { c.value = i; loadKids(); }
    }, function () { c.textContent = ''; c.append(freeOpt()); mode(); });
    go.onclick = function () {
      var its = h.one ? [h.one] : h.list.filter(function (x) { return picked[x.u]; }), sel = Object.keys(who).map(function (k) { return who[k]; }), ex = typed(), fr = free(), my = fr ? { lop: own.value.replace(/\s+/g, ' ').trim() || (IELTS ? 'IELTS' : ''), gv: s.gv, days: '' } : cls;
      if (!its.length) { err.textContent = 'Cô chọn ít nhất 1 bài nhé.'; return; }
      if (its.length > 20) { err.textContent = 'Mỗi lần giao tối đa 20 bài.'; return; }
      if (!my || !my.lop) { err.textContent = fr ? 'Cô nhập tên lớp nhé.' : 'Cô chọn lớp hoặc tự nhập tên lớp nhé.'; return; }
      var whole = !fr && kids.length && !none && !sel.length;
      if (!whole && !sel.length && !ex.length) { err.textContent = 'Cô chọn hoặc nhập tên học sinh nhé.'; return; }
      err.textContent = ''; go.disabled = true; go.textContent = 'Đang giao…'; var dd = due.value;
      post({ type: 'assign', lop: my.lop, items: its.map(function (x) { return { t: x.t, u: x.u }; }), who: sel.map(function (k) { return [k.n, k.k]; }), all: !!whole, extra: ex, due: dd }).then(function (j) {
        go.disabled = false; go.textContent = '📤 Giao bài';
        if (!j.ok) { err.textContent = j.error === 'missing name' ? 'Phần ghi thống kê chưa được bật, nên chưa giao được bài.' : j.error || 'Chưa giao được. Cô thử lại nhé.'; return; }
        go.style.display = 'none'; try { SS.removeItem('pkt-al'); } catch (e) {} bell();
        var gi = TEACHERS.indexOf(my.gv), lop = my.lop + (my.days ? ' · ' + my.days : '');
        var link = function (x) { var p = x.u.split('#'); return p[0] + '?b=' + enc([lop, gi >= 0 ? gi : my.gv, x.t].concat(ex.length ? [(j.extra || ex), !whole && !sel.length ? 1 : 0] : [])) + (p[1] ? '#' + p[1] : ''); };
        var msg = '📚 Bài luyện thi lớp ' + my.lop + (dd ? ' · hạn ' + +dd.slice(8) + '/' + +dd.slice(5, 7) : '') + (whole ? '' : '\nDành cho: ' + sel.map(function (k) { return k.k || k.n; }).concat(ex).join(', ')) + '\n\n' + its.map(function (x) { return x.t + ':\n' + link(x); }).join('\n\n');
        var cp = el('button', { class: 'pkt-b y', type: 'button' }, '📋 Copy tin nhắn'); cp.onclick = function () { copy(msg, cp); };
        out.textContent = ''; out.append(el('div', { class: 'pkt-ok', role: 'status' }, '✓ Đã giao ' + its.length + ' bài cho ' + j.n + ' học sinh và ghi vào thống kê.' + (j.again ? ' Bé nào đã được giao bài này thì chỉ đổi hạn nộp.' : '')), el('div', {}, 'Cô gửi tin nhắn này cho học sinh:'), el('div', { class: 'pkt-msg' }, msg), el('div', { class: 'pkt-row' }, [cp]));
        out.scrollIntoView({ block: 'nearest' });
      }, function () { go.disabled = false; go.textContent = '📤 Giao bài'; err.textContent = 'Chưa kết nối được. Cô thử lại sau ít phút nhé.'; });
    };
  }

  /* ---------- thanh giáo viên trên trang luyện thi ---------- */
  function bar() {
    var old = document.querySelector('.pkt-top'); if (old) old.remove(); addCss(); document.body.classList.add('pkt-on');
    var s = staff(), t = el('div', { class: 'pkt-top' }, [el('span', {}, '👩‍🏫 ' + (s ? s.gv : 'Chế độ giáo viên')), el('button', { type: 'button', on: assign }, '📤 Giao bài'),
      el('button', { type: 'button', class: 'l', on: function () { ['pk-office', 'pk-portal', 'pk-teacher', 'pkt-al'].forEach(function (k) { SS.removeItem(k); }); location.reload(); } }, 'Thoát')]);
    document.body.prepend(t);
  }

  /* ---------- 🔔 chuông ---------- */
  var AL = null, bl = null, pan = null;
  /* bài lesson plan: Day giao gần nhất của mỗi lớp còn bé chưa nộp (dữ liệu thẻ lớp ở trang quản lý) */
  function sheets() {
    var R = window.PKC && PKC.res || {}, out = [];
    Object.keys(R).forEach(function (l) {
      var r = R[l], d = r.d[r.d.length - 1]; if (!d || !d.at || Date.now() - d.at < 2 * 864e5 || Date.now() - d.at > 14 * 864e5) return;
      var miss = r.s.filter(function (_, i) { return !d.m[i]; }).map(function (s) { return s[1] || s[0].split(' ').slice(-1)[0]; });
      if (miss.length) out.push({ id: 'ws|' + l + '|' + d.k, lop: l, t: d.t, miss: miss, n: r.s.length });
    });
    return out;
  }
  function late(x) { return x.due && x.due < Date.now() && x.s.some(function (k) { return !k[1]; }); }
  /* Dashboard: Văn phòng vừa sửa / nhập thông tin học sinh (Apps Script chỉ trả về cho tài khoản Tổng) */
  function hsId(x) { return 'hs|' + x.id + '|' + x.at; }
  function hsCard(x, moi) {
    var a = x.at.match(/^\d+-(\d+)-(\d+) (\d+:\d+)/), nd = String(x.sang).replace(/ · KHOAN THU dòng.*$/, '').replace(/^Nghĩ( · )?/, 'Lý do: ');
    return el('div', { class: 'pkt-n' + (moi ? ' late' : '') }, [el('strong', {}, x.ten.replace(/\s+/g, ' ') + ' · ' + x.viec), el('small', {}, [x.ng || 'Văn phòng', x.lop, a ? a[3] + ' ngày ' + +a[2] + '/' + +a[1] : x.at].filter(Boolean).join(' · ')), el('p', { class: 'd' }, (x.tu && x.viec !== 'Nghỉ học' && x.viec !== 'Học lại' ? x.tu + ' → ' : '') + nd)]);
  }
  /* Lớp Phụ Đạo: phụ huynh đăng ký, đổi, huỷ; bé vắng buổi phụ đạo (Apps Script pdBao_) */
  function pdId(x) { return 'pd|' + x.id + '|' + x.at + x.k + x.ngay; }
  function pdCard(x, moi) {
    var W = ['Chủ nhật', 'thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy'], nd = function (d) { return d ? W[new Date(d + 'T00:00:00').getDay()] + ' ' + +d.slice(8) + '/' + +d.slice(5, 7) : ''; }, s = staff() || {}, be = x.nick || x.ten.split(' ').slice(-2).join(' ');
    var co = String(x.gvpd).replace(/^Ms\.\s*/, 'Ms '), chu = nd(x.ngay) + ', ' + x.gio + ', giáo viên ' + co, L = { dk: 'đã đăng ký phụ đạo ' + chu + '.', doi: 'đã đổi ngày phụ đạo từ ' + nd(x.cu) + ' sang ' + chu + '.', huy: 'đã huỷ buổi phụ đạo ' + nd(x.cu || x.ngay) + '.', vang: 'vắng buổi phụ đạo ' + nd(x.ngay) + ', vẫn nằm trong danh sách chờ.' };
    var c = el('div', { class: 'pkt-n' + (moi ? ' late' : '') }, [el('strong', {}, 'Bé ' + be + ', lớp ' + x.lop), el('p', {}, L[x.k] || ''), el('small', {}, x.at.slice(11) + ' ngày ' + +x.at.slice(8, 10) + '/' + +x.at.slice(5, 7))]);
    var nha = !s.all && x.gv === s.gv; if (nha && x.nd) c.append(el('p', { class: 'd' }, 'Đã ghi nội dung cần hỗ trợ.'));
    if (window.PKPD && PKPD.open && x.k !== 'huy') c.append(el('button', { type: 'button', on: function () { closePan(); PKPD.open(x.id, !nha); } }, nha ? (x.nd ? 'Xem ghi chú' : 'Ghi nội dung cần hỗ trợ') : 'Mở Lớp Phụ Đạo'));
    return c;
  }
  function notices() { return (AL && AL.hs || []).map(hsId).concat((AL && AL.pd || []).map(pdId), (AL && AL.items || []).filter(late).map(function (x) { return x.id; }), sheets().map(function (x) { return x.id; })); }
  function badge() { var seen = get(LS, 'pkt-seen') || [], n = notices().filter(function (i) { return seen.indexOf(i) < 0; }).length; bl.firstElementChild.textContent = n ? (n > 99 ? '99+' : n) : ''; bl.setAttribute('aria-label', n ? 'Thông báo: ' + n + ' mới' : 'Thông báo'); }
  function remind(lop, t, miss) { var b = el('button', { type: 'button' }, '📋 Copy lời nhắc'); b.onclick = function () { copy('📣 ' + lop + ' · Bài "' + t + '": các con ' + miss.join(', ') + ' chưa nộp bài, ba mẹ nhắc con làm giúp cô nhé! Cảm ơn ba mẹ ❤️', b); }; return b; }
  function card(x) {
    var miss = x.s.filter(function (k) { return !k[1]; }).map(function (k) { return k[0]; }), done = x.s.filter(function (k) { return k[1]; }), lt = late(x);
    var c = el('div', { class: 'pkt-n' + (lt ? ' late' : miss.length ? '' : ' all') }, [el('strong', {}, x.lop + ' · ' + x.t), el('small', {}, 'Giao ' + dm(x.at) + (x.due ? ' · hạn ' + dm(x.due) : '') + ' · đã làm ' + done.length + '/' + x.s.length)]);
    if (done.length) c.append(el('p', { class: 'd' }, '✓ ' + done.map(function (k) { return k[0] + (k[3] ? ' ' + k[2] + '/' + k[3] : ''); }).join(', ')));
    if (miss.length) c.append(el('p', { class: 'm' }, 'Chưa làm: ' + miss.join(', ')), remind(x.lop, x.t, miss));
    return c;
  }
  function closePan() { if (pan) { pan.remove(); pan = null; bl.setAttribute('aria-expanded', 'false'); } }
  function open() {
    if (pan) return closePan();
    var L = AL && AL.items || [], a = L.filter(late), w = L.filter(function (x) { return !late(x) && x.s.some(function (k) { return !k[1]; }); }), f = L.filter(function (x) { return x.s.every(function (k) { return k[1]; }); }), sh = sheets();
    pan = el('div', { class: 'pkt-pan', role: 'dialog', 'aria-label': 'Thông báo' }, [el('h3', {}, '🔔 Thông báo')]);
    var seen = get(LS, 'pkt-seen') || [], hs = AL && AL.hs || [], sec = function (t, xs, fn) { if (xs.length) { pan.append(el('h4', {}, t + ' (' + xs.length + ')')); xs.slice(0, 40).forEach(function (x) { pan.append(fn(x)); }); } };
    if (AL && AL.off) pan.append(el('p', { class: 'pkt-em' }, 'Chưa tải được phần bài luyện thi.'));
    else if (!AL) pan.append(el('p', { class: 'pkt-em' }, 'Đang tải…'));
    sec('🎟 Lớp Phụ Đạo', AL && AL.pd || [], function (x) { return pdCard(x, seen.indexOf(pdId(x)) < 0); });
    sec('👧 Văn phòng sửa thông tin học sinh', hs, function (x) { return hsCard(x, seen.indexOf(hsId(x)) < 0); });
    sec('⏰ Luyện thi: quá hạn, chưa làm', a, card);
    sec('📚 Bài lesson plan: chưa nộp', sh, function (x) { return el('div', { class: 'pkt-n late' }, [el('strong', {}, x.lop + ' · ' + x.t), el('small', {}, 'Đã nộp ' + (x.n - x.miss.length) + '/' + x.n), el('p', { class: 'm' }, 'Chưa nộp: ' + x.miss.join(', ')), remind(x.lop, x.t, x.miss)]); });
    sec('🕒 Luyện thi: còn hạn', w, card); sec('✓ Luyện thi: đã làm đủ', f, card);
    if (AL && !AL.off && !L.length && !sh.length && !hs.length && !(AL.pd || []).length) pan.append(el('p', { class: 'pkt-em' }, 'Chưa có thông báo nào.'));
    if (AL && AL.sheet) pan.append(el('p', {}, el('a', { href: AL.sheet, target: '_blank', rel: 'noopener' }, 'Mở bảng thống kê luyện thi')));
    document.body.append(pan); bl.setAttribute('aria-expanded', 'true');
    put(LS, 'pkt-seen', notices().slice(0, 300)); badge();
  }
  function bell() {
    var s = staff(); if (!s || window.parent !== window) return; addCss();
    if (!bl) {
      bl = el('button', { type: 'button', class: 'pkt-bell', 'aria-label': 'Thông báo', 'aria-expanded': 'false', on: open }, [el('b'), '🔔']);
      var z = document.querySelector('.zbar'); if (z) z.append(bl); else { bl.classList.add('fx'); document.body.append(bl); document.body.classList.add('pkt-fx'); }
      document.addEventListener('click', function (e) { if (pan && !pan.contains(e.target) && !bl.contains(e.target)) closePan(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePan(); });
      document.addEventListener('pkc:results', badge);
      if (s.gv === 'Tổng') setInterval(function () { if (!document.hidden && !pan) bell(); }, 18e4);   /* Dashboard mở sẵn: 3 phút xem lại 1 lần */
    }
    var hit = get(SS, 'pkt-al'); if (hit && hit.gv === s.gv && Date.now() - hit.at < 12e4) { AL = hit.d; badge(); return; }
    post({ type: 'alerts' }).then(function (j) { AL = j.ok && j.items ? j : { off: 1 }; if (!AL.off) put(SS, 'pkt-al', { gv: s.gv, at: Date.now(), d: AL }); badge(); if (pan) { closePan(); open(); } }, function () { AL = { off: 1 }; if (pan) { closePan(); open(); } });
  }
  window.PKTeach = { bell: bell, page: function () { bar(); bell(); }, assign: assign };
})();
