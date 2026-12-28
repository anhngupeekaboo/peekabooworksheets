"""Phiên âm (IPA, giọng Anh) cho flashcard mọi cấp độ → theme/fc/ipa.json.
Dùng:  python3 tools/flash/ipa.py          quét mọi trang flashcard, ghép phiên âm, ghi lại ipa.json
Báo từ chưa có trong ipa-words.txt thì thêm vào đó (`từ phiên-âm`, không dấu /) rồi chạy lại.
ipa-phrases.txt: cụm từ cần ghi riêng (`cụm=phiên âm`); từ nhiều cách đọc: `từ~chữ có trong nghĩa Việt=phiên âm`.
extra-words.txt: từ của flashcard nằm ngoài kho này (web IELTS), mỗi dòng `từ|loại từ|nghĩa Việt`."""
import json, os, re, subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, '../../theme/fc/ipa.json')
lines = lambda f: [l.rstrip('\n') for l in open(os.path.join(HERE, f), encoding='utf-8') if l.strip()]
WORDS = dict(l.split(' ', 1) for l in lines('ipa-words.txt'))
PHRASES = dict(l.split('=', 1) for l in lines('ipa-phrases.txt'))
# từ chức năng: trong cụm đọc nhẹ, cuối cụm đọc rõ
WEAK = {'a': 'ə', 'an': 'ən', 'the': 'ðə', 'of': 'əv', 'to': 'tə', 'and': 'ən', 'for': 'fə(r)', 'at': 'ət', 'from': 'frəm', 'as': 'əz', 'can': 'kən', 'are': 'ə(r)', 'than': 'ðən', 'that': 'ðət', 'you': 'ju'}
STRONG = {'a': 'eɪ', 'an': 'æn', 'the': 'ðə', 'of': 'ɒv', 'to': 'tuː', 'and': 'ænd', 'for': 'fɔː(r)', 'at': 'æt', 'from': 'frɒm', 'as': 'æz', 'can': 'kæn', 'are': 'ɑː(r)', 'than': 'ðæn', 'that': 'ðæt', 'you': 'juː'}
key = lambda w: re.sub('[’‘]', "'", w).strip().lower()
missing = {}

def phrase(ws, src):
    out = []
    for i, w in enumerate(ws):
        x = (STRONG if i == len(ws) - 1 else WEAK).get(w) or WORDS.get(w)
        if not x: missing.setdefault(w, src); return ''
        out.append(x)
    for i in range(len(out) - 1):
        vowel = out[i + 1].lstrip('ˈˌ')[0] in 'iɪeæɑɒɔʊuʌəɜa'
        if vowel and ws[i] in ('the', 'to'): out[i] = {'the': 'ði', 'to': 'tu'}[ws[i]]
        if out[i].endswith('(r)'): out[i] = out[i][:-3] + ('r' if vowel else '')   # r nối
    return ' '.join(out)

def ipa(w):
    if w in PHRASES: return PHRASES[w]
    m = re.fullmatch(r'([a-z]) [–—] (.+)', key(w))   # thẻ bảng chữ cái: B – Bat
    if m: return ' – '.join([STRONG['a'] if m[1] == 'a' else WORDS[m[1]], phrase(m[2].split(), w)])
    c = re.sub(r'\([^)]*\)', '', re.split(r'\s+[–—]\s+', key(w))[0])   # bỏ nghĩa sau gạch ngang và chú thích trong ngoặc
    parts = [re.findall(r"[a-zà-ÿ]+(?:'[a-z]+)?", p) for p in re.split(r'[/↔→]', c)]
    if re.search(r'[+…0-9]', c) or not any(parts): missing.setdefault(w, w); return ''
    parts = [phrase(p, w) for p in parts if p]
    return ' – '.join(parts) if all(parts) else ''

def cards():
    """Mọi thẻ trên web [từ, loại từ, nghĩa Việt, trang, bộ thẻ], thêm từ của web IELTS."""
    L = json.loads(subprocess.run(['node', os.path.join(HERE, 'ipa_scan.js')], stdout=subprocess.PIPE, text=True, check=True).stdout)
    return L + [l.split('|') + ['', 'extra'] for l in lines('extra-words.txt')]

if __name__ == '__main__':
    out = {}
    for w, *_ in cards():
        p = ipa(w.strip())
        if p: out[key(w)] = f'/{p}/'
    for a, p in PHRASES.items():
        w, _, hint = a.partition('~')
        if hint and w in out:
            if isinstance(out[w], str): out[w] = [['', out[w]]]
            out[w].insert(0, [hint, f'/{p}/'])
    row = lambda k: json.dumps(k, ensure_ascii=False) + ':' + json.dumps(out[k], ensure_ascii=False, separators=(',', ':'))
    open(OUT, 'w', encoding='utf-8').write('{\n' + ',\n'.join(map(row, sorted(out))) + '\n}\n')
    print(len(out), 'từ và cụm từ có phiên âm')
    for w, src in missing.items(): print('THIẾU', w, '←', src)
