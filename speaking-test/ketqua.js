/* Bảng kết quả Placement Test: điểm 4 kỹ năng, bậc thang xếp lớp, điểm mạnh, cần cải thiện, phiếu in A4 có watermark logo.
   Dùng chung cho trang chấm Speaking (speaking-test/assets/cau.js) và mục Đề kiểm tra (speaking-test/placement.js).
   PKKQT.view(r, o) → phần tử; r = { ten, tuoi, at, lv, de, s, l, r, w, wgv, lop, ct: chi tiết bài viết, sp: [câu Speaking] }; o.onLop(lớp) khi đổi lớp, o.nut = nút thêm.
   Câu Speaking: { p: phần, q: câu hỏi, v: 'y' Good | 'm' OK | 'n' Not yet, pa: [lỗi phát âm], np: [lỗi ngữ pháp], g: ghi chú } */
(function () {
  var GOC = new URL('../assets/home/logo.png', document.currentScript.src).href;
  var LV = { starters: ['Starters', 'Pre A1'], movers: ['Movers', 'A1'], flyers: ['Flyers', 'A2'], ket: ['KET', 'A2 Key'], pet: ['PET', 'B1 Preliminary'] }, TT = ['starters', 'movers', 'flyers', 'ket', 'pet'];
  /* mốc xếp lớp theo điểm trung bình: dưới MOC[0] thì học cấp độ thấp hơn; đổi mốc thì sửa ở đây */
  var MOC = [50, 75, 85];
  var LUYEN = { 'Thiếu âm cuối': 'Đọc rõ âm cuối như s, t, k, d', 'Nhầm âm': 'Luyện các âm hay nhầm như th, s, z, sh', 'Sai trọng âm': 'Nghe và nhắc lại để nhấn đúng trọng âm', 'Nhầm thì': 'Ôn các thì đã học, tập kể việc hôm qua và hôm nay', 'Thiếu to be': 'Nói đủ câu có to be: He is playing', 'Thiếu -s': 'Thêm -s đúng chỗ: two cats, she likes', 'Nói 1 từ': 'Trả lời cả câu, không chỉ một từ',
    'Chính tả': 'Luyện viết đúng chính tả', 'Từ vựng': 'Ôn thêm từ vựng của cấp độ này', 'Ngữ pháp': 'Ôn ngữ pháp trong câu viết', 'Ngữ pháp & từ vựng': 'Luyện điền từ vào đoạn văn', 'Nghe hiểu chi tiết': 'Nghe kỹ chi tiết trước khi chọn', 'Nghe – ghi tên, số, chính tả': 'Nghe đánh vần tên và ghi số', 'Đọc hiểu': 'Đọc lại đoạn văn để tìm ý trả lời', 'Đọc hiểu & từ vựng': 'Đọc truyện ngắn và đoán nghĩa từ', 'Đọc hiểu & viết câu trả lời': 'Tập viết câu trả lời ngắn theo bài đọc', 'Giao tiếp – hội thoại': 'Luyện chọn câu đáp trong hội thoại', 'Dấu câu': 'Nhớ dấu chấm, dấu phẩy, dấu hỏi', 'Viết hoa': 'Viết hoa đầu câu và tên riêng', 'Dùng từ': 'Chọn từ đúng nghĩa trong câu', 'Bỏ trống': 'Làm hết các câu, không bỏ trống' };

  function el(t, a, kids) { var e = document.createElement(t); Object.keys(a || {}).forEach(function (k) { if (k === 'onclick' || k === 'onchange') e[k] = a[k]; else e.setAttribute(k, a[k]); }); (kids || []).forEach(function (k) { if (k != null) e.append(k); }); return e; }
  function so(x) { return x === '' || x == null || isNaN(+x) ? null : +x; }
  function tb(a) { a = a.filter(function (x) { return x != null; }); return a.length ? Math.round(a.reduce(function (x, y) { return x + y; }, 0) / a.length) : null; }
  function diem(sp) { return tb((sp || []).filter(function (c) { return c.v; }).map(function (c) { return { y: 100, m: 50, n: 0 }[c.v]; })); }
  function kyNang(r) { return [['Speaking', so(r.s) != null ? so(r.s) : diem(r.sp)], ['Listening', so(r.l)], ['Reading', so(r.r)], ['Writing', so(r.wgv) != null ? so(r.wgv) : so(r.w)]]; }
  function tong(r) { return tb(kyNang(r).map(function (k) { return k[1]; })); }
  /* các bậc của cấp độ đang test: [tên lớp, điểm tối thiểu] */
  function bac(lv) { var i = TT.indexOf(lv), t = LV[lv][0], B = [[t + ' A', MOC[0]], [t + ' B', MOC[1]], [t + ' C', MOC[2]]]; if (i > 0) B.unshift([LV[TT[i - 1]][0], 0]); else B[0][1] = 0; return B; }
  function goiY(r) { var t = tong(r); if (t == null) return ''; return bac(r.lv).filter(function (b) { return t >= b[1]; }).pop()[0]; }
  function lopHet() { var o = []; TT.forEach(function (k) { ['A', 'B', 'C'].forEach(function (x) { o.push(LV[k][0] + ' ' + x); }); }); return o; }

  function loi(r) {
    var m = {}, vd = {}, them = function (k, n, v) { m[k] = (m[k] || 0) + n; if (v && !vd[k]) vd[k] = v; }, ct = r.ct || {};
    (r.sp || []).forEach(function (c) { (c.pa || []).concat(c.np || []).forEach(function (k) { if (LUYEN[k]) them(k, 1); }); });
    Object.keys(ct.cats || {}).forEach(function (k) { them(k, ct.cats[k]); });
    (ct.wrong || []).forEach(function (w) { if (w.a && w.k && !vd[w.cat]) vd[w.cat] = [w.a, w.k]; });
    (ct.wr || []).forEach(function (w) { (w.errs || []).forEach(function (e) { if (e.bad && e.fix && !vd[e.cat]) vd[e.cat] = [e.bad, e.fix]; }); });
    return Object.keys(m).filter(function (k) { return LUYEN[k]; }).sort(function (a, b) { return m[b] - m[a]; }).slice(0, 5).map(function (k) { return { k: k, n: m[k], t: LUYEN[k], vd: vd[k] }; });
  }
  function tot(r) {
    var o = [], p = {}, ro = 0, sai = 0;
    kyNang(r).forEach(function (k) { if (k[1] >= 75 && k[1] != null) o.push(k[0] + ' đạt ' + k[1] + '%'); });
    (r.sp || []).forEach(function (c) { if (c.v) (p[c.p] = p[c.p] || []).push(c); if ((c.pa || [])[0] === 'Rõ') ro++; else sai += (c.pa || []).length; });
    Object.keys(p).forEach(function (k) { var d = diem(p[k]); if (p[k].length > 1 && d >= 80) o.push('Nói tốt phần ' + k); });
    if (ro > 2 && ro > sai * 2) o.push('Phát âm rõ, dễ nghe');
    return o.slice(0, 5);
  }
  function mau(p) { return p >= 75 ? '#1B7F4F' : p >= 50 ? '#32469D' : '#C2410C'; }
  function thanh(r) {
    return kyNang(r).map(function (k) { return el('div', { class: 'kt-k' }, [el('b', {}, [k[0]]), el('span', { class: 'kt-b' }, [el('i', { style: 'width:' + (k[1] || 0) + '%;background:' + mau(k[1]) })]), el('b', { class: 'kt-p' }, [k[1] == null ? 'chưa test' : k[1] + '%'])]); });
  }
  function thang(r, lop) {
    var B = bac(r.lv), d = B.map(function (b) { return b[0]; }).indexOf(lop);
    return el('div', { class: 'kt-t', style: '--n:' + B.length }, B.map(function (b, i) { return el('div', { class: i === d ? 'on' : d >= 0 && i < d ? 'qua' : '', style: '--h:' + (74 + i * 30) + 'px' }, [el('b', {}, [b[0]]), el('small', {}, [i === d ? (lop === goiY(r) ? 'lớp phù hợp' : 'lớp đã chọn') : b[1] ? 'từ ' + b[1] + '%' : B.length > 3 ? 'dưới ' + MOC[0] + '%' : 'mới bắt đầu'])]); }));
  }
  function phan(r, lop) {
    var L = loi(r), T = tot(r), t = tong(r);
    return [thang(r, lop), el('div', { class: 'kt-3' }, [
      el('section', {}, [el('h3', {}, ['Điểm 4 kỹ năng'])].concat(thanh(r), [el('p', { class: 'kt-tb' }, ['Trung bình ', el('b', {}, [t == null ? '–' : t + '%'])])])),
      el('section', {}, [el('h3', { class: 'x' }, ['Bé làm tốt']), T.length ? el('ul', {}, T.map(function (x) { return el('li', {}, [x]); })) : el('p', {}, ['Chưa có kỹ năng nào từ 75%.'])]),
      el('section', {}, [el('h3', { class: 'd' }, ['Cần cải thiện']), L.length ? el('ul', {}, L.map(function (x) { return el('li', {}, [x.t, el('small', {}, [x.k + ': ' + x.n + ' lần', x.vd ? el('span', {}, [' · ', el('del', {}, [x.vd[0]]), ' → ', el('ins', {}, [x.vd[1]])]) : null])]); })) : el('p', {}, ['Chưa ghi lỗi nào.'])])
    ])];
  }
  function chiTiet(sp) {
    var M = { y: 'Good', m: 'OK', n: 'Not yet' }, d = el('details', { class: 'kt-ct' }, [el('summary', {}, ['Từng câu Speaking (' + sp.filter(function (c) { return c.v; }).length + ' câu)'])]);
    d.append(el('table', {}, sp.filter(function (c) { return c.v || c.g; }).map(function (c) { return el('tr', {}, [el('td', {}, [c.q]), el('td', {}, [el('b', { class: 'v' + c.v }, [M[c.v] || '–'])]), el('td', {}, [(c.pa || []).concat(c.np || []).join(', ') + (c.g ? ((c.pa || []).length + (c.np || []).length ? ' · ' : '') + c.g : '')])]); })));
    return d;
  }
  function tin(r, lop) {
    var K = kyNang(r).filter(function (k) { return k[1] != null; }), L = loi(r), T = tot(r);
    return 'Peekaboo gửi ba mẹ kết quả test của ' + r.ten + ' (' + LV[r.lv][0] + ').\n' + K.map(function (k) { return k[0] + ': ' + k[1] + '%'; }).join('\n') + '\nTrung bình: ' + tong(r) + '%' +
      (T.length ? '\n\nCon làm tốt:\n' + T.map(function (x) { return '- ' + x; }).join('\n') : '') + (L.length ? '\n\nCon cần luyện thêm:\n' + L.map(function (x) { return '- ' + x.t; }).join('\n') : '') + (lop ? '\n\nLớp phù hợp: ' + lop : '');
  }
  function chep(t, b) {
    var x = b.textContent, ok = function () { b.textContent = 'Đã chép'; setTimeout(function () { b.textContent = x; }, 1800); }, tay = function () { prompt('Chép tin nhắn này:', t); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, tay); else tay();
  }
  /* in trong khung riêng để trang đang mở không lẫn vào; watermark là ảnh thật nên luôn được in */
  function inPhieu(r, lop) {
    if (window.PKPrintLock && PKPrintLock.gv()) return PKPrintLock.nhac();   /* giáo viên chỉ xem */
    var f = el('iframe', { style: 'position:fixed;left:0;top:0;width:210mm;height:297mm;opacity:0;pointer-events:none;border:0', 'aria-hidden': 'true', tabindex: '-1' }); document.body.append(f);
    var d = f.contentDocument; d.open(); d.write('<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><title>Ket-qua-test</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@800&family=Nunito:wght@600;800&display=swap"></head><body></body></html>'); d.close();
    d.title = 'Kết quả test ' + r.ten; var st = d.createElement('style'); st.textContent = CSS + IN; d.head.append(st);
    d.body.append(el('div', { class: 'kt to' }, [el('img', { class: 'wm', src: GOC, alt: '' }), el('header', {}, [el('img', { src: GOC, alt: 'Peekaboo' }), el('div', {}, [el('h1', {}, ['Kết quả test']), el('p', {}, [el('b', {}, [r.ten]), (r.tuoi ? ' · ' + r.tuoi + ' tuổi' : '') + ' · ' + LV[r.lv][0] + (r.de ? ' Đề ' + r.de : '') + (r.at ? ' · ' + ngay(r.at) : '')])])])]
      .concat(phan(r, lop), [el('p', { class: 'xl' }, ['Lớp phù hợp: ', el('b', {}, [lop || '…………'])]), el('footer', {}, [el('span', {}, ['Trung tâm Anh ngữ Peekaboo · 0888 545 159']), el('span', {}, ['Giáo viên: ………………………………'])])])));
    var anh = [].map.call(d.images, function (i) { return i.complete ? 0 : new Promise(function (k) { i.onload = i.onerror = k; }); });
    Promise.all(anh.concat(new Promise(function (k) { setTimeout(k, 500); }), d.fonts.ready)).then(function () { f.contentWindow.onafterprint = function () { setTimeout(function () { f.remove(); }, 500); }; window.PKPrintLock && PKPrintLock.ghi('in', 'Kết quả test ' + r.ten); f.contentWindow.focus(); f.contentWindow.print(); });
    return f;
  }
  function ngay(s) { var m = /^(\d{4})-(\d\d)-(\d\d)/.exec(s); return m ? m[3] + '/' + m[2] + '/' + m[1] : String(s); }
  function view(r, o) {
    css(); o = o || {}; var w = el('div', { class: 'kt' }), lop = r.lop || '';
    function ve() {
      var gy = goiY(r), c = lop || gy, s = el('select', { 'aria-label': 'Xếp lớp', onchange: function () { lop = s.value; ve(); if (o.onLop) o.onLop(lop, w.querySelector('.kt-ms')); } }, lopHet().concat(lopHet().indexOf(c) < 0 && c ? [c] : []).map(function (x) { var p = el('option', { value: x }, [x + (x === gy ? ' (gợi ý)' : '')]); if (x === c) p.selected = true; return p; }));
      w.replaceChildren.apply(w, phan(r, c).concat([el('div', { class: 'kt-l' }, [el('label', {}, ['Xếp lớp', s]), el('span', { class: 'kt-ms', role: 'status' }), el('div', { class: 'kt-n' }, [
        el('button', { type: 'button', class: 'pill', onclick: function (e) { chep(tin(r, c), e.currentTarget); } }, ['Chép tin gửi phụ huynh']), el('button', { type: 'button', class: 'pill solid', onclick: function () { inPhieu(r, c); } }, ['In phiếu'])].concat(o.nut || []))]),
        r.sp && r.sp.length ? chiTiet(r.sp) : null].filter(Boolean)));
    }
    ve(); return w;
  }
  var CSS = '.kt{color:#22264A;font:600 17px/1.45 Nunito,sans-serif}.kt :is(h1,h3,p,ul){margin:0}.kt h3{font:800 20px/1.2 "Baloo 2",Nunito,sans-serif;color:#32469D;margin-bottom:8px}.kt h3.x{color:#125C38}.kt h3.d{color:#8E1329}.kt ul{padding-left:20px}.kt li{margin:7px 0}.kt li small{display:block;font-size:15px;color:#5B5F80}.kt del{color:#B3203A}.kt ins{color:#125C38;text-decoration:none;font-weight:800}' +
    '.kt-t{display:grid;grid-template-columns:repeat(var(--n),1fr);gap:10px;align-items:end}.kt-t div{height:var(--h);box-sizing:border-box;border-radius:14px 14px 0 0;padding:12px 16px;background:#E8EAF4;color:#4A4E6E;overflow:hidden}.kt-t b{display:block;font:800 21px/1.2 "Baloo 2",Nunito,sans-serif}.kt-t small{font-size:15px}.kt-t .qua{background:#CFEBDC;color:#125C38}.kt-t .on{background:#32469D;color:#fff}' +
    '.kt-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px;margin:20px 0}.kt-k{display:flex;align-items:center;gap:10px;margin:10px 0}.kt-k>b:first-child{width:84px}.kt-b{flex:1;height:13px;border-radius:8px;background:#E8EAF4;overflow:hidden}.kt-b i{display:block;height:100%}.kt-p{min-width:44px;text-align:right;white-space:nowrap}.kt-tb b{font-size:22px}' +
    '.kt-l{display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;border-top:2px solid #E8EAF4;padding-top:16px}.kt-l label{font-weight:800}.kt .kt-l select{font:800 18px Nunito,sans-serif;color:#22264A;background:#fff;border:2px solid #32469D;border-radius:12px;padding:9px 12px;margin-left:10px;min-height:46px}.kt-n{display:flex;flex-wrap:wrap;gap:8px;margin-left:auto}.kt-ms{color:#125C38;font-weight:800}' +
    '.kt-ct{margin-top:16px}.kt-ct summary{cursor:pointer;font-weight:800;min-height:32px}.kt-ct table{border-collapse:collapse;width:100%}.kt-ct td{border-bottom:1px solid #E3E6F2;padding:7px 8px 7px 0;vertical-align:top}.kt-ct .vy{color:#125C38}.kt-ct .vm{color:#7A5200}.kt-ct .vn{color:#B3203A}.kt-ct td:nth-child(2){white-space:nowrap}' +
    '@media screen and (max-width:760px){.kt-3{grid-template-columns:minmax(0,1fr);gap:20px}.kt-t{gap:4px}.kt-t div{padding:9px 7px}.kt-t b{font-size:16px}.kt-t small{font-size:13px;line-height:1.2;display:block}.kt-n{margin:0}}';
  var IN = '@page{size:A4;margin:0}body{margin:0;-webkit-print-color-adjust:exact;print-color-adjust:exact}.to{position:relative;width:210mm;height:296mm;box-sizing:border-box;padding:14mm;overflow:hidden;display:flex;flex-direction:column;font-size:11.5pt}.to header{display:flex;align-items:center;justify-content:space-between;text-align:right;margin-bottom:9mm}.to header img{height:14mm}.to h1{font:800 22pt/1.1 "Baloo 2",sans-serif;color:#32469D}.to .kt-3{grid-template-columns:1fr 1fr;gap:9mm 10mm;margin:9mm 0}.to .kt-3 section:first-child{grid-column:1/-1}.to .xl{font-size:14pt}.to .xl b{font:800 20pt "Baloo 2",sans-serif;color:#32469D}.to footer{margin-top:auto;display:flex;justify-content:space-between;font-size:10.5pt}.wm{position:absolute;left:14%;top:42%;width:72%;opacity:.11;transform:rotate(-25deg)}';
  function css() { if (document.getElementById('pk-kqt')) return; var s = el('style', { id: 'pk-kqt' }); s.textContent = CSS; document.head.append(s); }
  window.PKKQT = { view: view, diem: diem, tong: tong, goiY: goiY, in: inPhieu, LV: LV, bac: bac };
})();
