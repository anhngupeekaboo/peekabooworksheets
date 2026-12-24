/* ❓ Hướng dẫn sử dụng, nằm trong tài khoản (Dashboard, Văn phòng, Giáo viên), không có trang công khai.
   PKHD.mount(root, 'tong' | 'van-phong' | 'giao-vien'): vẽ các trang của tài khoản đó
   PKHD.nav(wb): nút ❓ Hướng dẫn trên thanh menu Văn phòng
   S: mỗi trang là [tên, [[tên nhóm, [các việc]], …]]
   Mỗi việc: [mascot theme/boo, tên việc, [các bước ngắn, tối đa 3], ngày thêm (không bắt buộc)]; **chữ** = tên nút trên web, nên gọi theo tên mục, không tả vị trí trên menu
   Việc có ngày thêm thì hiện nhãn "Mới" trong MOI ngày */
(function () {
  var S = {
    db: ['📊 Dashboard', [
      ['Xem nhanh', [
        ['center', 'Xem cả trung tâm', ['Mở **🏠 Tổng quan**.', 'Bấm ô màu để xem chi tiết.']],
        ['mega', 'Xem ai vừa sửa gì', ['Bấm chuông **🔔**.']],
        ['stars', 'Xem điểm mọi lớp', ['Mở **📊 Kết quả**, bấm tên lớp.', 'Tìm một bé: **👧 Tất cả học sinh**.'], '2026-12-25'],
        ['laptop', 'Xem màn hình giáo viên', ['Mở **👩‍🏫 Giáo viên**, bấm tên cô.', 'Chỉ xem, không sửa được.'], '2026-12-25']
      ]],
      ['Lịch và lớp', [
        ['plan', 'Cho lớp nghỉ, đổi lịch', ['Mở **📅 Lịch dạy**, bấm vào lớp.', 'Bấm **OFF**, hoặc sửa rồi **Lưu**.', 'Nghỉ nhiều lớp: **Trung tâm OFF**.']],
        ['day', 'Đổi ngày bắt đầu', ['Mở **📅 Lịch dạy**, bấm vào lớp.', 'Bấm **📅 Đổi ngày bắt đầu**.']],
        ['starters', 'Thêm lớp phụ đạo', ['Mở **📅 Lịch dạy**.', 'Bấm **＋ Lớp phụ đạo**, chọn cô, ca, lương.', 'Có trợ giảng: **＋ Thêm TA**.']],
        ['tick', 'Chốt ca văn phòng', ['Mở **🕘 Lịch văn phòng**.', 'Bấm **🗓 Chọn ca tuần**, xem lại.', 'Bấm **🔒 Chốt lịch**.']],
        ['trophy', 'Kết khoá, lên cấp cả lớp', ['Mở **📋 Danh sách lớp**, bấm lớp.', 'Bấm **🏁 Kết khoá** hoặc **⬆️ Lên cấp độ mới**.']]
      ]],
      ['Tiền và báo cáo', [
        ['write', 'Ghi thu, chi', ['Mở **💸 Thu - Chi**.', 'Chọn **＋ Khoản thu** hoặc **－ Khoản chi**.', 'Điền rồi bấm **Dán vào sổ**.'], '2026-12-25'],
        ['ket', 'Doanh thu, tính lương', ['Mở **🔒 Doanh thu** hoặc **🔒 Tính lương**.', 'Nhập mã, bấm **Mở**.', 'In lương: **🖨 Phiếu lương**.']],
        ['report', 'Báo cáo giáo viên', ['Mở **📋 Báo cáo GV**, bấm tên cô.', 'Sửa rồi bấm **Done**.', 'Trả lời phản hồi: **Đã xử lý**.']]
      ]]
    ]],
    vp: ['🏢 Văn phòng', [
      ['Học sinh', [
        ['cute', 'Thêm học sinh mới', ['Mở **👧 Học sinh**, bấm **➕ Thêm học sinh mới**.', 'Chọn lớp, nhập thông tin.', 'Bấm **Thêm học sinh**.'], '2026-12-25'],
        ['write', 'Sửa thông tin', ['Mở **👧 Học sinh**, bấm vào thẻ của bé.', 'Bấm **✏️ Sửa thông tin**, rồi **Lưu**.'], '2026-12-25'],
        ['match', 'Chuyển lớp, nghỉ học', ['Bấm vào thẻ của bé.', 'Bấm **🔁 Chuyển lớp** hoặc **⏸️ Nghỉ học**.', 'Xác nhận.']],
        ['trophy', 'Vinh danh học sinh', ['Bấm vào thẻ của bé, bấm **🏆 Vinh danh**.', 'Chọn thành tích, bấm **Lưu**.', 'Chụp ảnh xong: **Đã chụp** ở ô lớp.'], '2026-12-25']
      ]],
      ['Điểm danh, phụ đạo', [
        ['day', 'Điểm danh', ['Ở ô lớp, bấm **📊 Xem kết quả**.', 'Bấm **Điểm danh**, chọn bé **Vắng**.', 'Bấm **Lưu điểm danh**.'], '2026-12-25'],
        ['starters', 'Xếp lịch phụ đạo', ['Mở **🎟 Phụ đạo**.', 'Bấm **Copy link cho phụ huynh**, gửi Zalo.', 'Xếp giúp ba mẹ: **Nhập buổi**.'], '2026-12-25']
      ]],
      ['Học phí, thu chi', [
        ['love', 'Thu học phí', ['Mở **💰 Thu Học Phí**, bấm lớp.', 'Nhắc phụ huynh: **💬 Nhắc**.', 'Ghi tiền: **➕ Thu**.'], '2026-12-25'],
        ['ket', 'Thu theo tháng, giảm giá', ['Bấm vào thẻ của bé, xem **💰 Học phí & sách**.', 'Bấm chế độ thu, chọn **📆 Thu theo tháng**.', 'Giảm giá: **✏️ Sửa**.'], '2026-12-25'],
        ['write', 'Ghi thu, chi', ['Mở **💸 Thu - Chi**.', 'Chọn **＋ Khoản thu** hoặc **－ Khoản chi**.', 'Điền rồi bấm **Dán vào sổ**.'], '2026-12-25']
      ]],
      ['Kết khoá, phiếu', [
        ['mail', 'Gửi kết khoá: nhóm lớp', ['Mở **📋 Danh sách lớp**, bấm lớp, bấm **📣 Phiếu kết khoá**.', 'Chép tin nhắn, tải ảnh, gửi Zalo.', 'Bấm **✓ Đã gửi nhóm lớp**.'], '2026-12-25'],
        ['hearteyes', 'Gửi kết khoá: phụ huynh', ['Trong **📣 Phiếu kết khoá**, mở **Riêng phụ huynh**.', 'Bấm tên bé cần gửi, chép tin nhắn của bé.', 'Bấm **✓ Đã gửi, sang bé tiếp**.'], '2026-12-25'],
        ['pairs', 'Xác nhận phiếu nhận xét', ['Bấm Boo **PNX cần làm**.', 'Bấm **Xem phiếu**.', 'Bấm **Đủ rồi, xác nhận** hoặc **Còn thiếu, báo cô**.'], '2026-12-25'],
        ['report', 'In phiếu, lộ trình', ['Phiếu: **Report cards** ở ô lớp.', 'Lộ trình: **🎯 Lộ trình của bé**.']]
      ]],
      ['Bài tập, đề, tài liệu', [
        ['laptop', 'Giao bài về nhà', ['Ở ô lớp, bấm **Assign homework**.', 'Chọn Day, bấm **Copy message**.', 'Dán vào Zalo của lớp.']],
        ['quiz', 'Placement Test', ['Mở **📝 Đề kiểm tra**, chọn đề.', 'Bấm **📤 Giao bài** hoặc **🖨 In đề**.', 'Xem **📊 Kết quả Placement Test**.'], '2026-12-25'],
        ['tick', 'Nhận điểm Mock test', ['Xem ô **📝 Kết quả Mock test mới**.', 'Bấm **✓ Đã nhận kết quả**.'], '2026-12-25'],
        ['read', 'Lấy sách, tài liệu', ['Mở **📚 Tài liệu giảng dạy**.', 'Bấm **📂 Mở thư mục**.'], '2026-12-25']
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
        ['sign', 'Mở lesson plan lớp dạy thay', ['Tìm ô **🔁 Lớp dạy thay**.', 'Bấm **Lesson plan**.'], '2026-12-25'],
        ['idea', 'Chữa Cambridge từng câu', ['Mở **🎓 Cambridge**, chọn Part.', 'Bấm **🎯 Từng câu**.', 'Bấm **✔ Kiểm tra**, rồi **Câu sau ▶**.'], '2026-12-25'],
        ['starters', 'Dạy phụ đạo', ['Mở **🎟 Phụ đạo**, bấm buổi, bấm tên bé.', 'Chọn **Có mặt** hoặc **Vắng**.', 'Bấm **Lưu buổi phụ đạo**.'], '2026-12-25']
      ]],
      ['Bài tập và điểm', [
        ['stars', 'Xem điểm', ['Ở ô lớp, bấm **📊 Xem kết quả**.', 'Xanh là tốt, đỏ là cần giúp.']],
        ['chat', 'Nhắc bé nộp bài', ['Bấm **🔔 Nhắc bé chưa nộp**.', 'Dán vào Zalo của lớp.']],
        ['laptop', 'Giao bài luyện thi', ['Mở **🎓 Cambridge**, chọn bài.', 'Bấm **📤 Giao bài**, chọn lớp.', 'Bấm **📋 Copy tin nhắn**, gửi Zalo.']],
        ['spell', 'Chữa bài viết', ['Mở **✍️ Bài viết**, chọn bài.', 'Bấm **Sửa ngay**, chạm chữ sai để sửa.', 'Bấm **Gửi học sinh**.'], '2026-12-25'],
        ['quiz', 'Gửi điểm Mock test', ['Ở ô lớp, bấm **Ghi điểm Mock test**.', 'Nhập số câu đúng.', 'Bấm **Gửi điểm cho văn phòng**.'], '2026-12-25']
      ]],
      ['Phiếu, lịch, tài khoản', [
        ['write', 'Viết phiếu nhận xét', ['Ở ô lớp, bấm **Report card**.', 'Viết xong bấm **Save**.', 'Lớp kết khoá: bấm thêm **✔ Done**.'], '2026-12-25'],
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
        ['starters', 'Chọn lịch phụ đạo', ['Mở link, gõ tên con.', 'Chọn buổi, bấm **Xác nhận**.'], '2026-12-25']
      ]]
    ]]
  };
  var P = { tong: [['db'], ['vp'], ['gv', 'hs']], 'van-phong': [['vp'], ['hs']], 'giao-vien': [['gv'], ['hs']] };
  var MOI = 14;
  var BOO = new URL('../theme/boo/', document.currentScript.src).href;
  var COL = ['#FFE3EC', '#E0F0FF', '#E2F7E6', '#FFF0C9', '#ECE4FF', '#FFE6D5'], DOT = ['#C2185B', '#1565C0', '#1B7F3B', '#8A5A00', '#5E35B1', '#B3440B'];
  /* mỗi việc là một con đường: Boo và tên việc ở đầu, mỗi bước một trạm, trạm cuối có cờ. Điện thoại: đường đi dọc */
  var CSS = '.phd{padding:18px 0 8px}.phd [hidden]{display:none!important}.phd-top{display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;margin-bottom:16px}.phd-top>img{width:92px;height:84px;object-fit:contain}.phd-top h2{margin:0;font-size:30px;line-height:1.15}.phd-top p{margin:2px 0 0;font-weight:700}' +
    '.phd-pg{display:flex;flex-wrap:wrap;gap:8px}.phd-pg button{all:unset;box-sizing:border-box;cursor:pointer;font-weight:800;font-size:16px;padding:9px 18px;border-radius:999px;background:#fff;border:2px solid #33479C;color:#33479C}.phd-pg button[aria-pressed=true]{background:#33479C;color:#fff}.phd-pg button:focus-visible,.phd-q:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.phd-q{box-sizing:border-box;width:270px;max-width:100%;height:46px;margin-left:auto;padding:0 18px;border:2px solid #33479C;border-radius:999px;background:#fff;color:#22264A;font:700 16px Nunito,sans-serif}.phd-0{font-weight:700}' +
    '.phd .phd-h{font-size:26px;margin:28px 0 4px}.phd .phd-h:first-child{margin-top:6px}.phd .phd-gh{margin:22px 0 10px;font:800 21px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C}.phd-m{display:inline-block;vertical-align:2px;background:#C8102E;color:#fff;border-radius:999px;padding:2px 10px;font:800 13px/1.4 Nunito,sans-serif}' +
    '.phd-g{display:flex;flex-direction:column;gap:12px}.phd-k{display:grid;grid-template-columns:290px minmax(0,1fr);align-items:center;border-radius:28px;padding:14px 20px;color:#22264A;text-align:left}' +
    '.phd-t{display:flex;align-items:center;gap:10px}.phd-t img{width:80px;height:76px;object-fit:contain;flex:none}.phd-t h3{margin:0;font:800 20px/1.2 "Baloo 2",Nunito,sans-serif;color:var(--d)}' +
    '.phd-k ol{list-style:none;margin:0;padding:0;counter-reset:s;display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}.phd-k li{counter-increment:s;position:relative;margin:0;padding:50px 10px 0;font-size:16px;line-height:1.4;text-align:center}.phd-k li b{color:var(--d)}' +
    '.phd-k li:before{content:counter(s);position:absolute;z-index:1;left:50%;top:0;width:40px;height:40px;margin-left:-20px;box-sizing:border-box;border-radius:50%;background:#fff;border:4px solid var(--d);color:var(--d);font:800 18px/32px "Baloo 2",Nunito,sans-serif;text-align:center}' +
    '.phd-k li:after{content:"";position:absolute;right:50%;top:12px;width:100%;height:16px;background:linear-gradient(90deg,#fff 60%,transparent 0) 0 50%/20px 3px repeat-x,var(--d)}.phd-k li:first-child:after{width:50%;border-radius:8px 0 0 8px}' +
    '.phd-k li i{position:absolute;z-index:2;left:50%;top:-9px;margin-left:13px;font-style:normal;font-size:22px;line-height:1}' +
    '.phd-n{display:flex;align-items:center;gap:10px;background:#fff;border-radius:22px;padding:8px 18px;margin:18px 0 0;font-weight:700}.phd-n img{width:52px;height:48px;object-fit:contain}' +
    '@media(max-width:1000px){.phd-k{grid-template-columns:220px minmax(0,1fr)}.phd-t img{width:64px;height:60px}.phd-t h3{font-size:18px}}' +
    '@media(max-width:760px){.phd-top h2{font-size:25px}.phd-top>img{width:70px;height:64px}.phd-top>div:not(.phd-pg){flex:1}.phd-q{margin-left:0;width:100%}.phd-pg button{font-size:15px;padding:8px 14px}.phd-k{display:block;padding:12px 16px 14px}.phd-t h3{font-size:20px}.phd-k ol{display:block;padding-left:12px}' +
      '.phd-k li{text-align:left;padding:7px 0 0 62px;min-height:68px;box-sizing:border-box;display:flow-root}.phd-k li:before{left:0;margin-left:0}.phd-k li:after,.phd-k li:first-child:after{right:auto;left:12px;width:16px;top:auto;bottom:calc(100% - 20px);height:72px;border-radius:0;background:linear-gradient(#fff 60%,transparent 0) 50% 0/3px 20px repeat-y,var(--d)}.phd-k li:first-child:after{height:22px;border-radius:8px 8px 0 0}.phd-k li:last-child{min-height:44px}.phd-k li i{left:31px;margin-left:0;top:-9px;font-size:22px}}';
  function css() { if (document.getElementById('phd-css')) return; var s = document.createElement('style'); s.id = 'phd-css'; s.textContent = CSS; document.head.append(s); }
  function bold(t) { return t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
  function boo(n) { return '<img src="' + BOO + n + '.png" alt="">'; }
  function moi(d) { return d && Date.now() - new Date(d + 'T00:00:00+07:00') < MOI * 864e5; }
  function cards(k) {
    var n = 0;
    return S[k][1].map(function (g) {
      return '<section class="phd-s">' + (g[0] ? '<h3 class="phd-gh">' + g[0] + '</h3>' : '') + '<div class="phd-g">' + g[1].map(function (x) {
        var i = n++ % 6;
        return '<article class="phd-k" style="background:' + COL[i] + ';--d:' + DOT[i] + '"><div class="phd-t">' + boo(x[0]) + '<h3>' + x[1] + (moi(x[3]) ? ' <span class="phd-m">Mới</span>' : '') + '</h3></div><ol>' + x[2].map(function (s, j) { return '<li>' + bold(s) + (j === x[2].length - 1 ? '<i aria-hidden="true">🏁</i>' : '') + '</li>'; }).join('') + '</ol></article>';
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
    d.innerHTML = '<div class="phd-top">' + boo('idea') + '<div><h2>Hướng dẫn sử dụng</h2><p>Bạn muốn làm gì? Tìm việc đó rồi đi theo đường nhé!</p></div><input class="phd-q" type="search" placeholder="Tìm việc, ví dụ: phụ đạo" aria-label="Tìm trong hướng dẫn"><div class="phd-pg" role="group" aria-label="Trang hướng dẫn">' +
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
