"""Trang "Nội dung bài học" chi tiết theo từng chủ đề (Unit) của lesson plan, để phiếu nhận xét dẫn link tới.
Ra: noidung/<slug>/<n>.html (n = thứ tự chủ đề trong giaovien/pnx/templates.json) + noidung/index.html.
Mỗi trang: header/footer Peekaboo, logo chìm, 3 phần (Từ vựng theo Day kèm ảnh flashcard, Ngữ pháp kèm bảng lí thuyết,
Thuyết trình kèm ảnh minh hoạ và link video mẫu). Video mẫu: noidung/videos.json {"<LEVEL>|<TOPIC>": [[nhãn, link], ...]} lấy từ checklist TEACHING AIDS.
Chạy: python3 kids/_src/noidung.py"""
import glob, html, json, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from grammar_explain import X as GX
from grammar_bank import G as GB
from lpweb import video_scripts, tpl_rp
import slides
E = html.escape
KIDS = ('TINYKIDS', 'SMARTKIDS', 'SUPERKIDS')
CSS = """@page{size:A4;margin:8mm 10mm}
.pm{position:absolute;left:-9999px;top:0;width:718px}.pm section{padding:8px 12px;border:1px solid #dfe4f3;box-shadow:none;margin:0}.pm h2{font-size:15pt;margin:0 0 4px}.pm h3{font-size:calc(12pt*var(--k,1));margin:calc(6px*var(--k,1)) 0 3px}.pm .vid,.pm .vg,.pm .psl{display:none!important}
.pm .pls{columns:2;column-gap:18px}.pm .pl{padding:calc(2px*var(--k,1)) 0;gap:6px}.pm .pl img{width:calc(30px*var(--k,1));height:calc(30px*var(--k,1))}.pm .pl p{font-size:calc(10.5pt*var(--k,1));line-height:1.3}
*{box-sizing:border-box}body{margin:0;background:#eef1f8;font:15px/1.5 'Nunito','Segoe UI',system-ui,sans-serif;color:#1d2340}
.hd{position:sticky;top:0;z-index:5;background:#33479C;color:#fff;display:flex;align-items:center;gap:12px;padding:8px 16px;border-bottom:4px solid #FFDF5A}
.hd img{height:46px;border-radius:10px;background:#fff}.hd b{font-size:12px;letter-spacing:.08em;color:#FFDF5A;display:block}.hd h1{margin:0;font-size:20px;line-height:1.2}
.hd .sp{flex:1}.hd a,.hd button{font:700 13px system-ui;color:#33479C;background:#FFDF5A;border:0;border-radius:999px;padding:7px 14px;text-decoration:none;cursor:pointer}
.wm{position:fixed;left:50%;top:52%;width:62vmin;max-width:420px;transform:translate(-50%,-50%);opacity:.07;pointer-events:none;z-index:20}
.pt{width:100%;border-collapse:collapse;margin:0}.pt>*>tr>td{border:0;padding:0;background:none!important}.sp1,.sp2{display:none}
main{position:relative;z-index:1;max-width:900px;margin:18px auto;padding:0 14px}
.nav{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}.nav a{background:#fff;border:2px solid #33479C;color:#33479C;border-radius:999px;padding:5px 14px;font-weight:800;text-decoration:none}
section{background:#ffffffe6;border-radius:18px;padding:16px 20px;margin-bottom:16px;box-shadow:0 2px 10px #33479c1a;break-inside:auto}
h2{margin:0 0 10px;color:#33479C;font-size:21px;display:flex;align-items:center;gap:8px}h2 small{font-size:13px;color:#7a819c;font-weight:700}
h3{margin:14px 0 6px;font-size:16px;color:#F5931E}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:10px}.cd{border:2px solid #FFDF5A;border-radius:14px;background:#fff;text-align:center;padding:6px;break-inside:avoid}
.cd img{width:100%;aspect-ratio:1;object-fit:contain;border-radius:10px}.cd span{display:block;font-weight:800;color:#33479C;font-size:15px}
.wl{display:flex;flex-wrap:wrap;gap:6px}.wl span{background:#f1f4ff;border:1px solid #cfd8f5;border-radius:999px;padding:3px 12px;font-weight:700}
.sl{margin:0;padding-left:20px}.sl li{margin:2px 0}
table{border-collapse:collapse;width:100%;margin:6px 0 10px;font-size:14px}td,th{border:1px solid #c9d1ea;padding:6px 8px;vertical-align:top;text-align:left}th{background:#33479C;color:#fff}
tr:nth-child(even) td{background:#f6f8ff}.rule{background:#fff8d8;border-left:5px solid #FFDF5A;padding:6px 10px;border-radius:8px;margin:4px 0 8px}
.pre{white-space:pre-line}.pl{display:flex;gap:10px;align-items:center;padding:6px 0;border-bottom:1px dashed #d8def0;break-inside:avoid}.pl img{width:62px;height:62px;object-fit:contain;border-radius:10px;border:2px solid #FFDF5A;background:#fff;flex:none}
.pl p{margin:0;font-size:16px}.vid{display:inline-flex;align-items:center;gap:8px;background:#E8412C;color:#fff;font-weight:800;border-radius:999px;padding:8px 16px;text-decoration:none;margin:4px 0 10px}
.vid.sh{background:#1d9e75}.vid.sld{background:#33479C}.psl{display:block;max-width:560px;margin:0 0 10px}.psl img{width:100%;display:block;border-radius:14px;border:2px solid #FFDF5A}.vid.off{background:#b9bfd3}.vg{background:#fff1ee;border:2px dashed #E8412C;border-radius:12px;padding:8px 12px;font-weight:700;color:#7a2a1d}.ft{text-align:center;color:#7a819c;font-size:12.5px;padding:10px 0 24px}
@media print{body{background:#fff}.hd{position:fixed;top:0;left:0;right:0;border-radius:12px}.hd a,.hd button,.nav{display:none}
.sp1{display:block;height:74px}.sp2{display:block;height:34px}.wm{width:120mm;max-width:none}
.ft{position:fixed;bottom:0;left:0;right:0;padding:6px 0 0;border-top:2px solid #FFDF5A}main{margin:0;max-width:none;padding:0}section{box-shadow:none;border:1px solid #dfe4f3;padding:8px 12px;margin-bottom:8px;border-radius:10px}
h2{font-size:15pt;margin:0 0 4px}h3{font-size:12pt;margin:6px 0 3px}
.pls{columns:2;column-gap:18px}.pl{padding:calc(2px*var(--k,1)) 0;gap:6px}.pl img{width:calc(30px*var(--k,1));height:calc(30px*var(--k,1));border-width:1px;border-radius:6px}.pl p{font-size:calc(10.5pt*var(--k,1));line-height:1.3}html.ps h3{font-size:calc(12pt*var(--k,1));margin-top:calc(6px*var(--k,1))}
.cards{grid-template-columns:repeat(8,1fr);gap:5px}.cd{padding:2px;border-width:1px;border-radius:8px}.cd span{font-size:9.5pt}
.vid,.vg,.psl,.nav{display:none!important}html.ps #vocab,html.ps #grammar{display:none}
.wm{position:fixed;opacity:.07}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}"""


def grf_starters():
    """GRF Starters chưa có trang nội dung riêng: mỗi phần mở poster kèm video mẫu (noidung/slides/)"""
    out = ''
    for x in 'abc':
        a = ''.join(f'<a href="slides/?d={k}">{E(t.split(" · ")[0].split()[-1])}: {E(t.split(" · ")[1].upper())}<small>Day {f}–{to} · poster, video</small></a>'
                    for k, (t, _, lv, f, to) in slides.DECKS.items() if lv == f'grf-starters-{x}' and slides.count(k))
        out += f'<section><h2>GRF STARTERS {x.upper()}</h2><div class=nav>{a}</div></section>'
    return out


def lesson_cards(slug, day):
    """Ảnh flashcard (từ + ảnh) của 1 Day, lấy từ các trang bài đã sinh."""
    out, seen = [], set()
    for p in sorted(glob.glob(os.path.join(ROOT, 'kids', slug, 'day' + day, 'bai-*', 'index.html')), key=lambda x: int(re.search(r'bai-(\d+)', x).group(1))):
        m = re.search(r'window\.SK = (\{.*?\});</script>', open(p, encoding='utf-8').read(), re.S)
        if not m: continue
        j = json.loads(m.group(1))
        if j.get('type') != 'flash': continue
        for c in j.get('cards', []):
            w = (c.get('word') or '').strip()
            if w and c.get('img') and w.lower() not in seen:
                seen.add(w.lower()); out.append((w, c['img']))
    return out


def vocab_days(text):
    """'DAY 1-2\\nword\\n...' → [(day, [items])]"""
    out = []
    for ln in str(text or '').split('\n'):
        ln = ln.strip()
        if not ln: continue
        m = re.match(r'^DAY\s*([\d\s\-–,&]+)$', ln, re.I)
        if m: out.append((re.sub(r'\s+', '', m.group(1)).replace('–', '-'), []))
        elif out: out[-1][1].append(ln)
        else: out.append(('', [ln]))
    return out


def wslug(t):
    return re.sub(r'[^a-z0-9]+', '-', t.lower()).strip('-')[:40] or 'x'


def sentences(lines):
    out = []
    for ln in lines:
        parts = [x.strip() for x in re.split(r'(?<=[.!?])\s+(?=[A-Z])', ln) if x.strip()]
        out += parts if len(ln.split()) > 12 else [ln]
    return [x for x in out if re.search(r'[A-Za-z]', x)]


# ảnh minh họa từng câu (cắt từ video mẫu, flashcard): {'<slug>/<chủ đề>': [[câu, tên ảnh], ...]}
SHADOW_PICS = json.load(open(os.path.join(ROOT, 'kids', '_src', 'shadow_pics.json'), encoding='utf-8'))
SHADOW_TTS = {}  # slug -> [{id,text}] còn thiếu audio


def shadow_page(slug, n, name, lines, pics):
    """Trang luyện Shadowing: tách bài thuyết trình mẫu thành từng câu, nghe – đọc lại theo (dạng speak của sk.js; mic False: không có nút thu giọng Say it, My voice)."""
    adir = os.path.join(ROOT, 'kids', slug, 'audio')
    words = sorted(pics, key=len, reverse=True)
    own = list(SHADOW_PICS.get(f'{slug}/{n}', []))  # theo thứ tự câu: một câu có thể lặp lại với ảnh khác
    L = []
    for t in sentences(lines):
        aid = 'p-' + wslug(t)
        if not os.path.exists(os.path.join(adir, aid + '.mp3')): SHADOW_TTS.setdefault(slug, []).append({'id': aid, 'text': t})
        j = os.path.join(adir, aid + '.json')
        bounds = json.load(open(j))['words'] if os.path.exists(j) else []
        ws, wi = [], 0
        for tok in t.split():
            core = re.sub(r"[^\w']", '', tok).lower(); k = wi
            while k < len(bounds) and re.sub(r"[^\w']", '', bounds[k][0]).lower() != core: k += 1
            if k < len(bounds): b = bounds[k]; wi = k + 1
            else: b = [tok, 0, 0]
            ws.append([tok, b[1], b[2]])
        low = t.lower(); w = next((w for w in words if re.search(r'\b' + re.escape(w) + r'\b', low)), None)
        k = next((k for k, (text, _) in enumerate(own) if text == t), None)
        img = own.pop(k)[1] if k is not None else (pics[w] if w else '')
        L.append({'audio': aid, 'words': ws, **({'img': img} if img else {})})
    if not L: return False
    SK = {'title': 'Shadowing – ' + name, 'root': '../../../superkids/', 'aud': f'../../../kids/{slug}/audio/', 'img': f'../../../kids/{slug}/img/',
          'ins': {'en': 'Listen and say. Read each sentence again.', 'vi': 'Con nghe từng câu của bài thuyết trình mẫu, rồi đọc lại thật to nhé.'},
          'crumb': [['Nội dung bài học', '../' + str(n) + '.html#presentation']], 'emoji': '🎧', 'mic': False, 'type': 'speak', 'lines': L}
    d = os.path.join(ROOT, 'noidung', slug, f'{n}-shadowing'); os.makedirs(d, exist_ok=True)
    open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(
        '<!DOCTYPE html>\n<html lang="vi">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
        f'<title>Shadowing – {E(name)} · Peekaboo</title>\n<link rel="icon" href="../../../superkids/assets/logo-icon.png">\n<link rel="stylesheet" href="../../../superkids/assets/sk.css">\n</head>\n<body>\n'
        f'<script>window.SK = {json.dumps(SK, ensure_ascii=False)};</script>\n<script src="../../../superkids/assets/sk.js"></script>\n<script src="../../../lookup/lookup.js" defer></script>\n</body>\n</html>\n')
    return True


def day_nums(d):
    return [int(x) for x in re.findall(r'\d+', d)]


def build():
    T = json.load(open(os.path.join(ROOT, 'giaovien/pnx/templates.json'), encoding='utf-8'))
    S = video_scripts(T)  # lời đúng như video mẫu (thuyết trình + role play)
    vpath = os.path.join(ROOT, 'noidung', 'videos.json')
    V = json.load(open(vpath, encoding='utf-8')) if os.path.exists(vpath) else {}
    idx = ''; MAP = {}
    for book, topics in T.items():
        slug = book.lower().replace(' ', '-')
        spec_p = os.path.join(ROOT, 'kids/_src/levels', slug.replace('-', '_') + '.json')
        spec = json.load(open(spec_p, encoding='utf-8')) if os.path.exists(spec_p) else {'days': []}
        os.makedirs(os.path.join(ROOT, 'noidung', slug), exist_ok=True)
        kids = book.startswith(KIDS)
        links = ''
        for n, t in enumerate(topics, 1):
            days = [d for d in spec['days'] if t['from'] <= day_nums(d['day'])[0] <= t['to']]
            # ảnh flashcard của cả chủ đề (tra theo từ)
            pics = {}
            per_day = {}
            for d in days:
                cs = lesson_cards(slug, d['day']); per_day[d['day']] = cs
                for w, im in cs: pics.setdefault(w.lower(), im)
            img = lambda im: f'../../kids/{slug}/img/{im}'
            # 1. Nội dung bài học
            vb = ''
            vd = vocab_days(t.get('vocabulary'))
            for day, items in vd:
                cards = list(per_day.get(day) or [])
                have = {c[0].lower() for c in cards}
                cards += [(w, pics[w.lower()]) for w in items if w.lower() in pics and w.lower() not in have]
                title = next((d['title'] for d in days if d['day'] == day), '')
                vb += f'<h3>Day {E(day)}{" · " + E(title) if title else ""}</h3>'
                if cards:
                    vb += '<div class=cards>' + ''.join(f'<div class=cd><img src="{img(im)}" alt=""><span>{E(w)}</span></div>' for w, im in cards) + '</div>'
                    rest = [w for w in items if w.lower() not in {c[0].lower() for c in cards}]
                else:
                    rest = items
                if rest:
                    short = all(len(w) < 28 for w in rest)
                    vb += ('<div class=wl>' + ''.join(f'<span>{E(w)}</span>' for w in rest) + '</div>') if short else ('<ul class=sl>' + ''.join(f'<li>{E(w)}</li>' for w in rest) + '</ul>')
            if not vb: vb = '<p>Đang cập nhật.</p>'
            # 2. Ngữ pháp
            gb = f'<div class="rule pre">{E(t.get("grammar") or "")}</div>' if t.get('grammar') else ''
            for k in dict.fromkeys(k for d in days for k in d.get('gram', [])):
                if k not in GX: continue
                gb += f'<h3>{E(GB[k][0])}</h3><p class=rule>{E(GB[k][1])}</p><table><tr><th>Cấu trúc</th><th>Ví dụ</th><th>Ghi nhớ</th></tr>' + ''.join(
                    '<tr>' + ''.join(f'<td>{E(c)}</td>' for c in r) + '</tr>' for r in GX[k]['theory']) + '</table>'
            if not gb: gb = '<p>Đang cập nhật.</p>'
            # 3. Thuyết trình
            pres = [x.strip() for x in str(t.get('presentation') or '').split('\n') if x.strip()]
            sv = S.get((book, t['topic'])) or {}
            if sv.get('presentation'): pres = [l['text'].strip() for l in sv['presentation'] if l.get('text', '').strip()]
            rp = sv.get('role play') or tpl_rp(t)
            words = sorted(pics, key=len, reverse=True)
            dk = slides.deck(slug, t['from'])
            pb = f'<a class=psl href="../slides/?d={dk}" target=_blank rel=noopener><img src="../slides/{dk}/1.webp" alt="{E(slides.label(dk))} {E(slides.DECKS[dk][0])}" loading=lazy></a>' + slides.link(dk, '../../', 'vid') + ' ' if dk else ''
            vs = V.get(book + '|' + t['topic']) or []
            if isinstance(vs, str): vs = [['Xem video mẫu', vs]]
            vs = [[re.sub(r'\s*\b20\d\d\b', '', lb).strip(), u] for lb, u in vs]  # không ghi năm (2027) trên nhãn video
            vs = [[pt['title'].split(' · ', 1)[-1], pt['url']] for pt in sv.get('parts') or [] if pt.get('url')] or vs  # Movers, Flyers: mỗi phần thi một video, thay link video cũ
            pb += (' '.join(f'<a class=vid href="{E(u)}" target=_blank rel=noopener>▶ {E(lb)}</a>' for lb, u in vs) if vs else '<span class="vid off">▶ Video mẫu: đang cập nhật</span>')
            pb += '<p class=vg>🎬 Con xem video mẫu và nghe thật nhiều lần nhé. Sau đó con quay video thuyết trình của mình rồi gửi lên nhóm Children English Club - Binh Duong cho cô xem với nha. Cố gắng lên!</p>'
            pb += '<div class=pls>'
            for ln in pres:
                pic = ''
                if kids or len(pres) <= 20:
                    low = ln.lower()
                    w = next((w for w in words if re.search(r'\b' + re.escape(w) + r'\b', low)), None)
                    if w: pic = f'<img src="{img(pics[w])}" alt="">'
                pb += f'<div class=pl>{pic}<p>{E(ln)}</p></div>'
            pb += '</div>'
            if not pres and not rp and not sv.get('parts'): pb += '<p>Đang cập nhật.</p>'
            for k, pt in enumerate(sv.get('parts') or [], 1):
                pb += f'<h3 id=part-{k}>🗣 {E(pt["title"])}</h3>' + (f'<a class=vid href="{E(pt["url"])}" target=_blank rel=noopener>▶ Video mẫu</a>' if pt.get('url') else '') + '<div class="pls rp">' + ''.join(f'<div class=pl><p>{"<b>" + E(l["speaker"]) + ":</b> " if l.get("speaker") else ""}{E(l["text"])}</p></div>' for l in pt['lines']) + '</div>'
            if rp: pb += '<h3 id=roleplay>🎭 Role play</h3><div class="pls rp">' + ''.join(f'<div class=pl><p><b>{E(l.get("speaker", ""))}:</b> {E(l["text"])}</p></div>' for l in rp) + '</div>'
            has_sh = shadow_page(slug, n, f'{book} · {t["topic"]}', pres, pics)
            if has_sh: pb = pb.replace('<p class=vg>', f'<a class="vid sh" href="{n}-shadowing/">🎤 Luyện Shadowing từng câu</a><p class=vg>', 1)
            name = f'{book} · Unit {n}: {t["topic"]}'
            dr = f'Day {t["from"]}–{t["to"]}'
            body = (f'<img class=wm src="../../superkids/assets/logo.png" alt="">'
                    f'<div class=hd><img src="../../superkids/assets/logo-icon.png" alt="Peekaboo"><div><b>PEEKABOO ENGLISH CENTER · NỘI DUNG BÀI HỌC</b><h1>{E(name)}</h1></div><span class=sp></span>'
                    f'<button onclick="ps()">In script</button><button onclick="print()">In / Tải PDF</button></div><table class=pt><thead><tr><td><div class=sp1></div></td></tr></thead><tfoot><tr><td><div class=sp2></div></td></tr></tfoot><tbody><tr><td><main>'
                    f'<div class=nav><a href="#vocab">1. Nội dung bài học</a><a href="#grammar">2. Ngữ pháp</a><a href="#presentation">3. Thuyết trình</a></div>'
                    f'<section id=vocab><h2>📚 Nội dung bài học <small>{E(dr)} · từ vựng & mẫu câu</small></h2>{vb}</section>'
                    f'<section id=grammar><h2>📘 Ngữ pháp</h2>{gb}</section>'
                    f'<section id=presentation><h2>🎤 Thuyết trình <small>bài mẫu</small></h2>{pb}</section></main></td></tr></tbody></table>'
                    f'<div class=ft>Peekaboo English Center · Hotline 0888 545 159 · {E(name)} · {E(dr)}</div>')
            doc = (f'<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
                   f'<title>{E(name)} · Nội dung bài học · Peekaboo</title><link rel="icon" href="../../superkids/assets/logo-icon.png">'
                   f'<style>{CSS}</style><script src="../../assign/print-lock.js?v=1"></script><script src="../../assign/drive-view.js?v=1"></script><script>function ps(){{var h=document.documentElement,sec=document.getElementById("presentation"),m=document.createElement("div");m.className="pm";m.appendChild(sec.cloneNode(true));document.body.appendChild(m);var k=1;for(var t=2.2;t>.74;t-=.05){{m.style.setProperty("--k",t);if(m.offsetHeight<=920){{k=t;break}}}}m.remove();h.style.setProperty("--k",k);h.classList.add("ps");addEventListener("afterprint",function(){{h.classList.remove("ps");h.style.removeProperty("--k")}},{{once:true}});print()}}</script></head><body>{body}<script src="../../assign/back.js?v=1" defer></script></body></html>')
            open(os.path.join(ROOT, 'noidung', slug, f'{n}.html'), 'w', encoding='utf-8').write(doc)
            MAP.setdefault(slug, []).append({'from': t['from'], 'to': t['to'], 'n': n, 'topic': t['topic'], 'pres': pres[:3], 'vids': vs, 'sh': has_sh})
            links += f'<a href="{slug}/{n}.html">Unit {n}: {E(t["topic"])}<small>Day {t["from"]}–{t["to"]}</small></a>'
        idx += f'<section><h2>{E(book)}</h2><div class=nav>{links}</div></section>'
        if slug == 'starters-c': idx += grf_starters()
    json.dump(MAP, open(os.path.join(ROOT, 'noidung', 'map.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    open(os.path.join(ROOT, 'noidung', 'index.html'), 'w', encoding='utf-8').write(
        f'<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nội dung bài học · Peekaboo</title>'
        f'<link rel="icon" href="../superkids/assets/logo-icon.png"><style>{CSS}.nav a small{{margin-left:6px;color:#7a819c;font-weight:600}}</style></head><body>'
        f'<img class=wm src="../superkids/assets/logo.png" alt=""><div class=hd><img src="../superkids/assets/logo-icon.png" alt=""><div><b>PEEKABOO ENGLISH CENTER</b><h1>Nội dung bài học theo lesson plan</h1></div></div>'
        f'<main>{idx}</main><div class=ft>Peekaboo English Center · Hotline 0888 545 159</div><script src="../assign/back.js?v=1" defer></script></body></html>')


if __name__ == '__main__':
    build()
    if SHADOW_TTS:  # tạo audio còn thiếu (giọng theo cấp độ), rồi sinh lại để có mốc tô chữ
        import subprocess, tempfile
        for slug, items in SHADOW_TTS.items():
            f = tempfile.NamedTemporaryFile('w', suffix='.json', delete=False); json.dump(list({x['id']: x for x in items}.values()), f); f.close()
            subprocess.run([sys.executable, os.path.join(ROOT, 'superkids/_src/tts.py'), os.path.join(ROOT, 'kids', slug, 'audio'), f.name], check=False)
        SHADOW_TTS.clear(); build()
