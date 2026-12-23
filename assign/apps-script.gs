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
 * Bài luyện thi (web Cambridge, IELTS) ghi vào file riêng "Peekaboo – Kết quả luyện thi Cambridge",
 * script tự tạo file này trong Drive của tài khoản chạy script.
 *
 * Cột Giáo viên lấy từ ô "Tên giáo viên" khi tạo link giao bài.
 * Cột Level (Starters, Movers, Flyers, KET, PET, IELTS…) và Part (Reading Part 3,
 * Listening Part 2…) do trang bài tập tự nhận.
 *
 * Góp ý của học sinh (không bắt buộc) ghi vào tab "💬 Góp ý bài".
 *
 * Mỗi tuần (Thứ Hai → Chủ Nhật) có một tab "Tuần 21.12 – 27.12.2026" ghi tất cả
 * học sinh luyện tập trong tuần: mỗi lần học sinh nộp một phần bài là một dòng
 * (cập nhật dòng đó nếu em làm Retry). Bên phải tab có bảng thống kê từng học
 * sinh trong tuần: số bài đã làm, tổng câu đúng, điểm trung bình.
 * Tab tuần mới nhất luôn nằm đầu tiên.
 * Tab "📅 Tổng hợp năm 2026" (luôn ở đầu) gộp cả năm: mỗi học sinh một dòng,
 * số tuần có luyện tập, số bài, điểm TB và số bài từng tháng.
 */
var TZ = 'Asia/Ho_Chi_Minh';
var HEAD = ['Họ tên', 'Nickname', 'Lớp', 'Giáo viên', 'Level', 'Part', 'Ngày giờ nộp', 'Bài được giao', 'Phần / bài tập', 'Lần 1', 'Kết quả cuối', 'Số câu', '% đúng', 'Link bài', 'Mã lượt làm'];
var C = { name: 0, nick: 1, cls: 2, gv: 3, level: 4, part: 5, date: 6, task: 7, sec: 8, first: 9, last: 10, total: 11, pct: 12, url: 13, id: 14 };
var FIRST_ROW = 4;
var SUM_COL = HEAD.length + 2; // weekly per-student table starts two columns after the data

/* Danh sách giáo viên + lớp cho khung "Giao bài" (đọc tab tháng hiện tại của file LỊCH DẠY 2026). */
/* Danh sách học sinh: file quản lý, tab "DS HS". Chỉ đọc 3 cột: C tên "HỌ TÊN (Nickname)", H lớp "2025_MOVERS-30-Ms Trang-A36", P tình trạng lớp (NOT = đang học).
   Trang học sinh chỉ nhận tên (bỏ họ) + nickname; họ tên đầy đủ chỉ ghi vào Sheet kết quả. Không đọc SĐT, địa chỉ, học phí. */
var DSHS_ID = '1P6ywXYVD3VISztlgd7qPrBwmLABtpDVpmh0ieFW50zk';
function titleVi_(t) { return String(t).toLowerCase().replace(/(^|\s)(\S)/g, function (m, a, b) { return a + b.toUpperCase(); }); }
function givenOf_(full) { var w = String(full).trim().split(/\s+/), r = w.length > 1 ? w.slice(1) : w; return titleVi_(r.slice(-2).join(' ')); }
/* mã lớp trong DS HS → tên lớp như trên lịch dạy: "2024_MOVERS-30-Ms Lan-B41" → "MOVERS B41", "PRE-24-Ms P.Anh-B56" → "PRE STARTERS B56" */
function dsLop_(cls) {
  var m = String(cls).trim().match(/^(?:\d{4}_)?(.+?)(?:_\d+)?(?:[-_]\d+)?-(?:MS|MR|MRS)\b.*-([A-Z]\d+)$/i);
  if (!m) return String(cls).trim();
  var lv = m[1].toUpperCase().replace(/[-_]+/g, ' ').replace('TYNI', 'TINY');
  return ({ PRE: 'PRE STARTERS', SMART: 'SMARTKIDS', SUPER: 'SUPERKIDS' }[lv] || lv) + ' ' + m[2].toUpperCase();
}
function dsKey_(cls) { return fbKey_(dsLop_(cls)); }
/* tình trạng từng lớp (NOT = đang học, DONE = kết khoá) lấy thẳng từ DS CHUONG TRINH, vì nhiều dòng DS HS để trống cột P */
function lopStatus_(ss) {
  var sh = ss.getSheetByName('DS CHUONG TRINH'), n = sh ? sh.getLastRow() - 1 : 0, m = {};
  (n > 0 ? sh.getRange(2, 1, n, 10).getDisplayValues() : []).forEach(function (r) { var k = r[0].trim(); if (k) m[k] = r[9].trim(); });
  return m;
}
function isOff_(t) { return /^NGH/.test(vnKey_(t)); }   /* cột T: "Nghĩ" = bé đã nghỉ học */
function roster_() {
  var cache = CacheService.getScriptCache(), hit = cache.get('roster2');
  if (hit) return JSON.parse(hit);
  var ss = SpreadsheetApp.openById(DSHS_ID), sh = ss.getSheetByName('DS HS'), n = sh.getLastRow() - 1, map = {}, lopSt = lopStatus_(ss);
  if (n > 0) {
    var names = sh.getRange(2, 3, n, 1).getDisplayValues(), cls = sh.getRange(2, 8, n, 1).getDisplayValues(), st = sh.getRange(2, 16, n, 5).getDisplayValues();
    for (var i = 0; i < n; i++) {
      if (!names[i][0] || !cls[i][0]) continue;
      if (String(lopSt[cls[i][0].trim()] || st[i][0]).trim().toUpperCase() !== 'NOT') continue;
      var k = dsKey_(cls[i][0]); map[k] = map[k] || [];
      if (isOff_(st[i][4])) continue;
      var m = String(names[i][0]).match(/^(.*?)\s*\(([^)]*)\)\s*$/), full = titleVi_((m ? m[1] : names[i][0]).trim()), nick = m ? m[2].trim() : '';
      map[k].push([full, givenOf_(full), nick]);
    }
  }
  try { cache.put('roster2', JSON.stringify(map), 600); } catch (e) {}
  return map;
}
function rosterOf_(cls) { var r = roster_(), k = fbKey_(cls); return r[k] || r[k.replace(/^GRF/, '')] || r['GRF' + k] || []; }

var SCHED_ID = '1AyWpcYKxkWo9dnqEHAqVMhN5cRRsY37YyO1zhxWyESA';
var TEACHERS = [['Ms. Trang', /TRANG/], ['Ms. Phương Anh', /P\.\s*ANH|PHƯƠNG ANH/], ['Ms. Trâm', /TRÂM/], ['Ms. Lan', /\bLAN\b/],
  ['Ms. Nguyệt', /NGUYỆT/], ['Ms. Phương', /LÊ PHƯƠNG|\bPHƯƠNG\b(?!\s*ANH)/], ['Ms. Giang', /GIANG/]];
var WD = { 'thứ hai': 'T2', 'thứ ba': 'T3', 'thứ tư': 'T4', 'thứ năm': 'T5', 'thứ sáu': 'T6', 'thứ bảy': 'T7', 'chủ nhật': 'CN' };
var WD_ORDER = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
var LEVEL_RE = /((?:GRF\s*-?\s*)?(?:PRE\s*STARTERS|STARTERS|MOVERS|FLYERS|KET|PET|FCE|CAE|TINYKIDS|TYNIKIDS|SMARTKIDS|SUPERKIDS)\s*-?\s*[A-D]\s*\d+)/i;
function hhmm_(v) { var m = String(v || '').match(/^\s*(\d{1,2})\s*[:hH]\s*(\d{2})?\s*$/); return m && +m[1] < 24 ? ('0' + m[1]).slice(-2) + ':' + (m[2] || '00') : ''; }
function teacherOf_(t) { t = String(t).toUpperCase(); for (var i = 0; i < TEACHERS.length; i++) if (TEACHERS[i][1].test(t)) return TEACHERS[i][0]; return ''; }
function parseSchedule_(values, year, month, map) {
  /* values: 1 tab tháng (hàng 1 = thứ, hàng 2 = "d -tháng m"); gộp vào map theo tên lớp */
  var head = values[0] || [], dates = values[1] || [], today = new Date(); today.setHours(0, 0, 0, 0);
  map = map || {};
  /* giờ học theo hàng: cột A = giờ bắt đầu (ô gộp → lấy giờ hàng trên); ô A sai mà có giờ kết thúc ở B thì lùi 90 phút */
  var rowT = [], cur = '';
  for (var q = 0; q < values.length; q++) {
    var a = hhmm_(values[q][0]), b = hhmm_(values[q][1]);
    if (!a && b) { var mi = +b.slice(0, 2) * 60 + +b.slice(3) - 90; a = ('0' + Math.floor(mi / 60)).slice(-2) + ':' + ('0' + mi % 60).slice(-2); }
    if (a) cur = a; rowT[q] = cur;
  }
  for (var r = 2; r < values.length; r++) for (var c = 2; c < values[r].length; c++) {
    var cell = String(values[r][c] || ''); if (cell.indexOf('[') < 0) continue;
    var wd = WD[String(head[c] || '').trim().toLowerCase()]; if (!wd) continue;
    var lines = cell.split('\n'), m = lines[0].match(LEVEL_RE); if (!m) continue;
    var name = m[1].toUpperCase().replace(/\s*-\s*/g, ' ').replace('TYNIKIDS', 'TINYKIDS').replace(/\s+/g, ' ').replace(/([A-D]) (\d)/, '$1$2');
    var nums = lines[0].match(/\[(\d+)\]/g) || [], n = nums.length ? +nums[nums.length - 1].replace(/\D/g, '') : 0;
    var gv = teacherOf_(lines.slice(1).join(' ').split(' - ')[0]);
    /* số đầu mã lớp = sĩ số (vd "10_[LTM] FLYERS A20", "[LTM] 9_STARTERS B47") */
    var sm = lines[0].match(/^\s*(?:\[[^\]]*\]\s*)?(\d+)\s*_/), siso = sm ? +sm[1] : 0;
    var dm = String(dates[c] || '').match(/(\d+)\s*-\s*tháng\s*(\d+)/i), when = null;
    if (dm) { var mo = +dm[2], y = year + (mo < month - 6 ? 1 : mo > month + 6 ? -1 : 0); when = new Date(y, mo - 1, +dm[1]); }
    var o = map[name] || (map[name] = { lop: name, gv: '', days: {}, gt: {}, buoi: 0, last: 0, test: 0, lt: 0, _lt: 0, hs: 0, _hw: -1 });
    if (siso && (when ? +when : 0) >= o._hw) { o.hs = siso; o._hw = when ? +when : 0; }
    if (!o.gv) o.gv = gv;
    o.days[wd] = 1;
    if (rowT[r] && (!o.gt[wd] || (when ? +when : 0) >= (o.gt[wd][1] || 0))) o.gt[wd] = [rowT[r], when ? +when : 0];
    if (when) { if (!o.d0 || +when < o.d0) o.d0 = +when; if (n === 1 && (!o.d1 || +when < o.d1)) o.d1 = +when; }   /* buổi sớm nhất thấy trên lịch, buổi [1] */
    if (when) { if (+when > o.last) o.last = +when; if (+when <= +today && n > o.buoi) o.buoi = n; }
    else if (n > o.buoi) o.buoi = n;
    /* ô có chữ TEST = buổi test speaking: giữ ngày sắp tới gần nhất, và số buổi của lần test gần nhất đã qua */
    if (when && /\bTEST\b/i.test(cell)) {
      if (+when >= +today) { if (!o.test || +when < o.test) o.test = +when; }
      else if (+when > o._lt) { o._lt = +when; o.lt = n; }
    }
  }
  return map;
}
function finishClasses_(map) {
  return Object.keys(map).map(function (k) {
    var o = map[k], d = o.days;
    return { lop: o.lop, gv: o.gv, buoi: o.buoi, last: o.last ? Utilities.formatDate(new Date(o.last), TZ, 'yyyy-MM-dd') : '',
      test: o.test ? Utilities.formatDate(new Date(o.test), TZ, 'yyyy-MM-dd') : '', lt: o.lt, hs: o.hs,
      days: WD_ORDER.filter(function (x) { return d[x]; }).join(' – '), _last: o.last,
      gio: WD_ORDER.reduce(function (g, x) { if (o.gt[x]) g[x] = o.gt[x][0]; return g; }, {}) };
  }).sort(function (a, b) { return a.lop.localeCompare(b.lop); });
}
function classList_(keepDays) {
  /* tháng trước + tháng này; lớp kết khoá (buổi cuối) quá 7 ngày thì ẩn */
  var book = SpreadsheetApp.openById(SCHED_ID), now = new Date(), map = {};
  var y = +Utilities.formatDate(now, TZ, 'yyyy'), m = +Utilities.formatDate(now, TZ, 'M');
  [[m === 1 ? y - 1 : y, m === 1 ? 12 : m - 1], [y, m]].forEach(function (ym) {
    var sh = book.getSheetByName('THANG ' + ym[1]); if (sh) parseSchedule_(sh.getDataRange().getDisplayValues(), ym[0], ym[1], map);
  });
  var cutoff = +now - (keepDays || 7) * 864e5;
  var classes = finishClasses_(map).filter(function (c) { return !c._last || c._last >= cutoff; });
  /* sĩ số = số bé đang học trong DS HS; lớp chưa có trong DS HS thì giữ số đầu mã lớp gõ trên lịch dạy */
  var ro = {}; try { ro = roster_(); } catch (e) {}
  classes.forEach(function (c) {
    delete c._last;
    var k = fbKey_(c.lop), r = ro[k] || ro[k.replace(/^GRF/, '')] || ro['GRF' + k];
    if (r) c.hs = r.length;
  });
  return { teachers: TEACHERS.map(function (t) { return t[0]; }), classes: classes };
}

/* ===== Cổng giáo viên: đăng nhập tên + mật khẩu, trả về lớp đang dạy + lesson plan =====
   Mật khẩu (tab "🔐 Tài khoản GV") và link lesson plan (tab "📚 Lesson plan") nằm ở file riêng trong folder
   "BẢO MẬT - WEB PEEKABOO" (chỉ quản lý mở được), tách khỏi file THỐNG KÊ. Tài khoản "Văn phòng", "Tổng": dùng ở office/. */
var SECRET_ID = '1Z3ZjcNx6C9w71lRpUgR8n0tlXsaftUkQehNsbEC4v7E';
function secretTab_(name) { return SpreadsheetApp.openById(SECRET_ID).getSheetByName(name); }
function levelOfClass_(lop) { return String(lop).toUpperCase().replace(/(\b[A-D])\d+\b.*$/, '$1').trim(); }
/* Phiếu nhận xét: file mang tên lớp trong folder PHIẾU NHẬN XÉT (mỗi cô 1 folder con). Tìm theo tên lớp, cache 30 phút. */
var FEEDBACK_FOLDER = '16QfSHh9j4V7hR_bZcn2Y7kCw4RMXwxxO';
function fbKey_(name) {
  /* link giao bài ghi lớp kèm lịch học ("MOVERS A36 · T7 – CN"): chỉ lấy phần tên lớp */
  return String(name).split('·')[0].toUpperCase().trim().replace(/\.XLSX?$/, '').replace(/TYNI/g, 'TINY')
    .replace(/\b(STARTER|MOVER|FLYER)S\b/g, '$1').replace(/[^A-Z0-9]/g, '');
}
function feedbackMap_() {
  var cache = CacheService.getScriptCache(), hit = cache.get('fbmap');
  if (hit) return JSON.parse(hit);
  var map = {}, seen = {};
  (function walk(f, depth) {
    var files = f.getFiles();
    while (files.hasNext()) {
      var x = files.next(), mt = x.getMimeType();
      if (!/spreadsheet|excel|sheet/i.test(mt) && mt !== MimeType.SHORTCUT) continue;
      var k = fbKey_(x.getName());
      var t = x.getLastUpdated().getTime(), url = x.getUrl();
      [k, k.replace(/^X(?=GRF|STARTER|MOVER|FLYER|KET|PET|PRE|TINY|SMART|SUPER)/, '')].forEach(function (kk, i) {
        var score = t - (i ? 1e12 : 0);                     // tên có X ở đầu (lớp cũ) chỉ dùng khi không có file khác
        if (!seen[kk] || score > seen[kk]) { seen[kk] = score; map[kk] = url; }
      });
    }
    if (depth < 3) { var sub = f.getFolders(); while (sub.hasNext()) walk(sub.next(), depth + 1); }
  })(DriveApp.getFolderById(FEEDBACK_FOLDER), 0);
  try { cache.put('fbmap', JSON.stringify(map), 1800); } catch (e) {}
  return map;
}
function fbFind_(fb, lop) {
  var k = fbKey_(lop);                              // GRF MOVERS B19 ↔ MOVERS B19: thử cả có/không GRF
  return fb[k] || fb[k.replace(/^GRF/, '')] || fb['GRF' + k] || '';
}
function auth_(d) {
  var gv = clean_(d.gv, 60), pw = String(d.pw || '').trim(), cache = CacheService.getScriptCache(), key = 'fail-' + gv;
  var fails = +(cache.get(key) || 0);
  if (fails >= 5) return 'Nhập sai quá 5 lần. Cô đợi 15 phút rồi thử lại nhé.';
  var acc = secretTab_('🔐 Tài khoản GV');
  var rows = acc ? acc.getDataRange().getDisplayValues() : [], ok = false;
  for (var i = 2; i < rows.length; i++) if (rows[i][0].trim() === gv && rows[i][1].trim() !== '' && rows[i][1].trim() === pw) ok = true;
  if (!ok) { cache.put(key, String(fails + 1), 900); return 'Sai tên hoặc mật khẩu.'; }
  cache.remove(key);
  return '';
}
function login_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60);
  var lp = {}, t = secretTab_('📚 Lesson plan');
  (t ? t.getDataRange().getDisplayValues() : []).slice(2).forEach(function (r) { if (r[0]) lp[r[0].trim().toUpperCase()] = { plan: r[1].trim(), ws: r[2].trim() }; });
  var fb = {}; try { fb = feedbackMap_(); } catch (e) {}
  var px = {}; try { px = pnxMine_(gv); } catch (e) {}
  var list = classList_(45).classes.filter(function (c) { return c.gv === gv && (!pnxOld_(c) || !px[c.lop]); }).map(function (c) {
    var lv = levelOfClass_(c.lop), own = lp[c.lop.trim().toUpperCase()] || {}, m = lp[lv] || {}; // dòng ghi đúng tên lớp (vd GRF MOVERS B32) được ưu tiên hơn dòng cấp độ
    return { lop: c.lop, days: c.days, buoi: c.buoi, last: c.last, test: c.test, lt: c.lt, level: lv, plan: own.plan || m.plan || '', ws: own.ws || m.ws || '', fb: fbFind_(fb, c.lop), pnx: px[c.lop] || null };
  });
  var photo = ''; try { photo = photoOf_(gv); } catch (e) {}
  return { ok: true, gv: gv, classes: list, photo: photo };
}
/* ===== Hạn phiếu nhận xét khi lớp kết khoá =====
   Lớp kết khoá (buổi cuối trong lịch dạy) → cô có 7 ngày hoàn thành phiếu nhận xét, bấm "Hoàn thành" trên trang giáo viên.
   Văn phòng / Dashboard thấy thông báo, bấm "Xác nhận" thì dòng được ghi vào file "BÁO CÁO GIÁO VIÊN 2027"
   (folder thông tin giáo viên 2027), tab "Phiếu nhận xét" (từng lớp) + tab "Tổng hợp" (mỗi cô 1 dòng, 12 tháng). */
var PNX_FOLDER = '1aUfuo7e83r6LL27-FjRBTSan2jHHepg0', PNX_DAYS = 7;
var PNX_BC = ['Lớp', 'Giáo viên', 'Buổi cuối', 'Hạn phiếu NX', 'GV bấm hoàn thành', 'Đúng hạn?', 'VP xác nhận', 'Người xác nhận'];
function pnxBook_() {
  var pr = PropertiesService.getScriptProperties(), id = pr.getProperty('PNX_BOOK'), ss = null;
  if (id) try { ss = SpreadsheetApp.openById(id); } catch (e) { ss = null; }
  if (!ss) {
    ss = SpreadsheetApp.create('BÁO CÁO GIÁO VIÊN 2027');
    pr.setProperty('PNX_BOOK', ss.getId());   /* lưu ngay: các bước sau có lỗi thì lần gọi sau vẫn dùng lại file này, không tạo thêm file trống */
    try { DriveApp.getFileById(ss.getId()).moveTo(DriveApp.getFolderById(PNX_FOLDER)); } catch (e) {}
    var a = ss.getSheets()[0].setName('Phiếu nhận xét');
    a.getRange(1, 1, 1, PNX_BC.length).setValues([PNX_BC]).setFontWeight('bold').setBackground('#fff3c4'); a.setFrozenRows(1);
    ss.insertSheet('Tổng hợp');
  }
  return ss;
}
function pnxTab_() { return pnxBook_().getSheetByName('Phiếu nhận xét'); }
function ymd_(t) { return Utilities.formatDate(new Date(t), TZ, 'yyyy-MM-dd'); }
function addDays_(s, n) { var p = String(s).split('-'); return ymd_(new Date(+p[0], p[1] - 1, +p[2] + n)); }
function pnxOld_(c) { return c.last && addDays_(c.last, PNX_DAYS) < ymd_(new Date()); }   /* quá hạn phiếu NX */
function pnxAll_() {
  var sh = pnxTab_(), n = sh.getLastRow() - 1;
  return (n > 0 ? sh.getRange(2, 1, n, PNX_BC.length).getDisplayValues() : []).map(function (r, i) {
    return { row: i + 2, lop: r[0], gv: r[1], last: r[2], han: r[3], done: r[4], ok: r[5], xn: r[6], ai: r[7] };
  });
}
function pnxMine_(gv) { var m = {}; pnxAll_().forEach(function (x) { if (!gv || x.gv === gv) m[x.lop] = { done: x.done, han: x.han, xn: x.xn }; }); return m; }
function pnxDone_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60), lop = clean_(d.lop, 60);
  var c = classList_(45).classes.filter(function (x) { return x.gv === gv && x.lop === lop; })[0];
  if (!c || !c.last) return { ok: false, error: 'Lớp này chưa có buổi cuối trong lịch dạy.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    if (pnxAll_().some(function (x) { return x.lop === lop && x.gv === gv; })) return { ok: true, already: true };
    var now = ymd_(new Date()), han = addDays_(c.last, PNX_DAYS);
    pnxTab_().appendRow([lop, gv, c.last, han, Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), now <= han ? 'Đúng hạn' : 'Trễ', '', '']);
    return { ok: true, done: now, han: han };
  } finally { lock.releaseLock(); }
}
function pnxStaff_(d) { var err = auth_(d); if (err) return err; return CENTER_ROLES[clean_(d.gv, 60)] ? '' : 'Tài khoản này không xác nhận được.'; }
function pnxList_(d) {
  var err = pnxStaff_(d); if (err) return { ok: false, error: err };
  var rows = pnxAll_(), have = {}, today = ymd_(new Date());
  rows.forEach(function (x) { have[x.gv + '|' + x.lop] = 1; });
  /* lớp đã kết khoá nhưng cô chưa bấm hoàn thành: còn hạn hoặc đã trễ */
  var due = classList_(45).classes.filter(function (c) { return c.last && c.last < today && !have[c.gv + '|' + c.lop]; }).map(function (c) {
    var han = addDays_(c.last, PNX_DAYS); return { lop: c.lop, gv: c.gv, last: c.last, han: han, late: han < today };
  });
  return { ok: true, wait: rows.filter(function (x) { return !x.xn; }), due: due, sheet: pnxBook_().getUrl() };
}
function pnxConfirm_(d) {
  var err = pnxStaff_(d); if (err) return { ok: false, error: err };
  var lop = clean_(d.lop, 60), gv = clean_(d.teacher, 60), who = clean_(d.gv, 60);
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var x = pnxAll_().filter(function (r) { return r.lop === lop && r.gv === gv; })[0];
    if (!x) return { ok: false, error: 'Không thấy lớp này.' };
    if (!x.xn) pnxTab_().getRange(x.row, 7, 1, 2).setValues([[Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), who]]);
    pnxSummary_();
    return { ok: true };
  } finally { lock.releaseLock(); }
}
/* Tổng hợp: mỗi cô 1 dòng, 12 cột tháng (theo tháng của hạn phiếu), chỉ tính dòng VP đã xác nhận —
   giống mục 9 "DEADLINE PHIẾU NHẬN XÉT" trong file NHẬN XÉT GIÁO VIÊN */
function pnxSummary_() {
  var by = {};
  pnxAll_().filter(function (x) { return x.xn; }).forEach(function (x) {
    var m = +String(x.han).split('-')[1] || 0; if (!m) return;
    var g = by[x.gv] = by[x.gv] || {}, k = g[m] = g[m] || { n: 0, late: [] };
    k.n++; if (x.ok !== 'Đúng hạn') k.late.push(x.lop);
  });
  var out = [['Giáo viên'].concat([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (m) { return 'Tháng ' + m; }))];
  Object.keys(by).sort().forEach(function (gv) {
    out.push([gv].concat([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (m) {
      var k = by[gv][m]; return !k ? '' : k.late.length ? 'TRỄ ' + k.late.length + '/' + k.n + ': ' + k.late.join(', ') : 'HOÀN THÀNH ĐÚNG DEADLINE (' + k.n + ' lớp)';
    })));
  });
  var sh = pnxBook_().getSheetByName('Tổng hợp'); sh.clearContents();
  sh.getRange(1, 1, out.length, 13).setValues(out); sh.getRange(1, 1, 1, 13).setFontWeight('bold').setBackground('#fff3c4'); sh.setFrozenRows(1);
}

/* Ảnh đại diện giáo viên: tab "🖼 Ảnh giáo viên" trong file bảo mật (tự tạo), mỗi cô 1 dòng: tên, ảnh nhỏ 240×240 (jpeg base64) hoặc boo:<dáng mascot> */
var PHOTO_TAB = '🖼 Ảnh giáo viên';
function photoRows_(sh) { var n = sh ? sh.getLastRow() - 1 : 0; return n > 0 ? sh.getRange(2, 1, n, 2).getValues() : []; }
function photoOf_(gv) { var r = photoRows_(secretTab_(PHOTO_TAB)).filter(function (x) { return x[0] === gv; })[0]; return r ? String(r[1]) : ''; }
function photoSave_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60), img = String(d.img || '');
  if (!/^boo:[a-z]{1,12}$/.test(img) && !(img.length < 45000 && /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(img))) return { ok: false, error: 'bad image' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var sh = secretTab_(PHOTO_TAB);
    if (!sh) { sh = SpreadsheetApp.openById(SECRET_ID).insertSheet(PHOTO_TAB); sh.getRange(1, 1, 1, 3).setValues([['Giáo viên', 'Ảnh (đừng sửa tay)', 'Cập nhật']]).setFontWeight('bold'); sh.setFrozenRows(1); }
    var at = -1; photoRows_(sh).forEach(function (r, i) { if (r[0] === gv) at = i; });
    sh.getRange(at >= 0 ? at + 2 : Math.max(sh.getLastRow(), 1) + 1, 1, 1, 3).setValues([[gv, img, new Date()]]);
  } finally { lock.releaseLock(); }
  return { ok: true };
}

/* ===== Kết quả làm bài theo lớp (chấm màu + bảng điểm ở cổng giáo viên và trang văn phòng) =====
   Giáo viên chỉ nhận lớp mình; tài khoản Văn phòng / Tổng nhận mọi lớp.
   Trả về res[lớp] = { s: [[họ tên, nickname]…], d: [{ k, t, at, m: { chỉ số bé: [% lần 1, % tốt nhất, số bài đã nộp] } }…] }, Day cũ trước. */
var OFFICE_ACC = ['Văn phòng', 'Tổng'], RESULT_WEEKS = 20;
function dayOf_(url, task) {
  var u = String(url || ''), m = u.match(/\/((?:kids|superkids)\/[a-z0-9-]+\/day[\d-]+)\//i) || u.match(/\/(superkids\/[a-z0-9-]+)\//i) || u.match(/\/peekabooworksheets\/((?:[^\/?#]*day[\d-]*[^\/?#]*)|(?:[^\/?#]+\/day\d[^\/?#]*))(?:\/|$)/i);
  var k = m ? m[1].toLowerCase() : String(task || '').trim(), n = k.match(/day-?(\d+(?:-\d+)?)/i);
  if (m && n) return { k: k, t: 'Day ' + n[1].replace(/(^|-)0+(?=\d)/g, '$1') };
  return { k: k, t: String(task || k).trim().slice(0, 60) };
}
function resultsOf_(rows, classes, roster, withAt) {
  /* rows: các dòng kết quả (cũ trước, mới sau) */
  var by = {}, res = {};
  classes.forEach(function (c) { by[fbKey_(c.lop)] = c.lop; });
  classes.forEach(function (c) { var k = fbKey_(c.lop), x = /^GRF/.test(k) ? k.slice(3) : 'GRF' + k; if (!by[x]) by[x] = c.lop; });
  classes.forEach(function (c) { res[c.lop] = { s: roster(c.lop).map(function (x) { return [x[0], x[2]]; }), d: {} }; });
  rows.forEach(function (r) {
    var lop = by[fbKey_(r[C.cls])]; if (!lop || !(+r[C.total] > 0) || r[C.last] === '') return;
    var o = res[lop], n = vnKey_(r[C.name]), i = -1;
    o.s.forEach(function (x, j) { if (i < 0 && vnKey_(x[0]) === n) i = j; });
    if (i < 0 && n.indexOf(' ') < 0) { var same = []; o.s.forEach(function (x, j) { if (vnKey_(x[1]) === n || vnKey_(givenOf_(x[0])) === n) same.push(j); }); if (same.length === 1) i = same[0]; } // bé tự gõ tên ngắn
    if (i < 0) i = o.s.push([String(r[C.name]), String(r[C.nick])]) - 1;
    var g = dayOf_(r[C.url], r[C.task]), at = r[C.date] instanceof Date ? +r[C.date] : 0, d = o.d[g.k] || (o.d[g.k] = { k: g.k, t: g.t, at: at, m: {} });
    if (at && at < d.at) d.at = at;
    var ex = String(r[C.url] || '').replace(/[?#].*$/, '') + '|' + (String(r[C.url]).match(/#.*$/) || [''])[0] + '|' + (/\/bai-\d+\//.test(r[C.url]) ? '' : String(r[C.sec]).replace(/ · (Lần|Sửa) .*$/, ''));
    if (withAt && at) { d.w = d.w || {}; d.w[i] = Math.max(d.w[i] || 0, at); }   /* lần nộp gần nhất của từng bé */
    var p = d.m[i] || (d.m[i] = {}), q = p[ex], f = r[C.first] === '' ? +r[C.last] : +r[C.first], l = +r[C.last], t = +r[C.total];
    if (!q) p[ex] = { f: f / t, b: Math.max(f, l) / t, t: t }; else q.b = Math.max(q.b, f / t, l / t);
  });
  classes.forEach(function (c) {
    var o = res[c.lop];
    o.d = Object.keys(o.d).map(function (k) {
      var d = o.d[k], m = {};
      Object.keys(d.m).forEach(function (i) {
        var f = 0, b = 0, t = 0, n = 0, p = d.m[i];
        Object.keys(p).forEach(function (e) { f += p[e].f * p[e].t; b += p[e].b * p[e].t; t += p[e].t; n++; });
        m[i] = [Math.floor(100 * f / t + 1e-6), Math.floor(100 * b / t + 1e-6), n];
        if (withAt) m[i].push((d.w || {})[i] || 0);
      });
      return { k: d.k, t: d.t, at: d.at, m: m };
    }).sort(function (x, y) { return x.at - y.at; });
  });
  return res;
}
/* mọi dòng kết quả của 20 tuần gần nhất, cũ trước */
function weekRows_(book) {
  var ss = book || SpreadsheetApp.getActiveSpreadsheet(), rows = [], now = new Date();
  for (var w = RESULT_WEEKS - 1; w >= 0; w--) {
    var s = Utilities.formatDate(new Date(+now - w * 7 * 864e5), TZ, 'yyyy-MM-dd u').split(' '), p = s[0].split('-');
    var sh = ss.getSheetByName(weekTitle_(new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] - (+s[1] - 1)))));
    if (sh) rows = rows.concat(dataRows_(sh));
  }
  return rows;
}
function results_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60), all = OFFICE_ACC.indexOf(gv) >= 0;
  var classes = classList_().classes.filter(function (c) { return all || c.gv === gv; });
  var rows = weekRows_().filter(function (r) { return !isExam_(r[C.url]); });   /* thẻ lớp: chỉ bài lesson plan, bài luyện thi xem ở chuông thông báo */
  return { ok: true, res: resultsOf_(rows, classes, function (lop) { try { return rosterOf_(lop); } catch (e) { return []; } }) };
}

/* ===== Bài luyện thi (web Cambridge, IELTS): kết quả ghi vào file riêng, tách khỏi bài lesson plan =====
   File "Peekaboo – Kết quả luyện thi Cambridge" tự tạo lần đầu có bài giao hoặc bài nộp (mã file giữ trong Script Properties EXAM_BOOK).
   Các tab tuần và tab tổng hợp năm giống file cũ; thêm tab "📌 Bài đã giao": mỗi học sinh một dòng, Chưa làm → Đã làm khi em nộp. */
var EXAM_NAME = 'Peekaboo – Kết quả luyện thi Cambridge', GIAO_TAB = '📌 Bài đã giao', GIAO_DAYS = 45;
var GIAO_HEAD = ['Ngày giao', 'Hạn nộp', 'Lớp', 'Giáo viên', 'Người giao', 'Họ tên', 'Nickname', 'Bài được giao', 'Trạng thái', 'Ngày nộp', 'Lần 1', 'Kết quả cuối', 'Số câu', '% đúng', 'Link bài', 'Mã giao'];
var G = { at: 0, due: 1, cls: 2, gv: 3, by: 4, name: 5, nick: 6, task: 7, st: 8, done: 9, first: 10, last: 11, total: 12, pct: 13, url: 14, id: 15 };
var SITE_URL = 'https://anhngupeekaboo.github.io/peekabooworksheets/';
function isExam_(url) { return /\/peekabooworksheets\/(cambridge|ielts[a-z0-9-]*)\//i.test(String(url || '')); }
function examBook_(make) {
  var pr = PropertiesService.getScriptProperties(), id = pr.getProperty('EXAM_BOOK'), ss = null;
  if (id) try { ss = SpreadsheetApp.openById(id); } catch (e) { if (!make) throw e; }
  if (!ss && make) { ss = SpreadsheetApp.create(EXAM_NAME); pr.setProperty('EXAM_BOOK', ss.getId()); }
  return ss;
}
function giaoSheet_(ss) {
  var sh = ss.getSheetByName(GIAO_TAB); if (sh) return sh;
  sh = ss.insertSheet(GIAO_TAB, 0);
  sh.getRange(1, 1, 1, GIAO_HEAD.length).setValues([GIAO_HEAD]).setFontWeight('bold').setBackground('#fff1c2').setWrap(true);
  sh.setFrozenRows(1);
  sh.getRange(2, G.at + 1, sh.getMaxRows() - 1, 1).setNumberFormat('dd/MM/yyyy HH:mm');
  sh.getRange(2, G.due + 1, sh.getMaxRows() - 1, 1).setNumberFormat('dd/MM/yyyy');
  sh.getRange(2, G.done + 1, sh.getMaxRows() - 1, 1).setNumberFormat('dd/MM/yyyy HH:mm');
  sh.getRange(2, G.pct + 1, sh.getMaxRows() - 1, 1).setNumberFormat('0%');
  sh.setColumnWidth(G.name + 1, 170); sh.setColumnWidth(G.task + 1, 240);
  sh.hideColumns(G.id + 1);
  return sh;
}
function giaoRows_(sh) { var n = sh ? sh.getLastRow() - 1 : 0; return n > 0 ? sh.getRange(2, 1, n, GIAO_HEAD.length).getValues() : []; }
/* địa chỉ bài, bỏ ?tham số và index.html: "/cambridge/ket/#/t/r3/p/b2" */
function urlKey_(u) {
  var m = String(u || '').match(/^[^?#]*/)[0].replace(SITE_URL, '/').replace(/index\.html$/, ''), h = (String(u || '').match(/#\/.*$/) || [''])[0].replace(/\/+$/, '');   /* chỉ giữ địa chỉ #/… , bỏ mốc cuộn trang như #ex1 */
  return (m + h).toLowerCase();
}
function urlIn_(done, giao) { var a = urlKey_(giao), b = urlKey_(done); return !!a && (a === b || b.indexOf(/\/$/.test(a) ? a : a + '/') === 0); }

/* giao bài: d.lop, d.items [{ t: tên bài, u: link }], d.who [[tên, nickname]…] (trống = cả lớp),
   d.extra [tên tự nhập…] (bé chưa có trong DS HS, hoặc lớp tự nhập như IELTS), d.due yyyy-mm-dd */
function assign_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60), all = OFFICE_ACC.indexOf(gv) >= 0, k = fbKey_(d.lop || '');
  var c = classList_().classes.filter(function (x) { return fbKey_(x.lop) === k && (all || x.gv === gv); })[0];
  var extra = (Array.isArray(d.extra) ? d.extra : []).slice(0, 60).map(function (x) { return titleVi_(clean_(x, 60)); }).filter(function (x, i, l) { return x && l.indexOf(x) === i; });
  var own = !c; if (own) c = { lop: clean_(d.lop, 60), gv: gv };   /* lớp tự nhập: không có danh sách, chỉ giao cho tên tự nhập */
  if (!c.lop) return { ok: false, error: 'Chưa có tên lớp.' };
  var items = (Array.isArray(d.items) ? d.items : []).slice(0, 20).map(function (x) { return { t: clean_(x.t, 200), u: clean_(x.u, 500) }; })
    .filter(function (x) { return x.u.indexOf(SITE_URL) === 0 && isExam_(x.u); });
  if (!items.length) return { ok: false, error: 'Chưa có bài nào để giao.' };
  var want = (Array.isArray(d.who) ? d.who : []).map(function (x) { return clean_(x && x[0], 60) + '|' + clean_(x && x[1], 30); });
  var kids = own || (extra.length && !want.length && !d.all) ? [] : rosterOf_(c.lop).filter(function (x) { return !want.length || want.indexOf(clean_(x[1], 60) + '|' + clean_(x[2], 30)) >= 0; });
  extra.forEach(function (n) { if (!kids.some(function (x) { return vnKey_(x[0]) === vnKey_(n); })) kids.push([n, n, '']); });
  if (!kids.length) return { ok: false, error: 'Chưa có học sinh nào. Cô nhập tên học sinh nhé.' };
  var due = /^\d{4}-\d{2}-\d{2}$/.test(d.due || '') ? Utilities.parseDate(d.due + ' 23:59', TZ, 'yyyy-MM-dd HH:mm') : '';
  var lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    var sh = giaoSheet_(examBook_(true)), rows = giaoRows_(sh), now = new Date(), add = [], again = 0;
    items.forEach(function (it, n) {
      var id = Utilities.formatDate(now, TZ, 'yyMMddHHmmss') + '-' + n + Math.random().toString(36).slice(2, 7), u = urlKey_(it.u);
      kids.forEach(function (x) {
        /* đã giao bài này mà bé chưa làm: chỉ đổi hạn, không thêm dòng trùng */
        for (var i = 0; i < rows.length; i++) if (!rows[i][G.done] && rows[i][G.name] === x[0] && fbKey_(rows[i][G.cls]) === k && urlKey_(rows[i][G.url]) === u) {
          rows[i][G.due] = due; sh.getRange(i + 2, G.due + 1).setValue(due); again++; return;
        }
        var r = []; r[G.at] = now; r[G.due] = due; r[G.cls] = c.lop; r[G.gv] = c.gv; r[G.by] = gv; r[G.name] = x[0]; r[G.nick] = x[2]; r[G.task] = it.t; r[G.st] = 'Chưa làm';
        r[G.done] = r[G.first] = r[G.last] = r[G.total] = r[G.pct] = ''; r[G.url] = it.u; r[G.id] = id; add.push(r);
      });
    });
    if (add.length) sh.getRange(Math.max(sh.getLastRow(), 1) + 1, 1, add.length, GIAO_HEAD.length).setValues(add);
    return { ok: true, extra: extra, n: kids.length, added: add.length, again: again };
  } finally { lock.releaseLock(); }
}
/* học sinh nộp bài: đổi dòng đã giao sang "Đã làm" + điểm (gọi trong khoá của doPost) */
function giaoDone_(ss, row) {
  var sh = ss.getSheetByName(GIAO_TAB); if (!sh) return;
  var n = vnKey_(row[C.name]), nk = vnKey_(row[C.nick]);
  var rows = giaoRows_(sh).map(function (r, i) { return { r: r, i: i }; }).filter(function (x) { return fbKey_(x.r[G.cls]) === fbKey_(row[C.cls]) && urlIn_(row[C.url], x.r[G.url]); });
  var hit = rows.filter(function (x) { return vnKey_(x.r[G.name]) === n || (nk && vnKey_(x.r[G.nick]) === nk && vnKey_(x.r[G.name]).split(' ').pop() === n.split(' ').pop()); });
  if (!hit.length) {   /* cô tự nhập tên ngắn ("Minh Anh"), bé gõ đủ họ tên: nhận khi chỉ khớp đúng 1 bé */
    var tk = (n + ' ' + nk).split(' '), one = {};
    hit = rows.filter(function (x) { return !x.r[G.nick] && vnKey_(x.r[G.name]).split(' ').every(function (w) { return tk.indexOf(w) >= 0; }); });
    hit.forEach(function (x) { one[vnKey_(x.r[G.name])] = 1; }); if (Object.keys(one).length > 1) hit = [];
  }
  hit.forEach(function (x) {
    var r = x.r, i = x.i;
    sh.getRange(i + 2, G.st + 1, 1, 6).setValues([['Đã làm', r[G.done] || row[C.date], r[G.first] === '' ? row[C.first] : r[G.first], row[C.last], row[C.total], row[C.pct]]]);
  });
}
/* chuông thông báo: bài đã giao trong 45 ngày, từng bé đã làm hay chưa. Giáo viên chỉ nhận lớp mình */
function alerts_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60), all = OFFICE_ACC.indexOf(gv) >= 0, ss = examBook_(false), by = {}, out = [], from = +new Date() - GIAO_DAYS * 864e5;
  giaoRows_(ss && ss.getSheetByName(GIAO_TAB)).forEach(function (r) {
    if (!(r[G.at] instanceof Date) || +r[G.at] < from || !(all || r[G.gv] === gv)) return;
    var k = r[G.id] + '|' + r[G.cls], o = by[k];
    if (!o) { o = by[k] = { id: k, at: +r[G.at], due: r[G.due] instanceof Date ? +r[G.due] : 0, lop: r[G.cls], gv: r[G.gv], t: r[G.task], u: r[G.url], s: [] }; out.push(o); }
    o.s.push([r[G.nick] || (String(r[G.name]).split(' ').length < 3 ? r[G.name] : givenOf_(r[G.name])), r[G.done] instanceof Date ? +r[G.done] : 0, r[G.last], r[G.total]]);
  });
  out.sort(function (a, b) { return b.at - a.at; });
  var hs = []; if (CENTER_ROLES[gv] === 'admin') try { hs = hsBao_(); } catch (e) {}
  return { ok: true, items: out, sheet: all && ss ? ss.getUrl() : '', hs: hs };
}

function doGet(e) {
  if (e && e.parameter && e.parameter.roster) {
    var list = [];
    try { list = rosterOf_(e.parameter.roster).map(function (x) { return { n: x[1], k: x[2] }; }); } catch (err) {}
    list.sort(function (a, b) { return (a.k || a.n).localeCompare(b.k || b.n); });
    return json_({ ok: true, students: list });
  }
  if (e && e.parameter && e.parameter.list) {
    var cache = CacheService.getScriptCache(), hit = cache.get('classes');
    var out = hit || JSON.stringify(classList_());
    if (!hit) cache.put('classes', out, 600);
    return ContentService.createTextOutput(out).setMimeType(ContentService.MimeType.JSON);
  }
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  weekSheet_(ss, new Date());
  return json_({ ok: true, sheet: ss.getUrl(), name: ss.getName() });
}

function doPost(e) {
  var d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad json' }); }
  if (d.type === 'login') return json_(login_(d));
  if (d.type === 'photo') return json_(photoSave_(d));
  if (d.type === 'results') return json_(results_(d));
  if (d.type === 'pnx_load') return json_(pnxLoad_(d));
  if (d.type === 'pnx_save') return json_(pnxSave_(d));
  if (d.type === 'center') return json_(center_(d));
  if (d.type === 'hs_card') return json_(hsCard_(d));
  if (d.type === 'hs_move') return json_(hsMove_(d));
  if (d.type === 'hs_off') return json_(hsOff_(d));
  if (d.type === 'hs_pay') return json_(hsPay_(d));
  if (d.type === 'thu_hp') return json_(thuHp_(d));
  if (d.type === 'hs_nhac') return json_(hsNhac_(d));
  if (d.type === 'hs_mode') return json_(hsMode_(d));
  if (d.type === 'hs_fee') return json_(hsFee_(d));
  if (d.type === 'hs_up') return json_(hsUp_(d));
  if (d.type === 'lop_end') return json_(lopEnd_(d));
  if (d.type === 'lop_up') return json_(lopUp_(d));
  if (d.type === 'luong') return json_(luong_(d));
  if (d.type === 'pnx_done') return json_(pnxDone_(d));
  if (d.type === 'pnx_list') return json_(pnxList_(d));
  if (d.type === 'pnx_confirm') return json_(pnxConfirm_(d));
  if (d.type === 'assign') return json_(assign_(d));
  if (d.type === 'alerts') return json_(alerts_(d));
  var name = clean_(d.name, 60), nick = clean_(d.nick, 30);
  /* học sinh chọn tên từ danh sách lớp: đổi sang họ tên đầy đủ trong DS HS */
  try { rosterOf_(d.cls || '').some(function (x) { if (x[1] === name && x[2] === nick) { name = clean_(x[0], 60); return true; } }); } catch (err) {}
  if (!name) return json_({ ok: false, error: 'missing name' });
  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var now = new Date();
    if (d.type === 'feedback') { feedback_(ss, now, d, name, nick); return json_({ ok: true }); }
    var first = num_(d.first), last = num_(d.latest), total = num_(d.total);
    var row = [];
    row[C.name] = name; row[C.nick] = nick; row[C.cls] = clean_(d.cls, 60); row[C.gv] = clean_(d.gv, 60);
    row[C.level] = clean_(d.level, 30); row[C.part] = clean_(d.ppart, 60);
    row[C.date] = now; row[C.task] = clean_(d.task, 200); row[C.sec] = clean_(d.part, 200);
    row[C.first] = first; row[C.last] = last; row[C.total] = total;
    row[C.pct] = (total && last !== '') ? last / total : '';
    row[C.url] = clean_(d.url, 500); row[C.id] = clean_(d.id, 80);
    if (isExam_(row[C.url])) { ss = examBook_(true); try { giaoDone_(ss, row); } catch (err) {} }   /* bài luyện thi: file riêng */
    var sh = weekSheet_(ss, now);
    upsert_(sh, row);
    summary_(sh);
    yearSummary_(ss, +Utilities.formatDate(now, TZ, 'yyyy'));
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function clean_(s, n) { s = String(s == null ? '' : s).replace(/[\u0000-\u001f]/g, ' ').trim(); if (/^[=+\-@]/.test(s)) s = "'" + s; return s.slice(0, n); }
function num_(v) { return (v === '' || v == null || isNaN(+v)) ? '' : +v; }

/* tab of the week (Monday → Sunday, Vietnam time) that contains d */
function weekTitle_(mon) { return 'Tuần ' + Utilities.formatDate(mon, 'UTC', 'dd.MM') + ' – ' + Utilities.formatDate(new Date(mon.getTime() + 6 * 864e5), 'UTC', 'dd.MM.yyyy'); }
function weekSheet_(ss, d) {
  var s = Utilities.formatDate(d, TZ, 'yyyy-MM-dd u').split(' '), p = s[0].split('-');
  var mon = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] - (+s[1] - 1)));
  var title = weekTitle_(mon);
  var sh = ss.getSheetByName(title);
  if (sh) {
    // tab made before the "Giáo viên" column existed: insert it after "Lớp" so old rows stay aligned
    if (sh.getRange(3, 3, 1, 2).getValues()[0].join('|') === 'Lớp|Level') {
      sh.insertColumnAfter(3);
      sh.getRange(3, 4).setValue('Giáo viên').setFontWeight('bold').setBackground('#d9f3ea');
    }
    // an empty tab made by an older version of this script: give it the current columns
    if (sh.getRange(3, 1, 1, HEAD.length).getValues()[0].join('|') !== HEAD.join('|') && sh.getRange(FIRST_ROW, 1).getValue() === '') {
      sh.getRange(2, 1, sh.getMaxRows() - 1, sh.getMaxColumns()).clearContent();
      sh.showColumns(1, sh.getMaxColumns());
      layoutWeek_(sh);
    }
    return sh;
  }
  sh = ss.insertSheet(title, 0);
  sh.getRange('A1').setValue('🐰 PEEKABOO · Học sinh luyện tập ' + title.toLowerCase().replace('tuần', 'tuần từ').replace(' – ', ' đến ')).setFontWeight('bold').setFontSize(14).setFontColor('#0f6e59');
  layoutWeek_(sh);
  ['Sheet1', 'Trang tính1'].forEach(function (k) { var s1 = ss.getSheetByName(k); if (s1 && s1.getLastRow() === 0) ss.deleteSheet(s1); });
  return sh;
}
function layoutWeek_(sh) {
  sh.getRange('A2').setValue('Mỗi dòng là một phần bài học sinh đã nộp. Bảng bên phải thống kê từng học sinh trong tuần.').setFontColor('#6b6784');
  sh.getRange(3, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold').setBackground('#d9f3ea').setWrap(true);
  sh.setFrozenRows(3);
  var n = sh.getMaxRows() - FIRST_ROW + 1;
  sh.getRange(FIRST_ROW, C.date + 1, n, 1).setNumberFormat('dd/MM HH:mm');
  sh.getRange(FIRST_ROW, C.pct + 1, n, 1).setNumberFormat('0%');
  sh.setColumnWidth(C.name + 1, 170); sh.setColumnWidth(C.part + 1, 140); sh.setColumnWidth(C.task + 1, 220); sh.setColumnWidth(C.sec + 1, 220); sh.setColumnWidth(C.url + 1, 110);
  sh.hideColumns(C.id + 1);
  sh.getRange(2, SUM_COL).setValue('📊 Thống kê học sinh trong tuần').setFontWeight('bold').setFontColor('#0f6e59');
  sh.setColumnWidth(SUM_COL, 170);
}

/* update the row with the same attempt id (Retry after Lần 1), else append */
function upsert_(sh, row) {
  var w = HEAD.length, id = row[C.id];
  var last = Math.max(sh.getLastRow(), FIRST_ROW - 1);
  var colA = last >= FIRST_ROW ? sh.getRange(FIRST_ROW, 1, last - FIRST_ROW + 1, 1).getValues() : [];
  var used = 0; for (var k = colA.length - 1; k >= 0; k--) if (colA[k][0] !== '') { used = k + 1; break; }
  if (id && used) {
    var ids = sh.getRange(FIRST_ROW, C.id + 1, used, 1).getValues();
    for (var i = used - 1; i >= 0; i--) {
      if (String(ids[i][0]) === id) {
        var old = sh.getRange(FIRST_ROW + i, 1, 1, w).getValues()[0];
        if (old[C.first] !== '' && old[C.first] != null) row[C.first] = old[C.first];
        sh.getRange(FIRST_ROW + i, 1, 1, w).setValues([row]);
        return;
      }
    }
  }
  sh.getRange(FIRST_ROW + used, 1, 1, w).setValues([row]);
}

function dataRows_(sh) {
  var last = sh.getLastRow();
  return last >= FIRST_ROW ? sh.getRange(FIRST_ROW, 1, last - FIRST_ROW + 1, HEAD.length).getValues().filter(function (r) { return r[C.name] !== ''; }) : [];
}
function keys_(o) { return Object.keys(o).filter(Boolean).join(', '); }

/* per-student table for the week (computed here, so it works in every Sheets language) */
var SUM_HEAD = ['Họ tên', 'Nickname', 'Lớp', 'Giáo viên', 'Level', 'Số bài đã làm', 'Tổng câu đúng', 'Tổng số câu', 'Điểm TB'];
function summary_(sh) {
  var map = {}, order = [];
  dataRows_(sh).forEach(function (r) {
    var k = r[C.name] + '|' + r[C.nick];
    if (!map[k]) { map[k] = { n: r[C.name], k: r[C.nick], c: {}, g: {}, l: {}, bai: 0, ok: 0, tot: 0, ps: 0, pn: 0 }; order.push(k); }
    add_(map[k], r);
  });
  order.sort(function (a, b) { return a.localeCompare(b, 'vi'); });
  var out = [SUM_HEAD].concat(order.map(function (k) { var m = map[k]; return [m.n, m.k, keys_(m.c), keys_(m.g), keys_(m.l), m.bai, m.ok, m.tot, m.pn ? m.ps / m.pn : '']; }));
  write_(sh, 3, SUM_COL, out, 9);
}
function add_(m, r) {
  m.c[r[C.cls]] = 1; if (m.g) m.g[r[C.gv]] = 1; m.l[r[C.level]] = 1; m.bai++;
  if (r[C.last] !== '' && r[C.total] !== '') { m.ok += +r[C.last]; m.tot += +r[C.total]; }
  if (r[C.pct] !== '') { m.ps += +r[C.pct]; m.pn++; }
}
function write_(sh, r, c, out, pctCol) {
  var w = out[0].length, old = Math.max(sh.getLastRow() - r + 1, out.length);
  sh.getRange(r, c, old, w).clearContent();
  sh.getRange(r, c, out.length, w).setValues(out);
  sh.getRange(r, c, 1, w).setFontWeight('bold').setBackground('#ffe3ec').setWrap(true);
  sh.getRange(r + 1, c + pctCol - 1, Math.max(out.length - 1, 1), 1).setNumberFormat('0%');
}

/* "📅 Tổng hợp năm yyyy": one row per student for the whole year, rebuilt from every week tab */
function yearSummary_(ss, year) {
  var map = {}, order = [];
  ss.getSheets().forEach(function (w) {
    if (w.getName().indexOf('Tuần ') !== 0) return;
    var wk = w.getName();
    dataRows_(w).forEach(function (r) {
      var d = r[C.date]; if (!(d instanceof Date) || +Utilities.formatDate(d, TZ, 'yyyy') !== year) return;
      var k = r[C.name] + '|' + r[C.nick];
      if (!map[k]) { map[k] = { n: r[C.name], k: r[C.nick], c: {}, g: {}, l: {}, wk: {}, bai: 0, ok: 0, tot: 0, ps: 0, pn: 0, mo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] }; order.push(k); }
      var m = map[k]; add_(m, r); m.wk[wk] = 1; m.mo[+Utilities.formatDate(d, TZ, 'M') - 1]++;
    });
  });
  var name = '📅 Tổng hợp năm ' + year;
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name, 0);
    sh.getRange('A1').setValue('🐰 PEEKABOO · Tổng hợp luyện tập năm ' + year + ' – mỗi học sinh một dòng').setFontWeight('bold').setFontSize(14).setFontColor('#0f6e59');
    sh.getRange('A2').setValue('Tự cập nhật mỗi khi học sinh nộp bài. Cột T1…T12: số bài đã làm trong từng tháng.').setFontColor('#6b6784');
    sh.setFrozenRows(3); sh.setFrozenColumns(2);
    sh.setColumnWidth(1, 170); sh.setColumnWidth(3, 160); sh.setColumnWidth(4, 140);
  }
  if (ss.getSheets()[0].getName() !== name) { ss.setActiveSheet(sh); ss.moveActiveSheet(1); }
  var head = ['Họ tên', 'Nickname', 'Lớp', 'Giáo viên', 'Level', 'Số tuần luyện tập', 'Số bài đã làm', 'Tổng câu đúng', 'Tổng số câu', 'Điểm TB'];
  for (var i = 1; i <= 12; i++) head.push('T' + i);
  order.sort(function (a, b) { return a.localeCompare(b, 'vi'); });
  var out = [head].concat(order.map(function (k) {
    var m = map[k];
    return [m.n, m.k, keys_(m.c), keys_(m.g), keys_(m.l), Object.keys(m.wk).length, m.bai, m.ok, m.tot, m.pn ? m.ps / m.pn : ''].concat(m.mo);
  }));
  write_(sh, 3, 1, out, 10);
  sh.getRange(3, 1, 1, head.length).setBackground('#d9f3ea');
}

/* "💬 Góp ý bài": optional feedback from students, newest first */
var FB_HEAD = ['Ngày giờ', 'Họ tên', 'Nickname', 'Lớp', 'Level', 'Part', 'Bài', 'Em thấy bài', 'Góp ý', 'Link bài', 'Giáo viên'];
function feedback_(ss, now, d, name, nick) {
  var title = '💬 Góp ý bài';
  var sh = ss.getSheetByName(title);
  if (!sh) {
    sh = ss.insertSheet(title, Math.min(1, ss.getSheets().length));
    sh.getRange('A1').setValue('🐰 PEEKABOO · Góp ý của học sinh về bài được giao (mới nhất ở trên)').setFontWeight('bold').setFontSize(14).setFontColor('#0f6e59');
    sh.getRange(3, 1, 1, FB_HEAD.length).setValues([FB_HEAD]).setFontWeight('bold').setBackground('#fff1c9');
    sh.setFrozenRows(3);
    sh.setColumnWidth(2, 170); sh.setColumnWidth(7, 220); sh.setColumnWidth(8, 130); sh.setColumnWidth(9, 380);
  }
  if (sh.getRange(3, FB_HEAD.length).getValue() !== FB_HEAD[FB_HEAD.length - 1]) sh.getRange(3, 1, 1, FB_HEAD.length).setValues([FB_HEAD]).setFontWeight('bold').setBackground('#fff1c9');
  sh.insertRowBefore(FIRST_ROW);
  sh.getRange(FIRST_ROW, 1, 1, FB_HEAD.length).setValues([[now, name, nick, clean_(d.cls, 60), clean_(d.level, 30), clean_(d.ppart, 60), clean_(d.task, 200), clean_(d.rating, 40), clean_(d.text, 1000), clean_(d.url, 500), clean_(d.gv, 60)]])
    .setFontWeight('normal').setBackground(null);
  sh.getRange(FIRST_ROW, 1).setNumberFormat('dd/MM/yyyy HH:mm');
  sh.getRange(FIRST_ROW, 9).setWrap(true);
}

/* ===== Phiếu nhận xét hằng tháng (giáo viên viết trên cổng giáo viên) =====
   Lưu ở tab "📝 Phiếu nhận xét": mỗi dòng = 1 lớp × 1 tháng, cột E giữ toàn bộ phiếu (JSON). */
var PNX_TAB = '📝 Phiếu nhận xét', PNX_HEAD = ['Lớp', 'Tháng', 'Giáo viên', 'Cập nhật', 'Dữ liệu phiếu (đừng sửa tay)'];
function pnxSheet_(ss) {
  var sh = ss.getSheetByName(PNX_TAB);
  if (sh) return sh;
  sh = ss.insertSheet(PNX_TAB);
  sh.getRange('A1').setValue('📝 PHIẾU NHẬN XÉT HẰNG THÁNG · giáo viên viết trên cổng giáo viên, dữ liệu tự lưu ở đây').setFontWeight('bold').setFontColor('#0f6e59');
  sh.getRange(2, 1, 1, PNX_HEAD.length).setValues([PNX_HEAD]).setFontWeight('bold').setBackground('#fde9ef');
  sh.setColumnWidth(5, 400); sh.setFrozenRows(2);
  return sh;
}
function vnKey_(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'D').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim(); }
function sameClass_(a, b) { a = fbKey_(a); b = fbKey_(b); return !!a && (a === b || a.replace(/^GRF/, '') === b.replace(/^GRF/, '')); }
function pnxRows_(sh) { var n = sh.getLastRow(); return n >= 3 ? sh.getRange(3, 1, n - 2, PNX_HEAD.length).getValues() : []; }
function pnxLoad_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var lop = clean_(d.lop, 60), thang = String(d.thang || '').replace(/[^0-9-]/g, '').slice(0, 7);
  if (!lop || !/^\d{4}-\d{2}$/.test(thang)) return { ok: false, error: 'Thiếu lớp hoặc tháng.' };
  var ss = SpreadsheetApp.getActiveSpreadsheet(), rows = pnxRows_(pnxSheet_(ss)), saved = null, savedAt = 0, prev = null, prevT = '';
  rows.forEach(function (r) {
    if (!sameClass_(r[0], lop)) return;
    var t = String(r[1]);
    if (t === thang) { try { saved = JSON.parse(r[4]); savedAt = r[3] instanceof Date ? r[3].getTime() : 0; } catch (e) {} }
    else if (t < thang && t > prevT) { try { prev = JSON.parse(r[4]); prevT = t; } catch (e) {} }
  });
  var prevStudents = prev && prev.students ? prev.students.map(function (s) { return { name: s.name, nickname: s.nickname }; }) : [];
  /* học sinh đang học của lớp (DS HS, file Quản Lý) */
  var roster = []; try { roster = rosterOf_(lop).map(function (x) { return { name: x[0], nickname: x[2] }; }); } catch (e) {}
  /* phiếu cô ghi trên Drive (tab tháng này) */
  /* chế độ "link Drive": cô dán link file nhận xét của lớp; lưu lại cho lớp này (url "-" = bỏ link, quay về tự tìm trong folder) */
  var link = String(d.url || '').trim().slice(0, 300), pk = 'pnxurl-' + fbKey_(lop), props = PropertiesService.getScriptProperties();
  if (link === '-') props.deleteProperty(pk);
  else if (link) { if (!/^https:\/\/(docs|drive)\.google\.com\/.*[-\w]{25,}/.test(link)) return { ok: false, error: 'Link Drive không đúng.' }; props.setProperty(pk, link); }
  var drive = null; try { drive = drivePnx_(lop, thang); } catch (e) { drive = { error: String(e).slice(0, 200), url: props.getProperty(pk) || '' }; }
  /* lịch sử học tập: phiếu các tháng trước của từng bé, ở mọi lớp (kể cả lớp cũ, giáo viên cũ), khớp theo họ tên */
  var names = roster.concat(prevStudents).concat(saved && saved.students ? saved.students : []).map(function (s) { return s.name; });
  var hist = {}; try { hist = histOf_(rows, names, lop, thang); } catch (e) {}
  return { ok: true, saved: saved, savedAt: savedAt, prevStudents: prevStudents, prevMonth: prevT, roster: roster, drive: drive, ws: wsStats_(ss, lop, thang), hist: hist };
}
/* rows: các dòng tab Phiếu nhận xét → {vnKey(họ tên): [{lop, thang, gv, ...}]} (trừ phiếu lớp + tháng đang mở), mới nhất trước */
function histOf_(rows, names, lop, thang) {
  var want = {}; names.forEach(function (n) { var k = vnKey_(n); if (k) want[k] = 1; });
  var out = {};
  rows.forEach(function (r) {
    var t = String(r[1]).replace(/^'/, ''); if (sameClass_(r[0], lop) && t === thang) return;
    var data; try { data = JSON.parse(r[4]); } catch (e) { return; }
    (data.students || []).forEach(function (s) {
      var k = vnKey_(s.name); if (!want[k]) return;
      (out[k] = out[k] || []).push({ lop: String(r[0]), thang: t, gv: String(r[2] || (data.common || {}).teacher || ''), topic: (data.common || {}).topic || '',
        att: s.attendance || '', ws: (s.ws || []).filter(String).join(' · '), workbook: s.workbook || '', presentation: s.presentation || '',
        behaviour: s.behaviour || '', language: s.language || '', assistance: s.assistance || '' });
    });
  });
  Object.keys(out).forEach(function (k) { out[k].sort(function (a, b) { return a.thang < b.thang ? 1 : -1; }); out[k] = out[k].slice(0, 24); });
  return out;
}
/* tab "📚 Lịch sử học tập": mỗi bé mỗi tháng mỗi lớp 1 dòng (văn phòng xem theo tên, lọc được) */
var HIST_TAB = '📚 Lịch sử học tập', HIST_HEAD = ['Họ tên', 'Nickname', 'Lớp', 'Tháng', 'Giáo viên', 'Chủ đề', 'Chuyên cần', 'Worksheets', 'Workbook', 'Thuyết trình', 'Thái độ', 'Ngôn ngữ', 'Hướng hỗ trợ', 'Cập nhật'];
function histWrite_(ss, lop, thang, gv, data) {
  var sh = ss.getSheetByName(HIST_TAB);
  if (!sh) {
    sh = ss.insertSheet(HIST_TAB);
    sh.getRange('A1').setValue('📚 LỊCH SỬ HỌC TẬP · tự ghi khi giáo viên lưu phiếu nhận xét; bé chuyển lớp vẫn giữ các dòng cũ theo họ tên').setFontWeight('bold').setFontColor('#33479C');
    sh.getRange(2, 1, 1, HIST_HEAD.length).setValues([HIST_HEAD]).setFontWeight('bold').setBackground('#FFDF5A');
    sh.setFrozenRows(2);
  }
  var n = sh.getLastRow(), old = n >= 3 ? sh.getRange(3, 1, n - 2, HIST_HEAD.length).getValues() : [];
  var keep = old.filter(function (r) { return !(sameClass_(r[2], lop) && String(r[3]).replace(/^'/, '') === thang); });
  var now = new Date(), c = data.common || {};
  var add = (data.students || []).filter(function (s) { return s.name; }).map(function (s) {
    return [s.name, s.nickname || '', lop, "'" + thang, gv, c.topic || '', s.attendance || '', (s.ws || []).filter(String).join(' · '), s.workbook || '', s.presentation || '', s.behaviour || '', s.language || '', s.assistance || '', now];
  });
  var all = keep.concat(add).sort(function (a, b) { var x = vnKey_(a[0]), y = vnKey_(b[0]); return x < y ? -1 : x > y ? 1 : (String(a[3]) < String(b[3]) ? 1 : -1); });
  if (n >= 3) sh.getRange(3, 1, n - 2, HIST_HEAD.length).clearContent();
  if (all.length) sh.getRange(3, 1, all.length, HIST_HEAD.length).setValues(all);
}
function pnxSave_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var lop = clean_(d.lop, 60), thang = String(d.thang || '').replace(/[^0-9-]/g, '').slice(0, 7), data = JSON.stringify(d.data || {});
  if (!lop || !/^\d{4}-\d{2}$/.test(thang)) return { ok: false, error: 'Thiếu lớp hoặc tháng.' };
  if (data.length > 48000) return { ok: false, error: 'Phiếu quá dài, cô rút gọn bớt nhận xét nhé.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var sh = pnxSheet_(SpreadsheetApp.getActiveSpreadsheet()), rows = pnxRows_(sh), at = -1;
    rows.forEach(function (r, i) { if (sameClass_(r[0], lop) && String(r[1]) === thang) at = i; });
    var row = [lop, "'" + thang, clean_(d.gv, 60), new Date(), data];
    if (at >= 0) sh.getRange(3 + at, 1, 1, row.length).setValues([row]);
    else sh.getRange(sh.getLastRow() + 1, 1, 1, row.length).setValues([row]);
    try { histWrite_(SpreadsheetApp.getActiveSpreadsheet(), lop, thang, clean_(d.gv, 60), d.data || {}); } catch (e) {}
    return { ok: true, at: Utilities.formatDate(new Date(), TZ, 'HH:mm dd/MM') };
  } finally { lock.releaseLock(); }
}
/* ===== Phiếu nhận xét trên Drive (file .xlsx hoặc Google Sheet của từng lớp, mỗi tháng 1 tab "12.26", "4-5.26") ===== */
function xmlText_(s) { return String(s).replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(\d+);/g, function (m, n) { return String.fromCharCode(+n); }).replace(/&amp;/g, '&'); }
function colNum_(ref) { var m = String(ref).match(/^([A-Z]+)/), n = 0; for (var i = 0; m && i < m[1].length; i++) n = n * 26 + m[1].charCodeAt(i) - 64; return n - 1; }
/* files: {đường dẫn trong zip: nội dung xml}. Trả {tên tab: lưới chuỗi} cho các tab được chọn */
function xlsxGrids_(files, want) {
  var ss = [], sst = files['xl/sharedStrings.xml'] || '';
  sst.replace(/<si>([\s\S]*?)<\/si>/g, function (m, x) { var t = []; x.replace(/<t[^>]*>([\s\S]*?)<\/t>/g, function (mm, y) { t.push(y); }); ss.push(xmlText_(t.join(''))); });
  var rels = {}; (files['xl/_rels/workbook.xml.rels'] || '').replace(/<Relationship\b[^>]*>/g, function (m) {
    var id = (m.match(/Id="([^"]+)"/) || [])[1], tg = (m.match(/Target="([^"]+)"/) || [])[1]; if (id && tg) rels[id] = tg.replace(/^\/?xl\//, '').replace(/^\//, ''); });
  var out = {};
  (files['xl/workbook.xml'] || '').replace(/<sheet\b[^>]*>/g, function (m) {
    var name = xmlText_((m.match(/name="([^"]*)"/) || [])[1] || ''), rid = (m.match(/r:id="([^"]+)"/) || [])[1];
    if (!rid || (want && !want(name))) return;
    var xml = files['xl/' + rels[rid]] || ''; if (!xml) return;
    var g = [];
    xml.replace(/<row\b[^>]*?r="(\d+)"[^>]*>([\s\S]*?)<\/row>/g, function (m2, rn, body) {
      if (+rn > 80) return;
      var row = g[+rn - 1] = g[+rn - 1] || [];
      body.replace(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g, function (m3, at, inner) {
        var ref = (at.match(/r="([A-Z]+\d+)"/) || [])[1], t = (at.match(/t="(\w+)"/) || [])[1], v = '';
        if (!ref || !inner) return;
        if (t === 'inlineStr') v = xmlText_((inner.match(/<is>([\s\S]*?)<\/is>/) || [])[1] || '');
        else { var vv = (inner.match(/<v>([\s\S]*?)<\/v>/) || [])[1]; if (vv == null) return; v = t === 's' ? ss[+vv] || '' : xmlText_(vv); }
        if (t !== 's' && t !== 'inlineStr' && t !== 'str' && /^-?\d+(\.\d+)?(E-?\d+)?$/i.test(v)) { var f = +v; v = Math.abs(f - Math.round(f)) < 1e-9 ? String(Math.round(f)) : String(+f.toFixed(2)); }
        row[colNum_(ref)] = v;
      });
    });
    for (var i = 0; i < g.length; i++) { g[i] = g[i] || []; for (var j = 0; j < g[i].length; j++) if (g[i][j] == null) g[i][j] = ''; }
    out[name] = g;
  });
  return out;
}
/* tab của tháng: "12.26" ↔ 2026-12; "4-5.26" gồm tháng 4 và 5 */
function tabMatch_(name, thang) {
  var m = String(name).trim().match(/^(\d{1,2})(?:\s*[-–]\s*(\d{1,2}))?\s*[.\/]\s*(\d{2,4})$/); if (!m) return false;
  var y = +m[3]; if (y < 100) y += 2000;
  var a = +m[1], b = m[2] ? +m[2] : a, mo = +thang.slice(5, 7);
  return y === +thang.slice(0, 4) && mo >= a && mo <= b;
}
/* "6/8" gõ vào Excel hay bị đổi thành ngày (số 46147) → đổi lại "d/m" */
function frac_(v) {
  v = String(v == null ? '' : v).trim();
  if (/^\d{5}$/.test(v) && +v > 36000 && +v < 60000) { var d = new Date(Date.UTC(1899, 11, 30) + +v * 864e5); return d.getUTCDate() + '/' + (d.getUTCMonth() + 1); }
  return v;
}
function cellU_(s) { return String(s || '').toUpperCase().replace(/\s+/g, ' ').trim(); }
/* đọc 1 tab phiếu → {common:{…}, students:[{name,nickname,attendance,ws[],workbook,listening,kidsaz,presentation,behaviour,language,assistance}]} */
function parsePnxGrid_(g) {
  var H = -1;
  for (var r = 0; r < Math.min(g.length, 20) && H < 0; r++) for (var c = 0; c < (g[r] || []).length; c++) if (/^STUDENT'?S NAME/.test(cellU_(g[r][c]))) { H = r; break; }
  if (H < 0) return null;
  var head = g[H] || [], sub = g[H + 1] || [], col = {}, ws = [], last = '';
  var n = Math.max(head.length, sub.length);
  for (c = 0; c < n; c++) {
    var h = cellU_(head[c]), s = cellU_(sub[c]);
    if (h) last = h;
    var k = '';
    if (/^STUDENT'?S NAME/.test(h)) k = 'name';
    else if (/^NICK ?NAME/.test(h)) k = 'nickname';
    else if (/^ATTENDANCE/.test(h)) k = 'attendance';
    else if (/^WEEK\s*(\d)/.test(s)) { ws[+s.match(/^WEEK\s*(\d)/)[1] - 1] = c; continue; }
    else if (/^WORKBOOK/.test(h)) k = 'workbook';
    else if (/LISTENING/.test(s)) k = 'listening';
    else if (/KIDS ?A-?Z/.test(s)) k = 'kidsaz';
    else if (/^PRESENTATION/.test(h)) k = 'presentation';
    else if (/BEHAVIOU?R/.test(s)) k = 'behaviour';
    else if (/LANGUAGE/.test(s)) k = 'language';
    else if (/ASSISTANCE/.test(s)) k = 'assistance';
    else if (/^FEEDBACK/.test(h) && !s) k = 'behaviour';
    if (k && col[k] == null) col[k] = c;
  }
  var common = {};
  for (r = 0; r < H; r++) for (c = 0; c < (g[r] || []).length; c++) {
    var v = String(g[r][c] || ''), u = cellU_(v);
    if (/^CLASS\s*:/.test(u)) v.split(/\n/).forEach(function (line) {
      var mm = line.match(/^\s*(CLASS|TIME|DAY|TOPIC|TEACHER)\s*:\s*(.*)$/i); if (mm && mm[2].trim()) common[{ CLASS: 'class', TIME: 'time', DAY: 'day', TOPIC: 'topic', TEACHER: 'teacher' }[mm[1].toUpperCase()]] = mm[2].trim();
    });
    var key = u === 'VOCABULARY' ? 'vocabulary' : u === 'GRAMMAR' ? 'grammar' : u === 'PRESENTATION' ? 'presentation' : '';
    if (key && g[r + 1] && String(g[r + 1][c] || '').trim()) common[key] = String(g[r + 1][c]).trim();
  }
  var students = [], blank = 0, first = H + 1 + (ws.length || /LISTENING|BEHAVIOU?R|WEEK/.test(cellU_(sub.join(' '))) ? 1 : 0);
  for (r = first; r < g.length && blank < 4; r++) {
    var row = g[r] || [], nm = String(row[col.name] || '').replace(/\s+/g, ' ').trim();
    if (!nm || /^(TOTAL|TỔNG)/i.test(nm)) { blank++; continue; }
    blank = 0;
    var st = { name: nm, ws: ws.map(function (cc) { return frac_(row[cc]); }) };
    ['nickname', 'attendance', 'workbook', 'listening', 'kidsaz', 'presentation', 'behaviour', 'language', 'assistance'].forEach(function (k2) { st[k2] = col[k2] != null ? frac_(row[col[k2]]) : ''; });
    students.push(st);
  }
  return { common: common, students: students };
}

/* file phiếu của lớp trên Drive (folder PHIẾU NHẬN XÉT) → nội dung tab tháng; đọc được cả .xlsx lẫn Google Sheet */
function drivePnx_(lop, thang) {
  var own = PropertiesService.getScriptProperties().getProperty('pnxurl-' + fbKey_(lop)) || '';
  var url = own || fbFind_(feedbackMap_(), lop), id = (String(url).match(/[-\w]{25,}/) || [])[0]; if (!id) return null;
  var f = DriveApp.getFileById(id), mt = f.getMimeType();
  if (mt === MimeType.SHORTCUT) { id = f.getTargetId(); f = DriveApp.getFileById(id); mt = f.getMimeType(); }
  var upd = f.getLastUpdated().getTime(), ck = 'dpnx-' + id + '-' + thang + '-' + upd, cache = CacheService.getScriptCache(), hit = cache.get(ck);
  if (hit) return JSON.parse(hit);
  var grids = {}, want = function (n) { return tabMatch_(n, thang); };
  if (mt === MimeType.GOOGLE_SHEETS) {
    SpreadsheetApp.openById(id).getSheets().forEach(function (sh) { if (want(sh.getName())) grids[sh.getName()] = sh.getRange(1, 1, Math.min(sh.getMaxRows(), 80), Math.min(sh.getMaxColumns(), 20)).getDisplayValues(); });
  } else {
    var files = {}, blob = f.getBlob(); blob.setContentType('application/zip');
    Utilities.unzip(blob).forEach(function (b) { var n = b.getName(); if (/^xl\/(workbook\.xml|sharedStrings\.xml|_rels\/workbook\.xml\.rels|worksheets\/[^\/]+\.xml)$/.test(n)) files[n] = b.getDataAsString('UTF-8'); });
    grids = xlsxGrids_(files, want);
  }
  var names = Object.keys(grids), p = names.length ? parsePnxGrid_(grids[names[0]]) : null;
  var out = { url: f.getUrl(), own: !!own, file: f.getName(), tab: names[0] || '', updated: upd, common: p ? p.common : {}, students: p ? p.students : [] };
  try { cache.put(ck, JSON.stringify(out), 1800); } catch (e) {}
  return out;
}

/* Worksheets theo tuần của tháng: đọc các tab "Tuần dd.MM – dd.MM.yyyy" của sheet này */
function wsStats_(ss, lop, thang) {
  var y = +thang.slice(0, 4), m = +thang.slice(5, 7), first = new Date(Date.UTC(y, m - 1, 1)), lastDay = new Date(Date.UTC(y, m, 0));
  var mon = new Date(first.getTime() - ((first.getUTCDay() + 6) % 7) * 864e5), weeks = [], out = {};
  for (var w = 0; mon <= lastDay && w < 6; w++, mon = new Date(mon.getTime() + 7 * 864e5)) {
    weeks.push('Week ' + (w + 1) + ' (' + Utilities.formatDate(mon, 'UTC', 'dd/MM') + '–' + Utilities.formatDate(new Date(mon.getTime() + 6 * 864e5), 'UTC', 'dd/MM') + ')');
    var sh = ss.getSheetByName(weekTitle_(mon)); if (!sh) continue;
    dataRows_(sh).forEach(function (r) {
      if (!sameClass_(r[C.cls], lop)) return;
      var k = vnKey_(r[C.name]), o = out[k] || (out[k] = { name: r[C.name], nick: r[C.nick], w: [] });
      var c = o.w[w] || (o.w[w] = { n: 0, ps: 0, pn: 0 });
      c.n++; if (r[C.pct] !== '') { c.ps += +r[C.pct]; c.pn++; }
    });
  }
  Object.keys(out).forEach(function (k) {
    out[k].w = weeks.map(function (_, i) { var c = out[k].w[i]; return c ? { n: c.n, pct: c.pn ? Math.round(100 * c.ps / c.pn) : null } : null; });
  });
  return { weeks: weeks, students: out };
}

/* ===== Trang tổng (office/, tài khoản "Tổng" và "Văn phòng"): dữ liệu file QUAN LY TRUNG TAM, thay dần Peekaboo CRM =====
   Đăng nhập "Tổng" hoặc "Văn phòng" (auth_) → Học sinh, Lớp, Giáo viên, Chương trình.
   Doanh thu, lương, chấm công cần thêm mã riêng: dòng "Doanh thu" trong tab "🔐 Tài khoản GV" của file bảo mật
   (mã không nằm trong code; sai 5 lần khoá 15 phút). Không đọc tab USERS_AUTH, AUDIT_LOG, BACKUP_LOG. */
var CENTER_ROLES = { 'Tổng': 'admin', 'Văn phòng': 'office' };
function money_(s) { var n = String(s == null ? '' : s).replace(/[^\d-]/g, ''); return n && n !== '-' ? +n : 0; }
function dmy_(s) {
  var m = String(s || '').match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/); if (!m) return '';
  var y = +m[3]; if (y < 100) y += 2000;
  return y + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2);
}
function rowsOf_(ss, name, cols, start) {
  var sh = ss.getSheetByName(name); if (!sh) return [];
  var n = sh.getLastRow() - start + 1;
  return n > 0 ? sh.getRange(start, 1, n, cols).getDisplayValues() : [];
}
function center_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var role = CENTER_ROLES[clean_(d.gv, 60)];
  if (!role) return { ok: false, error: 'Tài khoản này không xem được dữ liệu trung tâm.' };
  var ss = SpreadsheetApp.openById(DSHS_ID), admin = false;
  if (d.pin != null && d.pin !== '') {
    var e2 = auth_({ gv: 'Doanh thu', pw: d.pin });
    if (e2) return { ok: false, pinError: e2 };
    admin = true;
  }
  /* Học sinh: DS HS A–V */
  var lopSt = lopStatus_(ss);
  var hs = rowsOf_(ss, 'DS HS', 22, 2).map(function (r, i) { return hsRow_(r, i + 2, lopSt); }).filter(function (h) { return h.ten || h.lop; });
  var ld = nghiMap_(); hs.forEach(function (h) { var x = h.off && ld[nghiKey_(h.ten, h.lop)]; if (x) h.ld = x; });
  /* Lớp: DS CHUONG TRINH A–N (A = mã lớp, khớp cột CLASS của DS HS) */
  var count = {};
  hs.forEach(function (h) { var k = h.lop.trim(); if (!k || h.off) return; var c = count[k] || (count[k] = { n: 0, no: 0 }); c.n++; if (h.con > 0) c.no++; });
  var lop = rowsOf_(ss, 'DS CHUONG TRINH', 14, 2).filter(function (r) { return r[0]; }).map(function (r) {
    var c = count[r[0].trim()] || { n: 0, no: 0 };
    return { id: r[0], lich: dsLop_(r[0]), ct: r[1], buoi: +r[2] || 0, tl: money_(r[3]), hp: money_(r[4]), giam: r[5], gv: r[8], tt: r[9], ten: r[10],
      d1: dmy_(r[11]), d2: dmy_(r[12]), kt: dmy_(r[13]), hs: c.n, no: c.no };
  });
  /* Chương trình + danh sách GV, VP: SETTING */
  var st = rowsOf_(ss, 'SETTING', 11, 2), ct = [], gvs = [], vp = [];
  st.forEach(function (r) {
    if (r[0]) ct.push({ id: r[0], ten: r[1], buoi: +r[2] || 0, hp: money_(r[3]), tl: money_(r[4]) });
    if (r[6]) gvs.push({ ten: r[6], buoi: admin ? money_(r[7]) : '' });
    if (r[9]) vp.push({ ten: r[9], gio: admin ? money_(r[10]) : '' });
  });
  var out = { ok: true, v: 6, role: role, fin: admin, hs: hs, lop: lop, ct: ct, gv: gvs, vp: vp };
  if (admin) {
    var from = new Date(); from.setMonth(from.getMonth() - 13); from = Utilities.formatDate(from, TZ, 'yyyy-MM');
    /* Chấm công giáo viên: CHAM_CONG_LOG (13 tháng gần nhất) */
    out.cc = rowsOf_(ss, 'CHAM_CONG_LOG', 14, 2).map(function (r) {
      return { t: r[0], ngay: dmy_(r[1]), ca: r[2], lop: r[3], cd: r[4], buoi: r[5], gv: r[6], ss: +r[7] || 0, vang: +r[8] || 0,
        bonus: money_(r[9]), ct: money_(r[10]), ta: r[12], note: r[13] };
    }).filter(function (x) { return x.ngay && x.ngay.slice(0, 7) >= from; });
    /* Thu: KHOAN THU A–G; Chi: KHOAN CHI A–E */
    var thu = rowsOf_(ss, 'KHOAN THU', 7, 2).map(function (r) { return { ngay: dmy_(r[0]), nguoi: r[1], id: r[2], nd: r[3], phai: money_(r[4]), da: money_(r[5]), hd: r[6] }; }).filter(function (x) { return x.ngay; });
    var chi = rowsOf_(ss, 'KHOAN CHI', 5, 2).map(function (r) { return { ngay: dmy_(r[0]), nd: r[1], tien: money_(r[2]), nguoi: r[3], note: r[4] }; }).filter(function (x) { return x.ngay; });
    var mon = {};
    thu.forEach(function (x) { var m = mon[x.ngay.slice(0, 7)] || (mon[x.ngay.slice(0, 7)] = { thu: 0, chi: 0 }); m.thu += x.da; });
    chi.forEach(function (x) { var m = mon[x.ngay.slice(0, 7)] || (mon[x.ngay.slice(0, 7)] = { thu: 0, chi: 0 }); m.chi += x.tien; });
    out.thang = mon;
    out.thu = thu.filter(function (x) { return x.ngay.slice(0, 7) >= from; });
    out.chi = chi.filter(function (x) { return x.ngay.slice(0, 7) >= from; });
  }
  return out;
}

/* ===== Trang chi tiết bé trên Dashboard: bài tập, phiếu nhận xét, Chuyển lớp, Nghỉ học / Học lại =====
   Tài khoản "Tổng" và "Văn phòng" dùng được như nhau (ghi thẳng vào DS HS); mỗi lần ghi 1 dòng ở tab "🔁 Nhật ký học sinh" của file kết quả.
   Chuyển lớp không sửa KHOAN THU: phiếu thu cũ giữ nguyên lớp cũ, công thức "Đã thu" của bé cộng thêm tiền đã đóng ở lớp cũ. */
function hsRow_(r, row, lopSt) {
  return { row: row, stt: r[0], dk: dmy_(r[1]), ten: r[2], ns: r[3], ph: r[4], sdt: r[5], nghe: r[6], lop: r[7], gv: r[8],
    hp: money_(r[9]), giam: money_(r[10]), tl: money_(r[11]), phai: money_(r[12]), da: money_(r[13]), con: money_(r[14]),
    ttl: lopSt[r[7].trim()] || r[15], ct: r[16], nam: r[17], note: r[18], tths: r[19], off: isOff_(r[19]), gt: r[20], dc: r[21] };
}
var LOG_TAB = '🔁 Nhật ký học sinh', LOG_HEAD = ['Lúc', 'Tài khoản', 'Họ tên', 'Việc', 'Từ', 'Sang', 'Phải thu trước', 'Phải thu sau', 'Đã thu', 'Dòng DS HS', 'Người sửa', 'Lớp'];
function hsLog_(make) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(LOG_TAB);
  if (!sh && make) {
    sh = ss.insertSheet(LOG_TAB, ss.getNumSheets());
    sh.getRange(1, 1, 1, LOG_HEAD.length).setValues([LOG_HEAD]).setFontWeight('bold').setBackground('#FFDF5A'); sh.setFrozenRows(1);
  }
  if (sh && make && !sh.getRange(1, 11, 1, 1).getDisplayValues()[0][0]) sh.getRange(1, 11, 1, 2).setValues([LOG_HEAD.slice(10)]).setFontWeight('bold').setBackground('#FFDF5A');   /* tab tạo trước khi có 2 cột cuối */
  return sh;
}
/* tài khoản Văn phòng dùng chung cho nhiều người: mỗi lần sửa phải có tên trong DS VP (SETTING cột J). Trả về { ten } hoặc { error }; tài khoản Tổng không cần */
function nguoiSua_(d, ss) {
  if (CENTER_ROLES[clean_(d.gv, 60)] === 'admin') return { ten: 'Tổng' };
  var n = String(d.ns || d.nhap || '').trim();
  if (!n || !rowsOf_(ss, 'SETTING', 10, 2).some(function (r) { return r[9].trim() === n; })) return { error: 'Chưa chọn tên người sửa. Nếu chưa thấy ô chọn tên, tải lại trang rồi thử lại nhé.' };
  return { ten: clean_(d.nsTen || d.nhapTen || n, 40) };
}
/* 🔔 chuông Dashboard: các lần tài khoản Văn phòng sửa / nhập thông tin học sinh trong 14 ngày, mới nhất trước */
function hsBao_() {
  var sh = hsLog_(false), n = sh ? sh.getLastRow() - 1 : 0; if (n < 1) return [];
  var k = Math.min(n, 300), at0 = n - k + 2, from = Utilities.formatDate(new Date(+new Date() - 14 * 864e5), TZ, 'yyyy-MM-dd'), lopTen = function (x) { x = String(x); return dsLop_(x) || x; };
  return sh.getRange(at0, 1, k, 12).getValues().map(function (r, i) {
    var cl = /^(Chuyển lớp|Lên cấp độ mới)$/.test(r[3]);
    return { id: at0 + i, at: r[0] instanceof Date ? Utilities.formatDate(r[0], TZ, 'yyyy-MM-dd HH:mm') : String(r[0]), tk: r[1], ten: String(r[2]), viec: String(r[3]), tu: cl ? lopTen(r[4]) : String(r[4]), sang: cl ? lopTen(r[5]) : String(r[5]), ng: String(r[10] || ''), lop: r[11] ? lopTen(r[11]) : '' };
  }).filter(function (x) { return x.tk === 'Văn phòng' && x.at.slice(0, 10) >= from; }).reverse().slice(0, 60);
}
function hsAdmin_(d) { var err = auth_(d); if (err) return err; return CENTER_ROLES[clean_(d.gv, 60)] === 'admin' ? '' : 'Chỉ tài khoản Tổng dùng được phần này.'; }
/* DS HS có thể vừa được sắp xếp lại: dòng phải đúng tên + lớp, không thì tìm lại; không chắc chắn 1 dòng thì không ghi */
function hsFind_(sh, d) {
  var ten = String(d.ten || '').trim(), lop = String(d.lop || '').trim(), n = sh.getLastRow() - 1; if (!ten || !lop || n < 1) return 0;
  var a = sh.getRange(2, 3, n, 6).getDisplayValues(), ok = function (r) { return r[0].trim() === ten && r[5].trim() === lop; };
  var i = Math.floor(+d.row || 0) - 2; if (i >= 0 && i < n && ok(a[i])) return i + 2;
  var hit = []; a.forEach(function (r, j) { if (ok(r)) hit.push(j + 2); });
  return hit.length === 1 ? hit[0] : 0;
}
function hsWrite_(d, viec, fn) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.openById(DSHS_ID), sh = ss.getSheetByName('DS HS'), row = hsFind_(sh, d);
    if (!row) return { ok: false, error: 'Danh sách học sinh vừa thay đổi. Tải lại trang rồi thử lại nhé.' };
    var ng = nguoiSua_(d, ss); if (ng.error) return { ok: false, error: ng.error };
    var st = lopStatus_(ss), get = function () { return hsRow_(sh.getRange(row, 1, 1, 22).getDisplayValues()[0], row, st); };
    var log = hsLog_(true), old = get(), w = fn(sh, row, old, st);
    if (w.error || w.ask) return { ok: false, error: w.error, ask: w.ask };
    if (w.row) row = w.row;   /* lên cấp độ mới: trả về dòng vừa thêm */
    SpreadsheetApp.flush();
    var now = get();
    log.appendRow([Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), clean_(d.gv, 60), clean_(old.ten, 120), viec, w.from, w.to, old.phai, now.phai, now.da, row, ng.ten, now.lop]);
    CacheService.getScriptCache().removeAll(['roster2', 'classes']);
    return { ok: true, hs: now, old: { phai: old.phai, con: old.con }, note: w.note || '', fee: feeOf_(ss, now.ten) };
  } finally { lock.releaseLock(); }
}
/* công thức "Đã thu": tiền của lớp đang học + tiền đã đóng ở các lớp trước khi chuyển */
function paidFormula_(cur, row, from, to) {
  var prev = [], m, re = /'KHOAN THU'!D:D\s*[;,]\s*"((?:[^"]|"")*)"/g;
  while ((m = re.exec(cur))) prev.push(m[1].replace(/""/g, '"'));
  prev = prev.concat([from]).filter(function (x, i, a) { return x && x !== to && a.indexOf(x) === i; });
  var one = function (crit) { return "SUMIFS('KHOAN THU'!F:F;'KHOAN THU'!C:C;C" + row + ";'KHOAN THU'!D:D;" + crit + ')'; };
  return '=' + [one('H' + row)].concat(prev.map(function (x) { return one('"' + x.replace(/"/g, '""') + '"'); })).join('+');
}
function hsMove_(d) {
  var to = String(d.to || '').trim();
  return hsWrite_(d, 'Chuyển lớp', function (sh, row, old, st) {
    var from = old.lop.trim();
    if (old.off) return { error: 'Bé đang nghỉ học. Bấm Học lại trước khi chuyển lớp.' };
    if (!to || to === from) return { error: 'Chưa chọn lớp mới.' };
    if (String(st[to] || '').toUpperCase() !== 'NOT') return { error: 'Lớp mới không còn mở trong DS CHUONG TRINH.' };
    var a = sh.getRange(2, 3, sh.getLastRow() - 1, 6).getDisplayValues(), me = vnKey_(old.ten);
    if (a.some(function (r) { return r[5].trim() === to && vnKey_(r[0]) === me; })) return { error: 'Bé đã có tên trong lớp này rồi.' };
    var paid = sh.getRange(row, 14).getFormula();
    if (/KHOAN THU/.test(paid)) sh.getRange(row, 14).setFormula(paidFormula_(paid, row, from, to));
    sh.getRange(row, 8).setValue(to);
    /* cột tra theo lớp (giáo viên, tình trạng, chương trình) đang trống hoặc gõ tay thì đặt lại công thức cho khỏi còn thông tin lớp cũ */
    [[9, 9], [16, 10], [17, 2]].forEach(function (c) {
      var r = sh.getRange(row, c[0]); if (!r.getFormula()) r.setFormula("=IFERROR(VLOOKUP(H" + row + ";'DS CHUONG TRINH'!A:K;" + c[1] + ';0);"")');
    });
    try { var che = cheMap_()[clean_(old.ten, 120) + '|' + clean_(from, 80)]; if (che) cheAdd_(clean_(d.gv, 60), clean_(old.ten, 120), to, che); } catch (e) {}   /* đang thu theo tháng thì sang lớp mới vẫn thu theo tháng */
    return { from: from, to: to };
  });
}
/* Lý do nghỉ học: mỗi lần cho nghỉ ghi 1 dòng ở tab riêng của file kết quả, dòng dưới cùng của bé trong lớp đó là lý do đang hiện trên web */
var NGHI_TAB = '⏸️ Lý do nghỉ học', NGHI_HEAD = ['Lúc', 'Tài khoản', 'Họ tên', 'Mã lớp', 'Lý do'];
function nghiKey_(ten, lop) { return clean_(ten, 120) + '|' + clean_(lop, 80); }
function nghiMap_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(NGHI_TAB), n = sh ? sh.getLastRow() - 1 : 0, m = {};
  (n > 0 ? sh.getRange(2, 1, n, 5).getDisplayValues() : []).forEach(function (r) { m[r[2] + '|' + r[3]] = { d: r[0].slice(0, 10), t: r[4] }; });
  return m;
}
function nghiAdd_(gv, ten, lop, ly) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(NGHI_TAB);
  if (!sh) {
    sh = ss.insertSheet(NGHI_TAB, ss.getNumSheets());
    sh.getRange(1, 1, 1, NGHI_HEAD.length).setValues([NGHI_HEAD]).setFontWeight('bold').setBackground('#FFDF5A'); sh.setFrozenRows(1);
  }
  sh.appendRow([Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), gv, clean_(ten, 120), clean_(lop, 80), ly]);
}
function hsOff_(d) {
  var off = !!d.off, ly = clean_(d.ly, 200);
  if (off && !ly) return { ok: false, error: 'Cần nhập lý do nghỉ học. Nếu chưa thấy ô nhập lý do, tải lại trang rồi thử lại nhé.' };
  return hsWrite_(d, off ? 'Nghỉ học' : 'Học lại', function (sh, row, old) {
    if (old.off === off) return { error: off ? 'Bé đã được ghi nghỉ học rồi.' : 'Bé đang học rồi.' };
    if (off) nghiAdd_(clean_(d.gv, 60), old.ten, old.lop, ly);
    sh.getRange(row, 20).setValue(off ? 'Nghĩ' : 'Học');   /* đúng 2 chữ trong danh sách chọn của cột T */
    return { from: old.tths || 'Học', to: off ? 'Nghĩ · ' + ly : 'Học' };
  });
}
/* ===== Học phí & sách trong trang chi tiết bé (tài khoản "Tổng" và "Văn phòng") =====
   hs_pay: thêm 1 dòng vào KHOAN THU (A ngày, B người nộp, C tên bé đúng như DS HS, D mã lớp, E phải thu, F đã thu, G số HĐ, H địa chỉ, cột "Người nhập");
           cột "Đã thu / Còn lại" của DS HS tự cộng theo tên + mã lớp.
   hs_fee: sửa học phí, giảm giá, tiền sách của khoá đang học; để trống = lấy lại công thức theo lớp.
   hs_up:  lên cấp độ mới = thêm 1 dòng DS HS cho lớp mới; học phí, giảm giá, tiền sách lấy theo DS CHUONG TRINH. Dòng khoá cũ giữ nguyên. */
function feeFormula_(row) {
  var look = function (rng, c) { return '=IFERROR(VLOOKUP(H' + row + ";'DS CHUONG TRINH'!" + rng + ';' + c + ';0);"")'; }, CT = "'DS CHUONG TRINH'!";
  return {
    9: look('A:K', 9), 10: look('A:K', 5), 12: look('A:K', 4), 16: look('A:K', 10), 17: look('A:K', 2),
    11: '=IFERROR(SUMIFS(' + CT + 'F:F;' + CT + 'A:A;H' + row + ';' + CT + 'G:G;"<="&B' + row + ';' + CT + 'H:H;">="&B' + row + ');0)',
    13: '=J' + row + '-K' + row + '+L' + row, 15: '=M' + row + '-N' + row,
    14: "=SUMIFS('KHOAN THU'!F:F;'KHOAN THU'!C:C;C" + row + ";'KHOAN THU'!D:D;H" + row + ')'
  };
}
/* cột "Người nhập" của KHOAN THU: tìm theo tiêu đề; chưa có thì tạo từ cột P trở đi (I–O là ô tìm tên và công thức có sẵn) */
var THU_WHO = 'Người nhập';
function thuWho_(sh, make) {
  var h = sh.getRange(1, 9, 1, 18).getDisplayValues()[0], i = h.map(function (x) { return x.trim(); }).indexOf(THU_WHO);
  if (i >= 0) return i + 9;
  if (!make) return 0;
  for (i = 7; i < h.length && h[i].trim(); i++);
  sh.getRange(1, i + 9).setValue(THU_WHO); return i + 9;
}
function thuRows_(ss) { return rowsOf_(ss, 'KHOAN THU', 8, 2); }
function feeOf_(ss, ten) {
  var next = 0, pays = [], dc = '', sh = ss.getSheetByName('KHOAN THU'), rows = thuRows_(ss), wc = sh && rows.length ? thuWho_(sh, false) : 0; ten = String(ten).trim();
  var who = wc ? sh.getRange(2, wc, rows.length, 1).getDisplayValues() : [];
  rows.forEach(function (r, i) {
    if (/^\d{1,6}$/.test(r[6].trim())) next = Math.max(next, +r[6]);
    if (r[2].trim() !== ten) return;
    pays.push({ ngay: dmy_(r[0]), nguoi: r[1], lop: r[3], phai: money_(r[4]), da: money_(r[5]), hd: r[6], nhap: who[i] ? who[i][0] : '' }); if (r[7]) dc = r[7];
  });
  return { pays: pays.reverse(), hd: next + 1, dc: dc };
}
function lastFilled_(rows, cols) { for (var i = rows.length - 1; i >= 0; i--) if (cols.some(function (c) { return String(rows[i][c]).trim() !== ''; })) return i + 2; return 1; }
function amount_(v) { return /^\d{1,9}$/.test(String(v == null ? '' : v).trim()) ? +v : NaN; }
function day_(s) { var m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})$/); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; }
function vnd_(n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '.') + ' đ'; }
function hsPay_(d) {
  return hsWrite_(d, 'Thu tiền', function (sh, row, old) {
    var tien = amount_(d.tien), ngay = day_(d.ngay), hd = String(d.hd == null ? '' : d.hd).trim(), lop = old.lop.trim();
    if (!(tien > 0) || tien > 50000000) return { error: 'Số tiền chưa đúng.' };
    if (!ngay || String(d.ngay) > ymd_(new Date())) return { error: 'Ngày thu chưa đúng.' };
    if (hd && !/^\d{1,6}$/.test(hd)) return { error: 'Số hoá đơn chỉ gồm chữ số.' };
    var ss = sh.getParent(), nhap = String(d.nhap || '').trim(), nhapTen = clean_(d.nhapTen || nhap, 40);   /* nhap: tên gốc ở SETTING để kiểm tra; nhapTen: tên hiển thị (office/ten-vp.js) */
    if (!rowsOf_(ss, 'SETTING', 10, 2).some(function (r) { return r[9].trim() && r[9].trim() === nhap; })) return { error: 'Chưa chọn người nhập hoá đơn.' };
    var th = ss.getSheetByName('KHOAN THU'), rows = thuRows_(ss), ten = old.ten.trim();
    if (!d.force) {
      var q = [];
      /* bấm 2 lần, hoặc đã nhập tay trong file rồi: hỏi lại trước khi ghi */
      if (rows.some(function (r) { return r[2].trim() === ten && r[3].trim() === lop && money_(r[5]) === tien && dmy_(r[0]) === d.ngay; }))
        q.push('Ngày này bé đã có khoản thu ' + vnd_(tien) + ' rồi.');
      var same = hd ? rows.filter(function (r) { return r[6].trim() === hd; }) : [];
      if (same.length) q.push('Số HĐ ' + hd + ' đã dùng cho ' + same.map(function (r) { return r[2].trim() || r[3]; }).join(', ') + '.');
      if (tien > old.con) q.push('Số tiền nhiều hơn số còn lại (' + vnd_(Math.max(0, old.con)) + ').');
      if (q.length) return { ask: q.join(' ') + ' Vẫn ghi?' };
    }
    var at = lastFilled_(rows, [0, 1, 2, 3, 4, 5, 6, 7]) + 1;
    if (at > 2) th.getRange(at - 1, 1, 1, 8).copyTo(th.getRange(at, 1, 1, 8), SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
    th.getRange(at, 1, 1, 8).setValues([[ngay, clean_(d.nguoi, 80), sh.getRange(row, 3).getValue(), sh.getRange(row, 8).getValue(), Math.max(0, old.con), tien, hd ? +hd : '', clean_(d.dc, 200)]]);
    th.getRange(at, thuWho_(th, true)).setValue(nhapTen);
    var N = sh.getRange(row, 14), O = sh.getRange(row, 15), F = feeFormula_(row), hand = !N.getFormula() && String(N.getValue()) !== '';
    if (!N.getFormula() && !hand) N.setFormula(F[14]);
    if (!O.getFormula() && String(O.getValue()) === '') O.setFormula(F[15]);
    return { from: '', to: vnd_(tien) + (hd ? ' · HĐ ' + hd : '') + ' · KHOAN THU dòng ' + at + ' · ' + nhapTen + ' nhập', note: hand ? 'Cột Đã thu của bé trong DS HS đang gõ tay nên không tự cộng.' : '' };
  });
}
/* ===== Tab 💰 Thu Học Phí (Office, Dashboard): bé nào còn phải thu thì web tự lọc từ center_, ở đây chỉ trả thêm
   ngày khai giảng của từng lớp (buổi [1] trên Lịch dạy, dò 5 tháng trước đến tháng sau), lần nhắc gần nhất và số hoá đơn kế tiếp ===== */
var NHAC_TAB = '🔔 Nhắc học phí', NHAC_HEAD = ['Lúc', 'Tài khoản', 'Họ tên', 'Mã lớp', 'Số tiền còn lại'];
function thuStaff_(d) { var err = auth_(d); if (err) return err; return CENTER_ROLES[clean_(d.gv, 60)] ? '' : 'Tài khoản này không xem được dữ liệu trung tâm.'; }
function khaiGiang_() {
  var cache = CacheService.getScriptCache(), hit = cache.get('khaigiang'); if (hit) return JSON.parse(hit);
  var book = SpreadsheetApp.openById(SCHED_ID), now = ymd_(new Date()), y0 = +now.slice(0, 4), m0 = +now.slice(5, 7), map = {};
  for (var k = -5; k <= 1; k++) {
    var t = y0 * 12 + m0 - 1 + k, y = Math.floor(t / 12), m = t % 12 + 1, name = typeof lichTabName_ === 'function' ? lichTabName_(y, m) : y === y0 ? 'THANG ' + m : '';
    var sh = name && book.getSheetByName(name); if (sh) parseSchedule_(sh.getDataRange().getDisplayValues(), y, m, map);
  }
  var out = Object.keys(map).filter(function (x) { return map[x].d0; }).map(function (x) { var o = map[x]; return { lop: o.lop, d: ymd_(o.d1 || o.d0), som: o.d1 ? 0 : 1 }; });   /* som: lớp đã học từ trước khoảng đang dò */
  try { cache.put('khaigiang', JSON.stringify(out), 3600); } catch (e) {}
  return out;
}
function thuHp_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(NHAC_TAB), n = sh ? sh.getLastRow() - 1 : 0, nhac = {};
  (n > 0 ? sh.getRange(2, 1, n, 4).getDisplayValues() : []).forEach(function (r) { nhac[r[2] + '|' + r[3]] = r[0].slice(0, 10); });
  return { ok: true, nay: ymd_(new Date()), kg: khaiGiang_(), nhac: nhac, che: cheMap_(), hd: feeOf_(SpreadsheetApp.openById(DSHS_ID), '\u0000').hd };
}
/* Chế độ thu của từng bé trong từng lớp: thu toàn bộ (mặc định) hoặc thu theo tháng, chia n kỳ, kỳ đầu ngày `tu`, các kỳ sau cùng ngày mỗi tháng.
   Mỗi lần đổi ghi thêm 1 dòng, dòng dưới cùng là chế độ đang dùng. Số tiền từng kỳ do web tính từ số phải thu và đã thu của bé. */
var CHE_TAB = '📆 Chế độ thu học phí', CHE_HEAD = ['Lúc', 'Tài khoản', 'Họ tên', 'Mã lớp', 'Chế độ', 'Số kỳ', 'Kỳ đầu'];
function cheMap_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(CHE_TAB), n = sh ? sh.getLastRow() - 1 : 0, m = {};
  (n > 0 ? sh.getRange(2, 1, n, 7).getDisplayValues() : []).forEach(function (r) { var k = r[2] + '|' + r[3]; if (/tháng/.test(r[4])) m[k] = { n: +r[5], tu: r[6] }; else delete m[k]; });
  return m;
}
function cheAdd_(gv, ten, lop, che) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(CHE_TAB);
  if (!sh) {
    sh = ss.insertSheet(CHE_TAB, ss.getNumSheets());
    sh.getRange(1, 1, 1, CHE_HEAD.length).setValues([CHE_HEAD]).setFontWeight('bold').setBackground('#FFDF5A'); sh.setFrozenRows(1); sh.getRange('A:A').setNumberFormat('@'); sh.getRange('G:G').setNumberFormat('@');
  }
  sh.appendRow([Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), gv, ten, lop, che ? 'Thu theo tháng' : 'Thu toàn bộ', che ? che.n : '', che ? che.tu : '']);
}
function hsMode_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var ten = clean_(d.ten, 120), lop = clean_(d.lop, 80), n = +d.n, che = d.che === 'thang' ? { n: n, tu: String(d.tu || '') } : null;
  if (!ten || !lop) return { ok: false, error: 'Thiếu tên hoặc lớp.' };
  if (che && !(n >= 2 && n <= 12 && n % 1 === 0)) return { ok: false, error: 'Số tháng từ 2 đến 12.' };
  if (che && !day_(che.tu)) return { ok: false, error: 'Ngày thu kỳ đầu chưa đúng.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ng = nguoiSua_(d, SpreadsheetApp.openById(DSHS_ID)); if (ng.error) return { ok: false, error: ng.error };
    var cu = cheMap_()[ten + '|' + lop], chu = function (c) { return c ? 'Thu theo tháng, ' + c.n + ' kỳ từ ' + c.tu : 'Thu toàn bộ'; };
    cheAdd_(clean_(d.gv, 60), ten, lop, che);
    hsLog_(true).appendRow([Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), clean_(d.gv, 60), ten, 'Chế độ thu', chu(cu), chu(che), '', '', '', '', ng.ten, lop]);
    return { ok: true, che: che };
  } finally { lock.releaseLock(); }
}
function hsNhac_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var ten = clean_(d.ten, 120), lop = clean_(d.lop, 80); if (!ten || !lop) return { ok: false, error: 'Thiếu tên hoặc lớp.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(NHAC_TAB);
    if (!sh) {
      sh = ss.insertSheet(NHAC_TAB, ss.getNumSheets());
      sh.getRange(1, 1, 1, NHAC_HEAD.length).setValues([NHAC_HEAD]).setFontWeight('bold').setBackground('#FFDF5A'); sh.setFrozenRows(1); sh.getRange('A:A').setNumberFormat('@');
    }
    sh.appendRow([Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), clean_(d.gv, 60), ten, lop, amount_(d.tien) || '']);
    return { ok: true, at: ymd_(new Date()) };
  } finally { lock.releaseLock(); }
}
function hsFee_(d) {
  return hsWrite_(d, 'Sửa học phí - sách', function (sh, row, old) {
    var F = feeFormula_(row), done = [], bad = '';
    [['hp', 10, 'Học phí'], ['giam', 11, 'Giảm giá'], ['tl', 12, 'Sách']].forEach(function (c) {
      if (d[c[0]] === undefined || d[c[0]] === null) return;
      var v = String(d[c[0]]).trim(), n = amount_(v); if (v !== '' && !(n >= 0 && n <= 50000000)) { bad = c[2] + ' chưa đúng.'; return; }
      done.push([c, v === '' ? null : n]);
    });
    if (bad) return { error: bad };
    if (!done.length) return { error: 'Chưa có gì thay đổi.' };
    done.forEach(function (x) { var r = sh.getRange(row, x[0][1]); if (x[1] === null) r.setFormula(F[x[0][1]]); else r.setValue(x[1]); });
    [13, 15].forEach(function (c) { var r = sh.getRange(row, c); if (!r.getFormula()) r.setFormula(F[c]); });
    return { from: done.map(function (x) { return x[0][2] + ' ' + vnd_(old[x[0][0]]); }).join(', '), to: done.map(function (x) { return x[0][2] + ' ' + (x[1] === null ? 'theo lớp' : vnd_(x[1])); }).join(', ') };
  });
}
function hsUp_(d) {
  var to = String(d.to || '').trim();
  return hsWrite_(d, 'Lên cấp độ mới', function (sh, row, old, st) {
    var from = old.lop.trim(), dk = day_(d.ngay);
    if (old.off) return { error: 'Bé đang nghỉ học. Bấm Học lại trước khi lên cấp độ mới.' };
    if (!to || to === from) return { error: 'Chưa chọn lớp mới.' };
    if (!dk) return { error: 'Ngày đăng ký chưa đúng.' };
    if (String(st[to] || '').toUpperCase() !== 'NOT') return { error: 'Lớp mới không còn mở trong DS CHUONG TRINH.' };
    var all = sh.getRange(2, 1, sh.getLastRow() - 1, 8).getDisplayValues(), me = vnKey_(old.ten);
    if (all.some(function (r) { return r[7].trim() === to && vnKey_(r[2]) === me; })) return { error: 'Bé đã có tên trong lớp này rồi.' };
    return { from: from, to: to, row: hsAppend_(sh, row, lastFilled_(all, [2, 7]), to, dk) };
  });
}
/* thêm 1 dòng DS HS cho bé ở dòng `row` vào lớp `to`, ngay dưới dòng `last` (các dòng dưới cùng chỉ có công thức chờ sẵn, không tính là có bé) */
function hsAppend_(sh, row, last, to, dk) {
  var at = last + 1, W = 22;
  if (at > sh.getMaxRows()) sh.insertRowAfter(last);
  [SpreadsheetApp.CopyPasteType.PASTE_FORMAT, SpreadsheetApp.CopyPasteType.PASTE_DATA_VALIDATION].forEach(function (t) { sh.getRange(last, 1, 1, W).copyTo(sh.getRange(at, 1, 1, W), t, false); });
  [[3, 5], [21, 2]].forEach(function (c) { sh.getRange(row, c[0], 1, c[1]).copyTo(sh.getRange(at, c[0], 1, c[1]), SpreadsheetApp.CopyPasteType.PASTE_VALUES, false); });   /* chép nguyên giá trị để SĐT không mất số 0 */
  sh.getRange(at, 2).setValue(dk); sh.getRange(at, 8).setValue(to);
  var F = feeFormula_(at); Object.keys(F).forEach(function (c) { sh.getRange(at, +c).setFormula(F[c]); });
  return at;
}
/* ===== Danh sách lớp: Kết khoá / Mở lại, Lên cấp độ mới cho cả lớp (chỉ tài khoản "Tổng") =====
   lop_end: đổi cột J (TINH TRẠNG) của DS CHUONG TRINH thành DONE hoặc NOT.
   lop_up:  tạo lớp mới trong DS CHUONG TRINH (nếu chưa có), thêm 1 dòng DS HS cho từng bé được chọn, rồi mới đổi lớp cũ thành DONE.
            Kiểm tra hết trước khi ghi; bé đã có trong lớp mới thì bỏ qua, nên bấm lại sau khi mất mạng không bị trùng. */
function lopWrite_(d, fn) {
  var err = hsAdmin_(d); if (err) return { ok: false, error: err };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.openById(DSHS_ID), sh = ss.getSheetByName('DS CHUONG TRINH'), id = String(d.id || '').trim();
    var rows = sh.getRange(2, 1, sh.getLastRow() - 1, 11).getDisplayValues(), hit = [];
    rows.forEach(function (r, i) { if (id && r[0].trim() === id) hit.push(i + 2); });
    if (hit.length !== 1) return { ok: false, error: hit.length ? 'Mã lớp này bị trùng trong DS CHUONG TRINH, cần sửa trong file trước.' : 'Danh sách lớp vừa thay đổi. Tải lại trang rồi thử lại nhé.' };
    var log = hsLog_(true), w = fn(ss, sh, hit[0], rows, id); if (w.error) return { ok: false, error: w.error };
    SpreadsheetApp.flush();
    log.appendRow([Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), clean_(d.gv, 60), 'Lớp ' + id, w.viec, w.from, w.to, '', '', '', hit[0]]);
    CacheService.getScriptCache().removeAll(['roster2', 'classes']);
    w.ok = true; return w;
  } finally { lock.releaseLock(); }
}
function lopEnd_(d) {
  var tt = d.done ? 'DONE' : 'NOT';
  return lopWrite_(d, function (ss, sh, row, rows) {
    var cu = rows[row - 2][9].trim().toUpperCase(); if (cu === tt) return { error: d.done ? 'Lớp này đã kết khoá rồi.' : 'Lớp này đang mở rồi.' };
    sh.getRange(row, 10).setValue(tt);
    return { viec: d.done ? 'Kết khoá' : 'Mở lại lớp', from: cu, to: tt };
  });
}
function lopUp_(d) {
  return lopWrite_(d, function (ss, sh, row, rows, id) {
    var ct = String(d.ct || '').trim(), gv = String(d.cogiao || '').trim(), so = String(d.so || '').trim().toUpperCase(), to = ct + '-' + gv + '-' + so, dk = day_(d.ngay), d1 = d.d1 ? day_(d.d1) : '', d2 = d.d2 ? day_(d.d2) : '';
    var st = rowsOf_(ss, 'SETTING', 7, 2), has = function (c, v) { return v && st.some(function (r) { return r[c].trim() === v; }); };
    if (!has(0, ct)) return { error: 'Chưa chọn chương trình mới.' };
    if (!has(6, gv)) return { error: 'Chưa chọn giáo viên.' };
    if (!/^[A-D]\d{1,3}$/.test(so)) return { error: 'Tên lớp phải gồm 1 chữ A–D và số, ví dụ B56.' };
    if (!dk) return { error: 'Ngày đăng ký chưa đúng.' };
    if (d1 === null || d2 === null || (d1 && d2 && d2 <= d1)) return { error: 'Ngày học chưa đúng.' };
    if (to === id) return { error: 'Lớp mới đang trùng với lớp cũ.' };
    var co = rows.filter(function (r) { return r[0].trim() === to; });
    if (co.length > 1 || (co[0] && co[0][9].trim().toUpperCase() !== 'NOT')) return { error: 'Lớp ' + to + ' đã có và đã kết khoá. Chọn tên lớp khác nhé.' };
    /* kiểm tra từng bé trước khi ghi bất cứ gì */
    var hs = ss.getSheetByName('DS HS'), all = hs.getRange(2, 1, hs.getLastRow() - 1, 20).getDisplayValues(), list = Array.isArray(d.hs) ? d.hs.slice(0, 60) : [], add = [], skip = 0, bad = '';
    if (!list.length) return { error: 'Chưa chọn bé nào.' };
    list.forEach(function (x) {
      var r = hsFind_(hs, { ten: x.ten, lop: id, row: x.row }); if (!r || isOff_(all[r - 2][19])) { bad = bad || String(x.ten); return; }
      var me = vnKey_(all[r - 2][2]);
      if (add.indexOf(r) >= 0) return;
      if (all.some(function (y) { return y[7].trim() === to && vnKey_(y[2]) === me; })) skip++; else add.push(r);
    });
    if (bad) return { error: 'Thông tin của bé ' + bad + ' vừa thay đổi. Tải lại trang rồi thử lại nhé.' };
    if (!co.length) {
      var last = 1; rows.forEach(function (r, i) { var b = r[1].trim(); if (b && b !== '-') last = i + 2; });   /* dòng cuối file là dòng gạch "-" */
      var at = last + 1; if (at > sh.getMaxRows()) sh.insertRowAfter(last); else if (rows[at - 2] && rows[at - 2][1].trim()) sh.insertRowBefore(at);
      /* A và O là công thức mảng tự tràn xuống: không ghi vào 2 cột này */
      [SpreadsheetApp.CopyPasteType.PASTE_FORMAT, SpreadsheetApp.CopyPasteType.PASTE_DATA_VALIDATION].forEach(function (t) { sh.getRange(last, 2, 1, 13).copyTo(sh.getRange(at, 2, 1, 13), t, false); });
      var look = function (c) { return '=IFERROR(VLOOKUP(B' + at + ';SETTING!A:E;' + c + ';0);"")'; };
      sh.getRange(at, 2).setValue(ct); sh.getRange(at, 3).setFormula(look(3)); sh.getRange(at, 4).setFormula(look(5)); sh.getRange(at, 5).setFormula(look(4));
      sh.getRange(at, 9, 1, 5).setValues([[gv, 'NOT', so, d1, d2]]);
      sh.getRange(at, 14).setFormula('=IF(M' + at + '="";"";M' + at + '+(C' + at + '-2)/2*7)');
      SpreadsheetApp.flush();
      if (sh.getRange(at, 1).getDisplayValue().trim() !== to) { sh.getRange(at, 2, 1, 13).clearContent(); return { error: 'Chưa tạo được lớp mới trong DS CHUONG TRINH, chưa có gì thay đổi.' }; }
    }
    var end = lastFilled_(all, [2, 7]); add.forEach(function (r) { end = hsAppend_(hs, r, end, to, dk); });
    if (d.done) sh.getRange(row, 10).setValue('DONE');
    return { viec: 'Lên cấp độ mới (cả lớp)', from: id, to: to + ' · ' + add.length + ' bé' + (d.done ? ' · lớp cũ DONE' : ''), moi: to, n: add.length, skip: skip, tao: !co.length };
  });
}
/* bài tập + phiếu nhận xét của 1 bé, gồm cả các lớp trước (khớp theo họ tên) */
function hsCard_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  if (!CENTER_ROLES[clean_(d.gv, 60)]) return { ok: false, error: 'Tài khoản này không xem được dữ liệu trung tâm.' };
  var full = titleVi_(String(d.ten || '').replace(/\([^)]*\)/g, '').trim()), me = vnKey_(full), lop = dsLop_(d.lop || '');
  if (!me || !lop) return { ok: false, error: 'Thiếu tên hoặc lớp.' };
  var since = /^\d{4}-\d{2}-\d{2}$/.test(d.dk || '') ? d.dk : '', log = hsLog_(false), n = log ? log.getLastRow() - 1 : 0;
  (n > 0 ? log.getRange(2, 1, n, 6).getDisplayValues() : []).forEach(function (r) {
    var t = String(r[0]).slice(0, 10); if (r[3] === 'Chuyển lớp' && r[5] === String(d.lop).trim() && vnKey_(r[2].replace(/\([^)]*\)/g, '')) === me && t > since) since = t;
  });
  var mine = [], other = {}, hw = [];
  var ex = null; try { ex = examBook_(false); } catch (e) {}
  weekRows_().concat(ex ? weekRows_(ex) : []).forEach(function (r) {
    if (fbKey_(r[C.cls]) === fbKey_(lop)) mine.push(r);   /* GRF STARTERS C43 và STARTERS C43 là 2 khoá khác nhau */
    else if (vnKey_(r[C.name]) === me) { var k = String(r[C.cls]).split('·')[0].trim() || '?'; (other[k] = other[k] || []).push(r); }
  });
  var take = function (rows, l, roster, miss) {
    var o = resultsOf_(rows, [{ lop: l }], function () { return roster; }, true)[l], i = -1;
    o.s.forEach(function (x, j) { if (i < 0 && vnKey_(x[0]) === me) i = j; });
    o.d.forEach(function (x) {
      var v = x.m[i];
      if (v) hw.push({ t: x.t, lop: l, at: v[3] || x.at, f: v[0], b: v[1], n: v[2] });
      else if (miss && x.at && ymd_(x.at) >= since) hw.push({ t: x.t, lop: l, at: x.at });   /* bài giao trước khi bé vào lớp thì không tính là chưa nộp */
    });
  };
  var ro = []; try { ro = rosterOf_(lop); } catch (e) {}
  take(mine, lop, ro, true);
  Object.keys(other).forEach(function (l) { take(other[l], l, [], false); });
  hw.sort(function (a, b) { return b.at - a.at; });
  var pnx = [], fb = '', fee = null;
  try { fee = feeOf_(SpreadsheetApp.openById(DSHS_ID), String(d.ten).trim()); } catch (e) {}
  try { pnx = histOf_(pnxRows_(pnxSheet_(SpreadsheetApp.getActiveSpreadsheet())), [full], '', '')[me] || []; } catch (e) {}
  try { fb = fbFind_(feedbackMap_(), lop); } catch (e) {}
  return { ok: true, lop: lop, hw: hw, pnx: pnx, fb: fb, fee: fee };
}

/* ===== Tính lương (Dashboard, mục 🔒 Tính lương): cùng cách tính với Peekaboo CRM =====
   Buổi dạy lấy từ file Lịch dạy (tab THANG n), đơn giá từ tab LUONG GV (từ 6 HS / dưới 6 HS, theo cấp độ),
   giáo viên chưa có trong LUONG GV và trợ giảng lấy đơn giá 1 buổi ở tab SETTING (cột G–H),
   cộng/trừ và sĩ số thực tế lấy từ CHAM_CONG_LOG.
   Bonus buổi TEST tự cộng: khoá 3 buổi test (8-16-24, 10-20-30) 200.000 đ, khoá 2 buổi test (15-30, 14-30) 300.000 đ;
   buổi nào đã nhập bonus trong CHAM_CONG_LOG thì lấy số đã nhập.
   Cần tài khoản "Tổng" / "Văn phòng" VÀ mã riêng (dòng "Doanh thu" trong tab "🔐 Tài khoản GV"); chỉ đọc, không ghi vào file nào. */
var LG_MIN = 6;
var LG_LV = [[/TINYKIDS|TYNIKIDS/, 'Tinykids'], [/SMARTKIDS/, 'Smartkids'], [/SUPERKIDS/, 'Superkids'], [/PRE\s*-?\s*STARTERS/, 'Pre-Starters'],
  [/STARTERS/, 'Starters'], [/MOVERS/, 'Movers'], [/FLYERS/, 'Flyers'], [/(^|[^A-Z])KET(?![A-Z])/, 'KET'], [/(^|[^A-Z])PET(?![A-Z])/, 'PET'], [/(^|[^A-Z])FCE(?![A-Z])/, 'FCE'], [/(^|[^A-Z])CAE(?![A-Z])/, 'CAE']];
var LG_PD = 'Phụ đạo', LG_ALL = 'Tất cả cấp độ', LG_KIDS = ['Tinykids', 'Smartkids', 'Superkids'];
function lgLevel_(s) { s = String(s).toUpperCase(); for (var i = 0; i < LG_LV.length; i++) if (LG_LV[i][0].test(s)) return LG_LV[i][1]; return LG_ALL; }
/* tên gọn để so khớp: "MS MINH NGUYỆT" = "MS NGUYỆT", "MS LÊ PHƯƠNG" = "MS PHƯƠNG", "Ms P.Anh" = "MS PHƯƠNG ANH" */
function lgName_(s) {
  s = String(s || '').toUpperCase().replace(/\s+/g, ' ').replace(/^[\s\-+]+|[\s\-+]+$/g, '');
  if (/\bTA$/.test(s)) return s;
  return s.replace(/P\.\s*ANH/, 'PHƯƠNG ANH').replace(/LÊ PHƯƠNG/, 'PHƯƠNG').replace(/MINH NGUYỆT/, 'NGUYỆT');
}
function lgMoney_(s) { var m = String(s == null ? '' : s).trim().match(/^([\d.,]+)\s*K$/i); return m ? Math.round(parseFloat(m[1].replace(',', '.')) * 1000) : money_(s); }
function lgTime_(v) { var m = String(v || '').match(/^\s*(\d{1,2})\s*[:hH]\s*(\d{2})?\s*$/); return m && +m[1] < 24 ? ('0' + m[1]).slice(-2) + ':' + (m[2] || '00') : ''; }
function lgAdd_(t, mins) { var n = +t.slice(0, 2) * 60 + +t.slice(3) + mins; return ('0' + Math.floor(n / 60)).slice(-2) + ':' + ('0' + n % 60).slice(-2); }
function lgKey_(s) { return String(s || '').toUpperCase().replace('TYNIKIDS', 'TINYKIDS').replace(/[^0-9A-ZÀ-Ỹ]/g, ''); }

/* 1 tab tháng của Lịch dạy → danh sách buổi trong đúng tháng đó */
function lgSessions_(values, year, month) {
  var head = values[0] || [], dates = values[1] || [], out = [], cur = ['', ''];
  for (var r = 2; r < values.length; r++) {
    var a = lgTime_(values[r][0]), b = lgTime_(values[r][1]);
    if (a || b) cur = [a || lgAdd_(b, -90), b || lgAdd_(a, 90)];
    for (var c = 2; c < values[r].length; c++) {
      var cell = String(values[r][c] || ''); if (!/\[|PHỤ ĐẠO|BỔ TRỢ/i.test(cell)) continue;
      var dm = String(dates[c] || '').match(/(\d+)\s*-\s*tháng\s*(\d+)/i); if (!dm || +dm[2] !== month) continue;
      var lines = cell.split('\n'), one = lines[0].trim(), rest = lines.slice(1).join(' ');
      var who = (rest || one).toUpperCase().match(/\bMS\.?\s*[^\s\-+\[]+(?:\s+[^\s\-+\[]+)*/), gv = who ? lgName_(who[0].replace(/\s*TEST.*$/, '')) : '';
      var ta = cell.toUpperCase().match(/([^\s\-+]+)\s+TA\s*$/);
      var sm = one.match(/^\s*(?:\[[^\]]*\]\s*)?(\d+)\s*(?:_|(?=\s[A-ZÀ-Ỹ]))/), nums = one.match(/\[(\d+)\]/g);
      var extra = /PHỤ ĐẠO|BỔ TRỢ/i.test(one);
      var lm = !extra && one.match(LEVEL_RE);
      out.push({ ngay: year + '-' + ('0' + month).slice(-2) + '-' + ('0' + dm[1]).slice(-2), thu: WD[String(head[c] || '').trim().toLowerCase()] || '',
        gio: cur[0] ? cur[0] + ' - ' + cur[1] : '', phong: String((values[r] || [])[c + 1] || '').trim(),
        lop: lm ? lm[1].toUpperCase().replace(/\s*-\s*/g, ' ').replace('TYNIKIDS', 'TINYKIDS').replace(/\s+/g, ' ').replace(/([A-D]) (\d)/, '$1$2') : (/BỔ TRỢ/i.test(one) ? one.replace(/\s+-\s.*$/, '') : one).replace(/\s*\[.*$/, '').trim(),
        cd: /PHỤ ĐẠO/i.test(one) ? LG_PD : lgLevel_(one), buoi: nums ? +nums[extra ? 0 : nums.length - 1].replace(/\D/g, '') : '', gv: gv, ta: ta ? ta[1] + ' TA' : '', hs: sm ? +sm[1] : 0, test: !extra && /\bTEST\b/i.test(cell), d15: /\[[^\]]*\b15\s*_?\s*(?:D|T|_)/i.test(one) });
    }
  }
  return out.sort(function (x, y) { return x.ngay < y.ngay ? -1 : x.ngay > y.ngay ? 1 : x.gio < y.gio ? -1 : x.gio > y.gio ? 1 : 0; });
}
/* các buổi TEST của từng lớp trong 1 tab (kể cả cột ngày của tháng kề bên): { khoá lớp: [số buổi] } */
function lgTests_(values, map) {
  for (var r = 2; r < values.length; r++) for (var c = 2; c < values[r].length; c++) {
    var cell = String(values[r][c] || ''); if (!/\bTEST\b/i.test(cell)) continue;
    var one = cell.split('\n')[0], m = one.match(LEVEL_RE), nums = one.match(/\[(\d+)\]/g); if (!m || !nums) continue;
    var k = lgKey_(m[1]), n = +nums[nums.length - 1].replace(/\D/g, ''); (map[k] = map[k] || []).push(n);
  }
  return map;
}
/* bonus 1 buổi TEST; ro = false: không đủ dữ liệu để biết khoá có mấy buổi test */
function lgTestBonus_(s, tests) {
  var n = +s.buoi || 0, prev = (tests[lgKey_(s.lop)] || []).filter(function (x) { return x < n; });
  var has = function (a, b) { return prev.some(function (x) { return x >= a && x <= b; }); };
  if (n >= 28) { /* buổi test cuối của khoá 30 buổi: xem buổi test trước là 14–16 hay 20 */
    if (has(18, 26) || has(8, 12)) return { tien: 200000, ro: true };
    if (has(13, 17) || s.d15) return { tien: 300000, ro: true };
    return { tien: 200000, ro: false };
  }
  if (n >= 13 && n <= 17) {
    if (has(6, 12)) return { tien: 200000, ro: true };
    if (n < 16 || s.d15) return { tien: 300000, ro: true };
    /* buổi 16: khoá 24 buổi là 8-16-24; từ Movers trở lên mà buổi 8 không test thì là buổi test giữa khoá 2 test */
    return LG_KIDS.concat(['Pre-Starters', 'Starters']).indexOf(s.cd) >= 0 ? { tien: 200000, ro: true } : { tien: 300000, ro: ['KET', 'PET', 'FCE', 'CAE'].indexOf(s.cd) >= 0 };
  }
  return { tien: 200000, ro: n > 0 };
}
/* bảng giá: { 'MS TRANG': { Smartkids: [200000, 190000], … } } */
function lgRates_(rows) {
  var m = {}, cur = '';
  rows.slice(1).forEach(function (r) {
    if (String(r[1] || '').trim()) { cur = lgName_(r[1]); m[cur] = m[cur] || {}; }
    var hi = lgMoney_(r[4]), lo = lgMoney_(r[5]); if (cur && r[3] && (hi || lo)) m[cur][String(r[3]).trim()] = [hi, lo || hi];
  });
  return m;
}
function lgRate_(rates, base, gv, cd, hs) {
  var g = rates[gv] || {}, p = g[cd] || g[LG_ALL], i = cd === LG_PD || hs >= LG_MIN ? 0 : 1; /* phụ đạo: giá cố định (cột Từ 6 HS), không tính sĩ số */
  /* Tinykids, Smartkids, Superkids cùng nhóm mầm non: thiếu dòng nào thì lấy dòng còn lại */
  if (!p && LG_KIDS.indexOf(cd) >= 0) p = LG_KIDS.map(function (k) { return g[k]; }).filter(Boolean)[0];
  return p ? { gia: p[i], ok: true } : { gia: base[gv] || 0, ok: false };
}
/* sessions: lgSessions_; log: dòng CHAM_CONG_LOG; base: đơn giá 1 buổi ở SETTING */
function lgCalc_(sessions, rates, base, log, tests) {
  var used = {}, by = {}, daTest = {};
  log.forEach(function (x, i) { x._i = i; });
  function person(name, vt) { return by[vt + name] || (by[vt + name] = { ten: name, vt: vt, n: 0, cham: 0, hi: 0, lo: 0, tiet: 0, bonus: 0, ct: 0, ds: [] }); }
  function put(o, x) { o.n++; if (x.cham) o.cham++; if (x.hs >= LG_MIN) o.hi++; else o.lo++; o.tiet += x.gia; o.bonus += x.bonus; o.ct += x.ct; o.ds.push(x); }
  sessions.forEach(function (s) {
    var k = lgKey_(s.lop), l = log.filter(function (x) {
      return !used[x._i] && x.ngay === s.ngay && String(x.buoi) === String(s.buoi || '?') && (lgKey_(x.lop) === k || lgKey_((String(x.lop).match(LEVEL_RE) || [])[1]) === k) && (s.gv === '' || lgName_(x.gv) === s.gv);
    }).sort(function (a, b) { var h = function (x) { return String(x.ca || '').slice(0, 2) === s.gio.slice(0, 2) ? 0 : 1; }; return h(a) - h(b); })[0]; /* cùng lớp, cùng số buổi 2 ca trong ngày: ưu tiên đúng ca */
    if (l) used[l._i] = 1;
    var hs = l && l.ss ? l.ss : s.hs, gv = s.gv || (l ? lgName_(l.gv) : '');
    var x = { ngay: s.ngay, thu: s.thu, gio: s.gio, phong: s.phong, lop: s.lop, cd: s.cd, buoi: s.buoi, hs: hs, test: s.test, cham: !!l, bonus: l ? l.bonus : 0, ct: l ? l.ct : 0 };
    var kt = gv + '|' + lgKey_(s.lop) + '|' + s.buoi;
    if (s.test && gv && !daTest[kt]) {
      daTest[kt] = 1; var tb = lgTestBonus_(s, tests || {});
      if (!x.bonus) { x.bonus = tb.tien; x.tu = true; x.ro = tb.ro; } else if (tb.ro && x.bonus !== tb.tien) x.quy = tb.tien;
    }
    if (gv) { var p = lgRate_(rates, base, gv, s.cd, hs); x.gia = p.gia; x.ok = p.ok; put(person(gv, 'GV'), x); }
    if (s.ta) put(person(lgName_(s.ta), 'TA'), { ngay: s.ngay, thu: s.thu, gio: s.gio, phong: s.phong, lop: s.lop, cd: 'Trợ giảng', buoi: s.buoi, hs: hs, cham: !!l, bonus: 0, ct: 0, gia: base[lgName_(s.ta)] || 0, ok: !!base[lgName_(s.ta)] });
  });
  var ds = Object.keys(by).map(function (k) { var o = by[k]; o.tong = o.tiet + o.bonus + o.ct; return o; });
  ds.sort(function (a, b) { return a.vt === b.vt ? b.tong - a.tong : a.vt === 'GV' ? -1 : 1; });
  /* dòng chấm công có tiền mà không khớp buổi nào trong Lịch dạy: báo ra, không tự cộng */
  var lac = log.filter(function (x) { return !used[x._i]; }).map(function (x) { return { ngay: x.ngay, lop: x.lop, gv: x.gv, bonus: x.bonus, ct: x.ct }; });
  /* buổi có trong Lịch dạy mà ô không ghi tên giáo viên */
  var trong = sessions.filter(function (s) { return !s.gv; }).map(function (s) { return { ngay: s.ngay, gio: s.gio, lop: s.lop }; });
  return { ds: ds, lac: lac, trong: trong };
}
function luong_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  if (!CENTER_ROLES[clean_(d.gv, 60)]) return { ok: false, error: 'Tài khoản này không xem được bảng lương.' };
  var e2 = auth_({ gv: 'Doanh thu', pw: d.pin }); if (e2) return { ok: false, pinError: e2 };
  var ym = String(d.thang || '').match(/^(20\d\d)-(\d\d)$/); if (!ym || +ym[2] < 1 || +ym[2] > 12) return { ok: false, error: 'Sai tháng.' };
  /* file Lịch dạy là của 1 năm (tên file có năm), không lấy nhầm tab cùng tháng của năm khác */
  var book = SpreadsheetApp.openById(SCHED_ID), by = (book.getName().match(/20\d\d/) || [])[0];
  if (by && by !== ym[1]) return { ok: false, error: 'File Lịch dạy đang là năm ' + by + ', chưa có lịch của năm ' + ym[1] + '.' };
  var sh = book.getSheetByName('THANG ' + (+ym[2])); if (!sh) return { ok: false, error: 'Chưa có lịch dạy tháng ' + (+ym[2]) + '.' };
  var ss = SpreadsheetApp.openById(DSHS_ID), base = {};
  rowsOf_(ss, 'SETTING', 8, 2).forEach(function (r) { if (r[6]) base[lgName_(r[6])] = money_(r[7]); });
  var log = rowsOf_(ss, 'CHAM_CONG_LOG', 14, 2).map(function (r) {
    return { ngay: dmy_(r[1]), ca: r[2], lop: r[3], buoi: r[5], gv: r[6], ss: +r[7] || 0, bonus: money_(r[9]), ct: money_(r[10]) };
  }).filter(function (x) { return x.ngay.slice(0, 7) === ym[0]; });
  var val = sh.getDataRange().getDisplayValues(), tests = lgTests_(val, {});
  /* 2 tháng trước (cùng năm) để biết các buổi test trước của lớp */
  [1, 2].forEach(function (k) { var t = +ym[2] - k > 0 && book.getSheetByName('THANG ' + (+ym[2] - k)); if (t) lgTests_(t.getDataRange().getDisplayValues(), tests); });
  var out = lgCalc_(lgSessions_(val, +ym[1], +ym[2]), lgRates_(rowsOf_(ss, 'LUONG GV', 6, 1)), base, log, tests);
  out.ok = true; out.thang = ym[0]; return out;
}
