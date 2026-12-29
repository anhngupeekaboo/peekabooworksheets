/* 🔎 Câu con cần xem lại: các câu bé làm sai ở worksheets và bài Cambridge trong 30 ngày, kèm đáp án và lời giải thích, hiện ngay khi bé mở trang chủ hoặc trang Bài của khoá.
   Dữ liệu: Apps Script hs_loi (từng câu do assign/bai-lam.js gửi khi bé nộp bài). Bé làm lại đúng thì câu tự mất khỏi danh sách; "Con hiểu rồi" cất câu đó trên máy này.
   PKSai.ve(ô): vẽ vào ô; trang chủ tự thêm khung ngay dưới thanh menu. pk-loi-moi: assign.js ghi khi bé vừa nộp bài, để hỏi máy chủ bản mới. */
(function () {
  if (window.PKSai) return;
  var EP = window.PKA_ENDPOINT || 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec', ROOT = document.currentScript.src.replace(/assign\/[^\/]*$/, ''), D = null, o = null, hien = 3, lan = 0, CAT = 'pk-loi-cat';
  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function el(t, c, k) { var e = document.createElement(t); if (c) e.className = c; [].concat(k == null ? [] : k).forEach(function (x) { if (x) e.append(x); }); return e; }
  function css() {
    if (document.getElementById('cs-css')) return; var s = el('style'); s.id = 'cs-css';
    s.textContent = '.cs{background:#fff;border:2px solid #F2E3A6;border-radius:22px;padding:16px;margin:4px 0 18px;color:#22264A;font:600 17px/1.5 Nunito,"Segoe UI",sans-serif;text-align:left;overflow-wrap:anywhere}.cs h2{font:800 26px/1.15 "Baloo 2",Nunito,sans-serif;color:#32469D;margin:0}.cs p{margin:0}.cs .cs-d{margin:3px 0 10px;font-size:16px}.cs-b{border-top:2px solid #F2E3A6;padding:12px 0 4px}.cs-b header{all:unset;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 12px}.cs-b h3{font:800 18px/1.3 Nunito,sans-serif;color:#22264A;margin:0;flex:1 1 200px}.cs-b h3 small{display:block;font-weight:700;font-size:14.5px;color:#4A5078}.cs a.cs-l{font-weight:800;font-size:15.5px;color:#32469D;border:2px solid #32469D;border-radius:99px;padding:8px 15px;min-height:42px;text-decoration:none;white-space:nowrap}.cs a.cs-l:hover{background:#EEF1FB}' +
      '.cs-c{background:#F3F5FD;border-radius:16px;padding:12px 14px;margin:10px 0}.cs-c>p+p{margin-top:5px}.cs-c .h{font-weight:800}.cs-c .s b{color:#A3122B}.cs-c .d b{color:#17633F}.cs-c .g{background:#FFF8DC;border-radius:12px;padding:8px 11px;margin-top:9px;font-size:16px}.cs-c img{height:84px;max-width:45%;object-fit:contain;background:#fff;border-radius:12px;padding:4px;display:inline-block;vertical-align:middle;margin:4px 8px 4px 0}.cs button{font:800 15.5px Nunito,sans-serif;min-height:42px;border-radius:99px;padding:8px 16px;cursor:pointer;border:2px solid #17633F;background:#fff;color:#17633F;margin-top:10px}.cs button:hover{background:#E9F6EE}.cs button.cs-t{border-color:#32469D;background:#32469D;color:#fff;width:100%;font-size:17px;margin-top:6px}.cs button.cs-t:hover{background:#26367F}.cs a:focus-visible,.cs button:focus-visible{outline:3px solid #F7921D;outline-offset:2px}#sai.wrap .cs{margin:16px 0}@media print{.cs{display:none}}';
    document.head.append(s);
  }
  function anh(u) { if (!/^[\w\-\/.%]+\.(png|jpe?g|webp|svg|gif)$/i.test(u || '')) return null; var i = el('img'); i.src = ROOT + u; i.alt = ''; i.loading = 'lazy'; return i; }
  function ma(b, c) { return b.u + '|' + c[0].slice(0, 60) + '|' + c[1].slice(0, 30); }
  function ngay(t) { t = new Date(t); return t.getDate() + '/' + (t.getMonth() + 1); }
  function dong(c, b) {
    var x = el('div', 'cs-c'), h = c[0] && el('p', 'h', c[0]), i1 = anh(c[4]), i2 = anh(c[5]), nut = el('button', '', 'Con hiểu rồi'); nut.type = 'button';
    if (h) x.append(h); if (i1) x.append(i1);
    if (c[1] || !i2) x.append(el('p', 's', ['Con trả lời: ', el('b', '', c[1] || 'chưa trả lời')])); if (i2) x.append(el('p', 's', ['Con chọn: ', i2]));
    if (c[3]) x.append(el('p', 'd', ['Đáp án: ', el('b', '', c[3])])); if (c[6]) x.append(el('p', 'g', c[6]));
    nut.onclick = function () { var L = get(CAT) || []; L.push(ma(b, c)); put(CAT, L.slice(-400)); ve(); }; x.append(nut); return x;
  }
  function ve(cho) {
    if (cho) o = cho; if (!o) return; o.textContent = ''; if (!D) return; css();
    var cat = get(CAT) || [], B = D.map(function (b) { return { b: b, c: b.c.filter(function (c) { return cat.indexOf(ma(b, c)) < 0; }) }; }).filter(function (x) { return x.c.length; }), n = B.reduce(function (a, x) { return a + x.c.length; }, 0), con = hien; if (!n) return;
    var s = el('section', 'cs', [el('h2', '', 'Câu con cần xem lại'), el('p', 'cs-d', 'Có ' + n + ' câu con làm chưa đúng. Con đọc giải thích rồi làm lại bài nhé.')]);
    B.forEach(function (x) {
      if (con <= 0) return; var a = el('a', 'cs-l', 'Làm lại bài'), h = el('header', '', [el('h3', '', [x.b.t, el('small', '', 'Làm ngày ' + ngay(x.b.at) + ', đúng ' + x.b.l + '/' + x.b.n + ' câu')]), a]); a.href = ROOT + x.b.u;
      s.append(el('div', 'cs-b', [h].concat(x.c.slice(0, con).map(function (c) { return dong(c, x.b); })))); con -= x.c.length;
    });
    if (n > hien) { var t = el('button', 'cs-t', 'Xem thêm ' + Math.min(10, n - hien) + ' câu'); t.type = 'button'; t.onclick = function () { hien += 10; ve(); }; s.append(t); } o.append(s);
  }
  function tai() {
    var h = get('pka-hs'), L = ++lan; if (!h || !h.name || !h.cls) { D = null; ve(); return; }
    var moi = +get('pk-loi-moi') || 0, q = get('pka-q') || []; if (q.length && tai.doi !== 5) { tai.doi = (tai.doi || 0) + 1; setTimeout(function () { if (L === lan) tai(); }, 1500); return; }   /* bài vừa nộp còn đang gửi */
    fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'hs_loi', lop: h.cls, n: h.name, k: h.nick || '', moi: moi ? 1 : 0 }) }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j.ok || L !== lan) return; if (moi && +get('pk-loi-moi') === moi) localStorage.removeItem('pk-loi-moi'); D = j.bai || []; ve(); document.dispatchEvent(new CustomEvent('pk:loi'));
    }).catch(function () {});
  }
  window.PKSai = { ve: ve, tai: tai };
  var k = document.querySelector('.hero'); if (k && document.getElementById('khoa')) { o = el('div', 'wrap'); o.id = 'sai'; k.before(o); hien = 1; }   /* trang chủ: một câu, bấm Xem thêm để mở tiếp */
  tai(); document.addEventListener('pk:vao', tai); addEventListener('pageshow', function (e) { if (e.persisted) tai(); });
})();
