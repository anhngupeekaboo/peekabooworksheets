/* Ảnh đại diện (giáo viên ở cổng, học sinh ở trang bài tập). Mặc định là mascot Boo; bấm vào để tải ảnh lên hoặc chọn mascot khác.
   PKAva.make({ value, save(value), label }) trả về 1 nút tròn. value: '' | 'boo:quiz' | 'data:image/jpeg;base64,…' (240×240).
   Học sinh: ảnh chỉ lưu trên máy của bé. Giáo viên: lưu theo tài khoản (Apps Script type 'photo'). */
(function () {
  if (window.PKAva) return;
  var BASE = document.currentScript.src.replace(/[^\/]*$/, ''), KINDS = ['day', 'flash', 'match', 'pairs', 'quiz', 'speak', 'gram'];
  var css = document.createElement('style');
  css.textContent = '.pk-ava{position:relative;flex:none;width:var(--av,104px);height:var(--av,104px);padding:0;border:4px solid #fff;border-radius:50%;background:#DCEBFF;cursor:pointer;box-shadow:0 4px 0 #E0B21A}' +
    '.pk-ava>img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;animation:none!important}.pk-ava>img.b{object-fit:contain;padding:9%}' +
    '.pk-ava>span{position:absolute;right:-6px;bottom:-4px;background:#32469D;color:#fff;border:2px solid #fff;border-radius:99px;padding:3px 10px;font:800 13px/1.3 Nunito,sans-serif}' +
    '.pk-ava.s{--av:46px;border-width:2px;border-color:#FFD204;box-shadow:none}.pk-ava.s>span{display:none}' +
    '.pk-ava:focus-visible,.pk-avd button:focus-visible{outline:3px solid #F7921D;outline-offset:3px}' +
    '.pk-avd{border:0;border-radius:28px;padding:22px;width:min(440px,calc(100vw - 24px));box-sizing:border-box;color:#22264A;font:600 16px/1.45 Nunito,sans-serif;text-align:center}.pk-avd::backdrop{background:rgba(31,45,110,.55)}' +
    '.pk-avd h2{margin:0 0 12px;font:800 28px/1.1 "Baloo 2",Nunito,sans-serif;color:#32469D}.pk-avd .big{width:132px;height:132px;margin:0 auto 14px;border-radius:50%;overflow:hidden;background:#DCEBFF;border:4px solid #FFD204}.pk-avd .big img{width:100%;height:100%;display:block;object-fit:cover}.pk-avd img.b{object-fit:contain!important;padding:8%;box-sizing:border-box}' +
    '.pk-avd .ks{display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin:8px 0 16px}.pk-avd .ks button{aspect-ratio:1;border:2px solid #F2E3A6;border-radius:14px;background:#FFF9DE;padding:3px;cursor:pointer;min-width:0}.pk-avd .ks button[aria-pressed=true]{border-color:#32469D;background:#FFD204}.pk-avd .ks img{width:100%;height:100%;object-fit:contain;display:block}' +
    '.pk-avd .up,.pk-avd .ok{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:6px 24px;border:2px solid #32469D;border-radius:99px;font:800 17px/1.2 Nunito,sans-serif;cursor:pointer;background:#fff;color:#32469D}.pk-avd .ok{background:#32469D;color:#fff}.pk-avd .act{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}.pk-avd input{position:absolute;opacity:0;width:1px;height:1px}.pk-avd .up:focus-within{outline:3px solid #F7921D;outline-offset:3px}' +
    '.pk-avd .m{min-height:1.4em;margin:8px 0 0;color:#B3203A;font-weight:700}.pk-avd .h{margin:0;color:#5B5F80}' +
    '@media(max-width:640px){.pk-ava:not(.s){--av:74px}.pk-avd .ks{grid-template-columns:repeat(4,1fr)}}@media print{.pk-ava{display:none}}';
  document.head.append(css);
  function ok(v) { return /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(v || '') || KINDS.indexOf(String(v || '').replace(/^boo:/, '')) >= 0; }
  function pic(v) {
    var i = document.createElement('img'), d = /^data:/.test(v || ''); i.alt = '';
    if (!ok(v)) v = 'boo:day';
    if (!d) i.className = 'b'; i.src = /^data:/.test(v) ? v : BASE + 'img/boo-' + v.slice(4) + '.svg?v=2#still'; return i;
  }
  /* cắt vuông ở giữa (hơi lệch lên trên để giữ khuôn mặt), thu còn 240×240 */
  function shrink(file) {
    return new Promise(function (res, rej) {
      var u = URL.createObjectURL(file), i = new Image();
      i.onerror = function () { URL.revokeObjectURL(u); rej(); };
      i.onload = function () {
        var w = i.naturalWidth, h = i.naturalHeight, s = Math.min(w, h), c = document.createElement('canvas'), x = c.getContext('2d'), q = .85, out;
        c.width = c.height = 240; x.fillStyle = '#fff'; x.fillRect(0, 0, 240, 240); x.imageSmoothingQuality = 'high';
        x.drawImage(i, (w - s) / 2, (h - s) * .3, s, s, 0, 0, 240, 240); URL.revokeObjectURL(u);
        do { out = c.toDataURL('image/jpeg', q); q -= .15; } while (out.length > 40000 && q > .2);
        res(out);
      };
      i.src = u;
    });
  }
  function make(o) {
    var val = ok(o.value) ? o.value : '', b = document.createElement('button'), t = document.createElement('span');
    b.type = 'button'; b.className = 'pk-ava' + (o.small ? ' s' : ''); b.setAttribute('aria-label', 'Change photo'); b.title = 'Change photo'; t.textContent = 'Photo';
    function paint() { b.replaceChildren(pic(val), t); }
    b.set = function (v) { if (ok(v)) { val = v; paint(); } };
    b.onclick = function () {
      var d = document.createElement('dialog'), now = val; d.className = 'pk-avd';
      d.innerHTML = '<h2></h2><div class="big"></div><p class="h">Choose a Peekaboo</p><div class="ks"></div><div class="act"><label class="up">Upload a photo<input type="file" accept="image/*"></label><button type="button" class="ok">Save</button></div><p class="m" role="alert"></p><p class="h n"></p>';
      d.querySelector('h2').textContent = o.label || 'My photo'; d.querySelector('.n').textContent = o.note || '';
      var big = d.querySelector('.big'), ks = d.querySelector('.ks'), m = d.querySelector('.m'), sv = d.querySelector('.ok');
      function draw() { big.replaceChildren(pic(now)); [].forEach.call(ks.children, function (k) { k.setAttribute('aria-pressed', String(k.dataset.k === (now || 'boo:day'))); }); }
      KINDS.forEach(function (k, i) { var x = document.createElement('button'); x.type = 'button'; x.dataset.k = 'boo:' + k; x.setAttribute('aria-label', 'Peekaboo ' + (i + 1)); x.append(pic('boo:' + k)); x.onclick = function () { now = x.dataset.k; m.textContent = ''; draw(); }; ks.append(x); });
      d.querySelector('input').onchange = function () {
        var f = this.files[0]; if (!f) return; m.textContent = '';
        shrink(f).then(function (v) { now = v; draw(); }, function () { m.textContent = 'This photo could not be opened. Please choose a JPG or PNG photo.'; }); this.value = '';
      };
      sv.onclick = function () {
        sv.disabled = true; sv.textContent = 'Saving…';
        Promise.resolve(o.save(now)).then(function (msg) { val = now; paint(); if (msg) { m.textContent = msg; sv.disabled = false; sv.textContent = 'Save'; } else d.close(); });
      };
      d.addEventListener('click', function (e) { if (e.target === d) d.close(); }); d.addEventListener('close', function () { d.remove(); });
      draw(); document.body.append(d); d.showModal();
    };
    paint(); return b;
  }
  window.PKAva = { make: make };
})();
