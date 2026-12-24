/* Cổng giáo viên: nút 🔑 Change password, cô tự đổi mật khẩu của mình (Apps Script type 'pw_change').
   PKPass(EP, gv, done(mật khẩu mới)) trả về nút; done được gọi sau khi máy chủ đã lưu.
   Quy tắc mật khẩu giống pwBad_ trong assign/apps-script.gs. */
(function () {
  var el = PKC.el, n = 0;
  function bad(p) { return !/^[A-Za-z0-9!@#$%&*_.?-]{6,30}$/.test(p) || /^[@-]/.test(p); }
  function field(label, ac) {
    var id = 'npw' + (++n), i = el('input', { id: id, type: 'password', autocomplete: ac, required: '', maxlength: 60, autocapitalize: 'off', spellcheck: 'false' });
    return { i: i, k: [el('label', { for: id }, [label]), i] };
  }
  function errOf(e) {
    e = String(e || '');
    return /quá 5 lần/.test(e) ? 'Too many wrong tries. Please wait 15 minutes and try again.' : /Sai tên/.test(e) ? 'Your current password is not correct.' : /missing name/.test(e) ? 'This feature is not ready yet. Please ask the office.' : e || 'Could not save. Please try again.';
  }
  window.PKPass = function (EP, gv, done) {
    var b = el('button', { class: 'pill', type: 'button' }, ['🔑 Change password']);
    b.onclick = function () {
      var o = field('Current password', 'current-password'), a = field('New password', 'new-password'), c = field('New password again', 'new-password');
      var err = el('div', { class: 'err', role: 'alert' }), go = el('button', { class: 'btn', type: 'submit' }, ['Save']), no = el('button', { class: 'pill', type: 'button', style: 'width:100%;margin-top:14px' }, ['Cancel']);
      var show = el('input', { type: 'checkbox', style: 'display:inline-block;width:20px;height:20px;margin:0 8px 0 0;vertical-align:-4px' });
      show.onchange = function () { [o, a, c].forEach(function (x) { x.i.type = show.checked ? 'text' : 'password'; }); };
      var f = el('form', { class: 'box', style: 'box-shadow:none;width:100%;box-sizing:border-box' }, [el('h2', { style: 'margin:0 0 14px;font-size:28px' }, ['Change password']),
        el('input', { type: 'text', autocomplete: 'username', value: gv, style: 'display:none', readonly: '' })].concat(o.k, a.k,
        [el('p', { style: 'margin:-10px 0 14px;font-size:14.5px;font-weight:600' }, ['At least 6 letters or numbers, no spaces, no Vietnamese accents.'])], c.k, [el('label', { style: 'margin:-4px 0 14px;cursor:pointer' }, [show, 'Show passwords']), err, go, no]));
      var d = el('dialog', { 'aria-label': 'Change password', style: 'border:0;padding:0;border-radius:32px;width:min(420px,calc(100vw - 24px))' }, [f]);
      no.onclick = function () { d.close(); }; d.onclose = function () { d.remove(); };
      d.oncancel = function (e) { if (go.disabled) e.preventDefault(); };
      f.onsubmit = function (e) {
        e.preventDefault(); if (go.disabled) return;
        var x = o.i.value.trim(), y = a.i.value, bz = function (t, i) { err.textContent = t; i.focus(); };
        if (bad(y)) return bz('Please use 6 to 30 letters or numbers, with no spaces or accents.', a.i);
        if (y !== c.i.value) return bz('The two new passwords are not the same.', c.i);
        if (y === x) return bz('The new password must be different from the current one.', a.i);
        err.textContent = ''; go.disabled = no.disabled = true; go.textContent = 'Saving…';
        fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'pw_change', gv: gv, pw: x, moi: y }) })
          .then(function (r) { return r.json(); })
          .then(function (j) {
            go.disabled = no.disabled = false; go.textContent = 'Save';
            if (!j.ok) { err.textContent = errOf(j.error); return; }
            done(y);
            f.replaceChildren(el('h2', { style: 'margin:0 0 10px;font-size:28px' }, ['✅ Password changed']), el('p', { role: 'status', style: 'margin:0 0 16px' }, ['Use the new password the next time you log in.']), no);
            no.textContent = 'OK'; no.focus();
          })
          .catch(function () { go.disabled = no.disabled = false; go.textContent = 'Save'; err.textContent = 'No answer from the server. Please check your internet, then log in again to see which password works.'; });
      };
      document.body.append(d); d.showModal(); o.i.focus();
    };
    return b;
  };
})();
