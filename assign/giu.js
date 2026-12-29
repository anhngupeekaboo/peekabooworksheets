/* Giữ đăng nhập trên máy (Teacher, Office, Dashboard): tick "Lưu tài khoản trên máy này" thì lần sau mở trang hay bấm tải lại vào thẳng.
   Máy chỉ giữ "khoá máy" do Apps Script cấp (login kèm giu: 1 → may), không giữ mật khẩu; khoá dùng thay mật khẩu ở mọi lệnh, trừ đổi mật khẩu, mở khoá in và mã Doanh thu.
   Khoá hết hiệu lực khi đổi mật khẩu, khi tài khoản bị khoá, hoặc 60 ngày không mở. Bấm Log out / Đăng xuất / Thoát là xoá khỏi máy.
   localStorage 'pk-giu' = { gv: [tên, khoá], vp: […], tong: […] }, mỗi trang một ngăn. */
(function () {
  var K = 'pk-giu', box = null, vuaGo = false, KHONG = window.parent !== window;   /* mở trong khung của Dashboard: dùng phiên của Dashboard, không lưu */
  function all() { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { return {}; } }
  function put(o) { try { if (Object.keys(o).length) localStorage.setItem(K, JSON.stringify(o)); else localStorage.removeItem(K); } catch (e) {} }
  var laKhoa = function (p) { return /^pk1\./.test(String(p || '')); };
  /* máy này: mã ngẫu nhiên và loại máy, gửi kèm login để máy chủ báo khi có máy lạ (cbMay_) */
  function mid() { try { var x = localStorage.getItem('pk-may'); if (!/^[\w-]{16,40}$/.test(x || '')) { var a = new Uint32Array(4); crypto.getRandomValues(a); x = [].map.call(a, function (n) { return ('0000000' + n.toString(16)).slice(-8); }).join(''); localStorage.setItem('pk-may', x); } return x; } catch (e) { return ''; } }
  function mten() { var u = navigator.userAgent, m = /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) || /Macintosh/.test(u) && navigator.maxTouchPoints > 1 ? 'iPad' : /Android/.test(u) ? 'Điện thoại Android' : /Macintosh/.test(u) ? 'Máy Mac' : /Windows/.test(u) ? 'Máy Windows' : 'Máy khác'; return m + ', ' + (/Edg/.test(u) ? 'Edge' : /coc_coc/i.test(u) ? 'Cốc Cốc' : /CriOS|Chrome/.test(u) ? 'Chrome' : /FxiOS|Firefox/.test(u) ? 'Firefox' : /Safari/.test(u) ? 'Safari' : 'trình duyệt khác'); }
  window.PKGiu = {
    mid: mid, mten: mten,
    laKhoa: laKhoa,
    /* thêm ô tick dưới ô mật khẩu */
    ve: function (form) {
      if (KHONG || box) return;
      var l = document.createElement('label'), s = document.createElement('span'), n = document.createElement('small');
      box = document.createElement('input'); box.type = 'checkbox'; box.checked = true;
      l.style.cssText = 'display:flex;align-items:center;gap:10px;margin:0 0 14px;cursor:pointer;font-weight:800'; box.style.cssText = 'width:22px;height:22px;margin:0;flex:none;accent-color:#33479C';
      n.style.cssText = 'display:block;font-size:14px;font-weight:700;color:#5B5F80'; n.textContent = 'Máy dùng chung nhiều người thì bỏ tick.';
      s.append('Lưu tài khoản trên máy này', n); l.append(box, s); form.querySelector('.err').before(l);
      form.addEventListener('submit', function () { vuaGo = true; }, true);   /* phiên cũ của tab (bỏ tick) tự vào lại thì không lưu */
    },
    /* có xin khoá máy không: đang vào bằng khoá, hoặc vừa gõ mật khẩu và có tick */
    xin: function (p) { return !KHONG && (laKhoa(p) || (vuaGo && box && box.checked)) ? 1 : 0; },
    /* sau khi đăng nhập đúng: trả về chuỗi dùng làm mật khẩu cho phiên này */
    luu: function (o, u, p, j) { if (KHONG) return p; var a = all(); if (j.may) a[o] = [u, j.may]; else if (!laKhoa(p)) delete a[o]; put(a); return j.may || p; },
    doc: function (o) { var x = KHONG ? null : all()[o]; return x && x[0] && laKhoa(x[1]) ? x : null; },
    xoa: function (o) { if (KHONG) return; var a = all(); delete a[o]; put(a); }
  };
})();
