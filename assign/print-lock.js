/* Peekaboo – mật khẩu cho mọi thao tác in và tải PDF / Word / PowerPoint.
   assign/assign.js tự nạp file này; trang không dùng lookup.js thì thêm
   <script src="(gốc web)/assign/print-lock.js"></script> vào <head>.

   - window.print(), Ctrl/⌘+P và link tải .pdf/.docx/.pptx hỏi mật khẩu văn phòng trước. Nhập đúng thì dùng
     được tới khi đóng hoặc tải lại trang đó.
   - Tab đang đăng nhập Giáo viên: chỉ xem. Không in, không tải (kể cả khi biết mật khẩu Văn phòng), nút in và tải ẩn đi, bấm phím tắt thì hiện lời nhắc.
     Sách để trên Drive trong lesson plan vẫn mở và tải được (assign/drive-view.js).
   - Chưa đăng nhập: hỏi máy chủ (type in_mk: mật khẩu Văn phòng, vẫn dùng được khi tài khoản chung đã khoá đăng nhập).
     Nhập sai bao nhiêu lần cũng không bị khoá hay phải đợi.
   - Mọi trang in có logo chìm giữa trang giấy (trang đã có sẵn img.wm thì giữ logo của trang đó).
   - In từ menu trình duyệt khi chưa mở khoá thì ra trang trắng.
   - Tab đang đăng nhập Văn phòng / Dashboard: không hỏi mật khẩu ở mọi trang, nhưng mỗi lần in, tải được ghi vào Nhật ký thao tác
     (type in_ghi, assign/apps-script.gs); in, tải nhiều bất thường thì máy chủ gửi email cảnh báo.
   Đây là khoá trên giao diện: file vẫn nằm trên web công khai. */
(function () {
  if (window.PKPrintLock) return;
  var EP = window.PKA_ENDPOINT || 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec';
  var R = document.documentElement;
  var open = false, asking = null, orig = window.print, inner = function () { return orig.call(window); };
  inner.pkFree = orig.pkFree;   /* assign.js có thể đã thay window.print trước khi file này nạp xong */
  var GOC = (document.currentScript && document.currentScript.src || new URL('/peekabooworksheets/assign/print-lock.js', location.href).href).replace(/assign\/print-lock\.js.*$/, '');
  var FILE = /\.(pdf|docx?|pptx?)$/i;

  var css = document.createElement('style');
  css.setAttribute('data-pka', '');
  css.textContent = '@media print{html.pk-lock body{display:none!important}}' +
    'img.pk-wm{display:none!important}@media print{html:not(.pk-lock)>img.pk-wm{display:block!important;visibility:visible!important;position:fixed!important;z-index:2147483647;left:50%;top:50%;width:62%;max-width:none;height:auto;margin:0;border:0;opacity:.08;transform:translate(-50%,-50%) rotate(-20deg);pointer-events:none;print-color-adjust:exact;-webkit-print-color-adjust:exact}}' +
    '.pk-an{display:none!important}.pk-pl{border:0;border-radius:20px;padding:20px;width:min(400px,calc(100vw - 28px));box-sizing:border-box;background:#fff;color:#33304a;font:16px/1.5 "Nunito",system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.3);margin:auto}' +
    '.pk-pl::backdrop{background:rgba(30,30,50,.5)}.pk-pl h3{font:800 22px/1.25 "Baloo 2","Nunito",sans-serif;margin:0 0 4px;color:#0f6e59}.pk-pl p{margin:0 0 10px}' +
    '.pk-pl label{display:block;font-weight:800;font-size:15px;margin-bottom:4px}.pk-pl input{width:100%;box-sizing:border-box;font:inherit;padding:10px 12px;border:2px solid #a8e6d2;border-radius:12px;background:#fff;color:inherit}' +
    '.pk-pl .e{color:#c0392b;font-weight:700;min-height:24px;margin:6px 0}.pk-pl .r{display:flex;gap:10px;justify-content:flex-end}' +
    '.pk-pl button{font:800 15px/1 "Nunito",system-ui,sans-serif;border:2px solid #17977a;background:#17977a;color:#fff;border-radius:999px;padding:12px 18px;cursor:pointer}.pk-pl button.g{background:#fff;color:#0f6e59;border-color:#a8e6d2}.pk-pl button:disabled{opacity:.6;cursor:default}';
  (document.head || R).appendChild(css);
  R.classList.add('pk-lock');
  function phien() { try { var o = !sessionStorage.getItem('pka-assign') && JSON.parse(sessionStorage.getItem('pk-office')); return o && o.u && o.p ? o : null; } catch (e) { return null; } }
  function mien() { return !!phien(); }
  function phienGv() { try { var a = !sessionStorage.getItem('pka-assign') && JSON.parse(sessionStorage.getItem('pk-portal')); return a && a[0] && a[1] ? { u: a[0], p: a[1] } : null; } catch (e) { return null; } }
  function gv() { try { return !phien() && !!sessionStorage.getItem('pk-portal'); } catch (e) { return false; } }
  function nhac() {
    if (document.querySelector('.pk-pl')) return;
    var d = document.createElement('dialog'); d.className = 'pk-pl'; d.setAttribute('aria-labelledby', 'pk-pl-h');
    d.innerHTML = '<h3 id="pk-pl-h">Tài khoản giáo viên chỉ xem</h3><p>Cần in hoặc tải tài liệu thì nhắn văn phòng Peekaboo hỗ trợ nhé.</p><div class="r"><button type="button">Đóng</button></div>';
    d.querySelector('button').onclick = function () { d.close(); }; d.addEventListener('close', function () { d.remove(); });
    document.body.appendChild(d); d.showModal();
  }
  /* giáo viên: ẩn nút in, tải. Nút 🖨 trên trang bài tập ở chế độ 🔑 do assign.js đổi thành "Xem bản in" nên để nguyên */
  function anNut() {
    var kia = false; try { kia = !!sessionStorage.getItem('pk-teacher') && !!document.querySelector('script[src*="assign/assign.js"],script[src*="lookup/lookup.js"]'); } catch (e) {}
    var CHU = /^\s*(⬇|In( |$)|Print( |$)|Download( |$)|Tải (PDF|Word|về|file|ảnh(?! lên)))/;
    [].forEach.call(document.querySelectorAll('button,a'), function (b) { var t = b.textContent || ''; if (b.hasAttribute('download') || CHU.test(t) || !kia && /^\s*🖨/.test(t)) b.classList.add('pk-an'); });
  }
  if (gv()) {
    var hen = null, ngo = function () { anNut(); new MutationObserver(function () { if (!hen) hen = setTimeout(function () { hen = null; anNut(); }, 80); }).observe(document.documentElement, { childList: true, subtree: true }); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ngo); else ngo();
  }
  /* ghi nhật ký: viec = 'in' | 'tai' | 'hs' (mở Hồ sơ trung tâm); 'xem' (mở trang, mở mục; cả giáo viên); ten = tên tài liệu. Không chờ trả lời, lỗi mạng thì bỏ qua để không chặn việc in.
     Cùng việc, cùng tên trong 3 giây chỉ ghi một lần. */
  var vua = {};
  function ghi(viec, ten) {
    var o = phien() || viec === 'xem' && phienGv(); if (!o || window.PK_XEM) return; var h = !ten && document.querySelector('dialog[open] :is(h2,h3)'); ten = String(ten || [h && h.textContent.trim(), document.title].filter(Boolean).join(' · ')).slice(0, 120);
    var k = viec + '|' + ten, t = Date.now(); if (vua[k] && t - vua[k] < 3000) return; vua[k] = t;
    try { fetch(EP, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'in_ghi', gv: o.u, pw: o.p, viec: viec, ten: ten, trang: decodeURIComponent(location.pathname).replace(/^\/peekabooworksheets/, '').slice(0, 120) }) }).catch(function () {}); } catch (e) {}
  }
  function tenTep(a) { var t = a.getAttribute('download'); if (t) return t; try { return decodeURIComponent(new URL(a.href, location.href).pathname.split('/').pop()); } catch (e) { return ''; } }
  /* mỗi trang nhân viên, giáo viên mở ghi một dòng (máy chủ gộp cùng trang trong 30 phút); ba trang quản lý đã có dòng Đăng nhập nên chỉ ghi mục bấm trên thanh menu */
  var QL = /\/(tong|office|giaovien|peekaboodashboard|peekaboooffice|peekabooteacher)\/(index\.html)?$/.test(location.pathname);
  if (!QL) { var xemTrang = function () { setTimeout(function () { ghi('xem'); }, 1500); }; if (document.readyState === 'complete') xemTrang(); else window.addEventListener('load', xemTrang); }
  else document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('header nav button, header nav a, .pd-back button, [role=tablist] button, nav button'); if (!b || b.hasAttribute('aria-expanded')) return; var t = b.cloneNode(true); [].forEach.call(t.querySelectorAll('.pk-bub'), function (x) { x.remove(); }); t = t.textContent.replace(/\s+/g, ' ').trim(); if (t) ghi('xem', 'Mục ' + t); }, true);
  /* mở khoá không hỏi (đăng nhập ngay trên trang thì tới lúc in mới biết) */
  function tuMo() { if (!open && mien()) { open = true; R.classList.remove('pk-lock'); chim(function () {}); } return open; }

  /* trả về '' nếu đúng, ngược lại là câu báo lỗi */
  function check(pw) {
    return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'in_mk', pw: pw }) })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (r && r.ok) return '';
        var m = (r && r.error) || '';
        if (!/^Sai/.test(m)) return 'Chưa kiểm tra được mật khẩu, cô thử lại nhé.';
        return 'Sai mật khẩu.';
      }, function () { return 'Mạng đang chậm, cô thử lại nhé.'; });
  }

  /* hỏi mật khẩu; Promise trả về true khi đã mở khoá, false khi đóng hộp thoại */
  function ask() {
    if (gv()) { nhac(); return Promise.resolve(false); }
    if (tuMo()) return Promise.resolve(true);
    if (asking) return asking;
    return asking = new Promise(function (done) {
      var d = document.createElement('dialog'); d.className = 'pk-pl'; d.setAttribute('aria-labelledby', 'pk-pl-h');
      d.innerHTML = '<form><h3 id="pk-pl-h">🔒 Nhập mật khẩu để in hoặc tải</h3><p>Nhập mật khẩu văn phòng. Nếu cần tài liệu, nhắn văn phòng Peekaboo hỗ trợ nhé.</p>' +
        '<label for="pk-pl-i">Mật khẩu</label><input id="pk-pl-i" type="password" autocomplete="off"><div class="e" role="alert"></div>' +
        '<div class="r"><button type="button" class="g">Đóng</button><button type="submit">Mở khóa</button></div></form>';
      var f = d.querySelector('form'), i = d.querySelector('input'), e = d.querySelector('.e'), ok = d.querySelector('[type=submit]'), busy = false;
      d.addEventListener('close', function () { d.remove(); asking = null; done(open); });
      d.querySelector('.g').onclick = function () { d.close(); };
      /* phím tắt của trang (bài tập, flashcard) không bắt chữ đang gõ */
      ['keydown', 'keyup', 'keypress'].forEach(function (t) { d.addEventListener(t, function (ev) { ev.stopPropagation(); }); });
      f.onsubmit = function (ev) {
        ev.preventDefault(); var pw = i.value.trim(); if (busy || !pw) return;
        busy = ok.disabled = true; ok.textContent = 'Đang kiểm tra…'; e.textContent = '';
        check(pw).then(function (err) {
          busy = ok.disabled = false; ok.textContent = 'Mở khóa';
          if (!d.open) return;
          if (err) { e.textContent = err; i.select(); return; }
          open = true; R.classList.remove('pk-lock'); chim(function () {}); d.close();
        });
      };
      document.body.appendChild(d); d.showModal(); i.focus();
    });
  }

  /* logo chìm: ảnh nằm ngoài <body> để kiểu in riêng của từng trang không giấu mất; position:fixed nên lặp lại ở mọi trang giấy */
  function chim(xong) {
    var i = document.querySelector('html>img.pk-wm');
    if (!i && document.querySelector('img.wm')) return xong();
    if (!i) { i = document.createElement('img'); i.className = 'pk-wm'; i.alt = ''; i.src = GOC + 'superkids/assets/logo.png'; R.appendChild(i); }
    if (i.complete) return xong();
    var da = 0, di = function () { if (!da) { da = 1; xong(); } }; i.onload = i.onerror = di; setTimeout(di, 3000);   /* mạng chậm vẫn in được */
  }
  function gate() {
    if (inner.pkFree) return inner();
    if (tuMo()) { ghi('in'); return chim(inner); }
    ask().then(function (ok) { if (ok) { ghi('in'); chim(inner); } else window.dispatchEvent(new Event('afterprint')); });
  }
  /* trang nào thay window.print (chọn màu, chỉ xem) thì vẫn đi qua mật khẩu trước; hàm có pkFree = true chỉ để xem, không hỏi */
  Object.defineProperty(window, 'print', { configurable: true, get: function () { return gate; }, set: function (fn) { inner = fn; } });

  document.addEventListener('keydown', function (e) {
    if (open || e.defaultPrevented || !(e.ctrlKey || e.metaKey) || e.altKey || !/^p$/i.test(e.key)) return;
    e.preventDefault(); gate();
  });
  /* nút tải tự tạo link rồi bấm bằng mã (lưu ảnh lịch, phiếu, bảng lương…) không đi qua sự kiện click của trang */
  var bam = HTMLAnchorElement.prototype.click;
  HTMLAnchorElement.prototype.click = function () { if (this.hasAttribute('download') && gv()) return nhac(); if (this.hasAttribute('download') && (open || !FILE.test(tenTep(this)))) ghi('tai', tenTep(this)); return bam.apply(this, arguments); };
  document.addEventListener('click', function (e) {
    var x = gv() && e.target.closest && e.target.closest('a[href]');
    if (x && (x.hasAttribute('download') || FILE.test(x.pathname || '')) && !/\/print-view\//.test(x.pathname)) { e.preventDefault(); e.stopImmediatePropagation(); return nhac(); }
    var t = mien() && e.target.closest && e.target.closest('a[href]');
    if (t && (t.hasAttribute('download') || FILE.test(t.pathname || ''))) ghi('tai', tenTep(t));
    var a = !tuMo() && e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var u; try { u = new URL(a.href, location.href); } catch (x) { return; }
    if (!FILE.test(a.getAttribute('download') || '') && !FILE.test(u.pathname)) return;
    e.preventDefault(); e.stopImmediatePropagation();
    var c = document.createElement('a'); c.href = a.href; c.target = a.target; c.rel = a.rel; c.style.display = 'none';
    if (a.hasAttribute('download')) c.download = a.getAttribute('download');
    ask().then(function (ok) { if (ok) { document.body.appendChild(c); c.click(); c.remove(); } });
  }, true);

  tuMo();

  /* print: in thẳng, vẫn qua mật khẩu nhưng không hỏi lại màu / trắng đen (bảng chọn in của Cambridge đã có) */
  window.PKPrintLock = { ask: ask, ghi: ghi, gv: gv, nhac: nhac, native: inner, print: function () { return ask().then(function (ok) { if (ok) ghi('in'); if (ok) chim(function () { (orig.goc || orig).call(window); }); return ok; }); } };
})();
