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
 * Mỗi học sinh có một tab riêng tên "Họ tên (Nickname)". Mỗi lần học sinh nộp
 * một phần bài, một dòng được ghi (hoặc cập nhật nếu đang làm tiếp bài đó).
 * Bên phải mỗi tab có bảng thống kê theo tuần (Thứ Hai → Chủ Nhật).
 * Tab "📋 Tất cả" ghi mọi lượt làm bài, tab "📊 Theo tuần" tổng hợp cả lớp.
 */
var TZ = 'Asia/Ho_Chi_Minh';
var HEAD = ['Tuần (từ Thứ Hai)', 'Ngày giờ nộp', 'Lớp', 'Bài được giao', 'Phần / bài tập', 'Lần 1', 'Kết quả cuối', 'Số câu', '% đúng', 'Link bài', 'Mã lượt làm'];
var LOG_HEAD = ['Tuần (từ Thứ Hai)', 'Học sinh', 'Họ tên', 'Nickname'].concat(HEAD.slice(1));
var ALL = '📋 Tất cả', WEEK = '📊 Theo tuần';

function doGet(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  setupSummary_(ss);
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
    var week = monday_(now);
    var first = num_(d.first), last = num_(d.latest), total = num_(d.total);
    var pct = (total && last !== '') ? last / total : '';
    var row = [week, now, clean_(d.cls, 60), clean_(d.task, 200), clean_(d.part, 200), first, last, total, pct, clean_(d.url, 500), clean_(d.id, 80)];
    var tab = studentSheet_(ss, name, nick);
    upsert_(tab, 4, row, HEAD.length);
    var who = name + (nick ? ' (' + nick + ')' : '');
    var log = logSheet_(ss);
    upsert_(log, 2, [week, who, name, nick].concat(row.slice(1)), LOG_HEAD.length);
    setupSummary_(ss);
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function clean_(s, n) { s = String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').trim(); if (/^[=+\-@]/.test(s)) s = "'" + s; return s.slice(0, n); }
function num_(v) { return (v === '' || v == null || isNaN(+v)) ? '' : +v; }
function monday_(d) { // "yyyy-MM-dd" of this week's Monday (Vietnam time); Sheets reads it as a date
  var s = Utilities.formatDate(d, TZ, 'yyyy-MM-dd u').split(' '), p = s[0].split('-');
  var m = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] - (+s[1] - 1)));
  return Utilities.formatDate(m, 'UTC', 'yyyy-MM-dd');
}

/* one tab per student: "Họ tên (Nickname)" */
function studentSheet_(ss, name, nick) {
  var title = (name + (nick ? ' (' + nick + ')' : '')).replace(/[\[\]\*\?\/\\:]/g, ' ').slice(0, 90);
  var sh = ss.getSheetByName(title);
  if (sh) return sh;
  sh = ss.insertSheet(title);
  sh.getRange('A1').setValue('🐰 PEEKABOO · Kết quả học tập của ' + name + (nick ? ' – ' + nick : '')).setFontWeight('bold').setFontSize(14).setFontColor('#0f6e59');
  sh.getRange('A2').setValue('Mỗi dòng là một lần làm bài được giao. Bảng bên phải thống kê theo tuần.').setFontColor('#6b6784');
  sh.getRange(3, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold').setBackground('#d9f3ea').setWrap(true);
  sh.setFrozenRows(3);
  fmt_(sh, 4, false);
  sh.setColumnWidth(1, 110); sh.setColumnWidth(2, 130); sh.setColumnWidth(4, 220); sh.setColumnWidth(5, 220); sh.setColumnWidth(10, 120);
  sh.hideColumns(11);
  // weekly table on the right (M3)
  sh.getRange('M2').setValue('📅 Thống kê theo tuần').setFontWeight('bold').setFontColor('#0f6e59');
  sh.getRange('M3').setFormula('=IFERROR(QUERY(A4:K,"select A, count(E), sum(G), sum(H), avg(I) where A is not null group by A order by A desc label A \'Tuần (từ Thứ Hai)\', count(E) \'Số bài đã làm\', sum(G) \'Tổng câu đúng\', sum(H) \'Tổng số câu\', avg(I) \'Điểm TB\' format A \'dd/MM/yyyy\', avg(I) \'0%\'",0),"Chưa có bài nào")');
  sh.getRange('M3:Q3').setFontWeight('bold').setBackground('#ffe3ec');
  sh.setColumnWidth(13, 120);
  return sh;
}

function logSheet_(ss) {
  var sh = ss.getSheetByName(ALL);
  if (sh) return sh;
  sh = ss.insertSheet(ALL, 0);
  sh.getRange(1, 1, 1, LOG_HEAD.length).setValues([LOG_HEAD]).setFontWeight('bold').setBackground('#d9f3ea');
  sh.setFrozenRows(1);
  fmt_(sh, 2, true);
  sh.hideColumns(LOG_HEAD.length);
  return sh;
}

function setupSummary_(ss) {
  logSheet_(ss);
  if (ss.getSheetByName(WEEK)) return;
  var sh = ss.insertSheet(WEEK, 0);
  sh.getRange('A1').setValue('📊 Tổng hợp theo tuần – mỗi học sinh một dòng mỗi tuần').setFontWeight('bold').setFontSize(14).setFontColor('#0f6e59');
  sh.getRange('A3').setFormula("=IFERROR(QUERY('" + ALL + "'!A2:N,\"select A, B, F, count(H), sum(J), sum(K), avg(L) where B is not null group by A, B, F order by A desc, B label A 'Tuần (từ Thứ Hai)', B 'Học sinh', F 'Lớp', count(H) 'Số bài đã làm', sum(J) 'Tổng câu đúng', sum(K) 'Tổng số câu', avg(L) 'Điểm TB' format A 'dd/MM/yyyy', avg(L) '0%'\",0),\"Chưa có học sinh nào nộp bài\")");
  sh.getRange('A3:G3').setFontWeight('bold').setBackground('#ffe3ec');
  sh.setColumnWidth(1, 130); sh.setColumnWidth(2, 220);
  var s1 = ss.getSheetByName('Sheet1') || ss.getSheetByName('Trang tính1');
  if (s1 && s1.getLastRow() === 0 && ss.getSheets().length > 1) ss.deleteSheet(s1);
}

/* number formats: student tabs (log=false) or the log tab (log=true) */
function fmt_(sh, r, log) {
  var ngay = log ? 5 : 2, pct = log ? 12 : 9;
  sh.getRange(r, 1, sh.getMaxRows() - r + 1, 1).setNumberFormat('dd/MM/yyyy');
  sh.getRange(r, ngay, sh.getMaxRows() - r + 1, 1).setNumberFormat('dd/MM/yyyy HH:mm');
  sh.getRange(r, pct, sh.getMaxRows() - r + 1, 1).setNumberFormat('0%');
}

/* update the row whose last column holds the same attempt id, else append */
function upsert_(sh, firstRow, row, width) {
  var id = row[row.length - 1];
  var last = sh.getLastRow();
  if (id && last >= firstRow) {
    var ids = sh.getRange(firstRow, width, last - firstRow + 1, 1).getValues();
    for (var i = ids.length - 1; i >= 0; i--) {
      if (String(ids[i][0]) === id) {
        var old = sh.getRange(firstRow + i, 1, 1, width).getValues()[0];
        row[0] = old[0]; // keep the week of the first submission
        var fi = width - 6; // "Lần 1" column index (0-based)
        if (old[fi] !== '' && old[fi] != null) row[fi] = old[fi];
        sh.getRange(firstRow + i, 1, 1, width).setValues([row]);
        return;
      }
    }
  }
  sh.getRange(Math.max(last + 1, firstRow), 1, 1, width).setValues([row]);
}
