/* 📌 Bài cô giao tự hiện trên trang của bé (nạp từ vao-web.js khi máy có tên học sinh): Apps Script hs_bai trả worksheets đã giao cho lớp và bài Cambridge đã giao cho bé.
   Mỗi bài được ghi vào pka-my như khi bé mở link cô gửi, nên gr, lượt quay, Boo đói, "Bài của con" chạy y như cũ trên mọi máy. Bài đã làm ở máy khác thì đánh dấu theo gr trên hệ thống.
   pk-khoa-moi: tên lớp nếu khoá khai giảng từ 29/12/2026 (Apps Script KHOA_MOI).
   PKGiao.ds: [{ t, u, href, at, gv, han, n, x: số bài đã làm, xong, thi }], sự kiện pk:giao khi có danh sách. */
(function () {
  if (window.PKGiao) return;
  var EP = window.PKA_ENDPOINT || 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec', goc = '/peekabooworksheets/', GV = ['Ms. Trang', 'Ms. Phương Anh', 'Ms. Trâm', 'Ms. Lan', 'Ms. Nguyệt', 'Ms. Phương', 'Ms. Giang'], ROOT = document.currentScript.src.replace(/assign\/[^\/]*$/, ''), D = null, lan = 0;
  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function gon(s) { return String(s || '').split('·')[0].toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function enc(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  /* mã bài trong gr: /peekabooworksheets/ket-a-day1-2/bai-1/ hoặc ket#/t/l1/p/b1 */
  function lam(p, B) { var ten = p.split('#')[0].split('/').filter(Boolean).pop(), h = p.split('#')[1]; for (var k in B) { if (/\/cao$/.test(k)) continue; if (h ? k === ten + '#' + h || k.indexOf(ten + '#' + h + '/') === 0 : (k.charAt(0) === '/' ? k : goc + k).replace(/index\.html$/, '').indexOf(p) === 0) return 1; } return 0; }
  /* các bài trong một Day: đọc link bai-N trên trang Day (giống lessonLinks của assign.js), nhớ trong phiên */
  function cacBai(u) {
    if (/#/.test(u) || /\/bai-\d+\/$/.test(u)) return Promise.resolve([goc + u]); var K = 'pk-day:' + u, c = null; try { c = JSON.parse(sessionStorage.getItem(K)); } catch (e) {} if (c) return Promise.resolve(c);
    return fetch(ROOT + u).then(function (r) { return r.ok ? r.text() : ''; }).then(function (t) {
      var d = new DOMParser().parseFromString(t, 'text/html'), A = d.querySelectorAll('a.ls[href]'), L = []; if (!A.length) A = [].filter.call(d.querySelectorAll('a[href]'), function (a) { return /^(\.\/)?bai-\d+\/?(index\.html)?$/.test(a.getAttribute('href')); });
      [].forEach.call(A, function (a) { var p = new URL(a.getAttribute('href'), location.origin + goc + u).pathname.replace(/index\.html$/, ''); if (L.indexOf(p) < 0) L.push(p); });
      if (!L.length) L = [goc + u]; try { sessionStorage.setItem(K, JSON.stringify(L)); } catch (e) {} return L;
    });
  }
  function ghep(lop, bai) {
    var be = window.PKMon && PKMon.be(), B = (get('pk-mon-boo') || {})[be] || {}, M = get('pka-my') || [], ten = String(be || '').toLowerCase(), doi = 0;
    var ds = bai.map(function (x) {
      var thi = /^cambridge\/|^ielts/.test(x.u), gi = GV.indexOf(x.gv), p = x.u.split('#'), arr = [lop, gi >= 0 ? gi : x.gv]; if (thi) arr.push(x.t);
      var href = location.origin + goc + p[0] + '?b=' + enc(arr) + (x.lai ? '&bu=2' : '') + (p[1] ? '#' + p[1] : ''), r = goc + p[0].replace(/[^\/]*$/, ''), o = { t: x.t, u: x.u, href: href, at: x.at, gv: x.gv, han: x.han || '', thi: thi, n: x.l.length };
      if (x.lai) { o.lai = 1; o.n = 1; o.xong = !!x.xong; o.x = o.xong ? 1 : 0; return o; }   /* cô giao lại bài dưới 80%: xong khi bé nộp lại sau lúc giao (máy chủ wgNop_) */
      if (thi) { o.xong = !!x.xong || !!lam(goc + x.u, B); o.x = o.xong ? 1 : 0; return o; }
      var cu = M.filter(function (y) { return y.r === r && gon(y.c) === gon(lop); })[0]; if (!cu) { cu = { k: r + '|' + lop, r: r, c: lop, t: x.t, first: x.at, at: x.at, tu: x.at, href: href, n: x.l.length, l: x.l, ai: [ten] }; M.push(cu); doi = 1; } else if (cu.bu) { delete cu.bu; cu.tu = x.at; cu.href = href; doi = 1; }
      var K = 'pka-prog:' + r + '|' + cu.c, P = get(K) || {}, them = 0; x.l.forEach(function (q) { if (!P[q] && lam(q, B)) { P[q] = Date.now(); them = 1; } }); if (them) put(K, P);
      o.x = x.l.filter(function (q) { return P[q]; }).length; o.xong = o.x >= o.n; return o;
    });
    if (doi) put('pka-my', M.sort(function (a, b) { return (b.at || 0) - (a.at || 0); }).slice(0, 60)); return ds;
  }
  function tai() {
    var h = get('pka-hs'), L = ++lan; if (!h || !h.name || !h.cls) { PKGiao.ds = null; return; }
    fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'hs_bai', lop: h.cls, n: h.name, k: h.nick || '' }) }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.ok || L !== lan) return; return Promise.all(j.bai.map(function (x) { return cacBai(x.u).then(function (l) { x.l = l; return x; }); })).then(function (bai) { if (L !== lan) return; put('pk-khoa-moi', j.moi ? j.lop : ''); D = [j.lop, bai]; bao(); });
    }).catch(function () {});
  }
  function bao() { PKGiao.ds = ghep(D[0], D[1]); PKGiao.lop = D[0]; document.dispatchEvent(new CustomEvent('pk:giao')); }
  /* mở bài: bé đã chọn tên ở bảng chào nên trang bài không hỏi lại */
  function mo(href) { var h = get('pka-hs'); try { sessionStorage.setItem('pka-okname', JSON.stringify(new URL(href).pathname.replace(/[^\/]*$/, '') + '|' + PKGiao.lop)); put('pka-student', { name: h.name, nick: h.nick || h.name, given: h.name, picked: 1 }); } catch (e) {} }
  window.PKGiao = { ds: null, lop: '', tai: tai, mo: mo };
  var cho = 0, t = setInterval(function () { if (window.PKMon || ++cho > 60) { clearInterval(t); tai(); } }, 150);
  document.addEventListener('pk:vao', tai); document.addEventListener('pk:mon', function () { if (D) bao(); }); document.addEventListener('visibilitychange', function () { if (!document.hidden && Date.now() - (tai.luc || 0) > 12e4) { tai.luc = Date.now(); tai(); } }); tai.luc = Date.now();
})();
