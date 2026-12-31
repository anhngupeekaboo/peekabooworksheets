/* ✍️ Bài viết của học sinh trong bài được giao: gửi nguyên bài cho giáo viên, xem lại bài đã chữa.
   assign.js nạp file này trên trang có ô viết; bai-viet/ (link giáo viên gửi) dùng chung phần vẽ bài chữa PKViet.bai.
   Mã bài lưu trên máy (localStorage pkv), Apps Script: bv_gui, bv_xem. */
(function () {
  var GOC = document.currentScript.src, LSK = 'pkv', css = '.pkv{margin:12px 0;font:600 17px/1.55 Nunito,system-ui,sans-serif;color:#22264A}.pkv button{font:800 17px/1.2 Nunito,system-ui,sans-serif;border:0;border-radius:14px;padding:13px 20px;min-height:46px;cursor:pointer;background:#FFD204;color:#22264A}.pkv button:disabled{opacity:.6;cursor:default}' +
    '.pkv button:focus-visible{outline:3px solid #32469D;outline-offset:2px}.pkv .st{margin:8px 0 0;font-weight:800;color:#1f7a45}.pkv .st.x{color:#b3261e}.pkv .st:empty{display:none}' +
    '.pkv-bai{background:#fff;border:2px solid #F2E3A6;border-radius:20px;padding:16px 18px;margin:14px 0;font:600 17px/1.6 Nunito,system-ui,sans-serif;color:#22264A}.pkv-bai h3{margin:0 0 2px;font:800 21px/1.3 "Baloo 2",Nunito,sans-serif;color:#32469D}.pkv-bai small{color:#5B5F80;font-size:14.5px}' +
    '.pkv-tx{white-space:pre-wrap;overflow-wrap:anywhere;background:#FFFBEA;border-radius:14px;padding:12px 14px;margin:10px 0}.pkv-tx del{color:#b3261e;text-decoration-thickness:2px}.pkv-tx ins{color:#14663a;font-weight:800;text-decoration:none;background:#E3F5E8;border-radius:6px;padding:0 4px;margin-left:4px}' +
    '.pkv-bai ul{list-style:none;margin:10px 0;padding:0}.pkv-bai li{padding:7px 0;border-top:1px solid #F2E3A6}.pkv-bai li span{display:block;color:#4a4f70;font-size:15.5px}.pkv-a{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0 0}.pkv-a:empty{display:none}.pkv-a figure{margin:0;position:relative;width:112px}.pkv-a figure img{width:112px;height:112px;object-fit:cover;border:2px solid #F2E3A6;border-radius:14px;display:block;background:#fff}.pkv-a figure button{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:100%;text-align:center;font:800 14.5px/1.2 Nunito,sans-serif;color:#32469D;text-decoration:underline;padding:7px 0}.pkv-n{display:flex;flex-wrap:wrap;gap:10px}.pkv .pkv-pic{background:#fff;border:2px solid #32469D;color:#32469D}.pkv-to{display:block;width:100%;height:auto;border-radius:14px;border:2px solid #F2E3A6;margin:10px 0 0;background:#fff}.pkv-nx{white-space:pre-wrap;overflow-wrap:anywhere;margin:10px 0 0}' +
    '.pkv-an{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0;align-items:start}.pkv-an.mot{grid-template-columns:minmax(0,1fr)}.pkv-an img{display:block;width:100%;height:auto;border:2px solid #F2E3A6;border-radius:14px;background:#fff}.pkv-pl{border-collapse:collapse;width:100%;margin:8px 0;font-size:16px}.pkv-pl :is(th,td){border:1px solid #F2E3A6;padding:6px 8px;text-align:center}.pkv-pl th{background:#FFF9E3;font-weight:800}.pkv-de{white-space:pre-line;overflow-wrap:anywhere;margin:6px 0}.pkv-bai h4{margin:16px 0 2px;font:800 18px/1.3 "Baloo 2",Nunito,sans-serif;color:#32469D}.pkv-bai summary{cursor:pointer;font-weight:800;color:#32469D;padding:8px 0}.pkv-tx{font-size:18px;line-height:2}.pkv-tx mark{background:#FFE1DE;color:#b3261e;box-shadow:inset 0 -3px #d8402f;border-radius:5px;padding:2px 3px}.pkv-tx sup{font:800 12px/1 Nunito,sans-serif;color:#b3261e;margin-left:2px}.pkv-bai li b i{font-style:normal;color:#b3261e}.pkv-bai li b u{text-decoration:none;color:#14663a}';
  var el = function (t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (x.slice(0, 2) === 'on') e[x] = a[x]; else e.setAttribute(x, a[x]); [].concat(k == null ? [] : k).forEach(function (c) { if (c != null) e.append(c); }); return e; };
  function addCss() { if (!document.getElementById('pkv-css')) document.head.append(el('style', { id: 'pkv-css' }, css)); }
  function luc(t) { var m = String(t).match(/^\d+-(\d+)-(\d+) (\d+:\d+)/); return m ? m[3] + ' ngày ' + +m[2] + '/' + +m[1] : t; }
  /* ảnh chụp bài làm: thu nhỏ còn tối đa 1800px, đổi sang JPEG (xoay đúng chiều), trả về data URL */
  function nen(f) {
    return new Promise(function (ok, hong) {
      var u = URL.createObjectURL(f), im = new Image();
      im.onerror = function () { URL.revokeObjectURL(u); hong(new Error('Không mở được ảnh này. Chọn ảnh khác nhé.')); };
      im.onload = function () {
        var c = document.createElement('canvas'), t = Math.min(1, 1800 / Math.max(im.naturalWidth, im.naturalHeight)), q = .82, s;
        c.width = Math.round(im.naturalWidth * t); c.height = Math.round(im.naturalHeight * t);
        var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u);
        do { s = c.toDataURL('image/jpeg', q); q -= .14; } while (s.length > 2e6 && q > .3); ok(s);
      };
      im.src = u;
    });
  }
  /* nút chọn ảnh + ảnh nhỏ xem trước; ds: mảng data URL dùng chung với nơi gọi. Tối đa 3 ảnh */
  function chonAnh(ds, chu, cls, doi, noi) {
    var i = el('input', { type: 'file', accept: 'image/*', multiple: '', hidden: '', 'aria-label': chu }), b = el('button', { type: 'button', class: cls, onclick: function () { i.click(); } }, chu), o = el('div', { class: 'pkv-a' });
    function ve() { o.textContent = ''; ds.forEach(function (s, k) { o.append(el('figure', {}, [el('img', { src: s, alt: 'Ảnh ' + (k + 1) }), el('button', { type: 'button', onclick: function () { ds.splice(k, 1); ve(); doi(); } }, 'Bỏ ảnh')])); }); }
    i.onchange = function () {
      var f = [].slice.call(i.files), du = ds.length + f.length > 3; i.value = ''; noi(du ? 'Mỗi lần gửi tối đa 3 ảnh.' : ''); f = f.slice(0, 3 - ds.length); b.disabled = true;
      f.reduce(function (p, x) { return p.then(function () { return nen(x).then(function (s) { ds.push(s); }); }); }, Promise.resolve()).catch(function (e) { noi(e.message); }).then(function () { b.disabled = false; ve(); doi(); });
    };
    return { nut: b, chon: i, o: o, ve: ve };
  }
  var nho = {};
  function layAnh(ep, id, ds, k) { var m = [id, ds, k].join('|'); return nho[m] || (nho[m] = post(ep, { type: 'bv_anh', id: id, ds: ds, k: k }).then(function (j) { if (!j.ok) throw new Error(j.error); return j.img; }).catch(function (e) { delete nho[m]; throw e; })); }
  /* ảnh lớn đã lưu ở hệ thống; them(src, k): nút dưới mỗi ảnh */
  function hienAnh(ep, id, ds, n, them) {
    var o = el('div'); for (var k = 0; k < n; k++) (function (k) {
      var c = el('div', {}, el('small', { role: 'status' }, 'Đang tải ảnh ' + (k + 1) + '…')); o.append(c);
      layAnh(ep, id, ds, k).then(function (s) { c.textContent = ''; c.append(el('img', { class: 'pkv-to', src: s, alt: (ds === 'gv' ? 'Ảnh đã chữa ' : 'Ảnh bài làm ') + (k + 1) })); if (them) c.append(them(s, k)); }, function () { c.textContent = ''; c.append(el('small', {}, 'Chưa tải được ảnh ' + (k + 1) + '. Mở lại trang sau ít phút nhé.')); });
    })(k); return o;
  }
  /* viet.js ghi thêm ở đầu phần đề: "[Lần 1: 4 từ, 10:02 ngày 30/12]" (lần đầu nộp quá ngắn) và "[Planning: Verbs: a | b | c / Place: … / Feeling: a | c]" */
  function tachDe(s) {
    var o = { de: String(s || ''), l1: null, pl: '' }, m = o.de.match(/^\s*\[Lần 1: (\d+) từ, ([^\]]+)\]\n?/); if (m) { o.l1 = { tu: +m[1], at: m[2] }; o.de = o.de.slice(m[0].length); }
    m = o.de.match(/^\s*\[Planning: ([^\]]+)\]\n?/); if (m) { o.pl = m[1]; o.de = o.de.slice(m[0].length); } return o;
  }
  function vePlan(s) {
    var R = s.split(' / ').map(function (r) { var k = r.indexOf(': '); return [r.slice(0, k), r.slice(k + 2).split(' | ')]; });
    return el('table', { class: 'pkv-pl', lang: 'en' }, [el('tr', {}, [el('th', {}, '')].concat(R.map(function (r) { return el('th', {}, r[0]); })))].concat([0, 1, 2].map(function (n) {
      return el('tr', {}, [el('th', {}, 'Picture ' + (n + 1))].concat(R.map(function (r) { var c = r[1].length === 2 ? [r[1][0], '–', r[1][1]] : r[1]; return el('td', {}, c[n] || '–'); }))); })));
  }
  /* ảnh của đề: đọc lại từ chính trang bài (cùng web). Bài thường: ảnh trong trang. Cambridge: ảnh nằm trong kho đã khoá, mở bằng khoá có sẵn trong trang đó */
  var KHO = ['https://anhngupeekaboo.com/tailieu/cambridge/', 'https://anhngupeekaboo.github.io/kho/'], nhoTranh = {};
  function b64(s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }
  function moKho(goc) {   /* → hàm raw(tên file) */
    return Promise.all([fetch(goc).then(function (r) { return r.text(); }), fetch(goc + 'vault.json').then(function (r) { return r.json(); })]).then(function (a) {
      var pw = (a[0].match(/EX\.app\(\{[^)]*pw:'([^']+)'/) || [])[1], M = a[1], lv = goc.match(/\/cambridge\/([^\/]+)\/$/)[1]; if (!pw) throw 0;
      return crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']).then(function (b) { return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(M.salt), iterations: M.iter, hash: 'SHA-256' }, b, { name: 'AES-GCM', length: 256 }, false, ['decrypt']); }).then(function (k) {
        return function (ten) {
          var f = 'v/' + (M.files[ten] || ten) + '.bin', U = KHO.map(function (g) { return g + lv + '/' + f; }).concat(goc + f);
          return U.reduce(function (p, u) { return p.catch(function () { return fetch(u, { credentials: 'omit' }).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (d) { d = new Uint8Array(d); return crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.slice(0, 12) }, k, d.slice(12)); }); }); }, Promise.reject());
        };
      });
    });
  }
  function tranhKho(u) {
    var p = u.hash.replace(/^#\/?/, '').split('/'), doc = function (d) { return JSON.parse(new TextDecoder().decode(d)); }, goc = u.origin + u.pathname.replace(/index\.html$/, '');
    if (p[0] !== 't') return Promise.resolve([]);
    return moKho(goc).then(function (raw) {
      return raw('index.json').then(function (d) { return raw(doc(d).tests.filter(function (t) { return t.id === p[1]; })[0].file); }).then(function (d) {
        var T = doc(d), L = [], n = /^w(\d+)$/.exec(p[4] || ''); T.papers.forEach(function (g) { g.parts.forEach(function (x) { if (p[2] === 'p' ? x.code === p[3] : g.code === p[3] && x.type === 'write') L.push(x); }); });
        var x = p[2] === 'p' ? L[0] : L[n ? n[1] - 1 : 0], a = x ? (x.images || x.imgs || []) : [];
        return Promise.all(a.map(function (s) { return raw(s).then(function (b) { return URL.createObjectURL(new Blob([b], { type: /png$/i.test(s) ? 'image/png' : /webp$/i.test(s) ? 'image/webp' : 'image/jpeg' })); }); }));
      });
    });
  }
  function tranh(url) {
    var u; try { u = new URL(url); } catch (e) { return Promise.resolve([]); }
    if (u.origin !== location.origin && !/^https:\/\/anhngupeekaboo\.github\.io$/.test(u.origin)) return Promise.resolve([]);
    if (u.origin !== location.origin) u = new URL(u.pathname + u.hash, location.origin);
    var k = u.pathname + u.hash; return nhoTranh[k] || (nhoTranh[k] = (/\/cambridge\/[^\/]+\/(index\.html)?$/.test(u.pathname) ? tranhKho(u) : fetch(u.pathname).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {
      var D = new DOMParser().parseFromString(h, 'text/html'), ta = D.querySelector('main textarea, .page textarea, textarea'); if (!ta) return [];
      var lay = function (g) { return [].filter.call(g.querySelectorAll('img[src]'), function (i) { return !/boo\/|logo|^data:/.test(i.getAttribute('src')) && i.compareDocumentPosition(ta) & 4; }).map(function (i) { return new URL(i.getAttribute('src'), location.origin + u.pathname).href; }); };
      var c = ta.closest('section,.card'), a = c ? lay(c) : []; return a.length ? a : lay(D.querySelector('main') || D.body);
    })).catch(function (e) { delete nhoTranh[k]; throw e; }));
  }
  function veTranh(a) { return el('div', { class: 'pkv-an' + (a.length === 1 ? ' mot' : '') }, a.map(function (s, i) { return el('a', { href: s, target: '_blank', rel: 'noopener', title: 'Mở ảnh lớn' }, el('img', { src: s, alt: 'Ảnh đề bài ' + (i + 1) })); })); }
  /* lỗi học sinh thấy được: đúng vị trí, không chồng nhau, bỏ lỗi chỉ khác khoảng trắng */
  function loiHien(txt, loi) {
    var p = 0; return (loi || []).slice().sort(function (a, b) { return a.i - b.i; }).filter(function (x) { if (x.i < p || !x.s.trim() || txt.substr(x.i, x.s.length) !== x.s) return false; if (x.s !== x.d && x.s.trim() === x.d.trim()) return false; p = x.i + x.s.length; return true; });
  }
  /* bài gốc kèm chỗ sửa: chữ sai gạch đỏ có số thứ tự, chữ đúng màu xanh ngay bên cạnh */
  function chu(txt, loi) {
    var o = el('div', { class: 'pkv-tx', lang: 'en' }), p = 0;
    loiHien(txt, loi).forEach(function (x, n) {
      var d = x.s.match(/^\s*/)[0].length; if (d === x.s.length) d = 0;
      o.append(txt.slice(p, x.i + d), el('mark', {}, x.s.slice(d)), el('sup', {}, String(n + 1))); if (x.d && x.d !== x.s) o.append(el('ins', {}, x.d.trim())); p = x.i + x.s.length;
    });
    o.append(txt.slice(p)); return o;
  }
  /* đề bài cho trang bai-viet/ (link gửi Zalo): ảnh, chữ của đề, bảng planning. Trên trang bài tập thì đề đã có sẵn phía trên */
  function deBai(x) {
    var D = tachDe(x.de), o = el('div', { class: 'pkv-bai' }, el('h3', {}, 'Đề bài')), a = el('div'); o.append(a); o.hidden = !D.de.trim();
    if (D.de.trim()) o.append(el('p', { class: 'pkv-de', lang: 'en' }, D.de.split(/\n(?=💡|✅|📝|Số từ:)/)[0]));
    if (D.pl) o.append(el('h4', {}, 'Planning table của em'), vePlan(D.pl));
    if (x.url) tranh(x.url).then(function (s) { if (s.length) { a.append(veTranh(s)); o.hidden = false; } }, function () {});
    return o;
  }
  function bai(x, ep, coDe) {
    addCss(); var txt = String(x.txt || ''), loi = loiHien(txt, x.loi), c = el('div', { class: 'pkv-bai' }, [el('h3', {}, 'Bài viết của em đã được chữa!'), el('small', {}, [x.ng, luc(x.xong)].filter(Boolean).join(', '))]);
    if (txt.trim()) c.append(el('h4', {}, loi.length ? 'Bài của em, có ' + loi.length + ' chỗ cần sửa' : 'Bài của em'), chu(txt, loi));
    if (loi.length) c.append(el('ul', {}, loi.map(function (l, n) { return el('li', {}, [el('b', { lang: 'en' }, [n + 1 + '. ', el('i', {}, l.s.trim()), l.d && l.d !== l.s ? ' → ' : '', l.d && l.d !== l.s ? el('u', {}, l.d.trim()) : null]), l.d ? null : el('span', {}, 'Bỏ chữ này.'), l.g ? el('span', {}, l.g) : null]); })));
    if (x.nGv) c.append(el('h4', {}, 'Ảnh giáo viên đã chữa'), hienAnh(ep, x.id, 'gv', x.nGv));
    if (x.nBe && !x.nGv) c.append(el('h4', {}, 'Ảnh bài làm của em'), hienAnh(ep, x.id, 'be', x.nBe));
    if (String(x.nx || '').trim()) c.append(el('h4', {}, 'Nhận xét của giáo viên'), el('p', { class: 'pkv-nx' }, x.nx.trim()));
    if (!coDe) return c;
    return el('div', {}, [deBai(x), c]);
  }
  function post(u, b) { return fetch(u, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }); }
  /* tên bài để hiện: bỏ đuôi "· PEEKABOO Compact KET" lấy từ tên trang bài tập */
  function tenBai(s) { return String(s || '').replace(/\s*·\s*PEEKABOO(\s+Compact\b[^·]*)?\s*$/i, ''); }
  window.PKViet = { tenBai: tenBai, bai: bai, chu: chu, tachDe: tachDe, vePlan: vePlan, tranh: tranh, veTranh: veTranh, luc: luc, post: post, css: addCss, chonAnh: chonAnh, hienAnh: hienAnh, quen: function (id) { Object.keys(nho).forEach(function (k) { if (k.indexOf(id + '|gv|') === 0) delete nho[k]; }); } };

  var P = window.PKA; if (!P) return;   /* bai-viet/ và trang quản lý chỉ cần phần vẽ */
  function kho() { try { return JSON.parse(localStorage.getItem(LSK)) || {}; } catch (e) { return {}; } }
  function luu(k) { try { localStorage.setItem(LSK, JSON.stringify(k)); } catch (e) {} }
  function ma() { var a = new Uint8Array(28); crypto.getRandomValues(a); return Array.prototype.map.call(a, function (b) { return (b % 36).toString(36); }).join(''); }
  function de(ta) {
    var n = (ta.closest('section,.card') || ta.parentNode).cloneNode(true);
    n.querySelectorAll('textarea,button,input,select,script,style,nav,[hidden],.model,.pr-model,.lines,.wc,.pkv,.pkv-bai,.pkd,.pkd-g>summary,.pkn,.noprint').forEach(function (e) { e.remove(); });
    n.querySelectorAll('p,li,h2,h3,h4,div,br').forEach(function (e) { e.append('\n'); });
    return n.textContent.replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim().slice(0, 1500);
  }
  function gan(ta) {
    ta.dataset.pkv = '1'; addCss();
    var N = window.PKNop, K = N.key(ta), so = /^#\//.test(location.hash) ? N.stt(ta) : 0, rec = kho()[K] || null, b = el('button', { type: 'button' }), st = el('p', { class: 'st', role: 'status' }), anh = [], CA = chonAnh(anh, 'Gửi ảnh bài làm', 'pkv-pic', function () { ve(); }, function (t) { noi(t, 1); }), box = el('div', { class: 'pkv' }, [CA.o, el('div', { class: 'pkv-n' }, [b, CA.nut]), CA.chon, st]), at = ta, A = P.A;
    CA.o.style.margin = '0 0 10px';
    var sau = at.nextElementSibling; while (sau && (sau.matches('.lines,.wc') || sau.querySelector('.wc,#wc,b') && sau.matches('p'))) { at = sau; sau = at.nextElementSibling; }
    at.after(box);
    var val = function () { return ta.value.replace(/\r\n?/g, '\n').replace(/\s+$/, ''); }, dang = false;
    function noi(t, x) { st.className = 'st' + (x ? ' x' : ''); st.textContent = t; }
    function ve() {
      var moi = !rec || anh.length > 0 || rec.txt !== val(); b.disabled = dang || !moi; b.textContent = dang ? 'Đang gửi…' : !rec ? 'Gửi bài cho giáo viên' : moi ? 'Gửi lại bài mới' : 'Đã gửi bài'; CA.nut.disabled = dang;
      if (rec && !moi && !rec.xong) noi('Đã gửi ' + (rec.anh ? 'bài và ' + rec.anh + ' ảnh ' : '') + 'lúc ' + luc(rec.at) + (rec.lop ? '. Giáo viên sẽ sửa bài này trên lớp.' : '. Đợi giáo viên chữa bài nhé!'));
    }
    function gui() {
      var t = val(); if (dang || rec && rec.txt === t && !anh.length) return;
      var tu = N.dem(t), l1; if (!anh.length && tu && tu < N.TOI_THIEU) N.ghiLan1(K, tu); else if (rec && !rec.anh && N.dem(rec.txt) < N.TOI_THIEU) N.ghiLan1(K, N.dem(rec.txt));
      l1 = anh.length ? null : N.nghi(K, tu);   /* lần đầu quá ngắn, lần này viết khá: báo cho giáo viên */
      if (!anh.length && tu < 5) { noi('Em viết thêm vào ô trên, hoặc gửi ảnh bài làm trên giấy nhé.', 1); ta.focus(); return; }
      if (t.length > 6000) { noi('Bài dài quá, em viết ngắn lại nhé.', 1); return; }
      P.ten(function (hs) {
        dang = true; ve(); noi('');
        var dan = window.PKDan ? PKDan.chu(ta) : '', d = new Date(), z = function (n) { return ('0' + n).slice(-2); }, r = { id: ma(), at: d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes()), txt: t, anh: anh.length };
        post(A.u, { type: 'bv_gui', id: r.id, name: hs.name, nick: hs.nick, cls: A.c || '', gv: A.g || '', task: P.bai(), url: P.url() + (so ? location.hash.slice(-1) === '/' ? 'w' + (so + 1) : '/w' + (so + 1) : ''), de: (l1 ? '[Lần 1: ' + l1.tu + ' từ, ' + l1.at + ']\n' : '') + (dan ? '[Planning: ' + dan + ']\n' : '') + de(ta), txt: t, anh: anh.slice() }).then(function (j) {
          dang = false; if (!j.ok) { ve(); noi(j.error || 'Chưa gửi được. Em bấm gửi lại nhé.', 1); return; }
          rec = r; anh.length = 0; CA.ve(); var k = kho(); k[K] = r; luu(k); ve(); P.xong(); document.dispatchEvent(new CustomEvent('pkv:gui'));
          if (l1) noi(st.textContent + ' ' + N.loiNhac(l1, tu)); else if (!r.anh && tu < N.TOI_THIEU) noi('Đã gửi, nhưng bài mới có ' + tu + ' từ. Em viết tiếp rồi gửi lại nhé. Từ ' + N.TOI_THIEU + ' từ trở lên mới xem được bài mẫu.', 1);
        }, function () { dang = false; ve(); noi('Chưa gửi được. Em kiểm tra mạng rồi bấm gửi lại nhé.', 1); });
      });
    }
    b.onclick = gui; ta.addEventListener('input', function () { noi(''); ve(); }); ve();
    if (rec) post(P.ep, { type: 'bv_xem', ids: [rec.id] }).then(function (j) {
      var x = (j.items || [])[0]; if (!x) return;
      if (x.xong) { rec.xong = 1; box.after(bai(x, P.ep)); if (rec.txt === val()) noi(''); b.textContent = 'Đã chữa xong'; if (rec.txt === val()) noi('Em sửa lại bài ở ô trên rồi bấm gửi để giáo viên xem lần nữa nhé.'); }
      else if (x.lop) { rec.lop = 1; ve(); }
    }, function () {});
  }
  function tim() { document.querySelectorAll('textarea:not([data-pkv])').forEach(function (t) { if (!t.closest('.pka-box,.pkt-box,.pkt-pan') && !/^c[AB]$/.test(t.id)) gan(t); }); }
  function chay() { tim(); var h = null; new MutationObserver(function () { if (!h) h = setTimeout(function () { h = null; tim(); }, 200); }).observe(document.body, { childList: true, subtree: true }); }
  if (window.PKNop) chay(); else { var s = document.createElement('script'); s.src = GOC.replace(/viet\.js.*$/, 'nop-truoc.js?v=1'); s.onload = chay; document.head.append(s); }
})();
