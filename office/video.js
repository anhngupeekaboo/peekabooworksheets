/* 🎥 Video trả bài trong bảng Xem kết quả (Dashboard, Office, Teacher): cột Video của tháng này (nhóm Facebook + Zalo)
   và nút "Học sinh nộp video (Zalo)": chọn tên bé, số video, ngày nhận (mặc định hôm nay), loại.
   Dữ liệu: r.v do Apps Script trả về (type 'results'); máy chủ bản cũ chưa có r.v thì không hiện gì.
   PKVideo.mount(lớp, r, bảng, chỗ đặt nút, khung chứa bảng): bảng có mỗi bé một dòng, đúng thứ tự r.s */
(function () {
  var EP, U, P, LOAI = ['Kids A-Z', 'Thuyết trình', 'Lồng tiếng', 'Khác'];
  var CSS = '.pv-b{font:800 15px Nunito,system-ui,sans-serif;background:#F5931E;border:0;color:#22264A;border-radius:99px;padding:10px 16px;min-height:44px;cursor:pointer}' +
    '.pv-f{background:#F4F6FF;border-radius:18px;padding:14px 16px;margin:0 0 14px}.pv-f h3{margin:0 0 4px;font-size:20px;color:#33479C}.pv-f .q{margin:12px 0 6px;font-weight:800;font-size:15px;color:#22264A}' +
    '.pv-r{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.pv-r button{font:800 15px Nunito,system-ui,sans-serif;min-height:44px;min-width:44px;padding:8px 14px;border-radius:99px;border:2px solid #C5CCEA;background:#fff;color:#22264A;cursor:pointer}.pv-r button[aria-pressed=true]{background:#33479C;border-color:#33479C;color:#fff}' +
    '.pv-r output{font:800 22px "Baloo 2",Nunito,sans-serif;min-width:36px;text-align:center;color:#22264A}.pv-r input{font:800 15px Nunito,system-ui,sans-serif;width:auto;min-height:44px;box-sizing:border-box;padding:8px 12px;border-radius:14px;border:2px solid #C5CCEA;background:#fff;color:#22264A}' +
    '.pv-f button:focus-visible,.pv-b:focus-visible{outline:3px solid #F5931E;outline-offset:2px}.pv-2{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:0 18px}' +
    '.pv-end{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:14px}.pv-end .pv-s{background:#33479C;color:#fff;border-color:#33479C}.pv-end .pv-s[disabled]{opacity:.55;cursor:default}.pv-m{margin:0;font-weight:700;font-size:15px;color:#12512F}.pv-m.er{color:#A3121F}' +
    '.pv-t{background:#FFF1C9;border-radius:14px;padding:12px 14px;margin-top:12px}.pv-t p{margin:0 0 8px;font-weight:700;font-size:15px;color:#4A3200}.pv-l{list-style:none;margin:12px 0 0;padding:0;border-top:1px solid #D5DAF0}.pv-l li{display:flex;gap:10px;align-items:center;justify-content:space-between;padding:6px 0;font-weight:700;font-size:15px;color:#22264A;border-bottom:1px solid #E4E8F7}.pv-l button{font:800 14px Nunito,system-ui,sans-serif;border:0;background:none;color:#A3121F;min-height:40px;padding:4px 8px;cursor:pointer}' +
    'td.pv-c{background:#DCE3FB;color:#1F2D6E;border-radius:10px;font-weight:800;text-align:center}td.pv-c small,.kq1 td.pv-c small{display:block;font-size:12px;font-weight:700;color:#1F2D6E;opacity:1}td.pv-0{background:#fff;color:#6B6F88;box-shadow:inset 0 0 0 2px #D5D7E2;border-radius:10px;text-align:center}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); }); return e; }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function dm(s) { return +s.slice(8) + '/' + +s.slice(5, 7); }
  function nick(s) { return s[1] || s[0].split(' ').slice(-1)[0]; }
  function post(o) { return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: U, pw: P }, o)) }).then(function (r) { return r.json(); }).then(function (j) { if (!j.ok) throw j; return j; }); }
  function loi(e) { return (e && e.error) || 'Chưa lưu được. Kiểm tra mạng rồi bấm lại nhé.'; }

  function mount(lop, r, tb, bar, wrap) {
    if (!r || !r.v || !EP) return;
    if (!document.getElementById('pv-css')) document.head.append(el('style', { id: 'pv-css' }, [CSS]));
    var th = iso(new Date()).slice(0, 7), cells = [];
    tb.tHead.rows[0].append(el('th', { scope: 'col' }, ['🎥 Video tháng ' + +th.slice(5)]));
    [].forEach.call(tb.tBodies[0].rows, function (tr, i) { cells[i] = el('td'); tr.append(cells[i]); });
    function paint() {
      cells.forEach(function (c, i) {
        var f = 0, z = 0; r.v.forEach(function (x) { if (x[0] !== i || x[1].slice(0, 7) !== th) return; if (x[2] === 'z') z += x[4]; else f += x[4]; });
        c.className = f + z ? 'pv-c' : 'pv-0'; c.replaceChildren(f + z ? String(f + z) : '–', f + z ? el('small', {}, [[f ? 'Facebook ' + f : '', z ? 'Zalo ' + z : ''].filter(Boolean).join(' · ')]) : '');
      });
    }
    paint();
    var box = null, open = el('button', { class: 'pv-b', type: 'button', 'aria-expanded': 'false' }, ['🎥 Học sinh nộp video (Zalo)']);
    bar.prepend(open);
    open.onclick = function () { if (box) { box.remove(); box = null; } else { box = form(); wrap.before(box); box.scrollIntoView({ block: 'nearest' }); } open.setAttribute('aria-expanded', String(!!box)); };

    function form() {
      var S = { be: -1, so: 1, loai: '' }, nay = iso(new Date());
      var chon = function (ds, cb, lab) {
        var w = el('div', { class: 'pv-r', role: 'group', 'aria-label': lab }, ds.map(function (t, i) {
          var b = el('button', { type: 'button', 'aria-pressed': 'false' }, [t]); b.onclick = function () { cb(i); set(i); kt(); }; return b;
        }));
        function set(i) { [].forEach.call(w.children, function (b, j) { b.setAttribute('aria-pressed', String(i === j)); }); }
        w.set = set; return w;
      };
      var be = chon(r.s.map(nick), function (i) { S.be = i; }, 'Tên bé'), loai = chon(LOAI, function (i) { S.loai = LOAI[i]; }, 'Loại video');
      var so = el('output', {}, ['1']), tru = el('button', { type: 'button', 'aria-label': 'Bớt 1 video' }, ['−']), cong = el('button', { type: 'button', 'aria-label': 'Thêm 1 video' }, ['+']);
      tru.onclick = function () { S.so = Math.max(1, S.so - 1); so.textContent = S.so; }; cong.onclick = function () { S.so = Math.min(50, S.so + 1); so.textContent = S.so; };
      var ngay = el('input', { type: 'date', value: nay, max: nay, 'aria-label': 'Ngày nhận' });
      var luu = el('button', { class: 'pv-s', type: 'button', disabled: '' }, ['Lưu']), msg = el('p', { class: 'pv-m', role: 'status' }), list = el('ul', { class: 'pv-l' });
      function kt() { luu.disabled = S.be < 0 || !S.loai; }
      function noi(t, er) { msg.className = 'pv-m' + (er ? ' er' : ''); msg.textContent = t; }
      var hoi = el('div', { class: 'pv-t', role: 'alert', hidden: '' });
      function bo() { hoi.hidden = true; hoi.textContent = ''; }
      /* văn phòng hoặc cô đã ghi rồi: hỏi lại trước khi cộng thêm */
      function trung(s, cu, gui) {
        var co = el('button', { type: 'button' }, ['Video khác, cộng thêm']), ko = el('button', { type: 'button' }, ['Trùng rồi, không ghi']);
        co.onclick = function () { bo(); gui(true); }; ko.onclick = function () { bo(); xong(); noi('Không ghi thêm. Số video của ' + nick(s) + ' giữ nguyên.'); };
        hoi.replaceChildren.apply(hoi, cu.map(function (x) { return el('p', {}, [x.ai + ' đã ghi ' + x.so + ' video ' + x.loai + ' của ' + nick(s) + ' ngày ' + dm(x.ngay) + '.']); }).concat([el('p', {}, ['Đây có phải cùng video đó không?']), el('div', { class: 'pv-r' }, [ko, co])]));
        hoi.hidden = false; noi('');
      }
      function xong() { S.be = -1; be.set(-1); S.so = 1; so.textContent = 1; kt(); }   /* giữ ngày và loại để ghi tiếp bé khác */
      luu.onclick = function () { bo(); gui(r.s[S.be], S.be, S.so, S.loai, ngay.value || nay, false); };
      function gui(s, i, n, l, ng, them) {
        luu.disabled = true; noi('Đang lưu…');
        post({ type: 'vid_save', lop: lop, ten: s[0], nick: s[1] || '', so: n, ngay: ng, loai: l, them: them }).then(function (j) {
          if (j.trung) {
            j.trung.forEach(function (x) { if (!r.v.some(function (y) { return y[5] === x.id; })) r.v.push([i, x.ngay, 'z', x.loai, x.so, x.id, x.ai]); }); paint(); ds();   /* dòng người khác vừa ghi mà bảng đang mở chưa có */
            kt(); return trung(s, j.trung, function () { gui(s, i, n, l, ng, true); });
          }
          r.v.push([i, j.ngay, 'z', l, n, j.id, U]); paint(); ds();
          noi('Đã lưu ' + n + ' video ' + l + ' của ' + nick(s) + '.');
          xong();
        }).catch(function (e) { noi(loi(e), true); kt(); });
      }
      function ds() {
        list.replaceChildren.apply(list, r.v.filter(function (x) { return x[2] === 'z' && x[1].slice(0, 7) === th; }).slice(-6).reverse().map(function (x) {
          var b = el('button', { type: 'button', 'aria-label': 'Xoá dòng ' + nick(r.s[x[0]]) + ' ' + dm(x[1]) }, ['Xoá']);
          b.onclick = function () { b.disabled = true; post({ type: 'vid_del', lop: lop, id: x[5] }).then(function () { r.v.splice(r.v.indexOf(x), 1); paint(); ds(); noi('Đã xoá.'); }).catch(function (e) { b.disabled = false; noi(loi(e), true); }); };
          return el('li', {}, [el('span', {}, [nick(r.s[x[0]]) + ' · ' + x[4] + ' video · ' + x[3] + ' · ' + dm(x[1]) + (x[6] ? ' · ' + x[6] : '')]), b]);
        }));
        list.hidden = !list.children.length;
      }
      ds();
      return el('div', { class: 'pv-f' }, [el('h3', {}, ['Ghi nhận video nhận qua Zalo']), el('p', { class: 'q' }, ['Tên bé']), be,
        el('div', { class: 'pv-2' }, [el('div', {}, [el('p', { class: 'q' }, ['Số lượng video']), el('div', { class: 'pv-r' }, [tru, so, cong])]), el('div', {}, [el('p', { class: 'q' }, ['Ngày nhận (để nguyên nếu là hôm nay)']), el('div', { class: 'pv-r' }, [ngay])])]),
        el('p', { class: 'q' }, ['Loại']), loai, el('div', { class: 'pv-end pv-r' }, [luu, msg]), hoi, list]);
    }
  }
  window.PKVideo = { init: function (ep, u, p) { EP = ep; U = u; P = p; }, mount: mount };
})();
