/* Phiên âm và loại từ dùng chung cho mọi bộ flashcard (flash.js, flash-fce.js, sk.js, grf/g.js, OW.flash, Starters C).
   const W = await load(); W.ipa(từ, nghĩa Việt) → '/…/'; W.pos(từ, nghĩa Việt, loại từ thẻ tự ghi) → 'n', 'adj'…; W.add(chỗ chèn, từ, nghĩa Việt) chèn hai dòng dưới từ.
   Dữ liệu: ipa.json, pos.json do tools/flash/ipa.py, pos.py tạo: {từ: '…'} hoặc {từ: [[chữ có trong nghĩa Việt, '…'], …, ['', '…']]}. */
const HERE = new URL('.', import.meta.url), V = '?v=2';
const get = f => fetch(new URL(f + V, HERE)).then(r => r.ok ? r.json() : {}).catch(() => ({}));
const key = w => (w || '').replace(/[’‘]/g, "'").trim().toLowerCase();
const find = (D, w, vi) => {
  const k = key(w), r = Object.hasOwn(D, k) ? D[k] : '', v = (vi || '').toLowerCase();
  return typeof r === 'string' ? r : r.find(x => v.includes(x[0]))[1];
};
const KINDS = [[/^phr(asal)?\.? ?v(erb)?s?\.?$/, 'phr v'], [/^(noun|n\.?$|plural noun)/, 'n'], [/^(verb phrase|v\. ?phr|phrase|phr$|prep\.phr|adj phrase|collocation|expression|exp$)/, 'phr'], [/^(verbs?|v\.?$)/, 'v'],
  [/^(adjectives?|adj\.?$)/, 'adj'], [/^(adverbs?|adv\.?$|relative adverb)/, 'adv'], [/^prep(osition)?\.?$/, 'prep'], [/^(relative )?pronoun|^pron/, 'pron'], [/^det(erminer)?$/, 'det'], [/^conj(unction)?$/, 'conj'],
  [/^num(ber)?$/, 'num'], [/^modal/, 'modal'], [/^exc/, 'exc'], [/^idiom$/, 'idiom']];
/* 'noun / verb' → 'n, v'; ô ghi nhầm nội dung khác → '' */
export const short = p => {
  const L = (p || '').toLowerCase().split(' · ')[0].split('/').map(x => (KINDS.find(k => k[0].test(x.trim())) || [])[1]);
  return L.every(Boolean) ? [...new Set(L)].join(', ') : '';
};
let data;
export const load = () => data = data || Promise.all([get('ipa.json'), get('pos.json')]).then(([I, P]) => {
  const ipa = (w, vi) => find(I, w, vi);
  /* từ đơn: theo loại từ thẻ tự ghi; cụm từ: theo pos.json để mọi bài ghi giống nhau */
  const pos = (w, vi, own) => { const a = short(own), b = find(P, w, vi); return key(w).includes(' ') ? b || a : a || b };
  const line = (cls, txt) => { const n = document.createElement('div'); n.className = cls; n.textContent = txt; return n };
  return { ipa, pos, add(box, w, vi, own) { const a = ipa(w, vi), b = pos(w, vi, own); if (a) box.append(line('wd-ipa', a)); if (b) box.append(line('wd-pos', b)) } };
});
