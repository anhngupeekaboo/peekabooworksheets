// Phiếu nhận xét hằng tháng trên cổng giáo viên.
// Nội dung học lấy sẵn từ templates.json (theo level + chủ đề), Worksheets lấy từ sheet THỐNG KÊ,
// giáo viên ghi nhận xét, bấm Lưu (về tab "📝 Phiếu nhận xét"), xuất PDF bằng bản vẽ của Report Card Designer.
import { renderAll } from './render.js?v=8';
import { makePdf } from './pdfwriter.js';
import { layBai } from './bai.js?v=1';
import { makeZip } from './zip.js?v=1';
import { MAU, mauCua } from './mau.js?v=1';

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
const IN = !!office && Q.get('in') === '1' && parent !== window;   /* bản để in trong trang Phiếu nhận xét (office/pnx-trang.js): chỉ có phiếu, tên các bé và nút in */
const CU = IN && Q.get('fid') ? { fid: Q.get('fid'), tab: Q.get('tab') || '' } : null;   /* phiếu tháng cũ trên Drive (cột Đã gửi): chỉ xem, in, tải PDF, không lưu gì */
for (let i = 0; i < (IN ? 7 : 3); i++) {
  const d = new Date(now.getFullYear(), now.getMonth() - i, 1), v = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
  $('thang').append(el('option', { value: v, textContent: IN ? 'Phiếu tháng ' + (d.getMonth() + 1) : d.toLocaleString('en', { month: 'long' }) + ' ' + d.getFullYear() }));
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
const topicFor = (n) => topics().filter((t) => t.from <= n).pop() || topics()[0];
/* số buổi đã học tới ngày test: lớp học tiếp sau test thì trừ các buổi sau ngày đó; lớp đã sang khoá mới (số buổi đếm lại từ đầu) thì là buổi cuối khoá */
const NGAY = [Q.get('last'), Q.get('test')].find((x) => /^\d{4}-\d{2}-\d{2}$/.test(x || '')) || '';
const BAI = (() => {
  if (!NGAY) return BUOI; const T0 = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'], on = DAYS.toUpperCase().match(/CN|T[2-7]/g) || [], d = new Date(NGAY + 'T00:00'), nay = new Date(); let n = 0;
  for (d.setDate(d.getDate() + 1); d <= nay; d.setDate(d.getDate() + 1)) if (on.includes(T0[d.getDay()])) n++;
  return BUOI && BUOI > n ? BUOI - n : 99;
})();

function wsText(c) { return c ? c.n + ' bài online' + (c.pct != null ? ' · đúng ' + c.pct + '%' : '') : ''; }
function fillWs(force) {
  // điền cột Worksheets từ thống kê; ô giáo viên đã sửa tay thì giữ (trừ khi bấm cập nhật lại)
  /* bé làm bài online ghi tên gọn hoặc khác nickname vẫn là bé trong lớp; văn phòng xem phiếu thì không thêm bé mới */
  const co = new Map(), W = Object.values(WS.students);
  W.forEach((x) => { const y = { name: x.name, nickname: x.nick }, g = D.students.filter((s) => vnKey(s.name) === vnKey(x.name)), h = g.length ? g : D.students.filter((s) => giongBe(s, y)); if (h.length) h.forEach((s) => { if (!co.has(s)) co.set(s, x); }); else if (!KT) { const s = newStu(x.name, x.nick); D.students.push(s); co.set(s, x); } });
  D.weeks = WS.weeks.length ? WS.weeks : D.weeks && D.weeks.length ? D.weeks : ['Week 1', 'Week 2', 'Week 3', 'Week 4'];
  D.students.forEach((s) => {
    const x = co.get(s);
    if (!s.nickname && x && x.nick) s.nickname = x.nick;
    D.weeks.forEach((_, i) => { if (force || !s.ws[i]) s.ws[i] = wsText(x && x.w[i]); });
  });
}

/* chuyên cần: máy tự lấy từ điểm danh của văn phòng (Apps Script ddMonth_), cô không nhập. Tháng chưa có điểm danh thì vẫn nhập tay như trước */
function fillDd() { D.students.forEach((s) => { const x = DD[vnKey(s.name)]; if (x && !s.attTay) s.attendance = x.text; }); }   /* attTay: cô đã bấm Sửa và ghi tay */
/* hàng điểm danh trên phiếu: có từng buổi thì hiện ô ngày, cô sửa tay thì hiện chữ của cô */
function diemDanh(s) {
  const x = !s.attTay && DD[vnKey(s.name)], t = String(s.attendance || '').trim(), dm = (d) => +d.slice(8) + '/' + +d.slice(5, 7);
  if (x) return { tong: x.co + '/' + x.tong + ' buổi', chu: '', days: x.b.map((b) => ({ d: dm(b[0]), k: b[2], bu: b[3] ? dm(b[3]) : '' })) };
  const m = /^(\d+\s*\/\s*\d+)(\s*buổi)?$/.exec(t); return { tong: m ? m[1] + ' buổi' : '', chu: m ? 'Con đi học ' + m[1] + ' buổi' : t, days: [] };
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
  else if (dr && dr.students && dr.students.length) { const t = dr.file + ' · tab ' + dr.tab.trim() + ' · ' + dr.students.length; noi('ok', '✔ ' + t + (dr.students.length === 1 ? ' student' : ' students') + (cu ? '. The web already has the latest version.' : '.') + (dr.lech ? ' There is no tab for this month yet, so this is the last tab. Please check it before you save.' : '') + (dr.doan ? ' Tab names have no month, so this is the last tab. You can choose another tab below.' : '') + (dr.khac ? ' This is the file of ' + dr.khac + '.' : ''), '✔ ' + t + ' bé' + (cu ? '. Bản trên web đã mới nhất.' : '.') + (dr.lech ? ' File chưa có tab tháng ' + +thang.slice(5) + ' nên Boo lấy tab cuối. Bạn xem đúng phiếu tháng này chưa rồi mới lưu nhé.' : '') + (dr.doan ? ' Tên tab không ghi tháng nên Boo lấy tab cuối, bạn chọn tab khác bên dưới được nhé.' : '') + (dr.khac ? ' Đây là phiếu của lớp ' + dr.khac + ', bạn xem đúng rồi thì bấm lưu nhé.' : '')); }
  else if (dr && dr.tab) noi('bad', 'Tab ' + dr.tab.trim() + ' has no student list yet. You can choose another tab below.', 'Tab ' + dr.tab.trim() + ' chưa có tên bé nào. Bạn chọn tab khác bên dưới được nhé.');
  else if (dr && dr.url) noi(asked ? 'bad' : 'muted', 'File found (' + dr.file + ') but no tab for this month. Please choose the tab below.', 'Có file ' + dr.file + ' nhưng chưa thấy tab của tháng này. Bạn chọn tab bên dưới nhé.');
  else noi(asked ? 'bad' : 'muted', 'No file named ' + LOP + ' on Drive yet.', 'Chưa có file tên ' + LOP + ' trên Drive.');
}
/* văn phòng xem phiếu trước khi xác nhận (kt=1, office/pnx.js): mở tháng gần nhất có phiếu, báo bé nào còn thiếu mục nào */
const KT = !!office && Q.get('kt') === '1' && parent !== window, KTM = [['attendance', 'Chuyên cần'], ['presentation', 'Thuyết trình'], ['behaviour', 'Thái độ'], ['language', 'Khả năng ngôn ngữ'], ['assistance', 'Hướng hỗ trợ']];
let ktDo = KT, ktCo = false, KTL = [], KTD = 0, KTAB = '';   /* KTL, KTD: lỗi Boo thấy, số chỗ sai dấu câu */
if (IN) { document.documentElement.classList.add('in'); $('inb').append($('st')); $('ink').options[0].textContent = 'In màu'; $('ink').options[1].textContent = 'Trắng đen'; $('bi').open = true; const t = Q.get('thang') || ''; if (/^\d{4}-\d{2}$/.test(t) && ![...$('thang').options].some((o) => o.value === t)) $('thang').append(el('option', { value: t, textContent: 'Phiếu tháng ' + +t.slice(5) + '/' + t.slice(0, 4) })); $('thang').value = t; if ($('thang').selectedIndex < 0) $('thang').selectedIndex = 0; }
if (KT) { document.documentElement.classList.add('kt'); document.body.classList.remove('m-drive'); $('dv').hidden = false; }
function ktBao(co) {
  if (!KT) return;
  const L = D.students.filter((s) => s.name || s.nickname), ten = (s) => s.nickname || s.name.split(' ').slice(-2).join(' ');
  parent.postMessage({ pnxKt: { thang, co: co && L.length > 0, n: L.length, thieu: L.map((s) => ({ ten: ten(s), muc: KTM.filter(([k]) => canMuc(s, k) && !String(s[k] || '').trim()).map((m) => m[1]) })).filter((x) => x.muc.length), loi: KTL, dau: KTD, tab: KTAB } }, location.origin);
}
/* phiếu cũ: đúng những gì cô viết trong tab đó, không trộn danh sách lớp, điểm danh, bài online của bây giờ */
async function moCu() {
  thang = Q.get('thang') || CU.tab.trim(); $('thang').hidden = true; status('Boo đang mở phiếu cũ…', '');
  const [tpl, j] = await Promise.all([fetch('pnx/templates.json').then((r) => r.json()).catch(() => ({})), post(Object.assign({ type: 'pnx_cu_mo' }, CU)).catch(() => ({ ok: false, error: 'Chưa kết nối được. Bạn bấm lại lớp này nhé.' }))]);
  TPL = tpl; if (!j.ok) { status(j.error === 'missing name' ? 'Phần này chưa được bật.' : j.error || 'Chưa mở được phiếu này.', 'bad'); return; }
  D = { common: { class: LOP, teacher: GV, day: '', time: '', topic: '', vocabulary: '', grammar: '', presentation: '' }, students: [], weeks: [] };
  mergeDrive({ common: j.common, students: j.students, tab: CU.tab }); D.common.class = LOP;
  D.students.forEach((s) => { s.ws = s.ws || []; FIELDS.forEach(([k]) => { if (s[k] == null) s[k] = ''; }); }); fillWs(false);
  if (!D.students.length) D.students.push(newStu());
  cur = 0; draw(); preview(); inThanh(j.students.length > 0);
  if ($('cv').hidden) status('Tab ' + CU.tab.trim() + ' chưa có nhận xét nào.', 'bad');
}
/* moi: bấm nút lấy phiếu từ Drive. Bản web mới hơn file Drive thì giữ bản web */
async function load(url, tab, moi, tu) {
  if (CU) return moCu();
  if (moi) ktDo = KT;
  thang = $('thang').value; status('Loading…');
  const [tpl, j] = await Promise.all([TPL[LEVEL] ? TPL : fetch('pnx/templates.json').then((r) => r.json()).catch(() => ({})), post(Object.assign({ type: 'pnx_load', thang }, url ? { url } : {}, tab ? { tab } : {}, moi ? { moi: 1 } : {}, tu ? { tu } : {}, KT ? { kt: 1 } : {}))]).catch((e) => [null, { ok: false, error: 'Could not reach the server.' }]);
  if (tpl) TPL = tpl;
  if (!j.ok) { status(j.error === 'missing name' ? 'The server needs an update (Apps Script). Please tell the manager.' : errEn(j.error) || 'Could not load the report card.', 'bad'); if (/mật khẩu/.test(j.error || '')) setTimeout(() => location.replace('./'), 1500); return; }
  if (j.saved && !(j.saved.students || []).some((s) => s.name || s.nickname)) j.saved = null;   /* từng bấm Save lúc phiếu chưa có bé nào: coi như chưa lưu, để không che phiếu trên Drive */
  const svNx = !!j.saved && j.saved.students.some(coNx);   /* từng lưu lúc chưa có nhận xét nào: phiếu trên Drive vẫn được lấy */
  const coPhieu = !!((KT ? svNx : j.saved) || (j.drive && j.drive.students && j.drive.students.length));
  if (ktDo && !coPhieu) {   /* lớp kết khoá cuối tháng trước: phiếu nằm ở tháng trước */
    const o = $('thang'); if (o.selectedIndex < o.options.length - 1) { o.selectedIndex++; return load(url, tab, moi, tu); }
    ktDo = false; o.selectedIndex = 0; return load(url, tab, false, tu);
  }
  ktDo = false;
  WS = j.ws || WS; HIST = j.hist || {}; DD = j.dd || {}; VID = j.vid || null;
  let msg = '';
  if (j.saved) { D = j.saved; msg = 'Saved report card opened.'; }
  else {
    const t = short(topicFor(BAI) || {});
    // học sinh: danh sách lớp đang học (DS HS) + các bé của phiếu tháng trước
    const seen = new Set(), list = [];
    (j.roster || []).concat(j.prevStudents || []).forEach((s) => { const k = vnKey(s.name); if (s.name && !seen.has(k)) { seen.add(k); list.push(newStu(s.name, s.nickname)); } });
    D = { common: { class: LOP, teacher: GV, day: DAYS, time: '', topic: t.topic || '', vocabulary: t.vocabulary || '', grammar: t.grammar || '', presentation: t.presentation || '' },
      students: list, weeks: [] };
    msg = topics().length ? 'New report card: lesson content filled in from the lesson plan (topic: ' + (t.topic || '') + '). You can edit it.' : 'New report card: no template for this level yet, please fill in the lesson content.';
  }
  // phiếu cô ghi trên Drive mới hơn bản web → lấy nội dung Drive
  const dr = j.drive, coDr = !!(dr && dr.students && dr.students.length), layDr = coDr && !!(url || tab || tu || !svNx || dr.updated > (j.savedAt || 0));
  sua = false;
  if (layDr) { mergeDrive(dr); dirty = true; msg = 'Updated from the Drive report card (' + dr.file + ' · tab ' + dr.tab + ', edited ' + new Date(dr.updated).toLocaleString('en-GB', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' }) + '). Press Save to keep it on the web.'; }
  else if (coDr) { mergeDrive(dr, true); msg += ' Drive tab ' + dr.tab + ' is already on the web.'; }
  KTAB = coDr && dr.lech ? dr.tab.trim() : '';
  const tuDien = await dienBai(); if (tuDien) dirty = true;
  gopBe(); status(msg, 'ok'); driveLink(dr); driveMsg(dr, !!(url || tab || moi || tu), j.folder, moi && !layDr);
  D.students.forEach((s) => { s.ws = s.ws || []; FIELDS.forEach(([k]) => { if (s[k] == null) s[k] = ''; }); });
  fillWs(false); fillDd(); D.students.forEach(fillVid);
  if (!D.students.length) D.students.push(newStu());
  cur = 0; MO = {}; CHEP = LUI = null; dirty = dirty || !j.saved; draw(); preview(); ktCo = coPhieu; ktBao(coPhieu); if (BOO) BOO.ngay();
  if (office && tuDien && svNx && !layDr) await save();   /* lưu nội dung bài vừa tự điền để mã QR trên phiếu mở ra đúng bài */
  if (IN) inThanh(coPhieu);
  if (layDr && !tab && !dr.lech && (moi || (url && !office))) return save();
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
/* file Drive hay ghi tên gọn ("VĂN A"), web có họ tên đủ ("Nguyễn Văn A"): coi là một bé khi phần cuối tên giống nhau (từ 2 chữ) và nickname không khác hẳn */
const lech = (a, b) => { let d = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const e = [i]; for (let j = 1; j <= b.length; j++) e[j] = Math.min(d[j] + 1, e[j - 1] + 1, d[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); d = e; } return d[b.length]; };
function giongBe(x, y) {
  const tu = (s) => String(s.name || '').trim().split(/\s+/).map(vnKey).filter(Boolean), a = tu(x), b = tu(y), n = Math.min(a.length, b.length), p = vnKey(x.nickname), q = vnKey(y.nickname);
  return n >= 2 && a.slice(-n).join(' ') === b.slice(-n).join(' ') && (!p || !q || p === q || (Math.min(p.length, q.length) >= 5 && lech(p, q) <= 2));
}
/* phiếu đã lưu bị tách một bé thành hai dòng (một dòng trống, một dòng có nhận xét): gộp lại, giữ họ tên đủ */
function gopBe() {
  const co = (s) => VIET.some((k) => String(s[k] || '').trim());
  D.students.filter((s) => !co(s)).forEach((s) => {
    const g = D.students.filter((y) => y !== s && giongBe(s, y)); if (g.length !== 1 || !co(g[0])) return;
    const y = g[0]; if (String(s.name).trim().split(/\s+/).length > String(y.name).trim().split(/\s+/).length) y.name = s.name;
    if (s.nickname) y.nickname = s.nickname;
    FIELDS.forEach(([k]) => { if (!y[k] && s[k]) y[k] = s[k]; }); y.ws = y.ws || []; (s.ws || []).forEach((v, i) => { if (v && !y.ws[i]) y.ws[i] = v; });
    D.students[D.students.indexOf(s)] = y; D.students.splice(D.students.lastIndexOf(y), 1);
  });
}
/* khớp từng bé trong file Drive với bé trên web: họ tên trước, nickname sau cùng. Mỗi bé chỉ khớp một lần, để lớp có hai bé cùng nickname không bị ghi đè nhận xét của nhau */
function khopBe(ds) {
  const con = new Set(D.students), kq = new Map(), tu = (s) => String(s.name || '').trim().split(/\s+/).map(vnKey).filter(Boolean);
  const nk = (s) => vnKey(s.nickname), hop = (x, y) => !nk(x) || !nk(y) || nk(x) === nk(y);
  const khac = (x, y) => { const a = tu(x), b = tu(y); return a.length > 1 && b.length > 1 && !a.some((t) => b.includes(t)); };   /* cùng nickname nhưng họ tên không chung chữ nào: hai bé khác nhau */
  const vong = (ok) => ds.forEach((x) => {
    if (kq.has(x)) return; const g = [...con].filter((y) => ok(x, y)); if (g.length !== 1 || ds.filter((z) => !kq.has(z) && ok(z, g[0])).length !== 1) return;
    kq.set(x, g[0]); con.delete(g[0]);
  });
  const ten = (x, y) => !!vnKey(x.name) && vnKey(x.name) === vnKey(y.name);
  vong((x, y) => ten(x, y) && nk(x) === nk(y)); vong((x, y) => ten(x, y) && hop(x, y)); vong(ten); vong(giongBe);
  vong((x, y) => !!nk(x) && nk(x) === nk(y) && !khac(x, y));
  return kq;
}
/* trong = true: phiếu trên web mới hơn file Drive, chỉ điền vào ô còn trống, không ghi đè chữ đã có và không thêm bé */
function mergeDrive(dr, trong) {
  const c = D.common; Object.entries(dr.common || {}).forEach(([k, v]) => { if (v && k in c && !(trong && c[k])) c[k] = v; });
  const kd = (/\bD(?:AY)?\s*(\d+)\s*[-–]\s*(\d+)/i.exec(dr.tab || '') || /^\s*(\d+)\s*[-–]\s*(\d+)\s*$/.exec(c.day || '')); if (kd) c.den = +kd[2];   /* phần đang học, để tự điền đúng bài */
  if (/^[\d\s–-]+$/.test(c.day || '')) c.day = DAYS || c.day;   /* cô ghi DAY 17-24 (số buổi) thay cho thứ học */
  if (dr.cot && dr.cot.length) D.cot = dr.cot;
  const kq = khopBe(dr.students);
  dr.students.forEach((x) => {
    let s = kq.get(x);
    if (!s) { if (trong) return; s = newStu(x.name, x.nickname); D.students.push(s); }
    if (!s.nickname && x.nickname) s.nickname = x.nickname;
    if (x.chung) s.chung = true;
    FIELDS.forEach(([k]) => { if (x[k] && !(trong && s[k])) s[k] = x[k]; });
    s.ws = s.ws || []; (x.ws || []).forEach((v, i) => { if (v && !(trong && s.ws[i])) s.ws[i] = v; });
  });
}
function driveLink(dr) {
  let a = document.getElementById('pnx-drive');
  if (!dr || !dr.url) { if (a) a.remove(); return; }
  if (!a) { a = el('a', { id: 'pnx-drive', class: 'btn sm', target: '_blank', rel: 'noopener', style: 'text-decoration:none' }); $('save').after(a); }
  a.href = dr.url; a.textContent = 'Report card (Drive)';
}

/* ---------- phiếu: cô gõ thẳng lên phiếu (mẫu vàng kem, cùng thứ tự với bản in render.js) ----------
   Ba phần máy điền sẵn (điểm danh, bài tập, nội dung học) khoá lại, có nút Sửa; bấm Hoàn thành thì nhắc xem lại ba phần này. */
let MO = {};   /* phần đang mở để sửa: dd điểm danh, bt bài tập, nd nội dung học */
const cao = (t) => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 3 + 'px'; };
function o1(obj, key, nhan, kind, ph) {
  const n = D.students.indexOf(obj), inp = el(kind || 'input', { value: obj[key] || '', placeholder: ph || '', on: { input: (e) => { obj[key] = e.target.value; if (kind) cao(e.target); touch(); } } });
  if (kind) inp.rows = 1; else inp.type = 'text';
  inp.dataset.k = key; if (n >= 0) inp.dataset.i = n;
  return el('label', { class: 'o-' + key }, [el('span', { textContent: nhan }), inp]);
}
function phan(ma, ten, phu, than, mo, tong) {
  const h = el('div', { class: 'ph-h' }, [el('h3', { textContent: ten }), el('small', { textContent: phu })]);
  if (tong) h.append(el('b', { class: 'tong', textContent: tong }));
  if (mo) h.append(el('em', { textContent: 'Điền sẵn' }), el('button', { type: 'button', class: 'sua', 'aria-label': (MO[mo] ? 'Xong phần ' : 'Sửa phần ') + phu.toLowerCase(), textContent: MO[mo] ? 'Xong' : 'Sửa', on: { click: () => { MO[mo] = !MO[mo]; draw(); const p = document.querySelector('.ph-' + ma), t = MO[mo] && p.querySelector('input,textarea'); if (t) t.focus({ preventScroll: true }); else p.querySelector('.sua').focus({ preventScroll: true }); } } }));
  return el('section', { class: 'ph-s ph-' + ma }, [h].concat(than.filter(Boolean)));
}
function hangDd(s) {
  const a = diemDanh(s), co = DD[vnKey(s.name)];
  if (MO.dd) {
    const l = o1(s, 'attendance', 'Số buổi đi học', '', 'Ví dụ: 7/8'); l.querySelector('input').addEventListener('input', () => { s.attTay = true; });
    return [l, co ? el('button', { type: 'button', class: 'sua', textContent: 'Lấy lại điểm danh của văn phòng', on: { click: () => { delete s.attTay; fillDd(); MO.dd = false; touch(); draw(); } } }) : null];
  }
  if (!a.days.length) return [el('p', { class: a.chu ? '' : 'trong', textContent: a.chu || 'Chưa có điểm danh tháng này. Bấm Sửa để ghi số buổi.' })];
  return [oDd(a.days)];
}
function bangBt(s) {
  return [el('div', { class: 'bt4' }, D.weeks.map((w, k) => {
    const ten = w.replace(/\s*\(.*\)/, ''), v = s.ws[k];
    return MO.bt ? o1w(s, k, ten) : el('div', { class: v ? 'co' : '' }, [el('b', { textContent: ten }), v || 'Chưa có bài']);
  })), MO.bt ? el('button', { type: 'button', class: 'sua', textContent: 'Lấy lại điểm từ bài online', on: { click: () => { fillWs(true); MO.bt = false; touch(); draw(); } } }) : null];
}
function o1w(s, k, ten) { return el('label', {}, [el('span', { textContent: ten }), el('input', { type: 'text', value: s.ws[k] || '', on: { input: (e) => { s.ws[k] = e.target.value; touch(); } } })]); }
function noiDung() {
  const c = D.common, ts = topics();
  if (!MO.nd) {
    const o = (t, v) => el('div', {}, [el('b', { textContent: t }), el('p', { class: v ? '' : 'trong', textContent: v || 'Chưa có, bấm Sửa để ghi' })]);
    return [el('div', { class: 'nd3' }, [o('Nội dung bài học', [c.topic, c.vocabulary].filter(Boolean).join('\n')), o('Ngữ pháp', c.grammar), o('Thuyết trình', c.presentation)])];
  }
  const tsel = el('select', { on: { change: (e) => {
    const t = ts.find((x) => x.topic === e.target.value); if (!t) return;
    if ((c.vocabulary || c.grammar || c.presentation) && !confirm('Thay nội dung học bằng bài mẫu ' + t.topic + '?')) { e.target.value = c.topic; return; }
    Object.assign(c, { topic: t.topic, vocabulary: t.vocabulary, grammar: t.grammar, presentation: t.presentation }); touch(); draw();
  } } }, [el('option', { value: '', textContent: ts.length ? 'Chọn bài trong lesson plan' : 'Chưa có bài mẫu cho ' + LEVEL })].concat(ts.map((t) => el('option', { value: t.topic, textContent: t.topic + ' (Day ' + t.from + '–' + t.to + ')' }))));
  tsel.value = ts.some((t) => t.topic === c.topic) ? c.topic : '';
  return [el('p', { class: 'trong', textContent: 'Phần này dùng chung cho cả lớp.' }), el('div', { class: 'hai' }, [o1(c, 'class', 'Lớp'), o1(c, 'teacher', 'Giáo viên'), o1(c, 'day', 'Ngày học'), o1(c, 'time', 'Giờ học'), el('label', {}, [el('span', { textContent: 'Bài mẫu' }), tsel]), o1(c, 'topic', 'Chủ đề')]),
    o1(c, 'vocabulary', 'Từ vựng', 'textarea'), o1(c, 'grammar', 'Ngữ pháp', 'textarea'), o1(c, 'presentation', 'Bài thuyết trình mẫu', 'textarea')];
}
function draw() {
  const f = $('form'); if (BOO) BOO.mat(); if (cur >= D.students.length) cur = 0;
  const c = D.common, s = D.students[cur], moi = !s.name && !s.nickname;
  const tt = (t, v) => (v ? el('span', {}, [t + ' ', el('b', { textContent: v })]) : ''), vn = vidNote(s), g = 'Bấm vào đây để viết';
  const ph = el('article', { class: 'ph stu on', 'aria-label': 'Phiếu nhận xét của ' + tenBe(s, cur) }, [
    el('header', { class: 'ph-t' }, [el('img', { class: 'lg', src: '../superkids/assets/logo-icon.png', alt: '' }), el('div', {}, [el('small', { textContent: 'PEEKABOO ENGLISH CENTER' }), el('h2', { textContent: 'MONTHLY REPORT CARD' }), el('p', { textContent: 'Kết quả học tập & nhận xét trong tháng ' + +thang.slice(5) })]), el('img', { class: 'bo', src: '../theme/boo/report.png', alt: '' })]),
    el('div', { class: 'ph-n' }, [el('div', { class: 'ten' }, [o1(s, 'nickname', 'Nickname', '', 'Nickname'), o1(s, 'name', 'Họ và tên', '', 'Họ và tên')]), el('p', {}, [tt('Lớp', c.class), tt('Giáo viên', c.teacher), tt('Ngày', c.day), tt('Giờ', c.time)])]),
    phan('dd', 'ATTENDANCE', 'Điểm danh', hangDd(s), 'dd', !MO.dd && diemDanh(s).days.length ? diemDanh(s).tong : ''),
    phan('bt', 'WORKSHEETS', 'Bài tập online theo tuần', bangBt(s), 'bt'),
    phan('nh', 'HOMEWORK', 'Bài tập về nhà', [el('div', { class: 'hai' }, [o1(s, 'workbook', 'Workbook'), o1(s, 'listening', 'Lồng tiếng Listening (Zalo)'), o1(s, 'kidsaz', 'Lồng tiếng Kids A-Z')]), o1(s, 'video', 'Video trả bài', 'textarea'), vn]),
    phan('tt', 'PRESENTATION', 'Nhận xét phần thuyết trình', [o1(s, 'presentation', 'Thuyết trình', 'textarea', g)]),
    phan('nx', 'TEACHER’S FEEDBACK', 'Nhận xét của giáo viên', [o1(s, 'behaviour', s.chung ? 'Nhận xét chung' : 'Thái độ', 'textarea', g), o1(s, 'language', 'Khả năng ngôn ngữ', 'textarea', g), o1(s, 'assistance', 'Hướng hỗ trợ', 'textarea', g)]),
    phan('nd', 'LESSON CONTENT', 'Nội dung học trong tháng', noiDung(), 'nd'),
    D.students.length > 1 ? el('div', { class: 'ph-c' }, [-1, 1].map((n) => { const i = (cur + n + D.students.length) % D.students.length; return el('button', { type: 'button', class: 'sua', textContent: n < 0 ? '‹ ' + tenBe(D.students[i], i) : 'Bé tiếp theo: ' + tenBe(D.students[i], i) + ' ›', on: { click: () => { chon(i); document.querySelector('.ph').scrollIntoView(); } } }); })) : '',
  ].filter(Boolean));
  const mt = mtBox(s), ben = el('div', { class: 'ph-b' }, [mt, histBox(s), el('div', { class: 'ph-k' }, [
    el('button', { type: 'button', class: 'sua', textContent: 'Thêm bé', on: { click: () => { D.students.push(newStu()); fillWs(false); chon(D.students.length - 1); touch(); document.querySelector('.ph .o-nickname input').focus(); } } }),
    el('button', { type: 'button', class: 'sua', textContent: 'Xoá bé này khỏi phiếu', on: { click: () => { if (confirm('Xoá ' + tenBe(s, cur) + ' khỏi phiếu nhận xét?')) { D.students.splice(cur, 1); if (!D.students.length) D.students.push(newStu()); cur = 0; touch(); draw(); preview(); } } } })])].filter(Boolean));
  f.replaceChildren(ph); $('ben').replaceChildren(ben);
  f.querySelectorAll('textarea').forEach(cao); thanh();
}
const tenBe = (s, i) => s.nickname || String(s.name || '').split(' ').slice(-2).join(' ') || 'Bé ' + (i + 1);
const VIET = ['presentation', 'behaviour', 'language', 'assistance'], coNx = (s) => VIET.some((k) => String(s[k] || '').trim());
/* mục phải có của một bé: file gộp chung một cột nhận xét thì chỉ cần cột đó, file không có cột nào thì không tính cột đó là thiếu */
const canMuc = (s, k) => !VIET.includes(k) || (s.chung ? k === 'behaviour' : !D.cot || D.cot.includes(k)), xongBe = (s) => VIET.every((k) => !canMuc(s, k) || String(s[k] || '').trim());
function chon(i) { cur = (i + D.students.length) % D.students.length; MO = MO.nd ? { nd: true } : {}; draw(); preview(); }

/* ---------- thanh nút: đổi bé, kiểm tra lỗi, chép và dán, hoàn thành ---------- */
function thanh() {
  const who = $('who'), n = D.students.length, x = D.students.filter(xongBe).length;
  who.replaceChildren(...D.students.map((s, i) => el('option', { value: i, textContent: (xongBe(s) ? '✓ ' : '') + (i + 1) + '. ' + ([s.nickname, s.name].filter(Boolean).join(' – ') || 'Bé mới') }))); who.value = cur;
  $('dem').textContent = 'Xong ' + x + '/' + n + ' bé'; $('truoc').disabled = $('sau').disabled = n < 2;
  $('dan').hidden = !CHEP || CHEP.s === D.students[cur]; if (CHEP) $('dan').textContent = 'Dán của ' + CHEP.ten + ' cho ' + tenBe(D.students[cur], cur);
  $('bodan').hidden = !LUI || LUI.s !== D.students[cur];
}
/* chép mọi phần cô viết; điểm danh, bài tập, điểm và video của từng bé thì không chép. Dán sang bé khác thì đổi tên bé cũ thành tên bé mới */
let CHEP = null, LUI = null;
const MUC = ['workbook', 'listening', 'kidsaz'].concat(VIET), MTEN = { workbook: 'Workbook', listening: 'Listening', kidsaz: 'Kids A-Z', presentation: 'Thuyết trình', behaviour: 'Thái độ', language: 'Khả năng ngôn ngữ', assistance: 'Hướng hỗ trợ' };
function doiTen(t, a, b) {
  const moi = b.nickname || String(b.name).trim().split(/\s+/).pop(); if (!moi) return t;
  const cu = [a.name, String(a.name || '').trim().split(/\s+/).slice(-2).join(' '), a.nickname].map((x) => String(x || '').trim()).filter((x, i, m) => x.length > 1 && m.indexOf(x) === i).sort((x, y) => y.length - x.length);
  return cu.reduce((r, x) => r.replace(new RegExp('(^|[^\\p{L}])' + x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?!\\p{L})', 'gu'), (m, p) => p + moi), String(t));
}
$('chep').addEventListener('click', () => {
  const s = D.students[cur], co = MUC.filter((k) => String(s[k] || '').trim()); if (!co.length) { status('Phiếu của ' + tenBe(s, cur) + ' chưa có gì để chép.', 'bad'); return; }
  CHEP = { s, ten: tenBe(s, cur), a: { name: s.name, nickname: s.nickname }, v: Object.fromEntries(co.map((k) => [k, s[k]])) };
  try { navigator.clipboard.writeText(co.map((k) => MTEN[k] + ': ' + s[k]).join('\n')).catch(() => {}); } catch (e) {}
  thanh(); status('Đã chép phiếu của ' + CHEP.ten + '. Qua bé khác rồi bấm Dán nhé.', 'ok');
});
$('dan').addEventListener('click', () => {
  const s = D.students[cur], de = Object.keys(CHEP.v).filter((k) => String(s[k] || '').trim()); if (de.length && !confirm(tenBe(s, cur) + ' đã có ' + de.map((k) => MTEN[k]).join(', ') + '. Thay bằng nội dung vừa chép?')) return;
  LUI = { s, v: Object.fromEntries(Object.keys(CHEP.v).map((k) => [k, s[k]])) };
  Object.entries(CHEP.v).forEach(([k, v]) => { s[k] = doiTen(v, CHEP.a, s); }); touch(); draw(); preview(); status('Đã dán cho ' + tenBe(s, cur) + ' và đổi tên bé. Bạn sửa lại cho hợp với bé nhé.', 'ok');
});
$('bodan').addEventListener('click', () => { Object.assign(LUI.s, LUI.v); LUI = null; touch(); draw(); preview(); });
/* ---------- PNX mẫu: mỗi cấp độ một phiếu viết sẵn (mau.js), chỉ để xem ---------- */
const DDM = ['c', 'c', 'c', 'p', 'c', 'c', 'c', 'c'];
function mauPhieu(i) {
  const m = MAU[i], nay = new Date(), t = nay.getMonth() + 1, ng = [2, 4, 9, 11, 16, 18, 23, 25].map((d) => d + '/' + t);
  const lv = m.tpl ? m.tpl[0] : '', t0 = m.tpl ? short((TPL[lv] || []).find((x) => x.topic === m.tpl[1])) : m.nd;
  const c = Object.assign({ class: m.lop || lv, teacher: 'Ms. Peekaboo', day: 'T3 – T5', time: '17:30' }, t0 || {}, m.noi ? { presentation: m.noi } : {});
  const a = m.mock && m.mock.length ? m.mock : null, pt = (x, y) => Math.floor(x / y * 100);
  return { s: { name: 'Học sinh mẫu', nickname: 'Boo', workbook: m.workbook, listening: m.listening, kidsaz: m.kidsaz, video: m.video, presentation: m.presentation, behaviour: m.behaviour, language: m.language, assistance: m.assistance, ws: m.ws },
    m: { c, noi: !!m.noi, level: lv, weeks: ['Week 1', 'Week 2', 'Week 3', 'Week 4'], mock: a && { rows: [['Nghe', a[0], a[1], pt(a[0], a[1])], ['Đọc', a[2], a[3], pt(a[2], a[3])]], tong: Math.floor((pt(a[0], a[1]) + pt(a[2], a[3])) / 2), gy: a[4] },
      att: { tong: '7/8 buổi', chu: '', days: ng.map((d, n) => ({ d, k: DDM[n], bu: DDM[n] === 'p' ? 13 + '/' + t : '' })) } } };
}
const DAU = { c: 'M7 12.4l3.4 3.6L17 8.6', p: 'M16.4 9.5A5 5 0 1 0 17 13M16.8 6.2v3.6h-3.6', v: 'M8.7 8.7l6.6 6.6M15.3 8.7l-6.6 6.6' };
function oDd(days) {
  return el('div', { class: 'ddn' }, days.map((d) => {
    const k = d.k === 'c' ? 'c' : d.bu ? 'p' : 'v', o = el('div', { class: k }, [el('b', { textContent: d.d }), k === 'c' ? 'Có mặt' : k === 'p' ? 'Bù ' + d.bu : 'Vắng']);
    o.insertAdjacentHTML('afterbegin', `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5"/><path d="${DAU[k]}"/></svg>`); return o;
  }));
}
async function moMau(i) {
  const d = $('mau'); if (i < 0) i = 0; if (!Object.keys(TPL).length) TPL = await fetch('pnx/templates.json').then((r) => r.json()).catch(() => ({}));
  const { s, m } = mauPhieu(i), c = m.c, hop = (ma, ten, phu, than, tong) => el('section', { class: 'ph-s ph-' + ma }, [el('div', { class: 'ph-h' }, [el('h3', { textContent: ten }), el('small', { textContent: phu }), tong ? el('b', { class: 'tong', textContent: tong }) : '']), ...than]);
  const chu = (t, v) => el('div', { class: 'mv' }, [el('b', { textContent: t }), el('p', { textContent: v })]), nd = (t, v) => el('div', {}, [el('b', { textContent: t }), el('p', { textContent: v })]);
  const sel = el('select', { id: 'mausel', 'aria-label': 'Chọn cấp độ', on: { change: (e) => moMau(+e.target.value) } }, MAU.map((x, n) => el('option', { value: n, textContent: x.ten }))); sel.value = i;
  const inn = el('details', { class: 'mi' }, [el('summary', { textContent: 'Xem bản in của phiếu mẫu' })]);
  inn.addEventListener('toggle', async () => { if (inn.open && !inn.querySelector('canvas')) (await pages(s, 2, m)).forEach((v) => inn.append(v)); });
  d.replaceChildren(el('div', { class: 'mh' }, [el('b', { textContent: 'PNX mẫu' }), sel, el('button', { type: 'button', textContent: 'Đóng', on: { click: () => d.close() } })]),
    el('div', { class: 'mb' }, [el('p', { class: 'mg', textContent: 'Phiếu mẫu để tham khảo cách viết: khen trước, nêu lỗi cụ thể kèm câu đúng, rồi cách luyện ở nhà. Bạn viết lại theo từng bé nhé.' }),
      el('article', { class: 'ph', 'aria-label': 'Phiếu mẫu ' + MAU[i].ten }, [
        el('header', { class: 'ph-t' }, [el('img', { class: 'lg', src: '../superkids/assets/logo-icon.png', alt: '' }), el('div', {}, [el('small', { textContent: 'PEEKABOO ENGLISH CENTER' }), el('h2', { textContent: 'MONTHLY REPORT CARD' }), el('p', { textContent: 'Phiếu mẫu cấp độ ' + MAU[i].ten })]), el('img', { class: 'bo', src: '../theme/boo/report.png', alt: '' })]),
        el('div', { class: 'ph-n' }, [el('div', { class: 'ten' }, [el('b', { class: 'mn', textContent: s.nickname }), s.name]), el('p', {}, [['Lớp', c.class], ['Giáo viên', c.teacher], ['Ngày', c.day], ['Giờ', c.time]].map(([t, v]) => el('span', {}, [t + ' ', el('b', { textContent: v })])))]),
        hop('dd', 'ATTENDANCE', 'Điểm danh', [oDd(m.att.days)], m.att.tong),
        m.mock ? hop('bt', 'MOCK TEST', 'Điểm thi thử', [el('div', { class: 'bt4' }, m.mock.rows.map((r) => el('div', { class: 'co' }, [el('b', { textContent: r[0] }), r[1] + '/' + r[2] + ' (' + r[3] + '%)'])).concat(el('div', { class: 'co' }, [el('b', { textContent: 'Gợi ý' }), m.mock.gy])))], 'Tổng ' + m.mock.tong + '%') : '',
        hop('bt', 'WORKSHEETS', 'Bài tập online theo tuần', [el('div', { class: 'bt4' }, s.ws.map((v, k) => el('div', { class: 'co' }, [el('b', { textContent: 'Week ' + (k + 1) }), v])))]),
        hop('nh', 'HOMEWORK', 'Bài tập về nhà', [el('div', { class: 'hai' }, [chu('Workbook', s.workbook), chu('Lồng tiếng Listening (Zalo)', s.listening), chu('Lồng tiếng Kids A-Z', s.kidsaz)]), chu('Video trả bài', s.video)]),
        hop('tt', 'PRESENTATION', 'Nhận xét phần thuyết trình', [chu('Thuyết trình', s.presentation)]),
        hop('nx', 'TEACHER’S FEEDBACK', 'Nhận xét của giáo viên', [chu('Thái độ', s.behaviour), chu('Khả năng ngôn ngữ', s.language), chu('Hướng hỗ trợ', s.assistance)]),
        hop('nd', 'LESSON CONTENT', 'Nội dung học trong tháng', [el('div', { class: 'nd3' }, [nd('Nội dung bài học', [c.topic, c.vocabulary].filter(Boolean).join('\n')), nd('Ngữ pháp', c.grammar), c.presentation ? nd('Thuyết trình', c.presentation) : ''])]),
      ].filter(Boolean)), inn]));
  if (!d.open) d.showModal(); d.querySelector('.mb').scrollTop = 0;
}
$('maub').addEventListener('click', () => moMau(mauCua(LEVEL || LOP)));

$('truoc').addEventListener('click', () => chon(cur - 1)); $('sau').addEventListener('click', () => chon(cur + 1));
$('loi').addEventListener('click', () => { if (BOO) BOO.kiem(); });

/* Hoàn thành: nhắc xem lại ba phần điền sẵn, bé chưa viết xong và lỗi Boo thấy, rồi mới lưu và nộp phiếu.
   last: ngày test của phiếu cần nộp, trang Giáo viên gửi qua địa chỉ. Không có last (phiếu đã nộp, mở từ chỗ khác) thì chỉ lưu */
const LAST = /^\d{4}-\d{2}-\d{2}$/.test(Q.get('last') || '') ? Q.get('last') : ''; let daNop = false;
$('xong').hidden = !!office; if (!LAST) $('xong').textContent = 'Xem lại và lưu';
function hoiXong() {
  const d = $('htd'), S = D.students, dong = () => d.close(), toi = (i, m) => { dong(); if (cur !== i) chon(i); if (m) { MO[m] = true; draw(); } const p = document.querySelector(m ? '.ph-' + m : '.ph-tt'); p.scrollIntoView({ block: 'center' }); const t = p.querySelector('input,textarea'); if (t) t.focus({ preventScroll: true }); };
  const nut = (t, f, c) => el('button', { type: 'button', class: 'sua' + (c || ''), textContent: t, on: { click: f } }), ds = (L) => el('div', { class: 'tn' }, L.map((i) => nut(tenBe(S[i], i), () => toi(i))));
  const hang = (t, chu, thieu, m, i) => el('li', {}, [el('div', {}, [el('b', { textContent: t }), el('p', { textContent: chu }), thieu ? el('p', { class: 'bad', textContent: thieu }) : '']), nut('Sửa', () => toi(i < 0 ? cur : i, m))]);
  const kDd = S.map((s, i) => (String(s.attendance || '').trim() ? -1 : i)).filter((i) => i >= 0), kBt = S.map((s, i) => (s.ws.some((x) => String(x || '').trim()) ? -1 : i)).filter((i) => i >= 0), chua = S.map((s, i) => (xongBe(s) ? -1 : i)).filter((i) => i >= 0), n = BOO ? BOO.soLoi() : 0, ke = (L) => L.map((i) => tenBe(S[i], i)).join(', ');
  const st = el('p', { role: 'status' }), ok = nut(LAST ? 'Đúng hết rồi, hoàn thành' : 'Đúng hết rồi, lưu phiếu', async () => {
    ok.disabled = true; st.className = ''; st.textContent = 'Boo đang lưu phiếu…'; let r = await save(), j = { ok: r };
    if (r && LAST) { st.textContent = 'Boo đang nộp phiếu…'; j = await post({ type: 'pnx_done', last: LAST }).catch(() => ({ ok: false })); }
    if (!j.ok) { ok.disabled = false; st.className = 'bad'; st.textContent = r ? 'Phiếu đã lưu nhưng chưa nộp được, bạn bấm lại giúp Boo nhé.' : 'Chưa lưu được phiếu, bạn thử lại nhé.'; return; }
    daNop = !!LAST; if (daNop) try { parent.pnxDaNop(LOP, LAST); } catch (e) {}
    d.replaceChildren(el('img', { src: '../theme/boo/love.png', alt: '' }), el('h2', { textContent: LAST ? 'Boo nhận được phiếu rồi, cảm ơn cô nha!' : 'Phiếu đã lưu xong!' }), LAST ? el('p', { textContent: 'Văn phòng sẽ xem và xác nhận.' }) : '', el('div', { class: 'ct' }, [nut('Đóng', dong, ' c')]));
  }, ' c');
  d.replaceChildren(el('h2', { textContent: 'Mình xem lại trước khi hoàn thành nhé!' }), el('p', { textContent: 'Ba phần này máy điền sẵn, bạn nhìn lại giúp Boo:' }), el('ul', {}, [
    hang('Điểm danh', S.length + ' bé. ' + S.slice(0, 3).map((s, i) => tenBe(s, i) + ' ' + (diemDanh(s).tong || s.attendance || 'chưa có')).join(', ') + (S.length > 3 ? '…' : ''), kDd.length ? 'Chưa có: ' + ke(kDd) : '', 'dd', kDd.length ? kDd[0] : -1),
    hang('Bài tập online', S.length - kBt.length + '/' + S.length + ' bé có bài trong tháng', kBt.length ? 'Chưa có: ' + ke(kBt) : '', 'bt', kBt.length ? kBt[0] : -1),
    hang('Nội dung học', D.common.topic || 'Chưa có chủ đề', '', 'nd', -1)]),
    chua.length ? el('div', { class: 'cb' }, [el('b', { textContent: 'Còn ' + chua.length + ' bé chưa viết đủ nhận xét:' }), ds(chua)]) : '',
    n ? el('div', { class: 'cb' }, [el('b', { textContent: 'Boo thấy ' + n + ' chỗ cần xem lại.' }), nut('Kiểm tra lỗi', () => { dong(); BOO.kiem(); })]) : '',
    st, el('div', { class: 'ct' }, [nut('Để mình xem lại', dong), ok]));
  d.showModal();
}
$('xong').addEventListener('click', hoiXong);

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
function touch() { dirty = sua = true; status('Not saved yet…'); try { localStorage.setItem('pnx-' + LOP + '-' + thang, JSON.stringify(D)); } catch (e) {} clearTimeout(pvT); pvT = setTimeout(preview, 600); thanh(); if (BOO) BOO.soi(); }
async function save() {
  if (!D.students.some((s) => s.name || s.nickname)) { status(T('Please add a student first.', 'Phiếu chưa có tên bé nào nên chưa lưu được.'), 'bad'); return false; }
  status('Saving…');
  const j = await post({ type: 'pnx_save', thang, data: D }).catch(() => ({ ok: false, error: 'Could not reach the server.' }));
  if (j.ok) { dirty = sua = false; status('✔ Saved at ' + j.at, 'ok'); } else status('✘ ' + (errEn(j.error) || 'Could not save'), 'bad');
  return !!j.ok;
}
$('save').addEventListener('click', save);
if (!office) setInterval(() => { if (dirty && D) save(); }, 60000); // văn phòng chỉ lưu khi bấm Save
window.addEventListener('beforeunload', (e) => { if (dirty && !office) { e.preventDefault(); e.returnValue = ''; } });
$('thang').addEventListener('change', () => { if (dirty && !confirm('This report card is not saved. Change month anyway?')) return; load(); });
$('who').addEventListener('change', (e) => chon(+e.target.value));

/* ---------- xem trước & PDF (bản vẽ của Report Card Designer) ---------- */
const imgs = {};
const loadImg = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
const assets = (async () => {
  const faces = [new FontFace('RCHead', 'url(pnx/fonts/montserrat.woff)', { weight: '100 900' }), new FontFace('RCBody', 'url(pnx/fonts/fira-regular.woff)', { weight: '400' }),
    new FontFace('RCBody', 'url(pnx/fonts/fira-semibold.woff)', { weight: '600 900' }), new FontFace('RCBody', 'url(pnx/fonts/fira-italic.woff)', { weight: '400', style: 'italic' })];
  await Promise.all(faces.map((x) => x.load().then((ff) => document.fonts.add(ff)).catch(() => null)));
  await Promise.race([Promise.all(['800 20px "Baloo 2"', '400 14px "Nunito"', '700 14px "Nunito"'].map((x) => document.fonts.load(x, 'Aă').catch(() => null))), new Promise((r) => setTimeout(r, 3500))]);
  const [logo, m1, m2, m3] = await Promise.all(['logo', 'glasses', 'happy', 'laugh'].map((n) => loadImg('pnx/img/' + n + '.webp')));
  const chim = await loadImg('../superkids/assets/logo.png');
  Object.assign(imgs, { logo, chim, mascot1: m1, mascot2: m2, mascot3: m3 });
})();
/* ---------- ô "Nội dung học" cuối phiếu: link tới trang chi tiết noidung/<level>/<unit>.html ---------- */
const qrLib = new Promise((ok) => { if (window.qrcode) return ok(window.qrcode); const sc = document.createElement('script'); sc.src = 'pnx/vendor/qrcode.js'; sc.onload = () => ok(window.qrcode); sc.onerror = () => ok(null); document.head.append(sc); });
let QR = null; qrLib.then((q) => { QR = q; });
/* tên bài ghi trên Drive hay lệch chút ("MY BODY" / "BODY", "COLOR" / "COLORS") vẫn là một bài */
const tenBai = (t) => vnKey(t).split(' ').filter((w) => !/^(MY|THE|A|AN|OUR|AND)$/.test(w)).map((w) => w.replace(/S$/, '')).join(' ');
const baiMau = (c, level) => { const k = tenBai(c.topic); return k ? (TPL[level] || []).findIndex((t) => tenBai(t.topic) === k) : -1; };
/* bài có trong lesson plan của cấp độ thì mở trang bài đó; còn lại mở trang nội dung của lớp (noidung/lop.html, lấy từ phiếu đã lưu hoặc file Drive) */
function contentUrl(c, level, mau) {
  const i = baiMau(c, level); if (i >= 0) return new URL('../noidung/' + level.toLowerCase().replace(/\s+/g, '-') + '/' + (i + 1) + '.html', location.href).href;
  return mau || CU || !(c.topic || c.vocabulary || c.grammar || c.presentation) ? '' : new URL('../noidung/lop.html?' + new URLSearchParams({ l: LOP, t: thang }), location.href).href;
}
/* nội dung bài học tự điền, cô không phải nhập: chỉ điền ô còn trống. Trả về true khi có điền thêm */
async function dienBai() {
  const c = D.common, K = ['topic', 'vocabulary', 'grammar', 'presentation'], trong = () => K.filter((k) => !String(c[k] || '').trim()); if (!trong().length) return false;
  let t = null; const i = baiMau(c, LEVEL), g = LEVEL.toLowerCase().replace(/\s+/g, '-');
  if (i >= 0) t = short(topics()[i]); else if (topics().length) t = c.topic ? null : short(topicFor(c.den || BAI));
  else if (window.PKC && PKC.planOf(LEVEL, { lop: LOP })) t = await layBai(PKC.planOf(LEVEL, { lop: LOP }).replace(/^.*\/|\.html$/g, '') || g, c.den || BAI, post);
  let co = false; if (t) trong().forEach((k) => { if (t[k]) { c[k] = t[k]; co = true; } }); return co;
}
function qrMatrix(url) {
  if (!QR || !url) return null;
  try { const q = QR(0, 'M'); q.addData(url); q.make(); const n = q.getModuleCount(); return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, k) => q.isDark(r, k))); } catch (e) { return null; }
}
function contentBox(c, level, mau) {
  const url = contentUrl(c, level, mau); if (!url && !mau && !(CU && c.topic)) return null;
  const sach = (x) => x.replace(/^[\s\-–*•+#.]+|[\s"“”]+$/g, '').trim(), dai = String(c.topic || '').length > 40;   /* chủ đề dài đã có ở đầu phiếu */
  const vocab = String(c.vocabulary || '').split('\n').map((x) => sach(x.replace(/^\s*\[?DAY\s*[\d\s–-]+\]?:?/i, ''))).filter(Boolean).join(', ');
  const gram = String(c.grammar || '').split('\n').map(sach).filter(Boolean).slice(0, 4).join(' · ');
  const pres = String(c.presentation || '').split('\n').map(sach).filter((x) => x && !/^(INTRO|INTRODUCTION|PART \d.*)$/i.test(x)).slice(0, 2).join(mau && !url ? ' · ' : ' ');
  return { url, qr: qrMatrix(url), items: [
    { title: 'Nội dung bài học', icon: 'book', text: (c.topic && !(dai && vocab) ? c.topic + (vocab ? ': ' : '') : '') + vocab, url: url + '#vocab' },
    { title: 'Ngữ pháp', icon: 'star', text: gram, url: url + '#grammar' },
    { title: 'Thuyết trình', icon: 'mic', text: pres ? pres + (url && !(mau && mau.noi) ? ' (có bài mẫu)' : '') : c.topic ? 'Luyện nói theo chủ đề ' + c.topic : '', url: url + '#presentation' }].map((x) => (url ? x : { ...x, url: '' })) };
}
/* tên lớp gõ sai trong file (cùng mã lớp, cùng bộ chữ cái, thiếu hoặc đảo một hai chữ) thì in theo tên lớp trên web */
function tenLop(t) {
  const x = String(t || '').toUpperCase().trim(), y = LOP.toUpperCase(), ma = (v) => (/[A-Z]?\d+$/.exec(v) || [''])[0], chu = (v) => [...v.replace(/[^A-Z]/g, '')].sort().join('');
  if (!x || !y) return t || LOP; if (ma(x) !== ma(y) || x[0] !== y[0]) return t;
  const a = [...chu(x)], b = [...chu(y)]; let khac = 0; a.forEach((c) => { const i = b.indexOf(c); if (i < 0) khac++; else b.splice(i, 1); }); return khac + b.length <= 2 ? LOP : t;
}
/* m: phiếu mẫu { c, level, mock, att, weeks }, không có thì là phiếu của lớp */
function cardData(s, m) {
  const c = m ? m.c : D.common;
  const fb = [[s.chung ? 'Nhận xét chung' : 'Thái độ', s.behaviour], ['Khả năng ngôn ngữ', s.language], ['Hướng hỗ trợ', s.assistance]]
    .filter(([, v]) => v).map(([k, v]) => '# ' + k + '\n' + String(v).trim().replace(new RegExp('^[-•*\\s]*' + k + '[^:\\n]{0,12}:\\s*', 'i'), '')).join('\n');
  const sh = [['Listening (Zalo)', s.listening], ['Kids A-Z', s.kidsaz]].filter(([, v]) => v).map(([k, v]) => '- ' + k + ': ' + v).join('\n');
  return {
    common: { class: m ? c.class : tenLop(c.class), topic: c.topic, teacher: c.teacher, day: c.day, time: c.time, vocabulary: c.vocabulary, grammar: c.grammar, presentation: c.presentation, shadowing: '' },
    content: contentBox(c, m ? m.level : LEVEL, m),
    student: { name: s.name, nickname: s.nickname, worksheets: '', workbook: s.workbook, video: s.video || '', mock: m ? m.mock : CU ? null : mtCua(s), att: m ? m.att : diemDanh(s), shadowing: sh, presentation: s.presentation, feedback: fb,
      parts: { worksheets: (m ? m.weeks : D.weeks).map((w, i) => ({ label: w.replace(/\s*\(.*\)/, ''), value: s.ws[i] || '' })) } },
  };
}
async function pages(s, k, m) {
  await assets; await qrLib;
  /* chữ nhận xét từ 12 pt; nhận xét dài thì phiếu có trang 2, trang 3 */
  return renderAll(cardData(s, m), 'vang', imgs, k);
}
/* bản in chỉ vẽ khi mở khung Xem bản in */
if (office && Q.get('kt') !== '1') $('bi').open = true;
$('bi').addEventListener('toggle', () => preview());
async function preview() {
  if (!D || !D.students[cur] || !$('bi').open) return;
  const cs = await pages(D.students[cur], 1); const box = $('cv'); box.textContent = ''; cs.forEach((c) => box.append(c));
}
const jpeg = (cv) => new Promise((ok) => cv.toBlob((b) => b.arrayBuffer().then((a) => ok({ jpeg: new Uint8Array(a), w: cv.width, h: cv.height, links: cv.links || [] })), 'image/jpeg', 0.9));
function gray(cv) {
  const x = cv.getContext('2d'), d = x.getImageData(0, 0, cv.width, cv.height), a = d.data;
  for (let i = 0; i < a.length; i += 4) a[i] = a[i + 1] = a[i + 2] = a[i] * 0.299 + a[i + 1] * 0.587 + a[i + 2] * 0.114;
  x.putImageData(d, 0, 0); return cv;
}
const veBe = async (s) => { const out = []; for (const cv of await pages(s, 2)) out.push(await jpeg($('ink').value ? gray(cv) : cv)); return out; };
function tai(blob, ten) {
  const url = URL.createObjectURL(blob), a = el('a', { href: url, download: ten }); a.click(); // không gắn vào trang: văn phòng đã đăng nhập, print-lock.js khỏi hỏi lại mật khẩu
  setTimeout(() => URL.revokeObjectURL(url), 60000); status((IN ? '✔ Đã tải ' : '✔ Created ') + ten, 'ok');
}
async function pdf(list, name) {
  if (!office) return;
  status(IN ? 'Đang tạo PDF…' : 'Creating PDF…');
  const out = [];
  for (const s of list) out.push(...await veBe(s));
  tai(new Blob([makePdf(out, 'Peekaboo Report Card ' + LOP)], { type: 'application/pdf' }), name + '.pdf');
}
/* cả lớp, mỗi bé một file PDF riêng, gom trong một file .zip */
async function pdfTach(list, name) {
  if (!office) return;
  const files = [], co = new Set();
  for (let i = 0; i < list.length; i++) {
    status('Đang tạo phiếu ' + (i + 1) + '/' + list.length + '…'); const s = list[i];
    const goc = String(i + 1).padStart(2, '0') + '_' + safe([s.nickname, s.name].filter(Boolean).join(' ') || 'be'); let ten = goc; for (let n = 2; co.has(ten); n++) ten = goc + '_' + n; co.add(ten);
    files.push({ name: ten + '.pdf', data: new Uint8Array(await new Blob([makePdf(await veBe(s), 'Peekaboo Report Card ' + LOP)]).arrayBuffer()) });
  }
  tai(makeZip(files), name + '.zip');
}
const safe = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'D').replace(/[^\w-]+/g, '_');
/* ---------- in thẳng ra máy in: vẽ các phiếu vào một khung ẩn, mỗi bé một trang A4 ---------- */
async function inGiay(list, ca) {
  status('Đang chuẩn bị ' + list.length + ' phiếu để in…');
  const f = el('iframe', { title: 'Bản in', style: 'position:fixed;left:-9999px;top:0;width:794px;height:1123px;border:0' }); document.body.append(f);
  const d = f.contentDocument, W = f.contentWindow; d.title = LOP + ' ' + thang;
  d.head.append(Object.assign(d.createElement('style'), { textContent: '@page{size:A4 portrait;margin:0}html,body{margin:0}img{display:block;width:210mm;height:296.8mm;break-after:page}img:last-child{break-after:auto}' }));
  for (const s of list) for (const cv of await pages(s, 2)) { const i = d.createElement('img'); i.src = ($('ink').value ? gray(cv) : cv).toDataURL('image/jpeg', 0.92); d.body.append(i); await i.decode().catch(() => {}); }
  W.addEventListener('afterprint', () => { status(''); if (ca) parent.postMessage({ pnxIn: 1 }, location.origin); setTimeout(() => f.remove(), 1000); }, { once: true });
  window.PKPrintLock && PKPrintLock.ghi('in', 'Phiếu nhận xét ' + LOP + ' ' + thang + ' (' + list.length + ' bé)'); status('Đang mở hộp thoại in…'); W.focus(); W.print();
}
/* thanh in: màu, tháng, tải PDF, in cả lớp; hàng tên các bé, in riêng bé đang xem */
function inThanh(co) {
  /* chỉ in bé đã có nhận xét của cô; bé chưa có thì ghi tên ra để văn phòng biết */
  const chua = D.students.filter((s) => !VIET.some((k) => String(s[k] || '').trim())).map(tenBe), thay = co && chua.length < D.students.length;
  if (thay) { D.students = D.students.filter((s) => VIET.some((k) => String(s[k] || '').trim())); cur = 0; preview(); }
  dirty = sua = false; status(thay ? (chua.length ? 'Chưa có nhận xét nên không in: ' + chua.join(', ') + '.' : '') : co ? 'Phiếu tháng này chưa có nhận xét của cô.' : 'Tháng này chưa có phiếu nào được lưu. Bạn chọn tháng khác nhé.', 'bad'); co = thay; $('cv').hidden = !co;
  const n = D.students.length, nut = (t, c, f) => { const b = el('button', { type: 'button', class: c, textContent: t, on: { click: async () => { const L = $('inb').querySelectorAll('button'); L.forEach((x) => { x.disabled = true; }); try { await f(); } catch (e) { status('Chưa làm được, bạn thử lại nhé.', 'bad'); } finally { L.forEach((x) => { x.disabled = false; }); } } } }); return b; }, ten = LOP + '_' + thang;
  const be = el('div', { class: 'inb-t', role: 'group', 'aria-label': 'Chọn bé' }, D.students.map((s, i) => el('button', { type: 'button', textContent: tenBe(s, i), 'aria-pressed': String(i === cur), on: { click: (e) => { cur = i; preview(); be.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.target))); $('cv').scrollIntoView({ block: 'nearest' }); } } })));
  $('inb').replaceChildren(el('div', {}, [$('thang'), $('ink'), ...(co ? [nut('PDF cả lớp', '', () => pdf(D.students, safe(ten + '_ca-lop'))), nut('PDF từng bé', '', () => pdfTach(D.students, safe(ten + '_tung-be'))), nut('In cả lớp (' + n + ' bé)', 'c', () => inGiay(D.students, true))] : [])]),
    ...(co ? [el('div', {}, [be, nut('In bé này', '', () => inGiay([D.students[cur]], false))])] : []), $('st'));
}
$('pdf1').addEventListener('click', () => { const s = D.students[cur]; pdf([s], safe(LOP + '_' + thang + '_' + (s.nickname || s.name || 'be'))); });
$('pdftach').addEventListener('click', async () => { const b = $('pdftach'); b.disabled = true; try { await pdfTach(D.students, safe(LOP + '_' + thang + '_tung-be')); } catch (e) { status('Chưa tạo được file, bạn thử lại nhé.', 'bad'); } finally { b.disabled = false; } });
$('pdfall').addEventListener('click', () => pdf(D.students, safe(LOP + '_' + thang + '_ca-lop')));

/* Boo soi lỗi và gợi ý câu (boo.js): giáo viên lúc viết, văn phòng lúc xem phiếu */
/* tải riêng: máy quá cũ không chạy được Boo thì phiếu vẫn mở và lưu bình thường */
if (!IN) import('./boo.js?v=4').then(({ Boo }) => { BOO = Boo({ D: () => D, hist: () => HIST, thang: () => thang, lop: LOP, level: LEVEL, key: vnKey, muc: KTM, kt: KT,
  chon: (i) => { if (cur !== i) chon(i); }, mo: (k) => { if (k === 'attendance' && !MO.dd) { MO.dd = true; draw(); } }, dem: (n) => { $('loi').textContent = n ? 'Kiểm tra lỗi (' + n + ')' : 'Kiểm tra lỗi'; $('loi').classList.toggle('co', !!n); }, ve: () => { draw(); preview(); }, touch, cao: () => document.querySelectorAll('#form textarea').forEach(cao), luu: save, chuaLuu: () => sua, web: () => { if (!KT && MODE === 'drive') setMode('web'); },
  bao: KT ? (l, d) => { KTL = l; KTD = d; ktBao(ktCo); } : null }); if (D) { draw(); BOO.ngay(); } }).catch(() => {});
if (window.PKMT) { PKMT.init(EP, cred[0], cred[1], { vp: !!office }); PKMT.khi(() => { if (D) { draw(); preview(); } }); }
load();
