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
    '.lpv-o b.pg{color:#33479C}.lpv-o small{display:block;font-size:11pt;color:#4a4f66}.lpv-o td.tp{font-weight:700}.lpv-o td.ws a{font-weight:700}.lpv-o td.ws a.nw{white-space:nowrap}.lpv-o td.ws .tst{margin:4px 0 0}' +
    '.lpv-o .bk{display:block;font-weight:400;font-size:11.5pt;color:#33479C;margin-top:2px}' +
    '.lpv-hit{box-shadow:inset 0 0 0 4px #C23B4E}' +
    /* in Course outline: A4, chỉ in bảng outline; mật khẩu in và logo chìm do assign/print-lock.js lo */
    '.lpv-pr{display:none;font:9.5pt/1.22 "Times New Roman",Times,serif;color:#111;text-align:left}@page{size:A4;margin:12mm}' +
    '.lpv-pr.lpv-ms{display:block;position:absolute;left:-99999px;top:0;width:186mm;visibility:hidden}' +   /* đo chiều cao trước khi in */
    '@media print{html.lpv-prn:not(.pk-lock) body{display:block!important}html.lpv-prn body::before{content:none!important}html.lpv-prn,html.lpv-prn body{background:#fff!important;margin:0!important;padding:0!important}' +
    'html.lpv-prn body>:not(.lpv-pr){display:none!important}html.lpv-prn body>.lpv-pr{display:block!important}}' +
    '.lpv-pr .dau{display:flex;align-items:center;gap:10px;border-bottom:2.5px solid #FFD204;padding-bottom:5px;margin-bottom:6px}.lpv-pr .dau img{height:36px}.lpv-pr .dau b{display:block;font:800 13pt/1.2 Nunito,Arial,sans-serif;color:#33479C}.lpv-pr .dau span{display:block;font:8.5pt/1.3 Nunito,Arial,sans-serif;color:#555}' +
    '.lpv-pr table{width:100%;min-width:0;border-collapse:collapse;table-layout:fixed}.lpv-pr thead{display:table-header-group}.lpv-pr td,.lpv-pr th{border:.6pt solid #778;padding:2pt 4pt;vertical-align:top;text-align:left;word-break:normal;overflow-wrap:break-word;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
    '.lpv-pr td.dh{border:0;padding:0;background:none}' +
    '.lpv-pr .lpv-o td:not(.h1),.lpv-pr th{font-size:9.5pt;line-height:1.22}.lpv-pr th,.lpv-pr td.h2,.lpv-pr td.unit{text-align:center;padding:2.5pt 4pt}.lpv-pr td.unit .bkp{font-size:8.5pt;margin:0}' +
    '.lpv-pr td.od{text-align:center;vertical-align:middle;font-weight:700;background:#fff6cf;color:#33479C;padding:2pt}.lpv-pr .lpv-o small,.lpv-pr .lpv-o .bk{font-size:8pt;margin:0}' +
    '.lpv-pr tr{break-inside:avoid}.lpv-pr tr.lpv-np{break-before:page}.lpv-pr a{color:#33479C;text-decoration:none}.lpv-pr .tst{font-size:7.5pt;padding:1pt 6pt;margin:2pt 0 0}' +
    /* cỡ chữ bản in theo biến --f (máy tự chọn cỡ to nhất mà mỗi phần A1, A2… vẫn vừa một trang); quá dài thì nối các ý thành một dòng và giới hạn số dòng mỗi ô theo --lc */
    '.lpv-pr{--f:9.5pt;--lc:99}.lpv-pr .lpv-o td:not(.h1),.lpv-pr th{font-size:var(--f)}.lpv-pr td,.lpv-pr th{padding:calc(var(--f)*.22) calc(var(--f)*.42)}.lpv-pr td.dh{padding:0}.lpv-pr td.od{padding:calc(var(--f)*.2)}' +
    '.lpv-pr .lpv-o small,.lpv-pr .lpv-o .bk,.lpv-pr td.unit .bkp{font-size:calc(var(--f) - 1.4pt)}.lpv-pr .tst{font-size:calc(var(--f) - 2pt)}.lpv-pr col:first-child{width:30pt!important}' +
    '.lpv-pr .lc{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:var(--lc);overflow:hidden}.lpv-pr.lpv-tight .lpv-o small,.lpv-pr.lpv-tight .lpv-o .bk{display:inline}.lpv-pr th{white-space:nowrap}' +
    /* Vocabulary từng UNIT: bảng ở thẻ Teaching aids và tờ in A4 */
    '.lpv-v{margin-top:16px}.lpv-v table{min-width:0}.lpv-v td{vertical-align:middle}.lpv-v td.vn{font-weight:700}.lpv-v td.vn small{display:block;font-weight:400;font-size:11.5pt;color:#4a4f66}.lpv-v td.vb{width:190px;text-align:center;white-space:nowrap}.lpv-v tr.vh td{text-align:center;background:#fff6cf}' +
    '.lpv-vb{font:800 15px/1 Nunito,system-ui,sans-serif;min-height:44px;padding:8px 18px;margin:3px;border-radius:99px;border:2px solid #33479C;background:#33479C;color:#fff;cursor:pointer}.lpv-vb.nh{background:#fff;color:#33479C}.lpv-vb:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.lpv-vd{border:0;border-radius:16px;padding:0;width:min(860px,96vw);max-height:92vh;overflow:auto;background:#fff}.lpv-vd::backdrop{background:rgba(20,26,60,.55)}.lpv-vd .bar{position:sticky;top:0;z-index:2;display:flex;justify-content:flex-end;gap:4px;background:#fff;padding:8px 12px;border-bottom:1px solid #dfe3f0}.lpv-vd .khung{overflow-x:auto;padding:16px}.lpv-vd .vt{margin:0 auto 24px}' +
    '.vt{width:186mm;font:var(--f,11pt)/1.25 Nunito,"Be Vietnam Pro",Arial,sans-serif;color:#22264A;text-align:left}.vt .vdau{display:flex;align-items:center;gap:14px;border-bottom:2.5px solid #FFD204;padding-bottom:7px;margin-bottom:9px}.vt .vdau img{height:48px;flex:none}.vt .vdau div{flex:1;min-width:0}.vt .vdau b{display:block;font:800 15pt/1.2 Nunito,Arial,sans-serif;color:#33479C}.vt .vdau i{display:block;font:700 11.5pt/1.25 Nunito,Arial,sans-serif;color:#c2410c}.vt .vdau span{flex:none;font:800 11pt/1 Nunito,Arial,sans-serif;background:#FFF0B3;border-radius:99px;padding:8px 13px}' +
    '.vt .vcot{display:flex;gap:5mm;align-items:flex-start}.vt .vcot table{flex:1 1 0;width:0;min-width:0;border-collapse:collapse;table-layout:fixed}.vt .vcot th,.vt .vcot td{border:0;border-bottom:.8px solid #d5d9e8;padding:var(--p,3px) 5px;text-align:left;vertical-align:middle;overflow-wrap:normal;word-break:normal;font-size:var(--f,11pt);line-height:1.25;background:none;color:inherit}.vt .vcot th{background:#33479C;color:#fff;font-weight:800;-webkit-print-color-adjust:exact;print-color-adjust:exact}.vt .vcot td.vso{color:#8a8fa3;padding-right:0}.vt .vcot td.vnhom{background:#eef1fb;color:#33479C;font-weight:800;letter-spacing:.02em;-webkit-print-color-adjust:exact;print-color-adjust:exact}.vt .vcot td b{color:#33479C}.vt .vcot td small{font-size:.82em;color:#4a4f66;white-space:nowrap}.vt.be .vcot td{overflow-wrap:break-word}.vt .vcot td.mot{white-space:nowrap}.vt .vcot td.vipa{font-family:"Segoe UI","Noto Sans",Arial,sans-serif;color:#4a4f66;font-size:calc(var(--f,11pt)*.92)}' +
    '.vt .vchan{text-align:center;font:600 9pt/1 Nunito,Arial,sans-serif;color:#4a4f66;padding-top:8px}.lpv-pr .vt+.vt{break-before:page}.lpv-pr .vt tr{break-inside:avoid}' +
    '@media (max-width:640px){.lp .lpv-v table,.lpv-v table{display:table}.lpv-v tbody{display:table-row-group}.lpv-v tr{display:block;border-bottom:1px solid #9aa;padding:4px 0}.lpv-v td{display:block;border:0!important;width:auto!important}}' +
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

  /* ---------- 1b. Vocabulary từng UNIT ---------- */
  /* assign/vocab/<cấp độ>.json, hai kiểu:
     - có sách theo Unit: [{u: số Unit, w: […]}] (thêm d, t khi lesson plan không ghi rõ ngày, tên Unit) là Vocabulary list cuối sách của Unit đó, ['#', 'PHRASAL VERBS'] là dòng tiêu đề nhóm;
     - cấp độ khác: [{d:[từ Day, đến Day], w:[[từ, loại, IPA, nghĩa]], cho: số từ chờ duyệt nghĩa}] lấy từ flashcard, gom theo UNIT ghi trong lesson plan */
  var VOCAB = ' fce-a flyers-a flyers-b flyers-c grf-flyers-a grf-flyers-b grf-flyers-c grf-ket-a grf-ket-b grf-ket-c grf-movers-a grf-movers-b grf-movers-b-24 grf-movers-c grf-starters-a grf-starters-b grf-starters-c ket-a ket-a-2026 ket-b ket-b-2026 ket-c ket-c-2026 movers-a movers-b movers-c pet-a pet-a-2026 pet-b pet-b-2026 pet-c pet-c-2026 pre-starters-a pre-starters-b smartkids-a smartkids-b smartkids-c starters-a starters-b starters-c superkids-a superkids-b tinykids-a ';
  function lpId() { return (location.pathname.match(/([\w-]+)(?:\.html)?\/?$/) || [])[1] || ''; }
  function unitDays(T) {
    function goc(s) { return s.replace(/\s*📖.*$/, '').replace(/\s*\((?:SB|WB|Words|tr)\b.*$/i, '').replace(/\s*(?:SB|WB)\s+tr\..*$/, '').trim(); }
    var U = [], cur = null;
    [].forEach.call(T.rows, function (tr) {
      if (one(tr, 'unit')) {
        var n = unitName(tr.cells[0]), m = n.match(/^(.*?)\s*·\s*DAY\s*(\d+)\s*[-–]\s*(\d+)\s*$/i), k = tx($('.bkp', tr.cells[0])).match(/Unit\s*(\d+)\s*:/i);
        if (m) U.push({ a: +m[2], b: +m[3], t: (k && !/^UNIT/i.test(m[1]) ? 'UNIT ' + k[1] + ': ' : '') + m[1] });
        else cur = { t: (k && !/^UNIT/i.test(n) ? 'UNIT ' + k[1] + ': ' : '') + goc(n), own: 1 };
        if (m) cur = null;
      } else if (one(tr, 'h1') || one(tr, 'h2')) cur = null;
      else if (has(tr.cells[0], 'day')) {
        var d = nums(dayOf(tr)); if (!d) return;
        if (cur && cur.own) { if (cur.a) cur.b = d[1]; else { cur.a = d[0]; cur.b = d[1]; U.push(cur); } return; }
        if (U.some(function (u) { return u.a <= d[0] && d[0] <= u.b; })) return;
        var ns = [];
        [].slice.call(tr.cells, 1).forEach(function (c) {
          cellLines(c).forEach(function (x) {
            var m = x.match(/^UNIT\s*(\d+)\s*[–:-]\s*([^\d\s].*)$/i); if (!m || /^P\s*\d/i.test(m[2])) return;
            var t = 'UNIT ' + m[1] + ': ' + goc(m[2]); if (!ns.some(function (y) { return y.n === m[1]; })) ns.push({ n: m[1], t: t });
          });
        });
        if (ns.length) U.push({ a: d[0], b: d[1], t: ns.map(function (y) { return y.t; }).join(' · '), key: ns.map(function (y) { return y.n; }).join() });
      }
    });
    return U;
  }
  function vocabUnits(T, data) {
    var U = unitDays(T), out = [];
    data.forEach(function (e) {
      if (e.u) {
        var us = U.filter(function (x) { return x.key ? (',' + x.key + ',').indexOf(',' + e.u + ',') >= 0 : +(x.t.match(/^UNIT\s*(\d+)/i) || [])[1] === e.u; });
        var ten = us.map(function (x) { return x.t.split(' · UNIT').map(function (y, i) { return i ? 'UNIT' + y : y; }).filter(function (y) { return +(y.match(/^UNIT\s*(\d+)/i) || [])[1] === e.u; })[0]; }).filter(Boolean)[0];
        out.push({ k: 'u' + e.u, t: ten || 'UNIT ' + e.u + (e.t ? ': ' + e.t : ''), a: e.d ? e.d[0] : us.length ? Math.min.apply(0, us.map(function (x) { return x.a; })) : 0, b: e.d ? e.d[1] : us.length ? Math.max.apply(0, us.map(function (x) { return x.b; })) : 0, w: e.w, cho: e.cho || 0, has: {} });
        return;
      }
      var u = U.filter(function (x) { return x.a <= e.d[0] && e.d[0] <= x.b; })[0] || U.filter(function (x) { return x.a <= e.d[1] && e.d[0] <= x.b; })[0], k = u ? u.key || u.t : '', g = k && out.filter(function (x) { return x.k === k; })[0];
      if (!g) { g = { k: k, t: u ? u.t : '', a: e.d[0], b: e.d[1], w: [], cho: 0, has: {} }; out.push(g); }
      g.a = Math.min(g.a, e.d[0]); g.b = Math.max(g.b, e.d[1]); g.cho += e.cho || 0;
      e.w.forEach(function (w) { var c = w[0].toLowerCase(); if (!g.has[c]) { g.has[c] = 1; g.w.push(w); } });
    });
    out.forEach(function (g) { g.n = g.w.filter(function (w) { return w[0] !== '#'; }).length; g.day = g.a ? 'DAY ' + g.a + (g.b > g.a ? ' – ' + g.b : '') : ''; var m = g.t.match(/^(UNIT\s*\d+)\s*[:·]?\s*(.*)$/i); g.un = m ? m[1].toUpperCase() : ''; g.ten = m && !/ · UNIT/.test(g.t) ? m[2] : g.t; if (/ · UNIT/.test(g.t)) g.un = ''; });
    return out;
  }
  /* tờ A4 của một UNIT: chữ to nhất mà vẫn vừa trang; nhiều từ thì chia 2 cột, quá nhiều mới sang tờ 2 */
  function vocabSheet(g, name, into) {
    var H = 1012, W = g.w, best = null;
    var so = 0; W = W.map(function (w) { return w[0] === '#' ? w : w.concat(++so); });
    function cat(ws, k) {   /* chia đều k phần, tiêu đề nhóm không đứng một mình ở cuối phần */
      var a = [], i = 0, n = Math.ceil(ws.length / k);
      while (k-- > 0) { var j = Math.min(ws.length, Math.max(i, k ? i + Math.min(n, Math.ceil((ws.length - i) / (k + 1))) : ws.length)); while (k && j > i && j < ws.length && ws[j - 1][0] === '#') j--; a.push(ws.slice(i, j)); i = j; }
      return a;
    }
    function make(ws, cols, f, no) {
      var v = el('div', 'vt'), d = el('div', 'vdau'), img = new Image(), o = el('div'), c = el('div', 'vcot');
      img.alt = 'Peekaboo English Center'; img.src = ROOT + 'superkids/assets/logo.png';
      o.appendChild(el('b', '', name + (g.un ? ' · ' + g.un : ' · Vocabulary') + (no || ''))); if (g.ten) o.appendChild(el('i', '', g.ten));
      d.appendChild(img); d.appendChild(o); if (g.day) d.appendChild(el('span', '', g.day)); v.appendChild(d);
      cat(ws, cols).forEach(function (cs) {
        var tb = el('table'), cg = el('colgroup'); (cols > 1 ? [7, 31, 31, 31] : [7, 28, 22, 43]).forEach(function (x) { var q = el('col'); q.style.width = x + '%'; cg.appendChild(q); }); tb.appendChild(cg);
        var r = tb.createTHead().insertRow(); ['', 'Word', 'IPA', 'Meaning'].forEach(function (x) { r.appendChild(el('th', '', x)); });
        var by = el('tbody'); tb.appendChild(by);
        cs.forEach(function (w) {
          var r = by.insertRow(), b = el('td');
          if (w[0] === '#') { b.colSpan = 4; b.className = 'vnhom'; b.textContent = w[1]; r.appendChild(b); return; }
          r.appendChild(el('td', 'vso', String(w[4])));
          b.appendChild(el('b', '', w[0])); if (w[1]) b.appendChild(el('small', '', ' (' + w[1] + ')')); r.appendChild(b);
          r.appendChild(el('td', 'vipa' + (/ /.test(w[2]) ? '' : ' mot'), w[2] ? '/' + w[2] + '/' : '')); r.appendChild(el('td', '', w[3]));
        });
        c.appendChild(tb);
      });
      v.appendChild(c); v.appendChild(el('div', 'vchan', 'Peekaboo English Center · Hotline 0888 545 159'));
      v.style.setProperty('--f', f + 'pt'); return v;
    }
    function fit(ws, no, min) {
      var r = null;
      (ws.length > 60 ? [2] : ws.length > 26 ? [1, 2] : [1]).forEach(function (cols) {
        var v = make(ws, cols, 13, no); into.appendChild(v);
        for (var f = 13; f >= min && !(r && r.f >= f); f -= .5) {
          v.style.setProperty('--f', f + 'pt'); v.classList.toggle('be', f <= 9);
          if (v.offsetHeight + 60 <= H && ![].some.call(v.querySelectorAll('.vcot td'), function (x) { return x.scrollWidth > x.clientWidth + 1; })) { r = { f: f, v: v }; break; }
        }
        v.remove();
      });
      if (r) {   /* còn trống thì giãn dòng cho đầy trang */
        into.appendChild(r.v); var n = Math.ceil(ws.length / r.v.querySelectorAll('table').length) + 1;
        var p = Math.min(9, 3 + Math.floor((H - r.v.offsetHeight) / n / 2)); r.v.style.setProperty('--p', p + 'px'); r.v.remove();
      }
      return r && r.v;
    }
    for (var np = 1; np < 40 && !best; np++) {
      var tp = cat(W, np), a = [];
      for (var i = 0; i < np; i++) { var x = fit(tp[i], np > 1 ? ' (' + (i + 1) + '/' + np + ')' : '', np > 1 ? 8.5 : 9); if (!x) break; a.push(x); }
      if (a.length === np) best = a;
    }
    (best || []).forEach(function (v) { into.appendChild(v); });
  }
  function vocabPrint(gs, name) {   /* qua window.print(): assign/print-lock.js hỏi mật khẩu in và đặt logo chìm */
    var m = el('div', 'lpv-pr lpv-ms'); D.body.appendChild(m);
    gs.forEach(function (g) { vocabSheet(g, name, m); });
    m.classList.remove('lpv-ms'); R.classList.add('lpv-prn');
    window.addEventListener('afterprint', function () { m.remove(); R.classList.remove('lpv-prn'); }, { once: true });
    var im = $('img', m), go = function () { window.print(); };
    if (!im || im.complete) go(); else im.onload = im.onerror = go;
  }
  function vocabView(g, name) {
    var d = el('dialog', 'lpv-vd'), bar = el('div', 'bar'), k = el('div', 'khung'), p = el('button', 'lpv-vb', '🖨 In'), x = el('button', 'lpv-vb nh', 'Đóng');
    d.setAttribute('aria-label', 'Vocabulary ' + (g.t || g.day)); p.type = x.type = 'button';
    bar.appendChild(p); bar.appendChild(x); d.appendChild(bar); d.appendChild(k); D.body.appendChild(d);
    x.onclick = function () { d.close(); }; d.onclick = function (e) { if (e.target === d) d.close(); }; d.onclose = function () { d.remove(); };
    p.onclick = function () { d.close(); vocabPrint([g], name); };
    d.showModal(); vocabSheet(g, name, k);
  }
  function buildVocab(T, box) {
    var id = lpId(), name = tx($('.hero h1')) || D.title.split(/\s+[–-]\s+/)[0], v = el('div', 'lp lpv-v'), tb = el('table'), tr = tb.insertRow(), h = el('td', 'h1'), dv = el('div');
    h.colSpan = 2; dv.appendChild(el('span', 't', '📖 VOCABULARY')); h.appendChild(dv); tr.appendChild(h); v.appendChild(tb); box.appendChild(v);
    var w = tb.insertRow().insertCell(); w.colSpan = 2; w.textContent = 'Đang tải…';
    fetch(ROOT + 'assign/vocab/' + id + '.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (data) {
      var gs = vocabUnits(T, data), ok = gs.filter(function (g) { return !g.cho && g.w.length; });
      w.parentNode.remove();
      function nut(td, s, cls, fn) { var b = el('button', 'lpv-vb' + cls, s); b.type = 'button'; b.onclick = fn; td.appendChild(b); return b; }
      gs.forEach(function (g) {
        var r = tb.insertRow(), a = r.insertCell(), b = r.insertCell(); a.className = 'vn'; b.className = 'vb';
        a.textContent = g.t || g.day; a.appendChild(el('small', '', (g.t && g.day ? g.day + ' · ' : '') + (g.n + g.cho) + ' từ'));
        if (g.cho || !g.w.length) { b.textContent = 'Sắp có'; b.className = 'vb no'; return; }
        nut(b, 'Xem', ' nh', function () { vocabView(g, name); }).setAttribute('aria-label', 'Xem Vocabulary ' + (g.t || g.day));
        nut(b, 'In', '', function () { vocabPrint([g], name); }).setAttribute('aria-label', 'In Vocabulary ' + (g.t || g.day));
      });
      if (ok.length > 1) { var r = tb.insertRow(), c = r.insertCell(); r.className = 'vh'; c.colSpan = 2; nut(c, '🖨 In hết các UNIT', '', function () { vocabPrint(ok, name); }); }
    }).catch(function () { w.textContent = 'Chưa tải được danh sách từ. Cô tải lại trang giúp em nhé.'; });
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
  /* tỉ lệ chữ viết hoa trong một dòng (tên điểm ngữ pháp, tên chủ đề ở KET, PET, GRF… viết hoa) */
  function caps(s) {
    var n = 0, u = 0;
    for (var i = 0; i < s.length; i++) { var ch = s.charAt(i), hi = ch.toUpperCase(); if (ch.toLowerCase() !== hi) { n++; if (ch === hi) u++; } }
    return n ? u / n : 0;
  }
  function cut(s, n) { return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s; }
  function add(a, s) { s = String(s || '').trim(); if (s && !a.some(function (x) { return x.toLowerCase() === s.toLowerCase(); })) a.push(s); return a; }
  /* phần thi nhắc trong một câu: "Movers Reading Part 2 – …", "R&W Part 7 P8", "Listening Parts 1 and 2" → Reading Part 2, R&W Part 7, Listening Part 1 & 2 */
  var PART = /\b(R\s*&\s*W|Reading\s+and\s+Use\s+of\s+English|Reading\s*(?:&|and)\s*Writing|Use\s+of\s+English|Reading|Writing|Listening|Speaking)\s*,?\s*Parts?\s*(\d+(?:\s*(?:,|&|\+|and|[-–])\s*\d+(?![\d.]*\s*(?:câu|từ|chỗ|đoạn|tranh|questions|words|items)))*)/gi;
  function parts(s, into) {
    String(s || '').replace(/(\bPart\s*\d+)\s*\+\s*Part\s*(\d+)/gi, '$1 + $2')
      /* READING, LISTENING AND WRITING PART 1 → cả ba kỹ năng đều là Part 1 */
      .replace(/\b((?:(?:Reading|Listening|Writing|Speaking)\s*,\s*)+)(Reading|Listening|Writing|Speaking)\s*(?:and|&)\s*(Reading|Listening|Writing|Speaking)\s+(Parts?\s*\d+)/gi, function (m, a, b, c, p) {
        return a.split(/\s*,\s*/).filter(Boolean).concat([b, c]).map(function (k) { return k + ' ' + p; }).join(' · ');
      }).replace(PART, function (m, k, n) {
      k = /use\s+of/i.test(k) ? (/reading/i.test(k) ? 'R&UoE' : 'UoE') : /^R\s*&/i.test(k) || /writing/i.test(k) && /reading/i.test(k) ? 'R&W' : k.charAt(0).toUpperCase() + k.slice(1).toLowerCase();
      add(into, k + ' Part ' + n.replace(/\s*(?:and|&)\s*/gi, ' & ').replace(/\s*\+\s*/g, ' + ').replace(/\s*,\s*/g, ', ').replace(/\s*[-–]\s*/g, '–')); return m;
    });
    return into;
  }
  /* gộp theo kỹ năng, xếp theo số: R&W Part 3, 4, 5 · Listening Part 1, 2 (đã có R&W Part 1 thì bỏ Reading Part 1) */
  function tidy(a) {
    var keys = [], m = {}, rest = [];
    a.forEach(function (s) {
      var x = s.match(/^(.+) Part (\d[\d\s,&+–]*)$/); if (!x) { rest.push(s); return; }
      if (!m[x[1]]) { m[x[1]] = []; keys.push(x[1]); }
      x[2].replace(/(\d+)–(\d+)/g, function (_, p, q) { var r = []; for (var i = +p; i <= +q && r.length < 9; i++) r.push(i); return r.join(','); })
        .split(/\D+/).forEach(function (n) { n = +n; if (n && m[x[1]].indexOf(n) < 0) m[x[1]].push(n); });
    });
    if (m['R&W']) ['Reading', 'Writing'].forEach(function (k) { if (m[k]) m[k] = m[k].filter(function (n) { return m['R&W'].indexOf(n) < 0; }); });
    return keys.filter(function (k) { return m[k].length; }).map(function (k) { return k + '\u00a0Part\u00a0' + m[k].sort(function (p, q) { return p - q; }).join(', '); }).concat(rest);
  }
  /* tên gọn của một dòng: bỏ số thứ tự, ghi chú trong ngoặc ở cuối, phần giải thích sau dấu hai chấm */
  function head(x) {
    var h = x.replace(/^\d+[.)]\s*/, '').replace(/\s*\((?:[^()]{4,}|(?:P|tr)\.?\s*\d+)\)\s*$/i, '').split(/\s*(?::(?:\s|$)|[✗✘→])\s*/)[0], i = h.lastIndexOf('(');
    if (i > 0 && h.indexOf(')', i) < 0) h = h.slice(0, i);
    return h.replace(/[.\s]+$/, '').trim();
  }
  /* phần viết hoa ở đầu dòng: "PAST SIMPLE – regular & irregular verbs" → PAST SIMPLE */
  function lead(h) {
    var w = h.split(' '), a = [];
    for (var i = 0; i < w.length && w[i] === w[i].toUpperCase(); i++) a.push(w[i]);
    var s = a.join(' ').replace(/[\s–\-:,(&+\/]+$/, '');
    return s.replace(/[\d\W_]/g, '').length >= 4 ? s : '';
  }
  var NUMP = /^(?:GRAMMAR\s*)?\d+\s*[.):]\s*/i, SKILL = /^(READING|LISTENING|WRITING|SPEAKING|R\s*&\s*W)[^:]*PARTS?\s*\d/i;
  /* ô GRAMMAR · VOCABULARY của KET, PET, GRF, FCE…: tên điểm ngữ pháp, chủ đề từ vựng, phần thi được nhắc tới */
  function gramB(cell) {
    var o = { g: [], parts: [], topic: [], same: 0, sameG: 0, sameT: 0 }, sec = '', buf = [], secs = [], alt = [], hs = [];
    if (!cell) return o;
    var w = tx(cell).match(/^Same as Day\s*(\d+)\.?$/i); if (w) { o.same = +w[1]; return o; }
    [].forEach.call(cell.childNodes, function (n) {   /* tiêu đề đậm chia ô thành từng mục: Vocabulary, Grammar, Speaking… */
      if (n.nodeType === 1 && n.nodeName === 'B' && /^(Vocabulary|Grammar|Speaking|Writing|Reading|Listening|Pronunciation|Review)\b/i.test(tx(n))) { secs.push({ k: sec, n: buf }); sec = tx(n).toLowerCase(); buf = []; }
      else buf.push(n);
    });
    secs.push({ k: sec, n: buf });
    secs.forEach(function (s) {
      var L = lines(s.n);
      if (/^vocab/.test(s.k)) {   /* chủ đề từ vựng: tên Unit, dòng tiêu đề viết hoa (ANIMALS, 3. VERBS), tên nhóm từ (1. Jobs: …), hoặc dòng đầu ngắn đứng trước danh sách từ */
        var unit = '', named = [];
        L.forEach(function (x, i) {
          var m = x.match(/^Same as Day\s*(\d+)/i); if (m) { o.sameT = +m[1]; return; }
          parts(x, o.parts);
          if (/\+\s*V\b|\bV[₀0]/.test(x) && caps(x) >= 0.6) { hs.push({ h: cut(x, 60), num: false, long: true }); return; }   /* mẫu câu ghi nhầm mục: WANT TO + V */
          var u = x.match(/^UNIT\s*\d+\s*[–:\-]\s*(.+)$/i); if (u) { unit = head(u[1]); return; }
          var num = /^\d+[.)]\s*/.test(x), h = head(x);
          if (h.length < 2 || h.length > 60 || /^(Part|Unit|Revision|Review)\s*\d/i.test(h) || /\btr\.|\bWords?\b|\bSB\b|\bWB\b|practice test/i.test(h)) return;
          if (caps(h) >= 0.6) { if (num || !i || L.length < 3) add(o.topic, h); }
          else if (num && /:/.test(x)) { if (!/^(Adjectives?|Verbs?|Others?|Nouns?|Adverbs?|Phrases?)$/i.test(h)) named.push(h); }
          else if (!i && L.length > 1 && h.indexOf(',') < 0 && h.split(' ').length <= 5 && !/^(Ôn|Review|Revision)\b/i.test(h)) add(o.topic, h);
        });
        var real = o.topic.filter(function (h) { return !/^(ADJECTIVES?|VERBS?|ADVERBS?|NOUNS?|OTHERS?|PHRASES?)$|OTHER WORDS/i.test(h); });   /* VERBS, OTHER WORDS… không phải chủ đề */
        if (real.length) o.topic = real.slice(0, 4); else if (unit) o.topic = [unit]; else if (!o.topic.length) named.slice(0, 3).forEach(function (h) { add(o.topic, h); });
        return;
      }
      if (s.k && !/^gram/.test(s.k)) return;
      var vocab = false;
      L.forEach(function (x, i) {
        var m = x.match(/^Same as Day\s*(\d+)/i); if (m) { o.sameG = +m[1]; return; }
        var t = x.match(/^Từ vựng\s*:\s*(.+)$/i); if (t) { add(o.topic, t[1]); return; }
        if (SKILL.test(x)) { parts(x.split(':')[0], o.parts); return; }
        /* "VOCAB WEATHER: cloud, fog…", "VOCAB: …" rồi "TV: music programme, quiz show…" là từ vựng: tên nhóm từ thành chủ đề */
        var b0 = x.replace(NUMP, ''), vm = b0.match(/^VOCAB(?:ULARY)?\b\s*([^:]*)(?::|$)/i);
        if (vm) { add(o.topic, vm[1]); vocab = true; return; }
        if (vocab && /^[^:]{2,24}:\s*[^:]*,/.test(b0) && caps(head(b0)) >= 0.6) { add(o.topic, head(b0)); return; }
        vocab = false;
        if (/^[a-z][.)]\s/.test(x) || /^(Ôn trước|Sửa lỗi)/i.test(x) || /->|=>/.test(x)) return;   /* mục con a. b. c., lời dặn, câu ví dụ đổi dạng */
        if (/^Formulas?\s*\d+\s*[:\s]\s*[A-Za-z]/i.test(x)) { hs.push({ h: cut(x.replace(/[.\s]+$/, ''), 64), num: false, long: true }); return; }   /* Formula 12: Indefinite pronouns… */
        var e = x.match(/^Ex(?:ercise)?\.?\s*\d+\s*:\s*(.+)$/i); if (e) { hs.push({ h: cut(e[1], 60), num: true }); return; }
        var num = NUMP.test(x), body = x.replace(NUMP, ''), h = head(body), up;
        if (h.length < 2 || /^UNIT\s*\d+$/i.test(h)) return;
        if (h.length < 6 && /:/.test(body)) { var full = cut(body.replace(/\s*\([^()]*\)\s*$/, ''), 44); if (caps(full) >= 0.5) h = full; }   /* PREP: AT - ON - IN - AFTER */
        up = caps(h) >= 0.5 && h.length <= 70;
        if (!up && num && lead(h)) { h = lead(h); up = true; }
        if (up) hs.push({ h: h, num: num });
        else if (num || (s.k && !i)) alt.push(cut(h, 60));   /* trang viết chữ thường: lấy các mục đánh số, hoặc dòng đầu của mục Grammar */
      });
    });
    /* đã có mục đánh số (1. COMPARISON) thì các dòng ngắn viết hoa không số đứng sau là ý con (AS…AS, COMPARATIVE, SUPERLATIVE) */
    var first = -1; hs.forEach(function (x, i) { if (first < 0 && x.num) first = i; });
    hs.forEach(function (x, i) { if (first < 0 || x.num || i < first || x.long || x.h.split(/\s+/).length > 2) add(o.g, x.h); });
    if (!o.g.length) o.g = alt.slice(0, 3);
    return o;
  }
  /* các dòng của ô bài học (KET, PET 2026, Flyers C…): "A. Vocabulary (going shopping)", "B. Grammar (determiners)", "Grammar P10: Present simple" */
  function fromLesson(L) {
    var o = { topic: [], g: [], rest: [] };
    L.forEach(function (s) {
      var v = s.match(/\bVOCAB(?:ULARY)?\b[^()]*\(([^()]+)\)/i), m;
      if (v && !/wordlist|^P\.?\s?\d/i.test(v[1])) {
        v[1].split(/\s+·\s+/).forEach(function (t) { if (t.length <= 40) add(o.topic, t); });
        if (!/^[A-Z]\.\s*VOCAB(?:ULARY)?\s*\([^()]+\)$/i.test(s)) o.rest.push(s.replace(/\s*\([^()]+\)\s*$/, ''));
        return;
      }
      m = s.match(/^(?:[A-Z]\.\s*)?GRAMMAR\s*\d*\s*\(([^()]+)\)/i) || s.match(/^[A-Z]\.\s*GRAMMAR\s*\d*\s+([^()+:]{3,}?)\)?$/i);
      if (m && !/^P\.?\s?\d/i.test(m[1])) { add(o.g, m[1]); return; }
      m = s.match(/^(GRAMMAR\b[^:(]*):\s*(.+)$/i);
      if (m) { add(o.g, m[2]); o.rest.push(m[1].trim()); return; }
      o.rest.push(s);
    });
    return o;
  }
  /* gọn cho outline: bỏ dòng ghi chú trong ngoặc, nối các dòng ngắn, giữ tối đa 2 dòng (đủ ý thì bấm số Day xem ở thẻ Lesson plan) */
  function tight(L) {
    var all = L.length; if (L.length > 1) L = L.filter(function (s, i) { return !i || !/^\(.*\)$/.test(s); });
    L = L.reduce(function (a, s) { var z = a.length - 1; if (z >= 0 && a[z].length + s.length <= 44) a[z] += ' · ' + s; else a.push(s); return a; }, []);
    var more = L.length > 2 || all > 3; L = L.slice(0, 2).map(function (s) { return cut(s, 76); });
    if (L.length && more && !/…$/.test(L[L.length - 1])) L[L.length - 1] += ' …';
    return L;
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
  function size(td) {   /* số chữ của dòng dài nhất trong ô (tối đa 56) */
    var m = 0, cur = 0;
    (function walk(n) {
      [].forEach.call(n.childNodes, function (x) {
        if (x.nodeType === 3) { cur += x.nodeValue.length; return; }
        var blk = x.nodeName === 'BR' || x.nodeName === 'SMALL' || has(x, 'bk') || has(x, 'tst');
        if (blk) { m = Math.max(m, cur); cur = 0; }
        walk(x);
        if (blk && x.nodeName !== 'BR') { m = Math.max(m, cur); cur = 0; }
      });
    })(td);
    return Math.min(Math.max(m, cur), 56);
  }
  function list(td, a) {   /* mỗi ý một dòng */
    if (!a || !a.length) { td.textContent = '—'; td.classList.add('no'); return td; }
    a.forEach(function (s, i) { if (i) td.appendChild(el('br')); td.appendChild(D.createTextNode(s)); });
    return td;
  }

  /* in Course outline ra A4: đi qua window.print() nên assign/print-lock.js vẫn hỏi mật khẩu in và đặt logo chìm */
  function printOutline(O, name) {
    var m = el('div', 'lpv-pr lpv-ms'), head = el('div', 'dau'), img = new Image(), o = el('div'), tb = O.cloneNode(true), N = O.rows[0].cells[0].colSpan, PAGE = 1020;   /* A4 trừ lề 12mm ≈ 1032px */
    img.alt = ''; img.src = ROOT + 'superkids/assets/logo.png';
    o.appendChild(el('b', '', name + ' · Course outline')); o.appendChild(el('span', '', 'Peekaboo English Center · Hotline 0888 545 159')); o.appendChild(el('span', '', 'SB: Student’s Book · WB: Workbook · WS: Online worksheets'));
    head.appendChild(img); head.appendChild(o);
    tb.deleteRow(0);
    $$('td.od button', tb).forEach(function (b) { b.parentNode.textContent = b.textContent; });
    /* đầu trang và hàng tiêu đề cột nằm trong <thead>: lặp lại ở mọi trang giấy */
    var th = tb.createTHead(), r0 = th.insertRow(), c0 = el('td', 'dh'); c0.colSpan = N; c0.appendChild(head); r0.appendChild(c0); th.appendChild(tb.tBodies[0].rows[0]);
    m.appendChild(tb); D.body.appendChild(m);
    /* không vừa một trang A4: mỗi phần (A1, A2…) sang một trang riêng, chữ to nhất mà phần nào cũng vừa một trang.
       Vẫn không vừa (FCE, khoá 90 buổi): nối các ý trong ô thành một dòng, mỗi ô tối đa 4, 3 rồi 2 dòng (đủ ý thì xem ở thẻ Lesson plan) */
    var ps = $$('td.h2', tb).map(function (c) { return c.parentNode; }), top = function (e) { return e.getBoundingClientRect().top; };
    function set(f) { m.style.setProperty('--f', f + 'pt'); }
    function fits() {
      if (ps.length < 2) return m.offsetHeight <= PAGE;
      var end = tb.getBoundingClientRect().bottom, hh = th.offsetHeight;
      return ps.every(function (r, i) { return hh + (ps[i + 1] ? top(ps[i + 1]) : end) - top(r) <= PAGE; });
    }
    function pack(n) {
      if (!m.classList.contains('lpv-tight')) {
        m.classList.add('lpv-tight');
        $$('tbody td', tb).forEach(function (td) {
          if (td.colSpan > 1 || has(td, 'od')) return;
          if (!has(td, 'pt')) $$('br', td).forEach(function (x) { x.parentNode.replaceChild(D.createTextNode(' · '), x); });
          $$('small, .bk', td).forEach(function (x) { if (x.previousSibling) x.parentNode.insertBefore(D.createTextNode(' · '), x); });
          if (td.rowSpan > 1) return;
          var d = el('div', 'lc'); while (td.firstChild) d.appendChild(td.firstChild); td.appendChild(d);
        });
      }
      m.style.setProperty('--lc', n);
    }
    if (m.offsetHeight > PAGE) {
      ps.forEach(function (r, i) { if (i) r.className = 'lpv-np'; });
      var ok = [11, 10.25, 9.5, 9, 8.5].some(function (f) { set(f); return fits(); });
      if (!ok) ok = [4, 3, 2].some(function (n) { pack(n); return [9.5, 9, 8.5, 8].concat(n > 2 ? [] : [7.5]).some(function (f) { set(f); return fits(); }); });
      if (!ok) { pack(3); set(8.5); }
    }
    m.classList.remove('lpv-ms'); R.classList.add('lpv-prn');
    window.addEventListener('afterprint', function () { m.remove(); R.classList.remove('lpv-prn'); }, { once: true });
    var go = function () { window.print(); };
    if (img.complete) go(); else img.onload = img.onerror = go;
  }

  function buildOutline(T, go) {
    var G = grid(T), rows = [].slice.call(T.rows), hr = headRow(T); if (!hr) return null;
    var nc = hr.cells.length, gc = -1, items = [], days = [], byDay = {}, on = true, unit = null;
    [].forEach.call(hr.cells, function (c, i) { if (gc < 0 && /GRAMMAR/i.test(tx(c))) gc = i; });
    var name = tx($('.hero h1')) || D.title.split(/\s+[–-]\s+/)[0], lg = $('td.h1 img.lg', T);

    /* ----- lượt 1: đọc bảng lesson plan ----- */
    rows.forEach(function (row, r) {
      var c0 = row.cells[0]; if (!c0) return;
      if (one(row, 'h1')) return;
      if (one(row, 'h2')) { on = c0.id !== 'formulas' && c0.id !== 'speaking' && /day\s*\d/i.test(tx(c0)); unit = null; if (on) items.push({ wide: 'h2', s: tx(c0) }); return; }
      if (!on || c0.nodeName === 'TH') return;
      if (one(row, 'unit')) {
        var nm = unitName(c0); unit = parseBook(tx($('.bkp', c0)), { num: '', sb: [], wb: [], per: {} });
        unit.perDay = Object.keys(unit.per).length > 0;
        items.push({ wide: 'unit', s: (unit.num && !/^UNIT\s*\d/i.test(nm) ? 'UNIT ' + unit.num + ' · ' : '') + nm, small: unit.perDay && unit.sb.length ? unit.sb.join(' · ') : '' });
        return;
      }
      if (!has(c0, 'day')) return;
      var it = { row: row, day: dayOf(row), unit: unit, topic: [], g: [], pl: [], pw: [] }, lc = G[r][1], wc = G[r][nc - 1], gcell = gc > 0 ? G[r][gc] : null, n = nums(it.day);
      if (gcell === lc || gcell === wc) gcell = null;
      it.lc = lc; it.wc = wc && wc !== lc ? wc : null; it.gcell = gcell;
      if (it.wc) $$('li', it.wc).forEach(function (li) { parts(tx(li), it.pw); });
      if (TYPE_A) {
        var b = lc && lc.firstElementChild;
        if (b && b.nodeName === 'B') add(it.topic, tx(b));
        it.g = cellLines(gcell).map(function (s) { return s.replace(/^\d+[.)]\s*/, ''); }).filter(function (s) { return s && !/^[–—-]$/.test(s) && !/^grammar:?$/i.test(s); });
        if (it.g.length > 10) { it.g = it.g.slice(0, 10); it.g[9] += ' …'; }
      } else {
        /* ô bài học: [tên bài] các dòng · 📖 trang sách · ✏️ Homework: … · 📄 Handout: … */
        var seg = { main: [] }, at = 'main', title = '', book = '';
        [].forEach.call(lc ? lc.childNodes : [], function (x) {
          if (has(x, 'wbk')) { at = /Handout/i.test(x.textContent) ? 'hd' : 'hw'; seg[at] = seg[at] || []; return; }
          if (has(x, 'bkp')) { book = parseBook(tx(x), { sb: [], wb: [], per: {} }).sb.join(' · '); return; }
          if (has(x, 'tst')) return;   /* nhãn Speaking test: đã hiện ở cột WS */
          if (has(x, 'st') && at === 'main' && !title) { title = tx(x); return; }
          seg[at].push(x);
        });
        var L = lines(seg.main), k = -1, info = gramB(gcell), same = byDay[info.same], t = title.match(/\bWS\d+\s*:\s*(.+)$/);
        L.forEach(function (s, i) { if (k < 0 && /^📖/.test(s)) k = i; });
        L = L.filter(function (s) { return !/^[–—-]+$/.test(s); });
        parts(title + (/^Parts?\s*\d/i.test(L[0] || '') ? ' ' : ' · ') + L.join(' · '), it.pl); if (!it.pl.length) it.pl = info.parts;
        if (k >= 0) L = L.slice(k).map(function (s) { return s.replace(/^📖\s*/, ''); }).filter(Boolean);
        var fl = fromLesson(L); L = fl.rest;
        if (t) add(it.topic, t[1]);   /* GRF KET: "R&W Part 1 – WS1: Daily life" */
        fl.topic.concat(info.topic).forEach(function (s) { add(it.topic, s); });
        /* tên điểm ngữ pháp ghi ở bài học (C. Grammar (conditional sentences)) đứng trước, rồi tới các ý ở cột Grammar chưa nằm trong tên đó */
        var gl = fl.g.map(function (s) { return s.charAt(0).toUpperCase() + s.slice(1); }), low = gl.join(' | ').toLowerCase();
        it.g = gl.concat(info.g.filter(function (s) { return low.indexOf(s.toLowerCase()) < 0; }));
        if (same) { it.g = same.g; it.topic = same.topic; }
        if (byDay[info.sameG]) it.g = byDay[info.sameG].g;
        if (byDay[info.sameT] && !it.topic.length) it.topic = byDay[info.sameT].topic;
        if (it.g.length > 4) { it.g = it.g.slice(0, 4); it.g[3] += ' …'; }
        it.g = it.g.map(function (s) { return cut(s, 70); });
        var hw = lines(seg.hw || []).map(function (s) { return s.replace(/^WB\s+(?=P\.?\s?\d)/i, ''); }).concat(lines(seg.hd || []).map(function (s, i) { return (i ? '' : 'Handout: ') + s; }));
        if (!title && L.length && L.every(function (s) { return /\bWB\b/.test(s) && !/\bSB\b/.test(s); })) {   /* buổi làm, sửa Workbook trên lớp */
          hw = L.concat(hw.map(function (s, i) { return (i ? '' : 'Homework: ') + s; })); L = [];
        }
        it.title = title; it.L = tight(L); it.book = book; it.hw = tight(hw);
      }
      if (n) byDay[n[0]] = it;
      items.push(it); days.push(it);
    });
    if (!days.length) return null;

    /* ----- lượt 2: chọn cột rồi dựng bảng ----- */
    /* trang ghi phần thi ngay ở bài học (KET, PET…) thì lấy ở đó; trang không ghi (Movers, Flyers, GRF) thì lấy theo bài tập online của Day */
    var nL = days.filter(function (it) { return it.pl.length; }).length, nTopic = days.filter(function (it) { return it.topic.length; }).length;
    days.forEach(function (it) { it.pt = tidy(nL >= days.length * 0.3 || it.pl.length ? it.pl : /\bTEST\b/i.test(it.title || '') ? [] : it.pw); });   /* buổi Mock test, Speaking test: bài tập online là bài ôn, không phải phần thi của buổi */
    var show = {
      wb: days.some(function (it) { return TYPE_A ? it.unit && it.unit.wb.length : it.hw.length; }),
      tp: TYPE_A ? nTopic > 0 : nTopic >= days.length * 0.2,
      gr: days.some(function (it) { return it.g.length; }),
      pt: days.filter(function (it) { return it.pt.length; }).length >= days.length * 0.15
    };
    var cols = [['DAY', 0], ['SB', TYPE_A ? 15 : show.tp ? 24 : 28]];
    if (show.wb) cols.push(['WB', TYPE_A ? 8 : 12]);
    if (show.tp) cols.push(['VOCAB TOPIC', TYPE_A ? 21 : 16]);
    if (show.gr) cols.push(['GRAMMAR', TYPE_A ? 22 : 26]);
    if (show.pt) cols.push(['EXAM PART', 13]);
    cols.push(['WS', 12]);
    var N = cols.length, sum = cols.reduce(function (a, c) { return a + c[1]; }, 0), O = el('table', 'lpv-o'), cg = el('colgroup');
    cols.forEach(function (c, i) { var x = el('col'); x.style.width = i ? (c[1] / sum * 94).toFixed(1) + '%' : '64px'; cg.appendChild(x); }); O.appendChild(cg);
    var tr = O.insertRow(), h = el('td', 'h1'), dv = el('div'), t1 = el('span', 't', name.toUpperCase() + ' – COURSE OUTLINE'), pb = el('button', 'lpv-pb', 'In Course outline');
    h.colSpan = N; if (lg) dv.appendChild(lg.cloneNode(true));
    t1.appendChild(el('small', '', 'SB: Student’s Book · WB: Workbook · WS: Online worksheets')); dv.appendChild(t1);
    pb.type = 'button'; pb.onclick = function () { printOutline(O, name); }; dv.appendChild(pb); h.appendChild(dv); tr.appendChild(h);
    tr = O.insertRow(); cols.forEach(function (c) { tr.appendChild(el('th', '', c[0])); });
    function links(cell, td) {   /* link trang bài tập của Day (bỏ danh sách từng bài, bỏ file PDF) */
      var n = 0;
      $$('a[href]', cell).forEach(function (a) {
        if (a.closest('ul, ol') || /\.pdf$/i.test(a.getAttribute('href'))) return;
        var s = tx(a).replace(/^📂\s*/, '').replace(/^(Online exercises|Worksheets|Open Day page)\s*/i, '') || 'Open', x = el('a', '', s);
        x.href = a.href; x.target = '_blank'; x.rel = 'noopener'; if (s.length <= 12) x.className = 'nw';   /* "Day 10-11" không xuống dòng giữa chừng */
        if (n++) td.appendChild(el('br')); td.appendChild(x);
      });
      return n;
    }
    var uU = null, uSb = null, uWb = null, lastG = null, lastGd = null, lastW = null, lastWs = null;
    items.forEach(function (it) {
      var o = O.insertRow();
      if (it.wide) {
        var c = el('td', it.wide, it.s); c.colSpan = N; if (it.small) c.appendChild(el('span', 'bkp', it.small)); o.appendChild(c);
        uU = uSb = uWb = lastG = lastGd = lastW = lastWs = null; return;
      }
      var od = el('td', 'od'), bt = el('button', '', it.day);
      bt.type = 'button'; bt.title = 'Open Day ' + it.day + ' in the lesson plan'; bt.onclick = function () { go(it.row); };
      od.appendChild(bt); o.appendChild(od);
      if (TYPE_A) {
        var u = it.unit, key = it.day.replace(/\s*[-–]\s*/, '-');
        if (u && u.perDay) { o.appendChild(pages(el('td'), u.per[key] ? [u.per[key]] : [])); if (show.wb) o.appendChild(pages(el('td'), u.wb)); }
        else if (uSb && uU === u) { uSb.rowSpan++; if (uWb) uWb.rowSpan++; }   /* trang sách ghi theo Unit: một ô chung cho các Day của Unit */
        else { uU = u; uSb = pages(el('td'), u ? u.sb : []); o.appendChild(uSb); uWb = show.wb ? pages(el('td'), u ? u.wb : []) : null; if (uWb) o.appendChild(uWb); }
      } else {
        var sb = text(el('td'), it.title, it.L, it.book);
        if (!show.tp && it.topic.length) { if (has(sb, 'no')) { sb.textContent = ''; sb.classList.remove('no'); } sb.appendChild(el('small', '', 'Vocab: ' + cut(it.topic.join(' · '), 70))); }
        o.appendChild(sb); if (show.wb) o.appendChild(text(el('td'), '', it.hw, ''));
      }
      if (show.tp) o.appendChild(list(el('td', 'tp'), it.topic.length ? [cut(it.topic.join(' · '), 80)] : []));
      if (show.gr) {
        if (it.gcell && it.gcell === lastG && lastGd) lastGd.rowSpan++;   /* một ô Grammar chung cho nhiều Day */
        else { lastGd = list(el('td', 'gr'), it.g); o.appendChild(lastGd); lastG = it.gcell; }
      }
      if (show.pt) o.appendChild(list(el('td', 'pt'), it.pt));
      if (it.wc && it.wc === lastW && lastWs) { lastWs.rowSpan++; return; }
      var ws = el('td', 'ws'), n = it.wc ? links(it.wc, ws) : 0;
      if (!n) { var s = it.wc ? tx(it.wc) : ''; ws.textContent = s && s.length < 40 ? s : '—'; if (ws.textContent === '—') ws.classList.add('no'); }
      $$('.tst', it.lc || it.row).forEach(function (x) { ws.appendChild(el('b', 'tst', tx(x).replace(/DAY\s*\d+\s*·\s*/i, ''))); });
      o.appendChild(ws); lastW = it.wc; lastWs = ws;
    });
    /* bề rộng cột theo lượng chữ: cột chữ dài thì rộng hơn, cột thưa (nhiều ô trống) thì hẹp lại */
    var G2 = grid(O), wt = cols.map(function (c) { return { v: [], all: 0, min: Math.max(c[0] === 'EXAM PART' ? 14 : 7, c[0].length + 1) }; });
    for (var r = 2; r < O.rows.length; r++) for (var j = 1; j < N; j++) {
      var td = G2[r][j]; if (!td || td.colSpan > 1 || (G2[r - 1] && G2[r - 1][j] === td)) continue;
      wt[j].all++; if (!has(td, 'no')) wt[j].v.push(size(td));
    }
    var wd = wt.map(function (x, j) {
      if (!j || !x.v.length) return j ? x.min : 0;
      x.v.sort(function (p, q) { return p - q; });
      var mean = x.v.reduce(function (p, q) { return p + q; }, 0) / x.v.length, hi = x.v[Math.min(x.v.length - 1, Math.floor(x.v.length * 0.85))];
      return Math.max(x.min, (mean + hi) / 2 * Math.sqrt(x.v.length / x.all));
    }), tot = wd.reduce(function (a, b) { return a + b; }, 0);
    /* mỗi cột có bề rộng tối thiểu (đủ cho "Listening Part 3", "Day 10-11", tên cột); phần còn lại chia theo lượng chữ */
    var least = { SB: 15, WB: 8, 'VOCAB TOPIC': 12, GRAMMAR: 17, 'EXAM PART': 13, WS: 9 }, mins = cols.map(function (c) { return least[c[0]] || 0; });
    wd = wd.map(function (x) { return Math.min(40, x / tot * 94); });
    for (var k = 0; k < 4; k++) {
      var fixed = 0, free = 0;
      wd.forEach(function (x, j) { if (!j) return; if (x <= mins[j]) { wd[j] = mins[j]; fixed += mins[j]; } else free += x; });
      wd = wd.map(function (x, j) { return !j || x <= mins[j] ? x : x * (94 - fixed) / free; });
    }
    wd.forEach(function (x, j) { if (j) cg.children[j].style.width = x.toFixed(1) + '%'; });
    var box = el('div', 'lp lpv-off'); box.id = 'lpv-outline'; box.appendChild(O);
    return box;
  }

  /* ---------- trang ---------- */
  function run() {
    if (run.done) return; run.done = 1;
    var main = $('main.frame'), lp = main && $('.lp', main), T = lp && $('table', lp);
    if (!T || !$('td.day', T)) return;
    var bang = buildAids(T), tu = VOCAB.indexOf(' ' + lpId() + ' ') >= 0, aids = bang || tu ? el('div', 'lpv-off') : null, plan = el('div'), bar = el('div', 'lpv-tabs'), tabs;
    plan.id = 'lpv-plan';
    if (bang) { bang.classList.remove('lpv-off'); aids.appendChild(bang); }
    if (tu) buildVocab(T, aids);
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
  /* link Mini Test: thẻ mới nhận luôn phiên đăng nhập của tab này nên không hỏi mật khẩu lớp (cambridge/assets/bank.js) */
  D.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href*="cambridge/bank/ket-compact/"]'); if (a) a.rel = 'opener'; }, true);
  if (D.readyState === 'loading') {
    D.addEventListener('readystatechange', function () { if (D.readyState === 'interactive') start(); });   /* trước các script defer (in-script.js) */
    D.addEventListener('DOMContentLoaded', function () { end(false); });
  } else end(false);
  window.addEventListener('load', function () { end(true); });
})();
