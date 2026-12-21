"""Build the 4 printable HTML files (exam, key, vocab, dictation) for one bank test.
usage: bank_pdf.py TEST_DIR OUT_HTML_DIR   (TEST_DIR holds test.json + img/); then run bank_pdf.js
Exam: one A4 page per part, Peekaboo yellow theme with the Peekaboo mascot."""
import json, re, html, os, sys
TD = os.path.abspath(sys.argv[1]); OUT = sys.argv[2]
T = json.load(open(TD + '/test.json')); X = T
IMG = 'file://' + TD + '/'
MAS = 'file://' + os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'cambridge', 'assets', 'mascot')) + '/'
P = {p['code']: p for p in T['parts']}
e = html.escape
NQ = {p['code']: len(p.get('items', [])) + (1 if p.get('q6') else 0) for p in T['parts']}
MASCOT = {'L': 'music', 'R1': 'glasses', 'R2': 'wink', 'R3': 'cute', 'R4': 'thinking', 'R5': 'surprised', 'R6': 'fighting', 'R7': 'idea', 'R8': 'cool'}

CSS = '''@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@600;700;800;900&display=swap');
*{box-sizing:border-box}body{margin:0;font:600 11.5pt/1.45 Nunito,sans-serif;color:#3a3245}
:root{--y:#ffd84d;--y2:#ffe58a;--y3:#fff5cc;--y4:#fffbea;--ink:#4a3200;--deep:#33479e}
img{max-width:100%;display:block}
/* one part per page */
.pg{height:266mm;display:flex;flex-direction:column;break-after:page;overflow:hidden}
.pg:last-child{break-after:auto}
.pg.flow{height:auto;overflow:visible;display:block}.pg.flow .body{display:block}
.intro{font-style:italic;font-weight:700;color:#6a5a2a;margin:0 0 6px 4px;flex:none}
.mq{break-inside:avoid;margin:7px 0}.mq .o{margin:1px 0 0 30px;text-indent:-20px;padding-left:20px}.mq .o b{display:inline-block;width:20px}
.ntg{display:grid;grid-template-columns:1fr 1fr;gap:10px 16px;flex:1;align-content:space-evenly}
.ntg>div{display:flex;flex-direction:column;gap:4px}.ntg img{max-height:200px;width:auto;max-width:100%;border:1.5px solid #ddd;border-radius:8px;align-self:center}
.t3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;font-size:9.6pt;line-height:1.4}.t3>div{border:2px solid var(--y2);border-radius:12px;padding:5px 8px}.t3 h4{margin:0 0 3px;font:800 11pt 'Baloo 2';color:var(--ink)}.t3 p{margin:0 0 3px}.t3 img{max-height:90px;width:auto;margin:0 auto 3px}
.r2q{display:grid;grid-template-columns:28px 1fr repeat(3,90px);gap:2px 6px;align-items:center;font-size:10.5pt}.r2q span.c{text-align:center}
.rdx{font-size:10.6pt;line-height:1.5}.rdx p{margin:0 0 5px}.rdx img.fr{float:right;width:34%;margin:0 0 6px 10px;border-radius:10px}
.pmx{display:grid;grid-template-columns:1fr 1fr;gap:20px;font-size:12pt}.pmx .row{display:flex;align-items:center;gap:8px;padding:9px 0;border-bottom:1px dashed #eee;margin:0}.pmx .row b{flex:1}
.r2pl{display:flex;flex-direction:column;gap:8px;flex:1;justify-content:space-evenly}.r2pp{display:flex;align-items:center;gap:12px;font-size:11.3pt;border-bottom:1px dashed #eee;padding-bottom:6px}.r2pp img{width:86px;height:96px;object-fit:cover;border-radius:10px;flex:none}.r2pp>div{flex:1}.r2pp .box{width:34px;height:34px;flex:none}
.t8{display:grid;grid-template-columns:1fr 1fr;gap:12px 16px;font-size:11.4pt;line-height:1.5;flex:1;align-content:start}.t8>div{border:2px solid var(--y2);border-radius:12px;padding:5px 10px}.t8 h4{margin:0 0 2px;font:800 11.5pt 'Baloo 2';color:var(--ink)}.t8 p{margin:0}
.sbk{margin-top:8px;background:var(--y4);border:2px solid var(--y2);border-radius:12px;padding:6px 12px;font-size:10.6pt}.sbk p{margin:2px 0}.sbk b{display:inline-block;width:22px;color:var(--ink)}
.wp{background:var(--y4);border:2px solid var(--y2);border-radius:12px;padding:6px 12px;font-size:11pt}.wp p{margin:0 0 4px}
.hdr{display:flex;align-items:center;gap:10px;background:var(--y);border-radius:18px;padding:5px 14px 5px 8px;margin-bottom:6px;flex:none}
.hdr img.m{height:52px;width:auto}
.hdr .t{flex:1}.hdr .t small{display:block;font:800 9pt Nunito;color:#7a5a00;letter-spacing:1px}
.hdr .t b{font:800 19pt/1 "Baloo 2";color:var(--ink)}
.hdr .chip{background:#fff;border-radius:999px;padding:3px 12px;font:800 10pt Nunito;color:var(--ink);white-space:nowrap}
.who{display:flex;gap:16px;font-size:10pt;margin:0 0 6px 4px;flex:none}
.rub{background:var(--y4);border:2px dashed var(--y2);border-radius:14px;padding:5px 12px;font-weight:800;margin:0 0 8px;flex:none}
.body{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px}
.grow{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}
.grow img{max-height:100%;width:auto;object-fit:contain}
.frame{border:2.5px solid var(--y2);border-radius:14px;overflow:hidden;background:#fff}
.dots{display:inline-block;border-bottom:1.6px dotted #555;min-width:120px;height:1.1em;vertical-align:baseline}
.dots.s{min-width:84px}.dots.l{min-width:190px}.dots.w{min-width:560px}
.abc .ab{margin:0}.abc .row{display:flex;gap:6px}.aos{display:flex;flex-wrap:wrap;gap:2px 18px;margin:0 0 0 64px}.ao{min-width:30%}
.ex{color:var(--deep);font-family:"Baloo 2";font-weight:800;border-bottom:1.6px dotted #555;padding:0 10px}
.n{display:inline-grid;place-items:center;min-width:22px;height:22px;border-radius:50%;background:var(--y);color:var(--ink);font:900 10pt Nunito;margin-right:5px;vertical-align:1px;padding:0 4px}
.n.e{background:#e6e0cf;color:#777}
.box{display:inline-block;width:24px;height:24px;border:2px solid #555;border-radius:5px;vertical-align:middle;text-align:center;font:800 12pt/20px "Baloo 2";color:var(--deep)}
.row{margin:5px 0}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:center}
.l1{position:relative;height:100%;aspect-ratio:var(--ar)}
.l1 img{width:100%;height:100%}
.l1 .nm{position:absolute;transform:translate(-50%,-50%);font:800 12.5pt "Baloo 2";color:var(--ink);background:var(--y3);border:2px solid var(--y);border-radius:999px;padding:0 8px;white-space:nowrap}
.l1 svg{position:absolute;inset:0;width:100%;height:100%}
.form .row{display:flex;align-items:baseline;gap:6px;margin:0;padding:12px 0;border-bottom:1px dashed #eee}
.form .lab{flex:1}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.ofig{text-align:center;font:800 11pt "Baloo 2"}.ofig img{border-radius:8px;width:100%}
.ppl{display:grid;grid-template-columns:1fr 1fr;gap:10px 28px}
.ppl div{display:flex;align-items:center;gap:12px;background:var(--y4);border-radius:12px;padding:6px 10px}
.ppl img{width:150px;height:96px;object-fit:cover;border-radius:8px}.ppl b{flex:1;font-size:16pt;font-family:'Baloo 2'}.ppl .box{width:36px;height:36px;font-size:18pt;line-height:32px}
.l4{display:grid;grid-template-columns:1fr 1fr;gap:10px 16px;flex:1;min-height:0;align-content:space-evenly}
.l4>div{display:flex;flex-direction:column;background:var(--y4);border-radius:12px;padding:8px 10px}
.l4 .q{font-weight:800;font-size:10.5pt;min-height:2.7em}
.l4 .im img{width:100%;height:auto;border-radius:6px}
.l4 .abc{display:flex;justify-content:space-around;font:800 12pt "Baloo 2";margin-top:3px}
.wb{display:flex;flex-wrap:wrap;gap:5px 16px;justify-content:center;background:var(--y3);border:2px solid var(--y2);border-radius:14px;padding:6px 10px;font-weight:800;color:var(--ink)}
.wb .u{text-decoration:line-through;opacity:.5}
.defs .row{display:flex;gap:6px;align-items:flex-end;margin:0;padding:8px 0;border-bottom:1px dashed #eee}.defs .row .t{flex:1}.defs .row .n{align-self:flex-start;margin-top:2px}
.opts{background:var(--y4);border:2px solid var(--y2);border-radius:12px;padding:6px 10px}.opts div{margin:3px 0}.opts b{display:inline-block;width:20px;color:var(--ink)}
.dlg .row{display:grid;grid-template-columns:28px 84px 1fr;gap:4px;margin:3px 0}
.psg{line-height:2.05}.psg p{margin:0 0 3px}
.ctab{display:grid;grid-template-columns:70px repeat(3,1fr);gap:1px 10px;font-size:10.5pt;background:var(--y4);border-radius:12px;padding:6px 12px}
.ctab b{color:var(--ink)}
.lines{display:flex;flex-direction:column;justify-content:space-around;flex:1}.lines div{border-bottom:1.6px dotted #777;height:30px}
.p7{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.p7 img{border-radius:10px;width:100%}
.title{text-align:center;font:800 14pt "Baloo 2";color:var(--ink)}
.small{font-size:10.8pt;line-height:1.5}.small p{margin:0 0 4px}
/* two parts on one sheet (KET R4+R5, R6+R7) */
.pg.dual{gap:5mm}.hp{flex:1 1 0;min-height:0;display:flex;flex-direction:column;overflow:hidden}
.hp .hdr img.m{height:40px}.hp .hdr .t b{font-size:16pt}.hp .rub{padding:3px 10px;margin:0 0 5px}
.hp .psg{font-size:10pt!important;line-height:1.62!important}.hp .psg p{margin:0 0 2px}.hp .ctab{font-size:9.6pt;padding:3px 10px;gap:0 10px}.hp .title{font-size:12.5pt}
.pg.dual.r45 .hp:first-child{flex:0 0 auto}.pg.dual.r45 .hp:first-child .body{flex:none}
.hp .lines div{height:24px}.hp .p7 img{max-height:44mm;width:auto;margin:0 auto}.hp .wp{font-size:10.4pt;padding:4px 10px}.hp .wp p{margin:0 0 2px}.hp .wp ul{margin:2px 0}
/* cover page */
.cov{height:266mm;break-after:page;display:flex;flex-direction:column;gap:5mm;position:relative}
.cov .band{display:flex;align-items:center;gap:14px;background:var(--y);border-radius:22px;padding:10px 18px}
.cov .band img{height:74px}.cov .band b{font:800 22pt/1 "Baloo 2";color:var(--ink);display:block}.cov .band small{font:800 10pt Nunito;color:#7a5a00;letter-spacing:2px}
.cov .cand{display:grid;grid-template-columns:2.2fr 1fr 1fr;gap:10px}.cov .cand div{border:2.5px solid var(--y2);border-radius:14px;padding:6px 12px;font:800 9.5pt Nunito;color:#7a5a00;height:58px}
.cov .hero{display:flex;align-items:flex-end;justify-content:space-between;border-bottom:4px solid var(--y);padding:4mm 0 3mm}
.cov .lvl{font:800 15pt "Baloo 2";color:#7a5a00}.cov h1{font:800 50pt/1 "Baloo 2";color:var(--ink);margin:2mm 0 0}
.cov .mt{background:var(--ink);color:var(--y);border-radius:16px;padding:6px 18px;font:800 22pt/1.1 "Baloo 2";text-align:center}.cov .mt small{display:block;font:800 9pt Nunito;letter-spacing:2px;color:#fff5cc}
.cov .facts{display:flex;gap:10px}.cov .facts div{flex:1;background:var(--y4);border:2px solid var(--y2);border-radius:14px;padding:8px 12px;font:800 11pt Nunito;color:var(--ink)}.cov .facts span{display:block;font:700 9pt Nunito;color:#998;letter-spacing:1px}
.cov .box{border:2px dashed var(--y2);border-radius:16px;padding:8px 16px;font-size:10.8pt;width:auto;height:auto;display:block;text-align:left;font-family:Nunito;color:inherit}.cov .box h3{font:800 11.5pt Nunito;color:var(--ink);margin:0 0 3px;letter-spacing:1px}.cov .box p{margin:2px 0}
.cov h1{font-size:40pt}.cov .score{width:100%;border-collapse:separate;border-spacing:0 6px;font-family:Nunito}.cov .score th{font:800 9pt Nunito;color:#998;letter-spacing:1px;text-align:left;padding:0 14px}.cov .score th:last-child{text-align:center}.cov .score td{background:var(--y4);border:2px solid var(--y2);border-width:2px 0;padding:8px 14px;font-size:13pt;color:var(--ink)}.cov .score td:first-child{border-left-width:2px;border-radius:14px 0 0 14px}.cov .score td:last-child{border-right-width:2px;border-radius:0 14px 14px 0}.cov .score td small{display:block;font:700 9.5pt Nunito;color:#998}.cov .score .sc{width:52mm;text-align:center;font:800 18pt "Baloo 2";white-space:nowrap}.cov .score .sc span{display:inline-block;width:22mm;border-bottom:2.5px solid var(--ink);margin-right:6px;height:1em}.cov .score .tot td{background:var(--y);border-color:var(--y)}
.cov .mas{position:absolute;right:4mm;bottom:2mm;height:62mm;opacity:.95}
/* key / vocab / dictation */
.top{display:flex;align-items:center;gap:12px;background:var(--y);border-radius:18px;padding:6px 16px 6px 8px;margin-bottom:8px}
.top img{height:58px}.top h1{font:800 20pt/1 "Baloo 2";color:var(--ink);margin:0}.top .s{font-weight:800;color:#7a5a00}
.top .nm{margin-left:auto;font-size:10pt;line-height:1.9;background:#fff;border-radius:12px;padding:2px 12px}
.sec{font:800 13pt "Baloo 2";color:var(--ink);background:var(--y2);border-radius:999px;padding:2px 16px;display:inline-block;margin:8px 0 2px}
.part{border:2px solid var(--y2);border-radius:16px;padding:8px 12px;margin:8px 0}
.part.free{break-inside:auto}
.ph{display:flex;align-items:center;gap:8px;margin-bottom:3px}
.ph b.pn{font:800 13pt "Baloo 2";color:var(--ink)}.ph span.q{font-size:9.5pt;color:#998}
table{width:100%;border-collapse:collapse;font-size:10.5pt;margin:4px 0}
th{background:var(--y);color:var(--ink);font:800 10.5pt Nunito;padding:4px 6px;text-align:left}
td{border-bottom:1px solid #f1e3b4;padding:4px 6px;vertical-align:top}
tr{break-inside:avoid}
td.c{text-align:center;font-weight:900;color:var(--ink);width:36px}td.k{font-weight:900;color:#1f9a55;width:160px}
.fml{background:#fff1a8;color:#7a5a00;border-radius:6px;padding:0 4px;font-weight:900;font-size:9.5pt}
.scr{font-size:10pt;line-height:1.4;columns:2;column-gap:18px}.scr p{margin:0 0 2px;break-inside:avoid}.scr .nar{color:#998;font-style:italic}
mark{background:#ffe58a;padding:0 1px}mark sup{color:#b07a00;font-weight:900;font-size:7pt}
.note{font-size:10pt;color:#776}
/* compact: vocab = 1 sheet (2 sides), dictation = 2 sheets (4 sides) */
.voc table{font-size:9.6pt;margin:2px 0}.voc th{font-size:9.6pt;padding:3px 5px}.voc td{padding:2.5px 5px;line-height:1.3}
.voc td.w b{font-size:10.5pt;color:#4a3200}
.dct .part{padding:5px 10px;margin:5px 0}.dct .ph{margin-bottom:1px}
.dct .psg{font-size:9.8pt;line-height:1.95;columns:2;column-gap:16px;column-rule:1px dashed #ecd9a0}.dct .psg p{margin:0 0 1px;break-inside:avoid}
.dct .dots.s{min-width:62px}
.dct .ans{font-size:9.6pt;line-height:1.5}.dct .ans p{margin:0 0 2px}
'''


def doc(body):
    return '<!DOCTYPE html><html><head><meta charset="utf-8"><style>' + CSS + '</style></head><body>' + body + '</body></html>'


def top(sub, mascot='stars'):
    return (f'<div class="top"><img src="{MAS}{mascot}.png"><div><h1>{e(T["title"])}</h1><div class="s">{sub}</div></div>'
            '<div class="nm">Name: ......................................<br>Class: .............. Score: ...... / ......</div></div>')


def dots(c='dots'): return f'<span class="{c}"></span>'


HALF = [False]


def page(p, body, who=False, flow=False):
    m = MASCOT.get(p['code'], MASCOT.get(p['code'][0], 'stars'))
    nq = NQ[p['code']]
    chip = (f'{nq} questions · ' if nq else '') + f'⏱ {p["time"]} min'
    w = ('<div class="who"><span>Name: ......................................................</span>'
         '<span>Class: ..................</span><span>Score: ........ / ........</span></div>') if who else ''
    intro = f'<div class="intro">{e(p["intro"])}</div>' if p.get('intro') else ''
    tag = 'div class="hp"' if HALF[0] else f'section class="pg{" flow" if flow else ""}"'
    end = 'div' if HALF[0] else 'section'
    return (f'<{tag}><div class="hdr"><img class="m" src="{MAS}{m}.png"><div class="t"><small>{e(T["title"].upper())} · {p["paper"].upper()}</small>'
            f'<b>{p["name"]}</b></div><span class="chip">{chip}</span></div>{w}<div class="rub">{e(p["rubric"])}</div>{intro}<div class="body">{body}</div></{end}>')


def gaps(t, ex):
    t = e(t).replace('{{0}}', f'<span class="ex">{ex}</span>')
    t = re.sub(r'\{\{(\d+)\}\}', lambda m: f'<b>({m.group(1)})</b> {dots()}', t)
    return ''.join(f'<p>{x}</p>' for x in t.split('\n'))


LEVEL = {'KET': 'A2 Key for Schools', 'PET': 'B1 Preliminary for Schools', 'Starters': 'Pre A1 Starters', 'Movers': 'A1 Movers', 'Flyers': 'A2 Flyers'}
PAPER_INFO = {  # (time, instructions, information)
    'KET': {'Listening': ('approximately 35 minutes (including 6 minutes\u2019 transfer time)',
                          ['Do not open this question paper until you are told to do so.', '<b>Write your name and class on this question paper.</b>', 'Listen to the instructions for each part of the paper carefully.', 'Answer all the questions.', 'While you are listening, write your answers on the question paper.', 'You will have 6 minutes at the end of the test to copy your answers onto the answer sheet. Use a pencil.'],
                          ['You will hear each piece <b>twice</b>.', 'There are 5 parts to the test.']),
            'Reading & Writing': ('1 hour',
                          ['Do not open this question paper until you are told to do so.', '<b>Write your name and class on this question paper.</b>', 'Read the instructions for each part of the paper carefully.', 'Answer all the questions.', 'Write your answers on the answer sheet. Use a pencil.', 'You <b>must</b> complete the answer sheet within the time limit.'],
                          ['There are 7 parts to the test.', 'Parts 6 and 7: write your answers in pen or pencil.'])},
}
PAPER_INFO['PET'] = {'Listening': ('approximately 30 minutes (plus 6 minutes\u2019 transfer time)',), 'Reading': ('45 minutes',), 'Writing': ('45 minutes',)}
YLE_TIME = {'Starters': {'Listening': 'about 20 minutes', 'Reading & Writing': '20 minutes'},
            'Movers': {'Listening': 'about 25 minutes', 'Reading & Writing': '30 minutes'},
            'Flyers': {'Listening': 'about 25 minutes', 'Reading & Writing': '40 minutes'}}


def cover():
    lv = T['title'].split(' ·')[0].strip()
    mt = re.search(r'(\d+)\s*$', T['title']); mt = mt.group(1) if mt else ''
    papers = []
    for p in T['parts']:
        if p['paper'] not in papers: papers.append(p['paper'])
    rows, tot = [], 0
    for paper in papers:
        ps = [p for p in T['parts'] if p['paper'] == paper]
        nq = sum(NQ[p['code']] or (1 if p['type'] == 'write' else 0) for p in ps); tot += nq
        tm = f'{sum(int(p["time"]) for p in ps)} minutes' if T.get('mini') else PAPER_INFO[lv][paper][0] if lv in PAPER_INFO else YLE_TIME.get(lv, {}).get(paper, f'{sum(int(p["time"]) for p in ps)} minutes')
        rows.append(('Reading and Writing' if paper == 'Reading & Writing' else paper, tm, len(ps), nq))
    ins = ['Do not open this question paper until you are told to do so.', '<b>Write your name and class on this question paper.</b>',
           'Read or listen to the instructions for each part carefully.', 'Answer all the questions.',
           'Listening: you will hear each piece <b>twice</b>.']
    if lv == 'PET': ins.append('Write your answers on the answer sheet. Writing: write in pen or pencil, about 100 words for each answer.')
    elif lv in PAPER_INFO: ins.append('Write your answers on the answer sheet. Parts 6 and 7: write in pen or pencil.')
    else: ins.append('You will need a pen or pencil and some coloured pencils.')
    li = lambda xs: ''.join(f'<p>\u2022 {x}</p>' for x in xs)
    tr = ''.join(f'<tr><td><b>{n}</b><small>{t} \u00b7 {k} parts</small></td><td class="sc"><span></span>/ {q}</td></tr>' for n, t, k, q in rows)
    return (f'<section class="cov"><div class="band"><img src="{MAS}cheer.png"><div><small>PEEKABOO ENGLISH CENTER</small><b>Cambridge English Mock Tests</b></div></div>'
            '<div class="cand"><div>Candidate name</div><div>Class</div><div>Date</div></div>'
            f'<div class="hero"><div><div class="lvl">Cambridge English</div><h1>{LEVEL.get(lv, lv)}</h1></div><div class="mt"><small>{e(T.get("mini", {}).get("label", "MOCK TEST"))}</small>{e(T.get("mini", {}).get("no", mt))}</div></div>'
            f'<table class="score"><tr><th>PAPER</th><th>SCORE</th></tr>{tr}<tr class="tot"><td><b>TOTAL</b><small>{tot} questions</small></td><td class="sc"><span></span>/ {tot}</td></tr></table>'
            f'<div class="box" style="margin-right:58mm"><h3>INSTRUCTIONS TO CANDIDATES</h3>{li(ins)}<p style="margin-top:6px;color:#998">Good luck!</p></div>'
            f'<img class="mas" src="{MAS}glasses.png"></section>')


DUAL = {'KET': [('R4', 'R5'), ('R6', 'R7')]}


def exam():
    b = []
    lv = T['title'].split(' ·')[0].strip()
    pairs = {a: c for a, c in DUAL.get(lv, [])}; seconds = set(pairs.values())
    seen = set(); b.append(cover())
    for p in T['parts']:
        if p['code'] in seen: continue
        if p['code'] in pairs and pairs[p['code']] in P:
            q = P[pairs[p['code']]]
            HALF[0] = True
            try: b.append(f'<section class="pg dual{" r45" if p["code"] == "R4" else ""}">' + EX[p['type']](p) + EX[q['type']](q) + '</section>')
            finally: HALF[0] = False
            seen.add(q['code']); continue
        b.append(EX[p['type']](p))
    return doc(''.join(b))


def x_lines(p):
    from PIL import Image
    w, h = Image.open(TD + '/' + p['img']).size
    s = ''.join(f'<span class="nm" style="left:{n["p"][0]}%;top:{n["p"][1]}%">{n["t"]}</span>' for n in p['names'])
    pos = {m['id']: m['p'] for m in p['people']}
    a = [n['p'] for n in p['names'] if n['t'] == p['example']['name']][0]; c = pos[p['example']['person']]
    svg = (f'<svg viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="{a[0]}" y1="{a[1] + 1.5}" x2="{c[0]}" y2="{c[1]}" '
           'stroke="#444" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>')
    return (page(p, f'<div class="grow"><div class="l1" style="--ar:{w}/{h}"><img src="{IMG}{p["img"]}">{svg}{s}</div></div>', who=True))


def x_form(p):
    rows = ''.join(f'<div class="row"><span class="n e">0</span><span class="lab">{e(x["label"])}</span><span class="ex">{x["answer"]}</span></div>' for x in p.get('examples') or ([p['example']] if p.get('example') else []))
    rows += ''.join(f'<div class="row"><span class="n">{q["no"]}</span><span class="lab">{e(q["label"])}</span>{e(q["before"])} {dots()} {e(q["after"])}</div>' for q in p['items'])
    if not p.get('img'):
        return page(p, f'<div class="title" style="font-size:17pt">{e(p.get("heading", ""))}</div><div class="form" style="font-size:14pt;padding:10px 30px;border:2.5px solid var(--y2);border-radius:16px;background:var(--y4)">{rows}</div>')
    return (page(p, f'<div class="grow" style="flex:0 0 40%"><img class="frame" src="{IMG}{p["img"]}"></div>'
                     f'<div class="title" style="text-decoration:underline">{e(p.get("heading", ""))}</div><div class="form" style="font-size:14pt;padding:0 30px;flex:1;display:flex;flex-direction:column;justify-content:space-evenly">{rows}</div>'))


def x_match(p):
    og = ''.join(f'<div class="ofig"><img src="{IMG}{o["img"]}">{o["L"]}</div>' for o in p['options'])
    pp = ''.join(f'<div><img src="{IMG}{x["img"]}"><b>{x["name"]}</b><span class="box">{p["example"]["answer"] if x["name"] == p["example"]["name"] else ""}</span></div>' for x in p['people'])
    return (page(p, f'<div class="g4" style="gap:12px">{og}</div><div class="ppl" style="flex:1;align-content:space-evenly">{pp}</div>'))


def x_pics(p):
    qs = ([dict(p['example'], no=0)] if p.get('example') else []) + p['items']
    if not p.get('example') and len(qs) == 5:  # KET: one picture strip (A B C) per question, full width
        rows = ''.join(f'<div style="flex:1;min-height:0;display:flex;flex-direction:column"><div style="font-weight:800;font-size:11.5pt"><span class="n">{q["no"]}</span>{e(q["q"])}</div>'
                       f'<div style="flex:1;min-height:0;display:flex;justify-content:center;padding:3px 0"><img src="{IMG}{q["img"]}" style="height:126px;width:auto;max-width:100%;object-fit:contain"></div>'
                       '<div style="display:flex;justify-content:center;gap:120px;font:800 10pt Nunito">' + ''.join(f'<span>{L} <span class="box" style="width:18px;height:18px"></span></span>' for L in 'ABC') + '</div></div>' for q in qs)
        return page(p, f'<div style="flex:1;display:flex;flex-direction:column;gap:6px">{rows}</div>')
    if not p.get('example') and len(qs) == 7:  # PET: 4 + 3 strips over two pages
        def strips(qq): return ''.join(f'<div style="flex:1;min-height:0;display:flex;flex-direction:column"><div style="font-weight:800;font-size:11.5pt"><span class="n">{q["no"]}</span>{e(q["q"])}</div>'
                       f'<div style="flex:1;min-height:0;display:flex;justify-content:center;padding:3px 0"><img src="{IMG}{q["img"]}" style="height:150px;width:auto;max-width:100%;object-fit:contain"></div>'
                       '<div style="display:flex;justify-content:center;gap:130px;font:800 10pt Nunito">' + ''.join(f'<span>{L} <span class="box" style="width:18px;height:18px"></span></span>' for L in 'ABC') + '</div></div>' for q in qq)
        return (page(p, f'<div style="flex:1;display:flex;flex-direction:column;gap:6px">{strips(qs[:4])}</div>')
                + page(p, f'<div style="flex:0 0 75%;display:flex;flex-direction:column;gap:6px">{strips(qs[4:])}</div>'))
    cells = ''.join(f'<div><div class="q"><span class="n{" e" if q["no"] == 0 else ""}">{q["no"]}</span>{e(q["q"])}</div><div class="im"><img src="{IMG}{q["img"]}"></div><div class="abc">'
                    + ''.join(f'<span>{L} <span class="box">{"✓" if q["no"] == 0 and L == q["answer"] else ""}</span></span>' for L in "ABC") + '</div></div>' for q in qs)
    return (page(p, f'<div class="l4">{cells}</div>'))


def x_colour(p):
    return page(p, f'<div class="grow"><img class="frame" src="{IMG}{p["img"]}"></div>')


def x_defs(p):
    wb = ''.join(f'<span class="{"u" if w == p["example"]["answer"] else ""}">{w}</span>' for w in p['words'])
    rows = f'<div class="row"><span class="n e">0</span><span class="t">{e(p["example"]["text"])}</span> <span class="ex">{p["example"]["answer"]}</span></div>'
    rows += ''.join(f'<div class="row"><span class="n">{q["no"]}</span><span class="t">{e(q["text"])}</span> {dots("dots l")}</div>' for q in p['items'])
    return (page(p, f'<div class="wb" style="font-size:12.5pt">{wb}</div><div class="defs" style="font-size:13.5pt;flex:1;display:flex;flex-direction:column;justify-content:space-evenly">{rows}</div>'))


def x_dialogue(p):
    ops = ''.join(f'<div><b>{L}</b>{e(t)}{" <i>(Example)</i>" if L == p["example"]["answer"] else ""}</div>' for L, t in p['options'])
    dl = (f'<div class="row"><span class="n e">0</span><b>{p["A"]}:</b><span>{e(p["example"]["q"])}</span></div>'
          f'<div class="row"><span></span><b>{p["B"]}:</b><span><span class="ex">{p["example"]["answer"]}</span></span></div>')
    dl += ''.join(f'<div class="row" style="margin-top:6px"><span class="n">{q["no"]}</span><b>{q.get("qby", p["A"])}:</b><span>{e(q["q"])}</span></div>'
                  f'<div class="row"><span></span><b>{q.get("aby", p["B"])}:</b><span>{dots()}</span></div>'
                  + (f'<div class="row"><span></span><b>{q.get("qby", p["A"])}:</b><span>{e(q["after"])}</span></div>' if q.get("after") else '')
                  for q in p['items'])
    return (page(p, f'<div class="g2"><img class="frame" src="{IMG}{p["img"]}"><div class="opts">{ops}</div></div><div class="dlg" style="font-size:13.5pt;padding:0 20px;flex:1;display:flex;flex-direction:column;justify-content:space-evenly">{dl}</div>'))


def x_story(p):
    if p.get('boxImgs'):
        wb = ''.join(f'<span class="{"u" if w == p["exWord"] else ""}" style="display:inline-flex;flex-direction:column;align-items:center;font-size:10pt"><img src="{IMG}{i}" style="height:58px;width:auto">{w}</span>' for w, i in zip(p['box'], p['boxImgs']))
    else:
        wb = ''.join(f'<span class="{"u" if w == p["exWord"] else ""}">{w}</span>' for w in p['box'])
    q6 = p.get('q6')
    q6h = (f'<div><b>(6) {e(q6["q"])}</b>' + ''.join(f'<div style="display:flex;justify-content:space-between;max-width:440px;margin:3px 0 3px 20px">{e(o)} <span class="box"></span></div>' for o in q6['opts']) + '</div>') if q6 else ''
    if not q6:
        return (page(p, f'<div class="title" style="text-decoration:underline">{e(p.get("heading", ""))}</div><div class="grow" style="flex:0 1 30%;min-height:110px"><img class="frame" src="{IMG}{p["img"]}"></div>'
                         f'<div class="psg" style="font-size:12.5pt;line-height:2.1">{gaps(p["text"], p["example"]["answer"])}</div><div class="wb" style="margin-top:auto">{wb}</div>'))
    return (page(p, f'<div class="grow" style="flex:0 1 24%;min-height:90px"><img class="frame" src="{IMG}{p["img"]}"></div><div class="wb">{wb}</div>'
                     f'<div class="psg" style="font-size:11pt;line-height:1.95">{gaps(p["text"], p["example"]["answer"])}</div>{q6h}'))


def x_cloze(p):
    if p.get('bank'):  # PET R4: gapped text + sentences A–H
        bk = ''.join(f'<p><b>{L}</b>{e(t)}</p>' for L, t in p['bank'])
        return page(p, f'<div class="title">{e(p.get("heading", ""))}</div><div class="psg" style="font-size:10.6pt;line-height:1.75">{gaps(p["text"], "")}</div><div class="sbk">{bk}</div>')
    if not p['items'][0].get('opts'):
        if not p.get('img'): return page(p, f'<div class="title">{e(p.get("heading", ""))}</div><div class="psg" style="font-size:12.5pt;line-height:2.2;border:2.5px solid var(--y2);border-radius:14px;padding:8px 16px">{gaps(p["text"], p.get("example", {}).get("answer", ""))}</div>')
        return x_diary(p)
    if not p.get('img'):
        no = len(p['items'][0]['opts'])
        tab = (f'<div class="ctab" style="grid-template-columns:70px repeat({no},1fr)">' + (('<b>Example</b>' + ''.join(f'<span>{L} {o}</span>' for L, o in zip('ABCD', p['example']['opts']))) if p.get('example', {}).get('opts') else '')
               + ''.join(f'<b>{q["no"]}</b>' + ''.join(f'<span>{L} {o}</span>' for L, o in zip('ABCD', q['opts'])) for q in p['items']) + '</div>')
        return page(p, f'<div class="title">{e(p.get("heading", ""))}</div><div class="psg" style="font-size:11.5pt;line-height:2.1">{gaps(p["text"], p.get("example", {}).get("answer", ""))}</div>{tab}')
    tab = ('<div class="ctab"><b>Example</b>' + ''.join(f'<span>{o}</span>' for o in p['example']['opts'])
           + ''.join(f'<b>{q["no"]}</b>' + ''.join(f'<span>{o}</span>' for o in q['opts']) for q in p['items']) + '</div>')
    return (page(p, f'<div class="title" style="text-decoration:underline">{p.get("heading","")}</div><div class="grow" style="flex:0 1 22%;min-height:90px"><img class="frame" src="{IMG}{p["img"]}"></div>'
                     f'<div class="psg" style="font-size:11.3pt">{gaps(p["text"], p["example"]["answer"])}</div>{tab}'))


def x_sentences(p):
    st = ''.join(f'<p>{e(x)}</p>' for x in p['story'].split('\n'))
    fs5 = max(9.0, min(10.8, 10.8 * 1250 / max(1, len(p['story']))))  # long stories get smaller text so the page never overflows
    ex = ''.join(f'<div class="row"><span class="n e">0</span>{e(x["before"])} <span class="ex">{x["answer"]}</span> {e(x["after"])}</div>' for x in p['examples'])
    qs = ''.join(f'<div class="row"><span class="n">{q["no"]}</span>{e(q["before"])} {dots("dots l")} {e(q["after"])}</div>' for q in p['items'])
    return (page(p, f'<div class="small" style="font-size:{fs5:.1f}pt;line-height:{1.5 if fs5>=10.8 else 1.4}"><div style="float:left;width:36%;margin:0 12px 4px 0"><div class="title" style="text-decoration:underline">{p["heading"]}</div>'
                     f'<img class="frame" src="{IMG}{p["img"]}" style="width:100%"></div>{st}</div><div style="clear:both;font-size:{min(10.8, fs5 + 0.6):.1f}pt"><b>Examples</b>{ex}<b>Questions</b>{qs}</div>'))


def x_diary(p):
    return (page(p, f'<div class="grow" style="flex:0 1 38%;min-height:120px"><img class="frame" src="{IMG}{p["img"]}"></div>'
                     f'<div class="psg" style="font-size:13pt;line-height:2.3;border:2.5px solid var(--y2);border-radius:14px;padding:8px 16px;background:repeating-linear-gradient(#fff 0 39px,#fff5cc 39px 41px)">{gaps(p["text"], p["example"]["answer"])}</div>'))


def x_write(p):
    pics = f'<div class="p7">' + ''.join(f'<img src="{IMG}{i}">' for i in p['imgs']) + '</div>' if p.get('imgs') else ''
    pr = f'<div class="wp">{p["prompt"]}</div>' if p.get('prompt') else ''
    if p.get('min', 20) >= 80:
        return page(p, pr + f'<div class="note" style="text-align:right">Write about {p["min"]} words.</div><div class="lines" style="flex:1;display:flex;flex-direction:column;justify-content:space-between">' + '<div></div>' * p.get('lines', 14) + '</div>')
    return page(p, pr + pics + f'<div class="note" style="text-align:right">Write {p.get("min", 20)} words or more.</div><div class="lines">' + '<div></div>' * ((6 if p['imgs'] else 7) if HALF[0] and p.get('imgs') is not None else (7 if HALF[0] else (10 if p.get('min', 20) > 20 else 8))) + '</div>')


def x_mcq(p):
    L = 'ABCDEFGH'
    opts = lambda q: ''.join(f'<div class="o"><b>{L[i]}</b>{e(o)}</div>' for i, o in enumerate(q['opts']))
    if any(q.get('img') for q in p['items']):
        cells = ''.join(f'<div style="flex:1;min-height:0;display:grid;grid-template-columns:42% 1fr;gap:12px;align-items:center;border-bottom:1px dashed #eee;padding:3px 0">'
                        f'<div style="height:100%;min-height:0;display:flex;gap:4px"><span class="n">{q["no"]}</span><img src="{IMG}{q["img"]}" style="max-height:{140 if len(p['items']) <= 5 else 132}px;width:auto;max-width:88%;object-fit:contain;border-radius:6px;margin:auto"></div>'
                        f'<div style="font-size:10.6pt"><b>{e(q.get("q", ""))}</b><div class="mq" style="margin:2px 0">{opts(q)}</div></div></div>' for q in p['items'])
        return page(p, f'<div style="flex:1;display:flex;flex-direction:column">{cells}</div>')
    if p.get('texts') and len(p['texts']) > 3:
        ppl = ''.join(f'<div class="r2pp"><span class="n">{q["no"]}</span>' + (f'<img src="{IMG}{q["face"]}">' if q.get('face') else '') + f'<div>{e(q["q"])}</div><span class="box"></span></div>' for q in p['items'])
        t8 = ''.join(f'<div><h4>{t["L"]} &nbsp;{e(t["title"])}</h4>' + ''.join(f'<p>{e(x)}</p>' for x in t['text'].split('\n')) + '</div>' for t in p['texts'])
        intro = ''.join(f'<p style="margin:0 0 2px">{e(x)}</p>' for x in p.get('lead', '').split('\n') if x)
        return (page(p, f'<div style="font-size:11pt;margin-bottom:6px">{intro}</div><div class="r2pl">{ppl}</div>')
                + f'<section class="pg"><div class="title">{e(p.get("heading", ""))}</div><div class="t8">{t8}</div></section>')
    if p.get('texts'):
        t3 = ''.join(f'<div><h4>{t["L"]} &nbsp;{e(t["title"])}</h4>' + (f'<img src="{IMG}{t["img"]}">' if t.get('img') else '') + ''.join(f'<p>{e(x)}</p>' for x in t['text'].split('\n')) + '</div>' for t in p['texts'])
        hd = '<span></span><span></span>' + ''.join(f'<span class="c"><b>{t["L"]}</b> {e(t["title"])}</span>' for t in p['texts'])
        qs = ''.join(f'<span class="n">{q["no"]}</span><span>{e(q["q"])}</span>' + '<span class="c"><span class="box"></span></span>' * 3 for q in p['items'])
        hd0 = (f'<div class="title">{e(p.get("heading", ""))}</div>' if p.get('heading') else '') + (f'<img src="{IMG}{p["img"]}" style="max-height:120px;margin:0 auto 6px;border-radius:8px">' if p.get('img') else '')
        return page(p, f'{hd0}<div class="t3">{t3}</div><div class="r2q">{hd}{qs}</div>', flow=True)
    qs = ''.join(f'<div class="mq">' + (f'<div style="font-style:italic;color:#6a5a2a;margin-left:30px">{e(q["ctx"])}</div>' if q.get('ctx') else '')
                 + f'<div><span class="n">{q["no"]}</span><b>{e(q.get("q", ""))}</b></div>{opts(q)}</div>' for q in p['items'])
    if p.get('text'):
        im = f'<img class="fr frame" src="{IMG}{p["img"]}">' if p.get('img') else ''
        txt = ''.join(f'<p>{x}</p>' for x in p['text'].split('\n'))
        return page(p, f'<div class="rdx"><div class="title">{e(p.get("heading", ""))}</div>{im}{txt}</div><div style="clear:both;font-size:10.8pt">{qs}</div>', flow=True)
    return page(p, f'<div style="font-size:12pt;flex:1;display:flex;flex-direction:column;justify-content:space-evenly">{qs}</div>')


def x_pmatch(p):
    ex = p['example']
    rows = f'<div class="row"><span class="n e">0</span><b>{e(ex["name"])}</b><span class="box">{ex["answer"]}</span></div>'
    rows += ''.join(f'<div class="row"><span class="n">{q["no"]}</span><b>{e(q["name"])}</b><span class="box"></span></div>' for q in p['items'])
    ops = ''.join(f'<div><b>{L}</b>{e(t)}</div>' for L, t in p['options'])
    return page(p, f'<div class="pmx"><div><div class="title">{e(p.get("listHead", ""))}</div>{rows}</div><div><div class="title">{e(p.get("heading", ""))}</div><div class="opts" style="font-size:12pt;line-height:1.9">{ops}</div></div></div>')


def x_abc(p):
    def turn(who, txt, n=''):
        return f'<div class="row"><span class="n{" e" if n == "0" else ""}">{n}</span><b>{who}:</b><span>{txt}</span></div>' if n != '' else f'<div class="row"><span></span><b>{who}:</b><span>{txt}</span></div>'

    def opts(q, ex=False):
        return ''.join(f'<div class="ao">{L} {e(o)}' + (' <span class="ex">✓</span>' if ex and L == q['answer'] else '') + '</div>' for L, o in zip('ABC', q['opts']))
    ex = p['example']
    dl = '<div class="ab"><b>Example</b>' + turn(ex.get('qby', p['A']), e(ex['q']), '0') + turn(ex.get('aby', p['B']), '') + f'<div class="aos">{opts(ex, True)}</div></div>'
    dl += '<b>Questions</b>' + ''.join('<div class="ab">' + turn(q.get('qby', p['A']), e(q['q']), str(q['no'])) + turn(q.get('aby', p['B']), '') + f'<div class="aos">{opts(q)}</div></div>' for q in p['items'])
    return page(p, f'<div class="grow" style="flex:0 1 26%;min-height:100px"><img class="frame" src="{IMG}{p["img"]}"></div><div class="dlg abc" style="font-size:10.8pt;padding:0 16px;flex:1;display:flex;flex-direction:column;justify-content:space-evenly">{dl}</div>')


def x_lookwrite(p):
    if any(q.get('img') for q in p['items']): return x_lookpics(p)
    ex = ''.join(f'<div class="row"><span class="n e">0</span>{e(x.get("q") or x["before"])} <span class="ex">{x["answer"]}</span> {e(x.get("after", ""))}</div>' for x in p['examples'])
    heads = {'complete': 'Complete the sentences.', 'question': 'Answer the questions.', 'free': 'Now write two sentences about the picture.'}
    qs = ''; last = ''
    for q in p['items']:
        k = q.get('kind', 'complete')
        if k != last: qs += f'<b>{heads[k]}</b>'; last = k
        if k == 'complete': qs += f'<div class="row"><span class="n">{q["no"]}</span>{e(q["before"])} {dots("dots l")} {e(q.get("after", ""))}</div>'
        elif k == 'question': qs += f'<div class="row"><span class="n">{q["no"]}</span>{e(q["q"])}</div><div class="row"><span></span>{dots("dots w")}</div>'
        else: qs += f'<div class="row"><span class="n">{q["no"]}</span>{dots("dots w")}</div>'
    return page(p, f'<div class="grow" style="flex:0 1 48%;min-height:160px"><img class="frame" src="{IMG}{p["img"]}"></div>'
                   f'<div style="font-size:12pt;line-height:1.7"><b>Examples</b>{ex}{qs}</div>')


def x_lookpics(p):
    """Starters R5: several pictures, each followed by its questions"""
    blk = lambda im, inner: f'<div style="display:flex;gap:14px;align-items:center"><img class="frame" src="{IMG}{im}" style="width:46%"><div style="flex:1;font-size:12pt">{inner}</div></div>'
    ex = '<b>Examples</b>' + ''.join(f'<div class="row" style="margin:6px 0"><span class="n e">0</span><span style="flex:1">{e(x["q"])}</span></div><div class="row"><span></span>{e(x.get("pre", ""))} <span class="ex">{x["answer"]}</span></div>' for x in p['examples'])
    groups = [[p['img'], ex]]
    for k, q in enumerate(p['items']):
        if q.get('img') and q['img'] != groups[-1][0]: groups.append([q['img'], ''])
        groups[-1][1] += (('<b>Questions</b>' if k == 0 else '') + f'<div class="row" style="margin:8px 0 2px"><span class="n">{q["no"]}</span><span style="flex:1">{e(q["q"])}</span></div>'
                          f'<div class="row"><span></span>{e(q.get("pre", ""))} {dots("dots l")}</div>')
    return page(p, '<div style="flex:1;display:flex;flex-direction:column;justify-content:space-evenly">' + ''.join(blk(a, b) for a, b in groups) + '</div>')


def x_tickx(p):
    sym = {'tick': '✓', 'cross': '✗'}
    def row(q, ex):
        return (f'<div style="display:flex;align-items:center;gap:14px;flex:1;min-height:0"><span class="n{" e" if ex else ""}">{"0" if ex else q["no"]}</span>'
                f'<img src="{IMG}{q["img"]}" style="height:100%;max-height:118px;width:auto;border-radius:8px;border:1.5px solid #ddd"><span style="flex:1;font-size:13pt">{e(q["text"])}</span>'
                f'<span class="box" style="width:30px;height:30px;font-size:18pt;line-height:26px;text-align:center">{sym[q["answer"]] if ex else ""}</span></div>')
    return page(p, '<b>Examples</b>' + ''.join(row(x, 1) for x in p['examples']) + '<b>Questions</b>' + ''.join(row(q, 0) for q in p['items']))


def x_yesno(p):
    ex = ''.join(f'<div class="row"><span class="n e">0</span><span style="flex:1">{e(x["text"])}</span><span class="ex">{x["answer"]}</span></div>' for x in p['examples'])
    qs = ''.join(f'<div class="row"><span class="n">{q["no"]}</span><span style="flex:1">{e(q["text"])}</span>{dots()}</div>' for q in p['items'])
    return page(p, f'<div class="grow" style="flex:0 1 50%"><img class="frame" src="{IMG}{p["img"]}"></div><div style="font-size:13pt;line-height:2.1;padding:0 20px"><b>Examples</b>{ex}<b>Questions</b>{qs}</div>')


def x_spell(p):
    def row(q, ex):
        lt = ''.join(f'<span style="display:inline-block;width:26px;height:28px;margin:2px;border:1.5px solid #e8c24a;border-radius:7px;text-align:center;font:800 14pt/26px Nunito,sans-serif;background:#fffbea">{L}</span>' for L in q['letters'])
        w = (f'<span class="ex" style="letter-spacing:3px">{q["answer"]}</span>' if ex else ''.join(f'<span style="display:inline-block;width:{min(22, 230 // len(q["answer"][0]))}px;border-bottom:2px solid #555;margin:0 3px">&nbsp;</span>' for _ in q['answer'][0]))
        return (f'<div style="display:flex;align-items:center;gap:16px;flex:1;min-height:0"><span class="n{" e" if ex else ""}">{"0" if ex else q["no"]}</span>'
                f'<img src="{IMG}{q["img"]}" style="height:100%;max-height:120px;width:auto"><span style="flex:1;font-size:15pt;text-align:center">{w}</span><span style="width:170px">{lt}</span></div>')
    return page(p, '<b>Example</b>' + row(p['example'], 1) + '<b>Questions</b>' + ''.join(row(q, 0) for q in p['items']))


EX = {k[2:]: v for k, v in globals().items() if k.startswith('x_')}


def key():
    b = [top('Answer key · Explanations · Audio script', 'glasses')]
    rows = lambda items, kf: ''.join(f'<tr><td class="c">{q["no"]}</td><td class="k">{kf(q)}</td><td>{q.get("ex", "")}</td></tr>' for q in items)

    def tbl(p, kf, extra=''):
        items = p['items'] + ([p['q6']] if p.get('q6') else [])
        return (f'<div class="part free"><div class="ph"><b class="pn">{p["paper"]} · {p["name"]}</b><span class="q">{p.get("src", "")}</span></div>'
                f'<table><tr><th>No.</th><th>Answer</th><th>Explanation</th></tr>{rows(items, kf)}</table>' + (f'<p class="note">{extra}</p>' if extra else ''))

    def script(p):
        s = ''.join(f'<p class="{"" if sp else "nar"}">' + (f'<b>{e(sp)}:</b> ' if sp else '')
                    + re.sub(r'\[\[(\d+):([^\]]+)\]\]', r'<mark><sup>\1</sup>\2</mark>', e(t)) + '</p>' for sp, t in p['script'])
        return f'<div style="font:800 11pt \'Baloo 2\';color:#4a3200;margin-top:6px">📜 Audio script</div><div class="scr">{s}</div>'
    b.append('<span class="sec">🎧 LISTENING</span>')
    kfs = {'lines': lambda q: q['key'], 'form': lambda q: q['answer'][0], 'match': lambda q: q['name'] + ' – ' + q['answer'],
           'pics': lambda q: q['answer'] + (' – ' + e(q['opts']['ABC'.index(q['answer'])]) if q.get('opts') else ''), 'colour': lambda q: q['key'],
           'mcq': lambda q: q['answer'] + ' – ' + e(q['opts']['ABCD'.index(q['answer'])]),
           'pmatch': lambda q, p=None: q['name'] + ' – ' + q['answer']}
    LP = [p for p in T['parts'] if p['paper'] == 'Listening']; RP = [p for p in T['parts'] if p['paper'] != 'Listening']
    for p in LP:
        b.append(tbl(p, kfs[p['type']], p.get('extra', '')) + script(p) + '</div>')
    b.append('<span class="sec">📖 READING &amp; WRITING</span>')
    for p in RP:
        if p['type'] == 'write':
            crit = p.get('crit') or 'marked on content for all 3 pictures, 20+ words, grammar and vocabulary'
            b.append(f'<div class="part"><div class="ph"><b class="pn">{e(p["paper"])} · {p["name"]}</b></div><p>Model answers ({crit}):</p>'
                     + ''.join(f'<p>✨ {e(m)}</p>'.replace(chr(10), '<br>') for m in p['models']) + '<ul>' + ''.join(f'<li>{t}</li>' for t in p.get('tips', [])) + '</ul></div>')
            continue

        def kf(q, p=p):
            if p['type'] == 'story' and 'opts' in q: return q['opts'][q['answer']]
            if p['type'] == 'mcq':
                o = [t['title'] for t in p['texts']] if p.get('texts') else q['opts']
                return q['answer'] + ' – ' + e(o['ABCDEFGH'.index(q['answer'])])
            if p.get('bank'): return q['answer'] + ' – ' + e(dict(p['bank'])[q['answer']])
            if p['type'] == 'abc': return q['answer'] + ' – ' + e(q['opts']['ABC'.index(q['answer'])])
            if p['type'] == 'tickx': return {'tick': '✓', 'cross': '✗'}[q['answer']] + (' – ' + e(q['key']) if q.get('key') else '')
            if q.get('kind') == 'free': return '<i>Free answer, e.g.</i><br>' + '<br>'.join(e(m) for m in q['models'])
            a = q['answer']; return ' / '.join(a) if isinstance(a, list) else a
        b.append(tbl(p, kf, p.get('extra', '')) + '</div>')
    return doc(''.join(b))


def vocab():
    rows = ''.join(f'<tr><td class="c">{i + 1}</td><td class="w"><b>{w}</b> <i style="color:#998">({t})</i> <span style="color:#776">{ipa}</span></td>'
                   f'<td><b>{vi}</b></td><td><i>{e(ex)}</i></td><td style="color:#998">{src}</td><td style="width:80px;border-bottom:1px dotted #999"></td></tr>'
                   for i, (w, t, ipa, vi, ex, src) in enumerate(X['vocab']))
    return doc('<div class="voc">' + top(f'Key vocabulary · {len(X["vocab"])} words from Listening &amp; Reading', 'idea')
               + f'<table><tr><th>#</th><th>Word · IPA</th><th>Meaning</th><th>Example from the test</th><th>Part</th><th>Write it again</th></tr>{rows}</table>'
               '<p class="note">n = noun · v = verb · adj = adjective</p></div>')


def dictation():
    b = ['<div class="dct">' + top(f'Dictation · listen and fill in the missing words (max {T.get("dictMax", 15)} gaps per part)', 'music')]; keys = []
    for p in [p for p in T['parts'] if p['paper'] == 'Listening']:
        c = p['code']; words = list(X['dict'][c]); n = 0; out = []; k = []
        for sp, t in p['script']:
            t = re.sub(r'\[\[\d+:([^\]]+)\]\]', r'\1', t)
            if not sp:
                if not re.match(r'(Now listen|Can you see)', t): out.append(f'<p class="nar" style="color:#998;font-style:italic">{e(t)}</p>')
                continue

            def rep(m):
                nonlocal n
                w = m.group(0)
                if words and w.lower() == words[0].lower():
                    words.pop(0); n += 1; k.append(w); return f'<b>({n})</b> <span class="dots s"></span>'
                return e(w)
            out.append(f'<p><b>{e(sp)}:</b> ' + re.sub(r"[A-Za-z][A-Za-z'-]*", rep, t) + '</p>')
        assert not words, (c, words)
        keys.append((c, k))
        b.append(f'<div class="part free"><div class="ph"><b class="pn">Listening · {p["name"]}</b><span class="q">{len(k)} gaps</span></div><div class="psg">{"".join(out)}</div></div>')
    b.append('<div class="part ans" style="break-inside:avoid"><b class="pn" style="font:800 12pt \'Baloo 2\';color:#4a3200">✅ Dictation answers</b>'
             + ''.join(f'<p><b>{c}:</b> ' + ' · '.join(f'({i + 1}) {w}' for i, w in enumerate(k)) + '</p>' for c, k in keys) + '</div></div>')
    return doc(''.join(b))


os.makedirs(OUT, exist_ok=True)
for n, f in [('exam', exam), ('key', key), ('vocab', vocab), ('dictation', dictation)]:
    open(f'{OUT}/{n}.html', 'w').write(f())
print('ok')
