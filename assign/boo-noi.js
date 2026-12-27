/* 💬 Boo của bé biết nói tiếng Anh. Mới vào web: chào theo giờ và hỏi "How are you today?". Bé vừa làm xong một bài (assign.js ghi pk-noi-cho): Boo bất ngờ chạy ra đố 3 câu
   theo cấp độ của lớp, trả lời đủ 3 câu thì Boo nặng thêm 1gr. Sai thì cổ vũ và cho làm lại, sai 2 lần thì gợi ý. Mỗi ngày tối đa 3 lần đố; điểm này không tính vào vinh danh.
   Câu đố: khen/noi/do.json { cấp độ: [[câu, đáp án đúng, …đáp án sai]] }, giọng khen/noi/<cấp độ>-<số câu>.mp3. Nạp từ boo-chay.js, cần PKMon. */
(function () {
  if (window.PKNoi || !window.PKMon || window !== window.top) return; window.PKNoi = 1;
  var GOC = document.currentScript.src.replace(/[^\/]*$/, 'khen/noi/'), NGAY = 3, man = null, luot = 0, cau = null, dang = 0;
  var T = { morning: 'Good morning', afternoon: 'Good afternoon', evening: 'Good evening', how: 'How are you today?', happy: "Yay! I'm happy too!", tired: 'Oh! Here is a big hug!', sick: 'Oh no! Get well soon!', r1: 'Yes! You got it!', r2: 'Super smart!', r3: 'Three in a row! Wow!', w1: 'Nice try! Try again!', w2: 'Almost! You can do it!', sur: 'Surprise! Challenge time!', ask: "I'm hungry! Answer three questions, please!", yum: 'Yummy! Thank you! I love it!', later: "Okay! Let's play later!" };
  var css = '.bn{position:fixed;inset:0;z-index:2147483250;display:flex;align-items:flex-end;justify-content:center;padding:10px;box-sizing:border-box;pointer-events:none;font:600 17px/1.4 Nunito,"Trebuchet MS",sans-serif;color:#22264A}.bn.do{background:#1F2D6EB3;pointer-events:auto;overflow-y:auto}.bn *{box-sizing:border-box;min-width:0}.bn-h{pointer-events:auto;position:relative;width:min(500px,100%);background:#DCEBFF;border:4px solid #fff;border-radius:30px;box-shadow:0 8px 30px #1F2D6E50;padding:14px 14px 10px;margin:auto 0 0;animation:bn-len .5s cubic-bezier(.3,1.4,.6,1)}@media(min-height:700px){.bn.do .bn-h{margin:auto 0}}' +
    '.bn-t{background:#fff;border-radius:22px;padding:14px 16px;margin-bottom:10px}.bn-t:empty{display:none}.bn h3{font:800 21px/1.2 "Baloo 2",Nunito,sans-serif;color:#32469D;margin:0 0 4px;padding-right:40px}.bn p{margin:0}.bn .cau{font-size:21px;font-weight:700;line-height:1.3}.bn-d{display:flex;align-items:flex-end;gap:8px}.bn .bo{width:112px;height:112px;flex:none;border:0;background:none;padding:0;cursor:pointer;transform-origin:50% 100%}.bn .bo .mb-b{width:100%;height:100%}.bn .bo.nhay{animation:bn-nhay .5s ease-out 3}.bn .bo.noi{animation:bn-noi .32s ease-in-out infinite alternate}.bn .loi{background:#fff;border:3px solid #32469D;border-radius:20px 20px 20px 4px;padding:9px 14px;font:800 20px/1.2 "Baloo 2",Nunito,sans-serif;color:#1F2D6E;margin-bottom:34px;overflow-wrap:anywhere}' +
    '.bn a.n{display:inline-flex;align-items:center;text-decoration:none}.bn :is(button,a).n{font:800 18px/1.2 Nunito,sans-serif;min-height:48px;border-radius:999px;border:2px solid #32469D;background:#fff;color:#32469D;padding:8px 18px;cursor:pointer}@media(hover:hover){.bn button.n:hover{background:#FFF1C2}}.bn button.n:disabled{cursor:default}.bn :is(button,a).c{background:#C2410C;border-color:#C2410C;color:#fff}@media(hover:hover){.bn button.c:hover{background:#A33509}}.bn button.ye{background:#DDF3E4!important;border-color:#1B7F4F;color:#125A37;opacity:1}.bn button.no{background:#FFE3CC;border-color:#C2410C;color:#8A2F08;opacity:.6}.bn .x{position:absolute;right:8px;top:8px;width:44px;height:44px;border:0;border-radius:50%;background:#fff;color:#1F2D6E;font:800 26px/1 Nunito,sans-serif;cursor:pointer;z-index:2}' +
    '.bn .op{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}.bn .op.h button{width:92px;height:92px;border-radius:22px;padding:0;font-size:52px;line-height:1}.bn .op.t button{width:46px;padding:0;border-radius:14px;font-size:22px}.bn .op.t button.goi{background:#FFD204}.bn .dg{display:flex;gap:7px;margin-bottom:8px}.bn .dg i{width:34px;height:10px;border-radius:9px;background:#E4E5EE}.bn .dg i.x1{background:#F7921D}.bn .ch{display:flex;flex-wrap:wrap;gap:5px;margin-top:12px}.bn .ch b{width:36px;height:42px;border-radius:10px;border:2px dashed #8FA3E8;display:grid;place-items:center;font:800 23px/1 "Baloo 2",Nunito,sans-serif;color:#32469D}.bn .ch b.d{border-style:solid;background:#EEF2FF}' +
    '.bn .mon{position:absolute;left:44px;bottom:250px;width:60px;height:60px;transition:transform 1s cubic-bezier(.5,0,.8,.6),opacity .2s 1s}.bn .mon.an{transform:translateY(170px) scale(.6);opacity:0}.bn :focus-visible{outline:3px solid #F7921D;outline-offset:2px}@keyframes bn-len{from{transform:translateY(110%)}}@keyframes bn-nhay{40%{transform:translateY(-26px) scale(.96,1.05)}}@keyframes bn-noi{to{transform:scale(1.05,.95)}}@media(max-width:400px){.bn .bo{width:88px;height:88px}.bn .loi{font-size:18px;margin-bottom:24px}}@media print{.bn{display:none}}@media(prefers-reduced-motion:reduce){.bn,.bn *{animation:none!important;transition:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.append(st);
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (x === 'on') e.addEventListener('click', a.on); else if (a[x] != null) e.setAttribute(x, a[x]); (k || []).forEach(function (c) { if (c != null) e.append(c); }); return e; }
  function nut(t, f, c) { return el('button', { type: 'button', class: 'n ' + (c || ''), on: f }, [t]); }
  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function ngay() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function ten() { return PKMon.be() || ''; }
  function ranh() { return !document.hidden && !document.querySelector('.vw,.kh-p,.bk-c,.pka-bg,.pka-rem,.qg,.bn,[role=dialog][aria-modal=true],dialog[open]') && ![].some.call(document.querySelectorAll('audio,video'), function (a) { return !a.paused; }); }
  function cap() { var a = PKMon.ai(), l = String(a && a.lop || '').toUpperCase(), m = l.match(/TINY|SMART|SUPER|PRE|STARTER|MOVER|FLYER|KET|PET|FCE/); return { STARTER: 'starters', MOVER: 'movers', FLYER: 'flyers', KET: 'ket', PET: 'pet', FCE: 'pet' }[m && m[0]] || 'kids'; }

  /* ---------- khung Boo nói ---------- */
  function mo(doi) {
    var bo = el('button', { type: 'button', class: 'bo', 'aria-label': 'Nghe Boo nói lại', on: function () { if (cau) noi(cau[0], cau[1]); } }, [PKMon.boo(PKMon.tong(ten()), 1)]);
    man = el('div', doi ? { class: 'bn do', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Boo thách đố con' } : { class: 'bn', role: 'region', 'aria-label': 'Boo chào con' }, [el('div', { class: 'bn-h' }, [el('button', { type: 'button', class: 'x', 'aria-label': 'Đóng', on: dong }, ['×']), el('div', { class: 'bn-t' }), el('div', { class: 'bn-d' }, [bo, el('div', { class: 'loi', lang: 'en', 'aria-live': 'polite' })])])]); document.body.append(man);
  }
  function dong() { luot++; dang = 0; if (man) { man.remove(); man = null; } PKMon.im(); }
  function than(k) { var t = man.querySelector('.bn-t'); t.replaceChildren.apply(t, (k || []).filter(Boolean)); }
  function nhay() { var b = man && man.querySelector('.bo'); if (!b) return; b.classList.remove('nhay', 'noi'); void b.offsetWidth; b.classList.add('nhay'); }
  /* nói lần lượt các file, chữ hiện trong khung; xong thì gọi tiếp. Máy chưa cho phát tiếng thì vẫn chạy tiếp theo giờ */
  function noi(ds, chu, f, it) {
    var L = luot; cau = [ds, chu]; if (!man) return; man.querySelector('.loi').textContent = chu; var b = man.querySelector('.bo'), t0 = Date.now(); PKMon.noi(ds.map(function (k) { return 'noi/' + k; })); if (!b.classList.contains('nhay')) b.classList.add('noi');
    (function cho() { if (L !== luot || !man) return; var t = Date.now() - t0; if (t < (it || 900) || !PKMon.ranh() && t < 9000) return void setTimeout(cho, 150); b.classList.remove('noi', 'nhay'); if (f) f(); })();
  }
  function sau(ms, f) { var L = luot; setTimeout(function () { if (L === luot && man) f(); }, ms); }

  /* ---------- chào ---------- */
  function chao() {
    try { if (sessionStorage.getItem('pk-noi-chao')) return; sessionStorage.setItem('pk-noi-chao', '1'); } catch (e) { return; }
    var h = new Date().getHours(), k = h < 12 ? 'morning' : h < 18 ? 'afternoon' : 'evening'; mo(); nhay();
    noi([k, 'how'], T[k] + ', ' + ten() + '! ' + T.how);
    than([el('h3', {}, ['Hôm nay con thế nào?']), el('div', { class: 'op' }, [['happy', '😀 Happy'], ['tired', '😴 Tired'], ['sick', '🤒 Sick']].map(function (x) { return nut(x[1], function () { luot++; than(); nhay(); noi([x[0]], T[x[0]], function () { sau(900, nhac); }, 1600); }); }))]);
    sau(15000, dong);
  }

  /* chào xong thì nhắc tiếng Việt: bé còn thiếu bài nào, hay làm xong rồi thì rủ quay video */
  function nhac() {
    var M = window.PKMach, n = M && M.nhac(); if (!n) return dong(); cau = null; var l = man.querySelector('.loi'); l.lang = 'vi'; l.textContent = n.chu; nhay();
    than([el('h3', {}, [n.ten]), el('p', {}, [n.nho]), el('div', { class: 'op' }, [typeof n.nut[1] === 'string' ? el('a', { class: 'n c', href: n.nut[1] }, [n.nut[0]]) : nut(n.nut[0], function () { dong(); n.nut[1](); }, 'c'), M.loa(n.loa, '🔊 Nghe', 'n')])]); sau(15000, dong);
  }

  /* ---------- thách đố ---------- */
  function conLuot() { var s = get('pk-thach') || {}; return s.d === ngay() ? NGAY - s.n : NGAY; }
  function choDo() { var t = +get('pk-noi-cho'); return t && Date.now() - t < 18e5 && conLuot() > 0; }
  function thach() {
    try { localStorage.removeItem('pk-noi-cho'); } catch (e) {} if (dang) return; dang = 1;
    fetch(GOC + 'do.json?v=1').then(function (r) { return r.json(); }).then(function (D) {
      if (!ranh()) { dang = 0; put('pk-noi-cho', Date.now()); setTimeout(canh, 5000); return; }
      var c = cap(), da = get('pk-do-' + c) || [], con = D[c].map(function (q, i) { return i; }).filter(function (i) { return da.indexOf(i) < 0; }); if (con.length < 3) { da = []; con = D[c].map(function (q, i) { return i; }); }
      for (var i = con.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = con[i]; con[i] = con[j]; con[j] = t; } var B = con.slice(0, 3); put('pk-do-' + c, da.concat(B));
      mo(1); nhay(); than([el('h3', {}, ['Boo thách con 3 câu!']), el('p', {}, ['Trả lời đủ 3 câu, Boo được ăn 1 viên kẹo và nặng thêm 1gr.']), el('div', { class: 'op' }, [nut('Chơi luôn', function () { hoi(0); }, 'c'), nut('Để sau', function () { luot++; than(); noi(['later'], T.later, function () { sau(700, dong); }); })])]);
      noi(['sur', 'ask'], T.sur + ' ' + T.ask); man.querySelector('.op button').focus({ preventScroll: true });
      function hoi(n) { luot++; if (n === 3) return an(); mot(D[c][B[n]], c, B[n], n, function () { hoi(n + 1); }); }
    }).catch(function () { dang = 0; });
  }
  function mot(q, c, i, n, xong) {
    var sai = 0, dien = q[0].indexOf('___') >= 0, vat = c === 'flyers', hinh = c === 'kids' || c === 'starters', dung = q[1], O = el('div', { class: 'op' + (hinh ? ' h' : vat ? ' t' : '') }), CH = null, d = 0;
    var ok = function () { nhay(); var k = 'r' + (n + 1); noi(dien ? [k, c + '-' + i] : [k], T[k] + (dien ? ' ' + q[0].replace('___', dung) : ''), function () { sau(400, xong); }, 1200); };
    var hong = function () { var k = sai++ % 2 ? 'w2' : 'w1'; noi([k], T[k]); if (vat && sai > 1) goi(); };
    than([el('div', { class: 'dg', 'aria-hidden': 'true' }, [0, 1, 2].map(function (j) { return el('i', { class: j < n ? 'x1' : null }); })), el('h3', {}, ['Câu ' + (n + 1) + '/3']), el('p', { class: 'cau', lang: 'en' }, [q[0].replace('___', '_____')]), vat ? CH = el('div', { class: 'ch', lang: 'en', 'aria-label': 'Từ có ' + dung.length + ' chữ cái' }, dung.split('').map(function () { return el('b'); })) : null, O]);
    function goi() { [].some.call(O.children, function (b) { var t = !b.disabled && b.textContent === dung[d]; if (t) b.classList.add('goi'); return t; }); }
    if (vat) {
      var W = dung.split(''), S = W.slice(), g = 0; do { S.sort(function () { return Math.random() - .5; }); } while (S.join('') === dung && ++g < 9);
      S.forEach(function (x) { O.append(nut(x, function (e) { var b = e.currentTarget; if (d >= W.length) return; if (x !== W[d]) return hong(); CH.children[d].textContent = x; CH.children[d].className = 'd'; b.disabled = true; b.classList.remove('goi'); b.style.visibility = 'hidden'; if (++d === W.length) ok(); else if (sai > 1) goi(); })); });
    } else q.slice(1).map(function (x) { return [Math.random(), x]; }).sort(function (a, b) { return a[0] - b[0]; }).forEach(function (y) {
      O.append(nut(y[1], function (e) { var b = e.currentTarget; if (y[1] !== dung) { b.disabled = true; b.classList.add('no'); return hong(); } [].forEach.call(O.children, function (z) { z.disabled = true; }); b.classList.add('ye'); ok(); }));
    });
    noi(dien ? ['gap'] : vat ? ['spell', c + '-' + i] : [c + '-' + i], dien ? 'Fill in the gap!' : vat ? 'Spell it!' : q[0]);
  }
  function an() {
    var s = get('pk-thach') || {}, d = ngay(), n = s.d === d ? s.n + 1 : 1, b = ten(); put('pk-thach', { d: d, n: n });
    than([el('h3', {}, ['Boo được 1 viên kẹo!']), el('p', {}, ['Boo nặng thêm 1gr. Con giỏi quá!']), el('div', { class: 'op' }, [nut('Tuyệt vời', dong, 'c')])]);
    var m = PKMon.hinh(1); m.classList.add('mon'); man.firstChild.append(m); requestAnimationFrame(function () { requestAnimationFrame(function () { m.classList.add('an'); }); });
    /* mỗi lần đố một mã riêng theo ngày và giờ, để hai máy không đè nhau */
    sau(1000, function () { m.remove(); var r = PKMon.cong(b, [['thach/' + d + '-' + Date.now().toString(36), 1, 10]]); if (!man) return; var h = man.querySelector('.bo'); h.replaceChildren(PKMon.boo(r.co, 1)); nhay(); noi(['yum'], T.yum, function () { sau(9000, dong); }); });
  }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && man) dong(); });

  /* ---------- canh lúc rảnh ---------- */
  var hen = 0;
  function canh() {
    clearTimeout(hen); if (!PKMon.be() || !choDo()) return; if (!ranh()) { hen = setTimeout(canh, 1200); return; }
    hen = setTimeout(function () { if (choDo() && ranh()) thach(); else canh(); }, 3000 + Math.random() * 4000);   /* bất ngờ, nên lúc sớm lúc muộn */
  }
  document.addEventListener('pk:xong', function () { setTimeout(canh, 1500); });
  function vao() {
    if (!PKMon.be()) return; if (choDo()) return canh(); if (window.PKBAI) return; var lan = 0;
    (function cho() { if (++lan > 40) return; if (!ranh()) return void setTimeout(cho, 700); setTimeout(function () { if (ranh() && PKMon.be()) chao(); else cho(); }, 1200); })();
  }
  document.addEventListener('pk:vao', vao); setTimeout(vao, 1500);
})();
