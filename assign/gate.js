/* Trang chỉ dành cho tài khoản Peekaboo: Lesson plan (lesson-plan/) và danh sách bài tập mọi cấp độ (kids/).
   Nạp ở đầu <head>. Tab chưa đăng nhập Giáo viên / Văn phòng / Dashboard thì ẩn nội dung và hiện chỗ chọn nơi đăng nhập.
   Link bài gửi học sinh (kids/<cấp>/day…/) không nạp file này. Riêng nội dung lesson plan được mã hoá thật (assign/lpk.js, tools/lp_lock.py); kids/ chỉ khoá trên giao diện. */
(function () {
  /* link …#day=13 (từ Lớp Phụ Đạo): kéo tới đúng Day đó trong lesson plan */
  var dm = location.hash.match(/^#day=(\d+)$/);
  if (dm) window.addEventListener('load', function () {
    var o = [].filter.call(document.querySelectorAll('td.day'), function (t) { var m = t.textContent.match(/(\d+)(?:\s*[-–]\s*(\d+))?/); return m && +m[1] <= +dm[1] && +dm[1] <= +(m[2] || m[1]); })[0];
    if (o) { o.style.boxShadow = 'inset 0 0 0 4px #C23B4E'; o.scrollIntoView({ block: 'center' }); }
  });
  /* kính lúp 🔍 (search/search.js) cho trang lesson plan mở thẳng; mở trong khung thì dùng kính lúp của trang ngoài */
  if (window === window.top && !document.querySelector('script[src*="search/search.js"]')) { var ks = document.createElement('script'); ks.src = new URL('../search/search.js?v=1', document.currentScript.src).href; ks.defer = true; (document.head || document.documentElement).appendChild(ks); }
  function signed() { try { return ['pk-portal', 'pk-office', 'pk-teacher'].some(function (k) { return sessionStorage.getItem(k); }); } catch (e) { return false; } }
  /* trang lesson plan đã khoá (assign/lpk.js) tự gọi PKGate() khi chưa đăng nhập */
  var lock = document.documentElement.hasAttribute('data-lpk');
  if (signed() && !lock) return;
  var R = document.documentElement, st = document.createElement('style');
  st.textContent = 'html.pk-gate{overflow:hidden}html.pk-gate body{visibility:hidden}.pk-gt{visibility:visible;position:fixed;inset:0;z-index:2147483600;overflow:auto;display:flex;background:#FFD204;font:700 17px/1.5 "Nunito",system-ui,sans-serif;color:#22264A}' +
    '.pk-gt div{margin:auto;width:min(440px,calc(100vw - 32px));box-sizing:border-box;background:#fff;border-radius:28px;padding:28px 24px;text-align:center;box-shadow:0 8px 0 #E0A800}.pk-gt h1{font:800 28px/1.2 "Baloo 2","Nunito",sans-serif;color:#33479C;margin:0 0 6px}.pk-gt p{margin:0 0 16px}' +
    '.pk-gt a{display:block;margin:10px 0 0;padding:13px 18px;border-radius:99px;background:#33479C;color:#fff;font-weight:800;text-decoration:none}.pk-gt a:focus-visible{outline:3px solid #F7931E;outline-offset:2px}';
  function show() {
    if (document.querySelector('.pk-gt')) return;
    R.classList.add('pk-gate');
    var g = document.createElement('div'), b = document.createElement('div'), h = document.createElement('h1'), p = document.createElement('p');
    g.className = 'pk-gt'; g.setAttribute('role', 'dialog'); g.setAttribute('aria-label', 'Đăng nhập');
    h.textContent = 'Đăng nhập để xem'; p.textContent = 'Trang này dành cho giáo viên và văn phòng Peekaboo.'; b.append(h, p);
    [['Teacher', '/peekabooteacher/'], ['Office', '/peekaboooffice/'], ['Dashboard', '/peekaboodashboard/']].forEach(function (x) {
      var a = document.createElement('a'); a.href = x[1]; a.target = '_top'; a.textContent = x[0]; b.append(a);
    });
    g.append(b); document.body.append(g);
  }
  (document.head || R).appendChild(st);
  if (lock) { window.PKGate = show; return; }
  R.classList.add('pk-gate');
  if (document.body) show(); else document.addEventListener('DOMContentLoaded', show);
})();
