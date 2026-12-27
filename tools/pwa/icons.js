/* Vẽ icon và manifest cho các app Peekaboo (mẫu "Boo ú òa"): node tools/pwa/icons.js
   Ra pwa/icon/<app>-{180,192,512,512m}.png (180: iPhone tự bo góc; 512m: Android tự cắt khung) và pwa/<app>.webmanifest. Cần Playwright. */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const R = path.join(__dirname, '../..'), G = '/peekabooworksheets/pwa/';
const b64 = f => 'data:image/png;base64,' + fs.readFileSync(path.join(R, f)).toString('base64');
// tên file, tên app, tên dưới icon, dáng Boo, màu viền mây, địa chỉ mở, phạm vi
const APPS = [
  ['cambridge', 'Peekaboo Cambridge', 'Peekaboo', 'wow', '#FF7A6B', '/peekaboocambridge/', '/'],
  ['tu-hoc', 'Peekaboo Góc tự học', 'Tự học', 'tablet', '#FF9F2E', '/peekabooworksheets/goc-tu-hoc/', '/peekabooworksheets/goc-tu-hoc/'],
  ['ielts', 'Peekabooielts', 'IELTS', 'ielts', '#4B7BF5', '/', '/'],
  ['teacher', 'Peekaboo Teacher', 'Teacher', 'co-giao', '#F26FA6', '/peekabooteacher/', '/'],
  ['lesson-plan', 'Peekaboo Lesson Plan', 'Lesson Plan', 'plan', '#8B6CF0', '/peekaboolessonplan/', '/'],
  ['office', 'Peekaboo Office', 'Office', 'office', '#3FB55F', '/peekaboooffice/', '/'],
  ['dashboard', 'Peekaboo Dashboard', 'Dashboard', 'fce', '#32469D', '/peekaboodashboard/', '/'],
];
const LOGO = b64('superkids/assets/logo.png');   // 520x117, phần biểu tượng rộng 213
function html(a, s, kieu) {
  const m = kieu === 'm', boo = b64(`theme/boo/${a[3]}.png`), w = m ? 60 : 76, top = m ? 15 : 8, lw = m ? 34 : 42, lt = m ? 65 : 69, st = [[12, 14, 5], [82, 12, 6], [88, 40, 3.5], [8, 42, 3.5]];
  return `<body style="margin:0;background:transparent"><div style="position:relative;overflow:hidden;width:${s}px;height:${s}px;border-radius:${kieu === 'r' ? s * .225 : 0}px;background:linear-gradient(#1F2D6E,#3D57C4)">` +
    st.map(([x, y, r]) => `<i style="position:absolute;left:${x}%;top:${y}%;width:${r}%;height:${r}%;border-radius:50%;background:#FFE680"></i>`).join('') +
    `<img src="${boo}" style="position:absolute;left:${(100 - w) / 2}%;top:${top}%;width:${w}%;height:${w * .95}%;object-fit:contain;object-position:top">` +
    `<b style="position:absolute;box-sizing:border-box;left:-12%;top:62%;width:124%;height:70%;border-radius:50% 50% 0 0/38% 38% 0 0;background:#fff;border-top:${s * .05}px solid ${a[4]}"></b>` +
    `<span style="position:absolute;left:${(100 - lw) / 2}%;top:${lt}%;width:${lw}%;aspect-ratio:213/117;background:url(${LOGO}) 0 0/${52000 / 213}% auto no-repeat"></span></div>`;
}
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); fs.mkdirSync(path.join(R, 'pwa/icon'), { recursive: true });
  for (const a of APPS) {
    for (const [s, k, n] of [[180, 'v', '180'], [192, 'r', '192'], [512, 'r', '512'], [512, 'm', '512m']]) {
      await p.setViewportSize({ width: s, height: s }); await p.setContent(html(a, s, k)); await p.evaluate(() => Promise.all([...document.images].map(i => i.decode())));
      await p.screenshot({ path: path.join(R, `pwa/icon/${a[0]}-${n}.png`), omitBackground: true });
    }
    const g = a[0] === 'ielts' ? '/pwa/' : G, i = (n, s, purpose) => ({ src: `${g}icon/${a[0]}-${n}.png`, sizes: `${s}x${s}`, type: 'image/png', purpose });
    fs.writeFileSync(path.join(R, `pwa/${a[0]}.webmanifest`), JSON.stringify({ id: a[5], name: a[1], short_name: a[2], lang: 'vi', start_url: a[5], scope: a[6], display: 'standalone', background_color: '#1F2D6E', theme_color: '#1F2D6E', icons: [i('192', 192, 'any'), i('512', 512, 'any'), i('512m', 512, 'maskable')] }, null, 1) + '\n');
  }
  await b.close();
})();
