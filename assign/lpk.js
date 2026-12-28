/* Trang lesson plan đã khoá: nội dung trong file là bản mã hoá (AES-GCM, do tools/lp_lock.py ghi).
   Đăng nhập đúng thì Apps Script (type lp_key) mới trả chìa khoá của trang; giáo viên chỉ nhận chìa của cấp độ mình đang dạy. */
(function () {
  var EP = 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec';
  var box = document.getElementById('lpk'), msg = document.getElementById('lpk-m'), slug = box.getAttribute('data-slug'), KEY = 'pk-lpk';
  function get(k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } }
  var o = get('pk-office'), t = get('pk-portal'), u = o ? o.u : t ? t[0] : '', p = o ? o.p : t ? t[1] : '';
  if (!u || !p) { PKGate(); return; }
  function bytes(s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }
  function open(key) {
    var raw = bytes(box.textContent.trim());
    return crypto.subtle.importKey('raw', bytes(key), 'AES-GCM', false, ['decrypt'])
      .then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: raw.slice(0, 12) }, k, raw.slice(12)); })
      .then(function (b) {
        var h = new TextDecoder().decode(b), base = document.querySelector('base');
        if (base) h = h.replace(/<head>/i, function () { return '<head><base href="' + base.getAttribute('href') + '">'; });
        /* Chìa đã lưu trong phiên (mở lại trang) thì giải mã xong trước khi trình duyệt đọc hết phần vỏ: lúc đó document.open() bị bỏ qua,
           lesson plan bị ghi nối vào dưới màn hình chờ. Chờ phần vỏ tải xong rồi mới thay nội dung. */
        var put = function () { document.open(); document.write(h); document.close(); };
        if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(put, 0); }, { once: true });
        else put();
      });
  }
  function say(s, again) {
    msg.textContent = s;
    if (!again) return;
    var b = document.createElement('button'); b.type = 'button'; b.textContent = 'Thử lại'; b.onclick = function () { say('Đang mở lesson plan…'); ask(); };
    msg.append(document.createElement('br'), b);
  }
  function ask() {
    fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'lp_key', gv: u, pw: p, trang: slug }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j.ok && j.key) {
          var c = get(KEY); if (!c || c.u !== u) c = { u: u, k: {} };
          c.k[slug] = j.key; try { sessionStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
          return open(j.key);
        }
        if (/^Sai tên/.test(j.error)) { PKGate(); return; }
        say(j.error || 'Chưa mở được lesson plan.', !j.khong);
      })
      .catch(function () { say('Chưa mở được lesson plan. Kiểm tra mạng rồi thử lại nhé.', true); });
  }
  var c = get(KEY), k = c && c.u === u && c.k[slug];
  if (k) open(k).catch(ask); else ask();
})();
