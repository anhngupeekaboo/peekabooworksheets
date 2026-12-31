/* 👋 Pop-up "Peekaboo! Ai đang truy cập vậy nhỉ?" (nạp từ assign.js, Góc tự học nạp thẳng).
   Teacher, Admin (Office, Dashboard) → đăng nhập ngay tại đây bằng tài khoản trung tâm, phiên giống hệt khi vào từ web của mình (pk-portal, pk-office, khoá máy pk-giu). Student → cấp độ, mã lớp, tên, nickname. Khớp một bé trong lớp → "Học sinh Peekaboo", bài tự luyện được gửi về cho cô;
   không khớp hoặc bỏ qua → "Khách đang truy cập", vẫn xem web nhưng bài không được ghi nhận.
   Máy nhớ bé trong localStorage pka-hs { name, nick, cls }, khách trong pka-khach (6 giờ). Máy chủ: hs_lop, hs_vao trong apps-script.
   Chỉ tự hỏi ở trang chủ, Góc tự học, Cambridge (IELTS không có); trang bài tập khác không hỏi, assign.js tự điền tên bé đã nhớ vào ô Tên. */
(function () {
  if (window.PKVao || window !== window.top) return; window.PKVao = 1;
  var BASE = document.currentScript.src.replace(/[^\/]*$/, ''), ROOT = BASE + '../', BOO = ROOT + 'theme/boo/';
  var EP = window.PKA_ENDPOINT || 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec';
  var LS, SS; try { LS = localStorage; SS = sessionStorage; LS.getItem('x'); } catch (e) { return; }   /* máy chặn lưu trữ: không hỏi, vì không nhớ được bé */
  function get(k) { try { return JSON.parse(LS.getItem(k)); } catch (e) { return null; } }
  function put(k, v) { try { LS.setItem(k, JSON.stringify(v)); } catch (e) {} }
  /* bài mở từ link cô giao: không hỏi. Giáo viên, văn phòng đã đăng nhập: chỉ hiện nhãn tên ở trang chủ */
  if (LS.getItem('pk-nuoi') && !SS.getItem('pk-office') && !SS.getItem('pk-portal')) return;   /* máy đang dùng tài khoản nuôi Boo */
  var NV = SS.getItem('pk-office') || SS.getItem('pk-portal') || SS.getItem('pk-teacher') || LS.getItem('pk-gv');
  if (!NV && SS.getItem('pka-assign') && !/\/(peekaboocambridge|bai-cua-khoa|vuon-boo)\//.test(location.pathname) || /[?&](giao|b)=/.test(location.search)) return;
  var duong = new URL(location.href).pathname, goc = new URL(ROOT, location.href).pathname, con = duong.slice(goc.length).replace(/index\.html$/, '');
  var HOI = /^\/peekaboocambridge\/(index\.html)?$/.test(duong) ||   /* trang chủ có địa chỉ riêng, nạp lại index.html của repo này */
    duong.indexOf(goc) === 0 && (con === '' || /^(goc-tu-hoc|cambridge|vuon-boo|bai-cua-khoa)\//.test(con));
  if (!HOI) return;
  var CAP = [['Kids', ['TinyKids', 'SmartKids', 'SuperKids']], ['Starters', ['Pre Starters', 'Starters', 'GRF Starters']], ['Movers', ['Movers', 'GRF Movers']], ['Flyers', ['Flyers', 'GRF Flyers']], ['KET', ['KET', 'GRF KET']], ['PET', ['PET', 'GRF PET']]];
  var css = '.vw .vw-gr{text-align:left;background:#fff;border-radius:16px;padding:12px;margin-top:12px}.vw .vw-gr>b{display:block;font:800 18px/1.25 "Baloo 2",Nunito,sans-serif;color:#32469D}.vw .vw-gr p{margin:2px 0 10px}.vw .vw-gl{padding:7px 0;border-top:2px solid #FFF1C2;line-height:1.3}.vw .vw-gl span{display:block;font-weight:800}.vw .vw-gl b{font:600 15px/1.35 Nunito,sans-serif;color:#A33509}' +
    '.vw .vw-loa{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:auto;min-height:52px;margin:2px auto 14px;padding:6px 20px 6px 12px;border:3px solid #F7921D;border-radius:999px;background:#FFF9DE;color:#1F2D6E}.vw .vw-loa:hover{background:#FFF3B8}.vw .vw-loa span{font-size:27px;line-height:1}.vw .vw-loa[aria-pressed=true]{background:#F7921D;color:#1F2D6E}.vw .vw-loa[aria-pressed=true] span{animation:vw-loa .7s ease-in-out infinite alternate}@keyframes vw-loa{to{transform:scale(1.22)}}@media(prefers-reduced-motion:reduce){.vw .vw-loa span{animation:none!important}}' +
    '.vw .vw-nb{background:#FFF9DE;border-radius:18px;padding:2px 12px 12px;margin-top:12px}.vw .vw-nd{display:grid;grid-template-columns:repeat(auto-fit,minmax(104px,128px));justify-content:center;gap:12px;max-height:310px;overflow-y:auto}.vw .vw-nd>div{display:grid;justify-items:center;gap:2px}.vw .vw-nd .mb-b{width:84px;height:84px}.vw .vw-nd b{color:#C2410C;font:800 17px/1.2 "Baloo 2",Nunito,sans-serif}.vw .vw-nd input{min-height:44px;padding:6px 8px;text-align:center;font-size:16px;text-transform:none}' +
    '.vw{position:fixed;inset:0;z-index:2147483200;background:#1F2D6EB3;overflow-y:auto;overscroll-behavior:contain;display:flex;padding:16px;box-sizing:border-box;font:600 16px/1.45 Nunito,"Trebuchet MS",sans-serif;color:#22264A}.vw *{box-sizing:border-box;min-width:0}' +
    '.vw-o{margin:auto;width:100%;max-width:440px;text-align:center}.vw-o>img{display:block;width:150px;height:auto;margin:0 auto -22px;position:relative}.vw-h{background:#fff;border-radius:28px;padding:34px 20px 16px}.vw h2{font:800 27px/1.12 "Baloo 2",Nunito,sans-serif;color:#32469D;margin:0 0 14px;text-wrap:balance}.vw p{margin:0 0 14px}' +
    '.vw button,.vw input,.vw .vw-a{font:800 17px/1.2 Nunito,sans-serif;border-radius:16px;min-height:48px;width:100%}.vw button,.vw .vw-a{cursor:pointer;border:2px solid #32469D;background:#fff;color:#32469D;padding:8px 6px;text-decoration:none}.vw button:hover,.vw .vw-a:hover{background:#FFF1C2}.vw button[aria-pressed=true]{background:#FFD204}' +
    '.vw .vw-c{background:#C2410C;border-color:#C2410C;color:#fff;border-radius:999px;margin-top:14px}.vw .vw-c:hover{background:#A33509}.vw .vw-x{background:#32469D;color:#fff;border-radius:999px;margin-top:10px}.vw .vw-x:hover{background:#1F2D6E}.vw button:disabled{opacity:.45;cursor:default}.vw .vw-l{border:0;background:none;text-decoration:underline;font-size:15px;min-height:44px;width:auto;padding:8px 14px;margin-top:6px}' +
    '.vw .vw-2{display:grid;grid-template-columns:1fr 1fr;gap:12px}.vw .vw-2>*{display:grid;justify-items:center;gap:6px;padding:12px 6px;font:800 21px/1.1 "Baloo 2",Nunito,sans-serif;border-radius:20px;background:#DCEBFF}.vw .vw-2 .s{background:#FFD204;grid-column:1/-1}.vw .vw-2 .s img{width:130px;height:110px}.vw .vw-2 .ad{background:#EDE6FA}.vw .vw-f{text-align:left}.vw .vw-f select,.vw .vw-f input[type=text],.vw .vw-f input[type=password]{width:100%;min-height:48px;border:2px solid #32469D;border-radius:16px;padding:8px 14px;background:#fff;color:#22264A;font:800 17px/1.2 Nunito,sans-serif;text-transform:none}.vw .vw-f input[type=checkbox]{min-height:0}.vw .vw-f label:has([type=checkbox]){margin:12px 0 0!important}.vw .vw-2 img{width:96px;height:82px;object-fit:contain}' +
    '.vw .vw-n{text-align:left;font-weight:800;margin:12px 0 6px;display:block}.vw .vw-g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.vw .vw-g.b{grid-template-columns:repeat(3,minmax(0,1fr))}.vw .vw-g button{overflow-wrap:anywhere}.vw input{border:2px solid #32469D;padding:8px 14px;background:#fff;color:#22264A;text-transform:uppercase}' +
    '.vw .vw-d{display:flex;align-items:center;justify-content:space-between;background:#DCEBFF;border-radius:16px;padding:0 6px 0 14px;font-weight:800;text-align:left}.vw .vw-d .vw-l{margin:0}.vw .vw-e{color:#B3261E;font-weight:800;margin:8px 0 0}.vw .vw-e:empty{display:none}.vw .vw-t{background:#FFF1C2;border-radius:16px;padding:12px}' +
    '.vw h2:focus-visible{outline:0}.vw button:focus-visible,.vw input:focus-visible,.vw a:focus-visible,.vw-k:focus-visible{outline:3px solid #F7921D;outline-offset:2px}.vw-k{position:fixed;left:58px;bottom:10px;z-index:2147481000;display:flex;align-items:center;gap:6px;max-width:calc(100vw - 190px);border:2px solid #32469D;background:#fff;color:#32469D;border-radius:999px;padding:3px 12px 3px 4px;min-height:40px;font:800 14px/1.15 Nunito,sans-serif;text-align:left;cursor:pointer}.vw-k small{display:block;font-size:11.5px;color:#5B5F80}.vw-k img{width:30px;height:auto;flex:none}.vw-m{display:flex;align-items:center;gap:4px;background:#FFF3B8;border-radius:99px;padding:2px 9px 2px 5px;margin-right:-6px}.vw-m b{font:800 18px/1 "Baloo 2",Nunito,sans-serif;color:#C2410C}.vw-m .mb-b{width:36px;height:36px;margin:-6px 0 -3px}.vw-m .mb-b+.mb-b{margin-left:-6px}.vw-m>i:not(.mb-b){font:800 14px/1 "Baloo 2",Nunito,sans-serif;color:#32469D}.co-m>img{display:none}.vw-k.co-m{padding-left:14px}@media(max-width:480px){.vw-k.co-m small{display:none}}' +
    '.vw-dn{flex:none;box-sizing:border-box;display:inline-flex;align-items:center;gap:6px;max-width:190px;min-height:44px;border:0;border-radius:999px;background:#C2410C;color:#fff;font:800 15.5px/1.15 Nunito,sans-serif;padding:6px 16px;margin:0 4px;cursor:pointer;vertical-align:middle}.vw-dn span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.vw-dn:hover{background:#A33509}.vw-dn.co{background:#17633F}.vw-dn.co:hover{background:#0F4A2E}.vw-dn:focus-visible{outline:3px solid #F7921D;outline-offset:2px}@media(min-width:1200px) and (max-width:1420px){html.bk-on header .logo img{width:150px;height:auto}html.bk-on header .tel{padding:8px 12px;font-size:15px}html.bk-on .vw-dn{margin:0;padding:6px 12px;max-width:150px}}@media print{.vw,.vw-k,.vw-dn{display:none!important}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (x === 'on') e.addEventListener('click', a.on); else e.setAttribute(x, a[x]); (k || []).forEach(function (c) { if (c != null) e.append(c); }); return e; }
  function nut(t, f, c) { return el('button', { type: 'button', class: c || '', on: f }, [t]); }
  function boo(k) { return el('img', { src: BOO + k + '.png', alt: '' }); }
  function may() { var m = get('pka-may'); if (!m) put('pka-may', m = Date.now().toString(36) + Math.random().toString(36).slice(2, 10)); return m; }
  function goi(o) {
    var c = new AbortController(), t = setTimeout(function () { c.abort(); }, 25000);
    return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o), signal: c.signal }).then(function (r) { return r.json(); }).finally(function () { clearTimeout(t); });
  }
  var MANG = 'Mạng đang chậm. Con bấm lại lần nữa nhé.';
  var man = null, truoc = null, S = {}, LUOT = 0;   /* S: { cap, nhanh, lop, ten[], nick[], trong, n, k } */
  function hs() { var h = get('pka-hs'); return h && h.name && h.cls ? h : null; }
  function lopDep(s) { return String(s).split(' ').map(function (w) { return /^(GRF|KET|PET)$/.test(w) || /\d/.test(w) ? w : ({ TINYKIDS: 'TinyKids', SMARTKIDS: 'SmartKids', SUPERKIDS: 'SuperKids' })[w] || w.charAt(0) + w.slice(1).toLowerCase(); }).join(' '); }
  /* 🔊 giọng cô đọc từng bước, cho các bé chưa biết chữ (assign/khen/co-N.mp3, N = số câu trong script thu giọng). Chỉ đọc khi bé bấm nút loa, bấm lần nữa thì dừng */
  var loa = null;
  function imCo() { if (loa) loa.pause(); }
  function nutCo(n) {
    var b = el('button', { type: 'button', class: 'vw-loa', 'aria-pressed': 'false', on: function () {
      if (loa && !loa.paused) return imCo();
      loa = new Audio(BASE + 'khen/co-' + n + '.mp3'); loa.onplay = function () { b.setAttribute('aria-pressed', 'true'); }; loa.onpause = loa.onended = loa.onerror = function () { b.setAttribute('aria-pressed', 'false'); };
      var p = loa.play(); if (p) p.catch(function () {});
    } }, [el('span', { 'aria-hidden': 'true' }, ['🔊']), 'Nghe cô đọc']); return b;
  }
  function ve(anh, tieu, k, co) {
    LUOT++;
    if (!man) { truoc = document.activeElement; man = el('div', { class: 'vw', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'vw-h' }); document.body.append(man); document.documentElement.style.overflow = 'hidden'; man.addEventListener('keydown', phim); }
    man.replaceChildren(el('div', { class: 'vw-o' }, [boo(anh), el('div', { class: 'vw-h' }, [el('h2', { id: 'vw-h', tabindex: '-1' }, [tieu]), co ? nutCo(co) : null].concat(k))])); imCo();
    man.querySelector('h2').focus({ preventScroll: true });
  }
  /* giữ phím Tab trong hộp; Esc như nút Bỏ qua */
  function phim(e) {
    if (e.key === 'Escape') { e.preventDefault(); if (NV) { man.remove(); man = null; document.documentElement.style.overflow = ''; } else if (hs()) dong(); else boQua(); return; }
    if (e.key !== 'Tab') return;
    var L = [].filter.call(man.querySelectorAll('button,input,select,a'), function (x) { return !x.disabled; }), a = document.activeElement;
    if (e.shiftKey ? a === L[0] || a.tagName === 'H2' : a === L[L.length - 1]) { e.preventDefault(); L[e.shiftKey ? L.length - 1 : 0].focus(); }
  }
  function dong() {
    imCo();
    if (man) { man.remove(); man = null; document.documentElement.style.overflow = ''; if (truoc && truoc.focus) truoc.focus({ preventScroll: true }); }
    nhan(); document.dispatchEvent(new CustomEvent('pk:vao'));
  }
  function khach() { try { LS.removeItem('pka-hs'); } catch (e) {} put('pka-khach', Date.now()); dong(); }
  function hoi() {
    S = {};
    ve('wow', 'Peekaboo! Ai đang truy cập vậy nhỉ?', [el('div', { class: 'vw-2' }, [el('button', { type: 'button', class: 's', on: buoc }, [boo('read'), 'Student']), el('button', { type: 'button', on: function () { nhanVien('gv'); } }, [boo('co-giao'), 'Teacher']), el('button', { type: 'button', class: 'ad', on: admin }, [boo('office'), 'Admin'])]), nut('Bỏ qua', boQua, 'vw-l')], 1);
  }
  /* ---- Teacher, Office, Dashboard: cùng tài khoản và cùng phiên với giaovien/, office/, tong/ ---- */
  var VAI = { gv: ['Teacher', 'co-giao', 'giaovien/'], vp: ['Office', 'office', 'office/'], tong: ['Dashboard', 'laptop', 'tong/'] }, TH = 'b4944c6ff08dc6f43da2e9c824669b7d927dd1fa976fadc7b456881f51bf5ccc';
  var GV = ['Ms. Trang', 'Ms. Phương Anh', 'Ms. Trâm', 'Ms. Lan', 'Ms. Nguyệt', 'Ms. Phương', 'Ms. Giang'];
  function admin() { ve('office', 'Admin', [el('div', { class: 'vw-2' }, ['vp', 'tong'].map(function (v) { return el('button', { type: 'button', on: function () { nhanVien(v); } }, [boo(VAI[v][1]), VAI[v][0]]); })), nut('Quay lại', hoi, 'vw-l')]); }
  function coGiu(f) { if (window.PKGiu) return f(); var s = el('script', { src: BASE + 'giu.js?v=2' }); s.onload = f; s.onerror = function () { f(); }; document.head.append(s); }
  function nhanVien(v) { coGiu(function () {
    var luu = window.PKGiu && PKGiu.doc(v), sel = el('select', { id: 'vw-us', autocomplete: 'username' }, [el('option', { value: '' }, ['Chọn tên'])]), pw = el('input', { type: 'password', id: 'vw-pw', autocomplete: 'current-password' }), err = el('p', { class: 'vw-e err', role: 'alert' }), ok = el('button', { type: 'submit', class: 'vw-c' }, ['Đăng nhập']);
    var f = el('form', { class: 'vw-f' }, [el('label', { class: 'vw-n', for: 'vw-us' }, ['Tên']), sel, el('label', { class: 'vw-n', for: 'vw-pw' }, ['Mật khẩu']), pw, err, ok]);
    var nhanh = luu ? nut('Vào bằng tài khoản đã lưu' + (v === 'gv' ? ': ' + luu[0] : ''), function () { vao(luu[0], luu[1]); }, 'vw-x') : null;
    ve(VAI[v][1], VAI[v][0] + ' đăng nhập', [nhanh, f, el('a', { class: 'vw-a vw-l', href: ROOT + VAI[v][2], style: 'display:inline-block' }, ['Mở trang ' + VAI[v][0]]), nut('Quay lại', v === 'gv' ? hoi : admin, 'vw-l')].filter(Boolean));
    var L = LUOT; if (window.PKGiu) PKGiu.ve(f);
    if (v === 'gv') GV.forEach(function (t) { sel.append(el('option', { value: t }, [t])); });
    else fetch(EP + '?tk=1').then(function (r) { return r.json(); }).catch(function () { return {}; }).then(function (j) {
      (j.ds || []).forEach(function (x) { if (v === 'vp' || x.ad) sel.append(el('option', { value: x.id }, [x.ten])); });
      if (v === 'vp' && j.chung !== false) sel.append(el('option', { value: 'Văn phòng' }, ['Văn phòng'])); if (v === 'tong' && j.tong !== false) sel.append(el('option', { value: 'Tổng' }, ['Admin']));
      try { var c = LS.getItem(v === 'vp' ? 'pk-vp-ten' : 'pk-tong-ten'); if (c && [].some.call(sel.options, function (o) { return o.value === c; })) sel.value = c; } catch (e) {}
    });
    f.addEventListener('submit', function (e) { e.preventDefault(); if (!sel.value) { err.textContent = 'Cô chọn tên nhé.'; sel.focus(); return; } if (!pw.value.trim()) { err.textContent = 'Cô nhập mật khẩu nhé.'; pw.focus(); return; } vao(sel.value, pw.value.trim()); });
    function vao(u, p) {
      if (ok.disabled) return; ok.disabled = true; err.textContent = ''; ok.textContent = 'Đang kiểm tra';
      goi({ type: 'login', gv: u, pw: p, giu: window.PKGiu ? PKGiu.xin(p) : 0, mid: window.PKGiu && PKGiu.mid ? PKGiu.mid() : '', mten: window.PKGiu && PKGiu.mten ? PKGiu.mten() : '' }).then(function (j) {
        if (L !== LUOT) return; ok.disabled = false; ok.textContent = 'Đăng nhập';
        if (!j.ok) { if (window.PKGiu && PKGiu.laKhoa(p)) { PKGiu.xoa(v); if (nhanh) nhanh.remove(); err.textContent = 'Lần lưu trước đã hết hạn. Cô nhập mật khẩu lại nhé.'; } else err.textContent = j.error || 'Sai tên hoặc mật khẩu.'; return; }
        if (window.PKGiu) p = PKGiu.luu(v, u, p, j); var tk = j.tk;
        if (v === 'gv') { SS.setItem('pk-portal', JSON.stringify([u, p])); SS.removeItem('pk-office'); } else { SS.setItem('pk-office', JSON.stringify(tk ? { u: u, p: p, ten: tk.ten, vp: tk.vp, nhom: tk.nhom } : { u: u, p: p })); SS.removeItem('pk-portal'); }
        SS.setItem('pk-teacher', TH); SS.setItem('pk-vai', v); try { if (tk) LS.setItem(v === 'vp' ? 'pk-vp-ten' : 'pk-tong-ten', u); } catch (e) {} location.reload();
      }).catch(function () { if (L !== LUOT) return; ok.disabled = false; ok.textContent = 'Đăng nhập'; err.textContent = 'Mạng đang chậm. Cô bấm lại nhé.'; });
    }
  }); }
  /* nút Đăng nhập trên thanh đầu trang (trang chủ, Góc tự học, Bài của khoá), đứng cạnh kính lúp; đã vào rồi thì hiện tên, bấm để đổi */
  function nutVao(ten, f) {
    if (!/^(goc-tu-hoc\/|bai-cua-khoa\/)?$/.test(con)) return; var cu = document.querySelector('.vw-dn'), tab = document.getElementById('tabs'), nav = document.querySelector('header nav'), b = el('button', { type: 'button', class: 'vw-dn' + (ten ? ' co' : ''), 'aria-label': ten ? ten + '. Bấm để đổi hoặc đăng xuất' : 'Đăng nhập', on: f }, [el('span', {}, [ten || 'Đăng nhập'])]);
    if (cu) cu.replaceWith(b); else if (tab && tab.closest('nav')) { tab.closest('nav').classList.add('co-sb'); tab.after(b); } else if (nav) { var kinh = nav.querySelector('.pk-sb'); if (kinh) kinh.before(b); else nav.append(b); }
  }
  /* đang là giáo viên, văn phòng: nhãn tên góc trái, bấm để mở trang của mình hoặc đăng xuất */
  function nhanNv() {
    var o = null, t = null; try { o = JSON.parse(SS.getItem('pk-office')); t = JSON.parse(SS.getItem('pk-portal')); } catch (e) {}
    if (!o && !t || /^cambridge\/|^vuon-boo\//.test(con)) return; var v = o ? SS.getItem('pk-vai') === 'tong' || o.u === 'Tổng' || o.nhom === 'ad' && SS.getItem('pk-vai') !== 'vp' ? 'tong' : 'vp' : 'gv', ten = o ? o.ten || (o.u === 'Tổng' ? 'Admin' : VAI[v][0]) : t[0];
    document.head.append(el('style', {}, ['.pka-tbar{display:none!important}']));   /* nhãn này có nút đăng xuất, trang chủ không có bài để giao */
    var the = el('button', { type: 'button', class: 'vw-k', 'aria-label': VAI[v][0] + ': ' + ten + '. Bấm để đăng xuất', on: function () {
      ve(VAI[v][1], 'Hello, ' + ten + '!', [el('a', { class: 'vw-a vw-c', href: ROOT + VAI[v][2], style: 'display:grid;place-items:center' }, ['Mở trang ' + VAI[v][0]]), nut('Xem trang của bé', function () { man.remove(); man = null; document.documentElement.style.overflow = ''; if (window.PKBe) return PKBe.chon(); var s = el('script', { src: ROOT + 'office/be.js?v=7' }); s.onload = function () { PKBe.chon(); }; document.head.append(s); }, ''), nut('Đóng', function () { man.remove(); man = null; document.documentElement.style.overflow = ''; }, ''), nut('Đăng xuất', function () { coGiu(function () { if (window.PKGiu) PKGiu.xoa(v); ['pk-office', 'pk-portal', 'pk-teacher', 'pk-vai', 'pkt-al'].forEach(function (k) { SS.removeItem(k); }); LS.removeItem('pk-gv'); location.reload(); }); }, 'vw-l')]);
    } }, [boo(VAI[v][1]), el('span', {}, [el('small', {}, [VAI[v][0]]), ten])]); document.body.append(the); nutVao(ten, function () { the.click(); });
  }
  function boQua() {
    ve('shocked', 'Khoan đã!', [el('p', { class: 'vw-t' }, ['Nếu con là học sinh Peekaboo thì đừng bỏ qua nhé. Con nhập tên để cô ghi nhận bài của con.']), nut('Con là học sinh Peekaboo', buoc, 'vw-c'), nut('Vào web với tư cách khách', khach, 'vw-l')], 3);
  }
  function da(chu, f) { return el('div', { class: 'vw-d' }, [chu, nut('Đổi', f, 'vw-l')]); }
  function chon(ds, dang, f, c) { return el('div', { class: 'vw-g ' + (c || '') }, ds.map(function (t) { var b = nut(t, function () { f(t); }); b.setAttribute('aria-pressed', String(t === dang)); return b; })); }
  function nhanO(t) { return el('span', { class: 'vw-n' }, [t]); }
  function buoc() {
    var k = [nhanO('Cấp độ')], cuoi = [nut('Quay lại', hoi, 'vw-l')];
    var xoaCap = function () { S = {}; buoc(); }, xoaLop = function () { S = { cap: S.cap, nhanh: S.nhanh }; buoc(); }, xoaTen = function () { S.n = S.k = null; buoc(); };
    if (!S.cap) k.push(chon(CAP.map(function (c) { return c[0]; }), '', function (t) { S.cap = t; buoc(); }, 'b'));
    else if (!S.nhanh) { k.push(da(S.cap, xoaCap), nhanO('Con học lớp nào?'), chon(CAP.filter(function (c) { return c[0] === S.cap; })[0][1], '', function (t) { S.nhanh = t; buoc(); })); }
    else if (!S.lop) {
      var o = el('input', { id: 'vw-ma', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', maxlength: '8' }), loi = el('p', { class: 'vw-e', role: 'alert' }), b;
      var tim = function () {
        var ma = o.value.replace(/\s+/g, '').toUpperCase(); if (!ma) { loi.textContent = 'Con nhập mã lớp nhé.'; o.focus(); return; }
        var L = LUOT; loi.textContent = ''; b.disabled = true; b.textContent = 'Boo đang tìm…';
        goi({ type: 'hs_lop', lop: S.nhanh + ' ' + ma, may: may() }).then(function (r) {
          if (L !== LUOT) return;
          if (r.ok) { S.lop = r.lop; S.ten = r.ten; S.nick = r.nick; S.trong = r.trong; buoc(); return; }
          loi.textContent = r.doi ? 'Con nhập sai nhiều lần rồi. Con đợi 15 phút rồi thử lại nhé.' : 'Mã chưa đúng. Con hỏi lại cô nhé.'; b.disabled = false; b.textContent = 'Tìm tên con'; o.focus();
        }).catch(function () { if (L !== LUOT) return; loi.textContent = MANG; b.disabled = false; b.textContent = 'Tìm tên con'; });
      };
      b = nut('Tìm tên con', tim, 'vw-x'); o.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !b.disabled) tim(); });
      k.push(da(S.nhanh, xoaCap), el('label', { class: 'vw-n', for: 'vw-ma' }, ['Mã lớp']), o, loi, b);
    } else {
      k = [nhanO('Lớp của con'), da(lopDep(S.lop), xoaLop), nhanO('Tên của con')];
      if (!S.n) k.push(chon(S.ten, '', function (t) { S.n = t; buoc(); }));
      else {
        var KHONG = 'Con chưa có nickname', loi2 = el('p', { class: 'vw-e', role: 'alert' });
        var vao = nut('Vào web', function () {
          var L = LUOT; vao.disabled = true; vao.textContent = 'Boo đang mở cửa…';
          goi({ type: 'hs_vao', lop: S.lop, n: S.n, k: S.k === KHONG ? '' : S.k }).then(function (r) { if (L !== LUOT) return; if (r.ok) dung(r); else sai(); })
            .catch(function () { if (L !== LUOT) return; loi2.textContent = MANG; vao.disabled = false; vao.textContent = 'Vào web'; });
        }, 'vw-c'); vao.disabled = !S.k;
        k.push(da(S.n, xoaTen), nhanO('Nickname của con'), chon(S.nick.concat(S.trong ? [KHONG] : []), S.k, function (t) { S.k = t; buoc(); }), loi2, vao);
      }
    }
    ve('read', S.lop ? 'Con là bạn nào nè?' : 'Chào con! Con học lớp nào nè?', k.concat(cuoi), 2);
    var i = man.querySelector('input'); if (i) i.focus({ preventScroll: true });
  }
  function dung(r) {
    put('pka-hs', { name: r.n, nick: r.k, cls: r.lop, at: Date.now() }); put('pka-student', { name: r.n, nick: r.k || r.n, given: r.n, picked: 1 });
    try { LS.removeItem('pka-khach'); } catch (e) {}
    ve('love', 'Chào ' + (r.k || r.n) + '!', [el('p', { class: 'vw-t' }, ['Học sinh Peekaboo', el('br'), el('b', {}, [r.n + (r.k ? ' (' + r.k + ')' : '')]), el('br'), 'Lớp ' + lopDep(r.lop)]), el('p', {}, ['Từ giờ, bài con tự luyện trên web sẽ được gửi cho cô.']), nut('Vào web', dong, 'vw-c')], 4);
  }
  function sai() {
    ve('wink', 'Khách đang truy cập', [el('p', { class: 'vw-t' }, ['Tên và nickname chưa khớp. Bài của khách không được ghi nhận.']), nut('Con nhập lại', function () { S.n = S.k = null; buoc(); }, 'vw-c'), nut('Vào web với tư cách khách', khach, 'vw-l')], 14);
  }
  /* nhãn góc dưới trái: đang là ai, bấm để đổi */
  function nhan() {
    var cu = document.querySelector('.vw-k'); if (cu) cu.remove();
    var h = hs();
    var ten = h ? h.nick || h.name : '';
    document.body.append(el('button', { type: 'button', class: 'vw-k', 'aria-label': (h ? 'Học sinh Peekaboo: ' + ten : 'Khách đang truy cập') + '. Bấm để đổi', on: h ? doi : hoi }, [boo('face'), el('span', {}, h ? [el('small', {}, ['Học sinh Peekaboo']), ten] : ['Khách đang truy cập'])]));
    nutVao(ten, h ? doi : hoi); if (h) mon(ten); if (h && !window.PKGiao) document.head.append(el('script', { src: BASE + 'bai-giao.js?v=1' })); if (h && !window.PKSai && (con === '' || /^bai-cua-khoa\//.test(con)) && !document.getElementById('cs-js')) document.head.append(el('script', { id: 'cs-js', src: BASE + 'cau-sai.js?v=1' }));
  }
  /* 🍓 món vừa được và tổng điểm đồ ăn của Boo, ngay trên thẻ tên (assign/mon-boo.js) */
  var chayBoo = 0;
  function mon(ten) {
    if (!window.PKMon) { if (!mon.p) { mon.p = el('script', { src: BASE + 'mon-boo.js?v=14' }); mon.p.onload = function () { mon(ten); }; document.head.append(mon.p); } return; }
    var the = document.querySelector('.vw-k'), n = PKMon.tong(ten), cu = the && the.querySelector('.vw-m'); if (cu) cu.remove(); if (!the) return;
    if (!chayBoo) { chayBoo = 1; document.head.append(el('script', { src: BASE + 'boo-chay.js?v=12' })); if (/^(bai-cua-khoa\/)?$/.test(con) && !window.PKNha) document.head.append(el('script', { src: BASE + 'boo-nha.js?v=2' })); }
    the.classList.add('co-m'); the.append(el('span', { class: 'vw-m', 'aria-label': PKMon.ke(n) }, PKMon.chia(n).map(function (g) { return PKMon.boo(Math.min(g, PKMon.DAY - 1), 1, PKMon.doi() && 'd'); }).concat(PKMon.so(n) > 2 ? el('i', {}, ['×' + PKMon.so(n)]) : [], el('b', {}, [n + 'gr']))));
  }
  document.addEventListener('pk:mon', function () { var h = hs(); if (h) mon(h.nick || h.name); });
  /* 🐻 Boo của con: tất cả Boo đang nuôi (mới nhất trước), bé đặt tên cho từng Boo */
  function nhaBoo(b) {
    if (!window.PKMon) return null; var n = PKMon.tong(b), k = PKMon.so(n), L = [], i;
    var o = function (i) {
      var g = i === k - 1 ? n % PKMon.DAY : PKMon.DAY - 1, v = el('input', { type: 'text', maxlength: '12', placeholder: 'Đặt tên', 'aria-label': 'Tên của Boo ' + (i + 1), value: PKMon.docTen(b)[i] || '', autocomplete: 'off' });
      v.addEventListener('change', function () { var D = PKMon.docTen(b).slice(); while (D.length < k) D.push(''); D[i] = v.value = v.value.replace(/[<>&"]/g, '').trim().slice(0, 12); PKMon.datTen(b, D, 1); });
      return el('div', {}, [PKMon.boo(g, 1, PKMon.doi() && 'd'), el('b', {}, [(i === k - 1 ? g : PKMon.DAY) + 'gr']), v]);
    };
    for (i = k - 1; i >= 0 && L.length < 40; i--) L.push(o(i));
    return el('div', { class: 'vw-nb' }, [el('b', { class: 'vw-n' }, [k > 1 ? 'Boo của con (' + k + ' bé)' : 'Boo của con']), el('div', { class: 'vw-nd' }, L), el('div', { class: 'vw-gr' }, [el('b', {}, ['Tổng cộng ' + n + 'gr']), el('p', {}, [PKMon.len(n) + '.']), el('b', {}, ['Muốn Boo lớn thêm, con làm gì?'])].concat([
      ['Làm bài xong', 'mỗi bài 1 đến 10gr, càng đúng nhiều càng được nhiều'], ['Làm lại cho điểm cao hơn', 'được cộng phần hơn'], ['Làm đúng từ 90% bài cấp cao hơn', 'thêm 1 đến 2gr'], ['Quay video gửi cô', '10gr mỗi video']
    ].map(function (x) { return el('div', { class: 'vw-gl' }, [el('span', {}, [x[0]]), el('b', {}, [x[1]])]); })))]);
  }
  function doi() {
    var h = hs(); if (!h) return hoi();
    ve('love', 'Chào ' + (h.nick || h.name) + '!', [el('p', { class: 'vw-t' }, ['Học sinh Peekaboo', el('br'), el('b', {}, [h.name + (h.nick ? ' (' + h.nick + ')' : '')]), el('br'), 'Lớp ' + lopDep(h.cls)]), nhaBoo(h.nick || h.name), nut('Đúng rồi, học tiếp', dong, 'vw-c'), /bai-cua-khoa/.test(con) ? null : el('a', { class: 'vw-a vw-x', href: ROOT + 'bai-cua-khoa/', style: 'display:grid;place-items:center;margin-top:10px' }, ['Bài của khoá']), nut('Không phải con, đổi tên', function () { S = {}; buoc(); }, 'vw-l')]);
  }
  function chay() {
    var st = el('style'); st.textContent = css; document.head.append(st);
    if (!/\bNunito\b/.test([].map.call(document.querySelectorAll('link[href*="fonts.googleapis"]'), function (l) { return l.href; }).join())) document.head.append(el('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@800&family=Nunito:wght@600;800&display=swap' }));
    if (NV) return nhanNv(); window.PKVaoMo = hoi;
    if (!hs() && !(Date.now() - (get('pka-khach') || 0) < 216e5)) hoi(); else nhan();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', chay); else chay();
})();
