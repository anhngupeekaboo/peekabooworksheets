/* 🤓 BOO BIẾT TUỐT: nút Boo ở góc trái dưới. Gõ câu hỏi, Boo trả lời bằng bong bóng chat nổi ở góc, không mở khung che trang. Thay cho mục ❓ Hướng dẫn trên menu (cô chốt 28/12). Hỏi "Có gì mới?" thì Boo liệt kê các việc có nhãn moi.
   PKBooHoi({ viec, goi, chao, hs }) trả về { mo(câu), dong(), go() }
     viec = [{ x: [mascot, tên việc, [bước], { moi, tu }], nhom, noi }]  noi: '' = làm được ngay trang này, có chữ = tên trang khác
            nhân viên: PKHD.data('tong' | 'van-phong' | 'giao-vien') (office/huong-dan.js); học sinh: PKBooHoi.tuNhom(PKHD_HS) (tro-ly/hs.js)
     goi  = các câu gợi ý lúc mới mở; chao = lời chào; hs = 1: xưng "con", kẹt thì chỉ số hotline
   Boo tìm trong phần Hướng dẫn ngay trên máy: câu hỏi không gửi đi đâu, không dùng AI. Boo chưa biết thì nói chưa biết, không đoán.
   Thêm câu trả lời: thêm việc vào office/huong-dan.js hoặc tro-ly/hs.js. Từ hay gõ khác tên việc thì ghi vào "tu". */
(function () {
  if (window.PKBooHoi) return;
  var IMG = new URL('../theme/boo/', document.currentScript.src).href;
  var CSS = '.bh,.bh *,.bh-n,.bh-n *{box-sizing:border-box;min-width:0}.bh[hidden],.bh [hidden],.bh-n[hidden],html.pks-on:not(.pks-lp) .bh,html.pks-on:not(.pks-lp) .bh-n{display:none!important}.bh button,.bh-n{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.bh button:focus-visible,.bh-n:focus-visible,.bh input:focus-visible{outline:3px solid #F7921D;outline-offset:2px}' +
    '.bh-n{position:fixed;left:calc(8px + env(safe-area-inset-left));bottom:calc(8px + var(--bh-ne,0px) + env(safe-area-inset-bottom));z-index:52;width:92px;text-align:center;font:800 12.5px/1.2 "Baloo 2",Nunito,system-ui,sans-serif}.bh-n img,.bh .bh-x img{display:block;width:54px;height:54px;object-fit:contain;padding:5px 4px 7px;background:#FFD204;border:2.5px solid #33479C;border-radius:50%;box-shadow:0 4px 12px #22264a4d}.bh-n img{margin:0 auto -7px;transition:transform .2s}.bh-n:hover img{transform:translateY(-3px) rotate(-4deg)}.bh-n span{position:relative;display:inline-block;background:#33479C;color:#fff;border:2px solid #fff;border-radius:99px;padding:2px 8px;white-space:nowrap}' +
    /* không có khung: bong bóng nổi ngay trên góc trái, chỗ trống giữa các bong bóng vẫn bấm được trang bên dưới */
    '.bh{position:fixed;left:calc(8px + env(safe-area-inset-left));bottom:calc(8px + var(--bh-ne,0px) + env(safe-area-inset-bottom));z-index:60;width:330px;max-width:calc(100vw - 16px);display:flex;flex-direction:column;pointer-events:none;font:600 15px/1.42 Nunito,system-ui,sans-serif;color:#22264A;text-align:left}.bh button,.bh-f,.bh-b,.bh-c{pointer-events:auto}' +
    '.bh-l{max-height:min(400px,calc(var(--bh-cao,100dvh) - 150px - var(--bh-ne,0px)));overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;padding:14px 10px 14px 4px;display:flex;flex-direction:column;gap:9px;-webkit-mask:linear-gradient(#0000,#000 14px);mask:linear-gradient(#0000,#000 14px)}.bh-l::-webkit-scrollbar{display:none}.bh-l:focus{outline:0}.bh-b,.bh-c{position:relative;flex:none;border-radius:18px;padding:9px 13px;overflow-wrap:anywhere;box-shadow:0 3px 12px #22264a33}' +
    '.bh-b{align-self:flex-start;max-width:96%;background:#fff;border:2px solid #33479C}.bh-b:after{content:"";position:absolute;left:18px;bottom:-8px;width:12px;height:12px;background:#fff;border:solid #33479C;border-width:0 2px 2px 0;transform:rotate(45deg) skew(12deg,12deg)}.bh-c{align-self:flex-end;max-width:84%;background:#33479C;color:#fff;border:2px solid #fff;border-bottom-right-radius:4px}.bh-b p{margin:0}' +
    '.bh-b h3{margin:0 0 7px;font:800 17px/1.2 "Baloo 2",Nunito,sans-serif;color:#33479C}.bh-b h3 small{display:block;font:700 13px/1.3 Nunito,sans-serif;color:#5B5F80}' +
    '.bh ol{list-style:none;margin:0;padding:0;counter-reset:b}.bh li{counter-increment:b;position:relative;margin:0;padding:0 0 0 29px;min-height:22px}.bh li+li{margin-top:7px}.bh li b{color:#33479C;font-weight:800}.bh li:before{content:counter(b);position:absolute;left:0;top:0;width:22px;height:22px;border-radius:50%;background:#33479C;color:#fff;font:800 13px/22px "Baloo 2",Nunito,sans-serif;text-align:center}.bh li.o{background:#FFF1C2;border-radius:10px;box-shadow:0 0 0 4px #FFF1C2}' +
    '.bh-k,.bh-g{display:flex;flex-wrap:wrap;gap:6px}.bh-k{margin-top:10px}.bh-g{flex:none}.bh .bh-k button,.bh .bh-g button{border:2px solid #33479C;border-radius:18px;background:#fff;color:#33479C;font-weight:800;font-size:14px;line-height:1.25;padding:6px 12px;min-height:40px;display:inline-flex;align-items:center}.bh-l>.bh-g button{box-shadow:0 3px 10px #22264a26}.bh .bh-k button.s{background:#33479C;color:#fff}.bh .bh-g button:hover,.bh .bh-k button:not(.s):hover{background:#FFF1C2}' +
    '.bh-f{flex:none;display:flex;align-items:center;gap:7px;pointer-events:none}.bh-f>*{pointer-events:auto}.bh .bh-x{position:relative;flex:none}.bh .bh-x i{position:absolute;right:-3px;top:-3px;width:22px;height:22px;border-radius:50%;background:#C2410C;color:#fff;border:2px solid #fff;font:800 11px/18px Nunito,sans-serif;text-align:center}.bh-o1{flex:1;position:relative;display:flex}.bh-o1 input{flex:1;width:100%;height:46px;margin:0;border:2px solid #33479C;border-radius:99px;padding:0 50px 0 16px;background:#fff;color:#22264A;font:700 16px Nunito,sans-serif;box-shadow:0 4px 12px #22264a33}.bh-o1 input::placeholder{color:#5B5F80;opacity:1}.bh .bh-o1 button{position:absolute;right:4px;top:4px;width:38px;height:38px;border-radius:50%;background:#C2410C;color:#fff;font:800 20px/38px Nunito,sans-serif;text-align:center}' +
    '.bh-o{outline:4px solid #F7921D!important;outline-offset:3px!important;border-radius:14px}' +
    '@media(prefers-reduced-motion:no-preference){.bh-b,.bh-c,.bh-l>.bh-g{animation:bhB .22s ease-out;transform-origin:20px 100%}}@keyframes bhB{from{transform:translateY(8px) scale(.94);opacity:0}}@media print{.bh,.bh-n{display:none!important}}';
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) { if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); } (k || []).forEach(function (c) { if (c != null) e.append(c); }); return e; }
  function boo(n) { return el('img', { src: IMG + n + '.png', alt: '' }); }
  function dam(t) { return t.split('**').map(function (c, i) { return i % 2 ? el('b', {}, [c]) : c; }); }   /* **chữ** = tên nút */
  function gon(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }

  function dau(t) { return String(t || '').normalize('NFC').toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean); }

  /* ---------- tìm việc hợp với câu hỏi ---------- */
  var BO = {}; 'cach lam sao o dau the nao nhu huong dan bam vao muon cho minh em co chi boo oi la gi de thi phai duoc khong a nha nhe voi di va cua toi ban giup can hoi biet chua mot cac nhung nay kia do roi thay hien con ma tu web trang nut buoc nhu nao bang ra len xem mo'.split(' ').forEach(function (w) { BO[w] = 1; });
  function lech1(a, b) {   /* gõ sai một chữ cái, chỉ xét từ dài */
    if (a.length < 5 || b.length < 5 || Math.abs(a.length - b.length) > 1) return false;
    for (var i = 0; i < a.length && a[i] === b[i];) i++;
    return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
  }
  function may(viec) {
    var K = viec.map(function (v) { return { v: v, a: dau(v.x[1] + ' ' + v.x[2].join(' ')), t: gon(v.x[1] + ' ' + (v.x[3] && v.x[3].tu || '')).split(' '), s: gon(v.x[2].join(' ')).split(' '), c: ' ' + gon(v.x[1]) + ' | ' + gon(v.x[3] && v.x[3].tu) + ' ', d: ' ' + gon(v.x[2].join(' ')) + ' ' }; }), df = {};
    K.forEach(function (k) { var co = {}; k.t.concat(k.s).forEach(function (w) { if (!co[w]) { co[w] = 1; df[w] = (df[w] || 0) + 1; } }); });
    var hiem = function (w) { return Math.log(1 + K.length / (df[w] || .5)); };
    return function (cau) {
      var W = gon(cau).split(' ').filter(Boolean), w = W.filter(function (x) { return !BO[x]; }); if (!w.length) w = W.filter(function (x) { return /^(xem|mo|len|tu|trang)$/.test(x); }); if (!w.length) return [];
      var cap = W.slice(1).map(function (x, i) { return [W[i], x]; }).filter(function (c) { return !BO[c[0]] && !BO[c[1]]; }), CD = {}, tong = w.reduce(function (n, x) { return n + hiem(x); }, 0);
      dau(cau).forEach(function (x) { var g = gon(x); if (g !== x.replace(/đ/g, 'd')) CD[g] = x; });   /* chữ có dấu: "quà" khác "quả" */
      return K.map(function (k) {
        var d = 0, trung = 0;
        w.forEach(function (x) {
          var h = hiem(x), n = k.t.indexOf(x) >= 0 ? 3 : k.t.some(function (y) { return lech1(x, y); }) ? 2 : k.s.indexOf(x) >= 0 ? 1 : k.s.some(function (y) { return lech1(x, y); }) ? .6 : 0;
          if (n && CD[x]) { var cung = k.a.filter(function (y) { return gon(y) === x; }); if (cung.length && cung.indexOf(CD[x]) < 0) n *= .2; }
          d += n * h; if (n) trung += h * (n >= 2 ? 1 : .6);
        });
        cap.forEach(function (c) { var g = ' ' + c.join(' ') + ' '; if (k.c.indexOf(g) >= 0) d += 5; else if (k.d.indexOf(g) >= 0) d += 1.5; });   /* "điểm danh" khác "vinh danh" */
        return { v: k.v, d: d / tong * (k.v.noi ? .75 : 1), p: trung / tong };
      }).filter(function (k) { return k.p >= .45 && k.d >= 1; }).sort(function (a, b) { return b.d - a.d; });
    };
  }

  /* nút trên trang có tên trùng chữ đậm ở bước đầu: Boo bấm giúp hoặc khoanh lại */
  function timNut(v) {
    if (v.noi || document.documentElement.classList.contains('pks-on')) return null;   /* đang mở lesson plan phủ kín: menu nằm phía sau */
    var m = /\*\*(.+?)\*\*/.exec(v.x[2][0]), t = m && gon(m[1]); if (!t) return null;
    return [].filter.call(document.querySelectorAll('header a,header button,[data-pktabs] button,.flt button'), function (b) { return gon(b.textContent).replace(/ \d+$/, '') === t; })[0] || null;
  }

  window.PKBooHoi = function (o) {
    if (!document.getElementById('bh-css')) { var st = el('style', { id: 'bh-css' }); st.textContent = CSS; document.head.append(st); }
    var tim = may(o.viec), cuoi = null, con = o.hs ? 'con' : 'mình';
    var log = el('div', { class: 'bh-l', role: 'log', 'aria-live': 'polite', 'aria-label': 'Trò chuyện với Boo', tabindex: '-1' });
    var nhap = el('input', { id: 'bh-hoi', type: 'text', autocomplete: 'off', enterkeyhint: 'send', maxlength: 160, 'aria-label': 'Câu hỏi cho Boo', placeholder: o.hs ? 'Con cần Boo giúp gì?' : 'Hỏi cách làm một việc' });
    var f = el('form', { class: 'bh-f', onsubmit: function (e) { e.preventDefault(); var q = nhap.value.trim(); if (!q) return; nhap.value = ''; hoi(q); } }, [
      el('button', { type: 'button', class: 'bh-x', 'aria-label': 'Đóng Boo Biết Tuốt', onclick: dong }, [boo('bietuot'), el('i', { 'aria-hidden': 'true' }, ['✕'])]),
      el('span', { class: 'bh-o1' }, [nhap, el('button', { type: 'submit', 'aria-label': 'Hỏi' }, ['↑'])])]);
    var hop = el('section', { class: 'bh', role: 'dialog', 'aria-label': 'Boo Biết Tuốt', hidden: '', onkeydown: function (e) { if (e.key === 'Escape') { e.stopPropagation(); dong(); } } }, [log, f]);
    var nut = el('button', { type: 'button', class: 'bh-n', 'aria-haspopup': 'dialog', onclick: function () { mo(); } }, [boo('bietuot'), el('span', {}, ['Boo Biết Tuốt'])]);
    document.body.append(nut, hop);

    function them(e) { if (e.className === 'bh-c') log.querySelectorAll(':scope>.bh-g').forEach(function (g) { g.remove(); });   /* hỏi câu mới thì cất gợi ý cũ */
      log.append(e); log.scrollTop = e.classList.contains('r') ? e.offsetTop - log.offsetTop - 12 : log.scrollHeight; return e; }
    function noi(t, k, r) { return them(el('div', { class: 'bh-b' + (r ? ' r' : '') }, [el('p', {}, [t])].concat(k || []))); }
    function cauHoi(L) { return el('div', { class: 'bh-g', style: 'margin-top:10px' }, L.map(function (t) { return el('button', { type: 'button', onclick: function () { hoi(t); } }, [t]); })); }
    function chao() { noi(o.chao); var g = cauHoi(o.goi); g.removeAttribute('style'); them(g); }
    function viecNut(L) { return el('div', { class: 'bh-g', style: 'margin-top:10px' }, L.map(function (v) { return el('button', { type: 'button', onclick: function () { them(el('div', { class: 'bh-c' }, [v.x[1]])); tra(v); } }, [v.x[1] + (v.noi ? ' (' + v.noi + ')' : '')]); })); }
    /* câu trả lời: tên việc, các bước, nút mở giúp */
    function tra(v, buoc) {
      cuoi = v; var n = timNut(v), K = [];
      if (n) K.push(el('button', { type: 'button', class: 's', onclick: function () { moGiup(n); } }, ['Mở giúp ' + con]));
      K.push(el('button', { type: 'button', onclick: function () { ket(); } }, ['Không thấy nút']));
      var khac = o.viec.filter(function (y) { return y !== v && y.nhom === v.nhom && y.noi === v.noi; }).slice(0, 2);
      them(el('div', { class: 'bh-b r' }, [el('h3', {}, [v.x[1], v.noi ? el('small', {}, ['Làm ở trang ' + v.noi]) : null]),
        el('ol', {}, v.x[2].map(function (t, i) { return el('li', { class: buoc === i ? 'o' : null }, dam(t)); })), el('div', { class: 'bh-k' }, K)]));
      if (khac.length && buoc == null) { var g = el('div', { class: 'bh-g' }, khac.map(function (y) { return el('button', { type: 'button', onclick: function () { them(el('div', { class: 'bh-c' }, [y.x[1]])); tra(y); } }, [y.x[1]]); })); log.append(g); log.scrollTop = g.previousSibling.offsetTop - log.offsetTop - 12; }
    }
    function moGiup(n) {
      if (innerWidth <= 640) dong(); var g = n.closest('.pd-gr'); n.click(); n.scrollIntoView({ block: 'nearest', inline: 'center' });
      var e = g && g.firstChild || n; e.classList.add('bh-o'); setTimeout(function () { e.classList.remove('bh-o'); }, 3500);
      noi('Boo mở rồi nè. ' + (o.hs ? 'Con' : 'Mình') + ' làm tiếp từ bước ' + (cuoi && cuoi.x[2].length > 1 ? '2' : '1') + ' nhé.');
    }
    function ket() {
      them(el('div', { class: 'bh-c' }, ['Không thấy nút'])); noi(o.hs ? 'Con thử lần lượt nhé:' : 'Mình thử lần lượt nhé:', [el('ol', { style: 'margin-top:10px' }, (o.hs ?
        ['Kéo trang lên đầu, xem lại thanh menu.', 'Tải lại trang.', 'Vẫn chưa thấy thì nhờ ba mẹ gọi **0888 545 159**.'] :
        ['Kéo lên đầu trang. Trên điện thoại, vuốt ngang hoặc mở các nhóm ▾ trên menu.', 'Tải lại trang rồi đăng nhập lại.', 'Vẫn chưa thấy: tài khoản này có thể chưa được mở mục đó, nhắn quản lý giúp Boo.']).map(function (t) { return el('li', {}, dam(t)); }))], 1);
    }
    function hoi(q) {
      them(el('div', { class: 'bh-c' }, [q])); var g = gon(q), m;
      if (cuoi && (m = /\bbuoc (\d|mot|hai|ba)\b/.exec(g))) { var i = ({ mot: 1, hai: 2, ba: 3 }[m[1]] || +m[1]) - 1; if (cuoi.x[2][i]) return tra(cuoi, i); return noi('Việc này chỉ có ' + cuoi.x[2].length + ' bước thôi nè.'); }
      if (cuoi && /(khong|chua|ko|k) (thay|co|bam duoc|tim thay)( nut| muc)?$|(khong|chua|ko) (thay|tim thay) (nut|muc)/.test(g)) { log.lastChild.remove(); return ket(); }
      if (/^(cam on|cam un|thank|thanks|ok|oke|da|duoc roi|xong roi|hieu roi)\b/.test(g) && g.split(' ').length < 5) return noi(o.hs ? 'Không có gì nè. Chúc con học vui!' : 'Không có gì nè. Cần gì cứ hỏi Boo nhé!');
      if (/^(hi|hello|chao|alo|hey|boo|boo oi|e boo)( boo| ban| em)?$/.test(g)) return chao();
      if (/\b(co|xem|tinh nang|viec)\b.*\bmoi\b( khong| chua| the| vay)?$/.test(g) && !/\b(them|tao|lop|be|hoc sinh)\b/.test(g)) { cuoi = null; return noi('Các việc mới trên web nè:', [viecNut(o.viec.filter(function (v) { return !v.noi && v.x[3] && v.x[3].moi; }))], 1); }
      var L = tim(q); if (!L.length) { cuoi = null; return noi('Câu này Boo chưa biết. ' + (o.hs ? 'Con thử nói ngắn hơn, hoặc gọi 0888 545 159 nhé.' : 'Mình thử gõ tên việc ngắn hơn, ví dụ:'), [cauHoi(o.goi.slice(0, 3))]); }
      /* hai việc điểm sát nhau hoặc câu hỏi quá chung: hỏi lại thay vì đoán */
      var gan = L.filter(function (x) { return x.d >= L[0].d * .86; });
      if (gan.length > 1) return noi('Có mấy việc gần giống nhau. ' + (o.hs ? 'Con' : 'Mình') + ' cần việc nào?', [viecNut(gan.slice(0, 5).map(function (x) { return x.v; }))]);
      tra(L[0].v);
    }
    function mo(q) { ne(); hop.hidden = false; nut.hidden = true; if (!log.firstChild) chao(); if (q) hoi(q); if (innerWidth > 640) nhap.focus({ preventScroll: true }); else log.focus({ preventScroll: true }); }
    function dong() { hop.hidden = true; nut.hidden = false; nut.focus({ preventScroll: true }); }
    /* bàn phím điện thoại mở lên: ô hỏi và bong bóng nằm ngay trên bàn phím */
    var V = window.visualViewport;
    function phim() { var k = innerHeight - V.height - V.offsetTop; hop.style.bottom = k > 80 ? k + 8 + 'px' : ''; hop.style.setProperty('--bh-cao', k > 80 ? V.height + 'px' : '100dvh'); log.scrollTop = log.scrollHeight; }
    if (V) V.addEventListener('resize', phim);
    /* góc trái đã có nút ← (assign/back.js) và thẻ tên bé (assign/vao-web.js): nút Thoát (assign/assign.js): Boo đứng ngay phía trên */
    function ne() {
      var c = 0; document.querySelectorAll('.pk-bk,.vw-k,.pka-gv,.pka-out,.pka-out2').forEach(function (x) { var k = x.getBoundingClientRect(); if (k.height && k.left < 110 && k.top > innerHeight / 2 && getComputedStyle(x).visibility !== 'hidden') c = Math.max(c, innerHeight - k.top); });
      document.documentElement.style.setProperty('--bh-ne', Math.max(0, Math.round(c)) + 'px');
    }
    var N = setInterval(ne, 700); ne();
    return { mo: mo, dong: dong, tim: tim, go: function () { if (V) V.removeEventListener('resize', phim); clearInterval(N); hop.remove(); nut.remove(); } };
  };
  window.PKBooHoi.tuNhom = function (N) { return [].concat.apply([], N.map(function (n) { return n[1].map(function (x) { return { x: x, nhom: n[0], noi: '' }; }); })); };
})();
