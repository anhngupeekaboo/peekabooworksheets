// Vẽ phiếu A4 lên canvas: xem trước, in và xuất PDF dùng chung một bản vẽ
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

/* ---------------- Bố cục chữ ---------------- */
function words(t) { return String(t).split(/(\s+)/).filter((w) => w.length); }
/** paras: [{runs:[{t,b,i}], bullet, plus, center}] → dòng đã ngắt */
function layout(ctx, paras, width, size, lh) {
  const lines = [];
  for (const p of paras) {
    const ind = (p.ind || 0) * size, indent = ind + (p.mark ? size * (p.mark.length > 1 ? 1.35 : 1) : 0);   /* lùi đầu dòng, chừa chỗ cho dấu */
    const maxW = width - indent;
    let cur = []; let curW = 0; let first = true;
    const push = () => { lines.push({ segs: cur, w: curW, indent, ind, k: p.k, so: p.so, mark: first ? p.mark : '', center: p.center }); cur = []; curW = 0; first = false; };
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
const KIEU = 3, BO = 1;
/* bộ màu phần nhận xét: ten = tên khối, vien = viền khối, chu = đề mục, vach = vạch dọc (mỗi đề mục một màu nếu có nhiều) */
const BANG = { 1: { ten: '#33479C', vien: '#F6C21C', chu: ['#33479C'], vach: ['#F6C21C'] }, 2: { ten: '#B4500A', vien: '#F5931E', chu: ['#B4500A'], vach: ['#F5931E'] },
  3: { ten: '#33479C', vien: '#33479C', chu: ['#B4500A', '#1F7246', '#1F6799'], vach: ['#F5931E', '#3FA37C', '#5BB0E8'] } }[BO], mauMuc = (a, i) => a[(i || 0) % a.length];
/* dấu đầu ý con: '-' gạch, '.' chấm, '+' ý nhỏ hơn, '>' kết luận, còn lại là số thứ tự */
function dau(ctx, d, x, base, size, mau) {
  const y = base - size * 0.32; ctx.save(); ctx.strokeStyle = ctx.fillStyle = mau; ctx.lineWidth = size * 0.11; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath();
  if (d === '.') { ctx.arc(x + size * 0.35, y, size * 0.17, 0, 7); ctx.fill(); }
  else if (d === '-') { ctx.moveTo(x + size * 0.1, y); ctx.lineTo(x + size * 0.55, y); ctx.stroke(); }
  else if (d === '+') { ctx.arc(x + size * 0.35, y, size * 0.16, 0, 7); ctx.lineWidth = size * 0.09; ctx.stroke(); }
  else if (d === '>') { ctx.moveTo(x, y); ctx.lineTo(x + size * 0.62, y); ctx.moveTo(x + size * 0.38, y - size * 0.22); ctx.lineTo(x + size * 0.62, y); ctx.lineTo(x + size * 0.38, y + size * 0.22); ctx.stroke(); }
  else { font(ctx, size, 700); ctx.fillText(d, x, base); }
  ctx.restore();
}
/* đề mục lớn (h1) và đề mục nhỏ (h2) */
function deMuc(ctx, l, x, cy, base, size, lh, ink, mau) {
  const t = l.segs.map((s) => s.t).join(''), to = l.k === 'h1', x0 = x + l.ind; let xt = x0;
  if (to) font(ctx, size * (KIEU === 1 ? 1.2 : 1.08), 800, HEADF); else font(ctx, size, 800);
  if (to && KIEU === 2) { const w = ctx.measureText(t).width + size * 1.1; rrect(ctx, x0, cy + size * (lh - 1.32) / 2 + 1, w, size * 1.34, size * 0.67); ctx.fillStyle = mau; ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillText(t, x0 + size * 0.55, base + size * 0.02 + 1); return; }
  if (to && KIEU === 3) { rrect(ctx, x0, base - size * 0.86, size * 0.3, size * 1.08, size * 0.12); ctx.fillStyle = mauMuc(BANG.vach, l.so); ctx.fill(); xt += size * 0.62; }
  const so = !to && KIEU === 2 && /^(\d+)[.)]\s*(.*)$/.exec(t);
  if (so) { ctx.fillStyle = mau + '2E'; ctx.beginPath(); ctx.arc(x0 + size * 0.6, base - size * 0.34, size * 0.62, 0, 7); ctx.fill(); ctx.fillStyle = ink; const f = ctx.font; font(ctx, size * 0.85, 800); ctx.fillText(so[1], x0 + size * 0.6 - ctx.measureText(so[1]).width / 2, base - size * 0.04); ctx.font = f; ctx.fillText(so[2], x0 + size * 1.5, base); return; }
  ctx.fillStyle = to ? mauMuc(BANG.chu, l.so) : ink; ctx.fillText(t, xt, base);
}
function drawLines(ctx, L, x, y, width, size, lh, color, markColor) {
  let cy = y;
  for (const l of L.lines) {
    let cx = x + l.indent + (l.center ? (width - l.indent - l.w) / 2 : 0);
    const base = cy + size * (lh - 1) / 2 + size * 0.82;
    if (l.k === 'h1' || l.k === 'h2') { deMuc(ctx, l, x, cy, base, size, lh, color, markColor); cy += size * lh + (l.after ? l.after * size : 0); continue; }
    if (l.k && KIEU === 3 && l.ind) { ctx.fillStyle = mauMuc(BANG.vach, l.so); ctx.fillRect(x + size * 0.09, cy - size * 0.1, 2, size * lh + (l.after || 0) * size); }
    if (l.mark) dau(ctx, l.mark, x + l.ind, base, size, l.k ? mauMuc(BANG.chu, l.so) : markColor);
    for (const s of l.segs) { font(ctx, size, s.b ? 700 : 400, BODYF, s.i); ctx.fillStyle = s.b ? (s.color || color) : color; ctx.fillText(s.t, cx, base); cx += s.w; }
    cy += size * lh + (l.after ? l.after * size : 0);
  }
  return cy;
}

/* ---------------- Chuyển nội dung thành đoạn (chỉ định dạng, không đổi chữ) ---------------- */
const lines = (t) => String(t || '').split('\n').map((s) => s.trim()).filter(Boolean);
const hoa = (t) => (t.match(/\p{L}/gu) || []).length > 3 && t === t.toUpperCase();
/* tách đề mục lớn (dòng "# "), đề mục nhỏ, ý con và ý nhỏ hơn; trong một mục, đã có ý gạch đầu dòng thì mọi ý đều có dấu */
export function feedbackParas(text) {
  const R = lines(text).map((ln) => {
    if (/^# /.test(ln)) return { k: 'h1', t: ln.slice(2) };
    const t = ln.replace(/\*\*/g, '').trim(), mt = /^[-–=]+>\s*(.*)$/.exec(t); if (mt) return { k: 'li', mark: '>', t: mt[1] };
    const m = /^([-•*●▪–+])\s*(.*)$/.exec(t), b = m ? m[2] : t, so = /^(\d{1,2}[.)])\s*(.*)$/.exec(b), ten = b.replace(/\s*[:：]\s*$/, '');
    if (b.length <= 48 && /\p{L}/u.test(b) && (hoa(b) || ten !== b)) return { k: 'h2', t: ten };
    return so ? { k: 'li', mark: so[1], t: so[2] } : { k: m ? 'li' : 'p', mark: m ? (m[1] === '+' ? '+' : KIEU === 1 ? '-' : KIEU === 2 ? '.' : '') : '', t: b };
  }).filter((p) => p.t);
  let muc = [], h1 = 0, h2 = 0, so = -1; const nhom = []; R.forEach((p) => { if (/^h/.test(p.k)) nhom.push(muc = []); else { if (!nhom.length) nhom.push(muc); muc.push(p); } });
  nhom.forEach((g) => { if (g.some((p) => p.k === 'li' && !/\d/.test(p.mark))) g.forEach((p) => { if (p.k === 'p') { p.k = 'li'; p.mark = KIEU === 1 ? '-' : KIEU === 2 ? '.' : ''; } }); });
  return R.map((p, i) => {
    if (p.k === 'h1') { h1 = 1; h2 = 0; so++; } if (p.k === 'h2') h2 = 1;
    const sau = R[i + 1], lui = h1 ? 0.8 : 0, ind = p.k === 'h1' ? 0 : p.k === 'h2' ? lui : (h1 ? 0.8 : 0) + (h2 ? 0.7 : 0) + (p.mark === '+' ? 1 : 0);
    const lab = p.k === 'li' && /^((?:[^:：()]|\([^()]*\)){1,40}[:：])(\s*)(.+)$/.exec(p.t);
    return { k: p.k, so: Math.max(0, so), mark: p.mark || '', ind, runs: lab ? [{ t: lab[1], b: true }, { t: ' ' + lab[3] }] : [{ t: p.t, b: /^h/.test(p.k) }], after: !sau ? 0 : sau.k === 'h1' ? 0.4 : sau.k === 'h2' ? 0.25 : p.k === 'h1' ? (KIEU === 2 ? 0.16 : 0.06) : KIEU === 3 ? 0.26 : 0.16 };
  });
}

function card(ctx, x, y, w, h, T, color) {
  ctx.save(); ctx.shadowColor = 'rgba(120,60,90,0.08)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
  rrect(ctx, x, y, w, h, 18); ctx.fillStyle = T.paper; ctx.fill(); ctx.restore();
  rrect(ctx, x, y, w, h, 18); ctx.lineWidth = 1.6; ctx.strokeStyle = color + '66'; ctx.stroke();
  ctx.save(); rrect(ctx, x, y, w, h, 18); ctx.clip(); ctx.fillStyle = color; ctx.fillRect(x, y, w, 5); ctx.restore();
}

/** Hàng điểm danh: mỗi buổi một ô ngày; chưa có điểm danh từng buổi thì chỉ ghi số buổi cô nhập */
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

function footerText(stu, c) {
  const who = [stu.nickname, stu.name].filter(Boolean).join(' – ');
  return `Peekaboo English Center${c.class ? ' · ' + c.class : ''}${who ? ' · Phiếu của ' + who : ''}`;
}

/* ---------------- Phiếu gọn một trang A4 ----------------
   Đầu phiếu, điểm danh, bài tập và nội dung học thu gọn; phần còn lại dành hết cho nhận xét.
   A4 rộng 794 đơn vị nên 1 đơn vị = 0,75 pt. */
const X1 = 32, CW1 = W - 64, PG = 12, LG = 1.32, NG = 22, TO = 16;   /* TO: cỡ chữ nhận xét lớn nhất (pt) */
const doan = (ctx, t, w, size, lh = 1.3) => layout(ctx, String(t || '').split('\n').map((x) => x.trim()).filter(Boolean).map((x) => ({ runs: [{ t: x }] })), w, size, lh);
/* chiều cao; ve = true thì vẽ luôn */
function dauGon(ctx, data, T, imgs, ve) {
  if (!ve) return 98; const st = data.student, c = data.common; rrect(ctx, 24, 16, W - 48, 74, 20); ctx.fillStyle = T.head; ctx.fill();
  if (imgs.logo) ctx.drawImage(imgs.logo, 38, 53 - 41 * imgs.logo.height / imgs.logo.width, 82, 82 * imgs.logo.height / imgs.logo.width);
  const vua = (t, w, to, nho, f) => { let z = to; do font(ctx, z, 800, f); while (ctx.measureText(t).width > w && (z -= 0.5) > nho); return t; };
  if (imgs.mascot1) ctx.drawImage(imgs.mascot1, 384, 42, 42, 42 * imgs.mascot1.height / imgs.mascot1.width);
  font(ctx, 10, 800); ctx.fillStyle = T.headDeep || T.deep; ctx.fillText('PEEKABOO ENGLISH CENTER · MONTHLY REPORT CARD', 134, 36);
  ctx.fillStyle = T.headInk || T.ink; ctx.fillText(vua(String(st.nickname || st.name || ''), 236, 27, 14, HEADF), 134, 62); ctx.fillStyle = T.headMute || T.mute; ctx.fillText(vua(st.nickname ? String(st.name || '') : '', 236, 13, 9), 134, 80);
  [['CLASS', c.class], ['TEACHER', c.teacher], ['DAY', [c.day, c.time].filter(Boolean).join(', ')], ['TOPIC', c.topic]].filter(([, v]) => v).forEach(([l, v], n) => {
    const x = 442 + (n % 2) * 164, y = 50 + Math.floor(n / 2) * 26; font(ctx, 9, 800); ctx.fillStyle = T.headMute || T.mute; ctx.fillText(l, x, y - 11); ctx.fillStyle = T.headInk || T.ink; const t = String(v).replace(/\s*\n\s*/g, ' '); vua(t, 154, 12.5, 9); let z = t; while (ctx.measureText(z).width > 154) z = z.replace(/…$/, '').slice(0, -1).replace(/[\s·,:-]+$/, '') + '…'; ctx.fillText(z, x, y + 1);
  });
  return 98;
}
function ddGon(ctx, a, T, y, ve) {
  if (!a) return 0; const co = a.days && a.days.length, L = co ? null : doan(ctx, a.chu, CW1 - 270, 12), h = co ? 46 : Math.max(32, L.h + 14); if (!ve) return h;
  card(ctx, X1, y, CW1, h, T, BANG.vien); font(ctx, 13, 800, HEADF); ctx.fillStyle = T.ink; ctx.fillText('ATTENDANCE', X1 + PG, y + h / 2 + 7); font(ctx, 13, 800); ctx.fillStyle = BANG.ten; ctx.fillText(a.tong || '', X1 + 112, y + h / 2 + 7);
  if (!co) { drawLines(ctx, L, X1 + 200, y + 10, CW1 - 270, 12, 1.3, T.ink, T.ok); return h; }
  const b = (CW1 - 212) / Math.max(8, a.days.length); a.days.forEach((d, i) => { const x = X1 + 200 + b * (i + 0.5), r = 8.5; dauDD(ctx, x, y + 17, r, d.k === 'v' && d.bu ? 'p' : d.k); font(ctx, 9.5, 700); ctx.fillStyle = T.ink; const t = d.d; ctx.fillText(t, x - ctx.measureText(t).width / 2, y + 38); });
  return h;
}
function btGon(ctx, st, T, y, ve) {
  const ws = (st.parts && st.parts.worksheets) || [], g = Math.ceil(ws.length / 2), tuan = (a) => a.map((w) => w.label.replace(/^Week/, 'Tuần') + ': ' + (w.value || '–')).join('\n'), dai = ws.some((w) => String(w.value || '').length > 12);
  const o = (dai ? [['WORKSHEETS', tuan(ws), 1.5]] : [['WORKSHEETS', tuan(ws.slice(0, g)), 0.72], ['', tuan(ws.slice(g)), 0.72]]).concat([['WORKBOOK', st.workbook || '–', 1], ['SHADOWING', String(st.shadowing || '–').replace(/^- /gm, ''), 1.1], ['VIDEO', st.video || '–', 1.3]]);
  const tong = o.reduce((a, x) => a + x[2], 0); let x0 = X1 + PG; o.forEach((x) => { x.w = (CW1 - PG * 2) * x[2] / tong; x.x = x0; x0 += x.w; x.L = doan(ctx, x[1], x.w - 12, 11.5); });
  const h = Math.max(...o.map((x) => x.L.h)) + 36; if (!ve) return h;
  card(ctx, X1, y, CW1, h, T, BANG.vien); o.forEach((x, i) => { font(ctx, 12, 800, HEADF); ctx.fillStyle = T.deep; ctx.fillText(x[0], x.x, y + 22); drawLines(ctx, x.L, x.x, y + 27, x.w - 12, 11.5, 1.3, T.ink, T.deep); if (i && x[0]) { ctx.strokeStyle = T.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x.x - 8, y + 12); ctx.lineTo(x.x - 8, y + h - 8); ctx.stroke(); } });
  return h;
}
/* điểm thi thử: một hàng, mỗi kĩ năng một ô */
function mtGon(ctx, m, T, y, ve) {
  if (!m) return 0; const L = m.gy ? doan(ctx, 'Gợi ý: ' + m.gy, CW1 - PG * 2, 11.5) : null, h = 40 + (L ? L.h + 6 : 0); if (!ve) return h;
  card(ctx, X1, y, CW1, h, T, BANG.vien); font(ctx, 13, 800, HEADF); ctx.fillStyle = T.ink; ctx.fillText('MOCK TEST', X1 + PG, y + 26);
  const o = m.rows.map((r) => [r[0] + ' ' + r[1] + '/' + r[2], r[3]]).concat(m.tong == null ? [] : [['Tổng', m.tong]]), w = (CW1 - 112) / o.length;
  o.forEach(([t, pt], i) => { const x = X1 + 100 + i * w; font(ctx, 12, 700); ctx.fillStyle = T.ink; ctx.fillText(t, x, y + 26); const a = ctx.measureText(t).width; font(ctx, 13.5, 800, HEADF); ctx.fillStyle = pt >= 80 ? '#0B6B3A' : '#9A3A05'; ctx.fillText(pt + '%', x + a + 6, y + 26); });
  if (L) drawLines(ctx, L, X1 + PG, y + 36, CW1 - PG * 2, 11.5, 1.3, T.ink, T.deep); return h;
}
function ndGon(ctx, LC, T, y, links, ve) {
  if (!LC) return 0; const h = 102; if (!ve) return h; const q = LC.qr, qs = q ? 84 : 0, w = (CW1 - PG * 2 - (qs ? qs + 12 : 0)) / 3;
  card(ctx, X1, y, CW1, h, T, BANG.vien); font(ctx, 13, 800, HEADF); ctx.fillStyle = T.ink; ctx.fillText('LESSON CONTENT', X1 + PG, y + 23); font(ctx, 10.5, 700); ctx.fillStyle = T.mute; ctx.fillText('Nội dung học trong tháng' + (q ? ' · quét mã để xem chi tiết' : ''), X1 + 142, y + 22);
  LC.items.forEach((it, i) => {
    const x = X1 + PG + i * w; font(ctx, 11.5, 800); ctx.fillStyle = BANG.ten; ctx.fillText(it.title, x, y + 41);
    const L = layout(ctx, [{ runs: [{ t: it.text || '–' }] }], w - 12, 10.5, 1.28).lines, l3 = L.slice(0, 3); if (L.length > 3) { const g = l3[2].segs, d = g[g.length - 1]; l3[2] = { ...l3[2], segs: [...g.slice(0, -1), { ...d, t: d.t.replace(/[,;:\s]+$/, '') + '…' }] }; }
    drawLines(ctx, { lines: l3 }, x, y + 46, w - 12, 10.5, 1.28, T.ink, T.deep); if (it.url) links.push({ x, y: y + 28, w: w - 8, h: h - 32, url: it.url });
  });
  if (q) { const x = X1 + CW1 - PG - qs, y0 = y + 11, n = q.length, e = qs / n; ctx.fillStyle = '#fff'; ctx.fillRect(x - 3, y0 - 1, qs + 6, qs + 4); ctx.fillStyle = '#1d2340'; for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (q[r][k]) ctx.fillRect(x + k * e, y0 + r * e, e + 0.3, e + 0.3); if (LC.url) links.push({ x, y: y0, w: qs, h: qs, url: LC.url }); }
  return h;
}
/* xếp phiếu với cỡ chữ pt: mỗi trang là các khối nhận xét kèm vị trí; khối dài thì cắt theo dòng, mỗi phần ít nhất 2 dòng */
function xep(ctx, data, T, imgs, pt, tach, bot = 0) {
  const st = data.student, G = 7, size = pt / 0.75, dau = dauGon(ctx, data, T, imgs, false), day = H - 26, vo = NG + PG + 8, cao = (l) => size * LG + (l.after ? l.after * size : 0);
  let y = dau; [ddGon(ctx, st.att, T, y, false), btGon(ctx, st, T, y, false), mtGon(ctx, st.mock, T, y, false)].forEach((h) => { if (h) y += h + G; });
  const tr = [{ y, k: [] }], cuoi = () => tr[tr.length - 1], moi = () => tr.push({ y: dau, k: [] });
  [['PRESENTATION', 'Nhận xét phần thuyết trình', BANG.ten, st.presentation], ['TEACHER’S FEEDBACK', 'Nhận xét của giáo viên', BANG.ten, st.feedback]].forEach((x) => {
    if (!x[3]) return; if (tach && x[3] === st.feedback && tr.length === 1 && cuoi().k.length) moi(); let L = layout(ctx, feedbackParas(x[3]), CW1 - PG * 2, size, LG).lines, tiep = false;
    while (L.length) {
      const t = cuoi(), cho = day - (tr.length > 1 ? 0 : bot) - t.y - vo; let n = 0, h = 0; while (n < L.length && h + cao(L[n]) <= cho) h += cao(L[n++]);
      if (n < L.length && L.length - n < 2) n--; while (n < L.length && n > 1 && /^h/.test(L[n - 1].k || '')) n--;
      if (n < Math.min(2, L.length) && t.k.length) { moi(); continue; }
      n = Math.max(1, n); h = L.slice(0, n).reduce((a, l) => a + cao(l), 0) + vo;
      t.k.push({ y: t.y, h, x, tiep, lines: L.slice(0, n), size }); t.y += h + G; L = L.slice(n); tiep = true;
    }
  });
  if (data.content) { const h = ndGon(ctx, data.content, T, 0, [], false); if (cuoi().y + h > day + 1) moi(); cuoi().nd = h; cuoi().y += h + G; }
  tr.forEach((t) => { t.du = Math.max(0, day - t.y + G); }); return tr;
}
/* logo chìm, vẽ sau cùng để nền ô không che */
function chim(ctx, imgs) { if (!imgs.chim) return; const w = 560, h = w * imgs.chim.height / imgs.chim.width; ctx.save(); ctx.globalAlpha = 0.09; ctx.translate(W / 2, H / 2); ctx.rotate(-0.35); ctx.drawImage(imgs.chim, -w / 2, -h / 2, w, h); ctx.restore(); }
/* trang còn dư chỗ: giãn dòng tới 1.75, còn lại (du) chia vào các khối */
function gian(t) { const dong = t.k.reduce((a, o) => a + o.lines.length * o.size, 0), lg = dong ? Math.min(1.75, LG + t.du / dong) : LG; return { lg, du: t.du - (lg - LG) * dong }; }
/* trả về mỗi trang một canvas, canvas.links là các vùng bấm được trong PDF, canvas.pt là cỡ chữ nhận xét.
   Chữ to nhất (tối đa TO pt) còn vừa một trang; nhận xét dài thì in hai mặt, chữ chia đều cho kín giấy */
export const MOT = 350;   /* nhận xét tới 350 chữ: phiếu 1 trang, dài hơn: phiếu 2 trang */
export const demChu = (st) => (((st.presentation || '') + '\n' + String(st.feedback || '').replace(/^# .*$/gm, '')).match(/[\p{L}\d]+(?:[^\s]*[\p{L}\d])?/gu) || []).length;
export function renderAll(data, theme, imgs, k) {
  const T = THEMES[theme] || THEMES.pastel, st = data.student, c = data.common, thu = document.createElement('canvas').getContext('2d');
  const thuXep = (pt, tach, bot) => xep(thu, data, T, imgs, pt, tach, bot), vua = (n, nho) => { for (let pt = TO; pt >= nho; pt -= 0.25) if (thuXep(pt).length <= n) return pt; return 0; };
  /* data.trang = 1 hoặc 2 là người in tự chọn loại phiếu; không chọn thì theo số chữ, quá MOT chữ mà một trang vẫn được 12,5 pt thì giữ một trang */
  let pt0 = 0, pt = data.trang === 2 ? 0 : vua(1, 7), tr;
  if (pt && (data.trang === 1 || demChu(st) <= MOT || pt >= 12.5)) tr = thuXep(pt);
  else {
    /* hai mặt đầy đều nhau: ưu tiên mặt trước thuyết trình, mặt sau nhận xét của giáo viên; lệch quá thì ngắt ở giữa phần dài */
    pt = vua(2, 7) || 11; const lech = (x) => (x.length === 2 ? Math.max(...x.map((t) => gian(t).lg)) - Math.min(...x.map((t) => gian(t).lg)) + Math.max(...x.map((t) => gian(t).du)) / 400 : 9);
    let tot = 9; for (let p = pt; p >= Math.max(7, pt - 3); p -= 0.25) for (const [tach, bot] of [[true, 0], ...Array.from({ length: 24 }, (_, i) => [false, i * 25])]) { const x = thuXep(p, tach, bot), ngat = x.length === 2 && x[1].k[0] && x[1].k[0].tiep, le = ngat && [x[0].k[x[0].k.length - 1], x[1].k[0]].some((o) => o && o.lines.length < 4), d = lech(x) + (le ? 0.6 : ngat ? 0.2 : 0) + (pt - p) * 0.09; if (d < tot) { tot = d; tr = x; pt0 = p; } }
    if (tr) pt = pt0; else tr = thuXep(pt);
  }
  return tr.map((t, i) => {
    const cv = document.createElement('canvas'), ctx = cv.getContext('2d'); cv.width = Math.round(W * k); cv.height = Math.round(H * k); ctx.setTransform(k, 0, 0, k, 0, 0); ctx.textBaseline = 'alphabetic'; cv.links = []; cv.pt = pt; cv.lg = gian(t).lg; cv.du = gian(t).du;
    ctx.fillStyle = T.bg; ctx.fillRect(0, 0, W, H); let y = dauGon(ctx, data, T, imgs, true);
    if (!i) [(v) => ddGon(ctx, st.att, T, y, v), (v) => btGon(ctx, st, T, y, v), (v) => mtGon(ctx, st.mock, T, y, v)].forEach((f) => { const h = f(true); if (h) y += h + 7; });
    /* trang còn dư chỗ: giãn dòng trước, phần còn lại chia cho các khối để phiếu đầy trang */
    const { lg, du } = gian(t), them = t.k.length ? du / t.k.length : 0; let day = t.k.length ? t.k[0].y : 98;
    t.k.forEach((o) => {
      const gian = (lg - LG) * o.lines.length * o.size, h = o.h + gian + them, [ten, sub, mau] = o.x; card(ctx, X1, day, CW1, h, T, BANG.vien); font(ctx, 14, 800, HEADF); ctx.fillStyle = mau; ctx.fillText(ten, X1 + PG, day + 24); const w = ctx.measureText(ten).width;
      font(ctx, 11, 700); ctx.fillStyle = T.mute; ctx.fillText(sub + (o.tiep ? ' (tiếp theo)' : ''), X1 + PG + w + 8, day + 23); drawLines(ctx, { lines: o.lines }, X1 + PG, day + NG + 9 + Math.min(16, them / 2), CW1 - PG * 2, o.size, lg, T.ink, mau); day += h + 7;
    });
    if (t.nd) ndGon(ctx, data.content, T, day, cv.links, true);
    font(ctx, 10, 600); ctx.fillStyle = T.mute; ctx.fillText(footerText(st, c), X1, H - 9); if (tr.length > 1) { const v = 'Trang ' + (i + 1) + '/' + tr.length; ctx.fillText(v, W - X1 - ctx.measureText(v).width, H - 9); }
    chim(ctx, imgs); return cv;
  });
}
