// Nội dung bài học của kỳ này, lấy từ lesson plan (lesson-plan/, trang đã khoá) cho cấp độ chưa có trong templates.json: GRF, KET, PET, Flyers C.
// Chìa khoá của trang do Apps Script trả theo tài khoản đang đăng nhập (type lp_key), giống assign/lpk.js.
const chu = (n) => { const d = n.cloneNode(true); d.querySelectorAll('br').forEach((b) => b.replaceWith('\n')); return d.textContent.replace(/[ \t\u00a0]+/g, ' ').split('\n').map((x) => x.trim()).filter(Boolean); };
const so = (t) => { const m = String(t).match(/(\d+)(?:\s*[-–]\s*(\d+))?/); return m ? [+m[1], +(m[2] || m[1])] : null; };

/* doc: trang lesson plan đã giải mã; buoi: số buổi đã học tới ngày test → nội dung của phần (B1, B2…) có buổi đó */
export function locBai(doc, buoi) {
  const phan = [], noi = []; let p = null, cuoi = false;
  doc.querySelectorAll('.lp tr, table tr').forEach((tr) => {
    const td = [...tr.children], h = td.length === 1 && td[0].matches('td.h2') ? td[0].textContent : '';
    if (h) {
      const m = h.match(/(\d+)\s*[-–]\s*(\d+)\s*$/); cuoi = !/DAY/i.test(h) || !m;
      if (!cuoi) { p = { tu: +m[1], den: +m[2], don: [], bai: [], tv: [], np: [] }; phan.push(p); } return;
    }
    if (cuoi) { const s = tr.querySelector('.sc'); if (s) noi.push([...s.children].map((li) => li.textContent.replace(/\s+/g, ' ').trim())); return; }
    if (!p) return;
    if (td.length === 1 && td[0].matches('td.unit')) { p.don.push(td[0].textContent.trim()); return; }
    if (!td[0] || !td[0].matches('td.day') || !so(td[0].textContent)) return;
    const st = td[1] && td[1].querySelector('b.st'); if (st) p.bai.push(st.textContent.trim());
    if (td[1]) chu(td[1]).filter((x) => /^vocab/i.test(x)).forEach((x) => p.tv.push(x.replace(/^vocab\w*\s*:?\s*/i, '')));
    const gv = tr.querySelector('td.gv'); let vao = p.np;
    if (gv) chu(gv).forEach((x) => { if (/^vocabulary:?$/i.test(x)) vao = p.tv; else if (/^grammar:?$/i.test(x)) vao = p.np; else vao.push(x); });
  });
  phan.forEach((x) => { x.np = x.np.filter((v) => /[\p{L}\d]/u.test(v)); });
  if (!phan.length) return null;
  const i = Math.max(0, phan.map((x) => x.tu <= buoi).lastIndexOf(true)), x = phan[i], rieng = (a) => a.filter((v, k) => a.indexOf(v) === k), b = x.bai.filter((t) => !/^(test|review|revision|mock|speaking test)\b/i.test(t)), u = b.filter((t) => /^unit/i.test(t)), ten = rieng(x.don.length ? x.don : u.length ? u : b);
  return { topic: ten.slice(0, 4).join(' · '), vocabulary: rieng(x.tv).join('\n'), grammar: rieng(x.np).join('\n'), presentation: (noi[i] || []).slice(0, 40).join('\n') };
}

/* slug: tên trang lesson plan; post: hàm gọi Apps Script của trang phiếu. Không mở được thì trả null, phiếu vẫn dùng bình thường */
export async function layBai(slug, buoi, post) {
  try {
    const [t, j] = await Promise.all([fetch('../lesson-plan/' + slug + '.html').then((r) => (r.ok ? r.text() : '')), post({ type: 'lp_key', trang: slug })]);
    const box = t && new DOMParser().parseFromString(t, 'text/html').getElementById('lpk'); if (!box || !j.key) return null;
    const by = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)), raw = by(box.textContent.trim()), k = await crypto.subtle.importKey('raw', by(j.key), 'AES-GCM', false, ['decrypt']);
    const b = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: raw.slice(0, 12) }, k, raw.slice(12));
    return locBai(new DOMParser().parseFromString(new TextDecoder().decode(b), 'text/html'), buoi);
  } catch (e) { return null; }
}
