/* 👥 Tài khoản (Dashboard, tài khoản Tổng và quản lý): ba mục Dashboard, Văn phòng, Giáo viên. Dữ liệu: assign/apps-script.gs (type tk_ds, tk_mk, tk_luu, tk_gv, tk_chung).
   PKTKhoan.mount(root, { EP, u, p }): xem, đặt lại mật khẩu; với Văn phòng thì tạo tài khoản, chọn nhóm quyền, khoá và mở lại.
   PKTKhoan.an(root): rời mục thì ẩn hết mật khẩu. Mật khẩu luôn ẩn sẵn, bấm Hiện mới tải từ máy chủ. */
(function () {
  var BOO = new URL('../theme/boo/', document.currentScript.src).href;
  var NHOM = { ad: ['Quản lý', 'Vào được Dashboard và Văn phòng, xem và sửa được tất cả.'], vp: ['Nhân viên văn phòng', 'Làm đủ mọi việc của trang Văn phòng.'], ta: ['Trợ giảng', 'Không thấy học phí, thu chi, số điện thoại. Không sửa học sinh, lịch dạy.'] };
  var KIEU = '.tk{padding-top:18px;color:#22264A;font-size:16px}.tk h2{font-size:30px;line-height:1.15;margin:0}.tk h3{font-size:21px;margin:0;color:#33479C}.tk p{margin:0}.tk-top{display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin-bottom:14px}.tk-top img{width:84px;height:78px;object-fit:contain;flex:none}.tk-top>div{flex:1 1 200px;min-width:0}' +
    '.tk-b,.tk-d{font-family:Nunito,system-ui,sans-serif}.tk :is(button.b),.tk-d button.b{all:unset;box-sizing:border-box;cursor:pointer;font:800 15.5px/1.2 Nunito,sans-serif;border:2px solid #33479C;border-radius:99px;padding:10px 17px;min-height:44px;color:#33479C;background:#fff;text-align:center}.tk button.b.y,.tk-d button.b.y{background:#33479C;color:#fff}.tk button.b.r,.tk-d button.b.r{border-color:#B3261E;color:#B3261E}:is(.tk,.tk-d) button.b:disabled{opacity:.55;cursor:default}:is(.tk,.tk-d) :is(button,input,select):focus-visible{outline:3px solid #0984e3;outline-offset:2px}' +
    '.tk-l{list-style:none;margin:0 0 18px;padding:0;background:#fff;border:2px solid #F2E3A6;border-radius:22px;overflow:hidden}.tk-l li{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr) auto;gap:8px 16px;align-items:center;padding:14px 18px}.tk-l li+li{border-top:1px solid #f0e6c2}.tk-l b{display:block;font-size:18px}.tk-l small{display:block;font-size:14.5px;color:#5B5F80;font-weight:600}.tk-l .n{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}.tk-l li.k{background:#F4F4F7}.tk-l li.k b{color:#5B5F80}' +
    '.tk-c{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;background:#FFF6D6;border-radius:22px;padding:16px 18px}.tk-c>div{flex:1 1 320px}.tk-e{color:#B3261E;font-weight:800;margin:0 0 10px!important}.tk-e:empty{display:none}' +
    '.tk-d{border:0;border-radius:24px;padding:22px;width:min(470px,calc(100vw - 24px));box-sizing:border-box;color:#22264A;font-size:16px;box-shadow:0 16px 50px #22264a66}.tk-d::backdrop{background:#22264a80}.tk-d h2{font-size:25px;margin:0 0 12px}.tk-d p{margin:0 0 12px}.tk-d label.f{display:block;font-weight:800;margin:0 0 14px}.tk-d label.f :is(input,select){display:block;box-sizing:border-box;width:100%;height:48px;margin-top:5px;font:700 17px Nunito,sans-serif;color:#22264A;background:#fff;border:2px solid #9AA3CC;border-radius:12px;padding:0 12px}' +
    '.tk-r{border:0;padding:0;margin:0 0 14px}.tk-r legend{font-weight:800;padding:0;margin-bottom:5px}.tk-r label{display:flex;gap:10px;align-items:flex-start;padding:9px 0;cursor:pointer}.tk-r input{width:22px;height:22px;flex:none;margin:1px 0 0;accent-color:#33479C}.tk-r small{display:block;font-size:14.5px;color:#5B5F80;font-weight:600}.tk-a{display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end}.tk-m{white-space:pre-line;background:#F1F3FC;border-radius:14px;padding:13px 15px;font-weight:700;user-select:all;overflow-wrap:anywhere}' +
    '.tk-t{display:flex;gap:8px;margin:0 0 14px}.tk-t button[aria-pressed=true]{background:#33479C;color:#fff}.tk-p{display:flex;align-items:center;gap:10px;min-width:0}.tk-p code{font:800 17px/1.3 ui-monospace,Menlo,Consolas,monospace;overflow-wrap:anywhere}.tk-p button.b{padding:7px 13px;font-size:14.5px;min-height:40px;flex:none}@media(min-width:761px){.tk-l li,.tk-l li.g{grid-template-columns:minmax(0,1fr) minmax(0,1fr) 400px}}.tk-c .tk-p{margin-top:8px}' +
    '@media(max-width:760px){.tk-l li,.tk-l li.g{grid-template-columns:minmax(0,1fr)}.tk-l .n{justify-content:flex-start}.tk-top{flex-wrap:wrap}.tk-top img{width:62px;height:58px}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { if (c != null && c !== '') e.append(c.nodeType ? c : String(c)); }); return e; }
  function nut(t, f, c) { return el('button', { type: 'button', class: 'b ' + (c || ''), onclick: f }, [t]); }
  function luc(s) { return s ? s.slice(11, 16) + ' ngày ' + +s.slice(8, 10) + '/' + +s.slice(5, 7) : ''; }
  /* mật khẩu dễ đọc: bỏ chữ, số dễ nhầm (0 o, 1 l i) */
  function sinh() { var c = 'abcdefghjkmnpqrstuvwxyz23456789', a = new Uint32Array(8); crypto.getRandomValues(a); return [].map.call(a, function (x) { return c[x % c.length]; }).join(''); }

  function mount(root, o) {
    if (root.__tk) return root.__tk();
    if (!document.getElementById('tk-css')) document.head.append(el('style', { id: 'tk-css' }, [KIEU]));
    var D = null, muc = 'ad', box = el('div', { class: 'tk' }); root.append(box);
    function goi(d) {
      return fetch(o.EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: o.u, pw: o.p }, d)) }).then(function (r) { return r.json(); }, function () { throw 'Chưa kết nối được. Thử lại sau ít phút nhé.'; })
        .then(function (j) { if (!j.ok) throw j.error === 'missing name' ? 'Mục này chưa được bật trên máy chủ.' : j.error || 'Chưa lưu được. Thử lại nhé.'; D = j; ve(); return j; });
    }
    function tai() { if (!D) box.replaceChildren(el('p', { role: 'status' }, ['Đang tải danh sách tài khoản…'])); goi({ type: 'tk_ds' }).catch(function (e) { if (!D) box.replaceChildren(el('p', { class: 'tk-e', role: 'alert' }, [e]), nut('Tải lại', tai)); }); }
    /* mật khẩu ẩn sẵn, nút Hiện / Ẩn */
    function matKhau(hoi, ai) {
      var c = el('code', {}, ['••••••••']), mo = false, b = nut('👁 Hiện', function () {
        if (mo) { an(); return; } b.disabled = true; b.textContent = 'Đang mở…';
        fetch(o.EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ type: 'tk_mk', gv: o.u, pw: o.p }, hoi)) }).then(function (r) { return r.json(); }).then(function (j) { b.disabled = false; if (!j.ok) { an(); alertLoi(b, j.error || 'Chưa xem được.'); return; } mo = true; c.textContent = j.mk; b.textContent = '🙈 Ẩn'; b.setAttribute('aria-label', 'Ẩn mật khẩu của ' + ai); }, function () { b.disabled = false; an(); alertLoi(b, 'Chưa kết nối được.'); });
      });
      function an() { mo = false; c.textContent = '••••••••'; b.textContent = '👁 Hiện'; b.setAttribute('aria-label', 'Hiện mật khẩu của ' + ai); } an();
      return el('div', { class: 'tk-p' }, [c, b]);
    }
    function hien(n) { return window.PKVP ? PKVP.full(n) : n; }

    function hop(ten, k, luu, chu, mau) {
      var er = el('p', { class: 'tk-e', role: 'alert' }), ok = nut(chu, function () { er.textContent = ''; var p = luu(); if (typeof p === 'string') { er.textContent = p; return; } ok.disabled = true; p.then(function () { d.close(); }, function (e) { ok.disabled = false; er.textContent = String(e); }); }, mau || 'y');
      var d = el('dialog', { class: 'tk-d', 'aria-label': ten }, [el('h2', {}, [ten])].concat(k, [er, el('div', { class: 'tk-a' }, [nut('Huỷ', function () { d.close(); }), ok])]));
      d.addEventListener('close', function () { d.remove(); }); document.body.append(d); d.showModal(); return d;
    }
    function chonNhom(v) {
      var f = el('fieldset', { class: 'tk-r' }, [el('legend', {}, ['Nhóm quyền'])].concat(Object.keys(NHOM).map(function (n) { var i = el('input', { type: 'radio', name: 'tk-nhom', value: n }); i.checked = v === n; return el('label', {}, [i, el('span', {}, [el('b', {}, [NHOM[n][0]]), el('small', {}, [NHOM[n][1]])])]); })));
      return { el: f, v: function () { var i = f.querySelector('input:checked'); return i ? i.value : ''; } };
    }
    /* báo mật khẩu mới: chỉ hiện lần này, có tin nhắn để chép gửi riêng cho từng người */
    function bao(ten, mk, gv, ad, nhieu) {
      var tin = 'Tài khoản web ' + (gv ? 'Giáo viên' : ad ? 'Dashboard' : 'Văn phòng') + ' Peekaboo của ' + ten + ':\nTrang: ' + location.origin + (gv ? '/peekabooteacher/' : ad ? '/peekaboodashboard/' : '/peekaboooffice/') + (nhieu ? '\nMỗi người chọn đúng tên của mình.' : '\nChọn tên: ' + ten) + '\nMật khẩu: ' + mk + (ad ? '\nTrang Văn phòng cũng dùng tên và mật khẩu này. Vào Dashboard, mở 👥 Tài khoản, bấm 🔑 Change password để đổi mật khẩu riêng nhé.' : '\nVào rồi bấm 🔑 Change password để đổi mật khẩu riêng nhé.');
      var m = el('p', { class: 'tk-m' }, [tin]), c = nut('Chép tin nhắn', function () { var ok = function () { c.textContent = 'Đã chép'; }; if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(tin).then(ok, chon); else chon(); }, 'y');
      function chon() { var r = document.createRange(); r.selectNodeContents(m); var s = getSelection(); s.removeAllRanges(); s.addRange(r); try { document.execCommand('copy'); c.textContent = 'Đã chép'; } catch (e) {} }
      var d = el('dialog', { class: 'tk-d', 'aria-label': 'Mật khẩu của ' + ten }, [el('h2', {}, [nhieu ? 'Đã tạo xong' : 'Gửi riêng cho ' + ten]), m, el('div', { class: 'tk-a' }, [nut('Đóng', function () { d.close(); }), c])]);
      d.addEventListener('close', function () { d.remove(); }); document.body.append(d); d.showModal();
    }
    function them() {
      var con = D.vp.filter(function (v) { return !D.ds.some(function (x) { return x.vp === v; }); });
      var s = el('select', {}, [el('option', { value: '' }, ['Chọn nhân viên…'])].concat(con.map(function (v) { return el('option', { value: v }, [hien(v)]); }))), n = chonNhom(muc === 'ad' ? 'ad' : ''), mk = el('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', maxlength: 30, value: sinh() });
      mk.value = sinh(); s.onchange = function () { if (!s.value || n.v()) return; var i = n.el.querySelector('[value=' + (/\bTA$/i.test(hien(s.value)) ? 'ta' : 'vp') + ']'); i.checked = true; };   /* gợi ý nhóm theo tên, vẫn đổi được */
      hop('Thêm tài khoản', [con.length ? null : el('p', {}, ['Mọi người trong danh sách đã có tài khoản. Người mới thì thêm tên vào cột nhân viên văn phòng (tab SETTING của file Quản lý) trước.']), el('label', { class: 'f' }, ['Nhân viên', s]), n.el, el('label', { class: 'f' }, ['Mật khẩu đầu tiên', mk])], function () {
        if (!s.value) return 'Chọn nhân viên trước nhé.'; if (!n.v()) return 'Chọn nhóm quyền trước nhé.'; var ten = hien(s.value), m = mk.value.trim();
        return goi({ type: 'tk_luu', ten: ten, vp: s.value, nhom: n.v(), mk: m }).then(function () { bao(ten, m, 0, n.v() === 'ad'); });
      }, 'Tạo tài khoản');
    }
    /* tạo sẵn cho nhiều người, cùng một mật khẩu đầu tiên; Dashboard: quản lý, Văn phòng: trợ giảng (TA) và nhân viên */
    function laTa(v) { return /\bTA$/i.test(hien(v)); }
    function conLai() { return D.vp.filter(function (v) { return !D.ds.some(function (x) { return x.vp === v; }) && (muc === 'vp' || !laTa(v)); }); }
    function taoSan() {
      var ad = muc === 'ad', L = conLai().map(function (v) { var i = el('input', { type: 'checkbox' }); i.checked = ad || laTa(v); return { v: v, i: i, n: ad ? 'ad' : laTa(v) ? 'ta' : 'vp' }; }), mk = el('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', maxlength: 29 });
      hop('Tạo sẵn tài khoản ' + (ad ? 'Dashboard' : 'Văn phòng'), [el('fieldset', { class: 'tk-r' }, [el('legend', {}, ['Tạo cho'])].concat(L.map(function (x) { return el('label', {}, [x.i, el('span', {}, [el('b', {}, [hien(x.v)]), el('small', {}, [NHOM[x.n][0]])])]); }))), el('label', { class: 'f' }, ['Mật khẩu đầu tiên, dùng cho tất cả', mk])], function () {
        var C = L.filter(function (x) { return x.i.checked; }), m = mk.value.trim(); if (!C.length) return 'Chọn ít nhất một người nhé.'; if (!m) return 'Nhập mật khẩu đầu tiên nhé.';
        return C.reduce(function (p, x) { return p.then(function () { return goi({ type: 'tk_luu', ten: hien(x.v), vp: x.v, nhom: x.n, mk: m }); }).then(function () { x.i.checked = false; x.i.disabled = true; }); }, Promise.resolve()).then(function () { bao(C.map(function (x) { return hien(x.v); }).join(', '), m, 0, ad, 1); });
      }, 'Tạo tài khoản');
    }
    function doiNhom(x) { var n = chonNhom(x.nhom); hop('Nhóm quyền của ' + x.ten, [n.el], function () { return goi({ type: 'tk_luu', id: x.id, nhom: n.v() }); }, 'Lưu'); }
    function datLai(x, gv) { var mk = el('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', maxlength: 30 }); mk.value = sinh(); hop((gv && !x.co ? 'Tạo mật khẩu cho ' : 'Đặt lại mật khẩu của ') + x.ten, [gv && !x.co ? null : el('p', {}, ['Mật khẩu cũ hết dùng được ngay.']), el('label', { class: 'f' }, ['Mật khẩu mới', mk])], function () { var m = mk.value.trim(); if (!m) return 'Nhập mật khẩu mới nhé.'; return goi(gv ? { type: 'tk_gv', gv2: x.ten, mk: m } : { type: 'tk_luu', id: x.id, mk: m }).then(function () { bao(x.ten, m, gv, x.nhom === 'ad'); }); }, gv && !x.co ? 'Tạo mật khẩu' : 'Đặt lại'); }
    function khoa(x) { hop('Khoá tài khoản của ' + x.ten + '?', [el('p', {}, [x.ten + ' sẽ không vào được ' + (x.nhom === 'ad' ? 'Dashboard và Văn phòng' : 'trang Văn phòng') + ' nữa. Những gì đã ghi vẫn giữ nguyên, và mở lại lúc nào cũng được.'])], function () { return goi({ type: 'tk_luu', id: x.id, khoa: 1 }); }, 'Khoá tài khoản', 'r'); }
    function chung() {
      var mo = D.chung; hop(mo ? 'Khoá tài khoản dùng chung?' : 'Mở lại tài khoản dùng chung?', [el('p', {}, [mo ? 'Từ lúc này ai cũng phải vào bằng tài khoản của mình. Mật khẩu in và tải tài liệu vẫn như cũ.' : 'Ai biết mật khẩu chung sẽ vào được trang Văn phòng với đủ quyền.'])], function () { return goi({ type: 'tk_chung', mo: mo ? 0 : 1 }); }, mo ? 'Khoá tài khoản chung' : 'Mở lại', mo ? 'r' : 'y');
    }
    function tong() {
      var mo = D.tong; hop(mo ? 'Khoá tài khoản Tổng?' : 'Mở lại tài khoản Tổng?', [el('p', {}, [mo ? 'Từ lúc này Dashboard chỉ vào được bằng tài khoản riêng của từng quản lý.' : 'Ai biết mật khẩu Tổng sẽ vào được Dashboard với đủ quyền.'])], function () { return goi({ type: 'tk_chung', tong: 1, mo: mo ? 0 : 1 }); }, mo ? 'Khoá tài khoản Tổng' : 'Mở lại', mo ? 'r' : 'y');
    }
    /* quản lý tự đổi mật khẩu của mình (giaovien/doimk.js), xong thì đăng nhập lại */
    function doiToi() { var b = PKPass(o.EP, D.toi, function () { sessionStorage.removeItem('pk-office'); sessionStorage.removeItem('pk-teacher'); setTimeout(function () { location.reload(); }, 1500); }); b.className = 'b'; return b; }
    function ve() {
      var A = D.ds.slice().sort(function (a, b) { return !!a.khoa - !!b.khoa || (a.nhom === 'ta') - (b.nhom === 'ta'); });
      var G = D.gv || [], tab = el('div', { class: 'tk-t', role: 'group', 'aria-label': 'Loại tài khoản' }, [['ad', '🔑 Dashboard', A.filter(laAd).length], ['vp', '🏢 Văn phòng', A.length - A.filter(laAd).length], ['gv', '👩‍🏫 Giáo viên', G.length]].map(function (t) {
        var b = nut(t[1] + ' (' + t[2] + ')', function () { muc = t[0]; ve(); }); b.setAttribute('aria-pressed', String(muc === t[0])); return b;
      }));
      box.replaceChildren.apply(box, [el('div', { class: 'tk-top' }, [el('img', { src: BOO + ({ ad: 'center', vp: 'office', gv: 'teacher' }[muc]) + '.png', alt: '' }), el('div', {}, [el('h2', {}, ['👥 Tài khoản']), el('p', {}, ['Mật khẩu ẩn sẵn, bấm Hiện để xem.'])]), D.toi && window.PKPass ? doiToi() : '', muc !== 'gv' && conLai().length > 1 ? nut('👥 Tạo sẵn cho nhiều người', taoSan) : '', muc !== 'gv' ? nut('＋ Thêm tài khoản', them, 'y') : '']), tab].concat(muc !== 'gv' ? veVp(A.filter(function (x) { return laAd(x) === (muc === 'ad'); })) : [
        el('ul', { class: 'tk-l' }, G.map(function (x) {
          return el('li', { class: 'g' }, [el('b', {}, [x.ten]), x.co ? matKhau({ gv2: x.ten }, x.ten) : el('small', {}, ['Chưa có mật khẩu']), el('div', { class: 'n' }, [nut(x.co ? 'Đặt lại mật khẩu' : 'Tạo mật khẩu', function () { datLai(x, 1); }, x.co ? '' : 'y')])]);
        })), el('p', {}, ['Giáo viên mới: thêm ở 📅 Lịch dạy, nút ＋ Thêm giáo viên, rồi quay lại đây tạo mật khẩu.'])]));
    }
    function laAd(x) { return x.nhom === 'ad'; }
    function veVp(A) {
      return [A.length ? el('ul', { class: 'tk-l' }, A.map(function (x) {
          var moLai = nut('Mở lại', function () { moLai.disabled = true; goi({ type: 'tk_luu', id: x.id, khoa: 0 }).catch(function (e) { moLai.disabled = false; alertLoi(moLai, e); }); }, 'y');
          return el('li', { class: x.khoa ? 'k' : '' }, [el('div', {}, [el('b', {}, [x.ten]), el('small', {}, [(NHOM[x.nhom] ? NHOM[x.nhom][0] : x.nhom)]), el('small', {}, [x.khoa ? '🔒 Đã khoá lúc ' + luc(x.khoa) : x.vao ? 'Vào lần cuối lúc ' + luc(x.vao) : 'Chưa vào lần nào'])]), matKhau({ id: x.id }, x.ten),
            el('div', { class: 'n' }, x.khoa ? [moLai] : [x.id === D.toi ? null : nut('Đổi nhóm', function () { doiNhom(x); }), nut('Đặt lại mật khẩu', function () { datLai(x); }), x.id === D.toi ? null : nut('Khoá', function () { khoa(x); }, 'r')])]);
        })) : el('p', { style: 'margin:0 0 18px' }, ['Chưa có tài khoản riêng nào. Bấm ＋ Thêm tài khoản để tạo cho từng người.']),
        muc === 'ad' ? el('div', { class: 'tk-c' }, [el('div', {}, [el('h3', {}, ['Tài khoản Tổng dùng chung']), el('p', {}, [D.tong ? 'Đang mở. Nhật ký chỉ ghi là Tổng, không biết ai đang dùng.' : 'Đã khoá đăng nhập. Mật khẩu này vẫn dùng để vào sửa và chốt lịch chọn ca ở Văn phòng.'])]), nut(D.tong ? 'Khoá tài khoản Tổng' : 'Mở lại', tong, D.tong ? 'r' : '')]) : el('div', { class: 'tk-c' }, [el('div', {}, [el('h3', {}, ['Tài khoản dùng chung']), el('p', {}, [D.chung ? 'Đang mở. Khi mọi người đã quen tài khoản riêng thì khoá lại.' : 'Đã khoá đăng nhập. Mật khẩu này vẫn dùng để in và tải.']), matKhau({ chung: 1 }, 'tài khoản dùng chung')]), nut(D.chung ? 'Khoá tài khoản chung' : 'Mở lại', chung, D.chung ? 'r' : '')])];
    }
    function alertLoi(b, e) { var p = el('p', { class: 'tk-e', role: 'alert' }, [String(e)]); b.after(p); setTimeout(function () { p.remove(); }, 6000); }
    root.__tk = tai; root.__an = function () { if (D) ve(); }; tai();
  }
  window.PKTKhoan = { mount: mount, an: function (root) { if (root.__an) root.__an(); } };
})();
