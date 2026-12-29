/* 🐻 "Boo của con" trên trang worksheets của bé (trang Day): Boo đang nuôi đứng trên cân, Boo trước vẫn ở lại, còn bao nhiêu gr nữa thì lớn, nút vào Vườn Boo.
   Mở từ link cô giao: nằm trong khung "Hi …" (assign.js kidHome gọi lại PKNha mỗi khi vẽ khung). Bé tự mở trang: một khung riêng dưới tiêu đề. Nạp từ assign.js booChay, cần PKMon (mon-boo.js). */
(function () {
  if (window.PKNha || !window.PKMon) return;
  var GOC = new URL('../', document.currentScript.src).href, st = document.createElement('style');
  st.textContent = '.bnh{flex-basis:100%;box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:10px 16px;background:#DCEBFF;border-radius:18px;padding:12px 14px;font:700 16px/1.4 Nunito,system-ui,sans-serif;color:#22264A}.bnh.rieng{max-width:760px;width:calc(100% - 28px);margin:12px auto 14px}.bnh .mb-b{height:112px;width:112px}.bnh .mb-b.hai{width:214px}.bnh-c{flex:1 1 210px;min-width:0}.bnh-c b{display:block;font:800 21px/1.2 "Baloo 2",Nunito,sans-serif;color:#32469D}.bnh-c p{margin:2px 0 10px}' +
    '.bnh a{display:inline-flex;align-items:center;min-height:44px;box-sizing:border-box;padding:8px 20px;border-radius:999px;background:#C2410C;color:#fff;font:800 17px/1.2 Nunito,sans-serif;text-decoration:none}.bnh a:focus-visible{outline:3px solid #F7921D;outline-offset:2px}@media(hover:hover){.bnh a:hover{background:#A33509}}@media(max-width:600px){.bnh p{padding-right:26px}}@media print{.bnh{display:none}}';
  document.head.append(st);
  function ve() {
    [].forEach.call(document.querySelectorAll('.bnh'), function (x) { x.remove(); });
    var b = PKMon.be(); if (!b) return; var n = PKMon.tong(b), o = document.createElement('section'), c = document.createElement('div'), t = document.createElement('b'), p = document.createElement('p'), a = document.createElement('a'), nha = document.querySelector('.pka-home');
    o.className = 'bnh' + (nha ? '' : ' rieng'); c.className = 'bnh-c'; t.textContent = PKMon.so(n) > 1 ? 'Boo của con (' + PKMon.so(n) + ' bé)' : 'Boo của con'; p.textContent = 'Tổng cộng ' + n + 'gr. ' + PKMon.len(n) + '.'; a.href = GOC + 'vuon-boo/'; a.textContent = 'Vào Vườn Boo'; c.append(t, p, a); o.append(PKMon.boo(n), c);
    if (nha) return void nha.insertBefore(o, nha.querySelector('.pka-old'));
    var h = document.querySelector('header.top') || document.querySelector('header'); if (h) h.after(o); else document.body.prepend(o);
  }
  window.PKNha = ve; document.addEventListener('pk:mon', ve); document.addEventListener('pk:vao', ve); ve();
})();
