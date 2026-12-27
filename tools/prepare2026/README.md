# Lộ trình KET, PET 2026 (giáo trình Prepare)

Sinh các trang `ket-a-2026-day…` đến `pet-c-2026-day…`. Đây là lộ trình cũ, các lớp mở trước vẫn học nên có nhãn xám **2026**.

```
python3 tools/prepare2026/build.py [ket-a …] [--day 1-2] [--no-audio]   # XOÁ rồi dựng lại các thư mục *-2026-day*
python3 tools/flash/apply.py *-2026-day*                                # bắt buộc chạy sau: đổi flashcard sang thẻ 2 mặt
python3 kids/_src/lpweb_extra.py                                        # lesson plan + danh sách Day để giao (office/days.json)
```

- `nangcap.py`: nâng giao diện các buổi luyện đề (ket-c-test6…8, pet-c-day15…28) và gắn thêm bài Word games, Writing (`data/writing.txt`) cho KET C buổi 21–29, PET C buổi 4–28. Dựng lại PET C bằng `build.py` thì phải chạy lại script này.
- `thay_bai.py <cấp> <day>`: chỉ dựng lại các bài lấy ở `data/` của một Day (không cần bản tải Wordwall), sửa luôn trang danh sách bài và tên bài trong bản gốc lesson plan.
- `plan.json`: các bài của từng Day theo thứ tự. Mục có mã số là bài Wordwall cũ, `null` là bài lấy ở `data/`, `gh` là trang đã có sẵn trên web.
- `data/<cấp>.txt`: bài đọc, nghe, ngữ pháp. `defs.txt`: định nghĩa, nghĩa bổ sung cho flashcard. `pr.js`, `pr.css`: phần chạy trên trang (build chép sang `prepare-2026/assets/`).
- Dựng lại bài Wordwall cần bản tải về trong `/tmp/ww/cache` và `/tmp/lk` (xem `tools/oldlinks`). Không còn bản tải thì sửa thẳng trang bài.
- Lớp nào có nhãn 2026: danh sách `Y26` trong `giaovien/cls.js`. Lớp học xong lộ trình cũ thì xoá khỏi danh sách.

## Cách viết `data/<cấp>.txt`

| Dòng | Nghĩa |
|---|---|
| `== 1-2.3 Tên bài` | bài thứ 3 trong các mục `null` của Day 1–2 |
| `K` | bài chép nguyên văn từ sheet: giữ đúng thứ tự A, B, C |
| `R câu hướng dẫn` | câu hướng dẫn chép từ sheet, hiện trên đầu bài |
| `T Tên bài đọc`, `\| đoạn văn` | bài đọc; `[[đáp án\|đáp án khác]]` là ô gõ, `{1}` là ô chọn |
| `1 => *đúng / sai / sai` | lựa chọn cho ô `{1}` |
| `? Câu hỏi => *a / b / c :: giải thích` | trắc nghiệm, `*` là đáp án đúng |
| `O A / B / C` rồi `? Câu hỏi => B` | các câu dùng chung lựa chọn (tối đa 10) |
| `N thông báo` | khung thông báo cho câu `?` ngay sau, `\n` là xuống dòng |
| `_ câu có [[ô trống]]`, `!` | điền từ; `!` bật Word bank, `! từ, từ` thêm từ thừa |
| `> Câu đúng.` | sắp xếp từ thành câu |
| `@ Vai: lời` / `@@ Vai: lời` | audio cho cả bài / cho câu `?` ngay trước |
| `A file.mp3` / `AA file.mp3` | dùng lại audio đã có trong `assets/a/` cho cả bài / cho câu `_` hoặc `?` ngay sau (có thêm `@`, `@@` thì chỉ dùng làm lời thoại) |
| `D< 6.2: từ, từ` | dictation lấy lời thoại của mục 6.2 |
| `W đề`, `min 100`, `M bài mẫu` | bài viết |
| `# ghi chú`, `// …` | ô lý thuyết; dòng bỏ qua |
