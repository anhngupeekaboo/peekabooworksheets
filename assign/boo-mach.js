/* 💡 Boo mách con cách lấy thêm điểm (tiếng Việt). Chạm vào Boo ở màn hình chọn bài thì mở bảng này; boo-noi.js gọi nhac() để nhắc đúng việc bé đang thiếu sau khi chào.
   Không ghi số điểm vinh danh (cô không công khai). Giọng: khen/noi/m-*.mp3, bấm mới đọc. Nạp từ boo-chay.js, cần PKMon. */
(function () {
  if (window.PKMach || !window.PKMon || window !== window.top) return;
  var GOC = document.currentScript.src.replace(/assign\/[^\/]*$/, ''), NHOM = 'https://www.facebook.com/groups/childrenenglishclub.binhduong', man = null, truoc = null;
  var css = '.bm{position:fixed;inset:0;z-index:2147483260;background:#1F2D6ED9;display:flex;overflow-y:auto;overscroll-behavior:contain;padding:14px;font:600 16px/1.4 Nunito,"Trebuchet MS",sans-serif;color:#22264A}.bm,.bm *{box-sizing:border-box;min-width:0}.bm-h{position:relative;margin:auto;width:min(500px,100%);background:#FFF9DE;border-radius:28px;overflow:hidden}.bm h2{margin:0;background:#FFD204;color:#1F2D6E;font:800 25px/1.15 "Baloo 2",Nunito,sans-serif;padding:16px 62px 14px 18px;text-wrap:balance}.bm h2:focus{outline:0}.bm-b{padding:14px}' +
    '.bm ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:10px}.bm li{display:flex}.bm li:last-child:nth-child(odd){grid-column:1/-1}.bm li>*{flex:1;display:flex;flex-direction:column;align-items:center;text-align:center;background:#fff;border:2px solid transparent;border-radius:20px;padding:12px 10px;color:#1F2D6E;text-decoration:none}.bm li>a{border-color:#8FA3E8}.bm b{font:800 18px/1.2 "Baloo 2",Nunito,sans-serif}.bm small{font-size:14px;line-height:1.35;color:#4A4F75;margin-top:3px}.bm li svg{width:56px;height:56px;margin-bottom:6px;flex:none}' +
    '.bm button{font:800 17px/1.2 Nunito,sans-serif;min-height:48px;border-radius:999px;border:2px solid #32469D;background:#fff;color:#32469D;padding:8px 20px;cursor:pointer}.bm button.x{position:absolute;right:10px;top:9px;width:44px;height:44px;min-height:44px;padding:0;border:0;font-size:28px;line-height:1;color:#1F2D6E}.bm button[aria-pressed=true]{background:#F7921D;color:#1F2D6E}.bm-c{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:10px}.bm-c .mb-b{width:84px;height:84px;flex:none}.bm :focus-visible{outline:3px solid #F7921D;outline-offset:2px}@media(hover:hover){.bm li>a:hover,.bm button:hover{background:#FFF1C2}}@media print{.bm{display:none}}';
  document.head.append(Object.assign(document.createElement('style'), { textContent: css }));
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (x === 'on') e.addEventListener('click', a.on); else if (a[x] != null) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { if (c != null) e.append(c); }); return e; }
  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  var HINH = {
    bai: '<path fill="#fff" d="M14 8h30l6 6v42H14z"/><path fill="none" d="M22 24h18M22 33h18"/><path fill="#FFD204" d="m30 50 20-20 7 7-20 20-9 2z"/>',
    lai: '<path fill="none" stroke-width="8" d="M50 24A21 21 0 1 0 53 38"/><path fill="none" stroke-width="3" stroke="#4CB565" d="M50 24A21 21 0 1 0 53 38"/><path fill="#4CB565" d="M56 10v18H38z"/>',
    cao: '<path fill="#5BC0DE" d="M8 44h15v13H8z"/><path fill="#FFD204" d="M24.5 32h15v25h-15z"/><path fill="#F7921D" d="M41 20h15v37H41z"/><path fill="#E8508A" d="M48 17V3l11 5-11 5"/>',
    hoi: '<path fill="#8FA3E8" d="M8 12h48v32H34L22 56V44H8z"/><path fill="none" stroke="#fff" stroke-width="5" d="M26 23q1-6 7-5 6 2 3 7-4 3-4 6"/><circle cx="32" cy="38" r="2" fill="#fff" stroke="#fff"/>',
    vid: '<rect x="6" y="18" width="36" height="30" rx="7" fill="#F7921D"/><path fill="#FFD204" d="m42 29 15-9v26l-15-9z"/><circle cx="17" cy="28" r="3.5" fill="#fff"/>'
  };
  function hinh(k) { var d = el('div'); d.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#1F2D6E" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">' + HINH[k] + '</g></svg>'; return d.firstChild; }
  function lopK(s) { return String(s || '').split('·')[0].toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  /* phần bài cô giao mới nhất trên máy này: { t: tên, href, con: số bài chưa làm }; không có thì null (assign.js: pka-my, pka-prog) */
  function giao() {
    var a = PKMon.ai(), L = !a ? [] : (get('pka-my') || []).filter(function (x) { return x.l && x.l.length && x.href && lopK(x.c) === lopK(a.lop) && Date.now() - (x.at || 0) < 14 * 864e5; }).map(function (x) {
      var m = get('pka-prog:' + x.r + '|' + x.c) || {}; return { t: x.t || 'Bài cô giao', href: x.href, con: x.l.filter(function (p) { return !m[p]; }).length, at: x.at || 0 };
    }).sort(function (x, y) { return !!y.con - !!x.con || y.at - x.at; }); return L[0] || null;
  }
  /* cấp ngay trên cấp của lớp trên web Cambridge: [tên, địa chỉ] */
  function tren() { var a = PKMon.ai(), c = PKMon.cap(a && a.lop), T = [['Starters', 2], ['Movers', 3], ['Flyers', 4], ['KET', 5], ['PET', 6]].filter(function (x) { return x[1] > c; })[0]; return T ? [T[0], GOC + 'cambridge/' + T[0].toLowerCase() + '/'] : null; }
  function doiLuot() { var s = get('pk-thach') || {}, d = new Date(), n = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); return s.d === n && s.n >= 3; }
  var au = null;
  /* nút loa, bấm mới đọc */
  function loa(k, chu, lop) {
    var b = el('button', { type: 'button', class: lop, 'aria-pressed': 'false', on: function () {
      if (au && !au.paused) return au.pause(); PKMon.im(); au = new Audio(GOC + 'assign/khen/noi/m-' + k + '.mp3'); au.onplay = function () { b.setAttribute('aria-pressed', 'true'); }; au.onpause = au.onended = au.onerror = function () { b.setAttribute('aria-pressed', 'false'); }; var p = au.play(); if (p) p.catch(function () {});
    } }, [chu]); return b;
  }
  function dong() { if (!man) return; if (au) au.pause(); man.remove(); man = null; document.documentElement.style.overflow = ''; if (truoc && truoc.isConnected) truoc.focus({ preventScroll: true }); }
  function mo() {
    if (man) return; var g = giao(), t = tren(), h = el('h2', { id: 'bm-ten', tabindex: '-1' }, ['Boo mách con cách lấy thêm điểm']);
    var o = function (k, ten, nho, href, ngoai) { return el('li', {}, [el(href ? 'a' : 'div', href ? { href: href, target: ngoai ? '_blank' : null, rel: ngoai ? 'noopener' : null } : {}, [hinh(k), el('b', {}, [ten]), el('small', {}, [nho])])]); };
    truoc = document.activeElement; man = el('div', { class: 'bm', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'bm-ten', on: function (e) { if (e.target === man) dong(); } }, [el('div', { class: 'bm-h' }, [h, el('button', { type: 'button', class: 'x', 'aria-label': 'Đóng', on: dong }, ['×']), el('div', { class: 'bm-b' }, [el('ul', {}, [
      o('bai', 'Làm bài cô giao', g ? g.con ? 'Con còn ' + g.con + ' bài' : 'Con làm xong hết rồi' : 'Con mở link cô gửi nhé', g && g.con ? g.href : null),
      o('lai', 'Làm lại câu sai', 'Đúng nhiều hơn, Boo nặng thêm', g ? g.href : null),
      t ? o('cao', 'Làm bài cấp cao hơn', 'Con thử ' + t[0] + ', từ 90% được thưởng thêm', t[1]) : null,
      o('hoi', 'Trả lời Boo đố', doiLuot() ? 'Mai Boo đố tiếp nhé' : 'Con làm xong bài là Boo đố'),
      o('vid', 'Quay video', '(Kids A-Z, YouTube...)', NHOM, 1)
    ]), el('div', { class: 'bm-c' }, [PKMon.boo(PKMon.tong(PKMon.be()), 1), loa('cach', '🔊 Nghe Boo đọc')])])])]);
    document.body.append(man); document.documentElement.style.overflow = 'hidden'; h.focus({ preventScroll: true });
  }
  document.addEventListener('keydown', function (e) {
    if (!man) return; if (e.key === 'Escape') return dong(); if (e.key !== 'Tab') return; var f = man.querySelectorAll('button,a[href]'), a = f[0], z = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === a || !man.contains(document.activeElement))) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  });
  /* câu nhắc sau khi chào: { chu: lời Boo, ten, nho: dòng nhỏ, nut: [chữ, địa chỉ | hàm], loa } */
  function nhac() {
    var g = giao(); if (g && g.con) return { ten: 'Con còn ' + g.con + ' bài nữa thôi!', nho: g.t, nut: ['Làm tiếp', g.href], loa: 'con', chu: 'Mình làm tiếp nha!' };
    if (g) return { ten: 'Con làm xong hết bài rồi!', nho: 'Con quay video nữa nhé (Kids A-Z, YouTube...)', nut: ['Hỏi Boo', mo], loa: 'vid', chu: 'Con giỏi quá!' };
    return { ten: 'Con muốn được thêm điểm?', nho: 'Boo mách cho con nè.', nut: ['Hỏi Boo', mo], loa: 'hoi', chu: 'Bấm vào Boo nhé!' };
  }
  window.PKMach = { mo: mo, nhac: nhac, loa: loa };
})();
