/* Peekaboo – mật khẩu cho mọi thao tác in và tải PDF / Word / PowerPoint.
   assign/assign.js tự nạp file này; trang không dùng lookup.js thì thêm
   <script src="(gốc web)/assign/print-lock.js"></script> vào <head>.

   - window.print(), Ctrl/⌘+P và link tải .pdf/.docx/.pptx hỏi mật khẩu văn phòng trước. Nhập đúng thì dùng
     được tới khi đóng hoặc tải lại trang đó.
   - Đang đăng nhập văn phòng / Tổng (cờ pk-office): so với mật khẩu của phiên đăng nhập. Chưa đăng nhập:
     hỏi máy chủ như trang office/. Mỗi máy chỉ được sai 3 lần trong 15 phút, để không làm khoá
     tài khoản văn phòng trên máy chủ (giới hạn 5 lần).
   - Mọi trang in có logo chìm giữa trang giấy (trang đã có sẵn img.wm thì giữ logo của trang đó).
   - In từ menu trình duyệt khi chưa mở khoá thì ra trang trắng.
   - Riêng cambridge/ starters, movers, flyers, ket, pet: tab đang đăng nhập Văn phòng / Tổng (kể cả mở từ Dashboard, Văn phòng) thì không hỏi mật khẩu.
   Đây là khoá trên giao diện: file vẫn nằm trên web công khai. */
(function () {
  if (window.PKPrintLock) return;
  var EP = window.PKA_ENDPOINT || 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec';
  var R = document.documentElement, FAIL = 'pk-print-fail', MAX = 3, WAIT = 15 * 60000;
  var open = false, asking = null, orig = window.print, inner = function () { return orig.call(window); };
  inner.pkFree = orig.pkFree;   /* assign.js có thể đã thay window.print trước khi file này nạp xong */
  var GOC = (document.currentScript && document.currentScript.src || new URL('/peekabooworksheets/assign/print-lock.js', location.href).href).replace(/assign\/print-lock\.js.*$/, '');
  var FILE = /\.(pdf|docx?|pptx?)$/i;

  var css = document.createElement('style');
  css.setAttribute('data-pka', '');
  css.textContent = '@media print{html.pk-lock body{display:none!important}}' +
    'img.pk-wm{display:none!important}@media print{html:not(.pk-lock)>img.pk-wm{display:block!important;visibility:visible!important;position:fixed!important;z-index:2147483647;left:50%;top:50%;width:62%;max-width:none;height:auto;margin:0;border:0;opacity:.08;transform:translate(-50%,-50%) rotate(-20deg);pointer-events:none;print-color-adjust:exact;-webkit-print-color-adjust:exact}}' +
    '.pk-pl{border:0;border-radius:20px;padding:20px;width:min(400px,calc(100vw - 28px));box-sizing:border-box;background:#fff;color:#33304a;font:16px/1.5 "Nunito",system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.3);margin:auto}' +
    '.pk-pl::backdrop{background:rgba(30,30,50,.5)}.pk-pl h3{font:800 22px/1.25 "Baloo 2","Nunito",sans-serif;margin:0 0 4px;color:#0f6e59}.pk-pl p{margin:0 0 10px}' +
    '.pk-pl label{display:block;font-weight:800;font-size:15px;margin-bottom:4px}.pk-pl input{width:100%;box-sizing:border-box;font:inherit;padding:10px 12px;border:2px solid #a8e6d2;border-radius:12px;background:#fff;color:inherit}' +
    '.pk-pl .e{color:#c0392b;font-weight:700;min-height:24px;margin:6px 0}.pk-pl .r{display:flex;gap:10px;justify-content:flex-end}' +
    '.pk-pl button{font:800 15px/1 "Nunito",system-ui,sans-serif;border:2px solid #17977a;background:#17977a;color:#fff;border-radius:999px;padding:12px 18px;cursor:pointer}.pk-pl button.g{background:#fff;color:#0f6e59;border-color:#a8e6d2}.pk-pl button:disabled{opacity:.6;cursor:default}';
  (document.head || R).appendChild(css);
  R.classList.add('pk-lock');
  function mien() {
    try { return /\/cambridge\/(starters|movers|flyers|ket|pet)\//.test(location.pathname) && !sessionStorage.getItem('pka-assign') && !!(JSON.parse(sessionStorage.getItem('pk-office')) || {}).p; } catch (e) { return false; }
  }
  /* mở khoá không hỏi (đăng nhập ngay trên trang thì tới lúc in mới biết) */
  function tuMo() { if (!open && mien()) { open = true; R.classList.remove('pk-lock'); chim(function () {}); } return open; }

  function fails() {
    try { var f = JSON.parse(localStorage.getItem(FAIL)); return f && Date.now() - f.t < WAIT ? f : { n: 0, t: 0 }; } catch (e) { return { n: 0, t: 0 }; }
  }
  function addFail() { try { localStorage.setItem(FAIL, JSON.stringify({ n: fails().n + 1, t: Date.now() })); } catch (e) {} }

  /* trả về '' nếu đúng, ngược lại là câu báo lỗi */
  function check(pw) {
    if (fails().n >= MAX) return Promise.resolve('Nhập sai quá ' + MAX + ' lần. Cô đợi 15 phút rồi thử lại nhé.');
    var off = null; try { off = JSON.parse(sessionStorage.getItem('pk-office')); } catch (e) {}
    if (off && off.p) {
      if (pw === String(off.p).trim()) return Promise.resolve('');
      addFail(); return Promise.resolve('Sai mật khẩu.');
    }
    return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'login', gv: 'Văn phòng', pw: pw }) })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (r && r.ok) return '';
        var m = (r && r.error) || '';
        if (/quá \d+ lần/.test(m)) return m;
        if (!/^Sai/.test(m)) return 'Chưa kiểm tra được mật khẩu, cô thử lại nhé.';
        addFail(); return 'Sai mật khẩu.';
      }, function () { return 'Mạng đang chậm, cô thử lại nhé.'; });
  }

  /* hỏi mật khẩu; Promise trả về true khi đã mở khoá, false khi đóng hộp thoại */
  function ask() {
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
    if (tuMo()) return chim(inner);
    ask().then(function (ok) { if (ok) chim(inner); else window.dispatchEvent(new Event('afterprint')); });
  }
  /* trang nào thay window.print (chọn màu, chỉ xem) thì vẫn đi qua mật khẩu trước; hàm có pkFree = true chỉ để xem, không hỏi */
  Object.defineProperty(window, 'print', { configurable: true, get: function () { return gate; }, set: function (fn) { inner = fn; } });

  document.addEventListener('keydown', function (e) {
    if (open || e.defaultPrevented || !(e.ctrlKey || e.metaKey) || e.altKey || !/^p$/i.test(e.key)) return;
    e.preventDefault(); gate();
  });
  document.addEventListener('click', function (e) {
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
  window.PKPrintLock = { ask: ask, native: inner, print: function () { return ask().then(function (ok) { if (ok) chim(function () { (orig.goc || orig).call(window); }); return ok; }); } };
})();
