# Bài về nhà IELTS 4.0–4.5 (kiểu mới, 01/01/2027)

Thứ tự mỗi Day: từ vựng, dùng từ, ngữ pháp, xây từ, xây câu, xây đoạn, rồi Extra. Đang chạy ở `peekabooielts.com/ielts-4045-dayN-ve-nha/`.

- `bvn_bai/k1u*.txt`: nội dung 30 Day. `bvn.py`: đọc nội dung và thay phần homework. `bv.css`, `bv.js`: dạng bài mới.
- Bộ dựng gốc ở nhánh `claude/project-thread-aph96x`, commit `f2dbf7898`, thư mục `tools/ielts45/`.

Dựng lại: lấy commit đó, chép các file ở đây (trừ README và patch) vào `tools/ielts45/`, chạy `git apply tools/ielts45-bai-ve-nha/thay-doi.patch`, rồi
`python3 tools/ielts45/build.py --khoa 1 --only N --audio` và `node tools/ielts45/pdf.js '^ielts-4045-day'`.

Chỉ đưa lên web các thư mục `-ve-nha`. Khi dựng, tiếng của bài trên lớp cũng bị thu lại: không chép đè bài trên lớp.
