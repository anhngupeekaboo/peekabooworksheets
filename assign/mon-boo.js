/* 🍓 Đồ ăn cho Boo: mỗi Part (hoặc bài) làm xong đổi ra một món theo điểm quy về thang 10: 1 điểm Candy … 5 điểm Strawberry … 10 điểm Ice cream.
   Mỗi bài giữ lần cao nhất, làm lại chỉ cộng phần hơn. Lưu trên máy của bé (localStorage pk-mon-boo) và trên hệ thống (lệnh boo_nuoi trong apps-script, theo lớp + tên + nickname), đổi máy vẫn còn; tách khỏi điểm vinh danh.
   Dùng ở: phiếu khen (khen.js), thẻ nhắc nộp bài (assign.js remind), góc từng Part của đề thi thử (exam.js báo pk:parts), thẻ tên góc trái (vao-web.js). */
(function () {
  if (window.PKMon) return;
  var GOC = document.currentScript.src.replace(/[^\/]*$/, 'khen/'), LON = window.PKBOO_LON || new URL('../theme/boo/lon/', document.currentScript.src).href, au = null, hang = [];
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
  /* Boo lớn dần theo cân nặng (1 điểm = 1gr), không giới hạn: tới 1000gr thì tròn vo và giữ cỡ đó; cứ đủ DAY gr thì được nuôi thêm một Boo, các Boo trước vẫn ở lại.
     Từ 1500gr Boo có thêm phụ kiện: nón lá, mắt kính, cờ.
     Hình: theme/boo/lon/1.svg … 8.svg, theo đúng thứ tự này (6 đến 8 khung cao hơn, chừa chỗ cho nón); 1n.svg … 5n.svg là lúc ngủ, 1d.svg … 5d.svg là lúc đói, đều không có phụ kiện. [từ bao nhiêu gr, tên, cỡ khung khi chỉ hiện Boo] */
  var MUC = [[0, 'Tiny Boo', 74], [100, 'Baby Boo', 88], [300, 'Little Boo', 102], [600, 'Chubby Boo', 126], [1000, 'Round Boo', 154], [1500, 'Boo nón lá', 198], [1800, 'Boo đeo kính', 198], [2200, 'Boo cầm cờ', 198]], DAY = 2500;
  function muc(n) { var m = 0; MUC.forEach(function (x, i) { if (n >= x[0]) m = i; }); return m; }
  /* trong một mức Boo to dần theo từng gr, tới mức kế thì vừa bằng hình kế tiếp; từ 1000gr giữ cỡ (bé 51gr cũng thấy Boo lớn hơn lúc mới nuôi, không phải đợi đủ 100gr) */
  var NO = [1.17, 1.12, 1.12, 1.04];   /* to nhất trong từng mức, đo theo hình của mức kế */
  function no(g) { var m = muc(g); return m > 3 ? 1 : 1 + (NO[m] - 1) * (g - MUC[m][0]) / (MUC[m + 1][0] - MUC[m][0]); }
  /* Boo chạy quanh trang (boo-chay.js): 1 lúc mới nuôi, lớn nhanh lúc đầu, 1.4 từ 1000gr */
  function lon(g) { return 1 + .4 * Math.sqrt(Math.min(1, Math.max(0, g) / 1000)); }
  /* số Boo bé đang nuôi, không giới hạn; các Boo trước đều đã đủ DAY gr */
  function so(n) { return Math.floor(n / DAY) + 1; }
  /* cân nặng các Boo, tối đa toi (mặc định 2) Boo mới nhất */
  function chia(n, toi) { var a = [n % DAY], t = Math.min(so(n), toi || 2); while (a.length < t) a.unshift(DAY); return a; }
  /* tên bé đặt cho từng Boo (thẻ tên → Boo của con); chưa đặt: Boo, Boo 2, Boo 3… */
  var TEN = 'pk-mon-ten';
  function docTen(b) { try { return (JSON.parse(localStorage.getItem(TEN)) || {})[b] || []; } catch (e) { return []; } }
  function tenBoo(k) { return docTen(be())[k] || (k ? 'Boo ' + (k + 1) : 'Boo'); }
  function datTen(b, L, gi) { try { var D = JSON.parse(localStorage.getItem(TEN)) || {}; D[b] = L; localStorage.setItem(TEN, JSON.stringify(D)); if (gi) { localStorage.setItem('pk-mon-tend', b); gui(b); } } catch (e) {} }
  function ke(n) { var k = so(n); return (k > 1 ? 'Nhà có ' + k + ' Boo. ' : '') + tenBoo(k - 1) + ' nặng ' + n % DAY + 'gr'; }
  function anh(n, ngu) { var m = muc(n), cao = m > 4 && !ngu; return '<image href="' + LON + (ngu ? Math.min(m, 4) + 1 + (ngu === 'd' ? 'd' : 'n') : m + 1) + '.svg" x="-16" y="' + (cao ? 0 : 14) + '" width="236" height="' + (cao ? 166 : 152) + '"/>'; }
  /* Boo ngồi trên cân, mặt cân ghi số gr, từ hai Boo thì hai cân (cân đầu ghi ×số Boo đã nuôi xong); mat: chỉ có Boo mới nhất, cho thẻ tên; ngu: đang ngủ */
  function boo(n, mat, ngu) {
    var i = document.createElement('i'), c = chia(n), g1 = c[c.length - 1], k = MUC[mat && ngu ? Math.min(muc(g1), 4) : muc(g1)][2], cao = c.some(function (g) { return muc(g) > 4; }), truoc = so(n) - 1; i.className = 'mb-b' + (!mat && c.length > 1 ? ' hai' : ''); i.setAttribute('role', 'img'); i.setAttribute('aria-label', ke(n));
    i.innerHTML = mat ? '<svg viewBox="' + (100 - k / 2) + ' ' + (166 - k) + ' ' + k + ' ' + k + '">' + anh(g1, ngu) + '</svg>' :
      '<svg viewBox="' + (cao ? '1 5 ' + (c.length * 158 + 40) + ' 191' : '24 44 ' + (c.length * 158 - 6) + ' 152') + '">' + c.map(function (g, x) {
        return '<g transform="translate(' + x * 158 + ' 0)"><path d="M46 162H154l7 24q1 6-5 6H44q-6 0-5-6z" fill="#32469D" stroke="#fff" stroke-width="3"/><rect x="38" y="158" width="124" height="7" rx="3.5" fill="#8FA3E8"/><g transform="translate(100 158) scale(' + no(g).toFixed(3) + ') translate(-100 -158)">' + anh(g) + '</g>' +
          '<rect x="58" y="168" width="84" height="21" rx="6" fill="#fff"/><text x="100" y="185" text-anchor="middle" font-family="\'Baloo 2\',Nunito,sans-serif" font-weight="800" font-size="19" fill="#C2410C">' + g + 'gr</text>' +
          (x || truoc < 2 ? '' : '<rect x="26" y="46" width="' + (truoc > 9 ? 54 : 42) + '" height="28" rx="14" fill="#C2410C" stroke="#fff" stroke-width="2.5"/><text x="' + (truoc > 9 ? 53 : 47) + '" y="67" text-anchor="middle" font-family="\'Baloo 2\',Nunito,sans-serif" font-weight="800" font-size="20" fill="#fff">×' + truoc + '</text>') + '</g>';
      }).join('') + '</svg>'; return i;
  }
  /* Boo của bé ăn mừng (nhiều Boo thì tối đa 3): mỗi bài một kiểu, bài sau kiểu khác. 0 nhảy tưng tưng, 1 xoay vòng vòng, 2 dance, 3 múa ba lê, 4 shake */
  function mua(n, kieu) {
    var o = document.createElement('i'), t = 0; try { t = +localStorage.getItem('pk-mon-mua') || 0; if (kieu == null) localStorage.setItem('pk-mon-mua', (t + 1) % 5); } catch (e) {} if (kieu == null) kieu = t % 5;
    o.className = 'mb-mua k' + kieu; o.setAttribute('role', 'img'); o.setAttribute('aria-label', 'Boo ăn mừng'); chia(n, 3).forEach(function (g) {
      var u = document.createElement('u'), k = MUC[muc(g)][2], s = '<svg viewBox="22 6 156 160"><g transform="translate(100 160) scale(' + Math.min(1.5, 150 / k).toFixed(2) + ') translate(-100 -160)">' + anh(g) +
        (kieu === 3 ? '<path transform="translate(100 146) scale(' + (k / 154).toFixed(2) + ')" d="M-60-10Q0 4 60-10Q82 0 84 12Q74 20 64 12Q54 22 42 14Q30 25 16 16Q0 26-16 16Q-30 25-42 14Q-54 22-64 12Q-74 20-84 12Q-82 0-60-10Z" fill="#FF9DBB" stroke="#fff" stroke-width="3"/>' : '') + '</g></svg>'; u.innerHTML = s; o.append(u);
    });
    if (kieu === 2) ['♪', '♫'].forEach(function (x) { var b = document.createElement('b'); b.textContent = x; o.append(b); });
    return o;
  }
  /* câu nhắc mức kế tiếp */
  function len(n) {
    var g = n % DAY, k = MUC[muc(g) + 1];
    return 'Thêm ' + ((k ? k[0] : DAY) - g) + 'gr nữa là ' + (k ? tenBoo(so(n) - 1) + (muc(g) < 4 ? ' thành ' + k[1] : [' được tặng nón lá', ' được tặng mắt kính', ' được tặng cờ'][muc(g) - 4]) : 'được nuôi thêm Boo ' + (so(n) + 1));
  }
  /* câu dưới món vừa nhận ở bài tập: còn bao nhiêu gr nữa; bài đã đủ gr thì nói rõ để bé làm bài mới. r: kết quả của cong() */
  function nhac(r) { return (r.them || r.cao ? '' : r.thap === 2 ? '' : r.du ? 'Bài này Boo đã ăn đủ gr rồi, con làm bài mới nhé. ' : 'Làm đúng nhiều hơn lần trước thì Boo nặng thêm. ') + len(r.co) + '.'; }
  function doc() { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch (e) { return {}; } }
  function diem(s, t) { return Math.max(1, Math.min(10, Math.round(s / t * 10))); }
  /* 100 món các nước (mon-100.js): mã món là chữ (pho, banhmi…), mười món gốc mã là số 1 đến 10. Mỗi mức gr có nhiều món; món của một bài luôn cố định theo địa chỉ bài. Chưa nạp xong thì dùng món gốc */
  var THEM = {}, MUCM = {}, du = 0; function napThem() { du = 1; (window.PKMON100 || []).forEach(function (m) { THEM[m[0]] = m; (MUCM[m[1]] = MUCM[m[1]] || []).push(m[0]); }); }
  if (window.PKMON100) napThem(); else { var sm = document.createElement('script'); sm.src = new URL('mon-100.js?v=1', document.currentScript.src).href; sm.onload = napThem; document.head.append(sm); }
  function chon(k, d) { var L = [d].concat(MUCM[d] || []), h = 7, i; k = String(k).replace(/^\/peekabooworksheets\/|\/*(index\.html)?$/g, '') + d; for (i = 0; i < k.length; i++) h = Math.imul(h ^ k.charCodeAt(i), 16777619) >>> 0; h ^= h >>> 15; return L[(h >>> 0) % L.length]; }
  function tenMon(d) { return THEM[d] ? THEM[d][2] : MON[d - 1][0]; }
  function nuoc(d) { return THEM[d] ? THEM[d][4] : ''; }
  function hinh(d) { var i = document.createElement('i'); i.className = 'mb-i'; i.dataset.mon = d; i.setAttribute('aria-hidden', 'true'); i.innerHTML = '<svg viewBox="0 0 64 64"><g stroke="' + V + '" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">' + (THEM[d] ? THEM[d][5] : MON[d - 1][1]) + '</g></svg>'; return i; }
  /* n món loại d, đọc theo số lượng: chu(8, 8) = '8 cupcakes', chu(1, 1) = '1 candy' */
  var NHIEU = ['candies', 'cookies', 'bananas', 'apples', 'strawberries', 'donuts', 'pizzas', 'cupcakes', 'bubble teas', 'ice creams'];
  function chu(n, d) { var t = THEM[d]; return n + ' ' + (t ? n > 1 ? t[3] : /^(\w+ )?(\w+) of /.test(t[3]) ? t[3].replace(/^(\w+)(?= of )/, function (x) { return MOT[x] || x; }) : (t[2].toLowerCase() === t[3] ? t[2].replace(/s$/, '') : t[2]).replace(/^[A-Z](?=[a-z])/, function (x) { return x.toLowerCase(); }) : n > 1 ? NHIEU[d - 1] : MON[d - 1][0].toLowerCase()); }
  var MOT = { bowls: 'bowl', plates: 'plate', glasses: 'glass', cups: 'cup', pieces: 'piece', slices: 'slice', boxes: 'box', bunches: 'bunch', ears: 'ear', pairs: 'pair', loaves: 'loaf', rolls: 'roll', bars: 'bar', jars: 'jar' };
  /* dòng món vừa nhận: tên tiếng Anh, nước của món, nút loa nghe lại */
  function dong(n, d, co) {
    var o = document.createElement('span'), a = document.createElement('b'), l = document.createElement('button'); o.className = 'mb-d'; o.lang = 'en'; a.textContent = n ? '+' + chu(n, d) : 'Yummy! ' + tenMon(d); if (co) a.style.fontSize = co + 'px';
    l.type = 'button'; l.className = 'mb-l'; l.setAttribute('aria-label', 'Listen: ' + tenMon(d)); l.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16 8q3 4 0 8M19 5q5 7 0 14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>'; l.onclick = function (e) { e.stopPropagation(); noi(['mon-' + d]); };
    o.append(a, l); if (nuoc(d)) { var s = document.createElement('small'); s.textContent = 'from ' + nuoc(d); o.append(s); } return o;
  }
  /* tổng gr: các bài đã làm + gr trong vườn Boo (lì xì, thách đấu; có thể âm khi thua). Không bao giờ dưới 0 */
  function tong(be) { var B = doc()[be] || {}, n = themVuon(be); for (var k in B) n += B[k]; return Math.max(0, n); }
  /* cấp độ trong tên lớp hoặc địa chỉ bài: 1 Pre-starters … 7 FCE; lớp mầm non 0; không rõ thì 99 (không thưởng) */
  function cap(s) { var m = String(s || '').toLowerCase().replace(/^\/peekabooworksheets/, '').replace(/[\s_]+/g, '-').match(/(?:^|[\/-])(pre-starters|starters|movers|flyers|ket|pet|fce)(?=$|[\/\-\d])/); return m ? ['pre-starters', 'starters', 'movers', 'flyers', 'ket', 'pet', 'fce'].indexOf(m[1]) + 1 : /^(tiny|smart|super)|(tiny|smart|super)[\s-]*kids/i.test(s) ? 0 : 99; }
  /* bài cao hơn cấp của lớp mà đúng từ 90%: thưởng 1gr, cao hơn từ 2 cấp: 2gr. Ghi thành một mã riêng <mã bài>/cao nên mỗi bài chỉ thưởng một lần */
  function thuong(p) { var a = ai(), l = cap(a && a.lop), c = cap(p[0].replace(/#.*$/, '')); return !a || c === 99 || p[1] / p[2] < 0.9 - 1e-9 ? 0 : Math.max(0, Math.min(2, c - l)); }
  /* bài tự luyện thấp hơn cấp của lớp (cô chốt 30/12/2026): thấp hơn 1 cấp thì còn 30% gr (GR_DUOI, ít nhất 1gr), thấp hơn nữa 0gr. Bài mở từ link cô giao vẫn cộng đủ; lớp không rõ cấp (IELTS) thì bài nào cũng cộng.
     TOPICS Kids là bài mầm non. Máy chủ tính lại lần nữa (booMuc_ trong apps-script.gs), sửa thì sửa cả hai. Trả về phần gr được tính: 1 bình thường, GR_DUOI, hoặc 0 */
  var GR_DUOI = 0.3, GI = 'pk-mon-giao'; function giaoDoc() { try { return JSON.parse(localStorage.getItem(GI)) || {}; } catch (e) { return {}; } }
  function duocGiao() { var g; try { g = JSON.parse(sessionStorage.getItem('pka-assign')); } catch (e) {} return !!(g && g.g && g.root && location.pathname.indexOf(g.root) === 0); }
  function mucBai(be, k) {
    var a = ai(), l = cap(a && a.lop), u = k.replace(/#.*$/, ''), c = /(^|\/)topics\/k(\/|$)/.test(u) ? 0 : cap(u); if (!a || l === 99 || c >= l || /^(thach|video)\//.test(k)) return 1;
    var G = giaoDoc(); if (G[be] && G[be][k]) return 1;
    if (duocGiao()) { (G[be] || (G[be] = {}))[k] = 1; try { localStorage.setItem(GI, JSON.stringify(G)); } catch (e) {} return 1; }
    return c < l - 1 ? 0 : GR_DUOI;
  }
  function vithap(n) { return n === 1 ? 'Bài thấp hơn lớp con 1 cấp nên được 30% gr.' : 'Bài thấp hơn lớp con từ 2 cấp nên không thêm gr.'; }
  /* P: [[mã bài, đúng, tổng]] → { them, du: bài đã đủ gr, làm lại không cộng nữa, cao: gr thưởng bài cấp cao hơn (không tính trong them), thap: 1 | 2 = bài thấp hơn cấp lớp được 1 phần gr | 0gr, co } */
  function cong(be, P) {
    var D = doc(), B = D[be] || (D[be] = {}), them = 0, cuoi = 1, cao = 0, duoi = 0, du = 1; P.forEach(function (p) { var t = thuong(p), kc = p[0] + '/cao'; if (t > (B[kc] || 0)) { cao += t - (B[kc] || 0); B[kc] = t; } var d = diem(p[1], p[2]); cuoi = Math.max(cuoi, d); var tp = mucBai(be, p[0]); if (tp < 1) { duoi = tp ? 1 : 2; d = tp && Math.max(1, Math.round(d * tp)); } var cu = B[p[0]] || 0; if (d > cu) { them += d - cu; B[p[0]] = d; } if (Math.max(d, cu) < (tp < 1 ? Math.round(10 * tp) : 10)) du = 0; });
    try { localStorage.setItem(K, JSON.stringify(D)); localStorage.setItem(C, JSON.stringify([be, cuoi])); } catch (e) {}
    try { localStorage.setItem('pk-mon-an', Date.now()); var N = JSON.parse(localStorage.getItem('pk-mon-anb')) || {}; N[be] = Date.now(); localStorage.setItem('pk-mon-anb', JSON.stringify(N)); } catch (e) {}
    if (P.some(function (p) { return laWs(p[0]); })) { try { var W = JSON.parse(localStorage.getItem(WS)) || {}; W[be] = homNay(); localStorage.setItem(WS, JSON.stringify(W)); } catch (e) {} setTimeout(function () { if (wsXong()) goiV('tt', { ws: 1 }).catch(function () {}); }, 4000); }
    var co = tong(be); if (them || cao) document.dispatchEvent(new CustomEvent('pk:mon', { detail: { be: be, co: co } })); if (them || cao) gui(be); return { them: them, cao: cao, co: co, thap: duoi, du: du };
  }
  /* lưu cân nặng: gửi các bài đã làm của bé lên, nhận về bản đã gộp (mỗi bài giữ lần cao nhất). Gửi khi vừa được thêm đồ ăn, và mỗi 30 phút khi mở trang.
     Chưa gửi được (mất mạng) thì lần mở trang sau gửi lại. Khách, giáo viên: không gửi */
  var EP = window.PKA_ENDPOINT || 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec', L = 'pk-mon-luu', dang = 0, nua = 0;
  /* bé đang dùng máy, dạng gửi lên máy chủ: { lop, n: tên gọi, k: nickname }; không phải học sinh thì null */
  function ai() {
    var b = be(), h, s, a; if (!b) return null; try { h = JSON.parse(localStorage.getItem('pka-hs')); s = JSON.parse(localStorage.getItem('pka-student')) || {}; a = JSON.parse(sessionStorage.getItem('pka-assign')) || {}; } catch (e) { return null; }
    h = h && (h.nick || h.name) === b ? h : { name: s.given || s.name, nick: s.nick, cls: a.c }; return h.name && h.cls ? { lop: h.cls, n: h.name, k: h.nick && h.nick !== h.name ? h.nick : '' } : null;
  }
  function gui(b) {
    if (window.PKBOO_LON || !b || be() !== b) return; if (dang) { nua = 1; return; }
    var h = ai(); try { localStorage.removeItem(L); } catch (e) { return; } if (!h) return;
    var dat = localStorage.getItem('pk-mon-tend') === b, cuTen = JSON.stringify(docTen(b)); dang = 1;
    fetch(EP, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'boo_nuoi', lop: h.lop, n: h.n, k: h.k, mon: doc()[b] || {}, giao: Object.keys(giaoDoc()[b] || {}), ten: dat ? docTen(b) : null, an: anCuoi(b) }) }).then(function (r) { return r.json(); }).then(function (r) {
      if (!r.ok) return; if (dat && cuTen === JSON.stringify(docTen(b))) localStorage.removeItem('pk-mon-tend'); else if (!dat && r.ten && r.ten.length) datTen(b, r.ten); var D = doc(), B = D[b] || (D[b] = {}), doi = 0; for (var k in r.mon) if (r.mon[k] > (B[k] || 0)) { B[k] = r.mon[k]; doi = 1; }
      (r.bo || []).forEach(function (k) { if (B[k]) { if (r.mon[k]) B[k] = r.mon[k]; else delete B[k]; doi = 1; } });   /* bài thấp hơn cấp lớp: theo số của máy chủ */
      try { localStorage.setItem(K, JSON.stringify(D)); localStorage.setItem(L, JSON.stringify([b, Date.now()])); } catch (e) {}
      if (r.an > anCuoi(b)) { try { var N = JSON.parse(localStorage.getItem('pk-mon-anb')) || {}; N[b] = r.an; localStorage.setItem('pk-mon-anb', JSON.stringify(N)); doi = 1; } catch (e) {} }   /* bé làm bài ở máy khác: Boo ở máy này cũng không đói */
      if (doi) { goc(); document.dispatchEvent(new CustomEvent('pk:mon', { detail: { be: b, co: tong(b) } })); }
      var sb = so(tong(b)), ks = b + '|' + sb; if (sb > 1 && localStorage.getItem('pk-boo-so') !== ks) setTimeout(function () { if (!window.PKQua || be() !== b) return; try { localStorage.setItem('pk-boo-so', ks); } catch (e) {} PKQua.xem(); }, 4000);   /* vừa có Boo mới: hỏi máy chủ lượt mở quà */
    }).catch(function () {}).then(function () { dang = 0; if (nua) { nua = 0; gui(b); } });
  }
  function moGui() { var b = be(), l; try { l = JSON.parse(localStorage.getItem(L)); } catch (e) {} if (b && !(l && l[0] === b && Date.now() - l[1] < 18e5)) gui(b); }
  /* đọc lần lượt các file trong assign/khen/, ví dụ ['good-job', 'mon-8'] = "Good job! 8 cupcakes!" (diem-N: cả đề được thêm N gr, "44 grams!").
     iPhone chỉ cho phát tiếng khi đã có một lần chạm: chạm đầu tiên thì mở sẵn, sau đó dùng lại đúng thẻ audio này */
  function san() { document.removeEventListener('click', san, true); if (au) return; may(); au.src = GOC + 'awesome.mp3'; au.preload = 'auto'; au.muted = true; var p = au.play(); if (p) p.then(function () { if (au.muted) { au.pause(); au.muted = false; } }, function () { au.muted = false; }); }
  document.addEventListener('click', san, true);
  function may() { au = new Audio(); au.onended = tiep; au.onerror = tiep; }
  function tiep() { var k = hang.shift(); if (!k) return; au.muted = false; au.src = GOC + k + '.mp3'; var p = au.play(); if (p) p.catch(function () {}); }
  function noi(ds) { if (nin()) return; try { if (!au) may(); hang = ds.slice(); tiep(); } catch (e) {} }
  /* 🤫 Boo giữ im lặng: bé đang làm bài mà chưa nộp thì Boo không nói, không chào, không đố (boo-noi.js, boo-chay.js, qua.js cùng hỏi dangLam).
     dangLam: trang bài tập (PKBAI) hoặc một Part, một đề trên Cambridge, từ lúc mở tới lúc nộp xong hết (pk:xong, và không còn nút nộp nào trên trang).
     khac: có tiếng khác đang phát (bài nghe, giọng máy, video bài hát). Bài nghe bắt đầu phát thì Boo ngừng nói ngay */
  var xong = 0, nopLuc = 0, khacAu = null, phat = HTMLMediaElement.prototype.play;
  HTMLMediaElement.prototype.play = function () { if (this !== au) nghe(this); return phat.apply(this, arguments); };
  function nghe(a) { khacAu = a; if (!window.SK) { hang = []; if (au) au.pause(); } }
  document.addEventListener('play', function (e) { if (e.target !== au) nghe(e.target); }, true);
  document.addEventListener('pk:score', function () { nopLuc = Date.now(); }, true);
  document.addEventListener('pk:xong', function () { xong = 1; }, true);
  document.addEventListener('input', function (e) { if (!e.target.closest || !e.target.closest(KHUNG)) xong = nopLuc = 0; }, true);
  addEventListener('hashchange', function () { xong = nopLuc = 0; if (dangLam()) im(); });
  var KHUNG = '.kh-p,.bn,.qg,.vw,.pka-rem,.pka-bg,.bk';
  function khac() { return !!(khacAu && !khacAu.paused || window.speechSynthesis && speechSynthesis.speaking || document.querySelector('.pkn iframe') || [].some.call(document.querySelectorAll('audio,video'), function (a) { return !a.paused; })); }
  function conNop() { return [].some.call(document.querySelectorAll('button,input[type=submit],input[type=button]'), function (b) { return !b.disabled && !b.classList.contains('opt') && /^[^\p{L}]*(nộp|kiểm tra|chấm|check|submit)/iu.test(b.value || b.textContent) && b.getClientRects().length && !b.closest(KHUNG); }); }
  function dangLam() {
    if (window.PKBAI ? document.querySelector('.pka-home,a.ls[href]') || document.querySelectorAll('a[href^="bai-"],a[href^="./bai-"]').length > 1 : !/^#\/?t\/.*\/(p|full)\//.test(location.hash)) return false;
    return !xong || conNop();
  }
  function nin() { return !window.SK && (khac() || dangLam() && Date.now() - nopLuc > 2e4 && !document.querySelector('.kh-p')); }   /* phiếu khen hiện ngay sau khi nộp thì vẫn được đọc */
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
  /* 🧧 Vườn Boo (vuon-boo/): máy chủ riêng ở Hostinger (vuon-boo/may-chu/api.php). Máy nhớ trong pk-vuon { be, ai, t: phiếu vào vườn, them: gr của vườn, luc };
     giáo viên, văn phòng: sessionStorage pk-vuon-nv, xin vé ở Apps Script (vuon_ve) bằng phiên đang đăng nhập.
     Trang đang làm bài báo "đang làm đề gì" mỗi phút để hiện trên đầu Boo trong vườn; ngoài ra 30 phút hỏi gr một lần */
  var VAPI = window.PKVUON_API || 'https://anhngupeekaboo.com/vuon/api.php';
  function docV() { try { return JSON.parse(localStorage.getItem('pk-vuon')) || {}; } catch (e) { return {}; } }
  function themVuon(b) { var v = docV(); return v.be === b && v.ai === JSON.stringify(ai()) ? +v.them || 0 : 0; }
  function ghiThem(n) { var v = docV(), cu = +v.them || 0; v.them = +n || 0; v.luc = Date.now(); try { localStorage.setItem('pk-vuon', JSON.stringify(v)); } catch (e) {} if (cu !== v.them && v.be === be()) document.dispatchEvent(new CustomEvent('pk:mon', { detail: { be: v.be, co: tong(v.be) } })); }
  function guiV(url, o) { var c = new AbortController(), t = setTimeout(function () { c.abort(); }, url === VAPI ? 15000 : 40000); return fetch(url, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o), signal: c.signal }).then(function (r) { return r.json(); }).finally(function () { clearTimeout(t); }); }
  /* tài khoản nhân viên của tab này, hoặc máy đã lưu đăng nhập: [tên, mật khẩu hoặc khoá máy] */
  function nhanVien() {
    try { var o = JSON.parse(sessionStorage.getItem('pk-office')), p = JSON.parse(sessionStorage.getItem('pk-portal')), g; if (o && o.p) return [o.u, o.p]; if (p && p[1]) return p; if (be() || localStorage.getItem('pk-nuoi')) return null; g = JSON.parse(localStorage.getItem('pk-giu')) || {}; return g.gv || g.vp || g.tong || null; } catch (e) { return null; }
  }
  /* tài khoản nuôi Boo (Admin tạo trong vườn, vuon.js): { n: tên, t: phiếu vào vườn }. Tab đang đăng nhập Teacher, Office thì dùng tài khoản đó */
  function nuoi() { try { return sessionStorage.getItem('pk-office') || sessionStorage.getItem('pk-portal') ? null : JSON.parse(localStorage.getItem('pk-nuoi')); } catch (e) { return null; } }
  function phieuV(moi) {   /* → Promise(phiếu vào vườn) */
    var a = ai(), nv = a ? null : nhanVien(), v;
    if (a) { v = docV(); if (!moi && v.t && v.ai === JSON.stringify(a)) return Promise.resolve(v.t); return guiV(VAPI, { v: 'vao', lop: a.lop, n: a.n, k: a.k }).then(function (r) { if (!r.ok) throw r; try { localStorage.setItem('pk-vuon', JSON.stringify({ be: be(), ai: JSON.stringify(a), t: r.t, them: 0, luc: 0 })); } catch (e) {} ghiThem(r.them); return r.t; }); }
    if (!nv && (v = nuoi())) return moi || !v.t ? Promise.reject({ ma: 'ten', nuoi: 1 }) : Promise.resolve(v.t);
    if (!nv) return Promise.reject({ ma: 'ten' });
    try { v = JSON.parse(sessionStorage.getItem('pk-vuon-nv')); } catch (e) {} if (!moi && v && v.u === nv[0]) return Promise.resolve(v.t);
    return guiV(EP, { type: 'vuon_ve', gv: nv[0], pw: nv[1] }).then(function (r) { if (!r.ok) throw r; return guiV(VAPI, { v: 've', ve: r.ve }); }).then(function (r) { if (!r.ok) throw r; try { sessionStorage.setItem('pk-vuon-nv', JSON.stringify({ u: nv[0], t: r.t })); } catch (e) {} return r.t; });
  }
  /* thách đấu trong vườn chỉ mở khi bé xong worksheets: bài cô giao gần nhất trên máy này đã làm hết; máy chưa có bài cô giao thì hôm nay đã làm một bài worksheets (bài Cambridge, IELTS không tính) */
  var WS = 'pk-ws-ngay'; function homNay() { return new Date().toDateString(); }
  function laWs(k) { return !/^[a-z-]+#|\/?cambridge\/|ielts|^(thach|lixi|goc)/i.test(k); }
  function wsXong() {
    try {
      var a = ai(), gon = function (s) { return String(s || '').split('·')[0].toUpperCase().replace(/[^A-Z0-9]/g, ''); }; if (!a) return false;
      var x = (JSON.parse(localStorage.getItem('pka-my')) || []).filter(function (x) { return x.l && x.l.length && !x.bu && gon(x.c) === gon(a.lop); }).sort(function (p, q) { return (q.tu || q.first || q.at || 0) - (p.tu || p.first || p.at || 0); })[0];
      if (x) { var m = JSON.parse(localStorage.getItem('pka-prog:' + x.r + '|' + x.c)) || {}; return x.l.every(function (p) { return m[p]; }); }
      return (JSON.parse(localStorage.getItem(WS)) || {})[be()] === homNay();
    } catch (e) { return false; }
  }
  function goiV(v, o) {
    var lan = function (moi) { return phieuV(moi).then(function (t) { return guiV(VAPI, Object.assign({ v: v, t: t }, o)); }); };
    return lan().then(function (r) { return r.ma === 'vao' ? lan(1) : r; }).then(function (r) { if (r.them != null && be()) ghiThem(r.them); return r; });
  }
  function tieuDe() {
    var c = location.pathname.match(/\/cambridge\/([a-z]+)\//), h = c && [].filter.call(document.querySelectorAll('h2'), function (x) { return x.getClientRects().length && /part|test|paper/i.test(x.textContent); })[0] || document.querySelector('main h1,h1'), t = String(h && h.textContent.trim() || document.title).replace(/\s+/g, ' ').replace(/\s*[|·–-]?\s*peekaboo.*$/i, '').replace(/\s*·\s*practice.*$/i, '').trim();
    return ((c && t.toLowerCase().indexOf(c[1]) < 0 ? c[1].replace(/^./, function (x) { return x.toUpperCase(); }).replace(/^(Ket|Pet|Fce)$/, function (x) { return x.toUpperCase(); }) + ' ' : '') + t).slice(0, 40);
  }
  var ttCu = null, ttLuc = 0, quayDen = 0;
  function trangThai(l, c) { ttCu = l; ttLuc = Date.now(); if (l === 'quay') quayDen = Date.now() + 25000; goiV('tt', { l: l, c: c || '' }).catch(function () {}); }
  function nhip() {
    if (window.PKBOO_LON || window.PKVUON || document.hidden || !be() || Date.now() < quayDen) return; var l = dangLam() ? 'lam' : '', v = docV();
    if (l ? l !== ttCu || Date.now() - ttLuc > 6e4 : ttCu || Date.now() - (v.be === be() && v.luc || 0) > 18e5 && Date.now() - ttLuc > 18e5) trangThai(l, l && tieuDe());
  }
  if (/[?&]dau=\d+/.test(location.search) && /\/cambridge\//.test(location.pathname) && (be() || nhanVien() || nuoi())) { var sd = document.createElement('script'); sd.src = new URL('../vuon-boo/dau.js?v=2', document.currentScript.src).href; setTimeout(function () { document.head.append(sd); }, 0); }
  setTimeout(nhip, 6000); setInterval(nhip, 1e4);
  /* giáo viên, TA, văn phòng làm bài Cambridge từ Movers trở lên: cộng gr cho Boo của cô trong vườn, đề càng khó càng nhiều gr (GV: gr của một Part đúng hết, giống GR_GV trong vuon-boo/may-chu/api.php). Không gửi lịch sử bài, không báo chuông. P như cong() */
  var GV = { 3: 4, 4: 6, 5: 10, 6: 14, 7: 18 }, GVF = { 3: 6, 4: 10, 5: 15, 6: 20, 7: 25 };   /* GVF: thưởng full một kỹ năng, đủ cả đề thì máy chủ tự thưởng thêm (GR_FULL) */
  function gvLam(P) {
    if (!nuoi() && !nhanVien()) return;   /* Admin không có Boo: máy chủ tự bỏ qua */
    P.filter(function (p) { return p[2] > 0 && p[1] > 0 && GV[cap(p[0])]; }).reduce(function (x, p) { return x.then(function () { return goiV('gv_lam', { ma: p[0], gr: Math.max(1, Math.round(Math.min(1, p[1] / p[2]) * (/\/full\/(L|RW?)$/.test(p[0]) ? GVF : GV)[cap(p[0])])) }); }); }, Promise.resolve()).catch(function () {});
  }
  /* món vừa được, cho thẻ tên */
  function cuoi(be) { try { var c = JSON.parse(localStorage.getItem(C)); return c && c[0] === be && c[1] || 5; } catch (e) { return 5; } }
  /* bé đang dùng máy; null: khách, giáo viên */
  function be() {
    try {
      if (sessionStorage.getItem('pk-teacher') || sessionStorage.getItem('pk-office') || sessionStorage.getItem('pk-portal') || localStorage.getItem('pk-gv') || localStorage.getItem('pk-nuoi') || !(localStorage.getItem('pka-hs') || sessionStorage.getItem('pka-assign'))) return null;
      var s = JSON.parse(localStorage.getItem('pka-student')); return s && (s.nick || s.given || s.name) || null;
    } catch (e) { return null; }
  }
  function trang() { return location.pathname.split('/').filter(Boolean).pop() || ''; }
  /* lần cuối Boo của bé được ăn: bài nào cũng tính (cô giao, Cambridge, Góc tự học), làm lại không thêm gr cũng tính. Máy lưu từ trước khi có pk-mon-anb thì lấy pk-mon-an */
  function anCuoi(b) { try { var N = JSON.parse(localStorage.getItem('pk-mon-anb')); return N ? +N[b] || 0 : +localStorage.getItem('pk-mon-an') || 0; } catch (e) { return 0; } }
  /* 🥺 Boo đói (hình 1d … 5d: xanh mặt, áo rách): bài cô giao trong 30 ngày qua chưa làm xong, và đã 3 ngày từ lúc nhận bài và từ lần cuối bé làm bài (bất kỳ bài nào, anCuoi).
     Bé chưa từng làm bài nào (bé mới vào lớp): 3 ngày tính từ lần đầu bé mở web trên máy này (dauTien), không tính theo ngày cô giao cho lớp.
     → { t: tên bài, href } để Boo dẫn bé tới; không đói thì null. Đọc pka-my, pka-prog của assign.js trên máy này; bé làm xong một bài cô giao là hết đói ngay */
  function dauTien(b) { try { var N = JSON.parse(localStorage.getItem('pk-mon-dau')) || {}; if (!N[b]) { N[b] = Date.now(); localStorage.setItem('pk-mon-dau', JSON.stringify(N)); } return N[b]; } catch (e) { return Date.now(); } }
  function doi() {
    try {
      var a = ai(), gon = function (s) { return String(s || '').split('·')[0].toUpperCase().replace(/[^A-Z0-9]/g, ''); }, nay = Date.now(), xong = anCuoi(be()); if (!a) return null;
      var L = (JSON.parse(localStorage.getItem('pka-my')) || []).filter(function (x) { return x.l && x.l.length && x.href && !x.bu && gon(x.c) === gon(a.lop); }).map(function (x) {
        var m = JSON.parse(localStorage.getItem('pka-prog:' + x.r + '|' + x.c)) || {}; for (var k in m) if (m[k] > xong) xong = m[k];
        return { t: x.t || 'Bài cô giao', href: x.href, tu: x.tu || x.first || x.at || nay, con: x.l.some(function (p) { return !m[p]; }) };
      });
      if (!xong) xong = dauTien(be());
      return L.filter(function (x) { return x.con && nay - x.tu < 30 * 864e5 && nay - Math.max(x.tu, xong) >= 3 * 864e5; }).sort(function (x, y) { return y.tu - x.tu; })[0] || null;
    } catch (e) { return null; }
  }
  /* món ăn to trong ô có data-gr (web Cambridge): bé thấy trước món và số gr nhận được. Toa tàu: ba món của các bài đầu; vòng tròn bài, vé đề, Part của đề: một món.
     Chưa ăn: +10; đã ăn: ✓ và số gr. Đợi đủ 100 món mới vẽ để món không đổi giữa chừng */
  function mon1(a) {
    if (!du) return; var h = a.getAttribute('href'), k = trang() + h, b = be(), B = b && doc()[b] || {}, max = +a.dataset.gr, n = B[k] || 0, toa = a.classList.contains('hwa'), L = [], x, i, nv = !b && (nhanVien() || nuoi()) ? GV[cap(location.pathname)] || 0 : 10;
    if (!nv) return;   /* giáo viên: gr theo thang riêng, Starters không có gr */
    if (!/\/p\//.test(k)) for (x in B) if (x.indexOf(k + '/p/') === 0 && !/\/cao$/.test(x)) n += B[x];
    if (toa) for (i = 1; i <= Math.min(9, max / 10) && L.length < 3; i++) { x = chon(k + '/p/b' + i, 10); if (L.indexOf(x) < 0) L.push(x); } else L = [chon(k, max === 10 && n || 10)];
    [].forEach.call(a.querySelectorAll('.mb-to,.mb-gr'), function (e) { e.remove(); });
    var o = document.createElement('span'), g = document.createElement('span'); o.className = 'mb-to'; g.className = 'mb-gr' + (n ? ' da' : ''); L.forEach(function (m) { o.append(hinh(m)); });
    g.textContent = !n ? '+' + max * nv / 10 + (max > 10 || nv > 10 || a.closest('.plist') ? 'gr' : '') : max === 10 && !a.closest('.plist') ? '✓' + n : toa ? n + '/' + max + 'gr' : '✓ ' + n + 'gr'; a.classList.add('mb-mo');
    if (toa) { a.querySelector('.hvi').append(o); a.querySelector('.hbx').append(g); }
    else if (a.classList.contains('lst')) { o.append(g); a.querySelector('b').after(o); }
    else a.append(o, g);
  }
  /* trang danh sách bài (Day): món và +10gr ở mỗi bài có chấm điểm. Bài chỉ xem hoặc viết đoạn văn (nhận ra theo tên bài) không có điểm nên không ghi; riêng thẻ từ của lesson plan các lớp nhỏ làm xong vẫn có điểm */
  function coDiem(t, nho) {
    if (/mark sheet|speaking test|phiếu chấm/i.test(t)) return false;
    if (/flash ?card|(^|\s)thẻ(\s|$)|pre-(reading|listening)[\d ]*vocabulary/i.test(t)) return nho || /matching|nối từ|\d câu|quiz|choose/i.test(t);
    return !/writing (part|task|–)|your turn|speaking part/i.test(t) || /\d câu(?! hỏi)|reading|listen|dictation|nghe|r&w|gap|điền|chọn/i.test(t);
  }
  function tem(m, t, da) { var e = document.createElement('mb-tem'), c = document.createElement('mb-chu'); if (da) e.className = 'da'; c.textContent = t; e.append(hinh(m), c); return e; }
  function dsBai() {
    if (!du || !be() || /\/cambridge\//.test(location.pathname)) return; var B = doc()[be()] || {};
    [].forEach.call(document.querySelectorAll('a[href*="bai-"]:not(.ws-btn)'), function (a) {
      var u = new URL(a.getAttribute('href'), location.href), p = u.pathname.replace(/index\.html$/, ''), cu = a.querySelector('mb-tem'), n; if (cu) cu.remove();
      if (!/^(\.\/)?bai-(?!cua-khoa)[^\/]+\/?(index\.html)?$/.test(a.getAttribute('href')) || a.closest('nav') || !coDiem([].map.call(a.childNodes, function (x) { return x.textContent; }).join(' '), /\/(superkids|kids\/(tiny|smart|super|pre-|starters))/.test(p))) return;
      p = p.replace(/\/?$/, '/'); n = Math.max(B[p] || 0, B[p + 'index.html'] || 0, B[p.replace(/^\/peekabooworksheets\/|\/$/g, '')] || 0);
      var e = tem(chon(p, n || 10), n ? '✓ ' + n + 'gr' : '+10gr', n), i = a.lastElementChild; a.classList.add('mb-bai');
      if (i && i.tagName === 'I') i.before(e); else if (a.classList.contains('ls')) a.append(e); else a.prepend(e);
    });
  }
  /* Góc tự học: Cambridge mỗi bài 10gr; app đọc và nói thì quay video gửi nhóm được 10gr */
  function tuHoc() {
    if (!du || !/\/goc-tu-hoc\//.test(location.pathname)) return;
    [['/peekaboocambridge/', 'mỗi bài'], ['#razkids', ''], ['#acellus', '']].forEach(function (x) { var a = document.querySelector('.tile[href="' + x[0] + '"]'); if (!a || a.querySelector('mb-tem')) return; var e = tem(chon('goc' + x[0], 10), '+10gr'), s; if (x[1]) { s = document.createElement('mb-nho'); s.textContent = x[1]; e.append(s); } a.querySelector('div').append(e); });
  }
  /* món ở góc các ô: Part của đề thi thử, bài trong một Part (món của bài đó); toa Part, vé đề thi (món ngon nhất và tổng điểm các bài bên trong) */
  function goc() {
    [].forEach.call(document.querySelectorAll('a[data-gr][href^="#/t/"]'), mon1); dsBai(); tuHoc();
    var b = be(), B = b && doc()[b] || {}; [].forEach.call(document.querySelectorAll(':is(.plist a,.lst,.lcw a,.hwa,.htk a)[href^="#/t/"]:not([data-gr])'), function (a) {
      var k = trang() + a.getAttribute('href'), cu = a.querySelector('.mb-g'), top = B[k] || 0, n = top; if (cu) cu.remove();
      if (!/\/p\//.test(k)) for (var x in B) if (x.indexOf(k + '/p/') === 0) { n += B[x]; top = Math.max(top, B[x]); }
      a.classList.toggle('mb-co', !!n); if (!n) return;
      var g = document.createElement('span'), s = document.createElement('span'); g.className = 'mb-g'; s.className = 'mb-n'; var m = /\/p\//.test(k) ? chon(k, top) : top; g.title = tenMon(m) + ', ' + n + 'gr'; s.textContent = n; g.append(hinh(m), s); a.append(g);
    });
  }
  var st = document.createElement('style'); st.textContent = '.mb-mua{display:flex;justify-content:center;gap:2px;position:relative;font-style:normal}.mb-mua u{display:block;text-decoration:none;width:112px;height:115px;transform-origin:50% 96%}.mb-mua u:nth-of-type(2){animation-delay:.22s!important}.mb-mua u:nth-of-type(3){animation-delay:.44s!important}.mb-mua svg{display:block;width:100%;height:100%}.mb-mua b{position:absolute;top:26px;left:calc(50% - 84px);font:800 30px/1 "Baloo 2",Nunito,sans-serif;color:#C2410C;animation:mb-not 1.1s ease-in-out 8 both}.mb-mua b+b{left:auto;right:calc(50% - 84px);color:#32469D;animation-delay:.5s}' +
    '@keyframes mb-tung{0%,100%{transform:scale(1.08,.88)}45%,55%{transform:translateY(-24px) scale(.95,1.06)}}@keyframes mb-xoay{0%{transform:rotate(0)}70%,100%{transform:rotate(360deg)}}@keyframes mb-dance{0%,100%{transform:translateX(-12px) rotate(-11deg)}25%{transform:translateY(-8px)}50%{transform:translateX(12px) rotate(11deg)}75%{transform:translateY(-8px)}}@keyframes mb-bale{0%{transform:scaleX(1)}25%{transform:translateY(-9px) scaleX(.12)}50%{transform:translateY(-13px) scaleX(-1)}75%{transform:translateY(-9px) scaleX(.12)}100%{transform:scaleX(1)}}@keyframes mb-shake{0%,100%{transform:translateX(-6px) rotate(-5deg)}50%{transform:translateX(6px) rotate(5deg)}}@keyframes mb-not{0%{opacity:0;transform:translateY(14px)}40%{opacity:1}100%{opacity:0;transform:translateY(-22px) rotate(14deg)}}' +
    '.mb-mua.k0 u{animation:mb-tung .62s ease-in-out 13}.mb-mua.k1 u{animation:mb-xoay 1.3s ease-in-out 6;transform-origin:50% 60%}.mb-mua.k2 u{animation:mb-dance 1s ease-in-out 8}.mb-mua.k3 u{animation:mb-bale 1.5s linear 5}.mb-mua.k4 u{animation:mb-shake .17s ease-in-out 46 alternate}@media(prefers-reduced-motion:reduce){.mb-mua u,.mb-mua b{animation:none!important}}' +
    '.mb-b{display:block;font-style:normal;flex:none}.mb-b svg{display:block;width:100%;height:100%}.mb-roi{position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:2147483640}@media print{.mb-roi{display:none}}.mb-i{display:block;width:30px;height:30px;flex:none;cursor:pointer}.mb-d{display:inline-grid;grid-template-columns:auto auto;align-items:center;justify-content:start;gap:1px 8px;min-width:0;color:#C2410C;font-weight:800;line-height:1.15}.mb-d b{font-weight:800;min-width:0}.mb-d small{grid-column:1;grid-row:2;font:700 13px/1.2 Nunito,sans-serif;color:#4A4F75}.mb-d .mb-l{grid-column:2;grid-row:1/span 2}button.mb-l{flex:none;display:inline-grid;place-items:center;width:36px;height:36px;min-height:0;margin:0;padding:0;border:0;border-radius:50%;background:#32469D;color:#fff;cursor:pointer;box-shadow:none}.mb-i svg{display:block;width:100%;height:100%}' +
    '.mb-g{position:absolute;top:-15px;right:-13px;width:30px;height:30px}.mb-n{position:absolute;right:-7px;bottom:-3px;min-width:18px;height:18px;padding:0 3px;border-radius:9px;background:#C2410C;border:2px solid #fff;box-sizing:border-box;color:#fff;font:800 11px/14px Nunito,sans-serif;text-align:center}.plist a.mb-co{position:relative;margin:8px 10px 2px 0}.hwa.mb-co,.htk a.mb-co{position:relative}.hwa .mb-g{top:-12px;right:-4px;width:36px;height:36px;z-index:2}.hwa.me .mb-g{right:auto;left:-15px}.hwa .mb-i{width:36px;height:36px}.htk .mb-g{top:-10px;right:-4px;z-index:2}.lst .mb-g{top:-11px;right:-7px;width:32px;height:32px;z-index:3}.lst .mb-i{width:32px;height:32px}.lcw .mb-g{top:1px;right:6px;width:26px;height:26px;z-index:2}.lcw .mb-i{width:26px;height:26px}' +
    '.mb-gr{font:800 13px/1.25 Nunito,sans-serif;color:#C2410C;white-space:nowrap}.mb-gr.da{color:#17633F}' +
    '.hwa.mb-mo .hvi>i,.hwa.mb-mo .hbx small,.htk .mb-mo small{display:none}.hwa .mb-to{display:flex;justify-content:center;align-items:center}.hwa .mb-to .mb-i{width:34px;height:34px;margin:0 -3px}.hwa .mb-gr{font-size:13.5px;line-height:17px;margin-top:3px;padding:0 7px;border-radius:9px;background:#fff}' +
    '.htk .mb-mo .mb-to{order:-1}.htk .mb-to .mb-i{width:32px;height:32px}.htk .mb-mo b{font-size:20px;line-height:1}' +
    '.lst .mb-to{position:relative;display:grid;place-items:center;box-sizing:border-box;width:58px;height:58px;margin:0 auto 7px;border:4px solid #2f8fe0;border-radius:50%;background:#fff}.lst .mb-to .mb-i{width:38px;height:38px}.lst:hover .mb-to{transform:scale(1.08)}.lst.ok .mb-to{border-color:#35a75a;background:#E3F6E8}.lst.me .mb-to{border-color:#e8405f;background:#FFF3B0;box-shadow:0 0 0 4px #fff}' +
    '.lst.mb-mo b{position:absolute;left:-5px;top:-7px;z-index:3;box-sizing:border-box;width:auto;min-width:25px;height:25px;margin:0;padding:0 4px;border:2px solid #fff;border-radius:13px;background:#32469D;color:#fff;font-size:14px;line-height:1;box-shadow:none}.lst.mb-mo:hover b{transform:none}' +
    '.lst .mb-gr{position:absolute;right:-9px;bottom:-5px;padding:0 5px;border:2px solid #fff;border-radius:12px;background:#C2410C;color:#fff;font-size:12.5px;line-height:18px}.lst .mb-gr.da{background:#17633F}' +
    '.plist .mb-mo{display:inline-flex;align-items:center;flex-wrap:wrap;gap:4px}.plist .mb-to .mb-i{width:28px;height:28px}' +
    'mb-tem{display:grid;justify-items:center;align-content:center;flex:none;min-width:50px;font:800 13px/1.2 Nunito,sans-serif;color:#C2410C;white-space:nowrap;text-align:center}mb-tem.da{color:#17633F}mb-tem .mb-i{width:32px;height:32px;margin:0;padding:0;opacity:1;background:none;border-radius:0}mb-nho{font-size:12px;color:#4A4F75}.tile mb-tem{grid-auto-flow:column;justify-content:start;align-items:center;gap:4px;margin-top:5px;font-size:14px}.tile mb-nho{font-size:14px}a.it.mb-bai{grid-template-columns:64px minmax(0,1fr) auto auto}a.mb-bai:not(.it,.ls){display:flow-root}a.mb-bai:not(.it,.ls)>mb-tem{float:right;margin-left:8px}a.ws-row.mb-bai{grid-template-columns:34px 48px minmax(0,1fr) auto 16px}@media(max-width:360px){a.it.mb-bai{grid-template-columns:48px minmax(0,1fr) auto;gap:10px;padding:12px}a.it.mb-bai>i,a.ws-row.mb-bai>i{display:none}a.it.mb-bai>img{width:48px}a.ws-row.mb-bai{grid-template-columns:30px 40px minmax(0,1fr) auto;gap:8px}a.ws-row.mb-bai>img{width:40px}a.ws-row.mb-bai>b{width:30px;height:30px}}a.ls.mb-bai:not(.ws-row)>mb-tem{grid-auto-flow:column;align-items:center;justify-content:center;gap:4px;width:max-content;margin:8px auto 0;padding:1px 10px 1px 6px;border-radius:99px;background:#fff;font-size:14px}a.ls.mb-bai:not(.ws-row)>mb-tem .mb-i{width:28px;height:28px}@media print{mb-tem,.mb-to,.mb-gr{display:none!important}}'; document.head.append(st);
  window.PKMon = { vithap: vithap, MON: MON, diem: diem, ten: tenMon, chon: chon, dong: dong, hinh: hinh, chu: chu, tong: tong, cuoi: cuoi, cong: cong, noi: noi, im: im, dangLam: dangLam, khac: khac, roi: roi, MUC: MUC, muc: muc, boo: boo, lon: lon, len: len, nhac: nhac, ke: ke, chia: chia, so: so, DAY: DAY, tenBoo: tenBoo, docTen: docTen, datTen: datTen, mua: mua, ranh: function () { return !hang.length && (!au || au.paused || au.muted); }, be: be, ai: ai, cap: cap, doi: doi, wsXong: wsXong, vuon: { api: VAPI, goi: goiV, trangThai: trangThai, nhanVien: nhanVien, nuoi: nuoi, gvLam: gvLam } };
  document.addEventListener('pk:parts', goc); document.addEventListener('pk:vao', moGui); goc(); moGui();
  /* bấm vào hình món (bảng vinh danh, phiếu khen…) thì nghe đọc tên món; hình nằm trong nút hoặc liên kết thì để yên cho nút chạy */
  document.addEventListener('click', function (e) { var i = e.target.closest && e.target.closest('.mb-i[data-mon]'); if (i && !i.closest('a,button,label')) { e.stopPropagation(); noi(['mon-' + i.dataset.mon]); } }, true);
  if (sm) { sm.addEventListener('load', goc); sm.addEventListener('error', function () { du = 1; goc(); }); }
  addEventListener('pageshow', function (e) { if (e.persisted) goc(); });   /* làm xong bấm Back về danh sách: vẽ lại số gr */
  var cho; addEventListener('resize', function () { clearTimeout(cho); cho = setTimeout(goc, 200); });   /* đường ray vẽ lại khi đổi cỡ màn hình */
})();
