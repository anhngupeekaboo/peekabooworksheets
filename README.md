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

## Lesson plan đã khoá

Kho này công khai, nên `lesson-plan/*.html` chỉ là **bản mã hoá**: đăng nhập đúng thì Apps Script (`lp_key`) mới trả chìa khoá của trang (`assign/lpk.js`).
Giáo viên chỉ mở được cấp độ đang dạy, trang danh sách chỉ tài khoản Tổng mở được.

- **Không sửa tay `lesson-plan/*.html` và không đưa nội dung lesson plan vào kho.** Bản gốc ở `/mnt/project-files/lesson-plan-src/` (`pages/`, `plans.json`, `plan_2026.txt`, `plan_bosung.txt`).
- Sửa bản gốc (hoặc chạy `lpweb.py`, `lpweb_extra.py`) rồi chạy `python3 tools/lp_lock.py`; kiểm tra bằng `python3 tools/lp_lock.py --check`.
- `LP_KHOA` trong `assign/apps-script.gs` phải để `null`.

**Ba thẻ trên trang lesson plan (`assign/lp-view.js`):** trang gốc của từng cấp độ nạp `../assign/lp-view.js` ngay sau `gate.js`. Script đọc bảng lesson plan đã mở khoá rồi tự sắp lại ngay trên máy người xem, không đổi nội dung gốc:

- **📋 Lesson plan**: bảng như cũ, ô nội dung canh trái, ô tiêu đề và cột Day canh giữa.
- **🗺 Course outline** (`#outline`): mỗi Day một dòng với SB, WB, Vocab topic, Grammar, Exam part, WS. Cột nào cả khoá không có nội dung thì tự ẩn. Bấm số Day để nhảy tới Day đó ở thẻ Lesson plan. Nút **In Course outline** in A4 qua `window.print()` nên vẫn hỏi mật khẩu in và có logo chìm (`assign/print-lock.js`). Bảng không vừa một trang thì mỗi phần (A1, A2…) sang một trang riêng, cỡ chữ tự chọn để mỗi phần vừa một trang.
- **🎬 Teaching aids** (`#aids`): poster, slide, video mẫu, script, YouTube gom về một bảng (lấy từ cột PRESENTATION hoặc phần SPEAKING · SAMPLE VIDEOS của trang gốc). Trang chưa có video mẫu thì không có thẻ này.

Thêm cấp độ mới: trang sinh từ `lpweb.py`, `lpweb_extra.py` đã có sẵn thẻ script. Đổi cách ghi Grammar, Vocabulary trong bản gốc thì mở thẻ Course outline xem lại, vì các cột được đọc từ chữ trong bảng.

## Mật khẩu in, nhật ký, email cảnh báo

- `assign/print-lock.js`: tab đăng nhập Văn phòng, Dashboard thì in, tải không hỏi mật khẩu, mỗi lần gửi `in_ghi` để máy chủ ghi vào 🧾 Nhật ký thao tác. Giáo viên chỉ xem: nút in, tải bị ẩn, phím tắt hiện lời nhắc. Người ngoài phải nhập mật khẩu Văn phòng. In trong khung ẩn thì tự kiểm `PKPrintLock.gv()` và gọi `PKPrintLock.ghi('in', tên)`.
- Mọi trang nhân viên, giáo viên mở cũng ghi một dòng "Mở trang" (gộp cùng trang trong 30 phút).
- Lesson plan: link Drive không phải video (sách, audio, thư mục tài liệu) mở thẳng Drive, tải được (`sach()` trong `assign/drive-view.js`). Link có ▶ hoặc chữ video vẫn chỉ xem trong trang.
- Quyền Dashboard: Admin (tài khoản `Tổng`) xem hết, không hỏi mã; Quản lý (nhóm `ad`) có mọi mục, trừ Doanh thu, và nhập mã ở Tính lương, Hồ sơ trung tâm. Máy chủ chặn ở `dtKhoa_`, `luMa_`.
- Chuông (`assign/teach.js`): Admin, Quản lý có tab Học sinh và tab Nhân viên (`nv` của lệnh `alerts`: 60 việc, 40 lượt mở trang mới nhất; số trên chuông không đếm mở trang). Bộ lọc nhân viên, mức, ngày, tìm chữ có ở chuông và mục 🧾 Nhật ký thao tác; ít quan trọng là việc "Mở trang".
- Mock Test Starters đến PET: Văn phòng, Dashboard vào thẳng, chìa do máy chủ trả (`kho_key`, `KHO_DAU` chỉ có trong bản dán). Đổi mật khẩu lớp thì lần nhập đúng đầu tiên cập nhật chìa mới (`kho_luu`).
- Email (`cbXem_`, `cbSang_` trong `assign/apps-script.gs`): ngoài giờ `CB_GIO`, in tải nhiều `CB_TAI`, máy lạ, làm ngày không có ca, tóm tắt hôm qua sau 7:00. `CB_EMAIL` trong kho phải để `null`.

## Game trên lớp (`giaovien/game.js`)

Tab 🎮 Game ở trang Teacher: vòng quay gọi tên, magic box, chia đội (đoàn tàu Boo), giữ im lặng (Boo trốn tìm, đo độ to qua micro trong máy, không ghi âm), kho báu (2 đến 6 đội, câu hỏi từ bộ tự nhập, đáp án viết sau dấu `|`), chuyền khoai nóng (nhạc do máy đánh theo nốt trong `NHAC`; chỉ dùng bài tự soạn hoặc đã hết bản quyền), thẻ từ nào biến mất (từ vựng theo Day trong `giaovien/tu/<cấp>.json`, do `python3 tools/game_words.py` tạo từ các bài flashcard; chạy lại sau khi thêm Day hoặc sửa flashcard). Chữ trong game toàn bộ là tiếng Anh. Tên lấy từ danh sách lớp của thầy cô, bộ tự nhập lưu trong máy (localStorage `boo-goi-ten`). Sửa file thì tăng `?v=` trong `giaovien/index.html`.

## Cài web như app (`pwa/`)

`pwa/pwa.js` gắn manifest, icon, nút "Cài app", thẻ mời cài và màn hình Boo ú òa cho 7 app: Cambridge, Góc tự học, IELTS (peekabooielts.com, chép cả thư mục `pwa/`), Teacher, Lesson Plan, Office, Dashboard.
Đổi tên, icon, địa chỉ mở: sửa `APPS` trong `tools/pwa/icons.js` rồi chạy `node tools/pwa/icons.js`. Sửa `pwa.js` thì tăng `?v=` ở nơi nạp. Không dùng service worker, web luôn là bản mới.

## Theme lesson plan

Theme trong `theme/` dùng cho: trang lesson plan, cổng giáo viên, bài tập `kids/` và `superkids/`.
**Trang chủ và phần Cambridge giữ giao diện riêng, không áp theme này**; Góc tự học, IELTS và các trang Day khác cũng vậy.

- `theme.css`, `theme.js`: trang làm bài của học sinh, cùng kiểu với cổng giáo viên: thanh logo, khung vàng cong, thẻ nhiều màu, đồi ở cuối trang. `theme.js` còn thêm các nút (chọn bài, bài trước / tiếp, làm lại, về Day, Day trước / sau, nội dung và video từ `noidung/map.json`, mở lại bài được giao; học sinh không có nút sang Day sau Day được gửi)
  và nhớ điểm tốt nhất trên máy của bé (localStorage `pk-best`, không gửi đi đâu). Trang mới trong `kids/`, `superkids/` tự có theme qua `lookup/lookup.js`.
- `cam.css`: trang chọn cấp độ, bảng lesson plan (HTML sinh từ `kids/_src/lpweb.py`), cổng giáo viên và phiếu nhận xét. Theo style trang chủ Cambridge, không dùng `theme.css`/`theme.js`.
- Chỉ dùng mascot Boo, mỗi trang / dạng bài một dáng theo chủ đề, vẽ bằng `python3 tools/theme/boo.py` (bộ phận ở `boo_lib.py`): `theme/boo/*.png` cho mọi trang, `theme/img/boo-*.svg` có chuyển động cho trang làm bài, kèm các tên file cũ (danh sách COPY). Xem thử: `--xem anh.png [tên dáng]`. Phong cảnh SVG vẽ bằng `python3 tools/theme/scenery.py`.
- Sau khi sửa: tăng `?v=` ở nơi nạp theme. Trang không muốn dùng theme: `<html data-no-theme>`.

## Giao bài (assignment mode)

Every page (through `lookup/lookup.js`) loads `assign/assign.js`:

- **Chế độ học sinh (mặc định, public):** không thấy nút Giao bài và mọi nút 🖨 in
  (Cambridge, IELTS, handout PET). Góc dưới trái chỉ có nút 🔑 nhỏ.
- **Văn phòng (giao bài):** đăng nhập ở `office/` (tài khoản tên `Văn phòng` trong tab "🔐 Tài khoản GV") → trang hiện tất cả giáo viên + lớp, mỗi lớp có nút **Assign homework**
  (chọn Day → copy tin nhắn; danh sách Day ở `office/days.json`, sinh từ `kids/_src/lpweb.py`; GRF, Flyers C, KET, PET: `kids/_src/lpweb_extra.py --days`). Trong tab đó mọi trang bài có **📤 Giao bài**. Giáo viên (🔑) **không có** nút này, chỉ làm trực tiếp.
- **Chế độ giáo viên:** bấm 🔑 → chọn tên, nhập mật khẩu tài khoản của mình (tab "🔐 Tài khoản GV", như web giáo viên; không còn mật khẩu
  chung; mật khẩu in đáp án Cambridge giữ nguyên, chỉ để in) → chế độ giáo viên chỉ giữ trong tab đang mở (sessionStorage), đóng tab là phải đăng nhập lại, hiện
  các nút 🖨 In và mở thẳng đáp án Cambridge. **🔒 Thoát GV** để quay về.
  Đây là ẩn giao diện, không phải bảo mật: nội dung vẫn nằm trên web công khai.
- **Trang Day (nhiều bài):** bấm **📤 Giao bài** ra cả danh sách link, có tiêu đề dạng "DAY 1-2: Numbers 1-10", mỗi bài 1 dòng; copy 1 lần gửi nhóm lớp.
- **Tạo link trên trang bài (văn phòng):** bấm **📤 Giao bài** (góc dưới bên trái) → chọn Giáo viên, Lớp (danh sách lớp + lịch học đọc
  từ file LỊCH DẠY 2026, tab tháng hiện tại, qua `?list=1` của Apps Script), Day (tự điền theo bài) →
  **Tạo link giao bài** → link được copy để gửi học sinh. Hộp thoại không hiện
  hướng dẫn cài đặt hay link bảng kết quả. Nơi nhận kết quả là `DEFAULT_ENDPOINT`
  trong `assign/assign.js` (Apps Script ở `assign/apps-script.gs`).
- **Học sinh:** mở link → bảng tên hiện ngay: bấm tên mình trong danh sách lớp (hoặc nhập tay). Mỗi lần mở link hỏi 1 lần, tên lần trước đứng đầu →
  điểm Lần 1 và kết quả cuối tự gửi về Sheet. Đi tiếp sang các bài con trong
  cùng thư mục vẫn giữ chế độ giao bài.
- **Google Sheet:** mỗi tuần (Thứ Hai → Chủ Nhật) một tab "Tuần 21.12 – 27.12.2026"
  ghi tất cả học sinh luyện tập trong tuần (mỗi phần bài một dòng), bên phải có
  bảng thống kê từng học sinh: số bài, tổng câu đúng, điểm trung bình.
- **Cột Level / Part:** trang tự nhận Level từ địa chỉ (starters, movers, flyers,
  ket, pet, ielts…) và Part từ tên bài ("Reading Part 3", "Dạng 2").
- **📅 Tổng hợp năm yyyy:** tab đầu tiên, mỗi học sinh một dòng cả năm (số tuần,
  số bài, điểm TB, số bài từng tháng T1…T12).
- **📸 Chụp hình:** bài SK chỉ ra ảnh sau khi đã nộp (`lastRes` trong `assign.js`); ảnh và màn kết thúc ghi từng câu
  con chọn gì, đáp án đúng (`SKLOG` trong `sk.js` → `PKA_DETAIL`). Bài grammar còn lượt sửa thì chưa ghi đáp án.
  Trang Day ra bảng điểm từng bài.
  Luyện full đề Cambridge (`/full/<kĩ năng>`) ra ảnh nhận xét: điểm từng Part, từng kĩ năng, cả đề (kèm % nhỏ), điểm tốt, lỗi sai kèm lí do,
  hướng cải thiện (`fullInfo` trong `cambridge/assets/exam.js`, câu chữ ở `cambridge/assets/nhanxet.js`, khung ảnh `fullHtml` trong `assign.js`).
  Ảnh giải thích tối đa 8 câu sai, còn lại ghi số câu. Điểm từng kĩ năng nhớ trên máy theo tên bé (`pka-full`) để ghép thành cả đề.
- **Học sinh không có nút Home** (`theme/theme.js`, `staff`); chỉ giáo viên và văn phòng thấy.
- **💬 Góp ý bài:** học sinh bấm nút trên thanh "Bài được giao" (hoặc hiện sau khi
  bấm "Em làm xong rồi"), chọn cảm nhận + viết góp ý, không bắt buộc. Ghi vào tab
  "💬 Góp ý bài".
- Sau khi sửa `assign/apps-script.gs`: dán lại code vào Apps Script, rồi
  Triển khai → Quản lý tùy chọn triển khai → ✏️ → Phiên bản mới → Triển khai.
- **Điểm lấy từ đâu:** engine `PK.flow` (mọi `peek.js`) và bài thi thử
  (`exam.js`) phát sự kiện `pk:score`. Trang tự viết script được đọc từ thông
  báo "Lần 1: … 7/10", "Kết quả: 9/10". Trang không có điểm tự chấm (flashcards)
  có nút **✅ Em làm xong rồi**.

### Nộp trước, xem đáp án sau; Planning table cho Writing Story

- `assign/nop-truoc.js` (do `lookup/lookup.js` nạp trên mọi trang, phiếu handout nạp qua `flyers-c-handouts/handout.js`): nút xem bài mẫu ẩn tới khi bé nộp từ 10 từ (hoặc gửi ảnh), Speaking Cambridge ẩn tới khi thu âm, nút xem đáp án chỉ mở khi đã kiểm tra và làm ít nhất một nửa. Giáo viên, văn phòng đã đăng nhập thì không áp dụng.
- `assign/lap-dan-y.js`: bảng Verbs, Place, Feeling và khung Lưu ý, tự hiện ở mọi bài story. Sửa câu Lưu ý ở biến `LUU_Y`.
- `assign/viet.js` gắn lên đầu trường `de` hai dòng `[Lần 1: 6 từ, …]` và `[Planning: …]`; `office/baiviet.js` (`tachDe`) đọc lại để hiện cảnh báo và bảng cho giáo viên. Không cần đổi Apps Script.
- Học sinh xem bài chữa (`PKViet.bai` trong `assign/viet.js`): lỗi gạch đỏ có số ngay trên bài, chữ đúng màu xanh, danh sách giải thích, nhận xét. Link gửi Zalo (`bai-viet/`) có thêm khung Đề bài (ảnh, chữ của đề, planning); chữ của đề lấy từ trường `de` của lệnh `bv_xem`, chưa có thì chỉ hiện ảnh.
- Giáo viên bấm Gửi học sinh mà chưa gạch lỗi nào: web tìm lỗi trước, giáo viên xem lại rồi bấm gửi lần nữa.
- Tìm lỗi bỏ qua tiếng Anh Mỹ (Mom, color…): danh sách `MY`, `laMy` trong `office/baiviet.js`. Bài đã gửi vẫn sửa và gửi lại được; bài gửi trong 24 giờ hiện dưới danh sách chưa chữa.
- `office/nhanxet.js`: mẫu nhận xét KET Writing Part 7 và Flyers story (điểm mạnh, cần sửa, nâng cấp), soạn bằng luật theo chữ bé viết và lỗi đang gạch, không xem được tranh. Flyers ngắn hơn: tối đa 4 lỗi, 2 gợi ý chọn sẵn. Chủ đề, tiêu đề, câu when/while ở biến `CD`.
- Nút Soạn tin gửi nhóm lớp (`tinNhom` trong `office/baiviet.js`): gom link bài đã chữa theo từng bé.
- Bài viết thứ hai trong cùng một đề Cambridge gửi với đuôi `/w2` để không ghi đè bài đầu.

## Peekaboo Kids (bài chuyển từ Wordwall)

`kids/<cấp>/day<a-b>/` là bài tập của từng buổi trong lesson plan cấp Kids, dựng lại từ
bài Wordwall cũ bằng engine SuperKids (`superkids/assets/sk.js`):

- Mỗi Day: Flashcards · Matching · Find the pairs · Listen and touch · 1 bài thay
  Speakable, **không thu âm** (`kids/_src/nospeak.py`): Pre Starters trở lên điền chữ cái còn thiếu / xếp từ thành câu
  (`build`), TinyKids và SuperKids A nghe rồi chọn ✔/✘ (`yesno`), SmartKids nghe rồi chạm tranh theo thứ tự (`hear`).
  Day cuối mỗi Unit có thêm bài thuyết trình cùng kiểu. Chỉ trang Shadowing trong `noidung/` còn thu âm.
- **Submit:** mọi dạng bài trong `sk.js` có nút `✅ Submit (đã làm/tổng)`; bé chọn và đổi thoải mái, chỉ chấm sau khi bấm Submit.
  Dạng mới dùng hàm `pager()` để có sẵn ◀ ▶ và Submit; không chấm ngay khi chạm. Starters C Day 15–24 theo cùng cách.
- **Khoá theo Day** (`theme/theme.js`, `lock`): học sinh mở link Day nào thì chỉ xem Day đó và các Day trước, không có nút
  sang Day sau. Giáo viên (🔑) và văn phòng thấy đủ. Đây là ẩn giao diện, không phải bảo mật.
- Nút **📄 Tải PDF bài tập in** trên trang Day: PDF A4 khung Peekaboo (header, footer,
  số trang): Look and match · Trace the words · Look and circle.
- Dựng lại: `python3 kids/_src/wwkids.py kids/_src/levels/<cấp>.json --audio --pdf`.
  Spec cấp độ ghi guid content model Wordwall của từng Day (lấy `activityGuid` và
  `authorUserId` trong `window.pageData` của trang `wordwall.net/play/...`), màu Unit và câu
  thuyết trình. Cần mở mạng tới `user.cdn.wordwall.net`.

## Audio `.mp3` nằm ở Hostinger

Trang bài tập vẫn ở github.io, audio lấy từ `https://anhngupeekaboo.com/tailieu/audio/<đường dẫn như trong repo>`. Đoạn đầu `lookup/lookup.js` tự đổi địa chỉ khi phát; Hostinger lỗi, chưa có file hoặc treo quá 3 giây thì lấy ở GitHub (sau một lần treo, tab đó lấy ở GitHub trước trong 10 phút).

- **Viết trang mới:** cứ dùng đường dẫn tương đối như cũ (`audio/s01.mp3`), trang phải có `lookup/lookup.js`. Chỉ phát bằng `<audio>` / `new Audio()`; không `fetch` file mp3.
- **Audio mới hoặc sửa:** commit `.mp3` vào đúng thư mục trong repo như trước. Máy chủ tự chép sang trong 30 phút (`~/audio-peekaboo/capnhat.sh`, chỉ thêm và thay, không xoá). File sửa mà giữ nguyên tên thì máy đã nghe bản cũ có thể nghe lại bản cũ tối đa 1 ngày; cần thay ngay thì đặt tên mới.
- **File đã gỡ khỏi repo** vẫn còn ở Hostinger (`~/audio-peekaboo/phucvu`) và trong bản sao lưu mỗi đêm (`~/sao-luu-web`). Không thấy mp3 trong repo không có nghĩa là bài thiếu audio: kiểm tra bằng địa chỉ ở trên.

## File đề Cambridge `.bin` nằm ở Hostinger và kho dự phòng

`cambridge/assets/exam.js` lấy từng file theo thứ tự: Hostinger (`https://anhngupeekaboo.com/tailieu/cambridge/`), rồi kho dự phòng (`https://anhngupeekaboo.github.io/kho/`, repo `anhngupeekaboo.github.io`), rồi thư mục `v/` của trang. Cần kho dự phòng vì Hostinger trả 403 khi một mạng (cả lớp chung wifi) tải dồn.

- **Đề mới hoặc sửa:** `build_vault.py` / `vault_replace.py` như cũ, commit `.bin` mới và `vault.json` vào repo này. Web chạy được ngay; máy chủ Hostinger tự chép sang trong khoảng 30 phút. Không thấy `.bin` cũ trong `v/` là bình thường, đừng chép lại vào repo.
- **Khi repo nặng lên** (GitHub Pages chỉ nhận web dưới 10 GB): `python3 tools/kho_bin.py chep <clone kho phụ>`, commit và push kho phụ, đợi kho phụ lên web, rồi `python3 tools/kho_bin.py don <clone kho phụ>` và commit ở repo này. Kho phụ cũng có giới hạn 10 GB.
- **Kiểm tra đủ file:** `python3 tools/kho_bin.py thieu`. Script Python đọc `.bin` thì dùng `kho_bin.doc()`.

## Địa chỉ riêng cho Giáo viên, Văn phòng, Dashboard

| Trang | Địa chỉ | File |
|---|---|---|
| Giáo viên | https://anhngupeekaboo.github.io/peekabooteacher/ | `giaovien/index.html` |
| Văn phòng | https://anhngupeekaboo.github.io/peekaboooffice/ | `office/index.html` |
| Dashboard | https://anhngupeekaboo.github.io/peekaboodashboard/ | `tong/index.html` |
| Trang Cambridge (Cambridge practice) | https://anhngupeekaboo.github.io/peekaboocambridge/ | `index.html` (các trang bài tập vẫn ở `/peekabooworksheets/…`, **không đổi tên repo** vì link đã gửi và bảng thống kê dùng địa chỉ đó) |
| Danh sách lesson plan | https://anhngupeekaboo.github.io/peekaboolessonplan/ | `lesson-plan/index.html` (sinh từ `kids/_src/lpweb.py`; tab đang đăng nhập Giáo viên / Văn phòng thì về trang chủ của tài khoản đó) |

Repo `anhngupeekaboo.github.io` chỉ chứa trang nạp: nó đọc file ở cột cuối và đặt `<base>` về thư mục cũ, nên **chỉ sửa code ở repo này**.
Địa chỉ cũ tự chuyển sang địa chỉ mới (trừ khi mở trong khung của Dashboard). Trong 3 trang này dùng `document.baseURI`, không dùng `location.href`, để dựng link; không dùng `href="#…"`.

**Trang con** (`assign/shell.js`, chỉ 3 trang này nạp): bấm link nào của web cũng mở trong khung phủ ngay trên trang đang đăng nhập, có thanh **🏠 Home / ← Back**; địa chỉ thành `…/peekabooteacher/#/lesson-plan/…`.
Link ngoài và link học sinh (`?b=`, `?giao=`) vẫn mở tab mới. Trang học sinh không có thanh này.

**Nút ← quay lại** (`assign/back.js`): mọi trang có nút tròn ở góc dưới bên trái, nạp qua `assign.js` / `shell.js` (trang không có 2 file đó nạp thẳng). Chỉ lùi trong web Peekaboo; chưa có gì để lùi thì ẩn. Ở Giáo viên, Office, Dashboard, mỗi lần đổi mục trên menu cũng là một bước.

## Cổng giáo viên (`giaovien/`)

https://anhngupeekaboo.github.io/peekabooteacher/ — giáo viên chọn tên + nhập mật khẩu (tab "🔐 Tài khoản GV" trong file riêng ở folder "BẢO MẬT - WEB PEEKABOO", id `SECRET_ID` trong `assign/apps-script.gs`). Trang hiện các lớp của cô theo file LỊCH DẠY (tháng này + tháng trước), mỗi lớp có Lesson plan + Bài tập online (tab "📚 Lesson plan" cùng file bảo mật) và Phiếu nhận xét (file mang tên lớp trong folder PHIẾU NHẬN XÉT). Lớp đã qua buổi cuối quá 7 ngày tự ẩn.

**Đổi mật khẩu** (`giaovien/doimk.js`, `pwChange_` trong `assign/apps-script.gs`): giáo viên bấm **🔑 Change password** cạnh Log out, nhập mật khẩu cũ và mật khẩu mới (6–30 ký tự, không dấu, không khoảng trắng). Mật khẩu mới ghi vào tab "🔐 Tài khoản GV"; cô quên thì quản lý xem hoặc sửa trong tab đó. Tài khoản Văn phòng, Tổng, Doanh thu chỉ đổi trong file.

**Kết quả làm bài** (`PKC.loadResults` trong `giaovien/cls.js`, `results_` trong `assign/apps-script.gs`): thẻ lớp hiện chấm màu của Day mới nhất, bấm **Class results** xem bảng điểm theo Day. Lấy từ các tab tuần (20 tuần gần nhất) và danh sách lớp DS HS. Giáo viên chỉ nhận lớp mình, `Văn phòng` / `Tổng` nhận tất cả. Bài làm không qua link giao bài thì không được tính.

**Ảnh đại diện** (`theme/avatar.js`): mặc định là mascot, bấm vào để tải ảnh lên. Ảnh giáo viên lưu theo tài khoản ở tab "🖼 Ảnh giáo viên" trong file bảo mật (`photoSave_`). Ảnh học sinh chỉ lưu trên máy của bé (localStorage `pk-ava`), không gửi đi đâu.

**Xem và in tài liệu:** giáo viên và học sinh chỉ xem (`print-view/?f=…` mở PDF bằng pdf.js; nút 🖨 trên trang bài thành "Xem bản in"). Chỉ tài khoản `Văn phòng` và `Tổng` (đăng nhập ở `office/`, cờ `pk-office` trong sessionStorage) có in màu, in trắng đen và tải về. Đây là ẩn nút trên giao diện, không phải khoá file: ai có link trực tiếp tới file PDF vẫn mở được. Mã ở `assign/assign.js`.

**Video và tài liệu Drive:** `assign/drive-view.js` mở link Drive (và link YouTube có class `vid`, `vd`, `pka-vd`) trong khung nổi ngay trên trang, không sang Drive. `assign.js` tự nạp; trang không dùng `lookup.js` phải tự thêm thẻ script. Link thư mục phải khai các video trong `FOLDERS`. File mới trên Drive phải tắt quyền tải của người xem (Chia sẻ → bánh răng).

**🎓 Assign from Peekaboo Cambridge** (`PKTeach.assign({ lop })`, `kho()` trong `assign/teach.js`): hộp giao bài Cambridge mở ngay trên trang quản lý, từ hộp Assign homework (Office, Dashboard) hoặc ô lớp (Teacher). Cùng một hộp với nút 📤 Giao bài trên web Cambridge: chọn nhiều part, nhiều đề, hoặc full đề (mỗi kĩ năng một link), tối đa 20 bài một lần; số ✓ là số bé đã làm. Danh mục đề ở `cambridge/giao.json`, do `python3 tools/search_index.py` tạo, chạy lại sau khi thêm bài.

**Mini Test KET Compact** (`cambridge/bank/ket-compact/`): học sinh nhập mật khẩu lớp; tab đang đăng nhập Giáo viên, Văn phòng, Dashboard thì mở thẳng. Tài khoản đọc bản riêng ở `gv/`, chìa do Apps Script trả (`kho_key`, `khoKey_`). Sửa đề thì cập nhật cả hai: kho học sinh như cũ, rồi `python3 tools/kho_gv.py ket-compact`.

**Mật khẩu in và tải:** `assign/print-lock.js` hỏi mật khẩu trước mọi lần in (nút in, Ctrl/⌘+P) và mọi link tải .pdf/.docx/.pptx, kể cả khi đã đăng nhập văn phòng. Mật khẩu là của tài khoản `Văn phòng` (đang đăng nhập `Tổng` thì dùng mật khẩu Tổng), đổi ở tab "🔐 Tài khoản GV". Nhập đúng dùng được tới khi đóng hoặc tải lại trang; nhập sai không bị khoá. `assign.js` tự nạp file này; trang mới không dùng `lookup.js` phải tự thêm thẻ script.

**Bảng chọn in của Cambridge** (`cambridge/assets/ingon.js`, `ingon.css`): Starters, Movers, Flyers, KET, PET; tab đăng nhập `Văn phòng` / `Tổng` bấm 🖨 Print thì ra bảng chọn Part, cỡ chữ, cột, màu, đáp án, có xem trước, mọi trang có logo chìm. Riêng 5 trang này không hỏi mật khẩu in khi đã đăng nhập (`mien()` trong `assign/print-lock.js`).

**Poster / slide thuyết trình:** ảnh nằm ở `noidung/slides/<mã>/<n>.webp`, xem bằng `noidung/slides/?d=<mã>`. Không dùng link Canva / Drive vì link đó đòi quyền xem. `kids/_src/slides.py` ghi cấp độ và Day của từng bộ, `python3 kids/_src/slides.py add <mã> <pdf hoặc ảnh>` để thêm hoặc thay ảnh, rồi chạy lại `lpweb.py`, `lpweb_extra.py`, `noidung.py`. Nút hiện ở lesson plan, trang nội dung bài học, thẻ "Bài thuyết trình" trên trang Day và thanh "Bài được giao" (`assign/assign.js`).

**Ảnh Shadowing:** `kids/_src/shadow_pics.json` ghi ảnh cho từng câu (`"<cấp độ>/<chủ đề>": [[câu, tên ảnh], …]`), ảnh `sh<chủ đề>-NN.webp` cắt từ video mẫu nằm ở `kids/<cấp độ>/img/`. `kids/_src/noidung.py` đọc file này; câu không có trong file thì lấy flashcard có từ trùng.

**Luyện Cambridge / Tự học ở nhà:** hai thẻ `PKC.study()` trong `giaovien/cls.js`; `lesson-plan/` và `office/` có thêm copy link, mã QR và poster (`share/`; poster tự học dựng bằng `tools/theme/poster.py`).

**Lộ trình KET, PET 2026 (Prepare, lộ trình cũ):** thư mục `ket-a-2026-day…` đến `pet-c-2026-day…`, lesson plan `lesson-plan/<cấp>-2026.html`, nhãn xám 2026 trên thẻ cấp độ và thẻ lớp (danh sách lớp: `Y26` trong `giaovien/cls.js`). Cách dựng: `tools/prepare2026/README.md`.

**Trang lesson plan của Flyers C, GRF, KET, PET A** sinh từ `python3 kids/_src/lpweb_extra.py`. Script tìm thư mục theo tiền tố của cấp (`grf-movers-a-day…`); Day nằm ở thư mục tên khác phải khai trong `EXTRA`, bài chỉ gửi sau khi thi thì khai trong `AFTER`. Nút Lesson plan trên thẻ lớp chỉ hiện cho cấp có trong `LPW` (`giaovien/index.html`).
- KET, GRF KET, PET có bảng đủ 30 buổi: nội dung ở `kids/_src/plans.json`. Khi lesson plan gốc đổi, tải file .xlsx rồi chạy `python3 kids/_src/plans_import.py ket-a=<file>` (tự bỏ link và mật khẩu), sau đó chạy lại `python3 kids/_src/lpweb.py`.
- KET, PET Compact: Speaking Test buổi 14 và 30, Mock Test buổi 28 (Listening) và 29 (Reading & Writing). Lịch này nằm ở `compact()` trong `kids/_src/plans_import.py`, `_two()` trong `kids/_src/mock.py`, `tests()` và `mocks()` trong `giaovien/cls.js`, `lcTests()` trong `office/lich-core.js` (chép sang `assign/apps-script.gs`).
- Link Mock Test trong lesson plan: khai báo Day → số đề ở `kids/_src/mock.py` (chỉ link, không bao giờ ghi mật khẩu), rồi chạy lại `python3 kids/_src/lpweb.py`.

**Link lesson plan** không ghi trong repo (repo công khai), chỉ ở tab "📚 Lesson plan" của file bảo mật. Dòng ghi đúng tên lớp (vd `GRF MOVERS B32`) được ưu tiên hơn dòng cấp độ.

**Thẻ lớp** (`giaovien/cls.js`, dùng chung với `office/`): số buổi đã học / tổng (24 buổi Starters trở xuống, 30 buổi Movers trở lên; lớp theo lộ trình cũ khai ở `OLD`). Góc phải là ngày test speaking: nền đỏ = ô có chữ TEST trong Lịch dạy, viền đỏ có dấu ~ = ước tính theo mốc buổi 8/16/24/30.

**📝 Viết phiếu nhận xét** (`giaovien/phieu.html`): phiếu hằng tháng của lớp. Nội dung học (Vocabulary, Grammar, Presentation) điền sẵn từ `giaovien/pnx/templates.json` theo level + chủ đề (chọn theo số buổi đã học), Worksheets từng tuần tự điền từ các tab "Tuần …" của sheet THỐNG KÊ (khớp họ tên + lớp). Giáo viên ghi nhận xét, bấm Lưu (tự lưu mỗi phút) → tab "📝 Phiếu nhận xét". Xem trước và tải PDF từng bé hoặc cả lớp; bản vẽ phiếu (`pnx/render.js`, `pnx/pdfwriter.js`, font, hình) lấy từ Peekaboo Report Card Designer. Thêm mẫu cho level mới: thêm vào `templates.json`. Sau khi sửa `assign/apps-script.gs` cần dán lại và Deploy → New version.

## Flashcard 2 mặt (Movers → IELTS)

Mọi bài flashcard từ Movers trở lên dùng chung `theme/flash.js` + `theme/flash.css`: mặt trước là từ vựng, mặt sau là ảnh, định nghĩa tiếng Anh và nghĩa tiếng Việt; chỉ đọc tiếng Anh.
**👆 Tự lật** (bấm thẻ) hoặc **🔁 Lật tự động** (đọc từ → lật → đọc định nghĩa → thẻ sau), tốc độ 0.6× / 0.8× / 1× / 1.2× nhớ trên máy.
Hai mẫu Boo, học sinh tự đổi và nhớ trên máy (`pk-fc-boo`): **Boo ló đầu** (`peek`, chữ Grandstander) và **Boo nói** (`talk`, chữ Playpen Sans). Hình Boo của thẻ nằm trong `theme/fc/boo/`.

- Trang mới làm theo kiểu cũ (`PK.flashcards`, `OW.flash`, `fcw`): chạy `python3 tools/flash/apply.py <thư mục>` để đổi sang thẻ mới. `tools/petcompact` và `tools/grfket` tự chạy bước này.
- Ảnh của từ: `tools/flash/pics.txt` (mỗi dòng: emoji, rồi các từ; `từ~chữ` khi một từ có nhiều nghĩa, chọn theo chữ trong nghĩa tiếng Việt). Ảnh là Fluent Emoji 3D của Microsoft (MIT), trong `theme/fc/i/`; ảnh chưa có thì thêm `--emoji <thư mục webp>`.
- Audio còn thiếu tự tạo bằng edge-tts vào `theme/fc/a/`.
- **Phiên âm (IPA, giọng Anh) và loại từ (mọi cấp độ, Kids → IELTS):** dưới mỗi từ có dòng phiên âm nhỏ và nhãn loại từ viết tắt tiếng Anh (n, v, adj, adv, prep, phr v, phr…). Cả 6 kiểu thẻ (`theme/flash.js`, `theme/flash-fce.js`, `superkids/assets/sk.js`, `grf/g.js`, `OW.flash`, trang Starters C Day 15–24) lấy từ `theme/fc/word.js`, đọc `theme/fc/ipa.json` và `theme/fc/pos.json`. Không sửa tay hai file json này.
- **Thêm hoặc sửa flashcard thì bắt buộc làm trước khi đăng:** (1) `python3 tools/flash/ipa.py`, từ nào báo THIẾU thì ghi vào `tools/flash/ipa-words.txt` (cụm từ đặc biệt: `ipa-phrases.txt`); (2) `python3 tools/flash/pos.py`, từ nào báo THIẾU thì ghi vào `tools/flash/pos-words.txt`; chạy lại đến khi hết THIẾU; (3) `node tools/flash/check.js [thư mục]` mở từng trang, lật từng thẻ, phải ra `✓ Không thiếu thẻ nào`. Đổi hai file json thì tăng `?v=` trong `word.js`, rồi tăng `word.js?v=` ở nơi gọi. Từ của trang IELTS (peekabooielts.com) nằm trong `tools/flash/extra-words.txt`.
- Sửa `flash.js` hoặc `flash.css` thì tăng `?v=` trên các trang và `VER` trong `apply.py`.

## Báo cáo giáo viên 2027

- `office/baocao.js`: mục 📋 Báo cáo GV trên Dashboard (mọi giáo viên, sửa từng ô rồi bấm Done) và 📋 Báo cáo 2027 trên trang giáo viên (chỉ xem báo cáo của mình, gửi phản hồi).
- `assign/apps-script.gs`: nhóm `bc*` và `cc*`. Số lớp, sĩ số, ngày nghỉ lấy từ Lịch dạy; ngày nghỉ, đi trễ lấy thêm từ file trong folder CHẤM CÔNG GIÁO VIÊN; phiếu nhận xét lấy từ tab "Phiếu nhận xét". Học sinh đạt giải và hoạt động trung tâm nhập tay.
- Ô đã sửa tay luôn thắng số tự động, bấm "↺ Số tự động" để bỏ sửa. Dữ liệu nằm trong file "BÁO CÁO GIÁO VIÊN 2027": tab `Sửa báo cáo`, `Phản hồi giáo viên`, `Số liệu tháng` (tháng đã qua 10 ngày thì chốt), `Chấm công đã đọc`.
- File chấm công nhận hai kiểu: danh sách (cột tên, ngày, nghỉ / trễ / ghi chú) hoặc bảng mỗi cột một ngày (N, V, P là nghỉ; T, trễ là đi trễ). File tên bắt đầu bằng "MẪU" thì bỏ qua.

## Điểm danh và Lớp Phụ Đạo

- `office/phudao.js`: nút Điểm danh trong bảng bài tập (văn phòng, dashboard), trang Phụ đạo, ô LỚP PHỤ ĐẠO của giáo viên. Dùng chung cho `office/`, `tong/`, `giaovien/`.
- `phu-dao/`: link chung cho phụ huynh chọn, đổi, hủy buổi phụ đạo (không đăng nhập, không hiện họ của bé, ghi chú của cô và số bé trong buổi).
- `assign/apps-script.gs`: nhóm `dd_*` (điểm danh), `pd_*` (phụ đạo), `ph_*` (phụ huynh). Dữ liệu nằm trong file Google Sheet riêng "ĐIỂM DANH VÀ PHỤ ĐẠO - PEEKABOO", tự tạo ở lần lưu đầu tiên. Buổi phụ đạo lấy từ ô `PHỤ ĐẠO` trên lịch dạy.
- Bé vắng vào danh sách chờ; có mặt ở buổi phụ đạo thì xong 1 buổi vắng cũ nhất; vắng buổi phụ đạo thì vẫn nằm trong danh sách.

## Vinh danh học sinh

- `office/phieu-hp.js`: phiếu 📄 Thông báo học phí. Nút 🔁 Chuyển lớp mở phiếu này để tính: học phí lớp mới − các buổi lớp mới đã học − học phí dư lớp cũ (số buổi còn lại × giá một buổi bé đã đóng − còn nợ) + sách. Sách lớp cũ không hoàn. Học phí dư ghi vào cột Giảm giá của DS HS, phần lớp cũ lưu ở tab "📥 Vào giữa khoá" (Apps Script `hs_move` kèm `vao`, `hs_vgk`).
- `office/vinhdanh.js`: nút 🏆 Vinh danh trong thẻ của bé (văn phòng, dashboard) và lời nhắc chụp ảnh trên ô lớp (`PKC.vd`, cả trang giáo viên). Nhắc vào ngày lớp của bé có buổi học, tới khi có người bấm Đã chụp.
- `assign/apps-script.gs`: nhóm `vh*`, dữ liệu ở tab "🏆 Vinh danh" của file kết quả. Giáo viên của lớp thấy trong chuông (`assign/teach.js`).
- Vinh danh tự vào mục "Học sinh đạt giải" của Báo cáo giáo viên (`vhNam_`), tính cho cô dạy bé lúc ghi, theo năm của ngày nhận giải. Giải trước 2027 nằm ở báo cáo 2027. Các dòng tài khoản Tổng tự ghi vẫn giữ riêng.

## Tìm kiếm (kính lúp)

- `search/search.js`: nút 🔍 và khung tìm trên trang chủ, Cambridge, Góc tự học, IELTS, Giáo viên, Văn phòng, Dashboard, Lesson plan (phím tắt Ctrl/⌘ K). Mỗi web chỉ tìm trong web đó; riêng Dashboard tìm được mọi web, trừ IELTS. Mục khoá bằng mã (Doanh thu, Tính lương, Hồ sơ trung tâm) chỉ tìm được chữ đang hiện khi đã mở. Tìm không phân biệt dấu và chữ hoa. Bé đang làm bài được giao thì không hiện.
- Trang nội bộ chỉ hiện nút sau khi đăng nhập: gọi `PKSearch.staff({role: 'gv' | 'vp' | 'tong', classes})`. Giáo viên chỉ tìm được lớp, học sinh và cấp độ của mình. Học sinh, phụ huynh, SĐT lấy từ dữ liệu đã tải sau đăng nhập, không nằm trong file tĩnh.
- Trang của học sinh không tìm ra bài tập theo Day, vì Day mở theo từng lớp. Nội dung lesson plan đã mã hoá nên chỉ tìm được chữ trong trang đang mở.
- `search/cambridge.json` (tên bài) và `search/words.json` (tên Day và từ vựng trong bài) do `python3 tools/search_index.py` tạo. Chạy lại sau khi thêm Day hoặc bài Cambridge. Đổi `search.js` thì tăng `?v=` ở các trang nạp nó.

## Báo điểm 9-10 và đề cương ôn thi (`bao-diem/`)

Phụ huynh tìm tên con rồi báo điểm hoặc gửi ảnh, PDF, Word đề cương (`#diem`, `#de-cuong` mở thẳng một phiếu). Văn phòng và Dashboard xem ở mục 🏅 Điểm 9-10 (`office/baodiem.js`).
Apps Script: `bd_tep`, `bd_gui`, `bd_ds`, `bd_mo`, `bd_dau`; dữ liệu ở tab "🏅 Điểm 9-10", "📄 Đề cương ôn thi", "📎 Tệp phụ huynh". PDF tải về được đóng logo bằng `assets/lib/pdf-lib.min.js`.
