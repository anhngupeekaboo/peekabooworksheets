// Kiểm tra flashcard: mở từng trang bằng trình duyệt cỡ điện thoại, lật qua TỪNG thẻ, đọc phiên âm và loại từ thật sự hiện ra.
// Dùng: node tools/flash/check.js [chữ có trong đường dẫn]     Còn thẻ thiếu thì thoát với mã 1, bài chưa được đăng.
const { chromium } = require('playwright'), { pages, serve, read } = require('./ipa_scan.js');
const LEVELS = [['Kids', /^superkids\/|tinykids|smartkids|superkids/], ['Pre Starters', /pre-starters/], ['Starters', /starters/], ['Movers', /movers/], ['Flyers', /flyers/], ['KET', /ket-/], ['PET', /pet-/], ['FCE', /fce/], ['IELTS', /ielts/]];
const level = f => (LEVELS.find(l => l[1].test(f)) || ['Khác'])[0];
/* chạy trong trang: trả về [[từ, phiên âm, loại từ, tràn khung?], …] */
const walk = async () => {
  const wait = ms => new Promise(r => setTimeout(r, ms)), out = [], $ = (s, r = document) => r.querySelector(s);
  const txt = n => n && n.offsetParent !== null ? n.textContent.trim() : '', until = async f => { for (let i = 0; i < 100 && !f(); i++) await wait(50) };
  const wide = n => !!n && n.scrollWidth > n.clientWidth + 2, count = s => +s.match(/\/\s*(\d+)/)[1];
  if ($('.pkf-card')) {
    await until(() => $('.pkf-a .pkf-ipa') && $('.pkf-a .pkf-p'));
    for (let i = count($('.pkf-cnt').textContent); i--;) {
      const a = $('.pkf-a .pkf-pan'); out.push([txt($('.pkf-w', a)), txt($('.pkf-ipa', a)), txt($('.pkf-p', a)), wide(a) || a.scrollHeight > a.clientHeight + 2]);
      $('.pkf-ctl [aria-label="Thẻ sau"]').click();
    }
    document.querySelectorAll('.pkf-list tr').forEach(r => out.push(['(bảng) ' + txt($('.w', r)), (txt($('.pkf-li', r)).match(/\/.*\//) || [''])[0], txt($('.pkf-li i', r)), false]));
    /* bảng từ có sẵn trên trang */
    document.querySelectorAll('#vt tr').forEach(r => {
      if (r.cells.length < 3) return;   // dòng tên mục
      const L = [...r.cells].map(c => txt(c));
      out.push(['(bảng) ' + L.slice(0, 2).join(' '), (r.innerText.match(/\/[^/\n]+\/\)?/) || [''])[0], txt($('.pos', r)) || L.find(x => /^(n|v|adj|adv|prep|pron|det|conj|num|modal|exc|phr v|phr|idiom|sentence)(, \w+)*$/.test(x)) || '', false]);
    });
  } else if ($('.fx-card')) {
    await until(() => $('.fx-front .fx-ipa') && $('#fxt tr'));
    for (let i = count($('.fx-n').textContent); i--;) {
      const a = $('.fx-front'); out.push([txt($('.fx-w', a)), txt($('.fx-ipa', a)), txt($('.fx-p', a)), wide(a)]);
      document.querySelectorAll('.fx-b .fx-l li').forEach(l => out.push(['(mặt sau) ' + $('b', l).firstChild.textContent, ($('.fx-ipa', l) || {}).textContent || '', $('i', l) ? $('i', l).textContent : 'phr v', wide($('.fx-b'))]));
      document.querySelectorAll('.fx-nav button')[2].click();
    }
    document.querySelectorAll("#fxt tr:not(.dy)").forEach(r => { const c = r.cells[1]; out.push(['(bảng) ' + txt($('b', c)), txt($('.fx-ipa', c)), txt($('i', c)).replace(/[()]/g, ''), false]) });
  } else if (window.SK) {
    await until(() => { const s = $('.start button, .go, #go'); if (!$('.fc') && s) s.click(); return $('.fc') });
    for (let i = SK.cards.length; i--;) {
      const a = $('.fc'); out.push([txt($('.fc-w', a)) || txt($('.fc-s', a)), txt($('.wd-ipa', a)), txt($('.wd-pos', a)), wide(a)]);
      const n = $('.fc-a.r'); if (n && !n.disabled) n.click();
    }
  } else if ($('.g-card')) {
    await wait(400);
    for (let i = count($('.cnt').textContent); i--;) {
      $('.g-card').click(); const a = $('.g-card'); out.push([txt($('strong', a)), txt($('.wd-ipa', a)), txt($('.wd-pos', a)), wide(a)]);
      document.querySelector('[aria-label="Thẻ sau"]').click();
    }
  } else if ($('.ow-fc')) {
    await until(() => $('.ow-fc .wd-ipa'));
    for (let i = count($('.cnt').textContent); i--;) {
      const a = $('.ow-fc'); out.push([txt($('.ow-fw', a)), txt($('.wd-ipa', a)), txt($('.wd-pos', a)), wide(a)]);
      [...document.querySelectorAll('.fcbar button')].find(b => b.textContent === '→').click();
    }
  } else if ($('#fi')) {
    await until(() => $('#fi .wd-ipa')); if ($('#go')) $('#go').click();
    for (let i = count($('#cnt').textContent); i--;) { out.push([txt($('#fw')), txt($('#fi .wd-ipa')), txt($('#fi .wd-pos')), wide($('#flip'))]); $('#next').click() }
    document.querySelectorAll('#list .li').forEach(r => out.push(['(bảng) ' + txt($('.t', r)), txt($('.wd-ipa', r)), txt($('.wd-pos', r)), false]));
  }
  return out;
};
const LABEL = /^(n|v|adj|adv|prep|pron|det|conj|num|modal|exc|phr v|phr|idiom|letter|sentence)(, (n|v|adj|adv|prep|num))*$/;
(async () => {
  const only = process.argv[2], L = pages().filter(f => !only || f.includes(only)), srv = await serve(), base = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), R = {}, bad = []; let i = 0;
  await Promise.all([1, 2, 3, 4, 5, 6].map(async () => {
    const c = await b.newContext({ viewport: { width: 390, height: 844 } });
    await c.route('**/*', r => { const u = r.request().url(); return u.startsWith(base) && !/\.(mp3|png|jpe?g|webp|svg)(\?|$)/.test(u) && !/\/(lookup|assign)\//.test(u) ? r.continue() : r.abort(); });
    while (i < L.length) {
      const f = L[i++], p = await c.newPage(), err = []; p.on('pageerror', e => err.push(e.message));
      await p.goto(base + f, { waitUntil: 'domcontentloaded' });
      let W = []; try { W = await p.evaluate(walk) } catch (e) { err.push(e.message) }
      const g = R[level(f)] = R[level(f)] || { trang: 0, the: 0, bang: 0, thieuIPA: 0, thieuLoaiTu: 0, nhanSai: 0, tran: 0, loi: 0 };
      g.trang++; if (err.length || !W.length) { g.loi++; bad.push([f, err[0] || 'không thấy thẻ']) }
      for (const [w, a, t, o] of W) {
        g[w[0] === '(' && /^\((bảng|mặt sau)\)/.test(w) ? 'bang' : 'the']++;
        const no = []; if (!/^\/.+\/\)?$/.test(a)) { g.thieuIPA++; no.push('IPA') } if (!t) { g.thieuLoaiTu++; no.push('loại từ') } else if (!LABEL.test(t)) { g.nhanSai++; no.push('nhãn ' + t) } if (o) { g.tran++; no.push('tràn khung') }
        if (no.length) bad.push([f, w, no.join(', ')]);
      }
      await p.close();
    }
  }));
  await b.close(); srv.close(); console.table(R); console.log(L.length, 'trang');
  bad.slice(0, 200).forEach(x => console.log('✗', ...x)); if (bad.length) { console.log(bad.length, 'chỗ cần sửa'); process.exitCode = 1 } else console.log('✓ Không thiếu thẻ nào');
})();
