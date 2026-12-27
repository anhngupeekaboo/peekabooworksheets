/* Cài web Peekaboo lên màn hình điện thoại như app (mẫu "Boo ú òa").
   Nạp ở: trang chủ Cambridge (index.html), Góc tự học, peekabooielts.com (chép cả thư mục pwa/), Teacher, Office, Dashboard (nạp ở đầu <head>); trang Lesson Plan nạp qua assign/shell.js vì file đã mã hoá.
   - Gắn manifest, icon theo địa chỉ trang. Icon, manifest vẽ bằng tools/pwa/icons.js.
   - Điện thoại, máy tính bảng: nút "Cài app" trên menu. Trang nhân viên chỉ hiện nút khi đã đăng nhập và không tự mở thẻ.
   - Thẻ mời cài tự mở một lần ở 3 trang phụ huynh; bấm "Để sau" thì không tự mở nữa, nút trên menu vẫn còn.
   - Mở từ icon: hiện màn hình Boo ú òa rồi vào web. Không có service worker nên web luôn là bản mới nhất. */
(function () {
  if (window.PKApp || window !== window.top) return;
  var ROOT = new URL('../', document.currentScript.src).href, P = location.pathname, H = location.hostname;
  var A = /peekabooielts\.com$/.test(H) ? ['ielts', 'IELTS', 0] : /^\/peekaboocambridge\//.test(P) ? ['cambridge', 'Peekaboo', 0] : /\/goc-tu-hoc\//.test(P) ? ['tu-hoc', 'Tự học', 0] :
    /^\/peekabooteacher\//.test(P) ? ['teacher', 'Teacher', 1] : /^\/peekaboooffice\//.test(P) ? ['office', 'Office', 1] : /^\/peekaboodashboard\//.test(P) ? ['dashboard', 'Dashboard', 1] : /^\/peekaboolessonplan\//.test(P) ? ['lesson-plan', 'Lesson Plan', 1] : null;
  if (!A) return;
  var id = A[0], ten = A[1], staff = !!A[2], UA = navigator.userAgent;
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function el(t, a, h) { var e = document.createElement(t); for (var k in a) e.setAttribute(k, a[k]); if (h) e.innerHTML = h; return e; }
  function head(t, a) { document.head.append(el(t, a)); }
  function img(f, c, w, h) { return '<img class="' + c + '" src="' + ROOT + f + '" alt="" width="' + w + '" height="' + h + '">'; }

  head('link', { rel: 'manifest', href: ROOT + 'pwa/' + id + '.webmanifest' });
  head('link', { rel: 'apple-touch-icon', href: ROOT + 'pwa/icon/' + id + '-180.png' });
  head('meta', { name: 'apple-mobile-web-app-title', content: ten });
  if (!document.querySelector('meta[name=theme-color]')) head('meta', { name: 'theme-color', content: '#1F2D6E' });

  var ios = /iPhone|iPad|iPod/.test(UA) || /Macintosh/.test(UA) && navigator.maxTouchPoints > 1, android = /Android/.test(UA);
  var trong = /Zalo|FBAN|FBAV|FB_IAB|Messenger|Instagram|TikTok|musical_ly/i.test(UA);   /* trình duyệt bên trong app khác: không cài được */
  var app = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  var F = '"Baloo 2","Nunito",sans-serif', N = '"Nunito",system-ui,sans-serif';
  function css() {
    if (document.getElementById('pwa-css')) return;
    head('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@800&family=Nunito:wght@700;800&display=swap' });
    document.head.append(el('style', { id: 'pwa-css' },
      '.pwa-n{display:inline-flex!important;align-items:center;gap:6px;flex:none;width:auto;margin:0;border:0;border-radius:99px;padding:0 14px;min-height:40px;background:#1F2D6E;color:#FFD204;font:800 15px/1 ' + N + ';white-space:nowrap;cursor:pointer}.pwa-n[hidden]{display:none!important}' +
      '.pwa-t{position:fixed;inset:0;z-index:2147483600;background:#1F2D6E88;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;overflow:auto;padding:12px 12px calc(14px + env(safe-area-inset-bottom))}.pwa-t:focus{outline:0}.pwa-t *{box-sizing:border-box}' +
      '.pwa-c{position:relative;width:min(440px,100%);margin-top:96px;background:#1F2D6E;color:#fff;border-radius:28px;padding:20px 18px;font:700 16px/1.35 ' + N + ';text-align:left}' +
      '.pwa-b{position:absolute;right:14px;top:-94px;width:112px;height:auto}.pwa-h{display:flex;gap:14px;align-items:center}.pwa-h img{width:74px;height:74px;flex:none}.pwa-h h2{font:800 23px/1.15 ' + F + ';margin:0;color:#fff}.pwa-h p{margin:2px 0 0}' +
      '.pwa-c .pwa-g{display:block;width:100%;margin:16px 0 0;padding:13px;min-height:48px;border:0;border-radius:16px;background:#FFD204;color:#22264A;font:800 18px/1.2 ' + N + ';text-align:center;text-decoration:none;cursor:pointer}' +
      '.pwa-c ol{list-style:none;counter-reset:b;margin:14px 0 0;padding:0}.pwa-c li{counter-increment:b;position:relative;padding:3px 0 0 40px;min-height:30px;margin:10px 0 0}.pwa-c li::before{content:counter(b);position:absolute;left:0;top:0;width:29px;height:29px;border-radius:50%;background:#FFD204;color:#22264A;font:800 16px/29px ' + N + ';text-align:center}.pwa-c small{display:block;font-size:14px;color:#D5DCFF}.pwa-c li svg{vertical-align:-4px}' +
      '.pwa-c .pwa-x{display:block;margin:12px auto 0;padding:8px 20px;min-height:44px;border:0;background:none;color:#fff;font:700 16px/1.2 ' + N + ';text-decoration:underline;cursor:pointer}.pwa-t button:focus-visible,.pwa-t a:focus-visible,.pwa-n:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
      '.pwa-s{position:fixed;inset:0;z-index:2147483640;overflow:hidden;background:linear-gradient(#16205A,#4A64CF);text-align:center;color:#fff;font:700 17px/1.4 ' + N + ';transition:opacity .35s}.pwa-s.di{opacity:0;pointer-events:none}.pwa-s i{position:absolute;border-radius:50%;background:#FFE680}' +
      '.pwa-s b{position:absolute;left:0;right:0;top:19%;font:800 54px/1 ' + F + '}.pwa-s p{position:absolute;left:0;right:0;top:calc(19% + 58px);margin:0}.pwa-s .bo{position:absolute;left:50%;bottom:27%;width:240px;height:auto;margin-left:-120px;visibility:hidden}.pwa-s.co .bo{visibility:visible;animation:pwa-u .7s cubic-bezier(.3,1.5,.5,1) both}' +
      '.pwa-s u{position:absolute;background:#fff;border-radius:50%;width:150px;height:150px;top:67%}.pwa-s div{position:absolute;left:0;right:0;bottom:0;top:72%;background:#fff}.pwa-s .lg{position:absolute;left:50%;top:81%;width:220px;height:auto;margin-left:-110px}' +
      '@keyframes pwa-u{from{transform:translateY(75%)}to{transform:none}}@media(prefers-reduced-motion:reduce){.pwa-s.co .bo{animation:none}}@media(max-height:560px){.pwa-s .bo{width:150px;margin-left:-75px}.pwa-s b{top:6%;font-size:40px}.pwa-s p{top:calc(6% + 44px)}}@media print{.pwa-n,.pwa-t,.pwa-s{display:none!important}}'));
  }

  /* mở từ icon: màn hình Boo ú òa, mỗi lần mở app một lần */
  function chao() {
    try { if (sessionStorage.getItem('pk-app-chao')) return; sessionStorage.setItem('pk-app-chao', '1'); } catch (e) { return; }
    css();
    var s = el('div', { 'class': 'pwa-s', 'aria-hidden': 'true' }, [[11, 12, 6], [25, 20, 4], [42, 10, 5], [6, 22, 4], [92, 45, 5], [9, 35, 5]].map(function (x) { return '<i style="left:' + x[0] + '%;top:' + x[1] + '%;width:' + x[2] + 'px;height:' + x[2] + 'px"></i>'; }).join('') +
      '<i style="right:12%;top:7%;width:64px;height:64px"></i><b>Ú… òa!</b><p>Boo chào ' + (staff ? 'thầy cô' : id === 'ielts' ? 'bạn' : 'bé') + ' nè</p>' + img('theme/boo/wow.png', 'bo', 400, 340) + '<u style="left:-50px"></u><u style="left:20%;top:70%"></u><u style="left:52%;top:66%"></u><u style="right:-40px;top:69%"></u><div></div>' + img('assets/home/logo.png', 'lg', 440, 99));
    document.documentElement.append(s);
    /* mạng chậm: đợi hình tải xong (tối đa 2 giây) rồi mới cho Boo ló lên */
    var xong = 0; function len() { if (xong++) return; s.classList.add('co'); setTimeout(function () { s.classList.add('di'); setTimeout(function () { s.remove(); }, 400); }, 1700); }
    Promise.all([].map.call(s.querySelectorAll('img'), function (i) { return i.decode ? i.decode() : 0; })).then(len, len); setTimeout(len, 2000);
  }
  if (app) { chao(); window.PKApp = { app: true }; return; }
  if (!ios && !android) return;   /* máy tính: không mời cài */

  var hoi = null, nut = null, the = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); hoi = e; put('pk-app-xong:' + id, ''); if (the) ve(); });
  window.addEventListener('appinstalled', function () { put('pk-app-xong:' + id, '1'); hoi = null; dong(); if (nut) nut.hidden = true; });
  var CS = '<svg width="20" height="22" viewBox="0 0 20 22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14V2M6 5.5L10 2l4 3.5M6 9H3v11h14V9h-3"/></svg>';
  function buoc() {
    if (trong) return ['Bấm dấu <b>⋯</b> hoặc <b>⋮</b> ở góc màn hình', 'Chọn <b>mở bằng ' + (ios ? 'Chrome hoặc Safari' : 'Chrome') + '</b>', 'Bấm nút <b>Cài app</b> trên menu của web'];
    if (ios) return ['Bấm nút <b>Chia sẻ</b> ' + CS + '<small>' + (/CriOS/.test(UA) ? 'Ở góc trên, cạnh địa chỉ web' : 'Ở cuối màn hình, hoặc trong dấu ⋯') + '</small>', 'Chọn <b>Thêm vào MH chính</b><small>Add to Home Screen. Chưa thấy thì kéo xuống hoặc bấm Xem thêm</small>', 'Bấm <b>Thêm</b> là xong'];
    return ['Mở trang này bằng <b>Chrome</b>, bấm dấu <b>⋮</b> ở góc trên', 'Chọn <b>Thêm vào màn hình chính</b>', 'Bấm <b>Cài đặt</b> là xong'];
  }
  function ve() {
    var c = the.firstChild, nutCai = hoi || trong && android;
    c.innerHTML = img('theme/boo/wink.png', 'pwa-b', 400, 340) + '<div class="pwa-h">' + img('pwa/icon/' + id + '-192.png', '', 192, 192) + '<div><h2 id="pwa-h">Cài app ' + ten + '</h2><p>' + (staff ? 'Mở là làm việc ngay' : 'Mở là học ngay') + ', không cần gõ link</p></div></div>' +
      (nutCai ? hoi ? '<button type="button" class="pwa-g">Cài lên điện thoại</button>' : '<a class="pwa-g">Mở bằng Chrome để cài</a>' : '') +
      (hoi ? '' : '<ol>' + buoc().map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>') + '<button type="button" class="pwa-x">Để sau</button>';
    var g = c.querySelector('.pwa-g');
    if (g && hoi) g.onclick = function () { var h = hoi; hoi = null; h.prompt(); h.userChoice.then(function () { sau(); }); };
    else if (g) g.href = 'intent://' + location.host + P + '#Intent;scheme=https;package=com.android.chrome;end';
    c.querySelector('.pwa-x').onclick = sau;
  }
  function dong() { if (the) { the.remove(); the = null; if (nut && !nut.hidden) nut.focus({ preventScroll: true }); } }
  function sau() { put('pk-app-sau:' + id, '1'); dong(); }
  function mo() {
    if (the) return; css();
    the = el('div', { 'class': 'pwa-t', role: 'dialog', tabindex: '-1', 'aria-modal': 'true', 'aria-labelledby': 'pwa-h' }, '<div class="pwa-c"></div>');
    the.addEventListener('click', function (e) { if (e.target === the) sau(); }); the.addEventListener('keydown', function (e) { if (e.key === 'Escape') sau(); });
    document.body.append(the); ve(); the.focus({ preventScroll: true });
  }
  function dangNhap() { try { return !!(sessionStorage.getItem('pk-office') || sessionStorage.getItem('pk-portal')); } catch (e) { return false; } }
  function dat() {   /* chỗ đặt nút: trong menu đầu trang */
    if (nut && nut.isConnected) return true;
    var nav = document.querySelector('header nav') || document.querySelector('nav #tabs') || document.querySelector('header .wr') || document.querySelector('nav'); if (!nav) return false;
    css();
    nut = el('button', { type: 'button', 'class': 'pwa-n' }, '<svg width="13" height="18" viewBox="0 0 14 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="1" y="1" width="12" height="18" rx="3"/><path d="M7 5v7M4 9.5l3 3 3-3"/></svg>Cài app');
    nut.onclick = mo;
    if (nav.id === 'tabs' && nav.firstElementChild) nav.firstElementChild.after(nut); else { var k = nav.querySelector(':scope > .pk-sb'); if (k) k.before(nut); else nav.append(nut); }
    return true;
  }
  var tu = !staff && !get('pk-app-sau:' + id) && !get('pk-app-xong:' + id) && !/[?&](giao|b)=/.test(location.search) && !dangNhap(), luc = 0;
  function xem() {
    var hien = !get('pk-app-xong:' + id) && (!staff || dangNhap());
    if (hien) dat(); if (nut) nut.hidden = !hien;
    /* thẻ tự mở: đợi pop-up "Ai đang truy cập" và các hộp khác đóng hẳn */
    if (!tu || !hien) return;
    if (document.querySelector('.vw,dialog[open],[aria-modal=true]')) { luc = 0; return; }
    if (++luc >= 4) { tu = false; mo(); }
  }
  function chay() { xem(); setInterval(xem, 700); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', chay); else chay();
  window.PKApp = { mo: mo };
})();
