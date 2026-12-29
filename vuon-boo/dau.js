/* ⚔️ Thách đấu Cambridge: chạy trên trang bài khi địa chỉ có ?dau=<mã trận> (mon-boo.js nạp). Thanh trên cùng: đấu với ai, còn bao lâu; lần nộp đầu của Part được gửi về vườn; bạn nộp xong thì hiện kết quả */
(function () {
  if (window.PKDau || !window.PKMon) return; window.PKDau = 1;
  var id = +(location.search.match(/[?&]dau=(\d+)/) || [])[1], V = PKMon.vuon, r = null, het = 0, hen = 0, daNop = 0, bai = '', cho = null;
  var st = document.createElement('style'); st.textContent = '.dau{position:fixed;left:50%;top:62px;width:max-content;transform:translateX(-50%);z-index:2147481500;display:flex;align-items:center;gap:12px;max-width:calc(100vw - 20px);box-sizing:border-box;background:#A3123B;color:#fff;border:3px solid #FFD204;border-radius:99px;padding:6px 16px;font:800 16px/1.3 Nunito,sans-serif}.dau b{color:#FFD204;font-size:19px;white-space:nowrap}.dau.k{border-radius:24px;flex-direction:column;top:50%;transform:translate(-50%,-50%);width:min(380px,calc(100vw - 24px));background:#FFF9DE;color:#22264A;border-color:#C2410C;box-shadow:0 0 0 200vmax #1F2D6Ed9;padding:20px;text-align:center;z-index:2147483640}.dau.k img{height:130px}.dau.k b{color:#C2410C;font:800 28px/1.15 "Baloo 2",Nunito,sans-serif;white-space:normal}.dau a{display:block;box-sizing:border-box;background:#C2410C;color:#fff;border-radius:99px;padding:12px 18px;text-decoration:none;font-weight:800}.dau.k a{width:100%}@media print{.dau{display:none!important}}';
  document.head.append(st); var o = document.createElement('div'); o.className = 'dau'; o.setAttribute('role', 'status'); document.body.append(o);
  var VE = new URL('../vuon-boo/', document.querySelector('script[src*="mon-boo.js"]').src).href, muc = function (b) { return [0, 100, 300, 600, 1000, 1500, 1800, 2200].filter(function (x) { return b.g >= x; }).length - 1; };
  function the(t, c) { var e = document.createElement(t); e.textContent = c; return e; }
  function gio() { var s = Math.max(0, Math.round((het - Date.now()) / 1000)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function ve() {
    if (!r) return; if (r.tt === 'choi') { o.className = 'dau'; o.replaceChildren(the('span', r.d[0] == null ? 'Đấu với ' + r.ban.n : 'Con đã nộp. Đang chờ ' + r.ban.n), the('b', gio())); return; }
    clearInterval(dh); clearTimeout(hen); var a = the('a', 'Về vườn Boo'); a.href = VE; a.onclick = function () { V.goi('dau_xem', { id: id, da: 1 }).catch(function () {}); };
    if (r.tt !== 'xong') { o.className = 'dau'; o.replaceChildren(the('span', 'Trận này đã đóng'), a); return; }
    var b = r.kq === -1 ? r.ban : null, i = document.createElement('img'); i.alt = ''; i.src = VE + 'hinh/h' + (b ? muc(b) : PKMon.muc(PKMon.tong(PKMon.be()))) + '.svg'; o.className = 'dau k'; o.setAttribute('role', 'dialog');
    o.replaceChildren(i, the('b', r.kq === 1 ? 'You win!' : r.kq === 0 ? 'It’s a draw!' : r.ban.n + ' wins!'), the('span', 'Con ' + (r.d[0] || 0) + ' : ' + (r.d[1] || 0) + ' ' + r.ban.n), the('span', r.kq === 1 ? 'Boo của con được thêm ' + r.gr + 'gr' : r.kq === 0 ? 'Không ai mất gr.' : 'Boo của con bớt ' + r.gr + 'gr. Làm một bài là lớn lại nhé.'), a);
  }
  function nhan(x) { if (!x.ok) { o.replaceChildren(the('span', x.error || 'Không thấy trận này.')); return; } r = x.tran; het = Date.now() + r.con * 1000; bai = (r.url.split('#')[1] || ''); if (r.d[0] != null) daNop = 1; ve(); }
  function hoi() { clearTimeout(hen); if (document.hidden) { hen = setTimeout(hoi, 5000); return; } V.goi('dau_xem', { id: id }).then(function (x) { nhan(x); if (x.ok && r.tt === 'choi') hen = setTimeout(hoi, daNop ? 5000 : 15000); }).catch(function () { hen = setTimeout(hoi, 10000); }); }
  function nop() { if (!cho) return; V.goi('dau_nop', { id: id, s: cho[0], n: cho[1] }).then(function (x) { if (!x.ok) return nhan(x); cho = null; nhan(x); hen = setTimeout(hoi, 4000); }).catch(function () { setTimeout(nop, 4000); }); }
  document.addEventListener('pk:score', function (e) { var d = e.detail || {}; if (daNop || !r || r.tt !== 'choi' || location.hash !== '#' + bai.replace(/^#/, '') || !(d.total > 0)) return; daNop = 1; clearTimeout(hen); cho = [+d.score, +d.total]; nop(); }, true);
  var dh = setInterval(function () { if (r && r.tt === 'choi') { ve(); if (Date.now() > het + 3000 && het) { het = Date.now() + 6e4; hoi(); } } }, 1000); hoi();
})();
