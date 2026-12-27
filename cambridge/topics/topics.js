/* Khu TOPICS: món ăn của Boo trong ô số, ô đã làm màu xanh, và topic lớp của bé đang học lên đầu.
   Dùng ở trang chủ (#topics), trang từng mức và trang ô số của một topic. hoc.js: mã buổi học → topic. */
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
  function nay() {
    var o = $('[data-topic-nay]'), g = $('.tp-grid[data-muc]'); if (!o && !g) return;
    dang(function (v) {
      if (g && v && v.split('/')[0] === g.dataset.muc) { var a = g.querySelector('a[href="' + v.split('/')[1] + '/"]'); if (a && !a.classList.contains('nay')) { a.classList.add('nay'); a.insertAdjacentHTML('beforeend', '<small>Con đang học</small>'); g.prepend(a); } }
      if (o) { o.hidden = !v; if (v) fetch(GOC + v + '/').then(function (r) { return r.text(); }).then(function (t) {
        var d = new DOMParser().parseFromString(t, 'text/html'), i = d.querySelector('.tp-ic'); o.href = GOC + v + '/';
        o.querySelector('b').textContent = d.querySelector('h1').textContent; o.querySelector('img').src = new URL(i.getAttribute('src'), GOC + v + '/').href;
      }).catch(function () { o.hidden = true; }); }
    });
  }
  nay(); document.addEventListener('pk:vao', nay);
})();
