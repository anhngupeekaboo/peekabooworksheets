/* Xem màn hình giáo viên từ Dashboard (mục 👩‍🏫 Giáo viên, tong/dash.js): chỉ xem, không cần mật khẩu của giáo viên.
   Chỉ chạy khi trang nằm trong khung tên "pk-xem|<tên giáo viên>" của Dashboard và tab đó đang đăng nhập tài khoản Tổng hoặc tài khoản quản lý riêng.
   - Mọi lệnh gửi Apps Script đổi thành { gv: 'Tổng', pw: mật khẩu Tổng, xem: tên giáo viên }; máy chủ kiểm quyền Tổng rồi trả dữ liệu của giáo viên (xemMo_).
   - Lệnh ghi (lưu phiếu, bấm Done, đổi ảnh…) bị chặn ở đây và cả ở máy chủ.
   - sessionStorage, localStorage trong khung là bản tạm: không đụng tới phiên Dashboard.
   Nạp đầu tiên trong <head> của giaovien/index.html và giaovien/phieu.html. */
(function () {
  var m = /^pk-xem\|(.+)$/.exec(window.name || ''), of = null;
  if (!m || window.parent === window) return;
  try { if (window.parent.location.origin !== location.origin) return; of = JSON.parse(sessionStorage.getItem('pk-office')); } catch (e) {}
  if (!of || of.u !== 'Tổng' && of.nhom !== 'ad') return;
  var gv = m[1], DOC = ['mt', 'xl', 'login', 'results', 'vdnam', 'alerts', 'vd', 'pd', 'bc', 'pnx_load', 'bv_ds', 'bv_anh', 'ot', 'hs_xem'];   /* giống XEM_DOC trong Apps Script */
  window.PK_XEM = gv;

  var P = Storage.prototype, get = P.getItem, SS = window.sessionStorage, tam = [{ 'pk-portal': JSON.stringify([gv, '']) }, {}];
  var o = function (s) { return tam[s === SS ? 0 : 1]; };
  P.getItem = function (k) { var t = o(this); return k in t ? t[k] : this === SS ? null : get.call(this, k); };
  P.setItem = function (k, v) { o(this)[k] = String(v); };
  P.removeItem = function (k) { o(this)[k] = null; };

  var bao = null, het = 0;
  function nhac() {
    if (!bao) {
      bao = document.createElement('div'); bao.setAttribute('role', 'status');
      bao.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483600;background:#22264A;color:#fff;border-radius:16px;padding:12px 20px;font:800 16px/1.4 Nunito,system-ui,sans-serif;max-width:90vw;box-shadow:0 8px 24px #0005';
    }
    bao.textContent = 'Đang xem màn hình của ' + gv + ': chỉ xem, không lưu thay đổi.';
    document.body.append(bao); clearTimeout(het); het = setTimeout(function () { bao.remove(); }, 4000);
  }
  var gui = window.fetch;
  window.fetch = function (u, q) {
    var b = null; if (q && typeof q.body === 'string' && /^https:\/\/script\.google\.com\//.test(u)) try { b = JSON.parse(q.body); } catch (e) {}
    if (!b) return gui.apply(window, arguments);
    if (DOC.indexOf(b.type) < 0 || b.url) { nhac(); return Promise.resolve(new Response(JSON.stringify({ ok: false, error: 'Đang xem màn hình giáo viên: chỉ xem, không lưu thay đổi.' }))); }
    b.gv = of.u; b.pw = of.p; b.xem = gv;
    return gui.call(window, u, Object.assign({}, q, { body: JSON.stringify(b) }));
  };
})();
