/* 🍓 Đồ ăn cho Boo: mỗi Part (hoặc bài) làm xong đổi ra một món theo điểm quy về thang 10: 1 điểm Candy … 5 điểm Strawberry … 10 điểm Ice cream.
   Mỗi bài giữ lần cao nhất, làm lại chỉ cộng phần hơn. Lưu trên máy của bé (localStorage pk-mon-boo), tách khỏi điểm vinh danh.
   Dùng ở: phiếu khen (khen.js), thẻ nhắc nộp bài (assign.js remind), góc từng Part của đề thi thử (exam.js báo pk:parts), thẻ tên góc trái (vao-web.js). */
(function () {
  if (window.PKMon) return;
  var GOC = document.currentScript.src.replace(/[^\/]*$/, 'khen/'), au = null, hang = [];
  var K = 'pk-mon-boo', C = 'pk-mon-cuoi', V = '#1F2D6E';
  var MON = [
    ['Candy', '<path d="M18 24 5 17v30l13-7M46 24l13-7v30l-13-7" fill="#FF9DBB"/><circle cx="32" cy="32" r="16" fill="#E8508A"/><path d="M23 41q-2-14 14-22M33 47q4-10 14-13" fill="none" stroke="#fff"/>'],
    ['Cookie', '<path d="M33 6a26 26 0 1 0 25 28q-7 1-9-5-8 1-9-7-8-3-7-16z" fill="#E2A45C"/><g fill="#6B3E1D" stroke="none"><circle cx="23" cy="23" r="4"/><circle cx="19" cy="38" r="3.5"/><circle cx="32" cy="35" r="4"/><circle cx="31" cy="49" r="3.5"/><circle cx="45" cy="42" r="4"/></g>'],
    ['Banana', '<path d="M46 6l6 3-1 8q8 20-8 33-14 12-33 6-4-3 0-7 32-2 34-30z" fill="#FFD94A"/><path d="M50 18q1 26-31 35" fill="none" stroke-width="2.5"/>'],
    ['Apple', '<path d="M32 20q-6-5-13-3Q7 21 8 36q2 18 14 23 5 2 10-1 5 3 10 1 12-5 14-23 1-15-11-19-7-2-13 3z" fill="#E5484D"/><path d="M32 20q-1-8 3-14" fill="none"/><path d="M36 13q4-9 15-8-2 10-15 8z" fill="#4CB565"/><path d="M17 29q-2 5 0 10" fill="none" stroke="#fff"/>'],
    ['Strawberry', '<path d="M32 61Q8 46 9 27q2-12 23-9 21-3 23 9 1 19-23 34z" fill="#F0485A"/><path d="M32 20q-10 6-17-2 7-6 13-4l1-9h6l1 9q6-2 13 4-7 8-17 2z" fill="#4CB565"/><g fill="#FFE58A" stroke="none"><ellipse cx="22" cy="33" rx="2" ry="3"/><ellipse cx="33" cy="32" rx="2" ry="3"/><ellipse cx="43" cy="33" rx="2" ry="3"/><ellipse cx="27" cy="43" rx="2" ry="3"/><ellipse cx="38" cy="43" rx="2" ry="3"/><ellipse cx="32" cy="52" rx="2" ry="3"/></g>'],
    ['Donut', '<circle cx="32" cy="32" r="26" fill="#E8B06A"/><path d="M32 9a23 23 0 0 1 22 25q-4 8-9 3-4 11-11 6-6 9-12 1-8 4-9-5-4-1-4-9A23 23 0 0 1 32 9z" fill="#FF9DBB" stroke-width="2.5"/><circle cx="32" cy="31" r="8" fill="#FFF9DE"/><path d="m17 27 3-4M44 18l3 4M22 39l4 1M43 34l4-2M31 15h4" fill="none" stroke="#fff"/>'],
    ['Pizza', '<path d="M8 17q24-14 48 0L32 60z" fill="#FFD94A"/><path d="M6 18q26-18 52 0l-3 7q-23-13-46 0z" fill="#D98B3F"/><g fill="#E5484D" stroke-width="2.5"><circle cx="25" cy="31" r="5"/><circle cx="39" cy="30" r="5"/><circle cx="32" cy="44" r="4.5"/></g>'],
    ['Cupcake', '<path d="M13 36h38l-6 24H19z" fill="#5BC0DE"/><path d="m24 38 3 20M40 38l-3 20M32 38v20" fill="none" stroke-width="2.5"/><path d="M12 38q-7-10 5-13-1-9 9-9 1-7 6-10 6 3 6 10 10 0 9 9 12 3 5 13z" fill="#FFF0F5"/><circle cx="32" cy="8" r="4.5" fill="#E5484D"/>'],
    ['Bubble tea', '<path d="M38 18 44 3" fill="none" stroke="#E8508A" stroke-width="6"/><path d="M14 22h36l-5 36q0 3-4 3H23q-4 0-4-3z" fill="#E9BE94"/><path d="M14 22h36l-1 9H15z" fill="#fff"/><g fill="#5A3217" stroke="none"><circle cx="25" cy="54" r="3.6"/><circle cx="33" cy="55" r="3.6"/><circle cx="40" cy="53" r="3.6"/><circle cx="29" cy="47" r="3.6"/><circle cx="37" cy="46" r="3.6"/></g><path d="M10 16h44v7H10z" fill="#FFD204"/>'],
    ['Ice cream', '<path d="M18 34h28L32 61z" fill="#F0A94B"/><path d="m24 36 12 17M40 36 28 53" fill="none" stroke="#B96A00" stroke-width="2"/><circle cx="22" cy="28" r="10" fill="#FF9DBB"/><circle cx="42" cy="28" r="10" fill="#FFE58A"/><circle cx="32" cy="17" r="11" fill="#fff"/><path d="M14 34q4 5 9 1 4 5 9 1 5 4 9-1 5 4 9-1" fill="none"/><circle cx="33" cy="5.5" r="3.5" fill="#E5484D"/>']
  ];
  /* Boo lớn dần theo cân nặng (1 điểm = 1gr), không giới hạn: từ 1000gr, cứ thêm 1000gr được thêm một ngôi sao. [từ bao nhiêu gr, tên, rộng, cao] */
  var MUC = [[0, 'Tiny Boo', .7, .68], [50, 'Baby Boo', .84, .8], [150, 'Little Boo', .95, .92], [300, 'Chubby Boo', 1.12, .98], [600, 'Strong Boo', 1.18, 1.08], [1000, 'King Boo', 1.24, 1.14]];
  function muc(n) { var m = 0; MUC.forEach(function (x, i) { if (n >= x[0]) m = i; }); return m; }
  var THAN = 'M31 25C24 17 31 10 40 15C47 10 73 10 80 15C89 10 96 17 89 25C97 37 102 52 102 65C102 84 86 93 60 93C34 93 18 84 18 65C18 52 23 37 31 25Z';
  function veBoo(m) {
    var N = 'stroke="#C98F0A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"', X = '#3F8000', Y = '#FDEB87';
    function doi(f) { return f(43) + f(77); }
    var mo = doi(function (x) { return '<circle cx="' + x + '" cy="47" r="10" fill="' + X + '"/><circle cx="' + (x - 3) + '" cy="43" r="3.8" fill="#fff"/><circle cx="' + (x + 4) + '" cy="50" r="2.2" fill="#fff"/>'; }),
      ngu = doi(function (x) { return '<path d="M' + (x - 8) + ' 47q8 8 16 0" fill="none" stroke="' + X + '" stroke-width="3" stroke-linecap="round"/>'; }),
      cuoi = doi(function (x) { return '<path d="M' + (x - 8) + ' 49q8-11 16 0" fill="none" stroke="' + X + '" stroke-width="3" stroke-linecap="round"/>'; }),
      sao = doi(function (x) { return '<circle cx="' + x + '" cy="47" r="10" fill="' + X + '"/><path d="M' + x + ' 39.5l2.2 5.3 5.3 2.2-5.3 2.2-2.2 5.3-2.2-5.3-5.3-2.2 5.3-2.2z" fill="#FFD204"/>'; }),
      ti = '<ellipse cx="60" cy="64" rx="9.5" ry="6" fill="#5B8DEF" stroke="#32469D" stroke-width="1.8"/><circle cx="60" cy="64.5" r="4" fill="#FFD204" stroke="#32469D" stroke-width="1.6"/>',
      mieng = '<path d="M49 59q11 3 22 0q0 13-11 13t-11-13z" fill="' + X + '"/><path d="M53.5 68.500q6.5-5 13 0q-2.5 3.5-6.5 3.500t-6.5-3.500z" fill="#FF8A4C"/>',
      yem = '<path d="M39 73C46 78 74 78 81 73C82 85 72 91 60 91C48 91 38 85 39 73Z" fill="#fff" stroke="#F2718A" stroke-width="2.4"/><path d="M60 88C53 83.5 55 79 60 82C65 79 67 83.5 60 88Z" fill="#F2718A"/>',
      toc = '<path d="M59 14C52 7 58 0 64 3C69 6 65 12 61 9.5" fill="none" stroke="#C98F0A" stroke-width="2.6" stroke-linecap="round"/>',
      tay = '<path d="M25 68C17 71 18 81 27 80C33 79 34 72 31 69M95 68C103 71 102 81 93 80C87 79 86 72 89 69" fill="' + Y + '" ' + N + '/>',
      chan = '<path d="M35 84C28 84 28 94 38 94C47 94 48 86 42 84ZM85 84C92 84 92 94 82 94C73 94 72 86 78 84Z" fill="' + Y + '" ' + N + '/>',
      gong = '<path d="M20 72C4 70 1 54 8 44C12 38 21 41 19 49C18 54 19 57 24 58M100 72C116 70 119 54 112 44C108 38 99 41 101 49C102 54 101 57 96 58" fill="' + Y + '" ' + N + '/>',
      bung = '<path d="M46 80q14 8 28 0" fill="none" ' + N + '/>',
      kem = '<g transform="translate(76 54) rotate(14) scale(.52)" stroke="' + V + '" stroke-width="3.5" stroke-linejoin="round">' + MON[9][1] + '</g><path d="M89 78C82 74 84 88 93 86C99 84 98 77 94 76Z" fill="' + Y + '" ' + N + '/>',
      thia = '<g transform="rotate(14 98 60)"><path d="M98 78V52" stroke="#8FA3E8" stroke-width="4" stroke-linecap="round"/><ellipse cx="98" cy="45" rx="6" ry="8" fill="#C9D3F7" stroke="#8FA3E8" stroke-width="2"/></g><path d="M93 68C87 71 89 81 97 79C103 77 102 69 98 67Z" fill="' + Y + '" ' + N + '/>',
      bang = '<path d="M27 32Q60 18 93 32L95 23Q60 9 25 23Z" fill="#F0485A" stroke="#B92C3E" stroke-width="2" stroke-linejoin="round"/><path d="M26 27l-15-7 3 9-9 5 20-2z" fill="#F0485A" stroke="#B92C3E" stroke-width="2" stroke-linejoin="round"/>',
      vuong = '<path d="M36 17L31-9L46 2L60-15L74 2L89-9L84 17Q60 8 36 17Z" fill="#FFD204" stroke="#C98F0A" stroke-width="2.5" stroke-linejoin="round"/><g stroke="#fff" stroke-width="1.5"><circle cx="60" cy="4" r="4" fill="#F0485A"/><circle cx="43" cy="8" r="2.8" fill="#5B8DEF"/><circle cx="77" cy="8" r="2.8" fill="#5B8DEF"/></g>',
      ao = '<path d="M22 60C40 76 80 76 98 60C104 78 92 93 60 93C28 93 16 78 22 60Z" fill="#8EC5F5" stroke="#32469D" stroke-width="2"/><path d="M26 68Q58 72 88 91M96 66Q74 74 52 74" fill="none" stroke="#32469D" stroke-width="2" stroke-linecap="round"/><g fill="#fff"><circle cx="38" cy="82" r="2.5"/><circle cx="52" cy="86" r="2.5"/><circle cx="84" cy="78" r="2.5"/></g>';
    var B = [[toc + ngu, ti, ao], [toc + mo, ti, yem + tay + chan], [toc + mo, mieng, yem + chan + '<path d="M25 68C17 71 18 81 27 80C33 79 34 72 31 69" fill="' + Y + '" ' + N + '/>' + thia], [cuoi, mieng, bung + chan + '<path d="M31 78C38 74 36 88 27 86C21 84 22 77 26 76Z" fill="' + Y + '" ' + N + '/>' + kem], [bang + mo, mieng, bung + chan], [vuong + sao, mieng, bung + tay + chan]][m];
    return '<g transform="translate(60 94) scale(' + MUC[m][2] + ' ' + MUC[m][3] + ') translate(-60 -94)">' + (m === 4 ? gong : '') + '<path d="' + THAN + '" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>' + (m === 4 ? gong : '') + '<path d="' + THAN + '" fill="#FCC800"/><path d="M60 22C78 22 92 42 92 66C92 84 80 91 60 91C40 91 28 84 28 66C28 42 42 22 60 22Z" fill="' + Y + '"/>' +
      '<ellipse cx="33.5" cy="60" rx="6" ry="4" fill="#F9B98B"/><ellipse cx="86.5" cy="60" rx="6" ry="4" fill="#F9B98B"/><ellipse cx="60" cy="54" rx="3.6" ry="2.6" fill="' + X + '"/>' + B[2] + B[1] + B[0] + '</g>';
  }
  /* Boo ngồi trên cân, mặt cân ghi n gr; mat: chỉ khuôn mặt, cho thẻ tên */
  function boo(n, mat) {
    var i = document.createElement('i'), m = muc(n); i.className = 'mb-b'; i.setAttribute('role', 'img'); i.setAttribute('aria-label', MUC[m][1] + ', ' + n + ' gr');
    i.innerHTML = '<svg viewBox="' + (mat ? 60 - 52 * Math.max(MUC[m][2], MUC[m][3]) + ' ' + (98 - 104 * Math.max(MUC[m][2], MUC[m][3])) + ' ' + 104 * Math.max(MUC[m][2], MUC[m][3]) + ' ' + 104 * Math.max(MUC[m][2], MUC[m][3]) : '-14 -32 148 160') + '">' + veBoo(m) + (mat ? '' : '<path d="M10 95H110L116 119Q117 125 111 125H9Q3 125 4 119Z" fill="#32469D" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><rect x="4" y="92" width="112" height="6" rx="3" fill="#8FA3E8"/><rect x="24" y="102" width="72" height="19" rx="6" fill="#fff"/><text x="60" y="117" text-anchor="middle" font-family="\'Baloo 2\',Nunito,sans-serif" font-weight="800" font-size="16" fill="#C2410C">' + n + 'gr</text>' + (n < 1000 ? '' : '<path d="M116 6l6.5 13.5 15 2-11 10.5 2.7 15-13.2-7.2-13.2 7.2 2.7-15-11-10.5 15-2z" fill="#FFD204" stroke="#C98F0A" stroke-width="2.5" stroke-linejoin="round"/><text x="116" y="35" text-anchor="middle" font-family="\'Baloo 2\',Nunito,sans-serif" font-weight="800" font-size="' + (n < 1e4 ? 15 : 11) + '" fill="#C2410C">' + Math.floor(n / 1000) + '</text>')) + '</svg>'; return i;
  }
  /* câu nhắc mức kế tiếp */
  function len(n) { var k = MUC[muc(n) + 1]; return k ? 'Thêm ' + (k[0] - n) + 'gr nữa là thành ' + k[1] : 'Thêm ' + (1000 - n % 1000) + 'gr nữa là Boo có thêm 1 ngôi sao'; }
  function doc() { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { return {}; } }
  function diem(s, t) { return Math.max(1, Math.min(10, Math.round(s / t * 10))); }
  function hinh(d) { var i = document.createElement('i'); i.className = 'mb-i'; i.setAttribute('aria-hidden', 'true'); i.innerHTML = '<svg viewBox="0 0 64 64"><g stroke="' + V + '" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">' + MON[d - 1][1] + '</g></svg>'; return i; }
  /* n món loại d, đọc theo số lượng: chu(8, 8) = '8 cupcakes', chu(1, 1) = '1 candy' */
  var NHIEU = ['candies', 'cookies', 'bananas', 'apples', 'strawberries', 'donuts', 'pizzas', 'cupcakes', 'bubble teas', 'ice creams'];
  function chu(n, d) { return n + ' ' + (n > 1 ? NHIEU[d - 1] : MON[d - 1][0].toLowerCase()); }
  function tong(be) { var B = doc()[be] || {}, n = 0; for (var k in B) n += B[k]; return n; }
  /* P: [[mã bài, đúng, tổng]] → { them, co } */
  function cong(be, P) {
    var D = doc(), B = D[be] || (D[be] = {}), them = 0, cuoi = 1; P.forEach(function (p) { var d = diem(p[1], p[2]); cuoi = Math.max(cuoi, d); var cu = B[p[0]] || 0; if (d > cu) { them += d - cu; B[p[0]] = d; } });
    try { localStorage.setItem(K, JSON.stringify(D)); localStorage.setItem(C, JSON.stringify([be, cuoi])); } catch (e) {}
    var co = 0; for (var k in B) co += B[k]; if (them) document.dispatchEvent(new CustomEvent('pk:mon', { detail: { be: be, co: co } })); return { them: them, co: co };
  }
  /* đọc lần lượt các file trong assign/khen/, ví dụ ['good-job', 'mon-8'] = "Good job! 8 cupcakes!" (diem-N: cả đề được thêm N gr, "44 grams!").
     iPhone chỉ cho phát tiếng khi đã có một lần chạm: chạm đầu tiên thì mở sẵn, sau đó dùng lại đúng thẻ audio này */
  function san() { document.removeEventListener('click', san, true); if (au) return; may(); au.src = GOC + 'awesome.mp3'; au.preload = 'auto'; au.muted = true; var p = au.play(); if (p) p.then(function () { if (au.muted) { au.pause(); au.muted = false; } }, function () { au.muted = false; }); }
  document.addEventListener('click', san, true);
  function may() { au = new Audio(); au.onended = tiep; au.onerror = tiep; }
  function tiep() { var k = hang.shift(); if (!k) return; au.muted = false; au.src = GOC + k + '.mp3'; var p = au.play(); if (p) p.catch(function () {}); }
  function noi(ds) { try { if (!au) may(); hang = ds.slice(); tiep(); } catch (e) {} }
  function im() { im2(); hang = []; if (au) au.pause(); }
  /* món vừa được rơi xuống khắp màn hình; ds: mức điểm từng món (cả đề thì mỗi Part một món) */
  function roi(ds) {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches || !document.body.animate) return;
    var o = document.createElement('div'), H = innerHeight, N = 26; o.className = 'mb-roi'; o.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < N; i++) {
      var m = hinh(ds[i % ds.length]), c = 34 + Math.random() * 30, q = (Math.random() < .5 ? -1 : 1) * (120 + Math.random() * 260), x = (Math.random() - .5) * 70;
      m.style.cssText = 'position:absolute;top:' + (-c - 6) + 'px;left:' + ((i * 7 % N + Math.random() * .8) / N * 100 - 3) + '%;width:' + c + 'px;height:' + c + 'px;transform:translateY(-20px)'; o.append(m);
      m.animate([{ transform: 'translate(0,-20px) rotate(0deg)' }, { transform: 'translate(' + x + 'px,' + (H + c + 30) + 'px) rotate(' + q + 'deg)' }], { duration: 2300 + Math.random() * 1500, delay: Math.random() * 1300, easing: 'cubic-bezier(.35,.1,.75,.9)', fill: 'forwards' });
    }
    im2(); document.body.append(o); setTimeout(function () { o.remove(); }, 5300);
  }
  function im2() { [].forEach.call(document.querySelectorAll('.mb-roi'), function (x) { x.remove(); }); }
  /* món vừa được, cho thẻ tên */
  function cuoi(be) { try { var c = JSON.parse(localStorage.getItem(C)); return c && c[0] === be && c[1] || 5; } catch (e) { return 5; } }
  /* bé đang dùng máy; null: khách, giáo viên */
  function be() {
    try {
      if (sessionStorage.getItem('pk-teacher') || sessionStorage.getItem('pk-office') || sessionStorage.getItem('pk-portal') || localStorage.getItem('pk-gv') || !(localStorage.getItem('pka-hs') || sessionStorage.getItem('pka-assign'))) return null;
      var s = JSON.parse(localStorage.getItem('pka-student')); return s && (s.nick || s.given || s.name) || null;
    } catch (e) { return null; }
  }
  function trang() { return location.pathname.split('/').filter(Boolean).pop() || ''; }
  /* món ở góc các ô: Part của đề thi thử, bài trong một Part (món của bài đó); toa Part, vé đề thi (món ngon nhất và tổng điểm các bài bên trong) */
  function goc() {
    var b = be(), B = b && doc()[b] || {}; [].forEach.call(document.querySelectorAll(':is(.plist a,.lst,.lcw a,.hwa,.htk a)[href^="#/t/"]'), function (a) {
      var k = trang() + a.getAttribute('href'), cu = a.querySelector('.mb-g'), top = B[k] || 0, n = top; if (cu) cu.remove();
      if (!/\/p\//.test(k)) for (var x in B) if (x.indexOf(k + '/p/') === 0) { n += B[x]; top = Math.max(top, B[x]); }
      a.classList.toggle('mb-co', !!n); if (!n) return;
      var g = document.createElement('span'), s = document.createElement('span'); g.className = 'mb-g'; s.className = 'mb-n'; g.title = MON[top - 1][0] + ', ' + n + 'gr'; s.textContent = n; g.append(hinh(top), s); a.append(g);
    });
  }
  var st = document.createElement('style'); st.textContent = '.mb-b{display:block;font-style:normal;flex:none}.mb-b svg{display:block;width:100%;height:100%}.mb-roi{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:2147483640}@media print{.mb-roi{display:none}}.mb-i{display:block;width:30px;height:30px;flex:none}.mb-i svg{display:block;width:100%;height:100%}' +
    '.mb-g{position:absolute;top:-15px;right:-13px;width:30px;height:30px}.mb-n{position:absolute;right:-7px;bottom:-3px;min-width:18px;height:18px;padding:0 3px;border-radius:9px;background:#C2410C;border:2px solid #fff;box-sizing:border-box;color:#fff;font:800 11px/14px Nunito,sans-serif;text-align:center}.plist a.mb-co{position:relative;margin:8px 10px 2px 0}.hwa.mb-co,.htk a.mb-co{position:relative}.hwa .mb-g{top:-12px;right:-4px;width:36px;height:36px;z-index:2}.hwa.me .mb-g{right:auto;left:-15px}.hwa .mb-i{width:36px;height:36px}.htk .mb-g{top:-10px;right:-4px;z-index:2}.lst .mb-g{top:-11px;right:-7px;width:32px;height:32px;z-index:3}.lst .mb-i{width:32px;height:32px}.lcw .mb-g{top:1px;right:6px;width:26px;height:26px;z-index:2}.lcw .mb-i{width:26px;height:26px}'; document.head.append(st);
  window.PKMon = { MON: MON, diem: diem, ten: function (d) { return MON[d - 1][0]; }, hinh: hinh, chu: chu, tong: tong, cuoi: cuoi, cong: cong, noi: noi, im: im, roi: roi, MUC: MUC, muc: muc, boo: boo, len: len, be: be };
  document.addEventListener('pk:parts', goc); goc();
  var cho; addEventListener('resize', function () { clearTimeout(cho); cho = setTimeout(goc, 200); });   /* đường ray vẽ lại khi đổi cỡ màn hình */
})();
