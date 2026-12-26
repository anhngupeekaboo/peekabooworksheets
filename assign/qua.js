/* 🎁 Quà của con: bé có lượt thì chơi một trò ngẫu nhiên (vòng quay, máy trứng, đập trứng, hộp quà, bong bóng, thẻ cào) để mở quà.
   Khi nào có lượt và trúng món gì đều do máy chủ quyết định (qua_xem, qua_quay trong apps-script.gs), trò chơi chỉ là cách mở. Bấm lại vì mất mạng vẫn ra đúng món đó.
   Nút Quà ở mép phải, trên nút Vinh danh: luôn có ở màn hình chọn bài; trong một bài thì chỉ hiện khi bé đang có lượt. Nạp từ boo-chay.js, cần PKMon. Ảnh quà: theme/qua/<mã>.webp. */
(function () {
  if (window.PKQua || !window.PKMon || window !== window.top) return;
  var BASE = document.currentScript.src.replace(/[^\/]*$/, ''), ANH = BASE + '../theme/qua/', EP = window.PKA_ENDPOINT || 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec';
  var K = 'pk-qua', FILE = { ws: '1', vid: '12', tuan: '23', thang: '34' }, D = null, man = null, truoc = null, ban = 0, goiDang = null, tab = null, CAM = /\/cambridge\//.test(location.pathname);
  var MAU = ['#FFD204', '#F7921D', '#5BC0DE', '#E8508A', '#4CB565', '#8F7AE5'];
  var css = '.qg-t{position:fixed;right:0;bottom:calc(58% + 8px);z-index:59;border:3px solid #fff;border-right:0;border-radius:18px 0 0 18px;background:#C2410C;color:#fff;font:800 14px/1.1 Nunito,sans-serif;padding:6px 8px 8px;cursor:pointer;display:grid;justify-items:center;gap:3px;min-width:52px}.qg-t[hidden]{display:none}.qg-t svg{width:32px;height:32px;display:block}.qg-t i{position:absolute;left:-10px;top:-10px;min-width:26px;height:26px;border-radius:99px;background:#FFD204;color:#1F2D6E;border:2px solid #fff;font:800 15px/22px Nunito,sans-serif;text-align:center;box-sizing:border-box}.qg-t.co svg{animation:qg-lac 1.1s ease-in-out infinite}@media(min-width:1200px){html.bk-on .qg-t{right:320px}}' +
    '.qg{position:fixed;inset:0;z-index:2147483300;background:#1F2D6ED9;display:flex;overflow-y:auto;overscroll-behavior:contain;padding:14px;box-sizing:border-box;font:600 16px/1.45 Nunito,"Trebuchet MS",sans-serif;color:#22264A;text-align:left}.qg *{box-sizing:border-box;min-width:0}.qg-h{position:relative;margin:auto;width:min(560px,100%);background:#FFF9DE;border-radius:28px;overflow:hidden}.qg h2{font:800 28px/1.12 "Baloo 2",Nunito,sans-serif;color:#1F2D6E;background:#FFD204;margin:0;padding:18px 62px 14px 20px;text-wrap:balance}.qg h3{font:800 20px/1.2 "Baloo 2",Nunito,sans-serif;color:#32469D;margin:18px 0 8px}.qg p{margin:0 0 10px}.qg-b{padding:14px 18px 20px}' +
    '.qg button{font:800 17px/1.2 Nunito,sans-serif;cursor:pointer;min-height:48px;border-radius:999px;border:2px solid #32469D;background:#fff;color:#32469D;padding:8px 20px}.qg button:hover{background:#FFF1C2}.qg button:disabled{opacity:.5;cursor:default}.qg button.c{background:#C2410C;border-color:#C2410C;color:#fff}.qg button.c:hover{background:#A33509}.qg button.x{position:absolute;right:10px;top:11px;width:44px;min-height:44px;height:44px;padding:0;border:0;font-size:28px;line-height:1;color:#1F2D6E;z-index:3}.qg button.l{border:0;background:none;text-decoration:underline;font-size:15px;min-height:44px}.qg :focus-visible,.qg-t:focus-visible{outline:3px solid #32469D;outline-offset:2px}.qg h2:focus{outline:0}' +
    '.qg-n{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center;margin-top:14px}.qg-l{display:flex;align-items:center;gap:12px;background:#fff;border-radius:20px;padding:10px 12px;margin:0 0 10px}.qg-l svg{width:52px;height:52px;flex:none}.qg-l div{flex:1}.qg-l b{display:block;font:800 18px/1.2 "Baloo 2",Nunito,sans-serif;color:#1F2D6E;overflow-wrap:anywhere}.qg-l small{display:block;font-size:14px;line-height:1.35;color:#4A4F75}.qg-l a{color:#C2410C;font-weight:800}.qg-l button{flex:none}' +
    '.qg-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px;list-style:none;margin:0;padding:0}.qg-g li{text-align:center;font-size:14px;line-height:1.25;font-weight:700}.qg img.q{display:block;width:100%;aspect-ratio:1;object-fit:cover;border-radius:16px;background:#fff}.qg-g img{margin-bottom:4px}.qg-g em{display:block;font-style:normal;font-size:13px;font-weight:800;color:#A3320A}.qg-g em.r{color:#17633F}.qg details{background:#fff;border-radius:20px;padding:4px 14px;margin-top:12px}.qg summary{cursor:pointer;font-weight:800;color:#32469D;padding:10px 0}.qg details ul:not(.qg-g){margin:0 0 10px;padding-left:20px}.qg details li{margin:4px 0}' +
    '.qg-c{display:grid;grid-template-columns:1fr 1fr;gap:12px}.qg-c>div{background:#fff;border-radius:22px;padding:14px;display:flex;flex-direction:column;gap:8px;text-align:center}.qg-c b{font:800 19px/1.2 "Baloo 2",Nunito,sans-serif;color:#1F2D6E}.qg-c .q3{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}.qg-c .q3 img{border-radius:10px}.qg-c button{margin-top:auto;padding:8px 10px}@media(max-width:430px){.qg-c{grid-template-columns:1fr}}' +
    '.qg-s{min-height:340px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;position:relative}.qg-s>p{font:800 19px/1.3 "Baloo 2",Nunito,sans-serif;color:#1F2D6E;margin:0}' +
    '.qg-w{position:relative;width:min(300px,78vw);aspect-ratio:1}.qg-w .d{position:absolute;inset:0;border-radius:50%;border:9px solid #32469D;background:conic-gradient(from -22.5deg,#FFD204 0 45deg,#F7B26A 0 90deg,#9ED9EE 0 135deg,#F7A8C6 0 180deg,#FFD204 0 225deg,#A6DDB4 0 270deg,#C8BCF5 0 315deg,#F7B26A 0)}.qg-w .d span{position:absolute;inset:0}.qg-w .d img{position:absolute;left:50%;top:5%;width:23%;margin-left:-11.5%;border-radius:50%;border:3px solid #fff}.qg-w .p{position:absolute;left:50%;top:-10px;margin-left:-17px;border:17px solid transparent;border-top:32px solid #C2410C;border-bottom:0;z-index:2}.qg-w button{position:absolute;inset:0;margin:auto;width:88px;height:88px;border:5px solid #fff!important;padding:0;font:800 22px "Baloo 2",Nunito,sans-serif}' +
    '.qg-m{position:relative;width:240px;height:372px}.qg-m .gl{position:absolute;inset:0 0 auto;height:232px;border-radius:50% 50% 34% 34%;background:linear-gradient(120deg,#fff,#D8EDFF);border:7px solid #fff;box-shadow:inset 0 0 0 4px #A9CDEB;overflow:hidden}.qg-cp{position:absolute;width:46px;height:46px;border-radius:50%;background:linear-gradient(#fff 48%,var(--c) 50%);border:2px solid #0002}.qg-m .bd{position:absolute;left:14px;right:14px;top:218px;height:154px;border-radius:18px 18px 26px 26px;background:#D7372F;border-bottom:12px solid #A32620}.qg-m .bd button{position:absolute;left:50%;top:8px;margin-left:-41px;width:82px;height:82px;background:#FFD204;border:5px solid #fff;color:#1F2D6E;padding:0}.qg-m .ho{position:absolute;left:50%;bottom:2px;width:84px;height:44px;margin-left:-42px;border-radius:24px 24px 6px 6px;background:#5B120E}.qg-m.go .gl .qg-cp{animation:qg-xoc .25s infinite alternate}.qg-m>.qg-cp{left:97px;top:318px;animation:qg-roi .7s cubic-bezier(.3,1.7,.6,1)}' +
    '.qg-6{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:min(420px,100%)}.qg .qg-6 button{border:0;background:none;padding:0;border-radius:18px;aspect-ratio:1;min-height:0;position:relative}.qg-6 svg{display:block;width:100%;height:100%;overflow:visible}.qg-6 button:not(:disabled):hover svg{transform:translateY(-4px) rotate(-3deg)}.qg-6 button:disabled{opacity:1}.qg-6 .mo{opacity:.45!important}.qg-6.b button:nth-child(odd) svg{animation:qg-bay 2.6s ease-in-out infinite}.qg-6.b button:nth-child(even) svg{animation:qg-bay 2.6s 1.1s ease-in-out infinite}.qg-6 .rung svg,.qg-dt.rung svg{animation:qg-rung .22s ease-in-out infinite alternate!important}.qg-6 .no{animation:qg-no .35s ease-out}' +
    '.qg .qg-dt{border:0;background:none;padding:0;border-radius:30px;width:230px;height:250px;position:relative}.qg-dt svg{width:100%;height:100%;overflow:visible}.qg .n{opacity:0}.qg .qg-dt:hover,.qg .qg-6 button:hover{background:none}.qg-w button:disabled,.qg-m button:disabled{opacity:1!important}.qg-dt[data-n="1"] .n1,.qg-dt[data-n="2"] .n1,.qg-dt[data-n="2"] .n2,.qg-dt[data-n="3"] .n{opacity:1}' +
    '.qg-tc{position:relative;width:min(300px,80vw);aspect-ratio:1;border-radius:26px;overflow:hidden;border:7px solid #F7921D;background:#fff}.qg-tc canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab}.qg-tc img.q{border-radius:0;height:100%}' +
    '.qg-tr img.q{width:min(270px,70vw);border-radius:30px;border:8px solid #fff;animation:qg-roi .6s cubic-bezier(.3,1.7,.6,1)}.qg-tr strong{font:800 30px/1.1 "Baloo 2",Nunito,sans-serif;color:#C2410C;text-wrap:balance}.qg-tr .mb-mua{height:104px}.qg-tr .mb-mua u{width:98px;height:101px}.qg-ph{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:4}.qg-ph i{position:absolute;top:-16px;width:11px;height:16px;border-radius:3px}' +
    '.qg .qg-loa{display:inline-flex;align-items:center;gap:8px;border:3px solid #F7921D;background:#fff;color:#1F2D6E;padding:4px 18px 4px 12px}.qg .qg-loa[aria-pressed=true]{background:#F7921D}.qg-e{color:#B3261E;font-weight:800}' +
    '@keyframes qg-lac{0%,60%,100%{transform:none}70%{transform:rotate(-14deg) scale(1.12)}85%{transform:rotate(14deg) scale(1.12)}}@keyframes qg-xoc{to{transform:translate(7px,-13px) rotate(25deg)}}@keyframes qg-roi{from{transform:translateY(-70px) scale(.4)}}@keyframes qg-bay{50%{transform:translateY(-12px)}}@keyframes qg-rung{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}@keyframes qg-no{50%{transform:scale(1.3)}}@media print{.qg,.qg-t{display:none!important}}@media(prefers-reduced-motion:reduce){.qg *,.qg-t *{animation:none!important}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (x === 'on') e.addEventListener('click', a.on); else if (a[x] != null) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { if (c != null && c !== '') e.append(c); }); return e; }
  function nut(t, f, c) { return el('button', { type: 'button', class: c || '', on: f }, [t]); }
  function ve(s) { var d = el('div'); d.innerHTML = s; return d.firstChild; }
  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function tron(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function doi(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  var tinh = matchMedia('(prefers-reduced-motion:reduce)');
  var HOP = '<path d="M10 28h44v30q0 3-3 3H13q-3 0-3-3z" fill="C1"/><path d="M28 28h8v33h-8z" fill="#fff"/><path d="M6 18h52v11H6z" fill="C1"/><path d="M28 18h8v11h-8z" fill="#fff"/><path d="M32 18Q18 2 13 9q-3 8 19 9 22-1 19-9-5-7-19 9z" fill="#FFD204"/>';
  function hinhHop(c) { return ve('<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#1F2D6E" stroke-width="2.5" stroke-linejoin="round">' + HOP.replace(/C1/g, c || '#E8508A') + '</g></svg>'); }
  function anh(q, alt) { var i = el('img', { class: 'q', src: ANH + q[0] + '.webp', alt: alt ? q[1] : '', loading: alt ? 'lazy' : 'eager' }); i.onerror = function () { i.onerror = null; i.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -14 92 92"><rect x="-14" y="-14" width="92" height="92" fill="#FFE9A8"/><g stroke="#1F2D6E" stroke-width="2.5">' + HOP.replace(/C1/g, '#E8508A') + '</g></svg>'); }; return i; }
  function nhom(loai) { var f = FILE[loai] || '1'; return (D && D.kho || []).filter(function (q) { return q[2].split('').some(function (c) { return f.indexOf(c) >= 0; }); }); }
  /* n món để bày trong trò chơi; kho ít món thì lặp lại */
  function bay(loai, n) { var a = tron(nhom(loai)); if (!a.length) a = [['x', 'Quà', '1', 0]]; while (a.length < n) a = a.concat(a); return a.slice(0, n); }

  /* ---------- giọng cô, bấm mới đọc ---------- */
  var au = null;
  function im() { if (au) au.pause(); }
  function loa(n) {
    var b = el('button', { type: 'button', class: 'qg-loa', 'aria-pressed': 'false', on: function () {
      if (au && !au.paused) return im(); PKMon.im(); au = new Audio(BASE + 'khen/co-' + n + '.mp3'); au.onplay = function () { b.setAttribute('aria-pressed', 'true'); }; au.onpause = au.onended = au.onerror = function () { b.setAttribute('aria-pressed', 'false'); };
      var p = au.play(); if (p) p.catch(function () {});
    } }, [el('span', { 'aria-hidden': 'true' }, ['🔊']), 'Nghe cô đọc']); return b;
  }

  /* ---------- máy chủ ---------- */
  function goi(o) {
    var a = PKMon.ai(); if (!a) return Promise.reject(0); var c = new AbortController(), t = setTimeout(function () { c.abort(); }, 45000);
    return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ lop: a.lop, n: a.n, k: a.k }, o)), signal: c.signal }).then(function (r) { return r.json(); }).finally(function () { clearTimeout(t); });
  }
  function lopK(s) { return String(s || '').split('·')[0].toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  /* các phần bài cô giao mà máy này đã làm xong hết (assign.js: pka-my, pka-prog) */
  function baiXong() {
    var a = PKMon.ai(), ko = get('pka-ko') || {}; return !a ? [] : (get('pka-my') || []).filter(function (x) {
      if (!x.l || !x.l.length || lopK(x.c) !== lopK(a.lop) || Date.now() - (x.at || 0) > 45 * 864e5 || /\/(cambridge|ielts[a-z0-9-]*)\//.test(x.r)) return false;
      var m = get('pka-prog:' + x.r + '|' + x.c) || {}; return x.l.every(function (p) { return m[p]; }) && x.l.some(function (p) { return !ko[p]; });
    }).slice(0, 8).map(function (x) { return { r: x.r, t: x.t, l: x.l.filter(function (p) { return !ko[p]; }) }; });   /* pka-ko: trang chỉ để xem, không có điểm */
  }
  function cu(r) { return D && (D.bai || []).filter(function (b) { return b.r === String(r).toLowerCase(); })[0]; }
  function xem() {
    if (goiDang) return goiDang; var b = PKMon.be(); if (!b) return Promise.resolve();
    var gui = baiXong().filter(function (x) { var c = cu(x.r); return !c || !c.co && !c.hong.length; });
    return goiDang = goi({ type: 'qua_xem', cam: CAM || !window.PKBAI ? 1 : 0, bai: gui }).then(function (r) {
      if (!r.ok || PKMon.be() !== b) return; var co = {}; r.bai.forEach(function (x) { co[x.r || x.t] = 1; gui.forEach(function (g) { if (g.r.toLowerCase() === x.r) x.l = g.l; }); });
      r.bai = r.bai.concat((D && D.bai || []).filter(function (x) { return x.r && !co[x.r]; })).slice(0, 20); r.be = b; r.at = Date.now(); D = r; put(K, D); nhan(); bao();
    }).catch(function () {}).then(function () { goiDang = null; });
  }

  /* ---------- nút Quà ---------- */
  function nhaBai() { return !window.PKBAI || !!document.querySelector('.pka-home'); }   /* màn hình chọn bài */
  function nhan() {
    if (!tab) { tab = el('button', { type: 'button', class: 'qg-t', on: function () { mo(); } }, [hinhHop(), el('span', {}, ['Quà'])]); document.body.append(tab); }
    var n = D ? D.luot.length : 0; tab.hidden = !PKMon.be() || !n && !nhaBai() || !n && /^#\/t\/.*\/(p|full)\//.test(location.hash); tab.classList.toggle('co', !!n); tab.setAttribute('aria-label', n ? 'Quà của con: có ' + n + ' lượt mở quà' : 'Quà của con');
    var i = tab.querySelector('i'); if (i) i.remove(); if (n) tab.append(el('i', {}, [String(n)]));
  }
  function ban2() { return !!document.querySelector('.vw,.kh-p,.bk-c,.pka-bg,.pka-rem,.bn,.qg,[role=dialog][aria-modal=true],dialog[open]') || document.hidden; }
  /* có lượt mới: đợi bé đóng phiếu khen rồi tự mở một lần */
  function bao() {
    if (!D || !D.luot.length) return; var da = []; try { da = JSON.parse(sessionStorage.getItem('pk-qua-bao')) || []; } catch (e) {}
    var moi = D.luot.filter(function (t) { return da.indexOf(t.k) < 0; }); if (!moi.length) return; var het = Date.now() + 24e4;
    (function thu() {
      if (Date.now() > het || !D.luot.length || man) return; if (ban2() || /^#\/t\/.*\/(p|full)\//.test(location.hash) && !xongLuc) return void setTimeout(thu, 900);
      try { sessionStorage.setItem('pk-qua-bao', JSON.stringify(da.concat(moi.map(function (t) { return t.k; })))); } catch (e) {} PKMon.noi(['noi/mo']); mo();
    })();
  }

  /* ---------- hộp thoại ---------- */
  function dong() { if (ban || !man) return; im(); man.remove(); man = null; document.documentElement.style.overflow = ''; if (truoc && truoc.isConnected) truoc.focus({ preventScroll: true }); nhan(); }
  function khung(ten, k) {
    im(); if (!man) { truoc = document.activeElement; man = el('div', { class: 'qg', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'qg-ten' }); man.addEventListener('click', function (e) { if (e.target === man) dong(); }); document.body.append(man); document.documentElement.style.overflow = 'hidden'; }
    var h = el('h2', { id: 'qg-ten', tabindex: '-1' }, [ten]); man.replaceChildren(el('div', { class: 'qg-h' }, [h, el('button', { type: 'button', class: 'x', 'aria-label': 'Đóng', on: dong }, ['×']), el('div', { class: 'qg-b' }, k)])); man.scrollTop = 0; h.focus({ preventScroll: true });
  }
  document.addEventListener('keydown', function (e) {
    if (!man) return; if (e.key === 'Escape') return dong(); if (e.key !== 'Tab') return;
    var f = man.querySelectorAll('button:not(:disabled),a[href],summary'), a = f[0], z = f[f.length - 1]; if (!f.length) return;
    if (e.shiftKey && (document.activeElement === a || !man.contains(document.activeElement))) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  });
  function tenLoai(t) { return { ws: 'Con làm xong bài được giao', vid: 'Con làm xong bài và gửi video', tuan: 'Con có tên trên bảng vinh danh tuần', thang: 'Con là ngôi sao của tháng' }[t.loai]; }
  function soBai(b, L) { return (L.length > 1 ? 'các bài ' : 'bài ') + L.map(function (i) { return (String(b.l && b.l[i]).match(/\/bai-(\d+)/) || [0, i + 1])[1]; }).join(', '); }
  function luat() {
    return el('details', {}, [el('summary', {}, ['Làm sao để có lượt mở quà?']), el('ul', {}, ['Làm xong hết bài cô giao, bài nào cũng đạt từ 90% trở lên. Chưa đạt thì con làm lại tới khi đạt.', 'Lần làm đầu tiên phải từ 50% trở lên, nên con đọc kỹ rồi mới nộp nhé.', 'Làm xong hết bài và gửi video cho cô thì có thêm nhiều món để mở.', 'Top 3 vinh danh tuần và các bạn vinh danh tháng được mở quà xịn hơn.'].map(function (t) { return el('li', {}, [t]); })), el('p', {}, [loa(5)])]);
  }
  function mo() {
    if (ban) return; if (!D) { khung('Quà của con', [el('p', { role: 'status' }, ['Boo đang xem quà của con…'])]); xem().then(function () { if (man && !ban) D ? mo() : khung('Quà của con', [el('p', { role: 'status' }, ['Mạng đang chậm. Con đóng lại rồi mở lại sau nhé.'])]); }); return; }
    if (Date.now() - D.at > 6e4) xem();
    var dang = (D.bai || []).filter(function (b) { return b.t && !b.co && (b.chua.length || b.con.length || b.hong.length); }).slice(0, 4);
    khung(D.luot.length ? 'Con có ' + D.luot.length + ' lượt mở quà!' : 'Quà của con', [
      D.luot.length ? el('div', {}, D.luot.map(function (t, i) { return el('div', { class: 'qg-l' }, [hinhHop(MAU[(i + 3) % 6]), el('div', {}, [el('b', {}, [tenLoai(t)]), el('small', {}, [t.ly])]), nut('Mở quà', function () { t.loai === 'ws' && /^(bai|giao)\|/.test(t.k) ? chon(t) : choi(t); }, 'c')]); })) : el('p', {}, ['Con chưa có lượt mở quà. Làm xong hết bài cô giao, mỗi bài từ 90% là có ngay một lượt.']),
      dang.length ? el('h3', {}, ['Sắp có quà rồi']) : null,
      dang.length ? el('div', {}, dang.map(function (b) {
        return el('div', { class: 'qg-l' }, [el('div', {}, [el('b', {}, [b.t]), el('small', {}, [b.hong.length ? 'Lần này chưa có quà, vì lần làm đầu của ' + soBai(b, b.hong) + ' dưới 50%. Lần sau con đọc kỹ rồi mới nộp nhé.' : b.chua.length ? 'Con còn ' + soBai(b, b.chua) + ' chưa làm.' : 'Con làm lại ' + soBai(b, b.con) + ' cho đạt 90% nhé.'])]), b.r && !b.hong.length ? el('a', { href: (duongMo(b.r)) }, ['Làm tiếp']) : null]);
      })) : null,
      D.qua.length ? el('h3', {}, ['Quà con đã trúng']) : null,
      D.qua.length ? el('ul', { class: 'qg-g' }, D.qua.map(function (q) { return el('li', {}, [anh([q[0], q[1]], 1), q[1], el('em', { class: q[3] ? 'r' : null }, [q[3] ? 'Đã nhận' : 'Chờ nhận'])]); })) : null,
      D.qua.some(function (q) { return !q[3]; }) ? el('p', { style: 'margin-top:10px' }, ['Món nào còn ghi "Chờ nhận" thì con tới văn phòng Peekaboo để nhận nhé.']) : null,
      luat(),
      el('details', {}, [el('summary', {}, ['Xem tất cả ' + D.kho.length + ' món quà']), el('ul', { class: 'qg-g', style: 'padding:6px 0 12px' }, D.kho.map(function (q) { return el('li', {}, [anh(q, 1), q[1], q[3] ? el('em', {}, ['Sắp hết']) : null]); }))])
    ]);
  }
  function duongMo(r) { var x = (get('pka-my') || []).filter(function (y) { return String(y.r).toLowerCase() === r; })[0]; return x && /^https?:|^\//.test(x.href || '') ? x.href : r; }
  /* bài xong mà chưa có video: mở luôn, hoặc để dành tới khi cô ghi nhận video thì có thêm quà nhóm 2 */
  function chon(t) {
    var ba = function (l) { return el('div', { class: 'q3' }, bay(l, 3).map(function (q) { return anh(q); })); }, them = tron(nhom('vid').filter(function (q) { return q[2].indexOf('1') < 0; })).slice(0, 3);
    khung('Mở luôn hay quay video?', [el('p', {}, ['Con làm xong hết bài rồi! Con chọn một cách nhé.']), el('div', { class: 'qg-c' }, [
      el('div', {}, [el('b', {}, ['Mở quà luôn']), ba('ws'), el('small', {}, ['Mở ngay bây giờ.']), nut('Mở luôn', function () { choi(t); }, 'c')]),
      el('div', {}, [el('b', {}, ['Quay video trước']), them.length === 3 ? el('div', { class: 'q3' }, them.map(function (q) { return anh(q); })) : ba('vid'), el('small', {}, ['Có thêm nhiều món. Gửi video cho cô, cô ghi nhận xong thì con vào đây mở quà.']), nut('Con quay video', function () { khung('Con nhớ quay video nhé!', [el('p', {}, ['Lượt mở quà vẫn được giữ cho con. Cô ghi nhận video xong, con vào lại web và bấm nút Quà.']), el('div', { class: 'qg-n' }, [loa(8), nut('Con nhớ rồi', dong, 'c')])]); })])
    ]), el('div', { class: 'qg-n' }, [loa(6)])]);
  }

  /* ---------- trò chơi: mỗi trò vẽ vào s, gọi lay() khi bé bắt đầu, xong thì gọi trung(món) ---------- */
  var TRUNG = '<path d="M50 8C74 8 90 46 90 76a40 44 0 0 1-80 0C10 46 26 8 50 8Z" fill="C1" stroke="#1F2D6E" stroke-width="3"/><g fill="#fff" opacity=".85"><circle cx="34" cy="72" r="7"/><circle cx="62" cy="58" r="6"/><circle cx="66" cy="94" r="8"/><circle cx="42" cy="102" r="5"/></g><g fill="none" stroke="#1F2D6E" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"><path class="n n1" d="m54 9-9 17 12 10-9 15"/><path class="n n2" d="m14 74 15-7 9 12 13-9 10 10"/><path class="n n3" d="m61 80 10-8 8 10 8-5M46 51l14 9 8-8"/></g>';
  var BONG = '<path d="M50 84Q44 100 52 124" fill="none" stroke="#1F2D6E" stroke-width="2.5"/><path d="m50 82-7 9h14z" fill="C1" stroke="#1F2D6E" stroke-width="3" stroke-linejoin="round"/><ellipse cx="50" cy="44" rx="35" ry="40" fill="C1" stroke="#1F2D6E" stroke-width="3"/><path d="M30 34q3-14 14-18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>';
  function svg(vb, s, c) { return ve('<svg viewBox="' + vb + '" aria-hidden="true">' + s.replace(/C1/g, c) + '</svg>'); }
  var TRO = {
    'Vòng quay may mắn': function (s, t, lay, trung) {
      var Q = bay(t.loai, 8), d = el('div', { class: 'd' }, Q.map(function (q, i) { return el('span', { style: 'transform:rotate(' + i * 45 + 'deg)' }, [anh(q)]); })), b = nut('QUAY', function () {
        b.disabled = true; var A = tinh.matches ? null : d.animate([{ transform: 'rotate(0)' }, { transform: 'rotate(360deg)' }], { duration: 620, iterations: Infinity });
        Promise.all([lay(), doi(tinh.matches ? 0 : 1300)]).then(function (r) {
          var j = Math.floor(Math.random() * 8); d.children[j].replaceChildren(anh([r[0].ma, r[0].mon])); var cuoi = 'rotate(' + -j * 45 + 'deg)'; d.style.transform = cuoi; if (A) A.cancel(); if (tinh.matches) return trung(r[0]);
          d.animate([{ transform: 'rotate(' + (-j * 45 - 1800) + 'deg)' }, { transform: cuoi }], { duration: 3600, easing: 'cubic-bezier(.12,.7,.14,1)' }).onfinish = function () { doi(500).then(function () { trung(r[0]); }); };
        }).catch(function () { if (A) A.cancel(); });
      }, 'c'); s.append(el('div', { class: 'qg-w' }, [el('div', { class: 'p' }), d, b]));
    },
    'Máy trứng bí mật': function (s, t, lay, trung) {
      var g = el('div', { class: 'gl' }); for (var i = 0; i < 16; i++) g.append(el('div', { class: 'qg-cp', style: '--c:' + MAU[i % 6] + ';left:' + (8 + i % 4 * 47 + (i >> 2) % 2 * 8) + 'px;top:' + (172 - (i >> 2) * 38) + 'px' }));
      var m = el('div', { class: 'qg-m' }, [g, el('div', { class: 'bd' }, [b(), el('div', { class: 'ho' })])]);
      function b() { var x = nut('VẶN', function () { x.disabled = true; m.classList.add('go'); if (!tinh.matches) x.animate([{ transform: 'none' }, { transform: 'rotate(720deg)' }], { duration: 1500, easing: 'ease-in-out' }); Promise.all([lay(), doi(1500)]).then(function (r) { m.classList.remove('go'); m.append(el('div', { class: 'qg-cp', style: '--c:' + MAU[Math.floor(Math.random() * 6)] })); doi(1100).then(function () { trung(r[0]); }); }).catch(function () {}); }); return x; }
      s.append(m);
    },
    'Đập trứng vàng': function (s, t, lay, trung) {
      var L = el('div', { class: 'qg-6' }, MAU.map(function (c, i) { var b = el('button', { type: 'button', 'aria-label': 'Trứng số ' + (i + 1), on: function () { dap(c); } }, [svg('0 0 100 130', TRUNG, c)]); return b; })), p = el('p', {}, ['Con chọn một quả trứng']); s.append(p, L);
      function dap(c) {
        var n = 0, kq = lay(), b = el('button', { type: 'button', class: 'qg-dt', 'aria-label': 'Đập trứng', 'data-n': '0', on: function () {
          if (n > 2) return; b.setAttribute('data-n', ++n); p.textContent = n < 3 ? 'Đập thêm ' + (3 - n) + ' cái nữa!' : 'Trứng nở rồi!'; if (!tinh.matches) b.animate([{ transform: 'none' }, { transform: 'rotate(-9deg) scale(.92)' }, { transform: 'rotate(8deg) scale(1.05)' }, { transform: 'none' }], 260);
          if (n === 3) { b.classList.add('rung'); Promise.all([kq, doi(650)]).then(function (r) { trung(r[0]); }).catch(function () {}); }
        } }, [svg('0 0 100 130', TRUNG, c)]); kq.catch(function () {}); p.textContent = 'Bấm vào trứng 3 cái để đập!'; L.replaceWith(b); b.focus({ preventScroll: true });
      }
    },
    'Hộp quà bí mật': function (s, t, lay, trung) { sau(s, t, lay, trung, 'Con chọn một hộp quà', 'Hộp quà số ', function (c) { return hinhHop(c); }, ''); },
    'Bong bóng quà': function (s, t, lay, trung) { sau(s, t, lay, trung, 'Con chọn một quả bóng để làm nổ', 'Bong bóng số ', function (c) { return svg('0 0 100 126', BONG, c); }, ' b'); },
    'Thẻ cào Boo': function (s, t, lay, trung) {
      var p = el('p', {}, ['Lấy một thẻ rồi cào ra xem có gì nhé']), b = nut('Lấy thẻ cào', function () {
        b.disabled = true; lay().then(function (r) {
          var c = el('canvas', { width: 300, height: 300 }), x = c.getContext('2d'), xong = 0, hop = el('div', { class: 'qg-tc' }, [anh([r.ma, r.mon]), c]), dang = 0, hetTay = nut('Cào hết giúp con', het, 'l'), buoc = 0;
          x.fillStyle = '#8FA3E8'; x.fillRect(0, 0, 300, 300); x.fillStyle = '#A9B9F0'; for (var i = 0; i < 40; i++) { x.beginPath(); x.arc(i % 8 * 43 + (i >> 3) % 2 * 20, (i >> 3) * 66 + 18, 9, 0, 7); x.fill(); } x.fillStyle = '#1F2D6E'; x.font = '800 34px "Baloo 2",Nunito,sans-serif'; x.textAlign = 'center'; x.fillText('CÀO Ở ĐÂY', 150, 162); x.globalCompositeOperation = 'destination-out'; x.lineWidth = 46; x.lineCap = 'round';
          var o = function (e) { var q = c.getBoundingClientRect(); return [(e.clientX - q.left) / q.width * 300, (e.clientY - q.top) / q.height * 300]; };
          c.onpointerdown = function (e) { dang = o(e); c.setPointerCapture(e.pointerId); }; c.onpointerup = c.onpointercancel = function () { dang = 0; };
          c.onpointermove = function (e) { if (!dang || xong) return; var q = o(e); x.beginPath(); x.moveTo(dang[0], dang[1]); x.lineTo(q[0], q[1]); x.stroke(); dang = q; if (++buoc % 6) return; var D2 = x.getImageData(0, 0, 300, 300).data, n = 0; for (var i = 3; i < D2.length; i += 400) if (!D2[i]) n++; if (n > D2.length / 400 * .5) het(); };
          function het() { if (xong) return; xong = 1; c.remove(); hetTay.remove(); doi(600).then(function () { trung(r); }); }
          p.textContent = 'Dùng ngón tay cào lớp màu xanh'; b.previousSibling.remove(); b.replaceWith(hop, hetTay);
        }).catch(function () {});
      }, 'c'); s.append(p, hinhHop('#8FA3E8'), b); s.children[1].style.cssText = 'width:150px;height:150px';
    }
  };
  /* sáu món giống nhau, chọn một, mở ra; năm món kia hé cho xem bên trong */
  function sau(s, t, lay, trung, loi, nhanb, hinh, lop) {
    var p = el('p', {}, [loi]), L = el('div', { class: 'qg-6' + lop }, MAU.map(function (c, i) {
      var b = el('button', { type: 'button', 'aria-label': nhanb + (i + 1), on: function () {
        [].forEach.call(L.children, function (x) { x.disabled = true; }); b.classList.add('rung'); p.textContent = 'Ba, hai, một…';
        Promise.all([lay(), doi(1000)]).then(function (r) { b.classList.remove('rung'); b.classList.add('no'); p.textContent = 'Mở ra rồi!'; b.replaceChildren(anh([r[0].ma, r[0].mon])); var Q = bay(t.loai, 7).filter(function (q) { return q[0] !== r[0].ma; }); [].forEach.call(L.children, function (x, j) { if (x !== b) { x.classList.add('mo'); x.replaceChildren(anh(Q[j % Q.length] || [r[0].ma, ''])); } }); doi(1300).then(function () { trung(r[0]); }); }).catch(function () {});
      } }, [hinh(c)]); return b;
    })); s.append(p, L);
  }
  function choi(t, khac) {
    var T = Object.keys(TRO), cuoi = get('pk-qua-tro'), ten = window.PKTRO || tron(T.filter(function (x) { return x !== (khac || cuoi); }))[0], s = el('div', { class: 'qg-s' }), loi = el('p', { class: 'qg-e', role: 'alert' }), doiTro = nut('Đổi trò khác', function () { choi(t, ten); }, 'l'); put('pk-qua-tro', ten);
    var lay = function () {
      ban = 1; doiTro.remove(); loi.textContent = ''; PKMon.im(); im();
      return goi({ type: 'qua_quay', khoa: t.k }).then(function (r) { if (!r.ok) throw r; return r; }).catch(function (e) {
        ban = 0; loi.textContent = e && e.error || 'Mạng đang chậm. Con bấm lại nhé, lượt của con vẫn còn.'; if (!loi.dataset.lai) { loi.dataset.lai = 1; loi.after(el('div', { class: 'qg-n' }, [nut('Chơi lại', function () { choi(t); }, 'c')])); } throw e;
      });
    };
    khung(ten, [s, loi, el('div', { class: 'qg-n' }, [loa(9), doiTro])]); PKMon.noi(['noi/chon']);
    TRO[ten](s, t, lay, function (r) { ban = 0; trung(t, r); });
  }
  function phao() {
    if (tinh.matches) return null; var o = el('div', { class: 'qg-ph', 'aria-hidden': 'true' });
    for (var i = 0; i < 46; i++) { var x = el('i', { style: 'left:' + Math.random() * 100 + '%;background:' + MAU[i % 6] }); o.append(x); x.animate([{ transform: 'none' }, { transform: 'translate(' + (Math.random() * 90 - 45) + 'px,760px) rotate(' + (Math.random() * 900 - 450) + 'deg)' }], { duration: 1900 + Math.random() * 1800, delay: Math.random() * 900, easing: 'cubic-bezier(.3,.2,.7,.9)', fill: 'forwards' }); }
    setTimeout(function () { o.remove(); }, 5000); return o;
  }
  function trung(t, r) {
    D.luot = D.luot.filter(function (x) { return x.k !== t.k; }); if (!r.lai) D.qua.unshift([r.ma, r.mon, '', 0]); put(K, D);
    khung('Chúc mừng con!', [el('div', { class: 'qg-s qg-tr' }, [anh([r.ma, r.mon], 1), el('strong', {}, ['Con trúng ' + r.mon + '!']), PKMon.mua(PKMon.tong(PKMon.be())), el('p', {}, ['Con tới văn phòng Peekaboo nhận quà nhé.'])]), el('div', { class: 'qg-n' }, [loa(t.loai === 'thang' ? 13 : 10), D.luot.length ? nut('Mở quà tiếp', mo, 'c') : nut('Xem quà của con', mo, 'c')])]);
    var f = phao(); if (f) man.firstChild.append(f); PKMon.noi(['noi/qua']); nhan();
  }

  /* ---------- chạy ---------- */
  var st = el('style'); st.textContent = css; document.head.append(st); window.PKQua = { mo: mo, xem: xem, tro: Object.keys(TRO) };
  var xongLuc = 0;
  function dau() {
    D = get(K); if (D && D.be !== PKMon.be()) D = null; if (!PKMon.be()) { if (tab) nhan(); return; } nhan(); if (D) bao();
    var moi = baiXong().some(function (x) { return !cu(x.r); }), cho = nhaBai() ? 6e5 : 36e5; if (!D || moi || Date.now() - D.at > cho) setTimeout(xem, 2500);
  }
  document.addEventListener('pk:vao', dau);
  /* vừa nộp xong một bài: đợi kết quả gửi lên rồi hỏi máy chủ xem đã đủ lượt chưa */
  document.addEventListener('pk:xong', function () {
    xongLuc = Date.now(); var lan = 0; clearTimeout(cho2); (function kt() { var q = get('pka-q'); if (q && q.length && ++lan < 25) { cho2 = setTimeout(kt, 1000); return; } cho2 = setTimeout(function () { if (CAM || baiXong().some(function (x) { var c = cu(x.r); return !c || !c.co && !c.hong.length; })) xem(); }, 2500); })();
  }); var cho2;
  addEventListener('hashchange', function () { xongLuc = 0; nhan(); });
  dau();
})();
