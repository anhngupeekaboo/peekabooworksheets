/* 📁 Hồ sơ trung tâm (Dashboard): mở thư mục hồ sơ trên Drive, tạo thư mục, tải tệp hoặc cả thư mục lên, xoá khỏi web.
   "Xoá" chỉ ẩn trên web, Drive vẫn còn nguyên. Mỗi lần mở đều hỏi mã; rời mục là xoá hết khỏi trang (dash.js gọi clear).
   Máy chủ: assign/hoso.gs (dự án Apps Script riêng). Tên và mã hồ sơ chỉ có sau khi nhập đúng mã, không ghi trong file này. */
window.PKHS = (function () {
  var API = 'https://script.google.com/macros/s/AKfycbwCobnll2pBKUUsTtDcY690JkI59slpgNZUHGfwwBgp46iK0JWELcoGr31QLT8kzgpP/exec', KHUC = 6291456, TOI_DA = 209715200;
  var el = PKC.el, st, tk = '', up = null, dangTai = 0;
  var MAU = ['#32469D', '#A65300', '#1B7F4F', '#B3203A', '#6B4FBF', '#0B5A8F'];
  var css = '.hs{margin:18px 0 10px}.hs-top{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin-bottom:16px}.hs-top h2{font-size:clamp(25px,4vw,34px);flex:1 1 auto;margin:0}.hs-top input{font:700 16px Nunito,sans-serif;border:2px solid #33479C;border-radius:999px;padding:8px 16px;color:#22264A;background:#fff;width:230px}' +
    '.hs-lock{background:#fff;border:2px solid #f1dfa0;border-radius:20px;padding:20px;margin:18px 0;max-width:440px}.hs-lock input{font:inherit;font-size:20px;padding:9px 14px;border:2px solid #33479C;border-radius:12px;width:180px;-webkit-text-security:disc;margin:0 8px 8px 0}.hs-no{color:#B3203A;font-weight:800}.hs-m{color:#5B5F80;font-weight:700}' +
    '.hs-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;align-items:start}.hs-c,.hs-l{background:#fff;border:2px solid #F2E3A6;border-radius:22px;padding:14px 14px 10px}.hs-c h3,.hs-l h3{font-size:20px;margin:4px 6px 6px}.hs-c h3 button,.hs-bc button{all:unset;cursor:pointer;color:#32469D;text-decoration:underline;text-underline-offset:4px;padding:6px 0}.hs-c .hs-m,.hs-l .hs-m{margin:6px 6px 10px}' +
    '.hs-r{display:flex;align-items:center;gap:6px;border-bottom:1px solid #F4ECD0}.hs-r:last-child{border:0}.hs-f{all:unset;box-sizing:border-box;cursor:pointer;flex:1;min-width:0;display:flex;align-items:center;gap:11px;padding:9px 6px;border-radius:12px;font-weight:700;line-height:1.25;color:#22264A}.hs-f:hover{background:#FFF3C4}.hs-f>span:last-child{flex:1;min-width:0;overflow-wrap:anywhere}.hs-f small{display:block;font-weight:600;font-size:14px;color:#5B5F80}' +
    '.hs-i{width:36px;height:36px;border-radius:10px;display:grid;place-items:center;flex:none;background:var(--c)}.hs-i svg{width:21px;height:21px;fill:none;stroke:#fff;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}.hs-x{all:unset;cursor:pointer;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;flex:none}.hs-x:hover{background:#FDE7E7}.hs-x svg{width:22px;height:22px;fill:none;stroke:#B3203A;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.hs button:focus-visible,.hs a:focus-visible,.hs-d button:focus-visible{outline:3px solid #F7921D;outline-offset:1px}.hs-bc{display:flex;flex-wrap:wrap;gap:2px 10px;align-items:center;font-weight:800;margin:0 0 10px}' +
    '.hs-w{position:relative}.hs-mn{position:absolute;right:0;top:calc(100% + 6px);background:#fff;border:2px solid #f1dfa0;border-radius:18px;padding:8px;box-shadow:0 10px 26px #0f172a33;z-index:3;display:grid;min-width:190px}.hs-mn[hidden]{display:none}.hs-mn button{all:unset;cursor:pointer;font-weight:800;color:#32469D;padding:11px 14px;border-radius:12px;white-space:nowrap}.hs-mn button:hover{background:#FFF3C4}' +
    '.hs-d{border:0;border-radius:22px;padding:22px;width:min(440px,92vw);color:#22264A}.hs-d::backdrop{background:#0006}.hs-d h3{margin:0 0 6px;overflow-wrap:anywhere}.hs-d label{display:block;font-weight:800;margin:12px 0 4px}.hs-d input{box-sizing:border-box;font:700 17px Nunito,sans-serif;width:100%;border:2px solid #33479C;border-radius:12px;padding:10px 14px}.hs-d .cta{display:flex;gap:10px;margin-top:18px}.cam .hs-d .btn.do{background:#B3203A;box-shadow:0 5px 0 #7d1226}' +
    '.hs-u{background:#fff;border:2px solid #F2E3A6;border-radius:18px;padding:12px 18px;margin-bottom:14px;font-weight:800;overflow-wrap:anywhere}.hs-u small{display:block;font-weight:600;font-size:14px;color:#5B5F80}.hs-u i{display:block;height:10px;border-radius:9px;background:#EEE6C8;overflow:hidden;margin:8px 0 6px}.hs-u i b{display:block;height:100%;background:#1B7F4F}.hs-u ul{margin:6px 0;padding-left:20px;font-weight:600;font-size:15px}.hs-u .pill{margin:6px 8px 0 0}' +
    '@media(max-width:1000px){.hs-g{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:700px){.hs-g{grid-template-columns:minmax(0,1fr);gap:14px}.hs-top h2{flex-basis:100%}.hs-top input{width:100%;box-sizing:border-box}.hs-mn{right:auto;left:0}}';
  var SVG = { thu: 'M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z', tep: 'M6 3h8l5 5v13H6zM14 3v5h5', xoa: 'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5' };
  function hinh(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + SVG[k] + '"/></svg>'; }
  function nd(s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase(); }
  function nut(t, c, f) { var b = el('button', { type: 'button', class: c }, [t]); b.onclick = f; return b; }
  function ten(t) { return String(t).replace(/^\d+\.\s*/, ''); }
  function co(n) { return n < 1024 ? n + ' B' : n < 1048576 ? Math.round(n / 1024) + ' KB' : (n / 1048576).toFixed(1).replace('.', ',') + ' MB'; }
  function loai(f) {
    var m = f.m || '', x = (/\.([a-z0-9]{2,5})$/i.exec(f.t) || [])[1];
    var g = { document: 'Google Docs', spreadsheet: 'Google Sheets', presentation: 'Google Slides', form: 'Google Forms', shortcut: 'Lối tắt' }[m.replace('application/vnd.google-apps.', '')];
    return g || (m === 'application/pdf' ? 'PDF' : /^image\//.test(m) ? 'Ảnh' : /^video\//.test(m) ? 'Video' : x ? x.toUpperCase() : 'Tệp');
  }
  function moTa(f) { var d = new Date(f.d); return [loai(f), f.s ? co(f.s) : '', isNaN(d) ? '' : d.toLocaleDateString('vi-VN')].filter(Boolean).join(' · '); }
  function goi(d, t) { d.tk = t || tk; return fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d) }).then(function (r) { return r.json(); }); }
  function drive(id) { return 'https://drive.google.com/drive/folders/' + id; }

  function clear(box) { tk = ''; box._run = 0; box.textContent = ''; [].forEach.call(document.querySelectorAll('.hs-d'), function (d) { d.remove(); }); }

  function mount(box, u, p) {
    if (!st) { st = el('style', {}, [css]); document.head.append(st); window.addEventListener('beforeunload', function (e) { if (dangTai) { e.preventDefault(); e.returnValue = ''; } }); }
    clear(box);
    var run = box._run = Math.random(), goc = '';
    function con() { return box._run === run; }
    khoa('');

    function khoa(loi) {
      box.textContent = '';
      var inp = el('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', name: 'hs-' + Date.now(), 'aria-label': 'Mã hồ sơ' }), msg = el('p', { class: 'hs-no', role: 'alert' }, [loi]), b = el('button', { class: 'btn', type: 'submit' }, ['Mở']);
      var f = el('form', { class: 'hs-lock', autocomplete: 'off' }, [el('h3', { style: 'margin-top:0' }, ['🔒 Hồ sơ trung tâm']), el('p', {}, ['Nhập mã riêng để mở hồ sơ. Mã này giống mã mục Doanh thu.']), inp, b, msg]);
      f.onsubmit = function (e) {
        e && e.preventDefault(); var pin = inp.value.trim(); if (!pin && u !== 'Tổng' || b.disabled) return; b.disabled = true; msg.textContent = 'Đang mở…';
        goi({ type: 'vao', gv: u, pw: p, pin: pin }).then(function (j) {
          if (!con()) return; b.disabled = false;
          if (!j.ok) { msg.textContent = j.pinError ? (/quá 5 lần/.test(j.pinError) ? 'Sai quá 5 lần, đợi 15 phút rồi thử lại.' : 'Sai mã.') : j.error; return; }
          tk = j.tk; window.PKPrintLock && PKPrintLock.ghi('hs', 'Hồ sơ trung tâm'); dau(j);
        }).catch(function () { if (con()) { b.disabled = false; msg.textContent = 'Không kết nối được. Thử lại sau ít phút.'; } });
      };
      if (u === 'Tổng') { box.append(msg); if (loi) msg.append(' ', nut('Mở lại', 'pill', function () { f.onsubmit(); })); else f.onsubmit(); return; }   /* Admin: không hỏi mã */
      box.append(f); inp.focus();
    }
    /* mọi lệnh sau khi vào: hết phiên thì quay về ô nhập mã */
    function lenh(d) {
      return goi(d).then(function (j) {
        if (!con()) return new Promise(function () {});
        if (j.het) { tk = ''; [].forEach.call(document.querySelectorAll('.hs-d'), function (x) { x.remove(); }); khoa('Đã lâu không dùng. Nhập mã lại.'); return new Promise(function () {}); }
        if (!j.ok) throw { vn: j.error }; return j;
      });
    }
    function cau(e) { return (e && e.vn) || 'Không kết nối được. Thử lại sau ít phút.'; }
    function tai(d, ve) {
      box.textContent = ''; box.append(el('p', { class: 'hs-m', role: 'status', style: 'margin:24px 0' }, ['Đang mở…'])); scrollTo(0, 0);
      lenh(d).then(ve).catch(function (e) { if (!con()) return; box.textContent = ''; box.append(el('p', { class: 'hs-no', role: 'alert', style: 'margin:24px 0' }, [cau(e)]), nut('Thử lại', 'pill', function () { tai(d, ve); }), ' ', nut('Về trang đầu', 'pill', veDau)); });
    }
    function veDau() { tai({ type: 'nhom' }, dau); }
    function mo(id) { tai({ type: 'mo', id: id }, thu); }

    function muc(f, mau) {
      var i = el('span', { class: 'hs-i' }); i.innerHTML = hinh(f.thu ? 'thu' : 'tep'); if (mau) i.style.setProperty('--c', mau);
      var t = el('span', {}, [f.t].concat(f.thu ? [] : [el('small', {}, [moTa(f)])])), a;
      if (f.thu) { a = el('button', { type: 'button', class: 'hs-f' }, [i, t]); a.onclick = function () { mo(f.id); }; }
      else a = el('a', { class: 'hs-f', href: /^https:\/\//.test(f.u || '') ? f.u : 'https://drive.google.com/file/d/' + f.id + '/view', target: '_blank', rel: 'noopener' }, [i, t]);
      return a;
    }
    function dau(j) {
      goc = j.goc; box.textContent = '';
      var q = el('input', { type: 'search', placeholder: 'Tìm hồ sơ', 'aria-label': 'Tìm hồ sơ' }), g = el('div', { class: 'hs-g' }), no = el('p', { class: 'hs-m', hidden: '' }, ['Không có hồ sơ nào khớp.']);
      j.nhom.concat(j.le.length ? [{ t: 'Tệp khác', con: j.le }] : []).forEach(function (x, i) {
        g.append(el('section', { class: 'hs-c', style: '--c:' + MAU[i % MAU.length] }, [el('h3', {}, [x.id ? nut(ten(x.t), '', function () { mo(x.id); }) : x.t])].concat(x.con.length ? x.con.map(function (f) { var a = muc(f); a.dataset.s = nd(x.t + ' ' + f.t); return a; }) : [el('p', { class: 'hs-m' }, ['Chưa có hồ sơ.'])])));
      });
      q.oninput = function () {
        var s = nd(q.value.trim()), n = 0;
        [].forEach.call(g.children, function (c) { var m = 0; [].forEach.call(c.querySelectorAll('.hs-f'), function (a) { var ok = a.dataset.s.indexOf(s) >= 0; a.style.display = ok ? '' : 'none'; if (ok) m++; }); c.hidden = !!s && !m; if (!c.hidden) n++; }); no.hidden = !!n;
      };
      box.append(el('section', { class: 'hs' }, [el('div', { class: 'hs-top' }, [el('h2', {}, ['📁 Hồ sơ trung tâm']), q, el('a', { class: 'pill', href: drive(goc), target: '_blank', rel: 'noopener' }, ['📂 Mở trên Drive'])]), up || '', g, no]));
    }

    function hop(noi) { var d = el('dialog', { class: 'hs-d' }, noi); d.addEventListener('close', function () { d.remove(); }); (document.querySelector('.cam body') || document.body).append(d); d.showModal(); return d; }
    function thu(j) {
      box.textContent = '';
      var P = j.duong, day = P[P.length - 1], T = j.con.filter(function (f) { return f.thu; }), F = j.con.filter(function (f) { return !f.thu; });
      var bc = el('nav', { class: 'hs-bc', 'aria-label': 'Đường dẫn' }, [nut('Hồ sơ trung tâm', '', veDau)]);
      P.forEach(function (x, i) { bc.append(el('span', { 'aria-hidden': 'true' }, ['›']), i === P.length - 1 ? el('span', { 'aria-current': 'page' }, [ten(x.t)]) : nut(ten(x.t), '', function () { mo(x.id); })); });
      var tep = el('input', { type: 'file', multiple: '', hidden: '', 'aria-label': 'Chọn tệp' }), tm = el('input', { type: 'file', multiple: '', webkitdirectory: '', hidden: '', 'aria-label': 'Chọn thư mục' });
      [tep, tm].forEach(function (x) { x.onchange = function () { var A = [].slice.call(x.files); x.value = ''; if (A.length) taiLen(day, A.map(function (f) { return { f: f, p: (f.webkitRelativePath || '').split('/').slice(0, -1) }; })); }; });
      var mn = el('div', { class: 'hs-mn', hidden: '' }, [nut('📄 Chọn tệp', '', function () { mn.hidden = true; tep.click(); })].concat('webkitdirectory' in tm ? [nut('📁 Chọn thư mục', '', function () { mn.hidden = true; tm.click(); })] : []));
      var bu = nut('⬆ Tải lên', 'pill solid', function () { mn.hidden = !mn.hidden; bu.setAttribute('aria-expanded', String(!mn.hidden)); }); bu.setAttribute('aria-expanded', 'false');
      box.onclick = function (e) { if (!mn.hidden && !e.target.closest('.hs-w')) { mn.hidden = true; bu.setAttribute('aria-expanded', 'false'); } };
      function hang(f) { var x = nut('', 'hs-x', function () { xoa(f); }); x.innerHTML = hinh('xoa'); x.title = 'Xóa khỏi web'; x.setAttribute('aria-label', 'Xóa ' + f.t + ' khỏi web'); return el('div', { class: 'hs-r' }, [muc(f, f.thu ? '' : '#B3203A'), x]); }
      function xoa(f) {
        var loi = el('p', { class: 'hs-no', role: 'alert' }), h = nut('Hủy', 'btn white', function () { d.close(); }), o = nut('Xóa', 'btn do', function () {
          o.disabled = true; o.textContent = 'Đang xóa…';
          lenh({ type: 'an', id: f.id }).then(function () { d.close(); mo(j.id); }).catch(function (e) { o.disabled = false; o.textContent = 'Xóa'; loi.textContent = cau(e); });
        }), d = hop([el('h3', {}, ['Xóa "' + f.t + '" khỏi web?']), el('p', {}, [(f.thu ? 'Thư mục' : 'Tệp') + ' sẽ không hiện trên web nữa. Trên Drive vẫn còn nguyên.']), loi, el('div', { class: 'cta' }, [o, h])]); h.focus();
      }
      function taoMoi() {
        var i = el('input', { id: 'hs-ten', maxlength: '200', autocomplete: 'off' }), loi = el('p', { class: 'hs-no', role: 'alert' }), o = el('button', { type: 'submit', class: 'btn' }, ['Tạo']), f = el('form', {}, [el('h3', {}, ['Tạo thư mục mới']), el('label', { for: 'hs-ten' }, ['Tên thư mục']), i, loi, el('div', { class: 'cta' }, [o, nut('Hủy', 'btn white', function () { d.close(); })])]);
        f.onsubmit = function (e) {
          e.preventDefault(); var t = i.value.trim(); if (!t || o.disabled) return; o.disabled = true; o.textContent = 'Đang tạo…'; loi.textContent = '';
          lenh({ type: 'tao', id: j.id, t: t }).then(function () { d.close(); mo(j.id); }).catch(function (x) { o.disabled = false; o.textContent = 'Tạo'; loi.textContent = cau(x); });
        };
        var d = hop([f]); i.focus();
      }
      function xemAn() {
        var loi = el('p', { class: 'hs-no', role: 'alert' }), doi = false, d = hop([el('h3', {}, ['Đã xóa khỏi web'])].concat(j.an.map(function (f) {
          var b = nut('Hiện lại', 'pill', function () { b.disabled = true; lenh({ type: 'hien', id: f.id }).then(function () { doi = true; b.textContent = 'Đã hiện'; }).catch(function (e) { b.disabled = false; loi.textContent = cau(e); }); });
          return el('div', { class: 'hs-r' }, [muc(f, f.thu ? '#32469D' : '#B3203A'), b]);
        }), [loi, el('div', { class: 'cta' }, [nut('Đóng', 'btn white', function () { d.close(); })])]));
        d.addEventListener('close', function () { if (doi && con()) mo(j.id); });
        [].forEach.call(d.querySelectorAll('button.hs-f'), function (b) { b.addEventListener('click', function () { doi = false; d.close(); }); });
      }
      box.append(el('section', { class: 'hs' }, [bc, el('div', { class: 'hs-top' }, [el('h2', {}, ['📁 ' + ten(day.t)]), nut('＋ Tạo thư mục', 'pill', taoMoi), el('div', { class: 'hs-w' }, [bu, mn]), el('a', { class: 'pill', href: drive(j.id), target: '_blank', rel: 'noopener' }, ['📂 Mở trên Drive']), tep, tm]), up || '',
        el('div', { class: 'hs-l', style: '--c:#32469D' }, (T.length ? [el('h3', {}, ['Thư mục'])].concat(T.map(hang)) : []).concat(F.length ? [el('h3', {}, ['Tệp'])].concat(F.map(hang)) : [], T.length || F.length ? [] : [el('p', { class: 'hs-m' }, ['Thư mục này chưa có gì.'])])),
        j.an.length ? el('p', { style: 'margin:14px 6px' }, [nut('Đã xóa khỏi web (' + j.an.length + ') · Xem và hiện lại', 'pill', xemAn)]) : '']));
      box._thu = j.id;
    }

    /* tải lần lượt từng tệp; rời mục thì vẫn tải tiếp bằng phiên cũ, thanh tiến độ hiện lại khi mở mục */
    function taiLen(day, A) {
      if (dangTai) { hop2('Đang tải lên. Đợi lần này xong rồi tải tiếp.'); return; }
      A = A.filter(function (x) { return !/^(\.DS_Store|Thumbs\.db|desktop\.ini)$/i.test(x.f.name); }); if (!A.length) return;
      dangTai = 1; var t = tk, goc = A[0].p[0], ds = {}, loi = [], xong = 0, tong = A.reduce(function (s, x) { return s + x.f.size; }, 0) || 1, da = 0;
      var cu = up, thanh = el('b', { style: 'width:0' }), dong = el('small', {}), dau = el('span', {}, [goc ? 'Đang tải lên thư mục "' + goc + '"' : 'Đang tải lên ' + A.length + ' tệp']);
      var o = up = el('div', { class: 'hs-u', role: 'status' }, [dau, el('i', {}, [thanh]), dong]); if (cu) cu.remove(); var s = box.querySelector('.hs-top'); if (s) s.after(o);
      function ve(them) { thanh.style.width = Math.min(100, Math.round((da + (them || 0)) / tong * 100)) + '%'; dong.textContent = xong + ' / ' + A.length + ' tệp. Giữ trang này mở tới khi xong.'; }
      function hoi(d) { return goi(d, t).then(function (j) { if (!j.ok) throw { vn: j.error, het: j.het }; return j; }); }
      function thuMuc(p) {   /* p: các tên thư mục từ ngoài vào trong */
        if (!p.length) return Promise.resolve(day.id); var k = p.join('/'); if (ds[k]) return ds[k];
        var r = ds[k] = thuMuc(p.slice(0, -1)).then(function (id) { return hoi({ type: 'tao', id: id, t: p[p.length - 1], chung: 1 }); }).then(function (j) { return j.id; }); r.catch(function () { delete ds[k]; }); return r;
      }
      function b64(b) { return new Promise(function (ok, no) { var r = new FileReader(); r.onload = function () { ok(r.result.slice(r.result.indexOf(',') + 1)); }; r.onerror = function () { no({ vn: 'Không đọc được tệp.' }); }; r.readAsDataURL(b); }); }
      function motTep(x) {
        var f = x.f; if (f.size > TOI_DA) return Promise.reject({ vn: 'Tệp lớn hơn 200 MB. Tải thẳng lên Drive.' });
        return thuMuc(x.p).then(function (id) {
          function khuc(vi, l) {
            return (f.size ? b64(f.slice(vi, vi + KHUC)) : Promise.resolve('')).then(function (dat) { return hoi(l ? { type: 'tai', l: l, o: vi, data: dat } : { type: 'tai', id: id, t: f.name, m: f.type, s: f.size, o: 0, data: dat }); }).then(function (j) { if (j.xong) return; ve(j.o); return khuc(j.o, j.l); });
          }
          return khuc(0, '');
        });
      }
      ve();
      A.reduce(function (c, x) {
        return c.then(function () { return motTep(x); }).then(function () { xong++; }, function (e) { x.loi = cau(e); loi.push(x); }).then(function () { da += x.f.size; ve(); });
      }, Promise.resolve()).then(function () {
        dangTai = 0; o.textContent = ''; o.append(el('span', {}, [loi.length ? 'Đã tải lên ' + xong + ' / ' + A.length + ' tệp. ' + loi.length + ' tệp bị lỗi:' : '✓ Đã tải lên ' + xong + ' tệp' + (goc ? ' trong thư mục "' + goc + '"' : '') + '.']));
        if (loi.length) o.append(el('ul', {}, loi.slice(0, 20).map(function (x) { return el('li', {}, [x.p.concat(x.f.name).join('/') + ': ' + x.loi]); })), loi.length > 20 ? el('small', {}, ['Và ' + (loi.length - 20) + ' tệp nữa.']) : '', tk ? nut('Tải lại tệp bị lỗi', 'pill solid', function () { taiLen(day, loi); }) : '');
        o.append(el('div', {}, [nut('Đóng', 'pill', function () { o.remove(); if (up === o) up = null; })]));
        if (con() && tk && box._thu === day.id && box.querySelector('.hs-l') && !document.querySelector('.hs-d')) mo(day.id);
      });
    }
    function hop2(s) { var d = hop([el('p', {}, [s]), el('div', { class: 'cta' }, [nut('Đóng', 'btn white', function () { d.close(); })])]); }
  }
  return { mount: mount, clear: clear };
})();
