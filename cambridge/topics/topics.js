/* Khu TOPICS: món ăn của Boo trong ô số, ô đã làm màu xanh, và topic lớp của bé đang học lên đầu.
   Dùng ở trang chủ (#topics), bản đồ từng mức và trang ô số của một topic. hoc.js: mã buổi học → topic. */
(function () {
  var GOC = document.currentScript.src.replace(/[^\/]*$/, ''), $ = function (s) { return document.querySelector(s); };
  function doc(k, st) { try { return JSON.parse((st || localStorage).getItem(k)); } catch (e) { return null; } }

  /* ---- ô số ---- */
  function oSo() {
    var O = document.querySelectorAll('.tp-o'); if (!O.length || !window.PKMon) return;
    var goc = location.pathname.replace(/index\.html$/, ''), be = PKMon.be(), B = be && (doc('pk-mon-boo') || {})[be] || {}, X = doc('pk-topic') || {};
    [].forEach.call(O, function (o) {
      var p = goc + 'bai-' + o.querySelector('b').textContent + '/', g = p.replace(/^\/peekabooworksheets\/|\/$/g, ''), n = Math.max(B[p] || 0, B[p + 'index.html'] || 0, B[g] || 0);
      var m = PKMon.chon(p, 10), i = o.querySelector('i'); o.classList.toggle('ok', !!(n || X[g])); i.replaceWith(PKMon.hinh(m));
      if (o.href) o.setAttribute('aria-label', o.querySelector('b').textContent + (n || X[g] ? ', done' : ''));
    });
  }
  if (document.querySelector('.tp-o')) { if (window.PKMON100) oSo(); else { var t = 0, ch = setInterval(function () { if (window.PKMON100 || ++t > 40) { clearInterval(ch); oSo(); } }, 100); } addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); }); }

  /* ---- topic lớp của bé đang học: buổi học của lớp lấy từ lịch dạy (?list=1), nhớ 1 giờ ---- */
  function fnv(s) { for (var x = 0x811c9dc5, i = 0; i < s.length; i++) x = Math.imul(x ^ s.charCodeAt(i), 0x01000193) >>> 0; return ('0000000' + x.toString(16)).slice(-8); }
  function gon(s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function lop(cb) {
    var h = doc('pka-hs'); if (!h || !h.cls) return cb(null);
    var k = gon(h.cls), c = doc('pk-topic-lop', sessionStorage);
    if (c && c.k === k && Date.now() - c.at < 36e5) return cb(k, c.b);
    var EP = window.PKA_ENDPOINT || 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec';
    fetch(EP + '?list=1').then(function (r) { return r.json(); }).then(function (j) {
      var x = (j.classes || []).filter(function (y) { return gon(y.lop) === k; })[0], b = x ? +x.buoi || 1 : 0;
      try { sessionStorage.setItem('pk-topic-lop', JSON.stringify({ k: k, b: b, at: Date.now() })); } catch (e) {}
      cb(k, b);
    }).catch(function () { cb(null); });
  }
  function dang(cb) {
    lop(function (k, b) {
      if (!k || !b) return cb(null); var ma = k.replace(/^GRF/, '').replace(/^TYNI/, 'TINY').replace(/\d+$/, '');
      var tim = function () { for (var d = b, v; d > 0; d--) if ((v = window.PKHOC[fnv(ma + '|' + d)])) return cb(v); cb(null); };
      if (window.PKHOC) return tim(); var s = document.createElement('script'); s.src = GOC + 'hoc.js?b=' + new Date().toISOString().slice(0, 10); s.onload = tim; document.head.append(s);
    });
  }
  /* ---- bản đồ: đường uốn đi qua các topic, xếp lại theo bề rộng màn hình ---- */
  var M = $('.tp-map'), S = M ? [].slice.call(M.querySelectorAll('.tp-s')) : [], NS = 'http://www.w3.org/2000/svg', rong = 0;
  function banDo() {
    var W = M.clientWidth; if (W === rong) return; rong = W;
    var c = W >= 860 ? 5 : W >= 560 ? 4 : W >= 322 ? 3 : 2, cw = W / c, to = W >= 560, rh = to ? 178 : 152, H = rh * Math.ceil(S.length / c) + 36;
    var P = S.map(function (s, k) { var r = k / c | 0, x = r % 2 ? c - 1 - k % c : k % c; return [cw * (x + .5), rh * (r + .5) + (k % 2 ? 14 : -14) + 6]; }), d = 'M' + P[0];
    for (var k = 1; k < P.length; k++) { var a = P[k - 1], b = P[k], o = (b[0] > W / 2 ? 1 : -1) * cw * .56;
      d += k % c ? 'Q' + (a[0] + b[0]) / 2 + ' ' + ((a[1] + b[1]) / 2 + (k % 2 ? -26 : 26)) + ',' + b : 'C' + (a[0] + o) + ' ' + a[1] + ',' + (b[0] + o) + ' ' + b[1] + ',' + b; }
    var cu = M.querySelector('svg.tp-duong'); if (cu) cu.remove(); M.style.height = H + 'px';
    var g = document.createElementNS(NS, 'svg'), h = ''; g.setAttribute('class', 'tp-duong'); g.setAttribute('width', W); g.setAttribute('height', H); g.setAttribute('aria-hidden', 'true');
    for (k = 0; k < Math.round(W * H / 36000); k++) h += '<ellipse cx="' + (k * 211 + 60) % W + '" cy="' + (k * 137 + 40) % H + '" rx="' + (to ? 46 : 30) + '" ry="' + (to ? 19 : 13) + '" fill="#8fcf86"/>';
    [['#e2b978', to ? 46 : 34], ['#fff3cf', to ? 34 : 24], ['#e2b978', 4]].forEach(function (x, n) { h += '<path d="' + d + '" fill="none" stroke="' + x[0] + '" stroke-width="' + x[1] + '" stroke-linecap="round"' + (n === 2 ? ' stroke-dasharray="3 16"' : '') + '/>'; });
    g.innerHTML = h; M.prepend(g); M.classList.add('ve');
    S.forEach(function (s, k) { s.style.left = P[k][0] + 'px'; s.style.top = P[k][1] + 'px'; });
  }
  /* topic đã làm hết các số đang có: vòng xanh */
  function daLam() {
    var be = window.PKMon && PKMon.be(), B = be && (doc('pk-mon-boo') || {})[be] || {}, X = doc('pk-topic') || {}, goc = location.pathname.replace(/index\.html$/, '');
    S.forEach(function (s) {
      var so = s.dataset.so.split(',').filter(Boolean), xong = so.every(function (n) { var p = goc + s.getAttribute('href') + 'bai-' + n, g = p.replace(/^\/peekabooworksheets\//, ''); return B[p] || B[p + '/'] || B[g] || X[g] || X[p]; });
      s.classList.toggle('ok', so.length > 0 && xong);
    });
  }
  if (M) { banDo(); daLam(); addEventListener('resize', banDo); addEventListener('load', banDo); addEventListener('pageshow', daLam); try { localStorage.setItem('pk-topic-muc', M.dataset.muc); } catch (e) {} }
  var tab = $('.tp-muc .on'); if (tab) tab.parentNode.scrollLeft = tab.offsetLeft - (tab.parentNode.clientWidth - tab.offsetWidth) / 2;

  /* cambridge/topics/: mở bản đồ của mức bé đang học */
  var mo = $('[data-mo-muc]');
  if (mo) {
    var di = 0, sang = function (m) { if (di) return; di = 1; location.replace(GOC + m + '/'); }, truoc = localStorage.getItem('pk-topic-muc');
    if (!/^[k1-6]$/.test(truoc || '')) truoc = 'k';
    if (!doc('pka-hs')) sang(truoc); else { mo.firstChild.hidden = false; setTimeout(function () { sang(truoc); }, 6000); dang(function (v) { sang(v ? v.split('/')[0] : truoc); }); }
  }

  function nay() {
    var o = $('[data-topic-nay]'); if (!o && !M) return;
    dang(function (v) {
      if (M) {
        var cu = M.querySelector('.tp-boo'), a = v && v.split('/')[0] === M.dataset.muc && M.querySelector('a[href="' + v.split('/')[1] + '/"]');
        if (cu) { cu.parentNode.classList.remove('nay'); cu.remove(); }
        if (a) {
          var b = document.createElement('img'); b.className = 'tp-boo'; b.src = GOC + '../../theme/boo/road.png'; b.alt = 'Con đang học'; a.classList.add('nay'); a.append(b);
          var y = a.getBoundingClientRect(); if (y.bottom > innerHeight - 90) scrollTo({ top: scrollY + y.top - innerHeight / 2, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
        }
      }
      if (o) { o.hidden = !v; if (v) fetch(GOC + v + '/').then(function (r) { return r.text(); }).then(function (t) {
        var d = new DOMParser().parseFromString(t, 'text/html'), i = d.querySelector('.tp-ic'); o.href = GOC + v + '/';
        o.querySelector('b').textContent = d.querySelector('h1').textContent; o.querySelector('img').src = new URL(i.getAttribute('src'), GOC + v + '/').href;
      }).catch(function () { o.hidden = true; }); }
    });
  }
  window.PKTopic = { dang: dang };   /* vuon-boo/vuon.js: nút Làm bài theo cấp độ */
  nay(); document.addEventListener('pk:vao', nay);
})();
