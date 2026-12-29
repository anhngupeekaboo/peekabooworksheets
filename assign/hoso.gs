/**
 * PEEKABOO – Hồ sơ trung tâm (Google Apps Script, dự án RIÊNG, không chung với apps-script.gs)
 * Trang Dashboard (office/hoso.js) gọi để mở thư mục, tạo thư mục, tải tệp lên và ẩn hồ sơ khỏi web.
 * Dự án này có quyền ghi Drive; dự án chính chỉ có quyền đọc, nên tách ra để lỗi quyền ở đây không làm hỏng đăng nhập của các trang khác.
 * Dịch vụ nâng cao cần bật: Drive API v3 (tên Drive). Bản kê quyền: assign/hoso-appsscript.json.
 * Không có lệnh nào xoá trên Drive: "xoá" ở web chỉ ghi mã vào danh sách ẩn (ScriptProperties, khoá an-<mã>).
 */
/* Mã thư mục "Hồ sơ trung tâm". Trên GitHub để null vì kho code ai cũng xem được; mã thật nằm trong bản dán. */
var GOC = null;
var CHINH = 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec';
var FOLDER = 'application/vnd.google-apps.folder', KHUC = 6291456, TOI_DA = 209715200, HAN = 1800;   /* khúc tải 6 MB (bội số của 256 KB), tệp tối đa 200 MB, phiên 30 phút */

function doGet() { return ra_({ ok: true }); }
function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.type === 'vao') return ra_(vao_(d));
    if (!phien_(d.tk)) return ra_({ ok: false, het: true, error: 'Hết phiên. Nhập mã lại.' });
    var f = { nhom: nhom_, mo: mo_, tao: tao_, tai: tai_, an: an_, hien: hien_ }[d.type];
    return ra_(f ? f(d) : { ok: false, error: 'Sai lệnh.' });
  } catch (err) { console.error(err); return ra_({ ok: false, error: err && err.vn ? err.message : 'Máy chủ bận. Thử lại sau ít phút.' }); }
}
function ra_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function loi_(s) { var e = new Error(s); e.vn = true; return e; }

/* Vào: nhờ dự án chính kiểm tài khoản Admin (không cần mã) hoặc Quản lý (cần mã); hs: 1 để dự án chính chặn tài khoản Văn phòng.
   Gọi lệnh luong với tháng trống: qua hết các bước kiểm thì dự án chính trả đúng câu "Sai tháng."; mọi câu khác đều coi là không được vào. */
function vao_(d) {
  if (d.gv !== 'Tổng' && !/^VP:/.test(String(d.gv))) return { ok: false, error: 'Tài khoản này không xem được hồ sơ.' };
  var r = UrlFetchApp.fetch(CHINH, { method: 'post', contentType: 'text/plain;charset=utf-8', payload: JSON.stringify({ type: 'luong', gv: String(d.gv).slice(0, 60), pw: String(d.pw || ''), pin: String(d.pin || ''), thang: '', hs: 1 }), muteHttpExceptions: true });
  var j; try { j = JSON.parse(r.getContentText()); } catch (e) { throw loi_('Máy chủ bận. Thử lại sau ít phút.'); }
  if (j.pinError) return { ok: false, pinError: j.pinError };
  if (j.error !== 'Sai tháng.') return { ok: false, error: j.error || 'Không vào được.' };
  var tk = Utilities.getUuid() + Utilities.getUuid();
  CacheService.getScriptCache().put('tk-' + tk, '1', HAN);
  var n = nhom_(); n.tk = tk; return n;
}
function phien_(tk) {
  if (typeof tk !== 'string' || !/^[0-9a-f-]{72}$/.test(tk)) return false;
  var c = CacheService.getScriptCache(); if (!c.get('tk-' + tk)) return false;
  c.put('tk-' + tk, '1', HAN); return true;
}

/* Chỉ nhận mã nằm trong thư mục "Hồ sơ trung tâm": đi ngược lên thư mục cha tới gốc. Trả đường dẫn [{id, t}] từ dưới gốc tới chính nó. */
function duong_(id) {
  if (!/^[\w-]{10,80}$/.test(String(id || ''))) throw loi_('Không tìm thấy hồ sơ.');
  var P = [], x = id;
  for (var i = 0; i < 15 && x !== GOC; i++) {
    var f; try { f = Drive.Files.get(x, { fields: 'id,name,mimeType,parents,trashed' }); } catch (e) { throw loi_('Không tìm thấy hồ sơ.'); }
    if (f.trashed || !f.parents || !f.parents.length) throw loi_('Hồ sơ này không nằm trong Hồ sơ trung tâm.');
    P.unshift({ id: f.id, t: f.name, thu: f.mimeType === FOLDER }); x = f.parents[0];
  }
  if (x !== GOC) throw loi_('Hồ sơ này không nằm trong Hồ sơ trung tâm.');
  return P;
}
function thuMuc_(id) { if (id === GOC) return []; var P = duong_(id); if (!P[P.length - 1].thu) throw loi_('Đây không phải thư mục.'); return P; }
function con_(ids) {
  var R = [], t = null;
  do {
    var j = Drive.Files.list({ q: '(' + ids.map(function (i) { return "'" + i + "' in parents"; }).join(' or ') + ') and trashed = false', fields: 'nextPageToken,files(id,name,mimeType,size,modifiedTime,webViewLink,parents)', pageSize: 1000, orderBy: 'folder,name_natural', pageToken: t || undefined });
    R = R.concat(j.files || []); t = j.nextPageToken;
  } while (t);
  return R;
}
function gon_(f) { return { id: f.id, t: f.name, thu: f.mimeType === FOLDER, m: f.mimeType, s: +f.size || 0, d: f.modifiedTime, u: f.webViewLink }; }
function dsAn_() { return PropertiesService.getScriptProperties().getProperties(); }

/* Trang đầu: các thư mục ngay trong gốc là nhóm, kèm những gì nằm trong từng nhóm */
function nhom_() {
  var an = dsAn_(), G = con_([GOC]).filter(function (f) { return !an['an-' + f.id]; }), T = G.filter(function (f) { return f.mimeType === FOLDER; }), C = T.length ? con_(T.map(function (f) { return f.id; })) : [];
  return { ok: true, goc: GOC, nhom: T.map(function (g) { return { id: g.id, t: g.name, con: C.filter(function (f) { return f.parents && f.parents.indexOf(g.id) >= 0 && !an['an-' + f.id]; }).map(gon_) }; }), le: G.filter(function (f) { return f.mimeType !== FOLDER; }).map(gon_) };
}
function mo_(d) {
  var P = thuMuc_(d.id), an = dsAn_(), A = con_([d.id]);
  return { ok: true, id: d.id, duong: P, con: A.filter(function (f) { return !an['an-' + f.id]; }).map(gon_), an: A.filter(function (f) { return an['an-' + f.id]; }).map(gon_) };
}
function ten_(s) { s = String(s || '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 200); if (!s) throw loi_('Chưa có tên.'); return s; }
/* chung: tải cả thư mục lên thì dùng lại thư mục cùng tên đã có, không tạo bản thứ hai */
function tao_(d) {
  thuMuc_(d.id); var t = ten_(d.t), lock = LockService.getScriptLock(); lock.waitLock(20000);
  try {
    var an = dsAn_(), cu = con_([d.id]).filter(function (f) { return f.mimeType === FOLDER && f.name === t && !an['an-' + f.id]; })[0];
    if (cu) return d.chung ? { ok: true, id: cu.id } : { ok: false, error: 'Đã có thư mục tên này.' };
    return { ok: true, id: Drive.Files.create({ name: t, mimeType: FOLDER, parents: [d.id] }).id };
  } finally { lock.releaseLock(); }
}
/* Tải tệp: khúc đầu gửi kèm tên, thư mục, dung lượng; các khúc sau gửi mã lượt tải (l) và vị trí (o) */
function tai_(d) {
  var B = Utilities.base64Decode(String(d.data || '')), c = CacheService.getScriptCache(), x;
  if (d.l) { x = JSON.parse(c.get('tai-' + d.l) || 'null'); if (!x) throw loi_('Lượt tải đã hết hạn. Tải lại tệp này.'); }
  else {
    thuMuc_(d.id); var t = ten_(d.t), n = +d.s, m = /^[\w.+-]+\/[\w.+-]+$/.test(d.m || '') ? d.m : 'application/octet-stream';
    if (!(n >= 0) || n > TOI_DA) throw loi_('Tệp lớn hơn 200 MB. Tải thẳng lên Drive.');
    if (n <= KHUC) {
      if (B.length !== n) throw loi_('Tệp gửi bị thiếu. Tải lại tệp này.');
      Drive.Files.create({ name: t, parents: [d.id] }, Utilities.newBlob(B, m, t)); return { ok: true, xong: true };
    }
    var r = UrlFetchApp.fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable', { method: 'post', contentType: 'application/json; charset=UTF-8', payload: JSON.stringify({ name: t, parents: [d.id] }), headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'X-Upload-Content-Type': m, 'X-Upload-Content-Length': String(n) }, muteHttpExceptions: true });
    var h = r.getHeaders(); if (r.getResponseCode() !== 200 || !(h.Location || h.location)) throw new Error('resumable ' + r.getResponseCode());
    x = { u: h.Location || h.location, n: n, o: 0 }; d.l = Utilities.getUuid();
  }
  var o = +d.o || 0, cuoi = o + B.length === x.n;
  if (o !== x.o || !B.length || o + B.length > x.n || (!cuoi && B.length !== KHUC)) throw loi_('Tệp gửi bị lệch. Tải lại tệp này.');
  var k = UrlFetchApp.fetch(x.u, { method: 'put', payload: B, contentType: 'application/octet-stream', headers: { 'Content-Range': 'bytes ' + o + '-' + (o + B.length - 1) + '/' + x.n }, followRedirects: false, muteHttpExceptions: true }), ma = k.getResponseCode();
  if (cuoi ? ma !== 200 && ma !== 201 : ma !== 308) throw new Error('put ' + ma);
  if (cuoi) { c.remove('tai-' + d.l); return { ok: true, xong: true }; }
  x.o = o + B.length; c.put('tai-' + d.l, JSON.stringify(x), 21600); return { ok: true, l: d.l, o: x.o };
}
/* Xoá khỏi web / hiện lại: chỉ ghi danh sách ẩn, không đụng tới Drive */
function an_(d) { duong_(d.id); PropertiesService.getScriptProperties().setProperty('an-' + d.id, new Date().toISOString()); return { ok: true }; }
function hien_(d) { duong_(d.id); PropertiesService.getScriptProperties().deleteProperty('an-' + d.id); return { ok: true }; }
