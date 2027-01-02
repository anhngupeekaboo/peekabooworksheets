/* Trang tổng: dữ liệu trung tâm (file QUAN LY TRUNG TAM) qua Apps Script, thay dần Peekaboo CRM.
   PKCenter.mount(wrap, EP, u, p): thêm thanh mục lên đầu wrap; mục đầu là nội dung sẵn có (Lớp & giao bài).
   Doanh thu, lương, chấm công: nhập thêm mã, kiểm tra ở Apps Script (không lưu mã trong trang). */
(function () {
  var el = function (t, a, k) {
    var e = document.createElement(t);
    for (var x in a || {}) { if (x === 'html') e.innerHTML = a[x]; else if (x.slice(0, 2) === 'on') e[x] = a[x]; else e.setAttribute(x, a[x]); }
    (k || []).forEach(function (c) { if (c != null) e.append(c.nodeType ? c : String(c)); });
    return e;
  };
  var vnd = function (n) { return n ? Number(n).toLocaleString('vi-VN') + ' đ' : '–'; };
  var vdate = function (s) { return s ? s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4) : ''; };
  var fold = function (s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase(); };
  var css = '.pkc-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0}.pkc-tabs button[aria-selected=true]{background:#33479C;color:#fff;border-color:#33479C}' +
    '.pkc-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:10px 0}.pkc-bar input,.pkc-bar select{font:inherit;padding:8px 12px;border:2px solid #d9dcef;border-radius:12px;background:#fff}' +
    '.pkc-t{width:100%;border-collapse:collapse;background:#fff;font-size:15px}.pkc-t th{background:#33479C;color:#fff;text-align:left;padding:8px;position:sticky;top:0}' +
    '.pkc-t td{border-bottom:1px solid #eceef7;padding:7px 8px;vertical-align:top}.pkc-t tr.c{cursor:pointer}.pkc-t tr.c:hover td{background:#fff8dc}.pkc-t td.n{text-align:right;white-space:nowrap}' +
    '.pkc-sc{overflow:auto;max-height:70vh;border-radius:14px;border:2px solid #eceef7}.pkc-k{display:flex;flex-wrap:wrap;gap:12px;margin:12px 0}' +
    '.pkc-k div{background:#fff;border:2px solid #eceef7;border-radius:16px;padding:12px 16px;min-width:150px}.pkc-k b{display:block;font-size:22px;color:#33479C}.pkc-k small{color:#777}' +
    '.pkc-no{color:#c0392b;font-weight:700}.pkc-m{color:#777;margin:6px 0}.pkc-lock{background:#fff;border:2px solid #eceef7;border-radius:16px;padding:18px;max-width:380px}' +
    '.pkc-dl{display:grid;grid-template-columns:150px 1fr;gap:6px 12px;margin:10px 0}.pkc-dl dt{color:#777}.pkc-dl dd{margin:0;font-weight:700}' +
    '.pkc-bars{display:grid;gap:4px;margin:10px 0}.pkc-bars div{display:grid;grid-template-columns:80px 1fr 1fr;gap:8px;align-items:center;font-size:13px}.pkc-bars i{display:block;height:12px;border-radius:6px}';

  function table(head, rows, onRow) {
    var tb = el('tbody');
    rows.forEach(function (r, i) {
      var tr = el('tr', onRow ? { class: 'c', tabindex: 0 } : {}, r.map(function (c) { return el('td', typeof c === 'object' && c && c.n != null ? { class: 'n' } : {}, [c && c.n != null ? c.n : c]); }));
      if (onRow) { tr.onclick = function () { onRow(i); }; tr.onkeydown = function (e) { if (e.key === 'Enter') onRow(i); }; }
      tb.append(tr);
    });
    return el('div', { class: 'pkc-sc' }, [el('table', { class: 'pkc-t' }, [el('thead', {}, [el('tr', {}, head.map(function (h) { return el('th', {}, [h]); }))]), tb])]);
  }
  function sel(label, opts, on) {
    var s = el('select', { 'aria-label': label }, [el('option', { value: '' }, [label])].concat(opts.map(function (o) { return el('option', { value: o }, [o]); })));
    s.onchange = on; return s;
  }
  function uniq(a) { return a.filter(function (x, i) { return x && a.indexOf(x) === i; }).sort(); }
  function months(list) { return uniq(list.map(function (x) { return (x.ngay || '').slice(0, 7); })).reverse(); }
  function mlabel(m) { return m ? m.slice(5) + '/' + m.slice(0, 4) : ''; }

  var HPAL = ['#00a884', '#6c5ce7', '#e17055', '#d63384', '#33479C', '#0984e3', '#A65F00', '#00897b', '#8e44ad', '#c0392b'];
  function gvCol(g) { var n = 0; String(g || '').split('').forEach(function (ch) { n = (n * 31 + ch.charCodeAt(0)) % 997; }); return HPAL[n % HPAL.length]; }
  function nick(t) { return PKTen.nk(t); }   /* tên để hiện, chỉ viết hoa chữ đầu (office/ten-vp.js) */
  function bare(t) { return PKTen.ho(t); }
  function shortLop(l) { var m = String(l || '').match(/^(.+?)_\d.*-([A-Z]{0,3}\d+)\s*$/i); return m ? m[1].replace(/[-_]+/g, ' ').trim() + ' ' + m[2] : String(l || ''); }
  function stText(t) { var f = fold(t).trim(); return f === 'not' ? 'Đang học' : f === 'done' ? 'Kết khoá' : /^ngh/.test(f) ? 'Nghỉ học' : t; }
  /* Văn phòng sửa được trang chi tiết bé như Tổng khi Apps Script từ bản v6 (có kiểm tra tên người sửa) */
  var NS0 = 'Chưa chọn tên người sửa.';
  function hsEdit(D) { return D.role === 'admin' || D.v >= 6; }
  function hsSt(h) { return h.off ? 'Nghỉ học' : stText(h.ttl); }
  function stKind(t) { t = fold(t); return /dang hoc|active/.test(t) ? 'ok' : /cho/.test(t) ? 'wait' : t ? 'stop' : ''; }
  var hcss = '.pkh-chips{display:flex;gap:6px;overflow:auto;margin:10px 0 4px;padding-bottom:2px}.pkh-chips button{all:unset;cursor:pointer;white-space:nowrap;background:#fff;border:2px solid #e5e8f5;border-radius:99px;padding:5px 13px;font-weight:800;font-size:13px;color:#33479C}.pkh-chips button[aria-pressed=true]{background:#33479C;color:#fff;border-color:#33479C}' +
    '.pkh-q{width:100%;font:inherit;font-weight:700;padding:11px 18px;border:0;border-radius:99px;background:#fff;box-shadow:0 3px 12px #33479c1a}' +
    '.pkh-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:12px}.pkh{position:relative;display:flex;gap:12px;align-items:center;background:#fff;border-radius:22px;padding:12px 14px;box-shadow:0 3px 12px #33479c14;border-left:7px solid var(--c);cursor:pointer;text-align:left}' +
    '.pkh:hover{box-shadow:0 5px 16px #33479c26}.pkh .av{width:46px;height:46px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;font-family:"Baloo 2",Nunito,sans-serif;font-weight:800;font-size:19px;color:#fff;background:var(--c);border:3px solid #fff;box-shadow:0 2px 6px #0002}' +
    '.pkh .t{flex:1;min-width:0}.pkh .nk{font-family:"Baloo 2",Nunito,sans-serif;color:var(--c);font-size:17px;font-weight:800;line-height:1.1}.pkh .nm{font-weight:900;font-size:15px}.pkh .ln{font-size:13px;color:#6b6784;font-weight:700;margin-top:2px}' +
    '.pkh .tg{margin-top:5px;display:flex;gap:5px;flex-wrap:wrap}.pkh .tag{border-radius:99px;padding:2px 9px;font-size:11.5px;font-weight:900}.pkh .ok{background:#E3F7EF;color:#00a884}.pkh .wait{background:#FFF1D6;color:#c27c00}.pkh .stop{background:#ECECF3;color:#777}.pkh .no{background:#FFE6E6;color:#d63031}' +
    '.pkh .call{width:40px;height:40px;border-radius:50%;background:#E3F7EF;display:flex;align-items:center;justify-content:center;font-size:19px;flex:none;text-decoration:none}';
  var dcss = '.pkd{border:0;padding:0;background:#FFF6DC;border-radius:26px;width:min(560px,calc(100vw - 20px));max-height:calc(100dvh - 24px);overflow:auto;color:#2b2840;font:16px/1.45 Nunito,sans-serif}.pkd::backdrop,.pkd-s::backdrop{background:rgba(31,45,110,.5)}' +
    '.pkd-in{padding:52px 14px 18px;display:grid;gap:12px}.pkd-in .pkh{padding:16px 14px}.pkd-x{all:unset;cursor:pointer;position:absolute;right:14px;top:10px;width:34px;height:34px;border-radius:50%;background:#fff;text-align:center;line-height:34px;font-weight:900;color:#33479C}.pkd-x:focus-visible{outline:3px solid #0984e3}' +
    '.pkd-b{background:#fff;border-radius:22px;padding:14px 16px;box-shadow:0 3px 12px #33479c14}.pkd h3{margin:0 0 8px;font:800 19px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:4px 10px}.pkd h3 small{font:800 13.5px Nunito,sans-serif;color:#6b6784}' +
    '.pkd dl{display:grid;grid-template-columns:112px 1fr;gap:5px 10px;margin:0}.pkd dt{color:#6b6784}.pkd dd{margin:0;font-weight:800;overflow-wrap:anywhere}.pkd-b>details{margin-top:8px}.pkd summary{cursor:pointer;font-weight:800;color:#33479C}.pkd-b>details dl{margin-top:8px}' +
    '.pkd-pg{height:10px;border-radius:9px;background:#ECEFF8;overflow:hidden}.pkd-pg i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#F5931E,#FFD84D)}.pkd-hw{list-style:none;margin:6px 0 0;padding:0}.pkd-hw li{display:flex;align-items:center;gap:11px;padding:8px 0;border-top:1px dashed #e5e8f5}.pkd-hw li>div{flex:1;min-width:0}.pkd-hw b,.pkd-hw small{display:block}.pkd-hw small{color:#6b6784;font-weight:700;font-size:13px}' +
    '.pkd-hw .ic{width:34px;height:34px;border-radius:10px;display:flex;align-items:center;justify-content:center;flex:none}.ic.y{background:#E3F7EF}.ic.n{background:#FFE6E6}.pkd-hw em{font:800 18px "Baloo 2",sans-serif}.pkd-hw em.y{color:#008a69}.pkd-hw em.m{color:#a86a00}.pkd-hw em.n{color:#d63031}.pkd-more{all:unset;cursor:pointer;font-weight:800;color:#33479C;padding:8px 0 0;text-decoration:underline}' +
    '.pkd-px{background:#FFF6D6;border:2px dashed #FFE08A;border-radius:18px;padding:10px 14px;margin-bottom:8px}.pkd-px summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:10px;color:#2b2840}.pkd-px summary::-webkit-details-marker{display:none}.pkd-px summary b{background:#33479C;color:#fff;border-radius:99px;padding:5px 13px;font-size:13.5px;white-space:nowrap}.pkd-px[open] summary b{opacity:.6}.pkd-px dl{margin-top:10px}.pkd-px dd{white-space:pre-line;font-weight:600}' +
    '.pkd-no{background:#F7F8FE;border:2px dashed #DDE1F2;border-radius:18px;padding:10px 14px;margin:0 0 8px;font-weight:800}.pkd-fb{font-weight:800;color:#33479C}.pkd-ok{margin:0;background:#E3F7EF;color:#00694f;font-weight:800;border-radius:16px;padding:10px 14px}' +
    '.pkd-act{display:flex;gap:10px}.pkd-act button{all:unset;box-sizing:border-box;cursor:pointer;flex:1;text-align:center;border-radius:20px;padding:13px 10px;font-weight:900}.pkd-act button:focus-visible{outline:3px solid #33479C;outline-offset:2px}.pkd-act button[disabled]{opacity:.45;cursor:default}.pkd-act .mv{background:#EAF2FF;border:2px solid #A9C8F5;color:#0668b8}.pkd-act .off{background:#FFE6E6;border:2px solid #F3B4B4;color:#c02626}.pkd-act .back{background:#E3F7EF;border:2px solid #9adfc8;color:#00694f}' +
    '.pkd-act .no{flex:.5;background:#ECEFF8;color:#6b6784}.pkd-act .yes{background:#0874c9;color:#fff}.pkd-act .red{background:#c92a2a}' +
    '.pkd-s{border:0;margin:auto auto 0;width:min(560px,100vw);box-sizing:border-box;max-width:100vw;max-height:calc(100dvh - 40px);overflow:auto;border-radius:28px 28px 0 0;padding:20px 16px 22px;color:#2b2840;font:16px/1.45 Nunito,sans-serif}.pkd-s h3{font-size:22px}.pkd-s .pkh-q{box-sizing:border-box;background:#F7F8FE;margin:2px 0 10px}.pkd-s p{margin:6px 0 10px}' +
    '.pkd-l{display:grid;gap:8px;max-height:min(38dvh,330px);overflow:auto}.pkd-l label{display:flex;align-items:center;gap:13px;border:2px solid #E5E8F5;border-radius:18px;padding:9px 13px;cursor:pointer}.pkd-l label:has(input:checked){border-color:#0984e3;background:#EAF2FF}.pkd-l input{width:21px;height:21px;accent-color:#0984e3;flex:none}.pkd-l b,.pkd-l small{display:block}.pkd-l small{color:#6b6784;font-weight:700}' +
    '.pkd-sum{display:flex;align-items:center;justify-content:space-between;gap:8px;background:#F7F8FE;border-radius:18px;padding:10px 12px;margin-top:10px;text-align:center}.pkd-sum[hidden]{display:none}.pkd-sum div{flex:1}.pkd-sum b,.pkd-sum small{display:block}.pkd-sum small{font-weight:900}.pkd-sum .dn{color:#c92a2a}.pkd-sum .up{color:#008060}' +
    '.pkd-fee h3 em{font:800 14.5px Nunito,sans-serif;border-radius:99px;padding:3px 11px}.pkd-fee h3 em.n{background:#FFE6E6;color:#c02626}.pkd-fee h3 em.y{background:#E3F7EF;color:#00694f}.pkd-ln div{display:flex;justify-content:space-between;gap:10px;padding:4px 0}.pkd-ln span{color:#6b6784}.pkd-ln .sum{border-top:2px dashed #E5E8F5;margin-top:4px;padding-top:8px}.pkd-ln .sum b{color:#33479C;font-size:18px}' +
    '.pkd-debt{margin:8px 0 0;background:#FFF1D6;color:#8a5600;font-weight:800;border-radius:14px;padding:8px 12px}.pkd-pay .pkd-hw em{font-size:16px;white-space:nowrap}.pkd-f3{flex-wrap:wrap;margin-top:12px}.pkd-f3 button{padding:11px 8px}.pkd-f3 .yes{flex:2}.pkd-act .up{flex:1 1 100%;background:#FFF1D6;border:2px solid #FFD27A;color:#8a5600}' +
    '.pkd-f{display:block;margin:0 0 10px;min-width:0;flex:1}.pkd-f span{display:block;font-weight:800;color:#6b6784;font-size:14px;margin-bottom:3px}.pkd-f input,.pkd-f select,.pkd-f textarea{box-sizing:border-box;width:100%;min-width:0;font:800 17px Nunito,sans-serif;color:#2b2840;padding:11px 14px;border:2px solid #E5E8F5;border-radius:16px;background:#F7F8FE}.pkd-f input:focus,.pkd-f select:focus,.pkd-f textarea:focus{outline:0;border-color:#0984e3;background:#fff}.pkd-2{display:flex;gap:10px}@media(min-width:700px){.pkd-s{margin:auto;border-radius:28px}}';
  var tcss = 'h2.pkn-h{font:800 27px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C;margin:16px 0 12px}h2.pkn-h small{font:800 15px Nunito,sans-serif;color:#6b6784;margin-left:10px}.pkn-al{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;background:#d62828;color:#fff;border-radius:20px;padding:12px 18px;margin-bottom:14px;font:800 17px Nunito,sans-serif}.pkn-al span,.pkn-al b+button{margin-left:auto}.pkn-al button{all:unset;cursor:pointer;background:#fff;color:#b71c1c;border-radius:99px;padding:7px 15px;font-weight:900;font-size:14px}.pkn-al button:focus-visible{outline:3px solid #FFD84D}' +
    '.pkn-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:14px;align-items:start;font:16px/1.4 Nunito,sans-serif;color:#2b2840}.pkn{background:#fff;border-radius:22px;border-top:7px solid var(--c);box-shadow:0 3px 12px #33479c14;overflow:hidden}.pkn.kr{--c:#d62828;--l:#FFE6E6;--t:#b71c1c;box-shadow:0 0 0 3px #ffb3b3}.pkn.ky{--c:#F5A623;--l:#FFF1D6;--t:#8a5600}.pkn.kg{--c:#00a884;--l:#E3F7EF;--t:#00694f}' +
    '.pkn-c{all:unset;box-sizing:border-box;display:block;width:100%;cursor:pointer;padding:13px 16px}.pkn-c:focus-visible{outline:3px solid #33479C;outline-offset:-4px;border-radius:18px}.pkn-t,.pkn-f{display:flex;justify-content:space-between;gap:8px}.pkn-t b{display:block;font:800 19px/1.15 "Baloo 2",Nunito,sans-serif;color:#33479C}.pkn small{display:block;color:#6b6784;font-weight:700;font-size:13px}.pkn em{font:900 12.5px Nunito,sans-serif;background:var(--l);color:var(--t);border-radius:99px;padding:5px 10px;height:max-content;white-space:nowrap}' +
    '.pkn-p{display:block;height:9px;border-radius:9px;background:#ECEFF8;margin:12px 0 8px;overflow:hidden}.pkn-p i{display:block;height:100%;background:var(--c)}.pkn-f{font-weight:700}.pkn-f b{font-weight:900}.pkn-x{display:block;color:#33479C;font-weight:800;font-size:13.5px;margin-top:6px}.pkn ul{list-style:none;margin:0;padding:0 16px 10px}.pkn li{display:flex;align-items:center;gap:6px;border-top:1px dashed #e5e8f5;padding:8px 0}.pkn-w{all:unset;cursor:pointer;flex:1;min-width:0}.pkn-w b{font-weight:900}.pkn-w:focus-visible,.pkn-b:focus-visible{outline:3px solid #33479C;outline-offset:2px;border-radius:12px}.pkn-w .dn{color:#00694f}' +
    '.pkn-b{all:unset;cursor:pointer;background:#EAF2FF;color:#0668b8;border-radius:99px;padding:8px 11px;font-weight:900;font-size:13.5px;white-space:nowrap}.pkn-b.do{background:#d62828;color:#fff}.pkn-b.xa{background:#E3F7EF;color:#00694f}.pkd-s textarea{box-sizing:border-box;width:100%;font:600 15.5px/1.5 Nunito,sans-serif;color:#2b2840;border:2px solid #E5E8F5;border-radius:16px;background:#F7F8FE;padding:12px 14px;margin-bottom:10px;resize:vertical}.pkn-z{flex:1;box-sizing:border-box;text-align:center;border-radius:20px;padding:13px 10px;font-weight:900;background:#0068ff;color:#fff;text-decoration:none}' +
    'h2.pkn-h small{display:inline-block;white-space:nowrap}.pkn-cu{margin-top:16px;padding:12px 16px}.pkn-cu summary{cursor:pointer;font-weight:900;font-size:17px;color:#33479C}.pkn-cu summary:focus-visible{outline:3px solid #33479C;outline-offset:3px;border-radius:8px}.pkn-cu ul{padding:0}.pkn-b[hidden]{display:none}.pkn-2{display:grid;grid-template-columns:minmax(0,1fr) 290px;gap:0 22px;align-items:start}.pkn-2:has(.pkn-ben[hidden]){grid-template-columns:minmax(0,1fr)}.pkn-ben{position:sticky;top:12px}.pkn-ben[hidden]{display:none}.pkn-m{padding:4px 0 14px;font:16px/1.4 Nunito,sans-serif;color:#2b2840}.pkn-m ul{padding-bottom:4px;max-height:calc(100vh - var(--cao,12px) - 170px);overflow:auto}.pkn-m li{display:block;padding:10px 0}.pkn-m li:first-child{border:0}.pkn-m .pkn-w{display:block}.pkn-m>.pkn-b{margin:6px 0 0 16px}.pkn-dg{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px}.pkn-d{font-weight:900;font-size:13px;background:#ECEFF8;color:#33479C;border-radius:99px;padding:4px 10px}.pkn-d.nay{background:#E3F7EF;color:#00694f}.pkn-s{font-weight:900;color:#00694f;white-space:nowrap}@media(max-width:900px){.pkn-2{grid-template-columns:minmax(0,1fr)}.pkn-ben{position:static;order:-1}.pkn-m ul{max-height:270px}}';
  var mcss = '.pkn li{flex-wrap:wrap}.pkm{all:unset;cursor:pointer;flex:1 1 100%;box-sizing:border-box;font:800 13px/1.35 Nunito,sans-serif;border-radius:12px;padding:6px 11px;background:#F4F5FB;color:#5a5672}.pkm.th{background:#EFE9FF;color:#5533b8}.pkm:focus-visible{outline:3px solid #33479C;outline-offset:1px}.pkm i{font-style:normal;float:right;opacity:.75;margin-left:8px}' +
    '.pkm-s{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:4px 0 12px}.pkm-s button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;border:2px solid #E5E8F5;border-radius:18px;padding:12px 8px;font-weight:900;color:#5a5672}.pkm-s button[aria-pressed=true]{border-color:#33479C;background:#33479C;color:#fff}.pkm-s button:focus-visible{outline:3px solid #0984e3;outline-offset:2px}' +
    '.pkm-k{list-style:none;margin:0 0 10px;padding:4px 14px;background:#F7F8FE;border-radius:16px}.pkm-k li{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-top:1px dashed #dfe3f3;font-weight:700}.pkm-k li:first-child{border:0}.pkm-k .ok{color:#00694f}.pkm-k .no{color:#c02626}.pkh .thg{background:#EFE9FF;color:#5533b8}.pkd-fee .pkm{display:block;margin-top:10px;padding:9px 13px;font-size:14.5px}';
  var THANG = '(thu theo tháng)';
  var CU_TU = '2026-09-24';   /* mốc tính nợ khoá cũ: xem cuList */
  var lcss = '.pkl .pkd-act.ph button,.pkd .pkd-act.ph button{background:#FFDF5A;border:2px solid #33479C;color:#1f2a5a}.pkl{background:#fff;border-radius:22px;border-top:7px solid var(--c);box-shadow:0 3px 12px #33479c14;padding:13px 16px 14px;display:flex;flex-direction:column;gap:9px}.pkl.ks{box-shadow:0 0 0 3px #FFD27A}.pkl.kh{box-shadow:0 0 0 3px #ffb3b3}.pkl.kd{opacity:.82}.pkl-t{all:unset;cursor:pointer;display:flex;justify-content:space-between;gap:8px;align-items:flex-start}.pkl-t:focus-visible{outline:3px solid #33479C;outline-offset:3px;border-radius:10px}' +
    '.pkl-t b{display:block;font:800 20px/1.15 "Baloo 2",Nunito,sans-serif;color:#33479C}.pkl-t small,.pkl-i{color:#6b6784;font-weight:700;font-size:13.5px}.pkl-t em{font:900 12.5px Nunito,sans-serif;border-radius:99px;padding:5px 10px;white-space:nowrap;background:#E3F7EF;color:#00694f}.ks .pkl-t em{background:#FFF1D6;color:#8a5600}.kh .pkl-t em{background:#FFE6E6;color:#b71c1c}.kd .pkl-t em{background:#ECECF3;color:#666}' +
    '.pkl .pkn-p{margin:0}.pkl-i{display:flex;flex-wrap:wrap;gap:3px 14px}.pkl-i .no{color:#c02626}.pkl .pkd-act{margin-top:auto}.pkl .pkd-act button{padding:10px 6px;font-size:14.5px}.pkl .pkd-act .up{flex:1.35}.pkl-h{list-style:none;margin:0 0 10px;padding:0;display:grid;gap:6px;max-height:min(34dvh,290px);overflow:auto}.pkl-h label{display:flex;align-items:center;gap:11px;border:2px solid #E5E8F5;border-radius:14px;padding:7px 12px;cursor:pointer}.pkl-h label:has(input:checked){border-color:#0984e3;background:#EAF2FF}' +
    '.pkl-h input{width:20px;height:20px;accent-color:#0984e3;flex:none}.pkl-h b{flex:1;min-width:0}.pkl-h b small{color:#6b6784;font-weight:700}.pkl-h em{font:800 12.5px Nunito,sans-serif;color:#c02626;white-space:nowrap}.pkl-new{background:#E3F7EF;color:#00694f;border-radius:16px;padding:10px 14px;margin:0 0 10px;font-weight:800;overflow-wrap:anywhere}.pkl-new small{display:block;font-weight:700}.pkl-ck{display:flex;gap:10px;align-items:center;font-weight:800;margin:4px 0 8px}.pkl-ck input{width:20px;height:20px;accent-color:#0984e3}';
  /* 📋 Danh sách lớp: thanh lọc ngang, nút in vuông nhỏ trên thẻ lớp */
  var fcss = '.pkf{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr auto;gap:12px;align-items:end;background:#fff;border-radius:20px;padding:14px 16px;margin:14px 0 12px;box-shadow:0 3px 12px #33479c14}.pkf label{min-width:0}.pkf label span{display:block;font:800 14px Nunito,sans-serif;color:#5f5b78;margin:0 0 3px 4px}.pkf input,.pkf select{box-sizing:border-box;width:100%;height:46px;font:700 16px Nunito,sans-serif;color:#2b2840;border:2px solid #d5d9ee;border-radius:14px;background:#fff;padding:0 12px}.pkf .on{background:#FFF3B8;border-color:#d9ab00}' +
    '.pkf button{height:46px;border:0;border-radius:14px;background:#33479C;color:#fff;font:900 16px Nunito,sans-serif;padding:0 20px;white-space:nowrap;cursor:pointer}.pkf :focus-visible,.pkf-x:focus-visible,.pkl-in:focus-visible,.pkf-h button:focus-visible{outline:3px solid #0984e3;outline-offset:2px}.pkf-i{display:flex;flex-wrap:wrap;gap:0 14px;align-items:center;margin:4px 0}.pkf-x{border:0;background:none;color:#a53a1e;font:800 16px Nunito,sans-serif;text-decoration:underline;min-height:40px;cursor:pointer}.pkf-x[hidden]{display:none}.pkf-0{grid-column:1/-1;background:#fff;border-radius:20px;padding:24px;text-align:center;font-weight:800;margin:0}' +
    '.pkl-d{display:flex;gap:8px;align-items:flex-start}.pkl-d .pkl-t{flex:1;min-width:0}.pkl-in{box-sizing:border-box;flex:none;width:38px;height:38px;padding:0;border:2px solid #33479C;border-radius:9px;background:#FFDF5A;font-size:18px;line-height:1;cursor:pointer}.pkf-h{display:grid;gap:5px}.pkf-h button{all:unset;box-sizing:border-box;cursor:pointer;background:#FFF3B8;border-radius:12px;padding:8px 12px;font:700 14.5px/1.35 Nunito,sans-serif}' +
    '@media(max-width:900px){.pkf{grid-template-columns:1fr 1fr}.pkf label:first-child,.pkf button{grid-column:1/-1}}';
  /* thứ tự lên cấp và khoá cuối của mỗi cấp (không ghi = C) */
  var NEXT = { TINYKIDS: 'SMARTKIDS', SMARTKIDS: 'PRE STARTERS', SUPERKIDS: 'STARTERS', 'PRE STARTERS': 'STARTERS', STARTERS: 'GRF STARTERS', 'GRF STARTERS': 'MOVERS', MOVERS: 'GRF MOVERS', 'GRF MOVERS': 'FLYERS', FLYERS: 'GRF FLYERS', 'GRF FLYERS': 'KET', KET: 'PET', 'GRF KET': 'PET', PET: 'FCE', 'GRF PET': 'FCE' }, CUOI = { TINYKIDS: 'A', SUPERKIDS: 'B', 'PRE STARTERS': 'B' };
  var ecss = '.pke-ed.pke-x{background:#FFEDED;border-color:#f3b4b4;color:#b71c1c}.pke-xd{all:unset;box-sizing:border-box;cursor:pointer;display:block;margin:10px auto 0;padding:9px 16px;font:800 15px/1.3 Nunito,sans-serif;color:#b71c1c;text-decoration:underline}.pke-xd:focus-visible{outline:3px solid #33479C;border-radius:10px}.pke-be{background:#FFF3B8;border-radius:14px;padding:10px 14px;margin:8px 0 10px}.pke-be b,.pke-be small{display:block}.pke-be small{font-weight:700;color:#5f5b78}.pke-y{margin:0 0 12px;padding:0 0 0 20px;font-weight:700;line-height:1.5}' +
    '.pke-add,.pke-ed{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;font:900 14.5px/1.3 Nunito,sans-serif;white-space:nowrap}.pke-add{background:#E3F7EF;border:2px solid #9adfc8;color:#00694f;border-radius:20px;padding:10px 18px}.pke-ed{background:#EAF2FF;border:2px solid #A9C8F5;color:#0668b8;border-radius:99px;padding:7px 12px;flex:none}.pkh .pke-ed{width:40px;height:40px;padding:0;line-height:36px}' +
    '.pke-add:focus-visible,.pke-ed:focus-visible,.pke-o:focus-visible{outline:3px solid #33479C;outline-offset:2px}.pke-add[disabled],.pke-ed[disabled]{opacity:.45;cursor:default}.pkd-b>.pke-add{display:block;margin:8px 0 6px}.pke h3{margin:0 0 10px}@media(max-width:480px){.pke .pkd-2{flex-wrap:wrap;gap:0 10px}.pke .pkd-2>.pkd-f{flex:1 1 130px}}';
  var OLD = 'Cần triển khai bản Apps Script mới để dùng phần này.';
  function mount(wrap, EP, u, p, opt) {
    opt = opt || {};
    var st = document.createElement('style'); st.textContent = css; document.head.append(st);
    var first = el('div'); while (wrap.firstChild) first.append(wrap.firstChild);
    var tabs = el('div', { class: 'pkc-tabs', role: 'tablist' }), panel = el('div');
    wrap.append(tabs, panel);
    var D = null, loading = null, ma = '';   /* ma: mã Doanh thu vừa nhập đúng, chỉ giữ trong lần mở trang này */
    var AD = u === 'Tổng';   /* Admin: mở Doanh thu, Chấm công không hỏi mã */
    function load(withPin) {
      loading = fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'center', gv: u, pw: p, pin: withPin || '', dt: AD && withPin === '' ? 1 : undefined }) })
        .then(function (r) { return r.json(); });
      return loading;
    }
    var T = [['Lớp & giao bài', function () { panel.append(first); }], ['Học sinh', hsTab], ['Lớp', lopTab], ['Giáo viên', gvTab], ['Chương trình', ctTab], ['Chấm công', ccTab, 1], ['Doanh thu', dtTab, 1], ['Thu học phí', thuTab], ['Chi phí', chiTab]], TH = null;
    function go(i) {
      Array.prototype.forEach.call(tabs.children, function (b, k) { b.setAttribute('aria-selected', String(k === i)); });
      panel.textContent = '';
      if (i === 0) return T[0][1]();
      if (T[i][2] && !(D && D.fin)) { if (!AD) return lock(i); D = null; load(''); }
      if (D) return T[i][1]();
      panel.append(el('p', { class: 'pkc-m' }, ['Đang tải dữ liệu trung tâm…']));
      (loading || load()).then(function (j) {
        if (!j.ok) { panel.textContent = ''; panel.append(el('p', { class: 'pkc-no' }, [j.error === 'missing name' ? 'Apps Script chưa cập nhật bản mới, cần triển khai lại (Deploy) để mở mục này.' : j.error || 'Không tải được dữ liệu.'])); loading = null; return; }
        D = j; panel.textContent = ''; T[i][1]();
      }).catch(function () { loading = null; panel.textContent = ''; panel.append(el('p', { class: 'pkc-no' }, ['Không kết nối được. Thử lại sau ít phút.'])); });
    }
    function lock(i) {
      var inp = el('input', { type: 'password', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'Mã doanh thu' }), msg = el('p', { class: 'pkc-no', role: 'alert' });
      var f = el('form', { class: 'pkc-lock' }, [el('h3', {}, ['🔒 ' + T[i][0]]), el('p', {}, ['Mục này cần nhập mã riêng.']), inp, ' ', el('button', { class: 'btn', type: 'submit' }, ['Mở']), msg]);
      f.onsubmit = function (e) {
        e.preventDefault(); msg.textContent = 'Đang kiểm tra…';
        var thu = inp.value.trim();
        load(thu).then(function (j) {
          if (!j.ok) { loading = null; msg.textContent = j.pinError ? (/quá 5 lần/.test(j.pinError) ? 'Sai quá 5 lần, đợi 15 phút rồi thử lại.' : 'Sai mã.') : (j.error || 'Lỗi.'); return; }
          D = j; ma = thu; inp.value = ''; go(i);
        }).catch(function () { loading = null; msg.textContent = 'Không kết nối được.'; });
      };
      panel.append(f); inp.focus();
    }
    T.forEach(function (t, i) {
      var b = el('button', { class: 'pill', type: 'button', role: 'tab' }, [(t[2] ? '🔒 ' : '') + t[0]]);
      b.onclick = function () { go(i); }; tabs.append(b);
    });
    /* mỗi lần mở trang: chép khoản thu, chi mới sang file phụ (chạy sau khi dữ liệu chính đã về) */
    (loading || load()).then(function (j) { if (j.ok && j.v >= 8) PKChi.phu(EP, u, p); }, function () {});
    if (opt.onData) (loading || load()).then(function (j) { if (j.ok) { D = j; opt.onData(j); } else { loading = null; opt.onData(null, j.error); } }, function () { loading = null; opt.onData(null, 'net'); });
    addEventListener('pk-lop-moi', function () { if (D) taiLai(); else loading = null; });   /* Lịch dạy vừa tạo lớp bổ trợ */
    if (opt.onThu) (loading || load()).then(function (j) { if (j.ok) { D = D || j; thuLoad(); } }, function () {});
    go(0);
    return dang = { tim: tim, nguoi: nguoi, hs: tuO, go: go, tabs: tabs, panel: panel, names: T.map(function (t) { return t[0]; }) };

    /* 🔍 học sinh cho kính lúp (search/search.js): bấm tên bé thì mở thẻ của bé */
    function nguoi() {   /* giáo viên, nhân viên văn phòng và các lớp không còn trong danh sách đang dạy */
      return tim().then(function (x) { return x && { gv: uniq(D.gv.map(function (g) { return g.ten.trim(); }).filter(Boolean)), vp: uniq(D.vp.map(function (v) { return v.ten.trim(); }).filter(Boolean)), lop: D.lop }; });
    }
    function tim() {
      return (D ? Promise.resolve(D) : loading || load()).then(function (j) {
        if (!j.ok) return null; D = D || j;
        return D.hs.slice().reverse().map(function (h) {
          return { t: PKTen.du(h.ten), s: [lopName(lopOf(h.lop), h.lop), h.gv, hsSt(h)].filter(Boolean).join(' · '), k: [h.sdt, h.ph, h.lop].join(' '), f: function () { cssHs(); hsCard(h, function () {}); } };
        });
      });
    }
    /* ---- Học sinh: thẻ từng bé (nickname to, lớp · cô, nhãn tình trạng, nút gọi phụ huynh) ---- */
    function hsTags(h) {
      var t = hsSt(h), tags = [];
      if (t) tags.push(el('span', { class: 'tag ' + stKind(t) }, [t]));
      if (cheOf(h)) tags.push(el('span', { class: 'tag thg' }, ['📆 Thu theo tháng']));
      if (h.con > 0) tags.push(el('span', { class: 'tag no' }, ['💸 Còn nợ']));
      return tags;
    }
    function hsTab() {
      cssOnce('pkm-css', mcss);
      if (!document.getElementById('pkh-css')) { var st2 = el('style', { id: 'pkh-css' }); st2.textContent = hcss; document.head.append(st2); }
      var all = function () { return D.hs.slice().reverse(); }, hs = all(), q = el('input', { type: 'search', class: 'pkh-q', placeholder: '🔍 Tìm tên, nickname, SĐT, lớp…', 'aria-label': 'Tìm học sinh' });
      var fg = sel('Giáo viên', uniq(hs.map(function (h) { return h.gv; })), draw), fl = el('select', { 'aria-label': 'Lớp' }), cur = '';
      fg.onchange = function () { lopOpts(); draw(); }; fl.onchange = draw; lopOpts();
      var ST = uniq(hs.map(hsSt)).sort(function (a, b) { return (stKind(a) === 'ok' ? 0 : stKind(a) === 'wait' ? 1 : 2) - (stKind(b) === 'ok' ? 0 : stKind(b) === 'wait' ? 1 : 2); }), chips = el('div', { class: 'pkh-chips', role: 'group', 'aria-label': 'Lọc' });
      [['', 'Tất cả']].concat(ST.map(function (t) { return [t, t]; })).concat([['$no', '💸 Còn nợ']]).forEach(function (c) {
        var b = el('button', { type: 'button', 'aria-pressed': String(c[0] === cur) }, [c[1]]);
        b.onclick = function () { cur = c[0]; Array.prototype.forEach.call(chips.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); }); draw(); };
        chips.append(b);
      });
      var box = el('div', { class: 'pkh-list' }), info = el('p', { class: 'pkc-m' });
      q.oninput = draw;
      cssOnce('pke-css', ecss);
      panel.append(q, chips, el('div', { class: 'pkc-bar' }, [fg, fl, nutThem(null, function (h, t) { lopOpts(); draw(); hsCard(h, draw, false, t); }, '➕ Thêm học sinh mới')]), D.v >= 7 ? '' : el('p', { class: 'pkc-m' }, ['Thêm và sửa học sinh: ' + OLD]), info, box);
      /* lọc theo lớp: lớp đang mở lên trước, lớp đã kết khoá nằm nhóm dưới; đã chọn giáo viên thì chỉ hiện lớp của cô đó */
      function lopOpts() {
        var was = fl.value, n = {}, A = [], B = [], opt = function (o) { return el('option', { value: o[0] }, [o[1]]); }, by = function (a, b) { return a[1].localeCompare(b[1], 'vi', { numeric: true }); };
        hs.forEach(function (h) { var k = h.lop.trim(); if (k && (!fg.value || h.gv === fg.value)) n[k] = (n[k] || 0) + (h.off ? 0 : 1); });
        Object.keys(n).forEach(function (k) { var L = lopOf(k), mo = L && /^not$/i.test(L.tt.trim()); (mo ? A : B).push([k, lopName(L, k) + (L && L.gv && !fg.value ? ' · ' + L.gv : '') + ' (' + n[k] + ' bé)']); });
        fl.textContent = ''; fl.append(el('option', { value: '' }, ['Tất cả lớp']));
        if (A.length) fl.append(el('optgroup', { label: 'Lớp đang mở' }, A.sort(by).map(opt))); if (B.length) fl.append(el('optgroup', { label: 'Lớp đã kết khoá' }, B.sort(by).map(opt)));
        fl.value = n[was] != null ? was : '';
      }
      function draw() {
        var s = fold(q.value.trim()), list = all().filter(function (h) {
          return (!s || fold(h.ten + ' ' + h.sdt + ' ' + h.lop + ' ' + h.ph).indexOf(s) >= 0) && (!fg.value || h.gv === fg.value) && (!fl.value || h.lop.trim() === fl.value) && (!cur || (cur === '$no' ? h.con > 0 : hsSt(h) === cur));
        });
        info.textContent = list.length + ' bé · bấm vào thẻ để xem chi tiết' + (list.length > 300 ? ' · hiện 300 bé đầu, gõ để lọc thêm' : '');
        box.textContent = '';
        list.slice(0, 300).forEach(function (h) {
          var nk = nick(h.ten), nm = bare(h.ten), tags = hsTags(h);
          var call = h.sdt ? el('a', { class: 'call', href: 'tel:' + String(h.sdt).replace(/[^\d+]/g, ''), 'aria-label': 'Gọi phụ huynh ' + (h.ph || '') }, ['📞']) : null;
          if (call) call.onclick = function (e) { e.stopPropagation(); };
          var c = el('div', { class: 'pkh', role: 'button', tabindex: 0, style: '--c:' + gvCol(h.gv) }, [
            el('div', { class: 'av' }, [(nk || nm).charAt(0)]),
            el('div', { class: 't' }, [nk ? el('div', { class: 'nk' }, [nk]) : null, el('div', { class: 'nm' }, [nm]), el('div', { class: 'ln' }, ['🏫 ' + lopName(lopOf(h.lop), h.lop) + (h.gv ? ' · ' + h.gv : '')]), h.off && h.ld ? el('div', { class: 'ln' }, ['⏸️ ' + h.ld.t]) : null, tags.length ? el('div', { class: 'tg' }, tags) : null]),
            nutSua(h, draw), call]);
          c.onclick = function () { hsCard(h, draw); }; c.onkeydown = function (e) { if (e.key === 'Enter' && e.target === c) hsCard(h, draw); };
          box.append(c);
        });
      }
      draw();
    }
    /* ---- 💰 Thu Học Phí: lớp đang mở còn bé chưa đóng đủ, đếm ngày từ buổi học đầu tiên; quá 10 ngày thì đỏ ---- */
    function lk(s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
    function kgOf(l) { var k = lk(l), f = function (x) { return TH.kg.filter(function (c) { return lk(c.lop) === x; })[0]; }; return f(k) || f(k.replace(/^GRF/, '')) || f('GRF' + k); }
    /* Hai lớp có thể trùng tên trên Lịch dạy (vd STARTERS C47 khoá trước của cô khác): Lịch dạy cho ngày sớm hơn hẳn Ngày học 1 trong DS CHUONG TRINH thì đó là buổi của lớp cũ, lấy Ngày học 1 */
    function kgLop(L) { var g = kgOf(L.lich); return g && L.d1 && Date.parse(L.d1) - Date.parse(g.d) > 30 * 864e5 ? { lop: g.lop, d: L.d1, som: 0 } : g; }
    function thuLoad() {
      return api({ type: 'thu_hp' }).then(function (j) { if (!j.ok) return j.error === 'missing name' ? OLD : j.error || 'Không tải được.'; TH = j; thuCount(); return ''; })
        .catch(function () { return 'Không kết nối được. Thử lại sau ít phút.'; });
    }
    /* ---- chế độ thu: toàn bộ (mặc định) hoặc theo tháng. Chia đều số phải thu, làm tròn lên 10.000 đ, kỳ cuối lấy phần còn lại; tiền đã đóng trừ dần từ kỳ đầu ---- */
    function cheOf(h) { return TH && TH.che ? TH.che[h.ten + '|' + h.lop] : null; }
    function addMon(s, k) { var y = +s.slice(0, 4), m = +s.slice(5, 7) - 1 + k, last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); return new Date(Date.UTC(y, m, Math.min(+s.slice(8, 10), last))).toISOString().slice(0, 10); }
    function planOf(h, c) {
      var step = Math.ceil(h.phai / c.n / 1e4) * 1e4, da = h.phai - h.con, K = [], cum = 0;
      for (var k = 0; k < c.n; k++) { var t = k === c.n - 1 ? h.phai - cum : Math.min(step, h.phai - cum); cum += t; if (t > 0) K.push({ k: k + 1, d: addMon(c.tu, k), tien: t, con: Math.max(0, Math.min(t, cum - da)) }); }
      var no = K.filter(function (x) { return x.con > 0; }), den = no.filter(function (x) { return x.d <= TH.nay; });
      return { K: K, n: K.length, ky: no[0], den: den, tien: den.reduce(function (a, x) { return a + x.con; }, 0) };
    }
    function kyText(M) { return !M.ky ? 'đã đóng đủ' : M.den.length > 1 ? M.den.length + ' kỳ đến hạn' : 'kỳ ' + M.ky.k + '/' + M.n + (M.den.length ? ' đến hạn ' : ' thu ngày ') + vdate(M.ky.d).slice(0, 5); }
    /* Tài khoản riêng: không hiện ô tên, tự lấy theo tài khoản. Tài khoản Văn phòng dùng chung: lần nào sửa cũng phải chọn tên. Tài khoản Tổng: null */
    function vpSel() { return PKVP.khoa(el('select', { required: '' }, [el('option', { value: '' }, ['Chọn tên…'])].concat(D.vp.map(function (v) { return v.ten.trim(); }).filter(Boolean).map(function (t) { return el('option', { value: t }, [PKVP.full(t)]); })))); }
    function nguoiSua() {
      if (D.role === 'admin') return null;
      var s = vpSel();
      return { box: el('label', { class: 'pkd-f' }, [el('span', {}, ['Người sửa (bắt buộc)']), s]), ok: function () { if (!s.value) s.focus(); return !!s.value; }, add: function (o) { o.ns = s.value; o.nsTen = PKVP.full(s.value); return o; } };
    }
    /* bảng chọn chế độ thu của 1 bé; dùng ở tab Thu Học Phí và trang chi tiết bé */
    function modeSheet(h, d0, done) {
      cssOnce('pkd-css', dcss); cssOnce('pkm-css', mcss);
      var ng = nguoiSua(), cu = cheOf(h), th = !!cu, L = lopOf(h.lop), nk = nick(h.ten) || bare(h.ten);
      var b1 = el('button', { type: 'button' }, ['💵 Thu toàn bộ']), b2 = el('button', { type: 'button' }, ['📆 Thu theo tháng']), box = el('div'), pre = el('ul', { class: 'pkm-k', 'aria-live': 'polite' }), msg = el('p', { class: 'pkc-no', role: 'alert' });
      var n = el('select', {}, [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(function (x) { return el('option', { value: x }, [x + ' tháng']); })), tu = el('input', { type: 'date' });
      n.value = cu ? cu.n : Math.max(2, Math.ceil(((L && L.buoi) || 24) / 8)); tu.value = cu ? cu.tu : d0 || TH.nay;   /* 8 buổi = 1 tháng: khoá 24 buổi chia 3, khoá 30 buổi chia 4 */
      box.append(el('div', { class: 'pkd-2' }, [el('label', { class: 'pkd-f' }, [el('span', {}, ['Chia làm']), n]), el('label', { class: 'pkd-f' }, [el('span', {}, ['Ngày thu kỳ đầu']), tu])]), pre);
      var no = el('button', { class: 'no', type: 'button' }, ['Huỷ']), ok = el('button', { class: 'yes', type: 'button' }, ['Lưu']);
      var sub = el('dialog', { class: 'pkd-s', 'aria-label': 'Chế độ thu của ' + nk }, [el('h3', {}, ['💰 Chế độ thu của ' + nk]), el('p', { class: 'pkc-m' }, [lopName(L, h.lop) + ' · phải thu ' + vnd(h.phai) + ' · còn ' + (h.con > 0 ? vnd(h.con) : '0 đ')]), el('div', { class: 'pkm-s' }, [b1, b2]), box, ng && ng.box, msg, el('div', { class: 'pkd-act' }, [no, ok])]);
      function show() {
        b1.setAttribute('aria-pressed', String(!th)); b2.setAttribute('aria-pressed', String(th)); box.hidden = !th; msg.textContent = ''; pre.textContent = ''; ok.disabled = th && !tu.value; if (!th || !tu.value) return;
        planOf(h, { n: +n.value, tu: tu.value }).K.forEach(function (x) { pre.append(el('li', {}, [el('span', {}, ['Kỳ ' + x.k + ' · ' + vdate(x.d)]), el('span', { class: !x.con ? 'ok' : x.d <= TH.nay ? 'no' : '' }, [x.con ? vnd(x.con) + (x.con < x.tien ? ' (còn lại)' : '') : '✓ đã đóng'])])); });
      }
      b1.onclick = function () { th = false; show(); }; b2.onclick = function () { th = true; show(); }; n.onchange = tu.onchange = show; show();
      no.onclick = function () { sub.close(); }; sub.addEventListener('close', function () { sub.remove(); });
      ok.onclick = function () {
        if (ng && !ng.ok()) { msg.textContent = NS0; return; }
        ok.disabled = true; msg.textContent = 'Đang ghi…';
        var o = { type: 'hs_mode', ten: h.ten, lop: h.lop, che: th ? 'thang' : 'all', n: +n.value, tu: tu.value };
        api(ng ? ng.add(o) : o).then(function (j) {
          if (!j.ok) { ok.disabled = false; msg.textContent = j.error || 'Chưa ghi được.'; return; }
          var k = h.ten + '|' + h.lop; if (j.che) TH.che[k] = j.che; else delete TH.che[k]; sub.close(); thuCount(); done();
        }).catch(function () { ok.disabled = false; msg.textContent = 'Không kết nối được, thử lại nhé.'; });
      };
      document.body.append(sub); sub.showModal();
    }
    function modeBtn(h, d0, done) {
      var c = cheOf(h), M = c && planOf(h, c), b = el('button', { type: 'button', class: 'pkm' + (c ? ' th' : '') }, [c ? '📆 Thu theo tháng · ' + kyText(M) : '💵 Thu toàn bộ', el('i', {}, ['đổi ✏️'])]);
      b.disabled = !(TH && TH.che); if (b.disabled) b.title = OLD; b.onclick = function () { modeSheet(h, d0, done); }; return b;
    }
    /* ---- 🧩 lớp bổ trợ (office/botro.js): học phí từng bé theo số buổi, để trống được; lớp chọn "Sau khi lớp kết" thì chưa nhắc khi lớp còn mở ---- */
    function laBt(L) { return !!L && PKBoTro.la(L.lich || L); }
    function btOf(h) { return (D.bt || {})[h.ten.trim() + '|' + h.lop.trim()] || null; }
    function btKet(L) { var x = (D.bt || {})[PKBoTro.LOP + '|' + L.id.trim()]; return !!(x && x.ket); }
    function btCho(L) { return laBt(L) && moCua(L) && btKet(L); }   /* lớp còn mở, đợi kết mới nhắc */
    function btChua(h) { var L = lopOf(h.lop), x; if (!laBt(L) || h.off || !/^(not|done)$/i.test(L.tt.trim())) return false; x = btOf(h); return !(h.phai > 0) && (!x || x.tien == null); }
    function chuaList() { return D.hs.filter(function (h) { return btChua(h) && !btCho(lopOf(h.lop)); }); }
    function btDaHoc(h, L) { return TH && TH.btd ? TH.btd[nk0(h.ten) + '|' + lkBt(L.lich)] || 0 : null; }
    function nk0(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'D').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim(); }   /* khớp vnKey_, fbKey_ của Apps Script */
    function lkBt(t) { return String(t).normalize('NFC').toUpperCase().replace(/\b(STARTER|MOVER|FLYER)S\b/g, '$1').replace(/[^A-Z0-9]/g, ''); }
    function btGia(L) { return PKBoTro.gia(D, PKBoTro.capOf(L.lich)); }
    /* nhập hoặc sửa học phí 1 bé ở lớp bổ trợ */
    function btSheet(h, done) {
      cssHs(); PKBoTro.css(); var L = lopOf(h.lop), x = btOf(h), f = PKBoTro.tu(x || { tien: h.phai || null }, btGia(L)), ph = PKBoTro.phi(f, nick(h.ten) || bare(h.ten)), dh = btDaHoc(h, L);
      lopSheet('🧩 Học phí bổ trợ của ' + (nick(h.ten) || bare(h.ten)), [el('p', { class: 'pkc-m' }, [L.lich + (dh != null ? ' · đã điểm danh ' + dh + ' buổi' : '') + (h.da ? ' · đã đóng ' + vnd(h.da) : '')]), ph.e, el('p', { class: 'pkc-m' }, ['Thành tiền tự tính theo số buổi, sửa tay được. Chưa biết số buổi thì để trống.'])], 'Lưu', 'yes', function (force, ng) {
        var o = Object.assign({ type: 'bt_phi', ten: h.ten, lop: h.lop, row: h.row }, PKBoTro.gui(f)); return api(ng ? ng.add(o) : o);
      }, function (j) {
        var no0 = h.con > 0; Object.keys(j.hs).forEach(function (k) { h[k] = j.hs[k]; }); (D.bt = D.bt || {})[h.ten.trim() + '|' + h.lop.trim()] = j.bt;
        if (no0 !== (h.con > 0) && !h.off) L.no = Math.max(0, L.no + (no0 ? -1 : 1)); if (opt.onData) opt.onData(D); thuCount();
        done('✅ ' + (j.bt.tien == null ? 'Để trống, chưa tính học phí.' : 'Học phí ' + (j.bt.tien ? vnd(j.bt.tien) : '0 đ') + (h.con > 0 ? ', còn lại ' + vnd(h.con) : '') + '.'), j);
      }, true);
      ph.o.focus();
    }
    /* thêm bé đang học vào lớp bổ trợ */
    function btThem(L, xong) {
      cssHs(); var tru = {}; hsOf(L).forEach(function (h) { if (!h.off) tru[h.ten.trim()] = 1; }); var c = PKBoTro.chon({ D: D, cap: PKBoTro.capOf(L.lich), tru: tru });
      lopSheet('➕ Thêm bé vào ' + L.lich, [c.e], 'Thêm vào lớp', 'yes', function (force, ng) {
        var B = c.val(), o = { type: 'bt_them', id: L.id.trim(), ngay: new Date(Date.now() + 252e5).toISOString().slice(0, 10), be: B }; if (!B.length) return Promise.resolve({ error: 'Chưa chọn bé nào.' }); return api(ng ? ng.add(o) : o);
      }, function (j) { taiLai().then(function () { xong('✅ Đã thêm ' + j.n + ' bé vào ' + L.lich + '. Các bé vẫn giữ lớp chính.'); }); }, true);
    }
    function btNhac(L, done) {
      var ng = nguoiSua(), msg = el('p', { class: 'pkc-m', role: 'status' }), n = PKBoTro.nhac(btKet(L) ? 'ket' : 'ngay', function (v) {
        if (ng && !ng.ok()) { n.v = btKet(L) ? 'ket' : 'ngay'; n.ve(); msg.textContent = NS0; return; }
        msg.textContent = 'Đang ghi…'; var o = { type: 'bt_nhac', id: L.id.trim(), nhac: v };
        api(ng ? ng.add(o) : o).then(function (j) { if (!j.ok) throw j.error; (D.bt = D.bt || {})[PKBoTro.LOP + '|' + L.id.trim()] = { ket: j.ket }; thuCount(); msg.textContent = j.ket ? '✅ Sẽ nhắc học phí sau khi lớp kết.' : '✅ Nhắc học phí ngay trong Thu Học Phí.'; done(); })
          .catch(function (e) { n.v = btKet(L) ? 'ket' : 'ngay'; n.ve(); msg.textContent = typeof e === 'string' ? e : 'Không kết nối được, thử lại nhé.'; });
      });
      return el('div', {}, [el('b', { class: 'bt-h' }, ['Nhắc học phí']), n.e, ng && ng.box, msg]);
    }
    function taiLai() { return load().then(function (n) { if (!n.ok) throw 0; D = n; if (opt.onData) opt.onData(D); thuCount(); }).catch(function () {}); }
    function thuList() {
      var by = {}, out = [];
      D.hs.forEach(function (h) {
        if (h.off || !(h.con > 0)) return;
        var L = lopOf(h.lop); if (!L || !/^not$/i.test(L.tt.trim()) || btCho(L)) return;
        var g = by[L.id]; if (!g) { var kg = kgLop(L); g = by[L.id] = { L: L, kg: kg, hs: [], tien: 0, can: 0, n: null }; out.push(g); }
        var vg = vgkOf(h), dk = vg && vg.ngay > h.dk ? vg.ngay : h.dk, d = g.kg ? (dk > g.kg.d ? dk : g.kg.d) : '', n = d ? Math.round((Date.parse(TH.nay) - Date.parse(d)) / 864e5) : null;
        /* theo tháng: chỉ tính là cần thu khi có kỳ đến hạn, đếm ngày từ kỳ chưa đóng sớm nhất */
        var c = cheOf(h), M = c ? planOf(h, c) : null, can = !M || M.den.length > 0, d0 = d; if (M) { d = M.ky.d; n = Math.round((Date.parse(TH.nay) - Date.parse(d)) / 864e5); }
        var tien = M ? M.tien : h.con; g.hs.push({ h: h, d: d, d0: d0, n: n, M: M, can: can, tien: tien }); if (!can) return;
        g.can++; g.tien += tien; if (n != null && (g.n == null || n > g.n)) g.n = n;
      });
      out.forEach(function (g) { g.hs.sort(function (a, b) { return b.can - a.can || (b.n == null ? -99 : b.n) - (a.n == null ? -99 : a.n); }); });
      return out.sort(function (a, b) { return !!b.can - !!a.can || (b.n == null ? -99 : b.n) - (a.n == null ? -99 : a.n) || a.L.lich.localeCompare(b.L.lich); });
    }
    function thuSum(G) { var o = { n: 0, tre: 0, tien: 0 }; G.forEach(function (g) { g.hs.forEach(function (x) { if (!x.can) return; o.n++; if (x.n > 10) { o.tre++; o.tien += x.tien; } }); }); return o; }
    /* lớp đã kết khoá mà bé còn nợ: lớp kết thúc từ CU_TU trở đi thì hiện và đếm tới khi đóng đủ; trước mốc đó là nợ cũ cần rà lại, chỉ để trong ô thu gọn, không đếm */
    function ketOf(h, L) { return (L && L.kt) || (h.dk ? new Date(Date.parse(h.dk) + 100 * 864e5).toISOString().slice(0, 10) : ''); }
    function cuList() {
      var o = { moi: [], xua: [] };
      D.hs.forEach(function (h) {
        if (h.off || !(h.con > 0)) return;
        var L = lopOf(h.lop); if (L && moCua(L)) return;
        var kt = ketOf(h, L); o[kt >= CU_TU ? 'moi' : 'xua'].push({ h: h, L: L, d: kt, d0: h.dk, n: null, M: null, can: true, tien: h.con, cu: true });
      });
      [o.moi, o.xua].forEach(function (a) { a.sort(function (x, y) { return y.d.localeCompare(x.d) || x.h.lop.localeCompare(y.h.lop); }); });
      return o;
    }
    function thuCount() { if (TH && opt.onThu) { var s = thuSum(thuList()), c = cuList().moi.length + chuaList().filter(function (h) { return !moCua(lopOf(h.lop)); }).length; opt.onThu(s.n + c, s.tre, c); } }
    function thuTab() {
      cssOnce('pkh-css', hcss); cssOnce('pkd-css', dcss); cssOnce('pkn-css', tcss); cssOnce('pkm-css', mcss);
      var box = el('div', { class: 'pkn-chinh' }), ben = el('aside', { class: 'pkn-ben', hidden: '', 'aria-label': 'Học phí mới thu' }), mo = {}, loc = '', xem = 0, xuaMo = false, thuN = 8; panel.append(el('div', { class: 'pkn-2' }, [box, ben]));
      if (TH) draw(); else { box.append(el('p', { class: 'pkc-m' }, ['Đang tìm bé cần thu học phí…'])); thuLoad().then(function (e) { if (!e) return draw(); box.textContent = ''; box.append(el('p', { class: 'pkc-no' }, [e])); }); }
      function draw() { var C = cuList(); box.textContent = ''; veThu(); veMoi(C); veChua(); veCu(C); }
      /* 🧩 bé lớp bổ trợ chưa nhập số buổi */
      function veChua() {
        var A = chuaList(), cho = D.lop.filter(btCho); if (!A.length && !cho.length) return;
        box.append(el('h2', { class: 'pkn-h' }, ['🧩 Lớp bổ trợ', el('small', {}, [A.length ? A.length + ' bé chưa tính học phí' : ''])]));
        if (A.length) box.append(el('section', { class: 'pkn ky' }, [el('ul', {}, A.map(function (h) {
          var L = lopOf(h.lop), nk = nick(h.ten) || bare(h.ten), dh = btDaHoc(h, L), w = el('button', { type: 'button', class: 'pkn-w' }, [el('b', {}, [nk]), el('small', {}, [(nk === bare(h.ten) ? '' : bare(h.ten) + ' · ') + 'chưa tính']), el('small', {}, [L.lich + (moCua(L) ? '' : ' · đã kết') + (dh != null ? ' · đã điểm danh ' + dh + ' buổi' : '')])]), n = el('button', { type: 'button', class: 'pkn-b xa' }, ['✏️ Nhập số buổi']);
          w.onclick = function () { hsCard(h, xong); }; n.onclick = function () { btSheet(h, xong); }; return el('li', {}, [w, n]);
        }))]));
        if (cho.length) box.append(el('p', { class: 'pkc-m' }, ['🔔 Đợi lớp kết mới nhắc: ' + cho.map(function (L) { return L.lich + ' (' + L.hs + ' bé)'; }).join(', ') + '.']));
      }
      /* ✅ Mới thu: thanh dọc bên phải (điện thoại: nằm trên cùng), khoản mới nhất đứng đầu; không hiện tổng */
      function veThu() {
        var A = TH.moi; ben.textContent = ''; ben.hidden = !A || !A.length; if (ben.hidden) return; var dau = document.querySelector('header .bar1, .bar1'), cao = (dau ? dau.offsetHeight : 0); ben.style.top = cao + 'px'; ben.style.setProperty('--cao', cao + 'px');   /* thanh menu đầu trang luôn dính phía trên */
        var ul = el('ul', {}, A.slice(0, thuN).map(function (x) {
          var h = D.hs.filter(function (k) { return k.ten.trim() === x.ten && k.lop.trim() === x.lop; })[0], nk = nick(x.ten) || bare(x.ten), nay = x.ngay === TH.nay;
          var w = el(h ? 'button' : 'div', h ? { type: 'button', class: 'pkn-w' } : { class: 'pkn-w', style: 'cursor:default' }, [el('b', {}, [nk]), el('small', {}, [(nk === bare(x.ten) ? '' : bare(x.ten) + ' · ') + lopName(lopOf(x.lop), x.lop)]), el('small', {}, [[x.hd && 'HĐ ' + x.hd, x.nhap && x.nhap + ' nhập'].filter(Boolean).join(' · ')]), x.dc ? el('small', { class: 'dc' }, ['📍 ' + x.dc]) : null]);
          if (h) w.onclick = function () { hsCard(h, xong); };
          return el('li', {}, [el('div', { class: 'pkn-dg' }, [el('span', { class: 'pkn-d' + (nay ? ' nay' : '') }, [nay ? 'Hôm nay' : ngan(x.ngay)]), el('b', { class: 'pkn-s' }, ['+' + vnd(x.tien)])]), w]);
        }));
        var nut = A.length > 8 ? el('button', { type: 'button', class: 'pkn-b' }, [thuN > 8 ? 'Thu gọn ▴' : 'Xem ' + A.length + ' khoản gần nhất ▾']) : null; if (nut) nut.onclick = function () { thuN = thuN > 8 ? 8 : A.length; draw(); };
        ben.append(el('h2', { class: 'pkn-h' }, ['✅ Mới thu', el('small', {}, ['mới nhất ở trên'])]), el('section', { class: 'pkn kg pkn-m' }, [ul, nut]));
      }
      function dong(x) {
        var h = x.h, nk = nick(h.ten) || bare(h.ten), at = TH.nhac[h.ten + '|' + h.lop];
        var who = el('button', { type: 'button', class: 'pkn-w' }, [el('b', {}, [nk]), el('small', {}, [(nk === bare(h.ten) ? '' : bare(h.ten) + ' · ') + 'còn ' + vnd(h.con)]), el('small', {}, [lopName(x.L, h.lop) + (h.gv ? ' · ' + h.gv : '') + (x.L && x.L.kt ? ' · hết khoá ' + vdate(x.L.kt) : '')]), at ? el('small', { class: 'dn' }, ['✓ Đã nhắc ' + ngan(at)]) : null]);
        var nh = el('button', { type: 'button', class: 'pkn-b' }, ['💬 Nhắc']), th = el('button', { type: 'button', class: 'pkn-b xa' }, ['➕ Thu']);
        who.onclick = function () { hsCard(h, xong); }; nh.onclick = function () { nhac(x); }; th.onclick = function () { hsCard(h, xong, true); };
        return el('li', {}, [who, nh, th]);
      }
      function veCu(C) {
        var tien = function (a) { return a.reduce(function (t, x) { return t + x.tien; }, 0); };
        if (C.moi.length) box.append(el('h2', { class: 'pkn-h' }, ['🕓 Khoá cũ còn nợ', el('small', {}, [C.moi.length + ' bé · ' + vnd(tien(C.moi))])]),
          el('p', { class: 'pkc-m' }, ['Lớp đã kết khoá nhưng bé chưa đóng đủ. Tên bé ở đây tới khi thu xong.']),
          el('section', { class: 'pkn ky' }, [el('ul', {}, C.moi.map(dong))]));
        if (!C.xua.length) return;
        var ul = el('ul'), them = el('button', { type: 'button', class: 'pkn-b' }), dt = el('details', { class: 'pkn kg pkn-cu' }, [el('summary', {}, ['🗂 Nợ cũ cần rà lại (' + C.xua.length + ')']), el('p', { class: 'pkc-m' }, ['Lớp kết thúc trước ' + vdate(CU_TU) + '. Có thể bé đã đóng mà chưa ghi vào sổ, nên kiểm tra trước khi nhắc phụ huynh. Nhóm này không tính vào số trên nút Thu Học Phí.']), ul, them]);
        var ve = function (n) { C.xua.slice(xem, n).forEach(function (x) { ul.append(dong(x)); }); xem = Math.min(n, C.xua.length); them.hidden = xem >= C.xua.length; them.textContent = 'Xem thêm ' + Math.min(30, C.xua.length - xem) + ' dòng'; };
        var da = Math.max(30, xem); xem = 0; ve(da); them.onclick = function () { ve(xem + 30); };
        dt.open = xuaMo; dt.addEventListener('toggle', function () { xuaMo = dt.open; }); box.append(dt);
      }
      function veMoi(C) {
        var G = thuList(), S = thuSum(G), dem = { a: 0, t: 0 };
        G.forEach(function (g) { g.hs.forEach(function (x) { dem[x.M ? 't' : 'a']++; }); });
        box.append(el('h2', { class: 'pkn-h' }, ['💰 Cần thu học phí', el('small', {}, [S.n + ' bé · ' + G.filter(function (g) { return g.can; }).length + ' lớp'])]));
        if (!S.n) box.append(el('p', { class: 'pkd-ok' }, [G.length ? '🎉 Hôm nay không có bé nào đến hạn.' : C.moi.length ? '🎉 Các lớp đang mở đã đóng đủ học phí.' : '🎉 Các bé đã đóng đủ học phí.'])); if (!G.length) return;
        if (S.tre) {
          var all = el('button', { type: 'button' }, ['Xem tên các bé']); all.onclick = function () { G.forEach(function (g) { if (g.n > 10) mo[g.L.id] = 1; }); draw(); };
          box.append(el('div', { class: 'pkn-al', role: 'status' }, [el('b', {}, ['🚨 ' + S.tre + ' bé quá 10 ngày chưa đóng']), D.role === 'admin' ? el('span', {}, [vnd(S.tien)]) : null, all]));
        }
        box.append(el('div', { class: 'pkh-chips', role: 'group', 'aria-label': 'Chế độ thu' }, [['', 'Tất cả (' + (dem.a + dem.t) + ')'], ['a', '💵 Thu toàn bộ (' + dem.a + ')'], ['t', '📆 Thu theo tháng (' + dem.t + ')']].map(function (c) {
          var b = el('button', { type: 'button', 'aria-pressed': String(c[0] === loc) }, [c[1]]); b.onclick = function () { loc = c[0]; draw(); }; return b;
        })));
        var hop = function (x) { return !loc || (loc === 't') === !!x.M; };
        box.append(el('div', { class: 'pkn-g' }, G.filter(function (g) { return g.hs.some(hop); }).map(function (g) {
          var lv = !g.can ? 'g' : g.n > 10 ? 'r' : g.n > 5 ? 'y' : 'g', L = g.L, on = !!mo[L.id], tong = Math.max(L.hs, g.hs.length);
          var tag = !g.can ? '📆 Chưa đến kỳ' : g.n == null ? '📅 Chưa có lịch' : g.n < 0 ? '🗓 Sắp khai giảng' : g.n > 10 ? '🚨 Quá ' + (g.n - 10) + ' ngày' : g.n > 5 ? (g.n === 10 ? '⏰ Hạn hôm nay' : '⏰ Còn ' + (10 - g.n) + ' ngày') : '🆕 Ngày thứ ' + (g.n + 1);
          var b = el('button', { type: 'button', class: 'pkn-c', 'aria-expanded': String(on) }, [
            el('span', { class: 'pkn-t' }, [el('span', {}, [el('b', {}, [L.lich]), el('small', {}, [[L.gv, g.kg ? (g.kg.som ? 'học từ trước ' : 'khai giảng ') + ngan(g.kg.d) : ''].filter(Boolean).join(' · ')])]), el('em', {}, [tag])]),
            el('span', { class: 'pkn-p' }, [el('i', { style: 'width:' + Math.round(100 * (tong - g.can) / tong) + '%' })]),
            el('span', { class: 'pkn-f' }, [el('span', {}, [el('b', {}, [String(g.can)]), '/' + tong + ' bé cần thu']), el('b', {}, [g.tien ? vnd(g.tien) : ''])]),
            el('span', { class: 'pkn-x' }, [on ? 'Thu gọn ▴' : 'Bấm để xem tên ▾'])]);
          b.onclick = function () { if (on) delete mo[L.id]; else mo[L.id] = 1; draw(); };
          return el('section', { class: 'pkn k' + lv }, [b, on ? el('ul', {}, g.hs.filter(hop).map(function (x) {
            var h = x.h, nk = nick(h.ten) || bare(h.ten), at = TH.nhac[h.ten + '|' + h.lop]; if (x.M && at && at < x.d) at = '';   /* theo tháng: sang kỳ mới thì nhắc lại từ đầu */
            var who = el('button', { type: 'button', class: 'pkn-w' }, [el('b', {}, [nk]), el('small', {}, [(nk === bare(h.ten) ? '' : bare(h.ten) + ' · ') + (x.M && x.can ? 'cần thu ' + vnd(x.tien) + ' · tổng còn ' : '') + vnd(h.con)]), !x.M && x.d && x.d !== g.kg.d ? el('small', {}, ['vào lớp ' + ngan(x.d)]) : null, at ? el('small', { class: 'dn' }, ['✓ Đã nhắc ' + ngan(at)]) : null]);
            who.onclick = function () { hsCard(h, xong); };
            var nh = el('button', { type: 'button', class: 'pkn-b' + (x.can && x.n > (x.M ? 0 : 10) && !at ? ' do' : '') }, ['💬 Nhắc']), th = el('button', { type: 'button', class: 'pkn-b xa' }, ['➕ Thu']);
            nh.onclick = function () { nhac(x); }; th.onclick = function () { hsCard(h, xong, true); };
            return el('li', {}, [who, nh, th, modeBtn(h, x.d0, draw)]);
          })) : null]);
        })));
      }
      function xong() { thuCount(); draw(); }
      function ngan(s) { return s.slice(8, 10) + '/' + s.slice(5, 7); }
      /* tin nhắn soạn sẵn: văn phòng tự gửi cho phụ huynh, web không tự gửi */
      function nhac(x) {
        var h = x.h, L = lopOf(h.lop) || { lich: lopName(null, h.lop) }, nk = nick(h.ten) || bare(h.ten), p1 = String(h.sdt || '').replace(/[^\d]/g, '').replace(/^84(?=\d{9}$)/, '0'); if (/^[1-9]\d{8}$/.test(p1)) p1 = '0' + p1; p1 = (p1.match(/^0\d{9}/) || [''])[0];
        var ta = el('textarea', { rows: 9, 'aria-label': 'Tin nhắn' });
        ta.value = 'Dạ Anh ngữ Peekaboo xin chào phụ huynh ạ!\n\nKhoá ' + L.lich + ' của bé ' + nk + (x.n == null ? '' : x.n < 0 ? ' sẽ khai giảng ngày ' + ngan(x.d) : ' đã bắt đầu từ ngày ' + ngan(x.d)) + (laBt(L) ? '. Học phí' + ((btOf(h) || {}).n ? ' ' + btOf(h).n + ' buổi' : '') + ' còn ' : '. Học phí và sách của khoá còn ') + vnd(h.con) + ', nhờ phụ huynh đóng giúp trung tâm ạ.\n\nNếu phụ huynh đã đóng rồi, vui lòng báo lại để trung tâm kiểm tra giúp mình ạ. Cảm ơn phụ huynh!\nHotline: 0888 545 159';
        if (x.M) { var y = x.M.ky, nh = x.M.den.length > 1; ta.value = 'Dạ Anh ngữ Peekaboo xin chào phụ huynh ạ!\n\nHọc phí và sách khoá ' + L.lich + ' của bé ' + nk + ' được thu theo tháng. ' + (nh ? 'Hiện có ' + x.M.den.length + ' kỳ đã đến hạn (từ ngày ' + ngan(y.d) + '), tổng ' + vnd(x.tien) : 'Kỳ ' + y.k + '/' + x.M.n + (x.can ? ' đến hạn ngày ' : ' sẽ đến hạn ngày ') + ngan(y.d) + ' là ' + vnd(y.con)) + ', nhờ phụ huynh đóng giúp trung tâm ạ.\n\nNếu phụ huynh đã đóng rồi, vui lòng báo lại để trung tâm kiểm tra giúp mình ạ. Cảm ơn phụ huynh!\nHotline: 0888 545 159'; }
        if (x.cu) ta.value = 'Dạ Anh ngữ Peekaboo xin chào phụ huynh ạ!\n\nKhoá ' + L.lich + ' của bé ' + nk + ' đã kết thúc. ' + (laBt(L) ? 'Học phí' + ((btOf(h) || {}).n ? ' ' + btOf(h).n + ' buổi' : '') + ' còn ' : 'Học phí và sách của khoá này còn ') + vnd(h.con) + ', nhờ phụ huynh đóng giúp trung tâm ạ.\n\nNếu phụ huynh đã đóng rồi, vui lòng báo lại để trung tâm kiểm tra giúp mình ạ. Cảm ơn phụ huynh!\nHotline: 0888 545 159';
        var msg = el('p', { class: 'pkc-m', role: 'status' }), cp = el('button', { class: 'mv', type: 'button' }, ['📋 Chép tin nhắn']), zl = p1 ? el('a', { class: 'pkn-z', href: 'https://zalo.me/' + p1, target: '_blank', rel: 'noopener noreferrer' }, ['Mở Zalo ' + p1]) : null;
        var no = el('button', { class: 'no', type: 'button' }, ['Đóng']), ok = el('button', { class: 'yes', type: 'button' }, ['✅ Đã gửi, ghi lại']);
        var sub = el('dialog', { class: 'pkd-s', 'aria-label': 'Nhắc học phí' }, [el('h3', {}, ['💬 Nhắc học phí bé ' + nk]), el('p', { class: 'pkc-m' }, [[h.ph && 'Phụ huynh: ' + h.ph, h.sdt].filter(Boolean).join(' · ')]), ta, el('div', { class: 'pkd-act' }, [cp, zl]), msg, el('div', { class: 'pkd-act' }, [no, ok])]);
        cp.onclick = function () { var y = function () { msg.textContent = 'Đã chép, bạn dán vào Zalo rồi gửi nhé.'; }, z = function () { ta.select(); try { document.execCommand('copy'); y(); } catch (e) {} }; if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(ta.value).then(y, z); else z(); };
        no.onclick = function () { sub.close(); }; sub.addEventListener('close', function () { sub.remove(); });
        ok.onclick = function () { ok.disabled = true; msg.textContent = 'Đang ghi…'; api({ type: 'hs_nhac', ten: h.ten, lop: h.lop, tien: x.M ? x.tien || x.M.ky.con : h.con }).then(function (j) { if (!j.ok) { ok.disabled = false; msg.textContent = j.error || 'Chưa ghi được.'; return; } TH.nhac[h.ten + '|' + h.lop] = j.at; sub.close(); draw(); }).catch(function () { ok.disabled = false; msg.textContent = 'Không kết nối được, thử lại nhé.'; }); };
        document.body.append(sub); sub.showModal();
      }
    }
    /* ---- Trang chi tiết bé: thông tin, bài tập, phiếu nhận xét, Chuyển lớp, Nghỉ học ---- */
    function api(o) { o.gv = u; o.pw = p; return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) }).then(function (r) { return r.json(); }); }
    function ddmm(ms) { var d = new Date(ms); return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2); }
    function lopOf(id) { id = String(id || '').trim(); return D.lop.filter(function (x) { return x.id.trim() === id; })[0]; }
    function lopName(x, id) { return (x && x.lich) || shortLop(id); }
    /* thu: mở luôn ô Ghi thu tiền (nút ➕ Thu ở tab Thu Học Phí) */
    function hsCard(h, done, thu, bao) {
      cssOnce('pkh-css', hcss); cssOnce('pkd-css', dcss); cssOnce('pkm-css', mcss);
      var dlg = el('dialog', { class: 'pkd', 'aria-label': 'Thông tin ' + bare(h.ten) }), body = el('div', { class: 'pkd-in' }), changed = false;
      dlg.addEventListener('close', function () { dlg.remove(); if (changed && done) done(); });
      dlg.onclick = function (e) { if (e.target === dlg) dlg.close(); };
      var x = el('button', { class: 'pkd-x', type: 'button', 'aria-label': 'Đóng' }, ['✕']); x.onclick = function () { dlg.close(); };
      dlg.append(x, body); document.body.append(dlg);
      var fee = null, hw = el('section', { class: 'pkd-b' }), px = el('section', { class: 'pkd-b' }), dx = el('section', { class: 'pkd-b', hidden: '' }), vd = D.vd && window.PKVD ? PKVD.muc({ api: api, sheet: lopSheet, h: function () { return h; }, goi: function () { return nick(h.ten) || bare(h.ten); } }) : null;
      var inThu = null;   /* phiếu thu của lần ghi vừa xong, chỉ hiện cùng lời báo đã ghi */
      if (thu && TH) fee = { pays: [], hd: TH.hd, dc: '' };
      dlg.veLai = function (j) { changed = true; if (j) fee = j.fee || fee; paint(); loadCard(); };   /* phiếu thông báo học phí đóng lại thì vẽ lại thẻ đang mở bên dưới */
      paint(bao); dlg.showModal(); loadCard(); if (thu) paySheet();

      function paint(note) {
        var nk = nick(h.ten), nm = bare(h.ten), L = lopOf(h.lop), phieuMoi = note && inThu ? PKThu.nut(inThu) : null; inThu = null;
        var call = h.sdt ? el('a', { class: 'call', href: 'tel:' + String(h.sdt).replace(/[^\d+]/g, ''), 'aria-label': 'Gọi phụ huynh ' + (h.ph || '') }, ['📞']) : null;
        var dl = function (F) { return el('dl', {}, [].concat.apply([], F.filter(function (f) { return f[1] && f[1] !== '–'; }).map(function (f) { return [el('dt', {}, [f[0]]), el('dd', {}, [f[1]])]; }))); };
        var more = dl([['Mã lớp', h.lop], ['Giới tính', h.gt], ['Nghề nghiệp', h.nghe], ['Địa chỉ', h.dc], ['Năm học', h.nam], ['Ghi chú', h.note]]);
        var mv = el('button', { class: 'mv', type: 'button' }, ['🔁 Chuyển lớp']), off = el('button', { class: h.off ? 'back' : 'off', type: 'button' }, [h.off ? '▶️ Học lại' : '⏸️ Nghỉ học']);
        var lt = el('button', { class: 'mv', type: 'button' }, ['🪜 Lộ trình của bé']); lt.onclick = function () { phieu().loTrinh(h); };
        mv.onclick = moveSheet; off.onclick = offSheet;
        var xo = D.xoa ? nutXoa(h, function () { changed = true; dlg.close(); }, '🗑 Xoá học sinh nhập nhầm') : null;
        if (D.v >= 2) mv.disabled = !!h.off; else mv.disabled = off.disabled = true;
        body.textContent = '';
        body.append(
          el('div', { class: 'pkh', style: '--c:' + gvCol(h.gv) + ';cursor:default' }, [el('div', { class: 'av' }, [(nk || nm).charAt(0)]),
            el('div', { class: 't' }, [nk ? el('div', { class: 'nk' }, [nk]) : null, el('div', { class: 'nm' }, [nm]), el('div', { class: 'ln' }, ['🏫 ' + lopName(L, h.lop) + (h.gv ? ' · ' + h.gv : '')]), el('div', { class: 'tg' }, hsTags(h))]), call]),
          note ? el('div', { class: 'pkd-ok', role: 'status' }, [note, phieuMoi]) : '',
          el('section', { class: 'pkd-b' }, [el('h3', {}, ['👧 Thông tin', nutSua(h, function (x, t, j) { changed = true; fee = j.fee || fee; paint(t); body.parentNode.scrollTop = 0; loadCard(); }, '✏️ Sửa thông tin')]),
            h.off && h.ld ? el('p', { class: 'pkd-debt', style: 'margin:0 0 10px' }, ['⏸️ Nghỉ học từ ' + vdate(h.ld.d) + ': ' + h.ld.t]) : null,
            dl([['Ngày sinh', h.ns], ['Phụ huynh', h.ph], ['SĐT', h.sdt], ['Ngày đăng ký', vdate(h.dk)], ['Vào giữa khoá', vgkOf(h) && vgkOf(h).tru ? vgkChu(vgkOf(h)) : ''], ['Chương trình', L ? L.lich.replace(/ [A-D]\d+$/, '') + (L.buoi ? ' · ' + L.buoi + ' buổi' : '') : h.ct]]),
            el('details', {}, [el('summary', {}, ['Xem thêm']), more])]),
          D.v >= 9 ? el('div', { class: 'pkd-act' }, [vd && vd.nut(), lt]) : '', vd ? vd.box : '', feeBox(), dx, hw, px, hsEdit(D) ? el('div', { class: 'pkd-act' }, laBt(L) ? [off] : [mv, off]) : '', hsEdit(D) && xo ? xo : '', D.v >= 2 ? '' : el('p', { class: 'pkc-m' }, [OLD]));
      }
      /* Học phí & sách: số của khoá đang học, các lần đóng tiền, nút ghi thu / sửa / lên cấp độ mới */
      function L0() { return lopOf(h.lop); }
      function feeBox() {
        var box = el('section', { class: 'pkd-b pkd-fee' }), can = D.v >= 3, sua = can && hsEdit(D), st = h.con > 0 ? ['n', 'Còn ' + vnd(h.con)] : h.con < 0 ? ['y', 'Dư ' + vnd(-h.con)] : h.phai ? ['y', 'Đã đóng đủ'] : ['', ''];
        var line = function (a, b, c) { return el('div', c ? { class: c } : {}, [el('span', {}, [a]), el('b', {}, [b])]); };
        var clv = vgkOf(h); if (!(clv && clv.cl && h.giam === clv.giam + clv.cl.du)) clv = null;   /* bé chuyển lớp giữa khoá: cột Giảm giá = buổi chưa học + học phí dư lớp cũ */
        var bt = laBt(L0()), bx = bt && btOf(h); if (bt && btChua(h)) st = ['', 'Chưa tính'];
        box.append(el('h3', {}, [bt ? '🧩 Học phí bổ trợ' : '💰 Học phí & sách', st[1] ? el('em', { class: st[0] }, [st[1]]) : null]),
          el('div', { class: 'pkd-ln' }, [bx && bx.n ? line('Số buổi', bx.n + (bx.gia ? ' × ' + vnd(bx.gia) : '')) : null, line('Học phí', bt && btChua(h) ? 'chưa tính' : zero(h.hp)), bt ? null : line('Sách', zero(h.tl)), clv && clv.giam ? line('Trừ ' + clv.tru + ' buổi đã qua', '−' + vnd(clv.giam)) : null, clv ? line(clv.cl.du < 0 ? 'Còn thiếu lớp ' + clv.cl.lop : 'Học phí dư lớp ' + clv.cl.lop, (clv.cl.du < 0 ? '+' : '−') + vnd(Math.abs(clv.cl.du))) : h.giam ? line(vgkOf(h) && vgkOf(h).tru && vgkOf(h).giam === h.giam ? 'Trừ ' + vgkOf(h).tru + ' buổi đã qua' : 'Giảm giá', '−' + vnd(h.giam)) : null, line('Phải thu', zero(h.phai), 'sum'), line('Đã thu', zero(h.da))]));
        if (bt && btCho(L0())) box.append(el('p', { class: 'pkc-m' }, ['🔔 Nhắc học phí sau khi lớp kết.']));
        if (TH && TH.che && !h.off && !bt) { var kg0 = TH.kg && L0() ? kgLop(L0()) : null; box.append(modeBtn(h, kg0 && kg0.d > h.dk ? kg0.d : h.dk, function () { changed = true; paint(); })); }
        var debt = D.hs.filter(function (x) { return x !== h && x.ten.trim() === h.ten.trim() && x.con > 0; });
        if (debt.length) box.append(el('p', { class: 'pkd-debt' }, ['⚠️ Khoá khác còn nợ: ' + debt.map(function (x) { return lopName(lopOf(x.lop), x.lop) + ' ' + vnd(x.con); }).join(', ')]));
        if (fee && fee.pays.length) box.append(el('details', { class: 'pkd-pay' }, [el('summary', {}, ['Các lần đóng tiền (' + fee.pays.length + ')']), el('ul', { class: 'pkd-hw' }, fee.pays.map(function (x) {
          return el('li', {}, [el('div', {}, [el('b', {}, [vdate(x.ngay) + (x.hd ? ' · HĐ ' + x.hd : '')]), el('small', {}, [[x.lop ? lopName(lopOf(x.lop), x.lop) : '', x.nguoi, x.nhap ? 'nhập: ' + PKVP.short(x.nhap) : ''].filter(Boolean).join(' · ')])]), el('em', { class: 'y' }, [zero(x.da)])]);
        }))]));
        if (can) {
          var b = function (cls, t, fn) { var k = el('button', { class: cls, type: 'button' }, [t]); k.onclick = fn; return k; }, up = b('up', '⬆️ Lên cấp độ mới', upSheet);
          up.disabled = !!h.off;
          var pay = b('yes', '➕ Ghi thu tiền', paySheet); pay.disabled = !fee;
          box.append(el('div', { class: 'pkd-act pkd-f3' }, [pay].concat(!sua ? [] : bt ? [b('mv', '✏️ Sửa số buổi', function () { btSheet(h, function (t, j) { changed = true; fee = j.fee || fee; paint(t); loadCard(); }); })] : [b('mv', '✏️ Sửa', feeSheet), up])));
          if (D.vgk && window.PKHp && !bt && sua && h.hp) box.append(el('div', { class: 'pkd-act', style: 'margin-top:8px' }, [b('mv', '📄 Thông báo học phí', function () { moPhieuHp(h); })]));
        } else if (!(D.v >= 3)) box.append(el('p', { class: 'pkc-m' }, [OLD]));
        return box;
      }
      function field(label, a) { var i = el('input', a); return { i: i, box: el('label', { class: 'pkd-f' }, [el('span', {}, [label]), i]) }; }
      function moneyField(label, v, ph) {
        var f = field(label, { type: 'text', inputmode: 'numeric', autocomplete: 'off', placeholder: ph || '0' });
        var fmt = function () { var n = f.i.value.replace(/\D/g, '').slice(0, 9); f.i.value = n ? (+n).toLocaleString('vi-VN') : ''; };
        f.i.value = v === '' ? '' : (+v).toLocaleString('vi-VN'); f.i.addEventListener('input', fmt);
        f.val = function () { return f.i.value.replace(/\D/g, ''); };
        return f;
      }
      function zero(n) { return n ? vnd(n) : '0 đ'; }
      function today() { var d = new Date(Date.now() + 7 * 36e5); return d.toISOString().slice(0, 10); }
      var ngS = null;   /* ô Người sửa của bảng đang mở */
      function me(o) { o.ten = h.ten; o.lop = h.lop; o.row = h.row; return ngS ? ngS.add(o) : o; }
      function paySheet() {
        var c = cheOf(h), M = c && h.con > 0 ? planOf(h, c) : null, t = moneyField('Số tiền', M ? M.tien || M.ky.con : h.con > 0 ? h.con : ''), n = field('Ngày thu', { type: 'date', max: today() }), hd = field('Số hoá đơn', { type: 'text', inputmode: 'numeric', autocomplete: 'off' }), ng = field('Người nộp', { type: 'text' }), dc = field('Địa chỉ / ghi chú', { type: 'text' });
        n.i.value = today(); hd.i.value = fee ? fee.hd : ''; ng.i.value = (fee && fee.pays[0] && fee.pays[0].nguoi) || h.ph || ''; dc.i.value = ((fee && fee.dc) || h.dc || '').split(THANG).join('').trim(); if (c) dc.i.value = (dc.i.value + ' ' + THANG).trim();   /* ghi chú đi theo dòng KHOAN THU */
        /* người nhập hoá đơn: danh sách DS VP trong tab SETTING; Dashboard nhớ người chọn lần trước, Office lần nào cũng phải chọn */
        var vp = D.vp.map(function (v) { return v.ten.trim(); }).filter(Boolean), nh = vpSel(), KEY = 'pk-nguoi-nhap', last = '';
        try { last = localStorage.getItem(KEY) || ''; } catch (e) {}
        if (D.role === 'admin' && vp.indexOf(last) >= 0) nh.value = last;
        var cn = el('select', {}, [['', 'Chưa chọn'], ['Tiền mặt', 'Tiền mặt'], ['Chuyển khoản', 'Chuyển khoản']].map(function (x) { return el('option', { value: x[0] }, [x[1]]); }));   /* chỉ in lên phiếu thu, không ghi vào sổ */
        var phai = h.phai, bt = laBt(L0()), mon = function (tien) { return tien === phai && !bt && h.hp && h.tl && !h.giam && h.hp + h.tl === tien ? [{ nd: 'Học phí', tien: h.hp }, { nd: 'Sách', tien: h.tl }] : [{ nd: (bt ? 'Học phí bổ trợ' : h.tl ? 'Học phí và sách' : 'Học phí') + (M ? ' (thu theo tháng)' : ''), tien: tien }]; };
        var left = el('p', { class: 'pkc-m', 'aria-live': 'polite' }), show = function () { var r = h.con - +t.val(); left.textContent = 'Sau khi ghi: ' + (r > 0 ? 'còn ' + vnd(r) : r < 0 ? 'dư ' + vnd(-r) : 'đã đóng đủ'); };
        t.i.addEventListener('input', show); show();
        sheet('➕ Thu tiền của ' + (nick(h.ten) || bare(h.ten)), [el('p', { class: 'pkc-m' }, ['Lớp ' + lopName(lopOf(h.lop), h.lop) + ' · còn phải thu ' + (h.con > 0 ? vnd(h.con) : '0 đ') + (M ? ' · thu theo tháng, ' + kyText(M) : '')]), t.box, el('div', { class: 'pkd-2' }, [n.box, hd.box]), ng.box, el('label', { class: 'pkd-f' }, [el('span', {}, ['Người nhập hoá đơn']), nh]), el('label', { class: 'pkd-f' }, [el('span', {}, ['Cách nộp (in trên phiếu thu)']), cn]), dc.box, left], 'Ghi vào KHOAN THU', 'yes', function (force) {
          if (!nh.value) { nh.focus(); return Promise.resolve({ ok: false, error: 'Chưa chọn người nhập hoá đơn.' }); }
          try { localStorage.setItem(KEY, nh.value); } catch (e) {}
          return api(me({ type: 'hs_pay', nhap: nh.value, nhapTen: PKVP.full(nh.value), tien: t.val(), ngay: n.i.value, hd: hd.i.value.trim(), nguoi: ng.i.value.trim(), dc: dc.i.value.trim(), force: force ? 1 : 0 })).then(function (j) { if (j && j.ok) {
            if (TH && TH.moi) { TH.moi.push({ ngay: n.i.value, ten: h.ten.trim(), lop: h.lop.trim(), tien: +t.val(), hd: hd.i.value.trim(), nhap: PKVP.full(nh.value), dc: dc.i.value.split(THANG).join('').trim(), m: 1 }); TH.moi = TH.moi.map(function (x, i) { return [x, i]; }).sort(function (a, b) { return a[0].ngay < b[0].ngay ? 1 : a[0].ngay > b[0].ngay ? -1 : (b[0].m || 0) - (a[0].m || 0) || (a[0].m ? b[1] - a[1] : a[1] - b[1]); }).map(function (x) { return x[0]; }).slice(0, 30); }
            inThu = { so: hd.i.value.trim(), ngay: n.i.value, be: PKTen.du(h.ten), lop: lopName(lopOf(h.lop), h.lop), gv: h.gv, nguoi: ng.i.value.trim(), cach: cn.value, mon: mon(+t.val()), con: j.hs.con, nhap: PKVP.full(nh.value) };
            PKChi.phu(EP, u, p, 1);
          } return j; });
        }, function (j) { return '✅ Đã ghi thu ' + t.i.value + ' đ. ' + (j.hs.con > 0 ? 'Còn lại ' + vnd(j.hs.con) + '.' : 'Bé đã đóng đủ.') + (j.note ? ' ⚠️ ' + j.note : ''); }, true);
      }
      function feeSheet() {
        var L = lopOf(h.lop) || {}, hp = moneyField('Học phí', h.hp, 'theo lớp'), tl = moneyField('Sách', h.tl, 'theo lớp'), g = moneyField('Giảm giá', h.giam, 'theo lớp'), was = [hp.val(), tl.val(), g.val()];
        sheet('✏️ Sửa học phí & sách', [el('p', { class: 'pkc-m' }, ['Giá của lớp: học phí ' + zero(L.hp) + ', sách ' + zero(L.tl) + '. Xoá trống 1 ô để lấy lại giá theo lớp.']), hp.box, tl.box, g.box], 'Lưu', 'yes', function () {
          var o = me({ type: 'hs_fee' }); [['hp', hp], ['tl', tl], ['giam', g]].forEach(function (x, i) { if (x[1].val() !== was[i]) o[x[0]] = x[1].val(); }); return api(o);
        }, function (j) { return '✅ Đã sửa. Phải thu ' + zero(j.hs.phai) + ', ' + (j.hs.con > 0 ? 'còn lại ' + vnd(j.hs.con) : 'đã đóng đủ') + '.'; });
      }
      function upSheet() {
        var from = lopOf(h.lop), old = h.lop, d = field('Ngày đăng ký', { type: 'date' }), warn = el('p', { class: 'pkc-m' }); d.i.value = today();
        var pk = picker(function (L) {
          ok.disabled = false; warn.textContent = '';
          warn.append(el('b', {}, ['Tự cập nhật: học phí ' + vnd(L.hp) + ' · sách ' + zero(L.tl)]), el('br'), 'Khoá cũ' + (h.con > 0 ? ' (còn nợ ' + vnd(h.con) + ')' : '') + ' vẫn giữ nguyên.' + (from && /^not$/i.test(from.tt.trim()) ? ' Lớp cũ chưa kết khoá nên bé vẫn được tính ở cả 2 lớp cho tới khi lớp cũ chuyển sang DONE. Nếu bé chỉ đổi lớp giữa khoá, hãy dùng Chuyển lớp.' : ''));
        }, true);
        var ok = sheet('⬆️ ' + (nick(h.ten) || bare(h.ten)) + ' lên cấp độ mới', [el('p', { class: 'pkc-m' }, ['Chọn lớp mới. Học phí và tiền sách lấy theo lớp đó.'])].concat(pk, [d.box, warn]), 'Xác nhận lên cấp', 'yes', function () { return api(me({ type: 'hs_up', to: pk.pick.id.trim(), ngay: d.i.value })); },
          function (j) { return '✅ Đã lên lớp ' + lopName(lopOf(j.hs.lop), j.hs.lop) + '. Phải thu ' + zero(j.hs.phai) + ' (học phí ' + vnd(j.hs.hp) + ', sách ' + zero(j.hs.tl) + (j.hs.giam ? ', giảm ' + vnd(j.hs.giam) : '') + ').'; });
        ok.disabled = true;
      }
      /* ô tìm + danh sách lớp đang mở; chuyển lớp: cùng cấp độ lên trước, lên cấp (up): cấp độ kế tiếp lên trước */
      function picker(on, up) {
        var from = lopOf(h.lop), lv = function (L) { return L.lich.replace(/ [A-D]\d+$/, ''); };
        var LV = ['TINY', 'TYNI', 'SMART', 'SUPER', 'PRE', 'STARTERS', 'MOVERS', 'FLYERS', 'KET', 'PET', 'FCE', 'CAE'], rk = function (l) { var n = -1; l = l.toUpperCase(); LV.forEach(function (x, i) { if (n < 0 && l.indexOf(x) >= 0) n = i; }); return n * 2 + (/^GRF/.test(l) ? 1 : 0); };
        var base = rk(from ? from.lich : h.lop), key = function (L) { if (!up) return from && lv(L) === lv(from) ? 0 : 1; var n = rk(L.lich) - base; return n > 0 ? n : 100 - n; };
        var all = D.lop.filter(function (L) { return /^not$/i.test(L.tt.trim()) && !laBt(L) && L.id.trim() !== h.lop.trim(); }).sort(function (a, b) { return key(a) - key(b) || a.lich.localeCompare(b.lich); });
        var q = el('input', { type: 'search', class: 'pkh-q', placeholder: '🔍 Tìm lớp, giáo viên…', 'aria-label': 'Tìm lớp' }), list = el('div', { class: 'pkd-l', role: 'radiogroup', 'aria-label': 'Lớp mới' }), out = [q, list];
        q.oninput = draw; draw(); return out;
        function draw() {
          var s = fold(q.value.trim()); list.textContent = '';
          all.filter(function (L) { return !s || fold(L.lich + ' ' + L.id + ' ' + L.gv).indexOf(s) >= 0; }).forEach(function (L) {
            var r = el('input', { type: 'radio', name: 'pkd-to' }); r.checked = out.pick === L;
            r.onchange = function () { out.pick = L; on(L); };
            list.append(el('label', {}, [r, el('span', {}, [el('b', {}, [L.lich]), el('small', {}, [info(L)])])]));
          });
          if (!list.firstChild) list.append(el('p', { class: 'pkc-m' }, ['Không có lớp nào khớp.']));
        }
      }
      function loadCard() {
        var wait = function (b, t) { b.textContent = ''; b.append(el('h3', {}, [t]), el('p', { class: 'pkc-m' }, ['Đang tải…'])); };
        var bad = function (m) { [[hw, '📚 Bài tập về nhà'], [px, '📝 Phiếu nhận xét']].forEach(function (z) { z[0].textContent = ''; z[0].append(el('h3', {}, [z[1]]), el('p', { class: 'pkc-m' }, [m])); }); };
        if (!(D.v >= 2)) return bad(OLD);
        wait(hw, '📚 Bài tập về nhà'); wait(px, '📝 Phiếu nhận xét');
        var at = h.lop;
        api({ type: 'hs_card', ten: h.ten, lop: h.lop, dk: h.dk }).then(function (j) { if (at !== h.lop) return; if (!j.ok) return bad(j.error || 'Không tải được.'); paintHw(j); paintPx(j); paintDd(j); if (vd) vd.ve(j.vd); if (j.fee) { fee = j.fee; var o = body.querySelector('.pkd-fee'); if (o) o.replaceWith(feeBox()); } })
          .catch(function () { if (at === h.lop) bad('Không kết nối được. Thử lại sau ít phút.'); });
      }
      /* điểm danh từng buổi (văn phòng điểm danh ở bảng lớp), buổi vắng kèm ngày đã phụ đạo */
      function paintDd(j) {
        var L = j.dd || []; dx.hidden = !L.length; if (!L.length) return; dx.textContent = '';
        var c = L.filter(function (x) { return x[3] === 'c'; }).length, sm = function (d) { return +d.slice(8) + '/' + +d.slice(5, 7); };
        dx.append(el('h3', {}, ['🙋 Điểm danh', el('small', {}, ['có mặt ' + c + '/' + L.length + ' buổi'])]));
        var ul = el('ul', { class: 'pkd-hw' }), rows = L.map(function (x) {
          return el('li', {}, [el('span', { class: 'ic ' + (x[3] === 'c' ? 'y' : 'n') }, [x[3] === 'c' ? '✅' : '❌']), el('div', {}, [el('b', {}, [sm(x[0]) + ' · ' + (x[3] === 'c' ? 'Có mặt' : 'Vắng')]), el('small', {}, [x[1] + (x[2] ? ' · Day ' + x[2] : '') + (x[4] ? ' · Con đã phụ đạo ngày ' + sm(x[4]) : '')])])]);
        });
        rows.slice(0, 5).forEach(function (r) { ul.append(r); }); dx.append(ul);
        if (rows.length > 5) { var b = el('button', { class: 'pkd-more', type: 'button' }, ['Xem tất cả ' + rows.length + ' buổi']); b.onclick = function () { rows.slice(5).forEach(function (r) { ul.append(r); }); b.remove(); }; dx.append(b); }
      }
      function paintHw(j) {
        var ok = j.hw.filter(function (d) { return d.b != null; }), tb = ok.length ? (ok.reduce(function (a, d) { return a + d.b; }, 0) / ok.length / 10).toFixed(1) : '';
        hw.textContent = '';
        hw.append(el('h3', {}, ['📚 Bài tập về nhà', j.hw.length ? el('small', {}, ['nộp ' + ok.length + '/' + j.hw.length + ' bài' + (tb ? ' · TB ' + tb : '')]) : null]));
        if (!j.hw.length) { hw.append(el('p', { class: 'pkc-m' }, ['Chưa có bài tập nào trong 20 tuần gần đây.'])); return; }
        hw.append(el('div', { class: 'pkd-pg' }, [el('i', { style: 'width:' + Math.round(100 * ok.length / j.hw.length) + '%' })]));
        var ul = el('ul', { class: 'pkd-hw' }), rows = j.hw.map(function (d) {
          var v = d.b != null, s10 = Math.floor(d.b / 10), f10 = Math.floor(d.f / 10);
          return el('li', {}, [el('span', { class: 'ic ' + (v ? 'y' : 'n') }, [v ? '✅' : '⏳']),
            el('div', {}, [el('b', {}, [d.t]), el('small', {}, [v ? 'nộp ' + ddmm(d.at) + (f10 < s10 ? ' · lần đầu ' + f10 + '/10' : '') + (d.lop !== j.lop ? ' · lớp ' + d.lop : '') : 'chưa nộp'])]),
            el('em', { class: !v ? 'n' : s10 >= 8 ? 'y' : 'm' }, [v ? s10 + '/10' : '–'])]);
        });
        rows.slice(0, 6).forEach(function (r) { ul.append(r); }); hw.append(ul);
        if (rows.length > 6) { var b = el('button', { class: 'pkd-more', type: 'button' }, ['Xem tất cả ' + rows.length + ' bài']); b.onclick = function () { rows.slice(6).forEach(function (r) { ul.append(r); }); b.remove(); }; hw.append(b); }
      }
      function paintPx(j) {
        var key = function (l) { return fold(l).split('·')[0].replace(/[^a-z0-9]/g, '').replace(/ers(?=[a-d]\d)/, 'er'); }, cur = key(j.lop);
        px.textContent = ''; px.append(el('h3', {}, ['📝 Phiếu nhận xét']));
        j.pnx.forEach(function (f) {
          var F = [['Chủ đề', f.topic], ['Chuyên cần', f.att], ['Worksheets', f.ws], ['Workbook', f.workbook], ['Thuyết trình', f.presentation], ['Thái độ', f.behaviour], ['Ngôn ngữ', f.language], ['Hướng hỗ trợ', f.assistance]].filter(function (z) { return z[1]; });
          px.append(el('details', { class: 'pkd-px' }, [el('summary', {}, [el('span', {}, ['📄 ' + f.lop + ' · ' + mlabel(f.thang)]), el('b', {}, ['Mở phiếu'])]),
            el('dl', {}, [].concat.apply([], (f.gv ? [['Giáo viên', f.gv]] : []).concat(F).map(function (z) { return [el('dt', {}, [z[0]]), el('dd', {}, [String(z[1])])]; })))]));
        });
        if (!j.pnx.some(function (f) { return key(f.lop) === cur; })) px.append(el('p', { class: 'pkd-no' }, ['⏳ Lớp hiện tại: chưa có phiếu trên web']));
        if (/^https:\/\//.test(j.fb)) px.append(el('a', { class: 'pkd-fb', href: j.fb, target: '_blank', rel: 'noopener' }, ['📂 Mở file phiếu của lớp ' + j.lop]));
      }

      /* bảng xác nhận trượt từ dưới lên */
      function sheet(title, kids, okText, okCls, run, say, coTen) {   /* coTen: bảng đã có ô chọn tên riêng (người nhập hoá đơn) */
        var ng = ngS = coTen ? null : nguoiSua();
        var msg = el('p', { class: 'pkc-no', role: 'alert' }), no = el('button', { class: 'no', type: 'button' }, ['Huỷ']), ok = el('button', { class: okCls, type: 'button' }, [okText]);
        var sub = el('dialog', { class: 'pkd-s', 'aria-label': title }, [el('h3', {}, [title])].concat(kids, [ng && ng.box, msg, el('div', { class: 'pkd-act' }, [no, ok])]));
        var busy = false, force = false;
        sub.addEventListener('input', function () { msg.textContent = ''; if (force) { force = false; ok.textContent = okText; } });
        no.onclick = function () { sub.close(); };
        sub.addEventListener('cancel', function (e) { if (busy) e.preventDefault(); });
        sub.addEventListener('close', function () { sub.remove(); });
        ok.onclick = function () {
          if (ng && !ng.ok()) { msg.textContent = NS0; return; }
          busy = true; ok.disabled = no.disabled = true; ok.textContent = 'Đang ghi…'; msg.textContent = '';
          var fail = function (m) { busy = false; ok.disabled = no.disabled = false; ok.textContent = force ? 'Vẫn ghi' : okText; msg.textContent = m; };
          run(force).then(function (j) {
            if (j.ask) { force = true; return fail('⚠️ ' + j.ask); }
            if (!j.ok) return fail(j.error || 'Chưa ghi được, thử lại nhé.');
            busy = false; sub.close(); apply(j, say);
          }).catch(function () { fail('Mất kết nối, chưa chắc đã ghi xong. Tải lại trang để kiểm tra trước khi bấm lại.'); });
        };
        dlg.append(sub); sub.showModal();
        return ok;
      }
      function apply(j, say) {
        var from = h.lop, was = h.off, phai = h.phai, owed = h.con > 0;
        fee = j.fee || fee; changed = true; if (TH && j.fee) TH.hd = j.fee.hd; setTimeout(thuCount, 0);
        if (say) {
          var up = j.hs.row !== h.row, L2 = lopOf(j.hs.lop), no2 = j.hs.con > 0;
          if (up) { h = j.hs; D.hs.push(h); if (L2) { L2.hs++; if (opt.onSize) opt.onSize(L2.lich, L2.hs); } } else Object.keys(j.hs).forEach(function (k) { h[k] = j.hs[k]; });
          if (L2) L2.no = Math.max(0, L2.no + (no2 ? 1 : 0) - (!up && owed ? 1 : 0));
          paint(say(j)); body.parentNode.scrollTop = 0;
          if (up) loadCard();
          return;
        }
        Object.keys(j.hs).forEach(function (k) { h[k] = j.hs[k]; });
        var bump = function (id, n) { var L = lopOf(id); if (!L) return; L.hs = Math.max(0, L.hs + n); if (h.con > 0) L.no = Math.max(0, L.no + n); if (opt.onSize) opt.onSize(L.lich, L.hs); };
        if (from !== h.lop && TH && TH.che) { var ck = TH.che[h.ten + '|' + from]; if (ck) TH.che[h.ten + '|' + h.lop] = ck; }
        if (from !== h.lop) { bump(from, -1); bump(h.lop, 1); } else if (was !== h.off) bump(h.lop, h.off ? -1 : 1);
        paint(from !== h.lop ? '✅ Đã chuyển sang ' + lopName(lopOf(h.lop), h.lop) + (phai !== h.phai ? '. Phải thu đổi từ ' + vnd(phai) + ' thành ' + vnd(h.phai) + ', còn lại ' + (h.con > 0 ? vnd(h.con) : h.con < 0 ? 'dư ' + vnd(-h.con) : '0 đ') : '') + '.' : h.off ? '✅ Đã ghi nghỉ học.' : '✅ Bé đã học lại.');
        body.parentNode.scrollTop = 0;
        if (from !== h.lop) loadCard();
      }
      function info(L) { var c = opt.cls && opt.cls(L.lich), g = c && c.gio ? Object.keys(c.gio).map(function (k) { return c.gio[k]; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join(', ') : ''; return [L.gv, c ? (c.days + ' ' + g).trim() : '', L.hs + ' bé'].filter(Boolean).join(' · '); }
      function moveSheet() {
        var from = lopOf(h.lop), pick = null, sum = el('div', { class: 'pkd-sum' }), warn = el('p', { class: 'pkc-m' });
        var pk = picker(function (L) { pick = L; show(); });
        var ok = sheet('🔁 Chuyển lớp cho ' + (nick(h.ten) || bare(h.ten)), [el('p', { class: 'pkc-m' }, ['Chọn lớp mới. Sĩ số trên Lịch dạy tự cập nhật.'])].concat(pk, [sum, warn]), 'Xác nhận chuyển lớp', 'yes', function () { return api(me({ type: 'hs_move', to: pick.id.trim() })); });
        /* chuyển lớp giữa khoá: chọn lớp xong thì sang bảng tính học phí dư lớp cũ và học phí lớp mới (office/phieu-hp.js), lưu ở đó mới chuyển */
        if (D.cl && window.PKHp && h.hp) {
          ok.textContent = 'Tiếp: tính học phí'; ok.closest('dialog').querySelectorAll('.pkd-f').forEach(function (x) { x.hidden = true; x.style.display = 'none'; });
          ok.onclick = function () { ok.closest('dialog').close(); moPhieuHp(h, { from: from, to: pick, xong: function (j) { apply(j); } }); };
        }
        ok.disabled = true; sum.hidden = true;
        function show() {
          ok.disabled = false; sum.hidden = false; sum.textContent = '';
          var side = function (n, a, b, c) { return el('div', {}, [el('b', {}, [n]), el('small', { class: c }, [a == null ? '' : a + ' → ' + b + ' bé'])]); };
          sum.append(side(lopName(from, h.lop), from ? from.hs : null, from ? Math.max(0, from.hs - 1) : 0, 'dn'), el('span', {}, ['➜']), side(pick.lich, pick.hs, pick.hs + 1, 'up'));
          if (D.cl && window.PKHp && h.hp) { warn.textContent = 'Bước sau: web tính học phí dư của lớp cũ, trừ các buổi lớp mới đã học và làm phiếu báo phụ huynh.'; return; }
          var a = from ? from.hp + from.tl : 0, b = pick.hp + pick.tl;
          warn.textContent = from && a !== b ? '💰 Lớp mới có học phí + tài liệu ' + vnd(b) + ' (lớp cũ ' + vnd(a) + '), nên số phải thu của bé có thể đổi theo. Tiền đã đóng vẫn giữ.' : 'Tiền đã đóng ở lớp cũ vẫn được tính cho bé.';
        }
      }
      function offSheet() {
        var L = lopOf(h.lop), n = L ? L.hs : 0, nk = nick(h.ten) || bare(h.ten);
        var ly = el('textarea', { rows: 2, maxlength: 200, placeholder: 'Bấm lý do ở trên hoặc gõ vào đây' }), nhanh = el('div', { class: 'pkh-chips', style: 'flex-wrap:wrap;margin:0 0 8px' }, ['Bận lịch học ở trường', 'Chuyển nhà', 'Học phí', 'Chưa hợp lớp', 'Sức khoẻ', 'Tạm nghỉ, sẽ học lại'].map(function (t) {
          var b = el('button', { type: 'button' }, [t]); b.onclick = function () { ly.value = t; ly.dispatchEvent(new Event('input', { bubbles: true })); ly.focus(); }; return b;
        }));
        var hoi = h.off ? [] : [nhanh, el('label', { class: 'pkd-f' }, [el('span', {}, ['Lý do nghỉ học (bắt buộc)']), ly])];
        sheet(h.off ? '▶️ Cho ' + nk + ' học lại?' : '⏸️ ' + nk + ' nghỉ học?', [el('p', { class: 'pkc-m' }, [(h.off ? 'Bé được tính lại vào lớp ' : 'Bé không còn được tính vào lớp ') + lopName(L, h.lop) + (L ? ' (' + n + ' → ' + (h.off ? n + 1 : Math.max(0, n - 1)) + ' bé)' : '') + '. ' + (h.off ? '' : 'Thông tin và bài tập của bé vẫn giữ, bấm Học lại bất cứ lúc nào.')])].concat(hoi),
          h.off ? 'Xác nhận học lại' : 'Xác nhận nghỉ học', h.off ? 'yes' : 'yes red', function () {
            var t = ly.value.replace(/\s+/g, ' ').trim(); if (!h.off && !t) { ly.focus(); return Promise.resolve({ ok: false, error: 'Cần nhập lý do nghỉ học.' }); }
            return api(me({ type: 'hs_off', off: h.off ? 0 : 1, ly: h.off ? '' : t })).then(function (j) { if (j.ok) j.hs.ld = j.hs.off ? { d: new Date(Date.now() + 252e5).toISOString().slice(0, 10), t: t } : null; return j; });
          });
      }
    }

    /* ---- 📋 Danh sách lớp: thẻ từng lớp, lớp học đủ buổi mà chưa chốt lên trước; Kết khoá / Lên cấp độ mới (chỉ tài khoản Tổng) ---- */
    function lopTT(L) {
      var c = opt.cls && opt.cls(L.lich); if (c && lk(c.lop) !== lk(L.lich) && D.lop.some(function (x) { return lk(x.lich) === lk(c.lop); })) c = null;   /* STARTERS C43 và GRF STARTERS C43 là 2 lớp khác nhau */
      var t = (c && window.PKC && PKC.total(c)) || L.buoi || 0, n = c ? +c.buoi || 0 : 0, o = { c: c, n: n, t: t };
      if (!/^not$/i.test(L.tt.trim())) { o.k = 'd'; o.s = 'Đã kết khoá'; }
      else if (c && laBt(L) && PKC.isEnded(c)) { o.k = 'h'; o.s = '🔔 Đã học xong'; }
      else if (c && t && (n >= t || PKC.isEnded(c))) { o.k = 'h'; o.s = '🔔 Đã học xong'; }
      else if (c && t && t - n <= 3) { o.k = 's'; o.s = '⏰ Còn ' + (t - n) + ' buổi'; }
      else { o.k = 'm'; o.s = 'Đang học'; }
      return o;
    }
    function hsOf(L) { return D.hs.filter(function (h) { return h.lop.trim() === L.id.trim(); }); }
    /* 🖨 bản điểm danh A4 của lớp (office/indd.js): chỉ các bé đang học */
    function nutInDD(L, o) {
      var b = el('button', { type: 'button', class: 'pkl-in', title: 'In điểm danh', 'aria-label': 'In điểm danh ' + L.lich }, ['🖨']);
      b.onclick = function () { PKInDD.mo({ lop: L.lich, gio: PKInDD.gio(o.c), d1: L.d1, d2: L.kt, buoi: o.t, hs: hsOf(L).filter(function (h) { return !h.off; }).map(function (h) { return { ten: bare(h.ten), nick: nick(h.ten), ph: String(h.ph || '').trim() }; }) }); };
      return b;
    }
    function lopTab() {
      cssHs(); cssOnce('pkf-css', fcss);
      var S = [['', 'Đang mở'], ['h', '🔔 Đã học xong, chưa kết khoá'], ['s', '⏰ Sắp kết khoá'], ['d', 'Đã kết khoá']], cur = '', noteT = '', tim = '';
      /* ô tìm: tên lớp, giáo viên hoặc tên bé, gõ tới đâu lọc tới đó; 3 ô chọn lớp, giáo viên, cấp độ: chọn là lọc ngay */
      var q = el('input', { type: 'search', placeholder: 'Ví dụ: Movers C42, Ms Lan, Luna', autocomplete: 'off' }), fl = el('select'), fg = el('select'), fc = el('select');
      var o1 = function (chu, i) { return el('label', {}, [el('span', {}, [chu]), i]); }, xoa = el('button', { type: 'button', class: 'pkf-x' }, ['Xoá lọc']), lv = function (L) { return PKLoc.level(L.lich); };
      var loc = el('form', { class: 'pkf', role: 'search' }, [o1('Tìm lớp, giáo viên hoặc tên bé', q), o1('Lớp', fl), o1('Giáo viên', fg), o1('Cấp độ', fc), el('button', { type: 'submit' }, ['🔍 Tìm kiếm'])]);
      var chips = el('div', { class: 'pkh-chips', role: 'group', 'aria-label': 'Tình trạng' }), note = el('div'), info = el('p', { class: 'pkc-m', role: 'status' }), box = el('div', { class: 'pkn-g' });
      loc.onsubmit = function (e) { e.preventDefault(); tim = fold(q.value.trim()); draw(); };
      q.oninput = function () { var t = fold(q.value.trim()); if (t !== tim) { tim = t; draw(); } };
      fl.onchange = fg.onchange = fc.onchange = function () { draw(); };
      xoa.onclick = function () { q.value = tim = fl.value = fg.value = fc.value = ''; draw(); q.focus(); };
      panel.append(loc, chips, note, el('div', { class: 'pkf-i' }, [info, xoa]), box); draw();
      function hit(L) { return tim ? hsOf(L).filter(function (h) { return fold(h.ten).indexOf(tim) >= 0; }) : []; }
      /* mỗi ô chỉ còn các lựa chọn có lớp khớp với những ô kia */
      function chon(s, chu, R, lay, tru) {
        var v = s.value, A = []; R.forEach(function (x) { var k = lay(x.L); if (k && A.indexOf(k) < 0 && khop(x.L, tru)) A.push(k); }); if (v && A.indexOf(v) < 0) A.push(v);
        A.sort(function (a, b) { return a.localeCompare(b, 'vi', { numeric: true }); });
        s.replaceChildren.apply(s, [el('option', { value: '' }, [chu])].concat(A.map(function (k) { return el('option', { value: k }, [k]); }))); s.value = v; s.classList.toggle('on', !!v);
      }
      function khop(L, tru) { return (tru === 'l' || !fl.value || L.lich === fl.value) && (tru === 'g' || !fg.value || L.gv === fg.value) && (tru === 'c' || !fc.value || lv(L) === fc.value) && (!tim || fold(L.lich + ' ' + L.gv).indexOf(tim) >= 0 || hit(L).length > 0); }
      function say(t) { noteT = t; draw(); scrollTo(0, 0); }
      function draw() {
        var R = D.lop.filter(function (L) { return /^(not|done)$/i.test(L.tt.trim()); }).map(function (L) { return { L: L, o: lopTT(L) }; }), rk = { h: 0, s: 1, m: 2, d: 3 };
        var ok = function (x, k) { return k ? x.o.k === k : x.o.k !== 'd'; }, T = R.filter(function (x) { return ok(x, cur); });
        chon(fl, 'Tất cả', T, function (L) { return L.lich; }, 'l'); chon(fg, 'Tất cả', T, function (L) { return L.gv; }, 'g'); chon(fc, 'Tất cả', T, lv, 'c'); q.classList.toggle('on', !!tim); xoa.hidden = !(tim || fl.value || fg.value || fc.value);
        chips.textContent = '';
        S.forEach(function (c) {
          var b = el('button', { type: 'button', 'aria-pressed': String(c[0] === cur) }, [c[1] + ' (' + R.filter(function (x) { return ok(x, c[0]) && khop(x.L); }).length + ')']);
          b.onclick = function () { cur = c[0]; draw(); }; chips.append(b);
        });
        note.textContent = ''; if (noteT) note.append(el('p', { class: 'pkd-ok', role: 'status' }, [noteT]));
        var list = R.filter(function (x) { return ok(x, cur) && khop(x.L); });
        if (cur === 'd') list.reverse(); else list.sort(function (a, b) { return rk[a.o.k] - rk[b.o.k] || a.L.lich.localeCompare(b.L.lich, 'vi', { numeric: true }); });
        var kh = tim ? list.reduce(function (a, x) { return a + hit(x.L).length; }, 0) : 0;
        info.textContent = (kh ? 'Tìm thấy ' + kh + ' bé khớp “' + q.value.trim() + '” · ' : '') + list.length + ' lớp · ' + list.reduce(function (a, x) { return a + x.L.hs; }, 0) + ' bé · bấm tên lớp để xem danh sách bé' + (D.role === 'admin' ? D.v >= 4 ? '' : ' · ' + OLD : ' · Kết khoá và Lên cấp độ mới dùng ở tài khoản Tổng') + (D.v >= 7 ? '' : ' · Thêm và sửa học sinh: ' + OLD);
        box.textContent = ''; list.forEach(function (x) { box.append(card(x.L, x.o)); });
        if (!list.length) box.append(el('p', { class: 'pkf-0' }, ['Không có lớp nào khớp. Bấm Xoá lọc hoặc chọn tình trạng khác ở trên.']));
      }
      function card(L, o) {
        var c = o.c, t = el('button', { type: 'button', class: 'pkl-t' }, [el('span', {}, [el('b', {}, [L.lich]), el('small', {}, [[L.gv, c && c.days].filter(Boolean).join(' · ')])]), el('em', {}, [o.s])]);
        t.onclick = function () { lopCard(L, o, draw); };
        var btn = function (cls, tx, fn) { var b = el('button', { type: 'button', class: cls }, [tx]); b.disabled = !(D.v >= 4); b.onclick = fn; return b; };
        return el('section', { class: 'pkl k' + o.k, style: '--c:' + gvCol(L.gv) }, [el('div', { class: 'pkl-d' }, [t, nutInDD(L, o)]),
          o.k === 'd' ? null : el('span', { class: 'pkn-p' }, [el('i', { style: 'width:' + (o.t ? Math.min(100, Math.round(100 * o.n / o.t)) : 0) + '%' })]),
          el('div', { class: 'pkl-i' }, [o.k === 'd' ? null : el('span', {}, [c ? '📖 Buổi ' + o.n + (o.t ? '/' + o.t : '') : '📅 Không thấy trên lịch dạy tháng này']), el('span', {}, ['👧 ' + L.hs + ' bé']), laBt(L) ? el('span', {}, ['🧩 Bổ trợ']) : null, btCho(L) ? el('span', {}, ['🔔 Thu sau khi lớp kết']) : L.no ? el('span', { class: 'no' }, ['💸 ' + L.no + ' bé còn nợ']) : null]),
          tim && hit(L).length ? el('div', { class: 'pkf-h' }, hit(L).map(function (h) { var b = el('button', { type: 'button' }, ['👧 ', el('b', {}, [nick(h.ten) || bare(h.ten)]), nick(h.ten) ? ' ' + bare(h.ten) : '', h.off ? ' (nghỉ học)' : '']); b.onclick = function () { hsCard(h, draw); }; return b; })) : null,
          o.k === 'd' ? null : nutThem(L, function (h, t) { draw(); lopCard(L, o, draw, t); }),
          D.role !== 'admin' ? null : el('div', { class: 'pkd-act' }, o.k === 'd' ? [btn('mv', '↩️ Mở lại lớp', function () { endSheet(L, o, say); })] : [btn('off', '🏁 Kết khoá', function () { endSheet(L, o, say); }), laBt(L) ? null : btn('up', '⬆️ Lên cấp độ mới', function () { upLop(L, o, say); })]),
          o.k === 'm' || laBt(L) ? null : nutPhieu(L)]);
      }
    }
    /* 📣 Phiếu kết khoá (office/phieu.js): thông báo nhóm lớp và thông báo riêng từng phụ huynh */
    var PH = null;
    function phieu() { return PH || (PH = PKPhieu.tao({ el: el, api: api, D: function () { return D; }, opt: opt, OLD: OLD, lopOf: lopOf, shortLop: shortLop, cut: cut, hsOf: hsOf, lopTT: lopTT, nextOf: nextOf, nguoiSua: nguoiSua, nick: nick, bare: bare, lk: lk, cssHs: cssHs })); }
    function nutPhieu(L) { var b = el('button', { type: 'button' }, ['📣 Phiếu kết khoá']); b.disabled = !(D.v >= 9); if (b.disabled) b.title = OLD; b.onclick = function () { phieu().mo(L); }; return el('div', { class: 'pkd-act ph' }, [b]); }
    /* bao: câu báo vừa thêm / sửa; nhom: các mã lớp cùng tên trên lịch dạy (mở từ ô lớp) */
    function lopCard(L, o, done, bao, nhom) {
      cssHs();
      var hs = [].concat.apply([], (nhom || [L]).map(hsOf)), dlg = el('dialog', { class: 'pkd', 'aria-label': 'Lớp ' + L.lich }), x = el('button', { class: 'pkd-x', type: 'button', 'aria-label': 'Đóng' }, ['✕']);
      x.onclick = function () { dlg.close(); }; dlg.onclick = function (e) { if (e.target === dlg) dlg.close(); }; dlg.addEventListener('close', function () { dlg.remove(); });
      dlg.append(x, el('div', { class: 'pkd-in' }, [el('section', { class: 'pkd-b' }, [el('h3', {}, ['📋 ' + L.lich, el('small', {}, [hs.filter(function (h) { return !h.off; }).length + ' bé'])]), el('p', { class: 'pkc-m' }, [[L.gv, o.s, L.id].filter(Boolean).join(' · ')]),
        bao ? el('p', { class: 'pkd-ok', role: 'status' }, [bao]) : null, moCua(L) ? nutThem(L, lai) : null, laBt(L) && moCua(L) ? btNhac(L, done) : null, D.v >= 7 ? null : el('p', { class: 'pkc-m' }, ['Thêm và sửa học sinh: ' + OLD]),
        el('ul', { class: 'pkd-hw' }, hs.map(function (h) {
          var nk = nick(h.ten), b = el('button', { type: 'button', class: 'pkn-w' }, [el('b', {}, [nk || bare(h.ten)]), el('small', {}, [[nk ? bare(h.ten) : '', h.off ? 'nghỉ học' : ''].filter(Boolean).join(' · ')])]);
          b.onclick = function () { dlg.close(); hsCard(h, done); };
          if (laBt(L)) { var bn = el('button', { type: 'button', class: 'pkn-b' }, [btChua(h) ? '✏️ Nhập số buổi' : '✏️ ' + (h.con > 0 ? 'còn ' + vnd(h.con) : '✓ đã đóng')]); bn.onclick = function () { btSheet(h, function (t) { lai(h, t); }); }; return el('li', {}, [b, bn]); }
          return el('li', {}, [b, el('em', { class: h.con > 0 ? 'n' : 'y', style: 'font-size:15px;white-space:nowrap' }, [h.con > 0 ? 'còn ' + vnd(h.con) : '✓']), nutSua(h, lai), D.xoa ? nutXoa(h, function (t) { lai(null, t); }) : null]);
        }))])]));
      document.body.append(dlg); dlg.showModal();
      function lai(h, t) { dlg.close(); done(); lopCard(L, o, done, t, nhom); }
    }
    /* ===== Thêm học sinh mới, sửa thông tin học sinh: dùng chung ở mục Học sinh, Danh sách lớp và ô lớp ===== */
    function cssHs() { cssOnce('pkh-css', hcss); cssOnce('pkd-css', dcss); cssOnce('pkn-css', tcss); cssOnce('pkl-css', lcss); cssOnce('pkm-css', mcss); cssOnce('pke-css', ecss); }
    function moCua(L) { return /^not$/i.test(String(L.tt).trim()); }
    /* 📥 bé vào lớp giữa khoá: D.vgk (vgkMap_ ở Apps Script), khoá = họ tên | mã lớp */
    function vgkOf(h) { return (D && D.vgk && D.vgk[String(h.ten).trim() + '|' + String(h.lop).trim()]) || null; }
    function vgkChu(v) { return 'Vào học ' + vdate(v.ngay) + (v.tru ? ' từ buổi ' + (v.tru + 1) + ', còn học ' + (v.tong - v.tru) + '/' + v.tong + ' buổi' : ''); }
    /* 📄 phiếu thông báo học phí (office/phieu-hp.js) */
    /* giá lớp mới của bé chuyển lớp: bé đang đóng giá niêm yết thì lớp mới tính niêm yết, đang đóng ưu đãi thì tính ưu đãi; không khớp bảng giá (office/phieu.js) thì theo học phí của lớp trong file */
    function giaCl(h, cu, moi) {
      var G = window.PKPhieu ? PKPhieu.GIA : {}, c = function (L) { return L ? String(L.lich).toUpperCase().replace(/ [A-D]\d+$/, '') : ''; }, a = G[c(cu)], b = G[c(moi)], k = a && b ? (h.hp === a[0] ? 0 : h.hp === a[1] ? 1 : -1) : -1;
      /* sách: cùng cấp thì bé dùng tiếp sách cũ; khác cấp thì bé chưa có sách, tính sách khoá A */
      return { gia: b ? [b[0], +b[1] || 0] : null, hp: k >= 0 && b[k] ? b[k] : moi.hp, tl: c(cu) === c(moi) ? 0 : b ? +b[2][0] || 0 : moi.tl };
    }
    function moPhieuHp(h, cl) {
      if (cl) return moChuyen(h, cl);
      var jl = null, dong = function () { var c = document.querySelector('dialog.pkd[open]'); if (jl && c && c.veLai) c.veLai(jl); };
      var L = lopOf(h.lop) || {}, v = vgkOf(h), lop = lopName(L, h.lop), g = TH && TH.kg && L.lich ? kgLop(L) : null, tu = bare(h.ten).split(' ');
      PKHp.mo({ ten: v && v.cl ? tenCl(h).ten : tu.slice(tu.length > 2 ? -2 : 0).join(' '), ck: v && v.cl ? tenCl(h).ck : '', lop: lop, cap: lop.replace(/ [A-D]\d+$/, ''), tong: (v && v.tong) || L.buoi || 30, hp: h.hp || 0, giam: Math.max(0, (h.giam || 0) - (v && v.cl ? v.cl.du : 0)) /* cột Giảm giá đã gồm học phí dư lớp cũ */, tl: h.tl || 0, tru: v ? v.tru : 0, ngay: v ? v.ngay : h.dk || '', kg: g && !g.som ? g.d : L.d1 || '', nd: v ? v.nd : '', cl: v && v.cl ? Object.assign({}, v.cl) : null, gia: giaCl(h, null, L.lich ? L : { lich: '', hp: 0, tl: 0 }).gia,
        dem: function (n) { return api({ type: 'vgk_dem', lop: h.lop.trim(), ngay: n }); }, ng: nguoiSua(), dong: dong,
        luu: function (o, phi) { var q = { type: 'hs_vgk', ten: h.ten, lop: h.lop, row: h.row, vao: o, phi: phi ? 1 : 0 }; if (this.ng) this.ng.add(q); return api(q); },
        xong: function (j) { D.vgk[String(h.ten).trim() + '|' + String(h.lop).trim()] = j.vgk; var no0 = h.con > 0, l = lopOf(h.lop); Object.keys(j.hs).forEach(function (k) { h[k] = j.hs[k]; }); if (l && no0 !== (h.con > 0) && !h.off) l.no = Math.max(0, l.no + (no0 ? -1 : 1)); if (opt.onData) opt.onData(D); thuCount(); jl = j; } });
    }
    function tenCl(h) { var t = bare(h.ten), n = nick(h.ten), w = t.split(' '); return { ten: n || w.slice(w.length > 2 ? -2 : 0).join(' '), ck: w.slice(w.length > 2 ? -2 : 0).join(' ') + (n ? ' ' + n : '') }; }
    function moChuyen(h, m) {
      var v = vgkOf(h), cu = m.from || {}, L = m.to, lop = lopName(L, L.id), g = giaCl(h, cu, L), id0 = h.lop.trim(), t = tenCl(h), ng = nguoiSua(), xong = 0;
      var c = { lop: lopName(cu, h.lop), tong: (v && v.tong) || cu.buoi || 30, tru: v ? v.tru : 0, hoc: v ? v.tru : 0, hp: h.hp - h.giam + (v && v.cl ? v.cl.du : 0), no: h.con, du: 0 }; c.du = PKHp.du(c);
      var gui = function (q) { if (ng) ng.add(q); return api(q); }, nay = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10), kg = TH && TH.kg && L.lich ? kgLop(L) : null;
      PKHp.mo({ ten: t.ten, ck: t.ck, lop: lop, cap: lop.replace(/ [A-D]\d+$/, ''), tong: L.buoi || 30, hp: g.hp, giam: 0, tl: g.tl, tru: 0, ngay: nay, kg: kg && !kg.som ? kg.d : L.d1 || '', gia: g.gia, cl: c, nut: '✅ Chuyển lớp và lưu',
        dem: function (n) { return api({ type: 'vgk_dem', lop: L.id.trim(), ngay: n }); }, demCu: function (n) { return api({ type: 'vgk_dem', lop: id0, ngay: n }); }, ng: ng,
        luu: function (o, phi) { return gui(xong ? { type: 'hs_vgk', ten: h.ten, lop: h.lop, row: h.row, vao: o, phi: phi ? 1 : 0 } : { type: 'hs_move', ten: h.ten, lop: h.lop, row: h.row, to: L.id.trim(), vao: o }); },
        xong: function (j) { D.vgk[String(j.hs.ten).trim() + '|' + String(j.hs.lop).trim()] = j.vgk; var moi = !xong; xong = 1; if (moi) m.xong(j); else { Object.keys(j.hs).forEach(function (k) { h[k] = j.hs[k]; }); if (opt.onData) opt.onData(D); thuCount(); } } });
    }
    function nutThem(L, xong, chu) {
      var b = el('button', { type: 'button', class: 'pke-add' }, [chu || (laBt(L) ? '➕ Thêm bé đang học' : '➕ Thêm học sinh')]); b.disabled = !(D.v >= 7); if (b.disabled) b.title = OLD;
      b.onclick = function (e) { e.stopPropagation(); if (laBt(L)) btThem(L, function (t) { xong(null, t); }); else hsForm(null, L, xong); }; return b;
    }
    function nutSua(h, xong, chu) {
      var b = el('button', { type: 'button', class: 'pke-ed', 'aria-label': 'Sửa thông tin ' + (nick(h.ten) || bare(h.ten)) }, [chu || '✏️']); b.disabled = !(D.v >= 7); b.title = b.disabled ? OLD : 'Sửa thông tin';
      b.onclick = function (e) { e.stopPropagation(); hsForm(h, null, xong); }; return b;
    }
    /* 🗑 xoá bé nhập nhầm khỏi lớp (hs_xoa); máy chủ cất lại cả dòng nên bấm Hoàn tác là có lại (hs_phuc). xong(câu báo) chạy khi đóng bảng kết quả */
    function nutXoa(h, xong, chu) {
      var b = el('button', { type: 'button', class: chu ? 'pke-xd' : 'pke-ed pke-x', 'aria-label': 'Xoá ' + (nick(h.ten) || bare(h.ten)) + ' khỏi danh sách', title: 'Xoá học sinh nhập nhầm' }, [chu || '🗑']);
      b.onclick = function (e) { e.stopPropagation(); xoaSheet(h, xong); }; return b;
    }
    function xoaSheet(h, xong) {
      cssHs(); var ten = nick(h.ten) || bare(h.ten), L = lopOf(h.lop), lop = lopName(L, h.lop), khac = D.hs.filter(function (x) { return x !== h && fold(x.ten.trim()) === fold(h.ten.trim()) && x.lop.trim() !== h.lop.trim(); }).length;
      var y = function (t) { return el('li', {}, [t]); };
      lopSheet('🗑 Xoá ' + ten + ' khỏi lớp ' + lop + '?', [el('div', { class: 'pke-be' }, [el('b', {}, [bare(h.ten) + (nick(h.ten) ? ' (' + nick(h.ten) + ')' : '')]), el('small', {}, [[lop, h.gv, h.sdt].filter(Boolean).join(' · ')])]),
        el('ul', { class: 'pke-y' }, [y('Chỉ dùng khi nhập nhầm. Bé học thật rồi nghỉ thì bấm Nghỉ học.'), y('Bé đã có tiền thu ở lớp này thì không xoá được.'), khac ? y('Bé còn tên ở ' + khac + ' lớp khác, các lớp đó giữ nguyên.') : null])], 'Xoá học sinh', 'yes red', function (force, ng) {
        var q = { type: 'hs_xoa', ten: h.ten, lop: h.lop, row: h.row }; if (force) q.force = 1; if (ng) ng.add(q); return api(q).then(function (j) { if (j.ok) j.ns = q.ns; return j; });
      }, function (j) {
        var dem = function (x, n) { var l = lopOf(x.lop); if (!l || x.off) return; l.hs = Math.max(0, l.hs + n); if (x.con > 0) l.no = Math.max(0, l.no + n); if (opt.onSize) opt.onSize(l.lich, l.hs); }, lam = function () { if (opt.onData) opt.onData(D); thuCount(); };
        D.hs.splice(D.hs.indexOf(h), 1); D.hs.forEach(function (x) { if (x.row > j.row) x.row--; }); dem(h, -1); lam();
        var bao = 'Đã xoá ' + ten + ' khỏi lớp ' + lop + '.', msg = el('p', { class: 'pkc-no', role: 'alert' }), ng = nguoiSua(), lui = el('button', { type: 'button', class: 'no' }, ['↶ Hoàn tác']), ok = el('button', { type: 'button', class: 'yes' }, ['Xong']);
        var kq = el('dialog', { class: 'pkd-s', 'aria-label': bao }, [el('h3', {}, ['✅ ' + bao]), el('p', { class: 'pkc-m' }, ['Lỡ xoá nhầm bé thì bấm Hoàn tác, thông tin có lại như cũ.']), ng && ng.box, msg, el('div', { class: 'pkd-act' }, [lui, ok])]), busy = false;
        if (ng) { ng.box.style.display = 'none'; if (j.ns) ng.box.querySelector('select').value = j.ns; }
        ok.onclick = function () { kq.close(); }; kq.addEventListener('cancel', function (e) { if (busy) e.preventDefault(); }); kq.addEventListener('close', function () { kq.remove(); xong('✅ ' + bao); });
        lui.onclick = function () {
          var q = { type: 'hs_phuc', id: j.id }; if (ng) { if (!ng.ok()) { ng.box.style.display = ''; msg.textContent = NS0; return; } ng.add(q); }
          busy = true; lui.disabled = ok.disabled = true; lui.textContent = 'Đang ghi…'; msg.textContent = '';
          var loi = function (t) { busy = false; lui.disabled = ok.disabled = false; lui.textContent = '↶ Hoàn tác'; msg.textContent = t; };
          api(q).then(function (r) { if (!r.ok) return loi(r.error || 'Chưa ghi được, thử lại nhé.'); busy = false; D.hs.push(r.hs); dem(r.hs, 1); lam(); bao = 'Đã khôi phục ' + ten + ' ở lớp ' + lop + '.'; kq.close(); }).catch(function () { loi('Mất kết nối. Tải lại trang để kiểm tra trước khi bấm lại.'); });
        };
        document.body.append(kq); kq.showModal();
      }, 'xoa');
    }
    /* h: bé đang có (sửa) hoặc null (thêm mới, L = lớp chọn sẵn). xong(bé, câu báo) chạy sau khi đã ghi */
    function hsForm(h, L, xong) {
      cssHs();
      var nay = new Date(Date.now() + 252e5).toISOString().slice(0, 10), gon = function (t) { return String(t == null ? '' : t).replace(/\s+/g, ' ').trim(); }, mk = (String(h ? h.ten : '').match(/\(([^)]*)\)/) || ['', ''])[1];
      var cu = h ? { ten: bare(h.ten), nick: PKTen.dep(mk), ns: gon(h.ns), gt: gon(h.gt), ph: gon(h.ph), sdt: gon(h.sdt), nghe: gon(h.nghe), dc: gon(h.dc), note: gon(h.note), dk: h.dk || '' } : { ten: '', nick: '', ns: '', gt: '', ph: '', sdt: '', nghe: '', dc: '', note: '', dk: nay }, I = {}, demBuoi = function () {};
      var o = function (k, chu, a) { I[k] = el('input', Object.assign({ type: 'text', autocomplete: 'off' }, a || {})); I[k].value = cu[k]; return el('label', { class: 'pkd-f' }, [el('span', {}, [chu]), I[k]]); }, hai = function (a, b) { return el('div', { class: 'pkd-2' }, [a, b]); };
      I.gt = el('select', {}, [['', 'Chưa ghi'], ['Nam', 'Nam'], ['Nữ', 'Nữ']].concat(cu.gt && ['Nam', 'Nữ'].indexOf(cu.gt) < 0 ? [[cu.gt, cu.gt]] : []).map(function (x) { return el('option', { value: x[0] }, [x[1]]); })); I.gt.value = cu.gt;
      var gt = el('label', { class: 'pkd-f' }, [el('span', {}, ['Giới tính']), I.gt]), lop = null, tien = el('p', { class: 'pkc-m', 'aria-live': 'polite' }), kids = [];
      if (!h) {
        lop = el('select', {}, [el('option', { value: '' }, ['Chọn lớp…'])].concat(D.lop.filter(function (x) { return moCua(x) && !laBt(x); }).sort(function (a, b) { return a.lich.localeCompare(b.lich, 'vi', { numeric: true }); }).map(function (x) { return el('option', { value: x.id.trim() }, [x.lich + (x.gv ? ' · ' + x.gv : '') + ' · ' + x.hs + ' bé']); })));
        lop.value = L ? L.id.trim() : ''; if (lop.selectedIndex < 0) lop.value = '';
        var tinh = function () { var x = lopOf(lop.value); tien.textContent = x ? 'Tự điền theo lớp: học phí ' + vnd(x.hp) + ' · sách ' + (x.tl ? vnd(x.tl) : '0 đ') + '. Cần sửa thì vào thẻ của bé sau khi thêm.' : ''; }; lop.onchange = function () { tinh(); demBuoi(); }; tinh();
        kids.push(el('label', { class: 'pkd-f' }, [el('span', {}, ['Lớp (bắt buộc)']), lop]), tien);
      }
      kids.push(hai(o('ten', 'Họ và tên (bắt buộc)', { maxlength: 80, placeholder: 'NGUYỄN MINH ANH' }), o('nick', 'Tên tiếng Anh', { maxlength: 30, placeholder: 'Emma' })),
        hai(o('ns', 'Năm sinh hoặc ngày sinh', { maxlength: 10, placeholder: '2016 hoặc 25/8/2016' }), gt), hai(o('ph', 'Phụ huynh', { maxlength: 80 }), o('sdt', 'Số điện thoại', { maxlength: 60, inputmode: 'tel' })),
        hai(o('nghe', 'Nghề nghiệp phụ huynh', { maxlength: 80 }), o('dk', 'Ngày đăng ký', { type: 'date' })), o('dc', 'Địa chỉ', { maxlength: 200 }), o('note', 'Ghi chú', { maxlength: 300 }));
      /* 📥 ngày vào học: lớp đang học dở thì web đếm buổi trên Lịch dạy, tự trừ học phí; số buổi và tài liệu sửa tay được */
      var VG = null; if (!h && D.vgk) (function () {
        var fo = function (chu, a) { var i = el('input', Object.assign({ autocomplete: 'off' }, a)); return { i: i, box: el('label', { class: 'pkd-f' }, [el('span', {}, [chu]), i]) }; }, so = function (i) { return +i.value.replace(/\D/g, '') || 0; };
        var v = fo('Ngày vào học', { type: 'date' }), t = fo('Số buổi trừ', { inputmode: 'numeric', maxlength: 3 }), tl = fo('Tài liệu', { inputmode: 'numeric' }), tin = el('p', { class: 'pkd-debt', role: 'status', hidden: '' }), pre = el('p', { class: 'pkc-m', 'aria-live': 'polite', style: 'font-weight:800' }), doi = hai(t.box, tl.box), lan = 0;
        v.i.value = nay; doi.hidden = true; kids.splice(1, 1, v.box, tin, doi, pre); VG = { lay: function () { var L = lopOf(lop.value), n = so(t.i); return L && n ? { ngay: v.i.value, tru: n, tong: L.buoi, hp: L.hp || 0, giam: tru(L, n), tl: so(tl.i), nd: '' } : null; }, loi: function () { var L = lopOf(lop.value), n = so(t.i); return !v.i.value ? 'Chưa chọn ngày vào học.' : L && n && n >= L.buoi ? 'Số buổi trừ phải ít hơn ' + L.buoi + '.' : ''; } };
        function tru(L, n) { return Math.round((L.hp || 0) / (L.buoi || 1) * n / 1000) * 1000; }
        function phi() { var L = lopOf(lop.value), n = so(t.i); if (!L) { pre.textContent = ''; return; } pre.textContent = !n ? tien.textContent : 'Học phí ' + vnd(L.hp) + ' − ' + n + ' buổi ' + vnd(tru(L, n)) + (so(tl.i) ? ' + tài liệu ' + vnd(so(tl.i)) : '') + ' = ' + vnd(L.hp - tru(L, n) + so(tl.i)); }
        demBuoi = function () {
          var L = lopOf(lop.value), k = ++lan; tin.hidden = doi.hidden = true; t.i.value = ''; tl.i.value = L && L.tl ? L.tl.toLocaleString('vi-VN') : ''; phi(); if (!L || !v.i.value) return;
          tin.hidden = false; tin.textContent = 'Đang đếm buổi trên Lịch dạy…';
          var tay = function (c) { if (k !== lan) return; tin.textContent = c; doi.hidden = false; };
          api({ type: 'vgk_dem', lop: L.id.trim(), ngay: v.i.value }).then(function (j) {
            if (k !== lan) return; if (!j.ok || j.tru == null) return tay('Chưa đếm được buổi của lớp này trên Lịch dạy. Nếu lớp đã học rồi thì điền số buổi trừ.');
            if (!j.tru) { tin.hidden = true; return; }
            t.i.value = j.tru; tay('📥 Lớp đang học dở.' + (j.kg ? ' Khai giảng ' + (+j.kg.slice(8) + '/' + +j.kg.slice(5, 7)) + ',' : '') + ' đã học ' + j.tru + ' buổi. Bé vào từ buổi ' + (j.tru + 1) + ', còn học ' + (L.buoi - j.tru) + ' trên ' + L.buoi + ' buổi.'); phi();
          }, function () { tay('Chưa đếm được, kiểm tra mạng nhé. Nếu lớp đã học rồi thì điền số buổi trừ.'); });
        };
        t.i.addEventListener('input', function () { t.i.value = t.i.value.replace(/\D/g, ''); phi(); }); tl.i.addEventListener('input', function () { var n = so(tl.i); tl.i.value = n ? n.toLocaleString('vi-VN') : ''; phi(); }); v.i.addEventListener('change', demBuoi); demBuoi();
      })();
      I.ten.style.textTransform = I.nick.style.textTransform = 'capitalize';
      var doi = el('p', { class: 'pkd-debt', hidden: '' }); if (h) kids.push(doi);
      var moi = function () { var m = {}; Object.keys(I).forEach(function (k) { var v = gon(I[k].value); if (k === 'ten') v = v.toUpperCase(); if (!h || v !== (k === 'ten' ? cu[k].toUpperCase() : cu[k])) m[k] = v; }); if (h && (m.ten != null || m.nick != null)) { m.ten = gon(I.ten.value); m.nick = gon(I.nick.value); } return m; };
      var ok = lopSheet(h ? '✏️ Sửa thông tin ' + (nick(h.ten) || bare(h.ten)) : '➕ Thêm học sinh mới', kids, h ? 'Lưu' : 'Thêm học sinh', 'yes', function (force, ng) {
        var m = moi(), loi = !h && !lop.value ? 'Chưa chọn lớp.' : !gon(I.ten.value) ? 'Chưa nhập họ và tên.' : h && !Object.keys(m).length ? 'Chưa có gì thay đổi.' : VG ? VG.loi() : '';
        if (loi) return Promise.resolve({ error: loi });
        var q = h ? { type: 'hs_edit', ten: h.ten, lop: h.lop, row: h.row, moi: m } : { type: 'hs_new', to: lop.value, moi: m }; if (force) q.force = 1; vao = VG && VG.lay(); if (vao) q.vao = vao;
        return api(ng ? ng.add(q) : q);
      }, function (j) { h ? daSua(j) : daThem(j); }, true);
      ok.closest('dialog').classList.add('pke');
      if (h) ok.closest('dialog').addEventListener('input', function () { var m = moi(); doi.hidden = m.ten == null; doi.textContent = 'Đổi tên thì học phí, điểm danh, phụ đạo, bài tập và phiếu nhận xét cũ của bé cũng đổi theo tên mới.'; });
      (h || L ? I.ten : lop).focus();
      var vao = null;
      function daThem(j) {
        var x = j.hs, l = lopOf(x.lop); D.hs.push(x); if (vao) D.vgk[x.ten.trim() + '|' + x.lop.trim()] = vao;
        if (l) { l.hs++; if (x.con > 0) l.no++; if (opt.onSize) opt.onSize(l.lich, l.hs); }
        if (opt.onData) opt.onData(D); thuCount();
        xong(x, '✅ Đã thêm ' + (nick(x.ten) || bare(x.ten)) + ' vào lớp ' + lopName(l, x.lop) + '. Phải thu ' + (x.phai ? vnd(x.phai) : '0 đ') + (vao ? ', đã trừ ' + vao.tru + ' buổi' : '') + '.');
        if (vao && window.PKHp) moPhieuHp(x);   /* bé vào giữa khoá: mở luôn phiếu để gửi phụ huynh */
      }
      function daSua(j) {
        var t0 = h.ten, l0 = lopOf(h.lop), no0 = h.con > 0, kk = function (t) { return String(t || '').normalize('NFC').toLowerCase().trim(); };
        (j.ds || []).concat([j.hs]).forEach(function (n) {
          var x = n.row === j.hs.row ? h : D.hs.filter(function (y) { return y !== h && kk(y.ten) === kk(t0) && y.lop === n.lop; }).sort(function (a, b) { return Math.abs(a.row - n.row) - Math.abs(b.row - n.row); })[0]; if (!x) return;
          var a = x.ten + '|' + x.lop, b = n.ten + '|' + n.lop; Object.keys(n).forEach(function (k) { x[k] = n[k]; });
          if (a !== b && TH) [TH.nhac, TH.che].forEach(function (m) { if (m && m[a]) { m[b] = m[a]; delete m[a]; } });
        });
        if (l0 && no0 !== (h.con > 0) && !h.off) l0.no = Math.max(0, l0.no + (no0 ? -1 : 1));
        if (opt.onData) opt.onData(D); thuCount();
        xong(h, '✅ Đã lưu thông tin.' + (j.note ? ' ⚠️ ' + j.note : ''), j);
      }
    }
    /* 👧 Học sinh trên ô lớp (Tổng quan, Các lớp): danh sách bé của lớp, thêm và sửa ngay tại chỗ */
    function tuO(c) {
      cssHs();
      var cho = el('dialog', { class: 'pkd-s', 'aria-label': 'Lớp ' + c.lop }), chu = el('p', { class: 'pkc-m', role: 'status' }, ['Đang tải danh sách học sinh…']), x = el('button', { class: 'no', type: 'button' }, ['Đóng']);
      x.onclick = function () { cho.close(); }; cho.addEventListener('close', function () { cho.remove(); });
      cho.append(el('h3', {}, ['👧 ' + c.lop]), chu, el('div', { class: 'pkd-act' }, [x]));
      if (D) return mo();
      document.body.append(cho); cho.showModal();
      (loading || load()).then(function (j) { if (!j.ok) { loading = null; chu.textContent = j.error === 'missing name' ? OLD : j.error || 'Không tải được danh sách.'; return; } D = D || j; if (cho.open) { cho.close(); mo(); } }, function () { loading = null; chu.textContent = 'Không kết nối được. Thử lại sau ít phút.'; });
      function mo() {
        var kk = function (t) { return lk(String(t).toUpperCase().replace(/TYNI/g, 'TINY').replace(/\b(STARTER|MOVER|FLYER)\b/g, '$1S')); }, k = kk(c.lop), tim = function (z) { return D.lop.filter(function (L) { return moCua(L) && kk(L.lich) === z; }); };
        var a = tim(k); if (!a.length) a = tim(k.replace(/^GRF/, '')); if (!a.length) a = tim('GRF' + k);
        if (!a.length) { chu.textContent = 'Lớp này chưa có trong danh sách lớp đang mở (DS CHUONG TRINH) nên chưa xem được học sinh.'; if (!cho.isConnected) document.body.append(cho); if (!cho.open) cho.showModal(); return; }
        a.sort(function (p, q) { return q.hs - p.hs; }); lopCard(a[0], lopTT(a[0]), function () {}, '', a);
      }
    }
    /* bảng xác nhận cho cả lớp; ghi xong thì tải lại dữ liệu trung tâm để mọi mục cùng khớp */
    /* be: bảng thêm / sửa 1 bé: có ô Người sửa, có thể hỏi lại (j.ask), ghi xong không cần tải lại cả trung tâm */
    function lopSheet(title, kids, okText, okCls, run, done, be) {
      var msg = el('p', { class: 'pkc-no', role: 'alert' }), no = el('button', { class: 'no', type: 'button' }, ['Huỷ']), ok = el('button', { class: okCls, type: 'button' }, [okText]), busy = false, force = false, ng = be ? nguoiSua() : null;
      var sub = el('dialog', { class: 'pkd-s', 'aria-label': title }, [el('h3', {}, [title])].concat(kids, [ng && ng.box, msg, el('div', { class: 'pkd-act' }, [no, ok])]));
      no.onclick = function () { sub.close(); }; sub.addEventListener('input', function () { msg.textContent = ''; if (force) { force = false; ok.textContent = okText; } });
      sub.addEventListener('cancel', function (e) { if (busy) e.preventDefault(); }); sub.addEventListener('close', function () { sub.remove(); });
      var fail = function (m) { busy = false; ok.disabled = no.disabled = false; ok.textContent = force ? be === 'xoa' ? 'Vẫn xoá' : 'Vẫn lưu' : okText; msg.textContent = m; };
      ok.onclick = function () {
        if (ng && !ng.ok()) { msg.textContent = NS0; return; }
        busy = true; ok.disabled = no.disabled = true; ok.textContent = 'Đang ghi…'; msg.textContent = '';
        run(force, ng).then(function (j) {
          if (j.ask) { force = true; return fail('⚠️ ' + j.ask); }
          if (!j.ok) return fail(j.error === 'missing name' ? OLD : j.error || 'Chưa ghi được, thử lại nhé.');
          if (be) { busy = false; sub.close(); return done(j); }
          ok.textContent = 'Đã ghi, đang tải lại…';
          return load().then(function (n) { if (!n.ok) throw 0; D = n; if (opt.onData) opt.onData(D); thuCount(); var L2 = j.moi && lopOf(j.moi); if (L2 && opt.onSize) opt.onSize(L2.lich, L2.hs); busy = false; sub.close(); done(j); })
            .catch(function () { busy = false; no.disabled = false; no.textContent = 'Đóng'; msg.textContent = 'Đã ghi xong nhưng chưa tải lại được. Tải lại trang để xem, không cần bấm lại.'; });
        }, function () { fail('Mất kết nối, chưa chắc đã ghi xong. Tải lại trang để kiểm tra trước khi bấm lại.'); });
      };
      document.body.append(sub); sub.showModal(); return ok;
    }
    function owe(L) { return hsOf(L).filter(function (h) { return !h.off && h.con > 0; }); }
    function oweNote(L) {
      var a = owe(L); if (!a.length) return null;
      return el('p', { class: 'pkd-debt' }, ['⚠️ Còn nợ: ' + a.map(function (h) { return (nick(h.ten) || bare(h.ten)) + ' ' + vnd(h.con); }).join(', ') + '. Kết khoá rồi thì các bé này vẫn nằm trong Thu Học Phí, nhóm Khoá cũ còn nợ.']);
    }
    function endSheet(L, o, say) {
      var mo = o.k === 'd';
      lopSheet(mo ? '↩️ Mở lại lớp ' + L.lich + '?' : '🏁 Kết khoá lớp ' + L.lich + '?', [
        el('p', { class: 'pkc-m' }, [mo ? 'Lớp quay lại nhóm đang mở, các bé được tính lại vào sĩ số.' : L.hs + ' bé trong lớp chuyển sang "Kết khoá". Bài tập, phiếu nhận xét và học phí vẫn giữ. Bấm nhầm thì mở lại được.']),
        !mo && o.c && o.t > o.n && o.k !== 'h' ? el('p', { class: 'pkd-debt' }, ['⚠️ Lớp mới học ' + o.n + '/' + o.t + ' buổi.']) : null, !mo && laBt(L) ? el('p', { class: 'pkc-m' }, ['Kết rồi thì các bé chưa đóng hiện ở Thu Học Phí, bé chưa tính thì nhập số buổi ở đó. Nếu lịch dạy còn buổi sau, vào Lịch dạy xoá từ buổi đó về sau.']) : null, mo ? null : oweNote(L)],
        mo ? 'Mở lại lớp' : 'Xác nhận kết khoá', mo ? 'yes' : 'yes red', function () { return api({ type: 'lop_end', id: L.id.trim(), done: mo ? 0 : 1 }); },
        function () { say(mo ? '✅ Đã mở lại lớp ' + L.lich + '.' : '✅ Lớp ' + L.lich + ' đã kết khoá.' + (laBt(L) ? ' Học phí các bé đã vào mục Thu Học Phí.' : '')); if (!mo && !laBt(L)) moPhieu(L); });
    }
    /* gợi ý khoá kế tiếp: lớp cùng số đang có trên lịch dạy mà DS CHUONG TRINH chưa có; không có thì A → B → C rồi lên cấp */
    function lvOf(id) { return lvKey(String(id).replace(/^\d{4}_/, '').replace(/[-_]\d+$/, '').replace(/_\d+$/, '').replace(/[-_]\d+$/, '')); }
    function lvKey(t) { t = t.toUpperCase().replace(/[-_ ]+/g, ' ').replace('TYNI', 'TINY').trim(); return { PRE: 'PRE STARTERS', SMART: 'SMARTKIDS', SUPER: 'SUPERKIDS' }[t] || t; }
    function cut(l) { var m = l.match(/^(.+) ([A-D])(\d+)$/); return m && { lv: lvKey(m[1]), a: m[2], so: m[3] }; }
    function nextOf(L) {
      var m = cut(L.lich); if (!m) return { ct: '', so: '' };
      var co = (opt.all || []).map(function (c) { var x = cut(c.lop); if (x) x.c = c; return x; }).filter(function (x) { return x && x.so === m.so && x.c.lop !== L.lich && !D.lop.some(function (y) { return lk(y.lich) === lk(x.c.lop); }); })[0];
      var len = co ? { lv: co.lv, a: co.a } : m.a < (CUOI[m.lv] || 'C') ? { lv: m.lv, a: String.fromCharCode(m.a.charCodeAt(0) + 1) } : { lv: NEXT[m.lv] || m.lv, a: 'A' };
      /* giữ nhóm giá của lớp cũ (2024_… hoặc giá mới), ưu tiên chương trình 30 buổi từ Movers trở lên */
      var cu = L.ct.trim(), old = /^2024_/.test(cu), ds = D.ct.filter(function (c) { return lvOf(c.id.trim()) === len.lv; }), w = /KIDS|STARTERS/.test(len.lv) ? 24 : 30;
      var pick = ds.filter(function (c) { return c.id.trim() === cu; })[0] || ds.slice().sort(function (a, b) { return (/^2024_/.test(a.id) === old ? 0 : 1) - (/^2024_/.test(b.id) === old ? 0 : 1) || (a.buoi === w ? 0 : 1) - (b.buoi === w ? 0 : 1); })[0];
      return { ct: pick ? pick.id.trim() : '', so: len.a + m.so, lich: len.lv + ' ' + len.a + m.so };
    }
    /* ghi xong thì dữ liệu đã tải lại: lấy đúng lớp trong dữ liệu mới rồi mở phiếu */
    function moPhieu(L) { if (D.v >= 9) phieu().mo(lopOf(L.id) || L); }
    function upLop(L, o, say) {
      var hs = hsOf(L).filter(function (h) { return !h.off; }), nx = nextOf(L), ngay = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
      var S = function (label, opts, v) { var s = el('select', { 'aria-label': label }, [el('option', { value: '' }, ['Chọn…'])].concat(opts.map(function (x) { return el('option', { value: x[0] }, [x[1]]); }))); s.value = v; if (s.selectedIndex < 0) s.value = ''; return s; };
      var I = function (a) { return el('input', a); }, F = function (t, i) { return el('label', { class: 'pkd-f' }, [el('span', {}, [t]), i]); };
      var ct = S('Chương trình mới', D.ct.filter(function (c) { return c.id.trim(); }).map(function (c) { return [c.id.trim(), c.id.trim() + ' · ' + c.buoi + ' buổi · ' + vnd(c.hp)]; }), nx.ct);
      var gv = S('Giáo viên', D.gv.filter(function (g) { return !/\bTA$/i.test(g.ten.trim()); }).map(function (g) { return [g.ten.trim(), g.ten.trim()]; }), L.gv.trim());
      var so = I({ type: 'text', maxlength: 4, autocomplete: 'off', placeholder: 'B56' }), d1 = I({ type: 'date' }), d2 = I({ type: 'date' }), end = I({ type: 'checkbox' }); so.value = nx.so; end.checked = true;
      var ck = hs.map(function (h) { var i = I({ type: 'checkbox' }); i.checked = true; return i; }), moi = el('div', { class: 'pkl-new', 'aria-live': 'polite' }), dem = el('small');
      var list = el('div', { class: 'pkl-h', role: 'group', 'aria-label': 'Các bé lên lớp' }, hs.map(function (h, i) { var nk = nick(h.ten); return el('label', {}, [ck[i], el('b', {}, [nk || bare(h.ten), nk ? el('small', {}, [' · ' + bare(h.ten)]) : null]), h.con > 0 ? el('em', {}, ['nợ ' + vnd(h.con)]) : null]); }));
      var chon = function () { return hs.filter(function (h, i) { return ck[i].checked; }); }, id = function () { return ct.value + '-' + gv.value + '-' + so.value.trim().toUpperCase(); };
      var ok = lopSheet('⬆️ ' + L.lich + ' lên cấp độ mới', [el('p', { class: 'pkc-m' }, ['Đã điền sẵn khoá kế tiếp, bạn sửa lại nếu cần.']), F('Chương trình mới', ct), el('div', { class: 'pkd-2' }, [F('Giáo viên', gv), F('Tên lớp', so)]), el('div', { class: 'pkd-2' }, [F('Ngày học 1 (nếu có)', d1), F('Ngày học 2 (nếu có)', d2)]), moi,
        el('div', { class: 'pkd-f' }, [el('span', {}, ['Các bé học tiếp (bỏ chọn bé không học) ', dem])]), list, el('label', { class: 'pkl-ck' }, [end, 'Kết khoá lớp ' + L.lich + ' luôn']), oweNote(L)],
        'Xác nhận lên cấp', 'yes', function () {
          return api({ type: 'lop_up', id: L.id.trim(), ct: ct.value, cogiao: gv.value, so: so.value.trim().toUpperCase(), d1: d1.value, d2: d2.value, ngay: ngay, done: end.checked ? 1 : 0, hs: chon().map(function (h) { return { ten: h.ten, row: h.row }; }) });
        }, function (j) { say('✅ ' + (j.tao ? 'Đã tạo lớp ' : 'Đã thêm vào lớp ') + lopName(lopOf(j.moi), j.moi) + ' với ' + j.n + ' bé' + (j.skip ? ' (' + j.skip + ' bé đã có sẵn)' : '') + (end.checked ? '. Lớp ' + L.lich + ' đã kết khoá.' : '.')); moPhieu(L); });
      ok.closest('dialog').addEventListener('input', show); show();
      function show() {
        var c = D.ct.filter(function (x) { return x.id.trim() === ct.value; })[0], co = lopOf(id()), n = chon().length, du = c && gv.value && /^[A-D]\d{1,3}$/i.test(so.value.trim()), het = du && co && !/^not$/i.test(co.tt.trim());
        dem.textContent = '· ' + n + '/' + hs.length; moi.textContent = '';
        if (!du) moi.append('Chọn đủ chương trình, giáo viên và tên lớp (ví dụ B56).');
        else moi.append(het ? '⚠️ Lớp này đã có và đã kết khoá, đổi tên lớp khác nhé.' : (co ? '➡️ Lớp đang mở: ' : '🆕 Tạo lớp: ') + id(), el('small', {}, ['Học phí ' + vnd(c.hp) + ' · sách ' + (c.tl ? vnd(c.tl) : '0 đ') + ' · ' + c.buoi + ' buổi']));
        ok.disabled = !du || het || !n || id() === L.id.trim();
      }
    }

    /* ---- Giáo viên ---- */
    function gvTab() {
      var names = uniq(D.gv.map(function (g) { return g.ten; }).concat(D.lop.map(function (x) { return x.gv; })));
      var rows = names.map(function (n) {
        var mine = D.lop.filter(function (x) { return x.gv === n && !/done/i.test(x.tt); }), g = D.gv.filter(function (x) { return x.ten === n; })[0] || {};
        var r = [n, { n: mine.length }, { n: mine.reduce(function (a, x) { return a + x.hs; }, 0) }, mine.map(function (x) { return x.id; }).join(', ')];
        if (D.fin) r.splice(1, 0, { n: vnd(g.buoi) });
        return r;
      }).filter(function (r) { return r[D.fin ? 2 : 1].n || (D.fin && r[1].n !== '–'); });
      panel.append(el('p', { class: 'pkc-m' }, [D.fin ? 'Học phí 1 buổi lấy từ tab SETTING.' : 'Mở mục 🔒 Doanh thu bằng mã để xem lương 1 buổi.']),
        table(['Giáo viên'].concat(D.fin ? ['Lương 1 buổi'] : []).concat(['Lớp đang dạy', 'Học sinh', 'Các lớp']), rows));
      if (D.vp.length) panel.append(el('h3', {}, ['Văn phòng']), table(['Nhân viên'].concat(D.fin ? ['Phí 1 giờ'] : []), D.vp.map(function (v) { return [v.ten].concat(D.fin ? [{ n: vnd(v.gio) }] : []); })));
    }

    /* ---- Chương trình ---- */
    function ctTab() {
      panel.append(table(['Mã', 'Chương trình', 'Số buổi', 'Học phí', 'Tài liệu'], D.ct.map(function (c) { return [c.id, c.ten, { n: c.buoi }, { n: vnd(c.hp) }, { n: vnd(c.tl) }]; })));
    }

    /* ---- Chấm công (cần mã) ---- */
    function ccTab() {
      var ms = months(D.cc), fm = el('select', { 'aria-label': 'Tháng' }, ms.map(function (m) { return el('option', { value: m }, ['Tháng ' + mlabel(m)]); }));
      var fg = sel('Giáo viên', uniq(D.cc.map(function (x) { return x.gv.toUpperCase(); })), draw), box = el('div');
      fm.onchange = draw;
      panel.append(el('div', { class: 'pkc-bar' }, [fm, fg]), box);
      function draw() {
        var list = D.cc.filter(function (x) { return x.ngay.slice(0, 7) === fm.value && (!fg.value || x.gv.toUpperCase() === fg.value); }).sort(function (a, b) { return a.ngay < b.ngay ? -1 : 1; });
        var by = {}; list.forEach(function (x) { var k = x.gv.toUpperCase(), o = by[k] || (by[k] = { n: 0, b: 0 }); o.n++; o.b += x.bonus + x.ct; });
        box.textContent = '';
        box.append(el('div', { class: 'pkc-k' }, Object.keys(by).sort().map(function (k) { return el('div', {}, [el('b', {}, [by[k].n + ' buổi']), k, by[k].b ? el('small', {}, [' · thưởng/cộng trừ ' + vnd(by[k].b)]) : '']); })),
          table(['Ngày', 'Ca', 'Lớp', 'Buổi', 'Giáo viên', 'Sĩ số', 'Vắng', 'Thưởng', 'Cộng/trừ', 'Trợ giảng', 'Ghi chú'],
            list.map(function (x) { return [vdate(x.ngay), x.ca, x.lop, { n: x.buoi }, x.gv, { n: x.ss }, { n: x.vang || '' }, { n: x.bonus ? vnd(x.bonus) : '' }, { n: x.ct ? vnd(x.ct) : '' }, x.ta, x.note]; })));
      }
      draw();
    }

    /* ---- Doanh thu (cần mã), Thu - Chi: office/chiphi.js vẽ ---- */
    function dtTab() { PKChi.doanhThu(panel, D, { goi: goiMa }); }
    function goiMa(x) { return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: u, pw: p, pin: ma, dt: AD ? 1 : undefined }, x)) }).then(function (r) { return r.json(); }).then(function (j) { if (j.ok && x.type === 'chi_save') PKChi.phu(EP, u, p, 1); return j; }); }
    function chiTab() { PKChi.mount(panel, EP, u, p, {
      hs: function () { return D.hs; }, lop: function (h) { return lopName(lopOf(h.lop), h.lop); }, mo: function (h) { var L = lopOf(h.lop); return !!L && /^not$/i.test(L.tt.trim()); },
      ky: function (h) { var c = cheOf(h), M = c && h.con > 0 ? planOf(h, c) : null; return M && M.ky ? { tien: M.tien || M.ky.con, chu: 'thu theo tháng, ' + kyText(M) } : null; },
      cap: function (n) { var h = D.hs.filter(function (x) { return x.row === n.row; })[0]; if (h) Object.keys(n).forEach(function (k) { h[k] = n[k]; }); if (TH) thuLoad(); } }); }
  }
  function cssOnce(id, t) { if (!document.getElementById(id)) { var s = el('style', { id: id }); s.textContent = t; document.head.append(s); } }
  /* bong bóng đỏ trên tab: số bé cần thu học phí */
  function bubble(n, tre, cu) {
    if (!n) return '';
    if (!document.getElementById('pkb-css')) { var s = el('style', { id: 'pkb-css' }); s.textContent = '.pk-bub{position:relative;display:inline-block;margin-left:9px;background:#d62828;color:#fff;font:900 13px/1 Nunito,sans-serif;border-radius:10px;padding:5px 8px;min-width:12px;text-align:center;vertical-align:middle;box-shadow:0 2px 6px #0003}.pk-bub:after{content:"";position:absolute;left:-5px;bottom:3px;border:5px solid transparent;border-right-color:#d62828;border-bottom-color:#d62828;border-left-width:3px}@media(prefers-reduced-motion:no-preference){.pk-bub.tre{animation:pkb 2.4s ease-in-out infinite}@keyframes pkb{0%,80%,100%{transform:none}86%{transform:scale(1.18)}92%{transform:scale(.96)}}}'; document.head.append(s); }
    var t = n + ' bé cần thu học phí' + (tre ? ', ' + tre + ' bé quá 10 ngày' : '') + (cu ? ', ' + cu + ' bé nợ khoá cũ' : '');
    return el('span', { class: 'pk-bub' + (tre ? ' tre' : ''), title: t, 'aria-label': t }, [String(n)]);
  }
  /* Office: các nút 👧 Học sinh, 📋 Danh sách lớp, 💰 Thu Học Phí, 💸 Thu - Chi trên thanh menu đầu trang, cạnh 📊 Kết quả */
  function navThu(wb, EP, u, p, classes) {
    var menu = document.querySelector('header nav'), box = el('div', { class: 'wr body', hidden: '' }), hold = el('div'), last = menu.querySelector('a[href="lotrinh.html"]'), key = function (s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); };
    box.append(hold); wb.parentNode.append(box);
    var A = [['Học sinh', '👧 Học sinh', '#hoc-sinh'], ['Lớp', '📋 Danh sách lớp', '#danh-sach-lop'], ['Thu học phí', '💰 Thu Học Phí', '#thu-hoc-phi'], ['Chi phí', '💸 Thu - Chi', '#chi-phi']].map(function (m) {
      var a = el('a', { href: m[2] }, [m[1]]); if (last) last.before(a); else menu.append(a);
      a.onclick = function (e) {
        e.preventDefault(); [].forEach.call(wb.parentNode.children, function (x) { if (x !== box) x.hidden = true; }); [].forEach.call(menu.querySelectorAll('a'), function (x) { x.classList.toggle('on', x === a); });
        box.hidden = false; C.go(C.names.indexOf(m[0])); scrollTo(0, 0);
      };
      return a;
    });
    var C = mount(hold, EP, u, p, { all: classes || [], cls: function (n) { var f = function (k) { return (classes || []).filter(function (c) { return key(c.lop) === k; })[0]; }, k = key(n); return f(k) || f(k.replace(/^GRF/, '')) || f('GRF' + k); },
      onThu: function (n, tre, cu) { A[2].textContent = '💰 Thu Học Phí'; A[2].append(bubble(n, tre, cu)); } }); C.tabs.style.display = 'none';
    cssOnce('pkn-nav', '@media(max-width:1100px){.bar1 nav{flex-wrap:wrap;justify-content:center!important}}');
    menu.addEventListener('click', function (e) { var t = e.target.closest('a'); if (t && A.indexOf(t) < 0 && !box.hidden) { box.hidden = true; A.forEach(function (a) { a.classList.remove('on'); }); } });
  }
  /* nút 👧 Học sinh trên ô lớp; ô lớp vẽ trước khi mount xong nên tìm trang đang chạy lúc bấm */
  var dang = null;
  if (window.PKC) {
    cssOnce('pke-o', '.pke-o{all:unset;box-sizing:border-box;cursor:pointer;align-self:flex-start;font:800 14px/1.2 Nunito,sans-serif;background:#fff;color:#33479C;border:2px solid #33479C;border-radius:99px;padding:6px 13px;margin:6px 0 2px}.pke-o:hover{background:#33479C;color:#fff}');
    PKC.hs = function (c) { var b = PKC.el('button', { type: 'button', class: 'pke-o', 'aria-label': 'Học sinh lớp ' + c.lop }, ['👧 Học sinh']); b.onclick = function (e) { e.stopPropagation(); if (dang) dang.hs(c); }; return b; };
  }
  window.PKCenter = { tim: function () { return dang ? dang.tim() : Promise.resolve(null); }, nguoi: function () { return dang ? dang.nguoi() : Promise.resolve(null); }, mount: mount, bubble: bubble, navThu: navThu };
})();
