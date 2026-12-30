/* 🔒 Nộp bài trước, xem đáp án và bài mẫu sau. lookup/lookup.js nạp file này trên mọi trang; giáo viên, văn phòng đã đăng nhập thì không áp dụng.
   - Bài viết: nút xem bài mẫu ẩn hẳn, chỉ hiện khi em đã nộp từ TOI_THIEU từ (hoặc đã gửi ảnh bài làm). Bài được giao thì nộp bằng nút "Gửi bài cho giáo viên" (viet.js, localStorage pkv),
     bài tự luyện thì nộp bằng khung Nộp bài dưới ô viết (localStorage pkn).
   - Speaking Cambridge: thu âm trước, nghe bài mẫu sau. Bài khác: phải bấm kiểm tra, nộp bài trước khi mở đáp án.
   - Lần đầu nộp dưới TOI_THIEU từ được nhớ ở localStorage pkv1; lần sau từ KHA từ thì viet.js báo cho giáo viên.
   Chỉ chặn cú bấm thật của người dùng (isTrusted), nên các script tự bấm để dựng lại bài vẫn chạy như cũ. */
(function () {
  if (window.PKNop) return;
  var TOI_THIEU = 10, KHA = 20, TA = 'textarea:not(#cA):not(#cB)';
  function doc(k) { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } }
  function ghi(k, o) { try { localStorage.setItem(k, JSON.stringify(o)); } catch (e) {} }
  function dem(s) { return (String(s || '').match(/\S+/g) || []).length; }
  /* mã của một ô viết; trang có nhiều ô không có id (thi cả đề Cambridge) thì thêm số thứ tự */
  function stt(ta) { return ta.id ? 0 : [].filter.call(document.querySelectorAll(TA), function (x) { return !x.id && !x.closest('.pka-box,.pkt-box,.pkt-pan'); }).indexOf(ta); }
  function key(ta) { var n = stt(ta); return location.pathname.replace(/index\.html$/, '') + (/^#\//.test(location.hash) ? location.hash : '') + (ta.id && ta.id !== 'wr' ? '|' + ta.id : n > 0 ? '|' + (n + 1) : ''); }
  function lan1(K) { return doc('pkv1')[K] || null; }
  function ghiLan1(K, tu) { var o = doc('pkv1'); if (o[K]) return; var d = new Date(), z = function (n) { return ('0' + n).slice(-2); }; o[K] = { tu: tu, at: z(d.getHours()) + ':' + z(d.getMinutes()) + ' ngày ' + d.getDate() + '/' + (d.getMonth() + 1) }; ghi('pkv1', o); }
  function daNop(ta) { var K = key(ta), r = doc('pkv')[K]; return !!(r && (r.anh || dem(r.txt) >= TOI_THIEU) || doc('pkn')[K]); }
  /* lần đầu quá ngắn, lần này viết khá: trả về lần đầu để báo */
  function nghi(K, tu) { var l = lan1(K); return l && tu >= KHA ? l : null; }
  function loiNhac(l, tu) { return 'Lần đầu em chỉ viết ' + l.tu + ' từ, lần này ' + tu + ' từ. Giáo viên sẽ thấy điều này và có thể hỏi lại em về bài viết.'; }
  window.PKNop = { key: key, stt: stt, dem: dem, ghiLan1: ghiLan1, nghi: nghi, loiNhac: loiNhac, TOI_THIEU: TOI_THIEU };

  var q = new URLSearchParams(location.search), staff = false;
  try { staff = !q.has('b') && !q.has('giao') && !sessionStorage.getItem('pka-assign') && !!(sessionStorage.getItem('pk-teacher') || sessionStorage.getItem('pk-office')); } catch (e) {}
  if (staff || /\/(office|tong|giaovien|lesson-plan|bai-viet|bao-diem|bai-cua-khoa)\//.test(location.pathname)) return;

  var MAU = /bài mẫu|model answer|sample (answer|conversation)|example sentences/i, DAP = /(hiện|xem) đáp án|show answers?\b|final review/i, NOP = /nộp|submit|kiểm tra|chấm|check|finish/i, AN = /^\W*(ẩn|hide)/i;
  var css = document.createElement('style'); css.textContent = '.pkn-kin{display:none!important}.pkn{box-sizing:border-box;margin:12px 0;padding:14px 16px;background:#FFF9E3;border:2px solid #F0A92C;border-radius:16px;font:700 17px/1.5 Nunito,system-ui,sans-serif;color:#22264A;text-align:left}.pkn p{margin:0}.pkn button{all:unset;box-sizing:border-box;cursor:pointer;margin-top:10px;background:#FFD204;color:#22264A;font-weight:800;border-radius:14px;padding:11px 20px;min-height:44px}.pkn button:focus-visible{outline:3px solid #32469D;outline-offset:2px}@media print{.pkn{display:none}}';
  document.head.appendChild(css);
  function khung(chu) { var o = document.createElement('div'), p = document.createElement('p'); o.className = 'pkn noprint'; o.setAttribute('role', 'status'); p.textContent = chu; o.append(p); o.noi = function (t) { p.textContent = t; }; return o; }
  var dangNhac = null;
  function nhac(b, o) { if (dangNhac) dangNhac.remove(); dangNhac = o; (b.closest('p,.btns,.ctrls,.row,.pfoot') || b).after(o); o.scrollIntoView({ block: 'nearest' }); }
  function chan(e) { e.preventDefault(); e.stopImmediatePropagation(); }

  /* ---------- bài viết ---------- */
  function oViet(b) {   /* ô viết đi với nút này: cùng khung trước, trang tĩnh thì tìm cả trang */
    var c = b.closest('.card,section'), t = c && c.querySelector(TA); if (t) return t;
    return document.getElementById('app') ? null : document.querySelector('main ' + TA + ',.page ' + TA);
  }
  function khungNop(ta, xong) {
    var duocGiao = !!ta.dataset.pkv, o = khung(duocGiao ? 'Em viết bài rồi bấm "Gửi bài cho giáo viên" trước nhé. Gửi xong là xem được bài mẫu.' : 'Em viết bài và bấm Nộp bài trước nhé. Nộp xong là xem được bài mẫu.');
    var n = document.createElement('button'); n.type = 'button'; n.textContent = duocGiao ? 'Tới ô viết bài' : 'Nộp bài'; o.append(n);
    n.onclick = function () {
      if (duocGiao) { ta.scrollIntoView({ block: 'center' }); ta.focus(); return; }
      var K = key(ta), tu = dem(ta.value);
      if (tu < TOI_THIEU) { if (tu) ghiLan1(K, tu); o.noi(tu ? 'Em mới viết ' + tu + ' từ. Em viết ít nhất ' + TOI_THIEU + ' từ rồi nộp lại nhé.' : 'Em chưa viết gì. Em viết bài vào ô trước nhé.'); ta.focus(); return; }
      var a = doc('pkn'); a[K] = Date.now(); ghi('pkn', a); var l = nghi(K, tu); o.xong = !!l; mo(); nutMau();
      if (l) { n.remove(); o.noi('Đã nộp bài. ' + loiNhac(l, tu).replace('Giáo viên sẽ thấy điều này và có thể hỏi lại em về bài viết.', 'Em nhớ tự viết bằng lời của mình nhé.')); if (!o.isConnected) ta.after(o); } else o.remove();
      if (xong) xong();
    };
    return o;
  }
  /* bài mẫu nằm sẵn trên trang (không có nút mở): che lại tới khi nộp */
  var kin = [];
  function che() {
    if (document.getElementById('app')) return; var ta = document.querySelector('main ' + TA + ',.page ' + TA); if (!ta || daNop(ta)) return;
    [].forEach.call(document.querySelectorAll('.model'), function (m) {
      if (m.closest('[hidden],.pkn-kin') || m.querySelector('input,button,select')) return; m.classList.add('pkn-kin');
      var o = khung('Bài mẫu sẽ hiện sau khi em nộp bài viết.'); m.before(o); kin.push([m, o, ta]);
    });
  }
  function mo() { kin = kin.filter(function (x) { if (!daNop(x[2])) return true; x[0].classList.remove('pkn-kin'); x[1].remove(); return false; }); }
  /* nút xem bài mẫu của bài viết: ẩn tới khi nộp; bài tự luyện thì đặt khung Nộp bài dưới ô viết */
  var hop = [];
  function nutMau() {
    var can = kin.map(function (x) { return x[2]; });
    [].forEach.call(document.querySelectorAll('button,summary'), function (b) {
      var t = b.textContent.trim(); if (!MAU.test(t) || t.length > 70 || b.closest('.pkn,.pkv,.pka-box,.sbar')) return;
      var noi = b.closest('.spq'); if (noi) { var ghiAm = [].some.call(noi.querySelectorAll('button'), function (x) { return /record|stop/i.test(x.textContent); }), kn = ghiAm && !noi.__ghi && !noi.querySelector('audio'); if (b.classList.contains('pkn-kin') !== kn) b.classList.toggle('pkn-kin', kn); return; }   /* speaking: thu âm xong mới thấy nút */
      var ta = oViet(b); if (!ta) return; var an = !daNop(ta), v = b.tagName === 'SUMMARY' ? b.parentNode : b;
      if (v.classList.contains('pkn-kin') !== an) v.classList.toggle('pkn-kin', an); if (an) can.push(ta);
    });
    hop = hop.filter(function (h) { if (h[1].isConnected && !h[0].dataset.pkv && !daNop(h[0])) return true; if (!h[1].xong) h[1].remove(); return false; });
    can.forEach(function (ta) { if (ta.dataset.pkv || giao || hop.some(function (h) { return h[0] === ta; })) return; var o = khungNop(ta); ta.after(o); hop.push([ta, o]); });
  }
  var giao = q.has('b') || q.has('giao'), hen = null; try { giao = giao || !!sessionStorage.getItem('pka-assign'); } catch (e) {}
  document.addEventListener('pkv:gui', function () { mo(); nutMau(); if (dangNhac) { dangNhac.remove(); dangNhac = null; } });

  /* ---------- bài khác: nút kiểm tra đã bấm trong khung nào ---------- */
  var O = 'input:not([type=hidden]):not([type=checkbox]):not([type=range]),select,textarea,[aria-pressed],.opt', nutNop = [];
  function vung(b) { var p = b.parentElement; while (p && p !== document.body && !p.querySelector(O)) p = p.parentElement; return p || document.body; }
  function chuaDien(v) { var a = [].filter.call(v.querySelectorAll('input:not([type]),input[type=text],select,textarea'), function (i) { return !i.closest('.pka-box,.pkn,.pkd') && !/tìm|search/i.test(i.placeholder || '') && i.getClientRects().length; }); return a.length ? [a.filter(function (i) { return String(i.value).trim(); }).length, a.length] : null; }
  function hien(b) { return b.isConnected && b.getClientRects().length > 0; }
  function daKiem(b) {
    var sc = b.closest('#pn') && document.getElementById('sc'); if (sc) { var cd = chuaDien(b.closest('#pn')); return !!sc.textContent.trim() && !(cd && cd[0] * 2 < cd[1]); }   /* trang công thức: đã chấm thì có dòng kết quả */
    for (var p = b; p; p = p.parentElement) if (p.__pkn) return true;
    return nutNop.some(function (n) { return !hien(n); });   /* trang tự vẽ lại sau khi nộp: nút nộp cũ đã mất */
  }
  /* PK.flow: nhớ lần nộp gần nhất em đã làm bao nhiêu câu */
  document.addEventListener('pk:score', function (e) {
    var d = e.detail || {}; if (!d.el || !d.items || !d.items.length || d.items.length !== d.total) return;
    try { d.el.__pkf = { lam: d.items.filter(function (i) { return i.ok || i.answered(); }).length, n: d.total }; } catch (x) {}
  });
  function luotLam(b) { for (var p = b; p; p = p.parentElement) if (p.__pkf) return p.__pkf; return null; }

  document.addEventListener('click', function (e) {
    if (!e.isTrusted || !e.target.closest) return; var b = e.target.closest('button,summary'); if (!b || b.closest('.pkn,.pkv,.pka-box')) return;
    var t = b.textContent.trim(); if (t.length > 70 || AN.test(t)) return;
    if (/^\W*(submit|nộp bài)/i.test(t)) { [].forEach.call(document.querySelectorAll('#app ' + TA), function (a) { var n = dem(a.value), K = key(a); if (a.dataset.pkv || !n) return; if (n < TOI_THIEU) ghiLan1(K, n); else { var g = doc('pkn'); g[K] = Date.now(); ghi('pkn', g); } }); setTimeout(nutMau, 0); }
    if (dangNhac && (DAP.test(t) || MAU.test(t) || NOP.test(t))) { dangNhac.remove(); dangNhac = null; }
    var bar = b.closest('.sbar');
    if (bar) {   /* có nút làm lại câu sai mà em mới làm chưa tới một nửa thì làm tiếp đã */
      if (!DAP.test(t) && !MAU.test(t)) { if (NOP.test(t)) { var k = chuaDien(bar.closest('.card,section') || document.body); bar.__pkf = k && { lam: k[0], n: k[1] }; } return; }
      var f = luotLam(bar), lai = [].some.call(bar.querySelectorAll('button'), function (x) { return x !== b && hien(x) && /làm lại câu|làm lại với|retry|redo/i.test(x.textContent); });
      if (f && lai && f.lam * 2 < f.n) { chan(e); nhac(b, khung('Em mới làm ' + f.lam + '/' + f.n + ' câu. Em làm thêm ở lần 2 rồi xem đáp án nhé.')); }
      return;
    }
    if (MAU.test(t)) {
      var noi = b.closest('.spq');
      if (noi) { if (!noi.querySelector('audio') && !noi.__ghi) { chan(e); nhac(b, khung('Em bấm Record và nói thử trước nhé. Nói xong là xem được câu trả lời mẫu.')); } return; }
      var ta = oViet(b); if (ta) { if (!daNop(ta)) { chan(e); nhac(b, khungNop(ta, function () { b.click(); })); } return; }
    } else if (!DAP.test(t)) {
      if (/record/i.test(t) && b.closest('.spq')) { var s = b.closest('.spq'); setTimeout(function () { if (!/stop/i.test(b.textContent)) s.__ghi = 1; nutMau(); }, 4000); }   /* máy không có micro vẫn xem được */
      if (NOP.test(t)) { var v = vung(b), c = chuaDien(v); if (!c || c[0] * 2 >= c[1]) { v.__pkn = 1; nutNop.push(b); } }
      return;
    }
    if (!daKiem(b)) { chan(e); nhac(b, khung('Em làm bài và bấm nộp hoặc kiểm tra trước nhé. Đáp án hiện sau khi em đã làm ít nhất một nửa.')); }
  }, true);

  /* phiếu in: không có ô làm bài trên web nên nút mở, in đáp án chỉ dành cho giáo viên */
  [].forEach.call(document.querySelectorAll('button'), function (b) { if (/hiện \/ ẩn đáp án|in kèm đáp án/i.test(b.textContent)) b.classList.add('pkn-kin'); });
  /* link "Sample answer" ở trang Day chỉ dành cho giáo viên */
  [].forEach.call(document.querySelectorAll('a.ws-res'), function (a) { if (MAU.test(a.textContent)) a.classList.add('pkn-kin'); });
  che(); nutMau();
  new MutationObserver(function () { if (!hen) hen = setTimeout(function () { hen = null; nutMau(); }, 120); }).observe(document.body, { childList: true, subtree: true });
})();
