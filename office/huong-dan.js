/* Các việc nhân viên hay hỏi Boo Biết Tuốt ở Dashboard, Văn phòng, Giáo viên, Lesson plan. Chỉ có nội dung, khung chat ở tro-ly/boo-hoi.js, gắn vào trang ở tro-ly/gan.js.
   PKHD.data('tong' | 'van-phong' | 'giao-vien'): danh sách việc của tài khoản đó
   S: mỗi trang là [tên, [[tên nhóm, [các việc]], …]]
   Mỗi việc: [mascot theme/boo, tên việc, [các bước ngắn, tối đa 3]]; **chữ** = tên nút trên web, nên gọi theo tên mục, không tả vị trí trên menu
   Việc có thêm ô thứ tư { moi: 1, tu: 'từ khoá không dấu' }: moi = Boo kể khi hỏi "Có gì mới?" (vài tuần sau thì bỏ), tu = từ hay gõ khi hỏi
   Sửa file này thì tăng ?v= trong tro-ly/gan.js */
(function () {
  var S = {
    db: ['📊 Dashboard', [
      ['Xem nhanh', [
        ['center', 'Xem cả trung tâm', ['Mở **🏠 Tổng quan**.', 'Bấm ô màu để xem chi tiết.']],
        ['match', 'Lọc theo cô, cấp độ', ['Mở **🏠 Tổng quan**.', 'Chọn **📅 Ngày**, **👩‍🏫 Giáo viên**, **🎓 Cấp độ**.', 'Xem lại tất cả: **✕ Xoá lọc**.']],
        ['mega', 'Xem có gì mới', ['Bấm chuông **🔔**: bé vừa làm bài, video vừa ghi, ai vừa sửa gì.']],
        ['match', 'Tìm nhanh mọi thứ', ['Bấm kính lúp **🔍**, hoặc phím Ctrl K (máy Mac: ⌘ K).', 'Gõ tên bé, tên lớp, bài tập. Không dấu cũng được.', 'Bấm vào kết quả để mở.'], { moi: 1, tu: 'tim kiem kinh lup search kiem' }],
        ['tablet', 'Cài web lên điện thoại', ['Mở web trên điện thoại, đăng nhập.', 'Bấm **Cài app** trên menu.', 'Làm theo 3 bước Boo chỉ trên màn hình.'], { moi: 1, tu: 'app icon man hinh chinh dien thoai iphone android' }],
        ['stars', 'Xem điểm mọi lớp', ['Mở **📊 Kết quả**, gõ tên lớp hoặc tên bé vào ô tìm.', 'Xem điểm từng bài: bấm tên bé.']],
        ['spell', 'Chữa bài viết', ['Mở **📊 Kết quả**, bấm **✍️ Bài viết**, chọn bài.', 'Bấm **Sửa ngay**, chạm chữ sai để sửa.', 'Bấm **Gửi học sinh**.'], { tu: 'cham writing essay sua bai viet' }],
        ['quiz', 'Đề kiểm tra', ['Mở **📝 Đề kiểm tra** trong nhóm **📚 Tài liệu**, chọn cấp độ.', 'Speaking: bấm **Chấm Speaking**. Listening, Writing: bấm **Giao bài**, gửi link cho bé.', 'Xem điểm, lỗi sai, xếp lớp: bấm **Kết quả đã nộp**.'], { tu: 'placement test dau vao' }],
        ['office', 'Xem mật khẩu', ['Mở **👥 Tài khoản**, chọn **🔑 Dashboard**, **🏢 Văn phòng** hoặc **👩‍🏫 Giáo viên**.', 'Bấm **👁 Hiện** để xem, **🙈 Ẩn** để ẩn lại.', 'Cô nào quên: **Đặt lại mật khẩu**.']],
        ['office', 'Xem ai đã làm gì', ['Mở **🧾 Nhật ký thao tác** trong nhóm **👩‍🏫 Giáo viên & VP**.', 'Chọn tên hoặc ngày để lọc.'], { tu: 'nhat ky ai sua ai xoa lich su' }],
        ['office', 'Cấp tài khoản Văn phòng', ['Mở **👥 Tài khoản**, bấm **＋ Thêm tài khoản**.', 'Chọn tên, nhóm quyền, rồi gửi mật khẩu cho người đó. Tạo một lần cho cả nhóm: **👥 Tạo sẵn cho nhiều người**.', 'Có người nghỉ việc: bấm **Khoá**.'], { tu: 'tao tai khoan nhan vien moi khoa' }],
        ['laptop', 'Xem màn hình giáo viên', ['Mở **👩‍🏫 Giáo viên**, bấm tên cô.', 'Chỉ xem, không sửa được.']]
      ]],
      ['Lịch và lớp', [
        ['plan', 'Cho lớp nghỉ, đổi lịch', ['Mở **📅 Lịch dạy**, bấm vào lớp.', 'Bấm **OFF**, hoặc sửa rồi **Lưu**.', 'Nghỉ nhiều lớp: **Trung tâm OFF**.'], { tu: 'nghi tet nghi le off doi ca' }],
        ['day', 'Đổi ngày bắt đầu', ['Mở **📅 Lịch dạy**, bấm vào lớp.', 'Bấm **📅 Đổi ngày bắt đầu**.']],
        ['starters', 'Thêm lớp phụ đạo', ['Mở **📅 Lịch dạy**.', 'Bấm **＋ Lớp phụ đạo**, chọn cô, ca, lương.', 'Có trợ giảng: **＋ Thêm TA**.']],
        ['day', 'Ghi chú, nhắc việc', ['Mở **📅 Lịch dạy**, chọn **🗓 Lịch ghi chú**.', 'Bấm **＋ Thêm ghi chú**, chọn ngày, viết việc cần nhớ rồi lưu.', 'Tới ngày Boo sẽ nhắc. Xong thì bấm **Tắt**.'], { moi: 1, tu: 'lich ghi chu nhac nho sinh nhat deadline reminder' }],
        ['cheer', 'Tạo buổi English Club', ['Mở **📅 Lịch dạy**, bấm **＋ English Club**.', 'Điền chủ đề, ngày, giờ, giáo viên. Bấm **Tạo và lấy link đăng ký**.', 'Bấm **Chép thông báo**, gửi nhóm Zalo.'], { moi: 1, tu: 'cau lac bo club ngoai khoa dang ky' }],
        ['stars', 'Chấm, nhận xét bé thi Cambridge', ['Mở **🎓 Bé thi Cambridge**, bấm **Xem bài** ở tên bé.', 'Chọn bài: chữ khoanh đỏ là chỗ sai, bên cạnh có đáp án và lý do. Sửa nhận xét ngay trong ô.', 'Bấm **Xem phiếu gửi phụ huynh**, tải ảnh hoặc copy tin nhắn Zalo. Trước ngày thi bấm **Nhận xét tổng**.'], { moi: 1, tu: 'nhan xet bai cambridge loi sai khoanh do phieu phu huynh in bai nhan xet tong ngay thi' }],
        ['pet', 'Tạo nhóm ôn thi Cambridge', ['Mở **📅 Lịch dạy**, bấm **＋ Ôn thi Cambridge**.', 'Chọn cấp độ, bé, ngày thi, ngày học.', 'Bấm **Tạo nhóm ôn thi**.'], { moi: 1, tu: 'on thi cambridge ngay thi luyen thi timeline' }],
        ['plan', 'In, gửi lịch tuần', ['Mở **📅 Lịch dạy** hoặc **🕘 Lịch văn phòng**.', 'Bấm **🖨 In / Gửi nhóm**, chọn mẫu.', 'Bấm **📤 Gửi nhóm**, **⬇ Lưu ảnh** hoặc **🖨 In / PDF**.'], { moi: 1, tu: 'in lich anh lich zalo nhom pdf' }],
        ['tick', 'Chốt ca văn phòng', ['Mở **🕘 Lịch văn phòng**.', 'Bấm **🗓 Chọn ca tuần**, xem lại.', 'Bấm **🔒 Chốt lịch**.'], { tu: 'ca lam lich truc' }],
        ['trophy', 'Kết khoá, lên cấp cả lớp', ['Mở **📋 Danh sách lớp**, bấm lớp.', 'Bấm **🏁 Kết khoá** hoặc **⬆️ Lên cấp độ mới**.']],
        ['write', 'Xếp lớp cuối khoá', ['Ở **🏠 Tổng quan**, xem ô **⬆️ Lớp sắp kết khoá**.', 'Bấm **Xếp lớp**, chọn bé, chọn lớp mới rồi bấm **Thêm**.', 'Xếp hết các bé: bấm **Kết khoá lớp**.'], { moi: 1, tu: 'len lop len cap het khoa chuyen cap sap ket khoa' }],
        ['tick', 'Nhận điểm Mock test', ['Ở **🏠 Tổng quan**, xem ô **📝 Kết quả Mock test mới**.', 'Bấm **✓ Đã nhận kết quả**.'], { moi: 1, tu: 'mock test diem thi thu' }],
        ['love', 'Phát quà cho bé', ['Mở **🎁 Quà của bé**, xem mục **Chờ phát**.', 'Đưa quà cho bé xong thì bấm **Đã phát**.', 'Thưởng thêm lượt: **Cho bé quay**.'], { moi: 1, tu: 'qua tang quay thuong kho qua' }],
        ['trophy', 'Vinh danh khóa học, múc scoops', ['Mở **🏆 Vinh danh**, chọn **🥇 Vinh danh khóa học**.', 'Chọn lớp để xem hạng.', 'Bé hạng 1 múc scoops xong: bấm **Đánh dấu đã múc**.'], { moi: 1, tu: 'hang scoop kem xep hang cuoi khoa' }],
        ['stars', 'Đổi cách tính điểm vinh danh', ['Mở **🏆 Vinh danh**, chọn **⚙️ Cách tính điểm**.', 'Sửa điểm từng loại bài, xem thử thứ hạng.', 'Bấm **Lưu cách tính**.'], { moi: 1, tu: 'diem buc xep hang cong thuc' }]
      ]],
      ['Tiền và báo cáo', [
        ['write', 'Ghi thu, chi', ['Mở **💸 Thu - Chi**.', 'Chọn **＋ Khoản thu** hoặc **－ Khoản chi**.', 'Điền rồi bấm **Dán vào sổ**.'], { tu: 'so quy khoan thu khoan chi tien' }],
        ['photo', 'In phiếu thu', ['Mở **💸 Thu - Chi**, ghi khoản thu của bé.', 'Bấm **🖨 In phiếu thu** vừa hiện ra, xem lại, sửa nếu cần.', 'Bấm **🖨 In / tải PDF**. Sửa ở đây chỉ đổi tờ giấy, không đổi sổ.'], { moi: 1, tu: 'bien lai hoa don hoc phi in phieu' }],
        ['ket', 'Doanh thu, tính lương', ['Mở **🔒 Doanh thu** hoặc **🔒 Tính lương**.', 'Nhập mã, bấm **Mở**.', 'In lương: **🖨 Phiếu lương**.'], { tu: 'bang luong phieu luong tien' }],
        ['report', 'Báo cáo giáo viên', ['Mở **📋 Báo cáo GV**, bấm tên cô.', 'Sửa rồi bấm **Done**.', 'Trả lời phản hồi: **Đã xử lý**.']],
        ['report', 'Gia hạn phiếu nhận xét trễ', ['Mở **📝 Phiếu nhận xét**, xem mục **Giáo viên xin gia hạn**.', 'Đọc lý do, chọn ngày.', 'Bấm **Gia hạn và mở lớp**, hoặc **Chưa đồng ý**.'], { moi: 1, tu: 'xin gia han tre phieu khoa lop mo lop pnx' }],
        ['chat', 'Nhắn Zalo phụ huynh', ['Mở **💬 CRM Zalo**.', 'Bấm **Chép tên**, dán vào ô đăng nhập, nhập mật khẩu CRM của mình.', 'Máy dùng chung: xong việc thì đăng xuất CRM.'], { moi: 1, tu: 'crm zalo omichat nhan tin ba me' }],
        ['read', 'Hồ sơ trung tâm', ['Mở **📁 Hồ sơ trung tâm**, nhập mã.', 'Bấm thư mục, rồi **＋ Tạo thư mục** hoặc **⬆ Tải lên**.', 'Bấm 🗑 để xóa khỏi web. Trên Drive vẫn còn.']]
      ]]
    ]],
    vp: ['🏢 Văn phòng', [
      ['Tài khoản', [
        ['office', 'Vào bằng tài khoản riêng', ['Chọn tên mình, nhập mật khẩu.', 'Đổi mật khẩu: **🔑 Change password**.', 'Quên mật khẩu: nhờ quản lý đặt lại.'], { tu: 'dang nhap quen mat khau doi mat khau' }],
        ['match', 'Tìm nhanh mọi thứ', ['Bấm kính lúp **🔍**, hoặc phím Ctrl K (máy Mac: ⌘ K).', 'Gõ tên bé, tên lớp, bài tập. Không dấu cũng được.', 'Bấm vào kết quả để mở.'], { moi: 1, tu: 'tim kiem kinh lup search kiem' }],
        ['tablet', 'Cài web lên điện thoại', ['Mở web trên điện thoại, đăng nhập.', 'Bấm **Cài app** trên menu.', 'Làm theo 3 bước Boo chỉ trên màn hình.'], { moi: 1, tu: 'app icon man hinh chinh dien thoai iphone android' }]
      ]],
      ['Xem lớp', [
        ['match', 'Lọc theo cô, cấp độ', ['Mở **Các lớp**.', 'Chọn **📅 Ngày**, **👩‍🏫 Giáo viên**, **🎓 Cấp độ**.', 'Xem lại tất cả: **✕ Xoá lọc**.']]
      ]],
      ['Học sinh', [
        ['cute', 'Thêm học sinh mới', ['Mở **👧 Học sinh**, bấm **➕ Thêm học sinh mới**.', 'Chọn lớp, nhập thông tin.', 'Bấm **Thêm học sinh**.'], { tu: 'them be hs moi nhap hoc' }],
        ['write', 'Sửa thông tin', ['Mở **👧 Học sinh**, bấm vào thẻ của bé.', 'Bấm **✏️ Sửa thông tin**, rồi **Lưu**.']],
        ['match', 'Chuyển lớp, nghỉ học', ['Bấm vào thẻ của bé.', 'Bấm **🔁 Chuyển lớp** hoặc **⏸️ Nghỉ học**.', 'Xác nhận.'], { tu: 'doi lop bao luu' }],
        ['trophy', 'Vinh danh học sinh', ['Bấm vào thẻ của bé, bấm **🏆 Vinh danh**.', 'Chọn thành tích, bấm **Lưu**.', 'Chụp ảnh xong: **Đã chụp** ở ô lớp.']],
        ['love', 'Phát quà cho bé', ['Mở **🎁 Quà của bé**, xem mục **Chờ phát**.', 'Đưa quà cho bé xong thì bấm **Đã phát**.', 'Thưởng thêm lượt: **Cho bé quay**.'], { moi: 1, tu: 'qua tang quay thuong kho qua' }],
        ['trophy', 'Vinh danh khóa học, múc scoops', ['Mở **🥇 Vinh danh khóa học**.', 'Chọn lớp để xem hạng.', 'Bé hạng 1 múc scoops xong: bấm **Đánh dấu đã múc**.'], { moi: 1, tu: 'hang scoop kem xep hang cuoi khoa' }],
        ['camera', 'Ghi video bé gửi qua Zalo', ['Ở ô lớp, bấm **📊 Xem kết quả**.', 'Bấm **🎥 Học sinh nộp video (Zalo)**.', 'Chọn tên bé, số video, loại, rồi bấm **Lưu**.'], { moi: 1, tu: 'quay video nop video thuyet trinh kids az' }]
      ]],
      ['Điểm danh, phụ đạo', [
        ['day', 'Điểm danh', ['Ở ô lớp, bấm **📊 Xem kết quả**.', 'Bấm **Điểm danh**, chọn bé **Vắng**.', 'Bấm **Lưu điểm danh**.'], { tu: 'vang co mat' }],
        ['starters', 'Xếp lịch phụ đạo', ['Mở **🎟 Phụ đạo**.', 'Bấm **Copy link cho phụ huynh**, gửi Zalo.', 'Xếp giúp ba mẹ: **Nhập buổi**, chọn được nhiều buổi.', 'Tìm bé, lớp, cô, ngày: ô **🔍 Tìm kiếm**.']]
      ]],
      ['Học phí, thu chi', [
        ['love', 'Thu học phí', ['Mở **💰 Thu Học Phí**, bấm lớp.', 'Nhắc phụ huynh: **💬 Nhắc**.', 'Ghi tiền: **➕ Thu**.'], { tu: 'dong tien nhac hoc phi' }],
        ['photo', 'In phiếu thu', ['Bấm vào thẻ của bé, ghi tiền bằng **➕ Thu**.', 'Bấm **🖨 In phiếu thu** vừa hiện ra, xem lại, sửa nếu cần.', 'Bấm **🖨 In / tải PDF**. Sửa ở đây chỉ đổi tờ giấy, không đổi sổ.'], { moi: 1, tu: 'bien lai hoa don hoc phi in phieu' }],
        ['ket', 'Thu theo tháng, giảm giá', ['Bấm vào thẻ của bé, xem **💰 Học phí & sách**.', 'Bấm chế độ thu, chọn **📆 Thu theo tháng**.', 'Giảm giá: **✏️ Sửa**.'], { tu: 'giam hoc phi uu dai tra gop' }],
        ['write', 'Ghi thu, chi', ['Mở **💸 Thu - Chi**.', 'Chọn **＋ Khoản thu** hoặc **－ Khoản chi**.', 'Điền rồi bấm **Dán vào sổ**.'], { tu: 'so quy khoan thu khoan chi tien' }]
      ]],
      ['Kết khoá, phiếu', [
        ['mail', 'Gửi kết khoá: nhóm lớp', ['Mở **📋 Danh sách lớp**, bấm lớp, bấm **📣 Phiếu kết khoá**.', 'Chép tin nhắn, tải ảnh, gửi Zalo.', 'Bấm **✓ Đã gửi nhóm lớp**.']],
        ['hearteyes', 'Gửi kết khoá: phụ huynh', ['Trong **📣 Phiếu kết khoá**, mở **Riêng phụ huynh**.', 'Bấm tên bé cần gửi, chép tin nhắn của bé.', 'Bấm **✓ Đã gửi, sang bé tiếp**.']],
        ['pairs', 'Xác nhận phiếu nhận xét', ['Mở **📝 Phiếu nhận xét**.', 'Bấm lớp ở mục **Chờ mình xem**.', 'Bấm **Đủ rồi, xác nhận** hoặc **Báo cô sửa phiếu**.'], { tu: 'pnx duyet phieu' }],
        ['report', 'In phiếu nhận xét', ['Mở **📝 Phiếu nhận xét**.', 'Bấm lớp ở mục **Cần in**.', 'Bấm **In cả lớp** hoặc **In bé này**.'], { tu: 'pnx' }],
        ['road', 'In lộ trình', ['Mở **🎯 Lộ trình của bé**.']]
      ]],
      ['Bài tập, đề, tài liệu', [
        ['pet', 'Giao bài Cambridge', ['Ở ô lớp, bấm **Assign homework**, rồi **🎓 Assign from Peekaboo Cambridge**.', 'Chọn nhiều part, hoặc mở số đề rồi bấm **🏆 Giao full đề**. Số ✓ là số bé đã làm bài đó.', 'Bấm **📤 Giao bài**, rồi **📋 Copy tin nhắn** gửi Zalo.'], { moi: 1, tu: 'giao bai luyen thi cambridge full de tung part homework btvn' }],
        ['read', 'Gửi lại bài chưa làm', ['Bấm ô lớp. Dưới tên bé, bấm **📋 bài chưa xong**, tick bài rồi **Copy tin nhắn**.', 'Chỉ một bài: bấm **🔗 Link** ở ô bài đó.', 'Cambridge: bấm **🔔 Nhắc bé chưa nộp** trong ô lớp, copy một lần đủ các bài và link.', 'Cambridge quá hạn: bấm **⏰ Gia hạn** ngay trong ô lớp, hoặc mở **🔔**, gõ tên lớp hay tên bé để tìm, rồi chọn bé và hạn mới.'], { moi: 1, tu: 'copy link bai chua lam gia han qua han giao lai homework btvn' }],
        ['laptop', 'Giao bài về nhà', ['Ở ô lớp, bấm **Assign homework**.', 'Chọn Day, bấm **Copy message**.', 'Dán vào Zalo của lớp.'], { tu: 'gui bai homework btvn' }],
        ['quiz', 'Placement Test', ['Mở **📝 Đề kiểm tra**, chọn cấp độ.', 'Speaking: bấm **Chấm Speaking**. Listening, Writing: bấm **Giao bài**, gửi link cho bé.', 'Xem điểm, lỗi sai, xếp lớp: bấm **Kết quả đã nộp**.'], { tu: 'test dau vao de kiem tra xep lop' }],
        ['write', 'Xếp lớp cuối khoá', ['Xem ô **⬆️ Lớp sắp kết khoá**. Giáo viên chưa gửi kết quả: bấm **Nhắc**.', 'Bấm **Xếp lớp**, chọn bé, chọn lớp mới rồi bấm **Thêm**.', 'Xếp hết các bé: bấm **Kết khoá lớp**.'], { moi: 1, tu: 'len lop len cap het khoa chuyen cap sap ket khoa' }],
        ['tick', 'Nhận điểm Mock test', ['Xem ô **📝 Kết quả Mock test mới**.', 'Bấm **✓ Đã nhận kết quả**.']],
        ['read', 'Lấy sách, tài liệu', ['Mở **📚 Tài liệu giảng dạy**.', 'Bấm bìa sách, bấm tên file cần mở.', 'Sách Kids: bấm bìa là mở luôn.'], { tu: 'giao trinh sach pdf file' }]
      ]],
      ['Lịch và góp ý', [
        ['office', 'Sửa lịch dạy', ['Mở **📅 Lịch dạy**, bấm vào lớp.', 'Sửa rồi **Lưu**, hoặc bấm **OFF**.', 'Lỡ sai: **🕘 Lịch sử**, **↶ Hoàn tác**.'], { tu: 'doi lich doi ca off nghi tet nghi le' }],
        ['wink', 'Chọn ca tuần tới', ['Mở **🕘 Lịch văn phòng**, bấm **🗓 Chọn ca tuần**.', 'Chọn tên, chọn ca.', 'Bấm **✓ Lưu, mình chọn xong**.'], { tu: 'dang ky ca lam lich truc' }],
        ['chat', 'Góp ý của phụ huynh', ['Bấm chuông **🔔**.', 'Bấm **Gửi giáo viên**.']],
        ['chat', 'Nhắn Zalo phụ huynh', ['Mở **💬 CRM Zalo**.', 'Bấm **Chép tên**, dán vào ô đăng nhập, nhập mật khẩu CRM của mình.', 'Máy dùng chung: xong việc thì đăng xuất CRM.'], { moi: 1, tu: 'crm zalo omichat nhan tin ba me' }],
        ['day', 'Ghi chú, nhắc việc', ['Mở **📅 Lịch dạy**, chọn **🗓 Lịch ghi chú**.', 'Bấm **＋ Thêm ghi chú**, chọn ngày, viết việc cần nhớ rồi lưu.', 'Tới ngày Boo sẽ nhắc. Xong thì bấm **Tắt**.'], { moi: 1, tu: 'lich ghi chu nhac nho sinh nhat deadline reminder' }],
        ['cheer', 'Tạo buổi English Club', ['Mở **📅 Lịch dạy**, bấm **＋ English Club**.', 'Điền chủ đề, ngày, giờ, giáo viên. Bấm **Tạo và lấy link đăng ký**.', 'Bấm **Chép thông báo**, gửi nhóm Zalo.'], { moi: 1, tu: 'cau lac bo club ngoai khoa dang ky' }],
        ['stars', 'Chấm, nhận xét bé thi Cambridge', ['Mở **🎓 Bé thi Cambridge**, bấm **Xem bài** ở tên bé.', 'Chọn bài: chữ khoanh đỏ là chỗ sai, bên cạnh có đáp án và lý do. Sửa nhận xét ngay trong ô.', 'Bấm **Xem phiếu gửi phụ huynh**, tải ảnh hoặc copy tin nhắn Zalo. Trước ngày thi bấm **Nhận xét tổng**.'], { moi: 1, tu: 'nhan xet bai cambridge loi sai khoanh do phieu phu huynh in bai nhan xet tong ngay thi' }],
        ['pet', 'Tạo nhóm ôn thi Cambridge', ['Mở **📅 Lịch dạy**, bấm **＋ Ôn thi Cambridge**.', 'Chọn cấp độ, bé, ngày thi, ngày học.', 'Bấm **Tạo nhóm ôn thi**.'], { moi: 1, tu: 'on thi cambridge ngay thi luyen thi timeline' }],
        ['plan', 'In, gửi lịch tuần', ['Mở **📅 Lịch dạy** hoặc **🕘 Lịch văn phòng**.', 'Bấm **🖨 In / Gửi nhóm**, chọn mẫu.', 'Bấm **📤 Gửi nhóm**, **⬇ Lưu ảnh** hoặc **🖨 In / PDF**.'], { moi: 1, tu: 'in lich anh lich zalo nhom pdf' }]
      ]]
    ]],
    gv: ['👩‍🏫 Giáo viên', [
      ['Dạy học', [
        ['teacher', 'Dạy bài', ['Ở ô lớp, bấm **Lesson plan**.', 'Tìm Day, bấm **Online exercises**.'], { tu: 'lesson plan giao an bai tap online' }],
        ['sign', 'Mở lesson plan lớp dạy thay', ['Tìm ô **🔁 Lớp dạy thay**.', 'Bấm **Lesson plan**.']],
        ['idea', 'Chữa Cambridge từng câu', ['Mở **🎓 Cambridge**, chọn Part.', 'Bấm **🎯 Từng câu**.', 'Bấm **✔ Kiểm tra**, rồi **Câu sau ▶**.']],
        ['starters', 'Dạy phụ đạo', ['Mở **🎟 Phụ đạo**, bấm buổi. Bấm **Xem vé** để xem bài cần dạy.', 'Chọn **Có mặt** hoặc **Vắng** cho từng bé.', 'Bấm **Lưu điểm danh**.']],
        ['plan', 'Xem Course outline, Teaching aids', ['Ở ô lớp, bấm **Lesson plan**.', 'Chọn **🗺 Course outline** để xem cả khoá, **🎬 Teaching aids** để lấy slide, video mẫu.', 'In: bấm **In Course outline**.'], { moi: 1, tu: 'lesson plan outline slide poster youtube script in' }],
        ['mail', 'Dạy English Club', ['Bấm **📅 Teaching schedule**, chọn **🎈 English Club**.', 'Bấm **📚 Bài học** để xem hoặc thêm bài, **👧 Học sinh** để điểm danh.', 'Gửi bài về nhà: **📤 Giao bài**.'], { moi: 1, tu: 'cau lac bo club ngoai khoa' }],
        ['stars', 'Chấm, nhận xét bé thi Cambridge', ['Mở **🎓 Bé thi Cambridge**, bấm **Xem bài** ở tên bé.', 'Chọn bài: chữ khoanh đỏ là chỗ sai, bên cạnh có đáp án và lý do. Sửa nhận xét ngay trong ô.', 'Bấm **Xem phiếu gửi phụ huynh**, copy tin nhắn Zalo. Trước ngày thi bấm **Nhận xét tổng**.'], { moi: 1, tu: 'nhan xet bai cambridge loi sai khoanh do phieu phu huynh in bai nhan xet tong ngay thi' }],
        ['pet', 'Xem bé sắp thi Cambridge', ['Xem bảng **Bé sắp thi Cambridge** ở **My classes**.', 'Bấm vào nhóm để xem ngày thi và kết quả.', 'Bấm **📤 Giao bài ôn**.'], { moi: 1, tu: 'on thi ngay thi luyen thi' }]
      ]],
      ['Game trên lớp', [
        ['wow', 'Gọi tên ngẫu nhiên', ['Mở **🎮 Game**, chọn lớp.', 'Bấm nút tên game, chọn **Wheel** hoặc **Magic box**.', 'Bấm **Spin!** hoặc bấm vào hộp. Bỏ dấu tên bé vắng.'], { moi: 1, tu: 'vong quay goi ten hop random wheel game tro choi' }],
        ['flyers', 'Chia đội', ['Mở **🎮 Game**, chọn lớp, chọn **Teams**.', 'Chọn **Teams** (số đội) hoặc **Players per team** (số bé mỗi đội).', 'Bấm nút lớn để chia.'], { moi: 1, tu: 'chia nhom doi team game tro choi' }],
        ['sleepy', 'Giữ lớp im lặng', ['Mở **🎮 Game**, chọn **Quiet time**.', 'Bấm **Start**, cho phép dùng micro. Web không ghi âm.', 'Kéo nút cam để chỉnh mức ồn.'], { moi: 1, tu: 'on ao im lang trat tu quiet micro game' }],
        ['pirate', 'Kho báu, khoai nóng, đoán thẻ', ['Mở **🎮 Game**, chọn **Treasure**, **Hot potato** hoặc **What’s missing?**.', 'Câu hỏi, từ vựng riêng: bấm **New set**, mỗi dòng một câu.', 'Bấm **Full screen** để chiếu lên bảng.'], { moi: 1, tu: 'treasure hot potato missing cau hoi tu vung game tro choi' }]
      ]],
      ['Bài tập và điểm', [
        ['stars', 'Xem điểm', ['Ở ô lớp, bấm **📊 Xem kết quả**.', 'Xanh là tốt, đỏ là cần giúp.'], { tu: 'ket qua diem so' }],
        ['chat', 'Nhắc bé nộp bài', ['Bấm **🔔 Nhắc bé chưa nộp**.', 'Dán vào Zalo của lớp.'], { tu: 'chua nop chua lam' }],
        ['camera', 'Ghi video bé gửi qua Zalo', ['Ở ô lớp, bấm **📊 Xem kết quả**.', 'Bấm **🎥 Học sinh nộp video (Zalo)**.', 'Chọn tên bé, số video, loại, rồi bấm **Lưu**.'], { moi: 1, tu: 'quay video nop video thuyet trinh kids az' }],
        ['pet', 'Giao bài Cambridge', ['Ở ô lớp, bấm **🎓 Assign from Peekaboo Cambridge**.', 'Chọn nhiều part, hoặc mở số đề rồi bấm **🏆 Giao full đề**. Số ✓ là số bé đã làm bài đó.', 'Bấm **📤 Giao bài**, rồi **📋 Copy tin nhắn** gửi Zalo.'], { moi: 1, tu: 'giao bai luyen thi cambridge full de tung part homework btvn' }],
        ['read', 'Gửi lại bài chưa làm', ['Bấm ô lớp. Dưới tên bé, bấm **📋 bài chưa xong**, tick bài rồi **Copy tin nhắn**.', 'Chỉ một bài: bấm **🔗 Link** ở ô bài đó.', 'Cambridge: bấm **🔔 Nhắc bé chưa nộp** trong ô lớp, copy một lần đủ các bài và link.', 'Cambridge quá hạn: bấm **⏰ Gia hạn** ngay trong ô lớp, hoặc mở **🔔**, gõ tên lớp hay tên bé để tìm, rồi chọn bé và hạn mới.'], { moi: 1, tu: 'copy link bai chua lam gia han qua han giao lai homework btvn' }],
        ['spell', 'Chữa bài viết', ['Mở **✍️ Bài viết**, chọn bài.', 'Bấm **Sửa ngay**, chạm chữ sai để sửa.', 'Bấm **Gửi học sinh**.'], { tu: 'cham writing essay sua bai viet' }],
        ['quiz', 'Placement Test', ['Mở **📝 Placement Test**, chọn cấp độ.', 'Speaking: bấm **Chấm Speaking**. Listening, Writing: bấm **Giao bài**, gửi link cho bé.', 'Xem điểm, lỗi sai, xếp lớp: bấm **Kết quả đã nộp**.'], { tu: 'test dau vao de kiem tra xep lop' }],
        ['write', 'Chọn kết quả cuối khoá', ['Lớp còn 2 buổi, không có Mock test: bấm **Chọn kết quả** ở khung đỏ.', 'Chọn cho từng bé, ghi chú nếu cần.', 'Bấm **Gửi văn phòng**.']],
        ['quiz', 'Gửi điểm Mock test', ['Sau buổi Mock test: bấm **Nhập điểm Mock test** ở khung tím.', 'Nhập số câu đúng. Cuối khoá: chọn kết quả cho từng bé.', 'Bấm **Gửi điểm cho văn phòng**.']]
      ]],
      ['Phiếu, lịch, tài khoản', [
        ['write', 'Viết phiếu nhận xét', ['Ở ô lớp, bấm **Report card** rồi gõ thẳng lên phiếu.', 'Bí ý: bấm **PNX mẫu** để xem phiếu mẫu, hoặc nhắn cho Boo.', 'Bấm **Kiểm tra lỗi**, qua bé khác bằng nút **›**.', 'Xong cả lớp: bấm **Hoàn thành**, xem lại rồi nộp.'], { tu: 'pnx report card nhan xet be' }],
        ['report', 'Mở lớp bị khoá vì trễ phiếu', ['Ở thẻ đỏ đầu trang, bấm **Nhập lý do, xin gia hạn**.', 'Viết lý do, chọn ngày sẽ nộp, bấm **Gửi Dashboard**.', 'Nộp phiếu xong thì lớp tự mở.'], { moi: 1, tu: 'khoa lesson plan gia han tre phieu mo khoa pnx' }],
        ['road', 'Xem lịch dạy', ['Bấm **📅 Teaching schedule**.', 'Chọn **My schedule** hoặc **Whole center**.']],
        ['report', 'Xem báo cáo', ['Bấm **📋 Báo cáo 2027**, bấm vào ô.', 'Có chỗ sai: **Gửi phản hồi**.']],
        ['trophy', 'Chụp ảnh vinh danh', ['Ô lớp nhắc tên bé cần chụp.', 'Chụp xong bấm **Đã chụp**.']],
        ['love', 'Trả lời góp ý', ['Bấm chuông **🔔**.', 'Bấm **Trả lời văn phòng**.']],
        ['wink', 'Đổi mật khẩu', ['Bấm **🔑 Change password**.', 'Nhập mật khẩu mới, bấm **Save**.'], { tu: 'quen mat khau password' }],
        ['match', 'Tìm nhanh mọi thứ', ['Bấm kính lúp **🔍**, hoặc phím Ctrl K (máy Mac: ⌘ K).', 'Gõ tên bé, tên lớp, từ vựng. Không dấu cũng được.', 'Bấm vào kết quả để mở.'], { moi: 1, tu: 'tim kiem kinh lup search kiem' }],
        ['day', 'Ghi chú, nhắc việc', ['Mở **📅 Teaching schedule**, chọn **🗓 Lịch ghi chú**.', 'Bấm **＋ Thêm ghi chú**, chọn ngày, viết việc cần nhớ rồi lưu.', 'Tới ngày Boo sẽ nhắc. Xong thì bấm **Tắt**.'], { moi: 1, tu: 'lich ghi chu nhac nho sinh nhat deadline reminder' }],
        ['chat', 'Nhắn Zalo phụ huynh', ['Mở **💬 CRM Zalo**.', 'Bấm **Chép tên**, dán vào ô đăng nhập, nhập mật khẩu CRM của mình.', 'Máy dùng chung: xong việc thì đăng xuất CRM.'], { moi: 1, tu: 'crm zalo omichat nhan tin ba me' }],
        ['tablet', 'Cài web lên điện thoại', ['Mở web trên điện thoại, đăng nhập.', 'Bấm **Cài app** trên menu.', 'Làm theo 3 bước Boo chỉ trên màn hình.'], { moi: 1, tu: 'app icon man hinh chinh dien thoai iphone android' }]
      ]]
    ]],
    hs: ['🧒 Học sinh, phụ huynh', window.PKHD_HS || []]   /* tro-ly/hs.js: dùng chung với Boo ở trang học sinh */
  };
  var P = { tong: [['db'], ['vp'], ['gv', 'hs']], 'van-phong': [['vp'], ['hs']], 'giao-vien': [['gv'], ['hs']] };
  /* mọi việc của một tài khoản cho Boo (tro-ly/boo-hoi.js): [{ x: việc, nhom, noi: '' = ngay trang này, hoặc tên trang khác }] */
  function data(who) {
    var L = [], co = {};
    P[who].forEach(function (g, i) { g.forEach(function (k, j) { S[k][1].forEach(function (n) { n[1].forEach(function (x) { if (co[x[1]]) return; co[x[1]] = 1; L.push({ x: x, nhom: n[0], noi: i || j ? S[k][0].replace(/^\S+ /, '') : '' }); }); }); }); });
    return L;
  }
  window.PKHD = { data: data };
})();
