# peekabooworksheets

## Tra từ bấm đúp (double-tap dictionary)

Every page loads `lookup/lookup.js`: double-click (computer) or double-tap
(phone/tablet) an English word to see its Vietnamese meaning and a 🔊 button
that reads it aloud. Buttons, links, inputs and anything clickable are left
alone, so exercises work as before.

- **New pages:** run `python3 tools/add_lookup.py` once after adding them (it
  only touches pages that don't have the dictionary yet).
- **Lesson meanings:** if a page defines `window.VI_DICT = {word: "nghĩa"}` or
  `window.VOCAB` (rows `[word, pos, ipa, definition, vietnamese, example]`),
  those meanings are shown first as "Nghĩa trong bài".
- **Common meanings:** edit `tools/dict-src/core.txt` (`word|nghĩa`), then
  rebuild the data with `python3 tools/build_dict.py dictionary_en_vi.db lookup/d`
  (database from skypediacode/english-vietnamese-dictionary, CC BY-SA 4.0;
  see `lookup/LICENSE.md`).

## Giao bài (assignment mode)

Every page (through `lookup/lookup.js`) loads `assign/assign.js`:

- **Giáo viên:** bấm **📤 Giao bài** (góc dưới bên trái) → nhập lớp + tên bài →
  **Tạo link giao bài** → link được copy để gửi học sinh. Lần đầu cần dán URL
  Google Apps Script (hướng dẫn ngay trong hộp thoại; code ở
  `assign/apps-script.gs`). URL được lưu trên máy giáo viên và nằm trong link,
  nên mỗi giáo viên có thể dùng Google Sheet riêng.
- **Học sinh:** mở link → nhập Họ tên Tiếng Việt + Nickname (nhớ trên máy) →
  điểm Lần 1 và kết quả cuối tự gửi về Sheet. Đi tiếp sang các bài con trong
  cùng thư mục vẫn giữ chế độ giao bài.
- **Google Sheet:** mỗi tuần (Thứ Hai → Chủ Nhật) một tab "Tuần 21.12 – 27.12.2026"
  ghi tất cả học sinh luyện tập trong tuần (mỗi phần bài một dòng), bên phải có
  bảng thống kê từng học sinh: số bài, tổng câu đúng, điểm trung bình.
- **Cột Level / Part:** trang tự nhận Level từ địa chỉ (starters, movers, flyers,
  ket, pet, ielts…) và Part từ tên bài ("Reading Part 3", "Dạng 2").
- **📅 Tổng hợp năm yyyy:** tab đầu tiên, mỗi học sinh một dòng cả năm (số tuần,
  số bài, điểm TB, số bài từng tháng T1…T12).
- **💬 Góp ý bài:** học sinh bấm nút trên thanh "Bài được giao" (hoặc hiện sau khi
  bấm "Em làm xong rồi"), chọn cảm nhận + viết góp ý, không bắt buộc. Ghi vào tab
  "💬 Góp ý bài".
- Sau khi sửa `assign/apps-script.gs`: dán lại code vào Apps Script, rồi
  Triển khai → Quản lý tùy chọn triển khai → ✏️ → Phiên bản mới → Triển khai.
- **Điểm lấy từ đâu:** engine `PK.flow` (mọi `peek.js`) và bài thi thử
  (`exam.js`) phát sự kiện `pk:score`. Trang tự viết script được đọc từ thông
  báo "Lần 1: … 7/10", "Kết quả: 9/10". Trang không có điểm tự chấm (flashcards)
  có nút **✅ Em làm xong rồi**.
