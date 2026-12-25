/* 🎬 Video mẫu theo chủ đề: Xem · Shadowing (từng câu) · Luyện tập (poster / slide Canva).
   Dữ liệu: noidung/map.json (chủ đề, Day, link video) + kids/<cấp độ>/media.json (video trên web, câu + thời điểm, poster, canva).
   Gọi: PKMedia(rootKids, level, day, beforeEl) — rootKids là URL thư mục kids/. */
(function () {
  var CSS = '.pkm{max-width:760px;width:calc(100% - 28px);box-sizing:border-box;margin:12px auto;background:#fff;border-radius:24px;box-shadow:0 4px 16px #33479c22;padding:14px 14px 16px;font-family:"Nunito",system-ui,sans-serif;color:#33304a}' +
    '.pkm h3{margin:0 0 8px;color:#33479C;font-size:20px}.pkm-tp{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}.pkm-tp button{border:2px solid #ffe28a;background:#fffbea;color:#A65F00;border-radius:99px;padding:6px 12px;font:800 13px "Nunito",sans-serif;cursor:pointer}.pkm-tp button.on{background:#ffd84d;color:#33479C;border-color:#ffd84d}' +
    '.pkm-md{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-bottom:10px}.pkm-md button{border:0;border-radius:16px;padding:10px 4px;font:900 15px "Nunito",sans-serif;cursor:pointer;background:#eef1fb;color:#33479C}.pkm-md button.on{background:#33479C;color:#fff;box-shadow:0 3px 0 #1f2d6b}.pkm-md button:disabled{opacity:.4}' +
    '.pkm video,.pkm iframe{width:100%;aspect-ratio:16/9;border:0;border-radius:16px;background:#000;display:block}.pkm-ln{display:flex;flex-direction:column;gap:6px;margin-top:10px;max-height:330px;overflow:auto}' +
    '.pkm-ln button{display:flex;gap:8px;align-items:center;text-align:left;border:2px solid #e3e8f7;background:#f7f9ff;border-radius:14px;padding:8px 10px;font:700 15px "Nunito",sans-serif;color:#33304a;cursor:pointer}.pkm-ln button i{font-style:normal;flex:none;width:26px;height:26px;border-radius:50%;background:#ffd84d;color:#33479C;display:grid;place-items:center;font-size:12px;font-weight:900}.pkm-ln button.on{border-color:#e6537d;background:#fff0f4}' +
    '.pkm-ct{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.pkm-ct button{border:0;border-radius:99px;padding:8px 14px;font:900 14px "Nunito",sans-serif;cursor:pointer;background:#20b486;color:#fff}.pkm-ct button.off{background:#cfd6ea;color:#33479C}' +
    '.pkm-po img{width:100%;border-radius:16px;display:block;cursor:zoom-in}.pkm-po a{display:inline-block;margin-top:8px;background:#7d2ae8;color:#fff;text-decoration:none;font-weight:900;border-radius:99px;padding:8px 16px}.pkm-no{color:#6b6784;padding:16px;text-align:center;background:#f7f9ff;border-radius:16px}';
  function el(t, a, h) { var e = document.createElement(t); for (var k in a || {}) e.setAttribute(k, a[k]); if (h != null) e.innerHTML = h; return e; }
  function drv(u) { var m = /\/file\/d\/([\w-]+)/.exec(u || ''); if (m) return 'https://drive.google.com/file/d/' + m[1] + '/preview'; m = /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{6,})/.exec(u || ''); return m ? 'https://www.youtube.com/embed/' + m[1] + '?rel=0' : ''; }
  window.PKMedia = function (KIDS, level, day, before) {
    if (!document.getElementById('pkm-css')) { var s = el('style', { id: 'pkm-css' }); s.textContent = CSS; document.head.appendChild(s); }
    var base = KIDS + level + '/';
    Promise.all([
      fetch(KIDS + '../noidung/map.json').then(function (r) { return r.json(); }).catch(function () { return {}; }),
      fetch(base + 'media.json').then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; })
    ]).then(function (R) {
      var T = (R[0][level] || []).map(function (x) { var m = R[1][x.topic] || {}; return { topic: x.topic, from: x.from, to: x.to, vids: x.vids || [], video: m.video ? base + m.video : '', lines: m.lines || [], poster: m.poster ? base + m.poster : '', thumb: m.thumb ? base + m.thumb : '', canva: m.canva || '' }; })
        .filter(function (x) { return x.video || x.vids.length || x.poster; });
      if (!T.length) return;
      var cur = T.filter(function (x) { return day && day >= x.from && day <= x.to; })[0] || (day && T.filter(function (x) { return x.from <= day; }).pop()) || T.filter(function (x) { return x.video; })[0] || T[0], pick = 0, mode = 'xem';
      var box = el('section', { class: 'pkm' }, '<h3>🎬 Video mẫu</h3><div class="pkm-tp"></div><div class="pkm-md"><button data-m="xem">👀 Xem</button><button data-m="sh">🗣 Shadowing</button><button data-m="lt">💪 Luyện tập</button></div><div class="pkm-bd"></div>');
      var tp = box.querySelector('.pkm-tp'), bd = box.querySelector('.pkm-bd');
      if (day) tp.style.display = 'none';
      T.forEach(function (x) { var b = el('button', { type: 'button' }); b.textContent = x.topic; b.onclick = function () { cur = x; pick = 0; mode = 'xem'; draw(); }; x.btn = b; tp.appendChild(b); });
      Array.prototype.forEach.call(box.querySelectorAll('.pkm-md button'), function (b) { b.onclick = function () { mode = b.dataset.m; draw(); }; });
      var stopT = null;
      function draw() {
        clearTimeout(stopT);
        T.forEach(function (x) { x.btn.classList.toggle('on', x === cur); });
        Array.prototype.forEach.call(box.querySelectorAll('.pkm-md button'), function (b) {
          b.classList.toggle('on', b.dataset.m === mode);
          b.disabled = (b.dataset.m === 'sh' && !cur.lines.length) || (b.dataset.m === 'lt' && !cur.poster && !cur.canva);
        });
        bd.innerHTML = '';
        if (mode === 'lt') {
          var po = el('div', { class: 'pkm-po' });
          if (cur.poster) { var im = el('img', { src: cur.poster, alt: cur.topic }); im.onclick = function () { window.open(cur.poster, '_blank'); }; po.appendChild(im); }
          if (cur.canva) { var a = el('a', { href: cur.canva, target: '_blank', rel: 'noopener' }); a.textContent = '▶ Mở slide tự luyện'; po.appendChild(a); }
          bd.appendChild(po); return;
        }
        if (!cur.video) {
          var P = cur.vids.filter(function (v) { return drv(v[1]); }), u = drv(P[pick] && P[pick][1]);
          if (P.length > 1) {   /* nhiều video (từng phần thi, thuyết trình / role play): chọn video */
            var pk = el('div', { class: 'pkm-tp' });
            P.forEach(function (v, i) { var b = el('button', { type: 'button', class: i === pick ? 'on' : '' }); b.textContent = '▶ ' + v[0]; b.onclick = function () { pick = i; draw(); }; pk.appendChild(b); });
            bd.appendChild(pk);
          }
          bd.appendChild(u ? el('iframe', { src: u, sandbox: 'allow-scripts allow-same-origin allow-presentation', allow: 'autoplay; fullscreen', allowfullscreen: '' }) : el('div', { class: 'pkm-no' }, 'Chủ đề này chưa có video mẫu.')); return;
        }
        var v = el('video', { src: cur.video, controls: '', playsinline: '', preload: 'metadata', poster: cur.thumb || '' }); bd.appendChild(v);
        if (mode !== 'sh') return;
        var rep = false, auto = false, idx = -1, L = cur.lines, ln = el('div', { class: 'pkm-ln' }), ct = el('div', { class: 'pkm-ct' });
        var bA = el('button', { type: 'button', class: 'off' }, '▶ Tự chạy'), bR = el('button', { type: 'button', class: 'off' }, '🔁 Lặp lại');
        ct.appendChild(bA); ct.appendChild(bR);
        bR.onclick = function () { rep = !rep; bR.classList.toggle('off', !rep); };
        bA.onclick = function () { auto = !auto; bA.classList.toggle('off', !auto); if (auto) play(idx < 0 || idx >= L.length - 1 ? 0 : idx + 1); else { v.pause(); clearTimeout(stopT); } };
        L.forEach(function (x, i) { var b = el('button', { type: 'button' }, '<i>' + (i + 1) + '</i><span></span>'); b.querySelector('span').textContent = x.t; b.onclick = function () { play(i); }; ln.appendChild(b); });
        bd.appendChild(ct); bd.appendChild(ln);
        var times = 0;
        function play(i, again) {
          clearTimeout(stopT); idx = i; if (!again) times = 0; var x = L[i];
          Array.prototype.forEach.call(ln.children, function (b, j) { b.classList.toggle('on', j === i); });
          ln.children[i].scrollIntoView({ block: 'nearest' });
          v.currentTime = x.s; v.play();
          stopT = setTimeout(function () {
            v.pause(); times++;
            var gap = Math.max(1500, (x.e - x.s) * 1000 * 1.6);   /* chờ bé nói theo */
            if (rep && times < 2) stopT = setTimeout(function () { play(i, true); }, gap);
            else if (auto && i < L.length - 1) stopT = setTimeout(function () { play(i + 1); }, gap);
            else if (auto) { auto = false; bA.classList.add('off'); }
          }, (x.e - x.s) * 1000);
        }
      }
      draw();
      if (before && before.parentNode) before.parentNode.insertBefore(box, before); else document.body.appendChild(box);
    });
  };
})();
