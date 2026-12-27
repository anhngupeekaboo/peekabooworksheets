"""Khu bài theo topic: Kids (cambridge/kids) và Pre Starters (cambridge/pre-starters, gồm Pre và Starters).
Thêm bài: thêm 1 mục vào BAI (khoá "<cấp>/<slug topic>") rồi chạy
  python3 cambridge/topic/_src/build.py          tạo trang và danh sách audio
  python3 superkids/_src/tts.py cambridge/topic/audio cambridge/topic/_src/audio.json
  python3 superkids/_src/ins_tts.py              giọng đọc câu hướng dẫn"""
import json, os, re
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
AUD = {}
def a(text):
    i = 'w-' + re.sub(r'[^a-z0-9]+', '-', text.lower()).strip('-')
    AUD[i] = text; return i

E_ = lambda n: '../../superkids/assets/pics/%s.webp' % n
T_ = lambda n: '../topic/img/%s' % n
# topic: (slug, tên, hình ở trang chọn topic)
TOPICS = {
 'kids': [('numbers','Numbers',T_('numbers.svg')),('colors','Colors',T_('car-red.svg')),('alphabet','Alphabet',T_('abc.svg')),('actions','Actions',E_('person-running')),('school-things','School things',E_('pencil')),('toys','Toys',T_('ball.webp')),('family','Family',E_('people-hugging')),('feelings','Feelings',E_('smiling-face-with-smiling-eyes')),('animals','Animals',E_('elephant')),('jobs','Jobs',E_('firefighter')),('clothes','Clothes',E_('t-shirt')),('food-and-drink','Food and drink',E_('red-apple')),('shapes','Shapes',E_('red-triangle')),('all-about-me','All about me',E_('waving-hand')),('can-cant',"Can / can't",E_('person-swimming')),('weather','Weather',E_('sun-with-face')),('morning','Morning',E_('alarm-clock'))],
 'pre': [('school-things','School things',E_('backpack')),('toys','Toys',T_('teddy-bear.webp')),('body','Body',E_('ear')),('jobs','Jobs',E_('police-officer')),('the-park','The park',E_('deciduous-tree')),('family','Family',E_('old-woman'))],
 'starters': [('clothes','Clothes',T_('jacket.webp')),('my-house','My house',E_('house-with-garden')),('my-lunch-box','My lunch box',E_('bento-box')),('my-friends-shapes','My friends + Shapes',E_('girl')),('the-zoo','The zoo',E_('lion')),('food-and-drinks','Food and drinks',E_('french-fries')),('my-bedroom','My bedroom',E_('bed')),('verbs','Verbs',E_('person-climbing')),('the-beach','The beach',E_('crab'))],
}
DIR = {'kids': ('kids', ''), 'pre': ('pre-starters', 'pre-'), 'starters': ('pre-starters', 'starters-')}
TEN = {'kids': 'Kids', 'pre': 'Pre', 'starters': 'Starters'}

def tomau(c, pal): a(c); [a(x) for x in pal]; return {'audio': a('Colour the car %s.' % c), 'items': ['car'], 'target': 0, 'answer': c, 'pal': pal, 'log': 'a %s car' % c}
def tim(o): a(o); return {'audio': a('Find the %s.' % o), 'target': o, 'log': o}
def dau(w, img, opts): return {'img': img, 'word': w, 'audio': a(w), 'opts': list(opts)}
OB = [('plane',42,3,18),('kite',80,7,14),('balloon',64,16,10),('robot',5,16.5,12.5),('doll',19,17,11.5),('teddy bear',10,45,16),('train',30,62,27),('car',62,57,18),('dinosaur',82,55,14),('ball',52,79,14)]
BAI = {
 'kids/colors': {'type': 'colour', 'emoji': '🎨', 'ins': {'en': 'Listen and colour.', 'vi': 'Nghe màu, chạm hũ màu đúng, rồi chạm vào xe để tô.'},
   'questions': [tomau('red', ['red','blue','yellow']), tomau('blue', ['green','blue','pink']), tomau('yellow', ['yellow','black','red']), tomau('green', ['blue','orange','green']), tomau('pink', ['pink','yellow','purple']), tomau('orange', ['green','orange','black']), tomau('purple', ['red','pink','purple']), tomau('black', ['black','blue','orange'])]},
 'pre/toys': {'type': 'find', 'emoji': '🧸', 'ins': {'en': 'Listen. Find the toy.', 'vi': 'Nghe tên đồ chơi, rồi tìm và chạm vào đồ chơi đó trong phòng.'}, 'scene': 'phong-choi.svg',
   'objects': [{'id': o, 'img': o.replace(' ', '-') + '.webp', 'x': x, 'y': y, 'w': w} for o, x, y, w in OB],
   'questions': [tim(o) for o in ('robot','ball','kite','teddy bear','train','plane','doll','dinosaur')]},
 'starters/clothes': {'type': 'first', 'emoji': '👕', 'ins': {'en': 'Listen. Choose the first letter.', 'vi': 'Nghe từ, nhìn hình, rồi chọn chữ cái đầu tiên.'},
   'questions': [dau('hat','hat.webp','hbm'), dau('coat','coat.svg','tcs'), dau('dress','dress.svg','dpg'), dau('jacket','jacket.webp','jfh'), dau('socks','socks.webp','nks'), dau('glasses','glasses.svg','gdt'), dau('shirt','shirt.webp','msb'), dau('scarf','scarf.svg','csl')]},
}
for o in OB: a(o[0])

PAGE = '''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%(title)s · Peekaboo</title>
<link rel="icon" href="../../../superkids/assets/logo-icon.png">
<link rel="stylesheet" href="../../../superkids/assets/sk.css">
<link rel="stylesheet" href="../../../superkids/assets/sk-topic.css">
</head>
<body>
<script>window.SK = %(sk)s;</script>
<script src="../../../superkids/assets/sk-topic.js"></script>
<script src="../../../superkids/assets/sk.js?v=3"></script>
<script src="../../../lookup/lookup.js" defer></script>
</body>
</html>
'''
HUB = '''<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%(t)s · Peekaboo Cambridge</title>
<link rel="icon" href="../../superkids/assets/logo-icon.png">
<link rel="stylesheet" href="../../superkids/assets/sk.css">
<link rel="stylesheet" href="../../superkids/assets/sk-topic.css">
</head>
<body>
<div class="top"><img class="lg" src="../../superkids/assets/logo.png" alt="Peekaboo"><div class="t"><div class="cr"><a href="../../#cambridge">Cambridge Courses</a></div><h1>%(t)s</h1></div></div>
<div class="main"><p class="tp-lead">%(lead)s</p>
%(body)s
</div>
%(js)s<script src="../../lookup/lookup.js" defer></script>
</body>
</html>
'''
def w(p, s):
    p = os.path.join(R, 'cambridge', p); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf-8').write(s)
def grid(cap):
    o = []
    for slug, ten, img in TOPICS[cap]:
        co = cap + '/' + slug in BAI; d = DIR[cap][1] + slug
        o.append('<%s class="tp-c"%s><img src="%s" alt="">%s%s</%s>' % ('a' if co else 'div', ' href="%s/"' % d if co else '', img, ten, '' if co else '<small>Sắp có</small>', 'a' if co else 'div'))
    return '<div class="tp-grid">' + '\n'.join(o) + '</div>'
for k, b in BAI.items():
    cap, slug = k.split('/'); ten = next(t[1] for t in TOPICS[cap] if t[0] == slug); d, pre = DIR[cap]
    sk = {'title': ten, 'root': '../../../superkids/', 'aud': '../../topic/audio/', 'img': '../../topic/img/', 'crumb': [['Kids' if d == 'kids' else 'Pre Starters', '../' + ('' if d == 'kids' else '#' + cap)]] + ([] if d == 'kids' else [[TEN[cap], '']]), 'next': '../', 'topic': 1, **b}
    w(f'{d}/{pre}{slug}/index.html', PAGE % {'title': f'{ten} · {TEN[cap]}', 'sk': json.dumps(sk, ensure_ascii=False)})
w('kids/index.html', HUB % {'t': 'Kids', 'lead': 'Bé nhìn hình, nghe loa và chạm. Chưa cần biết chữ. Con chọn một topic nhé!', 'body': grid('kids'), 'js': ''})
w('pre-starters/index.html', HUB % {'t': 'Pre Starters', 'lead': 'Pre: bé nhìn, nghe và chạm. Starters: bé làm quen với chữ.', 'body': '<div class="tp-tabs"><a href="#pre">Pre</a><a href="#starters">Starters</a></div>\n<section id="s-pre">' + grid('pre') + '</section>\n<section id="s-starters" hidden>' + grid('starters') + '</section>',
  'js': "<script>(function(){function f(){var s=location.hash==='#starters'?'starters':'pre';['pre','starters'].forEach(function(k){document.getElementById('s-'+k).hidden=k!==s;document.querySelector('.tp-tabs a[href=\"#'+k+'\"]').classList.toggle('on',k===s)})}addEventListener('hashchange',f);f()})()</script>\n"})
json.dump([{'id': i, 'text': t, 'rate': '-20%'} for i, t in AUD.items()], open(os.path.join(R, 'cambridge/topic/_src/audio.json'), 'w'), ensure_ascii=False, indent=0)
print(len(BAI), 'bài', len(AUD), 'audio')
