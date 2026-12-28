// In ra JSON [[từ, loại từ, nghĩa Việt, trang, bộ thẻ], …] của mọi thẻ flashcard trên web, mọi cấp độ. ipa.py, pos.py và check.js dùng file này.
// Từ trong Word formation, Phrasal verbs của thẻ FCE có bộ thẻ là "fce-wf", "fce-pv".
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const ROOT = path.resolve(__dirname, '../..'), TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml' };
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
/* trang có flashcard: bộ thẻ chung, thẻ FCE, sk.js, grf/g.js, OW.flash, trang Starters C Day 15–24 */
const HAS = /theme\/flash(-fce)?\.js|"type": ?"flash"|"t": ?"flash"|OW\.flash\(|^const CARDS=/m;
const pages = () => execSync('git ls-files -co --exclude-standard "*.html"', { cwd: ROOT, maxBuffer: 1e8 }).toString().trim().split('\n')
  .filter(f => !/^lesson-plan/.test(f) && fs.existsSync(path.join(ROOT, f)) && HAS.test(read(f)));
const serve = () => new Promise(ok => {
  const srv = http.createServer((q, r) => {
    const p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
    fs.readFile(p, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPE[path.extname(p)] || 'application/octet-stream' }); r.end(b); });
  }).listen(0, () => ok(srv));
});
/* các thẻ của một trang đang mở (chạy trong trình duyệt) */
const grab = () => {
  const row = (c, e) => [(c.w || c.word || '').trim() || c.sentText || '', c.p || '', c.vi || '', e];
  if (window.SK && SK.type === 'flash') return SK.cards.map(c => row(c, 'sk'));
  if (window.__cards.length) return window.__cards.flatMap(c => [row(c, c.wf ? 'fce' : 'flash'), ...(c.wf || []).map(x => [x[0], x[1], x[2], 'fce-wf']), ...(c.wf && c.pv || []).map(x => [x[0], '', x[1], 'fce-pv'])]);
  if (window.G && G.data) return G.data.filter(b => b.t === 'flash').flatMap(b => b.cards.map(c => [c[1], '', c[2] || '', 'g']));
  return [];
};
const inline = s => {   // hai kiểu trang ghi thẻ ngay trong trang
  let m;
  if (m = s.match(/OW\.flash\(document\.getElementById\('m'\),(\[.*\])\)/)) return JSON.parse(m[1]).map(c => [c.a.t || c.b.t, '', c.b.t || '', 'ow']);
  if (m = s.match(/^const CARDS=(\[.*?\]);?$/m)) return JSON.parse(m[1]).map(c => [c.w, '', c.vi, 'starters-c']);
  return [];
};
const hook = () => {
  window.__cards = [];
  for (const n of ['PKFlash', 'PKFlashFCE']) { let f; Object.defineProperty(window, n, { configurable: true, get: () => f, set: v => { f = (a, cards, o) => { window.__cards.push(...cards); return v(a, cards, o); }; } }); }
};
module.exports = { pages, serve, HAS, ROOT, read };
if (require.main === module) (async () => {
  const L = pages(), srv = await serve(), base = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), out = []; let i = 0;
  await Promise.all([1, 2, 3, 4, 5, 6].map(async () => {
    const c = await b.newContext();
    await c.route('**/*', r => { const u = r.request().url(); return u.startsWith(base) && /\.(html|js)(\?|$)/.test(u) && !/\/(lookup|assign)\//.test(u) ? r.continue() : r.abort(); });
    await c.addInitScript(hook);
    while (i < L.length) {
      const f = L[i++], p = await c.newPage(); await p.goto(base + f, { waitUntil: 'domcontentloaded' });
      let R = await p.evaluate(grab); if (!R.length) R = inline(read(f));
      if (!R.length) console.error('KHÔNG ĐỌC ĐƯỢC THẺ', f);
      R.forEach(x => out.push([x[0], x[1], x[2], f, x[3]])); await p.close();
    }
  }));
  await b.close(); srv.close(); process.stdout.write(JSON.stringify(out));
})();
