/* 💸 Thu - Chi (Dashboard, Office) và giao diện 🔒 Doanh thu (Dashboard).
   PKChi.mount(box, EP, u, p): xem, ghi, sửa, xoá khoản chi trong tab KHOAN CHI và khoản thu khác trong tab KHOAN THU (chi_, chiSave_, thuSave_ ở assign/apps-script.gs).
   Office: khoản thu có số tiền nhưng không có tổng thu; khoản chi không có số tiền, chỉ có tổng chi của tháng không gồm lương (D.chiTong). Dashboard: có số tiền; hai ô tổng ẩn sẵn, bấm nút mới hiện, tổng chi gồm cả lương (D.luongTong); trong danh sách lương chỉ là một dòng mỗi đợt trả, ẩn số tiền (D.luong).
   Lương và ứng lợi nhuận chỉ hiện khi nhập đúng mã Doanh thu; mã nằm trong biến của lần mở đó, rời mục là mất.
   PKChi.doanhThu(box, D, K): vẽ mục Doanh thu từ dữ liệu center_ đã mở bằng mã; K.goi gọi Apps Script kèm mã đó. */
(function () {
  var el = function (t, a, k) {
    var e = document.createElement(t);
    for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); }
    (k || []).forEach(function (c) { if (c != null && c !== false) e.append(c.nodeType ? c : String(c)); });
    return e;
  };
  var vnd = function (n) { return Number(n || 0).toLocaleString('vi-VN') + ' đ'; };
  var gon = function (n) { var a = Math.abs(n); return a >= 1e6 ? (n / 1e6).toLocaleString('vi-VN', { maximumFractionDigits: 1 }) + ' tr' : a >= 1e3 ? Math.round(n / 1e3).toLocaleString('vi-VN') + 'K' : String(n); };
  var fold = function (s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/\s+/g, ' ').trim(); };
  var dmy = function (s) { return s ? s.slice(8, 10) + '/' + s.slice(5, 7) + '/' + s.slice(0, 4) : 'chưa có ngày'; }, ml = function (m) { return +m.slice(5) + '/' + m.slice(0, 4); };
  var themThang = function (m, n) { var t = +m.slice(0, 4) * 12 + +m.slice(5, 7) - 1 + n; return Math.floor(t / 12) + '-' + ('0' + (t % 12 + 1)).slice(-2); };
  var tong = function (a, k) { return a.reduce(function (s, x) { return s + x[k]; }, 0); };
  var css = '.cp{font:16px/1.45 Nunito,sans-serif;color:#2b2840;margin:16px 0 30px}.cp *{box-sizing:border-box}.cp [hidden]{display:none!important}.cp h2,.cp h3,.cp-d h3{font-family:"Baloo 2",Nunito,sans-serif;color:#33479C;margin:0}.cp h2{font-size:27px;line-height:1.2}.cp h3{font-size:19px;line-height:1.25}.cp-top{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;margin-bottom:14px}' +
    '.cp-th{display:inline-flex;align-items:center;background:#fff;border:2px solid #dfe3f3;border-radius:99px}.cp-th button,.cp-b,.cp-chip{all:unset;box-sizing:border-box;cursor:pointer;font:800 15px/1.3 Nunito,sans-serif}.cp-th button{padding:8px 15px;font-size:19px;color:#33479C}.cp-th button[disabled]{opacity:.25;cursor:default}.cp-th b{min-width:118px;text-align:center;color:#33479C}.cp-b{border-radius:99px;padding:11px 20px;text-align:center;background:#33479C;color:#fff}.cp-b.nhat{background:#fff;color:#33479C;border:2px solid #cfd6ef;padding:9px 18px}.cp-b.do{background:#c92a2a}.cp-b[disabled]{opacity:.5}.cp-top .cp-b{margin-left:auto}' +
    '.cp button:focus-visible,.cp-d button:focus-visible,.cp summary:focus-visible{outline:3px solid #F5931E;outline-offset:2px}' +
    '.cp-k{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-bottom:14px}.cp-k>div,.cp-c{background:#fff;border-radius:20px;box-shadow:0 3px 12px #33479c14}.cp-k>div{padding:14px 18px}.cp-k small,.cp-k em{display:block;font-style:normal;color:#5f5b78;font-weight:700;font-size:14px}.cp-k b{display:block;font-size:25px;line-height:1.3;font-weight:900}.cp-k .am{color:#b3261e}.cp-k .to{background:#33479C}.cp-k .to b,.cp-k .to small,.cp-k .to em{color:#fff}' +
    '.cp-c{padding:16px 18px;margin-bottom:14px;min-width:0}.cp-c>.cp-hd{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 12px;margin-bottom:10px}.cp-m{color:#5f5b78;font-size:14px;margin:6px 0 0}.cp-2{display:grid;grid-template-columns:minmax(280px,5fr) minmax(0,8fr);gap:14px;align-items:start}.cp-2.deu{grid-template-columns:1fr 1fr}' +
    '.cp-n{all:unset;box-sizing:border-box;display:grid;grid-template-columns:1fr auto;gap:1px 10px;width:100%;padding:7px 9px;border-radius:12px;font-weight:700}button.cp-n{cursor:pointer}button.cp-n:hover{background:#f3f5fc}.cp-n[aria-pressed=true]{background:#e6ebfa;box-shadow:inset 0 0 0 2px #33479C}.cp-n b{font-variant-numeric:tabular-nums;white-space:nowrap}.cp-n small{font-weight:700;color:#5f5b78}.cp-n small+small{text-align:right}.cp-n i{grid-column:1/-1;height:9px;border-radius:0 4px 4px 0;background:var(--m,#d9730d);min-width:2px;margin-top:3px}' +
    '.cp-lk{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;background:#fff8df;border:2px solid #f1dfa0;border-radius:16px;padding:9px 14px;margin-bottom:14px;font-weight:700}.cp-lk form{display:flex;gap:8px;margin-left:auto}.cp-lk input{width:120px;-webkit-text-security:disc}.cp input,.cp-d input,.cp-d select{font:700 16px Nunito,sans-serif;color:#2b2840;padding:10px 14px;border:2px solid #dfe3f3;border-radius:14px;background:#f8f9fe;min-width:0}.cp input:focus,.cp-d input:focus,.cp-d select:focus{outline:0;border-color:#33479C;background:#fff}.cp-tim{flex:1 1 200px;max-width:330px}' +
    '.cp-no{color:#b3261e;font-weight:800}.cp-ok{background:#e3f7ef;color:#00594a;font-weight:800;border-radius:14px;padding:9px 14px;margin:0 0 14px}.cp details>summary{cursor:pointer;font-weight:800;color:#33479C;padding:4px 0}.cp-xl{background:#fff3e0;border:2px solid #f5b461;border-radius:16px;padding:8px 14px;margin-bottom:14px}' +
    '.cp-d{border:0;border-radius:26px;padding:20px 18px;width:min(560px,calc(100vw - 16px));max-height:calc(100dvh - 24px);overflow:auto;font:16px/1.45 Nunito,sans-serif;color:#2b2840}.cp-d::backdrop{background:rgba(31,45,110,.5)}.cp-d *{box-sizing:border-box}.cp-d h3{font-size:23px;margin-bottom:10px}.cp-d label{display:block;font-weight:800;font-size:14px;color:#5f5b78;margin-bottom:11px}.cp-d label input:not([type=checkbox]),.cp-d label select{display:block;width:100%;margin-top:3px;font-size:17px}.cp-d .tien{font-size:23px!important;font-weight:900;text-align:right}.cp-h{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}.cp-chips{display:flex;flex-wrap:wrap;gap:7px;margin:0 0 12px}.cp-chip{background:#f0f2fb;border:2px solid #f0f2fb;color:#33479C;border-radius:99px;padding:6px 13px;font-size:14px}.cp-chip[aria-pressed=true]{background:#33479C;border-color:#33479C;color:#fff}.cp-d .ck{display:flex;align-items:center;gap:9px}.cp-d .ck input{width:20px;height:20px;accent-color:#33479C}.cp-act{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px}.cp-act .cp-b{flex:1 1 120px}' +
    '.cp-bd{position:relative;display:grid;grid-template-columns:repeat(12,minmax(0,1fr));height:230px;margin:26px 0 0 52px}.cp-bd .cp-gr{position:absolute;left:0;right:0;border-top:1px solid #eceef5;pointer-events:none}.cp-bd .cp-gr span{position:absolute;right:100%;margin-right:8px;top:-9px;font-size:12.5px;color:#5f5b78;white-space:nowrap}.cp-cot{all:unset;box-sizing:border-box;cursor:pointer;position:relative;display:flex;align-items:flex-end;justify-content:center;gap:2px;border-radius:8px 8px 0 0;z-index:1}.cp-cot:hover{background:#33479c0d}.cp-cot[aria-pressed=true]{background:#33479c17}.cp-cot i{width:min(20px,36%);border-radius:4px 4px 0 0;background:#0f9d7a}.cp-cot i+i{background:#d9730d}.cp-cot span{position:absolute;top:100%;margin-top:6px;font-size:12.5px;font-weight:700;color:#5f5b78;white-space:nowrap}.cp-cot[aria-pressed=true] span{color:#33479C;font-weight:900}.cp-x{height:30px}' +
    '.cp-tip{position:absolute;z-index:3;bottom:calc(100% - 20px);background:#fff;border:1px solid #d5daee;border-radius:12px;box-shadow:0 6px 20px #1f2d6e33;padding:9px 13px;font-size:14px;pointer-events:none;white-space:nowrap;text-align:left}.cp-tip b{display:block}.cp-tip div{display:flex;justify-content:space-between;gap:16px;font-variant-numeric:tabular-nums}.cp-lg{display:flex;gap:16px;font-size:14px;font-weight:700}.cp-lg span:before,.cp-tip .cp-ta:before,.cp-tip .cp-tc:before{content:"";display:inline-block;width:11px;height:11px;border-radius:3px;background:#0f9d7a;margin-right:6px}.cp-lg span+span:before,.cp-tip .cp-tc:before{background:#d9730d}' +
    '.cp-sc{overflow:auto;max-height:60vh;margin-top:8px}.cp-t{width:100%;border-collapse:collapse;font-size:14.5px}.cp-t th{position:sticky;top:0;background:#33479C;color:#fff;text-align:left;padding:8px 10px;white-space:nowrap}.cp-t td{padding:7px 10px;border-bottom:1px solid #eceef7}.cp-t .n{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}' +
    /* sổ tay lò xo: trang trái ghi khoản chi, trang phải là danh sách; điện thoại lật bằng 2 nút */
    '.cp-so{background:#cfe8dc radial-gradient(#ffffff80 3px,transparent 3.5px) 0 0/30px 30px;border-radius:28px;padding:20px 24px 26px}.cp-so h2{color:#1f5a48;font-size:31px}.cp-so .cp-th{border-color:#fff}.cp-so .cp-lat{display:none}' +
    '.cp-sot{display:grid;grid-template-columns:minmax(0,430px) minmax(0,1fr);background:#fffdf5;border-radius:24px;box-shadow:0 0 0 9px #f28ba0,0 14px 30px #1f5a4840;position:relative;margin:24px 9px 26px}.cp-sot:before{content:"";position:absolute;z-index:1;left:414px;top:22px;bottom:22px;width:32px;background:var(--lx) center top/32px 40px repeat-y;pointer-events:none}' +
    '.cp-t1{padding:22px 42px 24px 28px;min-width:0}.cp-t2{padding:22px 24px 24px 48px;min-width:0}.cp-t2 h3{font-size:22px}.cp-t2 .cp-hd{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding-bottom:12px;border-bottom:2px solid #d3e2f3}.cp-t2 .cp-hd h3{flex:1 1 100%}.cp-t2 .cp-hd input,.cp-t2 .cp-hd select{font:700 15px Nunito,sans-serif;color:#2b2840;padding:8px 12px;border:2px solid #d3e2f3;border-radius:13px;background:#fff;min-width:0;flex:1 1 130px}' +
    '.cp-l{display:grid;grid-template-columns:46px minmax(0,1fr) auto auto 38px;gap:12px;align-items:center;min-height:64px;padding:7px 0;border-bottom:2px solid #d3e2f3}.cp-l .ic{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;font-size:22px;border:3px solid #fff;box-shadow:0 2px 6px #0003}.cp-l:nth-child(odd) .ic{transform:rotate(-7deg)}.cp-l:nth-child(even) .ic{transform:rotate(6deg)}.cp-l .t{overflow-wrap:anywhere}.cp-l .t b{display:block;font:700 18px/1.25 "Baloo 2",Nunito,sans-serif}.cp-l .t small{display:block;color:#5f5b78;font-weight:700;font-size:13.5px;line-height:1.3}.cp-l .tn{font-weight:900;white-space:nowrap;font-variant-numeric:tabular-nums;text-align:right}.cp-l time{background:#fff1a8;padding:3px 9px;border-radius:4px;font-size:14px;font-weight:800;transform:rotate(2deg);box-shadow:0 1px 3px #0002;white-space:nowrap}.cp-l .s{all:unset;cursor:pointer;width:38px;height:38px;border-radius:50%;text-align:center;line-height:38px}.cp-l .s:hover{background:#ffd9e2}.cp-l .th{color:#b3261e!important}' +
    '.cp-gh h3{color:#c2476a!important;font-size:25px!important;display:flex;align-items:center;gap:10px;margin:0 0 10px!important}.cp-gh h3 img{width:70px;height:70px;object-fit:contain}.cp-gh label,.cp-gh .nh{display:block;font-weight:800;font-size:14px;color:#5f5b78;margin-bottom:11px}.cp .cp-gh label>input:not([type=checkbox]),.cp .cp-gh label>select,.cp-d .cp-gh label>input:not([type=checkbox]),.cp-d .cp-gh label>select{display:block;width:100%;margin:0;border:0;border-bottom:3px dotted #f28ba0;border-radius:0;background:transparent;padding:5px 3px;font:700 17.5px Nunito,sans-serif}.cp-gh label>input:focus,.cp-gh label>select:focus{outline:0;background:#ffeef2!important;border-bottom-style:solid!important}.cp-gh input::placeholder{color:#77738c}' +
    '.cp-gh .cp-chips{margin:5px 0 13px;gap:8px}.cp-gh .cp-chip{background:#fff;border-color:#fff;color:#2b2840;border-radius:14px;padding:6px 11px;box-shadow:0 2px 5px #0000002b}.cp-gh .cp-chip[aria-pressed=true]{background:#ffd9e2;border-color:#d9607f;color:#2b2840}.cp-gh .cp-h{gap:0 16px}.cp-gh .ck{display:flex;align-items:center;gap:9px;font-size:15px;cursor:pointer}.cp-gh .ck input{width:21px;height:21px;accent-color:#c2476a;padding:0}.cp-gh details{margin-bottom:11px}.cp-gh details>summary{color:#a83254!important;font-size:14.5px}.cp-gh .cp-b{background:#c2476a;box-shadow:0 4px 0 #92304d;font-size:17px}.cp-gh .cp-b.nhat{background:#fff;color:#a83254;border-color:#f28ba0;box-shadow:none}.cp-gh .cp-b.do{background:#a4161a;box-shadow:none}.cp-t1 .cp-act .cp-b{flex:1}.cp-gh .cp-ok{margin-bottom:10px}' +
    /* Thu - Chi: nút chọn thu hay chi, dòng khoản thu, tổng (chỉ Dashboard) */
    '.cp-loai{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#f1eee2;border-radius:99px;padding:5px;margin-bottom:14px}.cp-loai .cp-chip{background:transparent;border-color:transparent;text-align:center;padding:8px 6px;font-size:16px;color:#4b4730}.cp-loai .cp-chip.t[aria-pressed=true]{background:#0b7a5e;color:#fff}.cp-loai .cp-chip.c[aria-pressed=true]{background:#c2476a;color:#fff}' +
    '.cp-xem{flex:1 1 100%;display:flex;gap:7px}.cp-xem .cp-chip{flex:1;text-align:center;padding:7px 6px}.cp-l.thu .ic{background:#d6f2e6}.cp-l.thu .tn{color:#087056}.cp-l.chi .tn{color:#a34c08}.cp-l .s0{width:38px}.cp-ds{max-height:820px;overflow:auto;padding:0 4px 0 5px;margin-left:-5px}.cp-gh p.cp-m{margin:0 0 12px}' +
    '.cp-gh.g-thu h3{color:#0b7a5e!important}.cp .cp-gh.g-thu label>input:not([type=checkbox]),.cp .cp-gh.g-thu label>select,.cp-d .cp-gh.g-thu label>input:not([type=checkbox]),.cp-d .cp-gh.g-thu label>select{border-bottom-color:#5fc1a2}.cp-gh.g-thu label>input:focus,.cp-gh.g-thu label>select:focus{background:#e6f7f0!important}.cp-gh.g-thu .cp-chip[aria-pressed=true]{background:#d6f2e6;border-color:#0f9d7a}.cp-gh.g-thu details>summary{color:#0b7a5e!important}.cp-gh.g-thu .cp-b{background:#0b7a5e;box-shadow:0 4px 0 #075a45}.cp-gh.g-thu .cp-b.nhat{background:#fff;color:#0b7a5e;border-color:#5fc1a2;box-shadow:none}.cp-gh.g-thu .cp-b.do{background:#a4161a;box-shadow:none}' +
    '.cp-ve{all:unset;cursor:pointer;font-weight:800;color:#0b7a5e;text-decoration:underline}.cp-ve:focus-visible{outline:3px solid #0f9d7a;outline-offset:2px}.cp-tim{background:#fff;border-radius:14px;box-shadow:0 4px 14px #0000002b;margin:-4px 0 12px;overflow:hidden}.cp-tim button{all:unset;box-sizing:border-box;display:block;width:100%;cursor:pointer;padding:8px 12px;border-top:1px solid #e3efe9;font:700 15.5px Nunito,sans-serif;color:#2b2840;overflow-wrap:anywhere}.cp-tim button:first-child{border-top:0}.cp-tim button:hover,.cp-tim button:focus-visible{background:#e6f7f0}.cp-tim button:focus-visible{outline:3px solid #0f9d7a;outline-offset:-3px}.cp-tim small{display:block;color:#5f5b78;font-size:13px}.cp-tim p{margin:0;padding:9px 12px;font-weight:700;color:#5f5b78}.cp-be{background:#e6f7f0;border-radius:16px;padding:11px 14px;margin:0 0 14px;font:700 15px/1.5 Nunito,sans-serif;color:#2b2840;overflow-wrap:anywhere}.cp-be>div{display:flex;justify-content:space-between;gap:10px;align-items:baseline}.cp-be>div>b{font:800 19px/1.3 "Baloo 2",Nunito,sans-serif}.cp-be small{display:block;font-size:14px;color:#4b4866}.cp-be button,.cp-mon .lk{all:unset;cursor:pointer;font:800 14px Nunito,sans-serif;color:#0b7a5e;white-space:nowrap;padding:4px 2px}.cp-be button:focus-visible,.cp-mon button:focus-visible{outline:3px solid #0f9d7a;outline-offset:2px;border-radius:8px}.cp-be label{margin:8px 0 0!important}.cp-mon{background:#fff;border:2px solid #cfeadf;border-radius:16px;padding:10px 14px;margin:0 0 11px}.cp-mon h4{margin:0 0 6px;font:800 17px "Baloo 2",Nunito,sans-serif;color:#0b7a5e;display:flex;justify-content:space-between;gap:10px}.cp-mon h4 span{color:#2b2840;white-space:nowrap}.cp-mon p{margin:0 0 6px;font:700 14px Nunito,sans-serif;color:#5f5b78}.cp-mon label{margin-bottom:6px!important}.cp-ao+.cp-ao{border-top:3px dotted #cfeadf;padding-top:9px}.cp-sl{display:flex;align-items:center;gap:10px;font:800 14.5px Nunito,sans-serif;color:#5f5b78;margin:0 0 7px}.cp-sl>span:first-child{min-width:64px;color:#2b2840}.cp-sl button:not(.lk){all:unset;flex:none;cursor:pointer;width:36px;height:36px;border-radius:50%;background:#d6f2e6;color:#0b7a5e;display:grid;place-items:center;font-size:20px}.cp-sl b{font-size:18px;color:#2b2840;min-width:20px;text-align:center}.cp-tong{display:flex;justify-content:space-between;align-items:center;margin:0 0 12px;font:800 17px "Baloo 2",Nunito,sans-serif}.cp-tong b{font-size:25px;color:#0b7a5e}' +
    '.cp-an{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.cp-tg{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:0 0 6px}.cp-tg>div{border-radius:20px;padding:10px 18px;display:flex;align-items:center;gap:14px;background:#d6f2e6;box-shadow:0 5px 0 #00000014}.cp-tg>div+div,.cp-tg.mot>div{background:#ffe6d1}.cp-tg.mot{grid-template-columns:minmax(0,420px)}.cp-tg img{width:62px;height:62px;object-fit:contain}.cp-tg b{display:block;font:800 27px/1.2 "Baloo 2",Nunito,sans-serif;white-space:nowrap}.cp-tg small{display:block;font-weight:700;font-size:14px;color:#45415c}' +
    '@media(max-width:960px){.cp-l .s0{grid-row:1/3;grid-column:4;width:34px}.cp-ds{max-height:none;padding:0;margin:0;overflow:visible}.cp-tg{gap:9px}.cp-tg>div{padding:9px 12px}.cp-tg img{display:none}.cp-tg b{font-size:20px}.cp-tg small{font-size:12.5px}}' +
    /* Doanh thu: nền và khung riêng cho từng kiểu xem */
    '.dt{border-radius:28px;padding:20px 24px 14px;background:#fff8dc}.dt-so{background:#cfe8dc radial-gradient(#ffffff80 3px,transparent 3.5px) 0 0/30px 30px}.dt-lich{background:#e6e2fb radial-gradient(#ffffff90 3px,transparent 3.5px) 0 0/30px 30px}.dt-nam{background:#dcecfb}.dt h2{font-size:31px}.dt .cp-th{border-color:#fff}.dt h4{font:700 18px "Baloo 2",Nunito,sans-serif;color:#33479C;margin:16px 0 2px}.dt .am{color:#b3261e}.dt .thu{color:#087056}.dt .chi{color:#a34c08}.dt .cp-m{color:#55516c}' +
    '.dt-kieu{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;background:#fff;border-radius:99px;padding:5px;margin-bottom:20px}.dt-kieu .cp-chip{background:transparent;border-color:transparent;text-align:center;padding:9px 6px;font-size:15.5px}.dt-kieu .cp-chip[aria-pressed=true]{background:#33479C;color:#fff}' +
    '.dt-loc{font:800 15px Nunito,sans-serif;color:#33479C;background:#fff;border:2px solid #33479C;border-radius:999px;padding:6px 12px;min-height:42px;max-width:100%;margin:8px 0 4px}.dt-ds{max-height:470px;overflow:auto}.dt-ds.kn{max-height:none}.dt-r{all:unset;box-sizing:border-box;display:grid;grid-template-columns:62px minmax(0,1fr) auto;gap:10px;align-items:center;width:100%;min-height:48px;padding:6px 4px;border-bottom:2px solid #e3e8f4}button.dt-r{cursor:pointer}button.dt-r:hover{background:#33479c0d}button.dt-r[disabled]{opacity:.5}.dt-r time{background:#fff1a8;padding:3px 4px;border-radius:5px;font-size:13px;font-weight:800;text-align:center;white-space:nowrap}.dt-r .t{font-weight:800;overflow-wrap:anywhere;line-height:1.3}.dt-r .t small{display:block;font-weight:700;font-size:13px;color:#5f5b78}.dt-r b{font-weight:900;white-space:nowrap;font-variant-numeric:tabular-nums}' +
    '.dt-nt{display:grid;grid-template-columns:1.2fr 1fr;gap:20px;margin:0 6px 26px}.dt-nt>div{border-radius:6px;box-shadow:0 5px 12px #0002;padding:12px 20px;display:flex;align-items:center;gap:14px;background:#fff1a8;transform:rotate(-.7deg)}.dt-nt>div+div{background:#ffd9e2;transform:rotate(.7deg)}.dt-nt img{width:84px;height:84px;object-fit:contain}.dt-nt b{font:800 30px/1.15 "Baloo 2",Nunito,sans-serif;display:block;white-space:nowrap}.dt-nt small{display:block;font-weight:700;font-size:14.5px;color:#4b4730}' +
    '.dt-sot{display:grid;grid-template-columns:1fr 1fr;background:#fffdf5;border-radius:26px;box-shadow:0 0 0 9px #f28ba0,0 14px 30px #1f5a4840;position:relative;margin:10px 9px 26px}.dt-sot:before{content:"";position:absolute;z-index:1;left:calc(50% - 16px);top:22px;bottom:22px;width:32px;background:var(--lx) center top/32px 40px repeat-y;pointer-events:none}.dt-sot>div{padding:24px 28px 24px 40px;min-width:0}.dt-sot>.p1{padding:24px 40px 24px 28px}.dt-hd{display:flex;justify-content:space-between;align-items:baseline;gap:10px;border-radius:14px;padding:8px 14px;background:#d6f2e6}.p2>.dt-hd{background:#ffe6d1}.dt-hd b{font:800 23px "Baloo 2",Nunito,sans-serif;white-space:nowrap}.dt-sot .cp-m{margin:6px 4px 4px}' +
    '.dt-o{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:18px}.dt-o>div{border-radius:26px;padding:12px 12px 14px;text-align:center;box-shadow:0 5px 0 #00000014;min-width:0}.dt-o img{height:88px;display:block;margin:0 auto 4px}.dt-o b{display:block;font:800 25px/1.2 "Baloo 2",Nunito,sans-serif;white-space:nowrap}.dt-o small{display:block;font-weight:700;font-size:14px;color:#45415c}' +
    '.dt-lh{display:grid;grid-template-columns:minmax(0,1fr) 350px;gap:16px;align-items:start}.dt-cal{border-top:14px solid #f28ba0}.dt-w{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:7px}.dt-w em{font-style:normal;font-weight:800;text-align:center;font-size:14px;color:#5f5b78}.dt-ng{all:unset;box-sizing:border-box;cursor:pointer;background:#fff6d6;border-radius:14px;min-height:84px;padding:6px 9px;font-weight:700;font-size:14px}.dt-ng.tr{background:#f7f6fc;color:#5f5b78}.dt-ng b{display:block;font-weight:900;font-size:16px;line-height:1.35;white-space:nowrap}.dt-ng[aria-pressed=true]{box-shadow:0 0 0 3px #5b46b2;background:#ece8ff}.dt-lh .dt-r{grid-template-columns:minmax(0,1fr) auto}.dt-lh .dt-r time{display:none}' +
    '.dt-ky{font-weight:700;margin:0 0 14px}.dt-ss{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:16px}.dt-ss button{all:unset;box-sizing:border-box;cursor:pointer;background:#fff;border-radius:22px;padding:14px 18px;box-shadow:0 3px 12px #33479c14;min-width:0}.dt-ss button[aria-pressed=true]{box-shadow:0 0 0 3px #33479C}.dt-ss b{display:block;font:800 26px/1.25 "Baloo 2",Nunito,sans-serif;white-space:nowrap}.dt-ss small,.dt-ss em{display:block;font-style:normal;font-weight:700;font-size:14px;color:#5f5b78}.dt-ss em{color:#2b2840;font-weight:800}.dt-bd .cp-cot{display:block}.dt-bd .cp-cot i{position:absolute;left:calc(50% - 1px - min(20px,36%));background:var(--c0)}.dt-bd .cp-cot i+i{left:calc(50% + 1px);background:var(--c1)}.dt-bd i.am{border-radius:0 0 4px 4px}.dt-bd .cp-cot span{left:50%;transform:translateX(-50%)}.dt-bd .o0{border-color:#8f8ba6}.dt-lg span:before,.dt-bd .cp-ta:before{background:var(--c0)!important}.dt-lg span+span:before,.dt-bd .cp-tc:before{background:var(--c1)!important}.dt-bn tr:last-child td{font-weight:900}.dt-bn td:first-child{text-align:left}.dt button:focus-visible{outline:3px solid #F5931E;outline-offset:2px}' +
    '@media(max-width:960px){.dt-lh{grid-template-columns:1fr}.dt-o{grid-template-columns:1fr 1fr;gap:10px}}@media(max-width:800px){.dt{padding:14px 10px 6px;border-radius:22px}.dt h2{font-size:25px}.dt-kieu{grid-template-columns:1fr 1fr;border-radius:22px;margin-bottom:16px}.dt-kieu .cp-chip{font-size:14.5px;padding:8px 4px}.dt-nt{grid-template-columns:1fr;gap:12px;margin:0 4px 22px}.dt-nt>div{padding:8px 14px}.dt-nt img{width:60px;height:60px}.dt-nt b{font-size:26px}.dt-sot{grid-template-columns:1fr}.dt-sot:before{display:none}.dt-sot>.p1,.dt-sot>.p2{padding:16px 13px}.dt-sot>.p2{border-top:3px dashed #f28ba0}.dt-ds{max-height:400px}.dt-r{grid-template-columns:54px minmax(0,1fr) auto;gap:8px}.dt-r time{font-size:12px}.dt-r b{font-size:14.5px}.dt-o>div{padding:9px 6px 11px;border-radius:20px}.dt-o img{height:60px}.dt-o b{font-size:19px}.dt-o small{font-size:12.5px}.dt-cal{padding:9px;border-top-width:11px}.dt-w{gap:4px}.dt-ng{min-height:58px;padding:4px;border-radius:9px;font-size:12px}.dt-ng b{font-size:11.5px}.dt-ss{grid-template-columns:1fr;gap:9px}.dt-ss button{padding:10px 14px}.dt-bn .cp-t{font-size:12.5px}.dt-bn .cp-t th,.dt-bn .cp-t td{padding:7px 4px}}' +
    '@media(max-width:960px){.cp-so{padding:14px 10px 18px;border-radius:22px}.cp-so h2{font-size:25px}.cp-so .cp-lat{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:0 6px 22px;background:#fff;border-radius:99px;padding:5px}.cp-lat .cp-chip{background:transparent;border-color:transparent;text-align:center;padding:9px 8px;font-size:15.5px}.cp-lat .cp-chip[aria-pressed=true]{background:#c2476a;border-color:#c2476a;color:#fff}.cp-sot{grid-template-columns:1fr}.cp-sot:before{left:20px;right:20px;top:-18px;bottom:auto;width:auto;height:32px;background:var(--lx2) center/40px 32px repeat-x}.cp-t1{padding:24px 16px 20px}.cp-gh .cp-chips{gap:7px}.cp-gh .cp-chip{padding:5px 9px;font-size:13.5px}.cp-t2{padding:24px 13px 18px}.cp-sot[data-xem=ds] .cp-t1,.cp-sot[data-xem=ghi] .cp-t2{display:none}.cp-l{grid-template-columns:40px minmax(0,1fr) auto 34px;gap:9px}.cp-l .ic{width:40px;height:40px;font-size:19px}.cp-l .t{grid-row:1/3;grid-column:2}.cp-l .ic{grid-row:1/3}.cp-l .s{grid-row:1/3;grid-column:4;width:34px}.cp-l time{grid-column:3;justify-self:end;font-size:13px;padding:2px 7px}.cp-l .tn{grid-column:3;font-size:15px}.cp-l .tn:empty{display:none}.cp-l .tn:empty+time{grid-row:1/3}.cp-l .t b{font-size:16.5px}}' +
    '@media(max-width:800px){.cp-2,.cp-2.deu{grid-template-columns:1fr}.cp-k{grid-template-columns:1fr 1fr;gap:8px}.cp-k>div{padding:11px 13px}.cp-k b{font-size:19px}.cp-k>div:first-child:nth-last-child(3){grid-column:1/-1}.cp-top .cp-b{margin-left:0;flex:1}.cp-c{padding:13px 12px}.cp-bd{margin-left:38px;height:190px}.cp-bd .cp-gr span{font-size:11px;margin-right:5px}.cp-cot span{font-size:11px}.cp-lk form{margin-left:0}}';
  /* vòng lò xo dọc và ngang */
  var LX = function (w, h, x, y, rw, rh, d) { return 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '"><defs><linearGradient id="g" ' + d + '><stop stop-color="#f7f7fb"/><stop offset="1" stop-color="#9aa0b8"/></linearGradient></defs><rect x="' + x + '" y="' + y + '" width="' + rw + '" height="' + rh + '" rx="6" fill="url(#g)"/></svg>') + '")'; };
  css += ".cp-sot,.dt-sot{--lx:" + LX(32, 40, 0, 13, 32, 13, 'x2="0" y2="1"').replace(/'/g, '%27') + ";--lx2:" + LX(40, 32, 14, 3, 12, 26, 'x2="1" y2="0"').replace(/'/g, '%27') + "}";
  var MAU = { 'Lương, thưởng': '#ffe9a8', 'Ứng lợi nhuận': '#ffe9a8', 'Hoàn học phí': '#e8e0ff', 'BHXH, thuế, dịch vụ': '#d3f3ee', 'Phần mềm, quảng cáo': '#ffe0d3', 'Học sinh, sự kiện': '#ffd9e2', 'Sách, tài liệu, photo': '#e0f3d4', 'Mặt bằng, điện nước': '#ffe6c4', 'Văn phòng phẩm, thiết bị': '#d9ecff' };
  var HAY = ['Tiền sách Fahasa', 'Photo Bảo Trân', 'Nước uống học sinh', 'Mực máy in', 'Giấy A4', 'Quà học sinh', 'Tiền điện', 'Tiền nhà', 'Hoàn học phí'];
  function style() { if (!document.getElementById('cp-css')) { var s = el('style', { id: 'cp-css' }, [css]); document.head.append(s); } }

  function nutThang(m, den, tu, doi) {
    var a = el('button', { type: 'button', 'aria-label': 'Tháng trước' }, ['‹']), b = el('button', { type: 'button', 'aria-label': 'Tháng sau' }, ['›']);
    a.disabled = m <= tu; b.disabled = m >= den; a.onclick = function () { doi(themThang(m, -1)); }; b.onclick = function () { doi(themThang(m, 1)); };
    return el('div', { class: 'cp-th' }, [a, el('b', { 'aria-live': 'polite' }, ['Tháng ' + ml(m)]), b]);
  }
  function o(nhan, so, phu, cls) { return el('div', { class: cls || null }, [el('small', {}, [nhan]), el('b', { class: so < 0 ? 'am' : null }, [typeof so === 'number' ? vnd(so) : so]), el('em', {}, [phu || '\u00a0'])]); }
  /* so với tháng trước; tháng đang chạy thì so đến cùng ngày để khỏi thấy "giảm" oan */
  function so(a, b, nhan) { if (!b) return nhan + ' chưa có số để so'; var d = Math.round(100 * (a - b) / Math.abs(b)); return !d ? 'Ngang với ' + nhan : (d > 0 ? '▲ tăng ' : '▼ giảm ') + Math.abs(d) + '% so với ' + nhan; }
  function kyTruoc(m, nay) { var t = themThang(m, -1), dang = nay && nay.slice(0, 7) === m; return { m: t, den: dang ? t + '-' + nay.slice(8) : t + '-31', nhan: dang ? '1 đến ' + (+nay.slice(8)) + '/' + (+t.slice(5)) : 'tháng ' + (+t.slice(5)) }; }
  function gomNhom(a, ten, tien) { var g = {}; a.forEach(function (x) { var k = ten(x); (g[k] = g[k] || { ten: k, n: 0, tien: 0 }).n++; g[k].tien += x[tien]; }); return Object.keys(g).map(function (k) { return g[k]; }).filter(function (x) { return x.tien; }).sort(function (x, y) { return y.tien - x.tien; }); }
  /* thanh ngang theo nhóm: 1 màu, số ghi ngay cạnh tên; chon(ten) thì bấm được để lọc */
  function thanh(ds, icon, mau, chon, dang, don) {
    var max = ds.length ? ds[0].tien : 1, t = tong(ds, 'tien') || 1;
    return el('div', { style: '--m:' + mau }, ds.map(function (g) {
      var k = [el('span', {}, [(icon(g.ten) + ' ' + g.ten).trim()]), el('b', {}, [vnd(g.tien)]), el('small', {}, [g.n + ' ' + (don || 'khoản')]), el('small', {}, [g.tien > 0 && g.tien / t < .005 ? 'dưới 1%' : Math.round(100 * g.tien / t) + '%']), el('i', { style: 'width:' + Math.max(0, 100 * g.tien / max) + '%' })];
      if (!chon) return el('div', { class: 'cp-n' }, k);
      var b = el('button', { class: 'cp-n', type: 'button', 'aria-pressed': String(dang === g.ten) }, k); b.onclick = function () { chon(g.ten); }; return b;
    }));
  }

  /* ===== 💸 Chi phí ===== */
  var CACH = ['Công ty chuyển tiền', 'Tiền mặt', 'Tài khoản Ms Giang'];
  var CACH_GHI = ['CÔNG TY GIÁO DỤC PEEKABOO CHUYỂN TIỀN', 'TIỀN MẶT', 'TÀI KHOẢN MS GIANG'];   /* đúng chữ đang dùng trong cột Ghi Chú */
  /* tách cột Ghi Chú cũ: cách trả, có hoá đơn, phần còn lại */
  function docNote(n) {
    var r = { cach: -1, hd: false, con: String(n || '') }, cat = function (re, f) { if (re.test(r.con)) { f(); r.con = r.con.replace(re, ' '); } };
    cat(/(CTY|CÔNG TY)\s+GIÁO DỤC\s+\S+\s+CHUYỂN TIỀN/i, function () { r.cach = 0; }); cat(/(THANH TOÁN |TRẢ BẰNG )?TIỀN MẶT/i, function () { r.cach = 1; }); cat(/TÀI KHOẢN MS GIANG/i, function () { r.cach = 2; });
    if (!/không có h/i.test(r.con)) cat(/CÓ H(OÁ|ÓA) ĐƠN/i, function () { r.hd = true; });
    r.con = r.con.replace(/^[\s·,]+|[\s·,]+$/g, '').replace(/\s+/g, ' '); return r;
  }
  function ghiNote(c, hd, con) { return [c >= 0 ? CACH_GHI[c] : '', hd ? 'CÓ HOÁ ĐƠN' : '', con.trim()].filter(Boolean).join(' · '); }
  function mount(box, EP, u, p, be) {
    style(); box.textContent = '';
    var goc = el('section', { class: 'cp cp-so' }), trang1 = null, xem = 'ghi', ghi = 'chi', chi1 = '', D = null, thang = '', loc = '', tim = '', bao = '', inThu = null, dongBo = 0, hienTong = false;   /* ghi: phiếu đang mở (thu, chi); chi1: danh sách chỉ xem thu hay chi */ box.append(goc);
    function goi(x) { return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: u, pw: p }, x)) }).then(function (r) { return r.json(); }); }
    var ic = function (t) { var n = D.nhom.filter(function (x) { return x.ten === t; })[0]; return n ? n.ic : '📦'; };
    goc.append(el('p', { class: 'cp-m' }, ['Đang tải khoản thu, khoản chi…']));
    goi({ type: 'chi' }).then(function (j) {
      if (!j.ok) { goc.textContent = ''; goc.append(el('h2', {}, ['💸 Thu - Chi']), el('p', { class: 'cp-no' }, [j.error === 'missing name' ? 'Apps Script chưa cập nhật bản mới, cần dán bản mới rồi bấm Triển khai lại để mở mục này.' : j.error || 'Không tải được dữ liệu.'])); return; }
      D = j; thang = j.nay.slice(0, 7); ve();
    }).catch(function () { goc.textContent = ''; goc.append(el('p', { class: 'cp-no' }, ['Không kết nối được. Thử lại sau ít phút.'])); });

    function ve() {
      goc.textContent = '';
      var trongThang = function (x) { return x.ngay.slice(0, 7) === thang; }, coThu = !!D.thu, tien = D.role === 'admin' && D.ds.every(function (x) { return x.tien != null; });   /* coThu: Apps Script đã có bản trả khoản thu */
      var C = D.ds.filter(trongThang), T = (D.thu || []).filter(trongThang), W = (D.luong || []).filter(trongThang), A = C.map(function (x) { return { k: 'c:' + x.nhom, ic: ic(x.nhom), x: x }; }).concat(T.map(function (x) { return { k: 't:' + x.nhom, thu: 1, ic: icThu(x.nhom), x: x }; }), W.map(function (x) { return { k: 'c:' + x.nhom, luong: 1, ic: '👛', x: x }; }));
      if (loc && !A.some(function (y) { return y.k === loc; })) loc = '';
      goc.append(el('div', { class: 'cp-top' }, [el('h2', {}, [coThu ? '💸 Sổ Thu - Chi của Peekaboo' : '💸 Sổ chi tiêu của Peekaboo']), nutThang(thang, D.nay.slice(0, 7), themThang(D.nay.slice(0, 7), -12), function (m) { thang = m; bao = ''; ve(); }), coThu && tien ? nutTong() : null]));
      var coLuong = !!D.luongTong, tongChi = tong(C, 'tien') + (coLuong && D.luongTong[thang] || 0);   /* Apps Script cũ chưa gửi luongTong: vẫn ghi "chưa gồm lương" */
      if (coThu && tien) goc.append(el('div', { class: 'cp-tg' }, [['cheer', 'Tổng thu tháng ' + +thang.slice(5), tong(T, 'tien'), T.length + ' khoản'], ['office', 'Tổng chi tháng ' + +thang.slice(5), tongChi, coLuong ? (C.length + W.length) + ' khoản, đã gồm lương' : C.length + ' khoản, chưa gồm lương']].map(function (t) { return el('div', {}, [el('img', { src: '../theme/boo/' + t[0] + '.png', alt: '' }), el('div', {}, [el('small', {}, [t[1]]), el('b', {}, hienTong ? [vnd(t[2])] : [el('span', { 'aria-hidden': 'true' }, ['••••••']), el('span', { class: 'cp-an' }, ['Đang ẩn'])]), el('small', {}, [t[3]])])]); })));
      /* Văn phòng: chỉ tổng chi, không có tổng thu; lương và ứng lợi nhuận không tính vào (máy chủ đã bỏ ra) */
      if (D.role !== 'admin' && D.chiTong) goc.append(el('div', { class: 'cp-tg mot' }, [el('div', {}, [el('img', { src: '../theme/boo/office.png', alt: '' }), el('div', {}, [el('small', {}, ['Tổng chi tháng ' + +thang.slice(5)]), el('b', {}, [vnd(D.chiTong[thang])]), el('small', {}, [C.length + ' khoản, không gồm lương'])])])]));
      var thieu = C.filter(function (x) { return x.thieu || x.tien === 0 || !x.nd; });
      if (D.luongLoi) goc.append(el('p', { class: 'cp-no', role: 'status' }, ['⚠️ Lương chưa tự chép: ' + D.luongLoi]));
      if (thieu.length || D.sai.length) goc.append(el('details', { class: 'cp-xl' }, [el('summary', {}, ['⚠️ Cần xem lại: ' + (thieu.length + D.sai.length) + ' khoản chi']), D.sai.length ? el('p', { class: 'cp-m' }, ['Ngày ghi sai nên chưa tính vào tháng nào:']) : null].concat(D.sai.map(dong), [thieu.length ? el('p', { class: 'cp-m' }, ['Trong tháng này, thiếu số tiền hoặc nội dung:']) : null], thieu.map(dong))));
      var q = el('input', { type: 'search', placeholder: '🔍 Tìm khoản', 'aria-label': 'Tìm khoản thu, khoản chi', value: tim }), ds = el('div', { class: 'cp-ds' }); q.oninput = function () { tim = q.value; veDs(); };
      var B = A.filter(function (y) { return !chi1 || (chi1 === 'thu') === !!y.thu; }), dem = {}, ten = [];
      B.forEach(function (y) { if (!dem[y.k]) { dem[y.k] = 0; ten.push(y); } dem[y.k]++; }); ten.sort(function (a, b) { return a.k > b.k ? -1 : 1; });   /* nhóm thu đứng trước nhóm chi */
      var chonNhom = el('select', { 'aria-label': 'Lọc theo nhóm' }, [el('option', { value: '' }, ['Tất cả nhóm (' + B.length + ')'])].concat(ten.map(function (y) { return el('option', { value: y.k }, [y.ic + ' ' + (coThu ? (y.thu ? 'Thu: ' : 'Chi: ') : '') + y.x.nhom + ' (' + dem[y.k] + ')']); }))); chonNhom.value = loc; chonNhom.onchange = function () { loc = chonNhom.value; ve(); };
      var loai = coThu ? el('div', { class: 'cp-xem', role: 'group', 'aria-label': 'Xem khoản thu hay khoản chi' }, [['', 'Tất cả (' + A.length + ')'], ['thu', 'Khoản thu (' + T.length + ')'], ['chi', 'Khoản chi (' + (C.length + W.length) + ')']].map(function (t) { var b = el('button', { class: 'cp-chip', type: 'button', 'aria-pressed': String(chi1 === t[0]) }, [t[1]]); b.onclick = function () { chi1 = t[0]; loc = ''; ve(); }; return b; })) : null;
      /* trang ghi giữ nguyên chữ đang gõ dở khi đổi tháng hay lọc; ghi xong mới thay trang mới */
      if (!trang1) veGhi();
      var ok = trang1.querySelector('[data-ghi=' + ghi + '] .cp-ok'); [].forEach.call(trang1.querySelectorAll('.cp-ok'), function (o) { o.hidden = true; }); ok.textContent = bao; ok.hidden = !bao; if (bao && inThu) ok.append(PKThu.nut(inThu));   /* vừa ghi thu của bé: in phiếu thu */
      var sot = el('div', { class: 'cp-sot', 'data-xem': xem }, [trang1, el('div', { class: 'cp-t2' }, [el('div', { class: 'cp-hd' }, [el('h3', {}, ['Đã ghi trong tháng ' + +thang.slice(5)]), loai, chonNhom, q]), ds])]);
      var lat = [['ghi', '✏️ Ghi mới'], ['ds', '📒 Đã ghi (' + A.length + ')']].map(function (t) { var b = el('button', { class: 'cp-chip', type: 'button', 'aria-pressed': String(xem === t[0]) }, [t[1]]); b.onclick = function () { xem = t[0]; sot.setAttribute('data-xem', xem); lat.forEach(function (y) { y.setAttribute('aria-pressed', String(y === b)); }); }; return b; });
      goc.append(el('div', { class: 'cp-lat', role: 'group', 'aria-label': 'Trang sổ' }, lat), sot);
      veDs(); if (D.role === 'admin') goc.append(phuBox());
      function veDs() {
        ds.textContent = ''; var k = fold(tim), L = B.filter(function (y) { var x = y.x; return (!loc || y.k === loc) && (!k || fold([x.nd, x.nguoi, x.note, x.nhom, x.lop, x.hd, x.dc].join(' ')).indexOf(k) >= 0); }).sort(function (a, b) { return a.x.ngay < b.x.ngay ? 1 : a.x.ngay > b.x.ngay ? -1 : (a.thu || 0) - (b.thu || 0) || (b.x.row || 0) - (a.x.row || 0); });
        if (!L.length) ds.append(el('p', { class: 'cp-m' }, [B.length ? 'Không có khoản nào khớp.' : 'Tháng này chưa ghi khoản nào.']));
        L.forEach(function (y) { ds.append(y.thu ? dongThu(y.x) : y.luong ? dongLuong(y.x) : dong(y.x)); });
      }
    }
    /* mở mục là ẩn; bấm mới thấy tổng thu, tổng chi */
    function nutTong() { var b = el('button', { class: 'cp-b nhat cp-mat', type: 'button', 'aria-pressed': String(hienTong) }, [hienTong ? '🙈 Ẩn tổng thu, chi' : '👁 Hiện tổng thu, chi']); b.onclick = function () { hienTong = !hienTong; ve(); goc.querySelector('.cp-mat').focus(); }; return b; }
    /* trang trái: hai phiếu ghi thu và ghi chi, mỗi lần hiện một phiếu */
    function veGhi() {
      trang1 = el('div', { class: 'cp-t1' }); var P = {};
      ['thu', 'chi'].forEach(function (k) { P[k] = el('div', { 'data-ghi': k }); });
      if (D.thu) {
        var nut = [['thu', '＋ Khoản thu', 't'], ['chi', '－ Khoản chi', 'c']].map(function (t) { var b = el('button', { class: 'cp-chip ' + t[2], type: 'button', 'aria-pressed': String(ghi === t[0]) }, [t[1]]); b.onclick = function () { ghi = t[0]; nut.forEach(function (y) { y.setAttribute('aria-pressed', String(y === b)); }); P.thu.hidden = ghi !== 'thu'; P.chi.hidden = ghi !== 'chi'; }; return b; });
        trang1.append(el('div', { class: 'cp-loai', role: 'group', 'aria-label': 'Ghi khoản thu hay khoản chi' }, nut)); if (be && D.be) mo(phieuBe, P.thu); else bangThu(null, P.thu);   /* D.be: Apps Script đã có bản nhận thu_be */
      } else ghi = 'chi';
      bang(null, P.chi); P.thu.hidden = ghi !== 'thu'; P.chi.hidden = ghi !== 'chi'; trang1.append(P.thu, P.chi);
    }
    function icThu(t) { var n = (D.thuNhom || []).filter(function (x) { return x.ten === t; })[0]; return n ? n.ic : '🎓'; }
    function nhanNgay(s) { var T = s ? new Date(+s.slice(0, 4), s.slice(5, 7) - 1, +s.slice(8)).getDay() : 0; return el('time', {}, [s && s.slice(0, 7) === thang ? (T ? 'T' + (T + 1) : 'CN') + ' ' + dmy(s).slice(0, 5) : dmy(s)]); }
    /* khoản thu: bấm ✏️ để sửa; học phí mở phieuHp (tên bé và lớp giữ nguyên), khoản khác mở phieuThu */
    function dongThu(x) {
      var P = String(x.note || '').split(' · 📍 '), note = x.khac ? P[0] : x.note, dc = x.khac ? P[1] : x.dc;   /* khoản khác ghi từ phiếu của bé: địa chỉ nằm cuối cột H */
      var b = el('span', { class: 's0' }); if (x.khac) { b = el('button', { class: 's', type: 'button', 'aria-label': 'Sửa khoản ' + x.nd }, ['✏️']); b.onclick = function () { bangThu(x); }; } else if (D.suaHp) { b = el('button', { class: 's', type: 'button', 'aria-label': 'Sửa khoản học phí của ' + PKTen.du(x.nd) }, ['✏️']); b.onclick = function () { mo(phieuHp, x); }; }
      return el('div', { class: 'cp-l thu' }, [el('span', { class: 'ic', title: x.nhom }, [icThu(x.nhom)]), el('div', { class: 't' }, [el('b', { class: x.nd ? null : 'th' }, [x.nd ? x.khac ? x.nd : PKTen.du(x.nd) : 'Chưa ghi tên']), el('small', {}, [[x.khac ? x.nhom : 'Học phí ' + (x.lop || ''), x.nguoi, x.hd ? 'HĐ ' + x.hd : '', x.cach, note, x.nhap ? (window.PKVP ? PKVP.short(x.nhap) : x.nhap) + ' ghi' : ''].filter(Boolean).join(' · ')]), dc ? el('small', { class: 'dc' }, ['📍 ' + dc]) : null]), el('span', { class: 'tn' }, ['+' + vnd(x.tien)]), nhanNgay(x.ngay), b]);
    }
    /* một đợt lương hoặc thưởng: ẩn số tiền; xem và sửa ở Doanh thu */
    function dongLuong(x) { return el('div', { class: 'cp-l chi' }, [el('span', { class: 'ic', title: x.nhom, style: 'background:' + MAU[x.nhom] }, ['👛']), el('div', { class: 't' }, [el('b', {}, [x.nd]), el('small', {}, [x.n + (x.nd === 'Tiền thưởng' ? ' khoản' : ' người') + ' · số tiền ở 🔒 Doanh thu'])]), el('span', { class: 'tn' }, ['Đã ẩn tiền']), nhanNgay(x.ngay), el('span', { class: 's0' })]); }
    function dong(x) {
      var b = el('button', { class: 's', type: 'button', 'aria-label': 'Sửa khoản ' + (x.nd || 'chưa ghi nội dung') }, ['✏️']); b.onclick = function () { bang(x); };
      var n = docNote(x.note);
      return el('div', { class: 'cp-l chi' }, [el('span', { class: 'ic', title: x.nhom, style: 'background:' + (MAU[x.nhom] || '#eceaf5') }, [ic(x.nhom)]), el('div', { class: 't' }, [el('b', { class: x.nd ? null : 'th' }, [x.nd || 'Chưa ghi nội dung']), el('small', {}, [[x.nguoi, n.cach >= 0 ? CACH[n.cach] : '', n.hd ? 'có hoá đơn' : '', n.con, x.nhap ? x.nhap + ' ghi' : ''].filter(Boolean).join(' · ')])]), x.thieu || x.tien === 0 ? el('span', { class: 'tn th' }, ['thiếu tiền']) : el('span', { class: 'tn' }, x.tien ? ['−' + vnd(x.tien)] : []), nhanNgay(x.ngay), b]);
    }
    function phuBox() {
      var s = el('span', {}, ['📄 File phụ: đang kiểm tra…']), b = el('button', { class: 'cp-b nhat', type: 'button' }, ['Cập nhật ngay']), x = el('div', { class: 'cp-lk', role: 'status' }, [s, b]); b.style.marginLeft = 'auto';
      var ra = function (j) { b.disabled = false; if (j.tat || j.error === 'missing name') { x.hidden = true; return; } s.textContent = j.ok ? '📄 File phụ có khoản thu và khoản chi, cập nhật lúc ' + j.luc.slice(11) + ' ngày ' + dmy(j.luc.slice(0, 10)).slice(0, 5) + '.' : '⚠️ ' + (j.error || 'Chưa ghi được vào file phụ.'); };
      b.onclick = function () { b.disabled = true; s.textContent = '📄 Đang cập nhật file phụ…'; phu(EP, u, p, 1).then(ra); };
      phu(EP, u, p, dongBo).then(ra); dongBo = 0; return x;
    }
    /* ghi, sửa khoản chi (Office không nhận số tiền cũ) và khoản thu khác */
    function bang(x, cho) { mo(phieu, x, cho); }
    function bangThu(x, cho) { mo(phieuThu, x, cho); }
    function mo(f, x, cho) {   /* phieuBe chỉ ghi mới: mo(phieuBe, chỗ vẽ) */
      if (f === phieuBe) { cho = x; x = null; }
      f({ D: D, goi: goi, be: be, sau: 'Mở lại mục Thu - Chi để kiểm tra.', xong: function (j, t, moi) {
        if (f === phieuHp && j.hs && be && be.cap) be.cap(j.hs);   /* Đã thu, Còn lại của bé ở các mục khác đổi theo */
        dongBo = 1; if (D.role !== 'admin') { phu(EP, u, p, 1); dongBo = 0; }
        D = j; bao = t; inThu = moi && moi.phieu || null; if (moi) thang = moi.ngay.slice(0, 7); if (!x) trang1 = null; ve();
      } }, f === phieuBe ? cho : x, cho);
    }
  }

  /* phiếu ghi / sửa 1 khoản chi, dùng chung cho Chi phí và Doanh thu. K = { D, goi, xong(j, lời báo, khoản mới) }; cho = chỗ vẽ sẵn trong trang, không có thì mở hộp */
  function phieu(K, x, cho) {
    var D = K.D, du = x && x.tien != null;   /* du: đang xem bằng mã nên có sẵn số tiền */
    var n = docNote(x && x.note), cach = n.cach, tay = !!x, d = cho ? null : el('dialog', { class: 'cp-d', 'aria-label': 'Sửa khoản chi' });
    var inp = function (a) { return el('input', Object.assign({ autocomplete: 'off' }, a)); }, nhan = function (t, i, c) { return el('label', { class: c || null }, [t, i]); };
    var ngay = inp({ type: 'date', max: D.nay, min: '2025-01-01', value: x ? x.ngay : D.nay }), tien = inp({ class: 'tien', inputmode: 'numeric', placeholder: x && !du && !x.thieu ? 'Để trống là giữ số cũ' : '0 đ', value: du && x.tien ? x.tien.toLocaleString('vi-VN') : '' }), nd = inp({ maxlength: 160, list: 'cp-hay', placeholder: 'Ví dụ: Tiền sách Fahasa', value: x ? x.nd : '' }), nguoi = inp({ maxlength: 80, value: x ? x.nguoi : '' }), con = inp({ maxlength: 120, value: n.con }), hd = inp({ type: 'checkbox' }); hd.checked = n.hd;
    var nhom = x ? x.nhom : '', nc = D.nhom.map(function (g) { var b = el('button', { class: 'cp-chip', type: 'button' }, [g.ic + ' ' + g.ten]); b.onclick = function () { tay = true; datNhom(g.ten); }; return b; }), datNhom = function (t) { nhom = t; nc.forEach(function (b, i) { b.setAttribute('aria-pressed', String(D.nhom[i].ten === t)); }); }; datNhom(nhom);
    tien.oninput = function () { var k = tien.value.replace(/\D/g, '').slice(0, 9); tien.value = k ? (+k).toLocaleString('vi-VN') : ''; };
    /* gõ nội dung thì tự chọn nhóm, trừ khi người ghi đã tự chọn */
    var doan = function () { if (tay) return; var g = nd.value.trim() ? D.nhom.filter(function (g) { return g.re && new RegExp(g.re).test(fold(nd.value)); })[0] : null; datNhom(g ? g.ten : ''); };
    nd.oninput = doan;
    var hay = el('datalist', { id: 'cp-hay' }, HAY.map(function (t) { return el('option', { value: t }); }));
    var cc = CACH.map(function (t, i) { var b = el('button', { class: 'cp-chip', type: 'button', 'aria-pressed': String(cach === i) }, [t]); b.onclick = function () { cach = cach === i ? -1 : i; cc.forEach(function (y, k) { y.setAttribute('aria-pressed', String(k === cach)); }); }; return b; });
    var ai = D.role === 'admin' ? null : PKVP.khoa(el('select', {}, [el('option', { value: '' }, ['Chọn tên…'])].concat(D.vp.map(function (v) { return el('option', { value: v }, [PKVP.full(v)]); }))));
    var msg = el('p', { class: 'cp-no', role: 'alert' }), luu = el('button', { class: 'cp-b', type: 'submit' }, [x ? 'Lưu' : 'Dán vào sổ']), huy = cho ? null : el('button', { class: 'cp-b nhat', type: 'button' }, ['Đóng']), xoa = x ? el('button', { class: 'cp-b do', type: 'button' }, ['Xoá']) : null, force = false, chac = false;
    var phu2 = el('details', {}, [el('summary', {}, ['＋ Người nhận, ghi chú']), el('div', { class: 'cp-h' }, [nhan('Người nhận', nguoi), nhan('Ghi chú', con)])]); if (nguoi.value || con.value) phu2.open = true;
    var f = el('form', { novalidate: '', class: 'cp-gh' }, [el('h3', {}, [el('img', { src: '../theme/boo/write.png', alt: '' }), x ? 'Sửa khoản chi' : 'Ghi khoản chi']), cho ? el('p', { class: 'cp-ok', role: 'status', hidden: '' }) : null, nhan('Nội dung', nd), cho ? hay : null, el('div', { class: 'cp-chips', role: 'group', 'aria-label': 'Nhóm' }, nc), el('div', { class: 'cp-h' }, [nhan('Số tiền', tien), nhan('Ngày chi', ngay)]), el('div', { class: 'nh' }, ['Cách trả', el('div', { class: 'cp-chips', role: 'group', 'aria-label': 'Cách trả' }, cc)]), el('label', { class: 'ck' }, [hd, 'Có hoá đơn']), phu2, ai ? nhan('Người ghi', ai) : null, msg, el('div', { class: 'cp-act' }, [huy, xoa, luu])]);
    var gui = function (viec, moi, xong) {
      if (ai && !ai.value) { msg.textContent = 'Chọn tên người ghi nhé.'; ai.focus(); return; }
      [luu, xoa].forEach(function (b) { if (b) b.disabled = true; }); msg.textContent = 'Đang lưu…';
      var q = { type: 'chi_save', viec: viec, moi: moi, force: force }; if (x) { q.row = x.row; q.cu = { ngay: x.ngay, nd: x.nd, nguoi: x.nguoi, note: x.note }; if (du) q.cu.tien = x.tien; } if (ai) { q.ns = ai.value; q.nsTen = PKVP.full(ai.value); }
      K.goi(q).then(function (j) {
        [luu, xoa].forEach(function (b) { if (b) b.disabled = false; });
        if (j.ask) { force = true; msg.textContent = j.ask; luu.textContent = 'Vẫn ghi'; return; }
        if (!j.ok) { msg.textContent = j.error || j.pinError || 'Chưa lưu được.'; return; }
        if (d) d.close(); K.xong(j, xong, moi);
      }).catch(function () { [luu, xoa].forEach(function (b) { if (b) b.disabled = false; }); msg.textContent = 'Không kết nối được, chưa chắc đã lưu. ' + (K.sau || 'Tải lại trang để kiểm tra.'); });
    };
    f.onsubmit = function (e) {
      e.preventDefault(); var k = +tien.value.replace(/\D/g, ''), loi = !nd.value.trim() ? [nd, 'Ghi nội dung khoản chi nhé.'] : !k && !(x && !du && !x.thieu) ? [tien, 'Nhập số tiền nhé.'] : !ngay.value || ngay.value > D.nay ? [ngay, 'Chọn ngày chi, không quá hôm nay.'] : !nhom ? [nc[0], 'Chọn nhóm chi nhé.'] : null;
      if (loi) { msg.textContent = loi[1]; loi[0].focus(); return; }
      gui(x ? 'sua' : 'them', { ngay: ngay.value, nd: nd.value.trim(), tien: k, nhom: nhom, nguoi: nguoi.value.trim(), note: ghiNote(cach, hd.checked, con.value) }, (x ? 'Đã sửa: ' : 'Đã ghi: ') + nd.value.trim() + '.');
    };
    f.oninput = function () { if (force) { force = false; luu.textContent = x ? 'Lưu' : 'Dán vào sổ'; msg.textContent = ''; } };
    if (xoa) xoa.onclick = function () { if (!chac) { chac = true; xoa.textContent = 'Xoá thật?'; msg.textContent = 'Khoản này sẽ bị xoá khỏi file. Bấm Xoá thật? để xác nhận.'; return; } gui('xoa', null, 'Đã xoá: ' + (x.nd || 'khoản chưa ghi nội dung') + '.'); };
    if (cho) { cho.append(f); return; }
    huy.onclick = function () { d.close(); }; d.onclose = function () { d.remove(); }; d.append(f); document.body.append(d); d.showModal();
  }

  /* phiếu ghi / sửa 1 khoản thu khác (không phải học phí); K, cho như phieu ở trên */
  var CACH_THU = ['Tiền mặt', 'Chuyển khoản'], HAY_THU = ['Bán sách', 'Áo đồng phục', 'Lệ phí thi Cambridge', 'Vé dã ngoại'];
  function phieuThu(K, x, cho) {
    var D = K.D, d = cho ? null : el('dialog', { class: 'cp-d', 'aria-label': 'Sửa khoản thu' }), phan = String(x && x.note || '').split(' · '), cach = CACH_THU.indexOf(phan[0]), nhom = x ? x.nhom : '', force = false, chac = false;
    var inp = function (a) { return el('input', Object.assign({ autocomplete: 'off' }, a)); }, nhan = function (t, i) { return el('label', {}, [t, i]); };
    var nd = inp({ maxlength: 160, list: 'cp-hay-thu', placeholder: 'Ví dụ: Áo đồng phục bé Bean', value: x ? x.nd : '' }), tien = inp({ class: 'tien', inputmode: 'numeric', placeholder: '0 đ', value: x && x.tien ? x.tien.toLocaleString('vi-VN') : '' }), ngay = inp({ type: 'date', max: D.nay, min: '2025-01-01', value: x ? x.ngay : D.nay }), nguoi = inp({ maxlength: 80, value: x ? x.nguoi : '' }), hd = inp({ inputmode: 'numeric', maxlength: 6, value: x ? x.hd : '' }), con = inp({ maxlength: 120, value: (cach < 0 ? phan : phan.slice(1)).join(' · ') });
    tien.oninput = function () { var k = tien.value.replace(/\D/g, '').slice(0, 9); tien.value = k ? (+k).toLocaleString('vi-VN') : ''; };
    var chip = function (ds, chon, doi) { var B = ds.map(function (t, i) { var b = el('button', { class: 'cp-chip', type: 'button', 'aria-pressed': String(i === chon) }, [t]); b.onclick = function () { chon = doi(i, chon); B.forEach(function (y, k) { y.setAttribute('aria-pressed', String(k === chon)); }); }; return b; }); return B; };
    var nc = chip(D.thuNhom.map(function (g) { return g.ic + ' ' + g.ten; }), D.thuNhom.map(function (g) { return g.ten; }).indexOf(nhom), function (i) { nhom = D.thuNhom[i].ten; return i; }), cc = chip(CACH_THU, cach, function (i, cu) { cach = i === cu ? -1 : i; return cach; });
    var ai = D.role === 'admin' ? null : PKVP.khoa(el('select', {}, [el('option', { value: '' }, ['Chọn tên…'])].concat(D.vp.map(function (v) { return el('option', { value: v }, [PKVP.full(v)]); }))));
    var msg = el('p', { class: 'cp-no', role: 'alert' }), chu = x ? 'Lưu' : 'Dán vào sổ', luu = el('button', { class: 'cp-b', type: 'submit' }, [chu]), huy = cho ? null : el('button', { class: 'cp-b nhat', type: 'button' }, ['Đóng']), xoa = x ? el('button', { class: 'cp-b do', type: 'button' }, ['Xoá']) : null;
    var phu2 = el('details', {}, [el('summary', {}, ['＋ Người nộp, số hoá đơn, ghi chú']), el('div', { class: 'cp-h' }, [nhan('Người nộp', nguoi), nhan('Số hoá đơn', hd)]), nhan('Ghi chú', con)]); if (nguoi.value || hd.value || con.value) phu2.open = true;
    var veDs = K.ve ? el('button', { class: 'cp-ve', type: 'button' }, ['‹ Chọn từ danh sách']) : null; if (veDs) veDs.onclick = K.ve;
    var f = el('form', { novalidate: '', class: 'cp-gh g-thu' }, [el('h3', {}, [el('img', { src: '../theme/boo/cheer.png', alt: '' }), x ? 'Sửa khoản thu' : 'Ghi khoản thu']), cho ? el('p', { class: 'cp-ok', role: 'status', hidden: '' }) : null, x ? null : K.ve ? el('p', { class: 'cp-m' }, ['Khách ngoài danh sách học sinh. ', veDs]) : el('p', { class: 'cp-m' }, ['Học phí ghi ở mục 💰 Thu Học Phí, tự hiện trong sổ này. Cần sửa thì bấm ✏️ ở dòng đó.']), nhan('Nội dung', nd), cho ? el('datalist', { id: 'cp-hay-thu' }, HAY_THU.map(function (t) { return el('option', { value: t }); })) : null, el('div', { class: 'cp-chips', role: 'group', 'aria-label': 'Nhóm' }, nc), el('div', { class: 'cp-h' }, [nhan('Số tiền', tien), nhan('Ngày thu', ngay)]), el('div', { class: 'nh' }, ['Cách nhận', el('div', { class: 'cp-chips', role: 'group', 'aria-label': 'Cách nhận' }, cc)]), phu2, ai ? nhan('Người ghi', ai) : null, msg, el('div', { class: 'cp-act' }, [huy, xoa, luu])]);
    var khoa = function (k) { [luu, xoa].forEach(function (b) { if (b) b.disabled = k; }); };
    var gui = function (viec, moi, xong) {
      if (ai && !ai.value) { msg.textContent = 'Chọn tên người ghi nhé.'; ai.focus(); return; }
      khoa(true); msg.textContent = 'Đang lưu…';
      var q = { type: 'thu_save', viec: viec, moi: moi, force: force }; if (x) { q.row = x.row; q.cu = { ngay: x.ngay, nd: x.nd, tien: x.tien, nguoi: x.nguoi, note: x.note, hd: x.hd }; } if (ai) { q.ns = ai.value; q.nsTen = PKVP.full(ai.value); }
      K.goi(q).then(function (j) {
        khoa(false); if (j.ask) { force = true; msg.textContent = j.ask; luu.textContent = 'Vẫn ghi'; return; }
        if (!j.ok) { msg.textContent = j.error || 'Chưa lưu được.'; return; }
        if (d) d.close(); K.xong(j, xong, moi);
      }).catch(function () { khoa(false); msg.textContent = 'Không kết nối được, chưa chắc đã lưu. ' + K.sau; });
    };
    f.onsubmit = function (e) {
      e.preventDefault(); var k = +tien.value.replace(/\D/g, ''), loi = !nd.value.trim() ? [nd, 'Ghi nội dung khoản thu nhé.'] : !nhom ? [nc[0], 'Chọn nhóm thu nhé.'] : !k ? [tien, 'Nhập số tiền nhé.'] : !ngay.value || ngay.value > D.nay ? [ngay, 'Chọn ngày thu, không quá hôm nay.'] : hd.value.trim() && !/^\d+$/.test(hd.value.trim()) ? [hd, 'Số hoá đơn chỉ gồm chữ số.'] : null;
      if (loi) { msg.textContent = loi[1]; if (loi[0] === hd) phu2.open = true; loi[0].focus(); return; }
      gui(x ? 'sua' : 'them', { ngay: ngay.value, nd: nd.value.trim(), tien: k, nhom: nhom, nguoi: nguoi.value.trim(), hd: hd.value.trim(), note: [cach >= 0 ? CACH_THU[cach] : '', con.value.trim()].filter(Boolean).join(' · ') }, (x ? 'Đã sửa: ' : 'Đã ghi: ') + nd.value.trim() + '.');
    };
    f.oninput = function () { if (force) { force = false; luu.textContent = chu; msg.textContent = ''; } };
    if (xoa) xoa.onclick = function () { if (!chac) { chac = true; xoa.textContent = 'Xoá thật?'; msg.textContent = 'Khoản này sẽ bị xoá khỏi file. Bấm Xoá thật? để xác nhận.'; return; } gui('xoa', null, 'Đã xoá: ' + x.nd + '.'); };
    if (cho) { cho.append(f); return; }
    huy.onclick = function () { d.close(); }; d.onclose = function () { d.remove(); }; d.append(f); document.body.append(d); d.showModal();
  }

  /* sửa hoặc xoá một lần thu học phí (thuHpSua_ ở Apps Script). Tên bé, lớp không sửa ở đây vì "Đã thu" của bé cộng theo 2 cột đó */
  function phieuHp(K, x) {
    var D = K.D, d = el('dialog', { class: 'cp-d', 'aria-label': 'Sửa khoản học phí' }), cach = CACH_THU.indexOf(x.cach), force = false, chac = false;
    var inp = function (a) { return el('input', Object.assign({ autocomplete: 'off' }, a)); }, nhan = function (t, i) { return el('label', {}, [t, i]); };
    var tien = inp({ class: 'tien', inputmode: 'numeric', value: x.tien ? x.tien.toLocaleString('vi-VN') : '' }), ngay = inp({ type: 'date', max: D.nay, min: '2025-01-01', value: x.ngay }), nguoi = inp({ maxlength: 80, value: x.nguoi }), hd = inp({ inputmode: 'numeric', maxlength: 6, value: x.hd }), dc = inp({ maxlength: 200, value: x.dc || '' });
    tien.oninput = function () { var k = tien.value.replace(/\D/g, '').slice(0, 9); tien.value = k ? (+k).toLocaleString('vi-VN') : ''; };
    var cc = CACH_THU.map(function (t, i) { var b = el('button', { class: 'cp-chip', type: 'button', 'aria-pressed': String(i === cach) }, [t]); b.onclick = function () { cach = i === cach ? -1 : i; cc.forEach(function (y, k) { y.setAttribute('aria-pressed', String(k === cach)); }); }; return b; });
    var ai = D.role === 'admin' ? null : PKVP.khoa(el('select', {}, [el('option', { value: '' }, ['Chọn tên…'])].concat(D.vp.map(function (v) { return el('option', { value: v }, [PKVP.full(v)]); }))));
    var msg = el('p', { class: 'cp-no', role: 'alert' }), luu = el('button', { class: 'cp-b', type: 'submit' }, ['Lưu']), huy = el('button', { class: 'cp-b nhat', type: 'button' }, ['Đóng']), xoa = el('button', { class: 'cp-b do', type: 'button' }, ['Xoá']);
    var f = el('form', { novalidate: '', class: 'cp-gh g-thu' }, [el('h3', {}, [el('img', { src: '../theme/boo/cheer.png', alt: '' }), 'Sửa học phí đã thu']), el('p', { class: 'cp-m' }, [el('b', {}, [PKTen.du(x.nd)]), ' · ' + x.lop + '. Lưu xong, số đã thu và còn lại của bé tự tính lại.']),
      el('div', { class: 'cp-h' }, [nhan('Số tiền', tien), nhan('Ngày thu', ngay), nhan('Người nộp', nguoi), nhan('Số hoá đơn', hd)]), el('div', { class: 'nh' }, ['Cách nhận', el('div', { class: 'cp-chips', role: 'group', 'aria-label': 'Cách nhận' }, cc)]), nhan('Địa chỉ', dc), ai ? nhan('Người sửa', ai) : null, msg, el('div', { class: 'cp-act' }, [huy, xoa, luu])]);
    var gui = function (viec, moi, xong) {
      if (ai && !ai.value) { msg.textContent = 'Chọn tên người sửa nhé.'; ai.focus(); return; }
      luu.disabled = xoa.disabled = true; msg.textContent = 'Đang lưu…';
      var q = { type: 'thu_save', viec: viec, moi: moi, force: force, row: x.row, cu: { ngay: x.ngay, nd: x.nd, tien: x.tien, nguoi: x.nguoi, hd: x.hd } }; if (ai) { q.ns = ai.value; q.nsTen = PKVP.full(ai.value); }
      K.goi(q).then(function (j) {
        luu.disabled = xoa.disabled = false; if (j.ask) { force = true; msg.textContent = j.ask; luu.textContent = 'Vẫn lưu'; return; }
        if (!j.ok) { msg.textContent = j.error || 'Chưa lưu được.'; return; }
        d.close(); K.xong(j, xong + (j.hs ? ' Bé đã đóng ' + vnd(j.hs.da) + ', ' + (j.hs.con > 0 ? 'còn lại ' + vnd(j.hs.con) : j.hs.con < 0 ? 'dư ' + vnd(-j.hs.con) : 'đã đóng đủ') + '.' : '') + (j.luuY ? ' ⚠️ ' + j.luuY : ''), moi);
      }).catch(function () { luu.disabled = xoa.disabled = false; msg.textContent = 'Không kết nối được, chưa chắc đã lưu. ' + K.sau; });
    };
    f.onsubmit = function (e) {
      e.preventDefault(); var k = +tien.value.replace(/\D/g, ''), h = hd.value.trim(), loi = !k ? [tien, 'Nhập số tiền nhé.'] : !ngay.value || ngay.value > D.nay ? [ngay, 'Chọn ngày thu, không quá hôm nay.'] : h && !/^\d+$/.test(h) ? [hd, 'Số hoá đơn chỉ gồm chữ số.'] : null;
      if (loi) { msg.textContent = loi[1]; loi[0].focus(); return; }
      var m = { ngay: ngay.value, tien: k, nguoi: nguoi.value.trim(), hd: h }, c = cach < 0 ? '' : CACH_THU[cach]; if (c !== (x.cach || '')) m.cach = c; if (dc.value.trim() !== (x.dc || '')) m.dc = dc.value.trim();
      gui('sua', m, 'Đã sửa học phí của ' + PKTen.du(x.nd) + '.');
    };
    f.oninput = function () { if (force) { force = false; luu.textContent = 'Lưu'; msg.textContent = ''; } if (chac) { chac = false; xoa.textContent = 'Xoá'; msg.textContent = ''; } };
    xoa.onclick = function () { if (!chac) { chac = true; xoa.textContent = 'Xoá thật?'; msg.textContent = 'Lần thu này sẽ bị xoá khỏi sổ và số còn lại của bé tăng lên. Bấm Xoá thật? để xác nhận.'; return; } gui('xoa', null, 'Đã xoá học phí ' + vnd(x.tien) + ' của ' + PKTen.du(x.nd) + '.'); };
    huy.onclick = function () { d.close(); }; d.onclose = function () { d.remove(); }; d.append(f); document.body.append(d); d.showModal();
  }

  /* phiếu ghi khoản thu của một bé (chỉ ghi mới, vẽ sẵn trên trang sổ): chọn bé từ DS HS, một phiếu thu được nhiều món; lưu bằng thu_be.
     K.be do office/center.js đưa: hs() danh sách bé, lop(h) tên lớp, mo(h) lớp đang mở, ky(h) số cần thu theo tháng { tien, chu }, cap(hs mới) */
  var LA_DC = /\d\s*\/\s*\d|\b(phuong|duong|khu|hem|chung cu|kdc|kp|so nha|phu loi|phu hoa|thu dau|tp ?hcm|hcm|tdm)\b/;   /* giống laDc_ ở Apps Script */
  function phieuBe(K, cho) {
    var D = K.D, B = K.be, h = null, mon = {}, ao = [], cach = -1, force = false, ds = null;
    var MON = [['hp', '🎓', 'Học phí'], ['ao', '👕', 'Áo đồng phục', 'Đồng phục'], ['sach', '📚', 'Sách', 'Sách, học liệu'], ['thi', '🏅', 'Lệ phí thi', 'Lệ phí thi'], ['sk', '🎈', 'Sự kiện', 'Sự kiện, dã ngoại'], ['khac', '🪙', 'Khác', 'Khác']];
    var inp = function (a) { return el('input', Object.assign({ autocomplete: 'off' }, a)); }, nhan = function (t, i) { return el('label', {}, [t, i]); }, so = function (i) { return +i.value.replace(/\D/g, ''); };
    var oTien = function (v, ten) { var i = inp({ class: 'tien', inputmode: 'numeric', placeholder: '0 đ', 'aria-label': ten || null, value: v ? v.toLocaleString('vi-VN') : '' }); i.oninput = function () { var k = i.value.replace(/\D/g, '').slice(0, 9); i.value = k ? (+k).toLocaleString('vi-VN') : ''; tinh(); }; return i; };
    var nut = function (t, a, f) { var b = el('button', Object.assign({ type: 'button' }, a), [t]); b.onclick = f; return b; };
    var ten = function (x) { return PKTen.nk(x.ten) || PKTen.ho(x.ten); };
    var tim = inp({ type: 'search', placeholder: 'Gõ tên, lớp hoặc số ĐT' }), kq = el('div', { class: 'cp-tim', hidden: '' }), chon = el('div', {}, [nhan('Tên học sinh', tim), kq]), be = el('div', { hidden: '' }), than = el('div', { hidden: '' }), khung = el('div');
    var nguoi = inp({ maxlength: 80 }), dc = inp({ maxlength: 120, placeholder: 'Chưa có địa chỉ' }), hp = oTien(0), khac = {};
    MON.slice(2).forEach(function (m) { khac[m[0]] = { nd: inp({ maxlength: 80, value: m[0] === 'khac' ? '' : m[2], placeholder: 'Ví dụ: Thẻ học sinh' }), tien: oTien(0) }; });
    var ngay = inp({ type: 'date', max: D.nay, min: '2025-01-01', value: D.nay }), hd = inp({ inputmode: 'numeric', maxlength: 6, value: D.thu.reduce(function (n, x) { return /^\d{1,6}$/.test(x.hd) ? Math.max(n, +x.hd) : n; }, 0) + 1 });
    var chips = MON.map(function (m) { return nut(m[1] + ' ' + m[2], { class: 'cp-chip', 'aria-pressed': 'false' }, function () { mon[m[0]] = !mon[m[0]]; bo(); veMon(); }); });
    var cc = CACH_THU.map(function (t, i) { return nut(t, { class: 'cp-chip', 'aria-pressed': 'false' }, function () { cach = cach === i ? -1 : i; cc.forEach(function (y, k) { y.setAttribute('aria-pressed', String(k === cach)); }); }); });
    var ai = D.role === 'admin' ? null : PKVP.khoa(el('select', {}, [el('option', { value: '' }, ['Chọn tên…'])].concat(D.vp.map(function (v) { return el('option', { value: v }, [PKVP.full(v)]); }))));
    var msg = el('p', { class: 'cp-no', role: 'alert' }), luu = el('button', { class: 'cp-b', type: 'submit' }, ['Dán vào sổ']), tg = el('b', {}, ['0 đ']);
    than.append(el('div', { class: 'nh' }, ['Nội dung', el('div', { class: 'cp-chips', role: 'group', 'aria-label': 'Nội dung thu' }, chips)]), khung, el('div', { class: 'cp-h' }, [nhan('Ngày thu', ngay), nhan('Số hoá đơn', hd)]), el('div', { class: 'nh' }, ['Cách nhận', el('div', { class: 'cp-chips', role: 'group', 'aria-label': 'Cách nhận' }, cc)]));
    if (ai) than.append(nhan('Người ghi', ai)); than.append(el('div', { class: 'cp-tong' }, ['Tổng thu', tg]), msg, el('div', { class: 'cp-act' }, [luu]));
    var f = el('form', { novalidate: '', class: 'cp-gh g-thu' }, [el('h3', {}, [el('img', { src: '../theme/boo/cheer.png', alt: '' }), 'Ghi khoản thu']), el('p', { class: 'cp-ok', role: 'status', hidden: '' }), chon, be, than]);
    cho.textContent = ''; cho.append(f);

    function bo() { if (force) { force = false; luu.textContent = 'Dán vào sổ'; } msg.textContent = ''; }
    /* bé trong lớp đang mở hoặc còn nợ; bé không có dòng nào như vậy thì lấy dòng mới nhất */
    function nap() {
      if (ds) return ds; var co = {}, moi = {}, all = B.hs().filter(function (x) { return x.ten && x.lop; });
      ds = all.filter(function (x) { var k = x.ten.trim(), y = x.con > 0 || (!x.off && B.mo(x)); if (y) co[k] = 1; if (!moi[k] || moi[k].row < x.row) moi[k] = x; return y; });
      Object.keys(moi).forEach(function (k) { if (!co[k]) ds.push(moi[k]); });
      return ds = ds.map(function (x) { return { h: x, lop: B.lop(x), k: ' ' + fold([x.ten, B.lop(x), x.gv].join(' ')).replace(/[()]/g, ' ') + ' ' + String(x.sdt || '').replace(/\D/g, '') }; });
    }
    function loc() {
      var q = fold(tim.value); kq.textContent = ''; kq.hidden = !q; if (!q) return [];
      var w = q.split(' '), L = nap().filter(function (x) { return w.every(function (t) { return x.k.indexOf(t) >= 0; }); }), dau = function (x) { return w.every(function (t) { return x.k.indexOf(' ' + t) >= 0; }) ? 0 : 1; };
      L.sort(function (a, b) { return dau(a) - dau(b) || (b.h.con > 0) - (a.h.con > 0) || b.h.row - a.h.row; });
      if (!L.length) kq.append(el('p', {}, ['Không thấy bé nào khớp trong danh sách học sinh.']));
      L.slice(0, 8).forEach(function (x) { var b = el('button', { type: 'button' }, [PKTen.du(x.h.ten), el('small', {}, [x.lop + ' · ' + (x.h.con > 0 ? 'còn ' + vnd(x.h.con) : x.h.phai ? 'đã đóng đủ' : 'chưa có học phí') + (x.h.off ? ' · nghỉ học' : '')])]); b.onclick = function () { lay(x.h); }; kq.append(b); });
      if (L.length > 8) kq.append(el('p', {}, ['Còn ' + (L.length - 8) + ' bé nữa, gõ thêm để tìm.']));
      kq.append(nut('＋ Khách ngoài danh sách', {}, function () { cho.textContent = ''; phieuThu(Object.assign({}, K, { ve: function () { phieuBe(K, cho); } }), null, cho); })); return L;
    }
    tim.oninput = loc; tim.onkeydown = function (e) { if (e.key !== 'Enter') return; e.preventDefault(); var L = loc(); if (L.length) lay(L[0].h); };
    function lay(x) {
      h = x; bo(); var cu = D.thu.filter(function (t) { return !t.khac && t.nd === h.ten.trim(); }).sort(function (a, b) { return a.ngay < b.ngay ? 1 : a.ngay > b.ngay ? -1 : b.row - a.row; }), a = function (k) { return (cu.filter(function (t) { return t[k]; })[0] || {})[k]; }, M = B.ky(h);
      nguoi.value = a('nguoi') || h.ph || ''; dc.value = a('dc') || (LA_DC.test(fold(h.dc)) ? h.dc.trim() : ''); dc.value = dc.value.slice(0, 120);
      var no = Math.max(0, h.con), t = M ? M.tien : no; hp.value = t ? t.toLocaleString('vi-VN') : ''; mon = { hp: no > 0 }; ao = []; veBe(false); veMon(); chon.hidden = true; be.hidden = than.hidden = false;
    }
    function veBe(sua) {
      be.textContent = ''; var o = el('div', { class: 'cp-be' }, [el('div', {}, [el('b', {}, [PKTen.du(h.ten)]), nut('Đổi bé', {}, function () { h = null; be.hidden = than.hidden = true; chon.hidden = false; tim.focus(); tim.select(); })]), B.lop(h) + (h.gv ? ' · ' + h.gv : '')]);
      if (sua) { o.append(nhan('👤 Người nộp', nguoi), nhan('📍 Địa chỉ', dc)); be.append(o); (sua === 1 ? dc : nguoi).focus(); return; }
      o.append(el('small', {}, ['👤 ' + ([nguoi.value.trim(), h.sdt].filter(Boolean).join(' · ') || 'Chưa có người nộp')]), el('small', {}, ['📍 ' + (dc.value.trim() || 'Chưa có địa chỉ')]), nut('✏️ Sửa người nộp, địa chỉ', {}, function () { veBe(1); })); be.append(o);
    }
    function veMon() {
      chips.forEach(function (b, i) { b.setAttribute('aria-pressed', String(!!mon[MON[i][0]])); }); khung.textContent = '';
      MON.forEach(function (m) {
        if (!mon[m[0]]) return; var s = el('span'), o = el('div', { class: 'cp-mon' }, [el('h4', {}, [m[1] + ' ' + m[2], s])]); m.s = s;
        if (m[0] === 'hp') { var M = B.ky(h); o.append(el('p', {}, [(h.con > 0 ? 'Còn phải thu ' + vnd(h.con) : 'Bé đã đóng đủ') + (h.da ? ' · đã đóng ' + vnd(h.da) : '') + (M ? ' · ' + M.chu : '')]), nhan('Số tiền thu lần này', hp)); }
        else if (m[0] === 'ao') {
          if (!ao.length) ao.push(aoMoi());
          ao.forEach(function (a, i) {
            var n = el('b', {}, [a.n]), d = function (k) { return function () { a.n = Math.max(1, Math.min(99, a.n + k)); n.textContent = a.n; bo(); tinh(); }; };
            o.append(el('div', { class: 'cp-ao' }, [el('div', { class: 'cp-h' }, [nhan('Size', a.s), nhan('Giá một áo', a.gia)]), el('div', { class: 'cp-sl' }, [el('span', {}, ['Số lượng']), nut('−', { 'aria-label': 'Bớt một áo' }, d(-1)), n, nut('+', { 'aria-label': 'Thêm một áo' }, d(1)), ao.length > 1 ? nut('Bỏ', { class: 'lk', 'aria-label': 'Bỏ size này' }, function () { ao.splice(i, 1); bo(); veMon(); }) : null])]));
          });
          if (ao.length < 6) o.append(nut('＋ Thêm size khác', { class: 'lk' }, function () { ao.push(aoMoi()); bo(); veMon(); ao[ao.length - 1].s.focus(); }));
        } else o.append(el('div', { class: 'cp-h' }, [nhan('Nội dung', khac[m[0]].nd), nhan('Số tiền', khac[m[0]].tien)]));
        khung.append(o);
      });
      tinh();
    }
    function aoMoi() { return { s: inp({ maxlength: 12, placeholder: 'Ví dụ: 8' }), n: 1, gia: oTien(0) }; }
    function tienMon(k) { return k === 'hp' ? so(hp) : k === 'ao' ? ao.reduce(function (t, a) { return t + a.n * so(a.gia); }, 0) : so(khac[k].tien); }
    function tinh() { var t = 0; MON.forEach(function (m) { if (!mon[m[0]]) return; var v = tienMon(m[0]); t += v; if (m.s) m.s.textContent = vnd(v); }); tg.textContent = vnd(t); return t; }
    f.oninput = function (e) { if (e.target !== tim) bo(); };
    f.onsubmit = function (e) {
      e.preventDefault(); if (!h) return; var A = MON.filter(function (m) { return mon[m[0]]; }), loi = !A.length ? [chips[0], 'Chọn nội dung thu nhé.'] : null;
      A.forEach(function (m) {
        if (loi) return; var k = m[0];
        if (k === 'hp') { if (!so(hp)) loi = [hp, 'Nhập số tiền học phí nhé.']; } else if (k === 'ao') ao.forEach(function (a) { if (!loi) loi = !/^[0-9A-Za-zÀ-ỹ .,\/-]+$/.test(a.s.value.trim()) ? [a.s, 'Nhập size áo nhé (chữ và số).'] : !so(a.gia) ? [a.gia, 'Nhập giá áo nhé.'] : null; });
        else if (!khac[k].nd.value.trim()) loi = [khac[k].nd, 'Ghi nội dung khoản thu nhé.']; else if (!so(khac[k].tien)) loi = [khac[k].tien, 'Nhập số tiền ' + m[2].toLowerCase() + ' nhé.'];
      });
      if (!loi) loi = !ngay.value || ngay.value > D.nay ? [ngay, 'Chọn ngày thu, không quá hôm nay.'] : hd.value.trim() && !/^\d+$/.test(hd.value.trim()) ? [hd, 'Số hoá đơn chỉ gồm chữ số.'] : ai && !ai.value ? [ai, 'Chọn tên người ghi nhé.'] : null;
      if (loi) { msg.textContent = loi[1]; loi[0].focus(); return; }
      var q = { type: 'thu_be', ten: h.ten, lop: h.lop, row: h.row, ngay: ngay.value, hd: hd.value.trim(), nguoi: nguoi.value.trim(), dc: dc.value.trim(), cach: cach < 0 ? '' : CACH_THU[cach], force: force, mon: A.map(function (m) { var k = m[0]; return k === 'hp' ? { k: k, tien: so(hp) } : k === 'ao' ? { k: k, sz: ao.map(function (a) { return { s: a.s.value.trim(), n: a.n, gia: so(a.gia) }; }) } : { k: 'khac', nhom: m[3], nd: khac[k].nd.value.trim(), tien: so(khac[k].tien) }; }) };
      if (ai) { q.ns = ai.value; q.nsTen = PKVP.full(ai.value); } var t = tinh(); luu.disabled = true; msg.textContent = 'Đang lưu…';
      var phieu = { so: q.hd, ngay: q.ngay, be: PKTen.du(h.ten), lop: B.lop(h), gv: h.gv, nguoi: q.nguoi, cach: q.cach, nhap: ai ? PKVP.full(ai.value) : '', mon: [].concat.apply([], q.mon.map(function (m) { return m.k === 'hp' ? [{ nd: h.tl ? 'Học phí và sách' : 'Học phí', tien: m.tien }] : m.k === 'ao' ? [{ nd: 'Áo đồng phục ' + m.sz.map(function (x) { return 'size ' + x.s + ' × ' + x.n; }).join(', '), tien: m.sz.reduce(function (s, x) { return s + x.n * x.gia; }, 0) }] : [{ nd: m.nd, tien: m.tien }]; })) };
      K.goi(q).then(function (j) {
        luu.disabled = false; if (j.ask) { force = true; msg.textContent = j.ask; luu.textContent = 'Vẫn ghi'; return; }
        if (!j.ok) { msg.textContent = j.error || 'Chưa lưu được.'; return; }
        B.cap(j.hs); K.xong(j, 'Đã ghi ' + vnd(t) + ' của ' + ten(h) + '.' + (mon.hp ? ' ' + (j.hs.con > 0 ? 'Học phí còn ' + vnd(j.hs.con) + '.' : 'Bé đã đóng đủ học phí.') : '') + (j.luuY ? ' ⚠️ ' + j.luuY : ''), { ngay: q.ngay, phieu: Object.assign(phieu, { con: mon.hp ? j.hs.con : null }) });
      }).catch(function () { luu.disabled = false; msg.textContent = 'Không kết nối được, chưa chắc đã lưu. ' + K.sau; });
    };
  }

  /* ===== 🔒 Doanh thu =====
     3 kiểu xem một tháng (sổ, ô màu, lịch) và kiểu so sánh hai năm. K = { goi(x) } gọi Apps Script kèm mã đã nhập, để ghi và sửa khoản chi có số tiền. */
  var KIEU = [['so', '📒 Sổ hai trang'], ['mau', '🎨 Ô màu, biểu đồ'], ['lich', '📅 Lịch'], ['nam', '⚖️ So sánh năm']], CHUTHU = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  var thuCua = function (s) { return new Date(+s.slice(0, 4), s.slice(5, 7) - 1, +s.slice(8, 10)).getDay(); };
  function doanhThu(box, D, K) {
    style(); var nay = new Date(), p2 = function (n) { return ('0' + n).slice(-2); }, homNay = nay.getFullYear() + '-' + p2(nay.getMonth() + 1) + '-' + p2(nay.getDate()), cuoi = homNay.slice(0, 7), thang = cuoi, xem = 'cap', bang = false, ngayXem = '', bao = '', C0 = null, do_ = 'thu', kieu = 'mau', S, dau, NAM, nam;
    try { kieu = localStorage.getItem('pk-dt-kieu') || kieu; } catch (e) { /* trình duyệt chặn lưu thì dùng kiểu mặc định */ }
    if (!KIEU.some(function (k) { return k[0] === kieu; })) kieu = 'mau';
    var goc = el('section'); box.append(goc);
    var von = function (x) { return x.nhom ? x.nhom === 'Ứng lợi nhuận' : /lợi nhuận/i.test(x.nd); }, tenLop = {}; D.lop.forEach(function (l) { tenLop[l.id] = l.lich || l.id; });
    var trong = function (a, m, den) { return a.filter(function (x) { return x.ngay.slice(0, 7) === m && (!den || x.ngay <= den); }); }, chiDu = function (m, den) { return trong(D.chi, m, den).filter(function (x) { return !von(x); }); };
    var capCua = function (x) { var m = String(x.nd).match(/^(?:\d{4}_)?(.+?)-\d+-(?:MS|MR)/i); return m ? m[1].toUpperCase().replace(/_\d+$/, '').replace(/[-_]+/g, ' ').replace('TYNI', 'TINY').replace(/^(SMART|SUPER)$/, '$1KIDS').replace(/^PRE$/, 'PRE STARTERS').trim() : 'Khoản thu khác'; }, coCua = function (x) { var m = String(x.nd).match(/-(Ms\.?\s*[^-]+)-/i); return m ? m[1].trim().replace(/^ms\.?\s*/i, 'Ms ').replace(/^(Ms )(.+)$/, function (_, a, b) { return a + b.toLowerCase().replace(/(^|[\s.])(\S)/g, function (z, k, c) { return k + c.toUpperCase(); }); }) : 'Khoản thu khác'; };
    /* số của một tháng: có danh sách thì cộng từ danh sách, tháng cũ hơn thì lấy tổng máy chủ đã cộng (rut = ứng lợi nhuận, không phải chi phí) */
    function so1(m) { var t = D.thang[m] || { thu: 0, chi: 0 }, r = m >= dau ? { thu: tong(trong(D.thu, m), 'da'), chi: tong(chiDu(m), 'tien') } : { thu: t.thu, chi: t.chi - (t.rut || 0) }; r.m = m; r.lai = r.thu - r.chi; return r; }
    function tinh() {
      dau = D.thu.concat(D.chi).reduce(function (a, x) { return x.ngay < a && x.ngay >= '2025' ? x.ngay : a; }, cuoi).slice(0, 7);
      S = []; for (var i = -11; i <= 0; i++) S.push(so1(themThang(cuoi, i)));
      NAM = Object.keys(D.thang).concat(cuoi).filter(function (m) { return m >= '2025' && m <= cuoi; }).map(function (m) { return +m.slice(0, 4); }).filter(function (y, i, a) { return a.indexOf(y) === i; }).sort();
      nam = nam || NAM[NAM.length - 1];
    }
    tinh(); ve();

    function ve() {
      goc.textContent = ''; goc.className = 'cp dt dt-' + kieu;
      var ghi = el('button', { class: 'cp-b', type: 'button' }, ['＋ Ghi khoản chi']); ghi.onclick = function () { ghiChi(null, ghi); };
      var chon = KIEU.map(function (t) { var b = el('button', { class: 'cp-chip', type: 'button', 'aria-pressed': String(kieu === t[0]) }, [t[1]]); b.onclick = function () { kieu = t[0]; try { localStorage.setItem('pk-dt-kieu', kieu); } catch (e) { /* không lưu được thì thôi */ } ve(); goc.querySelector('.dt-kieu [aria-pressed=true]').focus(); }; return b; });
      goc.append(el('div', { class: 'cp-top' }, [el('h2', {}, ['Doanh thu']), kieu === 'nam' ? nutNam() : nutThang(thang, cuoi, dau, doi), K ? ghi : null]), el('div', { class: 'dt-kieu', role: 'group', 'aria-label': 'Kiểu xem' }, chon));
      if (bao) { goc.append(el('p', { class: 'cp-ok', role: 'status' }, [bao])); bao = ''; }
      if (kieu === 'nam') return veNam();
      var A = trong(D.thu, thang), C = chiDu(thang), T = kyTruoc(thang, homNay), no = D.hs.filter(function (h) { return !h.off && h.con > 0; });
      var x = { A: moiTruoc(A), C: C, tatChi: moiTruoc(trong(D.chi, thang)), thu: tong(A, 'da'), chi: tong(C, 'tien'), no: tong(no, 'con'), soNo: no.length + ' lượt học sinh, tính đến hôm nay' };
      x.lai = x.thu - x.chi; x.pt = x.thu ? 'bằng ' + Math.round(100 * x.lai / x.thu) + '% tiền thu' : '';
      x.ssThu = so(x.thu, tong(trong(D.thu, T.m, T.den), 'da'), T.nhan); x.ssChi = so(x.chi, tong(chiDu(T.m, T.den), 'tien'), T.nhan);
      var rut = tong(trong(D.chi, thang).filter(von), 'tien');
      if (rut) goc.append(el('p', { class: 'cp-lk' }, ['🏦 Tháng này có ứng lợi nhuận ' + vnd(rut) + ', không tính vào chi phí.']));
      ({ so: veSo, mau: veMau, lich: veLich })[kieu](x);
    }
    function doi(m) { thang = m; ngayXem = ''; ve(); }
    function moiTruoc(a) { return a.slice().sort(function (x, y) { return x.ngay < y.ngay ? 1 : x.ngay > y.ngay ? -1 : 0; }); }
    function boo(n) { return el('img', { src: '../theme/boo/' + n + '.png', alt: '' }); }
    function trongRong(t) { return el('p', { class: 'cp-m' }, [t]); }
    function theoCap(A) { return A.length ? thanh(gomNhom(A, xem === 'cap' ? capCua : coCua, 'da'), function () { return ''; }, '#0f9d7a', null, '', 'phiếu thu') : trongRong('Tháng này chưa có khoản thu.'); }
    function theoNhom(C) { return !C.length ? trongRong('Tháng này chưa có khoản chi.') : C.some(function (x) { return x.nhom; }) ? thanh(gomNhom(C, function (x) { return x.nhom; }, 'tien'), function () { return ''; }, '#d9730d') : trongRong('Cần dán Apps Script mới để chia khoản chi theo nhóm.'); }
    function nutCap() { return el('div', { class: 'cp-chips', style: 'margin:0' }, [['cap', 'Cấp độ'], ['co', 'Giáo viên']].map(function (t) { var b = el('button', { class: 'cp-chip', type: 'button', 'aria-pressed': String(xem === t[0]) }, [t[1]]); b.onclick = function () { xem = t[0]; ve(); }; return b; })); }
    /* một dòng thu hoặc chi; khoản chi bấm được để sửa */
    function dongThu(x, dau) { return el('div', { class: 'dt-r' }, [nhanNgay(x.ngay), el('span', { class: 't' }, [x.id ? /^Thu khác: /.test(x.nd) ? x.id : PKTen.du(x.id) : 'Chưa ghi tên', el('small', {}, [[tenLop[x.nd] || x.nd, x.nguoi, x.hd ? 'HĐ ' + x.hd : ''].filter(Boolean).join(' · ')])]), el('b', { class: 'thu' }, [(dau || '') + vnd(x.da)])]); }
    function dongChi(x, dau) {
      var k = [nhanNgay(x.ngay), el('span', { class: 't' }, [x.nd || 'Chưa ghi nội dung', el('small', {}, [(function (n) { return [x.nhom, x.nguoi, n.cach >= 0 ? CACH[n.cach] : '', n.hd ? 'có hoá đơn' : '', n.con].filter(Boolean).join(' · '); })(docNote(x.note))])]), el('b', { class: 'chi' }, [(dau || '') + vnd(x.tien)])];
      if (!K || !x.row) return el('div', { class: 'dt-r' }, k);
      var b = el('button', { class: 'dt-r', type: 'button', title: 'Bấm để sửa' }, k); b.onclick = function () { ghiChi(x, b); }; return b;
    }
    function nhanNgay(s) { return el('time', {}, [CHUTHU[thuCua(s)] + ' ' + s.slice(8)]); }
    /* loc = [tên, hàm lấy nhóm]: trên 5 dòng và có từ 2 nhóm thì có ô lọc ở trên danh sách */
    function ds(a, f, rong, loc) {
      var w = el('div', { class: 'dt-ds', tabindex: a.length > 8 ? '0' : null }), G = loc && a.length > 5 ? a.map(loc[1]).map(function (g) { return g || 'Chưa ghi nhóm'; }) : [], ten = G.filter(function (g, i) { return G.indexOf(g) === i; }).sort(function (x, y) { return x.localeCompare(y, 'vi', { numeric: true }); });
      function ve1(g) { w.replaceChildren.apply(w, a.length ? a.filter(function (x, i) { return !g || G[i] === g; }).map(function (x) { return f(x); }) : [trongRong(rong)]); }
      ve1(''); if (ten.length < 2) return w;
      var s = el('select', { class: 'dt-loc', 'aria-label': 'Lọc theo ' + loc[0] }, [el('option', { value: '' }, ['Tất cả ' + loc[0] + ' (' + a.length + ')'])].concat(ten.map(function (g) { return el('option', { value: g }, [g + ' (' + G.filter(function (y) { return y === g; }).length + ')']); })));
      s.onchange = function () { ve1(s.value); w.scrollTop = 0; }; return el('div', {}, [s, w]);
    }

    /* ghi mới hoặc sửa khoản chi: tải danh mục chi một lần (kèm mã), lưu xong thì thay phần khoản chi đang hiện */
    function ghiChi(x, nut) {
      var mo = function () { phieu({ D: C0, goi: K.goi, sau: '', xong: function (j, t, moi) { nhan(j); bao = t; if (moi) { thang = moi.ngay.slice(0, 7); ngayXem = moi.ngay; if (kieu === 'nam') kieu = 'mau'; } tinh(); ve(); } }, x); };
      if (C0) return mo();
      nut.disabled = true;
      K.goi({ type: 'chi' }).then(function (j) { nut.disabled = false; if (!j.ok || !j.fin || !j.nhom) throw j; C0 = j; mo(); }).catch(function (j) {
        nut.disabled = false; bao = ''; ve(); goc.querySelector('.dt-kieu').after(el('p', { class: 'cp-no', role: 'alert' }, [j && j.error === 'missing name' ? 'Cần dán Apps Script mới rồi bấm Triển khai lại để ghi khoản chi ở đây.' : j && (j.error || j.pinError) && !(j instanceof Error) ? j.error || j.pinError : 'Không kết nối được. Thử lại sau ít phút.']));
      });
    }
    function nhan(j) { C0 = j; var tu = j.tu || j.ds.reduce(function (a, x) { return x.ngay && x.ngay < a ? x.ngay : a; }, cuoi).slice(0, 7); D.chi = D.chi.filter(function (x) { return x.ngay.slice(0, 7) < tu; }).concat(j.ds); }

    /* 📒 sổ hai trang */
    function veSo(x) {
      var giay = function (h, nhan, tien, phu) { return el('div', {}, [boo(h), el('div', {}, [el('small', {}, [nhan]), el('b', { class: tien < 0 ? 'am' : null }, [vnd(tien)]), el('small', {}, [phu || '\u00a0'])])]); };
      var trang = function (c, ten, tien, ss, list, phu, bars) { return el('div', { class: c }, [el('div', { class: 'dt-hd' }, [el('h3', {}, [ten]), el('b', {}, [vnd(tien)])]), el('p', { class: 'cp-m' }, [ss]), list, el('h4', {}, [phu]), bars]); };
      goc.append(el('div', { class: 'dt-nt' }, [giay('trophy', 'Lợi nhuận tháng ' + +thang.slice(5), x.lai, x.pt), giay('mail', 'Học phí chưa thu', x.no, x.soNo)]),
        el('div', { class: 'dt-sot' }, [trang('p1', 'Đã thu', x.thu, x.ssThu, ds(x.A, dongThu, 'Tháng này chưa có khoản thu.', xem === 'cap' ? ['cấp độ', capCua] : ['giáo viên', coCua]), 'Theo ' + (xem === 'cap' ? 'cấp độ' : 'giáo viên'), theoCap(x.A)), trang('p2', 'Chi phí', x.chi, x.ssChi, ds(x.tatChi, dongChi, 'Tháng này chưa có khoản chi.', ['nhóm', function (x) { return x.nhom; }]), 'Theo nhóm', theoNhom(x.C))]));
    }
    /* 🎨 ô màu Boo và biểu đồ 12 tháng */
    function veMau(x) {
      var oMau = function (h, nhan, tien, phu, mau) { return el('div', { style: 'background:' + mau }, [boo(h), el('small', {}, [nhan]), el('b', { class: tien < 0 ? 'am' : null }, [vnd(tien)]), el('small', {}, [phu || '\u00a0'])]); };
      goc.append(el('div', { class: 'dt-o' }, [oMau('cheer', 'Đã thu', x.thu, x.ssThu, '#d6f2e6'), oMau('office', 'Chi phí', x.chi, x.ssChi, '#ffe6d1'), oMau('trophy', 'Lợi nhuận', x.lai, x.pt, '#fff1a8'), oMau('mail', 'Học phí chưa thu', x.no, x.soNo, '#ffd9e2')]), bieuDo(),
        el('div', { class: 'cp-2 deu' }, [el('div', { class: 'cp-c' }, [el('div', { class: 'cp-hd' }, [el('h3', {}, ['Tiền thu theo ' + (xem === 'cap' ? 'cấp độ' : 'giáo viên')]), nutCap()]), theoCap(x.A)]), el('div', { class: 'cp-c' }, [el('div', { class: 'cp-hd' }, [el('h3', {}, ['Tiền chi theo nhóm'])]), theoNhom(x.C)]),
          el('div', { class: 'cp-c' }, [el('h3', {}, ['Khoản thu (' + x.A.length + ')']), ds(x.A, dongThu, 'Tháng này chưa có khoản thu.', xem === 'cap' ? ['cấp độ', capCua] : ['giáo viên', coCua])]), el('div', { class: 'cp-c' }, [el('h3', {}, ['Khoản chi (' + x.tatChi.length + ')']), ds(x.tatChi, dongChi, 'Tháng này chưa có khoản chi.', ['nhóm', function (x) { return x.nhom; }])])]));
    }
    /* 📅 lịch thu chi; bấm một ngày để xem từng khoản */
    function veLich(x) {
      var n = new Date(+thang.slice(0, 4), +thang.slice(5), 0).getDate(), dem = (thuCua(thang + '-01') + 6) % 7, co = x.A.concat(x.tatChi), w = el('div', { class: 'dt-w' }, CHUTHU.slice(1).concat('CN').map(function (t) { return el('em', {}, [t]); }));
      if (!ngayXem || ngayXem.slice(0, 7) !== thang) ngayXem = co.length ? moiTruoc(co)[0].ngay : thang === cuoi ? homNay : thang + '-01';
      while (dem--) w.append(el('span'));
      for (var i = 1; i <= n; i++) (function (d) {
        var a = tong(x.A.filter(function (y) { return y.ngay === d; }), 'da'), c = tong(x.C.filter(function (y) { return y.ngay === d; }), 'tien');
        var b = el('button', { type: 'button', class: 'dt-ng' + (a || c ? '' : ' tr'), 'aria-pressed': String(d === ngayXem), 'aria-label': 'Ngày ' + +d.slice(8) + ': thu ' + vnd(a) + ', chi ' + vnd(c) }, [el('span', {}, [+d.slice(8)]), a ? el('b', { class: 'thu' }, ['+' + trieu(a)]) : null, c ? el('b', { class: 'chi' }, ['−' + trieu(c)]) : null]);
        b.onclick = function () { ngayXem = d; ve(); goc.querySelector('.dt-ng[aria-pressed=true]').focus(); }; w.append(b);
      })(thang + '-' + p2(i));
      var A = x.A.filter(function (y) { return y.ngay === ngayXem; }), C = x.tatChi.filter(function (y) { return y.ngay === ngayXem; });
      goc.append(el('div', { class: 'cp-k' }, [o('Đã thu', x.thu, x.ssThu), o('Chi phí', x.chi, x.ssChi), o('Lợi nhuận', x.lai, x.pt, 'to'), o('Học phí chưa thu', x.no, x.soNo)]),
        el('div', { class: 'dt-lh' }, [el('div', { class: 'cp-c dt-cal' }, [w, el('p', { class: 'cp-m' }, ['Số trên lịch tính bằng triệu đồng. Bấm một ngày để xem từng khoản.'])]),
          el('div', {}, [el('div', { class: 'cp-c' }, [el('h3', {}, [(thuCua(ngayXem) ? 'Thứ ' + ['', 'hai', 'ba', 'tư', 'năm', 'sáu', 'bảy'][thuCua(ngayXem)] : 'Chủ nhật') + ', ' + dmy(ngayXem).slice(0, 5)]), el('div', { class: 'dt-ds kn' }, A.length + C.length ? A.map(function (y) { return dongThu(y, '+'); }).concat(C.map(function (y) { return dongChi(y, '−'); })) : [trongRong('Ngày này không có khoản nào.')])]), el('div', { class: 'cp-c' }, [el('h3', {}, ['Tiền chi theo nhóm']), theoNhom(x.C)])])]));
    }
    function trieu(n) { return (n / 1e6).toLocaleString('vi-VN', { maximumFractionDigits: Math.abs(n) < 1e6 ? 2 : 1 }); }

    /* ⚖️ so sánh hai năm liền nhau */
    function nutNam() {
      var a = el('button', { type: 'button', 'aria-label': 'Năm trước' }, ['‹']), b = el('button', { type: 'button', 'aria-label': 'Năm sau' }, ['›']);
      a.disabled = nam - 1 <= NAM[0]; b.disabled = nam >= NAM[NAM.length - 1]; a.onclick = function () { nam--; ve(); }; b.onclick = function () { nam++; ve(); };
      return el('div', { class: 'cp-th' }, [a, el('b', { 'aria-live': 'polite' }, [(nam - 1) + ' và ' + nam]), b]);
    }
    function veNam() {
      var cu = nam - 1, DO = { thu: ['Đã thu', '#8fd0bd', '#0b7a5e'], chi: ['Chi phí', '#f2b98c', '#c05f08'], lai: ['Lợi nhuận', '#aebbe8', '#33479C'] }, R = [], i;
      for (i = 1; i <= 12; i++) R.push({ t: i, a: so1(cu + '-' + p2(i)), b: so1(nam + '-' + p2(i)) });
      var co = function (x) { return x.thu > 0 && x.chi > 0; };
      /* chỉ cộng tháng đã trọn và cả hai năm đều có đủ thu lẫn chi, để hai tổng so được với nhau */
      var du = R.filter(function (r) { return co(r.a) && co(r.b) && r.b.m < cuoi; }), ts = du.map(function (r) { return r.t; }), lien = ts.length > 1 && ts[ts.length - 1] - ts[0] === ts.length - 1, ky = !ts.length ? '' : lien ? 'tháng ' + ts[0] + ' đến tháng ' + ts[ts.length - 1] : 'tháng ' + ts.join(', ');
      var cong = function (n, k) { return du.reduce(function (s, r) { return s + r[n][k]; }, 0); };
      goc.append(du.length ? el('p', { class: 'dt-ky' }, ['Tổng dưới đây tính ' + ky + ', là các tháng đã trọn và có đủ thu, chi ở cả hai năm.']) : el('p', { class: 'dt-ky' }, ['Chưa có tháng trọn nào đủ thu, chi ở cả hai năm để so tổng. Biểu đồ và bảng vẫn hiện từng tháng.']));
      if (du.length) goc.append(el('div', { class: 'dt-ss' }, ['thu', 'chi', 'lai'].map(function (k) {
        var a = cong('a', k), b = cong('b', k), c = el('button', { type: 'button', 'aria-pressed': String(do_ === k) }, [el('small', {}, [DO[k][0] + ' năm ' + nam]), el('b', { class: b < 0 ? 'am' : null }, [vnd(b)]), el('em', {}, [so(b, a, 'năm ' + cu)]), el('small', {}, ['Năm ' + cu + ': ' + vnd(a)])]);
        c.onclick = function () { do_ = k; ve(); goc.querySelector('.dt-ss [aria-pressed=true]').focus(); }; return c;
      })));
      var chip = Object.keys(DO).map(function (k) { var b = el('button', { class: 'cp-chip', type: 'button', 'aria-pressed': String(do_ === k) }, [DO[k][0]]); b.onclick = function () { do_ = k; ve(); }; return b; });
      goc.append(el('div', { class: 'cp-c', style: '--c0:' + DO[do_][1] + ';--c1:' + DO[do_][2] }, [el('div', { class: 'cp-hd' }, [el('h3', {}, [DO[do_][0] + ' từng tháng']), el('div', { class: 'cp-lg dt-lg' }, [el('span', {}, ['Năm ' + cu]), el('span', {}, ['Năm ' + nam])]), el('div', { class: 'cp-chips', style: 'margin:0' }, chip)]), cotNam(R, do_, cu),
        nam === +cuoi.slice(0, 4) ? el('p', { class: 'cp-m' }, ['Tháng ' + +cuoi.slice(5) + ' đang chạy, số của năm ' + nam + ' chưa đủ tháng.']) : null]));
      var o1 = function (x, k) { return x.m > cuoi || !(x.thu || x.chi) ? '' : Math.round(x[k]).toLocaleString('vi-VN'); };
      goc.append(el('div', { class: 'cp-c' }, [el('h3', {}, ['Bảng ' + DO[do_][0].toLowerCase() + ', tính bằng đồng']), el('div', { class: 'cp-sc dt-bn' }, [tb(['Tháng', { n: cu }, { n: nam }, { n: 'Tăng, giảm' }], R.map(function (r) {
        var a = o1(r.a, do_), b = o1(r.b, do_), d = r.b[do_] - r.a[do_]; return ['T' + r.t, { n: a || '–' }, { n: b || '–' }, { n: a && b && r.b.m < cuoi ? (d > 0 ? '+' : d < 0 ? '−' : '') + Math.abs(d).toLocaleString('vi-VN') : '–' }];
      }).concat(du.length ? [[{ n: 'Tổng' }, { n: cong('a', do_).toLocaleString('vi-VN') }, { n: cong('b', do_).toLocaleString('vi-VN') }, { n: (function (d) { return (d > 0 ? '+' : d < 0 ? '−' : '') + Math.abs(d).toLocaleString('vi-VN'); })(cong('b', do_) - cong('a', do_)) }]] : []))]), du.length ? el('p', { class: 'cp-m' }, ['Dòng tổng chỉ cộng ' + ky + '.']) : null]));
    }
    /* cột đôi 12 tháng, chịu được số âm (lợi nhuận) */
    function cotNam(R, k, cu) {
      var v = []; R.forEach(function (r) { v.push(r.a[k], r.b[k]); }); var hi = Math.max.apply(null, v.concat(1)), lo = Math.min.apply(null, v.concat(0)), b = vach(hi - lo), tren = Math.ceil(hi / b) * b, duoi = Math.floor(lo / b) * b, cao = tren - duoi, y = function (n) { return 100 * (n - duoi) / cao; };
      var bd = el('div', { class: 'cp-bd dt-bd' }), tip = null, tat = function () { if (tip) tip.remove(); tip = null; };
      for (var n = duoi; n <= tren + 1; n += b) bd.append(el('div', { class: 'cp-gr' + (n ? '' : ' o0'), style: 'bottom:' + y(n) + '%' }, [el('span', {}, [n ? gon(n) : '0'])]));
      R.forEach(function (r, i) {
        var cot = function (x) { return el('i', { style: 'height:' + 100 * Math.abs(x) / cao + '%;bottom:' + y(Math.min(0, x)) + '%', class: x < 0 ? 'am' : null }); };
        var c = el('button', { class: 'cp-cot', type: 'button', 'aria-label': 'Tháng ' + r.t + ': năm ' + cu + ' ' + vnd(r.a[k]) + ', năm ' + (cu + 1) + ' ' + vnd(r.b[k]) }, [cot(r.a[k]), cot(r.b[k]), el('span', { 'aria-hidden': 'true' }, ['T' + r.t])]);
        var bat = function () { tat(); tip = el('div', { class: 'cp-tip', 'aria-hidden': 'true', style: (i < 6 ? 'left:' + 100 * i / 12 : 'right:' + 100 * (11 - i) / 12) + '%' }, [el('b', {}, ['Tháng ' + r.t]), el('div', {}, [el('span', { class: 'cp-ta' }, ['Năm ' + cu]), el('span', {}, [vnd(r.a[k])])]), el('div', {}, [el('span', { class: 'cp-tc' }, ['Năm ' + (cu + 1)]), el('span', {}, [vnd(r.b[k])])])]); bd.append(tip); };
        c.onmouseenter = bat; c.onfocus = bat; c.onclick = bat; c.onmouseleave = tat; c.onblur = tat; bd.append(c);
      });
      return el('div', {}, [bd, el('div', { class: 'cp-x' })]);
    }
    function vach(max) { var b10 = Math.pow(10, Math.floor(Math.log(max / 4) / Math.LN10)); return [1, 2, 2.5, 5, 10].map(function (k) { return k * b10; }).filter(function (k) { return k * 4 >= max; })[0]; }
    function bieuDo() {
      var max = Math.max.apply(null, S.map(function (x) { return Math.max(x.thu, x.chi); }).concat([1])), buoc = vach(max), dinh = Math.ceil(max / buoc) * buoc;
      var nut = el('button', { class: 'cp-chip', type: 'button', 'aria-pressed': String(bang) }, ['Xem dạng bảng']); nut.onclick = function () { bang = !bang; ve(); };
      var hd = el('div', { class: 'cp-hd' }, [el('h3', {}, ['12 tháng gần nhất']), el('div', { class: 'cp-lg' }, [el('span', {}, ['Đã thu']), el('span', {}, ['Chi phí'])]), nut]);
      if (bang) return el('div', { class: 'cp-c' }, [hd, el('div', { class: 'cp-sc' }, [tb(['Tháng', { n: 'Đã thu' }, { n: 'Chi phí' }, { n: 'Lợi nhuận' }], S.slice().reverse().map(function (x) { return [ml(x.m), { n: vnd(x.thu) }, { n: vnd(x.chi) }, { n: vnd(x.thu - x.chi) }]; }))])]);
      var bd = el('div', { class: 'cp-bd' }), tip = null, tat = function () { if (tip) tip.remove(); tip = null; };
      for (var v = 0; v <= dinh + 1; v += buoc) bd.append(el('div', { class: 'cp-gr', style: 'bottom:' + 100 * v / dinh + '%' }, [el('span', {}, [v ? gon(v) : '0'])]));
      S.forEach(function (x, k) {
        var b = el('button', { class: 'cp-cot', type: 'button', 'aria-pressed': String(x.m === thang), 'aria-label': 'Tháng ' + ml(x.m) + ': đã thu ' + vnd(x.thu) + ', chi phí ' + vnd(x.chi) + ', lợi nhuận ' + vnd(x.thu - x.chi) }, [el('i', { style: 'height:' + 100 * x.thu / dinh + '%' }), el('i', { style: 'height:' + 100 * x.chi / dinh + '%' }), el('span', { 'aria-hidden': 'true' }, ['T' + +x.m.slice(5)])]);
        var bat = function () { tat(); tip = el('div', { class: 'cp-tip', 'aria-hidden': 'true', style: (k < 6 ? 'left:' + 100 * k / 12 : 'right:' + 100 * (11 - k) / 12) + '%' }, [el('b', {}, ['Tháng ' + ml(x.m)]), el('div', {}, [el('span', { class: 'cp-ta' }, ['Đã thu']), el('span', {}, [vnd(x.thu)])]), el('div', {}, [el('span', { class: 'cp-tc' }, ['Chi phí']), el('span', {}, [vnd(x.chi)])]), el('div', {}, [el('span', {}, ['Lợi nhuận']), el('span', {}, [vnd(x.thu - x.chi)])])]); bd.append(tip); };
        b.onmouseenter = bat; b.onfocus = bat; b.onmouseleave = tat; b.onblur = tat; b.onclick = function () { doi(x.m); }; bd.append(b);
      });
      return el('div', { class: 'cp-c' }, [hd, bd, el('div', { class: 'cp-x' }), el('p', { class: 'cp-m' }, ['Bấm một cột để xem tháng đó.'])]);
    }
    function tb(h, rows) { var c = function (t) { return function (x) { return x && x.n != null ? el(t, { class: 'n' }, [x.n]) : el(t, {}, [x]); }; }; return el('table', { class: 'cp-t' }, [el('thead', {}, [el('tr', {}, h.map(c('th')))]), el('tbody', {}, rows.map(function (r) { return el('tr', {}, r.map(c('td'))); }))]); }
  }
  /* 📄 file phụ: nhờ Apps Script chép khoản thu, khoản chi sang; chạy ngầm, lỗi thì thôi (mục Thu - Chi của Dashboard mới hiện kết quả) */
  function phu(EP, u, p, force) { return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'phu', gv: u, pw: p, force: force ? 1 : 0 }) }).then(function (r) { return r.json(); }).catch(function () { return { ok: false, error: 'Không kết nối được.' }; }); }
  window.PKChi = { mount: mount, doanhThu: doanhThu, phu: phu };
})();
