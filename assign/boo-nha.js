/* 🐻 "Boo của con" trên trang chủ, Bài của khoá và trang worksheets của bé (trang Day): Boo đang nuôi đứng trên cân, Boo trước vẫn ở lại, còn bao nhiêu gr nữa thì lớn, nút vào Vườn Boo.
   Mở từ link cô giao: nằm trong khung "Hi …" (assign.js kidHome gọi lại PKNha mỗi khi vẽ khung). Bé tự mở trang: một khung riêng dưới tiêu đề. Nạp từ assign.js booChay, cần PKMon (mon-boo.js). */
(function () {
  if (window.PKNha || !window.PKMon) return;
  var GOC = new URL('../', document.currentScript.src).href, st = document.createElement('style');
  st.textContent = '.bnh{flex-basis:100%;box-sizing:border-box;position:relative;overflow:hidden;display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:center;gap:8px 18px;background:linear-gradient(#FFD9C4 0,#FFF1D6 38%,#C5E6A0 38.500%,#8CC76C 100%);border-radius:22px;padding:14px;font:700 16px/1.4 Nunito,system-ui,sans-serif;color:#22264A}.bnh.rieng{max-width:1100px;width:calc(100% - 28px);margin:12px auto 14px}' +
    '.bnh-b{flex:1 1 230px;display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:center;gap:2px 8px;position:relative;z-index:1;min-width:0;padding:0 64px;align-self:stretch}.bnh-b figure{position:relative;z-index:1}.bnh-b figure{margin:0;text-align:center}.bnh-b .mb-b{display:block;height:var(--c,112px);width:var(--c,112px);margin:0 auto}.bnh-b figcaption{display:inline-block;background:#FFF6C9;border:2px solid #B98A00;border-radius:99px;padding:0 10px;font:800 15px/1.5 Nunito,sans-serif;color:#8A2C06}' +
    '.bnh .hoa{position:absolute;bottom:26px;width:80px;pointer-events:none}.bnh .hoa.t{left:2px}.bnh .hoa.p{right:2px}' +
    '.bnh-c{flex:1 1 230px;min-width:0;background:#fffffff2;border-radius:18px;padding:10px 14px 12px;position:relative;z-index:1}.bnh-c b{display:block;font:800 21px/1.2 "Baloo 2",Nunito,sans-serif;color:#32469D}.bnh-c p{margin:2px 0 10px}' +
    '.bnh a{display:inline-flex;align-items:center;min-height:44px;box-sizing:border-box;padding:8px 20px;border-radius:999px;background:#C2410C;color:#fff;font:800 17px/1.2 Nunito,sans-serif;text-decoration:none}.bnh a:focus-visible{outline:3px solid #F7921D;outline-offset:2px}@media(hover:hover){.bnh a:hover{background:#A33509}}@media(max-width:600px){.bnh .hoa{width:58px;bottom:30px}.bnh p{padding-right:26px}}@media print{.bnh{display:none}}';
  document.head.append(st);
  function ve() {
    [].forEach.call(document.querySelectorAll('.bnh'), function (x) { x.remove(); });
    var b = PKMon.be(); if (!b) return; var n = PKMon.tong(b), o = document.createElement('section'), c = document.createElement('div'), t = document.createElement('b'), p = document.createElement('p'), a = document.createElement('a'), nha = document.querySelector('.pka-home');
    o.className = 'bnh' + (nha ? '' : ' rieng'); c.className = 'bnh-c'; t.textContent = PKMon.so(n) > 1 ? 'Boo của con (' + PKMon.so(n) + ' bé)' : 'Boo của con'; p.textContent = 'Tổng cộng ' + n + 'gr. ' + PKMon.len(n) + '.'; a.href = GOC + 'vuon-boo/'; a.textContent = 'Vào Vườn Boo'; c.append(t, p, a);
    /* mọi Boo của bé đứng thành hàng trong vườn: Boo đủ 2500gr trước, Boo mới nhất cuối */
    var L = PKMon.chia(n, 99), hang = document.createElement('div'), cao = L.length > 6 ? 58 : L.length > 3 ? 74 : L.length > 1 ? 96 : 120; hang.className = 'bnh-b'; hang.style.setProperty('--c', cao + 'px');
    L.forEach(function (g) { var f = document.createElement('figure'), s = document.createElement('figcaption'); s.textContent = g + 'gr'; f.style.setProperty('--c', Math.round(cao * (g < 300 ? .7 : g < 1000 ? .85 : g < 1500 ? 1 : 1.2)) + 'px'); f.append(PKMon.boo(Math.min(g, PKMon.DAY - 1), 1, PKMon.doi() && 'd'), s); hang.append(f); });
    [['t', 'apricot'], ['p', 'peach']].forEach(function (x) { var m = document.createElement('img'); m.src = GOC + 'vuon-boo/hinh/' + x[1] + '.svg'; m.alt = ''; m.className = 'hoa ' + x[0]; hang.prepend(m); }); o.append(hang, c);
    if (nha) return void nha.insertBefore(o, nha.querySelector('.pka-old'));
    var h = document.querySelector('header.top') || document.querySelector('header'); if (h) h.after(o); else document.body.prepend(o);
  }
  window.PKNha = ve; document.addEventListener('pk:mon', ve); document.addEventListener('pk:vao', ve); ve();
})();
