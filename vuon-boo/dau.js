/* ⚔️ Thách đấu Cambridge: chạy trên trang bài khi địa chỉ có ?dau=<mã trận> (mon-boo.js nạp). Thanh trên cùng: đấu với ai, còn bao lâu; lần nộp đầu của Part được gửi về vườn; bạn nộp xong thì hiện kết quả */
(function () {
  if (window.PKDau || !window.PKMon) return; window.PKDau = 1;
  var id = +(location.search.match(/[?&]dau=(\d+)/) || [])[1], V = PKMon.vuon, r = null, het = 0, hen = 0, daNop = 0, bai = '', cho = null;
  var st = document.createElement('style'); st.textContent = '.dau{position:fixed;left:50%;top:62px;width:max-content;transform:translateX(-50%);z-index:2147481500;display:flex;align-items:center;gap:12px;max-width:calc(100vw - 20px);box-sizing:border-box;background:#A3123B;color:#fff;border:3px solid #FFD204;border-radius:99px;padding:6px 16px;font:800 16px/1.3 Nunito,sans-serif}.dau b{color:#FFD204;font-size:19px;white-space:nowrap}.dau.k{border-radius:24px;flex-direction:column;top:50%;transform:translate(-50%,-50%);width:min(380px,calc(100vw - 24px));background:#FFF9DE;color:#22264A;border-color:#C2410C;box-shadow:0 0 0 200vmax #1F2D6Ed9;padding:20px;text-align:center;z-index:2147483640}.dau.k img{height:130px}.dau.k b{color:#C2410C;font:800 28px/1.15 "Baloo 2",Nunito,sans-serif;white-space:normal}.dau a{display:block;box-sizing:border-box;background:#C2410C;color:#fff;border-radius:99px;padding:12px 18px;text-decoration:none;font-weight:800}.dau.k a{width:100%}@media print{.dau{display:none!important}}';
  document.head.append(st); var o = document.createElement('div'); o.className = 'dau'; o.setAttribute('role', 'status'); document.body.append(o);
  var nv = function () { return !!(r && r.nv); }, x2 = function (h, n) { return nv() ? n : h; };   /* trận của giáo viên, TA, văn phòng: xưng bạn */
  var VE = new URL('../vuon-boo/', document.querySelector('script[src*="mon-boo.js"]').src).href, muc = function (b) { return [0, 100, 300, 600, 1000, 1500, 1800, 2200].filter(function (x) { return b.g >= x; }).length - 1; };
  function the(t, c) { var e = document.createElement(t); e.textContent = c; return e; }
  function gio() { var s = Math.max(0, Math.round((het - Date.now()) / 1000)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
  function ve() {
    if (!r) return; if (r.tt === 'choi') { o.className = 'dau'; o.replaceChildren(the('span', r.d[0] == null ? 'Đấu với ' + r.ban.n : x2('Con', 'Bạn') + ' đã nộp. Đang chờ ' + r.ban.n), the('b', gio())); return; }
    clearInterval(dh); clearTimeout(hen); var a = the('a', 'Về vườn Boo'); a.href = VE; a.onclick = function () { V.goi('dau_xem', { id: id, da: 1 }).catch(function () {}); };
    if (r.tt !== 'xong') { o.className = 'dau'; o.replaceChildren(the('span', 'Trận này đã đóng'), a); return; }
    var b = r.kq === -1 ? r.ban : null, i = document.createElement('img'); i.alt = ''; i.src = VE + 'hinh/' + (b ? b.l + muc(b) : nv() ? r.toi.l + muc(r.toi) : 'h' + PKMon.muc(PKMon.tong(PKMon.be()))) + '.svg'; o.className = 'dau k'; o.setAttribute('role', 'dialog');
    o.replaceChildren(i, the('b', r.kq === 1 ? 'You win!' : r.kq === 0 ? 'It’s a draw!' : r.ban.n + ' wins!'), the('span', x2('Con ', 'Bạn ') + (r.d[0] || 0) + ' : ' + (r.d[1] || 0) + ' ' + r.ban.n), the('span', r.kq === 1 ? 'Boo của ' + x2('con', 'bạn') + ' được thêm ' + r.gr + 'gr' : r.kq === 0 ? 'Không ai mất gr.' : 'Boo của ' + x2('con', 'bạn') + ' bớt ' + r.gr + 'gr. Làm một bài là lớn lại nhé.'), a);
  }
  /* giáo viên bấm My class trong vườn: bé đang đấu cũng nhận được, trận đấu vẫn giữ giờ */
  var gm = ''; function goi(g) {
    if (!g || g.tl !== null || gm === g.ma) return; gm = g.ma; var h = document.createElement('div'), ad = g.lop[0] === '@', y = the('a', ad ? 'Yes, tới ngay' : 'Yes, con về lớp'), n = the('a', ad ? 'Đấu xong mình tới' : 'Đấu xong con về'), i = document.createElement('img'), tra = function (ok) { return V.goi('lop_tl', { ma: g.ma, ok: ok }); };
    h.className = 'dau k'; h.setAttribute('role', 'dialog'); i.alt = ''; i.src = VE + 'hinh/' + (ad ? 'd4' : 't' + muc({ g: g.g })) + '.svg'; y.href = VE; n.href = '#'; n.style.cssText = 'background:#fff;color:#32469D;border:2px solid #32469D';
    y.onclick = function (e) { e.preventDefault(); tra(1).then(function () { location.href = VE; }).catch(function () { y.textContent = 'Mạng đang chậm, bấm lại nhé'; }); }; n.onclick = function (e) { e.preventDefault(); h.remove(); tra(0).catch(function () {}); };
    h.replaceChildren(i, the('b', g.gv + (ad ? ' gọi bạn' : ' gọi con về lớp')), the('span', 'Trận đấu vẫn tính giờ. ' + (ad ? 'Bạn' : 'Con') + ' quay lại trước khi hết giờ thì vẫn làm tiếp được.'), y, n); document.body.append(h);
  }
  function nhan(x) { if (x.ok) goi(x.goi); if (!x.ok) { o.replaceChildren(the('span', x.error || 'Không thấy trận này.')); return; } r = x.tran; het = Date.now() + r.con * 1000; bai = (r.url.split('#')[1] || ''); if (r.d[0] != null) daNop = 1; ve(); }
  function hoi() { clearTimeout(hen); if (document.hidden) { hen = setTimeout(hoi, 5000); return; } V.goi('dau_xem', { id: id }).then(function (x) { nhan(x); if (x.ok && r.tt === 'choi') hen = setTimeout(hoi, daNop ? 5000 : 10000); }).catch(function () { hen = setTimeout(hoi, 10000); }); }
  function nop() { if (!cho) return; V.goi('dau_nop', { id: id, s: cho[0], n: cho[1] }).then(function (x) { if (!x.ok) return nhan(x); cho = null; nhan(x); hen = setTimeout(hoi, 4000); }).catch(function () { setTimeout(nop, 4000); }); }
  document.addEventListener('pk:score', function (e) { var d = e.detail || {}; if (daNop || !r || r.tt !== 'choi' || location.hash !== '#' + bai.replace(/^#/, '') || !(d.total > 0)) return; daNop = 1; clearTimeout(hen); cho = [+d.score, +d.total]; nop(); }, true);
  var dh = setInterval(function () { if (r && r.tt === 'choi') { ve(); if (Date.now() > het + 3000 && het) { het = Date.now() + 6e4; hoi(); } } }, 1000); hoi();
})();
