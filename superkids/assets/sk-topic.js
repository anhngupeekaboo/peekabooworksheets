/* Dạng bài theo topic cho Kids, Pre và Starters (cambridge/kids, cambridge/pre-starters).
   Nạp TRƯỚC sk.js; sk.js gọi window.SKX(...) để thêm các dạng này vào khung bài chung (Submit, chấm điểm, Boo).
   colour (K1, S5): chọn hũ màu rồi chạm hình để tô    find (K5): nghe, chạm đồ vật trong tranh lớn
   first (S1): nghe từ, chọn chữ cái đầu tiên */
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
  return { colour, find, first };
};
