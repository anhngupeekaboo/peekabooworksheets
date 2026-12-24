/* ✍️ Bài viết của học sinh trong bài được giao: gửi nguyên bài cho giáo viên, xem lại bài đã chữa.
   assign.js nạp file này trên trang có ô viết; bai-viet/ (link giáo viên gửi) dùng chung phần vẽ bài chữa PKViet.bai.
   Mã bài lưu trên máy (localStorage pkv), Apps Script: bv_gui, bv_xem. */
(function () {
  var LSK = 'pkv', css = '.pkv{margin:12px 0;font:600 17px/1.55 Nunito,system-ui,sans-serif;color:#22264A}.pkv button{font:800 17px/1.2 Nunito,system-ui,sans-serif;border:0;border-radius:14px;padding:13px 20px;min-height:46px;cursor:pointer;background:#FFD204;color:#22264A}.pkv button:disabled{opacity:.6;cursor:default}' +
    '.pkv button:focus-visible{outline:3px solid #32469D;outline-offset:2px}.pkv .st{margin:8px 0 0;font-weight:800;color:#1f7a45}.pkv .st.x{color:#b3261e}.pkv .st:empty{display:none}' +
    '.pkv-bai{background:#fff;border:2px solid #F2E3A6;border-radius:20px;padding:16px 18px;margin:14px 0;font:600 17px/1.6 Nunito,system-ui,sans-serif;color:#22264A}.pkv-bai h3{margin:0 0 2px;font:800 21px/1.3 "Baloo 2",Nunito,sans-serif;color:#32469D}.pkv-bai small{color:#5B5F80;font-size:14.5px}' +
    '.pkv-tx{white-space:pre-wrap;overflow-wrap:anywhere;background:#FFFBEA;border-radius:14px;padding:12px 14px;margin:10px 0}.pkv-tx del{color:#b3261e;text-decoration-thickness:2px}.pkv-tx ins{color:#14663a;font-weight:800;text-decoration:none;background:#E3F5E8;border-radius:6px;padding:0 4px;margin-left:4px}' +
    '.pkv-bai ul{list-style:none;margin:10px 0;padding:0}.pkv-bai li{padding:7px 0;border-top:1px solid #F2E3A6}.pkv-bai li span{display:block;color:#4a4f70;font-size:15.5px}.pkv-nx{white-space:pre-wrap;overflow-wrap:anywhere;margin:10px 0 0}';
  var el = function (t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (x.slice(0, 2) === 'on') e[x] = a[x]; else e.setAttribute(x, a[x]); [].concat(k == null ? [] : k).forEach(function (c) { if (c != null) e.append(c); }); return e; };
  function addCss() { if (!document.getElementById('pkv-css')) document.head.append(el('style', { id: 'pkv-css' }, css)); }
  function luc(t) { var m = String(t).match(/^\d+-(\d+)-(\d+) (\d+:\d+)/); return m ? m[3] + ' ngày ' + +m[2] + '/' + +m[1] : t; }
  /* bài gốc kèm chỗ sửa: chữ sai gạch ngang, chữ đúng ngay bên cạnh */
  function chu(txt, loi) {
    var o = el('div', { class: 'pkv-tx', lang: 'en' }), p = 0;
    loi.slice().sort(function (a, b) { return a.i - b.i; }).forEach(function (x) {
      if (x.i < p || txt.substr(x.i, x.s.length) !== x.s) return;
      o.append(txt.slice(p, x.i), el('del', {}, x.s)); if (x.d) o.append(el('ins', {}, x.d)); p = x.i + x.s.length;
    });
    o.append(txt.slice(p)); return o;
  }
  function bai(x) {
    addCss(); var loi = x.loi || [], c = el('div', { class: 'pkv-bai' }, [el('h3', {}, 'Bài viết của em đã được chữa!'), el('small', {}, [x.ng, luc(x.xong)].filter(Boolean).join(', ')), chu(x.txt, loi)]);
    var g = loi.filter(function (l) { return l.g; });
    if (g.length) c.append(el('ul', {}, g.map(function (l) { return el('li', {}, [el('b', { lang: 'en' }, l.s + (l.d ? ' → ' + l.d : '')), el('span', {}, l.g)]); })));
    if (String(x.nx || '').trim()) c.append(el('p', { class: 'pkv-nx' }, [el('b', {}, 'Nhận xét: '), x.nx.trim()]));
    return c;
  }
  function post(u, b) { return fetch(u, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }); }
  window.PKViet = { bai: bai, chu: chu, luc: luc, post: post, css: addCss };

  var P = window.PKA; if (!P) return;   /* bai-viet/ và trang quản lý chỉ cần phần vẽ */
  function kho() { try { return JSON.parse(localStorage.getItem(LSK)) || {}; } catch (e) { return {}; } }
  function luu(k) { try { localStorage.setItem(LSK, JSON.stringify(k)); } catch (e) {} }
  function key(ta) { return location.pathname.replace(/index\.html$/, '') + (/^#\//.test(location.hash) ? location.hash : '') + (ta.id && ta.id !== 'wr' ? '|' + ta.id : ''); }
  function ma() { var a = new Uint8Array(28); crypto.getRandomValues(a); return Array.prototype.map.call(a, function (b) { return (b % 36).toString(36); }).join(''); }
  function de(ta) {
    var n = (ta.closest('section,.card') || ta.parentNode).cloneNode(true);
    n.querySelectorAll('textarea,button,input,select,script,style,nav,[hidden],.model,.pr-model,.lines,.wc,.pkv,.pkv-bai,.noprint').forEach(function (e) { e.remove(); });
    n.querySelectorAll('p,li,h2,h3,h4,div,br').forEach(function (e) { e.append('\n'); });
    return n.textContent.replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim().slice(0, 1500);
  }
  function gan(ta) {
    ta.dataset.pkv = '1'; addCss();
    var K = key(ta), rec = kho()[K] || null, b = el('button', { type: 'button' }), st = el('p', { class: 'st', role: 'status' }), box = el('div', { class: 'pkv' }, [b, st]), at = ta, A = P.A;
    var sau = at.nextElementSibling; while (sau && (sau.matches('.lines,.wc') || sau.querySelector('.wc,#wc,b') && sau.matches('p'))) { at = sau; sau = at.nextElementSibling; }
    at.after(box); if (!A) b.hidden = true;
    var val = function () { return ta.value.replace(/\r\n?/g, '\n').replace(/\s+$/, ''); }, dang = false;
    function noi(t, x) { st.className = 'st' + (x ? ' x' : ''); st.textContent = t; }
    function ve() {
      var moi = !rec || rec.txt !== val(); b.disabled = dang || !moi; b.textContent = dang ? 'Đang gửi…' : !rec ? 'Gửi bài cho giáo viên' : moi ? 'Gửi lại bài mới' : 'Đã gửi bài';
      if (rec && !moi && !rec.xong) noi('Đã gửi lúc ' + luc(rec.at) + (rec.lop ? '. Giáo viên sẽ sửa bài này trên lớp.' : '. Đợi giáo viên chữa bài nhé!'));
    }
    function gui() {
      var t = val(); if (dang || rec && rec.txt === t) return;
      if ((t.match(/\S+/g) || []).length < 5) { noi('Em viết thêm rồi gửi nhé, bài còn ngắn quá.', 1); ta.focus(); return; }
      if (t.length > 6000) { noi('Bài dài quá, em viết ngắn lại nhé.', 1); return; }
      P.ten(function (hs) {
        dang = true; ve(); noi('');
        var d = new Date(), z = function (n) { return ('0' + n).slice(-2); }, r = { id: ma(), at: d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes()), txt: t };
        post(A.u, { type: 'bv_gui', id: r.id, name: hs.name, nick: hs.nick, cls: A.c || '', gv: A.g || '', task: P.bai(), url: P.url(), de: de(ta), txt: t }).then(function (j) {
          dang = false; if (!j.ok) { ve(); noi(j.error || 'Chưa gửi được. Em bấm gửi lại nhé.', 1); return; }
          rec = r; var k = kho(); k[K] = r; luu(k); ve(); P.xong();
        }, function () { dang = false; ve(); noi('Chưa gửi được. Em kiểm tra mạng rồi bấm gửi lại nhé.', 1); });
      });
    }
    b.onclick = gui; ta.addEventListener('input', function () { noi(''); ve(); }); ve();
    if (rec) post(P.ep, { type: 'bv_xem', ids: [rec.id] }).then(function (j) {
      var x = (j.items || [])[0]; if (!x) return;
      if (x.xong) { rec.xong = 1; box.after(bai(x)); if (rec.txt === val()) noi(''); b.textContent = 'Đã chữa xong'; if (rec.txt === val()) noi('Em sửa lại bài ở ô trên rồi bấm gửi để giáo viên xem lần nữa nhé.'); }
      else if (x.lop) { rec.lop = 1; ve(); }
    }, function () {});
  }
  function tim() { document.querySelectorAll('textarea:not([data-pkv])').forEach(function (t) { if (!t.closest('.pka-box,.pkt-box,.pkt-pan') && !/^c[AB]$/.test(t.id)) gan(t); }); }
  tim(); var h = null; new MutationObserver(function () { if (!h) h = setTimeout(function () { h = null; tim(); }, 200); }).observe(document.body, { childList: true, subtree: true });
})();
