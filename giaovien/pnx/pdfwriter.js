// Tạo file PDF A4 từ ảnh JPEG của từng trang (không cần thư viện)
const enc = new TextEncoder();
export function makePdf(pages, title = 'Peekaboo Report Card') {
  // pages: [{ jpeg: Uint8Array, w, h, links?: [{x,y,w,h,url}] (đơn vị 794×1123) }] — kích thước ảnh tính bằng pixel
  const PW = 595.28, PH = 841.89;
  const chunks = []; let len = 0; const offs = [];
  const put = (x) => { const b = typeof x === 'string' ? enc.encode(x) : x; chunks.push(b); len += b.length; };
  const n = pages.length;
  // 1 catalog, 2 pages, 3 info; mỗi trang: page, content, image
  const pageId = (i) => 4 + i * 3, contId = (i) => 5 + i * 3, imgId = (i) => 6 + i * 3;
  // link bấm được: mỗi link 1 object Annot, đánh số sau các trang
  let nextId = 3 + n * 3 + 1; const annIds = pages.map((p) => (p.links || []).map(() => nextId++));
  const total = nextId - 1;
  put('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
  const obj = (id, body) => { offs[id] = len; put(`${id} 0 obj\n`); body(); put('\nendobj\n'); };
  obj(1, () => put('<< /Type /Catalog /Pages 2 0 R >>'));
  obj(2, () => put(`<< /Type /Pages /Count ${n} /Kids [${pages.map((_, i) => `${pageId(i)} 0 R`).join(' ')}] >>`));
  const t = title.replace(/[()\\]/g, '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').replace(/[^\x20-\x7e]/g, '');
  obj(3, () => put(`<< /Title (${t}) /Producer (Peekaboo Report Card Designer) >>`));
  pages.forEach((p, i) => {
    obj(pageId(i), () => put(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /XObject << /Im${i} ${imgId(i)} 0 R >> /ProcSet [/PDF /ImageC] >> /Contents ${contId(i)} 0 R${annIds[i].length ? ` /Annots [${annIds[i].map((a) => a + ' 0 R').join(' ')}]` : ''} >>`));
    const cs = `q ${PW} 0 0 ${PH} 0 0 cm /Im${i} Do Q`;
    obj(contId(i), () => { put(`<< /Length ${cs.length} >>\nstream\n`); put(cs); put('\nendstream'); });
    obj(imgId(i), () => {
      put(`<< /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.jpeg.length} >>\nstream\n`);
      put(p.jpeg); put('\nendstream');
    });
  });
  pages.forEach((p, i) => (p.links || []).forEach((l, k) => {
    const sx = PW / 794, sy = PH / 1123, f = (v) => v.toFixed(2);
    const url = String(l.url).replace(/[^\x20-\x7e]/g, encodeURI).replace(/[()\\]/g, (m) => '\\' + m);
    obj(annIds[i][k], () => put(`<< /Type /Annot /Subtype /Link /Border [0 0 0] /Rect [${f(l.x * sx)} ${f(PH - (l.y + l.h) * sy)} ${f((l.x + l.w) * sx)} ${f(PH - l.y * sy)}] /A << /S /URI /URI (${url}) >> >>`));
  }));
  const xref = len;
  let x = `xref\n0 ${total + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i <= total; i++) x += `${String(offs[i]).padStart(10, '0')} 00000 n \n`;
  put(x);
  put(`trailer\n<< /Size ${total + 1} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  const out = new Uint8Array(len); let o = 0; for (const c of chunks) { out.set(c, o); o += c.length; }
  return out;
}
