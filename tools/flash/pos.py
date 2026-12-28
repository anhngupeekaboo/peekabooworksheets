"""Loại từ (ghi ngắn: n, v, adj…) cho flashcard mọi cấp độ → theme/fc/pos.json.
Dùng:  python3 tools/flash/pos.py          quét mọi thẻ, ghi lại pos.json (chạy sau ipa.py)
pos-words.txt: `từ=loại từ`; từ có nhiều loại: `từ~chữ có trong nghĩa Việt=loại từ`, dòng `từ=…` là loại mặc định.
Thẻ tự ghi loại từ (trường p) thì với từ đơn vẫn dùng loại đó, word.js đổi sang dạng ngắn; cụm từ thì theo pos.json.
Câu, thẻ chữ cái (B – Bat) và number one… tự nhận, không cần ghi. Báo THIẾU thì thêm vào pos-words.txt rồi chạy lại."""
import json, os, re
from ipa import HERE, cards, key, lines

LABELS = {'n', 'v', 'adj', 'adv', 'prep', 'pron', 'det', 'conj', 'num', 'modal', 'exc', 'phr v', 'phr', 'idiom', 'letter', 'sentence'}
SENTENCE = re.compile(r"^(i|he|she|it|we|they|you|this|there|these|is|are|was|what|who|which|how|where|if|when|can|i'm|he's|she's|it's|they've|we've|i've|do you|do they|isn't|in the morning,|my [a-z ]+ (is|are|has)|my friends are|anna is|tom is|the [a-z ]+ (is|are|can|can't|has|hasn't)|eric shipton) |^(hello,? everyone|thank you for)")

def auto(k):
    if re.match(r'[a-z] [–—] ', k): return 'n'
    if k.startswith('number '): return 'num'
    if len(k.split()) > 2 and SENTENCE.match(k): return 'sentence'

if __name__ == '__main__':
    W = {}
    for l in lines('pos-words.txt'):
        w, p = l.rsplit('=', 1); w, _, hint = w.partition('~')
        assert p in LABELS, l
        W.setdefault(w, []).append([hint, p])
    out, missing = {}, {}
    for w, _, _, page, kind in cards():
        if kind in ('fce-wf', 'fce-pv'): continue   # Word formation đã tự ghi loại từ, phrasal verbs có tiêu đề riêng
        k = key(w); r = W.get(k)
        if r and r[-1][0] == '': out[k] = r if len(r) > 1 else r[0][1]
        elif auto(k): out[k] = auto(k)
        else: missing.setdefault(w, page)
    row = lambda k: json.dumps(k, ensure_ascii=False) + ':' + json.dumps(out[k], ensure_ascii=False, separators=(',', ':'))
    open(os.path.join(HERE, '../../theme/fc/pos.json'), 'w', encoding='utf-8').write('{\n' + ',\n'.join(map(row, sorted(out))) + '\n}\n')
    print(len(out), 'từ và cụm từ có loại từ')
    for w, src in missing.items(): print('THIẾU', w, '←', src)
