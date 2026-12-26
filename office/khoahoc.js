/* 🥇 Vinh danh khóa học (Dashboard và trang Văn phòng): hạng cả lớp khi hết khóa, lớp sắp hết khóa, đánh dấu bé đã múc scoops.
   Dữ liệu: assign/apps-script.gs (khoa_ds, khoa_muc). Trang học sinh chỉ hiện hạng 1, 2, 3 (vinh-danh/buc.js).
   PKKH.mount(root, { EP, u, p }): mỗi lần mở mục này thì tải lại. */
(function () {
  var SCOOP = new URL('../vinh-danh/scoop.svg', document.currentScript.src).href;
  var KIEU = '.kh{padding-top:18px;color:#22264A;font-size:16px;text-align:left}.kh h2{font-size:30px;line-height:1.15;margin:0}.kh h3{font-size:22px;line-height:1.2;margin:0;color:#33479C}.kh p{margin:2px 0 0;color:#5B5F80;font-weight:600;font-size:14.5px;line-height:1.45}.kh-l{display:grid;grid-template-columns:minmax(0,320px) minmax(0,1fr);gap:16px;align-items:start;margin-top:14px}.kh-b{background:#fff;border:2px solid #F2E3A6;border-radius:22px;padding:16px 18px}' +
    '.kh-d{display:grid;gap:4px;margin:8px 0 18px}.kh-d:last-child{margin-bottom:0}.kh-d button{all:unset;box-sizing:border-box;cursor:pointer;padding:9px 12px;border-radius:14px;font-weight:600;font-size:14px;line-height:1.4;color:#5B5F80}.kh-d button b{display:block;font-size:17px;line-height:1.25;color:#1F2D6E}.kh-d button:hover{background:#FFF9DE}.kh-d button[aria-pressed=true]{background:#FFF1C2}' +
    '.kh-m{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;background:#FFD204;color:#1F2D6E;border-radius:16px;padding:10px 16px;margin:12px 0;font-weight:700}.kh-m img{width:80px;height:67px}.kh-m div{flex:1 1 150px;min-width:0}.kh-m b{display:block;font:800 28px/1.15 "Baloo 2",Nunito,sans-serif;color:#A3320A;overflow-wrap:anywhere}.kh-m button{all:unset;box-sizing:border-box;cursor:pointer;background:#33479C;color:#fff;font-weight:800;font-size:16px;padding:11px 20px;border-radius:999px;text-align:center}.kh-m button.x{background:#fff;color:#33479C}.kh-m button:disabled{opacity:.6;cursor:default}' +
    '.kh :is(button):focus-visible{outline:3px solid #C2410C;outline-offset:2px}.kh table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}.kh th{text-align:right;font-size:14px;color:#33479C;padding:6px;border-bottom:2px solid #F2E3A6}.kh td{text-align:right;padding:9px 6px;border-bottom:1px solid #f4ecd0;font-weight:700}.kh :is(th,td):nth-child(2){text-align:left}.kh :is(th,td):first-child{text-align:center;width:54px}.kh td:first-child{font:800 19px/1 "Baloo 2",Nunito,sans-serif;color:#33479C}.kh td b{font-size:17px;color:#1F2D6E}.kh td small{display:block;font-size:13px;font-weight:600;line-height:1.3;color:#5B5F80}.kh tr.n1 td:first-child{color:#C2410C}.kh td:last-child{font-size:18px;font-weight:800}.kh td .ng{color:#B3261E;font-weight:800}.kh .loi{color:#B3261E;font-weight:800}.kh .loi:empty{display:none}' +
    '@media(max-width:820px){.kh-l{grid-template-columns:minmax(0,1fr)}}@media(max-width:480px){.kh-b{padding:14px 10px}.kh :is(th,td){padding-left:3px;padding-right:3px}.kh th{font-size:12.5px}.kh :is(th,td):first-child{width:40px}.kh-m button{flex:1 0 100%}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (a[x] != null) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { if (c != null && c !== '') e.append(c.nodeType ? c : String(c)); }); return e; }
  function dm(s) { return +s.slice(8, 10) + '/' + +s.slice(5, 7); }
  function nhat(o) { return o.be.filter(function (b) { return b.h === 1 && b.t > 0; }).map(function (b) { return b.goi; }).join(', '); }

  function mount(root, o) {
    if (!document.getElementById('kh-css')) document.head.append(el('style', { id: 'kh-css' }, [KIEU]));
    var box = el('div', { class: 'kh' }), D = null, chon = ''; root.replaceChildren(box);
    function post(d) { return fetch(o.EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: o.u, pw: o.p }, d)) }).then(function (r) { return r.json(); }); }
    function bao(t, lai) { var b = lai && el('button', { type: 'button', class: 'pill solid' }, ['Tải lại']); if (b) b.onclick = tai; box.replaceChildren(el('h2', {}, ['Vinh danh khóa học']), el('p', { role: 'status' }, [t]), b || ''); }
    function tai() {
      bao('Đang cộng điểm cả khóa của các lớp, có thể mất đến nửa phút.');
      post({ type: 'khoa_ds' }).then(function (j) { if (!j.ok) return bao(j.error === 'missing name' ? 'Máy chủ chưa có phần này. Báo Tổng giúp nhé.' : j.error || 'Chưa tải được.', true); D = j; ve(); }, function () { bao('Chưa kết nối được. Thử lại sau vài phút nhé.', true); });
    }
    function muc(x) {
      var b = el('button', { type: 'button', 'aria-pressed': String(x.lop === chon) }, [el('b', {}, [x.lop]), x.xong ? 'Kết khóa ' + dm(x.den) + '. ' + (x.muc ? 'Đã múc scoops' : 'Chưa múc scoops') : 'Buổi ' + x.da + '/' + x.buoi + ', xong ngày ' + dm(x.den)]);
      b.onclick = function () { chon = x.lop; ve(); }; return b;
    }
    function ve() {
      var tat = D.xong.concat(D.sap), x = tat.filter(function (y) { return y.lop === chon; })[0] || tat[0];
      if (!x) return bao('Chưa có lớp nào vừa xong khóa hoặc sắp xong khóa trong 14 ngày tới.');
      chon = x.lop;
      box.replaceChildren(el('h2', {}, ['Vinh danh khóa học']), el('p', {}, ['Trang học sinh chỉ hiện top 3 của lớp. Hạng của các bé còn lại có sẵn trong tin nhắn riêng ở Phiếu kết khoá.']),
        el('div', { class: 'kh-l' }, [el('section', { class: 'kh-b' }, [D.xong.length ? el('h3', {}, ['Đã kết khóa']) : null, D.xong.length ? el('div', { class: 'kh-d' }, D.xong.map(muc)) : null, D.sap.length ? el('h3', {}, ['Sắp kết khóa']) : null, D.sap.length ? el('div', { class: 'kh-d' }, D.sap.map(muc)) : null]), chiTiet(x)]));
    }
    function chiTiet(x) {
      var loi = el('p', { class: 'loi', role: 'alert' }), ten = nhat(x), nut = null;
      if (x.xong && ten) {
        nut = el('button', { type: 'button', class: x.muc ? 'x' : null }, [x.muc ? 'Bỏ đánh dấu' : 'Đánh dấu đã múc']);
        nut.onclick = function () {
          nut.disabled = true; loi.textContent = '';
          post({ type: 'khoa_muc', lop: x.lop, muc: x.muc ? 0 : 1 }).then(function (j) { if (!j.ok) throw new Error(j.error); D.xong = D.xong.map(function (y) { return y.lop === x.lop ? j.o : y; }); ve(); }).catch(function (e) { nut.disabled = false; loi.textContent = e && e.message && !/fetch|JSON/i.test(e.message) ? e.message : 'Chưa lưu được, thử lại nhé.'; });
        };
      }
      var ngo = x.be.some(function (b) { return b.ng; });
      return el('section', { class: 'kh-b' }, [el('h3', {}, [x.lop]), el('p', {}, ['Từ ' + dm(x.tu) + ' đến ' + dm(x.den) + ', ' + x.buoi + ' buổi, ' + x.be.length + ' bé. ' + (!x.xong ? 'Hạng tạm tính, còn thay đổi tới ngày kết khóa.' : x.chot ? 'Hạng đã chốt.' : 'Hạng tự chốt sau 3 ngày, hoặc ngay khi đánh dấu đã múc.')]),
        ten ? el('div', { class: 'kh-m' }, [el('img', { src: SCOOP, alt: '' }), el('div', {}, [x.muc ? 'Đã múc scoops ngày ' + dm(x.muc) : x.xong ? 'Hạng 1 được múc scoops' : 'Đang dẫn đầu', el('b', {}, [ten])]), nut]) : null, loi,
        el('table', {}, [el('thead', {}, [el('tr', {}, ['Hạng', 'Bé', 'Bài', 'Video', 'Writing', 'Điểm'].map(function (t) { return el('th', { scope: 'col' }, [t]); }))]), el('tbody', {}, x.be.map(function (b) {
          return el('tr', { class: b.h === 1 && b.t ? 'n1' : null }, [el('td', {}, [b.t ? b.h : '–']), el('td', {}, [el('b', {}, [b.goi]), b.nick ? el('small', {}, [b.ten]) : null, b.ng ? el('small', { class: 'ng' }, [b.ng + ' bài bất thường']) : null]), el('td', {}, [b.bai]), el('td', {}, [b.v]), el('td', {}, [b.vi]), el('td', {}, [b.t])]);
        }))]), ngo ? el('p', {}, ['Bài bất thường: làm nhanh hơn mức có thể đọc hết câu hỏi, hoặc tự luyện lần đầu dưới 50% mà lần 2 đúng hết. Cô hỏi lại bé vài câu trước khi trao scoops nhé.']) : null]);
    }
    tai();
  }
  window.PKKH = { mount: mount };
})();
