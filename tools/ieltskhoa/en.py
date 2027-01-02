"""Bản tiếng Anh của khung bài dùng chung (peek.js, day6.js, bank.js, flash.js, trang Flashcards, Matching, Dictation).
Web IELTS dùng tiếng Anh hoàn toàn, chỉ phần giải thích đáp án giữ tiếng Việt. check() dừng lại nếu còn chữ Việt ngoài phần giải thích."""
import glob, json, os, re
ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
VI = re.compile(r'[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]', re.I)
OK = re.compile(r'\b(?:cafés?|Cafés?|fiancée?|Medellín|Sofía|Pérez|Cerdá|Dávila)\b')

# file js của khung chung
JS = [
 ("'✔ Nộp bài'", "'✔ Submit'"), ("'✔ Nộp lại câu sai'", "'✔ Submit again'"), ("'↻ Retry – làm lại câu sai'", "'↻ Retry the wrong answers'"), ("'👀 Final Review – xem đáp án'", "'👀 Final Review'"), ("'⟲ Làm lại từ đầu'", "'⟲ Start again'"),
 ("unit:'câu'", "unit:'questions'"), ("unit:'chỗ trống'", "unit:'gaps'"), ("'📝 Lần 1 · '+L.first+' – làm tất cả các '+L.unit", "'📝 '+L.first+': answer all the '+L.unit"),
 ("'Bạn còn '+blank+' '+L.unit+' chưa làm nhé!'", "'You still have '+blank+' '+L.unit+' to answer.'"),
 ("'🎉 Tuyệt vời! Đúng hết '+N+'/'+N+'. Bấm Final Review để xem lại đáp án và giải thích.'", "'🎉 Excellent! '+N+'/'+N+' correct. Tap Final Review to read the explanations.'"),
 ("'Bạn đúng '+sc+'/'+N+'. Có '+w+' '+L.unit+' sai (đánh dấu ✗). Đáp án chưa được hiện – hãy bấm Retry để làm lại chỉ những '+L.unit+' sai.'", "'You got '+sc+'/'+N+'. Tap Retry to try the wrong ones again (marked ✗).'"),
 ("'Sau Retry: đúng '+sc+'/'+N+'. Bấm Final Review để xem đáp án đúng và giải thích.'", "'After Retry: '+sc+'/'+N+'. Tap Final Review to see the answers and explanations.'"),
 ("'🔁 Lần 2 · '+L.retry+' – chỉ làm lại '+wrong.length+' '+L.unit+' sai'", "'🔁 '+L.retry+': '+wrong.length+' to try again'"), ("'👀 Lần 3 · '+L.final+' – đáp án & giải thích'", "'👀 '+L.final+': answers and explanations'"),
 ("'Đáp án đúng đã hiện màu xanh. Đọc phần giải thích để hiểu vì sao nhé!'", "'The correct answers are green. Read the explanations to see why.'"),
 ("'✓ Đúng'", "'✓ Correct'"), ("'✗ Sai'", "'✗ Wrong'"), ("Đáp án: ", "Answer: "), ("'gợi ý: '", "'hint: '"), ("'aria-label':'chỗ trống'", "'aria-label':'gap'"), ("'Trình duyệt không hỗ trợ đọc từ'", "'This browser cannot read the word aloud'"),
 ("'Nghe đoạn '", "'Play part '"), ("'Không phát được audio'", "'The audio could not play'"), ("'Chỗ trống '", "'Gap '"), ("'Đoạn '", "'Part '"),
 ("first:'Lần 1 (không gợi ý)',retry:'Lần 2 (gợi ý chữ cái đầu)',final:'Lần 3 (đáp án)'", "first:'Try 1 (no hints)',retry:'Try 2 (first letters)',final:'Try 3 (answers)'"),
 ("'✔ Kiểm tra Lần 1'", "'✔ Check'"), ("'✔ Kiểm tra Lần 2'", "'✔ Check again'"), ("'🔤 Lần 2 – làm lại với gợi ý chữ cái đầu'", "'🔤 Try again with the first letters'"), ("'👀 Lần 3 – hiện đáp án đúng'", "'👀 Show the answers'"),
 ("'✔ Submit – nộp bài'", "'✔ Submit'"), ("'⟲ Làm lại'", "'⟲ Start again'"), ("'📝 Làm tất cả '+N+' câu rồi bấm Submit'", "'📝 Answer all '+N+' questions, then tap Submit'"), ("'Bạn còn '+blank+' câu chưa chọn đáp án nhé!'", "'You still have '+blank+' questions to answer.'"),
 ("'🎯 Kết quả: <b", "'🎯 Score: <b"), ("'🎉 Tuyệt vời! Đúng hết. Đọc lại giải thích để ghi nhớ nhé.'", "'🎉 Excellent! All correct.'"),
 ("'Đáp án đúng hiện màu xanh, đáp án bạn chọn sai hiện màu hồng. Đọc phần giải thích bên dưới mỗi câu nhé!'", "'Correct answers are green. Read the explanation under each question.'"),
 ("'Nghe '+", "'Listen: '+"), ("'Nghe định nghĩa'", "'Listen to the definition'"), ("'Nghe câu ví dụ'", "'Listen to the example'"), ("'⏸ Dừng'", "'⏸ Stop'"), ("'👆 Bấm để lật thẻ'", "'👆 Tap to flip'"), ("h('div',{class:'fv'},'🇻🇳 '+v[3]),", ""),
 ("  h('td',{class:'vi'},v[3]),\n", ""), ("'👆 Bấm để lật lại'", "'👆 Tap to flip back'"), ("'Thẻ '+", "'Card '+"), ("'🔀 Đã trộn thẻ!'", "'🔀 Cards shuffled!'"), ("'👆 Bấm các từ bên dưới theo đúng thứ tự'", "'👆 Tap the words below in the correct order'"),
]
# nghĩa tiếng Việt trên flashcard. 'tap': nút Show Vietnamese ở mặt trước, bấm mới hiện (thẻ tự lật thì hiện sau khi đọc xong từ); 'show': luôn hiện ở mặt sau
KIEU = os.environ.get('I45_VI', 'tap')
VIET = [] if KIEU == 'show' else [(", el('div', 'pkf-v', c.vi)", ""), ("v = el('td', 'v', c.vi)", "v = el('td', 'v', '')"),
 ("    function draw(jumped) {", """    function viet(c) {
      if (!c.vi) return '';
      var b = btn('pkf-vb', '🇻🇳 Show Vietnamese', '', function (e) { e.stopPropagation(); hien() }), hien = function () { var v = el('div', 'pkf-v', c.vi); v.lang = 'vi'; v.setAttribute('role', 'status'); b.replaceWith(v) };
      b.hien = hien; return b;
    }
    function draw(jumped) {"""),
 ("      if (c.p) A.append(el('div', 'pkf-p', c.p));", "      if (c.p) A.append(el('div', 'pkf-p', c.p));\n      A.append(viet(c));"),   # nút Show Vietnamese nằm ở mặt trước, dưới từ
 ("        if (!back) return wait(600, function () { flip(); wait(450, step) });", "        if (!back) { var vb = A.querySelector('.pkf-vb'); if (vb) vb.hien(); return wait(vb ? 1600 : 600, function () { flip(); wait(450, step) }) }")]
# họ từ và collocation ở mặt sau thẻ (window.PKFAM = {từ: [[[dạng, loại từ], …], [cụm, …]]}, do tools/ielts45/hotu.py ghi vào trang)
HOTU = [("    opt = opt || {};", "    opt = opt || {};\n    cards.forEach(function (c) { var f = (window.PKFAM || {})[c.w]; if (f) { c.wf = f[0]; c.co = f[1] } });"),
 ("    function draw(jumped) {", """    function fam(c) {
      var f = el('div', 'pkf-fam'), row = function (cls, name) { var r = el('div', cls); r.append(el('b', '', name)); f.append(r); return r };
      var vi = function (s, t) { if (t) { var m = el('em', '', t); m.lang = 'vi'; s.append(m) } return s };
      if (c.wf.length) { var a = row('wf', 'Word family'); c.wf.forEach(function (x) { var s = el('span', '', x[0] + ' '); s.append(el('i', '', x[1])); a.append(vi(s, x[2])) }) }
      if (c.co.length) { var k = row('co', 'Collocations'); c.co.forEach(function (x) { k.append(vi(el('span', '', x[0]), x[1])) }) }
      return f;
    }
    function draw(jumped) {"""),
 ("      if (c.e) low.append(el('div', 'pkf-e', c.e));", "      if (c.e) low.append(el('div', 'pkf-e', c.e));\n      if (c.wf) low.append(fam(c));")]
FLASH = [("'Boo ló đầu'", "'Peeking Boo'"), ("'Boo nói'", "'Talking Boo'"), ("'Mẫu '", "'Style: '"), ("'Tốc độ đọc'", "'Reading speed'"), ("'Tốc độ đọc ' +", "'Reading speed ' +"), ("'👆 Tự lật'", "'👆 I flip'"), ("'🔁 Lật tự động'", "'🔁 Auto flip'"), ("'Thẻ trước'", "'Previous card'"), ("'Thẻ sau'", "'Next card'"), ("'⏮ Từ đầu'", "'⏮ Start'"), ("'🔀 Trộn thẻ'", "'🔀 Shuffle'"),
 ("'👆 Bấm để lật thẻ'", "'👆 Tap to flip'"), ("'👆 Bấm để lật lại'", "'👆 Tap to flip back'"), ("'Mặt sau: '", "'Back: '"), ("'Mặt trước: '", "'Front: '"), ("'🔊 Nghe lại'", "'🔊 Listen again'"), ("'⏸ Tạm dừng'", "'⏸ Pause'"), ("'↺ Học lại từ đầu'", "'↺ Start again'"), ("'▶ Tiếp tục'", "'▶ Continue'"),
 *VIET, *HOTU, ("cur().vi.length", "cur().d.length"), ("'Nghe ' + c.w", "'Listen: ' + c.w"), ("'Nghe định nghĩa'", "'Listen to the definition'")]
# trang Flashcards, Matching, Dictation do tools/petcompact và tools/flash dựng
HTML = [(r'<span class="tag">Phần (\d)</span>', r'<span class="tag">Part \1</span>'), ('Flashcards 2 mặt', 'Flashcards'),
 (r'👉 <b>Tự lật:</b>.*?ở phía trên thẻ\.', '👉 <b>I flip:</b> tap the card to turn it over and hear the definition. <b>Auto flip:</b> the cards read and turn by themselves. Choose the <b>reading speed</b> above the card.'),
 (r'Bảng từ vựng – (\d+) từ', r'Word list: \1 words'), ('🔊 Bấm vào từ, 📖, 💬 để nghe\\.', '🔊 Tap a word, 📖 or 💬 to listen.'), (r'▶ Tự động đọc cả (\d+) từ', r'▶ Play all \1 words'),
 ('<th>Loại từ</th>', '<th>Part of speech</th>'), ('<th>English definition</th>', '<th>Definition</th>'), ('<th>Nghĩa tiếng Việt</th>', ''), ('<th>Câu ví dụ</th>', '<th>Example</th>'),
 (r'<span class="tag">Lượt (\d)</span> Matching – (\d+) từ', r'<span class="tag">Match</span> \2 words'), ('👉 Chọn từ rồi bấm vào ô trống cạnh định nghĩa đúng\\.', '👉 Tap a word, then tap the box next to its definition.'), (r'🧩 Word Bank – (\d+) từ', r'🧩 Word bank: \1 words'), ("unit:'từ'", "unit:'words'"),
 ('🎧 Bấm ▶ nghe từng đoạn rồi điền từ còn thiếu\\.', '🎧 Tap ▶ to hear each part, then type the missing words.'), ('<label>Cả bài:</label>', '<label>Full audio:</label>'), ('Tốc độ đoạn:', 'Speed:'),
 ('First Attempt · Không gợi ý', 'Try 1 · No hints'), ('Retry · Chữ cái đầu', 'Try 2 · First letters'), ('Final Review · Đáp án', 'Try 3 · Answers'), ('aria-label="chỗ trống"', 'aria-label="gap"')]

def english_js(t):
    for a, b in JS: t = t.replace(a, b)
    return t

def english(dirs):
    t = open(ROOT + '/theme/flash.js', encoding='utf-8').read()
    for a, b in FLASH: assert a in t, a; t = t.replace(a, b)
    t = re.sub(r"flash\\\.js", r"flash-en\\.js", t)
    open(ROOT + '/theme/flash-en.js', 'w', encoding='utf-8').write('/* Tạo tự động từ flash.js bằng tools/ielts45/build.py, không sửa tay */\n' + t)
    for f in [f for d in dirs for f in glob.glob(f'{ROOT}/{d}/*/index.html')]:
        s = open(f, encoding='utf-8').read()
        for a, b in HTML: s = re.sub(a, b, s)
        if KIEU == 'show': s = s.replace('<th>Definition</th><th>Example</th>', '<th>Definition</th><th>Vietnamese</th><th>Example</th>')
        s = s.replace('window.VI_DICT=Object.fromEntries(V.map(v=>[v[0],v[3]]));', '')
        s = re.sub(r'theme/flash\.js\?v=', 'theme/flash-en.js?v=', s)
        s = s.replace('<script src="../../lookup/lookup.js"', '<script>window.__wsPin=1</script><script src="../../lookup/lookup.js"', 1) if '__wsPin' not in s else s   # nút «Ghim bài đọc» của khung chung là tiếng Việt, trang IELTS đã tự ghim
        open(f, 'w', encoding='utf-8').write(s)

def check(dirs):
    bad = []
    for f in [f for d in dirs for f in glob.glob(f'{ROOT}/{d}/**/index.html', recursive=True)]:
        s = open(f, encoding='utf-8').read()
        s = re.sub(r'/\*vi\*/.*?/\*vi\*/', '', s)   # bước Post: học sinh chọn câu dịch tiếng Việt (cô yêu cầu)
        s = re.sub(r'const V=\[\[.*?\]\];\n', '', s); s = re.sub(r'"vi": "(?:[^"\\]|\\.)*"', '', s)   # nghĩa trên flashcard
        s = re.sub(r'window\.PKFAM=\{.*?\};\n', '', s); s = re.sub(r'<em lang="vi">.*?</em>', '', s)   # nghĩa tiếng Việt đứng cạnh họ từ, collocation, phrasal verb
        s = re.sub(r'"ex": "(?:[^"\\]|\\.)*"', '', s); s = re.sub(r'<div class="fb" hidden.*?</div>', '', s, flags=re.S); s = re.sub(r'<div class="exs".*?</div>', '', s, flags=re.S)
        bad += [(f.replace(ROOT + '/', ''), x.strip()[:90]) for x in re.split(r'[<>"\n]', s) if VI.search(OK.sub('', x)) and not x.startswith('//')]
    for f in [ROOT + '/theme/flash-en.js'] + [f for d in dirs[:1] for f in glob.glob(f'{ROOT}/{d}/assets/*.js')]:
        s = re.sub(r'/\*.*?\*/', '', open(f, encoding='utf-8').read(), flags=re.S)
        bad += [(f.replace(ROOT + '/', ''), m) for m in re.findall(r"'[^'\n]*'", s) if VI.search(m)]
    for b in bad[:60]: print('  còn chữ Việt:', *b)
    if bad: print('  tổng', len(bad), 'chỗ còn chữ Việt')
    return bad
