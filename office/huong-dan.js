/* ❓ Hướng dẫn sử dụng, nằm trong tài khoản (Dashboard, Văn phòng, Giáo viên), không có trang công khai.
   PKHD.mount(root, 'tong' | 'van-phong' | 'giao-vien'): vẽ các trang của tài khoản đó
   PKHD.nav(wb): nút ❓ Hướng dẫn trên thanh menu Văn phòng
   S: mỗi trang là [tên, [[tên nhóm, [các việc]], …]]
   Mỗi việc: [mascot theme/boo, tên việc, [các bước], ngày thêm (không bắt buộc)]; **chữ** = tên nút trên web, nên gọi theo tên mục, không tả vị trí trên menu
   Việc có ngày thêm thì hiện nhãn "Mới" trong MOI ngày */
(function () {
  var S = {
    db: ['📊 Dashboard', [
      ['Xem nhanh', [
        ['center', 'Xem nhanh cả trung tâm', ['Mở **🏠 Tổng quan**.', 'Bấm 4 ô màu để xem chi tiết: lớp hôm nay, lớp chưa điểm danh, bé vắng, bé chờ phụ đạo.', 'Đổi ngày để xem lớp ngày khác.']],
        ['mega', 'Xem ai vừa sửa gì', ['Bấm chuông **🔔** góc phải.', 'Xem tên bé, người sửa và giờ sửa.']],
        ['stars', 'Xem điểm mọi lớp', ['Mở **📊 Kết quả**, bấm tên lớp.', 'Bấm **👧 Tất cả học sinh** để tìm một bé hoặc xem bé nào thiếu nhiều bài.', 'Bấm tên bé để xem từng bài.'], '2026-12-25'],
        ['laptop', 'Xem màn hình của giáo viên', ['Mở **👩‍🏫 Giáo viên**, bấm tên cô.', 'Bạn thấy đúng trang của cô. Chỉ xem, không lưu thay đổi.', 'Bấm lại tên cô để về màn hình đầu.'], '2026-12-25']
      ]],
      ['Lịch và lớp', [
        ['plan', 'Cho lớp nghỉ, đổi lịch', ['Mở **📅 Lịch dạy**, bấm vào lớp.', 'Bấm **OFF** hoặc sửa rồi **Lưu**.', 'Nghỉ nhiều lớp: **Giáo viên OFF** hoặc **Trung tâm OFF**.']],
        ['plan', 'Đổi ngày bắt đầu, thêm phụ đạo', ['Mở **📅 Lịch dạy**, bấm vào lớp, bấm **Đổi ngày bắt đầu**.', 'Phụ đạo: bấm **＋ Lớp phụ đạo**, chọn cô, ca, lương.', 'Bấm **＋ Thêm TA** cho từng trợ giảng.']],
        ['tick', 'Chốt ca văn phòng', ['Mở **🕘 Lịch văn phòng**, bấm **🗓 Chọn ca tuần**.', 'Mọi người chọn xong, máy tự gửi Gmail báo bạn. Xem lại, sửa nếu cần.', 'Bấm **🔒 Chốt lịch**.']],
        ['trophy', 'Kết khoá, lên cấp cả lớp', ['Mở **📋 Danh sách lớp**, tìm lớp.', 'Bấm **🏁 Kết khoá** hoặc **⬆️ Lên cấp độ mới**.', 'Kiểm tra rồi bấm nút **Xác nhận**.']]
      ]],
      ['Tiền và báo cáo', [
        ['write', 'Ghi khoản thu, khoản chi', ['Mở **💸 Thu - Chi**, chọn **＋ Khoản thu** hoặc **－ Khoản chi**.', 'Điền nội dung, số tiền, bấm **Dán vào sổ**.', 'Tổng thu, tổng chi của tháng ở đầu trang. Lương xem ở **🔒 Doanh thu**.'], '2026-12-25'],
        ['ket', 'Doanh thu, tính lương', ['Mở **🔒 Doanh thu** hoặc **🔒 Tính lương**.', 'Nhập mã riêng, bấm **Mở**.', 'Doanh thu: chọn 1 trong 3 kiểu xem, hoặc **So sánh năm**.', 'In lương: bấm **🖨 Phiếu lương**.']],
        ['report', 'Báo cáo giáo viên', ['Mở **📋 Báo cáo GV**, bấm vào ô để xem chi tiết.', 'Bấm tên cô, chọn tháng, sửa rồi bấm **Done**. Trang của cô tự đổi theo.', 'Cô phản hồi: xem ở cuối trang, trả lời rồi bấm **Đã xử lý**.']]
      ]]
    ]],
    vp: ['🏢 Văn phòng', [
      ['Nhập thông tin học sinh', [
        ['cute', 'Thêm học sinh mới', ['Mở **👧 Học sinh**, bấm **➕ Thêm học sinh mới**. Hoặc bấm **👧 Học sinh** ở ô lớp để thêm thẳng vào lớp đó.', 'Chọn **Lớp**, nhập **Họ và tên**. Hai ô này bắt buộc.', 'Nhập thêm tên tiếng Anh, ngày sinh, phụ huynh, số điện thoại, địa chỉ, ghi chú.', 'Chọn **người sửa**, bấm **Thêm học sinh**. Học phí và sách tự điền theo lớp.'], '2026-12-25'],
        ['write', 'Sửa thông tin học sinh', ['Mở **👧 Học sinh**, tìm theo tên, số điện thoại hoặc lớp, bấm vào thẻ của bé.', 'Bấm **✏️ Sửa thông tin**, sửa ô cần đổi.', 'Chọn **người sửa**, bấm **Lưu**.', 'Đổi tên bé thì học phí, điểm danh, bài tập và phiếu cũ tự đổi theo.'], '2026-12-25'],
        ['pairs', 'Xem hồ sơ của một bé', ['Mở **👧 Học sinh**, bấm vào thẻ của bé.', 'Thẻ có thông tin, học phí, điểm danh, bài tập về nhà và phiếu nhận xét.', 'Bấm **📞** để gọi phụ huynh.'], '2026-12-25'],
        ['match', 'Chuyển lớp, nghỉ học, lên cấp', ['Mở **👧 Học sinh**, tìm bé, bấm vào thẻ.', 'Bấm **🔁 Chuyển lớp**, **⏸️ Nghỉ học** hoặc **⬆️ Lên cấp độ mới**.', 'Nghỉ học thì ghi lý do. Chọn **người sửa** rồi xác nhận.', 'Bé quay lại thì bấm **▶️ Học lại**.']]
      ]],
      ['Vinh danh và góp ý', [
        ['trophy', 'Ghi vinh danh học sinh', ['Mở **👧 Học sinh**, bấm vào thẻ của bé, bấm **🏆 Vinh danh**.', 'Bấm một thành tích gợi ý, ví dụ Cambridge Movers 15 khiên, hoặc tự gõ.', 'Chọn ngày nhận giải (không bắt buộc), **người sửa**, rồi bấm **Lưu**.', 'Giáo viên của lớp nhận thông báo. Thành tích tự vào **Học sinh đạt giải** của Báo cáo giáo viên.'], '2026-12-25'],
        ['camera', 'Chụp ảnh vinh danh', ['Ngày bé có lớp, ô lớp hiện **📸 Chụp ảnh vinh danh cho bé**.', 'Chụp xong bấm **Đã chụp**. Bấm nhầm thì bấm **Chưa chụp**.', 'Ghi sai thành tích: mở thẻ của bé, phần **🏆 Vinh danh**, bấm **Xoá** rồi ghi lại.'], '2026-12-25'],
        ['chat', 'Chuyển góp ý của phụ huynh', ['Bấm chuông **🔔**, xem phần **💌 Góp ý của phụ huynh**.', 'Bấm **Gửi giáo viên**, sửa lời nếu cần rồi gửi.', 'Cô trả lời thì chuông báo lại.']]
      ]],
      ['Điểm danh, phụ đạo', [
        ['day', 'Điểm danh', ['Ở ô lớp, bấm **📊 Xem kết quả**, rồi bấm **Điểm danh**.', 'Bé nào vắng thì bấm **Vắng**.', 'Bấm **Lưu điểm danh**. Bé vắng tự vào danh sách chờ phụ đạo.'], '2026-12-25'],
        ['starters', 'Xếp lịch phụ đạo', ['Mở **🎟 Phụ đạo**, bấm **Copy link cho phụ huynh**, gửi Zalo.', 'Ba mẹ tự chọn buổi trong lịch 2 tuần.', 'Ba mẹ gọi điện: tìm bé trong bảng, bấm **Nhập buổi**, chọn buổi rồi **Lưu**.', 'Có ô **Cần xác nhận tên** thì bấm **Đúng bé này**, hoặc **Nhập lại**.'], '2026-12-25']
      ]],
      ['Thu tiền', [
        ['love', 'Thu học phí', ['Mở **💰 Thu Học Phí**, bấm ô lớp.', '**💬 Nhắc**: chép tin nhắn cho phụ huynh, gửi Zalo xong bấm **✅ Đã gửi, ghi lại**.', '**➕ Thu**: ghi số tiền, ngày thu, số hoá đơn, chọn **Người nhập hoá đơn**, bấm **Ghi vào KHOAN THU**.', 'Khoản vừa ghi hiện trên cùng ở **✅ Mới thu**. Bấm tên bé để xem lại.'], '2026-12-25'],
        ['ket', 'Thu theo tháng, giảm giá', ['Mở thẻ của bé, xem phần **💰 Học phí & sách**.', 'Bấm chế độ thu, chọn **📆 Thu theo tháng**, chọn số tháng và ngày thu kỳ đầu, rồi **Lưu**.', 'Giảm giá hoặc sửa số tiền: bấm **✏️ Sửa**, điền số rồi **Lưu**.', 'Lớp đã kết khoá mà còn thiếu tiền: xem ở **🕓 Khoá cũ còn nợ**.'], '2026-12-25'],
        ['write', 'Ghi khoản thu, khoản chi', ['Mở **💸 Thu - Chi**, chọn **＋ Khoản thu** hoặc **－ Khoản chi**.', 'Điền nội dung, số tiền. Học phí thì ghi ở **💰 Thu Học Phí**.', 'Chọn **người ghi**, bấm **Dán vào sổ**. Ghi sai thì bấm **✏️**.', 'Khoản chi ghi xong thì ẩn số tiền, chỉ Dashboard xem được.'], '2026-12-25']
      ]],
      ['Bài tập, đề và tài liệu', [
        ['mail', 'Giao bài về nhà', ['Ở ô lớp, bấm **Assign homework**.', 'Chọn Day, bấm **Copy message**.', 'Dán vào nhóm Zalo của lớp.']],
        ['quiz', 'Cho bé mới làm Placement Test', ['Mở **📝 Đề kiểm tra**, tìm cấp độ và đề.', 'Làm ở nhà: bấm **📤 Giao bài** để chép link, dán vào Zalo. Làm trên giấy: bấm **🖨 In đề**.', 'Bé nộp xong, xem ở **📊 Kết quả Placement Test**. Chấm lại Writing, ghi chú xếp lớp rồi bấm **💾 Lưu**.', 'Test Speaking: tải **Phiếu chấm**, **Câu hỏi test** và **Tranh** cũng ở mục này.'], '2026-12-25'],
        ['tick', 'Mở đề Mock test, nhận điểm', ['Mở **📝 Đề kiểm tra**, chọn cấp độ ở phần **Mock test**.', 'Cô gửi điểm thì trang các lớp hiện **📝 Kết quả Mock test mới**.', 'Xem điểm, chọn **người nhận**, bấm **✓ Đã nhận kết quả**.'], '2026-12-25'],
        ['stars', 'Xem kết quả, bài viết', ['Mở **📊 Kết quả**, bấm tên lớp, hoặc **👧 Tất cả học sinh** để tìm một bé.', 'Mở **✍️ Bài viết** để xem bài nào chưa chữa.'], '2026-12-25'],
        ['read', 'Lấy sách, audio, tài liệu', ['Mở **📚 Tài liệu giảng dạy**, tìm cấp độ.', 'Bấm **📂 Mở thư mục** để vào Drive, hoặc bấm tên sách.', 'Sách Kids chỉ xem, tài liệu khác tải về được.'], '2026-12-25'],
        ['mega', 'Gửi link Cambridge, tự học', ['Bấm **🎓 Cambridge practice** hoặc **🏡 Self-study at home**.', 'Bảng hiện mã QR và poster. Tải về gửi phụ huynh, hoặc in ra dán ở lớp.']]
      ]],
      ['Lịch và phiếu', [
        ['office', 'Sửa lịch dạy', ['Mở **📅 Lịch dạy**, bấm vào lớp.', 'Sửa rồi **Lưu**, hoặc bấm **OFF**.', 'Lỡ sai: vào **🕘 Lịch sử**, bấm **↶ Hoàn tác**.', 'Gửi lịch cho giáo viên: bấm **🖨 In / Gửi nhóm**.']],
        ['wink', 'Chọn ca tuần tới', ['Mở **🕘 Lịch văn phòng**, bấm **🗓 Chọn ca tuần**.', 'Chọn tên mình, chọn ca từng ngày. Giống tuần trước thì bấm **📋 Chép ca tuần trước**.', 'Bấm **✓ Lưu, mình chọn xong**. Đủ mọi người thì máy tự báo quản lý.']],
        ['pairs', 'Xem và xác nhận phiếu nhận xét', ['Bấm Boo **PNX cần làm** ở mép phải.', 'Lớp chưa nộp: bấm **Nhắc cô**. Lớp đã nộp: bấm **Xem phiếu**.', 'Thấy đủ thì bấm **Đủ rồi, xác nhận**. Thiếu thì bấm **Còn thiếu, báo cô**.'], '2026-12-25'],
        ['mail', 'Gửi kết khoá cho nhóm lớp', ['Mở **📋 Danh sách lớp**, bấm tên lớp, bấm **📣 Phiếu kết khoá**.', 'Chọn **người gửi**. Lớp ôn thi thì nhập điểm trước.', 'Ở **Nhóm lớp**, web soạn sẵn tin nhắn và ảnh. Bấm **📋 Chép tin nhắn** và **⬇️ Tải ảnh**, gửi vào Zalo nhóm.', 'Gửi xong bấm **✓ Đã gửi nhóm lớp**.'], '2026-12-25'],
        ['love', 'Gửi kết khoá cho từng phụ huynh', ['Trong **📣 Phiếu kết khoá**, mở **Riêng phụ huynh**.', 'Web hiện tên các bé cần gửi. Bé đã gửi có dấu **✓**.', 'Bấm tên bé, web hiện tin nhắn và ảnh của bé đó. Xem lại học phí rồi chép tin, tải ảnh, gửi Zalo.', 'Bấm **✓ Đã gửi, sang bé tiếp** để tới bé chưa gửi.'], '2026-12-25'],
        ['report', 'In phiếu, in lộ trình', ['Phiếu: bấm **Report cards** ở ô lớp, rồi **PDF**.', 'Lộ trình: mở **🎯 Lộ trình của bé**, nhập tên, lớp, cấp độ, ngày học, bấm **🖨 In để tư vấn**.', 'Nhập mật khẩu văn phòng.']]
      ]]
    ]],
    gv: ['👩‍🏫 Giáo viên', [
      ['Dạy trên lớp', [
        ['teacher', 'Dạy bài', ['Ở ô lớp, bấm **Lesson plan**.', 'Tìm Day cần dạy.', 'Bấm **Online exercises** để mở bài tập.']],
        ['sign', 'Lesson plan báo cần đăng nhập', ['Lesson plan đã khoá. Đăng nhập trang Teacher trước, rồi mở lesson plan từ ô lớp.', 'Cô mở được cấp độ mình đang dạy.', 'Dạy thay: mở từ ô **🔁 Lớp dạy thay**. Dạy phụ đạo: mở từ vé của bé ở **🎟 Phụ đạo**.', 'Dạy thay, phụ đạo mở được từ 14 ngày trước đến 7 ngày sau buổi dạy.'], '2026-12-25'],
        ['idea', 'Chữa bài Cambridge từng câu', ['Mở **🎓 Cambridge**, chọn Part, bấm **🎯 Từng câu**.', 'Chọn đáp án rồi bấm **✔ Kiểm tra**, hoặc bấm **💡 Đáp án**.', 'Bấm **Câu sau ▶**. Muốn xem hết thì bấm **📄 Cả bài**.', 'Học sinh không thấy các nút này.'], '2026-12-25'],
        ['starters', 'Dạy phụ đạo', ['Mở **🎟 Phụ đạo**, bấm buổi của cô, bấm tên bé.', 'Vé của bé ghi phần cần học, có link lesson plan và bài bé đã làm.', 'Học xong bấm **Có mặt** hoặc **Vắng**, ghi chú, rồi bấm **Lưu buổi phụ đạo**.', 'Bé của lớp cô cần phụ đạo: bấm tên bé ở ô **LỚP PHỤ ĐẠO** để ghi nội dung cần hỗ trợ.'], '2026-12-25']
      ]],
      ['Bài tập và điểm', [
        ['stars', 'Xem điểm', ['Ở ô lớp, bấm **📊 Xem kết quả**.', 'Xanh là tốt, đỏ là cần giúp thêm.', 'Xem mọi bé của cô: mở **📊 Kết quả**.']],
        ['chat', 'Nhắc bé nộp bài', ['Bấm **🔔 Nhắc bé chưa nộp**.', 'Dán vào nhóm Zalo của lớp.']],
        ['laptop', 'Giao bài luyện thi', ['Mở **🎓 Cambridge**, chọn Part hoặc đề.', 'Bấm **📤 Giao bài**, chọn lớp, chọn bé.', 'Bấm **📋 Copy tin nhắn**, gửi Zalo.']],
        ['spell', 'Chữa bài viết', ['Mở **✍️ Bài viết**, chọn bài.', 'Bấm **Sửa ngay** hoặc **Sửa trên lớp**.', 'Bấm **Tìm lỗi**, hoặc chạm vào chữ sai để sửa. Bài chụp ảnh thì tải ảnh về sửa rồi up lên.', 'Ghi nhận xét, bấm **Gửi học sinh**.'], '2026-12-25'],
        ['quiz', 'Gửi điểm Mock test', ['Hôm có Mock test, ô lớp hiện nút **Ghi điểm Mock test**.', 'Nhập số câu đúng, máy tự tính phần trăm. Bé vắng thì để trống.', 'Bấm **Gửi điểm cho văn phòng**.'], '2026-12-25']
      ]],
      ['Phiếu, lịch và tài khoản', [
        ['write', 'Viết phiếu nhận xét', ['Bấm **Report card**, viết cho từng bé.', 'Bấm **Save**.', 'Lớp kết khoá: viết đủ thì bấm **✔ Done**, hoặc bấm Boo **PNX cần làm** rồi **Nộp phiếu**.', 'Peekaboo xem xong, chuông **🔔** báo đã ghi nhận hoặc cần bổ sung.'], '2026-12-25'],
        ['road', 'Xem lịch dạy', ['Bấm **📅 Teaching schedule**.', '**My schedule**: lịch của cô.', '**Whole center**: cả trung tâm.']],
        ['report', 'Xem báo cáo, báo sai số liệu', ['Bấm **📋 Báo cáo 2027**.', 'Bấm vào ô để xem chi tiết, ví dụ ngày đi trễ.', 'Có chỗ sai: ghi ngay trong ô đó, bấm **Gửi phản hồi**.']],
        ['trophy', 'Chụp ảnh vinh danh', ['Bấm chuông **🔔** để xem bé nào được vinh danh.', 'Ngày bé có lớp, ô lớp hiện lời nhắc chụp ảnh.', 'Chụp xong bấm **Đã chụp**.']],
        ['love', 'Đọc góp ý của phụ huynh', ['Bấm chuông **🔔**, xem phần **💌 Góp ý của phụ huynh gửi cô**.', 'Bấm **Trả lời văn phòng**, ghi nội dung.', 'Bấm **Gửi trả lời**.']],
        ['wink', 'Đổi mật khẩu', ['Bấm **🔑 Change password** cạnh **Log out**.', 'Nhập mật khẩu cũ, rồi mật khẩu mới 2 lần.', 'Bấm **Save**. Quên mật khẩu thì nhắn quản lý.']]
      ]]
    ]],
    hs: ['🧒 Học sinh, phụ huynh', [
      ['', [
        ['cute', 'Mở bài', ['Bấm link cô gửi trong Zalo.', 'Chọn **tên của con**.']],
        ['listen', 'Làm bài', ['Bật loa, bấm **Làm tiếp**.', 'Làm lần lượt từng Exercise.']],
        ['cheer', 'Nộp bài', ['Bấm **✅ Submit**, làm lại câu sai.', 'Bấm **Con làm xong rồi**. Điểm tự gửi cho cô.']],
        ['starters', 'Chọn lịch phụ đạo', ['Ba mẹ mở link phụ đạo Peekaboo gửi, gõ tên con.', 'Chọn buổi trong lịch 2 tuần, bấm **Xác nhận**.', 'Đổi hoặc huỷ được đến hết ngày trước buổi học.'], '2026-12-25']
      ]]
    ]]
  };
  var P = { tong: [['db'], ['vp'], ['gv', 'hs']], 'van-phong': [['vp'], ['hs']], 'giao-vien': [['gv'], ['hs']] };
  var MOI = 14;
  var BOO = new URL('../theme/boo/', document.currentScript.src).href;
  var COL = ['#FFE3EC', '#E0F0FF', '#E2F7E6', '#FFF0C9', '#ECE4FF', '#FFE6D5'], DOT = ['#C2185B', '#1565C0', '#1B7F3B', '#8A5A00', '#5E35B1', '#B3440B'];
  var CSS = '.phd{padding:18px 0 8px}.phd-top{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;margin-bottom:16px}.phd-top>img{width:92px;height:84px;object-fit:contain}.phd-top h2{margin:0;font-size:30px;line-height:1.15}.phd-top p{margin:2px 0 0;font-weight:700}' +
    '.phd-pg{display:flex;flex-wrap:wrap;gap:8px}.phd-pg button{all:unset;box-sizing:border-box;cursor:pointer;font-weight:800;font-size:16px;padding:9px 18px;border-radius:999px;background:#fff;border:2px solid #33479C;color:#33479C}.phd-pg button[aria-pressed=true]{background:#33479C;color:#fff}.phd-pg button:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.phd [hidden]{display:none!important}.phd-q{box-sizing:border-box;width:270px;max-width:100%;height:46px;margin-left:auto;padding:0 18px;border:2px solid #33479C;border-radius:999px;background:#fff;color:#22264A;font:700 16px Nunito,sans-serif}.phd-q:focus-visible{outline:3px solid #F7921D;outline-offset:2px}.phd-0{font-weight:700}' +
    '.phd .phd-gh{margin:22px 0 10px;font:800 21px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C}.phd-m{display:inline-block;vertical-align:2px;background:#C8102E;color:#fff;border-radius:999px;padding:2px 10px;font:800 13px/1.4 Nunito,sans-serif}.phd .phd-h{font-size:24px;margin:24px 0 12px}.phd .phd-h:first-child{margin-top:6px}.phd-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.phd-k{border-radius:28px;padding:16px 20px 18px;color:#22264A;text-align:left}' +
    '.phd-t{display:flex;align-items:center;gap:12px;margin-bottom:8px}.phd-t img{width:84px;height:80px;object-fit:contain;flex:none}.phd-t h3{margin:0;font:800 21px/1.2 "Baloo 2",Nunito,sans-serif;color:var(--d)}' +
    '.phd-k ol{list-style:none;margin:0;padding:0;counter-reset:s}.phd-k li{counter-increment:s;position:relative;margin:0;padding:5px 0 5px 36px;font-size:16.5px;line-height:1.45}.phd-k li:before{content:counter(s);position:absolute;left:0;top:5px;width:25px;height:25px;border-radius:50%;background:#fff;color:var(--d);font-weight:900;font-size:14px;line-height:25px;text-align:center}.phd-k li b{color:var(--d)}' +
    '.phd-n{display:flex;align-items:center;gap:10px;background:#fff;border-radius:22px;padding:8px 18px;margin:18px 0 0;font-weight:700}.phd-n img{width:52px;height:48px;object-fit:contain}' +
    '@media(max-width:1000px){.phd-g{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:680px){.phd-g{grid-template-columns:1fr;gap:14px}.phd-q{margin-left:0;width:100%}.phd-top h2{font-size:25px}.phd-top>img{width:70px;height:64px}.phd-top>div:not(.phd-pg){flex:1}.phd-pg button{font-size:15px;padding:8px 14px}}';
  function css() { if (document.getElementById('phd-css')) return; var s = document.createElement('style'); s.id = 'phd-css'; s.textContent = CSS; document.head.append(s); }
  function bold(t) { return t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
  function boo(n) { return '<img src="' + BOO + n + '.png" alt="">'; }
  function moi(d) { return d && Date.now() - new Date(d + 'T00:00:00+07:00') < MOI * 864e5; }
  function cards(k) {
    var n = 0;
    return S[k][1].map(function (g) {
      return '<section class="phd-s">' + (g[0] ? '<h3 class="phd-gh">' + g[0] + '</h3>' : '') + '<div class="phd-g">' + g[1].map(function (x) {
        var i = n++ % 6;
        return '<article class="phd-k" style="background:' + COL[i] + ';--d:' + DOT[i] + '"><div class="phd-t">' + boo(x[0]) + '<h3>' + x[1] + (moi(x[3]) ? ' <span class="phd-m">Mới</span>' : '') + '</h3></div><ol>' + x[2].map(function (s) { return '<li>' + bold(s) + '</li>'; }).join('') + '</ol></article>';
      }).join('') + '</div></section>';
    }).join('');
  }
  function fold(t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase(); }
  /* ô tìm: lọc trong trang đang mở, gõ không dấu cũng được */
  function loc(d, q) {
    var w = fold(q).split(/\s+/).filter(Boolean);
    [].forEach.call(d.querySelectorAll('.phd-p'), function (p) {
      var co = 0;
      [].forEach.call(p.querySelectorAll('.phd-s'), function (s) {
        var c = 0; [].forEach.call(s.querySelectorAll('.phd-k'), function (k) { var t = fold(k.textContent), ok = w.every(function (x) { return t.indexOf(x) >= 0; }); k.hidden = !ok; if (ok) c++; });
        s.hidden = !c; co += c;
      });
      [].forEach.call(p.querySelectorAll('.phd-h'), function (h) { h.hidden = !!w.length; });
      p.querySelector('.phd-0').hidden = !!co;
    });
  }
  function mount(root, who) {
    if (root.firstChild) return; css();
    var pages = P[who], d = document.createElement('div'); d.className = 'phd';
    d.innerHTML = '<div class="phd-top">' + boo('idea') + '<div><h2>Hướng dẫn sử dụng</h2><p>Bạn muốn làm gì? Tìm ô đó rồi làm theo số nhé!</p></div><input class="phd-q" type="search" placeholder="Tìm việc, ví dụ: phụ đạo" aria-label="Tìm trong hướng dẫn"><div class="phd-pg" role="group" aria-label="Trang hướng dẫn">' +
      pages.map(function (p, i) { return '<button type="button" aria-pressed="' + !i + '">' + (p.length > 1 ? '👩‍🏫 Giáo viên, học sinh' : S[p[0]][0]) + '</button>'; }).join('') + '</div></div>' +
      pages.map(function (p, i) { return '<div class="phd-p"' + (i ? ' hidden' : '') + '>' + p.map(function (k) { return (p.length > 1 ? '<h2 class="phd-h">' + S[k][0] + '</h2>' : '') + cards(k); }).join('') + '<p class="phd-0" hidden>Không thấy việc này. Thử từ khác, hoặc xem trang hướng dẫn bên cạnh nhé.</p></div>'; }).join('') +
      '<p class="phd-n">' + boo('giggle') + '<span>Web chỉ soạn sẵn tin nhắn, mình tự dán và gửi trong Zalo nhé.</span></p>';
    var b = d.querySelectorAll('.phd-pg button'), v = d.querySelectorAll('.phd-p');
    [].forEach.call(b, function (x, i) { x.onclick = function () { [].forEach.call(b, function (y, k) { y.setAttribute('aria-pressed', String(k === i)); v[k].hidden = k !== i; }); }; });
    var q = d.querySelector('.phd-q'); q.oninput = function () { loc(d, q.value); };
    root.append(d);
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
