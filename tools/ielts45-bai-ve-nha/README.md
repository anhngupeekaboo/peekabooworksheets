# Bài về nhà IELTS 4.0–4.5 và 4.5–5.0 (kiểu mới, 01/01/2027)

Thứ tự mỗi Day: từ vựng, dùng từ, ngữ pháp, xây từ, xây câu, xây đoạn, rồi Extra. Khóa 4.0–4.5 đang chạy ở `peekabooielts.com/ielts-4045-dayN-ve-nha/`. Khóa 4.5–5.0 soạn xong 01/01/2027, chờ cô duyệt.

- `bvn_bai/k1u*.txt`, `k2u*.txt`: nội dung 30 Day của khóa 1 và khóa 2. `bvn_ipa.txt`: phiên âm thêm. `bvn.py`: đọc nội dung và thay phần homework. `bv.css`, `bv.js`: dạng bài mới.
- Bộ dựng gốc ở nhánh `claude/project-thread-aph96x`, commit `f2dbf7898`, thư mục `tools/ielts45/`.

Dựng lại: lấy commit đó, chép các file ở đây (trừ README và patch) vào `tools/ielts45/`, chạy `git apply tools/ielts45-bai-ve-nha/thay-doi.patch`, rồi
`python3 tools/ielts45/build.py --khoa 1|2 --only N --audio` và `node tools/ielts45/pdf.js '^ielts-(4045|4550)-day'`.

Chỉ đưa lên web các thư mục `-ve-nha`. Khi dựng, tiếng của bài trên lớp cũng bị thu lại: không chép đè bài trên lớp.
