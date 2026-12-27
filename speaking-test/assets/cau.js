/* PEEKABOO · chấm Speaking Test đầu vào: mỗi câu một màn hình. SPK.run(L) (assets/spk.js) gọi SPK.cau khi không phải bản in sách (?book=).
   Bài đang chấm tự lưu trên máy (localStorage). Mở từ mục Đề kiểm tra (Dashboard, Văn phòng) thì trang nằm trong khung (?khung=1):
   trang này gửi { pk:'spk', v:'san' | 'luu' | 'dong' } lên trang mẹ, trang mẹ gửi lại { pk:'spk', v:'be', be } và { pk:'spk', v:'xong', ok, id, error }. */
(function () {
  var MARKS = [['y', 'Good'], ['m', 'OK'], ['n', 'Not yet']], TOT = { pa: 'Rõ', np: 'Đúng' };
  var PA = ['Rõ', 'Thiếu âm cuối', 'Nhầm âm', 'Sai trọng âm'], NP = ['Đúng', 'Nhầm thì', 'Thiếu to be', 'Thiếu -s', 'Nói 1 từ'];
  function el(t, a, kids) { var e = document.createElement(t); Object.keys(a || {}).forEach(function (k) { if (/^on/.test(k) || k === 'value' || k === 'innerHTML') e[k] = a[k]; else e.setAttribute(k, a[k]); }); (kids || []).forEach(function (k) { if (k != null && k !== '') e.append(k); }); return e; }
  function trong(s) { return String(s || '').replace(/<i>[\s\S]*?<\/i>/g, '').replace(/<[^>]+>/g, '').replace(/\*\*/g, '').trim(); }

  SPK.cau = function (L, X) {
    var KEY = 'pk-cau-' + L.id, ME = window.parent !== window && /[?&]khung=1/.test(location.search), st, luu = '';
    try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { st = {}; }
    var qt = +(/[?&]t=(\d)/.exec(location.search) || [])[1] || 0;
    if (!st.a) st = { be: {}, a: {}, i: 0, de: 1, buoc: 'dau' };
    if (st.buoc === 'dau' && qt) st.de = qt; if (!L.tests || st.de > L.tests) st.de = 1;
    function ghi() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
    function pick(v) { return v && !Array.isArray(v) && typeof v === 'object' && (v[1] || v[2] || v[3]) ? v[st.de] || [] : v; }

    /* mọi câu của đề đang chọn */
    function cauHoi() {
      var o = [], F = X.form;
      L.parts.forEach(function (p) {
        var q = pick(p.qt), pics = pick(p.pics) || [];
        q.rows.forEach(function (r, i) {
          var tr = /\(tranh ([^)]+)\)/.exec(r[0]), khac = /chỉ tranh ([^)]+)\)/.exec(r[1]), anh = tr ? pics.filter(function (x) { return x[1].indexOf(tr[1]) === 0; }) : p.id === 'pfv' ? [] : pics;
          if (khac) L.parts.forEach(function (y) { if (y.title === khac[1]) anh = pick(y.pics) || []; });
          o.push({ k: p.id + '-' + i, p: p.title, q: trong(r[1]), sk: trong(r[0]), goi: trong(r[2]), anh: anh, gv: pick(p.teacherPics) || [], w: anh.length ? '' : p.widget, mo: i ? '' : X.script(q.intro), sau: X.script(q.after) });
        });
      });
      if (F) F.sec.slice(L.parts.length).forEach(function (s, j) { s[2].forEach(function (r, i) { o.push({ k: 'ob' + j + '-' + i, p: 'Nhận xét chung', q: r, sk: '', goi: '', anh: [], gv: [], xem: true }); }); });
      return o;
    }
    var C = cauHoi();
    function kq() {
      var sp = C.map(function (c) { var x = st.a[c.k] || {}; return { p: c.p, q: c.q, v: x.v || '', pa: x.pa || [], np: x.np || [], g: x.g || '' }; }).filter(function (x) { return x.v || x.g || x.pa.length || x.np.length; });
      return Object.assign({}, st.cu || {}, { id: st.be.id || '', ten: st.be.ten, tuoi: st.be.tuoi, sdt: st.be.sdt, lv: L.id, de: L.tests ? st.de : '', at: new Date().toLocaleDateString('sv'), sp: sp, s: PKKQT.diem(sp), lop: st.lop || '' });
    }
    function gui() { if (!ME) return; luu = 'Đang lưu…'; bao(); parent.postMessage({ pk: 'spk', v: 'luu', kq: kq() }, location.origin); }
    function bao() { var m = document.querySelector('.kt-ms'); if (m) m.textContent = luu; }

    function dau() {
      return el('header', { class: 'ck-top' }, [el('img', { src: '../../assets/home/logo.png', alt: 'Peekaboo' }), el('b', {}, [L.name + (L.tests ? ' · Đề ' + st.de : '')]),
        st.buoc !== 'dau' ? el('button', { type: 'button', class: 'pill', onclick: function () { st.buoc = 'dau'; ghi(); ve(); } }, [st.be.ten || 'Tên bé']) : null,
        ME ? el('button', { type: 'button', class: 'pill', onclick: function () { parent.postMessage({ pk: 'spk', v: 'dong' }, location.origin); } }, ['Đóng']) : el('a', { class: 'pill', href: '../' }, ['Trang Speaking'])]);
    }
    function moi() { st = { be: {}, a: {}, i: 0, de: st.de, buoc: 'dau' }; luu = ''; ghi(); C = cauHoi(); ve(); }
    function manDau() {
      var dc = C.filter(function (c) { return (st.a[c.k] || {}).v; }).length, er = el('p', { class: 'ck-er', role: 'alert' }), o = {};
      function nhap(k, t, x) { o[k] = el('input', Object.assign({ type: 'text', value: st.be[k] || '', autocomplete: 'off', oninput: function () { st.be[k] = o[k].value; ghi(); } }, x)); return el('label', {}, [t, o[k]]); }
      return el('main', { class: 'ck-dau' }, [el('form', { class: 'ck-c', onsubmit: function (e) { e.preventDefault(); if ((st.be.ten || '').trim().length < 2) { er.textContent = 'Nhập tên bé trước nhé.'; o.ten.focus(); return; } st.buoc = 'cau'; ghi(); ve(); } }, [el('h1', {}, ['Speaking Test ' + L.name]),
        nhap('ten', 'Họ và tên bé'), el('div', { class: 'ck-2' }, [nhap('tuoi', 'Tuổi', { inputmode: 'numeric' }), nhap('sdt', 'SĐT phụ huynh (nếu có)', { inputmode: 'tel' })]),
        L.tests ? el('div', { role: 'group', 'aria-label': 'Chọn đề', class: 'ck-r' }, Array.apply(null, Array(L.tests)).map(function (_, i) { return el('button', { type: 'button', class: 'pill' + (st.de === i + 1 ? ' solid' : ''), 'aria-pressed': String(st.de === i + 1), disabled: dc && st.de !== i + 1 ? '' : null, onclick: function () { st.de = i + 1; ghi(); C = cauHoi(); ve(); } }, ['Đề ' + (i + 1)]); })) : null,
        er, el('div', { class: 'ck-r' }, [el('button', { class: 'pill solid', type: 'submit' }, [dc ? 'Chấm tiếp (' + dc + '/' + C.length + ' câu)' : 'Bắt đầu, ' + C.length + ' câu']), dc ? el('button', { type: 'button', class: 'pill', onclick: function (e) { var b = e.currentTarget; if (b.dataset.x) moi(); else { b.dataset.x = 1; b.textContent = 'Bấm lần nữa để xoá bài đang chấm'; } } }, ['Test bé mới']) : null])])]);
    }
    function phongTo(ds, i) {
      var im = el('img', { alt: '' }), t = el('b'), d = el('dialog', { class: 'ck-to' }, [im, el('div', { class: 'ck-r' }, [ds.length > 1 ? el('button', { type: 'button', class: 'pill', onclick: function () { i = (i + 1) % ds.length; v(); } }, ['Tranh khác']) : null, t, el('button', { type: 'button', class: 'pill solid', onclick: function () { d.close(); } }, ['Đóng tranh'])])]);
      function v() { im.src = ds[i][0]; im.alt = t.textContent = ds[i][1]; } v(); d.onclose = function () { d.remove(); }; im.onclick = function () { d.close(); }; document.body.append(d); d.showModal();
    }
    function manCau() {
      var c = C[st.i], x = st.a[c.k] = st.a[c.k] || { v: '', pa: [], np: [], g: '' }, moi_ = C.findIndex(function (y) { return y.p === c.p; }), sl = C.filter(function (y) { return y.p === c.p; }).length;
      function nut(k, t) {
        return el('button', { type: 'button', class: 'pill' + (x[k].indexOf(t) >= 0 ? (t === TOT[k] ? ' t' : ' e') : ''), 'aria-pressed': String(x[k].indexOf(t) >= 0), onclick: function () {
          var i = x[k].indexOf(t); if (i >= 0) x[k].splice(i, 1); else if (t === TOT[k]) x[k] = [t]; else x[k] = x[k].filter(function (y) { return y !== TOT[k]; }).concat(t); ghi(); ve(1); } }, [t]);
      }
      var trai = c.anh.length || c.w ? el('section', { class: 'ck-c ck-tr' }, c.w ? [el('div', { class: 'wbox', innerHTML: X.widget(c.w), onclick: function (e) { if (e.target.closest('[data-shuffle]')) e.currentTarget.innerHTML = X.widget(c.w); } })] :
        c.anh.map(function (p, i) { return el('button', { type: 'button', class: 'ck-anh', 'aria-label': 'Phóng to tranh ' + p[1], onclick: function () { phongTo(c.anh, i); } }, [el('img', { src: p[0], alt: p[1] })]); }).concat([el('p', { class: 'ck-m' }, ['Bấm vào tranh để phóng to cho bé xem.']), c.gv.length ? el('button', { type: 'button', class: 'pill', onclick: function () { phongTo(c.gv, 0); } }, ['Tranh của giáo viên']) : null])) : null;
      var phai = el('section', { class: 'ck-c' }, [el('p', { class: 'ck-m' }, [c.p + ' · câu ' + (st.i - moi_ + 1) + '/' + sl]), c.mo ? el('div', { class: 'script ck-mo', innerHTML: c.mo }) : null, el('h1', {}, [c.q]), c.sk && c.sk !== c.q ? el('p', { class: 'ck-m' }, ['Nghe xem bé: ' + c.sk]) : null, c.goi ? el('p', { class: 'ck-m' }, ['Gợi ý khi bé chưa trả lời: ' + c.goi]) : null,
        el('div', { class: 'ck-v', role: 'group', 'aria-label': 'Đánh giá' }, MARKS.map(function (m) { return el('button', { type: 'button', class: 'pill v' + (x.v === m[0] ? ' ' + m[0] : ''), 'aria-pressed': String(x.v === m[0]), onclick: function () { x.v = x.v === m[0] ? '' : m[0]; ghi(); ve(1); } }, [m[1]]); })),
        c.xem ? null : el('div', { role: 'group', 'aria-label': 'Phát âm' }, [el('b', {}, ['Phát âm']), el('div', { class: 'ck-r' }, PA.map(function (t) { return nut('pa', t); }))]),
        c.xem ? null : el('div', { role: 'group', 'aria-label': 'Ngữ pháp' }, [el('b', {}, ['Ngữ pháp']), el('div', { class: 'ck-r' }, NP.map(function (t) { return nut('np', t); }))]),
        el('input', { type: 'text', class: 'ck-g', value: x.g, placeholder: 'Ghi chú, ví dụ câu bé nói', 'aria-label': 'Ghi chú', oninput: function (e) { x.g = e.target.value; ghi(); } }), 
        el('div', { class: 'ck-r ck-di' }, [st.i ? el('button', { type: 'button', class: 'pill', onclick: function () { den(st.i - 1); } }, ['Câu trước']) : null, el('button', { type: 'button', class: 'pill solid', onclick: function () { if (st.i < C.length - 1) den(st.i + 1); else xong(); } }, [st.i < C.length - 1 ? 'Câu tiếp' : 'Xem kết quả'])])]);
      return el('main', { class: 'ck' }, [el('div', { class: 'ck-l' + (trai ? '' : ' mot') }, [trai, phai]),
        el('nav', { class: 'ck-ds', 'aria-label': 'Các câu' }, C.map(function (y, i) { return el('button', { type: 'button', class: ((st.a[y.k] || {}).v || '') + (i === st.i ? ' s' : ''), 'aria-label': 'Câu ' + (i + 1), 'aria-current': String(i === st.i), onclick: function () { den(i); } }, [String(i + 1)]); }).concat([el('button', { type: 'button', class: 'het', onclick: xong }, ['Xem kết quả'])]))]);
    }
    function den(i) { st.i = i; ghi(); ve(); }
    function xong() { if (!C.some(function (c) { return (st.a[c.k] || {}).v; })) { var m = document.querySelector('.ck-v'); m.classList.add('thieu'); m.scrollIntoView({ block: 'center' }); return; } st.buoc = 'kq'; ghi(); ve(); gui(); }
    function manKq() {
      var r = kq(), con = C.filter(function (c) { return !(st.a[c.k] || {}).v; }).length;
      return el('main', { class: 'ck' }, [el('div', { class: 'ck-c' }, [el('div', { class: 'ck-kq' }, [el('div', {}, [el('h1', {}, ['Kết quả của ' + r.ten]), el('p', { class: 'ck-m' }, [(r.tuoi ? r.tuoi + ' tuổi · ' : '') + L.name + (r.de ? ' Đề ' + r.de : '') + ' · đã chấm ' + (C.length - con) + '/' + C.length + ' câu' + (ME ? '' : ' · kết quả chỉ lưu trên máy này')])]),
        el('div', { class: 'ck-r' }, [el('button', { type: 'button', class: 'pill', onclick: function () { st.buoc = 'cau'; if (con) st.i = C.findIndex(function (c) { return !(st.a[c.k] || {}).v; }); ghi(); ve(); } }, [con ? 'Chấm tiếp ' + con + ' câu' : 'Sửa điểm']), el('button', { type: 'button', class: 'pill', onclick: moi }, ['Test bé mới'])])]),
        PKKQT.view(r, { onLop: function (l) { st.lop = l; ghi(); gui(); } })])]);
    }
    function ve(giu) {
      document.body.className = 'ck-b'; document.body.replaceChildren(dau(), st.buoc === 'cau' ? manCau() : st.buoc === 'kq' ? manKq() : manDau()); if (st.buoc === 'kq') bao(); if (!giu) scrollTo(0, 0);
    }
    window.addEventListener('message', function (e) {
      if (e.origin !== location.origin || !e.data || e.data.pk !== 'spk') return; var d = e.data;
      /* mở để chấm cho một bé đã có trong danh sách: bé khác với bài đang chấm dở thì bắt đầu bài mới */
      if (d.v === 'be' && d.be) { if (st.be.id !== d.be.id) st = { be: {}, a: {}, i: 0, de: +d.be.de || st.de, buoc: 'dau' }; st.be = { id: d.be.id, ten: d.be.ten, tuoi: d.be.tuoi, sdt: d.be.sdt }; st.cu = { l: d.be.l, r: d.be.r, w: d.be.w, wgv: d.be.wgv, ct: d.be.ct }; if (!st.lop) st.lop = d.be.lop || ''; if (!L.tests || st.de > L.tests) st.de = 1; C = cauHoi(); ghi(); ve(); }
      if (d.v === 'xong') { luu = d.ok ? 'Đã lưu' : 'Chưa lưu được: ' + (d.error || 'mất mạng') + '. Bài vẫn còn trên máy này.'; if (d.ok && d.id) { st.be.id = d.id; ghi(); } bao(); }
    });
    var s = el('style'); s.textContent = CSS; document.head.append(s);
    ve(); if (ME) parent.postMessage({ pk: 'spk', v: 'san' }, location.origin);
  };
  var CSS = 'body.ck-b{background:#FFF8DC;color:#22264A}.ck-b .pill{font:800 16px/1.2 Nunito,sans-serif;display:inline-flex;align-items:center;justify-content:center;border:2px solid #C9CFE8;border-radius:12px;padding:8px 14px;min-height:46px;background:#fff;color:#22264A;text-decoration:none}.ck-b .pill.solid{background:#32469D;border-color:#32469D;color:#fff}.ck-b .pill:disabled{opacity:.45}.ck-b .pill.e{background:#FBE3E7;border-color:#B3203A;color:#8E1329}.ck-b .pill.t{background:#DFF2E8;border-color:#1B7F4F;color:#125C38}.ck-b :is(button,a,input,select):focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.ck-top{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;background:#fff;border-bottom:2px solid #F2E3A6;padding:8px max(2vw,12px)}.ck-top img{height:38px}.ck-top>b{font:800 22px/1 "Baloo 2",sans-serif;color:#32469D;margin-right:auto}' +
    '.ck{max-width:1400px;margin:0 auto;padding:18px max(2vw,12px) 40px}.ck-l{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:18px;align-items:start}.ck-l.mot{grid-template-columns:minmax(0,820px);justify-content:center}.ck-c{background:#fff;border-radius:18px;padding:18px 20px;box-sizing:border-box}.ck-b h1{font:800 clamp(23px,2.4vw,32px)/1.2 Nunito,sans-serif;color:#22264A;margin:6px 0}.ck-m{color:#5B5F80;font-size:16px;margin:4px 0}.ck-r{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
    '.ck-anh{all:unset;cursor:zoom-in;display:block;width:100%}.ck-anh img{display:block;width:100%;max-height:62vh;object-fit:contain;border-radius:10px}.ck-anh+.ck-anh{margin-top:10px}.ck-v{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:16px 0}.ck-b .pill.v{min-height:62px;font-size:20px}.ck-b .pill.v.y{background:#1B7F4F;border-color:#1B7F4F;color:#fff}.ck-b .pill.v.m{background:#FFD23F;border-color:#FFD23F}.ck-b .pill.v.n{background:#B3203A;border-color:#B3203A;color:#fff}.ck-v.thieu{outline:3px solid #B3203A;outline-offset:5px;border-radius:12px}.ck-v~div .ck-r{margin:6px 0 14px}.ck-g,.ck-dau input{font:600 17px Nunito,sans-serif;width:100%;box-sizing:border-box;border:2px solid #C9CFE8;border-radius:12px;padding:11px 14px;color:#22264A;background:#fff}.ck-b .ck-di{margin:16px 0 0;justify-content:flex-end}.ck-di .solid{min-width:150px}.ck-di .pill:first-child:not(:last-child){margin-right:auto}.ck-mo{background:#F1F3FB;border-radius:12px;padding:8px 14px;margin:8px 0}.ck-mo p{margin:4px 0}' +
    '.ck-ds{display:flex;flex-wrap:wrap;gap:6px;margin-top:16px}.ck-ds button{all:unset;box-sizing:border-box;cursor:pointer;min-width:38px;height:38px;text-align:center;font:800 15px/38px Nunito,sans-serif;border-radius:10px;background:#fff}.ck-ds .y{background:#1B7F4F;color:#fff}.ck-ds .m{background:#FFD23F}.ck-ds .n{background:#B3203A;color:#fff}.ck-ds .s{box-shadow:0 0 0 3px #32469D}.ck-ds .het{padding:0 14px;color:#32469D}' +
    '.ck-dau{display:grid;place-items:center;padding:5vh 14px}.ck-dau form{width:min(560px,100%);display:grid;gap:14px;padding:26px}.ck-dau label{font-weight:800;display:grid;gap:5px}.ck-2{display:grid;grid-template-columns:1fr 2fr;gap:12px;align-items:end}.ck-er{color:#B3203A;font-weight:800;margin:0}.ck-er:empty{display:none}.ck-kq{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:center;margin-bottom:18px}' +
    '.ck-to{border:0;padding:0;margin:0;width:100vw;height:100dvh;max-width:none;max-height:none;background:#fff}.ck-to[open]{display:flex;flex-direction:column}.ck-to>img{flex:1;min-height:0;width:100%;object-fit:contain}.ck-to .ck-r{justify-content:center;padding:10px}' +
    '@media(max-width:820px){.ck-l{grid-template-columns:minmax(0,1fr)}.ck-anh img{max-height:38vh}.ck-c{padding:14px}.ck-top img{height:30px}.ck-top>b{font-size:19px}}';
})();
