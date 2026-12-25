// Boo soi lỗi phiếu nhận xét, chạy ngay trên máy người dùng: nội dung phiếu không gửi đi đâu.
// soi(D, { muc, hist, dd, key }) → [{ i, k, loai, tu, sua, chu, vt }]
//   i: bé thứ mấy, k: ô nào, loai: thieu | chinhta | ten | lap | giong | cc | dau; tu: chữ sai, sua: chữ đề nghị, vt: vị trí trong ô
// tu-dien.json: { en: từ tiếng Anh thông dụng, tieng: các tiếng hay gặp trong phiếu (hay gặp nhất đứng đầu), doi: cặp tiếng hay đi với nhau }. Không có tên riêng
export const O = [['presentation', 'Thuyết trình'], ['behaviour', 'Thái độ'], ['language', 'Khả năng ngôn ngữ'], ['assistance', 'Hướng hỗ trợ']];
const DAU = /[\u0300\u0301\u0303\u0309\u0323]/g;                       // năm dấu thanh; dấu mũ, móc, trăng thì giữ
const boThanh = (s) => s.normalize('NFD').replace(DAU, '').normalize('NFC');
export const tron = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
const thanh = (s) => (s.normalize('NFD').match(DAU) || []).length;

/* ---------- âm tiết tiếng Việt: âm đầu + vần + thanh ---------- */
const DAUAM = 'ngh|ng|nh|ch|gh|gi|kh|ph|th|tr|qu|b|c|d|đ|g|h|k|l|m|n|p|r|s|t|v|x|';
const VAN = new Set(('a ac ach ai am an ang anh ao ap at au ay ă ăc ăm ăn ăng ăp ăt â âc âm ân âng âp ât âu ây e ec em en eng eo ep et ê êch êm ên ênh êp êt êu i ia ich im in inh ip it iu iêc iêm iên iêng iêp iêt iêu ' +
  'o oa oac oach oai oam oan oang oanh oao oap oat oay oă oăc oăm oăn oăng oăt oc oe oen oeo oet oi om on ong oong op ot ô ôc ôi ôm ôn ông ôp ôt ơ ơi ơm ơn ơp ơt u ua uân uâng uât uây uc uê uêch uênh ui um un ung uơ up ut uy uya uych uyên uyêt uynh uyt uyu uôc uôi uôm uôn uông uôt ' +
  'ư ưa ưc ưi ưm ưn ưng ưt ưu ươc ươi ươm ươn ương ươp ươt ươu y yên yêm yêt yêu yêng ynh ych').split(' '));
const RE_AM = new RegExp('^(' + DAUAM + ')(.+)$');
export function laTV(w) {
  w = w.toLowerCase().normalize('NFC'); if (w === 'gì' || w === 'gìn') return true; if (thanh(w) > 1) return false;
  const co = thanh(w), t = boThanh(w), dung = (d, v) => {
    if (!VAN.has(v)) return false;
    if (/(c|ch|p|t)$/.test(v) && !/[\u0301\u0323]/.test(w.normalize('NFD'))) return false;   // hoc, tôt: thiếu dấu sắc hoặc nặng
    if (/^[eêi]|^y/.test(v) ? /^(c|g|ng)$/.test(d) : /^(k|gh|ngh)$/.test(d)) return d === 'k' && /^y/.test(v);
    if (d === '' && co === 0 && v.length === 1) return /[aoôơuưeêiyă]/.test(v);
    return true;
  };
  const m = t.match(RE_AM); if (m && dung(m[1], m[2])) return true;
  if (/^gi/.test(t) && (dung('gi', 'i' + t.slice(2)) || dung('d', t.slice(1)))) return true;   // giếng, gìn
  if (/^qu/.test(t) && dung('q', 'u' + t.slice(2))) return true;                                // quyết, quân
  return VAN.has(t) && dung('', t);
}

/* ---------- lỗi hay gặp mà từng chữ vẫn đúng ---------- */
const HAY = [['vì vây', 'vì vậy'], ['suất sắc', 'xuất sắc'], ['xuất xắc', 'xuất sắc'], ['suất xắc', 'xuất sắc'], ['bổ xung', 'bổ sung'], ['xắp xếp', 'sắp xếp'], ['sắp sếp', 'sắp xếp'], ['xử dụng', 'sử dụng'], ['sữ dụng', 'sử dụng'], ['sử lý', 'xử lý'],
  ['tập chung', 'tập trung'], ['trôi trảy', 'trôi chảy'], ['chôi chảy', 'trôi chảy'], ['chia sẽ', 'chia sẻ'], ['cũng cố', 'củng cố'], ['nghĩ học', 'nghỉ học'], ['giành thời gian', 'dành thời gian'], ['khã năng', 'khả năng'], ['kỷ năng', 'kỹ năng'], ['kỉ năng', 'kỹ năng'],
  ['năng nỗ', 'năng nổ'], ['mạnh dạng', 'mạnh dạn'], ['nhúc nhát', 'nhút nhát'], ['nghiêm chỉn', 'nghiêm chỉnh'], ['lể phép', 'lễ phép'], ['dể dàng', 'dễ dàng'], ['dể hiểu', 'dễ hiểu'], ['cải thiên', 'cải thiện'], ['vững vàn', 'vững vàng'], ['rỏ ràng', 'rõ ràng'], ['to rỏ', 'to rõ'], ['cãi thiện', 'cải thiện'], ['cố gắn', 'cố gắng'], ['nắm vũng', 'nắm vững'], ['cấp dộ', 'cấp độ'], ['trợ dộng', 'trợ động'], ['dộng từ', 'động từ'], ['sử dùng', 'sử dụng'], ['tốt nhát', 'tốt nhất'], ['chưa dược', 'chưa được'], ['phù hơp', 'phù hợp'], ['chắn chắn', 'chắc chắn'], ['đòi hòi', 'đòi hỏi'], ['đầy đù', 'đầy đủ'], ['chủ dộng', 'chủ động'], ['tiến dộ', 'tiến độ'], ['hoạt dộng', 'hoạt động'], ['ngũ pháp', 'ngữ pháp']];
const xep = (s) => [...s.normalize('NFD')].sort().join('');
const LAY = /^(luôn|dần|từ|thường|ngày|đôi|nhè|hay|mãi|rất|xa|to|nhỏ|người|lâu|ba|từng|bye|very|no|ha|hi|la|knock|yes|âm|con|các|là|song|tiếng|yo|cô)$/i;   // luôn luôn, từ từ… không phải gõ lặp

const chuan = (s) => String(s || '').toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const kieu = (mau, s) => (mau === mau.toUpperCase() && mau.length > 1 ? s.toUpperCase() : mau[0] === mau[0].toUpperCase() ? s[0].toUpperCase() + s.slice(1) : s);
/* hai chữ khác nhau một phím: thêm, bớt, đổi một chữ cái hoặc đảo hai chữ liền nhau */
function gan(a, b) {
  if (Math.abs(a.length - b.length) > 1 || a === b) return false; let i = 0, x = a.length, y = b.length;
  while (i < x && i < y && a[i] === b[i]) i++; while (x > i && y > i && a[x - 1] === b[y - 1]) { x--; y--; }
  return x - i <= 1 && y - i <= 1 || (x - i === 2 && y - i === 2 && a[i] === b[i + 1] && a[i + 1] === b[i]);
}
export function tuDien(j) {
  const doi = new Map(), tieng = new Map(j.tieng.split(' ').map((w, i) => [w, i]));
  j.doi.split(' ').forEach((p) => { const [a, b] = p.split('_'), k = tron(a) + '_' + tron(b); if (!doi.has(k)) doi.set(k, []); doi.get(k).push([a, b]); });
  return { en: new Set(j.en.split(' ')), doi, tieng, cap: new Set(j.doi.split(' ')) };
}
/* chữ đề nghị: tiếng gần giống nhất, ưu tiên tiếng hay đi với chữ đứng trước hoặc đứng sau */
function goiY(w, TD, tr, sa) {
  const t = tron(w); let hay = '', dm = 1e9;
  TD.tieng.forEach((bac, x) => {
    if (x.length < 2) return; const y = tron(x), cung = y === t; if (!cung && !gan(y, t) && !gan(x, w)) return;
    const d = bac + (cung ? 0 : 400) - (TD.cap.has(tr + '_' + x) ? 1500 : 0) - (TD.cap.has(x + '_' + sa) ? 1500 : 0); if (d < dm) { dm = d; hay = x; }
  });
  if (w.length > 5) for (let i = 2; i < w.length - 1; i++) { const a = w.slice(0, i), b = w.slice(i); if (TD.tieng.has(a) && TD.tieng.has(b) && tron(w) !== w) return a + ' ' + b; }   // tốtcủa
  if (hay && (tron(w) !== w || dm < 0)) return hay;
  if (/^[a-z]{4,}$/.test(w)) { const c = []; for (const x of TD.en) if (x.length > 3 && gan(x, w) && c.push(x) > 1) break; if (c.length) return c.length === 1 ? c[0] : ''; }
  return hay;
}

/* soi một đoạn chữ. boQua: tên các bé, tên cô, tên lớp (đã bỏ dấu, viết hoa) */
export function soiChu(txt, TD, boQua) {
  txt = String(txt || ''); const ra = [], them = (loai, vt, tu, sua, chu) => { if (!ra.some((x) => vt < x.vt + x.tu.length && x.vt < vt + tu.length)) ra.push({ loai, vt, tu, sua, chu }); };
  const T = [...txt.matchAll(/[\p{L}\p{M}]+(?:['’][\p{L}]+)?/gu)].map((m) => ({ w: m[0].normalize('NFC'), r: m[0], v: m.index }));
  const lien = (a, b) => b && /^[ \t]+$/.test(txt.slice(a.v + a.r.length, b.v));
  const thap = txt.toLowerCase();
  if (thap.length === txt.length) HAY.forEach(([s, d]) => { for (let p = thap.indexOf(s); p >= 0; p = thap.indexOf(s, p + 1)) if (!/\p{L}/u.test((thap[p - 1] || ' ') + (thap[p + s.length] || ' ')) && !(s === 'cũng cố' && thap.startsWith(' gắng', p + s.length))) them('chinhta', p, txt.substr(p, s.length), kieu(txt.substr(p, s.length), d), ''); });
  T.forEach((t, i) => {
    const w = t.w, l = w.toLowerCase(), n = T[i + 1];
    /* từ hoặc hai từ gõ lặp: "Tuy nhiên, Tuy nhiên" */
    if (n && l.length > 1 && l === n.w.toLowerCase() && lien(t, n) && !LAY.test(l) && w !== w.toUpperCase()) them('lap', t.v, txt.slice(t.v, n.v + n.r.length), w, '');
    const c = T[i + 2], e = T[i + 3];
    if (e && l === c.w.toLowerCase() && n.w.toLowerCase() === e.w.toLowerCase() && l !== n.w.toLowerCase() && lien(t, n) && lien(c, e) && /^[ ,]+$/.test(txt.slice(n.v + n.r.length, c.v)) && !/["“']/.test(txt[t.v - 1] || '') && w !== w.toUpperCase() && !/^(một|từng|hai)$/.test(l)) them('lap', t.v, txt.slice(t.v, e.v + e.r.length), txt.slice(t.v, n.v + n.r.length), '');
    if (w.length < 2 || boQua.has(tron(w).toUpperCase()) || /['’]/.test(w)) return;
    const coDau = tron(w) !== w;
    if (laTV(w)) {
      /* từng chữ đúng nhưng cả cụm lệch dấu so với cụm quen: "tiến bổ" → "tiến bộ" */
      if (!n || !lien(t, n) || !TD) return; const m = n.w.toLowerCase(); if (!laTV(m) || w[0] !== l[0] && i || n.w !== m) return;
      const q = TD.doi.get(tron(l) + '_' + tron(m)); if (!q || q.length !== 1) return; const [a, b] = q[0]; if ((a === l) === (b === m) || xep(a + b) === xep(l + m)) return;   // hoà, hòa: hai cách đặt dấu đều được
      if (TD.tieng.has(a === l ? m : l)) return;   // tiếng quen thì tin là cô viết đúng: "con", "còn"
      them('chinhta', t.v, txt.slice(t.v, n.v + n.r.length), kieu(w, a) + ' ' + b, ''); return;
    }
    if (!coDau && (w === w.toUpperCase() || (TD && (TD.en.has(l) || (/[a-z]s$/.test(l) && TD.en.has(l.slice(0, -1))))) || l.length < 4)) return;   // chữ hoa toàn bộ: tên điểm ngữ pháp
    if (!coDau && (!TD || (i && w[0] !== l[0]))) return;                                                                      // tên riêng tiếng Anh
    const p = T[i - 1], s = TD ? goiY(l, TD, p ? p.w.toLowerCase() : '', n ? n.w.toLowerCase() : '') : '', viet = (x) => x && tron(x.w) !== x.w;
    if (!coDau && !(viet(p) && viet(n)) && !(TD.en.has(s))) return;   // từ tiếng Anh lạ trong câu tiếng Anh thì bỏ qua
    them('chinhta', t.v, t.r, s && kieu(w, s), '');
  });
  /* dấu câu: thiếu dấu cách sau chấm phẩy, dấu cách đứng trước, dấu phẩy đôi */
  for (const m of txt.matchAll(/(\p{Ll}{2,})([,.!?;:])(?=\p{Lu}\p{Ll}|(?<=[,;])\p{Ll}{2})/gu)) them('dau', m.index + m[1].length, m[2], m[2] + ' ', m[0] + txt.slice(m.index + m[0].length).match(/^\p{L}+/u)[0]);
  for (const m of txt.matchAll(/(\p{L}+) +([,.!?;:])(?![.)(\d]|\p{Ll})/gu)) them('dau', m.index + m[1].length, m[0].slice(m[1].length), m[2] + (/^\p{Lu}/u.test(txt.slice(m.index + m[0].length)) ? ' ' : ''), m[0]);
  for (const m of txt.matchAll(/\p{L}+(,\s*[,.]|\.\s*,)(?![.,])/gu)) them('dau', m.index + m[0].length - m[1].length, m[1], /\./.test(m[1]) ? '.' : ',', m[0]);
  return ra.sort((a, b) => a.vt - b.vt);
}

/* soi cả phiếu. opt.muc: các ô bắt buộc [[k, tên]], opt.hist: phiếu tháng trước theo opt.key(họ tên) */
export function soi(D, TD, opt) {
  opt = opt || {}; const ra = [], key = opt.key || chuan, L = D.students || [], bq = new Set(), nap = (s) => String(s || '').split(/[^\p{L}\p{M}]+/u).forEach((w) => w && bq.add(tron(w.normalize('NFC')).toUpperCase()));
  L.forEach((s) => { nap(s.nickname); }); nap(D.common && D.common.teacher); nap('Zalo Facebook Youtube Peekaboo Kahoot Quizlet Binh Duong online Workbook Worksheet Kids');
  L.forEach((s, i) => {
    if (!s.name && !s.nickname) return; const them = (o) => ra.push(Object.assign({ i }, o)), ten = new Set(bq); String(s.name || '').split(/\s+/).forEach((w) => w && ten.add(tron(w).toUpperCase()));
    (opt.muc || []).forEach(([k]) => { if (!String(s[k] || '').trim()) them({ k, loai: 'thieu', tu: '', sua: '' }); });
    O.forEach(([k]) => {
      const t = String(s[k] || ''); if (!t.trim()) return;
      soiChu(t, TD, ten).forEach((x) => them(Object.assign({ k }, x)));
      /* tên bé khác trong lớp nằm trong phiếu của bé này */
      L.forEach((y, j) => { const n = String(y.nickname || '').trim(); if (j === i || n.length < 2 || chuan(n) === chuan(s.nickname)) return;
        const m = t.match(new RegExp('(?<![\\p{L}])(' + [n, n.toUpperCase(), n[0].toUpperCase() + n.slice(1).toLowerCase()].map((x) => x.replace(/[^\p{L}\p{N} ]/gu, '\\$&')).join('|') + ')(?![\\p{L}])', 'u')); if (m) them({ k, loai: 'ten', vt: m.index, tu: m[0], sua: '' }); });
    });
    /* bài thuyết trình là nhận xét riêng từng bé: trùng nguyên văn với bé khác, hoặc với phiếu tháng trước */
    const p = chuan(s.presentation); if (p.length > 40) {
      const j = L.findIndex((y, n) => n < i && chuan(y.presentation) === p); if (j >= 0) them({ k: 'presentation', loai: 'giong', tu: '', sua: '', be: j });
      const h = ((opt.hist || {})[key(s.name)] || [])[0]; if (h && chuan(h.presentation) === p) them({ k: 'presentation', loai: 'giong', tu: '', sua: '', thang: h.thang });
    }
    /* chuyên cần nghỉ mà nhận xét ghi đi học đầy đủ */
    const c = String(s.attendance || '').match(/^(\d+)\s*\/\s*(\d+)/), a = String(s.assistance || ''), m = a.match(/(?:bé|con) đi học (?:rất )?đầy đủ/i);
    if (c && +c[1] < +c[2] && m && !/sắp xếp/.test(a)) them({ k: 'assistance', loai: 'cc', vt: m.index, tu: m[0], sua: '', cc: c[1] + '/' + c[2] });
    if (c && +c[1] > +c[2]) them({ k: 'attendance', loai: 'cc', tu: c[0], sua: '', cc: c[0] });
  });
  return ra;
}

/* cách viết phiếu của trung tâm: xưng con hoặc tên học sinh, khen trước, không dùng "nhưng" → [{ i, k, loai: be | nhung | khen, vt }] */
export const RE_BE = /(?<!\p{L}|em )[Bb]é(?!\p{L})/gu;
export function cachViet(D) {
  const ra = [];
  (D.students || []).forEach((s, i) => O.forEach(([k]) => {
    const t = String(s[k] || '').normalize('NFC'); if (!t.trim()) return; const be = [...t.matchAll(RE_BE)], nh = t.match(/(?<!\p{L})nhưng(?!\p{L})/iu);
    if (be.length) ra.push({ i, k, loai: 'be', n: be.length, vt: be[0].index });
    if (nh) ra.push({ i, k, loai: 'nhung', vt: nh.index });
    const dau = t.trim().split(/[.!?\n]/)[0];
    if (k !== 'assistance' && /(?<!\p{L})(chưa|còn (sai|quên|nhầm|yếu|lẫn|hay)|cần|mất tập trung|mất trật tự)(?!\p{L})/iu.test(dau) && !/(?<!\p{L})(tốt|giỏi|ngoan|tiến bộ|chăm|tự tin|cố gắng|nhanh|khá|hăng hái|tích cực|vui)(?!\p{L})/iu.test(dau)) ra.push({ i, k, loai: 'khen', vt: 0 });
  }));
  return ra;
}
