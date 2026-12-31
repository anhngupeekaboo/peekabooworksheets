/* Gắn Boo Biết Tuốt (tro-ly/boo-hoi.js) vào trang.
   Trang học sinh: <script src="tro-ly/gan.js?v=1" data-web="cambridge" defer>. Trang nhân viên: gọi PKBooGan('dashboard' | 'van-phong' | 'giao-vien') sau khi đăng nhập; Lesson plan gọi từ assign/shell.js.
   Chỉ hiện ở trang ngoài cùng, không hiện trong khung nhúng. Không gắn vào trang làm bài: Boo im lặng khi bé đang làm bài.
   Sửa hs.js, office/huong-dan.js hoặc boo-hoi.js thì tăng ?v= ở dòng FILE. */
(function () {
  if (window.PKBooGan) return;
  var toi = document.currentScript, GOC = new URL('../', toi.src).href, da = 0;
  var FILE = ['tro-ly/hs.js?v=2', 'office/huong-dan.js?v=37', 'tro-ly/boo-hoi.js?v=1'];
  var CO = 'Chào cô! Cô cần làm việc gì, Boo chỉ từng bước nè.';
  var WEB = {   /* vai: bộ việc trong office/huong-dan.js, không có = việc của học sinh */
    dashboard: { vai: 'tong', chao: CO, goi: ['Có gì mới?', 'Gia hạn phiếu nhận xét trễ', 'In phiếu thu sao?', 'Xếp lớp cuối khoá'] },
    'van-phong': { vai: 'van-phong', chao: 'Chào người đẹp! Cần làm việc gì, Boo chỉ từng bước nè.', goi: ['Có gì mới?', 'In phiếu thu sao?', 'Điểm danh ở đâu?', 'Nhắn Zalo cho phụ huynh'] },
    'giao-vien': { vai: 'giao-vien', chao: CO, goi: ['Có gì mới?', 'Lớp bị khoá thì làm sao?', 'Chia đội trong lớp', 'Viết phiếu nhận xét'] },
    'lesson-plan': { vai: 'giao-vien', chao: CO, goi: ['Có gì mới?', 'Xem Course outline', 'Giao bài luyện thi', 'Xem điểm của lớp'] },
    cambridge: { chao: 'Chào con! Con cần Boo giúp gì nè?', goi: ['Có gì mới?', 'Nộp bài làm sao?', 'Làm sao có quà?', 'Luyện đề Movers ở đâu?'] },
    'goc-tu-hoc': { chao: 'Chào ba mẹ và con! Cần Boo giúp gì nè?', goi: ['Có gì mới?', 'Đăng nhập Razkids', 'Cài web lên điện thoại', 'Tra nghĩa của từ'] }
  };
  window.PKBooGan = function (ma) {
    var o = WEB[ma]; if (!o || da || window !== window.top) return; da = 1;
    var L = FILE.filter(function (f) { return o.vai || f.indexOf('huong-dan') < 0; });
    (function nap() {
      var f = L.shift(); if (!f) { PKBooHoi({ viec: o.vai ? PKHD.data(o.vai) : PKBooHoi.tuNhom(PKHD_HS), goi: o.goi, chao: o.chao, hs: o.vai ? 0 : 1 }); return; }
      var s = document.createElement('script'); s.src = GOC + f; s.onload = nap; document.head.append(s);
    })();
  };
  if (toi.dataset.web) PKBooGan(toi.dataset.web);
})();
