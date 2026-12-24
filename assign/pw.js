/* Ô mật khẩu của Văn phòng và Dashboard: nút 👁 để xem mật khẩu đang nhập; trình duyệt hay tự điền sẵn
   mật khẩu đã lưu của trang khác (cùng địa chỉ github.io), gõ thêm vào là thành sai: bấm vào ô thì xoá phần tự điền đó. */
(function () {
  var pw = document.getElementById('pw'); if (!pw) return;
  var typed = false, box = document.createElement('div'), eye = document.createElement('button');
  pw.setAttribute('autocomplete', 'new-password');
  box.style.cssText = 'position:relative';
  pw.parentNode.insertBefore(box, pw); box.appendChild(pw); box.appendChild(eye);
  pw.style.paddingRight = '56px';
  eye.type = 'button'; eye.textContent = '👁';
  eye.style.cssText = 'position:absolute;right:4px;top:4px;width:44px;height:44px;border:0;background:none;font-size:20px;cursor:pointer;opacity:.55';
  function set(on) {
    pw.type = on ? 'text' : 'password'; eye.style.opacity = on ? '1' : '.55';
    eye.setAttribute('aria-label', on ? 'Hide password' : 'Show password'); eye.title = on ? 'Hide password' : 'Show password'; eye.setAttribute('aria-pressed', String(on));
  }
  eye.addEventListener('click', function () { set(pw.type === 'password'); });
  /* phím thật hoặc dán: có inputType; trình duyệt tự điền: không có */
  pw.addEventListener('input', function (e) { typed = !!(pw.value && e.inputType && e.inputType !== 'insertReplacementText'); });
  pw.addEventListener('focus', function () { if (!typed && pw.value) pw.value = ''; });
  pw.form.addEventListener('submit', function () { set(false); }, true);
  set(false);
})();
