/* Thông báo phiếu nhận xét cho Văn phòng / Dashboard: cô bấm "Hoàn thành" trên trang giáo viên → hiện ở đây,
   văn phòng bấm "Xác nhận" → Apps Script ghi vào file BÁO CÁO GIÁO VIÊN 2027. Kèm các lớp đã kết khoá cô chưa bấm. */
(function () {
  var el = function (t, a, k) {
    var e = document.createElement(t);
    for (var x in a || {}) e.setAttribute(x, a[x]);
    (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); });
    return e;
  };
  var css = '.pnx-box{background:#fff;border:2px solid #f1dfa0;border-radius:20px;padding:12px 16px;margin:14px 0}.pnx-box h3{margin:0 0 6px;font-size:18px}' +
    '.pnx-box ul{list-style:none;margin:0;padding:0}.pnx-box li{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:7px 0;border-bottom:1px dashed #f1dfa0}.pnx-box li:last-child{border-bottom:0}' +
    '.pnx-box li span{flex:1;min-width:220px}.pnx-box small{color:#8a7d55}.pnx-ok{all:unset;cursor:pointer;background:#00a884;color:#fff;font-weight:800;padding:5px 14px;border-radius:999px}.pnx-ok[disabled]{opacity:.6;cursor:default}' +
    '.pnx-late{color:#d63031;font-weight:800}.pnx-due{color:#A65F00;font-weight:800}.pnx-n{display:inline-block;min-width:22px;text-align:center;background:#d63031;color:#fff;border-radius:999px;font-size:13px;padding:1px 7px;margin-left:6px}';
  var dm = function (s) { var p = String(s).split(/[-\s]/); return +p[2] + '/' + +p[1]; };
  function post(EP, o) { return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }).then(function (r) { return r.json(); }); }
  /* nhãn nhỏ trên thẻ lớp đã kết khoá (Văn phòng / Dashboard): hạn phiếu, GV đã xong + nút Xác nhận, hoặc đã xác nhận */
  /* báo Boo (office/boo.js) các phiếu cô chưa bấm hoàn thành */
  function baoBoo(due) {
    var now = new Date(); now.setHours(0, 0, 0, 0);
    document.dispatchEvent(new CustomEvent('pk:pnx', { detail: due.map(function (x) { var p = x.han.split('-'); return { lop: x.lop, gv: x.gv, left: Math.round((new Date(+p[0], p[1] - 1, +p[2]) - now) / 864e5) }; }) }));
  }
  var D = null, tags = [], reload = null;
  function fill(t) {
    var c = t.c; t.el.textContent = ''; if (!D) return;
    var w = D.wait.filter(function (x) { return x.lop === c.lop; })[0], d = D.due.filter(function (x) { return x.lop === c.lop; })[0];
    var st = function (col, txt) { t.el.style.color = col; t.el.append(txt); };
    if (w) {
      st('#00a884', '✅ ' + (c.gv || 'GV') + ' xong ' + dm(w.done) + (w.ok === 'Đúng hạn' ? '' : ' (trễ)') + ' ');
      var b = el('button', { class: 'pnx-ok', type: 'button', style: 'font-size:12px;padding:2px 10px' }, ['✔ Xác nhận']);
      b.onclick = function () { b.disabled = true; post(D.EP, { type: 'pnx_confirm', gv: D.u, pw: D.p, lop: w.lop, teacher: w.gv }).then(function (r) { if (!r.ok) throw r; reload && reload(); }).catch(function () { b.disabled = false; }); };
      t.el.append(b);
    } else if (d) {
      var p = d.han.split('-'), now = new Date(); now.setHours(0, 0, 0, 0);
      var left = Math.round((new Date(+p[0], p[1] - 1, +p[2]) - now) / 864e5);
      st(left < 0 ? '#d63031' : '#A65F00', '📝 Phiếu NX hạn ' + dm(d.han) + ' · ' + (left < 0 ? 'trễ ' + -left + ' ngày' : left === 0 ? 'hôm nay' : 'còn ' + left + ' ngày'));
    } else st('#00a884', '✅ Phiếu NX đã xác nhận');
  }
  window.PKPnxTag = function (c) {
    var t = { c: c, el: el('div', { style: 'flex-basis:100%;font-size:12px;font-weight:800;margin-top:4px;display:flex;flex-wrap:wrap;gap:6px;align-items:center' }) };
    tags.push(t); fill(t); return t.el;
  };
  window.PKPnx = function (EP, u, p) {
    if (!document.getElementById('pnx-css')) { var st = el('style', { id: 'pnx-css' }); st.textContent = css; document.head.append(st); }
    var box = el('section', { class: 'pnx-box', 'aria-live': 'polite' }, [el('h3', {}, ['🔔 Phiếu nhận xét']), el('small', {}, ['Đang tải…'])]);
    function load() {
      post(EP, { type: 'pnx_list', gv: u, pw: p }).then(function (j) {
        box.textContent = '';
        if (j.ok) { D = { wait: j.wait, due: j.due, EP: EP, u: u, p: p }; tags = tags.filter(function (t) { return t.el.isConnected || !D; }); tags.forEach(fill); baoBoo(j.due); }
        if (!j.ok) { box.hidden = true; return; }
        var h = el('h3', {}, ['🔔 Phiếu nhận xét chờ xác nhận', j.wait.length ? el('span', { class: 'pnx-n' }, [j.wait.length]) : '']);
        box.append(h);
        if (j.wait.length) box.append(el('ul', {}, j.wait.map(function (x) {
          var b = el('button', { class: 'pnx-ok', type: 'button' }, ['✔ Xác nhận']);
          b.onclick = function () {
            b.disabled = true; b.textContent = 'Đang ghi…';
            post(EP, { type: 'pnx_confirm', gv: u, pw: p, lop: x.lop, teacher: x.gv }).then(function (r) { if (!r.ok) throw r; load(); })
              .catch(function () { b.disabled = false; b.textContent = '✔ Xác nhận'; });
          };
          return el('li', {}, [el('span', {}, [el('b', {}, [x.lop]), ' · ' + x.gv + ' báo hoàn thành ' + dm(x.done) + ' ',
            el('small', { class: x.ok === 'Đúng hạn' ? '' : 'pnx-late' }, ['(hạn ' + dm(x.han) + ' · ' + x.ok + ')'])]), b]);
        })));
        else box.append(el('small', {}, ['Không có phiếu nào chờ xác nhận.']));
        if (j.due.length) {
          box.append(el('h3', { style: 'margin-top:10px' }, ['⏳ Lớp kết khoá, cô chưa báo hoàn thành']));
          box.append(el('ul', {}, j.due.sort(function (a, b) { return a.han.localeCompare(b.han); }).map(function (x) {
            return el('li', {}, [el('span', {}, [el('b', {}, [x.lop]), ' · ' + x.gv + ' · buổi cuối ' + dm(x.last) + ' ',
              el('small', { class: x.late ? 'pnx-late' : 'pnx-due' }, [x.late ? 'đã trễ hạn ' + dm(x.han) : 'hạn ' + dm(x.han)])])]);
          })));
        }
        if (j.sheet) box.append(el('p', { style: 'margin:8px 0 0' }, [el('a', { href: j.sheet, target: '_blank', rel: 'noopener' }, ['📊 Mở file BÁO CÁO GIÁO VIÊN 2027'])]));
      }).catch(function () { box.hidden = true; });
    }
    reload = load; load();
    return box;
  };
})();
