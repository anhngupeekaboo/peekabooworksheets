/* Peekaboo – xem video và tài liệu Drive ngay trong trang, không mở sang Drive.
   assign/assign.js tự nạp file này; trang không dùng lookup.js (noidung/) thêm thẻ script vào <head>.
   Khung xem dùng chế độ /preview của Drive và sandbox không có allow-popups, allow-downloads:
   nút mở sang Drive trong khung không chạy, không tải file được từ khung.
   Chủ file và người có quyền chỉnh sửa vẫn tải được nếu tự mở Drive; đây là quy định của Drive. */
(function () {
  if (window.PKDrive) return;
  /* link thư mục trên web → các video trong thư mục (khung /preview không mở được thư mục) */
  var FOLDERS = {
    '1p3brUP8WtWOzIEuybNNTLBf6E082cjXj': [['Part 1', '1sFcO7bJapV6Ubj-f0uOOf2K5g3m5386Q'], ['Part 2', '1AXwWc9T1-wWFEZKbwIqULJP8pok6JoRv'], ['Part 3', '1Lp-qNfjY1l38HlUhGNj7u2EHmwJ23BDE']],   /* MOVERS A1 */
    '1tZd3SJlbPl9pZBGzodHMsKbOY7LxuZP6': [['Part 1', '1xD8E05SmPSMPTvU4FEVwRtBiTUj4C5kK'], ['Part 2', '1npUPYiWjRfZJVGZVFWm2V8NU8R3uzgyG']],   /* MOVERS A2 */
    '1XheBrXSY-Q0K3PoPBS-O78sTr2Wyh0sp': [['Part 1', '1IsWvYDZq79wildM5dR3gtuJIfD90RU4E'], ['Part 2', '1UqktgOx77d_vqGejZeVhD-CN1byO3SUc'], ['Part 3', '1Hfbl9-bbb9tPzB0s94jGcunSO4dx9hpJ'], ['Part 4', '1P6N0UX_CU5Snecwg__QU6-BxNK1fq6I8']],   /* PET A1 */
    '1clV7y99N3_jsQWSkzrpTg86R0bTn_EhD': [['Part 1', '1ox91lN-eqg4ZVcf8u0NR24I4IwRA7AxU'], ['Part 2', '1jU3f4DC-rf5zYOzMX1JAt3_PLmJrL6og'], ['Part 3', '1dfJ6l5Yce1htDsqwiyj74hP1EPPBFgYc'], ['Part 4', '1luYb1iu0vIsTX5phym5BETtmqtuGyJLA']]   /* PET A2 */
  };
  function file(id) { return 'https://drive.google.com/file/d/' + id + '/preview'; }
  /* danh sách [nhãn, địa chỉ khung xem]; rỗng = link này không mở trong trang */
  function list(a) {
    var h = a.href, m = /\/folders\/([\w-]+)/.exec(h);
    if (m) return (FOLDERS[m[1]] || []).map(function (x) { return [x[0], file(x[1])]; });
    if (/(^| )(vid|vd|pka-vd)( |$)/.test(a.className) && (m = /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/))([\w-]{11})/.exec(h))) return [['', 'https://www.youtube-nocookie.com/embed/' + m[1] + '?rel=0']];
    var u = src(h); return u ? [['', u]] : [];
  }
  function src(h) {
    var m;
    if (/drive\.google\.com|drive\.usercontent\.google\.com/.test(h)) {
      if ((m = /\/file\/d\/([\w-]+)/.exec(h)) || (!/\/folders\//.test(h) && (m = /[?&]id=([\w-]+)/.exec(h)))) return file(m[1]);
    }
    if ((m = /docs\.google\.com\/(document|spreadsheets|presentation)\/d\/([\w-]+)/.exec(h))) return 'https://docs.google.com/' + m[1] + '/d/' + m[2] + '/preview';
    return '';
  }
  var css = '.pk-dv{border:0;padding:0;margin:auto;width:min(1100px,96vw);height:min(720px,90vh);max-width:none;max-height:none;border-radius:16px;overflow:hidden;background:#fff;box-shadow:0 20px 60px rgba(0,0,0,.4)}' +
    '.pk-dv[open]{display:flex;flex-direction:column}.pk-dv::backdrop{background:rgba(20,24,50,.7)}' +
    '.pk-dv .h{flex:none;display:flex;align-items:center;gap:12px;padding:8px 8px 8px 16px;background:#33479C;color:#fff;font:800 16px/1.3 "Nunito",system-ui,sans-serif}' +
    '.pk-dv .h b{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.pk-dv .h button{font:inherit;border:0;border-radius:99px;background:#FFD204;color:#22264A;min-height:42px;padding:0 18px;cursor:pointer}.pk-dv .h button:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
    '.pk-dv .h span{display:flex;gap:6px;overflow:auto}.pk-dv .h .p{background:#ffffff22;color:#fff;padding:0 14px;white-space:nowrap}.pk-dv .h .p[aria-pressed=true]{background:#fff;color:#33479C}.pk-dv .h > button{flex:none}@media(max-width:600px){.pk-dv .h{flex-wrap:wrap}.pk-dv .h span{order:3;width:100%}}' +
    '.pk-dv .f{flex:1;min-height:0;position:relative;background:#000}.pk-dv iframe{width:100%;height:100%;border:0;display:block}' +
    '.pk-dv .c{position:absolute;top:0;right:0;width:64px;height:64px}@media print{.pk-dv{display:none!important}}';
  function open(L, title) {
    if (!document.getElementById('pk-dv-css')) { var s = document.createElement('style'); s.id = 'pk-dv-css'; s.textContent = css; document.head.appendChild(s); }
    var d = document.createElement('dialog'); d.className = 'pk-dv'; d.setAttribute('aria-label', title);
    /* .c che góc phải trên, chỗ Drive đặt nút mở sang tab mới */
    d.innerHTML = '<div class="h"><b></b><span></span><button type="button">Đóng</button></div><div class="f"><iframe sandbox="allow-scripts allow-same-origin allow-presentation" allow="autoplay; fullscreen" allowfullscreen></iframe><div class="c"></div></div>';
    d.querySelector('b').textContent = title;
    var f = d.querySelector('iframe'); f.title = title; f.src = L[0][1];
    if (L.length > 1) L.forEach(function (x, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'p'; b.textContent = x[0]; b.setAttribute('aria-pressed', String(!i));
      b.onclick = function () { f.src = x[1]; d.querySelectorAll('.p').forEach(function (y) { y.setAttribute('aria-pressed', String(y === b)); }); };
      d.querySelector('.h span').appendChild(b);
    });
    d.querySelector('.h > button').onclick = function () { d.close(); };
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    d.addEventListener('close', function () { d.remove(); });
    document.body.appendChild(d); d.showModal();
  }
  /* poster / slide thuyết trình (noidung/slides/): mở phủ lên trang đang xem, có nút ← Quay lại trong khung; không mở tab mới nên bài đang làm còn nguyên.
     Nút Back của điện thoại cũng đóng khung. */
  function slide(a) {
    var d = document.createElement('dialog'), f = document.createElement('iframe'), pushed = false;
    d.setAttribute('aria-label', 'Poster, slide'); d.style.cssText = 'border:0;padding:0;margin:0;width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;background:#eef1f8';
    f.title = 'Poster, slide'; f.allow = 'autoplay; fullscreen'; f.allowFullscreen = true; f.style.cssText = 'width:100%;height:100%;border:0;display:block'; f.src = a.href;
    function pop() { pushed = false; d.close(); }
    function msg(e) { if (e.source === f.contentWindow && e.data === 'pk-slide-close') d.close(); }
    d.addEventListener('close', function () {
      window.removeEventListener('popstate', pop); window.removeEventListener('message', msg); d.remove();
      if (pushed) history.back();
    });
    d.appendChild(f); document.body.appendChild(d); d.showModal();
    try { history.pushState({ pkSlide: 1 }, ''); pushed = true; } catch (e) {}
    window.addEventListener('popstate', pop); window.addEventListener('message', msg);
  }
  document.addEventListener('click', function (e) {
    if (e.button) return;
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    if (/\/noidung\/slides\/\?d=/.test(a.href) && window.HTMLDialogElement && !(e.ctrlKey || e.metaKey || e.shiftKey)) { e.preventDefault(); e.stopImmediatePropagation(); slide(a); return; }
    /* web giáo viên: link Google Docs là phiếu nhận xét để cô nhập, vẫn mở bình thường */
    if (/\/giaovien\//.test(location.pathname) && /docs\.google\.com/.test(a.href)) return;
    var L = list(a); if (!L.length) return;
    e.preventDefault(); e.stopImmediatePropagation();
    open(L, (a.textContent || '').replace(/^[\s▶🎬📄⬇]+/u, '').replace(/\s+/g, ' ').trim() || 'Peekaboo');
  }, true);
  /* chuột giữa mở tab mới: chặn */
  document.addEventListener('auxclick', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (e.button === 1 && a && list(a).length && !/\/giaovien\//.test(location.pathname)) e.preventDefault(); }, true);
  window.PKDrive = { open: open, list: list };
})();
