/* Peekaboo theme – được lookup/lookup.js nạp trên các trang bài tập của lesson plan.
   Gắn class cho theme.css và thêm bầu trời, đồi cỏ, mái hiên, mascot.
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

  /* mascot trên đồi: hợp với kỹ năng của bài */
  var t = (document.title + ' ' + ((document.querySelector('h1') || {}).textContent || '')).toLowerCase();
  var pose = root.getAttribute('data-boo') || (/listen|nghe|dictation|phát âm/.test(t) ? 'music' : /writ|viết/.test(t) ? 'write' : /read|đọc|r&w/.test(t) ? 'read' : /flashcard|vocab|từ vựng/.test(t) ? 'english' : /grammar|công thức|ngữ pháp/.test(t) ? 'think' : 'cheer');
  var boo = el('pkt-boo'), img = document.createElement('img'), say = document.createElement('b');
  img.alt = ''; img.src = BASE + 'img/' + pose + '.webp'; boo.appendChild(img); boo.appendChild(say);

  /* chấm điểm xong: mascot đổi nét mặt theo kết quả */
  document.addEventListener('pk:score', function (e) {
    var d = e.detail || {}, r = d.total ? d.score / d.total : 0;
    if (!d.total) return;
    img.src = BASE + 'img/' + (r >= .8 ? 'trophy' : r >= .5 ? 'glasses' : 'fight') + '.webp';
    say.textContent = r >= .8 ? 'Giỏi lắm!' : r >= .5 ? 'Tốt lắm, thêm chút nữa nhé!' : 'Cố lên, thử lại nhé!';
    boo.classList.remove('hop'); void boo.offsetWidth; boo.classList.add('hop');
  });
})();
