/* SuperKids worksheet engine – bài cho bé chưa biết chữ: chạm hình, nghe loa giọng Ana.
   Trang khai báo window.SK = {title, crumb, aud, img, ins:{en,vi,audio}, type, ...} rồi nạp file này.
   Kết thúc bài phát sự kiện pk:score để chế độ Giao bài gửi điểm về Sheet. */
(function () {
  const C = window.SK, $ = (s, r = document) => r.querySelector(s);
  const A = id => ((C.topic ? /^[flivne]-/ : /^[fline]-/).test(id) ? C.root + 'assets/audio/' : C.aud) + id.replace(/^l-/, 'chu-') + '.mp3', I = id => /\.(png|jpe?g|webp|svg)$/.test(id) ? C.img + id : C.img + id + '.png';
  const el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [x, v] of Object.entries(a)) { if (x === 'on') for (const [ev, f] of Object.entries(v)) e.addEventListener(ev, f); else if (x === 'html') e.innerHTML = v; else e.setAttribute(x, v); } k.flat().forEach(c => c != null && e.append(c)); return e; };
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const wait = ms => new Promise(r => setTimeout(r, ms));

  /* ---------- âm thanh ---------- */
  /* tên chữ cái (l-a … l-z) phát file chu-a … chu-z: bộ l- cũ bị thu rỗng, đổi tên để máy đã nhớ file cũ không im nữa */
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
  document.title = C.title + (C.topic ? '' : ' · SuperKids') + ' · Peekaboo';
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
  const duong = C.topic && window.SKDUONG ? window.SKDUONG({ C, el }) : null;   /* khu TOPICS: con đường của Boo thay thanh tiến độ */
  const setProg = (i, n) => { bar.style.width = (100 * i / n) + '%'; if (duong) duong.di(i, n); };
  let score = 0, total = 0;
  const setStars = () => { stars.textContent = total ? '⭐'.repeat(Math.min(score, 10)) : ''; };

  /* nhật kí từng câu cho ảnh kết quả và bảng chi tiết (assign.js): {img, text, ok, pick, pickImg, ans}
     ok = đúng ngay lần chọn đầu (cách tính điểm); pick / pickImg = lựa chọn đầu tiên của bé; ans = đáp án đúng */
  const LOG = window.SKLOG = [];
  const log = (img, text, ok, x = {}) => LOG.push({ img: img ? I(img) : '', text: text || '', ok: !!ok, pick: x.pick || '', pickImg: x.pickImg ? I(x.pickImg) : '', ans: x.ans || '' });
  const heardOf = q => /^w-/.test(q.audio || '') ? q.audio.slice(2).replace(/-/g, ' ') : '';   /* câu bé nghe, lấy từ tên file */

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
    return C.next ? el('a', { class: 'btn green go', href: C.next, style: 'text-decoration:none' }, lastLesson() ? (C.topic ? 'More ➜' : 'Back to Day ➜') : 'Next exercise ➜') : null;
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
    const msg = full ? (lastLesson() ? (C.topic ? 'Con làm đúng hết rồi! Mình chọn số tiếp theo nhé.' : 'Con làm xong bài cuối của Day rồi!') : 'Con làm đúng hết rồi! Bấm mũi tên để sang bài tiếp nhé.')
      : `Con còn ${tot - sc} câu chưa đúng. Mình làm lại để đúng hết nhé!`;
    /* bài được giao, đúng hết: Boo chỉ từng bước (chụp ảnh → bài tiếp / con làm xong rồi) */
    const boo = full && nb && doneBtn() && window.PKA_SHARE ? window.PKA_SHARE(nb) : null;
    ov.append(conf || '', el('div', { class: 'cel-box' },
      boo ? null : el('img', { class: 'cel-m', src: M(full ? rnd(['02', '14', '03']) : rnd(['13', '07', '01'])), alt: 'Boo' }),
      el('div', { class: 'cel-t' }, full ? rnd(PRAISE) : rnd(CHEER)),
      tot ? el('div', { class: 'cel-s' }, `${sc} / ${tot}` + (full ? '' : '')) : null,
      window.PKA_HIST && window.PKA_HIST() ? el('div', { class: 'cel-h' }, window.PKA_HIST()) : null,
      boo ? null : el('div', { class: 'cel-v' }, msg),
      boo || el('div', { class: 'cel-nav' }, main ? el('span', { class: 'arw', 'aria-hidden': 'true' }, '👉') : null, main, alt),
      !full && C.next ? el('a', { class: 'skip', href: C.next }, 'Later, go to the next exercise ›') : null,
      boo ? alt : window.PKA_SHARE ? window.PKA_SHARE(full ? undefined : null) : null));
    document.body.append(ov);
  }

  /* khu TOPICS: ghi ô số đã làm */
  const topicDone = () => { if (C.topic) try { const k = 'pk-topic', o = JSON.parse(localStorage.getItem(k)) || {}; o[location.pathname.replace(/^\/peekabooworksheets\/|\/*(index\.html)?$/g, '')] = 1; localStorage.setItem(k, JSON.stringify(o)); } catch (e) {} };
  function finish(scored = true) {
    setProg(1, 1);
    const sc = scored ? score : total, full = !total || sc >= total;
    topicDone();
    if (duong) duong.xong(full);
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

  /* ---------- nút Submit: mọi dạng bài chỉ chấm sau khi bé bấm Submit ----------
     n = số trang; done(i) = trang i đã làm xong; draw(i) vẽ trang i; grade() tính score + LOG; todo = câu nhắc khi còn thiếu */
  function pager({ n, draw, done, count, all, grade, scored = true, todo }) {
    let i = 0;
    const msg = el('div', { class: 'gmsg', role: 'status' }), body = el('div');
    const sub = el('button', { class: 'btn green sub', type: 'button' });
    const arrow = (d, t, lab) => el('button', { class: 'btn gray', type: 'button', 'aria-label': lab, on: { click: () => go(i + d) } }, t);
    const prev = arrow(-1, '◀', 'Back'), next = arrow(1, '▶', 'Next'), num = el('span', { class: 'pgn' });
    const bar = el('div', { class: 'gbar sbar' }, n > 1 ? prev : null, n > 1 ? num : null, n > 1 ? next : null, sub);
    const upd = () => {
      const c = count(); setProg(c, all); sub.textContent = `✅ Submit (${c}/${all})`;
      prev.disabled = i === 0; next.disabled = i === n - 1; num.textContent = `${i + 1} / ${n}`;
      next.classList.toggle('go', done(i) && i < n - 1); sub.classList.toggle('go', c === all);
      if (c === all) msg.textContent = '';
    };
    const go = k => { if (k < 0 || k >= n) return; i = k; msg.textContent = ''; body.innerHTML = ''; draw(i, body); upd(); };
    sub.addEventListener('click', () => {
      const c = count();
      if (c < all) { const k = Array.from({ length: n }, (_, j) => j).find(j => !done(j)); if (k !== undefined && k !== i) go(k); msg.textContent = todo ? todo(all - c) : `Con còn ${all - c} câu chưa làm nhé!`; msg.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
      try { player.pause(); } catch (e) {}
      score = 0; LOG.length = 0; grade(); setStars(); finish(scored);
    });
    stage.innerHTML = ''; put(body, msg, bar); go(0);
    return { upd, go, at: () => i };
  }

  /* ---------- màn bắt đầu (trình duyệt cần 1 lần chạm để phát âm thanh) ---------- */
  function start(fn) {
    if (duong) return duong.moDau({ stage, noi: () => say(C.ins.audio), vao: () => { try { player.pause(); } catch (e) {} fn(); } });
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
    const L = C.cards; let W = null, i = 0, back = false, run = 0, flip = () => {}; total = L.length;
    const seen = new Set(); let warn = false;
    [W, PICS, VN] = await Promise.all([import(new URL(C.root + '../theme/fc/word.js?v=1', location.href).href).then(m => m.load()).catch(() => null), L.some(c => !c.img) ? loadJ('assets/pics/map.json', {}) : {}, loadJ('assets/vi/map.json', VN)]);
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
      /* phiên âm và loại từ dạng ngắn, mọi cấp độ (theme/fc/word.js); thẻ chỉ có câu thì ghi dưới câu */
      const own = !word, info = el('div', { class: 'fc-i' }); if (W) W.add(info, c.word || c.sentText, vi, c.p);
      const front = [pic, el('div', { class: 'fc-t' }, w, own ? null : info, b1, c.sentText ? el('div', { class: 'fc-s' }, c.sentText, b2) : null, own ? info : null)].filter(Boolean);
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
        el('div', { class: 'gmsg', role: 'status' }, warn ? `Con xem thêm ${L.length - seen.size + 1} thẻ nữa rồi Submit nhé!` : ''),
        el('div', { class: 'gbar sbar' }, el('span', { class: 'pgn' }, `${i + 1} / ${L.length}`),
          el('button', { class: 'btn green sub' + (seen.size === L.length ? ' go' : ''), type: 'button', on: { click: () => {
            if (seen.size < L.length) { const k = L.findIndex((_, j) => !seen.has(j)); warn = true; const d = k - i; i = k; show(d); warn = false; return; }
            run++; score = total; finish(false);
          } } }, `✅ Submit (${seen.size}/${L.length})`)));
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
    const ALL = shuffle(C.pairs).map((p, k) => ({ ...p, k })), per = C.per || 4, n = Math.ceil(ALL.length / per); total = ALL.length;
    const pages = Array.from({ length: n }, (_, j) => { const P = ALL.slice(j * per, j * per + per); return { P, left: shuffle(P), right: shuffle(P) }; });
    const link = new Map();   /* câu bên trái → hình bên phải con đã nối (đổi lại được tới khi Submit) */
    const COL = ['#3d8bfd', '#ff8a1f', '#a155e0', '#12a5a0', '#e0559b', '#8a6d3b'];
    const right = p => { const x = link.get(p.k); return x && (x.k === p.k || ((x.img || '') === (p.img || '') && (x.rtext || '') === (p.rtext || ''))); };
    let redraw = () => {};
    let pg = null; pg = pager({
      n, all: total, count: () => link.size, done: i => pages[i].P.every(p => link.has(p.k)),
      draw: (i, body) => {
        const { left, right: R } = pages[i], svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'lines');
        const box = el('div', { class: 'mcol' }, el('div', { class: 'col' }), el('div', { class: 'col' }), svg), Ld = new Map(), Rd = new Map();
        let pick = null;
        redraw = () => {
          if (!box.isConnected) return;
          const B = box.getBoundingClientRect(); svg.innerHTML = '';
          [...Ld.values(), ...Rd.values()].forEach(d => { d.classList.remove('lk'); d.style.borderColor = ''; });
          left.forEach((p, j) => {
            const x = link.get(p.k); if (!x) return;
            const a = Ld.get(p.k), b = Rd.get(x.k), r1 = a.getBoundingClientRect(), r2 = b.getBoundingClientRect(), c = COL[j % COL.length];
            const ln = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            Object.entries({ x1: r1.right - B.left, y1: r1.top + r1.height / 2 - B.top, x2: r2.left - B.left, y2: r2.top + r2.height / 2 - B.top, stroke: c, 'stroke-width': 6, 'stroke-linecap': 'round' }).forEach(([k, v]) => ln.setAttribute(k, v));
            svg.append(ln); [a, b].forEach(d => { d.classList.add('lk'); d.style.borderColor = c; });
          });
        };
        left.forEach(p => {
          const d = el('div', { class: 'mi', role: 'button' }, spk(p.audio, true), p.limg ? el('img', { src: I(p.limg), alt: '' }) : null, el('span', { class: 'tx' }, p.text || ''));
          d.addEventListener('click', () => { Ld.forEach(x => x.classList.remove('sel')); d.classList.add('sel'); pick = p; say(p.audio); });
          Ld.set(p.k, d); box.children[0].append(d);
        });
        R.forEach(p => {
          const d = el('div', { class: 'mi', role: 'button', style: 'justify-content:center' }, p.img ? el('img', { src: I(p.img), alt: '' }) : null, p.rtext ? el('span', { class: 'tx', style: p.img ? '' : (p.rtext.length < 13 ? 'font-size:clamp(18px,3vw,26px);text-align:center' : 'font-size:clamp(15px,2.2vw,20px)') + ';line-height:1.3' }, p.rtext) : null);
          d.addEventListener('click', () => {
            if (!pick) return;
            link.forEach((x, k) => { if (x.k === p.k) link.delete(k); });   /* mỗi hình chỉ nối với 1 câu */
            link.set(pick.k, p); if (p.raudio && p.raudio !== p.audio) say(p.raudio); Ld.get(pick.k).classList.remove('sel'); pick = null; redraw(); pg.upd();
          });
          Rd.set(p.k, d); box.children[1].append(d);
        });
        body.append(box); redraw(); box.querySelectorAll('img').forEach(m => m.addEventListener('load', () => redraw()));
      },
      grade: () => ALL.forEach(p => { const ok = right(p), x = link.get(p.k); if (ok) score++; log(p.img, p.text || p.rtext, ok, { pick: x.rtext, pickImg: ok || x.rtext ? '' : x.img, ans: p.rtext }); }),
    });
    addEventListener('resize', () => redraw());
  }

  /* ---------- 2/4. QUIZ: nghe (và nhìn) → chọn hình ---------- */
  function quiz() {
    const Q = C.questions, pick = Q.map(() => -1); total = Q.length;
    let pg = null; pg = pager({
      n: Q.length, all: Q.length, count: () => pick.filter(x => x >= 0).length, done: i => pick[i] >= 0,
      draw: (i, body) => {
        const q = Q[i], qb = spk(q.audio);
        if (C.passage) body.append(el('div', { class: 'tp-doc' }, ...C.passage.map(x => el('p', {}, x))));
        body.append(el('div', { class: 'nav', style: 'margin:0 0 12px' }, qb, q.text ? el('span', { style: 'color:var(--navy);white-space:pre-line;' + (q.text.length > 90 ? 'font-size:clamp(17px,2.4vw,21px);text-align:left;max-width:860px;line-height:1.45' : 'font-size:clamp(22px,3.6vw,32px)') }, q.text) : null));
        if (q.img) body.append(el('img', { class: 'big', src: I(q.img), style: 'height:min(30vh,240px);margin-bottom:12px' }));
        const longOpt = q.options.some(o => !o.img && (o.text || '').length > (C.topic && innerWidth < 640 ? 7 : 18)), loa = q.options.some(o => !o.img && o.audio);
        const g = el('div', { class: 'grid' + (loa ? ' mot' : ''), style: `--c:${longOpt ? 1 : q.options.length === 4 && q.options.some(o => (o.text || '').length > 9) ? 2 : q.options.length}` });
        q.options.forEach((o, k) => {
          const t = el('div', { class: 'tile' + (pick[i] === k ? ' sel' : ''), role: 'button', style: o.img ? '' : 'aspect-ratio:auto;min-height:' + (longOpt ? '58px' : '110px') }, o.img ? el('img', { src: I(o.img), alt: '' }) : el('div', { class: 'word', style: longOpt ? 'font-size:clamp(17px,2.6vw,24px);padding:6px 10px' : 'font-size:clamp(24px,4vw,40px)' }, o.text));
          if (o.audio) t.append(el('span', { class: 'tsp' }, spk(o.audio, true)));
          t.addEventListener('click', () => { pick[i] = k; [...g.children].forEach((x, j) => x.classList.toggle('sel', j === k)); pg.upd(); });
          g.append(t);
        });
        body.append(g); say(q.audio, qb);
      },
      grade: () => Q.forEach((q, i) => { const ok = pick[i] === q.answer, o = q.options[q.answer], x = q.options[pick[i]]; if (ok) score++; log(o.img || q.img, q.text || o.text || heardOf(q), ok, { pick: x.text, pickImg: ok || x.text ? '' : x.img, ans: o.text }); }),
    });
  }

  /* ---------- 3. YES / NO ---------- */
  function yesno() {
    const Q = C.questions, pick = Q.map(() => null), T = v => v ? '✔ Yes' : '✘ No'; total = Q.length;
    let pg = null; pg = pager({
      n: Q.length, all: Q.length, count: () => pick.filter(x => x !== null).length, done: i => pick[i] !== null,
      draw: (i, body) => {
        const q = Q[i], qb = spk(q.audio);
        const btn = (v, cl, t, lab) => el('button', { class: cl + (pick[i] === v ? ' sel' : ''), type: 'button', 'aria-label': lab, on: { click: e => { pick[i] = v; [...yn.children].forEach(b => b.classList.toggle('sel', b === e.currentTarget)); yn.classList.add('has'); pg.upd(); say(v ? 'f-yes' : 'f-no'); } } }, t);
        const yn = el('div', { class: 'yn' + (pick[i] !== null ? ' has' : '') }); yn.append(btn(true, 'y', '✔', 'Yes'), btn(false, 'n', '✘', 'No'));
        body.append(el('img', { class: 'big', src: I(q.img), style: 'height:min(34vh,300px)' }),
          el('div', { class: 'nav' }, qb, q.text ? el('span', { style: 'font-size:clamp(22px,3.6vw,32px);color:var(--navy)' }, q.text) : null), yn);
        say(q.audio, qb);
      },
      grade: () => Q.forEach((q, i) => { const ok = pick[i] === !!q.yes; if (ok) score++; log(q.img, q.text || heardOf(q), ok, { pick: T(pick[i]), ans: T(q.yes) }); }),
    });
  }

  /* ---------- PAIRS (lật thẻ tìm cặp giống nhau) ---------- */
  function pairs() {
    const L = C.cards; total = L.length;
    const deck = shuffle([...L, ...L].map((c, k) => ({ ...c, k })));
    const g = el('div', { class: 'grid pg', style: `--c:${deck.length > 8 ? 6 : 4}` });
    let open = [], busy = false, got = 0, flips = 0;
    let pg = null; pg = pager({ n: 1, all: total, count: () => got, done: () => got === total, scored: false, draw: (i, body) => body.append(g),
      grade: () => { score = total; }, todo: k => `Con tìm thêm ${k} cặp nữa nhé!` });
    deck.forEach(c => {
      const f = el('div', { class: 'flip' }, el('div', { class: 'bk' }, '⭐'), el('div', { class: 'fr' }, el('img', { src: I(c.img), alt: '' })));
      const w = el('div', { class: 'card3d', role: 'button' }, f);
      w.addEventListener('click', async () => {
        if (busy || f.classList.contains('on')) return;
        f.classList.add('on'); say(c.audio); open.push({ c, f }); flips++;
        if (open.length === 2) {
          busy = true; await wait(900);
          const [a, b] = open;
          if (a.c.img === b.c.img) { a.f.classList.add('ok'); b.f.classList.add('ok'); got++; pg.upd(); await say('f-yes'); }
          else { a.f.classList.remove('on'); b.f.classList.remove('on'); }
          open = []; busy = false;
        }
      });
      g.append(w);
    });
  }

  /* ---------- 5. SPELLING (nghe từ + đánh vần, chạm chữ cái theo thứ tự) ---------- */
  function spell() {
    const Q = C.words.map(q => ({ ...q, W: q.word.toUpperCase().replace(/[^A-Z]/g, '') })); total = Q.length;
    const S = Q.map(q => ({ bank: shuffle([...q.W]), put: q.W.split('').map(() => -1) }));   /* put[ô] = chữ cái thứ mấy trong bank */
    const full = i => S[i].put.every(x => x >= 0), word = i => S[i].put.map(x => S[i].bank[x] || '').join('');
    let pg = null; pg = pager({
      n: Q.length, all: Q.length, count: () => Q.filter((_, i) => full(i)).length, done: full,
      draw: (i, body) => {
        const q = Q[i], st = S[i], sb = spk(q.spell);
        const slots = el('div', { class: 'slots' }, st.put.map((_, k) => el('div', { class: 'slot', role: 'button', on: { click: () => { st.put[k] = -1; paint(); } } })));
        const lets = el('div', { class: 'letters' }, st.bank.map((ch, k) => el('button', { class: 'lt', type: 'button', on: { click: () => { const p = st.put.indexOf(-1); if (p < 0) return; st.put[p] = k; say('l-' + ch.toLowerCase()); paint(); } } }, ch)));
        const paint = () => { st.put.forEach((x, k) => { const b = slots.children[k]; b.textContent = x < 0 ? q.W[k] : st.bank[x]; b.classList.toggle('f', x >= 0); }); st.bank.forEach((_, k) => lets.children[k].classList.toggle('used', st.put.includes(k))); if (pg) pg.upd(); };
        body.append(el('img', { class: 'big', src: I(q.img), style: 'height:min(28vh,230px)' }), el('div', { class: 'nav', style: 'margin-top:4px' }, sb), slots, lets, undoTip());
        paint(); say(q.spell, sb);
      },
      grade: () => Q.forEach((q, i) => { const ok = word(i) === q.W; if (ok) score++; log(q.img, q.W, ok, { pick: word(i), ans: q.W }); }),
    });
  }
  const undoTip = () => el('div', { class: 'vi undo' }, 'Chọn nhầm? Chạm vào ô đã điền để lấy ra.');

  /* ---------- ORDER (xếp tranh theo thứ tự) ---------- */
  function order() {
    seqs([C.cards.map(c => ({ ...c, text: c.word }))], false, C.orderHint);
  }
  /* chạm tranh theo thứ tự, chạm ô đã xếp để lấy ra; dùng cho ORDER (1 lượt) và HEAR (nhiều lượt, đọc cả dãy) */
  function seqs(R, listen, hint) {
    total = R.reduce((a, r) => a + r.length, 0);
    const S = R.map(L => { let mix = shuffle(L); for (let r = 0; r < 9 && L.length > 1 && mix.every((c, j) => c === L[j]); r++) mix = shuffle(L); return { mix, put: L.map(() => null) }; });
    let pg = null; pg = pager({
      n: R.length, all: total, count: () => S.reduce((a, s) => a + s.put.filter(Boolean).length, 0), done: i => S[i].put.every(Boolean),
      draw: (i, body) => {
        const L = R[i], st = S[i]; let run = 0;
        const row = el('div', { class: 'hr-row' }, L.map((c, k) => el('div', { class: 'hr-s', role: 'button', on: { click: () => { st.put[k] = null; paint(); } } })));
        const g = el('div', { class: 'grid', style: `--c:${Math.min(L.length, 4)}` }, st.mix.map(c => el('div', { class: 'tile', role: 'button', on: { click: () => { const p = st.put.indexOf(null); if (p < 0 || st.put.includes(c)) return; run++; st.put[p] = c; paint(); say(c.audio); } } },
          el('img', { src: I(c.img), alt: '' }), listen ? null : el('span', { class: 'tsp' }, spk(c.audio, true)))));
        const paint = () => {
          st.put.forEach((c, k) => { const s = row.children[k]; s.replaceChildren(c ? el('img', { src: I(c.img), alt: '' }) : String(k + 1)); s.classList.toggle('f', !!c); });
          st.mix.forEach((c, k) => g.children[k].classList.toggle('done', st.put.includes(c))); if (pg) pg.upd();
        };
        let sb = null;
        const playAll = async () => { const me = ++run; for (const [k, c] of L.entries()) { if (me !== run || !sb.isConnected) return; row.children[k].classList.add('on'); await say(c.audio, sb); row.children[k].classList.remove('on'); if (me !== run || !sb.isConnected) return; await wait(350); } };
        if (listen) sb = el('button', { class: 'spk', type: 'button', 'aria-label': 'Listen again', on: { click: playAll } }, '🔊');
        body.append(hint ? el('div', { class: 'vi', style: 'margin-bottom:8px' }, hint) : '', el('div', { class: 'nav', style: 'margin:0 0 12px' }, sb || '', row), g, undoTip());
        paint(); if (listen) playAll();
      },
      grade: () => R.forEach((L, i) => L.forEach((c, k) => { const x = S[i].put[k], ok = x === c || x.img === c.img; if (ok) score++; log(c.img, c.text || '', ok, { pickImg: ok ? '' : x.img }); })),
    });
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
        ev('final', score); topicDone();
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
    const L = C.lines; total = L.length; let press = () => {};
    const cap = /\/(movers|flyers)-/.test(location.pathname) ? 8 : 5;
    if (L.some(l => !l.img)) VN = await loadJ('assets/vi/map.json', VN);
    const S = L.map(l => {
      const word = l.text.split('/')[0].trim(), spelling = word.split(/\s+/).length <= 2;
      /* parts: mỗi phần là chữ cho sẵn (give) hoặc ô trống cần điền */
      let parts;
      if (spelling) {
        const ch = [...word.replace(/[.!?]+$/, '')], can = ch.map((c, k) => k).filter(k => /[a-z]/i.test(ch[k]));
        const inner = can.length > 2 ? can.filter(k => k > 0) : can, n = Math.min(cap, inner.length, Math.max(2, Math.ceil(can.length * .6)));
        const hide = new Set(shuffle(inner).slice(0, n));
        parts = ch.map((c, k) => ({ t: c, give: !hide.has(k) }));
      } else parts = pieces(l.text).map(t => ({ t, give: false }));
      const need = parts.filter(p => !p.give);
      let mix = shuffle(need); for (let r = 0; r < 9 && need.length > 1 && mix.every((p, j) => p.t === need[j].t); r++) mix = shuffle(need);
      return { spelling, parts, need, bank: mix.map(p => p.t), put: need.map(() => -1) };
    });
    const full = i => S[i].put.every(x => x >= 0);
    const made = s => { let k = 0; return s.parts.map(p => p.give ? p.t : s.bank[s.put[k++]]).join(s.spelling ? '' : ' '); };
    let pg = null; pg = pager({
      n: L.length, all: L.length, count: () => L.filter((_, i) => full(i)).length, done: full,
      draw: (i, body) => {
        const l = L[i], s = S[i], sb = spk(l.audio), k = keyOf(l.text), vi = l.img ? '' : (VN.fix[k] || VN.words[k] || '');
        if (l.img) body.append(el('img', { class: 'big', src: I(l.img), alt: '', style: 'height:min(28vh,230px)' }));
        body.append(el('div', { class: 'nav', style: 'margin-top:4px' }, sb, vi ? el('span', { class: 'bd-vi' }, vi) : null));
        const gaps = [], row = el('div', { class: s.spelling ? 'bd-w' : 'bd-s' }, s.parts.map(p => {
          if (p.give) return el('span', { class: p.t === ' ' ? 'sp' : 'gv' }, p.t);
          const j = gaps.length, b = el('span', { class: 'gap', role: 'button', on: { click: () => { s.put[j] = -1; paint(); } } }); if (!s.spelling) b.style.minWidth = '56px'; gaps.push(b); return b;
        }));
        const add = j => { const p = s.put.indexOf(-1); if (p < 0 || s.put.includes(j)) return; s.put[p] = j; paint(); };
        const bank = el('div', { class: 'letters' }, s.bank.map((t, j) => el('button', { class: s.spelling ? 'lt' : 'wt', type: 'button', on: { click: () => add(j) } }, t)));
        const paint = () => {
          const now = s.put.indexOf(-1);
          gaps.forEach((b, j) => { const x = s.put[j]; b.textContent = x < 0 ? '\u00a0' : s.bank[x]; b.classList.toggle('f', x >= 0); b.classList.toggle('now', j === now); });
          s.bank.forEach((_, j) => bank.children[j].classList.toggle('used', s.put.includes(j))); if (pg) pg.upd();
        };
        press = key => {
          if (!s.spelling) return;
          if (key === 'Backspace') { const p = s.put.findLastIndex ? s.put.findLastIndex(x => x >= 0) : s.put.map(x => x >= 0).lastIndexOf(true); if (p >= 0) { s.put[p] = -1; paint(); } return; }
          const j = s.bank.findIndex((t, x) => !s.put.includes(x) && t.toLowerCase() === key.toLowerCase()); if (j >= 0) add(j);
        };
        body.append(row, bank, undoTip()); paint(); say(l.audio, sb);
      },
      grade: () => L.forEach((l, i) => { const s = S[i], ok = s.need.every((p, j) => p.t.toLowerCase() === s.bank[s.put[j]].toLowerCase()); if (ok) score++; log(l.img, l.text, ok, { pick: made(s), ans: l.text }); }),
    });
    addEventListener('keydown', e => { if (/^([a-z]|Backspace)$/i.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && !document.querySelector('.cel') && stage.querySelector('.sbar')) press(e.key); });
  }

  /* ---------- HEAR (thay Speakable cũ cho bé chưa biết đọc): nghe vài câu, chạm tranh theo thứ tự nghe được ---------- */
  function hear() { seqs(C.rounds, true); }

  /* dạng bài theo topic: superkids/assets/sk-topic.js (chỉ trang nào cần mới nạp) */
  const X = window.SKX ? window.SKX({ C, el, say, spk, I, pager, log, hit: () => { score++; }, setTotal: n => { total = n; } }) : {};
  const T = { flash, match, quiz, yesno, pairs, spell, order, speak, gram, build, hear, ...X };
  if (C.type === 'gram' && duong) start(gram);
  else if (C.type === 'gram') {
    gram();
    let played = false; const go = () => { if (played) return; played = true; say(C.ins.audio); };
    player.src = A(C.ins.audio); player.play().then(() => { played = true; player.onended = null; }).catch(() => {
      ['pointerdown', 'keydown'].forEach(ev => document.addEventListener(ev, function f(e) { document.removeEventListener(ev, f, true); if (!e.target.closest || !e.target.closest('.spk')) go(); else played = true; }, true));
    });
  } else start(T[C.type]);
})();
