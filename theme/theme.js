/* Peekaboo theme – được lookup/lookup.js nạp trên các trang bài tập của lesson plan.
   Gắn class cho theme.css và thêm nền vàng, đồi, mái hiên, mascot.
   Trang tự nạp theme.css (lesson plan, cổng giáo viên) đặt class trên <html> và không bị đổi.
   Tắt theme cho 1 trang: <html data-no-theme>. */
(function () {
  if (window.__pkTheme) return; window.__pkTheme = 1;
  var root = document.documentElement, body = document.body;
  var BASE = document.currentScript.src.replace(/[^\/]*$/, '');
  if (!body || root.hasAttribute('data-no-theme')) return;
  function el(cls, before) { var d = document.createElement('div'); d.className = cls; d.setAttribute('aria-hidden', 'true'); body.insertBefore(d, before || null); return d; }

  if (!root.classList.contains('pkt')) {   /* trang bài tập Kids / SuperKids */
    if (!document.querySelector('link[rel=stylesheet][href*="/sk.css"]')) return;
    root.classList.add('pkt', 'pkt-sk');
    el('pkt-awn', body.firstChild);
  }
  el('pkt-sky', body.firstChild);
  el('pkt-hills');

  /* 1 mascot đi dạo trên đồi (chuyển động trong theme.css) */
  var boo = el('pkt-boo'), img = document.createElement('img');
  img.alt = ''; img.src = BASE + 'img/' + (root.getAttribute('data-boo') || 'cheer') + '.webp'; boo.appendChild(img);
  /* chấm điểm xong đã có mascot khen / cổ vũ của sk.js: ẩn mascot này để không lặp */
  document.addEventListener('pk:score', function () { boo.style.display = 'none'; });
})();
