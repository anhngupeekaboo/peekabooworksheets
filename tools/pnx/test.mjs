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
