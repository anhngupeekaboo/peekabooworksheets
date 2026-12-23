/* Peekaboo theme – được lookup/lookup.js nạp trên các trang bài tập của lesson plan (Kids / SuperKids).
   Cùng kiểu với cổng giáo viên và trang văn phòng: thanh trắng có logo, khung vàng cong, nền kem, thẻ nhiều màu nhạt.
   Thêm mascot Boo theo dạng bài (img/boo-*.svg, vẽ bằng tools/theme/boo.py) và các nút: chọn bài, bài trước / tiếp, làm lại,
   về Day, Day trước / sau, bài của con, nội dung và video.
   Lesson plan và cổng giáo viên dùng cam.css riêng, không nạp file này. Tắt theme cho 1 trang: <html data-no-theme>. */
(function () {
  if (window.__pkTheme) return; window.__pkTheme = 1;
  var root = document.documentElement, body = document.body;
  var BASE = document.currentScript.src.replace(/[^\/]*$/, ''), SITE = new URL('../', BASE).href;
  if (!body || root.hasAttribute('data-no-theme')) return;
  if (!root.classList.contains('pkt') && !document.querySelector('link[rel=stylesheet][href*="/sk.css"]')) return;
  root.classList.add('pkt', 'pkt-sk');

  function el(tag, cls, kids, attrs) {
    var e = document.createElement(tag); if (cls) e.className = cls;
    [].concat(kids || []).forEach(function (k) { if (k) e.append(k); });
    for (var a in attrs || {}) e.setAttribute(a, attrs[a]);
    return e;
  }
  function pill(text, href, cls) { return el('a', 'pk-b ' + (cls || ''), [text], { href: href }); }
  function boo(kind, still) { return el('img', 'pk-boo', [], { src: BASE + 'img/boo-' + kind + '.svg' + (still ? '#still' : ''), alt: '', width: 192, height: 208 }); }
  function store(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function getDoc(url) { return fetch(url).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (t) { return new DOMParser().parseFromString(t, 'text/html'); }); }
  var dir = function (u) { return new URL(u, location.href).pathname.replace(/index\.html$/, ''); };

  /* ---------- trang này là gì ---------- */
  var SK = window.SK, main = document.querySelector('.main'), top = document.querySelector('.top');
  if (!main || !top) return;
  var here = dir('./'), lessons = main.querySelector('.lessons'), kind = SK ? 'ex' : lessons ? 'day' : 'list';
  var POSE = { flash: 'flash', match: 'match', pairs: 'pairs', speak: 'speak', gram: 'gram', spell: 'gram', order: 'match', build: 'gram', hear: 'match' };
  var ICON = { '🃏': 'flash', '🔗': 'match', '🎴': 'pairs', '🎤': 'speak', '📘': 'gram', '🔤': 'gram', '🔢': 'match' };
  root.classList.add('pk-' + kind);

  /* ---------- khoá theo Day: học sinh mở link Day nào thì chỉ thấy Day đó và các Day trước ----------
     Mốc = Day của link vừa mở (mở từ ngoài: tin nhắn, dán địa chỉ, hoặc link giao bài ?b=). Nhớ trong tab (sessionStorage
     'pk-day': {cấp độ: Day}); localStorage giữ bản sao cho tab mới mở từ trong trang bài. Giáo viên (🔑), văn phòng và người
     vào từ cổng giáo viên / lesson plan thấy đủ các Day. Đây là ẩn giao diện, không phải bảo mật. */
  var LOCK = 'pk-day', lvl = (here.match(/\/kids\/([a-z0-9-]+)\//) || (/\/superkids\//.test(here) ? [0, 'superkids-b'] : []))[1] || '';
  var firstDay = function (p) { var x = String(p).match(/\/day(\d+)/); return x ? +x[1] : 0; };
  var staff = false;
  var lock = (function () {
    function sget(k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } }
    function save(o, both) { try { sessionStorage.setItem(LOCK, JSON.stringify(o)); if (both) localStorage.setItem(LOCK, JSON.stringify(o)); } catch (e) {} return o; }
    var q = new URLSearchParams(location.search), given = q.has('b') || q.has('giao');
    try { staff = !given && !sessionStorage.getItem('pka-assign') && !!(sessionStorage.getItem('pk-teacher') || sessionStorage.getItem('pk-office')); } catch (e) {}
    if (staff) return {};
    var now = sget(LOCK), day = firstDay(here), one = {}, ref = document.referrer, inside = ref.indexOf(SITE) === 0 || /^\/peekaboo(teacher|office|dashboard)\//.test(ref.replace(location.origin, ''));   /* mở từ web giáo viên / văn phòng (assign/shell.js) */
    var ty = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0] || {}).type || 'navigate';
    if (day) {
      one[lvl] = day;
      if (given || (ty === 'navigate' && !inside) || (!now && !inside)) return save(one, true);
    }
    if (!now) now = save(inside && /\/(kids|superkids|noidung)\//.test(ref) && store(LOCK) || {});
    if (day && now[lvl] && day > now[lvl]) { now[lvl] = day; save(now, true); }
    return now;
  })();
  var locked = Object.keys(lock).length > 0;
  function allowed(u) { return !lock[lvl] || firstDay(new URL(u, location.href).pathname) <= lock[lvl]; }
  if (locked && kind === 'list') [].forEach.call(main.querySelectorAll('.days .dy'), function (a) {
    var u = a.getAttribute('href') ? new URL(a.getAttribute('href'), location.href).pathname : '', t = (a.textContent.match(/Day\s*(\d+)/) || [])[1];
    var l2 = (u.match(/\/kids\/([a-z0-9-]+)\//) || (/\/superkids\//.test(u) ? [0, 'superkids-b'] : []))[1] || lvl;
    var d = firstDay(u) || +t || 0;
    if (!lock[l2] || d > lock[l2]) a.remove();
  });

  /* điểm tốt nhất của mỗi bài, chỉ nhớ trên máy của bé */
  var BEST = 'pk-best', best = store(BEST) || {};
  document.addEventListener('pk:score', function (e) {
    var d = e.detail || {}; if (!d.total || !SK) return;
    var p = Math.round(100 * d.score / d.total); best = store(BEST) || {};
    if (!(best[here] >= p)) { best[here] = p; try { localStorage.setItem(BEST, JSON.stringify(best)); } catch (x) {} }
    paintSteps();
  });

  /* ---------- đầu trang ---------- */
  var nav = el('nav', '', [], { 'aria-label': 'Main menu' });
  /* học sinh không có đường về trang chủ web: bỏ nút Home, logo dẫn về Day (trang bài) hoặc đứng yên */
  if (staff) nav.append(pill('Home', SITE)); if (!locked) nav.append(pill('All levels', SITE + 'kids/', 'on'));
  var head = el('header', 'pk-h', el('div', 'pk-w', [el('a', 'pk-logo', el('img', '', [], { src: SITE + 'assets/home/logo.png', alt: 'Anh Ngữ Peekaboo', width: 440, height: 99 }), staff ? { href: SITE } : kind === 'ex' ? { href: '../' } : {}), nav]));

  var txt = top.querySelector('.t'), stars = top.querySelector('.stars'), h1 = txt.querySelector('h1');
  var m = h1.textContent.match(/^(.+?)(\s+[·–]\s+)(\D.*)$/);   /* "Day 1 – 2 · Countries", "Exercise 3 – Choose the word" */
  if (m) { h1.textContent = ''; h1.append(m[1], el('span', 'pk-sep', [m[2]]), el('span', 'pk-sub', [m[3]])); }
  if (stars) txt.append(stars);
  var hero = el('section', 'pk-hero', el('div', 'pk-w', [txt, boo(SK ? POSE[SK.type] || 'quiz' : 'day')]));
  top.replaceWith(head, hero);

  /* ảnh của bé: mặc định mascot, tự tải ảnh lên; chỉ lưu trên máy của bé, tách theo tên bé (máy dùng chung) */
  var AVA = 'pk-ava', who = function () { var s = store('pka-student'); return s && s.name ? s.name + '|' + (s.nick || '') : 'me'; };
  var js = el('script', '', [], { src: BASE + 'avatar.js?v=1' });
  js.onload = function () {
    var all = store(AVA) || {}, b = PKAva.make({ value: all[who()] || all.me, small: kind === 'ex', label: 'My photo', note: 'Ảnh chỉ lưu trên máy này.', save: function (v) {
      var m = store(AVA) || {}; m[who()] = v;
      try { localStorage.setItem(AVA, JSON.stringify(m)); } catch (e) { return 'This device is full. The photo was not saved.'; }
    } });
    if (kind === 'ex') nav.append(b); else hero.firstChild.prepend(b);
  };
  document.head.append(js);

  /* ---------- các nút ---------- */
  setTimeout(function () {   /* đang làm bài được giao thì thanh trên cùng (assign.js) đã có nút Bài của con; không thì mở lại bài được giao gần nhất */
    var l = (store('pka-my') || [])[0];
    /* giáo viên / văn phòng (đã đăng nhập cổng giáo viên, hoặc từng tạo link giao bài trên máy này) không hiện nút My homework */
    var gv = false; try { gv = !!(sessionStorage.getItem('pk-portal') || sessionStorage.getItem('pk-office') || localStorage.getItem('pka-gvname')); } catch (e) {}
    if (!gv && !document.querySelector('.pka-bar') && l && l.href) nav.insertBefore(pill('My homework', l.href), nav.querySelector('.pk-ava'));
  }, 600);

  var steps = el('div', 'pk-steps', [], { role: 'navigation', 'aria-label': 'Exercises' });
  function paintSteps() {
    [].forEach.call(document.querySelectorAll('[data-p]'), function (a) {
      var p = best[a.getAttribute('data-p')]; if (p == null) return;
      a.classList.add('ok');
      if (a.classList.contains('ls')) { var s = a.querySelector('.pk-sc') || a.appendChild(el('span', 'pk-sc')); s.textContent = 'Best: ' + p + '%'; }
    });
  }

  if (kind === 'ex') {
    var n = +(here.match(/bai-(\d+)\/$/) || [])[1] || 0, nxt = SK.next && !/^(\.\.\/?)+$/.test(SK.next) ? SK.next : '';
    main.prepend(steps);
    var back = pill('← ', '../', 'day'); back.append(el('i', '', ['Back to']), 'Day'); steps.append(back);
    var again = el('button', 'pk-b', ['Start again'], { type: 'button' }); again.onclick = function () { location.reload(); };
    main.append(el('div', 'pk-bar', [n > 1 ? pill('← Previous', '../bai-' + (n - 1) + '/') : pill('← Back to Day', '../'), again, nxt ? pill('Next →', nxt, 'solid') : pill('Finish the Day', '../', 'solid')]));
    getDoc('../').then(function (d) {
      [].forEach.call(d.querySelectorAll('.lessons a.ls[href]'), function (a, i) {
        var u = new URL(a.getAttribute('href'), new URL('../', location.href)), t = a.querySelector('b + span');
        var s = el('a', 'pk-n', [String(i + 1)], { href: u.href, 'data-p': u.pathname, title: t ? t.textContent : '', 'aria-label': 'Exercise ' + (i + 1) + (t ? ', ' + t.textContent : '') });
        if (u.pathname === here) { s.classList.add('on'); s.setAttribute('aria-current', 'page'); }
        steps.append(s);
      });
      paintSteps();
    }).catch(function () {});
  }

  if (kind === 'day') {
    var cards = [].slice.call(lessons.querySelectorAll('a.ls[href]')), res = main.querySelector('.res') || el('div', 'res');
    cards.forEach(function (a) {
      a.setAttribute('data-p', dir(a.getAttribute('href')));
      var ic = a.querySelector('.ic'); if (ic) ic.replaceWith(boo(ICON[ic.textContent.trim()] || 'quiz', true));
    });
    var todo = cards.filter(function (a) { return best[a.getAttribute('data-p')] == null; });
    if (cards.length) {
      var go = el('button', 'pk-b solid', [todo.length === cards.length ? 'Start' : todo.length ? 'Continue' : 'Practise again'], { type: 'button' });
      go.onclick = function () { location.href = (todo[0] || cards[0]).href; };
      res.prepend(go);
    }
    lessons.before(res);
    paintSteps();
    /* nội dung bài học, video, shadowing (noidung/map.json) */
    var k = here.match(/\/kids\/([a-z-]+)\/day(\d+)/);
    if (k) fetch(SITE + 'noidung/map.json').then(function (r) { return r.json(); }).then(function (M) {
      var u = (M[k[1]] || []).filter(function (x) { return +k[2] >= x.from && +k[2] <= x.to; })[0]; if (!u) return;
      var page = SITE + 'noidung/' + k[1] + '/' + u.n;
      res.append(pill('Lesson content', page + '.html'), pill('Presentation', page + '.html#presentation'));
      if (u.sh) res.append(pill('Shadowing', page + '-shadowing/'));
      (u.vids || []).slice(0, 1).forEach(function (v) { var a = pill('Video', v[1]); a.target = '_blank'; a.rel = 'noopener'; res.append(a); });
    }).catch(function () {});
    /* Day trước / Day sau, theo thứ tự ở trang cấp độ */
    getDoc('../').then(function (d) {
      var L = [].map.call(d.querySelectorAll('.days a.dy[href]'), function (a) { var h = a.querySelector('h3'); return { u: new URL(a.getAttribute('href'), new URL('../', location.href)), t: h ? h.textContent.trim() : '' }; }).filter(function (x) { return allowed(x.u.href); });   /* không có nút sang Day sau Day được gửi */
      var i = L.map(function (x) { return x.u.pathname; }).indexOf(here); if (i < 0) return;
      main.append(el('div', 'pk-bar', [i > 0 ? pill('← ' + L[i - 1].t, L[i - 1].u.href) : null, pill('All Days', '../'), i < L.length - 1 ? pill(L[i + 1].t + ' →', L[i + 1].u.href, 'solid') : null]));
    }).catch(function () {});
  }

  /* ---------- cuối trang ---------- */
  var hills = el('div', 'pkt-hills', [], { 'aria-hidden': 'true' }), foot = el('div', 'pkt-foot', [], { role: 'contentinfo' });
  foot.innerHTML = '<p>Địa chỉ: 85 Hoàng Hoa Thám, P Phú Lợi, TP HCM</p><p>Hotline: <a href="tel:0888545159">0888545159</a></p><p>Designed and compiled by Anhngupeekaboo</p>';
  body.append(hills, foot);
})();
