// Vẽ phiếu A4 (2 trang/học sinh) lên canvas — xem trước và xuất PDF dùng chung một bản vẽ
export const W = 794, H = 1123; // A4 ở 96 dpi (đơn vị logic)

export const THEMES = {
  vang: { name: 'Vàng kem Peekaboo', deco: 'cau', bg: '#FFFCF1', paper: '#FFFFFF', head: '#FFE17A', th: '#FFF0B8', logo: '#FFCB3D', headDeep: '#33479C', headInk: '#22264A', headMute: '#5A4A12', pink: '#F2CF5B', deep: '#33479C', ink: '#22264A', mute: '#6B6A80', cream: '#FFF3C4', chip: '#FFFAE6', line: '#F1E3B0', ok: '#2F8F5B', icon: 'star',
    accents: ['#F5931E', '#FFFFFF', '#5BB0E8', '#3FA37C', '#33479C', '#F5931E'], sec: ['#33479C', '#E07B0C', '#2F8F5B', '#2A83BD'] },
  pastel: { name: 'Pastel', bg: '#FFF8F1', paper: '#FFFFFF', head: '#FDE4EC', pink: '#F5BACB', deep: '#D24F7C', ink: '#4A3342', mute: '#9A7F8E', cream: '#FFF1D9', chip: '#FFF0F4', line: '#F6D7E1', ok: '#47A77A',
    accents: ['#F48FB1', '#F9B47D', '#F3CF55', '#8FD3B0', '#86BDEB', '#B59BE6'], sec: ['#F48FB1', '#F9B47D', '#8FD3B0', '#B59BE6'] },
  kawaii: { name: 'Kawaii', bg: '#F4FBF8', paper: '#FFFFFF', head: '#DDF4EA', pink: '#F7C1D2', deep: '#E0679A', ink: '#3E4A45', mute: '#7F948B', cream: '#FFF3DC', chip: '#EEF9F4', line: '#D6EFE5', ok: '#3FA37C',
    accents: ['#F7A6C3', '#8EDBC0', '#FFD978', '#9CCBF2', '#F7A6C3', '#8EDBC0'], sec: ['#E0679A', '#3FB394', '#E8A93A', '#5C9FE0'] },
  rainbow: { name: 'Rainbow', bg: '#FFFDF6', paper: '#FFFFFF', head: '#FFF1E2', pink: '#FFC6A8', deep: '#E2577F', ink: '#43384A', mute: '#8F8296', cream: '#FFF4CF', chip: '#FFF7EC', line: '#F3E1CF', ok: '#3E9E6E',
    accents: ['#F27A8E', '#F7A35C', '#F6D24C', '#6CCB8E', '#5BB0E8', '#9A82E3'], sec: ['#F27A8E', '#F7A35C', '#5BB0E8', '#9A82E3'] },
};

const HEADF = '"Baloo 2","RCHead","Montserrat",sans-serif';
const BODYF = '"Nunito","RCBody","Fira Sans",sans-serif';
const font = (ctx, size, weight = 400, fam = BODYF, italic = false) => { ctx.font = `${italic ? 'italic ' : ''}${weight} ${size}px ${fam}`; };

/* ---------------- Hình trang trí ---------------- */
function rrect(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
function star(ctx, cx, cy, r, color, rot = 0) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot); ctx.beginPath();
  for (let i = 0; i < 10; i++) { const a = (Math.PI / 5) * i - Math.PI / 2; const rr = i % 2 ? r * 0.48 : r; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  ctx.closePath(); ctx.fillStyle = color; ctx.lineJoin = 'round'; ctx.strokeStyle = color; ctx.lineWidth = r * 0.25; ctx.fill(); ctx.stroke(); ctx.restore();
}
function sparkle(ctx, cx, cy, r, color) {
  ctx.save(); ctx.fillStyle = color; ctx.beginPath();
  ctx.moveTo(cx, cy - r); ctx.quadraticCurveTo(cx, cy, cx + r, cy); ctx.quadraticCurveTo(cx, cy, cx, cy + r); ctx.quadraticCurveTo(cx, cy, cx - r, cy); ctx.quadraticCurveTo(cx, cy, cx, cy - r);
  ctx.fill(); ctx.restore();
}
function rainbow(ctx, cx, cy, r, colors, band = 9) {
  ctx.save(); ctx.lineCap = 'round';
  colors.forEach((c, i) => { ctx.beginPath(); ctx.strokeStyle = c; ctx.lineWidth = band; ctx.arc(cx, cy, r - i * band, Math.PI, 0); ctx.stroke(); });
  const cloud = (x, y, s) => { ctx.fillStyle = '#FFFFFF'; [[0, 0, 1], [0.9, -0.35, 1.15], [1.9, 0, 0.95]].forEach(([dx, dy, k]) => { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, s * k, 0, Math.PI * 2); ctx.fill(); }); };
  cloud(cx - r - 4, cy + 2, 11); cloud(cx + r - 36, cy + 2, 11);
  ctx.restore();
}
function book(ctx, x, y, s, color) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s / 24, s / 24); ctx.fillStyle = color; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(12, 6); ctx.quadraticCurveTo(7, 3, 2, 4.5); ctx.lineTo(2, 19); ctx.quadraticCurveTo(7, 17.5, 12, 20); ctx.quadraticCurveTo(17, 17.5, 22, 19); ctx.lineTo(22, 4.5); ctx.quadraticCurveTo(17, 3, 12, 6); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(12, 6.5); ctx.lineTo(12, 19); ctx.stroke(); ctx.restore();
}
function iconCircle(ctx, x, y, r, color, kind) {
  ctx.save(); ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#fff'; ctx.fillStyle = '#fff'; ctx.lineWidth = r * 0.16; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const s = r / 12;
  if (kind === 'book') { book(ctx, x - 9 * s, y - 9 * s, 18 * s, '#ffffff'); }
  else if (kind === 'star') { star(ctx, x, y, 7 * s, '#ffffff'); }
  else if (kind === 'chat') { rrect(ctx, x - 7 * s, y - 6 * s, 14 * s, 10 * s, 3 * s); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 3 * s, y + 3 * s); ctx.lineTo(x - 5 * s, y + 7 * s); ctx.lineTo(x + 1 * s, y + 3 * s); ctx.fill(); }
  else if (kind === 'mic') { rrect(ctx, x - 3 * s, y - 7 * s, 6 * s, 10 * s, 3 * s); ctx.fill(); ctx.beginPath(); ctx.arc(x, y, 5.5 * s, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x, y + 5.5 * s); ctx.lineTo(x, y + 8 * s); ctx.stroke(); }
  else if (kind === 'head') { ctx.beginPath(); ctx.arc(x, y + 1 * s, 6.5 * s, Math.PI, 0); ctx.stroke(); rrect(ctx, x - 8 * s, y + 1 * s, 4 * s, 6 * s, 1.5 * s); ctx.fill(); rrect(ctx, x + 4 * s, y + 1 * s, 4 * s, 6 * s, 1.5 * s); ctx.fill(); }
  else if (kind === 'check') { ctx.beginPath(); ctx.moveTo(x - 5 * s, y); ctx.lineTo(x - 1.5 * s, y + 4 * s); ctx.lineTo(x + 5.5 * s, y - 4 * s); ctx.stroke(); }
  else if (kind === 'heart') { ctx.beginPath(); ctx.moveTo(x, y + 6 * s); ctx.bezierCurveTo(x - 9 * s, y - 1 * s, x - 4 * s, y - 8 * s, x, y - 3 * s); ctx.bezierCurveTo(x + 4 * s, y - 8 * s, x + 9 * s, y - 1 * s, x, y + 6 * s); ctx.fill(); }
  ctx.restore();
}

/* ---------------- Bố cục chữ ---------------- */
function words(t) { return String(t).split(/(\s+)/).filter((w) => w.length); }
/** paras: [{runs:[{t,b,i}], bullet, plus, center}] → dòng đã ngắt */
function layout(ctx, paras, width, size, lh) {
  const lines = [];
  for (const p of paras) {
    const indent = p.bullet || p.plus ? size * 1.1 : 0;
    const maxW = width - indent;
    let cur = []; let curW = 0; let first = true;
    const push = () => { lines.push({ segs: cur, w: curW, indent, mark: first ? (p.bullet ? 'dot' : p.plus ? 'plus' : null) : null, center: p.center, gap: false }); cur = []; curW = 0; first = false; };
    for (const run of p.runs) {
      for (const w of words(run.t)) {
        font(ctx, size, run.b ? 700 : 400, BODYF, run.i);
        const isSpace = /^\s+$/.test(w);
        if (isSpace && !cur.length) continue;
        let ww = ctx.measureText(isSpace ? ' ' : w).width;
        if (!isSpace && curW + ww > maxW && cur.length) { while (cur.length && /^\s+$/.test(cur[cur.length - 1].t)) { curW -= cur.pop().w; } push(); }
        if (!isSpace && ww > maxW) { // từ quá dài: cắt theo ký tự
          let piece = '';
          for (const ch of w) { const tw = ctx.measureText(piece + ch).width; if (tw > maxW && piece) { cur.push({ t: piece, b: run.b, i: run.i, w: ctx.measureText(piece).width }); curW += cur[cur.length - 1].w; push(); piece = ch; } else piece += ch; }
          if (piece) { ww = ctx.measureText(piece).width; cur.push({ t: piece, b: run.b, i: run.i, w: ww }); curW += ww; }
          continue;
        }
        cur.push({ t: isSpace ? ' ' : w, b: run.b, i: run.i, w: ww }); curW += ww;
      }
    }
    if (cur.length || first) push();
    if (lines.length) lines[lines.length - 1].after = p.after || 0;
  }
  const h = lines.reduce((n, l) => n + size * lh + (l.after ? l.after * size : 0), 0);
  return { lines, h };
}
function drawLines(ctx, L, x, y, width, size, lh, color, markColor) {
  let cy = y;
  for (const l of L.lines) {
    let cx = x + l.indent + (l.center ? (width - l.indent - l.w) / 2 : 0);
    const base = cy + size * (lh - 1) / 2 + size * 0.82;
    if (l.mark === 'dot') { ctx.fillStyle = markColor; ctx.beginPath(); ctx.arc(x + size * 0.38, base - size * 0.32, size * 0.2, 0, Math.PI * 2); ctx.fill(); }
    if (l.mark === 'plus') { ctx.save(); ctx.strokeStyle = markColor; ctx.lineWidth = size * 0.11; ctx.lineCap = 'round'; const mx = x + size * 0.38, my = base - size * 0.32; ctx.beginPath(); ctx.moveTo(mx - size * 0.25, my); ctx.lineTo(mx + size * 0.25, my); ctx.moveTo(mx, my - size * 0.25); ctx.lineTo(mx, my + size * 0.25); ctx.stroke(); ctx.restore(); }
    for (const s of l.segs) { font(ctx, size, s.b ? 700 : 400, BODYF, s.i); ctx.fillStyle = s.b ? (s.color || color) : color; ctx.fillText(s.t, cx, base); cx += s.w; }
    cy += size * lh + (l.after ? l.after * size : 0);
  }
  return cy;
}

/* ---------------- Chuyển nội dung thành đoạn (chỉ định dạng, không đổi chữ) ---------------- */
const lines = (t) => String(t || '').split('\n').map((s) => s.trim()).filter(Boolean);
export function feedbackParas(text) {
  return lines(text).map((ln) => {
    const m = /^([-•*●▪–])\s*(.*)$/.exec(ln);
    const body = m ? m[2] : ln;
    const lab = /^([^:：]{1,32}[:：])(\s*)(.*)$/.exec(body);
    const runs = lab && m ? [{ t: lab[1], b: true }, { t: ' ' + lab[3] }] : [{ t: body }];
    return { runs, bullet: !!m, after: 0.35 };
  });
}
function grammarParas(text) {
  return lines(text).map((ln) => {
    const plus = /^\+\s*(.*)$/.exec(ln);
    if (plus) return { runs: [{ t: plus[1] }], plus: true, after: 0.15 };
    const upper = ln === ln.toUpperCase() && /[A-Z]/.test(ln);
    return { runs: [{ t: ln, b: upper || /\?$/.test(ln) }], after: 0.15 };
  });
}
function scriptParas(text) {
  return lines(text).map((ln) => {
    const title = !/[.!?…,]$/.test(ln) && ln.split(/\s+/).length <= 3;
    return { runs: [{ t: ln, b: title }], after: title ? 0.05 : 0.12 };
  });
}
function vocabItems(text) {
  let ls = lines(text);
  if (ls.length === 1 && /[,;]/.test(ls[0])) ls = ls[0].split(/\s*[,;]\s*/).filter(Boolean);
  return ls.map((t) => ({ t, head: t === t.toUpperCase() && /[A-ZÀ-Ỹ]/.test(t) && t.length > 2 }));
}

/* ---------------- Khối nội dung ---------------- */
function titlePill(ctx, x, y, title, sub, color, icon, T, s) {
  const r = 15 * s; iconCircle(ctx, x + r, y + r, r, color, icon);
  font(ctx, 19 * s, 800, HEADF); ctx.fillStyle = T.ink; ctx.textBaseline = 'alphabetic';
  ctx.fillText(title, x + r * 2 + 8 * s, y + r + 6.5 * s);
  if (sub) { const tw = ctx.measureText(title).width; font(ctx, 12 * s, 600); ctx.fillStyle = T.mute; ctx.fillText(sub, x + r * 2 + 14 * s + tw, y + r + 5.5 * s); }
  return r * 2;
}
function card(ctx, x, y, w, h, T, color) {
  ctx.save(); ctx.shadowColor = 'rgba(120,60,90,0.08)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
  rrect(ctx, x, y, w, h, 18); ctx.fillStyle = T.paper; ctx.fill(); ctx.restore();
  rrect(ctx, x, y, w, h, 18); ctx.lineWidth = 1.6; ctx.strokeStyle = color + '66'; ctx.stroke();
  ctx.save(); rrect(ctx, x, y, w, h, 18); ctx.clip(); ctx.fillStyle = color; ctx.fillRect(x, y, w, 5); ctx.restore();
}

/** Khối đoạn văn: trả về {h, draw(x,y,w,hTarget)} */
function textBlock(ctx, opts) {
  const { title, sub, color, icon, paras, T, cols = 1 } = opts;
  return (s) => {
    const st = Math.min(s, 1.2), pad = 16 * st, size = (opts.size || 13.5) * s, lh = opts.lh || 1.42, gap = 14 * st;
    const measure = (w) => {
      const colW = (w - pad * 2 - (cols - 1) * gap) / cols;
      const L = layout(ctx, paras, colW, size, lh);
      let split = null, bodyH = L.h;
      if (cols === 2 && L.lines.length > 12) {
        const lineH = (l) => size * lh + (l.after ? l.after * size : 0);
        const total = L.h; let acc = 0, k = 0;
        for (; k < L.lines.length; k++) { if (acc + lineH(L.lines[k]) > total / 2) break; acc += lineH(L.lines[k]); }
        // đảm bảo cột trái không thấp hơn phải
        let left = acc, right = total - acc;
        if (right > left && k < L.lines.length) { left += lineH(L.lines[k]); right -= lineH(L.lines[k]); k++; }
        split = k; bodyH = Math.max(left, right);
      }
      return { L, colW, split, h: pad + 40 * st + bodyH + pad };
    };
    return {
      measure,
      draw: (x, y, w, h) => {
        const m = measure(w);
        card(ctx, x, y, w, h, T, color);
        titlePill(ctx, x + pad, y + pad - 2 * st, title, sub, color, icon, T, st);
        const ty = y + pad + 40 * st;
        const extra = Math.max(0, h - m.h);
        const yy = ty + extra * 0.42;
        if (m.split != null) {
          drawLines(ctx, { lines: m.L.lines.slice(0, m.split) }, x + pad, yy, m.colW, size, lh, T.ink, color);
          ctx.save(); ctx.strokeStyle = T.line; ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.moveTo(x + pad + m.colW + gap / 2, yy); ctx.lineTo(x + pad + m.colW + gap / 2, yy + h - (yy - y) - pad); ctx.stroke(); ctx.restore();
          drawLines(ctx, { lines: m.L.lines.slice(m.split) }, x + pad + m.colW + gap, yy, m.colW, size, lh, T.ink, color);
        } else drawLines(ctx, m.L, x + pad, yy, m.colW, size, lh, T.ink, color);
      },
    };
  };
}
function vocabBlock(ctx, text, T, color) {
  const items = vocabItems(text);
  return (s) => {
    const st = Math.min(s, 1.2), pad = 16 * st, size = 13 * s, chipH = size * 1.75, gx = 6 * s, gy = 6 * s;
    const flow = (w) => {
      const pos = []; let x = 0, y = 0; const maxW = w - pad * 2;
      items.forEach((it, idx) => {
        if (it.head) {
          if (x > 0 || idx > 0) { y += (x > 0 ? chipH + gy : 0) + (idx > 0 ? 4 * s : 0); x = 0; }
          font(ctx, size * 0.92, 800); const tw = ctx.measureText(it.t).width;
          pos.push({ ...it, x: 0, y, w: Math.min(tw, maxW) }); y += size * 1.5; return;
        }
        font(ctx, size, 600); const tw = Math.min(ctx.measureText(it.t).width + size * 1.3, maxW);
        if (x + tw > maxW && x > 0) { x = 0; y += chipH + gy; }
        pos.push({ ...it, x, y, w: tw }); x += tw + gx;
      });
      const h = y + (x > 0 ? chipH : 0);
      return { pos, h };
    };
    return {
      measure: (w) => { const f = flow(w); return { h: pad + 40 * st + f.h + pad }; },
      draw: (x, y, w, h) => {
        card(ctx, x, y, w, h, T, color);
        titlePill(ctx, x + pad, y + pad - 2 * st, 'VOCABULARY', 'Từ vựng', color, 'book', T, st);
        const f = flow(w); const top = y + pad + 40 * st + Math.max(0, h - (pad + 40 * st + f.h + pad)) * 0.5;
        for (const p of f.pos) {
          if (p.head) { font(ctx, size * 0.92, 800); ctx.fillStyle = color; ctx.fillText(p.t, x + pad, top + p.y + size); continue; }
          rrect(ctx, x + pad + p.x, top + p.y, p.w, chipH, chipH / 2); ctx.fillStyle = T.chip; ctx.fill(); ctx.strokeStyle = color + '55'; ctx.lineWidth = 1; ctx.stroke();
          font(ctx, size, 600); ctx.fillStyle = T.ink; ctx.save(); rrect(ctx, x + pad + p.x, top + p.y, p.w, chipH, chipH / 2); ctx.clip();
          ctx.fillText(p.t, x + pad + p.x + size * 0.65, top + p.y + chipH / 2 + size * 0.36); ctx.restore();
        }
      },
    };
  };
}

/* ---------------- Khung trang ---------------- */
/* mẫu vàng kem: cầu vồng ở góc phải đầu phiếu */
function decoCau(ctx) {
  const x = W - 118;
  ctx.fillStyle = '#FFF3C4'; ctx.beginPath(); ctx.arc(x + 10, 170, 120, 0, Math.PI * 2); ctx.fill();
  rainbow(ctx, x + 10, 132, 62, ['#F5931E', '#FFFFFF', '#3FA37C', '#5BB0E8', '#33479C'], 8);
}
function pageBase(ctx, T, imgs, title, sub, pageNo, footer) {
  ctx.fillStyle = T.bg; ctx.fillRect(0, 0, W, H);
  // chấm bi nền
  ctx.fillStyle = T.line; for (let y = 18; y < H; y += 28) for (let x = (y / 28) % 2 ? 18 : 32; x < W; x += 28) { ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.arc(x, y, 1.4, 0, Math.PI * 2); ctx.fill(); }
  ctx.globalAlpha = 1;
  // header
  rrect(ctx, 24, 22, W - 48, 128, 26); ctx.fillStyle = T.head; ctx.fill();
  ctx.save(); rrect(ctx, 24, 22, W - 48, 128, 26); ctx.clip();
  if (T.deco) decoCau(ctx);
  else { ctx.fillStyle = '#ffffff55'; ctx.beginPath(); ctx.arc(W - 70, 150, 120, 0, Math.PI * 2); ctx.fill(); rainbow(ctx, W - 118, 128, 62, T.accents, 8); }
  ctx.restore();
  rrect(ctx, 44, 40, 92, 92, 24); ctx.fillStyle = T.logo || '#FFDF5D'; ctx.fill();
  if (imgs.logo) ctx.drawImage(imgs.logo, 52, 86 - 38 * (imgs.logo.height / imgs.logo.width), 76, 76 * (imgs.logo.height / imgs.logo.width));
  font(ctx, 13, 800); ctx.fillStyle = T.headDeep || T.deep; ctx.fillText('PEEKABOO ENGLISH CENTER', 156, 62);
  font(ctx, 34, 800, HEADF); ctx.fillStyle = T.headInk || T.ink; ctx.fillText(title, 154, 100);
  font(ctx, 14.5, 600); ctx.fillStyle = T.headMute || T.mute; ctx.fillText(sub, 156, 126);
  star(ctx, W - 210, 46, 7, T.accents[2], 0.2); if (!T.deco) star(ctx, W - 48, 44, 6, T.accents[0], -0.3); if (!T.deco) sparkle(ctx, W - 236, 92, 6, T.accents[4]); sparkle(ctx, 146, 36, 5, T.accents[1]);
  // footer
  font(ctx, 11.5, 600); ctx.fillStyle = T.mute;
  ctx.fillText(footer, 32, H - 18);
  const pg = typeof pageNo === 'string' ? 'Trang ' + pageNo : `Trang ${pageNo}/2`; ctx.fillText(pg, W - 32 - ctx.measureText(pg).width, H - 18);
  ctx.strokeStyle = T.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(32, H - 36); ctx.lineTo(W - 32, H - 36); ctx.stroke();
}

/** Tìm tỉ lệ chữ lớn nhất để nội dung vừa trang, rồi giãn khối cho kín trang */
function fit(rows, availH, gap) {
  const measureAt = (s) => rows.map((row) => Math.max(...row.items.map((it) => it.mk(s).measure(it.w).h)));
  let lo = 0.42, hi = 1.62, best = lo;
  const total = (s) => measureAt(s).reduce((a, b) => a + b, 0) + gap * (rows.length - 1);
  if (total(hi) <= availH) best = hi;
  else { for (let i = 0; i < 22; i++) { const m = (lo + hi) / 2; if (total(m) <= availH) { best = m; lo = m; } else hi = m; } }
  const hs = measureAt(best); const used = hs.reduce((a, b) => a + b, 0) + gap * (rows.length - 1);
  const overflow = used > availH + 0.5;
  const extra = Math.max(0, availH - used);
  // chia phần dư theo tỉ lệ chiều cao để không còn khoảng trống thừa
  const sum = hs.reduce((a, b) => a + b, 0) || 1;
  return { s: best, hs: hs.map((h) => h + extra * (h / sum)), overflow };
}

function infoChips(ctx, x, y, w, items, T) {
  // items: [{label, value}] → hàng chip tự xuống dòng; trả về chiều cao
  const h = 46, gap = 8; let cx = x, cy = y;
  const pos = [];
  for (const it of items) {
    font(ctx, 15, 800, HEADF); const vw = ctx.measureText(it.value).width; font(ctx, 10.5, 800); const lw = ctx.measureText(it.label.toUpperCase()).width;
    const cw = Math.min(w, Math.max(vw, lw) + 34);
    if (cx + cw > x + w && cx > x) { cx = x; cy += h + gap; }
    pos.push({ ...it, x: cx, y: cy, w: cw }); cx += cw + gap;
  }
  // giãn đều mỗi hàng cho kín chiều ngang
  const rowsY = [...new Set(pos.map((p) => p.y))];
  for (const ry of rowsY) {
    const row = pos.filter((p) => p.y === ry); const used = row.reduce((n, p) => n + p.w, 0) + gap * (row.length - 1); const add = (x + w - (row[0].x + used)) / row.length;
    let xx = x; for (const p of row) { p.w += add; p.x = xx; xx += p.w + gap; }
  }
  pos.forEach((p, i) => {
    rrect(ctx, p.x, p.y, p.w, h, 16); ctx.fillStyle = T.paper; ctx.fill(); ctx.strokeStyle = T.accents[i % T.accents.length] + '88'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = T.accents[i % T.accents.length]; ctx.beginPath(); ctx.arc(p.x + 14, p.y + h / 2, 4, 0, Math.PI * 2); ctx.fill();
    font(ctx, 10.5, 800); ctx.fillStyle = T.mute; ctx.fillText(p.label.toUpperCase(), p.x + 24, p.y + 18);
    font(ctx, 15, 800, HEADF); ctx.fillStyle = T.ink;
    let v = p.value; while (ctx.measureText(v).width > p.w - 32 && v.length > 4) v = v.slice(0, -2);
    if (v !== p.value) v = v.slice(0, -1) + '…';
    ctx.fillText(v, p.x + 24, p.y + 37);
  });
  return cy + h - y;
}

/* ---------------- Trang 1 ---------------- */
export function drawPage1(ctx, data, T, imgs) {
  const c = data.common; const stu = data.student;
  pageBase(ctx, T, imgs, 'MONTHLY REPORT CARD', 'Thông tin & nội dung bài học chung', 1, footerText(stu, c));
  if (imgs.mascot1) ctx.drawImage(imgs.mascot1, W - 172, 38, 62, 62 * imgs.mascot1.height / imgs.mascot1.width);
  const infos = [['Class', c.class], ['Topic', c.topic], ['Teacher', c.teacher], ['Day', c.day], ['Time', c.time]].filter(([, v]) => v).map(([label, value]) => ({ label, value: value.replace(/\s*\n\s*/g, ' ') }));
  let y = 164;
  if (infos.length) y += infoChips(ctx, 32, y, W - 64, infos, T) + 14;
  const avail = H - 48 - y; const gap = 12; const X = 32, CW = W - 64;
  const rows = [];
  const left = c.vocabulary ? { mk: vocabBlock(ctx, c.vocabulary, T, T.sec[0]) } : null;
  const right = c.grammar ? { mk: textBlock(ctx, { title: 'GRAMMAR', sub: 'Ngữ pháp', color: T.sec[1], icon: 'star', paras: grammarParas(c.grammar), T, size: 13 }) } : null;
  if (left && right) { left.w = CW * 0.56 - gap / 2; right.w = CW * 0.44 - gap / 2; rows.push({ items: [left, right] }); }
  else if (left || right) { (left || right).w = CW; rows.push({ items: [left || right] }); }
  if (c.presentation) rows.push({ items: [{ w: CW, mk: textBlock(ctx, { title: 'PRESENTATION', sub: 'Bài thuyết trình mẫu', color: T.sec[2], icon: 'mic', paras: scriptParas(c.presentation), T, cols: 2, size: 13 }) }] });
  const shadow = c.shadowing || '';
  if (shadow) rows.push({ items: [{ w: CW, mk: textBlock(ctx, { title: 'SHADOWING', sub: 'Lồng tiếng', color: T.sec[3], icon: 'head', paras: feedbackParas(shadow), T, size: 13.5 }) }] });
  if (!rows.length) { font(ctx, 16, 700); ctx.fillStyle = T.mute; ctx.fillText('Chưa có nội dung bài học chung.', X, y + 30); return { overflow: false, scale: 1 }; }
  const f = fit(rows, avail, gap);
  rows.forEach((row, i) => {
    let x = X;
    row.items.forEach((it) => { it.mk(f.s).draw(x, y, it.w, f.hs[i]); x += it.w + gap; });
    y += f.hs[i] + gap;
  });
  return { overflow: f.overflow, scale: f.s };
}

/* ---------------- Trang 2 ---------------- */
function checklist(ctx, rowsData, T) {
  return (s) => {
    const st = Math.min(s, 1.2), pad = 16 * st, size = 13 * s, lh = 1.38, col1 = 150 * st, col2 = 96 * st;
    const measure = (w) => {
      const tw = w - pad * 2 - col1 - col2;
      const rs = rowsData.map((r) => { const L = layout(ctx, r.value ? [{ runs: [{ t: r.value }] }] : [{ runs: [{ t: '—' }] }], tw - 20 * s, size, lh); return { ...r, L, h: Math.max(L.h + 22 * s, 46 * s) }; });
      return { rs, tw, h: pad + 42 * st + 34 * st + rs.reduce((n, r) => n + r.h, 0) + pad };
    };
    return {
      measure,
      draw: (x, y, w, h) => {
        const m = measure(w); const color = T.sec[0];
        card(ctx, x, y, w, h, T, color);
        titlePill(ctx, x + pad, y + pad - 2 * st, 'HOMEWORK CHECKLIST', 'Bài tập về nhà & trên lớp', color, 'check', T, st);
        let ty = y + pad + 42 * st; const tx = x + pad; const tw = w - pad * 2;
        const extra = Math.max(0, h - m.h); const rowAdd = extra / Math.max(1, m.rs.length);
        rrect(ctx, tx, ty, tw, 34 * st, 10 * st); ctx.fillStyle = T.th || T.head; ctx.fill();
        font(ctx, 11.5 * st, 800); ctx.fillStyle = T.ink;
        ctx.fillText('HẠNG MỤC', tx + 14 * st, ty + 22 * st); ctx.fillText('TRẠNG THÁI', tx + col1 + 8 * st, ty + 22 * st); ctx.fillText('GHI NHẬN CỦA GIÁO VIÊN', tx + col1 + col2 + 10 * st, ty + 22 * st);
        ty += 34 * st;
        m.rs.forEach((r, i) => {
          const rh = r.h + rowAdd;
          if (i % 2 === 1) { ctx.fillStyle = T.chip; ctx.fillRect(tx, ty, tw, rh); }
          ctx.strokeStyle = T.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(tx, ty + rh); ctx.lineTo(tx + tw, ty + rh); ctx.stroke();
          font(ctx, 14 * st, 800, HEADF); ctx.fillStyle = T.ink; ctx.fillText(r.label, tx + 14 * st, ty + rh / 2 + 5 * st);
          const cx = tx + col1 + 26 * st, cy = ty + rh / 2;
          if (r.value) iconCircle(ctx, cx, cy, 12 * st, T.ok, 'check');
          else { ctx.strokeStyle = T.mute; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.arc(cx, cy, 11 * st, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); }
          drawLines(ctx, r.L, tx + col1 + col2 + 10 * s, ty + (rh - r.L.h) / 2, m.tw, size, lh, r.value ? T.ink : T.mute, T.deep);
          ty += rh;
        });
        ctx.strokeStyle = T.line; ctx.beginPath(); ctx.moveTo(tx + col1, y + pad + 42 * st); ctx.lineTo(tx + col1, ty); ctx.moveTo(tx + col1 + col2, y + pad + 42 * st); ctx.lineTo(tx + col1 + col2, ty); ctx.stroke();
      },
    };
  };
}

/** Bảng kết quả theo tuần (mỗi ô Excel một dòng, giữ nguyên giá trị) */
function partTable(ctx, title, sub, parts, T, color) {
  const weekish = parts.some((p) => /week|tuần|tuan|w\s?\d|buổi|lần/i.test(p.label));
  const head1 = /lần/i.test(parts.map((p) => p.label).join(' ')) && !/week|tuần/i.test(parts.map((p) => p.label).join(' ')) ? 'LẦN' : weekish ? 'TUẦN' : 'MỤC';
  return (s) => {
    const st = Math.min(s, 1.2), pad = 16 * st, size = 13 * s, lh = 1.35, col1 = 150 * st, col2 = 150 * st, hh = 34 * st;
    const measure = (w) => {
      const tw = w - pad * 2 - col1 - col2;
      const rs = parts.map((p) => { const L = layout(ctx, [{ runs: [{ t: p.value || '—' }] }], tw - 20 * st, size, lh); return { ...p, L, h: Math.max(L.h + 16 * st, 38 * s) }; });
      return { rs, tw, h: pad + 42 * st + hh + rs.reduce((n, r) => n + r.h, 0) + pad };
    };
    return {
      measure,
      draw: (x, y, w, h) => {
        const m = measure(w);
        card(ctx, x, y, w, h, T, color);
        titlePill(ctx, x + pad, y + pad - 2 * st, title, sub, color, 'book', T, st);
        let ty = y + pad + 42 * st; const tx = x + pad; const tw = w - pad * 2;
        const add = Math.max(0, h - m.h) / Math.max(1, m.rs.length);
        rrect(ctx, tx, ty, tw, hh, 10 * st); ctx.fillStyle = T.th || T.head; ctx.fill();
        font(ctx, 11.5 * st, 800); ctx.fillStyle = T.ink;
        ctx.fillText(head1, tx + 14 * st, ty + 22 * st); ctx.fillText('TRẠNG THÁI', tx + col1 + 10 * st, ty + 22 * st); ctx.fillText('ĐIỂM SỐ / GHI CHÚ CỦA GIÁO VIÊN', tx + col1 + col2 + 10 * st, ty + 22 * st);
        const top = ty; ty += hh;
        m.rs.forEach((r, i) => {
          const rh = r.h + add;
          if (i % 2 === 1) { ctx.fillStyle = T.chip; ctx.fillRect(tx, ty, tw, rh); }
          ctx.strokeStyle = T.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(tx, ty + rh); ctx.lineTo(tx + tw, ty + rh); ctx.stroke();
          font(ctx, 13.5 * st, 800, HEADF); ctx.fillStyle = T.ink;
          let lab = r.label; while (ctx.measureText(lab).width > col1 - 22 * st && lab.length > 3) lab = lab.slice(0, -1);
          if (lab !== r.label) lab = lab.slice(0, -1) + '…';
          ctx.fillText(lab, tx + 14 * st, ty + rh / 2 + 5 * st);
          const cx = tx + col1 + 22 * st, cy = ty + rh / 2;
          if (r.value) { iconCircle(ctx, cx, cy, 11 * st, T.ok, 'check'); font(ctx, 12.5 * st, 700); ctx.fillStyle = T.ok; ctx.fillText('Có ghi nhận', cx + 17 * st, cy + 4.5 * st); }
          else { ctx.strokeStyle = T.mute; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.arc(cx, cy, 10 * st, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]); font(ctx, 12.5 * st, 700); ctx.fillStyle = T.mute; ctx.fillText('Ô trống', cx + 17 * st, cy + 4.5 * st); }
          drawLines(ctx, r.L, tx + col1 + col2 + 10 * st, ty + (rh - r.L.h) / 2, m.tw, size, lh, r.value ? T.ink : T.mute, T.deep);
          ty += rh;
        });
        ctx.strokeStyle = T.line; ctx.beginPath(); ctx.moveTo(tx + col1, top); ctx.lineTo(tx + col1, ty); ctx.moveTo(tx + col1 + col2, top); ctx.lineTo(tx + col1 + col2, ty); ctx.stroke();
      },
    };
  };
}

/** Kết quả Mock test: mỗi kĩ năng 1 thanh %, vạch mục tiêu 80%, tổng và gợi ý ôn tập */
function mockBlock(ctx, m, T, color) {
  return (s) => {
    const st = Math.min(s, 1.2), pad = 16 * st, rh = 28 * st, size = 13.5 * st, lh = 1.35, box = m.tong == null ? 0 : 104 * st;
    const L = (w) => m.gy ? layout(ctx, [{ runs: [{ t: 'Gợi ý: ' + m.gy }] }], w - pad * 2 - box, size, lh) : null;
    const measure = (w) => { const l = L(w); return { h: pad * 2 + 34 * st + m.rows.length * rh + (l ? l.h + 6 * st : 0) }; };
    return { measure, draw: (x, y, w, h) => {
      const l = L(w); card(ctx, x, y, w, h, T, color); titlePill(ctx, x + pad, y + pad - 2 * st, 'MOCK TEST', 'Kết quả bài thi thử · mục tiêu 80% mỗi kĩ năng', color, 'star', T, st);
      let ty = y + pad + 34 * st + Math.max(0, h - measure(w).h) / 2; const tx = x + pad, bx = tx + 142 * st, bw = w - pad * 2 - box - 142 * st - 58 * st - (box ? 14 * st : 0);
      if (box) { const g = m.tong >= 80, bh = Math.min(76 * st, h - pad * 2), by = y + (h - bh) / 2; rrect(ctx, x + w - pad - box, by, box, bh, 14 * st); ctx.fillStyle = g ? '#DDF3E6' : '#FFEBD9'; ctx.fill(); ctx.fillStyle = g ? '#0B6B3A' : '#9A3A05'; ctx.textAlign = 'center'; font(ctx, 12.5 * st, 700); ctx.fillText('Tổng', x + w - pad - box / 2, by + bh * .32); font(ctx, 28 * st, 800, HEADF); ctx.fillText(m.tong + '%', x + w - pad - box / 2, by + bh * .75); ctx.textAlign = 'left'; }
      m.rows.forEach((r) => {
        const cy = ty + rh / 2, g = r[3] >= 80; font(ctx, 15 * st, 800, HEADF); ctx.fillStyle = T.ink; ctx.fillText(r[0], tx, cy + 5 * st); font(ctx, 13.5 * st, 700); ctx.fillText(r[1] + '/' + r[2] + ' câu', tx + 54 * st, cy + 5 * st);
        rrect(ctx, bx, cy - 6 * st, bw, 12 * st, 6 * st); ctx.fillStyle = T.chip; ctx.fill(); if (r[3]) { rrect(ctx, bx, cy - 6 * st, Math.max(12 * st, bw * r[3] / 100), 12 * st, 6 * st); ctx.fillStyle = g ? '#2F9E5B' : '#F08A24'; ctx.fill(); }
        ctx.fillStyle = T.ink; ctx.fillRect(bx + bw * .8, cy - 10 * st, 2, 20 * st); font(ctx, 16 * st, 800, HEADF); ctx.fillStyle = g ? '#0B6B3A' : '#9A3A05'; ctx.fillText(r[3] + '%', bx + bw + 10 * st, cy + 5.5 * st); ty += rh;
      });
      if (l) drawLines(ctx, l, tx, ty + 6 * st, w - pad * 2 - box, size, lh, T.ink, T.deep);
    } };
  };
}

/** Hàng điểm danh: mỗi buổi một ô ngày; chưa có điểm danh từng buổi thì chỉ ghi số buổi cô nhập */
/* bài tập theo tuần, phiếu 1 trang: 4 tới 5 ô nằm ngang cho gọn, nhường chỗ để chữ nhận xét to hơn */
function weekBlock(ctx, parts, T, color) {
  return (s) => {
    const st = Math.min(s, 1.2), pad = 16 * st, g = 8 * st, size = 12.5 * s, lh = 1.35, n = parts.length;
    const o = (w) => { const cw = (w - pad * 2 - g * (n - 1)) / n, Ls = parts.map((p) => layout(ctx, [{ runs: [{ t: p.value || 'Chưa có bài' }] }], cw - 20 * st, size, lh)); return { cw, Ls, ch: Math.max(...Ls.map((L) => L.h)) + 34 * st }; };
    const measure = (w) => ({ h: pad + 34 * st + o(w).ch + pad });
    return { measure, draw: (x, y, w, h) => {
      const { cw, Ls, ch } = o(w), top = y + pad + 34 * st, hh = ch + Math.max(0, h - measure(w).h);
      card(ctx, x, y, w, h, T, color); titlePill(ctx, x + pad, y + pad - 2 * st, 'WORKSHEETS', 'Kết quả bài tập theo tuần', color, 'book', T, st);
      parts.forEach((p, i) => { const cx = x + pad + i * (cw + g); rrect(ctx, cx, top, cw, hh, 11 * st); ctx.fillStyle = T.chip; ctx.fill();
        font(ctx, 13 * st, 800, HEADF); ctx.fillStyle = p.value ? T.ink : T.mute; ctx.fillText(p.label, cx + 10 * st, top + 19 * st); drawLines(ctx, Ls[i], cx + 10 * st, top + 25 * st, cw - 20 * st, size, lh, p.value ? T.ink : T.mute, color); });
    } };
  };
}
const DD = { c: ['#E3F5EA', '#12512F', '#2F8F5B'], p: ['#FFF1C9', '#6B4700', '#E9A21B'], v: ['#FFE3DD', '#9B1C10', '#D8543F'] };
// dấu của một buổi: c = có mặt (tích), p = học bù (vòng lại), v = vắng (gạch chéo, viền đứt)
function dauDD(ctx, cx, cy, r, k) {
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7);
  if (k === 'v') { ctx.fillStyle = '#fff'; ctx.fill(); ctx.setLineDash([r * 0.35, r * 0.28]); ctx.strokeStyle = DD.v[2]; ctx.lineWidth = r * 0.14; ctx.stroke(); ctx.setLineDash([]); } else { ctx.fillStyle = DD[k][2]; ctx.fill(); }
  ctx.strokeStyle = k === 'v' ? DD.v[2] : '#fff'; ctx.lineWidth = r * 0.24; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath();
  if (k === 'c') { ctx.moveTo(cx - r * 0.42, cy + r * 0.02); ctx.lineTo(cx - r * 0.1, cy + r * 0.34); ctx.lineTo(cx + r * 0.45, cy - r * 0.32); }
  else if (k === 'p') { const X = cx + r * 0.42 * Math.cos(-0.6), Y = cy + r * 0.42 * Math.sin(-0.6); ctx.arc(cx, cy, r * 0.42, -0.6, 4.2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(X - r * 0.3, Y - r * 0.02); ctx.lineTo(X, Y); ctx.lineTo(X + r * 0.05, Y - r * 0.34); }
  else { const q = r * 0.3; ctx.moveTo(cx - q, cy - q); ctx.lineTo(cx + q, cy + q); ctx.moveTo(cx + q, cy - q); ctx.lineTo(cx - q, cy + q); }
  ctx.stroke(); ctx.restore();
}
function attBlock(ctx, a, T, color) {
  return (s) => {
    const st = Math.min(s, 1.2), pad = 16 * st, ch = 58 * st, g = 8 * st, sl = a.days.length;
    const cot = (w) => Math.max(1, Math.min(sl, Math.floor((w - pad * 2 + g) / (66 * st + g))));
    const measure = (w) => ({ h: pad + 36 * st + (sl ? Math.ceil(sl / cot(w)) * (ch + g) - g : 24 * st) + pad * 0.8 });
    return { measure, draw: (x, y, w, h) => {
      card(ctx, x, y, w, h, T, color); titlePill(ctx, x + pad, y + pad - 2 * st, 'ATTENDANCE', 'Điểm danh', color, 'check', T, st);
      if (a.tong) { font(ctx, 18 * st, 800, HEADF); ctx.fillStyle = color; ctx.fillText(a.tong, x + w - pad - ctx.measureText(a.tong).width, y + pad + 17 * st); }
      const n = cot(w), top = y + pad + 36 * st + Math.max(0, h - measure(w).h) / 2;
      if (!sl) { font(ctx, 13.5 * st, 600); ctx.fillStyle = a.chu ? T.ink : T.mute; ctx.fillText(a.chu || 'Chưa có điểm danh tháng này', x + pad, top + 15 * st); return; }
      const cw = Math.min(130 * st, (w - pad * 2 - g * (n - 1)) / n);
      a.days.forEach((d, i) => {
        const k = d.k === 'c' ? 'c' : d.bu ? 'p' : 'v', cx = x + pad + (i % n) * (cw + g), cy = top + Math.floor(i / n) * (ch + g), m = cx + cw / 2;
        rrect(ctx, cx, cy, cw, ch, 13 * st); ctx.fillStyle = DD[k][0]; ctx.fill(); dauDD(ctx, m, cy + 14 * st, 9 * st, k); ctx.fillStyle = DD[k][1]; ctx.textAlign = 'center';
        font(ctx, 13.5 * st, 800, HEADF); ctx.fillText(d.d, m, cy + 37 * st); font(ctx, 11 * st, 700); ctx.fillText(k === 'c' ? 'Có mặt' : k === 'p' ? 'Bù ' + d.bu : 'Vắng', m, cy + 51 * st); ctx.textAlign = 'left';
      });
    } };
  };
}

function footerText(stu, c) {
  const who = [stu.nickname, stu.name].filter(Boolean).join(' – ');
  return `Peekaboo English Center${c.class ? ' · ' + c.class : ''}${who ? ' · Phiếu của ' + who : ''}`;
}

export function drawPage2(ctx, data, T, imgs) {
  const c = data.common; const st = data.student;
  pageBase(ctx, T, imgs, 'MY LEARNING RESULTS', 'Kết quả học tập & nhận xét cá nhân', 2, footerText(st, c));
  if (imgs.mascot2) ctx.drawImage(imgs.mascot2, W - 172, 38, 62, 62 * imgs.mascot2.height / imgs.mascot2.width);
  // thẻ tên
  let y = 164; const X = 32, CW = W - 64;
  rrect(ctx, X, y, CW, 92, 24); ctx.fillStyle = T.paper; ctx.fill(); ctx.strokeStyle = T.pink; ctx.lineWidth = 2; ctx.setLineDash([7, 6]); ctx.stroke(); ctx.setLineDash([]);
  iconCircle(ctx, X + 46, y + 46, 28, T.deep, 'heart');
  const nick = st.nickname || st.name || '';
  font(ctx, 34, 800, HEADF); ctx.fillStyle = T.deep; let nk = nick; while (ctx.measureText(nk).width > CW - 330 && nk.length > 3) nk = nk.slice(0, -1);
  ctx.fillText(nk, X + 90, y + 50);
  font(ctx, 15, 700); ctx.fillStyle = T.ink; ctx.fillText(st.nickname ? st.name : '', X + 92, y + 76);
  const metas = [['CLASS', c.class], ['TOPIC', c.topic]].filter(([, v]) => v);
  let my = y + 30;
  for (const [l, v] of metas) {
    font(ctx, 10.5, 800); ctx.fillStyle = T.mute; ctx.fillText(l, X + CW - 220, my);
    font(ctx, 14, 800, HEADF); ctx.fillStyle = T.ink; let vv = v.replace(/\s*\n\s*/g, ' '); while (ctx.measureText(vv).width > 160 && vv.length > 3) vv = vv.slice(0, -1);
    ctx.fillText(vv, X + CW - 160, my); my += 26;
  }
  star(ctx, X + CW - 18, y + 14, 7, T.accents[2], 0.3); sparkle(ctx, X + 76, y + 16, 6, T.accents[4]);
  y += 92 + 14;

  const sharedShadow = !!c.shadowing;
  const parts = st.parts || {};
  const checkRows = [];
  if (!parts.worksheets) checkRows.push({ label: 'Worksheets', value: st.worksheets });
  if (!parts.workbook) checkRows.push({ label: 'Workbook', value: st.workbook });
  if (!parts.shadowing && !sharedShadow && st.shadowing) checkRows.push({ label: 'Shadowing', value: st.shadowing });
  const rows = [];
  const PT = { worksheets: ['WORKSHEETS', 'Kết quả bài tập theo tuần'], workbook: ['WORKBOOK', 'Kết quả theo tuần'], shadowing: ['SHADOWING', 'Điểm lồng tiếng'] };
  ['worksheets', 'workbook', 'shadowing'].forEach((k, i) => { if (parts[k]) rows.push({ items: [{ w: CW, mk: partTable(ctx, PT[k][0], PT[k][1], parts[k], T, T.sec[i === 0 ? 0 : i === 1 ? 1 : 3]) }] }); });
  if (checkRows.length) rows.push({ items: [{ w: CW, mk: checklist(ctx, checkRows, T) }] });
  if (st.presentation) rows.push({ items: [{ w: CW, mk: textBlock(ctx, { title: 'PRESENTATION', sub: 'Nhận xét phần thuyết trình', color: T.sec[2], icon: 'mic', paras: feedbackParas(st.presentation), T, size: 13.5 }) }] });
  if (st.feedback) rows.push({ items: [{ w: CW, mk: textBlock(ctx, { title: 'TEACHER’S FEEDBACK', sub: 'Nhận xét chung của giáo viên', color: T.sec[3], icon: 'chat', paras: feedbackParas(st.feedback), T, size: 13.5 }) }] });
  const sign = c.teacher ? 1 : 0;
  const avail = H - 48 - y - (sign ? 40 : 0);
  const f = fit(rows, avail, 12);
  rows.forEach((row, i) => { row.items[0].mk(f.s).draw(X, y, CW, f.hs[i]); y += f.hs[i] + 12; });
  if (sign) {
    font(ctx, 12, 700); ctx.fillStyle = T.mute; const lbl = 'Giáo viên phụ trách:'; ctx.fillText(lbl, X + CW - 300, y + 18);
    font(ctx, 17, 800, HEADF); ctx.fillStyle = T.deep; ctx.fillText(c.teacher.replace(/\s*\n\s*/g, ' '), X + CW - 296 + ctx.measureText(lbl).width * 0 + 128, y + 19);
    star(ctx, X + CW - 12, y + 12, 6, T.accents[0], 0.1);
    if (imgs.mascot3) ctx.drawImage(imgs.mascot3, X + 4, y - 6, 40, 40 * imgs.mascot3.height / imgs.mascot3.width);
  }
  return { overflow: f.overflow, scale: f.s };
}

/* ---------------- Phiếu 1 trang: kết quả cả tháng + ô "Nội dung học" có link chi tiết ---------------- */
function linkTile(ctx, x, y, w, h, t, T, color) {
  rrect(ctx, x, y, w, h, 14); ctx.fillStyle = T.chip; ctx.fill(); ctx.strokeStyle = color + '88'; ctx.lineWidth = 1.4; ctx.stroke();
  iconCircle(ctx, x + 20, y + 20, 11, color, t.icon);
  font(ctx, 14, 800, HEADF); ctx.fillStyle = T.ink; ctx.fillText(t.title, x + 38, y + 25);
  const L = layout(ctx, [{ runs: [{ t: t.text || '—' }] }], w - 24, 11.5, 1.32);
  const max = Math.max(1, Math.floor((h - 64) / (11.5 * 1.32)));
  const lines = L.lines.slice(0, max);
  drawLines(ctx, { lines }, x + 12, y + 40, w - 24, 11.5, 1.32, T.ink, color);
  if (!t.url) return;
  font(ctx, 11.5, 800); ctx.fillStyle = T.deep; const more = 'Xem chi tiết ›'; ctx.fillText(more, x + 12, y + h - 11);
  ctx.save(); ctx.strokeStyle = T.deep; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + 12, y + h - 8.5); ctx.lineTo(x + 12 + ctx.measureText(more).width, y + h - 8.5); ctx.stroke(); ctx.restore();
}
export function drawOne(ctx, data, T, imgs) {
  const c = data.common; const st = data.student; const X = 32, CW = W - 64;
  pageBase(ctx, T, imgs, 'MONTHLY REPORT CARD', 'Kết quả học tập & nhận xét trong tháng', '1/1', footerText(st, c));
  if (imgs.mascot1) ctx.drawImage(imgs.mascot1, W - 172, 38, 62, 62 * imgs.mascot1.height / imgs.mascot1.width);
  let y = 162;
  // thẻ tên + thông tin lớp
  rrect(ctx, X, y, CW, 70, 22); ctx.fillStyle = T.paper; ctx.fill(); ctx.strokeStyle = T.pink; ctx.lineWidth = 2; ctx.setLineDash([7, 6]); ctx.stroke(); ctx.setLineDash([]);
  iconCircle(ctx, X + 38, y + 35, 22, T.deep, T.icon || 'heart');
  const nick = st.nickname || st.name || '';
  font(ctx, 28, 800, HEADF); ctx.fillStyle = T.deep; let nk = nick; while (ctx.measureText(nk).width > 250 && nk.length > 3) nk = nk.slice(0, -1);
  ctx.fillText(nk, X + 72, y + 38);
  font(ctx, 13.5, 700); ctx.fillStyle = T.ink; let nm = st.nickname ? st.name || '' : ''; while (ctx.measureText(nm).width > 250 && nm.length > 3) nm = nm.slice(0, -1);
  ctx.fillText(nm, X + 73, y + 58);
  const metas = [['CLASS', c.class], ['TEACHER', c.teacher], ['DAY', c.day], ['TIME', c.time], ['TOPIC', c.topic]].filter(([, v]) => v).slice(0, 4);
  metas.forEach(([l, v], i) => {
    const mx = X + 340 + (i % 2) * 196, my = y + 24 + Math.floor(i / 2) * 28;
    font(ctx, 10, 800); ctx.fillStyle = T.mute; ctx.fillText(l, mx, my);
    font(ctx, 13.5, 800, HEADF); ctx.fillStyle = T.ink; let vv = String(v).replace(/\s*\n\s*/g, ' '); while (ctx.measureText(vv).width > 120 && vv.length > 3) vv = vv.slice(0, -1);
    ctx.fillText(vv, mx + ctx.measureText(l).width * 0 + 66, my);
  });
  y += 70 + 12;
  // kết quả & nhận xét (như trang 2 cũ)
  const parts = st.parts || {};
  const checkRows = [];
  if (!parts.worksheets) checkRows.push({ label: 'Worksheets', value: st.worksheets });
  if (!parts.workbook) checkRows.push({ label: 'Workbook', value: st.workbook });
  checkRows.push({ label: 'Video trả bài', value: st.video });
  if (!parts.shadowing && st.shadowing) checkRows.push({ label: 'Shadowing', value: st.shadowing });
  const rows = [];
  if (st.att) rows.push({ items: [{ w: CW, mk: attBlock(ctx, st.att, T, T.sec[2]) }] });
  const PT = { worksheets: ['WORKSHEETS', 'Kết quả bài tập theo tuần'], workbook: ['WORKBOOK', 'Kết quả theo tuần'], shadowing: ['SHADOWING', 'Điểm lồng tiếng'] };
  ['worksheets', 'workbook', 'shadowing'].forEach((k, i) => { if (parts[k]) rows.push({ items: [{ w: CW, mk: k === 'worksheets' && parts[k].length <= 5 ? weekBlock(ctx, parts[k], T, T.sec[0]) : partTable(ctx, PT[k][0], PT[k][1], parts[k], T, T.sec[i === 0 ? 0 : i === 1 ? 1 : 3]) }] }); });
  if (st.mock) rows.push({ items: [{ w: CW, mk: mockBlock(ctx, st.mock, T, T.sec[3]) }] });
  if (checkRows.length) rows.push({ items: [{ w: CW, mk: checklist(ctx, checkRows, T) }] });
  if (st.presentation) rows.push({ items: [{ w: CW, mk: textBlock(ctx, { title: 'PRESENTATION', sub: 'Nhận xét phần thuyết trình', color: T.sec[2], icon: 'mic', paras: feedbackParas(st.presentation), T, size: 13.5 }) }] });
  if (st.feedback) rows.push({ items: [{ w: CW, mk: textBlock(ctx, { title: 'TEACHER’S FEEDBACK', sub: 'Nhận xét chung của giáo viên', color: T.sec[3], icon: 'chat', paras: feedbackParas(st.feedback), T, size: 13.5 }) }] });
  const LC = data.content; const lcH = LC ? 176 : 0;
  const avail = H - 48 - y - lcH - (LC ? 12 : 0);
  const f = rows.length ? fit(rows, avail, 10) : { s: 1, hs: [], overflow: false };
  rows.forEach((row, i) => { row.items[0].mk(Math.min(f.s, 1.05)).draw(X, y, CW, f.hs[i]); y += f.hs[i] + 10; });
  const links = [];
  if (LC) {
    y = H - 48 - lcH;
    const color = T.sec[1];
    card(ctx, X, y, CW, lcH, T, color);
    titlePill(ctx, X + 14, y + 12, 'LESSON CONTENT', LC.url ? 'Nội dung học trong tháng · bấm hoặc quét mã để xem chi tiết' : 'Nội dung học trong tháng', color, 'book', T, 0.9);
    const q = LC.qr; const qs = q ? 104 : 0;
    const tx = X + 14, ty = y + 48, th = lcH - 60, gap = 10;
    const tw = (CW - 28 - (qs ? qs + 14 : 0) - gap * 2) / 3;
    LC.items.forEach((it, i) => {
      const xx = tx + i * (tw + gap);
      linkTile(ctx, xx, ty, tw, th, it, T, T.sec[i % T.sec.length]);
      if (it.url) links.push({ x: xx, y: ty, w: tw, h: th, url: it.url });
    });
    if (q) {
      const qx = X + CW - 14 - qs, qy = ty;
      rrect(ctx, qx - 4, qy - 4, qs + 8, qs + 8, 10); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = T.line; ctx.lineWidth = 1; ctx.stroke();
      const n = q.length, cell = qs / n; ctx.fillStyle = '#1d2340';
      for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q[r][k]) ctx.fillRect(qx + k * cell, qy + r * cell, cell + 0.3, cell + 0.3);
      font(ctx, 9.5, 700); ctx.fillStyle = T.mute; const cap = 'Quét mã xem chi tiết'; ctx.fillText(cap, qx + (qs - ctx.measureText(cap).width) / 2, qy + qs + 14);
      if (LC.url) links.push({ x: qx, y: qy, w: qs, h: qs, url: LC.url });
    }
  }
  return { overflow: f.overflow, scale: f.s, links };
}

/** Vẽ 1 trang lên canvas với tỉ lệ k (1 = 794×1123) */
export function renderPage(canvas, page, data, theme, imgs, k) {
  canvas.width = Math.round(W * k); canvas.height = Math.round(H * k);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(k, 0, 0, k, 0, 0); ctx.textBaseline = 'alphabetic';
  const T = THEMES[theme] || THEMES.pastel;
  return page === 'one' ? drawOne(ctx, data, T, imgs) : page === 1 ? drawPage1(ctx, data, T, imgs) : drawPage2(ctx, data, T, imgs);
}
