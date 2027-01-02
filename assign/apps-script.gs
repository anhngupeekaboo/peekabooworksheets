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
/* nickname: chỉ viết hoa chữ đầu (KELVIN → Kelvin, MAI ANH → Mai Anh); đang viết hoa thường lẫn nhau thì chỉ sửa chữ đầu. File DS HS giữ nguyên như cô ghi.
   So tên bé thì luôn dùng vnKey_, vì máy của bé và các tab cũ còn nickname chữ hoa. Giống ten() trong assign/assign.js, dep() trong office/center.js */
function tenNk_(t) { return String(t == null ? '' : t).normalize('NFC').replace(/\s+/g, ' ').trim().replace(/[^\s.\-]+/g, function (w) { return w.charAt(0).toUpperCase() + (w === w.toUpperCase() ? w.slice(1).toLowerCase() : w.slice(1)); }); }
/* các dòng đọc từ Sheet: cột a = họ tên, b = nickname */
function tenDong_(rows, a, b) { rows.forEach(function (r) { if (typeof r[a] === 'string' && r[a]) r[a] = titleVi_(r[a]); if (typeof r[b] === 'string' && r[b]) r[b] = tenNk_(r[b]); }); return rows; }
/* "NGUYỄN GIA BẢO (KELVIN)" → "Nguyễn Gia Bảo (Kelvin)", chỉ để hiện */
function tenDu_(t) { var m = String(t).match(/^(.*?)\s*\(([^)]*)\)\s*$/); return m ? titleVi_(m[1].trim()) + ' (' + tenNk_(m[2]) + ')' : titleVi_(String(t).trim()); }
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
      var m = String(names[i][0]).match(/^(.*?)\s*\(([^)]*)\)\s*$/), full = titleVi_((m ? m[1] : names[i][0]).trim()), nick = m ? tenNk_(m[2]) : '';
      map[k].push([full, givenOf_(full), nick]);
    }
  }
  try { cache.put('roster2', JSON.stringify(map), 600); } catch (e) {}
  return map;
}
function rosterOf_(cls) { var k = fbKey_(cls); if (k === 'ENGLISHCLUB') return ecRoster_(); var r = roster_(); return r[k] || r[k.replace(/^GRF/, '')] || r['GRF' + k] || []; }

var SCHED_ID = '1AyWpcYKxkWo9dnqEHAqVMhN5cRRsY37YyO1zhxWyESA';
var TEACHERS = [['Ms. Trang', /TRANG/], ['Ms. Phương Anh', /P\.\s*ANH|PHƯƠNG ANH/], ['Ms. Trâm', /TRÂM/], ['Ms. Lan', /\bLAN\b/],
  ['Ms. Nguyệt', /NGUYỆT/], ['Ms. Phương', /LÊ PHƯƠNG|\bPHƯƠNG\b(?!\s*ANH)/], ['Ms. Giang', /GIANG/]];
var WD = { 'thứ hai': 'T2', 'thứ ba': 'T3', 'thứ tư': 'T4', 'thứ năm': 'T5', 'thứ sáu': 'T6', 'thứ bảy': 'T7', 'chủ nhật': 'CN' };
var WD_ORDER = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
var LEVEL_RE = /((?:GRF\s*-?\s*)?(?:PRE\s*STARTERS|STARTERS|MOVERS|FLYERS|KET|PET|FCE|CAE|TINYKIDS|TYNIKIDS|SMARTKIDS|SUPERKIDS)\s*-?\s*[A-D]\s*\d+)/i;
function hhmm_(v) { var m = String(v || '').match(/^\s*(\d{1,2})\s*[:hH]\s*(\d{2})?\s*$/); return m && +m[1] < 24 ? ('0' + m[1]).slice(-2) + ':' + (m[2] || '00') : ''; }
function teacherOf_(t) {
  t = lcUp_(t);
  /* cô thêm từ web: so đúng tên trên lịch, xét trước để "MS LAN ANH" không bị nhận thành Ms. Lan */
  var g = lichGvNew_().filter(function (r) { return t === r[1] || t.indexOf(r[1] + ' ') === 0; })[0]; if (g) return g[0];
  for (var i = 0; i < TEACHERS.length; i++) if (TEACHERS[i][1].test(t)) return TEACHERS[i][0];
  return '';
}
var BS_ = null;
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
    var cell = String(values[r][c] || ''); if (cell.indexOf('[') < 0 || lcIsOff(cell)) continue;
    var wd = WD[String(head[c] || '').trim().toLowerCase()]; if (!wd) continue;
    var lines = cell.split('\n'), m = lines[0].match(LEVEL_RE); if (!m) continue;
    var name = m[1].toUpperCase().replace(/\s*-\s*/g, ' ').replace('TYNIKIDS', 'TINYKIDS').replace(/\s+/g, ' ').replace(/([A-D]) (\d)/, '$1$2');
    if (btLa_(lines[0])) name = 'BỔ TRỢ ' + name;   /* BỔ TRỢ STARTERS B1 là lớp riêng, không phải STARTERS B1 */
    var nums = lines[0].match(/\[(\d+)\]/g) || [], n = nums.length ? +nums[nums.length - 1].replace(/\D/g, '') : 0;
    var gv = teacherOf_(lines.slice(1).join(' ').split(' - ')[0]);
    /* số đầu mã lớp = sĩ số (vd "10_[LTM] FLYERS A20", "[LTM] 9_STARTERS B47") */
    var sm = lines[0].match(/^\s*(?:\[[^\]]*\]\s*)?(\d+)\s*_/), siso = sm ? +sm[1] : 0;
    var dm = String(dates[c] || '').match(/(\d+)\s*-\s*tháng\s*(\d+)/i), when = null;
    if (dm) { var mo = +dm[2], y = year + (mo < month - 6 ? 1 : mo > month + 6 ? -1 : 0); when = new Date(y, mo - 1, +dm[1]); }
    var o = map[name] || (map[name] = { lop: name, gv: '', _gv: {}, days: {}, gt: {}, buoi: 0, last: 0, test: 0, lt: 0, _lt: 0, ts: [], hs: 0, _hw: -1 });
    if (siso && (when ? +when : 0) >= o._hw) { o.hs = siso; o._hw = when ? +when : 0; }
    if (gv) { o._gv[gv] = (o._gv[gv] || 0) + 1; if (!o.gv || o._gv[gv] > o._gv[o.gv]) o.gv = gv; }   /* cô của lớp = cô dạy nhiều buổi nhất, buổi dạy thay không tính */
    o.days[wd] = 1;
    if (rowT[r] && (!o.gt[wd] || (when ? +when : 0) >= (o.gt[wd][1] || 0))) o.gt[wd] = [rowT[r], when ? +when : 0];
    if (when) { if (!o.d0 || +when < o.d0) o.d0 = +when; if (n === 1 && (!o.d1 || +when < o.d1)) o.d1 = +when; }   /* buổi sớm nhất thấy trên lịch, buổi [1] */
    if (BS_ && when && n) BS_.push([name, +when, n]);   /* từng buổi có số, cho vgkDem_ */
    if (when && n > (o.nx || 0)) { o.nx = n; o.nd = +when; }   /* buổi lớn nhất trên lịch và ngày của buổi đó */
    if (when) { if (+when > o.last) o.last = +when; if (+when <= +today && n > o.buoi) o.buoi = n; }
    else if (n > o.buoi) o.buoi = n;
    /* ô có chữ TEST = buổi test speaking: giữ ngày sắp tới gần nhất, và số buổi của lần test gần nhất đã qua */
    if (when && /\bTEST\b/i.test(cell)) {
      var tn = ymd_(when); if (o.ts.indexOf(tn) < 0) o.ts.push(tn);   /* mọi ngày test: mỗi lần test là một phiếu nhận xét */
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
      test: o.test ? Utilities.formatDate(new Date(o.test), TZ, 'yyyy-MM-dd') : '', lt: o.lt, ts: o.ts.sort(), hs: o.hs, d0: o.d0 ? ymd_(o.d0) : '',
      days: WD_ORDER.filter(function (x) { return d[x]; }).join(' – '), _last: o.last,
      gio: WD_ORDER.reduce(function (g, x) { if (o.gt[x]) g[x] = o.gt[x][0]; return g; }, {}) };
  }).sort(function (a, b) { return a.lop.localeCompare(b.lop); });
}
function classList_(keepDays) {
  /* tháng trước + tháng này; lớp kết khoá (buổi cuối) quá 7 ngày thì ẩn */
  var book = SpreadsheetApp.openById(SCHED_ID), now = new Date(), map = {};
  var y = +Utilities.formatDate(now, TZ, 'yyyy'), m = +Utilities.formatDate(now, TZ, 'M');
  [[m === 1 ? y - 1 : y, m === 1 ? 12 : m - 1], [y, m]].forEach(function (ym) {
    var sh = book.getSheetByName(lichTabName_(ym[0], ym[1])); if (sh) parseSchedule_(sh.getDataRange().getDisplayValues(), ym[0], ym[1], map);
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
  return { teachers: lichGvs_().map(function (g) { return g.web; }), classes: classes };
}

/* ===== Cổng giáo viên: đăng nhập tên + mật khẩu, trả về lớp đang dạy + lesson plan =====
   Mật khẩu (tab "🔐 Tài khoản GV") và link lesson plan (tab "📚 Lesson plan") nằm ở file riêng trong folder
   "BẢO MẬT - WEB PEEKABOO" (chỉ quản lý mở được), tách khỏi file THỐNG KÊ. Tài khoản "Văn phòng", "Tổng": dùng ở office/. */
var SECRET_ID = '1Z3ZjcNx6C9w71lRpUgR8n0tlXsaftUkQehNsbEC4v7E';
function secretTab_(name) { return SpreadsheetApp.openById(SECRET_ID).getSheetByName(name); }
function levelOfClass_(lop) { return String(lop).toUpperCase().replace(/^\s*BỔ TRỢ\s+/, '').replace(/(\b[A-D])\d+\b.*$/, '$1').trim(); }
/* Phiếu nhận xét: file mang tên lớp trong folder PHIẾU NHẬN XÉT (mỗi cô 1 folder con). Tìm theo tên lớp, cache 30 phút. */
var FEEDBACK_FOLDER = '16QfSHh9j4V7hR_bZcn2Y7kCw4RMXwxxO';
function fbKey_(name) {
  /* link giao bài ghi lớp kèm lịch học ("MOVERS A36 · T7 – CN"): chỉ lấy phần tên lớp */
  return String(name).split('·')[0].toUpperCase().trim().replace(/\.XLSX?$/, '').replace(/TYNI/g, 'TINY')
    .replace(/\b(STARTER|MOVER|FLYER)S\b/g, '$1').replace(/[^A-Z0-9]/g, '');
}
/* Folder riêng của từng cô trong folder PHIẾU NHẬN XÉT, tên "MS LAN", "MS TRÂM"…; hai cô có tên folder khác tên trên web */
var FB_GV = { 'Ms. Trang': 'MS JANE', 'Ms. Nguyệt': 'MS MINH NGUYỆT' };
function fbFolderOf_(gv) {
  var cache = CacheService.getScriptCache(), hit = cache.get('fbgv'), ds = hit ? JSON.parse(hit) : null;
  if (!ds) {
    ds = []; var it = DriveApp.getFolderById(FEEDBACK_FOLDER).getFolders(); while (it.hasNext()) { var f = it.next(); ds.push({ name: f.getName().trim(), url: f.getUrl() }); }
    if (ds.length) try { cache.put('fbgv', JSON.stringify(ds), 1800); } catch (e) {}
  }
  var k = vnKey_(FB_GV[gv] || gv); return ds.filter(function (x) { return vnKey_(x.name) === k; })[0] || null;
}
function feedbackMap_(folder) {   /* folder: id folder khác cô dán vào, mặc định folder nhận xét của trung tâm */
  var cache = CacheService.getScriptCache(), ck = 'fbmap' + (folder && folder !== FEEDBACK_FOLDER ? '-' + folder : ''), hit = cache.get(ck);
  if (hit) return JSON.parse(hit);
  var map = {}, seen = {};
  (function walk(f, depth) {
    var files = f.getFiles();
    while (files.hasNext()) {
      var x = files.next(), mt = x.getMimeType();
      if (!/spreadsheet|excel|sheet/i.test(mt) && mt !== MimeType.SHORTCUT) continue;
      /* "FEEDBACK KET A4", "FLYERS C3 - MONTHLY STUDENT BEHAVIOUR & FEEDBACK", "Copy of GRF KET A3": bỏ chữ thừa, chỉ giữ tên lớp */
      var k = fbKey_(x.getName().replace(/MONTHLY STUDENT BEHAVIOU?R|FEEDBACK|COPY OF|BẢN SAO CỦA/gi, ' ').replace(/\b(TINY|SMART|SUPER)KID\b/gi, '$1KIDS').replace(/\bSTATER/gi, 'STARTER'));
      var t = x.getLastUpdated().getTime(), url = x.getUrl();
      [k, k.replace(/^X(?=GRF|STARTER|MOVER|FLYER|KET|PET|PRE|TINY|SMART|SUPER)/, '')].forEach(function (kk, i) {
        var score = t - (i ? 1e12 : 0);                     // tên có X ở đầu (lớp cũ) chỉ dùng khi không có file khác
        if (!seen[kk] || score > seen[kk]) { seen[kk] = score; map[kk] = url; }
      });
    }
    if (depth < 4) { var sub = f.getFolders(); while (sub.hasNext()) walk(sub.next(), depth + 1); }
  })(DriveApp.getFolderById(folder || FEEDBACK_FOLDER), 0);
  try { cache.put(ck, JSON.stringify(map), 1800); } catch (e) {}
  return map;
}
function fbFind_(fb, lop) {
  var k = fbKey_(lop);                              // GRF MOVERS B19 ↔ MOVERS B19: thử cả có/không GRF
  if (fb[k]) return fb[k];
  /* lớp lên khoá mà file chưa đổi tên: STARTERS C47 ↔ file "STARTERS B47" (cùng cấp độ, cùng số, khác chữ A/B/C). Tìm trước khi bỏ chữ GRF: GRF STARTERS B47 và STARTERS B47 là hai lớp khác nhau */
  var m = k.match(/^(.+)([A-C])(\d+)$/), c = m && ['C', 'B', 'A'].filter(function (x) { return fb[m[1] + x + m[3]]; })[0];
  return c ? fb[m[1] + c + m[3]] : fb[k.replace(/^GRF/, '')] || fb['GRF' + k] || '';
}
/* lớp trước và sau khi lên khoá, kể cả lên cấp độ: GRF STARTERS A36 → MOVERS A36. Trên lịch dạy hai tên lớp cùng số, lớp này học tiếp trong 3 tuần sau
   buổi cuối của lớp kia, cùng cô hoặc cùng thứ học. Cùng cấp độ thì chữ khoá phải kế tiếp (B → C), lên cấp độ thì bắt đầu lại từ A.
   Hai lớp cùng khớp như nhau thì không đoán: thà báo chưa có file còn hơn mở phiếu của lớp khác. Trả { cu, moi } */
function lopLien_(lop, ds) {
  var tach = function (x) { var m = fbKey_(x.lop).match(/^(.*?)([A-D]?)(\d+)$/); return m && { x: x, cap: m[1], khoa: m[2], so: m[3] }; }, k = fbKey_(lop), o = { cu: '', moi: '' };
  var c = ds.filter(function (x) { return fbKey_(x.lop) === k; }).map(tach)[0]; if (!c) return o;
  var nhom = ds.map(tach).filter(function (t) { return t && t.so === c.so; }), ke = function (a, b) { return a.cap === b.cap && !!a.khoa && b.khoa.charCodeAt(0) === a.khoa.charCodeAt(0) + 1; };
  var diem = function (a, b) {
    if (!a.x.last || !b.x.d0 || a.x.last >= b.x.d0 || addDays_(a.x.last, 21) < b.x.d0) return 0;
    if (!ke(a, b) && (a.cap === b.cap || b.khoa !== 'A' || nhom.some(function (t) { return ke(a, t); }))) return 0;
    return (a.x.gv && a.x.gv === b.x.gv ? 2 : 0) + (a.x.days && a.x.days === b.x.days ? 1 : 0);
  };
  var chon = function (f) { var r = nhom.map(function (t) { return { l: t.x.lop, d: t === c ? 0 : f(t) }; }).filter(function (t) { return t.d; }).sort(function (a, b) { return b.d - a.d; }); return r[0] && !(r[1] && r[1].d === r[0].d) ? r[0].l : ''; };
  o.cu = chon(function (t) { return diem(t, c); }); o.moi = chon(function (t) { return diem(c, t); }); return o;
}
/* tên lớp viết đủ từ khoá của file: STARTERB47 → STARTERS B47; file không mang tên lớp trả '' */
function fbTen_(k) {
  var m = fbKey_(k).match(/^(GRF)?(PRESTARTER|STARTER|MOVER|FLYER|KET|PET|FCE|CAE|TINYKIDS|SMARTKIDS|SUPERKIDS)([A-D])(\d+)$/); if (!m) return '';
  return (m[1] ? 'GRF ' : '') + m[2].replace('PRE', 'PRE ') + (/ER$/.test(m[2]) ? 'S' : '') + ' ' + m[3] + m[4];
}
/* file phiếu của lớp: link cô dán, rồi file mang đúng tên lớp. Mỗi khoá một file, nên lớp vừa lên khoá chưa có file thì không tự lấy file khác mà
   trả { hoi: [lớp gợi ý] } để web hỏi "lấy dữ liệu của lớp nào". tu: lớp người dùng chọn, nhớ lại cho lần sau tới khi có file mang đúng tên lớp */
function fbTim_(fb, lop, tu, ds) {
  var P = PropertiesService.getScriptProperties(), k = fbKey_(lop), pk = 'pnxurl-' + k, tk = 'pnxtu-' + k, D = function () { return ds || (ds = classList_(45).classes); };
  var dung = function (l) {
    var x = fbKey_(l), doi = /^GRF/.test(x) ? x.slice(3) : 'GRF' + x; if (fb[x]) return fb[x];
    return fb[doi] && !D().some(function (c) { return fbKey_(c.lop) === doi; }) ? fb[doi] : '';   /* STARTERS B47 và GRF STARTERS B47 là hai lớp khác nhau thì không lấy file của nhau */
  }, co = dung(lop), goiY = function () {
    var o = lopLien_(lop, D()), m = k.match(/^(.+)([A-D])(\d+)$/), r = [];
    [o.cu, o.moi].concat(m ? ['D', 'C', 'B', 'A'].map(function (x) { return fb[m[1] + x + m[3]] ? m[1] + x + m[3] : ''; }) : []).forEach(function (l) { var t = l && fbTen_(l); if (t && dung(t) && r.indexOf(t) < 0) r.push(t); });
    return r.slice(0, 3);
  };
  if (tu) {
    var k2 = fbKey_(tu), u2 = k2 === k ? co : dung(tu); if (!u2) return { hoi: goiY(), khong: tu };
    P.deleteProperty(pk); if (k2 === k) P.deleteProperty(tk); else P.setProperty(tk, JSON.stringify({ lop: fbTen_(k2) || tu, co: co }));
    return { url: u2, own: false, lop: k2 === k ? lop : fbTen_(k2) || tu };
  }
  var own = P.getProperty(pk) || ''; if (/\/folders\//.test(own)) own = '';   /* bản cũ từng lưu nhầm link folder: bỏ qua, tự tìm file theo tên lớp */
  if (own) return { url: own, own: true, lop: lop };
  var nho = null; try { nho = JSON.parse(P.getProperty(tk) || 'null'); } catch (e) {}
  if (nho && nho.co === co && dung(nho.lop)) return { url: dung(nho.lop), own: false, lop: nho.lop };
  return co ? { url: co, own: false, lop: lop } : { hoi: goiY() };
}
/* Dashboard xem màn hình giáo viên (web: giaovien/xem.js): { gv: 'Tổng', pw, xem: 'Ms. …' }. Kiểm mật khẩu Tổng, chỉ cho các lệnh đọc trong XEM_DOC,
   rồi chạy tiếp như chính giáo viên đó. XEM_ giữ đúng đối tượng của lần gọi này nên người ngoài không giả được. */
var XEM_ = null, XEM_DOC = ['mt', 'xl', 'login', 'results', 'vdnam', 'alerts', 'vd', 'pd', 'bc', 'pnx_load', 'bv_ds', 'bv_anh', 'ot', 'hs_xem', 'btc'];
function xemMo_(d) {
  var gv = clean_(d.xem, 60), err = auth_(d); if (err) return err;
  if (CENTER_ROLES[clean_(d.gv, 60)] !== 'admin') return 'Chỉ tài khoản Tổng xem được màn hình giáo viên.';
  if (XEM_DOC.indexOf(d.type) < 0) return 'Đang xem màn hình giáo viên: chỉ xem, không lưu thay đổi.';
  if (!lichGvs_().some(function (g) { return g.web === gv; })) return 'Không có giáo viên này.';
  d.gv = gv; delete d.pw; delete d.url; XEM_ = d; return '';   /* url: pnx_load sẽ ghi link Drive mới */
}
/* Giữ đăng nhập trên máy (web tick "Lưu tài khoản trên máy này", gửi login kèm giu: 1): máy chủ trả "khoá máy" (may) thay cho mật khẩu.
   Khoá ký bằng mật khẩu hiện tại nên đổi mật khẩu là mọi máy đã lưu phải đăng nhập lại; hết hạn sau MAY_NGAY ngày không mở (mỗi lần mở web cấp khoá mới).
   Khoá không thay được mật khẩu khi: đổi mật khẩu, mở khoá in (in_mk), mã Doanh thu, chốt lịch tuần (các chỗ đó gọi auth_ không có type). */
var MAY_NGAY = 60;
function mayGoc_() {
  var P = PropertiesService.getScriptProperties(), k = P.getProperty('MAY_KHOA');
  if (!k) { k = Utilities.getUuid() + Utilities.getUuid(); P.setProperty('MAY_KHOA', k); }
  return k;
}
function mayKy_(id, mk, han) { return 'pk1.' + han + '.' + Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature([han, id, mk].join('|'), mayGoc_(), Utilities.Charset.UTF_8)).replace(/=+$/, ''); }
function mayMoi_(id, mk) { return mayKy_(id, mk, Math.floor(Date.now() / 864e5) + MAY_NGAY); }
/* pw người dùng gửi có đúng là mật khẩu mk, hoặc khoá máy còn hạn của tài khoản id không */
function mkDung_(d, pw, id, mk) {
  if (!pw || !mk) return false; if (pw === mk) return true;
  var m = pw.match(/^pk1\.(\d{1,6})\.[\w-]{40,50}$/);
  return !!m && !!d.type && d.type !== 'pw_change' && d.type !== 'in_mk' && +m[1] >= Math.floor(Date.now() / 864e5) && pw === mayKy_(id, mk, m[1]);
}
function auth_(d) {
  if (XEM_ && d === XEM_ || TK_ && d === TK_.d) return '';
  var gv = clean_(d.gv, 60), pw = String(d.pw || '').trim();
  var acc = secretTab_('🔐 Tài khoản GV');
  var rows = acc ? acc.getDataRange().getDisplayValues() : [], ok = false;
  for (var i = 2; i < rows.length; i++) if (rows[i][0].trim() === gv && mkDung_(d, pw, gv, rows[i][1].trim())) ok = rows[i][1].trim();
  if (ok && gv === 'Văn phòng' && !d.inMk && !tkChung_()) return 'Tài khoản dùng chung đã khoá. Bạn đăng nhập bằng tài khoản của mình nhé.';
  if (ok && gv === 'Tổng' && d.type && !/^vc/.test(d.type) && !tkTong_()) return 'Tài khoản dùng chung đã khoá. Bạn đăng nhập bằng tài khoản của mình nhé.';
  if (!ok) { Utilities.sleep(1000); return 'Sai tên hoặc mật khẩu.'; }   /* nhập sai bao nhiêu lần cũng không khoá (mọi tài khoản), chỉ chờ 1 giây */
  if (d.type === 'login' && +d.giu && !d.xem) d.may = mayMoi_(gv, ok);
  return '';
}
/* Cô tự đổi mật khẩu trên trang giáo viên (giaovien/doimk.js): phải nhập đúng mật khẩu đang dùng (nhập sai không bị khoá, xem auth_).
   Ghi thẳng vào tab "🔐 Tài khoản GV" nên quản lý vẫn xem và đặt lại được. Admin (Tổng) đổi được ở Dashboard, mục Tài khoản; Văn phòng, Doanh thu chỉ sửa trong file. */
function pwBad_(p) { return !/^[A-Za-z0-9!@#$%&*_.?-]{6,30}$/.test(p) || /^[@-]/.test(p); }
function pwChange_(d) {
  var gv = clean_(d.gv, 60), moi = String(d.moi || '');
  if (gv !== 'Tổng' && !lichGvs_().some(function (g) { return g.web === gv; })) return { ok: false, error: 'Only teacher accounts can change the password here.' };
  if (pwBad_(moi)) return { ok: false, error: 'Please use 6 to 30 letters or numbers, with no spaces or accents.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var err = auth_(d); if (err) return { ok: false, error: err };
    var sh = secretTab_('🔐 Tài khoản GV'), rows = sh.getDataRange().getDisplayValues();
    for (var i = 2; i < rows.length; i++) if (rows[i][0].trim() === gv && rows[i][1].trim() !== '')
      sh.getRange(i + 1, 2).setNumberFormat('@').setValue(moi).setNote('Cô tự đổi trên web lúc ' + Utilities.formatDate(new Date(), TZ, 'dd/MM/yyyy HH:mm'));   /* '@': giữ số 0 ở đầu */
    SpreadsheetApp.flush();
  } finally { lock.releaseLock(); }
  return { ok: true };
}
/* ===== 👥 Tài khoản: Văn phòng (mỗi người một tài khoản) và Giáo viên =====
   Tab "🔐 Tài khoản VP" trong file bảo mật, mỗi người một dòng; chỉ tài khoản Tổng tạo, xem và đặt lại mật khẩu, khoá (tong/taikhoan.js).
   Giáo viên vẫn ở tab "🔐 Tài khoản GV". Danh sách (tk_ds) không kèm mật khẩu; bấm Hiện thì web mới hỏi từng mật khẩu (tk_mk).
   Web gửi gv = 'VP:<mã>'. tkMo_ kiểm mật khẩu rồi chạy tiếp như tài khoản "Văn phòng", nên mọi phần cũ dùng nguyên; tên người sửa lấy từ tài khoản, không lấy từ web.
   Nhóm: 'ad' = quản lý, chạy như tài khoản "Tổng" (vào Dashboard và Văn phòng, mỗi người một tên trong nhật ký); 'vp' = nhân viên văn phòng, đủ quyền Văn phòng; 'ta' = trợ giảng, chỉ các lệnh trong TK_TA. Thêm lệnh mới cho trợ giảng thì phải ghi vào TK_TA. */
var TK_TAB = '🔐 Tài khoản VP', TK_HEAD = ['Mã', 'Tên hiện trên web', 'Tên trong DS VP', 'Nhóm', 'Mật khẩu', 'Khoá lúc', 'Vào lần cuối', 'Tạo lúc'];
var TK = { id: 0, ten: 1, vp: 2, nhom: 3, mk: 4, khoa: 5, vao: 6, tao: 7 }, TK_ = null, TK_NHOM = { ad: 'Quản lý', vp: 'Nhân viên văn phòng', ta: 'Trợ giảng' };
var TK_TA = ['login', 'in_ghi', 'lp_key', 'kho_key', 'sach', 'lp_thay', 'results', 'vdnam', 'alerts', 'bai_kq', 'assign', 'giao_han', 'ws_giao', 'hs_xem', 'btc', 'lich', 'vp', 'vc', 'vc_luu', 'nt', 'nt_luu', 'nt_xoa', 'nt_tat', 'kc', 'kc_bam', 'kc_luu', 'kc_bg', 'kc_bg_tl', 'ec', 'ec_kq', 'ot', 'dd_load', 'dd_save', 'dd_day',
  'pd', 'pd_ghi', 'pd_xep', 'pd_ten', 'pd_hoc', 'pd_bai', 'pt_ds', 'mt', 'vd', 'vd_chup', 'bv_ds', 'bv_anh', 'pnx_list', 'pnx_load', 'pnx_in', 'pnx_cu', 'pnx_cu_mo', 'vuon_ve'];
function tkRows_() { var sh = secretTab_(TK_TAB), n = sh ? sh.getLastRow() - 1 : 0; return n > 0 ? sh.getRange(2, 1, n, TK_HEAD.length).getDisplayValues() : []; }
function tkGhi_(i, o) { var sh = secretTab_(TK_TAB); Object.keys(o).forEach(function (k) { sh.getRange(i + 2, TK[k] + 1).setNumberFormat('@').setValue(o[k]); }); }
/* Admin = tài khoản Tổng, vào bằng chính mật khẩu Tổng (không phải tài khoản quản lý riêng): không hỏi mã ở mục nào, và là tài khoản duy nhất xem được Doanh thu. Chỉ gọi sau auth_ */
function chu_(d) { return clean_(d.gv, 60) === 'Tổng' && !TK_ && !(XEM_ && d === XEM_); }
function dtKhoa_(d) { return chu_(d) ? null : { ok: false, error: 'Chỉ tài khoản Admin xem được Doanh thu.' }; }
/* mã của Tính lương, Hồ sơ trung tâm: Admin thì không cần */
function luMa_(d) { return chu_(d) ? '' : auth_({ gv: 'Doanh thu', pw: d.pin }); }
function laTa_() { return !!TK_ && TK_.nhom === 'ta'; }
/* tên ghi vào nhật ký: tài khoản riêng thì tên người đó */
function ai_(d) { return TK_ ? TK_.ten : clean_(d.gv, 60); }
/* trả về null để chạy tiếp, hoặc câu trả lời luôn */
function tkMo_(d) {
  var ma = String(d.gv).slice(0, 60), pw = String(d.pw || '').trim(), rows = tkRows_(), i = -1; rows.forEach(function (r, j) { if (r[TK.id] === ma) i = j; });
  var r = rows[i]; if (!r || !mkDung_(d, pw, ma, r[TK.mk])) { Utilities.sleep(1000); return { ok: false, error: 'Sai tên hoặc mật khẩu.' }; }
  if (r[TK.khoa]) return { ok: false, khoa: 1, error: 'Tài khoản này đã khoá. Bạn liên hệ quản lý nhé.' };
  if (d.type === 'pw_change') return tkDoi_(i, d);
  if (d.type === 'photo') return { ok: false, error: 'Tài khoản này không đổi ảnh được.' };
  if (r[TK.nhom] !== 'vp' && r[TK.nhom] !== 'ad' && TK_TA.indexOf(d.type) < 0) return { ok: false, quyen: 1, error: 'Tài khoản trợ giảng không dùng được phần này.' };
  d.quaKhoa = /^pk1\./.test(pw) ? 1 : 0; TK_ = { d: d, id: ma, ten: clean_(r[TK.ten], 40), vp: r[TK.vp], nhom: r[TK.nhom] === 'vp' || r[TK.nhom] === 'ad' ? r[TK.nhom] : 'ta' };
  d.gv = TK_.nhom === 'ad' ? 'Tổng' : 'Văn phòng'; delete d.pw; d.ns = d.nhap = TK_.vp; d.nsTen = d.nhapTen = TK_.ten; if (TK_.nhom === 'ta') { delete d.pin; delete d.url; }
  if (d.type === 'nt_tat') d.ten = [ntCa_().ng.filter(tkLa_)[0] || TK_.vp];
  if (d.type === 'vc_luu' && laTa_() && !tkLa_(d.ten)) return { ok: false, error: 'Bạn chỉ chọn ca của mình nhé.' };
  if (d.type === 'login') { d.may = +d.giu ? mayMoi_(ma, r[TK.mk]) : ''; try { tkGhi_(i, { vao: pdLuc_() }); } catch (e) {} }
  return null;
}
function tkLa_(ten) { return !!TK_ && lvKhoa_(ten) === lvKhoa_(TK_.vp); }
function tkDoi_(i, d) {
  var moi = String(d.moi || ''); if (pwBad_(moi)) return { ok: false, error: 'Please use 6 to 30 letters or numbers, with no spaces or accents.' };
  tkGhi_(i, { mk: moi }); SpreadsheetApp.flush(); return { ok: true };
}
/* tên cho ô đăng nhập (công khai); ad = vào được Dashboard; tong, chung = tài khoản dùng chung còn mở không */
function tkTen_() { return { ok: true, ds: tkRows_().filter(function (r) { return r[TK.id] && !r[TK.khoa]; }).map(function (r) { return { id: r[TK.id], ten: r[TK.ten], ad: r[TK.nhom] === 'ad' ? 1 : undefined }; }), chung: tkChung_(), tong: tkTong_() }; }
function tkChung_() { return PropertiesService.getScriptProperties().getProperty('VP_CHUNG') !== '0'; }
/* tài khoản Tổng dùng chung: khoá đăng nhập khi quản lý đã có tài khoản riêng. Mật khẩu Tổng vẫn dùng để vào sửa, chốt lịch chọn ca (vc) */
function tkTong_() { return PropertiesService.getScriptProperties().getProperty('TONG_CHUNG') !== '0'; }
function tkAdmin_(d) { var err = auth_(d); if (err) return err; return !d.xem && CENTER_ROLES[clean_(d.gv, 60)] === 'admin' ? '' : 'Chỉ tài khoản Tổng quản lý được tài khoản.'; }
/* tài khoản giáo viên: các cô trong Lịch dạy và mọi dòng "Ms." / "Mr." của tab 🔐 Tài khoản GV; dong = dòng trong tab (0: chưa có mật khẩu) */
function tkGvs_() {
  var sh = secretTab_('🔐 Tài khoản GV'), rows = sh ? sh.getDataRange().getDisplayValues() : [], o = {}, ds = [];
  rows.forEach(function (r, i) { var t = r[0].trim(); if (i > 1 && t && !o[t]) o[t] = { dong: i + 1, mk: r[1].trim() }; });
  lichGvs_().map(function (g) { return g.web; }).concat(Object.keys(o).filter(function (t) { return /^M[sr]\. /.test(t); })).forEach(function (t) { if (!ds.some(function (x) { return x.ten === t; })) ds.push({ ten: t, dong: o[t] ? o[t].dong : 0, mk: o[t] ? o[t].mk : '' }); });
  return { sh: sh, ds: ds, chung: o['Văn phòng'] };
}
/* xem một mật khẩu: { id } của Văn phòng, { gv2 } của giáo viên, { chung: 1 } tài khoản dùng chung. Tài khoản Tổng và mã Doanh thu không xem được ở đây */
function tkMk_(d) {
  var err = tkAdmin_(d); if (err) return { ok: false, error: err };
  var x = d.id ? tkRows_().filter(function (r) { return r[TK.id] === String(d.id); }).map(function (r) { return r[TK.mk]; })[0] : d.chung ? (tkGvs_().chung || {}).mk : (tkGvs_().ds.filter(function (g) { return g.ten === String(d.gv2); })[0] || {}).mk;
  return x ? { ok: true, mk: x } : { ok: false, error: 'Tài khoản này chưa có mật khẩu.' };
}
/* đặt lại mật khẩu của giáo viên; cô chưa có dòng trong tab thì thêm dòng */
function tkGv_(d) {
  var err = tkAdmin_(d); if (err) return { ok: false, error: err }; var mk = String(d.mk || ''), ten = String(d.gv2 || '');
  if (pwBad_(mk)) return { ok: false, error: 'Mật khẩu cần 6 đến 30 chữ hoặc số, không dấu, không khoảng trắng.' };
  return gyKhoa_(function () {
    var T = tkGvs_(), g = T.ds.filter(function (x) { return x.ten === ten; })[0]; if (!g) return { ok: false, error: 'Không thấy giáo viên này. Tải lại trang nhé.' };
    if (g.dong) T.sh.getRange(1, 1, T.sh.getLastRow(), 1).getDisplayValues().forEach(function (r, i) { if (i > 1 && r[0].trim() === ten) T.sh.getRange(i + 1, 2).setNumberFormat('@').setValue(mk); });
    else { var at = Math.max(2, T.sh.getLastRow()) + 1; T.sh.getRange(at, 1, 1, 2).setNumberFormat('@').setValues([[ten, mk]]); }
    SpreadsheetApp.flush(); return tkRa_();
  });
}
function tkRa_() {
  return { ok: true, chung: tkChung_(), tong: tkTong_(), toi: TK_ ? TK_.id : '', gv: tkGvs_().ds.map(function (g) { return { ten: g.ten, co: g.mk ? 1 : 0 }; }), vp: rowsOf_(SpreadsheetApp.openById(DSHS_ID), 'SETTING', 10, 2).map(function (r) { return r[9].trim(); }).filter(function (x, i, a) { return x && a.indexOf(x) === i; }),
    ds: tkRows_().filter(function (r) { return r[TK.id]; }).map(function (r) { return { id: r[TK.id], ten: r[TK.ten], vp: r[TK.vp], nhom: r[TK.nhom], khoa: r[TK.khoa], vao: r[TK.vao], tao: r[TK.tao] }; }) };
}
function tkDs_(d) { var err = tkAdmin_(d); return err ? { ok: false, error: err } : tkRa_(); }
/* không có id = tạo mới (cần mk); có id = sửa tên, nhóm, đặt lại mật khẩu (mk), khoá (khoa: 1 | 0) */
function tkLuu_(d) {
  var err = tkAdmin_(d); if (err) return { ok: false, error: err };
  var ten = clean_(d.ten, 40), vp = String(d.vp || '').trim(), mk = String(d.mk || ''), loi = function (t) { return { ok: false, error: t }; };
  if (mk && (mk.length < 5 || pwBad_(mk + '0'))) return loi('Mật khẩu cần 5 đến 29 chữ hoặc số, không dấu, không khoảng trắng.');   /* mật khẩu đầu tiên do quản lý đặt: từ 5 chữ; lúc tự đổi thì từ 6 (pwBad_) */
  if (d.nhom != null && !Object.prototype.hasOwnProperty.call(TK_NHOM, d.nhom)) return loi('Chọn nhóm quyền trước nhé.');
  return gyKhoa_(function () {
    var rows = tkRows_(), m = Utilities.getUuid(), i = -1, o = {};
    if (!d.id) {
      if (!ten || !d.nhom || !mk) return loi('Điền đủ tên, nhóm quyền và mật khẩu nhé.');
      if (tkRa_().vp.indexOf(vp) < 0) return loi('Tên này chưa có trong danh sách nhân viên văn phòng.');
      if (rows.some(function (r) { return r[TK.vp] === vp; })) return loi('Người này đã có tài khoản rồi.');
      var sh = secretTab_(TK_TAB);
      if (!sh) { sh = SpreadsheetApp.openById(SECRET_ID).insertSheet(TK_TAB); sh.getRange(1, 1, 1, TK_HEAD.length).setValues([TK_HEAD]).setFontWeight('bold').setBackground('#fff1c2'); sh.setFrozenRows(1); }
      sh.getRange(rows.length + 2, 1, 1, TK_HEAD.length).setNumberFormat('@').setValues([['VP:' + m.replace(/-/g, '').slice(0, 10), ten, vp, d.nhom, mk, '', '', pdLuc_()]]);
    } else {
      rows.forEach(function (r, j) { if (r[TK.id] === String(d.id)) i = j; }); if (i < 0) return loi('Không thấy tài khoản này. Tải lại trang nhé.');
      if (ten) o.ten = ten; if (d.nhom) o.nhom = d.nhom; if (mk) { o.mk = mk; } if (d.khoa != null) o.khoa = +d.khoa ? pdLuc_() : '';
      if (!tkChung_() && (+d.khoa || d.nhom === 'ta') && !rows.some(function (r, j) { return j !== i && r[TK.nhom] !== 'ta' && !r[TK.khoa]; })) return loi('Phải còn ít nhất một nhân viên văn phòng đang mở. Mở lại tài khoản chung trước nhé.');
      if (TK_ && TK_.id === rows[i][TK.id] && (+d.khoa || d.nhom && d.nhom !== 'ad')) return loi('Bạn không tự khoá hoặc đổi nhóm của mình được.');
      if (!tkTong_() && rows[i][TK.nhom] === 'ad' && (+d.khoa || d.nhom && d.nhom !== 'ad') && !rows.some(function (r, j) { return j !== i && r[TK.nhom] === 'ad' && !r[TK.khoa]; })) return loi('Phải còn ít nhất một tài khoản quản lý đang mở. Mở lại tài khoản Tổng trước nhé.');
      tkGhi_(i, o);
    }
    SpreadsheetApp.flush(); return tkRa_();
  });
}
/* mở hoặc khoá tài khoản dùng chung: "Văn phòng", hoặc "Tổng" (tong: 1; phải đang vào bằng tài khoản quản lý riêng để không ai bị khoá ở ngoài) */
function tkChungDat_(d) {
  var err = tkAdmin_(d); if (err) return { ok: false, error: err };
  if (d.tong) {
    if (!+d.mo) return { ok: false, error: 'Tài khoản Admin không khoá được. Cần thì đổi mật khẩu nhé.' };
    PropertiesService.getScriptProperties().setProperty('TONG_CHUNG', +d.mo ? '1' : '0'); return tkRa_();
  }
  if (!+d.mo && !tkRows_().some(function (r) { return r[TK.id] && r[TK.nhom] !== 'ta' && !r[TK.khoa]; })) return { ok: false, error: 'Tạo ít nhất một tài khoản nhân viên văn phòng trước nhé.' };
  PropertiesService.getScriptProperties().setProperty('VP_CHUNG', +d.mo ? '1' : '0'); return tkRa_();
}
/* mở khoá in, tải (assign/print-lock.js): vẫn là mật khẩu Văn phòng cũ, kể cả khi tài khoản chung đã khoá đăng nhập */
function inMk_(d) {
  /* tk: máy đang giữ đăng nhập Văn phòng, Dashboard; người in gõ mật khẩu của chính tài khoản đó */
  if (/^VP:/.test(String(d.tk || ''))) { var w = String(d.pw || '').trim(); if (tkRows_().some(function (r) { return r[TK.id] === d.tk && !r[TK.khoa] && w && r[TK.mk] === w; })) return { ok: true }; Utilities.sleep(1000); return { ok: false, error: 'Sai tên hoặc mật khẩu.' }; }
  var err = auth_({ gv: d.tk === 'Tổng' ? 'Tổng' : 'Văn phòng', pw: d.pw, inMk: 1 }); return err ? { ok: false, error: err } : { ok: true };
}
/* ===== 🧾 Nhật ký thao tác =====
   Mỗi lần một tài khoản đăng nhập làm xong một việc có trong NK_VIEC (kết quả ok), máy chủ tự ghi một dòng: lúc nào, ai, việc gì, của bé hay lớp nào. Tên lấy từ tài khoản, không lấy từ web.
   Tab "🧾 Nhật ký thao tác" trong file bảo mật; Admin và Quản lý xem (nk_ds, tong/nhatky.js) và trong chuông, tab Nhân viên (nkMoi_). Chỉ đưa vào NK_VIEC lệnh có kiểm mật khẩu; lệnh chỉ đọc và lệnh của phụ huynh, học sinh thì không. */
var NK_TAB = '🧾 Nhật ký thao tác', NK_HEAD = ['Lúc', 'Người làm', 'Nhóm', 'Việc', 'Chi tiết'], NK_GIU = 40000, NK_XEM = 4000, NK_ = null, KQ_ = null;
var NK_VIEC = { login: 'Đăng nhập', in_ghi: 'In, tải', tk_mk: 'Xem mật khẩu tài khoản', center: 'Mở Doanh thu', luong: 'Mở Tính lương', kho_key: 'Mở đề Mock Test', kho_luu: 'Lưu chìa kho Mock Test', photo: 'Đổi ảnh', pw_change: 'Đổi mật khẩu',
  hs_new: 'Thêm học sinh', hs_vgk: 'Vào giữa khoá, phiếu học phí', hs_edit: 'Sửa thông tin học sinh', hs_xoa: 'Xoá học sinh nhập nhầm', hs_phuc: 'Khôi phục học sinh đã xoá', hs_move: 'Chuyển lớp', hs_up: 'Lên cấp độ mới', hs_off: 'Nghỉ học', hs_pay: 'Thu học phí', hs_fee: 'Sửa học phí, sách', hs_mode: 'Đổi cách thu học phí', hs_nhac: 'Nhắc học phí',
  bt_phi: 'Học phí lớp bổ trợ', bt_nhac: 'Cách nhắc phí lớp bổ trợ', bt_them: 'Thêm bé vào lớp bổ trợ', chi_save: 'Khoản chi', thu_save: 'Khoản thu', luong_luu: 'Lưu bảng lương',
  lich_save: 'Sửa lịch dạy', lich_undo: 'Hoàn tác lịch dạy', lich_gv: 'Thêm giáo viên', vp_save: 'Sửa lịch văn phòng', vp_undo: 'Hoàn tác lịch văn phòng', vc_luu: 'Chọn ca làm', vc_chot: 'Chốt lịch tuần',
  lop_end: 'Kết khoá lớp', lop_up: 'Mở khoá mới', phieu_luu: 'Lưu phiếu kết khoá', assign: 'Giao bài', giao_han: 'Giao lại, gia hạn bài', ws_giao: 'Giao worksheets', dd_save: 'Điểm danh', ot_luu: 'Lưu nhóm ôn thi', ot_xoa: 'Xoá nhóm ôn thi', ec_luu: 'Lưu buổi English Club', ec_xoa: 'Xoá buổi English Club',
  pd_ghi: 'Ghi nội dung phụ đạo', pd_xep: 'Xếp lịch phụ đạo', pd_ten: 'Xác nhận tên phụ đạo', pd_hoc: 'Điểm danh phụ đạo', pnx_save: 'Viết phiếu nhận xét', pnx_done: 'Báo xong phiếu nhận xét', pnx_confirm: 'Xác nhận phiếu nhận xét', pnx_in: 'Đánh dấu đã in phiếu', pnx_nhac: 'Nhắc giáo viên nộp phiếu', pnx_xin: 'Gửi lý do nộp trễ', pnx_duyet: 'Trả lời xin gia hạn',
  btc_luu: 'Nhận xét bé thi Cambridge', bv_luu: 'Chữa bài viết', pt_cham: 'Chấm Placement Test', xl_luu: 'Chọn kết quả cuối khoá', xl_nhac: 'Nhắc chọn kết quả cuối khoá', xl_xep: 'Xếp lớp cuối khoá', xl_ket: 'Kết khoá lớp đã xếp xong', mt_luu: 'Nhập điểm Mock Test', mt_nhan: 'Nhận điểm Mock Test', vid_save: 'Ghi video trả bài', vid_del: 'Xoá video trả bài', vd_luu: 'Lưu vinh danh', vd_xoa: 'Xoá vinh danh', vd_chup: 'Chụp ảnh vinh danh',
  gy_gv: 'Gửi góp ý cho giáo viên', gy_nhan: 'Nhận góp ý', gy_link: 'Tạo link góp ý', bd_dau: 'Đánh dấu điểm 9-10, đề cương', bc_luu: 'Sửa báo cáo giáo viên', bc_ph: 'Phản hồi báo cáo', bc_tl: 'Trả lời phản hồi báo cáo', nt_luu: 'Ghi chú, nhắc việc', nt_xoa: 'Xoá ghi chú', kc_bam: 'Trả lời nhắc trong ca', kc_luu: 'Gửi kết ca', kc_bg: 'Bàn giao việc', kc_bg_tl: 'Nhận bàn giao', kc_ct: 'Đổi người phụ trách content', buc_luu: 'Đổi cách tính vinh danh', khoa_muc: 'Múc scoops vinh danh khóa học', qua_phat: 'Phát quà', qua_kho: 'Sửa kho quà', qua_cho: 'Cho bé lượt quay quà', tk_luu: 'Tài khoản Văn phòng', tk_gv: 'Đặt lại mật khẩu giáo viên', tk_chung: 'Tài khoản dùng chung' };
/* web lưu liên tục trong lúc gõ: cùng người, cùng việc, cùng chi tiết thì 30 phút ghi một dòng */
var NK_GOP = ['login', 'center', 'luong', 'kho_key', 'pnx_save', 'phieu_luu', 'pd_ghi', 'bv_luu', 'mt_luu', 'xl_luu', 'dd_save', 'btc_luu', 'pt_cham', 'nt_luu'];
/* gọi trước xemMo_: ai = người đang giữ mật khẩu thật */
function nkMo_(d) {
  var gv = clean_(d.gv, 60); KQ_ = null;
  NK_ = { d: d, type: String(d.type || ''), vp: TK_ ? TK_.vp : '', ai: TK_ ? TK_.ten : gv === 'Tổng' ? 'Admin' : gv === 'Văn phòng' ? 'Văn phòng (dùng chung)' + (d.nsTen ? ': ' + clean_(d.nsTen, 40) : '') : gv, nhom: TK_ ? TK_NHOM[TK_.nhom] : CENTER_ROLES[gv] === 'admin' ? 'Admin' : CENTER_ROLES[gv] ? 'Văn phòng' : 'Giáo viên', ve: '' };
}
/* pdSua_, vhSua_, ptCham_ chỉ nhận mã: báo tên bé cho nhật ký */
function nkVe_(ten, nick, lop) { if (NK_) NK_.ve = (nick || ten) + (lop ? ' · ' + lop : ''); }
function nkChi_(d, o) {
  var c = function (x) { return x == null || typeof x === 'object' ? '' : clean_(x, 160); }, m = d.moi || {}, cu = d.cu || {}, t = d.type, tien = function (x) { return +x > 0 ? vnd_(+x) : ''; };
  if (t === 'chi_save' || t === 'thu_save') return [{ xoa: 'Xoá', sua: 'Sửa' }[d.viec] || 'Ghi', c(m.nd) || c(cu.nd), tien(m.tien || cu.tien)];
  if (t === 'lich_save' || t === 'vp_save') return [c(d.viec)];
  if (t === 'lop_end') return [c(d.id), d.done ? '' : 'Mở lại lớp'];
  if (t === 'lop_up') return [c(d.id), 'lên ' + [d.ct, d.cogiao, d.so].map(c).join('-')];
  if (t === 'bt_nhac' || t === 'bt_them') return [c(d.id)];
  if (t === 'tk_luu') return d.id ? [tkRows_().filter(function (r) { return r[TK.id] === String(d.id); }).map(function (r) { return r[TK.ten]; })[0], d.khoa != null ? (+d.khoa ? 'Khoá' : 'Mở lại') : d.mk ? 'Đặt lại mật khẩu' : 'Đổi nhóm quyền'] : ['Tạo cho ' + c(d.ten)];
  if (t === 'khoa_muc') return [c(d.lop), d.muc ? 'Đã múc' : 'Bỏ dấu'];
  if (t === 'qua_kho') return [c(d.mon), 'còn ' + c(d.con)];
  if (t === 'qua_phat') return [(Array.isArray(d.ds) ? d.ds : []).slice(0, 5).map(function (x) { return c(x && (x.nick || x.ten)); }).join(', '), +d.st < 0 ? 'Huỷ lượt' : +d.st ? 'Đã phát' : 'Bỏ dấu'];
  if (t === 'qua_cho') return [(Array.isArray(d.be) ? d.be : []).slice(0, 5).map(function (x) { return c(x && (x[1] || x[0])); }).join(', '), c(d.lop)];
  if (t === 'in_ghi') return [c(d.ten), c(d.trang)];
  if (t === 'tk_mk') return [d.chung ? 'Văn phòng (dùng chung)' : c(d.gv2) || tkRows_().filter(function (r) { return r[TK.id] === String(d.id); }).map(function (r) { return r[TK.ten]; })[0]];
  if (t === 'center' || t === 'luong') return [t === 'luong' ? c(d.thang) : ''];
  if (t === 'kho_key' || t === 'kho_luu') return [c(d.kho)];
  if (t === 'tk_gv') return [c(d.gv2)];
  if (t === 'tk_chung') return [d.tong ? 'Tổng' : 'Văn phòng', +d.mo ? 'Mở' : 'Khoá'];
  if (t === 'nt_luu') return [d.id ? 'Sửa' : 'Thêm'];   /* không chép nội dung: ghi chú có thể là riêng */
  if (t === 'phieu_luu') return [c(d.khoa).replace(/^(lop|be):/, '').replace(/^mau$/, 'Mẫu tin nhắn')];
  if (t === 'assign') return [c(d.lop), (Array.isArray(d.items) ? d.items : []).slice(0, 3).map(function (x) { return c(x && x.t); }).filter(Boolean).join(', ')];
  if (t === 'giao_han') return [c(o.lop), c(o.t), 'hạn ' + c(d.due)];
  if (t === 'bc_luu') return [c(d.co)]; if (t === 'gy_gv') return [c(d.den), c(d.lop)]; if (t === 'lich_gv') return [c(d.web)]; if (t === 'ec_luu') return [c(d.d), c(d.cd)]; if (t === 'vd_luu') return [NK_.ve || c(d.ten || d.nick), c(d.nd)];
  var it = o.item || {};
  return [NK_.ve || c(d.nick) || c(d.ten) || c(m.nick) || c(m.ten) || c(it.nick) || c(it.ten), c(d.lop) || c(it.lop), t === 'hs_off' && !d.off ? 'Học lại' : t === 'pnx_in' && d.bo ? 'Bỏ dấu' : d.to && typeof d.to === 'string' ? (t === 'hs_new' ? 'vào ' : 'sang ') + c(d.to) : '', c(d.teacher), t === 'hs_pay' ? tien(d.tien) : '', c(d.thang), c(d.ngay)];
}
/* gọi sau khi trả lời xong; lỗi nhật ký không được làm hỏng việc đã lưu */
function nkGhi_() {
  var n = NK_, o = KQ_; NK_ = KQ_ = null; if (!n || !o || o.ok !== true || o.loi || !Object.prototype.hasOwnProperty.call(NK_VIEC, n.type) || !n.ai || (n.type === 'center' && !o.fin)) return;
  try {
    NK_ = n; var ve = nkChi_(n.d, o).filter(Boolean).join(' · ').slice(0, 300); NK_ = null;
    if (NK_GOP.indexOf(n.type) >= 0 || n.type === 'in_ghi' && n.d.viec === 'xem') { var ca = CacheService.getScriptCache(), k = 'nk' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, [n.ai, n.type, ve].join('|'), Utilities.Charset.UTF_8)); if (ca.get(k)) return; ca.put(k, '1', 1800); }
    nkThem_([pdLuc_(), n.ai, n.nhom, n.type === 'in_ghi' ? IN_VIEC[n.d.viec] : NK_VIEC[n.type], ve]);
  } catch (e) { NK_ = null; }
}
function nkThem_(hang) {
    var b = SpreadsheetApp.openById(SECRET_ID), sh = b.getSheetByName(NK_TAB);
    if (!sh) { sh = b.insertSheet(NK_TAB); sh.getRange(1, 1, sh.getMaxRows(), NK_HEAD.length).setNumberFormat('@'); sh.getRange(1, 1, 1, NK_HEAD.length).setValues([NK_HEAD]).setFontWeight('bold').setBackground('#fff1c2'); sh.setFrozenRows(1); }
    sh.appendRow(hang);
    if (sh.getLastRow() > NK_GIU + 500) sh.deleteRows(2, 500);
}
/* web báo mỗi lần Văn phòng, Dashboard in, tải (assign/print-lock.js) hoặc mở Hồ sơ trung tâm (office/hoso.js); chỉ để ghi nhật ký */
var IN_VIEC = { 'in': 'In', tai: 'Tải về', hs: 'Mở Hồ sơ trung tâm', xem: 'Mở trang' };   /* xem: cả giáo viên */
function inGhi_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  if (!CENTER_ROLES[clean_(d.gv, 60)] && d.viec !== 'xem' || !Object.prototype.hasOwnProperty.call(IN_VIEC, String(d.viec))) return { ok: false, error: 'Không ghi được.' };
  return { ok: true };
}
/* ===== ⚠️ Email cảnh báo =====
   1. Tài khoản Văn phòng, Dashboard làm việc ngoài CB_GIO: mỗi tài khoản một email mỗi đêm (việc đầu tiên). Chỉ tính việc có ghi nhật ký, không tính web tự tải lại số liệu.
   2. In, tải nhiều: từ CB_TAI[0] lần trong 1 giờ hoặc CB_TAI[1] lần trong 6 giờ. 3. Xem mật khẩu, nhập sai mã Doanh thu: từ CB_MK lần trong 1 giờ. Mỗi loại 3 giờ gửi một lần.
   4. Máy lạ: tài khoản đăng nhập trên máy chưa từng dùng (cbMay_). 5. Làm việc vào ngày không có ca trong lịch văn phòng (cbCa_), mỗi người một email mỗi ngày; chỉ mở web xem hoặc chọn ca thì không tính.
   6. Tóm tắt hôm qua, gửi ở lần đầu có người mở web sau CB_GIO[0] (cbSang_). Admin không bị báo ngoài giờ.
   Gmail nhận: CB_EMAIL trong bản dán; trong kho công khai để null. Mỗi email cũng ghi một dòng vào nhật ký. */
var CB_EMAIL = null, CB_GIO = ['07:00', '21:45'], CB_TAI = [30, 80], CB_MK = 3;
function cbXem_(n, o) {
  if (!CB_EMAIL || !n || !o || !n.ai || n.nhom === 'Giáo viên') return;
  try {
    if (n.type === 'luongVp') return;   /* đi kèm lệnh luong, tránh đếm hai lần */
    var sai = !!o.pinError, ok = o.ok === true && !o.loi && Object.prototype.hasOwnProperty.call(NK_VIEC, n.type) && !(n.type === 'center' && !o.fin); if (!sai && !ok) return;
    var viec = sai ? 'Nhập sai mã Doanh thu' : n.type === 'in_ghi' ? IN_VIEC[n.d.viec] : NK_VIEC[n.type], luc = pdLuc_(), gio = luc.slice(11);
    if (sai) nkThem_([luc, n.ai, n.nhom, viec, '']);
    if (n.type === 'login' && !n.d.xem) cbMay_(n, luc);
    if (n.nhom !== 'Admin') { if (gio < CB_GIO[0] || gio >= CB_GIO[1]) cbDem_(n, viec, luc); else if (n.vp && !sai && !CB_NHE[n.type] && n.d.viec !== 'xem') cbCa_(n, viec, luc); }
    if (n.type === 'in_ghi' && (n.d.viec === 'in' || n.d.viec === 'tai')) cbNhieu_(n, 'tai', CB_TAI, 'in, tải nhiều bất thường', luc);
    if (n.type === 'tk_mk') cbNhieu_(n, 'mk', [CB_MK], 'xem nhiều mật khẩu', luc);
    if (sai) cbNhieu_(n, 'sai', [CB_MK], 'nhập sai mã Doanh thu nhiều lần', luc);
  } catch (e) { console.error(e); }
}
/* chi tiết của lần đang xét: tên tài liệu và trang */
function cbChi_(n) { return n.type === 'in_ghi' ? [n.d.ten, n.d.trang].map(function (x) { return clean_(x, 120); }).filter(Boolean).join(' · ') : ''; }
function cbKhoa_(viec) { var l = LockService.getScriptLock(); l.waitLock(8000); try { return viec(); } finally { l.releaseLock(); } }
function cbDem_(n, viec, luc) {
  var P = PropertiesService.getScriptProperties(), dem = Utilities.formatDate(new Date(Date.now() - 7 * 36e5), TZ, 'yyyy-MM-dd');   /* đêm 29 kéo tới 7 giờ sáng 30 */
  if (!cbKhoa_(function () { var x = null; try { x = JSON.parse(P.getProperty('CB_DEM')); } catch (e) {} if (!x || x.d !== dem) x = { d: dem, a: [] }; if (x.a.indexOf(n.ai) >= 0) return false; x.a.push(n.ai); P.setProperty('CB_DEM', JSON.stringify(x)); return true; })) return;
  cbGui_(n, 'làm việc ngoài giờ', luc, 'Việc đầu tiên: ' + viec + (cbChi_(n) ? ' (' + cbChi_(n) + ')' : '') + '.\nGiờ làm bình thường: ' + CB_GIO.join(' đến ') + '. Đêm nay tài khoản này làm thêm gì sẽ nằm trong nhật ký, không gửi thêm email này nữa.');
}
function cbNhieu_(n, loai, muc, chu, luc) {
  var ca = CacheService.getScriptCache(), k = 'cb' + loai + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, n.ai, Utilities.Charset.UTF_8)), nay = Date.now(), so = null;
  cbKhoa_(function () {
    var a = []; try { a = JSON.parse(ca.get(k)) || []; } catch (e) {} a = a.filter(function (t) { return nay - t < 216e5; }).slice(-300); a.push(nay); ca.put(k, JSON.stringify(a), 21600);
    var g = a.filter(function (t) { return nay - t < 36e5; }).length; if ((g >= muc[0] || muc[1] && a.length >= muc[1]) && !ca.get(k + 'g')) { ca.put(k + 'g', '1', 10800); so = [g, a.length]; }
  });
  if (so) cbGui_(n, chu, luc, so[0] + ' lần trong 1 giờ qua, ' + so[1] + ' lần trong 6 giờ qua.' + (cbChi_(n) ? '\nLần gần nhất: ' + cbChi_(n) + '.' : ''));
}
var CB_NHE = { login: 1, vc_luu: 1, pw_change: 1, photo: 1, kho_luu: 1 };
/* nhớ theo ngày ai đã được báo: true nếu lần này là lần đầu */
function cbLanDau_(khoa, ngay, ai) {
  var P = PropertiesService.getScriptProperties();
  return cbKhoa_(function () { var x = null; try { x = JSON.parse(P.getProperty(khoa)); } catch (e) {} if (!x || x.d !== ngay) x = { d: ngay, a: [] }; if (x.a.indexOf(ai) >= 0) return false; x.a.push(ai); P.setProperty(khoa, JSON.stringify(x)); return true; });
}
/* ngày không có ca: người có tên trong lịch văn phòng, hôm nay đã xếp ca cho ít nhất một người, mà người này không có ca hoặc OFF */
function cbCa_(n, viec, luc) {
  var c = ntCa_(), k = lvKhoa_(n.vp), la = function (t) { return lvKhoa_(t) === k; }; if (!c.o.length || !c.ng.some(la) || c.o.some(function (x) { return la(x.ten); })) return;
  if (cbLanDau_('CB_CA', luc.slice(0, 10), n.ai)) cbGui_(n, 'làm việc ngày không có ca', luc, 'Việc đầu tiên: ' + viec + (cbChi_(n) ? ' (' + cbChi_(n) + ')' : '') + '.\nHôm nay lịch văn phòng không có ca của người này.');
}
/* tab "💻 Máy đăng nhập" trong file bảo mật. Máy đầu tiên của mỗi tài khoản, và máy đang giữ đăng nhập từ trước (vào bằng khoá máy) thì chỉ ghi, không báo */
var MAY_TAB = '💻 Máy đăng nhập', MAY_HEAD = ['Tài khoản', 'Mã máy', 'Loại máy', 'Lần đầu', 'Lần gần nhất'];
function cbMay_(n, luc) {
  var m = String(n.d.mid || ''), loai = clean_(n.d.mten, 60) || 'Không rõ', la = false; if (!/^[\w-]{16,40}$/.test(m)) return;
  cbKhoa_(function () {
    var sh = secretTab_(MAY_TAB); if (!sh) { sh = SpreadsheetApp.openById(SECRET_ID).insertSheet(MAY_TAB); sh.getRange(1, 1, 1, MAY_HEAD.length).setValues([MAY_HEAD]).setFontWeight('bold').setBackground('#fff1c2'); sh.setFrozenRows(1); }
    var k = sh.getLastRow() - 1, R = k > 0 ? sh.getRange(2, 1, k, MAY_HEAD.length).getDisplayValues() : [], co = false, i = -1; R.forEach(function (r, j) { if (r[0] === n.ai) { co = true; if (r[1] === m) i = j; } });
    if (i >= 0) { if (R[i][4].slice(0, 10) !== luc.slice(0, 10)) sh.getRange(i + 2, 5).setNumberFormat('@').setValue(luc); return; }
    sh.getRange(k + 2, 1, 1, MAY_HEAD.length).setNumberFormat('@').setValues([[n.ai, m, loai, luc, luc]]); la = co && !n.d.quaKhoa && !/^pk1\./.test(String(n.d.pw || ''));
  });
  if (la) cbGui_(n, 'đăng nhập trên máy lạ', luc, 'Máy: ' + loai + '.\nNếu đúng là người đó vừa đổi máy, đổi trình duyệt hoặc mở tab ẩn danh thì bỏ qua email này.');
}
/* tóm tắt hôm qua của Văn phòng, Dashboard */
function cbSang_() {
  if (!CB_EMAIL) return;
  try {
    var luc = pdLuc_(), nay = luc.slice(0, 10); if (luc.slice(11) < CB_GIO[0]) return;
    var ca = CacheService.getScriptCache(); if (ca.get('cbsang') === nay) return; ca.put('cbsang', nay, 21600);
    var P = PropertiesService.getScriptProperties(); if (!cbKhoa_(function () { if (P.getProperty('CB_SANG') === nay) return false; P.setProperty('CB_SANG', nay); return true; })) return;
    var qua = addDays_(nay, -1), sh = secretTab_(NK_TAB), k = sh ? Math.min(sh.getLastRow() - 1, NK_XEM) : 0;
    var R = (k > 0 ? sh.getRange(sh.getLastRow() - k + 1, 1, k, NK_HEAD.length).getDisplayValues() : []).filter(function (r) { return r[0].slice(0, 10) === qua && r[2] !== 'Giáo viên'; });
    MailApp.sendEmail(CB_EMAIL, 'Peekaboo: việc văn phòng ngày ' + qua.slice(8) + '/' + qua.slice(5, 7), cbTomTat_(R) + '\n\nXem đủ từng việc: Dashboard, mục Nhật ký thao tác.', { name: 'Peekaboo' });
  } catch (e) { console.error(e); }
}
var CB_TIEN = ['Thu học phí', 'Sửa học phí, sách', 'Đổi cách thu học phí', 'Học phí lớp bổ trợ', 'Khoản chi', 'Khoản thu', 'Lưu bảng lương'], CB_XOA = /^(Xoá|Nghỉ học|Hoàn tác|Kết khoá)/;
function cbTomTat_(R) {
  if (!R.length) return 'Hôm qua không có thao tác nào trên trang Văn phòng và Dashboard.';
  var ai = {}, out = [], dong = function (r) { return r[0].slice(11) + ' ' + r[1] + ': ' + r[3] + (r[4] ? ' (' + r[4] + ')' : ''); };
  R.forEach(function (r) { var x = ai[r[1]] = ai[r[1]] || { n: 0, i: 0, t: 0 }; if (r[3] !== 'Mở trang') x.n++; if (r[3] === 'In') x.i++; if (r[3] === 'Tải về') x.t++; });
  out.push('AI ĐÃ LÀM GÌ\n' + Object.keys(ai).map(function (a) { var x = ai[a]; return '- ' + a + ': ' + x.n + ' việc' + (x.i ? ', in ' + x.i + ' lần' : '') + (x.t ? ', tải ' + x.t + ' lần' : ''); }).join('\n'));
  [['TIỀN', function (r) { return CB_TIEN.indexOf(r[3]) >= 0; }], ['XOÁ, NGHỈ HỌC, HOÀN TÁC', function (r) { return CB_XOA.test(r[3]); }], ['CẢNH BÁO, MẬT KHẨU, MÃ', function (r) { return /^⚠️|mật khẩu|^Nhập sai|^Mở (Tính lương|Hồ sơ)/i.test(r[3]); }]].forEach(function (x) {
    var L = R.filter(x[1]); out.push(x[0] + '\n' + (L.length ? L.slice(0, 40).map(function (r) { return '- ' + dong(r); }).join('\n') + (L.length > 40 ? '\n- và ' + (L.length - 40) + ' việc nữa' : '') : 'Không có.'));
  });
  return out.join('\n\n');
}
function cbGui_(n, chu, luc, than) {
  var loi = ''; try { MailApp.sendEmail(CB_EMAIL, '⚠️ Peekaboo: ' + n.ai + ' ' + chu, 'Tài khoản: ' + n.ai + ' (' + n.nhom + ')\nLúc: ' + luc.slice(11) + ' ngày ' + luc.slice(8, 10) + '/' + luc.slice(5, 7) + '/' + luc.slice(0, 4) + '\n' + than + '\n\nXem từng việc: Dashboard, mục Nhật ký thao tác.\nNếu không phải người của mình: Dashboard, mục Tài khoản, bấm Khoá.', { name: 'Peekaboo cảnh báo' }); } catch (e) { loi = String(e && e.message || e).slice(0, 120); }
  nkThem_([luc, n.ai, n.nhom, '⚠️ Cảnh báo ' + chu, loi ? 'Chưa gửi được email: ' + loi : 'Đã gửi email']);
}
/* chuông, tab Nhân viên: 60 việc và 40 lần mở trang mới nhất, để lượt mở trang không đẩy mất việc quan trọng */
function nkMoi_() {
  var sh = secretTab_(NK_TAB), n = sh ? sh.getLastRow() - 1 : 0, k = Math.min(n, 600), dem = [0, 0];
  return k > 0 ? sh.getRange(n - k + 2, 1, k, NK_HEAD.length).getDisplayValues().reverse().filter(function (r) { var nhe = r[3] === IN_VIEC.xem ? 1 : 0; return dem[nhe]++ < (nhe ? 40 : 60); }) : [];
}
/* mới nhất trước: [lúc, người, nhóm, việc, chi tiết] */
function nkDs_(d) {
  var err = tkAdmin_(d); if (err) return { ok: false, error: err };
  var sh = secretTab_(NK_TAB), n = sh ? sh.getLastRow() - 1 : 0, k = Math.min(n, NK_XEM), g = String(d.ngay || '');
  if (/^\d{4}-\d\d-\d\d$/.test(g)) {   /* cả ngày đó, kể cả ngày cũ hơn NK_XEM dòng */
    var dau = -1, het = -1; (n > 0 ? sh.getRange(2, 1, n, 1).getDisplayValues() : []).forEach(function (r, i) { if (r[0].slice(0, 10) === g) { if (dau < 0) dau = i; het = i; } });
    return { ok: true, nk: dau < 0 ? [] : sh.getRange(dau + 2, 1, het - dau + 1, NK_HEAD.length).getDisplayValues().filter(function (r) { return r[0].slice(0, 10) === g; }).reverse() };
  }
  return { ok: true, het: n > k ? 0 : 1, nk: k > 0 ? sh.getRange(n - k + 2, 1, k, NK_HEAD.length).getDisplayValues().reverse() : [] };
}
function login_(d) {
  if (!TK_) delete d.may;
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60);
  var lp = {}, t = secretTab_('📚 Lesson plan');
  (t ? t.getDataRange().getDisplayValues() : []).slice(2).forEach(function (r) { if (r[0]) lp[r[0].trim().toUpperCase()] = { plan: r[1].trim(), ws: r[2].trim() }; });
  var fb = {}; try { fb = feedbackMap_(); } catch (e) {}
  var px = [], th = {}, xin = []; try { px = pnxAll_(); th = pnxThieuCo_(); xin = pngRows_(); } catch (e) {}
  var ds = classList_(45).classes, list = ds.filter(function (c) { return c.gv === gv && (!pnxOld_(c) || pnxNo_(c, px, th).length); }).map(function (c) {
    var lv = levelOfClass_(c.lop), own = lp[c.lop.trim().toUpperCase()] || {}, m = lp[lv] || {}; // dòng ghi đúng tên lớp (vd GRF MOVERS B32) được ưu tiên hơn dòng cấp độ
    return { lop: c.lop, days: c.days, buoi: c.buoi, last: c.last, test: c.test, lt: c.lt, level: lv, plan: own.plan || m.plan || '', ws: own.ws || m.ws || '', fb: fbFind_(fb, c.lop), cu: lopLien_(c.lop, ds).cu, ky: pnxCuaLop_(c, px, th, xin) };
  });
  var photo = ''; try { photo = photoOf_(gv); } catch (e) {}
  return { ok: true, png: 1, gv: gv, may: d.may || undefined, classes: list, photo: photo, tk: TK_ ? { ten: TK_.ten, vp: TK_.vp, nhom: TK_.nhom } : undefined };
}
/* ===== Khoá trang lesson plan =====
   Trang lesson-plan/ trên web là bản mã hoá (tools/lp_lock.py). Đăng nhập đúng thì trả chìa khoá của đúng trang đó:
   Tổng mở mọi trang, Văn phòng mọi trang trừ danh sách (index), giáo viên chỉ các cấp độ mình đang dạy.
   Trên GitHub để LP_KHOA = null vì kho code ai cũng xem được; khoá gốc nằm trong bản dán, ghi vào Script Properties một lần. */
var LP_KHOA = null;
function lpGoc_() { var P = PropertiesService.getScriptProperties(), k = P.getProperty('LP_KHOA'); if (LP_KHOA && k !== LP_KHOA) { P.setProperty('LP_KHOA', LP_KHOA); k = LP_KHOA; } return k; }
function lpSlug_(lop) { return levelOfClass_(lop).toLowerCase().replace(/\s+/g, '-'); }
/* buổi dạy thay và phụ đạo: lớp cô có tên trên Lịch dạy, bé được xếp vào buổi phụ đạo của cô. Từ 7 ngày trước đến 14 ngày tới, qua hạn tự đóng */
function lpThem_(gv) {
  var nay = ymd_(new Date()), tu = lcAdd(nay, -7), den = lcAdd(nay, 14), out = [];
  lichCells_(lichTabs_(SpreadsheetApp.openById(SCHED_ID), tu, den), tu, den).forEach(function (c) {
    var p = lcParse(c.t); if ((p.k !== 'lop' && p.k !== 'bt') || p.off || teacherOf_(p.gv) !== gv) return;
    var m = p.k === 'lop' ? [0, p.ten] : p.one.match(LEVEL_RE); if (m) out.push({ lop: (p.k === 'bt' ? 'BỔ TRỢ ' : '') + lcName_(m[1]), d: c.d, gio: String(c.gio).slice(0, 5), n: p.k === 'lop' ? p.n : 0 });
  });
  ddRows_(ddTab_(PD_TAB, PD_HEAD), PD_HEAD).forEach(function (r) {
    if (r[PD.gvpd] === gv && (r[PD.st] === PD_DAT || r[PD.st] === PD_XONG) && r[PD.ngay] >= tu && r[PD.ngay] <= den) { var m = r[PD.lop].match(LEVEL_RE); out.push({ lop: m ? lcName_(m[1]) : r[PD.lop], d: r[PD.ngay], gio: r[PD.gio], n: +r[PD.buoi] || 0, pd: 1 }); }
  });
  return out;
}
/* trang giáo viên: các buổi dạy thay sắp tới (lớp không phải của cô) */
function lpThay_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60), nay = ymd_(new Date()), cua = {}; if (CENTER_ROLES[gv]) return { ok: true, thay: [] };
  classList_(45).classes.forEach(function (c) { if (c.gv === gv) cua[c.lop] = 1; });
  return { ok: true, thay: lpThem_(gv).filter(function (x) { return !x.pd && !cua[x.lop] && x.d >= nay; }).map(function (x) { x.level = levelOfClass_(x.lop); return x; }) };
}
function lpKey_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60), s = String(d.trang || ''), vai = CENTER_ROLES[gv], goc = lpGoc_();
  if (!/^[a-z0-9-]{3,40}$/.test(s)) return { ok: false, error: 'Không có trang này.' };
  if (!goc) return { ok: false, error: 'Lesson plan chưa sẵn sàng. Thử lại sau nhé.' };
  /* lộ trình cũ có đuôi -24, -2026: cùng cấp độ với lớp */
  var cap = s.replace(/-(24|2026)$/, ''), duoc = vai === 'admin' || (s !== 'index' && (vai || classList_(45).classes.some(function (c) { return c.gv === gv && lpSlug_(c.lop) === cap; }) || lpThem_(gv).some(function (x) { return lpSlug_(x.lop) === cap; })));
  if (!duoc) return { ok: false, khong: 1, error: 'Lesson plan này không thuộc lớp của bạn. Nếu bạn dạy thay hoặc dạy phụ đạo, nhờ văn phòng ghi tên bạn vào lịch rồi mở lại nhé.' };
  if (!vai) try { if (pngKhoaCap_(gv, cap)) return { ok: false, khong: 1, error: 'Lớp này còn phiếu nhận xét trễ hạn nên đang khoá. Cô nộp phiếu, hoặc nhập lý do ở trang giáo viên để Dashboard mở lại nhé.' }; } catch (e) { console.error(e); }
  return { ok: true, key: Utilities.base64Encode(Utilities.computeHmacSha256Signature(s, goc)) };
}
/* Kho Mini Test (cambridge/bank/<kho>/gv/, tools/kho_gv.py): tài khoản nào đăng nhập đúng cũng mở được, không cần mật khẩu lớp */
var KHO_GV = ['ket-compact'], KHO_BANK = /^(starters|movers|flyers|ket|pet)-bank$/;
/* chìa có sẵn của 5 kho Mock Test: chỉ có trong bản dán, trong kho công khai phải để null */
var KHO_DAU = null;
/* web gửi chìa của kho Mock Test sau khi người đăng nhập Văn phòng, Dashboard nhập đúng mật khẩu lớp (cambridge/assets/bank.js). Đổi mật khẩu lớp thì lần nhập đúng kế tiếp ghi đè */
function khoLuu_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  if (!CENTER_ROLES[clean_(d.gv, 60)] || laTa_() || !KHO_BANK.test(String(d.kho)) || !/^[A-Za-z0-9+\/]{43}=$/.test(String(d.key))) return { ok: false, error: 'Không lưu được.' };
  PropertiesService.getScriptProperties().setProperty('KHO_' + d.kho, String(d.key)); return { ok: true };
}
/* Sách, file nghe của trung tâm trên Drive cho trang Bài giảng, Handout: tài khoản nào đăng nhập đúng cũng lấy được, người ngoài thì không.
   SACH_KHO: tên → [mã file Drive, tên file trong zip nếu là zip]. Chỉ có trong bản dán, trong kho công khai phải để null */
var SACH_KHO = null;
function sachMo_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  /* chìa mở các gói ảnh cắt sẵn, file nghe đã mã hoá trên web (goi.py ghi, sach.js mở) */
  if (String(d.k) === 'khoa') { var goc = lpGoc_(); return goc ? { ok: true, key: Utilities.base64Encode(Utilities.computeHmacSha256Signature('sach:peekaboo', goc)) } : { ok: false, error: 'Chưa sẵn sàng.' }; }
  var k = String(d.k || ''), x = SACH_KHO && Object.prototype.hasOwnProperty.call(SACH_KHO, k) ? SACH_KHO[k] : null; if (!x) return { ok: false, error: 'Không có sách này.' };
  var b = DriveApp.getFileById(x[0]).getBlob();
  if (x[1]) { b.setContentType('application/zip'); b = Utilities.unzip(b).filter(function (f) { var n = f.getName(); return n.indexOf('__MACOSX') < 0 && n.split('/').pop() === x[1]; })[0]; if (!b) return { ok: false, error: 'Không thấy file nghe.' }; }
  return { ok: true, b64: Utilities.base64Encode(b.getBytes()) };
}
function khoKey_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var k = String(d.kho || ''), goc = lpGoc_();
  if (KHO_BANK.test(k)) {   /* 5 kho Mock Test: chỉ Văn phòng, Dashboard; chua = chưa ai nhập mật khẩu lớp lần đầu */
    if (!CENTER_ROLES[clean_(d.gv, 60)]) return { ok: false, error: 'Kho đề này cần mật khẩu lớp.' };
    var x = PropertiesService.getScriptProperties().getProperty('KHO_' + k) || (KHO_DAU || {})[k]; return x ? { ok: true, key: x } : { ok: false, chua: 1, error: 'Nhập mật khẩu lớp một lần để máy chủ nhớ.' };
  }
  if (KHO_GV.indexOf(k) < 0 || !goc) return { ok: false, error: 'Không có kho đề này.' };
  return { ok: true, key: Utilities.base64Encode(Utilities.computeHmacSha256Signature('kho:' + k, goc)) };
}
/* ===== Hạn phiếu nhận xét sau mỗi buổi TEST =====
   Mỗi buổi có chữ TEST trong Lịch dạy (giữa khoá và cuối khoá) → cô có 7 ngày hoàn thành phiếu nhận xét, bấm "Hoàn thành" trên trang giáo viên.
   Lớp kết khoá mà buổi cuối không ghi TEST thì tính từ buổi cuối. Cột "Buổi cuối" trong file báo cáo là ngày test đó.
   Văn phòng / Dashboard thấy thông báo, bấm "Xác nhận" thì dòng được ghi vào file "BÁO CÁO GIÁO VIÊN 2027"
   (folder thông tin giáo viên 2027), tab "Phiếu nhận xét" (từng lớp) + tab "Tổng hợp" (mỗi cô 1 dòng, 12 tháng). */
var PNX_FOLDER = '1aUfuo7e83r6LL27-FjRBTSan2jHHepg0', PNX_DAYS = 7;
var PNX_BC = ['Lớp', 'Giáo viên', 'Buổi cuối', 'Hạn phiếu NX', 'GV bấm hoàn thành', 'Đúng hạn?', 'VP xác nhận', 'Người xác nhận', 'Đã in', 'Người in'];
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
/* Phiếu có hạn trước ngày này đã làm xong từ trước khi có mục "PNX cần làm" nên không nhắc nữa, trừ lớp văn phòng vừa báo còn thiếu.
   21/12/2026 = hạn sớm nhất trong danh sách Peekaboo gửi ngày 25/12/2026 */
var PNX_TU = '2026-12-21';
function pnxThieuCo_() { var m = {}; pnlRows_().forEach(function (r) { if (r[1] === 'thieu') m[r[3] + '|' + r[2] + '|' + r[4]] = 1; }); return m; }
/* các ngày test đã qua của lớp, cũ trước */
function pnxNgay_(c) {
  if (btLa_(c.lop)) return [];   /* lớp bổ trợ không có phiếu nhận xét */
  var nay = ymd_(new Date()), ds = (c.ts || []).filter(function (d) { return d < nay; });
  if (c.last && c.last < nay && !ds.some(function (d) { return addDays_(d, 13) >= c.last; })) ds.push(c.last);
  return ds.sort();
}
/* lần nộp của đúng kỳ đó. Lịch dời buổi test vài ngày sau khi cô nộp thì vẫn là phiếu cũ */
function pnxGan_(a, b) { return Math.abs(Date.parse(a) - Date.parse(b)) <= 6 * 864e5; }
function pnxHang_(rows, lop, gv, ngay) { return rows.filter(function (x) { return x.lop === lop && x.gv === gv && pnxGan_(x.last, ngay); })[0]; }
/* các ngày test cô chưa nộp phiếu */
function pnxNo_(c, rows, th) {
  return pnxNgay_(c).filter(function (d) { var han = addDays_(d, PNX_DAYS); return !pnxHang_(rows, c.lop, c.gv, d) && (han >= PNX_TU || th[c.gv + '|' + c.lop + '|' + han]); });
}
/* cho trang giáo viên: phiếu chưa nộp, và phiếu đã nộp trong 2 tuần gần đây hoặc đang chờ xác nhận */
function pnxCuaLop_(c, rows, th, xin) {
  var no = pnxNo_(c, rows, th), tu = addDays_(ymd_(new Date()), -14);
  return pnxNgay_(c).map(function (d) {
    var x = pnxHang_(rows, c.lop, c.gv, d), o = { last: d, han: addDays_(d, PNX_DAYS), test: (c.ts || []).indexOf(d) >= 0 };
    if (!x) { o.xin = pngCua_(xin || [], c.lop, c.gv, d); o.sua = th[c.gv + '|' + c.lop + '|' + o.han] ? 1 : 0; return no.indexOf(d) >= 0 ? o : null; }
    o.han = x.han; o.done = x.done; o.xn = x.xn; return !x.xn || x.done.slice(0, 10) >= tu ? o : null;
  }).filter(Boolean);
}
function pnxAll_() {
  var sh = pnxTab_(), n = sh.getLastRow() - 1;
  return (n > 0 ? sh.getRange(2, 1, n, PNX_BC.length).getDisplayValues() : []).map(function (r, i) {
    return { row: i + 2, lop: r[0], gv: r[1], last: r[2], han: r[3], done: r[4], ok: r[5], xn: r[6], ai: r[7], daIn: r[8], aiIn: r[9] };
  });
}
function pnxDone_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60), lop = clean_(d.lop, 60);
  var c = classList_(45).classes.filter(function (x) { return x.gv === gv && x.lop === lop; })[0];
  if (!c || !pnxNgay_(c).length) return { ok: false, error: 'Lớp này chưa có buổi test nào trong lịch dạy.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var no = pnxNo_(c, pnxAll_(), pnxThieuCo_()), last = d.last ? no.filter(function (x) { return x === d.last; })[0] : no[0];   /* trang cũ không gửi ngày test: lấy phiếu lâu nhất */
    if (!last) return { ok: true, already: true };
    var now = ymd_(new Date()), han = addDays_(last, PNX_DAYS);
    pnxTab_().appendRow([lop, gv, last, han, Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), now <= han ? 'Đúng hạn' : 'Trễ', '', '']);
    return { ok: true, done: now, han: han };
  } finally { lock.releaseLock(); }
}
function pnxStaff_(d) { var err = auth_(d); if (err) return err; return CENTER_ROLES[clean_(d.gv, 60)] ? '' : 'Tài khoản này không xác nhận được.'; }
function pnxList_(d) {
  var err = pnxStaff_(d); if (err) return { ok: false, error: err };
  var rows = pnxAll_(), th = pnxThieuCo_(), today = ymd_(new Date()), due = [], xin = pngRows_();
  /* lớp đã test nhưng cô chưa bấm hoàn thành: còn hạn hoặc đã trễ */
  classList_(45).classes.forEach(function (c) {
    pnxNo_(c, rows, th).forEach(function (t) { var han = addDays_(t, PNX_DAYS); due.push({ lop: c.lop, gv: c.gv, last: t, test: (c.ts || []).indexOf(t) >= 0, han: han, late: han < today, xin: pngCua_(xin, c.lop, c.gv, t) }); });
  });
  pnlRows_().forEach(function (r) {   /* lần nhắc hôm nay, lần báo thiếu gần nhất */
    due.forEach(function (c) { if (r[2] !== c.lop || r[3] !== c.gv || r[4] !== c.han) return; if (r[1] === 'nhac' && r[0].slice(0, 10) === today) c.nhac = r[0]; if (r[1] === 'thieu') c.thieu = r[5]; });
  });
  /* xong: đã xác nhận, trang Phiếu nhận xét chia thành Cần in và Đã in (in rồi thì giữ 60 ngày) */
  var tu = addDays_(today, -60), xong = rows.filter(function (x) { return x.xn && (!x.daIn || x.daIn.slice(0, 10) >= tu); });
  return { ok: true, wait: rows.filter(function (x) { return !x.xn; }), xong: xong, due: due, png: 1, sheet: pnxBook_().getUrl() };
}
/* Lời báo cho giáo viên (chuông và Boo ở trang giáo viên), tab "Nhắc phiếu": nhac = tới hạn, thieu = phiếu còn thiếu, nhan = đã ghi nhận */
var PNL_TAB = 'Nhắc phiếu', PNL_HEAD = ['Lúc', 'Loại', 'Lớp', 'Giáo viên', 'Hạn phiếu', 'Nội dung', 'Người gửi'];
function pnlRows_() { return ddRows_(pnxBook_().getSheetByName(PNL_TAB), PNL_HEAD); }
function pnlAdd_(k, lop, gv, han, nd, ai) {
  var ss = pnxBook_(), sh = ss.getSheetByName(PNL_TAB);
  if (!sh) {
    sh = ss.insertSheet(PNL_TAB); sh.getRange(1, 1, sh.getMaxRows(), PNL_HEAD.length).setNumberFormat('@');
    sh.getRange(1, 1, 1, PNL_HEAD.length).setValues([PNL_HEAD]).setFontWeight('bold').setBackground('#fff3c4'); sh.setFrozenRows(1);
  }
  ddAdd_(sh, [[pdLuc_(), k, lop, gv, han, nd, ai]]);
}
/* giáo viên nhận: 14 ngày gần nhất; lớp đã nộp lại thì bỏ lời nhắc cũ */
function pnlBao_(gv) {
  var tu = addDays_(ymd_(new Date()), -14), co = {}; pnxAll_().forEach(function (x) { if (x.gv === gv) co[x.lop + '|' + x.han] = 1; });
  return pnlRows_().filter(function (r) { return r[3] === gv && r[0].slice(0, 10) >= tu && (r[1] === 'nhan' || !co[r[2] + '|' + r[4]] && (r[1] !== 'nhac' || r[4] >= PNX_TU)); }).slice(-30).reverse()
    .map(function (r) { return { at: r[0], k: r[1], lop: r[2], han: r[4], nd: r[5] }; });
}
/* Văn phòng bấm "Nhắc cô": mỗi lớp một lần một ngày */
function pnxNhac_(d) {
  var err = pnxStaff_(d); if (err) return { ok: false, error: err };
  var lop = clean_(d.lop, 60), gv = clean_(d.teacher, 60), lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var c = pnxList_(d).due.filter(function (x) { return x.lop === lop && x.gv === gv && (!d.last || x.last === d.last); })[0];
    if (!c) return { ok: false, error: 'Lớp này không còn trong danh sách chưa nộp phiếu.' };
    if (!c.nhac) pnlAdd_('nhac', lop, gv, c.han, '', clean_(d.gv, 60));
    return { ok: true };
  } finally { lock.releaseLock(); }
}
/* Văn phòng xem phiếu thấy thiếu: lớp trở lại danh sách cần làm, lần nộp cũ giữ trong tab "Nhắc phiếu" */
function pnxThieu_(d) {
  var err = pnxStaff_(d); if (err) return { ok: false, error: err };
  var lop = clean_(d.lop, 60), gv = clean_(d.teacher, 60), lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var x = pnxDong_(lop, gv, d.last);
    if (!x) return { ok: false, error: 'Không thấy lớp này.' };
    if (x.xn) return { ok: false, error: 'Phiếu lớp này đã được xác nhận rồi.' };
    pnlAdd_('thieu', lop, gv, x.han, clean_(d.nd, 300), clean_(d.gv, 60) + ', cô nộp lần trước ' + x.done);
    pnxTab_().deleteRow(x.row);
    return { ok: true };
  } finally { lock.releaseLock(); }
}
function pnxConfirm_(d) {
  var err = pnxStaff_(d); if (err) return { ok: false, error: err };
  var lop = clean_(d.lop, 60), gv = clean_(d.teacher, 60), who = ai_(d);
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var x = pnxDong_(lop, gv, d.last);
    if (!x) return { ok: false, error: 'Không thấy lớp này.' };
    if (!x.xn) { pnxTab_().getRange(x.row, 7, 1, 2).setValues([[Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), who]]); try { pnlAdd_('nhan', lop, gv, x.han, '', who); } catch (e) {} }
    pnxSummary_();
    return { ok: true };
  } finally { lock.releaseLock(); }
}
/* Văn phòng in xong phiếu cả lớp; bo: 1 = bấm nhầm, đưa lại mục Cần in */
function pnxIn_(d) {
  var err = pnxStaff_(d); if (err) return { ok: false, error: err };
  var lop = clean_(d.lop, 60), gv = clean_(d.teacher, 60), lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var x = pnxAll_().filter(function (r) { return r.xn && r.lop === lop && r.gv === gv && r.last === d.last; })[0], sh = pnxTab_();
    if (!x) return { ok: false, error: 'Lớp này chưa được xác nhận phiếu.' };
    if (!sh.getRange(1, 9).getDisplayValue()) sh.getRange(1, 9, 1, 2).setValues([PNX_BC.slice(8)]).setFontWeight('bold').setBackground('#fff3c4');   /* file tạo trước khi có hai cột này */
    sh.getRange(x.row, 9, 1, 2).setValues([d.bo ? ['', ''] : [Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), ai_(d)]]);
    return { ok: true };
  } finally { lock.releaseLock(); }
}
/* ===== Phiếu trễ hạn: ô lớp bị khoá, cô nhập lý do (trên 10 từ) và ngày hẹn nộp, Dashboard gia hạn thì mở lại =====
   Tab "Xin gia hạn" trong file BÁO CÁO GIÁO VIÊN 2027, mỗi lần gửi một dòng; còn chờ duyệt mà cô sửa thì ghi đè dòng đó. Dòng mới nhất của phiếu là dòng đang dùng.
   Web tính khoá hay mở ở office/pnx-han.js, phải giống pngKhoa_. Phiếu văn phòng trả lại để cô sửa thì không khoá. */
var PNG_TAB = 'Xin gia hạn', PNG_HEAD = ['Gửi lúc', 'Lớp', 'Giáo viên', 'Ngày test', 'Hạn phiếu', 'Lý do trễ', 'Cô hẹn nộp', 'Trạng thái', 'Gia hạn tới', 'Người duyệt', 'Duyệt lúc'];
var PNG_TT = { 'Chờ duyệt': 'cho', 'Đã gia hạn': 'ok', 'Chưa đồng ý': 'khong' };
function pngRows_() { return ddRows_(pnxBook_().getSheetByName(PNG_TAB), PNG_HEAD); }
function pngLuc_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss'); }
function pngDem_(s) { return (String(s).normalize('NFC').match(/[\p{L}\p{N}]+/gu) || []).length; }
function pngTim_(rows, lop, gv, last) { for (var i = rows.length - 1; i >= 0; i--) if (rows[i][1] === lop && rows[i][2] === gv && pnxGan_(rows[i][3], last)) return i; return -1; }
function pngO_(r) { return { luc: r[0], at: r[10] || r[0], ld: r[5], hen: r[6], tt: PNG_TT[r[7]] || 'cho', toi: r[8] }; }
function pngCua_(rows, lop, gv, last) { var i = pngTim_(rows, lop, gv, last); return i < 0 ? null : pngO_(rows[i]); }
function pngBao_(gv) { return pngRows_().filter(function (r) { return r[2] === gv; }).slice(-30).map(function (r) { return Object.assign(pngO_(r), { lop: r[1], last: r[3] }); }); }
function pngKhoa_(k) { var nay = ymd_(new Date()); return !k.done && !k.sua && k.han < nay && !(k.xin && k.xin.tt === 'ok' && k.xin.toi >= nay); }
/* cấp độ này chỉ còn các lớp đang bị khoá (dạy thay, dạy phụ đạo thì vẫn mở được) */
function pngKhoaCap_(gv, cap) {
  var L = classList_(45).classes.filter(function (c) { return c.gv === gv && lpSlug_(c.lop) === cap; }); if (!L.length) return false;
  var rows = pnxAll_(), th = pnxThieuCo_(), xin = pngRows_(), ds = classList_(45).classes;
  return L.every(function (c) {   /* lớp vừa lên khoá: phiếu trễ của khoá trước vẫn khoá lớp này */
    var cu = lopLien_(c.lop, ds).cu; return ds.some(function (x) { return x.gv === gv && (x.lop === c.lop || x.lop === cu) && pnxCuaLop_(x, rows, th, xin).some(pngKhoa_); });
  }) && !lpThem_(gv).some(function (x) { return lpSlug_(x.lop) === cap && !L.some(function (c) { return c.lop === x.lop; }); });   /* lpThem_ có cả lớp của chính cô */
}
function pnxXin_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60), lop = clean_(d.lop, 60), ld = clean_(d.ld, 500), hen = ntNgay_(d.hen), nay = ymd_(new Date());
  if (pngDem_(ld) <= 10) return { ok: false, error: 'Lý do cần trên 10 từ.' };
  if (!hen || hen < nay || hen > addDays_(nay, 14)) return { ok: false, error: 'Cô chọn lại ngày sẽ nộp đủ phiếu nhé.' };
  var c = classList_(45).classes.filter(function (x) { return x.gv === gv && x.lop === lop; })[0];
  return pdKhoa_(function () {
    var last = c && pnxNo_(c, pnxAll_(), pnxThieuCo_()).filter(function (x) { return x === d.last; })[0], han = last && addDays_(last, PNX_DAYS);
    if (!last || han >= nay) return { ok: false, error: 'Phiếu này không còn trễ hạn. Cô tải lại trang nhé.' };
    var ss = pnxBook_(), sh = ss.getSheetByName(PNG_TAB);
    if (!sh) {
      sh = ss.insertSheet(PNG_TAB); sh.getRange(1, 1, sh.getMaxRows(), PNG_HEAD.length).setNumberFormat('@');
      sh.getRange(1, 1, 1, PNG_HEAD.length).setValues([PNG_HEAD]).setFontWeight('bold').setBackground('#fff3c4'); sh.setFrozenRows(1);
    }
    var rows = ddRows_(sh, PNG_HEAD), i = pngTim_(rows, lop, gv, last), r = [pngLuc_(), lop, gv, last, han, ld, hen, 'Chờ duyệt', '', '', ''];
    if (i >= 0 && rows[i][7] === 'Chờ duyệt') ddPut_(sh, i, r); else ddAdd_(sh, [r]);
    return { ok: true, xin: pngO_(r) };
  });
}
/* chỉ Dashboard (Tổng): ok 1 = gia hạn tới ngày toi và mở lớp, 0 = chưa đồng ý. luc: lần gửi đang xem, cô vừa sửa lý do thì phải xem lại */
function pnxDuyet_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var ai = clean_(d.gv, 60), lop = clean_(d.lop, 60), gv = clean_(d.teacher, 60), nay = ymd_(new Date()), toi = d.ok ? ntNgay_(d.toi) : '';
  if (CENTER_ROLES[ai] !== 'admin') return { ok: false, error: 'Chỉ Dashboard gia hạn được.' };
  if (d.ok && (!toi || toi < nay || toi > addDays_(nay, 30))) return { ok: false, error: 'Cô chọn lại ngày gia hạn nhé.' };
  return pdKhoa_(function () {
    var sh = pnxBook_().getSheetByName(PNG_TAB), rows = ddRows_(sh, PNG_HEAD), i = pngTim_(rows, lop, gv, d.last);
    if (i < 0) return { ok: false, error: 'Không thấy lý do của lớp này.' };
    if (rows[i][0] !== d.luc) return { ok: false, error: 'Giáo viên vừa sửa lý do. Cô xem lại rồi bấm nhé.' };
    var r = rows[i].slice(); r[7] = d.ok ? 'Đã gia hạn' : 'Chưa đồng ý'; r[8] = toi; r[9] = ai; r[10] = pngLuc_(); ddPut_(sh, i, r);
    return { ok: true, xin: pngO_(r) };
  });
}
/* dòng đã nộp mà văn phòng đang xem: đúng ngày test, không có thì dòng chưa xác nhận */
function pnxDong_(lop, gv, last) {
  var a = pnxAll_().filter(function (r) { return r.lop === lop && r.gv === gv && (!last || r.last === last); });
  return a.filter(function (r) { return !r.xn; })[0] || a[0];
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
/* Day mà tên thư mục không có chữ "day"; khớp cột p trong office/days.json, thêm Day kiểu này thì thêm vào đây */
var DAY_TM = { 'movers-unit7': '21', 'flyers-c-unit19': '7-8', 'flyers-c-unit20': '10-11', 'flyers-c-review5': '13-14', 'ket-unit3': '17-18', 'ket-c-test6': '21', 'ket-c-test6-part2': '22', 'ket-c-test6-part3': '23', 'ket-c-test6-part4': '24', 'ket-c-test6-part5': '25', 'ket-c-test7-reading': '26', 'ket-c-test7-listening': '27', 'ket-c-test8-reading': '28', 'ket-c-test8-listening': '29' };
function dayOf_(url, task) {
  var tm = (String(url || '').match(/\/peekabooworksheets\/([^\/?#]+)(?:\/|$)/i) || ['', ''])[1].toLowerCase(); if (DAY_TM.hasOwnProperty(tm)) return { k: tm, t: 'Day ' + DAY_TM[tm] };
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
  classes.forEach(function (c) { res[c.lop] = { s: roster(c.lop).map(function (x) { return [x[0], x[2]]; }), d: {}, th: {} }; res[c.lop].nr = res[c.lop].s.length; });
  rows.forEach(function (r) {
    var lop = by[fbKey_(r[C.cls])]; if (!lop || !(+r[C.total] > 0) || r[C.last] === '') return;
    var o = res[lop], n = vnKey_(r[C.name]), i = -1;
    o.s.forEach(function (x, j) { if (i < 0 && vnKey_(x[0]) === n) i = j; });
    if (i < 0 && n) { var same = []; o.s.forEach(function (x, j) { if (vnKey_(x[1]) === n || vnKey_(givenOf_(x[0])) === n) same.push(j); }); if (same.length === 1) i = same[0]; } // bé tự gõ tên ngắn ("Đăng", "Thiên Đăng"), chỉ nhận khi trong lớp có đúng 1 bé trùng
    if (i < 0) i = o.s.push([String(r[C.name]), String(r[C.nick])]) - 1;
    var g = dayOf_(r[C.url], r[C.task]), at = r[C.date] instanceof Date ? +r[C.date] : 0, d = o.d[g.k] || (o.d[g.k] = { k: g.k, t: g.t, at: at, m: {} });
    if (at && at < d.at) d.at = at;
    var ex = String(r[C.url] || '').replace(/[?#].*$/, '') + '|' + (String(r[C.url]).match(/#.*$/) || [''])[0] + '|' + (/\/bai-\d+\//.test(r[C.url]) ? '' : String(r[C.sec]).replace(/ · (Lần|Sửa) .*$/, ''));
    if (withAt && at) { d.w = d.w || {}; d.w[i] = Math.max(d.w[i] || 0, at); }   /* lần nộp gần nhất của từng bé */
    var p = d.m[i] || (d.m[i] = {}), q = p[ex], f = r[C.first] === '' ? +r[C.last] : +r[C.first], l = +r[C.last], t = +r[C.total];
    if (!q) {
      q = p[ex] = { f: f / t, b: Math.max(f, l) / t, t: t };
      /* th[tháng][bé]: các bài bé nộp lần đầu trong tháng đó; chỉ tính bé có trong danh sách lớp */
      if (at && (!o.nr || i < o.nr)) { var th = new Date(at + 252e5).toISOString().slice(0, 7), tm = o.th[th] || (o.th[th] = {}); (tm[i] = tm[i] || []).push(q); }
    } else q.b = Math.max(q.b, f / t, l / t);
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
    /* → th[tháng][bé] = [số bài, điểm TB %] cho phần Vinh danh tháng */
    Object.keys(o.th).forEach(function (k) { var m = o.th[k]; Object.keys(m).forEach(function (i) { var a = m[i]; m[i] = [a.length, Math.round(1000 * a.reduce(function (x, q) { return x + q.b; }, 0) / a.length) / 10]; }); });
    delete o.nr;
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
  var res = resultsOf_(rows, classes, function (lop) { try { return rosterOf_(lop); } catch (e) { return []; } });
  try { wgThem_(res); } catch (e) { console.error(e); }
  try { vidThem_(res); } catch (e) { console.error(e); }
  return { ok: true, res: res };
}
/* Day đã giao cho cả lớp mà chưa bé nào nộp: thêm vào bảng điểm của lớp, để ô lớp và chuông nhắc được. Chỉ nhận link có số Day.
   Đứng theo ngày giao; Day đã có bé nộp thì giữ ngày sớm hơn, nên giao lại bài cũ không đẩy bài mới xuống */
function wgThem_(res) {
  var by = {}, tu = addDays_(ymd_(new Date()), -GIAO_DAYS), sua = {}; Object.keys(res).forEach(function (l) { by[fbKey_(l).replace(/^GRF/, '')] = (by[fbKey_(l).replace(/^GRF/, '')] || []).concat(l); });
  ddRows_(gyTab_(WG_TAB), WG_HEAD).forEach(function (r) {
    if (r[WG.ten] || !r[WG.u] || r[WG.at] < tu) return;
    var L = by[fbKey_(r[WG.lop]).replace(/^GRF/, '')] || [], l = L.filter(function (x) { return fbKey_(x) === fbKey_(r[WG.lop]); })[0] || (L.length === 1 ? L[0] : ''), g = dayOf_(SITE_URL + r[WG.u], ''); if (!l || !/^Day \d/.test(g.t)) return;
    var at = +Utilities.parseDate(r[WG.at].slice(0, 16), TZ, 'yyyy-MM-dd HH:mm'), d = res[l].d.filter(function (x) { return x.k === g.k; })[0];
    if (!d) res[l].d.push({ k: g.k, t: g.t, at: at, m: {} }); else if (!d.at || at < d.at) d.at = at; else return;
    sua[l] = 1;
  });
  Object.keys(sua).forEach(function (l) { res[l].d.sort(function (x, y) { return x.at - y.at; }); });
}

/* ===== 🏆 Bé làm nhiều bài nhất tháng + danh sách vinh danh cả năm (office/kq.js, type 'vdnam') =====
   Xếp theo số bài lesson plan nộp lần đầu trong tháng, rồi điểm TB, rồi số video; vẫn bằng nhau thì cùng được vinh danh.
   Hết tháng, lần mở danh sách đầu tiên ghi kết quả vào tab này rồi giữ nguyên. Tháng không có bài ghi một dòng trống tên. */
var NB_TAB = '🏆 Làm nhiều bài nhất', NB_HEAD = ['Tháng', 'Họ tên', 'Nickname', 'Lớp', 'Giáo viên', 'Số bài', 'Điểm TB', 'Số video', 'Lúc ghi'];
function nbTop_(res, thang) {   /* giống topThang trong office/kq.js: bé học 2 lớp thì cộng cả hai */
  var by = {};
  Object.keys(res).forEach(function (lop) {
    var o = res[lop], m = (o.th || {})[thang] || {};
    Object.keys(m).forEach(function (i) {
      var s = o.s[i], k = vnKey_(s[0]) + '|' + vnKey_(s[1]), x = by[k] || (by[k] = { ten: s[0], nick: s[1], lop: lop, n: 0, d: 0, v: 0, max: 0 }), vid = 0;
      (o.v || []).forEach(function (y) { if (y[0] === +i && y[1].slice(0, 7) === thang) vid += y[4]; });
      x.n += m[i][0]; x.d += m[i][0] * m[i][1]; x.v = Math.max(x.v, vid); if (m[i][0] > x.max) { x.max = m[i][0]; x.lop = lop; }
    });
  });
  var a = Object.keys(by).map(function (k) { var x = by[k]; x.tb = Math.round(10 * x.d / x.n) / 10; return x; }), ss = function (x, y) { return y.n - x.n || y.tb - x.tb || y.v - x.v; };
  a.sort(ss); return a.filter(function (x) { return !ss(x, a[0]); });
}
function nbChot_() {   /* ghi các tháng đã hết mà chưa có trong tab */
  var nay = ymd_(new Date()), tu = addDays_(nay, -RESULT_WEEKS * 7), thieu = function () {
    var co = {}, out = []; ddRows_(gyTab_(NB_TAB), NB_HEAD).forEach(function (r) { co[r[0]] = 1; });
    for (var i = 1; i < 6; i++) { var t = ymd_(new Date(+nay.slice(0, 4), +nay.slice(5, 7) - 1 - i, 1, 12)).slice(0, 7); if (t + '-01' >= tu && !co[t]) out.unshift(t); } return out;
  };
  if (!thieu().length) return;
  gyKhoa_(function () {
    var ds = thieu(); if (!ds.length) return;
    var gv = {}, classes = classList_(40).classes; classes.forEach(function (c) { gv[c.lop] = c.gv; });
    var res = resultsOf_(weekRows_().filter(function (r) { return !isExam_(r[C.url]); }), classes, rosterOf_); vidThem_(res);
    var out = []; ds.forEach(function (t) { var a = nbTop_(res, t); (a.length ? a : [null]).forEach(function (x) { out.push(x ? [t, x.ten, x.nick, x.lop, gv[x.lop] || '', String(x.n), (x.tb / 10).toFixed(1), String(x.v), pdLuc_()] : [t, '', '', '', '', '', '', '', pdLuc_()]); }); });
    ddAdd_(gyTab_(NB_TAB, NB_HEAD), out);
  });
}
function vdNam_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60), all = OFFICE_ACC.indexOf(gv) >= 0, nam = Math.max(BC_NAM, +ymd_(new Date()).slice(0, 4)), ds = [];
  try { nbChot_(); } catch (e) { console.error(e); }   /* chưa chốt được thì lần mở sau làm lại */
  ddRows_(gyTab_(NB_TAB), NB_HEAD).forEach(function (r) { if (r[1] && +r[0].slice(0, 4) === nam && (all || r[4] === gv)) ds.push({ th: +r[0].slice(5, 7), ten: r[1], nick: r[2], lop: r[3], n: +r[5], tb: +r[6] }); });
  vhRows_().forEach(function (r) { var ng = r[VH.ngay] || r[VH.at].slice(0, 10); if (r[VH.id] && !r[VH.xoa] && +ng.slice(0, 4) === nam && (all || r[VH.gv] === gv)) ds.push({ th: +ng.slice(5, 7), ten: r[VH.ten], nick: r[VH.nick], lop: r[VH.lop], nd: r[VH.nd] }); });
  return { ok: true, nam: nam, ds: ds };
}

/* ===== 🏆 Bục vinh danh trên trang học sinh (vinh-danh/buc.js, doGet ?buc=1) =====
   Đếm lượt bài của từng bé theo tuần (thứ Hai → Chủ Nhật) và theo tháng: worksheet (bài lesson plan), video (tab "🎥 Video trả bài"),
   luyện thêm (web Cambridge, IELTS). Làm lại cùng một bài chỉ tính một lượt, ở lần đầu. Bài mới mở, 0 câu đúng thì chưa tính.
   Trang này công khai: chỉ tính bé có trong DS HS, chỉ trả nickname (hoặc tên gọi) và lớp, không trả họ tên đầy đủ, không trả điểm.
   chat: các bạn vừa làm bài trong 3 ngày qua, mới nhất trước, mỗi bé mỗi Day một dòng: [tên, lớp, loại, tên bài, số bài, lúc làm]. */
var BUC_TUAN = 10, BUC_MAX = 10, BUC_CHAT = 80;
/* vinh danh tuần chốt 16h thứ Bảy, bài nộp sau đó tính vào tuần kế: mỗi việc có thêm w = ngày tính tuần, từ 16h thì sang ngày sau, nên tuần là Chủ nhật tới thứ Bảy theo w.
   Kết quả tuần đã chốt lưu ở BUC_TCHOT, không đổi nữa. Riêng tuần 21/12/2026 cộng dồn vào tuần sau, chốt thứ Bảy 2/1/2027 */
var BUC_DON = ['2026-12-21', '2027-01-02'], BUC_DONT = ['2026-12-14', '2026-12-20'];
function bucW_(t) { var d = ymd_(t); return d < '2026-12-26' ? d : ymd_(+t + 8 * 36e5); }
/* Vinh danh tháng = các tuần chốt trong tháng đó (4 hoặc 5 tuần), quý = 3 tháng; cùng chốt 16h thứ Bảy. Tháng 12/2026 gồm luôn tuần gộp tới 2/1/2027 nên tháng 1 bắt đầu 3/1; quý đầu tiên là quý 1/2027 */
function bucThgKy_(m) {
  if (m <= '2026-12') return m === '2026-12' ? ['2026-12-01', BUC_DON[1]] : [m + '-01', addDays_(ymd_(new Date(+m.slice(0, 4), +m.slice(5, 7), 1, 12)), -1)];
  var t7 = addDays_(m + '-01', 6 - new Date(m + '-01T12:00:00Z').getUTCDay()), den = addDays_(t7, 28), tu = addDays_(t7, -6); if (den.slice(0, 7) !== m) den = addDays_(t7, 21);
  return [tu <= BUC_DON[1] ? addDays_(BUC_DON[1], 1) : tu, den];
}
function bucThg_(w) { var d = bucTuan_(w)[1]; return d <= BUC_DON[1] ? '2026-12' : d.slice(0, 7); }
function bucThgT_(m) { return addDays_(m + '-01', -1).slice(0, 7); }
function bucQuy_(m) { return m < '2027-01' ? '' : m.slice(0, 4) + '-Q' + Math.ceil(+m.slice(5, 7) / 3); }
function bucQuyM_(q) { var a = +q.slice(6) * 3 - 2; return [0, 1, 2].map(function (i) { return q.slice(0, 5) + ('0' + (a + i)).slice(-2); }); }
function bucQuyT_(q) { return +q.slice(6) > 1 ? q.slice(0, 6) + (+q.slice(6) - 1) : +q.slice(0, 4) - 1 + '-Q4'; }
/* điểm cả tháng của từng bé, ghi một lần khi tháng chốt; quý cộng từ đây nên không phải đọc lại bài của 3 tháng */
var DTH_TAB = '🏆 Điểm tháng', DTH_HEAD = ['Tháng', 'Khoá (đừng sửa)', 'Tên trên bảng', 'Lớp', 'Điểm', 'Điểm trung bình bài', 'Video'];
function dthGhi_(m, ds) {
  gyKhoa_(function () {
    var sh = gyTab_(DTH_TAB, DTH_HEAD); if (ddRows_(sh, DTH_HEAD).some(function (r) { return r[0] === m; })) return;
    ddAdd_(sh, ds.map(function (b) { return [m, b.i, b.k, b.l, String(b.t), String(Math.round(b.tb * 1000) / 1000), String(b.v)]; }));
  });
}
function dthDoc_() { var sh = gyTab_(DTH_TAB); return sh ? ddRows_(sh, DTH_HEAD) : []; }
function bucTuan_(d) { var cn = addDays_(d, -new Date(d + 'T12:00:00Z').getUTCDay()); return cn <= BUC_DON[1] ? BUC_DON : [cn, addDays_(cn, 6)]; }
/* Cách tính riêng của Peekaboo (Dashboard → Cách tính vinh danh, office/cachtinh.js). Chỉ tài khoản Tổng đọc và sửa được; trang học sinh không nhận các số này.
   Lưu ở Script Properties BUC_CACH = [{ tu: ngày bắt đầu, c: cách tính | null = mỗi bài 1 điểm như cũ }…], ngày nào tính theo cách của ngày đó.
   c: điểm mỗi bài { dv: video, dw: worksheet theo lịch lớp, dg: bài cô giao, fl: đủ kĩ năng Listening, fr: đủ kĩ năng Reading, fb: cả đề (Listening + Reading của cùng một đề, thay cho fl + fr),
   doc: part đọc dài, viet: bài writing đã gửi giáo viên, ngan: part ngắn và các bài luyện khác }, pt: % đúng ít nhất, cau: số câu ít nhất của bài tự luyện, cap: 1 = bài tự luyện phải đúng cấp độ của lớp trở lên,
   cao: điểm thưởng cho mỗi cấp cao hơn cấp của lớp khi bài đúng từ 90% (nhiều nhất 2 cấp, từ CAO_TU), max: số bài tự luyện được tính mỗi ngày (0 = không giới hạn), tru: % điểm bị trừ khi bài bất thường (bucNgo_), hien: 1 = bục hiện tổng điểm }.
   Trên GitHub để BUC_DAU = null (số gợi ý lần đầu nằm trong bản dán) vì kho code này ai cũng xem được. */
var BUC_CAO = 0, CAO_TU = '2026-12-27';   /* BUC_CAO: mức khi cách tính đã lưu chưa có mục cao; số thật nằm trong bản dán */
var BUC_DAU = null, BUC_CO = { cao: [0, 10], dv: [0, 50], dw: [0, 50], dg: [0, 50], fl: [0, 50], fr: [0, 50], fb: [0, 100], doc: [0, 50], viet: [0, 50], ngan: [0, 50], pt: [0, 100], cau: [0, 50], cap: [0, 1], max: [0, 50], tru: [0, 100], hien: [0, 1] };
function bucCach_() {
  var L; try { L = JSON.parse(PropertiesService.getScriptProperties().getProperty('BUC_CACH') || '[]'); } catch (e) { return []; }
  L.forEach(function (x) { var c = x.c; if (c && c.dl != null) { ['dw', 'fl', 'fr', 'doc', 'viet', 'ngan'].forEach(function (k) { c[k] = c.dl; }); c.fb = 2 * c.dl; delete c.dl; } if (c && c.tru == null) c.tru = 0; if (c && c.cao == null) c.cao = BUC_CAO; });   /* bản lưu cũ chỉ có một mức cho mọi bài tự luyện */
  return L;
}
function bucCap_(s) { var m = String(s).toLowerCase().replace(/[\s_]+/g, '-').match(/(?:^|[\/-])(pre-starters|starters|movers|flyers|ket|pet|fce)(?=$|[\/\-\d])/); return m ? ['pre-starters', 'starters', 'movers', 'flyers', 'ket', 'pet', 'fce'].indexOf(m[1]) + 1 : 0; }
/* bài cao hơn lớp mấy cấp (0 đến 2); lớp mầm non tính là dưới Pre-starters */
function bucHon_(cap, lop) { var l = bucCap_(lop) || (/tiny|smart|super/i.test(lop) ? 0 : 99); return cap ? Math.max(0, Math.min(2, cap - l)) : 0; }
/* loại bài theo link: [loại, đề, kĩ năng]. fl | fr = làm đủ một kĩ năng của đề thi thử, doc = part đọc dài, ngan = part khác, '' = worksheet */
var BUC_DOC = { movers: ['RW3', 'RW5'], flyers: ['RW3', 'RW5'], ket: ['R2', 'R3'], pet: ['R2', 'R3', 'R4'] };
function bucLoai_(u) {
  if (!isExam_(u)) return ['', '', ''];
  var m = String(u).match(/\/cambridge\/([a-z]+)\/[^#]*#\/?t\/([^\/]+)\/(p|full)\/([a-z]+\d*)/i); if (!m) return ['ngan', '', ''];
  var ma = (/^b\d/i.test(m[4]) ? m[2] : m[4]).toUpperCase(), kn = ma.charAt(0), de = /^b\d/i.test(m[4]) ? '' : m[1] + '/' + m[2];
  if (m[3].toLowerCase() === 'full') return [kn === 'L' ? 'fl' : kn === 'R' ? 'fr' : 'ngan', de, kn];
  return [(BUC_DOC[m[1].toLowerCase()] || []).indexOf(ma) >= 0 ? 'doc' : 'ngan', de, kn === 'W' ? 'R' : kn];
}
/* Mỗi lần nộp, trang làm bài gửi kèm số giây của lần làm đầu và kết quả từng lần (assign/assign.js: tg, lan). Lưu riêng ở TG_TAB, dòng sau cùng của mỗi mã lượt là dòng đúng. */
var TG_TAB = '⏱ Cách làm bài', TG_HEAD = ['Mã lượt làm', 'Giây (lần đầu)', 'Đúng từng lần', 'Lúc'], TG_MAX = 40000;
function tgGhi_(ss, d) {
  var lan = String(d.lan || ''), tg = Math.round(+d.tg); if (!d.id || !(tg >= 0) || !/^\d{1,3}(,\d{1,3}){0,29}$/.test(lan)) return;
  var sh = ss.getSheetByName(TG_TAB);
  if (!sh) { sh = ss.insertSheet(TG_TAB, ss.getNumSheets()); sh.getRange(1, 1, sh.getMaxRows(), TG_HEAD.length).setNumberFormat('@'); sh.getRange(1, 1, 1, TG_HEAD.length).setValues([TG_HEAD]).setFontWeight('bold').setBackground('#fff3c4'); sh.setFrozenRows(1); }
  ddAdd_(sh, [[clean_(d.id, 80), String(Math.min(tg, 86400)), lan, pdLuc_()]]);
}
function tgMap_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TG_TAB), n = sh ? sh.getLastRow() - 1 : 0, k = Math.min(n, TG_MAX), m = {};
  (k > 0 ? sh.getRange(2 + n - k, 1, k, 3).getDisplayValues() : []).forEach(function (r) { m[r[0]] = { tg: +r[1], lan: r[2].split(',').map(Number) }; }); return m;
}
/* số giây ít nhất cho một câu; nhanh hơn là bất thường. Phần nghe phải chờ hết băng nên cần lâu hơn */
/* điểm khích lệ cho bài bé có làm mà chưa đủ mức tính điểm, từ ngày KK_TU. Trong kho code để 0, số thật chỉ có trong bản đang chạy */
var BUC_KK = 0, KK_TU = '2026-12-29';
function bucGiay_(q) { return q.kn === 'L' ? (q.loai === 'fl' ? 15 : 10) : q.loai === 'fr' || q.loai === 'doc' ? 8 : 3; }
/* q.lan = kết quả các lần làm (0 đến 1) theo thứ tự → q.di: kết quả để tính điểm, q.ngo: 1 = bất thường.
   Bài cô giao: lấy lần tốt nhất, được sửa thoải mái. Bài tự luyện: lần đầu từ 90% xét thêm 1 lần làm lại, từ 80% xét thêm 2 lần, dưới 80% thì làm lại tới khi đạt 80%, lúc đó tính như 80 đến 90%.
   Bất thường: làm nhanh quá, hoặc (tự luyện) lần đầu dưới 50% mà lần 2 đúng hết. */
function bucNgo_(q) {
  var a = q.lan, d = a[0], tot = function (n) { return Math.max.apply(null, a.slice(0, n)); };
  if (q.giao) q.di = tot(a.length); else if (d >= 0.9) q.di = tot(2); else if (d >= 0.8) q.di = tot(3); else q.di = tot(a.length) >= 0.8 ? Math.min(0.89, tot(a.length)) : d;
  q.ngo = q.nhanh || (!q.giao && q.ro && d < 0.5 && a[1] >= 1) ? 1 : 0;
}
/* chấm một danh sách việc { id, d, o, n, di, so, giao, cap, l, loai, de, kn } theo cách của từng ngày → { bé: { t: điểm, w, v, x: số bài được tính, bo: số bài không tính, tb } }.
   Đã làm đủ kĩ năng của một đề thì các part lẻ của chính đề đó không cộng thêm; bài cô giao mà là đề Cambridge thì lấy điểm cao hơn. office/cachtinh.js có bản giống hệt để xem thử, sửa thì sửa cả hai */
function bucCham_(viec, cachNgay) {
  var by = {}, dem = {}, du = {}, cap2 = {};
  var diem = function (x) {
    var c = cachNgay(x.d); if (!c) return x.loai === 'viet' ? 0 : 1; if (x.o === 'v') return c.dv; if (x.di * 100 + 1e-6 < c.pt) return 0;
    if (!x.giao && (x.so < c.cau || (c.cap && x.cap && x.cap < x.l))) return 0;
    var p = x.loai ? c[x.loai] : c.dw; return x.giao ? Math.max(c.dg, p) : p;   /* điểm chưa trừ */
  };
  var kk = function (x, c) { return BUC_KK && c && x.d >= KK_TU && x.o !== 'v' && !x.ngo && x.di * 100 + 1e-6 < c.pt && (x.giao || !(x.so < c.cau || (c.cap && x.cap && x.cap < x.l))); };
  viec.forEach(function (x) { if ((x.loai === 'fl' || x.loai === 'fr') && cachNgay(x.d) && diem(x)) du[x.id + '|' + x.de + '|' + x.kn] = 1; });
  viec.forEach(function (x) {
    var b = by[x.id] || (by[x.id] = { t: 0, w: 0, v: 0, x: 0, bo: 0, ng: 0, s: 0, m: 0 }), c = cachNgay(x.d), p = diem(x), full = x.loai === 'fl' || x.loai === 'fr', k = x.id + '|' + x.d;
    if (c && p && !full && x.de && du[x.id + '|' + x.de + '|' + x.kn]) p = 0;
    if (c && p && c.max && x.o !== 'v' && !x.giao && !full) { dem[k] = (dem[k] || 0) + 1; if (dem[k] > c.max) p = 0; }
    if (!p && kk(x, c) && !(!full && x.de && du[x.id + '|' + x.de + '|' + x.kn])) {   /* điểm khích lệ: bài chưa đủ mức tính điểm. Không vào điểm trung bình; tự luyện vẫn theo số bài tối đa một ngày */
      if (x.giao || !c.max || (dem[k + '|kk'] = (dem[k + '|kk'] || 0) + 1) <= c.max) { b.t += BUC_KK * x.n; b.kk = (b.kk || 0) + 1; return; }
    }
    if (!p) { b.bo += x.n; return; }
    if (c && full) { var e = x.id + '|' + x.de, q = cap2[e] || (cap2[e] = {}); if (!q[x.kn]) q[x.kn] = p; if (q.L && q.R && !q.xong) { q.xong = 1; p = c.fb - (x.kn === 'L' ? q.R : q.L); } }
    if (c && x.ngo) { b.ng++; if (c.tru) p = Math.round(p * (100 - c.tru) / 100); }
    if (c && c.cao && x.hon && !x.ngo && x.di >= 0.9 - 1e-9 && x.d >= CAO_TU) p += c.cao * x.hon;   /* thưởng bài cấp cao hơn */
    b.t += p * x.n; b[x.o] += x.n; if (x.o !== 'v') { b.s += x.di; b.m++; }
  });
  Object.keys(by).forEach(function (i) { var b = by[i]; b.tb = b.m ? b.s / b.m : 0; });
  return by;
}
/* món Boo của mỗi bé thu hoạch trong kỳ: { bé: [[loại món 1 đến 10, số món]…] }, 3 loại nhiều nhất. Loại món theo % đúng, giống diem() trong assign/mon-boo.js */
function bucMon_(viec) {
  var o = {}; viec.forEach(function (x) { if (x.o === 'v' || x.di == null) return; var d = Math.max(1, Math.min(10, Math.round(x.di * 10))), m = o[x.id] || (o[x.id] = {}); m[d] = (m[d] || 0) + 1; });
  Object.keys(o).forEach(function (i) { o[i] = Object.keys(o[i]).map(function (d) { return [+d, o[i][d]]; }).sort(function (a, b) { return b[1] - a[1] || b[0] - a[0]; }).slice(0, 3); }); return o;
}
function bucAdmin_(d) { var err = auth_(d); return err || (CENTER_ROLES[clean_(d.gv, 60)] === 'admin' && !d.xem ? '' : 'Chỉ tài khoản Tổng xem được phần này.'); }
function bucSach_(c) { var o = {}; Object.keys(BUC_CO).forEach(function (k) { var n = Math.round(+(c || {})[k]); o[k] = Math.max(BUC_CO[k][0], Math.min(BUC_CO[k][1], n || 0)); }); return o; }
function bucCd_(d) {
  var err = bucAdmin_(d); if (err) return { ok: false, error: err };
  var now = new Date(), o = bucTinh_(now, true), t2 = o.ky.tuan[0];
  return { ok: true, nay: ymd_(now), t2: t2, sau: addDays_(o.ky.tuan[1], 1), cach: bucCach_(), dau: BUC_DAU && Object.assign({ cao: BUC_CAO }, BUC_DAU), kk: [BUC_KK, KK_TU], ky: o.ky, be: o.be, viec: o.viec };
}
function bucLuu_(d) {
  var err = bucAdmin_(d); if (err) return { ok: false, error: err };
  var now = new Date(), nay = ymd_(now), tuan = bucTuan_(bucW_(now)), tu = { thang: nay.slice(0, 7) + '-01', tuan: tuan[0], sau: addDays_(tuan[1], 1) }[d.tu]; if (!tu) return { ok: false, error: 'Chưa chọn ngày bắt đầu.' };
  var c = d.c ? bucSach_(d.c) : null; if (c && !(c.dv + c.dw + c.dg + c.fl + c.fr + c.doc + c.viet + c.ngan)) return { ok: false, error: 'Cần ít nhất một loại bài có điểm.' };
  return gyKhoa_(function () {
    var L = bucCach_().filter(function (x) { return x.tu < tu; }), cu = L.filter(function (x) { return x.tu < addDays_(nay, -100); });
    if (cu.length > 1) L = L.slice(cu.length - 1);
    L.push({ tu: tu, c: c }); PropertiesService.getScriptProperties().setProperty('BUC_CACH', JSON.stringify(L));
    CacheService.getScriptCache().removeAll(['buc1t', 'bucdang', 'khoasap']);   /* lượt mở web kế tiếp tính lại ngay */
    return { ok: true, cach: L };
  });
}
function bucTinh_(now, rieng) {
  var nay = ymd_(now), tuan = bucTuan_(bucW_(now)), th = bucThg_(bucW_(now)), thT = bucThgT_(th);
  var ky = { tuan: tuan, tuanT: tuan === BUC_DON ? BUC_DONT : bucTuan_(addDays_(tuan[0], -1)), thang: bucThgKy_(th), thangT: bucThgKy_(thT) };
  var khoa = rieng && rieng.tu ? rieng : null, tuCu = khoa ? khoa.tu : ky.thangT[0], soTuan = khoa ? Math.min(30, Math.ceil((+now - +new Date(khoa.tu + 'T00:00:00+07:00')) / 6048e5) + 1) : BUC_TUAN;   /* khoa: vinh danh theo khoá học (khTinh_) cần đọc từ buổi đầu của khoá */
  var ro = khoa ? khoa.ro : roster_(), ten = {}, lopCua = function (t) { var k = fbKey_(t); return [k, k.replace(/^GRF/, ''), 'GRF' + k].filter(function (x) { return ro[x]; })[0] || ''; };
  /* bé trong DS HS: đúng họ tên, hoặc bé gõ tên ngắn mà trong lớp chỉ có một bé trùng */
  var beCua = function (lop, n, nick) {
    var k = lopCua(lop), a = vnKey_(n), b = vnKey_(nick); if (!k) return khoa ? null : beDoi(lop, a, b);   /* lớp cũ đã kết thúc */
    var ds = ro[k], hop = ds.filter(function (x) { return vnKey_(x[0]) === a; });
    if (hop.length > 1 && b) hop = hop.filter(function (x) { return vnKey_(x[2]) === b; });
    if (!hop.length && a && a.indexOf(' ') < 0) hop = ds.filter(function (x) { return vnKey_(x[2]) === a || vnKey_(x[1]) === a; });
    if (!hop.length && a) hop = ds.filter(function (x) { return vnKey_(x[1]) === a && (!b || vnKey_(x[2]) === b); });
    if (hop.length !== 1) return khoa ? null : beDoi(lop, a, b);
    var id = vnKey_(hop[0][0]) + '|' + vnKey_(hop[0][2]);
    if (!ten[id]) ten[id] = { k: hop[0][2] || hop[0][1], l: String(lop).trim() };
    return id;
  };
  /* bé vừa đổi lớp: bài nộp ở lớp cũ, DS HS đã ghi lớp mới. Tìm trong toàn trung tâm, chỉ nhận khi khớp đúng 1 bé (họ tên, hoặc tên gọi kèm nickname); bảng ghi lớp đang học */
  var moiLop = null, tenLop = {}, beDoi = function (lop, a, b) {
    if (!moiLop) { moiLop = {}; try { var cl = CacheService.getScriptCache().get('classes'); (cl ? JSON.parse(cl) : classList_()).classes.forEach(function (x) { tenLop[fbKey_(x.lop).replace(/^GRF/, '')] = x.lop; }); } catch (e) { console.error(e); } Object.keys(ro).forEach(function (k) { ro[k].forEach(function (x) {
      var id = vnKey_(x[0]) + '|' + vnKey_(x[2]), N = vnKey_(x[2]), v = [vnKey_(x[0]) + '|' + N]; if (vnKey_(x[0]).split(' ').length > 2) v.push(vnKey_(x[0]) + '|'); if (N) v.push(vnKey_(x[1]) + '|' + N);
      v.forEach(function (y) { (moiLop[y] || (moiLop[y] = {}))[id] = [x, k]; }); }); }); }
    var L = moiLop[a + '|' + b] || {}, i = Object.keys(L); if (!a || i.length !== 1) return null;
    if (!ten[i[0]]) { var x = L[i[0]]; ten[i[0]] = { k: x[0][2] || x[0][1], l: tenLop[x[1].replace(/^GRF/, '')] || String(lop).trim() }; }
    return i[0];
  };
  var lam = {}; try { lam = tgMap_(); } catch (e) { console.error(e); }
  var viec = [], bai = {}, chat = {}, cu = +now - 3 * 864e5;
  var noi = function (id, o, t, ex, n, at) {
    if (!(at >= cu) || at > +now + 36e5) return;
    var k = id + '|' + o + '|' + t + '|' + ymd_(new Date(at)), x = chat[k] || (chat[k] = { id: id, o: o, t: t, e: {}, at: 0 }); x.e[ex] = n; x.at = Math.max(x.at, at);
  };
  var tenBai = function (r, u) { var m = u.match(/\/cambridge\/([a-z]+)\//i); return m ? 'Cambridge ' + (/^(ket|pet|fce)$/i.test(m[1]) ? m[1].toUpperCase() : titleVi_(m[1])) : isExam_(u) ? 'IELTS' : /day/i.test(dayOf_(u, r[C.task]).t) ? dayOf_(u, r[C.task]).t.slice(0, 30) : 'worksheet'; };
  var doc = function (ss) {
    if (!ss) return;
    for (var w = soTuan - 1; w >= 0; w--) {
      var sh = ss.getSheetByName(weekTitle_(moiThu2_(new Date(+now - w * 7 * 864e5)))); if (!sh) continue;
      dataRows_(sh).forEach(function (r) {
        if (!(r[C.date] instanceof Date) || !(+r[C.total] > 0) || r[C.last] === '' || !(+r[C.last] > 0 || +r[C.first] > 0) || /^Đã làm 0\//.test(r[C.sec])) return;
        var id = beCua(r[C.cls], r[C.name], r[C.nick]); if (!id) return;
        var u = String(r[C.url]), ex = id + '|' + u.replace(/[?#].*$/, '') + '|' + (u.match(/#.*$/) || [''])[0] + '|' + (/\/bai-\d+\//.test(u) ? '' : String(r[C.sec]).replace(/ · (Lần|Sửa) .*$/, ''));
        var d = ymd_(r[C.date]), w = bucW_(+r[C.date]), q = bai[ex], giao = String(r[C.gv]).trim() ? 1 : 0, di = Math.min(1, Math.max(+r[C.first] || 0, +r[C.last]) / +r[C.total]), T = +r[C.total], L = lam[String(r[C.id])], cu = String(r[C.sec]).match(/(?:Lần 1|Sửa \d+): \d+\/\d+/g);
        /* các lần làm: theo tab TG_TAB, hoặc dòng "Lần 1 … Sửa 1 …" của bài lesson plan, hoặc chỉ biết lần đầu và lần cuối (bài nộp trước khi có tab này) */
        var lan = (L ? L.lan : cu ? cu.map(function (x) { return +x.match(/: (\d+)/)[1]; }) : [r[C.first] === '' ? +r[C.last] : +r[C.first], +r[C.last]]).map(function (x) { return Math.min(1, x / T); });
        noi(id, isExam_(u) ? 'x' : 'w', tenBai(r, u), ex, 1, +r[C.date]);
        if (!q) { q = bai[ex] = { id: id, d: d, w: w, ds: [],  o: isExam_(u) ? 'x' : 'w', n: 1, di: di, so: +r[C.total], giao: giao, cap: bucCap_(u.replace(/^.*?\/peekabooworksheets/, '').replace(/[?#].*$/, '')), l: bucCap_(String(r[C.cls]).trim()) }; q.hon = bucHon_(q.cap, String(r[C.cls]).trim()); q.ro = 1; var lo = bucLoai_(u); q.loai = lo[0]; q.de = lo[1]; q.kn = lo[2]; viec.push(q); } else { if (d < q.d) q.d = d; if (w < q.w) q.w = w; q.so = Math.max(q.so, +r[C.total]); q.giao = q.giao || giao; }
        var idL = String(r[C.id]) || r[C.date], cuL = q.ds.filter(function (y) { return y[2] === idL; })[0]; if (cuL) { cuL[0] = Math.min(cuL[0], +r[C.date]); if (lan.length >= cuL[1].length) cuL[1] = lan; } else q.ds.push([+r[C.date], lan, idL]);   /* bài lesson plan làm tiếp ở tuần sau vẫn cùng một mã lượt */ if (!L && !cu) q.ro = 0; if (L && T >= 4 && L.tg < T * bucGiay_(q)) q.nhanh = 1;
      });
    }
  };
  doc(SpreadsheetApp.getActiveSpreadsheet()); try { doc(examBook_(false)); } catch (e) { console.error(e); }
  viec.forEach(function (q) { q.lan = q.ds.sort(function (a, b) { return a[0] - b[0]; }).reduce(function (a, x) { return a.concat(x[1]); }, []); bucNgo_(q); });
  vidRows_().forEach(function (r) { if (r[VD.ngay] < tuCu || !(+r[VD.v] > 0)) return; var id = beCua(r[VD.lop], r[VD.ten], r[VD.nick]); if (!id) return; var ghi = moiLuc_(r[VD.at]), wv = ghi && ghi - moiLuc_(r[VD.ngay]) < 8 * 864e5 ? bucW_(ghi) : ''; viec.push({ id: id, d: r[VD.ngay], w: wv > r[VD.ngay] ? wv : r[VD.ngay], o: 'v', n: +r[VD.v] }); if (r[VD.ngay] >= ymd_(new Date(cu))) noi(id, 'v', String(r[VD.loai] || ''), r[VD.id] || r[VD.at], +r[VD.v], moiLuc_(r[VD.at])); });
  /* bài writing: mỗi đề viết tính một lần, từ lần gửi đầu (tab "✍️ Bài viết"; phần này chỉ có trong bản đang chạy) */
  var daViet = {}; if (typeof bvRows_ === 'function') bvRows_().forEach(function (r) {
    var d = String(r[BV.at]).slice(0, 10); if (!r[BV.id] || !(d >= tuCu) || (!r[BV.anhBe] && +r[BV.tu] < 5)) return;
    var id = beCua(r[BV.lop], r[BV.ten], r[BV.nick]), k = id + '|' + urlKey_(r[BV.url]); if (!id || daViet[k]) return; daViet[k] = 1;
    viec.push({ id: id, d: d, w: bucW_(moiLuc_(r[BV.at])), o: 'x', n: 1, di: 1, so: 99, giao: 1, cap: 0, l: 0, loai: 'viet', de: '', kn: '' });
  });
  viec.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; });
  if (khoa) return viec;
  if (rieng) {   /* Dashboard: đủ dữ liệu để xem thử ngay trên máy */
    var ids = Object.keys(ten), so = {}; ids.forEach(function (i, n) { so[i] = n; });
    return { ky: ky, be: ids.map(function (i) { return [ten[i].k, ten[i].l]; }), viec: viec.filter(function (x) { return x.d >= ky.thangT[0]; }).map(function (x) { return [so[x.id], x.d, x.o, x.n, x.di == null ? 1 : Math.round(x.di * 1000) / 1000, x.so || 0, x.giao || 0, x.cap || 0, x.l || 0, x.loai || '', x.de || '', x.kn || '', x.ngo || 0, x.w, x.hon || 0, bucTuan_(x.w)[0]]; }) };
  }
  var cach = bucCach_(), cachNgay = function (d) { var c = null; cach.forEach(function (x) { if (x.tu <= d) c = x.c; }); return c; };
  var nang = {}; try { nang = booNang_(); } catch (e) { console.error(e); }   /* cỡ Boo trên bục */
  var ra = { ok: true, luc: Utilities.formatDate(now, TZ, 'HH:mm dd/MM') };
  /* tháng: cộng điểm của từng tuần, nên đúng bằng tổng các bảng tuần */
  var cong = function (by, b, i) { var o = by[i] || (by[i] = { t: 0, v: 0, w: 0, x: 0, s: 0, m: 0 }); ['t', 'v', 'w', 'x', 's', 'm'].forEach(function (c) { o[c] += b[c] || 0; }); };
  var chamThang = function (vk) { var T = {}, by = {}; vk.forEach(function (x) { var t = bucTuan_(x.w)[0]; (T[t] = T[t] || []).push(x); }); Object.keys(T).forEach(function (t) { var b = bucCham_(T[t], cachNgay); Object.keys(b).forEach(function (i) { cong(by, b[i], i); }); }); Object.keys(by).forEach(function (i) { by[i].tb = by[i].m ? by[i].s / by[i].m : 0; }); return by; };
  var xep = function (a, b) { return b.t - a.t || b.tb - a.tb || b.v - a.v || String(a.k).localeCompare(String(b.k)); }, du = {};
  Object.keys(ky).forEach(function (k) {
    /* có cách tính riêng thì chỉ gửi tổng điểm (hoặc không gửi số nào), không gửi số từng loại để không lộ cách tính */
    var vk = viec.filter(function (x) { return x.w >= ky[k][0] && x.w <= ky[k][1]; }), by = /^thang/.test(k) ? chamThang(vk) : bucCham_(vk, cachNgay), an = bucMon_(vk), c = cachNgay(ky[k][1] < nay ? ky[k][1] : nay);
    var ds = Object.keys(by).filter(function (i) { return by[i].t > 0; }).map(function (i) { var b = by[i]; b.i = i; b.an = an[i] || []; b.g = nang[i] || 0; b.k = ten[i].k; b.l = ten[i].l; return b; })
      .sort(xep); du[k] = ds;
    ra[k] = { tu: ky[k][0], den: ky[k][1], n: ds.length, ds: ds.slice(0, BUC_MAX).map(function (b) { return c ? [b.k, b.l, 0, 0, 0, c.hien ? b.t : '', b.an, b.g] : [b.k, b.l, b.w, b.v, b.x, b.t, b.an, b.g]; }) };
  });
  ra.chat = Object.keys(chat).map(function (k) { return chat[k]; }).sort(function (a, b) { return b.at - a.at; }).slice(0, BUC_CHAT)
    .map(function (x) { return [ten[x.id].k, ten[x.id].l, x.o, x.t, Object.keys(x.e).reduce(function (s, e) { return s + x.e[e]; }, 0), x.at]; });
  try { ra.khoa = khWeb_(now); } catch (e) { console.error(e); ra.khoa = []; }
  var kho = PropertiesService.getScriptProperties(), cu5 = {}, chot = null;
  if (ky.tuanT !== BUC_DONT) {   /* tuần vừa chốt: lần tính đầu tiên sau 16h thứ Bảy là kết quả cuối */
    try { chot = JSON.parse(kho.getProperty('BUC_TCHOT') || 'null'); } catch (e) {}
    if (chot && chot.den === ky.tuanT[1]) ra.tuanT = chot; else if (ra.tuanT.ds.length) kho.setProperty('BUC_TCHOT', JSON.stringify(ra.tuanT));
  }
  /* mỗi tháng lưu lại 3 bạn cao nhất (tháng 12/2026: 5 bạn) để các tháng sau xem lại; chốt cùng lúc với tuần cuối của tháng, chốt rồi không đổi */
  try { cu5 = JSON.parse(kho.getProperty('BUC_THANG') || '{}'); } catch (e) { cu5 = null; }
  if (cu5) {
    if (!cu5[thT] && ra.thangT.ds.length) { cu5[thT] = ra.thangT.ds.slice(0, thT < '2027-01' ? 5 : 3); try { dthGhi_(thT, du.thangT); kho.setProperty('BUC_THANG', JSON.stringify(cu5)); } catch (e) { console.error(e); } }
    if (cu5[thT]) ra.thangT.ds = cu5[thT];
    ra.cac = Object.keys(cu5).sort().reverse().slice(0, 24).map(function (t) { return { th: t, ds: cu5[t] }; });
  } else ra.cac = [];
  try { bucQuyTinh_(); } catch (e) { console.error(e); }
  return ra;
  /* quý: các tháng đã chốt + tháng đang chạy. Quý vừa xong lưu 3 bạn cao nhất ở BUC_QUY kèm cân nặng Boo lúc chốt, không đổi nữa */
  function bucQuyTinh_() {
    var q = bucQuy_(th), q0 = q || '2027-Q1', M = bucQuyM_(q0), luu = null, B = dthDoc_(), coDiem = (cachNgay(nay) || { hien: 1 }).hien;
    var lay = function (Q, dang) {
      var by = {}, ms = bucQuyM_(Q); B.forEach(function (r) { if (ms.indexOf(r[0]) < 0) return; var tb = +r[5] || 0; cong(by, { t: +r[4] || 0, v: +r[6] || 0, s: tb, m: 1 }, r[1]); by[r[1]].k = r[2]; by[r[1]].l = r[3]; });
      if (dang) du.thang.forEach(function (b) { cong(by, { t: b.t, v: b.v, s: b.tb, m: 1 }, b.i); });
      return Object.keys(by).map(function (i) { var b = by[i]; b.tb = b.m ? b.s / b.m : 0; if (ten[i]) { b.k = ten[i].k; b.l = ten[i].l; } b.g = nang[i] || 0; return b; }).sort(xep);
    };
    var gon = function (ds, n) { return ds.slice(0, n).map(function (b) { return [b.k, b.l, 0, 0, 0, coDiem ? b.t : '', [], b.g]; }); }, ds = q ? lay(q, 1) : [];
    ra.quy = { q: q0, tu: bucThgKy_(M[0])[0], den: bucThgKy_(M[2])[1], n: ds.length, ds: gon(ds, BUC_MAX) };
    luu = JSON.parse(kho.getProperty('BUC_QUY') || '{}'); var qT = q && bucQuyT_(q);
    if (qT >= '2027-Q1' && !luu[qT] && B.some(function (r) { return r[0] === bucQuyM_(qT)[2]; })) { luu[qT] = gon(lay(qT), 3); kho.setProperty('BUC_QUY', JSON.stringify(luu)); }
    if (luu[qT]) ra.quyT = { q: qT, tu: bucThgKy_(bucQuyM_(qT)[0])[0], den: bucThgKy_(bucQuyM_(qT)[2])[1], ds: luu[qT] };
    ra.cacQ = Object.keys(luu).sort().reverse().slice(0, 8).map(function (k) { return { q: k, ds: luu[k] }; });
  }
}
/* ===== 🏆 Vinh danh theo khoá học =====
   Lớp dạy tới buổi cuối (24 hoặc 30, xem Lịch dạy) thì cộng điểm từng bé từ buổi 1 tới ngày đó, theo cách tính đang dùng, rồi xếp hạng trong lớp. Bằng điểm thì cùng hạng.
   Kết quả nằm ở tab KH_TAB (có họ tên, chỉ trung tâm xem). Trang học sinh chỉ nhận nickname và điểm của hạng 1, 2, 3 (khWeb_).
   Hạng tự chốt sau 3 ngày (chờ nhập nốt video), hoặc ngay khi bấm "Đã múc scoops". Trang văn phòng và Dashboard: office/khoahoc.js (khoa_ds, khoa_muc). */
var KH_TAB = '🏆 Vinh danh khoá', KH_HEAD = ['Lớp', 'Từ', 'Đến', 'Số buổi', 'Thứ hạng (đừng sửa tay)', 'Chốt lúc', 'Múc scoops lúc', 'Người ghi'];
var KH = { lop: 0, tu: 1, den: 2, buoi: 3, ds: 4, chot: 5, muc: 6, ng: 7 }, KH_CHO = 3, KH_SAP = 14, KH_WEB = 90, KH_TU = '2027-01-01';   /* KH_TU: chỉ tính lớp kết khoá từ ngày này */
function khSheet_(make) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(KH_TAB); if (sh || !make) return sh;
  sh = ss.insertSheet(KH_TAB, ss.getNumSheets()); sh.getRange(1, 1, sh.getMaxRows(), KH_HEAD.length).setNumberFormat('@');
  sh.getRange(1, 1, 1, KH_HEAD.length).setValues([KH_HEAD]).setFontWeight('bold').setBackground('#fff3c4'); sh.setFrozenRows(1); return sh;
}
function khRows_() { return ddRows_(khSheet_(), KH_HEAD); }
/* các khoá vừa xong hoặc sắp xong: [{ lop, tu, den, buoi: tổng số buổi, da: số buổi đã dạy, xong }] */
function khLop_(now) {
  var book = SpreadsheetApp.openById(SCHED_ID), nay = ymd_(now), t0 = +nay.slice(0, 4) * 12 + +nay.slice(5, 7) - 1, map = {};
  for (var k = -6; k <= 1; k++) { var y = Math.floor((t0 + k) / 12), m = (t0 + k) % 12 + 1, sh = book.getSheetByName(lichTabName_(y, m)); if (sh) parseSchedule_(sh.getDataRange().getDisplayValues(), y, m, map); }
  return Object.keys(map).map(function (x) {
    var o = map[x], tot = lcTotal(o.lop); if (/^BỔ TRỢ/.test(o.lop) || !o.nd || !o.d0) return null;
    return { lop: o.lop, tu: ymd_(o.d1 || o.d0), den: ymd_(o.nd), buoi: tot, da: o.buoi, du: o.nx >= tot };
  }).filter(function (o) { if (!o || !o.du) return false; o.xong = o.den <= nay; return o.den >= KH_TU && o.den >= addDays_(nay, -KH_SAP) && o.den <= addDays_(nay, KH_SAP); });
}
/* các bé của những lớp đang xét, kể cả lớp văn phòng đã bấm kết khoá (roster_ chỉ giữ lớp đang học) */
function khRo_(L) {
  var ro = JSON.parse(JSON.stringify(roster_())), ss = SpreadsheetApp.openById(DSHS_ID), sh = ss.getSheetByName('DS HS'), n = sh.getLastRow() - 1, can = {}, them = {};
  L.forEach(function (o) { var k = fbKey_(o.lop); if (![k, k.replace(/^GRF/, ''), 'GRF' + k].some(function (x) { return (ro[x] || []).length; })) can[k] = 1; });
  if (n > 0 && Object.keys(can).length) {
    var ten = sh.getRange(2, 3, n, 1).getDisplayValues(), lop = sh.getRange(2, 8, n, 1).getDisplayValues(), nghi = sh.getRange(2, 20, n, 1).getDisplayValues();
    for (var i = 0; i < n; i++) {
      var k = lop[i][0] && dsKey_(lop[i][0]); if (!ten[i][0] || !can[k] || isOff_(nghi[i][0])) continue;
      var m = String(ten[i][0]).match(/^(.*?)\s*\(([^)]*)\)\s*$/), full = titleVi_((m ? m[1] : ten[i][0]).trim());
      (them[k] = them[k] || []).push([full, givenOf_(full), m ? tenNk_(m[2]) : '']);
    }
  }
  Object.keys(them).forEach(function (k) { ro[k] = them[k]; }); return ro;
}
/* xếp hạng: [{ lop, tu, den, buoi, da, xong, be: [{ ten, nick, goi, h, t, bai, v, vi }] }] */
function khTinh_(now, L) {
  if (!L.length) return [];
  var ro = khRo_(L), nay = ymd_(now), viec = bucTinh_(now, { tu: L.reduce(function (a, o) { return o.tu < a ? o.tu : a; }, nay), ro: ro }), c = null;
  bucCach_().forEach(function (x) { if (x.tu <= nay) c = x.c; });   /* cả khoá dùng một cách tính, để bài đầu khoá và cuối khoá có giá như nhau */
  return L.map(function (o) {
    var k = fbKey_(o.lop), ds = ro[k] || ro[k.replace(/^GRF/, '')] || ro['GRF' + k] || [], trong = viec.filter(function (x) { return x.d >= o.tu && x.d <= o.den; }), by = bucCham_(trong, function () { return c; }), viet = {};
    if (c && c.viet) trong.forEach(function (x) { if (x.loai === 'viet') viet[x.id] = (viet[x.id] || 0) + 1; });
    var be = ds.map(function (x) { var id = vnKey_(x[0]) + '|' + vnKey_(x[2]), b = by[id] || { t: 0, w: 0, v: 0, x: 0 }, vi = viet[id] || 0; return { ten: x[0], nick: x[2], goi: x[2] || x[1], t: b.t, bai: b.w + b.x - vi, v: b.v, vi: vi, ng: b.ng || 0 }; })
      .sort(function (a, b) { return b.t - a.t || String(a.goi).localeCompare(String(b.goi)); });
    be.forEach(function (b, i) { b.h = i && be[i - 1].t === b.t ? be[i - 1].h : i + 1; });
    return Object.assign({ be: be }, o);
  });
}
function khDoc_(r) { var be = []; try { be = JSON.parse(r[KH.ds] || '[]'); be.forEach(function (b) { if (b.goi === b.nick) b.goi = tenNk_(b.goi); b.nick = tenNk_(b.nick); }); } catch (e) {} return { lop: r[KH.lop], tu: r[KH.tu], den: r[KH.den], buoi: +r[KH.buoi], da: +r[KH.buoi], xong: true, chot: r[KH.chot], muc: r[KH.muc], ng: r[KH.ng], be: be }; }
/* tính lại các khoá chưa chốt, ghi khoá đã xong vào tab. Trả các khoá sắp xong. Tối đa 30 phút tính một lần vì phải đọc bài của cả khoá */
function khCapNhat_(now) {
  var cache = CacheService.getScriptCache(), hit = cache.get('khoasap'); if (hit) return JSON.parse(hit);
  cache.put('khoasap', '[]', 300);   /* đang tính: lượt khác không tính trùng */
  var nay = ymd_(now), da = {}; khRows_().forEach(function (r) { if (r[KH.chot]) da[fbKey_(r[KH.lop])] = 1; });
  var ds = khTinh_(now, khLop_(now).filter(function (o) { return !da[fbKey_(o.lop)]; })), xong = ds.filter(function (o) { return o.xong && o.be.some(function (b) { return b.t > 0; }); });
  if (xong.length) pdKhoa_(function () {
    var sh = khSheet_(true), rows = khRows_(), moi = [];
    xong.forEach(function (o) {
      var i = -1; rows.forEach(function (r, j) { if (fbKey_(r[KH.lop]) === fbKey_(o.lop)) i = j; }); if (i >= 0 && rows[i][KH.chot]) return;
      var row = [o.lop, o.tu, o.den, String(o.buoi), JSON.stringify(o.be), addDays_(o.den, KH_CHO) < nay ? pdLuc_() : '', '', ''];
      if (i >= 0) ddPut_(sh, i, row); else moi.push(row);
    });
    ddAdd_(sh, moi);
  });
  var sap = ds.filter(function (o) { return !o.xong; }); try { cache.put('khoasap', JSON.stringify(sap), 1800); } catch (e) {} return sap;
}
/* phần công khai: chỉ nickname, hạng 1 đến 3, và tổng điểm nếu bục đang hiện điểm */
function khWeb_(now) {
  try { khCapNhat_(now); } catch (e) { console.error(e); }
  var nay = ymd_(now), c = null; bucCach_().forEach(function (x) { if (x.tu <= nay) c = x.c; });
  return khRows_().map(khDoc_).filter(function (o) { return o.den >= addDays_(nay, -KH_WEB) && o.den <= nay; }).sort(function (a, b) { return a.den < b.den ? 1 : a.den > b.den ? -1 : 0; }).slice(0, 20).map(function (o) {
    return { l: o.lop, tu: o.tu, den: o.den, moi: o.den >= addDays_(nay, -2) ? 1 : 0, ds: o.be.filter(function (b) { return b.h <= 3 && b.t > 0; }).slice(0, 6).map(function (b) { return [b.goi, b.h, c && !c.hien ? '' : b.t]; }) };
  }).filter(function (o) { return o.ds.length; });
}
function khoaDs_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var now = new Date(), sap = khCapNhat_(now);
  return { ok: true, nay: ymd_(now), xong: khRows_().map(khDoc_).sort(function (a, b) { return a.den < b.den ? 1 : a.den > b.den ? -1 : 0; }).slice(0, 60), sap: sap };
}
function khoaMuc_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var k = fbKey_(clean_(d.lop, 60));
  return pdKhoa_(function () {
    var sh = khSheet_(), rows = khRows_(), i = -1; rows.forEach(function (r, j) { if (fbKey_(r[KH.lop]) === k) i = j; }); if (i < 0) return { ok: false, error: 'Chưa thấy khoá này, tải lại trang rồi thử lại nhé.' };
    var r = rows[i]; r[KH.muc] = d.muc ? pdLuc_() : ''; r[KH.ng] = d.muc ? ai_(d) : ''; if (d.muc && !r[KH.chot]) r[KH.chot] = r[KH.muc];
    ddPut_(sh, i, r); return { ok: true, o: khDoc_(r) };
  });
}
/* giữ bản cũ để trả ngay; quá 2 phút thì một lượt gọi tính lại, các lượt khác vẫn nhận bản cũ */
function buc_() {
  var cache = CacheService.getScriptCache(), hit = cache.get('buc1'), at = +cache.get('buc1t') || 0;
  if (hit && (Date.now() - at < 12e4 || cache.get('bucdang'))) return hit;
  cache.put('bucdang', '1', 90);
  var out = JSON.stringify(bucTinh_(new Date())); try { cache.put('buc1', out, 21600); cache.put('buc1t', String(Date.now()), 21600); } catch (e) {}
  cache.remove('bucdang'); return out;
}

/* ===== Pop-up "Ai đang truy cập" (assign/vao-web.js) =====
   hs_lop: mã lớp đúng → tên gọi các bé và nickname đã xáo trộn (hai danh sách rời, không ghép cặp). hs_vao: tên + nickname khớp một bé → học sinh Peekaboo.
   Không trả họ tên đầy đủ. Mỗi máy sai 5 mã thì đợi 15 phút; cả web sai quá 200 mã trong 1 giờ thì tạm khoá 1 giờ, để không ai dò lớp được. */
var VW_SAI = 5, VW_SAI_TONG = 200;
function vwDem_(k, giay) { var c = CacheService.getScriptCache(), n = (+c.get(k) || 0) + 1; c.put(k, String(n), giay); return n; }
function vwLop_(lop) {
  lop = clean_(lop, 40).toUpperCase(); var k = fbKey_(lop); if (!/\d$/.test(k) || k === 'ENGLISHCLUB') return null;
  var ds = rosterOf_(lop); if (!ds.length) return null;
  var c = CacheService.getScriptCache(), hit = c.get('classes'), L = [];
  try { L = (hit ? JSON.parse(hit) : classList_()).classes || []; } catch (e) {}
  var x = L.filter(function (y) { return fbKey_(y.lop) === k; })[0] || L.filter(function (y) { return sameClass_(y.lop, lop); })[0];
  return { lop: x ? x.lop : lop, ds: ds };
}
function hsLop_(d) {
  var c = CacheService.getScriptCache(), may = 'vw' + String(d.may || '').replace(/[^\w-]/g, '').slice(0, 40);
  if (+c.get(may) >= VW_SAI || +c.get('vwtong') >= VW_SAI_TONG) return { ok: false, doi: 1 };
  var o = vwLop_(d.lop);
  if (!o) { vwDem_('vwtong', 3600); return { ok: false, doi: vwDem_(may, 900) >= VW_SAI ? 1 : 0 }; }
  var mot = function (i) { var co = {}; return o.ds.map(function (x) { return x[i]; }).filter(function (v) { if (!v || co[v]) return false; co[v] = 1; return true; }); };
  var nick = mot(2); for (var i = nick.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = nick[i]; nick[i] = nick[j]; nick[j] = t; }
  return { ok: true, lop: o.lop, ten: mot(1).sort(function (a, b) { return a.localeCompare(b); }), nick: nick, trong: o.ds.some(function (x) { return !x[2]; }) };
}
function vwBe_(o, d) { var n = vnKey_(clean_(d.n, 60)), k = vnKey_(clean_(d.k, 30)); return o && o.ds.filter(function (x) { return vnKey_(x[1]) === n && vnKey_(clean_(x[2], 30)) === k; })[0]; }
/* bé tự gõ tên trên trang bài (không chọn trong danh sách): gõ đủ họ tên, viết liền, không dấu, sai nickname, hoặc đảo tên với nickname. Chỉ nhận khi trong lớp có đúng một bé khớp.
   Chỉ dùng để ghi điểm, tính lượt quay và nuôi Boo; đăng nhập (hs_vao) vẫn phải khớp đúng bằng vwBe_ */
function beGo_(ds, ten, nick) {
  var n = vnKey_(clean_(ten, 60)), k = vnKey_(clean_(nick, 30)), lien = function (t) { return t.replace(/ /g, ''); }, nl = lien(n); if (!n || !ds || !ds.length) return null;
  var mot = function (f) { var L = ds.filter(f); return L.length === 1 ? L[0] : null; }, nk = function (x) { return vnKey_(clean_(x[2], 30)); };
  var dung = ds.filter(function (x) { return vnKey_(x[1]) === n && nk(x) === k; })[0]; if (dung) return dung;
  var hop = function (x) { var f = vnKey_(x[0]), g = vnKey_(x[1]); return f === n || g === n || lien(f) === nl || lien(g) === nl || n.indexOf(' ') > 0 && (' ' + f).slice(-n.length - 1) === ' ' + n; };
  return mot(function (x) { return hop(x) && k && nk(x) === k; }) || k && mot(function (x) { return nk(x) === n && vnKey_(x[1]) === k; }) ||
    (nl.length >= 7 && !ds.some(function (x) { return k && nk(x) === k; }) ? mot(hop) : null);
}
function hsVao_(d) {
  var o = vwLop_(d.lop), b = vwBe_(o, d);
  return b ? { ok: true, lop: o.lop, n: b[1], k: b[2] } : { ok: false };
}

/* ===== Nuôi Boo (assign/mon-boo.js) =====
   boo_nuoi: { lop, n, k, mon: { mã bài: 1–10 } } của một bé có trong lớp → gộp với bản đã lưu (mỗi bài giữ lần cao nhất), trả lại bản gộp. ten: tên bé đặt cho từng Boo (chỉ gửi khi vừa đổi). Tab "🍰 Nuôi Boo", mỗi bé 1 dòng
   theo họ tên + nickname, nên lên lớp vẫn còn. Không có đăng nhập: chỉ là trò chơi, không dùng để tính điểm hay vinh danh. */
var BOO_TAB = '🍰 Nuôi Boo', BOO_HEAD = ['Họ tên', 'Nickname', 'Lớp', 'Cân nặng (gr)', 'Cập nhật', 'Các bài (đừng sửa tay)', 'Tên các Boo'];
/* cân nặng Boo của các bé, cho bảng vinh danh: { "họ tên|nickname": gr } */
function booNang_() {
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(BOO_TAB), n = sh ? sh.getLastRow() - 1 : 0, o = {};
  if (n > 0) sh.getRange(2, 1, n, 4).getValues().forEach(function (r) { o[vnKey_(r[0]) + '|' + vnKey_(r[1])] = Math.max(0, Math.round(+r[3]) || 0); }); return o;
}
/* mỗi video cô đã ghi nhận (từ QUA_TU) là một bữa 10gr cho Boo: mã "video/<mã dòng>/<thứ mấy>" */
function booVid_(b, lop) {
  var o = {}, ten = vnKey_(b[0]), nick = vnKey_(b[2]);
  vidRows_().forEach(function (r) {
    if (!(r[VD.ngay] >= QUA_TU) || !(+r[VD.v] > 0) || !r[VD.id] || !(vnKey_(r[VD.ten]) === ten || nick && vnKey_(r[VD.nick]) === nick && sameClass_(r[VD.lop], lop))) return;
    for (var i = 1; i <= Math.min(5, +r[VD.v]); i++) o['video/' + String(r[VD.id]).replace(/[^\w-]/g, '').slice(0, 60) + '/' + i] = 10;
  }); return o;
}
/* bài tự luyện thấp hơn cấp của lớp (cô chốt 30/12/2026): thấp hơn 1 cấp thì còn 30% gr (ít nhất 1gr), thấp hơn nữa thì không ghi. Bài cô giao vẫn tính đủ. Giống mucBai() trong assign/mon-boo.js, sửa thì sửa cả hai */
var BOO_DUOI = 3;   /* 30% của 10gr: trang của bé đã nhân 30%, máy chủ chỉ chặn mức cao nhất */
function booCap_(s) { return bucCap_(String(s).replace(/^\/peekabooworksheets/, '')) || (/^(tiny|smart|super)|(tiny|smart|super)[\s-]*kids/i.test(s) || /(^|\/)topics\/k(\/|$)/.test(s) ? 0 : 99); }
function booMuc_(k, lop, giao) {
  if (giao[k] || /^(thach|video)\//.test(k)) return 10; var l = booCap_(lop), c = booCap_(k.replace(/#.*$/, '')); return l === 99 || c >= l ? 10 : c < l - 1 ? 0 : BOO_DUOI;
}
function booNuoi_(d) {
  var o = vwLop_(d.lop), b = o && beGo_(o.ds, d.n, d.k); if (!b) return { ok: false };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(BOO_TAB);
    if (!sh) { sh = ss.insertSheet(BOO_TAB, ss.getNumSheets()); sh.getRange(1, 1, 1, BOO_HEAD.length).setValues([BOO_HEAD]).setFontWeight('bold').setBackground('#fff1c2'); sh.setFrozenRows(1); }
    var n = sh.getLastRow() - 1, ten = n > 0 ? sh.getRange(2, 1, n, 2).getValues() : [], khoa = vnKey_(b[0]) + '|' + vnKey_(b[2]), r = -1;
    for (var i = 0; i < ten.length; i++) if (vnKey_(ten[i][0]) + '|' + vnKey_(ten[i][1]) === khoa) { r = i + 2; break; }
    var cu = {}, ten2 = [], an = 0, moi = d.mon && typeof d.mon === 'object' ? d.mon : {}, doi = false, nang = 0;
    if (r > 0) try { var hai = sh.getRange(r, 5, 1, 3).getValues()[0]; an = +new Date(hai[0]) || 0; cu = JSON.parse(hai[1]) || {}; ten2 = JSON.parse(hai[2] || '[]'); } catch (e) { return { ok: false }; }
    var giao = {}, bo = []; (Array.isArray(d.giao) ? d.giao : []).slice(0, 2000).forEach(function (k) { giao[String(k)] = 1; });
    Object.keys(moi).slice(0, 2000).forEach(function (k) { var v = Math.floor(+moi[k]); if (/^[\w\/#.%-]{1,140}$/.test(k) && k !== '__proto__' && v >= 1 && v <= 10 && v > (cu[k] || 0)) { var mu = booMuc_(k, o.lop, giao); if (v > mu) { bo.push(k); v = mu; if (v <= (cu[k] || 0)) return; } cu[k] = v; doi = true; } });
    try { var vb = booVid_(b, o.lop); Object.keys(vb).forEach(function (k) { if (!cu[k]) { cu[k] = vb[k]; doi = true; } }); } catch (e) { console.error(e); }
    if (Array.isArray(d.ten)) { var t3 = d.ten.slice(0, 200).map(function (x) { return clean_(x, 12).replace(/[<>&"]/g, ''); }); if (JSON.stringify(t3) !== JSON.stringify(ten2)) { ten2 = t3; doi = true; } }
    var s = JSON.stringify(cu); if (s.length > 48000) return { ok: false };   /* một ô chỉ chứa 50.000 ký tự */
    Object.keys(cu).forEach(function (k) { nang += cu[k]; });
    var luc = Math.min(+d.an || 0, Date.now());   /* lần cuối bé làm bài trên máy đang gửi: làm lại không thêm gr vẫn tính, để máy khác không báo Boo đói */
    if (doi) an = Date.now();
    if (doi) sh.getRange(r > 0 ? r : sh.getLastRow() + 1, 1, 1, BOO_HEAD.length).setValues([[b[0], b[2], o.lop, nang, new Date(), s, JSON.stringify(ten2)]]);
    else if (r > 0 && luc > an + 36e5) { an = luc; sh.getRange(r, 5).setValue(new Date(luc)); }
    return { ok: true, mon: cu, ten: ten2, an: an, bo: bo };
  } finally { lock.releaseLock(); }
}
/* 🧧 Vườn Boo (vuon-boo/, máy chủ riêng vuon-boo/may-chu/api.php). VUON_KHOA: khoá chung của hai máy chủ, để null trong kho.
   vuon_ds: máy chủ vườn hỏi 3 phút một lần khi có người trong vườn, chỉ nhận mã băm, tên gọi, nickname, lớp, giáo viên, gr (không gửi họ tên). vuon_ve: vé vào vườn cho Teacher, Office, Dashboard */
var VUON_KHOA = null;
function hex_(b) { return b.map(function (x) { return ('0' + (x & 255).toString(16)).slice(-2); }).join(''); }
function vuonDs_(d) {
  if (!VUON_KHOA || d.khoa !== VUON_KHOA) return { ok: false };
  var c = CacheService.getScriptCache().get('classes'), lops = {}, nang = {}, o = {}, L = [], ro = roster_();
  try { (c ? JSON.parse(c) : classList_()).classes.forEach(function (x) { lops[fbKey_(x.lop)] = x; }); } catch (e) { console.error(e); }
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(BOO_TAB), n = sh ? sh.getLastRow() - 1 : 0;
  if (n > 0) sh.getRange(2, 1, n, 5).getValues().forEach(function (r) { nang[vnKey_(r[0]) + '|' + vnKey_(r[1])] = [Math.max(0, Math.round(+r[3]) || 0), Math.floor((+new Date(r[4]) || 0) / 1000)]; });
  Object.keys(ro).forEach(function (k) {
    var x = lops[k] || lops['GRF' + k] || lops[k.replace(/^GRF/, '')];
    ro[k].forEach(function (b) {
      var key = vnKey_(b[0]) + '|' + vnKey_(b[2]), g = nang[key] || [0, 0], h = o[key];
      if (!h) { h = o[key] = [hex_(Utilities.computeHmacSha256Signature(key, VUON_KHOA)).slice(0, 16), b[1], b[2], [], '', '', g[0], g[1]]; L.push(h); }
      h[3].push(k); var kS = k.replace(/(STARTER|MOVER|FLYER)(?!S)/, '$1S'); if (kS !== k) h[3].push(kS);   /* fbKey_ bỏ chữ S (FLYERB6), máy chủ vườn so FLYERSB6 */
      if (!h[4] || x && !h[5]) { h[4] = x ? x.lop : k; h[5] = x && x.gv || ''; }
    });
  });
  return { ok: true, hs: L };
}
/* vuon_tk: bảng Thống kê trong vườn (giáo viên, TA, văn phòng, Admin). Máy chủ vườn hỏi nhiều nhất 10 phút một lần khi có người mở bảng.
   → tk[mã băm của bé]['yyyy-mm'] = [số bài tập, điểm TB %, số bài luyện đề, điểm TB %, video Facebook, video Zalo, gr từ video], 20 tuần gần nhất.
   Bài làm lại chỉ tính một lần, ở tháng nộp đầu, lấy điểm tốt nhất; bài 0 câu đúng chưa tính. Bé đổi lớp vẫn cộng bài ở lớp cũ. Không gửi họ tên */
function vuonTk_(d) {
  if (!VUON_KHOA || d.khoa !== VUON_KHOA) return { ok: false };
  var ro = roster_(), be = {}, ten = {}, goi = {}, nick = {}, lk = function (x) { return fbKey_(x).replace(/^GRF/, ''); }, them = function (o, k, b) { if (k && (o[k] = o[k] || []).indexOf(b) < 0) o[k].push(b); };
  Object.keys(ro).forEach(function (k) { ro[k].forEach(function (x) { var t = vnKey_(x[0]), n = vnKey_(x[2]), key = t + '|' + n, b = be[key] || (be[key] = { n: n, lop: {}, th: {} }); b.lop[lk(k)] = 1; them(ten, t, b); them(goi, vnKey_(x[1]), b); them(goi, vnKey_(givenOf_(x[0])), b); them(nick, n, b); }); });
  /* đúng họ tên (trùng thì xem nickname, rồi lớp); không có thì tên gọi, nickname trong đúng lớp. Chỉ nhận khi còn đúng một bé */
  var tim = function (t, n, lop) {
    var l = lk(lop), trong = function (b) { return b.lop[l]; }; t = vnKey_(t); n = vnKey_(n);
    var a = (ten[t] || []).slice(); if (a.length > 1 && n) { var c = a.filter(function (b) { return b.n === n; }); if (c.length) a = c; } if (a.length > 1) a = a.filter(trong);
    if (!a.length && t) { a = (goi[t] || []).filter(trong); if (!a.length) a = (nick[t] || []).filter(trong); if (a.length > 1 && n) a = a.filter(function (b) { return b.n === n; }); }
    if (!a.length && n) a = (nick[n] || []).filter(trong);
    return a.length === 1 ? a[0] : null;
  }, nay = ymd_(new Date()), tu = addDays_(nay, -RESULT_WEEKS * 7).slice(0, 7), o = function (b, m) { return b.th[m] || (b.th[m] = [0, 0, 0, 0, 0, 0, 0]); }, bai = {}, so = 0;
  var doc = function (rows) { rows.forEach(function (r) {
    if (!(r[C.date] instanceof Date) || !(+r[C.total] > 0) || r[C.last] === '' || !(+r[C.last] > 0 || +r[C.first] > 0) || /^Đã làm 0\//.test(r[C.sec])) return;
    var b = tim(r[C.name], r[C.nick], r[C.cls]); if (!b) return; if (!b.i) b.i = ++so;
    var u = String(r[C.url]), k = b.i + '|' + u.replace(/[?#].*$/, '') + '|' + (u.match(/#.*$/) || [''])[0] + '|' + (/\/bai-\d+\//.test(u) ? '' : String(r[C.sec]).replace(/ · (Lần|Sửa) .*$/, '')), di = Math.min(1, Math.max(+r[C.first] || 0, +r[C.last]) / +r[C.total]), q = bai[k], at = +r[C.date];
    if (!q) bai[k] = { b: b, at: at, di: di, e: isExam_(u) ? 2 : 0 }; else { q.di = Math.max(q.di, di); q.at = Math.min(q.at, at); }
  }); };
  doc(weekRows_()); var ex = examBook_(false); if (ex) doc(weekRows_(ex));
  Object.keys(bai).forEach(function (k) { var q = bai[k], c = o(q.b, ymd_(new Date(q.at)).slice(0, 7)); c[q.e]++; c[q.e + 1] += q.di; });
  vidRows_().forEach(function (r) {
    var v = +r[VD.v], m = r[VD.ngay].slice(0, 7); if (!(v > 0) || !/^\d{4}-\d\d$/.test(m) || m < tu) return;
    var b = tim(r[VD.ten], r[VD.nick], r[VD.lop]); if (!b) return;
    var c = o(b, m); c[r[VD.ng] === 'Zalo' ? 5 : 4] += v; if (r[VD.ngay] >= QUA_TU && r[VD.id]) c[6] += 10 * Math.min(5, Math.floor(v));
  });
  var tk = {}; Object.keys(be).forEach(function (key) {
    var t = be[key].th; if (!Object.keys(t).length) return;
    Object.keys(t).forEach(function (m) { [0, 2].forEach(function (i) { if (t[m][i]) t[m][i + 1] = Math.round(1000 * t[m][i + 1] / t[m][i]) / 10; }); });
    tk[hex_(Utilities.computeHmacSha256Signature(key, VUON_KHOA)).slice(0, 16)] = t;
  });
  return { ok: true, tk: tk };
}
function vuonVe_(d) {
  if (!VUON_KHOA) return { ok: false, error: 'Vườn Boo chưa mở.' };
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60), l = laTa_() ? 't' : gv === 'Tổng' ? 'd' : gv === 'Văn phòng' ? 'o' : 't';   /* trợ giảng có Boo như giáo viên */
  var p = Utilities.base64EncodeWebSafe(JSON.stringify({ l: l, ta: laTa_() ? 1 : undefined, id: TK_ ? TK_.id : gv, n: TK_ ? TK_.ten : l === 'd' ? 'Dashboard' : l === 'o' ? 'Office' : gv, han: Math.floor(Date.now() / 1000) + 600 }), Utilities.Charset.UTF_8).replace(/=+$/, '');
  return { ok: true, ve: p + '.' + hex_(Utilities.computeHmacSha256Signature('ve' + p, VUON_KHOA)) };
}
/* ===== Bài cô giao hiện trên trang của bé (assign/bai-giao.js), không cần mở link =====
   ws_giao: Office, Dashboard bấm Giao bài worksheets { lop, u: link bài, t: tên bài, be: { n, k } nếu chỉ giao lại cho một bé } → tab "📚 Worksheets đã giao", mỗi lớp mỗi bài một dòng.
   hs_bai: bé có trong lớp { lop, n, k } → worksheets đã giao cho lớp và bài Cambridge đã giao cho bé trong 45 ngày. Không trả họ tên */
var WG_TAB = '📚 Worksheets đã giao', WG_HEAD = ['Giao lúc', 'Lớp', 'Giáo viên', 'Người giao', 'Tên bài', 'Link bài', 'Giao lại cho bé', 'Nickname', 'Nộp lại lúc', 'Điểm mới (%)'], WG = { at: 0, lop: 1, gv: 2, by: 3, t: 4, u: 5, ten: 6, nick: 7, nop: 8, diem: 9 };
/* ===== Câu bé làm sai (assign/cau-sai.js trên trang của bé): hs_loi =====
   { lop, n, k } → các câu sai kèm đáp án, lời giải thích của lần làm mới nhất từng bài trong 30 ngày. Bài đã đúng hết thì không trả. Không trả họ tên */
function hsLoi_(d) {
  var o = vwLop_(d.lop), b = vwBe_(o, d); if (!b) return { ok: false };
  var ca = CacheService.getScriptCache(), key = 'hl|' + fbKey_(o.lop) + '|' + Utilities.base64Encode(vnKey_(b[0]) + '|' + vnKey_(b[2]), Utilities.Charset.UTF_8).slice(0, 180), hit = ca.get(key);
  if (hit) { hit = JSON.parse(hit); if (Date.now() - hit.luc < (d.moi ? 15e3 : 6e5)) return hit.ra; }
  var M = {}, moc = Date.now() - 30 * 864e5, sach = [null]; try { var x = examBook_(false); if (x) sach.push(x); } catch (e) { console.error(e); }
  sach.forEach(function (ss) { weekRows_(ss).forEach(function (r) {
    if (!(r[C.date] instanceof Date) || +r[C.date] < moc || !(+r[C.total] > 0) || r[C.last] === '' || !sameClass_(r[C.cls], o.lop) || String(r[C.url]).indexOf(SITE_URL) !== 0) return;
    var n = vnKey_(r[C.name]); if (n !== vnKey_(b[0]) && n !== vnKey_(b[1]) && n !== vnKey_(b[2]) || r[C.nick] && b[2] && vnKey_(r[C.nick]) !== vnKey_(b[2])) return;
    var u = String(r[C.url]).slice(SITE_URL.length).replace(/\?[^#]*/, '').replace(/index\.html/, ''), s = String(r[C.sec]).replace(/ · Lần 1:.*$/, ''), k = u + '|' + s;
    if (!M[k] || M[k].at <= +r[C.date]) M[k] = { u: u, t: isExam_(r[C.url]) ? s || String(r[C.task]) : String(r[C.task]).replace(/ · PEEKABOO.*$/i, ''), l: +r[C.last], n: +r[C.total], at: +r[C.date], id: String(r[C.id]) };
  }); });
  var L = Object.keys(M).map(function (k) { return M[k]; }).filter(function (x) { return x.l < x.n; }).sort(function (x, y) { return y.at - x.at; }).slice(0, 25), T = {}, ss = L.length ? ctSach_(false) : null, tong = 0;
  if (ss) ss.getSheets().filter(function (s) { return /^\d{4}-\d{2}$/.test(s.getName()); }).sort(function (a, c) { return a.getName() < c.getName() ? 1 : -1; }).slice(0, 2).forEach(function (s) {
    var nr = s.getLastRow() - 1; if (nr < 1) return; var I = {}; s.getRange(2, 1, nr, 1).getDisplayValues().forEach(function (r, i) { I[r[0]] = i + 2; });
    L.forEach(function (x) { if (!T[x.id] && I[x.id]) try { T[x.id] = JSON.parse(s.getRange(I[x.id], 3).getDisplayValue()); } catch (e) {} });
  });
  L = L.map(function (x) { var c = (T[x.id] || []).filter(function (r) { return Array.isArray(r) && !r[2]; }).slice(0, Math.max(0, 80 - tong)).map(function (r) { return [0, 1, 2, 3, 4, 5, 6].map(function (i) { return i === 2 ? 0 : String(r[i] == null ? '' : r[i]).slice(0, 300); }); }); tong += c.length; return { u: x.u, t: x.t.slice(0, 120), l: x.l, n: x.n, at: x.at, c: c }; }).filter(function (x) { return x.c.length; });
  var ra = { ok: true, bai: L }; try { ca.put(key, JSON.stringify({ luc: Date.now(), ra: ra }), 600); } catch (e) {} return ra;
}
/* ===== Xem trang và bài của từng bé (office/be.js): hs_xem =====
   { lop } → danh sách bé trong lớp. { lop, n, k } → mọi bài bé nộp trong 20 tuần. Thêm id → từng câu bé trả lời ở bài đó.
   Giáo viên chỉ xem bé lớp mình; Văn phòng, Dashboard xem hết. Tên n nhận cả họ tên đầy đủ, tên gọi hoặc nickname khi trong lớp chỉ có một bé khớp.
   Từng câu trả lời (assign/bai-lam.js gửi kèm kết quả, d.ct) nằm ở file riêng "Peekaboo · Bài làm của bé", mỗi tháng một tab, mỗi lần nộp một dòng: mã lượt làm, lúc nộp, JSON. */
function ctSach_(make) {
  var P = PropertiesService.getScriptProperties(), id = P.getProperty('BAILAM_BOOK'); if (id) return SpreadsheetApp.openById(id); if (!make) return null;
  var ss = SpreadsheetApp.create('Peekaboo · Bài làm của bé'); P.setProperty('BAILAM_BOOK', ss.getId()); return ss;
}
function ctGhi_(d) {
  var s = d.ct, id = clean_(d.id, 80); if (!id || typeof s !== 'string' || !s || s.length > 12000) return; if (!Array.isArray(JSON.parse(s))) return;
  var ss = ctSach_(true), t = ymd_(new Date()).slice(0, 7), sh = ss.getSheetByName(t);
  if (!sh) { sh = ss.insertSheet(t, 0); sh.getRange(1, 1, sh.getMaxRows(), 3).setNumberFormat('@'); sh.getRange(1, 1, 1, 3).setValues([['Mã lượt làm', 'Nộp lúc', 'Từng câu']]).setFontWeight('bold'); sh.setFrozenRows(1); }
  var CC = CacheService.getScriptCache(), ck = 'ct_' + id; if (CC.get(ck) === String(s.length) + s.slice(-60)) return; CC.put(ck, String(s.length) + s.slice(-60), 600);   /* máy bé gửi lại cùng một lượt thì không ghi trùng */
  ddAdd_(sh, [[id, pdLuc_(), s]]);
}
function ctDoc_(id) {
  var ss = ctSach_(false), out = []; if (!ss) return out;
  ss.getSheets().filter(function (s) { return /^\d{4}-\d{2}$/.test(s.getName()); }).sort(function (a, b) { return a.getName() < b.getName() ? 1 : -1; }).slice(0, 6).forEach(function (s) {
    if (s.getLastRow() < 2) return;
    s.getRange(2, 1, s.getLastRow() - 1, 1).createTextFinder(id).matchEntireCell(true).matchCase(true).findAll().forEach(function (c) { var v = s.getRange(c.getRow(), 2, 1, 2).getDisplayValues()[0]; try { out.push({ at: v[0], c: JSON.parse(v[1]) }); } catch (e) {} });
  });
  return out.sort(function (a, b) { return a.at < b.at ? -1 : 1; }).slice(-12);
}
function xbTim_(ds, n, k) {
  var N = vnKey_(n), K = vnKey_(k), mot = function (f) { var a = ds.filter(f); return a.length === 1 ? a[0] : null; };
  return mot(function (x) { return vnKey_(x[0]) === N && vnKey_(x[2]) === K; }) || mot(function (x) { return vnKey_(x[0]) === N; }) || K && mot(function (x) { return vnKey_(x[2]) === K && (!N || N === K || vnKey_(x[1]) === N || vnKey_(x[0]).split(' ').pop() === N.split(' ').pop()); }) ||
    !K && (mot(function (x) { return vnKey_(x[2]) === N; }) || mot(function (x) { return vnKey_(x[1]) === N; }) || mot(function (x) { return vnKey_(x[0]).split(' ').pop() === N; })) || null;
}
function xbLop_(d) {   /* lớp mà tài khoản này được xem */
  var gv = clean_(d.gv, 60), k = fbKey_(d.lop || ''), hop = function (x) { return fbKey_(x.lop) === k; }, tim = function (L) { return L.filter(hop)[0] || L.filter(function (x) { return sameClass_(x.lop, d.lop || ''); })[0]; };
  var c = tim(classList_().classes) || tim(classList_(45).classes); return c && (OFFICE_ACC.indexOf(gv) >= 0 || CENTER_ROLES[gv] || c.gv === gv) ? c : null;
}
function hsXem_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var c = xbLop_(d); if (!c) return { ok: false, error: 'Lớp này không có trong danh sách lớp của tài khoản đang dùng.' };
  var ds = rosterOf_(c.lop); if (!d.n && !d.k) return { ok: true, lop: c.lop, gv: c.gv, ds: ds.map(function (x) { return [x[0], x[2]]; }) };
  var b = xbTim_(ds, clean_(d.n, 60), clean_(d.k, 30)), la = b || [clean_(d.n, 60), clean_(d.n, 60), clean_(d.k, 30)], be = { ten: la[0], goi: la[1], nick: la[2], lop: c.lop };
  var ca = CacheService.getScriptCache(), key = 'xb|' + fbKey_(c.lop) + '|' + Utilities.base64Encode(vnKey_(be.ten) + '|' + vnKey_(be.nick), Utilities.Charset.UTF_8).slice(0, 180), hit = d.moi ? null : ca.get(key), ra = hit ? JSON.parse(hit) : null;
  if (!ra) {
    var L = [], sach = [null]; try { var x = examBook_(false); if (x) sach.push(x); } catch (e) { console.error(e); }
    sach.forEach(function (ss) { weekRows_(ss).forEach(function (r) {
      var n = vnKey_(r[C.name]); if (!(n === vnKey_(be.ten) && (b && be.ten.split(' ').length > 2 || sameClass_(r[C.cls], c.lop)) || sameClass_(r[C.cls], c.lop) && (n === vnKey_(be.goi) || n === vnKey_(be.nick)) && (!r[C.nick] || !be.nick || vnKey_(r[C.nick]) === vnKey_(be.nick)))) return;
      if (/^Đã làm 0\//.test(r[C.sec]) || !(r[C.date] instanceof Date) || String(r[C.url]).indexOf(SITE_URL) !== 0) return;
      var g = isExam_(r[C.url]) ? { k: '', t: '' } : dayOf_(r[C.url], r[C.task]);
      L.push({ u: String(r[C.url]).slice(SITE_URL.length).replace(/\?[^#]*/, '').replace(/index\.html/, ''), t: String(r[C.task]).slice(0, 120), s: String(r[C.sec]).slice(0, 160), f: r[C.first], l: r[C.last], n: r[C.total], at: +r[C.date], id: String(r[C.id]), k: g.k, d: g.t });
    }); });
    var gr = 0; try { var sb = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(BOO_TAB), nb = sb ? sb.getLastRow() - 1 : 0; (nb > 0 ? sb.getRange(2, 1, nb, 4).getValues() : []).forEach(function (r) { if (vnKey_(r[0]) === vnKey_(be.ten) && vnKey_(r[1]) === vnKey_(be.nick)) gr = +r[3] || 0; }); } catch (e) { console.error(e); }
    var moi = 0; try { moi = khaiGiang_().some(function (x) { return !x.som && x.d >= KHOA_MOI && sameClass_(x.lop, c.lop); }) ? 1 : 0; } catch (e) { console.error(e); }
    var lai = ddRows_(gyTab_(WG_TAB), WG_HEAD).filter(function (r) { return r[WG.ten] && vnKey_(r[WG.ten]) === vnKey_(be.ten) && sameClass_(r[WG.lop], c.lop); }).map(function (r) { return { u: r[WG.u], at: r[WG.at], nop: r[WG.nop], p: r[WG.diem] }; });
    var cho = []; try { if (b && sach[1]) giaoRows_(sach[1].getSheetByName(GIAO_TAB)).forEach(function (r) {
      if (r[G.done] || !(r[G.at] instanceof Date) || +r[G.at] < +new Date() - GIAO_DAYS * 864e5 || vnKey_(r[G.name]) !== vnKey_(be.ten) || vnKey_(r[G.nick]) !== vnKey_(be.nick) || !sameClass_(r[G.cls], c.lop) || String(r[G.url]).indexOf(SITE_URL) !== 0) return;
      cho.push({ u: String(r[G.url]).slice(SITE_URL.length).replace(/\?[^#]*/, '').replace(/index\.html/, ''), t: String(r[G.task]), at: +r[G.at], han: r[G.due] instanceof Date ? +r[G.due] : 0 });
    }); } catch (e) { console.error(e); }
    ra = { ok: true, cho: cho, lop: c.lop, gv: c.gv, days: c.days, buoi: c.buoi, moi: moi, gr: gr, ten: be.ten, nick: be.nick, co: b ? 1 : 0, lai: lai, bai: L.sort(function (x, y) { return y.at - x.at; }).slice(0, 500) };
    try { ca.put(key, JSON.stringify(ra), 60); } catch (e) {}
  }
  if (!d.id) return ra; var id = clean_(d.id, 80);
  if (!ra.bai.some(function (x) { return x.id === id; })) return { ok: false, error: 'Không thấy bài này của bé.' };
  return { ok: true, lan: ctDoc_(id) };
}
/* ===== 🎓 Bé thi Cambridge (office/bethi.js): btc, btc_luu =====
   Bé lấy từ các nhóm ôn thi (otNhom_): Văn phòng, Dashboard thấy hết; cô hỗ trợ thấy cả nhóm; cô chủ nhiệm thấy bé lớp mình (otCua_). Thi xong 14 ngày thì bé rời danh sách.
   btc { } → bé, bài luyện đúng cấp độ thi trong 20 tuần, bài đã giao chưa làm, trạng thái nhận xét. btc { be } → nhận xét đầy đủ của một bé. btc { be, ids } → từng câu bé trả lời, lượt đầu và lượt cuối của mỗi bài.
   btc_luu { be, bai: địa chỉ bài | 'tong', t, tt: 1 nháp | 2 đã gửi phụ huynh, d: nội dung, cu: lần sửa cuối web đang giữ }. Có người khác vừa sửa thì không ghi đè.
   Nhận xét nằm ở tab "📝 Nhận xét bé thi" trong file bảo mật, mỗi bài của một bé một dòng. */
var BTC_TAB = '📝 Nhận xét bé thi', BTC_HEAD = ['Mã bé', 'Họ tên', 'Nickname', 'Lớp', 'Cấp độ', 'Bài', 'Tên bài', 'Trạng thái', 'Nội dung', 'Người sửa', 'Sửa lúc', 'Gửi lúc'], BTC_TT = ['', 'Bản nháp', 'Đã gửi phụ huynh'], BTC_SAU = 14;
var BT = { be: 0, ten: 1, nick: 2, lop: 3, cap: 4, bai: 5, t: 6, tt: 7, d: 8, ai: 9, sua: 10, gui: 11 };
function btcMa_(b, cap) { return vnKey_(b.n) + '|' + vnKey_(b.k) + '|' + cap; }
function btcSheet_(make) {
  var ss = SpreadsheetApp.openById(SECRET_ID), sh = ss.getSheetByName(BTC_TAB); if (sh || !make) return sh;
  sh = ss.insertSheet(BTC_TAB, ss.getNumSheets()); sh.getRange(1, 1, sh.getMaxRows(), BTC_HEAD.length).setNumberFormat('@');
  sh.getRange(1, 1, 1, BTC_HEAD.length).setValues([BTC_HEAD]).setFontWeight('bold').setBackground('#FFDF5A'); sh.setFrozenRows(1); return sh;
}
/* bé tài khoản này được xem. Bé có trong hai nhóm cùng cấp độ: lấy ngày thi gần nhất còn ở phía trước */
function btcBe_(gv) {
  var nay = ymd_(new Date()), tu = addDays_(nay, -BTC_SAU), M = {}, L = [];
  otNhom_().forEach(function (g) {
    var c = otCua_(g, gv); if (!c) return;
    c.be.forEach(function (b) {
      var t = otThi_(g, b).thi, id = btcMa_(b, g.cap), cu = M[id]; if (t < tu) return;
      var x = { id: id, n: b.n, k: b.k, goi: otGoi_(b), lop: b.lop, gv: b.gv || '', ho: g.gv, days: b.days || '', cap: g.cap, thi: t, ot: g.id, qg: c.ql || c.ht ? 1 : 0 };
      if (!cu) { M[id] = x; L.push(x); } else if (t >= nay && (cu.thi < nay || t < cu.thi)) L[L.indexOf(cu)] = M[id] = x;
    });
  });
  return L.sort(function (a, b) { return a.thi < b.thi ? -1 : a.thi > b.thi ? 1 : 0; });
}
/* bài của mọi bé thi, đọc sổ luyện thi một lần rồi nhớ 60 giây (nén lại vì cache chỉ nhận 100 KB) */
function btcBai_(moi) {
  var ca = CacheService.getScriptCache(), hit = moi ? null : ca.get('btc_bai');
  if (hit) try { return JSON.parse(Utilities.ungzip(Utilities.newBlob(Utilities.base64Decode(hit), 'application/x-gzip')).getDataAsString('UTF-8')); } catch (e) { console.error(e); }
  var ds = btcBe_('Tổng'), ss = examBook_(false), O = {}, gon = function (u) { return String(u).slice(SITE_URL.length).replace(/\?[^#]*/, '').replace(/index\.html/, ''); }; if (!ss || !ds.length) return O;
  ds.forEach(function (b) {
    O[b.id] = { bai: [], cho: [] }; b._n = vnKey_(b.n); b._k = vnKey_(b.k); b._dir = SITE_URL + 'cambridge/' + b.cap.toLowerCase() + '/';
    var r = rosterOf_(b.lop).filter(function (x) { return x[0] === b.n && x[2] === b.k; })[0]; b._g = r ? vnKey_(r[1]) : '';
  });
  weekRows_(ss).forEach(function (r) {
    if (/^Đã làm 0\//.test(r[C.sec]) || !(r[C.date] instanceof Date)) return; var u = String(r[C.url]), n = vnKey_(r[C.name]), nk = vnKey_(r[C.nick]);
    ds.forEach(function (b) {
      if (u.indexOf(b._dir) !== 0 || !(n === b._n && (b.n.split(' ').length > 2 || sameClass_(r[C.cls], b.lop)) || (n === b._g || n === b._k) && n && (!nk || !b._k || nk === b._k) && sameClass_(r[C.cls], b.lop))) return;
      O[b.id].bai.push({ u: gon(u), t: String(r[C.task]).slice(0, 120), s: String(r[C.sec]).slice(0, 160), f: r[C.first], l: r[C.last], n: r[C.total], at: +r[C.date], id: String(r[C.id]) });
    });
  });
  var moc = +new Date() - GIAO_DAYS * 864e5;
  giaoRows_(ss.getSheetByName(GIAO_TAB)).forEach(function (r) {
    if (r[G.done] || !(r[G.at] instanceof Date) || +r[G.at] < moc) return; var u = String(r[G.url]), n = vnKey_(r[G.name]), nk = vnKey_(r[G.nick]);
    ds.forEach(function (b) { if (u.indexOf(b._dir) === 0 && n === b._n && (!nk || nk === b._k)) O[b.id].cho.push({ u: gon(u), t: String(r[G.task]), at: +r[G.at], han: r[G.due] instanceof Date ? +r[G.due] : 0, id: r[G.id] + '|' + r[G.cls], be: [String(r[G.name]), String(r[G.nick] || '')] }); });
  });
  ds.forEach(function (b) { O[b.id].bai = O[b.id].bai.sort(function (x, y) { return y.at - x.at; }).slice(0, 200); });
  try { ca.put('btc_bai', Utilities.base64Encode(Utilities.gzip(Utilities.newBlob(JSON.stringify(O), 'application/json')).getBytes()), 60); } catch (e) { console.error(e); }
  return O;
}
function btcRa_(r, du) { var o = { tt: Math.max(0, BTC_TT.indexOf(r[BT.tt])), ai: r[BT.ai], sua: r[BT.sua], gui: r[BT.gui] }; if (du) o.d = ntJ_(r[BT.d]); return o; }
function btc_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var L = btcBe_(clean_(d.gv, 60)), id = String(d.be || ''), b = id && L.filter(function (x) { return x.id === id; })[0]; if (id && !b) return { ok: false, error: 'Không thấy bé này trong danh sách bé thi của tài khoản đang dùng.' };
  if (b && Array.isArray(d.ids)) {
    var co = {}; ((btcBai_()[id] || {}).bai || []).forEach(function (x) { co[x.id] = 1; });
    return { ok: true, ct: btcCt_(d.ids.slice(0, 12).map(String).filter(function (x) { return co[x]; })) };
  }
  var R = ddRows_(btcSheet_(false), BTC_HEAD), nx = {};
  if (b) { R.forEach(function (r) { if (r[BT.be] === id) nx[r[BT.bai]] = btcRa_(r, 1); }); return { ok: true, nx: nx }; }
  R.forEach(function (r) { (nx[r[BT.be]] = nx[r[BT.be]] || {})[r[BT.bai]] = btcRa_(r); });
  var O = btcBai_(+d.moi); return { ok: true, nay: ymd_(new Date()), be: L.map(function (x) { var o = O[x.id] || {}; x.bai = o.bai || []; x.cho = o.cho || []; x.nx = nx[x.id] || {}; return x; }) };
}
/* từng câu của nhiều bài một lần: { mã lượt làm: [lượt đầu, lượt cuối] } */
function btcCt_(ids) {
  var ss = ids.length ? ctSach_(false) : null, M = {}, O = {}; if (!ss) return O;
  ss.getSheets().filter(function (s) { return /^\d{4}-\d{2}$/.test(s.getName()); }).sort(function (a, b) { return a.getName() < b.getName() ? -1 : 1; }).slice(-6).forEach(function (s) {
    var n = s.getLastRow() - 1; if (n < 1) return; s.getRange(2, 1, n, 1).getDisplayValues().forEach(function (r, i) { if (ids.indexOf(r[0]) >= 0) (M[r[0]] = M[r[0]] || []).push([s, i + 2]); });
  });
  Object.keys(M).forEach(function (k) {
    var L = M[k]; O[k] = (L.length > 1 ? [L[0], L[L.length - 1]] : L).map(function (x) { var v = x[0].getRange(x[1], 2, 1, 2).getDisplayValues()[0]; return { at: v[0], c: ntJ_(v[1]) }; }).filter(function (x) { return Array.isArray(x.c); });
  });
  return O;
}
function btcLuu_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var b = btcBe_(clean_(d.gv, 60)).filter(function (x) { return x.id === String(d.be); })[0], bai = String(d.bai || ''), tt = BTC_TT[+d.tt], j = d.d && typeof d.d === 'object' && !Array.isArray(d.d) ? JSON.stringify(d.d) : '';
  if (!b) return { ok: false, error: 'Không thấy bé này trong danh sách bé thi của tài khoản đang dùng.' };
  if (bai !== 'tong' && !/^cambridge\/[\w\-\/.#%]{3,180}$/.test(bai) || !tt || !j) return { ok: false, error: 'Nhận xét chưa đúng. Tải lại trang rồi thử lại nhé.' };
  if (j.length > 30000) return { ok: false, error: 'Nhận xét dài quá. Viết gọn lại giúp nhé.' };
  nkVe_(b.n, b.k, b.lop);
  return pdKhoa_(function () {
    var sh = btcSheet_(true), R = ddRows_(sh, BTC_HEAD), i = -1; R.forEach(function (r, n) { if (r[BT.be] === b.id && r[BT.bai] === bai) i = n; });
    if (i >= 0 && !+d.ep && R[i][BT.sua] !== String(d.cu || '')) return { ok: false, trung: btcRa_(R[i], 1), error: (R[i][BT.ai] || 'Có người') + ' vừa sửa nhận xét này.' };
    var luc = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss'), r = [b.id, b.n, b.k, b.lop, b.cap, bai, clean_(d.t, 150), tt, j, ai_(d), luc, +d.gui ? luc : i >= 0 ? R[i][BT.gui] : ''];
    if (i < 0) ddAdd_(sh, [r]); else ddPut_(sh, i, r); return { ok: true, nx: btcRa_(r) };
  });
}
/* bé nộp bài đang được giao lại → ghi giờ nộp và điểm mới (gọi trong khoá của doPost) */
function wgNop_(row) {
  var sh = gyTab_(WG_TAB), n = vnKey_(row[C.name]), nk = vnKey_(row[C.nick]), pt = row[C.total] ? Math.floor(100 * Math.max(+row[C.first] || 0, +row[C.last] || 0) / row[C.total] + 1e-6) : ''; if (!sh || /^Đã làm 0\//.test(row[C.sec])) return;
  ddRows_(sh, WG_HEAD).forEach(function (r, i) {
    if (!r[WG.ten] || vnKey_(r[WG.ten]) !== n && !(nk && vnKey_(r[WG.nick]) === nk && sameClass_(r[WG.lop], row[C.cls])) || r[WG.nop] && r[WG.nop].slice(0, 10) !== pdLuc_().slice(0, 10) || !urlIn_(row[C.url], SITE_URL + r[WG.u])) return;
    r[WG.nop] = pdLuc_(); r[WG.diem] = String(Math.max(+r[WG.diem] || 0, +pt || 0)); ddPut_(sh, i, r);
  });
}
var KHOA_MOI = '2026-12-29';   /* khoá khai giảng từ ngày này: worksheets làm trên web từ đầu nên ghi được "Chưa làm"; khoá cũ đã làm ở link khác */
function wsGiao_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60), k = fbKey_(d.lop || ''), u = String(d.u || ''), c = classList_().classes.filter(function (x) { return fbKey_(x.lop) === k && (CENTER_ROLES[gv] || x.gv === gv); })[0];
  if (!c) return { ok: false, error: 'Lớp này chưa có trong lịch dạy.' };
  if (u.indexOf(SITE_URL) !== 0 || !/^[\w\-\/.#%]{3,200}$/.test(u = u.slice(SITE_URL.length))) return { ok: false, error: 'Link bài chưa đúng.' };
  u = u.replace(/index\.html$/, '');
  var b = null; if (d.be) { b = xbTim_(rosterOf_(c.lop), clean_(d.be.n, 60), clean_(d.be.k, 30)); if (!b) return { ok: false, error: 'Bé chưa có trong danh sách lớp nên bài không tự hiện được.' }; }
  return pdKhoa_(function () {
    var sh = gyTab_(WG_TAB, WG_HEAD), R = ddRows_(sh, WG_HEAD), tu = addDays_(ymd_(new Date()), -GIAO_DAYS), i = -1; R.forEach(function (r, j) { if (r[WG.u] === u && sameClass_(r[WG.lop], c.lop) && r[WG.at] >= tu && r[WG.ten] === (b ? b[0] : '') && !r[WG.nop]) i = j; });
    if (i >= 0) return { ok: true, lai: 1 };
    ddAdd_(sh, [[pdLuc_(), c.lop, c.gv, ai_(d), clean_(d.t, 150), u, b ? b[0] : '', b ? b[2] : '', '', '']]); return { ok: true };
  });
}
function hsBai_(d) {
  var o = vwLop_(d.lop), b = vwBe_(o, d); if (!b) return { ok: false };
  var ca = CacheService.getScriptCache(), key = 'hb|' + fbKey_(o.lop) + '|' + vnKey_(b[0]) + '|' + vnKey_(b[2]), hit = ca.get(key); if (hit) return JSON.parse(hit);
  var tu = addDays_(ymd_(new Date()), -GIAO_DAYS), moc = +new Date() - GIAO_DAYS * 864e5, L = ddRows_(gyTab_(WG_TAB), WG_HEAD).filter(function (r) { return r[WG.at] >= tu && sameClass_(r[WG.lop], o.lop) && (!r[WG.ten] || r[WG.ten] === b[0] && clean_(r[WG.nick], 30) === clean_(b[2], 30)); }).map(function (r) {
    return { lai: r[WG.ten] ? 1 : 0, xong: r[WG.nop] ? 1 : 0, u: r[WG.u], t: r[WG.t].replace(/^'/, ''), at: +Utilities.parseDate(r[WG.at].slice(0, 16), TZ, 'yyyy-MM-dd HH:mm'), gv: r[WG.gv] }; });
  try {
    var ss = examBook_(false); if (ss) giaoRows_(ss.getSheetByName(GIAO_TAB)).forEach(function (r) {
      if (!(r[G.at] instanceof Date) || +r[G.at] < moc || r[G.name] !== b[0] || clean_(r[G.nick], 30) !== clean_(b[2], 30) || String(r[G.url]).indexOf(SITE_URL) !== 0) return;
      L.push({ u: String(r[G.url]).slice(SITE_URL.length), t: String(r[G.task]), at: +r[G.at], gv: String(r[G.gv]), han: r[G.due] instanceof Date ? ymd_(r[G.due]) : '', xong: r[G.done] ? 1 : 0 });
    });
  } catch (e) { console.error(e); }
  var moi = 0; try { moi = khaiGiang_().some(function (x) { return !x.som && x.d >= KHOA_MOI && sameClass_(x.lop, o.lop); }) ? 1 : 0; } catch (e) { console.error(e); }
  var ra = { ok: true, lop: o.lop, moi: moi, bai: L.sort(function (x, y) { return y.at - x.at; }).slice(0, 60) }; try { ca.put(key, JSON.stringify(ra), 90); } catch (e) {} return ra;
}

/* ===== 🎁 Quay quà (assign/qua.js trên trang học sinh, office/qua.js ở Văn phòng và Dashboard) =====
   Kho: tab "🎁 Kho quà", mỗi món một dòng, cột File quà ghi các nhóm 1 đến 4. Lượt quay: tab "🎁 Lượt quay", mỗi lượt một dòng: Chờ quay → Chưa phát → Đã phát (hoặc Đã huỷ).
   Bé có lượt khi: ws = làm hết bài được giao, bài nào lần đầu cũng từ 50% và lần cao nhất từ 90% (quà nhóm 1); vid = làm hết bài, lần đầu từ 50%, và cô đã ghi nhận video (nhóm 1, 2);
   tuan = top 5 vinh danh tuần đã chốt (nhóm 2, 3); thang = vinh danh tháng đã chốt (nhóm 3, 4); quy = top 3 vinh danh quý đã chốt (nhóm 4); boo = nuôi lớn xong một Boo (mỗi 2500gr) và được thêm Boo mới, mỗi Boo một lượt (nhóm 2, 3); hoặc văn phòng bấm Cho quay. Mỗi phần bài được giao một lượt, mỗi video tính cho một lượt.
   Bốc quà trên máy chủ, trừ kho trong khoá nên hai bé không trúng trùng món cuối. Món hết không còn trong danh sách bốc; món còn ít thì khó trúng hơn (theo căn bậc hai số còn lại). */
var QK_TAB = '🎁 Kho quà', QK_HEAD = ['Mã', 'Món quà', 'Đơn vị', 'File quà', 'Ban đầu', 'Đã trúng', 'Còn lại'], QK = { ma: 0, mon: 1, dv: 2, file: 3, dau: 4, trung: 5, con: 6 };
var QL_TAB = '🎁 Lượt quay', QL_HEAD = ['Khoá (đừng sửa)', 'Có lượt lúc', 'Lớp', 'Họ tên', 'Nickname', 'Loại', 'Lý do', 'Tính từ', 'Mã quà', 'Món quà', 'Quay lúc', 'Trạng thái', 'Phát lúc', 'Người ghi', 'Mã video'];
var QL = { khoa: 0, at: 1, lop: 2, ten: 3, nick: 4, loai: 5, ly: 6, tu: 7, ma: 8, mon: 9, quay: 10, st: 11, phat: 12, ng: 13, vid: 14 };
var QUA_TU = '2026-12-27', QUA_FILE = { ws: '1', vid: '12', tuan: '23', thang: '34', quy: '4', boo: '23' }, QUA_TUANS = 8, QUA_BOO = 2500;   /* QUA_TU: bài làm xong từ ngày này mới có lượt */
var QUA_KHO = 'tay,Cục tẩy,cục,1234,84|note,Giấy note,cái,1234,18|stnoel,Sticker Noel,tờ,134,47|capy,Sticker Capy lớn,tờ,134,16|sticker,Sticker,tờ,124,396|cottoc,Cột tóc,cái,124,17|dap,Đồ chơi đập đập,cái,24,13|kep,Set kẹp,bịch,234,48|got,Gọt bút chì,cái,234,13|butdb,Bút đặc biệt,cái,24,1|tuimu,Túi mù,túi,234,8|lego,Lego lắp ráp,hộp,234,9|rubic,Rubic,cái,23,20|thuoc,Thước tạo hình,cái,34,1|latdat,Con lật đật,cái,34,44|baby,Thẻ Labubu / Baby Three,thẻ,34,53|theden,Tranh đen,cái,34,19|mau,Màu vẽ,cái,34,22|zoo,Thẻ Zootopia,thẻ,34,28|treo,Đồ treo Noel,cái,34,2|ga,Gà chip chip,con,4,14|totuong,Tô tượng,cái,4,1|moc,Móc khoá bí ẩn,cái,4,1|buom,Bươm bướm,cái,4,1|dau,Dấu in,cái,4,1|rubic2,Rubic đặc biệt,cái,4,2|covua,Cờ vua mini,bộ,4,2|tranh,Tranh giấy,cái,4,1|matna,Mặt nạ,cái,4,20|spider,Set bút Spider,set,4,4|tocat,Tranh tô cát,cái,4,1|huyhieu,Huy hiệu,cái,4,23|butnoel,Bút bi Noel,cái,4,32|conquay,Con quay,cái,4,2|natra,Đồ chơi Natra,cái,4,1|ho,Hồ khô,cái,4,22|datset,Đất sét,cái,4,36|hoa,Bông hoa lò xo,cái,4,1|legodb,Lego đặc biệt,cái,4,1';
function quaKho_() {
  var sh = gyTab_(QK_TAB); if (sh) return ddRows_(sh, QK_HEAD);
  pdKhoa_(function () { if (!gyTab_(QK_TAB)) ddAdd_(gyTab_(QK_TAB, QK_HEAD), QUA_KHO.split('|').map(function (x) { var a = x.split(','); return [a[0], a[1], a[2], a[3], a[4], '0', a[4]]; })); });
  return ddRows_(gyTab_(QK_TAB), QK_HEAD);
}
function quaLuot_() { return ddRows_(gyTab_(QL_TAB), QL_HEAD); }
function quaCua_(r, be) { return vnKey_(r[QL.ten]) + '|' + vnKey_(r[QL.nick]) === be.k; }
/* bé trên trang học sinh: đúng tên và nickname trong lớp. Không trả họ tên đầy đủ về trang */
function quaBe_(d) { var o = vwLop_(d.lop), b = o && beGo_(o.ds, d.n, d.k); return b ? { lop: o.lop, ten: b[0], goi: b[1], nick: b[2], k: vnKey_(b[0]) + '|' + vnKey_(b[2]), ds: o.ds } : null; }
/* các dòng kết quả của một bài → { xong, f: lần đầu thấp nhất, b: lần cao nhất thấp nhất (0 đến 1, theo từng bài con), tu, den: ngày làm } */
function quaCham_(rows, lam) {
  var by = {}, o = { xong: false, f: 1, b: 1, tu: '9', den: '' };
  rows.forEach(function (r) {
    if (/^Đã làm 0\//.test(r[C.sec]) || !(r[C.date] instanceof Date)) return;
    var T = +r[C.total], ng = ymd_(r[C.date]), at = +r[C.date]; o.xong = true; if (ng < o.tu) o.tu = ng; if (ng > o.den) o.den = ng;
    if (!(T > 0) || r[C.last] === '') return;   /* bài viết, bài không chấm điểm: chỉ cần đã gửi */
    var L = lam[String(r[C.id])], cu = String(r[C.sec]).match(/(?:Lần 1|Sửa \d+): \d+\/\d+/g), f = r[C.first] === '' ? +r[C.last] : +r[C.first];
    var lan = (L ? L.lan : cu ? cu.map(function (x) { return +x.match(/: (\d+)/)[1]; }) : [f]).concat(f, +r[C.last]);
    var ex = /Lần 1: /.test(r[C.sec]) && /\/bai-\d+\//.test(r[C.url]) ? '' : T + (String(r[C.url]).match(/#.*$/) || [''])[0] + '|' + String(r[C.sec]).replace(/ · (Lần|Sửa) .*$/, ''), q = by[ex] || (by[ex] = { at: Infinity, f: 0, b: 0 });
    if (at < q.at) { q.at = at; q.f = lan[0] / T; } q.b = Math.max(q.b, Math.max.apply(null, lan) / T);
  });
  Object.keys(by).forEach(function (x) { o.f = Math.min(o.f, by[x].f); o.b = Math.min(o.b, by[x].b); }); return o;
}
function quaDong_(ss, be) {   /* các dòng kết quả gần đây của bé */
  var out = [], now = +new Date(); if (!ss) return out;
  for (var w = QUA_TUANS - 1; w >= 0; w--) {
    var sh = ss.getSheetByName(weekTitle_(moiThu2_(new Date(now - w * 7 * 864e5)))); if (!sh) continue;
    dataRows_(sh).forEach(function (r) { var n = vnKey_(r[C.name]), x; if (n === vnKey_(be.ten) || sameClass_(r[C.cls], be.lop) && (x = beGo_(be.ds, r[C.name], r[C.nick])) && x[0] === be.ten && x[2] === be.nick) out.push(r); });
  }
  return out;
}
function quaDuong_(u) { return String(u || '').replace(/^https?:\/\/[^\/]+/, '').replace(/[?#].*$/, '').replace(/index\.html$/, '').toLowerCase(); }
/* d.bai: các phần bài cô giao mà máy của bé đã làm xong: [{ r: địa chỉ, t: tên, l: [địa chỉ từng bài] }].
   Trả về luot: lượt đang chờ quay, qua: các món đã trúng, kho: các món còn trong kho, bai: từng phần còn thiếu gì */
function quaXem_(d) {
  var be = quaBe_(d); if (!be) return { ok: false };
  var L = quaLuot_().filter(function (r) { return quaCua_(r, be); }), co = {}, them = [], len = [], bai = [], vidDa = {};
  L.forEach(function (r) { co[r[QL.khoa]] = r; if (r[QL.vid]) vidDa[r[QL.vid]] = 1; });
  var vid = vidRows_().filter(function (r) { return +r[VD.v] > 0 && !vidDa[r[VD.id]] && (vnKey_(r[VD.ten]) === vnKey_(be.ten) || be.nick && vnKey_(r[VD.nick]) === vnKey_(be.nick) && sameClass_(r[VD.lop], be.lop) && vnKey_(r[VD.ten]) === vnKey_(be.goi)); });
  var layVid = function (tu) { for (var i = 0; i < vid.length; i++) if (vid[i][VD.ngay] >= tu) return vid.splice(i, 1)[0][VD.id]; return ''; };
  var moi = function (khoa, loai, ly, tu, v) { if (co[khoa]) return; var r = [khoa, pdLuc_(), be.lop, be.ten, be.nick, loai, ly, tu, '', '', '', 'Chờ quay', '', '', v || '']; co[khoa] = r; them.push(r); };
  /* vinh danh: bảng đã chốt chỉ có nickname và lớp, nên trong lớp phải chỉ có một bé mang tên đó */
  var goi = vnKey_(be.nick || be.goi), mot = be.ds.filter(function (x) { return vnKey_(x[2] || x[1]) === goi; }).length === 1, kho = PropertiesService.getScriptProperties();
  var coTen = function (ds, n) { return mot && (ds || []).slice(0, n).some(function (x) { return vnKey_(x[0]) === goi && sameClass_(x[1], be.lop); }); };
  try { var t = JSON.parse(kho.getProperty('BUC_TCHOT') || 'null'); if (t && t.den >= QUA_TU && coTen(t.ds, 5)) moi('tuan|' + t.den, 'tuan', 'Top 5 vinh danh tuần tới ' + ddmm_(t.den), t.tu); } catch (e) { console.error(e); }
  try { var T = JSON.parse(kho.getProperty('BUC_THANG') || '{}'); Object.keys(T).forEach(function (m) { if (m >= QUA_TU.slice(0, 7) && coTen(T[m], 5)) moi('thang|' + m, 'thang', 'Vinh danh tháng ' + +m.slice(5) + '/' + m.slice(0, 4), m + '-01'); }); } catch (e) { console.error(e); }
  try { var U = JSON.parse(kho.getProperty('BUC_QUY') || '{}'); Object.keys(U).forEach(function (q) { if (coTen(U[q], 3)) moi('quy|' + q, 'quy', 'Vinh danh quý ' + q.slice(6) + '/' + q.slice(0, 4), bucThgKy_(bucQuyM_(q)[0])[0]); }); } catch (e) { console.error(e); }
  /* nuôi lớn xong một Boo: gr lấy từ tab Nuôi Boo trên máy chủ, mỗi Boo chỉ một lượt */
  try { for (var nb = Math.min(40, Math.floor((booNang_()[be.k] || 0) / QUA_BOO)), ib = 1; ib <= nb; ib++) moi('boo|' + ib, 'boo', 'Con nuôi lớn Boo ' + ib + ', được thêm Boo ' + (ib + 1), ymd_(new Date())); } catch (e) { console.error(e); }
  /* một phần bài: P = [{ xong, f, b, tu, den }…] theo thứ tự từng bài */
  var lam = null, lay = function () { return lam || (lam = tgMap_()); };
  var xet = function (khoa, ten, P, r) {
    var so = function (f) { return P.map(function (p, i) { return f(p) ? i : -1; }).filter(function (i) { return i >= 0; }); }, chua = so(function (p) { return !p.xong; });
    var o = { r: r, t: ten, n: P.length, chua: chua, con: so(function (p) { return p.xong && p.b < 0.9 - 1e-9; }), hong: so(function (p) { return p.xong && p.f < 0.5 - 1e-9; }) };
    if (co[khoa]) { o.co = co[khoa][QL.st] === 'Chờ quay' ? 1 : 2; bai.push(o); return; }
    var den = P.reduce(function (a, p) { return p.den > a ? p.den : a; }, ''), tu = P.reduce(function (a, p) { return p.tu < a ? p.tu : a; }, '9');
    if (!chua.length && den < QUA_TU) return;   /* làm xong trước khi có trò này */
    if (!chua.length && !o.hong.length) { var v = layVid(tu); if (v || !o.con.length) { moi(khoa, v ? 'vid' : 'ws', ten, tu, v); o.co = 1; } }
    bai.push(o);
  };
  var sach = function (p) { p = String(p || ''); return /^\/peekabooworksheets\/[\w\-\/.%]{1,200}$/.test(p) && !isExam_(SITE_URL.replace(/\/peekabooworksheets\/$/, '') + p) ? quaDuong_(p) : ''; };
  var B = (Array.isArray(d.bai) ? d.bai : []).slice(0, 12).map(function (x) { return { r: sach(x && x.r), t: clean_(x && x.t, 90), l: (Array.isArray(x && x.l) ? x.l : []).slice(0, 40).map(sach) }; }).filter(function (x) { return x.r && x.l.length && x.l.every(Boolean); });
  if (B.length) {
    /* D: dòng làm từ link có tên giáo viên; D0: mọi dòng của bé. Bé làm đúng Day được giao nhưng mở từ Góc tự học, hoặc link thiếu tên giáo viên, thì vẫn tính */
    var D0 = B.every(function (x) { return co['bai|' + x.r]; }) ? [] : quaDong_(SpreadsheetApp.getActiveSpreadsheet(), be).filter(function (r) { return !isExam_(r[C.url]); }), D = D0.filter(function (r) { return String(r[C.gv]).trim(); });
    var cham = function (R, x, truoc) { return x.l.map(function (p) { return quaCham_(R.filter(function (r) { return quaDuong_(r[C.url]) === p && (!truoc || r[C.date] instanceof Date && ymd_(r[C.date]) < QUA_TU); }), R.length ? lay() : {}); }); };
    var gioi = function (o) { return o.xong && o.b >= 0.9 - 1e-9; }, dat = function (o) { return gioi(o) && o.f >= 0.5 - 1e-9; };
    B.forEach(function (x) {
      /* Day đã đạt từ 90% trước khi có trò này, nay bé làm lại (trang Bài của khoá): không thêm lượt */
      if (!co['bai|' + x.r] && cham(D, x, 1).every(gioi)) { bai.push({ r: x.r, t: x.t, n: x.l.length, chua: [], con: [], hong: [], co: 2 }); return; }
      var P = cham(D, x); if (!P.every(dat) && D0.length > D.length && !cham(D0, x, 1).every(gioi)) { var P0 = cham(D0, x); P = P.map(function (o, i) { return dat(o) || !dat(P0[i]) && o.xong ? o : P0[i]; }); }
      xet('bai|' + x.r, x.t, P, x.r); });
  }
  /* bài Cambridge, IELTS cô giao: chỉ cộng gr cho Boo, không có lượt quay (cô chốt 29/12/2026). Lượt đã có từ trước (khoá giao|…) vẫn giữ */
  /* đã có lượt quà nhóm 1 mà chưa quay, nay cô ghi nhận thêm video: đổi thành lượt nhóm 1 và 2 */
  L.forEach(function (r) { if (r[QL.st] === 'Chờ quay' && r[QL.loai] === 'ws' && /^(bai|giao)\|/.test(r[QL.khoa])) { var v = layVid(r[QL.tu]); if (v) { r[QL.loai] = 'vid'; r[QL.vid] = v; len.push(r); } } });
  if (them.length || len.length) pdKhoa_(function () {
    var sh = gyTab_(QL_TAB, QL_HEAD), R = quaLuot_(), da = {}; R.forEach(function (r, i) { if (quaCua_(r, be)) da[r[QL.khoa]] = i; });
    ddAdd_(sh, them.filter(function (r) { return da[r[QL.khoa]] == null; }));
    len.forEach(function (r) { var i = da[r[QL.khoa]]; if (i != null && R[i][QL.st] === 'Chờ quay') ddPut_(sh, i, r); });
  });
  L = L.concat(them);
  return { ok: true, luot: L.filter(function (r) { return r[QL.st] === 'Chờ quay'; }).map(function (r) { return { k: r[QL.khoa], loai: r[QL.loai], ly: r[QL.ly] }; }),
    qua: L.filter(function (r) { return r[QL.ma] && r[QL.st] !== 'Đã huỷ'; }).slice(-30).reverse().map(function (r) { return [r[QL.ma], r[QL.mon], r[QL.quay].slice(0, 10), r[QL.st] === 'Đã phát' ? 1 : 0]; }),
    kho: quaKho_().filter(function (r) { return +r[QK.con] > 0; }).map(function (r) { return [r[QK.ma], r[QK.mon], r[QK.file], +r[QK.con] <= 3 ? 1 : 0]; }), bai: bai };
}
function ddmm_(s) { return +s.slice(8, 10) + '/' + +s.slice(5, 7); }
/* bốc quà cho một lượt đang chờ. Lượt đã quay rồi thì trả lại đúng món cũ (bé mất mạng, bấm lại) */
function quaQuay_(d) {
  var be = quaBe_(d); if (!be) return { ok: false }; quaKho_();
  return pdKhoa_(function () {
    var sh = gyTab_(QL_TAB), R = quaLuot_(), i = -1, khoa = String(d.khoa || ''); R.forEach(function (r, j) { if (r[QL.khoa] === khoa && quaCua_(r, be)) i = j; });
    if (i < 0 || R[i][QL.st] === 'Đã huỷ') return { ok: false, error: 'Lượt này không còn.' };
    var r = R[i]; if (r[QL.st] !== 'Chờ quay') return { ok: true, ma: r[QL.ma], mon: r[QL.mon], lai: 1 };
    var ks = gyTab_(QK_TAB), K = ddRows_(ks, QK_HEAD), f = QUA_FILE[r[QL.loai]] || '1', ds = [], tong = 0;
    K.forEach(function (x, j) { if (+x[QK.con] > 0 && x[QK.file].split('').some(function (c) { return f.indexOf(c) >= 0; })) { tong += Math.sqrt(+x[QK.con]); ds.push([j, tong]); } });
    if (!ds.length) return { ok: false, het: 1, error: 'Quà nhóm này vừa hết. Con giữ lượt, cô thêm quà rồi con quay nhé.' };
    var s = Math.random() * tong, j = ds.filter(function (x) { return s < x[1]; })[0]; j = (j || ds[ds.length - 1])[0]; var x = K[j];
    x[QK.con] = String(+x[QK.con] - 1); x[QK.trung] = String((+x[QK.trung] || 0) + 1); ddPut_(ks, j, x);
    r[QL.ma] = x[QK.ma]; r[QL.mon] = x[QK.mon]; r[QL.quay] = pdLuc_(); r[QL.st] = 'Chưa phát'; ddPut_(sh, i, r);
    return { ok: true, ma: x[QK.ma], mon: x[QK.mon] };
  });
}
/* --- Văn phòng, Dashboard --- */
function quaTra_() {
  return { ok: true, luot: quaLuot_().slice(-600).reverse().map(function (r) { return { k: r[QL.khoa], at: r[QL.at], lop: r[QL.lop], ten: r[QL.ten], nick: r[QL.nick], loai: r[QL.loai], ly: r[QL.ly], ma: r[QL.ma], mon: r[QL.mon], quay: r[QL.quay], st: r[QL.st], phat: r[QL.phat], ng: r[QL.ng] }; }),
    kho: quaKho_().map(function (r) { return { ma: r[QK.ma], mon: r[QK.mon], dv: r[QK.dv], file: r[QK.file], dau: +r[QK.dau] || 0, trung: +r[QK.trung] || 0, con: +r[QK.con] || 0 }; }) };
}
function quaDs_(d) { var err = thuStaff_(d); return err ? { ok: false, error: err } : quaTra_(); }
/* d.ds [{ k, ten, nick }], d.st: 1 đã phát, 0 bỏ dấu đã phát, -1 huỷ lượt chưa quay */
function quaPhat_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err }; var n = 0;
  pdKhoa_(function () {
    var sh = gyTab_(QL_TAB), can = {}, tu = { '1': 'Chưa phát', '0': 'Đã phát', '-1': 'Chờ quay' }[String(d.st)], toi = { '1': 'Đã phát', '0': 'Chưa phát', '-1': 'Đã huỷ' }[String(d.st)]; if (!toi) return;
    (Array.isArray(d.ds) ? d.ds : []).slice(0, 100).forEach(function (x) { can[x.k + '|' + x.ten + '|' + x.nick] = 1; });
    quaLuot_().forEach(function (r, i) { if (!can[r[QL.khoa] + '|' + r[QL.ten] + '|' + r[QL.nick]] || r[QL.st] !== tu) return; r[QL.st] = toi; r[QL.phat] = +d.st === 1 ? pdLuc_() : ''; r[QL.ng] = ai_(d); ddPut_(sh, i, r); n++; });
  });
  return n ? quaTra_() : { ok: false, error: 'Danh sách vừa thay đổi. Tải lại rồi thử lại nhé.' };
}
/* d.ma trống = thêm món mới. con: số còn lại hiện có trong tủ */
function quaKhoLuu_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var mon = clean_(d.mon, 60), file = '1234'.split('').filter(function (c) { return String(d.file || '').indexOf(c) >= 0; }).join(''), con = Math.round(+d.con); if (!mon || !file || !(con >= 0 && con <= 9999)) return { ok: false, error: 'Cần tên quà, ít nhất một nhóm và số lượng.' };
  quaKho_();
  var e = pdKhoa_(function () {
    var sh = gyTab_(QK_TAB), K = ddRows_(sh, QK_HEAD), i = -1; if (d.ma) { K.forEach(function (r, j) { if (r[QK.ma] === String(d.ma)) i = j; }); if (i < 0) return 'Không thấy món này.'; }
    if (i >= 0 && d.cu != null && +K[i][QK.con] !== +d.cu) return 'Số lượng vừa thay đổi, có bé vừa trúng món này. Tải lại rồi sửa lại nhé.';
    var tr = i >= 0 ? +K[i][QK.trung] || 0 : 0, r = [i >= 0 ? K[i][QK.ma] : 'q' + Date.now().toString(36), mon, clean_(d.dv, 12) || 'cái', file, String(tr + con), String(tr), String(con)];
    if (i >= 0) ddPut_(sh, i, r); else ddAdd_(sh, [r]); return '';
  });
  return e ? { ok: false, error: e } : quaTra_();
}
/* văn phòng tặng lượt: d.lop, d.be [[tên gọi, nickname]…], d.loai ws | vid | tuan | thang | quy | boo, d.ly */
function quaCho_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var o = vwLop_(d.lop), ds = o && QUA_FILE[d.loai] ? (Array.isArray(d.be) ? d.be : []).slice(0, 40).map(function (x) { return vwBe_(o, { n: x[0], k: x[1] }); }).filter(Boolean) : []; if (!ds.length) return { ok: false, error: 'Chọn lớp, bé và loại quà trước nhé.' };
  pdKhoa_(function () { var m = 'cho|' + Date.now().toString(36); ddAdd_(gyTab_(QL_TAB, QL_HEAD), ds.map(function (b) { return [m, pdLuc_(), o.lop, b[0], b[2], d.loai, clean_(d.ly, 90) || 'Cô tặng lượt quay', ymd_(new Date()), '', '', '', 'Chờ quay', '', ai_(d), '']; })); });
  return quaTra_();
}

/* ===== Video trả bài: nhóm Facebook + Zalo =====
   Tab "🎥 Video trả bài" của file THỐNG KÊ, mỗi lần nộp 1 dòng. Dòng Zalo do cô / văn phòng bấm trong bảng Xem kết quả (office/video.js);
   dòng Facebook được chép từ nhóm vào tab này. Số video trong tháng tự lên phiếu nhận xét. Giáo viên chỉ ghi được cho lớp mình. */
var VID_TAB = '🎥 Video trả bài', VID_HEAD = ['Ngày nộp', 'Lớp', 'Họ tên', 'Nickname', 'Nguồn', 'Loại', 'Số video', 'Người ghi', 'Lúc ghi', 'Mã'];
var VD = { ngay: 0, lop: 1, ten: 2, nick: 3, ng: 4, loai: 5, v: 6, ai: 7, at: 8, id: 9 }, VID_LOAI = ['Kids A-Z', 'Thuyết trình', 'Lồng tiếng', 'Khác'];
function vidSheet_(make) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(VID_TAB); if (sh || !make) return sh;
  sh = ss.insertSheet(VID_TAB);
  sh.getRange(1, 1, sh.getMaxRows(), VID_HEAD.length).setNumberFormat('@');   /* giữ ngày dạng chữ 2026-12-24 */
  sh.getRange(1, 1, 1, VID_HEAD.length).setValues([VID_HEAD]).setFontWeight('bold').setBackground('#DCE3FB'); sh.setFrozenRows(1);
  return sh;
}
function vidRows_() { return ddRows_(vidSheet_(), VID_HEAD); }
/* bé nào trong ds [[họ tên, …, nickname]]: khớp họ tên, không có thì nickname (chỉ khi đúng một bé); -1 = không thấy */
function vidBe_(ds, ten, nick, iN) {
  var k = vnKey_(ten), n = vnKey_(nick), a = [];
  for (var i = 0; i < ds.length; i++) if (k && vnKey_(ds[i][0]) === k) return i;
  ds.forEach(function (x, j) { if (n && vnKey_(x[iN]) === n) a.push(j); });
  return a.length === 1 ? a[0] : -1;
}
/* thêm res[lớp].v = [[chỉ số bé, ngày, 'f' Facebook | 'z' Zalo, loại, số video, mã, người ghi]…] */
function vidThem_(res) {
  var rows = vidRows_(), tu = addDays_(ymd_(new Date()), -RESULT_WEEKS * 7);
  Object.keys(res).forEach(function (lop) {
    var o = res[lop]; o.v = [];
    rows.forEach(function (r) {
      if (r[VD.ngay] < tu || !(+r[VD.v] > 0) || !sameClass_(r[VD.lop], lop)) return;
      var i = vidBe_(o.s, r[VD.ten], r[VD.nick], 1); if (i < 0) i = o.s.push([r[VD.ten] || r[VD.nick], r[VD.nick]]) - 1;
      o.v.push([i, r[VD.ngay], r[VD.ng] === 'Zalo' ? 'z' : 'f', r[VD.loai], +r[VD.v] || 0, r[VD.id], r[VD.ai]]);
    });
  });
  return res;
}
/* phiếu nhận xét: số video 1 lớp 1 tháng → { khoá họ tên: { f, z } } */
function vidMonth_(lop, thang, roster) {
  var out = {}, ds = roster.map(function (x) { return [x.name, x.nickname]; });
  vidRows_().forEach(function (r) {
    if (r[VD.ngay].slice(0, 7) !== thang || !sameClass_(r[VD.lop], lop)) return;
    var i = vidBe_(ds, r[VD.ten], r[VD.nick], 1), k = vnKey_(i < 0 ? r[VD.ten] || r[VD.nick] : ds[i][0]), o = out[k] || (out[k] = { f: 0, z: 0 });
    o[r[VD.ng] === 'Zalo' ? 'z' : 'f'] += +r[VD.v] || 0;
  });
  return out;
}
/* lớp mà tài khoản này được ghi: Văn phòng, Tổng = mọi lớp; giáo viên = lớp mình */
function vidLop_(d) {
  var gv = clean_(d.gv, 60), lop = clean_(d.lop, 60);
  return classList_(45).classes.filter(function (c) { return sameClass_(c.lop, lop) && (CENTER_ROLES[gv] || c.gv === gv); })[0] || null;
}
function vidSave_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var c = vidLop_(d); if (!c) return { ok: false, error: 'Tài khoản này không ghi được cho lớp này.' };
  var nay = ymd_(new Date()), ngay = d.ngay ? String(d.ngay) : nay, so = +d.so, loai = String(d.loai || '');
  if (!lichDay_(ngay) || ngay > nay || ngay < addDays_(nay, -92)) return { ok: false, error: 'Ngày nhận không đúng.' };
  if (!(so >= 1 && so <= 50 && so === Math.floor(so))) return { ok: false, error: 'Số video từ 1 đến 50.' };
  if (VID_LOAI.indexOf(loai) < 0) return { ok: false, error: 'Chưa chọn loại video.' };
  var ds = rosterOf_(c.lop), i = vidBe_(ds, d.ten, d.nick, 2), ten = i < 0 ? clean_(d.ten, 60) : ds[i][0], nick = i < 0 ? clean_(d.nick, 30) : ds[i][2];
  if (!ten) return { ok: false, error: 'Chưa chọn tên bé.' };
  var id = Utilities.getUuid().slice(0, 8);
  return pdKhoa_(function () {
    /* văn phòng và cô cùng ghi một video: báo lại dòng đã có, bấm "Vẫn cộng thêm" (d.them) mới ghi.
       Trùng = cùng bé, người khác ghi trong vòng 1 ngày, hoặc chính người này ghi cùng ngày cùng loại */
    if (!d.them) {
      var a = addDays_(ngay, -1), b = addDays_(ngay, 1), ai = clean_(d.gv, 60);
      var cu = vidRows_().filter(function (r) {
        return r[VD.ng] === 'Zalo' && sameClass_(r[VD.lop], c.lop) && vnKey_(r[VD.ten]) === vnKey_(ten) && (r[VD.ai] !== ai ? r[VD.ngay] >= a && r[VD.ngay] <= b : r[VD.ngay] === ngay && r[VD.loai] === loai);
      }).map(function (r) { return { ai: r[VD.ai], ngay: r[VD.ngay], loai: r[VD.loai], so: +r[VD.v] || 0, id: r[VD.id] }; });
      if (cu.length) return { ok: true, trung: cu };
    }
    ddAdd_(vidSheet_(true), [[ngay, c.lop, ten, nick, 'Zalo', loai, String(so), clean_(d.gv, 60), pdLuc_(), id]]);
    return { ok: true, id: id, ngay: ngay };
  });
}
/* bấm nhầm: chỉ xoá được dòng Zalo của lớp mình */
function vidDel_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var c = vidLop_(d); if (!c) return { ok: false, error: 'Tài khoản này không sửa được lớp này.' };
  return pdKhoa_(function () {
    var sh = vidSheet_(), at = -1;
    ddRows_(sh, VID_HEAD).forEach(function (r, i) { if (r[VD.id] && r[VD.id] === String(d.id) && r[VD.ng] === 'Zalo' && sameClass_(r[VD.lop], c.lop)) at = i; });
    if (at < 0) return { ok: false, error: 'Không tìm thấy dòng này.' };
    sh.deleteRow(at + 2); return { ok: true };
  });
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
function giaoRows_(sh) { var n = sh ? sh.getLastRow() - 1 : 0; return n > 0 ? tenDong_(sh.getRange(2, 1, n, GIAO_HEAD.length).getValues(), G.name, G.nick) : []; }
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
  var want = (Array.isArray(d.who) ? d.who : []).map(function (x) { return vnKey_(clean_(x && x[0], 60)) + '|' + vnKey_(clean_(x && x[1], 30)); });
  var kids = own || (extra.length && !want.length && !d.all) ? [] : rosterOf_(c.lop).filter(function (x) { return !want.length || want.indexOf(vnKey_(clean_(x[1], 60)) + '|' + vnKey_(clean_(x[2], 30))) >= 0; });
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
/* 💡 nhắc trước khi giao (assign/teach.js: PKTeach.nhac): bài trong d.items (link) từng bé đã làm chưa, được bao nhiêu %.
   d.lop hoặc d.ot (nhóm ôn thi), d.extra [tên tự nhập…]. Chỉ để nhắc, không chặn giao bài.
   Trả về be [{ i, n, k }] và kq[bài] = { i: [% lần 1, % cao nhất, số phần đã nộp, lần nộp gần nhất, ngày giao mà chưa làm] }; bài không chấm điểm: % = null */
function bkKhop_(done, giao) {
  if (urlIn_(done, giao)) return true;
  /* cả đề và từng part của cùng một đề: /t/r3/full/rw và /t/r3/p/r2 */
  var a = urlKey_(done).match(/^(.*#\/t\/[^\/]+)\/(p|full)\/([a-z0-9-]+)/), b = urlKey_(giao).match(/^(.*#\/t\/[^\/]+)\/(p|full)\/([a-z0-9-]+)/);
  if (!a || !b || a[1] !== b[1] || a[2] === b[2]) return false;
  var de = a[2] === 'full' ? a[3] : b[3], part = a[2] === 'full' ? b[3] : a[3];
  return part.indexOf(de) === 0 || de === 'rw' && /^[rw]/.test(part);
}
function baiKq_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60), all = OFFICE_ACC.indexOf(gv) >= 0, k = fbKey_(d.lop || ''), be = [], goc = function (t) { return fbKey_(t).replace(/^GRF/, ''); };
  if (d.ot) {
    var g = otNhom_().filter(function (x) { return x.id === String(d.ot); })[0], c = g && otCua_(g, gv);
    if (!c || !(c.ql || c.ht)) return { ok: false, error: 'Tài khoản này không xem được nhóm ôn thi này.' };
    be = g.be.map(function (b) { return { i: b.n + '|' + b.k, n: b.n, k: b.k, ten: vnKey_(b.n), nick: vnKey_(b.k), lop: goc(b.lop) }; });
  } else {
    var L = classList_().classes.filter(function (x) { return fbKey_(x.lop) === k; });
    if (!all && L.length && !L.some(function (x) { return x.gv === gv; })) return { ok: false, error: 'Lớp này không phải lớp của cô.' };
    if (L.length || all) be = rosterOf_(d.lop || '').map(function (x) { return { i: x[1] + '|' + x[2], n: x[1], k: x[2], ten: vnKey_(x[0]), nick: vnKey_(x[2]), lop: goc(d.lop) }; });
    (Array.isArray(d.extra) ? d.extra : []).slice(0, 60).forEach(function (n) { n = clean_(n, 60); if (n) be.push({ i: n + '|', n: n, k: '', ten: vnKey_(n), nick: '', lop: goc(d.lop), go: 1 }); });
  }
  var bai = (Array.isArray(d.items) ? d.items : []).slice(0, 80).map(function (u) { return clean_(u, 500); }), kq = bai.map(function () { return {}; }), tam = {};
  var ra = function () { return { ok: true, be: be.map(function (b) { return { i: b.i, n: b.n, k: b.k }; }), kq: kq }; };
  if (!be.length || !bai.some(function (u) { return u.indexOf(SITE_URL) === 0; })) return ra();
  /* tên bé trên một dòng → bé trong danh sách. Đủ họ tên: nhận cả khi bé làm bài lúc còn học lớp khác; tên ngắn: chỉ nhận trong lớp và chỉ khi khớp đúng 1 bé */
  var nho = {}, aiLam = function (ten, nick, lop) {
    var id = ten + '|' + nick + '|' + lop; if (id in nho) return nho[id];
    var n = vnKey_(ten), h = vnKey_(nick), l = goc(lop), hit = be.filter(function (b) { return b.ten === n && (b.lop === l || !b.go && n.split(' ').length > 2 && (!h || !b.nick || h === b.nick)); });
    if (!hit.length) hit = be.filter(function (b) {
      if (b.lop !== l) return false; if (b.go) { var w = (n + ' ' + h).split(' '); return b.ten.split(' ').every(function (x) { return w.indexOf(x) >= 0; }); }
      var tu = n.split(' '), co = b.ten.split(' ').concat(b.nick.split(' '));   /* bé gõ thiếu họ: "Minh Anh", "Tom Bảo An" */
      if (tu.length < 2) return n === b.nick || n === b.ten.split(' ').pop();
      return tu.every(function (x) { return co.indexOf(x) >= 0; }) || h && h === b.nick && tu.pop() === b.ten.split(' ').pop();
    });
    return nho[id] = hit.length === 1 ? hit[0].i : '';
  };
  var khop = {}, baiNao = function (u) { u = String(u); if (!(u in khop)) khop[u] = bai.map(function (b, i) { return bkKhop_(u, b) ? i : -1; }).filter(function (i) { return i >= 0; }); return khop[u]; };
  var ghi = function (r) {   /* r = { u, sec, i: bé, f, l, t, at }; r.bo: bài đã có dòng kết quả thì thôi */
    baiNao(r.u).forEach(function (j) {
      if (r.bo && r.bo[j + '|' + r.i]) return;
      var x = tam[j + '|' + r.i] = tam[j + '|' + r.i] || { p: {}, at: 0 }, ex = r.u.replace(/[?#].*$/, '') + '|' + (r.u.match(/#.*$/) || [''])[0] + '|' + (/\/bai-\d+\//.test(r.u) ? '' : r.sec.replace(/ · (Lần|Sửa) .*$/, '')), q = x.p[ex];
      x.at = Math.max(x.at, r.at); if (!q) q = x.p[ex] = { f: null, b: 0, t: 0 };
      if (r.t > 0 && r.l !== '') { if (q.f == null) { q.f = (r.f === '' ? +r.l : +r.f) / r.t; q.t = r.t; } q.b = Math.max(q.b, +r.f / r.t, +r.l / r.t); }
    });
  };
  var thi = bai.some(isExam_), rows = bai.every(isExam_) ? [] : weekRows_().filter(function (r) { return !isExam_(r[C.url]); }), giao = [], ss = thi ? examBook_(false) : null;
  if (ss) { rows = rows.concat(weekRows_(ss)); giao = giaoRows_(ss.getSheetByName(GIAO_TAB)); }
  var moc = function (x) { return x instanceof Date ? +x : 0; };
  rows.forEach(function (r) {
    if (/^Đã làm 0\//.test(r[C.sec]) || !baiNao(r[C.url]).length) return;
    var i = aiLam(r[C.name], r[C.nick], r[C.cls]); if (i) ghi({ u: String(r[C.url]), sec: String(r[C.sec]), i: i, f: r[C.first], l: r[C.last], t: +r[C.total], at: moc(r[C.date]) });
  });
  /* tab Bài đã giao: giữ cả bài cũ hơn 20 tuần, và bài đã giao mà bé chưa làm */
  var cho = {}, cu = {}; Object.keys(tam).forEach(function (x) { cu[x] = 1; });
  giao.forEach(function (r) {
    var js = baiNao(r[G.url]); if (!js.length) return; var i = aiLam(r[G.name], r[G.nick], r[G.cls]); if (!i) return;
    if (!r[G.done]) js.forEach(function (j) { if (urlKey_(r[G.url]) === urlKey_(bai[j])) cho[j + '|' + i] = moc(r[G.at]); });
    else ghi({ bo: cu, u: String(r[G.url]), sec: '', i: i, f: r[G.first], l: r[G.last], t: +r[G.total], at: moc(r[G.done]) });
  });
  Object.keys(tam).concat(Object.keys(cho)).forEach(function (x) {
    var a = x.indexOf('|'), j = +x.slice(0, a), i = x.slice(a + 1), o = tam[x], f = 0, b = 0, t = 0, n = 0;
    if (o) Object.keys(o.p).forEach(function (e) { var q = o.p[e]; n++; if (q.t) { f += q.f * q.t; b += q.b * q.t; t += q.t; } });
    kq[j][i] = [t ? Math.floor(100 * f / t + 1e-6) : null, t ? Math.floor(100 * b / t + 1e-6) : null, n, o ? o.at : 0, cho[x] || 0];
  });
  return ra();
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
/* ⏰ giao lại, gia hạn (nút trong chuông, assign/teach.js): { id: mã bài trong alerts_ (mã giao|lớp), be: [[họ tên, nickname]…], due: yyyy-mm-dd }.
   Chỉ đổi dòng của bé chưa làm: ngày giao thành bây giờ, hạn mới; ngày giao lần đầu giữ ở ghi chú của ô. Giáo viên chỉ đổi được lớp mình hoặc nhóm ôn thi mình hỗ trợ */
function giaoHan_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60), all = OFFICE_ACC.indexOf(gv) >= 0, id = String(d.id || ''), ngay = String(d.due || ''), be = (Array.isArray(d.be) ? d.be : []).slice(0, 80).map(function (x) { return vnKey_(x && x[0]) + '|' + vnKey_(x && x[1]); });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ngay) || ngay < ymd_(new Date())) return { ok: false, error: 'Chọn hạn mới từ hôm nay trở đi nhé.' };
  if (!be.length) return { ok: false, error: 'Chọn ít nhất một bé nhé.' };
  var due = Utilities.parseDate(ngay + ' 23:59', TZ, 'yyyy-MM-dd HH:mm'), on = {}; try { on = otBao_(); } catch (e) { console.error(e); }
  return pdKhoa_(function () {
    var ss = examBook_(false), sh = ss && ss.getSheetByName(GIAO_TAB), now = new Date(), n = 0, xong = 0, lop = '', t = '';
    giaoRows_(sh).forEach(function (r, i) {
      if (r[G.id] + '|' + r[G.cls] !== id || be.indexOf(vnKey_(r[G.name]) + '|' + vnKey_(r[G.nick])) < 0) return;
      var h = on[(String(r[G.id]).match(/^ot:([^:]+):/) || [])[1]]; if (!(all || r[G.gv] === gv || h && h.gv === gv)) return;
      if (r[G.done]) { xong++; return; }
      var o = sh.getRange(i + 2, G.at + 1); if (r[G.at] instanceof Date && !o.getNote()) o.setNote('Giao lần đầu ' + Utilities.formatDate(r[G.at], TZ, 'dd/MM/yyyy'));
      sh.getRange(i + 2, G.at + 1, 1, 2).setValues([[now, due]]); n++; lop = r[G.cls]; t = r[G.task];
    });
    if (!n) return { ok: false, error: xong ? 'Các bé này vừa làm bài xong rồi.' : 'Không thấy bài này trong danh sách đã giao. Tải lại trang nhé.' };
    SpreadsheetApp.flush(); return { ok: true, n: n, xong: xong, at: +now, due: +due, lop: lop, t: t };
  });
}
/* chuông thông báo: bài đã giao trong 45 ngày, từng bé đã làm hay chưa. Giáo viên chỉ nhận lớp mình */
function alerts_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60), all = OFFICE_ACC.indexOf(gv) >= 0, ss = examBook_(false), by = {}, out = [], from = +new Date() - GIAO_DAYS * 864e5;
  var on = {}; try { on = otBao_(); } catch (e) { console.error(e); }   /* 🎓 bài của nhóm ôn thi: cô hỗ trợ cũng nhận */
  giaoRows_(ss && ss.getSheetByName(GIAO_TAB)).forEach(function (r) {
    var h = on[(String(r[G.id]).match(/^ot:([^:]+):/) || [])[1]];
    if (!(r[G.at] instanceof Date) || +r[G.at] < from || !(all || r[G.gv] === gv || h && h.gv === gv)) return;
    var k = r[G.id] + '|' + r[G.cls], o = by[k];
    if (!o) { o = by[k] = { id: k, at: +r[G.at], due: r[G.due] instanceof Date ? +r[G.due] : 0, lop: r[G.cls], gv: r[G.gv], t: r[G.task], u: r[G.url], s: [] }; if (h) o.ot = h.gv; out.push(o); }
    o.s.push([r[G.nick] || (String(r[G.name]).split(' ').length < 3 ? r[G.name] : givenOf_(r[G.name])), r[G.done] instanceof Date ? +r[G.done] : 0, r[G.last], r[G.total], String(r[G.name]), String(r[G.nick] || ''), r[G.due] instanceof Date ? +r[G.due] : 0]);
    o.at = Math.max(o.at, +r[G.at]);
  });
  out.forEach(function (o) { var h = o.s.filter(function (k) { return !k[1]; }).map(function (k) { return k[6]; }); if (h.length) o.due = Math.min.apply(null, h.filter(Number).concat(h.some(Number) ? [] : [0])); });   /* gia hạn riêng từng bé: lấy hạn sớm nhất của bé chưa làm */
  out.sort(function (a, b) { return b.at - a.at; });
  var hs = []; if (CENTER_ROLES[gv] === 'admin') try { hs = hsBao_(); } catch (e) {}
  var pd = []; try { pd = pdBao_(gv, all); } catch (e) {}
  var gy = { y: [], g: [] }; try { if (!laTa_()) gy = gyBao_(gv, all); } catch (e) {}
  var vd = []; if (!all) try { vd = vhDs_(gv, false); } catch (e) {}   /* 🏆 báo cho giáo viên của lớp */
  var xin = []; if (!all) try { xin = pngBao_(gv); } catch (e) {}   /* phiếu trễ: lý do đã gửi, Dashboard đã gia hạn chưa */
  var px = []; if (!all) try { px = pnlBao_(gv); } catch (e) {}   /* 📝 phiếu nhận xét: tới hạn, còn thiếu, đã ghi nhận */
  var nv; if (CENTER_ROLES[gv] === 'admin' && !d.xem) try { nv = nkMoi_(); } catch (e) { console.error(e); }
  var moi = { lam: [], vid: [] }; try { moi = moiBao_(gv, all); } catch (e) { console.error(e); }
  return { ok: true, items: out, sheet: all && ss ? ss.getUrl() : '', hs: hs, pd: pd, gy: gy, vd: vd, px: px, xin: xin, lam: moi.lam, vid: moi.vid, nv: nv, toi: nv ? (TK_ ? TK_.ten : 'Admin') : undefined };
}

/* 🔔 chuông: bé vừa làm bài (lesson plan, Cambridge, IELTS) và video vừa ghi (Facebook, Zalo) trong 2 ngày qua.
   Tính chung mọi lớp rồi nhớ 2 phút cho nhẹ; giáo viên chỉ nhận lớp của mình. lam/vid = [{ lop, gv, d: ngày, at: lần mới nhất, s: [từng bé, mới nhất trước] }] */
function moiBao_(gv, all) {
  var cache = CacheService.getScriptCache(), hit = cache.get('moibao2'), o = hit ? JSON.parse(hit) : null;
  if (!o) {
    o = moiTinh_();
    try { cache.put('moibao2', JSON.stringify(o), 120); } catch (e) {}
  }
  var cua = function (x) { return all || x.gv === gv; };
  return { lam: o.lam.filter(cua), vid: o.vid.filter(cua) };
}
function moiTinh_() {
  var now = new Date(), tu = +now - 2 * 864e5, nay = ymd_(now), by = {}, lam = {}, vid = {};
  var hit = CacheService.getScriptCache().get('classes'), ds = (hit ? JSON.parse(hit) : classList_()).classes;
  ds.forEach(function (c) { by[fbKey_(c.lop)] = c; });
  var lopCua = function (t) { var k = fbKey_(t); return by[k] || by[k.replace(/^GRF/, '')] || by['GRF' + k] || null; };
  var ten = function (n, nick) { return String(nick || (String(n).trim().split(/\s+/).length < 3 ? n : givenOf_(n))).trim(); };
  var the = function (m, c, d) { var k = c.lop + '|' + d; return m[k] || (m[k] = { lop: c.lop, gv: c.gv, d: d, at: 0, s: {} }); };
  var tuan = [weekTitle_(moiThu2_(now)), weekTitle_(moiThu2_(new Date(tu)))].filter(function (t, i, a) { return a.indexOf(t) === i; });
  var sach = [SpreadsheetApp.getActiveSpreadsheet()]; try { sach.push(examBook_(false)); } catch (e) {}
  sach.forEach(function (ss) {
    if (ss) tuan.forEach(function (t) {
      var sh = ss.getSheetByName(t); if (sh) dataRows_(sh).forEach(function (r) {
        var at = r[C.date] instanceof Date ? +r[C.date] : 0, c = at >= tu && lopCua(r[C.cls]); if (!c || /^Đã làm 0\//.test(r[C.sec])) return;   /* mới mở bài, hẹn làm sau: chưa tính */
        var x = the(lam, c, ymd_(r[C.date])), g = isExam_(r[C.url]) ? { k: r[C.task], t: String(r[C.task]).slice(0, 60) } : dayOf_(r[C.url], r[C.task]);
        var i = vnKey_(givenOf_(r[C.name])).split(' ').pop() + '|' + vnKey_(r[C.nick]);   /* bé gõ thiếu họ vẫn là một bé */
        var k = i + '|' + g.k, s = x.s[k] || (x.s[k] = { i: i, e: {}, n: ten(r[C.name], r[C.nick]), f: String(r[C.name]), k: String(r[C.nick] || ''), g: isExam_(r[C.url]) ? '' : g.k, u: String(r[C.url]).slice(SITE_URL.length), b: g.t, d: 0, t: 0, at: 0 });
        if (+r[C.total] > 0 && r[C.last] !== '') {   /* làm lại cùng một bài: lấy lần cao nhất, không cộng dồn (như resultsOf_) */
          var ex = String(r[C.url]).replace(/\?.*$/, '') + '|' + (/\/bai-\d+\//.test(r[C.url]) ? '' : String(r[C.sec]).replace(/ · (Lần|Sửa) .*$/, '')), q = s.e[ex];
          if (!q || +r[C.last] / +r[C.total] > q[0] / q[1]) { if (q) { s.d -= q[0]; s.t -= q[1]; } s.e[ex] = [+r[C.last], +r[C.total]]; s.d += +r[C.last]; s.t += +r[C.total]; }
        }
        s.at = Math.max(s.at, at); x.at = Math.max(x.at, at);
      });
    });
  });
  /* chỉ báo video nộp trong 7 ngày qua: chép bù video cũ thì không báo */
  var cu = addDays_(nay, -7); vidRows_().slice(-600).forEach(function (r) {
    var at = moiLuc_(r[VD.at]), c = at >= tu && r[VD.ngay] >= cu && +r[VD.v] > 0 && lopCua(r[VD.lop]); if (!c) return;
    var x = the(vid, c, ymd_(new Date(at)));
    x.s[r[VD.id] || Object.keys(x.s).length] = { n: ten(r[VD.ten], r[VD.nick]), f: r[VD.ng] === 'Zalo' ? 0 : 1, l: r[VD.loai], v: +r[VD.v], ai: r[VD.ai], ng: r[VD.ngay], at: at }; x.at = Math.max(x.at, at);
  });
  var xong = function (m) {
    return Object.keys(m).map(function (k) { var x = m[k]; x.s = Object.keys(x.s).map(function (i) { delete x.s[i].e; return x.s[i]; }).sort(function (a, b) { return b.at - a.at; }); return x; })
      .sort(function (a, b) { return b.at - a.at; });
  };
  return { lam: xong(lam), vid: xong(vid) };
}
function moiThu2_(d) { var s = Utilities.formatDate(d, TZ, 'yyyy-MM-dd u').split(' '), p = s[0].split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] - (+s[1] - 1))); }
/* "2026-12-25 16:30" (giờ Việt Nam) → mốc giờ; không đọc được = 0 */
function moiLuc_(s) { var m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{1,2}):(\d{2}))?/); return m ? Date.UTC(+m[1], m[2] - 1, +m[3], +(m[4] || 0) - 7, +(m[5] || 0)) : 0; }

/* ===== 🎈 English Club (office/club.js, english-club/, dang-ky-club/) =====
   Mỗi buổi 1 dòng ở tab "🎈 English Club" trong file Điểm danh. Giờ tự chọn, không theo ca của Lịch dạy, không tính vào bảng lương.
   Tổng, Văn phòng: xem, tạo, sửa, xoá mọi buổi. Giáo viên: xem buổi của mình, sửa chủ đề, tài liệu, bài về nhà, học sinh và điểm danh.
   Cột Học sinh: JSON [{ id: phMa_, t: họ tên, n: tên gọi, k: nickname, l: lớp, dk: 1 = ba mẹ đăng ký, co: 1 = có mặt }] */
var EC_TAB = '🎈 English Club', EC_HEAD = ['Mã', 'Ngày', 'Từ', 'Đến', 'Giáo viên', 'Chủ đề', 'Cấp độ', 'Đồng phục', 'Tài liệu lớp', 'Bài về nhà', 'Học sinh (đừng sửa tay)', 'Người tạo', 'Tạo lúc', 'Xoá lúc'];
var EC = { id: 0, d: 1, tu: 2, den: 3, gv: 4, cd: 5, cap: 6, dp: 7, tl: 8, bt: 9, hs: 10, by: 11, tao: 12, xoa: 13 }, EC_MAX = 120;
function ecHs_(r) { try { var a = JSON.parse(r[EC.hs]); if (!Array.isArray(a)) return []; a.forEach(function (h) { h.k = tenNk_(h.k); }); return a; } catch (e) { return []; } }
function ecCua_(r, gv) { return !!r[EC.id] && !r[EC.xoa] && (!!CENTER_ROLES[gv] || r[EC.gv] === gv); }
function ecRa_(rows, gv) {
  var tu = lcAdd(ymd_(new Date()), -180);
  return { ok: true, me: gv, vp: CENTER_ROLES[gv] && !laTa_() ? 1 : 0, gvs: lichGvs_().map(function (g) { return g.web; }), items: rows.filter(function (r) { return ecCua_(r, gv) && r[EC.d] >= tu; }).map(function (r) {
    return { id: r[EC.id], d: r[EC.d], tu: r[EC.tu], den: r[EC.den], gv: r[EC.gv], cd: r[EC.cd], cap: r[EC.cap], dp: r[EC.dp], tl: r[EC.tl], bt: r[EC.bt], hs: ecHs_(r).map(function (h) { return { id: h.id, n: h.n, k: h.k, lop: h.l, dk: h.dk ? 1 : 0, co: h.co ? 1 : 0 }; }) };
  }) };
}
function ecRows_() { return ddRows_(ddTab_(EC_TAB, EC_HEAD), EC_HEAD); }
function ecGhi_(sh, row, r) {
  if (row > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 50);
  sh.getRange(row, 1, 1, EC_HEAD.length).setNumberFormat('@').setValues([r]);
}
function ecXem_(d) { var err = auth_(d); return err ? { ok: false, error: err } : ecRa_(ecRows_(), clean_(d.gv, 60)); }
/* tạo (không có id) hoặc sửa. d.hs = [{ id, co }]: danh sách sau khi cô thêm, bớt; bé ba mẹ vừa đăng ký mà màn hình cô chưa thấy (không có trong d.cu) thì giữ lại */
function ecLuu_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60), vp = !!CENTER_ROLES[gv], ngay = ntNgay_(d.d), gio = /^([01]\d|2[0-3]):[0-5]\d$/;
  if (!d.id && !vp) return { ok: false, error: 'Văn phòng tạo buổi English Club. Cô nhắn văn phòng nhé.' };
  if (vp && !ngay) return { ok: false, error: 'Cô chọn ngày nhé.' };
  if (vp && (!gio.test(d.tu) || !gio.test(d.den) || d.tu >= d.den)) return { ok: false, error: 'Giờ kết thúc phải sau giờ bắt đầu.' };
  if (vp && !lichGvs_().some(function (g) { return g.web === d.co; })) return { ok: false, error: 'Cô chọn giáo viên nhé.' };
  var chu = function (s, n) { return String(s == null ? '' : s).replace(/[\u0000-\u0009\u000b-\u001f]/g, ' ').trim().replace(/^[=+@]+/, '').slice(0, n); };
  var xin = Array.isArray(d.hs) ? d.hs.slice(0, EC_MAX) : null, cu = Array.isArray(d.cu) ? d.cu.map(String) : [];
  var L = xin && xin.length ? pdBe_(pdLich_()) : [], be = {}; L.forEach(function (b) { be[phMa_(b.ten, b.lop)] = b; });
  return pdKhoa_(function () {
    var sh = ddTab_(EC_TAB, EC_HEAD, true), rows = ddRows_(sh, EC_HEAD), i = d.id ? rows.map(function (r) { return r[EC.id]; }).indexOf(String(d.id)) : -1;
    if (d.id && (i < 0 || !ecCua_(rows[i], gv))) return { ok: false, error: 'Buổi này không còn nữa. Cô tải lại trang nhé.' };
    var r = d.id ? rows[i] : EC_HEAD.map(function () { return ''; });
    if (!d.id) { r[EC.id] = Utilities.getUuid().replace(/-/g, '').slice(0, 12); r[EC.by] = gv; r[EC.tao] = pdLuc_(); }
    if (vp) { r[EC.d] = ngay; r[EC.tu] = d.tu; r[EC.den] = d.den; r[EC.gv] = clean_(d.co, 60); }
    r[EC.cd] = chu(d.cd, 80); r[EC.cap] = chu(d.cap, 40); r[EC.dp] = chu(d.dp, 120); r[EC.tl] = chu(d.tl, 1500); r[EC.bt] = chu(d.bt, 500);
    if (xin) {
      var co = {}, gi = ecHs_(r), m = {}; gi.forEach(function (h) { m[h.id] = h; });
      var ds = xin.map(function (x) {
        var id = String(x && x.id || ''), h = m[id], b = be[id]; if (co[id] || !h && !b) return null; co[id] = 1;
        h = h || { id: id, t: b.ten, n: b.given, k: b.nick, l: b.lop }; if (x.co) h.co = 1; else delete h.co; return h;
      }).filter(Boolean);
      r[EC.hs] = JSON.stringify(ds.concat(gi.filter(function (h) { return !co[h.id] && h.dk && cu.indexOf(h.id) < 0; })));
    }
    ecGhi_(sh, i >= 0 ? i + 2 : sh.getLastRow() + 1, r); if (i < 0) rows.push(r);
    var o = ecRa_(rows, gv); o.moi = r[EC.id]; return o;
  });
}
function ecXoa_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60); if (!CENTER_ROLES[gv]) return { ok: false, error: 'Văn phòng mới xoá được buổi Club.' };
  return pdKhoa_(function () {
    var sh = ddTab_(EC_TAB, EC_HEAD), rows = ddRows_(sh, EC_HEAD), i = rows.map(function (r) { return r[EC.id]; }).indexOf(String(d.id || ''));
    if (i >= 0 && !rows[i][EC.xoa]) { rows[i][EC.xoa] = pdLuc_(); ecGhi_(sh, i + 2, rows[i]); }
    return ecRa_(rows, gv);
  });
}
/* trang đăng ký của ba mẹ (không đăng nhập): chỉ trả ngày giờ, cô, chủ đề; không trả danh sách bé */
function ecTim_(rows, id) { for (var i = 0; i < rows.length; i++) if (id && rows[i][EC.id] === String(id) && !rows[i][EC.xoa]) return i; return -1; }
function ecMo_(r) { return r[EC.d] + ' ' + r[EC.den] > pdLuc_(); }
function ecBuoi_(d) {
  var rows = ecRows_(), i = ecTim_(rows, d.id); if (i < 0) return { ok: false, error: 'Buổi English Club này không còn nữa. Ba mẹ xem lại thông báo mới nhất nhé.' };
  var r = rows[i]; return { ok: true, d: r[EC.d], tu: r[EC.tu], den: r[EC.den], gv: r[EC.gv], cd: r[EC.cd], cap: r[EC.cap], dp: r[EC.dp], mo: ecMo_(r) ? 1 : 0 };
}
function ecDk_(d) {
  var cache = CacheService.getScriptCache(), kk = 'ecdk-' + Math.floor(+new Date() / 6e4), n0 = +(cache.get(kk) || 0);
  if (n0 >= 40) return { ok: false, error: 'Đang có nhiều ba mẹ đăng ký cùng lúc. Ba mẹ thử lại sau 1 phút nhé.' }; cache.put(kk, String(n0 + 1), 120);
  var b = d.be ? phBe_(pdLich_(), d.be) : null; if (!b) return { ok: false, error: 'Chưa tìm thấy tên con. Ba mẹ nhập lại tên giúp Peekaboo nhé.' };
  return pdKhoa_(function () {
    var sh = ddTab_(EC_TAB, EC_HEAD), rows = ddRows_(sh, EC_HEAD), i = ecTim_(rows, d.id); if (i < 0) return { ok: false, error: 'Buổi English Club này không còn nữa. Ba mẹ xem lại thông báo mới nhất nhé.' };
    if (!ecMo_(rows[i])) return { ok: false, error: 'Buổi này đã kết thúc. Hẹn con ở buổi sau nhé!' };
    var hs = ecHs_(rows[i]), h = hs.filter(function (x) { return x.id === String(d.be); })[0];
    if (!h && hs.length >= EC_MAX) return { ok: false, error: 'Buổi này đã đủ chỗ. Ba mẹ nhắn Zalo 0888545159 giúp Peekaboo nhé.' };
    if (!h || !h.dk) { if (h) h.dk = 1; else hs.push({ id: String(d.be), t: b.ten, n: b.given, k: b.nick, l: b.lop, dk: 1 }); rows[i][EC.hs] = JSON.stringify(hs); ecGhi_(sh, i + 2, rows[i]); }
    return { ok: true, da: h ? 1 : 0 };
  });
}
/* link bài về nhà mang lớp ENGLISH CLUB: bé chọn tên trong các bé của những buổi 45 ngày gần đây */
function ecRoster_() {
  var tu = lcAdd(ymd_(new Date()), -45), co = {}, out = [];
  ecRows_().forEach(function (r) { if (r[EC.id] && !r[EC.xoa] && r[EC.d] >= tu) ecHs_(r).forEach(function (h) { if (!co[h.id]) { co[h.id] = 1; out.push([h.t, h.n, h.k]); } }); });
  return out;
}
/* kết quả bài về nhà của 1 buổi: điểm lần cuối từng bài của từng bé */
function ecKq_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60), rows = ecRows_(), i = ecTim_(rows, d.id); if (i < 0 || !ecCua_(rows[i], gv)) return { ok: false, error: 'Buổi này không còn nữa. Cô tải lại trang nhé.' };
  var bai = String(rows[i][EC.bt]).trim().replace(/[?#].*$/, '').replace(/index\.html$/, ''), m = {}, thu = []; if (!bai) return { ok: true, kq: [] };
  weekRows_().forEach(function (r) {
    if (fbKey_(r[C.cls]) !== 'ENGLISHCLUB' || String(r[C.url]).indexOf(bai) !== 0) return;
    var k = vnKey_(r[C.name]), o = m[k]; if (!o) { o = m[k] = { t: r[C.name], n: givenOf_(String(r[C.name])), k: r[C.nick], bai: [] }; thu.push(o); }
    o.bai.push({ t: String(r[C.sec] || r[C.task]), b: r[C.last], n: r[C.total] });
  });
  return { ok: true, kq: thu };
}

/* ===== 🗓 Lịch ghi chú (office/ghichu.js): nằm trong mục Lịch dạy của Dashboard, Văn phòng, Giáo viên =====
   Tab "🗓 Lịch ghi chú" trong file bảo mật, mỗi việc một dòng. Loại: sn = sinh nhật (mọi tài khoản thấy), bc = báo cáo, việc văn phòng (Tổng, Văn phòng),
   gc = ghi chú (chỉ người viết và các tài khoản được nhắc thêm). Máy chủ chỉ trả đúng phần tài khoản đó được thấy, kể cả Tổng.
   Sinh nhật và báo cáo quý ghi vào Sheet một lần từ NT_DAU. Trên GitHub để NT_DAU = null vì kho code này ai cũng xem được (ngày sinh nhân viên). */
var NT_DAU = null;
/* việc mỗi thứ Bảy của Văn phòng và Dashboard, cũng ghi vào Sheet một lần */
var NT_TUAN = ['Cập nhật best students tuần này', 'Xếp lịch văn phòng', 'Cập nhật lịch phụ đạo'].map(function (t) { return ['bc', t, '2026-12-26', 'w']; });
var NT_TAB = '🗓 Lịch ghi chú', NT_HEAD = ['Mã', 'Người viết', 'Loại', 'Nội dung', 'Ngày', 'Lặp lại', 'Nhắc trước', 'Nhắc thêm', 'Ngày bỏ', 'Ẩn riêng', 'Đã tắt nhắc', 'Tạo lúc', 'Xoá lúc', 'Đã xem'];
var NT = { id: 0, by: 1, c: 2, t: 3, d: 4, rep: 5, pre: 6, to: 7, skip: 8, an: 9, off: 10, tao: 11, xoa: 12, xem: 13 }, NT_MAX = 300;
function ntJ_(s) { try { return JSON.parse(s) || {}; } catch (e) { return {}; } }
function ntNgay_(s) { var m = String(s || '').match(/^(20\d\d)-(\d\d)-(\d\d)$/); return m && new Date(Date.UTC(+m[1], m[2] - 1, +m[3])).toISOString().slice(0, 10) === m[0] ? m[0] : ''; }
function ntAcc_() { return OFFICE_ACC.slice().reverse().concat(lichGvs_().map(function (g) { return g.web; })); }
function ntSheet_() {
  var ss = SpreadsheetApp.openById(SECRET_ID), sh = ss.getSheetByName(NT_TAB);
  if (!sh) {
    sh = ss.insertSheet(NT_TAB); sh.getRange(1, 1, sh.getMaxRows(), NT_HEAD.length).setNumberFormat('@');
    sh.getRange(1, 1, 1, NT_HEAD.length).setValues([NT_HEAD]).setFontWeight('bold').setBackground('#fff1c2'); sh.setFrozenRows(1);
  }
  if (sh.getRange(1, NT.xem + 1).getDisplayValues()[0][0] !== NT_HEAD[NT.xem]) sh.getRange(1, NT.xem + 1).setValues([[NT_HEAD[NT.xem]]]).setFontWeight('bold').setBackground('#fff1c2');   /* tab tạo từ bản 55 chưa có cột này */
  ntThieu_().forEach(function (lo) {
    ntGhi_(sh, sh.getLastRow() + 1, lo[2].map(function (x, i) { return [lo[1] + (i + 1), '', x[0], x[1], x[2].length === 5 ? ymd_(new Date()).slice(0, 4) + '-' + x[2] : x[2], x[3] || 'y', '1', '', '', '', '', ymd_(new Date()), '', '']; }));
    PropertiesService.getScriptProperties().setProperty(lo[0], ymd_(new Date()));
  });
  return sh;
}
/* các lô ngày cố định chưa ghi vào Sheet: [tên thuộc tính, đầu mã, các việc [loại, nội dung, ngày, lặp]] */
function ntThieu_() { var P = PropertiesService.getScriptProperties(); return [['NT_DAU', 'cd', NT_DAU], ['NT_TUAN', 'tv', NT_TUAN]].filter(function (lo) { return lo[2] && !P.getProperty(lo[0]); }); }
function ntGhi_(sh, row, rows) {
  if (row + rows.length - 1 > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), rows.length + 50);
  sh.getRange(row, 1, rows.length, NT_HEAD.length).setNumberFormat('@').setValues(rows.map(function (r) { return r.map(function (x) { return /^[=+\-@']/.test(x) ? "'" + x : x; }); }));   /* ' : Sheet không hiểu thành công thức */
}
function ntTo_(r) { return r[NT.to].split(', ').filter(Boolean); }
function ntThay_(r, gv) {
  if (!r[NT.id] || r[NT.xoa] || ntJ_(r[NT.an])[gv] === 1) return false;
  return r[NT.c] === 'sn' || (r[NT.c] === 'bc' ? OFFICE_ACC.indexOf(gv) >= 0 : r[NT.by] === gv || ntTo_(r).indexOf(gv) >= 0);
}
/* chủ của việc: người viết; ngày cố định thì Tổng */
function ntChu_(r, gv) { return r[NT.c] === 'gc' ? r[NT.by] === gv : CENTER_ROLES[gv] === 'admin'; }
function ntRa_(rows, gv) {
  return { ok: true, me: gv, acc: ntAcc_(), ca: OFFICE_ACC.indexOf(gv) >= 0 ? ntCa_() : null, items: rows.filter(function (r) { return ntThay_(r, gv); }).map(function (r) {
    var chu = ntChu_(r, gv), an = ntJ_(r[NT.an])[gv], xem = ntJ_(r[NT.xem]), rieng = {}; if (xem[gv]) rieng[gv] = xem[gv];
    return { id: r[NT.id], c: r[NT.c], t: r[NT.t], d: r[NT.d], rep: r[NT.rep], pre: +r[NT.pre] || 0, by: r[NT.by], to: chu ? ntTo_(r) : [], chu: chu ? 1 : 0, tu: r[NT.tao].slice(0, 10), skip: r[NT.skip].split(',').filter(Boolean).concat(Array.isArray(an) ? an : []), off: ntJ_(r[NT.off])[gv] || [], xem: chu || r[NT.c] === 'bc' ? xem : rieng };
  }) };
}
function ntXem_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var sh = SpreadsheetApp.openById(SECRET_ID).getSheetByName(NT_TAB);
  if (!sh || ntThieu_().length) sh = pdKhoa_(ntSheet_);
  return ntRa_(ddRows_(sh, NT_HEAD), clean_(d.gv, 60));
}
/* fn(r, gv) sửa dòng r tại chỗ, trả chữ nếu có lỗi */
function ntSua_(d, fn) {
  var err = auth_(d); if (err) return { ok: false, error: err }; var gv = clean_(d.gv, 60);
  return pdKhoa_(function () {
    var sh = ntSheet_(), rows = ddRows_(sh, NT_HEAD), i = rows.map(function (r) { return r[NT.id]; }).indexOf(String(d.id || ''));
    if (i < 0 || !ntThay_(rows[i], gv)) return { ok: false, error: 'Ghi chú này không còn nữa. Cô tải lại trang nhé.' };
    var e = fn(rows[i], gv); if (e) return { ok: false, error: e };
    ntGhi_(sh, i + 2, [rows[i]]); return ntRa_(rows, gv);
  });
}
/* thêm (không có id) hoặc sửa: { t, d, rep: '0'|'w'|'m'|'y', pre, to: [tài khoản được nhắc thêm] } */
function ntLuu_(d) {
  var t = clean_(d.t, 160).replace(/^'/, ''), ngay = ntNgay_(d.d), rep = /^[0wmy]$/.test(d.rep) ? String(d.rep) : '0', pre = String(Math.max(0, Math.min(14, Math.floor(+d.pre) || 0)));
  if (!t) return { ok: false, error: 'Cô ghi nội dung trước nhé.' }; if (!ngay) return { ok: false, error: 'Cô chọn ngày nhé.' };
  var to = function (gv) { var xin = Array.isArray(d.to) ? d.to : []; return ntAcc_().filter(function (a) { return a !== gv && xin.indexOf(a) >= 0; }).join(', '); };
  if (d.id) return ntSua_(d, function (r, gv) {
    if (!ntChu_(r, gv)) return 'Chỉ người viết mới sửa được.';
    /* đổi ngày: tính lại lời nhắc từ đầu */
    if (r[NT.d] !== ngay || r[NT.rep] !== rep) { r[NT.d] = ngay; r[NT.rep] = rep; r[NT.skip] = r[NT.off] = r[NT.xem] = ''; r[NT.tao] = pdLuc_(); }
    r[NT.t] = t; r[NT.pre] = pre; if (r[NT.c] === 'gc') r[NT.to] = to(gv);
  });
  var err = auth_(d); if (err) return { ok: false, error: err }; var gv = clean_(d.gv, 60);
  return pdKhoa_(function () {
    var sh = ntSheet_(), rows = ddRows_(sh, NT_HEAD);
    if (rows.filter(function (r) { return r[NT.by] === gv && !r[NT.xoa]; }).length >= NT_MAX) return { ok: false, error: 'Đã đủ ' + NT_MAX + ' ghi chú. Cô xoá bớt ghi chú cũ nhé.' };
    var r = ['nt' + Utilities.getUuid().replace(/-/g, '').slice(0, 16), gv, 'gc', t, ngay, rep, pre, to(gv), '', '', '', pdLuc_(), '', ''];
    ntGhi_(sh, sh.getLastRow() + 1, [r]); return ntRa_(rows.concat([r]), gv);
  });
}
/* xoá: có ngay = chỉ ngày đó, không có = tất cả. Chủ xoá thì mất ở mọi web; người khác xoá thì chỉ ẩn ở web của mình */
function ntXoa_(d) {
  var ngay = ntNgay_(d.ngay); if (d.ngay && !ngay) return { ok: false, error: 'Ngày không đúng.' };
  return ntSua_(d, function (r, gv) {
    if (ntChu_(r, gv)) { if (ngay) r[NT.skip] = r[NT.skip].split(',').filter(Boolean).concat(ngay).join(','); else r[NT.xoa] = pdLuc_(); return; }
    var an = ntJ_(r[NT.an]); if (ngay) (an[gv] = Array.isArray(an[gv]) ? an[gv] : []).push(ngay); else an[gv] = 1; r[NT.an] = JSON.stringify(an);
  });
}
/* ca văn phòng hôm nay: { d, ng: [mọi nhân viên], o: [{ ten, g: [[vào, ra]] }] }, nhớ 10 phút. Không đọc được lịch thì ng rỗng, web cho gõ tên */
function ntCa_() {
  var d = ymd_(new Date()), cache = CacheService.getScriptCache(), hit = cache.get('ntca-' + d); if (hit) return JSON.parse(hit);
  var out = { d: d, ng: [], o: [] };
  try {
    var t = lichHome_(vpTabs_(SpreadsheetApp.openById(VP_ID), d, d), d); if (!t) return out;
    out.ng = Object.keys(t.col[d]);
    out.ng.forEach(function (n) { var c = t.o[d + '|' + n]; if (c && c.off == null && c.g.length) out.o.push({ ten: n, g: c.g }); });
    cache.put('ntca-' + d, JSON.stringify(out), 600);
  } catch (e) { console.error(e); }
  return out;
}
/* tắt lời nhắc: { ds: [{ id, ngay, k }], ten: [người đã xem] }; k = 't' (nhắc trước) hoặc 'n' (đúng ngày trở đi). Cột "Đã xem" ghi ai, lúc nào.
   Giáo viên: tên là chính tài khoản. Dashboard: phải có tên, tắt luôn. Văn phòng dùng chung một tài khoản: chỉ ghi tên, web tự nhắc tiếp tới khi đủ người trong ca.
   xong = 1: việc đã làm xong, ghi tên người hoàn thành (khoá 'x' + ngày) và tắt hẳn lần đó; việc văn phòng thì tắt cho cả Tổng và Văn phòng. xong = -1: bỏ đánh dấu, nhắc lại */
function ntTat_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.gv, 60), vp = OFFICE_ACC.indexOf(gv) >= 0, ten = vp ? (Array.isArray(d.ten) ? d.ten : []).map(function (x) { return clean_(x, 40).replace(/^'/, ''); }).filter(Boolean).slice(0, 12) : [gv];
  var trangCu = !Array.isArray(d.ds); if (trangCu) { d.ds = [d]; ten = []; }   /* trang còn mở bản cũ, chưa gửi tên: tắt như trước */
  var xong = +d.xong || 0; if (!ten.length && !trangCu && xong >= 0) return { ok: false, error: 'Cô chọn tên trước nhé.' };
  var ds = d.ds.slice(0, 60), luc = pdLuc_(), cu = addDays_(luc.slice(0, 10), -400), cuXem = addDays_(luc.slice(0, 10), -60);
  return pdKhoa_(function () {
    var sh = ntSheet_(), rows = ddRows_(sh, NT_HEAD), sua = {};
    ds.forEach(function (x) {
      var ngay = ntNgay_(x && x.ngay), i = rows.map(function (r) { return r[NT.id]; }).indexOf(String(x && x.id || '')); if (!ngay || i < 0 || !ntThay_(rows[i], gv)) return;
      var r = rows[i], key = (xong ? 'x' : x.k === 't' ? 't' : 'n') + ngay, xem = ntJ_(r[NT.xem]), m = xem[gv] = xem[gv] || {}, chung = r[NT.c] === 'bc' ? OFFICE_ACC : [gv];
      if (xong < 0) {
        chung.forEach(function (a) { if (xem[a]) delete xem[a][key]; }); r[NT.xem] = JSON.stringify(xem);
        var b = ntJ_(r[NT.off]); chung.forEach(function (a) { b[a] = (b[a] || []).filter(function (y) { return y.slice(1) !== ngay; }); }); r[NT.off] = JSON.stringify(b); sua[i] = 1; return;
      }
      m[key] = m[key] || {};
      ten.forEach(function (n) { m[key][n] = m[key][n] || luc; });
      Object.keys(xem).forEach(function (a) { Object.keys(xem[a]).forEach(function (k) { if (k.slice(1) < cuXem && k !== key) delete xem[a][k]; }); }); r[NT.xem] = JSON.stringify(xem);
      if (xong || gv !== 'Văn phòng' || trangCu) {
        var o = ntJ_(r[NT.off]); (xong ? chung : [gv]).forEach(function (a) {
          var L = (o[a] || []).filter(function (y) { return y.slice(1) >= cu; }); (xong ? ['t' + ngay, 'n' + ngay] : [key]).forEach(function (k) { if (L.indexOf(k) < 0) L.push(k); }); o[a] = L;
        }); r[NT.off] = JSON.stringify(o);
      }
      sua[i] = 1;
    });
    Object.keys(sua).forEach(function (i) { ntGhi_(sh, +i + 2, [rows[i]]); }); return ntRa_(rows, gv);
  });
}

/* ===== 🎓 Ôn thi Cambridge (office/onthi.js): nhóm ôn thi trong mục Lịch dạy, không gắn lesson plan =====
   Tab "🎓 Ôn thi Cambridge" trong file bảo mật, mỗi nhóm một dòng; cột Dữ liệu (JSON) là phần web đọc, các cột trước để xem cho dễ.
   Dashboard, Văn phòng tạo và sửa nhóm. Cô hỗ trợ xem cả nhóm và giao bài. Cô chủ nhiệm chỉ thấy bé lớp mình.
   Bài giao cho nhóm nằm chung tab "📌 Bài đã giao", ghi theo lớp chính của từng bé, mã giao bắt đầu bằng "ot:<mã nhóm>:" nên chuông của cô chủ nhiệm cũng có.
   Buổi ôn không ghi vào file Lịch dạy, nên không tính vào bảng lương và không tự nhân tuần. */
var OT_TAB = '🎓 Ôn thi Cambridge', OT_HEAD = ['Mã', 'Cấp độ', 'Cô hỗ trợ', 'Lịch ôn', 'Ngày thi', 'Học sinh', 'Dữ liệu', 'Đã tắt nhắc', 'Người tạo', 'Tạo lúc', 'Sửa lúc', 'Xoá lúc', 'Đã xem'];
var OT = { id: 0, cap: 1, gv: 2, lich: 3, thi: 4, hs: 5, j: 6, off: 7, by: 8, tao: 9, sua: 10, xoa: 11, xem: 12 }, OT_CU = 400;
/* kĩ năng của từng cấp độ, thứ tự giống office/onthi.js */
var OT_KN = { STARTERS: ['Listening', 'Reading & Writing', 'Speaking'], MOVERS: ['Listening', 'Reading & Writing', 'Speaking'], FLYERS: ['Listening', 'Reading & Writing', 'Speaking'], KET: ['Reading & Writing', 'Listening', 'Speaking'], PET: ['Reading', 'Writing', 'Listening', 'Speaking'] };
function otSheet_(make) {
  var ss = SpreadsheetApp.openById(SECRET_ID), sh = ss.getSheetByName(OT_TAB);
  if (!sh && make) {
    sh = ss.insertSheet(OT_TAB); sh.getRange(1, 1, sh.getMaxRows(), OT_HEAD.length).setNumberFormat('@');
    sh.getRange(1, 1, 1, OT_HEAD.length).setValues([OT_HEAD]).setFontWeight('bold').setBackground('#D2F1F2'); sh.setFrozenRows(1);
  }
  return sh;
}
function otGoi_(b) { return b.k || (String(b.n).split(' ').length < 3 ? b.n : givenOf_(b.n)); }
/* ngày thi của một bé: { thi: ngày chính, dau: ngày thi đầu tiên } (Speaking có thể thi trước) */
function otThi_(g, b) {
  if (b.thi && b.thi !== g.thi) return { thi: b.thi, dau: b.thi };
  return { thi: g.thi, dau: g.kn.reduce(function (a, k) { return k.d && k.d < a ? k.d : a; }, g.thi) };
}
function otCuoi_(g) { return g.be.reduce(function (a, b) { var t = otThi_(g, b).thi; return t > a ? t : a; }, g.kn.reduce(function (a, k) { return k.d > a ? k.d : a; }, g.thi)); }
/* các nhóm còn dùng. Lớp và cô chủ nhiệm lấy theo danh sách lớp hiện tại: bé chuyển lớp thì thông báo theo cô mới */
function otNhom_() {
  var sh = otSheet_(false); if (!sh) return [];
  var cu = addDays_(ymd_(new Date()), -OT_CU), L = ddRows_(sh, OT_HEAD).map(function (r, i) { var g = ntJ_(r[OT.j]); g.id = r[OT.id]; g.row = i + 2; g.by = r[OT.by]; g.tao = r[OT.tao]; g.off = ntJ_(r[OT.off]); g.xoa = r[OT.xoa]; g.xem = ntJ_(r[OT.xem]); return g; })
    .filter(function (g) { return g.id && !g.xoa && g.be && g.kn && otCuoi_(g) >= cu; });
  if (!L.length) return L;
  var ro = {}, by = {}; try { ro = roster_(); } catch (e) {}
  var hit = CacheService.getScriptCache().get('classes'); try { (hit ? JSON.parse(hit) : classList_()).classes.forEach(function (c) { by[fbKey_(c.lop)] = c; }); } catch (e) {}
  var lopK = function (k) { return by[k] || by[k.replace(/^GRF/, '')] || by['GRF' + k]; };
  L.forEach(function (g) { g.be.forEach(function (b) {
    b.n = titleVi_(b.n || ''); b.k = tenNk_(b.k);
    var co = function (ds) { return (ds || []).some(function (x) { return x[0] === b.n && x[2] === b.k; }); }, k = fbKey_(b.lop);
    if (!co(rosterOf_(b.lop))) { var m = Object.keys(ro).filter(function (x) { return lopK(x) && !/^BTR/.test(x) && co(ro[x]); }); if (m.length) k = m[0]; }
    var c = lopK(k); if (c) { b.lop = c.lop; b.gv = c.gv; b.days = c.days; }
  }); });
  return L;
}
/* phần tài khoản gv được thấy: { ql: Dashboard, Văn phòng; ht: cô hỗ trợ của nhóm; be: các bé được xem } hoặc null */
function otCua_(g, gv) {
  var ql = !!CENTER_ROLES[gv], ht = g.gv === gv, be = ql || ht ? g.be : g.be.filter(function (b) { return b.gv === gv; });
  return be.length ? { ql: ql, ht: ht, be: be } : null;
}
function ot_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  return otRa_(clean_(d.gv, 60), d.nhe);
}
function otRa_(gv, nhe) {
  var L = otNhom_().map(function (g) { return [g, otCua_(g, gv)]; }).filter(function (x) { return x[1]; }), kq = {};
  if (!nhe && L.length) {
    var ss = examBook_(false);
    giaoRows_(ss && ss.getSheetByName(GIAO_TAB)).forEach(function (r) {
      var m = String(r[G.id]).match(/^ot:([^:]+):/); if (!m) return;
      var o = kq[m[1]] || (kq[m[1]] = { by: {}, ds: [] }), x = o.by[r[G.id]];
      if (!x) { x = o.by[r[G.id]] = { id: r[G.id], t: r[G.task], u: r[G.url], at: +new Date(r[G.at]) || 0, due: r[G.due] instanceof Date ? +r[G.due] : 0, s: [] }; o.ds.push(x); }
      x.s.push([r[G.name], r[G.done] instanceof Date ? +r[G.done] : 0, r[G.last], r[G.total]]);
    });
  }
  return { ok: true, v: 1, me: gv, ql: CENTER_ROLES[gv] && !laTa_() ? 1 : 0, nhom: L.map(function (y) {
    var g = y[0], c = y[1], ten = {}; c.be.forEach(function (b) { ten[b.n] = 1; });
    var ds = (kq[g.id] ? kq[g.id].ds : []).map(function (x) { x.s = x.s.filter(function (s) { return ten[s[0]]; }); return x; }).filter(function (x) { return x.s.length; }).sort(function (a, b) { return b.at - a.at; });
    return { id: g.id, cap: g.cap, gv: g.gv, p: g.p, tu: g.tu, thu: g.thu, gio: g.gio, thi: g.thi, t1: g.t1, t2: g.t2, kn: g.kn, ghi: g.ghi, si: g.be.length, be: c.be, by: g.by, sua: c.ql ? 1 : 0, giao: c.ql || c.ht ? 1 : 0, ht: c.ht ? 1 : 0, kq: ds };
  }) };
}
/* tạo (không có id) hoặc sửa nhóm: { cap, gv, p, tu, thu: [0–6], gio, thi, t1, t2, kn: [{ d, g, n }], ghi, be: [{ n, k, lop, thi }] } */
function otLuu_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err }; var ai = clean_(d.gv, 60), loi = function (t) { return { ok: false, error: t }; };
  if (!CENTER_ROLES[ai]) return loi('Chỉ Dashboard và Văn phòng tạo, sửa được nhóm ôn thi.');
  return otGhi_(d, ai);
}
/* cô hỗ trợ để trống = chưa chọn cô; không có thứ nào = chưa xếp lịch ôn (chỉ theo dõi ngày thi) */
function otGhi_(d, ai) {
  var loi = function (t) { return { ok: false, error: t }; };
  var x = d.nhom || {}, chu = function (s, n) { return clean_(s, n).replace(/^'/, ''); }, cap = String(x.cap), KN = OT_KN[cap];
  if (!KN) return loi('Chọn cấp độ ôn thi.');
  var gv = clean_(x.gv, 60); if (gv && !lichGvs_().some(function (g) { return g.web === gv; })) return loi('Chọn giáo viên hỗ trợ.');
  var tu = ntNgay_(x.tu), thi = ntNgay_(x.thi), thu = (Array.isArray(x.thu) ? x.thu : []).map(Number).filter(function (t, i, a) { return t >= 0 && t <= 6 && t % 1 === 0 && a.indexOf(t) === i; });
  if (!tu) return loi('Chọn ngày bắt đầu.');
  var gio = thu.length ? String(x.gio || '') : ''; if (thu.length && !/^\d{1,2}:\d{2} - \d{1,2}:\d{2}$/.test(gio)) return loi('Chọn ca học.');
  if (!thi) return loi('Chọn ngày thi.'); if (thi <= tu) return loi('Ngày thi phải sau ngày bắt đầu.');
  var kn = KN.map(function (k, i) { var o = (Array.isArray(x.kn) ? x.kn[i] : null) || {}, ng = ntNgay_(o.d); return { d: ng && ng !== thi ? ng : '', g: /^([01]\d|2[0-3]):[0-5]\d$/.test(o.g) ? String(o.g) : '', n: chu(o.n, 120) }; });
  if (kn.some(function (k) { return k.d && k.d <= tu; })) return loi('Ngày thi từng kĩ năng phải sau ngày bắt đầu.');
  var xin = (Array.isArray(x.be) ? x.be : []).slice(0, 40), be = [], sai = '', moc = function (s) { s = ntNgay_(s); return s && s > tu && s < thi ? s : ''; };
  if (!xin.length) return loi('Chọn ít nhất một bé.');
  return pdKhoa_(function () {
    var sh = otSheet_(true), rows = ddRows_(sh, OT_HEAD), i = d.id ? rows.map(function (r) { return r[OT.id]; }).indexOf(String(d.id)) : -1;
    if (d.id && (i < 0 || rows[i][OT.xoa])) return loi('Nhóm ôn thi này không còn nữa. Cô tải lại trang nhé.');
    var cu = i < 0 ? [] : ntJ_(rows[i][OT.j]).be || [];
    xin.forEach(function (b) {
      var n = clean_(b && b.n, 80), k = clean_(b && b.k, 30), lop = clean_(b && b.lop, 60), r = ntNgay_(b && b.thi);
      if (be.some(function (y) { return vnKey_(y.n) === vnKey_(n) && vnKey_(y.k) === vnKey_(k); })) return;
      /* bé phải có trong danh sách lớp; bé đã ở sẵn trong nhóm thì giữ, kể cả khi vừa nghỉ học */
      if (!rosterOf_(lop).some(function (y) { return vnKey_(y[0]) === vnKey_(n) && vnKey_(y[2]) === vnKey_(k); }) && !cu.some(function (y) { return vnKey_(y.n) === vnKey_(n) && vnKey_(y.k) === vnKey_(k); })) { sai = sai || 'Không tìm thấy bé ' + (k || n) + ' trong lớp ' + lop + '. Cô tải lại trang nhé.'; return; }
      if (r && r <= tu) { sai = sai || 'Ngày thi của bé ' + (k || n) + ' phải sau ngày bắt đầu.'; return; }
      be.push({ n: n, k: k, lop: lop, thi: r && r !== thi ? r : '' });
    });
    if (sai) return loi(sai);
    var TH = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'], j = { cap: cap, gv: gv, p: chu(x.p, 20), tu: tu, thu: thu, gio: gio, thi: thi, t1: moc(x.t1), t2: moc(x.t2), kn: kn, ghi: chu(x.ghi, 400), be: be }, luc = pdLuc_();
    var r = i < 0 ? ['ot' + Utilities.getUuid().replace(/-/g, '').slice(0, 14), '', '', '', '', '', '', '', ai, luc, '', '', ''] : rows[i];
    r[OT.cap] = cap; r[OT.gv] = gv; r[OT.lich] = thu.length ? thu.map(function (t) { return TH[t]; }).join(', ') + ' · ' + gio + ' · từ ' + tu : 'Chưa xếp lịch'; r[OT.thi] = thi; r[OT.hs] = be.map(otGoi_).join(', '); r[OT.j] = JSON.stringify(j); if (i >= 0) r[OT.sua] = luc + ' ' + ai;
    if (i < 0) ddAdd_(sh, [r]); else ddPut_(sh, i, r);
    SpreadsheetApp.flush(); var o = otRa_(ai); o.id = r[OT.id]; return o;
  });
}
function otXoa_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err }; var ai = clean_(d.gv, 60);
  if (!CENTER_ROLES[ai]) return { ok: false, error: 'Chỉ Dashboard và Văn phòng xoá được nhóm ôn thi.' };
  return pdKhoa_(function () {
    var sh = otSheet_(false), g = otNhom_().filter(function (x) { return x.id === String(d.id); })[0]; if (!g) return { ok: false, error: 'Nhóm ôn thi này không còn nữa. Cô tải lại trang nhé.' };
    sh.getRange(g.row, OT.xoa + 1).setValue(pdLuc_() + ' ' + ai); SpreadsheetApp.flush(); return otRa_(ai);
  });
}
/* giao bài cho nhóm (assign kèm ot = mã nhóm): d.who = [[họ tên, tên tiếng Anh]…], trống = cả nhóm. Trả về từng lớp để web tạo link đúng lớp của bé */
function otGiao_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err }; var gv = clean_(d.gv, 60);
  var g = otNhom_().filter(function (x) { return x.id === String(d.ot); })[0], c = g && otCua_(g, gv);
  if (!c || !(c.ql || c.ht)) return { ok: false, error: 'Tài khoản này không giao bài cho nhóm ôn thi này được.' };
  var items = (Array.isArray(d.items) ? d.items : []).slice(0, 20).map(function (x) { return { t: clean_(x.t, 200), u: clean_(x.u, 500) }; }).filter(function (x) { return x.u.indexOf(SITE_URL) === 0 && isExam_(x.u); });
  if (!items.length) return { ok: false, error: 'Chưa có bài nào để giao.' };
  var want = (Array.isArray(d.who) ? d.who : []).map(function (x) { return vnKey_(x && x[0]) + '|' + vnKey_(x && x[1]); });
  var kids = g.be.filter(function (b) { return !want.length || want.indexOf(vnKey_(b.n) + '|' + vnKey_(b.k)) >= 0; }); if (!kids.length) return { ok: false, error: 'Cô chọn ít nhất một bé nhé.' };
  var due = ntNgay_(d.due) ? Utilities.parseDate(d.due + ' 23:59', TZ, 'yyyy-MM-dd HH:mm') : '';
  return pdKhoa_(function () {
    var sh = giaoSheet_(examBook_(true)), rows = giaoRows_(sh), now = new Date(), add = [], again = 0, pre = 'ot:' + g.id + ':';
    items.forEach(function (it, n) {
      var id = pre + Utilities.formatDate(now, TZ, 'yyMMddHHmmss') + '-' + n + Math.random().toString(36).slice(2, 7), u = urlKey_(it.u);
      kids.forEach(function (b) {
        for (var i = 0; i < rows.length; i++) if (!rows[i][G.done] && String(rows[i][G.id]).indexOf(pre) === 0 && rows[i][G.name] === b.n && urlKey_(rows[i][G.url]) === u) { sh.getRange(i + 2, G.due + 1).setValue(due); again++; return; }
        var r = []; r[G.at] = now; r[G.due] = due; r[G.cls] = b.lop; r[G.gv] = b.gv || g.gv; r[G.by] = gv; r[G.name] = b.n; r[G.nick] = b.k; r[G.task] = it.t; r[G.st] = 'Chưa làm';
        r[G.done] = r[G.first] = r[G.last] = r[G.total] = r[G.pct] = ''; r[G.url] = it.u; r[G.id] = id; add.push(r);
      });
    });
    if (add.length) sh.getRange(Math.max(sh.getLastRow(), 1) + 1, 1, add.length, GIAO_HEAD.length).setValues(add);
    var lop = []; kids.forEach(function (b) { var o = lop.filter(function (x) { return x.lop === b.lop; })[0]; if (!o) lop.push(o = { lop: b.lop, days: b.days || '', gv: b.gv || g.gv, be: [] }); o.be.push(otGoi_(b)); });
    return { ok: true, n: kids.length, added: add.length, again: again, lop: lop };
  });
}
/* việc trên Lịch ghi chú, tính từ các nhóm (không lưu riêng): đổi ngày thi là lịch đổi theo.
   Web gửi ot: 1 mới trả, để trang bản cũ còn trong bộ nhớ máy không gặp loại việc lạ */
function otNt_(o, d) { if (o.ok && d.ot) try { o.items = o.items.concat(otViec_(clean_(d.gv, 60))); } catch (e) { console.error(e); } return o; }
function otViec_(gv) {
  var out = [];
  otNhom_().forEach(function (g) {
    var c = otCua_(g, gv); if (!c) return;
    var C = g.cap === 'KET' || g.cap === 'PET' ? g.cap : titleVi_(g.cap), KN = OT_KN[g.cap], off = g.off[gv] || [], daXem = g.xem[gv] || {}, thi = {}, dau = {}, chung = c.be.filter(function (b) { return !b.thi || b.thi === g.thi; });
    var ten = function (ds) { return ds.map(otGoi_).join(', '); }, gio = function (ng) { return g.kn.map(function (k, i) { return (k.d || g.thi) === ng && (k.g || k.n) ? KN[i] + [k.g ? ' ' + k.g : '', k.n].filter(Boolean).join(' · ') : ''; }).filter(Boolean); };
    var them = function (k, ng, t, pre, nd) { k += '-' + ng; var xem = {}; if (daXem[k]) xem[gv] = daXem[k]; out.push({ id: 'ot:' + g.id + ':' + k, c: 'ot', t: t, d: ng, rep: '0', pre: pre, by: g.by, to: [], chu: 0, tu: String(g.tao).slice(0, 10), skip: [], off: off.filter(function (x) { return x.indexOf(k + '|') === 0; }).map(function (x) { return x.slice(k.length + 1); }), xem: xem, g: g.id, thi: /^(thi|kn)/.test(k) ? 1 : 0, nd: nd }); };
    c.be.forEach(function (b) { var t = otThi_(g, b); (thi[t.thi] = thi[t.thi] || []).push(b); (dau[t.dau] = dau[t.dau] || []).push(b); });
    if (g.thu.length) them('bd', g.tu, 'Bắt đầu ôn ' + C + ': ' + ten(c.be), 1, [(g.gv || 'Chưa chọn cô hỗ trợ') + ' · ' + g.gio + (g.p ? ' · Phòng ' + g.p : '')]);
    if (g.t1) them('t1', g.t1, 'Thi thử lần 1 · ' + C, 2, ['Làm trọn 1 đề', ten(c.be)]); if (g.t2) them('t2', g.t2, 'Thi thử lần ' + (g.t1 ? 2 : 1) + ' · ' + C, 2, ['Làm trọn 1 đề', ten(c.be)]);
    Object.keys(dau).forEach(function (ng) { var t = addDays_(ng, -1); if (t > g.tu) them('dd', t, 'Dặn dò ba mẹ, mai thi ' + C + ': ' + ten(dau[ng]), 0, chung.some(function (b) { return dau[ng].indexOf(b) >= 0; }) ? gio(ng) : []); });
    if (chung.length) g.kn.forEach(function (k, i) { if (k.d && k.d !== g.thi) them('kn' + i, k.d, 'Thi ' + C + ' ' + KN[i] + ': ' + ten(chung), 7, gio(k.d)); });
    Object.keys(thi).forEach(function (ng) { them('thi', ng, 'Thi ' + C + ': ' + ten(thi[ng]), 7, ng === g.thi ? gio(ng) : []); });
  });
  return out;
}
/* tắt lời nhắc: hộp Boo gửi chung một danh sách, mốc ôn thi (mã "ot:<nhóm>:<mốc>-<ngày>") ghi ở tab này, còn lại ở tab ghi chú. Quy tắc giống ntTat_ */
function otTat_(d) {
  var ds = Array.isArray(d.ds) ? d.ds.slice(0, 60) : [], la = function (x) { return /^ot:/.test(x && x.id); }, L = ds.filter(la); if (!L.length) return ntTat_(d);
  d.ds = ds.filter(function (x) { return !la(x); }); var r = ntTat_(d); if (!r.ok) return r;   /* kiểm tra tài khoản và tên người đã xem */
  var gv = clean_(d.gv, 60), ten = OFFICE_ACC.indexOf(gv) >= 0 ? d.ten.map(function (x) { return clean_(x, 40).replace(/^'/, ''); }).filter(Boolean).slice(0, 12) : [gv];
  var e = pdKhoa_(function () {
    var sh = otSheet_(false), N = {}, sua = {}, luc = pdLuc_(); otNhom_().forEach(function (g) { if (otCua_(g, gv)) N[g.id] = g; });
    L.forEach(function (x) {
      var m = String(x.id).match(/^ot:([^:]+):([a-z0-9]+-(\d{4}-\d\d-\d\d))$/), g = m && N[m[1]]; if (!g) return;   /* nhóm vừa xoá: khỏi nhắc nữa */
      var key = (x.k === 't' ? 't' : 'n') + m[3], a = g.xem[gv] = g.xem[gv] || {}, b = a[m[2]] = a[m[2]] || {}, o = b[key] = b[key] || {}; ten.forEach(function (n) { o[n] = o[n] || luc; });
      if (gv !== 'Văn phòng') { var off = g.off[gv] = g.off[gv] || []; if (off.indexOf(m[2] + '|' + key) < 0) off.push(m[2] + '|' + key); }
      sua[g.id] = g;
    });
    Object.keys(sua).forEach(function (i) { sh.getRange(sua[i].row, OT.off + 1).setValue(JSON.stringify(sua[i].off)); sh.getRange(sua[i].row, OT.xem + 1).setValue(JSON.stringify(sua[i].xem)); });
    SpreadsheetApp.flush(); return '';
  });
  return e ? { ok: false, error: e.error || e } : r;
}
/* chuông: mã nhóm → cô hỗ trợ, cấp độ */
function otBao_() { var m = {}; otNhom_().forEach(function (g) { m[g.id] = { gv: g.gv || 'chưa chọn', cap: g.cap }; }); return m; }

/* ===== ✅ Kết ca, nhắc trong ca, bàn giao, người phụ trách content (office/ketca.js) =====
   4 tab tự tạo trong file "ĐIỂM DANH VÀ PHỤ ĐẠO - PEEKABOO" (ddBook_):
   "🔔 Nhắc trong ca"        mỗi lần bấm một dòng: dd = điểm danh, vd = up video test, ct = đã nhận tuần content
   "✅ Kết ca"               mỗi người mỗi ngày một dòng, gửi lại thì ghi đè
   "🤝 Bàn giao"             mỗi việc một dòng
   "📣 Phụ trách content"    Dashboard đổi người hoặc sửa lời dặn; không có dòng thì lấy cột PHỤ TRÁCH của file LỊCH ĐĂNG CONTENT MARKETING (chỉ đọc)
   Người: khoá lvKhoa_ của tên trong Lịch văn phòng ("V.ANH"), "gv:Ms. Lan" hoặc "db" (Dashboard). Tên người bấm lấy từ tài khoản riêng; tài khoản dùng chung thì web gửi tên đã chọn.
   Lớp, giờ, buổi TEST, trợ giảng đọc từ Lịch dạy. KC_TU: ngày bắt đầu nhắc video test. */
var KC_CT_ID = '', KC_TU = '2026-12-28', KC_LUI = 2;
var KCN_TAB = '🔔 Nhắc trong ca', KCN_HEAD = ['Ngày', 'Loại', 'Lớp', 'Giờ', 'Trả lời', 'Người bấm', 'Lúc'];
var KC_TAB = '✅ Kết ca', KC_HEAD = ['Ngày', 'Người', 'Ca làm', 'Đã xong', 'Chưa xong', 'Dữ liệu', 'Gửi lúc'];
var KCB_TAB = '🤝 Bàn giao', KCB_HEAD = ['Mã', 'Ngày', 'Người giao', 'Giao cho', 'Việc', 'Ghi chú', 'Trạng thái', 'Người nhận', 'Nhận lúc', 'Xong lúc', 'Giao lúc', 'Từ kết ca'];
var KCB = { id: 0, ngay: 1, tu: 2, den: 3, t: 4, gc: 5, st: 6, ai: 7, nhan: 8, xong: 9, luc: 10, kc: 11 }, KCB_CHO = 'Chờ nhận', KCB_NHAN = 'Đã nhận', KCB_XONG = 'Đã xong', KCB_RUT = 'Đã rút';
var KCC_TAB = '📣 Phụ trách content', KCC_HEAD = ['Tuần (thứ Hai)', 'Người', 'Lời dặn', 'Người đặt', 'Lúc'];
/* n dòng cuối của tab: { sh, i0: dòng đầu tiên trong Sheet, rows } */
function kcDuoi_(ten, head, n) { var sh = ddTab_(ten, head), co = sh ? sh.getLastRow() - 1 : 0, k = Math.min(co, n); return { sh: sh, i0: co - k + 2, rows: k > 0 ? sh.getRange(co - k + 2, 1, k, head.length).getDisplayValues() : [] }; }
function kcChu_(s, n) { return clean_(s, n).replace(/^'/, ''); }
/* ghi chữ thường, không để Sheet hiểu thành công thức */
function kcO_(row) { return row.map(function (x) { x = String(x == null ? '' : x); return /^[=+\-@']/.test(x) ? "'" + x : x; }); }
/* nhân viên văn phòng: cột tên của Lịch văn phòng hôm nay */
function kcNguoi_() { return ntCa_().ng.map(lvKhoa_).filter(function (x, i, a) { return x && a.indexOf(x) === i; }); }
/* người đang bấm: { k } hoặc { error } */
function kcAi_(d) {
  if (TK_) return { k: lvKhoa_(TK_.vp) };
  var gv = clean_(d.gv, 60); if (CENTER_ROLES[gv] === 'admin') return { k: 'db' }; if (OFFICE_ACC.indexOf(gv) < 0) return { k: 'gv:' + gv };
  var k = lvKhoa_(d.ten || ''); return k && kcNguoi_().indexOf(k) >= 0 ? { k: k } : { error: 'Chọn tên của bạn trước nhé.' };
}
/* lớp hôm nay và các buổi TEST mấy ngày trước: [{ d, lop, gv, tu, den, n, t, ta }], nhớ 5 phút */
function kcLop_(nay) {
  var cache = CacheService.getScriptCache(), hit = cache.get('kclop-' + nay); if (hit) return JSON.parse(hit);
  var tu = lcAdd(nay, -KC_LUI), out = [];
  lichCells_(lichTabs_(SpreadsheetApp.openById(SCHED_ID), tu, nay), tu, nay).forEach(function (c) {
    var p = lcParse(c.t), g = String(c.gio).split(' - '); if (p.off || !(p.k === 'lop' || (p.k === 'bt' && LC_NAME.test(p.ten)))) return;
    if (c.d < nay && !p.test || out.some(function (x) { return x.d === c.d && x.lop === p.ten && x.tu === g[0]; })) return;
    out.push({ d: c.d, lop: p.ten, gv: teacherOf_(p.gv) || titleVi_(p.gv), tu: g[0], den: g[1], n: p.n, t: p.test ? 1 : 0, ta: p.tas.map(lvKhoa_) });
  });
  cache.put('kclop-' + nay, JSON.stringify(out), 300); return out;
}
/* lớp đã điểm danh trên web hôm nay: { lớp: [có mặt, vắng] } */
function kcDd_(nay) { var o = {}; kcDuoi_(DD_TAB, DD_HEAD, 600).rows.forEach(function (r) { if (r[DD.ngay] !== nay) return; var x = o[r[DD.lop]] = o[r[DD.lop]] || [0, 0]; x[r[DD.kq] === DD_VANG ? 1 : 0]++; }); return o; }
/* tuần content đang chạy và tuần tới. "VÂN ANH", "Ngọc Anh" trong file = "V.ANH", "N.ANH" trong Lịch văn phòng */
function kcTen_(s, ng) { var w = String(s || '').trim().split(/\s+/), k = lvKhoa_(s || ''); return ng.indexOf(k) >= 0 ? k : w.length > 1 && w.length < 4 && ng.indexOf(lvKhoa_(w[0].charAt(0) + '.' + w[w.length - 1])) >= 0 ? lvKhoa_(w[0].charAt(0) + '.' + w[w.length - 1]) : ''; }
function kcTuan_(ten, nay) {
  var m = String(ten).match(/^\s*(\d{1,2})\/(\d{1,2})\s*-\s*(\d{1,2})\/(\d{1,2})\s*$/); if (!m) return null;
  var y = +nay.slice(0, 4), th = +nay.slice(5, 7), nam = +m[2] < th - 6 ? y + 1 : +m[2] > th + 6 ? y - 1 : y, tu = nam + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[1]).slice(-2);
  return ntNgay_(tu) ? { tu: tu, den: (+m[4] < +m[2] ? nam + 1 : nam) + '-' + ('0' + m[4]).slice(-2) + '-' + ('0' + m[3]).slice(-2), tab: String(ten).trim() } : null;
}
function kcCt_(nay) {
  var cache = CacheService.getScriptCache(), hit = cache.get('kcct-' + nay), L = hit ? JSON.parse(hit) : null, ng = kcNguoi_();
  if (!L) {
    L = [];
    SpreadsheetApp.openById(KC_CT_ID).getSheets().forEach(function (sh) {
      var w = kcTuan_(sh.getName(), nay); if (!w || w.den < nay || w.tu > lcAdd(nay, 7)) return;
      var v = sh.getDataRange().getDisplayValues(), h = v[0].map(function (x) { return vnKey_(x); }), cot = function (re) { for (var i = 0; i < h.length; i++) if (re.test(h[i])) return i; return -1; };
      var ct = cot(/^TOPIC/i), cd = cot(/^DEADLINE/i), cp = cot(/^PHU ?TRACH/i), cx = cot(/^TINH ?TRANG/i), cl = cot(/^LINK ?HOAN/i), dem = {};
      w.sh = sh.getSheetId(); w.bai = []; w.trong = 0;
      v.slice(1).forEach(function (r) {
        var k = kcTen_(r[cp], ng), t = String(r[ct] || '').replace(/\s+/g, ' ').trim(); if (k) dem[k] = (dem[k] || 0) + 1;
        if (t) w.bai.push([t.slice(0, 90), String(r[cd] || '').replace(/\s+/g, ' ').trim().slice(0, 30), r[cx] === 'TRUE' ? 1 : 0, (String(r[cl] || '').match(/https:\/\/[^\s"<>]+/) || [''])[0]]); else if (k) w.trong++;
      });
      w.ai0 = Object.keys(dem).sort(function (a, b) { return dem[b] - dem[a]; })[0] || '';
      /* ai có ca đúng thứ Hai của tuần đó: để đổi người khi người phụ trách không đi làm */
      w.t2 = []; try { var t = lichHome_(vpTabs_(SpreadsheetApp.openById(VP_ID), w.tu, w.tu), w.tu); if (t) Object.keys(t.col[w.tu]).forEach(function (n) { var c = t.o[w.tu + '|' + n]; if (c && c.off == null && c.g.length) w.t2.push(lvKhoa_(n)); }); } catch (e) { console.error(e); }
      L.push(w);
    });
    L.sort(function (a, b) { return a.tu < b.tu ? -1 : 1; }); cache.put('kcct-' + nay, JSON.stringify(L), 600);
  }
  var doi = kcDuoi_(KCC_TAB, KCC_HEAD, 60).rows;
  L.forEach(function (w) { w.ai = w.ai0; w.loi = ''; doi.forEach(function (r) { if (r[0] === w.tu) { w.ai = r[1] || w.ai0; w.loi = r[2]; } }); });
  return L;
}
function kcRa_(d, them) {
  var gv = clean_(d.gv, 60), vp = OFFICE_ACC.indexOf(gv) >= 0, ql = CENTER_ROLES[gv] === 'admin', nay = ymd_(new Date()), toi = TK_ ? lvKhoa_(TK_.vp) : ql ? 'db' : vp ? '' : 'gv:' + gv, ngay = vp && ntNgay_(d.ngay) || nay;
  var cu = lcAdd(nay, -14), cua = function (r) { return !toi || ql || r[KCB.den] === toi || r[KCB.tu] === toi; };
  var o = { ok: true, nay: nay, gio: pdLuc_().slice(11), toi: toi, ngay: ngay, bg: kcDuoi_(KCB_TAB, KCB_HEAD, 400).rows.filter(function (r) { return r[KCB.id] && r[KCB.st] !== KCB_RUT && (r[KCB.ngay] >= cu || r[KCB.st] !== KCB_XONG) && cua(r); }).map(function (r) { return { id: r[0], ngay: r[1], tu: r[2], den: r[3], t: r[4], gc: r[5], st: r[6], ai: r[7], nhan: r[8], xong: r[9], luc: r[10] }; }) };
  if (!vp) return Object.assign(o, them || {});
  o.ca = ntCa_(); o.ng = kcNguoi_(); o.gvs = lichGvs_().map(function (g) { return g.web; });
  o.mien = tkRows_().filter(function (r) { return r[TK.nhom] === 'ad'; }).map(function (r) { return lvKhoa_(r[TK.vp]); });   /* quản lý: không phải điền kết ca */
  o.lop = kcLop_(nay).filter(function (x) { return x.d === nay || x.d >= KC_TU; }); o.dd = kcDd_(nay);
  var tu = lcAdd(ngay < nay ? ngay : nay, -KC_LUI);
  o.bam = kcDuoi_(KCN_TAB, KCN_HEAD, 500).rows.filter(function (r) { return r[1] === 'ct' || r[0] >= tu; });
  o.kc = kcDuoi_(KC_TAB, KC_HEAD, 400).rows.filter(function (r) { return r[0] === ngay || r[0] === nay; }).map(function (r) { return { d: r[0], ai: r[1], ca: r[2], luc: r[6], v: ql || !toi || r[1] === toi ? ntJ_(r[5]) : null }; });
  o.ct = []; try { o.ct = kcCt_(nay); } catch (e) { console.error(e); o.ctLoi = 1; }
  return Object.assign(o, them || {});
}
function kcXem_(d) { var err = auth_(d); return err ? { ok: false, error: err } : kcRa_(d); }
function kcVp_(d) { var err = auth_(d); return err || (OFFICE_ACC.indexOf(clean_(d.gv, 60)) < 0 ? 'Phần này của Văn phòng và Dashboard.' : ''); }
/* trả lời lời nhắc: { loai: 'dd' | 'vd' | 'ct', ngay, lop, tu, kq: 'co' | 'chua', ten } */
function kcBam_(d) {
  var err = kcVp_(d), ai = err ? null : kcAi_(d); if (err || ai.error) return { ok: false, error: err || ai.error };
  var nay = ymd_(new Date()), kq = d.kq === 'co' ? 'co' : 'chua', loai = String(d.loai), ngay = ntNgay_(d.ngay), row;
  if (loai === 'ct') { if (!ngay) return { ok: false, error: 'Tuần này không đúng.' }; row = [ngay, 'ct', '', '', kq, ai.k, pdLuc_()]; }
  else {
    var x = (loai === 'dd' || loai === 'vd') && kcLop_(nay).filter(function (y) { return y.d === ngay && y.lop === d.lop && y.tu === d.tu && (loai === 'dd' ? y.d === nay : y.t); })[0];
    if (!x) return { ok: false, error: 'Lịch dạy vừa thay đổi. Tải lại trang nhé.' }; row = [x.d, loai, x.lop, x.tu, kq, ai.k, pdLuc_()];
  }
  return pdKhoa_(function () { ddAdd_(ddTab_(KCN_TAB, KCN_HEAD, true), [row]); SpreadsheetApp.flush(); return kcRa_(d); });
}
function kcDen_(to) { to = String(to || ''); return to === 'db' || kcNguoi_().indexOf(to) >= 0 || lichGvs_().some(function (g) { return 'gv:' + g.web === to; }) ? to : ''; }
/* gửi kết ca: { ngay, ca, viec: [{ t, x: 1 | 0, gc, to }], ten }. Việc chưa xong có to thì tự thành một dòng bàn giao */
function kcLuu_(d) {
  var err = kcVp_(d), ai = err ? null : kcAi_(d); if (err || ai.error) return { ok: false, error: err || ai.error };
  if (ai.k === 'db') return { ok: false, error: 'Dashboard chỉ xem kết ca, không gửi.' };
  var nay = ymd_(new Date()), ngay = ntNgay_(d.ngay); if (ngay !== nay && ngay !== lcAdd(nay, -1)) return { ok: false, error: 'Chỉ gửi được kết ca của hôm nay hoặc hôm qua.' };
  var sai = '', V = (Array.isArray(d.viec) ? d.viec : []).slice(0, 60).map(function (x) {
    x = x || {}; var v = { t: kcChu_(x.t, 200), x: +x.x ? 1 : 0, gc: kcChu_(x.gc, 300), to: '' }; if (!v.x && x.to) { v.to = kcDen_(x.to); if (!v.to) sai = 'Không thấy người nhận bàn giao. Chọn lại nhé.'; } return v;
  }).filter(function (v) { return v.t; });
  if (sai) return { ok: false, error: sai };
  if (!V.length) return { ok: false, error: 'Chọn hoặc ghi ít nhất một việc nhé.' };
  return pdKhoa_(function () {
    var chu = function (x) { return V.filter(function (v) { return v.x === x; }).map(function (v) { return v.t + (v.gc ? ' (' + v.gc + ')' : '') + (v.to ? ' → ' + v.to.replace(/^gv:/, '').replace(/^db$/, 'Dashboard') : ''); }).join('\n'); };
    var S = kcDuoi_(KC_TAB, KC_HEAD, 400), at = -1, sh = S.sh || ddTab_(KC_TAB, KC_HEAD, true), row = kcO_([ngay, ai.k, kcChu_(d.ca, 80), chu(1), chu(0), JSON.stringify(V), pdLuc_()]);
    S.rows.forEach(function (r, i) { if (r[0] === ngay && r[1] === ai.k) at = i; });
    if (at >= 0) sh.getRange(S.i0 + at, 1, 1, row.length).setValues([row]); else ddAdd_(sh, [row]);
    /* bàn giao đi kèm: gửi lại thì không tạo trùng; việc bỏ ra mà chưa ai nhận thì rút lại */
    var B = kcDuoi_(KCB_TAB, KCB_HEAD, 400), bs = B.sh || ddTab_(KCB_TAB, KCB_HEAD, true), can = V.filter(function (v) { return v.to && v.to !== ai.k; }), co = {};
    B.rows.forEach(function (r, i) {
      if (r[KCB.kc] !== ngay || r[KCB.tu] !== ai.k || r[KCB.st] === KCB_RUT) return; var v = can.filter(function (y) { return y.t === r[KCB.t] && y.to === r[KCB.den]; })[0];
      if (v) { co[v.t + '|' + v.to] = 1; if (r[KCB.gc] !== v.gc) bs.getRange(B.i0 + i, KCB.gc + 1).setValues([kcO_([v.gc])]); }
      else if (r[KCB.st] === KCB_CHO) bs.getRange(B.i0 + i, KCB.st + 1).setValues([[KCB_RUT]]);
    });
    ddAdd_(bs, can.filter(function (v) { var k = v.t + '|' + v.to, c = co[k]; co[k] = 1; return !c; }).map(function (v) { return kcBgDong_(ai.k, v.to, v.t, v.gc, ngay); }));
    SpreadsheetApp.flush(); return kcRa_(d);
  });
}
function kcBgDong_(tu, den, t, gc, kc) { return kcO_(['bg' + Utilities.getUuid().replace(/-/g, '').slice(0, 12), ymd_(new Date()), tu, den, t, gc, KCB_CHO, '', '', '', pdLuc_(), kc || '']); }
/* bàn giao riêng, lúc nào cũng được: { to, t, gc, ten } */
function kcBg_(d) {
  var err = kcVp_(d), ai = err ? null : kcAi_(d); if (err || ai.error) return { ok: false, error: err || ai.error };
  var t = kcChu_(d.t, 200), den = kcDen_(d.to); if (!t) return { ok: false, error: 'Ghi việc cần bàn giao trước nhé.' }; if (!den) return { ok: false, error: 'Chọn người nhận trước nhé.' }; if (den === ai.k) return { ok: false, error: 'Chọn người khác để bàn giao nhé.' };
  return pdKhoa_(function () { ddAdd_(ddTab_(KCB_TAB, KCB_HEAD, true), [kcBgDong_(ai.k, den, t, kcChu_(d.gc, 300))]); SpreadsheetApp.flush(); return kcRa_(d); });
}
/* người nhận trả lời: { id, kq: 'nhan' | 'xong', ten }. Dashboard trả lời hộ được */
function kcBgTl_(d) {
  var err = auth_(d), ai = err ? null : kcAi_(d); if (err || ai.error) return { ok: false, error: err || ai.error };
  return pdKhoa_(function () {
    var B = kcDuoi_(KCB_TAB, KCB_HEAD, 400), i = B.rows.map(function (r) { return r[KCB.id]; }).indexOf(String(d.id || '')), r = B.rows[i], luc = pdLuc_();
    if (!r || r[KCB.st] === KCB_RUT || !(r[KCB.den] === ai.k || CENTER_ROLES[clean_(d.gv, 60)] === 'admin')) return { ok: false, error: 'Việc bàn giao này không còn nữa. Tải lại trang nhé.' };
    if (r[KCB.st] !== KCB_XONG) { r[KCB.ai] = r[KCB.ai] || ai.k; r[KCB.nhan] = r[KCB.nhan] || luc; r[KCB.st] = d.kq === 'xong' ? KCB_XONG : KCB_NHAN; if (d.kq === 'xong') r[KCB.xong] = luc; B.sh.getRange(B.i0 + i, 1, 1, r.length).setValues([kcO_(r)]); }
    SpreadsheetApp.flush(); return kcRa_(d);
  });
}
/* Dashboard đổi người phụ trách tuần content, sửa lời dặn: { tuan, ai, loi } */
function kcCtLuu_(d) {
  var err = kcVp_(d); if (err || CENTER_ROLES[clean_(d.gv, 60)] !== 'admin') return { ok: false, error: err || 'Chỉ Dashboard đổi được người phụ trách.' };
  var tuan = ntNgay_(d.tuan), ai = String(d.ai || ''); if (!tuan || kcNguoi_().indexOf(ai) < 0) return { ok: false, error: 'Chọn người phụ trách trước nhé.' };
  return pdKhoa_(function () {
    var S = kcDuoi_(KCC_TAB, KCC_HEAD, 60), sh = S.sh || ddTab_(KCC_TAB, KCC_HEAD, true), i = S.rows.map(function (r) { return r[0]; }).indexOf(tuan), row = kcO_([tuan, ai, String(d.loi || '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f]/g, ' ').trim().slice(0, 1500), ai_(d), pdLuc_()]);
    if (i >= 0) sh.getRange(S.i0 + i, 1, 1, row.length).setValues([row]); else ddAdd_(sh, [row]);
    SpreadsheetApp.flush(); return kcRa_(d);
  });
}

function doGet(e) {
  if (e && e.parameter && e.parameter.nd) return json_(ndLop_(e.parameter.nd, e.parameter.t));
  if (e && e.parameter && e.parameter.buc) { try { return ContentService.createTextOutput(buc_()).setMimeType(ContentService.MimeType.JSON); } catch (err) { console.error(err); return json_({ ok: false }); } }
  if (e && e.parameter && e.parameter.tk) return json_(tkTen_());
  if (e && e.parameter && e.parameter.roster) {
    var list = [];
    try { list = rosterOf_(e.parameter.roster).map(function (x) { return { n: x[1], k: x[2] }; }); } catch (err) {}
    list.sort(function (a, b) { return (a.k || a.n).localeCompare(b.k || b.n); });
    return json_({ ok: true, students: list });
  }
  if (e && e.parameter && e.parameter.list) {
    var cache = CacheService.getScriptCache(), hit = cache.get('classes');
    if (!hit) try { lichAuto_(); } catch (err) {}   /* mỗi tuần 1 lần: tự thêm tuần mới vào Lịch dạy */
    var out = hit || JSON.stringify(classList_());
    if (!hit) cache.put('classes', out, 600);
    return ContentService.createTextOutput(out).setMimeType(ContentService.MimeType.JSON);
  }
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  weekSheet_(ss, new Date());
  return json_({ ok: true, sheet: ss.getUrl(), name: ss.getName() });
}

function doPost(e) { NK_ = KQ_ = null; var o = traLoi_(e), n = NK_, k = KQ_; nkGhi_(); cbXem_(n, k); cbSang_(); return o; }
function traLoi_(e) {
  var d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad json' }); }
  TK_ = null; if (/^VP:/.test(String(d.gv || ''))) { var tl = tkMo_(d); if (tl) return json_(tl); }
  nkMo_(d);
  if (d.xem) { var xl = xemMo_(d); if (xl) return json_({ ok: false, error: xl }); }
  if (d.type === 'login') return json_(login_(d));
  if (d.type === 'hs_lop') return json_(hsLop_(d));
  if (d.type === 'hs_vao') return json_(hsVao_(d));
  if (d.type === 'boo_nuoi') return json_(booNuoi_(d));
  if (d.type === 'vuon_ds') return json_(vuonDs_(d));
  if (d.type === 'vuon_tk') return json_(vuonTk_(d));
  if (d.type === 'vuon_ve') return json_(vuonVe_(d));
  if (d.type === 'ws_giao') return json_(wsGiao_(d));
  if (d.type === 'hs_bai') return json_(hsBai_(d));
  if (d.type === 'hs_loi') return json_(hsLoi_(d));
  if (d.type === 'hs_xem') return json_(hsXem_(d));
  if (d.type === 'btc') return json_(btc_(d));
  if (d.type === 'btc_luu') return json_(btcLuu_(d));
  if (d.type === 'qua_xem') return json_(quaXem_(d));
  if (d.type === 'qua_quay') return json_(quaQuay_(d));
  if (d.type === 'qua_ds') return json_(quaDs_(d));
  if (d.type === 'qua_phat') return json_(quaPhat_(d));
  if (d.type === 'qua_kho') return json_(quaKhoLuu_(d));
  if (d.type === 'qua_cho') return json_(quaCho_(d));
  if (d.type === 'buc_cd') return json_(bucCd_(d));
  if (d.type === 'buc_luu') return json_(bucLuu_(d));
  if (d.type === 'khoa_ds') return json_(khoaDs_(d));
  if (d.type === 'khoa_muc') return json_(khoaMuc_(d));
  if (d.type === 'pw_change') return json_(pwChange_(d));
  if (d.type === 'tk_ds') return json_(tkDs_(d));
  if (d.type === 'nk_ds') return json_(nkDs_(d));
  if (d.type === 'tk_mk') return json_(tkMk_(d));
  if (d.type === 'tk_gv') return json_(tkGv_(d));
  if (d.type === 'tk_luu') return json_(tkLuu_(d));
  if (d.type === 'tk_chung') return json_(tkChungDat_(d));
  if (d.type === 'in_mk') return json_(inMk_(d));
  if (d.type === 'lp_key') return json_(lpKey_(d));
  if (d.type === 'kho_key') return json_(khoKey_(d));
  if (d.type === 'sach') return json_(sachMo_(d));
  if (d.type === 'kho_luu') return json_(khoLuu_(d));
  if (d.type === 'in_ghi') return json_(inGhi_(d));
  if (d.type === 'lp_thay') return json_(lpThay_(d));
  if (d.type === 'photo') return json_(photoSave_(d));
  if (d.type === 'results') return json_(results_(d));
  if (d.type === 'vdnam') return json_(vdNam_(d));
  if (d.type === 'vid_save') return json_(vidSave_(d));
  if (d.type === 'vid_del') return json_(vidDel_(d));
  if (d.type === 'pnx_load') return json_(pnxLoad_(d));
  if (d.type === 'pnx_save') return json_(pnxSave_(d));
  if (d.type === 'center') return json_(center_(d));
  if (d.type === 'phu') return json_(phu_(d));
  if (d.type === 'luong_luu') return json_(luongLuu_(d));
  if (d.type === 'chi') return json_(chi_(d));
  if (d.type === 'chi_save') return json_(chiSave_(d));
  if (d.type === 'thu_save') return json_(thuSave_(d));
  if (d.type === 'thu_be') return json_(thuBe_(d));
  if (d.type === 'hs_card') return json_(hsCard_(d));
  if (d.type === 'hs_move') return json_(hsMove_(d));
  if (d.type === 'hs_off') return json_(hsOff_(d));
  if (d.type === 'lich') return json_(lich_(d));
  if (d.type === 'lich_save') return json_(lichSave_(d));
  if (d.type === 'lich_undo') return json_(lichUndo_(d));
  if (d.type === 'lich_gv') return json_(lichGvAdd_(d));
  if (d.type === 'vp') return json_(vp_(d));
  if (d.type === 'vp_save') return json_(vpSave_(d));
  if (d.type === 'vp_undo') return json_(vpUndo_(d));
  if (d.type === 'vc') return json_(vc_(d));
  if (d.type === 'vc_luu') return json_(vcLuu_(d));
  if (d.type === 'vc_chot') return json_(vcChot_(d));
  if (d.type === 'hs_pay') return json_(hsPay_(d));
  if (d.type === 'thu_hp') return json_(thuHp_(d));
  if (d.type === 'hs_nhac') return json_(hsNhac_(d));
  if (d.type === 'hs_mode') return json_(hsMode_(d));
  if (d.type === 'hs_fee') return json_(hsFee_(d));
  if (d.type === 'bt_phi') return json_(btPhi_(d));
  if (d.type === 'bt_nhac') return json_(btNhac_(d));
  if (d.type === 'bt_them') return json_(btThem_(d));
  if (d.type === 'hs_up') return json_(hsUp_(d));
  if (d.type === 'hs_new') return json_(hsNew_(d));
  if (d.type === 'vgk_dem') return json_(vgkDem_(d));
  if (d.type === 'hs_vgk') return json_(hsVgk_(d));
  if (d.type === 'hs_edit') return json_(hsEdit_(d));
  if (d.type === 'hs_xoa') return json_(hsXoa_(d));
  if (d.type === 'hs_phuc') return json_(hsPhuc_(d));
  if (d.type === 'phieu') return json_(phieu_(d));
  if (d.type === 'phieu_luu') return json_(phieuLuu_(d));
  if (d.type === 'gy_link') return json_(gyLink_(d));
  if (d.type === 'gy_be') return json_(gyBe_(d));
  if (d.type === 'gy_gui') return json_(gyGui_(d));
  if (d.type === 'gy_tv') return json_(gyTv_(d));
  if (d.type === 'gy_gv') return json_(gyGv_(d));
  if (d.type === 'gy_nhan') return json_(gyNhan_(d));
  if (d.type === 'bd_tep') return json_(bdTep_(d));
  if (d.type === 'bd_gui') return json_(bdGui_(d));
  if (d.type === 'bd_ds') return json_(bdDs_(d));
  if (d.type === 'bd_mo') return json_(bdMo_(d));
  if (d.type === 'bd_dau') return json_(bdDau_(d));
  if (d.type === 'mt') return json_(mt_(d));
  if (d.type === 'mt_luu') return json_(mtLuu_(d));
  if (d.type === 'mt_nhan') return json_(mtNhan_(d));
  if (d.type === 'xl') return json_(xl_(d));
  if (d.type === 'xl_luu') return json_(xlLuu_(d));
  if (d.type === 'xl_nhac') return json_(xlNhac_(d));
  if (d.type === 'xl_lop') return json_(xlLopMo_(d));
  if (d.type === 'xl_xep') return json_(xlXep_(d));
  if (d.type === 'xl_ket') return json_(xlKet_(d));
  if (d.type === 'vd') return json_(vh_(d));
  if (d.type === 'vd_luu') return json_(vhLuu_(d));
  if (d.type === 'vd_xoa') return json_(vhXoa_(d));
  if (d.type === 'vd_chup') return json_(vhChup_(d));
  if (d.type === 'lop_end') return json_(lopEnd_(d));
  if (d.type === 'lop_up') return json_(lopUp_(d));
  if (d.type === 'luong') return json_(luong_(d));
  if (d.type === 'luongVp') return json_(luongVp_(d));
  if (d.type === 'pnx_done') return json_(pnxDone_(d));
  if (d.type === 'pnx_list') return json_(pnxList_(d));
  if (d.type === 'pnx_cu') return json_(pnxCu_(d));
  if (d.type === 'pnx_cu_mo') return json_(pnxCuMo_(d));
  if (d.type === 'pnx_confirm') return json_(pnxConfirm_(d));
  if (d.type === 'pnx_in') return json_(pnxIn_(d));
  if (d.type === 'pnx_nhac') return json_(pnxNhac_(d));
  if (d.type === 'pnx_thieu') return json_(pnxThieu_(d));
  if (d.type === 'pnx_xin') return json_(pnxXin_(d));
  if (d.type === 'pnx_duyet') return json_(pnxDuyet_(d));
  if (d.type === 'assign') return json_(d.ot ? otGiao_(d) : assign_(d));
  if (d.type === 'bai_kq') return json_(baiKq_(d));
  if (d.type === 'ot') return json_(ot_(d));
  if (d.type === 'ot_luu') return json_(otLuu_(d));
  if (d.type === 'ot_xoa') return json_(otXoa_(d));
  if (d.type === 'giao_han') return json_(giaoHan_(d));
  if (d.type === 'alerts') return json_(alerts_(d));
  if (d.type === 'nt') return json_(otNt_(ntXem_(d), d));
  if (d.type === 'nt_luu') return json_(otNt_(ntLuu_(d), d));
  if (d.type === 'nt_xoa') return json_(otNt_(ntXoa_(d), d));
  if (d.type === 'nt_tat') return json_(otNt_(otTat_(d), d));
  if (d.type === 'kc') return json_(kcXem_(d));
  if (d.type === 'kc_bam') return json_(kcBam_(d));
  if (d.type === 'kc_luu') return json_(kcLuu_(d));
  if (d.type === 'kc_bg') return json_(kcBg_(d));
  if (d.type === 'kc_bg_tl') return json_(kcBgTl_(d));
  if (d.type === 'kc_ct') return json_(kcCtLuu_(d));
  if (d.type === 'ec') return json_(ecXem_(d));
  if (d.type === 'ec_luu') return json_(ecLuu_(d));
  if (d.type === 'ec_xoa') return json_(ecXoa_(d));
  if (d.type === 'ec_kq') return json_(ecKq_(d));
  if (d.type === 'ec_buoi') return json_(ecBuoi_(d));
  if (d.type === 'ec_dk') return json_(ecDk_(d));
  if (d.type === 'dd_load') return json_(ddLoad_(d));
  if (d.type === 'dd_save') return json_(ddSave_(d));
  if (d.type === 'dd_day') return json_(ddDay_(d));
  if (d.type === 'pd') return json_(pdLoad_(d));
  if (d.type === 'pd_ghi') return json_(pdGhi_(d));
  if (d.type === 'pd_xep') return json_(pdXep_(d));
  if (d.type === 'pd_ten') return json_(pdTen_(d));
  if (d.type === 'pd_hoc') return json_(pdHoc_(d));
  if (d.type === 'pd_bai') return json_(pdBai_(d));
  if (d.type === 'bc') return json_(bc_(d));
  if (d.type === 'bc_luu') return json_(bcLuu_(d));
  if (d.type === 'bc_ph') return json_(bcPhanHoi_(d));
  if (d.type === 'bc_tl') return json_(bcTraLoi_(d));
  if (d.type === 'bc_dem') return json_(bcDem_(d));
  if (d.type === 'ph_tim') return json_(phTim_(d));
  if (d.type === 'ph_be') return json_(phInfo_(d));
  if (d.type === 'ph_dk') return json_(phDangKy_(d));
  var name = clean_(d.name, 60), nick = clean_(d.nick, 30);
  /* học sinh chọn tên từ danh sách lớp: đổi sang họ tên đầy đủ trong DS HS */
  try { var bg = name && beGo_(rosterOf_(d.cls || ''), name, nick); if (bg) { name = clean_(bg[0], 60); nick = clean_(bg[2], 30); } } catch (err) {}
  if (!name) return json_({ ok: false, error: 'missing name' });
  /* máy bé gửi lại đúng bài đã ghi (bé qua trang khác khi máy chủ chưa kịp trả lời): báo đã nhận, không xếp hàng ghi nữa */
  var CC = CacheService.getScriptCache(), nk = d.id ? 'nop_' + clean_(d.id, 80) : '', vet = nk && nopVet_(d); if (nk && CC.get(nk) === vet) return json_({ ok: true });
  var lock = LockService.getScriptLock(), ss, sh, now;
  lock.waitLock(25000);
  try {
    if (nk && CC.get(nk) === vet) return json_({ ok: true });
    ss = SpreadsheetApp.getActiveSpreadsheet();
    now = new Date();
    if (d.type === 'feedback') { feedback_(ss, now, d, name, nick); SpreadsheetApp.flush(); if (nk) CC.put(nk, vet, 21600); return json_({ ok: true }); }
    var first = num_(d.first), last = num_(d.latest), total = num_(d.total);
    var row = [];
    row[C.name] = name; row[C.nick] = nick; row[C.cls] = clean_(d.cls, 60); row[C.gv] = clean_(d.gv, 60);
    row[C.level] = clean_(d.level, 30); row[C.part] = clean_(d.ppart, 60);
    row[C.date] = now; row[C.task] = clean_(d.task, 200); row[C.sec] = clean_(d.part, 200);
    row[C.first] = first; row[C.last] = last; row[C.total] = total;
    row[C.pct] = (total && last !== '') ? last / total : '';
    row[C.url] = clean_(d.url, 500); row[C.id] = clean_(d.id, 80);
    if (isExam_(row[C.url])) { ss = examBook_(true); try { giaoDone_(ss, row); } catch (err) {} }   /* bài luyện thi: file riêng */
    sh = weekSheet_(ss, now);
    upsert_(sh, row);
    try { ctGhi_(d); } catch (err) { console.error(err); }
    try { wgNop_(row); } catch (err) { console.error(err); }
    try { tgGhi_(SpreadsheetApp.getActiveSpreadsheet(), d); } catch (err) { console.error(err); }   /* phần phụ, lỗi thì bài vẫn được ghi */
    SpreadsheetApp.flush();   /* ghi xong hẳn rồi mới nhả khoá, để bài sau không ghi trùng dòng */
    if (nk) CC.put(nk, vet, 21600);
  } finally {
    lock.releaseLock();
  }
  tongKet_(ss, sh, now);
  return json_({ ok: true });
}
function nopVet_(d) { return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, JSON.stringify(d), Utilities.Charset.UTF_8)); }
/* bảng thống kê tuần và năm trong Sheet (web không đọc): tính lại cả bảng nên chậm, vì vậy làm sau khi đã nhả khoá và mỗi file nhiều nhất 10 phút một lần */
function tongKet_(ss, sh, now) {
  var CC = CacheService.getScriptCache(), k = 'tongket_' + ss.getId(); if (CC.get(k)) return; CC.put(k, '1', 600);
  try { summary_(sh); yearSummary_(ss, +Utilities.formatDate(now, TZ, 'yyyy')); } catch (e) { console.error(e); }
}

function json_(o) { KQ_ = o; return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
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
  return last >= FIRST_ROW ? tenDong_(sh.getRange(FIRST_ROW, 1, last - FIRST_ROW + 1, HEAD.length).getValues().filter(function (r) { return r[C.name] !== ''; }), C.name, C.nick) : [];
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
/* giáo viên của phiếu: văn phòng mở phiếu thì trang gửi kèm teacher */
function gvCua_(d) { var gv = clean_(d.gv, 60); return CENTER_ROLES[gv] && clean_(d.teacher, 60) || gv; }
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
  [saved, prev].forEach(function (x) { (x && x.students || []).forEach(function (s) { s.name = titleVi_(s.name || ''); s.nickname = tenNk_(s.nickname); }); });
  var prevStudents = prev && prev.students ? prev.students.map(function (s) { return { name: s.name, nickname: s.nickname }; }) : [];
  /* học sinh đang học của lớp (DS HS, file Quản Lý) */
  var roster = []; try { var bes = rosterOf_(lop); if (!bes.length) { var len = lopLien_(lop, classList_(45).classes).moi; if (len) bes = rosterOf_(len); }   /* lớp đã lên khoá: các bé nằm ở lớp mới */
    roster = bes.map(function (x) { return { name: x[0], nickname: x[2] }; }); } catch (e) {}
  /* phiếu cô ghi trên Drive (tab tháng này). moi: người dùng bấm "Lấy phiếu từ Drive", tìm lại trong folder để thấy cả file vừa tạo */
  if (d.moi) CacheService.getScriptCache().remove('fbmap');
  var fold = null; try { fold = fbFolderOf_(gvCua_(d)); } catch (e) {}
  /* chế độ "link Drive": cô dán link file nhận xét của lớp; lưu lại cho lớp này (url "-" = bỏ link, quay về tự tìm trong folder) */
  var link = String(d.url || '').trim().slice(0, 300), pk = 'pnxurl-' + fbKey_(lop), props = PropertiesService.getScriptProperties();
  var fo = (link.match(/\/folders\/([-\w]{25,})/) || [])[1], khong = null;   /* cô dán link folder: tìm file theo tên lớp trong folder đó */
  if (fo) { link = ''; try { link = fbFind_(feedbackMap_(fo), lop); if (!link) khong = { error: 'no-file', url: '' }; } catch (e) { khong = { error: String(e).slice(0, 200), url: '' }; } }
  if (link === '-') props.deleteProperty(pk);
  else if (link) { if (!/^https:\/\/(docs|drive)\.google\.com\/.*[-\w]{25,}/.test(link)) return { ok: false, error: 'Link Drive không đúng.' }; props.setProperty(pk, link); }
  var drive = khong; if (!khong) try { drive = drivePnx_(lop, thang, String(d.tab || '').slice(0, 100), !!(d.kt || d.moi || d.tu), clean_(d.tu, 60)); } catch (e) { drive = { error: String(e).slice(0, 200), url: props.getProperty(pk) || '' }; }
  /* lịch sử học tập: phiếu các tháng trước của từng bé, ở mọi lớp (kể cả lớp cũ, giáo viên cũ), khớp theo họ tên */
  var names = roster.concat(prevStudents).concat(saved && saved.students ? saved.students : []).map(function (s) { return s.name; });
  var hist = {}; try { hist = histOf_(rows, names, lop, thang); } catch (e) {}
  var dd = {}; try { dd = ddMonth_(lop, thang); } catch (e) {}   /* chuyên cần tự lấy từ điểm danh */
  var vid = null; try { vid = vidMonth_(lop, thang, roster.concat(prevStudents)); } catch (e) {}   /* video trả bài: Facebook + Zalo */
  return { ok: true, vid: vid, saved: saved, savedAt: savedAt, prevStudents: prevStudents, prevMonth: prevT, roster: roster, drive: drive, folder: fold, ws: wsStats_(ss, lop, thang), hist: hist, dd: dd };
}
/* Nội dung học trong tháng của lớp cho trang noidung/lop.html (mã QR trên phiếu, không đăng nhập): chỉ 4 mục bài học, không trả tên bé, nhận xét, giáo viên */
function ndLop_(l, t) {
  var lop = clean_(l, 60), thang = String(t || '').slice(0, 7), K = ['topic', 'vocabulary', 'grammar', 'presentation'], o = { ok: true }; if (!lop || !/^\d{4}-\d{2}$/.test(thang)) return { ok: false };
  var cache = CacheService.getScriptCache(), ck = 'nd-' + fbKey_(lop) + '-' + thang, hit = cache.get(ck); if (hit) return JSON.parse(hit);
  var lay = function (c) { K.forEach(function (k) { if (!o[k] && c && c[k]) o[k] = String(c[k]).slice(0, 6000); }); };
  pnxRows_(pnxSheet_(SpreadsheetApp.getActiveSpreadsheet())).forEach(function (r) { if (sameClass_(r[0], lop) && String(r[1]) === thang) try { lay(JSON.parse(r[4]).common); } catch (e) {} });
  if (!K.every(function (k) { return o[k]; })) try { var dr = drivePnx_(lop, thang, '', true, ''); lay(dr && dr.common); } catch (e) {}
  try { cache.put(ck, JSON.stringify(o), K.some(function (k) { return o[k]; }) ? 600 : 60); } catch (e) {}
  return o;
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
function histSheet_(ss) {
  var sh = ss.getSheetByName(HIST_TAB); if (sh) return sh;
  sh = ss.insertSheet(HIST_TAB);
  sh.getRange('A1').setValue('📚 LỊCH SỬ HỌC TẬP · tự ghi khi giáo viên lưu phiếu nhận xét; bé chuyển lớp vẫn giữ các dòng cũ theo họ tên').setFontWeight('bold').setFontColor('#33479C');
  sh.getRange(2, 1, 1, HIST_HEAD.length).setValues([HIST_HEAD]).setFontWeight('bold').setBackground('#FFDF5A');
  sh.setFrozenRows(2);
  return sh;
}
function histWrite_(ss, lop, thang, gv, data) {
  var sh = histSheet_(ss), cc = {}; try { cc = ddMonth_(lop, thang); } catch (e) {}   /* có điểm danh thì cột Chuyên cần lấy từ điểm danh */
  var n = sh.getLastRow(), old = n >= 3 ? sh.getRange(3, 1, n - 2, HIST_HEAD.length).getValues() : [];
  var keep = old.filter(function (r) { return !(sameClass_(r[2], lop) && String(r[3]).replace(/^'/, '') === thang); });
  var now = new Date(), c = data.common || {};
  var add = (data.students || []).filter(function (s) { return s.name; }).map(function (s) {
    return [s.name, s.nickname || '', lop, "'" + thang, gv, c.topic || '', (cc[vnKey_(s.name)] || {}).text || s.attendance || '', (s.ws || []).filter(String).join(' · '), s.workbook || '', s.presentation || '', s.behaviour || '', s.language || '', s.assistance || '', now];
  });
  var trong = {}; (data.students || []).forEach(function (s) { trong[vnKey_(s.name)] = 1; });
  Object.keys(cc).forEach(function (k) { if (!trong[k]) add.push([cc[k].ten, cc[k].nick, lop, "'" + thang, gv, '', cc[k].text, '', '', '', '', '', '', now]); });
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
    var row = [lop, "'" + thang, gvCua_(d), new Date(), data];
    if (at >= 0) sh.getRange(3 + at, 1, 1, row.length).setValues([row]);
    else sh.getRange(sh.getLastRow() + 1, 1, 1, row.length).setValues([row]);
    try { histWrite_(SpreadsheetApp.getActiveSpreadsheet(), lop, thang, gvCua_(d), d.data || {}); } catch (e) {}
    return { ok: true, at: Utilities.formatDate(new Date(), TZ, 'HH:mm dd/MM') };
  } finally { lock.releaseLock(); }
}
/* ===== Điểm danh + Lớp Phụ Đạo =====
   File riêng "ĐIỂM DANH VÀ PHỤ ĐẠO - PEEKABOO" tự tạo lần đầu điểm danh (mã file: Script Properties DD_BOOK), chỉ tài khoản chạy script mở được.
   Tab "Điểm danh": mỗi bé mỗi buổi 1 dòng. Tab "Phụ đạo": mỗi buổi vắng 1 dòng (chờ lịch → đã đặt lịch → đã phụ đạo). Tab "Nhật ký": nguồn cho chuông.
   Không ghi vào CHAM_CONG_LOG hay tab "DIEM DANH" của file quản lý (phần đó dùng tính lương).
   Văn phòng, Tổng: điểm danh lớp, xếp buổi, xác nhận tên. Giáo viên chủ nhiệm: ghi nội dung cần hỗ trợ. Giáo viên dạy phụ đạo: điểm danh buổi phụ đạo.
   Phụ huynh (phu-dao/, không đăng nhập): chỉ nhận tên bỏ họ + nickname + lớp, không thấy ghi chú của cô và sĩ số. */
var DD_TAB = 'Điểm danh', DD_HEAD = ['Ngày', 'Lớp', 'Buổi', 'Giáo viên', 'Họ tên', 'Nickname', 'Có mặt', 'Người điểm danh', 'Lúc'];
var DD = { ngay: 0, lop: 1, buoi: 2, gv: 3, ten: 4, nick: 5, kq: 6, ai: 7, at: 8 }, DD_CO = 'Có mặt', DD_VANG = 'Vắng';
var PD_TAB = 'Phụ đạo', PD_HEAD = ['Mã', 'Họ tên', 'Nickname', 'Lớp', 'Giáo viên chủ nhiệm', 'Ngày vắng', 'Buổi vắng', 'Trạng thái', 'Ngày phụ đạo', 'Giờ', 'Giáo viên phụ đạo', 'Nội dung cần hỗ trợ', 'Người ghi', 'Ghi chú sau buổi học', 'Các lần đã vắng phụ đạo', 'Cập nhật'];
var PD = { id: 0, ten: 1, nick: 2, lop: 3, gv: 4, vang: 5, buoi: 6, st: 7, ngay: 8, gio: 9, gvpd: 10, nd: 11, ngnd: 12, sau: 13, log: 14, at: 15 };
var PD_CHO = 'Chờ lịch', PD_DAT = 'Đã đặt lịch', PD_XONG = 'Đã phụ đạo', PD_TEN = 'Cần xác nhận tên', PD_BO = 'Không cần';
var PDN_TAB = 'Nhật ký', PDN_HEAD = ['Lúc', 'Việc', 'Mã', 'Họ tên', 'Nickname', 'Lớp', 'Giáo viên chủ nhiệm', 'Ngày phụ đạo', 'Giờ', 'Giáo viên phụ đạo', 'Ngày cũ', 'Người làm'];
var PD_NHIEU = 12;   /* 1 bé giữ cùng lúc tối đa 12 buổi phụ đạo sắp tới, kể cả khi vắng ít hơn */
var PD_TRUOC = 28;   /* phụ huynh chọn được các buổi trong 4 tuần tới */
function ddBook_(make) {
  var pr = PropertiesService.getScriptProperties(), id = pr.getProperty('DD_BOOK');
  if (id) return SpreadsheetApp.openById(id);   /* mở lỗi thì báo lỗi, không tự tạo file mới để tránh mất dữ liệu cũ */
  if (!make) return null;
  var ss = SpreadsheetApp.create('ĐIỂM DANH VÀ PHỤ ĐẠO - PEEKABOO');
  pr.setProperty('DD_BOOK', ss.getId());
  return ss;
}
function ddTab_(name, head, make) {
  var ss = ddBook_(make); if (!ss) return null;
  var sh = ss.getSheetByName(name);
  if (!sh && make) {
    sh = ss.insertSheet(name);
    sh.getRange(1, 1, sh.getMaxRows(), head.length).setNumberFormat('@');   /* giữ ngày dạng chữ 2027-01-03 */
    sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#fff3c4'); sh.setFrozenRows(1);
  }
  return sh;
}
function ddRows_(sh, head) { var n = sh ? sh.getLastRow() - 1 : 0, b = head.indexOf('Nickname'); return n > 0 ? b < 0 ? sh.getRange(2, 1, n, head.length).getDisplayValues() : tenDong_(sh.getRange(2, 1, n, head.length).getDisplayValues(), head.indexOf('Họ tên'), b) : []; }
function ddPut_(sh, i, row) { sh.getRange(i + 2, 1, 1, row.length).setValues([row]); }
function ddAdd_(sh, rows) {
  if (!rows.length) return;
  var at = sh.getLastRow() + 1, thieu = at + rows.length - 1 - sh.getMaxRows();
  if (thieu > 0) { sh.insertRowsAfter(sh.getMaxRows(), thieu + 200); sh.getRange(at, 1, sh.getMaxRows() - at + 1, rows[0].length).setNumberFormat('@'); }
  sh.getRange(at, 1, rows.length, rows[0].length).setValues(rows);
}
function pdLuc_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'); }
function pdDm_(d) { return +String(d).slice(8, 10) + '/' + +String(d).slice(5, 7); }

/* từ Lịch dạy: m = { khoá lớp: { lop, gv, b: [[ngày, buổi]…] } } (40 ngày qua đến hôm nay), test = buổi test speaking sắp tới + chủ đề, sl = các buổi PHỤ ĐẠO */
function pdLich_() {
  var cache = CacheService.getScriptCache(), hit = cache.get('pdlich3'); if (hit) return JSON.parse(hit);
  var nay = ymd_(new Date()), tu = lcAdd(nay, -40), den = lcAdd(nay, PD_TRUOC + 7), o = { m: {}, test: {}, sl: [] }, dem = {};
  lichCells_(lichTabs_(SpreadsheetApp.openById(SCHED_ID), tu, den), tu, den).forEach(function (c) {
    var p = lcParse(c.t), gio = String(c.gio).slice(0, 5);
    if (p.k === 'pd') { var g = teacherOf_(p.gv) || titleVi_(p.gv); o.sl.push({ s: c.d + '|' + gio + '|' + g, d: c.d, gio: gio, gv: g, p: String(c.p || '').trim(), off: p.off ? p.why || 'Nghỉ' : '' }); return; }
    if ((p.k !== 'lop' && !(p.k === 'bt' && LC_NAME.test(p.ten))) || p.off) return;
    var k = fbKey_(p.ten), x = o.m[k] || (o.m[k] = { lop: p.ten, gv: '', b: [] }), gv = teacherOf_(p.gv);
    if (gv) { dem[k] = dem[k] || {}; dem[k][gv] = (dem[k][gv] || 0) + 1; }
    if (c.d <= nay && !x.b.some(function (y) { return y[0] === c.d; })) x.b.push([c.d, p.n]);
    if (p.test && c.d >= nay && (!o.test[k] || c.d < o.test[k].d)) o.test[k] = { d: c.d, cd: p.cd || lcTopic(p.ten, p.n) };
  });
  Object.keys(dem).forEach(function (k) { o.m[k].gv = Object.keys(dem[k]).sort(function (a, b) { return dem[k][b] - dem[k][a]; })[0]; });
  o.sl.sort(function (a, b) { return a.s < b.s ? -1 : 1; });
  try { cache.put('pdlich3', JSON.stringify(o), 600); } catch (e) {}
  return o;
}
function pdTim_(m, lop) { var k = fbKey_(lop); return m[k] || m[k.replace(/^GRF/, '')] || m['GRF' + k] || null; }
/* mọi bé đang học: [{ ten, given, nick, lop }] */
function pdBe_(L) {
  var ro = roster_(), out = [];
  Object.keys(ro).forEach(function (k) { if (BT_KEY.test(k)) return; var c = pdTim_(L.m, k); ro[k].forEach(function (x) { out.push({ ten: x[0], given: x[1], nick: x[2], lop: c ? c.lop : k, gv: c ? c.gv : '' }); }); });
  return out;
}
function pdRow_(o) { var r = PD_HEAD.map(function () { return ''; }); Object.keys(o).forEach(function (k) { r[PD[k]] = o[k]; }); r[PD.id] = r[PD.id] || Utilities.getUuid().slice(0, 8); r[PD.at] = pdLuc_(); return r; }
function pdLog_(r) { try { return JSON.parse(r[PD.log] || '[]'); } catch (e) { return []; } }
function pdSlot_(r) { return r[PD.ngay] + '|' + r[PD.gio] + '|' + r[PD.gvpd]; }
function pdSet_(r, s) { var p = s ? String(s).split('|') : ['', '', '']; r[PD.ngay] = p[0]; r[PD.gio] = p[1]; r[PD.gvpd] = p[2]; r[PD.at] = pdLuc_(); }
/* việc: dk = đăng ký, doi = đổi ngày, huy = huỷ, vang = vắng buổi phụ đạo */
function pdEv_(viec, r, cu, ai) { ddAdd_(ddTab_(PDN_TAB, PDN_HEAD, true), [[pdLuc_(), viec, r[PD.id], r[PD.ten], r[PD.nick], r[PD.lop], r[PD.gv], r[PD.ngay], r[PD.gio], r[PD.gvpd], cu || '', ai || '']]); }
function pdKhoa_(fn) { var lock = LockService.getScriptLock(); lock.waitLock(25000); try { var o = fn(); SpreadsheetApp.flush(); return o; } finally { lock.releaseLock(); } }

/* ---------- điểm danh lớp ---------- */
function ddRole_(d) { var err = auth_(d); if (err) return err; return CENTER_ROLES[clean_(d.gv, 60)] ? '' : 'Tài khoản này không điểm danh được.'; }
function ddNgay_(b, ngay) { return b.filter(function (x) { return x[0] === ngay; })[0] || null; }
function ddLoad_(d) {
  var err = ddRole_(d); if (err) return { ok: false, error: err };
  var L = pdLich_(), c = pdTim_(L.m, d.lop || ''); if (!c || !c.b.length) return { ok: false, error: 'Lớp này chưa có buổi học nào trên lịch dạy trong 40 ngày qua.' };
  var b = c.b.slice().sort(function (x, y) { return x[0] < y[0] ? 1 : -1; }), cur = ddNgay_(b, String(d.ngay || '')) || b[0], cu = {}, ten = {};
  ddRows_(ddTab_(DD_TAB, DD_HEAD), DD_HEAD).forEach(function (r) { if (r[DD.ngay] === cur[0] && sameClass_(r[DD.lop], c.lop)) cu[vnKey_(r[DD.ten])] = r; });
  var ds = rosterOf_(c.lop).map(function (x) { var k = vnKey_(x[0]); ten[k] = 1; return { t: x[0], n: x[2], v: cu[k] ? (cu[k][DD.kq] === DD_VANG ? 'v' : 'c') : '' }; });
  Object.keys(cu).forEach(function (k) { if (!ten[k]) ds.push({ t: cu[k][DD.ten], n: cu[k][DD.nick], v: cu[k][DD.kq] === DD_VANG ? 'v' : 'c' }); });
  var x0 = cu[Object.keys(cu)[0]];
  return { ok: true, lop: c.lop, ngay: cur[0], buoi: cur[1], buois: b.slice(0, 12), nay: ymd_(new Date()), ds: ds, ai: x0 ? x0[DD.ai] : '', luc: x0 ? x0[DD.at] : '' };
}
function ddSave_(d) {
  var err = ddRole_(d); if (err) return { ok: false, error: err };
  var L = pdLich_(), c = pdTim_(L.m, d.lop || ''), ses = c && ddNgay_(c.b, String(d.ngay || ''));
  if (!ses) return { ok: false, error: 'Ngày này lớp không có buổi học trên lịch dạy.' };
  var ro = {}; rosterOf_(c.lop).forEach(function (x) { ro[vnKey_(x[0])] = x; });
  var ngay = ses[0], ai = ai_(d), luc = pdLuc_(), n = { c: 0, v: 0 };
  return pdKhoa_(function () {
    var sh = ddTab_(DD_TAB, DD_HEAD, true), at = {}, add = [];
    ddRows_(sh, DD_HEAD).forEach(function (r, i) { if (r[DD.ngay] === ngay && sameClass_(r[DD.lop], c.lop)) at[vnKey_(r[DD.ten])] = { i: i, r: r }; });
    var ps = ddTab_(PD_TAB, PD_HEAD, true), pr = ddRows_(ps, PD_HEAD), padd = [], done = {};
    (Array.isArray(d.ds) ? d.ds : []).slice(0, 80).forEach(function (x) {
      var k = vnKey_(x && x[0]), v = x && x[1], h = at[k], be = h ? [h.r[DD.ten], '', h.r[DD.nick]] : ro[k];
      if (!be || done[k] || (v !== 'c' && v !== 'v')) return; done[k] = 1; n[v]++;
      var row = [ngay, c.lop, String(ses[1] || ''), c.gv, be[0], be[2], v === 'v' ? DD_VANG : DD_CO, ai, luc];
      if (!h) add.push(row); else if (h.r[DD.kq] !== row[DD.kq]) ddPut_(sh, h.i, row);
      var mine = pr.map(function (r, i) { return { r: r, i: i }; }).filter(function (y) { return vnKey_(y.r[PD.ten]) === k && y.r[PD.st] !== PD_TEN; });
      var cu = mine.filter(function (y) { return y.r[PD.vang] === ngay && sameClass_(y.r[PD.lop], c.lop); })[0];
      if (v === 'v') {
        if (cu) { if (cu.r[PD.st] === PD_BO) { cu.r[PD.st] = PD_CHO; pdSet_(cu.r, ''); ddPut_(ps, cu.i, cu.r); } return; }
        var truoc = mine.filter(function (y) { return !y.r[PD.vang] && y.r[PD.st] !== PD_BO && (!y.r[PD.ngay] || y.r[PD.ngay] >= ngay); })[0];   /* phụ huynh đã đặt buổi trước khi lớp điểm danh; buổi học thêm trước ngày vắng thì không tính bù */
        if (btLa_(c.lop)) return;   /* vắng lớp bổ trợ: không xếp phụ đạo */
        if (truoc) { truoc.r[PD.vang] = ngay; truoc.r[PD.buoi] = String(ses[1] || ''); truoc.r[PD.at] = luc; ddPut_(ps, truoc.i, truoc.r); return; }
        padd.push(pdRow_({ ten: be[0], nick: be[2], lop: c.lop, gv: c.gv, vang: ngay, buoi: String(ses[1] || ''), st: PD_CHO }));
      } else if (cu && (cu.r[PD.st] === PD_CHO || cu.r[PD.st] === PD_DAT)) {   /* sửa lại thành có mặt: buổi vắng này không còn */
        if (cu.r[PD.st] === PD_DAT) pdEv_('huy', cu.r, '', ai);
        cu.r[PD.st] = PD_BO; pdSet_(cu.r, ''); ddPut_(ps, cu.i, cu.r);
      }
    });
    if (!n.c && !n.v) return { ok: false, error: 'Chưa chọn có mặt hoặc vắng cho bé nào.' };
    ddAdd_(sh, add); ddAdd_(ps, padd); SpreadsheetApp.flush();
    try { ddHist_(c.lop, ngay.slice(0, 7)); } catch (e) {}
    return { ok: true, lop: c.lop, ngay: ngay, c: n.c, v: n.v };
  });
}
/* số liệu 1 ngày cho ô lớp trên Dashboard / Văn phòng */
function ddDay_(d) {
  var err = ddRole_(d); if (err) return { ok: false, error: err };
  var ngay = lichDay_(d.ngay) ? d.ngay : ymd_(new Date()), lop = {}, cho = 0, ten = 0;
  ddRows_(ddTab_(DD_TAB, DD_HEAD), DD_HEAD).forEach(function (r) { if (r[DD.ngay] !== ngay) return; var o = lop[r[DD.lop]] || (lop[r[DD.lop]] = { c: 0, v: 0 }); o[r[DD.kq] === DD_VANG ? 'v' : 'c']++; });
  ddRows_(ddTab_(PD_TAB, PD_HEAD), PD_HEAD).forEach(function (r) { if (r[PD.st] === PD_CHO) cho++; else if (r[PD.st] === PD_TEN) ten++; });
  var pd = {}; pdLich_().sl.forEach(function (s) { if (s.d === ngay) pd[s.s] = { d: s.d, gio: s.gio, gv: s.gv, off: s.off, n: 0 }; });
  ddRows_(ddTab_(PD_TAB, PD_HEAD), PD_HEAD).forEach(function (r) { var x = pd[pdSlot_(r)]; if (x && r[PD.st] !== PD_CHO && r[PD.st] !== PD_BO) x.n++; });
  return { ok: true, ngay: ngay, lop: lop, cho: cho, ten: ten, pd: Object.keys(pd).map(function (k) { return pd[k]; }) };
}
/* chuyên cần 1 lớp 1 tháng: { khoá tên: { ten, nick, co, tong, b: [[ngày, buổi, 'c'|'v', ngày đã phụ đạo]], text } } */
function ddMonth_(lop, thang) {
  var out = {}, bu = {};
  ddRows_(ddTab_(PD_TAB, PD_HEAD), PD_HEAD).forEach(function (r) { if (r[PD.st] === PD_XONG && r[PD.vang]) bu[vnKey_(r[PD.ten]) + r[PD.vang]] = r[PD.ngay]; });
  ddRows_(ddTab_(DD_TAB, DD_HEAD), DD_HEAD).forEach(function (r) {
    if (r[DD.ngay].slice(0, 7) !== thang || !sameClass_(r[DD.lop], lop)) return;
    var k = vnKey_(r[DD.ten]), o = out[k] || (out[k] = { ten: r[DD.ten], nick: r[DD.nick], co: 0, tong: 0, b: [] }), v = r[DD.kq] === DD_VANG;
    o.tong++; if (!v) o.co++; o.b.push([r[DD.ngay], r[DD.buoi], v ? 'v' : 'c', v ? bu[k + r[DD.ngay]] || '' : '']);
  });
  Object.keys(out).forEach(function (k) {
    var o = out[k]; o.b.sort(function (x, y) { return x[0] < y[0] ? -1 : 1; });
    o.text = o.co + '/' + o.tong + ' buổi' + o.b.filter(function (x) { return x[2] === 'v'; }).map(function (x) { return '. Vắng ' + pdDm_(x[0]) + (x[3] ? ' (Con đã phụ đạo ngày ' + pdDm_(x[3]) + ')' : ''); }).join('');
  });
  return out;
}
/* ghi cột Chuyên cần của tab "📚 Lịch sử học tập"; bé chưa có phiếu tháng này thì thêm dòng mới */
function ddHist_(lop, thang) {
  var cc = ddMonth_(lop, thang), sh = histSheet_(SpreadsheetApp.getActiveSpreadsheet()), n = sh.getLastRow(), co = {}, now = new Date(), c = pdTim_(pdLich_().m, lop);
  (n >= 3 ? sh.getRange(3, 1, n - 2, 7).getValues() : []).forEach(function (r, i) {
    var k = vnKey_(r[0]); if (!cc[k] || !sameClass_(r[2], lop) || String(r[3]).replace(/^'/, '') !== thang) return;
    co[k] = 1; if (r[6] !== cc[k].text) sh.getRange(3 + i, 7).setValue(cc[k].text);
  });
  var add = Object.keys(cc).filter(function (k) { return !co[k]; }).map(function (k) { return [cc[k].ten, cc[k].nick, lop, "'" + thang, c ? c.gv : '', '', cc[k].text, '', '', '', '', '', '', now]; });
  if (add.length) sh.getRange(sh.getLastRow() + 1, 1, add.length, HIST_HEAD.length).setValues(add);
}

/* ---------- Lớp Phụ Đạo: văn phòng + giáo viên ---------- */
function pdOut_(r) {
  return { id: r[PD.id], ten: r[PD.ten], nick: r[PD.nick], lop: r[PD.lop], gv: r[PD.gv], vang: r[PD.vang], buoi: +r[PD.buoi] || 0, st: { 'Chờ lịch': 'cho', 'Đã đặt lịch': 'dat', 'Đã phụ đạo': 'xong', 'Cần xác nhận tên': 'ten' }[r[PD.st]] || 'bo',
    s: r[PD.ngay] ? pdSlot_(r) : '', ngay: r[PD.ngay], gio: r[PD.gio], gvpd: r[PD.gvpd], nd: r[PD.nd], ngnd: r[PD.ngnd], sau: r[PD.sau], lv: pdLog_(r) };
}
function pdLoad_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var me = clean_(d.gv, 60), vp = !!CENTER_ROLES[me], L = pdLich_(), nay = ymd_(new Date()), cu = lcAdd(nay, -30), be = null;
  var rows = ddRows_(ddTab_(PD_TAB, PD_HEAD), PD_HEAD).map(pdOut_).filter(function (x) {
    if (x.st === 'bo' || (x.st === 'xong' && x.ngay < cu)) return false;
    return vp || x.gv === me || x.gvpd === me || x.lv.some(function (v) { return v.split('|')[2] === me; });
  });
  if (vp) rows.forEach(function (x) { if (x.st === 'ten') { be = be || pdBe_(L); x.goi = pdGoi_(x, be); } });
  var tu = lcAdd(nay, vp ? -14 : -7);
  return { ok: true, nay: nay, vp: vp, nhieu: PD_NHIEU, rows: rows, sl: L.sl.filter(function (s) { return s.d >= tu && s.d <= lcAdd(nay, PD_TRUOC) && (vp || s.gv === me); }) };
}
function pdLech_(a, b) {   /* số chữ khác nhau giữa 2 từ, tối đa đếm tới 3 */
  if (Math.abs(a.length - b.length) > 2) return 3;
  var p = [], i, j; for (j = 0; j <= b.length; j++) p[j] = j;
  for (i = 1; i <= a.length; i++) { var q = [i]; for (j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = q; }
  return Math.min(3, p[b.length]);
}
/* tên phụ huynh tự nhập → tối đa 3 bé gần giống nhất trong danh sách học sinh */
function pdGoi_(x, be) {
  var w = vnKey_(x.ten + ' ' + x.nick).split(' ').filter(Boolean), lop = fbKey_(x.lop);
  return be.map(function (b) {
    var t = vnKey_(b.ten + ' ' + b.nick).split(' '), diem = 0;
    w.forEach(function (a) { var m = Math.min.apply(null, t.map(function (y) { return pdLech_(a, y); })); diem += m === 0 ? 2 : m === 1 && a.length > 2 ? 1 : 0; });
    var k = fbKey_(b.lop); return { d: diem / (2 * Math.max(1, w.length)) + (diem && lop && (k === lop || k.slice(-3) === lop.slice(-3)) ? .3 : 0), b: b };
  }).filter(function (y) { return y.d >= .6; }).sort(function (a, b) { return b.d - a.d; }).slice(0, 3).map(function (y) { return { ten: y.b.ten, nick: y.b.nick, lop: y.b.lop }; });
}
/* mở 1 dòng để sửa: fn(dòng) trả về lỗi (chuỗi) hoặc '' */
function pdSua_(id, fn) {
  return pdKhoa_(function () {
    var sh = ddTab_(PD_TAB, PD_HEAD), rows = ddRows_(sh, PD_HEAD), i = -1; rows.forEach(function (r, j) { if (r[PD.id] === String(id)) i = j; });
    if (i < 0) return { ok: false, error: 'Không tìm thấy bé này. Tải lại trang rồi thử lại nhé.' };
    var err = fn(rows[i], rows, sh); if (err) return { ok: false, error: err }; nkVe_(rows[i][PD.ten], rows[i][PD.nick], rows[i][PD.lop]);
    rows[i][PD.at] = pdLuc_(); ddPut_(sh, i, rows[i]); return { ok: true, row: pdOut_(rows[i]) };
  });
}
function pdCuaToi_(r, me) { return !!CENTER_ROLES[me] || r[PD.gv] === me || r[PD.gvpd] === me || pdLog_(r).some(function (v) { return v.split('|')[2] === me; }); }
var PD_KHAC = 'Bé này không thuộc lớp của tài khoản đang dùng.';
function pdGhi_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err }; var me = clean_(d.gv, 60);
  return pdSua_(d.id, function (r) { if (!pdCuaToi_(r, me)) return PD_KHAC; r[PD.nd] = clean_(d.nd, 1000); r[PD.ngnd] = r[PD.nd] ? ai_(d) : ''; });
}
/* ghi lịch của 1 bé b: bo = các dòng bỏ buổi, cho = các dòng chờ lịch, them = các buổi thêm. Có bỏ có thêm thì tính là đổi ngày, cùng 1 dòng nên giữ ghi chú của cô.
   Thêm nhiều hơn số buổi vắng: mỗi buổi dư là 1 dòng học thêm, không có ngày vắng.
   con = các dòng vẫn giữ lịch: bỏ buổi bù mà bé còn buổi học thêm thì buổi học thêm đó thành buổi bù, bé không về danh sách chờ */
function pdDat_(sh, b, bo, con, cho, them, ai) {
  them = them.slice().sort(); cho = cho.slice(); bo = bo.filter(function (x) { return x.r[PD.vang]; }).concat(bo.filter(function (x) { return !x.r[PD.vang]; }));
  var du = con.filter(function (x) { return !x.r[PD.vang] && !pdLog_(x.r).length && x.r[PD.ngay] >= ymd_(new Date()); }).sort(function (a, b) { return a.r[PD.ngay] < b.r[PD.ngay] ? -1 : 1; });
  bo.forEach(function (x) {
    var cu = x.r[PD.ngay], s = them.shift();
    if (s) { pdSet_(x.r, s); x.r[PD.st] = PD_DAT; pdEv_('doi', x.r, cu, ai); } else { pdEv_('huy', x.r, cu, ai); x.r[PD.st] = x.r[PD.vang] ? PD_CHO : PD_BO; pdSet_(x.r, ''); }
    var t = !s && x.r[PD.vang] && du.length ? du.shift() : null;
    if (t) { x.r[PD.st] = PD_DAT; pdSet_(x.r, pdSlot_(t.r)); if (!x.r[PD.nd]) { x.r[PD.nd] = t.r[PD.nd]; x.r[PD.ngnd] = t.r[PD.ngnd]; } t.r[PD.st] = PD_BO; pdSet_(t.r, ''); ddPut_(sh, t.i, t.r); }
    ddPut_(sh, x.i, x.r);
  });
  them.forEach(function (s) {
    var x = cho.shift(), r = x ? x.r : pdRow_({ ten: b.ten, nick: b.nick, lop: b.lop, gv: b.gv });
    r[PD.st] = PD_DAT; pdSet_(r, s); if (x) ddPut_(sh, x.i, r); else ddAdd_(sh, [r]);
    pdEv_('dk', r, '', ai);
  });
}
/* văn phòng chọn nhiều buổi cho 1 bé: d.them = các buổi thêm, d.bo = các buổi bỏ. Chỉ đụng các buổi có trong 2 danh sách, buổi phụ huynh vừa đặt vẫn còn */
function pdXepNhieu_(d) {
  var ds = function (a) { return (Array.isArray(a) ? a : []).map(String).filter(function (s, i, z) { return s && z.indexOf(s) === i; }); };
  var them = ds(d.them), bo = ds(d.bo), nay = ymd_(new Date()), co = {}, ai = ai_(d);
  pdLich_().sl.forEach(function (s) { if (!s.off && s.d >= nay) co[s.s] = 1; });
  if (them.some(function (s) { return !co[s]; })) return { ok: false, error: 'Có buổi phụ đạo không còn trên lịch dạy. Tải lại trang rồi chọn lại nhé.' };
  return pdKhoa_(function () {
    var sh = ddTab_(PD_TAB, PD_HEAD), rows = ddRows_(sh, PD_HEAD), r0 = rows.filter(function (r) { return r[PD.id] === String(d.id); })[0];
    if (!r0) return { ok: false, error: 'Không tìm thấy bé này. Tải lại trang rồi thử lại nhé.' };
    if (r0[PD.st] === PD_TEN) return { ok: false, error: 'Bé này cần xác nhận tên trước.' };
    var k = vnKey_(r0[PD.ten]), cua = rows.map(function (r, i) { return { r: r, i: i }; }).filter(function (x) { return vnKey_(x.r[PD.ten]) === k && sameClass_(x.r[PD.lop], r0[PD.lop]); });
    var dat = cua.filter(function (x) { return x.r[PD.st] === PD_DAT; }), dau = function (x) { return x.r === r0 ? 0 : 1; };
    var boR = dat.filter(function (x) { return bo.indexOf(pdSlot_(x.r)) >= 0; }).sort(function (a, b) { return dau(a) - dau(b); });
    var conR = dat.filter(function (x) { return boR.indexOf(x) < 0; }), con = conR.map(function (x) { return pdSlot_(x.r); });
    var cho = cua.filter(function (x) { return x.r[PD.st] === PD_CHO; }).sort(function (a, b) { return dau(a) - dau(b) || (a.r[PD.vang] < b.r[PD.vang] ? -1 : 1); });
    them = them.filter(function (s) { return con.indexOf(s) < 0; });
    if (them.length && con.filter(function (s) { return s.slice(0, 10) >= nay; }).length + them.length > PD_NHIEU) return { ok: false, error: 'Mỗi bé giữ tối đa ' + PD_NHIEU + ' buổi phụ đạo sắp tới.' };
    pdDat_(sh, { ten: r0[PD.ten], nick: r0[PD.nick], lop: r0[PD.lop], gv: r0[PD.gv] }, boR, conR, cho, them, ai);
    nkVe_(r0[PD.ten], r0[PD.nick], r0[PD.lop]);
    return { ok: true };
  });
}
/* văn phòng xếp, đổi hoặc bỏ buổi phụ đạo (d.s rỗng = bỏ lịch, về danh sách chờ) */
function pdXep_(d) {
  var err = lichRole_(d); if (err) return { ok: false, error: err };
  if (d.them || d.bo) return pdXepNhieu_(d);
  var s = d.s ? pdLich_().sl.filter(function (x) { return x.s === d.s && !x.off; })[0] : null, ai = ai_(d);
  if (d.s && !s) return { ok: false, error: 'Buổi phụ đạo này không còn trên lịch dạy.' };
  return pdSua_(d.id, function (r) {
    if (r[PD.st] !== PD_CHO && r[PD.st] !== PD_DAT) return 'Bé này đã phụ đạo xong hoặc cần xác nhận tên trước.';
    var cu = r[PD.st] === PD_DAT ? r[PD.ngay] : '', cuS = cu ? pdSlot_(r) : ''; if (cuS === (s ? s.s : '')) return '';
    if (!s) { pdEv_('huy', r, cu, ai); r[PD.st] = r[PD.vang] ? PD_CHO : PD_BO; pdSet_(r, ''); }
    else { r[PD.st] = PD_DAT; pdSet_(r, s.s); pdEv_(cu ? 'doi' : 'dk', r, cu, ai); }
  });
}
/* xác nhận tên phụ huynh tự nhập: d.bo = bỏ; tên + lớp trùng 1 bé đang học thì gắn vào bé đó, không trùng thì chỉ sửa lại chữ */
function pdTen_(d) {
  var err = lichRole_(d); if (err) return { ok: false, error: err };
  var ai = ai_(d), k = vnKey_(d.ten), L = pdLich_(), b = d.bo ? null : pdBe_(L).filter(function (x) { return vnKey_(x.ten) === k && sameClass_(x.lop, d.lop); })[0];
  return pdSua_(d.id, function (r, rows, sh) {
    if (r[PD.st] !== PD_TEN) return 'Tên này đã được xác nhận.';
    if (d.bo) { r[PD.st] = PD_BO; return ''; }
    if (!k) return 'Chưa có tên bé.';
    if (!b) { r[PD.ten] = titleVi_(clean_(d.ten, 60)); r[PD.nick] = clean_(d.nick, 30); r[PD.lop] = clean_(d.lop, 40).toUpperCase(); return ''; }
    var cho = pdCho_(rows, b.ten)[0];
    if (cho) { cho.r[PD.st] = PD_DAT; pdSet_(cho.r, pdSlot_(r)); ddPut_(sh, cho.i, cho.r); pdEv_('dk', cho.r, '', ai); r[PD.st] = PD_BO; return ''; }
    r[PD.ten] = b.ten; r[PD.nick] = b.nick; r[PD.lop] = b.lop; r[PD.gv] = b.gv; r[PD.st] = PD_DAT; pdEv_('dk', r, '', ai);
  });
}
/* các buổi vắng chưa có lịch của 1 bé, ngày cũ nhất trước */
function pdCho_(rows, ten) {
  var k = vnKey_(ten); return rows.map(function (r, i) { return { r: r, i: i }; }).filter(function (x) { return x.r[PD.st] === PD_CHO && vnKey_(x.r[PD.ten]) === k; }).sort(function (a, b) { return a.r[PD.vang] < b.r[PD.vang] ? -1 : 1; });
}
/* điểm danh + ghi chú buổi phụ đạo. Có mặt: trừ 1 buổi vắng. Vắng: buổi vắng đó về lại danh sách chờ */
function pdHoc_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var me = clean_(d.gv, 60), s = String(d.s || ''), p = s.split('|'), hs = null;
  if (p.length !== 3 || !lichDay_(p[0])) return { ok: false, error: 'Thiếu buổi phụ đạo.' };
  if (p[0] > ymd_(new Date())) return { ok: false, error: 'Buổi này chưa tới ngày, chưa điểm danh được.' };
  if (!CENTER_ROLES[me] && p[2] !== me) return { ok: false, error: 'Chỉ giáo viên dạy buổi phụ đạo này điểm danh được.' };
  var o = pdSua_(d.id, function (r) {
    var log = pdLog_(r), daV = log.indexOf(s) >= 0, dung = r[PD.ngay] && pdSlot_(r) === s && (r[PD.st] === PD_DAT || r[PD.st] === PD_XONG);
    if (!daV && !dung) return 'Bé này không còn trong buổi phụ đạo này. Tải lại trang nhé.';
    if (d.sau != null) r[PD.sau] = clean_(d.sau, 1000);
    if (d.kq === 'c' && !(dung && r[PD.st] === PD_XONG)) {
      if (daV) r[PD.log] = JSON.stringify(log.filter(function (x) { return x !== s; }));
      r[PD.st] = PD_XONG; pdSet_(r, s); hs = r;
    } else if (d.kq === 'v' && dung) {
      if (!daV) r[PD.log] = JSON.stringify(log.concat([s]));
      pdEv_('vang', r, '', ai_(d)); r[PD.st] = PD_CHO; pdSet_(r, ''); hs = r;
    }
  });
  if (o.ok && hs && hs[PD.vang]) try { pdKhoa_(function () { ddHist_(hs[PD.lop], hs[PD.vang].slice(0, 7)); }); } catch (e) {}
  return o;
}
/* bài online bé đã làm (để hiện worksheets của Day bé nghỉ): [[link, phần, % cao nhất, lúc nộp]] */
function pdBai_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var me = clean_(d.gv, 60), r = ddRows_(ddTab_(PD_TAB, PD_HEAD), PD_HEAD).filter(function (x) { return x[PD.id] === String(d.id); })[0];
  if (!r) return { ok: false, error: 'Không tìm thấy bé này.' }; if (!pdCuaToi_(r, me)) return { ok: false, error: PD_KHAC };
  var k = vnKey_(r[PD.ten]), nk = vnKey_(r[PD.nick]), gi = vnKey_(givenOf_(r[PD.ten])), out = [];
  weekRows_().forEach(function (x) {
    var n = vnKey_(x[C.name]); if (n !== k && !(sameClass_(x[C.cls], r[PD.lop]) && n && (n === nk || n === gi))) return;
    if (!(+x[C.total] > 0) || x[C.last] === '') return;
    out.push([String(x[C.url]), String(x[C.sec]), Math.floor(100 * Math.max(+x[C.last], +x[C.first] || 0) / +x[C.total]), x[C.date] instanceof Date ? +x[C.date] : 0]);
  });
  return { ok: true, bai: out.slice(-200) };
}
/* phần chuông: việc của lớp phụ đạo trong 14 ngày. Giáo viên nhận về bé lớp mình và buổi mình dạy */
function pdBao_(gv, all) {
  var tu = lcAdd(ymd_(new Date()), -14), nd = {}; ddRows_(ddTab_(PD_TAB, PD_HEAD), PD_HEAD).forEach(function (r) { nd[r[PD.id]] = r[PD.nd]; });
  return ddRows_(ddTab_(PDN_TAB, PDN_HEAD), PDN_HEAD).filter(function (r) { return r[0].slice(0, 10) >= tu && (all || r[6] === gv || r[9] === gv); }).slice(-60).reverse().map(function (r) {
    return { at: r[0], k: r[1], id: r[2], ten: r[3], nick: r[4], lop: r[5], gv: r[6], ngay: r[7], gio: r[8], gvpd: r[9], cu: r[10], nd: nd[r[2]] ? 1 : 0 };
  });
}

/* ---------- phiếu đăng ký cho phụ huynh (phu-dao/, không đăng nhập) ---------- */
function phMa_(ten, lop) {
  var pr = PropertiesService.getScriptProperties(), m = pr.getProperty('PH_MUOI'); if (!m) { m = Utilities.getUuid(); pr.setProperty('PH_MUOI', m); }
  return Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, vnKey_(ten) + '|' + fbKey_(lop) + '|' + m, Utilities.Charset.UTF_8)).slice(0, 16);
}
function phTim_(d) {
  var q = vnKey_(clean_(d.q, 60)).split(' ').filter(Boolean); if (q.join('').length < 2) return { ok: true, be: [] };
  var ds = pdBe_(pdLich_()).filter(function (b) { var t = vnKey_(b.ten + ' ' + b.nick).split(' '); return q.every(function (w) { return t.some(function (y) { return y.indexOf(w) === 0; }); }); });
  var dau = function (b) { return vnKey_(b.nick).indexOf(q[0]) === 0 ? 0 : vnKey_(b.given).split(' ').pop().indexOf(q[q.length - 1]) === 0 ? 1 : 2; };
  ds.sort(function (a, b) { return dau(a) - dau(b) || (a.given < b.given ? -1 : 1); });
  return { ok: true, be: ds.slice(0, 5).map(function (b) { return { id: phMa_(b.ten, b.lop), n: b.given, k: b.nick, lop: b.lop }; }) };
}
function phBe_(L, id) { return pdBe_(L).filter(function (b) { return phMa_(b.ten, b.lop) === String(id); })[0] || null; }
function phNgay_(L) { var nay = ymd_(new Date()), den = lcAdd(nay, PD_TRUOC); return L.sl.filter(function (s) { return s.d > nay && s.d <= den; }); }
/* tình trạng của bé: cho = buổi vắng chưa có lịch, toi = buổi sắp tới, max = số ngày được chọn */
function phTinh_(rows, ten) {
  var k = vnKey_(ten), nay = ymd_(new Date()), o = { cho: pdCho_(rows, ten), toi: [], xong: [] };
  rows.forEach(function (r, i) { if (vnKey_(r[PD.ten]) !== k) return; if (r[PD.st] === PD_DAT && r[PD.ngay] >= nay) o.toi.push({ r: r, i: i, doi: r[PD.ngay] > nay }); else if (r[PD.st] === PD_XONG && r[PD.ngay] >= lcAdd(nay, -60)) o.xong.push({ r: r, i: i }); });
  var doi = o.toi.filter(function (x) { return x.doi; }).length;
  o.can = o.cho.length + doi;   /* số buổi cần phụ đạo; phụ huynh đặt được nhiều hơn, tối đa PD_NHIEU */
  o.max = o.can || (o.toi.length ? 0 : 1);   /* chỉ để trang bản cũ còn mở vẫn chạy */
  return o;
}
function phXem_(L, b, rows) {
  var o = phTinh_(rows, b.ten), c = pdTim_(L.test, b.lop), ph = {}, ra = function (x) { var r = x.r; return { s: pdSlot_(r), p: ph[pdSlot_(r)] || '', d: r[PD.ngay], gio: r[PD.gio], gv: r[PD.gvpd], vang: r[PD.vang], doi: !!x.doi }; }, xep = function (x, y) { return x.d < y.d ? -1 : 1; };
  L.sl.forEach(function (s) { ph[s.s] = s.p; });   /* phòng lấy từ Lịch dạy lúc xem, nên đổi phòng trên lịch thì vé đổi theo */
  return { ok: true, be: { n: b.given, k: b.nick, lop: b.lop }, test: c, max: o.max, nhieu: PD_NHIEU, cho: o.cho.map(function (x) { return x.r[PD.vang]; }), toi: o.toi.map(ra).sort(xep), xong: o.xong.map(ra).sort(xep), ngay: phNgay_(L) };
}
function phInfo_(d) {
  var L = pdLich_(); if (!d.id) return { ok: true, ngay: phNgay_(L), max: 4 };
  var b = phBe_(L, d.id); if (!b) return { ok: false, error: 'Chưa tìm thấy tên con. Ba mẹ nhập lại tên giúp Peekaboo nhé.' };
  return phXem_(L, b, ddRows_(ddTab_(PD_TAB, PD_HEAD), PD_HEAD));
}
/* d.chon = tất cả các buổi muốn giữ (buổi sắp tới không có trong danh sách = huỷ). Đổi, huỷ được đến hết ngày hôm trước */
function phDangKy_(d) {
  var cache = CacheService.getScriptCache(), kk = 'phdk-' + Math.floor(+new Date() / 6e4), n0 = +(cache.get(kk) || 0);
  if (n0 >= 40) return { ok: false, error: 'Đang có nhiều ba mẹ đăng ký cùng lúc. Ba mẹ thử lại sau 1 phút nhé.' }; cache.put(kk, String(n0 + 1), 120);
  var L = pdLich_(), co = {}; phNgay_(L).forEach(function (s) { if (!s.off) co[s.s] = 1; });
  var chon = (Array.isArray(d.chon) ? d.chon : []).map(String).filter(function (s, i, a) { return a.indexOf(s) === i; }).slice(0, PD_NHIEU + 1);
  if (chon.some(function (s) { return !co[s]; })) return { ok: false, error: 'Có buổi vừa thay đổi trên lịch. Ba mẹ tải lại trang và chọn lại giúp Peekaboo nhé.' };
  /* chỉ nhận bé có trong danh sách lớp; phụ huynh không tự ghi tên được (trang cũ còn mở vẫn gửi d.ten thì báo lại) */
  if (!d.id) return { ok: false, error: 'Ba mẹ tải lại trang rồi chọn tên con trong danh sách nhé. Nếu chưa thấy tên con, ba mẹ nhắn Zalo Anh Ngữ Peekaboo 0888545159 để Boo hỗ trợ ba mẹ nhé!' };
  var b = phBe_(L, d.id); if (!b) return { ok: false, error: 'Chưa tìm thấy tên con. Ba mẹ nhập lại tên giúp Peekaboo nhé.' };
  return pdKhoa_(function () {
    var sh = ddTab_(PD_TAB, PD_HEAD, true), rows = ddRows_(sh, PD_HEAD), o = phTinh_(rows, b.ten), giu = {}, bo = [];
    if (chon.length > PD_NHIEU) return { ok: false, error: 'Mỗi bé giữ tối đa ' + PD_NHIEU + ' buổi phụ đạo, ba mẹ chọn bớt lại nhé.' };
    o.toi.forEach(function (x) { if (!x.doi) return; var s = pdSlot_(x.r); if (chon.indexOf(s) >= 0) giu[s] = 1; else bo.push(x); });
    pdDat_(sh, b, bo, o.toi.filter(function (x) { return bo.indexOf(x) < 0; }), o.cho, chon.filter(function (s) { return !giu[s]; }), 'Phụ huynh');
    SpreadsheetApp.flush(); return phXem_(L, b, ddRows_(sh, PD_HEAD));
  });
}

/* ===== Phiếu nhận xét trên Drive (file .xlsx hoặc Google Sheet của từng lớp, mỗi tháng 1 tab "12.26", "4-5.26") ===== */
function xmlText_(s) { return String(s).replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(\d+);/g, function (m, n) { return String.fromCharCode(+n); }).replace(/&amp;/g, '&'); }
function colNum_(ref) { var m = String(ref).match(/^([A-Z]+)/), n = 0; for (var i = 0; m && i < m[1].length; i++) n = n * 26 + m[1].charCodeAt(i) - 64; return n - 1; }
/* files: {đường dẫn trong zip: nội dung xml}. Trả {tên tab: lưới chuỗi} cho các tab được chọn */
function xlsxGrids_(files, want, max) {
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
      if (+rn > (max || 80)) return;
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
  var head = g[H] || [], sub = g[H + 1] || [], col = {}, ws = [], wsc = [], them = [], test = [], last = '', chung = false, coSub = false;
  var bo = function (t) { return cellU_(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/Đ/g, 'D'); };   /* tiêu đề tiếng Việt: so không dấu, vì có file gõ dấu kiểu khác */
  /* hàng ngay dưới tiêu đề là tiêu đề phụ, trừ khi nó đã là dòng của một bé */
  sub = sub.some(function (x) { return /^(WEEK|DAY)\s*\d|^LISTENING|KIDS ?A-?Z|BEHAVIOU?R|LANGUAGE|ASSISTANCE|KHA NANG NGON NGU|HUONG HO TRO|^WORKBOOK|^READING/.test(bo(x)); }) ? sub : [];
  coSub = sub.length > 0;
  var n = Math.max(head.length, sub.length);
  for (c = 0; c < n; c++) {
    var h = bo(head[c]), s = bo(sub[c]), k = '';
    if (h) last = h;
    if (/^STUDENT'?S NAME/.test(h)) k = 'name';
    else if (/^NICK ?NAME/.test(h)) k = 'nickname';
    else if (/^ATTENDANCE/.test(h)) k = 'attendance';
    else if (/^(DIEM TEST|TEST)/.test(last)) { if (h || s) test.push([c, String(sub[c] || head[c]).trim()]); continue; }   /* điểm nghe của bài test, không phải bài lồng tiếng */
    else if (/^WEEK\s*\d/.test(s)) { ws[+s.match(/^WEEK\s*(\d)/)[1] - 1] = c; continue; }
    else if (/^DAY\s*\d/.test(s)) { ws.push(c); continue; }   /* cấp độ 30 buổi chia theo DAY 1-2-3, 4-5-6… */
    else if (/^WORKBOOK/.test(h) || /^WORKBOOK/.test(s)) k = 'workbook';
    else if (/LISTENING/.test(s)) k = 'listening';
    else if (/KIDS ?A-?Z/.test(s)) k = 'kidsaz';
    else if (/^WORKSHEET/.test(h) && !s) { wsc.push(c); continue; }
    else if (/^SHADOWING/.test(h) && !s) k = 'listening';
    else if (/BEHAVIOU?R|^THAI DO/.test(s) || /^(BEHAVIOU?R|THAI DO)/.test(h)) k = 'behaviour';
    else if (/LANGUAGE|KHA NANG NGON NGU/.test(s) || /^LANGUAGE|^KHA NANG NGON NGU/.test(h)) k = 'language';
    else if (/ASSISTANCE|HUONG HO TRO/.test(s) || /^ASSISTANCE|^HUONG HO TRO/.test(h)) k = 'assistance';
    else if (/^(FEEDBACK CHUNG|DANH GIA CHUNG|NHAN XET CHUNG)/.test(h) || /^FEEDBACK/.test(h) && !s) { k = 'behaviour'; chung = true; }
    else if (/^(PRESENTATION|THUYET TRINH)/.test(h) || /^(PRESENTATION|THUYET TRINH)/.test(s)) k = 'presentation';
    else if (/^FEEDBACK/.test(last) && s) { them.push([c, String(sub[c]).trim()]); continue; }   /* cột cô tự thêm, vd "KẾT QUẢ BÀI KIỂM TRA" */
    if (k && col[k] == null) col[k] = c;
    else if (k === 'presentation') them.push([c, '']);   /* hai cột cùng tên: cột sau vẫn lấy, không bỏ chữ của cô */
  }
  /* cột thêm nằm vào mục nhận xét còn trống cột: thái độ, rồi khả năng ngôn ngữ, rồi thuyết trình */
  them.forEach(function (x) { x[2] = ['behaviour', 'language', 'presentation', 'assistance'].filter(function (k2) { return col[k2] == null && !them.some(function (y) { return y[2] === k2; }); })[0] || 'behaviour'; });
  var cot = ['presentation', 'behaviour', 'language', 'assistance'].filter(function (k2) { return col[k2] != null || them.some(function (x) { return x[2] === k2; }); });
  var common = {};
  for (r = 0; r < H; r++) for (c = 0; c < (g[r] || []).length; c++) {
    var v = String(g[r][c] || ''), u = cellU_(v);
    if (/^CLASS\s*:/.test(u)) v.split(/\n/).forEach(function (line) {
      var mm = line.match(/^\s*(CLASS|TIME|DAY|TOPIC|TEACHER)\s*:\s*(.*)$/i); if (mm && mm[2].trim()) common[{ CLASS: 'class', TIME: 'time', DAY: 'day', TOPIC: 'topic', TEACHER: 'teacher' }[mm[1].toUpperCase()]] = mm[2].trim();
    });
    var key = u === 'VOCABULARY' ? 'vocabulary' : u === 'GRAMMAR' ? 'grammar' : u === 'PRESENTATION' ? 'presentation' : '';
    if (key && g[r + 1] && String(g[r + 1][c] || '').trim()) common[key] = String(g[r + 1][c]).trim();
  }
  var students = [], blank = 0, first = H + 1 + (coSub ? 1 : 0), chu = function (v) { v = frac_(v); return /[0-9A-Za-zÀ-ỹ]/.test(v) ? v : ''; };
  for (r = first; r < g.length && blank < 4; r++) {
    var row = g[r] || [], nm = String(row[col.name] || '').replace(/\s+/g, ' ').trim(), nk = String(row[col.nickname] || '').replace(/\s+/g, ' ').trim();
    /* cô chỉ ghi nickname: vẫn nhận bé (web khớp họ tên theo nickname); dòng "VÍ DỤ …" của mẫu thì bỏ */
    if (!nm && nk && !/^V[ÍI] D[ỤU]/i.test(nk.normalize('NFC')) && ['presentation', 'behaviour', 'language', 'assistance'].some(function (k2) { return col[k2] != null && String(row[col[k2]] || '').trim(); })) nm = nk;
    if (!nm || /^(TOTAL|TỔNG)/i.test(nm)) { blank++; continue; }
    blank = 0;
    var st = { name: nm, ws: ws.map(function (cc) { return frac_(row[cc]); }) };
    ['nickname', 'attendance', 'workbook', 'listening', 'kidsaz', 'presentation', 'behaviour', 'language', 'assistance'].forEach(function (k2) { st[k2] = col[k2] != null ? frac_(row[col[k2]]) : ''; });
    them.forEach(function (x) { var v = chu(row[x[0]]); if (v) st[x[2]] = [st[x[2]], (x[1] ? x[1] + ':\n' : '') + v].filter(String).join('\n\n'); });
    var bai = wsc.map(function (cc) { return chu(row[cc]); }).filter(String); if (bai.length) st.workbook = bai.concat(st.workbook || []).join('\n');
    var dt = test.map(function (x) { var v = chu(row[x[0]]); return v && x[1] + ' ' + v; }).filter(Boolean); if (dt.length) st.behaviour = ['Điểm test: ' + dt.join(', ')].concat(st.behaviour || []).join('\n');
    st.name = titleVi_(st.name); st.nickname = tenNk_(st.nickname);
    if (chung) st.chung = true;
    students.push(st);
  }
  return { common: common, students: students, cot: cot };
}

/* file phiếu của lớp trên Drive (folder PHIẾU NHẬN XÉT) → nội dung tab tháng; đọc được cả .xlsx lẫn Google Sheet */
/* Tên tab phiếu các cô đang đặt: "12.2026", "4-5.26", "SMARTKIDS A51 + Tháng 92025", "STARTERS C46 thang 11", "MOVERS B29-THANG 7-8", "FLYERS A21 T11-12", "DECEMBER".
   Trả về [tháng đầu, tháng cuối, năm hoặc 0], hoặc null nếu tên không ghi tháng */
var THANG_EN = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
function tabThang_(name) {
  var u = String(name).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/\s+/g, ' ').trim(), nam = function (y) { return y ? (+y < 100 ? 2000 + +y : +y) : 0; }, m;
  if (!(m = u.match(/^(\d{1,2})(?: ?[-–] ?(\d{1,2}))? ?[.\/] ?(\d{4}|\d{2})$/)) && !(m = u.match(/(?:THANG|\bT) ?(\d{1,2}?)(?: ?[-–] ?(\d{1,2}))? ?[.\/]? ?(20\d\d)?$/))) {
    m = u.match(/^([A-Z]{3,9})\.? ?(20\d\d)?$/); var e = m ? THANG_EN.map(function (x) { return x === m[1] || x.slice(0, 3) === m[1]; }).indexOf(true) + 1 : 0;
    return e ? [e, e, nam(m[2])] : null;
  }
  var a = +m[1], b = m[2] ? +m[2] : a;
  return a >= 1 && a <= 12 && b >= a && b <= 12 ? [a, b, nam(m[3])] : null;
}
/* tab của tháng cần lấy: ưu tiên tab ghi đúng năm. Tab không ghi năm chỉ nhận trong 6 tab có tháng cuối file (mỗi tháng một tab), để không lấy nhầm tháng này của năm trước */
function tabChon_(names, thang) {
  var y = +thang.slice(0, 4), mo = +thang.slice(5, 7), ds = names.map(function (n) { return { n: n, t: tabThang_(n) }; }).filter(function (x) { return x.t; });
  var co = function (x) { return mo >= x.t[0] && mo <= x.t[1]; };
  var dung = ds.filter(function (x) { return x.t[2] === y && co(x); }), gan = ds.slice(-6).filter(function (x) { return !x.t[2] && co(x); });
  return dung.length ? dung[0].n : gan.length ? gan[gan.length - 1].n : '';
}
/* file đặt tên tab theo buổi học ("GRF STATERS B D17-24"), không tab nào ghi tháng: lấy tab cuối */
function tabThat_(names) { return names.filter(function (n) { n = String(n).normalize('NFC'); return !/M[ẪẦA]U/i.test(n) && !/^\s*T[ÊE]N L[ỚO]P/i.test(n); }); }   /* bỏ tab mẫu: "PHIẾU MẪU", "TÊN LỚP + THÁNG" */
function tabCuoi_(names) { return names.some(tabThang_) ? '' : tabThat_(names).pop() || ''; }
/* file có tab ghi tháng nhưng chưa có tab tháng này: cô hay ghi tiếp trong tab tháng trước, hoặc nhân bản tab mà chưa đổi tên.
   Chỉ nhận tab cuối khi file có sửa trong tháng này và tab không cũ hơn tháng trước, để không lấy phiếu của kỳ cũ */
function tabGan_(names, thang, upd) {
  var n = tabThat_(names).pop(), t = n && tabThang_(n); if (!n || Utilities.formatDate(new Date(upd), TZ, 'yyyy-MM') < thang) return '';
  if (!t) return n;
  var y = +thang.slice(0, 4), m = +thang.slice(5, 7), nam = t[2] || (t[1] > m ? y - 1 : y); return nam * 12 + t[1] >= y * 12 + m - 1 && nam * 12 + t[1] <= y * 12 + m ? n : '';
}
/* tab đặt theo khoá: A1, A2, B1… (chữ là khoá trong tên lớp, số là lần test thứ mấy). Một file dùng cho cả cấp độ nên STARTERS B47 chỉ lấy tab B, tab cuối cùng */
function khoaCua_(lop) { return (fbKey_(lop).match(/([A-D])\d+$/) || [])[1] || ''; }
function tabKhoa_(names, lop) { var k = khoaCua_(lop); return k && names.filter(function (n) { var m = String(n).toUpperCase().match(/^\s*([A-D])\s*[-.]?\s*\d\s*$/); return m && m[1] === k; }).pop() || ''; }
/* đọc file phiếu (.xlsx hoặc Google Sheet): chonTab(tên các tab) trả tên tab cần lấy, '' = chỉ lấy tên tab. Trả { ten, grids } */
function docFile_(id, f, chonTab) {
  var grids = {}, ten = [], chon = '', want = function (n) { return n === chon; };
  if (f.getMimeType() === MimeType.GOOGLE_SHEETS) {
    var shs = SpreadsheetApp.openById(id).getSheets(); ten = shs.map(function (sh) { return sh.getName(); }); chon = chonTab(ten);
    shs.forEach(function (sh) { if (want(sh.getName())) grids[sh.getName()] = sh.getRange(1, 1, Math.min(sh.getMaxRows(), 80), Math.min(sh.getMaxColumns(), 20)).getDisplayValues(); });
  } else {
    var files = {}, blob = f.getBlob(); blob.setContentType('application/zip');
    Utilities.unzip(blob).forEach(function (b) { var n = b.getName(); if (/^xl\/(workbook\.xml|sharedStrings\.xml|_rels\/workbook\.xml\.rels|worksheets\/[^\/]+\.xml)$/.test(n)) Object.defineProperty(files, n, { get: function () { return b.getDataAsString('UTF-8'); } }); });   /* chỉ đọc tab cần lấy, file lớp có tới 25 tab */
    (files['xl/workbook.xml'] || '').replace(/<sheet\b[^>]*>/g, function (m) { ten.push(xmlText_((m.match(/name="([^"]*)"/) || [])[1] || '')); });
    chon = chonTab(ten); if (chon) grids = xlsxGrids_(files, want);
  }
  return { ten: ten, grids: grids };
}
/* tab: cô tự chọn tab trong file; cuoi: văn phòng xem phiếu hoặc bấm nút lấy phiếu, được lấy tab cuối khi tên tab không ghi tháng */
function drivePnx_(lop, thang, tab, cuoi, tu) {
  var fb = feedbackMap_(), tim = fbTim_(fb, lop, tu), lops = Object.keys(fb).map(fbTen_).filter(function (n, i, a) { return n && a.indexOf(n) === i; }).sort();
  if (tim.hoi) return { error: 'hoi', url: '', goiY: tim.hoi, khong: tim.khong || '', lops: lops };
  var id = (String(tim.url).match(/[-\w]{25,}/) || [])[0]; if (!id) return null;
  var khac = tim.lop === lop ? '' : tim.lop;   /* đang lấy file của lớp khác, do người dùng chọn */
  var f = DriveApp.getFileById(id), mt = f.getMimeType();
  if (mt === MimeType.SHORTCUT) { id = f.getTargetId(); f = DriveApp.getFileById(id); mt = f.getMimeType(); }
  var upd = f.getLastUpdated().getTime(), ck = 'dpnx3-' + id + '-' + thang + '-' + upd + (tab ? '-' + fbKey_(tab) : '') + (cuoi ? '-c' + khoaCua_(khac || lop) : '') + (khac ? '-' + fbKey_(khac) : ''), cache = CacheService.getScriptCache(), hit = cache.get(ck);
  if (hit) { hit = JSON.parse(hit); hit.lops = lops; return hit; }
  var chon = '', doan = false, lech = false;
  var o = docFile_(id, f, function (ten) { chon = ten.indexOf(tab) >= 0 ? tab : tabChon_(ten, thang); if (!chon && cuoi) chon = tabKhoa_(ten, khac || lop); if (!chon && cuoi) { chon = tabCuoi_(ten); doan = !!chon; } if (!chon && cuoi) { chon = tabGan_(ten, thang, upd); lech = !!chon; } return chon; }), grids = o.grids, ten = o.ten;
  var names = Object.keys(grids), p = names.length ? parsePnxGrid_(grids[names[0]]) : null;
  var out = { url: f.getUrl(), own: tim.own, khac: khac, file: f.getName(), tab: names[0] || '', tabs: ten, doan: doan, lech: lech, cot: p ? p.cot : [], updated: upd, common: p ? p.common : {}, students: p ? p.students : [] };
  try { cache.put(ck, JSON.stringify(out), 1800); } catch (e) {}
  out.lops = lops; return out;
}

/* ===== Phiếu đã gửi các tháng cũ (cột "Đã gửi" ở trang Phiếu nhận xét của Văn phòng, Dashboard) =====
   Lấy từ các tab trong file phiếu của từng lớp trên Drive. Đọc tên tab hơn 80 file mất vài phút nên mỗi lần gọi đọc tiếp khoảng 20 giây rồi nhớ ở tab "Phiếu cũ trên Drive"
   của file báo cáo; lần sau chỉ đọc lại file có sửa. Chỉ nhớ tên file và tên tab, không chép nội dung phiếu */
var PNC_TAB = 'Phiếu cũ trên Drive', PNC_HEAD = ['Mã file', 'Sửa lúc', 'Các tab'];
/* [{ id, ten, sua, gv }]: gv = tên folder con chứa file ("MS LAN") */
function pncFiles_() {
  var cache = CacheService.getScriptCache(), hit = cache.get('pncfiles'); if (hit) return JSON.parse(hit);
  var ds = [];
  (function walk(f, gv, depth) {
    var it = f.getFiles();
    while (it.hasNext()) { var x = it.next(); if (/spreadsheet|excel|sheet/i.test(x.getMimeType())) ds.push({ id: x.getId(), ten: x.getName(), sua: x.getLastUpdated().getTime(), gv: gv }); }
    if (depth < 4) { var sub = f.getFolders(); while (sub.hasNext()) { var s = sub.next(); walk(s, gv || s.getName().trim(), depth + 1); } }
  })(DriveApp.getFolderById(FEEDBACK_FOLDER), '', 0);
  try { cache.put('pncfiles', JSON.stringify(ds), 1800); } catch (e) {}
  return ds;
}
/* tháng ghi trong tên tab, thêm các kiểu đặt tên cũ: "MOVERS A19 - JUNE (1)", "T11. TINYKIDS A3", "26.10" (ngày.tháng), "4.2.26" (ngày.tháng.năm), "11" */
function pncThang_(name) {
  var u = String(name).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/\s+/g, ' ').trim(), m, t = tabThang_(name), mot = function (a, y) { return a >= 1 && a <= 12 ? [a, a, y || 0] : null; };
  if (t && !(t[2] && t[2] < 2020)) return t;
  if ((m = u.match(/^\d{1,2}[.\/](\d{1,2})(?:[.\/](\d{2}))?$/))) return mot(+m[1], m[2] ? 2000 + +m[2] : 0);
  if ((m = u.match(/^T? ?(\d{1,2})(?:$|\. ?[A-Z])/))) return mot(+m[1]);
  m = u.match(/[-–] ?([A-Z]{3,9}) ?(?:\(\d+\))?$/); return m ? mot(THANG_EN.indexOf(m[1]) + 1) : null;
}
/* tháng của từng tab, 'yyyy-mm' hoặc ''. Tab không ghi năm: các tab xếp từ cũ tới mới, nên đi ngược từ tab cuối (không muộn hơn lần sửa file gần nhất).
   Tab cuối cũ hơn lần sửa file quá 2 tháng (file lớp cũ vừa được đổi tên, chép lại) thì không chắc năm nào: để trống, không đoán */
function pncNam_(tabs, sua) {
  var p = Utilities.formatDate(new Date(sua), TZ, 'yyyy-MM').split('-'), y = +p[0], mo = +p[1] + 1, dau = true, chac = true;   /* +1: cô hay tạo sẵn tab của tháng sau */
  return tabs.map(function (n) { return pncThang_(n); }).reverse().map(function (t) {
    if (!t) return ''; var m = t[1];
    if (t[2]) { y = t[2]; chac = true; } else if (m > mo && (dau || m - mo > 2)) y--;   /* chỉ hơn 1, 2 tháng: hai tab để lộn thứ tự, vẫn cùng năm */
    if (dau && !t[2]) chac = p[0] * 12 + +p[1] - (y * 12 + m) <= 2;
    mo = m; dau = false; return chac ? y + '-' + ('0' + m).slice(-2) : '';
  }).reverse();
}
/* tên lớp lúc viết tab đó: cấp độ và chữ khoá lấy ở tên tab, số lớp lấy ở tên file ("MOVERS A41" trong file "MOVERS B41"). Tab không ghi cấp độ thì theo tên file */
function pncLop_(tab, file) {
  var doc = function (s) {
    var m = String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/STATER/g, 'STARTER').replace(/T[IY]N[IY]/g, 'TINY')
      .match(/(GRF)?[\s-]*(PRE[\s-]*STARTER|STARTER|MOVER|FLYER|KET|PET|FCE|CAE|TINY ?KID|SMART ?KID|SUPER ?KID)S?[\s-]*(?:([A-D])(?!\d+ ?- ?\d)[\s-]*(\d+)?)?(?![A-Z])/);
    if (!m) return null; var c = m[2].replace(/PRE[\s-]*/, 'PRE ').replace(/ KID/, 'KID'); return { cap: (m[1] ? 'GRF ' : '') + c + (/(ER|KID)$/.test(c) ? 'S' : ''), khoa: m[3] || '', so: m[4] || '' };
  }, f = doc(file), t = doc(tab), ten; if (!f) return '';   /* file không phải phiếu của lớp */
  if (!f.so) f.so = (String(file).replace(/\.xlsx?$/i, '').match(/(\d+)\s*$/) || [])[1] || t && t.so || '';
  ten = f.khoa && f.so ? f.cap + ' ' + f.khoa + f.so : String(file).replace(/\.xlsx?$/i, '').trim();
  return t && t.khoa && f.so ? t.cap + ' ' + t.khoa + f.so : ten;
}
function pncTen_(gv, gvs) {   /* "MS LAN" → "Ms. Lan" */
  var k = vnKey_(gv); return gvs.filter(function (g) { return vnKey_(FB_GV[g] || g) === k; })[0] || String(gv || '').replace(/^MS\.? */i, 'Ms. ');
}
function pnxCu_(d) {
  var err = pnxStaff_(d); if (err) return { ok: false, error: err };
  var t0 = Date.now(), files = pncFiles_(), ss = pnxBook_(), sh = ss.getSheetByName(PNC_TAB), co = {}, con = 0, lock = LockService.getScriptLock(), ghi = [];
  if (!sh) { sh = ss.insertSheet(PNC_TAB); sh.getRange(1, 1, sh.getMaxRows(), PNC_HEAD.length).setNumberFormat('@'); sh.getRange(1, 1, 1, PNC_HEAD.length).setValues([PNC_HEAD]).setFontWeight('bold').setBackground('#fff3c4'); sh.setFrozenRows(1); }
  ddRows_(sh, PNC_HEAD).forEach(function (r) { try { co[r[0]] = { sua: +r[1], tabs: JSON.parse(r[2]) }; } catch (e) {} });
  files.forEach(function (f) {
    if (co[f.id] && co[f.id].sua === f.sua) return; if (Date.now() - t0 > 20000) { con++; return; }
    var tabs = []; try { tabs = docFile_(f.id, DriveApp.getFileById(f.id), function () { return ''; }).ten; } catch (e) {}
    co[f.id] = { sua: f.sua, tabs: tabs }; ghi.push(f.id);
  });
  if (ghi.length && lock.tryLock(10000)) try {
    var cu = ddRows_(sh, PNC_HEAD), moi = files.filter(function (f) { return co[f.id]; }).map(function (f) { return [f.id, String(co[f.id].sua), JSON.stringify(co[f.id].tabs)]; });
    if (cu.length) sh.getRange(2, 1, cu.length, PNC_HEAD.length).clearContent();
    if (moi.length) sh.getRange(2, 1, moi.length, PNC_HEAD.length).setNumberFormat('@').setValues(moi);
  } finally { lock.releaseLock(); }
  /* phiếu đã theo dõi trên web (báo cáo) thì không lặp lại tab Drive của tháng đó; phiếu tháng này chỉ tính lớp đã test xong và không còn nợ */
  var rows = pnxAll_(), th = pnxThieuCo_(), nay = ymd_(new Date()).slice(0, 7), bo = {}, xongT = {}, gvs = lichGvs_().map(function (g) { return g.web; }), out = [];
  rows.forEach(function (x) { [x.last, x.done].forEach(function (s) { bo[fbKey_(x.lop) + '|' + String(s).slice(0, 7)] = 1; }); });
  classList_(45).classes.forEach(function (c) {
    pnxNo_(c, rows, th).forEach(function (s) { bo[fbKey_(c.lop) + '|' + s.slice(0, 7)] = 1; });
    pnxNgay_(c).forEach(function (s) { if (s.slice(0, 7) === nay) xongT[fbKey_(c.lop)] = 1; });
  });
  files.forEach(function (f) {
    var c = co[f.id]; if (!c) return; var ts = pncNam_(c.tabs, f.sua), gv = pncTen_(f.gv, gvs);
    c.tabs.forEach(function (n, i) {
      if (!tabThat_([n]).length || /^((SHEET|TRANG T[IÍ]NH) ?\d*|GRAMMAR.*)$/i.test(String(n).normalize('NFC').trim())) return;
      var lop = pncLop_(n, f.ten), t = ts[i], k = fbKey_(lop); if (!lop || t > nay || t && bo[k + '|' + t] || t === nay && !xongT[k]) return;
      out.push({ lop: lop, gv: gv, thang: t, fid: f.id, tab: n });
    });
  });
  /* cùng một tab nằm ở hai file (file chép lại): giữ một, ưu tiên bản biết tháng */
  var thay = {}; out = out.sort(function (a, b) { return a.thang < b.thang ? 1 : a.thang > b.thang ? -1 : a.lop < b.lop ? -1 : a.lop > b.lop ? 1 : 0; }).filter(function (x) {
    var ten = x.lop + '|' + vnKey_(x.tab), k = ten + (pncThang_(x.tab) && !/[A-Z]{3}/.test(vnKey_(x.tab)) ? '|' + x.thang : ''); if (thay[k]) return false; return thay[k] = true;
  });
  var tu = addDays_(ymd_(new Date()), -60);
  return { ok: true, con: con, cu: out, da: rows.filter(function (x) { return x.xn && x.daIn && x.daIn.slice(0, 10) < tu; }) };
}
/* mở một phiếu cũ (chỉ Văn phòng, Tổng): đọc đúng tab đó, không trộn với danh sách lớp hiện tại, không lưu gì */
function pnxCuMo_(d) {
  var err = pnxStaff_(d); if (err) return { ok: false, error: err };
  var f = pncFiles_().filter(function (x) { return x.id === d.fid; })[0], tab = String(d.tab || '').slice(0, 100); if (!f) return { ok: false, error: 'Không thấy file phiếu này trên Drive.' };
  var g = docFile_(f.id, DriveApp.getFileById(f.id), function (ten) { return ten.indexOf(tab) >= 0 ? tab : ''; }).grids[tab], p = g ? parsePnxGrid_(g) : null;
  return { ok: true, cu: true, common: p ? p.common : {}, students: p ? p.students : [] };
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
  if (d.dt || d.pin != null && d.pin !== '') { var e2 = dtKhoa_(d); if (e2) return e2; admin = true; }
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
  var vgk = {}; try { vgk = vgkMap_(); } catch (e) {}
  var out = { ok: true, v: 10, vd: 1, cl: 1, vgk: vgk, xoa: 1, bt: btMap_(), role: role, fin: admin, hs: hs, lop: lop, ct: ct, gv: gvs, vp: vp };
  if (admin) {
    var from = new Date(); from.setMonth(from.getMonth() - 13); from = Utilities.formatDate(from, TZ, 'yyyy-MM');
    /* Chấm công giáo viên: CHAM_CONG_LOG (13 tháng gần nhất) */
    out.cc = rowsOf_(ss, 'CHAM_CONG_LOG', 14, 2).map(function (r) {
      return { t: r[0], ngay: dmy_(r[1]), ca: r[2], lop: r[3], cd: r[4], buoi: r[5], gv: r[6], ss: +r[7] || 0, vang: +r[8] || 0,
        bonus: money_(r[9]), ct: money_(r[10]), ta: r[12], note: r[13] };
    }).filter(function (x) { return x.ngay && x.ngay.slice(0, 7) >= from; });
    /* Thu: KHOAN THU A–G; Chi: KHOAN CHI A–G, có nhóm */
    var thu = rowsOf_(ss, 'KHOAN THU', 7, 2).map(function (r) { return { ngay: dmy_(r[0]), nguoi: r[1], id: r[2], nd: r[3], phai: money_(r[4]), da: money_(r[5]), hd: r[6] }; }).filter(function (x) { return x.ngay; });
    var chi = rowsOf_(ss, CHI_TAB, 7, 2).map(chiRow_).filter(function (x) { return x.ngay; });
    var mon = {};
    thu.forEach(function (x) { var m = mon[x.ngay.slice(0, 7)] || (mon[x.ngay.slice(0, 7)] = { thu: 0, chi: 0 }); m.thu += x.da; });
    chi.forEach(function (x) { var m = mon[x.ngay.slice(0, 7)] || (mon[x.ngay.slice(0, 7)] = { thu: 0, chi: 0 }); m.chi += x.tien; if (x.nhom === 'Ứng lợi nhuận') m.rut = (m.rut || 0) + x.tien; });
    out.thang = mon;
    out.thu = thu.filter(function (x) { return x.ngay.slice(0, 7) >= tuThang_(); });
    out.chi = chi.filter(function (x) { return x.ngay.slice(0, 7) >= tuThang_(); });
  }
  return out;
}

/* ===== 💸 Thu - Chi (Dashboard, Office): đọc và ghi tab KHOAN CHI, KHOAN THU =====
   A–E giữ đúng như file đang dùng (ngày, nội dung, số tiền, người nhận, ghi chú); thêm F = nhóm, G = người nhập cho khoản ghi trên web.
   H–J của tab có bảng lương tạm nên không bao giờ xoá cả dòng, chỉ xoá trắng A–G.
   Khoản cũ chưa có nhóm thì tự xếp theo nội dung. Nhóm có kin = 1 (lương, ứng lợi nhuận) chỉ trả về khi đúng mã Doanh thu.
   Số tiền chi chỉ trả về cho tài khoản Tổng; Văn phòng thì mỗi khoản chỉ có thieu = 1 khi chưa ghi tiền, kèm tổng chi mỗi tháng không gồm lương (chiTong). Khoản thu có số tiền ở cả hai nơi. */
var CHI_TAB = 'KHOAN CHI', CHI_LOG = '💸 Nhật ký chi phí', CHI_LUONG = 'Lương, thưởng', CHI_VON = 'Ứng lợi nhuận', CHI_KHAC = 'Khác';
var CHI_NHOM = [
  { ten: CHI_LUONG, ic: '👛', kin: 1, re: '^luong\\b|\\bluong (thang|thoi gian|co|gv|giao vien|nhan vien|nv|ta|ms)\\b|\\btien luong\\b|\\b(tien|phi) thuong\\b|^thuong\\b|\\bthuong (tet|le|gv|giao vien|nhan vien)\\b' },
  { ten: CHI_VON, ic: '🏦', kin: 1, re: 'loi nhuan|rut von|ung von' },
  { ten: 'Hoàn học phí', ic: '↩️', re: 'hoan (tra )?hoc phi|hoan phi thi|thoi tien' },
  { ten: 'BHXH, thuế, dịch vụ', ic: '🧾', re: 'bhxh|bao hiem|\\bthue\\b|ke toan|chu k[iy] so|dich vu|con dau|ngan hang|bao cao|suc khoe|nvsp|tap huan' },
  { ten: 'Phần mềm, quảng cáo', ic: '📣', re: 'zalo|canva|google|\\bfb\\b|facebook|phan mem|excel|tai khoan|tienganh|prepare|kids a-z|content|to roi|bang hieu|quang cao|hashtag|gia han' },
  { ten: 'Học sinh, sự kiện', ic: '🎁', re: '\\bqua\\b|nuoc uong|nuoc hoc sinh|nuoc loc|mua nuoc|do choi|\\bbanh\\b|bong bong|noel|trung thu|halloween|trang tri|decal|backdrop|\\bhbd\\b|\\bly (nhua|nuoc)|^coc |binh nuoc|gau bong|\\bchao\\b|the +hoc sinh|in bang|dong phuc|tien ao|ao thun|tu thien|\\brcv\\b|cau lac bo|sticker|capybara' },
  { ten: 'Sách, tài liệu, photo', ic: '📚', re: 'sach|tai lieu|photo|fahasa|phonics|scan' },
  { ten: 'Mặt bằng, điện nước', ic: '🏠', re: 'tien nha|\\bdien\\b|tien nuoc|\\brac\\b|\\bmang\\b|internet|bao ve|\\bsim\\b|cuoc|ve sinh|lau san' },
  { ten: 'Văn phòng phẩm, thiết bị', ic: '🖨', re: 'giay|\\bmuc\\b|\\bbut\\b|\\bviet\\b|nam cham|van phong pham|hdmi|\\bmay (in|tinh|lanh)|\\bmic|\\bke\\b|tien ban\\b|khoa\\b|\\bsac\\b|tivi|\\bcam\\b|\\bpin\\b|lap dat|do dung|\\bkhan\\b|bi thu|hop luu tru|got but|dau doc|\\bsua\\b' },
  { ten: CHI_KHAC, ic: '📦', re: '' }];
function chiFold_(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/\s+/g, ' ').trim(); }
/* họ viết đủ dấu, để "ĐỒ dùng", "PHẦN mềm", "HỖ trợ" không bị nhầm là họ Đỗ, Phan, Hồ */
var CHI_HO = ' nguyễn trần lê phạm hoàng huỳnh phan vũ võ đặng bùi đỗ hồ ngô dương lý văn mai đàm đinh trịnh trương cao lưu tạ châu hà lâm tô kiều thái lương quách đoàn tống lục la nghiêm hứa triệu ';
/* file ghi lương nhiều tháng chỉ bằng họ tên người nhận: "Nguyễn Thị A" */
function chiTenNguoi_(nd) {
  var s = String(nd || '').normalize('NFC').replace(/\s+/g, ' ').trim(), w = s.split(' '), ho = w[0].toLowerCase(), khongDau = !/đ/i.test(s) && s.normalize('NFD') === s;
  return w.length >= 3 && w.length <= 5 && /^[^\d()\/,.+-]+$/.test(s) && (khongDau ? chiFold_(CHI_HO) : CHI_HO.trim()).split(' ').indexOf(ho) >= 0 && w.every(function (x) { return x.charAt(0) !== x.charAt(0).toLowerCase(); });
}
function chiNhom_(nd, nguoi, note, luu) {
  luu = String(luu || '').trim(); if (CHI_NHOM.some(function (n) { return n.ten === luu; })) return luu;
  var hop = function (n, s) { return n.re && new RegExp(n.re).test(chiFold_(s)); }, L = CHI_NHOM[0], i;
  if (hop(L, nd) || hop(L, nguoi) || hop(L, note)) return CHI_LUONG;
  if (chiTenNguoi_(nd) && !/van phong pham/.test(chiFold_(nd))) return CHI_LUONG;
  for (i = 1; i < CHI_NHOM.length; i++) if (hop(CHI_NHOM[i], nd)) return CHI_NHOM[i].ten;
  if (!String(nd || '').trim()) for (i = 1; i < CHI_NHOM.length; i++) if (hop(CHI_NHOM[i], chiFold_(note).replace(/tai khoan (ms|co) \S+|(cong ty|cty) giao duc \S+ chuyen tien/g, ''))) return CHI_NHOM[i].ten;
  return CHI_KHAC;
}
function chiKin_(ten) { return CHI_NHOM.some(function (n) { return n.ten === ten && n.kin; }); }
function chiRow_(r, i) { return { row: i + 2, ngay: dmy_(r[0].replace(/\/+/g, '/')), nd: r[1].trim(), tien: money_(r[2]), nguoi: r[3].trim(), note: r[4].trim(), nhom: chiNhom_(r[1], r[3], r[4], r[5]), nhap: r[6].trim() }; }
/* tháng đầu tiên gửi kèm từng khoản thu, chi: từ tháng 1 năm trước, để xem lại và so sánh hai năm */
function tuThang_() { return (+Utilities.formatDate(new Date(), TZ, 'yyyy') - 1) + '-01'; }
/* { role, fin } hoặc { loi: câu trả lời } */
function chiQuyen_(d) {
  var err = thuStaff_(d); if (err) return { loi: { ok: false, error: err } };
  if (!d.dt && (d.pin == null || d.pin === '')) return { fin: false };
  var e2 = dtKhoa_(d); return e2 ? { loi: e2 } : { fin: true };
}
function chiDoc_(ss, fin, role) {
  var from = tuThang_(), nay = ymd_(new Date());
  var tat = rowsOf_(ss, CHI_TAB, 7, 2).map(chiRow_), A = tat.filter(function (x) { return (x.ngay || x.nd || x.tien) && (fin || !chiKin_(x.nhom)); });
  /* chiTong: tổng chi mỗi tháng cho Văn phòng, KHÔNG gồm lương và ứng lợi nhuận; phải tính trước khi bỏ số tiền từng khoản (cô dặn 1/1/2027) */
  var chiTong; if (role !== 'admin') { chiTong = {}; A.forEach(function (x) { var m = x.ngay.slice(0, 7); if (!chiKin_(x.nhom) && x.tien && m >= from && x.ngay <= nay) chiTong[m] = (chiTong[m] || 0) + x.tien; }); }
  if (role !== 'admin') A.forEach(function (x) { x.thieu = x.tien ? 0 : 1; delete x.tien; });
  return { ok: true, role: role, fin: fin, nay: nay, tu: from, chiTong: chiTong, ds: A.filter(function (x) { return x.ngay.slice(0, 7) >= from && x.ngay <= nay; }),
    sai: A.filter(function (x) { return !x.ngay || x.ngay < '2025-01-01' || x.ngay > nay; }), nhom: CHI_NHOM.filter(function (n) { return fin || !n.kin; }), be: 1, suaHp: 1, thu: thuDs_(ss, from, nay), thuNhom: THU_NHOM, luong: role === 'admin' && !fin ? luongGop_(tat, from, nay) : undefined, luongTong: role === 'admin' && !fin ? luongTong_(tat, from, nay) : undefined, luongLoi: role === 'admin' && PropertiesService.getScriptProperties().getProperty('LUONG_LOI') || undefined,
    vp: rowsOf_(ss, 'SETTING', 10, 2).map(function (r) { return r[9].trim(); }).filter(Boolean) };
}
/* lương, thưởng cho sổ Thu - Chi của Dashboard khi chưa nhập mã: mỗi đợt trả gộp thành một dòng, không có tên người và không có số tiền (cô dặn ẩn).
   Tên tháng lấy từ nội dung ("LUONG THANG 3"); không ghi thì trả từ ngày 1 đến 15 là lương của tháng trước. */
function luongGop_(rows, from, nay) {
  var g = {}; rows.forEach(function (x) {
    if (x.nhom !== CHI_LUONG || !x.tien || x.ngay.slice(0, 7) < from || x.ngay > nay) return;
    var s = chiFold_([x.nd, x.nguoi, x.note].join(' ')), t = s.match(/\bluong thang (1[0-2]|[1-9])\b/), m = +x.ngay.slice(5, 7);
    if (t) m = +t[1]; else if (+x.ngay.slice(8) <= 15) m = m === 1 ? 12 : m - 1;
    var ten = /\bthuong\b/.test(s) && !t && !chiTenNguoi_(x.nd) ? 'Tiền thưởng' : 'Lương tháng ' + m, k = x.ngay + ten;
    (g[k] = g[k] || { ngay: x.ngay, nd: ten, n: 0, nhom: CHI_LUONG }).n++;
  });
  return Object.keys(g).map(function (k) { return g[k]; });
}
/* tổng lương, thưởng mỗi tháng { '2026-12': số tiền }, để ô Tổng chi của Admin, Quản lý gồm cả lương; danh sách vẫn ẩn số tiền (cô dặn 31/12/2026) */
function luongTong_(rows, from, nay) {
  var g = {}; rows.forEach(function (x) { var m = x.ngay.slice(0, 7); if (x.nhom === CHI_LUONG && x.tien && m >= from && x.ngay <= nay) g[m] = (g[m] || 0) + x.tien; }); return g;
}
function chi_(d) { var q = chiQuyen_(d); if (q.loi) return q.loi; return chiDoc_(SpreadsheetApp.openById(DSHS_ID), q.fin, CENTER_ROLES[clean_(d.gv, 60)]); }
/* viec: them | sua | xoa. Sửa, xoá: dòng phải còn đúng như lúc người dùng nhìn thấy (d.cu), không thì không ghi */
function chiSave_(d) {
  var q = chiQuyen_(d); if (q.loi) return q.loi;
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.openById(DSHS_ID), sh = ss.getSheetByName(CHI_TAB); if (!sh) return { ok: false, error: 'Không thấy tab ' + CHI_TAB + '.' };
    var ng = nguoiSua_(d, ss); if (ng.error) return { ok: false, error: ng.error };
    var viec = d.viec, rows = rowsOf_(ss, CHI_TAB, 7, 2), cu = null, m = d.moi || {}, at, role = CENTER_ROLES[clean_(d.gv, 60)], du = role === 'admin';
    if (viec === 'sua' || viec === 'xoa') {
      var c = d.cu || {}, r = rows[Math.floor(+d.row || 0) - 2]; cu = r && chiRow_(r, +d.row - 2); at = +d.row;
      if (!cu || cu.ngay !== c.ngay || cu.nd !== c.nd || (du && c.tien != null && cu.tien !== c.tien) || cu.nguoi !== c.nguoi || cu.note !== c.note || (!q.fin && chiKin_(cu.nhom))) return { ok: false, error: 'Khoản này vừa thay đổi trong file. Tải lại mục Chi phí rồi thử lại nhé.' };
    } else if (viec !== 'them') return { ok: false, error: 'Không rõ việc cần làm.' };
    if (viec !== 'xoa') {
      var ngay = day_(m.ngay), tien = cu && !m.tien && (!du || (d.cu || {}).tien == null) ? cu.tien : amount_(m.tien), nd = clean_(m.nd, 160).trim(), nguoi = clean_(m.nguoi, 80).trim(), note = clean_(m.note, 200).trim(), nhom = CHI_NHOM.filter(function (n) { return n.ten === m.nhom && (q.fin || !n.kin); })[0];
      if (!ngay || m.ngay < '2025-01-01' || m.ngay > ymd_(new Date())) return { ok: false, error: 'Ngày chi chưa đúng.' };
      if (!(tien > 0)) return { ok: false, error: 'Số tiền chưa đúng.' };
      if (!nd) return { ok: false, error: 'Chưa ghi nội dung chi.' };
      if (!nhom) return { ok: false, error: 'Chưa chọn nhóm chi.' };
      if (viec === 'them') {
        if (!d.force && rows.some(function (r, i) { var x = chiRow_(r, i); return x.ngay === m.ngay && x.tien === tien && chiFold_(x.nd) === chiFold_(nd) && (q.fin || !chiKin_(x.nhom)); })) return { ok: false, ask: 'Ngày này đã có khoản "' + nd + '" ' + vnd_(tien) + ' rồi. Vẫn ghi thêm?' };
        at = lastFilled_(rows, [0, 1, 2, 3, 4, 5, 6]) + 1; if (at > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 100);
        if (at > 2) sh.getRange(at - 1, 1, 1, 7).copyTo(sh.getRange(at, 1, 1, 7), SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
      }
      if (!sh.getRange(1, 6).getDisplayValue()) sh.getRange(1, 6, 1, 2).setValues([['Nhóm', 'Người nhập']]);
      sh.getRange(at, 1).setNumberFormat('d/m/yyyy'); sh.getRange(at, 3).setNumberFormat('#,##0 "đ"');
      sh.getRange(at, 1, 1, 7).setValues([[ngay, nd, tien, nguoi, note, nhom.ten, viec === 'them' ? ng.ten : cu.nhap || ng.ten]]);
    } else sh.getRange(at, 1, 1, 7).clearContent();
    chiLog_(d, ng.ten, { them: 'Thêm', sua: 'Sửa', xoa: 'Xoá' }[viec], at, cu, viec === 'xoa' ? null : { ngay: m.ngay, nd: nd, tien: tien, nguoi: nguoi, note: note, nhom: nhom.ten });
    SpreadsheetApp.flush(); return chiDoc_(ss, q.fin, role);
  } finally { lock.releaseLock(); }
}

function chiLog_(d, ten, viec, at, truoc, sau) {
  var act = SpreadsheetApp.getActiveSpreadsheet(), log = act.getSheetByName(CHI_LOG), tom = function (x) { return x ? [x.ngay.split('-').reverse().join('/'), x.nd, vnd_(x.tien), x.nguoi, x.note, x.nhom].filter(Boolean).join(' · ') : ''; };
  if (!log) { log = act.insertSheet(CHI_LOG, act.getNumSheets()); log.getRange(1, 1, 1, 7).setValues([['Lúc', 'Tài khoản', 'Người', 'Việc', 'Dòng KHOAN CHI', 'Trước', 'Sau']]).setFontWeight('bold').setBackground('#FFDF5A'); log.setFrozenRows(1); }
  log.appendRow([Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), clean_(d.gv, 60), ten, viec, at, tom(truoc), tom(sau)]);
}

/* Khoản thu trong mục Thu - Chi: học phí (ghi ở Thu Học Phí, ở đây chỉ xem) và khoản thu khác.
   Khoản thu khác nằm chung tab KHOAN THU: cột C = nội dung, cột D = 'Thu khác: ' + nhóm, cột H = cách nhận và ghi chú; chỉ những dòng này sửa, xoá được trên web.
   Cột D không trùng mã lớp nào nên không cộng vào "Đã thu" của bé, nhưng vẫn tính vào Doanh thu. */
var THU_NHOM = [{ ten: 'Sách, học liệu', ic: '📚' }, { ten: 'Đồng phục', ic: '👕' }, { ten: 'Lệ phí thi', ic: '🏅' }, { ten: 'Sự kiện, dã ngoại', ic: '🎈' }, { ten: 'Khác', ic: '🪙' }], THU_KHAC = 'Thu khác: ';
/* tìm dòng trống kế tiếp không tính cột ngày: lần ghi bị lỗi trước đây có thể để lại dòng chỉ có ngày, ghi đè lên là hết */
var THU_COT = [1, 2, 3, 4, 5, 6, 7];
/* cột C, D của KHOAN THU chỉ cho chọn tên bé, mã lớp có sẵn; khoản thu khác không có trong đó nên phải bỏ ràng buộc trước khi ghi */
function thuMoO_(sh, at, n) { sh.getRange(at, 3, n, 2).clearDataValidations(); }
function thuRow_(r, i) {
  var lop = r[3].trim(), khac = lop.indexOf(THU_KHAC) === 0, o = { row: i + 2, ngay: dmy_(r[0]), nd: r[2].trim(), tien: money_(r[5]), nguoi: r[1].trim(), hd: r[6].trim(), nhom: khac ? lop.slice(THU_KHAC.length) : 'Học phí' };
  if (khac) { o.khac = 1; o.note = r[7].trim(); } else o.lop = dsLop_(lop);
  return o;
}
/* địa chỉ của khoản học phí: cột H của KHOAN THU; để trống hoặc là ghi chú ("CỌC LỚP …") thì lấy địa chỉ của bé trong DS HS */
function laDc_(s) { return /\d\s*\/\s*\d|\b(phuong|duong|khu|hem|chung cu|kdc|kp|so nha|phu loi|phu hoa|thu dau|tp ?hcm|hcm|tdm)\b/.test(chiFold_(s)); }
function dcMap_(ss) { var m = {}; rowsOf_(ss, 'DS HS', 22, 2).forEach(function (r) { var d = r[21].trim(); if (laDc_(d)) m[r[2].trim()] = d; }); return m; }
function dcThu_(h, ten, map) { h = String(h || '').split('(thu theo tháng)').join('').trim(); return laDc_(h) ? { dc: h, note: '' } : { dc: map[ten] || '', note: h }; }
function thuDs_(ss, from, nay) {
  var map = dcMap_(ss);
  var rows = thuRows_(ss), sh = ss.getSheetByName('KHOAN THU'), wc = rows.length ? thuWho_(sh, false) : 0, who = wc ? sh.getRange(2, wc, rows.length, 1).getDisplayValues() : [], cc = rows.length ? thuCot_(sh, THU_CACH, false) : 0, cach = cc ? sh.getRange(2, cc, rows.length, 1).getDisplayValues() : [];
  return rows.map(function (r, i) { var x = thuRow_(r, i); x.nhap = who[i] ? who[i][0].trim() : ''; if (!x.khac) { var c = dcThu_(r[7], x.nd, map); x.dc = c.dc; x.note = c.note; x.cach = cach[i] ? cach[i][0].trim() : ''; } return x; }).filter(function (x) { return x.ngay.slice(0, 7) >= from && x.ngay <= nay && (x.nd || x.tien); });
}
/* viec: them | sua | xoa, chỉ cho khoản thu khác; dòng phải còn đúng như lúc người dùng nhìn thấy (d.cu) */
function thuSave_(d) {
  var q = chiQuyen_(d); if (q.loi) return q.loi;
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.openById(DSHS_ID), sh = ss.getSheetByName('KHOAN THU'); if (!sh) return { ok: false, error: 'Không thấy tab KHOAN THU.' };
    var ng = nguoiSua_(d, ss); if (ng.error) return { ok: false, error: ng.error };
    var viec = d.viec, rows = thuRows_(ss), cu = null, m = d.moi || {}, at, sau = null;
    if (viec === 'sua' || viec === 'xoa') {
      var c = d.cu || {}, r = rows[Math.floor(+d.row || 0) - 2]; cu = r && thuRow_(r, +d.row - 2); at = +d.row;
      if (!cu || ['ngay', 'nd', 'tien', 'nguoi', 'hd'].concat(cu.khac ? ['note'] : []).some(function (k) { return cu[k] !== c[k]; })) return { ok: false, error: 'Khoản này vừa thay đổi trong file. Tải lại mục Thu - Chi rồi thử lại nhé.' };
    } else if (viec !== 'them') return { ok: false, error: 'Không rõ việc cần làm.' };
    if (cu && !cu.khac) return thuHpSua_(d, q, ss, sh, rows, cu, ng.ten);
    if (viec !== 'xoa') {
      var ngay = day_(m.ngay), tien = amount_(m.tien), nd = clean_(m.nd, 160).trim(), nguoi = clean_(m.nguoi, 80).trim(), note = clean_(m.note, 200).trim(), hd = String(m.hd == null ? '' : m.hd).trim(), nhom = THU_NHOM.filter(function (n) { return n.ten === m.nhom; })[0];
      if (!ngay || m.ngay < '2025-01-01' || m.ngay > ymd_(new Date())) return { ok: false, error: 'Ngày thu chưa đúng.' };
      if (!(tien > 0)) return { ok: false, error: 'Số tiền chưa đúng.' };
      if (!nd) return { ok: false, error: 'Chưa ghi nội dung thu.' };
      if (!nhom) return { ok: false, error: 'Chưa chọn nhóm thu.' };
      if (hd && !/^\d{1,6}$/.test(hd)) return { ok: false, error: 'Số hoá đơn chỉ gồm chữ số.' };
      if (!d.force) {
        var hoi = [];
        if (viec === 'them' && rows.some(function (r, i) { var x = thuRow_(r, i); return x.khac && x.ngay === m.ngay && x.tien === tien && chiFold_(x.nd) === chiFold_(nd); })) hoi.push('Ngày này đã có khoản "' + nd + '" ' + vnd_(tien) + ' rồi.');
        if (hd && rows.some(function (r, i) { return r[6].trim() === hd && i + 2 !== at; }) && !(cu && cu.hd === hd)) hoi.push('Số HĐ ' + hd + ' đã dùng rồi.');
        if (hoi.length) return { ok: false, ask: hoi.join(' ') + ' Vẫn ghi?' };
      }
      if (viec === 'them') {
        at = lastFilled_(rows, THU_COT) + 1; if (at > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), 100);
        if (at > 2) sh.getRange(at - 1, 1, 1, 8).copyTo(sh.getRange(at, 1, 1, 8), SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
      }
      thuMoO_(sh, at, 1);
      sh.getRange(at, 1, 1, 8).setValues([[ngay, nguoi, nd, THU_KHAC + nhom.ten, tien, tien, hd ? +hd : '', note]]);
      if (viec === 'them') sh.getRange(at, thuWho_(sh, true)).setValue(ng.ten);
      sau = { ngay: m.ngay, nd: nd, tien: tien, nguoi: nguoi, note: note, nhom: nhom.ten };
    } else { sh.getRange(at, 1, 1, 8).clearContent(); sh.getRange(2, 3, 1, 2).copyTo(sh.getRange(at, 3, 1, 2), SpreadsheetApp.CopyPasteType.PASTE_DATA_VALIDATION, false); var wc = thuWho_(sh, false); if (wc) sh.getRange(at, wc).clearContent(); }
    chiLog_(d, ng.ten, { them: 'Thêm thu', sua: 'Sửa thu', xoa: 'Xoá thu' }[viec], 'KHOAN THU ' + at, cu, sau);
    SpreadsheetApp.flush(); return chiDoc_(ss, q.fin, CENTER_ROLES[clean_(d.gv, 60)]);
  } finally { lock.releaseLock(); }
}

/* thu_be: ghi khoản thu của một bé có trong DS HS, một lần được nhiều món (d.mon), mỗi món một dòng KHOAN THU, các dòng chung ngày, số HĐ, người nộp:
   { k: 'hp', tien } học phí: ghi như hs_pay nên "Đã thu" của bé tự cộng;
   { k: 'ao', sz: [{ s, n, gia }] } áo đồng phục, size và giá tự nhập; { k: 'khac', nhom, nd, tien } khoản khác: hai loại này ghi như thu_save, không trừ vào học phí.
   Kiểm tra đủ mọi món rồi mới ghi. Cách nhận của học phí nằm ở cột "Cách nhận", cạnh cột "Người nhập". */
var THU_CACH = 'Cách nhận';
/* sửa, xoá một lần thu học phí: số tiền, ngày, số hoá đơn, người nộp, địa chỉ, cách nhận. Tên bé và mã lớp (cột C, D) giữ nguyên vì "Đã thu" trong DS HS cộng theo 2 cột đó.
   dc chỉ gửi khi người dùng sửa ô địa chỉ; không gửi thì cột H giữ nguyên */
function thuHpSua_(d, q, ss, sh, rows, cu, ai) {
  var at = +d.row, m = d.moi || {}, r = rows[at - 2], xoa = d.viec === 'xoa', sau = null, cc = 0;
  if (!xoa) {
    var ngay = day_(m.ngay), tien = amount_(m.tien), nguoi = clean_(m.nguoi, 80).trim(), hd = String(m.hd == null ? '' : m.hd).trim(), cach = clean_(m.cach, 20).trim(), h = r[7].trim();
    if (!ngay || m.ngay < '2025-01-01' || m.ngay > ymd_(new Date())) return { ok: false, error: 'Ngày thu chưa đúng.' };
    if (!(tien > 0) || tien > 50000000) return { ok: false, error: 'Số tiền chưa đúng.' };
    if (hd && !/^\d{1,6}$/.test(hd)) return { ok: false, error: 'Số hoá đơn chỉ gồm chữ số.' };
    if (!d.force && hd && hd !== cu.hd && rows.some(function (x, i) { return x[6].trim() === hd && i + 2 !== at; })) return { ok: false, ask: 'Số HĐ ' + hd + ' đã dùng rồi. Vẫn ghi?' };
    if (m.dc != null) h = (clean_(m.dc, 200).trim() + (h.indexOf('(thu theo tháng)') >= 0 ? ' (thu theo tháng)' : '')).trim();
    sh.getRange(at, 1, 1, 2).setValues([[ngay, nguoi]]); sh.getRange(at, 6, 1, 2).setValues([[tien, hd ? +hd : '']]);
    if (m.dc != null) sh.getRange(at, 8).setValue(h);
    if (m.cach != null) { cc = thuCot_(sh, THU_CACH, !!cach); if (cc) sh.getRange(at, cc).setValue(cach); }
    sau = { ngay: m.ngay, nd: cu.nd, tien: tien, nguoi: nguoi, note: [cach, hd ? 'HĐ ' + hd : ''].filter(Boolean).join(' · '), nhom: 'Học phí ' + cu.lop };
  } else {
    sh.getRange(at, 1, 1, 8).clearContent();
    [thuWho_(sh, false), thuCot_(sh, THU_CACH, false)].forEach(function (c) { if (c) sh.getRange(at, c).clearContent(); });
  }
  cu.note = cu.hd ? 'HĐ ' + cu.hd : ''; cu.nhom = 'Học phí ' + cu.lop;
  chiLog_(d, ai, xoa ? 'Xoá thu' : 'Sửa thu', 'KHOAN THU ' + at, cu, sau);
  /* dòng của bé trong DS HS: trả về số Đã thu, Còn lại mới */
  var ds = ss.getSheetByName('DS HS'), ten = r[2].trim(), ma = r[3].trim(), k = -1, a = ds.getRange(2, 3, Math.max(1, ds.getLastRow() - 1), 6).getDisplayValues(), hand = false;
  a.forEach(function (x, i) { if (x[0].trim() === ten && x[5].trim() === ma) k = i + 2; });
  if (k > 0) hand = daThu_(ds, k);
  SpreadsheetApp.flush(); var o = chiDoc_(ss, q.fin, CENTER_ROLES[clean_(d.gv, 60)]);
  if (k > 0) { o.hs = hsRow_(ds.getRange(k, 1, 1, 22).getDisplayValues()[0], k, lopStatus_(ss)); if (hand) o.luuY = 'Cột Đã thu của bé trong DS HS đang gõ tay nên không tự đổi. Cô sửa số đó trong file nhé.'; }
  else o.luuY = 'Không thấy bé này trong DS HS với đúng mã lớp, nên chỉ đổi trong sổ KHOAN THU.';
  return o;
}
function thuBe_(d) {
  var q = chiQuyen_(d); if (q.loi) return q.loi;
  var r = hsWrite_(d, 'Thu tiền', function (sh, row, old) {
    var ss = sh.getParent(), ngay = day_(d.ngay), hd = String(d.hd == null ? '' : d.hd).trim(), nguoi = clean_(d.nguoi, 80).trim(), dc = clean_(d.dc, 120).trim(), cach = clean_(d.cach, 20).trim(), ten = old.ten.trim(), lop = old.lop.trim(), mon = Array.isArray(d.mon) ? d.mon : [];
    if (!ngay || d.ngay < '2025-01-01' || d.ngay > ymd_(new Date())) return { error: 'Ngày thu chưa đúng.' };
    if (hd && !/^\d{1,6}$/.test(hd)) return { error: 'Số hoá đơn chỉ gồm chữ số.' };
    if (!mon.length || mon.length > 6) return { error: 'Chưa chọn nội dung thu.' };
    var ghi = [], loi = '', hp = 0, note = [cach, dsLop_(lop), dc ? '📍 ' + dc : ''].filter(Boolean).join(' · ');
    mon.forEach(function (m) {
      m = m || {}; var tien = amount_(m.tien), nd = '', nhom = m.nhom;
      if (m.k === 'hp') {
        if (hp) { loi = 'Học phí chỉ ghi được một lần trong một phiếu.'; return; }
        if (!(tien > 0) || tien > 50000000) { loi = 'Số tiền học phí chưa đúng.'; return; }
        hp = tien; ghi.push([ngay, nguoi, sh.getRange(row, 3).getValue(), sh.getRange(row, 8).getValue(), Math.max(0, old.con), tien, hd ? +hd : '', (dc + (cheMap_()[old.ten + '|' + old.lop] ? ' (thu theo tháng)' : '')).trim()]); return;
      }
      if (m.k === 'ao') {
        var sz = Array.isArray(m.sz) ? m.sz : []; nhom = 'Đồng phục';
        if (!sz.length || sz.length > 6 || sz.some(function (x) { return !x || !/^[0-9A-Za-zÀ-ỹ .,\/-]{1,12}$/.test(String(x.s)) || !/^[1-9]\d?$/.test(String(x.n)) || !(amount_(x.gia) > 0) || amount_(x.gia) > 5000000; })) { loi = 'Size, số lượng hoặc giá áo chưa đúng.'; return; }
        tien = 0; sz.forEach(function (x) { tien += x.n * x.gia; }); nd = 'Áo đồng phục ' + sz.map(function (x) { return 'size ' + String(x.s).trim() + ' × ' + x.n; }).join(', ');
      } else nd = clean_(m.nd, 80).trim();
      if (!THU_NHOM.some(function (g) { return g.ten === nhom; })) { loi = 'Chưa chọn nhóm thu.'; return; }
      if (!nd) { loi = 'Chưa ghi nội dung thu.'; return; }
      if (!(tien > 0)) { loi = 'Số tiền của ' + nd + ' chưa đúng.'; return; }
      ghi.push([ngay, nguoi, nd + ' · ' + ten, THU_KHAC + nhom, tien, tien, hd ? +hd : '', note]);
    });
    if (loi) return { error: loi };
    var th = ss.getSheetByName('KHOAN THU'), rows = thuRows_(ss);
    if (!d.force) {
      var hoi = [];
      ghi.forEach(function (g) { if (rows.some(function (r) { return chiFold_(r[2]) === chiFold_(g[2]) && r[3].trim() === String(g[3]).trim() && money_(r[5]) === g[5] && dmy_(r[0]) === d.ngay; })) hoi.push('Ngày này đã có khoản ' + (String(g[3]).indexOf(THU_KHAC) ? 'học phí' : '"' + g[2] + '"') + ' ' + vnd_(g[5]) + ' rồi.'); });
      if (hd && rows.some(function (r) { return r[6].trim() === hd; })) hoi.push('Số HĐ ' + hd + ' đã dùng rồi.');
      if (hp > Math.max(0, old.con)) hoi.push('Học phí nhiều hơn số còn lại (' + vnd_(Math.max(0, old.con)) + ').');
      if (hoi.length) return { ask: hoi.join(' ') + ' Vẫn ghi?' };
    }
    var who = nguoiSua_(d, ss).ten, at = lastFilled_(rows, THU_COT) + 1, n = ghi.length;
    if (at + n - 1 > th.getMaxRows()) th.insertRowsAfter(th.getMaxRows(), 100);
    if (at > 2) for (var i = 0; i < n; i++) th.getRange(at - 1, 1, 1, 8).copyTo(th.getRange(at + i, 1, 1, 8), SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
    ghi.forEach(function (g, i) { if (String(g[3]).indexOf(THU_KHAC) === 0) thuMoO_(th, at + i, 1); });
    th.getRange(at, 1, n, 8).setValues(ghi);
    th.getRange(at, thuWho_(th, true), n, 1).setValues(ghi.map(function () { return [who]; }));
    if (cach) th.getRange(at, thuCot_(th, THU_CACH, true), n, 1).setValues(ghi.map(function () { return [cach]; }));
    ghi.forEach(function (g, i) { if (String(g[3]).indexOf(THU_KHAC) === 0) chiLog_(d, who, 'Thêm thu', 'KHOAN THU ' + (at + i), null, { ngay: d.ngay, nd: g[2], tien: g[5], nguoi: nguoi, note: g[7], nhom: g[3].slice(THU_KHAC.length) }); });
    var hand = hp ? daThu_(sh, row) : false;
    return { from: '', to: ghi.map(function (g) { return (String(g[3]).indexOf(THU_KHAC) ? 'học phí' : g[2].split(' · ')[0]) + ' ' + vnd_(g[5]); }).join(', ') + (hd ? ' · HĐ ' + hd : '') + ' · KHOAN THU dòng ' + at + (n > 1 ? '–' + (at + n - 1) : '') + ' · ' + who + ' nhập', note: hand ? 'Cột Đã thu của bé trong DS HS đang gõ tay nên không tự cộng.' : '' };
  });
  if (!r.ok) return r;
  var o = chiDoc_(SpreadsheetApp.openById(DSHS_ID), q.fin, CENTER_ROLES[clean_(d.gv, 60)]); o.hs = r.hs; o.luuY = r.note; return o;
}

/* ===== 📄 File phụ: bản sao khoản thu, khoản chi, bảng lương sang một Google Sheets riêng của trung tâm =====
   File QUAN LY TRUNG TAM vẫn là bản chính. Tab KHOAN THU, KHOAN CHI ở file phụ được viết lại nguyên tab từ bản chính, kể cả khoản nhập tay trong file.
   Trên GitHub để PHU_DAU = null vì kho code này ai cũng xem được; mã file nằm trong bản dán, ghi vào Script Properties một lần. */
var PHU_DAU = null, LUONG_TAB = 'BANG LUONG', LUONG_COT = ['Tháng', 'Họ tên', 'Vai trò', 'Số buổi', 'Giờ văn phòng', 'Lương dạy', 'Lương trợ giảng', 'Lương văn phòng / cố định', 'Bonus', 'Cộng / trừ khác', 'Tổng thực lãnh', 'Lưu lúc'];
function phuId_() { var P = PropertiesService.getScriptProperties(), id = P.getProperty('FILE_PHU'); if (PHU_DAU && id !== PHU_DAU) { P.setProperty('FILE_PHU', PHU_DAU); id = PHU_DAU; } return id; }
function phuChu_(s) { s = String(s == null ? '' : s).trim(); return /^[=+\-@]/.test(s) ? "'" + s : s; }
/* ghi cả tab: tiêu đề + rows, xoá phần thừa bên dưới. dang = { số cột: định dạng } */
function phuGhi_(book, ten, cot, rows, dang) {
  var sh = book.getSheetByName(ten) || book.insertSheet(ten, book.getNumSheets()), can = rows.length + 1, cu = sh.getLastRow(), w = cot.length;
  if (sh.getMaxRows() < can) sh.insertRowsAfter(sh.getMaxRows(), can - sh.getMaxRows() + 200);
  sh.getRange(1, 1, 1, w).setValues([cot]).setFontWeight('bold').setBackground('#FFDF5A'); sh.setFrozenRows(1);
  if (rows.length) { Object.keys(dang).forEach(function (c) { sh.getRange(2, +c, rows.length, 1).setNumberFormat(dang[c]); }); sh.getRange(2, 1, rows.length, w).setValues(rows); }
  if (cu > can) sh.getRange(can + 1, 1, cu - can, w).clearContent();
}
function phuLoi_(e) { console.error(e); return 'Chưa ghi được vào file phụ. Kiểm tra tài khoản chạy Apps Script có quyền sửa file đó.'; }
/* ===== 👛 Lương thật trả: tự chép từ file "[PEEKABOO] BẢNG LƯƠNG" (kế toán làm, web chỉ đọc) sang tab KHOAN CHI =====
   Mỗi tháng một tab "12.26"; lấy cột Họ và tên và cột Thực nhận, ngày chi là mùng 10 tháng sau, tới ngày đó mới chép.
   Người đã có dòng lương trong tháng trả thì không chép nữa. Script Properties LUONG_CHEP nhớ ai đã chép, số bao nhiêu:
   dòng cô đã xoá thì không tự hiện lại; file lương đổi số thì dòng tự chép đổi theo, trừ khi dòng đó đã được sửa tay.
   Trên GitHub để BLUONG_DAU = null như PHU_DAU. */
var BLUONG_DAU = null, BLUONG_NHAP = 'Tự chép từ BẢNG LƯƠNG', BLUONG_NOTE = 'CÔNG TY GIÁO DỤC PEEKABOO CHUYỂN TIỀN';
function bangLuongId_() { var P = PropertiesService.getScriptProperties(), id = P.getProperty('FILE_LUONG'); if (BLUONG_DAU && id !== BLUONG_DAU) { P.setProperty('FILE_LUONG', BLUONG_DAU); id = BLUONG_DAU; } return id; }
/* [{ ten, tien }]; tổng từng người phải khớp dòng TỔNG của file, không khớp thì báo lỗi chứ không chép */
function bangLuongDoc_(sh) {
  var rows = sh.getRange(1, 1, Math.min(sh.getLastRow(), 200), sh.getLastColumn()).getDisplayValues(), cT = -1, cN = -1, tong = null, o = [];
  rows.forEach(function (r) {
    if (cT < 0 || cN < 0) { r.forEach(function (x, i) { x = chiFold_(x); if (cT < 0 && x === 'ho va ten') cT = i; if (cN < 0 && x === 'thuc nhan') cN = i; }); return; }
    var ten = r[cT].replace(/\s+/g, ' ').trim(), tien = money_(r[cN].trim().replace(/,\d+$/, '')); if (tong != null || !ten) return;
    if (/^tong\b/.test(chiFold_(ten))) tong = tien; else if (/^\d+$/.test(r[0].trim()) && tien > 0) o.push({ ten: ten, tien: tien });
  });
  if (!o.length || tong == null) throw new Error('Không đọc được tab ' + sh.getName() + ' của file BẢNG LƯƠNG.');
  if (Math.abs(o.reduce(function (a, x) { return a + x.tien; }, 0) - tong) > o.length) throw new Error('Tab ' + sh.getName() + ' của file BẢNG LƯƠNG: cộng từng người không khớp dòng TỔNG.');
  return o;
}
/* gọi khi đang giữ khoá ghi; xem lương của hai tháng gần nhất. Lỗi thì ghi lại để Dashboard báo, không làm hỏng việc khác */
function luongChep_(ss) {
  var P = PropertiesService.getScriptProperties(), id = bangLuongId_(), cache = CacheService.getScriptCache(), sh = ss.getSheetByName(CHI_TAB); if (!id || !sh || cache.get('lgchep')) return 0;
  try {
    var nay = ymd_(new Date()), y = +nay.slice(0, 4), m = +nay.slice(5, 7), cu = JSON.parse(P.getProperty('LUONG_CHEP') || '{}'), nho = {}, them = 0, thieu = '', book = null, p2 = function (n) { return ('0' + n).slice(-2); };
    [2, 1].forEach(function (lui) {
      var t = y * 12 + m - 1 - lui, ty = Math.floor(t / 12), tm = t % 12 + 1, k = ty + '-' + p2(tm), tra = Math.floor((t + 1) / 12) + '-' + p2((t + 1) % 12 + 1), ngay = tra + '-10';
      if (ngay > nay) return;
      var da = nho[k] = cu[k] || {}; book = book || SpreadsheetApp.openById(id);
      var tab = book.getSheets().filter(function (x) { var q = x.getName().match(/^\s*(\d{1,2})\s*[.\/]\s*(\d{2}|\d{4})\s*$/); return q && +q[1] === tm && +q[2] % 100 === ty % 100; })[0];
      if (!tab) { thieu = 'File BẢNG LƯƠNG chưa có tab ' + tm + '.' + ty % 100 + '.'; return; }
      var rows = rowsOf_(ss, CHI_TAB, 7, 2), L = rows.map(chiRow_).filter(function (x) { return x.nhom === CHI_LUONG && x.ngay.slice(0, 7) === tra; }), moi = [];
      if (L.some(function (x) { return new RegExp('\\bluong thang 0?' + tm + '\\b').test(chiFold_(x.nd)); })) return;   /* tháng này đã ghi tay kiểu "LUONG THANG 12 ..." */
      bangLuongDoc_(tab).forEach(function (x) {
        var key = chiFold_(x.ten), co = L.filter(function (l) { return chiFold_(l.nd) === key; })[0];
        if (co) { if (!(key in da)) da[key] = 0; else if (da[key] && da[key] !== x.tien && co.tien === da[key] && co.nhap === BLUONG_NHAP) { sh.getRange(co.row, 3).setValue(x.tien); da[key] = x.tien; } }
        else if (!(key in da)) { moi.push([day_(ngay), x.ten, x.tien, '', BLUONG_NOTE, CHI_LUONG, BLUONG_NHAP]); da[key] = x.tien; }
      });
      if (!moi.length) return;
      var at = lastFilled_(rows, [0, 1, 2, 3, 4, 5, 6]) + 1, n = moi.length; if (at + n - 1 > sh.getMaxRows()) sh.insertRowsAfter(sh.getMaxRows(), n + 100);
      if (!sh.getRange(1, 6).getDisplayValue()) sh.getRange(1, 6, 1, 2).setValues([['Nhóm', 'Người nhập']]);
      if (at > 2) sh.getRange(at - 1, 1, 1, 7).copyTo(sh.getRange(at, 1, n, 7), SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
      sh.getRange(at, 1, n, 1).setNumberFormat('d/m/yyyy'); sh.getRange(at, 3, n, 1).setNumberFormat('#,##0 "đ"');
      sh.getRange(at, 1, n, 7).setValues(moi); them += n; P.setProperty('LUONG_CHEP', JSON.stringify(Object.assign({}, cu, nho)));
    });
    SpreadsheetApp.flush(); P.setProperty('LUONG_CHEP', JSON.stringify(nho)); if (thieu) P.setProperty('LUONG_LOI', thieu); else P.deleteProperty('LUONG_LOI');
    cache.put('lgchep', '1', 600); return them;
  } catch (e) { console.error(e); P.setProperty('LUONG_LOI', /BẢNG LƯƠNG/.test(e.message) ? e.message : 'Chưa đọc được file BẢNG LƯƠNG. Kiểm tra file còn chia sẻ cho tài khoản của trung tâm.'); return 0; }
}
/* web gọi ngầm sau khi thu tiền, ghi khoản chi, hoặc mở trang; 10 phút một lần, trừ khi force */
function phu_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var id = phuId_(), P = PropertiesService.getScriptProperties(), cache = CacheService.getScriptCache(); if (!id) return { ok: true, tat: true };
  if (!d.force && cache.get('phu')) return { ok: true, luc: P.getProperty('PHU_LUC') || '' };
  var lock = LockService.getScriptLock(); if (!lock.tryLock(3000)) return { ok: false, error: 'Đang có người ghi, thử lại sau ít giây.' };
  try {
    var ss = SpreadsheetApp.openById(DSHS_ID); luongChep_(ss);
    var book = SpreadsheetApp.openById(id), dc = {}, vn = 'd/m/yyyy', dong = '#,##0 "đ"', ngay = function (y, goc) { return day_(y) || phuChu_(goc); };
    rowsOf_(ss, 'DS HS', 22, 2).forEach(function (r) { if (r[2].trim() && r[21].trim()) dc[r[2].trim()] = r[21]; });
    var thu = rowsOf_(ss, 'KHOAN THU', 8, 2).filter(function (r) { return r[2].trim() || money_(r[5]); }).map(function (r) { return [ngay(dmy_(r[0]), r[0]), phuChu_(r[2]), phuChu_(dsLop_(r[3])), phuChu_(r[7].trim() || dc[r[2].trim()]), money_(r[4]), money_(r[5]), phuChu_(r[6]), phuChu_(r[1])]; });
    var chi = rowsOf_(ss, CHI_TAB, 7, 2).map(function (r, i) { return { goc: r[0], x: chiRow_(r, i) }; }).filter(function (o) { return o.x.nd || o.x.tien; }).map(function (o) { var x = o.x; return [ngay(x.ngay, o.goc), phuChu_(x.nd), x.tien, x.nhom, phuChu_(x.nguoi), phuChu_(x.note), phuChu_(x.nhap)]; });
    phuGhi_(book, 'KHOAN THU', ['Ngày', 'Tên học sinh', 'Lớp', 'Địa chỉ', 'Phải thu', 'Đã thu', 'Số HĐ', 'Người nộp'], thu, { 1: vn, 5: dong, 6: dong });
    phuGhi_(book, 'KHOAN CHI', ['Ngày', 'Nội dung', 'Số tiền', 'Nhóm', 'Người nhận', 'Ghi chú', 'Người nhập'], chi, { 1: vn, 3: dong });
    var luc = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'); P.setProperty('PHU_LUC', luc); cache.put('phu', '1', 600); return { ok: true, luc: luc, thu: thu.length, chi: chi.length };
  } catch (e) { return { ok: false, error: phuLoi_(e) }; } finally { lock.releaseLock(); }
}
/* bảng lương của một tháng do web tính xong gửi lên (cần mã Doanh thu); lưu lại tháng nào thì thay tháng đó, tháng khác giữ nguyên */
function luongLuu_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var e2 = luMa_(d); if (e2) return { ok: false, pinError: e2 };
  var m = String(d.thang || '').match(/^(20\d\d)-(0[1-9]|1[0-2])$/), R = d.rows; if (!m || !Array.isArray(R) || !R.length || R.length > 100) return { ok: false, error: 'Bảng lương chưa đúng.' };
  var so = function (v) { return typeof v === 'number' && isFinite(v) && Math.abs(v) < 1e9; };
  if (R.some(function (r) { return !Array.isArray(r) || r.length !== 10 || !r.slice(2).every(so) || Math.abs(r[4] + r[5] + r[6] + r[7] + r[8] - r[9]) > 1; })) return { ok: false, error: 'Bảng lương chưa đúng.' };
  var t = +m[2] + '/' + m[1], luc = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), moi = R.map(function (r) { return [t, clean_(r[0], 80), clean_(r[1], 60)].concat(r.slice(2), [luc]); });
  var ghi = function (book) {
    var sh = book.getSheetByName(LUONG_TAB), n = sh ? sh.getLastRow() - 1 : 0, cu = n > 0 ? sh.getRange(2, 1, n, LUONG_COT.length).getDisplayValues().filter(function (r) { return r[0] && r[0] !== t; }).map(function (r) { return r.map(function (v, i) { return i === 4 ? +v.replace(',', '.') || 0 : i > 2 && i < 11 ? money_(v) : v; }); }) : [];
    var k = function (r) { var a = r[0].split('/'); return +a[1] * 12 + +a[0]; }, dang = { 1: '@', 5: '0.##', 12: '@' }; for (var c = 6; c <= 11; c++) dang[c] = '#,##0 "đ"';
    phuGhi_(book, LUONG_TAB, LUONG_COT, cu.concat(moi).sort(function (a, b) { return k(a) - k(b); }), dang);
  };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    ghi(SpreadsheetApp.openById(DSHS_ID)); var id = phuId_(), loi = '';
    if (id) try { ghi(SpreadsheetApp.openById(id)); } catch (e) { loi = phuLoi_(e); }
    return { ok: true, luc: luc, n: moi.length, phu: !!id && !loi, phuLoi: loi };
  } finally { lock.releaseLock(); }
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
  if (CENTER_ROLES[clean_(d.gv, 60)] === 'admin') return { ten: TK_ ? TK_.ten : 'Tổng' };
  var n = String(d.ns || d.nhap || '').trim();
  if (!n || !rowsOf_(ss, 'SETTING', 10, 2).some(function (r) { return r[9].trim() === n; })) return { error: 'Chưa chọn tên người sửa. Nếu chưa thấy ô chọn tên, tải lại trang rồi thử lại nhé.' };
  return { ten: clean_(d.nsTen || d.nhapTen || n, 40) };
}
/* 🔔 chuông Dashboard: các lần tài khoản Văn phòng sửa / nhập thông tin học sinh trong 14 ngày, mới nhất trước */
function hsBao_() {
  var sh = hsLog_(false), n = sh ? sh.getLastRow() - 1 : 0; if (n < 1) return [];
  var k = Math.min(n, 300), at0 = n - k + 2, from = Utilities.formatDate(new Date(+new Date() - 14 * 864e5), TZ, 'yyyy-MM-dd'), lopTen = function (x) { x = String(x); return dsLop_(x) || x; };
  return sh.getRange(at0, 1, k, 12).getValues().map(function (r, i) {
    var cl = /^(Chuyển lớp|Lên cấp độ mới|Thêm học sinh mới)$/.test(r[3]);
    return { id: at0 + i, at: r[0] instanceof Date ? Utilities.formatDate(r[0], TZ, 'yyyy-MM-dd HH:mm') : String(r[0]), tk: r[1], ten: tenDu_(r[2]), viec: String(r[3]), tu: cl ? lopTen(r[4]) : String(r[4]), sang: cl ? lopTen(r[5]) : String(r[5]), ng: String(r[10] || ''), lop: r[11] ? lopTen(r[11]) : '' };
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
    var st = lopStatus_(ss), get = function (k) { k = k || row; return hsRow_(sh.getRange(k, 1, 1, 22).getDisplayValues()[0], k, st); };
    var log = hsLog_(true), old = get(), w = fn(sh, row, old, st);
    if (w.error || w.ask) return { ok: false, error: w.error, ask: w.ask };
    if (w.row) row = w.row;   /* lên cấp độ mới: trả về dòng vừa thêm */
    SpreadsheetApp.flush();
    var now = get();
    log.appendRow([Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), clean_(d.gv, 60), clean_(old.ten, 120), viec, w.from, w.to, old.phai, now.phai, now.da, row, ng.ten, now.lop]);
    CacheService.getScriptCache().removeAll(['roster2', 'xldue', 'classes']);
    return { ok: true, hs: now, ds: w.ds ? w.ds.map(function (k) { return get(k); }) : undefined, old: { phai: old.phai, con: old.con }, note: w.note || '', fee: feeOf_(ss, now.ten) };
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
/* d.vao (chuyển giữa khoá): học phí lớp mới, buổi trừ, sách và học phí dư lớp cũ do bảng tính gửi lên. Học phí dư vào cột Giảm giá nên "Đã thu" chỉ còn tính tiền đóng cho lớp mới,
   không cộng tiền lớp cũ nữa (tránh tính hai lần). KHOAN THU giữ nguyên. Không có d.vao thì chạy như trước. */
function hsMove_(d) {
  var to = String(d.to || '').trim(), vao = d.vao ? vgkO_(d.vao) : null;
  if (vao && vao.error) return { ok: false, error: vao.error }; if (d.vao && !vao.cl) return { ok: false, error: 'Thiếu số buổi của lớp cũ.' };
  var ra = hsWrite_(d, 'Chuyển lớp', function (sh, row, old, st) {
    var from = old.lop.trim();
    if (old.off) return { error: 'Bé đang nghỉ học. Bấm Học lại trước khi chuyển lớp.' };
    if (!to || to === from) return { error: 'Chưa chọn lớp mới.' };
    if (String(st[to] || '').toUpperCase() !== 'NOT') return { error: 'Lớp mới không còn mở trong DS CHUONG TRINH.' };
    var a = sh.getRange(2, 3, sh.getLastRow() - 1, 6).getDisplayValues(), me = vnKey_(old.ten);
    if (a.some(function (r) { return r[5].trim() === to && vnKey_(r[0]) === me; })) return { error: 'Bé đã có tên trong lớp này rồi.' };
    if (vao && vao.cl.no !== old.con) return { error: 'Học phí lớp cũ của bé vừa thay đổi. Tải lại trang rồi thử lại nhé.' };
    var paid = sh.getRange(row, 14).getFormula();
    if (vao) {   /* bé từng đóng tiền ở chính lớp này rồi quay lại: khoản cũ đã nằm trong học phí dư */
      var daCu = thuRows_(sh.getParent()).reduce(function (t, r) { return hsKk_(r[2]) === hsKk_(old.ten) && r[3].trim() === to ? t + money_(r[5]) : t; }, 0);
      sh.getRange(row, 14).setFormula(feeFormula_(row)[14] + (daCu ? '-' + daCu : ''));
    } else if (/KHOAN THU/.test(paid)) sh.getRange(row, 14).setFormula(paidFormula_(paid, row, from, to));
    sh.getRange(row, 8).setValue(to);
    /* cột tra theo lớp (giáo viên, tình trạng, chương trình) đang trống hoặc gõ tay thì đặt lại công thức cho khỏi còn thông tin lớp cũ */
    [[9, 9], [16, 10], [17, 2]].forEach(function (c) {
      var r = sh.getRange(row, c[0]); if (!r.getFormula()) r.setFormula("=IFERROR(VLOOKUP(H" + row + ";'DS CHUONG TRINH'!A:K;" + c[1] + ';0);"")');
    });
    try { var che = cheMap_()[clean_(old.ten, 120) + '|' + clean_(from, 80)]; if (che) cheAdd_(clean_(d.gv, 60), clean_(old.ten, 120), to, vao ? { n: che.n, tu: vao.ngay } : che); } catch (e) {}   /* đang thu theo tháng thì sang lớp mới vẫn thu theo tháng */
    if (vao) { vgkPhi_(sh, row, vao); vgkLuu_(clean_(d.gv, 60), old.ten, to, vao); }
    return { from: from, to: to };
  });
  if (ra.ok && vao) ra.vgk = vao;
  return ra;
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
function thuWho_(sh, make) { return thuCot_(sh, THU_WHO, make); }
function thuCot_(sh, ten, make) {
  var h = sh.getRange(1, 9, 1, 18).getDisplayValues()[0], i = h.map(function (x) { return x.trim(); }).indexOf(ten);
  if (i >= 0) return i + 9;
  if (!make) return 0;
  for (i = 7; i < h.length && h[i].trim(); i++);
  sh.getRange(1, i + 9).setValue(ten); return i + 9;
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
/* đặt công thức Đã thu, Còn lại cho dòng của bé nếu đang trống; trả true khi Đã thu là số gõ tay */
function daThu_(sh, row) {
  var N = sh.getRange(row, 14), O = sh.getRange(row, 15), F = feeFormula_(row), hand = !N.getFormula() && String(N.getValue()) !== '';
  if (!N.getFormula() && !hand) N.setFormula(F[14]);
  if (!O.getFormula() && String(O.getValue()) === '') O.setFormula(F[15]);
  return hand;
}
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
    var at = lastFilled_(rows, THU_COT) + 1;
    if (at > 2) th.getRange(at - 1, 1, 1, 8).copyTo(th.getRange(at, 1, 1, 8), SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
    th.getRange(at, 1, 1, 8).setValues([[ngay, clean_(d.nguoi, 80), sh.getRange(row, 3).getValue(), sh.getRange(row, 8).getValue(), Math.max(0, old.con), tien, hd ? +hd : '', clean_(d.dc, 200)]]);
    th.getRange(at, thuWho_(th, true)).setValue(nhapTen);
    var hand = daThu_(sh, row);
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
/* ✅ Mới thu: 30 khoản học phí gần nhất trong KHOAN THU, ngày thu mới nhất trước, cùng ngày thì dòng ghi sau đứng trước. Không trả tổng. */
function thuMoi_(ss) {
  var nay = ymd_(new Date()), sh = ss.getSheetByName('KHOAN THU'), a = thuRows_(ss).map(function (r, i) { return { row: i + 2, ngay: dmy_(r[0]), ten: r[2].trim(), lop: r[3].trim(), tien: money_(r[5]), hd: r[6].trim(), h: r[7] }; })
    .filter(function (x) { return x.ngay && x.ngay <= nay && x.ten && x.tien > 0 && x.lop.indexOf('Thu khác: ') !== 0; })
    .sort(function (x, y) { return x.ngay < y.ngay ? 1 : x.ngay > y.ngay ? -1 : y.row - x.row; }).slice(0, 30);
  var wc = a.length ? thuWho_(sh, false) : 0, who = wc ? sh.getRange(1, wc, sh.getLastRow(), 1).getDisplayValues() : [];
  var map = a.length ? dcMap_(ss) : {}; a.forEach(function (x) { x.nhap = who[x.row - 1] ? who[x.row - 1][0].trim() : ''; x.dc = dcThu_(x.h, x.ten, map).dc; delete x.h; delete x.row; });
  return a;
}
/* ===== 📥 Bé vào lớp giữa khoá =====
   vgk_dem: đếm trên lịch dạy số buổi lớp đã học trước ngày bé vào. hs_vgk (và hs_new kèm vao): trừ học phí các buổi đó vào cột Giảm giá của DS HS,
   lưu ngày vào, số buổi trừ và chữ của phiếu thông báo vào tab VGK_TAB; mỗi lần lưu thêm một dòng, dòng cuối là bản đang dùng. */
var VGK_TAB = '📥 Vào giữa khoá', VGK_HEAD = ['Lúc', 'Tài khoản', 'Họ tên', 'Mã lớp', 'Ngày vào', 'Số buổi trừ', 'Tổng buổi', 'Học phí', 'Trừ học phí', 'Tài liệu', 'Phiếu đã sửa', 'Lớp cũ', 'Tổng buổi lớp cũ', 'Vào lớp cũ sau buổi', 'Lớp cũ đã học', 'Học phí lớp cũ', 'Còn nợ lớp cũ', 'Học phí dư'];
function vgkDem_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var ma = String(d.lop || '').trim(), ngay = day_(d.ngay), ten = dsLop_(ma); if (!ma || !ngay) return { ok: false, error: 'Chọn lớp và ngày vào trước nhé.' };
  var book = SpreadsheetApp.openById(SCHED_ID), t0 = ngay.getFullYear() * 12 + ngay.getMonth(), D = []; BS_ = [];
  try {
    for (var k = -7; k <= 1; k++) { var y = Math.floor((t0 + k) / 12), m = (t0 + k) % 12 + 1, sh = book.getSheetByName(lichTabName_(y, m)); if (sh) parseSchedule_(sh.getDataRange().getDisplayValues(), y, m, {}); }
    D = BS_.filter(function (x) { return fbKey_(x[0]) === fbKey_(ten); }); if (!D.length) D = BS_.filter(function (x) { return sameClass_(x[0], ten); });
    D.sort(function (a, b) { return a[1] - b[1]; });
  } finally { BS_ = null; }
  if (!D.length) return { ok: true, tru: null };
  var sau = D.filter(function (x) { return x[1] >= +ngay; })[0], truoc = D.filter(function (x) { return x[1] < +ngay; }).pop(), kg = D.filter(function (x) { return x[2] === 1 && x[1] <= +ngay; }).pop();
  return { ok: true, tru: sau ? sau[2] - 1 : truoc[2], kg: kg ? ymd_(new Date(kg[1])) : '', dau: sau ? ymd_(new Date(sau[1])) : '' };
}
function vgkO_(v) {
  var n = function (x) { return amount_(x); }, o = { ngay: String(v.ngay || ''), tru: n(v.tru), tong: n(v.tong), hp: n(v.hp), giam: n(v.giam), tl: n(v.tl), nd: String(v.nd || '').replace(/\r/g, '').slice(0, 3000) };
  if (!day_(o.ngay)) return { error: 'Ngày vào học chưa đúng.' };
  if (!(o.tong > 0 && o.tong <= 200) || !(o.tru >= 0 && o.tru < o.tong)) return { error: 'Số buổi trừ chưa đúng.' };
  if (!(o.hp >= 0 && o.hp <= 50000000) || !(o.giam >= 0 && o.giam <= o.hp) || !(o.tl >= 0 && o.tl <= 50000000)) return { error: 'Học phí, tiền trừ hoặc tài liệu chưa đúng.' };
  if (v.cl) { o.cl = vgkCl_(v.cl); if (!o.cl) return { error: 'Số buổi hoặc học phí dư của lớp cũ chưa đúng.' }; }
  return o;
}
/* phần lớp cũ của bé chuyển lớp giữa khoá (office/phieu-hp.js): hp = học phí bé phải đóng ở lớp cũ, không tính sách; no, du âm được (đóng thừa, còn thiếu) */
function vgkCl_(c) {
  var so = function (x, am) { return /^-?\d{1,9}$/.test(String(x == null ? '' : x).trim()) && Math.abs(+x) <= 50000000 && (am || +x >= 0) ? +x : NaN; };
  var o = { lop: clean_(c.lop, 80), tong: so(c.tong), tru: so(c.tru), hoc: so(c.hoc), hp: Math.round(+c.hp), no: so(c.no, 1), du: so(c.du, 1) };
  return o.lop && o.tong > 0 && o.tong <= 200 && o.tru >= 0 && o.hoc >= 0 && o.hoc <= o.tong && Math.abs(o.hp) <= 50000000 && o.no === o.no && o.du === o.du ? o : null;
}
function vgkLuu_(gv, ten, lop, o) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(VGK_TAB);
  if (!sh) {
    sh = ss.insertSheet(VGK_TAB, ss.getNumSheets()); ['A:A', 'E:E', 'K:K'].forEach(function (c) { sh.getRange(c).setNumberFormat('@'); });
    sh.getRange(1, 1, 1, VGK_HEAD.length).setValues([VGK_HEAD]).setFontWeight('bold').setBackground('#FFDF5A'); sh.setFrozenRows(1);
  }
  if (!sh.getRange(1, 12).getDisplayValue()) sh.getRange(1, 1, 1, VGK_HEAD.length).setValues([VGK_HEAD]).setFontWeight('bold').setBackground('#FFDF5A');   /* tab tạo trước khi có phần lớp cũ */
  var c = o.cl;
  sh.appendRow([Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), gv, clean_(ten, 120), clean_(lop, 80), o.ngay, o.tru, o.tong, o.hp, o.giam, o.tl, /^[=+@-]/.test(o.nd) ? ' ' + o.nd : o.nd].concat(c ? [c.lop, c.tong, c.tru, c.hoc, c.hp, c.no, c.du] : ['', '', '', '', '', '', '']));
}
function vgkMap_() {
  var m = {}; rowsOf_(SpreadsheetApp.getActiveSpreadsheet(), VGK_TAB, 18, 2).forEach(function (r) {
    if (r[2]) m[r[2] + '|' + r[3]] = { ngay: r[4], tru: +r[5], tong: +r[6], hp: money_(r[7]), giam: money_(r[8]), tl: money_(r[9]), nd: r[10], cl: r[11] ? { lop: r[11], tong: +r[12], tru: +r[13], hoc: +r[14], hp: money_(r[15]), no: money_(r[16]), du: money_(r[17]) } : undefined };
  });
  return m;
}
/* phi: ghi số tiền trừ và tài liệu vào DS HS; không có phi thì chỉ lưu phiếu */
function hsVgk_(d) {
  var o = vgkO_(d.vao || {}); if (o.error) return { ok: false, error: o.error };
  var r = hsWrite_(d, d.phi ? 'Vào giữa khoá' : 'Sửa phiếu thông báo học phí', function (sh, row, old) {
    if (d.phi) vgkPhi_(sh, row, o);
    vgkLuu_(clean_(d.gv, 60), old.ten, old.lop, o);
    return { from: '', to: 'vào ' + o.ngay + ', trừ ' + o.tru + '/' + o.tong + ' buổi = ' + vnd_(o.giam) };
  });
  if (r.ok) r.vgk = o; return r;
}
function vgkPhi_(sh, row, o) {
  var F = feeFormula_(row); if (o.cl) sh.getRange(row, 10).setValue(o.hp);
  sh.getRange(row, 11).setValue(o.giam + (o.cl ? o.cl.du : 0)); sh.getRange(row, 12).setValue(o.tl);
  [13, 15].forEach(function (c) { var r = sh.getRange(row, c); if (!r.getFormula()) r.setFormula(F[c]); });
}
function thuHp_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var ss = SpreadsheetApp.openById(DSHS_ID), sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(NHAC_TAB), n = sh ? sh.getLastRow() - 1 : 0, nhac = {};
  (n > 0 ? sh.getRange(2, 1, n, 4).getDisplayValues() : []).forEach(function (r) { nhac[r[2] + '|' + r[3]] = r[0].slice(0, 10); });
  return { ok: true, nay: ymd_(new Date()), kg: khaiGiang_(), nhac: nhac, che: cheMap_(), btd: btDaHoc_(), hd: feeOf_(ss, '\u0000').hd, moi: thuMoi_(ss) };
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
  var at = hsDong_(sh, last, to, dk);
  [[3, 5], [21, 2]].forEach(function (c) { sh.getRange(row, c[0], 1, c[1]).copyTo(sh.getRange(at, c[0], 1, c[1]), SpreadsheetApp.CopyPasteType.PASTE_VALUES, false); });   /* chép nguyên giá trị để SĐT không mất số 0 */
  return at;
}
/* chuẩn bị dòng mới: định dạng, danh sách chọn, ngày đăng ký, lớp và các công thức học phí; chưa có thông tin bé */
function hsDong_(sh, last, to, dk) {
  var at = last + 1, W = 22;
  if (at > sh.getMaxRows()) sh.insertRowAfter(last);
  [SpreadsheetApp.CopyPasteType.PASTE_FORMAT, SpreadsheetApp.CopyPasteType.PASTE_DATA_VALIDATION].forEach(function (t) { sh.getRange(last, 1, 1, W).copyTo(sh.getRange(at, 1, 1, W), t, false); });
  sh.getRange(at, 2).setValue(dk); sh.getRange(at, 8).setValue(to);
  var F = feeFormula_(at); Object.keys(F).forEach(function (c) { sh.getRange(at, +c).setFormula(F[c]); });
  return at;
}
/* ===== Thêm học sinh mới, sửa thông tin học sinh (tài khoản "Tổng" và "Văn phòng") =====
   hs_new:  thêm 1 dòng DS HS vào lớp đang mở; học phí, giảm giá, sách lấy theo DS CHUONG TRINH.
   hs_edit: chỉ ghi các ô có thay đổi. Tên, năm sinh, giới tính, phụ huynh, SĐT, nghề, địa chỉ sửa ở mọi khoá của bé; ghi chú, ngày đăng ký chỉ khoá đang mở.
            Đổi tên thì tên ở KHOAN THU, chế độ thu, điểm danh, phụ đạo, phiếu nhận xét, bài tập cũng đổi theo để không mất lịch sử. */
var HS_O = { ten: 3, ns: 4, ph: 5, sdt: 6, nghe: 7, gt: 21, dc: 22, note: 19, dk: 2 }, HS_TEN = { ten: 'Tên', ns: 'Năm sinh', ph: 'Phụ huynh', sdt: 'SĐT', nghe: 'Nghề', gt: 'Giới tính', dc: 'Địa chỉ', note: 'Ghi chú', dk: 'Ngày đăng ký' };
function hsKk_(t) { return String(t || '').normalize('NFC').toLowerCase().trim(); }   /* cùng tên như cách SUMIFS so: không phân biệt hoa thường */
function hsBare_(t) { return String(t || '').replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim(); }
/* kiểm tra dữ liệu nhập → { v: { ô: giá trị ghi vào file } } hoặc { error } */
function hsO_(m) {
  var v = {}, t = function (k, n) { return String(m[k] == null ? '' : m[k]).normalize('NFC').replace(/\s+/g, ' ').trim().slice(0, n); };
  if (m.ten != null) {
    var ten = hsBare_(t('ten', 80)).toUpperCase(), nk = tenNk_(t('nick', 30).replace(/[()]/g, ''));
    if (ten.length < 2 || !/^\p{L}[\p{L} .'-]*$/u.test(ten)) return { error: 'Họ và tên chưa đúng (chỉ gồm chữ).' };
    if (nk && !/^\p{L}[\p{L}\d .'-]*$/u.test(nk)) return { error: 'Tên tiếng Anh chưa đúng.' };
    v.ten = ten + (nk ? ' (' + nk + ')' : '');
  }
  if (m.ns != null) {
    var ns = t('ns', 10), y = ns.match(/^(?:\d{1,2}\/\d{1,2}\/)?(\d{4})$/), nay = +ymd_(new Date()).slice(0, 4);
    if (ns && (!y || +y[1] < 1950 || +y[1] > nay || (ns.length > 4 && !hsNgay_(ns)))) return { error: 'Năm sinh chưa đúng (ví dụ 2016 hoặc 25/8/2016).' };
    v.ns = !ns ? '' : ns.length === 4 ? +ns : "'" + ns;
  }
  if (m.sdt != null) { var so = t('sdt', 60); if (so && so.replace(/\D/g, '').length < 8) return { error: 'Số điện thoại chưa đúng.' }; v.sdt = so ? "'" + so : ''; }   /* dạng chữ để giữ số 0 đầu */
  if (m.gt != null) { if (['', 'Nam', 'Nữ'].indexOf(m.gt) < 0) return { error: 'Giới tính chưa đúng.' }; v.gt = m.gt; }
  [['ph', 80], ['nghe', 80], ['dc', 200], ['note', 300]].forEach(function (c) { if (m[c[0]] != null) v[c[0]] = clean_(t(c[0], c[1]), c[1]); });
  if (m.dk != null) { v.dk = day_(m.dk); if (!v.dk) return { error: 'Ngày đăng ký chưa đúng.' }; }
  return { v: v };
}
function hsNgay_(s) { var p = s.split('/'), d = new Date(+p[2], p[1] - 1, +p[0]); return d.getMonth() === p[1] - 1 && d.getDate() === +p[0]; }
function hsNew_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var o = hsO_(Object.assign({ ten: '' }, d.moi || {})), to = String(d.to || '').trim(); if (o.error) return { ok: false, error: o.error };
  if (!o.v.dk) return { ok: false, error: 'Ngày đăng ký chưa đúng.' };
  var vao = d.vao ? vgkO_(d.vao) : null; if (vao && vao.error) return { ok: false, error: vao.error };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.openById(DSHS_ID), sh = ss.getSheetByName('DS HS'), ng = nguoiSua_(d, ss), st = lopStatus_(ss); if (ng.error) return { ok: false, error: ng.error };
    if (!to || String(st[to] || '').toUpperCase() !== 'NOT') return { ok: false, error: 'Lớp này không còn mở trong DS CHUONG TRINH.' };
    var all = sh.getRange(2, 1, sh.getLastRow() - 1, 8).getDisplayValues(), ten = o.v.ten, me = vnKey_(hsBare_(ten));
    var trung = all.filter(function (r) { return vnKey_(hsBare_(r[2])) === me; });
    if (trung.some(function (r) { return r[7].trim() === to && vnKey_(r[2]) === vnKey_(ten); })) return { ok: false, error: 'Bé đã có tên trong lớp này rồi.' };
    if (trung.length && !d.force) {
      var lop = trung.map(function (r) { return dsLop_(r[7]); }).filter(function (x, i, a) { return x && a.indexOf(x) === i; });
      return { ok: false, ask: 'Đã có bé ' + trung[trung.length - 1][2].trim() + ' ở lớp ' + lop.slice(-3).join(', ') + '. Nếu là cùng một bé, hãy mở thẻ của bé rồi bấm Lên cấp độ mới hoặc Chuyển lớp để giữ lịch sử học. Vẫn thêm như bé mới?' };
    }
    var row = hsDong_(sh, lastFilled_(all, [2, 7]), to, o.v.dk), log = hsLog_(true);
    Object.keys(o.v).forEach(function (k) { if (k !== 'dk') sh.getRange(row, HS_O[k]).setValue(o.v[k]); });
    if (vao) { vgkPhi_(sh, row, vao); vgkLuu_(clean_(d.gv, 60), ten, to, vao); }
    SpreadsheetApp.flush();
    var now = hsRow_(sh.getRange(row, 1, 1, 22).getDisplayValues()[0], row, st);
    log.appendRow([Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), clean_(d.gv, 60), clean_(now.ten, 120), 'Thêm học sinh mới', '', to, '', now.phai, now.da, row, ng.ten, to]);
    CacheService.getScriptCache().removeAll(['roster2', 'xldue', 'classes']);
    return { ok: true, hs: now };
  } finally { lock.releaseLock(); }
}
function hsEdit_(d) {
  var o = hsO_(d.moi || {}); if (o.error) return { ok: false, error: o.error };
  return hsWrite_(d, 'Sửa thông tin', function (sh, row, old) {
    var v = o.v, all = sh.getRange(2, 1, sh.getLastRow() - 1, 8).getDisplayValues(), cu = old.ten.trim(), ds = [];
    if (v.ten === cu) delete v.ten;
    var K = Object.keys(v); if (!K.length) return { error: 'Chưa có gì thay đổi.' };
    /* cùng tên mà khác năm sinh là bé khác; dòng không ghi năm sinh chỉ tính là bé này khi tên đó có một năm sinh */
    var nam = {}, ns0 = String(old.ns).trim(); all.forEach(function (r) { if (hsKk_(r[2]) === hsKk_(cu) && r[3].trim()) nam[r[3].trim()] = 1; });
    var mot = Object.keys(nam).length < 2;
    all.forEach(function (r, i) { if (hsKk_(r[2]) === hsKk_(cu) && (i + 2 === row || mot || r[3].trim() === ns0)) ds.push(i + 2); });
    if (v.ten) {
      var lops = ds.map(function (i) { return all[i - 2][7].trim(); }), khac = all.filter(function (r, i) { return ds.indexOf(i + 2) < 0 && vnKey_(r[2]) === vnKey_(v.ten); });
      if (khac.some(function (r) { return lops.indexOf(r[7].trim()) >= 0; })) return { error: 'Trong lớp đã có bé tên ' + v.ten + ' rồi.' };
      if (khac.length && !d.force) return { ask: 'Trong danh sách đã có tên ' + v.ten + ' ở lớp ' + dsLop_(khac[khac.length - 1][7]) + '. Nếu là hai bé khác nhau, nên đặt tên tiếng Anh khác để không lẫn. Vẫn lưu?' };
    }
    var ct = ds.map(function (i) { return sh.getRange(i, 14).getFormula(); });
    K.forEach(function (k) { (k === 'note' || k === 'dk' ? [row] : ds).forEach(function (i) { sh.getRange(i, HS_O[k]).setValue(v[k]); }); });
    var loi = v.ten ? hsDoiTen_(sh.getParent(), all, ds, ct, cu, v.ten) : [], chu = function (x) { return String(x instanceof Date ? ymd_(x) : x).replace(/^'/, '') || 'trống'; };
    return { from: clean_(K.map(function (k) { return HS_TEN[k] + ': ' + chu(old[k]); }).join(' · '), 400), to: clean_(K.map(function (k) { return HS_TEN[k] + ': ' + chu(v[k]); }).join(' · '), 400), ds: ds,
      note: loi.length ? 'Đã đổi tên trong danh sách và học phí, nhưng chưa đổi được ở: ' + loi.join(', ') + '.' : '' };
  });
}
/* ===== Xoá học sinh nhập nhầm (tài khoản "Tổng" và "Văn phòng") =====
   hs_xoa:  xoá đúng 1 dòng DS HS (bé ở lớp đang xem; các khoá khác của bé giữ nguyên). Đã có tiền thu thì không cho xoá; đã có điểm danh thì hỏi lại.
            Cả dòng được cất ở tab "🗑 Học sinh đã xoá" của file kết quả trước khi xoá.
   hs_phuc: thêm lại đúng dòng đó vào cuối DS HS. */
var XOA_TAB = '🗑 Học sinh đã xoá', XOA_HEAD = ['Mã', 'Lúc xoá', 'Tài khoản', 'Người xoá', 'Họ tên', 'Mã lớp', 'Khôi phục lúc', 'Dữ liệu (đừng sửa tay)'];
function hsXoa_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.openById(DSHS_ID), sh = ss.getSheetByName('DS HS'), row = hsFind_(sh, d); if (!row) return { ok: false, error: 'Danh sách học sinh vừa thay đổi. Tải lại trang rồi thử lại nhé.' };
    var ng = nguoiSua_(d, ss); if (ng.error) return { ok: false, error: ng.error };
    var rg = sh.getRange(row, 1, 1, 22), old = hsRow_(rg.getDisplayValues()[0], row, lopStatus_(ss)), ten = old.ten.trim(), lop = old.lop.trim();
    /* cùng tên, cùng lớp có 2 dòng: đang xoá dòng trùng, tiền và điểm danh vẫn thuộc dòng còn lại */
    var trung = sh.getRange(2, 3, sh.getLastRow() - 1, 6).getDisplayValues().filter(function (r) { return hsKk_(r[0]) === hsKk_(ten) && r[5].trim() === lop; }).length > 1;
    if (!trung) {
      var thu = thuRows_(ss).filter(function (r) { return hsKk_(r[2]) === hsKk_(ten) && r[3].trim() === lop; }).length;
      if (thu || old.da > 0) return { ok: false, error: 'Bé đã có tiền thu ở lớp này nên không xoá được, để sổ thu không bị lệch. Nếu bé không học nữa thì bấm Nghỉ học.' };
      var k = vnKey_(titleVi_(hsBare_(ten))), dl = dsLop_(lop), n = ddRows_(ddTab_(DD_TAB, DD_HEAD), DD_HEAD).filter(function (r) { return vnKey_(r[DD.ten]) === k && sameClass_(r[DD.lop], dl); }).length;
      if (n && !d.force) return { ok: false, ask: 'Bé đã có ' + n + ' lần điểm danh ở lớp này, có thể là bé học thật. Nếu bé nghỉ thì nên bấm Nghỉ học. Vẫn xoá?' };
    }
    var f = rg.getFormulas()[0], v = rg.getValues()[0].map(function (x, i) { return f[i] ? { f: f[i] } : x instanceof Date ? { d: Utilities.formatDate(x, TZ, 'yyyy-MM-dd') } : x; });
    var kq = SpreadsheetApp.getActiveSpreadsheet(), xt = kq.getSheetByName(XOA_TAB), ma = Utilities.getUuid().slice(0, 8), luc = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm');
    if (!xt) { xt = kq.insertSheet(XOA_TAB, kq.getNumSheets()); xt.getRange(1, 1, xt.getMaxRows(), XOA_HEAD.length).setNumberFormat('@'); xt.getRange(1, 1, 1, XOA_HEAD.length).setValues([XOA_HEAD]).setFontWeight('bold').setBackground('#FFDF5A'); xt.setFrozenRows(1); }
    xt.appendRow([ma, luc, clean_(d.gv, 60), ng.ten, clean_(ten, 120), clean_(lop, 80), '', JSON.stringify({ row: row, v: v })]); SpreadsheetApp.flush();
    sh.deleteRow(row);
    hsLog_(true).appendRow([luc, clean_(d.gv, 60), clean_(ten, 120), 'Xoá học sinh nhập nhầm', lop, '', old.phai, '', old.da, row, ng.ten, lop]);
    SpreadsheetApp.flush(); CacheService.getScriptCache().removeAll(['roster2', 'xldue', 'classes']);
    return { ok: true, id: ma, row: row };
  } finally { lock.releaseLock(); }
}
function hsPhuc_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.openById(DSHS_ID), ng = nguoiSua_(d, ss); if (ng.error) return { ok: false, error: ng.error };
    var kq = SpreadsheetApp.getActiveSpreadsheet(), xt = kq.getSheetByName(XOA_TAB), R = rowsOf_(kq, XOA_TAB, XOA_HEAD.length, 2), i = R.map(function (r) { return r[0]; }).indexOf(String(d.id || '')); if (i < 0 || !d.id) return { ok: false, error: 'Không tìm thấy bé đã xoá.' };
    if (R[i][6]) return { ok: false, error: 'Bé này đã được khôi phục rồi.' };
    var o = JSON.parse(R[i][7]), sh = ss.getSheetByName('DS HS'), all = sh.getRange(2, 1, sh.getLastRow() - 1, 8).getDisplayValues(), lop = String(o.v[7]).trim(), luc = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm');
    if (all.some(function (r) { return hsKk_(r[2]) === hsKk_(o.v[2]) && r[7].trim() === lop; })) return { ok: false, error: 'Bé đã có tên trong lớp này rồi.' };
    var at = hsDong_(sh, lastFilled_(all, [2, 7]), o.v[7], o.v[1] && o.v[1].d ? day_(o.v[1].d) : o.v[1]);
    o.v.forEach(function (x, c) {
      if (c === 7 || (c === 1 && x && x.d)) return; var g = sh.getRange(at, c + 1);
      if (x && x.f) g.setFormula(x.f.replace(/\b(\$?[A-Z]{1,2}\$?)(\d+)\b/g, function (m, a, n) { return +n === o.row ? a + at : m; })); else if (x && x.d) g.setValue(day_(x.d)); else if (typeof x === 'string' && x !== '') g.setValue("'" + x); else g.setValue(x);
    });
    xt.getRange(i + 2, 7).setValue(luc); SpreadsheetApp.flush();
    var now = hsRow_(sh.getRange(at, 1, 1, 22).getDisplayValues()[0], at, lopStatus_(ss));
    hsLog_(true).appendRow([luc, clean_(d.gv, 60), clean_(now.ten, 120), 'Khôi phục học sinh đã xoá', '', lop, '', now.phai, now.da, at, ng.ten, lop]);
    CacheService.getScriptCache().removeAll(['roster2', 'xldue', 'classes']);
    return { ok: true, hs: now };
  } finally { lock.releaseLock(); }
}
/* đổi tên bé ở mọi nơi lưu theo tên. all: DS HS trước khi đổi, ds: các dòng của bé, ct: công thức "Đã thu" (có mã lớp cũ sau khi chuyển lớp). Trả về các nơi chưa đổi được */
function hsDoiTen_(ss, all, ds, ct, cu, moi) {
  var loi = [], lam = function (ten, f) { try { f(); } catch (e) { loi.push(ten); } }, uniq = function (x, i, a) { return x && a.indexOf(x) === i; };
  var ids = ds.map(function (i) { return all[i - 2][7].trim(); }); ct.forEach(function (f) { (String(f).match(/"(?:[^"]|"")+"/g) || []).forEach(function (x) { ids.push(x.slice(1, -1).replace(/""/g, '"')); }); }); ids = ids.filter(uniq);
  var kh = function (bare) { return all.filter(function (r, i) { return ds.indexOf(i + 2) < 0 && (bare ? vnKey_(hsBare_(r[2])) === vnKey_(hsBare_(cu)) : hsKk_(r[2]) === hsKk_(cu)); }); };
  /* 1. theo đúng tên trong DS HS + mã lớp; có bé khác trùng tên thì chỉ đổi ở các lớp của bé này */
  var k1 = kh(false), cua = function (lop) { return !k1.length || ids.indexOf(String(lop).trim()) >= 0; };
  var th = ss.getSheetByName('KHOAN THU'); thuRows_(ss).forEach(function (r, i) { if (hsKk_(r[2]) === hsKk_(cu) && cua(r[3])) th.getRange(i + 2, 3).setValue(moi); });
  var kq = SpreadsheetApp.getActiveSpreadsheet(), c0 = clean_(cu, 120), c1 = clean_(moi, 120);
  [CHE_TAB, NHAC_TAB, NGHI_TAB, BT_TAB, VGK_TAB].forEach(function (t) { lam(t, function () { rowsOf_(kq, t, 4, 2).forEach(function (r, i) { if (hsKk_(r[2]) === hsKk_(c0) && cua(r[3])) kq.getSheetByName(t).getRange(i + 2, 3).setValue(c1); }); }); });
  lam(LOG_TAB, function () { rowsOf_(kq, LOG_TAB, 6, 2).forEach(function (r, i) { if (hsKk_(r[2]) === hsKk_(c0) && r[3] === 'Chuyển lớp' && cua(r[5])) kq.getSheetByName(LOG_TAB).getRange(i + 2, 3).setValue(c1); }); });
  /* 2. theo họ tên (không kèm tên tiếng Anh) + tên lớp trên lịch dạy */
  var b0 = titleVi_(hsBare_(cu)), b1 = titleVi_(hsBare_(moi)), nk = (moi.match(/\(([^)]*)\)/) || ['', ''])[1], k0 = vnKey_(b0), k2 = kh(true).map(function (r) { return dsLop_(r[7]); }), my = ids.map(dsLop_);
  var hop = function (ten, lop) { if (vnKey_(ten) !== k0) return false; if (!k2.length) return true; var co = function (a) { return a.some(function (x) { return sameClass_(x, lop); }); }; return co(my) && !co(k2); };
  lam('điểm danh', function () { var sh = ddTab_(DD_TAB, DD_HEAD); ddRows_(sh, DD_HEAD).forEach(function (r, i) { if (hop(r[DD.ten], r[DD.lop])) sh.getRange(i + 2, DD.ten + 1, 1, 2).setValues([[b1, nk]]); }); });
  lam('phụ đạo', function () { var sh = ddTab_(PD_TAB, PD_HEAD); ddRows_(sh, PD_HEAD).forEach(function (r, i) { if (r[PD.st] !== PD_TEN && hop(r[PD.ten], r[PD.lop])) sh.getRange(i + 2, PD.ten + 1, 1, 2).setValues([[b1, nk]]); }); });
  lam('ôn thi Cambridge', function () { var sh = otSheet_(false); ddRows_(sh, OT_HEAD).forEach(function (r, i) { var j = ntJ_(r[OT.j]), co = false; (j.be || []).forEach(function (b) { if (hop(b.n, b.lop)) { b.n = b1; b.k = nk; co = true; } }); if (co) { sh.getRange(i + 2, OT.j + 1).setValue(JSON.stringify(j)); sh.getRange(i + 2, OT.hs + 1).setValue(j.be.map(otGoi_).join(', ')); } }); });
  lam('vinh danh', function () { var sh = gyTab_(VH_TAB); ddRows_(sh, VH_HEAD).forEach(function (r, i) { if (hop(r[VH.ten], r[VH.lop])) sh.getRange(i + 2, VH.ten + 1, 1, 2).setValues([[b1, nk]]); }); });
  lam('phiếu nhận xét', function () {
    var sh = kq.getSheetByName(PNX_TAB); if (sh) pnxRows_(sh).forEach(function (r, i) {
      var x, co = false; try { x = JSON.parse(r[4]); } catch (e) { return; }
      (x.students || []).forEach(function (s) { if (hop(s.name, r[0])) { s.name = b1; s.nickname = nk; co = true; } });
      if (co) sh.getRange(i + 3, 5).setValue(JSON.stringify(x));
    });
    rowsOf_(kq, HIST_TAB, 3, 3).forEach(function (r, i) { if (hop(r[0], r[2])) kq.getSheetByName(HIST_TAB).getRange(i + 3, 1, 1, 2).setValues([[b1, nk]]); });
  });
  lam('bài tập về nhà', function () {
    [kq, examBook_(false)].forEach(function (bk) {
      if (!bk) return;
      var gs = bk.getSheetByName(GIAO_TAB); giaoRows_(gs).forEach(function (r, i) { if (hop(r[G.name], r[G.cls])) gs.getRange(i + 2, G.name + 1, 1, 2).setValues([[b1, nk]]); });
      bk.createTextFinder(b0).matchEntireCell(true).findAll().forEach(function (o) {
        var sh = o.getSheet(), i = o.getRow(); if (!/^Tuần \d/.test(sh.getName()) || o.getColumn() !== C.name + 1 || i < FIRST_ROW) return;
        if (hop(o.getDisplayValue(), sh.getRange(i, C.cls + 1).getDisplayValue())) sh.getRange(i, C.name + 1, 1, 2).setValues([[b1, nk]]);
      });
    });
  });
  return loi;
}
/* ===== Danh sách lớp: Kết khoá / Mở lại, Lên cấp độ mới cho cả lớp (chỉ tài khoản "Tổng") =====
   lop_end: đổi cột J (TINH TRẠNG) của DS CHUONG TRINH thành DONE hoặc NOT.
   lop_up:  tạo lớp mới trong DS CHUONG TRINH (nếu chưa có), thêm 1 dòng DS HS cho từng bé được chọn, rồi mới đổi lớp cũ thành DONE.
            Kiểm tra hết trước khi ghi; bé đã có trong lớp mới thì bỏ qua, nên bấm lại sau khi mất mạng không bị trùng. */
function lopWrite_(d, fn, vp) {
  var err = vp ? thuStaff_(d) : hsAdmin_(d); if (err) return { ok: false, error: err };   /* vp: gọi từ bảng xếp lớp (xl_xep, xl_ket), Văn phòng cũng làm được */
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.openById(DSHS_ID), sh = ss.getSheetByName('DS CHUONG TRINH'), id = String(d.id || '').trim();
    var rows = sh.getRange(2, 1, sh.getLastRow() - 1, 11).getDisplayValues(), hit = [];
    rows.forEach(function (r, i) { if (id && r[0].trim() === id) hit.push(i + 2); });
    if (hit.length !== 1) return { ok: false, error: hit.length ? 'Mã lớp này bị trùng trong DS CHUONG TRINH, cần sửa trong file trước.' : 'Danh sách lớp vừa thay đổi. Tải lại trang rồi thử lại nhé.' };
    var log = hsLog_(true), w = fn(ss, sh, hit[0], rows, id); if (w.error) return { ok: false, error: w.error };
    SpreadsheetApp.flush();
    log.appendRow([Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), clean_(d.gv, 60), 'Lớp ' + id, w.viec, w.from, w.to, '', '', '', hit[0]]);
    CacheService.getScriptCache().removeAll(['roster2', 'xldue', 'classes']);
    w.ok = true; return w;
  } finally { lock.releaseLock(); }
}
function lopEnd_(d, vp) {
  var tt = d.done ? 'DONE' : 'NOT';
  return lopWrite_(d, function (ss, sh, row, rows) {
    var cu = rows[row - 2][9].trim().toUpperCase(); if (cu === tt) return { error: d.done ? 'Lớp này đã kết khoá rồi.' : 'Lớp này đang mở rồi.' };
    sh.getRange(row, 10).setValue(tt);
    return { viec: d.done ? 'Kết khoá' : 'Mở lại lớp', from: cu, to: tt };
  }, vp);
}
function lopUp_(d, vp) {
  return lopWrite_(d, function (ss, sh, row, rows, id) {
    var ct = String(d.ct || '').trim(), gv = String(d.cogiao || '').trim(), so = String(d.so || '').trim().toUpperCase(), to = ct + '-' + gv + '-' + so, dk = day_(d.ngay), d1 = d.d1 ? day_(d.d1) : '', d2 = d.d2 ? day_(d.d2) : '';
    var st = rowsOf_(ss, 'SETTING', 7, 2), has = function (c, v) { return v && st.some(function (r) { return r[c].trim() === v; }); };
    if (btLa_(id)) return { error: 'Lớp bổ trợ không lên cấp độ mới.' };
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
  }, vp);
}
/* ===== 🧩 Lớp bổ trợ (Lịch dạy → ＋ Lớp bổ trợ) =====
   Là một lớp như các lớp khác: 1 dòng DS CHUONG TRINH (chương trình "BỔ TRỢ STARTERS", tên lớp B1) và mỗi bé 1 dòng DS HS, bé vẫn giữ lớp chính.
   Học phí riêng từng bé = số buổi × giá một buổi, hoặc tự gõ thành tiền; ghi vào cột Học phí của dòng DS HS. Số buổi, giá ghi thêm ở tab BT_TAB, dòng dưới cùng là số đang dùng.
   Chưa biết số buổi thì để trống: Học phí = 0, web ghi "Chưa tính" và không nhắc thu.
   Dòng Họ tên = BT_LOP giữ lựa chọn nhắc học phí của cả lớp: "Nhắc ngay" hoặc "Sau khi lớp kết". */
var BT_TAB = '🧩 Học phí bổ trợ', BT_HEAD = ['Lúc', 'Tài khoản', 'Họ tên', 'Mã lớp', 'Số buổi', 'Giá một buổi', 'Thành tiền', 'Nhắc học phí'], BT_LOP = '(cả lớp)', BT_KEY = /^BTR/;
var BT_CAP = ['PRE STARTERS', 'STARTERS', 'MOVERS', 'FLYERS', 'KET', 'PET', 'FCE', 'CAE', 'TINYKIDS', 'SMARTKIDS', 'SUPERKIDS'];
function btLa_(s) { return /BỔ TRỢ/i.test(String(s || '').normalize('NFC')); }
function btSo_(s) { s = String(s == null ? '' : s).trim(); return s === '' ? null : /^\d{1,9}$/.test(s) ? +s : NaN; }
function btMap_() {
  var m = {}; rowsOf_(SpreadsheetApp.getActiveSpreadsheet(), BT_TAB, 8, 2).forEach(function (r) { if (r[2] === BT_LOP) m[r[2] + '|' + r[3]] = { ket: /kết/.test(r[7]) }; else m[r[2] + '|' + r[3]] = { n: btSo_(r[4]), gia: btSo_(r[5]), tien: btSo_(r[6]) }; }); return m;
}
/* số buổi bé đã có mặt ở lớp bổ trợ: { 'HỌ TÊN KHÔNG DẤU|khoá lớp': n } */
function btDaHoc_() {
  var m = {}; try { ddRows_(ddTab_(DD_TAB, DD_HEAD), DD_HEAD).forEach(function (r) { if (r[DD.kq] !== DD_CO || !btLa_(r[DD.lop])) return; var k = vnKey_(r[DD.ten]) + '|' + fbKey_(r[DD.lop]); m[k] = (m[k] || 0) + 1; }); } catch (e) {}
  return m;
}
/* { n, gia, t } gửi từ web → { n, gia, tien } (null = để trống) hoặc null khi sai */
function btTien_(x) {
  var n = btSo_(x.n), g = btSo_(x.gia), t = btSo_(x.t);
  if ((n !== null && !(n >= 1 && n <= 200)) || (g !== null && !(g >= 0 && g <= 5000000)) || (t !== null && !(t >= 0 && t <= 50000000))) return null;
  if (t === null && n !== null && g !== null) t = n * g;
  return t !== null && !(t <= 50000000) ? null : { n: n, gia: g, tien: t };
}
function btGhi_(gv, a) {
  if (!a.length) return; var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(BT_TAB), luc = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), z = function (v) { return v === null ? '' : String(v); };
  if (!sh) {
    sh = ss.insertSheet(BT_TAB, ss.getNumSheets()); sh.getRange('A:H').setNumberFormat('@');
    sh.getRange(1, 1, 1, BT_HEAD.length).setValues([BT_HEAD]).setFontWeight('bold').setBackground('#FFDF5A'); sh.setFrozenRows(1);
  }
  sh.getRange(sh.getLastRow() + 1, 1, a.length, 8).setValues(a.map(function (x) { var f = x.f || { n: null, gia: null, tien: null }; return [luc, gv, clean_(x.ten, 120), clean_(x.lop, 80), z(f.n), z(f.gia), z(f.tien), x.f ? '' : x.ket ? 'Sau khi lớp kết' : 'Nhắc ngay']; }));
}
/* các bé được chọn: dòng DS HS của lớp chính + học phí. Kiểm tra hết trước khi ghi */
function btBe_(ss, ds, to) {
  var hs = ss.getSheetByName('DS HS'), all = hs.getRange(2, 1, hs.getLastRow() - 1, 20).getDisplayValues(), out = [], co = {};
  if (!Array.isArray(ds) || !ds.length || ds.length > 40) return { error: 'Chưa chọn bé nào.' };
  for (var i = 0; i < ds.length; i++) {
    var x = ds[i] || {}, r = hsFind_(hs, x), f = btTien_(x);
    if (!r || isOff_(all[r - 2][19])) return { error: 'Thông tin của bé ' + clean_(x.ten, 80) + ' vừa thay đổi. Tải lại trang rồi thử lại nhé.' };
    if (!f) return { error: 'Học phí của bé ' + clean_(x.ten, 80) + ' chưa đúng.' };
    var me = vnKey_(all[r - 2][2]); if (co[me]) continue; co[me] = 1;
    if (to && all.some(function (y) { return y[7].trim() === to && vnKey_(y[2]) === me && !isOff_(y[19]); })) return { error: 'Bé ' + clean_(x.ten, 80) + ' đã có trong lớp này rồi.' };
    out.push({ r: r, ten: all[r - 2][2].trim(), f: f });
  }
  return { hs: hs, all: all, be: out };
}
function btXep_(gv, B, to, dk) {
  var end = lastFilled_(B.all, [2, 7]); B.be.forEach(function (x) { end = hsAppend_(B.hs, x.r, end, to, dk); btDat_(B.hs, end, x.f); });
  btGhi_(gv, B.be.map(function (x) { return { ten: x.ten, lop: to, f: x.f }; }));
}
/* Học phí gõ số, Giảm giá và Sách 0 đ */
function btDat_(sh, row, f) { sh.getRange(row, 10).setValue(f.tien || 0); sh.getRange(row, 11).setValue(0); sh.getRange(row, 12).setValue(0); }
/* bt: { cap: 'STARTERS', so: 'B1', cogiao: tên cô ở SETTING, ngay, be: [{ ten, lop, row, n, gia, t }] } */
function btKiem_(d, b) {
  var ss = SpreadsheetApp.openById(DSHS_ID), cap = String(b.cap || ''), so = String(b.so || ''), gv = String(b.cogiao || '').trim(), dk = day_(b.ngay), ng = nguoiSua_(d, ss); if (ng.error) return ng;
  if (BT_CAP.indexOf(cap) < 0 || !/^[A-D]\d{1,3}$/.test(so)) return { error: 'Tên lớp bổ trợ chưa đúng.' };
  if (!gv || !rowsOf_(ss, 'SETTING', 7, 2).some(function (r) { return r[6].trim() === gv; })) return { error: 'Chưa tìm thấy tên cô này trong SETTING, cần thêm vào trước.' };
  if (!dk) return { error: 'Ngày bắt đầu chưa đúng.' };
  var ct = 'BỔ TRỢ ' + cap, id = ct + '-' + gv + '-' + so, lich = dsLop_(id);
  if (lich !== ct + ' ' + so) return { error: 'Tên cô trong SETTING cần bắt đầu bằng Ms hoặc Mr.' };
  if (rowsOf_(ss, 'DS CHUONG TRINH', 1, 2).some(function (r) { return dsLop_(r[0]) === lich; })) return { error: 'Lớp ' + lich + ' đã có rồi. Tải lại trang để web chọn số khác.' };
  var B = btBe_(ss, b.be, ''); if (B.error) return B;
  return { ss: ss, ct: ct, gv: gv, so: so, id: id, dk: dk, ket: b.nhac === 'ket', B: B, ng: ng };
}
/* trả về câu báo lỗi, '' là xong */
function btTao_(d, k) {
  var sh = k.ss.getSheetByName('DS CHUONG TRINH'), rows = sh.getRange(2, 1, sh.getLastRow() - 1, 11).getDisplayValues(), last = 1;
  rows.forEach(function (r, i) { var b = r[1].trim(); if (b && b !== '-') last = i + 2; });
  var at = last + 1; if (at > sh.getMaxRows()) sh.insertRowAfter(last); else if (rows[at - 2] && rows[at - 2][1].trim()) sh.insertRowBefore(at);
  sh.getRange(last, 2, 1, 13).copyTo(sh.getRange(at, 2, 1, 13), SpreadsheetApp.CopyPasteType.PASTE_FORMAT, false);
  sh.getRange(at, 2, 1, 13).clearDataValidations();   /* cột chương trình chỉ cho chọn theo SETTING */
  sh.getRange(at, 2, 1, 4).setValues([[k.ct, '', 0, 0]]); sh.getRange(at, 9, 1, 4).setValues([[k.gv, 'NOT', k.so, k.dk]]);
  SpreadsheetApp.flush();
  if (sh.getRange(at, 1).getDisplayValue().trim() !== k.id) { sh.getRange(at, 2, 1, 13).clearContent(); return 'Chưa tạo được lớp trong DS CHUONG TRINH, chưa có gì thay đổi.'; }
  btXep_(clean_(d.gv, 60), k.B, k.id, k.dk); btGhi_(clean_(d.gv, 60), [{ ten: BT_LOP, lop: k.id, ket: k.ket }]);
  hsLog_(true).appendRow([Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), clean_(d.gv, 60), 'Lớp ' + k.id, 'Tạo lớp bổ trợ', '', k.B.be.length + ' bé: ' + k.B.be.map(function (x) { return x.ten; }).join(', ').slice(0, 300), '', '', '', at, k.ng.ten, k.id]);
  CacheService.getScriptCache().removeAll(['roster2', 'xldue', 'classes', 'pdlich3', 'khaigiang']);
  return '';
}
/* hoàn tác lần tạo lớp: lớp chuyển sang HUỶ, học phí các bé về 0. Có bé đã đóng tiền thì không hoàn tác. xem: chỉ kiểm tra */
function btHuy_(id, xem) {
  var ss = SpreadsheetApp.openById(DSHS_ID), hs = ss.getSheetByName('DS HS'), ct = ss.getSheetByName('DS CHUONG TRINH'), be = [], at = 0;
  rowsOf_(ss, 'DS HS', 14, 2).forEach(function (r, i) { if (r[7].trim() === id) be.push({ r: i + 2, ten: r[2], da: money_(r[13]) }); });
  var no = be.filter(function (x) { return x.da > 0; })[0]; if (no) return 'Bé ' + no.ten + ' đã đóng tiền lớp bổ trợ này nên không hoàn tác được. Dùng Kết khoá nhé.';
  if (xem) return '';
  rowsOf_(ss, 'DS CHUONG TRINH', 1, 2).forEach(function (r, i) { if (r[0].trim() === id) at = i + 2; });
  if (at) ct.getRange(at, 10).setValue('HUỶ'); be.forEach(function (x) { btDat_(hs, x.r, { tien: 0 }); });
  CacheService.getScriptCache().removeAll(['roster2', 'xldue', 'classes', 'pdlich3', 'khaigiang']); return '';
}
/* thêm bé đang học vào lớp bổ trợ đã có */
function btThem_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err }; var to = String(d.id || '').trim(), dk = day_(d.ngay);
  if (!btLa_(to) || !dk) return { ok: false, error: 'Thiếu lớp hoặc ngày.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.openById(DSHS_ID), ng = nguoiSua_(d, ss); if (ng.error) return { ok: false, error: ng.error };
    if (String(lopStatus_(ss)[to] || '').toUpperCase() !== 'NOT') return { ok: false, error: 'Lớp này không còn mở trong DS CHUONG TRINH.' };
    var B = btBe_(ss, d.be, to); if (B.error) return { ok: false, error: B.error };
    btXep_(clean_(d.gv, 60), B, to, dk); SpreadsheetApp.flush();
    var log = hsLog_(true), luc = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'); B.be.forEach(function (x) { log.appendRow([luc, clean_(d.gv, 60), clean_(x.ten, 120), 'Thêm vào lớp bổ trợ', '', to, '', x.f.tien || 0, '', '', ng.ten, to]); });
    CacheService.getScriptCache().removeAll(['roster2', 'xldue', 'classes']);
    return { ok: true, n: B.be.length };
  } finally { lock.releaseLock(); }
}
/* đổi lựa chọn nhắc học phí của cả lớp: nhac 'ngay' | 'ket' */
function btNhac_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err }; var id = String(d.id || '').trim(), ket = d.nhac === 'ket';
  if (!btLa_(id) || (!ket && d.nhac !== 'ngay')) return { ok: false, error: 'Thiếu lớp hoặc lựa chọn.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.openById(DSHS_ID), ng = nguoiSua_(d, ss); if (ng.error) return { ok: false, error: ng.error };
    if (!(id in lopStatus_(ss))) return { ok: false, error: 'Không tìm thấy lớp trong DS CHUONG TRINH.' };
    btGhi_(clean_(d.gv, 60), [{ ten: BT_LOP, lop: id, ket: ket }]);
    hsLog_(true).appendRow([Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'), clean_(d.gv, 60), 'Lớp ' + id, 'Nhắc học phí', '', ket ? 'Sau khi lớp kết' : 'Nhắc ngay', '', '', '', '', ng.ten, id]);
    return { ok: true, ket: ket };
  } finally { lock.releaseLock(); }
}
/* nhập hoặc sửa học phí 1 bé ở lớp bổ trợ: n, gia, t; để trống hết n và t = chưa tính */
function btPhi_(d) {
  var f = btTien_(d); if (!f) return { ok: false, error: 'Số buổi hoặc số tiền chưa đúng.' };
  if (!btLa_(d.lop)) return { ok: false, error: 'Bé này không ở lớp bổ trợ.' };
  var w = hsWrite_(d, 'Học phí bổ trợ', function (sh, row, old) {
    var cu = btMap_()[clean_(old.ten.trim(), 120) + '|' + clean_(old.lop.trim(), 80)], chu = function (x) { return !x || x.tien === null ? 'chưa tính' : (x.n ? x.n + ' buổi · ' : '') + vnd_(x.tien); };
    if (f.tien === null && old.da > 0) return { error: 'Bé đã đóng ' + vnd_(old.da) + ' nên không để trống học phí được.' };
    btDat_(sh, row, f); btGhi_(clean_(d.gv, 60), [{ ten: old.ten.trim(), lop: old.lop.trim(), f: f }]);
    return { from: chu(cu), to: chu(f) };
  });
  if (w.ok) w.bt = f; return w;
}
/* ===== 📣 Phiếu kết khoá (office/phieu.js) =====
   Mỗi dòng 1 khoá: "mau" (mẫu dùng chung, chỉ tài khoản Tổng sửa), "lop:<mã lớp>" (khoá mới, học phí từng bé, ai đã gửi lúc nào), "be:<họ tên>" (dấu tích lộ trình sửa tay).
   Cột B là JSON phẳng; phieu_luu chỉ gộp những ô vừa đổi (null = xoá ô đó) nên hai người cùng làm một lớp không ghi đè nhau. */
var PH_TAB = '📣 Phiếu kết khoá', PH_HEAD = ['Khoá', 'Nội dung', 'Lúc', 'Người'];
function phieuDoc_(sh) {
  var n = sh ? sh.getLastRow() - 1 : 0, m = {}; (n > 0 ? sh.getRange(2, 1, n, 2).getDisplayValues() : []).forEach(function (r, i) { try { m[r[0]] = { row: i + 2, v: JSON.parse(r[1]) }; } catch (e) { m[r[0]] = { row: i + 2, v: {}, hong: true }; } }); return m;
}
function phieu_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var a = phieuDoc_(SpreadsheetApp.getActiveSpreadsheet().getSheetByName(PH_TAB)), m = {}; Object.keys(a).forEach(function (k) { m[k] = a[k].v; }); return { ok: true, m: m };
}
function phieuLuu_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var k = String(d.khoa || '').trim(), v = d.v; if (!/^(mau$|(lop|be):.)/.test(k) || k.length > 200 || !v || typeof v !== 'object' || Array.isArray(v)) return { ok: false, error: 'Thiếu nội dung cần lưu.' };
  if (k === 'mau') { err = hsAdmin_(d); if (err) return { ok: false, error: err }; }
  var ng = nguoiSua_(d, SpreadsheetApp.openById(DSHS_ID)); if (ng.error) return { ok: false, error: ng.error };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(PH_TAB);
    if (!sh) {
      sh = ss.insertSheet(PH_TAB, ss.getNumSheets()); sh.getRange('A:D').setNumberFormat('@');
      sh.getRange(1, 1, 1, PH_HEAD.length).setValues([PH_HEAD]).setFontWeight('bold').setBackground('#FFDF5A'); sh.setFrozenRows(1);
    }
    var cu = phieuDoc_(sh)[k], o = cu ? cu.v : {}, luc = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm');
    if (cu && cu.hong) return { ok: false, error: 'Dòng "' + k + '" ở tab ' + PH_TAB + ' bị sửa sai, cần xoá dòng đó trước.' };
    Object.keys(v).forEach(function (x) { if (v[x] === null) delete o[x]; else o[x] = /^gui\|/.test(x) ? { ng: ng.ten, luc: Utilities.formatDate(new Date(), TZ, 'dd/MM HH:mm') } : v[x]; });
    var t = JSON.stringify(o); if (t.length > 45000) return { ok: false, error: 'Nội dung quá dài, rút gọn bớt nhé.' };
    sh.getRange(cu ? cu.row : sh.getLastRow() + 1, 1, 1, 4).setNumberFormat('@').setValues([[k, t, luc, ng.ten]]);
    return { ok: true, v: o };
  } finally { lock.releaseLock(); }
}
/* ---------- 💌 góp ý của phụ huynh sau khoá học (trang gop-y/, không đăng nhập) ----------
   gy_link: văn phòng lấy link riêng cho từng bé; gy_be: trang góp ý hỏi tên, lớp, giáo viên theo mã trong link; gy_gui: phụ huynh gửi góp ý.
   gy_gv: Văn phòng / Tổng chuyển góp ý cho 1 giáo viên (chuông của cô báo); gy_nhan: cô bấm đã nhận hoặc trả lời. */
var GY_CAU = [['tuvan', 'Tư vấn lộ trình'], ['noidung', 'Nắm nội dung, mục tiêu khoá'], ['tinnhan', 'Trả lời tin nhắn, hỗ trợ'], ['hotro', 'Muốn hỗ trợ thêm'], ['gv', 'Giáo viên hỗ trợ ba mẹ'], ['pnx', 'Phiếu nhận xét cuối khoá'], ['tienbo', 'Sự tiến bộ của con'], ['vp', 'Thái độ phục vụ'], ['thich', 'Hài lòng nhất'], ['mong', 'Mong muốn khoá tới'], ['them', 'Đóng góp khác']];
var GY_TAB = '💌 Góp ý phụ huynh', GY_HEAD = ['Mã', 'Thời gian', 'Họ tên', 'Nickname', 'Lớp', 'Giáo viên'].concat(GY_CAU.map(function (c) { return c[1]; }), ['Cần tư vấn']);
var GYL_TAB = '💌 Link góp ý', GYL_HEAD = ['Mã link', 'Họ tên', 'Tên', 'Nickname', 'Lớp', 'Giáo viên', 'Lúc'];
var GYG_TAB = '💌 Gửi giáo viên', GYG_HEAD = ['Mã', 'Thời gian', 'Mã góp ý', 'Giáo viên', 'Lớp', 'Học sinh', 'Góp ý', 'Lời nhắn', 'Người gửi', 'Đã nhận lúc', 'Trả lời'];
function gyTab_(name, head) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(name); if (sh || !head) return sh;
  sh = ss.insertSheet(name, ss.getNumSheets()); sh.getRange(1, 1, sh.getMaxRows(), head.length).setNumberFormat('@');
  sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#FFDF5A'); sh.setFrozenRows(1); return sh;
}
function gyKhoa_(fn) { var lock = LockService.getScriptLock(); lock.waitLock(20000); try { return fn(); } finally { lock.releaseLock(); } }
function gyLink_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var L = pdLich_(), be = (Array.isArray(d.be) ? d.be : []).slice(0, 40), lop = clean_(d.lop, 60), c = pdTim_(L.m, lop), gv = clean_(d.gvl, 60) || (c ? c.gv : ''), m = {}; if (!lop) return { ok: false, error: 'Thiếu tên lớp.' };
  return gyKhoa_(function () {
    var sh = gyTab_(GYL_TAB, GYL_HEAD), rows = ddRows_(sh, GYL_HEAD), co = {}, them = []; rows.forEach(function (r) { co[r[0]] = 1; });
    be.forEach(function (x) {
      var ten = clean_(String(x.ten || '').replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' '), 60), k = titleVi_(clean_(x.nick, 30)); if (!ten) return; var ma = phMa_(ten, lop); m[String(x.ten)] = ma;
      if (!co[ma]) { co[ma] = 1; ten = titleVi_(ten); them.push([ma, ten, ten.split(' ').slice(ten.split(' ').length > 2 ? 1 : 0).join(' '), k, lop, gv, pdLuc_()]); }
    });
    ddAdd_(sh, them); return { ok: true, m: m };
  });
}
/* bé theo mã: link riêng trước, rồi tới danh sách lớp đang học (phụ huynh tự tìm tên) */
function gyTim_(ma) {
  ma = String(ma || ''); if (!/^[\w-]{16}$/.test(ma)) return null;
  var r = ddRows_(gyTab_(GYL_TAB), GYL_HEAD).filter(function (x) { return x[0] === ma; })[0]; if (r) return { ten: r[1], given: r[2], nick: r[3], lop: r[4], gv: r[5] };
  return phBe_(pdLich_(), ma);
}
/* link chung: phụ huynh tự ghi tên, lớp (bỏ trống được); đúng tên lớp đang học thì điền luôn giáo viên */
function gyAi_(d) {
  if (d.ma) return gyTim_(d.ma); var lop = clean_(d.lop, 60), c = null; if (lop) try { c = pdTim_(pdLich_().m, lop); } catch (e) {}
  return { ten: clean_(d.ten, 60), nick: '', lop: c ? c.lop : lop, gv: c ? c.gv : '' };
}
function gyBe_(d) { var b = gyTim_(d.ma); return b ? { ok: true, be: { n: b.given, k: b.nick, lop: b.lop, gv: b.gv } } : { ok: false, error: 'Chưa tìm thấy tên con. Ba mẹ nhập tên con giúp Peekaboo nhé.' }; }
function gyGui_(d) {
  var cache = CacheService.getScriptCache(), kk = 'gy-' + Math.floor(+new Date() / 6e4), n0 = +(cache.get(kk) || 0);
  if (n0 >= 40) return { ok: false, error: 'Đang có nhiều ba mẹ góp ý cùng lúc. Ba mẹ thử lại sau 1 phút nhé.' }; cache.put(kk, String(n0 + 1), 120);
  var b = gyAi_(d), id = String(d.id || ''), t = d.tl && typeof d.tl === 'object' ? d.tl : {}; if (!b) return { ok: false, error: 'Chưa tìm thấy tên con. Ba mẹ tải lại trang rồi gửi lại nhé.' };
  if (!/^[\w-]{8,40}$/.test(id)) return { ok: false, error: 'Ba mẹ tải lại trang rồi gửi lại nhé.' };
  var tl = GY_CAU.map(function (c) { return clean_(t[c[0]], 1000); }); if (!tl.some(Boolean)) return { ok: false, error: 'Ba mẹ trả lời ít nhất một câu giúp Peekaboo nhé.' };
  return gyKhoa_(function () {
    var sh = gyTab_(GY_TAB, GY_HEAD); if (ddRows_(sh, GY_HEAD).some(function (r) { return r[0] === id; })) return { ok: true };   /* mạng chậm, gửi 2 lần: chỉ ghi 1 */
    ddAdd_(sh, [[id, pdLuc_(), b.ten, b.nick, b.lop, b.gv].concat(tl, [''])]); return { ok: true };
  });
}
/* phụ huynh bấm nút tư vấn sau khi gửi góp ý: ghi thêm vào cột cuối, mỗi mục 1 dòng, bấm lại thì thay dòng cũ */
function gyTv_(d) {
  var b = d.ma ? gyTim_(d.ma) : { ten: clean_(d.ten, 60) }, muc = clean_(d.muc, 60), kieu = { zalo: 'Tư vấn qua Zalo', hen: 'Hẹn tư vấn trực tiếp' }[d.kieu], cot = GY_HEAD.length - 1; if (!b || !muc || !kieu) return { ok: false, error: 'Ba mẹ tải lại trang rồi thử lại nhé.' };
  return gyKhoa_(function () {
    var sh = gyTab_(GY_TAB), rows = ddRows_(sh, GY_HEAD), i = -1; rows.forEach(function (r, j) { if (r[0] === String(d.id) && r[2] === b.ten) i = j; }); if (i < 0) return { ok: false, error: 'Ba mẹ gửi góp ý trước rồi bấm lại nhé.' };
    var dau = kieu + ' · ' + muc, L = rows[i][cot].split('\n').filter(function (x) { return x && x.indexOf(dau) !== 0; }); if (L.length >= 12) return { ok: true };
    L.push([dau, clean_(d.nd, 200), pdLuc_().slice(5)].filter(Boolean).join(' · ')); sh.getRange(i + 2, cot + 1).setValue(L.join('\n')); return { ok: true };
  });
}
/* chuông: Văn phòng, Tổng thấy mọi góp ý 60 ngày qua; giáo viên chỉ thấy phần được chuyển cho mình */
function gyBao_(gv, all) {
  var tu = lcAdd(ymd_(new Date()), -60), o = { y: [], g: [] };
  o.g = ddRows_(gyTab_(GYG_TAB), GYG_HEAD).filter(function (r) { return r[1].slice(0, 10) >= tu && (all || r[3] === gv); }).slice(-80).reverse().map(function (r) { return { id: r[0], at: r[1], y: r[2], gv: r[3], lop: r[4], hs: r[5], nd: r[6], nhan: r[7], ng: r[8], xem: r[9], tl: r[10] }; });
  if (all) o.y = ddRows_(gyTab_(GY_TAB), GY_HEAD).filter(function (r) { return r[1].slice(0, 10) >= tu; }).slice(-80).reverse().map(function (r) { return { id: r[0], at: r[1], ten: r[2], nick: r[3], lop: r[4], gv: r[5], tl: GY_CAU.map(function (c, i) { return [c[1], r[6 + i]]; }).filter(function (x) { return x[1]; }), tv: r[6 + GY_CAU.length].split('\n').filter(Boolean) }; });
  return o;
}
function gyGv_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var gv = clean_(d.den, 60), nd = clean_(d.nd, 1500), id = String(d.id || ''); if (!gv || !clean_(d.lop, 60) || !nd) return { ok: false, error: 'Chọn giáo viên, lớp và ghi nội dung góp ý trước nhé.' };
  if (!TEACHERS.some(function (t) { return t[0] === gv; }) && !lichGvNew_().some(function (r) { return r[0] === gv; })) return { ok: false, error: 'Không tìm thấy giáo viên ' + gv + '.' };
  if (!/^[\w-]{8,40}$/.test(id)) return { ok: false, error: 'Tải lại trang rồi gửi lại nhé.' };
  return gyKhoa_(function () {
    var sh = gyTab_(GYG_TAB, GYG_HEAD); if (!ddRows_(sh, GYG_HEAD).some(function (r) { return r[0] === id; })) ddAdd_(sh, [[id, pdLuc_(), clean_(d.y, 40), gv, clean_(d.lop, 60), clean_(d.hs, 200), nd, clean_(d.nhan, 600), clean_(d.gv, 60), '', '']]);
    return { ok: true, gy: gyBao_(clean_(d.gv, 60), true) };
  });
}
function gyNhan_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err }; var me = clean_(d.gv, 60);
  return gyKhoa_(function () {
    var sh = gyTab_(GYG_TAB), rows = ddRows_(sh, GYG_HEAD), i = -1; rows.forEach(function (r, j) { if (r[0] === String(d.id)) i = j; });
    if (i < 0 || rows[i][3] !== me) return { ok: false, error: 'Không tìm thấy góp ý này.' };
    var r = rows[i]; r[9] = r[9] || pdLuc_(); if (d.tl) r[10] = clean_(d.tl, 800); ddPut_(sh, i, r); return { ok: true, gy: gyBao_(me, false) };
  });
}
/* ===== 🏅 Báo điểm 9-10 và đề cương ôn thi (trang bao-diem/, phụ huynh không đăng nhập; Văn phòng, Tổng xem ở office/baodiem.js) =====
   bd_tep: gửi từng tệp (ảnh JPEG, PDF, Word) trước, bd_gui: gửi phiếu kèm mã các tệp. bd_ds, bd_mo, bd_dau: chỉ Văn phòng, Tổng.
   Hai tab cùng thứ tự cột. Mỗi bé mỗi học kì 1 dòng điểm, báo lại thì thay dòng cũ và giữ dấu đã tặng quà.
   Tệp lưu thành chữ trong file Sheet riêng (không chia sẻ) vì script chỉ có quyền đọc Drive; tab "📎 Tệp phụ huynh" ghi tệp nằm ở file nào, trang phụ huynh không nhận được mã file. */
var BD_TAB = { diem: '🏅 Điểm 9-10', dc: '📄 Đề cương ôn thi' }, BD_DAU = ['Mã', 'Thời gian', 'Học kì', 'Họ tên', 'Nickname', 'Lớp', 'Giáo viên', 'Lớp ở trường', 'Trường'];
var BD_HEAD = { diem: BD_DAU.concat(['Điểm', 'Ảnh', 'Tặng quà lúc', 'Người tặng']), dc: BD_DAU.concat(['Ghi chú', 'Tệp', 'Đã soạn lúc', 'Người soạn']) };
var BD = { id: 0, at: 1, hk: 2, ten: 3, nick: 4, lop: 5, gv: 6, khoi: 7, truong: 8, nd: 9, tep: 10, xong: 11, ai: 12 };
var BDT_TAB = '📎 Tệp phụ huynh', BDT_HEAD = ['Mã tệp', 'Mã phiếu', 'Thời gian', 'Tên tệp', 'Loại', 'File lưu'], BD_LOAI = { jpg: '/9j/', pdf: 'JVBER', docx: 'UEsDB', doc: '0M8R4' }, BD_TEP = 8, BD_NGAY = 600;
function bdMa_(x) { x = String(x || ''); return /^[a-f0-9]{24}$/.test(x) ? x : ''; }
function bdDem_(ten, max, giay) { var ca = CacheService.getScriptCache(), n = +(ca.get(ten) || 0); if (n >= max) return false; ca.put(ten, String(n + 1), giay); return true; }
/* học kì I báo từ tháng 11 đến tháng 3, học kì II từ tháng 4 đến tháng 10 */
function bdHk_(ngay) { var y = +ngay.slice(0, 4), m = +ngay.slice(5, 7); return m >= 11 ? 'HK1 ' + y + '-' + (y + 1) : m <= 3 ? 'HK1 ' + (y - 1) + '-' + y : 'HK2 ' + (y - 1) + '-' + y; }
function bdFile_() {
  var pr = PropertiesService.getScriptProperties(), id = pr.getProperty('BD_FILE'), ss = null;
  if (id) try { ss = SpreadsheetApp.openById(id); } catch (e) {}
  if (ss && ss.getSheets()[0].getLastRow() < 60) return ss;
  ss = SpreadsheetApp.create('Peekaboo – Tệp phụ huynh gửi (' + pdLuc_().slice(0, 10) + ')', 2, 120);
  ss.getSheets()[0].appendRow(['Mã tệp', 'Tên tệp', 'Dữ liệu (không sửa)']); pr.setProperty('BD_FILE', ss.getId()); return ss;
}
function bdTep_(d) {
  var id = bdMa_(d.id), k = bdMa_(d.k), loai = String(d.loai || ''), s = String(d.d || ''), dau = Object.prototype.hasOwnProperty.call(BD_LOAI, loai) && BD_LOAI[loai];
  if (!id || !k || !dau || s.indexOf(dau) !== 0 || !/^[A-Za-z0-9+\/]+=*$/.test(s)) return { ok: false, error: 'Peekaboo chỉ nhận ảnh, PDF hoặc Word. Ba mẹ chọn lại tệp nhé.' };
  if (s.length > 4900000) return { ok: false, error: 'Tệp nặng quá. Ba mẹ chụp ảnh từng trang giúp Peekaboo nhé.' };
  if (!bdDem_('bdt-' + Math.floor(+new Date() / 6e4), 40, 120) || !bdDem_('bdn-' + pdLuc_().slice(0, 10), BD_NGAY, 21600)) return { ok: false, error: 'Đang có nhiều ba mẹ gửi cùng lúc. Ba mẹ thử lại sau ít phút nhé.' };
  var cu = ddRows_(gyTab_(BDT_TAB), BDT_HEAD).filter(function (r) { return r[1] === id; }), co = function (r) { return r[0] === k; };
  if (cu.some(co)) return { ok: true };   /* mạng chậm, gửi 2 lần: chỉ lưu 1 */
  if (cu.length >= BD_TEP * 2) return { ok: false, error: 'Mỗi lần gửi tối đa ' + BD_TEP + ' tệp.' };
  var ss = gyKhoa_(bdFile_), ten = clean_(d.ten, 120), o = [k, ten]; for (var j = 0; j < s.length; j += 45000) o.push('x' + s.substr(j, 45000));   /* 1 ô tối đa 50.000 ký tự; chữ x để Sheet không hiểu là công thức */
  ss.getSheets()[0].appendRow(o);   /* ghi tệp ngoài khoá vì lâu, không để bài làm của học sinh phải chờ */
  return gyKhoa_(function () { var sh = gyTab_(BDT_TAB, BDT_HEAD); if (!ddRows_(sh, BDT_HEAD).some(co)) ddAdd_(sh, [[k, id, pdLuc_(), ten, loai, ss.getId()]]); return { ok: true }; });
}
function bdGui_(d) {
  var loai = d.loai === 'dc' ? 'dc' : 'diem', id = bdMa_(d.id), so = Math.round(+String(d.diem || '').replace(',', '.') * 100) / 100, khoi = +d.khoi, b = null;
  if (!id) return { ok: false, error: 'Ba mẹ tải lại trang rồi gửi lại nhé.' };
  if (!(khoi >= 1 && khoi <= 12 && khoi % 1 === 0)) return { ok: false, error: 'Ba mẹ chọn lớp con đang học ở trường nhé.' };
  if (loai === 'diem' && !(so >= 9 && so <= 10)) return { ok: false, error: 'Ba mẹ ghi điểm từ 9 đến 10 nhé.' };
  if (!bdDem_('bdg-' + Math.floor(+new Date() / 6e4), 40, 120)) return { ok: false, error: 'Đang có nhiều ba mẹ gửi cùng lúc. Ba mẹ thử lại sau 1 phút nhé.' };
  if (d.be) { b = phBe_(pdLich_(), d.be); if (!b) return { ok: false, error: 'Chưa tìm thấy tên con. Ba mẹ tải lại trang rồi chọn lại tên nhé.' }; }
  else { var g = gyAi_({ ten: d.ten, lop: d.lop }); if (g.ten.length < 2 || !g.lop) return { ok: false, error: 'Ba mẹ ghi tên và lớp của con nhé.' }; b = g; }
  return gyKhoa_(function () {
    var H = BD_HEAD[loai], sh = gyTab_(BD_TAB[loai], H), rows = ddRows_(sh, H), luc = pdLuc_(), hk = bdHk_(luc), at = -1; if (rows.some(function (r) { return r[BD.id] === id; })) return { ok: true };
    var can = (Array.isArray(d.ds) ? d.ds : []).slice(0, BD_TEP).map(bdMa_), tep = ddRows_(gyTab_(BDT_TAB), BDT_HEAD).filter(function (r) { return r[1] === id && can.indexOf(r[0]) >= 0; }).map(function (r) { return r[0]; });
    if (loai === 'dc' && !tep.length) return { ok: false, error: 'Chưa nhận được đề cương. Ba mẹ chọn lại tệp rồi gửi nhé.' };
    var o = [id, luc, hk, b.ten, b.nick || '', b.lop, b.gv || '', String(khoi), clean_(d.truong, 80), loai === 'diem' ? String(so).replace('.', ',') : clean_(d.ghi, 500), tep.join(','), '', ''];
    if (loai === 'diem') rows.forEach(function (r, i) { if (r[BD.hk] === hk && vnKey_(r[BD.ten]) === vnKey_(b.ten) && fbKey_(r[BD.lop]) === fbKey_(b.lop)) at = i; });
    if (at >= 0) { o[BD.xong] = rows[at][BD.xong]; o[BD.ai] = rows[at][BD.ai]; if (!tep.length) o[BD.tep] = rows[at][BD.tep]; ddPut_(sh, at, o); } else ddAdd_(sh, [o]);
    return { ok: true };
  });
}
function bdRa_() {
  var T = {}, o = { ok: true }; ddRows_(gyTab_(BDT_TAB), BDT_HEAD).forEach(function (r) { T[r[0]] = { k: r[0], ten: r[3], loai: r[4] }; });
  Object.keys(BD_TAB).forEach(function (l) { o[l] = ddRows_(gyTab_(BD_TAB[l]), BD_HEAD[l]).filter(function (r) { return r[BD.id]; }).slice(-600).reverse().map(function (r) { return { id: r[BD.id], at: r[BD.at], hk: r[BD.hk], ten: r[BD.ten], nick: r[BD.nick], lop: r[BD.lop], gv: r[BD.gv], khoi: r[BD.khoi], truong: r[BD.truong], nd: r[BD.nd], tep: r[BD.tep].split(',').map(function (k) { return T[k]; }).filter(Boolean), xong: r[BD.xong], ai: r[BD.ai] }; }); });
  return o;
}
function bdDs_(d) { var err = thuStaff_(d); return err ? { ok: false, error: err } : bdRa_(); }
function bdMo_(d) {
  var err = thuStaff_(d), k = bdMa_(d.k); if (err) return { ok: false, error: err };
  var t = k && ddRows_(gyTab_(BDT_TAB), BDT_HEAD).filter(function (r) { return r[0] === k; })[0]; if (!t) return { ok: false, error: 'Không tìm thấy tệp này.' };
  var sh = SpreadsheetApp.openById(t[5]).getSheets()[0], c = sh.getRange('A:A').createTextFinder(k).matchEntireCell(true).findNext(); if (!c) return { ok: false, error: 'Không tìm thấy tệp này.' };
  return { ok: true, ten: t[3], loai: t[4], d: sh.getRange(c.getRow(), 3, 1, sh.getLastColumn() - 2).getValues()[0].map(function (x) { return String(x).slice(1); }).join('') };
}
/* st 1: đã tặng quà / đã soạn, 0: bỏ dấu */
function bdDau_(d) {
  var err = thuStaff_(d), l = d.loai === 'dc' ? 'dc' : 'diem'; if (err) return { ok: false, error: err };
  return gyKhoa_(function () {
    var sh = gyTab_(BD_TAB[l]), rows = ddRows_(sh, BD_HEAD[l]), i = -1; rows.forEach(function (r, j) { if (r[BD.id] === String(d.id)) i = j; }); if (i < 0) return { ok: false, error: 'Không tìm thấy dòng này. Bấm Tải lại nhé.' };
    sh.getRange(i + 2, BD.xong + 1, 1, 2).setValues([+d.st ? [pdLuc_(), ai_(d)] : ['', '']]); SpreadsheetApp.flush(); nkVe_(rows[i][BD.ten], rows[i][BD.nick], rows[i][BD.lop]); return bdRa_();
  });
}
/* ===== Điểm Mock test (office/mock.js) =====
   Tab "📝 Mock test": mỗi lớp 1 dòng, cột H giữ điểm từng bé (JSON); vc = giáo viên chọn ở đợt cuối khoá: 0 cho vượt cấp, 1 đạt nhưng cần rèn thêm, 2 chưa đạt. Giáo viên gửi lại điểm thì phần đã nhận được xoá để hai bên nhận lại. */
var MT_TAB = '📝 Mock test', MT_HEAD = ['Lớp', 'Giáo viên', 'Gửi lúc', 'Số câu tối đa', 'Văn phòng nhận', 'Người nhận', 'Quản lý nhận', 'Điểm (đừng sửa tay)'];
function mtDs_(gv, all) {
  return ddRows_(gyTab_(MT_TAB), MT_HEAD).filter(function (r) { return r[0] && (all || r[1] === gv); }).map(function (r) {
    var hs = []; try { hs = JSON.parse(r[7]); } catch (e) {}
    return { lop: r[0], gv: r[1], at: r[2], max: r[3].split('/').map(Number), hs: hs, vp: r[4] ? { at: r[4], ai: r[5] } : null, tong: r[6] ? { at: r[6] } : null };
  });
}
function mt_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err }; var gv = clean_(d.gv, 60), all = !!CENTER_ROLES[gv];
  if (d.lop) { var c = pdTim_(pdLich_().m, clean_(d.lop, 60)); if (!all && (!c || c.gv !== gv)) return { ok: false, error: 'Lớp này không có trong lịch dạy của cô.' }; return { ok: true, be: rosterOf_(clean_(d.lop, 60)).map(function (x) { return { t: titleVi_(x[0]), k: x[2] }; }) }; }
  var nv = []; if (all) try { nv = rowsOf_(SpreadsheetApp.openById(DSHS_ID), 'SETTING', 10, 2).map(function (r) { return r[9].trim(); }).filter(function (x, i, a) { return x && a.indexOf(x) === i; }); } catch (e) {}
  return { ok: true, mt: mtDs_(gv, all), nv: nv };
}
function mtLuu_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err }; var gv = clean_(d.gv, 60), lop = clean_(d.lop, 60), c = pdTim_(pdLich_().m, lop);
  if (!c || c.gv !== gv) return { ok: false, error: 'Lớp này không có trong lịch dạy của cô.' };
  var max = (Array.isArray(d.max) ? d.max : []).slice(0, 2).map(Number); if (max.length !== 2 || max.some(function (x) { return !(x > 0 && x <= 200) || x % 1; })) return { ok: false, error: 'Số câu tối đa chưa đúng.' };
  var sai = '', diem = function (v, m, t) { if (v == null || v === '') return null; if (!(v >= 0 && v <= m) || v % 1) sai = sai || t; return +v; };
  var hs = (Array.isArray(d.hs) ? d.hs : []).slice(0, 40).map(function (h) { var t = clean_(h.t, 60); return { t: t, k: clean_(h.k, 30), ng: diem(h.ng, max[0], t), doc: diem(h.doc, max[1], t), gy: clean_(h.gy, 160), gc: clean_(h.gc, 300), vc: [0, 1, 2].indexOf(h.vc) >= 0 ? h.vc : null }; }).filter(function (h) { return h.t; });
  if (sai) return { ok: false, error: 'Điểm của ' + sai + ' lớn hơn số câu tối đa.' };
  if (!hs.some(function (h) { return h.ng != null || h.doc != null; })) return { ok: false, error: 'Nhập điểm ít nhất 1 bé trước nhé.' };
  return gyKhoa_(function () {
    var sh = gyTab_(MT_TAB, MT_HEAD), i = -1; ddRows_(sh, MT_HEAD).forEach(function (r, j) { if (fbKey_(r[0]) === fbKey_(c.lop)) i = j; });
    var row = [c.lop, gv, pdLuc_(), max.join('/'), '', '', '', JSON.stringify(hs)]; if (i < 0) ddAdd_(sh, [row]); else ddPut_(sh, i, row);
    return { ok: true, mt: mtDs_(gv, false) };
  });
}
function mtNhan_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err }; var qly = CENTER_ROLES[clean_(d.gv, 60)] === 'admin', ng = qly ? { ten: TK_ ? TK_.ten : 'Tổng' } : nguoiSua_(d, SpreadsheetApp.openById(DSHS_ID)); if (ng.error) return { ok: false, error: 'Chọn tên người nhận trước nhé.' };
  return gyKhoa_(function () {
    var sh = gyTab_(MT_TAB, MT_HEAD), rows = ddRows_(sh, MT_HEAD), i = -1; rows.forEach(function (r, j) { if (r[0] === String(d.lop)) i = j; }); if (i < 0) return { ok: false, error: 'Chưa thấy điểm của lớp này. Tải lại trang nhé.' };
    if (rows[i][2] !== String(d.at)) return { ok: false, error: 'Giáo viên vừa gửi lại điểm. Tải lại trang để xem bản mới nhé.' };
    var r = rows[i]; if (qly) r[6] = r[6] || pdLuc_(); else if (!r[4]) { r[4] = pdLuc_(); r[5] = ng.ten; } ddPut_(sh, i, r); return { ok: true, mt: mtDs_('', true) };
  });
}
/* ===== Xác nhận lên cấp (office/xacnhan.js) =====
   Lớp còn từ XL_CON buổi trở xuống là kết khoá: giáo viên chọn kết quả và ghi chú cho từng bé, lời nhắc hiện tới khi gửi xong. Văn phòng, Tổng xem và nhắc.
   Tab "⬆️ Xác nhận lên cấp": mỗi lớp 1 dòng, cột D giữ kết quả từng bé (JSON): o = 0 lên cấp tiếp theo, 1 học tốt cần test chuyển cấp, 2 học chậm xem xét học lại.
   Tên lớp được dùng lại sau vài khoá, nên dòng không đụng tới quá XL_CU ngày thì coi như chưa có. */
var XL_TAB = '⬆️ Xác nhận lên cấp', XL_HEAD = ['Lớp', 'Giáo viên', 'Gửi lúc', 'Kết quả (đừng sửa tay)', 'Lưu lúc', 'Nhắc lúc', 'Người nhắc'], XL_CON = 2, XL_TU = '2026-12-28', XL_CU = 75;
/* lớp sắp kết khoá còn bé trong DS HS: [{ lop, gv, buoi, tong, last, tiep, hs: [{ t, k, di, vang }] }]; văn phòng chuyển hết bé sang lớp mới thì lớp tự hết trong danh sách */
function xlLop_() {
  var cache = CacheService.getScriptCache(), hit = cache.get('xldue'); if (hit) return JSON.parse(hit);
  var ro = roster_(), all = classList_(45).classes, co = {}, nay = ymd_(new Date()); all.forEach(function (c) { co[fbKey_(c.lop)] = 1; });
  var L = all.filter(function (c) { return !btLa_(c.lop) && c.buoi && lcTotal(c.lop) - c.buoi <= XL_CON && c.last >= XL_TU; }).map(function (c) {
    var k = fbKey_(c.lop), k2 = /^GRF/.test(k) ? k.replace(/^GRF/, '') : 'GRF' + k;   /* DS HS có khi thiếu chữ GRF; chỉ dùng khi không có lớp nào khác mang đúng tên đó */
    return { lop: c.lop, gv: c.gv, buoi: c.buoi, tong: lcTotal(c.lop), last: c.last, tiep: lcNextTen(c.lop), hs: (ro[k] || !co[k2] && ro[k2] || []).map(function (x) { return { t: x[0], k: x[2], di: 0, vang: 0 }; }) };
  }).filter(function (c) { return c.hs.length; });
  var m = {}, tu = lcAdd(nay, -130); L.forEach(function (c) { c.hs.forEach(function (h) { m[fbKey_(c.lop) + '|' + vnKey_(h.t)] = h; }); });
  if (L.length) try { ddRows_(ddTab_(DD_TAB, DD_HEAD), DD_HEAD).forEach(function (r) { var h = r[DD.ngay] >= tu && m[fbKey_(r[DD.lop]) + '|' + vnKey_(r[DD.ten])]; if (h) h[r[DD.kq] === DD_VANG ? 'vang' : 'di']++; }); } catch (e) {}
  try { cache.put('xldue', JSON.stringify(L), 300); } catch (e) {}
  return L;
}
function xlDong_() {
  var tu = lcAdd(ymd_(new Date()), -XL_CU), m = {};
  ddRows_(gyTab_(XL_TAB), XL_HEAD).forEach(function (r, i) { if (r[0]) m[fbKey_(r[0])] = { i: i, r: [r[2], r[4], r[5]].some(function (x) { return x && x.slice(0, 10) >= tu; }) ? r : null }; });
  return m;
}
function xlBe_(h) { return vnKey_(h.t) + '|' + vnKey_(h.k); }
function xlDs_(gv, all) {
  var D = xlDong_(), nay = ymd_(new Date());
  return xlLop_().filter(function (c) { return all || c.gv === gv; }).map(function (c) {
    var r = (D[fbKey_(c.lop)] || {}).r, kq = {}; if (r) try { JSON.parse(r[3] || '[]').forEach(function (h) { kq[xlBe_(h)] = h; }); } catch (e) {}
    c.hs.forEach(function (h) { var x = kq[xlBe_(h)]; h.o = x ? x.o : null; h.nt = x ? x.nt : ''; h.x = x && x.x || ''; });
    c.gui = r ? r[2] : ''; c.nhac = r ? r[5] : ''; c.ai = r ? r[6] : ''; c.het = c.buoi >= c.tong && c.last <= nay ? 1 : 0; return c;
  });
}
function xl_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err }; var gv = clean_(d.gv, 60);
  return { ok: true, xl: xlDs_(gv, !!CENTER_ROLES[gv]) };
}
/* ghi 1 dòng của lớp; f(dòng) sửa dòng đang có hoặc dòng trống mới */
function xlGhi_(c, f) {
  var sh = gyTab_(XL_TAB, XL_HEAD), x = xlDong_()[fbKey_(c.lop)], r = x && x.r || [c.lop, c.gv, '', '[]', '', '', ''], e = f(r); if (e) return e;
  if (x) ddPut_(sh, x.i, r); else ddAdd_(sh, [r]); return null;
}
/* d.gui: gửi văn phòng (đủ mọi bé). Không có d.gui: lưu nháp khi bấm Để sau; lớp đã gửi thì không ghi nháp đè lên */
function xlLuu_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err }; var gv = clean_(d.gv, 60), k = fbKey_(clean_(d.lop, 60)), c = xlLop_().filter(function (x) { return fbKey_(x.lop) === k; })[0];
  if (!c || c.gv !== gv) return { ok: false, error: 'Lớp này không còn trong danh sách sắp kết khoá của cô. Tải lại trang nhé.' };
  var m = {}, thieu = '', nt = ''; (Array.isArray(d.hs) ? d.hs : []).slice(0, 60).forEach(function (h) { m[xlBe_({ t: clean_(h.t, 60), k: clean_(h.k, 30) })] = h; });
  var hs = c.hs.map(function (h) {
    var x = m[xlBe_(h)] || {}, o = [0, 1, 2].indexOf(x.o) >= 0 ? x.o : null, y = { t: h.t, k: h.k, o: o, nt: clean_(x.nt, 300) };
    if (o == null) thieu = thieu || h.k || h.t; else if (o && !y.nt) nt = nt || h.k || h.t; return y;
  });
  if (d.gui && thieu) return { ok: false, error: 'Chưa chọn kết quả cho bé ' + thieu + '.' };
  if (d.gui && nt) return { ok: false, error: 'Bé ' + nt + ' cần ghi chú lý do.' };
  return gyKhoa_(function () {
    var e = xlGhi_(c, function (r) { if (!d.gui && r[2]) return { ok: true }; var cu = {}; try { JSON.parse(r[3] || '[]').forEach(function (h) { cu[xlBe_(h)] = h.x; }); } catch (e2) {} hs.forEach(function (h) { if (cu[xlBe_(h)]) h.x = cu[xlBe_(h)]; }); r[1] = gv; r[3] = JSON.stringify(hs); r[4] = pdLuc_(); if (d.gui) r[2] = r[4]; });
    if (e && !e.ok) return e; SpreadsheetApp.flush(); return { ok: true, xl: xlDs_(gv, false) };
  });
}
function xlNhac_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err }; var k = fbKey_(clean_(d.lop, 60)), c = xlLop_().filter(function (x) { return fbKey_(x.lop) === k; })[0];
  if (!c) return { ok: false, error: 'Lớp này không còn trong danh sách sắp kết khoá. Tải lại trang nhé.' };
  return gyKhoa_(function () {
    var e = xlGhi_(c, function (r) { if (r[2]) return { ok: false, error: 'Giáo viên đã gửi kết quả lớp này rồi. Tải lại trang nhé.' }; r[5] = pdLuc_(); r[6] = ai_(d); });
    if (e) return e; SpreadsheetApp.flush(); return { ok: true, xl: xlDs_('', true) };
  });
}
/* ----- Xếp lớp: Văn phòng, Tổng xếp các bé của lớp sắp kết khoá vào lớp mới (office/xacnhan.js) -----
   xl_lop:  chương trình, giáo viên (SETTING) và các lớp đang mở (DS CHUONG TRINH) để chọn.
   xl_xep:  thêm các bé được chọn vào lớp mới như lop_up (chưa có lớp thì tạo luôn trong DS CHUONG TRINH), ghi vào dòng của lớp cũ bé nào đã xếp vào đâu (x).
            Tạo lớp mới thì các ô "CHỜ XẾP LỚP · lớp cũ" trên Lịch dạy đổi thành lớp mới, giữ ca và phòng; ô chờ chưa có thì tuần sau máy tự thêm lịch sẽ đổi (XL_NOI).
            d.nghi: bé không học tiếp, chỉ ghi lại, không đụng DS HS.
   xl_ket:  lớp đã học hết buổi và bé nào cũng đã xếp: đổi lớp cũ thành DONE, bỏ các ô chờ còn lại trên Lịch dạy. */
var XL_NGHI = 'Không học tiếp';
function xlLopMo_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var ss = SpreadsheetApp.openById(DSHS_ID), ro = roster_(), ct = [], gv = [];
  rowsOf_(ss, 'SETTING', 7, 2).forEach(function (r) { if (r[0].trim()) ct.push({ id: r[0].trim(), buoi: +r[2] || 0, hp: money_(r[3]), tl: money_(r[4]) }); if (r[6].trim() && !/\bTA$/i.test(r[6].trim())) gv.push(r[6].trim()); });
  var lop = rowsOf_(ss, 'DS CHUONG TRINH', 10, 2).filter(function (r) { return r[0].trim() && r[9].trim().toUpperCase() === 'NOT' && !btLa_(r[0]); }).map(function (r) { return { id: r[0].trim(), lich: dsLop_(r[0]), ct: r[1].trim(), gv: r[8].trim(), hs: (ro[dsKey_(r[0])] || []).length }; });
  return { ok: true, ct: ct, gv: gv, lop: lop };
}
/* mã lớp đang mở trong DS CHUONG TRINH của 1 lớp trên lịch dạy; không có đúng 1 lớp thì '' */
function xlMa_(ss, lop) {
  var k = fbKey_(lop), k2 = /^GRF/.test(k) ? k.replace(/^GRF/, '') : 'GRF' + k, ids = rowsOf_(ss, 'DS CHUONG TRINH', 10, 2).filter(function (r) { return r[0].trim() && r[9].trim().toUpperCase() === 'NOT'; }).map(function (r) { return r[0].trim(); });
  var a = ids.filter(function (i) { return dsKey_(i) === k; }); if (!a.length) a = ids.filter(function (i) { return dsKey_(i) === k2; });
  return a.length === 1 ? a[0] : '';
}
function xlTim_(d) { var k = fbKey_(clean_(d.lop, 60)); return xlLop_().filter(function (x) { return fbKey_(x.lop) === k; })[0]; }
/* ghi bé nào đã xếp vào đâu ở dòng của lớp cũ */
function xlDaXep_(c, be, ten) {
  return gyKhoa_(function () {
    var e = xlGhi_(c, function (r) {
      var L = []; try { L = JSON.parse(r[3] || '[]'); } catch (e2) {}
      be.forEach(function (h) { var x = L.filter(function (y) { return xlBe_(y) === xlBe_(h); })[0]; if (!x) { x = { t: h.t, k: h.k, o: null, nt: '' }; L.push(x); } x.x = ten; });
      r[3] = JSON.stringify(L); r[4] = pdLuc_();
    });
    SpreadsheetApp.flush(); return e;
  });
}
function xlNoi_() { try { return JSON.parse(PropertiesService.getScriptProperties().getProperty('XL_NOI') || '{}'); } catch (e) { return {}; } }
function xlNoiDat_(cu, z) {
  var M = xlNoi_(), han = lcAdd(ymd_(new Date()), -120); Object.keys(M).forEach(function (k) { if (!(M[k].at >= han)) delete M[k]; });
  z.cu = cu; z.at = ymd_(new Date()); M[fbKey_(cu)] = z; PropertiesService.getScriptProperties().setProperty('XL_NOI', JSON.stringify(M));
}
/* đổi các ô "CHỜ XẾP LỚP · lớp cũ" thành lớp mới đã xếp (hoặc bỏ ô khi lớp cũ không mở lớp nối tiếp); trả về số ô đã đổi. Người gọi giữ khoá. */
function xlNoiGhi_(ai) {
  var M = xlNoi_(), ks = Object.keys(M); if (!ks.length) return 0;
  var book = SpreadsheetApp.openById(SCHED_ID), mon = lichMon_(ymd_(new Date())), tu = lcAdd(mon, -42), den = lcAdd(mon, 90), tabs = lichTabs_(book, tu, den), cells = lichCells_(tabs, tu, den), ch = [];
  ks.forEach(function (k) {
    var z = M[k], W = cells.filter(function (c) { var p = lcParse(c.t); return p.k === 'cho' && fbKey_(p.cu) === k && c.d >= z.tu; }).sort(lcCmp_); if (!W.length) return;
    if (!z.ten) { W.forEach(function (c) { ch.push({ d: c.d, r: c.r, cu: c.t, moi: '', p: c.p, p2: c.p }); }); return; }
    var cung = cells.filter(function (c) { var p = lcParse(c.t); return p.k === 'lop' && p.ten === z.ten && c.d < W[0].d; }).sort(lcCmp_), truoc = cung.filter(function (c) { return !lcIsOff(c.t); }).pop();
    var had = cung.filter(function (c) { var p = lcParse(c.t); return p.test && !p.off; }).map(function (c) { return lcParse(c.t).n; });
    var t = truoc ? lcBump(truoc.t, had) : lcBuild({ hs: z.hs, ten: z.ten, n: 1, cd: lcTopic(z.ten, 1), gv: z.gv, test: lcTests(z.ten, '', []).indexOf(1) >= 0 }), first = true, ngay = '', het = false;
    W.forEach(function (x) {
      if (het) return; var y = lcParse(x.t); if (!first && x.d !== ngay) t = lcBump(t, had);
      var q = lcParse(t); if (q.k !== 'lop') { het = true; return; } if (q.test && had.indexOf(q.n) < 0) had.push(q.n);
      first = !!y.off; if (!y.off) ngay = x.d;
      ch.push({ d: x.d, r: x.r, cu: x.t, moi: y.off ? lcOff(t, y.why) : t, p: x.p, p2: x.p });
    });
  });
  if (!ch.length) return 0;
  lichLogSheet_(true); var e = lichWrite_(tabs, ch); if (e) throw new Error(e);
  lichLogAdd_(ai, 'Xếp lớp: ghi lớp mới vào các ô chờ xếp lớp', { ch: ch }); return ch.length;
}
function xlXep_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err }; var c = xlTim_(d);
  if (!c) return { ok: false, error: 'Lớp này không còn trong danh sách sắp kết khoá. Tải lại trang nhé.' };
  var chon = {}; (Array.isArray(d.hs) ? d.hs : []).slice(0, 60).forEach(function (h) { chon[xlBe_({ t: clean_(h.t, 60), k: clean_(h.k, 30) })] = 1; });
  var be = c.hs.filter(function (h) { return chon[xlBe_(h)]; }); if (!be.length) return { ok: false, error: 'Chưa chọn bé nào.' };
  if (d.nghi) { var e0 = xlDaXep_(c, be, XL_NGHI); return e0 || { ok: true, xl: xlDs_('', true), n: be.length }; }
  var ss = SpreadsheetApp.openById(DSHS_ID), id = xlMa_(ss, c.lop);
  if (!id) return { ok: false, error: 'Chưa tìm được đúng một lớp ' + c.lop + ' đang mở trong DS CHUONG TRINH. Lớp này xếp ở mục Danh sách lớp nhé.' };
  var sh = ss.getSheetByName('DS HS'), all = sh.getRange(2, 1, sh.getLastRow() - 1, 20).getDisplayValues(), list = [], thieu = '';
  be.forEach(function (h) {
    var hit = []; all.forEach(function (r, i) {
      if (r[7].trim() !== id || isOff_(r[19])) return; var m = r[2].match(/^(.*?)\s*\(([^)]*)\)\s*$/), full = titleVi_((m ? m[1] : r[2]).trim()), nick = m ? tenNk_(m[2]) : '';
      if (vnKey_(full) === vnKey_(h.t) && vnKey_(nick) === vnKey_(h.k)) hit.push({ ten: r[2].trim(), row: i + 2 });
    });
    if (hit.length === 1) list.push(hit[0]); else thieu = thieu || h.k || h.t;
  });
  if (thieu) return { ok: false, error: 'Chưa tìm được đúng dòng của bé ' + thieu + ' trong DS HS. Tải lại trang rồi thử lại nhé.' };
  d.id = id; d.hs = list; d.done = 0; if (!d.ngay) d.ngay = ymd_(new Date());   /* dùng lại chính d: tài khoản riêng được nhận theo đúng đối tượng của lần gọi này */
  var w = lopUp_(d, true); if (!w.ok) return w;
  var moi = dsLop_(w.moi), e1 = xlDaXep_(c, be, moi), o = { ok: true, moi: moi, n: w.n, skip: w.skip, tao: w.tao, lich: 0 }; if (e1) return e1;
  if (w.tao) try {
    gyKhoa_(function () { xlNoiDat_(c.lop, { ten: moi, gv: lcUp_(String(d.cogiao).replace(/\./g, '')), hs: w.n, tu: ymd_(new Date()) }); o.lich = xlNoiGhi_(ai_(d)); });
  } catch (e) { o.loiLich = String(e && e.message || e).slice(0, 200); }
  o.xl = xlDs_('', true); return o;
}
function xlKet_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err }; var c = xlTim_(d);
  if (!c) return { ok: false, error: 'Lớp này không còn trong danh sách sắp kết khoá. Tải lại trang nhé.' };
  c = xlDs_('', true).filter(function (x) { return x.lop === c.lop; })[0];
  if (!c.het) return { ok: false, error: 'Lớp ' + c.lop + ' chưa học hết buổi cuối, chưa kết khoá được.' };
  var con = c.hs.filter(function (h) { return !h.x; })[0]; if (con) return { ok: false, error: 'Bé ' + (con.k || con.t) + ' chưa được xếp lớp.' };
  var id = xlMa_(SpreadsheetApp.openById(DSHS_ID), c.lop); if (!id) return { ok: false, error: 'Chưa tìm được đúng một lớp ' + c.lop + ' đang mở trong DS CHUONG TRINH.' };
  d.id = id; d.done = 1; var w = lopEnd_(d, true); if (!w.ok) return w;
  var o = { ok: true, lich: 0 };
  try { gyKhoa_(function () { var M = xlNoi_(); if (!M[fbKey_(c.lop)]) xlNoiDat_(c.lop, { ten: '', tu: ymd_(new Date()) }); o.lich = xlNoiGhi_(ai_(d)); }); } catch (e) { o.loiLich = String(e && e.message || e).slice(0, 200); }
  o.xl = xlDs_('', true); return o;
}
/* ===== 🏆 Vinh danh học sinh =====
   Văn phòng, Tổng ghi ở thẻ của bé (office/vinhdanh.js) → giáo viên của lớp thấy trong chuông → ngày bé có lớp, ô lớp nhắc chụp ảnh tới khi có người bấm Đã chụp.
   Bé chuyển lớp, lên lớp thì lời nhắc đi theo lớp đang học. Xoá chỉ ghi giờ vào cột Đã xoá, không mất dòng. */
var VH_TAB = '🏆 Vinh danh', VH_HEAD = ['Mã', 'Lúc ghi', 'Họ tên', 'Nickname', 'Lớp', 'Giáo viên', 'Thành tích', 'Ngày nhận giải', 'Người ghi', 'Đã chụp lúc', 'Người chụp', 'Đã xoá lúc'];
var VH = { id: 0, at: 1, ten: 2, nick: 3, lop: 4, gv: 5, nd: 6, ngay: 7, ai: 8, chup: 9, aichup: 10, xoa: 11 };
function vhRows_() { return ddRows_(gyTab_(VH_TAB), VH_HEAD); }
function vhKhoa_(ten, nick) { return vnKey_(ten) + '|' + vnKey_(nick); }
/* b.lop không có dấu cách = lớp chưa có trên lịch dạy (chỉ là khoá so tên): giữ tên lớp đã ghi */
function vhOut_(r, b) { return { id: r[VH.id], at: r[VH.at], ten: r[VH.ten], nick: r[VH.nick], lop: b && (/\s/.test(b.lop) || !sameClass_(b.lop, r[VH.lop])) ? b.lop : r[VH.lop], gv: b && b.gv || r[VH.gv], nd: r[VH.nd], ngay: r[VH.ngay], ai: r[VH.ai], chup: r[VH.chup], aichup: r[VH.aichup], hoc: b ? 1 : 0 }; }
/* mọi vinh danh chưa chụp + ghi hoặc chụp trong 30 ngày qua; hoc = 0: bé không còn trong lớp nào đang mở */
function vhDs_(gv, all) {
  var rows = vhRows_().filter(function (r) { return r[VH.id] && !r[VH.xoa]; }); if (!rows.length) return [];
  var tu = lcAdd(ymd_(new Date()), -30), m = {};
  pdBe_(pdLich_()).forEach(function (b) { var k = vhKhoa_(b.ten, b.nick); (m[k] = m[k] || []).push(b); });
  return rows.filter(function (r) { return !r[VH.chup] || r[VH.at].slice(0, 10) >= tu || r[VH.chup].slice(0, 10) >= tu; }).map(function (r) {
    var a = m[vhKhoa_(r[VH.ten], r[VH.nick])] || [], cung = function (f) { return a.filter(f)[0]; };
    return vhOut_(r, cung(function (b) { return fbKey_(b.lop) === fbKey_(r[VH.lop]); }) || cung(function (b) { return sameClass_(b.lop, r[VH.lop]); }) || a[0]);
  }).filter(function (x) { return all || x.gv === gv; }).reverse();
}
function vhBe_(ten) {
  var k = vhKhoa_(hsBare_(ten), (String(ten).match(/\(([^)]*)\)/) || ['', ''])[1]);
  return vhRows_().filter(function (r) { return r[VH.id] && !r[VH.xoa] && vhKhoa_(r[VH.ten], r[VH.nick]) === k; }).reverse().map(function (r) { return vhOut_(r); });
}
/* cho báo cáo giáo viên: { 'Ms. Lan': [{ be, lop, nd, ngay }] }, tính cho cô dạy bé lúc ghi, theo ngày nhận giải (không có thì ngày ghi).
   cu = true (Dashboard): giải trước BC_NAM cũng nằm ở năm BC_NAM; trang giáo viên chỉ có giải trong năm. */
function vhNam_(nam, cu) {
  var o = {}, ngay = function (r) { return r[VH.ngay] || r[VH.at].slice(0, 10); };
  vhRows_().filter(function (r) { return r[VH.id] && !r[VH.xoa] && Math.max(cu ? BC_NAM : 0, +ngay(r).slice(0, 4)) === nam; }).sort(function (a, b) { return ngay(a) < ngay(b) ? -1 : ngay(a) > ngay(b) ? 1 : 0; }).forEach(function (r) {
    (o[r[VH.gv]] = o[r[VH.gv]] || []).push({ be: r[VH.ten] + (r[VH.nick] ? ' (' + r[VH.nick] + ')' : ''), lop: r[VH.lop], nd: r[VH.nd], ngay: r[VH.ngay] });
  });
  return o;
}
function vh_(d) { var err = auth_(d); if (err) return { ok: false, error: err }; var gv = clean_(d.gv, 60); return { ok: true, vd: vhDs_(gv, !!CENTER_ROLES[gv]) }; }
function vhLuu_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  var nd = clean_(d.nd, 160), ngay = String(d.ngay || ''), id = String(d.id || '');
  if (!nd) return { ok: false, error: 'Chọn hoặc ghi thành tích của bé trước nhé.' };
  if (ngay && !lichDay_(ngay)) return { ok: false, error: 'Ngày nhận giải chưa đúng.' };
  if (!/^[\w-]{8,40}$/.test(id)) return { ok: false, error: 'Tải lại trang rồi lưu lại nhé.' };
  return gyKhoa_(function () {
    var ss = SpreadsheetApp.openById(DSHS_ID), ds = ss.getSheetByName('DS HS'), row = hsFind_(ds, d); if (!row) return { ok: false, error: 'Danh sách học sinh vừa thay đổi. Tải lại trang rồi thử lại nhé.' };
    var ng = nguoiSua_(d, ss); if (ng.error) return { ok: false, error: ng.error };
    var r = ds.getRange(row, 1, 1, 9).getDisplayValues()[0], ten = titleVi_(hsBare_(r[2])), nick = tenNk_((r[2].match(/\(([^)]*)\)/) || ['', ''])[1]), lop = dsLop_(r[7]), c = pdTim_(pdLich_().m, lop);
    var sh = gyTab_(VH_TAB, VH_HEAD);
    if (!ddRows_(sh, VH_HEAD).some(function (x) { return x[VH.id] === id; }))   /* mạng chậm, bấm 2 lần: chỉ ghi 1 */
      ddAdd_(sh, [[id, pdLuc_(), ten, nick, c ? c.lop : lop, c && c.gv || teacherOf_(r[8].toUpperCase()) || '', nd, ngay, ng.ten, '', '', '']]);
    return { ok: true, be: vhBe_(r[2]), vd: vhDs_('', true) };
  });
}
function vhSua_(id, fn) {
  var sh = gyTab_(VH_TAB), rows = ddRows_(sh, VH_HEAD), i = -1; rows.forEach(function (r, j) { if (r[VH.id] === String(id) && !r[VH.xoa]) i = j; });
  if (!id || i < 0) return false; fn(rows[i]); nkVe_(rows[i][VH.ten], rows[i][VH.nick], rows[i][VH.lop]); ddPut_(sh, i, rows[i]); return true;
}
var VH_MAT = 'Không tìm thấy vinh danh này. Tải lại trang rồi thử lại nhé.';
function vhXoa_(d) {
  var err = thuStaff_(d); if (err) return { ok: false, error: err };
  return gyKhoa_(function () { var ten = ''; return vhSua_(d.id, function (r) { r[VH.xoa] = pdLuc_(); ten = r[VH.ten] + (r[VH.nick] ? ' (' + r[VH.nick] + ')' : ''); }) ? { ok: true, be: vhBe_(ten), vd: vhDs_('', true) } : { ok: false, error: VH_MAT }; });
}
/* co = 1: đã chụp, 0: bấm nhầm, nhắc lại. Giáo viên chỉ bấm được cho bé lớp mình */
function vhChup_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err }; var gv = clean_(d.gv, 60), all = !!CENTER_ROLES[gv];
  return gyKhoa_(function () {
    if (!all && !vhDs_(gv, false).some(function (x) { return x.id === String(d.id); })) return { ok: false, error: VH_MAT };
    return vhSua_(d.id, function (r) { if (!d.co) r[VH.chup] = r[VH.aichup] = ''; else if (!r[VH.chup]) { r[VH.chup] = pdLuc_(); r[VH.aichup] = ai_(d); } }) ? { ok: true, vd: vhDs_(gv, all) } : { ok: false, error: VH_MAT };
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
  var dd = [], bu = {};   /* điểm danh từng buổi, ở mọi lớp */
  try {
    ddRows_(ddTab_(PD_TAB, PD_HEAD), PD_HEAD).forEach(function (r) { if (r[PD.st] === PD_XONG && vnKey_(r[PD.ten]) === me) bu[r[PD.vang]] = r[PD.ngay]; });
    dd = ddRows_(ddTab_(DD_TAB, DD_HEAD), DD_HEAD).filter(function (r) { return vnKey_(r[DD.ten]) === me; }).map(function (r) { return [r[DD.ngay], r[DD.lop], r[DD.buoi], r[DD.kq] === DD_VANG ? 'v' : 'c', r[DD.kq] === DD_VANG ? bu[r[DD.ngay]] || '' : '']; }).sort(function (a, b) { return a[0] < b[0] ? 1 : -1; });
  } catch (e) {}
  var vd = []; try { vd = vhBe_(d.ten); } catch (e) {}
  return { ok: true, lop: lop, hw: hw, pnx: pnx, fb: fb, fee: fee, dd: dd, vd: vd };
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
      var cell = String(values[r][c] || ''); if (lcIsOff(cell) || !/\[|PHỤ ĐẠO|BỔ TRỢ/i.test(cell)) continue;
      var dm = String(dates[c] || '').match(/(\d+)\s*-\s*tháng\s*(\d+)/i); if (!dm || +dm[2] !== month) continue;
      var lines = cell.split('\n'), one = lines[0].trim(), rest = lines.slice(1).join(' ');
      var who = (rest || one).toUpperCase().match(/\bMS\.?\s*[^\s\-+\[]+(?:\s+[^\s\-+\[]+)*/), gv = who ? lgName_(who[0].replace(/\s*TEST.*$/, '')) : '';
      var tas = lcTas_(cell);
      var sm = one.match(/^\s*(?:\[[^\]]*\]\s*)?(\d+)\s*(?:_|(?=\s[A-ZÀ-Ỹ]))/), nums = one.match(/\[(\d+)\]/g);
      var extra = /PHỤ ĐẠO|BỔ TRỢ/i.test(one);
      var lm = !extra && one.match(LEVEL_RE);
      out.push({ ngay: year + '-' + ('0' + month).slice(-2) + '-' + ('0' + dm[1]).slice(-2), thu: WD[String(head[c] || '').trim().toLowerCase()] || '',
        gio: cur[0] ? cur[0] + ' - ' + cur[1] : '', phong: String((values[r] || [])[c + 1] || '').trim(),
        lop: lm ? lm[1].toUpperCase().replace(/\s*-\s*/g, ' ').replace('TYNIKIDS', 'TINYKIDS').replace(/\s+/g, ' ').replace(/([A-D]) (\d)/, '$1$2') : (/BỔ TRỢ/i.test(one) ? one.replace(/\s+-\s.*$/, '') : one).replace(/\s*\[.*$/, '').trim(),
        cd: /PHỤ ĐẠO/i.test(one) ? LG_PD : lgLevel_(one), buoi: nums ? +nums[extra ? 0 : nums.length - 1].replace(/\D/g, '') : '', gv: gv, tas: tas.map(function (t) { return t + ' TA'; }), hs: sm ? +sm[1] : 0, test: !extra && /\bTEST\b/i.test(cell), d15: /\[[^\]]*\b15\s*_?\s*(?:D|T|_)/i.test(one) });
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
function lgCalc_(sessions, rates, base, log, tests, rieng) {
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
    var x = { ngay: s.ngay, thu: s.thu, gio: s.gio, phong: s.phong, lop: s.lop, cd: s.cd, buoi: s.buoi, hs: hs, test: s.test, cham: !!l, bonus: l && s.cd !== LG_PD ? l.bonus : 0, ct: l ? l.ct : 0 };   /* phụ đạo: không có bonus, kể cả khi dòng chấm công lỡ ghi */
    var kt = gv + '|' + lgKey_(s.lop) + '|' + s.buoi;
    if (s.test && gv && !daTest[kt]) {
      daTest[kt] = 1; var tb = lgTestBonus_(s, tests || {});
      if (!x.bonus) { x.bonus = tb.tien; x.tu = true; x.ro = tb.ro; } else if (tb.ro && x.bonus !== tb.tien) x.quy = tb.tien;
    }
    if (gv) { var p = lgRieng_(rieng, s, 'GV', gv) || lgRate_(rates, base, gv, s.cd, hs); x.gia = p.gia; x.ok = p.ok; put(person(gv, 'GV'), x); }
    (s.tas || []).forEach(function (t) {
      var ten = lgName_(t), g = lgRieng_(rieng, s, 'TA', ten) || { gia: base[ten] || 0, ok: !!base[ten] };
      put(person(ten, 'TA'), { ngay: s.ngay, thu: s.thu, gio: s.gio, phong: s.phong, lop: s.lop, cd: 'Trợ giảng', buoi: s.buoi, hs: hs, cham: !!l, bonus: 0, ct: 0, gia: g.gia, ok: g.ok });
    });
  });
  var ds = Object.keys(by).map(function (k) { var o = by[k]; o.tong = o.tiet + o.bonus + o.ct; return o; });
  ds.sort(function (a, b) { return a.vt === b.vt ? b.tong - a.tong : a.vt === 'GV' ? -1 : 1; });
  /* dòng chấm công có tiền mà không khớp buổi nào trong Lịch dạy: báo ra, không tự cộng */
  var lac = log.filter(function (x) { return !used[x._i]; }).map(function (x) { return { ngay: x.ngay, lop: x.lop, gv: x.gv, bonus: x.bonus, ct: x.ct }; });
  /* buổi có trong Lịch dạy mà ô không ghi tên giáo viên */
  var trong = sessions.filter(function (s) { return !s.gv; }).map(function (s) { return { ngay: s.ngay, gio: s.gio, lop: s.lop }; });
  return { ds: ds, lac: lac, trong: trong };
}
/* Lương riêng của lớp phụ đạo, nhập ở mục Lịch dạy (tài khoản Tổng), lưu ở tab LUONG PHU DAO cùng file với LUONG GV.
   Mỗi dòng: từ ngày, đến ngày (trống = về sau), thứ, giờ bắt đầu ca, GV/TA, tên, lương 1 buổi. Dòng dưới cùng còn hiệu lực là dòng được dùng; lương 0 = quay về giá chung. */
var PDL_TAB = 'LUONG PHU DAO', PDL_HEAD = ['Lúc nhập', 'Tài khoản', 'Từ ngày', 'Đến ngày', 'Thứ', 'Ca', 'Vai trò', 'Tên', 'Lương 1 buổi', 'Đã huỷ'];
function pdlRows_(ss) {
  return rowsOf_(ss, PDL_TAB, PDL_HEAD.length, 2).filter(function (r) { return r[2] && r[7] && !r[9]; }).map(function (r) { return { tu: r[2], den: r[3], thu: r[4], ca: r[5], vt: r[6], ten: lvKhoa_(r[7]), gia: money_(r[8]) }; });
}
function pdlTim_(rows, ngay, ca, vt, ten) {
  var k = lvKhoa_(ten), t = WD_ORDER[(lcDay_(ngay) + 6) % 7];
  return (rows || []).filter(function (r) { return r.vt === vt && r.ten === k && r.thu === t && r.ca === ca && r.tu <= ngay && (!r.den || ngay <= r.den); }).pop() || null;
}
function lgRieng_(rows, s, vt, ten) { var r = s.cd === LG_PD ? pdlTim_(rows, s.ngay, s.gio.slice(0, 5), vt, ten) : null; return r && r.gia ? { gia: r.gia, ok: true } : null; }
/* kiểm tra lương gửi từ web; null = sai */
function pdlClean_(a) {
  if (!Array.isArray(a) || a.length > 60) return null; var out = [];
  for (var i = 0; i < a.length; i++) {
    var x = a[i] || {}, o = { tu: String(x.tu), den: String(x.den || ''), ca: String(x.ca), vt: String(x.vt), ten: lcUp_(x.ten), gia: Number(x.gia) };
    if (!lichDay_(o.tu) || (o.den && !lichDay_(o.den)) || !/^\d\d:\d\d$/.test(o.ca) || !/^(GV|TA)$/.test(o.vt) || !/^[A-ZÀ-Ỹ][A-ZÀ-Ỹ. ]{0,39}$/.test(o.ten) || !(o.gia >= 0 && o.gia <= 5e6)) return null;
    o.gia = Math.round(o.gia); out.push(o);
  }
  return out;
}
/* ghi lương; trả về [[dòng, dấu]] để hoàn tác. Lương 0 chỉ ghi khi đang có lương riêng cần bỏ */
function pdlGhi_(ai, a) {
  var ss = SpreadsheetApp.openById(DSHS_ID), cu = pdlRows_(ss), luc = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss');
  var rows = a.filter(function (x) { var c = pdlTim_(cu, x.tu, x.ca, x.vt, x.ten); return x.gia ? !c || c.gia !== x.gia || (c.den && c.den !== x.den) : c && c.gia; })
    .map(function (x) { return [luc, ai, x.tu, x.den, WD_ORDER[(lcDay_(x.tu) + 6) % 7], x.ca, x.vt, x.ten, x.gia, '']; });
  if (!rows.length) return [];
  var sh = lichSide_(ss, PDL_TAB, PDL_HEAD), n = sh.getLastRow() + 1;
  sh.getRange(n, 1, rows.length, PDL_HEAD.length).setNumberFormat('@').setValues(rows.map(function (r) { return r.map(String); }));
  return rows.map(function (r, i) { return [n + i, r[0] + '|' + r[7]]; });
}
function pdlHuy_(a, ai) {
  var sh = SpreadsheetApp.openById(DSHS_ID).getSheetByName(PDL_TAB); if (!sh) return;
  a.forEach(function (x) { if (x[0] > sh.getLastRow()) return; var r = sh.getRange(x[0], 1, 1, PDL_HEAD.length).getDisplayValues()[0]; if (r[0] + '|' + r[7] === x[1]) sh.getRange(x[0], 10).setValue(Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm') + ' ' + ai); });
}
function luong_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  if (!CENTER_ROLES[clean_(d.gv, 60)]) return { ok: false, error: 'Tài khoản này không xem được bảng lương.' };
  if (d.hs && CENTER_ROLES[clean_(d.gv, 60)] !== 'admin') return { ok: false, error: 'Tài khoản này không xem được hồ sơ.' };   /* assign/hoso.gs hỏi nhờ */
  var e2 = luMa_(d); if (e2) return { ok: false, pinError: e2 };
  var ym = String(d.thang || '').match(/^(20\d\d)-(\d\d)$/); if (!ym || +ym[2] < 1 || +ym[2] > 12) return { ok: false, error: 'Sai tháng.' };
  var book = SpreadsheetApp.openById(SCHED_ID);   /* năm 2026: THANG 12; từ 2027: THANG 1.2027 */
  var sh = +ym[1] >= LICH_NAM && book.getSheetByName(lichTabName_(ym[1], ym[2])); if (!sh) return { ok: false, error: 'Chưa có lịch dạy tháng ' + (+ym[2]) + '/' + ym[1] + '.' };
  var ss = SpreadsheetApp.openById(DSHS_ID), base = {};
  rowsOf_(ss, 'SETTING', 8, 2).forEach(function (r) { if (r[6]) base[lgName_(r[6])] = money_(r[7]); });
  var log = rowsOf_(ss, 'CHAM_CONG_LOG', 14, 2).map(function (r) {
    return { ngay: dmy_(r[1]), ca: r[2], lop: r[3], buoi: r[5], gv: r[6], ss: +r[7] || 0, bonus: money_(r[9]), ct: money_(r[10]) };
  }).filter(function (x) { return x.ngay.slice(0, 7) === ym[0]; });
  var val = sh.getDataRange().getDisplayValues(), tests = lgTests_(val, {});
  /* 2 tháng trước để biết các buổi test trước của lớp */
  [1, 2].forEach(function (k) { var q = new Date(+ym[1], ym[2] - 1 - k, 1), t = q.getFullYear() >= LICH_NAM && book.getSheetByName(lichTabName_(q.getFullYear(), q.getMonth() + 1)); if (t) lgTests_(t.getDataRange().getDisplayValues(), tests); });
  var out = lgCalc_(lgSessions_(val, +ym[1], +ym[2]), lgRates_(rowsOf_(ss, 'LUONG GV', 6, 1)), base, log, tests, pdlRows_(ss));
  out.ok = true; out.thang = ym[0]; return out;
}

/* ===== 🔒 Lương Văn phòng: giờ làm lấy từ file LỊCH LÀM VIỆC TEAM VP, giá một giờ ở SETTING cột J-K =====
   Ai hưởng lương tháng cố định thì mức lương do Văn phòng nhập ngay trong mục Tính lương (sau mã riêng),
   lưu trong Script Properties, không ghi vào code hay Google Sheet. Mức nhập cho tháng nào thì dùng từ tháng đó trở đi. */
/* mức lương tháng ghi sẵn một lần khi dán code, vd { ma: '2026-12a', thang: '2026-12', muc: { HOAI: <số tiền> } }.
   Trên GitHub để null vì kho code này ai cũng xem được. Đã ghi rồi thì thôi, sau đó sửa ngay trong mục Tính lương. */
var LUONG_DAU = null;
/* người hưởng lương tháng cố định mà không có tên trong lịch làm việc văn phòng: hiện thêm một dòng từ tháng bắt đầu có mức lương */
var LUONG_NGOAI = ['MS GIANG'];
function lvDau_(P) {
  if (!LUONG_DAU || P.getProperty('LUONG_DAU') === LUONG_DAU.ma) return;
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    if (P.getProperty('LUONG_DAU') === LUONG_DAU.ma) return;
    var muc = JSON.parse(P.getProperty('LUONG_VP') || '{}'); Object.keys(LUONG_DAU.muc).forEach(function (k) { (muc[k] = muc[k] || {})[LUONG_DAU.thang] = LUONG_DAU.muc[k]; });
    P.setProperty('LUONG_VP', JSON.stringify(muc)); P.setProperty('LUONG_DAU', LUONG_DAU.ma);
  } finally { lock.releaseLock(); }
}
var VP_LICH_ID = '1l4YUAiAHo_k1ND0RXD79Km74JR0JvHA5tM1HbOlr8Lk';
function lvPhut_(s) { var m = String(s || '').match(/^(\d{1,2}):(\d\d)/); return m ? +m[1] * 60 + +m[2] : -1; }
/* "QUYNH", "QUỲNH TA" -> "QUYNH"; "Ms Hoài" -> "HOAI" */
function lvKhoa_(s) { return lgName_(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/Đ/g, 'D').replace(/^MS\.?\s+/, '').replace(/\s+TA$/, '').replace(/\s+/g, ''); }
/* dòng 3 là ngày, dòng 4 là tên, từ dòng 5: giờ vào và giờ ra ghi xen kẽ từ trên xuống; chỉ lấy ngày thuộc đúng tháng */
function lvCa_(val, ym) {
  var ca = [], loi = [], ten = [], ngay = '';
  for (var c = 1; c < (val[3] || []).length; c++) {
    if (val[2][c]) ngay = dmy_(val[2][c]);
    var n = String(val[3][c] || '').trim(); if (!n || ngay.slice(0, 7) !== ym) continue;
    if (ten.indexOf(n) < 0) ten.push(n);
    var g = []; for (var r = 4; r < val.length; r++) { var x = String(val[r][c] || '').trim(); if (lvPhut_(x) >= 0) g.push(x); }
    for (var i = 0; i + 1 < g.length; i += 2) {
      var p = lvPhut_(g[i + 1]) - lvPhut_(g[i]);
      if (p > 0) ca.push({ ngay: ngay, ten: n, vao: g[i], ra: g[i + 1], gio: p / 60 }); else loi.push({ ngay: ngay, ten: n, o: g[i] + ' - ' + g[i + 1] });
    }
    if (g.length % 2) loi.push({ ngay: ngay, ten: n, o: g[g.length - 1] });
  }
  return { ten: ten, ca: ca, loi: loi };
}
/* mức lương tháng đang áp dụng: lần nhập gần nhất tính đến tháng đó; 0 là quay về tính theo giờ */
function lvMuc_(o, ym) { var k = Object.keys(o || {}).filter(function (m) { return m <= ym; }).sort().pop(); return k ? o[k] : 0; }
function lvCalc_(lich, gia, muc, buoi, ym, homNay) {
  var ds = lich.ten.map(function (n) {
    var ca = lich.ca.filter(function (x) { return x.ten === n; }).map(function (x) { return { ngay: x.ngay, vao: x.vao, ra: x.ra, gio: x.gio }; });
    var S = function (f) { return ca.reduce(function (a, x) { return a + (f(x) ? x.gio : 0); }, 0); }, thang = lvMuc_(muc[lvKhoa_(n)], ym), g = gia[lvKhoa_(n)] || 0, gio = S(function () { return true; });
    return { ten: n, ds: ca, gio: gio, daLam: S(function (x) { return x.ngay <= homNay; }), gia: g, thang: thang, tong: thang || Math.round(gio * g) };
  });
  /* buổi dạy / trợ giảng đã tính ở lương giáo viên mà nằm trong giờ trực văn phòng: báo ra, không tự trừ */
  var trung = [];
  buoi.forEach(function (s) {
    var h = String(s.gio || '').match(/(\d{1,2}:\d\d)\D+(\d{1,2}:\d\d)/); if (!h) return;
    ds.forEach(function (o) {
      var ms = /^MS\b/.test(lgName_(o.ten)), ai = lvKhoa_(o.ten);
      if (!((s.tas || []).some(function (t) { return lvKhoa_(t) === ai; }) || (ms && s.gv && lvKhoa_(s.gv) === ai))) return;
      var p = o.ds.reduce(function (a, x) { return x.ngay !== s.ngay ? a : a + Math.max(0, Math.min(lvPhut_(h[2]), lvPhut_(x.ra)) - Math.max(lvPhut_(h[1]), lvPhut_(x.vao))); }, 0);
      if (p) trung.push({ ten: o.ten, ngay: s.ngay, gio: s.gio, lop: s.lop, phut: p });
    });
  });
  return { ds: ds, loi: lich.loi, trung: trung };
}
function luongVp_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  if (!CENTER_ROLES[clean_(d.gv, 60)]) return { ok: false, error: 'Tài khoản này không xem được bảng lương.' };
  var e2 = luMa_(d); if (e2) return { ok: false, pinError: e2 };
  var ym = String(d.thang || '').match(/^(20\d\d)-(\d\d)$/); if (!ym || +ym[2] < 1 || +ym[2] > 12) return { ok: false, error: 'Sai tháng.' };
  var book = SpreadsheetApp.openById(VP_LICH_ID), sh = book.getSheetByName('THANG ' + (+ym[2]) + '.' + ym[1]) || book.getSheetByName('THANG ' + (+ym[2]));
  var lich = sh ? lvCa_(sh.getDataRange().getDisplayValues(), ym[0]) : { ten: [] };
  /* người lương tháng (Ms Hoài) chỉ tô màu, không ghi giờ: lấy ca của họ từ vpMonth_, hàm này đọc cả màu */
  var vm = lich.ten.length ? vpMonth_(+ym[1], +ym[2]) : null, iso = function (x) { return Object.assign({}, x, { ngay: dmy_(x.ngay) }); };
  if (vm) { lich.ca = vm.ca.map(iso); lich.loi = vm.loi.map(iso); }
  if (!lich.ten.length) return { ok: false, error: 'Chưa có lịch làm việc văn phòng tháng ' + (+ym[2]) + '/' + ym[1] + '.' };
  var P = PropertiesService.getScriptProperties(), muc; lvDau_(P);
  var ngoai = LUONG_NGOAI.filter(function (n) { return !lich.ten.some(function (t) { return lvKhoa_(t) === lvKhoa_(n); }); });
  if (d.dat) {
    var ai = lich.ten.concat(ngoai).filter(function (n) { return n === d.dat.ten; })[0], so = Number(d.dat.muc);
    if (!ai || !(so === 0 || (so >= 1e6 && so <= 1e8))) return { ok: false, error: 'Mức lương tháng phải từ 1 triệu đến 100 triệu, hoặc 0 để tính theo giờ.' };
    var lock = LockService.getScriptLock(); lock.waitLock(10000);
    try { muc = JSON.parse(P.getProperty('LUONG_VP') || '{}'); var k = lvKhoa_(ai); (muc[k] = muc[k] || {})[ym[0]] = Math.round(so); P.setProperty('LUONG_VP', JSON.stringify(muc)); } finally { lock.releaseLock(); }
  } else muc = JSON.parse(P.getProperty('LUONG_VP') || '{}');
  ngoai = ngoai.filter(function (n) { return Object.keys(muc[lvKhoa_(n)] || {}).some(function (m) { return m <= ym[0]; }); }); lich.ten = lich.ten.concat(ngoai);
  var gia = {}; rowsOf_(SpreadsheetApp.openById(DSHS_ID), 'SETTING', 11, 2).forEach(function (r) { if (r[9]) gia[lvKhoa_(r[9])] = money_(r[10]); });
  var day = SpreadsheetApp.openById(SCHED_ID), nam = (day.getName().match(/20\d\d/) || [])[0], t = day.getSheetByName('THANG ' + (+ym[2]) + '.' + ym[1]) || ((!nam || nam === ym[1]) && day.getSheetByName('THANG ' + (+ym[2])));
  var homNay = Utilities.formatDate(new Date(), 'Asia/Ho_Chi_Minh', 'yyyy-MM-dd');
  var out = lvCalc_(lich, gia, muc, t ? lgSessions_(t.getDataRange().getDisplayValues(), +ym[1], +ym[2]) : [], ym[0], homNay);
  out.ds.forEach(function (o) { if (ngoai.indexOf(o.ten) >= 0) o.ngoai = true; });
  out.ok = true; out.thang = ym[0]; out.homNay = homNay; return out;
}

/* phần tính toán dùng chung với web (office/lich-core.js), sửa ở đó rồi chép lại */
/* LC-BEGIN */
var LC_NAME = /((?:GRF\s*-?\s*)?(?:PRE\s*STARTERS|STARTERS|MOVERS|FLYERS|KET|PET|FCE|CAE|TINYKIDS|TYNIKIDS|SMARTKIDS|SUPERKIDS)\s*-?\s*([A-D])\s*(\d+))/i;
/* chủ đề theo khoá: 8 buổi một chủ đề (lấy từ các lớp đã dạy trong file Lịch dạy 2026) */
var LC_TOPIC = {
  'TINYKIDS A': ['NUMBERS', 'COLORS', 'ALPHABET'], 'SMARTKIDS A': ['ACTIONS', 'SCHOOL THINGS', 'TOYS'], 'SMARTKIDS B': ['FAMILY', 'FEELINGS', 'ZOO ANIMALS'],
  'SUPERKIDS A': ['SHAPES', 'ABOUT ME', 'ALPHABET'], 'PRE STARTERS A': ['SCHOOL THINGS', 'TOYS', 'BODY'], 'PRE STARTERS B': ['JOBS', 'THE PARK', 'FAMILY'],
  'STARTERS A': ['CLOTHES', 'MY HOUSE', 'MY LUNCHBOX'], 'STARTERS B': ['MY FRIENDS + SHAPES', 'THE ZOO', 'FOOD AND DRINKS'], 'STARTERS C': ['MY BEDROOM', 'VERBS', 'THE BEACH'] };
var LC_NEXT = { TINYKIDS: 'SMARTKIDS', SMARTKIDS: 'PRE STARTERS', SUPERKIDS: 'STARTERS', 'PRE STARTERS': 'STARTERS', STARTERS: 'GRF STARTERS', 'GRF STARTERS': 'MOVERS', MOVERS: 'GRF MOVERS', 'GRF MOVERS': 'FLYERS', FLYERS: 'GRF FLYERS', 'GRF FLYERS': 'KET', KET: 'PET', 'GRF KET': 'PET', PET: 'FCE', 'GRF PET': 'FCE' };   /* giống NEXT trong office/center.js và bảng lộ trình. Cô chốt 28/12/2026: STARTERS C → GRF STARTERS A, GRF STARTERS C → MOVERS A */
var LC_CUOI = { TINYKIDS: 'A', SUPERKIDS: 'B', 'PRE STARTERS': 'B' };   /* khoá cuối của cấp độ, không ghi = C */
/* Cô chốt 28/12/2026: hết khoá thì lịch KHÔNG tự ghi tên khoá mới. Ô ghi "CHỜ XẾP LỚP · <lớp cũ>", giữ ca, phòng, cô; văn phòng xếp lớp xong mới có tên khoá mới. Không có ngoặc vuông nên bảng lương, danh sách lớp không đếm */
var LC_CHO = 'CHỜ XẾP LỚP · ';
var LC_24 = ['GRF MOVERS B32', 'GRF MOVERS B9'];   /* lớp còn học lộ trình cũ 24 buổi, giống giaovien/cls.js */
function lcUp_(s) { return String(s == null ? '' : s).toUpperCase().replace(/\s+/g, ' ').trim(); }
function lcName_(m) { return lcUp_(m).replace(/\s*-\s*/g, ' ').replace('TYNIKIDS', 'TINYKIDS').replace(/\s+/g, ' ').replace(/([A-D]) (\d)/, '$1$2'); }
function lcCourse_(ten) { return String(ten).replace(/\d+$/, ''); }              /* 'GRF STARTERS A36' → 'GRF STARTERS A' */
function lcTotal(ten) { return LC_24.indexOf(ten) >= 0 || /STARTERS|KIDS/.test(ten) ? 24 : 30; }
/* ô OFF: "OFF · lý do · 9_(LTM)_STARTERS B42 (23)" + dòng 2 tên cô. Ngoặc vuông đổi thành ngoặc tròn để bảng lương và danh sách lớp không đếm buổi này */
function lcIsOff(t) { return /^\s*OFF\b/i.test(String(t || '')); }
function lcOff(t, why) { return 'OFF · ' + String(why || 'nghỉ').replace(/[·\n\[\]]/g, ' ').trim() + ' · ' + String(t).replace(/\[/g, '(').replace(/\]/g, ')'); }
function lcOn(t) { return String(t).replace(/^\s*OFF\s*·[^·]*·\s*/i, '').replace(/\(/g, '[').replace(/\)/g, ']'); }
function lcWhy(t) { var m = String(t).match(/^\s*OFF\s*·\s*([^·]*?)\s*·/i); return m ? m[1] : ''; }
var LC_HS = /^(\s*(?:\[[^\]]*\]\s*)?)(\d+)(\s*_|\s(?=\s*[A-ZÀ-Ỹ]))/;
function lcParse(t) {
  var off = lcIsOff(t), s = off ? lcOn(t) : String(t || ''), li = s.split('\n'), one = li[0], rest = li.slice(1).join(' ').trim(), o = { off: off, why: off ? lcWhy(t) : '', one: one, rest: rest, k: '', ten: '', hs: '', n: 0, cd: '', gv: '', ta: '', tas: [], test: false };
  if (!s.trim()) return o;
  var m, h = one.match(LC_HS), nums = one.match(/\[(\d+)\]/g);
  if (/PHỤ ĐẠO/i.test(one)) o.k = 'pd';
  else if (/CHỜ XẾP LỚP/i.test(one)) { o.k = 'cho'; m = one.match(LC_NAME); o.cu = m ? lcName_(m[1]) : ''; o.ten = LC_CHO + o.cu; }
  else if (/BỔ TRỢ/i.test(one)) { o.k = 'bt'; o.ten = lcUp_(one.replace(/^\s*\d+\s*B?\s*_/i, '').replace(/\s+-\s.*$/, '').replace(/\s*\[.*$/, '')); o.n = nums ? +nums[0].replace(/\D/g, '') : 0; }
  else if (nums && (m = one.match(LC_NAME))) {
    o.k = 'lop'; o.ten = lcName_(m[1]); o.n = +nums[nums.length - 1].replace(/\D/g, ''); if (h) o.hs = +h[2];
    var x = one.slice(m.index + m[0].length).match(/^[\s\-_]*([^\[]*?)[\s\-_]*\[\d+\]/); o.cd = x ? lcUp_(x[1]) : '';
  } else o.k = 'khac';
  var src = rest || (o.k === 'lop' ? '' : one), w = lcUp_(src).match(/\bMS\.?\s*[^\s\-+\[]+(?:\s+[^\s\-+\[]+)*/);
  o.gv = w ? w[0].replace(/\s*\bTEST\b.*$/, '').trim() : '';
  o.tas = lcTas_(src); o.ta = o.tas[o.tas.length - 1] || '';
  o.test = o.k === 'lop' && /\bTEST\b/i.test(rest);
  return o;
}
/* các trợ giảng ghi ở cuối ô: "MS LAN + QUỲNH TA + VY TA" → ['QUỲNH', 'VY'] */
function lcTas_(s) { var o = [], m; s = lcUp_(s); while ((m = s.match(/(?:^|[\s+\-]+)([^\s\-+]+)\s+TA\s*$/))) { o.unshift(m[1]); s = s.slice(0, m.index); } return o; }
/* ô phụ đạo: PHỤ ĐẠO - MS LAN + QUỲNH TA + VY TA */
function lcPd(gv, tas) { return 'PHỤ ĐẠO - ' + lcUp_(gv) + (tas || []).map(function (t) { return ' + ' + lcUp_(t) + ' TA'; }).join(''); }
/* dòng 2 của ô */
function lcRest(gv, test, ta) { return (gv || '') + (test ? ' - TEST' : '') + (ta ? ' - ' + ta + ' TA' : ''); }
/* ghép ô mới từ các ô nhập trên web */
function lcBuild(f) { return (f.hs ? f.hs + '_' : '') + lcUp_(f.ten) + (f.cd ? ' - ' + lcUp_(f.cd) : '') + ' [' + (+f.n || 1) + ']\n' + lcRest(f.gv, f.test, f.ta); }
function lcSetHs(one, hs) { if (!hs) return one; return LC_HS.test(one) ? one.replace(LC_HS, '$1' + hs + '$3') : hs + '_' + one.replace(/^\s+/, ''); }
/* đổi tên khoá / chủ đề / số buổi trong dòng 1, giữ nguyên phần còn lại (mã [LTM], sĩ số…) */
function lcSetOne(one, ten, cd, n) {
  var m = one.match(LC_NAME); if (!m) return one;
  var tail = one.slice(m.index + m[0].length), x = tail.match(/^([\s\-_]*)([^\[]*?)([\s\-_]*)\[(\d+)\](.*)$/); if (!x) return one;
  var mid = lcUp_(x[2]) === lcUp_(cd) ? x[1] + x[2] + x[3] : cd ? ' - ' + lcUp_(cd) + ' ' : ' ';
  return one.slice(0, m.index) + (lcName_(m[1]) === ten ? m[0] : ten) + mid + '[' + n + ']' + x[5];
}
function lcTopic(ten, n) { var t = LC_TOPIC[lcCourse_(ten)]; return t ? t[Math.min(2, Math.floor((n - 1) / 8))] : ''; }
/* khoá tiếp theo, chỉ để gợi ý lúc xếp lớp, lịch không tự ghi: A → B → C, hết khoá cuối thì lên cấp theo bảng lộ trình (sách chính C → GRF A cùng cấp, GRF C → khoá A cấp kế tiếp), giữ số lớp */
function lcNextTen(ten) {
  var m = ten.match(/^(.+) ([A-D])(\d+)$/); if (!m) return ten;
  if (m[2] < (LC_CUOI[m[1]] || 'C')) return m[1] + ' ' + (m[2] === 'A' ? 'B' : 'C') + m[3];
  return (LC_NEXT[m[1]] || m[1]) + ' A' + m[3];
}
/* buổi TEST của khoá; had = các buổi đã test trong khoá này */
/* lớp KET, PET còn học lộ trình 2026 (cùng danh sách Y26 trong giaovien/cls.js); lớp KET, PET khác học Compact: Speaking test buổi 14, 30 */
var LC_Y26 = ['KET B5', 'KET B9', 'KET C9', 'KET C5', 'KET C6', 'PET C2', 'PET C3'];
function lcTests(ten, one, had) {
  if (lcTotal(ten) === 24) return [8, 16, 24];
  if (/^(KET|PET) /.test(ten) && LC_Y26.indexOf(ten) < 0) return [14, 30];
  var h = (had || []).filter(function (x) { return x < 28; });
  if (h.some(function (x) { return x >= 8 && x <= 12 || x >= 18; })) return [10, 20, 30];
  if (h.length || !/^GRF (MOVERS|FLYERS|KET|PET)/.test(ten) || /\[[^\]]*\b15/.test(one)) return [15, 30];
  return [10, 20, 30];
}
/* nội dung buổi kế tiếp của một ô (chưa ghi trợ giảng: để trống cho người xếp lịch chọn) */
function lcBump(t, had) {
  var p = lcParse(t), one = p.one;
  if (p.k === 'bt') return one.replace(/\[(\d+)\]/g, function (m, n) { return '[' + (+n + 1) + ']'; }) + '\n' + p.rest;
  if (p.k === 'pd') return lcRestNoTa_(one) + (p.rest ? '\n' + lcRestNoTa_(p.rest) : '');
  if (p.k !== 'lop') return lcOn(t);
  var ten = p.ten, n = p.n + 1; if (n > lcTotal(ten)) return LC_CHO + ten + '\n' + p.gv;
  var cd = lcTopic(ten, n) || p.cd; if (p.n && Math.floor((p.n - 1) / 8) === Math.floor((n - 1) / 8)) cd = p.cd || cd;
  return lcSetOne(one, ten, cd, n) + '\n' + lcRest(p.gv, lcTests(ten, one, had).indexOf(n) >= 0, '');
}
function lcRestNoTa_(s) { return s.replace(/(?:\s*[+\-]\s*[^\s+\-]+\s+TA)+\s*$/i, ''); }
function lcCmp_(a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : a.gio < b.gio ? -1 : a.gio > b.gio ? 1 : a.r - b.r; }
function lcDay_(d) { return new Date(d + 'T00:00:00Z').getUTCDay(); }
function lcAdd(d, n) { return new Date(Date.parse(d + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10); }
function lcId(c) { return c.d + '|' + c.r; }
/* gom các ô thành từng lớp, nối luôn khi lớp lên khoá mới (GRF STARTERS A36 [24] → MOVERS A36 [1]: cùng số lớp, cùng ca, cùng hàng hoặc cùng thứ) */
function lcSeries(cells) {
  var by = {}, out = [];
  cells.slice().sort(lcCmp_).forEach(function (c) { var p = lcParse(c.t); if (p.k !== 'lop' && p.k !== 'bt' && p.k !== 'cho') return; (by[p.ten] = by[p.ten] || { ten: p.ten, k: p.k, ds: [] }).ds.push({ c: c, p: p }); });
  var L = Object.keys(by).map(function (k) { return by[k]; }).sort(function (a, b) { return lcCmp_(a.ds[0].c, b.ds[0].c); });
  L.forEach(function (y) {
    var f = y.ds[0], so = (y.ten.match(/\d+$/) || [])[0], x = null;
    if (y.k === 'lop' && f.p.n === 1 || y.k === 'cho') x = out.filter(function (z) {
      var e = z.ds[z.ds.length - 1]; if (z.k !== 'lop' || (z.ten.match(/\d+$/) || [])[0] !== so || lcCmp_(e.c, f.c) >= 0 || y.k === 'cho' && f.p.cu !== z.ten) return false;
      return z.ds.slice(-6).some(function (u) { return y.ds.slice(0, 6).some(function (v) { return u.c.gio === v.c.gio && (u.c.r === v.c.r || lcDay_(u.c.d) === lcDay_(v.c.d)); }); });
    })[0];
    if (x) { x.ds = x.ds.concat(y.ds); x.ten = y.ten; } else out.push(y);
  });
  out.forEach(function (z) {
    /* kiểu cũ trong file: buổi nghỉ = ô không có tên cô, buổi sau lặp lại số buổi */
    z.ds.forEach(function (u, i) { var v = z.ds[i + 1]; u.nghi = u.p.off || (u.p.k === 'lop' && !u.p.gv && !u.p.ta && !!v && v.p.ten === u.p.ten && v.p.n === u.p.n); });
  });
  return out;
}
/* đơn vị buổi: 2 ca cùng ngày ghi cùng số buổi thì tính là 1 buổi */
function lcUnits_(ds) {
  var out = [];
  ds.forEach(function (u) { var e = out[out.length - 1], f = e && e[0]; if (f && f.c.d === u.c.d && f.p.ten === u.p.ten && f.p.n === u.p.n && f.nghi === u.nghi) e.push(u); else out.push([u]); });
  return out;
}
/* đặt nội dung buổi src vào ô dst: số buổi, chủ đề, TEST đi theo bài; cô dạy và sĩ số giữ theo ngày của ô dst */
function lcPut_(src, dst) {
  var a = lcParse(src), b = lcParse(dst); if (a.k === 'bt') return a.one + '\n' + b.rest; if (a.k === 'cho') return a.one + '\n' + (b.gv || a.gv);
  var rest = a.test ? lcRest(b.gv || a.gv, true, a.ta) : b.test ? b.gv : b.rest; if (!b.gv && !b.ta) rest = a.rest;
  return lcSetHs(a.one, b.hs || a.hs) + '\n' + rest;
}
function lcHad_(ds, ten) { return ds.filter(function (u) { return u.p.test && !u.nghi && u.p.ten === ten; }).map(function (u) { return u.p.n; }); }
/* xếp lại nội dung của một lớp từ ngày đầu tiên có thay đổi.
   off: { id ô: lý do } = nghỉ; on: { id ô: 1 } = dạy lại. Trả về [{ d, r, cu, moi }] */
function lcShiftOne_(z, off, on, out) {
  var U = lcUnits_(z.ds), i0 = -1;
  var hit = function (u, m) { return u.every(function (x) { return m[lcId(x.c)] != null; }); };
  /* ca đang OFF mà ca kia cùng ngày vẫn dạy: dạy lại thì theo bài của ca kia, không dời khoá */
  var kem = function (u) { return u[0].nghi && U.filter(function (v) { return !v[0].nghi && v[0].c.d === u[0].c.d && v[0].p.ten === u[0].p.ten && !hit(v, off); })[0]; };
  U.forEach(function (u) { var v = hit(u, on) && kem(u); if (v) u.forEach(function (x) { lcSet_(out, x.c, lcPut_(v[0].c.t, lcOn(x.c.t))); }); });
  U.forEach(function (u, i) { if (i0 < 0 && (!u[0].nghi && hit(u, off) || u[0].nghi && hit(u, on) && !kem(u))) i0 = i; });
  /* 1 trong 2 ca cùng buổi nghỉ: chỉ gạch ca đó, không dời khoá */
  U.forEach(function (u) { if (!u[0].nghi && !hit(u, off)) u.forEach(function (x) { if (off[lcId(x.c)] != null) lcSet_(out, x.c, lcOff(x.c.t, off[lcId(x.c)])); }); });
  if (i0 < 0) return;
  var R = U.slice(i0), bai = [], cho = [], last = null;
  R.forEach(function (u) {
    var back = u[0].nghi && hit(u, on) && !kem(u), nghi = !u[0].nghi && hit(u, off);
    if (!u[0].nghi) bai.push(u[0].c.t);
    if (nghi) u.forEach(function (x) { lcSet_(out, x.c, lcOff(x.c.t, off[lcId(x.c)])); });
    else if (!u[0].nghi || back) cho.push(u);
  });
  cho.forEach(function (u, i) {
    var src = bai[i];
    if (!src) src = last ? lcBump(last, lcHad_(z.ds, lcParse(last).ten)) : lcOn(u[0].c.t);
    u.forEach(function (x) { lcSet_(out, x.c, lcPut_(src, x.nghi ? lcOn(x.c.t) : x.c.t)); });
    last = src;
  });
}
function lcSet_(out, c, t) { if (t !== c.t) out.push({ d: c.d, r: c.r, cu: c.t, moi: t, p: c.p, p2: c.p }); }
function lcShift(cells, off, on) {
  var out = []; off = off || {}; on = on || {};
  lcSeries(cells).forEach(function (z) { lcShiftOne_(z, off, on, out); });
  cells.forEach(function (c) {   /* phụ đạo, ô khác: chỉ gạch, không dời */
    var p = lcParse(c.t), id = lcId(c); if (!p.k || p.k === 'lop' || p.k === 'bt' || p.k === 'cho') return;
    if (off[id] != null && !p.off) lcSet_(out, c, lcOff(c.t, off[id])); else if (on[id] && p.off) lcSet_(out, c, lcOn(c.t));
  });
  return out.sort(lcCmp2_);
}
function lcCmp2_(a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : a.r - b.r; }
/* tạo thêm lịch cho các ngày từ `tu` đến `den` theo tuần gần nhất đã có. nghi: { ngày: lý do } = trung tâm nghỉ. Trả về ô mới [{ d, r, gio, t, p }] */
function lcExtend(cells, tu, den, nghi) {
  nghi = nghi || {};
  var w0 = lcAdd(tu, -7), src = cells.filter(function (c) { return c.d >= w0 && c.d < tu && String(c.t + c.p).trim(); }), S = lcSeries(cells), of = {}, out = [];
  S.forEach(function (z) { z.ds.forEach(function (u) { of[lcId(u.c)] = z; }); });
  /* cô chính của ô: cô dạy nhiều nhất trong 4 tuần gần nhất cùng thứ, cùng hàng, cùng lớp (bỏ qua cô dạy thay 1 buổi) */
  function main(z, c) {
    var cnt = {}, best = '', d = lcDay_(c.d);
    z.ds.forEach(function (u) { if (u.c.r === c.r && lcDay_(u.c.d) === d && u.c.d > lcAdd(tu, -29) && u.p.gv) { cnt[u.p.gv] = (cnt[u.p.gv] || 0) + 1; if (!best || cnt[u.p.gv] >= cnt[best]) best = u.p.gv; } });
    return best;
  }
  var pos = []; for (var d = tu; d <= den; d = lcAdd(d, 1)) src.forEach(function (c) { if (lcDay_(c.d) === lcDay_(d)) pos.push({ d: d, r: c.r, gio: c.gio, p: c.p, s: c }); });
  pos.sort(lcCmp_);
  var st = [];   /* trạng thái từng lớp: { z, bai: nội dung sắp dạy } */
  function state(z) {
    var o = st.filter(function (x) { return x.z === z; })[0]; if (o) return o;
    var U = lcUnits_(z.ds), i = U.length - 1; while (i >= 0 && U[i][0].nghi) i--;
    var t = i >= 0 ? lcOn(U[i][0].c.t) : '', had = lcHad_(z.ds, i >= 0 ? U[i][0].p.ten : '');
    var next = i < U.length - 1 ? lcOn(U[i + 1][0].c.t) : lcBump(t, had);
    o = { z: z, bai: next, had: had, d: '', key: '' }; st.push(o); return o;
  }
  pos.forEach(function (x) {
    var c = x.s, p = lcParse(c.t), z = of[lcId(c)], t = '';
    if (z) {
      var o = state(z), same = o.d === x.d && o.src === c.d + p.n + p.ten; /* 2 ca cùng buổi trong ngày */
      var bai = same ? o.cu : o.bai, b = lcParse(bai), gv = main(z, c) || p.gv;
      t = b.k === 'cho' ? b.one + '\n' + gv : b.k === 'bt' ? b.one + '\n' + (gv || b.rest) : lcSetHs(b.one, p.hs || b.hs) + '\n' + lcRest(gv, b.test, '');
      if (!same) { o.cu = bai; o.d = x.d; o.src = c.d + p.n + p.ten; if (nghi[x.d] == null) { if (b.test) o.had = o.had.concat([b.n]); o.bai = lcBump(bai, o.had); if (lcParse(o.bai).ten !== b.ten) o.had = []; } }
    } else if (p.k) t = lcBump(c.t);
    if (p.k && nghi[x.d] != null) t = p.k === 'khac' ? '' : lcOff(t, nghi[x.d]);
    if (String(t + x.p).trim()) out.push({ d: x.d, r: x.r, gio: x.gio, t: t, p: x.p });
  });
  return out;
}
/* ngày kết thúc khoá đang học tính từ ô `id`: đếm tiếp theo thứ học của lớp nếu lịch chưa xếp tới */
function lcEnd(cells, id) {
  var z = lcSeries(cells).filter(function (x) { return x.k === 'lop' && x.ds.some(function (u) { return lcId(u.c) === id; }); })[0]; if (!z) return null;
  var i = 0; z.ds.forEach(function (u, j) { if (lcId(u.c) === id) i = j; });
  var ten = z.ds[i].p.ten, ds = z.ds.filter(function (u, j) { return u.p.ten === ten && !u.nghi; }), l = ds[ds.length - 1]; if (!l) return null;
  var tot = lcTotal(ten), n = l.p.n, d = l.c.d, W = {}; if (n >= tot) return { ten: ten, d: d, sure: true };
  z.ds.slice(-8).forEach(function (u) { W[lcDay_(u.c.d)] = 1; });
  for (var g = 0; n < tot && g < 400; g++) { d = lcAdd(d, 1); if (W[lcDay_(d)]) n++; }
  return { ten: ten, d: d, sure: false };
}
/* LC-END */

/* ===== 📋 Báo cáo giáo viên 2027 (office/baocao.js: mục trên Dashboard và trên trang giáo viên) =====
   Số tự động: số lớp, sĩ số, ngày nghỉ lấy từ Lịch dạy; ngày nghỉ và đi trễ lấy thêm từ file trong folder CHẤM CÔNG GIÁO VIÊN;
   phiếu nhận xét lấy từ tab "Phiếu nhận xét". Hoạt động trung tâm do tài khoản Tổng ghi.
   Học sinh đạt giải: tự lấy từ tab "🏆 Vinh danh" (vhNam_), kèm các dòng tài khoản Tổng ghi thêm.
   Tài khoản Tổng sửa ô nào thì ô đó dùng số sửa (tab "Sửa báo cáo"), bỏ sửa thì về số tự động. Giáo viên chỉ nhận báo cáo của mình.
   Tất cả nằm trong file BÁO CÁO GIÁO VIÊN 2027 (pnxBook_). Tháng đã qua 10 ngày thì số từ Lịch dạy được chốt ở tab "Số liệu tháng". */
var BC_NAM = 2027, CC_FOLDER = '1mFh9nwAIQshA4xvgWm1zYSx9PTCQY0-Z';
var BC_MUC = { lop: 'so', siso: 'so', nghi: 'so', tre: 'so', pnx: 'chu', hd: 'chu', giai: 'nam' };   /* so, chu: từng tháng; nam: cả năm (tháng 0) */
var BC_SUA = 'Sửa báo cáo', BC_SUA_HEAD = ['Năm', 'Giáo viên', 'Mục', 'Tháng', 'Nội dung', 'Người sửa', 'Lúc'];
var BC_PH = 'Phản hồi giáo viên', BC_PH_HEAD = ['Mã', 'Lúc', 'Giáo viên', 'Năm', 'Mục', 'Tháng', 'Phản hồi', 'Đã xử lý', 'Trả lời', 'Người trả lời'];
var BC_THANG = 'Số liệu tháng', BC_THANG_HEAD = ['Tháng', 'Chốt lúc', 'Dữ liệu (đừng sửa tay)'];
var CC_TAB = 'Chấm công đã đọc', CC_HEAD = ['Mã file', 'Tên file', 'File sửa lúc', 'Dữ liệu (đừng sửa tay)'];
function bcTab_(name, head, make) {
  var ss = pnxBook_(), sh = ss.getSheetByName(name);
  if (!sh && make) { sh = ss.insertSheet(name); sh.getRange(1, 1, sh.getMaxRows(), head.length).setNumberFormat('@'); sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#fff3c4'); sh.setFrozenRows(1); }
  return sh;
}
/* giữ xuống dòng, bỏ gạch đầu dòng và dấu có thể thành công thức */
function bcChu_(s, n) { return String(s == null ? '' : s).replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f]/g, ' ').replace(/^[ \t]*[-•][ \t]+/gm, '').replace(/^[\s=+\-@']+/, '').replace(/\s+$/, '').slice(0, n); }
function bcThang2_(y, m) { return y + '-' + ('0' + m).slice(-2); }

/* cells: lichCells_ từ đầu tháng tới 35 ngày sau cuối tháng; trung = ngày trung tâm nghỉ.
   Trả { gv: { 'Ms. Lan': { lop: [[tên, sĩ số]], nghi: [ngày] } }, het: [[lớp, cô, ngày test]] }.
   Lớp thuộc về cô dạy nhiều buổi nhất trong tháng. Lớp lên khoá giữa tháng (STARTERS B51 sau STARTERS A51) chỉ tính một lớp, như báo cáo 2026. */
function bcTinh_(cells, ym, nay, trung) {
  var lop = {}, cuoi = {}, ngay = {}, out = {}, het = [], thu = {}, tst = {};   /* thu: lớp|thứ → { cô: số buổi } */
  cells.forEach(function (c) {
    var p = lcParse(c.t), gv = teacherOf_(p.gv), trongThang = c.d.slice(0, 7) === ym; if (!p.k || p.k === 'cho') return;
    if (p.k === 'lop' && !p.off && (!cuoi[p.ten] || c.d > cuoi[p.ten])) cuoi[p.ten] = c.d;
    if (!trongThang) return;
    if (p.k === 'lop' && !p.off && c.d < nay && /\bTEST\b/i.test(c.t)) (tst[p.ten] = tst[p.ten] || {})[c.d] = 1;
    if (p.k === 'lop') {
      var o = lop[p.ten] || (lop[p.ten] = { ten: p.ten, dem: {}, d0: c.d, d1: c.d, hs: 0 });
      if (c.d < o.d0) o.d0 = c.d; if (c.d >= o.d1) { o.d1 = c.d; if (+p.hs) o.hs = +p.hs; } else if (!o.hs) o.hs = +p.hs || 0;
      if (gv) o.dem[gv] = (o.dem[gv] || 0) + 1;
      if (!p.off) { var w = p.ten + '|' + lcDay_(c.d), y = thu[w] || (thu[w] = {}); y[gv] = (y[gv] || 0) + 1; }
    }
    (ngay[c.d] = ngay[c.d] || []).push({ ten: p.k === 'lop' ? p.ten : '', gv: gv, off: p.off, why: p.why });
  });
  var G = function (g) { return out[g] || (out[g] = { lop: [], nghi: [] }); }, chu = {};
  Object.keys(lop).forEach(function (k) { var o = lop[k]; o.gv = Object.keys(o.dem).sort(function (a, b) { return o.dem[b] - o.dem[a]; })[0] || ''; chu[k] = o.gv; });
  Object.keys(lop).map(function (k) { return lop[k]; }).sort(function (a, b) { return a.d0 < b.d0 ? -1 : a.d0 > b.d0 ? 1 : 0; }).forEach(function (o) {
    if (!o.gv) return; var so = o.ten.match(/\d+$/)[0], ds = G(o.gv).lop;
    var cu = ds.filter(function (x) { return x.so === so && x.d1 < o.d0; })[0];
    if (cu) { cu.ten = o.ten; cu.hs = o.hs || cu.hs; cu.d1 = o.d1; } else ds.push({ ten: o.ten, hs: o.hs, so: so, d1: o.d1 });
  });
  Object.keys(out).forEach(function (g) { out[g].lop = out[g].lop.map(function (x) { return [x.ten, x.hs]; }).sort(function (a, b) { return a[0] < b[0] ? -1 : 1; }); });
  /* ngày cô nghỉ: hôm đó cô có lớp của mình nhưng không dạy buổi nào, lớp do người khác dạy hoặc OFF vì cô nghỉ.
     Lớp hai cô chia nhau theo thứ thì không tính là dạy thay */
  var thay = function (x, d, g) { var y = thu[x.ten + '|' + lcDay_(d)] || {}; return x.ten && chu[x.ten] === g && y[g] && y[g] >= (y[x.gv] || 0); };
  Object.keys(ngay).filter(function (d) { return d <= nay && trung[d] == null; }).sort().forEach(function (d) {
    var ds = ngay[d]; Object.keys(out).forEach(function (g) {
      if (ds.some(function (x) { return x.gv === g && !x.off; })) return;
      if (ds.some(function (x) { return x.off ? x.gv === g && /(^|\s)(cô|gv|ms\.?|giáo viên)(\s|$)|phép|ốm|bệnh/i.test(String(x.why).normalize('NFC')) : thay(x, d, g); })) out[g].nghi.push(d);
    });
  });
  /* phiếu nhận xét phải nộp: mỗi buổi TEST, hoặc buổi cuối khoá không ghi TEST */
  Object.keys(chu).forEach(function (k) {
    if (!chu[k]) return; var ds = Object.keys(tst[k] || {}).sort();
    if (cuoi[k] && cuoi[k].slice(0, 7) === ym && cuoi[k] < nay && !ds.some(function (d) { return addDays_(d, 13) >= cuoi[k]; })) ds.push(cuoi[k]);
    ds.forEach(function (d) { het.push([k, chu[k], d]); });
  });
  return { gv: out, het: het };
}
/* số liệu Lịch dạy của các tháng cần: tháng đã chốt đọc từ tab, tháng chưa chốt tính lại (nhớ 10 phút) */
function bcLich_(yms, nay) {
  var cache = CacheService.getScriptCache(), sh = bcTab_(BC_THANG, BC_THANG_HEAD), o = {};
  ddRows_(sh, BC_THANG_HEAD).forEach(function (r) { if (r[2]) try { o[r[0]] = JSON.parse(r[2]); } catch (e) {} });
  var thieu = yms.filter(function (k) { if (o[k]) return false; var h = cache.get('bc1-' + k); if (h) o[k] = JSON.parse(h); return !h; }); if (!thieu.length) return o;
  var cuoi = function (k) { var a = lichYm_(k + '-01'); return lcAdd(a[1] === 12 ? (a[0] + 1) + '-01-01' : bcThang2_(a[0], a[1] + 1) + '-01', -1); };
  var book = SpreadsheetApp.openById(SCHED_ID), tu = thieu[0] + '-01', den = lcAdd(cuoi(thieu[thieu.length - 1]), 35), cells = lichCells_(lichTabs_(book, tu, den), tu, den), trung = lichNghi_(book), chot = [];
  thieu.forEach(function (k) {
    var het = lcAdd(cuoi(k), 35), x = o[k] = bcTinh_(cells.filter(function (c) { return c.d >= k + '-01' && c.d <= het; }), k, nay, trung), s = JSON.stringify(x);
    if (lcAdd(cuoi(k), 10) < nay && Object.keys(x.gv).length && s.length < 48000) chot.push([k, pdLuc_(), s]); else try { cache.put('bc1-' + k, s, 600); } catch (e) {}
  });
  if (chot.length) {
    var lock = LockService.getScriptLock();
    if (lock.tryLock(3000)) try {
      sh = bcTab_(BC_THANG, BC_THANG_HEAD, true); var co = ddRows_(sh, BC_THANG_HEAD).map(function (r) { return r[0]; });
      ddAdd_(sh, chot.filter(function (r) { return co.indexOf(r[0]) < 0; })); SpreadsheetApp.flush();
    } finally { lock.releaseLock(); }
  }
  return o;
}

/* ---------- chấm công: mọi file Google Sheet, .xlsx, .csv trong folder (cả folder con), tên bắt đầu bằng "MẪU" thì bỏ qua ---------- */
/* tên trong file → tên trên web; không dấu cũng nhận */
function ccTen_(s) {
  var k = ' ' + vnKey_(s).replace(/\bP ANH\b/, 'PHUONG ANH'), best = ''; if (k === ' ' || / TA$/.test(k)) return '';
  lichGvs_().forEach(function (g) { var w = vnKey_(g.web).replace(/^(MS|MR|MRS) /, ''); if (w.length > best.length && k.slice(-w.length - 1) === ' ' + w) best = w; });
  return best ? lichGvs_().filter(function (g) { return vnKey_(g.web).replace(/^(MS|MR|MRS) /, '') === best; })[0].web : '';
}
/* ô ngày → yyyy-mm-dd; ym = tháng của file, dùng khi ô chỉ ghi "5" hoặc "5/1" */
function ccNgay_(v, ym) {
  v = String(v == null ? '' : v).trim(); var m, q = function (y, mo, d) { y = +y; if (y < 100) y += 2000; return +mo >= 1 && +mo <= 12 && +d >= 1 && +d <= 31 && y > 2020 && y < 2100 ? y + '-' + ('0' + +mo).slice(-2) + '-' + ('0' + +d).slice(-2) : ''; };
  if (/^\d{5}(\.\d+)?$/.test(v)) return new Date(Date.UTC(1899, 11, 30) + Math.floor(+v) * 864e5).toISOString().slice(0, 10);
  if ((m = v.match(/(20\d\d)[-\/.](\d{1,2})[-\/.](\d{1,2})/))) return q(m[1], m[2], m[3]);
  if ((m = v.match(/(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{2,4})/))) return q(m[3], m[2], m[1]);
  if (ym && (m = v.match(/^\D*(\d{1,2})\s*[-\/.]\s*(\d{1,2})$/))) return q(ym.slice(0, 4), m[2], m[1]);
  if (ym && (m = v.match(/^(?:ng[aà]y\s*)?(\d{1,2})$/i))) return q(ym.slice(0, 4), ym.slice(5), m[1]);
  return '';
}
function ccThang_(s) { var m = String(s).match(/(?:th[aá]ng|^|[\s_\-(])\s*T?(\d{1,2})\s*[-\/._]\s*(20\d\d)/i); return m && +m[1] >= 1 && +m[1] <= 12 ? bcThang2_(m[2], +m[1]) : ''; }
/* lưới chữ của 1 tab → { ev: [[ngày, cô, 'n' nghỉ | 't' trễ, ghi chú]], ngay: [các ngày có trong file] } ; null = không nhận ra cột */
function ccDoc_(g, ten) {
  var ym = ccThang_(ten), H = -1, K = [], cN = -1, i, r;
  for (r = 0; r < Math.min(g.length, 15); r++) if (!ym) ym = ccThang_((g[r] || []).join(' '));
  for (r = 0; r < Math.min(g.length, 15) && H < 0; r++) {
    K = (g[r] || []).map(vnKey_); for (i = 0; i < K.length; i++) if (/^(HO VA TEN|HO TEN|TEN|GIAO VIEN|NHAN VIEN|TEN GIAO VIEN|TEN NHAN VIEN|FULL NAME|NAME)\b/.test(K[i])) { H = r; cN = i; break; }
  }
  if (H < 0) return null;
  var tim = function (re) { for (var j = 0; j < K.length; j++) if (j !== cN && re.test(K[j])) return j; return -1; };
  var ev = [], co = {}, cot = {}, nhieu = 0, nay = '';
  var khong = function (v) { return !v || /^(0|00|0 00|00 00|00 00 00|KHONG|K|NO)$/.test(v) || /^KHONG /.test(v); };
  (g[H] || []).concat().forEach(function (v, j) { if (j === cN) return; var d = ccNgay_(v, ym) || ccNgay_((g[H + 1] || [])[j], ym); if (d) { cot[j] = d; nhieu++; } });
  if (nhieu >= 3) {   /* bảng tháng / tuần: mỗi cột một ngày, ô ghi N, V, P (nghỉ) hoặc T, TRỄ (đi trễ) */
    for (r = H + 1; r < g.length; r++) {
      var a = ccTen_((g[r] || [])[cN]); if (!a) continue;
      Object.keys(cot).forEach(function (j) {
        var goc = String(g[r][j] == null ? '' : g[r][j]).trim(), k = vnKey_(goc); if (goc) co[cot[j]] = 1;
        if (/^(N|V|P|KP|CP|OFF|(NGHI|VANG)\b.*)$/.test(k)) ev.push([cot[j], a, 'n', k.length > 2 ? goc.slice(0, 80) : '']); else if (/^(T|TR|DT|(DI )?(TRE|MUON)\b.*)$/.test(k)) ev.push([cot[j], a, 't', k.length > 2 ? goc.slice(0, 80) : '']);
      });
    }
    return { ev: ev, ngay: Object.keys(co) };
  }
  var cD = tim(/^(NGAY|DATE)\b(?! (NGHI|TRE))/), cS = tim(/TRANG THAI|TINH TRANG|CHUYEN CAN|KY HIEU|STATUS/), cT = tim(/\b(TRE|MUON|LATE)\b/), cV = tim(/\b(NGHI|VANG|ABSENT)\b/), cG = tim(/GHI CHU|LY DO|NOTE/);
  if (cD < 0 || (cS < 0 && cT < 0 && cV < 0)) return null;
  for (r = H + 1; r < g.length; r++) {   /* danh sách: mỗi dòng một cô, một ngày */
    var x = g[r] || [], d = ccNgay_(x[cD], ym), n = String(x[cN] || '').trim(); if (n) nay = ccTen_(n); if (!d) continue; co[d] = 1; if (!nay) continue;
    var s = cS < 0 ? '' : vnKey_(x[cS]), gc = String((cG < 0 ? '' : x[cG]) || '').trim().slice(0, 80);
    if ((/\b(NGHI|VANG|OFF|ABSENT|PHEP)\b/.test(s) && !/^KHONG /.test(s)) || (cV >= 0 && !khong(vnKey_(x[cV])))) ev.push([d, nay, 'n', gc]);
    else if ((/\b(TRE|MUON|LATE)\b/.test(s) && !/^KHONG /.test(s)) || (cT >= 0 && !khong(vnKey_(x[cT])))) ev.push([d, nay, 't', gc || (cT >= 0 ? String(x[cT] || '').trim().slice(0, 40) : '')]);
  }
  return { ev: ev, ngay: Object.keys(co) };
}
function ccFile_(f) {
  var mt = f.getMimeType(), ten = f.getName(), grids = {}, ev = [], ngay = {}, duoc = false;
  if (mt === MimeType.GOOGLE_SHEETS) SpreadsheetApp.openById(f.getId()).getSheets().forEach(function (sh) { grids[sh.getName()] = sh.getRange(1, 1, Math.min(sh.getMaxRows(), 1500), Math.min(sh.getMaxColumns(), 60)).getDisplayValues(); });
  else if (/\.csv$/i.test(ten)) grids[ten] = Utilities.parseCsv(f.getBlob().getDataAsString('UTF-8').replace(/^\ufeff/, ''));
  else if (/\.xlsx$/i.test(ten)) {
    var files = {}, blob = f.getBlob(); blob.setContentType('application/zip');
    Utilities.unzip(blob).forEach(function (b) { var n = b.getName(); if (/^xl\/(workbook\.xml|sharedStrings\.xml|_rels\/workbook\.xml\.rels|worksheets\/[^\/]+\.xml)$/.test(n)) files[n] = b.getDataAsString('UTF-8'); });
    grids = xlsxGrids_(files, null, 1500);
  } else return { loi: 'Web chỉ đọc được Google Sheets, .xlsx, .csv' };
  Object.keys(grids).forEach(function (t) { var x = ccDoc_(grids[t], ten + ' ' + t); if (!x) return; duoc = true; ev = ev.concat(x.ev); x.ngay.forEach(function (d) { ngay[d] = 1; }); });
  var ds = Object.keys(ngay).sort(); if (!duoc || !ds.length) return { loi: 'Chưa nhận ra cột tên, ngày, nghỉ hoặc trễ' };
  return { ev: ev, tu: ds[0], den: ds[ds.length - 1], th: ds.map(function (d) { return d.slice(0, 7); }).filter(function (m, i, a) { return a.indexOf(m) === i; }) };
}
/* xem folder (10 phút một lần), chỉ đọc file mới hoặc vừa sửa; trả các file đang có */
function ccNap_() {
  var cache = CacheService.getScriptCache(), sh = bcTab_(CC_TAB, CC_HEAD), cu = {}, hit = cache.get('cc1');
  ddRows_(sh, CC_HEAD).forEach(function (r) { try { cu[r[0]] = { id: r[0], ten: r[1], upd: r[2], x: JSON.parse(r[3]) }; } catch (e) {} });
  if (hit) return JSON.parse(hit).map(function (id) { return cu[id]; }).filter(Boolean);
  var co = [], moi = [], t0 = Date.now(), du = true;
  (function walk(f, sau) {
    var fs = f.getFiles(); while (fs.hasNext()) { var x = fs.next(); if (!/^(MAU|~)\b/.test(vnKey_(x.getName())) && !/^~/.test(x.getName())) co.push(x); }
    if (sau < 2) { var sub = f.getFolders(); while (sub.hasNext()) walk(sub.next(), sau + 1); }
  })(DriveApp.getFolderById(CC_FOLDER), 0);
  var ds = co.map(function (f) {
    var id = f.getId(), upd = String(f.getLastUpdated().getTime()); if (cu[id] && cu[id].upd === upd) return cu[id];
    if (Date.now() - t0 > 90000) { du = false; return cu[id] || null; }   /* nhiều file mới quá: lần mở sau đọc tiếp */
    var x; try { x = ccFile_(f); } catch (e) { x = { loi: 'Không mở được file' }; } if (JSON.stringify(x).length > 48000) x = { loi: 'File quá lớn, tách theo tháng nhé' };
    var o = { id: id, ten: f.getName(), upd: upd, x: x }; moi.push(o); return o;
  }).filter(Boolean);
  if (moi.length) {
    var lock = LockService.getScriptLock();
    if (lock.tryLock(5000)) try {
      sh = bcTab_(CC_TAB, CC_HEAD, true); var ids = ddRows_(sh, CC_HEAD).map(function (r) { return r[0]; }), them = [];
      moi.forEach(function (o) { var row = [o.id, bcChu_(o.ten, 200), o.upd, JSON.stringify(o.x)], i = ids.indexOf(o.id); if (i < 0) them.push(row); else ddPut_(sh, i, row); });
      ddAdd_(sh, them); SpreadsheetApp.flush();
    } finally { lock.releaseLock(); } else du = false;
  }
  if (du) try { cache.put('cc1', JSON.stringify(ds.map(function (o) { return o.id; })), 600); } catch (e) {}
  return ds;
}

/* ---------- trả dữ liệu ---------- */
function bcNam_(d) { var n = +d.nam || BC_NAM; return n >= BC_NAM && n <= BC_NAM + 20 && n % 1 === 0 ? n : 0; }
function bcPhOut_(r) { return { id: r[0], luc: r[1], gv: r[2], muc: r[4], thang: +r[5] || 0, nd: r[6], xong: r[7], tl: r[8], ai: r[9] }; }
function bcAdmin_(d) { var err = auth_(d); if (err) return err; return CENTER_ROLES[clean_(d.gv, 60)] === 'admin' ? '' : 'Chỉ tài khoản Tổng sửa được báo cáo.'; }
function bc_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var me = clean_(d.gv, 60), admin = CENTER_ROLES[me] === 'admin', nam = bcNam_(d), gvs = lichGvs_().map(function (g) { return g.web; });
  if (!admin && gvs.indexOf(me) < 0) return { ok: false, error: 'Tài khoản này không xem được báo cáo giáo viên.' };
  if (!nam) return { ok: false, error: 'Chưa có báo cáo năm này.' };
  var nay = ymd_(new Date()), nayM = nay.slice(0, 7), yms = [], dk = '', cho = 0, loi = [];
  for (var m = 1; m <= 12; m++) if (bcThang2_(nam, m) <= nayM) yms.push(bcThang2_(nam, m));
  if (!yms.length && nayM === (nam - 1) + '-12') { if (admin) yms.push(dk = nam + '-01'); else cho = 1; }   /* tháng 12 năm trước: Dashboard xem trước tháng 1 theo lịch đã xếp, trang giáo viên chưa hiện số */
  var L = {}, cc = []; if (yms.length) try { L = bcLich_([(nam - 1) + '-12'].concat(yms), nay); } catch (e) { console.error(e); loi.push('Lịch dạy'); }
  try { cc = ccNap_(); } catch (e) { console.error(e); loi.push('Chấm công'); }
  var phieu = []; try { phieu = pnxAll_(); } catch (e) { loi.push('Phiếu nhận xét'); }
  var sua = {}; ddRows_(bcTab_(BC_SUA, BC_SUA_HEAD), BC_SUA_HEAD).forEach(function (r) { if (+r[0] === nam) (sua[r[1]] = sua[r[1]] || {})[r[2] + '|' + r[3]] = BC_MUC[r[2]] === 'so' && r[4] !== '' ? +r[4] : r[4]; });
  var vd = {}; try { vd = vhNam_(nam, admin); } catch (e) { console.error(e); loi.push('Vinh danh'); }
  var phu = {}; cc.forEach(function (f) { (f.x.th || []).forEach(function (t) { phu[t] = 1; }); });
  var dm = function (x) { return pdDm_(x[0]) + (x[1] ? ' (' + x[1] + ')' : ''); };
  var out = gvs.filter(function (g) { return admin || g === me; }).map(function (g) {
    var a = {}, thay = sua[g] || {};
    yms.forEach(function (ym) {
      var i = +ym.slice(5), x = (L[ym] && L[ym].gv[g]) || null, coLich = !!L[ym] && Object.keys(L[ym].gv).length > 0;
      if (x && x.lop.length) {
        var hs = x.lop.filter(function (l) { return l[1]; }); a['lop|' + i] = { v: x.lop.length, ct: x.lop };
        if (hs.length) a['siso|' + i] = { v: Math.round(100 * hs.reduce(function (s, l) { return s + l[1]; }, 0) / hs.length) / 100 };
      }
      if (ym === dk) return;
      var N = {}, T = {}; if (x) x.nghi.forEach(function (d1) { N[d1] = ''; });
      cc.forEach(function (f) { (f.x.ev || []).forEach(function (e) { if (e[1] === g && e[0].slice(0, 7) === ym && e[0] <= nay) { if (e[2] === 'n') N[e[0]] = e[3] || N[e[0]] || ''; else T[e[0]] = e[3] || T[e[0]] || ''; } }); });
      var ds = function (o) { return Object.keys(o).sort().map(function (k) { return dm([k, o[k]]); }).join(', '); };
      if (x && coLich || phu[ym]) a['nghi|' + i] = { v: Object.keys(N).length, ct: ds(N) };
      if (phu[ym]) a['tre|' + i] = { v: Object.keys(T).length, ct: ds(T) };
      /* phiếu nhận xét của lớp kết khoá, tính vào tháng của hạn nộp */
      var p = phieu.filter(function (r) { return r.gv === g && r.han.slice(0, 7) === ym; }), tre = p.filter(function (r) { return r.ok !== 'Đúng hạn'; }).map(function (r) { return r.lop; }), chua = [];
      var truoc = +ym.slice(5) === 1 ? (nam - 1) + '-12' : bcThang2_(nam, i - 1);
      [truoc, ym].forEach(function (k) { ((L[k] || {}).het || []).forEach(function (h) { var han = addDays_(h[2], PNX_DAYS); if (h[1] === g && han.slice(0, 7) === ym && han < nay && !phieu.some(function (r) { return fbKey_(r.lop) === fbKey_(h[0]) && pnxGan_(r.last, h[2]); })) chua.push(h[0]); }); });
      var n = p.length + chua.length; if (n) a['pnx|' + i] = { v: tre.length || chua.length ? (p.length - tre.length) + '/' + n + ' lớp đúng hạn' + (tre.length ? '\nTrễ: ' + tre.join(', ') : '') + (chua.length ? '\nChưa nộp: ' + chua.join(', ') : '') : 'Đúng hạn ' + n + ' lớp', xau: tre.length + chua.length };
    });
    Object.keys(thay).forEach(function (k) { if (admin) a[k] = Object.assign({ goc: a[k] ? a[k].v : null }, a[k] || {}, { v: thay[k], sua: 1 }); else a[k] = { v: thay[k], sua: 1 }; if (/^pnx/.test(k)) delete a[k].xau; });
    if (vd[g]) a['giai|0'] = Object.assign({ v: '' }, a['giai|0'], { vd: vd[g] });   /* để riêng: Tổng ghi thêm dòng nào cũng không che mất vinh danh */
    return { gv: g, o: a };
  });
  var ph = ddRows_(bcTab_(BC_PH, BC_PH_HEAD), BC_PH_HEAD).filter(function (r) { return +r[3] === nam && (admin || r[2] === me); }).map(bcPhOut_).reverse();
  var res = { ok: true, nam: nam, nay: nay, dk: dk ? 1 : 0, cho: cho, vp: admin, gv: out, ph: ph, loi: loi, cc: { den: cc.reduce(function (s, f) { return (f.x.den || '') > s ? f.x.den : s; }, ''), n: cc.length } };
  if (admin) { res.cc.xau = cc.filter(function (f) { return f.x.loi; }).map(function (f) { return [f.ten, f.x.loi]; }); res.file = pnxBook_().getUrl(); res.folder = 'https://drive.google.com/drive/folders/' + CC_FOLDER; }
  return res;
}
/* Done: ghi các ô vừa sửa của một cô; v = null là bỏ sửa, về số tự động */
function bcLuu_(d) {
  var err = bcAdmin_(d); if (err) return { ok: false, error: err };
  var nam = bcNam_(d), g = clean_(d.co, 60), A = d.sua, moi = []; if (!nam || !lichGvs_().some(function (x) { return x.web === g; }) || !Array.isArray(A) || !A.length || A.length > 100) return { ok: false, error: 'Nội dung sửa chưa đúng.' };
  for (var i = 0; i < A.length; i++) {
    var x = A[i] || {}, loai = BC_MUC[x.muc], t = +x.thang, v = x.v; if (!Object.prototype.hasOwnProperty.call(BC_MUC, x.muc) || (loai === 'nam' ? t !== 0 : !(t >= 1 && t <= 12 && t % 1 === 0))) return { ok: false, error: 'Nội dung sửa chưa đúng.' };
    if (v !== null) {
      if (loai === 'so') { v = String(v).trim().replace(',', '.'); if (v !== '' && (!/^\d{1,3}(\.\d{1,2})?$/.test(v) || (x.muc !== 'siso' && /\./.test(v)) || (/nghi|tre/.test(x.muc) && +v > 31))) return { ok: false, error: 'Tháng ' + t + ': số "' + bcChu_(x.v, 20) + '" chưa đúng.' }; }
      else v = bcChu_(v, loai === 'nam' ? 5000 : 500);
    }
    moi.push([x.muc, String(t), v]);
  }
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var sh = bcTab_(BC_SUA, BC_SUA_HEAD, true), key = function (a, b, c, e) { return [a, b, c, e].join('|'); }, them = [], xoa = [], at = {}, luc = pdLuc_(), ai = clean_(d.gv, 60);
    ddRows_(sh, BC_SUA_HEAD).forEach(function (r, j) { at[key(r[0], r[1], r[2], r[3])] = j; });
    moi.forEach(function (m) { var j = at[key(nam, g, m[0], m[1])], row = [String(nam), g, m[0], m[1], m[2], ai, luc]; if (m[2] === null) { if (j != null) xoa.push(j); } else if (j != null) ddPut_(sh, j, row); else them.push(row); });
    ddAdd_(sh, them); xoa.sort(function (a, b) { return b - a; }).forEach(function (j) { sh.deleteRow(j + 2); });
    SpreadsheetApp.flush(); return { ok: true, luc: luc };
  } finally { lock.releaseLock(); }
}
/* giáo viên gửi phản hồi về một mục trong báo cáo của mình */
function bcPhanHoi_(d) {
  var err = auth_(d); if (err) return { ok: false, error: err };
  var me = clean_(d.gv, 60), nam = bcNam_(d), t = +d.thang || 0, nd = bcChu_(d.nd, 1000), muc = d.muc === 'khac' || Object.prototype.hasOwnProperty.call(BC_MUC, d.muc) ? String(d.muc) : '';
  if (!lichGvs_().some(function (g) { return g.web === me; })) return { ok: false, error: 'Chỉ giáo viên gửi phản hồi ở đây.' };
  if (!nam || !muc || !(t >= 0 && t <= 12 && t % 1 === 0)) return { ok: false, error: 'Chọn mục cần phản hồi trước nhé.' }; if (!nd) return { ok: false, error: 'Ghi nội dung phản hồi trước nhé.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var sh = bcTab_(BC_PH, BC_PH_HEAD, true), rows = ddRows_(sh, BC_PH_HEAD); if (rows.filter(function (r) { return r[2] === me && !r[7]; }).length >= 50) return { ok: false, error: 'Đang có nhiều phản hồi chờ xử lý. Đợi trung tâm trả lời rồi gửi thêm nhé.' };
    var r = [Utilities.getUuid().slice(0, 8), pdLuc_(), me, String(nam), muc, String(t), nd, '', '', '']; ddAdd_(sh, [r]); SpreadsheetApp.flush(); return { ok: true, ph: bcPhOut_(r) };
  } finally { lock.releaseLock(); }
}
/* tài khoản Tổng trả lời và đánh dấu đã xử lý */
function bcTraLoi_(d) {
  var err = bcAdmin_(d); if (err) return { ok: false, error: err };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var sh = bcTab_(BC_PH, BC_PH_HEAD), rows = ddRows_(sh, BC_PH_HEAD), i = rows.map(function (r) { return r[0]; }).indexOf(String(d.id || '-')); if (i < 0) return { ok: false, error: 'Không thấy phản hồi này. Tải lại trang nhé.' };
    var r = rows[i]; r[7] = pdLuc_(); r[8] = bcChu_(d.tl, 1000); r[9] = clean_(d.gv, 60); ddPut_(sh, i, r); SpreadsheetApp.flush(); return { ok: true, ph: bcPhOut_(r) };
  } finally { lock.releaseLock(); }
}
/* số phản hồi chưa xử lý, để hiện trên menu Dashboard */
function bcDem_(d) { var err = bcAdmin_(d); if (err) return { ok: false, error: err }; return { ok: true, n: ddRows_(bcTab_(BC_PH, BC_PH_HEAD), BC_PH_HEAD).filter(function (r) { return r[0] && !r[7]; }).length }; }

/* ===== LỊCH DẠY trên web (Dashboard + Office, office/lich.js) =====
   File Lịch dạy vẫn là nơi lưu; web đọc và ghi thẳng vào các tab tháng. Tài khoản "Tổng" và "Văn phòng" được sửa.
   - Tab tháng năm 2026: "THANG 12"; từ năm 2027: "THANG 1.2027" (tab "THANG 1" cũ là tháng 1/2026, giữ nguyên).
   - Mỗi tuần, lần đầu có người mở web, lichAuto_ tự xếp thêm cho đủ 5 tuần (kể cả tuần này), tự tạo tab tháng mới.
   - Mọi thay đổi (kể cả tự động) ghi vào tab "🗓 Nhật ký lịch dạy" của file kết quả, có dữ liệu cũ để hoàn tác.
   - Ngày trung tâm nghỉ: tab "NGAY NGHI"; giáo viên thêm từ web: tab "GIAO VIEN" (cả hai nằm trong file Lịch dạy). */
var LICH_NAM = 2026, LICH_ROWS = 60, LICH_TUAN = 5, LICH_LOG = '🗓 Nhật ký lịch dạy', LICH_NGHI = 'NGAY NGHI', LICH_GV = 'GIAO VIEN';
function lichTabName_(y, m) { return 'THANG ' + (+m) + (+y === LICH_NAM ? '' : '.' + y); }
function lichYm_(d) { return [+d.slice(0, 4), +d.slice(5, 7)]; }
function lichMon_(d) { return lcAdd(d, -((lcDay_(d) + 6) % 7)); }
/* tên trên lịch của các cô có sẵn (TEACHERS), để ghi vào ô */
var LICH_TEN = { 'Ms. Trang': ['MS TRANG'], 'Ms. Phương Anh': ['MS P.ANH', 'MS PHƯƠNG ANH'], 'Ms. Trâm': ['MS TRÂM'], 'Ms. Lan': ['MS LAN'], 'Ms. Nguyệt': ['MS MINH NGUYỆT', 'MS NGUYỆT'], 'Ms. Phương': ['MS LÊ PHƯƠNG', 'MS PHƯƠNG'], 'Ms. Giang': ['MS GIANG'] };
var LICH_GVM = null;
function lichGvNew_() {
  if (LICH_GVM) return LICH_GVM;
  LICH_GVM = [];
  try {
    var ca = CacheService.getScriptCache(), hit = ca.get('lich_gv');
    if (hit) return (LICH_GVM = JSON.parse(hit));
    var sh = SpreadsheetApp.openById(SCHED_ID).getSheetByName(LICH_GV), n = sh ? sh.getLastRow() - 1 : 0;
    LICH_GVM = (n > 0 ? sh.getRange(2, 1, n, 2).getDisplayValues() : []).map(function (r) { return [r[0].trim(), lcUp_(r[1])]; }).filter(function (r) { return r[0] && r[1]; });
    ca.put('lich_gv', JSON.stringify(LICH_GVM), 600);
  } catch (e) {}
  return LICH_GVM;
}
function lichGvs_() { return TEACHERS.map(function (t) { var a = LICH_TEN[t[0]]; return { web: t[0], ten: a[0], khac: a.slice(1) }; }).concat(lichGvNew_().map(function (r) { return { web: r[0], ten: r[1], khac: [] }; })); }

/* đọc 1 tab tháng: { sh, y, m, col: { ngày: cột (từ 1) }, v, ca: [{ r0, r1, gio }] } */
function lichTab_(book, y, m) {
  var sh = book.getSheetByName(lichTabName_(y, m)); if (!sh) return null;
  var nc = sh.getLastColumn(), v = sh.getRange(1, 1, LICH_ROWS, nc).getDisplayValues(), o = { sh: sh, y: y, m: m, nc: nc, col: {}, v: v, ca: [] };
  for (var c = 2; c < nc; c++) {
    var dm = String(v[1][c]).match(/^\s*(\d+)\s*-\s*tháng\s*(\d+)/i); if (!dm) continue;
    var mo = +dm[2], yy = y + (mo < m - 6 ? 1 : mo > m + 6 ? -1 : 0), d = yy + '-' + ('0' + mo).slice(-2) + '-' + ('0' + dm[1]).slice(-2);
    if (!o.col[d]) o.col[d] = c + 1;
  }
  /* mỗi ca là 1 khối ô gộp ở cột A, có giờ ở cột A hoặc B */
  sh.getRange(1, 1, LICH_ROWS, 1).getMergedRanges().forEach(function (g) {
    var r = g.getRow() - 1, a = lgTime_(v[r][0]), b = lgTime_(v[r][1]); if (r < 2 || (!a && !b)) return;
    o.ca.push({ r0: r, r1: r + g.getNumRows() - 1, gio: (a || lgAdd_(b, -90)) + ' - ' + (b || lgAdd_(a, 90)) });
  });
  o.ca.sort(function (x, y) { return x.r0 - y.r0; });
  return o;
}
/* các tab phủ khoảng ngày; mỗi ngày lấy từ tab đúng tháng của nó, chưa có thì lấy phần đuôi của tab liền trước */
function lichTabs_(book, tu, den) {
  var out = [], a = lichYm_(tu), b = lichYm_(den), y = a[1] === 1 ? a[0] - 1 : a[0], m = a[1] === 1 ? 12 : a[1] - 1;
  while (y * 12 + m <= b[0] * 12 + b[1] + 1) { if (y >= LICH_NAM) { var t = lichTab_(book, y, m); if (t) out.push(t); } m++; if (m > 12) { m = 1; y++; } }
  return out;
}
function lichHome_(tabs, d) { var k = lichYm_(d), h = tabs.filter(function (t) { return t.col[d]; }); return h.filter(function (t) { return t.y === k[0] && t.m === k[1]; })[0] || h[0] || null; }
function lichCells_(tabs, tu, den) {
  var out = [];
  for (var d = tu; d <= den; d = lcAdd(d, 1)) {
    var t = lichHome_(tabs, d); if (!t) continue; var c = t.col[d] - 1;
    t.ca.forEach(function (ca) { for (var r = ca.r0; r <= ca.r1; r++) { var x = String(t.v[r][c] || ''), p = String(t.v[r][c + 1] || ''); if (x.trim() || p.trim()) out.push({ d: d, r: r, gio: ca.gio, t: x, p: p }); } });
  }
  return out;
}
function lichLast_(cells) { return cells.reduce(function (a, c) { return c.t.trim() && c.d > a && lcParse(c.t).k ? c.d : a; }, ''); }

/* ---------- ngày trung tâm nghỉ ---------- */
function lichSide_(book, name, head) {
  var sh = book.getSheetByName(name);
  if (!sh) { sh = book.insertSheet(name, book.getNumSheets()); sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight('bold').setBackground('#FFDF5A'); sh.setFrozenRows(1); }
  return sh;
}
function lichNghi_(book) {
  var sh = book.getSheetByName(LICH_NGHI), n = sh ? sh.getLastRow() - 1 : 0, o = {};
  (n > 0 ? sh.getRange(2, 1, n, 3).getDisplayValues() : []).forEach(function (r) { if (/^\d{4}-\d\d-\d\d$/.test(r[0]) && !r[2]) o[r[0]] = r[1]; });
  return o;
}
function lichNghiAdd_(book, ngay, why) {
  var co = lichNghi_(book), rows = ngay.filter(function (d) { return co[d] == null; }).map(function (d) { return [d, why, '']; }); if (!rows.length) return [];
  var sh = lichSide_(book, LICH_NGHI, ['Ngày', 'Lý do', 'Đã mở lại']);
  sh.getRange(sh.getLastRow() + 1, 1, rows.length, 3).setNumberFormat('@').setValues(rows);
  return rows.map(function (r) { return r[0]; });
}
function lichNghiDel_(book, ngay) {
  var sh = book.getSheetByName(LICH_NGHI), n = sh ? sh.getLastRow() - 1 : 0, now = Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm');
  (n > 0 ? sh.getRange(2, 1, n, 3).getDisplayValues() : []).forEach(function (r, i) { if (ngay.indexOf(r[0]) >= 0 && !r[2]) sh.getRange(i + 2, 3).setValue(now); });
}

/* ---------- nhật ký ---------- */
function lichLogSheet_(make, name) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(); name = name || LICH_LOG; if (!make) return ss.getSheetByName(name);
  return lichSide_(ss, name, ['Lúc', 'Tài khoản', 'Việc', 'Số ô', 'Đã hoàn tác', 'Dữ liệu (đừng sửa tay)']);
}
function lichLogAdd_(ai, viec, data, name) {
  var sh = lichLogSheet_(true, name), s = JSON.stringify(data), row = [Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss'), ai, viec, data.ch.length, ''];
  for (var i = 0; i < s.length; i += 40000) row.push('~' + s.slice(i, i + 40000));   /* 1 ô chứa tối đa 50.000 ký tự */
  if (sh.getMaxColumns() < row.length) sh.insertColumnsAfter(sh.getMaxColumns(), row.length - sh.getMaxColumns());
  sh.getRange(sh.getLastRow() + 1, 1, 1, row.length).setNumberFormat('@').setValues([row.map(String)]);
}
function lichLogList_(name) {
  var sh = lichLogSheet_(false, name), n = sh ? sh.getLastRow() - 1 : 0; if (n < 1) return [];
  var k = Math.min(n, 30), a = n - k + 2;
  return sh.getRange(a, 1, k, 5).getDisplayValues().map(function (r, i) { return { id: a + i, luc: r[0], ai: r[1], viec: r[2], n: r[3], huy: r[4] }; }).reverse();
}

/* ---------- ghi ---------- */
/* màu nền ô theo cô, lấy từ các ô đã có trên lịch */
function lichColors_(tabs) {
  var m = {};
  tabs.slice(-3).forEach(function (t) {
    var bg = t.sh.getRange(1, 1, LICH_ROWS, t.nc).getBackgrounds();
    t.ca.forEach(function (ca) { for (var r = ca.r0; r <= ca.r1; r++) for (var c = 2; c < t.nc; c += 2) { var g = lcParse(t.v[r][c]).gv, b = bg[r][c]; if (g && b && b !== '#ffffff') { (m[g] = m[g] || {})[b] = (m[g][b] || 0) + 1; } } });
  });
  var o = {}; Object.keys(m).forEach(function (g) { o[g] = Object.keys(m[g]).sort(function (a, b) { return m[g][b] - m[g][a]; })[0]; });
  return o;
}
/* ghi các ô. Kiểm tra hết trước: chỉ cần 1 ô khác với lúc web tải về là không ghi gì cả */
function lichWrite_(tabs, ch) {
  var bad = ch.filter(function (x) { var t = lichHome_(tabs, x.d); if (!t) return true; var c = t.col[x.d] - 1; return String(t.v[x.r][c] || '') !== x.cu || String(t.v[x.r][c + 1] || '') !== x.p; });
  if (bad.length) return 'Lịch vừa có người sửa (' + bad[0].d.slice(8) + '/' + bad[0].d.slice(5, 7) + '). Tải lại trang rồi làm lại nhé, chưa ghi gì cả.';
  var col = lichColors_(tabs);
  ch.forEach(function (x) {
    var home = lichHome_(tabs, x.d), off = lcIsOff(x.moi);
    tabs.forEach(function (t) {   /* ngày cuối tháng nằm ở 2 tab: tab kia chỉ sửa khi đang ghi giống hệt */
      var c = t.col[x.d]; if (!c || (t !== home && (String(t.v[x.r][c - 1] || '') !== x.cu || String(t.v[x.r][c] || '') !== x.p))) return;
      if (x.moi !== x.cu) {
        var g = t.sh.getRange(x.r + 1, c), gv = lcParse(x.moi).gv;
        g.setValue(x.moi).setFontLine(off ? 'line-through' : 'none').setFontColor(off ? '#999999' : '#000000').setBackground(!x.moi.trim() ? '#ffffff' : off ? '#efefef' : col[gv] || '#ffffff');
        t.v[x.r][c - 1] = x.moi;
      }
      if (x.p2 !== x.p) { t.sh.getRange(x.r + 1, c + 1).setValue(x.p2); t.v[x.r][c] = x.p2; }
    });
  });
  SpreadsheetApp.flush(); CacheService.getScriptCache().removeAll(['classes', 'xldue', 'khaigiang', 'pdlich2']);
  return '';
}
function lichRole_(d) { var err = auth_(d); if (err) return err; return CENTER_ROLES[clean_(d.gv, 60)] ? '' : 'Tài khoản này không sửa được lịch dạy.'; }
function lichDay_(s) { return /^20\d\d-\d\d-\d\d$/.test(String(s)); }
/* chỉ nhận chữ thường của ô lịch, không nhận công thức */
function lichClean_(a) {
  if (!Array.isArray(a) || a.length > 1500) return null; var seen = {}, out = [];
  for (var i = 0; i < a.length; i++) {
    var x = a[i] || {}, o = { d: String(x.d), r: Math.floor(+x.r), cu: String(x.cu == null ? '' : x.cu), moi: String(x.moi == null ? '' : x.moi), p: String(x.p == null ? '' : x.p), p2: String(x.p2 == null ? '' : x.p2) }, k = o.d + '|' + o.r;
    if (!lichDay_(o.d) || !(o.r >= 2 && o.r < LICH_ROWS) || seen[k] || o.moi.length > 300 || o.p2.length > 20 || /^\s*[=+@\-]/.test(o.moi) || /^\s*[=+@\-]/.test(o.p2)) return null;
    seen[k] = 1; out.push(o);
  }
  return out;
}
function lichSpan_(ch, extra) { var ds = ch.map(function (x) { return x.d; }).concat(extra || []).sort(); return [ds[0], ds[ds.length - 1]]; }
function lichSave_(d) {
  var err = lichRole_(d); if (err) return { ok: false, error: err };
  var ch = lichClean_(d.ch || []); if (!ch) return { ok: false, error: 'Nội dung ô lịch không hợp lệ.' };
  var nghi = d.nghi && Array.isArray(d.nghi.ngay) ? d.nghi.ngay.filter(lichDay_).slice(0, 62) : [], why = d.nghi ? clean_(d.nghi.why, 60).replace(/[·\[\]]/g, ' ') : '', mo = lichDay_(d.mo) ? String(d.mo) : '';
  var lg = pdlClean_(d.luong || []); if (!lg) return { ok: false, error: 'Lương buổi phụ đạo không hợp lệ (từ 0 đến 5 triệu một buổi).' };
  if (lg.length && CENTER_ROLES[clean_(d.gv, 60)] !== 'admin') return { ok: false, error: 'Chỉ tài khoản Tổng nhập được lương phụ đạo.' };
  if (!ch.length && !nghi.length && !mo && !lg.length) return { ok: false, error: 'Không có gì để ghi.' };
  if (d.bt && !ch.length) return { ok: false, error: 'Chưa có buổi học nào cho lớp bổ trợ.' };
  var lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    var bt = null; if (d.bt) { bt = btKiem_(d, d.bt); if (bt.error) return { ok: false, error: bt.error }; }
    var book = SpreadsheetApp.openById(SCHED_ID), log = { ch: ch };
    if (ch.length) {
      var s = lichSpan_(ch), tabs = lichTabs_(book, s[0], s[1]);
      if (ch.some(function (x) { var t = lichHome_(tabs, x.d); return !t || !t.ca.some(function (c) { return x.r >= c.r0 && x.r <= c.r1; }); })) return { ok: false, error: 'Ngày hoặc ca này chưa có trong file Lịch dạy.' };
      lichLogSheet_(true); err = lichWrite_(tabs, ch); if (err) return { ok: false, error: err };
    }
    if (bt) { var be = btTao_(d, bt); if (be) { lichWrite_(lichTabs_(book, s[0], s[1]), ch.map(function (x) { return { d: x.d, r: x.r, cu: x.moi, moi: x.cu, p: x.p2, p2: x.p }; })); return { ok: false, error: be }; } log.bt = bt.id; }
    if (lg.length) log.luong = pdlGhi_(clean_(d.gv, 60), lg);
    if (nghi.length) log.nghi = lichNghiAdd_(book, nghi, why || 'trung tâm nghỉ');
    if (mo) { var co = lichNghi_(book)[mo]; if (co != null) { lichNghiDel_(book, [mo]); log.mo = [mo, co]; } }
    lichLogAdd_(ai_(d), clean_(d.viec, 200) || 'Sửa lịch', log);
    return { ok: true, log: lichLogList_(), nghi: lichNghi_(book) };
  } finally { lock.releaseLock(); }
}
function lichUndo_(d) {
  var err = lichRole_(d); if (err) return { ok: false, error: err };
  var lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    var sh = lichLogSheet_(false), row = Math.floor(+d.id || 0); if (!sh || row < 2 || row > sh.getLastRow()) return { ok: false, error: 'Không tìm thấy lần sửa này.' };
    var r = sh.getRange(row, 1, 1, sh.getLastColumn()).getDisplayValues()[0]; if (r[4]) return { ok: false, error: 'Lần sửa này đã hoàn tác rồi.' };
    var data = JSON.parse(r.slice(5).map(function (x) { return x.replace(/^~/, ''); }).join('')), book = SpreadsheetApp.openById(SCHED_ID);
    var ch = data.ch.map(function (x) { return { d: x.d, r: x.r, cu: x.moi, moi: x.cu, p: x.p2, p2: x.p }; });
    if (data.bt) { err = btHuy_(data.bt, true); if (err) return { ok: false, error: err }; }
    if (ch.length) { var s = lichSpan_(ch); err = lichWrite_(lichTabs_(book, s[0], s[1]), ch); if (err) return { ok: false, error: 'Các ô này đã được sửa tiếp sau đó. Hoàn tác lần sửa mới nhất trước nhé.' }; }
    if (data.bt) btHuy_(data.bt);
    if (data.luong && data.luong.length) pdlHuy_(data.luong, clean_(d.gv, 60));
    if (data.nghi && data.nghi.length) lichNghiDel_(book, data.nghi);
    if (data.mo) lichNghiAdd_(book, [data.mo[0]], data.mo[1]);
    sh.getRange(row, 5).setValue(Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm') + ' ' + clean_(d.gv, 60));
    return { ok: true };
  } finally { lock.releaseLock(); }
}
function lichGvAdd_(d) {
  var err = lichRole_(d); if (err) return { ok: false, error: err };
  var web = clean_(d.web, 40).replace(/^(ms|mr)\.?\s+/i, function (m) { return /^mr/i.test(m) ? 'Mr. ' : 'Ms. '; }), ten = lcUp_(clean_(d.ten, 40));
  if (!/^M[sr]\. \S/.test(web) || !/^(MS|MR) [A-ZÀ-Ỹ.]+( [A-ZÀ-Ỹ.]+)*$/.test(ten)) return { ok: false, error: 'Tên cần bắt đầu bằng Ms. hoặc Mr., ví dụ Ms. Hoài / MS HOÀI.' };
  if (lichGvs_().some(function (g) { return g.web === web || g.ten === ten || g.khac.indexOf(ten) >= 0; })) return { ok: false, error: 'Giáo viên này đã có trong danh sách.' };
  var lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    lichSide_(SpreadsheetApp.openById(SCHED_ID), LICH_GV, ['Tên trên web', 'Tên trên lịch', 'Ngày thêm']).appendRow([web, ten, Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd')]);
    SpreadsheetApp.flush(); CacheService.getScriptCache().removeAll(['lich_gv', 'classes']); LICH_GVM = null;
  } finally { lock.releaseLock(); }
  return { ok: true, gvs: lichGvs_() };
}

/* ---------- tự thêm tuần mới ---------- */
/* tab tháng mới = bản sao tab tháng trước (giữ khung, độ rộng, màu tiêu đề), xoá nội dung, đổi ngày; cột đầu là Thứ Hai */
function lichNewTab_(book, y, m) {
  var py = m === 1 ? y - 1 : y, pm = m === 1 ? 12 : m - 1, prev = lichTab_(book, py, pm); if (!prev) return null;
  var d0 = lichMon_(y + '-' + ('0' + m).slice(-2) + '-01'), sh = prev.sh.copyTo(book).setName(lichTabName_(y, m)), n = Math.floor((prev.nc - 2) / 2), nr = LICH_ROWS - 2;
  book.setActiveSheet(sh); book.moveActiveSheet(prev.sh.getIndex() + 1);
  for (var i = 0; i < n; i++) { var p = lcAdd(d0, i).split('-'); sh.getRange(2, 3 + i * 2).setValue(new Date(+p[0], p[1] - 1, +p[2])); }
  /* phần thân: chép nguyên những ngày đã có ở cuối tab trước, còn lại để trống */
  var body = sh.getRange(3, 3, nr, n * 2), bg0 = prev.sh.getRange(1, 1, LICH_ROWS, prev.nc).getBackgrounds(), v = [], bg = [], ln = [], fc = [], inCa = {};
  prev.ca.forEach(function (ca) { for (var r = ca.r0; r <= ca.r1; r++) inCa[r] = 1; });
  for (var r = 2; r < LICH_ROWS; r++) {
    var a = [], b = [], l = [], f = [];
    for (var k = 0; k < n; k++) {
      var c = prev.col[lcAdd(d0, k)], t = c ? String(prev.v[r][c - 1] || '') : '', ph = c ? String(prev.v[r][c] || '') : '', off = lcIsOff(t);
      a.push(t, ph); b.push(inCa[r] ? (c ? bg0[r][c - 1] : '#ffffff') : bg0[r][2 + k * 2], inCa[r] ? (c ? bg0[r][c] : '#ffffff') : bg0[r][3 + k * 2]); l.push(off ? 'line-through' : 'none', 'none'); f.push(off ? '#999999' : '#000000', '#000000');
    }
    v.push(a); bg.push(b); ln.push(l); fc.push(f);
  }
  body.setValues(v).setBackgrounds(bg).setFontLines(ln).setFontColors(fc);
  SpreadsheetApp.flush();
  return lichTab_(book, y, m);
}
/* đảm bảo có lịch đến hết tuần thứ LICH_TUAN; gọi khi có người mở web, mỗi tuần chỉ chạy 1 lần */
function lichAuto_() {
  var pr = PropertiesService.getScriptProperties(), today = ymd_(new Date()), mon = lichMon_(today); if (pr.getProperty('LICH_TUAN') === mon) return;
  var lock = LockService.getScriptLock(); if (!lock.tryLock(3000)) return;
  try {
    if (pr.getProperty('LICH_TUAN') === mon) return;
    var book = SpreadsheetApp.openById(SCHED_ID), den = lcAdd(mon, LICH_TUAN * 7 - 1), tu0 = lcAdd(mon, -42), tabs = lichTabs_(book, tu0, den), cells = lichCells_(tabs, tu0, den), last = lichLast_(cells);
    if (last && last < den && last >= lcAdd(mon, -7)) {
      var tu = lcAdd(last, 1), y = +tu.slice(0, 4), m = +tu.slice(5, 7), z = lichYm_(den);
      for (; y * 12 + m <= z[0] * 12 + z[1]; m === 12 ? (y++, m = 1) : m++) if (!tabs.some(function (t) { return t.y === y && t.m === m; })) { var nt = lichNewTab_(book, y, m); if (!nt) return; tabs.push(nt); }
      /* chỉ ghi vào ô đang trống */
      var ch = lcExtend(cells, tu, den, lichNghi_(book)).map(function (x) { var t = lichHome_(tabs, x.d), c = t.col[x.d] - 1; return { d: x.d, r: x.r, cu: String(t.v[x.r][c] || ''), moi: x.t, p: String(t.v[x.r][c + 1] || ''), p2: x.p }; }).filter(function (x) { return !x.cu.trim() && !x.p.trim(); });
      lichLogSheet_(true); if (ch.length && lichWrite_(tabs, ch)) return;
      lichLogAdd_('Tự động', 'Tự thêm lịch ' + tu.slice(8) + '/' + tu.slice(5, 7) + ' – ' + den.slice(8) + '/' + den.slice(5, 7), { ch: ch });
    }
    try { xlNoiGhi_('Tự động'); } catch (e) {}   /* lớp đã xếp ở bảng xếp lớp: ô chờ vừa thêm đổi thành lớp mới */
    pr.setProperty('LICH_TUAN', mon);
  } finally { lock.releaseLock(); }
}
function lich_(d) {
  var err = lichRole_(d); if (err) return { ok: false, error: err };
  var loi = ''; try { lichAuto_(); } catch (e) { loi = String(e && e.message || e).slice(0, 200); }
  var book = SpreadsheetApp.openById(SCHED_ID), mon = lichMon_(ymd_(new Date())), tu = lcAdd(mon, -28), den = lcAdd(mon, 90), xa = lcAdd(mon, -280);
  /* web hỏi xa hơn 4 tuần khi đổi ngày bắt đầu của lớp đã học lâu */
  if (lichDay_(d.tu) && d.tu < tu) tu = d.tu < xa ? xa : String(d.tu);
  var tabs = lichTabs_(book, tu, den), o = lichCells_(tabs, tu, den), last = lichLast_(o), t = lichHome_(tabs, ymd_(new Date())) || tabs[0];
  if (!t || !last) return { ok: false, error: 'Chưa đọc được tab tháng này trong file Lịch dạy.' };
  return { ok: true, tu: tu, den: last, ca: t.ca, o: o, gv: lichGvs_(), nghi: lichNghi_(book), log: laTa_() ? [] : lichLogList_(), xem: laTa_() ? 1 : undefined, loi: loi, pdl: 1 };   /* pdl: bản này nhận nhiều TA và lương riêng của lớp phụ đạo */
}

/* ===== LỊCH VĂN PHÒNG trên web (office/lichvp.js) =====
   File "LỊCH LÀM VIỆC TEAM VP": mỗi tab tháng, mỗi ngày 5 cột (mỗi người 1 cột), mỗi dòng 15 phút; giờ vào và giờ ra ghi xen kẽ
   từ trên xuống, khoảng giữa tô màu của người đó. Người lương tháng (Ms Hoài) chỉ tô màu, không ghi giờ: web giữ đúng cách này
   để tab "xu ly" (công thức chấm công theo giờ) vẫn chạy như cũ.
   - OFF: xoá giờ của ngày đó (không tính công), tên ở dòng 4 bị gạch, ca cũ và lý do nằm trong ghi chú của ô tên.
   - Tài khoản "Tổng" sửa được; "Văn phòng" chỉ xem, vì giờ ở đây dùng để tính lương. */
var VP_ID = '1l4YUAiAHo_k1ND0RXD79Km74JR0JvHA5tM1HbOlr8Lk', VP_LOG = '🕘 Nhật ký lịch văn phòng', VP_R0 = 4, VP_R1 = 59;
function vpT_(s) { var m = String(s || '').match(/^\s*(\d{1,2})[:hH](\d\d)/); return m && +m[1] < 24 ? ('0' + m[1]).slice(-2) + ':' + m[2] : ''; }
function vpMin_(t) { return +t.slice(0, 2) * 60 + +t.slice(3, 5); }
function vpSig_(x) { return x ? (x.off != null ? 'OFF·' + x.off + '·' : '') + (x.mau ? '~' : '') + x.g.map(function (a) { return a[0] + '-' + a[1]; }).join(', ') : ''; }
/* 1 tab tháng: { sh, y, m, gio: [giờ từng dòng], col: { ngày: { tên: cột } }, o: { 'ngày|tên': { g, mau, off } }, mau: { tên: { màu: số lần } } } */
function vpTab_(book, y, m) {
  var sh = book.getSheetByName(lichTabName_(y, m)); if (!sh) return null;
  var nc = sh.getLastColumn(), rg = sh.getRange(1, 1, VP_R1 + 1, nc), v = rg.getDisplayValues(), bg = rg.getBackgrounds(), nt = sh.getRange(VP_R0, 1, 1, nc).getNotes()[0], o = { sh: sh, y: y, m: m, nc: nc, gio: [], col: {}, o: {}, mau: {}, bg: bg }, d = '';
  for (var r = VP_R0; r <= VP_R1; r++) o.gio.push(vpT_(v[r][0]));
  for (var c = 1; c < nc; c++) {
    var q = String(v[2][c]).match(/^\s*(\d{1,2})\/(\d{1,2})\/(20\d\d)/), ten = String(v[3][c]).trim(); if (q) d = q[3] + '-' + ('0' + q[2]).slice(-2) + '-' + ('0' + q[1]).slice(-2);
    if (!d || !ten) continue; (o.col[d] = o.col[d] || {})[ten] = c + 1;
    var ts = [], run = [], x = null, off = String(nt[c] || '').match(/^OFF · ([^·]*) · (~?)(.*)$/);
    for (r = VP_R0; r <= VP_R1; r++) {
      var t = vpT_(v[r][c]), h = bg[r][c]; if (t) ts.push(t);
      if (h && h !== '#ffffff') { (o.mau[ten] = o.mau[ten] || {})[h] = (o.mau[ten][h] || 0) + 1; if (r > VP_R0 && bg[r - 1][c] === h) run[run.length - 1][1] = o.gio[r - VP_R0]; else run.push([o.gio[r - VP_R0], o.gio[r - VP_R0]]); }
    }
    if (ts.length) { x = { g: [], mau: 0 }; for (var i = 0; i < ts.length; i += 2) x.g.push([ts[i], ts[i + 1] || '']); }
    else if (off) x = { g: off[3].split(', ').filter(String).map(function (a) { return a.split('-'); }), mau: off[2] ? 1 : 0, off: off[1] };
    else if ((run = run.filter(function (a) { return a[0] && a[1] && a[0] < a[1]; })).length) x = { g: run, mau: 1 };
    if (x) o.o[d + '|' + ten] = x;
  }
  return o;
}
function vpTabs_(book, tu, den) { var a = lichYm_(tu), b = lichYm_(den), out = []; for (var y = a[0], m = a[1]; y * 12 + m <= b[0] * 12 + b[1]; m === 12 ? (y++, m = 1) : m++) if (y >= LICH_NAM) { var t = vpTab_(book, y, m); if (t) out.push(t); } return out; }
/* người lương tháng: những ngày có ca đều chỉ tô màu */
function vpMau_(tabs) { var n = {}, o = {}; tabs.forEach(function (t) { Object.keys(t.o).forEach(function (k) { var x = k.split('|')[1]; n[x] = (n[x] || 0) + (t.o[k].mau ? 1 : -1); }); }); Object.keys(n).forEach(function (k) { if (n[k] > 0) o[k] = 1; }); return o; }
/* ca làm trong đúng 1 tháng, dùng cho bảng lương văn phòng: ca có đủ giờ; loi = thiếu giờ ra hoặc tô màu mà chưa ghi giờ;
   thang = người lương tháng (chỉ tô màu), ca của họ vẫn có trong ca; off = ngày nghỉ */
function vpMonth_(y, m) {
  var ym = y + '-' + ('0' + m).slice(-2), t = vpTab_(SpreadsheetApp.openById(VP_ID), +y, +m), o = { ca: [], loi: [], off: [], thang: [] }; if (!t) return null; var luong = vpMau_([t]);
  o.thang = Object.keys(luong);
  Object.keys(t.o).sort().forEach(function (k) {
    var d = k.split('|')[0], ten = k.split('|')[1], x = t.o[k], ngay = d.split('-').reverse().join('/'); if (d.slice(0, 7) !== ym) return;
    if (x.off != null) { o.off.push({ ngay: ngay, ten: ten, why: x.off }); return; }
    x.g.forEach(function (a) {
      if (!a[1] || (x.mau && !luong[ten])) o.loi.push({ ngay: ngay, ten: ten, o: a[1] ? a[0] + '-' + a[1] + ' (chỉ tô màu)' : a[0] });
      else o.ca.push({ ngay: ngay, ten: ten, vao: a[0], ra: a[1], gio: (vpMin_(a[1]) - vpMin_(a[0])) / 60 });
    });
  });
  return o;
}
/* tab tháng mới = bản sao tab tháng trước, xoá ca, đổi ngày (cột đầu là Thứ Hai), giữ những ngày đã xếp ở cuối tab trước */
function vpNewTab_(book, y, m) {
  var py = m === 1 ? y - 1 : y, pm = m === 1 ? 12 : m - 1, prev = vpTab_(book, py, pm); if (!prev) return null;
  var d0 = lichMon_(y + '-' + ('0' + m).slice(-2) + '-01'), sh = prev.sh.copyTo(book).setName(lichTabName_(y, m)), n = Object.keys(prev.col).length;
  book.setActiveSheet(sh); book.moveActiveSheet(prev.sh.getIndex() + 1);
  for (var i = 0; i < n; i++) { var p = lcAdd(d0, i).split('-'); sh.getRange(3, 2 + i * 5).setValue(new Date(+p[0], p[1] - 1, +p[2])); }
  sh.getRange(VP_R0 + 1, 2, VP_R1 - VP_R0 + 1, prev.nc - 1).clearContent().setBackground('#ffffff');
  sh.getRange(VP_R0, 2, 1, prev.nc - 1).clearNote().setFontLine('none').setFontColor('#000000');
  SpreadsheetApp.flush(); var t = vpTab_(book, y, m);
  Object.keys(prev.o).forEach(function (k) { var a = k.split('|'); if (t.col[a[0]] && t.col[a[0]][a[1]]) vpPut_(t, a[0], a[1], prev.o[k], vpColor_([prev], a[1])); });
  SpreadsheetApp.flush(); return t;
}
function vpColor_(tabs, ten) { var m = {}; tabs.forEach(function (t) { var a = t.mau[ten] || {}; Object.keys(a).forEach(function (k) { m[k] = (m[k] || 0) + a[k]; }); }); return Object.keys(m).sort(function (a, b) { return m[b] - m[a]; })[0] || '#ffe599'; }
/* ghi cả cột của 1 người trong 1 ngày */
function vpPut_(t, d, ten, x, mau) {
  var c = t.col[d][ten], v = [], bg = [], g = x && x.off == null ? x.g : [];
  t.gio.forEach(function (h) {
    var val = '', on = false; g.forEach(function (a) { if (h === a[0] || h === a[1]) val = vpMin_(h) / 1440; if (h && h >= a[0] && h <= (a[1] || a[0])) on = true; });
    v.push([x && x.mau ? '' : val]); bg.push([on ? mau : '#ffffff']);
  });
  t.sh.getRange(VP_R0 + 1, c, v.length, 1).setNumberFormat('hh:mm').setValues(v).setBackgrounds(bg);
  var off = x && x.off != null, h = t.sh.getRange(VP_R0, c); h.setFontLine(off ? 'line-through' : 'none').setFontColor(off ? '#999999' : '#000000');
  if (off) h.setNote('OFF · ' + x.off + ' · ' + (x.mau ? '~' : '') + x.g.map(function (a) { return a[0] + '-' + a[1]; }).join(', ')); else h.clearNote();
  if (x) t.o[d + '|' + ten] = x; else delete t.o[d + '|' + ten];
}
/* ch: [{ d, ten, cu: chữ ký lúc web tải về, moi: { g, mau, off } | null }]. Chỉ cần 1 ô khác là không ghi gì */
function vpWrite_(book, ch) {
  var s = lichSpan_(ch), tabs = vpTabs_(book, lcAdd(s[0], -31), lcAdd(s[1], 7)), a = lichYm_(s[0]), b = lichYm_(s[1]);   /* ngày giáp tháng nằm ở 2 tab */
  /* chưa có tab tháng: tạo từ tab tháng trước */
  for (var y = a[0], m = a[1]; y * 12 + m <= b[0] * 12 + b[1]; m === 12 ? (y++, m = 1) : m++) {
    if (tabs.some(function (t) { return t.y === y && t.m === m; }) || !ch.some(function (x) { return lichYm_(x.d)[0] === y && lichYm_(x.d)[1] === m && !lichHome_(tabs, x.d); })) continue;
    var nt = vpNewTab_(book, y, m); if (!nt) return 'Chưa có tab tháng ' + m + '/' + y + ' trong file Lịch văn phòng.'; tabs.push(nt);
  }
  var bad = ch.filter(function (x) { var t = lichHome_(tabs, x.d); return !t || !t.col[x.d][x.ten] || vpSig_(t.o[x.d + '|' + x.ten]) !== x.cu; });
  if (bad.length) return 'Lịch của ' + bad[0].ten + ' ngày ' + bad[0].d.slice(8) + '/' + bad[0].d.slice(5, 7) + ' vừa có người sửa. Tải lại trang rồi làm lại nhé, chưa ghi gì cả.';
  if (ch.some(function (x) { var gio = lichHome_(tabs, x.d).gio; return x.moi && x.moi.g.some(function (g) { return gio.indexOf(g[0]) < 0 || (g[1] && gio.indexOf(g[1]) < 0); }); })) return 'Giờ cần theo mốc 15 phút, từ 07:30 đến 21:15.';
  ch.forEach(function (x) {
    var home = lichHome_(tabs, x.d), mau = vpColor_(tabs, x.ten);
    tabs.forEach(function (t) { if (t.col[x.d] && t.col[x.d][x.ten] && (t === home || vpSig_(t.o[x.d + '|' + x.ten]) === x.cu)) vpPut_(t, x.d, x.ten, x.moi, mau); });
  });
  SpreadsheetApp.flush(); return '';
}
function vpRole_(d, sua) { var err = auth_(d); if (err) return err; var r = CENTER_ROLES[clean_(d.gv, 60)]; return r === 'admin' || (r && !sua) ? '' : 'Tài khoản này không sửa được lịch văn phòng.'; }
function vp_(d) {
  var err = vpRole_(d); if (err) return { ok: false, error: err };
  var today = ymd_(new Date()), k = lichYm_(today), tu = (k[1] === 1 ? k[0] - 1 : k[0]) + '-' + ('0' + (k[1] === 1 ? 12 : k[1] - 1)).slice(-2) + '-01', den = lcAdd(lichMon_(today), 41), tabs = vpTabs_(SpreadsheetApp.openById(VP_ID), tu, den), t = lichHome_(tabs, today) || tabs[tabs.length - 1], o = [];
  if (!t) return { ok: false, error: 'Chưa đọc được file Lịch văn phòng.' };
  var ng = {}, mau = {}; for (var x = tu; x <= den; x = lcAdd(x, 1)) { var h = lichHome_(tabs, x); if (!h) continue; ng[x] = Object.keys(h.col[x]); ng[x].forEach(function (n) { mau[n] = mau[n] || vpColor_(tabs, n); var c = h.o[x + '|' + n]; if (c) o.push({ d: x, ten: n, g: c.g, mau: c.mau, off: c.off == null ? null : c.off, s: vpSig_(c) }); }); }
  return { ok: true, tu: tu, den: den, o: o, nguoi: ng, mac: Object.keys(t.col[today] || t.col[Object.keys(t.col)[0]]), mau: mau, thang: vpMau_(tabs), sua: CENTER_ROLES[clean_(d.gv, 60)] === 'admin', log: lichLogList_(VP_LOG) };
}
function vpSave_(d) {
  var err = vpRole_(d, true); if (err) return { ok: false, error: err };
  var a = d.ch, seen = {}, today = ymd_(new Date()), max = lcAdd(lichMon_(today), 41), T = /^([01]\d|2[0-3]):[0-5]\d$/, bad = { ok: false, error: 'Giờ làm không hợp lệ.' }; if (!Array.isArray(a) || !a.length || a.length > 400) return bad;
  var ch = [];
  for (var i = 0; i < a.length; i++) {
    var x = a[i] || {}, k = x.d + '|' + x.ten, g = x.moi && x.moi.g; if (!lichDay_(x.d) || x.d > max || seen[k] || typeof x.ten !== 'string' || (x.moi && (!Array.isArray(g) || !g.length || g.length > 5))) return bad; seen[k] = 1;
    if (x.moi) { g = g.map(function (p) { return [String(p && p[0]), String(p && p[1])]; }); if (g.some(function (p, j) { return !T.test(p[0]) || !T.test(p[1]) || p[0] >= p[1] || (j && p[0] <= g[j - 1][1]); })) return bad; }
    ch.push({ d: x.d, ten: x.ten, cu: String(x.cu || ''), moi: x.moi ? { g: g, mau: 0, off: x.moi.off == null ? null : clean_(x.moi.off, 60).replace(/·/g, ' ').trim() || 'nghỉ' } : null });
  }
  var lock = LockService.getScriptLock(); lock.waitLock(25000);
  try { err = vpGhi_(clean_(d.gv, 60), clean_(d.viec, 200) || 'Sửa lịch văn phòng', ch); if (err) return { ok: false, error: err }; taSau_(ch); } finally { lock.releaseLock(); }
  return vp_(d);
}
/* ghi ca vào file + nhật ký; nơi gọi phải đang giữ khoá */
function vpGhi_(ai, viec, ch) {
  var today = ymd_(new Date()), book = SpreadsheetApp.openById(VP_ID), s = lichSpan_(ch), tabs = vpTabs_(book, lcAdd(s[0] < today ? s[0] : today, -31), s[1]), thang = vpMau_(tabs), old = {};
  tabs.forEach(function (t) { Object.keys(t.o).forEach(function (k) { if (t === lichHome_(tabs, k.split('|')[0])) old[k] = t.o[k]; }); });
  ch.forEach(function (x) { if (x.moi && thang[x.ten]) x.moi.mau = 1; x.truoc = old[x.d + '|' + x.ten] || null; });
  lichLogSheet_(true, VP_LOG); var err = vpWrite_(book, ch); if (err) return err;
  lichLogAdd_(ai, viec, { ch: ch }, VP_LOG); return '';
}
function vpUndo_(d) {
  var err = vpRole_(d, true); if (err) return { ok: false, error: err };
  var lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    var sh = lichLogSheet_(false, VP_LOG), row = Math.floor(+d.id || 0); if (!sh || row < 2 || row > sh.getLastRow()) return { ok: false, error: 'Không tìm thấy lần sửa này.' };
    var r = sh.getRange(row, 1, 1, sh.getLastColumn()).getDisplayValues()[0]; if (r[4]) return { ok: false, error: 'Lần sửa này đã hoàn tác rồi.' };
    var data = JSON.parse(r.slice(5).map(function (x) { return x.replace(/^~/, ''); }).join(''));
    err = vpWrite_(SpreadsheetApp.openById(VP_ID), data.ch.map(function (x) { return { d: x.d, ten: x.ten, cu: vpSig_(x.moi), moi: x.truoc }; })); if (err) return { ok: false, error: 'Lịch này đã được sửa tiếp sau đó. Hoàn tác lần sửa mới nhất trước nhé.' };
    sh.getRange(row, 5).setValue(Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm') + ' ' + clean_(d.gv, 60)); taSau_(data.ch);
  } finally { lock.releaseLock(); }
  return vp_(d);
}

/* ===== CHỌN CA TUẦN (office/chonca.js) =====
   Nhân viên tự chọn ca cho tuần tới. Trong lúc chọn, ca chỉ nằm trong Script Properties (VC_<ngày Thứ Hai>), chưa vào file lịch.
   Mọi người bấm xong thì gửi mail báo admin 1 lần. Admin nhập mật khẩu Tổng để chốt: lúc đó mới ghi vào file (có trong nhật ký, hoàn tác được) và khoá tuần đó.
   Địa chỉ mail nhận tin: tab "⚙️ Cài đặt web", dòng "Gmail nhận tin chọn ca" (không ghi trong mã vì mã này công khai).
   { c: { tên: { g: { ngày: [[vào, ra]] }, x: lúc bấm xong, v: số lần lưu } }, mail: lúc gửi, chot: lúc chốt } */
var VC_LINK = 'https://anhngupeekaboo.github.io/peekaboooffice/';
function vcGet_(w) { return JSON.parse(PropertiesService.getScriptProperties().getProperty('VC_' + w) || '{"c":{}}'); }
function vcSet_(w, s) { PropertiesService.getScriptProperties().setProperty('VC_' + w, JSON.stringify(s)); }
function vcTuan_(d) { var m = lichMon_(ymd_(new Date())), w = String(d.tuan || lcAdd(m, 7)); return /^20\d\d-\d\d-\d\d$/.test(w) && lcDay_(w) === 1 && w >= m && w <= lcAdd(m, 35) ? w : ''; }
function vcLuc_() { return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm'); }
function vcDm_(d) { return +d.slice(8) + '/' + +d.slice(5, 7); }
/* lịch đang có trong file: tên nhân viên của tuần đó, ca tuần đó và tuần trước */
function vcFile_(w) {
  var tabs = vpTabs_(SpreadsheetApp.openById(VP_ID), lcAdd(w, -31), lcAdd(w, 6)), ten = [], o = {};
  for (var i = -7; i < 7; i++) { var d = lcAdd(w, i), t = lichHome_(tabs, d); if (!t) continue; if (i <= 0 || !ten.length) ten = Object.keys(t.col[d]); ten.forEach(function (n) { var x = t.o[d + '|' + n]; if (x) o[d + '|' + n] = x; }); }
  if (!ten.length) tabs.forEach(function (t) { var k = Object.keys(t.col); ten = Object.keys(t.col[k[k.length - 1]]); });
  return { ten: ten, o: o, thang: vpMau_(tabs), mau: ten.reduce(function (a, n) { a[n] = vpColor_(tabs, n); return a; }, {}) };
}
function vcOut_(w, s, f, loi) { return { ok: true, tuan: w, min: lichMon_(ymd_(new Date())), ten: f.ten, mau: f.mau, thang: f.thang, file: f.o, c: s.c, mail: s.mail || '', chot: s.chot || '', ta: s.ta || null, loi: loi || '' }; }
function vcMail_(w, s, f) {
  if (s.mail || s.chot || !f.ten.length || !f.ten.every(function (n) { return s.c[n] && s.c[n].x; })) return '';
  var sh = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('⚙️ Cài đặt web'), to = '';
  (sh ? sh.getDataRange().getDisplayValues() : []).forEach(function (r) { if (r[0].trim() === 'Gmail nhận tin chọn ca') to = r[1].split(/[\s,;]+/).filter(function (x) { return /^[^@]+@[^@]+$/.test(x); }).join(','); });
  if (!to) return 'Chưa có Gmail nhận tin trong tab "⚙️ Cài đặt web".';
  var T = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'], tuan = vcDm_(w) + ' – ' + vcDm_(lcAdd(w, 6));
  var body = f.ten.map(function (n) {
    var p = 0, L = T.map(function (t, i) { var g = s.c[n].g[lcAdd(w, i)] || []; g.forEach(function (a) { p += vpMin_(a[1]) - vpMin_(a[0]); }); return g.length ? '  ' + t + ' ' + vcDm_(lcAdd(w, i)) + ': ' + g.map(function (a) { return a.join('–'); }).join(', ') : ''; }).filter(String);
    return n + ' (' + String(Math.round(p / 0.6) / 100).replace('.', ',') + ' giờ)\n' + (L.join('\n') || '  Không trực tuần này');
  }).join('\n\n');
  try { MailApp.sendEmail(to, 'Lịch văn phòng tuần ' + tuan + ': mọi người đã chọn xong', 'Tất cả nhân viên đã chọn ca tuần ' + tuan + '.\n\n' + body + '\n\nMở trang Văn phòng, mục Chọn ca tuần để chỉnh lại và chốt lịch:\n' + VC_LINK, { name: 'Peekaboo' }); }
  catch (e) { return 'Chưa gửi được mail: ' + String(e && e.message || e).slice(0, 160); }
  s.mail = vcLuc_(); vcSet_(w, s); return '';
}
function vc_(d) {
  var err = vpRole_(d); if (err) return { ok: false, error: err };
  var w = vcTuan_(d); if (!w) return { ok: false, error: 'Tuần này không mở để chọn ca.' };
  return vcOut_(w, vcGet_(w), vcFile_(w));
}
function vcLuu_(d) {
  var err = vpRole_(d); if (err) return { ok: false, error: err };
  var w = vcTuan_(d), T = /^(0[7-9]|1\d|2[01]):(00|15|30|45)$/, g = {}, src = d.g || {}, bad = { ok: false, error: 'Giờ làm không hợp lệ.' }; if (!w) return { ok: false, error: 'Tuần này không mở để chọn ca.' };
  for (var i = 0; i < 7; i++) {
    var k = lcAdd(w, i), a = src[k]; if (a == null || (Array.isArray(a) && !a.length)) continue; if (!Array.isArray(a) || a.length > 5) return bad;
    a = a.map(function (p) { return [String(p && p[0]), String(p && p[1])]; });
    if (a.some(function (p, j) { return !T.test(p[0]) || !T.test(p[1]) || p[0] < '07:30' || p[1] > '21:15' || p[0] >= p[1] || (j && p[0] <= a[j - 1][1]); })) return bad; g[k] = a;
  }
  var lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    var s = vcGet_(w), f = vcFile_(w), ten = String(d.ten || ''), c = s.c[ten]; if (f.ten.indexOf(ten) < 0) return { ok: false, error: 'Không có tên này trong lịch văn phòng.' };
    if (s.chot) return { ok: false, error: 'Lịch tuần này đã chốt. Muốn đổi thì báo admin mở lại.' };
    if ((c ? c.v : 0) !== (+d.v || 0)) return { ok: false, error: 'Ca của ' + ten + ' vừa được sửa ở máy khác. Tải lại trang rồi làm lại nhé.' };
    s.c[ten] = { g: g, x: d.xong ? vcLuc_() : '', v: (c ? c.v : 0) + 1 }; vcSet_(w, s);
    return vcOut_(w, s, f, vcMail_(w, s, f));
  } finally { lock.releaseLock(); }
}
/* mk: mật khẩu tài khoản Tổng, hỏi lại mỗi lần chốt hoặc mở lại */
function vcChot_(d) {
  var err = vpRole_(d); if (err) return { ok: false, error: err };
  if (!(TK_ && TK_.nhom === 'ad') && !chu_(d) && auth_({ gv: 'Tổng', pw: d.mk })) return { ok: false, error: 'Mật khẩu Tổng chưa đúng.' };
  var w = vcTuan_(d); if (!w) return { ok: false, error: 'Tuần này không mở để chọn ca.' };
  var lock = LockService.getScriptLock(); lock.waitLock(25000);
  try {
    var s = vcGet_(w), f = vcFile_(w), ch = [];
    if (d.mo) { s.chot = ''; vcSet_(w, s); return vcOut_(w, s, f); }
    if (s.chot) return { ok: false, error: 'Lịch tuần này đã chốt rồi.' };
    var co = f.ten.filter(function (n) { return s.c[n]; }); if (!co.length) return { ok: false, error: 'Chưa có ai chọn ca.' };
    /* ai chưa chọn thì giữ nguyên lịch đang có trong file; ngày đang OFF mà không chọn ca cũng giữ nguyên */
    co.forEach(function (n) { for (var i = 0; i < 7; i++) {
      var k = lcAdd(w, i), x = f.o[k + '|' + n] || null, g = s.c[n].g[k] || null; if (x && x.off != null && !g) continue; if (!x && !g) continue;
      if (x && g && x.off == null && !!x.mau === !!f.thang[n] && JSON.stringify(x.g) === JSON.stringify(g)) continue;
      ch.push({ d: k, ten: n, cu: vpSig_(x), moi: g ? { g: g, mau: 0, off: null } : null });
    } });
    if (ch.length) { err = vpGhi_('Tổng', 'Chốt lịch tuần ' + vcDm_(w) + ' – ' + vcDm_(lcAdd(w, 6)), ch); if (err) return { ok: false, error: err }; }
    s.chot = vcLuc_(); vcSet_(w, s); f = vcFile_(w); taChia_(w, s, f.o, f.ten); return vcOut_(w, s, f);
  } finally { lock.releaseLock(); }
}

/* ===== CHIA TRỢ GIẢNG (TA) =====
   Admin chốt lịch văn phòng của tuần nào thì các buổi TEST và PHỤ ĐẠO của tuần đó tự có TA. Mở lại, sửa rồi chốt lần nữa, hoặc
   sửa ca trong Lịch văn phòng của tuần đã chốt: chia lại những buổi do web chia mà nay trùng giờ trực; TA người ghi tay thì giữ nguyên.
   Chia đều tổng số buổi trong tháng cho nhân viên có cột trong lịch văn phòng (trừ người tên bắt đầu bằng Ms).
   Chỉ chia cho người có ca làm trong đúng ngày đó (cô dặn 29/12/2026); không còn ai thì để trống, web báo "Chưa có TA". */
function taGio_(s) { return (String(s).match(/\d{1,2}:\d\d/g) || []).slice(0, 2).map(lvPhut_); }
function taDe_(a, b) { return a.length > 1 && b.length > 1 && a[0] < b[1] && b[0] < a[1]; }
function taGhi_(t, ten) { var s = String(t).replace(/\s+$/, ''), pd = lcParse(s).k === 'pd'; return lcRestNoTa_(s) + (pd ? ' + ' : ' - ') + ten + ' TA'; }
/* cells: ô lịch dạy đủ các tháng chạm tuần này; vp: { 'ngày|tên': ca }; ten: tên trong lịch văn phòng; cu: { ô: TA web đã chia lần trước } */
function taXep_(cells, vp, ten, cu, w, homNay) {
  var den = lcAdd(w, 6), tu = homNay > w ? homNay : w, nhan = {}, vpNg, ng, ds = [], mo = [], dem = {};
  cells.forEach(function (c) { var p = lcParse(c.t); p.tas.forEach(function (t) { nhan[lvKhoa_(t)] = nhan[lvKhoa_(t)] || t; }); });   /* tên có dấu đang dùng trên lịch dạy: QUYNH → QUỲNH */
  vpNg = ten.map(function (n) {
    var k = lvKhoa_(n), o = { k: k, ms: /^\s*MS\b/i.test(n), ten: nhan[k] || lcUp_(n).replace(/\s+TA$/, ''), ca: {}, off: {}, lam: false };
    for (var i = 0; i < 7; i++) { var d = lcAdd(w, i), x = vp[d + '|' + n]; if (!x) continue; if (x.off != null) { o.off[d] = 1; continue; } o.ca[d] = x.g.filter(function (a) { return a[1]; }).map(function (a) { return [lvPhut_(a[0]), lvPhut_(a[1])]; }); if (o.ca[d].length) o.lam = true; }
    return o;
  });
  ng = vpNg.filter(function (o) { return !o.ms; });
  var by = {}; ng.forEach(function (o) { by[o.k] = o; });
  function coCa(o, x) { return (o.ca[x.d] || []).length > 0; }
  function truc(o, x) { return (o.ca[x.d] || []).some(function (a) { return taDe_(a, x.g); }); }
  cells.forEach(function (c) {
    var p = lcParse(c.t); if (p.off || !(p.test || p.k === 'pd')) return;
    var x = { id: lcId(c), d: c.d, gio: c.gio, g: taGio_(c.gio), lop: p.k === 'pd' ? 'Phụ đạo ' + p.gv : p.ten, c: c, ai: p.ta ? lvKhoa_(p.ta) : '', ta: p.ta }, trong = c.d >= tu && c.d <= den;
    p.tas.slice(0, -1).forEach(function (t) { ds.push({ id: x.id, d: x.d, gio: x.gio, g: x.g, lop: x.lop, c: c, ai: lvKhoa_(t), ta: t, tuan: c.d >= w && c.d <= den, them: true }); });
    if (trong && x.ai && p.tas.length < 2 && cu[x.id] === x.ai && (!by[x.ai] || !coCa(by[x.ai], x) || by[x.ai].off[x.d] || truc(by[x.ai], x))) x.ai = '';
    ds.push(x); if (c.d >= w && c.d <= den) x.tuan = true; if (trong && !x.ai) mo.push(x);
  });
  function duoc(o, x) {
    if (!coCa(o, x) || o.off[x.d] || ds.some(function (y) { return y !== x && y.ai === o.k && y.d === x.d && taDe_(x.g, y.g); })) return false;
    /* đang trực thì chỉ rời được khi văn phòng còn người khác trực suốt buổi đó và không đi TA cùng lúc */
    return !truc(o, x) || vpNg.some(function (q) { return q !== o && (q.ca[x.d] || []).some(function (a) { return a[0] <= x.g[0] && a[1] >= x.g[1]; }) && !ds.some(function (y) { return y !== x && y.ai === q.k && y.d === x.d && taDe_(x.g, y.g); }); });
  }
  /* giá: lệch số buổi trong tháng, trùng giờ trực, 2 buổi cùng ngày */
  function gia(o, x) {
    var n = 0, m = 0; ds.forEach(function (y) { if (y === x || y.ai !== o.k) return; if (y.d.slice(0, 7) === x.d.slice(0, 7)) n++; if (y.d === x.d) m++; });
    return 2 * n + (truc(o, x) ? 9 : 0) + 2 * m;
  }
  function chon(x) { var b = null, g = 0; ng.forEach(function (o) { if (!duoc(o, x)) return; var v = gia(o, x) - (o.k === x.ai ? .5 : 0); if (!b || v < g) { b = o; g = v; } }); return b ? b.k : ''; }
  mo.sort(function (a, b) { function so(x) { return ng.filter(function (o) { return duoc(o, x) && !truc(o, x); }).length; } return so(a) - so(b) || lcCmp_(a.c, b.c); });
  mo.forEach(function (x) { x.ai = chon(x); });
  for (var lan = 0, doi = true; doi && lan < 20; lan++) { doi = false; mo.forEach(function (x) { var k = chon(x); if (k !== x.ai) { x.ai = k; doi = true; } }); }
  ng.forEach(function (o) { [w.slice(0, 7), den.slice(0, 7)].forEach(function (ym) { (dem[ym] = dem[ym] || {})[o.ten] = ds.filter(function (y) { return y.ai === o.k && y.d.slice(0, 7) === ym; }).length; }); });
  return {
    ch: mo.filter(function (x) { return x.ai ? by[x.ai].ten !== x.ta : x.ta; }).map(function (x) { return { d: x.d, r: x.c.r, cu: x.c.t, moi: x.ai ? taGhi_(x.c.t, by[x.ai].ten) : lcRestNoTa_(String(x.c.t).replace(/\s+$/, '')), p: x.c.p, p2: x.c.p }; }),
    auto: ds.filter(function (x) { return x.tuan && x.ai && !x.them && (mo.indexOf(x) >= 0 || cu[x.id] === x.ai); }).reduce(function (a, x) { a[x.id] = x.ai; return a; }, {}),
    ds: ds.filter(function (x) { return x.tuan; }).sort(function (a, b) { return lcCmp_(a.c, b.c); }).map(function (x) { var o = by[x.ai]; return { d: x.d, gio: x.gio, lop: x.lop, ta: o ? o.ten : x.ai ? x.ta : '', truc: !!o && truc(o, x) }; }),
    dem: dem };
}
/* ghi vào lịch dạy, có trong nhật ký lịch dạy nên hoàn tác được. Lỗi ở đây không làm hỏng việc chốt lịch văn phòng */
function taChia_(w, s, vp, ten) {
  try {
    var den = lcAdd(w, 6), k = lichYm_(den), a = w.slice(0, 7) + '-01', b = lcAdd((k[1] === 12 ? k[0] + 1 : k[0]) + '-' + ('0' + (k[1] === 12 ? 1 : k[1] + 1)).slice(-2) + '-01', -1);
    var tabs = lichTabs_(SpreadsheetApp.openById(SCHED_ID), a, b), x = taXep_(lichCells_(tabs, a, b), vp, ten, (s.ta && s.ta.auto) || {}, w, ymd_(new Date()));
    if (x.ch.length) {
      lichLogSheet_(true); var err = lichWrite_(tabs, x.ch); if (err) throw err;
      lichLogAdd_('Tự động', 'Chia TA tuần ' + vcDm_(w) + ' – ' + vcDm_(den), { ch: x.ch });
      var red = SpreadsheetApp.newTextStyle().setForegroundColor('#ff0000').build();
      x.ch.forEach(function (c) { var i = c.moi.indexOf('- TEST'); if (i >= 0) tabs.forEach(function (t) { var o = t.col[c.d]; if (o && t.v[c.r][o - 1] === c.moi) t.sh.getRange(c.r + 1, o).setRichTextValue(SpreadsheetApp.newRichTextValue().setText(c.moi).setTextStyle(i, c.moi.length, red).build()); }); });
    }
    s.ta = { luc: vcLuc_(), ds: x.ds, dem: x.dem, auto: x.auto };
  } catch (e) { s.ta = Object.assign({ ds: [], dem: {}, auto: {} }, s.ta, { loi: 'Chưa chia được TA: ' + String(e && e.message || e).slice(0, 160) }); }
  vcSet_(w, s);
}
/* sửa hoặc hoàn tác ca trong Lịch văn phòng: tuần nào đã chốt thì xem lại TA của tuần đó */
function taSau_(ch) {
  var t = {}, m = lichMon_(ymd_(new Date())); ch.forEach(function (x) { t[lichMon_(x.d)] = 1; });
  Object.keys(t).forEach(function (w) { if (w < m) return; var s = vcGet_(w); if (!s.chot) return; var f = vcFile_(w); taChia_(w, s, f.o, f.ten); });
}
