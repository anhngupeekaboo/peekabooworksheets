/* Trang trí Tết sau nội dung: cành đào, cành mai và hoa rơi. Trang chủ đề: chạm hình để nghe từ. */
(function () {
  var D = new URL('.', document.currentScript.src).href, n = document.createElement('div'), hub = document.body.classList.contains('tet');
  function img(f, c, s) { var i = new Image(); i.src = D + f; i.alt = ''; i.className = c; if (s) i.style.cssText = s; n.append(i); }
  n.className = 'tet-nen'; n.setAttribute('aria-hidden', 'true');
  if (!hub) { img('canh-dao.svg', 'c1'); img('canh-mai.svg', 'c2'); }
  for (var k = 0; k < 12; k++) img(k % 2 ? 'mai.svg' : 'dao.svg', 'roi', 'left:' + (k * 61 + 5) % 98 + '%;animation-duration:' + (12 + k * 5 % 9) + 's;animation-delay:-' + k * 13 % 17 + 's');
  document.body.append(n);
  var au = new Audio(), cu = null, tat = function () { if (cu) cu.classList.remove('on'); cu = null; };
  au.onended = au.onerror = tat;
  document.querySelectorAll('.tet-tu button').forEach(function (b) {
    b.onclick = function () { tat(); cu = b; b.classList.add('on'); au.src = 'audio/w-' + b.dataset.w + '.mp3'; au.play().catch(tat); };
  });
})();
