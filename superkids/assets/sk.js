/* SuperKids worksheet engine – bài cho bé chưa biết chữ: chạm hình, nghe loa giọng Ana.
   Trang khai báo window.SK = {title, crumb, aud, img, ins:{en,vi,audio}, type, ...} rồi nạp file này.
   Kết thúc bài phát sự kiện pk:score để chế độ Giao bài gửi điểm về Sheet. */
(function () {
  const C = window.SK, $ = (s, r = document) => r.querySelector(s);
  const A = id => (/^(f|l|i|v|e|n)-/.test(id) ? C.root + 'assets/audio/' : C.aud) + id + '.mp3', I = id => /\.(png|jpe?g|webp|svg)$/.test(id) ? C.img + id : C.img + id + '.png';
  const el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [x, v] of Object.entries(a)) { if (x === 'on') for (const [ev, f] of Object.entries(v)) e.addEventListener(ev, f); else if (x === 'html') e.innerHTML = v; else e.setAttribute(x, v); } k.flat().forEach(c => c != null && e.append(c)); return e; };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const wait = ms => new Promise(r => setTimeout(r, ms));

  /* ---------- âm thanh ---------- */
  const player = new Audio(); let playBtn = null;
  function play(src, btn) {
    return new Promise(res => {
      try { player.pause(); } catch (e) {}
      if (playBtn) playBtn.classList.remove('on');
      playBtn = btn || null; if (btn) btn.classList.add('on');
      let t = 0; const fin = () => { clearTimeout(t); if (btn) btn.classList.remove('on'); res(); };
      player.src = src; player.onended = player.onerror = fin; t = setTimeout(fin, 12000);
      player.play().catch(fin);
    });
  }
  const say = (id, btn) => id ? play(A(id), btn) : Promise.resolve();
  const spk = (id, sm) => { if (!id) return null; const b = el('button', { class: 'spk' + (sm ? ' sm' : ''), 'aria-label': 'Listen' }, '🔊'); b.addEventListener('click', e => { e.stopPropagation(); say(id, b); }); return b; };

  /* hướng dẫn: tiếng Anh tự đọc khi vào bài; tiếng Việt chỉ đọc khi bấm loa (file v-/e-<mã> do superkids/_src/ins_tts.py tạo) */
  const fnv = t => { let x = 0x811c9dc5; for (const b of new TextEncoder().encode(t)) x = Math.imul(x ^ b, 0x01000193) >>> 0; return x.toString(16).padStart(8, '0'); };
  if (!C.ins.audio && C.ins.en) C.ins.audio = (/\/(movers|flyers)-/.test(location.pathname) ? 'n-' : 'e-') + fnv(C.ins.en);

  /* ---------- khung trang ---------- */
  document.title = C.title + ' · SuperKids · Peekaboo';
  const crumb = (C.crumb || []).map(([t, h]) => h ? `<a href="${h}">${t}</a>` : t).join(' › ');
  const stars = el('div', { class: 'stars' });
  document.body.append(
    el('div', { class: 'top' }, el('img', { class: 'lg', src: C.root + 'assets/logo.png', alt: 'Peekaboo' }),
      el('div', { class: 't' }, el('div', { class: 'cr', html: crumb }), el('h1', {}, C.title)), stars),
    el('div', { class: 'main' },
      el('div', { class: 'ins' }, spk(C.ins.audio), el('div', {}, el('div', {}, C.ins.en),
        C.ins.vi ? el('div', { class: 'vi' }, el('button', { type: 'button', class: 'spk vi-spk', 'aria-label': 'Nghe hướng dẫn tiếng Việt', title: 'Nghe hướng dẫn tiếng Việt', on: { click: e => { e.stopPropagation(); say('v-' + fnv(C.ins.vi), e.currentTarget); } } }, '🔊'), C.ins.vi) : null)),
      el('div', { class: 'prog' }, el('i')), el('div', { class: 'stage', id: 'stage' })));
  const stage = $('#stage'), bar = $('.prog i');
  const put = (...k) => k.flat().forEach(c => c != null && stage.append(c));
  const setProg = (i, n) => { bar.style.width = (100 * i / n) + '%'; };
  let score = 0, total = 0;
  const setStars = () => { stars.textContent = total ? '⭐'.repeat(Math.min(score, 10)) : ''; };

  /* nhật kí từng câu cho ảnh kết quả và bảng chi tiết (assign.js): {img, text, ok, pick, pickImg, ans}
     ok = đúng ngay lần chọn đầu (cách tính điểm); pick / pickImg = lựa chọn đầu tiên của bé; ans = đáp án đúng */
  const LOG = window.SKLOG = [];
  const log = (img, text, ok, x = {}) => LOG.push({ img: img ? I(img) : '', text: text || '', ok: !!ok, pick: x.pick || '', pickImg: x.pickImg ? I(x.pickImg) : '', ans: x.ans || '' });
  const heardOf = q => /^w-/.test(q.audio || '') ? q.audio.slice(2).replace(/-/g, ' ') : '';   /* câu bé nghe, lấy từ tên file */
  async function good() { score++; setStars(); await say('f-good'); }
  async function bad() { await say('f-try'); }

  /* ---------- chấm xong: mascot Boo khen / cổ vũ ---------- */
  const M = n => C.root + 'assets/mascot/e' + n + '.png', rnd = a => a[Math.random() * a.length | 0];
  const PRAISE = ['Excellent!', 'Great job!', 'Fantastic!', 'Amazing!', 'Super star!', 'Well done!'];
  const CHEER = ['Keep going!', 'Sắp đúng hết rồi!', 'Con làm được mà!'];
  const lastLesson = () => !C.next || /^(\.\.\/?)+$/.test(C.next);
  const doneBtn = () => document.querySelector('.pka-done');
  /* nút đi tiếp: bài tiếp, hoặc ở bài cuối của Day (đang làm bài được giao) là "Con làm xong rồi" */
  function nextBtn(close) {
    const d = doneBtn();
    if (lastLesson() && d) return el('button', { class: 'btn green go', on: { click: () => { close && close(); d.click(); } } }, 'Con làm xong rồi');
    return C.next ? el('a', { class: 'btn green go', href: C.next, style: 'text-decoration:none' }, lastLesson() ? 'Back to Day ➜' : 'Next exercise ➜') : null;
  }
  function celebrate(sc, tot) {
    const full = !tot || sc >= tot, gramT = C.type === 'gram';
    const old = $('.cel'); if (old) old.remove();
    const ov = el('div', { class: 'cel' + (full ? ' win' : ''), role: 'dialog', 'aria-modal': 'true' });
    const close = () => ov.remove();
    const nb = full ? nextBtn(close) : null;
    const main = full ? nb : el('button', { class: 'btn go', on: { click: () => location.reload() } }, 'Try again');
    const alt = full ? el('button', { class: 'btn gray', on: { click: close } }, gramT ? 'See explanations' : 'Review')
      : gramT || LOG.length ? el('button', { class: 'btn gray', on: { click: close } }, 'See answers') : null;
    const conf = full ? el('div', { class: 'conf' }, Array.from({ length: 26 }, (_, i) => el('i', { style: `left:${Math.random() * 100}%;animation-delay:${(Math.random() * 1.2).toFixed(2)}s;animation-duration:${(2.2 + Math.random() * 1.6).toFixed(2)}s` }, rnd(['⭐', '✨', '🌟'])))) : null;
    const msg = full ? (lastLesson() ? 'Con làm xong bài cuối của Day rồi!' : 'Con làm đúng hết rồi! Bấm mũi tên để sang bài tiếp nhé.')
      : `Con còn ${tot - sc} câu chưa đúng. Mình làm lại để đúng hết nhé!`;
    ov.append(conf || '', el('div', { class: 'cel-box' },
      el('img', { class: 'cel-m', src: M(full ? rnd(['02', '14', '03']) : rnd(['13', '07', '01'])), alt: 'Boo' }),
      el('div', { class: 'cel-t' }, full ? rnd(PRAISE) : rnd(CHEER)),
      tot ? el('div', { class: 'cel-s' }, `${sc} / ${tot}` + (full ? '' : '')) : null,
      window.PKA_HIST && window.PKA_HIST() ? el('div', { class: 'cel-h' }, window.PKA_HIST()) : null,
      el('div', { class: 'cel-v' }, msg),
      el('div', { class: 'cel-nav' }, main ? el('span', { class: 'arw', 'aria-hidden': 'true' }, '👉') : null, main, alt),
      !full && C.next ? el('a', { class: 'skip', href: C.next }, 'Later, go to the next exercise ›') : null,
      window.PKA_SHARE ? window.PKA_SHARE() : null));
    document.body.append(ov);
  }

  function finish(scored = true) {
    setProg(1, 1);
    const sc = scored ? score : total, full = !total || sc >= total;
    stage.innerHTML = '';
    put(el('div', { class: 'end' },
      el('img', { class: 'cel-m', src: M(full ? '14' : '13'), alt: 'Boo', style: 'width:120px' }),
      el('h2', {}, full ? 'Great job!' : 'Keep going!'),
      scored && total ? el('div', { style: 'font-size:30px' }, `${score} / ${total}`) : null,
      el('div', { class: 'nav' }, el('button', { class: 'btn' + (full ? ' gray' : ' go'), on: { click: () => location.reload() } }, 'Try again'),
        full ? el('span', { class: 'arw', 'aria-hidden': 'true' }, '👉') : null, full ? nextBtn() : (C.next ? el('a', { class: 'btn gray', href: C.next, style: 'text-decoration:none' }, 'Next exercise ➜') : null)),
      LOG.length && window.PKA_DETAIL ? window.PKA_DETAIL(LOG) : null));
    say(full ? 'f-good' : 'f-try');
    try { document.dispatchEvent(new CustomEvent('pk:score', { detail: { el: stage, stage: 'final', score: sc, total } })); } catch (e) {}
    celebrate(sc, scored ? total : 0);
  }

  /* ---------- màn bắt đầu (trình duyệt cần 1 lần chạm để phát âm thanh) ---------- */
  function start(fn) {
    put(el('div', { class: 'start' }, el('div', {},
      el('div', { style: 'font-size:80px' }, C.emoji || '🌞'),
      el('button', { class: 'btn', style: 'font-size:30px;padding:16px 40px', on: { click: async () => { stage.innerHTML = ''; if (C.ins.audio) await say(C.ins.audio); fn(); } } }, '▶ Start'),
      el('div', { class: 'vi', style: 'margin-top:10px' }, 'Bấm Start để bắt đầu (bật loa nhé!)'))));
  }

  /* ---------- 0. FLASHCARD ---------- */
  /* hình cho thẻ chưa có ảnh: assets/pics/map.json (từ → "tên hình" hoặc "hình+hình", hoặc đường dẫn ảnh trong kids/) */
  let PICS = {};
  const VI = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
  const picsOf = c => {
    if (c.img) return [I(c.img)];
    const v = PICS[c.word.split(/\s+[–—]\s+/)[0].toLowerCase().trim().replace(/[.!?]+$/, '')];
    return !v ? [] : v.startsWith('kids/') ? [C.root + '../' + v] : v.split('+').map(n => C.root + 'assets/pics/' + n + '.webp');
  };
  /* chữ to nhất có thể mà không tràn khung, tối đa 3 dòng */
  function fitWord(w) {
    const max = w.parentElement.parentElement.classList.contains('noimg') ? 150 : 116, top = Math.min(max, innerWidth * .2);
    for (let s = top; s >= 30; s -= 4) { w.style.fontSize = s + 'px'; if (w.scrollWidth <= w.clientWidth && w.offsetHeight <= s * 1.08 * (s > 64 ? 2 : 3) + 4) break; }
  }
  /* mặt sau thẻ: nghĩa tiếng Việt + giọng đọc, dữ liệu do kids/_src/flash_vi.py tạo (assets/vi/map.json) */
  let VN = { fix: {}, words: {}, audio: {} };
  const keyOf = w => w.replace(/’/g, "'").trim().toLowerCase().replace(/[.!?]+$/, '').trim();
  const loadJ = async (u, d) => { try { return await (await fetch(C.root + u)).json(); } catch (e) { return d; } };
  async function flash() {
    const L = C.cards; let i = 0, back = false, run = 0, flip = () => {}; total = L.length;
    const seen = new Set();
    [PICS, VN] = await Promise.all([L.some(c => !c.img) ? loadJ('assets/pics/map.json', {}) : {}, loadJ('assets/vi/map.json', VN)]);
    const go = d => { if (i + d >= 0 && i + d < L.length) { i += d; show(d); } };
    const show = async d => {
      const c = L[i], me = ++run; back = false; seen.add(i); setProg(seen.size, L.length);
      stage.innerHTML = '';
      let [word, tail] = c.word.split(/\s+[–—]\s+/), vi = c.vi;
      if (tail && VI.test(tail) && !VI.test(word)) vi = vi || tail; else word = c.word;
      const k = keyOf(word || c.sentText || ''); vi = VN.fix[k] || vi || VN.words[k];
      const src = picsOf(c), b1 = spk(c.audio), b2 = c.sent ? spk(c.sent, true) : null;
      const pic = src.length ? el('div', { class: 'fc-p n' + src.length }, src.map(u => el('img', { src: u, alt: '' }))) : null;
      const w = el('div', { class: 'fc-w' }, word);
      const front = [pic, el('div', { class: 'fc-t' }, w, b1, c.sentText ? el('div', { class: 'fc-s' }, c.sentText, b2) : null)].filter(Boolean);
      const card = el('div', { class: 'fc' + (pic ? '' : ' noimg') + (vi ? ' can' : '') + (d ? d > 0 ? ' inR' : ' inL' : '') }, front);
      if (pic) pic.querySelectorAll('img').forEach(m => m.addEventListener('error', () => { front.splice(front.indexOf(pic), 1); pic.remove(); card.classList.add('noimg'); if (!back) fitWord(w); }));
      const vw = el('div', { class: 'fc-w' }, vi || ''), va = VN.audio[vi], vb = va ? el('button', { class: 'spk', 'aria-label': 'Listen in Vietnamese' }, '🔊') : null;
      const sayVi = () => va ? play(C.root + 'assets/vi/' + va + '.mp3', vb) : Promise.resolve();
      if (vb) vb.addEventListener('click', e => { e.stopPropagation(); sayVi(); });
      const rear = [el('div', { class: 'fc-t' }, vw, vb)];
      flip = async () => {
        if (!vi || card.classList.contains('turn')) return;
        run++; back = !back; card.style.minHeight = card.offsetHeight + 'px'; card.classList.remove('inR', 'inL'); card.classList.add('turn');
        await wait(150); if (!card.isConnected) return;
        card.replaceChildren(...(back ? rear : front)); card.classList.toggle('back', back);
        fitWord(back ? vw : w);
        await wait(150); card.classList.remove('turn');
        if (card.isConnected) back ? sayVi() : say(c.audio, b1);
      };
      card.addEventListener('click', () => flip());
      const arrow = (dir, lab, ch) => el('button', { class: 'fc-a ' + (dir < 0 ? 'l' : 'r'), 'aria-label': lab, ...((dir < 0 ? i > 0 : i < L.length - 1) ? {} : { disabled: '' }), on: { click: () => go(dir) } }, ch);
      put(el('div', { class: 'fcw' }, arrow(-1, 'Previous card', '‹'), card, arrow(1, 'Next card', '›')),
        vi ? el('div', { class: 'fc-h' }, 'Tap the card to flip') : null,
        el('div', { class: 'nav' }, el('span', { style: 'font-size:22px' }, `${i + 1} / ${L.length}`),
          i === L.length - 1 ? el('button', { class: 'btn green', on: { click: () => { run++; score = total; finish(false); } } }, 'Done') : null));
      const cur = () => card.isConnected && fitWord(back ? vw : w);
      cur(); if (document.fonts) document.fonts.ready.then(cur); onresize = cur;
      await say(c.audio, b1); if (c.sent && me === run) { await wait(250); if (me === run) await say(c.sent, b2); }
    };
    const live = () => !!stage.querySelector('.fcw') && !document.querySelector('.cel');
    addEventListener('keydown', e => {
      if (!live() || e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === ' ' && e.target.tagName !== 'BUTTON') flip(); else return;
      e.preventDefault();
    });
    let x0 = null, y0 = 0;
    stage.addEventListener('touchstart', e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
    stage.addEventListener('touchend', e => {
      if (x0 === null || !live()) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(dx < 0 ? 1 : -1);
    }, { passive: true });
    show();
  }

  /* ---------- 1. MATCHING (âm thanh/chữ ↔ hình) ---------- */
  function match() {
    const ALL = shuffle(C.pairs), per = C.per || 4; total = ALL.length; let doneAll = 0, r0 = 0;
    const round = () => { stage.innerHTML = ''; matchRound(ALL.slice(r0, r0 + per), () => { r0 += per; r0 < ALL.length ? round() : finish(); }); };
    round();
    function matchRound(P, next) {
    const left = shuffle(P.map((p, k) => ({ ...p, k }))), right = shuffle(P.map((p, k) => ({ ...p, k })));
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'lines');
    const box = el('div', { class: 'mcol' }, el('div', { class: 'col' }), el('div', { class: 'col' }), svg);
    put(box);
    let pick = null, tries = {}, done = 0;
    const draw = (a, b) => {
      const R = box.getBoundingClientRect(), r1 = a.getBoundingClientRect(), r2 = b.getBoundingClientRect();
      const ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      Object.entries({ x1: r1.right - R.left, y1: r1.top + r1.height / 2 - R.top, x2: r2.left - R.left, y2: r2.top + r2.height / 2 - R.top, stroke: '#22a861', 'stroke-width': 6, 'stroke-linecap': 'round' }).forEach(([k, v]) => ln.setAttribute(k, v));
      svg.append(ln);
    };
    left.forEach(p => {
      const d = el('div', { class: 'mi', role: 'button' }, spk(p.audio, true), p.limg ? el('img', { src: I(p.limg), alt: '' }) : null, el('span', { class: 'tx' }, p.text || ''));
      d.addEventListener('click', () => { if (d.classList.contains('ok')) return; box.querySelectorAll('.col:first-child .mi').forEach(x => x.classList.remove('sel')); d.classList.add('sel'); pick = { p, d }; say(p.audio); });
      box.children[0].append(d);
    });
    right.forEach(p => {
      const d = el('div', { class: 'mi', role: 'button', style: 'justify-content:center' }, p.img ? el('img', { src: I(p.img), alt: '' }) : null, p.rtext ? el('span', { class: 'tx', style: p.img ? '' : 'font-size:clamp(15px,2.2vw,20px);line-height:1.3' }, p.rtext) : null);
      d.addEventListener('click', async () => {
        if (!pick || d.classList.contains('ok')) return;
        if (pick.p.k === p.k) {
          pick.d.classList.remove('sel'); pick.d.classList.add('ok'); d.classList.add('ok'); draw(pick.d, d);
          const w = tries[p.k]; if (!w) score++; log(p.img || pick.p.img, p.text || pick.p.text || p.rtext, !w, { pick: (w || p).rtext, pickImg: w && !w.rtext ? w.img : '', ans: p.rtext }); setStars(); done++; doneAll++; setProg(doneAll, total); pick = null;
          if (p.raudio) await say(p.raudio);
          if (done === P.length) { await say('f-good'); await wait(300); next(); } else say('f-yes');
        } else { tries[pick.p.k] = tries[pick.p.k] || p; d.classList.add('bad'); setTimeout(() => d.classList.remove('bad'), 450); bad(); }
      });
      box.children[1].append(d);
    });
    }
  }

  /* ---------- 2/4. QUIZ: nghe (và nhìn) → chọn hình ---------- */
  function quiz() {
    const Q = C.questions; total = Q.length; let i = 0;
    const show = async () => {
      setProg(i, Q.length); stage.innerHTML = '';
      const q = Q[i]; let first = true, locked = false, pick = null;
      const qb = spk(q.audio);
      put(el('div', { class: 'nav', style: 'margin:0 0 12px' }, qb, q.text ? el('span', { style: 'color:var(--navy);white-space:pre-line;' + (q.text.length > 90 ? 'font-size:clamp(17px,2.4vw,21px);text-align:left;max-width:860px;line-height:1.45' : 'font-size:clamp(22px,3.6vw,32px)') }, q.text) : null),
        q.img ? el('img', { class: 'big', src: I(q.img), style: 'height:min(30vh,240px);margin-bottom:12px' }) : null);
      const longOpt = q.options.some(o => !o.img && (o.text || '').length > 18);
      const g = el('div', { class: 'grid', style: `--c:${longOpt ? 1 : q.options.length}` });
      q.options.forEach((o, k) => {
        const t = el('div', { class: 'tile', role: 'button', style: o.img ? '' : 'aspect-ratio:auto;min-height:' + (longOpt ? '58px' : '110px') }, o.img ? el('img', { src: I(o.img), alt: '' }) : el('div', { class: 'word', style: longOpt ? 'font-size:clamp(17px,2.6vw,24px);padding:6px 10px' : 'font-size:clamp(24px,4vw,40px)' }, o.text));
        if (o.audio) t.append(el('span', { class: 'tsp' }, spk(o.audio, true)));
        t.addEventListener('click', async () => {
          if (locked) return;
          if (k === q.answer) {
            locked = true; t.classList.add('ok'); if (first) score++; log(o.img || q.img, q.text || o.text || heardOf(q), first, { pick: (pick || o).text, pickImg: pick && !pick.text ? pick.img : '', ans: o.text }); setStars();
            if (q.after) await say(q.after); await say('f-good'); i++; i < Q.length ? show() : finish();
          } else { first = false; pick = pick || o; t.classList.add('bad'); setTimeout(() => t.classList.remove('bad'), 450); bad(); }
        });
        g.append(t);
      });
      put(g); await say(q.audio, qb);
    };
    show();
  }

  /* ---------- 3. YES / NO ---------- */
  function yesno() {
    const Q = C.questions; total = Q.length; let i = 0;
    const show = async () => {
      setProg(i, Q.length); stage.innerHTML = '';
      const q = Q[i]; let first = true, locked = false; const qb = spk(q.audio);
      put(el('img', { class: 'big', src: I(q.img), style: 'height:min(34vh,300px)' }),
        el('div', { class: 'nav' }, qb, q.text ? el('span', { style: 'font-size:clamp(22px,3.6vw,32px);color:var(--navy)' }, q.text) : null));
      const ans = async v => {
        if (locked) return;
        if (v === q.yes) { locked = true; if (first) score++; log(q.img, q.text || heardOf(q), first, { pick: q.yes === first ? '✔ Yes' : '✘ No', ans: q.yes ? '✔ Yes' : '✘ No' }); setStars(); await say(v ? 'f-yes' : 'f-no'); if (q.after) await say(q.after); await say('f-good'); i++; i < Q.length ? show() : finish(); }
        else { first = false; bad(); }
      };
      put(el('div', { class: 'yn' }, el('button', { class: 'y', 'aria-label': 'Yes', on: { click: () => ans(true) } }, '✔'), el('button', { class: 'n', 'aria-label': 'No', on: { click: () => ans(false) } }, '✘')));
      await say(q.audio, qb);
    };
    show();
  }

  /* ---------- PAIRS (lật thẻ tìm cặp giống nhau) ---------- */
  function pairs() {
    const L = C.cards; total = L.length;
    const deck = shuffle([...L, ...L].map((c, k) => ({ ...c, k })));
    const g = el('div', { class: 'grid pg', style: `--c:${deck.length > 8 ? 6 : 4}` }); put(g);
    let open = [], busy = false, got = 0, flips = 0;
    deck.forEach(c => {
      const f = el('div', { class: 'flip' }, el('div', { class: 'bk' }, '⭐'), el('div', { class: 'fr' }, el('img', { src: I(c.img), alt: '' })));
      const w = el('div', { class: 'card3d', role: 'button' }, f);
      w.addEventListener('click', async () => {
        if (busy || f.classList.contains('on')) return;
        f.classList.add('on'); say(c.audio); open.push({ c, f }); flips++;
        if (open.length === 2) {
          busy = true; await wait(900);
          const [a, b] = open;
          if (a.c.img === b.c.img) { a.f.classList.add('ok'); b.f.classList.add('ok'); got++; setProg(got, total); await say('f-yes'); }
          else { a.f.classList.remove('on'); b.f.classList.remove('on'); }
          open = []; busy = false;
          if (got === total) { score = total; finish(false); }
        }
      });
      g.append(w);
    });
  }

  /* ---------- 5. SPELLING (nghe từ + đánh vần, chạm chữ cái theo thứ tự) ---------- */
  function spell() {
    const Q = C.words; total = Q.length; let i = 0;
    const show = async () => {
      setProg(i, Q.length); stage.innerHTML = '';
      const q = Q[i], W = q.word.toUpperCase().replace(/[^A-Z]/g, ''); let pos = 0, first = true;
      const sb = spk(q.spell);
      put(el('img', { class: 'big', src: I(q.img), style: 'height:min(28vh,230px)' }), el('div', { class: 'nav', style: 'margin-top:4px' }, sb));
      const slots = el('div', { class: 'slots' }, [...W].map(ch => el('div', { class: 'slot' }, ch)));
      const lets = el('div', { class: 'letters' });
      shuffle([...W].map((ch, k) => ({ ch, k }))).forEach(o => {
        const b = el('button', { class: 'lt' }, o.ch);
        b.addEventListener('click', async () => {
          if (o.ch === W[pos]) {
            b.classList.add('used'); const s = slots.children[pos]; s.classList.add('f'); pos++;
            say('l-' + o.ch.toLowerCase());
            if (pos === W.length) { if (first) score++; log(q.img, W, first); setStars(); await wait(700); await say(q.spell, sb); await say('f-good'); i++; i < Q.length ? show() : finish(); }
          } else { first = false; b.animate([{ transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'none' }], 300); say('l-' + o.ch.toLowerCase()); }
        });
        lets.append(b);
      });
      put(slots, lets); await say(q.spell, sb);
    };
    show();
  }

  /* ---------- ORDER (xếp tranh theo thứ tự) ---------- */
  function order() {
    const L = C.cards; total = L.length; let pos = 0, first = true;
    const row = el('div', { class: 'grid', style: `--c:${Math.min(L.length, 4)};margin-bottom:16px` }, L.map((c, k) => el('div', { class: 'tile', style: 'border-style:dashed' }, el('div', { class: 'word', style: 'color:#c9d5ea' }, String(k + 1)))));
    const g = el('div', { class: 'grid', style: `--c:${Math.min(L.length, 4)}` });
    shuffle(L.map((c, k) => ({ ...c, k }))).forEach(c => {
      const t = el('div', { class: 'tile', role: 'button' }, el('img', { src: I(c.img), alt: '' }), el('span', { class: 'tsp' }, spk(c.audio, true)));
      t.addEventListener('click', async () => {
        if (c.k === pos) {
          t.classList.add('done'); const s = row.children[pos]; s.innerHTML = ''; s.append(el('img', { src: I(c.img), alt: '' })); s.classList.add('ok');
          log(c.img, c.word || '', first); if (first) score++; first = true; setStars(); pos++; setProg(pos, total); await say(c.audio);
          if (pos === total) finish();
        } else { first = false; t.classList.add('bad'); setTimeout(() => t.classList.remove('bad'), 450); bad(); }
      });
      g.append(t);
    });
    put(el('div', { class: 'vi', style: 'margin-bottom:8px' }, C.orderHint || ''), row, g);
  }

  /* ---------- KARAOKE + THU ÂM: chỉ còn dùng cho trang Shadowing (noidung/), bài tập của Day không thu âm nữa ---------- */
  /* Chấm nói: so câu mẫu với điều máy nghe được (Web Speech API của Chrome/Safari). */
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const NUMW = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
  const LETTER = { a: 'a hey ay eh', b: 'b be bee', c: 'c see sea si', d: 'd dee', e: 'e ee', f: 'f ef', g: 'g gee jee', h: 'h age aitch each', i: 'i eye aye', j: 'j jay', k: 'k kay okay ok', l: 'l el elle', m: 'm em', n: 'n en and', o: 'o oh', p: 'p pee pea', q: 'q queue cue', r: 'r are our', s: 's es yes', t: 't tea tee', u: 'u you', v: 'v vee we', w: 'w double', x: 'x ex', y: 'y why', z: 'z zee zed' };
  const toks = t => t.toLowerCase().replace(/[–—-]/g, ' ').replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean).map(w => /^\d+$/.test(w) && +w <= 20 ? NUMW[+w] : w);
  function heardOK(target, alts) {
    const STOP = new Set(['a', 'an', 'the', 'is', 'are', 'i', 'it', "it's", 'my', 'and', 'am']);
    const all = toks(target), core = all.filter(w => !STOP.has(w)), want = core.length ? core : all;
    return alts.some(a => {
      const got = new Set(toks(a));
      const hit = want.filter(w => got.has(w) || (LETTER[w] && LETTER[w].split(' ').some(x => got.has(x)))).length;
      return want.length <= 2 ? hit === want.length : hit / want.length >= 0.7;
    });
  }

  function speak() {
    const L = C.lines, useMic = C.mic !== false; total = L.length; let i = 0;   /* mic: false – chỉ nghe và đọc theo, không thu giọng */
    let rec = null, chunks = [], recUrl = null;
    const tries = L.map(() => 0), got = L.map(() => false);
    const show = () => {
      setProg(i, L.length); stage.innerHTML = '';
      const l = L[i];
      const fb = el('div', { class: 'vi', style: 'text-align:center;font-size:24px;min-height:34px' },
        got[i] ? '✔ Well done!' : SR ? 'Bấm 🎤 rồi nói to câu trên nhé.' : '');
      const kara = el('div', { class: 'kara' }, l.words.map(w => el('span', {}, w[0])));
      const listen = el('button', { class: 'btn blue' }, '🔊 Listen');
      const mic = el('button', { class: 'btn rec' }, '🎤 Say it');
      const me = el('button', { class: 'btn gray', disabled: '' }, '▶ My voice');
      listen.addEventListener('click', async () => {
        const sp = kara.children; let raf;
        const tick = () => { const t = player.currentTime; [...sp].forEach((s, k) => s.classList.toggle('on', t >= l.words[k][1] - .05 && (k === sp.length - 1 ? t <= l.words[k][2] + .3 : t < l.words[k + 1][1] - .05))); raf = requestAnimationFrame(tick); };
        raf = requestAnimationFrame(tick); await say(l.audio); cancelAnimationFrame(raf); [...sp].forEach(s => s.classList.remove('on'));
      });
      mic.addEventListener('click', async () => {
        if (rec && rec.state === 'recording') { rec.stop(); return; }
        try {
          const st = await navigator.mediaDevices.getUserMedia({ audio: true });
          rec = new MediaRecorder(st); chunks = [];
          rec.ondataavailable = e => chunks.push(e.data);
          rec.onstop = () => { st.getTracks().forEach(t => t.stop()); recUrl = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })); me.removeAttribute('disabled'); mic.classList.remove('on'); mic.textContent = '🎤 Say it'; };
          rec.start(); mic.classList.add('on'); mic.textContent = '⏹ Stop';
          if (SR && !got[i]) {
            const r = new SR(); r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 5;
            const target = l.words.map(w => w[0]).join(' '); let heard = false;
            r.onresult = async e => {
              heard = true; const alts = [...e.results[0]].map(x => x.transcript);
              if (rec && rec.state === 'recording') rec.stop();
              tries[i]++;
              if (heardOK(target, alts)) { got[i] = true; log(l.img, target, true); fb.textContent = '✔ Well done!'; score = got.filter(Boolean).length; setStars(); await say('f-good'); }
              else if (tries[i] >= 3) { log(l.img, target, false); fb.textContent = '👍 Cố gắng lắm! Mình qua câu tiếp nhé.'; await say('f-try'); }
              else { fb.textContent = `✘ Máy nghe là "${alts[0]}". Con nghe lại rồi nói lần nữa nhé (${tries[i]}/3)`; await say('f-try'); }
            };
            r.onend = () => { if (!heard) fb.textContent = 'Máy chưa nghe rõ, con bấm 🎤 nói lại to hơn nhé.'; if (rec && rec.state === 'recording') rec.stop(); };
            r.onerror = () => {};
            try { r.start(); } catch (e) {}
          }
        } catch (e) { alert('Máy chưa cho phép dùng micro. Bé có thể nói to theo cô nhé!'); }
      });
      me.addEventListener('click', () => recUrl && play(recUrl));
      put(l.img ? el('img', { class: 'big', src: I(l.img), style: 'height:min(36vh,300px)' }) : null, kara,
        el('div', { class: 'nav', style: 'flex-wrap:wrap' }, listen, useMic ? mic : null, useMic ? me : null), useMic ? fb : null,
        el('div', { class: 'nav' },
          el('button', { class: 'btn gray', on: { click: () => { if (i > 0) { i--; show(); } } } }, '◀'),
          el('span', { style: 'font-size:22px' }, `${i + 1} / ${L.length}`),
          i < L.length - 1 ? el('button', { class: 'btn', on: { click: () => { i++; show(); } } }, '▶')
            : el('button', { class: 'btn green', on: { click: () => { if (SR && useMic) { score = got.filter(Boolean).length; finish(true); } else { score = total; finish(false); } } } }, '✔ Xong')));
      listen.click();
    };
    show();
  }

  /* ---------- GRAM: bảng lý thuyết → làm bài → Submit → làm lại câu sai (gợi ý) → đáp án + giải thích ---------- */
  function gram() {
    const Q = C.questions; total = Q.length;
    const dec = z => JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(z.split('').reverse().join('')), c => c.charCodeAt(0))));
    Q.forEach(q => { if (q.z) { const d = dec(q.z); q.answer = d.a; q.hint = d.h; q.explain = d.e; } });
    const pick = Array(Q.length).fill(-1), right = Array(Q.length).fill(false);
    let phase = 'first', first = 0;
    const ev = (st, sc) => { try { document.dispatchEvent(new CustomEvent('pk:score', { detail: { el: stage, stage: st, score: sc, total } })); } catch (e) {} };
    const table = () => el('table', { class: 'gth' }, el('tr', {}, el('th', {}, 'Structure'), el('th', {}, 'Examples'), el('th', {}, 'Remember')),
      C.theory.map(r => el('tr', {}, r.map(c => el('td', {}, c)))));
    const theory = () => {
      stage.innerHTML = ''; setProg(0, 1);
      put(el('h2', { style: 'color:var(--navy);margin:4px 0 10px' }, 'Grammar'), table(),
        el('div', { class: 'nav', style: 'margin-top:16px' }, el('button', { class: 'btn', on: { click: work } }, 'Start the exercise')));
    };
    const cards = [];
    const blank = t => { const d = el('div', { class: 'qt' }); d.innerHTML = t.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])).replace(/_{2,}/g, '<b>_____</b>'); return d; };
    function work() {
      stage.innerHTML = ''; cards.length = 0;
      const msg = el('div', { class: 'gmsg' });
      const th = el('div', { style: 'display:none;margin-bottom:12px' }, table());
      put(msg, th);
      Q.forEach((q, i) => {
        const card = el('div', { class: 'gq' }, el('span', { class: 'mk' }), el('div', { style: 'color:#7a5a72;font-size:14px' }, 'Question ' + (i + 1)), blank(q.text));
        const op = el('div', { class: 'op' });
        q.options.forEach((o, k) => op.append(el('button', { type: 'button', on: { click: () => {
          if (phase === 'review' || phase === 'mark' || (phase === 'retry' && right[i])) return;
          pick[i] = k; [...op.children].forEach((b, j) => b.classList.toggle('sel', j === k)); upd();
        } } }, o.text)));
        card.append(op); cards.push(card); put(card);
      });
      const sub = el('button', { class: 'btn green' });
      const thb = el('button', { class: 'btn gray', on: { click: () => { th.style.display = th.style.display === 'none' ? '' : 'none'; if (th.style.display === '') th.scrollIntoView({ behavior: 'smooth' }); } } }, 'Grammar');
      const bar = el('div', { class: 'gbar' }, thb, sub); put(bar);
      const todo = () => Q.map((_, i) => i).filter(i => !(phase === 'retry' && right[i]));
      const upd = () => { const t = todo(); sub.textContent = `✅ Submit (${t.filter(i => pick[i] >= 0).length}/${t.length})`; setProg(Q.filter((_, i) => pick[i] >= 0).length, Q.length); };
      upd();
      sub.addEventListener('click', async () => {
        if (phase === 'review') return;
        if (phase === 'mark') return go();
        const t = todo(), miss = t.filter(i => pick[i] < 0);
        if (miss.length) { msg.textContent = `Con còn ${miss.length} câu chưa chọn đáp án nhé!`; cards[miss[0]].scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
        t.forEach(i => { right[i] = pick[i] === Q[i].answer; });
        score = right.filter(Boolean).length; setStars();
        const open = phase === 'retry' || score === total;   /* còn lượt sửa thì chưa ghi đáp án đúng */
        LOG.length = 0; Q.forEach((q, i) => log('', q.text, right[i], { pick: (q.options[pick[i]] || {}).text, ans: open ? q.options[q.answer].text : '' }));
        if (phase === 'first') {
          first = score; ev('first', score);
          if (score === total) { review(); return; }
          phase = 'mark';
          Q.forEach((q, i) => { cards[i].classList.add(right[i] ? 'right' : 'wrong'); cards[i].querySelector('.mk').textContent = right[i] ? '✔' : '✘'; });
          msg.innerHTML = '';
          msg.append(el('img', { src: M('13'), alt: 'Boo', style: 'width:70px;float:left;margin-right:8px' }), el('div', {}, `Lần 1: đúng ${score}/${total} câu. Cố lên nào!`), el('div', { style: 'font-size:16px;color:#7a5a72' }, 'Câu ✘ là câu sai. Con bấm "Try the wrong ones again" để sửa, có gợi ý nhé!'));
          sub.textContent = 'Try the wrong ones again'; window.scrollTo({ top: 0, behavior: 'smooth' }); await say('f-try');
          return;
        }

        if (phase === 'retry') { ev('retry', score); review(); }
      });
      function go() {
            phase = 'retry'; msg.textContent = 'Làm lại các câu sai – đọc gợi ý 💡 rồi chọn lại.';
            Q.forEach((q, i) => {
              const c = cards[i]; c.classList.remove('right', 'wrong'); c.querySelector('.mk').textContent = right[i] ? '✔' : '';
              if (right[i]) { c.classList.add('lock'); return; }
              pick[i] = -1; [...c.querySelector('.op').children].forEach(b => b.classList.remove('sel'));
              if (q.hint) c.append(el('div', { class: 'hint' }, '💡 Hint: ' + q.hint));
            });
            upd(); const w = Q.findIndex((_, i) => !right[i]); if (w >= 0) cards[w].scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      function review() {
        phase = 'review'; setProg(1, 1);
        msg.innerHTML = '';
        msg.append(el('div', { style: 'font-size:26px' }, (score / total >= .8 ? '🏆 ' : '🌟 ') + `${score} / ${total}`),
          el('div', { style: 'font-size:16px;color:#7a5a72' }, first === total ? 'Đúng hết ngay lần đầu! Xem giải thích từng câu bên dưới.' : `Lần 1: ${first}/${total} · Sau khi sửa: ${score}/${total}. Xem đáp án và giải thích từng câu.`));
        Q.forEach((q, i) => {
          const c = cards[i]; c.classList.remove('lock', 'right', 'wrong'); c.classList.add(right[i] ? 'right' : 'wrong');
          c.querySelector('.mk').textContent = right[i] ? '✔' : '✘';
          const h = c.querySelector('.hint'); if (h) h.remove();
          [...c.querySelector('.op').children].forEach((b, j) => { b.classList.remove('sel'); if (j === q.answer) b.classList.add('ok'); else if (j === pick[i]) b.classList.add('no'); });
          c.append(el('div', { class: 'exp' }, 'Answer: ', el('b', {}, q.options[q.answer].text), (/[.!?]$/.test(q.options[q.answer].text) ? ' ' : '. ') + (q.explain || '')));
        });
        th.style.display = '';
        bar.innerHTML = '';
        const full = score === total;
        bar.append(...[el('button', { class: 'btn ' + (full ? 'gray' : 'go'), on: { click: () => location.reload() } }, 'Start again'), full ? el('span', { class: 'arw', 'aria-hidden': 'true' }, '👉') : null, full ? nextBtn() : (C.next ? el('a', { class: 'btn gray', href: C.next, style: 'text-decoration:none' }, 'Next exercise ➜') : null)].filter(Boolean));
        window.scrollTo({ top: 0, behavior: 'smooth' }); say(full ? 'f-good' : 'f-try');
        ev('final', score);
        celebrate(score, total);
      }
    }
    theory();
  }

  /* ---------- BUILD (thay Speakable cũ, không thu âm): từ ngắn → điền chữ cái còn thiếu; câu → xếp từ thành câu ---------- */
  /* câu dài: gộp thành tối đa 6 cụm, ưu tiên cắt ở dấu câu */
  function pieces(text) {
    const w = text.split(/\s+/).filter(Boolean).reduce((a, x) => (/^[–—-]$/.test(x) && a.length ? a[a.length - 1] += ' ' + x : a.push(x), a), []);
    if (w.length <= 10) return w;
    let p = text.split(/(?<=[.!?,;:])\s+/).filter(Boolean);
    while (p.length > 6) { let k = 0; for (let i = 1; i < p.length - 1; i++) if ((p[i] + p[i + 1]).length < (p[k] + p[k + 1]).length) k = i; p.splice(k, 2, p[k] + ' ' + p[k + 1]); }
    /* tránh cụm này là phần đầu của cụm kia ("I" và "I see"): bé chạm cụm nào cũng có vẻ đúng */
    const clear = a => a.every((x, i) => a.every((y, j) => i === j || x === y || !y.startsWith(x + ' ')));
    if (p.length >= 4 && clear(p)) return p;
    const cut = n => Array.from({ length: n }, (_, i) => w.slice(Math.round(i * w.length / n), Math.round((i + 1) * w.length / n)).join(' '));
    return [6, 5, 4, 3].map(cut).find(clear) || cut(5);
  }
  async function build() {
    const L = C.lines; total = L.length; let i = 0, press = () => {};
    const cap = /\/(movers|flyers)-/.test(location.pathname) ? 8 : 5;
    if (L.some(l => !l.img)) VN = await loadJ('assets/vi/map.json', VN);
    const show = async () => {
      setProg(i, L.length); stage.innerHTML = '';
      const l = L[i], word = l.text.split('/')[0].trim(), spelling = word.split(/\s+/).length <= 2, sb = spk(l.audio);
      /* parts: mỗi phần là chữ cho sẵn (give) hoặc ô trống cần điền */
      let parts;
      if (spelling) {
        const ch = [...word.replace(/[.!?]+$/, '')], can = ch.map((c, k) => k).filter(k => /[a-z]/i.test(ch[k]));
        const inner = can.length > 2 ? can.filter(k => k > 0) : can, n = Math.min(cap, inner.length, Math.max(2, Math.ceil(can.length * .6)));
        const hide = new Set(shuffle(inner).slice(0, n));
        parts = ch.map((c, k) => ({ t: c, give: !hide.has(k) }));
      } else parts = pieces(l.text).map(t => ({ t, give: false }));
      const need = parts.filter(p => !p.give); let pos = 0, first = true, miss = 0, over = false;
      const k = keyOf(l.text), vi = l.img ? '' : (VN.fix[k] || VN.words[k] || '');
      put(l.img ? el('img', { class: 'big', src: I(l.img), alt: '', style: 'height:min(28vh,230px)' }) : null,
        el('div', { class: 'nav', style: 'margin-top:4px' }, sb, vi ? el('span', { class: 'bd-vi' }, vi) : null));
      const row = el('div', { class: spelling ? 'bd-w' : 'bd-s' });
      parts.forEach(p => { p.box = el('span', { class: p.give ? (p.t === ' ' ? 'sp' : 'gv') : 'gap' }, p.give ? p.t : '\u00a0'); if (!p.give && !spelling) p.box.style.minWidth = '56px'; row.append(p.box); });
      const bank = el('div', { class: 'letters' });
      const mark = () => row.querySelectorAll('.gap').forEach(g => g.classList.toggle('now', need[pos] && need[pos].box === g));
      const tap = async (b, t) => {
        if (over || b.classList.contains('used')) return;
        if (t === need[pos].t) {
          b.classList.add('used'); const x = need[pos].box; x.textContent = t; x.classList.add('f'); pos++; miss = 0;
          bank.querySelectorAll('.tip').forEach(y => y.classList.remove('tip')); mark();
          if (pos < need.length) return;
          over = true; if (first) score++; log(l.img, l.text, first); setStars();
          await say(l.audio, sb); await say('f-good'); i++; i < L.length ? show() : finish();
        } else {
          first = false; miss++; b.animate([{ transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'none' }], 300);
          if (miss === 1) bad();
          if (miss >= 2) { const h = [...bank.children].find(y => !y.classList.contains('used') && y.textContent === need[pos].t); if (h) h.classList.add('tip'); }
        }
      };
      let mix = shuffle(need); for (let r = 0; r < 9 && need.length > 1 && mix.every((p, j) => p.t === need[j].t); r++) mix = shuffle(need);
      mix.forEach(p => { const b = el('button', { class: spelling ? 'lt' : 'wt', type: 'button' }, p.t); b.addEventListener('click', () => tap(b, p.t)); bank.append(b); });
      press = key => { if (!spelling || over) return; const b = [...bank.children].find(y => !y.classList.contains('used') && y.textContent.toLowerCase() === key.toLowerCase()); if (b) tap(b, b.textContent); };
      put(row, bank, el('div', { class: 'bd-n' }, `${i + 1} / ${L.length}`)); mark();
      await say(l.audio, sb);
    };
    addEventListener('keydown', e => { if (/^[a-z]$/i.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && !document.querySelector('.cel')) press(e.key); });
    show();
  }

  /* ---------- HEAR (thay Speakable cũ cho bé chưa biết đọc): nghe vài câu, chạm tranh theo thứ tự nghe được ---------- */
  function hear() {
    const R = C.rounds; total = R.reduce((a, r) => a + r.length, 0); let r0 = 0, done = 0;
    const show = async () => {
      stage.innerHTML = ''; setProg(done, total);
      const L = R[r0]; let pos = 0, first = true, busy = false, run = 0;
      const row = el('div', { class: 'hr-row' }, L.map((c, k) => el('div', { class: 'hr-s' }, String(k + 1))));
      const g = el('div', { class: 'grid', style: `--c:${L.length}` });
      const sb = el('button', { class: 'spk', type: 'button', 'aria-label': 'Listen again' }, '🔊');
      const playAll = async () => { const me = ++run; for (const [k, c] of L.entries()) { if (me !== run || !sb.isConnected) return; row.children[k].classList.add('on'); await say(c.audio, sb); row.children[k].classList.remove('on'); if (me !== run) return; await wait(350); } };
      sb.addEventListener('click', playAll);
      let mix = shuffle(L); for (let r = 0; r < 9 && mix.every((c, j) => c === L[j]); r++) mix = shuffle(L);
      mix.forEach(c => {
        const t = el('div', { class: 'tile', role: 'button' }, el('img', { src: I(c.img), alt: '' }));
        t.addEventListener('click', async () => {
          if (busy || t.classList.contains('done')) return; run++;
          if (c === L[pos]) {
            busy = true; t.classList.add('done'); const s = row.children[pos]; s.textContent = ''; s.append(el('img', { src: I(c.img), alt: '' })); s.classList.add('ok');
            if (first) score++; log(c.img, c.text, first); setStars(); first = true; pos++; setProg(++done, total); await say(c.audio); busy = false;
            if (pos === L.length) { await say('f-good'); r0++; r0 < R.length ? show() : finish(); }
          } else { first = false; t.classList.add('bad'); setTimeout(() => t.classList.remove('bad'), 450); bad(); }
        });
        g.append(t);
      });
      put(el('div', { class: 'nav', style: 'margin:0 0 12px' }, sb, row), g);
      await playAll();
    };
    show();
  }

  const T = { flash, match, quiz, yesno, pairs, spell, order, speak, gram, build, hear };
  if (C.type === 'gram') {
    gram();
    let played = false; const go = () => { if (played) return; played = true; say(C.ins.audio); };
    player.src = A(C.ins.audio); player.play().then(() => { played = true; player.onended = null; }).catch(() => {
      ['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, function f(e) { document.removeEventListener(ev, f, true); if (!e.target.closest || !e.target.closest('.spk')) go(); else played = true; }, true));
    });
  } else start(T[C.type]);
})();
