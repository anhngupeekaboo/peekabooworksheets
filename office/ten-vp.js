/* Tên hiển thị của nhân viên văn phòng: tên đầy đủ, chỗ hẹp (điện thoại, dòng nhỏ) dùng tên ngắn.
   Tên gốc trong file (SETTING cột J, lịch làm việc) giữ nguyên vì phần tính lương dò theo tên đó: chỉ dùng PKVP khi hiện chữ, không dùng để so khớp.
   Thêm người mới: thêm 1 dòng, khoá viết hoa không dấu, bỏ "Ms" và "TA". Người chưa có ở đây thì hiện tên gốc. */
(function () {
  var T = {
    HOAI: ['Ms. Hoai', 'Ms. Hoai'],
    GIANG: ['Ms. Giang', 'Ms. Giang'],
    QUYNH: ['Truc Quynh TA', 'Quynh TA'],
    'V.ANH': ['Van Anh TA', 'V.Anh TA'],
    VY: ['Tuong Vy TA', 'Vy TA'],
    'N.ANH': ['Ngoc Anh TA', 'N.Anh TA']
  };
  function key(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'D').toUpperCase().replace(/^\s*MS\.?\s+/, '').replace(/\s+TA\s*$/, '').replace(/\s+/g, ''); }
  function find(s) { var k = key(s); if (T[k]) return T[k]; for (var x in T) if (key(T[x][0]) === k) return T[x]; return null; }
  function full(s) { var t = find(s); return t ? t[0] : String(s || ''); }
  function short(s) { var t = find(s); return t ? t[1] : String(s || ''); }
  /* chữ tự đổi theo bề ngang màn hình; bản in luôn là tên đầy đủ */
  function el(s) {
    if (!document.getElementById('pkvp-css')) { var c = document.createElement('style'); c.id = 'pkvp-css'; c.textContent = '.pkvp i{font-style:normal}.pkvp .s{display:none}@media screen and (max-width:760px){.pkvp .f{display:none}.pkvp .s{display:inline}}'; document.head.append(c); }
    var e = document.createElement('span'), f = document.createElement('i'), n = document.createElement('i');
    e.className = 'pkvp'; f.className = 'f'; n.className = 's'; f.textContent = full(s); n.textContent = short(s); e.append(f, n); return e;
  }
  /* tài khoản riêng: PKVP.toi = { ten, vp, nhom: 'ad' | 'vp' | 'ta' } lấy từ lần đăng nhập; tài khoản dùng chung thì null. tong(u): có quyền Tổng không.
     cung(a): a có phải là mình không. khoa(ô chọn tên): chọn sẵn tên mình rồi ẩn cả ô lẫn nhãn, không ai phải ghi tên (máy chủ cũng tự ghi tên theo tài khoản) */
  function cung(a) { return !!PKVP.toi && key(a) === key(PKVP.toi.vp); }
  function khoa(s) {
    if (!s || !PKVP.toi) return s; var o = [].filter.call(s.options, function (x) { return x.value && cung(x.value); })[0];
    if (!o) { o = document.createElement('option'); o.value = PKVP.toi.vp; s.append(o); } o.textContent = PKVP.toi.ten; s.value = o.value; s.disabled = true; s.classList.add('pkvp-an');
    if (!document.getElementById('pkvp-an')) { var c = document.createElement('style'); c.id = 'pkvp-an'; c.textContent = '.pkvp-an,label:has(>.pkvp-an),div:has(>label:only-child>.pkvp-an){display:none!important}'; document.head.append(c); }
    return s;
  }
  /* tên bé khi hiện chữ: chỉ viết hoa chữ đầu. File DS HS ghi "NGUYỄN GIA BẢO (KELVIN)": ho → "Nguyễn Gia Bảo", nk → "Kelvin", du → "Nguyễn Gia Bảo (Kelvin)".
     Chỉ dùng để hiện; gửi về máy chủ vẫn là tên gốc (h.ten) vì học phí dò theo đúng chữ trong file. nkDep giống tenNk_ trong Apps Script */
  function nkDep(t) { return String(t == null ? '' : t).normalize('NFC').replace(/\s+/g, ' ').trim().replace(/[^\s.\-]+/g, function (w) { return w.charAt(0).toUpperCase() + (w === w.toUpperCase() ? w.slice(1).toLowerCase() : w.slice(1)); }); }
  function ho(t) { return String(t || '').normalize('NFC').replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase().replace(/(^|\s)(\S)/g, function (m, a, b) { return a + b.toUpperCase(); }); }
  function nk(t) { var m = String(t || '').match(/\(\s*([^)]+?)\s*\)/); return m ? nkDep(m[1]) : ''; }
  window.PKTen = { ho: ho, nk: nk, dep: nkDep, du: function (t) { var k = nk(t); return ho(t) + (k ? ' (' + k + ')' : ''); } };
  window.PKVP = { full: full, short: short, el: el, toi: null, cung: cung, khoa: khoa, tong: function (u) { return u === 'Tổng' || !!PKVP.toi && PKVP.toi.nhom === 'ad'; }, ta: function () { return !!PKVP.toi && PKVP.toi.nhom === 'ta'; } };
})();
