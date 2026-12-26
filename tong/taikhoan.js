/* 👥 Tài khoản Văn phòng (Dashboard, chỉ tài khoản Tổng). Dữ liệu: assign/apps-script.gs (type tk_ds, tk_luu, tk_chung).
   PKTKhoan.mount(root, { EP, u, p }): tạo tài khoản cho từng người, chọn nhóm quyền, đặt lại mật khẩu, khoá và mở lại.
   Mật khẩu chỉ hiện một lần lúc tạo hoặc đặt lại; máy chủ chỉ giữ bản mã hoá nên không xem lại được. */
(function () {
  var BOO = new URL('../theme/boo/', document.currentScript.src).href;
  var NHOM = { vp: ['Nhân viên văn phòng', 'Làm đủ mọi việc của trang Văn phòng.'], ta: ['Trợ giảng', 'Không thấy học phí, thu chi, số điện thoại. Không sửa học sinh, lịch dạy.'] };
  var KIEU = '.tk{padding-top:18px;color:#22264A;font-size:16px}.tk h2{font-size:30px;line-height:1.15;margin:0}.tk h3{font-size:21px;margin:0;color:#33479C}.tk p{margin:0}.tk-top{display:flex;align-items:center;gap:14px;margin-bottom:14px}.tk-top img{width:84px;height:78px;object-fit:contain;flex:none}.tk-top>div{flex:1 1 200px;min-width:0}' +
    '.tk-b,.tk-d{font-family:Nunito,system-ui,sans-serif}.tk :is(button.b),.tk-d button.b{all:unset;box-sizing:border-box;cursor:pointer;font:800 15.5px/1.2 Nunito,sans-serif;border:2px solid #33479C;border-radius:99px;padding:10px 17px;min-height:44px;color:#33479C;background:#fff;text-align:center}.tk button.b.y,.tk-d button.b.y{background:#33479C;color:#fff}.tk button.b.r,.tk-d button.b.r{border-color:#B3261E;color:#B3261E}:is(.tk,.tk-d) button.b:disabled{opacity:.55;cursor:default}:is(.tk,.tk-d) :is(button,input,select):focus-visible{outline:3px solid #0984e3;outline-offset:2px}' +
    '.tk-l{list-style:none;margin:0 0 18px;padding:0;background:#fff;border:2px solid #F2E3A6;border-radius:22px;overflow:hidden}.tk-l li{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr) auto;gap:8px 16px;align-items:center;padding:14px 18px}.tk-l li+li{border-top:1px solid #f0e6c2}.tk-l b{display:block;font-size:18px}.tk-l small{display:block;font-size:14.5px;color:#5B5F80;font-weight:600}.tk-l .n{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}.tk-l li.k{background:#F4F4F7}.tk-l li.k b{color:#5B5F80}' +
    '.tk-c{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;background:#FFF6D6;border-radius:22px;padding:16px 18px}.tk-c>div{flex:1 1 320px}.tk-e{color:#B3261E;font-weight:800;margin:0 0 10px!important}.tk-e:empty{display:none}' +
    '.tk-d{border:0;border-radius:24px;padding:22px;width:min(470px,calc(100vw - 24px));box-sizing:border-box;color:#22264A;font-size:16px;box-shadow:0 16px 50px #22264a66}.tk-d::backdrop{background:#22264a80}.tk-d h2{font-size:25px;margin:0 0 12px}.tk-d p{margin:0 0 12px}.tk-d label.f{display:block;font-weight:800;margin:0 0 14px}.tk-d label.f :is(input,select){display:block;box-sizing:border-box;width:100%;height:48px;margin-top:5px;font:700 17px Nunito,sans-serif;color:#22264A;background:#fff;border:2px solid #9AA3CC;border-radius:12px;padding:0 12px}' +
    '.tk-r{border:0;padding:0;margin:0 0 14px}.tk-r legend{font-weight:800;padding:0;margin-bottom:5px}.tk-r label{display:flex;gap:10px;align-items:flex-start;padding:9px 0;cursor:pointer}.tk-r input{width:22px;height:22px;flex:none;margin:1px 0 0;accent-color:#33479C}.tk-r small{display:block;font-size:14.5px;color:#5B5F80;font-weight:600}.tk-a{display:flex;flex-wrap:wrap;gap:10px;justify-content:flex-end}.tk-m{white-space:pre-line;background:#F1F3FC;border-radius:14px;padding:13px 15px;font-weight:700;user-select:all;overflow-wrap:anywhere}' +
    '@media(max-width:760px){.tk-l li{grid-template-columns:minmax(0,1fr)}.tk-l .n{justify-content:flex-start}.tk-top{flex-wrap:wrap}.tk-top img{width:62px;height:58px}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { if (c != null && c !== '') e.append(c.nodeType ? c : String(c)); }); return e; }
  function nut(t, f, c) { return el('button', { type: 'button', class: 'b ' + (c || ''), onclick: f }, [t]); }
  function luc(s) { return s ? s.slice(11, 16) + ' ngày ' + +s.slice(8, 10) + '/' + +s.slice(5, 7) : ''; }
  /* mật khẩu dễ đọc: bỏ chữ, số dễ nhầm (0 o, 1 l i) */
  function sinh() { var c = 'abcdefghjkmnpqrstuvwxyz23456789', a = new Uint32Array(8); crypto.getRandomValues(a); return [].map.call(a, function (x) { return c[x % c.length]; }).join(''); }

  function mount(root, o) {
    if (root.__tk) return root.__tk();
    if (!document.getElementById('tk-css')) document.head.append(el('style', { id: 'tk-css' }, [KIEU]));
    var D = null, box = el('div', { class: 'tk' }); root.append(box);
    function goi(d) {
      return fetch(o.EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: o.u, pw: o.p }, d)) }).then(function (r) { return r.json(); }, function () { throw 'Chưa kết nối được. Thử lại sau ít phút nhé.'; })
        .then(function (j) { if (!j.ok) throw j.error === 'missing name' ? 'Mục này chưa được bật trên máy chủ.' : j.error || 'Chưa lưu được. Thử lại nhé.'; D = j; ve(); return j; });
    }
    function tai() { if (!D) box.replaceChildren(el('p', { role: 'status' }, ['Đang tải danh sách tài khoản…'])); goi({ type: 'tk_ds' }).catch(function (e) { if (!D) box.replaceChildren(el('p', { class: 'tk-e', role: 'alert' }, [e]), nut('Tải lại', tai)); }); }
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
    function bao(ten, mk) {
      var tin = 'Tài khoản web Văn phòng Peekaboo của ' + ten + ':\nTrang: ' + location.origin + '/peekaboooffice/\nChọn tên: ' + ten + '\nMật khẩu: ' + mk + '\nVào rồi bấm 🔑 Change password để đổi mật khẩu riêng nhé.';
      var m = el('p', { class: 'tk-m' }, [tin]), c = nut('Chép tin nhắn', function () { var ok = function () { c.textContent = 'Đã chép'; }; if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(tin).then(ok, chon); else chon(); }, 'y');
      function chon() { var r = document.createRange(); r.selectNodeContents(m); var s = getSelection(); s.removeAllRanges(); s.addRange(r); try { document.execCommand('copy'); c.textContent = 'Đã chép'; } catch (e) {} }
      var d = el('dialog', { class: 'tk-d', 'aria-label': 'Mật khẩu của ' + ten }, [el('h2', {}, ['Gửi riêng cho ' + ten]), el('p', {}, ['Mật khẩu chỉ hiện lần này. Quên thì đặt lại mật khẩu mới.']), m, el('div', { class: 'tk-a' }, [nut('Đóng', function () { d.close(); }), c])]);
      d.addEventListener('close', function () { d.remove(); }); document.body.append(d); d.showModal();
    }
    function them() {
      var con = D.vp.filter(function (v) { return !D.ds.some(function (x) { return x.vp === v; }); });
      var s = el('select', {}, [el('option', { value: '' }, ['Chọn nhân viên…'])].concat(con.map(function (v) { return el('option', { value: v }, [hien(v)]); }))), n = chonNhom(''), mk = el('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', maxlength: 30, value: sinh() });
      mk.value = sinh(); s.onchange = function () { if (!s.value || n.v()) return; var i = n.el.querySelector('[value=' + (/\bTA$/i.test(hien(s.value)) ? 'ta' : 'vp') + ']'); i.checked = true; };   /* gợi ý nhóm theo tên, vẫn đổi được */
      hop('Thêm tài khoản', [con.length ? null : el('p', {}, ['Mọi người trong danh sách đã có tài khoản. Người mới thì thêm tên vào cột nhân viên văn phòng (tab SETTING của file Quản lý) trước.']), el('label', { class: 'f' }, ['Nhân viên', s]), n.el, el('label', { class: 'f' }, ['Mật khẩu đầu tiên', mk])], function () {
        if (!s.value) return 'Chọn nhân viên trước nhé.'; if (!n.v()) return 'Chọn nhóm quyền trước nhé.'; var ten = hien(s.value), m = mk.value.trim();
        return goi({ type: 'tk_luu', ten: ten, vp: s.value, nhom: n.v(), mk: m }).then(function () { bao(ten, m); });
      }, 'Tạo tài khoản');
    }
    function doiNhom(x) { var n = chonNhom(x.nhom); hop('Nhóm quyền của ' + x.ten, [n.el], function () { return goi({ type: 'tk_luu', id: x.id, nhom: n.v() }); }, 'Lưu'); }
    function datLai(x) { var mk = el('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', maxlength: 30 }); mk.value = sinh(); hop('Đặt lại mật khẩu của ' + x.ten, [el('p', {}, ['Mật khẩu cũ hết dùng được ngay.']), el('label', { class: 'f' }, ['Mật khẩu mới', mk])], function () { var m = mk.value.trim(); if (!m) return 'Nhập mật khẩu mới nhé.'; return goi({ type: 'tk_luu', id: x.id, mk: m }).then(function () { bao(x.ten, m); }); }, 'Đặt lại'); }
    function khoa(x) { hop('Khoá tài khoản của ' + x.ten + '?', [el('p', {}, [x.ten + ' sẽ không vào được trang Văn phòng nữa. Những gì đã ghi vẫn giữ nguyên, và mở lại lúc nào cũng được.'])], function () { return goi({ type: 'tk_luu', id: x.id, khoa: 1 }); }, 'Khoá tài khoản', 'r'); }
    function chung() {
      var mo = D.chung; hop(mo ? 'Khoá tài khoản dùng chung?' : 'Mở lại tài khoản dùng chung?', [el('p', {}, [mo ? 'Từ lúc này ai cũng phải vào bằng tài khoản của mình. Mật khẩu in và tải tài liệu vẫn như cũ.' : 'Ai biết mật khẩu chung sẽ vào được trang Văn phòng với đủ quyền.'])], function () { return goi({ type: 'tk_chung', mo: mo ? 0 : 1 }); }, mo ? 'Khoá tài khoản chung' : 'Mở lại', mo ? 'r' : 'y');
    }
    function ve() {
      var A = D.ds.slice().sort(function (a, b) { return !!a.khoa - !!b.khoa || (a.nhom === 'ta') - (b.nhom === 'ta'); });
      box.replaceChildren(el('div', { class: 'tk-top' }, [el('img', { src: BOO + 'office.png', alt: '' }), el('div', {}, [el('h2', {}, ['👥 Tài khoản Văn phòng']), el('p', {}, ['Mỗi người một tài khoản, web tự ghi đúng tên người làm.'])]), nut('＋ Thêm tài khoản', them, 'y')]),
        A.length ? el('ul', { class: 'tk-l' }, A.map(function (x) {
          var moLai = nut('Mở lại', function () { moLai.disabled = true; goi({ type: 'tk_luu', id: x.id, khoa: 0 }).catch(function (e) { moLai.disabled = false; alertLoi(moLai, e); }); }, 'y');
          return el('li', { class: x.khoa ? 'k' : '' }, [el('div', {}, [el('b', {}, [x.ten]), el('small', {}, [NHOM[x.nhom] ? NHOM[x.nhom][0] : x.nhom])]), el('small', {}, [x.khoa ? '🔒 Đã khoá lúc ' + luc(x.khoa) : x.vao ? 'Vào lần cuối lúc ' + luc(x.vao) : 'Chưa vào lần nào']),
            el('div', { class: 'n' }, x.khoa ? [moLai] : [nut('Đổi nhóm', function () { doiNhom(x); }), nut('Đặt lại mật khẩu', function () { datLai(x); }), nut('Khoá', function () { khoa(x); }, 'r')])]);
        })) : el('p', { style: 'margin:0 0 18px' }, ['Chưa có tài khoản riêng nào. Bấm ＋ Thêm tài khoản để tạo cho từng người.']),
        el('div', { class: 'tk-c' }, [el('div', {}, [el('h3', {}, ['Tài khoản dùng chung']), el('p', {}, [D.chung ? 'Đang mở. Khi mọi người đã quen tài khoản riêng thì khoá lại.' : 'Đã khoá. Mọi người vào bằng tài khoản của mình.'])]), nut(D.chung ? 'Khoá tài khoản chung' : 'Mở lại', chung, D.chung ? 'r' : '')]));
    }
    function alertLoi(b, e) { var p = el('p', { class: 'tk-e', role: 'alert' }, [String(e)]); b.after(p); setTimeout(function () { p.remove(); }, 6000); }
    root.__tk = tai; tai();
  }
  window.PKTKhoan = { mount: mount };
})();
