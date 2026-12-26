/* Một ca học trong mục Lớp học hôm nay (Dashboard: tong/dash.js; Văn phòng, Giáo viên: office/board.js).
   PKCa({ ds: '2026-12-26', gio: '17:30' hoặc '17:30 - 19:00', chu: 'dòng tiêu đề ca', o: div.cls chứa các ô, css: lớp css của tiêu đề, en: true/false }) trả về 1 phần tử
   Ngày hôm nay: ca hết giờ thì ô xám nhạt và tự gập, ca đang học có nhãn "Đang học". Ca nào cũng có mũi tên ẩn/hiện; bấm rồi thì giữ nguyên theo ý người xem đến khi tải lại trang.
   Lịch chỉ ghi giờ bắt đầu thì tính ca dài 90 phút (giống cột giờ trên lịch dạy). */
(function () {
  var DAI = 90, MO = {}, so = 0;   /* MO: ca người xem đã bấm { 'ngày|giờ': đang mở } */
  var CSS = '.ca-h{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;max-width:100%;min-height:44px;padding:6px 0;line-height:1.3;color:inherit;font:inherit}.ca-h:focus-visible{outline:3px solid #F7921D;outline-offset:2px;border-radius:14px}' +
    '.ca-b{display:flex;flex-wrap:wrap;align-items:center;gap:4px 10px;min-width:0}.ca-t{min-width:0}.ca-m{flex:none;width:34px;height:34px;border-radius:50%;background:#fff;border:2px solid #33479C;color:#33479C;display:grid;place-items:center;box-sizing:border-box}.ca-m svg{width:16px;height:16px;transition:transform .15s}.ca-h[aria-expanded=false] .ca-m svg{transform:rotate(-90deg)}.ca-h:hover .ca-m{background:#FFF3C4}' +
    '.ca-n{font:800 14px/1.3 Nunito,sans-serif;border-radius:99px;padding:4px 12px}.ca-n:empty{display:none}.ca-dang .ca-n.tt{background:#0E7A5A;color:#fff}.ca-het .ca-n.tt{background:#E3E5EA;color:#4A4F60}.ca-n.dd{background:#FFE3DA;color:#8A2A12}' +
    '.ca-het .ca-t{color:#626779}.ca-het .ca-m{border-color:#8B90A0;color:#626779}.ca-o[hidden]{display:none!important}' +
    '.ca-het .ca-o>*{background:#F1F2F4!important;border-color:#D8DBE1!important}.ca-het .ca-o>*>:not(.dd-t){filter:grayscale(1);opacity:.78}.ca-het .ca-o .pill.solid{background:#D5D8DF;border-color:#D5D8DF;color:#23283A}@media(max-width:600px){.ca-o{margin-bottom:22px!important}}' +
    '@media(prefers-reduced-motion:reduce){.ca-m svg{transition:none}}';
  function el(t, c, k) { var e = document.createElement(t); if (c) e.className = c; if (k != null) e.textContent = k; return e; }
  function phut(s) { var m = String(s).match(/(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : null; }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  /* 'het' | 'dang' | '' (chưa tới giờ, ngày khác, chưa rõ giờ) */
  function tinh(ds, gio, luc) {
    var x = String(gio).split(/\s*[-–]\s*/), a = phut(x[0]), b = x[1] ? phut(x[1]) : null, n = luc.getHours() * 60 + luc.getMinutes();
    if (a == null || ds !== iso(luc)) return '';
    if (b == null) b = a + DAI;
    return n >= b ? 'het' : n >= a ? 'dang' : '';
  }
  window.PKCa = function (x) {
    if (!document.getElementById('ca-css')) { var s = el('style'); s.id = 'ca-css'; s.textContent = CSS; document.head.append(s); }
    var k = x.ds + '|' + x.gio, box = el('section'), h = el('h3', x.css), b = el('button', 'ca-h'), m = el('span', 'ca-m'), tt = el('span', 'ca-n tt'), dd = el('span', 'ca-n dd'), st;
    m.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5l6 6 6-6"/></svg>';
    b.type = 'button'; x.o.id = 'ca-' + (++so); x.o.classList.add('ca-o'); b.setAttribute('aria-controls', x.o.id);
    var bo = el('span', 'ca-b'); bo.append(el('span', 'ca-t', x.chu), tt, dd); b.append(m, bo); h.append(b); box.append(h, x.o);
    function mo(v) { b.setAttribute('aria-expanded', String(v)); x.o.hidden = !v; b.title = x.en ? (v ? 'Hide' : 'Show') : (v ? 'Ẩn ca này' : 'Hiện ca này'); dem(); }
    /* ca đã gập mà còn lớp chưa điểm danh thì vẫn nhắc trên tiêu đề (nhãn .dd-t: office/phudao.js) */
    function dem() { var n = x.o.hidden ? [].filter.call(x.o.querySelectorAll('.dd-t:not(.y)'), function (e) { return e.textContent; }).length : 0, t = n ? n + ' lớp chưa điểm danh' : ''; if (dd.textContent !== t) dd.textContent = t; }
    function ve() {
      var moi = tinh(x.ds, x.gio, new Date()); if (moi === st) return; st = moi;
      box.className = st ? 'ca-' + st : ''; tt.textContent = st === 'het' ? (x.en ? 'Finished' : 'Đã học xong') : st === 'dang' ? (x.en ? 'In class now' : 'Đang học') : '';
      mo(k in MO ? MO[k] : st !== 'het');
    }
    b.onclick = function () { MO[k] = x.o.hidden; mo(MO[k]); };
    new MutationObserver(dem).observe(x.o, { childList: true, subtree: true });
    ve();
    var gap = 0, hen = setInterval(function () { if (box.isConnected) { gap = 0; ve(); } else if (++gap > 1) clearInterval(hen); }, 20000);   /* bảng vẽ lại thì ca cũ thôi đếm giờ */
    return box;
  };
  PKCa.tinh = tinh;
})();
