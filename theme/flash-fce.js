/* Flashcard FCE (B2 First): khác flashcard dùng chung (theme/flash.js) ở hai mặt thẻ.
   Mặt trước: từ vựng + nghĩa tiếng Việt ẩn (bấm "Show meaning" mới hiện).
   Mặt sau: word formation và phrasal verbs / cụm từ liên quan, mỗi dòng đều có nghĩa tiếng Việt, kèm câu ví dụ.
   PKFlashFCE(el, cards, {table: tbody, days: [1, 2], titles: {1: '…'}}); card = {w, p, vi, wf: [[từ, loại từ, nghĩa]], pv: [[cụm, nghĩa]], e, d}
   card.df: định nghĩa tiếng Anh, hiện ở mặt sau. opt.piles = khoá lưu: thêm 2 nút I know it / Learn again và bộ lọc theo 2 ô đó.
   days (cụm 2 Day): thêm nút lọc theo Day và dòng tên Day trong bảng từ; thẻ có d = số Day.
   Chữ trên nút và hướng dẫn viết bằng tiếng Anh (trang FCE dùng tiếng Anh); chỉ nghĩa của từ là tiếng Việt.
   Chỉ đọc tiếng Anh, bằng giọng en-GB của máy. */
(function () {
  var el = function (tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n };
  var btn = function (cls, txt, label, fn) {
    var b = el('button', cls, txt); b.type = 'button'; if (label) b.setAttribute('aria-label', label);
    b.onclick = function (e) { e.stopPropagation(); fn(e) }; return b;
  };
  var SHORT = { noun: 'n', verb: 'v', adjective: 'adj', adverb: 'adv', 'phrasal verb': 'phr v', expression: 'phr', 'linking word': 'conj' };
  var say = function (t) {
    try {
      var u = new SpeechSynthesisUtterance(t.replace(/\bsb\b/g, 'somebody').replace(/\bsth\b/g, 'something'));
      var v = speechSynthesis.getVoices().filter(function (x) { return /^en[-_]GB/i.test(x.lang) })[0];
      u.lang = 'en-GB'; u.rate = 0.9; if (v) u.voice = v;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (e) { }
  };
  /* phiên âm và loại từ dùng chung, xem fc/word.js */
  var FC = document.currentScript.src.replace(/flash-fce\.js.*$/, '') + 'fc/', W = null;
  var ipa = function (w, vi) { var a = W && W.ipa(w, vi); return a ? el('small', 'fx-ipa', a) : '' };
  var list = function (rows, pos) {
    var ul = el('ul', 'fx-l');
    rows.forEach(function (r) {
      var li = el('li'), b = el('b', '', r[0]);
      if (pos) b.append(el('i', '', SHORT[r[1]] || r[1]));
      b.append(ipa(r[0], r[pos ? 2 : 1])); li.append(b, el('span', '', r[pos ? 2 : 1])); ul.append(li);
    });
    return ul;
  };

  window.PKFlashFCE = function (root, cards, opt) {
    if (typeof root === 'string') root = document.getElementById(root);
    opt = opt || {};
    var isPv = function (c) { return c.p === 'phrasal verb' };
    var SETS = [['All', function () { return true }]];
    /* cụm 2 Day: lọc theo Day (thẻ có c.d); trang 1 Day: lọc Vocabulary */
    if (opt.days) opt.days.forEach(function (d) { SETS.push(['Day ' + d, function (c) { return c.d === d }]) });
    else if (!opt.piles) SETS.push(['Vocabulary', function (c) { return !isPv(c) }]);
    var known = {}, KEY = 'fx-' + opt.piles;
    if (opt.piles) {
      try { known = JSON.parse(localStorage.getItem(KEY)) || {} } catch (e) { }
      SETS.push(['Learn again', function (c) { return known[c.w] === 0 }], ['I know', function (c) { return known[c.w] === 1 }]);
    } else SETS.push(['Phrasal verbs', isPv]);
    var set = 0, deck = cards.slice(), at = 0, back = false, seen = false;

    root.className = 'fx'; root.textContent = '';
    var seg = el('div', 'fx-seg'), segs = SETS.map(function (s, i) {
      var b = btn('', s[0] + ' ' + cards.filter(s[1]).length, null, function () { if (!cards.some(s[1])) return; set = i; deck = cards.filter(s[1]); at = 0; back = false; draw(true) });
      seg.append(b); return b;
    });
    var mix = btn('fx-mix', '🔀 Shuffle', null, function () {
      for (var i = deck.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = deck[i]; deck[i] = deck[j]; deck[j] = t }
      at = 0; back = false; draw(true);
    });
    var top = el('div', 'fx-set'); top.append(seg, mix);
    var bar = el('div', 'fx-bar'), fill = el('i'); bar.append(fill);
    var card = el('div', 'fx-card'), inner = el('div', 'fx-in'), F = el('div', 'fx-f fx-front'), B = el('div', 'fx-f fx-b');
    card.setAttribute('role', 'button'); card.tabIndex = 0; inner.append(F, B); card.append(inner);
    var flip = function () { back = !back; draw() };
    var go = function (d) { at = (at + d + deck.length) % deck.length; back = false; draw(true) };
    card.onclick = flip;
    card.onkeydown = function (e) { if (e.target === card && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); flip() } };
    var nav = el('div', 'fx-nav');
    nav.append(btn('', '‹', 'Previous card', function () { go(-1) }), btn('fx-turn', '↻ Flip', null, flip), btn('', '›', 'Next card', function () { go(1) }));
    var count = el('div', 'fx-n');
    root.append(top, bar, card, nav, count);
    if (opt.piles) {
      var put = function (v) {
        known[deck[at].w] = v; try { localStorage.setItem(KEY, JSON.stringify(known)) } catch (e) { }
        segs.forEach(function (b, i) { b.textContent = SETS[i][0] + ' ' + cards.filter(SETS[i][1]).length }); go(1);
      };
      var pile = el('div', 'fx-pile'); pile.append(btn('again', '↺ Learn again', null, function () { put(0) }), btn('know', '✓ I know it', null, function () { put(1) })); nav.after(pile);
    }

    document.addEventListener('keydown', function (e) {
      if (/^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test((e.target || {}).tagName || '')) return;
      if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1);
    });
    var x0 = null;
    card.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX }, { passive: true });
    card.addEventListener('touchend', function (e) {
      if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 60) { e.preventDefault(); go(dx < 0 ? 1 : -1) }
    });

    function faces(c) {
      F.textContent = ''; B.textContent = '';
      var w = el('div', 'fx-w' + (c.w.length > 13 ? ' long' : ''), c.w), vi = el('div', 'fx-vi'), m = el('span', '', c.vi); m.hidden = true; vi.append(m);
      var eye = btn('fx-eye', '👁 Show meaning', null, function () { m.hidden = !m.hidden; eye.textContent = m.hidden ? '👁 Show meaning' : '🙈 Hide meaning' });
      var acts = el('div', 'fx-acts'); acts.append(btn('', '🔊 Listen', 'Listen to ' + c.w, function () { say(c.w) }), eye);
      F.append(el('span', 'fx-side', isPv(c) ? 'PHRASAL VERB' : 'VOCABULARY'), w, ipa(c.w, c.vi), el('span', 'fx-p', SHORT[c.p] || c.p), acts, vi, el('div', 'fx-hint', 'Tap the card to flip ↻'));
      var hd = el('div', 'fx-hd'); hd.append(el('b', '', c.w), ipa(c.w, c.vi), el('span', 'fx-side', SHORT[c.p] || c.p), el('em', '', c.vi)); B.append(hd);
      if (c.df) B.append(el('p', 'fx-df', c.df));
      if (c.wf.length) { var s1 = el('div', 'fx-sec'); s1.append(el('h4', '', 'Word formation'), list(c.wf, true)); B.append(s1) }
      if (c.pv.length) { var s2 = el('div', 'fx-sec'); s2.append(el('h4', '', isPv(c) ? 'Related phrasal verbs' : 'Phrasal verbs · phrases'), list(c.pv, false)); B.append(s2) }
      var ex = el('div', 'fx-ex'); ex.append(el('span', '', c.e), btn('', '🔊', 'Listen to the example sentence', function () { say(c.e) })); B.append(ex);
      B.append(el('div', 'fx-hint', 'Tap the card to flip back ↻'));
    }
    function draw(fresh) {
      var c = deck[at];
      if (fresh) { inner.classList.add('now'); faces(c) }
      card.classList.toggle('back', back);
      if (fresh) { void inner.offsetWidth; inner.classList.remove('now') }
      F.inert = back; B.inert = !back; F.setAttribute('aria-hidden', back); B.setAttribute('aria-hidden', !back);
      card.setAttribute('aria-label', 'Card ' + (at + 1) + ' of ' + deck.length + ': ' + c.w + (back ? ', back' : ', front') + '. Tap to flip.');
      segs.forEach(function (b, i) { b.setAttribute('aria-pressed', i === set) });
      fill.style.width = (at + 1) / deck.length * 100 + '%';
      count.textContent = 'Card ' + (at + 1) + ' / ' + deck.length;
    }
    draw(true);
    import(FC + 'word.js?v=1').then(function (m) { return m.load() }).then(function (x) { W = x; faces(deck[at]) }, function () { }).then(table);

    /* bảng từ của buổi (để in và tra nhanh) */
    function table() { if (opt.table) cards.forEach(function (c, i) {
      var tr = el('tr', isPv(c) ? 'pv' : ''), cell = function (rows, pos) {
        var td = el('td');
        rows.forEach(function (r) { var d = el('div'), b = el('b', '', r[0]); d.append(b); if (pos) d.append(' ', el('i', '', '(' + (SHORT[r[1]] || r[1]) + ')')); d.append(' ', ipa(r[0], r[pos ? 2 : 1]), ': ' + r[pos ? 2 : 1]); td.append(d) });
        return td;
      };
      if (opt.days && (i === 0 || cards[i - 1].d !== c.d)) {
        var hr = el('tr', 'dy'), hd = el('td', '', 'Day ' + c.d + (opt.titles && opt.titles[c.d] ? ' · ' + opt.titles[c.d] : ''));
        hd.colSpan = 6; hr.append(hd); opt.table.append(hr);
      }
      var w = el('td'); w.append(el('b', '', c.w), ' ', el('i', '', '(' + (SHORT[c.p] || c.p) + ')'), ipa(c.w, c.vi));
      tr.append(el('td', '', i + 1), w, el('td', '', c.vi), cell(c.wf, true), cell(c.pv, false), el('td', '', c.e)); opt.table.append(tr);
    }) }
  };
})();
