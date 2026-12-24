/* ❓ Hướng dẫn sử dụng, nằm trong tài khoản (Dashboard, Văn phòng, Giáo viên), không có trang công khai.
   PKHD.mount(root, 'tong' | 'van-phong' | 'giao-vien'): vẽ các trang của tài khoản đó
   PKHD.nav(wb): nút ❓ Hướng dẫn trên thanh menu Văn phòng
   Mỗi việc: [mascot theme/boo, tên việc, [các bước]]; **chữ** = tên nút trên web */
(function () {
  var S = {
    db: ['📊 Dashboard', [
      ['center', 'Xem nhanh cả trung tâm', ['Mở **🏠 Tổng quan**.', 'Bấm 4 ô màu để xem chi tiết.', 'Đổi ngày để xem lớp ngày khác.']],
      ['mega', 'Xem ai vừa sửa gì', ['Bấm chuông **🔔** góc phải.', 'Xem tên bé, người sửa và giờ sửa.']],
      ['plan', 'Cho lớp nghỉ, đổi lịch', ['Mở **📅 Lịch dạy**, bấm vào lớp.', 'Bấm **OFF** hoặc sửa rồi **Lưu**.', 'Nghỉ nhiều lớp: **Giáo viên OFF** hoặc **Trung tâm OFF**.']],
      ['plan', 'Đổi ngày bắt đầu, thêm phụ đạo', ['Mở **📅 Lịch dạy**, bấm vào lớp, bấm **Đổi ngày bắt đầu**.', 'Phụ đạo: bấm **＋ Lớp phụ đạo**, chọn cô, ca, lương.', 'Bấm **＋ Thêm TA** cho từng trợ giảng.']],
      ['tick', 'Chốt ca văn phòng', ['Mở **🕘 Lịch văn phòng**, bấm **🗓 Chọn ca tuần**.', 'Mọi người chọn xong, máy tự gửi Gmail báo bạn. Xem lại, sửa nếu cần.', 'Bấm **🔒 Chốt lịch**.']],
      ['trophy', 'Kết khoá, lên cấp cả lớp', ['Mở **📋 Danh sách lớp**, tìm lớp.', 'Bấm **🏁 Kết khoá** hoặc **⬆️ Lên cấp độ mới**.', 'Kiểm tra rồi bấm nút **Xác nhận**.']],
      ['write', 'Ghi khoản thu, khoản chi', ['Mở **💸 Thu - Chi**, chọn **＋ Khoản thu** hoặc **－ Khoản chi**.', 'Điền nội dung, số tiền, bấm **Dán vào sổ**.', 'Tổng thu, tổng chi của tháng ở đầu trang. Lương xem ở **🔒 Doanh thu**.']],
      ['ket', 'Doanh thu, tính lương', ['Mở **🔒 Doanh thu** hoặc **🔒 Tính lương**.', 'Nhập mã riêng, bấm **Mở**.', 'Doanh thu: chọn 1 trong 3 kiểu xem, hoặc **So sánh năm**.', 'In lương: bấm **🖨 Phiếu lương**.']],
      ['report', 'Báo cáo giáo viên', ['Mở **📋 Báo cáo GV**, bấm vào ô để xem chi tiết.', 'Bấm tên cô, chọn tháng, sửa rồi bấm **Done**. Trang của cô tự đổi theo.', 'Cô phản hồi: xem ở cuối trang, trả lời rồi bấm **Đã xử lý**.']]
    ]],
    vp: ['🏢 Văn phòng', [
      ['mail', 'Giao bài về nhà', ['Ở ô lớp, bấm **Assign homework**.', 'Chọn Day, bấm **Copy message**.', 'Dán vào nhóm Zalo của lớp.']],
      ['love', 'Thu học phí', ['Mở **💰 Thu Học Phí**, bấm ô lớp.', '**💬 Nhắc**: soạn tin nhắn cho phụ huynh.', '**➕ Thu**: ghi tiền vừa đóng.']],
      ['write', 'Ghi khoản thu, khoản chi', ['Mở **💸 Thu - Chi**, chọn **＋ Khoản thu** hoặc **－ Khoản chi**.', 'Điền nội dung, số tiền. Học phí thì ghi ở **💰 Thu Học Phí**.', 'Chọn **người ghi**, bấm **Dán vào sổ**. Ghi sai thì bấm **✏️**.', 'Khoản chi ghi xong thì ẩn số tiền, chỉ Dashboard xem được.']],
      ['cute', 'Thêm, sửa học sinh', ['Ở ô lớp, bấm **👧 Học sinh**.', 'Bấm **➕ Thêm học sinh**, hoặc **✏️** cạnh tên bé.', 'Điền thông tin, chọn **người sửa**, bấm **Lưu**.']],
      ['trophy', 'Vinh danh học sinh', ['Bấm tên bé ở **👧 Học sinh** hoặc ô lớp, bấm **🏆 Vinh danh**.', 'Chọn thành tích, ngày nhận giải (không bắt buộc), bấm **Lưu**.', 'Ngày bé có lớp, ô lớp nhắc chụp ảnh. Chụp xong bấm **Đã chụp**.', 'Vinh danh tự vào mục **Học sinh đạt giải** của Báo cáo giáo viên.']],
      ['match', 'Chuyển lớp, nghỉ học, lên cấp', ['Mở **👧 Học sinh**, tìm bé, bấm vào thẻ.', 'Bấm việc cần làm.', 'Chọn **người sửa** rồi xác nhận.']],
      ['office', 'Sửa lịch dạy', ['Mở **📅 Lịch dạy**, bấm vào lớp.', 'Sửa rồi **Lưu**, hoặc bấm **OFF**.', 'Lỡ sai: vào **Lịch sử** để hoàn tác.']],
      ['wink', 'Chọn ca tuần tới', ['Mở **🕘 Lịch văn phòng**, bấm **🗓 Chọn ca tuần**.', 'Chọn tên mình, chọn ca từng ngày.', 'Bấm **✓ Lưu, mình chọn xong**. Đủ mọi người thì máy tự báo quản lý.']],
      ['tick', 'Xem và xác nhận phiếu nhận xét', ['Bấm Boo **PNX cần làm** ở mép phải.', 'Lớp chưa nộp: bấm **Nhắc cô**. Lớp đã nộp: bấm **Xem phiếu**.', 'Thấy đủ thì bấm **Đủ rồi, xác nhận**. Thiếu thì bấm **Còn thiếu, báo cô**.']],
      ['report', 'In phiếu, in lộ trình', ['Phiếu: bấm **Report cards** ở ô lớp, rồi **PDF**.', 'Lộ trình: mở **🎯 Lộ trình của bé**, bấm **🖨 In để tư vấn**.', 'Nhập mật khẩu văn phòng.']]
    ]],
    gv: ['👩‍🏫 Giáo viên', [
      ['teacher', 'Dạy bài', ['Ở ô lớp, bấm **Lesson plan**.', 'Tìm Day cần dạy.', 'Bấm **Online exercises** để mở bài tập.']],
      ['stars', 'Xem điểm', ['Ở ô lớp, bấm **📊 Xem kết quả**.', 'Xanh là tốt, đỏ là cần giúp thêm.']],
      ['chat', 'Nhắc bé nộp bài', ['Bấm **🔔 Nhắc bé chưa nộp**.', 'Dán vào nhóm Zalo của lớp.']],
      ['write', 'Viết phiếu nhận xét', ['Bấm **Report card**, viết cho từng bé.', 'Bấm **Save**.', 'Lớp kết khoá: viết đủ thì bấm **✔ Done**, hoặc bấm Boo **PNX cần làm** rồi **Nộp phiếu**.', 'Peekaboo xem xong, chuông **🔔** báo đã ghi nhận hoặc cần bổ sung.']],
      ['laptop', 'Giao bài luyện thi', ['Mở **🎓 Cambridge**, chọn Part hoặc đề.', 'Bấm **📤 Giao bài**, chọn lớp, chọn bé.', 'Bấm **📋 Copy tin nhắn**, gửi Zalo.']],
      ['road', 'Xem lịch dạy', ['Bấm **📅 Teaching schedule**.', '**My schedule**: lịch của cô.', '**Whole center**: cả trung tâm.']],
      ['report', 'Xem báo cáo, báo sai số liệu', ['Bấm **📋 Báo cáo 2027**.', 'Bấm vào ô để xem chi tiết, ví dụ ngày đi trễ.', 'Có chỗ sai: ghi ngay trong ô đó, bấm **Gửi phản hồi**.']],
      ['trophy', 'Chụp ảnh vinh danh', ['Bấm chuông **🔔** để xem bé nào được vinh danh.', 'Ngày bé có lớp, ô lớp hiện lời nhắc chụp ảnh.', 'Chụp xong bấm **Đã chụp**.']],
      ['wink', 'Đổi mật khẩu', ['Bấm **🔑 Change password** cạnh **Log out**.', 'Nhập mật khẩu cũ, rồi mật khẩu mới 2 lần.', 'Bấm **Save**. Quên mật khẩu thì nhắn quản lý.']]
    ]],
    hs: ['🧒 Học sinh, phụ huynh', [
      ['cute', 'Mở bài', ['Bấm link cô gửi trong Zalo.', 'Chọn **tên của con**.']],
      ['listen', 'Làm bài', ['Bật loa, bấm **Làm tiếp**.', 'Làm lần lượt từng Exercise.']],
      ['cheer', 'Nộp bài', ['Bấm **✅ Submit**, làm lại câu sai.', 'Bấm **Con làm xong rồi**. Điểm tự gửi cho cô.']]
    ]]
  };
  var P = { tong: [['db'], ['vp'], ['gv', 'hs']], 'van-phong': [['vp'], ['hs']], 'giao-vien': [['gv'], ['hs']] };
  var BOO = new URL('../theme/boo/', document.currentScript.src).href;
  var COL = ['#FFE3EC', '#E0F0FF', '#E2F7E6', '#FFF0C9', '#ECE4FF', '#FFE6D5'], DOT = ['#C2185B', '#1565C0', '#1B7F3B', '#8A5A00', '#5E35B1', '#B3440B'];
  var CSS = '.phd{padding:18px 0 8px}.phd-top{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;margin-bottom:16px}.phd-top>img{width:92px;height:84px;object-fit:contain}.phd-top h2{margin:0;font-size:30px;line-height:1.15}.phd-top p{margin:2px 0 0;font-weight:700}' +
    '.phd-pg{display:flex;flex-wrap:wrap;gap:8px;margin-left:auto}.phd-pg button{all:unset;box-sizing:border-box;cursor:pointer;font-weight:800;font-size:16px;padding:9px 18px;border-radius:999px;background:#fff;border:2px solid #33479C;color:#33479C}.phd-pg button[aria-pressed=true]{background:#33479C;color:#fff}.phd-pg button:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.phd .phd-h{font-size:24px;margin:24px 0 12px}.phd .phd-h:first-child{margin-top:6px}.phd-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}.phd-k{border-radius:28px;padding:16px 20px 18px;color:#22264A;text-align:left}' +
    '.phd-t{display:flex;align-items:center;gap:12px;margin-bottom:8px}.phd-t img{width:84px;height:80px;object-fit:contain;flex:none}.phd-t h3{margin:0;font:800 21px/1.2 "Baloo 2",Nunito,sans-serif;color:var(--d)}' +
    '.phd-k ol{list-style:none;margin:0;padding:0;counter-reset:s}.phd-k li{counter-increment:s;position:relative;margin:0;padding:5px 0 5px 36px;font-size:16.5px;line-height:1.45}.phd-k li:before{content:counter(s);position:absolute;left:0;top:5px;width:25px;height:25px;border-radius:50%;background:#fff;color:var(--d);font-weight:900;font-size:14px;line-height:25px;text-align:center}.phd-k li b{color:var(--d)}' +
    '.phd-n{display:flex;align-items:center;gap:10px;background:#fff;border-radius:22px;padding:8px 18px;margin:18px 0 0;font-weight:700}.phd-n img{width:52px;height:48px;object-fit:contain}' +
    '@media(max-width:1000px){.phd-g{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:680px){.phd-g{grid-template-columns:1fr;gap:14px}.phd-pg{margin-left:0}.phd-top h2{font-size:25px}.phd-top>img{width:70px;height:64px}.phd-top>div:not(.phd-pg){flex:1}.phd-pg button{font-size:15px;padding:8px 14px}}';
  function css() { if (document.getElementById('phd-css')) return; var s = document.createElement('style'); s.id = 'phd-css'; s.textContent = CSS; document.head.append(s); }
  function bold(t) { return t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
  function boo(n) { return '<img src="' + BOO + n + '.png" alt="">'; }
  function cards(k) {
    return '<div class="phd-g">' + S[k][1].map(function (x, i) {
      return '<article class="phd-k" style="background:' + COL[i % 6] + ';--d:' + DOT[i % 6] + '"><div class="phd-t">' + boo(x[0]) + '<h3>' + x[1] + '</h3></div><ol>' + x[2].map(function (s) { return '<li>' + bold(s) + '</li>'; }).join('') + '</ol></article>';
    }).join('') + '</div>';
  }
  function mount(root, who) {
    if (root.firstChild) return; css();
    var pages = P[who], d = document.createElement('div'); d.className = 'phd';
    d.innerHTML = '<div class="phd-top">' + boo('idea') + '<div><h2>Hướng dẫn sử dụng</h2><p>Bạn muốn làm gì? Tìm ô đó rồi làm theo số nhé!</p></div><div class="phd-pg" role="group" aria-label="Trang hướng dẫn">' +
      pages.map(function (p, i) { return '<button type="button" aria-pressed="' + !i + '">' + (p.length > 1 ? '👩‍🏫 Giáo viên, học sinh' : S[p[0]][0]) + '</button>'; }).join('') + '</div></div>' +
      pages.map(function (p, i) { return '<div class="phd-p"' + (i ? ' hidden' : '') + '>' + p.map(function (k) { return (p.length > 1 ? '<h2 class="phd-h">' + S[k][0] + '</h2>' : '') + cards(k); }).join('') + '</div>'; }).join('') +
      '<p class="phd-n">' + boo('giggle') + '<span>Web chỉ soạn sẵn tin nhắn, mình tự dán và gửi trong Zalo nhé.</span></p>';
    var b = d.querySelectorAll('.phd-pg button'), v = d.querySelectorAll('.phd-p');
    [].forEach.call(b, function (x, i) { x.onclick = function () { [].forEach.call(b, function (y, k) { y.setAttribute('aria-pressed', String(k === i)); v[k].hidden = k !== i; }); }; });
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
