// node tools/pnx/test.mjs : bộ soi lỗi và câu gợi ý của trang phiếu nhận xét (dữ liệu tự đặt, không phải học sinh thật)
import assert from 'node:assert/strict'; import fs from 'node:fs';
import { soi, soiChu, cachViet, tuDien, laTV } from '../../giaovien/pnx/loi.js'; import { CAU, cauCua } from '../../giaovien/pnx/goi-y.js';
const TD = tuDien(JSON.parse(fs.readFileSync(new URL('../../giaovien/pnx/tu-dien.json', import.meta.url)))), S = (t) => soiChu(t, TD, new Set()).map((x) => x.tu + '>' + x.sua);
'quyết giếng gì gìn khuya nghiêng yêu tuyên kỹ hòa hoà được uống xoong'.split(' ').forEach((w) => assert.ok(laTV(w), w)); 'tôt hoc đưuọc nghãi nge kà'.split(' ').forEach((w) => assert.ok(!laTV(w), w));
assert.deepEqual(S('Con cải thiên phát âm.'), ['cải thiên>cải thiện']); assert.deepEqual(S('Con nắm được ngũ pháp và phát triền tốt.'), ['ngũ pháp>ngữ pháp', 'phát triền>phát triển']);
assert.deepEqual(S('Tuy nhiên, Tuy nhiên con cần luyện thêm.'), ['Tuy nhiên, Tuy nhiên>Tuy nhiên']); assert.deepEqual(S('Con tốt .Cô khen'), [' .>. ']);
['Con luôn luôn ngoan, ba mẹ cho con lồng tiếng tiếng Anh nhé.', 'Con cũng cố gắng và hoà đồng với bạn.', 'Con nắm chủ điểm: am, is, are, V-ing, shoes,..', 'Con phân vân, lơ đãng khi cô giảng.'].forEach((t) => assert.deepEqual(S(t), [], t));
const b = (n, f) => ({ name: n, nickname: n, attendance: '8/8', presentation: '', behaviour: 'Con ngoan.', language: 'Con nhớ bài.', assistance: 'Con luyện tập nhé.', ...f }), p = 'Con hoàn thành rất tốt bài thuyết trình của tháng này.';
const R = soi({ common: {}, students: [b('Na', { presentation: p }), b('Mía', { presentation: p, behaviour: 'Na ngoan.', attendance: '6/8', assistance: 'Con đi học đầy đủ.' }), b('Bin')] }, TD, { muc: [['presentation']] });
assert.deepEqual(R.map((x) => x.i + x.loai), ['1ten', '1giong', '1cc', '2thieu']);
assert.deepEqual(cachViet({ students: [b('Na', { presentation: 'Bé chưa thuộc bài nhưng nói to.' })] }).map((x) => x.loai), ['be', 'nhung', 'khen']);
/* câu gợi ý: không "nhưng", không xưng bé, không lỗi, câu cần luyện không đứng ở nhóm khen */
for (const o of Object.keys(CAU)) for (const lv of ['TINYKIDS', 'STARTERS', 'MOVERS', 'KET', 'FCE']) for (const c of cauCua(o, lv, '')) { assert.ok(!/nhưng|[Bb]é |[{}]/.test(c.t), c.t); if (!/github/.test(c.t)) assert.deepEqual(S(c.t), [], c.t); }
assert.ok(cauCua('assistance', 'KET', 'Na').some((c) => /cambridge\/ket\//.test(c.t) && /^Na luyện/.test(c.t))); assert.ok(!cauCua('assistance', 'SMARTKIDS', '').some((c) => /cambridge/.test(c.t)));
console.log('phiếu nhận xét: đạt');
/* phiếu mẫu: đủ cấp độ, viết đúng luật, không lỗi, nội dung học có trong templates.json */
{ const { MAU, mauCua } = await import('../../giaovien/pnx/mau.js'), T = JSON.parse(fs.readFileSync(new URL('../../giaovien/pnx/templates.json', import.meta.url)));
  [['TINYKIDS A', 'TINYKIDS'], ['PRE STARTERS B', 'PRE STARTERS'], ['STARTERS C', 'STARTERS'], ['GRF-MOVERS A', 'MOVERS'], ['flyers-b', 'FLYERS'], ['KET B 2026', 'KET'], ['PET C2', 'PET']].forEach(([l, m]) => assert.equal(MAU[mauCua(l)].ma, m, l)); assert.equal(mauCua(''), -1); Object.keys(T).forEach((l) => assert.ok(mauCua(l) >= 0, l));
  MAU.forEach((m) => { if (m.tpl) assert.ok(T[m.tpl[0]].some((x) => x.topic === m.tpl[1]), m.ma); else assert.ok(m.nd.vocabulary); assert.equal(m.ws.length, 4);
    const x = { name: 'Học Sinh Mẫu', nickname: 'Boo', attendance: '8/8', ...m }, D = { common: { teacher: '' }, students: [x] }; assert.deepEqual(cachViet(D), [], m.ma); assert.deepEqual(soi(D, TD, { muc: [['presentation'], ['behaviour'], ['language'], ['assistance']] }).map((y) => y.k + ':' + y.tu + '>' + y.sua), [], m.ma); });
  const { makeZip, crc32 } = await import('../../giaovien/pnx/zip.js'); assert.equal(crc32(new TextEncoder().encode('123456789')), 0xcbf43926); const z = new Uint8Array(await makeZip([{ name: 'a.pdf', data: new Uint8Array([1, 2]) }]).arrayBuffer()); assert.equal(z.length, 30 + 5 + 2 + 46 + 5 + 22);
  console.log('phiếu mẫu và zip: đạt'); }
