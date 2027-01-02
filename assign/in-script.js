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
    '.pk-is{display:none}@page{size:A4;margin:12mm}@media print{html.pk-isp:not(.pk-lock) body{display:block!important}html.pk-isp body::before{content:none!important}html.pk-isp,html.pk-isp body{background:#fff!important;margin:0!important;padding:0!important}html.pk-isp body>:not(.pk-is){display:none!important}html.pk-isp body>.pk-is{display:block!important;position:static!important;visibility:visible!important;width:auto!important}}.pk-is{font:12.5pt/1.4 "Nunito",Arial,sans-serif;color:#111;text-align:left}' +
    '.pk-is .dau{display:flex;align-items:center;gap:12px;border-bottom:3px solid #FFD204;padding-bottom:8px;margin-bottom:10px}.pk-is .dau img{height:52px}.pk-is .dau b{display:block;font-size:15pt;color:#33479C}.pk-is .dau span{font-size:11pt;color:#555}' +
    '.pk-is .tr{break-inside:avoid}.pk-is .tr+.tr{break-before:page}.pk-is.do{display:block!important;position:absolute;left:-99999px;top:0;width:186mm;visibility:hidden;text-align:left;font-family:"Nunito",Arial,sans-serif}.pk-is .ct{display:flex;gap:8mm}.pk-is .ct>div{flex:1 1 0;min-width:0}.pk-is .ct>div+div{border-left:1px solid #E3E6F2;margin-left:-4mm;padding-left:4mm}.pk-is .kh{display:flow-root}.pk-is .kh.sc1{padding-top:.7em}.pk-is .ct>div>.kh.sc1:first-child{padding-top:0}.pk-is h2{font-size:1.2em;line-height:1.25;color:#b85c00;margin:0 0 .3em}.pk-is .sp{border:0!important;background:none!important;margin:0!important;padding:0!important}.pk-is h4{font-size:1em;color:#b85c00!important;background:none!important;padding:0!important;margin:.6em 0 .15em!important;break-after:avoid}.pk-is ol{list-style:none;margin:0;padding:0}.pk-is li{margin:0 0 .22em;break-inside:avoid}.pk-is li b{color:#33479C}' +
    '.pk-ch{border:0;border-radius:22px;padding:20px 22px;width:min(560px,calc(100vw - 24px));box-sizing:border-box;color:#22264A;font:700 16px/1.4 Nunito,system-ui,sans-serif}.pk-ch::backdrop{background:rgba(31,45,110,.55)}.pk-ch h3{margin:0 0 10px;font:800 22px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C}.pk-ch label{display:flex;align-items:center;gap:12px;min-height:46px;padding:4px 12px;border:2px solid #DDE2F3;border-radius:14px;margin:0 0 8px;cursor:pointer}.pk-ch label.h{background:#FFF6CC;border-color:#FFD204;font-weight:800}.pk-ch input{width:22px;height:22px;flex:none;margin:0;accent-color:#33479C}.pk-ch label span{flex:1;min-width:0}.pk-ch small{color:#5B5F80;font-size:14px}.pk-ch p{margin:12px 0;padding:10px 14px;border-radius:14px;background:#E8F7F1;color:#0B6B4F}.pk-ch .r{display:flex;gap:10px;justify-content:flex-end}.pk-ch button{font:800 16px/1 Nunito,sans-serif;min-height:46px;padding:0 22px;border-radius:99px;border:2px solid #33479C;background:#33479C;color:#fff;cursor:pointer}.pk-ch button.g{background:#fff;color:#33479C}.pk-ch button:disabled{opacity:.5}';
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
    return s;
  }
  /* xếp các script vào trang A4: chữ chảy liền từ script này sang script kia, 1 hoặc 2 cột mỗi trang; chọn cách ít trang nhất, rồi tới cỡ chữ to nhất (13 đến 10.5pt).
     Không cắt đôi một câu, tên phần luôn đi cùng ít nhất 2 câu. Trả về khung in đã xếp, chưa gắn vào trang; số trang ở khung.trang */
  var MM = 96 / 25.4, CAO = 268 * MM;
  function khoi(s) {   /* cắt một script thành từng khối nhỏ: tiêu đề, từng câu */
    var ra = [], them = function (n, dau) { var k = document.createElement('div'); k.className = 'kh'; k.append(n); k.dau = dau; ra.push(k); };
    (function di(cha) {
      [].slice.call(cha.children).forEach(function (n) {
        if (/^[OU]L$/.test(n.tagName)) [].slice.call(n.children).forEach(function (li) { var o = n.cloneNode(false); o.append(li); them(o); });
        else if (n.querySelector('ol,ul')) di(n); else them(n, /^H\d$/.test(n.tagName));
      });
    })(s);
    if (ra[0]) ra[0].classList.add('sc1'); return ra;
  }
  function xep(ds) {
    var m = document.createElement('div'), dau = dauTrang(), do1 = document.createElement('div'), K = [], tot = null;
    ds.forEach(function (d) { K = K.concat(khoi(phan(d))); }); m.className = 'pk-is do'; K.forEach(function (k) { do1.append(k); }); m.append(dau, do1); document.body.appendChild(m);
    if (do1.querySelector('.kin')) return xepKin(m, dau, do1, K);
    var cho = CAO - 80;   /* đầu trang: logo 52px, kẻ vàng và khoảng cách */
    for (var f = 13; f >= 10.5; f -= 0.5) (do1.querySelector('table') ? [1] : [1, 2]).forEach(function (c) {   /* script có bảng (AIME): luôn 1 cột */
      m.style.fontSize = f + 'pt'; do1.style.width = c === 1 ? '' : '89mm';
      var H = K.map(function (k) { return k.offsetHeight; }), cot = [[]], h = 0;
      K.forEach(function (k, i) { var can = H[i] + (k.dau ? (H[i + 1] || 0) + (H[i + 2] || 0) : 0); if (h && h + can > cho) { cot.push([]); h = 0; } cot[cot.length - 1].push(k); h += H[i]; });
      var n = Math.ceil(cot.length / c); if (!tot || n < tot.n) tot = { n: n, f: f, c: c, cot: cot };
    });
    m.remove(); m.textContent = ''; m.className = 'pk-is'; m.style.fontSize = tot.f + 'pt'; m.trang = tot.n;
    for (var i = 0; i < tot.cot.length; i += tot.c) {
      var t = document.createElement('div'), ct = document.createElement('div'); t.className = 'tr'; ct.className = 'ct';
      for (var c = 0; c < tot.c; c++) { var o = document.createElement('div'); (tot.cot[i + c] || []).forEach(function (k) { o.append(k); }); ct.append(o); }
      t.append(dauTrang(), ct); m.append(t);
    }
    return m;
  }
  /* script có khối class "kin" (bảng AIME nhiều ý): dàn kín trang, không để trang trống nửa dưới.
     Đầu trang chỉ ở trang 1; chia khối vào ít trang nhất và đều nhất, rồi mỗi trang tự phóng cỡ chữ (9.2 đến 12.8pt) và giãn ô cho vừa kín */
  function xepKin(m, dau, do1, K) {
    m.style.fontSize = '10pt';
    var H = K.map(function (k) { return k.offsetHeight; }), N = K.length, dinh = dau.offsetHeight + 10, tot = [[0, 0, -1]];
    for (var j = 1; j <= N; j++) {
      tot[j] = null;
      if (j < N && (K[j - 1].dau || K[j - 1].querySelector('.ml') && !/end of the test/.test(K[j - 1].textContent))) continue;   /* tiêu đề, lời dẫn đi cùng khối sau */
      for (var i = j - 1, h = 0; i >= 0; i--) {
        h += H[i]; var cho = CAO - (i ? 0 : dinh);
        if (h > cho * 1.17 && j - i > 1) break;
        if (!tot[i]) continue;
        var t = [tot[i][0] + 1, tot[i][1] + Math.pow(1 - h / cho, 2), i];
        if (!tot[j] || t[0] < tot[j][0] || t[0] === tot[j][0] && t[1] < tot[j][1]) tot[j] = t;
      }
    }
    var cat = []; for (j = N; j > 0; j = tot[j][2]) cat.unshift([tot[j][2], j]);
    do1.remove(); dau.remove();
    cat.forEach(function (c, n) {
      var tr = document.createElement('div'), b = document.createElement('div'), cho = CAO - 4; tr.className = 'tr'; b.style.display = 'flow-root';
      if (!n) tr.append(dau); K.slice(c[0], c[1]).forEach(function (k) { b.append(k); }); tr.append(b); m.append(tr);
      if (!n) cho -= dinh;
      var cao = function () { return b.getBoundingClientRect().height; }, lo = 8, hi = 12.8, x;
      for (x = 0; x < 9; x++) { var g = (lo + hi) / 2; b.style.fontSize = g + 'pt'; if (cao() <= cho) lo = g; else hi = g; }
      b.style.fontSize = lo + 'pt';
      var o = b.querySelectorAll('.aw td'), dat = function (v) { o.forEach(function (e) { e.style.setProperty('padding-top', v + 'px', 'important'); e.style.setProperty('padding-bottom', v + 'px', 'important'); }); };
      for (x = 5; x < 18; x += 0.5) { dat(x); if (cao() > cho) { dat(x > 5 ? x - 0.5 : 4); break; } }
    });
    m.remove(); m.className = 'pk-is'; m.style.fontSize = ''; m.trang = cat.length; return m;
  }
  function dauTrang() {
    var dau = document.createElement('div'), img = new Image(), o = document.createElement('div'), b = document.createElement('b'), sp = document.createElement('span');
    dau.className = 'dau'; img.src = GOC + 'superkids/assets/logo.png'; img.alt = '';
    b.textContent = document.title.split(/\s+[–-]\s+/)[0] + ' · Speaking script'; sp.textContent = 'Peekaboo English Center · Hotline 0888 545 159';
    o.append(b, sp); dau.append(img, o); return dau;
  }
  function inRa(ds) {
    var R = document.documentElement, m = xep(ds);
    document.body.appendChild(m); R.classList.add('pk-isp');
    addEventListener('afterprint', function () { m.remove(); R.classList.remove('pk-isp'); }, { once: true });
    var go = function () { window.print(); };
    Promise.all([].map.call(m.querySelectorAll('img'), function (i) { return i.complete ? 0 : new Promise(function (x) { i.onload = i.onerror = x; }); })).then(go);   /* chờ đủ tranh rồi mới in */
  }
  /* In cả bộ: chọn script cần in, có ô Chọn hết, báo trước số trang */
  function chon(ds) {
    var d = document.createElement('dialog'), h = document.createElement('h3'), p = document.createElement('p'), r = document.createElement('div'), no = document.createElement('button'), ok = document.createElement('button');
    var o = function (chu, cls) { var l = document.createElement('label'), i = document.createElement('input'), s = document.createElement('span'); i.type = 'checkbox'; i.checked = true; s.textContent = chu; l.append(i, s); if (cls) l.className = cls; d.append(l); return i; };
    d.className = 'pk-ch'; h.textContent = 'Chọn script cần in'; d.setAttribute('aria-label', h.textContent); d.append(h);
    var het = o('Chọn hết', 'h'), I = ds.map(function (x) { return o(phan(x).querySelector('h2').textContent); }), lay = function () { return ds.filter(function (x, k) { return I[k].checked; }); };
    var ve = function () { var L = lay(); het.checked = L.length === ds.length; het.indeterminate = !!L.length && L.length < ds.length; ok.disabled = !L.length; p.textContent = L.length ? L.length + ' script · tự xếp vừa ' + xep(L).trang + ' trang A4, có logo chìm' : 'Chưa chọn script nào.'; };
    p.setAttribute('aria-live', 'polite'); r.className = 'r'; no.type = ok.type = 'button'; no.className = 'g'; no.textContent = 'Đóng'; ok.textContent = 'In';
    het.onchange = function () { I.forEach(function (i) { i.checked = het.checked; }); ve(); }; I.forEach(function (i) { i.onchange = ve; });
    no.onclick = function () { d.close(); }; ok.onclick = function () { var L = lay(); d.close(); inRa(L); }; d.onclose = function () { d.remove(); };
    r.append(no, ok); d.append(p, r); document.body.append(d); ve(); d.showModal();
  }
  function nut(chu, ds) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'pk-ib'; b.textContent = chu;   /* không dùng 🖨 ở chữ: assign.js giấu mọi nút có 🖨 với giáo viên; print-lock.js vẫn hỏi mật khẩu khi in */
    b.onclick = function () { if (ds.length > 1) chon(ds); else inRa(ds); }; return b;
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
