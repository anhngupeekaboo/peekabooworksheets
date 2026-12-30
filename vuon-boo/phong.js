/* Hai phòng của Vườn Boo, mở đè lên vườn:
   chiếu hoa: giáo viên gọi lớp về, ghi bảng, chat riêng với lớp; bàn chữ U: Admin họp với giáo viên, TA, văn phòng (có logo Peekaboo).
   vuon.js gọi PKPhong.mo(phòng, cách làm), rồi PKPhong.ve(phòng) mỗi nhịp. Phòng do máy chủ trả (phongRa trong may-chu/api.php):
   { ma, lop, chu: {id,n,l,g}, la: mình là người gọi, bang, ds: [[id, tên, loại, gr, đã tới]], chat: [[số, mã boo, tên, loại, chữ, lúc]] } */
(function () {
  var P = null, O = null, R = null, ck = '', cc = '', cs = 0, sua = 0, S, B, L, K, noi = {};
  var css = '#ph{position:fixed;inset:0;background:#FFF9DE;color:#22264A;font:700 15px/1.35 Nunito,sans-serif;touch-action:auto}#ph[hidden]{display:none}#ph *{box-sizing:border-box}#ph h2,#ph h3,#ph .ten{font-family:"Baloo 2",Nunito,sans-serif;font-weight:800;line-height:1.1;margin:0}' +
    '#phs{position:absolute;left:0;top:0;overflow:hidden}#phs>svg{position:absolute;left:0;top:0}#phs .g{position:absolute;transform:translate(-50%,-100%)}#phs .g>*{display:block;margin:auto}' +
    '#ph .ten{position:absolute;transform:translate(-50%,0);background:#FFF9DE;border:2px solid #32469D;border-radius:99px;padding:2px 10px;font-size:14px;white-space:nowrap;color:#1F2D6E}#ph .ten.v{border-color:#8A8DA8;color:#5B5F80;background:#EFEDE0}#ph .ten.p{background:#8E1A3C;border-color:#8E1A3C;color:#fff}#ph .ten.toi{background:#FFD204;border-color:#C2410C}#ph.nho .ten{font-size:11px;padding:1px 5px}' +
    '#phb{position:absolute;z-index:5;overflow:auto;white-space:pre-wrap;overflow-wrap:anywhere}#phb h2{color:inherit;background:none;padding:0;font-size:1.45em;margin-bottom:.2em}#phb.tr{opacity:1}#pht{position:absolute;z-index:3000;resize:none;border:3px solid #C2410C;border-radius:14px;background:#fff;color:#22264A;font:700 17px/1.4 Nunito,sans-serif;padding:10px 12px}' +
    '#phs .noi{position:absolute;z-index:2500;transform:translate(-50%,-100%);max-width:210px;background:#fff;border:2px solid #32469D;border-radius:16px;padding:5px 11px;font:800 14px/1.25 Nunito,sans-serif;color:#22264A;animation:none;overflow-wrap:anywhere}' +
    '#phn{position:absolute;left:12px;top:12px;z-index:3001;display:flex;justify-content:space-between;gap:6px;pointer-events:none}#phn>*{pointer-events:auto;display:flex;gap:6px}#ph button{font:800 15px/1.2 Nunito,sans-serif;border:2px solid #32469D;border-radius:99px;background:#fff;color:#32469D;min-height:44px;padding:6px 15px;white-space:nowrap;cursor:pointer}#ph button:hover{background:#FFF1C2}#ph button.c{background:#C2410C;border-color:#C2410C;color:#fff}#ph button.c:hover{background:#9A3412}#ph :focus-visible{outline:3px solid #F7921D;outline-offset:2px}#ph.nho button{font-size:14px;padding:6px 11px}' +
    '#phk{position:absolute;right:0;bottom:0;background:#FFF9DE;display:flex;flex-direction:column}#phk header{background:#FFD204;color:#32469D;padding:10px 16px;display:flex;align-items:center;gap:8px;flex:none}#phk header div{flex:1;min-width:0;color:#22264A}#phk h3{font-size:22px;color:#32469D;outline:0!important}#phc{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:10px 14px;display:flex;flex-direction:column;gap:7px}#phc b{color:#8E1A3C}#phc .h b{color:#32469D}#phc small{color:#5B5F80;font-weight:600}#phk form{display:flex;gap:8px;padding:8px 12px;flex:none}#phk input{flex:1;min-width:0;min-height:44px;border:2px solid #32469D;border-radius:16px;background:#fff;padding:6px 12px;font:700 16px/1.2 Nunito,sans-serif;color:#22264A}#phl{margin:0 12px;background:#FFE4CC;border-radius:12px;padding:6px 12px;color:#8A2A06}#phl[hidden],#phk form[hidden]{display:none}#ph.nho #phk header{padding:4px 12px}#ph.nho #phk h3{font-size:18px;display:inline;margin-right:8px}#ph.nho #phk header button{min-height:40px}' +
    'body.oph .bk,body.oph .bk-t,body.oph .bk-m{display:none}body.oph #con{z-index:5;left:auto;right:332px;top:12px;bottom:auto}body.oph #mang{z-index:5}@media(max-width:699px){body.oph #con{right:12px}}@media print{#ph{display:none}}';
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function svg(w, h, x) { var t = document.createElement('div'); t.innerHTML = '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" aria-hidden="true">' + x + '</svg>'; return t.firstChild; }
  function day(n) { for (var a = [], i = 0; i < n; i++) a.push(i); return a; }
  function dung() {
    if (R) return; var st = el('style'); st.textContent = css; document.head.append(st);
    R = el('section'); R.id = 'ph'; R.hidden = true; S = el('div'); S.id = 'phs'; var n = el('div'); n.id = 'phn'; K = el('aside'); K.id = 'phk';
    K.innerHTML = '<header><div><h3 id="phh" tabindex="-1"></h3><span id="phd" aria-live="polite"></span></div><button type="button" id="phg">Gọi lại</button></header><div id="phc" role="log" aria-label="Tin nhắn trong phòng" tabindex="0"></div><p id="phl" role="alert" hidden></p><form id="phf"><input id="phi" autocomplete="off" aria-label="Tin nhắn"><button class="c">Gửi</button></form>';
    R.append(S, n, K); document.getElementById('hop').before(R); L = K.querySelector('#phc');
    K.querySelector('#phg').onclick = function () { O.goiLai(); };
    K.querySelector('#phf').onsubmit = function (e) { e.preventDefault(); var i = K.querySelector('#phi'), s = i.value.trim(); if (!s || cs) return; cs = 1; O.chat(s).then(function (r) { bao(r.ok ? '' : r.error); if (r.ok) { i.value = ''; ve(r.phong); L.scrollTop = 1e6; } }).catch(function () { bao('Mạng đang chậm. ' + (O.be ? 'Con' : 'Bạn') + ' gửi lại nhé.'); }).then(function () { cs = 0; }); };
    addEventListener('resize', function () { if (P) { ck = ''; ve(P); } });
  }
  function bao(s) { var e = K.querySelector('#phl'); e.textContent = s || ''; e.hidden = !s; }
  function nut() {
    var n = R.querySelector('#phn'), t = el('div'), p = el('div'), x = function (ten, c, f, o) { var b = el('button', c, ten); b.type = 'button'; b.onclick = f; o.append(b); return b; }; n.replaceChildren(t, p);
    if (sua) { x('Thôi', '', function () { sua = 0; thoiSua(); }, t); x('Lưu bảng', 'c', luu, p); return; }
    x(P.la ? 'Về vườn' : 'Rời phòng', '', function () { dong(); O.roi(); }, t); if (P.la) { x('Kết thúc', '', function () { dong(); O.ket(); }, p); x('Viết bảng', 'c', viet, p); }
  }
  function viet() { sua = 1; nut(); var t = el('textarea'); t.id = 'pht'; t.maxLength = 400; t.value = P.bang || ''; t.placeholder = 'Dòng đầu là tiêu đề, các dòng sau là nội dung'; t.setAttribute('aria-label', 'Nội dung bảng'); ['left', 'top', 'width', 'height'].forEach(function (k) { t.style[k] = B.style[k]; }); S.append(t); t.focus(); }
  function thoiSua() { var t = R.querySelector('#pht'); if (t) t.remove(); nut(); }
  function luu() { var t = R.querySelector('#pht'), s = t.value; O.bang(s).then(function (r) { if (!r.ok) return bao(r.error); bao(''); sua = 0; thoiSua(); ve(r.phong); }).catch(function () { bao('Mạng đang chậm. Bạn bấm Lưu bảng lại nhé.'); }); }
  function chuBang() {   /* chữ to nhất mà vẫn vừa bảng */
    var s = (P.bang || '').trim(), d = s.split('\n'), co = +B.dataset.co; B.replaceChildren(el('h2', '', s ? d[0] : O.ten), document.createTextNode(s ? d.slice(1).join('\n') : P.la ? 'Bấm Viết bảng để ghi nội dung.' : ''));
    for (; co >= 12; co--) { B.style.fontSize = co + 'px'; if (B.scrollHeight <= B.clientHeight + 1) break; }
  }
  function boo(b, s) { var i = el('img'); i.alt = ''; i.src = O.anh({ l: b[2], g: b[3] }); i.style.width = s * [.72, .78, .84, .92, 1, 1.05, 1.1, 1.1][b[2] === 'd' ? 6 : O.muc(b[3])] + 'px'; return i; }
  function veCanh() {
    var W = innerWidth, H = innerHeight, D = W < 700, w = D ? W : W - 320, h = D ? H - Math.min(230, H * .36) : H, U = P.lop[0] === '@', q = D ? Math.min(1, w / 375, h / 540) : Math.min(1, w / 960, h / 760);
    R.classList.toggle('nho', D); S.style.width = w + 'px'; S.style.height = h + 'px'; R.querySelector('#phn').style.width = w - 24 + 'px';
    K.style.cssText = D ? 'left:0;top:' + h + 'px;border-top:3px solid #32469D' : 'top:0;width:320px;border-left:3px solid #32469D'; S.replaceChildren(); noi = {};
    var toi1 = P.ds.filter(function (b) { return b[4]; }).length, N = P.ds; if (N.length > Math.max(12, toi1)) N = N.filter(function (b) { return b[4]; }).concat(N.filter(function (b) { return !b[4]; })).slice(0, Math.max(12, toi1));
    var them = function (x, y, e, z) { var g = el('div', 'g'); g.style.cssText = 'left:' + x + 'px;top:' + y + 'px;z-index:' + Math.round(z || y); g.append(e); S.append(g); return g; };
    var ten = function (x, y, t, c, z) { var e = el('div', 'ten ' + (c || ''), t); e.style.left = x + 'px'; e.style.top = y + 'px'; e.style.zIndex = Math.round(z || y + 60); S.append(e); };
    var ngoi = function (x, y, b, s, ghe, ho, zt) { them(x, y, ghe(s, !b[4])); if (b[4]) them(x, y - ho, boo(b, s * .9), y + 1); noi[b[0]] = [x, y - s * 1.05]; ten(x, y + 2, b[1] + (b[4] || D || U ? '' : ', chưa tới'), b[4] ? b[0] === O.toi ? 'toi' : '' : 'v', zt || y + 3); };
    var bang = function (x, y, a, b, mau, co) { B = el('div'); B.id = 'phb'; B.dataset.co = Math.round(co); B.style.cssText = 'left:' + x + 'px;top:' + y + 'px;width:' + a + 'px;height:' + b + 'px;padding:' + b * .08 + 'px ' + a * .055 + 'px;' + mau; S.append(B); };
    var n = N.length, c = P.chu, chuB = [c.id, c.n, c.l, c.g, 1];
    if (U) {
      var tg = h * (D ? .4 : .42), soi = day(10).map(function (i) { return '<path d="M0 ' + (tg + (h - tg) * i / 9) + 'H' + w + '" stroke="#D9A05B" stroke-width="2"/>'; }).join('');
      S.append(svg(w, h, '<rect width="' + w + '" height="' + tg + '" fill="#FCE3C0"/><rect y="' + (tg - 30 * q) + '" width="' + w + '" height="' + 30 * q + '" fill="#F4C98A"/><rect y="' + tg + '" width="' + w + '" height="' + (h - tg) + '" fill="#E9B872"/>' + soi + (D ? '' : [.09, .91].map(function (k) { return '<g transform="translate(' + (w * k - 58 * q) + ' ' + 96 * q + ') scale(' + q * .94 + ')"><rect width="124" height="170" rx="62" fill="#fff"/><rect x="9" y="9" width="106" height="152" rx="53" fill="#BFE6F5"/><path d="M9 118q26-34 53-8t53-10v18a53 43 0 0 1-106 0z" fill="#8CC56A"/><path d="M62 9v152M9 86h106" stroke="#fff" stroke-width="6"/></g>'; }).join('')) + '<ellipse cx="' + w / 2 + '" cy="' + h * .76 + '" rx="' + w * .47 + '" ry="' + h * .2 + '" fill="#D98C4A" opacity=".45"/>'));
      /* logo trên tường, ngay trên bảng */
      var lw = D ? 150 * q : 236 * q, lg = el('img'); lg.alt = 'Peekaboo English Center'; lg.src = '../assets/home/logo.png'; lg.style.cssText = 'position:absolute;z-index:6;background:#fff;border:3px solid #FFD204;border-radius:14px;padding:' + (D ? '5px 9px' : '8px 14px') + ';width:' + lw + 'px;left:' + (w - lw) / 2 + 'px;top:' + (D ? 62 : 14) + 'px'; S.append(lg);
      var by = D ? 62 + 46 * q : 14 + 78 * q, bw = w * (D ? .74 : .46); bang((w - bw) / 2, by, bw, tg - by - (D ? 10 : 40 * q), 'background:#2F6B4F;border:' + (D ? 7 : 9) + 'px solid #A8632B;border-radius:14px;color:#fff', D ? 16 : 23 * q);
      var G = function (s, v) { return svg0(s, s * 1.1, '0 0 100 110', '<path d="M12 40a38 38 0 0 1 76 0v44H12z" fill="' + (v ? '#8E97C8' : '#32469D') + '"/><path d="M22 42a28 28 0 0 1 56 0v36H22z" fill="' + (v ? '#A9B0D8' : '#4A60BC') + '"/><path d="M20 84v26M80 84v26" stroke="#1F2D6E" stroke-width="8"/>'); };
      var hg = D ? 6 : 8, m = D ? 3 : 2, hai = n > hg + 2 * m; if (hai) hg = D ? 8 : 11; var s = (D ? hai ? 43 : 56 : hai ? 74 : 92) * q, yT = h * (hai ? D ? .595 : .62 : D ? .545 : .57), x0 = w * .2, x1 = w - x0, a0 = w * (D ? .02 : .08), a1 = w - a0, yB = h * (D ? .95 : .93), tr = Math.min(n, hg), sau = hai ? Math.max(0, Math.min(hg, n - hg - 2 * m)) : 0, i = 0;
      var hangT = function (so, y) { day(so).forEach(function (k) { ngoi(a0 + (a1 - a0) * (k + .5) / so, y, N[i++], s, G, D ? 13 * q : 24 * q, y + 4); }); };
      if (sau) hangT(sau, yT - s * 1.42); hangT(tr, yT + 8);
      day(n - i).forEach(function (k) { var y0 = yT + (D ? 99 : 150) * q, y = y0 + Math.min((D ? 80 : 142) * q, (h - (D ? 20 : 32) - y0) / (m - 1)) * Math.floor(k / 2); if (N[i]) ngoi(k % 2 ? w - x0 * .5 : x0 * .5, y, N[i++], s, G, D ? 13 * q : 24 * q); });
      var t = (D ? 26 : 40) * q, d = 'M' + a0 + ' ' + yT + 'H' + a1 + 'V' + (yT + t * 1.4) + 'H' + x1 + 'V' + yB + 'H' + (x1 - t * 1.6) + 'V' + (yT + t * 1.4) + 'H' + (x0 + t * 1.6) + 'V' + yB + 'H' + x0 + 'V' + (yT + t * 1.4) + 'H' + a0 + 'Z';
      them(w / 2, h, svg(w, h, '<path d="' + d + '" fill="#8A4B1F" stroke="#8A4B1F" stroke-width="12" stroke-linejoin="round" transform="translate(0 ' + 12 * q + ')"/><path d="' + d + '" fill="#C97B3A" stroke="#C97B3A" stroke-width="12" stroke-linejoin="round"/>'), yT + 9.4);
      S.querySelectorAll('.ten').forEach(function (e) { var y = parseFloat(e.style.top); if (Math.abs(y - yT - 10) < 2) { e.style.zIndex = Math.round(yT + 40); e.style.top = yT - 3 + 'px'; } });
      var ps = (D ? 92 : 150) * q; them(w / 2, h * (D ? .875 : .89), boo(chuB, ps), 900); ten(w / 2, h * (D ? .88 : .895), c.n, 'p', 901); noi[c.id] = [w / 2, h * .88 - ps];
    } else {
      var tr1 = h * (D ? .3 : .34), den = function (x, y, k) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><path d="M0-30V0M0 44v26" stroke="#8E1A3C" stroke-width="3"/><ellipse cy="22" rx="24" ry="22" fill="#D8342B"/><path d="M-9 1q-8 21 0 42M9 1q8 21 0 42" stroke="#FFD204" stroke-width="2.5" fill="none"/><path d="M-10 0H10M-10 44H10" stroke="#FFD204" stroke-width="6"/></g>'; }, e1 = function (rx, ry, a) { return '<ellipse cx="' + w / 2 + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" ' + a + '/>'; }, cy = h * (D ? .69 : .7), ry = h * (D ? .275 : .25);
      S.append(svg(w, h, '<rect width="' + w + '" height="' + h + '" fill="#FFD9B0"/><path d="M0 ' + (tr1 - 20) + 'Q' + w * .25 + ' ' + (tr1 - 70) + ' ' + w * .5 + ' ' + (tr1 - 24) + 'T' + w + ' ' + (tr1 - 34) + 'V' + h + 'H0z" fill="#A9D68A"/><path d="M0 ' + (tr1 + 16) + 'Q' + w * .4 + ' ' + (tr1 - 22) + ' ' + w + ' ' + (tr1 + 10) + 'V' + h + 'H0z" fill="#8CC56A"/><path d="M0 26Q' + w / 2 + ' ' + (D ? 60 : 80) + ' ' + w + ' 26" stroke="#8E1A3C" stroke-width="3" fill="none"/>' + (D ? [.1, .9] : [.1, .22, .78, .9]).map(function (k) { return den(w * k, (D ? 72 : 78) + 26 * (1 - 4 * (k - .5) * (k - .5)), (D ? .66 : 1) * q); }).join('') + e1(w * (D ? .485 : .46), ry * 1.07, 'fill="#8E1A3C"') + e1(w * (D ? .467 : .445), ry, 'fill="#D8342B"') + e1(w * (D ? .435 : .42), ry * .9, 'fill="none" stroke="#FFD204" stroke-width="4" stroke-dasharray="2 14" stroke-linecap="round"')));
      [['apricot', .07, D ? 66 : 160], ['kumquat', .93, D ? 52 : 112]].forEach(function (z) { var im = el('img'); im.alt = ''; im.src = 'hinh/' + z[0] + '.svg'; im.style.width = z[2] * q + 'px'; them(w * z[1], h * (D ? .42 : .47), im, 3); });
      var bw2 = w * (D ? .66 : .44), by2 = D ? 64 : 34 * q, bh = h * (D ? .245 : .3); them(w / 2, by2 + bh + (D ? 22 : 42 * q), svg(bw2, bh + 30, '<path d="M' + bw2 * .16 + ' 0V' + (bh + 30) + 'M' + bw2 * .84 + ' 0V' + (bh + 30) + '" stroke="#8A4B1F" stroke-width="' + (D ? 9 : 14) + '" stroke-linecap="round"/>'), 4);
      bang((w - bw2) / 2, by2, bw2, bh, 'background:#FFF1C2;border:' + (D ? 7 : 8) + 'px solid #A8632B;border-radius:20px;color:#5A2A0C', D ? 16 : 23 * q);
      var C = ['#32469D', '#F2A900', '#2F7D5B'], G2 = function (j) { return function (s, v) { return svg0(s, s * .36, '0 0 100 36', '<ellipse cx="50" cy="21" rx="48" ry="15" fill="#5A1030"/><ellipse cx="50" cy="16" rx="48" ry="15" fill="' + (v ? '#C9A9A0' : C[j % 3]) + '"/><ellipse cx="50" cy="15" rx="33" ry="8" fill="#fff" opacity=".28"/>'); }; };
      var s2 = (D ? n > 18 ? 40 : n > 12 ? 46 : n > 8 ? 58 : 66 : n > 18 ? 66 : n > 12 ? 78 : n > 8 ? 92 : 106) * q;
      /* chia đều theo chiều dài vòng chiếu, để hai đầu không chật hơn ở giữa */
      var it = Math.min(1, .6 + n * .06), X = w * (D ? .385 : .375) * it, Y = ry * (D ? .8 : .78) , M = [0], j, u = 240, pt = function (k) { var g = Math.PI * 2 * k / u - Math.PI / 2; return [w / 2 + X * Math.cos(g), cy + s2 * .16 + Y * Math.sin(g)]; }, trong = function (p, k) { return D && n > 12 && k % 2 ? [w / 2 + (p[0] - w / 2) * .7, cy + (p[1] - cy) * .72] : p; }; for (j = 1; j <= u; j++) { var A = pt(j - 1), Z = pt(j); M.push(M[j - 1] + Math.hypot(Z[0] - A[0], (Z[1] - A[1]) * 1.25)); }
      N.forEach(function (b, k) { var v = M[u] * ((k + (n % 2 ? 0 : .5)) / n), a = 0; while (M[a] < v) a++; var p = trong(pt(a), k); ngoi(p[0], p[1], b, s2, G2(k), (D ? 8 : 14) * q * s2 / 80); });
      var ps2 = (D ? n > 12 ? 78 : 90 : 146) * q, qy = cy + ps2 * .42; them(w / 2, qy, boo(chuB, ps2)); ten(w / 2, qy + 3, c.n, 'p'); noi[c.id] = [w / 2, qy - ps2];
    }
    if (sua) { var tx = R.querySelector('#pht'); if (!tx) { sua = 0; nut(); } }
  }
  function svg0(w, h, vb, x) { var t = document.createElement('div'); t.innerHTML = '<svg width="' + w + '" height="' + h + '" viewBox="' + vb + '" aria-hidden="true">' + x + '</svg>'; return t.firstChild; }
  function ve(d) {
    if (!P || !d) return; var cu = P; P = d; var tx = R.querySelector('#pht'), k = JSON.stringify([d.ds, d.chu]); if (k !== ck) { ck = k; veCanh(); if (tx && sua) { ['left', 'top', 'width', 'height'].forEach(function (z) { tx.style[z] = B.style[z]; }); S.append(tx); } chuBang(); } else if (cu.bang !== d.bang) chuBang();
    var a = d.ds.filter(function (b) { return b[4]; }).length; R.querySelector('#phd').textContent = !d.ds.length ? '' : a + ' / ' + d.ds.length + (d.lop[0] === '@' ? ' người đã tới' : ' bạn đã về lớp');
    var j = JSON.stringify(d.chat); if (j !== cc) {
      var dau = !cc, gan = L.scrollHeight - L.scrollTop - L.clientHeight < 60, cuoi = cu.chat && cu.chat.length ? cu.chat[cu.chat.length - 1][0] : 0; cc = j;
      L.replaceChildren.apply(L, d.chat.length ? d.chat.map(function (c) { var e = el('div', c[3] === 'h' ? 'h' : ''); e.append(el('b', '', c[2]), ' ' + c[4] + ' ', el('small', '', new Date(c[5] * 1000).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }))); return e; }) : [el('div', '', O.trong)]);
      if (gan || dau) L.scrollTop = 1e6; if (!dau) d.chat.forEach(function (c) { var p = noi[c[1]]; if (c[0] <= cuoi || !p) return; var e = el('div', 'noi', c[4].length > 70 ? c[4].slice(0, 68) + '…' : c[4]); e.style.left = Math.max(80, Math.min(S.clientWidth - 80, p[0])) + 'px'; e.style.top = Math.max(60, p[1]) + 'px'; S.append(e); setTimeout(function () { e.remove(); }, 5000); });
    }
  }
  function mo(d, o) {
    dung(); O = o; P = d; ck = cc = ''; sua = 0; R.hidden = false; document.body.classList.add('oph'); R.setAttribute('aria-label', o.ten); K.querySelector('#phh').textContent = o.ten; K.querySelector('#phg').hidden = !d.la; var i = K.querySelector('#phi'); i.maxLength = o.be ? 80 : 200; i.placeholder = o.be ? 'Write in English' : o.nhac; K.querySelector('#phf button').textContent = o.be ? 'Send' : 'Gửi';
    K.querySelector('#phf').hidden = !!o.khoa; bao(o.khoa || ''); nut(); ve(d); K.querySelector('#phh').focus({ preventScroll: true });
  }
  function dong() { if (!P) return; P = null; sua = 0; R.hidden = true; document.body.classList.remove('oph'); }
  window.PKPhong = { mo: mo, ve: ve, dong: dong, dang: function () { return P ? P.ma : ''; } };
})();
