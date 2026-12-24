/* 🏆 Vinh danh học sinh, dùng chung cho Dashboard, Văn phòng, Giáo viên (Apps Script nhóm vh*).
   PKVD.init(EP, u, p)   gọi sau khi đăng nhập, trước khi vẽ các ô lớp: tải danh sách, gắn lời nhắc chụp ảnh vào ô lớp (PKC.vd)
   PKVD.muc({ api, sheet, h, goi })   mục Vinh danh trong thẻ của bé (office/center.js): { box, nut(), ve(danh sách) } */
(function () {
  var el = PKC.el, EP = '', U = '', P = '', DS = [], o = [], lan = 0, so = 0, hen = null;
  var GOI_Y = ['Cambridge Starters 15 khiên', 'Cambridge Movers 15 khiên', 'Cambridge Flyers 15 khiên', 'Đạt chứng chỉ Cambridge KET', 'Đạt chứng chỉ Cambridge PET', 'Giải Nhất cuộc thi Rung chuông vàng cấp trường', 'Giải Nhì cuộc thi Rung chuông vàng cấp trường', 'Giải Ba cuộc thi Rung chuông vàng cấp trường', 'Giải Nhất cuộc thi hùng biện tiếng Anh', 'Học sinh xuất sắc của lớp'];
  var css = '.vd-n{background:#FFF6D6;border:2px solid #F5931E;border-radius:16px;padding:10px 12px;margin:6px 0 8px;color:#22264A;cursor:default;display:grid;gap:10px}.vd-n[hidden]{display:none}.vd-n .vd-h{font:800 16px/1.25 "Baloo 2",Nunito,sans-serif;color:#8A3F00;margin:0}.vd-n .vd-k b{display:block;font-size:16px;line-height:1.3}.vd-n .vd-k small{display:block;font-size:14px;font-weight:700;line-height:1.35;color:#4A4F75}' +
    '.vd-g{display:flex;gap:6px;margin-top:7px}.vd-g button{all:unset;box-sizing:border-box;cursor:pointer;flex:1;text-align:center;font:800 14.5px/1.2 Nunito,sans-serif;border:2px solid #C9CEE3;background:#fff;color:#4A4F75;border-radius:99px;padding:9px 8px}.vd-g button[aria-pressed=true]{background:#C8102E;border-color:#C8102E;color:#fff}.vd-g button.co[aria-pressed=true]{background:#0E7A5A;border-color:#0E7A5A}.vd-g button:focus-visible{outline:3px solid #33479C;outline-offset:2px}.vd-g button:disabled{opacity:.55;cursor:default}.vd-er{color:#B3101F;font-weight:800;font-size:14px;margin:5px 0 0}.vd-er:empty{display:none}' +
    '.pkd-act .vd-b{background:#FFDF5A;border:2px solid #E0A800;color:#5A4300}.vd-gy{flex-wrap:wrap;margin:0 0 12px!important;overflow:visible!important}.vd-x{all:unset;cursor:pointer;color:#c02626;font-weight:800;font-size:14px;padding:8px 4px;text-decoration:underline}.vd-x:focus-visible{outline:3px solid #33479C}';
  function css1() { if (!document.getElementById('vd-css')) document.head.append(el('style', { id: 'vd-css' }, [css])); }
  function iso(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function dmy(s) { return +s.slice(8, 10) + '/' + +s.slice(5, 7) + '/' + s.slice(0, 4); }
  function khoa(s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function be(x) { return x.nick ? x.nick + ' (' + x.ten + ')' : x.ten; }
  function post(b) {
    return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: U, pw: P }, b)) }).then(function (r) { return r.json(); });
  }

  /* ---------- lời nhắc trên ô lớp ---------- */
  function coLop(c) {   /* hôm nay lớp có buổi học, theo thứ học của lớp */
    var d = new Date(), wd = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'][d.getDay()];
    return String(c.days || '').split(/\s*[–-]\s*/).indexOf(wd) >= 0 && !(c.last && c.last < iso(d));
  }
  function dong(x) {
    var err = el('p', { class: 'vd-er', role: 'alert' }), chua = el('button', { type: 'button', 'aria-pressed': String(!x.chup) }, ['Chưa chụp']), roi = el('button', { type: 'button', class: 'co', 'aria-pressed': String(!!x.chup) }, [x.chup ? '✓ Đã chụp' : 'Đã chụp']);
    var bam = function (co) {
      if (!!x.chup === !!co) return;
      chua.disabled = roi.disabled = true; err.textContent = '';
      post({ type: 'vd_chup', id: x.id, co: co }).then(function (j) { if (!j.ok) throw j.error; try { sessionStorage.removeItem('pkt-al'); } catch (e) {} dat(j.vd); })
        .catch(function (e) { chua.disabled = roi.disabled = false; err.textContent = typeof e === 'string' ? e : 'Chưa kết nối được. Thử lại sau ít phút nhé.'; });
    };
    chua.onclick = function () { bam(0); }; roi.onclick = function () { bam(1); };
    return el('div', { class: 'vd-k' }, [el('b', {}, [be(x)]), el('small', {}, ['🏆 ' + x.nd]), el('div', { class: 'vd-g', role: 'group', 'aria-label': 'Ảnh vinh danh của ' + be(x) }, [chua, roi]), err]);
  }
  function ve(t) {
    var nay = iso(new Date()), L = coLop(t.c) ? DS.filter(function (x) { return x.hoc && khoa(x.lop) === khoa(t.c.lop) && (!x.chup || x.chup.slice(0, 10) === nay); }) : [];
    t.el.hidden = !L.length; t.el.textContent = ''; if (!L.length) return;
    t.el.append(el('p', { class: 'vd-h' }, [L.some(function (x) { return !x.chup; }) ? '📸 Chụp ảnh vinh danh cho bé' : '📸 Đã chụp ảnh vinh danh'])); L.forEach(function (x) { t.el.append(dong(x)); });
  }
  /* giữ cả ô lớp đang nằm ở mục khác (tạm gỡ khỏi trang), chỉ bỏ các ô cũ đã vẽ lại nhiều lần */
  function dat(ds) { so++; DS = ds || []; o = o.filter(function (t, i) { return t.el.isConnected || i >= o.length - 300; }); o.forEach(ve); }
  function nhan(c) { var t = { c: c, el: el('div', { class: 'vd-n', hidden: '' }) }; o.push(t); ve(t); return t.el; }
  /* Apps Script bản cũ chưa có phần này: ô lớp giữ như trước */
  function tai() { var s = so; lan = Date.now(); return post({ type: 'vd' }).then(function (j) { if (j.ok && j.vd && s === so) dat(j.vd); }).catch(function () {}); }
  function init(ep, u, p) {
    EP = ep; U = u; P = p; css1(); PKC.vd = nhan; tai();
    if (hen) return;
    hen = setInterval(function () { if (!document.hidden) tai(); }, 3e5);
    document.addEventListener('visibilitychange', function () { if (!document.hidden && Date.now() - lan > 12e4) tai(); });
  }

  /* ---------- mục Vinh danh trong thẻ của bé ---------- */
  function muc(k) {
    css1();
    var box = el('section', { class: 'pkd-b', hidden: '' });
    function veBe(L) {
      L = L || []; box.hidden = !L.length; box.textContent = ''; if (!L.length) return;
      box.append(el('h3', {}, ['🏆 Vinh danh']), el('ul', { class: 'pkd-hw' }, L.map(function (x) {
        var b = el('button', { type: 'button', class: 'vd-x', 'aria-label': 'Xoá ' + x.nd }, ['Xoá']);
        b.onclick = function () {
          k.sheet('Xoá vinh danh này?', [el('p', { class: 'pkc-m' }, ['"' + x.nd + '" của ' + k.goi() + '. Ô lớp và giáo viên cũng không còn thấy.'])], 'Xoá', 'yes red', function () { return k.api({ type: 'vd_xoa', id: x.id }); }, function (j) { veBe(j.be); dat(j.vd); }, true);
        };
        return el('li', {}, [el('div', {}, [el('b', {}, [x.nd]), el('small', {}, [(x.ngay ? 'Nhận giải ' + dmy(x.ngay) + ' · ' : '') + (x.chup ? 'đã chụp ảnh ' + dmy(x.chup) : 'chưa chụp ảnh')])]), b]);
      })));
    }
    function mo() {
      var h = k.h(), id = 'vd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10), nd = el('input', { type: 'text', maxlength: 160, autocomplete: 'off', placeholder: 'Bấm gợi ý ở trên hoặc gõ vào đây' }), ngay = el('input', { type: 'date' }), chips = el('div', { class: 'pkh-chips vd-gy', role: 'group', 'aria-label': 'Gợi ý thành tích' });
      var chon = function () { [].forEach.call(chips.children, function (b) { b.setAttribute('aria-pressed', String(b.textContent === nd.value)); }); };
      GOI_Y.forEach(function (t) { var b = el('button', { type: 'button' }, [t]); b.onclick = function () { nd.value = t; nd.dispatchEvent(new Event('input', { bubbles: true })); }; chips.append(b); });
      nd.oninput = chon; chon();
      k.sheet('🏆 Vinh danh ' + k.goi(), [chips, el('label', { class: 'pkd-f' }, [el('span', {}, ['Thành tích (bắt buộc)']), nd]), el('label', { class: 'pkd-f' }, [el('span', {}, ['Ngày nhận giải (không bắt buộc)']), ngay])], 'Lưu', 'yes', function (force, ng) {
        var t = nd.value.replace(/\s+/g, ' ').trim(); if (!t) { nd.focus(); return Promise.resolve({ error: 'Chọn hoặc ghi thành tích của bé trước nhé.' }); }
        var q = { type: 'vd_luu', id: id, ten: h.ten, lop: h.lop, row: h.row, nd: t, ngay: ngay.value }; return k.api(ng ? ng.add(q) : q);
      }, function (j) {
        veBe(j.be); dat(j.vd); box.append(el('p', { class: 'pkd-ok', role: 'status', style: 'margin-top:8px' }, ['✅ Đã lưu. Giáo viên của lớp nhận được thông báo, ô lớp sẽ nhắc chụp ảnh vào ngày bé có lớp.'])); box.scrollIntoView({ block: 'center' });
      }, true);
    }
    return { box: box, ve: veBe, nut: function () { var b = el('button', { type: 'button', class: 'vd-b' }, ['🏆 Vinh danh']); b.disabled = !!k.h().off; b.onclick = mo; return b; } };
  }
  window.PKVD = { init: init, muc: muc };
})();
