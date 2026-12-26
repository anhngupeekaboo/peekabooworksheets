/* 🎉 Phiếu khen sau mỗi lần nộp bài trên web Cambridge, cho bé đã nhập tên (assign.js gọi PKKhen.hien từ remind()).
   Màn đầu có điểm từng Part (đề full: o.parts) và 🏅 Huy hiệu Boo: đúng từ 90% được 3, từ 70% được 2, còn lại 1. Mỗi bài giữ lần cao nhất, làm lại chỉ cộng phần hơn; số huy hiệu lưu trên máy của bé (pk-huy-hieu), tách khỏi điểm vinh danh.
   3 bước: chụp hình bài làm → chép hashtag, mở nhóm Facebook → báo đã đăng. Giọng khen máy ở assign/khen/. Chụp xong phần nào thì phần đó không hiện phiếu nữa. */
(function () {
  if (window.PKKhen) return;
  var KHEN = [['awesome', 'Awesome'], ['fantastic', 'Fantastic'], ['excellent', 'Excellent']], lan = Math.floor(Math.random() * 3), xong = {}, mo = null, goc = document.currentScript.src.replace(/[^\/]*$/, ''), au = null;
  var css = '.kh-p{position:fixed;inset:0;z-index:2147483600;background:#1F2D6EC7;display:grid;overflow:auto;padding:16px 12px;font:600 17px/1.45 Nunito,"Trebuchet MS",sans-serif;color:#22264A}.kh-p *{box-sizing:border-box}.kh-h{position:relative;margin:auto;background:#fff;border-radius:26px;width:100%;max-width:420px;padding:0 16px 10px;text-align:center}.kh-h>.boo{width:112px;height:104px;object-fit:contain;display:block;margin:-34px auto 0}.kh-h h3{font:800 27px/1.15 "Baloo 2",Nunito,sans-serif;color:#32469D;margin:2px 0 8px}.kh-h h3:focus{outline:0}.kh-h p{margin:0 0 6px}' +
    '.kh-t{position:relative;border:3px solid #FFD204;border-radius:18px;padding:10px 12px;text-align:left;overflow:hidden}.kh-t .wm{position:absolute;left:12%;top:24%;width:76%;opacity:.1;pointer-events:none}.kh-t .d{display:flex;align-items:center;justify-content:space-between;gap:8px}.kh-t .d img{height:28px;width:auto}.kh-t .d span{font:800 30px/1 "Baloo 2",Nunito,sans-serif;color:#C2410C}.kh-t b{display:block;font-size:16px;color:#1F2D6E;margin-top:4px}.kh-t small{display:block;font-size:14px;line-height:1.35;color:#5B5F80;overflow-wrap:anywhere}.kh-a{height:120px;border-radius:10px;margin-top:8px;overflow:hidden;border:1px solid #F2E3A6;display:grid;place-items:center;font-size:14px;color:#5B5F80}.kh-a img{width:100%;align-self:start;display:block;margin-top:-23%}' +
    '.kh-b{display:flex;justify-content:center;gap:6px;margin:10px 0 0}.kh-b i{width:26px;height:8px;border-radius:9px;background:#E3E6F3}.kh-b .on{background:#FFD204}.kh-n{all:unset;box-sizing:border-box;cursor:pointer;display:grid;place-items:center;width:100%;min-height:54px;border-radius:999px;background:#C2410C;color:#fff;font:800 18px/1.2 Nunito,sans-serif;padding:8px 14px;margin-top:10px;text-align:center}.kh-n.f{background:#32469D}.kh-n:hover{filter:brightness(1.08)}.kh-n[disabled]{opacity:.75;cursor:default}.kh-s{all:unset;box-sizing:border-box;cursor:pointer;min-height:44px;padding:10px 14px;color:#32469D;font:800 16px/1.4 Nunito,sans-serif;text-decoration:underline;text-underline-offset:3px}.kh-p :is(.kh-n,.kh-s):focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.kh-g{background:#E8F0FF;border-radius:14px;padding:9px 12px;text-align:left;font-size:14px;line-height:1.5;color:#1D4FA8;margin-top:8px;overflow-wrap:anywhere;white-space:pre-line;-webkit-user-select:text;user-select:text}.kh-pp{list-style:none;margin:8px 0 0;padding:0}.kh-pp li{display:grid;grid-template-columns:56px minmax(0,1fr) 42px 40px;gap:8px;align-items:center;padding:5px 0;border-top:2px solid #F2E3A6;font-size:15px}.kh-pp strong,.kh-pp em{font-style:normal;font-weight:800;color:#1F2D6E}.kh-pp em{text-align:right}.kh-pp i{height:10px;border-radius:9px;background:#ECE7CF;overflow:hidden}.kh-pp u{display:block;height:100%;border-radius:9px;background:#1E9E55}.kh-pp .v u{background:#F7921D}.kh-hh{position:relative;display:block;width:30px;height:30px;justify-self:center}.kh-hh img{width:100%;height:100%;display:block}.kh-p .kh-hh b{position:absolute;right:-6px;bottom:-3px;min-width:19px;height:19px;margin:0;padding:0 4px;border-radius:10px;background:#C2410C;border:2px solid #fff;color:#fff;font:800 12px/15px Nunito,sans-serif;text-align:center}.kh-th{display:flex;align-items:center;justify-content:center;gap:12px;background:#FFF9DE;border-radius:16px;padding:8px 12px;margin-top:10px;text-align:left}.kh-th .kh-hh{width:58px;height:58px;flex:none}.kh-p .kh-th .kh-hh b{min-width:26px;height:26px;border-radius:13px;font-size:16px;line-height:22px}.kh-th b{display:block;font:800 22px/1.15 "Baloo 2",Nunito,sans-serif;color:#C2410C}.kh-th small{display:block;font-size:14px;line-height:1.35;color:#4A4F75}.kh-e{color:#B3261E;font-size:15px;font-weight:800}.kh-e:empty{display:none}.kh-p canvas{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}.kh-h>.vui{animation:kh-v .7s 3}@keyframes kh-v{50%{transform:translateY(-10px) rotate(6deg)}}@media(prefers-reduced-motion:reduce){.kh-h>.vui{animation:none}}@media print{.kh-p{display:none}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { if (c != null && c !== '') e.append(c.nodeType ? c : String(c)); }); return e; }
  /* iPhone chỉ cho phát tiếng khi đã có một lần chạm: chạm đầu tiên thì mở sẵn */
  function san() { document.removeEventListener('click', san, true); au = new Audio(goc + 'khen/awesome.mp3'); au.preload = 'auto'; au.muted = true; var p = au.play(); if (p) p.then(function () { if (au.muted) { au.pause(); au.muted = false; } }, function () { au.muted = false; }); }
  document.addEventListener('click', san, true);
  function noi(k) { try { au = au || new Audio(); au.muted = false; au.src = goc + 'khen/' + k + '.mp3'; var p = au.play(); if (p) p.catch(function () {}); } catch (e) {} }
  function phao(d) {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var c = el('canvas', { 'aria-hidden': 'true' }), W = c.width = innerWidth, H = c.height = innerHeight, x = c.getContext('2d'), M = ['#FFD204', '#32469D', '#F7921D', '#E5484D', '#1E9E55', '#fff'], P = [], k0 = Math.sqrt(H / 740), t0 = performance.now(), tr = t0; d.append(c);
    for (var i = 0; i < 140; i++) { var t = i % 2; P.push({ x: t ? W : 0, y: H * .75, u: (t ? -1 : 1) * (1 + Math.random() * 7) * Math.max(1, Math.min(2.2, W / 420)), v: -(6 + Math.random() * 11) * k0, a: Math.random() * 6, q: .1 + Math.random() * .25, s: 6 + Math.random() * 7, m: M[i % 6] }); }
    (function f(n) {
      var k = Math.max(0, Math.min(3, (n - tr) / 16.7)); tr = n; x.clearRect(0, 0, W, H);
      P.forEach(function (p) { p.x += p.u * k; p.y += p.v * k; p.v = Math.min(3.4, p.v + .24 * k); p.u *= 1 - .012 * k; p.a += p.q * k; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.m; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2 * Math.abs(Math.cos(p.a) * 1.4) + 1); x.restore(); });
      if (n - t0 < 4200 && c.isConnected) requestAnimationFrame(f); else c.remove();
    })(t0);
  }
  function sao(s, t) { return s / t >= .9 ? 3 : s / t >= .7 ? 2 : 1; }
  /* cộng huy hiệu của bài o.bk cho bé o.nick; trả về [vừa được thêm, đang có] */
  function cong(o, P) {
    var K = 'pk-huy-hieu', be = o.nick, D = {}, them = 0, co = 0; try { D = JSON.parse(localStorage.getItem(K)) || {}; } catch (e) {}
    var B = D[be] || (D[be] = {}); P.forEach(function (p) { var k = p[3] ? o.bk.replace(/\/full\/.*$/, '/p/' + p[3]) : o.bk, n = sao(p[1], p[2]), cu = B[k] || 0; if (n > cu) { them += n - cu; B[k] = n; } });
    for (var k in B) co += B[k]; try { localStorage.setItem(K, JSON.stringify(D)); } catch (e) {} return [them, co];
  }
  function huy(n) { return el('span', { class: 'kh-hh', role: 'img', 'aria-label': n + ' huy hiệu' }, [el('img', { src: goc + 'khen/huy-hieu.png', alt: '' }), el('b', {}, [n])]); }
  /* o: { key, bk (cấp độ#địa chỉ bài), parts [[tên, đúng, tổng, mã Part]], score, total, nick, name, cls, bai, tags, group, boo, logo, chup() → Promise(blob), luu(blob, xong) } */
  function hien(o) {
    if (xong[o.key]) return; if (mo) mo();
    if (!document.getElementById('kh-css')) document.head.append(el('style', { id: 'kh-css' }, [css]));
    var gioi = o.score / o.total >= .5, k = gioi ? KHEN[lan++ % 3] : ['good-try', 'Good try'], url = '', anh = null, P = o.parts && o.parts.length ? o.parts : [['', o.score, o.total]], hh = null, truoc = document.activeElement, cuon = document.documentElement.style.overflow;
    var hop = el('div', { class: 'kh-h', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Phiếu khen' }), nen = el('div', { class: 'kh-p' }, [hop]);
    var dong = mo = function () { mo = null; nen.remove(); if (url) URL.revokeObjectURL(url); document.documentElement.style.overflow = cuon; document.removeEventListener('keydown', phim, true); removeEventListener('hashchange', dong); if (au) au.pause(); if (truoc && truoc.focus) truoc.focus({ preventScroll: true }); };
    var phim = function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); dong(); return; } if (e.key !== 'Tab') return;
      var L = hop.querySelectorAll('button:not([disabled]),a'), d = L[0], c = L[L.length - 1], h = document.activeElement; if (!hop.contains(h)) { e.preventDefault(); d.focus(); } else if (e.shiftKey && (h === d || h.tagName === 'H3')) { e.preventDefault(); c.focus(); } else if (!e.shiftKey && h === c) { e.preventDefault(); d.focus(); }
    };
    function ve(boo, tieu, en, buoc, con) {
      var h = el('h3', { tabindex: '-1', lang: en ? 'en' : null }, [tieu]);
      hop.replaceChildren.apply(hop, [el('img', { class: 'boo', src: o.boo + boo + '.png', alt: '' }), h].concat(con.slice(0, -2), [el('div', { class: 'kh-b', 'aria-hidden': 'true' }, [0, 1, 2].map(function (i) { return el('i', { class: i <= buoc ? 'on' : null }); }))], con.slice(-2)));
      nen.scrollTop = 0; h.focus({ preventScroll: true });
    }
    function sau() { return el('button', { type: 'button', class: 'kh-s', onclick: dong }, ['Để sau']); }
    function b1() {
      hh = hh || cong(o, P);
      var khung = el('div', { class: 'kh-a' }, ['Boo đang chụp bài của con…']), loi = el('p', { class: 'kh-e', role: 'alert' }), n = el('button', { type: 'button', class: 'kh-n' }, ['Chụp hình, lưu về máy']);
      /* chụp sẵn ngay khi phiếu hiện, để bấm nút là lưu liền (iPhone chỉ cho lưu ngay lúc bấm) */
      var chup = function () { return anh = o.chup().then(function (b) { if (!url) { url = URL.createObjectURL(b); khung.replaceChildren(el('img', { src: url, alt: 'Hình bài con vừa làm' })); } return b; }); };
      setTimeout(function () { if (nen.isConnected && !anh) chup().catch(function () { anh = null; khung.textContent = 'Bấm nút bên dưới để chụp nhé.'; }); }, 900);
      n.onclick = function () {
        n.disabled = true; n.textContent = 'Đang chụp…'; loi.textContent = '';
        var ve0 = function () { n.disabled = false; n.textContent = 'Chụp hình, lưu về máy'; };
        (anh || chup()).then(function (b) { ve0(); o.luu(b, function () { xong[o.key] = 1; b2(); }); }).catch(function () { anh = null; ve0(); loi.textContent = 'Chưa chụp được. Con chụp màn hình bằng điện thoại nhé.'; });
      };
      ve(gioi ? 'camera' : 'fighting', k[1] + ', ' + o.nick + '!', true, 0, [el('div', { class: 'kh-t' }, [el('img', { class: 'wm', src: o.logo, alt: '' }), el('div', { class: 'd' }, [el('img', { src: o.logo, alt: 'Peekaboo' }), el('span', {}, [o.score + '/' + o.total])]), el('b', {}, [o.nick + (o.name && o.name !== o.nick ? ' (' + o.name + ')' : '') + (o.cls ? ', ' + o.cls : '')]), el('small', {}, [o.bai + ', ' + new Date().toLocaleDateString('vi-VN')]),
        P.length > 1 ? el('ul', { class: 'kh-pp' }, P.map(function (p) { return el('li', {}, [el('strong', {}, [p[0]]), el('i', { class: p[1] / p[2] < .7 ? 'v' : null }, [el('u', { style: 'width:' + Math.round(p[1] / p[2] * 100) + '%' })]), el('em', {}, [p[1] + '/' + p[2]]), huy(sao(p[1], p[2]))]); })) : khung]),
        el('div', { class: 'kh-th' }, [huy(P.reduce(function (a, p) { return a + sao(p[1], p[2]); }, 0)), el('div', {}, [el('b', {}, [hh[0] ? '+' + hh[0] + ' Huy hiệu Boo' : 'Huy hiệu Boo']), el('small', {}, [hh[0] ? 'Con đang có ' + hh[1] : 'Con đang có ' + hh[1] + '. Điểm cao hơn lần trước sẽ được thêm.'])])]), loi, n, sau()]);
      if (gioi) { hop.querySelector('.boo').classList.add('vui'); phao(nen); } noi(k[0]);
    }
    function nhom() { if (o.tags) chep(o.tags); setTimeout(b3, 400); }
    function b2() {
      var a = el('a', { class: 'kh-n f', href: o.group, target: '_blank', rel: 'noopener', onclick: nhom }, [o.tags ? 'Chép hashtag, mở nhóm Facebook' : 'Mở nhóm Facebook']);
      ve('laptop', 'Đã lưu hình! Đăng nhóm nhé', false, 1, [el('p', {}, ['Mở nhóm Children English Club, thêm hình vừa lưu' + (o.tags ? ', rồi dán hashtag.' : '.')]), o.tags ? el('div', { class: 'kh-g' }, [o.tags]) : el('span'), a, sau()]);
    }
    function b3() {
      if (!nen.isConnected) return;
      ve('love', 'Amazing!', true, 2, [el('p', {}, ['Con đã đăng nhóm chưa? Cô sẽ vào xem đó!']), el('button', { type: 'button', class: 'kh-n', onclick: dong }, ['Con đăng rồi, làm bài tiếp']), el('button', { type: 'button', class: 'kh-s', onclick: b2 }, ['Con chưa đăng, mở lại nhóm'])]);
      /* bé vừa quay lại từ nhóm thì mới khen */
      var ve1 = function () { if (document.hidden) return; document.removeEventListener('visibilitychange', ve1); if (nen.isConnected) { hop.querySelector('.boo').classList.add('vui'); phao(nen); noi('amazing'); } };
      if (document.hidden) document.addEventListener('visibilitychange', ve1); else ve1();
    }
    document.body.append(nen); document.documentElement.style.overflow = 'hidden'; document.addEventListener('keydown', phim, true); addEventListener('hashchange', dong); b1();
  }
  function chep(t) {
    var cu = function () { var ta = el('textarea', { style: 'position:fixed;opacity:0' }); ta.value = t; document.body.append(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).catch(cu); else cu();
  }
  window.PKKhen = { hien: hien };
})();
