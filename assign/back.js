/* Nút tròn ← ở góc dưới bên trái mọi trang: quay lại thao tác vừa rồi (trang, phần, mục vừa xem).
   Nạp từ assign.js, shell.js; trang không có 2 file đó thì nạp thẳng. Trang mở trong khung (Dashboard, thanh Home) đã có nút Back của khung nên không hiện.
   Chỉ lùi trong web Peekaboo, không thoát ra Zalo / Google. Mở thẳng link vào một bài (chưa có gì để lùi): về trang Day của bài đó; không có thì ẩn nút. */
(function () {
  if (window.PKBack || window !== window.top) return;
  var len0 = history.length, nav = window.navigation;
  function inside() { try { return !!document.referrer && new URL(document.referrer).origin === location.origin; } catch (e) { return false; } }
  function can() { return nav && 'canGoBack' in nav ? nav.canGoBack : history.length > 1 && (inside() || history.length > len0); }
  /* …/day3-4/bai-2/ → …/day3-4/ */
  function day() {
    var m = /^(.*\/)bai-\d+\/(index\.html)?$/.exec(location.pathname); if (!m) return '';
    var A = null; try { A = JSON.parse(sessionStorage.getItem('pka-assign')); } catch (e) {}
    return (A || /[?&](b|giao)=/.test(location.search)) && !(A && A.root && m[1].indexOf(A.root) === 0) ? '' : m[1];   /* bài được giao lẻ: không mở cả Day */
  }
  function tab() { try { return !!window.opener && !window.opener.closed && window.opener.location.origin === location.origin; } catch (e) { return false; } }
  function go() { if (can()) history.back(); else if (day()) location.href = day(); else if (tab()) window.close(); }
  var st = document.createElement('style');
  st.setAttribute('data-pka', '');
  st.textContent = '.pk-bk{position:fixed;left:12px;bottom:58px;z-index:2147481000;width:46px;height:46px;padding:0;border-radius:50%;border:2px solid #FFD204;background:#33479C;color:#fff;cursor:pointer;display:grid;place-items:center;box-shadow:0 3px 10px #0003;-webkit-tap-highlight-color:transparent}.pk-bk[hidden]{display:none}.pk-bk svg{width:24px;height:24px;display:block}' +
    '.pk-bk:hover{background:#22367f}.pk-bk:focus-visible{outline:3px solid #F5931E;outline-offset:2px}html.pks-on .pk-bk,html.pka-snap .pk-bk,html.pka-view .pk-bk{display:none}@media print{.pk-bk{display:none!important}}';
  var b = document.createElement('button'); b.type = 'button'; b.className = 'pk-bk'; b.title = 'Quay lại'; b.setAttribute('aria-label', 'Quay lại');
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H5M11 5l-7 7 7 7"/></svg>';
  b.onclick = go;
  function paint() { b.hidden = !(can() || day() || tab()); }
  function start() { document.head.append(st); document.body.append(b); paint(); }
  window.PKBack = { paint: paint };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  ['popstate', 'hashchange', 'pageshow', 'load'].forEach(function (e) { window.addEventListener(e, function () { setTimeout(paint, 60); }); });
  if (nav && nav.addEventListener) nav.addEventListener('currententrychange', paint); else setInterval(paint, 1000);
})();
