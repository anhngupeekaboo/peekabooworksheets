/* 📄 Bài làm từng câu của bé, đọc ngay lúc bấm nộp để giáo viên, Văn phòng, Dashboard xem lại (office/be.js).
   PKBaiLam(el, tổng số câu, giai đoạn) → '[[câu hỏi, bé trả lời, 1 đúng | 0 sai, đáp án (chỉ bài Kids), hình câu hỏi, hình bé chọn]…]' hoặc ''.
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
  window.PKBaiLam = function (el, total, ct, items) {
    try {
      var L = window.SKLOG || [], K;
      if (ct) K = ct; else if (items && items[0] && items[0].phan && window.EX && EX.baiLam) K = EX.baiLam(items[0].phan, items);
      else if (window.SK) K = L.map(function (x) { var g = function (u) { return u ? new URL(u, location.href).pathname.replace(/^\/peekabooworksheets\//, '') : ''; }, r = [chu(x.text, 160), chu(x.pick, 120), x.ok ? 1 : 0, chu(x.ans, 120), g(x.img), g(x.pickImg)]; while (r[r.length - 1] === '') r.pop(); return r; });
      else {
        var r = el || document.body, c = tim(r); for (var i = 0; i < 4 && c.length < total && r.parentElement && r !== document.body; i++) { var p = tim(r.parentElement); if (p.length > total) { if (!c.length) c = p.filter(function (e) { return el.compareDocumentPosition(e) & 2; }).slice(-total); break; }   /* nhiều phần trong một khung: lấy các câu ngay trước thanh nộp bài của phần này */ r = r.parentElement; c = p; }
        K = c.map(mot);
      }
      K = K.slice(0, MAX); var s = JSON.stringify(K); while (s.length > 9000 && K.length) { K.pop(); s = JSON.stringify(K); } return K.length ? s : '';
    } catch (e) { return ''; }
  };
})();
