import sys, os, re, json, asyncio, random
sys.argv = ['x']
sys.path.insert(0, '/home/user/peekabooworksheets/tools/oldlinks')
import build as B
L = 'grf-starters-b'
E = lambda s: f'<span style="font-size:44px;line-height:1.2">{s}</span><br>'
def mcq(items, speak=False, outdir=None, hide=False):
    qs = []
    for q, opts, a in items:
        d = {'t': q}
        if speak: d['aud'] = B.tts(re.sub('<[^>]+>', '', q.split('<br>')[-1]), outdir, L)
        if hide: d['t'] = '🔊 Listen and choose.'
        qs.append({'q': d, 'opts': [{'t': o} for o in opts], 'a': a})
    return qs
YN = ['Yes', 'No']
P = {}
# ---- Day 1+2
Y, N = 'Yes, he can.', "No, he can't."
YS, NS = 'Yes, she can.', "No, she can't."
P[('grf-starters-b-day1-2', 'https://www.liveworksheets.com/w/en/english-second-language-esl/105553', 0)] = ('mcq', 'CAN YOU..? (1)', lambda o: mcq([
 (E('👦⚽✅')+'Can he play football?', [Y, N], 0),
 (E('👧🎾❌')+'Can she play tennis?', [YS, NS], 1),
 (E('👦🏀✅')+'Can he play basketball?', [Y, N], 0),
 (E('👧🏊✅')+'Can she swim?', [YS, NS], 0),
 (E('👦🚲❌')+'Can he ride a bike?', [Y, N], 1),
 (E('👧🏸✅')+'Can she play badminton?', [YS, NS], 0),
 (E('👦🏓❌')+'Can he play table tennis?', [Y, N], 1),
 (E('👧🪁✅')+'Can she fly a kite?', [YS, NS], 0),
 (E('👦⚾❌')+'Can he hit the ball?', [Y, N], 1),
 (E('👧🏑✅')+'Can she play hockey?', [YS, NS], 0)], True, o))
P[('grf-starters-b-day1-2', 'https://www.liveworksheets.com/w/en/english-second-language-esl/105553', 1)] = ('type', 'CAN YOU..? (2)', lambda o: [
 {'q': {'t': E(a)+s}, 'a': [w]} for a, s, w in [
 ('⚽ ✅', 'I ______ kick the ball.', 'can'), ('🏀 ❌', "I ______ play basketball.", "can't"),
 ('🎾 ✅', '______ you play tennis? Yes, I can.', 'Can'), ('🏊 ❌', "Can you swim? No, I ______.", "can't"),
 ('🚲 ✅', 'Can you ride a bike? Yes, I ______.', 'can'), ('🏸 ❌', "My sister ______ play badminton.", "can't"),
 ('🤾 ✅', 'He ______ throw and catch the ball.', 'can'), ('🏓 ❌', "We ______ play table tennis.", "can't"),
 ('🏃 ✅', 'The children ______ run in the playground.', 'can'), ('🪁 ✅', '______ she fly a kite? Yes, she can.', 'Can')]])
P[('grf-starters-b-day1-2', 'https://www.liveworksheets.com/node/6391213', 0)] = ('match', 'SPORTS', lambda o: [
 {'a': {'t': w}, 'b': {'t': i}} for w, i in [('football', '⚽'), ('basketball', '🏀'), ('tennis', '🎾'), ('baseball', '⚾'), ('run', '🏃'), ('kick', '🦵⚽'),
 ('badminton', '🏸'), ('hockey', '🏑'), ('table tennis', '🏓'), ('swim', '🏊'), ('ride a bike', '🚴'), ('fly a kite', '🪁')]])
# ---- Day 13 (In the morning / daily routines)
P[('grf-starters-b-day13-b', 'https://www.liveworksheets.com/worksheets/en/English_language/Listening/In_the_morning_gv3172122mq', 0)] = ('mcq', 'IN THE MORNING (LISTENING)', lambda o: mcq([
 ('🔊 Listen and choose.<br>I get up at seven o\'clock.', ['⏰ 7:00', '⏰ 8:00', '⏰ 6:00'], 0),
 ('🔊 Listen and choose.<br>I wash my face.', ['🧼 wash my face', '🪥 brush my teeth', '👕 get dressed'], 0),
 ('🔊 Listen and choose.<br>I brush my teeth in the bathroom.', ['🛏️ bedroom', '🛁 bathroom', '🍳 kitchen'], 1),
 ('🔊 Listen and choose.<br>I eat bread and eggs for breakfast.', ['🍞🥚', '🍚🐟', '🍕🍟'], 0),
 ('🔊 Listen and choose.<br>I drink milk in the morning.', ['🥛 milk', '🧃 juice', '💧 water'], 0),
 ('🔊 Listen and choose.<br>I put on my school shirt.', ['👕 shirt', '👟 shoes', '🧢 hat'], 0),
 ('🔊 Listen and choose.<br>My mum takes me to school by car.', ['🚌 bus', '🚗 car', '🚲 bike'], 1),
 ('🔊 Listen and choose.<br>School starts at eight o\'clock.', ['⏰ 7:00', '⏰ 8:00', '⏰ 9:00'], 1)], True, o, hide=True))
P[('grf-starters-b-day13-b', 'https://www.liveworksheets.com/eg458009zm', 0)] = ('unjumble', 'MY MORNING (SẮP XẾP CÂU)', lambda o: [
 'I get up at six o\'clock.', 'I wash my face.', 'I brush my teeth.', 'I get dressed for school.',
 'I have breakfast with my family.', 'I go to school by bus.'])
P[('grf-starters-b-day13-b', 'https://www.liveworksheets.com/worksheets/en/English_as_a_Second_Language_(ESL', 0)] = ('type', 'DAILY ROUTINES (FILL THE VERB)', lambda o: [
 {'q': {'t': E(a)+s}, 'a': [w]} for a, s, w in [
 ('⏰', 'I ______ up at seven o\'clock. (get)', 'get'), ('🧼', 'I ______ my face. (wash)', 'wash'),
 ('🪥', 'I ______ my teeth. (brush)', 'brush'), ('🥣', 'I ______ breakfast. (have)', 'have'),
 ('🥛', 'I ______ milk. (drink)', 'drink'), ('🎒', 'I ______ to school. (go)', 'go'),
 ('👧⏰', 'She ______ up at six o\'clock. (get)', 'gets'), ('👦🪥', 'He ______ his teeth. (brush)', 'brushes')]])
# ---- Speaking test / Reading parts
P[('grf-starters-b-day15-16', 'https://www.liveworksheets.com/node/5939992', 0)] = ('mcq', 'READING PART 1 - AT THE ZOO (YES OR NO?)', lambda o: mcq([
 (E('🦒')+'This is a giraffe.', YN, 0), (E('🐊')+'This is a snake.', YN, 1), (E('🐒')+'This is a monkey.', YN, 0),
 (E('🦓')+'This is a horse.', YN, 1), (E('🐘')+'This is an elephant.', YN, 0), (E('🦛')+'This is a hippo.', YN, 0),
 (E('🐅')+'This is a bear.', YN, 1), (E('🦎')+'This is a lizard.', YN, 0), (E('🐍')+'This is a crocodile.', YN, 1),
 (E('🐻‍❄️')+'This is a polar bear.', YN, 0)]))
SC1 = '<div style="background:#e6f6ff;border-radius:12px;padding:8px;font-size:30px">☀️ 🪁 ✈️ 🐦🐦<br>⛵⛵⛵ 🌊 🏊<br>👧🪁 👦⚽ 👦🚲<br>⛱️👩📖 🐕 🐚🐚</div>'
P[('grf-starters-b-day20-b', 'https://www.liveworksheets.com/w/en/english-second-language-esl/4244082', 0)] = ('mcq', 'READING PART 2 - AT THE BEACH (1)', lambda o: mcq([
 (SC1+'The girl is flying a kite.', YN, 0), (SC1+'The woman is reading a book.', YN, 0), (SC1+'There are two boats on the sea.', YN, 1),
 (SC1+'The boy is riding a bike.', YN, 0), (SC1+'The dog is swimming.', YN, 1), (SC1+'There is a plane in the sky.', YN, 0)]))
SC2 = '<div style="background:#fff4d6;border-radius:12px;padding:8px;font-size:30px">⛱️ 👩📖 🧢<br>👧🏰 👨🪣<br>🚗(red) 🐚🐚🐚 ⚽</div>'
P[('grf-starters-b-day20-b', 'https://www.liveworksheets.com/node/5940005', 0)] = ('mcq', 'READING PART 2 - AT THE BEACH (2)', lambda o: mcq([
 (SC2+'The girl is making a sandcastle.', YN, 0), (SC2+'The man is carrying a bucket.', YN, 0), (SC2+'The car is blue.', YN, 1),
 (SC2+'There are three shells.', YN, 0), (SC2+'The woman is sleeping.', YN, 1), (SC2+'The ball is next to the shells.', YN, 0)]))
def anag(o, words):
    out = []
    for k, (em, w) in enumerate(words):
        ls = list(w); r = random.Random(7 + k)
        while ''.join(ls) == w: r.shuffle(ls)
        out.append({'q': {'t': E(em) + '<b class="anag">' + ' '.join(x.upper() for x in ls) + '</b>', 'aud': B.tts(w, o, L)}, 'a': [w]})
    return out
P[('grf-starters-b-day21', 'https://www.liveworksheets.com/w/en/english-second-language-esl/4055001', 0)] = ('type', 'READING PART 3 - AT THE BEACH (LOOK AND WRITE THE WORD)', lambda o: anag(o, [
 ('🪁', 'kite'), ('⚽', 'ball'), ('⛵', 'boat'), ('🐚', 'shell'), ('🚲', 'bike'), ('🧢', 'hat'), ('🚗', 'car'), ('✈️', 'plane'), ('📖', 'book'), ('🐕', 'dog')]))
ST = ('<div style="background:#f3fbe9;border-radius:12px;padding:10px;font-size:17px;text-align:left">📖 Sam is at the beach with his sister Anna. '
      'Anna is swimming in the sea. Sam is making a sand castle. Dad is sitting under a big umbrella and reading a book. '
      'Mum has got two ice creams. Then a crab walks on the sand! Anna laughs.</div>')
P[('grf-starters-b-day23', 'https://www.liveworksheets.com/node/5940069', 0)] = ('type', 'READING PART 5 (READ AND ANSWER - ONE WORD)', lambda o: [
 {'q': {'t': ST + q}, 'a': a} for q, a in [
 ('Where is Sam? At the ______.', ['beach']), ('Who is swimming? ______', ['Anna']), ('What is Sam making? A sand ______.', ['castle']),
 ('What is Dad reading? A ______.', ['book']), ('How many ice creams has Mum got? ______', ['two', '2']),
 ('What walks on the sand? A ______.', ['crab'])]])
# opposite adjectives
P[('grf-starters-b-day18-b', 'https://www.liveworksheets.com/w/en/english-second-language-esl/1118933', 0)] = ('match', 'OPPOSITE ADJECTIVES (MATCHING)', lambda o: [
 {'a': {'t': w}, 'b': {'t': i}} for w, i in [('small', 'big ↔ ?'), ('short', 'long ↔ ?'), ('sad', 'happy ↔ ?'), ('young', 'old 👴 ↔ ?'),
 ('dirty', 'clean ↔ ?'), ('ugly', 'beautiful ↔ ?'), ('new', 'old 🚗 ↔ ?'), ('bad', 'good ↔ ?')]])
P[('grf-starters-b-day18-b', 'https://www.liveworksheets.com/w/en/english-second-language-esl/2266243', 0)] = ('mcq', 'OPPOSITE ADJECTIVES - MY GRANDPARENTS (CHOOSE)', lambda o: mcq([
 (E('🐘🐭')+'The elephant is big. The mouse is ______.', ['small', 'long', 'happy'], 0),
 (E('🦒🐷')+'The giraffe has got a long neck. The pig has got a ______ neck.', ['short', 'big', 'sad'], 0),
 (E('😀😢')+'Tom is happy. His sister is ______.', ['young', 'sad', 'clean'], 1),
 (E('👴👶')+'Grandpa is old. The baby is ______.', ['young', 'ugly', 'long'], 0),
 (E('👕✨👖🟤')+'My shirt is clean. My trousers are ______.', ['new', 'dirty', 'small'], 1),
 (E('🚗✨🚙')+'My car is new. Dad\'s car is ______.', ['old', 'happy', 'short'], 0),
 (E('🦋👹')+'The butterfly is beautiful. The monster is ______.', ['ugly', 'clean', 'young'], 0),
 (E('🍎😋')+'This apple isn\'t bad. It\'s ______!', ['good', 'dirty', 'short'], 0)]))
ROOT = B.ROOT; MAP = {}
from collections import OrderedDict
byf = OrderedDict()
for (f, u, k), v in P.items(): byf.setdefault(f, []).append((u, k, v))
for f, items in byf.items():
    out = os.path.join(ROOT, f)
    n0 = len([d for d in os.listdir(out) if d.startswith('bai-')])
    total = n0 + len(items)
    hub = open(os.path.join(out, 'index.html')).read()
    links = ''
    for j, (u, k, (kind, lab, fn)) in enumerate(items, 1):
        n = n0 + j; data = fn(out); cnt = 0 if kind == 'flash' else len(data)
        d = os.path.join(out, f'bai-{n}'); os.makedirs(d, exist_ok=True)
        day = re.search(r'day(\d+(?:-\d+)?)', f).group(1)
        open(os.path.join(d, 'index.html'), 'w').write(B.bai_html(L, day, n, total, lab, kind, data, cnt))
        MAP.setdefault(u, []).append(f'{B.GH}{f}/bai-{n}/')
        links += f'<a href="bai-{n}/">{B.ICON[kind]} Bài {n} · {B.e(lab)}<span>{B.RUB[kind][0]} · {cnt} câu</span></a>\n'
    # last old page: next → new first page
    lp = os.path.join(out, f'bai-{n0}', 'index.html'); s = open(lp).read()
    s = s.replace('<a href="../">Danh sách bài →</a>', f'<a href="../bai-{n0+1}/">Bài {n0+1} →</a>'); open(lp, 'w').write(s)
    hub = hub.replace('</main>', links + '</main>', 1); open(os.path.join(out, 'index.html'), 'w').write(hub)
    print(f, n0, '->', total)
asyncio.run(B.run_tts(B.TTS))
json.dump(MAP, open('/tmp/lk/deadmap.json', 'w'), indent=1)
