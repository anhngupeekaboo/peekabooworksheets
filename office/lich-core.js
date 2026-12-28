/* ===== LỊCH DẠY: phần tính toán dùng chung =====
   Đoạn giữa hai dòng LC-BEGIN / LC-END chạy giống hệt ở 2 nơi: web (office/lich-core.js) và Apps Script (assign/apps-script.gs).
   Sửa ở đây thì chép lại sang Apps Script (tools/lich/test.js kiểm tra hai bên có khớp không).
   Một ô lịch: { d: '2026-12-21', r: hàng trong sheet (từ 0), gio: '17:30 - 19:00', t: chữ trong ô, p: phòng } */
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
/* khoá đang học của ô `id`: { z, U: các buổi từ buổi đầu của khoá trở đi, dau: buổi đầu tiên có dạy } */
function lcKhoa(cells, id) {
  var z = lcSeries(cells).filter(function (x) { return x.k === 'lop' && x.ds.some(function (u) { return lcId(u.c) === id; }); })[0]; if (!z) return null;
  var ten = z.ds.filter(function (u) { return lcId(u.c) === id; })[0].p.ten, U = lcUnits_(z.ds), i = 0; while (U[i][0].p.ten !== ten) i++;
  U = U.slice(i); var dau = U.filter(function (u) { return !u[0].nghi; })[0];
  return dau ? { z: z, ten: ten, U: U, dau: dau } : null;
}
/* đổi ngày bắt đầu khoá của lớp đang có trên lịch: buổi đầu dời sang ngày học đầu tiên từ `moi` trở đi, các buổi sau xếp nối theo.
   Dời sớm hơn thì thêm buổi theo thứ, ca và phòng của lớp. nghi: { ngày: lý do }. Trả về { ch, tu: ngày cũ, den: ngày mới } hoặc { loi } */
function lcStart(cells, id, moi, nghi) {
  var k = lcKhoa(cells, id), out = [], them = []; if (!k) return { loi: 'Không tìm thấy lớp trên lịch.' };
  var cu = k.dau[0].c.d, at = {}, bai = [], cho = [], last = null, loi = ''; nghi = nghi || {};
  if (moi === cu) return { ch: [], tu: cu, den: cu };
  cells.forEach(function (c) { at[lcId(c)] = c; });
  k.U.forEach(function (u) { if (!u[0].nghi) bai.push(u[0].c.t); });
  if (moi < cu) {
    /* mỗi thứ trong tuần lấy theo buổi gần ngày bắt đầu cũ nhất */
    var W = {}; k.U.forEach(function (u) { var w = lcDay_(u[0].c.d); if (!u[0].nghi && !W[w] && u[0].c.d < lcAdd(cu, 14)) W[w] = u; });
    for (var d = moi; d < cu; d = lcAdd(d, 1)) {
      var u0 = W[lcDay_(d)]; if (!u0 || nghi[d] != null) continue;
      them.push(u0.map(function (x) {
        var o = at[d + '|' + x.c.r] || { t: '', p: '' }; if (String(o.t).trim() && !loi) loi = 'Ngày ' + (+d.slice(8)) + '/' + (+d.slice(5, 7)) + ' chỗ của lớp đang có ' + (lcParse(o.t).ten || o.t.split('\n')[0]) + (lcParse(o.t).n ? ' [' + lcParse(o.t).n + ']' : '') + '. Chọn ngày bắt đầu sau ngày này.';
        return { them: true, c: { d: d, r: x.c.r, gio: x.c.gio, t: o.t, p: o.p }, mau: x.c.t, p2: x.c.p };
      }));
    }
    if (loi) return { loi: loi };
  }
  k.U.forEach(function (u) {
    if (u[0].c.d < moi) u.forEach(function (x) { out.push({ d: x.c.d, r: x.c.r, cu: x.c.t, moi: '', p: x.c.p, p2: x.c.p }); });
    else if (!u[0].nghi) cho.push(u);
  });
  cho = them.concat(cho); if (!cho.length) return { loi: 'Từ ngày này trở đi lớp chưa có buổi nào trên lịch. Chọn ngày sớm hơn.' };
  var had = [], ten = k.ten;
  cho.forEach(function (u, i) {
    var src = bai[i] || lcBump(last, had), q = lcParse(src); if (q.ten !== ten) { ten = q.ten; had = []; } if (q.test) had.push(q.n);
    u.forEach(function (x) {
      if (x.them) out.push({ d: x.c.d, r: x.c.r, cu: x.c.t, moi: lcPut_(src, x.mau), p: x.c.p, p2: x.p2 }); else lcSet_(out, x.c, lcPut_(src, x.c.t));
    });
    last = src;
  });
  return { ch: out.sort(lcCmp2_), tu: cu, den: cho[0][0].c.d };
}
if (typeof module !== 'undefined') module.exports = { lcParse: lcParse, lcOff: lcOff, lcOn: lcOn, lcBump: lcBump, lcShift: lcShift, lcExtend: lcExtend, lcSeries: lcSeries, lcBuild: lcBuild, lcAdd: lcAdd, lcTotal: lcTotal, lcSetOne: lcSetOne, lcSetHs: lcSetHs, lcNextTen: lcNextTen, lcTopic: lcTopic, lcEnd: lcEnd, lcPd: lcPd, lcKhoa: lcKhoa, lcStart: lcStart };
