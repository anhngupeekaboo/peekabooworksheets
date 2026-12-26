/* 🖨 IN ĐIỂM DANH một lớp: A4 ngang, đúng các dòng và cột của file điểm danh trên Drive (tab đầu của mỗi file lớp), logo Peekaboo chìm giữa trang.
   PKInDD.mo({ lop, gio: 'T7/CN (9H45-11H15)', d1, d2: 'yyyy-mm-dd' hoặc '', buoi: tổng số buổi, hs: [{ ten, nick, ph }] })
   PKInDD.gio(lớp trong ?list=1) → chữ ở dòng THỜI GIAN; mỗi buổi học 90 phút.
   Ô ngày học, ô điểm danh và dòng TÀI LIỆU để trống cho giáo viên ghi tay. In đi qua mật khẩu của assign/print-lock.js. */
(function () {
  var ROOT = (document.currentScript.src || '').replace(/office\/[^\/]*$/, '');
  var CSS = '.pkdd{border:0;border-radius:20px;padding:16px;width:min(1160px,calc(100vw - 16px));max-height:calc(100dvh - 16px);overflow:auto;box-sizing:border-box;color:#2b2840}.pkdd::backdrop{background:rgba(31,45,110,.6)}' +
    '.pkdd-b{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between;margin:0 0 12px;font:800 17px Nunito,sans-serif;color:#33479C}.pkdd-b div{display:flex;gap:8px}.pkdd-b button{border:2px solid #33479C;background:#33479C;color:#fff;border-radius:14px;min-height:44px;padding:0 18px;font:900 15px Nunito,sans-serif;cursor:pointer}.pkdd-b .g{background:#fff;color:#33479C}.pkdd-b button:focus-visible{outline:3px solid #0984e3;outline-offset:2px}' +
    '.pkdd-k{overflow:hidden;border:1px solid #c9cde0}' +
    '.pkdd-t{position:relative;box-sizing:border-box;width:297mm;height:209mm;padding:8mm;background:#fff;color:#000;overflow:hidden;font:700 9.5pt/1.2 "Times New Roman",Tinos,serif}' +
    '.pkdd-t table{border-collapse:collapse;width:100%;table-layout:fixed}.pkdd-t td{border:1px solid #000;text-align:center;vertical-align:middle;padding:0 1mm;overflow-wrap:anywhere}.pkdd-t .hd{text-align:left;font-size:11.5pt;line-height:1.35;padding:2mm}.pkdd-t .l{text-align:left}.pkdd-t .s{font-size:8.5pt;padding:0 .3mm}.pkdd-t td div{overflow:hidden}' +
    '.pkdd-t img.wm{display:block!important;position:absolute;left:50%;top:54%;width:62%;max-width:none;height:auto;opacity:.1;transform:translate(-50%,-50%) rotate(-20deg);pointer-events:none;print-color-adjust:exact;-webkit-print-color-adjust:exact}' +
    '@media print{@page{size:A4 landscape;margin:0}body.pkdd-on>*:not(.pkdd){display:none!important}body.pkdd-on{background:#fff!important;margin:0!important;padding:0!important}html:has(body.pkdd-on)>img.pk-wm.pk-wm{display:none!important}.pkdd{position:static!important;display:block!important;width:auto;max-width:none;max-height:none;margin:0;padding:0;overflow:visible;border-radius:0}.pkdd-b{display:none}.pkdd-k{border:0;overflow:visible}.pkdd-t{zoom:1!important}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { if (c != null) e.append(c); }); return e; }
  function ngay(d) { return d ? d.slice(8, 10) + '/' + d.slice(5, 7) + '/' + d.slice(0, 4) : ''; }
  function gioH(m) { return Math.floor(m / 60) + 'H' + ('0' + m % 60).slice(-2); }
  function gio(c) {
    if (!c) return '';
    var g = c.gio || {}, N = {}, L = [];
    Object.keys(g).forEach(function (t) { var m = String(g[t]).match(/(\d{1,2}):(\d{2})/); if (!m) return; var s = m[1] * 60 + +m[2], k = gioH(s) + '-' + gioH(s + 90); if (!N[k]) { N[k] = []; L.push(k); } N[k].push(t); });
    return L.length ? L.map(function (k) { return N[k].join('/') + ' (' + k + ')'; }).join(', ') : String(c.days || '');
  }
  function to(o) {
    var B = o.buoi || 24, n = Math.max(10, o.hs.length), h = Math.min(13.4, 134 / n), tb = el('tbody'), i;
    /* chữ dài (tên phụ huynh) chỉ được cao bằng dòng, để cả lớp luôn vừa một trang */
    function o1(t, c) { var d = el('div', {}, [t || '']); d.style.maxHeight = (h - .6) + 'mm'; if (h < 9) d.style.fontSize = '7.5pt'; return el('td', c ? { class: c } : {}, [d]); }
    function dong(dau, cao, buoi) { var r = el('tr', { style: 'height:' + cao + 'mm' }, dau); for (var j = 1; j <= B; j++) r.append(el('td', { class: 's' }, [buoi ? String(j) : ''])); tb.append(r); }
    var hd = el('td', { class: 'hd', colspan: B + 4 });
    ['TÊN LỚP: ' + o.lop, 'THỜI GIAN: ' + (o.gio || ''), 'NGÀY KHAI GIẢNG: ' + ngay(o.d1), 'NGÀY KẾT THÚC (dự kiến): ' + ngay(o.d2), 'TÀI LIỆU:'].forEach(function (t, k) { if (k) hd.append(el('br')); hd.append(t); });
    tb.append(el('tr', {}, [hd]));
    dong([el('td'), el('td', {}, ['TÊN HỌC VIÊN']), el('td'), el('td')], 7, true);
    dong([el('td'), el('td'), el('td', { class: 's' }, ['NICKNAME']), el('td', { class: 's' }, ['PARENTS'])], 7);
    for (i = 0; i < n; i++) { var s = o.hs[i] || {}; dong([el('td', { class: 's' }, [String(i + 1)]), o1(s.ten, 'l'), o1(s.nick), o1(s.ph, 's')], h); }
    var cg = el('colgroup', {}, [7, 42, 19, 21].map(function (w) { return el('col', { style: 'width:' + w + 'mm' }); })); for (i = 0; i < B; i++) cg.append(el('col'));
    return el('div', { class: 'pkdd-t' }, [el('table', {}, [cg, tb]), el('img', { class: 'wm', src: ROOT + 'superkids/assets/logo.png', alt: '' })]);
  }
  function mo(o) {
    var st = el('style', {}, [CSS]), k = el('div', { class: 'pkdd-k' }, [to(o)]), t = k.firstChild, inn = el('button', { type: 'button' }, ['🖨 In / tải PDF']), dong = el('button', { type: 'button', class: 'g' }, ['Đóng']);
    var d = el('dialog', { class: 'pkdd', 'aria-label': 'In điểm danh ' + o.lop }, [el('div', { class: 'pkdd-b' }, [el('span', {}, ['Điểm danh ' + o.lop + ' · A4 ngang']), el('div', {}, [inn, dong])]), k]);
    function vua() { t.style.zoom = k.clientWidth / (297 * 96 / 25.4); }
    var logo = t.querySelector('img'), ten = document.title;
    /* chờ logo chìm tải xong rồi mới in, không để bản in thiếu logo */
    inn.onclick = function () { inn.disabled = true; (logo.decode ? logo.decode() : Promise.resolve()).then(function () { inn.disabled = false; document.title = 'Diem-danh-' + o.lop.replace(/\s+/g, '-'); window.print(); }, function () { inn.disabled = false; logo.src = logo.src.split('?')[0] + '?r=' + Date.now(); inn.textContent = 'Logo chưa tải xong, bấm in lại'; }); };
    dong.onclick = function () { d.close(); }; d.onclick = function (e) { if (e.target === d) d.close(); };
    d.addEventListener('close', function (e) { if (e.target !== d) return; removeEventListener('resize', vua); document.title = ten; document.body.classList.remove('pkdd-on'); d.remove(); st.remove(); });
    document.head.append(st); document.body.append(d); document.body.classList.add('pkdd-on'); d.showModal(); vua(); addEventListener('resize', vua);
  }
  window.PKInDD = { mo: mo, gio: gio };
})();
