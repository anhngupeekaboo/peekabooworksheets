/* 🏆 Thanh vinh danh bên phải trang học sinh: bục 5 bạn cao nhất, hạng 6 đến 10, và bảng "Các bạn đang làm bài" tự cập nhật.
   Dữ liệu: Apps Script doGet ?buc=1 (bucTinh_). Chỉ có nickname và lớp, không có họ tên, không có điểm.
   Trang bài tập (assign.js nạp, data-nut): chỉ có nút, bé bấm mới mở và mới tải bảng; bé bắt đầu làm thì nút trốn, chấm điểm xong thì hiện lại (data-nut="bai").
   Máy tính rộng: thanh mở sẵn, trang nhường chỗ. Màn hình nhỏ: nút ở mép phải, bấm mới mở. Bé ẩn thì máy nhớ (localStorage pk-buc).
   Xem thử: đặt window.PKBUC_DATA trước khi nạp thì không gọi máy chủ. */
(function () {
  if (window.PKBuc || window !== window.top && !window.PKBUC_DATA) return; window.PKBuc = 1;
  var EP = window.PKA_ENDPOINT || 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec';
  var BOO = window.PKBUC_BOO || new URL('../theme/boo/', document.currentScript.src).href, RONG = 1200;
  var SCOOP = new URL('scoop.svg', document.currentScript.src).href;
  var NUT = document.currentScript.hasAttribute('data-nut');   /* trang làm bài: chỉ có nút, không tự mở, không màn chào */
  var LAMBAI = document.currentScript.getAttribute('data-nut') === 'bai', lam = false;
  var DANG = ['cool', 'love', 'wow', 'wink', 'cheer', 'cute', 'laugh', 'stars', 'fighting', 'giggle'];
  var css = '.bk{--n:#32469D;--n2:#1F2D6E;--y:#FFD204;--o:#C2410C;position:fixed;z-index:60;top:0;right:0;bottom:0;width:min(320px,88vw);background:#FFF9DE;color:#22264A;border-left:3px solid #F2E3A6;display:flex;flex-direction:column;font:600 15px/1.4 Nunito,"Trebuchet MS",sans-serif;transition:transform .25s,visibility .25s;box-sizing:border-box}' +
    '.bk *{box-sizing:border-box;min-width:0}.bk p,.bk h2,.bk h3,.bk ol,.bk ul{margin:0;padding:0}.bk[data-dong]{transform:translateX(100%);visibility:hidden}' +
    '.bk h2,.bk h3,.bk b{font-family:"Baloo 2",Nunito,sans-serif;font-weight:800;line-height:1.1}.bk button{font:800 14px/1.2 Nunito,sans-serif;min-height:40px;border:0;border-radius:999px;background:#fff;color:var(--n);padding:4px 12px;cursor:pointer}.bk button:hover{background:#FFF1C2}.bk :focus-visible,.bk-t:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.bk .dau{background:var(--y);padding:12px 14px 10px;flex:none}.bk .dau div{display:flex;align-items:center;gap:8px}.bk .dau img{width:46px}.bk .dau h2{flex:1;font-size:24px;color:var(--n)}' +
    '.bk .tab{gap:4px!important;flex-wrap:wrap;margin:8px 0 0;padding:0;border:0;border-radius:0;background:none;box-shadow:none}.bk .tab button{flex:1 1 30%;padding:4px 2px;font-size:12.5px;white-space:nowrap}.bk .cac{display:grid;gap:6px;padding:2px 0 12px;max-height:270px;overflow-y:auto}.bk .cac button{display:flex;align-items:center;gap:8px;width:100%;border-radius:16px;text-align:left;padding:6px 10px}.bk .cac img{width:40px;flex:none}.bk .cac span{flex:1}.bk .cac b{display:block;font-size:17px;color:var(--o);overflow-wrap:anywhere}.bk .cac small{font-size:12px;color:#5B5F80}.bk .sau{padding:6px 2px 8px}.bk .sau p{display:flex;gap:8px;align-items:baseline;font-size:13px;color:#5B5F80;padding:3px 0}.bk .sau i{flex:none;width:28px;text-align:center;font:800 16px/1 "Baloo 2",sans-serif;color:var(--n)}.bk .sau span{flex:1;font-weight:800;font-size:15px;color:var(--n2);overflow-wrap:anywhere}.bk .sau small{font-weight:600;font-size:12px;color:#5B5F80}.bk .khoa{max-height:340px}.bk .khoa>div{background:#fff;border-radius:16px;padding:7px 12px}.bk .khoa>div>div{display:flex;align-items:center;gap:8px}.bk .khoa>div>div b{font-size:19px}.bk .khoa strong{color:var(--n);font-size:14px}.bk .cac img.sc{width:46px}.bk .khoa p{display:flex;gap:8px;align-items:baseline;font-size:14px;color:#5B5F80;padding-top:3px}.bk .khoa p span{color:var(--n2);font-weight:800;overflow-wrap:anywhere}.bk .khoa p i{flex:none;width:40px;text-align:center;font:800 16px/1 "Baloo 2",sans-serif;color:var(--n)}.bk-c .kh{padding-bottom:22px}.bk-c .kh .hai{display:flex;justify-content:center;align-items:flex-end;gap:14px}.bk-c .kh .hai img{width:min(150px,34%);margin:0}.bk-c .kh strong{display:block;font:800 clamp(40px,11vw,68px)/1.1 "Baloo 2",Nunito,sans-serif;color:var(--o);overflow-wrap:anywhere}.bk-c .kh .ds{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;padding:10px 16px 0}.bk-c .kh .ds div{background:#fff;border-radius:14px;padding:6px}.bk-c .kh .ds b{color:var(--o)}.bk-c .kh p{margin:0;color:var(--n2)}.bk-c .kh .c{margin:6px 16px 0;font-size:18px}.bk-c .kh .hs{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 14px;margin-top:10px;background:none;padding:0}.bk-c .kh .h{font-size:20px;font-weight:800;overflow-wrap:anywhere}.bk-c .kh .h i{font:800 20px/1 "Baloo 2",sans-serif;color:var(--n);margin-right:6px}.bk-c .kh .ds .hs{margin-top:2px;gap:0 10px}.bk-c .kh .ds .h,.bk-c .kh .ds .h i{font-size:15px}.bk .sau.dai{max-height:236px;overflow-y:auto}.bk .sau p.toi{background:#FFE98A;padding:3px 6px 3px 2px;border-radius:12px}.bk .buc label{display:block;text-align:center;font-weight:800;color:var(--n)}.bk .buc select{margin-left:8px;min-height:40px;max-width:200px;border:2px solid var(--n);border-radius:14px;background:#fff;color:var(--n2);font:800 15px/1.2 Nunito,sans-serif;padding:4px 8px}.bk .hn{display:flex;gap:6px;margin-top:6px}.bk .hn button{flex:1;font-size:12.5px}.bk .ve{display:block;margin:0 auto 4px}.bk button[aria-pressed=true]{background:var(--n);color:#fff}' +
    '.bk .buc{padding:10px 10px 0;flex:none;border-bottom:3px solid #F2E3A6}.bk .ng{text-align:center;font-size:13px;color:#5B5F80}.bk ol{list-style:none;display:flex;align-items:flex-end;gap:4px;margin-top:6px!important}.bk ol li{flex:1;text-align:center}.bk ol img{width:48px;max-width:100%;display:block;margin:0 auto}' +
    '.bk ol b{display:block;font-size:15px;color:var(--n2);overflow-wrap:anywhere}.bk ol small{display:block;font-size:11px;line-height:1.2;color:#5B5F80;margin:1px 0 3px}.bk ol span{display:block;height:var(--h);background:var(--n);color:#fff;border-radius:10px 10px 0 0;font:800 20px/1 "Baloo 2",sans-serif;padding-top:6px}.bk ol span i{display:block;font:800 12px/1.2 Nunito,sans-serif;margin-top:3px}.bk ol .n1 span{background:var(--o)}' +
    '.bk ol .mon,.bk-c li .mon{display:flex;height:auto;min-height:0;background:none;color:var(--n2);padding:0;justify-content:center;gap:3px;margin:0 0 4px;animation:none}.bk .mon em,.bk-c .mon em{display:block;font-style:normal}.bk .mon .mb-i{display:block;width:24px;height:24px;margin:0}.bk-c .mon .mb-i{display:block;width:clamp(24px,6vw,38px);height:clamp(24px,6vw,38px);margin:0}.bk .mon u,.bk-c .mon u{display:block;text-decoration:none;font:800 12px/1.1 Nunito,sans-serif;color:#C2410C}.bk-c .mon u{font-size:clamp(12px,3vw,16px)}.bk .sau .mon{display:flex;flex:none;gap:6px;align-self:center}.bk .sau .mon em{display:flex;align-items:center;gap:1px}.bk .sau strong{font:800 14px/1.2 Nunito,sans-serif;color:var(--o);min-width:42px;text-align:right}.bk ol .n1 .mon,.bk-c .n1 .mon{background:none}' +
    '.nha{display:block;position:relative;font-style:normal;margin:0 auto;width:calc(min(57px,100%)*var(--p))}.nha svg{display:block;width:100%;height:auto}.nha u{position:absolute;right:-4px;top:-4px;text-decoration:none;background:#C2410C;color:#fff;border-radius:99px;padding:1px 5px;font:800 11px/1.3 Nunito,sans-serif}.bk .sau .nha{flex:none;align-self:center;margin:0 -2px;width:38px}.bk .sau .nha svg{width:calc(100%*var(--p));margin:0 auto}.bk-c .nha{width:calc(min(96px,100%)*var(--p))}' +
    '.bk ol mark,.bk-c li mark{display:block;background:#FFD204;color:var(--n2);border-radius:99px;font:800 12px/1.3 Nunito,sans-serif;padding:2px 4px;margin:4px 1px}.bk-c li mark{font-size:clamp(13px,3.6vw,18px);margin:6px 2px}' +
    '.bk .trong{text-align:center;padding:14px 8px 18px}.bk .trong img{width:92px;display:block;margin:0 auto 4px}' +
    '.bk .ct{display:flex;align-items:center;gap:8px;padding:8px 14px;flex:none}.bk .ct h3{flex:1;font-size:18px;color:var(--n)}.bk .chat{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:2px 12px 16px;list-style:none;min-height:120px}.bk .chat[hidden]{display:none}' +
    '.bk .chat li{display:flex;gap:8px;align-items:center;padding:7px 0;border-bottom:2px solid #F2E3A6}.bk .chat li.moi{animation:bk-moi 2.5s}@keyframes bk-moi{from{background:#FFD204}}.bk .chat img{width:34px;flex:none}.bk .chat div{flex:1;overflow-wrap:anywhere}.bk .chat b{color:var(--n);font-size:16px}.bk .chat small{color:#5B5F80;font-size:12px}.bk .chat p{font-size:14px;line-height:1.25}.bk .chat time{flex:none;width:58px;text-align:right;font-size:12px;line-height:1.2;color:#5B5F80}' +
    '.bk .ct p{font-size:12px;color:#5B5F80}.bk .ct p::before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#1E9E55;margin-right:5px}.bk .ct div{flex:1}' +
    '.bk-t{position:fixed;z-index:59;right:0;top:42%;border:3px solid #fff;border-right:0;border-radius:18px 0 0 18px;background:#32469D;color:#fff;font:800 14px/1.1 Nunito,sans-serif;padding:8px 6px;cursor:pointer;display:grid;justify-items:center;gap:6px}.bk-t img{width:34px}.bk-t span{writing-mode:vertical-rl}.bk-t[hidden]{display:none}@media(max-width:899px){.bk-t.bai span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.bk-t.bai{padding:5px 4px 5px 6px}}' +
    '.bk-c{--n:#32469D;--n2:#1F2D6E;--o:#C2410C;position:fixed;inset:0;z-index:70;display:grid;place-items:center;padding:16px;background:#1F2D6ED9;box-sizing:border-box;font:600 15px/1.35 Nunito,"Trebuchet MS",sans-serif;animation:bk-c .25s;transition:opacity .35s}.bk-c.het{opacity:0;pointer-events:none}.bk-c>div{position:relative;background:#FFF9DE;color:#22264A;border-radius:28px;width:min(680px,100%);max-height:100%;overflow:auto;box-sizing:border-box;text-align:center}.bk-c h2{font:800 clamp(28px,7vw,44px)/1.1 "Baloo 2",Nunito,sans-serif;color:var(--n);background:#FFD204;margin:0 0 14px;padding:18px 60px 14px;text-wrap:balance}.bk-c button{position:absolute;right:10px;top:10px;width:44px;height:44px;border:0;border-radius:50%;background:#fff;color:var(--n);font:800 24px/1 Nunito,sans-serif;cursor:pointer}' +
    '.bk-c ol{list-style:none;display:flex;align-items:flex-end;gap:clamp(4px,1.5vw,10px);margin:0;padding:0 clamp(8px,3vw,24px)}.bk-c li{flex:1;min-width:0}.bk-c img{width:min(96px,100%);display:block;margin:0 auto}.bk-c b{display:block;font:800 clamp(17px,4.4vw,26px)/1.1 "Baloo 2",Nunito,sans-serif;color:var(--n2);overflow-wrap:anywhere}.bk-c small{display:block;font-size:12px;line-height:1.2;color:#5B5F80;margin:2px 0 5px}.bk-c li span{display:block;box-sizing:border-box;background:var(--n);color:#fff;border-radius:14px 14px 0 0;font:800 30px/1 "Baloo 2",sans-serif;padding-top:9px;min-height:calc(var(--h)*1.7);animation:bk-len .5s ease-out}.bk-c li span i{display:block;font:800 13px/1.2 Nunito,sans-serif;margin-top:4px}.bk-c .n1 span{background:var(--o)}@keyframes bk-c{from{opacity:0}}@keyframes bk-len{from{min-height:58px}}@media print{.bk-c{display:none}}@media(prefers-reduced-motion:reduce){.bk-c,.bk-c li span{animation:none}}' +
    'html.bk-nut.bk-on .pka-gv{display:none!important}' +   /* nút 🔑 ở góc trên phải vài trang nằm đè lên nút Ẩn */
    '.bk-m{position:fixed;inset:0;z-index:59;background:#1F2D6E80;border:0;padding:0}.bk-m[hidden]{display:none}@media(min-width:' + RONG + 'px){html.bk-on body{padding-right:320px}html.bk-on .music{right:338px}.bk-m{display:none}}@media(max-height:620px){.bk{overflow-y:auto}.bk .chat{overflow:visible;flex:none}}@media print{.bk,.bk-t,.bk-m{display:none!important}html.bk-on body{padding-right:0}}@media(prefers-reduced-motion:reduce){.bk{transition:none}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { if (c != null) e.append(c); }); return e; }
  function nho(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} return null; }
  function boo(k) { return el('img', { src: BOO + k + '.png', alt: '' }); }
  function dang(s) { for (var h = 0, i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return DANG[h % DANG.length]; }
  function ng(s) { var p = s.split('-'); return +p[2] + '/' + +p[1]; }
  function lau(t) { var p = Math.max(0, Math.round((Date.now() - t) / 6e4)); return p < 2 ? 'vừa xong' : p < 60 ? p + ' phút trước' : p < 1440 ? Math.floor(p / 60) + ' giờ trước' : Math.floor(p / 1440) + ' ngày trước'; }
  /* lớp trên web viết hoa hết: "GRF MOVERS A31" → "GRF Movers A31" */
  function lop(s) { return String(s).split('·')[0].trim().split(/\s+/).map(function (w) { return /^(GRF|KET|PET|FCE|CAE|IELTS)$/i.test(w) || /\d/.test(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); }).join(' '); }
  var thu = new Date().getDay(), D = window.PKBUC_DATA || nho('pk-buc-d'), S = nho('pk-buc') || {};
  /* tuần chốt 16h thứ Bảy: từ lúc đó tới thứ Tư mở kết quả tuần vừa chốt, sau đó mở tuần này. Tới 16h ngày 2/1/2027 cộng dồn hai tuần (BUC_DON trong apps-script.gs) nên mở tuần này */
  var ky = (thu <= 3 || thu === 6 && new Date().getHours() >= 16) && Date.now() >= Date.UTC(2027, 0, 2, 9) ? 'tuanT' : 'tuan', loi = false, thg = null;
  var KY = [['tuan', 'Tuần này'], ['tuanT', 'Tuần trước'], ['thang', 'Tháng này'], ['quy', 'Quý này'], ['cac', 'Đã chốt'], ['khoa', 'Khóa học']];
  /* trang khác thêm bảng riêng vào thanh này (Vườn Boo: vườn, lớp, cân nặng): PKBUC_THEM = [{ k, t, lay(veLai) → Promise { ng, so, max, trong, truoc: [phần tử], ds: [x…] } }], x như bảng tuần, x[8] = hình riêng, x[9] = là mình, x[10] = hạng */
  var THEM = window.PKBUC_THEM || []; THEM.forEach(function (t) { KY.push([t.k, t.t]); });
  var st = el('style'); st.textContent = css; document.head.append(st);
  var tab = el('div', { class: 'tab', role: 'group', 'aria-label': 'Thời gian' }, KY.map(function (k) { var b = el('button', { type: 'button', 'data-k': k[0] }, [k[1]]); b.onclick = function () { ky = k[0]; thg = null; ve(); }; return b; }));
  var luc = el('p', {}, ['Tự cập nhật']), daCo = null, an = el('button', { type: 'button' }, ['Ẩn']), buc = el('div', { class: 'buc' }), chat = el('ul', { class: 'chat', id: 'bk-chat', tabindex: '0', 'aria-label': 'Các bạn đang làm bài' }), nut = el('button', { type: 'button', 'aria-controls': 'bk-chat' });
  var box = el('aside', { class: 'bk', 'aria-label': 'Vinh danh học sinh' }, [el('div', { class: 'dau' }, [el('div', {}, [boo('trophy'), el('h2', {}, ['Vinh danh']), an]), tab]), buc, el('div', { class: 'ct' }, [el('div', {}, [el('h3', {}, ['Các bạn đang làm bài']), luc]), nut]), chat]);
  var mo = el('button', { class: LAMBAI ? 'bk-t bai' : 'bk-t', type: 'button' }, [boo('trophy'), el('span', {}, ['Vinh danh'])]), man = el('button', { class: 'bk-m', type: 'button', 'aria-label': 'Đóng thanh vinh danh' });
  function rong() { return innerWidth >= RONG; }
  function dat(on, user) {
    if (on) box.removeAttribute('data-dong'); else box.setAttribute('data-dong', '');
    mo.hidden = on || lam; man.hidden = !on; document.documentElement.classList.toggle('bk-on', on);
    if (user) { if (rong()) { S.an = on ? 0 : 1; nho('pk-buc', S); } (on ? an : mo).focus({ preventScroll: true }); }
  }
  window.PKBuc = { mo: function (k) { if (k) { ky = k; thg = null; ve(); } dat(true, 1); if (NUT) tai(); } };
  mo.onclick = function () { dat(true, 1); if (NUT) tai(); }; an.onclick = man.onclick = function () { dat(false, 1); };
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !box.hasAttribute('data-dong') && box.contains(document.activeElement)) dat(false, 1); });
  nut.onclick = function () { S.chat = S.chat ? 0 : 1; nho('pk-buc', S); veChat(); };
  function trong(k, t) { return el('div', { class: 'trong' }, [boo(k), el('p', {}, [t])]); }
  /* tổng của bé ở x[5] ('' = không hiện số), hiện bằng gr cho giống cân nặng của Boo; bản lưu cũ chưa có x[5] thì cộng số bài. x[6] = các món thu hoạch [[loại 1 đến 10, số món]…] */
  function tong(x) { return x.length > 5 ? x[5] : x[2] + x[3] + x[4]; }
  function donVi() { return 'gr'; }
  /* hình món lấy từ PKMon (assign/mon-boo.js), nạp sau thanh này nên đợi có rồi mới vẽ */
  function monAn(x, toi) {
    var L = x[6] || [], o, lan = 0; if (!L.length) return null; o = el('span', { class: 'mon', role: 'img' });
    (function ve1() {
      var M = window.PKMon; if (!M) { if (lan++ < 40) setTimeout(ve1, 250); return; }
      o.setAttribute('aria-label', 'Thu hoạch: ' + L.map(function (m) { return M.chu(m[1], m[0]); }).join(', '));
      L.slice(0, toi).forEach(function (m) { o.append(el('em', {}, [M.hinh(m[0]), m[1] > 1 ? el('u', {}, ['×' + m[1]]) : null])); });
    })(); return o;
  }
  /* Boo bé đang nuôi, x[7] = cân nặng (gr): càng nặng càng mập, chưa nuôi là Boo sơ sinh; đã nuôi xong Boo đầu (2500gr) thì hiện Boo tròn và ×số Boo. Cỡ và mốc giống MUC trong assign/mon-boo.js. Bản lưu cũ chưa có cân nặng: hình Boo chung */
  function booNha(x, k) {
    var n = x[7]; if (x[8]) return el('em', { class: 'nha', style: '--p:1' }, [el('img', { src: x[8], alt: '' })]); if (typeof n !== 'number') return boo(k); var m = n >= 2500 ? 7 : [100, 300, 600, 1000, 1500, 1800, 2200].filter(function (g) { return n >= g; }).length, w = [74, 88, 102, 126, 154, 198, 198, 198][m], h = [80, 92, 98, 110, 118, 160, 160, 160][m], so = Math.floor(n / 2500) + 1, o = el('em', { class: 'nha', style: '--p:' + [.63, .7, .79, .89, 1, 1, 1, 1][m] });
    o.innerHTML = '<svg viewBox="' + (100 - w / 2) + ' ' + (166 - h) + ' ' + w + ' ' + h + '" aria-hidden="true"><image href="' + BOO + 'lon/' + (m + 1) + '.svg" x="-16" y="' + (m > 4 ? 0 : 14) + '" width="236" height="' + (m > 4 ? 166 : 152) + '"/></svg>'; if (so > 1) o.append(el('u', {}, ['×' + so])); return o;
  }
  /* bục tuần 5 bạn; tháng 3 bạn (tháng 12/2026 vẫn 5 bạn); quý 3 bạn, ghi thêm số Boo bé đang nuôi */
  function soBan(o) { return o.q || (o.th || o.kt || '') > '2026-12' ? 3 : 5; }
  function nuoi(x) { return typeof x[7] === 'number' ? 'Nuôi ' + (Math.floor(x[7] / 2500) + 1) + ' Boo' : ''; }
  function podium(ds, so, q) {
    var L = ds.slice(0, so || 5).map(function (x, i) { return { h: i + 1, k: x[0], l: lop(x[1]), n: tong(x), x: x }; });
    /* hạng 1 đứng giữa: 4 2 1 3 5 */
    return el('ol', {}, [4, 2, 1, 3, 5].map(function (h) {
      var x = L[h - 1]; if (!x) return null;
      var c = [x.x[2] && x.x[2] + ' worksheet', x.x[3] && x.x[3] + ' video', x.x[4] && x.x[4] + ' luyện thêm'].filter(Boolean).join(', ');
      return el('li', { class: 'n' + h, title: c, 'aria-label': 'Hạng ' + h + ': ' + x.k + ', ' + x.l + (x.n === '' ? '' : ', ' + x.n + donVi(x.x)) + (c ? ' (' + c + ')' : '') + (q && nuoi(x.x) ? ', ' + nuoi(x.x).toLowerCase() : '') }, (typeof x.x[7] === 'number' ? [el('b', {}, [x.k]), el('small', {}, [x.l]), monAn(x.x, 2), booNha(x.x)] : [boo(DANG[h - 1]), el('b', {}, [x.k]), el('small', {}, [x.l]), monAn(x.x, 2)]).concat([q && nuoi(x.x) ? el('mark', {}, [nuoi(x.x)]) : null, el('span', { style: '--h:' + [104, 84, 70, 56, 46][h - 1] + 'px' }, [String(h), x.n === '' ? null : el('i', {}, [x.n + donVi(x.x)])])]));
    }));
  }
  /* vừa mở web: bục hiện lớn 3 giây rồi tự thu vào thanh bên phải. Mỗi lần vào web một lần, chạm đâu cũng đóng được */
  var hetCho = Date.now() + 6000, daChao = false;
  document.addEventListener('pk:vao', function () { hetCho = Date.now() + 6000; chao(); });   /* đợi bé nhập tên xong (assign/vao-web.js) */
  function chao() {
    if (!window.PKVao && !NUT && !window.PKBUC_DATA && Date.now() < hetCho - 3000) { setTimeout(chao, 200); return; }   /* pop-up hỏi tên chưa nạp xong */
    var kc = kyChao(), o = kc && kc.o, xongK = D && (D.khoa || []).filter(function (k) { return k.moi; }) || []; if (daChao || NUT || document.querySelector('.vw') || !xongK.length && (!o || !o.ds.length) || Date.now() > hetCho) return;
    daChao = true;
    if (!xongK.length && kc.nho) { S.xem = S.xem || {}; S.xem[kc.nho] = o.den; nho('pk-buc', S); }
    try { if (!window.PKBUC_DATA && sessionStorage.getItem('pk-buc-c' + (xongK.length ? 'k' : ''))) return; sessionStorage.setItem('pk-buc-c', '1'); if (xongK.length) sessionStorage.setItem('pk-buc-ck', '1'); } catch (e) {}
    var x = el('button', { type: 'button', 'aria-label': 'Đóng' }, ['×']), c = el('div', { class: 'bk-c', role: 'dialog', 'aria-label': 'Vinh danh học sinh' }, [xongK.length ? el('div', {}, [chaoKhoa(xongK), x]) : el('div', {}, [el('h2', {}, ['Vinh danh ' + kc.t]), podium(o.ds, kc.so, kc.nho === 'q'), x])]);
    var dong = function () { c.classList.add('het'); setTimeout(function () { c.remove(); }, 400); };
    c.onclick = dong; document.body.append(c); setTimeout(dong, xongK.length || kc.nho ? 5000 : 3300);
  }
  /* tháng hoặc quý vừa chốt cùng tuần trước: lần vào đầu tiên chúc mừng quý, lần sau tới tháng, rồi mới tới tuần. Máy nhớ đã xem ở S.xem */
  function kyChao() {
    if (!D) return null; var xem = S.xem || {}, w = D.tuanT, q = D.quyT, t = D.thangT, vua = function (o, k) { return ky === 'tuanT' && w && o && o.ds && o.ds.length && o.den === w.den && xem[k] !== o.den; };
    if (vua(q, 'q')) return { o: q, t: tenQuy(q.q), so: 3, nho: 'q' };
    if (vua(t, 't')) { var th = t.den === '2027-01-02' ? '2026-12' : t.den.slice(0, 7); return { o: t, t: tenThang(th), so: soBan({ th: th }), nho: 't' }; }
    return D[ky] ? { o: D[ky], t: ky === 'tuan' ? 'tuần này' : 'tuần trước', so: 5 } : null;
  }
  function hangSau(x, i) { return el('p', x[9] ? { class: 'toi' } : {}, [el('i', {}, [String(x[10] || i)]), typeof x[7] === 'number' ? booNha(x) : null, el('span', {}, [x[0], ' ', el('small', {}, [lop(x[1])])]), monAn(x, 2), tong(x) === '' ? null : el('strong', {}, [tong(x) + donVi(x)])]); }
  function veThem(t) {
    if (buc.dataset.k !== t.k) buc.replaceChildren(trong('thinking', 'Boo đang xếp hạng…')); buc.dataset.k = t.k;
    t.lay(ve).then(function (o) {
      if (ky !== t.k) return; var so = o.so || 5, L = o.ds, s = L.slice(so, o.max || 10);
      buc.replaceChildren.apply(buc, [el('p', { class: 'ng' }, [o.ng])].concat(o.truoc || [], L.length ? [podium(L, so)] : [trong('fighting', o.trong || 'Chưa có bạn nào. Con làm bài đầu tiên nhé!')], s.length ? [el('div', { class: 'sau dai' }, s.map(function (x, i) { return hangSau(x, i + so + 1); }))] : []));
    }).catch(function () { if (ky === t.k) buc.replaceChildren(trong('thinking', 'Chưa tải được bảng này. Con bấm lại nhé.')); });
  }
  function ve() {
    [].forEach.call(tab.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.k === ky)); });
    var tm = THEM.filter(function (t) { return t.k === ky; })[0]; if (tm) { veThem(tm); return; } delete buc.dataset.k;
    if (D && ky === 'cac' && !thg) { veCac(); return; }
    if (D && ky === 'khoa') { veKhoa(); return; }
    var o = ky === 'cac' ? thg : D && D[ky]; if (!o) { buc.replaceChildren(trong('thinking', loi ? 'Chưa tải được bảng vinh danh. Con mở lại sau nhé.' : 'Boo đang đếm bài của các bạn…')); return; }
    if (ky === 'thang') o.kt = o.den === '2027-01-02' ? '2026-12' : o.den.slice(0, 7); var dq = !!o.q, so = /^tuan/.test(ky) ? 5 : soBan(o);
    buc.replaceChildren(el('p', { class: 'ng' }, [dq && !o.tu ? 'Vinh danh ' + tenQuy(o.q) : dq ? tenQuy(o.q).replace('q', 'Q') + ', từ ' + ng(o.tu) + ' đến ' + ng(o.den) : o.th ? 'Vinh danh ' + tenThang(o.th) : 'Từ ' + ng(o.tu) + ' đến ' + (/^tuan/.test(ky) && new Date(o.den + 'T12:00').getDay() === 6 ? '16h thứ Bảy ' : '') + ng(o.den)]));
    if (ky === 'cac') { var ve0 = el('button', { type: 'button', class: 've' }, ['Xem tháng, quý khác']); ve0.onclick = function () { thg = null; ve(); }; buc.prepend(ve0); }
    if (dq && !o.ds.length && D.tuan && D.tuan.tu < o.tu) { buc.append(trong('stars', tenQuy(o.q).replace('q', 'Q') + ' bắt đầu từ ' + ng(o.tu) + '. Boo cộng điểm 3 tháng, chọn 3 bạn cao nhất.')); return; }
    if (!o.ds.length) { buc.append(trong('fighting', 'Chưa có bạn nào. Con làm bài đầu tiên nhé!')); return; }
    buc.append(podium(o.ds, so, dq)); if (o.ds.length > so) buc.append(el('div', { class: 'sau' }, o.ds.slice(so, 10).map(function (x, i) { return hangSau(x, i + so + 1); })));
  }
  /* mỗi lớp học xong một khóa: hạng 1, 2, 3 của lớp, khóa mới xong nằm trên. k: { l: lớp, den: ngày kết khóa, moi, ds: [[tên, hạng, gr]] } */
  function hangK(k, h) { return k.ds.filter(function (x) { return x[1] === h; }); }
  function tenK(L) { return L.map(function (x) { return x[0]; }).join(', '); }
  function diemK(L) { return L.length && L[0][2] !== '' ? L[0][2] + 'gr' : ''; }
  function veKhoa() {
    var C = D.khoa || []; if (!C.length) { buc.replaceChildren(trong('stars', 'Lớp nào học xong khóa, 3 bạn cao nhất sẽ có tên ở đây.')); return; }
    buc.replaceChildren(el('p', { class: 'ng' }, ['Top 3 của từng lớp khi hết khóa']), el('div', { class: 'cac khoa' }, C.map(function (k) {
      return el('div', {}, [el('small', {}, [el('strong', {}, [lop(k.l)]), ' kết khóa ' + ng(k.den)]), el('div', {}, [boo('trophy'), el('span', {}, [el('b', {}, [tenK(hangK(k, 1))]), el('small', {}, [diemK(hangK(k, 1))])]), el('img', { src: SCOOP, alt: 'Được múc scoops', class: 'sc' })])].concat([2, 3].map(function (h) {
        var L = hangK(k, h); return L.length ? el('p', {}, [el('i', {}, [String(h)]), el('span', {}, [tenK(L)]), diemK(L)]) : null;
      })));
    })));
  }
  /* khóa vừa xong (ngày kết khóa và 2 ngày sau): trang chủ và Góc tự học chúc mừng 3 bạn cao nhất của lớp, hạng 1 to nhất, thay cho bục tuần */
  function chaoKhoa(L) {
    var mot = L.length === 1, hai = function (k) { return [2, 3].map(function (h) { var a = hangK(k, h); return a.length ? el('p', { class: 'h' }, [el('i', {}, [String(h)]), tenK(a)]) : null; }); };
    return el('div', { class: 'kh' }, [el('h2', {}, [mot ? 'Vinh danh khóa ' + lop(L[0].l) : 'Vinh danh khóa học']), el('div', { class: 'hai' }, [boo('trophy'), el('img', { src: SCOOP, alt: '' })]),
      mot ? el('div', {}, [el('strong', {}, [tenK(hangK(L[0], 1))]), el('p', { class: 'c' }, [hangK(L[0], 1).length === 1 ? 'Hạng 1, được múc scoops' : 'Cùng hạng 1, được múc scoops']), el('div', { class: 'hs' }, hai(L[0]))])
        : el('div', { class: 'ds' }, L.slice(0, 6).map(function (k) { return el('div', {}, [el('small', {}, [lop(k.l)]), el('b', {}, [tenK(hangK(k, 1))]), el('div', { class: 'hs' }, hai(k))]); })), mot ? null : el('p', { class: 'c' }, ['Bạn hạng 1 mỗi lớp được múc scoops'])]);
  }
  function tenThang(t) { return 'tháng ' + +t.slice(5) + '/' + t.slice(0, 4); }
  function tenQuy(q) { return 'quý ' + q.slice(6) + '/' + q.slice(0, 4); }
  /* các quý và tháng đã chốt: bạn cao nhất từng kỳ, bấm để xem đủ các bạn */
  function veCac() {
    var C = (D.cacQ || []).concat(D.cac || []); if (!C.length) { buc.replaceChildren(trong('stars', 'Hết tháng này, Boo sẽ lưu tên các bạn cao nhất ở đây.')); return; }
    buc.replaceChildren(el('p', { class: 'ng' }, ['Bạn cao nhất từng quý, từng tháng']), el('div', { class: 'cac' }, C.map(function (t) {
      var x = t.ds[0], b = el('button', { type: 'button' }, [boo('trophy'), el('span', {}, [el('small', {}, [t.q ? tenQuy(t.q).replace('q', 'Q') : tenThang(t.th).replace('t', 'T')]), el('b', {}, [x[0]]), el('small', {}, [lop(x[1]) + (tong(x) === '' ? '' : ', ' + tong(x) + donVi(x))])]), 'Xem']);
      b.onclick = function () { thg = t; ve(); }; return b;
    })));
  }
  function veChat() {
    /* bé có hạng trong tuần đã ở trên bục; danh sách này dành cho các bé còn lại, ai mới làm thì lên trước */
    var top = {}; (D && D.tuan ? D.tuan.ds : []).forEach(function (x) { top[x[0] + '|' + lop(x[1])] = 1; });
    var c = (D && D.chat || []).filter(function (x) { return !top[x[0] + '|' + lop(x[1])]; }).slice(0, 40), co = {}; if (D && D.luc) luc.textContent = 'Cập nhật lúc ' + D.luc.slice(0, 5); chat.hidden = !!S.chat; nut.textContent = S.chat ? 'Hiện' : 'Ẩn'; nut.setAttribute('aria-expanded', String(!S.chat));
    chat.replaceChildren.apply(chat, c.length ? c.map(function (x) {
      var v = x[2] === 'v', t = v ? 'đã nộp ' + (x[4] > 1 ? x[4] + ' video ' : 'video ') + (x[3] && x[3] !== 'Khác' ? x[3] : '') : 'đã làm ' + x[4] + ' bài ' + x[3];
      var k = x[0] + x[1] + x[2] + x[3] + x[5]; co[k] = 1;
      return el('li', daCo && !daCo[k] ? { class: 'moi' } : {}, [boo(v ? 'camera' : dang(x[0] + x[1])), el('div', {}, [el('p', {}, [el('b', {}, [x[0]]), ' ', el('small', {}, [lop(x[1])])]), el('p', {}, [t.trim()])]), el('time', {}, [lau(x[5])])]);
    }) : [el('li', {}, [boo('wink'), el('div', {}, [D ? 'Chưa có bạn nào làm bài. Con làm trước nhé!' : 'Boo đang tìm các bạn…'])])]);
    if (D) daCo = co;
  }
  function tai() {
    if (window.PKBUC_DATA) return;
    fetch(EP + '?buc=1').then(function (r) { return r.json(); }).then(function (j) { if (!j.ok) throw 0; D = j; nho('pk-buc-d', j); ve(); veChat(); chao(); }).catch(function () { loi = true; ve(); });
  }
  /* trang bài tập: bé bấm, gõ, nghe thì nút trốn để không che bài và không làm bé mất tập trung; chấm điểm xong hoặc ra màn hình chọn bài thì hiện lại */
  function canLam() {
    var dat1 = function (v) { lam = v; mo.hidden = v || !box.hasAttribute('data-dong'); }, tab = function () { return /^#\/t\/.*\/(p|full)\b/.test(location.hash); }; dat1(tab());
    ['click', 'input', 'play'].forEach(function (k) { document.addEventListener(k, function (e) { if (!lam && e.isTrusted && !(e.target.closest && e.target.closest('a[href],.vw,.bk,.bk-t,.bk-m,.bk-c,.bc,[class*="vw-"],[class*="qg-"],[class*="pka-"]'))) dat1(true); }, true); });
    ['pk:score', 'pk:xong'].forEach(function (k) { document.addEventListener(k, function () { dat1(false); }); });
    addEventListener('hashchange', function () { dat1(tab()); });
  }
  function len() {
    if (NUT) document.documentElement.classList.add('bk-nut');
    document.body.append(man, mo, box); ve(); veChat(); dat(rong() && !S.an && !NUT); if (window.PKBUC_DATA) chao(); if (!NUT) tai(); if (LAMBAI) canLam();
    setInterval(function () { if (!document.hidden && !box.hasAttribute('data-dong')) tai(); }, 12e4);
    var r = rong(); addEventListener('resize', function () { if (rong() !== r) { r = rong(); dat(r && !S.an && !NUT); } });
  }
  if (document.body && document.readyState !== 'loading') len(); else document.addEventListener('DOMContentLoaded', len);
})();
