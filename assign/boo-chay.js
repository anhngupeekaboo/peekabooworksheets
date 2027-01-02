/* 🐻 Boo của bé chạy vòng quanh mép màn hình, lâu lâu dừng lại nói "I'm hungry!" (vừa làm xong bài: "Yummy!"). Nhiều Boo thì chạy đuổi nhau (hiện đủ mọi Boo, tối đa 20).
   Bé chạm vào Boo: Boo nhảy lên và nói một câu, mỗi lần một câu khác, rồi mách một cách lấy thêm điểm trong bong bóng (boo-mach.js). Từ 21 giờ tới 5 giờ: Boo đắp chăn ngủ ở góc, "Good night!".
   Màn hình chọn bài (trang chủ, Góc tự học, Cambridge): chạy đều. Trang bài tập (PKBAI, assign.js nạp): chạy một vòng lúc mới mở và một vòng khi vừa làm xong bài;
   bé bắt đầu bấm, gõ, nghe thì Boo trốn; chưa nộp bài thì Boo im lặng, bé chạm vào cũng chỉ hiện chữ (PKMon.dangLam). Chỉ khi bé đã nhập tên. Đang mở một bài, có hộp thoại, in, hoặc máy bật giảm chuyển động: Boo trốn đi.
   Boo không chặn nút nào (pointer-events:none; chạm trúng nút ở dưới thì nút chạy như thường). Nạp từ vao-web.js, cần PKMon (mon-boo.js). */
(function () {
  var NOI = document.currentScript.src.replace(/[^\/]*$/, '');
  if (window.PKChay || !window.PKMon) return; window.PKChay = 1;
  /* 🎁 quà của con, 💡 Boo mách cách lấy thêm điểm, 💬 Boo nói và thách đố: nạp cùng chỗ với Boo */
  ['qua.js?v=8', 'boo-mach.js?v=5', 'boo-noi.js?v=4'].forEach(function (f) { var s = document.createElement('script'); s.src = NOI + f; document.head.append(s); });
  var giam = matchMedia('(prefers-reduced-motion:reduce)'), CO = 58, hop = null, chay = [], cho = 0, buoc = 0, lan = 0, noiLuc = 0, cau = Math.floor(Math.random() * 8), daNgu = 0, bai = window.PKBAI, lam = 0;
  var DOI = ["I'm so hungry!", 'doi'];   /* 3 ngày chưa làm bài cô giao (PKMon.doi): Boo xanh mặt, áo rách, ôm bụng; bong bóng có nút tới bài còn thiếu */
  var CAU = [['Hello!', 'hello'], ['Hee hee hee!', 'hihi'], ['I love you!', 'love'], ["Let's play!", 'play'], ["You're so smart!", 'smart'], ['High five!', 'five'], ['Give me a hug!', 'hug'], ['I love English!', 'english']];
  var st = document.createElement('style');
  st.textContent = '.bc{position:fixed;inset:0;z-index:2147480000;pointer-events:none;overflow:hidden}.bc-c{position:absolute;left:0;top:0;width:' + CO + 'px;height:' + CO + 'px}.bc-c>div{width:100%;height:100%;transform-origin:50% 100%;animation:bc-lon .42s ease-in-out infinite}.bc-c .mb-b{width:100%;height:100%;filter:drop-shadow(0 2px 2px #1F2D6E40)}.bc.nghi .bc-c>div{animation:bc-tho 1.6s ease-in-out infinite}.bc.ngu .bc-c>div{animation-duration:3.4s}' +
    '.bc-n{position:absolute;bottom:calc(100% + 4px);right:0;background:#fff;border:2px solid #32469D;border-radius:14px 14px 3px 14px;padding:5px 11px;font:800 16px/1.2 "Baloo 2",Nunito,sans-serif;color:#1F2D6E;white-space:nowrap}.bc-n.trai{right:auto;left:0;border-radius:14px 14px 14px 3px}.bc-n.duoi{bottom:auto;top:calc(100% + 4px)}.bc-n.mach{width:max-content;max-width:210px;white-space:normal;font:700 14px/1.3 Nunito,sans-serif;padding:8px 11px;text-wrap:pretty}.bc-n strong{display:flex;align-items:center;gap:6px;font:800 17px/1.2 "Baloo 2",Nunito,sans-serif;color:#C2410C;margin-bottom:4px}.bc-n .mb-i{width:34px;height:34px;pointer-events:auto}.bc-n small{display:block;font-size:12px;color:#4A4F75}.bc-n a{display:block;width:max-content;margin:6px 0 1px;pointer-events:auto;background:#C2410C;color:#fff;border-radius:999px;padding:8px 14px;font:800 14px/1.2 Nunito,sans-serif;text-decoration:none}.bc-n a:focus-visible{outline:3px solid #F7921D;outline-offset:2px}@keyframes bc-lon{0%,100%{transform:rotate(-7deg)}25%,75%{transform:translateY(-5px)}50%{transform:rotate(7deg)}}@keyframes bc-tho{0%,100%{transform:none}50%{transform:scale(1.05,.95)}}@media print{.bc{display:none}}';
  document.head.append(st);
  /* thanh vinh danh đang mở trên màn hình nhỏ thì cũng trốn, để không che tên các bạn */
  function duoc() { return !lam && !(innerWidth < 1200 && document.querySelector('.bk:not([data-dong])')) && PKMon.be() && !giam.matches && !document.hidden && !/^#\/t\/.*\/(p|full)\//.test(location.hash) && !document.querySelector('.vw,.kh-p,.bn,[role=dialog][aria-modal=true],dialog[open]'); }
  function khuya() { var h = window.PKGIO == null ? new Date().getHours() : window.PKGIO; return h >= 21 || h < 5; }   /* PKGIO: giờ giả cho bản xem thử */
  function xoa() { clearTimeout(cho); chay.forEach(function (a) { a.onfinish = null; a.cancel(); }); chay = []; if (hop) hop.remove(); hop = null; }
  function rong() { return document.documentElement.clientWidth; }
  function dung(toi, ngu) {
    var C = PKMon.chia(PKMon.tong(PKMon.be()), toi).reverse(); CO = Math.round(58 * (PKMon.lon ? PKMon.lon(C[0]) : 1));   /* Boo mới nhất nặng thêm thì chạy ra cũng to hơn */
    hop = document.createElement('div'); hop.className = 'bc' + (ngu ? ' nghi ngu' : ''); hop.setAttribute('aria-hidden', 'true');
    C.forEach(function (n) { var x = document.createElement('div'), y = document.createElement('div'); x.className = 'bc-c'; x.style.width = x.style.height = CO + 'px'; y.append(PKMon.boo(Math.min(n, PKMon.DAY - 1), 1, ngu || PKMon.doi() && 'd')); x.append(y); hop.append(x); }); document.body.append(hop);
  }
  /* xếp hàng ở góc dưới phải, phía trên các nút */
  function xep() { [].forEach.call(hop.children, function (x, j) { x.style.transform = 'translate(' + (rong() - CO - 4 - j * (CO + 2)) + 'px,' + (innerHeight - CO - 72) + 'px)'; }); }
  function noi(x, c, tieng) {
    [].forEach.call(hop.querySelectorAll('.bc-n'), function (b) { b.remove(); }); clearTimeout(cho);
    var b = document.createElement('span'), r = x.getBoundingClientRect(); b.className = 'bc-n' + (r.left < rong() / 2 ? ' trai' : '') + (r.top < 60 ? ' duoi' : ''); b.lang = 'en'; b.textContent = c[0]; x.append(b); cho = setTimeout(function () { b.remove(); }, 4500);
    if (tieng && (!bai || tieng > 1) && PKMon.ranh() && ![].some.call(document.querySelectorAll('audio,video'), function (a) { return !a.paused; })) PKMon.noi([c[1]]);
  }
  /* 💡 bong bóng nhỏ mách cách lấy thêm điểm (boo-mach.js), chỉ ở màn hình chọn bài; Boo đang chạy thì đứng lại cho bé đọc */
  function mach(x) {
    if (!window.PKMach || !hop || !x.isConnected || khuya() || bai && !document.querySelector('.pka-home')) return; var m = PKMach.cau();
    noi(x, [m.chu]); clearTimeout(cho); var b = x.querySelector('.bc-n'); b.lang = 'vi'; b.classList.add('mach');
    if (m.en) { var e = document.createElement('strong'); e.lang = 'en'; e.append(PKMon.hinh(m.mon), m.en); b.prepend(e); if (PKMon.ranh() && ![].some.call(document.querySelectorAll('audio,video'), function (a) { return !a.paused; })) PKMon.noi(['muon-' + m.mon]); }
    if (m.nho) b.append(Object.assign(document.createElement('small'), { textContent: m.nho }));
    if (m.href) { var a = Object.assign(document.createElement('a'), { textContent: m.nut, href: m.href }); if (m.ngoai) { a.target = '_blank'; a.rel = 'noopener'; } b.append(a); }
    chay.forEach(function (a) { if (a.playState === 'running') a.pause(); }); if (b.getBoundingClientRect().top < 4) b.classList.add('duoi'); var r = b.getBoundingClientRect(), d = Math.max(6 - r.left, 0) || Math.min(rong() - 6 - r.right, 0); if (d) b.style.marginLeft = b.style.marginRight = '0', b.style.transform = 'translateX(' + d + 'px)';
    cho = setTimeout(function () { b.remove(); chay.forEach(function (a) { if (a.playState === 'paused') a.play(); }); }, 9000);
  }
  /* một vòng: từ góc dưới phải, lên mép phải, qua mép trên, xuống mép trái, về lại chỗ cũ */
  function vong() {
    clearTimeout(buoc); if (!duoc()) return nghiCho(); xoa(); if (khuya()) return ngu(); dung(20);
    var W = rong() - CO - 4, H = innerHeight - CO - 6, P = [[W, H - 66], [W, 4], [4, 4], [4, H - 66], [44, H], [W - 40, H], [W, H - 66]], d = [0], i;
    for (i = 1; i < P.length; i++) d.push(d[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    var dai = d[d.length - 1], g = dai / 115 * 1000;
    xep(); [].forEach.call(hop.children, function (x, j) {
      chay.push(x.animate(P.map(function (p, k) { return { offset: d[k] / dai, transform: 'translate(' + p[0] + 'px,' + p[1] + 'px)' }; }), { duration: g, delay: j * 650 }));
    });
    chay[chay.length - 1].onfinish = nghi;
  }
  /* chạy xong thì đứng ở góc, nói, nghỉ một lúc rồi chạy vòng sau */
  function nghi() {
    if (!duoc() || !hop) return nghiCho();
    hop.classList.add('nghi'); var an = 0; try { an = +localStorage.getItem('pk-mon-an') || 0; } catch (e) {}
    /* có tiếng: cách nhau ít nhất 3 phút, để không ồn */
    var t = Date.now() - noiLuc > 18e4; if (t) noiLuc = Date.now(); noi(hop.children[0], PKMon.doi() ? DOI : Date.now() - an < 6e5 ? ['Yummy!', 'yummy'] : ["I'm hungry!", 'hungry'], t); var x0 = hop.children[0]; setTimeout(function () { mach(x0); }, 3500); buoc = setTimeout(bai ? tron : vong, bai ? 5000 : 25000);
  }
  function ngu() { dung(3, 1); xep(); noi(hop.children[0], daNgu ? ['Zzz…'] : ['Good night!', 'night'], !daNgu); daNgu = 1; buoc = setTimeout(bai ? tron : vong, bai ? 9000 : 60000); }
  function tron() { lam = 1; clearTimeout(buoc); xoa(); }
  function nghiCho() { xoa(); clearTimeout(buoc); buoc = setTimeout(vong, 3000); }
  if (bai) ['click', 'input', 'play'].forEach(function (k) { document.addEventListener(k, function (e) { if (!(e.target.closest && e.target.closest('.pka-rem')) && !trung(e)) tron(); }, true); });
  function trung(e) { return hop && e.type === 'click' && [].filter.call(hop.children, function (y) { var r = y.getBoundingClientRect(); return e.clientX > r.left - 6 && e.clientX < r.right + 6 && e.clientY > r.top - 6 && e.clientY < r.bottom + 6; })[0]; }
  /* chạm vào Boo */
  document.addEventListener('click', function (e) {
    if (!hop || e.target.closest('a,button,input,select,textarea,label,summary,[role=button]')) return;
    var x = trung(e); if (!x) return;
    noi(x, khuya() ? ['Good night!', 'night'] : PKMon.doi() ? DOI : CAU[cau++ % CAU.length], 2);
    x.firstChild.animate([{ transform: 'none' }, { transform: 'translateY(-20px) scale(1.08)' }, { transform: 'scale(1.1,.88)' }, { transform: 'none' }], { duration: 560, iterations: 2, easing: 'ease-out' });
    setTimeout(function () { mach(x); }, 1500);   /* nói tiếng Anh xong thì mách một câu tiếng Việt */
  });
  /* mở bài, mở hộp thoại, chuyển trang: trốn ngay */
  setInterval(function () { if (hop && !duoc()) nghiCho(); }, 400);
  addEventListener('resize', function () { if (!hop) return; clearTimeout(lan); lan = setTimeout(function () { if (rong() !== rongCu) { rongCu = rong(); nghiCho(); } }, 300); });   /* iPhone đổi chiều cao khi cuộn: bỏ qua */
  var rongCu = rong(); document.addEventListener('pk:mon', function () { if (hop || bai) { lam = 0; nghiCho(); } });
  buoc = setTimeout(vong, 2500);
})();
