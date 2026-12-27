/* Phiếu chấm Speaking bằng giấy (A4, 1 trang, watermark logo) cho 5 cấp độ → speaking-test/pdf/<cấp độ>-phieu-cham.pdf
   Câu hỏi lấy từ speaking-test/<cấp độ>/index.html, mốc xếp lớp lấy từ speaking-test/ketqua.js. Chạy: node tools/placement/phieu.js */
const { chromium } = require('playwright'), fs = require('fs'), vm = require('vm'), path = require('path');
const R = path.join(__dirname, '../../'), doc = f => fs.readFileSync(R + f, 'utf8');
const LOGO = 'data:image/png;base64,' + fs.readFileSync(R + 'assets/home/logo.png').toString('base64');
const KQ = {}; vm.runInNewContext(doc('speaking-test/ketqua.js'), { window: KQ, document: { currentScript: { src: 'http://x/speaking-test/ketqua.js' } }, URL });
const goc = { window: {}, document: {}, location: { search: '' }, localStorage: {} }; vm.runInNewContext(doc('speaking-test/assets/spk.js').replace('SPK.run = function', 'SPK.FORMS = FORMS; SPK.run = function').replace('SPK = window.SPK', 'var SPK = window.SPK'), goc);
const chu = s => String(s || '').replace(/<i>[\s\S]*?<\/i>/g, '').replace(/<[^>]+>/g, '').replace(/\*\*/g, '').trim();
function de(l) {
  let L; vm.runInNewContext([...doc(`speaking-test/${l}/index.html`).matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x => x[1]).join('\n'), { SPK: { run: x => L = x } });
  const P = L.parts.map(p => { const q = p.qt[1] || p.qt; return { t: p.title, r: q.rows.map((r, i) => chu(r[p.qt[1] && [2, 3].some(k => p.qt[k].rows[i][1] !== p.qt[1].rows[i][1]) ? 0 : 1])) }; });   /* câu hỏi riêng của từng đề thì ghi kỹ năng cần nghe */
  goc.window.SPK.FORMS[l].sec.slice(P.length).forEach(s => P.push({ t: 'Nhận xét chung', r: s[2] }));
  return { L, P };
}
const css = `@page{size:A4;margin:0}*{box-sizing:border-box;margin:0}body{font:600 9.4pt/1.25 Nunito;color:#22264A;-webkit-print-color-adjust:exact}.a{width:210mm;height:296.8mm;padding:7mm 11mm;position:relative;overflow:hidden;display:flex;flex-direction:column}.wm{position:absolute;left:18%;top:42%;width:64%;opacity:.12;transform:rotate(-25deg)}
h1{font:800 17pt/1 "Baloo 2";color:#32469D}h2{font:800 11.5pt/1.2 "Baloo 2";color:#32469D}.hd{display:flex;align-items:center;gap:6mm;margin-bottom:3mm}.hd img{height:10mm}.hd span{margin-left:auto;font-size:10pt}.if{display:flex;gap:5mm;margin-bottom:2.5mm}.if span{flex:1;border-bottom:.3mm solid #7A7F9E;padding-bottom:.6mm}.m{color:#4A4E6E;font-size:8.8pt;margin-bottom:2mm}
table{border-collapse:collapse;width:100%}td,th{border:.25mm solid #9AA0C0;padding:var(--p) 1.6mm;text-align:left}th{background:#32469D;color:#fff;font-size:8.6pt;text-align:center}.s td{background:#FFF1C2;font:800 9.8pt "Baloo 2";color:#32469D;padding:.4mm 1.6mm}.o{text-align:center;width:11mm;padding:0}th{white-space:nowrap;padding-left:1mm;padding-right:1mm}i{display:inline-block;width:3.8mm;height:3.8mm;border:.35mm solid #32469D;border-radius:.8mm;vertical-align:-.6mm}
.xl{margin-top:auto;padding-top:2mm;display:grid;gap:2mm}.xb{display:flex;align-items:center;justify-content:space-between;border:.4mm solid #32469D;border-radius:2mm;padding:1.6mm 3mm}.xb b{font-size:10pt}.xb small{color:#4A4E6E;font-size:8.6pt}.ln{border-bottom:.3mm solid #7A7F9E;flex:1;min-height:5mm}`;
function trang(l) {
  const { L, P } = de(l), N = P.reduce((a, p) => a + p.r.length, 0), B = KQ.PKKQT.bac(l); let n = 0;
  return `<div class=a><img class=wm src="${LOGO}"><div class=hd><img src="${LOGO}"><h1>Phiếu chấm Speaking</h1><span><b>${L.name}</b>${L.tests ? ' &nbsp; Đề: ' + [1, 2, 3].map(x => `<i></i> ${x}`).join(' &nbsp;') : ''}</span></div><div class=if><span style="flex:2">Họ tên:</span><span>Tuổi:</span><span>Ngày:</span><span style="flex:1.4">Giáo viên:</span></div>
<p class=m>Tích 1 ô điểm. Có lỗi thì tích thêm <b>PA</b> (phát âm) hoặc <b>NP</b> (ngữ pháp), ghi lỗi ở cột bên.</p><table><tr><th>#</th><th>Câu hỏi</th><th>Good<br>2đ</th><th>OK<br>1đ</th><th>Not yet<br>0đ</th><th>PA</th><th>NP</th><th style="width:36mm">Ghi chú</th></tr>${P.map(p => `<tr class=s><td colspan=8>${p.t}</td></tr>` + p.r.map(q => `<tr><td>${++n}</td><td>${q}</td>${'<td class=o><i></i></td>'.repeat(5)}<td></td></tr>`).join('')).join('')}</table>
<div class=xl><h2>Tổng ____ / ${2 * N} = ____ %</h2><div class=xb><h2>Xếp lớp</h2>${B.map((b, k) => `<span><i></i> <b>${b[0]}</b> <small>${b[1] ? 'từ ' + b[1] + '%' : 'dưới ' + B[k + 1][1] + '%'}</small></span>`).join('')}<span><i></i> Khác: ________</span></div><div style="display:flex;align-items:flex-end;gap:2mm"><b>Cần cải thiện:</b><div class=ln></div></div></div></div>`;
}
(async () => {
  const b = await chromium.launch();
  await Promise.all(['starters', 'movers', 'flyers', 'ket', 'pet'].map(async l => {
    const p = await b.newPage(); await p.setContent(`<!DOCTYPE html><html lang=vi><head><title>Phiếu chấm Speaking ${l}</title><link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@800&family=Nunito:wght@600;800&display=swap" rel=stylesheet><style>${css}</style></head><body>${trang(l)}`); await p.evaluate(() => document.fonts.ready);
    let v = 0; for (const k of [2, 1.6, 1.2, .9, .6, .4, .2]) { await p.evaluate(k => document.body.style.setProperty('--p', k + 'mm'), k); v = await p.evaluate(() => { const a = document.querySelector('.a'); return a.scrollHeight <= a.clientHeight; }); if (v) break; }   /* giãn dòng vừa một trang */
    console.log(l, v ? 'vừa 1 trang' : 'TRÀN TRANG'); await p.pdf({ path: R + `speaking-test/pdf/${l}-phieu-cham.pdf`, preferCSSPageSize: true, printBackground: true });
  })); await b.close();
})();
