/* Peekaboo – double-tap dictionary.
   Double-click (computer) or double-tap (phone/tablet) any English word to see
   its Vietnamese meaning and hear it read aloud. Add to a page with
   <script src="(path to site root)/lookup/lookup.js" defer></script>
   Word data: lookup/d/*.json, built by tools/build_dict.py (CC BY-SA 4.0, see lookup/LICENSE.md). */
(function () {
  if (window.__pkLookup) return; window.__pkLookup = 1;
  var me = document.currentScript && document.currentScript.src;
  var BASE = me ? me.replace(/[^\/]*$/, '') : 'lookup/';
  /* Audio .mp3 của bài tập nằm ở Hostinger, địa chỉ trang vẫn là github.io. Trang cứ viết đường dẫn như cũ (audio/s01.mp3):
     đoạn này đổi sang KHO khi trang phát tiếng; Hostinger lỗi, chưa có file hoặc im quá CHO mili giây thì lấy lại ở GitHub.
     Hostinger vừa bị treo thì 10 phút sau đó lấy ở GitHub trước (GitHub không có file thì quay lại Hostinger).
     File mới đưa vào repo tự chép sang Hostinger trong 30 phút (~/audio-peekaboo/capnhat.sh trên máy chủ). */
  (function () {
    if (!me || !/\.github\.io$/.test(new URL(me).hostname) || window.__pkKho) return; window.__pkKho = 1;
    var KHO = 'https://anhngupeekaboo.com/tailieu/audio/', GOC = new URL('../', BASE).href, CHO = 3000, NHO = 'pk-kho-treo';
    var P = HTMLMediaElement.prototype, S = Object.getOwnPropertyDescriptor(P, 'src'), phat = P.play, ghi = P.setAttribute, doc = P.getAttribute, A = window.Audio;
    function kho(u) {
      try { u = new URL(u, document.baseURI).href; } catch (e) { return null; }
      return u.indexOf(GOC) === 0 && /\.mp3([?#]|$)/i.test(u) ? { goc: u, moi: KHO + u.slice(GOC.length) } : null;
    }
    function dangTreo() { try { return Date.now() - (+sessionStorage.getItem(NHO) || 0) < 6e5; } catch (e) { return false; } }
    /* nơi đang lấy bị lỗi: sang nơi còn lại, đang phát dở thì phát tiếp */
    function lui(el, k) {
      if (el.__kho !== k || k.het && !k.treo) return k.sau;
      clearTimeout(k.hen); S.set.call(el, k.git || k.het ? k.moi : k.goc);   /* bỏ Hostinger vì chậm mà GitHub không có file: quay lại chờ Hostinger */
      k.treo = 0; k.het = 1;
      return k.sau = k.phat ? phat.call(el) : Promise.resolve();
    }
    /* Hostinger treo (không báo lỗi, cũng không gửi gì về) thì trang im luôn: chờ CHO rồi sang GitHub */
    function canh(el, k) {
      if (k.git || k.het || k.hen) return;
      k.hen = setTimeout(function () {
        k.hen = 0; if (el.__kho !== k || k.het || !k.phat || el.readyState > 0) return;
        try { sessionStorage.setItem(NHO, Date.now()); } catch (e) {}
        var p = lui(el, k); k.treo = 1; if (p) p.catch(function () {});
      }, CHO);
    }
    function dat(el, u) {
      var k = kho(u); if (el.__kho) clearTimeout(el.__kho.hen); el.__kho = k;
      if (!k) return false;
      k.git = dangTreo();
      if (!el.__khoNghe) { el.__khoNghe = 1; el.addEventListener('error', function (e) { var c = el.__kho; if (c && (!c.het || c.treo) && e.target === el) { e.stopImmediatePropagation(); var p = lui(el, c); if (p) p.catch(function () {}); } }, true); }
      S.set.call(el, k.git ? k.goc : k.moi); return true;
    }
    Object.defineProperty(P, 'src', { configurable: true, enumerable: true, get: function () { return this.__kho ? this.__kho.goc : S.get.call(this); }, set: function (u) { if (!dat(this, u)) S.set.call(this, u); } });
    P.setAttribute = function (n, v) { if (String(n).toLowerCase() !== 'src' || !dat(this, v)) ghi.call(this, n, v); };
    P.getAttribute = function (n) { return this.__kho && String(n).toLowerCase() === 'src' ? this.__kho.goc : doc.call(this, n); };
    P.play = function () {
      var el = this, u = S.get.call(el);
      if (!el.__kho && u && el.paused && !el.currentTime) dat(el, u);   /* src đã đặt trước khi file này chạy */
      var k = el.__kho; if (!k || k.het) return phat.call(el);
      k.phat = 1; canh(el, k);
      return phat.call(el).catch(function (e) { if (e && e.name === 'AbortError' && el.__kho === k) { if (k.sau) return k.sau; throw e; } if (e && e.name === 'NotAllowedError') throw e; var p = lui(el, k); if (p) return p; throw e; });
    };
    P.pause = (function (dung) { return function () { if (this.__kho) { this.__kho.phat = 0; clearTimeout(this.__kho.hen); this.__kho.hen = 0; } return dung.call(this); }; })(P.pause);
    window.Audio = function (u) { var a = new A(); if (arguments.length) a.src = u; return a; }; window.Audio.prototype = A.prototype;
    function quet(n) {
      if (n.nodeType !== 1) return;
      (n.tagName === 'AUDIO' ? [n] : [].slice.call(n.getElementsByTagName('audio'))).forEach(function (a) { if (!a.__kho && a.paused && !a.currentTime && doc.call(a, 'src')) dat(a, doc.call(a, 'src')); });
    }
    quet(document.documentElement);
    new MutationObserver(function (l) { l.forEach(function (m) { [].forEach.call(m.addedNodes, quet); }); }).observe(document, { childList: true, subtree: true });
  })();
  /* theme lesson plan: chỉ các trang bài tập của lesson plan (Cambridge, IELTS… giữ giao diện riêng) */
  if (/\/(kids|superkids)\//.test(location.pathname)) (function () { var h = document.head || document.documentElement, r = document.documentElement; if (r.hasAttribute('data-no-theme')) return;
    if (!r.classList.contains('pkt')) { var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = BASE + '../theme/theme.css?v=8'; h.appendChild(l); }
    var s = document.createElement('script'); s.src = BASE + '../theme/theme.js?v=17'; s.async = false; h.appendChild(s); })();
  /* mẫu A cho trang đề test + nút 📌 Ghim hình / Ghim bài đọc – theme/ws-pin.js */
  (function () { var a = document.createElement('script'); a.src = BASE + '../theme/ws-pin.js?v=1'; a.defer = true; (document.head || document.documentElement).appendChild(a); })();
  /* assignment mode (📤 Giao bài) – assign/assign.js */
  (function () { var a = document.createElement('script'); a.src = BASE + '../assign/assign.js'; a.defer = true; (document.head || document.documentElement).appendChild(a); })();
  /* nộp bài trước, xem đáp án và bài mẫu sau – assign/nop-truoc.js */
  (function () { var a = document.createElement('script'); a.src = BASE + '../assign/nop-truoc.js?v=1'; a.async = false; (document.head || document.documentElement).appendChild(a);
    var d = document.createElement('script'); d.src = BASE + '../assign/lap-dan-y.js?v=1'; d.async = false; (document.head || document.documentElement).appendChild(d); })();   /* + Planning table cho bài Writing Story */
  /* IELTS: thanh exercise trên đầu bài – ielts/topnav.js */
  if (/\/ielts-(listening-dang-\d|reading|cambridge)\/[^\/]+\/(index\.html)?$/.test(location.pathname)) (function () { var t = document.createElement('script'); t.src = BASE + '../ielts/topnav.js?v=1'; t.defer = true; (document.head || document.documentElement).appendChild(t); })();
  var POS = { n: 'danh từ', v: 'động từ', a: 'tính từ', d: 'phó từ', e: 'giới từ', p: 'đại từ', c: 'liên từ', o: 'thán từ', idiom: 'thành ngữ', abbr: 'viết tắt' };
  var shards = {};
  var pop = null, lastTouch = null, touchLookupAt = 0;

  /* ---------- styles ---------- */
  var css = '.pk-lk{position:absolute;z-index:2147483000;max-width:min(340px,calc(100vw - 16px));min-width:200px;background:#fff;color:#1f2a44;border:2px solid #2a6fdb;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.22);font:15px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;text-align:left;padding:10px 12px 10px;-webkit-user-select:none;user-select:none}' +
    '.pk-lk *{box-sizing:border-box}' +
    '.pk-lk-h{display:flex;align-items:center;gap:8px;margin-bottom:4px}' +
    '.pk-lk-w{font-weight:800;font-size:19px;color:#2a6fdb;flex:1;word-break:break-word}' +
    '.pk-lk button{all:unset;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;font-size:16px;line-height:1}' +
    '.pk-lk .pk-lk-s{background:#2a6fdb;color:#fff;padding:6px 12px;font-weight:700;font-size:14px!important;gap:4px}' +
    '.pk-lk .pk-lk-s:active{transform:scale(.95)}' +
    '.pk-lk .pk-lk-x{width:28px;height:28px;color:#667;background:#eef2f8}' +
    '.pk-lk-b{max-height:min(46vh,320px);overflow:auto;-webkit-overflow-scrolling:touch}' +
    '.pk-lk-ctx{background:#fff6d6;border-radius:8px;padding:4px 8px;margin:4px 0 6px;font-weight:600}' +
    '.pk-lk-ctx small{display:block;font-weight:700;color:#a07400;font-size:11px;text-transform:uppercase;letter-spacing:.03em}' +
    '.pk-lk-core{background:#e6f7ec}.pk-lk-core small{color:#1d7a43}' +
    '.pk-lk-g{margin:4px 0}' +
    '.pk-lk-p{display:inline-block;font-size:11px;font-weight:700;color:#fff;background:#8a96b0;border-radius:6px;padding:1px 6px;margin-bottom:2px}' +
    '.pk-lk-g ol{margin:0;padding-left:20px}.pk-lk-g li{margin:1px 0}' +
    '.pk-lk-n{color:#667;font-size:13px;font-style:italic;margin:2px 0}' +
    '.pk-lk-m{color:#667;font-size:14px}' +
    '@media print{.pk-lk{display:none!important}}';
  var st = document.createElement('style'); st.textContent = css; (document.head || document.documentElement).appendChild(st);
  /* stop double-tap zoom so a double tap reaches the page (pinch zoom still works) */
  try { document.documentElement.style.touchAction = document.documentElement.style.touchAction || 'manipulation'; } catch (e) {}

  /* ---------- data ---------- */
  function key(w) { var k = (w + '__').slice(0, 2); return k.replace(/[^a-z]/g, '_'); }
  function loadShard(k) {
    if (!shards[k]) shards[k] = fetch(BASE + 'd/' + k + '.json').then(function (r) { if (!r.ok) throw 0; return r.json(); }).catch(function () { delete shards[k]; return null; });
    return shards[k];
  }
  function get(w) { return loadShard(key(w)).then(function (d) { return d && d[w] ? d[w] : null; }); }
  function candidates(w) {
    var c = [w], L = w.length;
    function add(x) { if (x && x.length > 1 && c.indexOf(x) < 0) c.push(x); }
    add(w.replace(/'s$/, '')); add(w.replace(/s'$/, ''));
    if (/ies$/.test(w)) add(w.slice(0, -3) + 'y');
    if (/es$/.test(w)) add(w.slice(0, -2));
    if (/s$/.test(w)) add(w.slice(0, -1));
    if (/ied$/.test(w)) add(w.slice(0, -3) + 'y');
    if (/ed$/.test(w)) { add(w.slice(0, -2)); add(w.slice(0, -1)); if (w[L - 3] === w[L - 4]) add(w.slice(0, -3)); }
    if (/ing$/.test(w)) { add(w.slice(0, -3)); add(w.slice(0, -3) + 'e'); if (w[L - 4] === w[L - 5]) add(w.slice(0, -4)); }
    if (/iest$/.test(w)) add(w.slice(0, -4) + 'y');
    if (/ier$/.test(w)) add(w.slice(0, -3) + 'y');
    if (/est$/.test(w)) { add(w.slice(0, -3)); add(w.slice(0, -2)); }
    if (/er$/.test(w)) { add(w.slice(0, -2)); add(w.slice(0, -1)); }
    if (/ly$/.test(w)) add(w.slice(0, -2));
    if (w.indexOf('-') > 0) add(w.replace(/-/g, ''));
    return c;
  }
  function find(w) {
    var c = candidates(w), i = 0;
    function next() {
      if (i >= c.length) return Promise.resolve(null);
      var x = c[i++];
      return get(x).then(function (e) { return e ? { w: x, e: e } : next(); });
    }
    return next().then(function (hit) {
      if (!hit || !hit.e.r) return hit;
      return get(hit.e.r[0]).then(function (b) { hit.base = b; return hit; });
    });
  }
  function glossary(w) {
    var out = [], lw = w.toLowerCase(), c = candidates(lw);
    var D = window.VI_DICT;
    if (D) for (var i = 0; i < c.length; i++) if (D[c[i]]) { out.push(D[c[i]]); break; }
    var V = window.VOCAB;
    if (Array.isArray(V)) for (var j = 0; j < V.length; j++) {
      var r = V[j]; if (Array.isArray(r) && typeof r[0] === 'string' && c.indexOf(r[0].toLowerCase()) >= 0 && r[4]) { out.push(r[4]); break; }
    }
    return out;
  }

  /* ---------- speech ---------- */
  var voice = null;
  function pickVoice() {
    try {
      var vs = speechSynthesis.getVoices() || [];
      voice = vs.find(function (v) { return /en[-_]GB/i.test(v.lang); }) || vs.find(function (v) { return /en[-_]US/i.test(v.lang); }) || vs.find(function (v) { return /^en/i.test(v.lang); }) || null;
    } catch (e) {}
  }
  try { pickVoice(); speechSynthesis.addEventListener('voiceschanged', pickVoice); } catch (e) {}
  var au = null;
  function say(t) {
    try {
      if (window.speechSynthesis && voice) {
        var u = new SpeechSynthesisUtterance(t); u.lang = voice.lang; u.voice = voice; u.rate = 0.85;
        speechSynthesis.cancel(); speechSynthesis.speak(u); return;
      }
    } catch (e) {}
    try { /* devices without an English voice: Google Translate audio */
      if (au) au.pause();
      au = new Audio('https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=en&q=' + encodeURIComponent(t));
      au.play().catch(function () {});
    } catch (e) {}
  }

  /* ---------- popup ---------- */
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function close() { if (pop) { pop.remove(); pop = null; } }
  function groups(box, e) {
    (e.g || []).forEach(function (g) {
      var d = el('div', 'pk-lk-g');
      if (POS[g[0]]) d.appendChild(el('span', 'pk-lk-p', POS[g[0]]));
      var ol = el('ol');
      g.slice(1).forEach(function (s) { ol.appendChild(el('li', null, s)); });
      d.appendChild(ol); box.appendChild(d);
    });
  }
  function show(word, rect) {
    close();
    pop = el('div', 'pk-lk'); pop.setAttribute('role', 'dialog'); pop.setAttribute('lang', 'vi');
    var h = el('div', 'pk-lk-h');
    var w = el('span', 'pk-lk-w', word); w.setAttribute('lang', 'en');
    var s = el('button', 'pk-lk-s', '🔊 Nghe'); s.type = 'button'; s.setAttribute('aria-label', 'Nghe cách đọc');
    s.addEventListener('click', function () { say(word); });
    var x = el('button', 'pk-lk-x', '✕'); x.type = 'button'; x.setAttribute('aria-label', 'Đóng'); x.addEventListener('click', close);
    h.appendChild(w); h.appendChild(s); h.appendChild(x); pop.appendChild(h);
    var body = el('div', 'pk-lk-b'); pop.appendChild(body);
    var ctx = glossary(word);
    ctx.forEach(function (t) { var c = el('div', 'pk-lk-ctx'); c.appendChild(el('small', null, 'Nghĩa trong bài')); c.appendChild(document.createTextNode(t)); body.appendChild(c); });
    var wait = el('div', 'pk-lk-m', 'Đang tra…'); body.appendChild(wait);
    document.body.appendChild(pop);
    place(rect);
    var mine = pop;
    find(word.toLowerCase()).then(function (hit) {
      if (pop !== mine) return;
      wait.remove();
      if (!hit) { if (!ctx.length) body.appendChild(el('div', 'pk-lk-m', 'Chưa có từ này trong từ điển (có thể là tên riêng).')); place(rect); return; }
      var e = hit.e, plural = e.r && /^số nhiều/i.test(e.r[1]);
      var core = e.c || (hit.base && hit.base.c);
      if (core && ctx.indexOf(core) < 0) { var c = el('div', 'pk-lk-ctx pk-lk-core'); c.appendChild(el('small', null, 'Nghĩa thường dùng')); c.appendChild(document.createTextNode(core)); body.appendChild(c); }
      if (e.r) body.appendChild(el('div', 'pk-lk-n', e.r[1]));
      else if (hit.w !== word.toLowerCase()) body.appendChild(el('div', 'pk-lk-n', 'Từ gốc: ' + hit.w));
      if (e.g && e.g.length && !(plural && hit.base)) groups(body, e);
      if (hit.base && (plural || !e.g || !e.g.length)) groups(body, hit.base);
      place(rect);
    });
  }
  function place(r) {
    if (!pop) return;
    var vw = document.documentElement.clientWidth, vh = window.innerHeight;
    var pw = pop.offsetWidth, ph = pop.offsetHeight;
    var left = Math.max(8, Math.min(r.left, vw - pw - 8));
    var top = r.bottom + 8;
    if (top + ph > vh - 8 && r.top - ph - 8 > 8) top = r.top - ph - 8;
    pop.style.left = (left + window.scrollX) + 'px';
    pop.style.top = (top + window.scrollY) + 'px';
  }

  /* ---------- find the word under the finger / mouse ---------- */
  var SKIP = 'input,textarea,select,button,a,label,audio,video,canvas,svg,[contenteditable=""],[contenteditable="true"],[draggable="true"],[role="button"],[onclick],.pk-lk,.dpop,.no-lookup';
  function blocked(t) {
    if (!t || t.nodeType !== 1) t = t && t.parentElement;
    if (!t || t.closest(SKIP)) return true;
    try { var cs = getComputedStyle(t); if (cs.cursor === 'pointer' || cs.cursor === 'grab' || cs.touchAction === 'none') return true; } catch (e) {}
    return false;
  }
  function caret(x, y) {
    if (document.caretPositionFromPoint) { var p = document.caretPositionFromPoint(x, y); return p && { node: p.offsetNode, off: p.offset }; }
    if (document.caretRangeFromPoint) { var r = document.caretRangeFromPoint(x, y); return r && { node: r.startContainer, off: r.startOffset }; }
    return null;
  }
  var isW = function (ch) { return /[A-Za-z'’\-]/.test(ch || ''); };
  function wordAt(x, y) {
    var c = caret(x, y); if (!c || !c.node || c.node.nodeType !== 3) return null;
    var t = c.node.textContent, s = c.off, e = c.off;
    if (!isW(t[s]) && isW(t[s - 1])) { s--; e--; }
    if (!isW(t[s])) return null;
    while (s > 0 && isW(t[s - 1])) s--;
    while (e < t.length && isW(t[e])) e++;
    var raw = t.slice(s, e), lead = raw.match(/^['’\-]*/)[0].length;
    var w = raw.replace(/^['’\-]+|['’\-]+$/g, '').replace(/’/g, "'");
    if (!w || !/^[A-Za-z][A-Za-z'\-]*$/.test(w) || w.length > 30) return null;
    var r = document.createRange(); r.setStart(c.node, s + lead); r.setEnd(c.node, s + lead + w.length);
    var b = r.getBoundingClientRect();
    if (x < b.left - 3 || x > b.right + 3 || y < b.top - 3 || y > b.bottom + 3) return null;
    return { w: w, rect: b, node: c.node };
  }
  function lookup(x, y, target) {
    if (blocked(target)) return false;
    var hit = wordAt(x, y); if (!hit || blocked(hit.node)) return false;
    try { var sel = window.getSelection(); if (sel) sel.removeAllRanges(); } catch (e) {}
    show(hit.w, hit.rect);
    return true;
  }

  document.addEventListener('dblclick', function (e) {
    if (Date.now() - touchLookupAt < 800) return;
    lookup(e.clientX, e.clientY, e.target);
  });
  document.addEventListener('pointerup', function (e) {
    if (e.pointerType === 'mouse') return;
    var now = Date.now();
    if (lastTouch && now - lastTouch.t < 380 && Math.abs(e.clientX - lastTouch.x) < 28 && Math.abs(e.clientY - lastTouch.y) < 28) {
      lastTouch = null;
      if (lookup(e.clientX, e.clientY, e.target)) touchLookupAt = now;
      return;
    }
    lastTouch = { t: now, x: e.clientX, y: e.clientY };
  }, true);
  document.addEventListener('pointerdown', function (e) { if (pop && !pop.contains(e.target)) close(); }, true);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  window.addEventListener('resize', close);
})();
