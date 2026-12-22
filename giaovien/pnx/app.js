// Phiếu nhận xét hằng tháng trên cổng giáo viên.
// Nội dung học lấy sẵn từ templates.json (theo level + chủ đề), Worksheets lấy từ sheet THỐNG KÊ,
// giáo viên ghi nhận xét, bấm Lưu (về tab "📝 Phiếu nhận xét"), xuất PDF bằng bản vẽ của Report Card Designer.
import { renderPage } from './render.js';
import { makePdf } from './pdfwriter.js';

const EP = 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec';
const $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search);
const LOP = (Q.get('lop') || '').trim(), LEVEL = (Q.get('level') || '').trim().toUpperCase(), DAYS = Q.get('days') || '', BUOI = +Q.get('buoi') || 0;
let cred = null;
try { cred = JSON.parse(sessionStorage.getItem('pk-portal') || 'null'); } catch (e) {}
if (!cred || !LOP) location.replace('./');
const GV = cred ? cred[0] : '';
$('ttl').textContent = 'Phiếu nhận xét · ' + LOP;

const vnKey = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'D').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim();
const post = (o) => fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: cred[0], pw: cred[1], lop: LOP }, o)) }).then((r) => r.json());
const status = (t, cls) => { const s = $('st'); s.textContent = t; s.className = cls || 'muted'; };
function el(t, a, kids) {
  const e = document.createElement(t);
  for (const k in a || {}) { if (k === 'on') for (const ev in a.on) e.addEventListener(ev, a.on[ev]); else if (k in e && k !== 'list') e[k] = a[k]; else e.setAttribute(k, a[k]); }
  (kids || []).forEach((c) => e.append(c));
  return e;
}

/* ---------- tháng ---------- */
const now = new Date();
for (let i = 0; i < 3; i++) {
  const d = new Date(now.getFullYear(), now.getMonth() - i, 1), v = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  $('thang').append(el('option', { value: v, textContent: 'Tháng ' + (d.getMonth() + 1) + '/' + d.getFullYear() }));
}

/* ---------- dữ liệu ---------- */
const FIELDS = [
  ['attendance', 'Điểm danh (VD: 7/8)', 'input'], ['workbook', 'Workbook', 'input'],
  ['listening', 'Shadowing – Listening (Zalo)', 'input'], ['kidsaz', 'Shadowing – Kids A-Z', 'input'],
  ['presentation', 'Nhận xét thuyết trình', 'textarea'], ['behaviour', 'Thái độ (Behaviour)', 'textarea'],
  ['language', 'Khả năng ngôn ngữ (Language ability)', 'textarea'], ['assistance', 'Hướng hỗ trợ (Assistance)', 'textarea'],
];
let TPL = {}, D = null, WS = { weeks: [], students: {} }, cur = 0, dirty = false, thang = '';
const newStu = (name, nickname) => { const s = { name: name || '', nickname: nickname || '', ws: [] }; FIELDS.forEach(([k]) => { s[k] = ''; }); return s; };
const topics = () => TPL[LEVEL] || [];
const topicFor = (n) => topics().find((t) => n >= t.from && n <= t.to) || topics()[0];

function wsText(c) { return c ? c.n + ' bài online' + (c.pct != null ? ' · đúng ' + c.pct + '%' : '') : ''; }
function fillWs(force) {
  // điền cột Worksheets từ thống kê; ô giáo viên đã sửa tay thì giữ (trừ khi bấm cập nhật lại)
  const seen = new Set(D.students.map((s) => vnKey(s.name)));
  Object.values(WS.students).forEach((x) => { if (!seen.has(vnKey(x.name))) { D.students.push(newStu(x.name, x.nick)); seen.add(vnKey(x.name)); } });
  D.weeks = WS.weeks.length ? WS.weeks : D.weeks || ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
  D.students.forEach((s) => {
    const x = WS.students[vnKey(s.name)];
    if (!s.nickname && x && x.nick) s.nickname = x.nick;
    D.weeks.forEach((_, i) => { if (force || !s.ws[i]) s.ws[i] = wsText(x && x.w[i]); });
  });
}

async function load() {
  thang = $('thang').value; status('Đang tải phiếu tháng ' + thang.slice(5) + '…');
  const [tpl, j] = await Promise.all([TPL[LEVEL] ? TPL : fetch('pnx/templates.json').then((r) => r.json()).catch(() => ({})), post({ type: 'pnx_load', thang })]).catch((e) => [null, { ok: false, error: 'Không kết nối được máy chủ.' }]);
  if (tpl) TPL = tpl;
  if (!j.ok) { status(j.error === 'missing name' ? 'Máy chủ chưa cập nhật bản mới (Apps Script). Cô báo quản lý cập nhật giúp nhé.' : (j.error || 'Lỗi tải phiếu'), 'bad'); if (/mật khẩu/.test(j.error || '')) setTimeout(() => location.replace('./'), 1500); return; }
  WS = j.ws || WS;
  let msg = '';
  if (j.saved) { D = j.saved; msg = 'Đã mở phiếu đã lưu.'; }
  else {
    const t = short(topicFor(BUOI) || {});
    // học sinh: danh sách lớp đang học (DS HS) + các bé của phiếu tháng trước
    const seen = new Set(), list = [];
    (j.roster || []).concat(j.prevStudents || []).forEach((s) => { const k = vnKey(s.name); if (s.name && !seen.has(k)) { seen.add(k); list.push(newStu(s.name, s.nickname)); } });
    D = { common: { class: LOP, teacher: GV, day: DAYS, time: '', topic: t.topic || '', vocabulary: t.vocabulary || '', grammar: t.grammar || '', presentation: t.presentation || '' },
      students: list, weeks: [] };
    msg = topics().length ? 'Phiếu mới: nội dung học điền sẵn theo lesson plan (chủ đề ' + (t.topic || '') + '), cô sửa được.' : 'Phiếu mới: level này chưa có mẫu nội dung, cô điền phần nội dung học giúp em nhé.';
  }
  // phiếu cô ghi trên Drive mới hơn bản web → lấy nội dung Drive
  const dr = j.drive;
  if (dr && dr.students && dr.students.length && (!j.saved || dr.updated > (j.savedAt || 0))) { mergeDrive(dr); dirty = true; msg = 'Đã cập nhật từ phiếu Drive (' + dr.file + ' · tab ' + dr.tab + ', sửa lúc ' + new Date(dr.updated).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }) + '). Cô bấm Lưu để giữ trên web.'; }
  else if (dr && dr.tab) msg += ' Phiếu Drive tab ' + dr.tab + ' đã có trên web.';
  status(msg, 'ok'); driveLink(dr);
  D.students.forEach((s) => { s.ws = s.ws || []; FIELDS.forEach(([k]) => { if (s[k] == null) s[k] = ''; }); });
  fillWs(false);
  if (!D.students.length) D.students.push(newStu());
  cur = 0; dirty = dirty || !j.saved; draw(); preview();
}

/* nội dung bài học từ lesson plan: ghi ngắn gọn – từ vựng gộp theo DAY, bỏ dòng trống, bài mẫu giữ các câu chính */
function short(t) {
  if (!t || !t.topic) return t || {};
  const lines = (x) => String(x || '').split('\n').map((l) => l.trim()).filter(Boolean);
  const voc = []; let cur = null;
  lines(t.vocabulary).forEach((l) => { if (/^DAY\s*\d/i.test(l)) { cur = [l.toUpperCase() + ':']; voc.push(cur); } else { if (!cur) { cur = []; voc.push(cur); } cur.push(l.replace(/[.…]+$/, '')); } });
  const pres = lines(t.presentation), keep = pres.length > 8 ? pres.slice(0, 6).concat('…', pres.slice(-1)) : pres;
  return { topic: t.topic, vocabulary: voc.map((g) => { const head = g[0].endsWith(':') ? g[0] + ' ' : '', it = head ? g.slice(1) : g, sent = it.filter((x) => x.split(' ').length > 3).length > it.length / 2; return head + (sent && it.length > 2 ? it.slice(0, 2).join('; ') + '; …' : it.join(', ')); }).join('\n'), grammar: lines(t.grammar).join('\n'), presentation: keep.join('\n') };
}
/* gộp phiếu Drive vào phiếu web: ô Drive có chữ thì lấy, khớp bé theo họ tên hoặc nickname */
function mergeDrive(dr) {
  const c = D.common; Object.entries(dr.common || {}).forEach(([k, v]) => { if (v && k in c) c[k] = v; });
  dr.students.forEach((x) => {
    let s = D.students.find((y) => vnKey(y.name) === vnKey(x.name) || (x.nickname && vnKey(y.nickname) === vnKey(x.nickname)));
    if (!s) { s = newStu(x.name, x.nickname); D.students.push(s); }
    if (!s.nickname && x.nickname) s.nickname = x.nickname;
    FIELDS.forEach(([k]) => { if (x[k]) s[k] = x[k]; });
    (x.ws || []).forEach((v, i) => { if (v) s.ws[i] = v; });
  });
}
function driveLink(dr) {
  let a = document.getElementById('pnx-drive');
  if (!dr || !dr.url) { if (a) a.remove(); return; }
  if (!a) { a = el('a', { id: 'pnx-drive', class: 'btn sm', target: '_blank', rel: 'noopener', style: 'text-decoration:none' }); $('save').after(a); }
  a.href = dr.url; a.textContent = 'Phiếu nhận xét (Drive)';
}

/* ---------- form ---------- */
function bind(obj, key, kind, label, rows) {
  const inp = el(kind, { value: obj[key] || '', on: { input: (e) => { obj[key] = e.target.value; touch(); } } });
  if (rows) inp.rows = rows;
  return el('label', {}, [label, inp]);
}
function draw() {
  const f = $('form'); f.textContent = '';
  const c = D.common, ts = topics();
  const tsel = el('select', { on: { change: (e) => {
    const t = ts.find((x) => x.topic === e.target.value); if (!t) return;
    if ((c.vocabulary || c.grammar || c.presentation) && !confirm('Thay nội dung học bằng mẫu chủ đề ' + t.topic + '?')) { e.target.value = c.topic; return; }
    Object.assign(c, { topic: t.topic, vocabulary: t.vocabulary, grammar: t.grammar, presentation: t.presentation }); touch(); draw();
  } } }, [el('option', { value: '', textContent: ts.length ? '– Mẫu chủ đề –' : 'Chưa có mẫu cho ' + LEVEL })].concat(ts.map((t) => el('option', { value: t.topic, textContent: t.topic + ' (Day ' + t.from + '–' + t.to + ')' }))));
  tsel.value = ts.some((t) => t.topic === c.topic) ? c.topic : '';
  f.append(el('div', { class: 'card' }, [
    el('h2', { textContent: '📚 Nội dung học chung' }),
    el('div', { class: 'row' }, [bind(c, 'class', 'input', 'Lớp'), bind(c, 'teacher', 'input', 'Giáo viên'), bind(c, 'day', 'input', 'Lịch học'), bind(c, 'time', 'input', 'Giờ học')]),
    el('div', { class: 'row' }, [el('label', {}, ['Mẫu chủ đề', tsel]), bind(c, 'topic', 'input', 'Topic')]),
    bind(c, 'vocabulary', 'textarea', 'Vocabulary', 5), bind(c, 'grammar', 'textarea', 'Grammar', 5), bind(c, 'presentation', 'textarea', 'Presentation (bài mẫu)', 6),
  ]));
  const list = el('div', { class: 'card' }, [
    el('h2', { textContent: '👧 Nhận xét từng bé (' + D.students.length + ')' }),
    el('div', { class: 'bar' }, [
      el('button', { class: 'btn sm', textContent: '+ Thêm bé', on: { click: () => { D.students.push(newStu()); cur = D.students.length - 1; fillWs(false); touch(); draw(); } } }),
      el('button', { class: 'btn sm', textContent: '↻ Lấy lại Worksheets từ thống kê', on: { click: () => { fillWs(true); touch(); draw(); } } }),
    ]),
    el('p', { class: 'muted', textContent: 'Worksheets tự điền từ bài các bé làm online (sheet THỐNG KÊ, khớp theo họ tên). Cô sửa tay được.' }),
  ]);
  D.students.forEach((s, i) => {
    const on = i === cur;
    const head = el('h3', { on: { click: () => { cur = i; draw(); preview(); } } }, [(on ? '▾ ' : '▸ ') + (i + 1) + '. ' + ([s.nickname, s.name].filter(Boolean).join(' – ') || 'Bé mới'),
      el('button', { class: 'x', textContent: '✕ Xoá', on: { click: (e) => { e.stopPropagation(); if (confirm('Xoá ' + (s.name || 'bé này') + ' khỏi phiếu?')) { D.students.splice(i, 1); cur = 0; touch(); draw(); preview(); } } } })]);
    const box = el('div', { class: 'stu' + (on ? ' on' : '') }, [head]);
    if (on) {
      box.append(el('div', { class: 'row' }, [bind(s, 'name', 'input', 'Họ tên'), bind(s, 'nickname', 'input', 'Nickname')]));
      box.append(el('label', {}, ['Worksheets theo tuần']), el('div', { class: 'wk' }, D.weeks.map((w, k) => bind(s.ws, k, 'input', w.replace(/\s*\(.*\)/, '')))));
      FIELDS.forEach(([k, lab, kind]) => box.append(bind(s, k, kind, lab, kind === 'textarea' ? 3 : 0)));
    }
    list.append(box);
  });
  f.append(list);
  const who = $('who'); who.textContent = '';
  D.students.forEach((s, i) => who.append(el('option', { value: i, textContent: (i + 1) + '. ' + ([s.nickname, s.name].filter(Boolean).join(' – ') || 'Bé mới') })));
  who.value = cur;
}

/* ---------- lưu ---------- */
let pvT = 0;
function touch() { dirty = true; status('Chưa lưu…'); try { localStorage.setItem('pnx-' + LOP + '-' + thang, JSON.stringify(D)); } catch (e) {} clearTimeout(pvT); pvT = setTimeout(preview, 600); }
async function save() {
  status('Đang lưu…');
  const j = await post({ type: 'pnx_save', thang, data: D }).catch(() => ({ ok: false, error: 'Không kết nối được máy chủ.' }));
  if (j.ok) { dirty = false; status('✔ Đã lưu lúc ' + j.at, 'ok'); } else status('✘ ' + (j.error || 'Lưu không được'), 'bad');
}
$('save').addEventListener('click', save);
setInterval(() => { if (dirty && D) save(); }, 60000);
window.addEventListener('beforeunload', (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });
$('thang').addEventListener('change', () => { if (dirty && !confirm('Phiếu tháng này chưa lưu. Vẫn đổi tháng?')) return; load(); });
$('who').addEventListener('change', (e) => { cur = +e.target.value; draw(); preview(); });

/* ---------- xem trước & PDF (bản vẽ của Report Card Designer) ---------- */
const imgs = {};
const loadImg = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
const assets = (async () => {
  const faces = [new FontFace('RCHead', 'url(pnx/fonts/montserrat.woff)', { weight: '100 900' }), new FontFace('RCBody', 'url(pnx/fonts/fira-regular.woff)', { weight: '400' }),
    new FontFace('RCBody', 'url(pnx/fonts/fira-semibold.woff)', { weight: '600 900' }), new FontFace('RCBody', 'url(pnx/fonts/fira-italic.woff)', { weight: '400', style: 'italic' })];
  await Promise.all(faces.map((x) => x.load().then((ff) => document.fonts.add(ff)).catch(() => null)));
  await Promise.race([Promise.all(['800 20px "Baloo 2"', '400 14px "Nunito"', '700 14px "Nunito"'].map((x) => document.fonts.load(x, 'Aă').catch(() => null))), new Promise((r) => setTimeout(r, 3500))]);
  const [logo, m1, m2, m3] = await Promise.all(['logo', 'glasses', 'happy', 'laugh'].map((n) => loadImg('pnx/img/' + n + '.webp')));
  Object.assign(imgs, { logo, mascot1: m1, mascot2: m2, mascot3: m3 });
})();
/* ---------- ô "Nội dung học" cuối phiếu: link tới trang chi tiết noidung/<level>/<unit>.html ---------- */
const qrLib = new Promise((ok) => { if (window.qrcode) return ok(window.qrcode); const sc = document.createElement('script'); sc.src = 'pnx/vendor/qrcode.js'; sc.onload = () => ok(window.qrcode); sc.onerror = () => ok(null); document.head.append(sc); });
let QR = null; qrLib.then((q) => { QR = q; });
function contentUrl() {
  const ts = topics(); if (!ts.length) return '';
  const key = vnKey(D.common.topic);
  let i = ts.findIndex((t) => vnKey(t.topic) === key);
  if (i < 0) i = ts.indexOf(topicFor(BUOI));
  return new URL('../noidung/' + LEVEL.toLowerCase().replace(/\s+/g, '-') + '/' + (i + 1) + '.html', location.href).href;
}
function qrMatrix(url) {
  if (!QR || !url) return null;
  try { const q = QR(0, 'M'); q.addData(url); q.make(); const n = q.getModuleCount(); return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, k) => q.isDark(r, k))); } catch (e) { return null; }
}
function contentBox(c) {
  const url = contentUrl(); if (!url) return null;
  const vocab = String(c.vocabulary || '').split('\n').map((x) => x.trim()).filter((x) => x && !/^DAY\b/i.test(x)).join(', ');
  const gram = String(c.grammar || '').split('\n').map((x) => x.trim()).filter(Boolean).slice(0, 4).join(' · ');
  const pres = String(c.presentation || '').split('\n').map((x) => x.trim()).filter(Boolean).slice(0, 2).join(' ');
  return { url, qr: qrMatrix(url), items: [
    { title: 'Nội dung bài học', icon: 'book', text: (c.topic ? c.topic + ': ' : '') + vocab, url: url + '#vocab' },
    { title: 'Ngữ pháp', icon: 'star', text: gram, url: url + '#grammar' },
    { title: 'Thuyết trình', icon: 'mic', text: pres + ' (có bài mẫu)', url: url + '#presentation' }] };
}
function cardData(s) {
  const c = D.common;
  const fb = [['Chuyên cần', s.attendance && s.attendance + ' buổi'], ['Thái độ', s.behaviour], ['Khả năng ngôn ngữ', s.language], ['Hướng hỗ trợ', s.assistance]]
    .filter(([, v]) => v).map(([k, v]) => '- ' + k + ': ' + v).join('\n');
  const sh = [['Listening (Zalo)', s.listening], ['Kids A-Z', s.kidsaz]].filter(([, v]) => v).map(([k, v]) => '- ' + k + ': ' + v).join('\n');
  return {
    common: { class: c.class, topic: c.topic, teacher: c.teacher, day: c.day, time: c.time, vocabulary: c.vocabulary, grammar: c.grammar, presentation: c.presentation, shadowing: '' },
    content: contentBox(c),
    student: { name: s.name, nickname: s.nickname, worksheets: '', workbook: s.workbook, shadowing: sh, presentation: s.presentation, feedback: fb,
      parts: { worksheets: D.weeks.map((w, i) => ({ label: w.replace(/\s*\(.*\)/, ''), value: s.ws[i] || '' })) } },
  };
}
async function pages(s, k) {
  await assets; await qrLib;
  // phiếu gọn 1 trang: kết quả cả tháng ở trên, nội dung học (có link chi tiết) ở dưới
  const cv = document.createElement('canvas'); const r = renderPage(cv, 'one', cardData(s), 'pastel', imgs, k); cv.links = (r && r.links) || [];
  return [cv];
}
async function preview() {
  if (!D || !D.students[cur]) return;
  const cs = await pages(D.students[cur], 1); const box = $('cv'); box.textContent = ''; cs.forEach((c) => box.append(c));
}
const jpeg = (cv) => new Promise((ok) => cv.toBlob((b) => b.arrayBuffer().then((a) => ok({ jpeg: new Uint8Array(a), w: cv.width, h: cv.height, links: cv.links || [] })), 'image/jpeg', 0.9));
async function pdf(list, name) {
  status('Đang tạo PDF…');
  const out = [];
  for (const s of list) for (const cv of await pages(s, 2)) out.push(await jpeg(cv));
  const url = URL.createObjectURL(new Blob([makePdf(out, 'Peekaboo Report Card ' + LOP)], { type: 'application/pdf' }));
  const a = el('a', { href: url, download: name + '.pdf' }); document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000); status('✔ Đã tạo ' + name + '.pdf', 'ok');
}
const safe = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'D').replace(/[^\w-]+/g, '_');
$('pdf1').addEventListener('click', () => { const s = D.students[cur]; pdf([s], safe(LOP + '_' + thang + '_' + (s.nickname || s.name || 'be'))); });
$('pdfall').addEventListener('click', () => pdf(D.students, safe(LOP + '_' + thang + '_ca-lop')));

load();
