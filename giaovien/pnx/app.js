// Phiếu nhận xét hằng tháng trên cổng giáo viên.
// Nội dung học lấy sẵn từ templates.json (theo level + chủ đề), Worksheets lấy từ sheet THỐNG KÊ,
// giáo viên ghi nhận xét, bấm Lưu (về tab "📝 Phiếu nhận xét"), xuất PDF bằng bản vẽ của Report Card Designer.
import { renderPage } from './render.js?v=3';
import { makePdf } from './pdfwriter.js';

const EP = 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec';
const $ = (id) => document.getElementById(id);
const Q = new URLSearchParams(location.search);
const LOP = (Q.get('lop') || '').trim(), LEVEL = (Q.get('level') || '').trim().toUpperCase(), DAYS = Q.get('days') || '', BUOI = +Q.get('buoi') || 0;
let cred = null;
// văn phòng / tài khoản tổng (đăng nhập ở office/): xem phiếu mọi lớp, tải PDF màu hoặc trắng đen; giáo viên chỉ viết và xem trước
let office = null;
try { office = JSON.parse(sessionStorage.getItem('pk-office') || 'null'); cred = office ? [office.u, office.p] : JSON.parse(sessionStorage.getItem('pk-portal') || 'null'); } catch (e) {}
$('pdfs').hidden = !office; $('noprint').hidden = !!office;
document.documentElement.classList.toggle('np', !office);
if (office) { const back = document.querySelector('.hero .tag'); back.href = '../office/'; back.textContent = '← Office'; }
if (!cred || !LOP) location.replace('./');
const GV = (office && Q.get('gv')) || (cred ? cred[0] : '');
$('ttl').textContent = 'Report card · ' + LOP;

const vnKey = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'D').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim();
const post = (o) => fetch(EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(Object.assign({ gv: cred[0], pw: cred[1], lop: LOP, teacher: GV }, o)) }).then((r) => r.json());
// lỗi máy chủ trả về bằng tiếng Việt → tiếng Anh
const errEn = (e) => /quá 5 lần/.test(e || '') ? 'Too many wrong tries. Please wait 15 minutes.' : /mật khẩu/.test(e || '') ? 'Wrong name or password.' : /quá dài/.test(e || '') ? 'The report card is too long. Please shorten the comments.' : /Thiếu lớp/.test(e || '') ? 'Class or month is missing.' : e;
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
  $('thang').append(el('option', { value: v, textContent: d.toLocaleString('en', { month: 'long' }) + ' ' + d.getFullYear() }));
}

/* ---------- dữ liệu ---------- */
const FIELDS = [
  ['attendance', 'Attendance (e.g. 7/8)', 'input'], ['workbook', 'Workbook', 'input'],
  ['listening', 'Shadowing – Listening (Zalo)', 'input'], ['kidsaz', 'Shadowing – Kids A-Z', 'input'],
  ['presentation', 'Presentation feedback', 'textarea'], ['behaviour', 'Behaviour', 'textarea'],
  ['language', 'Language ability', 'textarea'], ['assistance', 'Assistance', 'textarea'],
];
let BOO = null, VID = null, DD = {}, HIST = {}, TPL = {}, D = null, WS = { weeks: [], students: {} }, cur = 0, dirty = false, sua = false, thang = '';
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

/* chuyên cần: máy tự lấy từ điểm danh của văn phòng (Apps Script ddMonth_), cô không nhập. Tháng chưa có điểm danh thì vẫn nhập tay như trước */
function fillDd() { D.students.forEach((s) => { const x = DD[vnKey(s.name)]; if (x) s.attendance = x.text; }); }
function ddBox(s) {
  const x = DD[vnKey(s.name)]; if (!x) return null; const dm = (d) => +d.slice(8) + '/' + +d.slice(5, 7);
  return el('div', { class: 'dd' }, [el('div', { class: 'ddh' }, [el('b', { textContent: 'Attendance' }), el('span', { textContent: 'Filled in automatically' }), el('strong', { textContent: x.co + '/' + x.tong + ' buổi' })]),
    el('div', { class: 'ddb' }, x.b.map((b) => el('div', { class: b[2] === 'c' ? 'c' : b[3] ? 'p' : 'v' }, [el('b', { textContent: dm(b[0]) }), b[2] === 'c' ? 'Có mặt' : b[3] ? 'Đã phụ đạo ' + dm(b[3]) : 'Vắng']))),
    ...x.b.filter((b) => b[3]).map((b) => el('p', {}, ['Nghỉ ngày ' + dm(b[0]) + '. ', el('b', { textContent: 'Con đã phụ đạo ngày ' + dm(b[3]) + '.' })]))]);
}
if (!document.getElementById('dd-css')) document.head.append(el('style', { id: 'dd-css', textContent: '.dd{background:#fff;border:2px solid #F2E3A6;border-radius:16px;padding:12px 14px;margin:10px 0}.ddh{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.ddh span{background:#DCE3FB;color:#1F2D6E;border-radius:99px;padding:3px 11px;font-weight:800;font-size:13.5px}.ddh strong{margin-left:auto;font-size:18px}.ddb{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:6px;margin:10px 0 0}.ddb div{border-radius:10px;padding:6px;text-align:center;font-weight:700;font-size:13.5px;line-height:1.35}.ddb b{display:block}.ddb .c{background:#CDEFE0;color:#0A5C43}.ddb .v{background:#FBDAD2;color:#8A2A12}.ddb .p{background:#FFE9A8;color:#5A4300}.dd p{margin:8px 0 0}' }));

/* video trả bài: đếm từ nhóm Facebook + Zalo (tab "🎥 Video trả bài"). Cô đã sửa câu thì giữ câu của cô; chưa có dữ liệu thì để trống và nhắc cô điền */
const vidOf = (s) => (VID && VID[vnKey(s.name)]) || { f: 0, z: 0 };
function fillVid(s) {
  const x = vidOf(s), n = x.f + x.z; if (!n || (s.video && s.video !== s.videoAuto)) return;
  s.video = s.videoAuto = 'Cô có nhận được video luyện tập của con. Cố gắng duy trì và phát huy con nhé!';   /* phiếu không ghi số lượng */
}
function vidNote(s) {
  if (!VID) return null; const x = vidOf(s), n = x.f + x.z;
  return el('p', { style: 'margin:6px 0 0;padding:8px 12px;border-radius:12px;font-weight:700;font-size:14.5px;' + (n ? 'background:#E3F5EA;color:#12512F' : 'background:#FFF1C9;color:#6B4700'),
    textContent: n ? 'Đã ghi nhận ' + n + ' video (Facebook ' + x.f + ', Zalo ' + x.z + '). Số lượng chỉ cô thấy, không ghi vào phiếu.' : 'Chưa có video của bé trong tháng này. Nếu bé nộp riêng qua Zalo, cô điền vào ô trên giúp nhé.' });
}

/* 2 chế độ nhập: ① link Drive (cô ghi trên file Drive, web đọc về) ② nhập trực tiếp trên web */
let MODE = localStorage.getItem('pnx-mode-' + LOP) || 'web';
function setMode(m) {
  MODE = m; try { localStorage.setItem('pnx-mode-' + LOP, m); } catch (e) {}
  document.body.classList.toggle('m-drive', m === 'drive');
  document.querySelectorAll('#mode [data-m]').forEach((b) => b.classList.toggle('on', b.dataset.m === m));
  $('dv').hidden = m !== 'drive';
}
document.querySelectorAll('#mode [data-m]').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.m)));
setMode(MODE);
$('dget').addEventListener('click', () => {
  const u = $('durl').value.trim();
  if (!/^https:\/\/(docs|drive)\.google\.com\//.test(u)) { $('dmsg').textContent = 'Please paste a Google Drive / Google Sheets link.'; $('dmsg').className = 'bad'; return; }
  load(u);
});
/* chọn tab trong file Drive: khi web không nhận ra tab của tháng, hoặc nhận nhầm */
/* chọn tab tay thì chưa tự lưu, để đổi tab khác không lẫn học sinh; cô xem rồi bấm Save */
$('dtab').addEventListener('change', () => { const t = $('dtab').value; if (t) { const u = $('durl').value.trim(); load(u === DURL ? undefined : u || undefined, t); } });   /* link do Boo tự điền thì không gửi lại, để không ghim file này cho lớp */
let DURL = '';
function driveTabs(dr) {
  const t = (dr && dr.tabs) || []; $('dtabs').hidden = !t.length;
  $('dtab').replaceChildren(el('option', { value: '', textContent: 'Choose a tab…' }), ...t.map((n) => el('option', { value: n, textContent: n.trim() })));
  $('dtab').value = (dr && dr.tab) || '';
}
/* mục Drive: giáo viên đọc tiếng Anh, văn phòng đọc tiếng Việt */
const T = (en, vi) => (office ? vi : en);
if (office) Object.entries({ dttl: 'Boo lấy phiếu giáo viên viết trên Drive', dnow: 'Lấy phiếu từ Drive', dtabl: 'Tab trong file', dlopl: 'Bạn muốn lấy dữ liệu của lớp nào?', dlopb: 'Lấy phiếu lớp này' }).forEach(([k, v]) => { $(k).textContent = v; });
$('dnow').addEventListener('click', async () => {
  if (sua && !confirm(T('Your latest changes are not saved. Get data from Drive anyway?', 'Phiếu đang sửa chưa lưu. Vẫn lấy phiếu từ Drive?'))) return;
  const m = $('dmsg'); $('dnow').disabled = true; m.className = 'muted'; m.textContent = T('Boo is looking in the folder…', 'Boo đang tìm trong folder…');
  try { await load('', '', true); } finally { $('dnow').disabled = false; }
});
/* lớp vừa lên khoá chưa có file: hỏi lấy phiếu của lớp nào, gợi ý sẵn lớp trước */
async function layLop(l) {
  l = String(l || '').trim().toUpperCase().replace(/\s+/g, ' '); if (!l) { $('dlopt').focus(); return; }
  if (sua && !confirm(T('Your latest changes are not saved. Get data from Drive anyway?', 'Phiếu đang sửa chưa lưu. Vẫn lấy phiếu từ Drive?'))) return;
  const m = $('dmsg'), nut = $('dlop').querySelectorAll('button'); nut.forEach((b) => { b.disabled = true; }); m.className = 'muted'; m.textContent = T('Boo is opening ' + l + '…', 'Boo đang mở phiếu lớp ' + l + '…');
  ktDo = KT;
  try { await load('', '', false, l); } finally { $('dlop').querySelectorAll('button').forEach((b) => { b.disabled = false; }); }
}
$('dlopb').addEventListener('click', () => layLop($('dlopt').value));
$('dlopt').addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); layLop($('dlopt').value); } });
function driveLop(dr) {
  const hoi = !!dr && dr.error === 'hoi', g = (hoi && dr.goiY) || []; $('dlop').hidden = !(dr && dr.lops); $('dlop').classList.toggle('hoi', hoi); if (!dr || !dr.lops) return;
  $('dlopt').value = hoi ? dr.khong || '' : dr.own ? '' : dr.khac || LOP;
  LOPS = dr.lops; GOI = g; goiLop('');
}
/* gõ 1-2 từ là hiện các lớp có file khớp mọi từ đã gõ, thứ tự nào cũng được: "b47", "star 47", "grf mo". Chưa gõ thì hiện lớp gợi ý */
let LOPS = [], GOI = [];
function goiLop(v) {
  const tu = String(v || '').toUpperCase().split(/\s+/).filter(Boolean), khop = (n) => tu.every((t) => n.includes(t) || n.replace(/ /g, '').includes(t));
  const dau = (n) => (GOI.includes(n) ? 0 : n.startsWith(tu[0]) ? 1 : n.split(' ').some((x) => x.startsWith(tu[0])) ? 2 : 3);
  const r = tu.length ? LOPS.filter(khop).sort((a, b) => dau(a) - dau(b)).slice(0, 8) : GOI;
  $('dgoi').replaceChildren(...(tu.length && !r.length ? [el('span', { className: 'muted', textContent: T('No class file matches.', 'Chưa có file lớp nào khớp.') })] : r.map((n) => { const b = el('button', { type: 'button', textContent: n }); b.addEventListener('click', () => layLop(n)); return b; })));
}
$('dlopt').addEventListener('input', () => goiLop($('dlopt').value));
function driveMsg(dr, asked, fold, cu) {
  const m = $('dmsg'), a = $('dfold');
  a.hidden = !fold; if (fold) { a.href = fold.url; a.textContent = 'Folder ' + fold.name + ' ↗'; }
  if ($('durl').value.trim() === DURL) $('durl').value = (dr && dr.url) || ''; DURL = (dr && dr.url) || '';
  driveTabs(dr); driveLop(dr);
  const noi = (c, en, vi) => { m.className = c; m.textContent = T(en, vi); };
  if (dr && dr.error === 'hoi') {
    const c = dr.khong || LOP, g = dr.goiY && dr.goiY.length;
    noi('bad', 'No file named ' + c + ' on Drive yet. ' + (g ? 'Choose a class below, or type a class name.' : 'Type the class whose file you want to open.'), 'Chưa có file tên ' + c + ' trên Drive. ' + (g ? 'Bạn chọn lớp gợi ý bên dưới, hoặc nhập tên lớp khác nhé.' : 'Bạn nhập tên lớp muốn lấy phiếu nhé.'));
  } else if (dr && dr.error === 'no-file') noi('bad', 'No file named ' + LOP + ' in this folder. Please name the file with the class name, or paste the link of the file.', 'Folder này chưa có file tên ' + LOP + '.');
  else if (dr && dr.error) noi('bad', 'Could not open this Drive file. Please share it with the center account (Editor or Viewer), then try again.', 'Chưa mở được file trên Drive. Nhờ giáo viên chia sẻ file cho tài khoản trung tâm nhé.');
  else if (dr && dr.students && dr.students.length) { const t = dr.file + ' · tab ' + dr.tab.trim() + ' · ' + dr.students.length; noi('ok', '✔ ' + t + (dr.students.length === 1 ? ' student' : ' students') + (cu ? '. The web already has the latest version.' : '.') + (dr.doan ? ' Tab names have no month, so this is the last tab. You can choose another tab below.' : '') + (dr.khac ? ' This is the file of ' + dr.khac + '.' : ''), '✔ ' + t + ' bé' + (cu ? '. Bản trên web đã mới nhất.' : '.') + (dr.doan ? ' Tên tab không ghi tháng nên Boo lấy tab cuối, bạn chọn tab khác bên dưới được nhé.' : '') + (dr.khac ? ' Đây là phiếu của lớp ' + dr.khac + ', bạn xem đúng rồi thì bấm lưu nhé.' : '')); }
  else if (dr && dr.tab) noi('bad', 'Tab ' + dr.tab.trim() + ' has no student list yet. You can choose another tab below.', 'Tab ' + dr.tab.trim() + ' chưa có tên bé nào. Bạn chọn tab khác bên dưới được nhé.');
  else if (dr && dr.url) noi(asked ? 'bad' : 'muted', 'File found (' + dr.file + ') but no tab for this month. Please choose the tab below.', 'Có file ' + dr.file + ' nhưng chưa thấy tab của tháng này. Bạn chọn tab bên dưới nhé.');
  else noi(asked ? 'bad' : 'muted', 'No file named ' + LOP + ' on Drive yet.', 'Chưa có file tên ' + LOP + ' trên Drive.');
}
/* văn phòng xem phiếu trước khi xác nhận (kt=1, office/pnx.js): mở tháng gần nhất có phiếu, báo bé nào còn thiếu mục nào */
const KT = !!office && Q.get('kt') === '1' && parent !== window, KTM = [['attendance', 'Chuyên cần'], ['presentation', 'Thuyết trình'], ['behaviour', 'Thái độ'], ['language', 'Khả năng ngôn ngữ'], ['assistance', 'Hướng hỗ trợ']];
let ktDo = KT, ktCo = false, KTL = [], KTD = 0;   /* KTL, KTD: lỗi Boo thấy, số chỗ sai dấu câu */
if (KT) { document.documentElement.classList.add('kt'); document.body.classList.remove('m-drive'); $('dv').hidden = false; }
function ktBao(co) {
  if (!KT) return;
  const L = D.students.filter((s) => s.name || s.nickname), ten = (s) => s.nickname || s.name.split(' ').slice(-2).join(' ');
  parent.postMessage({ pnxKt: { thang, co: co && L.length > 0, n: L.length, thieu: L.map((s) => ({ ten: ten(s), muc: KTM.filter(([k]) => !String(s[k] || '').trim()).map((m) => m[1]) })).filter((x) => x.muc.length), loi: KTL, dau: KTD } }, location.origin);
}
/* moi: bấm nút lấy phiếu từ Drive. Bản web mới hơn file Drive thì giữ bản web */
async function load(url, tab, moi, tu) {
  if (moi) ktDo = KT;
  thang = $('thang').value; status('Loading…');
  const [tpl, j] = await Promise.all([TPL[LEVEL] ? TPL : fetch('pnx/templates.json').then((r) => r.json()).catch(() => ({})), post(Object.assign({ type: 'pnx_load', thang }, url ? { url } : {}, tab ? { tab } : {}, moi ? { moi: 1 } : {}, tu ? { tu } : {}, KT ? { kt: 1 } : {}))]).catch((e) => [null, { ok: false, error: 'Could not reach the server.' }]);
  if (tpl) TPL = tpl;
  if (!j.ok) { status(j.error === 'missing name' ? 'The server needs an update (Apps Script). Please tell the manager.' : errEn(j.error) || 'Could not load the report card.', 'bad'); if (/mật khẩu/.test(j.error || '')) setTimeout(() => location.replace('./'), 1500); return; }
  const coPhieu = !!(j.saved || (j.drive && j.drive.students && j.drive.students.length));
  if (ktDo && !coPhieu) {   /* lớp kết khoá cuối tháng trước: phiếu nằm ở tháng trước */
    const o = $('thang'); if (o.selectedIndex < o.options.length - 1) { o.selectedIndex++; return load(url, tab, moi, tu); }
    ktDo = false; o.selectedIndex = 0; return load(url, tab, false, tu);
  }
  ktDo = false;
  WS = j.ws || WS; HIST = j.hist || {}; DD = j.dd || {}; VID = j.vid || null;
  let msg = '';
  if (j.saved) { D = j.saved; msg = 'Saved report card opened.'; }
  else {
    const t = short(topicFor(BUOI) || {});
    // học sinh: danh sách lớp đang học (DS HS) + các bé của phiếu tháng trước
    const seen = new Set(), list = [];
    (j.roster || []).concat(j.prevStudents || []).forEach((s) => { const k = vnKey(s.name); if (s.name && !seen.has(k)) { seen.add(k); list.push(newStu(s.name, s.nickname)); } });
    D = { common: { class: LOP, teacher: GV, day: DAYS, time: '', topic: t.topic || '', vocabulary: t.vocabulary || '', grammar: t.grammar || '', presentation: t.presentation || '' },
      students: list, weeks: [] };
    msg = topics().length ? 'New report card: lesson content filled in from the lesson plan (topic: ' + (t.topic || '') + '). You can edit it.' : 'New report card: no template for this level yet, please fill in the lesson content.';
  }
  // phiếu cô ghi trên Drive mới hơn bản web → lấy nội dung Drive
  const dr = j.drive, coDr = !!(dr && dr.students && dr.students.length), layDr = coDr && !!(url || tab || tu || !j.saved || dr.updated > (j.savedAt || 0));
  sua = false;
  if (layDr) { mergeDrive(dr); dirty = true; msg = 'Updated from the Drive report card (' + dr.file + ' · tab ' + dr.tab + ', edited ' + new Date(dr.updated).toLocaleString('en-GB', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }) + '). Press Save to keep it on the web.'; }
  else if (dr && dr.tab) msg += ' Drive tab ' + dr.tab + ' is already on the web.';
  status(msg, 'ok'); driveLink(dr); driveMsg(dr, !!(url || tab || moi || tu), j.folder, moi && !layDr);
  D.students.forEach((s) => { s.ws = s.ws || []; FIELDS.forEach(([k]) => { if (s[k] == null) s[k] = ''; }); });
  fillWs(false); fillDd(); D.students.forEach(fillVid);
  if (!D.students.length) D.students.push(newStu());
  cur = 0; dirty = dirty || !j.saved; draw(); preview(); ktCo = coPhieu; ktBao(coPhieu); if (BOO) BOO.ngay();
  if (layDr && !tab && (moi || (url && !office))) return save();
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
    /* nickname trước, rồi họ tên; lớp có hai bé trùng tên thì nickname phải khớp */
    const nk = vnKey(x.nickname), trung = dr.students.filter((y) => vnKey(y.name) === vnKey(x.name)).length > 1;
    let s = (nk && D.students.find((y) => vnKey(y.nickname) === nk)) || D.students.find((y) => vnKey(y.name) === vnKey(x.name) && !(trung && nk && vnKey(y.nickname)));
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
  a.href = dr.url; a.textContent = 'Report card (Drive)';
}

/* ---------- form ---------- */
function bind(obj, key, kind, label, rows) {
  const inp = el(kind, { value: obj[key] || '', on: { input: (e) => { obj[key] = e.target.value; touch(); } } });
  if (rows) inp.rows = rows;
  inp.dataset.k = key; const n = D.students.indexOf(obj); if (n >= 0) inp.dataset.i = n;
  return el('label', {}, [label, inp]);
}
function draw() {
  const f = $('form'); f.textContent = ''; if (BOO) BOO.mat();
  const c = D.common, ts = topics();
  const tsel = el('select', { on: { change: (e) => {
    const t = ts.find((x) => x.topic === e.target.value); if (!t) return;
    if ((c.vocabulary || c.grammar || c.presentation) && !confirm('Replace the lesson content with the template for ' + t.topic + '?')) { e.target.value = c.topic; return; }
    Object.assign(c, { topic: t.topic, vocabulary: t.vocabulary, grammar: t.grammar, presentation: t.presentation }); touch(); draw();
  } } }, [el('option', { value: '', textContent: ts.length ? '– Topic template –' : 'No template for ' + LEVEL })].concat(ts.map((t) => el('option', { value: t.topic, textContent: t.topic + ' (Day ' + t.from + '–' + t.to + ')' }))));
  tsel.value = ts.some((t) => t.topic === c.topic) ? c.topic : '';
  f.append(el('div', { class: 'card' }, [
    el('h2', { textContent: 'Lesson content' }),
    el('div', { class: 'row' }, [bind(c, 'class', 'input', 'Class'), bind(c, 'teacher', 'input', 'Teacher'), bind(c, 'day', 'input', 'Days'), bind(c, 'time', 'input', 'Time')]),
    el('div', { class: 'row' }, [el('label', {}, ['Topic template', tsel]), bind(c, 'topic', 'input', 'Topic')]),
    bind(c, 'vocabulary', 'textarea', 'Vocabulary', 5), bind(c, 'grammar', 'textarea', 'Grammar', 5), bind(c, 'presentation', 'textarea', 'Presentation (sample)', 6),
  ]));
  const list = el('div', { class: 'card' }, [
    el('h2', { textContent: 'Student feedback (' + D.students.length + ')' }),
    el('div', { class: 'bar' }, [
      el('button', { class: 'btn sm', textContent: '+ Add student', on: { click: () => { D.students.push(newStu()); cur = D.students.length - 1; fillWs(false); touch(); draw(); } } }),
      el('button', { class: 'btn sm', textContent: '↻ Refill worksheets from results', on: { click: () => { fillWs(true); touch(); draw(); } } }),
    ]),
    el('p', { class: 'muted', textContent: 'Worksheets are filled in from the online exercises (THỐNG KÊ sheet, matched by full name). You can edit them.' }),
  ]);
  D.students.forEach((s, i) => {
    const on = i === cur;
    const head = el('h3', { on: { click: () => { cur = i; draw(); preview(); } } }, [(on ? '▾ ' : '▸ ') + (i + 1) + '. ' + ([s.nickname, s.name].filter(Boolean).join(' – ') || 'New student'),
      el('button', { class: 'x', textContent: '✕ Remove', on: { click: (e) => { e.stopPropagation(); if (confirm('Remove ' + (s.name || 'this student') + ' from the report card?')) { D.students.splice(i, 1); cur = 0; touch(); draw(); preview(); } } } })]);
    const box = el('div', { class: 'stu' + (on ? ' on' : '') }, [head]);
    if (on) {
      box.append(el('div', { class: 'row' }, [bind(s, 'name', 'input', 'Full name'), bind(s, 'nickname', 'input', 'Nickname')]));
      box.append(el('label', {}, ['Worksheets by week']), el('div', { class: 'wk' }, D.weeks.map((w, k) => bind(s.ws, k, 'input', w.replace(/\s*\(.*\)/, '')))));
      const ab = ddBox(s); if (ab) box.append(ab);
      FIELDS.filter(([k]) => !(ab && k === 'attendance')).forEach(([k, lab, kind]) => box.append(bind(s, k, kind, lab, kind === 'textarea' ? 3 : 0)));
      box.append(mtBox(s)); box.append(bind(s, 'video', 'textarea', 'Video trả bài', 2)); const vn = vidNote(s); if (vn) box.append(vn);
      box.append(histBox(s));
    }
    list.append(box);
  });
  f.append(list);
  const who = $('who'); who.textContent = '';
  D.students.forEach((s, i) => who.append(el('option', { value: i, textContent: (i + 1) + '. ' + ([s.nickname, s.name].filter(Boolean).join(' – ') || 'New student') })));
  who.value = cur;
}

/* ---------- điểm Mock test: dùng chung bảng điểm với ô lớp (office/mock.js), phiếu tự hiện %, tổng và gợi ý ---------- */
/* điểm chỉ lên phiếu của tháng thi; gửi trong 7 ngày đầu tháng thì lên cả phiếu tháng trước (lớp thi cuối tháng) */
function mtThang(at) {
  const t = String(at).slice(0, 7), y = +t.slice(0, 4), m = +t.slice(5, 7), truoc = m > 1 ? y + '-' + String(m - 1).padStart(2, '0') : y - 1 + '-12';
  return thang === t || (thang === truoc && +String(at).slice(8, 10) <= 7);
}
function mtCua(s) {
  const r = window.PKMT && PKMT.cua(LOP), h = r && r.hs.find((x) => vnKey(x.t) === vnKey(s.name) || (x.k && vnKey(x.k) === vnKey(s.nickname)));
  if (!h || (h.ng == null && h.doc == null) || !mtThang(r.at)) return null;
  const a = PKMT.pt(h.ng, r.max[0]), b = PKMT.pt(h.doc, r.max[1]);
  return { rows: [['Nghe', h.ng, r.max[0], a], ['Đọc', h.doc, r.max[1], b]].filter((x) => x[1] != null), tong: PKMT.tong(a, b), gy: h.gy || '' };
}
function mtBox(s) {
  const c = { lop: LOP, level: LEVEL, days: DAYS, buoi: BUOI }, m = mtCua(s), co = window.PKMT && (PKMT.cua(LOP) || PKC.mocks(c).some((n) => n <= BUOI));
  if (!co || (office && !PKMT.cua(LOP)) || (PKMT.cua(LOP) && !mtThang(PKMT.cua(LOP).at))) return '';
  const b = el('button', { type: 'button', class: 'btn sm', textContent: office ? 'Xem điểm cả lớp' : PKMT.cua(LOP) ? 'Xem hoặc sửa điểm' : 'Ghi điểm Mock test', on: { click: () => (office ? PKMT.xem(PKMT.cua(LOP)) : PKMT.nhap(c, PKMT.cua(LOP))) } });
  return el('div', { class: 'dd' }, [el('div', { class: 'ddh' }, [el('b', { textContent: 'Mock test' })].concat(m && m.tong != null ? [el('strong', { textContent: 'Tổng ' + m.tong + '%' })] : [])),
    el('p', { textContent: m ? m.rows.map((x) => x[0] + ' ' + x[1] + '/' + x[2] + ' (' + x[3] + '%)').join(' · ') + (m.gy ? '. Gợi ý: ' + m.gy : '') : 'Bé chưa có điểm Mock test.' }), b]);
}

/* ---------- lịch sử học tập: phiếu các tháng trước của bé, ở mọi lớp và mọi giáo viên ---------- */
function histBox(s) {
  const H = HIST[vnKey(s.name)] || [];
  const d = el('details', { class: 'hist' }, [el('summary', { textContent: '📚 Learning history (' + H.length + (H.length === 1 ? ' report)' : ' reports)') })]);
  if (!H.length) { d.append(el('p', { class: 'muted', textContent: 'No earlier report cards for this full name yet.' })); return d; }
  H.forEach((h) => {
    const m = h.thang.split('-');
    const rows = [['Attendance', h.att && (/buổi/.test(h.att) ? h.att : h.att + ' lessons')], ['Topic', h.topic], ['Worksheets', h.ws], ['Workbook', h.workbook], ['Presentation', h.presentation],
      ['Behaviour', h.behaviour], ['Language', h.language], ['Assistance', h.assistance]].filter(([, v]) => v);
    d.append(el('div', { class: 'hi' }, [el('b', { textContent: (m[1] ? m[1] + '/' + m[0] : h.thang) + ' · ' + h.lop + (h.gv ? ' · ' + h.gv : '') + (vnKey(h.lop) !== vnKey(LOP) ? '  (previous class)' : '') }),
      el('ul', {}, rows.map(([k, v]) => el('li', {}, [el('i', { textContent: k + ': ' }), String(v)])))]));
  });
  return d;
}
if (!document.getElementById('hist-css')) document.head.append(el('style', { id: 'hist-css', textContent: '.hist{margin:10px 0 4px;border:1px dashed #9aa6d6;border-radius:12px;padding:6px 12px;background:#f7f9ff}.hist summary{cursor:pointer;font-weight:800;color:#33479C}.hist .hi{margin:8px 0;padding:6px 0;border-top:1px solid #e1e6f5}.hist ul{margin:4px 0 0;padding-left:18px;font-size:13.5px}.hist i{font-style:normal;font-weight:700;color:#555}' }));

/* ---------- lưu ---------- */
let pvT = 0;
function touch() { dirty = sua = true; status('Not saved yet…'); try { localStorage.setItem('pnx-' + LOP + '-' + thang, JSON.stringify(D)); } catch (e) {} clearTimeout(pvT); pvT = setTimeout(preview, 600); if (BOO) BOO.soi(); }
async function save() {
  status('Saving…');
  const j = await post({ type: 'pnx_save', thang, data: D }).catch(() => ({ ok: false, error: 'Could not reach the server.' }));
  if (j.ok) { dirty = sua = false; status('✔ Saved at ' + j.at, 'ok'); } else status('✘ ' + (errEn(j.error) || 'Could not save'), 'bad');
}
$('save').addEventListener('click', save);
if (!office) setInterval(() => { if (dirty && D) save(); }, 60000); // văn phòng chỉ lưu khi bấm Save
window.addEventListener('beforeunload', (e) => { if (dirty && !office) { e.preventDefault(); e.returnValue = ''; } });
$('thang').addEventListener('change', () => { if (dirty && !confirm('This report card is not saved. Change month anyway?')) return; load(); });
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
  const fb = [['Chuyên cần', s.attendance && (/buổi/.test(s.attendance) ? s.attendance : s.attendance + ' buổi')], ['Thái độ', s.behaviour], ['Khả năng ngôn ngữ', s.language], ['Hướng hỗ trợ', s.assistance]]
    .filter(([, v]) => v).map(([k, v]) => '- ' + k + ': ' + v).join('\n');
  const sh = [['Listening (Zalo)', s.listening], ['Kids A-Z', s.kidsaz]].filter(([, v]) => v).map(([k, v]) => '- ' + k + ': ' + v).join('\n');
  return {
    common: { class: c.class, topic: c.topic, teacher: c.teacher, day: c.day, time: c.time, vocabulary: c.vocabulary, grammar: c.grammar, presentation: c.presentation, shadowing: '' },
    content: contentBox(c),
    student: { name: s.name, nickname: s.nickname, worksheets: '', workbook: s.workbook, video: s.video || '', mock: mtCua(s), shadowing: sh, presentation: s.presentation, feedback: fb,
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
function gray(cv) {
  const x = cv.getContext('2d'), d = x.getImageData(0, 0, cv.width, cv.height), a = d.data;
  for (let i = 0; i < a.length; i += 4) a[i] = a[i + 1] = a[i + 2] = a[i] * 0.299 + a[i + 1] * 0.587 + a[i + 2] * 0.114;
  x.putImageData(d, 0, 0); return cv;
}
async function pdf(list, name) {
  if (!office || !(await window.PKPrintLock.ask())) return;
  status('Creating PDF…');
  const out = [];
  for (const s of list) for (const cv of await pages(s, 2)) out.push(await jpeg($('ink').value ? gray(cv) : cv));
  const url = URL.createObjectURL(new Blob([makePdf(out, 'Peekaboo Report Card ' + LOP)], { type: 'application/pdf' }));
  const a = el('a', { href: url, download: name + '.pdf' }); document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000); status('✔ Created ' + name + '.pdf', 'ok');
}
const safe = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'D').replace(/[^\w-]+/g, '_');
$('pdf1').addEventListener('click', () => { const s = D.students[cur]; pdf([s], safe(LOP + '_' + thang + '_' + (s.nickname || s.name || 'be'))); });
$('pdfall').addEventListener('click', () => pdf(D.students, safe(LOP + '_' + thang + '_ca-lop')));

/* Boo soi lỗi và gợi ý câu (boo.js): giáo viên lúc viết, văn phòng lúc xem phiếu */
/* tải riêng: máy quá cũ không chạy được Boo thì phiếu vẫn mở và lưu bình thường */
import('./boo.js?v=1').then(({ Boo }) => { BOO = Boo({ D: () => D, hist: () => HIST, thang: () => thang, lop: LOP, level: LEVEL, key: vnKey, muc: KTM, kt: KT,
  chon: (i) => { if (cur !== i) { cur = i; draw(); preview(); } }, ve: () => { draw(); preview(); }, touch, luu: save, chuaLuu: () => sua, web: () => { if (!KT && MODE === 'drive') setMode('web'); },
  bao: KT ? (l, d) => { KTL = l; KTD = d; ktBao(ktCo); } : null }); if (D) { draw(); BOO.ngay(); } }).catch(() => {});
if (window.PKMT) { PKMT.init(EP, cred[0], cred[1], { vp: !!office }); PKMT.khi(() => { if (D) { draw(); preview(); } }); }
load();
