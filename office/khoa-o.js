/* 🏆 Ô lớp (Dashboard, Văn phòng, Giáo viên): từ ngày kết khóa, ô của lớp hiện 3 bé cao nhất, hạng 1 to nhất.
   Dữ liệu công khai ?buc=1, mục khoa: [{ l: lớp, den: ngày kết khóa, ds: [[tên, hạng, điểm]] }] (assign/apps-script.gs: khWeb_). PKC.card gọi PKC.kh. */
(function () {
  var EP = window.PKA_ENDPOINT || 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec';
  var SCOOP = new URL('../vinh-danh/scoop.svg', document.currentScript.src).href, el = PKC.el, KH = {}, O = [], da = false;
  var CSS = '.ko3{background:#FFD204;color:#1F2D6E;border-radius:16px;padding:10px 12px;margin:6px 0 8px}.ko3[hidden]{display:none}.ko3 p{margin:0;font:700 14px/1.35 Nunito,sans-serif}.ko3 .m{display:flex;align-items:center;gap:10px;margin:2px 0 6px}.ko3 .m img{width:58px;height:48px;flex:none}.ko3 .m b{display:block;font:800 25px/1.1 "Baloo 2",Nunito,sans-serif;color:#A3320A;overflow-wrap:anywhere}.ko3 .m div{min-width:0}.ko3 .k{display:flex;gap:8px;align-items:baseline;border-top:2px solid #E9BD00;padding:4px 0}.ko3 .k i{font:800 17px/1 "Baloo 2",Nunito,sans-serif;width:18px;flex:none}.ko3 .k span{flex:1;font-weight:800;font-size:16px;min-width:0;overflow-wrap:anywhere}';
  function khoa(s) { return String(s || '').split('·')[0].toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function hang(k, h) { return k.ds.filter(function (x) { return x[1] === h; }); }
  function ten(L) { return L.map(function (x) { return x[0]; }).join(', '); }
  function diem(L) { return L[0][2] === '' ? '' : L[0][2] + ' điểm'; }
  function ve(x) {
    var k = KH[x.k], mot = k && hang(k, 1); if (!k || !mot.length) return; x.e.hidden = false;
    x.e.replaceChildren(el('p', {}, ['Kết khóa ' + +k.den.slice(8, 10) + '/' + +k.den.slice(5, 7) + ', vinh danh top 3']), el('div', { class: 'm' }, [el('img', { src: SCOOP, alt: 'Được múc scoops' }), el('div', {}, [el('b', {}, [ten(mot)]), el('p', {}, ['Hạng 1' + (diem(mot) ? ', ' + diem(mot) : '')])])]));
    [2, 3].forEach(function (h) { var L = hang(k, h); if (L.length) x.e.append(el('p', { class: 'k' }, [el('i', {}, [String(h)]), el('span', {}, [ten(L)]), diem(L)])); });
  }
  function tai() {
    fetch(EP + '?buc=1').then(function (r) { return r.json(); }).then(function (j) { KH = {}; (j.khoa || []).forEach(function (k) { KH[khoa(k.l)] = k; }); O = O.filter(function (x) { return x.e.isConnected; }); O.forEach(ve); }).catch(function () {});
  }
  PKC.kh = function (c) {
    if (!da) { da = true; document.head.append(el('style', {}, [CSS])); setTimeout(tai, 0); setInterval(function () { if (!document.hidden) tai(); }, 9e5); }
    var x = { k: khoa(c.lop), e: el('div', { class: 'ko3', hidden: '' }) }; O.push(x); if (O.length > 400) O = O.slice(-200); ve(x); return x.e;
  };
})();
