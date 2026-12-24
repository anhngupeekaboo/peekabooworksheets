# Bài tập cho Day ôn, thi nói, thi thử

71 cụm Day trước đây chưa có bài (GRF, Flyers C, KET, PET, Movers, Flyers A). Mỗi Day 6 bài: thẻ từ, trò chơi từ vựng, ngữ pháp, viết câu, hỏi đáp, bài nghe.

```
python3 tools/onday/build.py [thư mục Day ...]   # XOÁ rồi dựng lại các Day trong data/*.txt (cần SCRIPTS=thư mục video-scripts-*.json)
python3 kids/_src/lpweb_extra.py                 # lesson plan + danh sách Day để giao (KET, PET, GRF)
python3 kids/_src/lpweb.py                       # như trên cho Movers, Flyers A (mục "onday" trong kids/_src/levels/)
NODE_PATH=$(npm root -g) node tools/grf/kiemtra.js <thư mục Day ...>
```

| Dòng trong `data/*.txt` | Nghĩa |
|---|---|
| `== thư mục \| tên buổi \| kịch bản hỏi đáp \| kịch bản nghe \| cấp:Day đầu-Day cuối` | một Day; từ vựng lấy từ flashcard của khoảng Day |
| `V từ \| định nghĩa \| nghĩa Việt` | tự ghi từ thay cho lấy từ web |
| `? câu __ => a / *b / c :: giải thích` | ngữ pháp, `*` là đáp án đúng |
| `> câu` / `_ câu [[đáp án\|khác]] (gợi ý)` | xếp câu / gõ từ |
| `Q hỏi \| đáp`, `L W/G/B: lời [chỗ trống]` | tự ghi hỏi đáp, bài nghe (W cô giáo, G bé gái, B bé trai) |

Từ và câu không lấy từ đề thi: các Day chữa đề (`a: 1` trong `office/days.json`) bị bỏ qua.
