/* PEEKABOO Worksheets – mẫu A cho trang đề test + nút "Ghim hình / Ghim bài đọc".
   Nạp từ lookup/lookup.js trên mọi trang; tự quyết định có làm gì hay không.
   - Trang đề test (movers-test…, flyers-test…, starters-test…, ket-x-test…, pet-x-test…): đổi màu sang mẫu A (theme/ws-test.css).
   - Trang có hình / bài đọc đi kèm câu hỏi: hiện nút nhỏ 📌. Mặc định giao diện bình thường;
     học sinh bấm nút thì hình / bài đọc được ghim trên đầu khi kéo xuống làm câu hỏi. */
(function () {
  if (window.__wsPin) return; window.__wsPin = 1;
  var me = document.currentScript && document.currentScript.src;
  var BASE = me ? me.replace(/[^\/]*$/, '') : '';
  var P = location.pathname, R = document.documentElement;
  var TEST = /\/(movers|flyers|starters|ket-[a-c]|pet-[a-c])-test[^\/]*\//.test(P);
  if (TEST && !R.hasAttribute('data-no-theme')) {
    R.classList.add('ws-skin');
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = BASE + 'ws-test.css?v=1';
    (document.head || R).appendChild(l);
  }

  /* hình / bài đọc có thể ghim: [data-pin] do trang tự đánh dấu, hoặc các khung quen thuộc của các bộ bài */
  var SEL = '[data-pin], .split > .pic, .passage, .r2 > .left, .psg';
  function ready(f) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', f); else f(); }
  ready(function () {
    var ts = [].slice.call(document.querySelectorAll(SEL)).filter(function (t) {
      if (t.closest('[hidden]') || t.closest('.hid')) return true;   // khung ẩn theo tab vẫn tính
      return t.getBoundingClientRect().height > 60;
    });
    if (!ts.length) return;
    ts.forEach(function (t) { t.classList.add('ws-pinT'); });
    var pic = ts.every(function (t) { return t.querySelector('img') && t.textContent.trim().length < 200; });
    var on0 = '📌 Ghim ' + (pic ? 'hình' : 'bài đọc'), on1 = '📌 Bỏ ghim';
    var css = document.createElement('style');
    css.textContent =
      '.ws-pinb{position:fixed;right:10px;bottom:96px;z-index:2147481000;display:inline-flex;align-items:center;gap:4px;border:2px solid #1F2D6E;background:#fff;color:#1F2D6E;border-radius:999px;padding:7px 12px;font:800 13px/1 Nunito,system-ui,sans-serif;box-shadow:0 3px 0 rgba(31,45,110,.25);cursor:pointer;opacity:.92}' +
      '.ws-pinb[aria-pressed="true"]{background:#1F2D6E;color:#fff}' +
      'html.ws-pin .ws-pinT{position:-webkit-sticky;position:sticky;top:var(--ws-pin-top,8px);z-index:7;max-height:var(--ws-pin-h,42vh);overflow:auto;background:#fff;border-radius:14px;box-shadow:0 8px 14px -8px rgba(31,45,110,.45);outline:3px solid #FFD204;outline-offset:-3px;-webkit-overflow-scrolling:touch}' +
      'html.ws-pin .ws-pinT img{max-height:calc(var(--ws-pin-h,42vh) - 20px);width:auto;max-width:100%;margin:0 auto;display:block}' +
      '@media(min-width:900px){html.ws-pin .ws-pinT{--ws-pin-h:calc(100vh - var(--ws-pin-top,8px) - 16px)}}' +
      '@media print{.ws-pinb{display:none!important}}';
    (document.head || R).appendChild(css);
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'ws-pinb'; b.setAttribute('aria-pressed', 'false');
    b.title = pic ? 'Ghim hình trên đầu khi kéo xuống làm câu hỏi' : 'Ghim bài đọc trên đầu khi kéo xuống làm câu hỏi';
    b.textContent = on0;
    function topOffset() {
      var m = 8;
      [].forEach.call(document.querySelectorAll('nav, .zbar, .sbar, .tabs, .pka-tbar'), function (e) {
        var s = getComputedStyle(e);
        if ((s.position === 'sticky' || s.position === 'fixed') && parseFloat(s.top) <= 1 && s.display !== 'none') {
          var h = e.getBoundingClientRect().height; if (h > 0 && h < 200) m = Math.max(m, (s.position === 'fixed' ? e.getBoundingClientRect().bottom : parseFloat(s.top) + h) + 6);
        }
      });
      R.style.setProperty('--ws-pin-top', Math.round(m) + 'px');
    }
    b.onclick = function () {
      var on = !R.classList.contains('ws-pin');
      if (on) topOffset();
      R.classList.toggle('ws-pin', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.textContent = on ? on1 : on0;
      if (on) { var t = ts.filter(function (x) { return x.offsetParent; })[0]; if (t && t.getBoundingClientRect().top > innerHeight) t.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
    };
    addEventListener('resize', function () { if (R.classList.contains('ws-pin')) topOffset(); });
    document.body.appendChild(b);
  });
})();
