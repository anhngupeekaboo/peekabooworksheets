/* 🏅 Điểm 9-10 và đề cương ôn thi phụ huynh gửi từ trang bao-diem/ (Văn phòng và Dashboard).
   Dữ liệu: assign/apps-script.gs (bd_ds, bd_mo, bd_dau). PKBD.mount(root, { EP, u, p }): mỗi lần mở mục này thì tải lại.
   Tệp PDF được đóng logo Peekaboo vào từng trang trước khi tải (assets/lib/pdf-lib.min.js, chỉ nạp khi cần). */
(function () {
  var GOC = new URL('../', document.currentScript.src).href, LINK = GOC + 'bao-diem/';
  var TIN = '[BÁO CÁO ĐIỂM 9-10]\n\nHọc kì I vừa rồi các con thi sao rồi nè? Kết quả có tốt không ạ?\n\nBạn nào đạt điểm 9-10 môn Tiếng Anh, ba mẹ bấm vào link này báo cho Peekaboo biết nhé. Peekaboo sẽ tổng hợp điểm và chuẩn bị quà cho các con:\n' + LINK + '\n\nBạn nào chưa đạt 9-10 thì học kì sau mình cố gắng hơn nữa nha. Peekaboo tin rằng chỉ cần chăm chỉ, các con sẽ sớm đạt được mục tiêu.\n\nBa mẹ có đề cương ôn thi thì gửi ảnh hoặc file cho Peekaboo cũng ở link trên nhé. Peekaboo sẽ soạn phần ôn tập để các con chuẩn bị tốt hơn cho học kì sau.\n\nPeekaboo cảm ơn ba mẹ!';
  var KIEU = '.bd{padding-top:18px;color:#22264A;font:600 16px/1.45 Nunito,sans-serif;text-align:left}.bd *{box-sizing:border-box;min-width:0}.bd h2{font:800 30px/1.15 "Baloo 2",Nunito,sans-serif;margin:0}.bd p{margin:4px 0;color:#5B5F80;font-size:15px}.bd .loi{color:#B3261E;font-weight:800}.bd-d{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.bd-d h2{margin-right:auto}' +
    '.bd button{font:800 15px/1.2 Nunito,sans-serif;min-height:44px;border-radius:999px;border:2px solid #33479C;background:#fff;color:#33479C;padding:6px 16px;cursor:pointer;margin:0}.bd button:hover{background:#FFF1C2}.bd button:disabled{opacity:.55;cursor:default}.bd button.s,.bd button[aria-pressed=true]{background:#33479C;color:#fff}.bd button.c{background:#C2410C;border-color:#C2410C;color:#fff}.bd button.u{border:0;background:none;text-decoration:underline;padding:6px 8px}.bd :focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.bd-m{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0;align-items:center}.bd select{font:700 15px Nunito,sans-serif;min-height:44px;border:2px solid #C9CEE8;border-radius:12px;background:#fff;color:#22264A;padding:6px 10px;max-width:100%}.bd-b{background:#fff;border:2px solid #F2E3A6;border-radius:22px;padding:4px 18px}.bd-r{display:grid;grid-template-columns:70px minmax(0,1fr) auto;gap:14px;align-items:center;padding:12px 0}.bd-r+.bd-r{border-top:2px solid #F6EDCB}.bd-r.dc{grid-template-columns:minmax(0,1fr) auto}.bd-so{background:#FFD204;border-radius:16px;min-height:54px;display:grid;place-content:center;font:800 25px/1 "Baloo 2",Nunito,sans-serif}.bd-r b{display:block;font:800 18px/1.25 "Baloo 2",Nunito,sans-serif;color:#1F2D6E;overflow-wrap:anywhere}.bd-r small{display:block;font-size:14.5px;line-height:1.4;color:#5B5F80;overflow-wrap:anywhere}.bd-r .bd-gc{color:#22264A}.bd-t{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.bd .bd-t button{font-size:14px;max-width:100%;overflow-wrap:anywhere}.bd-n{text-align:right}.bd-n small{color:#187a3a;font-weight:800}' +
    '.bd-v{border:0;border-radius:20px;padding:14px;max-width:min(960px,96vw);max-height:94vh;font:600 16px Nunito,sans-serif}.bd-v::backdrop{background:#1a1a2ecc}.bd-v img{display:block;max-width:100%;max-height:calc(94vh - 90px);margin:0 auto 10px}.bd-v button{font:800 16px Nunito,sans-serif;min-height:46px;border-radius:999px;border:0;background:#33479C;color:#fff;padding:8px 24px;cursor:pointer;display:block;margin:0 auto}' +
    '@media(max-width:620px){.bd-b{padding:2px 12px}.bd-r{grid-template-columns:62px minmax(0,1fr)}.bd-r.dc{grid-template-columns:minmax(0,1fr)}.bd-n{grid-column:1/-1;text-align:left}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (x === 'on') e.addEventListener('click', a.on); else if (a[x] != null) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { if (c != null && c !== '') e.append(c.nodeType ? c : String(c)); }); return e; }
  function nut(t, f, c, a) { return el('button', Object.assign({ type: 'button', class: c || '', on: f }, a), [t]); }
  function ngay(s) { return s ? +s.slice(8, 10) + '/' + +s.slice(5, 7) + s.slice(10, 16) : ''; }
  function hk(s) { return s.replace(/^HK1/, 'Học kì I').replace(/^HK2/, 'Học kì II'); }
  function be(x) { return x.ten + (x.nick ? ' (' + x.nick + ')' : ''); }
  function chep(b, t) { var cu = b.textContent, xong = function () { b.textContent = 'Đã chép'; setTimeout(function () { b.textContent = cu; }, 1800); }, tay = function () { var a = el('textarea', {}, [t]); document.body.append(a); a.select(); if (document.execCommand('copy')) xong(); a.remove(); }; if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(xong, tay); else tay(); }
  function bytes(s) { var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function thuVien() { return window.PDFLib ? Promise.resolve() : new Promise(function (ok, ko) { var s = el('script', { src: GOC + 'assets/lib/pdf-lib.min.js' }); s.onload = ok; s.onerror = ko; document.head.append(s); }); }
  function dongLogo(a) {
    return Promise.all([thuVien(), fetch(GOC + 'superkids/assets/logo.png').then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); })]).then(function (x) {
      return PDFLib.PDFDocument.load(a).then(function (d) { return d.embedPng(x[1]).then(function (g) {
        d.getPages().forEach(function (p) { var o = p.getCropBox(), w = Math.min(o.width, o.height) * .62, h = w * g.height / g.width; p.drawImage(g, { x: o.x + (o.width - w) / 2, y: o.y + (o.height - h) / 2, width: w, height: h, opacity: .1 }); });
        return d.save();
      }); });
    });
  }

  function mount(root, o) {
    if (!document.getElementById('bd-css')) document.head.append(el('style', { id: 'bd-css' }, [KIEU]));
    var box = el('div', { class: 'bd' }), D = null, muc = 'diem', ky = '', lop = '', con = false, loi = '', ban = 0; root.replaceChildren(box);
    function post(d) { return fetch(o.EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: o.u, pw: o.p }, d)) }).then(function (r) { return r.json(); }); }
    function bao(t, lai) { box.replaceChildren(el('h2', {}, ['Điểm 9-10 và đề cương']), el('p', { role: 'status' }, [t]), lai ? nut('Tải lại', tai, 's') : ''); }
    function tai() {
      bao('Đang tải danh sách.');
      post({ type: 'bd_ds' }).then(function (j) { if (!j.ok) return bao(j.error === 'missing name' ? 'Máy chủ chưa có phần này. Báo Tổng giúp nhé.' : j.error || 'Chưa tải được.', true); D = j; ky = (D.diem.concat(D.dc).map(function (x) { return x.hk; })[0]) || ''; ve(); }, function () { bao('Chưa kết nối được. Thử lại sau vài phút nhé.', true); });
    }
    function dau(x, st) {
      if (ban) return; ban = 1; loi = ''; [].forEach.call(box.querySelectorAll('button'), function (b) { b.disabled = true; });
      post({ type: 'bd_dau', loai: muc, id: x.id, st: st }).then(function (j) { ban = 0; if (j.ok) D = j; else loi = j.error || 'Chưa lưu được.'; ve(); }, function () { ban = 0; loi = 'Chưa kết nối được nên chưa lưu. Bấm lại nhé.'; ve(); });
    }
    function mo(t, b) {
      var cu = b.textContent; b.disabled = true; b.textContent = 'Đang mở…'; var xong = function (e) { b.disabled = false; b.textContent = cu; if (e) { loi = e; ve(); } };
      post({ type: 'bd_mo', k: t.k }).then(function (j) {
        if (!j.ok) throw j.error || 'Chưa mở được tệp.';
        if (j.loai === 'jpg') { var v = el('dialog', { class: 'bd-v', 'aria-label': t.ten }, [el('img', { src: 'data:image/jpeg;base64,' + j.d, alt: 'Ảnh phụ huynh gửi: ' + t.ten }), nut('Đóng', function () { v.close(); })]); v.addEventListener('close', function () { v.remove(); }); document.body.append(v); v.showModal(); return; }
        var a = bytes(j.d), pdf = j.loai === 'pdf';
        return (pdf ? dongLogo(a).catch(function () { throw 'File PDF này có khóa nên chưa đóng được logo Peekaboo. Nhắn ba mẹ gửi ảnh từng trang giúp nhé.'; }) : Promise.resolve(a)).then(function (y) {
          var u = URL.createObjectURL(new Blob([y], { type: pdf ? 'application/pdf' : 'application/octet-stream' })), l = el('a', { href: u, download: t.ten.replace(/[\\/:*?"<>|]/g, ' ').replace(/\.\w+$/, '') + '.' + j.loai }); document.body.append(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 6e5);   /* print-lock.js có thể hỏi mật khẩu trước khi tải */
        });
      }).then(function () { xong(); }, function (e) { xong(typeof e === 'string' ? e : 'Chưa kết nối được. Thử lại sau vài phút nhé.'); });
    }
    function chonO(nhan, ds, get, set) { var s = el('select', { 'aria-label': nhan }, ds.map(function (x) { return el('option', { value: x[0] }, [x[1]]); })); s.value = get; s.onchange = function () { set(s.value); ve(); }; return s; }
    function dong(x) {
      var d = muc === 'diem', chu = d ? 'Đã tặng quà' : 'Đã soạn bài', viec = d ? 'Đánh dấu đã tặng' : 'Đánh dấu đã soạn';
      return el('div', { class: 'bd-r' + (d ? '' : ' dc') }, [d ? el('div', { class: 'bd-so' }, [x.nd]) : '', el('div', {}, [el('b', {}, [be(x)]), el('small', {}, [[x.lop, x.gv].filter(Boolean).join(' · ')]), el('small', {}, ['Lớp ' + x.khoi + (x.truong ? ', ' + x.truong : '') + '. Gửi lúc ' + ngay(x.at)]), !d && x.nd ? el('small', { class: 'bd-gc' }, ['Ghi chú: ' + x.nd]) : '',
        x.tep.length ? el('div', { class: 'bd-t' }, x.tep.map(function (t, i) { var b = nut((t.loai === 'jpg' ? '🖼 Ảnh ' + (i + 1) : '📄 ' + t.ten), function () { mo(t, b); }); return b; })) : '']),
        el('div', { class: 'bd-n' }, x.xong ? [el('small', {}, [chu + ' ' + ngay(x.xong) + (x.ai ? ', ' + x.ai : '')]), nut('Bỏ dấu', function () { dau(x, 0); }, 'u', { 'aria-label': 'Bỏ dấu của ' + be(x) })] : [nut(viec, function () { dau(x, 1); }, 'c', { 'aria-label': viec + ': ' + be(x) })])]);
    }
    function ve() {
      var tat = D[muc], cu = {}, KY = D.diem.concat(D.dc).map(function (x) { return x.hk; }).filter(function (x) { return cu[x] ? 0 : cu[x] = 1; }), trong = function (l) { return D[l].filter(function (x) { return !ky || x.hk === ky; }); }, L0 = trong(muc), cl = {}, LOP = L0.map(function (x) { return x.lop; }).filter(function (x) { return cl[x] ? 0 : cl[x] = 1; }).sort(); if (lop && !cl[lop]) lop = '';
      var L = L0.filter(function (x) { return (!lop || x.lop === lop) && (!con || !x.xong); }), cho = L0.filter(function (x) { return !x.xong; }).length;
      var bl = nut('Chép link', function () { chep(bl, LINK); }), bt = nut('Chép tin nhắn', function () { chep(bt, TIN); }, 's');
      box.replaceChildren(el('div', { class: 'bd-d' }, [el('h2', {}, ['Điểm 9-10 và đề cương']), bt, bl, nut('Tải lại', tai)]),
        el('div', { class: 'bd-m' }, [['diem', '🏅 Điểm 9-10'], ['dc', '📄 Đề cương']].map(function (m) { return nut(m[1] + ' (' + trong(m[0]).length + ')', function () { muc = m[0]; loi = ''; ve(); }, '', { 'aria-pressed': String(muc === m[0]) }); }).concat([
          KY.length ? chonO('Học kì', KY.map(function (k) { return [k, hk(k)]; }).concat([['', 'Tất cả học kì']]), ky, function (v) { ky = v; }) : '', LOP.length > 1 ? chonO('Lớp', [['', 'Tất cả lớp']].concat(LOP.map(function (l) { return [l, l]; })), lop, function (v) { lop = v; }) : '',
          L0.length ? nut((muc === 'diem' ? 'Chưa tặng quà' : 'Chưa soạn') + ' (' + cho + ')', function () { con = !con; ve(); }, '', { 'aria-pressed': String(con) }) : ''])),
        loi ? el('p', { class: 'loi', role: 'alert' }, [loi]) : '',
        L.length ? el('div', { class: 'bd-b' }, L.map(dong)) : el('p', {}, [tat.length ? 'Không có dòng nào theo bộ lọc này.' : 'Chưa có ba mẹ nào gửi. Bấm Chép tin nhắn rồi dán vào nhóm lớp trên Zalo.']));
    }
    tai();
  }
  window.PKBD = { TEN: '🏅 Điểm 9-10', mount: mount };
})();
