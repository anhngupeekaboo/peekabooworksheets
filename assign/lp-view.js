/* Trang lesson plan của từng cấp độ: sắp lại trang lúc mở, file gốc của trang giữ nguyên
   (tools/lp_lock.py, giaovien/pnx/bai.js, kids/_src/lpweb*.py vẫn đọc và ghi bảng như cũ).
   1. Ba thẻ: Lesson plan, Course outline, Teaching aids.
   2. Teaching aids (poster, slide, video mẫu, script, YouTube) gom thành một bảng ở thẻ riêng.
   3. Course outline: mỗi Day một dòng (SB, WB, Vocab topic, Grammar, Exam part, WS), đọc từ chính bảng lesson plan;
      nút "In Course outline" in ra A4 qua window.print() nên vẫn hỏi mật khẩu in và có logo chìm (assign/print-lock.js).
   4. Ô nội dung canh trái; ô tiêu đề và cột ngoài cùng bên trái canh giữa.
   Nạp ở <head>, ngay sau assign/gate.js, không defer: bảng được sắp xong trước khi assign/in-script.js gắn nút "In script". */
(function () {
  'use strict';
  if (window.PKLpView) return; window.PKLpView = 1;
  var D = document, R = D.documentElement, ROOT = ((D.currentScript && D.currentScript.src) || '').replace(/assign\/lp-view\.js.*$/, '');
  if (R.hasAttribute('data-lpk')) return;   /* trang còn khoá: assign/lpk.js mở xong mới nạp lại file này */

  var CSS =
    'html.lpv-wait main.frame{visibility:hidden}' +
    /* canh lề */
    '.lp td{text-align:left;vertical-align:top}' +
    '.lp th,.lp td.h1,.lp td.h2,.lp td.unit{text-align:center;vertical-align:middle}' +
    '.lp td.day,.lp td.ak,.lp td.od,.lp td.btn1{text-align:center;vertical-align:middle}' +
    /* ba thẻ */
    '.lpv-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:2px 2px 12px}' +
    '.lpv-tabs button{font:800 16px/1.2 Nunito,system-ui,sans-serif;min-height:46px;padding:8px 22px;border-radius:999px;border:2px solid #33479C;background:#fff;color:#33479C;cursor:pointer}' +
    '.lpv-tabs button.on{background:#33479C;color:#fff}.lpv-tabs button:focus-visible,.lpv-pb:focus-visible,td.od button:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.lpv-off{display:none!important}' +
    /* bảng Teaching aids */
    '.lpv-a table{min-width:760px}' +
    '.lpv-a td.h1{font-size:16pt}.lpv-a .h1 div{justify-content:center;padding:8px 16px}.lpv-a .h1 .t{padding-right:0}.lpv-a .h1 .t small{font-size:11.5pt}' +
    '.lp td.ak{font-weight:700;background:#fff6cf;color:#33479C;width:128px;word-break:normal}td.ak small{display:block;font-weight:400;font-size:11pt;color:#22264A;margin-top:2px}td.ak .pk-ib{display:block;margin:8px auto 0}' +
    'td.am{width:30%}td.am a.vd{margin:2px 10px 6px 0}td.am .st{margin:0 0 2px}td.am img{max-width:220px;height:auto;display:block;border:2px solid #FFDF5A;border-radius:10px;margin:0 0 4px}' +
    '.lpv-s{display:flex;flex-wrap:wrap;align-items:flex-start;gap:4px 10px;margin:0 0 8px}.lpv-s:last-child{margin-bottom:0}.lpv-s details{flex:1 1 230px;min-width:0;order:1}.lpv-s summary{cursor:pointer;font-size:12pt;font-weight:700;color:#b85c00;padding:8px 0}' +
    '.lpv-a td.no,.lpv-o td.no{color:#8a8fa3}td.ay{width:24%}' +
    '.lpv-s .pk-ib{order:2;flex:none;margin:0}.lpv-s a.vd{order:3;flex:none;margin:7px 0 0}.lpv-s a.full{order:1;flex:1 1 230px;margin:7px 0 0}' +
    '.lpv-y summary{cursor:pointer;font-size:12pt;font-weight:700;color:#b3261e;padding:7px 0}.lpv-y div{margin:2px 0 10px}.lpv-y b{display:block;color:#33479C;font-size:12pt}.lpv-y a{display:block;margin:3px 0;font-size:12.5pt}' +
    /* bảng Course outline */
    '.lpv-o{min-width:900px}.lpv-o td{word-break:normal;overflow-wrap:break-word;padding:6px 8px}.lpv-o td:not(.h1){font-size:13pt;line-height:1.25}' +
    '.lp td.od{font-weight:700;background:#fff6cf;color:#33479C;padding:2px;word-break:normal}' +
    'td.od button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;width:100%;min-height:36px;padding:2px;text-decoration:underline dotted;text-underline-offset:3px}' +
    '.lpv-o td.h1{padding:0}.lpv-o .h1 div{position:relative}.lpv-o .h1 .t{padding:0 150px 0 70px}' +
    '.lpv-pb{position:absolute;right:12px;top:50%;transform:translateY(-50%);font:800 14px/1 Nunito,system-ui,sans-serif;border:0;border-radius:99px;background:#FFDF5A;color:#33479C;padding:9px 14px;min-height:36px;cursor:pointer}' +
    '.lpv-o b.pg{color:#33479C}.lpv-o small{display:block;font-size:11pt;color:#4a4f66}.lpv-o td.tp{font-weight:700}.lpv-o td.pt{white-space:nowrap}.lpv-o td.ws a{font-weight:700}.lpv-o td.ws .tst{margin:4px 0 0}' +
    '.lpv-o .bk{display:block;font-weight:400;font-size:11.5pt;color:#33479C;margin-top:2px}' +
    '.lpv-hit{box-shadow:inset 0 0 0 4px #C23B4E}' +
    /* in Course outline: A4, chỉ in bảng outline; mật khẩu in và logo chìm do assign/print-lock.js lo */
    '.lpv-pr{display:none}@page{size:A4;margin:12mm}' +
    '@media print{html.lpv-prn:not(.pk-lock) body{display:block!important}html.lpv-prn body::before{content:none!important}html.lpv-prn,html.lpv-prn body{background:#fff!important;margin:0!important;padding:0!important}' +
    'html.lpv-prn body>:not(.lpv-pr){display:none!important}html.lpv-prn body>.lpv-pr{display:block!important;font:9.5pt/1.22 "Times New Roman",Times,serif;color:#111;text-align:left}' +
    '.lpv-pr .dau{display:flex;align-items:center;gap:10px;border-bottom:2.5px solid #FFD204;padding-bottom:5px;margin-bottom:6px}.lpv-pr .dau img{height:36px}.lpv-pr .dau b{display:block;font:800 13pt/1.2 Nunito,Arial,sans-serif;color:#33479C}.lpv-pr .dau span{display:block;font:8.5pt/1.3 Nunito,Arial,sans-serif;color:#555}' +
    '.lpv-pr table{width:100%;min-width:0;border-collapse:collapse}.lpv-pr td,.lpv-pr th{border:.6pt solid #778;padding:2pt 4pt;vertical-align:top;text-align:left;word-break:normal;overflow-wrap:break-word;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
    '.lpv-pr .lpv-o td:not(.h1),.lpv-pr th{font-size:9.5pt;line-height:1.22}.lpv-pr th,.lpv-pr td.h2,.lpv-pr td.unit{text-align:center;padding:2.5pt 4pt}.lpv-pr td.unit .bkp{font-size:8.5pt;margin:0}' +
    '.lpv-pr td.od{text-align:center;vertical-align:middle;font-weight:700;background:#fff6cf;color:#33479C;padding:2pt}.lpv-pr small,.lpv-pr .bk{font-size:8pt}.lpv-pr .lpv-o small{font-size:8pt}.lpv-pr .lpv-o .bk{font-size:8pt;margin:0}' +
    '.lpv-pr tr{break-inside:avoid}.lpv-pr a{color:#33479C;text-decoration:none}.lpv-pr .tst{font-size:7.5pt;padding:1pt 6pt;margin:2pt 0 0}}' +
    /* điện thoại: Teaching aids xếp dọc từng phần; Course outline kéo ngang, cột Day đứng yên */
    '@media (max-width:640px){' +
    '.lpv-tabs{gap:6px}.lpv-tabs button{flex:1 1 0;padding:6px 6px;font-size:14px}' +
    '.lpv-a table{min-width:0}.lpv-a table,.lpv-a tbody,.lpv-a tr,.lpv-a td{display:block;width:auto}.lpv-a tr.lpv-th{display:none}' +
    '.lpv-a td{border-width:0 0 1px}.lpv-a td.h1{font-size:14pt}' +
    '.lp td.ak{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 12px;width:auto;padding:8px 10px}td.ak small{margin:0}td.ak .pk-ib{margin:0}' +
    'td.am,td.ay{width:auto}.lpv-a td.as.no{display:none}.lpv-a td.am:not(:last-child){border-bottom-width:0;padding-bottom:0}' +
    '.lpv-o{min-width:760px}.lpv-o td,.lpv-o th{padding:5px 6px}.lpv-o td:not(.h1){font-size:11.5pt}.lpv-o small{font-size:10pt}.lpv-o .bk{font-size:10.5pt}' +
    '.lpv-o td.od{position:sticky;left:0;z-index:1;box-shadow:1px 0 0 #9aa}.lpv-o col:first-child{width:46px!important}' +
    '.lpv-o td.h1{font-size:14pt}.lpv-o .h1 div{gap:10px;padding:8px 10px;flex-wrap:wrap}.lpv-o .h1 img.lg{height:44px}.lpv-o .h1 .t{padding:0;text-align:left}.lpv-o .h1 .t small{font-size:10pt}.lpv-pb{position:static;transform:none}' +
    '}';
  var st = D.createElement('style'); st.id = 'lpv-css'; st.textContent = CSS; (D.head || R).appendChild(st);
  R.classList.add('lpv-wait');
  function show() { R.classList.remove('lpv-wait'); }
  setTimeout(show, 3000);

  function $(s, c) { return (c || D).querySelector(s); }
  function $$(s, c) { return [].slice.call((c || D).querySelectorAll(s)); }
  function el(tag, cls, text) { var e = D.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function tx(n) { return n ? n.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function has(n, c) { return !!n && n.nodeType === 1 && n.classList.contains(c); }
  function one(tr, c) { return tr.cells.length === 1 && has(tr.cells[0], c); }
  /* chữ trong một dãy node, mỗi <br> hoặc khối là một dòng */
  function lines(nodes) {
    var out = [''];
    (function add(list) {
      [].forEach.call(list, function (n) {
        if (n.nodeType === 3) out[out.length - 1] += n.nodeValue;
        else if (n.nodeType === 1) {
          if (n.nodeName === 'BR') { out.push(''); return; }
          var blk = /^(DIV|P|LI|OL|UL)$/.test(n.nodeName);
          if (blk) out.push(''); add(n.childNodes); if (blk) out.push('');
        }
      });
    })(nodes);
    return out.map(function (s) { return s.replace(/\s+/g, ' ').trim(); }).filter(Boolean);
  }
  /* ô của bảng theo hàng, cột thật (tính cả rowspan, colspan) */
  function grid(T) {
    var G = [], rows = T.rows;
    for (var r = 0; r < rows.length; r++) {
      G[r] = G[r] || [];
      for (var i = 0, c = 0; i < rows[r].cells.length; i++) {
        while (G[r][c]) c++;
        var k = rows[r].cells[i], cs = k.colSpan || 1, rs = k.rowSpan || 1;
        for (var a = 0; a < rs; a++) { G[r + a] = G[r + a] || []; for (var b = 0; b < cs; b++) G[r + a][c + b] = k; }
        c += cs;
      }
    }
    return G;
  }
  function headRow(T) { return [].filter.call(T.rows, function (r) { return r.cells.length > 1 && r.cells[0].nodeName === 'TH'; })[0]; }
  /* tên unit ở hàng tiêu đề unit: bỏ dòng trang sách và nút in */
  function unitName(td) { var c = td.cloneNode(true); $$('.bkp, button', c).forEach(function (x) { x.remove(); }); return tx(c); }
  function dayOf(tr) { return tx(tr.cells[0]).replace(/^DAY\s*/i, ''); }
  function nums(s) { var m = String(s).match(/(\d+)(?:\s*[-–]\s*(\d+))?/); return m ? [+m[1], +(m[2] || m[1])] : null; }

  /* ---------- 1. Teaching aids ---------- */
  var TYPE_A = false;   /* bảng 5 cột có cột PRESENTATION (Kids đến Flyers B); còn lại: bảng 4 cột, video mẫu nằm cuối trang */

  /* một script: <details> có chữ "Script" ở summary để assign/in-script.js gắn nút In script */
  function script(title, list, ten, old, unit) {
    var box = el('div', 'lpv-s'), d = el('details'), n = list.querySelectorAll ? list.querySelectorAll('li').length : 0;
    d.setAttribute('data-ten', ten || title);
    d.appendChild(el('summary', '', '📄 Script' + (title ? ' · ' + title : '') + (n ? ' (' + n + ' ' + (unit || 'lines') + ')' : ''))); d.appendChild(list);
    box.appendChild(d); if (old) box.appendChild(old);   /* nút In script đã gắn từ trước (nếu in-script.js chạy trước) */
    return box;
  }
  /* ô PRESENTATION của một unit → link chung (poster, slide, video) + từng script kèm video của phần đó */
  function parsePres(cell) {
    var media = [], secs = [], cur = null, kids = [].slice.call(cell.childNodes);
    kids.forEach(function (n, i) {
      if (n.nodeType !== 1) return;
      if (n.matches('b.st')) { cur = { t: tx(n), vid: [] }; secs.push(cur); return; }
      if (n.matches('a.vd')) {
        var j = i + 1; while (kids[j] && kids[j].nodeType === 3 && !kids[j].nodeValue.trim()) j++;
        if (cur && !has(n, 'sld') && kids[j] && kids[j].nodeName === 'BR') cur.vid.push(n); else media.push(n);
        return;
      }
      if (n.nodeName === 'DIV' && $('a.vd', n)) { $$('a.vd', n).forEach(function (a) { media.push(a); }); return; }
      if (!cur) return;
      if (n.matches('ol')) cur.ol = n; else if (n.matches('template')) cur.tpl = n; else if (n.matches('a.full')) cur.full = n; else if (n.matches('button')) cur.btn = n;
    });
    media.sort(function (a, b) { return has(b, 'sld') - has(a, 'sld'); });
    return { media: media, secs: secs };
  }
  /* các khung YouTube của một unit: Day có cùng danh sách thì gộp một dòng */
  function youtube(yts) {
    var by = [], all = {}, d = el('details', 'lpv-y');
    yts.forEach(function (o) {
      var a = $$('a', o.y), key = a.map(function (x) { return x.getAttribute('href'); }).join('|');
      a.forEach(function (x) { all[x.getAttribute('href')] = 1; });
      var g = by.filter(function (x) { return x.key === key; })[0];
      if (g) g.days.push(o.day); else by.push({ key: key, days: [o.day], a: a });
    });
    d.appendChild(el('summary', '', '🎵 YouTube (' + Object.keys(all).length + ')'));
    by.forEach(function (g) { var b = el('div'); b.appendChild(el('b', '', 'Day ' + g.days.join(', '))); g.a.forEach(function (x) { b.appendChild(x); }); d.appendChild(b); });
    yts.forEach(function (o) { o.y.remove(); });
    return d;
  }

  function aidsA(T, rows, hr, pc) {
    var G = grid(T), units = [], cur = null, groups = [], last = null;
    rows.forEach(function (tr, r) {
      if (one(tr, 'unit')) { cur = { u: tr.cells[0], rs: [] }; units.push(cur); }
      else if (has(tr.cells[0], 'day')) { if (!cur) { cur = { u: null, rs: [] }; units.push(cur); } cur.rs.push(r); }
    });
    units.forEach(function (u) {
      if (!u.rs.length) return;
      var cells = [], yts = [];
      u.rs.forEach(function (r) {
        var c = G[r][pc]; if (c && c.colSpan === 1 && cells.indexOf(c) < 0) cells.push(c);
        $$('.yt', rows[r]).forEach(function (y) { yts.push({ y: y, day: dayOf(rows[r]) }); });
      });
      var name = u.u ? unitName(u.u) : '', m = name.match(/^(.*?)\s*·\s*DAY\s*(\d+)\s*[-–]\s*(\d+)\s*$/i),
        a = m ? +m[2] : nums(dayOf(rows[u.rs[0]]))[0], b = m ? +m[3] : nums(dayOf(rows[u.rs[u.rs.length - 1]]))[1];
      var P = cells.map(parsePres), sig = cells.map(function (c) { return $$('a.vd', c).map(function (x) { return x.getAttribute('href'); }).join('|') + '#' + $$('b.st', c).map(tx).join('|'); }).join('||');
      var any = P.some(function (p) { return p.media.length || p.secs.length; }), allBtn = u.u && $('button', u.u);
      if (last && any && !yts.length && !last.yts.length && sig === last.sig) { last.to = b; last.names.push(m ? m[1] : name); if (allBtn) allBtn.remove(); return; }   /* cùng một bộ với unit trước (A1, A2…): không lặp lại */
      if (!any && !yts.length) return;
      last = { sig: sig, names: [m ? m[1] : name], from: a, to: b, P: P, yts: yts, btn: allBtn };
      groups.push(last);
    });
    /* bỏ cột PRESENTATION khỏi bảng lesson plan */
    var gone = [];
    rows.forEach(function (tr, r) { var c = G[r][pc]; if (c && c.colSpan === 1 && gone.indexOf(c) < 0) gone.push(c); });
    var out = groups.map(function (g) {
      var media = [], secs = [], code = null;
      g.P.forEach(function (p) { media = media.concat(p.media); secs = secs.concat(p.secs); });
      secs.forEach(function (s, i) { var k = (s.t.match(/^([A-C]\d)\s*·\s*/) || [])[1] || ''; code = i ? (code === k ? code : '') : k; });
      var label = code || (g.names.length > 1 ? g.names[0] + ' → ' + g.names[g.names.length - 1] : g.names[0]) || 'DAY ' + g.from + ' – ' + g.to,
        byPart = secs.some(function (s) { return s.vid.length; }), yt = g.yts.length ? youtube(g.yts) : null, rs = [];
      function box(s, t) {
        var ten = (s.tpl && s.tpl.getAttribute('data-ten')) || s.t, unit = (tx(s.full).match(/\(\d+\s+(\w+)\)/) || [])[1],
          list = s.tpl && s.tpl.content && s.tpl.content.firstElementChild ? s.tpl.content.cloneNode(true) : s.ol, b;
        if (list) return script(t, list, ten, s.btn, unit);
        b = el('div', 'lpv-s'); if (s.full) b.appendChild(s.full); return b;
      }
      if (byPart) {   /* Movers trở lên: mỗi phần thi một dòng (tên phần, video, slide | script), giống bảng của GRF, KET, PET */
        var deck = media.filter(function (a) { return has(a, 'sld'); })[0], rest = media.filter(function (a) { return !has(a, 'sld'); });
        secs.forEach(function (s) {
          var am = el('td', 'am'), as = el('td', 'as');
          am.appendChild(el('b', 'st', code ? s.t.replace(/^[A-C]\d\s*·\s*/, '') : s.t));
          s.vid.forEach(function (v) { am.appendChild(v); });
          if (deck) am.appendChild(deck.cloneNode(true));
          as.appendChild(box(s, ''));
          rs.push([am, as, null]);
        });
        if (rest.length) { var am = el('td', 'am'); am.appendChild(el('b', 'st', 'All parts')); rest.forEach(function (a) { am.appendChild(a); }); rs.push([am, null, null]); }
        if (yt) rs[0][2] = yt;
      } else {        /* Kids đến Starters: mỗi chủ đề một dòng */
        var am = el('td', 'am'), as = el('td', 'as');
        media.forEach(function (a) { am.appendChild(a); });
        secs.forEach(function (s) { as.appendChild(box(s, s.t)); });
        rs.push([am, as, yt]);
      }
      return { label: label, sub: label.indexOf('DAY ') === 0 ? '' : 'DAY ' + g.from + ' – ' + g.to, btn: g.btn, rows: rs };
    });
    gone.forEach(function (c) { c.remove(); });
    [].forEach.call(T.rows, function (tr) { [].forEach.call(tr.cells, function (c) { if (c.colSpan === hr.cells.length + 1) c.colSpan = hr.cells.length; }); });
    var cg = $('colgroup', T); if (cg && cg.children.length === 5) { cg.children[pc].remove(); ['80px', '40%', '26%', '34%'].forEach(function (w, i) { cg.children[i].style.width = w; }); }
    return out;
  }

  function aidsB(T) {
    var sp = $('td#speaking', T); if (!sp) return [];
    var head = sp.parentNode, list = [], n = head.nextElementSibling, groups = [], cur = null;
    while (n && !one(n, 'h1') && !one(n, 'h2')) { list.push(n); n = n.nextElementSibling; }
    if (!list.some(function (r) { return has(r.cells[0], 'day'); })) return [];   /* chưa có video mẫu: để nguyên dòng báo ở cuối trang */
    list.forEach(function (tr) {
      var c0 = tr.cells[0];
      if (one(tr, 'unit')) { cur = { key: '', btn: $('button', c0), rows: [] }; groups.push(cur); }
      else if (has(c0, 'day')) {
        if (!cur) { cur = { key: '', rows: [] }; groups.push(cur); }
        var key = tx(c0), am = tr.cells[1], as = tr.cells[2], d = as && $('details', as), old = d && d.previousElementSibling;
        cur.key = cur.key || key;
        if (am) am.className = 'am';
        if (as) {
          as.removeAttribute('colspan'); as.className = 'as';
          if (d) {
            if (!d.getAttribute('data-ten')) d.setAttribute('data-ten', [key, tx($('b.st', am))].filter(Boolean).join(' · '));
            var box = el('div', 'lpv-s'); as.insertBefore(box, d); box.appendChild(d); if (old && old.nodeName === 'BUTTON') box.appendChild(old);
          }
        }
        cur.rows.push([am, as, null]);
      }
      tr.remove();
    });
    head.remove();
    /* GRF Starters: ảnh slide và tên chủ đề ở đầu từng phần A1, A2… chuyển vào đúng dòng video của nó */
    $$('.pv', T).forEach(function (pv) {
      [].forEach.call(pv.children, function (it) {
        var a = $('a[href^="#v"]', it), tr = a && D.getElementById(a.getAttribute('href').slice(1)), img = $('a img', it), b = $('b', it);
        var row = null; groups.forEach(function (g) { g.rows.forEach(function (x) { if (tr && x[0] && x[0].parentNode === tr) row = x; }); });
        if (!row) return;
        var st = $('b.st', row[0]); if (b && st) st.textContent = tx(b);
        if (img) row[0].insertBefore(img.parentNode, row[0].firstChild);
      });
      var tr = pv.closest('tr'); if (tr) tr.remove();
    });
    /* cùng một phần (A1, A2…) nằm rải rác thì gom lại, giữ thứ tự xuất hiện */
    var by = [], canMerge = !groups.some(function (g) { return g.btn; });
    groups.forEach(function (g) {
      if (!g.rows.length) return;
      var o = canMerge && by.filter(function (x) { return x.key === g.key; })[0];
      if (o) o.rows = o.rows.concat(g.rows); else by.push(g);
    });
    return by.map(function (g) {
      var h = D.getElementById(g.key.split('.')[0].toLowerCase()), m = h && has(h, 'h2') && tx(h).match(/DAY\s*\d+\s*[-–]\s*\d+/i);
      return { label: g.key, sub: m ? m[0].replace(/\s*[-–]\s*/, ' – ') : '', btn: g.btn, rows: g.rows };
    });
  }

  function buildAids(T) {
    var rows = [].slice.call(T.rows), hr = headRow(T), pc = -1;
    if (hr) [].forEach.call(hr.cells, function (c, i) { if (/PRESENTATION/i.test(tx(c))) pc = i; });
    TYPE_A = pc >= 0;
    var groups = TYPE_A ? aidsA(T, rows, hr, pc) : aidsB(T);
    if (!groups.length) return null;
    var yt = groups.some(function (g) { return g.rows.some(function (r) { return r[2]; }); }), nc = yt ? 4 : 3;
    var kinds = []; [['Poster', /Poster/], ['Slide', /Slide/], ['Video', /Video|▶/]].forEach(function (k) { if (groups.some(function (g) { return g.rows.some(function (r) { return r[0] && k[1].test(r[0].textContent); }); })) kinds.push(k[0]); });
    var box = el('div', 'lp lpv-a lpv-off'), tb = el('table'), tr = tb.insertRow(), h = el('td', 'h1'), dv = el('div'), t = el('span', 't', 'TEACHING AIDS');
    box.id = 'lpv-aids'; h.colSpan = nc; t.appendChild(el('small', '', kinds.concat(['Script'], yt ? ['YouTube'] : []).join(' · ')));
    dv.appendChild(t); h.appendChild(dv); tr.appendChild(h);
    tr = tb.insertRow(); tr.className = 'lpv-th';
    ['UNIT', (kinds.length ? kinds : ['Video']).join(' · ').toUpperCase(), 'SCRIPT'].concat(yt ? ['YOUTUBE'] : []).forEach(function (s) { tr.appendChild(el('th', '', s)); });
    groups.forEach(function (g) {
      /* hàng đánh dấu ẩn: in-script.js coi là đầu một bộ và gắn nút "In cả bộ" vào đây, post() chuyển nút sang ô tên bộ */
      var mk = tb.insertRow(), mu = el('td', 'unit'); mk.className = 'lpv-m lpv-off'; mk.appendChild(mu);
      var ak = el('td', 'ak', g.label); if (g.sub) ak.appendChild(el('small', '', g.sub)); ak.rowSpan = g.rows.length; if (g.btn) ak.appendChild(g.btn);
      mk._ak = ak;
      g.rows.forEach(function (r, i) {
        var row = tb.insertRow(); if (!i) row.appendChild(ak);
        row.appendChild(r[0] || el('td', 'am'));
        if (r[1] || !r[0]) row.appendChild(r[1] || el('td', 'as no', '—')); else r[0].colSpan = 2;   /* dòng chỉ có link chung (video cả bộ): trải hết hai cột */
        if (yt && !i) { var y = el('td', 'ay'); y.rowSpan = g.rows.length; if (r[2]) y.appendChild(r[2]); else { y.textContent = '—'; y.className = 'ay no'; } row.appendChild(y); }
      });
    });
    box.appendChild(tb);
    return box;
  }
  /* sau khi in-script.js gắn nút: đưa nút "In cả bộ" sang ô tên bộ, bỏ hàng đánh dấu */
  function post(final) {
    $$('tr.lpv-m').forEach(function (mk) {
      var b = $('button', mk); if (b && mk._ak) mk._ak.appendChild(b);
      if (b || final) mk.remove();
    });
  }

  /* ---------- 3. Course outline ---------- */
  /* dòng trang sách của unit: "Unit 7: SB P56–61 · WB P56–61 · Fluency Time! 3: SB, WB P62–63 · TB P80–87" hoặc "Day 1–2: P5–13 · …" */
  function parseBook(text, u) {
    String(text || '').replace(/^📖\s*/, '').split(/\s+·\s+/).forEach(function (s) {
      s = s.trim(); if (!s) return;
      var d = s.match(/^Day\s*(\d+(?:\s*[-–]\s*\d+)?)\s*:\s*(.+)$/i);
      if (d) { u.per[d[1].replace(/\s*[-–]\s*/, '-')] = d[2]; return; }
      if (/^(TB\b|Test\s*:)/i.test(s)) return;   /* Teacher's Book, bài test: không thuộc SB, WB */
      var k = s.match(/^Unit\s*(\d+)\s*:\s*/i); if (k) { u.num = u.num || k[1]; s = s.slice(k[0].length); }
      var sb = /\bSB\b/.test(s), wb = /\bWB\b/.test(s), t = s.replace(/\b(SB|WB)\b,?\s*/g, '').replace(/\s+/g, ' ').trim();
      if (!t) return;
      if (wb) u.wb.push(t); if (sb || !wb) u.sb.push(t);
    });
    return u;
  }
  /* các dòng của một ô; ô .pre xuống dòng theo ký tự xuống dòng */
  function cellLines(c) {
    if (!c) return [];
    return has(c, 'pre') ? c.textContent.split(/\n/).map(function (s) { return s.replace(/\s+/g, ' ').trim(); }).filter(Boolean) : lines(c.childNodes);
  }
  /* tỉ lệ chữ viết hoa trong một dòng (tên điểm ngữ pháp ở KET, PET… viết hoa) */
  function caps(s) {
    var n = 0, u = 0;
    for (var i = 0; i < s.length; i++) { var ch = s.charAt(i), hi = ch.toUpperCase(); if (ch.toLowerCase() !== hi) { n++; if (ch === hi) u++; } }
    return n ? u / n : 0;
  }
  /* phần thi nhắc trong một câu: "Movers Reading Part 2 – …", "R&W Part 7 P8" → Reading Part 2, R&W Part 7 */
  var PART = /\b(R\s*&\s*W|Reading\s*(?:&|and)\s*Writing|Reading|Writing|Listening|Speaking)\s*Part\s*(\d+)/gi;
  function parts(s, into) {
    String(s || '').replace(PART, function (m, k, n) {
      k = /^R\s*&/i.test(k) || (/writing/i.test(k) && /reading/i.test(k)) ? 'R&W' : k.charAt(0).toUpperCase() + k.slice(1).toLowerCase();
      var v = k + ' Part ' + n; if (into.indexOf(v) < 0) into.push(v); return m;
    });
    return into;
  }
  function cut(s, n) { return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s; }
  /* ô GRAMMAR · VOCABULARY của KET, PET, GRF…: tên điểm ngữ pháp (dòng viết hoa), phần thi được nhắc tới */
  function gramB(cell) {
    var o = { g: [], parts: [] }, sec = '', buf = [], secs = [], alt = [];
    if (!cell) return o;
    [].forEach.call(cell.childNodes, function (n) {   /* tiêu đề đậm chia ô thành từng mục: Vocabulary, Grammar, Speaking… */
      if (n.nodeType === 1 && n.nodeName === 'B' && /^(Vocabulary|Grammar|Speaking|Writing|Reading|Listening|Pronunciation|Review)\b/i.test(tx(n))) { secs.push({ k: sec, n: buf }); sec = tx(n).toLowerCase(); buf = []; }
      else buf.push(n);
    });
    secs.push({ k: sec, n: buf });
    secs.forEach(function (s) {
      if (s.k && !/^gram/.test(s.k)) return;
      lines(s.n).forEach(function (x, i) {
        if (/^(READING|LISTENING|WRITING|SPEAKING|R\s*&\s*W)[^:]*PART\s*\d/i.test(x)) { parts(x.split(':')[0], o.parts); return; }
        if (/^[a-z][.)]\s/.test(x) || /^(Từ vựng|Ôn trước|Sửa lỗi)/i.test(x)) return;   /* mục con a. b. c., lời dặn */
        var num = /^\d+[.)]\s*/.test(x), h = x.replace(/^\d+[.)]\s*/, '').split(/\s*(?::(?:\s|$)|[✗✘→])\s*/)[0].trim();
        if (h.length < 2) return;
        if (caps(h) >= 0.5 && h.length <= 70) { if (o.g.indexOf(h) < 0) o.g.push(h); }
        else if (num || (s.k && !i)) alt.push(cut(h, 60));   /* trang viết chữ thường: lấy các mục đánh số, hoặc dòng đầu của mục Grammar */
      });
    });
    if (!o.g.length) o.g = alt.slice(0, 3);
    if (o.g.length > 4) { o.g = o.g.slice(0, 4); o.g[3] += ' …'; }
    return o;
  }
  function pages(td, list) {   /* dòng đầu đậm (số trang chính), các dòng sau nhỏ */
    if (!list.length) { td.textContent = '—'; td.classList.add('no'); return td; }
    td.appendChild(el('b', 'pg', list[0])); if (list.length > 1) td.appendChild(el('small', '', list.slice(1).join(' · ')));
    return td;
  }
  function text(td, title, list, book) {   /* tên bài đậm + các dòng + trang sách */
    if (!title && !list.length && !book) { td.textContent = '—'; td.classList.add('no'); return td; }
    if (title) td.appendChild(el('b', 'pg', title));
    list.forEach(function (s, i) { if (i || title) td.appendChild(el('br')); td.appendChild(D.createTextNode(s)); });
    if (book) td.appendChild(el('span', 'bk', '📖 ' + book));
    return td;
  }

  /* in Course outline ra A4: đi qua window.print() nên assign/print-lock.js vẫn hỏi mật khẩu in và đặt logo chìm */
  function printOutline(O, name) {
    var m = el('div', 'lpv-pr'), head = el('div', 'dau'), img = new Image(), o = el('div'), tb = O.cloneNode(true);
    img.alt = ''; img.src = ROOT + 'superkids/assets/logo.png';
    o.appendChild(el('b', '', name + ' · Course outline')); o.appendChild(el('span', '', 'Peekaboo English Center · Hotline 0888 545 159')); o.appendChild(el('span', '', 'SB: Student’s Book · WB: Workbook · WS: Online worksheets'));
    head.appendChild(img); head.appendChild(o); m.appendChild(head);
    tb.deleteRow(0); tb.removeAttribute('id');
    $$('td.od button', tb).forEach(function (b) { b.parentNode.textContent = b.textContent; });
    m.appendChild(tb); D.body.appendChild(m); R.classList.add('lpv-prn');
    window.addEventListener('afterprint', function () { m.remove(); R.classList.remove('lpv-prn'); }, { once: true });
    var go = function () { window.print(); };
    if (img.complete) go(); else img.onload = img.onerror = go;
  }

  function buildOutline(T, go) {
    var G = grid(T), rows = [].slice.call(T.rows), hr = headRow(T); if (!hr) return null;
    var nc = hr.cells.length, gc = -1, O = el('table', 'lpv-o' + (TYPE_A ? ' lpv-oa' : '')), on = true, unit = null, count = 0,
      uSb = null, uWb = null, lastG = null, lastGd = null, lastW = null, lastWs = null;
    [].forEach.call(hr.cells, function (c, i) { if (gc < 0 && /GRAMMAR/i.test(tx(c))) gc = i; });
    var cols = ['DAY', 'SB', 'WB'].concat(TYPE_A ? ['VOCAB TOPIC'] : [], ['GRAMMAR', 'EXAM PART', 'WS']), N = cols.length;
    var name = tx($('.hero h1')) || D.title.split(/\s+[–-]\s+/)[0], lg = $('td.h1 img.lg', T);
    var cg = el('colgroup'); (TYPE_A ? ['64px', '15%', '8%', '21%', '22%', '14%', '12%'] : ['64px', '27%', '13%', '30%', '13%', '11%']).forEach(function (w) { var c = el('col'); c.style.width = w; cg.appendChild(c); }); O.appendChild(cg);
    var tr = O.insertRow(), h = el('td', 'h1'), dv = el('div'), t = el('span', 't', name.toUpperCase() + ' – COURSE OUTLINE'), pb = el('button', 'lpv-pb', 'In Course outline');
    h.colSpan = N; if (lg) dv.appendChild(lg.cloneNode(true));
    t.appendChild(el('small', '', 'SB: Student’s Book · WB: Workbook · WS: Online worksheets')); dv.appendChild(t);
    pb.type = 'button'; pb.onclick = function () { printOutline(O, name); }; dv.appendChild(pb); h.appendChild(dv); tr.appendChild(h);
    tr = O.insertRow(); cols.forEach(function (s) { tr.appendChild(el('th', '', s)); });
    function wide(cls, s, small) { var r = O.insertRow(), c = el('td', cls, s); c.colSpan = N; if (small) c.appendChild(el('span', 'bkp', small)); r.appendChild(c); uSb = uWb = lastG = lastGd = lastW = lastWs = null; }
    function list(td, a) {   /* mỗi ý một dòng */
      if (!a.length) { td.textContent = '—'; td.classList.add('no'); return td; }
      a.forEach(function (s, i) { if (i) td.appendChild(el('br')); td.appendChild(D.createTextNode(s)); });
      return td;
    }
    function links(cell, td) {   /* link trang bài tập của Day (bỏ danh sách từng bài, bỏ file PDF) */
      var n = 0;
      $$('a[href]', cell).forEach(function (a) {
        if (a.closest('ul, ol') || /\.pdf$/i.test(a.getAttribute('href'))) return;
        var s = tx(a).replace(/^📂\s*/, '').replace(/^(Online exercises|Worksheets|Open Day page)\s*/i, '') || 'Open', x = el('a', '', s);
        x.href = a.href; x.target = '_blank'; x.rel = 'noopener';
        if (n++) td.appendChild(el('br')); td.appendChild(x);
      });
      return n;
    }
    rows.forEach(function (row, r) {
      var c0 = row.cells[0]; if (!c0) return;
      if (one(row, 'h1')) return;
      if (one(row, 'h2')) { on = c0.id !== 'formulas' && c0.id !== 'speaking' && /day\s*\d/i.test(tx(c0)); unit = null; if (on) wide('h2', tx(c0)); return; }
      if (!on || c0.nodeName === 'TH') return;
      if (one(row, 'unit')) {
        var nm = unitName(c0); unit = parseBook(tx($('.bkp', c0)), { num: '', sb: [], wb: [], per: {} });
        var perDay = Object.keys(unit.per).length > 0;
        wide('unit', (unit.num && !/^UNIT\s*\d/i.test(nm) ? 'UNIT ' + unit.num + ' · ' : '') + nm, perDay && unit.sb.length ? unit.sb.join(' · ') : '');
        unit.perDay = perDay; return;
      }
      if (!has(c0, 'day')) return;
      var day = dayOf(row), lc = G[r][1], wc = G[r][nc - 1], gcell = gc > 0 ? G[r][gc] : null, o = O.insertRow(), od = el('td', 'od'), bt = el('button', '', day), pt = [], gr;
      if (gcell === lc || gcell === wc) gcell = null;
      bt.type = 'button'; bt.title = 'Open Day ' + day + ' in the lesson plan'; bt.onclick = function () { go(row); };
      od.appendChild(bt); o.appendChild(od); count++;
      if (TYPE_A) {
        var key = day.replace(/\s*[-–]\s*/, '-'), b = lc && lc.firstElementChild;
        if (unit && unit.perDay) { o.appendChild(pages(el('td'), unit.per[key] ? [unit.per[key]] : [])); o.appendChild(pages(el('td'), unit.wb)); }
        else if (uSb) { uSb.rowSpan++; uWb.rowSpan++; }
        else { uSb = pages(el('td'), unit ? unit.sb : []); uWb = pages(el('td'), unit ? unit.wb : []); o.appendChild(uSb); o.appendChild(uWb); }
        o.appendChild(list(el('td', 'tp'), b && b.nodeName === 'B' && tx(b) ? [tx(b)] : []));
        gr = cellLines(gcell).map(function (s) { return s.replace(/^\d+[.)]\s*/, ''); }).filter(function (s) { return s && !/^[–—-]$/.test(s); });
        if (wc && wc !== lc) $$('li', wc).forEach(function (li) { parts(tx(li), pt); });
      } else {
        /* ô bài học: [tên bài] các dòng · 📖 trang sách · ✏️ Homework: … · 📄 Handout: … */
        var seg = { main: [] }, at = 'main', title = '', book = '';
        [].forEach.call(lc ? lc.childNodes : [], function (n) {
          if (has(n, 'wbk')) { at = /Handout/i.test(n.textContent) ? 'hd' : 'hw'; seg[at] = seg[at] || []; return; }
          if (has(n, 'bkp')) { book = parseBook(tx(n), { sb: [], wb: [], per: {} }).sb.join(' · '); return; }
          if (has(n, 'st') && at === 'main' && !title) { title = tx(n); return; }
          seg[at].push(n);
        });
        var L = lines(seg.main), k = -1, info = gramB(gcell); L.forEach(function (s, i) { if (k < 0 && /^📖/.test(s)) k = i; });
        parts(title + ' ' + L.join(' '), pt); if (!pt.length) pt = info.parts;
        gr = info.g;
        if (k >= 0) L = L.slice(k).map(function (s) { return s.replace(/^📖\s*/, ''); }).filter(Boolean);
        var hw = lines(seg.hw || []).map(function (s) { return s.replace(/^WB\s+(?=P\.?\s?\d)/i, ''); }).concat(lines(seg.hd || []).map(function (s, i) { return (i ? '' : 'Handout: ') + s; }));
        if (!title && L.length && L.every(function (s) { return /\bWB\b/.test(s) && !/\bSB\b/.test(s); })) {   /* buổi làm, sửa Workbook trên lớp */
          hw = L.concat(hw.map(function (s, i) { return (i ? '' : 'Homework: ') + s; })); L = [];
        }
        /* gọn cho outline: bỏ dòng ghi chú trong ngoặc, nối các dòng ngắn, giữ tối đa 2 dòng (đủ ý thì bấm số Day xem ở thẻ Lesson plan) */
        var all = L.length; if (L.length > 1) L = L.filter(function (s, i) { return !i || !/^\(.*\)$/.test(s); });
        L = L.reduce(function (a, s) { var z = a.length - 1; if (z >= 0 && a[z].length + s.length <= 44) a[z] += ' · ' + s; else a.push(s); return a; }, []);
        if (L.length > 2) L = L.slice(0, 2);
        L = L.map(function (s) { return cut(s, 76); }); if (L.length && all > 3 && !/…$/.test(L[L.length - 1])) L[L.length - 1] += ' …';
        o.appendChild(text(el('td'), title, L, book)); o.appendChild(text(el('td'), '', hw, ''));
      }
      if (gcell && gcell === lastG && lastGd) lastGd.rowSpan++;   /* một ô Grammar chung cho nhiều Day */
      else { lastGd = list(el('td', 'gr'), gr); o.appendChild(lastGd); lastG = gcell; }
      o.appendChild(list(el('td', 'pt'), pt));
      if (wc && wc === lastW && lastWs) { lastWs.rowSpan++; return; }
      var ws = el('td', 'ws'), n = wc && wc !== lc ? links(wc, ws) : 0;
      if (!n) { var s = wc && wc !== lc ? tx(wc) : ''; ws.textContent = s && s.length < 70 ? s : '—'; if (ws.textContent === '—') ws.classList.add('no'); }
      $$('.tst', lc || row).forEach(function (x) { ws.appendChild(el('b', 'tst', tx(x).replace(/DAY\s*\d+\s*·\s*/i, ''))); });
      o.appendChild(ws); lastW = wc; lastWs = ws;
    });
    if (!count) return null;
    var box = el('div', 'lp lpv-off'); box.id = 'lpv-outline'; box.appendChild(O);
    return box;
  }

  /* ---------- trang ---------- */
  function run() {
    if (run.done) return; run.done = 1;
    var main = $('main.frame'), lp = main && $('.lp', main), T = lp && $('table', lp);
    if (!T || !$('td.day', T)) return;
    var aids = buildAids(T), plan = el('div'), bar = el('div', 'lpv-tabs'), tabs;
    plan.id = 'lpv-plan';
    while (main.firstChild) plan.appendChild(main.firstChild);
    function tab(i, keep) {
      tabs.forEach(function (t, k) { t.b.classList.toggle('on', k === i); t.b.setAttribute('aria-selected', String(k === i)); t.p.classList.toggle('lpv-off', k !== i); });
      if (!keep) try { history.replaceState(null, '', tabs[i].h || location.pathname + location.search); } catch (e) {}
    }
    var out = buildOutline(T, function (row) {   /* bấm số Day ở Course outline: sang đúng Day đó ở Lesson plan */
      tab(0); var c = row.cells[0];
      row.scrollIntoView({ block: 'start' }); c.classList.add('lpv-hit'); setTimeout(function () { c.classList.remove('lpv-hit'); }, 2500);
    });
    main.appendChild(plan);
    tabs = [{ s: '📋 Lesson plan', p: plan, h: '' }, { s: '🗺 Course outline', p: out, h: '#outline' }, { s: '🎬 Teaching aids', p: aids, h: '#aids' }].filter(function (t) { return t.p; });
    if (tabs.length < 2) return;
    bar.setAttribute('role', 'tablist');
    tabs.forEach(function (t, i) {
      t.b = el('button', '', t.s); t.b.type = 'button'; t.b.setAttribute('role', 'tab'); t.b.onclick = function () { tab(i); };
      bar.appendChild(t.b); if (i) main.appendChild(t.p);
    });
    main.insertBefore(bar, plan);
    var first = 0; tabs.forEach(function (t, i) { if (t.h && t.h === location.hash) first = i; });
    tab(first, true);
  }
  function start() { try { run(); } catch (e) { if (window.console) console.error('lp-view', e); } }
  function end(final) { start(); try { post(final); } catch (e) {} show(); }
  if (D.readyState === 'loading') {
    D.addEventListener('readystatechange', function () { if (D.readyState === 'interactive') start(); });   /* trước các script defer (in-script.js) */
    D.addEventListener('DOMContentLoaded', function () { end(false); });
  } else end(false);
  window.addEventListener('load', function () { end(true); });
})();
