/* 🏆 Ô lớp (Dashboard, Văn phòng, Giáo viên): từ ngày kết khóa, ô của lớp hiện bục 3 bậc, hạng 1 đứng giữa. Bằng điểm thì đứng chung một bậc.
   Dữ liệu công khai ?buc=1, mục khoa: [{ l: lớp, den: ngày kết khóa, ds: [[tên, hạng, điểm]] }] (assign/apps-script.gs: khWeb_). PKC.card gọi PKC.kh. */
(function () {
  var EP = window.PKA_ENDPOINT || 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec';
  var BOO = new URL('../theme/boo/', document.currentScript.src).href, el = PKC.el, KH = {}, O = [], da = false;
  var CSS = '.ko3{background:#FFF9DE;border:2px solid #FFD204;border-radius:16px;padding:10px 8px 0;margin:6px 0 8px;overflow:hidden}.ko3[hidden]{display:none}.ko3>p{margin:0;text-align:center;font:800 14px/1.3 Nunito,sans-serif;color:#1F2D6E}.ko3 ol{list-style:none;margin:6px 0 0;padding:0;display:flex;align-items:flex-end;justify-content:center;gap:5px}.ko3 li{flex:1 1 0;max-width:120px;min-width:0;text-align:center}.ko3 li img{width:54px;max-width:100%;display:block;margin:0 auto}.ko3 li.n1 img{width:70px}.ko3 li b{display:block;font:800 17px/1.15 "Baloo 2",Nunito,sans-serif;color:#1F2D6E;overflow-wrap:anywhere}.ko3 li.n1 b{font-size:22px;color:#C2410C}.ko3 li span{display:block;border-radius:10px 10px 0 0;background:#32469D;color:#fff;font:800 20px/1 "Baloo 2",Nunito,sans-serif;padding-top:7px;margin-top:3px}.ko3 li i{display:block;font:800 12px/1.3 Nunito,sans-serif}.ko3 .n1 span{background:#C2410C;height:74px}.ko3 .n2 span{height:56px}.ko3 .n3 span{height:44px}.ko3 .n1 i+i{margin-top:3px}';
  function khoa(s) { return String(s || '').split('·')[0].toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function hang(k, h) { return k.ds.filter(function (x) { return x[1] === h; }); }
  function ten(L) { return L.map(function (x) { return x[0]; }).join(', '); }
  function diem(L) { return L[0][2] === '' ? '' : L[0][2] + ' điểm'; }
  function ve(x) {
    var k = KH[x.k], mot = k && hang(k, 1); if (!k || !mot.length) return; x.e.hidden = false;
    x.e.replaceChildren(el('p', {}, ['Kết khóa ' + +k.den.slice(8, 10) + '/' + +k.den.slice(5, 7)]), el('ol', {}, [2, 1, 3].map(function (h) {
      var L = hang(k, h); return L.length ? el('li', { class: 'n' + h }, [el('img', { src: BOO + ['', 'trophy', 'love', 'wow'][h] + '.png', alt: '' }), el('b', {}, [ten(L)]), el('span', {}, [String(h), el('i', {}, [diem(L)]), h === 1 ? el('i', {}, ['Múc scoops']) : ''])]) : '';
    }).filter(Boolean)));
  }
  function tai() {
    fetch(EP + '?buc=1').then(function (r) { return r.json(); }).then(function (j) { KH = {}; (j.khoa || []).forEach(function (k) { KH[khoa(k.l)] = k; }); O = O.filter(function (x) { return x.e.isConnected; }); O.forEach(ve); }).catch(function () {});
  }
  PKC.kh = function (c) {
    if (!da) { da = true; document.head.append(el('style', {}, [CSS])); setTimeout(tai, 0); setInterval(function () { if (!document.hidden) tai(); }, 9e5); }
    var x = { k: khoa(c.lop), e: el('div', { class: 'ko3', hidden: '' }) }; O.push(x); if (O.length > 400) O = O.slice(-200); ve(x); return x.e;
  };
})();
