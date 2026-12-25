"""Thư viện dựng trang SuperKids: viết index.html cho từng bài + trang chủ đề.
Mỗi bài là 1 thư mục .../<topic>/<day>/bai-N/index.html, nạp superkids/assets/sk.js."""
import json, os, random, html, sys

SK = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))  # .../superkids

PAGE = """<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title} · SuperKids · Peekaboo</title>
<link rel="icon" href="{root}assets/logo-icon.png">
<link rel="stylesheet" href="{root}assets/sk.css">{css}
</head>
<body>
<script>window.SK = {cfg};</script>
<script src="{root}assets/sk.js?v=2"></script>
<script src="{root}../lookup/lookup.js" defer></script>
</body>
</html>
"""

INS = {
    'flash': ('Look, listen and say.', 'Chạm vào thẻ để lật, mặt sau có nghĩa tiếng Việt. Trượt hoặc bấm mũi tên để sang thẻ khác.', 'i-flash'),
    'match': ('Listen and match.', 'Chạm loa nghe từ, rồi chạm vào tranh đúng.', 'i-match'),
    'quiz': ('Listen and touch.', 'Nghe và chạm vào tranh đúng.', 'i-listen'),
    'yesno': ('Listen. Yes or no?', 'Nhìn tranh, nghe câu hỏi. Đúng chạm ✔, sai chạm ✘.', 'i-yesno'),
    'pairs': ('Find the pairs.', 'Lật 2 thẻ giống nhau. Nghe và nói tên.', 'i-pairs'),
    'spell': ('Listen and spell.', 'Nghe đánh vần, chạm chữ cái theo đúng thứ tự (chữ mờ trong ô là gợi ý).', 'i-spell'),
    'order': ('Listen and put them in order.', 'Chạm tranh theo đúng thứ tự.', 'i-order'),
    'hear': ('Listen and put the pictures in order.', 'Nghe hết các câu, rồi chạm tranh theo thứ tự con nghe được.', ''),
}


def hear_talk(pres, day):
    """Bài thuyết trình: nghe từng lượt 3 câu, chạm tranh theo thứ tự (thay 'Say it!' thu âm). pres: [(audio, câu, hình)]."""
    sys.path.insert(0, os.path.join(os.path.dirname(SK), 'kids/_src'))
    import nospeak
    name, cfg = nospeak.convert('superkids-b', [{'audio': i, 'img': im, 'text': t} for i, t, im in pres], True, day)
    return name, {k: v for k, v in cfg.items() if not k.startswith('ins_')}


def write_lesson(topic_dir, day_slug, n, title, cfg, crumb, nxt=None, emoji='🌞'):
    d = os.path.join(SK, topic_dir, day_slug, f'bai-{n}')
    os.makedirs(d, exist_ok=True)
    en, vi, au = INS[cfg['type']]
    base = {'title': title, 'root': '../../../', 'aud': '../../audio/', 'img': '../../img/',
            'ins': {'en': cfg.pop('ins_en', en), 'vi': cfg.pop('ins_vi', vi), 'audio': au},
            'crumb': crumb, 'emoji': emoji}
    if nxt: base['next'] = nxt
    css = cfg.pop('css', '')
    base.update(cfg)
    open(os.path.join(d, 'index.html'), 'w').write(
        PAGE.format(title=html.escape(title), root='../../../', css=css and f'<style>{css}</style>', cfg=json.dumps(base, ensure_ascii=False)))
    return d


def distract(pool, ans, k, rnd):
    others = [x for x in pool if x != ans]
    return rnd.sample(others, k)


def quiz_from(items, rnd, n_opt=3, audio_key='w', after_key=None):
    """items: list of dict(id, ...). Câu hỏi: nghe audio_key-<id>, chọn hình id."""
    qs = []
    ids = [it['id'] for it in items]
    for it in rnd.sample(items, len(items)):
        opts = [it['id']] + distract(ids, it['id'], n_opt - 1, rnd)
        rnd.shuffle(opts)
        q = {'audio': f"{audio_key}-{it['id']}", 'options': [{'img': o} for o in opts], 'answer': opts.index(it['id'])}
        if after_key: q['after'] = f"{after_key}-{it['id']}"
        qs.append(q)
    return qs
