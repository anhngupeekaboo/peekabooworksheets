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
    '1XheBrXSY-Q0K3PoPBS-O78sTr2Wyh0sp': [['Part 1', '1_F7wS5F9KGPc5QoDFsb9OKtiEY-m4BGJ'], ['Part 2', '1fz0GIgBs-foNDb4mHSgWYUpRXjDjx4N2'], ['Part 3', '1MfI2gH2GUSIlHY2-ffphWKwT__eu6aHw'], ['Part 4', '1f1Hcny4vY7T1fL-9yFCoT9jLxKJeIK7N']],   /* PET A1 */
    '1clV7y99N3_jsQWSkzrpTg86R0bTn_EhD': [['Part 1', '1i0MTHQAR3LRmwSAkY-Ce8k-OVo2_WN7X'], ['Part 2', '14SZJFK6A5Bgjqv-9yDUwqOVmnTJyMpSf'], ['Part 3', '13uUrO4bWNs98b3abweWGkZf5DMXAyc_z'], ['Part 4', '13i0uaNO6Vo2tTD8RYCqOw79R7GL5nFf9']],   /* PET A2 */
    '1ZB8xuw9WfO9y-mrMytg3QSI5LWrOdMX8': [['Part 1', '1HM02Il7ZkEf1bj7R_R1xjICM5PhxjP7t'], ['Part 2', '10fA2ZO-m7aUyoU039FUCPGRJ8EwvwR2l'], ['Part 3', '1CM2HIQs8w0qlOwCHJPg3giCTTmO23-Lf'], ['Part 4', '1V-Ua941N5bxavETG1Hm6XJT5w64zfj-E']]   /* PET B1 */,
    '1b5dKfUqKl_uFO9--DLeqmrgyx5McX5sg': [['Part 1', '10oHhZNhD-bV3YfjDWz5VBqrLi7Zz2BfW'], ['Part 2', '1TIabF-8puFbMMWOddJPvzf0-xatL-Im0'], ['Part 3', '1n2gSydL6mtzhW0FeKGggtfd7B3owK7lO'], ['Part 4', '1giNPYmb_ci2PmGmhF35hgd-e90LuU-Vw']]   /* PET B2 */,
    '1xq-UYQ4rkLo5YDNp8bdn5_8CfO7D6NgQ': [['Part 1', '1XA2hv4gX9q5eCKc_-CLzYrLrV8NYZgXp'], ['Part 2', '1VhhA6xpsdYiuddreWd_mIzkbfw-jB7B_'], ['Part 3', '1mUQ06YAP8wFmg6XO73LpPIH1qI_PHExx'], ['Part 4', '1yjoPjoMikQawUUBT-IiI604Y3jt7LL6n']]   /* PET C1 */,
    '1R7kXi9X56Kuxf-lwqmFfrSVzB3XrYx1Q': [['Part 1', '1lMDA0-HefEMJW6zDc_wRay2OrBm8Crb3'], ['Part 2', '1eS6KxDOQAoIUKMr0E3f10aPRVPG8y1d-'], ['Part 3', '1gJ32qIs4qrjyjLsoutwwQeygTswTIfPt'], ['Part 4', '1A3vn9uHPL49dNloViULUOVq5kQOkCdh9']]   /* PET C2 */
  };
  function file(id) { return 'https://drive.google.com/file/d/' + id + '/preview'; }
  /* sách, audio, thư mục tài liệu trong lesson plan: mở thẳng Drive ở thẻ mới, xem và tải được. Link ▶ (video) vẫn xem trong trang */
  function sach(a) { return /\/(lesson-plan|peekaboolessonplan)\//.test(location.pathname) && /\/\/(drive|docs)\.google\.com\//.test(a.href) && !/[▶🎬]|video/iu.test(a.textContent || '') && !/(^| )(vid|vd|pka-vd)( |$)/.test(a.className); }
  /* danh sách [nhãn, địa chỉ khung xem]; rỗng = link này không mở trong trang */
  function list(a) {
    if (sach(a)) return [];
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
    if (sach(a)) { a.target = '_blank'; a.rel = 'noopener'; return; }
    var L = list(a); if (!L.length) return;
    e.preventDefault(); e.stopImmediatePropagation();
    open(L, (a.textContent || '').replace(/^[\s▶🎬📄⬇]+/u, '').replace(/\s+/g, ' ').trim() || 'Peekaboo');
  }, true);
  /* chuột giữa mở tab mới: chặn */
  document.addEventListener('auxclick', function (e) { var a = e.target.closest && e.target.closest('a[href]'); if (e.button === 1 && a && list(a).length && !/\/giaovien\//.test(location.pathname)) e.preventDefault(); }, true);
  window.PKDrive = { open: open, list: list, sach: sach };
})();
