/* 📚 Bài của khoá: học sinh thấy các Day từ đầu khoá đến buổi lớp đang học, bài nào chưa làm, đã làm mấy điểm, đã đạt từ 90%.
   Buổi của lớp: Apps Script ?list=1. Danh sách Day: office/days.json. Lộ trình cũ (-2026, -24) của lớp: PKC.road trong giaovien/cls.js.
   Điểm từng bài: gr trên hệ thống (assign/mon-boo.js, 10 = từ 95%), và pka-prog trên máy cho bài không chấm điểm.
   Khoá cũ (khai giảng trước 29/12/2026) đã làm worksheets ở link khác nên không ghi "Chưa làm", chỉ ghi "Bấm vào làm", không đếm bài còn thiếu.
   Bấm vào một Day thì mở như link cô giao (?b=…, thêm bu=1): kết quả gửi về cô, đủ điều kiện thì có một lượt quay cho cả Day. bu=2: Day đã đạt điểm tối đa, làm lại không xin lượt nữa (Apps Script cũng chặn). */
(function () {
  var $ = function (i) { return document.getElementById(i); }, app = $('app'), EP = window.PKA_ENDPOINT || 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec', GV = ['Ms. Trang', 'Ms. Phương Anh', 'Ms. Trâm', 'Ms. Lan', 'Ms. Nguyệt', 'Ms. Phương', 'Ms. Giang'];
  var loc = 0, lan = 0, D = null, lop = null;
  function chu(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function gon(s) { return String(s || '').split('·')[0].toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function enc(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function tb(anh, t, nut) { app.innerHTML = '<div class="tb"><img src="../theme/boo/' + anh + '.png" alt=""><p>' + t + '</p>' + (nut ? '<button type="button" id="nt">' + nut[0] + '</button>' : '') + '</div>'; if (nut) $('nt').onclick = nut[1]; }
  function cho() { return new Promise(function (ok) { var n = 0, t = setInterval(function () { if (window.PKMon && window.PKC || ++n > 80) { clearInterval(t); ok(); } }, 100); if (!window.PKMon) { var s = document.createElement('script'); s.src = '../assign/mon-boo.js?v=13'; document.head.append(s); } }); }
  /* cấp độ của lớp → tên lộ trình trong days.json */
  function lo(c) { var s = String(c.lop).toUpperCase().replace(/^\s*BỔ TRỢ\s+/, '').replace(/(\b[A-D])\d+\b.*$/, '$1').trim().toLowerCase().replace(/\s+/g, '-'), r = window.PKC ? PKC.road(c) : ''; return D[s + r] ? s + r : D[s] ? s : D['grf-' + s] ? 'grf-' + s : ''; }
  function lopCua(cls) {
    return fetch(EP + '?list=1').then(function (r) { return r.json(); }).then(function (j) {
      var k = gon(cls), L = j.classes || [], x = [k, 'GRF' + k, k.replace(/^GRF/, '')].map(function (y) { return L.filter(function (c) { return gon(c.lop) === y; })[0]; }).filter(Boolean)[0], M = get('pk-khoa-lop') || {};
      if (x) { x = { lop: x.lop, gv: x.gv, buoi: +x.buoi || 0 }; M[k] = x; try { localStorage.setItem('pk-khoa-lop', JSON.stringify(M)); } catch (e) {} return x; }
      return M[k] || null;   /* lớp đã kết khoá: dùng lần thấy gần nhất trên máy này */
    });
  }
  function ds() {
    var k = lo(lop), be = PKMon.be(), B = (get('pk-mon-boo') || {})[be] || {}, KB = Object.keys(B), goc = '/peekabooworksheets/', P = {};
    for (var i = 0; i < localStorage.length; i++) { var n = localStorage.key(i); if (n.indexOf('pka-prog:') === 0 && gon(n.split('|')[1]) === gon(lop.lop)) { var m = get(n) || {}; for (var q in m) if (m[q]) P[q.replace(/index\.html$/, '')] = 1; } }
    var diem = function (p) { var o = 0; KB.forEach(function (x) { var y = x.charAt(0) === '/' ? x : goc + x; if (!/\/cao$/.test(x) && (y === p || y.indexOf(p) === 0 && /[#?i\/]/.test(y.charAt(p.length)) || y + '/' === p)) o = Math.max(o, B[x]); }); return o; };
    return (D[k] || []).filter(function (d) { return parseInt(d.d, 10) <= lop.buoi; }).map(function (d) {
      var p = d.p || 'kids/' + k + '/day' + d.d + '/', so = d.ex.map(function (e, i) { var m = e.match(/^Exercise (\d+)/); return m ? +m[1] : i + 1; }), lech = /^superkids\/b/.test(p) ? 1 : 0;
      var ex = d.ex.map(function (e, i) { var u = goc + p + 'bai-' + (so[i] - lech) + '/', g = diem(u); return { t: e.replace(/^Exercise \d+\s*[–-]\s*/, ''), g: g, x: g > 0 || !!P[u] }; });
      return { p: p, d: d.d, t: d.t, ex: ex, xong: ex.filter(function (x) { return x.x; }).length, het: ex.every(function (x) { return x.x; }), dat: ex.every(function (x) { return x.x && (!x.g || x.g >= 9); }), day: ex.every(function (x) { return x.g >= 10 || !x.g && x.x; }) && ex.some(function (x) { return x.g; }) };
    }).reverse();
  }
  /* bài cô giao trong 45 ngày: chưa xong trước, xong rồi thì gom một dòng (assign/bai-giao.js) */
  function giao() {
    var L = window.PKGiao && PKGiao.ds || [], C = L.filter(function (x) { return !x.xong; }), X = L.length - C.length, d = function (t) { t = new Date(t); return t.getDate() + '/' + (t.getMonth() + 1); }; if (!L.length) return '';
    return '<section class="giao"><h2>Bài cô giao</h2>' + (C.length ? C.map(function (x) { return '<a data-g="1" href="' + chu(x.href) + '"><span><b>' + chu(x.t) + '</b><small>' + (x.lai ? 'Cô giao riêng cho con ' : 'Giao ') + d(x.at) + (x.han ? ', hạn ' + d(x.han + 'T12:00') : '') + (x.n > 1 ? ', đã làm ' + x.x + '/' + x.n + ' bài' : '') + '</small></span><i>' + (x.x ? 'Làm tiếp' : 'Làm bài') + '</i></a>'; }).join('') : '<p>Con làm xong hết bài cô giao rồi. Giỏi quá!</p>') + (C.length && X ? '<p>Con đã làm xong ' + X + ' bài khác cô giao.</p>' : '') + '</section>';
  }
  function ve() {
    var L = ds(), h = get('pka-hs'), ex = L.reduce(function (a, d) { return a + d.ex.length; }, 0), xg = L.reduce(function (a, d) { return a + d.xong; }, 0), con = L.filter(function (d) { return !d.het; }).length, moi = gon(get('pk-khoa-moi')) === gon(lop.lop), V = loc && moi ? L.filter(function (d) { return !d.het; }) : L;
    if (!L.length) return tb('cute', lop.buoi ? 'Lớp ' + chu(lop.lop) + ' chưa có bài online. Con làm TOPICS hoặc bài Cambridge nhé.' : 'Lớp ' + chu(lop.lop) + ' chưa bắt đầu buổi nào. Con quay lại sau buổi học đầu tiên nhé.');
    app.innerHTML = '<div class="dau"><div class="b"><img src="../theme/boo/' + (con || !moi ? 'read' : 'stars') + '.png" alt=""></div><div style="flex:1"><h1>Bài của khoá</h1><p><b>' + chu(h.nick || h.name) + '</b>, lớp ' + chu(lop.lop) + ', đang ở Day ' + lop.buoi + '</p>' + (moi ? '<div class="tien"><i style="width:' + Math.round(xg / ex * 100) + '%"></i></div>' : '') + '<p>' + (!moi ? 'Con bấm vào Day muốn làm để lấy điểm cho Boo nhé.' : con ? 'Con đã làm ' + xg + '/' + ex + ' bài. Còn ' + con + ' Day chưa xong.' : 'Con đã làm hết bài của khoá. Giỏi quá!') + '</p></div></div>' +
      giao() + '<div id="sai"></div>' + (moi ? '<div class="loc"><button type="button" aria-pressed="' + !loc + '">Tất cả (' + L.length + ')</button><button type="button" aria-pressed="' + !!loc + '">Chưa xong (' + con + ')</button></div>' : '') + '<div id="ds">' + V.map(function (d) {
        var a = d.t.split('·'), ten = a.shift().trim(), cd = a.join('·').trim();
        return '<section class="day' + (d.het ? ' x' : '') + '"><div><h2>' + chu(ten) + '</h2>' + (cd ? '<p class="cd">' + chu(cd) + '</p>' : '') + '</div><ul>' + d.ex.map(function (x) { return '<li class="' + (!x.x && !moi ? 'm' : x.x ? !x.g || x.g >= 9 ? 'r' : 'd' : '') + '"><span>' + chu(x.t) + '</span><b>' + (!x.x ? moi ? 'Chưa làm' : 'Bấm vào làm' : !x.g ? 'Đã làm' : x.g >= 9 ? '★ ' + x.g + '/10' : x.g + '/10') + '</b></li>'; }).join('') + '</ul><a data-p="' + chu(d.p) + '" href="../' + chu(d.p) + '?b=' + enc([lop.lop, GV.indexOf(lop.gv) >= 0 ? GV.indexOf(lop.gv) : lop.gv]) + '&bu=' + (d.day ? 2 : 1) + '">' + (d.het ? 'Làm lại' : d.xong && moi ? 'Làm tiếp ' + (d.ex.length - d.xong) + ' bài' : 'Làm bài') + '</a></section>';
      }).join('') + '</div>';
    if (window.PKSai) PKSai.ve($('sai'));
    [].forEach.call(app.querySelectorAll('.loc button'), function (b, i) { b.onclick = function () { loc = i; ve(); }; });
    [].forEach.call(app.querySelectorAll('a[data-g]'), function (a) { a.onclick = function () { PKGiao.mo(a.href); }; });
    /* bé đã chọn tên ở bảng chào: trang Day không hỏi lại tên */
    $('ds').onclick = function (e) { var a = e.target.closest('a[data-p]'), li = e.target.closest('li'); if (li) return li.closest('.day').querySelector('a').click(); if (!a) return; var h = get('pka-hs'); try { sessionStorage.setItem('pka-okname', JSON.stringify(new URL(a.href).pathname + '|' + lop.lop)); localStorage.setItem('pka-student', JSON.stringify({ name: h.name, nick: h.nick || h.name, given: h.name, picked: 1 })); } catch (x) {} };
  }
  function mo() {
    var h = get('pka-hs'), L = ++lan;
    if (!h || !h.name || !h.cls) return tb('wow', 'Trang này dành cho học sinh Peekaboo. Con chọn lớp và tên của con nhé.', ['Chọn tên của con', function () { try { localStorage.removeItem('pka-khach'); } catch (e) {} if (window.PKVaoMo) PKVaoMo(); else location.reload(); }]);
    Promise.all([lopCua(h.cls), D || fetch('../office/days.json').then(function (r) { return r.json(); }), cho()]).then(function (x) {
      if (L !== lan) return; lop = x[0]; D = x[1]; if (!lop) return tb('thinking', 'Boo chưa thấy lịch học của lớp ' + chu(h.cls) + '. Con nhắn cô giúp nhé.', ['Thử lại', mo]); ve();
    }).catch(function () { if (L === lan) tb('cry', 'Mạng đang chậm. Con thử lại nhé.', ['Thử lại', mo]); });
  }
  document.addEventListener('pk:loi', function () { if ($('sai')) PKSai.ve($('sai')); });
  mo(); document.addEventListener('pk:vao', mo); document.addEventListener('pk:giao', function () { if (lop && D) ve(); }); document.addEventListener('pk:mon', function () { if (lop && D) ve(); }); addEventListener('pageshow', function (e) { if (e.persisted && lop) ve(); });
})();
