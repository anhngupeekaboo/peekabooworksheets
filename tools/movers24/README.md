# GRF Movers B · lộ trình cũ 24 buổi

Dùng cho các lớp còn học lộ trình cũ (danh sách `OLD` trong `giaovien/cls.js`): test ở buổi 8, 16, 24.

- `plan.py`: chủ đề, ngữ pháp, từ vựng từng buổi và các bài luyện Part dùng lại từ trang `movers-b…` đã có.
- `data/grf-movers-b.txt`: 3 bài ngữ pháp mỗi buổi (cú pháp ở `tools/prepare2026/README.md`). `data/vocab.txt`: flashcards.
- Slide nói B1, B2, B3: `noidung/slides/grf-movers-b-24-b1…b3`. Kịch bản: `kids/_src/speaking_24.json`.

Dựng lại:

```
python3 tools/movers24/build.py
python3 tools/flash/apply.py $(ls -d grf-movers-b-24-day{1,2,3,9,10,11,12,17,18,19,20})
python3 tools/movers24/build.py --plan
python3 kids/_src/lpweb_extra.py
```

Kho mã này công khai: không ghi mật khẩu, tài khoản, link phiếu cũ hay link Canva có quyền sửa.
