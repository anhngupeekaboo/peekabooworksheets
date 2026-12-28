/* 💬 CRM Zalo (CRM360 Omichat) cho Dashboard, Office và trang giáo viên: hiện tên đăng nhập CRM của tài khoản đang mở, khung CRM ngay trong trang (cô chốt 28/12: không mở tab mới).
   KHÔNG ghi mật khẩu CRM vào đây: kho này công khai. Mỗi người tự đăng nhập trên trang CRM, trình duyệt nhớ giúp.
   PKCRM.mount(root, { gv: 'Ms. Trâm' }) cho giáo viên; { ql: true } cho quản lý; {} cho văn phòng. PKCRM.nav(wb, …): nút trên thanh menu Office.
   Tên CRM của giáo viên theo mẫu Ms<tên không dấu>_peekaboo. Tài khoản nào đặt khác mẫu thì thêm vào RIENG. */
(function () {
  var CRM = 'https://peekaboo.crm360.vn/crm-v2/omichat/zalo', RIENG = {};
  var CSS = '.crm{margin:14px 0;color:#22264A;font:600 16px/1.45 Nunito,system-ui,sans-serif}.crm .h{display:flex;flex-wrap:wrap;align-items:center;gap:10px 26px}.crm p{margin:10px 0 12px}.crm iframe{display:block;width:100%;height:max(560px,calc(100vh - 120px));border:2px solid #F2E3A6;border-radius:16px;background:#fff;box-sizing:border-box}' +
    '.crm .u{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px}.crm code{font:800 17px/1.3 ui-monospace,Menlo,Consolas,monospace;overflow-wrap:anywhere}' +
    '.crm .b{all:unset;box-sizing:border-box;cursor:pointer;display:inline-block;border:2px solid #33479C;border-radius:99px;padding:9px 18px;min-height:44px;font:800 15.5px/1.35 Nunito,system-ui,sans-serif;color:#33479C;text-align:center}.crm .b:focus-visible{outline:3px solid #0984e3;outline-offset:2px}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { e.append(c); }); return e; }
  function tenGv(gv) {
    var k = String(gv || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/^\s*(ms|mr|mrs)\.?\s+/, '').replace(/[^a-z]/g, '');
    return RIENG[gv] || 'Ms' + k + '_peekaboo';
  }
  function chep(b, s) {
    var ok = function () { b.textContent = 'Đã chép'; setTimeout(function () { b.textContent = 'Chép tên'; }, 1800); };
    var cu = function () { var t = el('textarea', { readonly: '', style: 'position:fixed;opacity:0' }); t.value = s; document.body.append(t); t.select(); try { if (document.execCommand('copy')) ok(); } catch (e) {} t.remove(); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(s).then(ok, cu); else cu();
  }
  function the(ten, user) {
    var c = el('button', { type: 'button', class: 'b' }, ['Chép tên']); c.onclick = function () { chep(c, user); };
    return el('div', { class: 'u' }, [el('span', {}, [ten + ':']), el('code', {}, [user]), c]);
  }
  /* nút trên thanh menu cao nhất của Office, đứng sau các mục của văn phòng */
  function nav(wb, o) {
    var menu = document.querySelector('header nav'), box = el('div', { class: 'wr body', hidden: '' }), a = el('a', { href: '#crm-zalo' }, [PKCRM.TEN]), sau = menu.querySelector('a[href="lotrinh.html"]');
    wb.parentNode.append(box); if (sau) sau.before(a); else menu.append(a);
    a.onclick = function (e) {
      e.preventDefault(); [].forEach.call(wb.parentNode.children, function (x) { if (x !== box) x.hidden = true; }); [].forEach.call(menu.querySelectorAll('a'), function (x) { x.classList.toggle('on', x === a); });
      box.hidden = false; PKCRM.mount(box, o); scrollTo(0, 0);
    };
    menu.addEventListener('click', function (e) { var t = e.target.closest('a'); if (t && t !== a) { box.hidden = true; a.classList.remove('on'); } }, true);
  }
  window.PKCRM = {
    TEN: '💬 CRM Zalo', ten: tenGv, nav: nav,
    mount: function (root, o) {
      if (root.firstChild) return; o = o || {};
      if (!document.getElementById('crm-css')) document.head.append(el('style', { id: 'crm-css' }, [CSS]));
      var L = o.gv ? [['Tài khoản của ' + o.gv, tenGv(o.gv)]] : o.ql ? [['Quản lý', 'Admin'], ['Trung tâm', 'peekaboo']] : [['Trung tâm', 'peekaboo']];
      root.append(el('div', { class: 'crm' }, [el('div', { class: 'h' }, L.map(function (x) { return the(x[0], x[1]); })),
        el('p', {}, ['Đăng nhập bằng tên ở trên và mật khẩu CRM của mình. Máy dùng chung thì đăng xuất CRM khi xong.' + (o.ql ? ' Muốn đổi tài khoản thì đăng xuất CRM trước.' : '')]),
        /* Dashboard đang xem màn hình giáo viên: không mở khung, vì sẽ hiện CRM của người đang xem */
        window.PK_XEM ? '' : el('iframe', { src: CRM, title: 'CRM Zalo', allow: 'clipboard-read; clipboard-write' })]));
    }
  };
})();
