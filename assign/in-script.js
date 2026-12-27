/* Lesson plan: nút "In script" cạnh từng script mẫu và "In cả bộ" ở tiêu đề mỗi bộ (C1, C2…).
   Chỉ in phần script đã chọn, có đầu trang Peekaboo. Mật khẩu in và logo chìm do assign/print-lock.js lo.
   Script nằm trong <details> có chữ "Script" ở <summary> (Movers trở lên), hoặc trong <template class=pk-fs data-ten="tên phần">
   (Kids đến Starters: lesson plan chỉ hiện vài câu đầu, cả bài nằm sẵn trong template để in). */
(function () {
  if (window.PKInScript) return; window.PKInScript = 1;
  var GOC = document.currentScript.src.replace(/assign\/in-script\.js.*$/, '');
  var css = document.createElement('style');
  css.textContent =
    '.pk-ib{display:inline-block;margin:2px 8px 6px 0;font:800 15px/1 "Nunito",system-ui,sans-serif;border:0;border-radius:99px;background:#33479C;color:#fff;padding:9px 16px;min-height:36px;cursor:pointer}.pk-ib:hover{background:#26367a}.pk-ib:focus-visible{outline:3px solid #F7931E;outline-offset:2px}td.unit .pk-ib{margin:0 0 0 12px;vertical-align:middle}' +
    /* cả lesson plan vẫn không in được (assign.js); chỉ mở riêng phần script, và chỉ khi đã nhập mật khẩu in */
    '.pk-is{display:none}@page{size:A4;margin:12mm}@media print{html.pk-isp:not(.pk-lock) body{display:block!important}html.pk-isp body::before{content:none!important}html.pk-isp,html.pk-isp body{background:#fff!important;margin:0!important;padding:0!important}html.pk-isp body>:not(.pk-is){display:none!important}html.pk-isp body>.pk-is{display:block!important;font:12.5pt/1.5 "Nunito",Arial,sans-serif;color:#111;text-align:left}' +
    '.pk-is .dau{display:flex;align-items:center;gap:12px;border-bottom:3px solid #FFD204;padding-bottom:8px;margin-bottom:10px}.pk-is .dau img{height:52px}.pk-is .dau b{display:block;font-size:15pt;color:#33479C}.pk-is .dau span{font-size:11pt;color:#555}' +
    '.pk-is section+section{break-before:page}.pk-is h2{font-size:15pt;color:#b85c00;margin:0 0 6px}.pk-is .sp{border:0!important;background:none!important;margin:0!important;padding:0!important}.pk-is h4{font-size:12.5pt;color:#b85c00!important;background:none!important;padding:0!important;margin:10px 0 2px!important;break-after:avoid}.pk-is ol{list-style:none;margin:0;padding:0}.pk-is li{margin:0 0 3px;break-inside:avoid}.pk-is li b{color:#33479C}.pk-is .dai{font-size:11pt;line-height:1.4}}';
  document.head.appendChild(css);

  var ten = function (e) { return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
  function phan(d) {   /* một script: tên phần + lời thoại */
    var tr = d.closest('tr'), s = document.createElement('section'), h = document.createElement('h2');
    h.textContent = d.getAttribute('data-ten') || [ten(tr.querySelector('td.day')), ten(tr.querySelector('b.st'))].filter(Boolean).join(' · ');
    s.appendChild(h);
    [].forEach.call((d.content || d).children, function (c) { if (c.tagName !== 'SUMMARY') s.appendChild(c.cloneNode(true)); });
    s.querySelectorAll('details').forEach(function (x) { x.open = true; });
    s.querySelectorAll('summary').forEach(function (x) { x.remove(); });
    s.querySelectorAll('a').forEach(function (a) { a.remove(); });
    s.querySelectorAll('[id]').forEach(function (x) { x.removeAttribute('id'); });
    s.querySelectorAll('h4').forEach(function (x) { x.textContent = ten(x).replace(/^·\s*/, ''); });
    if (s.querySelectorAll('li').length > 34) s.className = 'dai';
    return s;
  }
  function inRa(ds) {
    var R = document.documentElement, m = document.createElement('div'), dau = document.createElement('div'), img = new Image(), o = document.createElement('div'), b = document.createElement('b'), sp = document.createElement('span');
    m.className = 'pk-is'; dau.className = 'dau'; img.src = GOC + 'superkids/assets/logo.png'; img.alt = '';
    b.textContent = document.title.split(/\s+[–-]\s+/)[0] + ' · Speaking script'; sp.textContent = 'Peekaboo English Center · Hotline 0888 545 159';
    o.append(b, sp); dau.append(img, o); m.append(dau); ds.forEach(function (d) { m.append(phan(d)); });
    document.body.appendChild(m); R.classList.add('pk-isp');
    addEventListener('afterprint', function () { m.remove(); R.classList.remove('pk-isp'); }, { once: true });
    var go = function () { window.print(); };
    img.complete ? go() : (img.onload = img.onerror = go);
  }
  function nut(chu, ds) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'pk-ib'; b.textContent = chu;   /* không dùng 🖨 ở chữ: assign.js giấu mọi nút có 🖨 với giáo viên; print-lock.js vẫn hỏi mật khẩu khi in */
    b.onclick = function () { inRa(ds); }; return b;
  }
  function gan() {
    var bo = null, nhom = [];
    [].forEach.call(document.querySelectorAll('.lp tr'), function (tr) {
      var u = tr.querySelector('td.unit');
      if (u) { bo = { u: u, ds: [] }; nhom.push(bo); return; }
      [].forEach.call(tr.querySelectorAll('details, template.pk-fs'), function (d) {
        if (d.tagName === 'DETAILS' && !/Script/.test(ten(d.querySelector('summary')))) return;
        d.parentNode.insertBefore(nut('In script', [d]), d); if (bo) bo.ds.push(d);
      });
    });
    nhom.forEach(function (n) { if (n.ds.length > 1) n.u.appendChild(nut('In cả bộ', n.ds)); });
  }
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', gan) : gan();
})();
