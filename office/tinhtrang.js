/* 🩺 Tình trạng chương trình: mỗi cấp độ một dòng, tự báo chỗ thiếu (Dashboard). Dùng: PKTT.mount(div), PKTT.tuan(onDem).
   Tự đếm mỗi lần mở: ngày học, bài tập (office/days.json), video mẫu (noidung/map.json, noidung/slides/data.json), YouTube (noidung/youtube.json).
   Ghi tay trong noidung/tinh-trang.json: script, handout, số ngày và số unit chuẩn.
   tuan(): mỗi 7 ngày một lần, lần đầu mở Dashboard trong tuần sẽ mở thử mọi trang ngày học và mọi video YouTube, nhớ kết quả trên máy (pk-tinhtrang). */
(function () {
  var ROOT = new URL('../', document.currentScript.src).href, KEY = 'pk-tinhtrang', TUAN = 7 * 864e5, data = null, chay = null;
  var COT = ['Ngày học', 'Bài tập', 'Video mẫu', 'Script', 'Handout', 'YouTube'];
  function el(t, a, k) { var e = document.createElement(t); Object.keys(a || {}).forEach(function (x) { e.setAttribute(x, a[x]); }); (k || []).forEach(function (c) { e.append(c); }); return e; }
  function lay(f) { return fetch(ROOT + f, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw Error(f); return r.json(); }); }
  function tai() {
    return data || (data = Promise.all(['office/days.json', 'noidung/map.json', 'noidung/slides/data.json', 'noidung/youtube.json', 'noidung/tinh-trang.json'].map(lay))
      .then(function (x) { return { days: x[0], map: x[1], deck: x[2].decks, yt: x[3], tay: x[4] }; }, function (e) { data = null; throw e; }));
  }
  function ten(k) {
    return k.replace('grf-movers-b-24', 'grf-movers-b (24 ngày)').replace(/-2026$/, ' 2026').split(/[- ]/).map(function (w) {
      return /^(grf|ket|pet|[abc])$/.test(w) ? w.toUpperCase() : w.replace(/^(tiny|smart|super)kids$/, function (m, a) { return a[0].toUpperCase() + a.slice(1) + 'Kids'; }).replace(/^[a-z]/, function (c) { return c.toUpperCase(); });
    }).join(' ').replace('(24 Ngày)', '(24 ngày)');
  }
  function chuan(o, k) { var b = Object.keys(o).filter(function (x) { return k === x || k.indexOf(x + '-') === 0; }).sort(function (a, c) { return c.length - a.length; })[0]; return b ? o[b] : o['*']; }
  function khoang(d) { var m = String(d).match(/\d+/g) || [0]; return [+m[0], +(m[1] || m[0])]; }
  /* [1,2,3,7] → "1–3, 7" */
  function gon(a) {
    var r = []; a.forEach(function (n) { var c = r[r.length - 1]; if (c && c[1] === n - 1) c[1] = n; else r.push([n, n]); });
    return r.map(function (x) { return x[0] === x[1] ? x[0] : x[0] + '–' + x[1]; }).join(', ');
  }
  function thieuNgay(L, tu, den) {
    var co = {}, r = []; L.forEach(function (d) { var x = khoang(d); for (var i = x[0]; i <= x[1]; i++) co[i] = 1; });
    for (var i = tu; i <= den; i++) if (!co[i]) r.push(i);
    return r;
  }
  var OK = function (t) { return { s: 'ok', t: t || 'Đủ' }; }, X = function (t) { return { s: 'x', t: t }; }, KO = { s: 'ko', t: 'Không có' };
  function hang(D, k, hong) {
    var L = D.days[k], n = chuan(D.tay.ngay, k), th = thieuNgay(L.map(function (x) { return x.d; }), 1, n), r = [];
    var h = L.filter(function (x) { return hong.trang.indexOf(trang(k, x)) >= 0; }).map(function (x) { return x.d; });
    r.push(th.length ? X('Thiếu Day ' + gon(th)) : h.length ? X('Trang không mở được: Day ' + h.join(', ')) : OK(n + ' ngày'));
    /* một Day có thể có nhiều mục (Unit khác nhau): xét từng mục */
    var it = []; L.forEach(function (x) { if (x.ex.length <= 2) { var y = khoang(x.d); for (var i = y[0]; i <= y[1]; i++) if (it.indexOf(i) < 0) it.push(i); } });
    r.push(it.length ? X('Day ' + gon(it) + ' chỉ có 1–2 bài') : OK());
    var vid = [], dem = 0, ds;
    if (D.map[k]) D.map[k].forEach(function (u) { if (u.vids && u.vids.length) dem += u.vids.length; else vid.push('Day ' + u.from + '–' + u.to); });
    else {
      ds = Object.keys(D.deck).filter(function (x) { return x.indexOf(k) === 0 && /^-?[abc]?\d$/.test(x.slice(k.length)); });
      var chu = k === 'grf-movers-b-24' ? 'B' : (k.match(/-([abc])(?:-2026)?$/) || ['', ''])[1].toUpperCase();
      for (var i = 1; i <= chuan(D.tay.unit, k); i++) {
        var x = ds.filter(function (y) { return y.slice(-1) === String(i); })[0], v = x && D.deck[x].v;
        if (v && v.length) dem += v.length; else vid.push(chu + i);
      }
    }
    r.push(vid.length ? X((dem ? 'Thiếu ' : 'Chưa có: ') + vid.join(', ')) : OK(dem + ' video'));
    r.push(D.tay.script[k] ? X(D.tay.script[k]) : OK());
    var hd = D.tay.handout[k]; r.push(!hd ? KO : hd === 'ok' ? OK('Có') : X(hd));
    var y = D.yt[k];
    if (!y) r.push(KO);
    else {
      var ty = thieuNgay(Object.keys(y).filter(function (d) { return y[d].length; }), 1, n), ma = {}, chet = {};
      Object.keys(y).forEach(function (d) { y[d].forEach(function (z) { ma[z[0]] = 1; if (hong.yt.indexOf(z[0]) >= 0) chet[z[1] || z[0]] = 1; }); }); chet = Object.keys(chet);
      r.push(ty.length || chet.length ? X([ty.length ? 'Chưa có: Day ' + gon(ty) : '', chet.length ? 'Đã bị xoá: ' + chet.join(', ') : ''].filter(Boolean).join('. ')) : OK(Object.keys(ma).length + ' video'));
    }
    return r;
  }
  function trang(k, x) { return x.p || 'kids/' + k + '/day' + x.d + '/'; }
  function nho() { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch (e) { return null; } }
  /* mở thử từng trang ngày học (HEAD) và từng video (ảnh bìa: video đã xoá trả về ảnh 120px). Mất mạng thì bỏ, không báo hỏng nhầm. */
  function kiemTra(onP) {
    if (chay) return chay;
    chay = tai().then(function (D) {
      var viec = [], co = {}, kq = { trang: [], yt: [] }, xong = 0, loi = 0;
      function them(id, f) { if (!co[id]) { co[id] = 1; viec.push(f); } }
      Object.keys(D.days).forEach(function (k) { D.days[k].forEach(function (x) { var p = trang(k, x); them(p, function () { return fetch(ROOT + p, { method: 'HEAD', cache: 'no-store' }).then(function (r) { if (r.status === 404) kq.trang.push(p); else if (!r.ok) loi++; }, function () { loi++; }); }); }); });
      Object.keys(D.yt).forEach(function (k) { Object.keys(D.yt[k]).forEach(function (d) { D.yt[k][d].forEach(function (z) {
        them('yt ' + z[0], function () { return new Promise(function (ok) { var i = new Image(); i.onload = function () { if (i.naturalWidth <= 120) kq.yt.push(z[0]); ok(); }; i.onerror = function () { loi++; ok(); }; i.src = 'https://i.ytimg.com/vi/' + z[0] + '/mqdefault.jpg'; }); });
      }); }); });
      var tong = viec.length;
      function tiep() { var f = viec.shift(); if (!f) return; return f().then(function () { xong++; if (onP && xong % 20 === 0) onP(xong, tong); return tiep(); }); }
      return Promise.all([1, 2, 3, 4, 5, 6].map(tiep)).then(function () {
        chay = null; if (loi > tong / 20) throw Error('mang');
        kq.luc = Date.now(); kq.tong = tong; kq.loi = loi; try { localStorage.setItem(KEY, JSON.stringify(kq)); } catch (e) {} return kq;
      });
    }).catch(function (e) { chay = null; throw e; });
    return chay;
  }
  function soHong(h) { return h ? h.trang.length + h.yt.length : 0; }
  function css() {
    if (document.getElementById('tt-css')) return;
    var s = el('style', { id: 'tt-css' });
    s.textContent = '.ttx{background:#fff;border-radius:22px;padding:18px;margin:14px 0;color:#22264A}.ttx h2{margin:0;color:#33479C;font-size:24px}.ttx p{margin:6px 0 0;font-size:16px;line-height:1.45}' +
      '.tt-r{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:14px 0 10px}.tt-r button{font:800 15px Nunito,sans-serif;border:0;border-radius:99px;padding:11px 18px;min-height:44px;background:#eef1fb;color:#33479C;cursor:pointer}.tt-r button[aria-pressed=true]{background:#33479C;color:#fff}.tt-r button:disabled{opacity:.6}' +
      '.tt-w{overflow-x:auto}.ttx table{border-collapse:collapse;width:100%;min-width:860px;font-size:15px;line-height:1.35}.ttx th{text-align:left;color:#33479C;padding:9px 10px;border-bottom:2px solid #ffe58a;white-space:nowrap}.ttx td,.ttx tbody th{padding:9px 10px;border-bottom:1px solid #eceef7;vertical-align:top}' +
      '.ttx tbody th{color:#22264A}.tt-ok{color:#1B6E46}.tt-x{color:#A3122C;font-weight:800;background:#fff3f1}.tt-ko{color:#6a6f8c}' +
      '@media(max-width:760px){.ttx{padding:14px}.ttx table{min-width:0;display:block}.ttx thead{display:none}.ttx tbody,.ttx tr{display:block}.ttx tr{border:2px solid #ffe58a;border-radius:16px;margin:0 0 10px;padding:8px 12px}.ttx tbody th{display:block;border:0;padding:4px 0;font-size:18px;color:#33479C}.ttx td{display:flex;gap:10px;border:0;padding:5px 6px;border-radius:8px}.ttx td::before{content:attr(data-c);flex:0 0 84px;color:#4a4f70;font-weight:700}}';
    document.head.append(s);
  }
  window.PKTT = {
    TEN: '🩺 Tình trạng chương trình',
    /* gọi khi Dashboard mở: quá 7 ngày thì tự kiểm tra lại; onDem(số chỗ hỏng) để hiện số đỏ trên menu */
    tuan: function (onDem) {
      var h = nho(); if (h) onDem(soHong(h));
      if (!h || Date.now() - h.luc > TUAN) setTimeout(function () { kiemTra().then(function (k) { onDem(soHong(k)); }, function () {}); }, 15000);
    },
    mount: function (div, onDem) {
      css(); var chi = false, than = el('div', { class: 'tt-w' }), tom = el('p'), luc = el('p', { role: 'status' });
      var bL = el('button', { type: 'button', 'aria-pressed': 'false' }, ['Chỉ xem chỗ thiếu']), bK = el('button', { type: 'button' }, ['🔄 Kiểm tra lại ngay']);
      div.replaceChildren(el('section', { class: 'ttx' }, [el('h2', {}, [window.PKTT.TEN]), tom, luc, el('div', { class: 'tt-r' }, [bL, bK]), than]));
      function ve() {
        tai().then(function (D) {
          var h = nho() || { trang: [], yt: [] }, du = 0, R = Object.keys(D.days).map(function (k) { var c = hang(D, k, h), th = c.some(function (x) { return x.s === 'x'; }); if (!th) du++; return { k: k, c: c, th: th }; });
          tom.textContent = du + '/' + R.length + ' cấp độ đã đủ. ' + (R.length - du) + ' cấp độ còn chỗ thiếu, ghi bằng chữ đỏ.';
          luc.textContent = h.luc ? 'Lần kiểm tra link gần nhất: ' + new Date(h.luc).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' }) + '. Đã mở thử ' + h.tong + ' trang ngày học và video YouTube, ' + (soHong(h) ? soHong(h) + ' chỗ hỏng.' : 'không có chỗ hỏng.') : 'Chưa kiểm tra link trên máy này. Bảng tự kiểm tra mỗi tuần một lần khi mở Dashboard.';
          than.replaceChildren(el('table', {}, [el('thead', {}, [el('tr', {}, ['Cấp độ'].concat(COT).map(function (t) { return el('th', { scope: 'col' }, [t]); }))]),
            el('tbody', {}, R.filter(function (r) { return !chi || r.th; }).map(function (r) {
              return el('tr', {}, [el('th', { scope: 'row' }, [ten(r.k)])].concat(r.c.map(function (x, i) { return el('td', { class: 'tt-' + x.s, 'data-c': COT[i] }, [(x.s === 'ok' ? '✓ ' : x.s === 'x' ? '⚠ ' : '') + x.t]); })));
            }))]));
        }).catch(function () { tom.textContent = 'Chưa tải được dữ liệu. Kiểm tra mạng rồi mở lại mục này.'; });
      }
      bL.onclick = function () { chi = !chi; bL.setAttribute('aria-pressed', String(chi)); ve(); };
      bK.onclick = function () {
        bK.disabled = true; luc.textContent = 'Đang kiểm tra…';
        kiemTra(function (a, b) { luc.textContent = 'Đang kiểm tra ' + a + '/' + b + '…'; }).then(function (k) { bK.disabled = false; if (onDem) onDem(soHong(k)); ve(); }, function () { bK.disabled = false; luc.textContent = 'Mạng yếu nên chưa kiểm tra xong. Thử lại sau nhé.'; });
      };
      ve();
    }
  };
})();
