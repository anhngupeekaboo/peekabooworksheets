/* 🔮 BOO BIẾT TUỐT: Boo trả lời câu hỏi từ dữ liệu đang có trên trang (không gửi câu hỏi đi đâu, không dùng AI).
   PKBooChat.hoi(câu, C) → { t: lời Boo, ds: [dòng], img: dáng Boo (theme/boo), goi: [câu gợi ý], lop: mở bảng lớp này }
   C = { classes: lớp đang dạy (?list=1), res: kết quả bài tập (PKC.res), D: việc hôm nay (Apps Script boo), viec: các nhóm deadline,
         truc: [tên người đang trực], ten: hàm đổi tên gọi, nx: phiếu nhận xét chưa xong, hd: các mục hướng dẫn, gv: tên giáo viên (trang Giáo viên), nay: 'yyyy-mm-dd' }
   Không có học phí, lương: ai hỏi thì Boo chỉ sang đúng trang có mật khẩu. */
(function () {
  var WD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'], TH = ['Chủ nhật', 'thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy'];
  function no(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
  function dm(d) { return +d.slice(8, 10) + '/' + +d.slice(5, 7); }
  function cong(d, n) { return new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10); }
  function thu(d) { return new Date(d + 'T00:00:00Z').getUTCDay(); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function co(c, d) { return String(c.days || '').split(/\s*[–-]\s*/).indexOf(WD[thu(d)]) >= 0 && !(c.last && c.last < d); }
  /* lớp trong câu hỏi: đủ tên ("movers b9") hoặc chỉ mã ("b9"); trả về mọi lớp khớp */
  function timLop(q, L) {
    var k = function (s) { return no(s).replace(/ /g, '').replace(/^grf/, '').replace(/^(starter|mover|flyer)s/, '$1'); }, z = ' ' + q.replace(/\b(starter|mover|flyer)s\b/g, '$1') + ' ', dai = z.replace(/ /g, '');
    var het = L.filter(function (c) { var x = k(c.lop), i = x ? dai.indexOf(x) : -1; return i >= 0 && !/\d/.test(dai.charAt(i + x.length)); }); if (het.length) return het;
    return L.filter(function (c) { var m = no(c.lop).match(/\b([a-z]\d+)$/); return m && z.indexOf(' ' + m[1] + ' ') >= 0; });
  }
  /* cách làm chưa có trong trang Hướng dẫn */
  var THEM = [['', 'Điểm danh lớp', ['Bấm vào ô lớp để mở bảng của lớp.', 'Bấm Điểm danh, bé nào nghỉ thì bấm Vắng.', 'Bấm Lưu điểm danh.']],
    ['', 'Gửi bài cho lớp', ['Bấm Assign homework trên ô lớp, chọn Day.', 'Bấm Copy message, dán vào nhóm của lớp.', 'Quay lại Boo bấm Đã gửi, hoặc Không có bài.']]];
  function huongDan(q, C, it) {
    var BO = /^(cach|lam|sao|o|dau|the|nao|nhu|huong|dan|bam|vao|muon|cho|minh|em|co|chi|boo|oi|la|gi|de|thi|phai|duoc|khong|a|nha|nhe|voi|di|va|cua|toi|ban)$/, w = q.split(' ').filter(function (x) { return x && !BO.test(x); }), best = null;
    if (!w.length) return null;
    var cap = w.slice(1).map(function (x, i) { return w[i] + ' ' + x; });   /* từ ghép tiếng Việt: "điểm danh" khác "vinh danh" */
    (C.gv ? C.hd : THEM.concat(C.hd || [])).forEach(function (m) { var t = ' ' + no(m[1]) + ' ', s = ' ' + no(m[2].join(' ')) + ' ', d = w.reduce(function (n, x) { return n + (t.indexOf(' ' + x + ' ') >= 0 ? 3 : s.indexOf(' ' + x + ' ') >= 0 ? 1 : 0); }, 0) / w.length + cap.filter(function (x) { return t.indexOf(' ' + x + ' ') >= 0; }).length; if (cap.length && !cap.some(function (x) { return t.indexOf(' ' + x + ' ') >= 0 || s.indexOf(' ' + x + ' ') >= 0; })) return; if (!best || d > best.d) best = { d: d, m: m }; });
    if (!best || best.d < it) return null;
    return { t: best.m[1] + ' nè:', so: 1, ds: best.m[2].map(function (x) { return x.replace(/\*\*/g, ''); }), img: 'teacher' };
  }
  function lopNay(C, d, gv) {
    var a = d === C.nay && C.D && C.D.lop ? C.D.lop.map(function (x) { return { lop: x.lop, gv: x.gv, gio: x.gio }; }) : C.classes.filter(function (c) { return co(c, d); }).map(function (c) { return { lop: c.lop, gv: c.gv, gio: c.gio && c.gio[WD[thu(d)]] || '' }; });
    return a.filter(function (x) { return !gv || x.gv === gv; }).sort(function (a, b) { return a.gio < b.gio ? -1 : a.gio > b.gio ? 1 : 0; });
  }
  function motLop(c, q, C) {
    var r = (C.res || {})[c.lop], d = r && r.d[r.d.length - 1];
    if (/(nop|lam) bai|bai tap|chua (nop|lam)|ket qua|diem/.test(q)) {
      if (!d) return { t: 'Lớp ' + c.lop + ' chưa có bài nào được nộp nha.', img: 'thinking', lop: c.lop };
      var thieu = r.s.filter(function (_, i) { return !d.m[i]; }).map(function (s) { return s[1] || s[0].split(' ').slice(-1)[0]; });
      return thieu.length ? { t: c.lop + ', bài ' + d.t + ': còn ' + thieu.length + '/' + r.s.length + ' bé chưa nộp.', ds: [thieu.join(', ')], img: 'boc', lop: c.lop } : { t: c.lop + ', bài ' + d.t + ': cả lớp nộp đủ hết rồi, xịn quáaa!', img: 'quay', lop: c.lop };
    }
    var g = c.gio || {}, ds = [String(c.gv || 'Chưa rõ giáo viên') + (c.hs ? ', ' + c.hs + ' bé' : ''), 'Học ' + String(c.days || '').split(/\s*[–-]\s*/).map(function (x) { return x + (g[x] ? ' ' + g[x] : ''); }).join(', ')];
    if (c.buoi) ds.push('Đã tới buổi ' + c.buoi); if (c.test && c.test >= C.nay) ds.push('Test ngày ' + dm(c.test)); if (c.last) ds.push((c.last < C.nay ? 'Đã kết khoá ngày ' : 'Buổi cuối ngày ') + dm(c.last));
    if (d) { var n = Object.keys(d.m).length; ds.push('Bài ' + d.t + ': ' + n + '/' + r.s.length + ' bé đã nộp'); }
    return { t: 'Lớp ' + c.lop + ' hả, Boo thuộc lòng luôn:', ds: ds, img: 'bietuot', lop: c.lop };
  }
  function hoi(cau, C) {
    var q = no(cau), L = C.classes || [], D = C.D, vp = !C.gv, m, a;
    if (!q) return { t: 'Hỏi Boo đi, Boo nghe nèee.', img: 'bietuot' };
    if (/\b(hoc phi|luong|doanh thu|thu chi|chi phi)\b/.test(q)) return { t: 'Chuyện tiền nong Boo xin giữ bí mật nha. Xem ở đúng trang có mật khẩu giúp Boo.', img: 'pirate' };
    if (/\b(cach|lam sao|o dau|huong dan|the nao|bam vao dau|bam dau)\b/.test(q) && (m = huongDan(q, C, 1))) return m;
    a = timLop(q, L); if (a.length === 1) return motLop(a[0], q, C);
    if (a.length > 1) return { t: 'Có ' + a.length + ' lớp tên giống vậy, ý là lớp nào nè?', goi: a.slice(0, 6).map(function (c) { return c.lop; }), img: 'thinking' };
    if ((m = q.match(/\b([a-d]\d{1,3})\b/))) return { t: 'Boo tìm hoài không thấy lớp ' + m[1].toUpperCase() + (vp ? ' trong các lớp đang dạy.' : ' trong các lớp của cô.'), img: 'pairs' };
    if (vp && /diem danh/.test(q)) {
      if (!D) return { t: 'Boo chưa đọc được điểm danh hôm nay. Thử lại sau xíu nha.', img: 'cry' };
      a = D.lop.filter(function (x) { return !x.dd; }); if (!D.lop.length) return { t: 'Hôm nay không có lớp nào, khỏi điểm danh luôn!', img: 'cool' };
      return a.length ? { t: 'Còn ' + a.length + '/' + D.lop.length + ' lớp hôm nay chưa điểm danh:', ds: a.map(dong), img: 'het' } : { t: 'Điểm danh đủ ' + D.lop.length + ' lớp rồi, đỉnh của chóp!', img: 'quay' };
    }
    if (vp && /(gui|giao) bai/.test(q)) {
      if (!D) return { t: 'Boo chưa đọc được phần gửi bài hôm nay. Thử lại sau xíu nha.', img: 'cry' };
      a = D.lop.filter(function (x) { return !x.bg; });
      return a.length ? { t: 'Còn ' + a.length + ' lớp hôm nay chưa bấm Đã gửi bài:', ds: a.map(dong), img: 'nan' } : { t: 'Hôm nay không còn lớp nào phải gửi bài.', img: 'quay' };
    }
    if (vp && /\b(truc|ca lam|ai lam|lam viec)\b/.test(q) && D) {
      if (!D.ca.length) return { t: 'Hôm nay chưa thấy ai có ca trên Lịch văn phòng.', img: 'shocked' };
      return { t: (C.truc.length ? 'Giờ này có ' + C.truc.map(C.ten).join(', ') + '. ' : '') + 'Ca hôm nay:', ds: D.ca.map(function (x) { return C.ten(x.ten) + ': ' + x.g.map(function (g) { return g.join(' đến '); }).join(', '); }), img: 'office' };
    }
    if (/phieu nhan xet|nhan xet|report/.test(q)) {
      a = (C.nx || []).slice().sort(function (x, y) { return x.left - y.left; });
      return a.length ? { t: 'Còn ' + a.length + ' phiếu nhận xét chưa xong:', ds: a.map(function (x) { return x.lop + (x.gv ? ', ' + x.gv : '') + ': ' + (x.left < 0 ? 'trễ ' + -x.left + ' ngày' : x.left ? 'còn ' + x.left + ' ngày' : 'hạn hôm nay'); }), img: a[0].left < 0 ? 'boc' : 'mega' } : { t: 'Không còn phiếu nhận xét nào chờ. Giỏi quáaa!', img: 'quay' };
    }
    if (/\b(deadline|viec gi|con viec|viec hom nay)\b/.test(q)) {
      a = [].concat.apply([], (C.viec || []).map(function (g) { return g.ds.map(function (x) { return x.lop + ': ' + x.s; }); }));
      return a.length ? { t: 'Deadline đây người đẹp ơi:', ds: a, img: 'dieu' } : { t: 'Hết deadline rồi, đi uống trà sữa thôiii!', img: 'quay' };
    }
    if (/\b(test|thi)\b/.test(q)) { a = L.filter(function (c) { return c.test && c.test >= C.nay && c.test <= cong(C.nay, 14); }).sort(function (x, y) { return x.test < y.test ? -1 : 1; }); return a.length ? { t: 'Các lớp test trong 2 tuần tới:', ds: a.map(function (c) { return dm(c.test) + ': ' + c.lop + (c.gv ? ', ' + c.gv : ''); }), img: 'plan' } : { t: '2 tuần tới không có lớp nào test.', img: 'cool' }; }
    if (/ket khoa|hoc xong|buoi cuoi/.test(q)) { a = L.filter(function (c) { return c.last && c.last >= C.nay && c.last <= cong(C.nay, 14); }).sort(function (x, y) { return x.last < y.last ? -1 : 1; }); return a.length ? { t: 'Các lớp kết khoá trong 2 tuần tới:', ds: a.map(function (c) { return dm(c.last) + ': ' + c.lop + (c.gv ? ', ' + c.gv : ''); }), img: 'day' } : { t: 'Boo chưa thấy lớp nào kết khoá trong 2 tuần tới.', img: 'cute' }; }
    m = q.match(/\b(?:thu|t) ?([2-7])\b/) || q.match(/\bthu (hai|ba|tu|nam|sau|bay)\b/); var cn = /\bchu nhat\b|\bcn\b/.test(q), mai = /\bmai\b/.test(q);
    if (m || cn || mai || /\b(lop|day|hoc)\b.*\b(hom nay|bua nay|toi nay)\b|\b(hom nay|bua nay|toi nay)\b.*\b(lop|day|hoc)\b/.test(q)) {
      var d = C.nay, w = m ? (/\d/.test(m[1]) ? +m[1] - 1 : { hai: 1, ba: 2, tu: 3, nam: 4, sau: 5, bay: 6 }[m[1]]) : cn ? 0 : -1; if (w >= 0) while (thu(d) !== w) d = cong(d, 1); else if (mai) d = cong(d, 1);
      var gv = L.map(function (c) { return c.gv; }).filter(function (g, i, x) { return g && x.indexOf(g) === i; }).filter(function (g) { var t = no(g).replace(/^ms /, ''); return new RegExp('\\b(ms|co|miss|cua) ' + t + '\\b').test(q); }).sort(function (x, y) { return y.length - x.length; })[0];
      a = lopNay(C, d, gv); var ngay = (d === C.nay ? 'Hôm nay' : TH[thu(d)].charAt(0).toUpperCase() + TH[thu(d)].slice(1) + ' ' + dm(d)) + (gv ? ', ' + gv : '');
      return a.length ? { t: ngay + ' có ' + a.length + ' lớp:', ds: a.map(dong), img: 'teacher' } : { t: ngay + ' không có lớp nào.', img: 'sleepy' };
    }
    if (/\bphu dao\b/.test(q) && D && D.tuan) return { t: 'Lịch phụ đạo 2 tuần tới nè:', ds: D.tuan.pd.map(function (x) { return 'Tuần từ ' + dm(x.w) + ': ' + (x.n ? x.n + ' buổi' : 'chưa xếp buổi nào'); }), img: 'plan' };
    /* tám chuyện */
    if (/\b(met|buon|chan|stress|khoc|duoi)\b/.test(q)) return { t: pick(['Thương quáaa. Uống miếng nước, ăn miếng bánh rồi mình chiến tiếp nha.', 'Mệt thì nghỉ 5 phút đi, Boo canh deadline cho.', 'Boo cũng xỉu đây. Hai đứa mình cùng xỉu 1 phút rồi dậy nha.']), img: 'xiu' };
    if (/\b(doi|an gi|tra sua|uong gi|com)\b/.test(q)) return { t: pick(['Trà sữa ít đường, nhiều trân châu, nhiều tình thương.', 'Boo bói ra là bún bò. Tin Boo đi.', 'Ăn gì cũng được, miễn điểm danh xong rồi hãy ăn nha.']), img: 'bietuot' };
    if (/\b(xinh|dep|yeu|thuong|de thuong|cute)\b/.test(q)) return { t: pick(['Người đẹp hỏi thì câu nào cũng đẹp.', 'Boo biết mà. Mà deadline xong chưa đó?', 'Ngại ghêee. Yêu lại nè!']), img: 'dieu' };
    if (/\b(chuyen cuoi|cuoi|vui|joke|hai)\b/.test(q)) return { t: pick(['Vì sao quyển sách Toán buồn? Vì nó có quá nhiều vấn đề.', 'Con gì học tiếng Anh giỏi nhất? Con vẹt, vì cô nói gì nó cũng repeat after me.', 'Deadline là gì? Là thứ duy nhất luôn đến đúng giờ.']), img: 'laugh' };
    if (/\b(cam on|thank|thanks|gioi)\b/.test(q)) return { t: pick(['Có gì đâu, nghề của Boo mà.', 'Hì hì, Boo biết tuốt mà lị.']), img: 'cool' };
    if (/\b(ban la ai|boo la ai|la ai|ten gi)\b/.test(q)) return { t: 'Boo đây, thầy bói kiêm trưởng phòng nhắc deadline của Peekaboo.', img: 'bietuot' };
    if (/^(hi|hello|chao|alo|hey|boo|boo oi|e boo)\b/.test(q)) return { t: pick(['Deadline gì chưa người đẹp?', 'Chào người đẹp! Hỏi gì Boo cũng biết, trừ mấy cái Boo không biết.']), img: 'dieu', goi: goiY(C) };
    return huongDan(q, C, 1.5) || { t: pick(['Boo biết tuốt, mà câu này chưa ai chỉ Boo.', 'Quả cầu của Boo đang mờ. Hỏi câu khác nha.']) + ' Thử mấy câu này nè:', goi: goiY(C), img: 'xiu' };
  }
  function dong(x) { return (x.gio ? x.gio + ' ' : '') + x.lop + (x.gv ? ', ' + x.gv : ''); }
  function goiY(C) { return C.gv ? ['Hôm nay có lớp nào?', 'Phiếu nhận xét nào chưa xong?', 'Lớp nào sắp test?', 'Kể chuyện cười đi'] : ['Lớp nào chưa điểm danh?', 'Lớp nào chưa gửi bài?', 'Hôm nay ai trực?', 'Ngày mai có lớp nào?', 'Phiếu nhận xét nào chưa xong?', 'Kể chuyện cười đi']; }
  window.PKBooChat = { hoi: hoi, goiY: goiY };
})();
