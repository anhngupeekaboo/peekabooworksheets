// Gộp nhiều file thành một file .zip (không nén, vì ảnh trong PDF đã nén sẵn). files: [{ name, data: Uint8Array }]
const BANG = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
export function crc32(d) { let c = 0xffffffff; for (let i = 0; i < d.length; i++) c = BANG[(c ^ d[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
export function makeZip(files, luc = new Date()) {
  const gio = (luc.getHours() << 11) | (luc.getMinutes() << 5) | (luc.getSeconds() >> 1), ngay = ((luc.getFullYear() - 1980) << 9) | ((luc.getMonth() + 1) << 5) | luc.getDate();
  const than = [], muc = []; let vt = 0, dai = 0;
  const khoi = (so) => { const b = new Uint8Array(so.reduce((n, [c]) => n + c, 0)), v = new DataView(b.buffer); let p = 0; so.forEach(([c, x]) => { if (c === 2) v.setUint16(p, x, true); else v.setUint32(p, x, true); p += c; }); return b; };
  files.forEach((f) => {
    const ten = new TextEncoder().encode(f.name), n = f.data.length, chung = [[2, 20], [2, 0x800], [2, 0], [2, gio], [2, ngay], [4, crc32(f.data)], [4, n], [4, n], [2, ten.length], [2, 0]];
    const dau = khoi([[4, 0x04034b50], ...chung]), m = khoi([[4, 0x02014b50], [2, 20], ...chung, [2, 0], [2, 0], [2, 0], [4, 0], [4, vt]]);
    than.push(dau, ten, f.data); muc.push(m, ten); vt += dau.length + ten.length + n; dai += m.length + ten.length;
  });
  return new Blob([...than, ...muc, khoi([[4, 0x06054b50], [2, 0], [2, 0], [2, files.length], [2, files.length], [4, dai], [4, vt], [2, 0]])], { type: 'application/zip' });
}
