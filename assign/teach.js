/* Peekaboo – chế độ giáo viên cho web luyện thi (Cambridge, IELTS) + chuông thông báo.
   PKTeach.page(): assign.js gọi trên trang luyện thi khi tab được mở từ web giáo viên (giaovien/), văn phòng (office/),
     Dashboard (tong/), hoặc đã mở khoá 🔑. Hiện thanh "Chế độ giáo viên": giao bài cho cả lớp hoặc từng bé, có hạn nộp.
   PKTeach.assign({ lop }): hộp Giao bài Cambridge ngay trên trang quản lý, chọn sẵn lớp; PKTeach.nutCam(c, trước) là nút mở hộp đó.
   PKTeach.bell(): chuông góc phải trên; ba trang quản lý gọi sau khi đăng nhập.
   Dữ liệu: Apps Script (assign/apps-script.gs) type 'assign' và 'alerts'; kết quả luyện thi ở file Sheet riêng. */
(function () {
  if (window.PKTeach) return;
  var EP = window.PKA_ENDPOINT || 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec';
  var SITE = 'https://anhngupeekaboo.github.io/peekabooworksheets/', ROOT = new URL('../', document.currentScript.src).href;
  var TEACHERS = ['Ms. Trang', 'Ms. Phương Anh', 'Ms. Trâm', 'Ms. Lan', 'Ms. Nguyệt', 'Ms. Phương', 'Ms. Giang'];   /* thứ tự giống assign/assign.js */
  /* tài khoản quản lý; tài khoản riêng của từng người ở Văn phòng có mã 'VP:…', tên lấy ở Apps Script ?tk=1 */
  function vpRieng(u) { return /^VP:/.test(u); }
  var OFFICE = ['Văn phòng', 'Tổng'], SS = sessionStorage, LS = localStorage;
  function get(st, k) { try { return JSON.parse(st.getItem(k)); } catch (e) { return null; } }
  function put(st, k, v) { try { st.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function el(t, a, kids) { var e = document.createElement(t); for (var k in a || {}) if (k === 'on') e.onclick = a[k]; else e.setAttribute(k, a[k]); [].concat(kids || []).forEach(function (c) { e.append(c); }); return e; }
  /* tài khoản đang đăng nhập trong tab này */
  function staff() {
    var o = get(SS, 'pk-office'); if (o && o.u) return { gv: o.u, pw: o.p, all: true, ten: o.ten };
    var t = get(SS, 'pk-portal'); return t && t[0] ? { gv: t[0], pw: t[1], all: OFFICE.indexOf(t[0]) >= 0 } : null;
  }
  function post(b) {
    var s = staff() || {}; if (!b.gv) { b.gv = s.gv; b.pw = s.pw; }
    return fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(b) }).then(function (r) { return r.json(); });
  }
  function enc(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function dm(t) { var d = new Date(t); return d.getDate() + '/' + (d.getMonth() + 1); }
  function copy(t, b) {
    var old = b.textContent, ok = function () { b.textContent = '✓ Đã copy'; setTimeout(function () { b.textContent = old; }, 1800); };
    var alt = function () { var a = el('textarea', { style: 'position:fixed;opacity:0' }); a.value = t; (b.closest('.pkt-box') || document.body).append(a); a.select(); try { document.execCommand('copy'); ok(); } catch (e) {} a.remove(); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(ok, alt); else alt();
  }

  /* lời cô soạn (27/12/2026): câu + link thư mục hướng dẫn, dùng cho mọi tin nhắn giao bài */
  var HD = 'Ba mẹ mở cho con xem từng bước: làm bài, chụp hình, copy hashtag, đăng bài và nuôi Boo nhận quà:\nhttps://drive.google.com/drive/folders/1Zp5QnrAf9i-4W8o9ZsC621qrhAvR2ipb';
  /* tin nhắn giao bài cả Day (Office, Dashboard, nút Giao bài trên trang Day).
     t: "Day 1 – 2 · Numbers", "B1 · Day 7 · Speaking", "DAY 1-2: Numbers"; bai: ["Exercise 1 – Flashcards", …] */
  function tin(t, link, bai) {
    var m = String(t).trim().match(/^(?:(.+?)\s*[·:]\s*)?day\s*(\d+)(?:\s*[–-]\s*(\d+))?\s*[·:]?\s*(.*)$/i), so = m ? m[2] + (m[3] ? '-' + m[3] : '') : '';
    return '[' + (m ? (m[1] ? m[1] + ' · ' : '') + 'DAY ' + so + (m[4] ? ': ' + m[4] : '') : t) + ']\n\n' +
      'Peekaboo gửi các con bài tập' + (so ? ' Day ' + so : '') + ', các con truy cập đường link và làm theo hướng dẫn nhé.\n\n' +
      'I. WORKSHEETS\nLink: ' + link + '\n' +
      bai.map(function (x, i) { var k = String(x).match(/^(?:exercise|bài)\s*(\d+)\s*[–:.·-]\s*(.+)$/i); return k ? k[1] + '. ' + k[2] : i + 1 + '. ' + x; }).join('\n') +
      '\n\nII. HƯỚNG DẪN LÀM BÀI ONLINE\n' + HD;
  }
  var IELTS = /\/ielts[a-z0-9-]*\//.test(location.pathname);
  var css = '.pkt-bg{position:fixed;inset:0;z-index:2147483100;background:rgba(30,30,50,.45);display:flex;align-items:center;justify-content:center;padding:12px}' +
    '.pkt-box{background:#fff;color:#22264A;border-radius:22px;width:100%;max-width:560px;max-height:calc(100vh - 24px);max-height:calc(100dvh - 24px);overflow:auto;padding:18px;font:600 16px/1.45 "Nunito",system-ui,sans-serif;box-shadow:0 20px 50px #0005}.pkt-box *,.pkt-pan *,.pkt-top *{box-sizing:border-box}' +
    '.pkt-box h3{font:800 23px/1.2 "Baloo 2","Nunito",sans-serif;color:#32469D;margin:0 0 4px}.pkt-box label,.pkt-box .lb{display:block;font-weight:800;margin:13px 0 5px}' +
    '.pkt-box select,.pkt-box input{width:100%;font:inherit;padding:10px 12px;border:2px solid #cfd8f5;border-radius:12px;background:#fff;color:inherit}.pkt-box select:focus,.pkt-box input:focus{outline:3px solid #ffd204;border-color:#32469D}' +
    '.pkt-ch{display:flex;flex-wrap:wrap;gap:7px;max-height:176px;overflow:auto;padding:2px}.pkt-ch button{font:800 15px/1.15 "Nunito",sans-serif;border:2px solid #cfd8f5;background:#fff;color:#22264A;border-radius:12px;padding:9px 12px;cursor:pointer;min-height:42px}.pkt-ch button[aria-pressed=true]{background:#32469D;border-color:#32469D;color:#fff}' +
    '.pkt-row{display:flex;flex-wrap:wrap;gap:8px;margin-top:15px}.pkt-b{font:800 16px/1 "Nunito",sans-serif;border:0;border-radius:13px;padding:13px 18px;cursor:pointer;background:#32469D;color:#fff}.pkt-b.y{background:#FFD204;color:#22264A}.pkt-b.g{background:#eef1fb;color:#22264A}.pkt-b:disabled{opacity:.55}' +
    '.pkt-muon:empty{display:none}.pkt-err{color:#c2185b;font-weight:800;margin-top:9px}.pkt-err:empty{display:none}.pkt-ok{color:#1f7a45;font-weight:800;margin-top:9px}.pkt-msg{white-space:pre-wrap;word-break:break-word;background:#fffbe8;border:2px dashed #ffd36b;border-radius:12px;padding:10px 12px;font-size:14.5px;margin-top:8px;max-height:220px;overflow:auto}' +
    '.pkt-top{display:flex;align-items:center;gap:8px;background:#22264A;color:#fff;font:800 14px/1.2 "Nunito",system-ui,sans-serif;padding:7px max(2vw,10px)}.pkt-top span{flex:1;min-width:0}.pkt-top button{font:800 14px/1 "Nunito",sans-serif;border:0;border-radius:99px;padding:9px 14px;cursor:pointer;background:#FFD204;color:#22264A;white-space:nowrap}.pkt-top button.l{background:none;color:#cfd8f5;padding:9px 4px;text-decoration:underline}' +
    '.pkt-bell{position:relative;flex:none;width:42px;height:42px;border-radius:50%;border:2px solid #FFD204;background:#fff;font-size:20px;line-height:1;cursor:pointer;display:inline-grid;place-items:center;padding:0}.pkt-bell.fx{position:fixed;top:10px;right:12px;z-index:60;box-shadow:0 3px 10px #0002}' +
    '.pkt-bell b{position:absolute;top:-6px;right:-7px;min-width:21px;height:21px;border-radius:99px;background:#C8102E;color:#fff;font:800 12.5px/21px "Nunito",sans-serif;padding:0 5px;text-align:center}.pkt-bell b:empty{display:none}' +
    '.pkt-pan{position:fixed;top:60px;right:10px;z-index:2147483000;width:min(410px,calc(100vw - 20px));max-height:calc(100vh - 80px);max-height:calc(100dvh - 80px);overflow:auto;background:#fff;color:#22264A;border-radius:20px;box-shadow:0 16px 44px #0004;padding:14px;font:600 15px/1.4 "Nunito",system-ui,sans-serif}' +
    '.pkt-pan h3{font:800 20px/1.2 "Baloo 2","Nunito",sans-serif;color:#32469D;margin:0 0 6px}.pkt-pan h4{font:800 15px/1.2 "Nunito",sans-serif;margin:14px 0 6px;color:#32469D}.pkt-n{border:2px solid #e3e8f7;border-radius:14px;padding:10px 12px;margin:0 0 8px}.pkt-n.late{border-color:#f0a5b0;background:#fff5f6}.pkt-n.all{border-color:#9ad8ad;background:#f3fbf5}' +
    '.pkt-n strong{display:block;font-size:16px}.pkt-n small{display:block;color:#5c6385;font-size:13.5px}.pkt-n p{margin:5px 0 0}.pkt-n .m{color:#C8102E;font-weight:800}.pkt-n .d{color:#1f7a45;font-weight:800}.pkt-n button{font:800 13.5px/1 "Nunito",sans-serif;border:0;border-radius:99px;background:#F5931E;color:#fff;padding:9px 13px;margin-top:8px;cursor:pointer}.pkt-em{color:#5c6385;margin:4px 0}.pkt-pan a{color:#32469D;font-weight:800}' +
    '.pkt-loc{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;margin:10px 0 4px}.pkt-loc label{font-weight:800;font-size:14px}.pkt-loc label:last-child{grid-column:1/-1}.pkt-loc :is(input,select){display:block;box-sizing:border-box;width:100%;height:44px;margin-top:3px;padding:0 10px;font:700 16px "Nunito",sans-serif;color:#22264A;background:#fff;border:2px solid #A9B3DC;border-radius:12px}' +
    '.pkt-tab{display:flex;gap:6px;margin:8px 0 0}.pkt-tab button{font:800 14.5px/1 "Nunito",sans-serif;border:0;border-radius:99px;min-height:40px;padding:10px 15px;background:#E6EBFB;color:#22264A;cursor:pointer}.pkt-tab button[aria-pressed=true]{background:#32469D;color:#fff}' +
    '.pkt-so{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:10px 0}.pkt-so>*{border:0;border-radius:16px;padding:11px 4px;text-align:center;font:600 13.5px/1.25 "Nunito",sans-serif;color:#22264A}.pkt-so b{display:block;font:800 30px/1.05 "Baloo 2","Nunito",sans-serif}.pkt-so .s1{background:#FFF1B8}.pkt-so .s2{background:#DDE6FF}.pkt-so .s3{background:#FFE0E4}.pkt-so button{cursor:pointer}' +
    '.pkt-l{border:2px solid #e3e8f7;border-radius:14px;margin:0 0 8px}.pkt-l.new{border-color:#F5B800}.pkt-l summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:7px;padding:11px 12px;font-weight:800}.pkt-l summary::-webkit-details-marker{display:none}.pkt-l summary::after{content:"▶";color:#32469D;font-size:13px;transition:transform .15s}.pkt-l[open] summary::after{transform:rotate(90deg)}.pkt-l summary span{flex:1;min-width:0;overflow-wrap:anywhere}.pkt-l small{display:block;font-size:13.5px;font-weight:600;color:#5c6385}.pkt-l summary i{font-style:normal;font-size:14px;border-radius:99px;padding:4px 9px;background:#FFF1B8;white-space:nowrap}.pkt-l summary i.v{background:#DDE6FF}.pkt-l summary i.k{background:#FFE0E4}' +
    '.pkt-l table{width:calc(100% - 24px);margin:0 12px 10px;border-collapse:collapse;font-size:14.5px}.pkt-l td{padding:6px 4px;border:0;border-top:1px solid #e3e8f7;text-align:left;overflow-wrap:anywhere}.pkt-l td:first-child{max-width:110px}.pkt-l td:last-child{text-align:right;color:#5c6385;white-space:nowrap}.pkt-l b.x{color:#1f7a45}.pkt-l b.o{color:#B45309}.pkt-l .m{color:#C8102E;font-weight:800;font-size:14.5px;margin:0 16px 11px}' +
    '.pkt-n.gy p,.pkt-n.gy summary{overflow-wrap:anywhere}.pkt-n .nd,.pkt-n.gy p{white-space:pre-line}.pkt-n .tag{display:inline-block;background:#E3F5E8;color:#14532D;font-weight:800;font-size:13.5px;border-radius:99px;padding:4px 11px;margin-top:6px}.pkt-n summary{cursor:pointer;color:#32469D;font-weight:800;font-size:14px;margin-top:7px;padding:4px 0}.pkt-n button.lk{background:#E6EBFB;color:#22264A;min-height:40px;padding:10px 15px;font-size:14.5px}.pkt-n button.ok,.pkt-n button.go{background:#32469D;color:#fff;min-height:40px;padding:10px 15px;font-size:14.5px}.pkt-n button:disabled{opacity:.6}.pkt-n .pkt-row{margin-top:0}' +
    '.pkt-gy{background:#EDF0FC;border-radius:13px;padding:12px;margin-top:9px;display:grid;gap:9px}.pkt-gy[hidden]{display:none}.pkt-gy label{display:block;font-size:14px;color:#4A4F75}.pkt-gy label.h{display:grid;grid-template-columns:76px minmax(0,1fr);align-items:center;gap:8px}.pkt-gy select,.pkt-gy textarea{display:block;width:100%;font:700 16px/1.35 "Nunito",sans-serif;color:#22264A;background:#fff;border:2px solid #cfd8f5;border-radius:12px;padding:9px 11px}.pkt-gy textarea{font-weight:600;resize:vertical;margin-top:4px}.pkt-gy select:focus,.pkt-gy textarea:focus{outline:3px solid #ffd204;border-color:#32469D}.pkt-n .pkt-gy .go{width:100%;border-radius:12px;min-height:46px;font-size:16px;margin:0}' +
    '.pkt-luoi{display:grid;grid-template-columns:repeat(auto-fill,minmax(62px,1fr));gap:7px;max-height:216px;overflow:auto;padding:2px}.pkt-luoi button{font:800 16px/1 "Nunito",sans-serif;border:2px solid #cfd8f5;background:#fff;color:#22264A;border-radius:12px;min-height:44px;padding:4px 2px;cursor:pointer}.pkt-luoi button.co{border-color:#F5C400;background:#FFF8DC}.pkt-luoi button[aria-pressed=true]{background:#32469D;border-color:#32469D;color:#fff}.pkt-luoi button i,.pkt-de button i{font-style:normal;font-size:12.5px;margin-left:4px;border-radius:99px;padding:2px 5px;background:#E6EBFB;color:#22264A}.pkt-luoi button i.c,.pkt-de button i.c{background:#DDF3E3;color:#14532D}.pkt-goi{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:9px;font-size:14px;color:#4A4F75}.pkt-goi .pkt-b{font-size:14.5px;padding:11px 14px}.pkt-de{background:#F3F5FD;border-radius:14px;padding:11px 12px;margin-top:11px}.pkt-de>b{display:block;margin-bottom:7px}.pkt-box .pkt-tab{margin-top:12px}' +
    '.pkt-nhac{background:#FFF8DC;border:2px solid #F5C400;border-radius:14px;padding:10px 12px;margin-top:10px;font:600 15px/1.4 "Nunito",system-ui,sans-serif;color:#22264A;text-align:left}.pkt-nhac.ok{background:#F0FAF3;border-color:#9ad8ad}.pkt-nhac strong{display:block;font-weight:800;font-size:16px}.pkt-tb{font-weight:800;color:#32469D;margin-bottom:3px}.pkt-nh{font-weight:800;font-size:14px;margin:8px 0 5px}.pkt-kqs{display:flex;flex-wrap:wrap;gap:6px;max-height:150px;overflow:auto}.pkt-kq{display:inline-flex;align-items:baseline;gap:5px;border-radius:99px;padding:4px 11px;font-size:14.5px;background:#E6EBFB}.pkt-kq.t{background:#FFDDE2;color:#8E1030}.pkt-kq.c{background:#DDF3E3;color:#14532D}.pkt-kq small{font-size:12.5px;opacity:.8}.pkt-ch0{font:600 14px/1.4 "Nunito",system-ui,sans-serif;color:#4A4F75;margin-top:7px;text-align:left}.pkt-ch button i{font-style:normal;margin-left:6px;border-radius:99px;padding:2px 7px;font-size:13px;background:#E6EBFB;color:#22264A}.pkt-ch button i.t{background:#FFDDE2;color:#8E1030}.pkt-ch button i.c{background:#DDF3E3;color:#14532D}' +
    '@media(min-width:700px){body.pkt-fx .bar1 .wr{padding-right:70px}}@media(max-width:560px){body.pkt-on .zbar a.home{display:none}}@media print{.pkt-top,.pkt-bell,.pkt-pan,.pkt-bg{display:none!important}}html.pka-snap .pkt-top,html.pka-snap .pkt-pan{display:none!important}';
  css += ':is(.pkt-pan,.pkt-box) button.pkt-xb{font:800 14px/1.2 "Nunito",sans-serif;border:2px solid #32469D;background:#fff;color:#32469D;border-radius:99px;padding:6px 11px;margin:3px 3px 0 0;min-height:36px;cursor:pointer}:is(.pkt-pan,.pkt-box) button.pkt-xb:hover{background:#EEF1FB}';
  css += ':is(.pkt-pan,.pkt-box) .pkt-han .hs{display:flex;flex-wrap:wrap;gap:6px}:is(.pkt-pan,.pkt-box) .pkt-han .hs button{margin:0;background:#fff;color:#22264A;border:2px solid #A9B3DC;min-height:40px;padding:7px 13px;font-size:14.5px}:is(.pkt-pan,.pkt-box) .pkt-han .hs button[aria-pressed=true]{background:#32469D;border-color:#32469D;color:#fff}.pkt-han input{box-sizing:border-box;width:100%;height:44px;padding:0 10px;font:700 16px "Nunito",sans-serif;color:#22264A;background:#fff;border:2px solid #A9B3DC;border-radius:12px}.pkt-han .tin{white-space:pre-wrap;overflow-wrap:anywhere;background:#fff;border-radius:10px;padding:9px 11px;font-size:14px;max-height:170px;overflow:auto}.pkt-tim{margin:0 0 9px}.pkt-tim input{display:block;box-sizing:border-box;width:100%;height:46px;padding:0 12px;font:700 16px "Nunito",sans-serif;color:#22264A;background:#fff;border:2px solid #A9B3DC;border-radius:12px}.pkt-tim input:focus{outline:3px solid #ffd204;border-color:#32469D}.pkt-tim p{margin:6px 0 0;font-size:14px;color:#5c6385}.pkt-box .pkt-hs{max-height:none;margin-top:12px}';
  function addCss() { if (!document.getElementById('pkt-css')) { var s = el('style', { id: 'pkt-css' }); s.textContent = css; document.head.append(s); } }
  function box(kids) {
    var b = el('div', { class: 'pkt-box', role: 'dialog', 'aria-modal': 'true' }, kids), bg = el('div', { class: 'pkt-bg' }, [b]);
    b.close = function () { bg.remove(); document.removeEventListener('keydown', esc); }; function esc(e) { if (e.key === 'Escape') { e.preventDefault(); b.close(); } }
    bg.onclick = function (e) { e.stopPropagation(); if (e.target === bg) b.close(); }; document.addEventListener('keydown', esc); (document.querySelector('dialog.xb[open]') || [].slice.call(document.querySelectorAll('dialog[open]')).pop() || document.body).append(bg); return b;   /* mở từ Trang của bé (office/be.js), bảng của lớp: nằm trong hộp đó để không bị che */
  }

  /* thêm tên từng người ở Văn phòng vào ô chọn; tài khoản dùng chung đã khoá thì bỏ khỏi danh sách */
  function tenVp(s) {
    fetch(EP + '?tk=1').then(function (r) { return r.json(); }).then(function (j) {
      if (!j.ds) return; j.ds.forEach(function (x) { s.append(el('option', { value: x.id }, x.ten)); });
      if (j.chung === false) [].forEach.call(s.options, function (o) { if (o.value === 'Văn phòng') o.remove(); });
    }).catch(function () {});
  }

  /* ---------- đăng nhập ngay trên trang (khi mở bằng 🔑 hoặc hết phiên) ---------- */
  function login(after) {
    var who = el('select', { id: 'pkt-u' }, [el('option', { value: '' }, '– Chọn tên –')].concat(TEACHERS.concat(OFFICE).map(function (t) { return el('option', { value: t }, t); })));
    var pw = el('input', { id: 'pkt-p', type: 'password', autocomplete: 'current-password' }), err = el('div', { class: 'pkt-err', role: 'alert' }), go = el('button', { class: 'pkt-b', type: 'submit' }, 'Đăng nhập');
    var f = el('form', {}, [el('h3', {}, '🔑 Đăng nhập để giao bài'), el('div', {}, 'Dùng tên và mật khẩu của web giáo viên hoặc văn phòng.'), el('label', { for: 'pkt-u' }, 'Tên'), who, el('label', { for: 'pkt-p' }, 'Mật khẩu'), pw, err,
      el('div', { class: 'pkt-row' }, [go, el('button', { class: 'pkt-b g', type: 'button', on: function () { b.close(); } }, 'Đóng')])]);
    var b = box([f]); tenVp(who);
    f.onsubmit = function (e) {
      e.preventDefault(); var u = who.value, p = pw.value.trim(); if (!u || !p) { err.textContent = 'Cô chọn tên và nhập mật khẩu nhé.'; return; }
      go.disabled = true; err.textContent = '';
      post(Object.assign({ type: 'login', gv: u, pw: p }, window.PKGiu && PKGiu.mid ? { mid: PKGiu.mid(), mten: PKGiu.mten() } : {})).then(function (j) {
        go.disabled = false; if (!j.ok) { err.textContent = j.error || 'Sai tên hoặc mật khẩu.'; return; }
        if (OFFICE.indexOf(u) >= 0 || vpRieng(u)) put(SS, 'pk-office', { u: u, p: p, ten: j.tk && j.tk.ten, vp: j.tk && j.tk.vp, nhom: j.tk && j.tk.nhom }); else put(SS, 'pk-portal', [u, p]);
        b.close(); bar(); bell(); after && after();
      }, function () { go.disabled = false; err.textContent = 'Chưa kết nối được. Cô thử lại sau ít phút nhé.'; });
    };
  }

  /* ---------- bài đang mở ---------- */
  function clean(u) { u = new URL(u, location.href); return SITE + u.href.slice(u.href.indexOf(SITE) === 0 ? SITE.length : ROOT.length).replace(/\?[^#]*/, '').replace(/#(?!\/).*$/, '').replace(/index\.html(?=#|$)/, ''); }
  var LV = { starters: 'Starters', movers: 'Movers', flyers: 'Flyers', ket: 'KET', pet: 'PET', fce: 'FCE' };
  function here() {
    var m = location.pathname.match(/\/cambridge\/([a-z-]+)\//), r = decodeURIComponent(location.hash).match(/^#\/t\/([^\/]+)(\/.+)?$/), kids = {}, list = [];
    var tidy = function (s) { return String(s).replace(/[←→⏱]/g, '').replace(/\s+/g, ' ').trim(); };
    if (m && LV[m[1]]) {   /* web Cambridge: luôn mở kho đề, chọn sẵn part hoặc đề đang xem */
      var y = r && (r[2] || '').match(/^\/(p|full)\/(.+)$/); return { kho: { cap: m[1], id: r && r[1], loai: y && y[1], ma: y && y[2] } };
    }
    if (m) return { list: [] };
    var t = tidy((document.title || '').replace(/·?\s*PEEKABOO.*$/i, '')).slice(0, 150), dir = location.pathname.replace(/[^\/]*$/, '');
    [].forEach.call(document.querySelectorAll('a[href]'), function (a) {
      var u; try { u = new URL(a.getAttribute('href'), location.href); } catch (e) { return; }
      var q = u.pathname.replace(/index\.html$/, ''); if (u.origin !== location.origin || q.indexOf(dir) !== 0 || q === dir || !/\/$/.test(q) || kids[q]) return; kids[q] = 1;
      var n = tidy((a.querySelector('b,strong,h2,h3') || a).textContent).slice(0, 70); list.push({ s: n, t: (t + ' · ' + n).slice(0, 190), u: clean(u.origin + q) });
    });
    return list.length ? { name: t, list: list } : { one: { t: t, u: clean(location.href) } };
  }

  /* ---------- 💡 nhắc bài đã làm trước khi giao (Apps Script baiKq_). Chỉ nhắc, cô vẫn giao được bình thường ----------
     PKTeach.nhac(ô, { lop | ot, extra, bai: [{ t, u }] mọi bài cần hỏi, xem: [link đang chọn], be: { 'họ tên|tên tiếng Anh': 1 } bé đang chọn, null = cả lớp, xong(kết quả) }) */
  var BK_MOC = 70, bkNho = {};
  function bkTai(o, us) {
    /* nhớ 2 phút theo từng link, chỉ hỏi máy chủ link chưa biết (mỗi lần tối đa 80 link) */
    var goc = JSON.stringify([o.ot || o.lop, o.extra || []]), key = function (u) { return goc + u; }, now = Date.now();
    var thieu = us.filter(function (u, i) { var h = bkNho[key(u)]; return us.indexOf(u) === i && !(h && now - h.at < 12e4); });
    for (var a = 0; a < thieu.length; a += 80) (function (L) {
      var p = post({ type: 'bai_kq', lop: o.lop, ot: o.ot || undefined, extra: o.extra || [], items: L }).then(function (j) { if (!j.ok || !j.kq) throw new Error(j.error || ''); return j; });
      L.forEach(function (u, i) { var q = p.then(function (j) { return { be: j.be, kq: j.kq[i] || {} }; }), h = bkNho[key(u)] = { at: now, p: q }; q.catch(function () { if (bkNho[key(u)] === h) delete bkNho[key(u)]; }); });
    })(thieu.slice(a, a + 80));
    return Promise.all(us.map(function (u) { return bkNho[key(u)].p; })).then(function (R) { return { ok: true, be: R.length ? R[0].be : [], kq: R.map(function (r) { return r.kq; }) }; });
  }
  function bkBai(t, be, kq) {
    var lam = [], cho = [], chua = [], diem = [], ten = function (b) { return b.k || b.n; };
    be.forEach(function (b) { var r = kq[b.i]; if (r && r[2]) { lam.push({ b: b, r: r }); if (r[1] != null) diem.push(r[1]); } else (r && r[4] ? cho : chua).push(r && r[4] ? ten(b) + ' (giao ' + dm(r[4]) + ')' : ten(b)); });
    var the = function (x) { var r = x.r, p = r[1]; return el('span', { class: 'pkt-kq ' + (p == null ? 'k' : p < BK_MOC ? 't' : 'c') }, [el('b', {}, ten(x.b)), ' ' + (p == null ? 'đã làm' : (r[0] < p ? r[0] + ' → ' : '') + p + '%'), r[3] ? el('small', {}, dm(r[3])) : '']); };
    var nhom = function (l, tua) { if (l.length) c.append(el('div', { class: 'pkt-nh' }, tua + ' (' + l.length + ')'), el('div', { class: 'pkt-kqs' }, l.map(the))); };
    var loc = function (f) { return lam.filter(f).sort(function (a, b) { return a.r[1] - b.r[1]; }); }, mot = be.length === 1, thap = loc(function (x) { return x.r[1] != null && x.r[1] < BK_MOC; });
    var c = el('div', { class: 'pkt-nhac' + (lam.length ? '' : ' ok') });
    if (t) c.append(el('div', { class: 'pkt-tb' }, t));
    if (!lam.length) { c.append(el('div', {}, '✓ ' + (mot ? ten(be[0]) + ' chưa làm bài này.' : 'Chưa bé nào làm bài này.'))); if (cho.length) c.append(el('div', { class: 'pkt-ch0' }, 'Đã giao, chưa làm: ' + cho.join(', '))); return c; }
    c.append(el('strong', {}, '💡 ' + (mot ? ten(be[0]) + ' đã làm bài này' : (lam.length === be.length ? 'Cả ' + be.length + ' bé' : lam.length + '/' + be.length + ' bé') + ' đã làm bài này' + (diem.length ? ', trung bình ' + Math.round(diem.reduce(function (a, b) { return a + b; }, 0) / diem.length) + '%' : ''))));
    nhom(thap, 'Dưới ' + BK_MOC + '%, có thể giao lại');
    nhom(loc(function (x) { return x.r[1] >= BK_MOC; }), 'Từ ' + BK_MOC + '%, nên giao bài khác');
    nhom(loc(function (x) { return x.r[1] == null; }), 'Đã làm, bài không chấm điểm');
    if (cho.length) c.append(el('div', { class: 'pkt-ch0' }, 'Đã giao, chưa làm: ' + cho.join(', ')));
    if (chua.length) c.append(el('div', { class: 'pkt-ch0' }, 'Chưa làm: ' + chua.join(', ')));
    return c;
  }
  function nhac(o, a) {
    addCss(); var lan = o._lan = (o._lan || 0) + 1, con = function () { return o._lan === lan; }, us = (a && a.bai || []).slice(0, 80).map(function (x) { return clean(x.u); }), xem = a && a.xem || [];
    if (!a || !us.length || !(a.lop || a.ot) || !staff()) { o.textContent = ''; return; }
    o.textContent = ''; if (xem.length) o.append(el('div', { class: 'pkt-ch0', role: 'status' }, 'Đang xem bài lớp đã làm…'));
    bkTai(a, us).then(function (j) {
      if (!con()) return; o.textContent = ''; if (a.xong) a.xong(j, us);
      var be = j.be.filter(function (b) { return !a.be || a.be[b.i]; }), hop = [], trong = 0; if (!be.length) return;
      xem.forEach(function (u) { var i = us.indexOf(clean(u)); if (i < 0) return; var co = be.some(function (b) { return (j.kq[i][b.i] || [])[2]; }); if (!co && xem.length > 1) { trong++; return; } hop.push(bkBai(xem.length > 1 ? a.bai[i].s || a.bai[i].t : '', be, j.kq[i])); });
      if (trong) hop.push(el('div', { class: 'pkt-nhac ok' }, '✓ ' + (hop.length ? trong + ' bài còn lại: ' : trong + ' bài đã chọn: ') + (be.length === 1 ? 'bé chưa làm.' : 'chưa bé nào làm.')));
      hop.forEach(function (x) { o.append(x); });
      if (o.querySelector('.pkt-kq')) o.append(el('div', { class: 'pkt-ch0' }, 'Đây chỉ là lời nhắc, cô vẫn giao được bình thường.'));
    }, function () { if (con()) { o.textContent = ''; if (xem.length) o.append(el('div', { class: 'pkt-ch0' }, 'Chưa xem được bài lớp đã làm. Cô vẫn giao được bình thường.')); } });
  }

  /* ---------- 🎓 kho đề Cambridge trong hộp Giao bài ----------
     Danh mục: cambridge/giao.json (tools/search_index.py). p: part luyện riêng [mã, tên, số bài]; f: đề thi thử [mã, tên]; k: kĩ năng của mọi đề [mã, tên, [[mã part, tên]]].
     Chọn nhiều bài ở nhiều part, nhiều đề, nhiều cấp độ; bài đã chọn giữ nguyên khi đổi chỗ khác. */
  var CAP = [['starters', 'Starters'], ['movers', 'Movers'], ['flyers', 'Flyers'], ['ket', 'KET'], ['pet', 'PET'], ['fce', 'FCE']], khoP = null, TOI_DA = 20;
  function khoTai() { return khoP || (khoP = fetch(ROOT + 'cambridge/giao.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(function (e) { khoP = null; throw e; })); }
  function capCua(lop) { var m = String(lop || '').toUpperCase().match(/STARTERS|MOVERS|FLYERS|KET|PET|FCE/); return m ? m[0].toLowerCase() : ''; }
  function tenPart(ma, ten) { return (/^L/.test(ma) ? 'Listening ' : /^RW/.test(ma) ? 'R&W ' : /^W/.test(ma) ? 'Writing ' : 'Reading ') + ten; }
  /* o: ô vẽ; st: { cap, kieu: 'p' | 'f', p: mã part, f: mã đề }; picked: { link: bài }; doi(): vừa chọn hoặc bỏ bài; xem(): vừa sang part, đề khác; bao(chữ): báo lỗi */
  function kho(o, st, picked, doi, xem, bao) {
    var K = null, lam = {}, coLop = false, oC = el('div'), oD = el('div', { 'aria-live': 'polite' });
    var goc = function (id) { return SITE + 'cambridge/' + st.cap + '/#/t/' + id; }, ten = function () { return CAP.filter(function (x) { return x[0] === st.cap; })[0][1]; };
    var nut = function (t, on, fn) { var b = el('button', { type: 'button', 'aria-pressed': String(!!on) }, t); b.onclick = fn; return b; };
    var hang = function (kids, lb) { return el('div', { class: 'pkt-ch', role: 'group', 'aria-label': lb }, kids); };
    var bai = function (it, chu) { var b = nut(chu, picked[it.u], function () { chon([it], !picked[it.u]); }); b.dataset.u = it.u; return b; };
    function mon(p, n) { return { t: ten() + ' · ' + p[1] + ' · PRACTICE ' + n, u: goc(p[0]) + '/p/b' + n }; }
    function monDe(d, k, x) { return x ? { t: ten() + ' · ' + d[1] + ' · ' + tenPart(x[0], x[1]), u: goc(d[0]) + '/p/' + x[0] } : { t: ten() + ' · ' + d[1] + ' · Cả đề ' + k[1], u: goc(d[0]) + '/full/' + k[0] }; }
    /* chọn cả kĩ năng thì bỏ các part lẻ của kĩ năng đó, và ngược lại, để bé không nhận trùng bài */
    function trung(it) {
      var m = it.u.match(/^(.*\/t\/[^\/]+)\/(p|full)\/(.+)$/), c = m && m[1].match(/cambridge\/([a-z]+)\//)[1];
      ((m && K[c].k) || []).forEach(function (k) {
        var P = k[2].map(function (x) { return x[0]; }); if (m[2] === 'full' && m[3] === k[0]) P.forEach(function (x) { delete picked[m[1] + '/p/' + x]; }); else if (m[2] === 'p' && P.indexOf(m[3]) >= 0) delete picked[m[1] + '/full/' + k[0]];
      });
    }
    function chon(L, on) {
      if (on && Object.keys(picked).length + L.filter(function (x) { return !picked[x.u]; }).length > TOI_DA) { bao('Mỗi lần giao tối đa ' + TOI_DA + ' bài.'); return; }
      L.forEach(function (x) { if (on) { trung(x); picked[x.u] = x; } else delete picked[x.u]; }); doi(); dong();
    }
    /* bật tắt nút, số bé đã làm và danh sách đã chọn; không vẽ lại lưới nên không mất chỗ đang cuộn */
    function dong() {
      [].forEach.call(o.querySelectorAll('button[data-u]'), function (b) {
        var u = b.dataset.u, r = lam[u], i = b.querySelector('i'); if (i) i.remove();
        if (/\/t\/[^\/]+$/.test(u)) { b.setAttribute('aria-pressed', String(u === goc(st.f))); b.classList.toggle('co', Object.keys(picked).some(function (x) { return x.indexOf(u + '/') === 0; })); } else b.setAttribute('aria-pressed', String(!!picked[u]));
        if (r && r.n) b.append(el('i', { class: r.n >= r.tong ? 'c' : '', title: r.n + '/' + r.tong + ' bé đã làm' }, '✓' + r.n));
      });
      var de = o.querySelector('button[data-de]'); if (de) de.setAttribute('aria-pressed', String(K[st.cap].k.every(function (k) { return picked[goc(st.f) + '/full/' + k[0]]; })));
      var L = Object.keys(picked); oD.textContent = '';
      if (L.length) oD.append(el('div', { class: 'lb' }, 'Đã chọn ' + L.length + ' bài'), hang(L.map(function (u) { var x = picked[u], b = nut(x.t + ' ✕', true, function () { chon([x], false); }); b.setAttribute('aria-label', 'Bỏ ' + x.t); return b; }), 'Bài đã chọn'));
    }
    /* bài chưa bé nào làm hoặc được giao, gần đầu danh sách nhất */
    function moi() {
      var nut = [].filter.call(o.querySelectorAll('.pkt-luoi button'), function (b) { var r = lam[b.dataset.u]; return r && !r.n && !r.cho && !picked[b.dataset.u]; })[0];
      if (!nut) { bao('Không còn bài nào mà cả lớp chưa làm ở phần này. Cô chọn part hoặc đề khác nhé.'); return; } nut.click(); nut.scrollIntoView({ block: 'nearest' });
    }
    function luoi(L, tua) {
      return [el('div', { class: 'lb' }, tua), el('div', { class: 'pkt-luoi', role: 'group', 'aria-label': tua }, L), el('div', { class: 'pkt-goi' }, [el('button', { type: 'button', class: 'pkt-b g', on: moi }, st.kieu === 'p' ? '✨ Chọn bài chưa bé nào làm' : '✨ Mở đề chưa bé nào làm'), el('span', { class: 'pkt-tt', role: 'status' })])];
    }
    function ve() {
      var D = K[st.cap], x = []; if (!D.f.length) st.kieu = 'p';
      if (!D.p.some(function (p) { return p[0] === st.p; })) st.p = D.p[0][0]; if (!D.f.some(function (d) { return d[0] === st.f; })) st.f = '';
      var sang = function (k, v) { return function () { st[k] = v; bao(''); ve(); xem(); }; };
      x.push(el('div', { class: 'lb' }, 'Cấp độ'), hang(CAP.filter(function (c) { return K[c[0]]; }).map(function (c) { return nut(c[1], c[0] === st.cap, sang('cap', c[0])); }), 'Cấp độ'));
      if (D.f.length) x.push(el('div', { class: 'pkt-tab', role: 'group', 'aria-label': 'Kiểu bài' }, [nut('🧩 Luyện từng part', st.kieu === 'p', sang('kieu', 'p')), nut('🏆 Đề thi thử, full đề', st.kieu === 'f', sang('kieu', 'f'))]));
      if (st.kieu === 'p') {
        var p = D.p.filter(function (y) { return y[0] === st.p; })[0], s = el('select', { 'aria-label': 'Part' }, D.p.map(function (y) { return el('option', { value: y[0] }, y[1]); })), L = [];
        s.value = st.p; s.onchange = function () { sang('p', s.value)(); }; for (var i = 1; i <= p[2]; i++) L.push(bai(mon(p, i), String(i)));
        x.push(el('div', { class: 'lb' }, 'Part'), s); x = x.concat(luoi(L, 'PRACTICE (chọn được nhiều bài)'));
      } else {
        x = x.concat(luoi(D.f.map(function (d) { var b = nut((d[1].match(/\d+/) || [d[1]])[0], d[0] === st.f, sang('f', d[0])); b.dataset.u = goc(d[0]); b.setAttribute('aria-label', d[1]); return b; }), 'Đề thi thử'));
        var de = D.f.filter(function (d) { return d[0] === st.f; })[0];
        if (de) {
          var ca = nut('🏆 Giao full đề', false, function () { chon(D.k.map(function (k) { return monDe(de, k); }), ca.getAttribute('aria-pressed') !== 'true'); }); ca.dataset.de = 1;
          x.push(el('div', { class: 'pkt-de' }, [el('b', {}, de[1]), hang([ca].concat(D.k.map(function (k) { return bai(monDe(de, k), '⏱ Cả ' + k[1]); })), 'Giao cả đề')].concat(D.k.map(function (k) { return el('div', {}, [el('div', { class: 'pkt-nh' }, k[1] + ', chọn từng part'), hang(k[2].map(function (y) { return bai(monDe(de, k, y), y[1]); }), k[1])]); }))));
        } else x.push(el('div', { class: 'pkt-ch0' }, 'Cô bấm số đề để chọn full đề hoặc từng part.'));
      }
      oC.replaceChildren.apply(oC, x); dong();
    }
    o.append(oC, oD); oC.textContent = 'Đang tải danh sách đề…';
    khoTai().then(function (j) { K = j; if (!K[st.cap]) st.cap = 'starters'; var D = K[st.cap], it = null;
      if (st.id && D.f.some(function (d) { return d[0] === st.id; })) { st.kieu = 'f'; st.f = st.id; } else if (st.id) st.p = st.id;
      /* mở từ web Cambridge khi đang ở trong một bài: chọn sẵn bài đó */
      if (st.ma && st.kieu === 'f') D.k.forEach(function (k) { if (st.loai === 'full' && k[0] === st.ma) it = monDe(D.f.filter(function (d) { return d[0] === st.f; })[0], k); else k[2].forEach(function (x) { if (st.loai === 'p' && x[0] === st.ma) it = monDe(D.f.filter(function (d) { return d[0] === st.f; })[0], k, x); }); });
      else if (st.ma) D.p.forEach(function (p) { if (p[0] === st.id && /^b\d+$/.test(st.ma)) it = mon(p, +st.ma.slice(1)); });
      if (it) picked[it.u] = it; ve(); if (it) { var b = oC.querySelector('.pkt-luoi [aria-pressed=true]'); if (b) b.scrollIntoView({ block: 'nearest' }); doi(); } else xem(); }, function () { oC.replaceChildren(el('div', { class: 'pkt-err' }, 'Chưa tải được danh sách đề. Cô đóng hộp này rồi mở lại nhé.')); });
    return {
      cap: function (c) { if (K && K[c] && c !== st.cap && !Object.keys(picked).length) { st.cap = c; ve(); } },
      /* link các nút đang hiện, để hỏi bé nào đã làm */
      links: function () { return [].map.call(oC.querySelectorAll('button[data-u]'), function (b) { return b.dataset.u; }); },
      /* kq: { link: { n: số bé đã làm, tong, cho: số bé đã giao mà chưa làm } }; null = chưa chọn lớp */
      lam: function (kq, chu) { lam = kq || {}; if (!K) return; dong(); var g = oC.querySelector('.pkt-goi'); if (g) { g.style.display = kq || chu ? '' : 'none'; g.firstChild.disabled = !kq; g.lastChild.textContent = chu || '✓2 = 2 bé đã làm bài đó'; } }
    };
  }

  /* ---------- 📤 Giao bài ---------- */
  var classP = null;
  function classes() { return classP || (classP = fetch(EP + '?list=1').then(function (r) { return r.json(); }).then(function (j) { return j.classes || []; }).catch(function (e) { classP = null; throw e; })); }
  /* tu = { lop }: mở từ trang quản lý (Office, Dashboard, Teacher), không cần sang web Cambridge.
     Thêm khi cần (office/bethi.js): be = { ten, k } chọn sẵn bé; ot = mã nhóm ôn thi, cô hỗ trợ giao cho bé lớp khác; kho = { cap, id, loai, ma } mở sẵn cấp độ, part hoặc đúng bài đó. Giao xong thì trang nhận sự kiện 'pkt:giao' */
  function assign(tu) {
    tu = tu && typeof tu.lop === 'string' ? tu : null; var s = staff(); if (!s) return login(function () { assign(tu); }); addCss();
    if (tu) { SS.removeItem('pkt-be'); SS.removeItem('pkt-ot'); }
    var h = tu ? { kho: tu.kho || { cap: capCua(tu.lop) || 'starters' } } : here(), picked = {}, who = {}, kids = [], cls = null, chosen = null;
    if (!h.kho && !h.one && !h.list.length) {
      var x = box([el('h3', {}, '📤 Giao bài'), el('p', {}, 'Cô chọn một part hoặc một đề trước, rồi bấm Giao bài nhé.'), el('div', { class: 'pkt-row' }, [el('button', { class: 'pkt-b', type: 'button', on: function () { x.close(); } }, 'Đã hiểu')])]); return;
    }
    var chip = function (txt, on, fn) { var b = el('button', { type: 'button', 'aria-pressed': String(!!on) }, txt); b.onclick = function () { fn(b); }; return b; };
    var none = false, items = el('div', { class: 'pkt-ch' }), names = el('div', { class: 'pkt-ch' }), c = el('select', { id: 'pkt-c' }, [el('option', { value: '' }, 'Đang tải danh sách lớp…')]);
    var own = el('input', { id: 'pkt-c2', placeholder: 'Tên lớp, ví dụ: IELTS tối T3 – T5', 'aria-label': 'Tên lớp tự nhập', style: 'display:none;margin-top:8px', maxlength: 60 }), more = el('input', { id: 'pkt-m', placeholder: 'Ví dụ: Minh Anh, Gia Bảo', autocomplete: 'off' }), nmBox = el('div', {}, [el('div', { class: 'lb' }, 'Học sinh'), names]), moreLb = el('label', { for: 'pkt-m' }, ''), muon = [], muonO = el('div', { class: 'pkt-muon' });
    var nho = el('div', { 'aria-live': 'polite' }), diem = {}, due = el('input', { id: 'pkt-d', type: 'date' }), err = el('div', { class: 'pkt-err', role: 'alert' }), out = el('div'), go = el('button', { class: 'pkt-b', type: 'button' }, '📤 Giao bài');
    var d = new Date(Date.now() + 3 * 864e5), z = function (n) { return ('0' + n).slice(-2); }; due.value = d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate());
    var khoO = el('div'), KH = null;
    var b = box([el('h3', {}, h.kho ? '🎓 Giao bài Peekaboo Cambridge' : '📤 Giao bài cho học sinh'), el('div', {}, h.kho ? (tu ? (tu.be ? (tu.be.k || tu.be.ten) + ', lớp ' : 'Lớp ') + tu.lop : '') : h.one ? h.one.t : h.name)].concat(h.kho ? [khoO] : h.one ? [] : [el('div', { class: 'lb' }, 'Chọn bài (chọn được nhiều bài)'), items],
      [el('label', { for: 'pkt-c' }, 'Lớp'), c, own, nmBox, muonO, moreLb, more, nho, el('label', { for: 'pkt-d' }, 'Hạn nộp'), due, err,
        el('div', { class: 'pkt-row' }, [go, el('button', { class: 'pkt-b g', type: 'button', on: function () { b.close(); } }, 'Đóng')]), out]));
    (h.list || []).forEach(function (it) { items.append(chip(it.s, false, function (q) { var on = !picked[it.u]; if (on) picked[it.u] = it; else delete picked[it.u]; q.setAttribute('aria-pressed', String(on)); reset(); nhacBai(); })); });
    names.append('Chọn lớp trước nhé.');
    if (h.kho) {
      var q = h.kho, st = { cap: q.cap, kieu: 'p', p: '', f: '', id: q.id, loai: q.loai, ma: q.ma };
      KH = kho(khoO, st, picked, function () { reset(); nhacBai(1); }, function () { veLam(1); }, function (t) { err.textContent = t; if (t) err.scrollIntoView({ block: 'nearest' }); });
    }
    /* 👧 chọn bé từ lớp khác: lớp bổ trợ chỉ gõ trên lịch thì chưa có danh sách, hoặc cô hỗ trợ thêm bé lớp khác.
       Bé đã chọn được nhớ theo lớp trên máy này; gửi đi như tên tự nhập (extra). muon = [{ n, k, lop }] */
    function tenMuon(x) { return x.n && muon.filter(function (y) { return y.n === x.n; }).length < 2 ? x.n : (x.n + ' ' + x.k).trim(); }
    function laMuon(x) { return muon.some(function (y) { return y.n === x.n && y.k === x.k && y.lop === x.lop; }); }
    function nhoMuon() { if (!cls || cls.ot) return; var m = get(LS, 'pkt-muon') || {}; if (muon.length) m[cls.lop] = muon; else delete m[cls.lop]; put(LS, 'pkt-muon', m); }
    function doiMuon(x) { if (laMuon(x)) muon = muon.filter(function (y) { return !(y.n === x.n && y.k === x.k && y.lop === x.lop); }); else muon.push(x); nhoMuon(); reset(); veMuon(); nhacBai(); }
    var muonMo = false, muonLop = '', muonBe = null;
    function veMuon() {
      var y0 = (muonO.querySelector('.ds') || {}).scrollTop; muonO.textContent = ''; if (!cls || cls.ot || free()) return;
      if (muon.length) muonO.append(el('div', { class: 'lb' }, 'Bé chọn từ lớp khác (' + muon.length + ')'), el('div', { class: 'pkt-ch' }, muon.map(function (x) { var b = chip((x.k ? x.k + ' · ' : '') + x.n + ' ✕', true, function () { doiMuon(x); }); b.setAttribute('aria-label', 'Bỏ ' + (x.k || x.n) + ', lớp ' + x.lop); return b; })));
      if (!muonMo) { muonO.append(el('button', { type: 'button', class: 'pkt-b g', style: 'margin-top:10px', on: function () { muonMo = true; veMuon(); } }, '👧 Chọn bé từ lớp khác')); return; }
      var cap = function (t) { return (String(t).toUpperCase().match(/PRE STARTERS|STARTERS|MOVERS|FLYERS|KET|PET/) || [''])[0]; }, A = (c._t || []).filter(function (x) { return x.lop !== cls.lop && cap(x.lop) && !/BỔ TRỢ/i.test(x.lop.normalize('NFC')); }).sort(function (a, b) { return a.lop.localeCompare(b.lop, 'vi', { numeric: true }); });
      var opt = function (x) { return el('option', { value: x.lop }, x.lop + ' · ' + x.gv); }, gan = A.filter(function (x) { return cap(x.lop) === cap(cls.lop); }), xa = A.filter(function (x) { return gan.indexOf(x) < 0; });
      var s2 = el('select', { id: 'pkt-ml' }, [el('option', { value: '' }, '– Bé đang học lớp nào? –')].concat(gan.length ? [el('optgroup', { label: 'Cùng cấp độ' }, gan.map(opt))] : [], xa.length ? [el('optgroup', { label: 'Cấp độ khác' }, xa.map(opt))] : []));
      s2.value = muonLop; s2.onchange = function () { taiMuon(s2.value); };
      muonO.append(el('label', { for: 'pkt-ml' }, 'Chọn bé từ lớp khác'), s2);
      if (muonLop) muonO.append(el('div', { class: 'pkt-ch ds', style: 'margin-top:8px' }, typeof muonBe === 'string' ? muonBe : muonBe.map(function (x) { return chip(x.k ? x.k + (x.n ? ' · ' + x.n : '') : x.n, laMuon(x), function () { doiMuon(x); }); })));
      if (y0) muonO.querySelector('.ds').scrollTop = y0;
    }
    function taiMuon(lop) {
      muonLop = lop; muonBe = 'Đang tải tên học sinh…'; veMuon(); if (!lop) return;
      fetch(EP + '?roster=' + encodeURIComponent(lop)).then(function (r) { return r.json(); }).then(function (j) { return (j.students || []).map(function (x) { return { n: x.n, k: x.k, lop: lop }; }); }).then(function (l) { return l.length ? l : 'Lớp này chưa có danh sách.'; }, function () { return 'Chưa tải được tên học sinh. Cô chọn lại lớp nhé.'; }).then(function (v) { if (muonLop === lop) { muonBe = v; veMuon(); } });
    }
    function typed() { return (onThi() || free() ? [] : muon.map(tenMuon)).concat(more.value.split(/[,;\n]+/).map(function (x) { return x.replace(/\s+/g, ' ').trim(); })).filter(function (x, i, l) { return x && l.indexOf(x) === i; }); }
    function free() { return c.value === '*'; }
    function onThi() { return cls && cls.ot; }   /* nhóm Ôn thi Cambridge (office/onthi.js): bé có thể học nhiều lớp khác nhau */
    function mode() { own.style.display = free() ? '' : 'none'; nmBox.style.display = free() ? 'none' : ''; more.style.display = moreLb.style.display = onThi() ? 'none' : ''; moreLb.textContent = free() ? 'Tên học sinh (cách nhau bằng dấu phẩy)' : 'Nhập thêm tên khác (không bắt buộc)'; }
    /* 🎓 kho đề: số bé đã làm ngay trên từng nút PRACTICE, đề, part. Chỉ tính bé đang chọn */
    function veLam(tre) {
      if (!KH) return; clearTimeout(veLam.t); if (tre) { veLam.t = setTimeout(veLam, 250); return; }
      var a = aiNhan(), us = KH.links(), lan = veLam.n = (veLam.n || 0) + 1; if (!a || !us.length) { KH.lam(null); return; }
      KH.lam(null, 'Đang xem bài lớp đã làm…');
      bkTai(a, us).then(function (j) {
        if (lan !== veLam.n) return; var be = j.be.filter(function (x) { return !a.be || a.be[x.i]; }), kq = {};
        us.forEach(function (u, i) { var n = 0, cho = 0; be.forEach(function (x) { var r = j.kq[i][x.i]; if (r && r[2]) n++; else if (r && r[4]) cho++; }); kq[u] = { n: n, cho: cho, tong: be.length }; });
        KH.lam(kq);
      }, function () { if (lan === veLam.n) KH.lam(null, 'Chưa xem được bài lớp đã làm. Cô vẫn giao được bình thường.'); });
    }
    /* lớp và bé đang chọn, để hỏi bài đã làm; chưa đủ thì null */
    function aiNhan() {
      var ex = onThi() ? [] : typed(), chon = Object.keys(who), lop = free() ? own.value.replace(/\s+/g, ' ').trim() || (IELTS ? 'IELTS' : '') : cls && cls.lop, be = null;
      if (!lop || free() && !ex.length || !(kids.length || ex.length)) return null;
      if (chon.length || none || free()) { be = {}; chon.forEach(function (k) { be[k] = 1; }); ex.forEach(function (n) { be[n + '|'] = 1; }); }
      return { lop: lop, ot: onThi(), extra: ex, be: be };
    }
    /* 💡 bài đang chọn: bé nào đã làm, được bao nhiêu % */
    function nhacBai(tre) {
      clearTimeout(nhacBai.t); if (tre) { nhacBai.t = setTimeout(nhacBai, 700); return; }
      veLam(); var ds = dsBai(), xem = h.one ? [h.one.u] : ds.filter(function (x) { return picked[x.u]; }).map(function (x) { return x.u; }), a = aiNhan();
      if (!a) { nhac(nho); return; }
      nhac(nho, { lop: a.lop, ot: a.ot, extra: a.extra, bai: ds.length > 80 ? ds.filter(function (x) { return picked[x.u]; }) : ds, xem: xem, be: a.be, xong: function (j, us) {
        var i = xem.length === 1 ? us.indexOf(clean(xem[0])) : -1; diem = i < 0 ? {} : j.kq[i]; veDiem();
      } });
      if (xem.length !== 1) { diem = {}; veDiem(); }
    }
    function veDiem() {   /* % của bài đang chọn, ngay trên nút tên bé */
      [].forEach.call(names.querySelectorAll('button[data-i]'), function (b) { var o = b.querySelector('i'), r = diem[b.dataset.i]; if (o) o.remove(); if (r && r[2]) b.append(el('i', { class: r[1] == null ? '' : r[1] < BK_MOC ? 't' : 'c' }, r[1] == null ? '✓' : r[1] + '%')); });
    }
    function dsBai() { return h.kho ? Object.keys(picked).map(function (u) { return picked[u]; }) : h.one ? [h.one] : h.list; }
    function reset() { out.textContent = ''; err.textContent = ''; go.style.display = ''; }
    function paintKids() {
      names.textContent = ''; var some = Object.keys(who).length || none;
      names.append(chip((onThi() ? '👥 Cả nhóm (' : '👥 Cả lớp (') + kids.length + ')', !some, function () { none = !some; who = {}; reset(); paintKids(); nhacBai(); }));
      kids.forEach(function (k) { var id = k.n + '|' + k.k; var nut = chip(k.k ? k.k + (k.n ? ' · ' + k.n : '') : k.n, who[id], function () { if (who[id]) delete who[id]; else who[id] = k; none = !Object.keys(who).length; reset(); var y = names.scrollTop; paintKids(); names.scrollTop = y; nhacBai(); }); nut.dataset.i = id; names.append(nut); }); veDiem();
    }
    /* 🎓 mở từ bảng Bé sắp thi (office/onthi.js): chọn sẵn đúng bé đó. Không thấy bé trong danh sách thì không chọn ai, để không giao nhầm cả lớp */
    function chonSan() {
      if (tu && tu.be) { var t = tu.be, m = kids.filter(function (y) { return (y.k || '') === (t.k || '') && (' ' + t.ten).slice(-(y.n || '').length - 1) === ' ' + y.n; }); if (cls.ot ? cls.ot !== tu.ot : cls.lop !== tu.lop) return; if (cls.ot) m = kids.filter(function (y) { return y.n === t.ten && (y.k || '') === (t.k || ''); }); none = m.length !== 1; if (!none) who[m[0].n + '|' + m[0].k] = m[0]; return; }   /* mở từ Trang của bé: chọn sẵn bé đó */
      var x = get(SS, 'pkt-be'); if (!x || location.pathname.indexOf('/cambridge/' + String(x.cap).toLowerCase() + '/') < 0 || (cls.ot ? x.ot !== cls.ot : x.lop !== cls.lop)) return;
      var k = kids.filter(function (y) { return y.n === x.n && y.k === x.k; })[0]; none = !k; if (k) who[k.n + '|' + k.k] = k;
    }
    function loadKids() {
      who = {}; none = false; kids = []; cls = null; diem = {}; muon = []; muonMo = false; muonLop = ''; reset(); nhacBai(); veMuon(); var on = /^ot:/.test(c.value) && c._g.filter(function (g) { return 'ot:' + g.id === c.value; })[0];
      if (on) { cls = { lop: 'ÔN THI ' + on.cap, gv: on.gv, days: '', ot: on.id }; more.value = ''; mode(); kids = on.be.map(function (b) { return { n: b.n, k: b.k }; }); chonSan(); paintKids(); nhacBai(); return; }
      SS.removeItem('pkt-ot'); mode(); if (free()) { cls = null; own.focus(); return; }
      cls = (c._l || [])[+c.value] || null; if (c.value === '' || !cls) { cls = null; names.textContent = 'Chọn lớp trước nhé.'; return; }
      if (KH && tu && !tu.kho && capCua(cls.lop)) KH.cap(capCua(cls.lop));
      var my = cls; names.textContent = 'Đang tải tên học sinh…'; put(LS, 'pkt-cls', cls.lop); muon = (get(LS, 'pkt-muon') || {})[cls.lop] || []; veMuon();
      fetch(EP + '?roster=' + encodeURIComponent(cls.lop)).then(function (r) { return r.json(); }).then(function (j) { if (my !== cls) return; kids = j.students || []; if (kids.length) { chonSan(); paintKids(); nhacBai(); } else { names.textContent = 'Lớp này chưa có danh sách trong DS HS. Cô chọn bé từ lớp bé đang học ở bên dưới nhé.'; muonMo = !muon.length; veMuon(); nhacBai(); } }, function () { if (my === cls) names.textContent = 'Chưa tải được tên học sinh. Cô chọn lại lớp nhé.'; });
    }
    c.onchange = function () { SS.removeItem('pkt-be'); loadKids(); }; due.onchange = reset; own.oninput = more.oninput = function () { reset(); nhacBai(1); }; mode();
    var freeOpt = function () { return el('option', { value: '*' }, '✏️ Lớp khác (tự nhập)'); };
    var nhomP = post({ type: 'ot', nhe: 1 }).then(function (j) { var m = location.pathname.match(/\/cambridge\/([a-z]+)\//); return (j.ok && j.nhom || []).filter(function (g) { return g.giao && (tu || m && g.cap.toLowerCase() === m[1]); }); }).catch(function () { return []; });
    var them = function (N) { c._g = N; if (N.length) c.append(el('optgroup', { label: '🎓 Nhóm ôn thi' }, N.map(function (g) { return el('option', { value: 'ot:' + g.id }, 'ÔN THI ' + g.cap + ' · ' + g.be.length + ' bé · ' + g.gv); }))); };
    var san = function (N) { var id = tu ? tu.ot : get(SS, 'pkt-ot'); if (!N.some(function (g) { return g.id === id; })) return false; c.value = 'ot:' + id; loadKids(); return true; };   /* mở từ nút Giao bài ôn của nhóm */
    Promise.all([classes(), nhomP]).then(function (R) {
      var L = R[0], N = R[1]; c._t = L;
      L = L.filter(function (x) { return s.all || x.gv === s.gv; }).sort(function (a, q) { return (a.gv + a.lop).localeCompare(q.gv + q.lop, 'vi'); }); c._l = L; c.textContent = '';
      c.append(el('option', { value: '' }, L.length ? '– Chọn lớp –' : 'Chưa có lớp trong lịch dạy'));
      L.forEach(function (x, i) { c.append(el('option', { value: i }, x.lop + (x.days ? ' · ' + x.days : '') + (s.all ? ' · ' + x.gv : ''))); });
      them(N); c.append(freeOpt()); if (san(N)) return; if (IELTS) { c.value = '*'; mode(); return; }
      var last = tu ? tu.lop : get(LS, 'pkt-cls'), i = L.findIndex(function (x) { return x.lop === last; }); if (i >= 0) { c.value = i; loadKids(); }
    }, function () { nhomP.then(function (N) { c.textContent = ''; if (N.length) c.append(el('option', { value: '' }, '– Chọn nhóm –')); them(N); c.append(freeOpt()); if (!san(N)) mode(); }); });
    go.onclick = function () {
      var its = h.one ? [h.one] : dsBai().filter(function (x) { return picked[x.u]; }), sel = Object.keys(who).map(function (k) { return who[k]; }), ex = typed(), fr = free(), my = fr ? { lop: own.value.replace(/\s+/g, ' ').trim() || (IELTS ? 'IELTS' : ''), gv: s.gv, days: '' } : cls;
      if (!its.length) { err.textContent = 'Cô chọn ít nhất 1 bài nhé.'; return; }
      if (its.length > TOI_DA) { err.textContent = 'Mỗi lần giao tối đa ' + TOI_DA + ' bài.'; return; }
      if (!my || !my.lop) { err.textContent = fr ? 'Cô nhập tên lớp nhé.' : 'Cô chọn lớp hoặc tự nhập tên lớp nhé.'; return; }
      var nhom = my.ot; if (nhom) ex = [];
      var whole = !fr && kids.length && !none && !sel.length;
      if (!whole && !sel.length && !ex.length) { err.textContent = 'Cô chọn hoặc nhập tên học sinh nhé.'; return; }
      err.textContent = ''; go.disabled = true; go.textContent = 'Đang giao…'; var dd = due.value;
      post({ type: 'assign', ot: nhom || undefined, lop: my.lop, items: its.map(function (x) { return { t: x.t, u: x.u }; }), who: sel.map(function (k) { return [k.n, k.k]; }), all: !!whole, extra: ex, due: dd }).then(function (j) {
        go.disabled = false; go.textContent = '📤 Giao bài';
        if (!j.ok) { err.textContent = j.error === 'missing name' ? 'Phần ghi thống kê chưa được bật, nên chưa giao được bài.' : j.error || 'Chưa giao được. Cô thử lại nhé.'; return; }
        go.style.display = 'none'; bkNho = {}; try { SS.removeItem('pkt-al'); } catch (e) {} bell(); document.dispatchEvent(new Event('pkt:giao'));
        var link = function (x, my) { var gi = TEACHERS.indexOf(my.gv), lop = my.lop + (my.days ? ' · ' + my.days : ''), p = x.u.split('#'); return p[0] + '?b=' + enc([lop, gi >= 0 ? gi : my.gv, x.t].concat(ex.length ? [(j.extra || ex), !whole && !sel.length ? 1 : 0] : [])) + (p[1] ? '#' + p[1] : ''); };
        var msg = '📚 Bài luyện thi ' + (nhom ? '' : 'lớp ') + my.lop + (dd ? ' · hạn ' + +dd.slice(8) + '/' + +dd.slice(5, 7) : '') + (whole ? '' : '\nDành cho: ' + sel.map(function (k) { return k.k || k.n; }).concat(ex).join(', ')) + '\n\n' + (nhom && j.lop ? j.lop : [my]).map(function (l, i, a) { return (a.length > 1 ? '👉 ' + l.be.join(', ') + ' (' + l.lop + ')\n' : '') + its.map(function (x) { return x.t + ':\n' + link(x, l); }).join('\n\n'); }).join('\n\n') + (IELTS ? '' : '\n\n' + HD);
        var cp = el('button', { class: 'pkt-b y', type: 'button' }, '📋 Copy tin nhắn'); cp.onclick = function () { copy(msg, cp); };
        out.textContent = ''; out.append(el('div', { class: 'pkt-ok', role: 'status' }, '✓ Đã giao ' + its.length + ' bài cho ' + j.n + ' học sinh và ghi vào thống kê.' + (j.again ? ' Bé nào đã được giao bài này thì chỉ đổi hạn nộp.' : '')), el('div', {}, 'Cô gửi tin nhắn này cho học sinh:'), el('div', { class: 'pkt-msg' }, msg), el('div', { class: 'pkt-row' }, [cp]));
        out.scrollIntoView({ block: 'nearest' });
      }, function () { go.disabled = false; go.textContent = '📤 Giao bài'; err.textContent = 'Chưa kết nối được. Cô thử lại sau ít phút nhé.'; });
    };
  }

  /* giao worksheets: ghi lên hệ thống để bài tự hiện trên trang của bé (assign/bai-giao.js). x = { lop, u, t }. Trả về câu báo cho người giao */
  function ghi(x) {
    var s = staff(); if (!s) return Promise.resolve('');
    return post({ type: 'ws_giao', lop: String(x.lop).split('·')[0].trim(), u: x.u, t: x.t }).then(function (j) { return j.ok ? '✓ Bài đã hiện trên trang của các bé. Vẫn gửi tin nhắn được như cũ.' : j.error === 'missing name' ? '' : 'Bài chưa hiện trên trang của bé: ' + (j.error || 'lỗi hệ thống') + ' Link vẫn dùng được.'; }, function () { return 'Mạng đang chậm nên bài chưa hiện trên trang của bé. Bấm Copy lại nhé.'; });
  }

  /* ---------- thanh giáo viên trên trang luyện thi ---------- */
  function bar() {
    var old = document.querySelector('.pkt-top'); if (old) old.remove(); addCss(); document.body.classList.add('pkt-on');
    var s = staff(), t = el('div', { class: 'pkt-top' }, [el('span', {}, '👩‍🏫 ' + (s ? s.ten || s.gv : 'Chế độ giáo viên')), el('button', { type: 'button', on: assign }, '📤 Giao bài'),
      el('button', { type: 'button', class: 'l', on: function () { ['pk-office', 'pk-portal', 'pk-teacher', 'pkt-al'].forEach(function (k) { SS.removeItem(k); }); try { LS.removeItem('pk-giu'); } catch (e) {} location.reload(); } }, 'Thoát')]);
    document.body.prepend(t);
  }

  /* ---------- 🔔 chuông ---------- */
  var AL = null, bl = null, pan = null;
  /* bài lesson plan: Day giao gần nhất của mỗi lớp còn bé chưa nộp (dữ liệu thẻ lớp ở trang quản lý) */
  function sheets() {
    var R = window.PKC && PKC.res || {}, out = [];
    Object.keys(R).forEach(function (l) {
      var r = R[l], d = PKC.baiCuoi ? PKC.baiCuoi(r) : r.d[r.d.length - 1]; if (!d || !d.at || Date.now() - d.at < 2 * 864e5 || Date.now() - d.at > 14 * 864e5) return;
      var miss = r.s.filter(function (_, i) { return !d.m[i]; }).map(function (s) { return s[1] || s[0].split(' ').slice(-1)[0]; });
      if (miss.length) out.push({ id: 'ws|' + l + '|' + d.k, lop: l, t: d.t, miss: miss, n: r.s.length, u: PKC.linkDay ? PKC.linkDay(l, d.k) : '' });
    });
    return out;
  }
  function late(x) { return x.due && x.due < Date.now() && x.s.some(function (k) { return !k[1]; }); }
  /* Dashboard: Văn phòng vừa sửa / nhập thông tin học sinh (Apps Script chỉ trả về cho tài khoản Tổng) */
  function hsId(x) { return 'hs|' + x.id + '|' + x.at; }
  function hsCard(x, moi) {
    var a = x.at.match(/^\d+-(\d+)-(\d+) (\d+:\d+)/), nd = String(x.sang).replace(/ · KHOAN THU dòng.*$/, '').replace(/^Nghĩ( · )?/, 'Lý do: ');
    return el('div', { class: 'pkt-n' + (moi ? ' late' : '') }, [el('strong', {}, x.ten.replace(/\s+/g, ' ') + ' · ' + x.viec), el('small', {}, [x.ng || 'Văn phòng', x.lop, a ? a[3] + ' ngày ' + +a[2] + '/' + +a[1] : x.at].filter(Boolean).join(' · ')), el('p', { class: 'd' }, (x.tu && x.viec !== 'Nghỉ học' && x.viec !== 'Học lại' ? x.tu + ' → ' : '') + nd)]);
  }
  /* Lớp Phụ Đạo: phụ huynh đăng ký, đổi, huỷ; bé vắng buổi phụ đạo (Apps Script pdBao_) */
  function pdId(x) { return 'pd|' + x.id + '|' + x.at + x.k + x.ngay; }
  function pdCard(x, moi) {
    var W = ['Chủ nhật', 'thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy'], nd = function (d) { return d ? W[new Date(d + 'T00:00:00').getDay()] + ' ' + +d.slice(8) + '/' + +d.slice(5, 7) : ''; }, s = staff() || {}, be = x.nick || x.ten.split(' ').slice(-2).join(' ');
    var co = String(x.gvpd).replace(/^Ms\.\s*/, 'Ms '), chu = nd(x.ngay) + ', ' + x.gio + ', giáo viên ' + co, L = { dk: 'đã đăng ký phụ đạo ' + chu + '.', doi: 'đã đổi ngày phụ đạo từ ' + nd(x.cu) + ' sang ' + chu + '.', huy: 'đã huỷ buổi phụ đạo ' + nd(x.cu || x.ngay) + '.', vang: 'vắng buổi phụ đạo ' + nd(x.ngay) + ', vẫn nằm trong danh sách chờ.' };
    var c = el('div', { class: 'pkt-n' + (moi ? ' late' : '') }, [el('strong', {}, 'Bé ' + be + ', lớp ' + x.lop), el('p', {}, L[x.k] || ''), el('small', {}, x.at.slice(11) + ' ngày ' + +x.at.slice(8, 10) + '/' + +x.at.slice(5, 7))]);
    var nha = !s.all && x.gv === s.gv; if (nha && x.nd) c.append(el('p', { class: 'd' }, 'Đã ghi nội dung cần hỗ trợ.'));
    if (window.PKPD && PKPD.open && x.k !== 'huy') c.append(el('button', { type: 'button', on: function () { closePan(); PKPD.open(x.id, !nha); } }, nha ? (x.nd ? 'Xem ghi chú' : 'Ghi nội dung cần hỗ trợ') : 'Mở Lớp Phụ Đạo'));
    return c;
  }
  /* 💌 Góp ý của phụ huynh sau khoá học (trang gop-y/, Apps Script gyBao_). y = phiếu phụ huynh gửi (Văn phòng, Tổng thấy); g = phần chuyển cho giáo viên */
  function gyY() { return AL && AL.gy && AL.gy.y || []; }
  function gyG() { return AL && AL.gy && AL.gy.g || []; }
  function gyId(x) { return 'gy|' + x.id + '|' + (x.tv || []).length; }                       /* phụ huynh bấm thêm nút tư vấn thì báo lại */
  function gyGid(x, all) { return 'gyg|' + x.id + (all ? '|' + x.tl.length : ''); }             /* Văn phòng, Tổng chỉ được báo khi giáo viên trả lời */
  function gyIds() { var s = staff() || {}; return s.all ? gyY().map(gyId).concat(gyG().filter(function (x) { return x.tl; }).map(function (x) { return gyGid(x, 1); })) : gyG().map(function (x) { return gyGid(x); }); }
  function gyLuc(t) { var m = String(t).match(/^\d+-(\d+)-(\d+) (\d+:\d+)/); return m ? m[3] + ' ngày ' + +m[2] + '/' + +m[1] : t; }
  function gyBe(ten, nick) { return !ten ? '' : ten + (nick ? ' (' + nick + ')' : ''); }
  function gyNhan(j) { if (!j.ok) throw new Error(j.error === 'missing name' ? 'Phần này chưa được bật.' : j.error || 'Chưa gửi được. Thử lại sau ít phút nhé.'); AL.gy = j.gy; var s = staff(); put(SS, 'pkt-al', { gv: s.gv, at: Date.now(), d: AL }); var y = pan ? pan.scrollTop : 0; if (pan) { closePan(); open(); pan.scrollTop = y; } }
  function gyLoi(e) { return e instanceof TypeError ? 'Chưa kết nối được. Thử lại sau ít phút nhé.' : e.message; }
  function gyDong(d) { return el('p', {}, [el('b', {}, d[0] + ': '), d[1]]); }
  var gyLop = null;   /* danh sách lớp đang học, tải 1 lần */
  function gyForm(x, nd) {
    var gv = el('select', { 'aria-label': 'Giáo viên' }), lop = el('select', { 'aria-label': 'Lớp' }), hs = el('select', { 'aria-label': 'Học sinh' }), be = gyBe(x.ten, x.nick), L = [{ lop: x.lop, gv: x.gv }];
    var noi = el('textarea', { rows: '3', maxlength: '1500' }), nhan = el('textarea', { rows: '2', maxlength: '600', placeholder: 'Ví dụ: Cô gọi bé nói nhiều hơn nhé', 'aria-label': 'Lời nhắn cho giáo viên' }), err = el('div', { class: 'pkt-err', role: 'alert' }), go = el('button', { type: 'button', class: 'go' }), id = 'gy' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    noi.value = nd; var CHON = 'Chọn giáo viên';
    function dien(se, a, v) { se.textContent = ''; a.filter(function (t, i) { return t && a.indexOf(t) === i; }).forEach(function (t) { se.append(el('option', { value: t }, t)); }); if (a.indexOf(v) >= 0) se.value = v; }
    function nut() { go.textContent = gv.value === CHON ? 'Gửi giáo viên' : 'Gửi cho ' + gv.value; }
    function veLop() { var a = L.filter(function (c) { return c.gv === gv.value; }).map(function (c) { return c.lop; }); dien(lop, a.length ? a : [x.lop], x.lop); veHs(); }
    function veHs() {
      var l = lop.value, minh = !x.lop || l === x.lop; dien(hs, minh ? [be, 'Cả lớp'] : ['Cả lớp'], minh ? be : 'Cả lớp');
      fetch(EP + '?roster=' + encodeURIComponent(l)).then(function (r) { return r.json(); }).then(function (j) {
        if (lop.value !== l) return; var cu = hs.value, a = (j.students || []).map(function (k) { return gyBe(k.n, k.k); }).filter(function (t) { return !minh || !x.nick || t.toLowerCase().indexOf('(' + x.nick.toLowerCase() + ')') < 0; }); dien(hs, (minh ? [be] : []).concat(['Cả lớp'], a), cu);
      }).catch(function () {});
    }
    dien(gv, [x.gv || CHON].concat(TEACHERS), x.gv || CHON); nut(); veLop(); gv.onchange = function () { nut(); veLop(); }; lop.onchange = veHs;
    (gyLop || (gyLop = fetch(EP + '?list=1').then(function (r) { return r.json(); }).catch(function () { gyLop = null; return {}; }))).then(function (j) {
      L = L.concat((j.classes || []).filter(function (c) { return c.lop !== x.lop; })); var v = gv.value; dien(gv, [x.gv || CHON].concat(j.teachers || TEACHERS, L.map(function (c) { return c.gv; })), v); nut(); var l = lop.value, a = L.filter(function (c) { return c.gv === gv.value; }).map(function (c) { return c.lop; }); if (a.length) { dien(lop, a, l); if (lop.value !== l) veHs(); }
    });
    go.onclick = function () {
      err.textContent = ''; if (gv.value === CHON || !lop.value) { err.textContent = 'Chọn giáo viên và lớp trước nhé.'; gv.focus(); return; } if (!noi.value.trim()) { err.textContent = 'Ghi nội dung góp ý gửi giáo viên trước nhé.'; noi.focus(); return; }
      go.disabled = true; go.textContent = 'Đang gửi…';
      post({ type: 'gy_gv', id: id, y: x.id, den: gv.value, lop: lop.value, hs: hs.value, nd: noi.value.trim(), nhan: nhan.value.trim() }).then(gyNhan).catch(function (e) { go.disabled = false; nut(); err.textContent = gyLoi(e); });
    };
    var hang = function (t, o) { return el('label', { class: 'h' }, [el('span', {}, t), o]); };
    return el('div', { class: 'pkt-gy' }, [hang('Giáo viên', gv), hang('Lớp', lop), hang('Học sinh', hs), el('label', {}, ['Góp ý gửi giáo viên (sửa được)', noi]), el('label', {}, ['Lời nhắn cho giáo viên', nhan]), err, go]);
  }
  /* phiếu của phụ huynh: đưa câu chưa hài lòng và câu tự ghi lên trước, còn lại nằm trong "Xem cả phiếu" */
  function gyCard(x, moi, mo) {
    var GHI = ['Hài lòng nhất', 'Mong muốn khoá tới', 'Đóng góp khác'], yeu = function (d) { return d[0] !== 'Muốn hỗ trợ thêm' && /^(Cần cải thiện|Chưa |Khác|Thỉnh thoảng|Muốn )/.test(d[1]); }, chinh = x.tl.filter(function (d) { return yeu(d) || GHI.indexOf(d[0]) >= 0; }), gui = gyG().filter(function (g) { return g.y === x.id; }).reverse();
    var tot = x.tl.filter(function (d) { return d[0] === 'Sự tiến bộ của con'; })[0], c = el('div', { class: 'pkt-n gy' + (moi ? ' late' : '') }, [el('strong', {}, x.ten ? 'Bé ' + gyBe(x.ten, x.nick) : 'Phụ huynh chưa ghi tên con'), el('small', {}, [x.lop && 'Lớp ' + x.lop, x.gv, gyLuc(x.at)].filter(Boolean).join(' · '))]);
    if (tot && !yeu(tot)) c.append(el('span', { class: 'tag' }, tot[1] + ' về sự tiến bộ của con'));
    (x.tv || []).forEach(function (t) { var a = t.split(' · '), l = a.pop().match(/^(\d+)-(\d+) (.+)$/); c.append(el('p', { class: 'm' }, '📞 ' + a[0] + ': ' + a.slice(1).join(', ') + (l ? ' (bấm lúc ' + l[3] + ' ngày ' + +l[2] + '/' + +l[1] + ')' : ''))); });
    chinh.forEach(function (d) { c.append(gyDong(d)); });
    if (x.tl.length > chinh.length) c.append(el('details', {}, [el('summary', {}, 'Xem cả phiếu')].concat(x.tl.filter(function (d) { return chinh.indexOf(d) < 0; }).map(gyDong))));
    gui.forEach(function (g) { c.append(el('p', { class: 'd' }, '✓ Đã gửi ' + g.gv + ' lúc ' + gyLuc(g.at) + (g.tl || g.xem ? ', giáo viên đã nhận' : ', đợi giáo viên nhận'))); if (g.tl) c.append(el('p', {}, [el('b', {}, g.gv + ' trả lời: '), g.tl])); });
    var nd = (chinh.length ? chinh : x.tl).map(function (d) { return d[0] + ': ' + d[1]; }).join('\n'), f = null, b = el('button', { type: 'button', class: 'lk', 'aria-expanded': 'false' }, gui.length ? 'Gửi thêm giáo viên' : 'Gửi giáo viên');
    b.onclick = function () { if (!f) b.after(f = gyForm(x, nd)); else f.hidden = !f.hidden; b.setAttribute('aria-expanded', String(!f.hidden)); };
    c.append(b); if (mo) b.onclick(); return c;
  }
  /* giáo viên: góp ý Văn phòng, Dashboard chuyển tới */
  function gyGvCard(x, moi) {
    var c = el('div', { class: 'pkt-n gy' + (moi || !x.xem ? ' late' : '') }, [el('strong', {}, (x.hs === 'Cả lớp' || !x.hs ? 'Cả lớp ' + x.lop : 'Bé ' + x.hs)), el('small', {}, ['Lớp ' + x.lop, (x.ng === 'Tổng' ? 'Dashboard' : x.ng || 'Văn phòng') + ' gửi lúc ' + gyLuc(x.at)].join(' · ')), el('p', { class: 'nd' }, [el('b', {}, 'Ba mẹ góp ý: '), x.nd])]);
    if (x.nhan) c.append(el('p', { class: 'nd' }, [el('b', {}, (x.ng === 'Tổng' ? 'Dashboard' : 'Văn phòng') + ' nhắn: '), x.nhan]));
    if (x.tl) c.append(el('p', { class: 'd nd' }, '✓ Cô đã trả lời: ' + x.tl)); else if (x.xem) c.append(el('p', { class: 'd' }, '✓ Cô đã nhận lúc ' + gyLuc(x.xem)));
    var err = el('div', { class: 'pkt-err', role: 'alert' }), ta = el('textarea', { rows: '3', maxlength: '800', 'aria-label': 'Trả lời văn phòng', placeholder: 'Trả lời văn phòng' }), go = el('button', { type: 'button', class: 'go' }, 'Gửi trả lời'), f = el('div', { class: 'pkt-gy', hidden: '' }, [ta, go]), nut = el('div', { class: 'pkt-row' });
    function gui(b, tl) { var t = b.textContent; b.disabled = true; b.textContent = 'Đang gửi…'; err.textContent = ''; post({ type: 'gy_nhan', id: x.id, tl: tl }).then(gyNhan).catch(function (e) { b.disabled = false; b.textContent = t; err.textContent = gyLoi(e); }); }
    if (!x.xem) nut.append(el('button', { type: 'button', class: 'ok', on: function () { gui(this, ''); } }, 'Đã nhận'));
    if (!x.tl) nut.append(el('button', { type: 'button', class: 'lk', on: function () { f.hidden = !f.hidden; if (!f.hidden) ta.focus(); } }, 'Trả lời văn phòng'));
    go.onclick = function () { if (!ta.value.trim()) { err.textContent = 'Cô ghi nội dung trả lời trước nhé.'; ta.focus(); return; } gui(go, ta.value.trim()); };
    if (nut.children.length) c.append(nut); c.append(f, err); return c;
  }
  /* ✍️ bài viết học sinh vừa nộp, chưa chữa xong (Apps Script bvBao_); mở bài ở office/baiviet.js */
  function bvL() { return AL && AL.bv || []; }
  function bvId(x) { return 'bv|' + x.id + (x.cach ? '|' + x.cach : ''); }
  function bvCard(x, moi) {
    var c = el('div', { class: 'pkt-n' + (moi ? ' late' : '') }, [el('strong', {}, gyBe(x.ten, x.nick) + ' · ' + x.lop), el('p', {}, String(x.bai || '').replace(/\s*·\s*PEEKABOO(\s+Compact\b[^·]*)?\s*$/i, '')), el('small', {}, 'Nộp lúc ' + gyLuc(x.at) + (x.gv ? ' · ' + x.gv : '')), el('p', { class: x.cach ? 'd' : 'm' }, x.cach ? x.ng + ' chọn "' + x.cach + '"' : 'Chưa chọn cách sửa')]);
    if (window.PKBV && PKBV.open) c.append(el('button', { type: 'button', on: function () { closePan(); PKBV.open(x.id); } }, 'Mở bài'));
    return c;
  }
  /* 🏆 Vinh danh: chỉ giáo viên của lớp được báo (Apps Script vhDs_) */
  function vdL() { return AL && AL.vd || []; }
  function vdCard(x, moi) {
    var n = x.ngay ? x.ngay.split('-') : null;
    return el('div', { class: 'pkt-n' + (moi ? ' late' : '') }, [el('strong', {}, 'Bé ' + gyBe(x.ten, x.nick)), el('small', {}, 'Lớp ' + x.lop + ' · ' + (x.ai === 'Tổng' ? 'Dashboard' : x.ai) + ' ghi lúc ' + gyLuc(x.at)), el('p', {}, el('b', {}, '🏆 ' + x.nd)),
      n ? el('p', {}, 'Ngày nhận giải: ' + +n[2] + '/' + +n[1] + '/' + n[0]) : '', el('p', { class: x.chup ? 'd' : 'm' }, x.chup ? '✓ Đã chụp ảnh vinh danh' : '📸 Chưa chụp ảnh vinh danh')]);
  }
  /* 📝 phiếu nhận xét của lớp cô (Apps Script pnlBao_): tới hạn, còn thiếu, đã ghi nhận. Thanh "PNX cần làm" cũng đọc qua PKTeach.px */
  function pxL() { return AL && AL.px || []; }
  function pxId(x) { return 'px|' + x.k + '|' + x.lop + '|' + x.at; }
  function pxCard(x, moi) {
    var g = staff() || {}, n = function (s) { return Date.parse(String(s).slice(0, 10) + 'T00:00:00Z') / 864e5; }, left = n(x.han) - n(x.at);
    var t = x.k === 'nhan' ? 'Phiếu nhận xét lớp ' + x.lop + ': dữ liệu đã được ghi nhận' : x.k === 'thieu' ? 'Phiếu nhận xét lớp ' + x.lop + ' cần bổ sung: ' + x.nd : window.PKThanhNhac ? PKThanhNhac(g.gv, { lop: x.lop, left: left }) : 'Lớp ' + x.lop + ' có phiếu nhận xét tới hạn ' + dm(Date.parse(x.han + 'T00:00:00+07:00'));
    return el('div', { class: 'pkt-n' + (x.k === 'nhan' ? ' all' : moi ? ' late' : '') }, [el('strong', {}, (x.k === 'nhan' ? '✅ ' : '') + t), el('small', {}, 'Peekaboo, ' + gyLuc(x.at))]);
  }
  /* Bảng tóm tắt trong ngày: 📖 bé vừa làm bài, 🎥 video vừa ghi, ⏰ quá hạn. Máy chủ (Apps Script moiBao_) trả mỗi lớp mỗi ngày một ô; có bài mới thì ô báo lại */
  function moiD(i) { return new Date(Date.now() + 252e5 - i * 864e5).toISOString().slice(0, 10); }
  function haiNgay(x) { return x.d === moiD(0) || x.d === moiD(1); }
  function lamL() { return (AL && AL.lam || []).filter(haiNgay); }
  function vidL() { return (AL && AL.vid || []).filter(haiNgay); }
  function lamId(x) { return 'lam|' + x.lop + '|' + x.d + '|' + x.at; }
  function vidId(x) { return 'vid|' + x.lop + '|' + x.d + '|' + x.at; }
  function gio(t) { return new Date(t).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Ho_Chi_Minh' }); }
  function ngay(seen) {
    var hop = el('div', { class: 'pkt-ng' }), all = (staff() || {}).all, chon = 0, tre = {}, nTre = 0;
    (AL.items || []).filter(late).forEach(function (x) { x.s.forEach(function (k) { if (k[1]) return; var o = tre[x.lop] || (tre[x.lop] = { n: 0, be: {}, b: [] }); if (!o.be[k[0]]) { o.be[k[0]] = 1; o.n++; nTre++; } var t = o.b.filter(function (y) { return y.t === x.t; })[0]; if (!t) o.b.push(t = { t: x.t, s: [] }); t.s.push(k[0]); }); });
    function so(cls, n, t, on) { return el(on ? 'button' : 'div', on ? { type: 'button', class: cls, on: on } : { class: cls }, [el('b', {}, String(n)), t]); }
    function ve() {
      var d = moiD(chon), L = {}, ds = [], be = 0, nv = 0, cua = function (x) { var o = L[x.lop]; if (!o) { o = L[x.lop] = { lop: x.lop, gv: x.gv, at: 0, be: {}, n: 0, v: 0, r: [], moi: 0 }; ds.push(o); } o.at = Math.max(o.at, x.at); return o; };
      lamL().forEach(function (x) { if (x.d !== d) return; var o = cua(x); if (seen.indexOf(lamId(x)) < 0) o.moi = 1; x.s.forEach(function (s) { var ai = s.i || s.n; if (!o.be[ai]) { o.be[ai] = 1; o.n++; be++; } o.r.push({ at: s.at, n: s.n, x: { lop: x.lop, n: s.f || s.n, k: s.k || '', day: s.g, u: s.g === '' ? s.u : '' }, t: s.t ? [s.b + ' ', el('b', { class: s.d / s.t >= .8 ? 'x' : 'o' }, s.d + '/' + s.t)] : [s.b] }); }); });
      vidL().forEach(function (x) { if (x.d !== d) return; var o = cua(x); if (seen.indexOf(vidId(x)) < 0) o.moi = 1; x.s.forEach(function (s) { o.v += s.v; nv += s.v; o.r.push({ at: s.at, n: s.n, t: ['🎥 ' + s.v + ' video' + (s.l && s.l !== 'Khác' ? ' ' + (s.l === 'Kids A-Z' ? s.l : s.l.toLowerCase()) : '') + ' (' + [s.f ? 'Facebook' : 'Zalo', s.ng && s.ng !== x.d ? 'nộp ' + +s.ng.slice(8) + '/' + +s.ng.slice(5, 7) : '', !s.f && s.ai ? (s.ai === 'Tổng' ? 'Dashboard' : s.ai) + ' ghi' : ''].filter(Boolean).join(', ') + ')'] }); }); });
      ds.sort(function (a, b) { return b.moi - a.moi || b.at - a.at; });
      hop.textContent = '';
      hop.append(el('div', { class: 'pkt-tab' }, ['Hôm nay', 'Hôm qua'].map(function (t, i) { return el('button', { type: 'button', 'aria-pressed': String(i === chon), on: function (e) { e.stopPropagation(); chon = i; ve(); } }, t); })));
      hop.append(el('div', { class: 'pkt-so' }, [so('s1', be, 'bé làm bài'), so('s2', nv, 'video vừa ghi'), so('s3', nTre, 'bé quá hạn', nTre ? function () { var h = document.getElementById('pkt-tre'); if (h) h.scrollIntoView({ block: 'start' }); } : null)]));
      if (!ds.length) hop.append(el('p', { class: 'pkt-em' }, chon ? 'Hôm qua không có bài hay video nào.' : 'Hôm nay chưa có bài hay video nào.'));
      ds.forEach(function (o, i) {
        o.r.sort(function (a, b) { return b.at - a.at; }); var q = tre[o.lop], c = el('details', { class: 'pkt-l' + (o.moi ? ' new' : '') }, [
          el('summary', {}, [el('span', {}, [o.lop, el('small', {}, [all ? o.gv : '', o.moi ? 'có mới' : ''].filter(Boolean).join(' · '))]), o.n ? el('i', {}, '📖 ' + o.n + ' bé') : '', o.v ? el('i', { class: 'v' }, '🎥 ' + o.v) : '', q ? el('i', { class: 'k' }, '⏰ ' + q.n) : '']),
          el('table', {}, o.r.map(function (r) { return el('tr', {}, [el('td', {}, el('b', {}, r.n)), el('td', {}, r.x ? [].concat(r.t, ' ', nutXem(r.x)) : r.t), el('td', {}, gio(r.at))]); }))]);
        if (q) q.b.forEach(function (t) { c.append(el('p', { class: 'm' }, 'Quá hạn ' + t.t + ': ' + t.s.join(', '))); });
        if (!i) c.open = true; hop.append(c);
      });
    }
    ve(); return hop;
  }
  /* 🎓 bài của nhóm Ôn thi Cambridge: cô chủ nhiệm nhận kết quả bé lớp mình, cô hỗ trợ nhận cả nhóm (Apps Script otBao_). Thêm bé nộp thì báo lại */
  function onL() { return (AL && AL.items || []).filter(function (x) { return x.ot && x.s.some(function (k) { return k[1]; }); }).sort(function (a, b) { return onLuc(b) - onLuc(a); }); }
  function onLuc(x) { return Math.max.apply(null, x.s.map(function (k) { return k[1]; })); }
  function onId(x) { return 'on|' + x.id + '|' + x.s.filter(function (k) { return k[1]; }).length; }
  function onCard(x, moi) { var c = card(x); if (moi) c.className = 'pkt-n late'; c.querySelector('small').textContent = 'Cô hỗ trợ ' + x.ot.replace('. ', ' ') + ' · ' + c.querySelector('small').textContent; return c; }
  function notices() { return onL().map(onId).concat(lamL().map(lamId), vidL().map(vidId), gyIds()).concat(pxL().map(pxId), bvL().map(bvId), vdL().map(function (x) { return 'vd|' + x.id; }), (AL && AL.hs || []).map(hsId), (AL && AL.pd || []).map(pdId), (AL && AL.items || []).filter(late).map(function (x) { return x.id; }), sheets().map(function (x) { return x.id; })); }
  /* 👩‍💼 tab Nhân viên (Admin, Quản lý): các dòng mới nhất của Nhật ký thao tác, mới nhất trước: [lúc, ai, nhóm, việc, chi tiết] */
  function nvL() { return AL && AL.nv || []; }
  /* số trên chuông chỉ đếm việc quan trọng, không đếm lượt mở trang */
  function nvNhe(r) { return r[3] === 'Mở trang'; }
  function nvMoi() { var x = get(LS, 'pkt-nv') || ''; return nvL().filter(function (r) { return r[0] > x && r[1] !== AL.toi && !nvNhe(r); }).length; }
  /* bộ lọc: nhân viên, mức, ngày, tìm chữ. Mở tab thì hiện ngay các dòng trong AL.nv; bấm lọc lần đầu thì tải nhật ký dài hơn (nk_ds) */
  var nvF = { ai: '', muc: '', ngay: '', q: '' }, nvD = null;
  function nvBo(s) { return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase(); }
  function nvVe(moc) {
    var hop = el('div', { class: 'pkt-nvh' }), ds = el('div', { 'aria-live': 'polite' }), so = 60, dang = 0, lan = 0, nut = []; nvD = null;
    if (document.querySelector('[data-k="nk"]')) hop.append(el('div', { class: 'pkt-tab' }, el('button', { type: 'button', on: function () { closePan(); document.dispatchEvent(new CustomEvent('pk:nhatky')); } }, '🧾 Mở Nhật ký thao tác')));
    function o(nhan, e, k) { e.setAttribute('aria-label', nhan); e.value = nvF[k]; e.addEventListener(e.type === 'search' ? 'input' : 'change', function () { nvF[k] = e.value; loc(); }); return el('label', {}, [nhan, e]); }
    var ai = el('select', {}), ngay = el('input', { type: 'date' }), tim = el('input', { type: 'search', placeholder: 'Tên bé, lớp, việc…', autocomplete: 'off' });
    function nguoi() { var T = L().map(function (r) { return r[1]; }).concat(nvF.ai || []).filter(function (x, i, a) { return a.indexOf(x) === i; }).sort(function (a, b) { return a.localeCompare(b, 'vi'); }); ai.replaceChildren.apply(ai, [el('option', { value: '' }, 'Tất cả')].concat(T.map(function (t) { return el('option', { value: t }, t); }))); ai.value = nvF.ai; }
    function co() { return !!(nvF.ai || nvF.muc || nvF.ngay || nvF.q.trim()); }
    function L() { return co() && nvD && nvD.ngay === (nvD.het ? '' : nvF.ngay) ? nvD.nk : nvL(); }
    /* nhật ký dài hơn 4000 dòng thì hỏi máy chủ đúng ngày đang chọn */
    function tai() {
      var g = nvD && !nvD.het ? nvF.ngay : ''; if (!co() || nvD && nvD.ngay === g || dang && !nvD) return; var l = ++lan; dang = 1;
      post({ type: 'nk_ds', ngay: g || undefined }).then(function (j) { if (l !== lan) return; dang = 0; if (!j.ok) { ve(); return; } nvD = { ngay: g, nk: j.nk, het: !g && j.het !== 0 }; nguoi(); ve(); if (!nvD.het && nvF.ngay !== g) tai(); }, function () { if (l === lan) { dang = 0; ve(); } });
    }
    function loc() { so = 60; tai(); ve(); }
    function ve() {
      var q = nvBo(nvF.q.trim()), truoc = '';
      var X = L().filter(function (r) { return (!nvF.ai || r[1] === nvF.ai) && (!nvF.muc || nvNhe(r) === (nvF.muc === '0')) && (!nvF.ngay || r[0].slice(0, 10) === nvF.ngay) && (!q || nvBo(r.join(' ')).indexOf(q) >= 0); });
      nut.forEach(function (b, i) { b.setAttribute('aria-pressed', String(nvF.muc === ['', '1', '0'][i])); }); ds.replaceChildren();
      if (dang) ds.append(el('p', { class: 'pkt-em', role: 'status' }, 'Đang tải thêm nhật ký…'));
      if (!X.length && !dang) ds.append(el('p', { class: 'pkt-em' }, co() ? 'Không có thao tác nào khớp.' : 'Chưa có thao tác nào.'));
      X.slice(0, so).forEach(function (r) {
        var n = r[0].slice(0, 10); if (n !== truoc) { truoc = n; ds.append(el('h4', {}, 'Ngày ' + +n.slice(8) + '/' + +n.slice(5, 7))); }
        ds.append(el('div', { class: 'pkt-n' + (/^⚠️/.test(r[3]) ? ' late' : '') }, [el('strong', {}, r[1] + (r[0] > moc && r[1] !== AL.toi && !nvNhe(r) ? ' · mới' : '')), el('small', {}, r[0].slice(11, 16) + (r[2] && r[2] !== r[1] ? ' · ' + r[2] : '')), el('p', {}, r[3] + (r[4] ? ': ' + r[4] : ''))]));
      });
      if (X.length > so) ds.append(el('div', { class: 'pkt-tab' }, el('button', { type: 'button', on: function (e) { e.stopPropagation(); so += 60; ve(); } }, 'Xem thêm (' + (X.length - so) + ')')));
    }
    nut = ['Tất cả', 'Quan trọng', 'Ít quan trọng'].map(function (t, i) { return el('button', { type: 'button', on: function (e) { e.stopPropagation(); nvF.muc = ['', '1', '0'][i]; loc(); } }, t); });
    nguoi(); hop.append(el('div', { class: 'pkt-tab', role: 'group', 'aria-label': 'Mức quan trọng' }, nut), el('div', { class: 'pkt-loc' }, [o('Nhân viên', ai, 'ai'), o('Ngày', ngay, 'ngay'), o('Tìm', tim, 'q')]), ds); tai(); ve();
    return hop;
  }
  function badge() { var seen = get(LS, 'pkt-seen') || [], n = notices().filter(function (i) { return seen.indexOf(i) < 0; }).length; n += nvMoi(); bl.firstElementChild.textContent = n ? (n > 99 ? '99+' : n) : ''; bl.setAttribute('aria-label', n ? 'Thông báo: ' + n + ' mới' : 'Thông báo'); }
  function remind(lop, t, miss, u) { var b = el('button', { type: 'button' }, '📋 Copy lời nhắc'); b.onclick = function () { copy('📣 ' + lop + ' · Bài "' + t + '": các con ' + miss.join(', ') + ' chưa nộp bài, ba mẹ nhắc con làm giúp cô nhé! Cảm ơn ba mẹ ❤️' + (u ? '\nLink bài: ' + u : ''), b); }; return b; }
  /* mở trang của bé tại đúng bài (office/be.js) */
  function nutXem(o, t) { return window.PKBe ? el('button', { type: 'button', class: 'pkt-xb', on: function (e) { e.stopPropagation(); PKBe.mo(o); } }, t || 'Xem bài') : ''; }
  function card(x, mo) {   /* mo: hộp gia hạn mở từ ô lớp, { be: [họ tên, tên gọi] } thì chọn sẵn bé đó */
    var miss = x.s.filter(function (k) { return !k[1]; }).map(function (k) { return k[0]; }), done = x.s.filter(function (k) { return k[1]; }), lt = late(x);
    var c = el('div', { class: 'pkt-n' + (lt ? ' late' : miss.length ? '' : ' all') }, [el('strong', {}, x.lop + ' · ' + x.t), el('small', {}, 'Giao ' + dm(x.at) + (x.due ? ' · hạn ' + dm(x.due) : '') + ' · đã làm ' + done.length + '/' + x.s.length)]);
    if (done.length) c.append(el('p', { class: 'd' }, window.PKBe ? ['✓ '].concat(done.map(function (k) { return nutXem({ lop: x.lop, n: k[4] || k[0], k: k[5] || '', u: x.u }, k[0] + (k[3] ? ' ' + k[2] + '/' + k[3] : '')); })) : '✓ ' + done.map(function (k) { return k[0] + (k[3] ? ' ' + k[2] + '/' + k[3] : ''); }).join(', ')));
    if (miss.length) c.append(el('p', { class: 'm' }, 'Chưa làm: ' + x.s.filter(function (k) { return !k[1]; }).map(function (k) { return k[0] + (k[6] && k[6] !== x.due ? ' (hạn ' + dm(k[6]) + ')' : ''); }).join(', ')), remind(x.lop, x.t, miss, linkBai(x)));
    if (lt && !window.PK_XEM) {
      var f = null, g = el('button', { type: 'button', class: 'go', style: 'margin-left:6px', 'aria-expanded': 'false', on: function (e) { e.stopPropagation(); if (!f) c.append(f = hanForm(x, c, mo && mo.be)); else f.hidden = !f.hidden; g.setAttribute('aria-expanded', String(!f.hidden)); } }, '⏰ Giao lại, gia hạn'); c.append(g); if (mo && mo.form) g.click();
    }
    return c;
  }
  function linkBai(x) { var i = TEACHERS.indexOf(x.gv), p = String(x.u).split('#'); return p[0].replace(/\?.*$/, '') + '?b=' + enc([x.lop, i >= 0 ? i : x.gv, x.t]) + (p[1] ? '#' + p[1] : ''); }
  /* ⏰ bài quá hạn: chọn bé, chọn hạn mới; bài lên đầu trang của bé với hạn mới (Apps Script giao_han) */
  function hanForm(x, c, rieng) {
    var iso = function (n) { var d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); };
    var be = x.s.filter(function (k) { return !k[1] && k[4]; }), chon = be.map(function (k) { return rieng ? k[4] === rieng[0] && (k[5] || '') === (rieng[1] || '') : !k[6] || k[6] < Date.now(); }), ngay = el('input', { type: 'date', min: iso(0), 'aria-label': 'Hạn mới' }), err = el('div', { class: 'pkt-err', role: 'alert' }), go = el('button', { type: 'button', class: 'go' });
    var ten = be.map(function (k, i) { var b = el('button', { type: 'button', on: function (e) { e.stopPropagation(); chon[i] = !chon[i]; ve(); } }, k[0]); return b; }), nhanh = [[2, '2 ngày'], [3, '3 ngày'], [7, '1 tuần']].map(function (h) { var b = el('button', { type: 'button', on: function (e) { e.stopPropagation(); ngay.value = iso(h[0]); ve(); } }, 'Thêm ' + h[1]); b._v = iso(h[0]); return b; });
    function ve() { var n = chon.filter(Boolean).length; ten.forEach(function (b, i) { b.setAttribute('aria-pressed', String(chon[i])); }); nhanh.forEach(function (b) { b.setAttribute('aria-pressed', String(b._v === ngay.value)); }); go.textContent = 'Giao lại cho ' + n + ' bé' + (ngay.value ? ', hạn ' + +ngay.value.slice(8) + '/' + +ngay.value.slice(5, 7) : ''); go.disabled = !n || !ngay.value; }
    ngay.value = iso(3); ngay.oninput = ve; ve();
    var hop = el('div', { class: 'pkt-gy pkt-han' }, [el('b', {}, 'Bé cần giao lại'), el('div', { class: 'hs', role: 'group', 'aria-label': 'Chọn bé' }, ten), el('b', {}, 'Hạn mới, tính từ hôm nay'), el('div', { class: 'hs', role: 'group', 'aria-label': 'Chọn nhanh hạn mới' }, nhanh), ngay, err, go]);
    go.onclick = function (e) {
      e.stopPropagation(); var K = be.filter(function (_, i) { return chon[i]; }); err.textContent = ''; go.disabled = true; go.textContent = 'Đang giao lại…';
      post({ type: 'giao_han', id: x.id, be: K.map(function (k) { return [k[4], k[5] || '']; }), due: ngay.value }).then(function (j) {
        if (!j.ok) { ve(); err.textContent = j.error === 'missing name' ? 'Phần gia hạn chưa được bật trên máy chủ.' : j.error || 'Chưa gia hạn được. Thử lại nhé.'; return; }
        [x].concat((AL && AL.items || []).filter(function (y) { return y !== x && y.id === x.id; })).forEach(function (y) {   /* danh sách có thể vừa tải lại lúc hộp đang mở */
          y.s.forEach(function (k) { if (!k[1] && K.some(function (q) { return q[4] === k[4] && (q[5] || '') === (k[5] || ''); })) k[6] = j.due; });
          y.due = Math.min.apply(null, y.s.filter(function (k) { return !k[1]; }).map(function (k) { return k[6] || y.due; })); y.at = j.at;
        });
        var s = staff(); put(SS, 'pkt-al', { gv: s.gv, at: Date.now(), d: AL }); badge(); tell(); if (!late(x)) c.classList.remove('late');
        var h = dm(j.due), tin = '📣 ' + x.lop + ' · Bài "' + x.t + '" được gia hạn đến ' + h + '. Các con ' + K.map(function (k) { return k[0]; }).join(', ') + ' làm bài ở link này nhé:\n' + linkBai(x), cp = el('button', { type: 'button', on: function (e) { e.stopPropagation(); copy(tin, cp); } }, '📋 Copy tin nhắn');
        hop.replaceChildren(el('p', { class: 'd', role: 'status' }, '✓ Đã giao lại cho ' + j.n + ' bé, hạn mới ' + h + '.' + (j.xong ? ' ' + j.xong + ' bé vừa làm xong nên không giao lại.' : '')), el('div', { class: 'tin' }, tin), cp);
      }, function () { ve(); err.textContent = 'Chưa kết nối được. Thử lại sau ít phút nhé.'; });
    };
    return hop;
  }
  /* ô lớp (giaovien/cls.js): hộp gia hạn các bài Cambridge quá hạn của lớp; id: chỉ một bài, be: chọn sẵn một bé */
  function tuAl() { var h = !AL && get(SS, 'pkt-al'), g = staff(); if (h && g && h.gv === g.gv) AL = h.d; return AL && AL.items || []; }
  function hanLop(lop, id, be) {
    var k = function (s) { return nvBo(s).replace(/\s+/g, ''); }, L = tuAl().filter(function (x) { return id ? x.id === id : !x.ot && late(x) && k(x.lop) === k(lop); }); addCss(); if (pan) closePan();
    var ds = el('div', { class: 'pkt-hs' }, L.length ? '' : el('p', { class: 'pkt-em' }, 'Lớp không còn bài Cambridge nào quá hạn.')), b = box([el('h3', {}, '⏰ Giao lại, gia hạn'), el('div', {}, lop + (id ? '' : ' · ' + L.length + ' bài Cambridge quá hạn')), timHan(L, ds, function (x) { return card(x, { be: be, form: L.length === 1 }); }), ds, el('div', { class: 'pkt-row' }, el('button', { class: 'pkt-b g', type: 'button', on: function () { b.close(); } }, 'Đóng'))]);
  }
  /* ô tìm (tên lớp, tên bé, tên bài, giáo viên; gõ không dấu cũng được) + danh sách bài; thẻ vẽ một lần nên đang chọn ngày dở không mất */
  function timHan(L, ds, ve1) {
    var the = [], so = 40, o = el('input', { type: 'search', placeholder: 'Tên lớp, tên bé hoặc tên bài', 'aria-label': 'Tìm bài quá hạn', autocomplete: 'off' }), bao = el('p', { role: 'status' });
    var chu = L.map(function (x) { return nvBo([x.lop, x.t, x.gv].concat(x.s.filter(function (k) { return !k[1]; }).map(function (k) { return [k[0], k[4], k[5]].join(' '); })).join(' ')); });
    function ve() {
      var q = nvBo(o.value).split(/\s+/).filter(Boolean), I = L.map(function (_, i) { return i; }).filter(function (i) { return q.every(function (w) { return chu[i].indexOf(w) >= 0; }); });
      bao.textContent = q.length ? (I.length ? 'Có ' + I.length + ' bài khớp.' : 'Không có bài quá hạn nào khớp. Cô thử gõ ngắn hơn nhé.') : ''; bao.hidden = !q.length;
      ds.replaceChildren.apply(ds, I.slice(0, so).map(function (i) { return the[i] || (the[i] = ve1(L[i])); }));
      if (I.length > so) ds.append(el('div', { class: 'pkt-tab' }, el('button', { type: 'button', on: function (e) { e.stopPropagation(); so += 40; ve(); } }, 'Xem thêm (' + (I.length - so) + ')')));
    }
    o.oninput = function () { so = 40; ve(); }; if (L.length) ve(); return L.length > 1 ? el('div', { class: 'pkt-tim' }, [o, bao]) : '';
  }
  var tabCh = 0;
  function closePan() { if (pan) { pan.remove(); pan = null; bl.setAttribute('aria-expanded', 'false'); } }
  function open() {
    if (pan) return closePan();
    var L = AL && AL.items || [], a = L.filter(late), w = L.filter(function (x) { return !late(x) && !(x.ot && x.s.some(function (k) { return k[1]; })) && x.s.some(function (k) { return !k[1]; }); }), f = L.filter(function (x) { return !x.ot && x.s.every(function (k) { return k[1]; }); }), sh = sheets();
    pan = el('div', { class: 'pkt-pan', role: 'dialog', 'aria-label': 'Thông báo' }, [el('h3', {}, '🔔 Thông báo')]);
    var seen = get(LS, 'pkt-seen') || [], hs = AL && AL.hs || [], sec = function (t, xs, fn) { if (xs.length) { pan.append(el('h4', {}, t + ' (' + xs.length + ')')); xs.slice(0, 40).forEach(function (x) { pan.append(fn(x)); }); } };
    if (AL && AL.off) pan.append(el('p', { class: 'pkt-em' }, 'Chưa tải được phần bài luyện thi.'));
    else if (!AL) pan.append(el('p', { class: 'pkt-em' }, 'Đang tải…'));
    var all = (staff() || {}).all, mo1 = gyY().filter(function (x) { return !gyG().some(function (g) { return g.y === x.id; }); })[0];
    if (AL && AL.lam) pan.append(ngay(seen));
    if (all) sec('💌 Góp ý của phụ huynh', gyY(), function (x) { return gyCard(x, seen.indexOf(gyId(x)) < 0 || gyG().some(function (g) { return g.y === x.id && g.tl && seen.indexOf(gyGid(g, 1)) < 0; }), x === mo1); });
    else sec('💌 Góp ý của phụ huynh gửi cô', gyG(), function (x) { return gyGvCard(x, seen.indexOf(gyGid(x)) < 0); });
    sec('🎓 Ôn thi Cambridge: kết quả của bé', onL(), function (x) { return onCard(x, seen.indexOf(onId(x)) < 0); });
    sec('📝 Phiếu nhận xét', pxL(), function (x) { return pxCard(x, seen.indexOf(pxId(x)) < 0); });
    sec('✍️ Bài viết chưa chữa', bvL(), function (x) { return bvCard(x, seen.indexOf(bvId(x)) < 0); });
    sec('🏆 Vinh danh học sinh', vdL(), function (x) { return vdCard(x, seen.indexOf('vd|' + x.id) < 0); });
    sec('🎟 Lớp Phụ Đạo', AL && AL.pd || [], function (x) { return pdCard(x, seen.indexOf(pdId(x)) < 0); });
    if (!(AL && AL.nv)) sec('👧 Văn phòng sửa thông tin học sinh', hs, function (x) { return hsCard(x, seen.indexOf(hsId(x)) < 0); });
    if (a.length) { var dsHan = el('div', {}); pan.append(el('h4', { id: 'pkt-tre' }, '⏰ Luyện thi: quá hạn, chưa làm (' + a.length + ')'), timHan(a, dsHan, function (x) { return card(x); }), dsHan); }
    sec('📚 Bài lesson plan: chưa nộp', sh, function (x) { return el('div', { class: 'pkt-n late' }, [el('strong', {}, x.lop + ' · ' + x.t), el('small', {}, 'Đã nộp ' + (x.n - x.miss.length) + '/' + x.n), el('p', { class: 'm' }, 'Chưa nộp: ' + x.miss.join(', ')), remind(x.lop, x.t, x.miss, x.u)]); });
    sec('🕒 Luyện thi: còn hạn', w, function (x) { return card(x); }); sec('✓ Luyện thi: đã làm đủ', f, function (x) { return card(x); });
    if (AL && !AL.off && !L.length && !sh.length && !hs.length && !bvL().length && !(AL.pd || []).length && !(all ? gyY() : gyG()).length && !vdL().length && !pxL().length && !AL.lam) pan.append(el('p', { class: 'pkt-em' }, 'Chưa có thông báo nào.'));
    if (AL && AL.sheet) pan.append(el('p', {}, el('a', { href: AL.sheet, target: '_blank', rel: 'noopener' }, 'Mở bảng thống kê luyện thi')));
    if (AL && AL.nv) {   /* hai tab: Học sinh (mọi thứ ở trên), Nhân viên */
      var A = el('div', {}), moc = get(LS, 'pkt-nv') || '', B = nvVe(moc), so = nvMoi(); while (pan.children[1]) A.append(pan.children[1]);
      if (hs.length) { var gocB = B; B = el('div', {}, [el('h4', {}, '👧 Sửa thông tin học sinh (' + hs.length + ')')].concat(hs.slice(0, 40).map(function (x) { return hsCard(x, seen.indexOf(hsId(x)) < 0); }))); B = el('div', {}, [gocB, B]); }
      var nut = ['👧 Học sinh', '👩‍💼 Nhân viên' + (so ? ' (' + so + ')' : '')].map(function (t, i) { return el('button', { type: 'button', on: function (e) { e.stopPropagation(); tabCh = i; doi(); } }, t); });
      var doi = function () { A.hidden = !!tabCh; B.hidden = !tabCh; nut.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === tabCh)); }); if (tabCh && nvL()[0]) { put(LS, 'pkt-nv', nvL()[0][0]); nut[1].textContent = '👩‍💼 Nhân viên'; badge(); } };
      pan.append(el('div', { class: 'pkt-tab' }, nut), A, B); doi();
    }
    document.body.append(pan); bl.setAttribute('aria-expanded', 'true');
    put(LS, 'pkt-seen', notices().slice(0, 600)); badge();
  }
  function tell() { document.dispatchEvent(new CustomEvent('pkt:items')); }   /* ô lớp (giaovien/cls.js) vẽ lại checklist bài Cambridge */
  function bell() {
    var s = staff(); if (!s || window.parent !== window && !window.PK_XEM) return; addCss(); if (!window.PKBe && !document.getElementById('xb-js')) document.head.append(el('script', { id: 'xb-js', src: ROOT + 'office/be.js?v=9' }));   /* PK_XEM: Dashboard xem màn hình giáo viên */
    if (!bl) {
      bl = el('button', { type: 'button', class: 'pkt-bell', 'aria-label': 'Thông báo', 'aria-expanded': 'false', on: open }, [el('b'), '🔔']);
      var z = document.querySelector('.zbar'); if (z) z.append(bl); else { bl.classList.add('fx'); document.body.append(bl); document.body.classList.add('pkt-fx'); }
      document.addEventListener('click', function (e) { if (pan && !pan.contains(e.target) && !bl.contains(e.target)) closePan(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePan(); });
      document.addEventListener('pkc:results', badge);
      setInterval(function () { if (!document.hidden && !pan) bell(); }, s.all ? 18e4 : 3e5);   /* trang mở sẵn: Dashboard, Văn phòng 3 phút xem lại 1 lần, giáo viên 5 phút */
    }
    var hit = get(SS, 'pkt-al'); if (hit && hit.gv === s.gv && Date.now() - hit.at < 12e4) { AL = hit.d; badge(); tell(); return; }
    post({ type: 'alerts' }).then(function (j) { AL = j.ok && j.items ? j : { off: 1 }; if (!AL.off) put(SS, 'pkt-al', { gv: s.gv, at: Date.now(), d: AL }); badge(); tell(); if (pan) { closePan(); open(); } }, function () { AL = { off: 1 }; if (pan) { closePan(); open(); } });
  }
  /* nút nhỏ trên trang quản lý; truoc(): việc làm trước khi mở hộp, ví dụ đóng hộp Assign homework */
  function nutCam(c, truoc) { return el('button', { type: 'button', class: 'pill pkt-cam', on: function () { if (truoc) truoc(); assign({ lop: c.lop }); } }, '🎓 Assign from Peekaboo Cambridge'); }
  window.PKTeach = { han: hanLop, nutCam: nutCam, tin: tin, ghi: ghi, px: pxL, xin: function () { return AL && AL.xin || []; }, items: function () { var h = !AL && get(SS, 'pkt-al'), g = staff(); return AL && AL.items || h && g && h.gv === g.gv && h.d.items || []; }, bell: bell, page: function () { bar(); bell(); }, assign: assign, nhac: nhac };
})();
