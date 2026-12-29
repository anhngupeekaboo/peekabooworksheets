/* 📄 Bài làm từng câu của bé, đọc ngay lúc bấm nộp để giáo viên, Văn phòng, Dashboard xem lại (office/be.js).
   PKBaiLam(el, tổng số câu, giai đoạn) → '[[câu hỏi, bé trả lời, 1 đúng | 0 sai, đáp án, hình câu hỏi, hình bé chọn, lời giải thích của câu sai]…]' hoặc ''.
   Cambridge: EX.baiLam (cambridge/assets/nhanxet.js). Bài Kids: window.SKLOG. Các bài còn lại: mọi khung chấm bài đều gắn lớp ok / bad vào từng câu, đọc trên trang trước khi bé bấm Retry.
   Không gửi tên hay thông tin nào khác của bé. */
(function () {
  var CAU = '.ok,.bad,.g-ok,.g-bad,.g-cok,.g-cbad', BO = '.mark,.pill,.pka-bar,.pka-rem,.cel,.sbar,.scores,.opt,.flres,b.ok,span.ok', MAX = 80;
  function chu(s, n) { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function anh(e) { var i = e && (e.tagName === 'IMG' ? e : e.querySelector('img')); if (!i) return ''; try { var u = new URL(i.getAttribute('src'), location.href); return u.origin === location.origin ? u.pathname.replace(/^\/peekabooworksheets\//, '') : ''; } catch (x) { return ''; } }
  function sai(e) { return e.classList.contains('bad') || e.classList.contains('g-bad') || e.classList.contains('g-cbad'); }
  function gia(i) { return i.tagName === 'SELECT' ? (i.selectedIndex >= 0 && i.value !== '' ? i.options[i.selectedIndex].text : '') : i.value; }
  /* chữ của khung e, ô đang xét thành ____, ô khác thành … */
  function hoi(e, o) {
    var t = '', di = function (n) {
      if (n === o) { t += ' ____ '; return; } if (n.nodeType === 3) { t += n.data; return; } if (n.nodeType !== 1) return;
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(n.tagName)) { t += ' … '; return; } if (/^(BUTTON|SCRIPT|STYLE|AUDIO|SVG|svg|RT)$/.test(n.tagName) || n.hidden || n.matches('.qn,.mark,.fb,.opts,.sbar,.ex')) return;
      var khoi = /^(DIV|P|LI|TR|TD|BR|H\d)$/.test(n.tagName); if (khoi) t += ' '; [].forEach.call(n.childNodes, di); if (khoi) t += ' ';
    }; di(e); t = t.replace(/\s+/g, ' ').trim();
    var a = t.indexOf('____'); if (a >= 0 && t.length > 150) { var x = Math.max(0, a - 80), y = Math.min(t.length, a + 65); t = (x ? '…' : '') + t.slice(x, y) + (y < t.length ? '…' : ''); } return chu(t, 160);
  }
  /* nút chọn: "C" + "Lucrezia" → "C. Lucrezia" */
  function nut(x) { var d = x.firstElementChild, a = d && chu(d.textContent, 9), b = chu(x.textContent, 200); return a && /^[A-H]$/.test(a) && b.length > 1 && b.indexOf(a) === 0 ? a + '. ' + b.slice(1).trim() : b; }
  function mot(e) {
    var q = '', a = '', pa = '', pq = '';
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)) {
      a = gia(e); var c = e.parentElement; for (var i = 0; i < 5 && c && c !== document.body; i++, c = c.parentElement) { q = hoi(c, e); if (q.replace(/[_….\s\d]/g, '').length > 5) break; } pq = q.replace(/[_….\s\d]/g, '').length > 2 ? '' : anh(c);
    } else {
      var I = [].filter.call(e.querySelectorAll('input:not([type=radio]):not([type=checkbox]),textarea,select'), function (x) { return x.type !== 'hidden'; }), P = [].slice.call(e.querySelectorAll('[aria-pressed=true],[aria-checked=true],input:checked,.sel,.on,.picked'));
      P = P.filter(function (x) { return !P.some(function (y) { return y !== x && y.contains(x); }); });
      if (I.length) { a = I.map(gia).join(I.length > 3 && I.every(function (x) { return x.maxLength === 1; }) ? '' : ' / '); q = hoi(e, I.length === 1 ? I[0] : null); }
      else if (P.length) { a = P.map(function (x) { return x.matches('input') ? chu((x.closest('label') || x.parentElement).textContent, 120) : nut(x); }).join(' / '); pa = chu(a, 9) ? '' : anh(P[0]); var qt = e.querySelector('.qt,.ow-q,.g-q'); q = hoi(qt || e, null); }
      else { q = hoi(e, null) || chu(e.textContent, 160); }
      q = q.replace(/^\d+\s*[.)]?\s+(?=\S)/, ''); if (q.length < 4) pq = anh(e);
    }
    var ra = [q, chu(a, 120), sai(e) ? 0 : 1, '', pq, pa]; while (ra[ra.length - 1] === '') ra.pop(); return ra;
  }
  function tim(r) { var L = [].filter.call(r.querySelectorAll(CAU), function (e) { return !e.matches(BO) && !e.closest('.pka-bar,.pka-rem,.pka-bg,.cel,.sbar,.scores'); }); return L.filter(function (e) { for (var p = e.parentElement; p && p !== r; p = p.parentElement) if (L.indexOf(p) >= 0) return false; return true; }); }
  /* Lời giải của câu sai: lấy đúng những gì bài hiện ra ở Final Review. Mở lời giải của từng câu, đọc phần vừa hiện, rồi trả trang về y như cũ
     (tất cả trong một nhịp nên bé không thấy gì trên màn hình). K: các dòng của PKBaiLam; items: các câu của PK.flow; c: khung của từng dòng, bỏ trống khi K và items cùng thứ tự. */
  function mucCua(el) {
    var b = el && el.querySelector && el.querySelector('.sbar .btn'), F = Array.prototype.filter, got = null; if (!b || !b.onclick) return null;
    Array.prototype.filter = function () { got = this; throw 0; }; try { b.onclick(); } catch (e) {} finally { Array.prototype.filter = F; }   /* câu lệnh đầu của nút Nộp bài là items.filter(…) */
    return got && got.length && got[0] && got[0].reveal ? got : null;
  }
  function doc(e) { var t = ''; (function di(n) { if (n.nodeType === 3) { t += n.data; return; } if (n.nodeType !== 1 || /^(BUTTON|SCRIPT|STYLE|AUDIO)$/.test(n.tagName)) return; var k = /^(BR|DIV|P|LI|TR|TD)$/.test(n.tagName); if (k) t += ' '; [].forEach.call(n.childNodes, di); if (k) t += ' '; })(e); return chu(t, 900); }
  function gon(t) { t = t.replace(/🎧\s*Listen again(:\s*question \d+)?/gi, ' ').replace(/\s+/g, ' ').replace(/^[\s.·–💡-]+/u, '').replace(/^(Câu |Question )?\d+\s*\.\s*–\s*/, '').trim(); if (t.length > 260) { var i = t.indexOf('📚'); if (i > 20) t = t.slice(0, i).trim(); } return chu(t, 260); }
  function moGiai(it) {
    var ob = new MutationObserver(function () {}), I = [].slice.call(document.querySelectorAll('input,textarea,select')), v = I.map(function (x) { return x.value; }), sua = [], an = '', gi = '', R = [], TT = [];
    ob.observe(document.body, { attributes: true, attributeOldValue: true, characterData: true, characterDataOldValue: true, childList: true, subtree: true });
    try {
      it.reveal(); R = ob.takeRecords(); var hien = [];
      R.forEach(function (r) {
        var t = r.target; if (r.type === 'attributes') { TT.push(t); if (r.attributeName === 'hidden' && !t.hidden) hien.push(t); else if (r.attributeName === 'class' && /\bright\b/.test(t.className) && !/\bright\b/.test(r.oldValue || '')) an = an || nut(t); }
        else { TT.push(t); [].forEach.call(r.addedNodes, function (n) { if (n.nodeType === 1) hien.push(n); else if (n.nodeType === 3 && t.nodeType === 1) hien.push(t); }); }
      });
      hien = hien.filter(function (e, i) { return document.contains(e) && !e.closest('[hidden],.sbar,.hint,button') && hien.indexOf(e) === i && !hien.some(function (o) { return o !== e && o.contains(e); }); });
      var chuAn = ''; hien.forEach(function (e) {
        if (e.matches('.ans')) { chuAn = chuAn || doc(e); return; }
        var k = e.querySelector('.k'), t = doc(e); if (k) { var kt = doc(k); t = t.replace(kt, ''); chuAn = chuAn || kt; } if (t.replace(/[^\wÀ-ỹ]/g, '').length > 1) gi += ' ' + t;
      });
      I.forEach(function (x, i) { if (x.value !== v[i]) { if (!chuAn && !v[i]) chuAn = x.tagName === 'SELECT' ? gia(x) : x.value; sua.push([x, v[i]]); } });
      an = chuAn || an;
    } catch (e) {}
    R = R.concat(ob.takeRecords());
    for (var i = R.length - 1; i >= 0; i--) { var r = R[i], t = r.target; if (r.type === 'attributes') { if (r.oldValue === null) t.removeAttribute(r.attributeName); else t.setAttribute(r.attributeName, r.oldValue); } else if (r.type === 'characterData') t.data = r.oldValue; else { [].forEach.call(r.addedNodes, function (n) { if (n.parentNode === t) t.removeChild(n); }); [].forEach.call(r.removedNodes, function (n) { t.insertBefore(n, r.nextSibling && r.nextSibling.parentNode === t ? r.nextSibling : null); }); } }
    sua.forEach(function (x) { x[0].value = x[1]; }); ob.disconnect();
    var m = !an && gi.match(/^\s*(?:Đáp án|Answer)[^:]{0,12}:\s*([^.\n]{1,80})\.?\s*/i); if (m) { an = m[1]; gi = gi.slice(m[0].length); }
    return { an: chu(an.replace(/^[✔✓→\s]*((Đáp án|Answer|Key)[^:]{0,12}:)?\s*/i, ''), 120), gi: gon(gi), el: TT };
  }
  window.PKGiai = function (K, items, c) {
    try {
      items = items || []; if (!items.length || !K.length || typeof MutationObserver === 'undefined') return K; var x = window.scrollX, y = window.scrollY;
      items.forEach(function (it, i) {
        if (!it.reveal || (it.ok != null && !c ? K[i] && K[i][2] : it.ok)) return; var g = moGiai(it), j = i;
        if (c) { var L = c.map(function (e, n) { return n; }).filter(function (n) { return g.el.some(function (t) { return t.nodeType === 1 && (c[n] === t || c[n].contains(t)); }); }); j = L.indexOf(i) >= 0 ? i : L.length ? L[0] : items.length === K.length ? i : -1; }
        var r = K[j]; if (!r || r[2]) return; while (r.length < 7) r.push(''); if (g.an && !r[3]) r[3] = g.an; if (g.gi) r[6] = g.gi; while (r[r.length - 1] === '') r.pop();
      }); if (window.scrollY !== y) window.scrollTo(x, y);
    } catch (e) {} return K;
  };
  window.PKBaiLam = function (el, total, ct, items) {
    try {
      var L = window.SKLOG || [], K;
      if (ct) K = ct; else if (items && items[0] && items[0].phan && window.EX && EX.baiLam) K = PKGiai(EX.baiLam(items[0].phan, items), items);
      else if (window.SK) K = L.map(function (x) { var g = function (u) { return u ? new URL(u, location.href).pathname.replace(/^\/peekabooworksheets\//, '') : ''; }, r = [chu(x.text, 160), chu(x.pick, 120), x.ok ? 1 : 0, chu(x.ans, 120), g(x.img), g(x.pickImg)]; while (r[r.length - 1] === '') r.pop(); return r; });
      else {
        var r = el || document.body, c = tim(r); for (var i = 0; i < 4 && c.length < total && r.parentElement && r !== document.body; i++) { var p = tim(r.parentElement); if (p.length > total) { if (!c.length) c = p.filter(function (e) { return el.compareDocumentPosition(e) & 2; }).slice(-total); break; }   /* nhiều phần trong một khung: lấy các câu ngay trước thanh nộp bài của phần này */ r = r.parentElement; c = p; }
        K = c.map(mot); PKGiai(K, mucCua(el), c);
      }
      K = K.slice(0, MAX); var s = JSON.stringify(K); [170, 90, 0].forEach(function (n) { if (s.length > 9000) { K.forEach(function (r) { if (r[6]) { r[6] = n ? chu(r[6], n) : ''; if (!n) r.length = 6; } }); s = JSON.stringify(K); } }); while (s.length > 9000 && K.length) { K.pop(); s = JSON.stringify(K); } return K.length ? s : '';
    } catch (e) { return ''; }
  };
})();
