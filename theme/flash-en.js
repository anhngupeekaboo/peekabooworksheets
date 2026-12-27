/* Tạo tự động từ flash.js bằng tools/ielts45/build.py, không sửa tay */
/* Flashcard 2 mặt dùng chung cho Movers, Flyers, KET, PET, IELTS.
   Mặt trước: từ vựng. Mặt sau: ảnh + định nghĩa tiếng Anh + nghĩa tiếng Việt. Chỉ đọc tiếng Anh.
   - Tự lật: học sinh bấm thẻ, mỗi mặt đọc một lần.
   - Lật tự động: đọc từ → lật → đọc định nghĩa → sang thẻ sau.
   - Hai mẫu Boo, học sinh tự đổi (nhớ trên máy): peek = Boo ló đầu, talk = Boo nói. Hình Boo trong theme/fc/boo/.
   PKFlash(el, cards, {list:el2}); card = {w,p,ipa,d,vi,e,pic:'1f436+1f3e0',img:'<svg…>',a,ad}
   ipa: để trống thì lấy phiên âm trong theme/fc/ipa.json (trừ trang Starters trở xuống).
   a / ad: file mp3, hoặc mã 12 ký tự trong theme/fc/a/. pic: tên file trong theme/fc/i/. */
(function () {
  var BASE = document.currentScript.src.replace(/flash-en\.js.*$/, '') + 'fc/';
  var SPEEDS = [[0.6, '0.6×'], [0.8, '0.8×'], [1, '1×'], [1.2, '1.2×']];
  var url = function (a) { return a && /^[0-9a-f]{12}$/.test(a) ? BASE + 'a/' + a + '.mp3' : a };
  var el = function (tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n };
  var btn = function (cls, txt, label, fn) { var b = el('button', cls, txt); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.onclick = fn; return b };
  var get = function (k) { try { return localStorage.getItem(k) } catch (e) { return null } };
  var put = function (k, v) { try { localStorage.setItem(k, v) } catch (e) { } };
  var pics = function (c) {
    if (c.pic) return c.pic.split('+').map(function (p) { return '<img src="' + BASE + 'i/' + p + '.webp" alt="" draggable="false">' }).join('');
    return (c.img || '').replace(/<img /, '<img class="ph" draggable="false" ');
  };

  /* hai mẫu Boo: [mặt trước, mặt sau] đổi theo từng thẻ */
  var SKINS = { peek: ['Peeking Boo', 'photo'], talk: ['Talking Boo', 'mega'] };
  var BOO = { peek: [['photo', 'mail'], ['gram', 'laugh'], ['laptop', 'tick'], ['read', 'plan']], talk: [['mega', 'stars'], ['speak', 'idea'], ['chat', 'cheer'], ['teacher', 'wink']] };
  var boo = function (n) { return BASE + 'boo/' + n + '.webp' };
  var svg = function (cls, box, body, more) { return '<svg class="' + cls + '" viewBox="' + box + '" aria-hidden="true" ' + (more || '') + '>' + body + '</svg>' };
  var RAINBOW = svg('pkf-rb', '0 0 210 110', '<path d="M10 110a95 95 0 0 1 190 0" stroke="#FF8FA8"/><path d="M25 110a80 80 0 0 1 160 0" stroke="#FFD95E"/><path d="M40 110a65 65 0 0 1 130 0" stroke="#fff"/>');
  var CLOUDS = svg('pkf-cl', '0 0 600 92', '<path d="M0 92V50Q38 8 84 40q40-54 96-8 48-22 78 22 40-32 80 0 28-54 88-26 60-36 92 18 46-20 82 10v36z"/>', 'preserveAspectRatio="none"');
  var SCALLOP = svg('pkf-sc', '0 0 600 24', '<path d="M0 25V14' + 'q25-22 50 0'.repeat(12) + 'V25z"/>', 'preserveAspectRatio="none"');
  var TAIL = svg('pkf-tail', '0 0 80 66', '<path d="M10 0Q14 40 2 60 48 48 66 0"/>');
  var BITS = ['<path d="m37 6 9 20 22 3-16 15 4 22-19-11-19 11 4-22L6 29l22-3z" fill="#FFD204"/>', '<path d="M37 66C-6 38 12 6 37 23c25-17 43 15 0 43z" fill="#FF7FA3"/>', '<g fill="#A996F2"><circle cx="37" cy="18" r="13"/><circle cx="56" cy="32" r="13"/><circle cx="49" cy="54" r="13"/><circle cx="25" cy="54" r="13"/><circle cx="18" cy="32" r="13"/></g><circle cx="37" cy="38" r="12" fill="#FFE27A"/>'];
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var fonts = function () {
    if (document.getElementById('pkf-font')) return;
    var l = document.createElement('link'); l.id = 'pkf-font'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Andika&family=Baloo+2:wght@700;800&family=Grandstander:wght@700;900&family=Playpen+Sans:wght@500;700;800&display=swap';
    document.head.append(l);
  };

  /* phiên âm dùng chung: {từ: '/…/'} hoặc {từ: [[chữ có trong nghĩa Việt, '/…/'], …, ['', '/…/']]} */
  var IPA = null;
  var needIpa = function (cards) { return !/starters|tinykids|smartkids|superkids/.test(location.pathname) && cards.some(function (c) { return !c.ipa }) };
  var loadIpa = function () { return IPA = IPA || fetch(BASE + 'ipa.json?v=1').then(function (r) { return r.ok ? r.json() : {} }).catch(function () { return {} }) };
  var ipaOf = function (D, w, vi) {
    var k = (w || '').replace(/[’‘]/g, "'").trim().toLowerCase(), r = Object.prototype.hasOwnProperty.call(D, k) ? D[k] : '';
    return typeof r === 'string' ? r : r.filter(function (x) { return (vi || '').toLowerCase().indexOf(x[0]) >= 0 })[0][1];
  };

  window.PKFlash = function (root, cards, opt) {
    if (typeof root === 'string') root = document.getElementById(root);
    opt = opt || {};
    cards.forEach(function (c) { var f = (window.PKFAM || {})[c.w]; if (f) { c.wf = f[0]; c.co = f[1] } });
    var N = cards.length, order = cards.map(function (_, i) { return i }), at = 0, back = false, auto = false, playing = false, done = false, run = 0;
    var speed = +get('pk-fc-speed') || 1;
    if (!SPEEDS.some(function (s) { return s[0] === speed })) speed = 1;
    var skin = SKINS[get('pk-fc-boo')] ? get('pk-fc-boo') : 'peek';
    fonts();
    var au = new Audio(), ahead = new Audio(); ahead.preload = 'auto';
    var cur = function () { return cards[order[at]] };

    root.classList.add('pkf'); root.innerHTML = '';
    var set = el('div', 'pkf-set'), mode = el('div', 'pkf-seg'), spd = el('div', 'pkf-spd', 'Reading speed'), ss = el('div', 'pkf-seg');
    var mHand = btn('', '👆 I flip', '', function () { setAuto(false) }), mAuto = btn('', '🔁 Auto flip', '', function () { setAuto(true) });
    mode.append(mHand, mAuto);
    var sb = SPEEDS.map(function (s) { var b = btn('', s[1], 'Reading speed ' + s[1], function () { speed = s[0]; put('pk-fc-speed', speed); rate(); paint() }); ss.append(b); return b });
    var sk = el('div', 'pkf-seg pkf-sk'), kb = Object.keys(SKINS).map(function (k) {
      var b = btn('', '', 'Style: ' + SKINS[k][0], function () { if (skin === k) return; skin = k; put('pk-fc-boo', k); paint(); hop() }), i = el('img');
      i.src = boo(SKINS[k][1]); i.alt = ''; b.append(i, el('span', '', SKINS[k][0])); sk.append(b); return [k, b];
    });
    spd.append(ss); set.append(mode, spd, sk);
    var bar = el('div', 'pkf-bar'), fill = el('i'); bar.append(fill);
    var card = el('div', 'pkf-card'), inn = el('div', 'pkf-in'), FA = el('div', 'pkf-f pkf-a'), FB = el('div', 'pkf-f pkf-b'), A = el('div', 'pkf-pan'), B = el('div', 'pkf-pan');
    card.tabIndex = 0; card.setAttribute('role', 'button');
    FA.innerHTML = FB.innerHTML = TAIL; FA.append(A); FB.append(B); inn.append(FA, FB); card.append(inn);
    var stage = el('div', 'pkf-stage'), pal = el('div', 'pkf-boo'), face = el('img'); face.alt = ''; face.draggable = false; pal.append(face);
    var main = btn('go', '', '', function () { auto ? (playing ? pause() : start()) : side() });
    var ctl = el('div', 'pkf-ctl'); ctl.append(btn('ar', '◀', 'Previous card', function () { go(-1) }), main, btn('ar', '▶', 'Next card', function () { go(1) }));
    var sub = el('div', 'pkf-sub'), cnt = el('span', 'pkf-cnt');
    sub.append(btn('', '⏮ Start', '', function () { jump(0) }), cnt, btn('', '🔀 Shuffle', '', shuffle));
    var row = el('div', 'pkf-row'); row.append(pal, ctl);
    stage.append(el('i', 'pkf-paw l'), el('i', 'pkf-paw r'), card, row);
    root.append(set, bar, stage, sub);

    function hop() { if (calm || !pal.animate) return; pal.animate([{ transform: 'translateY(30px) scale(1.06,.9)' }, { transform: 'translateY(-10px) scale(.97,1.05)', offset: .55 }, { transform: 'none' }], { duration: 480, easing: 'ease-out' }) }
    function burst() {
      if (calm || !card.animate) return;
      for (var i = 0; i < 9; i++) (function (i) {
        var b = el('i', 'pkf-bit'), a = i / 9 * 6.283, d = 130 + Math.random() * 60, x = Math.cos(a) * d, y = Math.sin(a) * d;
        b.innerHTML = svg('', '0 0 74 74', BITS[i % 3]); stage.append(b);
        b.animate([{ transform: 'scale(.2)', opacity: 1 }, { transform: 'translate(' + x + 'px,' + y + 'px) rotate(' + i * 40 + 'deg)', opacity: 1, offset: .6 }, { transform: 'translate(' + x * 1.1 + 'px,' + (y * 1.1 + 30) + 'px) scale(.6)', opacity: 0 }], { duration: 850, easing: 'ease-out' }).onfinish = function () { b.remove() };
      })(i);
    }

    function rate() { au.defaultPlaybackRate = au.playbackRate = speed; au.preservesPitch = au.webkitPreservesPitch = true }
    function hush() { run++; au.onended = au.onerror = null; au.pause(); try { speechSynthesis.cancel() } catch (e) { } }
    /* đọc một đoạn tiếng Anh rồi gọi next(ok) */
    function read(src, text, next) {
      hush(); var my = run, fin = false;
      var end = function (ok) { if (fin || my !== run) return; fin = true; next && next(ok) };
      if (window.PK) { try { PK.stopChain && PK.stopChain(); PK.player && PK.player.pause() } catch (e) { } }
      var voice = function () {
        try {
          var u = new SpeechSynthesisUtterance(text); u.lang = 'en-GB'; u.rate = 0.9 * speed;
          u.onend = function () { end(true) }; u.onerror = function () { end(true) }; speechSynthesis.speak(u);
          setTimeout(function () { end(true) }, 2500 + text.length * 110 / speed);
        } catch (e) { end(true) }
      };
      if (!src) return voice();
      au.src = url(src); rate();
      au.onended = function () { end(true) };
      au.onerror = function () { if (my === run) voice() };
      var p = au.play();
      if (p) p.then(rate, function (e) { if (e && e.name === 'NotAllowedError') end(false) });
    }
    function wait(ms, fn) { var my = run; setTimeout(function () { if (my === run) fn() }, ms) }
    function side(next) { var c = cur(); back ? read(c.ad, c.d, next) : read(c.a, c.w, next) }

    function viet(c) {
      if (!c.vi) return '';
      var b = btn('pkf-vb', '🇻🇳 Show Vietnamese', '', function (e) { e.stopPropagation(); hien() }), hien = function () { var v = el('div', 'pkf-v', c.vi); v.lang = 'vi'; v.setAttribute('role', 'status'); b.replaceWith(v) };
      b.hien = hien; return b;
    }
    function fam(c) {
      var f = el('div', 'pkf-fam'), row = function (cls, name) { var r = el('div', cls); r.append(el('b', '', name)); f.append(r); return r };
      var vi = function (s, t) { if (t) { var m = el('em', '', t); m.lang = 'vi'; s.append(m) } return s };
      if (c.wf.length) { var a = row('wf', 'Word family'); c.wf.forEach(function (x) { var s = el('span', '', x[0] + ' '); s.append(el('i', '', x[1])); a.append(vi(s, x[2])) }) }
      if (c.co.length) { var k = row('co', 'Collocations'); c.co.forEach(function (x) { k.append(vi(el('span', '', x[0]), x[1])) }) }
      return f;
    }
    function draw(jumped) {
      var c = cur(), n = c.w.length, t = Math.max.apply(0, c.w.split(/[\s\/-]+/).map(function (x) { return x.length })); /* t: từ dài nhất, để chữ không bị ngắt giữa từ trên điện thoại */
      if (jumped) { inn.classList.add('now'); card.classList.remove('back'); void inn.offsetWidth }
      A.innerHTML = RAINBOW + CLOUDS; B.innerHTML = '';
      A.append(el('div', 'pkf-w' + (n > 22 ? ' l' : n > 12 ? ' m' : '') + (t > 13 ? ' tt' : t > 9 ? ' t' : ''), c.w));
      if (c.ipa) A.append(el('div', 'pkf-ipa', c.ipa));
      if (c.p) A.append(el('div', 'pkf-p', c.p));
      A.append(viet(c));
      A.append(el('div', 'pkf-hint', auto ? '' : '👆 Tap to flip'));
      var pic = pics(c), top = el('div', 'pkf-top' + (pic ? '' : ' no')), d = el('div', 'pkf-pic'), low = el('div', 'pkf-low');
      if (pic) { d.innerHTML = pic; top.append(d) }
      low.innerHTML = SCALLOP; B.append(top, low);
      low.append(el('div', 'pkf-d', c.d));
      if (c.e) low.append(el('div', 'pkf-e', c.e));
      if (c.wf) low.append(fam(c));
      low.append(el('div', 'pkf-hint', auto ? '' : '👆 Tap to flip back'));
      if (jumped) { void inn.offsetWidth; inn.classList.remove('now') }
      var nx = cards[order[(at + 1) % N]]; ahead.src = url(back ? nx.a : c.ad) || '';
      new Image().src = boo(BOO[skin][at % 4][1]);
      paint();
    }
    function paint() {
      card.classList.toggle('back', back);
      FA.setAttribute('aria-hidden', back); FB.setAttribute('aria-hidden', !back);
      stage.className = 'pkf-stage ' + skin + ' k' + at % 4;
      (skin === 'peek' ? stage : row).prepend(pal);
      var f = boo(BOO[skin][at % 4][+back]); if (face.src !== f) { face.src = f; hop() }
      kb.forEach(function (x) { x[1].setAttribute('aria-pressed', x[0] === skin) });
      card.setAttribute('aria-label', back ? 'Back: ' + cur().d : 'Front: ' + cur().w);
      cnt.textContent = (at + 1) + ' / ' + N; fill.style.width = (at + 1) / N * 100 + '%';
      mHand.setAttribute('aria-pressed', !auto); mAuto.setAttribute('aria-pressed', auto);
      sb.forEach(function (b, i) { b.setAttribute('aria-pressed', SPEEDS[i][0] === speed) });
      main.textContent = !auto ? '🔊 Listen again' : playing ? '⏸ Pause' : done ? '↺ Start again' : '▶ Continue';
      main.classList.toggle('on', auto && playing);
    }
    function flip() { back = !back; paint(); if (back) burst() }

    /* chế độ tự động */
    function step() {
      paint();
      side(function (ok) {
        if (!ok) { pause(); return }
        if (!back) { var vb = A.querySelector('.pkf-vb'); if (vb) vb.hien(); return wait(vb ? 1600 : 600, function () { flip(); wait(450, step) }) }
        wait(1300 + Math.min(1200, cur().d.length * 25), function () {
          if (at === N - 1) { playing = false; done = true; lock(false); paint(); return }
          at++; back = false; draw(true); wait(350, step);
        });
      });
    }
    function start() { if (done) { done = false; at = 0; back = false; draw(true) } playing = true; lock(true); step() }
    function pause() { hush(); playing = false; lock(false); paint() }
    function setAuto(v) { if (v === auto) { if (v && !playing) start(); return } hush(); auto = v; playing = done = false; back = false; draw(true); if (v) start(); else lock(false) }
    function jump(i) { hush(); at = (i + N) % N; back = false; done = false; draw(true); if (auto) { if (playing) step() } else side() }
    function go(d) { jump(at + d) }
    function shuffle() { for (var i = N - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = order[i]; order[i] = order[j]; order[j] = t } jump(0) }
    card.onclick = function () {
      if (auto) { playing ? pause() : start(); return }
      flip(); side();
    };
    /* giữ màn hình sáng khi thẻ đang tự chạy */
    var wl = null;
    function lock(on) { try { if (on && !wl && navigator.wakeLock) navigator.wakeLock.request('screen').then(function (l) { if (playing) wl = l; else l.release() }, function () { }); if (!on && wl) { wl.release(); wl = null } } catch (e) { } }

    document.addEventListener('keydown', function (e) {
      if (e.target.closest('input,textarea,select,a')) return;
      var onBtn = e.target.closest('button'), r = card.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1);
      else if ((e.key === ' ' || e.key === 'Enter') && !onBtn) { if (e.key === 'Enter' && e.target !== card) return; e.preventDefault(); card.onclick() }
    });
    /* bấm loa ở bảng từ thì thẻ dừng đọc */
    document.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b && !root.contains(b) && /say|snd|playall|pkf-s/.test(b.className + b.id)) { hush(); if (playing) { playing = false; lock(false) } paint() } }, true);

    var rows = null;
    if (opt.list) {
      var tb = el('table', 'pkf-list'); rows = cards.map(function (c) {
        var tr = el('tr'), i = el('td', 'i'), w = el('td', 'w'), d = el('td', 'd'), v = el('td', 'v', '');
        i.innerHTML = c.pic ? '<img loading="lazy" src="' + BASE + 'i/' + c.pic.split('+')[0] + '.webp" alt="">' : '';
        var hear = function (s, t) { return function () { rows.forEach(function (x) { x.classList.toggle('on', x === tr) }); read(s, t) } };
        w.append(btn('pkf-s', '🔊', 'Listen: ' + c.w, hear(c.a, c.w)), c.w); if (c.ipa) w.append(el('div', 'pkf-li', c.ipa)); d.append(btn('pkf-s', '📖', 'Listen to the definition', hear(c.ad, c.d)), c.d);
        tr.append(i, w, d, v); tb.append(tr); return tr;
      });
      (typeof opt.list === 'string' ? document.getElementById(opt.list) : opt.list).append(tb);
    }
    draw(true);
    /* thẻ chưa có phiên âm: tải xong thì điền vào, không vẽ lại thẻ đang học */
    if (needIpa(cards)) loadIpa().then(function (D) {
      cards = cards.map(function (c, i) {
        var p = c.ipa ? '' : ipaOf(D, c.w, c.vi); if (!p) return c;
        if (rows) rows[i].querySelector('.w').append(el('div', 'pkf-li', p));
        return Object.assign({}, c, { ipa: p });
      });
      if (cur().ipa && !A.querySelector('.pkf-ipa')) A.querySelector('.pkf-w').after(el('div', 'pkf-ipa', cur().ipa));
    });
  };

  /* Dữ liệu có sẵn trên trang → thẻ. pic, a, ad: chuỗi ngăn bằng dấu phẩy, bỏ trống khi không có. */
  var cut = function (s) { return (s || '').split(',') }, p2 = function (i) { return String(i + 1).padStart(2, '0') };
  var POS = { n: 'noun', v: 'verb', adj: 'adjective', adv: 'adverb', pv: 'phrasal verb', phr: 'phrase', prep: 'preposition', exp: 'expression', conj: 'conjunction', pron: 'pronoun' };
  /* V: [từ, loại từ, định nghĩa, nghĩa Việt, ví dụ, nhãn]; audio trong dir */
  PKFlash.v = function (el, V, dir, pic, ad) { pic = cut(pic); ad = cut(ad); PKFlash(el, V.map(function (v, i) { return { w: v[0], p: POS[v[1]] || v[1], d: v[2], vi: v[3], e: v[4], pic: pic[i], a: dir + 'w' + p2(i) + '.mp3', ad: ad[i] || dir + 'd' + p2(i) + '.mp3' } })) };
  /* W: [từ, loại từ, phiên âm, định nghĩa, nghĩa Việt] */
  PKFlash.k = function (el, W, pic, a, ad) { pic = cut(pic); a = cut(a); ad = cut(ad); PKFlash(el, W.map(function (v, i) { return { w: v[0], p: POS[v[1]] || v[1], ipa: v[2], d: v[3], vi: v[4], pic: pic[i], a: a[i], ad: ad[i] } })) };
  /* CARDS của Movers: {w,p,ipa,img,d,vi,e,a,ad} */
  PKFlash.m = function (el, C, pic) { pic = cut(pic); PKFlash(el, C.map(function (c, i) { return Object.assign({}, c, { pic: pic[i] }) })) };
})();
