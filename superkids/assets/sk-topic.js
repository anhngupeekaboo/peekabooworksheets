/* Dạng bài riêng của khu TOPICS (cambridge/topics).
   Nạp TRƯỚC sk.js; sk.js gọi window.SKX(...) để thêm các dạng này vào khung bài chung (Submit, chấm điểm, Boo).
   colour: chọn hũ màu rồi chạm hình để tô    find: nghe, chạm đồ vật trong tranh lớn
   first: nghe từ, chọn chữ cái đầu tiên      sort: đưa từng hình về đúng nhóm
   Cuối file: window.SKDUONG, giao diện "Đường đi của Boo" (màn mở đầu và con đường báo tiến độ). */
window.SKX = function ({ C, el, say, spk, I, pager, log, hit, setTotal }) {
  const COLS = { red: '#ef3e3e', blue: '#2f7df6', yellow: '#ffd21f', green: '#27b355', pink: '#ff86b8', orange: '#ff8f1f', purple: '#9a55e0', black: '#2b2b33', brown: '#99602f', grey: '#a3a8b3', white: '#ffffff' };
  const head = (q, id = q.audio) => { const b = spk(id); return [b, el('div', { class: 'nav tp-q' }, b, q.text ? el('span', {}, q.text) : null)]; };

  /* questions: [{audio, text?, items:[tên hình], target, answer, pal:[màu]}]; hình: <tên>-none.svg và <tên>-<màu>.svg */
  function colour() {
    const Q = C.questions, pick = Q.map(() => null), pot = Q.map(() => null); setTotal(Q.length);
    const name = (s, c) => `${s}-${c || 'none'}.svg`;
    const pg = pager({
      n: Q.length, all: Q.length, count: () => pick.filter(Boolean).length, done: i => !!pick[i],
      draw: (i, body) => {
        const q = Q[i], [b, h] = head(q);
        const items = el('div', { class: 'tp-items' }), pal = el('div', { class: 'tp-pal' });
        const paint = () => {
          [...items.children].forEach((x, k) => { const on = pick[i] && pick[i].k === k; x.firstChild.src = I(name(q.items[k], on ? pick[i].c : '')); });
          [...pal.children].forEach((x, k) => x.classList.toggle('sel', pot[i] === q.pal[k]));
          items.classList.toggle('ready', !!pot[i] && !pick[i]);
        };
        q.items.forEach((s, k) => items.append(el('button', { class: 'tp-item', type: 'button', 'aria-label': s, on: { click: e => {
          if (!pot[i]) { pal.classList.remove('nudge'); void pal.offsetWidth; pal.classList.add('nudge'); return; }
          pick[i] = { k, c: pot[i] }; paint(); const m = e.currentTarget; m.classList.remove('pop'); void m.offsetWidth; m.classList.add('pop'); pg.upd();
        } } }, el('img', { src: I(name(s)), alt: '' }))));
        q.pal.forEach(c => pal.append(el('button', { class: 'tp-pot', type: 'button', 'aria-label': c, style: '--pc:' + COLS[c], on: { click: () => { pot[i] = c; if (pick[i]) pick[i].c = c; paint(); say('w-' + c); } } }, C.potText ? el('span', {}, c) : null)));
        body.append(h, items, pal); paint(); say(q.audio, b);
      },
      grade: () => Q.forEach((q, i) => { const p = pick[i], ok = p.k === q.target && p.c === q.answer; if (ok) hit(); log(name(q.items[q.target], q.answer), q.log || q.text, ok, { pick: p.c, pickImg: ok ? '' : name(q.items[p.k], p.c), ans: q.answer }); }),
    });
  }

  /* scene: ảnh nền 4:3; objects: [{id, img, x, y, w}] theo % của tranh; questions: [{audio, target:id, log}] */
  function find() {
    const Q = C.questions, O = C.objects, pick = Q.map(() => null), by = id => O.find(o => o.id === id); setTotal(Q.length);
    const pg = pager({
      n: Q.length, all: Q.length, count: () => pick.filter(Boolean).length, done: i => !!pick[i],
      draw: (i, body) => {
        const q = Q[i], [b, h] = head(q), sc = el('div', { class: 'tp-scene', style: `background-image:url("${I(C.scene)}")` });
        O.forEach(o => { const x = el('button', { class: 'tp-ob' + (pick[i] === o.id ? ' sel' : ''), type: 'button', 'aria-label': o.id, style: `left:${o.x}%;top:${o.y}%;width:${o.w}%`, on: { click: () => {
          pick[i] = o.id; [...sc.children].forEach(y => y.classList.toggle('sel', y === x)); say('w-' + o.id.replace(/ /g, '-')); pg.upd();
        } } }, el('img', { src: I(o.img), alt: '' })); sc.append(x); });
        body.append(h, sc); say(q.audio, b);
      },
      grade: () => Q.forEach((q, i) => { const ok = pick[i] === q.target; if (ok) hit(); log(by(q.target).img, q.log || q.target, ok, { pick: pick[i], pickImg: ok ? '' : by(pick[i]).img, ans: q.target }); }),
    });
  }

  /* questions: [{img, word, audio, opts:[chữ cái]}] */
  function first() {
    const Q = C.questions, pick = Q.map(() => null); setTotal(Q.length);
    const pg = pager({
      n: Q.length, all: Q.length, count: () => pick.filter(Boolean).length, done: i => !!pick[i],
      draw: (i, body) => {
        const q = Q[i], [b, h] = head(q), gap = el('b', { class: 'tp-gap' });
        const opts = el('div', { class: 'letters' }, q.opts.map(c => el('button', { class: 'lt tp-l', type: 'button', on: { click: () => { pick[i] = c; paint(); say('l-' + c); pg.upd(); } } }, c)));
        const paint = () => { gap.textContent = pick[i] || '?'; gap.classList.toggle('f', !!pick[i]); [...opts.children].forEach((x, k) => x.classList.toggle('sel', pick[i] === q.opts[k])); };
        body.append(h, el('div', { class: 'tp-first' }, el('img', { src: I(q.img), alt: '' }), el('div', { class: 'tp-word' }, gap, q.word.slice(1))), opts);
        paint(); say(q.audio, b);
      },
      grade: () => Q.forEach((q, i) => { const ok = pick[i] === q.word[0]; if (ok) hit(); log(q.img, q.word, ok, { pick: pick[i] + q.word.slice(1), ans: q.word }); }),
    });
  }

  /* bins: [{img, audio, text}] (2 hoặc 3 nhóm); items: [{audio, img, bin, text}] */
  function sort() {
    const Q = C.items, pick = Q.map(() => -1); let cur = null; setTotal(Q.length);
    let pg = null; pg = pager({
      n: 1, all: Q.length, count: () => pick.filter(x => x >= 0).length, done: () => pick.every(x => x >= 0), todo: k => `Con đưa thêm ${k} hình về nhóm nữa nhé!`,
      draw: (i, body) => {
        const tray = el('div', { class: 'tp-tray' }), row = el('div', { class: 'tp-bins', style: `--c:${C.bins.length}` });
        const pic = k => { const x = el('button', { class: 'tp-it' + (cur === k ? ' sel' : ''), type: 'button', 'aria-label': Q[k].text, on: { click: e => { e.stopPropagation(); cur = cur === k ? null : k; paint(); say(Q[k].audio); } } }, el('img', { src: I(Q[k].img), alt: '' })); return x; };
        const boxes = C.bins.map((b, j) => el('div', { class: 'tp-bin', role: 'button', tabindex: 0, 'aria-label': b.text, on: { click: () => { if (cur === null) { say(b.audio); return; } pick[cur] = j; cur = null; paint(); pg.upd(); } } }, el('img', { class: 'tp-bi', src: I(b.img), alt: '' }), el('div', { class: 'tp-in' })));
        const paint = () => {
          tray.replaceChildren(...Q.map((_, k) => k).filter(k => pick[k] < 0).map(pic));
          boxes.forEach((x, j) => { x.lastChild.replaceChildren(...Q.map((_, k) => k).filter(k => pick[k] === j).map(pic)); x.classList.toggle('ready', cur !== null); });
        };
        row.append(...boxes); body.append(tray, row); paint();
      },
      grade: () => Q.forEach((q, k) => { const ok = pick[k] === q.bin; if (ok) hit(); log(q.img, q.text, ok, { pick: C.bins[pick[k]].text, ans: C.bins[q.bin].text }); }),
    });
  }
  return { colour, find, first, sort };
};

/* Đường đi của Boo: màn mở đầu có bảng tên bài, lúc làm bài mỗi câu xong Boo bước tới một chấm, cuối đường là món ăn của ô số đó. */
window.SKDUONG = function ({ C, el }) {
  const B = document.body, BOO = C.root + '../theme/boo/', H = 150;
  B.classList.add('tp-nen', 'tp-bai');
  const [, ten, so] = /^(.*) · (\d+)$/.exec(C.title) || [0, C.title, ''], muc = (C.crumb[0] || [''])[0], ve = (C.crumb[C.crumb.length - 1] || [0, '../'])[1];
  /* toạ độ con đường: x 0..1 → y (px); dùng chung cho nét vẽ, chấm và Boo */
  const Y = x => 112 + 9 * Math.sin(x * 13), dau = innerWidth < 640 ? .22 : .09, X = k => dau + (.84 - dau) * k;
  let d = ''; for (let k = -2; k <= 102; k += 2) d += (d ? 'L' : 'M') + k * 10 + ' ' + Y(k / 100).toFixed(1);
  const xa = el('a', { class: 'tpd-x', href: ve, 'aria-label': 'Quay lại', html: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16"/></svg>', on: { click: e => {
    const b = document.querySelector('.pk-bk'); if (b && !b.hidden) { e.preventDefault(); b.click(); }   /* cùng cách lùi với nút ← chung của web (assign/back.js) */
  } } });
  const boo = el('img', { class: 'tpd-boo', src: BOO + 'day.png', alt: '' }), mon = el('span', { class: 'tpd-mon', 'aria-hidden': 'true' });
  const top = el('div', { class: 'tpd', style: `height:${H}px` },
    el('div', { class: 'tpd-canh', 'aria-hidden': 'true', html: `<i class="tpd-tr"></i><i class="tpd-may"></i><svg viewBox="0 0 1000 ${H}" preserveAspectRatio="none"><path d="M0 84Q170 34 420 72T1000 52V${H}H0Z" fill="#8fd08a"/><path d="M0 104Q300 60 620 92T1000 84V${H}H0Z" fill="#a5dc9a"/><path d="${d}" fill="none" stroke="#e2b978" stroke-width="40" vector-effect="non-scaling-stroke"/><path d="${d}" fill="none" stroke="#f6dca4" stroke-width="32" vector-effect="non-scaling-stroke"/></svg><svg class="tpd-doi" viewBox="0 0 1000 500" preserveAspectRatio="none"><path d="M0 60Q270-20 560 50T1000 20V500H0Z" fill="#8fd08a"/><path d="M0 150Q370 60 1000 130V500H0Z" fill="#a5dc9a"/></svg><svg class="tpd-lon" viewBox="0 0 403 500" preserveAspectRatio="none"><path d="M205 70C330 118 330 168 210 205S60 300 200 360 330 460 300 540" fill="none" stroke="#f0cf8d" stroke-width="62" stroke-linecap="round"/><path d="M205 70C330 118 330 168 210 205S60 300 200 360 330 460 300 540" fill="none" stroke="#fff3cf" stroke-width="4" stroke-dasharray="14 16" stroke-linecap="round"/><g fill="#4fa85a"><circle cx="40" cy="152" r="28"/><circle cx="68" cy="166" r="21"/><circle cx="366" cy="250" r="26"/><circle cx="342" cy="264" r="18"/></g></svg>` }),
    xa, mon, boo);
  B.prepend(top);
  const dat = (e, x) => { e.style.left = x * 100 + '%'; e.style.top = Y(x) + 'px'; };
  dat(mon, .925);
  /* món ăn trùng với món trên ô số (cambridge/topics/topics.js) */
  const veMon = () => mon.replaceChildren(window.PKMon.hinh(window.PKMon.chon(location.pathname.replace(/index\.html$/, ''), 10)));
  if (!window.PKMon) document.head.append(el('script', { src: C.root + '../assign/mon-boo.js' }));
  let t = 0; const ch = setInterval(() => { if (window.PKMON100 || ++t > 40) { clearInterval(ch); if (window.PKMon) veMon(); } }, 100);   /* PKMON100: đủ bộ món ăn đã nạp */
  let N = 0, dots = [];
  const di = (i, n) => {
    if (n > 1 && n !== N) { N = n; dots.forEach(x => x.remove()); dots = Array.from({ length: n }, (_, k) => { const x = el('i', { class: 'tpd-c' }); dat(x, X(k / (n - 1))); boo.before(x); return x; }); }
    const c = n > 1 ? i : i ? N : 0; dots.forEach((x, k) => x.classList.toggle('ok', k < c));
    const x = c >= N && N ? (innerWidth < 640 ? .76 : .87) : N ? X(c / (N - 1)) : X(0); if (boo.style.left && boo.dataset.c !== String(c)) { boo.classList.remove('nhay'); void boo.offsetWidth; boo.classList.add('nhay'); }
    boo.dataset.c = c; dat(boo, x);
  };
  di(0, C.type === 'gram' ? C.questions.length : 0);
  const nut = document.querySelector('.ins'), cho = nut.nextSibling, cha = nut.parentNode;
  function moDau({ stage, noi, vao }) {
    B.classList.add('tpd-mo'); let vaoRoi = 0, bam = 0;
    const lam = () => { if (vaoRoi++) return; cha.insertBefore(nut, cho); B.classList.remove('tpd-mo'); stage.innerHTML = ''; scrollTo(0, 0); vao(); };
    const go = el('button', { class: 'btn tpd-go', type: 'button', on: { click: () => { if (bam++) return lam(); go.classList.add('doi'); noi().then(lam); } } }, 'Go with Boo');   /* bấm lần nữa để bỏ qua phần đọc hướng dẫn */
    stage.append(el('div', { class: 'start tpd-s' },
      el('div', { class: 'tpd-bien' }, el('p', {}, muc + (so ? ' · Số ' + so : '')), el('h1', {}, ten)),
      el('img', { class: 'tpd-to', src: BOO + 'road.png', alt: 'Boo' }), nut, go));
  }
  return { di, moDau, xong: full => { boo.src = BOO + (full ? 'cheer.png' : 'fighting.png'); } };
};
