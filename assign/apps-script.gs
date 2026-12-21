/**
 * PEEKABOO – Bảng kết quả bài được giao (Google Apps Script)
 *
 * Cài một lần:
 *  1. Tạo một Google Sheet mới (ví dụ "Peekaboo – Kết quả học sinh").
 *  2. Trong Sheet: Tiện ích mở rộng (Extensions) → Apps Script.
 *  3. Xoá hết code mẫu, dán toàn bộ file này vào, bấm 💾 Lưu.
 *  4. Bấm Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment)
 *     → loại: Ứng dụng web (Web app)
 *     → Thực thi với tư cách (Execute as): Tôi (Me)
 *     → Người có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
 *     → Triển khai, cấp quyền cho tài khoản Google của bạn.
 *  5. Copy "URL ứng dụng web" (https://script.google.com/macros/s/…/exec)
 *     và dán vào ô "Link Google Sheet" trong nút 📤 Giao bài trên trang bài tập.
 *
 * Mỗi tuần (Thứ Hai → Chủ Nhật) có một tab "Tuần 21.12 – 27.12.2026" ghi tất cả
 * học sinh luyện tập trong tuần: mỗi lần học sinh nộp một phần bài là một dòng
 * (cập nhật dòng đó nếu em làm Retry). Bên phải tab có bảng thống kê từng học
 * sinh trong tuần: số bài đã làm, tổng câu đúng, điểm trung bình.
 * Tab tuần mới nhất luôn nằm đầu tiên.
 */
var TZ = 'Asia/Ho_Chi_Minh';
var HEAD = ['Họ tên', 'Nickname', 'Lớp', 'Ngày giờ nộp', 'Bài được giao', 'Phần / bài tập', 'Lần 1', 'Kết quả cuối', 'Số câu', '% đúng', 'Link bài', 'Mã lượt làm'];
var FIRST_ROW = 4;

function doGet(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  weekSheet_(ss, new Date());
  return json_({ ok: true, sheet: ss.getUrl(), name: ss.getName() });
}

function doPost(e) {
  var d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad json' }); }
  var name = clean_(d.name, 60), nick = clean_(d.nick, 30);
  if (!name) return json_({ ok: false, error: 'missing name' });
  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var now = new Date();
    var first = num_(d.first), last = num_(d.latest), total = num_(d.total);
    var pct = (total && last !== '') ? last / total : '';
    var row = [name, nick, clean_(d.cls, 60), now, clean_(d.task, 200), clean_(d.part, 200), first, last, total, pct, clean_(d.url, 500), clean_(d.id, 80)];
    upsert_(weekSheet_(ss, now), row);
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function clean_(s, n) { s = String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').trim(); if (/^[=+\-@]/.test(s)) s = "'" + s; return s.slice(0, n); }
function num_(v) { return (v === '' || v == null || isNaN(+v)) ? '' : +v; }

/* tab of the week (Monday → Sunday, Vietnam time) that contains d */
function weekSheet_(ss, d) {
  var s = Utilities.formatDate(d, TZ, 'yyyy-MM-dd u').split(' '), p = s[0].split('-');
  var mon = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] - (+s[1] - 1)));
  var sun = new Date(mon.getTime() + 6 * 864e5);
  var title = 'Tuần ' + Utilities.formatDate(mon, 'UTC', 'dd.MM') + ' – ' + Utilities.formatDate(sun, 'UTC', 'dd.MM.yyyy');
  var sh = ss.getSheetByName(title);
  if (sh) return sh;
  sh = ss.insertSheet(title, 0);
  sh.getRange('A1').setValue('🐰 PEEKABOO · Học sinh luyện tập ' + title.toLowerCase().replace('tuần', 'tuần từ').replace(' – ', ' đến ')).setFontWeight('bold').setFontSize(14).setFontColor('#0f6e59');
  sh.getRange('A2').setValue('Mỗi dòng là một phần bài học sinh đã nộp. Bảng bên phải thống kê từng học sinh trong tuần.').setFontColor('#6b6784');
  sh.getRange(3, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold').setBackground('#d9f3ea').setWrap(true);
  sh.setFrozenRows(3);
  var n = sh.getMaxRows() - FIRST_ROW + 1;
  sh.getRange(FIRST_ROW, 4, n, 1).setNumberFormat('dd/MM HH:mm');
  sh.getRange(FIRST_ROW, 10, n, 1).setNumberFormat('0%');
  sh.setColumnWidth(1, 170); sh.setColumnWidth(5, 220); sh.setColumnWidth(6, 220); sh.setColumnWidth(11, 110);
  sh.hideColumns(12);
  sh.getRange('N2').setValue('📊 Thống kê học sinh trong tuần').setFontWeight('bold').setFontColor('#0f6e59');
  sh.getRange('N3').setFormula('=IFERROR(QUERY(A' + FIRST_ROW + ':L,"select A, B, C, count(F), sum(H), sum(I), avg(J) where A is not null group by A, B, C order by A label A \'Họ tên\', B \'Nickname\', C \'Lớp\', count(F) \'Số bài đã làm\', sum(H) \'Tổng câu đúng\', sum(I) \'Tổng số câu\', avg(J) \'Điểm TB\' format avg(J) \'0%\'",0),"Chưa có học sinh nào nộp bài tuần này")');
  sh.getRange('N3:T3').setFontWeight('bold').setBackground('#ffe3ec');
  sh.setColumnWidth(14, 170);
  ['Sheet1', 'Trang tính1'].forEach(function (k) { var s1 = ss.getSheetByName(k); if (s1 && s1.getLastRow() === 0) ss.deleteSheet(s1); });
  return sh;
}

/* update the row with the same attempt id (Retry after Lần 1), else append */
function upsert_(sh, row) {
  var w = HEAD.length, id = row[w - 1];
  var last = Math.max(sh.getLastRow(), FIRST_ROW - 1);
  var colA = last >= FIRST_ROW ? sh.getRange(FIRST_ROW, 1, last - FIRST_ROW + 1, 1).getValues() : [];
  var used = 0; for (var k = colA.length - 1; k >= 0; k--) if (colA[k][0] !== '') { used = k + 1; break; }
  if (id && used) {
    var ids = sh.getRange(FIRST_ROW, w, used, 1).getValues();
    for (var i = used - 1; i >= 0; i--) {
      if (String(ids[i][0]) === id) {
        var old = sh.getRange(FIRST_ROW + i, 1, 1, w).getValues()[0];
        if (old[6] !== '' && old[6] != null) row[6] = old[6];
        sh.getRange(FIRST_ROW + i, 1, 1, w).setValues([row]);
        return;
      }
    }
  }
  sh.getRange(FIRST_ROW + used, 1, 1, w).setValues([row]);
}
