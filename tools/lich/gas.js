/* Google Sheets giả lập, đủ cho assign/apps-script.gs chạy trong Node (không mạng, không file thật). Dữ liệu trong này là bịa. */
var fs = require('fs'), path = require('path'), vm = require('vm');
var THU = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
function Sheet(book, name, nr, nc) { this.b = book; this.name = name; this.nr = nr; this.nc = nc; this.v = {}; this.f = { bg: {}, line: {}, color: {}, note: {} }; this.merge = []; }
function disp(x) { return x == null ? '' : x instanceof Date ? x.getDate() + ' -tháng ' + (x.getMonth() + 1) : String(x); }
Sheet.prototype = {
  getParent: function () { return this.b; }, getName: function () { return this.name; }, setName: function (n) { if (this.b.getSheetByName(n)) throw new Error('trùng tên tab'); this.name = n; return this; },
  key: function (r, c) { return r + ',' + c; },
  get: function (r, c) { var x = this.v[this.key(r, c)]; if (this.calc && this.fm && this.fm[this.key(r, c)]) return String(this.calc(r, c)); if (this.dmy && x instanceof Date) return x.getDate() + '/' + (x.getMonth() + 1) + '/' + x.getFullYear(); if (x && x.thu) { var d = this.v[this.key(2, c)]; return d instanceof Date ? THU[d.getDay()] : ''; } if (this.vp && x instanceof Date) return x.getDate() + '/' + (x.getMonth() + 1) + '/' + x.getFullYear(); if (this.vp && typeof x === 'number') { var q = Math.round(x * 1440); return ('0' + (q / 60 | 0)).slice(-2) + ':' + ('0' + q % 60).slice(-2); } return disp(x); },
  getLastColumn: function () { var m = 0; for (var k in this.v) if (this.v[k] !== '') m = Math.max(m, +k.split(',')[1]); return m; }, getLastRow: function () { var m = 0; for (var k in this.v) if (this.v[k] !== '') m = Math.max(m, +k.split(',')[0]); return m; },
  getMaxColumns: function () { return this.nc; }, getMaxRows: function () { return this.nr; }, insertColumnsAfter: function (a, n) { this.nc += n; }, insertRowAfter: function () { this.nr++; }, insertRowBefore: function (r) { this.v = Object.fromEntries(Object.entries(this.v).map(function (e) { var a = e[0].split(',').map(Number); return [(a[0] >= r ? a[0] + 1 : a[0]) + ',' + a[1], e[1]]; })); this.nr++; }, insertRowsAfter: function (a, n) { this.nr += n; }, setFrozenRows: function () {}, hideColumns: function () {}, setColumnWidth: function () {}, getIndex: function () { return this.b.s.indexOf(this) + 1; },
  getDataRange: function () { return this.getRange(1, 1, Math.max(1, this.getLastRow()), Math.max(1, this.getLastColumn())); },
  clearContents: function () { this.v = {}; return this; }, deleteRow: function (r) { var v = {}; for (var k in this.v) { var a = k.split(',').map(Number); if (a[0] !== r) v[(a[0] > r ? a[0] - 1 : a[0]) + ',' + a[1]] = this.v[k]; } this.v = v; this.nr--; },
  appendRow: function (a) { this.getRange(this.getLastRow() + 1, 1, 1, a.length).setValues([a]); return this; },
  copyTo: function (b) { var s = b.insertSheet('Bản sao của ' + this.name, b.s.length); s.nr = this.nr; s.nc = this.nc; s.v = Object.assign({}, this.v); for (var k in this.f) s.f[k] = Object.assign({}, this.f[k]); s.merge = this.merge.slice(); s.vp = this.vp; return s; },
  getRange: function (r, c, h, w) { h = h || 1; w = w || 1; if (r < 1 || c < 1 || r + h - 1 > this.nr || c + w - 1 > this.nc) throw new Error('ngoài phạm vi ' + this.name + ' ' + [r, c, h, w]); return new Range(this, r, c, h, w); }
};
function Range(s, r, c, h, w) { this.s = s; this.r = r; this.c = c; this.h = h; this.w = w; }
Range.prototype = {
  getRow: function () { return this.r; }, clearDataValidations: function () { return this; }, getNumRows: function () { return this.h; },
  map: function (f) { var o = []; for (var i = 0; i < this.h; i++) { var a = []; for (var j = 0; j < this.w; j++) a.push(f(this.r + i, this.c + j, i, j)); o.push(a); } return o; },
  chk: function (a) { if (a.length !== this.h || a[0].length !== this.w) throw new Error('sai kích thước ' + a.length + 'x' + a[0].length + ' / ' + this.h + 'x' + this.w); },
  getDisplayValues: function () { var s = this.s; return this.map(function (r, c) { return s.get(r, c); }); }, getValues: function () { return this.getDisplayValues(); }, getValue: function () { return this.s.get(this.r, this.c); }, getFormula: function () { return (this.s.fm || {})[this.s.key(this.r, this.c)] || ''; }, setFormula: function (f) { this.setValue(''); var s = this.s; (s.fm = s.fm || {})[s.key(this.r, this.c)] = f; return this; },
  getSheet: function () { return this.s; }, getColumn: function () { return this.c; }, getDisplayValue: function () { return this.s.get(this.r, this.c); },
  copyTo: function (b, t) { if (t === 'V') b.setValues(this.getValues()); },
  setValues: function (a) { this.chk(a); var s = this.s; this.map(function (r, c, i, j) { s.v[s.key(r, c)] = s.dmy && /^'/.test(a[i][j]) ? a[i][j].slice(1) : a[i][j]; if (s.fm) delete s.fm[s.key(r, c)]; }); s.b.writes = (s.b.writes || 0) + 1; return this; }, setValue: function (x) { return this.setValues(this.map(function () { return x; })); },
  all: function (k, a) { this.chk(a); var s = this.s; this.map(function (r, c, i, j) { s.f[k][s.key(r, c)] = a[i][j]; }); return this; }, one: function (k, x) { return this.all(k, this.map(function () { return x; })); },
  setFontLine: function (x) { return this.one('line', x); }, setFontLines: function (x) { return this.all('line', x); }, setFontColor: function (x) { return this.one('color', x); }, setFontColors: function (x) { return this.all('color', x); }, setBackground: function (x) { return this.one('bg', x); }, setBackgrounds: function (x) { return this.all('bg', x); },
  getBackgrounds: function () { var s = this.s; return this.map(function (r, c) { return s.f.bg[s.key(r, c)] || '#ffffff'; }); }, setFontWeight: function () { return this; }, setWrap: function () { return this; }, setNumberFormat: function () { return this; },
  getNotes: function () { var s = this.s; return this.map(function (r, c) { return s.f.note[s.key(r, c)] || ''; }); }, setNote: function (x) { return this.one('note', x); }, clearNote: function () { return this.one('note', ''); }, clearContent: function () { return this.setValue(''); },
  getMergedRanges: function () { var t = this; return this.s.merge.filter(function (m) { return m[0] >= t.r && m[0] < t.r + t.h && m[1] >= t.c && m[1] < t.c + t.w; }).map(function (m) { return new Range(t.s, m[0], m[1], m[2], m[3]); }); }
};
function Book(id) { this.id = id; this.s = []; }
Book.prototype = { getId: function () { return this.id; }, getUrl: function () { return 'https://sheet/' + this.id; }, getName: function () { return this.id; }, getSheets: function () { return this.s; }, getNumSheets: function () { return this.s.length; },
  createTextFinder: function (t) { var b = this; return { matchEntireCell: function () { return this; }, findAll: function () { var o = []; b.s.forEach(function (s) { for (var k in s.v) if (String(s.v[k]).toLowerCase() === t.toLowerCase()) { var p = k.split(','); o.push(new Range(s, +p[0], +p[1], 1, 1)); } }); return o; } }; }, getSheetByName: function (n) { return this.s.filter(function (x) { return x.name === n; })[0] || null; },
  insertSheet: function (n, i) { var s = new Sheet(this, n, 1000, 26); this.s.splice(i == null ? this.s.length : i, 0, s); return s; }, setActiveSheet: function (s) { this.act = s; }, moveActiveSheet: function (i) { this.s.splice(this.s.indexOf(this.act), 1); this.s.splice(i - 1, 0, this.act); } };
var CA = [[3, 7, '08:00', '09:30'], [11, 6, '`', '11:15'], [19, 8, '14H', '15H30'], [28, 7, '15H45', '17H15'], [37, 7, '17h30', '19h'], [45, 8, '19h15', '20h45']], CO = { 'MS TRANG': '#b7e1cd', 'MS LAN': '#6aa84f', 'MS TRÂM': '#fbbc04', 'MS P.ANH': '#ffff00', 'MS LÊ PHƯƠNG': '#9fc5e8' };
/* tab tháng giống file thật: cột đầu là d0, mỗi ngày 2 cột (nội dung, phòng) */
function month(book, name, d0, n, cells) {
  var s = book.insertSheet(name); s.nr = 1001; s.nc = 78; var p = d0.split('-');
  for (var i = 0; i < n; i++) { s.v['2,' + (3 + i * 2)] = new Date(+p[0], p[1] - 1, +p[2] + i); s.v['1,' + (3 + i * 2)] = { thu: 1 }; }
  CA.forEach(function (c) { s.v[(c[0] + 1) + ',1'] = c[2]; s.v[(c[0] + 1) + ',2'] = c[3]; s.merge.push([c[0] + 1, 1, c[1], 1]); });
  (cells || []).forEach(function (c) { var k = Math.round((Date.parse(c.d) - Date.parse(d0)) / 864e5); if (k < 0 || k >= n) return; var a = (c.r + 1) + ',' + (3 + k * 2); s.v[a] = c.t; s.v[(c.r + 1) + ',' + (4 + k * 2)] = c.p; Object.keys(CO).forEach(function (g) { if (c.t.indexOf(g) >= 0) s.f.bg[a] = CO[g]; }); });
  return s;
}
function make(now) {
  var B = {}, props = {}, cache = {}, T = now;
  function D(a, b, c, d, e, f, g) { if (!(this instanceof D)) return new Date(T).toString(); var x = arguments.length === 0 ? new Date(T) : arguments.length === 1 ? new Date(a) : new Date(a, b, c == null ? 1 : c, d || 0, e || 0, f || 0, g || 0); return x; }
  D.prototype = Date.prototype; D.now = function () { return T; }; D.parse = Date.parse; D.UTC = Date.UTC;
  var act = new Book('KET QUA'), g = { console: console, Date: D };
  g.SpreadsheetApp = { CopyPasteType: { PASTE_FORMAT: 'F', PASTE_DATA_VALIDATION: 'D', PASTE_VALUES: 'V' }, openById: function (id) { if (!B[id]) throw new Error('không có file ' + id); return B[id]; }, getActiveSpreadsheet: function () { return act; }, flush: function () {}, create: function (n) { return (B[n] = new Book(n)); } };
  g.PropertiesService = { getScriptProperties: function () { return { getProperty: function (k) { return props[k] || null; }, setProperty: function (k, v) { props[k] = v; }, deleteProperty: function (k) { delete props[k]; } }; } };
  g.CacheService = { getScriptCache: function () { return { get: function (k) { return cache[k] || null; }, put: function (k, v) { cache[k] = v; }, remove: function (k) { delete cache[k]; }, removeAll: function (a) { a.forEach(function (k) { delete cache[k]; }); } }; } };
  g.LockService = { getScriptLock: function () { return { waitLock: function () {}, tryLock: function () { return true; }, releaseLock: function () {} }; } };
  g.ContentService = { MimeType: { JSON: 'json' }, createTextOutput: function (t) { return { t: t, setMimeType: function () { return this; } }; } };
  g.Utilities = { sleep: function () {}, getUuid: function () { return require('crypto').randomUUID(); }, DigestAlgorithm: {}, Charset: {}, computeDigest: function (a, t) { return require('crypto').createHash('sha256').update(t).digest(); }, base64EncodeWebSafe: function (b) { return Buffer.from(b).toString('base64url'); }, parseDate: function (t) { return new Date(String(t).replace(' ', 'T') + ':00+07:00'); }, formatDate: function (d, tz, f) { var q = function (n) { return ('0' + n).slice(-2); }; return f.replace('yyyy', d.getFullYear()).replace('MM', q(d.getMonth() + 1)).replace(/\bM\b/, d.getMonth() + 1).replace('dd', q(d.getDate())).replace('HH', q(d.getHours())).replace('mm', q(d.getMinutes())).replace('ss', q(d.getSeconds())); } };
  var mail = []; g.MailApp = { sendEmail: function (a, b, c) { mail.push([a, b, c]); } };
  g.MimeType = { GOOGLE_SHEETS: 'gsheet' }; g.DriveApp = { getFileById: function () { throw new Error('không có Drive'); }, getFolderById: function () { throw new Error('không có Drive'); } };
  vm.createContext(g); vm.runInContext(fs.readFileSync(path.join(__dirname, '../../assign/apps-script.gs'), 'utf8'), g);
  var sec = (B[g.SECRET_ID] = new Book('BAO MAT')), a = sec.insertSheet('🔐 Tài khoản GV'); [['', ''], ['', ''], ['Tổng', 'thu'], ['Văn phòng', 'thu'], ['Doanh thu', 'thu'], ['Ms. Lan', 'thu'], ['Ms. Giang', 'thu']].forEach(function (r, i) { a.getRange(i + 1, 1, 1, 2).setValues([r]); });
  B[g.DSHS_ID] = new Book('DS HS'); var lich = (B[g.SCHED_ID] = new Book('LỊCH DẠY 2026(updated)'));
  var vp = (B[g.VP_ID] = new Book('LỊCH LÀM VIỆC TEAM VP'));
  return { mail: mail, pw: function (t, m) { for (var r = 1; r < 9; r++) if (a.get(r, 1) === t) a.getRange(r, 2).setValue(m); }, g: g, vp: vp, lich: lich, act: act, props: props, cache: cache, setNow: function (t) { T = t; }, post: function (o) { return JSON.parse(g.doPost({ postData: { contents: JSON.stringify(o) } }).t); }, list: function () { return JSON.parse(g.doGet({ parameter: { list: '1' } }).t); } };
}
/* tab tháng của Lịch văn phòng: mỗi ngày 5 cột, dòng 15 phút; ca = [[ngày, thứ tự người, [[vào, ra]], 'mau' nếu chỉ tô màu]] */
var VPC = ['#00ff00', '#ff00ff', '#e06666', '#cfe2f3', '#ed7d31'], VPN = ['QUYNH', 'Ms Hoài', 'VY', 'V.ANH TA', 'N.ANH TA'];
function vpMonth(book, name, d0, n, ca) {
  var s = book.insertSheet(name), p = d0.split('-'), hm = function (t) { return t.slice(0, 2) * 60 + +t.slice(3); }; s.nc = 176; s.vp = 1;
  for (var i = 0; i < n; i++) { s.v['3,' + (2 + i * 5)] = new Date(+p[0], p[1] - 1, +p[2] + i); VPN.forEach(function (x, j) { s.v['4,' + (2 + i * 5 + j)] = x; }); }
  for (var r = 0; r < 56; r++) s.v[(5 + r) + ',1'] = (450 + r * 15) / 1440;
  (ca || []).forEach(function (c) { var k = Math.round((Date.parse(c[0]) - Date.parse(d0)) / 864e5); if (k < 0 || k >= n) return; var col = 2 + k * 5 + c[1]; c[2].forEach(function (g) { var a = (hm(g[0]) - 450) / 15 + 5, b = g[1] ? (hm(g[1]) - 450) / 15 + 5 : a; for (var r = a; r <= b; r++) s.f.bg[r + ',' + col] = VPC[c[1]]; if (!c[3]) { s.v[a + ',' + col] = hm(g[0]) / 1440; if (g[1]) s.v[b + ',' + col] = hm(g[1]) / 1440; } }); });
  return s;
}
/* DS HS, DS CHUONG TRINH, KHOAN THU, SETTING; công thức học phí tính như file thật. hs = [[họ tên, năm sinh, phụ huynh, SĐT, mã lớp]], lop = [[mã, gv, học phí, sách, NOT/DONE]] */
function dshs(x, lop, hs, thu) {
  var B = x.g.SpreadsheetApp.openById(x.g.DSHS_ID), ct = B.insertSheet('DS CHUONG TRINH'), ds = B.insertSheet('DS HS'), kt = B.insertSheet('KHOAN THU'), st = B.insertSheet('SETTING'), tien = function (n) { return String(n).replace(/\B(?=(\d{3})+$)/g, '.') + ' đ'; };
  [ct, ds, kt].forEach(function (s) { s.dmy = 1; s.getRange(1, 1).setValue('STT'); });
  lop.forEach(function (l, i) { ct.getRange(i + 2, 1, 1, 10).setValues([[l[0], l[0].split('-Ms')[0], '30', l[3], l[2], '', '', '', l[1], l[4]]]); });
  (thu || []).forEach(function (t, i) { kt.getRange(i + 2, 1, 1, 7).setValues([[t[0], '', t[1], t[2], '', t[3], i + 1]]); });
  st.getRange(2, 1, 1, 11).setValues([['2025_MOVERS-30', 'MOVERS', '30', '1', '1', '', 'Ms Lan', '', '', 'QUỲNH', '']]);
  ds.calc = function (r, c) {
    var L = lop.filter(function (l) { return l[0] === ds.get(r, 8); })[0], n = function (k) { return +String(ds.get(r, k)).replace(/\D/g, '') || 0; }; if (!L && c !== 14) return '';
    if (c === 14) { var t = 0; for (var i = 2; i <= kt.getLastRow(); i++) if (kt.get(i, 3).toLowerCase() === ds.get(r, 3).toLowerCase() && (kt.get(i, 4) === ds.get(r, 8) || ds.fm[r + ',14'].indexOf('"' + kt.get(i, 4) + '"') >= 0)) t += +kt.get(i, 6); return tien(t); }
    return { 9: L[1], 10: tien(L[2]), 11: '0 đ', 12: tien(L[3]), 13: c === 13 && tien(n(10) - n(11) + n(12)), 15: c === 15 && tien(n(13) - n(14)), 16: L[4], 17: L[0].split('-Ms')[0] }[c];
  };
  hs.forEach(function (h, i) { var r = i + 2, F = x.g.feeFormula_(r); ds.getRange(r, 2, 1, 7).setValues([[new Date(2026, 6, 1), h[0], h[1], h[2], h[3], '', h[4]]]); Object.keys(F).forEach(function (c) { ds.getRange(r, +c).setFormula(F[c]); }); });
  return { ds: ds, kt: kt, ct: ct };
}
module.exports = { dshs: dshs, VPN: VPN, vpMonth: vpMonth, make: make, month: month, CA: CA, CO: CO };
