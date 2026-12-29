/* 🎈 English Club: giờ tự chọn, giáo viên, chủ đề, bài học, bài về nhà, học sinh và link đăng ký cho ba mẹ.
   PKClub.init(EP, u, p): tải các buổi (máy chủ chỉ trả buổi của mình cho giáo viên; Dashboard, Văn phòng thấy hết)
   PKClub.mount(root, { bai: 1 }): danh sách buổi; bai = hiện luôn nội dung bài học (trang lesson-plan/english-club/)
   PKClub.dai(root): dải các buổi sắp tới, nằm trên Lịch dạy · PKClub.tao(): mở ô tạo buổi mới
   PKClub.ngay(d, F): các buổi của ngày d theo bộ lọc F (office/loc.js) · PKClub.o(x): ô buổi trong mục Lớp học hôm nay · PKClub.theo(cb): gọi lại khi các buổi thay đổi
   Apps Script: ec, ec_luu, ec_xoa, ec_kq; tìm bé bằng ph_tim. Trang ba mẹ đăng ký: cau-lac-bo/ */
(function () {
  if (window.PKClub) return;
  var css = '.ec,.ec-dlg{font:500 16px/1.5 Nunito,"Segoe UI",system-ui,sans-serif;color:#22264A}.ec *,.ec-dlg *{box-sizing:border-box;min-width:0}.ec h2,.ec h3,.ec-dlg h2,.ec-dlg h3{font-family:"Baloo 2",Nunito,sans-serif;font-weight:800;color:#32469D;margin:0;line-height:1.2}' +
    '.ec button,.ec-dlg button{font:inherit;color:inherit;cursor:pointer}.ec :focus-visible,.ec-dlg :focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.ec-top{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;margin-bottom:14px}.ec-top h2{font-size:29px;margin-right:auto}.ec>h3{font-size:22px;margin:22px 0 10px}' +
    '.ec .ec-b,.ec-dlg .ec-b{border:0;border-radius:16px;background:#32469D;color:#fff;font-weight:800;padding:9px 18px;min-height:46px;box-shadow:0 4px 0 #1F2D6E}.ec .ec-b.w,.ec-dlg .ec-b.w{background:#fff;color:#32469D;box-shadow:0 0 0 2px #32469D inset}.ec-dlg .ec-b.r{background:#fff;color:#B3203A;box-shadow:0 0 0 2px #B3203A inset}.ec-b:disabled{opacity:.55}' +
    '.ec-c{background:#fff;border:2px solid #f1dfa0;border-radius:22px;padding:14px 18px;margin-bottom:12px;display:grid;grid-template-columns:78px minmax(0,1fr);gap:6px 16px;align-items:start}.ec-d{width:78px;height:78px;border-radius:18px;background:#FFD204;display:grid;place-content:center;text-align:center;font:800 28px/1 "Baloo 2",Nunito,sans-serif}.ec-d small{font:700 14px/1.2 Nunito,sans-serif;display:block}.ec-c.cu .ec-d{background:#ECEEF6;color:#5B5F80}' +
    '.ec-c h3{font-size:23px;overflow-wrap:anywhere}.ec-c p{margin:2px 0 0}.ec-c .ec-act{margin-top:10px}.ec-act{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px}.ec-bai{grid-column:1/-1;border-top:1px solid #f4ecd0;margin-top:8px;padding-top:10px}.ec-tx{white-space:pre-wrap;overflow-wrap:anywhere}.ec-tx a{color:#0B5FA5;font-weight:800}.ec-h{color:#5B5F80;font-size:15px;margin:4px 0}' +
    '.ec-dai{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}.ec-dai:empty{display:none}.ec .ec-ch{border:2px solid #F7921D;background:#FFF1DC;color:#6B3500;border-radius:14px;padding:7px 14px;min-height:44px;font-weight:800;text-align:left}' +
    '.ec-o{border:2px solid #F7921D;background:#FFF1DC;color:#22264A;border-radius:22px;padding:14px 18px;display:flex;flex-direction:column;align-items:flex-start;align-self:start;gap:3px;min-width:0;cursor:pointer;text-align:left;font:500 16px/1.4 Nunito,"Segoe UI",sans-serif}.ec-o h3{font:800 20px/1.25 "Baloo 2",Nunito,sans-serif;margin:0;color:#6B3500}.ec-o p{margin:0;max-width:100%;overflow-wrap:anywhere}.ec-o:focus-visible{outline:3px solid #32469D;outline-offset:2px}' +
    '.ec-dlg{border:0;border-radius:24px;padding:22px;width:min(620px,94vw);max-height:92vh;max-height:92dvh;overflow:auto;box-shadow:0 14px 50px #0005}.ec-dlg::backdrop{background:#1F2D6E88}.ec-dlg h2{font-size:25px;margin-bottom:8px;overflow-wrap:anywhere}.ec-dlg h3{font-size:20px;margin:18px 0 6px}.ec-dlg label.ec-l{display:block;font-weight:800;margin:12px 0 5px}' +
    '.ec-dlg input:not([type=checkbox]),.ec-dlg select,.ec-dlg textarea{width:100%;height:48px;border:2px solid #F2E3A6;border-radius:14px;padding:0 13px;background:#fff;color:#22264A;font:700 16px/1.45 Nunito,sans-serif;-webkit-user-select:text;user-select:text}.ec-dlg textarea{height:auto;padding:10px 13px;resize:vertical;font-weight:600}' +
    '.ec-3{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:12px}.ec-2{display:grid;grid-template-columns:1fr 1fr;gap:12px}.ec-er{color:#B3203A;font-weight:800;margin:10px 0 0}.ec-er:empty{display:none}' +
    '.ec-be{display:flex;align-items:center;gap:10px;border-top:1px solid #f4ecd0;padding:5px 0}.ec-be label{flex:1;display:flex;gap:12px;align-items:center;min-height:44px;cursor:pointer;font-weight:800}.ec-be input{width:26px;height:26px;flex:none;accent-color:#00805F}.ec-be small{display:block;color:#5B5F80;font-weight:600;font-size:14px}.ec-dlg .ec-be button{border:0;background:none;color:#B3203A;font-weight:800;min-height:44px;padding:0 10px}' +
    '.ec-goi{display:grid;gap:6px;margin:8px 0}.ec-dlg .ec-goi button{border:2px solid #C5CCEA;background:#fff;border-radius:14px;min-height:46px;padding:6px 14px;text-align:left;font-weight:800}.ec-dlg .ec-goi button:hover{background:#FFF9DE}.ec-kq{width:100%;border-collapse:collapse}.ec-kq td{border-top:1px solid #f4ecd0;padding:7px 4px;vertical-align:top}.ec-kq td:first-child{font-weight:800;width:38%}' +
    '@media(max-width:560px){.ec-c{grid-template-columns:62px minmax(0,1fr);padding:12px;gap:6px 12px}.ec-d{width:62px;height:66px;font-size:24px}.ec-c>div:nth-child(2){display:contents}.ec-c>div>h3{align-self:center}.ec-c>div>p,.ec-c .ec-act{grid-column:1/-1}.ec-c .ec-act{display:grid;grid-template-columns:1fr 1fr}.ec .ec-act .ec-b{padding:8px 6px}.ec-top h2{font-size:25px;flex:1 0 100%}.ec-3{grid-template-columns:1fr 1fr}.ec-3>:first-child{grid-column:1/-1}.ec-dlg{padding:18px 16px}}@media print{.ec-dai,.ec-act{display:none!important}}';
  var GOC = new URL('../', document.currentScript.src).href, LOP = 'ENGLISH CLUB', DP = 'Đồng phục Peekaboo hoặc đồng phục Câu lạc bộ';
  var CO = ['Ms. Trang', 'Ms. Phương Anh', 'Ms. Trâm', 'Ms. Lan', 'Ms. Nguyệt', 'Ms. Phương', 'Ms. Giang'];   /* cùng thứ tự với TEACHERS trong assign/assign.js: link ngắn ghi số thứ tự */
  var TH = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'], CAP = ['', 'Tất cả cấp độ', 'Mầm non', 'Starters', 'Movers', 'Flyers', 'KET', 'PET'];
  var EP, U, P, S = null, loi = '', roots = [], dais = [], theo = [], cu = '', dlg = null, dem = 0, tai0 = false;
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null && a[x] !== false) e.setAttribute(x, a[x]); [].concat(k == null ? [] : k).forEach(function (c) { if (c != null) e.append(c); }); return e; }
  function p2(n) { return ('0' + n).slice(-2); }
  function luc() { var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  function thu(s) { return TH[new Date(s + 'T00:00:00').getDay()]; }
  function dm(s) { return +s.slice(8) + '/' + +s.slice(5, 7); }
  function gio(s) { return +s.slice(0, 2) + 'h' + s.slice(3); }
  function ms(g) { return String(g || '').replace(/^Ms\.\s*/, 'Ms '); }
  function ten(h) { return h.k || h.n; }
  function het(x) { return x.d + ' ' + x.den <= luc(); }
  function sap(a, b) { var x = a.d + a.tu, y = b.d + b.tu; return x < y ? -1 : x > y ? 1 : 0; }
  function tim(id) { return S && S.items.filter(function (x) { return x.id === id; })[0]; }
  function enc(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function addCss() { if (!document.getElementById('ec-css')) { var s = el('style', { id: 'ec-css' }); s.textContent = css; document.head.append(s); } }
  var MANG = 'Chưa kết nối được. Cô kiểm tra mạng rồi thử lại nhé.';
  function post(b) { return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(b) }).then(function (r) { return r.json(); }); }
  function rieng(b) { b.gv = U; b.pw = P; return post(b); }
  function nhan(j) { if (j.ok && j.items) { S = j; loi = ''; ve(); return ''; } return j.error === 'missing name' ? 'English Club đang được cập nhật. Cô thử lại sau ít phút nhé.' : j.error || 'Máy chủ đang bận. Cô thử lại nhé.'; }
  function gui(b) { dem++; return rieng(b).then(nhan, function () { return MANG; }); }
  function tai() { var n = dem; return rieng({ type: 'ec' }).then(function (j) { if (n !== dem) return; var e = nhan(j); if (e && !S) { loi = e; ve(); } }, function () { if (!S) { loi = MANG; ve(); } }); }
  function con(L) { return L.filter(function (r) { return r[0].isConnected; }); }
  function ve() { roots = con(roots); dais = con(dais); roots.forEach(function (r) { veDs(r[0], r[1]); }); dais.forEach(function (r) { veDai(r[0]); });
    var moi = S ? JSON.stringify(S.items) : ''; if (moi !== cu) { cu = moi; theo.forEach(function (cb) { cb(); }); }
  }

  /* ---------- link và tin nhắn ---------- */
  function linkDk(x) { return GOC + 'cau-lac-bo/?id=' + x.id; }
  /* bài trên web Peekaboo: gắn lớp ENGLISH CLUB và tên cô để điểm về đúng buổi; link chỗ khác thì giữ nguyên */
  function linkBt(x) {
    if (!/^https:\/\//.test(x.bt)) return ''; if (x.bt.indexOf(GOC) !== 0) return x.bt;
    var u = new URL(x.bt), i = CO.indexOf(x.gv); u.search = ''; u.hash = ''; u.searchParams.set('b', enc([LOP, i >= 0 ? i : x.gv])); return u.href;
  }
  function tinDk(x) {
    return ['[THÔNG BÁO LỊCH SINH HOẠT CÂU LẠC BỘ TIẾNG ANH] @All', 'Chủ đề: ' + x.cd, 'Thời gian: ' + thu(x.d) + ', ngày ' + dm(x.d) + ', lúc ' + gio(x.tu) + ' - ' + gio(x.den) + '.', x.dp ? 'Đồng phục: ' + x.dp.replace(/\.$/, '') + '.' : null,
      'Đăng ký tham gia: Ba mẹ vui lòng bấm vào link và chọn tên con để Peekaboo chuẩn bị đầy đủ học liệu phù hợp với số lượng các con nhé!', linkDk(x), 'Peekaboo rất mong các con sẽ tham gia thật đông đủ để cùng nhau có một buổi sinh hoạt thật vui và ý nghĩa!'].filter(Boolean).join('\n');
  }
  function tinBt(x) { return ['[BÀI VỀ NHÀ CÂU LẠC BỘ TIẾNG ANH] @All', 'Chủ đề: ' + x.cd, 'Ba mẹ cho con bấm vào link, chọn tên của con rồi làm bài để ôn lại từ đã học trong buổi ' + thu(x.d) + ', ngày ' + dm(x.d) + ' nhé!', linkBt(x), 'Peekaboo cảm ơn ba mẹ và các con!'].join('\n'); }
  function nutChep(chu, o) {
    var b = el('button', { type: 'button', class: 'ec-b', onclick: function () {
      var t = typeof o === 'string' ? o : o.value, xong = function () { b.textContent = '✓ Đã chép'; setTimeout(function () { b.textContent = chu; }, 1800); };
      var tay = function () { var a = typeof o === 'string' ? el('textarea', {}, o) : o; if (a !== o) dlg.append(a); a.select(); var k = document.execCommand('copy'); if (a !== o) a.remove(); if (k) xong(); };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(xong, tay); else tay();
    } }, chu); return b;
  }

  /* ---------- hộp ---------- */
  function hop(kids) { addCss(); if (!dlg) { dlg = el('dialog', { class: 'ec-dlg' }); document.body.append(dlg); } dlg.replaceChildren.apply(dlg, kids.filter(Boolean)); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; }
  function nut(t, f, c) { return el('button', { type: 'button', class: 'ec-b ' + (c || ''), onclick: f }, t); }
  function dong(t) { return nut(t || 'Đóng', function () { dlg.close(); }, 'w'); }
  function tieuDe(x) { return el('p', { class: 'ec-h' }, x.cd + ' · ' + thu(x.d) + ' ' + dm(x.d) + ', ' + gio(x.tu) + ' - ' + gio(x.den) + ' · ' + ms(x.gv)); }
  /* gửi, khoá nút trong lúc chờ; lỗi thì hiện trong hộp, chữ đã nhập còn nguyên */
  function lam(b, er, xong) { var bs = [].slice.call(dlg.querySelectorAll('.ec-act button')); bs.forEach(function (n) { n.disabled = true; }); er.textContent = ''; gui(b).then(function (e) { bs.forEach(function (n) { n.disabled = false; }); if (e) { er.textContent = e; er.scrollIntoView({ block: 'nearest' }); } else xong(); }); }
  function goi(x, them) { return Object.assign({ type: 'ec_luu', id: x.id, d: x.d, tu: x.tu, den: x.den, co: x.gv, cd: x.cd, cap: x.cap, dp: x.dp, tl: x.tl, bt: x.bt }, them); }

  /* tạo hoặc sửa giờ, giáo viên, chủ đề (Dashboard, Văn phòng) */
  function form(x) {
    if (!S) { hop([el('h2', {}, 'English Club'), el('p', {}, loi || 'Đang tải, cô đợi chút rồi mở lại nhé.'), el('div', { class: 'ec-act' }, dong())]); if (loi) tai(); return; }
    var moi = !x; x = x || { id: '', d: luc().slice(0, 10), tu: '', den: '', gv: '', cd: '', cap: '', dp: DP, tl: '', bt: '', hs: [] };
    var o = {}, er = el('p', { class: 'ec-er', role: 'alert' }), hs = [];
    var o1 = function (k, chu, e) { e.id = 'ec-' + k; e.value = x[k]; o[k] = e; return el('div', {}, [el('label', { class: 'ec-l', for: e.id }, chu), e]); };
    var sel = function (L) { return el('select', {}, L.map(function (v) { return el('option', { value: v[0] }, v[1]); })); };
    var caps = CAP.indexOf(x.cap) < 0 ? CAP.concat(x.cap) : CAP, F = [
      o1('cd', 'Chủ đề', el('input', { maxlength: 80, autocomplete: 'off', placeholder: 'Ví dụ: Từ vựng Tết' })),
      el('div', { class: 'ec-3' }, [o1('d', 'Ngày', el('input', { type: 'date' })), o1('tu', 'Từ', el('input', { type: 'time' })), o1('den', 'Đến', el('input', { type: 'time' }))]),
      el('div', { class: 'ec-2' }, [o1('gv', 'Giáo viên', sel([['', 'Chọn giáo viên']].concat(S.gvs.map(function (g) { return [g, ms(g)]; })))), o1('cap', 'Cấp độ', sel(caps.map(function (c) { return [c, c || 'Không ghi']; })))]),
      o1('dp', 'Đồng phục', el('input', { maxlength: 120, autocomplete: 'off' }))];
    /* chọn giờ bắt đầu thì tự điền giờ kết thúc sau 1 tiếng; sửa lại được */
    o.tu.onchange = function () { if (o.tu.value && (!o.den.value || o.den.value <= o.tu.value)) o.den.value = p2(Math.min(23, +o.tu.value.slice(0, 2) + 1)) + o.tu.value.slice(2); };
    var luu = function () {
      var thieu = [['cd', 'Cô ghi chủ đề nhé.'], ['d', 'Cô chọn ngày nhé.'], ['tu', 'Cô chọn giờ bắt đầu nhé.'], ['den', 'Cô chọn giờ kết thúc nhé.'], ['gv', 'Cô chọn giáo viên nhé.']].filter(function (k) { return !o[k[0]].value.trim(); })[0];
      if (thieu) { er.textContent = thieu[1]; o[thieu[0]].focus(); return; } if (o.tu.value >= o.den.value) { er.textContent = 'Giờ kết thúc phải sau giờ bắt đầu.'; return; }
      var b = goi(x, { d: o.d.value, tu: o.tu.value, den: o.den.value, co: o.gv.value, cd: o.cd.value, cap: o.cap.value, dp: o.dp.value }); if (moi) b.hs = hs.map(function (h) { return { id: h.id }; });
      lam(b, er, function () { var y = moi ? tim(S.moi) : tim(x.id); if (moi && y) tin(y, 1); else dlg.close(); });
    };
    hop([el('h2', {}, moi ? '🎈 Tạo buổi English Club' : 'Sửa buổi English Club')].concat(F, moi ? [el('h3', {}, 'Học sinh'), el('p', { class: 'ec-h' }, 'Cô thêm bé ở đây, hoặc để ba mẹ tự đăng ký bằng link.'), chonBe(hs)] : [], [er, el('div', { class: 'ec-act' }, [nut(moi ? 'Tạo và lấy link đăng ký' : 'Lưu', luu), dong('Huỷ'), moi ? null : nut('Xoá buổi', function () { xoa(x); }, 'r')])]));
  }
  function xoa(x) {
    var er = el('p', { class: 'ec-er', role: 'alert' });
    hop([el('h2', {}, 'Xoá buổi này?'), tieuDe(x), el('p', {}, x.hs.length ? 'Danh sách ' + x.hs.length + ' bé cũng không còn trên web, và link đăng ký sẽ đóng.' : 'Link đăng ký sẽ đóng.'), er, el('div', { class: 'ec-act' }, [nut('Xoá', function () { lam({ type: 'ec_xoa', id: x.id }, er, function () { dlg.close(); }); }, 'r'), dong('Giữ lại')])]);
  }
  /* tìm bé đang học theo tên, bấm để thêm; L là mảng được sửa tại chỗ */
  function chonBe(L, coMat) {
    var q = el('input', { type: 'search', 'aria-label': 'Tìm tên hoặc nickname của bé', placeholder: '🔍 Gõ tên hoặc nickname của bé', autocomplete: 'off', maxlength: 50 }), g = el('div', { class: 'ec-goi' }), ds = el('div'), so = el('p', { class: 'ec-h', role: 'status' }), t, n = 0;
    function veBe() {
      so.textContent = L.length ? L.length + ' bé' + (coMat ? ', có mặt ' + L.filter(function (h) { return h.co; }).length : '') : 'Chưa có bé nào.';
      ds.replaceChildren.apply(ds, L.map(function (h) {
        var chu = el('span', {}, [ten(h), el('small', {}, [h.k && h.k !== h.n ? h.n : '', h.lop, h.dk ? 'ba mẹ đăng ký' : ''].filter(Boolean).join(' · '))]), i = coMat ? el('input', { type: 'checkbox', 'aria-label': ten(h) + ' có mặt' }) : null;
        if (i) { i.checked = !!h.co; i.onchange = function () { h.co = i.checked ? 1 : 0; veBe(); }; }
        return el('div', { class: 'ec-be' }, [coMat ? el('label', {}, [i, chu]) : el('label', { style: 'cursor:default' }, chu), el('button', { type: 'button', 'aria-label': 'Bỏ ' + ten(h) + ' ra', onclick: function () { L.splice(L.indexOf(h), 1); veBe(); } }, 'Bỏ')]);
      }));
    }
    q.oninput = function () {
      clearTimeout(t); var s = q.value.trim(), k = ++n; g.replaceChildren(); if (s.replace(/\s/g, '').length < 2) return;
      t = setTimeout(function () {
        g.replaceChildren(el('p', { class: 'ec-h' }, 'Đang tìm…'));
        post({ type: 'ph_tim', q: s }).then(function (j) {
          if (k !== n) return; var be = (j.be || []).filter(function (b) { return !L.some(function (h) { return h.id === b.id; }); });
          g.replaceChildren.apply(g, be.length ? be.map(function (b) { return el('button', { type: 'button', onclick: function () { L.push({ id: b.id, n: b.n, k: b.k, lop: b.lop, co: coMat ? 1 : 0 }); q.value = ''; g.replaceChildren(); veBe(); q.focus(); } }, '＋ ' + ten(b) + (b.k && b.k !== b.n ? ' (' + b.n + ')' : '') + ' · ' + b.lop); }) : [el('p', { class: 'ec-h' }, j.be && j.be.length ? 'Bé này đã có trong danh sách.' : 'Chưa thấy tên này trong danh sách học sinh đang học.')]);
        }, function () { if (k === n) g.replaceChildren(el('p', { class: 'ec-er' }, MANG)); });
      }, 350);
    };
    veBe(); return el('div', {}, [q, g, so, ds]);
  }
  function hocSinh(x) {
    var L = x.hs.map(function (h) { return Object.assign({}, h); }), cu = L.map(function (h) { return h.id; }), er = el('p', { class: 'ec-er', role: 'alert' });
    hop([el('h2', {}, '👧 Học sinh và điểm danh'), tieuDe(x), el('p', { class: 'ec-h' }, 'Đánh dấu bé có mặt. Bé tới mà chưa đăng ký thì tìm tên để thêm.'), chonBe(L, 1), er, el('div', { class: 'ec-act' }, [nut('Lưu', function () {
      lam(goi(tim(x.id) || x, { cu: cu, hs: L.map(function (h) { return { id: h.id, co: h.co ? 1 : 0 }; }) }), er, function () { dlg.close(); });
    }), dong('Huỷ')])]);
  }
  function tin(x, moi) {
    var a = el('textarea', { rows: 14, 'aria-label': 'Thông báo gửi ba mẹ' }); a.value = tinDk(x);
    hop([el('h2', {}, moi ? '🎈 Đã tạo buổi Club' : '📣 Thông báo và link đăng ký'), tieuDe(x), el('p', { class: 'ec-h' }, 'Cô chép và gửi nhóm Zalo. Sửa chữ ngay trong khung cũng được.'), a, el('div', { class: 'ec-act' }, [nutChep('Chép thông báo', a), nutChep('Chép riêng link', linkDk(x)), el('a', { href: linkDk(x), target: '_blank', rel: 'noopener', style: 'align-self:center;font-weight:800;color:#0B5FA5' }, 'Xem trang đăng ký'), dong()])]);
  }
  function baiHoc(x) {
    var tl = el('textarea', { id: 'ec-tl', rows: 8, maxlength: 1500, placeholder: 'Từ vựng, trò chơi, link slide, link tài liệu in…' }), bt = el('input', { id: 'ec-bt', type: 'url', maxlength: 500, autocomplete: 'off', placeholder: 'https://…' }), cd = el('input', { id: 'ec-cd2', maxlength: 80, autocomplete: 'off' }), er = el('p', { class: 'ec-er', role: 'alert' });
    tl.value = x.tl; bt.value = x.bt; cd.value = x.cd;
    hop([el('h2', {}, '📚 Bài học'), tieuDe(x), el('label', { class: 'ec-l', for: 'ec-cd2' }, 'Chủ đề'), cd, el('label', { class: 'ec-l', for: 'ec-tl' }, 'Nội dung và link dạy trong lớp'), tl, el('label', { class: 'ec-l', for: 'ec-bt' }, 'Link bài về nhà'), bt, el('p', { class: 'ec-h' }, 'Link bài trên web Peekaboo thì điểm của bé tự về buổi này.'), er, el('div', { class: 'ec-act' }, [nut('Lưu', function () {
      if (!cd.value.trim()) { er.textContent = 'Cô ghi chủ đề nhé.'; cd.focus(); return; } if (bt.value.trim() && !/^https:\/\/\S+$/.test(bt.value.trim())) { er.textContent = 'Link bài về nhà phải bắt đầu bằng https://'; bt.focus(); return; }
      lam(goi(tim(x.id) || x, { cd: cd.value, tl: tl.value, bt: bt.value.trim() }), er, function () { dlg.close(); });
    }), dong('Huỷ')])]);
  }
  function giao(x) {
    if (!linkBt(x)) { hop([el('h2', {}, '📤 Giao bài về nhà'), tieuDe(x), el('p', {}, 'Buổi này chưa có link bài về nhà.'), el('div', { class: 'ec-act' }, [nut('Thêm link', function () { baiHoc(x); }), dong()])]); return; }
    var a = el('textarea', { rows: 8, 'aria-label': 'Tin nhắn giao bài' }), kq = el('div', {}, el('p', { class: 'ec-h' }, 'Đang tải kết quả…')), nha = x.bt.indexOf(GOC) === 0; a.value = tinBt(x);
    hop([el('h2', {}, '📤 Giao bài về nhà'), tieuDe(x), el('p', { class: 'ec-h' }, 'Cô chép và gửi nhóm Zalo.'), a, el('div', { class: 'ec-act' }, [nutChep('Chép tin nhắn', a), nutChep('Chép riêng link', linkBt(x)), dong()]), el('h3', {}, 'Kết quả'), kq]);
    if (!nha) { kq.replaceChildren(el('p', { class: 'ec-h' }, 'Bài này không nằm trên web Peekaboo nên web không nhận được điểm.')); return; }
    rieng({ type: 'ec_kq', id: x.id }).then(function (j) {
      if (!j.ok) throw j.error; var key = function (s) { return String(s || '').normalize('NFC').toLowerCase().trim(); }, D = j.kq.slice(), hang = x.hs.map(function (h) { var i = -1; D.forEach(function (r, n) { if (i < 0 && key(r.k) === key(h.k) && (key(r.n) === key(h.n) || key(r.t).slice(-key(h.n).length) === key(h.n))) i = n; }); return [ten(h), i < 0 ? null : D.splice(i, 1)[0].bai]; }).concat(D.map(function (r) { return [r.k || r.t, r.bai]; }));
      kq.replaceChildren(hang.length ? el('table', { class: 'ec-kq' }, hang.map(function (h) { return el('tr', {}, [el('td', {}, h[0]), el('td', {}, h[1] ? h[1].map(function (b) { return el('div', {}, b.t + (b.b === '' ? '' : ': ' + b.b + '/' + b.n)); }) : 'Chưa làm')]); })) : el('p', { class: 'ec-h' }, 'Chưa có bé nào.'));
    }).catch(function (e) { kq.replaceChildren(el('p', { class: 'ec-er' }, typeof e === 'string' ? e : MANG)); });
  }

  /* ---------- danh sách ---------- */
  function chuLink(s) { return s.split(/(https:\/\/[^\s<>"]+)/).map(function (t, i) { return i % 2 ? el('a', { href: t, target: '_blank', rel: 'noopener' }, t) : t; }); }
  function the(x, bai) {
    var qua = het(x), co = x.hs.filter(function (h) { return h.co; }).length;
    return el('article', { class: 'ec-c' + (qua ? ' cu' : '') }, [el('div', { class: 'ec-d' }, [String(+x.d.slice(8)), el('small', {}, 'tháng ' + +x.d.slice(5, 7))]), el('div', {}, [el('h3', {}, x.cd), el('p', {}, thu(x.d) + ', ' + gio(x.tu) + ' - ' + gio(x.den) + ' · ' + ms(x.gv) + (x.cap ? ' · ' + x.cap : '')), el('p', { class: 'ec-h' }, x.hs.length + ' bé' + (co ? ', ' + co + ' bé có mặt' : '')),
      el('div', { class: 'ec-act' }, [qua ? null : nut('📣 Thông báo', function () { tin(x); }), nut('👧 Học sinh', function () { hocSinh(x); }, 'w'), nut('📚 Bài học', function () { baiHoc(x); }, 'w'), nut('📤 Giao bài', function () { giao(x); }, qua ? '' : 'w'), S.vp ? nut('Sửa', function () { form(x); }, 'w') : null])]),
      bai ? el('div', { class: 'ec-bai ec-tx' }, x.tl ? chuLink(x.tl) : 'Chưa có nội dung. Bấm 📚 Bài học để thêm.') : null, bai && x.bt ? el('div', { class: 'ec-bai ec-tx' }, ['Bài về nhà: '].concat(chuLink(x.bt))) : null]);
  }
  function veDs(root, o) {
    if (!S) { root.replaceChildren(el('p', {}, loi || 'Đang tải English Club…')); if (loi) root.append(nut('Tải lại', function () { loi = ''; ve(); tai(); })); return; }
    var A = S.items.filter(function (x) { return !het(x); }).sort(sap), B = S.items.filter(het).sort(sap).reverse(), T = function (x) { return the(x, o.bai); };
    root.replaceChildren.apply(root, [el('div', { class: 'ec-top' }, [el('h2', {}, '🎈 English Club'), S.vp ? nut('＋ English Club', function () { form(); }) : null])].concat(A.length ? [el('h3', {}, 'Sắp tới')].concat(A.map(T)) : [], B.length ? [el('h3', {}, 'Đã học')].concat(B.map(T)) : [], A.length + B.length ? [] : [el('p', {}, S.vp ? 'Chưa có buổi nào. Bấm ＋ English Club để tạo.' : 'Cô chưa có buổi English Club nào.')]));
  }
  function veDai(root) {
    var nay = luc().slice(0, 10), L = S ? S.items.filter(function (x) { return x.d >= nay; }).sort(sap).slice(0, 4) : [];
    root.replaceChildren.apply(root, L.map(function (x) { return el('button', { type: 'button', class: 'ec-ch', onclick: function () { hocSinh(x); } }, '🎈 ' + (x.d === nay ? 'Hôm nay' : thu(x.d) + ' ' + dm(x.d)) + ', ' + gio(x.tu) + ' - ' + gio(x.den) + ' · ' + x.cd + ' · ' + ms(x.gv) + ' · ' + x.hs.length + ' bé'); }));
  }
  window.PKClub = {
    init: function (ep, u, p) {
      EP = ep; U = u; P = p; tai();
      if (!tai0) { tai0 = true; setInterval(function () { if (!document.hidden && !(dlg && dlg.open)) tai(); }, 3e5); }
    },
    mount: function (root, o) { addCss(); root.classList.add('ec'); roots.push([root, o || {}]); veDs(root, o || {}); },
    dai: function (root) { addCss(); root.classList.add('ec', 'ec-dai'); dais.push([root]); veDai(root); },
    ngay: function (d, F) { return S ? S.items.filter(function (x) { return x.d === d && !F.lv && (!F.gv || x.gv === F.gv) && (!F.tim || F.match(x.gv, 'english club')); }).sort(sap) : []; },   /* Club gộp nhiều cấp độ: đang lọc cấp độ thì không hiện */
    o: function (x) { return el('button', { type: 'button', class: 'ec-o', onclick: function () { hocSinh(x); } }, [el('h3', {}, '🎈 ENGLISH CLUB'), el('p', { style: 'font-weight:800' }, ms(x.gv)), el('p', {}, 'Chủ đề: ' + x.cd), el('p', {}, x.hs.length + ' bé đăng ký')]); },
    theo: function (cb) { addCss(); theo.push(cb); },
    tao: function () { form(); }, tinDk: tinDk, linkBt: linkBt
  };
})();
