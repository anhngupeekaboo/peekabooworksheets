/* node tools/lich/test.js : thử phần Lịch dạy với file giả lập (không đụng file thật) */
process.env.TZ = 'Asia/Ho_Chi_Minh';
var fs = require('fs'), path = require('path'), assert = require('assert'), G = require('./gas.js'), L = require('../../office/lich-core.js'), n = 0;
function ok(name, f) { f(); n++; console.log('✓ ' + name); }
var root = path.join(__dirname, '../..'), cut = function (f) { var s = fs.readFileSync(path.join(root, f), 'utf8'); return s.slice(s.indexOf('/* LC-BEGIN */'), s.indexOf('/* LC-END */')); };
/* 4 lớp + 1 phụ đạo, tuần 7–13/12, rồi nhân ra đến 5/1 như file thật */
var gio = function (r) { var c = G.CA.filter(function (x) { return x[0] <= r; }).pop(); return { 3: '08:00 - 09:30', 11: '09:45 - 11:15', 19: '14:00 - 15:30', 28: '15:45 - 17:15', 37: '17:30 - 19:00', 45: '19:15 - 20:45' }[c[0]]; };
var C = function (d, r, t, p) { return { d: d, r: r, gio: gio(r), t: t, p: p || '' }; };
var wk = [C('2026-12-07', 40, '9_[LTM_15D] -  MOVERS B91 [8]\nMS LAN ', 'F3'), C('2026-12-09', 40, '9_[LTM_15D] -  MOVERS B91 [9]\nMS LAN ', 'F3'),
  C('2026-12-08', 47, '6_[LTM/48D] - GRF - STARTERS B92 [21]\nMS LAN', 'F1'), C('2026-12-10', 47, '6_[LTM/48D] - GRF - STARTERS B92 [22]\nMS LAN', 'F1'),
  C('2026-12-11', 37, '7_ STARTERS A93 - MY HOUSE [15]\nMS P.ANH', ''), C('2026-12-12', 37, '7_ STARTERS A93 - MY HOUSE [16]\nMS P.ANH - TEST - VY TA', 'F1'),
  C('2026-12-12', 15, 'PET C94 [9]\nMS LAN', 'F3'), C('2026-12-12', 19, '7_PET C94 [9]\nMS LAN ', 'B1'), C('2026-12-13', 19, '7_PET C94 [10]\nMS LAN ', 'B1'),
  C('2026-12-13', 7, 'PHỤ ĐẠO - MS P.ANH + QUỲNH TA', ''), C('2026-12-08', 38, ' ', 'B2')];
var dec = wk.concat(L.lcExtend(wk, '2026-12-14', '2027-01-05'));
function file(now) { var x = G.make(Date.parse(now)); G.month(x.lich, 'THANG 1', '2026-01-01', 37, [C('2026-01-03', 3, '9_MOVERS A95 [20]\nMS TRANG', 'G1')]); G.month(x.lich, 'THANG 11', '2026-11-02', 37, []); G.month(x.lich, 'THANG 12', '2026-11-30', 37, dec); return x; }
function dump(x) { return JSON.stringify(x.lich.s.map(function (s) { var o = {}; Object.keys(s.v).sort().forEach(function (k) { if (s.v[k] !== '' && String(s.v[k]).trim()) o[k] = s.v[k]; }); return [s.name, o]; })); }
var U = { gv: 'Tổng', pw: 'thu' }, call = function (x, o) { return x.post(Object.assign({}, U, o)); };
function txt(o, d, r) { var c = o.o.filter(function (c) { return c.d === d && c.r === r; })[0]; return c ? c.t : ''; }

ok('phần tính toán ở web và Apps Script giống nhau', function () { assert.equal(cut('office/lich-core.js'), cut('assign/apps-script.gs')); });
ok('nhân tuần: đúng số buổi, TEST, lên khoá, 2 ca cùng buổi', function () {
  var t = function (d, r) { return dec.filter(function (c) { return c.d === d && c.r === r; })[0].t; };
  assert.match(t('2026-12-30', 40), /B91 \[15\]\nMS LAN - TEST$/); assert.match(t('2026-12-17', 47), /B92 \[24\]\nMS LAN - TEST$/); assert.equal(t('2026-12-22', 47), 'CHỜ XẾP LỚP · GRF STARTERS B92\nMS LAN'); assert.equal(t('2026-12-31', 47), t('2026-12-22', 47));
  assert.match(t('2026-12-18', 37), /MY LUNCHBOX \[17\]\nMS P.ANH$/); assert.match(t('2026-12-19', 15), /\[11\]/); assert.match(t('2026-12-19', 19), /\[11\]/); assert.equal(t('2026-12-20', 7), 'PHỤ ĐẠO - MS P.ANH');
});
ok('chờ xếp lớp: OFF buổi cuối thì buổi cuối dời vào ô chờ, dạy lại thì về như cũ; ghi tên khoá mới thì lịch nối tiếp khoá mới', function () {
  var ap = function (cs, ch) { var m = {}; ch.forEach(function (x) { m[x.d + '|' + x.r] = x.moi; }); return cs.map(function (y) { var z = m[y.d + '|' + y.r]; return z == null ? y : Object.assign({}, y, { t: z }); }); }, t = function (cs, d) { return cs.filter(function (c) { return c.d === d && c.r === 47; })[0].t; };
  var k = { '2026-12-17|47': 'cô nghỉ' }, a = ap(dec, L.lcShift(dec, k)); assert.match(t(a, '2026-12-17'), /^OFF/); assert.match(t(a, '2026-12-22'), /^6_.*B92 \[24\]\nMS LAN - TEST$/); assert.match(t(a, '2026-12-24'), /^CHỜ XẾP LỚP · GRF STARTERS B92\n/);
  var b = ap(a, L.lcShift(a, {}, k)); assert.equal(t(b, '2026-12-17'), t(dec, '2026-12-17')); assert.equal(t(b, '2026-12-22'), t(dec, '2026-12-22'));
  var moi = dec.map(function (c) { return c.r === 47 && c.d >= '2026-12-22' ? Object.assign({}, c, { t: '6_GRF STARTERS C92 [' + ({ '2026-12-22': 1, '2026-12-24': 2, '2026-12-29': 3, '2026-12-31': 4, '2027-01-05': 5 })[c.d] + ']\nMS LAN' }) : c; });
  assert.match(t(L.lcExtend(moi, '2027-01-06', '2027-01-12'), '2027-01-07'), /C92 \[6\]/);
  assert.equal(L.lcParse('CHỜ XẾP LỚP · GRF STARTERS B92\nMS LAN').cu, 'GRF STARTERS B92');
});
ok('OFF rồi dạy lại: trở về đúng như cũ', function () {
  dec.filter(function (c) { return c.t.trim(); }).forEach(function (c) {
    var k = {}; k[c.d + '|' + c.r] = 'nghỉ'; var a = L.lcShift(dec, k), m = {}; a.forEach(function (x) { m[x.d + '|' + x.r] = x.moi; });
    var aft = dec.map(function (y) { var z = m[y.d + '|' + y.r]; return z == null ? y : Object.assign({}, y, { t: z }); }); assert(a.length, c.t);
    var b = L.lcShift(aft, {}, k), q = {}; b.forEach(function (x) { q[x.d + '|' + x.r] = x.moi; });
    aft.forEach(function (y, i) { var z = q[y.d + '|' + y.r] == null ? y.t : q[y.d + '|' + y.r], A = L.lcParse(z), B = L.lcParse(dec[i].t); assert.deepEqual([A.ten, A.n, A.gv, A.test, A.off, A.cd], [B.ten, B.n, B.gv, B.test, B.off, B.cd], c.t + ' / ' + y.d); });
  });
});
var x = file('2026-12-22T09:00:00+07:00'), o;
ok('sai mật khẩu hoặc tài khoản giáo viên: không xem, không ghi', function () { var a = dump(x); assert(!x.post({ type: 'lich', gv: 'Tổng', pw: 'sai' }).ok); assert(!x.post({ type: 'lich_save', gv: 'Ms. Lan', pw: 'thu', ch: [] }).ok); assert(!x.post({ type: 'lich_undo', gv: 'Ms. Lan', pw: 'thu', id: 2 }).ok); assert(!x.post({ type: 'lich_gv', gv: 'Ms. Lan', pw: 'thu' }).ok); assert.equal(dump(x), a); });
ok('tự thêm tuần: tạo THANG 1.2027, giữ nguyên THANG 1/2026 và phần đã có', function () {
  var old = JSON.stringify(x.lich.getSheetByName('THANG 1').v), d12 = JSON.stringify(x.lich.getSheetByName('THANG 12').v);
  o = call(x, { type: 'lich' }); assert(o.ok, o.error); assert.equal(o.loi, ''); assert.equal(o.den, '2027-01-24');
  var s = x.lich.getSheetByName('THANG 1.2027'); assert(s); assert.equal(s.get(2, 3), '28 -tháng 12'); assert.equal(s.get(1, 3), 'Thứ Hai');
  assert.equal(JSON.stringify(x.lich.getSheetByName('THANG 1').v), old); assert.equal(JSON.stringify(x.lich.getSheetByName('THANG 12').v), d12);
  assert.match(txt(o, '2027-01-06', 40), /B91 \[17\]/); assert.equal(o.log.length, 1); assert.equal(x.lich.s.map(function (s) { return s.name; }).join(), 'THANG 1,THANG 11,THANG 12,THANG 1.2027');
  assert.equal(s.f.bg['41,' + (3 + 9 * 2)], '#6aa84f');
});
ok('gọi lại trong tuần: không thêm nữa; tuần sau: thêm đúng 1 tuần', function () { var a = dump(x); call(x, { type: 'lich' }); assert.equal(dump(x), a); x.setNow(Date.parse('2026-12-28T08:00:00+07:00')); o = call(x, { type: 'lich' }); assert.equal(o.den, '2027-01-31'); x.setNow(Date.parse('2026-12-22T09:00:00+07:00')); });
var before = dump(x), ch;
ok('cô Lan OFF 22/12: gạch ô, buổi dời, không còn tính lương và số buổi', function () {
  var k = { '2026-12-22|47': 'cô nghỉ' }; ch = L.lcShift(o.o, k); var r = call(x, { type: 'lich_save', viec: 'OFF', ch: ch }); assert(r.ok, r.error); o = call(x, { type: 'lich' });
  assert.equal(txt(o, '2026-12-22', 47), 'OFF · cô nghỉ · CHỜ XẾP LỚP · GRF STARTERS B92\nMS LAN'); ['2026-12-24', '2027-01-07'].forEach(function (d) { assert.equal(txt(o, d, 47), 'CHỜ XẾP LỚP · GRF STARTERS B92\nMS LAN'); });
  var s = x.lich.getSheetByName('THANG 12'), c = 3 + 22 * 2; assert.equal(s.f.line['48,' + c], 'line-through'); assert.equal(s.get(48, 3 + 31 * 2), x.lich.getSheetByName('THANG 1.2027').get(48, 3 + 3 * 2));
  var ss = x.g.lgSessions_(s.getDataRange().getDisplayValues(), 2026, 12); assert(!ss.some(function (q) { return q.ngay > '2026-12-17' && /92/.test(q.lop); }), 'ô chờ xếp lớp không tính lương');
});
ok('web cũ ghi đè: từ chối và không ghi gì', function () { var a = dump(x), r = call(x, { type: 'lich_save', viec: 'x', ch: ch }); assert(!r.ok); assert.equal(dump(x), a); });
ok('không nhận công thức, ô ngoài ca, ngày chưa có', function () {
  var a = dump(x), t = function (y) { return call(x, { type: 'lich_save', viec: 'x', ch: [Object.assign({ d: '2026-12-23', r: 5, cu: '', moi: 'A', p: '', p2: '' }, y)] }); };
  assert(!t({ moi: '=IMPORTRANGE("a","b")' }).ok); assert(!t({ r: 1 }).ok); assert(!t({ r: 17 }).ok); assert(!t({ d: '2028-01-01' }).ok); assert.equal(dump(x), a);
});
ok('hoàn tác: file trở về y như trước', function () { var id = call(x, { type: 'lich' }).log[0].id, r = call(x, { type: 'lich_undo', id: id }); assert(r.ok, r.error); assert.equal(dump(x), before); assert(!call(x, { type: 'lich_undo', id: id }).ok); });
ok('trung tâm OFF 1/1 và ngày chưa xếp lịch (12/2)', function () {
  o = call(x, { type: 'lich' }); var k = {}; o.o.forEach(function (c) { if (c.d === '2027-01-01' && c.t.trim()) k[c.d + '|' + c.r] = 'Tết'; });
  var r = call(x, { type: 'lich_save', viec: 'nghỉ', ch: L.lcShift(o.o, k), nghi: { ngay: ['2027-01-01', '2027-02-12'], why: 'Tết' } }); assert(r.ok, r.error); assert.equal(r.nghi['2027-02-12'], 'Tết');
  x.setNow(Date.parse('2027-01-25T08:00:00+07:00')); delete x.cache.classes; ['2027-01-04', '2027-01-11', '2027-01-18', '2027-01-25'].forEach(function (d) { x.setNow(Date.parse(d + 'T08:00:00+07:00')); o = call(x, { type: 'lich' }); assert.equal(o.loi, ''); });
  assert.equal(o.den, '2027-02-28'); assert(x.lich.getSheetByName('THANG 2.2027')); assert.match(txt(o, '2027-02-12', 37), /^OFF · Tết · /); var a = L.lcParse(txt(o, '2027-02-12', 37)), b = L.lcParse(txt(o, '2027-02-13', 37)); assert.deepEqual([a.ten, a.n], [b.ten, b.n]);
});
ok('sang năm mới: danh sách lớp và bảng lương đọc đúng tab 2027', function () {
  delete x.cache.classes; var l = x.list(); assert(!l.classes.some(function (c) { return /A95/.test(c.lop); })); assert(l.classes.some(function (c) { return /B91|C91/.test(c.lop) && c.gv === 'Ms. Lan'; }));
  assert.equal(x.g.lichTabName_('2027', '01'), 'THANG 1.2027'); var r = x.post({ type: 'luong', gv: 'Tổng', pw: 'thu', pin: 'thu', thang: '2027-01' }); assert(r.ok, r.error); assert(r.ds.some(function (p) { return p.ten === 'MS LAN' && p.n > 10; })); assert(x.post({ type: 'luong', gv: 'Tổng', pw: 'thu', pin: 'thu', thang: '2026-12' }).ok);
});
ok('thêm giáo viên: nhận đúng tên, không nhầm Ms. Lan', function () { var r = call(x, { type: 'lich_gv', web: 'ms lan anh', ten: 'MS LAN ANH' }); assert(r.ok, r.error); x.g.LICH_GVM = null; assert.equal(x.g.teacherOf_('MS LAN ANH'), 'Ms. lan anh'); assert.equal(x.g.teacherOf_('MS LAN'), 'Ms. Lan'); assert(!call(x, { type: 'lich_gv', web: 'Ms. Lan', ten: 'MS LAN' }).ok); });

/* ---------- Lịch văn phòng ---------- */
var v = G.make(Date.parse('2026-12-23T09:00:00+07:00')), hoai = [], q, luu;
for (var i = 1; i < 35; i++) hoai.push([L.lcAdd('2026-11-30', i), 1, [['08:00', '11:30'], ['14:00', '21:00']], 'mau']);
G.vpMonth(v.vp, 'THANG 11', '2026-11-01', 35, [['2026-11-30', 0, [['14:00', '21:00']]], ['2026-11-10', 2, [['17:30', '21:00']]]]);
G.vpMonth(v.vp, 'THANG 12', '2026-11-30', 35, hoai.concat([['2026-11-30', 0, [['14:00', '21:00']]], ['2026-11-30', 2, [['17:00', '21:00']], 'mau'], ['2026-12-22', 0, [['07:30', '11:30'], ['16:30', '21:00']]], ['2026-12-23', 2, [['17:30', '']]], ['2026-12-24', 2, [['14:00', '21:00']]], ['2027-01-02', 3, [['07:30', '11:30']]]]));
function dv(x) { return JSON.stringify(x.vp.s.map(function (s) { var o = {}, b = {}; Object.keys(s.v).sort().forEach(function (k) { if (s.v[k] !== '') o[k] = s.v[k]; }); Object.keys(s.f.bg).sort().forEach(function (k) { if (s.f.bg[k] !== '#ffffff') b[k] = s.f.bg[k]; }); return [s.name, o, b, Object.keys(s.f.note).filter(function (k) { return s.f.note[k]; }).map(function (k) { return s.f.note[k]; })]; })); }
function at(o, d, ten) { return o.o.filter(function (c) { return c.d === d && c.ten === ten; })[0]; }
function put(d, ten, moi) { var c = at(q, d, ten); return { d: d, ten: ten, cu: c ? c.s : '', moi: moi }; }
var v0 = dv(v);
ok('lịch văn phòng: đọc đúng ca, người lương tháng, ca thiếu giờ ra', function () {
  q = call(v, { type: 'vp' }); assert(q.ok, q.error); assert.equal(at(q, '2026-12-22', 'QUYNH').s, '07:30-11:30, 16:30-21:00'); assert.equal(at(q, '2026-12-22', 'Ms Hoài').s, '~08:00-11:30, 14:00-21:00'); assert.deepEqual(Object.keys(q.thang), ['Ms Hoài']); assert.equal(at(q, '2026-12-23', 'VY').s, '17:30-');
  var m = v.g.vpMonth_(2026, 12); assert(!m.ca.some(function (c) { return !/\/12\/2026$/.test(c.ngay); })); assert.deepEqual(JSON.parse(JSON.stringify(m.loi)), [{ ngay: '23/12/2026', ten: 'VY', o: '17:30' }]); assert.equal(m.ca.filter(function (c) { return c.ten === 'QUYNH'; }).reduce(function (a, c) { return a + c.gio; }, 0), 8.5); assert.equal(dv(v), v0);
});
ok('lịch văn phòng: Văn phòng chỉ xem, giờ sai không ghi', function () {
  assert(v.post({ type: 'vp', gv: 'Văn phòng', pw: 'thu' }).ok); assert(!v.post({ type: 'vp', gv: 'Ms. Lan', pw: 'thu' }).ok); assert(!v.post({ type: 'vp_save', gv: 'Văn phòng', pw: 'thu', ch: [put('2026-12-24', 'QUYNH', { g: [['14:00', '21:00']] })] }).ok); assert(!v.post({ type: 'vp_undo', gv: 'Văn phòng', pw: 'thu', id: 2 }).ok);
  [[['21:00', '14:00']], [['14:00', '16:00'], ['16:00', '21:00']], [['14:05', '21:00']], [['=1', '21:00']], []].forEach(function (g) { assert(!call(v, { type: 'vp_save', ch: [put('2026-12-24', 'QUYNH', { g: g })] }).ok); }); assert(!call(v, { type: 'vp_save', ch: [put('2026-12-24', 'AI ĐÓ', { g: [['14:00', '21:00']] })] }).ok); assert.equal(dv(v), v0);
});
ok('lịch văn phòng: sửa ca, OFF, người lương tháng chỉ tô màu, tuần tháng 1 tạo tab mới', function () {
  luu = [put('2026-12-22', 'QUYNH', { g: [['14:00', '21:00']] }), put('2026-12-24', 'VY', { g: [['14:00', '21:00']], off: 'ốm' }), put('2026-12-25', 'Ms Hoài', { g: [['08:00', '11:30']] }), put('2027-01-05', 'VY', { g: [['17:30', '21:00']] })];
  var r = call(v, { type: 'vp_save', viec: 'thử', ch: luu }); assert(r.ok, r.error); q = r; var s = v.vp.getSheetByName('THANG 12'), c = 2 + 24 * 5 + 2;
  assert.equal(at(q, '2026-12-22', 'QUYNH').s, '14:00-21:00'); assert.equal(at(q, '2026-12-24', 'VY').s, 'OFF·ốm·14:00-21:00'); for (var i = 5; i < 61; i++) assert.equal(s.get(i, c), ''); assert.equal(s.f.line['4,' + c], 'line-through');
  assert.equal(at(q, '2026-12-25', 'Ms Hoài').s, '~08:00-11:30'); for (i = 5; i < 61; i++) assert.equal(s.get(i, 2 + 25 * 5 + 1), '');
  var j = v.vp.getSheetByName('THANG 1.2027'); assert(j); assert.equal(j.get(3, 2), '28/12/2026'); assert.equal(at(q, '2027-01-05', 'VY').s, '17:30-21:00'); assert.equal(at(q, '2027-01-02', 'V.ANH TA').s, '07:30-11:30'); assert.equal(at(q, '2027-01-02', 'Ms Hoài').s, '~08:00-11:30, 14:00-21:00');
  assert.equal(v.g.vpMonth_(2026, 12).off[0].why, 'ốm'); assert(!call(v, { type: 'vp_save', ch: luu }).ok);
});
ok('lịch văn phòng: hoàn tác trở về như cũ', function () { var r = call(v, { type: 'vp_undo', id: q.log[0].id }); assert(r.ok, r.error); var a = JSON.parse(dv(v)), b = JSON.parse(v0); assert.deepEqual(a[0], b[0]); assert.deepEqual(a[1], b[1]); assert(!call(v, { type: 'vp_undo', id: q.log[0].id }).ok); });
ok('lịch văn phòng: ngày giáp tháng ghi cả 2 tab', function () { q = call(v, { type: 'vp' }); var r = call(v, { type: 'vp_save', ch: [put('2026-11-30', 'QUYNH', { g: [['15:00', '20:00']] })] }); assert(r.ok, r.error); assert.equal(v.vp.getSheetByName('THANG 11').get(35, 2 + 29 * 5), '15:00'); assert.equal(v.vp.getSheetByName('THANG 12').get(35, 2), '15:00'); });

/* ---------- Chọn ca tuần ---------- */
function vp(o) { return v.post(Object.assign({ gv: 'Văn phòng', pw: 'thu', tuan: '2026-12-28' }, o)); }
var w = '2026-12-28', ngay = function (i) { return L.lcAdd(w, i); }, g1 = {}; g1[ngay(0)] = [['08:00', '11:30'], ['16:30', '21:00']]; g1[ngay(5)] = [['14:00', '17:30']];
ok('chọn ca: lưu riêng, chưa đụng file; giờ sai, tuần khác, tên lạ không nhận', function () {
  var f0 = dv(v), r = vp({ type: 'vc' }); assert(r.ok, r.error); assert.deepEqual(r.ten, G.VPN); assert.equal(v.post({ type: 'vc', gv: 'Văn phòng', pw: 'thu' }).tuan, w); assert(!v.post({ type: 'vc', gv: 'Ms. Lan', pw: 'thu' }).ok);
  assert(!vp({ type: 'vc', tuan: '2026-12-29' }).ok); assert(!vp({ type: 'vc', tuan: '2026-12-14' }).ok); assert(!vp({ type: 'vc_luu', ten: 'AI ĐÓ', g: {} }).ok); var sai = {}; sai[ngay(1)] = [['14:05', '21:00']]; assert(!vp({ type: 'vc_luu', ten: 'VY', g: sai }).ok);
  r = vp({ type: 'vc_luu', ten: 'V.ANH TA', g: g1, xong: 1 }); assert(r.ok, r.error); assert(r.c['V.ANH TA'].x); assert(!vp({ type: 'vc_luu', ten: 'V.ANH TA', g: {}, xong: 1 }).ok); assert.equal(dv(v), f0);
});
ok('chọn ca: đủ mọi người mới gửi mail, chỉ gửi 1 lần', function () {
  var h = {}, r; h[ngay(1)] = [['08:00', '11:30']]; ['QUYNH', 'Ms Hoài', 'VY'].forEach(function (t) { r = vp({ type: 'vc_luu', ten: t, g: h, xong: 1 }); assert.equal(r.loi, ''); }); assert.equal(v.mail.length, 0);
  r = vp({ type: 'vc_luu', ten: 'N.ANH TA', g: {}, xong: 1 }); assert(r.ok); assert.match(r.loi, /Chưa có Gmail/);
  var c = v.act.insertSheet('⚙️ Cài đặt web'); c.appendRow(['Gmail nhận tin chọn ca', 'a@example.com, b@example.com']); r = vp({ type: 'vc_luu', ten: 'N.ANH TA', g: {}, xong: 1, v: 1 }); assert.equal(r.loi, ''); assert(r.mail); assert.equal(v.mail.length, 1); assert.equal(v.mail[0][0], 'a@example.com,b@example.com'); assert.match(v.mail[0][2], /V\.ANH TA \(11,5 giờ\)/); assert.match(v.mail[0][2], /Không trực/);
  assert(vp({ type: 'vc_luu', ten: 'N.ANH TA', g: {}, xong: 1, v: 2 }).ok); assert.equal(v.mail.length, 1);
});
ok('chọn ca: chốt cần mật khẩu Tổng, ghi vào file, khoá lại, hoàn tác và mở lại được', function () {
  var f0 = dv(v); v.pw('Tổng', 'khac'); assert(!vp({ type: 'vc_chot', mk: 'thu' }).ok); assert.equal(dv(v), f0); var r = vp({ type: 'vc_chot', mk: 'khac' }); assert(r.ok, r.error); assert(r.chot);
  var K = function (i, t) { return r.file[ngay(i) + '|' + t]; }; assert.deepEqual(K(0, 'V.ANH TA').g, g1[w]); assert(!K(0, 'V.ANH TA').mau); assert.deepEqual(K(1, 'Ms Hoài').g, [['08:00', '11:30']]); assert(K(1, 'Ms Hoài').mau); assert(!K(2, 'Ms Hoài')); assert(!K(3, 'N.ANH TA'));
  assert(!vp({ type: 'vc_luu', ten: 'VY', g: {}, v: 1 }).ok); assert(!vp({ type: 'vc_chot', mk: 'khac' }).ok);
  var l = v.post({ type: 'vp', gv: 'Tổng', pw: 'khac' }); assert.match(l.log[0].viec, /^Chốt lịch tuần 28\/12/); r = v.post({ type: 'vp_undo', gv: 'Tổng', pw: 'khac', id: l.log[0].id }); assert(r.ok, r.error); assert(r.o.some(function (c) { return c.d === ngay(2) && c.ten === 'Ms Hoài'; }));
  r = vp({ type: 'vc_chot', mk: 'khac', mo: 1 }); assert(r.ok); assert(!r.chot); assert(vp({ type: 'vc_luu', ten: 'VY', g: {}, v: 1 }).ok);
});
/* đổi ngày bắt đầu + lớp phụ đạo nhiều TA, lương riêng */
function ap(cells, ch) { var m = {}; ch.forEach(function (x) { m[x.d + '|' + x.r] = x; }); return cells.map(function (c) { var x = m[c.d + '|' + c.r]; if (x) delete m[c.d + '|' + c.r]; return x ? C(c.d, c.r, x.moi, x.p2) : c; }).concat(Object.keys(m).map(function (k) { return C(m[k].d, m[k].r, m[k].moi, m[k].p2); })).filter(function (c) { return c.t.trim(); }); }
var kh = [C('2026-12-14', 40, '7_STARTERS A98 - CLOTHES [1]\nMS LAN', 'F3'), C('2026-12-17', 40, '7_STARTERS A98 - CLOTHES [2]\nMS TRÂM', 'F3')]; kh = kh.concat(L.lcExtend(kh, '2026-12-21', '2027-01-24'));
var day = function (a) { return a.filter(function (c) { return !L.lcParse(c.t).off; }).sort(function (x, y) { return x.d < y.d ? -1 : 1; }).map(function (c) { var p = L.lcParse(c.t); return c.d.slice(5) + ':' + p.n + (p.test ? 'T' : '') + p.gv.slice(3, 5); }); };
ok('đổi ngày bắt đầu: dời trễ, dời lại như cũ, dời sớm, ngày nghỉ, chỗ đã có lớp', function () {
  var id = '2027-01-04|40', r = L.lcStart(kh, id, '2026-12-20', {}); assert.equal(r.den, '2026-12-21'); var a = ap(kh, r.ch);
  assert.deepEqual(day(a).slice(0, 8), ['12-21:1LA', '12-24:2TR', '12-28:3LA', '12-31:4TR', '01-04:5LA', '01-07:6TR', '01-11:7LA', '01-14:8TTR']); assert.equal(L.lcParse(a[0].t).cd, 'CLOTHES');
  var b = L.lcStart(a, id, '2026-12-14', {}); assert.deepEqual(day(ap(a, b.ch)), day(kh));
  r = L.lcStart(kh, id, '2026-12-07', { '2026-12-10': 'nghỉ' }); assert.deepEqual(day(ap(kh, r.ch)).slice(0, 3), ['12-07:1LA', '12-14:2LA', '12-17:3TR']); assert(r.ch.every(function (x) { return x.d !== '2026-12-10'; }));
  assert.match(L.lcStart(kh.concat([C('2026-12-07', 40, '9_MOVERS A97 [30]\nMS LAN')]), id, '2026-12-07', {}).loi, /MOVERS A97 \[30\]/); assert(L.lcStart(kh, id, '2027-03-01', {}).loi); assert.equal(L.lcStart(kh, id, '2026-12-14', {}).ch.length, 0);
  /* khoá trước của cùng lớp không bị đụng tới */
  var n = L.lcStart(dec, '2026-12-24|47', '2026-12-29', {}); assert.equal(n.tu, '2026-12-22'); assert(n.ch.every(function (x) { return x.d >= '2026-12-22'; }));
});
ok('phụ đạo nhiều TA: đọc đủ tên, tuần tự thêm để trống TA', function () {
  var t = L.lcPd('MS LAN', ['QUỲNH', 'V.ANH', 'VY']); assert.equal(t, 'PHỤ ĐẠO - MS LAN + QUỲNH TA + V.ANH TA + VY TA'); var p = L.lcParse(t); assert.deepEqual([p.k, p.gv, p.tas, p.ta], ['pd', 'MS LAN', ['QUỲNH', 'V.ANH', 'VY'], 'VY']);
  assert.equal(L.lcBump(t), 'PHỤ ĐẠO - MS LAN'); assert.deepEqual(L.lcParse('9_FLYERS A21 [30] \nMS TRANG - TEST QUỲNH TA').tas, ['QUỲNH']); assert.deepEqual(L.lcParse(L.lcOff(t, 'nghỉ')).tas, p.tas);
});
ok('phụ đạo: lương riêng vào bảng lương, giá chung cho buổi khác, hoàn tác bỏ cả lương', function () {
  var y = file('2026-12-22T09:00:00+07:00'); call(y, { type: 'lich' }); var D = y.g.SpreadsheetApp.openById(y.g.DSHS_ID), G1 = D.insertSheet('LUONG GV'), S1 = D.insertSheet('SETTING');
  G1.appendRow(['', 'GV', '', 'Cấp', 'hi', 'lo']); G1.appendRow(['', 'Ms Lan', '', 'Phụ đạo', '100000', '']); for (var i = 0; i < 1; i++) S1.appendRow(['', '', '', '', '', '', 'x', '']); S1.appendRow(['', '', '', '', '', '', 'QUỲNH TA', '50000']);
  var t = L.lcPd('MS LAN', ['QUỲNH', 'VY']), ch = ['2026-12-23', '2026-12-30'].map(function (d) { return { d: d, r: 21, cu: '', moi: t, p: '', p2: 'F9' }; }), lg = [{ tu: '2026-12-30', den: '2026-12-30', ca: '14:00', vt: 'GV', ten: 'MS LAN', gia: 180000 }, { tu: '2026-12-23', den: '', ca: '14:00', vt: 'TA', ten: 'VY', gia: 70000 }, { tu: '2026-12-23', den: '', ca: '14:00', vt: 'TA', ten: 'QUỲNH', gia: 0 }];
  assert(!y.post({ type: 'lich_save', gv: 'Văn phòng', pw: 'thu', viec: 'pd', ch: ch, luong: lg }).ok); assert(!call(y, { type: 'lich_save', viec: 'pd', ch: ch, luong: [Object.assign({}, lg[0], { gia: 9e9 })] }).ok); assert(!D.getSheetByName('LUONG PHU DAO'));
  var r = call(y, { type: 'lich_save', viec: 'pd', ch: ch, luong: lg }); assert(r.ok, r.error); assert.equal(D.getSheetByName('LUONG PHU DAO').getLastRow(), 3);
  var bang = function () { var o = {}, j = call(y, { type: 'luong', pin: 'thu', thang: '2026-12' }); assert(j.ok, j.error || j.pinError); j.ds.forEach(function (x) { x.ds.forEach(function (z) { if (/PHỤ ĐẠO - MS LAN/.test(z.lop)) (o[x.ten] = o[x.ten] || []).push(z.gia); }); }); return o; };
  assert.deepEqual(bang(), { 'MS LAN': [100000, 180000], 'QUỲNH TA': [50000, 50000], 'VY TA': [70000, 70000] });
  assert(call(y, { type: 'lich_undo', id: r.log[0].id }).ok); assert.deepEqual(bang(), {}); assert(call(y, { type: 'lich_save', viec: 'pd', ch: ch }).ok); assert.deepEqual(bang()['MS LAN'], [100000, 100000]); assert.deepEqual(bang()['VY TA'], [0, 0]);
  r = call(y, { type: 'lich', tu: '2026-11-02' }); assert.equal(r.tu, '2026-11-02'); assert.equal(r.pdl, 1); assert(!JSON.stringify(r).match(/180000|70000/));
});
ok('chia TA: buổi đã có 2 TA giữ nguyên, cả hai đều tính là bận', function () {
  var ce = [C('2026-12-28', 21, L.lcPd('MS LAN', ['VY', 'QUỲNH'])), C('2026-12-28', 22, 'PHỤ ĐẠO - MS TRÂM')], vp = {}; ['VY', 'QUYNH', 'V.ANH TA'].forEach(function (n) { for (var i = 0; i < 7; i++) vp[L.lcAdd('2026-12-28', i) + '|' + n] = { g: [['08:00', '11:30']] }; });
  var r = x.g.taXep_(ce, vp, ['VY', 'QUYNH', 'V.ANH TA'], { '2026-12-28|21': 'QUYNH' }, '2026-12-28', '2026-12-24'); assert.equal(JSON.stringify(r.ch.map(function (z) { return [z.r, z.moi]; })), JSON.stringify([[22, 'PHỤ ĐẠO - MS TRÂM + V.ANH TA']]));
});
/* ---------- thêm, sửa học sinh ---------- */
var LA = '2025_MOVERS-30-Ms Lan-B41', LB = '2025_FLYERS-30-Ms Lan-A41', LC = '2025_MOVERS-30-Ms Trang-B50', LD = '2025_KET-30-Ms Lan-A9';
function truong() {
  var y = file('2026-12-22T09:00:00+07:00'); y.f = G.dshs(y, [[LA, 'Ms Lan', 3000000, 200000, 'DONE'], [LB, 'Ms Lan', 3500000, 0, 'NOT'], [LC, 'Ms Trang', 3000000, 200000, 'NOT'], [LD, 'Ms Lan', 1, 0, 'DONE']],
    [['TRẦN BẢO AN (Tom)', '2015', 'Mẹ An', '0900 000 001', LA], ['TRẦN BẢO AN (Tom)', '2015', 'Mẹ An', '0900 000 001', LB], ['LÊ MINH (Leo)', '2016', '', '', LB], ['TRẦN BẢO AN (Tom)', '2018', 'Ba Hai', '0900 000 009', LC]],
    [['1/7/2026', 'TRẦN BẢO AN (Tom)', LA, 3200000], ['1/9/2026', 'TRẦN BẢO AN (Tom)', LB, 1000000], ['2/9/2026', 'TRẦN BẢO AN (Tom)', LC, 500000]]); return y;
}
var VPA = { gv: 'Văn phòng', ns: 'QUỲNH', nsTen: 'Quỳnh' };
ok('thêm học sinh: đủ thông tin, học phí theo lớp, giữ số 0 đầu SĐT, chặn trùng và lớp đã đóng', function () {
  var y = truong(), m = { ten: 'nguyễn  hà my', nick: 'Emma', ns: '2016', gt: 'Nữ', ph: 'Mẹ Hà', sdt: '0912345678', nghe: '', dc: '=1+1', note: '', dk: '2026-12-20' }, q = { type: 'hs_new', to: LC, moi: m };
  assert.match(call(y, Object.assign({}, q, { gv: 'Văn phòng' })).error, /người sửa/); assert.match(y.post(Object.assign({}, q, { gv: 'Ms. Lan', pw: 'thu' })).error, /không xem được/); assert.match(call(y, Object.assign({}, q, { to: LA })).error, /không còn mở/);
  [['ten', ''], ['ten', '=A1'], ['ns', '16'], ['ns', '31/2/2016'], ['sdt', '123'], ['dk', ''], ['gt', 'x']].forEach(function (c) { var z = Object.assign({}, m); z[c[0]] = c[1]; assert(call(y, Object.assign({}, q, { moi: z })).error, c.join()); }); assert.equal(y.f.ds.getLastRow(), 5);
  var r = call(y, Object.assign({}, q, VPA)); assert(r.ok, r.error); assert.deepEqual([r.hs.row, r.hs.ten, r.hs.ns, r.hs.sdt, r.hs.lop, r.hs.gv, r.hs.dk, r.hs.gt, r.hs.phai, r.hs.con], [6, 'NGUYỄN HÀ MY (Emma)', '2016', '0912345678', LC, 'Ms Trang', '2026-12-20', 'Nữ', 3200000, 3200000]); assert.equal(r.hs.dc, '=1+1');
  assert.match(call(y, q).error, /đã có tên/); r = call(y, Object.assign({}, q, { to: LB })); assert.match(r.ask, /MOVERS B50/); assert(call(y, Object.assign({}, q, { to: LB, force: 1 })).ok);
  var c = call(y, { type: 'center' }); assert.equal(c.v, 10); assert.equal(c.lop.filter(function (l) { return l.id === LC; })[0].hs, 2); var b = y.g.hsBao_(); assert.equal(b.length, 1); assert.deepEqual([b[0].viec, b[0].sang, b[0].ng], ['Thêm học sinh mới', 'MOVERS B50', 'Quỳnh']);
});
ok('sửa học sinh: chỉ ghi ô thay đổi, sửa ở mọi khoá của bé, không đụng bé khác trùng tên', function () {
  var y = truong(), id = { type: 'hs_edit', ten: 'TRẦN BẢO AN (Tom)', lop: LB, row: 3 }, D = y.f.ds;
  assert.match(call(y, Object.assign({ moi: {} }, id)).error, /Chưa có gì/); assert.match(call(y, Object.assign({}, id, { gv: 'Văn phòng', moi: { ph: 'x' } })).error, /người sửa/);
  var r = call(y, Object.assign({}, id, VPA, { moi: { sdt: '0988 777 666', note: 'dị ứng' } })); assert(r.ok, r.error); assert.deepEqual([2, 3, 5].map(function (i) { return D.get(i, 6); }), ['0988 777 666', '0988 777 666', '0900 000 009']); assert.deepEqual([D.get(2, 19), D.get(3, 19), D.get(3, 5)], ['', 'dị ứng', 'Mẹ An']); assert.equal(r.ds.length, 2);
});
ok('đổi tên: học phí, điểm danh, phụ đạo, phiếu, bài tập đi theo tên mới; bé trùng tên giữ nguyên', function () {
  var y = truong(), g = y.g, cu = 'TRẦN BẢO AN (Tom)', kq = y.act, w = kq.insertSheet('Tuần 14.12 – 20.12.2026'), px = kq.insertSheet('📝 Phiếu nhận xét'); y.props.DD_BOOK = 'DDB'; var bk = g.SpreadsheetApp.create('DDB'), dd = bk.insertSheet('Điểm danh'), pd = bk.insertSheet('Phụ đạo');
  w.getRange(4, 1, 2, 4).setValues([['Trần Bảo An', 'Tom', 'FLYERS A41 · T7', ''], ['Trần Bảo An', 'Tom', 'MOVERS B50', '']]); px.getRange(3, 1, 1, 5).setValues([['FLYERS A41', '2026-11', '', '', JSON.stringify({ students: [{ name: 'Trần Bảo An', nickname: 'Tom', ws: ['9'] }] })]]);
  dd.getRange(2, 1, 2, 7).setValues([['2026-12-01', 'FLYERS A41', '3', '', 'Trần Bảo An', 'Tom', 'Có mặt'], ['2026-12-01', 'MOVERS B50', '3', '', 'Trần Bảo An', 'Tom', 'Vắng']]); pd.getRange(2, 1, 1, 8).setValues([['a', 'Trần Bảo An', 'Tom', 'FLYERS A41', '', '', '', 'Chờ lịch']]);
  g.cheAdd_('Tổng', cu, LB, { n: 3, tu: '2026-09-01' });
  var r = call(y, { type: 'hs_edit', ten: cu, lop: LB, row: 3, moi: { ten: 'Trần Bảo Ân', nick: 'Tommy' } }); assert(r.ok, r.error); assert.equal(r.note, ''); assert.deepEqual([r.hs.ten, r.hs.da, r.hs.con], ['TRẦN BẢO ÂN (Tommy)', 1000000, 2500000]);
  assert.deepEqual([2, 3, 4].map(function (i) { return y.f.kt.get(i, 3); }), ['TRẦN BẢO ÂN (Tommy)', 'TRẦN BẢO ÂN (Tommy)', cu]); assert.equal(y.f.ds.get(5, 3), cu); assert(g.cheMap_()['TRẦN BẢO ÂN (Tommy)|' + LB]);
  assert.deepEqual([w.get(4, 1), w.get(4, 2), w.get(5, 1), dd.get(2, 5), dd.get(3, 5), pd.get(2, 2)], ['Trần Bảo Ân', 'Tommy', 'Trần Bảo An', 'Trần Bảo Ân', 'Trần Bảo An', 'Trần Bảo Ân']); var s = JSON.parse(px.get(3, 5)).students[0]; assert.deepEqual([s.name, s.nickname, s.ws], ['Trần Bảo Ân', 'Tommy', ['9']]);
  assert.match(call(y, { type: 'hs_edit', ten: 'LÊ MINH (Leo)', lop: LB, row: 4, moi: { ten: 'TRẦN BẢO ÂN', nick: 'Tommy' } }).error, /Trong lớp đã có/);
});
/* ---------- chuyển lớp giữa khoá ---------- */
/* khoá cũ 30 buổi 4.800.000, sách 450.000, đã đóng đủ, lớp cũ học 22 buổi; lớp mới 5.100.000, đã học 3 buổi, sách 500.000 */
var CU_ = 'GRF-MOVERS_1-30-MS LÊ PHƯƠNG-A28', MOI_ = '2024_FLYERS-30-Ms Trang-B21';
function chuyen(thu) {
  var x = G.make(Date.parse('2027-01-02T10:00:00+07:00')), o = [], them = function (ten, d0, so, ng, r) { for (var i = 0, d = Date.parse(d0); so[0] <= so[1]; i++, d += 864e5) if (d !== Date.parse('2027-01-01') && ng.indexOf(new Date(d).getUTCDay()) >= 0) o.push(C(new Date(d).toISOString().slice(0, 10), r, ten + ' [' + so[0]++ + ']\nMS TRANG', 'B1')); };
  them('9_[LTM]_GRF MOVERS A28 -', '2026-12-01', [14, 28], [2, 4], 45); them('9_MOVERS A28 -', '2026-12-01', [3, 20], [1, 3], 46); them('9_[LTM_30D] FLYERS B21', '2026-12-19', [1, 9], [5, 6], 41);
  o.forEach(function (c) { if (/GRF MOVERS A28/.test(c.t)) c.t = c.t.replace(/\[(\d+)\]/, function (a, k) { return '[' + (+k - (c.d > '2026-12-10' ? 1 : 0)) + ']'; }); });
  G.month(x.lich, 'THANG 12', '2026-11-30', 32, o); G.month(x.lich, 'THANG 1.2027', '2027-01-01', 31, o);
  x.f = G.dshs(x, [[CU_, 'MS LÊ PHƯƠNG', 4800000, 450000, 'NOT'], [MOI_, 'Ms Trang', 3750000, 500000, 'NOT']], [['NGUYỄN VĂN AN (Andy)', '2015', 'A', '0900000001', CU_]], thu || [['20/10/2026', 'NGUYỄN VĂN AN (Andy)', CU_, 5250000]]);
  return x;
}
var VAO = { ngay: '2027-01-02', tru: 3, tong: 30, hp: 5100000, giam: 510000, tl: 500000, nd: '', cl: { lop: 'GRF MOVERS A28', tong: 30, tru: 0, hoc: 22, hp: 4800000, no: 0, du: 1280000 } };
ok('chuyển lớp giữa khoá: trừ học phí dư một lần, lưu phần lớp cũ, sửa lại được; thiếu vao thì chạy như trước', function () {
  var x = chuyen(), q = { type: 'hs_move', ten: 'NGUYỄN VĂN AN (Andy)', lop: CU_, row: 2, to: MOI_ }, r;
  r = call(x, { type: 'vgk_dem', lop: CU_, ngay: '2027-01-02' }); assert.equal(r.tru, 22); r = call(x, { type: 'vgk_dem', lop: MOI_, ngay: '2027-01-02' }); assert.deepEqual([r.tru, r.kg, r.dau], [3, '2026-12-19', '2027-01-02']);
  assert.match(call(x, Object.assign({}, q, { vao: Object.assign({}, VAO, { cl: undefined }) })).error, /lớp cũ/); assert.match(call(x, Object.assign({}, q, { vao: Object.assign({}, VAO, { cl: Object.assign({}, VAO.cl, { no: 5 }) }) })).error, /vừa thay đổi/); assert.equal(x.f.ds.get(2, 8), CU_);
  r = call(x, Object.assign({}, q, { vao: VAO })); assert(r.ok, r.error); assert.deepEqual([r.hs.lop, r.hs.hp, r.hs.giam, r.hs.tl, r.hs.phai, r.hs.da, r.hs.con], [MOI_, 5100000, 1790000, 500000, 3810000, 0, 3810000]); assert.equal(x.f.kt.getLastRow(), 2);
  var v = call(x, { type: 'center' }); assert.equal(v.cl, 1); v = v.vgk['NGUYỄN VĂN AN (Andy)|' + MOI_]; assert.deepEqual([v.tru, v.giam, v.cl.du, v.cl.hoc, v.cl.lop], [3, 510000, 1280000, 22, 'GRF MOVERS A28']);
  r = call(x, { type: 'hs_vgk', ten: q.ten, lop: MOI_, row: 2, phi: 1, vao: Object.assign({}, VAO, { tru: 4, giam: 680000 }) }); assert(r.ok, r.error); assert.deepEqual([r.hs.phai, r.hs.hp], [3640000, 5100000]);
  x = chuyen(); r = call(x, q); assert(r.ok, r.error); assert.deepEqual([r.hs.da, r.vgk], [5250000, undefined]);
});
ok('chuyển lớp: cách tính học phí dư và chữ của phiếu', function () {
  var w = { document: { currentScript: { src: '' } } }; new Function('window', 'document', fs.readFileSync(path.join(root, 'office/phieu-hp.js'), 'utf8'))(w, w.document); var P = w.PKHp, du = function (a) { return P.du(Object.assign({ tong: 30, tru: 0, hoc: 22, hp: 4800000, no: 0 }, a)); };
  assert.deepEqual([du({}), du({ hoc: 15 }), du({ no: 1000000 }), du({ no: 2000000 }), du({ hoc: 30 }), du({ tru: 10, hp: 3200000 }), du({ tru: 10, hp: 3200000, hoc: 5 })], [1280000, 2400000, 280000, -720000, 0, 1280000, 3200000]);
  var o = { ten: 'Andy', ck: 'Văn An Andy', lop: 'FLYERS B21', cap: 'FLYERS', tong: 30, hp: 5100000, giam: 510000, tl: 500000, tru: 3, ngay: '2027-01-02', kg: '2026-12-19', gia: [5100000, 4125000], cl: VAO.cl }, t = P.mau(o);
  assert.match(t, /tham gia được 22 buổi, còn lại 8 buổi, vì vậy trung tâm trừ học phí 8 buổi là 1\.280\.000/); assert.match(t, /5\.100\.000 - 510\.000 - 1\.280\.000 = 3\.310\.000/); assert.match(t, /tổng học phí và tài liệu của con là: 3\.810\.000/); assert.match(t, /Hoc phi Van An Andy FLYERS B21/);
  /* mẫu cô gửi: MOVERS B19 */
  t = P.mau({ ten: 'Ben', lop: 'MOVERS B19', cap: 'MOVERS', tong: 30, hp: 4800000, giam: 0, tl: 0, tru: 0, ngay: '2026-09-22', kg: '2026-10-01', gia: [4800000, 4125000], cl: { lop: 'MOVERS A19', tong: 30, tru: 0, hoc: 15, hp: 4800000, no: 0, du: 2400000 } });
  assert.match(t, /còn lại 15 buổi, vì vậy trung tâm trừ học phí 15 buổi là 2\.400\.000/); assert.match(t, /4\.800\.000 - 2\.400\.000 = 2\.400\.000/); assert.match(t, /tiếp tục sử dụng tài liệu/); assert.match(t, /tổng học phí của con là: 2\.400\.000/);
  t = P.mau(Object.assign({}, o, { hp: 1000000, giam: 0, tl: 0 })); assert.match(t, /còn dư là 280\.000/); assert.doesNotMatch(t, /Vietcombank/);
  /* mã VietQR: không có số tiền thì y hệt mã in sẵn phieu/qr-vcb.png */
  assert.equal(P.qr(0, ''), '00020101021138540010A00000072701240006970436011010724579790208QRIBFTTA53037045802VN63049F0A'); assert.match(P.qr(3810000, 'Hoc phi Văn An (Andy)'), /^000201010212.*5407\d{7}5802VN62\d\d08\d\dHoc phi Van An Andy6304[0-9A-F]{4}$/);
});
/* ---------- vinh danh ---------- */
ok('vinh danh: ghi 1 lần, giáo viên của lớp được báo, nhắc tới khi bấm Đã chụp, đi theo lớp mới và tên mới', function () {
  var y = truong(), leo = { ten: 'LÊ MINH (Leo)', lop: LB, row: 4 }, L = { gv: 'Ms. Lan', pw: 'thu' }, q = Object.assign({ type: 'vd_luu', id: 'vdtest00001', nd: 'Cambridge Flyers 15 khiên', ngay: '' }, leo), ds = function (u) { return y.post(Object.assign({ type: 'vd' }, u || L)).vd; };
  assert.deepEqual(ds(), []); assert.equal(call(y, { type: 'center' }).vd, 1);
  assert.match(y.post(Object.assign({}, q, L)).error, /không xem được/); assert.match(call(y, Object.assign({}, q, { gv: 'Văn phòng' })).error, /người sửa/); assert.match(call(y, Object.assign({}, q, { nd: ' ' })).error, /thành tích/); assert.match(call(y, Object.assign({}, q, { ngay: '1/2' })).error, /Ngày/); assert.match(call(y, Object.assign({}, q, { ten: 'AI ĐÓ' })).error, /vừa thay đổi/);
  var r = call(y, Object.assign({}, q, VPA)); assert(r.ok, r.error); assert(call(y, Object.assign({}, q, VPA)).ok); assert.equal(r.be.length, 1);
  var a = ds(); assert.equal(a.length, 1); assert.deepEqual([a[0].ten, a[0].nick, a[0].lop, a[0].gv, a[0].nd, a[0].ngay, a[0].ai, a[0].chup, a[0].hoc], ['Lê Minh', 'Leo', 'FLYERS A41', 'Ms. Lan', 'Cambridge Flyers 15 khiên', '', 'Quỳnh', '', 1]);
  assert.equal(y.post(Object.assign({ type: 'alerts' }, L)).vd.length, 1); assert.equal(call(y, { type: 'alerts' }).vd.length, 0); assert.equal(call(y, { type: 'hs_card', ten: leo.ten, lop: LB }).vd.length, 1); assert.equal(call(y, { type: 'hs_card', ten: 'TRẦN BẢO AN (Tom)', lop: LB }).vd.length, 0);
  /* 40 ngày sau chưa ai bấm thì vẫn nhắc */
  y.setNow(Date.parse('2027-01-31T09:00:00+07:00')); Object.keys(y.cache).forEach(function (k) { delete y.cache[k]; }); assert.equal(ds().length, 1);
  assert(y.post(Object.assign({ type: 'vd_chup', id: 'vdtest00001', co: 1 }, L)).ok); a = ds(); assert.equal(a[0].chup.slice(0, 10), '2027-01-31'); assert.equal(a[0].aichup, 'Ms. Lan');
  assert(call(y, { type: 'vd_chup', id: 'vdtest00001', co: 0 }).ok); assert.equal(ds()[0].chup, ''); assert.match(call(y, { type: 'vd_chup', id: 'khong-co', co: 1 }).error, /Không tìm thấy/);
  /* đổi tên, rồi chuyển lớp: lời nhắc đi theo bé, giáo viên cũ không còn thấy */
  assert(call(y, { type: 'hs_edit', ten: leo.ten, lop: LB, row: 4, moi: { ten: 'Lê Minh Khôi', nick: 'Leo' } }).ok); assert.equal(ds()[0].ten, 'Lê Minh Khôi');
  r = call(y, { type: 'hs_move', ten: 'LÊ MINH KHÔI (Leo)', lop: LB, row: 4, to: LC }); assert(r.ok, r.error); a = ds({ gv: 'Tổng', pw: 'thu' }); assert.deepEqual([y.g.sameClass_(a[0].lop, 'MOVERS B50'), a[0].hoc], [true, 1]);
  assert.match(y.post(Object.assign({ type: 'vd_xoa', id: 'vdtest00001' }, L)).error, /không xem được/); assert.deepEqual(call(y, { type: 'vd_xoa', id: 'vdtest00001' }).be, []); assert.equal(ds({ gv: 'Tổng', pw: 'thu' }).length, 0);
});
ok('lương tháng ghi sẵn: chỉ ghi một lần, tháng trước giữ nguyên, sửa tay sau đó không bị đè', function () {
  var y = file('2026-12-22T09:00:00+07:00'), P = { v: {}, getProperty: function (k) { return this.v[k] || null; }, setProperty: function (k, t) { this.v[k] = t; } }; P.v.LUONG_VP = '{"HOAI":{"2026-11":5000000},"VY":{"2026-12":0}}';
  assert.equal(y.g.LUONG_DAU, null); y.g.lvDau_(P); assert.equal(Object.keys(P.v).length, 1);
  y.g.LUONG_DAU = { ma: 'a', thang: '2026-12', muc: { HOAI: 7000000 } }; y.g.lvDau_(P); var m = JSON.parse(P.v.LUONG_VP); assert.deepEqual(m, { HOAI: { '2026-11': 5000000, '2026-12': 7000000 }, VY: { '2026-12': 0 } }); assert.equal(y.g.lvMuc_(m.HOAI, '2026-11'), 5000000); assert.equal(y.g.lvMuc_(m.HOAI, '2027-02'), 7000000);
  m.HOAI['2026-12'] = 8000000; P.v.LUONG_VP = JSON.stringify(m); y.g.lvDau_(P); assert.equal(JSON.parse(P.v.LUONG_VP).HOAI['2026-12'], 8000000);
});
ok('chi phí: xếp nhóm khoản cũ, lương luôn vào nhóm kín', function () {
  var g = x.g, N = function (nd, ng, nt, l) { return g.chiNhom_(nd, ng, nt, l); }, L = 'Lương, thưởng';
  ['LUONG THANG 3 Ms A', 'LƯƠNG THÁNG 5 MS B', 'LUONG CO 3', 'Nguyễn Thị An Bình', ' Võ Thị Tám ', 'LÊ HỮU PHÚC AN', 'NGUYEN THI HOA', 'TIỀN THƯỞNG CONTENT', 'THƯỞNG 20/11', 'TIỀN THƯỜNG HALLOWEEN BUỔI 1'].forEach(function (s) { assert.equal(N(s), L, s); });
  assert.equal(N('Ai Đó', 'LƯƠNG THÁNG 2'), L); assert.equal(N('Ai Đó', 'THƯỞNG TẾT'), L); assert.equal(N('Ai Đó', '', 'LƯƠNG THÁNG 9'), L); assert.equal(N('ỨNG LỢI NHUẬN'), 'Ứng lợi nhuận');
  [['TIỀN SÁCH FAHASA', 'Sách, tài liệu, photo'], ['PHOTO BẢO TRÂN', 'Sách, tài liệu, photo'], ['TIỀN NHÀ THÁNG 4', 'Mặt bằng, điện nước'], ['ĐIỆN NƯỚC', 'Mặt bằng, điện nước'], ['tiền nước  ', 'Mặt bằng, điện nước'], ['TIỀN SIM', 'Mặt bằng, điện nước'], ['TIỀN NƯỚC UỐNG HS', 'Học sinh, sự kiện'], ['TIỀN LY NHỰA', 'Học sinh, sự kiện'], ['MUA QUÀ HỌC SINH RCV', 'Học sinh, sự kiện'],
    ['TIỀN MỰC MÁY IN', 'Văn phòng phẩm, thiết bị'], ['TIỀN VĂN PHÒNG PHẨM', 'Văn phòng phẩm, thiết bị'], ['VĂN PHÒNG PHẨM', 'Văn phòng phẩm, thiết bị'], ['tiền mua giấy a4', 'Văn phòng phẩm, thiết bị'], ['MUA DUNG LƯỢNG GOOGLE DRIVE', 'Phần mềm, quảng cáo'], ['TIỀN GIA HẠN CANVA', 'Phần mềm, quảng cáo'], ['BẢNG QUẢNG CÁO', 'Phần mềm, quảng cáo'], ['BHXH  ', 'BHXH, thuế, dịch vụ'], ['Tiền gia hạn DỊCH VỤ BHXH', 'BHXH, thuế, dịch vụ'], ['TIỀN KẾ TOÁN', 'BHXH, thuế, dịch vụ'], ['HOÀN HỌC PHÍ LÊ VĂN A', 'Hoàn học phí'], ['ĐỒ DÙNG DẠY HỌC', 'Văn phòng phẩm, thiết bị'], ['PHẦN MỀM QUẢN LÝ', 'Phần mềm, quảng cáo'], ['HỖ TRỢ GV HỌC NVSP', 'BHXH, thuế, dịch vụ'], ['Combo 5 hộp', 'Khác'], ['', 'Khác']].forEach(function (a) { assert.equal(N(a[0], '', 'CÔNG TY GIÁO DỤC PEEKABOO CHUYỂN TIỀN'), a[1], a[0]); });
  assert.equal(N('', '', 'mua nước cho lớp'), 'Học sinh, sự kiện'); assert.equal(N('TIỀN SÁCH', '', '', 'Khác'), 'Khác');
});
ok('chi phí: Văn phòng không thấy, không sửa được khoản lương; ghi đúng cột, giữ bảng tạm H–J', function () {
  var y = file('2026-12-24T09:00:00+07:00'); G.dshs(y, [], [], []); var K = y.g.SpreadsheetApp.openById(y.g.DSHS_ID).insertSheet('KHOAN CHI'), V = { gv: 'Văn phòng', ns: 'QUỲNH', nsTen: 'Quỳnh' }; K.dmy = 1;
  [['NGAY', 'NOI DUNG', 'SO TIEN', 'Nguoi Nhận', 'Ghi Chú', '', '', 'LUONG'], ['3/11/2026', 'TIỀN SÁCH', '1.000.000 đ', '', 'TIỀN MẶT'], ['10/12/2026', 'Nguyễn Thị An Bình', '9.000.000 đ'], ['12/12/2026', 'MỰC MÁY IN', '450.000 đ'], ['9/9/2029', 'QUÀ', '70.000 đ']].forEach(function (r, i) { K.getRange(i + 1, 1, 1, r.length).setValues([r]); });
  K.getRange(4, 8, 1, 3).setValues([['a', 'b', 'c']]); K.getRange(9, 8).setValue('d');
  var o = call(y, Object.assign({ type: 'chi' }, V)); assert(o.ok, o.error); assert.deepEqual(o.ds.map(function (q) { return q.row; }), [2, 4]); assert.deepEqual(o.sai.map(function (q) { return q.row; }), [5]); assert(!JSON.stringify(o).match(/An Bình|9000000|lợi nhuận/i));
  assert.match(call(y, { type: 'chi', gv: 'Văn phòng', pin: 'thu' }).error, /Admin/); assert(!call(y, { type: 'chi', gv: 'Ms. Lan' }).ok); assert.equal(call(y, { type: 'chi', pin: 'thu' }).ds.length, 3);
  var moi = { ngay: '2026-12-24', nd: 'Giấy A4', tien: 400000, nhom: 'Văn phòng phẩm, thiết bị', nguoi: '', note: 'TIỀN MẶT' }, luu = function (a, w) { return call(y, Object.assign({ type: 'chi_save', viec: 'them', moi: moi }, w || V, a)); };
  var truoc = JSON.stringify(K.v), L = { ngay: '2026-12-10', nd: 'Nguyễn Thị An Bình', tien: 9000000, nguoi: '', note: '' };
  [luu({ ns: '' }), luu({ gv: 'Ms. Lan' }), luu({ viec: 'xoa', row: 3, cu: L }), luu({ viec: 'sua', row: 4, cu: L }), luu({ moi: Object.assign({}, moi, { nhom: 'Lương, thưởng' }) }), luu({ moi: Object.assign({}, moi, { ngay: '2026-12-25' }) }), luu({ moi: Object.assign({}, moi, { tien: 0 }) }), luu({ moi: Object.assign({}, moi, { nd: ' ' }) })].forEach(function (r, i) { assert(!r.ok, String(i)); assert(!/An Bình/.test(r.error || '')); }); assert.equal(JSON.stringify(K.v), truoc);
  var r = luu({}); assert(r.ok, r.error); assert.deepEqual([1, 2, 3, 5, 6, 7].map(function (c) { return K.get(6, c); }), ['24/12/2026', 'Giấy A4', '400000', 'TIỀN MẶT', 'Văn phòng phẩm, thiết bị', 'Quỳnh']); assert.equal(K.get(1, 6), 'Nhóm'); assert.match(luu({}).ask, /đã có khoản/); assert(luu({ force: true }).ok);
  var cu = { ngay: '2026-12-24', nd: 'Giấy A4', tien: 400000, nguoi: '', note: 'TIỀN MẶT' }; assert(luu({ viec: 'xoa', row: 7, cu: cu }).ok); assert.equal(K.get(7, 2), ''); r = luu({ viec: 'sua', row: 6, cu: cu, moi: Object.assign({}, moi, { tien: 380000 }) }, {}); assert(r.ok, r.error); assert.equal(K.get(6, 3), '380000'); assert.equal(K.get(6, 7), 'Quỳnh');
  assert.deepEqual([K.get(4, 8), K.get(4, 10), K.get(9, 8), K.get(3, 2)], ['a', 'c', 'd', 'Nguyễn Thị An Bình']); assert.equal(y.g.SpreadsheetApp.getActiveSpreadsheet().getSheetByName('💸 Nhật ký chi phí').getLastRow(), 5);
  var c = call(y, { type: 'center', pin: 'thu' }); assert(c.ok, c.error); assert.equal(c.chi.filter(function (q) { return q.nhom === 'Lương, thưởng'; }).length, 1); assert(!call(y, { type: 'center' }).chi);
});
ok('chi phí: Văn phòng ghi được nhưng không bao giờ nhận số tiền; sửa để trống tiền thì giữ số cũ', function () {
  var y = file('2026-12-24T09:00:00+07:00'); G.dshs(y, [], [], []); var K = y.g.SpreadsheetApp.openById(y.g.DSHS_ID).insertSheet('KHOAN CHI'); K.dmy = 1;
  [['NGAY', 'NOI DUNG', 'SO TIEN'], ['3/12/2026', 'TIỀN SÁCH', '1.234.000 đ'], ['4/12/2026', 'QUÀ', ''], ['9/9/2029', 'TIỀN SIM', '1.234.000 đ']].forEach(function (r, i) { K.getRange(i + 1, 1, 1, 3).setValues([r]); });
  var V = { gv: 'Văn phòng', ns: 'QUỲNH', nsTen: 'Quỳnh' }, g = function (a) { return call(y, Object.assign({}, V, a)); }, kin = function (r) { assert(r.ok, r.error); assert(!/1234000|765000|"tien"/.test(JSON.stringify(Object.assign({}, r, { chiTong: 0 })))); return r; };
  assert.deepEqual(kin(g({ type: 'chi' })).ds.map(function (x) { return x.thieu; }), [0, 1]); assert.match(g({ type: 'chi', pin: 'thu' }).error, /Admin/);
  kin(g({ type: 'chi_save', viec: 'them', moi: { ngay: '2026-12-24', nd: 'Giấy A4', tien: 765000, nhom: 'Khác' } })); assert.equal(K.get(5, 3), '765000'); assert.deepEqual(g({ type: 'chi' }).chiTong, { '2026-12': 1999000 });
  var S = function (row, ngay, nd, tien) { return g({ type: 'chi_save', viec: 'sua', row: row, cu: { ngay: ngay, nd: nd, nguoi: '', note: '' }, moi: { ngay: ngay, nd: nd + ' B', tien: tien, nhom: 'Khác' } }); };
  kin(S(2, '2026-12-03', 'TIỀN SÁCH', 0)); assert.deepEqual([K.get(2, 2), K.get(2, 3)], ['TIỀN SÁCH B', '1234000']); assert(!S(3, '2026-12-04', 'QUÀ', 0).ok); kin(S(3, '2026-12-04', 'QUÀ', 5000)); assert.equal(K.get(3, 3), '5000');
  assert.equal(call(y, { type: 'chi' }).ds[0].tien, 1234000); assert.equal(call(y, { type: 'chi', pin: 'thu' }).ds[0].tien, 1234000);   /* Dashboard thấy số tiền, không cần mã */
});
ok('thu - chi: lương gộp một dòng mỗi đợt ở Dashboard, không có tên và số tiền; Văn phòng không thấy', function () {
  var y = file('2026-12-24T09:00:00+07:00'); G.dshs(y, [], [], []); var K = y.g.SpreadsheetApp.openById(y.g.DSHS_ID).insertSheet('KHOAN CHI'); K.dmy = 1;
  [['NGAY', 'NOI DUNG', 'SO TIEN'], ['10/12/2026', 'Nguyễn Thị An Bình', '9.000.000 đ'], ['10/12/2026', 'Võ Thị Tám', '4.000.000 đ'], ['20/11/2026', 'THƯỞNG 20/11', '700.000 đ'], ['10/1/2026', 'Võ Thị Tám', '1.000.000 đ'], ['10/3/2025', 'LUONG THANG 3 Ms Vy', '2.000.000 đ'], ['12/12/2026', 'ỨNG LỢI NHUẬN', '5.000.000 đ'], ['13/12/2026', 'QUÀ', '70.000 đ']].forEach(function (r, i) { K.getRange(i + 1, 1, 1, 3).setValues([r]); });
  var o = call(y, { type: 'chi' }); assert.deepEqual(o.luong.map(function (x) { return [x.ngay, x.nd, x.n]; }), [['2026-12-10', 'Lương tháng 11', 2], ['2026-11-20', 'Tiền thưởng', 1], ['2026-01-10', 'Lương tháng 12', 1], ['2025-03-10', 'Lương tháng 3', 1]]);
  assert(!/An Bình|Võ Thị|Ms Vy|LỢI NHUẬN|9000000|5000000|13000000|4000000|700000/i.test(JSON.stringify(Object.assign({}, o, { luongTong: 0 })))); assert.deepEqual(o.luongTong, { '2026-12': 13000000, '2026-11': 700000, '2026-01': 1000000, '2025-03': 2000000 }); assert.equal(o.ds.length, 1);
  var v = call(y, { type: 'chi', gv: 'Văn phòng' }); assert(v.ok); assert(!('luong' in v)); assert(!/13000000|Lương tháng/.test(JSON.stringify(v))); assert.deepEqual(v.chiTong, { '2026-12': 70000 }); assert(!('luongTong' in v)); assert(!('chiTong' in o)); assert(!('luong' in call(y, { type: 'chi', pin: 'thu' })));
});
ok('thu - chi: khoản thu khác nằm trong KHOAN THU, không cộng vào học phí của bé; học phí chỉ xem', function () {
  var y = file('2026-12-24T09:00:00+07:00'), LB = '2025_FLYERS-30-Ms Lan-A41'; G.dshs(y, [[LB, 'Ms Lan', 3500000, 0, 'NOT']], [['LÊ MINH (Leo)', '2016', 'Ba Minh', '0900 000 002', LB]], [['1/12/2026', 'LÊ MINH (Leo)', LB, 1000000]]);
  var B = y.g.SpreadsheetApp.openById(y.g.DSHS_ID), T = B.getSheetByName('KHOAN THU'), K = B.insertSheet('KHOAN CHI'); K.dmy = 1; T.dmy = 1; K.getRange(1, 1, 2, 3).setValues([['NGAY', 'NOI DUNG', 'SO TIEN'], ['3/12/2026', 'Nguyễn Thị An Bình', '9.000.000 đ']]);
  var V = { gv: 'Văn phòng', ns: 'QUỲNH', nsTen: 'Quỳnh' }, moi = { ngay: '2026-12-24', nd: 'Áo đồng phục', tien: 150000, nhom: 'Đồng phục', nguoi: 'Mẹ Leo', hd: '77', note: 'Tiền mặt' }, luu = function (a) { return call(y, Object.assign({ type: 'thu_save', viec: 'them', moi: moi }, V, a)); };
  var o = call(y, Object.assign({ type: 'chi' }, V)); assert.equal(o.thu.length, 1); assert.deepEqual([o.thu[0].nd, o.thu[0].tien, o.thu[0].lop, o.thu[0].khac], ['LÊ MINH (Leo)', 1000000, 'FLYERS A41', undefined]); assert(!/An Bình|9000000/.test(JSON.stringify(o)));
  var truoc = JSON.stringify(T.v), hp = { ngay: '2026-12-01', nd: 'LÊ MINH (Leo)', tien: 1000000, nguoi: o.thu[0].nguoi, note: '', hd: o.thu[0].hd };
  [luu({ ns: '' }), luu({ gv: 'Ms. Lan' }), luu({ viec: 'xoa', row: 2, cu: hp }), luu({ moi: Object.assign({}, moi, { ngay: '2026-12-25' }) }), luu({ moi: Object.assign({}, moi, { tien: 0 }) }), luu({ moi: Object.assign({}, moi, { nhom: 'Lạ' }) }), luu({ moi: Object.assign({}, moi, { hd: 'a1' }) })].forEach(function (r, i) { assert(!r.ok, String(i)); }); assert.equal(JSON.stringify(T.v), truoc);
  var r = luu({}); assert(r.ok, r.error); assert.deepEqual([2, 3, 4, 5, 6, 7, 8].map(function (c) { return T.get(3, c); }), ['Mẹ Leo', 'Áo đồng phục', 'Thu khác: Đồng phục', '150000', '150000', '77', 'Tiền mặt']); assert.match(luu({}).ask, /đã có khoản.*HĐ 77/);
  var x = r.thu.filter(function (q) { return q.khac; })[0]; assert.deepEqual([x.nhom, x.nhap, x.tien], ['Đồng phục', 'Quỳnh', 150000]);
  r = luu({ viec: 'sua', row: x.row, cu: x, moi: Object.assign({}, moi, { tien: 160000 }) }); assert(r.ok, r.error || r.ask); assert.equal(T.get(3, 6), '160000'); assert(!luu({ viec: 'xoa', row: x.row, cu: x }).ok);
  assert(call(y, { type: 'center', pin: 'thu' }).thang['2026-12'].thu === 1160000); r = luu({ viec: 'xoa', row: x.row, cu: Object.assign({}, x, { tien: 160000 }) }); assert(r.ok, r.error); assert.equal(T.get(3, 3), ''); assert.equal(r.thu.length, 1);
});
ok('khoản thu học phí: kèm địa chỉ, thiếu thì lấy ở DS HS, ghi chú không bị nhầm là địa chỉ', function () {
  var y = file('2026-12-24T09:00:00+07:00'), LB = '2025_FLYERS-30-Ms Lan-A41', A = 'LÊ MINH (Leo)', N = 'AN NHIÊN (Mia)';
  G.dshs(y, [[LB, 'Ms Lan', 3500000, 0, 'NOT']], [[A, '2016', 'Ba Minh', '0900 000 002', LB], [N, '2016', 'Mẹ Mia', '0900 000 003', LB]], [['1/12/2026', A, LB, 100], ['2/12/2026', A, LB, 200], ['3/12/2026', A, LB, 300], ['4/12/2026', N, LB, 400]]);
  var B = y.g.SpreadsheetApp.openById(y.g.DSHS_ID), T = B.getSheetByName('KHOAN THU'), H = B.getSheetByName('DS HS'); H.getRange(2, 22).setValue('12/3 Đường A'); H.getRange(3, 22).setValue('lớp bổ trợ');
  T.getRange(2, 8).setValue('9 Hẻm B, Phú Lợi (thu theo tháng)'); T.getRange(3, 8).setValue('CỌC LỚP PRE STARTERS A56');
  var r = call(y, { type: 'chi', gv: 'Văn phòng' }).thu, f = function (t) { var x = r.filter(function (q) { return q.tien === t; })[0]; return [x.dc, x.note]; };
  assert.deepEqual([100, 200, 300, 400].map(f), [['9 Hẻm B, Phú Lợi', ''], ['12/3 Đường A', 'CỌC LỚP PRE STARTERS A56'], ['12/3 Đường A', ''], ['', '']]);
  assert.deepEqual(Array.from(y.g.thuMoi_(B)).map(function (x) { return x.dc; }), ['', '12/3 Đường A', '12/3 Đường A', '9 Hẻm B, Phú Lợi']);
});
ok('thu - chi: phiếu thu của bé ghi học phí và áo đồng phục cùng lúc, chỉ học phí trừ vào số còn thiếu', function () {
  var y = file('2026-12-24T09:00:00+07:00'), LB = '2025_FLYERS-30-Ms Lan-A41', A = 'LÊ MINH (Leo)'; G.dshs(y, [[LB, 'Ms Lan', 3500000, 0, 'NOT']], [[A, '2016', 'Ba Minh', '0900 000 002', LB]], [['1/12/2026', A, LB, 1000000]]);
  var B = y.g.SpreadsheetApp.openById(y.g.DSHS_ID), T = B.getSheetByName('KHOAN THU'), dong = function (k) { return [1, 2, 3, 4, 5, 6, 7, 8].map(function (c) { return T.get(k, c); }); }; T.dmy = 1;
  var P = { type: 'thu_be', gv: 'Văn phòng', ns: 'QUỲNH', nsTen: 'Quỳnh', ten: A, lop: LB, row: 2, ngay: '2026-12-24', hd: '77', nguoi: 'Ba Minh', dc: '12/3 Đường A', cach: 'Chuyển khoản', mon: [{ k: 'hp', tien: 2000000 }, { k: 'ao', sz: [{ s: '8', n: 2, gia: 120000 }, { s: 'XL', n: 1, gia: 150000 }] }] }, luu = function (a) { return call(y, Object.assign({}, P, a)); };
  var truoc = JSON.stringify(T.v); [{ gv: 'Ms. Lan' }, { ns: '' }, { ten: 'BÉ LẠ' }, { ngay: '2026-12-25' }, { hd: 'a1' }, { mon: [] }, { mon: null }, { mon: [null] }, { mon: [{ k: 'hp', tien: 0 }] }, { mon: [{ k: 'hp', tien: 1 }, { k: 'hp', tien: 1 }] }, { mon: [P.mon[0], { k: 'ao', sz: [] }] }, { mon: [{ k: 'ao', sz: [{ s: '=1', n: 1, gia: 120000 }] }] }, { mon: [{ k: 'ao', sz: [{ s: '8', n: 0, gia: 120000 }] }] }, { mon: [{ k: 'ao', sz: [{ s: '', n: 1, gia: 120000 }] }] }, { mon: [{ k: 'ao', sz: [{ s: '8', n: 1, gia: 0 }] }] }, { mon: [{ k: 'khac', nhom: 'Lạ', nd: 'x', tien: 1 }] }, { mon: [{ k: 'khac', nhom: 'Khác', nd: '', tien: 1 }] }].forEach(function (a, i) { assert(!luu(a).ok, String(i)); });
  assert.match(luu({ mon: [{ k: 'hp', tien: 2600000 }] }).ask, /nhiều hơn số còn lại/); assert.equal(JSON.stringify(T.v), truoc);
  var r = luu({}); assert(r.ok, r.error || r.ask); assert.deepEqual([r.hs.da, r.hs.con], [3000000, 500000]);
  assert.deepEqual(dong(3).slice(1), ['Ba Minh', A, LB, '2500000', '2000000', '77', '12/3 Đường A']); assert.deepEqual(dong(4).slice(1), ['Ba Minh', 'Áo đồng phục size 8 × 2, size XL × 1 · ' + A, 'Thu khác: Đồng phục', '390000', '390000', '77', 'Chuyển khoản · FLYERS A41 · 📍 12/3 Đường A']);
  var h = r.thu.filter(function (x) { return x.row === 3; })[0], a = r.thu.filter(function (x) { return x.row === 4; })[0]; assert.deepEqual([h.dc, h.cach, h.nhap, h.khac], ['12/3 Đường A', 'Chuyển khoản', 'Quỳnh', undefined]); assert.deepEqual([a.nhom, a.nhap, a.tien], ['Đồng phục', 'Quỳnh', 390000]);
  assert.match(luu({}).ask, /học phí 2\.000\.000 đ.*Áo đồng phục.*HĐ 77/); assert.equal(call(y, { type: 'thu_hp' }).moi.length, 2); assert.equal(call(y, { type: 'thu_hp' }).hd, 78);
  /* sửa dòng áo: số HĐ dùng chung với dòng học phí nên không hỏi lại */
  r = call(y, { type: 'thu_save', gv: 'Văn phòng', ns: 'QUỲNH', viec: 'sua', row: 4, cu: a, moi: { ngay: a.ngay, nd: a.nd, tien: 240000, nhom: a.nhom, nguoi: a.nguoi, hd: a.hd, note: a.note } }); assert(r.ok, r.error || r.ask); assert.equal(T.get(4, 6), '240000');
  r = luu({ gv: 'Tổng', ns: undefined, hd: '', mon: [{ k: 'khac', nhom: 'Lệ phí thi', nd: 'Lệ phí thi', tien: 1050000 }] }); assert(r.ok, r.error || r.ask); assert.equal(r.hs.con, 500000); assert.equal(T.get(5, 3), 'Lệ phí thi · ' + A); assert.equal(call(y, { type: 'center', pin: 'thu' }).thang['2026-12'].thu, 4290000);
});
ok('lương: tự chép từ file BẢNG LƯƠNG sang KHOAN CHI, không trùng, không ghi đè', function () {
  var y = file('2027-01-09T09:00:00+07:00'); G.dshs(y, [], [], []); var S = y.g.SpreadsheetApp, B = S.openById(y.g.DSHS_ID), K = B.insertSheet('KHOAN CHI'), P = y.g.PropertiesService.getScriptProperties(), chep = function () { y.g.CacheService.getScriptCache().remove('lgchep'); return call(y, { type: 'phu', force: 1 }); }; K.dmy = 1;
  K.getRange(1, 1, 3, 3).setValues([['NGAY', 'NOI DUNG', 'SO TIEN'], ['10/12/2026', 'Võ Thị Tám', '4.000.000 đ'], ['10/12/2026', 'Nguyễn Thị An Bình', '9.000.000 đ']]);
  assert.equal(y.g.BLUONG_DAU, null); S.create('PHU'); y.g.PHU_DAU = 'PHU'; assert(chep().ok); assert.equal(K.getLastRow(), 3); assert.equal(P.getProperty('LUONG_LOI'), null);
  y.g.BLUONG_DAU = 'BL'; assert(chep().ok); assert.match(call(y, { type: 'chi' }).luongLoi, /Chưa đọc được/); assert(!('luongLoi' in call(y, { type: 'chi', gv: 'Văn phòng' })));
  var L = S.create('BL'), tab = function (ten, ds, tong) { var s = L.insertSheet(ten); s.getRange(1, 1, 5 + ds.length, 4).setValues([['CÔNG TY', '', '', ''], ['', '', '', 'Thực nhận'], [' STT ', ' Họ và tên ', ' Mức lương ', ''], ['', '', '', '']].concat(ds.map(function (d, i) { return ['  ' + (i + 1) + ' ', ' ' + d[0] + ' ', '  5.000.000,0 ', d[1]]; }), [['', ' TỔNG ', '', tong]])); return s; };
  tab('11.26', [['Nguyễn Thị An Bình', '  9.500.000 '], ['Võ  Thị Tám', '4.000.000']], '13.500.000'); chep(); assert.equal(K.getLastRow(), 3); assert.equal(K.get(3, 3), '9.000.000 đ'); assert.equal(call(y, { type: 'chi' }).luongLoi, undefined);
  var T = tab('12.26', [['Nguyễn Thị An Bình', '9.100.000'], ['Võ Thị Tám', '4.100.000'], ['Lê Thị Chín', ' - ']], '13.200.001'); chep(); assert.equal(K.getLastRow(), 3);   /* chưa tới ngày trả */
  y.setNow(Date.parse('2027-01-10T08:00:00+07:00')); T.getRange(8, 4).setValue('14.000.000'); chep(); assert.equal(K.getLastRow(), 3); assert.match(call(y, { type: 'chi' }).luongLoi, /không khớp/);
  T.getRange(8, 4).setValue('13.200.000'); chep(); assert.equal(K.getLastRow(), 5); assert.deepEqual([1, 2, 3, 6, 7].map(function (c) { return K.get(4, c); }), ['10/1/2027', 'Nguyễn Thị An Bình', '9100000', 'Lương, thưởng', 'Tự chép từ BẢNG LƯƠNG']);
  var o = call(y, { type: 'chi' }); assert.deepEqual([o.luong[o.luong.length - 1].nd, o.luong[o.luong.length - 1].n, o.luongLoi], ['Lương tháng 12', 2, undefined]); assert.equal(call(y, { type: 'center', pin: 'thu' }).thang['2027-01'].chi, 13200000); assert.equal(S.openById('PHU').getSheetByName('KHOAN CHI').getLastRow(), 5);
  chep(); assert.equal(K.getLastRow(), 5); T.getRange(5, 4).setValue('9.200.000'); T.getRange(8, 4).setValue('13.300.000'); chep(); assert.equal(K.get(4, 3), '9200000');
  K.getRange(4, 3).setValue('8000000'); T.getRange(5, 4).setValue('9.300.000'); T.getRange(8, 4).setValue('13.400.000'); chep(); assert.equal(K.get(4, 3), '8000000');
  K.getRange(5, 1, 1, 7).clearContent(); chep(); assert.equal(K.getLastRow(), 4); assert.equal(L.getSheetByName('11.26').get(5, 4), '  9.500.000 ');
});
ok('file phụ: chép đủ khoản thu, chi; lưu lương thay đúng tháng; không đụng tab khác', function () {
  var y = file('2026-12-24T09:00:00+07:00'), LB = '2025_FLYERS-30-Ms Lan-A41'; G.dshs(y, [[LB, 'Ms Lan', 3500000, 0, 'NOT']], [['LÊ MINH (Leo)', '2016', 'Ba Minh', '0900 000 002', LB]], [['1/9/2026', 'LÊ MINH (Leo)', LB, 1000000], ['2/9/2026', '=HACK()', LB, 5]]);
  var S = y.g.SpreadsheetApp, B = S.openById(y.g.DSHS_ID), K = B.insertSheet('KHOAN CHI'); B.getSheetByName('DS HS').getRange(2, 22).setValue('12 Đường A'); K.getRange(1, 1, 3, 3).setValues([['NGAY', 'NOI DUNG', 'SO TIEN'], ['3/11/2026', 'TIỀN SÁCH', '1.000.000 đ'], ['x', 'QUÀ', '70.000 đ']]);
  assert(call(y, { type: 'phu' }).tat); assert.equal(y.g.PHU_DAU, null); y.g.PHU_DAU = 'PHU'; assert(!call(y, { type: 'phu' }).ok); var F = S.create('PHU'), T1 = F.insertSheet('Trang tính1'); T1.getRange(1, 1).setValue('giữ');
  assert(!call(y, { type: 'phu', gv: 'Ms. Lan' }).ok); var r = call(y, { type: 'phu' }); assert(r.ok, r.error); assert.deepEqual([r.thu, r.chi], [2, 2]); var a = F.getSheetByName('KHOAN THU'), c = F.getSheetByName('KHOAN CHI');
  assert.deepEqual([a.get(2, 2), a.get(2, 3), a.get(2, 4), a.get(2, 6)], ['LÊ MINH (Leo)', 'FLYERS A41', '12 Đường A', '1000000']); assert.equal(a.get(3, 2).charAt(0), "'"); assert.deepEqual([c.get(2, 2), c.get(2, 4), c.get(3, 1)], ['TIỀN SÁCH', 'Sách, tài liệu, photo', 'x']);
  K.getRange(3, 1, 1, 3).clearContent(); call(y, { type: 'phu' }); assert.equal(c.get(3, 2), 'QUÀ'); call(y, { type: 'phu', force: 1 }); assert.equal(c.get(3, 2), ''); assert.equal(T1.get(1, 1), 'giữ');
  var h = function (n, t) { return [n, 'Giáo viên', 2, 0, t, 0, 0, 0, 0, t]; }, L = function (m, rows, w) { return call(y, Object.assign({ type: 'luong_luu', pin: 'thu', thang: m, rows: rows }, w)); };
  assert(L('2026-12', [h('A', 5)], { gv: 'Văn phòng', pin: 'sai' }).pinError); assert(!L('2026-12', [h('A', 5)], { gv: 'Ms. Lan' }).ok); assert(!L('2026-13', [h('A', 5)]).ok); assert(!L('2026-12', [['A', 'x', 1, 0, 5, 0, 0, 0, 0, 9]]).ok); assert(!B.getSheetByName('BANG LUONG'));
  r = L('2026-12', [h('A', 500000), h('B', 700000)]); assert(r.ok && r.phu, r.error); L('2026-11', [h('A', 400000)]); L('2026-12', [h('A', 600000)]);
  [B, F].forEach(function (b) { var s = b.getSheetByName('BANG LUONG'); assert.equal(s.getLastRow(), 3); assert.deepEqual([2, 3].map(function (i) { return [s.get(i, 1), s.get(i, 2), s.get(i, 11)]; }), [['11/2026', 'A', '400000'], ['12/2026', 'A', '600000']]); });
});
ok('lương tháng cố định cho người không có trong lịch văn phòng: hiện từ tháng có mức, sửa được, không đụng tháng trước', function () {
  var y = file('2026-12-22T09:00:00+07:00'), ca = [['2026-12-01', 0, [['14:00', '21:00']]]]; G.dshs(y, [], [], []); G.vpMonth(y.vp, 'THANG 11', '2026-11-01', 35, [['2026-11-03', 0, [['14:00', '21:00']]]]); G.vpMonth(y.vp, 'THANG 12', '2026-11-30', 35, ca);
  var D = y.g.SpreadsheetApp.openById(y.g.DSHS_ID); if (!D.getSheetByName('SETTING')) D.insertSheet('SETTING');
  var vp = function (t, w) { return call(y, Object.assign({ type: 'luongVp', pin: 'thu', thang: t }, w)); }, gi = function (r) { assert(r.ok, r.error); return r.ds.filter(function (o) { return o.ten === 'MS GIANG'; })[0]; };
  assert(!gi(vp('2026-12'))); y.g.LUONG_DAU = { ma: 'b', thang: '2026-12', muc: { GIANG: 9000000 } }; var o = gi(vp('2026-12')); assert.deepEqual([o.thang, o.tong, o.ngoai, o.ds.length], [9000000, 9000000, true, 0]); assert(!gi(vp('2026-11')));
  assert.equal(gi(vp('2026-12', { dat: { ten: 'MS GIANG', muc: 8000000 } })).tong, 8000000); assert.equal(gi(vp('2026-12', { dat: { ten: 'MS GIANG', muc: 0 } })).tong, 0); assert(!vp('2026-12', { dat: { ten: 'MS LẠ', muc: 8000000 } }).ok);
});
ok('link phụ đạo: chỉ bé có trong danh sách mới đăng ký được, không tự ghi tên', function () {
  var y = G.make(Date.parse('2026-12-22T09:00:00+07:00')), LB = '2025_FLYERS-30-Ms Lan-A41'; G.month(y.lich, 'THANG 11', '2026-11-02', 37, []); G.month(y.lich, 'THANG 12', '2026-11-30', 37, [C('2026-12-26', 21, 'PHỤ ĐẠO - MS LAN', ''), C('2026-12-22', 40, '8_FLYERS A41 [10]\nMS LAN', 'F1')]); G.month(y.lich, 'THANG 1', '2026-01-01', 37, []);
  G.dshs(y, [[LB, 'Ms Lan', 3500000, 0, 'NOT']], [['LÊ MINH (Leo)', '2016', 'Ba Minh', '0900 000 002', LB]], []);
  var p = function (o) { return y.post(o); }, ng = p({ type: 'ph_be' }).ngay, be = p({ type: 'ph_tim', q: 'leo' }).be; assert.equal(ng.length, 1); assert.equal(be.length, 1);
  var r = p({ type: 'ph_dk', ten: 'Bé Lạ', lop: 'FLYERS A41', chon: [ng[0].s] }); assert(!r.ok); assert.match(r.error, /danh sách/); assert(!p({ type: 'ph_dk', id: 'sai', chon: [ng[0].s] }).ok);
  r = p({ type: 'ph_dk', id: be[0].id, chon: [ng[0].s] }); assert(r.ok, r.error); assert.equal(r.toi.length, 1);
});
ok('phụ đạo: 1 bé chọn được nhiều buổi, phụ huynh và văn phòng; bỏ, đổi, học thêm không mất buổi vắng', function () {
  var y = G.make(Date.parse('2026-12-22T09:00:00+07:00')), LB = '2025_FLYERS-30-Ms Lan-A41', ngay = ['2026-12-24', '2026-12-26', '2026-12-29', '2026-12-31']; G.month(y.lich, 'THANG 11', '2026-11-02', 37, []);
  G.month(y.lich, 'THANG 12', '2026-11-30', 37, ngay.map(function (d) { return C(d, 21, 'PHỤ ĐẠO - MS LAN', ''); }).concat([C('2026-12-22', 40, '8_FLYERS A41 [10]\nMS LAN', 'F1')])); G.month(y.lich, 'THANG 1', '2026-01-01', 37, []);
  G.dshs(y, [[LB, 'Ms Lan', 3500000, 0, 'NOT']], [['LÊ MINH (Leo)', '2016', 'Ba Minh', '0900 000 002', LB], ['TRẦN BẢO AN (Tom)', '2016', 'Ba An', '0900 000 003', LB]], []);
  var p = function (o) { return y.post(o); }, vp = function (o) { return p(Object.assign({ gv: 'Văn phòng', pw: 'thu' }, o)); }, be = p({ type: 'ph_tim', q: 'leo' }).be[0], S = p({ type: 'ph_be' }).ngay.map(function (s) { return s.s; }), dk = function (a) { var r = p({ type: 'ph_dk', id: be.id, chon: a }); assert(r.ok, r.error); return r; };
  assert.equal(S.length, 4); var ds = p({ type: 'dd_load', gv: 'Văn phòng', pw: 'thu', lop: 'FLYERS A41' }).ds, r = vp({ type: 'dd_save', lop: 'FLYERS A41', ngay: '2026-12-22', ds: ds.map(function (x) { return [x.t, 'v']; }) }); assert(r.ok, r.error);
  var ro = function (n) { return vp({ type: 'pd' }).rows.filter(function (x) { return x.nick === (n || 'Leo'); }); }, gon = function (n) { return ro(n).map(function (x) { return [x.st, x.ngay, x.vang]; }).sort(); };
  r = dk(S.slice(0, 3)); assert.deepEqual([r.toi.length, r.cho.length, r.nhieu], [3, 0, 12]); assert.deepEqual(gon(), [['dat', ngay[0], '2026-12-22'], ['dat', ngay[1], ''], ['dat', ngay[2], '']]);
  r = dk([S[1], S[2], S[3]]); assert.deepEqual(gon(), [['dat', ngay[1], ''], ['dat', ngay[2], ''], ['dat', ngay[3], '2026-12-22']]);
  r = dk([S[1]]); assert.deepEqual(gon(), [['dat', ngay[1], '2026-12-22']]);   /* bỏ buổi bù, còn buổi học thêm: buổi đó thành buổi bù */ r = dk([]); assert.deepEqual(gon(), [['cho', '', '2026-12-22']]);
  var id = ro('Tom')[0].id, x = function (o) { return vp(Object.assign({ type: 'pd_xep', id: id }, o)); }; assert.equal(vp({ type: 'pd' }).nhieu, 12);
  r = x({ them: [S[0], S[2], S[2]], bo: [] }); assert(r.ok, r.error); assert.deepEqual(gon('Tom'), [['dat', ngay[0], '2026-12-22'], ['dat', ngay[2], '']]);
  r = x({ them: [S[3], S[2]], bo: [S[0]] }); assert(r.ok, r.error); assert.deepEqual(gon('Tom'), [['dat', ngay[2], ''], ['dat', ngay[3], '2026-12-22']]);
  assert(!x({ them: ['2026-12-25|14:00|Ms. Lan'], bo: [] }).ok); assert(!p({ type: 'pd_xep', gv: 'Ms. Lan', pw: 'thu', id: id, them: [S[1]], bo: [] }).ok);
  r = x({ them: [], bo: [S[2], S[3]] }); assert(r.ok, r.error); assert.deepEqual(gon('Tom'), [['cho', '', '2026-12-22']]); assert.deepEqual(gon(), [['cho', '', '2026-12-22']]);
  r = x({ s: S[1] }); assert(r.ok, r.error); assert.deepEqual(gon('Tom'), [['dat', ngay[1], '2026-12-22']]);   /* trang bản cũ gửi 1 buổi */
});
ok('doanh thu: gửi từng khoản từ tháng 1 năm trước để so sánh hai năm; ứng lợi nhuận ghi riêng', function () {
  var y = file('2026-12-24T09:00:00+07:00'); G.dshs(y, [], [], [['5/3/2025', 'LEO', 'X', 1000000], ['5/12/2024', 'LEO', 'X', 2000000]]); var K = y.g.SpreadsheetApp.openById(y.g.DSHS_ID).insertSheet('KHOAN CHI'); K.dmy = 1;
  [['NGAY', 'NOI DUNG', 'SO TIEN'], ['3/3/2025', 'TIỀN SÁCH', '200.000 đ'], ['27/3/2025', 'ỨNG LỢI NHUẬN', '700.000 đ']].forEach(function (r, i) { K.getRange(i + 1, 1, 1, 3).setValues([r]); });
  var c = call(y, { type: 'center', pin: 'thu' }), m = c.thang['2025-03']; assert.deepEqual([m.thu, m.chi, m.rut], [1000000, 900000, 700000]); assert.equal(c.thang['2024-12'].thu, 2000000);
  assert.deepEqual([c.thu.length, c.chi.length], [1, 2]); var q = call(y, { type: 'chi', pin: 'thu' }); assert.equal(q.tu, '2025-01'); assert.equal(q.ds.length, 2);
});
ok('video trả bài: ghi Zalo, cộng với Facebook, giáo viên chỉ ghi lớp mình', function () {
  var y = file('2026-12-24T09:00:00+07:00'), M = '2025_MOVERS-30-Ms Lan-B91', L = { gv: 'Ms. Lan', pw: 'thu' };
  G.dshs(y, [[M, 'Ms Lan', 1, 0, 'NOT']], [['TRAN VAN AN (Ken)', '2016', 'x', '0', M], ['LE THI BE (Amy)', '2016', 'x', '0', M]], []);
  var t = function (o) { return y.post(Object.assign({ type: 'vid_save', lop: 'MOVERS B91', ten: 'Tran Van An', nick: 'Ken', so: 3, loai: 'Lồng tiếng' }, L, o)); };
  var res = function () { return y.post(Object.assign({ type: 'results' }, L)).res['MOVERS B91']; };
  assert.deepEqual(res().v, []);
  var a = t({}); assert(a.ok, a.error); assert.equal(a.ngay, '2026-12-24'); assert(t({ ngay: '2026-12-20', so: 2, loai: 'Kids A-Z' }).ok);
  [{ so: 0 }, { so: 1.5 }, { so: 99 }, { loai: 'abc' }, { ngay: '2026-12-25' }, { ngay: '2026-01-01' }, { ngay: 'x' }, { ten: '', nick: '' }, { pw: 'sai' }, { lop: 'MOVERS A95' }].forEach(function (o) { assert(!t(o).ok, JSON.stringify(o)); });
  /* văn phòng ghi lại video cô đã ghi: hỏi trước, bấm cộng thêm mới ghi */
  var vp = { gv: 'Văn phòng', so: 1, loai: 'Khác' }, dem = function () { return res().v.length; }, n0 = dem(), q = t(vp); assert(q.ok); assert.equal(q.trung[0].ai, 'Ms. Lan'); assert.equal(q.trung[0].so, 3); assert.equal(dem(), n0);
  assert(t({}).trung); assert(!t({ loai: 'Khác', so: 1, ngay: '2026-12-10' }).trung); assert(!t(Object.assign({ them: true }, vp)).trung); assert.equal(dem(), n0 + 2);
  y.act.getSheetByName('🎥 Video trả bài').deleteRow(5); y.act.getSheetByName('🎥 Video trả bài').deleteRow(4);
  /* dòng Facebook chép tay: chỉ có nickname, lớp ghi khác kiểu */
  var sh = y.act.getSheetByName('🎥 Video trả bài'); sh.appendRow(['2026-12-23', 'Mover B91', '', 'Ken', 'Facebook', '', '4', '', '', 'fb1']); sh.appendRow(['2026-12-23', 'MOVERS B91', '', 'Amy', 'Facebook', '', '1', '', '', 'fb2']); sh.appendRow(['2026-11-30', 'MOVERS B91', 'Tran Van An', 'Ken', 'Facebook', '', '9', '', '', 'fb3']);
  var r = res(), ken = r.s.findIndex(function (x) { return x[1] === 'Ken'; }), v = r.v.filter(function (x) { return x[0] === ken; }); assert.equal(r.s.length, 2); assert.equal(v.length, 4); assert.equal(v[0][2], 'z'); assert.equal(v[2][2], 'f');
  var p = y.post(Object.assign({ type: 'pnx_load', lop: 'MOVERS B91', thang: '2026-12' }, L)); assert(p.ok, p.error); assert.deepEqual(p.vid, { 'TRAN VAN AN': { f: 4, z: 5 }, 'LE THI BE': { f: 1, z: 0 } });
  var del = function (id) { return y.post(Object.assign({ type: 'vid_del', lop: 'MOVERS B91', id: id }, L)); };
  assert(!del('fb1').ok); assert(del(a.id).ok); assert(!del(a.id).ok); assert.equal(res().v.length, 4);
});
ok('bài đã giao mà chưa bé nào nộp: vẫn có trong bảng điểm của lớp', function () {
  var y = file('2026-12-24T09:00:00+07:00'), M = '2025_MOVERS-30-Ms Lan-B91', W = 'https://anhngupeekaboo.github.io/peekabooworksheets/';
  G.dshs(y, [[M, 'Ms Lan', 1, 0, 'NOT']], [['TRAN VAN AN (Ken)', '2016', 'x', '0', M], ['LE THI BE (Amy)', '2016', 'x', '0', M]], []);
  var res = function () { return y.post({ type: 'results', gv: 'Ms. Lan', pw: 'thu' }).res['MOVERS B91']; }, giao = function (u, o) { var j = call(y, Object.assign({ type: 'ws_giao', lop: 'MOVERS B91', u: W + u, t: 'Day' }, o)); assert(j.ok, j.error); };
  assert.deepEqual(res().d, []);
  giao('kids/movers-b/day13-14/'); var d = res().d; assert.equal(d.length, 1); assert.deepEqual([d[0].k, d[0].t, d[0].m], ['kids/movers-b/day13-14', 'Day 13-14', {}]); assert.equal(d[0].at, Date.parse('2026-12-24T09:00:00+07:00'));
  giao('ket-unit3/bai-3/'); giao('kids/movers-b/day9/', { be: { n: 'Tran Van An', k: 'Ken' } }); assert.equal(res().d.length, 1);   /* không có số Day, giao lại cho một bé: không thêm cột */
  y.setNow(Date.parse('2026-12-26T09:00:00+07:00')); giao('kids/movers-b/day15/'); giao('kids/movers-b/day13-14/bai-2/'); assert.deepEqual(res().d.map(function (x) { return x.t; }), ['Day 13-14', 'Day 15']);
  var k = { 'MOVERS B91': { s: [], d: [{ k: 'kids/movers-b/day15', t: 'Day 15', at: Date.parse('2026-12-25T09:00:00+07:00'), m: { 0: [90, 90, 1] } }] } }; y.g.wgThem_(k); k = k['MOVERS B91'].d;
  assert.deepEqual(k.map(function (x) { return x.t; }), ['Day 13-14', 'Day 15']); assert.equal(k[1].at, Date.parse('2026-12-25T09:00:00+07:00')); assert.deepEqual(k[1].m, { 0: [90, 90, 1] });
});
/* báo cáo giáo viên: sổ giả lập, folder chấm công giả lập */
function bcFile(now, cells, files) {
  var y = G.make(Date.parse(now)); G.month(y.lich, 'THANG 12', '2026-11-30', 37, cells); G.month(y.lich, 'THANG 1.2027', '2026-12-28', 37, cells); G.month(y.lich, 'THANG 2.2027', '2027-02-01', 37, cells);
  var a = y.g.SpreadsheetApp.openById(y.g.SECRET_ID).getSheetByName('🔐 Tài khoản GV'); a.getRange(7, 1, 1, 2).setValues([['Ms. Trang', 'thu']]);
  y.files = files || []; var it = function (l) { var i = 0; return { hasNext: function () { return i < l.length; }, next: function () { return l[i++]; } }; };
  y.g.DriveApp.getFolderById = function () { return { getFolders: function () { return it([]); }, getFiles: function () { return it(y.files.map(function (f) { return { getId: function () { return f.id; }, getName: function () { return f.ten; }, getMimeType: function () { return 'text/csv'; }, getLastUpdated: function () { return new Date(f.upd || 1); }, getBlob: function () { f.doc = (f.doc || 0) + 1; return { getDataAsString: function () { return f.t; } }; } }; })); } }; };
  var tao = y.g.SpreadsheetApp.create; y.g.SpreadsheetApp.create = function (n) { var b = tao(n); b.insertSheet('Trang tính1'); return b; };   /* file mới của Google có sẵn 1 tab */
  y.g.Utilities.parseCsv = function (t) { return t.split('\n').map(function (l) { return l.split(','); }); }; return y;
}
/* mỗi tuần 2 buổi từ ngày d, n buổi, bắt đầu từ buổi b */
function lopT(ma, gv, d, n, b, r) { var o = []; for (var i = 0; i < n; i++) o.push(C(L.lcAdd(d, Math.floor(i / 2) * 7 + (i % 2) * 2), r, ma + ' [' + (b + i) + ']\n' + gv)); return o; }
var bcC = [].concat(lopT('[LTM] 9_STARTERS B47 - THE ZOO', 'MS LAN', '2027-01-04', 16, 1, 40), lopT('10_[30D]_FLYERS B13', 'MS LAN', '2027-01-04', 16, 1, 47), lopT('8_ [LTM] - GRF STARTERS A36', 'MS LAN', '2027-01-05', 4, 21, 40),
  lopT('8_[LTM] - GRF STARTERS B36', 'MS LAN', '2027-01-19', 12, 1, 40), lopT('4_KET B5_', 'MS TRANG', '2027-01-04', 16, 3, 41), lopT('6_KET C6', 'MS TRANG', '2027-01-05', 4, 27, 41));
var bcO = function (o, g) { return o.gv.filter(function (x) { return x.gv === g; })[0].o; };
ok('báo cáo giáo viên: số lớp, sĩ số, lên khoá tính một lớp, ngày nghỉ, phiếu nhận xét', function () {
  var cs = bcC.map(function (c) { return c.d === '2027-01-13' && /MS LAN/.test(c.t) ? Object.assign({}, c, { t: c.t.replace('MS LAN', c.r === 40 ? 'MS LÊ PHƯƠNG' : 'MS HOÀI') }) : c.d === '2027-01-11' && c.r === 47 ? Object.assign({}, c, { t: c.t.replace('MS LAN', 'MS GIANG') }) : c; });
  cs = cs.map(function (c) { return c.d === '2027-01-18' && /TRANG/.test(c.t) ? Object.assign({}, c, { t: L.lcOff(c.t, 'cô nghỉ phép') }) : c.d === '2027-01-20' && /TRANG/.test(c.t) ? Object.assign({}, c, { t: L.lcOff(c.t, 'lớp đi thi') }) : c; });
  var y = bcFile('2027-01-28T09:00:00+07:00', cs), o = call(y, { type: 'bc' }); assert(o.ok, o.error); assert.deepEqual(o.loi, []); var a = bcO(o, 'Ms. Lan'), t = bcO(o, 'Ms. Trang');
  assert.equal(a['lop|1'].v, 3); assert.deepEqual(a['lop|1'].ct, [['FLYERS B13', 10], ['GRF STARTERS B36', 8], ['STARTERS B47', 9]]); assert.equal(a['siso|1'].v, 9); assert.deepEqual([a['nghi|1'].v, a['nghi|1'].ct], [1, '13/1']);
  assert.deepEqual([t['nghi|1'].v, t['nghi|1'].ct], [1, '18/1']); assert(!a['tre|1']); assert(!a['lop|2']);
  /* GRF STARTERS A36 hết 14/1, KET C6 hết 14/1: hạn 21/1, chưa nộp */
  assert.match(a['pnx|1'].v, /^0\/1 lớp đúng hạn\nChưa nộp: GRF STARTERS A36$/); assert.match(t['pnx|1'].v, /KET C6/);
  y.g.pnxTab_().appendRow(['GRF STARTERS A36', 'Ms. Lan', '2027-01-14', '2027-01-21', '2027-01-20 09:00', 'Đúng hạn', '', '']); assert.equal(bcO(call(y, { type: 'bc' }), 'Ms. Lan')['pnx|1'].v, 'Đúng hạn 1 lớp');
});
ok('phiếu trên Drive: nhận ra tab của tháng theo mọi kiểu tên các cô đang đặt', function () {
  var y = bcFile('2026-12-25T09:00:00+07:00', bcC), T = function (n) { return y.g.tabThang_(n) && Array.from(y.g.tabThang_(n)); }, C = function (n, t) { return y.g.tabChon_(n, t); };
  assert.deepEqual([T('12.26'), T('12. 2026'), T('4-5.26'), T('SMARTKIDS A51 + Tháng 92025'), T('SMARTKIDS B51 + Tháng 12026'), T('SMARTKIDS B51 + Tháng 122025')], [[12, 12, 2026], [12, 12, 2026], [4, 5, 2026], [9, 9, 2025], [1, 1, 2026], [12, 12, 2025]]);
  assert.deepEqual([T('STARTERS C46 thang 11'), T(' MOVERS  B29-THANG 7-8'), T('FLYERS A21 T11-12'), T('DECEMBER')], [[11, 11, 0], [7, 8, 0], [11, 12, 0], [12, 12, 0]]);
  ['DAY 1-8', 'FLYERS A21', 'PHIẾU NHẬN XÉT MẪU', 'TÊN LỚP + THÁNG', 'Bản sao của STARTERS C46 thang ', 'GRF MOVERS B32 9-16'].forEach(function (n) { assert.equal(T(n), null, n); });
  var a46 = ['B46 thang 11', 'B46 thang 12', 'B46 thang 2', 'A46 thang 3', 'A46 thang 4', 'A46 thang 5', 'B46 thang 6', 'B46 thang 7', 'B46 thang 8', 'C46 thang 9', 'C46 thang 10', 'C46 thang 11'];
  assert.equal(C(a46, '2026-11'), 'C46 thang 11'); assert.equal(C(a46, '2026-12'), '');   /* thang 12 là của năm trước */
  assert.equal(C(['SMARTKIDS B51 + Tháng 122025', '8.2026', 'SEPTEMBER', 'DECEMBER', '1.2027'], '2026-12'), 'DECEMBER');
});
ok('tên bé chỉ viết hoa chữ đầu; nickname kiểu cũ trên máy bé vẫn khớp', function () {
  var g = file('2026-12-24T10:00:00+07:00').g;
  assert.deepEqual(['KELVIN', 'kelvin', 'Anna-MAI', 'P.ANH', 'McQueen', ''].map(g.tenNk_), ['Kelvin', 'Kelvin', 'Anna-Mai', 'P.Anh', 'McQueen', '']);
  assert.equal(g.tenDu_('ĐINH HẢI YẾN ( SARAH)'), 'Đinh Hải Yến (Sarah)');
  var o = { ds: [['Nguyễn Gia Bảo', 'Gia Bảo', 'Kelvin']] }; assert.ok(g.vwBe_(o, { n: 'Gia Bảo', k: 'KELVIN' })); assert.ok(!g.vwBe_(o, { n: 'Gia Bảo', k: 'Ken' }));
});
ok('phiếu trên Drive: tên tab ghi theo buổi thì lấy tab cuối, bé chỉ có nickname vẫn nhận', function () {
  var y = bcFile('2026-12-25T09:00:00+07:00', bcC), C = y.g.tabCuoi_;
  assert.equal(C(['STATERS C31 - D1-8 -MY BED ROOM', 'GRF STATERS B D9-16', 'GRF STATERS B D17-24', 'MẪU']), 'GRF STATERS B D17-24'); assert.equal(C(['DAY 1-8', '11.2026']), ''); assert.equal(C([]), '');
  var H = ["STUDENT'S NAME", 'NICK NAME', 'PRESENTATION', 'FEEDBACK'], S = ['', '', '', 'BEHAVIOUR'];
  var p = y.g.parsePnxGrid_([H, S, ['', 'VÍ DỤ BÉ HỌC TỐT', 'a', 'b'], ['Trần An', 'Bi', 'a', 'b'], ['', 'ICY', 'a', ''], ['', 'KEN', '', '']]);
  assert.deepEqual(Array.from(p.students).map(function (s) { return s.name + '|' + s.nickname; }), ['Trần An|Bi', 'Icy|Icy']);
});
ok('phiếu trên Drive: link folder lưu nhầm từ bản cũ không chặn việc tự tìm file', function () {
  var y = bcFile('2026-12-25T09:00:00+07:00', bcC), mo = []; y.g.PropertiesService.getScriptProperties().setProperty('pnxurl-STARTERB47', 'https://drive.google.com/drive/folders/16QfSHh9j4V7hR_bZcn2Y7kCw4RMXwxxO');
  y.g.feedbackMap_ = function () { return { STARTERB47: 'https://drive.google.com/file/d/1WM7LrUSR52HDKiejDKzSOPxnDmD3bllJ/view' }; }; y.g.DriveApp = { getFileById: function (id) { mo.push(id); throw new Error('dừng'); } };
  assert.throws(function () { y.g.drivePnx_('STARTERS B47', '2026-12', ''); }); assert.deepEqual(mo, ['1WM7LrUSR52HDKiejDKzSOPxnDmD3bllJ']);
});
ok('phiếu trên Drive: dán link folder thì tìm file theo tên lớp, lớp lên khoá vẫn nhận file cũ', function () {
  var y = bcFile('2026-12-25T09:00:00+07:00', bcC), L1 = 'https://drive.google.com/file/d/1WM7LrUSR52HDKiejDKzSOPxnDmD3bllJ/view', hoi = [], P = function (lop, url) { return y.post({ type: 'pnx_load', gv: 'Ms. Lan', pw: 'thu', lop: lop, thang: '2026-12', url: url }); };
  y.g.feedbackMap_ = function (f) { hoi.push(f); return { STARTERB47: L1, GRFSTARTERA47: 'khac' }; }; y.g.drivePnx_ = function (lop) { return { url: y.g.PropertiesService.getScriptProperties().getProperty('pnxurl-' + y.g.fbKey_(lop)) }; };
  var fo = 'https://drive.google.com/drive/folders/16QfSHh9j4V7hR_bZcn2Y7kCw4RMXwxxO';
  assert.equal(P('STARTERS C47', fo).drive.url, L1); assert.equal(hoi[0], '16QfSHh9j4V7hR_bZcn2Y7kCw4RMXwxxO'); assert.equal(P('MOVERS C15', fo).drive.error, 'no-file');
  var it = function (a) { var i = 0; return { hasNext: function () { return i < a.length; }, next: function () { return a[i++]; } }; }, F = function (n) { return { getName: function () { return n; }, getUrl: function () { return 'u:' + n; } }; };
  var X = function (n, t) { return Object.assign(F(n), { getMimeType: function () { return 'application/vnd.google-apps.spreadsheet'; }, getLastUpdated: function () { return new Date(t); } }); }, Z = bcFile('2026-12-25T09:00:00+07:00', bcC);
  Z.g.DriveApp = { getFolderById: function () { return { getFolders: function () { return it([]); }, getFiles: function () { return it([X('FEEDBACK KET A4 ', 1), X('FLYERS C3 - MONTHLY STUDENT BEHAVIOUR & FEEDBACK  ', 1), X('SUPERKID A52', 1), X('GRF STATERS A36.xlsx', 1)]); } }; } };
  var M = Z.g.feedbackMap_(); assert.deepEqual(Object.keys(M).sort(), ['FLYERC3', 'GRFSTARTERA36', 'KETA4', 'SUPERKIDSA52']);
  y.g.DriveApp = { getFolderById: function () { return { getFolders: function () { return it(['MS JANE', 'MS LAN', 'MS PHƯƠNG ANH', 'MS PHƯƠNG', 'MS MINH NGUYỆT'].map(F)); } }; } };
  assert.equal(P('STARTERS C47', '').folder.name, 'MS LAN'); assert.equal(y.g.fbFolderOf_('Ms. Phương').name, 'MS PHƯƠNG'); assert.equal(y.g.fbFolderOf_('Ms. Trang').name, 'MS JANE'); assert.equal(y.g.fbFolderOf_('Ms. Giang'), null);
  assert.equal(y.post({ type: 'pnx_load', gv: 'Văn phòng', pw: 'thu', teacher: 'Ms. Nguyệt', lop: 'STARTERS C47', thang: '2026-12', moi: 1 }).folder.name, 'MS MINH NGUYỆT');
  assert.equal(y.g.fbFind_({ STARTERB47: 1, GRFSTARTERA47: 2 }, 'GRF STARTERS B47'), 2); assert.equal(y.g.fbFind_({ GRFSTARTERC29: 1 }, 'MOVERS C29'), '');
});
ok('phiếu trên Drive: lớp lên khoá chưa có file thì hỏi lấy của lớp nào, nhớ lựa chọn, lấy đúng tab của khoá', function () {
  var w = function (d, r, ma, gv) { return C(d, r, ma + '\n' + gv); }, cs = [
    w('2026-12-07', 40, '8_ [LTM] - GRF STARTERS A36 [22]', 'MS LAN'), w('2026-12-14', 40, '8_ [LTM] - GRF STARTERS A36 [24]', 'MS LAN - TEST'), w('2026-12-16', 40, '8_ [LTM] - MOVERS A36 [1]', 'MS LAN'), w('2026-12-28', 40, '8_ [LTM] - MOVERS A36 [4]', 'MS LAN'),
    w('2026-12-12', 41, '9_STARTERS B47 [23]', 'MS MINH NGUYỆT'), w('2026-12-13', 41, '9_STARTERS B47 [24]', 'MS MINH NGUYỆT - TEST'), w('2026-12-19', 41, '9_STARTERS C47 [1]', 'MS MINH NGUYỆT'), w('2026-12-20', 41, '9_STARTERS C47 [2]', 'MS MINH NGUYỆT'),
    w('2026-12-12', 42, '5_GRF STARTERS A47 [23]', 'MS TRÂM'), w('2026-12-13', 42, '5_GRF STARTERS A47 [24]', 'MS TRÂM - TEST'), w('2026-12-19', 42, '5_MOVERS A47 [1]', 'MS TRÂM'), w('2026-12-27', 42, '5_MOVERS A47 [4]', 'MS TRÂM')];
  var y = bcFile('2026-12-25T09:00:00+07:00', cs), ds = y.g.classList_(45).classes, R = function (l) { var o = y.g.lopLien_(l, ds); return [o.cu, o.moi]; }, F = function (fb, l) { var t = y.g.fbTim_(fb, l, '', ds); return t.hoi ? { hoi: Array.from(t.hoi) } : [t.url, t.lop]; };
  assert.deepEqual([R('MOVERS A36'), R('GRF STARTERS A36')], [['GRF STARTERS A36', ''], ['', 'MOVERS A36']]);
  assert.deepEqual([R('STARTERS C47'), R('MOVERS A47'), R('MOVERS A99')], [['STARTERS B47', ''], ['GRF STARTERS A47', ''], ['', '']]);   /* cùng số 47 nhưng khác cô, khác lớp */
  /* chưa có file đúng tên thì hỏi, gợi ý lớp trước; có file đúng tên thì lấy luôn */
  assert.deepEqual(F({ GRFSTARTERA36: 'cu' }, 'MOVERS A36'), { hoi: ['GRF STARTERS A36'] }); assert.deepEqual(F({ GRFSTARTERA36: 'cu', MOVERA36: 'moi' }, 'MOVERS A36'), ['moi', 'MOVERS A36']);
  assert.deepEqual(F({ GRFSTARTERA47: 1, STARTERB47: 2 }, 'STARTERS C47'), { hoi: ['STARTERS B47'] }); assert.deepEqual(F({ GRFSTARTERA47: 1 }, 'MOVERS A36'), { hoi: [] });
  /* chọn lớp: nhớ cho lần sau, tới khi có file đúng tên; tên không có file thì hỏi lại */
  var fb = { GRFSTARTERA36: 'cu' }; assert.equal(y.g.fbTim_(fb, 'MOVERS A36', 'KET A9', ds).khong, 'KET A9'); assert.equal(y.g.fbTim_(fb, 'MOVERS A36', 'grf starters a36', ds).lop, 'GRF STARTERS A36');
  assert.deepEqual(F(fb, 'MOVERS A36'), ['cu', 'GRF STARTERS A36']); fb.MOVERA36 = 'moi'; assert.deepEqual(F(fb, 'MOVERS A36'), ['moi', 'MOVERS A36']); delete fb.MOVERA36; y.g.PropertiesService.getScriptProperties().deleteProperty('pnxtu-MOVERA36');
  assert.deepEqual(['STARTERB47', 'GRFMOVERC29', 'PRESTARTERA56', 'KETB5', 'SMARTKIDSB2', 'MOVERC42', 'XGRFMOVERB19', 'LESSONPLAN'].map(y.g.fbTen_), ['STARTERS B47', 'GRF MOVERS C29', 'PRE STARTERS A56', 'KET B5', 'SMARTKIDS B2', 'MOVERS C42', '', '']);
  /* các lần lên khoá có thật trên lịch dạy tháng 12/2026 */
  var L = function (lop, gv, d0, last, days) { return { lop: lop, gv: gv, d0: d0, last: last, days: days }; }, th = [L('GRF STARTERS B31', 'Ms. Lan', '2026-11-03', '2026-12-03', 'T3 – T5'), L('MOVERS A31', 'Ms. Lan', '2026-12-08', '2027-01-05', 'T3 – T5'), L('SMARTKIDS A2', 'Ms. Phương', '2026-11-02', '2026-12-02', 'T2 – T4'), L('SMARTKIDS B2', 'Ms. Phương', '2026-12-07', '2027-01-04', 'T2 – T4'),
    L('GRF STARTERS A47', 'Ms. Trâm', '2026-11-01', '2026-12-13', 'T7 – CN'), L('GRF STARTERS B47', 'Ms. Trâm', '2026-12-19', '2027-01-03', 'T7 – CN'), L('STARTERS B47', 'Ms. Nguyệt', '2026-11-01', '2026-12-13', 'T7 – CN'), L('STARTERS C47', 'Ms. Nguyệt', '2026-12-19', '2027-01-03', 'T7 – CN'),
    L('GRF MOVERS B19', 'Ms. Trâm', '2026-11-02', '2026-12-09', 'T2 – T4'), L('MOVERS B19', 'Ms. Trâm', '2026-11-03', '2027-01-05', 'T3 – T5')], cu = function (l) { return y.g.lopLien_(l, th).cu; };
  assert.deepEqual(['MOVERS A31', 'SMARTKIDS B2', 'GRF STARTERS B47', 'STARTERS C47', 'MOVERS B19', 'STARTERS B47'].map(cu), ['GRF STARTERS B31', 'SMARTKIDS A2', 'GRF STARTERS A47', 'STARTERS B47', '', '']);
  assert.equal(y.g.fbTim_({ STARTERB47: 1 }, 'GRF STARTERS B47', '', th).hoi.length, 0); assert.equal(y.g.fbTim_({ GRFMOVERB19: 1 }, 'MOVERS B19', '', th).hoi.length, 0); assert.equal(y.g.fbTim_({ GRFMOVERA31: 1 }, 'MOVERS A31', '', th).url, 1);
  var T = y.g.tabKhoa_, ten = ['A1', 'A2', 'A3', 'B1', 'B2', 'C1', 'MẪU']; assert.deepEqual([T(ten, 'STARTERS B47'), T(ten, 'STARTERS C47'), T(ten, 'GRF STARTERS A47'), T(['A1', 'A2'], 'STARTERS B47'), T(['12.26', 'b 1 '], 'STARTERS B47'), T(['A36', 'B47'], 'STARTERS B47')], ['B2', 'C1', 'A3', '', 'b 1 ', '']);
  /* cả đường đi: mở phiếu MOVERS A36 thì đọc file GRF STARTERS A36, tab A cuối */
  var mo = function (n) { return { getName: function () { return n; }, getMaxRows: function () { return 5; }, getMaxColumns: function () { return 5; }, getRange: function () { return { getDisplayValues: function () { return [["STUDENT'S NAME", 'NICK NAME', 'PRESENTATION', 'FEEDBACK'], ['', '', '', 'BEHAVIOUR'], ['Trần An', 'Bi', n, 'b']]; } }; } }; }, id = '1WM7LrUSR52HDKiejDKzSOPxnDmD3bllJ', cuSS = y.g.SpreadsheetApp.openById;
  y.g.feedbackMap_ = function () { return { GRFSTARTERA36: 'https://docs.google.com/spreadsheets/d/' + id }; }; y.g.DriveApp = { getFileById: function () { return { getMimeType: function () { return 'gsheet'; }, getLastUpdated: function () { return new Date(1); }, getUrl: function () { return 'u'; }, getName: function () { return 'GRF STATERS A36'; } }; } };
  y.g.SpreadsheetApp.openById = function (x) { return x === id ? { getSheets: function () { return ['A1', 'A2', 'B1'].map(mo); } } : cuSS(x); };
  var d = y.g.drivePnx_('MOVERS A36', '2026-12', '', true); assert.deepEqual([d.error, Array.from(d.goiY), Array.from(d.lops)], ['hoi', ['GRF STARTERS A36'], ['GRF STARTERS A36']]);
  d = y.g.drivePnx_('MOVERS A36', '2026-12', '', true, 'GRF STARTERS A36'); assert.deepEqual([d.khac, d.tab, d.doan, d.students[0].presentation], ['GRF STARTERS A36', 'A2', false, 'A2']); d = y.g.drivePnx_('GRF STARTERS A36', '2026-12', '', true); assert.deepEqual([d.khac, d.tab], ['', 'A2']); assert.equal(y.g.drivePnx_('GRF STARTERS A36', '2026-12', '', false).tab, '');
});
ok('phiếu nhận xét: nhắc cô, báo thiếu, xác nhận thì cô nhận chuông', function () {
  var y = bcFile('2027-01-20T09:00:00+07:00', bcC), lop = 'GRF STARTERS A36', gv = { gv: 'Ms. Lan', pw: 'thu' }, V = function (t, o) { return y.post(Object.assign({ type: t, gv: 'Văn phòng', pw: 'thu', lop: lop, teacher: 'Ms. Lan' }, o)); };
  var due = function () { return V('pnx_list').due.filter(function (x) { return x.lop === lop; })[0]; }, px = function () { return y.post(Object.assign({ type: 'alerts' }, gv)).px; };
  assert(due() && !due().nhac); assert.deepEqual(px(), []); assert(!V('pnx_nhac', gv).ok); assert(!V('pnx_nhac', { lop: 'KHONG CO' }).ok);
  assert(V('pnx_nhac').ok); assert(V('pnx_nhac').ok); assert(due().nhac); assert.equal(px().length, 1); assert.deepEqual([px()[0].k, px()[0].han], ['nhac', '2027-01-21']); assert.deepEqual(y.post({ type: 'alerts', gv: 'Ms. Trang', pw: 'thu' }).px, []);
  assert(!V('pnx_thieu').ok); assert(y.post(Object.assign({ type: 'pnx_done', lop: lop }, gv)).ok); assert(!due()); assert.deepEqual(px(), []);
  assert(!V('pnx_thieu', gv).ok); assert(V('pnx_thieu', { nd: '=Bé Mía' }).ok); assert.equal(due().thieu, "'=Bé Mía"); assert.equal(px()[0].k, 'thieu'); assert.equal(V('pnx_list').wait.length, 0);
  y.setNow(Date.parse('2027-01-22T09:00:00+07:00')); assert(due().late && !due().nhac); assert(y.post(Object.assign({ type: 'pnx_done', lop: lop }, gv)).ok); assert.equal(V('pnx_list').wait[0].ok, 'Trễ');
  assert(V('pnx_confirm').ok); assert(V('pnx_confirm').ok); assert.deepEqual(px().map(function (x) { return x.k; }), ['nhan']); assert(!V('pnx_thieu').ok); assert.equal(V('pnx_list').wait.length, 0);
});
ok('phiếu nhận xét trễ hạn: nhập lý do, Dashboard gia hạn, quá ngày thì khoá lại', function () {
  var y = bcFile('2027-01-22T09:00:00+07:00', bcC), lop = 'GRF STARTERS A36', gv = { gv: 'Ms. Lan', pw: 'thu' }, V = function (t, o) { return y.post(Object.assign({ type: t, gv: 'Tổng', pw: 'thu', lop: lop, teacher: 'Ms. Lan' }, o)); };
  var ky = function () { return y.post(Object.assign({ type: 'login' }, gv)).classes.filter(function (c) { return c.lop === lop; })[0].ky.filter(function (k) { return !k.done; })[0]; }, last = ky().last;
  var X = function (o) { return y.post(Object.assign({ type: 'pnx_xin', lop: lop, last: last, ld: 'Tuần này em dạy thay hai lớp nên còn năm bé chưa xong', hen: '2027-01-25' }, gv, o)); };
  var due = function () { return V('pnx_list').due.filter(function (x) { return x.lop === lop; })[0]; }, D = function (o) { return V('pnx_duyet', Object.assign({ last: last, ok: 1, toi: '2027-01-26', luc: due().xin && due().xin.luc }, o)); };
  assert(y.g.pngKhoa_(ky())); assert.equal(ky().xin, null); assert(!D().ok);
  assert.match(X({ ld: 'một hai ba bốn năm sáu bảy tám chín mười' }).error, /trên 10 từ/); assert(!X({ hen: '2027-01-21' }).ok); assert(!X({ hen: '2027-03-01' }).ok); assert(!X({ gv: 'Ms. Trang' }).ok); assert(!X({ pw: 'sai' }).ok);
  assert.equal(y.g.pngDem_('Tuần này em bận'.normalize('NFD')), 4);
  var r = X(); assert(r.ok, r.error); assert.equal(due().xin.tt, 'cho'); assert(y.g.pngKhoa_(ky())); y.setNow(Date.parse('2027-01-22T09:05:00+07:00')); var cu = due().xin.luc; assert(X({ hen: '2027-01-24' }).ok); assert.equal(y.g.pngRows_().length, 1);
  assert.match(D({ luc: cu }).error, /vừa sửa/); assert(!D({ gv: 'Văn phòng' }).ok); assert(!D({ gv: 'Ms. Lan' }).ok); assert(!D({ toi: '' }).ok); assert(D().ok); assert(!y.g.pngKhoa_(ky()));
  assert.deepEqual(y.post(Object.assign({ type: 'alerts' }, gv)).xin.map(function (q) { return [q.lop, q.tt, q.toi]; }), [[lop, 'ok', '2027-01-26']]); assert.deepEqual(y.post({ type: 'alerts', gv: 'Ms. Trang', pw: 'thu' }).xin, []);
  y.setNow(Date.parse('2027-01-26T23:00:00+07:00')); assert(!y.g.pngKhoa_(ky())); y.setNow(Date.parse('2027-01-27T00:10:00+07:00')); assert(y.g.pngKhoa_(ky()));
  assert(X({ hen: '2027-01-28' }).ok); assert.equal(y.g.pngRows_().length, 2); assert(D({ ok: 0 }).ok); assert.equal(due().xin.tt, 'khong'); assert(y.g.pngKhoa_(ky()));
  /* lesson plan: chìa khoá không trả khi mọi lớp của cấp độ đó đang khoá */
  y.g.lpGoc_ = function () { return 'goc'; }; var K = function () { return y.g.pngKhoaCap_('Ms. Lan', 'grf-starters-a'); }; assert.equal(K(), true); assert.match(y.post(Object.assign({ type: 'lp_key', trang: 'grf-starters-a' }, gv)).error, /đang khoá/);
  assert.equal(y.post(Object.assign({ type: 'login' }, gv)).classes.filter(function (c) { return c.lop === 'GRF STARTERS B36'; })[0].cu, lop); assert.equal(y.g.pngKhoaCap_('Ms. Lan', 'grf-starters-b'), true); assert(!y.g.pngKhoaCap_('Ms. Lan', 'flyers-b'));
  /* nộp phiếu thì mở ngay; văn phòng trả lại để sửa thì không khoá */
  assert(y.post(Object.assign({ type: 'pnx_done', lop: lop, last: last }, gv)).ok); assert(!X().ok); assert(!K()); assert(V('pnx_thieu', { nd: 'Bé Na' }).ok); assert.equal(ky().sua, 1); assert(!y.g.pngKhoa_(ky()));
});
ok('phiếu nhận xét: hạn trước 21/12/2026 coi như đã xong, từ 21/12 vẫn nhắc', function () {
  var cs = [].concat(lopT('8_[LTM] - GRF STARTERS A36', 'MS LAN', '2026-12-04', 4, 21, 40), lopT('8_[LTM] - GRF STARTERS A37', 'MS LAN', '2026-12-05', 4, 21, 47), lopT('8_[LTM] - GRF STARTERS A38', 'MS LAN', '2026-12-14', 4, 21, 41));
  var y = bcFile('2026-12-26T09:00:00+07:00', cs), gv = { gv: 'Ms. Lan', pw: 'thu' }, V = function (t, o) { return y.post(Object.assign({ type: t, gv: 'Văn phòng', pw: 'thu', teacher: 'Ms. Lan' }, o)); };
  var ten = function (a) { return a.map(function (x) { return x.lop.slice(-3); }).sort().join(); }, due = function () { return ten(V('pnx_list').due); }, cua = function () { return ten(y.post(Object.assign({ type: 'login' }, gv)).classes); };
  assert.equal(due(), 'A37,A38'); assert.equal(cua(), 'A37,A38'); assert(!V('pnx_nhac', { lop: 'GRF STARTERS A36' }).ok);   /* A36 hạn 20/12, A37 hạn 21/12, A38 hạn 30/12 */
  y.g.pnlAdd_('nhac', 'GRF STARTERS A36', 'Ms. Lan', '2026-12-20', '', 'Văn phòng'); assert.deepEqual(y.post(Object.assign({ type: 'alerts' }, gv)).px, []);
  y.g.pnlAdd_('thieu', 'GRF STARTERS A36', 'Ms. Lan', '2026-12-20', 'Bé Na', 'Văn phòng'); assert.equal(due(), 'A36,A37,A38'); assert.equal(cua(), 'A36,A37,A38');
});
ok('phiếu nhận xét: mỗi buổi TEST một phiếu, đúng 18 lớp trong danh sách Peekaboo gửi 25/12/2026', function () {
  var T = 'SUPERKIDS A1|MS TRANG|16|16;FLYERS A22|MS TRANG|17|15;FLYERS A21|MS TRANG|18|30;GRF MOVERS B9|MS TRANG|19|16;GRF STARTERS B37|MS TRANG|20|16;GRF STARTERS A36|MS LAN|14|24;PRE STARTERS A55|MS LÊ PHƯƠNG|16|8;MOVERS B15|MS P.ANH|16|30;PRE STARTERS A56|MS P.ANH|17|24;GRF STARTERS B43|MS P.ANH|19|24;GRF STARTERS A40|MS TRÂM|18|8;PRE STARTERS A54|MS MINH NGUYỆT|19|24;MOVERS C29|MS TRANG|26|15;FLYERS A20|MS TRANG|26|30;GRF MOVERS A28|MS LÊ PHƯƠNG|24|20;GRF STARTERS C29|MS LÊ PHƯƠNG|26|16;KET B5|MS LAN|26|29;PET C2|MS LAN|27|16'.split(';').map(function (x) { return x.split('|'); });
  var cs = []; T.forEach(function (x, i) {
    var d = '2026-12-' + x[2], n = +x[3], c = function (k, m, t) { cs.push(C(L.lcAdd(d, k), 40 + i, '8_[LTM] - ' + x[0] + ' [' + m + ']\n' + x[1] + (t || ''))); };
    c(-7, n - 2); c(0, n, ' - TEST - VY TA'); if (n < 24) { c(3, n + 1); c(10, n + 3); }   /* lớp giữa khoá vẫn học tiếp */
  });
  cs.push(C('2026-12-30', 70, '9_SMARTKIDS B9 [6]\nMS LAN'), C('2027-01-06', 70, '9_SMARTKIDS B9 [8]\nMS LAN - TEST'));
  var y = bcFile('2026-12-25T10:00:00+07:00', cs), V = function (t, o) { return y.post(Object.assign({ type: t, gv: 'Văn phòng', pw: 'thu' }, o)); }, han = function () { return V('pnx_list').due.map(function (x) { return x.lop + ' ' + x.han.slice(5); }).sort(); };
  var dung = function (den) { return T.filter(function (x) { return +x[2] < den; }).map(function (x) { return x[0] + ' ' + L.lcAdd('2026-12-' + x[2], 7).slice(5); }).sort(); };
  assert.equal(han().length, 13); assert.deepEqual(han(), dung(25)); y.setNow(Date.parse('2026-12-28T10:00:00+07:00')); assert.equal(han().length, 18); assert.deepEqual(han(), dung(28));
  /* giữa khoá: nộp phiếu lần này, lần test sau vẫn nhắc lại; văn phòng xác nhận đúng phiếu */
  var g = { gv: 'Ms. Lan', pw: 'thu' }, p = 'PET C2', cua = function () { return y.post(Object.assign({ type: 'login' }, g)).classes.filter(function (c) { return c.lop === p; })[0].ky.map(function (k) { return [k.last, !!k.done, !!k.xn]; }); };
  assert.deepEqual(cua(), [['2026-12-27', false, false]]); assert(y.post(Object.assign({ type: 'pnx_done', lop: p, last: '2026-12-27' }, g)).ok); assert.deepEqual(cua(), [['2026-12-27', true, false]]); assert(han().join().indexOf(p) < 0);
  assert.deepEqual(V('pnx_list').wait.map(function (x) { return x.last; }), ['2026-12-27']); assert(V('pnx_confirm', { lop: p, teacher: 'Ms. Lan', last: '2026-12-27' }).ok); assert.deepEqual(cua(), [['2026-12-27', true, true]]);
  y.g.pnxTab_().appendRow(['SMARTKIDS B9', 'Ms. Lan', '2026-12-10', '2026-12-17', '2026-12-17 09:00', 'Đúng hạn', '2026-12-18 09:00', 'Văn phòng']);
  y.setNow(Date.parse('2027-01-07T10:00:00+07:00')); assert(han().indexOf('SMARTKIDS B9 01-13') >= 0);
  assert(V('pnx_nhac', { lop: 'SMARTKIDS B9', teacher: 'Ms. Lan', last: '2027-01-06' }).ok); assert.equal(y.post(Object.assign({ type: 'alerts' }, g)).px.filter(function (x) { return x.k === 'nhac'; })[0].han, '2027-01-13');
  assert(y.post(Object.assign({ type: 'pnx_done', lop: 'SMARTKIDS B9' }, g)).ok); assert(V('pnx_thieu', { lop: 'SMARTKIDS B9', teacher: 'Ms. Lan', nd: 'Bé Na' }).ok); assert(han().indexOf('SMARTKIDS B9 01-13') >= 0); assert.equal(y.g.pnxAll_().filter(function (x) { return x.lop === 'SMARTKIDS B9'; }).length, 1);
});
ok('báo cáo giáo viên: chốt tháng cũ, xem trước tháng 1, chỉ thấy báo cáo của mình', function () {
  var y = bcFile('2027-02-12T09:00:00+07:00', bcC), b = call(y, { type: 'bc' }); assert.equal(bcO(b, 'Ms. Lan')['lop|1'].v, 3); assert(bcO(b, 'Ms. Lan')['lop|2']); var s = y.g.bcTab_('Số liệu tháng', []); assert.equal(s.get(2, 1), '2027-01'); assert.equal(s.getLastRow(), 2);
  y = bcFile('2026-12-24T09:00:00+07:00', bcC); b = call(y, { type: 'bc' }); assert.equal(b.dk, 1); assert.equal(bcO(b, 'Ms. Lan')['lop|1'].v, 3); assert(!bcO(b, 'Ms. Lan')['nghi|1']);
  var l = y.post({ type: 'bc', gv: 'Ms. Lan', pw: 'thu' }); assert(l.ok, l.error); assert.deepEqual([l.dk, l.cho, b.cho], [0, 1, 0]); assert.deepEqual(bcO(l, 'Ms. Lan'), {});   /* trước 1/1/2027 trang giáo viên chưa có số */
  assert.deepEqual(l.gv.map(function (x) { return x.gv; }), ['Ms. Lan']); assert(!l.file && !l.folder && !l.cc.xau); assert(!y.post({ type: 'bc', gv: 'Ms. Lan', pw: 'sai' }).ok); assert(!y.post({ type: 'bc', gv: 'Văn phòng', pw: 'thu' }).ok); assert(!call(y, { type: 'bc', nam: 2026 }).ok);
});
ok('báo cáo giáo viên: Done thì trang giáo viên đổi theo, bỏ sửa thì về số tự động', function () {
  var y = bcFile('2027-01-28T09:00:00+07:00', bcC), luu = function (sua, them) { return call(y, Object.assign({ type: 'bc_luu', co: 'Ms. Lan', sua: sua }, them)); }, lan = function () { return bcO(y.post({ type: 'bc', gv: 'Ms. Lan', pw: 'thu' }), 'Ms. Lan'); };
  var r = luu([{ muc: 'lop', thang: 1, v: '5' }, { muc: 'siso', thang: 1, v: '8,75' }, { muc: 'giai', thang: 0, v: '- Bé A - 15/15\n- Bé B' }, { muc: 'hd', thang: 1, v: '=1+1' }]); assert(r.ok, r.error);
  var a = lan(); assert.deepEqual(a['lop|1'], { v: 5, sua: 1 }); assert.equal(a['siso|1'].v, 8.75); assert.equal(a['giai|0'].v, 'Bé A - 15/15\nBé B'); assert.equal(a['hd|1'].v, '1+1');
  var b = bcO(call(y, { type: 'bc' }), 'Ms. Lan')['lop|1']; assert.deepEqual([b.v, b.goc], [5, 3]); assert(luu([{ muc: 'lop', thang: 1, v: null }, { muc: 'hd', thang: 1, v: '' }]).ok); assert.equal(lan()['lop|1'].v, 3); assert.equal(lan()['hd|1'].v, '');
  [[{ muc: 'lop', thang: 1, v: 'abc' }], [{ muc: 'lop', thang: 1, v: '2.5' }], [{ muc: 'nghi', thang: 1, v: '40' }], [{ muc: 'lop', thang: 13, v: '1' }], [{ muc: 'giai', thang: 2, v: 'x' }], [{ muc: 'toString', thang: 0, v: 'x' }], []].forEach(function (s) { assert(!luu(s).ok, JSON.stringify(s)); });
  assert(!luu([{ muc: 'lop', thang: 1, v: '1' }], { gv: 'Ms. Lan' }).ok); assert(!luu([{ muc: 'lop', thang: 1, v: '1' }], { gv: 'Văn phòng' }).ok); assert(!luu([{ muc: 'lop', thang: 1, v: '1' }], { co: 'Ms. X' }).ok);
});
ok('báo cáo giáo viên: vinh danh tự vào mục học sinh đạt giải, không đè dòng tự ghi', function () {
  var y = bcFile('2028-01-10T09:00:00+07:00', bcC), xem = function (g, nam) { return (bcO(y.post({ type: 'bc', gv: g, pw: 'thu', nam: nam || 2027 }), g)['giai|0'] || {}); }, sh = y.g.gyTab_(y.g.VH_TAB, y.g.VH_HEAD);
  var ghi = function (id, at, ten, gv, nd, ngay, xoa) { y.g.ddAdd_(sh, [[id, at, ten, 'Bi', 'FLYERS B13', gv, nd, ngay, 'Quỳnh', '', '', xoa || '']]); };
  assert.deepEqual(xem('Ms. Lan'), {});
  ghi('vd000001', '2027-05-02 09:00', 'Lê Minh', 'Ms. Lan', 'Giải Nhất', ''); ghi('vd000002', '2026-12-24 09:00', 'Trần An', 'Ms. Lan', 'Flyers 15 khiên', '2026-12-20'); ghi('vd000003', '2027-05-03 09:00', 'Bé Xoá', 'Ms. Lan', 'x', '', '2027-05-04 09:00');
  ghi('vd000004', '2028-01-05 09:00', 'Lê Minh', 'Ms. Lan', 'Movers', '2027-12-30'); ghi('vd000005', '2028-01-06 09:00', 'Năm Sau', 'Ms. Lan', 'KET', ''); ghi('vd000006', '2027-06-01 09:00', 'Lớp Khác', 'Ms. Trang', 'KET', '');
  assert.deepEqual(xem('Ms. Lan').vd.map(function (r) { return r.be; }), ['Lê Minh (Bi)', 'Lê Minh (Bi)']);   /* giải 2026 chỉ hiện trên Dashboard */
  var D = bcO(call(y, { type: 'bc', nam: 2027 }), 'Ms. Lan')['giai|0'].vd; assert.equal(D.length, 3); assert.deepEqual(D[0], { be: 'Trần An (Bi)', lop: 'FLYERS B13', nd: 'Flyers 15 khiên', ngay: '2026-12-20' }); assert.equal(xem('Ms. Lan').v, '');
  assert.equal(xem('Ms. Trang').vd.length, 1); assert.deepEqual(xem('Ms. Lan', 2028).vd.map(function (r) { return r.nd; }), ['KET']);
  assert(call(y, { type: 'bc_luu', co: 'Ms. Lan', sua: [{ muc: 'giai', thang: 0, v: 'Bé ghi tay' }] }).ok); assert.equal(xem('Ms. Lan').v, 'Bé ghi tay'); assert.equal(xem('Ms. Lan').vd.length, 2);
});
ok('báo cáo giáo viên: phản hồi, trả lời, đếm việc chưa xử lý', function () {
  var y = bcFile('2027-01-28T09:00:00+07:00', bcC), gui = function (o) { return y.post(Object.assign({ type: 'bc_ph', gv: 'Ms. Lan', pw: 'thu', muc: 'nghi', thang: 1, nd: 'Ngày 13/1 em có dạy' }, o)); }, r = gui({}); assert(r.ok, r.error);
  assert(!gui({ nd: ' ' }).ok); assert(!gui({ muc: 'x' }).ok); assert(!gui({ thang: 13 }).ok); assert(!gui({ gv: 'Tổng' }).ok); assert.equal(call(y, { type: 'bc_dem' }).n, 1); assert(!y.post({ type: 'bc_dem', gv: 'Ms. Lan', pw: 'thu' }).ok);
  assert.equal(y.post({ type: 'bc', gv: 'Ms. Trang', pw: 'thu' }).ph.length, 0); assert(!y.post({ type: 'bc_tl', gv: 'Ms. Lan', pw: 'thu', id: r.ph.id }).ok); assert(call(y, { type: 'bc_tl', id: r.ph.id, tl: 'Đã sửa' }).ok);
  assert.equal(call(y, { type: 'bc_dem' }).n, 0); assert.equal(y.post({ type: 'bc', gv: 'Ms. Lan', pw: 'thu' }).ph[0].tl, 'Đã sửa');
});
ok('báo cáo giáo viên: đọc file chấm công dạng danh sách và dạng bảng, cộng với Lịch dạy, chỉ đọc lại file vừa sửa', function () {
  var f = [{ id: 'a', ten: 'Tuần 1.csv', t: 'CHẤM CÔNG\nSTT,Họ và tên,Ngày,Giờ vào,Đi trễ (phút),Nghỉ,Ghi chú\n1,VĂN THỊ NGỌC LAN,04/01/2027,17:20,0,,\n2,Van Thi Ngoc Lan,06/01/2027,17:45,15,,kẹt xe\n3,Văn Thị Ngọc Lan,11/01/2027,,,x,\n4,Văn Thị Ngọc Lan,12/01/2027,,,1,ốm\n5,LÊ THUỲ TRANG,2027-01-05,,,0,' },
    { id: 'b', ten: 'Tháng 1-2027.csv', t: 'Tên,Thứ,1,2,3,4,5\nMs Trang,,x,T,x,N,x\nMs P.Anh,,x,x,x,x,nghỉ phép' }, { id: 'c', ten: 'Lạ.csv', t: 'a,b\n1,2' }, { id: 'd', ten: 'MẪU chấm công.csv', t: 'x' }];
  var y = bcFile('2027-01-28T09:00:00+07:00', bcC, f), o = call(y, { type: 'bc' }), a = bcO(o, 'Ms. Lan'), t = bcO(o, 'Ms. Trang'); assert.deepEqual(o.loi, []);
  assert.deepEqual([a['nghi|1'].v, a['nghi|1'].ct, a['tre|1'].v, a['tre|1'].ct], [2, '11/1, 12/1 (ốm)', 1, '6/1 (kẹt xe)']); assert.deepEqual([t['nghi|1'].v, t['nghi|1'].ct, t['tre|1'].ct], [1, '4/1', '2/1']); assert.equal(bcO(o, 'Ms. Phương Anh')['nghi|1'].v, 1);
  assert.deepEqual([o.cc.n, o.cc.den, o.cc.xau.length], [3, '2027-01-12', 1]); f[0].t = f[0].t.replace(',1,ốm', ',,'); f[0].upd = 2; y.cache.cc1 = null; o = call(y, { type: 'bc' }); assert.equal(bcO(o, 'Ms. Lan')['nghi|1'].v, 1); assert.deepEqual([f[0].doc, f[1].doc], [2, 1]);
  y.files = []; y.cache.cc1 = null; assert(!bcO(call(y, { type: 'bc' }), 'Ms. Lan')['tre|1']);
});
/* ---- lớp bổ trợ ---- */
var BTN = 'BỔ TRỢ STARTERS B1', BTI = 'BỔ TRỢ STARTERS-Ms Lan-B1';
function btFile() { var y = truong(), g0 = y.f.ct.get; y.f.ct.get = function (r, c) { var v = g0.call(this, r, c); return c === 1 && !v && g0.call(this, r, 2) ? [2, 9, 11].map(function (k) { return g0.call(y.f.ct, r, k); }).join('-') : v; };
  var ds = y.f.ds, c0 = ds.calc, so = function (r, k) { return +String(ds.get(r, k)).replace(/\D/g, '') || 0; }; ds.calc = function (r, c) { return !/^BỔ TRỢ/.test(ds.get(r, 8)) || c === 14 ? c0(r, c) : { 9: 'Ms Lan', 13: c === 13 && so(r, 10) - so(r, 11) + so(r, 12), 15: c === 15 && so(r, 13) - so(r, 14), 16: 'NOT' }[c]; }; return y; }
function btCh(y) { var o = call(y, { type: 'lich' }), t = '2_' + BTN + ' [1]\nMS LAN', out = []; for (var d = '2026-12-26'; d <= o.den; d = L.lcAdd(d, 7)) { out.push({ d: d, r: 14, cu: '', moi: t, p: '', p2: 'F3' }); t = L.lcBump(t, []); } return out; }
function btTao(y, them) { return call(y, Object.assign({ type: 'lich_save', viec: 'Thêm lớp', ch: btCh(y) }, { bt: Object.assign({ cap: 'STARTERS', so: 'B1', cogiao: 'Ms Lan', ngay: '2026-12-26', nhac: 'ket', be: [{ ten: 'TRẦN BẢO AN (Tom)', lop: LB, row: 3, n: '8', gia: '150000', t: '' }, { ten: 'LÊ MINH (Leo)', lop: LB, row: 4, n: '', gia: '150000', t: '' }] }, them) })); }
ok('lớp bổ trợ: tạo lớp, xếp bé, học phí từng bé, để trống số buổi', function () {
  var y = btFile(); call(y, { type: 'lich' }); var a = dump(y), n0 = y.f.ds.getLastRow();
  [[{ cap: 'X' }, /Tên lớp/], [{ so: 'B' }, /Tên lớp/], [{ cogiao: 'Ms Ai' }, /SETTING/], [{ ngay: '' }, /Ngày/], [{ be: [] }, /Chưa chọn/], [{ be: [{ ten: 'LÊ MINH (Leo)', lop: LB, row: 4, n: 'x' }] }, /Học phí/], [{ be: [{ ten: 'AI ĐÓ', lop: LB, row: 4 }] }, /vừa thay đổi/]].forEach(function (c) { assert.match(btTao(y, c[0]).error, c[1]); });
  assert.equal(dump(y), a); assert.equal(y.f.ds.getLastRow(), n0); assert(!y.act.getSheetByName(y.g.BT_TAB));
  var r = btTao(y); assert(r.ok, r.error); var c = call(y, { type: 'center' }), l = c.lop.filter(function (x) { return x.id === BTI; })[0], h = c.hs.filter(function (x) { return x.lop === BTI; });
  assert.deepEqual([l.lich, l.tt, l.hs, l.no, l.gv], [BTN, 'NOT', 2, 1, 'Ms Lan']); assert.deepEqual(h.map(function (x) { return [x.ten, x.hp, x.phai, x.con]; }), [['TRẦN BẢO AN (Tom)', 1200000, 1200000, 1200000], ['LÊ MINH (Leo)', 0, 0, 0]]);
  assert.deepEqual(c.bt['TRẦN BẢO AN (Tom)|' + BTI], { n: 8, gia: 150000, tien: 1200000 }); assert.deepEqual(c.bt['LÊ MINH (Leo)|' + BTI], { n: null, gia: 150000, tien: null }); assert.equal(c.bt['(cả lớp)|' + BTI].ket, true);
  assert.equal(c.hs.filter(function (x) { return x.lop === LB; }).length, 2);   /* vẫn giữ lớp chính */
  assert.match(btTao(y).error, /đã có rồi/);
});
ok('lớp bổ trợ: nhập số buổi sau, tự gõ tiền, xoá trống, đổi lúc nhắc, thêm bé', function () {
  var y = btFile(); assert(btTao(y).ok); var id = { type: 'bt_phi', ten: 'LÊ MINH (Leo)', lop: BTI, row: 7 }, phi = function (o) { return call(y, Object.assign({}, id, o)); };
  var r = phi({ n: '6', gia: '150000', t: '' }); assert(r.ok, r.error); assert.equal(r.hs.con, 900000); assert.deepEqual(r.bt, { n: 6, gia: 150000, tien: 900000 }); r = phi({ n: '6', gia: '150000', t: '850000' }); assert.equal(r.hs.con, 850000); r = phi({ n: '', gia: '150000', t: '' }); assert.equal(r.hs.con, 0);
  assert.match(phi({ n: 'a' }).error, /chưa đúng/); assert.match(phi({ n: '1', gia: '1', gv: 'Văn phòng' }).error, /người sửa/); assert.match(phi({ lop: LB, row: 4, n: '1', gia: '1' }).error, /không ở lớp bổ trợ/);
  assert.match(y.post(Object.assign({}, id, { gv: 'Ms. Lan', pw: 'thu', n: '1' })).error, /không xem được/);
  r = call(y, { type: 'bt_nhac', id: BTI, nhac: 'ngay' }); assert(r.ok, r.error); assert.equal(call(y, { type: 'center' }).bt['(cả lớp)|' + BTI].ket, false);
  r = call(y, { type: 'bt_them', id: BTI, ngay: '2026-12-28', be: [{ ten: 'LÊ MINH (Leo)', lop: LB, row: 4 }] }); assert.match(r.error, /đã có trong lớp/);
  assert.equal(call(y, { type: 'thu_hp' }).ok, true);
});
ok('lớp bổ trợ: điểm danh có lớp, vắng không tạo phụ đạo, không lẫn với lớp chính cùng số', function () {
  var y = btFile(); assert(btTao(y).ok); y.setNow(Date.parse('2026-12-26T18:00:00+07:00')); delete y.cache.pdlich3; var m = y.g.pdLich_().m, k = y.g.fbKey_(BTN); assert(m[k], 'có trong lịch điểm danh'); assert.equal(m[k].lop, BTN);
  assert.equal(y.g.levelOfClass_(BTN), y.g.levelOfClass_('STARTERS B1'));
  assert.equal(y.g.dsLop_(BTI), BTN); assert(y.g.classList_(45).classes.some(function (c) { return c.lop === BTN && c.gv === 'Ms. Lan'; })); assert.deepEqual(y.g.lpThem_('Ms. Lan').filter(function (x) { return x.lop === 'STARTERS B1'; }), []); assert(!y.post({ type: 'lp_thay', gv: 'Ms. Lan', pw: 'thu' }).thay.some(function (x) { return /STARTERS B1$/.test(x.lop); }));
});
ok('lớp bổ trợ: hoàn tác thì gỡ khỏi lịch, học phí về 0; đã đóng tiền thì không hoàn tác', function () {
  var y = btFile(); assert(btTao(y).ok); var l = call(y, { type: 'lich' }).log[0]; var r = call(y, { type: 'lich_undo', id: l.id }); assert(r.ok, r.error);
  var c = call(y, { type: 'center' }); assert.equal(c.lop.filter(function (x) { return x.id === BTI; })[0].tt, 'HUỶ'); assert.equal(c.hs.filter(function (x) { return x.lop === BTI && x.con; }).length, 0); assert.equal(call(y, { type: 'lich' }).o.filter(function (x) { return /BỔ TRỢ STARTERS/.test(x.t); }).length, 0);
  y = btFile(); assert(btTao(y).ok); y.f.kt.getRange(9, 1, 1, 7).setValues([['26/12/2026', '', 'TRẦN BẢO AN (Tom)', BTI, '', 100000, 9]]); assert.match(call(y, { type: 'lich_undo', id: call(y, { type: 'lich' }).log[0].id }).error, /đã đóng tiền/);
});
/* ---------- ôn thi Cambridge ---------- */
function otFile() {   /* FLYERS A41: cô Lan chủ nhiệm (Tom, Leo); MOVERS B50: cô Trang (Tom khác). Cô Trâm hỗ trợ */
  var y = truong(), a = y.g.SpreadsheetApp.openById(y.g.SECRET_ID).getSheetByName('🔐 Tài khoản GV'); a.getRange(7, 1, 2, 2).setValues([['Ms. Trâm', 'thu'], ['Ms. Trang', 'thu']]);
  var t = y.lich.getSheetByName('THANG 12'), ghi = function (d, r, chu) { t.getRange(r + 1, 3 + 2 * Math.round((Date.parse(d) - Date.parse('2026-11-30')) / 864e5)).setValue(chu); };
  ghi('2026-12-22', 41, '2_FLYERS A41 [10]\nMS LAN'); ghi('2026-12-24', 41, '2_FLYERS A41 [11]\nMS LAN'); ghi('2026-12-23', 41, '1_MOVERS B50 [5]\nMS TRANG');
  /* bảng bài đã giao cần ngày giờ thật, không phải chữ hiển thị */
  y.g.giaoRows_ = function (sh) { var n = sh ? sh.getLastRow() - 1 : 0, o = []; for (var i = 0; i < n; i++) { var r = []; for (var c = 1; c <= 16; c++) { var v = sh.v[(i + 2) + ',' + c]; r.push(v == null ? '' : v); } o.push(r); } return o; };
  ['weekSheet_', 'upsert_', 'summary_', 'yearSummary_'].forEach(function (f) { y.g[f] = function () {}; });   /* tab tuần: ngoài phần này */
  y.g.Utilities.parseDate = function (s) { return new y.g.Date(Date.parse(s.replace(' ', 'T') + ':00+07:00')); };
  return y;
}
var TRAM = { gv: 'Ms. Trâm', pw: 'thu' }, TRANG = { gv: 'Ms. Trang', pw: 'thu' }, LANG = { gv: 'Ms. Lan', pw: 'thu' };
function otN(o) { return Object.assign({ cap: 'FLYERS', gv: 'Ms. Trâm', p: 'F3', tu: '2026-12-22', thu: [2, 5], gio: '17:30 - 19:00', thi: '2027-01-31', t1: '2027-01-08', t2: '2027-01-24', kn: [{ d: '', g: '08:30', n: 'Có mặt trước 30 phút' }, { d: '2027-01-31', g: '09:15' }, { d: '2027-01-30', g: '14:00' }], ghi: '', be: [{ n: 'Trần Bảo An', k: 'Tom', lop: 'FLYERS A41' }, { n: 'Lê Minh', k: 'Leo', lop: 'FLYERS A41', thi: '2027-02-07' }, { n: 'Trần Bảo An', k: 'Tom', lop: 'MOVERS B50' }] }, o); }
ok('ôn thi: chỉ Dashboard, Văn phòng tạo được; thiếu hoặc sai thì báo, không ghi', function () {
  var y = otFile(), S = y.g.SpreadsheetApp.openById(y.g.SECRET_ID), q = function (o, u) { return y.post(Object.assign({ type: 'ot_luu', nhom: otN(o) }, U, u)); };
  assert.match(q({}, TRAM).error, /Chỉ Dashboard/); assert(!q({}, { pw: 'sai' }).ok); assert(!y.post({ type: 'ot', gv: 'Ms. Lan', pw: 'sai' }).ok);
  [[{ cap: 'IELTS' }, /cấp độ/], [{ gv: 'Ms. Lạ' }, /hỗ trợ/], [{ gio: 'x' }, /ca học/], [{ thi: '' }, /ngày thi/], [{ thi: '2026-12-22' }, /sau ngày bắt đầu/], [{ thi: '2027-02-30' }, /ngày thi/], [{ be: [] }, /một bé/], [{ be: [{ n: 'Ai Đó', k: '', lop: 'FLYERS A41' }] }, /Không tìm thấy/], [{ kn: [{ d: '2026-12-01' }] }, /kĩ năng/]].forEach(function (c) { assert.match(q(c[0]).error, c[1]); });
  assert(!y.g.ddRows_(S.getSheetByName('🎓 Ôn thi Cambridge'), y.g.OT_HEAD).length); assert.deepEqual(call(y, { type: 'ot' }).nhom, []);
});
ok('ôn thi: ai thấy bé nào, ngày thi và timeline lên lịch ghi chú, tắt nhắc riêng từng người, lịch dạy giữ nguyên', function () {
  var y = otFile(), a = dump(y), r = call(y, { type: 'ot_luu', nhom: otN({ be: otN().be.slice(0, 2).concat([]) }) }); assert(r.ok, r.error); assert.equal(dump(y), a);
  var id = r.id, xem = function (u) { return y.post(Object.assign({ type: 'ot' }, u)); }, nt = function (u, o) { return y.post(Object.assign({ type: 'nt', ot: 1 }, u, o)).items.filter(function (e) { return e.c === 'ot'; }); };
  assert.deepEqual([r.nhom[0].kn[1].d, r.nhom[0].kn[2].d, r.nhom[0].be[0].gv, r.nhom[0].be[0].days], ['', '2027-01-30', 'Ms. Lan', 'T3 – T5']);
  assert.deepEqual([xem(TRAM).nhom[0].giao, xem(TRAM).nhom[0].sua, xem(LANG).nhom[0].giao, xem(LANG).nhom[0].be.length, xem(TRANG).nhom.length], [1, 0, 0, 2, 0]);
  var e = nt(U).map(function (x) { return x.d + ' ' + x.t; }).sort(); assert.deepEqual(e, ['2026-12-22 Bắt đầu ôn Flyers: Tom, Leo', '2027-01-08 Thi thử lần 1 · Flyers', '2027-01-24 Thi thử lần 2 · Flyers', '2027-01-29 Dặn dò ba mẹ, mai thi Flyers: Tom', '2027-01-30 Thi Flyers Speaking: Tom', '2027-01-31 Thi Flyers: Tom', '2027-02-06 Dặn dò ba mẹ, mai thi Flyers: Leo', '2027-02-07 Thi Flyers: Leo']);
  assert.equal(nt(LANG).length, 8); assert.equal(nt(TRANG).length, 0); assert.equal(nt(U, { ot: 0 }).length, 0);
  assert.deepEqual(nt(U).filter(function (x) { return x.t === 'Thi Flyers: Tom'; })[0].nd, ['Listening 08:30 · Có mặt trước 30 phút', 'Reading & Writing 09:15']);
  var t = nt(LANG).filter(function (x) { return x.t === 'Thi Flyers: Tom'; })[0], tat = function (ai, o) { return y.post(Object.assign({ type: 'nt_tat', ot: 1, ds: [{ id: t.id, ngay: t.d, k: 't' }] }, ai, o)); }, j = tat(LANG); assert(j.ok, j.error);
  assert.match(call(y, { type: 'nt_tat', ot: 1, ds: [{ id: t.id, ngay: t.d, k: 't' }] }).error, /chọn tên/); j = call(y, { type: 'nt_tat', ot: 1, ds: [{ id: t.id, ngay: t.d, k: 't' }], ten: ['VY'] }); assert(j.ok, j.error);
  assert.deepEqual(nt(LANG).filter(function (x) { return x.id === t.id; })[0].off, ['t2027-01-31']); assert.deepEqual(nt(TRAM).filter(function (x) { return x.id === t.id; })[0].off, []);
  r = call(y, { type: 'ot_luu', id: id, nhom: otN({ thi: '2027-02-14', t2: '', kn: [], be: otN().be.slice(0, 1) }) }); assert(r.ok, r.error); assert.equal(r.nhom.length, 1); assert.equal(nt(LANG).filter(function (x) { return x.t === 'Thi Flyers: Tom'; })[0].off.length, 0);
  assert.match(y.post(Object.assign({ type: 'ot_xoa', id: id }, TRAM)).error, /Chỉ Dashboard/); assert.equal(call(y, { type: 'ot_xoa', id: id }).nhom.length, 0); assert.equal(nt(U).length, 0); assert.match(call(y, { type: 'ot_luu', id: id, nhom: otN() }).error, /không còn nữa/);
});
ok('ôn thi: chưa xếp lịch, chưa chọn cô vẫn lưu được, ngày thi vẫn lên lịch ghi chú', function () {
  var y = otFile(), r = call(y, { type: 'ot_luu', nhom: otN({ gv: '', thu: [], gio: '', t1: '', t2: '', kn: [], be: otN().be.slice(0, 1) }) }), nt = function (u) { return y.post(Object.assign({ type: 'nt', ot: 1 }, u)).items.filter(function (e) { return e.c === 'ot'; }).map(function (x) { return x.d + ' ' + x.t; }); };
  assert(r.ok, r.error); assert.deepEqual([r.nhom[0].gv, r.nhom[0].gio, r.nhom[0].thu.length], ['', '', 0]); assert.deepEqual(nt(U), ['2027-01-30 Dặn dò ba mẹ, mai thi Flyers: Tom', '2027-01-31 Thi Flyers: Tom']); assert.equal(nt(LANG).length, 2); assert.equal(nt(TRAM).length, 0);
  r = call(y, { type: 'ot_luu', id: r.id, nhom: otN({ gv: '', be: otN().be.slice(0, 1) }) }); assert(r.ok, r.error); assert(nt(U).some(function (t) { return /Bắt đầu ôn/.test(t); }));
});
ok('ôn thi: cô hỗ trợ giao bài, bé nộp thì hiện ở nhóm, cô chủ nhiệm được báo, chỉ thấy bé lớp mình', function () {
  var y = otFile(), P = y.g.SITE_URL + 'cambridge/flyers/#/t/p1/p/L1', be = otN().be.slice(1).map(function (b) { return Object.assign({}, b, { thi: '' }); }); be[1] = { n: 'Trần Bảo An', k: 'Tom', lop: 'MOVERS B50' };
  var id = call(y, { type: 'ot_luu', nhom: otN({ be: be }) }).id, giao = function (u, o) { return y.post(Object.assign({ type: 'assign', ot: id, items: [{ t: 'Flyers · Practice 1 · Listening Part 1', u: P }], due: '2026-12-28' }, u, o)); };
  assert.match(giao(LANG).error, /không giao bài/); assert.match(giao(TRAM, { items: [{ t: 'x', u: 'https://example.com/cambridge/' }] }).error, /Chưa có bài/);
  var r = giao(TRAM); assert(r.ok, r.error); assert.deepEqual([r.n, r.added, r.lop.map(function (l) { return l.lop + '|' + l.gv + '|' + l.be; })], [2, 2, ['FLYERS A41|Ms. Lan|Leo', 'MOVERS B50|Ms. Trang|Tom']]);
  r = giao(TRAM); assert.deepEqual([r.added, r.again], [0, 2]);
  var nop = y.post({ name: 'Lê Minh', nick: 'Leo', cls: 'FLYERS A41 · T3 – T5', gv: 'Ms. Lan', task: 'Listening Part 1', part: 'x', first: 4, latest: 4, total: 5, url: P.replace('#', '?b=abc#'), id: 'z1' }); assert(nop.ok, nop.error);
  var k = y.post(Object.assign({ type: 'ot' }, TRAM)).nhom[0].kq; assert.equal(k.length, 1); assert.deepEqual(k[0].s.map(function (s) { return [s[0], !!s[1], s[2], s[3]]; }), [['Lê Minh', true, 4, 5], ['Trần Bảo An', false, '', '']]);
  k = y.post(Object.assign({ type: 'ot' }, LANG)).nhom[0]; assert.deepEqual([k.si, k.be.length, k.kq[0].s.length], [2, 1, 1]); assert.equal(y.post(Object.assign({ type: 'ot', nhe: 1 }, TRAM)).nhom[0].kq.length, 0);
  var bao = function (u) { return y.post(Object.assign({ type: 'alerts' }, u)).items.map(function (x) { return [x.lop, x.ot, x.s.map(function (s) { return s[0] + (s[1] ? ' ' + s[2] + '/' + s[3] : ''); }).join()].join('|'); }).sort(); };
  assert.deepEqual(bao(LANG), ['FLYERS A41|Ms. Trâm|Leo 4/5']); assert.deepEqual(bao(TRANG), ['MOVERS B50|Ms. Trâm|Tom']); assert.equal(bao(TRAM).length, 2); assert.equal(bao(U).length, 2);
  /* đổi tên bé: nhóm và kết quả đi theo tên mới */
  r = call(y, { type: 'hs_edit', ten: 'LÊ MINH (Leo)', lop: LB, row: 4, moi: { ten: 'Lê Minh Khôi', nick: 'Leo' } }); assert(r.ok && !r.note, r.error || r.note); k = call(y, { type: 'ot' }).nhom[0]; assert.equal(k.be[0].n, 'Lê Minh Khôi'); assert(k.kq[0].s.some(function (s) { return s[0] === 'Lê Minh Khôi' && s[1]; }));
});
ok('nhắc trước khi giao: bé nào đã làm bài, được bao nhiêu %, lớp mình mới xem được', function () {
  var y = otFile(), S = y.g.SITE_URL, D = S + 'kids/flyers-a/day1-2/', T = S + 'cambridge/flyers/#/t/p1', C = y.g.C, G2 = y.g.G, t0 = new Date('2026-12-20T10:00:00+07:00');
  var dong = function (n, k, lop, u, sec, f, l, t) { var r = []; r[C.name] = n; r[C.nick] = k; r[C.cls] = lop; r[C.date] = t0; r[C.task] = 'x'; r[C.sec] = sec; r[C.first] = f; r[C.last] = l; r[C.total] = t; r[C.url] = u; return r; };
  var bai = [dong('Lê Minh', 'Leo', 'FLYERS A41 · T3 – T5', D + 'bai-1/?b=1', 'Bài 1 · Lần 1', 4, 8, 10), dong('Lê Minh', 'Leo', 'FLYERS A41', D + 'bai-2/', 'Bài 2', 6, 6, 10), dong('Bảo An', '', 'FLYERS A41', D + 'bai-1/', 'Bài 1', 5, 5, 10),
    dong('Trần Bảo An', 'Tom', 'STARTERS A1', S + 'kids/flyers-a/day3-4/bai-1/', 'Bài 1', 9, 9, 10), dong('Lê Minh', 'Leo', 'FLYERS A41', S + 'kids/flyers-a/day10-11/bai-1/', 'Đã làm 0/5', '', '', 0)];
  var thi = [dong('Lê Minh', 'Leo', 'FLYERS A41', T.replace('#', '?b=2#') + '/full/RW', 'R&W', 20, 20, 40)], giao = [];
  y.g.weekRows_ = function (b) { return b ? thi : bai; }; y.g.examBook_ = function () { return { getSheetByName: function () { return {}; } }; }; y.g.giaoRows_ = function () { return giao; };
  var gr = function (n, k, u, xong, l) { var r = []; r[G2.at] = t0; r[G2.cls] = 'FLYERS A41'; r[G2.name] = n; r[G2.nick] = k; r[G2.done] = xong ? t0 : ''; r[G2.first] = r[G2.last] = l; r[G2.total] = xong ? 10 : ''; r[G2.url] = u; return r; };
  var hoi = function (u, o) { return y.post(Object.assign({ type: 'bai_kq', lop: 'FLYERS A41' }, u, o)); }, gon = function (r) { assert(r.ok, r.error); return r.kq.map(function (m) { return Object.keys(m).map(function (i) { return i.split('|')[1] + ' ' + m[i].slice(0, 3).join('/') + (m[i][4] ? ' cho' : ''); }).sort().join(', '); }); };
  assert.deepEqual(gon(hoi(LANG, { items: [D, D + 'bai-2/', S + 'kids/flyers-a/day3-4/', S + 'kids/flyers-a/day1/', S + 'kids/flyers-a/day10-11/'] })), ['Leo 50/70/2, Tom 50/50/1', 'Leo 60/60/1', 'Tom 90/90/1', '', '']);
  giao = [gr('Trần Bảo An', 'Tom', T + '/p/R2', 0, ''), gr('Trần Bảo An', 'Tom', T + '/p/L1', 1, 8), gr('Lê Minh', 'Leo', T + '/full/RW', 1, 5)];
  assert.deepEqual(gon(hoi(U, { items: [T + '/p/R2', T + '/full/RW', T + '/p/L1', T + '/full/L'] })), ['Leo 50/50/1, Tom //0 cho', 'Leo 50/50/1', 'Tom 80/80/1', 'Tom 80/80/1']);
  assert.match(hoi(TRANG, { items: [D] }).error, /không phải lớp của cô/); assert.equal(hoi({ gv: 'Ms. Lan', pw: 'sai' }, { items: [D] }).ok, false);
  var r = hoi(TRANG, { lop: 'IELTS', extra: ['Minh'], items: [T + '/full/RW'] }); assert.deepEqual([r.be.length, Object.keys(r.kq[0]).length], [1, 0]);
  var id = call(y, { type: 'ot_luu', nhom: otN() }).id; assert.match(gon(hoi(TRAM, { lop: '', ot: id, items: [T + '/full/RW'] }))[0], /Leo 50/); assert.equal(hoi(LANG, { lop: '', ot: id, items: [T] }).ok, false);
});
ok('English Club: tạo, ba mẹ đăng ký, giáo viên chỉ sửa buổi của mình, bé chọn tên và xem điểm', function () {
  var y = file('2026-12-26T09:00:00+07:00'), LB = '2025_FLYERS-30-Ms Lan-A41', LA = '2025_STARTERS-24-Ms Lan-A93';
  G.dshs(y, [[LB, 'Ms Lan', 3500000, 0, 'NOT'], [LA, 'Ms Lan', 1, 0, 'NOT']], [['LÊ MINH (Leo)', '2016', 'Ba Minh', '0900 000 002', LB], ['TRẦN BẢO AN (Tom)', '2016', 'Mẹ An', '0900 000 003', LA]], []);
  var ph = function (o) { return y.post(o); }, moi = { type: 'ec_luu', d: '2026-12-26', tu: '15:30', den: '16:30', co: 'Ms. Giang', cd: 'Từ vựng Tết', dp: 'Áo Club', bt: 'https://x.test/english-club/movers-tet/' };
  assert.match(call(y, Object.assign({}, moi, { den: '15:00' })).error, /Giờ kết thúc/); assert.match(call(y, Object.assign({}, moi, { co: 'Ai đó' })).error, /chọn giáo viên/); assert.equal(call(y, { type: 'ec' }).items.length, 0);
  var tom = ph({ type: 'ph_tim', q: 'tom' }).be[0], leo = ph({ type: 'ph_tim', q: 'leo' }).be[0], o = call(y, Object.assign({ hs: [{ id: tom.id }, { id: 'bịa' }] }, moi)); assert(o.ok, o.error); assert.equal(o.items[0].hs.length, 1); var id = o.moi;
  /* trang ba mẹ: không có danh sách bé */
  var b = ph({ type: 'ec_buoi', id: id }); assert.deepEqual(Object.keys(b).sort(), ['cap', 'cd', 'd', 'den', 'dp', 'gv', 'mo', 'ok', 'tu']); assert.equal(b.mo, 1);
  assert.equal(ph({ type: 'ec_dk', id: id, be: 'bịa' }).ok, false); assert.equal(ph({ type: 'ec_buoi', id: '' }).ok, false);
  assert.equal(ph({ type: 'ec_dk', id: id, be: leo.id }).da, 0); assert.equal(ph({ type: 'ec_dk', id: id, be: leo.id }).da, 1);
  /* cô lưu khi chưa thấy Leo vừa đăng ký: vẫn giữ Leo; đã thấy mà bỏ ra thì mất */
  o = call(y, Object.assign({}, moi, { id: id, cu: [tom.id], hs: [{ id: tom.id, co: 1 }] })); assert.deepEqual(Array.from(o.items[0].hs).map(function (h) { return h.k + h.co + h.dk; }), ['Tom10', 'Leo01']);
  y.pw('Ms. Giang', 'g'); y.pw('Ms. Lan', 'l'); var gi = function (a) { return y.post(Object.assign({ gv: 'Ms. Giang', pw: 'g' }, a)); }, lan = function (a) { return y.post(Object.assign({ gv: 'Ms. Lan', pw: 'l' }, a)); };
  assert.equal(gi({ type: 'ec' }).items.length, 1); assert.equal(lan({ type: 'ec' }).items.length, 0); assert.equal(lan(Object.assign({}, moi, { id: id })).ok, false); assert.equal(lan({ type: 'ec_kq', id: id }).ok, false); assert.equal(gi(Object.assign({}, moi)).ok, false); assert.equal(gi({ type: 'ec_xoa', id: id }).ok, false); assert.equal(y.post({ type: 'ec', gv: 'Ms. Giang', pw: 'sai' }).ok, false);
  o = gi(Object.assign({}, moi, { id: id, d: '2027-01-01', co: 'Ms. Lan', tl: '- Dòng 1\nDòng 2' })); assert.equal(o.items[0].d, '2026-12-26'); assert.equal(o.items[0].tl, '- Dòng 1\nDòng 2'); assert.equal(o.items[0].hs.length, 2);
  assert.deepEqual(Array.from(y.g.rosterOf_('ENGLISH CLUB')).map(function (x) { return x[2]; }), ['Tom', 'Leo']);
  var bai = function (u, b) { var r = []; r[y.g.C.name] = 'Lê Minh'; r[y.g.C.nick] = 'Leo'; r[y.g.C.cls] = 'ENGLISH CLUB'; r[y.g.C.sec] = 'Bài 1'; r[y.g.C.last] = b; r[y.g.C.total] = 15; r[y.g.C.url] = 'https://x.test/english-club/' + u; return r; };
  y.g.weekRows_ = function () { return [bai('movers-tet/bai-1/?b=1', 14), bai('noel/bai-1/', 1)]; };
  var kq = gi({ type: 'ec_kq', id: id }).kq; assert.equal(kq.length, 1); assert.equal(kq[0].t, 'Lê Minh'); assert.equal(kq[0].bai.length, 1); assert.equal(kq[0].bai[0].b, 14);
  y.setNow('2026-12-26T16:31:00+07:00'); assert.equal(ph({ type: 'ec_buoi', id: id }).mo, 0); assert.match(ph({ type: 'ec_dk', id: id, be: tom.id }).error, /đã kết thúc/);
  assert.equal(call(y, { type: 'ec_xoa', id: id }).items.length, 0); assert.equal(ph({ type: 'ec_buoi', id: id }).ok, false); assert.equal(y.g.rosterOf_('ENGLISH CLUB').length, 0);
});
ok('tài khoản riêng Văn phòng: tạo, đăng nhập, ghi đúng tên, khoá, đặt lại mật khẩu, chỉ Tổng quản lý', function () {
  var y = truong(), S = y.g.SpreadsheetApp.openById(y.g.DSHS_ID), st = S.getSheetByName('SETTING'), ten = function () { return JSON.parse(y.g.doGet({ parameter: { tk: '1' } }).t); };
  if (!st) { G.dshs(y, [['2025_MOVERS-30-MsLan', 'Ms Lan', 2000000, 0, 'NOT']], [['TRAN VAN AN (Tom)', '2017', 'Ba An', '0900000001', '2025_MOVERS-30-MsLan']]); st = S.getSheetByName('SETTING'); }
  st.getRange(2, 10).setValue('Ms Hoài'); st.getRange(3, 10).setValue('QUỲNH');
  var tao = function (o) { return call(y, Object.assign({ type: 'tk_luu' }, o)); };
  assert.match(y.post({ type: 'tk_ds', gv: 'Văn phòng', pw: 'thu' }).error, /Chỉ tài khoản Tổng/); assert.match(y.post({ type: 'tk_luu', gv: 'Ms. Lan', pw: 'thu', ten: 'a', vp: 'QUỲNH', nhom: 'vp', mk: 'abcdef1' }).error, /Chỉ tài khoản Tổng/);
  assert.match(call(y, { type: 'tk_chung', mo: 0 }).error, /Tạo ít nhất/);
  assert.match(tao({ ten: 'Ai', vp: 'AI ĐÓ', nhom: 'vp', mk: 'abcdef1' }).error, /chưa có trong danh sách/); assert.match(tao({ ten: 'Ms. Hoai', vp: 'Ms Hoài', nhom: 'vp', mk: '1234' }).error, /5 đến 29/); assert.match(tao({ ten: 'Ms. Hoai', vp: 'Ms Hoài', nhom: 'admin', mk: 'hoai2026' }).error, /nhóm quyền/);
  assert(tao({ ten: 'Ms. Hoai', vp: 'Ms Hoài', nhom: 'vp', mk: 'hoai2026' }).ok); var r = tao({ ten: 'Truc Quynh TA', vp: 'QUỲNH', nhom: 'ta', mk: 'quynh2026' }); assert.equal(r.ds.length, 2); assert.match(tao({ ten: 'X', vp: 'QUỲNH', nhom: 'ta', mk: 'quynh2026' }).error, /đã có tài khoản/);
  var hoai = r.ds[0].id, quynh = r.ds[1].id, H = { gv: hoai, pw: 'hoai2026' }, Q = { gv: quynh, pw: 'quynh2026' }, p = function (U, o) { return y.post(Object.assign({}, U, o)); };
  assert.equal(JSON.stringify(r).indexOf('hoai2026'), -1);
  assert.deepEqual(ten().ds, [{ id: hoai, ten: 'Ms. Hoai' }, { id: quynh, ten: 'Truc Quynh TA' }]);
  assert.equal(p(H, { type: 'login' }).tk.nhom, 'vp'); assert.equal(p(Q, { type: 'login' }).tk.ten, 'Truc Quynh TA'); assert.match(p({ gv: hoai, pw: 'sai' }, { type: 'login' }).error, /^Sai tên/); assert.match(p({ gv: hoai }, { type: 'center' }).error, /^Sai tên/); assert.match(p({ gv: hoai, pw: 'quynh2026' }, { type: 'login' }).error, /^Sai tên/);
  /* nhân viên văn phòng: đủ quyền Văn phòng, không quyền Tổng, tên người sửa lấy từ tài khoản dù web gửi tên khác */
  var c = p(H, { type: 'center' }); assert(c.ok, c.error); assert.equal(c.role, 'office'); assert(c.hs.length); assert.match(p(H, { type: 'tk_ds' }).error, /Chỉ tài khoản Tổng/); assert.match(p(H, { type: 'login', xem: 'Ms. Lan' }).error, /Chỉ tài khoản Tổng/);
  y.g.TK_ = null; y.g.tkMo_(Object.assign({ type: 'hs_edit', ns: 'QUỲNH', nsTen: 'Quynh' }, H)); assert.equal(y.g.TK_.ten, 'Ms. Hoai');
  var d = Object.assign({ type: 'hs_edit', ns: 'QUỲNH', nsTen: 'Quynh' }, H); y.g.tkMo_(d); assert.equal(JSON.stringify(y.g.nguoiSua_(d, S)), '{"ten":"Ms. Hoai"}');
  assert.match(y.post({ type: 'center', gv: 'Văn phòng' }).error, /^Sai tên/);   /* lượt gọi sau không dùng nhờ được phiên trước */
  /* trợ giảng: không thấy tiền, học sinh; mọi lệnh ngoài danh sách đều bị chặn ở máy chủ */
  ['center', 'chi', 'chi_save', 'thu_save', 'thu_be', 'thu_hp', 'hs_card', 'hs_pay', 'hs_move', 'hs_off', 'hs_new', 'hs_edit', 'hs_fee', 'hs_mode', 'hs_up', 'phieu', 'phieu_luu', 'luong', 'luongVp', 'luong_luu', 'lich_save', 'lich_undo', 'lich_gv', 'vp_save', 'vc_chot', 'pnx_confirm', 'pnx_thieu', 'pt_cham', 'vd_luu', 'vd_xoa', 'lop_end', 'lop_up', 'bt_phi', 'gy_nhan', 'ot_luu', 'ot_xoa', 'ec_luu', 'phu', 'bc', 'tk_ds', 'tk_luu', 'tk_chung', 'lenh_moi'].forEach(function (t) { var j = p(Q, { type: t }); assert.equal(j.ok, false, t); assert.equal(j.quyen, 1, t); });
  var l = p(Q, { type: 'lich' }); assert(l.ok, l.error); assert.equal(l.xem, 1); assert.equal(l.log.length, 0); assert.equal(p(H, { type: 'lich' }).xem, undefined);
  var a = p(Q, { type: 'alerts' }); assert(a.ok, a.error); assert.deepEqual(a.gy, { y: [], g: [] }); assert.match(p(Q, { type: 'vc_luu', ten: 'VY' }).error, /ca của mình/);
  /* đổi mật khẩu, đặt lại, khoá */
  assert.match(p(H, { type: 'pw_change', moi: 'có dấu' }).error, /6 to 30/); assert(p(H, { type: 'pw_change', moi: 'moi12345' }).ok); assert.match(p(H, { type: 'login' }).error, /^Sai tên/); H.pw = 'moi12345'; assert(p(H, { type: 'login' }).ok);
  assert(call(y, { type: 'tk_luu', id: quynh, mk: 'datlai99' }).ok); assert.match(p(Q, { type: 'login' }).error, /^Sai tên/); Q.pw = 'datlai99'; assert(p(Q, { type: 'login' }).ok);
  assert(call(y, { type: 'tk_luu', id: quynh, khoa: 1 }).ok); assert.match(p(Q, { type: 'login' }).error, /đã khoá/); assert.match(p(Q, { type: 'lich' }).error, /đã khoá/); assert.equal(ten().ds.length, 1); assert(call(y, { type: 'tk_luu', id: quynh, khoa: 0 }).ok); assert(p(Q, { type: 'login' }).ok);
  /* xem mật khẩu, tài khoản giáo viên: chỉ Tổng; danh sách không kèm mật khẩu */
  var L = call(y, { type: 'tk_ds' }), kin = JSON.stringify(L); assert.equal(kin.indexOf('datlai99') + kin.indexOf('"thu"'), -2); assert.equal(L.gv.filter(function (g) { return g.ten === 'Ms. Lan'; })[0].co, 1); assert.equal(L.gv.filter(function (g) { return g.ten === 'Ms. Trang'; })[0].co, 0); assert(!L.gv.some(function (g) { return /Tổng|Doanh thu|Văn phòng/.test(g.ten); }));
  assert.equal(call(y, { type: 'tk_mk', id: quynh }).mk, 'datlai99'); assert.equal(call(y, { type: 'tk_mk', gv2: 'Ms. Lan' }).mk, 'thu'); assert.equal(call(y, { type: 'tk_mk', chung: 1 }).mk, 'thu'); ['Tổng', 'Doanh thu'].forEach(function (t) { assert.equal(call(y, { type: 'tk_mk', gv2: t }).ok, false); assert.match(call(y, { type: 'tk_gv', gv2: t, mk: 'abcdef1' }).error, /Không thấy/); });
  [H, Q, { gv: 'Văn phòng', pw: 'thu' }, { gv: 'Ms. Lan', pw: 'thu' }].forEach(function (U) { ['tk_mk', 'tk_gv'].forEach(function (t) { var j = p(U, { type: t, gv2: 'Ms. Lan', mk: 'abcdef1' }); assert.equal(j.ok, false); assert.equal(j.mk, undefined); }); });
  assert(call(y, { type: 'tk_gv', gv2: 'Ms. Lan', mk: 'lan2026' }).ok); assert.match(y.post({ type: 'login', gv: 'Ms. Lan', pw: 'thu' }).error, /^Sai tên/); assert(y.post({ type: 'login', gv: 'Ms. Lan', pw: 'lan2026' }).ok); assert(call(y, { type: 'tk_gv', gv2: 'Ms. Trang', mk: 'trang2026' }).ok); assert(y.post({ type: 'login', gv: 'Ms. Trang', pw: 'trang2026' }).ok); assert(call(y, { type: 'login' }).ok);
  /* nhật ký thao tác: tên theo tài khoản, chỉ Tổng xem, lệnh sai hoặc chỉ đọc không ghi, không lộ mật khẩu và nội dung ghi chú */
  var nk = function () { var j = call(y, { type: 'nk_ds' }); assert(j.ok, j.error); return j.nk; }, moi = function (f) { var a = nk().length; f(); var b = nk(); return b.slice(0, b.length - a); }, HM = Object.assign({}, H);
  assert(nk().some(function (r) { return r[1] === 'Ms. Hoai' && r[3] === 'Đăng nhập'; })); assert(nk().some(function (r) { return r[1] === 'Admin' && r[3] === 'Đặt lại mật khẩu giáo viên' && r[4] === 'Ms. Lan'; })); assert(!/hoai2026|datlai99|lan2026|trang2026/.test(JSON.stringify(nk())));
  [H, Q, { gv: 'Văn phòng', pw: 'thu' }, { gv: 'Ms. Lan', pw: 'lan2026' }].forEach(function (U) { assert.equal(p(U, { type: 'nk_ds' }).ok, false); });
  var be = p(H, { type: 'center' }).hs[0], L1 = moi(function () { var j = p(H, { type: 'hs_nhac', ten: be.ten, lop: be.lop, ns: 'QUỲNH', nsTen: 'Quynh' }); assert(j.ok, j.error); }); assert.equal(L1.length, 1); assert.equal(L1[0][1], 'Ms. Hoai'); assert.equal(L1[0][2], 'Nhân viên văn phòng'); assert(L1[0][4].indexOf(be.ten) === 0);
  assert.equal(moi(function () { p(H, { type: 'center' }); p(Q, { type: 'hs_nhac', ten: be.ten, lop: be.lop }); p({ gv: hoai, pw: 'sai' }, { type: 'hs_nhac', ten: 'a', lop: 'b' }); y.post({ type: 'ec_dk', gv: 'Ms. Hoai' }); y.post({ type: 'hs_nhac', gv: 'Ms. Hoai', ten: 'a', lop: 'b' }); p(H, { type: 'login' }); }).length, 0);
  var ng = moi(function () { var j = p(H, { type: 'nt_luu', id: '', t: 'BIMAT', d: '2026-12-28', rep: '0', pre: 0, to: [] }); assert(j.ok, j.error); }); assert.equal(ng.length, 1); assert.equal(ng[0][1], 'Ms. Hoai'); assert(!/BIMAT/.test(JSON.stringify(ng)));
  /* mật khẩu đầu tiên từ 5 chữ, tự đổi được */
  st.getRange(5, 10).setValue('VY'); var vy = tao({ ten: 'Tuong Vy TA', vp: 'VY', nhom: 'ta', mk: 'abc12' }); assert(vy.ok, vy.error); var V = { gv: vy.ds.filter(function (x) { return x.vp === 'VY'; })[0].id, pw: 'abc12' }; assert(p(V, { type: 'login' }).ok); assert(p(V, { type: 'pw_change', moi: 'vyrieng1' }).ok); assert(!p(V, { type: 'login' }).ok); V.pw = 'vyrieng1'; assert(p(V, { type: 'login' }).ok);
  /* quản lý: vào như Tổng nhưng nhật ký ghi tên riêng; khoá được tài khoản Tổng, không tự khoá mình */
  st.getRange(4, 10).setValue('GIANG'); assert(tao({ ten: 'Ms. Giang', vp: 'GIANG', nhom: 'ad', mk: 'giang2026' }).ok); var gg = ten().ds.filter(function (x) { return x.ad; }); assert.equal(gg.length, 1); var A = { gv: gg[0].id, pw: 'giang2026' };
  var la = p(A, { type: 'login' }); assert(la.ok); assert.equal(la.gv, 'Tổng'); assert.equal(la.tk.nhom, 'ad'); assert.equal(p(A, { type: 'center' }).role, 'admin'); assert(p(A, { type: 'nk_ds' }).ok); assert(p(A, { type: 'tk_ds' }).ok); assert(p(A, { type: 'login', xem: 'Ms. Lan' }).ok); assert.equal(p(A, { type: 'login', xem: 'Ms. Lan' }).gv, 'Ms. Lan');
  var La = moi(function () { var j = p(A, { type: 'hs_nhac', ten: be.ten, lop: be.lop }); assert(j.ok, j.error); }); assert.equal(La[0][1], 'Ms. Giang'); assert.equal(La[0][2], 'Quản lý');
  var dA = Object.assign({ type: 'hs_edit' }, A); y.g.tkMo_(dA); assert.equal(y.g.nguoiSua_(dA, S).ten, 'Ms. Giang'); y.g.TK_ = null; assert.equal(y.g.nguoiSua_({ gv: 'Tổng' }, S).ten, 'Tổng');
  assert.match(call(y, { type: 'tk_chung', tong: 1, mo: 0 }).error, /không khoá được/); assert.match(p(A, { type: 'tk_chung', tong: 1, mo: 0 }).error, /không khoá được/); assert.match(p(A, { type: 'center', pin: 'thu' }).error, /Admin/); assert.equal(p(A, { type: 'center' }).fin, false); assert.equal(call(y, { type: 'center', dt: 1 }).fin, true); assert.match(p(A, { type: 'tk_luu', id: A.gv, khoa: 1 }).error, /tự khoá/); assert.match(p(A, { type: 'tk_luu', id: A.gv, nhom: 'vp' }).error, /tự khoá/);
  assert(call(y, { type: 'tk_luu', id: A.gv, khoa: 1 }).ok); assert.equal(p(A, { type: 'login' }).khoa, 1);
  /* khoá tài khoản dùng chung: không vào được nữa, mật khẩu in vẫn dùng được */
  assert(y.post({ type: 'login', gv: 'Văn phòng', pw: 'thu' }).ok); assert(call(y, { type: 'tk_chung', mo: 0 }).ok); assert.match(y.post({ type: 'login', gv: 'Văn phòng', pw: 'thu' }).error, /dùng chung đã khoá/); assert.equal(ten().chung, false);
  assert(y.post({ type: 'in_mk', pw: 'thu' }).ok); assert.match(y.post({ type: 'in_mk', pw: 'x' }).error, /^Sai/); assert.match(call(y, { type: 'tk_luu', id: hoai, khoa: 1 }).error, /ít nhất một nhân viên/); assert.match(call(y, { type: 'tk_luu', id: hoai, nhom: 'ta' }).error, /ít nhất một nhân viên/);
  assert(call(y, { type: 'login' }).ok); assert(p(H, { type: 'center' }).ok); assert(call(y, { type: 'tk_chung', mo: 1 }).ok); assert(y.post({ type: 'login', gv: 'Văn phòng', pw: 'thu' }).ok);
});
ok('xác nhận lên cấp: lớp còn 2 buổi hiện cho đúng giáo viên, gửi đủ mới nhận, văn phòng nhắc, chuyển lớp xong thì hết', function () {
  var y = file('2026-12-28T09:00:00+07:00'), lop = 'MOVERS A97'; y.lich.getSheetByName('THANG 12').getRange(49, 3 + 28 * 2).setValue('3_MOVERS A97 [28]\nMS LAN');
  y.lich.getSheetByName('THANG 12').getRange(50, 3 + 28 * 2).setValue('3_MOVERS A98 [27]\nMS LAN'); y.lich.getSheetByName('THANG 12').getRange(51, 3 + 28 * 2).setValue('3_STARTERS B97 [22]\nMS TRANG');
  G.dshs(y, [['2025_MOVERS-30-Ms Lan-A97', 'Ms Lan', 1, 1, 'NOT'], ['2025_MOVERS-30-Ms Lan-A98', 'Ms Lan', 1, 1, 'NOT'], ['2025_STARTERS-24-Ms Trang-B97', 'Ms Trang', 1, 1, 'NOT']],
    [['Nguyễn An Bình (Bin)', 2016, 'a', '1', '2025_MOVERS-30-Ms Lan-A97'], ['Trần Thu Hà (Luna)', 2016, 'b', '2', '2025_MOVERS-30-Ms Lan-A97'], ['Lê Văn Tí (Ken)', 2016, 'c', '3', '2025_MOVERS-30-Ms Lan-A98'], ['Đỗ Thị Na (Na)', 2016, 'd', '4', '2025_STARTERS-24-Ms Trang-B97']]);
  var dd = y.g.ddTab_(y.g.DD_TAB, y.g.DD_HEAD, true); y.g.ddAdd_(dd, [['2026-12-21', lop, '26', 'Ms. Lan', 'Nguyễn An Bình', 'Bin', 'Có mặt', '', ''], ['2026-12-24', lop, '27', 'Ms. Lan', 'Nguyễn An Bình', 'Bin', 'Vắng', '', ''], ['2026-01-24', lop, '27', 'Ms. Lan', 'Nguyễn An Bình', 'Bin', 'Vắng', '', '']]);
  var gv = function (o) { return y.post(Object.assign({ gv: 'Ms. Lan', pw: 'thu' }, o)); }, vp = function (o) { return y.post(Object.assign({ gv: 'Văn phòng', pw: 'thu' }, o)); }, r = gv({ type: 'xl' }); assert(r.ok, r.error);
  assert.deepEqual(r.xl.map(function (c) { return c.lop; }), [lop]); var c = r.xl[0]; assert.deepEqual([c.buoi, c.tong, c.tiep, c.gui, c.hs.length], [28, 30, 'MOVERS B97', '', 2]); assert.deepEqual([c.hs[0].k, c.hs[0].di, c.hs[0].vang, c.hs[0].o], ['Bin', 1, 1, null]);
  assert.deepEqual(vp({ type: 'xl' }).xl.map(function (c) { return c.lop; }).sort(), [lop, 'STARTERS B97']); assert(!gv({ type: 'xl', pw: 'sai' }).ok);
  var hs = c.hs.map(function (h, i) { return { t: h.t, k: h.k, o: i ? null : 0, nt: '' }; });
  assert.match(gv({ type: 'xl_luu', lop: lop, hs: hs, gui: 1 }).error, /Chưa chọn.*Luna/); r = gv({ type: 'xl_luu', lop: lop, hs: hs }); assert(r.ok, r.error); assert.deepEqual([r.xl[0].gui, r.xl[0].hs[0].o, r.xl[0].hs[1].o], ['', 0, null]);
  assert(!gv({ type: 'xl_nhac', lop: lop }).ok); r = vp({ type: 'xl_nhac', lop: lop }); assert(r.ok, r.error); assert.equal(gv({ type: 'xl' }).xl[0].nhac, '2026-12-28 09:00'); assert.equal(gv({ type: 'xl' }).xl[0].hs[0].o, 0);
  hs[1].o = 2; assert.match(gv({ type: 'xl_luu', lop: lop, hs: hs, gui: 1 }).error, /Luna cần ghi chú/); hs[1].nt = '=Cần ôn "từ vựng"'; r = gv({ type: 'xl_luu', lop: lop, hs: hs, gui: 1 }); assert(r.ok, r.error); assert.equal(r.xl[0].gui, '2026-12-28 09:00'); assert.match(r.xl[0].hs[1].nt, /từ vựng/);
  assert(gv({ type: 'xl_luu', lop: lop, hs: [] }).ok); assert.equal(gv({ type: 'xl' }).xl[0].hs[1].o, 2); assert.match(vp({ type: 'xl_nhac', lop: lop }).error, /đã gửi/); assert(!gv({ type: 'xl_luu', lop: 'STARTERS B97', hs: hs, gui: 1 }).ok); assert(!vp({ type: 'xl_luu', lop: lop, hs: hs, gui: 1 }).ok);
  assert(call(y, { type: 'xl', xem: 'Ms. Lan' }).ok); assert(!call(y, { type: 'xl_luu', xem: 'Ms. Lan', lop: lop, hs: hs, gui: 1 }).ok); assert.equal(y.act.getSheetByName('⬆️ Xác nhận lên cấp').getLastRow(), 2);
  /* bé đã sang lớp khác: lớp hết trong danh sách; tên lớp dùng lại sau vài tháng: không lấy kết quả cũ */
  delete y.cache.roster2; delete y.cache.xldue; var ds = y.g.SpreadsheetApp.openById(y.g.DSHS_ID).getSheetByName('DS HS'); ds.getRange(2, 8).setValue('2025_MOVERS-30-Ms Lan-A98'); ds.getRange(3, 8).setValue('2025_MOVERS-30-Ms Lan-A98'); assert.deepEqual(gv({ type: 'xl' }).xl, []);
  var D = y.g.xlDong_(); assert(D[y.g.fbKey_(lop)].r); y.setNow(Date.parse('2027-04-20T09:00:00+07:00')); assert.equal(y.g.xlDong_()[y.g.fbKey_(lop)].r, null);
});
ok('mock test: giáo viên gửi điểm kèm lựa chọn vượt cấp của từng bé, văn phòng đọc được', function () {
  var y = file('2026-12-28T09:00:00+07:00'), lop = 'MOVERS C97'; y.lich.getSheetByName('THANG 12').getRange(49, 3 + 28 * 2).setValue('3_MOVERS C97 [29]\nMS LAN');
  G.dshs(y, [['2025_MOVERS-30-Ms Lan-C97', 'Ms Lan', 1, 1, 'NOT']], [['Nguyễn An Bình (Bin)', 2016, 'a', '1', '2025_MOVERS-30-Ms Lan-C97'], ['Trần Thu Hà (Luna)', 2016, 'b', '2', '2025_MOVERS-30-Ms Lan-C97']]);
  var gv = function (o) { return y.post(Object.assign({ gv: 'Ms. Lan', pw: 'thu' }, o)); }, r = gv({ type: 'mt', lop: lop }); assert(r.ok, r.error); assert.deepEqual(r.be.map(function (b) { return b.k; }), ['Bin', 'Luna']);
  var hs = [{ t: r.be[0].t, k: 'Bin', ng: 22, doc: 30, gy: '', gc: '', vc: 0 }, { t: r.be[1].t, k: 'Luna', ng: 20, doc: 28, gy: '', gc: '=Cần rèn Đọc', vc: 1 }];
  r = gv({ type: 'mt_luu', lop: lop, max: [25, 35], hs: hs }); assert(r.ok, r.error); var m = r.mt.filter(function (x) { return x.lop === lop; })[0]; assert.deepEqual(m.hs.map(function (h) { return h.vc; }), [0, 1]); assert(!/^=/.test(m.hs[1].gc));
  hs[0].vc = 7; hs[1].vc = '2'; r = gv({ type: 'mt_luu', lop: lop, max: [25, 35], hs: hs }); assert.deepEqual(r.mt.filter(function (x) { return x.lop === lop; })[0].hs.map(function (h) { return h.vc; }), [null, null]);
  delete hs[0].vc; hs[1].vc = 2; gv({ type: 'mt_luu', lop: lop, max: [25, 35], hs: hs }); m = y.post({ gv: 'Văn phòng', pw: 'thu', type: 'mt' }).mt.filter(function (x) { return x.lop === lop; })[0]; assert.deepEqual(m.hs.map(function (h) { return h.vc; }), [null, 2]);
});
ok('xếp lớp: văn phòng thêm bé vào lớp mới, tạo lớp thì ô chờ trên lịch thành lớp mới, bé không học tiếp, xếp hết mới kết khoá được', function () {
  var y = file('2026-12-28T09:00:00+07:00'), lop = 'MOVERS A97', T = y.lich.getSheetByName('THANG 12'), col = function (d) { return 3 + d * 2; };
  T.getRange(49, col(28)).setValue('3_MOVERS A97 [30]\nMS LAN'); [30, 32, 35].forEach(function (d) { T.getRange(49, col(d), 1, 2).setValues([['CHỜ XẾP LỚP · MOVERS A97\nMS LAN', 'F2']]); });
  var S = G.dshs(y, [['2025_MOVERS-30-Ms Lan-A97', 'Ms Lan', 1, 1, 'NOT']], [['Nguyễn An Bình (Bin)', 2016, 'a', '0901', '2025_MOVERS-30-Ms Lan-A97'], ['Trần Thu Hà (Luna)', 2016, 'b', '0902', '2025_MOVERS-30-Ms Lan-A97']]);
  var g0 = S.ct.get; S.ct.get = function (r, c) { var v = g0.call(this, r, c); return c === 1 && !v && g0.call(this, r, 2) ? g0.call(this, r, 2) + '-' + g0.call(this, r, 9) + '-' + g0.call(this, r, 11) : v; };   /* cột A của file thật là công thức mảng */
  var vp = function (o) { return y.post(Object.assign({ gv: 'Văn phòng', pw: 'thu' }, o)); }, moi = { type: 'xl_xep', lop: lop, ct: '2025_MOVERS-30', cogiao: 'Ms Lan', so: 'B97' }, be = function (k) { return vp({ type: 'xl' }).xl.filter(function (c) { return c.lop === lop; })[0].hs.filter(function (h) { return h.k === k; })[0]; };
  var r = vp({ type: 'xl_lop' }); assert(r.ok, r.error); assert.deepEqual([r.ct[0].id, r.gv[0], r.lop[0].lich, r.lop[0].hs], ['2025_MOVERS-30', 'Ms Lan', lop, 2]);
  assert(!y.post(Object.assign({ gv: 'Ms. Lan', pw: 'thu', hs: [{ t: 'Nguyễn An Bình', k: 'Bin' }] }, moi)).ok); assert.match(vp(Object.assign({ hs: [] }, moi)).error, /Chưa chọn/); assert.match(vp(Object.assign({ hs: [{ t: 'Nguyễn An Bình', k: 'Bin' }] }, moi, { so: '97' })).error, /Tên lớp/);
  assert.equal(vp({ type: 'xl' }).xl[0].het, 1);
  r = vp(Object.assign({ hs: [{ t: 'Nguyễn An Bình', k: 'Bin' }] }, moi)); assert(r.ok, r.error); assert.deepEqual([r.moi, r.n, r.tao, r.lich, r.loiLich], ['MOVERS B97', 1, true, 3, undefined]);
  assert.equal(S.ds.get(4, 8), '2025_MOVERS-30-Ms Lan-B97'); assert.equal(S.ds.get(4, 3), 'Nguyễn An Bình (Bin)'); assert.equal(S.ds.get(2, 8), '2025_MOVERS-30-Ms Lan-A97'); assert.equal(be('Bin').x, 'MOVERS B97'); assert.equal(be('Luna').x, '');
  assert.deepEqual([30, 32, 35].map(function (d) { return T.getRange(49, col(d)).getValue(); }), ['1_MOVERS B97 [1]\nMS LAN', '1_MOVERS B97 [2]\nMS LAN', '1_MOVERS B97 [3]\nMS LAN']); assert.equal(T.getRange(49, col(30) + 1).getValue(), 'F2');
  assert.match(vp({ type: 'xl_ket', lop: lop }).error, /Luna chưa được xếp/);
  r = vp(Object.assign({ hs: [{ t: 'Nguyễn An Bình', k: 'Bin' }, { t: 'Trần Thu Hà', k: 'Luna' }] }, moi)); assert(r.ok, r.error); assert.deepEqual([r.n, r.skip, r.tao, r.lich], [1, 1, false, 0]); assert.equal(be('Luna').x, 'MOVERS B97');
  r = vp({ type: 'xl_xep', lop: lop, nghi: 1, hs: [{ t: 'Trần Thu Hà', k: 'Luna' }] }); assert(r.ok, r.error); assert.equal(be('Luna').x, 'Không học tiếp'); assert.equal(S.ds.getLastRow(), 5);
  /* giáo viên sửa rồi gửi lại kết quả: không mất phần đã xếp */
  r = y.post({ gv: 'Ms. Lan', pw: 'thu', type: 'xl_luu', lop: lop, gui: 1, hs: [{ t: 'Nguyễn An Bình', k: 'Bin', o: 0 }, { t: 'Trần Thu Hà', k: 'Luna', o: 0 }] }); assert(r.ok, r.error); assert.equal(be('Bin').x, 'MOVERS B97'); assert.equal(be('Bin').o, 0);
  r = vp({ type: 'xl_ket', lop: lop }); assert(r.ok, r.error); assert.equal(S.ct.get(2, 10), 'DONE'); assert.equal(S.ct.get(3, 10), 'NOT'); assert.deepEqual(r.xl.map(function (c) { return c.lop; }), []);
});
console.log(n + ' phần đều đạt');
