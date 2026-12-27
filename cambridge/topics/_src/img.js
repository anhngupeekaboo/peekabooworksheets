/* Vẽ các hình ghép cho khu TOPICS. Dùng: node img.js <thư mục webp trộn Noto Emoji (Apache 2.0) và Fluent Emoji 3D (MIT)> <specs.json> <thư mục ra>
   specs.json: {tên file: cách ghi hình}. Hình đã có thì bỏ qua (xoá file để vẽ lại). Cách ghi:
   🍎 một hình · f:car hình có sẵn trong img/ · xN:🍎 N hình · s:<hình> cái bóng · 2:🍚|🐟 hai hình · 😊+🍗 mặt và ý nghĩ
   like:/hate: thích, không thích · ok:/no: làm được, không làm được · sh:<khối>:<màu> · mon:<mắt>:<tay>:<đuôi>:<màu> quái vật · in|on|under|next:<vật>:<box|desk|hình> vị trí */
const fs = require('fs'), path = require('path'), { chromium } = require('playwright');
const [, , EMO, SPEC, OUT] = process.argv, specs = JSON.parse(fs.readFileSync(SPEC));
const COL = { red: '#ef3e3e', blue: '#2f7df6', yellow: '#ffd21f', green: '#27b355', pink: '#ff86b8', orange: '#ff8f1f', purple: '#9a55e0' };
const uri = (f, t) => `data:image/${t};base64,` + fs.readFileSync(f).toString('base64');
function emo(e) {
  const cp = [...e].map(c => c.codePointAt(0).toString(16)), a = [cp.join('-'), cp.filter(x => x !== 'fe0f').join('-'), cp.join('-') + '-fe0f'];
  const f = a.map(x => path.join(EMO, x + '.webp')).find(x => fs.existsSync(x)); if (!f) throw new Error('không có hình ' + e + ' ' + a[0]); return uri(f, 'webp');
}
const src = s => s.startsWith('f:') ? uri(path.join(OUT, s.slice(2) + '.webp'), 'webp') : emo(s);
/* viền sticker trắng quanh mỗi hình (trừ cái bóng) */
const ST = 'filter:' + ['4px 0 0 #fff', '-4px 0 0 #fff', '0 4px 0 #fff', '0 -4px 0 #fff', '0 3px 4px rgba(40,50,90,.38)'].map(x => `drop-shadow(${x})`).join(' ');
const im = (s, x, y, w, st = ST) => `<img src="${src(s)}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w}px;object-fit:contain;${st}">`;
const svg = b => `<svg width="360" height="360" viewBox="0 0 360 360" style="position:absolute;left:0;top:0;${ST}" stroke="#2b2b45" stroke-width="9" stroke-linejoin="round" stroke-linecap="round">${b}</svg>`;
const SH = {
  circle: '<circle cx="180" cy="180" r="140"/>', oval: '<ellipse cx="180" cy="180" rx="105" ry="150"/>', square: '<rect x="50" y="50" width="260" height="260" rx="10"/>', rectangle: '<rect x="90" y="25" width="180" height="310" rx="10"/>',
  triangle: '<path d="M180 40 330 310H30z"/>', diamond: '<path d="M180 20 300 180 180 340 60 180z"/>', star: '<path d="m180 25 48 100 110 15-80 77 20 110-98-53-98 53 20-110-80-77 110-15z"/>', heart: '<path d="M180 325Q30 220 35 125 45 45 115 45q45 0 65 45 20-45 65-45 70 0 80 80 5 95-145 200z"/>'
};
function mon(e, a, t, c) {
  let b = ''; e = +e; a = +a;
  if (+t) b += `<path d="M235 290q70 20 75-35 2-30 30-28" fill="none" stroke-width="26"/><path d="M235 290q70 20 75-35 2-30 30-28" fill="none" stroke="${COL[c]}" stroke-width="12"/>`;
  const L = Math.ceil(a / 2), R = a - L;
  for (let i = 0; i < L; i++) { const y = 150 + i * 48; b += `<path d="M100 ${y + 18}Q45 ${y + 20} 25 ${y - 22}" fill="none" stroke-width="28"/><path d="M100 ${y + 18}Q45 ${y + 20} 25 ${y - 22}" fill="none" stroke="${COL[c]}" stroke-width="14"/>`; }
  for (let i = 0; i < R; i++) { const y = 150 + i * 48; b += `<path d="M260 ${y + 18}Q315 ${y + 20} 335 ${y - 22}" fill="none" stroke-width="28"/><path d="M260 ${y + 18}Q315 ${y + 20} 335 ${y - 22}" fill="none" stroke="${COL[c]}" stroke-width="14"/>`; }
  b += `<path d="M130 300v38M230 300v38" stroke-width="30"/><path d="M130 300v36M230 300v36" stroke="${COL[c]}" stroke-width="14"/><path d="M85 180Q85 45 180 45T275 180v85q0 50-50 50H135q-50 0-50-50z" fill="${COL[c]}"/>`;
  const X = { 1: [180], 2: [148, 212], 3: [125, 180, 235], 4: [115, 158, 202, 245] }[e], r = e === 1 ? 36 : e === 2 ? 27 : e === 3 ? 23 : 19;
  X.forEach(x => { b += `<circle cx="${x}" cy="130" r="${r}" fill="#fff" stroke-width="6"/><circle cx="${x}" cy="134" r="${r * .42}" fill="#2b2b45" stroke="none"/>`; });
  return svg(b + '<path d="M135 215q45 48 90 0z" fill="#fff" stroke-width="7"/>');
}
const BOX = { back: '<path d="M70 190h220l-22-32H92z" fill="#b9793f"/>', front: '<path d="M70 190h220v140H70z" fill="#e2a45c"/><path d="M160 190h40v42h-40z" fill="#ffe9a8" stroke-width="6"/>' };
const DESK = '<path d="M62 190v145M298 190v145" stroke-width="26"/><path d="M62 190v143M298 190v143" stroke="#c98545" stroke-width="12"/><rect x="25" y="160" width="310" height="34" rx="10" fill="#e2a45c"/>';
function pos(p, a, b) {
  if (b === 'box') return p === 'in' ? svg(BOX.back) + im(a, 105, 62, 150) + svg(BOX.front) : p === 'on' ? svg('<rect x="65" y="180" width="230" height="150" rx="8" fill="#e2a45c"/><path d="M65 222h230M180 180v42" fill="none" stroke-width="6"/>') + im(a, 105, 34, 150) : svg('<rect x="15" y="180" width="180" height="150" rx="8" fill="#e2a45c"/>') + im(a, 205, 190, 145);
  if (b === 'desk') return svg(DESK) + (p === 'on' ? im(a, 105, 18, 150) : im(a, 110, 205, 140));
  if (p === 'on') return im(b, 20, 90, 320) + im(a, 125, b === '🛏️' ? 92 : 55, 140);
  if (p === 'under') return im(b, 20, 0, 320) + im(a, 40, 225, 125);
  return im(b, 0, 50, 235) + im(a, 218, 165, 135);
}
function draw(s) {
  let m;
  if ((m = /^x(\d+):(.+)$/.exec(s))) { const n = +m[1], c = n < 3 ? n : n < 5 ? 2 : n < 7 ? 3 : n < 9 ? 3 : 4, r = Math.ceil(n / c), w = Math.min(340 / c, 340 / r); let o = ''; for (let i = 0; i < n; i++) { const y = i / c | 0, k = Math.min(c, n - y * c); o += im(m[2], 180 - k * w / 2 + (i % c) * w + w * .05, 180 - r * w / 2 + y * w + w * .05, w * .9); } return o; }
  if ((m = /^s:(.+)$/.exec(s))) return im(m[1], 15, 15, 330, 'filter:brightness(0) opacity(.72)');
  if ((m = /^2:(.+)\|(.+)$/.exec(s))) return im(m[1], 0, 20, 215) + im(m[2], 165, 155, 195);
  if ((m = /^like:(.+)$/.exec(s))) return im(m[1], 0, 95, 250) + im('😋', 185, 10, 170);
  if ((m = /^hate:(.+)$/.exec(s))) return im(m[1], 0, 95, 250) + im('🤢', 185, 10, 170);
  if ((m = /^(ok|no):(.+)$/.exec(s))) return im(m[2], 5, 5, 290) + svg(m[1] === 'ok' ? '<circle cx="280" cy="280" r="66" fill="#27b355" stroke="#fff"/><path d="m250 282 22 24 40-48" fill="none" stroke="#fff" stroke-width="18"/>' : '<circle cx="280" cy="280" r="66" fill="#e23b3b" stroke="#fff"/><path d="m255 255 50 50m0-50-50 50" fill="none" stroke="#fff" stroke-width="18"/>');
  if ((m = /^sh:(\w+):(\w+)$/.exec(s))) return svg(`<g fill="${COL[m[2]]}">${SH[m[1]]}</g>`);
  if ((m = /^mon:(\d):(\d):(\d):(\w+)$/.exec(s))) return mon(...m.slice(1));
  if ((m = /^(in|on|under|next):(.+):([^:]+)$/.exec(s))) return pos(m[1], m[2], m[3]);
  if (/.\+/.test(s) && !s.startsWith('f:')) { const [a, b] = s.split('+'); return im(a, 0, 120, 235) + svg('<g fill="#fff" stroke="#b9c6df" stroke-width="7"><circle cx="265" cy="98" r="86"/><circle cx="192" cy="190" r="13"/></g>') + im(b, 208, 41, 114); }
  return im(s, 10, 10, 340);
}
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 360 } }), sharp = Object.entries(specs).filter(([n]) => !fs.existsSync(path.join(OUT, n)));
  const tmp = fs.mkdtempSync('/tmp/tp-'); const L = [];
  for (const [n, s] of sharp) { await p.setContent(`<body style="margin:0;background:transparent">${draw(s)}</body>`); await p.waitForFunction(() => [...document.images].every(i => i.complete)); await p.screenshot({ path: path.join(tmp, n.replace(/webp$/, 'png')), omitBackground: true }); L.push(n); }
  await b.close(); fs.writeFileSync(path.join(tmp, 'x.json'), JSON.stringify(L));
  require('child_process').execFileSync('python3', ['-c', 'import sys,json,glob\nfrom PIL import Image\nt,o=sys.argv[1:]\nfor n in json.load(open(t+"/x.json")): Image.open(t+"/"+n[:-4]+"png").save(o+"/"+n,quality=82,method=6)', tmp, OUT]);
  console.log('vẽ', L.length, 'hình');
})();
