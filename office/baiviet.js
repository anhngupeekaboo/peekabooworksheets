/* ✍️ Bài viết của học sinh: danh sách bài nộp và màn hình chữa bài. Dùng chung cho Dashboard, Văn phòng, trang giáo viên.
   PKBV.mount(root, { EP, u, p, onDem }): Văn phòng, Tổng thấy mọi lớp; giáo viên thấy lớp mình. PKBV.dem(o, cb): số bài chưa chữa.
   Dữ liệu: Apps Script bv_ds, bv_luu. Phần vẽ bài chữa: assign/viet.js. */
(function () {
  var el = function (t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); [].concat(k == null ? [] : k).forEach(function (c) { if (c != null) e.append(c); }); return e; };
  var css = '.bv{padding-top:18px;color:#22264A;font:600 16.5px/1.5 Nunito,system-ui,sans-serif}.bv h2{font:800 28px/1.25 "Baloo 2",Nunito,sans-serif;color:#33479C;margin:0 0 12px}.bv h3{font:800 20px/1.3 "Baloo 2",Nunito,sans-serif;color:#33479C;margin:0}.bv p{margin:4px 0}.bv small{color:#5B5F80;font-size:14.5px;font-weight:600}' +
    '.bv-n{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:0 0 14px}.bv-n button{all:unset;box-sizing:border-box;cursor:pointer;background:#fff;border:2px solid #F2E3A6;border-radius:18px;padding:10px 14px;font-weight:800;font-size:15.5px;line-height:1.3}.bv-n b{display:block;font:800 28px/1.1 "Baloo 2",Nunito,sans-serif;color:#33479C}.bv-n button[aria-pressed=true]{background:#FFD84D;border-color:#E0B21A}' +
    '.bv :is(button,a,select,input,textarea):focus-visible{outline:3px solid #0984e3;outline-offset:2px}.bv-f{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}.bv select,.bv input,.bv textarea{box-sizing:border-box;font:600 16.5px/1.45 Nunito,sans-serif;color:#22264A;background:#fff;border:2px solid #CDD4EC;border-radius:12px;padding:9px 12px;max-width:100%;-webkit-user-select:text;user-select:text}.bv textarea,.bv input{width:100%}.bv textarea{min-height:92px}' +
    '.bv-l{display:grid;gap:10px}.bv-i,.bv-c{background:#fff;border:2px solid #F2E3A6;border-radius:20px;padding:14px 18px}.bv-i{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center}.bv-i>div:first-child{flex:1 1 280px;min-width:0}.bv-i .bv-x{color:#1f7a45;font-weight:800}.bv-i .bv-d{color:#b3261e;font-weight:800}.bv-i .bv-w{color:#8a5200;font-weight:800}' +
    '.bv-b{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;font-weight:800;border:2px solid #33479C;color:#33479C;background:#fff;border-radius:13px;padding:9px 16px;min-height:44px}.bv-b.y{background:#FFD204;border-color:#FFD204;color:#22264A}.bv-b[aria-pressed=true]{background:#33479C;color:#fff}.bv-b:disabled{opacity:.55;cursor:default}.bv-r{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}' +
    '.bv-g{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:16px;align-items:start;margin-top:12px}.bv-de{white-space:pre-line;overflow-wrap:anywhere;max-height:260px;overflow:auto}.bv-tx{white-space:pre-wrap;overflow-wrap:anywhere;background:#FFFBEA;border-radius:14px;padding:14px 16px;margin:10px 0;font-size:18px;line-height:1.9}.bv-tx span{cursor:pointer;border-radius:5px;padding:2px 1px}.bv-tx span:hover{background:#FFE88F}.bv-tx .ch{background:#FFD204}.bv-tx .lo{background:#FFE1DE;box-shadow:inset 0 -3px #d8402f}' +
    '.bv-e{border-top:1px solid #F2E3A6;padding:9px 0;display:flex;gap:10px;align-items:flex-start}.bv-e>div{flex:1;min-width:0;overflow-wrap:anywhere}.bv-e del{color:#b3261e}.bv-e ins{color:#14663a;font-weight:800;text-decoration:none}.bv-e button{all:unset;cursor:pointer;font-weight:800;color:#33479C;text-decoration:underline;padding:6px 4px}.bv-s{background:#EEF1FB;border-radius:14px;padding:12px 14px;margin:10px 0;display:grid;gap:8px}.bv label{font-weight:800;display:block}.bv-er{color:#b3261e;font-weight:800}.bv-er:empty,.bv-ok:empty{display:none}.bv-ok{color:#1f7a45;font-weight:800}' +
    '@media(max-width:820px){.bv-g{grid-template-columns:minmax(0,1fr)}.bv-n button{padding:9px 10px;font-size:14px}.bv-n b{font-size:24px}}';
  function addCss() { if (!document.getElementById('bv-css')) document.head.append(el('style', { id: 'bv-css' }, css)); PKViet.css(); }
  function luc(t) { return t ? PKViet.luc(t) : ''; }
  function gui(o, b) { b.gv = o.u; b.pw = o.p; return PKViet.post(o.EP, b).then(function (j) { if (!j.ok) throw new Error(j.error === 'missing name' ? 'Phần này chưa được bật.' : j.error || 'Chưa lưu được. Thử lại sau ít phút nhé.'); return j; }, function () { throw new Error('Chưa kết nối được. Thử lại sau ít phút nhé.'); }); }
  function loaiCua(x) { return x.xong ? 'x' : x.cach === 'Sửa trên lớp' ? 'l' : 'c'; }
  function be(x) { return x.ten + (x.nick ? ' (' + x.nick + ')' : ''); }
  function cho(x) { var m = x.at.match(/^(\d+)-(\d+)-(\d+)/), n = m ? Math.floor((Date.now() - new Date(+m[1], m[2] - 1, +m[3])) / 864e5) : 0; return n > 0 ? 'Đã chờ ' + n + ' ngày' : 'Nộp hôm nay'; }
  function linkCua(x) { return new URL('../bai-viet/?b=' + x.id, ROOT).href; }
  var ROOT = document.currentScript.src;
  function copy(t, b) { var cu = b.textContent, ok = function () { b.textContent = 'Đã copy'; setTimeout(function () { b.textContent = cu; }, 1800); }; navigator.clipboard && isSecureContext ? navigator.clipboard.writeText(t).then(ok, function () { prompt('Copy nội dung này:', t); }) : prompt('Copy nội dung này:', t); }

  function mount(root, o) {
    addCss(); var DS = null, loc = 'c', gv = '', lop = '', moId = o.mo || ''; root.textContent = ''; var W = el('div', { class: 'bv' }, el('p', { role: 'status' }, 'Đang tải bài viết…')); root.append(W);
    function tai() { return gui(o, { type: 'bv_ds' }).then(function (j) { DS = j.items; dem(); if (moId) { var x = DS.filter(function (y) { return y.id === moId; })[0]; moId = ''; if (x) return chua(x); } ds(); }).catch(function (e) { W.textContent = ''; W.append(el('h2', {}, 'Bài viết của học sinh'), el('p', { class: 'bv-er', role: 'alert' }, e.message)); }); }
    function dem() { if (o.onDem) o.onDem(DS.filter(function (x) { return loaiCua(x) === 'c'; }).length); }
    function thay(x) { DS = DS.map(function (y) { return y.id === x.id ? x : y; }); dem(); }
    function chon(ten, a, v, fn) { var s = el('select', { 'aria-label': ten }, [el('option', { value: '' }, ten)].concat(a.map(function (t) { return el('option', { value: t }, t); }))); s.value = v; s.onchange = function () { fn(s.value); ds(); }; return s; }
    function duy(k, A) { var m = {}; A.forEach(function (x) { if (x[k]) m[x[k]] = 1; }); return Object.keys(m).sort(); }
    function ds() {
      W.textContent = ''; var L = DS.filter(function (x) { return (!gv || x.gv === gv) && (!lop || x.lop === lop); }), T = { c: 'Chưa chữa', l: 'Chờ sửa trên lớp', x: 'Đã chữa' }, gvs = duy('gv', DS);
      W.append(el('h2', {}, 'Bài viết của học sinh'), el('div', { class: 'bv-n', role: 'group', 'aria-label': 'Lọc bài' }, ['c', 'l', 'x'].map(function (k) {
        return el('button', { type: 'button', 'aria-pressed': String(loc === k), onclick: function () { loc = k; ds(); } }, [el('b', {}, String(L.filter(function (x) { return loaiCua(x) === k; }).length)), T[k]]); })));
      var f = el('div', { class: 'bv-f' }); if (gvs.length > 1) f.append(chon('Mọi giáo viên', gvs, gv, function (v) { gv = v; lop = ''; })); f.append(chon('Mọi lớp', duy('lop', DS.filter(function (x) { return !gv || x.gv === gv; })), lop, function (v) { lop = v; })); W.append(f);
      var a = L.filter(function (x) { return loaiCua(x) === loc; });
      if (!a.length) { W.append(el('p', {}, loc === 'c' ? 'Không còn bài nào chờ chữa.' : loc === 'l' ? 'Chưa có bài nào chờ sửa trên lớp.' : 'Chưa có bài nào được chữa trong 60 ngày qua.')); return; }
      W.append(el('div', { class: 'bv-l' }, a.map(function (x) {
        var tt = x.xong ? [el('p', { class: 'bv-x' }, 'Đã chữa: ' + x.cach), el('small', {}, x.ngSua + ', ' + luc(x.xong) + (x.xem ? '. Học sinh đã xem.' : '. Học sinh chưa xem.'))]
          : x.cach ? [el('p', { class: 'bv-w' }, x.cach), el('small', {}, x.ngChon + ' chọn lúc ' + luc(x.luc))] : [el('p', { class: 'bv-d' }, 'Chưa chọn cách sửa'), el('small', {}, cho(x))];
        if (x.note) tt.push(el('p', {}, 'Ghi chú: ' + x.note));
        return el('div', { class: 'bv-i' }, [el('div', {}, [el('h3', {}, be(x)), el('p', {}, x.bai), el('small', {}, ['Lớp ' + x.lop, x.gv, 'nộp ' + luc(x.at), x.tu + ' từ'].filter(Boolean).join(' · '))]), el('div', {}, tt),
          el('button', { type: 'button', class: 'bv-b' + (x.xong ? '' : ' y'), onclick: function () { chua(x); } }, x.xong ? 'Xem bài chữa' : 'Mở bài')]);
      })));
    }

    function chua(x) {
      var cach = x.cach === 'Sửa trên lớp' ? 'lop' : x.cach ? 'ngay' : '', loi = x.loi.map(function (l) { return { i: l.i, s: l.s, d: l.d, g: l.g }; }), a = -1, b = -1, ban = false;
      W.textContent = ''; scrollTo(0, 0);
      var tx = el('div', { class: 'bv-tx', lang: 'en' }), sua = el('div'), dsL = el('div'), err = el('p', { class: 'bv-er', role: 'alert' }), ok = el('p', { class: 'bv-ok', role: 'status' }), than = el('div');
      var tu = [], re = /\S+/g, m; while ((m = re.exec(x.txt))) { var t = m[0], d0 = t.match(/^[("'“‘\[]*/)[0].length, d1 = t.slice(d0).match(/[)"'”’\],.!?;:]*$/)[0].length; if (d0 + d1 >= t.length) { d0 = d1 = 0; } tu.push([m.index + d0, m.index + t.length - d1]); }
      function veBai() {
        tx.textContent = ''; var p = 0;
        tu.forEach(function (w, n) {
          tx.append(x.txt.slice(p, w[0])); p = w[1];
          var co = loi.filter(function (l) { return l.i < w[1] && l.i + l.s.length > w[0]; })[0], s = el('span', { class: a >= 0 && n >= a && n <= b ? 'ch' : co ? 'lo' : null, tabindex: '0', role: 'button' }, x.txt.slice(w[0], w[1]));
          s.onclick = function () { if (co) { mo(co); return; } if (a < 0) a = b = n; else if (n < a) a = n; else if (n > b) b = n; else a = b = n; mo(null); };
          s.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); s.onclick(); } }; tx.append(s);
        });
        tx.append(x.txt.slice(p));
      }
      /* ô sửa: chữ đang chọn (chạm thêm từ để chọn cả cụm) hoặc lỗi đã đánh dấu */
      function mo(co) {
        if (co) a = b = -1; veBai(); sua.textContent = ''; var i = co ? co.i : tu[a][0], s = co ? co.s : x.txt.slice(i, tu[b][1]);
        var d = el('input', { lang: 'en', value: co ? co.d : s, maxlength: '300' }), g = el('input', { value: co ? co.g : '', maxlength: '300', placeholder: 'Ví dụ: có yesterday nên dùng quá khứ' });
        var xong = function () { a = b = -1; sua.textContent = ''; veBai(); veLoi(); };
        sua.append(el('div', { class: 'bv-s' }, [el('p', {}, ['Đang sửa: ', el('b', { lang: 'en' }, s)]), el('label', {}, ['Sửa thành (để trống nếu bỏ chữ này)', d]), el('label', {}, ['Giải thích cho học sinh', g]), el('div', { class: 'bv-r', style: 'margin:0' }, [
          el('button', { type: 'button', class: 'bv-b y', onclick: function () { if (d.value.trim() === s && !g.value.trim()) { d.focus(); return; } loi = loi.filter(function (l) { return l !== co && !(l.i < i + s.length && l.i + l.s.length > i); }); loi.push({ i: i, s: s, d: d.value.trim(), g: g.value.trim() }); loi.sort(function (p, q) { return p.i - q.i; }); xong(); } }, 'Lưu lỗi này'),
          co ? el('button', { type: 'button', class: 'bv-b', onclick: function () { loi = loi.filter(function (l) { return l !== co; }); xong(); } }, 'Bỏ lỗi này') : null, el('button', { type: 'button', class: 'bv-b', onclick: xong }, 'Đóng')])]));
      }
      function veLoi() {
        dsL.textContent = ''; dsL.append(el('p', {}, el('b', {}, loi.length ? 'Đã đánh dấu ' + loi.length + ' lỗi' : 'Chưa đánh dấu lỗi nào')));
        loi.forEach(function (l) { dsL.append(el('div', { class: 'bv-e' }, [el('div', {}, [el('del', { lang: 'en' }, l.s), l.d ? ' → ' : '', l.d ? el('ins', { lang: 'en' }, l.d) : null, l.g ? el('div', {}, el('small', {}, l.g)) : null]), el('button', { type: 'button', onclick: function () { mo(l); sua.scrollIntoView({ block: 'center' }); } }, 'Sửa')])); });
      }
      function luu(b, bam) { if (ban) return; ban = true; var cu = bam.textContent; bam.disabled = true; bam.textContent = 'Đang lưu…'; err.textContent = ok.textContent = ''; b.type = 'bv_luu'; b.id = x.id;
        return gui(o, b).then(function (j) { ban = false; x = j.item; thay(x); return x; }).catch(function (e) { ban = false; bam.disabled = false; bam.textContent = cu; err.textContent = e.message; }); }
      var nutC = {}, nx = el('textarea', { maxlength: '1500', placeholder: 'Viết lời khen và điều học sinh cần nhớ' }), note = el('input', { maxlength: '500', placeholder: 'Ví dụ: sửa chung cả lớp vào buổi 26/12' }); nx.value = x.nx; note.value = x.note;
      function chonCach(k) { return el('button', { type: 'button', class: 'bv-b', 'aria-pressed': String(cach === k), onclick: function () { var t = this; if (cach === k) return; luu({ cach: k, note: note.value }, t).then(function (r) { if (r) { chua(r); } }); } }, k === 'ngay' ? 'Sửa ngay' : 'Sửa trên lớp'); }
      W.append(el('button', { type: 'button', class: 'bv-b', onclick: ds }, '← Danh sách bài'), el('div', { style: 'margin-top:12px' }, [el('h2', { style: 'margin:0' }, be(x)), el('p', {}, x.bai), el('small', {}, ['Lớp ' + x.lop, x.gv, 'nộp ' + luc(x.at), x.tu + ' từ'].filter(Boolean).join(' · '))]),
        el('div', { class: 'bv-r' }, [nutC.ngay = chonCach('ngay'), nutC.lop = chonCach('lop')]));
      if (x.cach) W.append(el('p', {}, el('small', {}, x.ngChon + ' chọn "' + x.cach + '" lúc ' + luc(x.luc) + (x.xong ? '. ' + x.ngSua + ' chữa xong lúc ' + luc(x.xong) + '.' : '.'))));
      W.append(err, ok, than);
      var trai = el('div', { class: 'bv-c' }, [el('h3', {}, 'Bài của học sinh')]), phai = el('div', { class: 'bv-c' });
      if (cach) { trai.append(el('small', {}, 'Chạm vào chữ sai để sửa. Chạm thêm chữ bên cạnh để chọn cả cụm.'), tx, sua, dsL); veBai(); veLoi(); }
      else trai.append(el('div', { class: 'bv-tx', lang: 'en', style: 'line-height:1.6' }, x.txt), el('p', {}, 'Chọn "Sửa ngay" hoặc "Sửa trên lớp" ở trên để bắt đầu chữa.'));
      if (x.de) trai.append(el('details', {}, [el('summary', { style: 'cursor:pointer;font-weight:800;color:#33479C' }, 'Xem đề bài'), el('p', { class: 'bv-de' }, x.de)]));
      if (cach) {
        if (cach === 'lop') phai.append(el('label', {}, ['Ghi chú sửa trên lớp', note]), el('div', { class: 'bv-r', style: 'margin:8px 0 14px' }, el('button', { type: 'button', class: 'bv-b', onclick: function () { var t = this; luu({ cach: 'lop', note: note.value }, t).then(function (r) { if (r) { t.disabled = false; t.textContent = 'Lưu ghi chú'; ok.textContent = 'Đã lưu ghi chú.'; } }); } }, 'Lưu ghi chú')));
        phai.append(el('label', {}, ['Nhận xét cho học sinh' + (cach === 'lop' ? ' (không bắt buộc)' : ''), nx]));
        phai.append(el('div', { class: 'bv-r' }, el('button', { type: 'button', class: 'bv-b y', onclick: function () { var t = this; if (sua.firstChild) { err.textContent = 'Còn một chỗ đang sửa. Bấm "Lưu lỗi này" hoặc "Đóng" trước nhé.'; sua.scrollIntoView({ block: 'center' }); return; }
          luu({ cach: cach, note: note.value, xong: 1, loi: loi, nx: nx.value }, t).then(function (r) { if (r) { chua(r); } }); } }, cach === 'lop' ? 'Đã sửa trên lớp' : x.xong ? 'Lưu và gửi lại học sinh' : 'Lưu và gửi học sinh')));
      }
      if (x.xong) phai.append(el('hr', { style: 'border:0;border-top:2px solid #F2E3A6;margin:16px 0' }), el('p', { class: 'bv-ok' }, 'Học sinh xem được bài chữa khi mở lại link bài tập.' + (x.xem ? ' Đã xem lúc ' + luc(x.xem) + '.' : '')), el('div', { class: 'bv-r' }, [
        el('button', { type: 'button', class: 'bv-b', onclick: function () { copy('Bài viết "' + x.bai + '" của ' + (x.nick || x.ten) + ' đã được chữa. Xem tại đây: ' + linkCua(x), this); } }, 'Copy link gửi Zalo'), el('a', { class: 'bv-b', href: linkCua(x), target: '_blank', rel: 'noopener' }, 'Xem như học sinh')]));
      than.append(cach ? el('div', { class: 'bv-g' }, [trai, phai]) : trai);
    }
    tai();
  }
  function dem(o, cb) { gui(o, { type: 'bv_ds' }).then(function (j) { cb(j.items.filter(function (x) { return loaiCua(x) === 'c'; }).length); }).catch(function () {}); }
  window.PKBV = { mount: mount, dem: dem };
})();
