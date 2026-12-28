/* ❓ Hướng dẫn sử dụng, nằm trong tài khoản (Dashboard, Văn phòng, Giáo viên), không có trang công khai.
   PKHD.mount(root, 'tong' | 'van-phong' | 'giao-vien'): vẽ các trang của tài khoản đó
   PKHD.nav(wb): nút ❓ Hướng dẫn trên thanh menu Văn phòng
   S: mỗi trang là [tên, [[tên nhóm, [các việc]], …]]
   Mỗi việc: [mascot theme/boo, tên việc, [các bước ngắn, tối đa 3]]; **chữ** = tên nút trên web, nên gọi theo tên mục, không tả vị trí trên menu
   Mỗi lần chỉ hiện một nhóm; gõ ô tìm thì tìm trong mọi nhóm của trang đang mở */
(function () {
  var S = {
    db: ['📊 Dashboard', [
      ['Xem nhanh', [
        ['center', 'Xem cả trung tâm', ['Mở **🏠 Tổng quan**.', 'Bấm ô màu để xem chi tiết.']],
        ['match', 'Lọc theo cô, cấp độ', ['Mở **🏠 Tổng quan**.', 'Chọn **📅 Ngày**, **👩‍🏫 Giáo viên**, **🎓 Cấp độ**.', 'Xem lại tất cả: **✕ Xoá lọc**.']],
        ['mega', 'Xem có gì mới', ['Bấm chuông **🔔**: bé vừa làm bài, video vừa ghi, ai vừa sửa gì.']],
        ['stars', 'Xem điểm mọi lớp', ['Mở **📊 Kết quả**, gõ tên lớp hoặc tên bé vào ô tìm.', 'Xem điểm từng bài: bấm tên bé.']],
        ['spell', 'Chữa bài viết', ['Mở **📊 Kết quả**, bấm **✍️ Bài viết**, chọn bài.', 'Bấm **Sửa ngay**, chạm chữ sai để sửa.', 'Bấm **Gửi học sinh**.']],
        ['quiz', 'Đề kiểm tra', ['Mở **📝 Đề kiểm tra** trong nhóm **📚 Tài liệu**, chọn cấp độ.', 'Speaking: bấm **Chấm Speaking**. Listening, Writing: bấm **Giao bài**, gửi link cho bé.', 'Xem điểm, lỗi sai, xếp lớp: bấm **Kết quả đã nộp**.']],
        ['office', 'Xem mật khẩu', ['Mở **👥 Tài khoản**, chọn **🔑 Dashboard**, **🏢 Văn phòng** hoặc **👩‍🏫 Giáo viên**.', 'Bấm **👁 Hiện** để xem, **🙈 Ẩn** để ẩn lại.', 'Cô nào quên: **Đặt lại mật khẩu**.']],
        ['office', 'Xem ai đã làm gì', ['Mở **🧾 Nhật ký thao tác** trong nhóm **👩‍🏫 Giáo viên & VP**.', 'Chọn tên hoặc ngày để lọc.']],
        ['office', 'Cấp tài khoản Văn phòng', ['Mở **👥 Tài khoản**, bấm **＋ Thêm tài khoản**.', 'Chọn tên, nhóm quyền, rồi gửi mật khẩu cho người đó. Tạo một lần cho cả nhóm: **👥 Tạo sẵn cho nhiều người**.', 'Có người nghỉ việc: bấm **Khoá**.']],
        ['laptop', 'Xem màn hình giáo viên', ['Mở **👩‍🏫 Giáo viên**, bấm tên cô.', 'Chỉ xem, không sửa được.']]
      ]],
      ['Lịch và lớp', [
        ['plan', 'Cho lớp nghỉ, đổi lịch', ['Mở **📅 Lịch dạy**, bấm vào lớp.', 'Bấm **OFF**, hoặc sửa rồi **Lưu**.', 'Nghỉ nhiều lớp: **Trung tâm OFF**.']],
        ['day', 'Đổi ngày bắt đầu', ['Mở **📅 Lịch dạy**, bấm vào lớp.', 'Bấm **📅 Đổi ngày bắt đầu**.']],
        ['starters', 'Thêm lớp phụ đạo', ['Mở **📅 Lịch dạy**.', 'Bấm **＋ Lớp phụ đạo**, chọn cô, ca, lương.', 'Có trợ giảng: **＋ Thêm TA**.']],
        ['tick', 'Chốt ca văn phòng', ['Mở **🕘 Lịch văn phòng**.', 'Bấm **🗓 Chọn ca tuần**, xem lại.', 'Bấm **🔒 Chốt lịch**.']],
        ['trophy', 'Kết khoá, lên cấp cả lớp', ['Mở **📋 Danh sách lớp**, bấm lớp.', 'Bấm **🏁 Kết khoá** hoặc **⬆️ Lên cấp độ mới**.']]
      ]],
      ['Tiền và báo cáo', [
        ['write', 'Ghi thu, chi', ['Mở **💸 Thu - Chi**.', 'Chọn **＋ Khoản thu** hoặc **－ Khoản chi**.', 'Điền rồi bấm **Dán vào sổ**.']],
        ['ket', 'Doanh thu, tính lương', ['Mở **🔒 Doanh thu** hoặc **🔒 Tính lương**.', 'Nhập mã, bấm **Mở**.', 'In lương: **🖨 Phiếu lương**.']],
        ['report', 'Báo cáo giáo viên', ['Mở **📋 Báo cáo GV**, bấm tên cô.', 'Sửa rồi bấm **Done**.', 'Trả lời phản hồi: **Đã xử lý**.']],
        ['read', 'Hồ sơ trung tâm', ['Mở **📁 Hồ sơ trung tâm**, nhập mã.', 'Bấm thư mục, rồi **＋ Tạo thư mục** hoặc **⬆ Tải lên**.', 'Bấm 🗑 để xóa khỏi web. Trên Drive vẫn còn.']]
      ]]
    ]],
    vp: ['🏢 Văn phòng', [
      ['Tài khoản', [
        ['office', 'Vào bằng tài khoản riêng', ['Chọn tên mình, nhập mật khẩu.', 'Đổi mật khẩu: **🔑 Change password**.', 'Quên mật khẩu: nhờ quản lý đặt lại.']]
      ]],
      ['Xem lớp', [
        ['match', 'Lọc theo cô, cấp độ', ['Mở **Các lớp**.', 'Chọn **📅 Ngày**, **👩‍🏫 Giáo viên**, **🎓 Cấp độ**.', 'Xem lại tất cả: **✕ Xoá lọc**.']]
      ]],
      ['Học sinh', [
        ['cute', 'Thêm học sinh mới', ['Mở **👧 Học sinh**, bấm **➕ Thêm học sinh mới**.', 'Chọn lớp, nhập thông tin.', 'Bấm **Thêm học sinh**.']],
        ['write', 'Sửa thông tin', ['Mở **👧 Học sinh**, bấm vào thẻ của bé.', 'Bấm **✏️ Sửa thông tin**, rồi **Lưu**.']],
        ['match', 'Chuyển lớp, nghỉ học', ['Bấm vào thẻ của bé.', 'Bấm **🔁 Chuyển lớp** hoặc **⏸️ Nghỉ học**.', 'Xác nhận.']],
        ['trophy', 'Vinh danh học sinh', ['Bấm vào thẻ của bé, bấm **🏆 Vinh danh**.', 'Chọn thành tích, bấm **Lưu**.', 'Chụp ảnh xong: **Đã chụp** ở ô lớp.']]
      ]],
      ['Điểm danh, phụ đạo', [
        ['day', 'Điểm danh', ['Ở ô lớp, bấm **📊 Xem kết quả**.', 'Bấm **Điểm danh**, chọn bé **Vắng**.', 'Bấm **Lưu điểm danh**.']],
        ['starters', 'Xếp lịch phụ đạo', ['Mở **🎟 Phụ đạo**.', 'Bấm **Copy link cho phụ huynh**, gửi Zalo.', 'Xếp giúp ba mẹ: **Nhập buổi**.']]
      ]],
      ['Học phí, thu chi', [
        ['love', 'Thu học phí', ['Mở **💰 Thu Học Phí**, bấm lớp.', 'Nhắc phụ huynh: **💬 Nhắc**.', 'Ghi tiền: **➕ Thu**.']],
        ['ket', 'Thu theo tháng, giảm giá', ['Bấm vào thẻ của bé, xem **💰 Học phí & sách**.', 'Bấm chế độ thu, chọn **📆 Thu theo tháng**.', 'Giảm giá: **✏️ Sửa**.']],
        ['write', 'Ghi thu, chi', ['Mở **💸 Thu - Chi**.', 'Chọn **＋ Khoản thu** hoặc **－ Khoản chi**.', 'Điền rồi bấm **Dán vào sổ**.']]
      ]],
      ['Kết khoá, phiếu', [
        ['mail', 'Gửi kết khoá: nhóm lớp', ['Mở **📋 Danh sách lớp**, bấm lớp, bấm **📣 Phiếu kết khoá**.', 'Chép tin nhắn, tải ảnh, gửi Zalo.', 'Bấm **✓ Đã gửi nhóm lớp**.']],
        ['hearteyes', 'Gửi kết khoá: phụ huynh', ['Trong **📣 Phiếu kết khoá**, mở **Riêng phụ huynh**.', 'Bấm tên bé cần gửi, chép tin nhắn của bé.', 'Bấm **✓ Đã gửi, sang bé tiếp**.']],
        ['pairs', 'Xác nhận phiếu nhận xét', ['Mở **📝 Phiếu nhận xét**.', 'Bấm lớp ở mục **Chờ mình xem**.', 'Bấm **Đủ rồi, xác nhận** hoặc **Báo cô sửa phiếu**.']],
        ['report', 'In phiếu nhận xét', ['Mở **📝 Phiếu nhận xét**.', 'Bấm lớp ở mục **Cần in**.', 'Bấm **In cả lớp** hoặc **In bé này**.']],
        ['road', 'In lộ trình', ['Mở **🎯 Lộ trình của bé**.']]
      ]],
      ['Bài tập, đề, tài liệu', [
        ['laptop', 'Giao bài về nhà', ['Ở ô lớp, bấm **Assign homework**.', 'Chọn Day, bấm **Copy message**.', 'Dán vào Zalo của lớp.']],
        ['quiz', 'Placement Test', ['Mở **📝 Đề kiểm tra**, chọn cấp độ.', 'Speaking: bấm **Chấm Speaking**. Listening, Writing: bấm **Giao bài**, gửi link cho bé.', 'Xem điểm, lỗi sai, xếp lớp: bấm **Kết quả đã nộp**.']],
        ['write', 'Lớp sắp kết khoá', ['Xem ô **⬆️ Lớp sắp kết khoá**.', 'Giáo viên chưa gửi: bấm **Nhắc**.', 'Đã gửi: bấm **Xếp lớp**, chọn bé, chọn lớp mới rồi bấm **Thêm**.']],
        ['tick', 'Nhận điểm Mock test', ['Xem ô **📝 Kết quả Mock test mới**.', 'Bấm **✓ Đã nhận kết quả**.']],
        ['read', 'Lấy sách, tài liệu', ['Mở **📚 Tài liệu giảng dạy**.', 'Bấm bìa sách, bấm tên file cần mở.', 'Sách Kids: bấm bìa là mở luôn.']]
      ]],
      ['Lịch và góp ý', [
        ['office', 'Sửa lịch dạy', ['Mở **📅 Lịch dạy**, bấm vào lớp.', 'Sửa rồi **Lưu**, hoặc bấm **OFF**.', 'Lỡ sai: **🕘 Lịch sử**, **↶ Hoàn tác**.']],
        ['wink', 'Chọn ca tuần tới', ['Mở **🕘 Lịch văn phòng**, bấm **🗓 Chọn ca tuần**.', 'Chọn tên, chọn ca.', 'Bấm **✓ Lưu, mình chọn xong**.']],
        ['chat', 'Góp ý của phụ huynh', ['Bấm chuông **🔔**.', 'Bấm **Gửi giáo viên**.']]
      ]]
    ]],
    gv: ['👩‍🏫 Giáo viên', [
      ['Dạy học', [
        ['teacher', 'Dạy bài', ['Ở ô lớp, bấm **Lesson plan**.', 'Tìm Day, bấm **Online exercises**.']],
        ['sign', 'Mở lesson plan lớp dạy thay', ['Tìm ô **🔁 Lớp dạy thay**.', 'Bấm **Lesson plan**.']],
        ['idea', 'Chữa Cambridge từng câu', ['Mở **🎓 Cambridge**, chọn Part.', 'Bấm **🎯 Từng câu**.', 'Bấm **✔ Kiểm tra**, rồi **Câu sau ▶**.']],
        ['starters', 'Dạy phụ đạo', ['Mở **🎟 Phụ đạo**, bấm buổi. Bấm **Xem vé** để xem bài cần dạy.', 'Chọn **Có mặt** hoặc **Vắng** cho từng bé.', 'Bấm **Lưu điểm danh**.']]
      ]],
      ['Bài tập và điểm', [
        ['stars', 'Xem điểm', ['Ở ô lớp, bấm **📊 Xem kết quả**.', 'Xanh là tốt, đỏ là cần giúp.']],
        ['chat', 'Nhắc bé nộp bài', ['Bấm **🔔 Nhắc bé chưa nộp**.', 'Dán vào Zalo của lớp.']],
        ['laptop', 'Giao bài luyện thi', ['Mở **🎓 Cambridge**, chọn bài.', 'Bấm **📤 Giao bài**, chọn lớp.', 'Bấm **📋 Copy tin nhắn**, gửi Zalo.']],
        ['spell', 'Chữa bài viết', ['Mở **✍️ Bài viết**, chọn bài.', 'Bấm **Sửa ngay**, chạm chữ sai để sửa.', 'Bấm **Gửi học sinh**.']],
        ['quiz', 'Placement Test', ['Mở **📝 Placement Test**, chọn cấp độ.', 'Speaking: bấm **Chấm Speaking**. Listening, Writing: bấm **Giao bài**, gửi link cho bé.', 'Xem điểm, lỗi sai, xếp lớp: bấm **Kết quả đã nộp**.']],
        ['write', 'Chọn kết quả cuối khoá', ['Lớp còn 2 buổi, không có Mock test: bấm **Chọn kết quả** ở khung đỏ.', 'Chọn cho từng bé, ghi chú nếu cần.', 'Bấm **Gửi văn phòng**.']],
        ['quiz', 'Gửi điểm Mock test', ['Sau buổi Mock test: bấm **Nhập điểm Mock test** ở khung tím.', 'Nhập số câu đúng. Cuối khoá: chọn kết quả cho từng bé.', 'Bấm **Gửi điểm cho văn phòng**.']]
      ]],
      ['Phiếu, lịch, tài khoản', [
        ['write', 'Viết phiếu nhận xét', ['Ở ô lớp, bấm **Report card** rồi gõ thẳng lên phiếu.', 'Bí ý: bấm **PNX mẫu** để xem phiếu mẫu, hoặc nhắn cho Boo.', 'Bấm **Kiểm tra lỗi**, qua bé khác bằng nút **›**.', 'Xong cả lớp: bấm **Hoàn thành**, xem lại rồi nộp.']],
        ['road', 'Xem lịch dạy', ['Bấm **📅 Teaching schedule**.', 'Chọn **My schedule** hoặc **Whole center**.']],
        ['report', 'Xem báo cáo', ['Bấm **📋 Báo cáo 2027**, bấm vào ô.', 'Có chỗ sai: **Gửi phản hồi**.']],
        ['trophy', 'Chụp ảnh vinh danh', ['Ô lớp nhắc tên bé cần chụp.', 'Chụp xong bấm **Đã chụp**.']],
        ['love', 'Trả lời góp ý', ['Bấm chuông **🔔**.', 'Bấm **Trả lời văn phòng**.']],
        ['wink', 'Đổi mật khẩu', ['Bấm **🔑 Change password**.', 'Nhập mật khẩu mới, bấm **Save**.']]
      ]]
    ]],
    hs: ['🧒 Học sinh, phụ huynh', [
      ['', [
        ['cute', 'Mở bài', ['Bấm link cô gửi.', 'Chọn **tên của con**.']],
        ['listen', 'Làm bài', ['Bật loa, bấm **Làm tiếp**.']],
        ['cheer', 'Nộp bài', ['Bấm **✅ Submit**, làm lại câu sai.', 'Bấm **Con làm xong rồi**.']],
        ['starters', 'Chọn lịch phụ đạo', ['Mở link, gõ tên con.', 'Chọn buổi, bấm **Xác nhận**.']]
      ]]
    ]]
  };
  var P = { tong: [['db'], ['vp'], ['gv', 'hs']], 'van-phong': [['vp'], ['hs']], 'giao-vien': [['gv'], ['hs']] };
  var BOO = new URL('../theme/boo/', document.currentScript.src).href;
  var CSS = '.phd{padding:18px 0 8px;color:#22264A}.phd button{font-family:inherit}.phd-top{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;margin-bottom:20px}.phd-top h2{margin:0;font-size:30px;line-height:1.15}' +
    '.phd-pg,.phd-nh{display:flex;flex-wrap:wrap;gap:8px}.phd-pg button,.phd-nh button{all:unset;box-sizing:border-box;cursor:pointer;font-weight:800;font-size:16px;padding:9px 18px;border-radius:999px;background:#fff;border:2px solid #33479C;color:#33479C}.phd-pg button[aria-pressed=true],.phd-nh button[aria-pressed=true]{background:#33479C;color:#fff}.phd button:focus-visible,.phd-q:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.phd-q{box-sizing:border-box;width:270px;max-width:100%;height:46px;margin-left:auto;padding:0 18px;border:2px solid #33479C;border-radius:999px;background:#fff;color:#22264A;font:700 16px Nunito,sans-serif}.phd-0{font-weight:700}' +
    '.phd ol{list-style:none;margin:0;padding:0;counter-reset:s}.phd li{counter-increment:s;position:relative;margin:0;padding:3px 0 0 46px;min-height:34px;font-size:17px;line-height:1.5}.phd li+li{margin-top:12px}.phd li b{color:#33479C}.phd li:before{content:counter(s);position:absolute;left:0;top:0;width:32px;height:32px;border-radius:50%;background:#33479C;color:#fff;font:800 17px/32px "Baloo 2",Nunito,sans-serif;text-align:center}' +
    '.phd-w{max-width:760px;margin:18px auto 0}.phd-w article{background:#fff;border-radius:24px;padding:16px 24px 20px;margin-bottom:12px}.phd-w h3{display:flex;align-items:center;gap:12px;margin:0 0 12px;font:800 21px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C}.phd-w h3 img{width:52px;height:50px;object-fit:contain;flex:none}.phd-nh{justify-content:center;margin-top:16px}.phd-nh button{border-color:transparent}.phd-nh button[aria-pressed=true]{background:#FFD400;color:#22264A}' +
    '@media(max-width:760px){.phd-top h2{font-size:25px}.phd-q{margin-left:0;width:100%}.phd-pg button,.phd-nh button{font-size:15px;padding:8px 14px}.phd-nh{justify-content:flex-start}.phd-w article{padding:14px 16px 18px}}';
  function css() { if (document.getElementById('phd-css')) return; var s = document.createElement('style'); s.id = 'phd-css'; s.textContent = CSS; document.head.append(s); }
  function bold(t) { return t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
  function boo(n) { return '<img src="' + BOO + n + '.png" alt="">'; }
  function buoc(x) { return '<h3>' + boo(x[0]) + '<span>' + x[1] + '</span></h3><ol>' + x[2].map(function (t) { return '<li>' + bold(t) + '</li>'; }).join('') + '</ol>'; }
  function fold(t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase(); }
  function mount(root, who) {
    if (root.firstChild) return; css();
    var pages = P[who], tr = 0, nh = 0, d = document.createElement('div'); d.className = 'phd';
    d.innerHTML = '<div class="phd-top"><h2>Hướng dẫn sử dụng</h2><input class="phd-q" type="search" placeholder="Tìm việc, ví dụ: phụ đạo" aria-label="Tìm trong hướng dẫn"></div><div class="phd-pg" role="group" aria-label="Trang hướng dẫn">' +
      pages.map(function (p) { return '<button type="button">' + (p.length > 1 ? '👩‍🏫 Giáo viên, học sinh' : S[p[0]][0]) + '</button>'; }).join('') + '</div><div class="phd-b"></div>';
    var o = d.querySelector('.phd-b'), q = d.querySelector('.phd-q'), bt = d.querySelectorAll('.phd-pg button');
    function ve() {
      var w = fold(q.value).split(/\s+/).filter(Boolean), g = [];
      [].forEach.call(bt, function (x, i) { x.setAttribute('aria-pressed', String(i === tr)); });
      pages[tr].forEach(function (k) { S[k][1].forEach(function (n) { g.push([n[0] || (pages[tr].length > 1 ? S[k][0] : ''), n[1]]); }); });
      var thanh = !w.length && g.length > 1 ? '<div class="phd-nh" role="group" aria-label="Nhóm việc">' + g.map(function (n, i) { return '<button type="button" data-n="' + i + '" aria-pressed="' + (i === nh) + '">' + n[0] + '</button>'; }).join('') + '</div>' : '';
      if (!w.length) g = [g[nh]];
      g = g.map(function (n) { return [n[0], n[1].filter(function (x) { var t = fold(x[1] + ' ' + x[2].join(' ')); return w.every(function (y) { return t.indexOf(y) >= 0; }); })]; }).filter(function (n) { return n[1].length; });
      o.innerHTML = thanh + (!g.length ? '<p class="phd-0">Không thấy việc này. Thử từ khác nhé.</p>' : '<div class="phd-w">' + g.map(function (n) { return n[1].map(function (x) { return '<article class="phd-k">' + buoc(x) + '</article>'; }).join(''); }).join('') + '</div>');
    }
    [].forEach.call(bt, function (x, i) { x.onclick = function () { tr = i; nh = 0; ve(); }; });
    q.oninput = ve;
    o.onclick = function (e) { var t = e.target.closest('button'); if (t) { nh = +t.dataset.n; ve(); o.querySelector('[data-n="' + nh + '"]').focus(); } };
    ve(); root.append(d);
  }
  function nav(wb) {
    var menu = document.querySelector('header nav'), box = document.createElement('div'), a = document.createElement('a');
    box.className = 'wr body'; box.hidden = true; wb.parentNode.append(box); a.href = '#huong-dan'; a.textContent = '❓ Hướng dẫn'; menu.append(a);
    a.onclick = function (e) {
      e.preventDefault(); [].forEach.call(wb.parentNode.children, function (x) { if (x !== box) x.hidden = true; }); [].forEach.call(menu.querySelectorAll('a'), function (x) { x.classList.toggle('on', x === a); });
      box.hidden = false; mount(box, 'van-phong'); scrollTo(0, 0);
    };
    menu.addEventListener('click', function (e) { var t = e.target.closest('a'); if (t && t !== a) { box.hidden = true; a.classList.remove('on'); } });
  }
  window.PKHD = { mount: mount, nav: nav };
})();
