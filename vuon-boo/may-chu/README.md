# Máy chủ Vườn Boo

- Chạy ở `https://anhngupeekaboo.com/vuon/api.php` (Hostinger, PHP 8.3, MySQL). Chỉ `api.php` và `cau.json` nằm trong thư mục web `public_html/vuon/`.
- Khoá và mật khẩu cơ sở dữ liệu ở `domains/anhngupeekaboo.com/vuon-cauhinh.php`, ngoài thư mục web, không đưa vào kho.
- Apps Script giữ cùng khoá trong `VUON_KHOA` (kho để `null`), hai lệnh `vuon_ds` và `vuon_ve`.
- `bang.sql`: tạo bảng, chạy lại được nhiều lần.
- Sửa `api.php` hoặc `cau.json` xong phải chép lại lên Hostinger. GitHub Pages không chạy PHP.
- Sửa câu hỏi: sửa `../tu.txt` (từ mới thêm ở cuối), chạy `python3 vuon-boo/tao.py`.
