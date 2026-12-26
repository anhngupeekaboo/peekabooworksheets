/* 📣 Phiếu kết khoá: khi lớp kết khoá / lên cấp độ mới chỉ gửi 2 thông báo:
   1) Nhóm lớp: 1 ảnh + 1 tin nhắn. 2) Riêng từng phụ huynh: 1 ảnh (lộ trình của bé + học phí khoá mới) + 1 tin nhắn có link khảo sát.
   Trang không tự gửi đi đâu: văn phòng chép tin, tải ảnh rồi gửi trên Zalo, sau đó bấm "Đã gửi".
   Dấu tích lộ trình lấy từ các lớp bé từng học trong DS HS; sửa tay thì lưu ở tab "📣 Phiếu kết khoá" của file kết quả (Apps Script phieu, phieu_luu).
   X: những hàm của office/center.js mà trang này dùng lại. */
(function () {
  var KS = 'https://forms.gle/czGGmH8JoYW814Hf6', GM = 'https://maps.app.goo.gl/rAtnkJuTcmjN1b9B8', WEB = 'https://anhngupeekaboo.github.io/peekabooworksheets/';
  /* [niêm yết, ưu đãi, [tài liệu khoá A, B, C]]; '' = trung tâm chưa có giá; ưu đãi '' = cấp độ không có giá ưu đãi (TinyKids), bé nào cũng tính niêm yết. Admin sửa được ở ⚙️ Mẫu phiếu */
  var GIA = { TINYKIDS: [3600000, '', [100000, '', '']], SMARTKIDS: [3600000, 3000000, [300000, 0, 0]], SUPERKIDS: [3600000, 3000000, [200000, 0, 0]], 'PRE STARTERS': [3600000, 3000000, [500000, 0, 0]], STARTERS: [3600000, 3000000, [0, 0, 0]], 'GRF STARTERS': [3600000, 3000000, [400000, 200000, 300000]],
    MOVERS: [4800000, 4125000, [500000, 0, 0]], 'GRF MOVERS': [4800000, 4125000, [450000, 200000, '']], FLYERS: [5100000, 4125000, [500000, 0, 0]], 'GRF FLYERS': [5100000, 4125000, [450000, 200000, '']], KET: [5400000, 4400000, [500000, 0, 0]], 'GRF KET': [5400000, 4400000, [100000, 100000, 100000]],
    PET: [5700000, 4400000, [500000, 0, 0]], 'GRF PET': [5700000, 4400000, ['', '', '']], FCE: [6000000, 5000000, [500000, 0, 0]], 'GRF FCE': [6000000, 5000000, ['', '', '']] };
  /* câu chữ do trung tâm duyệt; ô trong [ ] tự điền. duoi, lai, dau = tin riêng của lớp ôn thi có điểm */
  var CD = WEB + 'cambridge/', TH = WEB + 'goc-tu-hoc/', DONG = 'Sau khi đóng học phí, ba mẹ chụp hình gửi vào Zalo trung tâm giúp Peekaboo nhé.\n\nBa mẹ có góp ý về khóa học thì bấm vào link khảo sát này ạ:\n[Link góp ý]', SAO = '\n\nNếu hài lòng, ba mẹ đánh giá 5 sao trên Google Maps giúp Peekaboo nhé:\n' + GM, CAM = '\n\nPeekaboo cảm ơn ba mẹ ^^';
  var DAU = '[HOÀN THÀNH KHÓA HỌC]\n\nPeekaboo chúc mừng các con đã hoàn thành khóa [Khóa cũ] và lên khóa mới [Khóa mới]!\n\n', XEM = '\n\nBa mẹ xem lộ trình chi tiết trong ảnh đính kèm giúp Peekaboo ạ.\n\n', GOC = 'Peekaboo cũng gửi ba mẹ website Góc tự học tại nhà. Ba mẹ cho con luyện tập thêm bằng các tài khoản có sẵn trên website nhé ạ:\n' + TH;
  var MAU = {
    nen: DAU + 'Ở khóa này, các con tiếp tục xây nền tảng của chương trình [Cấp độ mới]. Các con nhớ làm đầy đủ bài tập trong khóa để nắm chắc kiến thức nhé!' + XEM + GOC,
    on: DAU + 'Ở khóa này, các con [Chặng ôn thi] [Cấp độ mới]. Các con sẽ luyện đề đủ 4 kỹ năng nghe, nói, đọc, viết và có bài test cuối khóa. Các con nhớ đi học đều và làm đầy đủ bài tập để tự tin với bài thi nhé!' + XEM + 'Peekaboo gửi ba mẹ website luyện đề Cambridge. Mỗi tuần ba mẹ cho con làm thêm vài đề ở nhà nhé ạ:\n' + CD + '\n\nCon có thể luyện thêm bằng các tài khoản có sẵn trong Góc tự học tại nhà:\n' + TH,
    cap: DAU + 'Ở khóa này, các con bắt đầu xây nền tảng của chương trình [Cấp độ mới]. Các con nhớ làm đầy đủ bài tập trong khóa để nắm chắc kiến thức nhé!' + XEM + GOC,
    rieng: '[Tiêu đề]\n\nPeekaboo chào ba mẹ bé [Tên bé]. Peekaboo chúc mừng con đã hoàn thành chương trình học của lớp [Khóa cũ]!\n\nPeekaboo gửi ba mẹ thông báo kết khóa của con, chi tiết trong ảnh đính kèm. ' + DONG + SAO + CAM,
    duoi: '[KẾT QUẢ ÔN THI [Cấp độ thi]]\n\nPeekaboo chào ba mẹ bé [Tên bé]. Con đã hoàn thành khóa [Khóa cũ] với kết quả bài test cuối khóa:\n- Nghe: [Điểm Nghe]\n- Đọc: [Điểm Đọc]\n\n[Lời nhắn kết quả]\n' + CD + '\n\nThông tin khóa mới và học phí có trong ảnh đính kèm. ' + DONG + CAM,
    lai: '[KẾT QUẢ ÔN THI [Cấp độ thi]]\n\nPeekaboo chào ba mẹ bé [Tên bé]. Con đã hoàn thành khóa [Khóa cũ] với kết quả bài test cuối khóa:\n- Nghe: [Điểm Nghe]\n- Đọc: [Điểm Đọc]\n\nCon đã rất cố gắng trong khóa vừa rồi. Để [Đích đến], con cần đạt từ 80% ở mỗi kĩ năng, nên Peekaboo xếp con tiếp tục ôn thi [Tên cấp độ] để củng cố thêm kĩ năng [Kĩ năng cần luyện]. Ở nhà, con vào website luyện thi của Peekaboo để luyện thêm phần [Kĩ năng cần luyện] nhé:\n' + CD + '\n\n[Hỗ trợ tài liệu]\n\nThông tin khóa học và học phí có trong ảnh đính kèm. ' + DONG + CAM,
    dau: '[THÔNG BÁO LÊN CẤP ĐỘ MỚI]\n\nPeekaboo chào ba mẹ bé [Tên bé]. Peekaboo chúc mừng con đã hoàn thành xuất sắc khóa [Khóa cũ] và được lên cấp độ [Cấp độ mới]!\n\nKết quả bài test cuối khóa của con:\n- Nghe: [Điểm Nghe]\n- Đọc: [Điểm Đọc]\n\nPeekaboo gửi ba mẹ thông tin khóa mới và học phí trong ảnh đính kèm. ' + DONG + SAO + CAM,
    tk: 'TAK12: ' + TH + '#tak12\nFlyer: ' + TH + '#flyer'
  };
  var TEN = { nen: 'Lớp nền tảng', on: 'Lớp ôn thi', cap: 'Lên cấp độ mới', rieng: 'Riêng phụ huynh', duoi: 'Ôn thi dưới 80%', lai: 'Ôn thi học lại C', dau: 'Ôn thi đạt 80%', tk: 'Tài khoản luyện đề', gia: 'Học phí' };
  var CHUNG = ['Khóa cũ', 'Khóa mới', 'Cấp độ mới', 'Ngày học mới', 'Số buổi', 'Thứ, giờ học'], CO = CHUNG.concat(['Tên bé', 'Học phí', 'Nội dung chuyển khoản', 'Link góp ý']);
  var CHEN = { nen: CHUNG.concat(['Trang tự học']), on: CHUNG.concat(['Chặng ôn thi', 'Lộ trình ôn thi', 'Trang tự học', 'Tài khoản luyện đề']), cap: CHUNG.concat(['Lộ trình cấp độ', 'Lưu ý ôn thi', 'Trang tự học', 'Tài khoản luyện đề']), rieng: ['Tiêu đề'].concat(CO, ['Trang tự học']), duoi: ['Cấp độ thi', 'Điểm Nghe', 'Điểm Đọc', 'Lời nhắn kết quả'].concat(CO), lai: ['Cấp độ thi', 'Điểm Nghe', 'Điểm Đọc', 'Đích đến', 'Tên cấp độ', 'Kĩ năng cần luyện', 'Hỗ trợ tài liệu'].concat(CO), dau: ['Cấp độ thi', 'Điểm Nghe', 'Điểm Đọc'].concat(CO), tk: [] };
  /* số câu tối đa [Nghe, Đọc] của bài test cuối khoá ôn thi; văn phòng sửa được theo từng lớp */
  var TOIDA = { STARTERS: [20, 25], MOVERS: [25, 35], FLYERS: [25, 44], KET: [25, 30], PET: [25, 32], FCE: [30, 52] }, CAPS = Object.keys(TOIDA);
  var css = '.pkq{border:0;padding:0;width:min(1120px,100vw);max-width:100vw;height:100dvh;max-height:100dvh;margin:auto;background:#FFF8DC;color:#1f2a5a;font:16px/1.45 Nunito,sans-serif}.pkq::backdrop{background:#1a1a2e99}.pkq *{box-sizing:border-box}.pkq-i{padding:16px 16px 28px;display:grid;gap:14px}@media(min-width:900px){.pkq{height:auto;max-height:94vh;border-radius:28px}.pkq-i{padding:22px 26px 28px}}' +
    '.pkq h3{font:800 24px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C;margin:0;padding-right:44px}.pkq h4{font:800 18px/1.25 "Baloo 2",Nunito,sans-serif;color:#33479C;margin:0 0 10px}.pkq p{margin:0}.pkq .m{color:#5f5b78;font-weight:700;font-size:14.5px}.pkq-x{all:unset;cursor:pointer;position:absolute;right:16px;top:14px;width:36px;height:36px;border-radius:50%;background:#fff;text-align:center;line-height:36px;font-weight:900;color:#33479C}' +
    '.pkq-t{display:flex;flex-wrap:wrap;gap:8px}.pkq-t button,.pkq-k button,.pkq-c button{all:unset;cursor:pointer;background:#fff;border:2px solid #CDD5EE;border-radius:99px;padding:9px 16px;font-weight:800}.pkq-t button[aria-selected=true]{background:#FFDF5A;border-color:#33479C}.pkq button:focus-visible{outline:3px solid #0984e3;outline-offset:2px}.pkq button[disabled]{opacity:.45;cursor:default}' +
    '.pkq-g{display:grid;gap:14px;align-items:start}@media(min-width:900px){.pkq-g{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}.pkq-b{background:#fff;border:2px solid #F2E3A6;border-radius:22px;padding:16px;min-width:0}.pkq-b+.pkq-b{margin-top:14px}.pkq-g>div>.pkq-b:first-child,.pkq-g>.pkq-b{margin-top:0}' +
    '.pkq-k{display:flex;flex-wrap:wrap;gap:7px}.pkq-k button{padding:7px 12px;border-radius:14px;font-size:15px}.pkq-k button[aria-pressed=true]{border-color:#33479C;background:#E8EDFF}.pkq-k em{font:800 12px Nunito,sans-serif;border-radius:8px;padding:2px 7px;margin-left:6px;background:#E6E9F5;color:#4d5876}.pkq-k em.u{background:#FFDF5A;color:#1f2a5a}.pkq-k em.q{background:#FFE1E1;color:#b71c1c}.pkq-k .ok{border-color:#9adfc8;background:#F0FBF6}' +
    '.pkq-f{display:grid;grid-template-columns:1fr 1fr;gap:10px}.pkq label.f{display:block;min-width:0}.pkq label.f span{display:block;font-weight:800;color:#5f5b78;font-size:14px;margin-bottom:3px}.pkq input[type=text],.pkq select,.pkq textarea{width:100%;min-width:0;font:700 16px/1.45 Nunito,sans-serif;color:#1f2a5a;padding:10px 12px;border:2px solid #CDD5EE;border-radius:14px;background:#FBFCFF}.pkq textarea{min-height:240px;resize:vertical;font-weight:600}.pkq input:focus,.pkq textarea:focus,.pkq select:focus{outline:0;border-color:#33479C;background:#fff}' +
    '.pkq-m{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}.pkq-m button{all:unset;cursor:pointer;border:2px solid #CDD5EE;border-radius:16px;padding:10px 12px;font-weight:900}.pkq-m button small{display:block;font-weight:800;font-size:14.5px}.pkq-m button[aria-pressed=true]{background:#FFDF5A;border-color:#33479C}.pkq-s{display:flex;justify-content:space-between;align-items:baseline;gap:10px;background:#FFF3D0;border-radius:14px;padding:10px 14px;margin-top:12px;font-weight:800}.pkq-s b{color:#c62828;font:800 23px "Baloo 2",sans-serif}' +
    '.pkq-w{background:#FFF1D6;color:#8a5600;font-weight:800;border-radius:14px;padding:9px 13px;margin-top:10px!important}.pkq-w button{all:unset;cursor:pointer;text-decoration:underline;font-weight:900}.pkq-r{background:#E3F7EF;color:#00694f;font-weight:800;border-radius:14px;padding:9px 13px}.pkq-l{color:#b71c1c;font-weight:800}' +
    '.pkq-a{display:flex;flex-wrap:wrap;gap:9px;margin-top:12px}.pkq-a button,.pkq-a a{all:unset;cursor:pointer;flex:1 1 auto;text-align:center;border-radius:99px;padding:11px 16px;font-weight:900;border:2px solid #33479C;color:#33479C;background:#fff}.pkq-a .c{background:#33479C;color:#fff}.pkq-a .y{background:#187a3a;border-color:#187a3a;color:#fff}.pkq-v{width:100%;min-height:200px;border-radius:14px;border:1px solid #EFE2AE;display:block;background:#FFFAEB}.pkq details{margin-top:12px}.pkq summary{cursor:pointer;font-weight:800;color:#33479C}' +
    '.pkq-c{display:grid;gap:8px;margin-top:10px}.pkq-c>div{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.pkq-c b{flex:1 1 100%;font-size:14px;color:#5f5b78}.pkq-c button{padding:6px 11px;font-size:14px;color:#6d687c}.pkq-c button[aria-pressed=true]{background:#E3F7EF;border-color:#2c8a3c;color:#14532d}.pkq-q{width:100%;border-collapse:collapse}.pkq-q th{font-size:13px;color:#5f5b78;text-align:left;padding:4px}.pkq-q td{padding:3px}.pkq-q td:first-child{font-weight:800;font-size:14px;white-space:nowrap}.pkq-q input[type=text]{padding:7px 8px;font-size:14px;min-width:86px}.pkq-o{overflow-x:auto}' +
    '.pkq-dm{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;font-weight:800;margin-bottom:10px}.pkq-dm label{display:flex;gap:7px;align-items:center}.pkq-dm input[type=text],.pkq-d input[type=text]{width:62px;padding:7px 6px;text-align:center}.pkq-d>div{display:grid;grid-template-columns:minmax(0,1.3fr) 150px 150px minmax(0,1.6fr);gap:8px 12px;align-items:center;padding:9px 0;border-top:1px solid #EFE2AE}.pkq-d .o{display:flex;gap:7px;align-items:center}.pkq-d .o small{font-weight:800;font-size:14px;color:#5f5b78}.pkq-d em{font:800 17px "Baloo 2",sans-serif;min-width:44px}.pkq-d em.d{color:#187a3a}.pkq-d em.l{color:#b04a08}' +
    '.pkq-d .kq,.pkq-kq{justify-self:start;border-radius:14px;padding:6px 12px;font-weight:800;font-size:15px;background:#EEF0F8;color:#5f5b78}.pkq-kq{margin-bottom:10px!important}.pkq-d .kq.d,.pkq-kq.d{background:#E3F7EF;color:#00694f}.pkq-d .kq.l,.pkq-kq.l{background:#FFF1D6;color:#8a5600}@media(max-width:760px){.pkq-d>div{grid-template-columns:1fr 1fr}.pkq-d b,.pkq-d .kq{grid-column:1/-1}}';
  var tien = function (n) { return Number(n || 0).toLocaleString('vi-VN') + ' đ'; }, so = function (t) { var s = String(t == null ? '' : t).replace(/\D/g, ''); return s ? +s : ''; }, dm = function (d) { return d.getDate() + '/' + (d.getMonth() + 1); };
  var kk = function (t) { return String(t || '').normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim(); }, khongDau = function (t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D'); };
  /* các khoá theo thứ tự lộ trình; bac = cấp lớn (Mầm non, Starters…) */
  function tang(k) { for (var i = 0; i < PKVe.LV.length; i++) if (PKVe.LV[i][2].indexOf(k) >= 0) return i; return -1; }
  function goc(lv) { return lv.replace(/^GRF /, ''); }

  function tao(X) {
    var el = X.el, KHO = null, HANG = null, GY = {},   /* GY[họ tên] = mã link góp ý riêng của bé */
      WD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    function taiHang() { return X.api({ type: 'khoa_ds' }).then(function (j) { HANG = {}; (j.ok ? j.xong : []).forEach(function (o) { HANG[X.lk(o.lop)] = o; }); }).catch(function () { HANG = {}; }); }
    /* câu báo hạng của bé trong lớp (office/khoahoc.js), chỉ có trong tin riêng từng phụ huynh. Bé chưa có điểm hoặc lớp chưa xếp hạng thì không có câu này */
    function cauHang(P, h) {
      var o = HANG && HANG[X.lk(P.L.lich)], t = khongDau(kk(X.bare(h.ten))), n = khongDau(kk(X.nick(h.ten))), b = o && o.be.filter(function (x) { return khongDau(kk(x.ten)) === t && khongDau(kk(x.nick)) === n; })[0];
      return b && b.t > 0 ? 'Trong khóa này, con được ' + b.t + ' điểm luyện tập, đứng hạng ' + b.h + ' trên ' + o.be.length + ' bạn của lớp.' + (b.h === 1 ? ' Con được múc scoops tại trung tâm.' : '') : '';
    }
    function themHang(P, h, tin) { var c = cauHang(P, h), a = tin.split('\n\n'); if (c) a.splice(Math.min(2, a.length), 0, c); return a.join('\n\n'); }
    function kho() { return KHO ? Promise.resolve(KHO) : X.api({ type: 'phieu' }).then(function (j) { if (!j.ok) throw new Error(j.error === 'missing name' ? X.OLD : j.error || 'Không tải được phiếu.'); return KHO = j.m; }); }
    function mauOf(k) { var a = KHO.mau || {}; return a[k] != null ? a[k] : MAU[k]; }
    function giaOf(lv) { var a = (KHO.mau || {}).gia; return (a && a[lv]) || GIA[lv] || ['', '', ['', '', '']]; }
    function khoaOf(id) { var L = X.lopOf(id), m = X.cut((L && L.lich) || X.shortLop(id)); return m ? m.lv + ' ' + m.a : ''; }
    /* khoá bé đã học: mọi dòng DS HS cùng họ tên, trừ khoá đang tính là "mới", những dòng nghỉ học và lớp khác còn đang học (lop = lớp đang kết khoá thì vẫn tính); rồi thêm / bớt theo phần đã sửa tay */
    function daHoc(ten, moi, lop) {
      var o = {}, sua = KHO['be:' + ten] || {}; X.D().hs.forEach(function (h) { if (kk(h.ten) !== kk(ten) || h.off) return; var x = X.lopOf(h.lop); if (x && /^not$/i.test(String(x.tt).trim()) && h.lop.trim() !== lop) return; var k = khoaOf(h.lop); if (tang(k) >= 0 && k !== moi) o[k] = 1; });
      Object.keys(sua).forEach(function (k) { if (sua[k] === 1) o[k] = 1; else delete o[k]; }); delete o[moi]; return o;
    }
    function lichChu(c) {   /* {T7:'14:00 - 16:00', CN:'14:00…'} → "T7, CN 14:00" */
      if (!c) return ''; var g = c.gio || {}, by = [], W = String(c.days || '').split(/\s*–\s*/).filter(Boolean);
      W.forEach(function (w) { var m = String(g[w] || '').match(/\d{1,2}[:hH]\d{0,2}/), t = m ? m[0].replace(/[hH]/, ':').replace(/:$/, ':00') : '', x = by.filter(function (y) { return y.t === t; })[0]; if (x) x.w.push(w); else by.push({ t: t, w: [w] }); });
      return by.map(function (x) { return x.w.join(', ') + (x.t ? ' ' + x.t : ''); }).join('; ');
    }
    /* ngày học khoá mới: buổi đầu tiên theo đúng thứ của lớp, sau buổi cuối của khoá cũ */
    function ngayMoi(o) {
      var c = o.c; if (!c || !c.last) return ''; var on = String(c.days || '').split(/\s*–\s*/).map(function (w) { return WD.indexOf(w); }).filter(function (i) { return i >= 0; }); if (!on.length) return '';
      var nay = new Date(Date.now() + 252e5).toISOString().slice(0, 10), con = Math.max(0, o.t - o.n), d = new Date((con ? nay : c.last) + 'T12:00:00'), i = 0;
      for (var k = 0; k < 90; k++) { d.setDate(d.getDate() + 1); if (on.indexOf(d.getDay()) >= 0 && i++ >= con) return dm(d); }
      return '';
    }
    function tinh(L) {
      var o = X.lopTT(L), m = X.cut(L.lich), S = KHO['lop:' + L.id.trim()] || {}, ds = X.hsOf(L).filter(function (h) { return !h.off; }), D = X.D(), ten = {}; ds.forEach(function (h) { ten[kk(h.ten)] = 1; });
      /* lớp mới: lớp đang mở có từ nửa số bé của lớp này trở lên; chưa tạo thì đoán khoá kế tiếp */
      var dem = {}; D.hs.forEach(function (h) { if (!h.off && ten[kk(h.ten)] && h.lop.trim() !== L.id.trim()) dem[h.lop.trim()] = (dem[h.lop.trim()] || 0) + 1; });
      var N = D.lop.filter(function (x) { var y = X.cut(x.lich); return y && /^not$/i.test(String(x.tt).trim()) && (dem[x.id.trim()] || 0) * 2 >= Math.max(1, ds.length) && (!m || thuTu(y) > thuTu(m)); })[0], nx = X.nextOf(L);
      var tenMoi = String(S.moi || (N ? N.lich : nx.lich) || '').toUpperCase().trim(), y = X.cut(tenMoi), c2 = tenMoi && X.opt.cls && X.opt.cls(tenMoi); if (c2 && X.lk(c2.lop) !== X.lk(tenMoi)) c2 = null;
      var khoa = y ? y.lv + ' ' + y.a : '', cu = m ? m.lv + ' ' + m.a : '';
      return { L: L, o: o, S: S, ds: ds, N: N && X.lk(N.lich) === X.lk(tenMoi) ? N : null, cu: L.lich, moi: tenMoi, y: y, khoa: khoa, khoaCu: cu,
        ngay: S.ngay != null ? S.ngay : N && N.d1 ? +N.d1.slice(8, 10) + '/' + +N.d1.slice(5, 7) : ngayMoi(o), lich: S.lich != null ? S.lich : lichChu(c2) || lichChu(o.c), buoi: S.buoi || (tang(khoa) < 2 ? 24 : 30),
        kieu: kieuOf(y, m, khoa, cu) };
    }
    /* ---- điểm lớp ôn thi: mỗi kĩ năng từ 80% là đạt. Còn kĩ năng dưới 80%: A lên B, B lên C, C ôn lại C; đạt cả hai: lên cấp độ kế tiếp, kể cả ngay sau khoá A ---- */
    function toiDa(P) { var m = X.cut(P.cu), a = m && TOIDA[goc(m.lv)] || ['', ''], s = P.S.max || []; return [s[0] || a[0], s[1] || a[1]]; }
    function ketQua(P, h) {
      var m = X.cut(P.cu), s = P.S['be|' + h.ten] || {}, M = toiDa(P); if (!m || !/^GRF /.test(m.lv) || s.ng == null || s.doc == null || !M[0] || !M[1]) return null;
      var d = [['Nghe', s.ng, M[0]], ['Đọc', s.doc, M[1]]], kem = d.filter(function (x) { return x[1] * 5 < x[2] * 4; }).map(function (x) { return x[0]; }), g = goc(m.lv), len = kem.length ? '' : CAPS[CAPS.indexOf(g) + 1] || '';
      return { d: d, kem: kem.join(' và '), dat: !kem.length, len: len, lai: !!kem.length && m.a === 'C', cap: g, khoa: kem.length ? m.lv + ' ' + (m.a === 'A' ? 'B' : 'C') : len ? len + ' A' : '' };
    }
    function chuDiem(x) { return x[1] + '/' + x[2] + ' (' + Math.floor(x[1] * 100 / x[2]) + '%)'; }
    function tenCap(g) { return CAPS.indexOf(g) < 3 ? PKVe.dep(g) : g; }
    /* phiếu của riêng 1 bé: khoá mới theo điểm hoặc theo ô sửa tay, có thể khác cả lớp. Bé đã được xếp vào lớp khác đang mở thì lấy luôn ngày, lịch của lớp đó */
    function cua(P, h) {
      var s = P.S['be|' + h.ten] || {}, q = ketQua(P, h), Q = Object.assign({}, P, { q: q, khac: false }), m = X.cut(P.cu), k = q && q.khoa || P.khoa;
      if (s.moi || k !== P.khoa) {
        var N = X.D().hs.filter(function (x) { return !x.off && kk(x.ten) === kk(h.ten) && x.lop.trim() !== P.L.id.trim(); }).map(function (x) { return X.lopOf(x.lop); }).filter(function (L) { var y = L && X.cut(L.lich); return y && /^not$/i.test(String(L.tt).trim()) && (s.moi ? X.lk(L.lich) === X.lk(s.moi) : y.lv + ' ' + y.a === k); })[0] || null;
        var moi = String(s.moi || (N ? N.lich : k + m.so)).toUpperCase().trim(), y = X.cut(moi), c = N && X.opt.cls && X.opt.cls(moi), tr = moi === P.moi; if (c && X.lk(c.lop) !== X.lk(moi)) c = null;
        Object.assign(Q, { khac: !tr, N: tr ? P.N : N, moi: moi, y: y, khoa: y ? y.lv + ' ' + y.a : '' }); if (!tr) { Q.ngay = N && N.d1 ? +N.d1.slice(8, 10) + '/' + +N.d1.slice(5, 7) : ''; Q.lich = lichChu(c); Q.buoi = tang(Q.khoa) < 2 ? 24 : 30; }
        Q.kieu = kieuOf(y, m, Q.khoa, P.khoaCu);
      }
      if (s.ngay != null) Q.ngay = s.ngay; if (s.lich != null) Q.lich = s.lich;
      Q.lai = !!(q && q.lai && Q.khoa === P.khoaCu); return Q;
    }
    function kieuOf(y, m, khoa, cu) { return !y || !m ? 'nen' : /^GRF /.test(y.lv) && goc(y.lv) === goc(m.lv) ? 'on' : tang(khoa) !== tang(cu) ? 'cap' : 'nen'; }
    function thuTu(m) { var k = m.lv + ' ' + m.a, i = tang(k); return i < 0 ? -1 : i * 10 + PKVe.LV[i][2].indexOf(k); }

    /* "BÙI LÊ BẢO QUYÊN (KELLY)" → "Bùi Lê Bảo Quyên (Kelly)": tên tiếng Việt kèm nickname, dùng trên ảnh và tin nhắn riêng */
    function tenDu(t) { var k = X.nick(t); return X.bare(t).toLowerCase().replace(/(^|\s)\S/g, function (x) { return x.toUpperCase(); }) + (k ? ' (' + k + ')' : ''); }
    /* bé đang theo giá nào: xem khoá vừa rồi; khoá đó đóng số lẻ (vào giữa khoá…) thì xem các khoá trước, mới nhất trước */
    var NY = { 3600000: 1, 3840000: 1, 4080000: 1, 4800000: 1, 5100000: 1, 5400000: 1, 5700000: 1, 6000000: 1 }, UD = { 3000000: 1, 3300000: 1, 3750000: 1, 4000000: 1, 4125000: 1, 4400000: 1 };
    function mucGia(h, gc) {
      var m = function (n) { return !n ? '' : n === gc[0] || NY[n] ? 'ny' : n === gc[1] || UD[n] ? 'ud' : ''; }, k = m(h.hp); if (k) return { k: k };
      var a = X.D().hs.filter(function (x) { return x !== h && kk(x.ten) === kk(h.ten) && m(x.hp); }).map(function (x) { var c = X.cut((X.lopOf(x.lop) || {}).lich || X.shortLop(x.lop)); return { h: x, t: c ? thuTu(c) : -1 }; }).sort(function (p, q) { return q.t - p.t; })[0];
      return a ? { k: m(a.h.hp), cu: X.shortLop(a.h.lop), hp: a.h.hp } : { k: '' };
    }
    /* ---- học phí của 1 bé ---- */
    function phiOf(P, h) {
      var g = P.y ? giaOf(P.y.lv) : ['', '', []], s = P.S['be|' + h.ten] || {}, cu = X.cut(P.cu), gc = cu ? giaOf(cu.lv) : g, i = P.y ? 'ABC'.indexOf(P.y.a) : 0;
      var D0 = mucGia(h, gc), doan = D0.k, k = s.k || doan || 'ud', ny = g[0], tl0 = P.lai ? 0 : g[2][i < 0 ? 2 : i];
      var mot = !!g[0] && !g[1]; if (mot) k = 'ny';
      var hp = k === 'ud' ? g[1] : ny, tl = s.tl != null ? s.tl : tl0, giam = s.giam || 0;
      var nen = P.y && !/^GRF /.test(P.y.lv);
      return { ho: P.lai ? s.ho || '' : '', k: k, hoi: !mot && !s.k && !doan, theo: s.k || !D0.cu ? '' : D0.cu + ' (' + tien(D0.hp) + ')', ny: ny, ud: g[1], hp: hp || 0, tl: tl || 0, thieuTl: s.tl == null && tl0 === '', giam: giam, nhan: s.nhan || '', tong: Math.max(0, (hp || 0) + (tl || 0) - giam), chuTl: P.lai && !tl ? 'Peekaboo hỗ trợ' + (s.ho ? ' ' + tien(s.ho) : '') : nen && i > 0 && !tl ? 'Đã đóng ở khóa A' : '', nd: khongDau(tenDu(h.ten)).replace(/[()]/g, '') + ' ' + P.moi };
    }
    function chuPhi(f) {
      return ['Học phí: ' + tien(f.hp) + (f.k === 'ud' && f.ny ? ' (giá ưu đãi, giá niêm yết ' + tien(f.ny) + ')' : ''), 'Tài liệu: ' + (f.tl ? tien(f.tl) : f.chuTl ? f.chuTl.replace(/^Đã/, 'đã') : '0 đ'), f.giam ? 'Giảm thêm: ' + tien(f.giam) : '', 'Tổng cộng: ' + tien(f.tong), f.nhan].filter(Boolean).join('\n');
    }
    /* ---- chữ ---- */
    function dien(t, m) { Object.keys(m).forEach(function (k) { t = t.split('[' + k + ']').join(m[k]); }); return t.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim(); }
    function bo(P) {
      var y = P.y || { lv: '', a: '' }, g = goc(y.lv), i = 'ABC'.indexOf(y.a), pre = /^PRE /.test(y.lv), kids = /KIDS/.test(y.lv), tk = String(mauOf('tk') || '').trim(), nen = kids ? [] : pre ? ['PRE STARTERS A', 'PRE STARTERS B', 'STARTERS A', 'STARTERS B', 'STARTERS C'] : ['A', 'B', 'C'].map(function (a) { return g + ' ' + a; }), on = ['A', 'B', 'C'].map(function (a) { return 'GRF ' + (pre ? 'STARTERS' : g) + ' ' + a; });
      return { 'Khóa cũ': P.cu, 'Khóa mới': P.moi || '…', 'Cấp độ mới': g || '…', 'Cấp độ': g, 'Ngày học mới': P.ngay || '…', 'Thứ, giờ học': P.lich || '…', 'Số buổi': P.buoi,
        'Lộ trình ôn thi': i > 0 ? 'Đây là khóa thứ ' + (i + 1) + ' trong 3 khóa ôn thi ' + g + ', gồm ' + P.buoi + ' buổi.' : 'Lộ trình ôn thi ' + g + ' có 3 khóa, mỗi khóa ' + P.buoi + ' buổi:\n' + on.join('\n'),
        'Chặng ôn thi': i > 0 ? 'tiếp tục giai đoạn ôn thi' : 'bước vào giai đoạn ôn thi', 'Tiêu đề': P.kieu === 'cap' ? 'THÔNG BÁO LÊN CẤP ĐỘ MỚI' : 'THÔNG BÁO KẾT KHÓA',
        'Kết quả': /^GRF /.test(P.khoaCu) ? 'xuất sắc bài thi chuyển cấp vừa rồi' : 'chương trình ' + P.khoaCu.replace(/ [A-D]$/, ''),
        'Lộ trình cấp độ': kids ? '' : 'Peekaboo xin gửi ba mẹ lộ trình học ' + (pre ? 'STARTERS' : g) + ' để ba mẹ theo dõi quá trình học của con. Chương trình gồm ' + (nen.length + 3) + ' khóa (' + nen.length + ' khóa nền tảng và 3 khóa ôn thi), mỗi khóa ' + P.buoi + ' buổi.\nKhóa nền tảng: ' + nen.join(', ') + '\nKhóa ôn thi: ' + on.join(', '),
        'Lưu ý ôn thi': kids ? '' : 'Lưu ý: các khóa ôn thi có bài test cuối khóa để đánh giá. Nếu đạt từ 80% trở lên, các con có thể vượt cấp độ. Vì vậy, các con duy trì đầy đủ bài tập về nhà kết hợp luyện đề trên web nhé.',
        'Trang tự học': /^GRF /.test(y.lv) ? 'Trang luyện đề Peekaboo Cambridge, ba mẹ bấm vào link: ' + WEB + 'cambridge/' : 'Góc tự học tại nhà cho con, ba mẹ bấm vào link: ' + WEB + 'goc-tu-hoc/',
        'Tài khoản luyện đề': tk && !kids ? 'Tài khoản luyện đề, ba mẹ bấm vào link:\n' + tk : '' };
    }
    function tinNhom(P) { return dien(mauOf(P.kieu), bo(P)); }
    function loiKq(P, q) {
      var a = P.y ? P.y.a : '';
      return (a === 'C' ? 'Con đã tiến thêm một chặng trong chương trình ôn thi. Con tiếp tục lên khóa C, khóa cuối của chương trình,' : 'Con tiếp tục học theo chương trình, lên khóa ' + a) + ' để cải thiện kĩ năng ' + q.kem + '. Ngoài việc hoàn thành chương trình học, con cố gắng vào website luyện thi của Peekaboo để luyện thêm phần ' + q.kem + ' nhé:';
    }
    function tinRieng(P, h) { var q = P.q, f = phiOf(P, h), m = bo(P); if (q) { m['Cấp độ thi'] = q.cap; m['Điểm Nghe'] = chuDiem(q.d[0]); m['Điểm Đọc'] = chuDiem(q.d[1]); var len = CAPS[CAPS.indexOf(q.cap) + 1]; m['Đích đến'] = len ? 'lên cấp độ ' + len : 'hoàn thành chương trình'; m['Tên cấp độ'] = tenCap(q.cap); m['Kĩ năng cần luyện'] = q.kem; m['Hỗ trợ tài liệu'] = f.ho ? 'Ở khóa học này, Peekaboo sẽ hỗ trợ chi phí tài liệu: ' + tien(f.ho) + '.' : ''; m['Lời nhắn kết quả'] = q.dat ? '' : loiKq(P, q); } m['Tên bé'] = tenDu(h.ten); m['Học phí'] = chuPhi(f); m['Nội dung chuyển khoản'] = f.nd; m['Link góp ý'] = WEB + 'gop-y/' + (GY[P.L.id.trim() + '|' + h.ten] ? '?b=' + GY[P.L.id.trim() + '|' + h.ten] : ''); return themHang(P, h, dien(String(mauOf(!q ? 'rieng' : !q.dat ? P.lai ? 'lai' : 'duoi' : q.len ? 'dau' : 'rieng')).split(KS).join('[Link góp ý]'), m)); }
    /* ---- ảnh ---- */
    function anhNhom(P) {
      var y = P.y || { lv: '', a: '' }, g = goc(y.lv), i = tang(P.khoa), all = i < 0 ? [] : PKVe.LV[i][2], cung = all.filter(function (k) { return k.replace(/ [A-D]$/, '') === y.lv; }), pre = /^PRE /.test(y.lv), kids = /KIDS/.test(y.lv), hai = P.kieu === 'cap' && !pre && !kids, tk = String(mauOf('tk') || '').trim();
      var khoa = hai ? all.filter(function (k) { return k.replace(/ [A-D]$/, '').replace(/^GRF /, '') === g; }) : cung;
      return PKVe.nhom({ kieu: P.kieu, tua: { nen: ['Chúc mừng', 'các con!'], on: ['Bước vào', 'khóa ôn thi!'], cap: ['Lên cấp độ mới!'] }[P.kieu === 'on' && y.a !== 'A' ? 'nen' : P.kieu], phu: P.kieu === 'cap' ? /^GRF /.test(P.khoaCu) ? 'Các con đã hoàn thành xuất sắc bài thi chuyển cấp' : 'Các con đã hoàn thành chương trình ' + P.khoaCu.replace(/ [A-D]$/, '') : 'Các con đã hoàn thành khóa học',
        cu: P.cu, moi: P.moi || '…', ngay: P.ngay, lich: P.lich, buoi: P.buoi, khoa: khoa, at: khoa.indexOf(P.khoa), tenLt: P.kieu === 'on' ? 'Lộ trình ôn thi ' + g + ' 3 khóa' : hai ? 'Lộ trình ' + g + ' 6 khóa' : /^GRF /.test(y.lv) ? 'Lộ trình ' + y.lv : 'Lộ trình nền tảng ' + y.lv,
        y: P.kieu === 'on' ? ['Test đề cuối mỗi khóa, đạt từ 80% các kĩ năng có thể vượt cấp độ'].concat(tk ? ['Tài khoản luyện đề có trong Góc tự học tại nhà'] : []) : hai ? ['Khóa ôn thi có test cuối khóa, đạt từ 80% có thể vượt cấp độ'] : ['Làm đầy đủ bài tập trong khóa', 'Quay bài luyện tập Kids A-Z', 'Tích lũy kiến thức cho cấp độ sau'], qr: /^GRF /.test(y.lv) ? 'cambridge' : 'tu-hoc', chuQr: /^GRF /.test(y.lv) ? ['Quét mã luyện đề', 'Peekaboo Cambridge'] : ['Quét mã vào', 'Góc tự học tại nhà'], cuoi: P.kieu === 'cap' ? 'Ba mẹ cần hỗ trợ, nhắn Anh Ngữ Peekaboo nhé^^' : 'Peekaboo chúc các con chăm ngoan, học giỏi^^' });
    }
    function anhRieng(P, h) {
      var f = phiOf(P, h), q = P.q;
      return PKVe.rieng({ diem: q && q.d, dau: q && q.dat && q.len || '', nhanXet: !q ? '' : q.dat ? 'Con hoàn thành xuất sắc' + (q.len ? ' và được lên ' + (/C$/.test(P.khoaCu) ? '' : 'thẳng ') + 'cấp độ ' + q.len : ' bài test cuối khóa') + '!' : P.lai ? 'Con tiếp tục ôn thi ' + tenCap(q.cap) + ' để củng cố thêm kĩ năng ' + q.kem + ' nhé!' : 'Con lên khóa ' + (P.y ? P.y.a : '') + ' để cải thiện kĩ năng ' + q.kem + ' nhé!', lai: P.lai ? 'Tiếp tục ôn thi ' + P.moi : '', ten: tenDu(h.ten), cu: P.cu, xong: daHoc(h.ten, P.khoa, P.L.id.trim()), moi: P.khoa, chuMoi: 'sắp học', phi: { lop: P.moi, ngay: P.ngay, lich: P.lich, buoi: P.buoi, ny: f.ny, hp: f.hp, uu: f.k === 'ud' && !!f.ny, tl: f.tl, chuTl: f.chuTl, giam: f.giam, tong: f.tong, nd: f.nd, nhan: f.nhan } });
    }

    /* ---- khung ảnh + nút dùng chung ---- */
    function hop(ve, tenFile, tin) {
      var img = el('img', { class: 'pkq-v', alt: 'Ảnh phiếu' }), msg = el('p', { class: 'm', role: 'status' }), blob = null, lan = 0, url = '';
      var N = function (c, t, f) { var b = el('button', { type: 'button', class: c }, [t]); b.onclick = f; return b; }, cho = function () { return blob ? Promise.resolve(blob) : Promise.reject(new Error('Ảnh chưa vẽ xong, đợi chút nhé.')); }, loi = function (e) { msg.textContent = '⚠️ ' + (e && e.message || 'Chưa làm được, thử lại nhé.'); };
      var tai = N('c', '⬇️ Tải ảnh', function () { cho().then(function (b) { var a = el('a', { href: URL.createObjectURL(b), download: tenFile() }); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 9e3); msg.textContent = '✅ Đã tải ảnh.'; }).catch(loi); });
      var cop = window.ClipboardItem ? N('', '🖼 Chép ảnh', function () { cho().then(function (b) { return navigator.clipboard.write([new ClipboardItem({ 'image/png': b })]); }).then(function () { msg.textContent = '✅ Đã chép ảnh, dán vào Zalo nhé.'; }).catch(function () { loi(new Error('Máy này không chép ảnh được, bấm Tải ảnh nhé.')); }); }) : null;
      var chia = navigator.canShare && navigator.maxTouchPoints ? N('', '📤 Chia sẻ', function () { cho().then(function (b) { var f = new File([b], tenFile(), { type: 'image/png' }); if (!navigator.canShare({ files: [f] })) throw new Error('Máy này không chia sẻ ảnh được, bấm Tải ảnh nhé.'); if (tin) navigator.clipboard.writeText(tin()).catch(function () {}); return navigator.share({ files: [f] }); }).then(function () { msg.textContent = tin ? '✅ Tin nhắn cũng đã chép sẵn, dán vào Zalo sau khi gửi ảnh.' : ''; }).catch(function (e) { if (e && e.name !== 'AbortError') loi(e); }); }) : null;
      function lai() { var n = ++lan; blob = null; return ve().then(function (c) { return new Promise(function (ok) { c.toBlob(ok, 'image/png'); }); }).then(function (b) { if (n !== lan) return; blob = b; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(b); img.src = url; }).catch(function (e) { if (n === lan) loi(e); }); }
      return { img: img, nut: [tai, cop, chia].filter(Boolean), msg: msg, lai: lai, N: N };
    }
    function hopThoai(nhan) {
      if (!document.getElementById('pkq-css')) document.head.append(el('style', { id: 'pkq-css' }, [css])); X.cssHs();
      var d = el('dialog', { class: 'pkq', 'aria-label': nhan }), x = el('button', { type: 'button', class: 'pkq-x', 'aria-label': 'Đóng' }, ['✕']), t = el('div', { class: 'pkq-i' }); d.append(x, t); d.addEventListener('close', function () { d.remove(); }); document.body.append(d); d.showModal(); return { d: d, x: x, t: t };
    }
    /* ô bấm thêm / bỏ dấu tích của 1 bé */
    function oTich(ten, moi, lop, xong, ghi) {
      var box = el('div', { class: 'pkq-c' });
      (function ve() {
        var co = daHoc(ten, moi, lop); box.textContent = '';
        PKVe.LV.forEach(function (l) { box.append(el('div', {}, [el('b', {}, [l[0]])].concat(l[2].map(function (k) {
          var b = el('button', { type: 'button', 'aria-pressed': String(!!co[k]) }, [(co[k] ? '✓ ' : '') + PKVe.dep(k)]); b.disabled = k === moi;
          b.onclick = function () { var v = {}; v[k] = co[k] ? 0 : 1; b.disabled = true; ghi('be:' + ten, v).then(function () { ve(); xong(); }, function () { b.disabled = false; }); }; return b;
        })))); });
      })();
      return box;
    }

    /* ===== Phiếu của 1 lớp ===== */
    /* link góp ý riêng từng bé: phụ huynh mở ra thấy sẵn tên con, lớp, giáo viên. Chưa lấy được thì dùng link chung, phụ huynh tự ghi tên con */
    function linkGy(L) {
      var id = L.id.trim(), c = X.lopTT(L).c, be = X.hsOf(L).filter(function (h) { return !h.off && !GY[id + '|' + h.ten]; }); if (!be.length) return Promise.resolve();
      return X.api({ type: 'gy_link', lop: L.lich, gvl: (c && c.gv) || '', be: be.map(function (h) { return { ten: h.ten, nick: X.nick(h.ten) }; }) }).then(function (j) { Object.keys(j.m || {}).forEach(function (t) { GY[id + '|' + t] = j.m[t]; }); }).catch(function () {});
    }
    function mo(L) {
      var H = hopThoai('Phiếu kết khoá ' + L.lich), T = H.t, tab = '', be = 0, ng = X.nguoiSua(), cho = null, choKhoa = null;
      var bo2 = false; H.x.onclick = function () { xa().then(function () { H.d.close(); }, function () { if (bo2) return H.d.close(); bo2 = true; bao.textContent = 'Phần vừa sửa chưa lưu được. Chọn tên người gửi rồi bấm ✕, hoặc bấm ✕ lần nữa để bỏ phần vừa sửa.'; }); }; H.d.addEventListener('cancel', function (e) { e.preventDefault(); H.x.onclick(); });
      T.append(el('h3', {}, ['📣 Phiếu kết khoá · ' + L.lich]), el('p', { class: 'm' }, ['Đang tải…']));
      Promise.all([kho(), linkGy(L), HANG ? null : taiHang()]).then(ve, function (e) { T.lastChild.textContent = '⚠️ ' + e.message; T.lastChild.className = 'pkq-l'; });
      var bao = el('p', { class: 'pkq-l', role: 'alert' });
      function gui(khoa, v) {
        if (ng && !ng.ok()) { bao.textContent = 'Chọn tên người gửi trước nhé.'; H.d.scrollTop = 0; return Promise.reject(new Error('ten')); }
        var o = { type: 'phieu_luu', khoa: khoa, v: v }; if (ng) ng.add(o); bao.textContent = '';
        return X.api(o).then(function (j) { if (!j.ok) throw new Error(j.error === 'missing name' ? X.OLD : j.error); KHO[khoa] = j.v; return j.v; }).catch(function (e) { bao.textContent = '⚠️ ' + (e.message || 'Chưa lưu được, thử lại nhé.'); H.d.scrollTop = 0; throw e; });
      }
      /* sửa ô nào thì xem ngay, lưu khi bấm Đã gửi, Lưu, đổi bé hoặc đóng */
      function doi(k, v) { choKhoa = 'lop:' + L.id.trim(); cho = cho || {}; cho[k] = v; var S = KHO[choKhoa] = Object.assign({}, KHO[choKhoa]); if (v === null) delete S[k]; else S[k] = v; }
      function xa() { if (!cho) return Promise.resolve(); var v = cho; cho = null; return gui(choKhoa, v).catch(function (e) { cho = Object.assign(v, cho || {}); throw e; }); }
      function daGui(P, k) { return P.S['gui|' + k]; }
      function ve() {
        var P = tinh(L), n = P.ds.filter(function (h) { return daGui(P, h.ten); }).length, xongN = !!daGui(P, ''), thi = /^GRF /.test(P.khoaCu) && P.ds.length > 0, co = thi ? P.ds.filter(function (h) { return ketQua(P, h); }).length : 0, so1 = thi ? 1 : 0; tab = tab || (thi && !n ? 'diem' : 'nhom'); T.textContent = '';
        var tabs = el('div', { class: 'pkq-t', role: 'tablist' }, (thi ? [['diem', (co === P.ds.length ? '✓ ' : '1. ') + 'Nhập điểm · ' + co + '/' + P.ds.length]] : []).concat([['nhom', (xongN ? '✓ ' : so1 + 1 + '. ') + 'Nhóm lớp'], ['rieng', so1 + 2 + '. Riêng phụ huynh · ' + n + '/' + P.ds.length]], X.D().role === 'admin' ? [['mau', '⚙️ Mẫu phiếu']] : []).map(function (t) { var b = el('button', { type: 'button', role: 'tab', 'aria-selected': String(t[0] === tab) }, [t[1]]); b.onclick = function () { xa().then(function () { tab = t[0]; ve(); }, function () {}); }; return b; }));
        T.append(el('h3', {}, ['📣 Phiếu kết khoá · ' + L.lich]), el('p', { class: 'm' }, [P.o.k === 'd' ? 'Lớp đã kết khoá' : P.o.t ? 'Buổi ' + P.o.n + '/' + P.o.t : '', ' · ' + P.ds.length + ' bé · khoá mới ' + (P.moi || 'chưa rõ') + (P.N || !P.moi ? '' : ' (chưa tạo lớp)')]), tabs, bao);
        if (ng && tab !== 'mau') { ng.box.className = 'f'; ng.box.firstChild.textContent = 'Người gửi (bắt buộc)'; T.append(ng.box); }
        if (tab === 'mau') return mauUi(T, L, gui);
        tab === 'diem' ? diem(P) : tab === 'rieng' ? rieng(P) : nhom(P);
      }
      function o(nhan, v, xong, a) { var i = el('input', Object.assign({ type: 'text', autocomplete: 'off' }, a || {})); i.value = v; i.onchange = function () { xong(i.value.trim()); }; return el('label', { class: 'f' }, [el('span', {}, [nhan]), i]); }
      function khoaMoi(P, lai) {
        var f = function (k) { return function (v) { doi(k, v || null); lai(); }; };
        return el('div', { class: 'pkq-f' }, [o('Khoá mới', P.moi, function (v) { v = v.toUpperCase(); if (v && !X.cut(v)) { bao.textContent = 'Tên khoá mới ghi như FLYERS B20 nhé.'; return; } bao.textContent = ''; doi('moi', v || null); lai(); }), o('Ngày học khoá mới', P.ngay, f('ngay'), { placeholder: '27/12' }), o('Lịch học', P.lich, f('lich'), { placeholder: 'T7, CN 14:00' }), o('Số buổi', P.buoi, function (v) { doi('buoi', so(v) || null); lai(); }, { inputmode: 'numeric' })]);
      }
      function tinBox(chu, k, lai) {
        var ta = el('textarea', { 'aria-label': 'Tin nhắn' }), r = el('p', { class: 'm', role: 'status' }), S = KHO['lop:' + L.id.trim()] || {}; ta.value = S['txt|' + k] != null ? S['txt|' + k] : chu;
        ta.onchange = function () { doi('txt|' + k, ta.value.trim() && ta.value !== chu ? ta.value : null); };
        var c = el('button', { type: 'button', class: 'c' }, ['📋 Chép tin nhắn']); c.onclick = function () { navigator.clipboard.writeText(ta.value).then(function () { r.textContent = '✅ Đã chép tin nhắn.'; }, function () { ta.focus(); ta.select(); r.textContent = 'Đã chọn sẵn chữ, bấm chép trên máy nhé.'; }); };
        var m = S['txt|' + k] != null ? el('button', { type: 'button' }, ['↩️ Lấy lại theo mẫu']) : null; if (m) m.onclick = function () { doi('txt|' + k, null); lai(); };
        return { ta: ta, box: el('section', { class: 'pkq-b' }, [el('h4', {}, ['Tin nhắn']), ta, el('div', { class: 'pkq-a' }, [c, m].filter(Boolean)), r]) };
      }
      function nutGui(P, k, chu, sau) {
        var g = daGui(P, k), b = el('button', { type: 'button', class: g ? '' : 'y' }, [g ? '↩️ Đánh dấu chưa gửi' : chu]);
        b.onclick = function () { b.disabled = true; var v = Object.assign({}, cho || {}); cho = null; v['gui|' + k] = g ? null : { t: 1 }; gui('lop:' + L.id.trim(), v).then(function () { if (!g && sau) sau(); ve(); H.d.scrollTop = 0; }, function () { delete v['gui|' + k]; if (Object.keys(v).length) { cho = v; choKhoa = 'lop:' + L.id.trim(); } b.disabled = false; }); }; return b;
      }
      function dong(P, k) { var g = daGui(P, k); return g ? el('p', { class: 'pkq-r' }, ['✓ Đã gửi · ' + [g.ng === 'Tổng' ? '' : g.ng, g.luc].filter(Boolean).join(' · ')]) : null; }
      function nhom(P) {
        var khac = P.ds.map(function (h) { var Q = cua(P, h); return Q.khac ? (h.ten.match(/\(([^)]+)\)/) || [0, h.ten])[1] + ' (' + Q.khoa + ')' : ''; }).filter(Boolean);
        var t = tinBox(tinNhom(P), '', ve), h = hop(function () { return anhNhom(tinh(L)); }, function () { return 'Nhom lop ' + L.lich + '.png'; }, function () { return t.ta.value; });
        T.append(dong(P, '') || '', el('div', { class: 'pkq-g' }, [el('div', {}, [el('section', { class: 'pkq-b' }, [el('h4', {}, ['Khoá mới']), khoaMoi(P, ve), khac.length ? el('p', { class: 'pkq-w' }, [khac.length + ' bé có khoá mới khác cả lớp: ' + khac.join(', ') + '. Xem lại câu “lên khóa mới” trong tin trước khi gửi nhóm nhé.']) : '']), t.box]),
          el('section', { class: 'pkq-b' }, [el('h4', {}, ['Ảnh gửi nhóm lớp']), h.img, el('div', { class: 'pkq-a' }, h.nut.concat([nutGui(P, '', '✓ Đã gửi nhóm lớp', function () { tab = 'rieng'; })])), h.msg])])); h.lai();
      }
      /* bảng nhập số câu đúng của cả lớp ôn thi; tin và ảnh từng bé tự đổi theo kết quả */
      function chuKq(P, h) { var Q = cua(P, h), q = Q.q; return !q ? ['', 'Chưa nhập điểm'] : q.dat ? ['d', q.len ? '🎉 Xuất sắc, lên ' + q.len : '🎉 Đạt cả hai kĩ năng'] : ['l', (q.lai ? 'Học lại ' : 'Lên ') + q.khoa + ', luyện thêm ' + q.kem]; }
      function diem(P) {
        var M = toiDa(P), lop = 'lop:' + L.id.trim(), veKq = [], r = el('p', { class: 'm', role: 'status' }), dat = function (h, k, v) { var x = Object.assign({}, (KHO[lop] || {})['be|' + h.ten]); if (v === '') delete x[k]; else x[k] = v; doi('be|' + h.ten, Object.keys(x).length ? x : null); if ((KHO[lop] || {})['txt|' + h.ten] != null) doi('txt|' + h.ten, null); };
        var oSo = function (nhan, v, f) { var i = el('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', maxlength: 3, 'aria-label': nhan }); i.value = v == null ? '' : v; i.onchange = function () { f(i); }; return i; };
        var toi = ['Nghe', 'Đọc'].map(function (t, j) { return el('label', {}, [t, oSo('Số câu tối đa ' + t, M[j], function (i) {
          var v = so(i.value), qua = P.ds.some(function (h) { return ((P.S['be|' + h.ten] || {})[j ? 'doc' : 'ng'] || 0) > v; }), m = toiDa(tinh(L)); if (!v || qua) { r.textContent = !v ? 'Số câu tối đa phải lớn hơn 0.' : 'Có bé đang nhiều câu đúng hơn số này, xem lại giúp nhé.'; i.value = m[j]; return; } r.textContent = ''; m[j] = v; doi('max', m); P = tinh(L); P.ds.forEach(function (h) { if (P.S['txt|' + h.ten] != null) doi('txt|' + h.ten, null); }); veKq.forEach(function (f) { f(); }); })]); });
        var bang = el('div', { class: 'pkq-d', role: 'table', 'aria-label': 'Điểm bài test cuối khoá' }, P.ds.map(function (h) {
          var s = P.S['be|' + h.ten] || {}, ten = X.nick(h.ten) || X.bare(h.ten), pt = [el('em'), el('em')], kq = el('span', { class: 'kq', role: 'cell' });
          var cap = function () { var Q = tinh(L), x = Q.S['be|' + h.ten] || {}, m = toiDa(Q), c = chuKq(Q, h); [x.ng, x.doc].forEach(function (n, j) { pt[j].textContent = n == null ? '' : Math.floor(n * 100 / m[j]) + '%'; pt[j].className = n == null ? '' : n * 5 >= m[j] * 4 ? 'd' : 'l'; }); kq.className = 'kq ' + c[0]; kq.textContent = c[1]; }; veKq.push(cap);
          var nhap = ['ng', 'doc'].map(function (k, j) { return el('span', { class: 'o', role: 'cell' }, [el('small', {}, [j ? 'Đọc' : 'Nghe']), oSo((j ? 'Đọc' : 'Nghe') + ' của ' + ten, s[k], function (i) { var v = so(i.value), m = toiDa(tinh(L))[j]; if (v !== '' && v > m) { r.textContent = ten + ': ' + (j ? 'Đọc' : 'Nghe') + ' tối đa ' + m + ' câu.'; i.value = ''; v = ''; } else r.textContent = ''; dat(h, k, v); cap(); }), pt[j]]); }); cap();
          return el('div', { role: 'row' }, [el('b', { role: 'cell' }, [tenDu(h.ten)])].concat(nhap, [kq]));
        }));
        var luu = el('button', { type: 'button', class: 'c' }, ['💾 Lưu điểm, sang Nhóm lớp']); luu.onclick = function () { luu.disabled = true; xa().then(function () { tab = 'nhom'; ve(); H.d.scrollTop = 0; }, function () { luu.disabled = false; }); };
        T.append(el('section', { class: 'pkq-b' }, [el('h4', {}, ['Điểm bài test cuối khoá']), el('div', { class: 'pkq-dm' }, [el('span', {}, ['Số câu tối đa:'])].concat(toi, [el('span', { class: 'm' }, ['Đạt khi mỗi kĩ năng từ 80%'])])), bang, r, el('p', { class: 'm', style: 'margin-top:8px' }, ['Điểm chỉ nằm trong tin và ảnh riêng từng bé, không vào nhóm lớp.']), el('div', { class: 'pkq-a' }, [luu])]));
      }
      function rieng(P0) {
        var P = P0;
        if (!P.ds.length) { T.append(el('p', { class: 'm' }, ['Lớp này chưa có bé nào trong danh sách.'])); return; } if (be >= P.ds.length) be = 0;
        var h = P.ds[be]; P = cua(P0, h); var F = phiOf(P, h), t = tinBox(tinRieng(P, h), h.ten, ve), s = P.S['be|' + h.ten] || {}, doiBe = function (k, v) { var x = Object.assign({}, (KHO['lop:' + L.id.trim()] || {})['be|' + h.ten]); if (v === '' || v === null) delete x[k]; else x[k] = v; doi('be|' + h.ten, Object.keys(x).length ? x : null); ve(); };
        var ds = el('div', { class: 'pkq-k', role: 'group', 'aria-label': 'Chọn bé' }, P.ds.map(function (x, i) { var f = phiOf(cua(P0, x), x), g = daGui(P, x.ten), b = el('button', { type: 'button', class: g ? 'ok' : '', 'aria-pressed': String(i === be) }, [(g ? '✓ ' : '') + (X.nick(x.ten) || X.bare(x.ten)), el('em', { class: f.hoi ? 'q' : f.k === 'ud' ? 'u' : '' }, [f.hoi ? 'Chọn giá' : f.k === 'ud' ? 'Ưu đãi' : 'Niêm yết'])]); b.onclick = function () { xa().then(function () { be = i; ve(); }, function () {}); }; return b; }));
        var muc = el('div', { class: 'pkq-m', role: 'group', 'aria-label': 'Mức học phí' }, [['ud', 'Ưu đãi', F.ud], ['ny', 'Niêm yết', F.ny]].map(function (m) { var b = el('button', { type: 'button', 'aria-pressed': String(!F.hoi && F.k === m[0]) }, [m[1], el('small', {}, [m[2] ? tien(m[2]) : m[0] === 'ud' ? 'không có' : 'chưa có giá'])]); b.disabled = !m[2]; b.onclick = function () { doiBe('k', m[0]); }; return b; }));
        var n = P.N && X.D().hs.filter(function (x) { return x.lop.trim() === P.N.id.trim() && kk(x.ten) === kk(h.ten) && !x.off; })[0], lech = n && n.phai !== F.tong ? el('p', { class: 'pkq-w' }, ['DS HS đang ghi phải thu ' + tien(n.phai) + ' cho lớp ' + P.N.lich + '. ']) : null;
        if (lech) { var u = el('button', { type: 'button' }, ['Sửa DS HS thành ' + tien(F.tong)]); lech.append(u); u.onclick = function () { if (ng && !ng.ok()) { bao.textContent = 'Chọn tên người gửi trước nhé.'; return; } u.disabled = true; var q = { type: 'hs_fee', ten: n.ten, lop: n.lop, row: n.row, hp: F.hp, tl: F.tl, giam: F.giam }; if (ng) ng.add(q); X.api(q).then(function (j) { if (!j.ok) throw new Error(j.error); Object.keys(j.hs).forEach(function (k) { n[k] = j.hs[k]; }); ve(); }).catch(function (e) { u.disabled = false; bao.textContent = '⚠️ ' + (e.message || 'Chưa sửa được.'); }); }; }
        var a = hop(function () { return anhRieng(cua(tinh(L), h), h); }, function () { return khongDau((X.nick(h.ten) || X.bare(h.ten)) + ' ' + P.moi) + '.png'; }, function () { return t.ta.value; }), sdt = String(h.sdt || '').replace(/[^\d+]/g, '').match(/^(?:\+?84|0)\d{9}/);
        var thi = /^GRF /.test(P.khoaCu), c = chuKq(P0, h), fb = function (k) { return function (v) { bao.textContent = ''; doiBe(k, v); }; };
        var khoi = !thi && !P.khac ? null : el('section', { class: 'pkq-b' }, [el('h4', {}, ['Khoá mới của ' + (X.nick(h.ten) || X.bare(h.ten))]), thi ? el('p', { class: 'pkq-kq ' + c[0] }, [c[1] + (P.q ? ' · Nghe ' + chuDiem(P.q.d[0]) + ', Đọc ' + chuDiem(P.q.d[1]) : '')]) : null,
          el('div', { class: 'pkq-f' }, [o('Khoá mới', P.moi, function (v) { v = v.toUpperCase(); if (v && !X.cut(v)) { bao.textContent = 'Tên khoá mới ghi như FLYERS B20 nhé.'; return; } fb('moi')(v); }), o('Ngày học khoá mới', P.ngay, fb('ngay'), { placeholder: '27/12' }), o('Lịch học', P.lich, fb('lich'), { placeholder: 'T7, CN 14:00' })]),
          P.khac && (!P.ngay || !P.lich) ? el('p', { class: 'pkq-w' }, ['Khoá mới của bé khác cả lớp. Xem lại tên lớp và nhập ngày học, lịch học nhé.']) : null].filter(Boolean));
        var sua = el('details', {}, [el('summary', {}, ['✏️ Sửa dấu tích lộ trình của bé'])]); sua.ontoggle = function () { if (sua.open && sua.children.length < 2) sua.append(oTich(h.ten, P.khoa, L.id.trim(), a.lai, gui)); };
        T.append(ds, dong(P, h.ten) || '', el('div', { class: 'pkq-g' }, [el('div', {}, [khoi || '', el('section', { class: 'pkq-b' }, [el('h4', {}, ['Học phí của ' + (X.nick(h.ten) || X.bare(h.ten))]),
          F.hoi ? el('p', { class: 'pkq-w' }, ['Khoá vừa rồi bé đóng ' + tien(h.hp) + ', không khớp giá nào. Chọn Ưu đãi hoặc Niêm yết giúp nhé.']) : F.theo ? el('p', { class: 'm' }, ['Khoá vừa rồi bé đóng ' + tien(h.hp) + ' nên web lấy mức giá theo khoá ' + F.theo + '.']) : null, muc, el('div', { class: 'pkq-f' }, [P.lai ? o('Peekaboo hỗ trợ tài liệu', F.ho ? tien(F.ho) : '', function (v) { doiBe('ho', so(v)); }, { inputmode: 'numeric', placeholder: 'Nhập số tiền' }) : o('Tài liệu' + (F.chuTl ? ' (khoá ' + P.y.a + ' không thu)' : ''), tien(F.tl), function (v) { doiBe('tl', so(v)); }, { inputmode: 'numeric' }), o('Giảm thêm', tien(F.giam), function (v) { doiBe('giam', so(v) || ''); }, { inputmode: 'numeric' })]),
          P.lai && !F.ho ? el('p', { class: 'pkq-w' }, ['Bé học lại nên không thu tài liệu. Nhập số tiền Peekaboo hỗ trợ để tin nhắn và ảnh hiện đủ.']) : null, F.thieuTl ? el('p', { class: 'pkq-w' }, ['Chưa có giá tài liệu ' + P.khoa + ', nhập vào ô Tài liệu nhé.']) : null, el('div', { style: 'margin-top:10px' }, [o('Lời nhắn thêm trên phiếu', F.nhan, function (v) { doiBe('nhan', v.slice(0, 70)); }, { maxlength: 70 })]), el('p', { class: 'pkq-s' }, ['Tổng cộng', el('b', {}, [tien(F.tong)])]), lech].filter(Boolean)), t.box]),
          el('section', { class: 'pkq-b' }, [el('h4', {}, ['Ảnh gửi phụ huynh']), a.img, sua, el('div', { class: 'pkq-a' }, a.nut.concat(sdt ? [el('a', { href: 'https://zalo.me/' + sdt[0].replace(/^\+?84/, '0'), target: '_blank', rel: 'noopener noreferrer' }, ['Mở Zalo'])] : [], [nutGui(P, h.ten, '✓ Đã gửi, sang bé tiếp', function () { var S = KHO['lop:' + L.id.trim()] || {}; for (var k = 1; k <= P.ds.length; k++) { var j = (be + k) % P.ds.length; if (!S['gui|' + P.ds[j].ten]) { be = j; break; } } })])), a.msg])])); a.lai();
      }
    }

    /* ===== ⚙️ Mẫu phiếu dùng chung (chỉ tài khoản Tổng) ===== */
    var muc = 'nen';
    function mauUi(T, L, gui) {
      var box = el('div'); T.append(el('p', { class: 'm' }, ['Lưu xong, các phiếu chưa sửa tay sẽ dùng mẫu mới.']), box);
      (function ve(t) {
        box.textContent = ''; var bar = el('div', { class: 'pkq-t', style: 'margin-bottom:12px' }, Object.keys(TEN).map(function (k) { var b = el('button', { type: 'button', 'aria-selected': String(k === muc) }, [TEN[k]]); b.onclick = function () { muc = k; ve(); }; return b; })), r = el('p', { class: 'm', role: 'status' }, [t || '']), luu = el('button', { type: 'button', class: 'c' }, ['💾 Lưu']), lai = el('button', { type: 'button' }, ['↩️ Về mẫu ban đầu']), doc;
        if (muc === 'gia') {
          var I = {}, i = function (v) { var x = el('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off' }); x.value = v === '' ? '' : Number(v).toLocaleString('vi-VN'); return x; };
          var tb = el('table', { class: 'pkq-q' }, [el('tr', {}, ['Cấp độ', 'Niêm yết', 'Ưu đãi', 'Tài liệu A', 'Tài liệu B', 'Tài liệu C'].map(function (x) { return el('th', {}, [x]); }))].concat(Object.keys(GIA).map(function (lv) { var g = giaOf(lv); I[lv] = [i(g[0]), i(g[1]), i(g[2][0]), i(g[2][1]), i(g[2][2])]; return el('tr', {}, [el('td', {}, [lv])].concat(I[lv].map(function (x) { return el('td', {}, [x]); }))); })));
          box.append(bar, el('section', { class: 'pkq-b' }, [el('p', { class: 'm' }, ['Ô tài liệu để trống = chưa có giá, web sẽ nhắc nhập ở phiếu của bé. Ô ưu đãi để trống = cấp độ đó không có ưu đãi.']), el('div', { class: 'pkq-o' }, [tb]), el('div', { class: 'pkq-a' }, [luu, lai]), r]));
          doc = function () { var o = {}; Object.keys(I).forEach(function (lv) { var v = I[lv].map(function (x) { return so(x.value); }); o[lv] = [v[0], v[1], v.slice(2)]; }); return o; };
        } else {
          var ta = el('textarea', { 'aria-label': TEN[muc], style: 'min-height:380px' }), xem = el('div', { style: 'white-space:pre-wrap;overflow-wrap:anywhere;background:#EEF2FF;border-radius:14px;padding:12px 14px;font-weight:600' }); ta.value = mauOf(muc);
          var cap = function () { var P = tinh(L), cu = KHO.mau, h = P.ds[0]; KHO.mau = Object.assign({}, cu); KHO.mau[muc] = ta.value; try { if (/^(duoi|dau|lai)$/.test(muc)) { if (!h) return; var z = muc === 'lai' ? 'C' : 'A'; P.cu = 'GRF FLYERS ' + z + '20'; P.khoaCu = 'GRF FLYERS ' + z; P.S = {}; P.S['be|' + h.ten] = { ng: muc === 'dau' ? 23 : 18, doc: 38, ho: 450000, moi: { dau: 'KET A20', duoi: 'GRF FLYERS B20', lai: 'GRF FLYERS C20' }[muc] }; P = cua(P, h); } else P.kieu = muc === 'tk' ? 'on' : muc; xem.textContent = P.q || muc === 'rieng' ? h ? tinRieng(P, h) : '' : tinNhom(P); } finally { KHO.mau = cu; } }; ta.oninput = cap; cap();
          var chen = el('div', { class: 'pkq-k', style: 'margin-top:10px' }, CHEN[muc].map(function (c) { var b = el('button', { type: 'button' }, ['+ ' + c]); b.onclick = function () { var s = ta.selectionStart, e = ta.selectionEnd; ta.setRangeText('[' + c + ']', s, e, 'end'); ta.focus(); cap(); }; return b; }));
          box.append(bar, el('div', { class: 'pkq-g' }, [el('section', { class: 'pkq-b' }, [el('h4', {}, ['Nội dung mẫu']), muc === 'tk' ? el('p', { class: 'm', style: 'margin-bottom:8px' }, ['Link mở trang tự học, có sẵn tài khoản TAK12, Flyer và cách đăng nhập. Phụ huynh bấm vào là xem được.']) : null, ta, CHEN[muc].length ? el('p', { class: 'm', style: 'margin-top:10px' }, ['Bấm để chèn ô tự điền:']) : null, chen, el('div', { class: 'pkq-a' }, [luu, lai]), r].filter(Boolean)), el('section', { class: 'pkq-b' }, [el('h4', {}, [/^(duoi|dau|lai)$/.test(muc) ? 'Xem thử với điểm minh hoạ' : 'Xem thử với lớp ' + L.lich]), xem])]));
          doc = function () { return ta.value.trim(); };
        }
        luu.onclick = function () { luu.disabled = true; var v = {}; v[muc] = doc(); gui('mau', v).then(function () { ve('✅ Đã lưu mẫu.'); }, function () { luu.disabled = false; }); };
        var chac = false; lai.onclick = function () { if (!chac) { chac = true; lai.textContent = 'Bấm lần nữa để lấy lại mẫu ban đầu'; return; } lai.disabled = true; var v = {}; v[muc] = null; gui('mau', v).then(function () { ve('✅ Đã về mẫu ban đầu.'); }, function () { lai.disabled = false; }); };
      })();
    }

    /* ===== Lộ trình của 1 bé (mở từ thẻ của bé) ===== */
    function loTrinh(h) {
      var ten = X.nick(h.ten) || X.bare(h.ten), H = hopThoai('Lộ trình của ' + ten), T = H.t, ng = X.nguoiSua(), bao = el('p', { class: 'pkq-l', role: 'alert' }), L = X.lopOf(h.lop), k = khoaOf(h.lop), dang = !h.off && L && /^not$/i.test(String(L.tt).trim()) ? k : '';
      H.x.onclick = function () { H.d.close(); }; T.append(el('h3', {}, ['🪜 Lộ trình của ' + ten]), bao);
      function gui(khoa, v) { if (ng && !ng.ok()) { bao.textContent = 'Chọn tên người sửa trước nhé.'; H.d.scrollTop = 0; return Promise.reject(new Error('ten')); } var o = { type: 'phieu_luu', khoa: khoa, v: v }; if (ng) ng.add(o); bao.textContent = ''; return X.api(o).then(function (j) { if (!j.ok) throw new Error(j.error); KHO[khoa] = j.v; }).catch(function (e) { bao.textContent = '⚠️ ' + (e.message || 'Chưa lưu được.'); throw e; }); }
      kho().then(function () {
        var a = hop(function () { return PKVe.rieng({ duoi: tenDu(h.ten) + (dang ? ' · đang học ' + L.lich : ''), xong: daHoc(h.ten, dang), moi: dang, chuMoi: 'đang học' }); }, function () { return 'Lo trinh ' + khongDau(ten) + '.png'; });
        if (ng) { ng.box.className = 'f'; T.append(ng.box); }
        T.append(el('section', { class: 'pkq-b' }, [a.img, el('div', { class: 'pkq-a' }, a.nut), a.msg]), el('section', { class: 'pkq-b' }, [el('h4', {}, ['Bấm vào khoá để thêm hoặc bỏ dấu tích']), oTich(h.ten, dang, '', a.lai, gui)])); a.lai();
      }).catch(function (e) { bao.textContent = '⚠️ ' + e.message; });
    }
    return { mo: mo, loTrinh: loTrinh, tinh: tinh, kho: kho, daHoc: daHoc, phiOf: phiOf, tinNhom: tinNhom, tinRieng: tinRieng, anhNhom: anhNhom, anhRieng: anhRieng, cua: cua, ketQua: ketQua };
  }
  window.PKPhieu = { tao: tao, GIA: GIA, MAU: MAU };
})();
