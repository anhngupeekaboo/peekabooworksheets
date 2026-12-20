/* PEEKABOO · Speaking Test đầu vào — shared engine
   Each level page calls SPK.run(LEVEL). Data format: see starters/index.html etc. */
(function () {
  'use strict';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  // allow **bold** and a few inline tags in data strings (data is ours, not user input)
  var rich = function (s) { return String(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); };
  var $ = function (sel, el) { return (el || document).querySelector(sel); };
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };

  var MARKS = [['y', 'Good', 'Correct & fast · Đúng & nhanh'], ['m', 'OK', 'Slow / need help · Chậm, cần gợi ý'], ['n', 'Not yet', 'Incorrect / no answer · Sai hoặc không trả lời']];
  var SCALE = ['Very limited', 'Limited', 'Average', 'Good', 'Excellent'];

  function scriptHtml(lines) {
    var h = '';
    (lines || []).forEach(function (ln) {
      if (typeof ln !== 'string') { h += ln.html || ''; return; }
      var k = ln.slice(0, 2), t = ln.slice(2);
      if (k === 'H|') h += '<div class="h">' + rich(t) + '</div>';
      else if (k === 'S|') h += '<p class="s">' + rich(t) + '</p>';
      else if (k === 'D|') h += '<p class="d">' + rich(t) + '</p>';
      else if (k === 'A|') h += '<div class="a">' + rich(t) + '</div>';
      else if (k === 'Q|') {
        var p = t.split('||');
        h += '<div class="q"><div class="qq">' + rich(p[0]) + '</div><div class="bk">' + (p[1] ? '↪ ' + rich(p[1]) : '') + '</div></div>';
      } else h += '<p>' + rich(ln) + '</p>';
    });
    return h;
  }

  function clockSvg(h, m) {
    var a = (m / 60) * 360, b = ((h % 12) / 12) * 360 + (m / 60) * 30, ticks = '';
    for (var i = 0; i < 12; i++) {
      var r = i * 30 * Math.PI / 180;
      ticks += '<line x1="' + (50 + 38 * Math.sin(r)) + '" y1="' + (50 - 38 * Math.cos(r)) + '" x2="' + (50 + 43 * Math.sin(r)) + '" y2="' + (50 - 43 * Math.cos(r)) + '" stroke="#33479e" stroke-width="' + (i % 3 ? 2 : 4) + '" stroke-linecap="round"/>';
    }
    return '<svg viewBox="0 0 100 100" role="img" aria-label="clock"><circle cx="50" cy="50" r="47" fill="#fff" stroke="#ffd84d" stroke-width="6"/>' + ticks +
      '<line x1="50" y1="50" x2="' + (50 + 24 * Math.sin(b * Math.PI / 180)) + '" y2="' + (50 - 24 * Math.cos(b * Math.PI / 180)) + '" stroke="#33479e" stroke-width="6" stroke-linecap="round"/>' +
      '<line x1="50" y1="50" x2="' + (50 + 35 * Math.sin(a * Math.PI / 180)) + '" y2="' + (50 - 35 * Math.cos(a * Math.PI / 180)) + '" stroke="#e05a86" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="50" cy="50" r="4" fill="#33479e"/></svg>';
  }

  var WIDGETS = {
    letters: function () {
      var abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
      var pick = function (arr, n) { var a = arr.slice(), o = []; while (o.length < n && a.length) o.push(a.splice(Math.floor(Math.random() * a.length), 1)[0]); return o; };
      var words = ['cat', 'dog', 'ball', 'book', 'fish', 'red', 'bike', 'apple', 'kite', 'hat', 'egg', 'sun', 'bag', 'pen', 'duck', 'bird', 'cake', 'milk', 'door', 'tree'];
      var sents = ['I have got a red ball.', 'The cat is under the table.', 'My name is Sam.', 'There are three birds.', 'She likes apples.', 'Can you see the dog?', 'This is my school bag.', 'The boy is eating a banana.'];
      var nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
      return {
        html: function () {
          var l = pick(abc, 10).map(function (c) { return '<span class="tile">' + c + (Math.random() < .5 ? ' ' + c.toLowerCase() : '') + '</span>'; }).join('');
          var n = pick(nums, 8).sort(function (a, b) { return a - b; }).map(function (c) { return '<span class="tile g">' + c + '</span>'; }).join('');
          var w = pick(words, 6).map(function (c) { return '<span class="tile w p">' + c + '</span>'; }).join('');
          var s = pick(sents, 2).map(function (c) { return '<div class="sent">' + c + '</div>'; }).join('');
          var sp = pick(words, 5).join(' · ');
          return '<div class="lbl">🔤 Chữ cái (GV chỉ → HS đọc)<button class="shuffle" type="button" data-shuffle>🔀 Đổi bộ khác</button></div><div class="tiles">' + l + '</div>' +
            '<div class="lbl">🔢 Số 1–20</div><div class="tiles">' + n + '</div>' +
            '<div class="lbl">📖 Từ (HS đọc)</div><div class="tiles">' + w + '</div>' +
            '<div class="lbl">📝 Câu (HS đọc)</div>' + s +
            '<div class="tonly"><div class="lbl" style="margin-top:10px">✍️ GV đánh vần → HS viết ra giấy</div><div class="sent" style="border-color:var(--pink2)">' + sp + '</div></div>';
        }
      };
    },
    lang: function () {
      return {
        html: function () {
          var c = [[3, 0], [7, 30], [9, 15], [4, 45]].map(function (t) { return clockSvg(t[0], t[1]); }).join('');
          var v = ['go', 'eat', 'see', 'have', 'buy', 'swim', 'take', 'make'].map(function (x) { return '<span class="tile w p">' + x + ' → ?</span>'; }).join('');
          var m = ['5.000 đ', '20.000 đ', '50.000 đ', '100.000 đ'].map(function (x) { return '<span class="note-money">' + x + '</span>'; }).join('') +
            ['$10', '$2.50'].map(function (x) { return '<span class="note-money usd">' + x + '</span>'; }).join('');
          return '<div class="lbl">🕒 What time is it?</div><div class="clocks">' + c + '</div>' +
            '<div class="lbl" style="margin-top:10px">💰 How much is it?</div><div class="money">' + m + '</div>' +
            '<div class="lbl" style="margin-top:10px">🔁 Past simple: go → went …</div><div class="tiles">' + v + '</div>';
        }
      };
    }
  };

  SPK = window.SPK = {};
  SPK.run = function (L) {
    var bm = /[?&]book=(script|pics)/.exec(location.search);
    if (bm) document.documentElement.classList.add('book', 'book-' + bm[1]);
    var KEY = 'peekaboo-spk-' + L.id;
    var st;
    try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { st = {}; }
    st.info = st.info || {}; st.mk = st.mk || {}; st.nt = st.nt || {}; st.sc = st.sc || {}; st.lv = st.lv || ''; st.sg = st.sg || '';
    st.test = st.test || 1;
    if (!L.tests || st.test > L.tests) st.test = 1;
    var save = function () { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

    var pick = function (v) { return (v && !Array.isArray(v) && typeof v === 'object' && !v.html && (v[1] || v[2] || v[3])) ? (v[st.test] || []) : v; };

    function rubric(part) {
      var rows = part.rows.map(function (r, i) {
        var id = part.id + '-' + i;
        var cells = MARKS.map(function (m) {
          return '<td class="c"><button type="button" class="mk ' + m[0] + '" data-mk="' + id + '" data-v="' + m[0] + '" aria-pressed="' + (st.mk[id] === m[0]) + '" title="' + m[2] + '" aria-label="' + esc(r) + ': ' + m[2] + '">' + m[1] + '</button></td>';
        }).join('');
        return '<tr><td class="it">' + rich(esc(r)) + '</td>' + cells + '<td><input class="note" data-nt="' + id + '" value="' + esc(st.nt[id] || '') + '" placeholder="Ghi chú…" aria-label="Ghi chú: ' + esc(r) + '"></td></tr>';
      }).join('');
      return '<table class="rub"><thead><tr><th>' + esc(part.rowHead || 'Skill') + '</th><th class="c">Good</th><th class="c">OK</th><th class="c">Not yet</th><th>Note</th></tr></thead><tbody>' + rows + '</tbody></table>';
    }

    function partHtml(p, n) {
      var script = pick(p.script), pics = pick(p.pics) || [], tpics = pick(p.teacherPics) || [];
      var picHtml = '';
      if (pics.length || tpics.length) {
        picHtml = '<div class="box picbox"><div class="lbl">👀 Tranh cho học sinh</div><div class="pics' + (pics.length + tpics.length === 1 ? ' big' : '') + '">' +
          pics.map(function (x) { return '<button type="button" class="pic" data-pic="' + esc(x[0]) + '" data-cap="' + esc(x[1]) + '"><img loading="lazy" src="' + esc(x[0]) + '" alt="' + esc(x[1]) + '"><span>' + esc(x[1]) + '</span></button>'; }).join('') +
          tpics.map(function (x) { return '<button type="button" class="pic t" data-pic="' + esc(x[0]) + '" data-cap="' + esc(x[1]) + '"><img loading="lazy" src="' + esc(x[0]) + '" alt="' + esc(x[1]) + '"><span>🔒 ' + esc(x[1]) + '</span></button>'; }).join('') +
          '</div><p class="hint">Bấm vào tranh để phóng to toàn màn hình cho học sinh xem.</p></div>';
      }
      var w = p.widget && WIDGETS[p.widget] ? '<div class="wbox" data-widget="' + p.widget + '">' + WIDGETS[p.widget]().html() + '</div>' : '';
      var left = script ? '<div class="box script"><div class="lbl">🧑‍🏫 Kịch bản giáo viên</div>' + scriptHtml(script) + '</div>' : '';
      var right = picHtml || w ? picHtml + (picHtml ? '' : w) : '';
      return '<section class="card part" id="' + p.id + '"><div class="ph"><div class="no">' + n + '</div><div><h2>' + esc(p.title) + '</h2><div class="vi">' + esc(p.vi || '') + '</div></div>' + (p.time ? '<div class="time">⏱ ' + esc(p.time) + '</div>' : '') + '</div>' +
        '<div class="pb">' + ((left || right) ? '<div class="cols' + (left && right ? '' : ' one') + '">' + left + right + '</div>' : '') + (picHtml && w ? w : '') + (p.rows ? rubric(p) : '') + '</div></section>';
    }

    function overall() {
      var crit = L.overall || ['Pronunciation', 'Vocabulary', 'Grammar', 'Fluency'];
      var rows = crit.map(function (c, i) {
        var id = 'ov-' + i;
        return '<tr><td class="it">' + esc(c) + '</td><td><div class="sc">' + [1, 2, 3, 4, 5].map(function (v) {
          return '<button type="button" class="mk" data-sc="' + id + '" data-v="' + v + '" aria-pressed="' + (st.sc[id] === v) + '" title="' + SCALE[v - 1] + '" aria-label="' + esc(c) + ': ' + v + ' – ' + SCALE[v - 1] + '">' + v + '</button>';
        }).join('') + '</div></td><td><input class="note" data-nt="' + id + '" value="' + esc(st.nt[id] || '') + '" placeholder="Ghi chú…" aria-label="Ghi chú: ' + esc(c) + '"></td></tr>';
      }).join('');
      var n = (L.parts || []).length + 1;
      return '<section class="card part avoid" id="overall"><div class="ph"><div class="no">★</div><div><h2>Overall assessment</h2><div class="vi">Đánh giá chung · 1 Very limited · 2 Limited · 3 Average · 4 Good · 5 Excellent</div></div></div><div class="pb">' +
        '<table class="rub"><thead><tr><th>Criteria</th><th style="text-align:center">1 – 5</th><th>Note</th></tr></thead><tbody>' + rows + '</tbody></table>' +
        '<div class="total" id="tot">Tổng điểm: <b>0</b> / ' + (crit.length * 5) + '</div></div></section>' +
        '<section class="card part avoid" id="suggest"><div class="ph"><div class="no">🎯</div><div><h2>Level suggestion</h2><div class="vi">Đề xuất lớp / trình độ phù hợp</div></div></div><div class="pb">' +
        '<div class="chips">' + (L.levels || []).map(function (x) { return '<button type="button" class="chip" data-lv="' + esc(x) + '" aria-pressed="' + (st.lv === x) + '">' + esc(x) + '</button>'; }).join('') + '</div>' +
        '<textarea id="sg" placeholder="Nhận xét điểm mạnh, điểm cần cải thiện và lớp đề xuất…" aria-label="Nhận xét và đề xuất">' + esc(st.sg) + '</textarea></div></section>';
    }

    function legend(cls) {
      return '<div class="legend ' + (cls || '') + '"><span><b style="background:var(--ok)">Good</b>Correct &amp; fast</span><span><b style="background:#f5b800">OK</b>Slow / Need help</span><span><b style="background:var(--bad)">Not yet</b>Incorrect / No answer</span></div>';
    }

    function render() {
      var tests = L.tests ? '<div class="tests" role="group" aria-label="Chọn đề">' + Array.apply(null, Array(L.tests)).map(function (_, i) {
        return '<button type="button" data-test="' + (i + 1) + '" aria-pressed="' + (st.test === i + 1) + '">Đề ' + (i + 1) + '</button>';
      }).join('') + '</div>' : '';
      document.body.innerHTML =
        '<div class="zbar"><div class="grp"><a class="pillbtn" href="../">🏠 Speaking Test</a>' + tests + '</div>' +
        '<div class="grp"><button type="button" class="pillbtn" id="newst">✨ Học sinh mới</button><button type="button" class="pillbtn rose" id="prt">🖨️ In phiếu kết quả</button></div></div>' +
        '<header class="top"><div class="hd"><div><div class="ponly" style="font:800 11pt/1.3 \'Baloo 2\',sans-serif;color:#e05a86">TRUNG TÂM NGOẠI NGỮ PEEKABOO · 0888 545 159</div>' +
        '<span class="brand noprint"><img src="../../cambridge/assets/logo-icon.png" alt="">PEEKABOO · SPEAKING TEST ĐẦU VÀO</span>' +
        '<h1>' + esc(L.name) + ' Speaking Test' + (L.tests ? ' <span class="ponly" style="display:inline;font-size:.6em;color:#e05a86" id="ptest">· Đề ' + st.test + '</span>' : '') + '</h1><p class="sub">' + esc(L.sub || '') + '</p></div>' +
        '<img class="mascot" src="../../cambridge/assets/mascot/' + (L.mascot || 'cheer') + '.png" alt=""></div></header>' +
        '<main class="wrap"><section class="card avoid"><div class="info">' +
        [['name', 'Student’s name · Họ tên'], ['age', 'Age · Tuổi'], ['date', 'Date · Ngày'], ['by', 'Examiner · Giáo viên']].map(function (f) {
          return '<label>' + f[1] + '<input data-info="' + f[0] + '" value="' + esc(st.info[f[0]] || '') + '"' + (f[0] === 'date' ? ' type="date"' : '') + '></label>';
        }).join('') + '</div>' + legend() + '</section>' +
        (L.intro ? '<section class="card noprint"><div class="box script">' + scriptHtml(L.intro) + '</div></section>' : '') +
        L.parts.map(function (p, i) { return partHtml(p, i + 1); }).join('') + overall() +
        '<p class="foot">PEEKABOO ENGLISH CENTER · 0888 545 159 · Speaking Test đầu vào ' + esc(L.name) + '</p></main>' +
        '<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Tranh phóng to"><div class="bar"><button type="button" id="lbp" aria-label="Tranh trước">‹</button><button type="button" id="lbn" aria-label="Tranh sau">›</button><div class="t" id="lbt"></div><button type="button" id="lbf">⛶ Toàn màn hình</button><button type="button" id="lbx" aria-label="Đóng">✕</button></div><div class="stage"><img id="lbi" alt=""></div></div>';
      if (!st.info.date) { var d = new Date(); st.info.date = d.toISOString().slice(0, 10); $('[data-info=date]').value = st.info.date; }
      tot();
    }

    function tot() {
      var crit = L.overall || ['Pronunciation', 'Vocabulary', 'Grammar', 'Fluency'], s = 0;
      crit.forEach(function (_, i) { s += st.sc['ov-' + i] || 0; });
      var el = $('#tot b'); if (el) el.textContent = s;
    }

    // lightbox
    var list = [], cur = 0;
    function show(i) {
      cur = (i + list.length) % list.length;
      $('#lbi').src = list[cur].src; $('#lbi').alt = list[cur].cap; $('#lbt').textContent = list[cur].cap;
    }
    function openLb(btn) {
      var box = btn.closest('.pics');
      list = $$('.pic', box).map(function (b) { return { src: b.getAttribute('data-pic'), cap: b.getAttribute('data-cap') }; });
      $('#lb').classList.add('on'); show($$('.pic', box).indexOf(btn)); $('#lbx').focus();
    }
    function closeLb() { $('#lb').classList.remove('on'); if (document.fullscreenElement) document.exitFullscreen(); }

    document.addEventListener('click', function (e) {
      var t = e.target.closest('button'); if (!t) return;
      if (t.hasAttribute('data-mk')) {
        var id = t.getAttribute('data-mk'), v = t.getAttribute('data-v');
        st.mk[id] = st.mk[id] === v ? '' : v;
        $$('[data-mk="' + id + '"]').forEach(function (b) { b.setAttribute('aria-pressed', st.mk[id] === b.getAttribute('data-v')); });
        save();
      } else if (t.hasAttribute('data-sc')) {
        var sid = t.getAttribute('data-sc'), sv = +t.getAttribute('data-v');
        st.sc[sid] = st.sc[sid] === sv ? 0 : sv;
        $$('[data-sc="' + sid + '"]').forEach(function (b) { b.setAttribute('aria-pressed', st.sc[sid] === +b.getAttribute('data-v')); });
        tot(); save();
      } else if (t.hasAttribute('data-lv')) {
        var lv = t.getAttribute('data-lv'); st.lv = st.lv === lv ? '' : lv;
        $$('[data-lv]').forEach(function (b) { b.setAttribute('aria-pressed', st.lv === b.getAttribute('data-lv')); });
        save();
      } else if (t.hasAttribute('data-test')) {
        st.test = +t.getAttribute('data-test'); save(); var y = window.scrollY; render(); window.scrollTo(0, y);
      } else if (t.hasAttribute('data-pic')) openLb(t);
      else if (t.hasAttribute('data-shuffle')) { var wb = t.closest('[data-widget]'); wb.innerHTML = WIDGETS[wb.getAttribute('data-widget')]().html(); }
      else if (t.id === 'lbx') closeLb();
      else if (t.id === 'lbn') show(cur + 1);
      else if (t.id === 'lbp') show(cur - 1);
      else if (t.id === 'lbf') { if (document.fullscreenElement) document.exitFullscreen(); else $('#lb').requestFullscreen && $('#lb').requestFullscreen(); }
      else if (t.id === 'prt') window.print();
      else if (t.id === 'newst') {
        if (confirm('Xoá toàn bộ kết quả đang chấm để bắt đầu học sinh mới?')) { st = { info: {}, mk: {}, nt: {}, sc: {}, lv: '', sg: '', test: st.test }; save(); render(); window.scrollTo(0, 0); }
      }
    });
    document.addEventListener('input', function (e) {
      var t = e.target;
      if (t.hasAttribute('data-nt')) st.nt[t.getAttribute('data-nt')] = t.value;
      else if (t.hasAttribute('data-info')) st.info[t.getAttribute('data-info')] = t.value;
      else if (t.id === 'sg') { st.sg = t.value; t.style.height = 'auto'; t.style.height = t.scrollHeight + 'px'; }
      else return;
      save();
    });
    document.addEventListener('keydown', function (e) {
      if (!$('#lb') || !$('#lb').classList.contains('on')) return;
      if (e.key === 'Escape') closeLb();
      else if (e.key === 'ArrowRight') show(cur + 1);
      else if (e.key === 'ArrowLeft') show(cur - 1);
    });
    window.addEventListener('beforeprint', function () { var s = $('#sg'); if (s) { s.style.height = 'auto'; s.style.height = Math.max(s.scrollHeight, 110) + 'px'; } });
    render();
  };
})();
