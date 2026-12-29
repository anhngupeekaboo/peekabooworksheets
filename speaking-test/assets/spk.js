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
  var CRIT = {
    yle: [
      ['Vocabulary & Grammar', 'Isolated words, many errors', 'Short sentences, enough words for most questions', 'Good range of words, accurate sentences, uses linkers'],
      ['Pronunciation', 'Hard to understand, drops sounds', 'Mostly intelligible', 'Clear, easy to follow, natural intonation'],
      ['Interaction', 'Needs a lot of support, often silent', 'Responds but needs prompting', 'Responds promptly with almost no support']
    ],
    ket: [
      ['Grammar & Vocabulary', 'Isolated words and phrases', 'Sufficient control of simple forms', 'Good control of simple forms, range of everyday vocabulary'],
      ['Pronunciation', 'Often unintelligible', 'Mostly intelligible, limited control', 'Mostly intelligible, some control of sounds and stress'],
      ['Interactive Communication', 'Great difficulty maintaining exchanges', 'Maintains simple exchanges with prompting', 'Maintains simple exchanges, very little prompting'],
      ['Global Achievement', 'Difficulty conveying basic meaning', 'Conveys basic meaning in familiar situations', 'Handles everyday situations, longer utterances']
    ],
    pet: [
      ['Grammar & Vocabulary', 'Sufficient control of simple forms, limited vocabulary', 'Good control of simple forms, everyday vocabulary', 'Attempts complex forms, vocabulary to give views'],
      ['Discourse Management', 'Short phrases, frequent hesitation, repetition', 'Beyond short phrases, basic linkers', 'Extended stretches, little repetition, range of linkers'],
      ['Pronunciation', 'Mostly intelligible, limited control', 'Mostly intelligible, some control', 'Intelligible, appropriate stress and intonation'],
      ['Interactive Communication', 'Maintains simple exchanges, needs prompting', 'Initiates and responds, little prompting', 'Develops the interaction, reaches an outcome with little support'],
      ['Global Achievement', 'Basic meaning, very short utterances', 'Handles everyday situations, longer utterances', 'Handles familiar topics, organised extended speech']
    ]
  };
  var COMMENTS = {
    good: [['Phát âm', ['Phát âm rõ, dễ nghe', 'Ngữ điệu tự nhiên']], ['Từ vựng', ['Vốn từ tốt so với cấp độ', 'Dùng từ đúng ngữ cảnh']], ['Câu', ['Nói thành câu đầy đủ', 'Dùng đúng thì']], ['Tương tác', ['Hiểu nhanh câu hỏi', 'Tự tin, chủ động', 'Biết hỏi lại khi chưa hiểu']]],
    need: [['Phát âm', ['Hay thiếu âm cuối', 'Nhầm một số âm (th, s, z)', 'Nói nhỏ, chưa rõ']], ['Từ vựng', ['Vốn từ còn ít']], ['Câu', ['Trả lời 1 từ, chưa thành câu', 'Nhầm thì hiện tại / quá khứ', 'Thiếu động từ to be']], ['Tương tác', ['Cần gợi ý nhiều', 'Còn ngại, ít nói', 'Chưa biết giải thích lý do']]]
  };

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
          return '<div class="lbl">🕒 What time is it?</div><div class="clocks">' + c + '</div>' +
            '<div class="lbl" style="margin-top:10px">🔁 Past simple: go → went …</div><div class="tiles">' + v + '</div>';
        }
      };
    }
  };


  // Original Peekaboo scoring forms (same layout as the centre's paper form)
  var FORMS = {
    ket: { title: 'A2 KEY (KET) – SPEAKING PLACEMENT TEST', sub: 'A2 Key for Schools · Đánh giá giao tiếp hằng ngày', split: true,
      ovr: ['Grammar & Vocabulary', 'Pronunciation', 'Interactive Communication', 'Global Achievement'], sec: [
      ['Personal Information', 'Question', ['What’s your name?', 'How old are you?', 'Where do you live?']],
      ['Everyday Questions (School & Home)', 'Question', ['What subject do you like best?', 'What time do you finish school?', 'What do you eat after school?', 'Tell me about your homework (extended answer)', 'Who do you live with?', 'What’s your favourite room in your house?', 'Tell me what you like doing at home (extended answer)']],
      ['Discussion: Hobbies', 'Skill', ['Says likes / dislikes about each hobby', 'Gives reasons (because…)', 'Asks back (What about you?)', 'Agrees / disagrees with the partner', 'Chooses a favourite hobby and explains']],
      ['Personal Opinions', 'Question', ['Free time alone or with other people? Why?', 'Playing sports or watching sports? Why?']]
    ] },
    pet: { title: 'B1 PRELIMINARY (PET) – SPEAKING PLACEMENT TEST', sub: 'B1 Preliminary for Schools · Đánh giá diễn đạt độc lập', split: true,
      ovr: ['Grammar & Vocabulary', 'Discourse Management', 'Pronunciation', 'Interactive Communication', 'Global Achievement'], sec: [
      ['General Questions', 'Question', ['What’s your name? How old are you?', 'Where do you live? Who do you live with?', 'Tell us about your journey to school', 'What are you going to do this evening?', 'What is your favourite free-time activity? Why?', 'Tell us about your school']],
      ['Describe a Photo', 'Skill', ['Describes the people', 'Describes the place', 'Describes activities and other things', 'Paraphrases missing words', 'Speaks for about 1 minute without stopping']],
      ['Collaborative Task', 'Skill', ['Makes suggestions', 'Gives reasons for each idea', 'Agrees / disagrees politely', 'Asks for the partner’s opinion', 'Reaches a decision together']],
      ['Discussion', 'Question', ['Fun things on the last day of school?', 'Days out with classmates or family? Why?', 'What do you enjoy doing in the school holidays?', 'Where would you like to go on holiday? Why?', 'Holiday in a city or by the sea? Why?']]
    ] },
    starters: { title: 'STARTERS – Speaking Assessment (Placement Test)', sub: 'Pre A1 · Đánh giá nền tảng giao tiếp', sec: [
      ['Personal Information', 'Question', ['What is your name?', 'How old are you?', 'Where do you live?', 'What class are you in?']],
      ['Basic Vocabulary', 'Topic', ['Colors', 'Shapes', 'Animals', 'Food', 'Clothes', 'Vehicles', 'Sports', 'Family', 'Body parts', 'Parts of house', 'School things', 'Furniture', 'Toys']],
      ['Language Use', 'Topic', ['WH questions (What / Where / How many)', 'Yes/No questions (Do / Can / Is)', 'Prepositions (on / under / next to / in front of / behind / between)', 'Present continuous (-ing)', 'There is / There are', 'Possessive (my / his / her / ’s)']],
      ['Letters, Numbers & Spelling', 'Task', ['Spell your name', 'Teacher spells → student writes', 'Teacher points → student reads letters', 'Teacher points → student reads words/sentences']],
      ['Listening & Speaking Skills Assessment', 'Skill', ['Understands the teacher’s instructions (Point to… / Show me…)', 'Answers without the teacher repeating the question', 'Answers with words or short sentences', 'Speaks clearly, easy to understand', 'Confident and willing to speak']]
    ] },
    movers: { title: 'MOVERS – SPEAKING PLACEMENT TEST', sub: 'A1 · Đánh giá giao tiếp cơ bản và kể chuyện', split: true, sec: [
      ['Foundation Vocabulary (Starters Review)', 'Topic', ['People & Body', 'Animals & Nature', 'Food & Drinks', 'Home & Daily Life', 'School & Toys', 'Colors, Shapes & Activities']],
      ['Personal Information', 'Question', ['What is your name? How old are you?', 'Where do you live?', 'When is your birthday?', 'What do you like doing in your free time?', 'What is your favourite food / subject?', 'What did you do last weekend?']],
      ['Picture Differences', 'Skill', ['Finds the differences between the two pictures', 'Uses “There is / There are” correctly', 'Uses present continuous (is/are + V-ing)', 'Compares using “but” (In my picture…, but in your picture…)']],
      ['Picture Story', 'Skill', ['Follows the pictures in order', 'Describes each picture (present continuous)', 'Uses linking words (and, then)', 'Logical story', 'Speaks in full sentences']],
      ['Odd One Out', 'Skill', ['Understand the task', 'Choose correct picture', 'Use “because” correctly', 'Give clear reason', 'Follow model sentence (if given)']],
      ['Language Use (Grammar & Functions)', 'Skill', ['Present simple (I play / I like…)', 'Present continuous (-ing)', 'Past simple (went / ate…)', 'Verb transformation (go → went)', 'Comparatives (bigger / better than…)', 'Tell the time (It’s 3 o’clock / half past…)', 'Read money (five thousand dong / ten dollars)']]
    ] },
    flyers: { title: 'FLYERS – SPEAKING PLACEMENT TEST', sub: 'A2 · Đánh giá khả năng giao tiếp và diễn đạt độc lập', split: true, sec: [
      ['Foundation Vocabulary (Starters Review)', 'Topic', ['People & Body', 'Animals & Nature', 'Food & Drinks', 'Home & Daily Life', 'School & Toys', 'Colors, Shapes & Activities']],
      ['Personal Information', 'Question', ['What is your name? How old are you?', 'Tell me about your school / your family', 'What did you do last holiday?', 'What are you going to do next weekend?', 'Gives reasons and details (because…)']],
      ['Picture Differences', 'Skill', ['Understands the teacher’s sentences about the picture', 'Says the correct difference', 'Uses describing structures (The man who is… / The girl has…)', 'Speaks in full, accurate sentences']],
      ['Information Exchange', 'Skill', ['Answers with the correct information', 'Asks questions correctly (What / Where / How many / Is it…?)', 'Makes questions from prompts', 'Understands and responds without help']],
      ['Picture Story', 'Skill', ['Describe sequence (first, then, after that, finally)', 'Use correct tense (past simple / past continuous)', 'Use linking words (and, then, after that…)', 'Logical story', 'Speak in full sentences']],
      ['Language Use (Grammar & Functions)', 'Skill', ['Present simple & present continuous', 'Past simple & past continuous (was / were + V-ing)', 'Future (going to / will)', 'Present perfect (Have you ever…?)', 'Verb transformation (go → went)', 'Tell the time (quarter past / quarter to…)', 'Read money (five thousand dong / ten dollars)']]
    ] }
  };
  var OVR = ['Pronunciation', 'Vocabulary', 'Grammar', 'Fluency'];
  var BANDS = ['Very limited', 'Limited', 'Average', 'Good', 'Excellent'];
  SPK = window.SPK = {};
  SPK.run = function (L) {
    var bm = /[?&]book=(script|pics)/.exec(location.search);
    if (!bm && !(window.parent !== window && /[?&]khung=1/.test(location.search))) return location.replace('../../');   /* chỉ chấm trong tài khoản trung tâm, mở thẳng link thì về trang chủ */
    if (!bm) return SPK.cau(L, { form: L.form && FORMS[L.form], script: scriptHtml, widget: function (w) { return WIDGETS[w]().html(); } });   /* chấm từng câu: assets/cau.js; phần dưới chỉ còn dùng cho bản in sách */
    if (bm) document.documentElement.classList.add('book', 'book-' + bm[1]);
    /* mọi bản in có logo chìm, ghi nhật ký, giáo viên không in được (assign/print-lock.js) */
    if (!window.PKPrintLock) { var pl = document.createElement('script'); pl.src = '../../assign/print-lock.js?v=1'; (document.head || document.documentElement).appendChild(pl); }
    var KEY = 'peekaboo-spk-' + L.id, F = L.form && FORMS[L.form];
    var st;
    try { st = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { st = {}; }
    st.info = st.info || {}; st.mk = st.mk || {}; st.nt = st.nt || {}; st.sc = st.sc || {}; st.cm = st.cm || []; st.sg = st.sg || '';
    var qt = /[?&]t=(\d)/.exec(location.search);
    st.test = (qt ? +qt[1] : 0) || st.test || 1;
    if (!L.tests || st.test > L.tests) st.test = 1;
    var save = function () { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

    var pick = function (v) { return (v && !Array.isArray(v) && typeof v === 'object' && !v.html && (v[1] || v[2] || v[3])) ? (v[st.test] || []) : v; };

    function rubric(part, head) {
      var rows = part.rows.map(function (r, i) {
        var id = part.id + '-' + i, ph = 'Ghi chú…';
        if (Array.isArray(r)) { ph = r[1]; r = r[0]; }
        var cells = MARKS.map(function (m) {
          return '<td class="c"><button type="button" class="mk ' + m[0] + '" data-mk="' + id + '" data-v="' + m[0] + '" aria-pressed="' + (st.mk[id] === m[0]) + '" title="' + m[2] + '" aria-label="' + esc(r) + ': ' + m[2] + '">' + m[1] + '</button></td>';
        }).join('');
        return '<tr><td class="it">' + rich(esc(r)) + '</td>' + cells + '<td><input class="note" data-nt="' + id + '" value="' + esc(st.nt[id] || '') + '" placeholder="' + esc(ph) + '" aria-label="Ghi chú: ' + esc(r) + '"></td></tr>';
      }).join('');
      return '<table class="rub"><thead><tr><th>' + (head || 'The student…') + '</th><th class="c">Good</th><th class="c">OK</th><th class="c">Not yet</th><th>Note</th></tr></thead><tbody>' + rows + '</tbody></table>';
    }

    function partHtml(p, n) {
      var qt = pick(p.qt), script = qt ? null : pick(p.script), pics = pick(p.pics) || [], tpics = pick(p.teacherPics) || [];
      var picHtml = '';
      if (pics.length || tpics.length) {
        picHtml = '<div class="box picbox"><div class="pics' + (pics.length + tpics.length === 1 ? ' big' : '') + '">' +
          pics.map(function (x) { return '<button type="button" class="pic" data-pic="' + esc(x[0]) + '" data-cap="' + esc(x[1]) + '"><img loading="lazy" src="' + esc(x[0]) + '" alt="' + esc(x[1]) + '"><span>Part ' + n + ' · ' + esc(x[1]) + '</span></button>'; }).join('') +
          tpics.map(function (x) { return '<button type="button" class="pic t" data-pic="' + esc(x[0]) + '" data-cap="' + esc(x[1]) + '"><img loading="lazy" src="' + esc(x[0]) + '" alt="' + esc(x[1]) + '"><span>🔒 ' + esc(x[1]) + '</span></button>'; }).join('') +
          '</div><p class="hint">Bấm vào tranh để phóng to toàn màn hình cho học sinh xem.</p></div>';
      }
      var w = p.widget && WIDGETS[p.widget] ? '<div class="wbox" data-widget="' + p.widget + '">' + WIDGETS[p.widget]().html() + '</div>' : '';
      if (qt) script = true;
      var left = script ? '<div class="box script">' + (qt ? scriptHtml(qt.intro) + '<table class="qt' + (qt.head === 'Question' ? ' q2' : '') + '"><thead><tr>' + (qt.head === 'Question' ? '' : '<th>' + (qt.head || 'Topic') + '</th>') + '<th>Question</th><th>If no answer</th></tr></thead><tbody>' + qt.rows.map(function (r) {
        return '<tr>' + (qt.head === 'Question' ? '' : '<td class="tp">' + rich(r[0]) + '</td>') + '<td class="qq">' + rich(r[1]) + '</td><td class="bk">' + rich(r[2] || '') + '</td></tr>';
      }).join('') + '</tbody></table>' + scriptHtml(qt.after) : scriptHtml(script)) + '</div>' : '';
      var right = picHtml || w ? picHtml + (picHtml ? '' : w) : '';
      return '<section class="card part' + (F && !bm ? ' noprint' : '') + '" id="' + p.id + '"><div class="ph"><div class="no">' + n + '</div><div><h2>' + esc(p.title) + '</h2><div class="vi">' + esc(p.vi || '') + '</div></div>' + (p.time ? '<div class="time">⏱ ' + esc(p.time) + '</div>' : '') + '</div>' +
        '<div class="pb">' + ((left || right) ? '<div class="cols' + (left && right ? '' : ' one') + '">' + left + right + '</div>' : '') + (picHtml && w ? w : '') + (p.rows && !F ? rubric(p) : '') + '</div></section>';
    }

    function overall() {
      if (F) return formHtml();
      var crit = CRIT[L.crit || 'yle'];
      var rows = crit.map(function (c, i) {
        var id = 'ov-' + i;
        return '<tr><td class="it">' + esc(c[0]) + '<div class="desc"><span><b>1</b> ' + esc(c[1]) + '</span><span><b>3</b> ' + esc(c[2]) + '</span><span><b>5</b> ' + esc(c[3]) + '</span></div></td><td><div class="sc">' + [1, 2, 3, 4, 5].map(function (v) {
          return '<button type="button" class="mk" data-sc="' + id + '" data-v="' + v + '" aria-pressed="' + (st.sc[id] === v) + '" aria-label="' + esc(c[0]) + ': ' + v + '">' + v + '</button>';
        }).join('') + '</div></td></tr>';
      }).join('');
      var chips = function (k, arr) {
        return arr.map(function (g) {
          return '<div class="cgrp"><span class="cg">' + esc(g[0]) + '</span>' + g[1].map(function (x) {
            return '<button type="button" class="chip ' + k + '" data-cm="' + esc(x) + '" aria-pressed="' + (st.cm.indexOf(x) > -1) + '">' + esc(x) + '</button>';
          }).join('') + '</div>';
        }).join('');
      };
      return '<section class="card part avoid" id="overall"><div class="ph"><div class="no">★</div><div><h2>Overall score</h2><div class="vi">After the test, circle one score for each skill: 1 = weak · 3 = OK · 5 = very good</div></div></div><div class="pb">' +
        '<table class="rub crit"><thead><tr><th>Skill · what 1, 3 and 5 look like</th><th style="text-align:center">Score</th></tr></thead><tbody>' + rows +
        '<tr class="tot"><td class="it">Total</td><td style="text-align:center"><b id="total">' + total() + '</b> / ' + crit.length * 5 + '</td></tr></tbody></table></div></section>' +
        '<section class="card part avoid" id="suggest"><div class="ph"><div class="no">✎</div><div><h2>Teacher’s comments</h2><div class="vi">Strengths · needs to improve · recommended class</div></div></div><div class="pb">' +
        '<div class="noprint"><div class="lbl">👍 Điểm mạnh</div>' + chips('good', COMMENTS.good) + '<div class="lbl" style="margin-top:10px">🎯 Cần cải thiện</div>' + chips('need', COMMENTS.need) + '</div>' +
        '<div class="cmout" id="cmout"></div>' +
        '<div class="plines"><div><b>Strengths:</b><span></span></div><div><b>Needs to improve:</b><span></span></div></div>' +
        '<label class="lbl" for="sg" style="margin-top:12px">📝 Other notes</label><textarea id="sg" aria-label="Ghi chú thêm">' + esc(st.sg) + '</textarea>' +
        '<label class="rec">Recommended class · Lớp đề xuất<input data-info="rec" value="' + esc(st.info.rec || '') + '"></label></div></section>';
    }

    function formHtml() {
      var secs = F.sec.map(function (sec, si) {
        return '<section class="card part avoid fsec"><div class="ph"><div class="no">' + (si + 1) + '</div><div><h2>' + esc(sec[0]) + '</h2></div></div><div class="pb">' +
          rubric({ id: 'f' + si, rows: sec[2] }, sec[1]) + '</div></section>';
      }).join('');
      var ov = (F.ovr || OVR).map(function (c, i) {
        var id = 'ov-' + i;
        return '<tr><td class="it">' + c + '</td>' + [1, 2, 3, 4, 5].map(function (v) {
          return '<td class="c"><button type="button" class="mk" data-sc="' + id + '" data-v="' + v + '" aria-pressed="' + (st.sc[id] === v) + '" aria-label="' + c + ': ' + v + '">' + v + '</button></td>';
        }).join('') + '<td><input class="note" data-nt="' + id + '" value="' + esc(st.nt[id] || '') + '" aria-label="Note: ' + c + '"></td></tr>';
      }).join('');
      return secs + '<section class="card part avoid fsec" id="overall"><div class="ph"><div class="no">' + (F.sec.length + 1) + '</div><div><h2>Overall Assessment' + (F.split ? '' : ' &amp; Level Suggestion') + '</h2></div></div><div class="pb">' +
        '<table class="rub ovt"><thead><tr><th>Criteria</th>' + BANDS.map(function (b, i) { return '<th class="c">' + (i + 1) + '<small>' + b + '</small></th>'; }).join('') + '<th>Note</th></tr></thead><tbody>' + ov + '</tbody></table>' +
        (F.split ? '</div></section><section class="card part avoid fsec" id="levelsg"><div class="ph"><div class="no">' + (F.sec.length + 2) + '</div><div><h2>Level Suggestion</h2></div></div><div class="pb">' : '<label class="lbl" for="sg" style="margin-top:10px">Level suggestion</label>') + '<textarea id="sg" aria-label="Level suggestion">' + esc(st.sg) + '</textarea></div></section>' +
        legend('fnote');
    }
    function total() { var t = 0; for (var k in st.sc) t += +st.sc[k] || 0; return t || '___'; }
    function cmText() {
      var pickd = function (arr) { var o = []; arr.forEach(function (g) { g[1].forEach(function (x) { if (st.cm.indexOf(x) > -1) o.push(x.charAt(0).toLowerCase() + x.slice(1)); }); }); return o; };
      var g = pickd(COMMENTS.good), n = pickd(COMMENTS.need), t = '';
      if (g.length) t += '<p><b>Điểm mạnh:</b> ' + esc(g.join('; ')) + '.</p>';
      if (n.length) t += '<p><b>Cần cải thiện:</b> ' + esc(n.join('; ')) + '.</p>';
      var el = $('#cmout'); if (el) { el.innerHTML = t; el.hidden = !t; }
      var pl = $('.plines'); if (pl) pl.hidden = !!t;
    }

    function legend(cls) {
      return '<div class="legend ' + (cls || '') + '">' + (cls === 'fnote' ? '<i>Note:</i>' : '') + '<span><b style="background:var(--ok)">Good</b>Correct &amp; fast</span><span><b style="background:#f5b800">OK</b>Slow / Need help</span><span><b style="background:var(--bad)">Not yet</b>Incorrect / No answer</span></div>';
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
        '<h1>' + (F ? '<span class="ponly" style="display:inline">' + esc(F.title) + '</span><span class="noprint" style="display:inline">' + esc(L.name) + ' Speaking Test</span>' : esc(L.name) + ' Speaking Test') + (L.tests ? ' <span class="ponly" style="display:inline;font-size:.6em;color:#e05a86" id="ptest">· Đề ' + st.test + '</span>' : '') + '</h1>' + (F ? '<p class="sub ponly">' + esc(F.sub) + '</p>' : '') + '<p class="sub' + (F ? ' noprint' : '') + '">' + esc(L.sub || '') + '</p></div>' +
        '<img class="mascot" src="../../cambridge/assets/mascot/' + (L.mascot || 'cheer') + '.png" alt=""></div></header>' +
        '<main class="wrap"><section class="card avoid"><div class="info">' +
        (F ? [['name', 'Student’s Name'], ['age', 'Age']] : [['name', 'Student’s name · Họ tên'], ['age', 'Age · Tuổi'], ['cls', 'School class · Lớp'], ['phone', 'Parent’s phone · SĐT PH'], ['hist', 'English learning history · Đã học bao lâu, ở đâu'], ['date', 'Date · Ngày'], ['by', 'Examiner · Giáo viên']]).map(function (f) {
          return '<label>' + f[1] + '<input data-info="' + f[0] + '" value="' + esc(st.info[f[0]] || '') + '"' + (f[0] === 'date' ? ' placeholder="dd/mm/yyyy"' : '') + '></label>';
        }).join('') + '</div>' + (F ? '' : legend()) + '</section>' +
        (L.intro ? '<section class="card noprint"><div class="box script">' + scriptHtml(L.intro) + '</div></section>' : '') +
        L.parts.map(function (p, i) { return partHtml(p, i + 1); }).join('') + overall() +
        '<p class="foot">PEEKABOO ENGLISH CENTER · 0888 545 159 · Speaking Test đầu vào ' + esc(L.name) + '</p></main>' +
        '<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Tranh phóng to"><div class="bar"><button type="button" id="lbp" aria-label="Tranh trước">‹</button><button type="button" id="lbn" aria-label="Tranh sau">›</button><div class="t" id="lbt"></div><button type="button" id="lbf">⛶ Toàn màn hình</button><button type="button" id="lbx" aria-label="Đóng">✕</button></div><div class="stage"><img id="lbi" alt=""></div></div>';
      if (!F && !st.info.date) { var d = new Date(); st.info.date = ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear(); $('[data-info=date]').value = st.info.date; }
      cmText();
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
        $('#total').textContent = total(); save();
      } else if (t.hasAttribute('data-cm')) {
        var cm = t.getAttribute('data-cm'), k = st.cm.indexOf(cm);
        if (k > -1) st.cm.splice(k, 1); else st.cm.push(cm);
        t.setAttribute('aria-pressed', k < 0); cmText(); save();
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
        if (confirm('Xoá toàn bộ kết quả đang chấm để bắt đầu học sinh mới?')) { st = { info: {}, mk: {}, nt: {}, sc: {}, cm: [], sg: '', test: st.test }; save(); render(); window.scrollTo(0, 0); }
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
