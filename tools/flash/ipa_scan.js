// In ra JSON [[từ, loại từ, nghĩa Việt, trang], …] của mọi thẻ flashcard từ Movers trở lên chưa tự khai phiên âm. ipa.py gọi file này.
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path'), { execSync } = require('child_process');
const ROOT = path.resolve(__dirname, '../..'), TYPE = { '.html': 'text/html', '.js': 'text/javascript' };
const pages = execSync('git ls-files -co --exclude-standard "*.html"', { cwd: ROOT, maxBuffer: 1e8 }).toString().trim().split('\n').filter(f => {
  if (/^lesson-plan|starters/.test(f) || !fs.existsSync(path.join(ROOT, f))) return false;
  const s = fs.readFileSync(path.join(ROOT, f), 'utf8');
  return s.includes('theme/flash.js') || (/^kids\/(movers|flyers)-/.test(f) && /"type": ?"flash"/.test(s));
});
const srv = http.createServer((q, r) => {
  let p = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  fs.readFile(p, (e, b) => { r.writeHead(e ? 404 : 200, { 'content-type': TYPE[path.extname(p)] || 'application/octet-stream' }); r.end(b); });
}).listen(0, async () => {
  const base = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), out = []; let i = 0;
  await Promise.all([1, 2, 3, 4, 5, 6].map(async () => {
    const c = await b.newContext();
    await c.route('**/*', r => { const u = r.request().url(); return u.startsWith(base) && /\.(html|js)(\?|$)/.test(u) && !/\/(lookup|assign)\//.test(u) ? r.continue() : r.abort(); });
    await c.addInitScript(() => {
      window.__cards = []; let f;
      Object.defineProperty(window, 'PKFlash', { configurable: true, get: () => f, set: v => { f = (a, cards, o) => { window.__cards.push(...cards); return v(a, cards, o); }; } });
    });
    while (i < pages.length) {
      const f = pages[i++], p = await c.newPage(); await p.goto(base + f, { waitUntil: 'domcontentloaded' });
      const L = await p.evaluate(() => (window.SK && SK.type === 'flash' ? SK.cards : window.__cards).filter(c => !c.ipa).map(c => [c.w || c.word || '', c.p || '', c.vi || '']));
      L.forEach(x => out.push([...x, f])); await p.close();
    }
  }));
  await b.close(); srv.close(); process.stdout.write(JSON.stringify(out));
});
