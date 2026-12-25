/* 🎵 Nghe và hát theo: video YouTube theo chủ đề, đúng Day, trên trang của từng ngày học (cấp nhỏ).
   Dữ liệu: noidung/youtube.json  { cấp độ: { "1-2": [[mã video, tên], …] } }. Video mở ngay trong trang; nút 🔁 để bé nghe lặp lại.
   Gọi: PKNghe(gốc web, cấp độ, day, chèn trước phần tử này). */
(function () {
  var CSS = '.pkn{max-width:760px;width:calc(100% - 28px);box-sizing:border-box;margin:12px auto;background:#fff;border-radius:24px;box-shadow:0 4px 16px #33479c22;padding:14px 14px 16px;font-family:"Nunito",system-ui,sans-serif;color:#33304a}' +
    '.pkn h3{margin:0 0 2px;color:#33479C;font-size:20px}.pkn p{margin:0 0 10px;font-size:15px}' +
    '.pkn-ls{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}' +
    '.pkn-ls button{border:3px solid #ffe28a;border-radius:16px;padding:0;overflow:hidden;background:#fffbea;color:#33479C;font:800 14px/1.3 "Nunito",sans-serif;cursor:pointer;text-align:left}' +
    '.pkn-ls button.on{border-color:#e6537d}.pkn-ls button:focus-visible{outline:3px solid #33479C;outline-offset:2px}.pkn-ls i{position:relative;display:grid;place-items:center;aspect-ratio:16/9;background:#dfe6fb;font-style:normal}' +
    '.pkn-ls img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.pkn-ls i:after{content:"▶";position:relative;width:40px;height:40px;border-radius:50%;background:#e6537d;color:#fff;display:grid;place-items:center;font-size:17px;padding-left:3px;box-sizing:border-box}' +
    '.pkn-ls span{display:block;padding:7px 10px 9px}.pkn iframe{width:100%;aspect-ratio:16/9;border:0;border-radius:16px;background:#000;display:block;margin-bottom:8px}' +
    '.pkn-ct{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.pkn-ct>*{border:0;border-radius:99px;padding:10px 16px;font:800 14px "Nunito",sans-serif;cursor:pointer;background:#eef1fb;color:#33479C;text-decoration:none}.pkn-ct .on{background:#177a5c;color:#fff}@media print{.pkn{display:none!important}}';
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  window.PKNghe = function (ROOT, level, day, before) {
    fetch(ROOT + 'noidung/youtube.json?v=2').then(function (r) { return r.json(); }).then(function (D) {
      var ds = D[level] || {}, k = Object.keys(ds).filter(function (d) { var x = d.split('-'); return day >= +x[0] && day <= +x[1]; })[0], L = ds[k];
      if (!L || !L.length || !before || !before.parentNode || document.querySelector('.pkn')) return;
      var st = el('style'); st.textContent = CSS; document.head.appendChild(st);
      var box = el('section', 'pkn'), view = el('div'), ls = el('div', 'pkn-ls'), lap = false, cur = -1;
      box.appendChild(el('h3', '', '🎵 Nghe và hát theo')); box.appendChild(el('p', '', 'Con nghe nhiều lần rồi hát theo nhé.'));
      box.appendChild(view); box.appendChild(ls);
      function play(i) {
        var id = L[i][0]; cur = i; view.textContent = '';
        var f = el('iframe'); f.title = L[i][1] || 'Video ' + (i + 1); f.allow = 'autoplay; fullscreen; encrypted-media'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
        f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&playsinline=1' + (lap ? '&loop=1&playlist=' + id : ''); view.appendChild(f);
        var ct = el('div', 'pkn-ct'), b = el('button', lap ? 'on' : '', lap ? '🔁 Đang lặp lại' : '🔁 Lặp lại'), a = el('a', '', 'Mở trên YouTube');
        b.type = 'button'; b.setAttribute('aria-pressed', lap); b.onclick = function () { lap = !lap; play(cur); };
        a.href = 'https://youtu.be/' + id; a.target = '_blank'; a.rel = 'noopener'; ct.appendChild(b); ct.appendChild(a); view.appendChild(ct);
        Array.prototype.forEach.call(ls.children, function (c, j) { c.classList.toggle('on', j === i); });
      }
      L.forEach(function (x, i) {
        var b = el('button'), p = el('i'), im = el('img'); b.type = 'button'; im.alt = ''; im.loading = 'lazy'; im.onerror = function () { im.remove(); };
        im.src = 'https://i.ytimg.com/vi/' + x[0] + '/mqdefault.jpg'; p.appendChild(im); b.appendChild(p); b.appendChild(el('span', '', (i + 1) + '. ' + (x[1] || 'Video ' + (i + 1))));
        b.onclick = function () { play(i); view.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }; ls.appendChild(b);
      });
      before.parentNode.insertBefore(box, before);
    }).catch(function () {});
  };
})();
