"""Build grf-flyers-c-handouts/ (index + one page per handout). Usage: python3 build.py"""
import html, os, random, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from data import H
OUT = os.path.dirname(HERE)
OLD = os.path.join(OUT, "..", "flyers-c-handouts")
esc = lambda s: html.escape(s, quote=False)
# same print layout as the Flyers C handouts
CSS = re.search(r"<style>(.*?)</style>", open(os.path.join(OLD, "day16-formulas-1-2-3", "index.html")).read(), re.S)[1]

def page(h):
    rng = random.Random(h["day"])
    theory = "".join(f'<h4>{esc(t)}</h4><table class="th"><tr><th style="width:50%">Pattern</th><th>Example</th></tr>'
                     + "".join(f"<tr><td>{a}</td><td>{b}</td></tr>" for a, b in rows) + "</table>" for t, rows in h["theory"])
    mcq, key = "", []
    for i, line in enumerate(h["mcq"].split("\n"), 1):
        q, *ops = line.split("|")
        assert len(ops) == 3 and len(set(ops)) == 3, line
        right = ops[0]
        # keep the correct letters evenly spread over A, B, C
        if (i - 1) % 3 == 0:
            slots = rng.sample(range(3), 3)
        pos = slots[(i - 1) % 3]
        rest = rng.sample(ops[1:], 2)
        rest.insert(pos, right)
        key.append(f"{i}{'ABC'[pos]}")
        mcq += (f'<div class="mq">{i}. {esc(q).replace("___", "____")}<div class="op">'
                + "".join(f"<span>{'ABC'[k]}. {esc(o)}</span>" for k, o in enumerate(rest)) + "</div></div>")
    title, paras = h["text"]
    comp, ck = "", ""
    lines = h["complete"].split("\n")
    assert len(lines) == 5
    for i, line in enumerate(lines, 1):
        a = re.search(r"\[(.+?)\]", line)[1]
        for w in a.split("/")[:1]:
            assert len(w.split()) <= 4, line
        comp += '<p class="cq">' + f"{i}. " + re.sub(r"\[.+?\]", f'<span class="gp" data-a="{html.escape(a)}">______________________</span>', esc(line)) + "</p>"
        ck += f'<p style="margin:2px 0">{i}. {esc(a.split("/")[0])}</p>'
    n = len(key)
    name = f'Day {h["day"]} – {h["title"]}'
    body = f'''<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(name)} · GRF Flyers C Handout · PEEKABOO</title><link rel="icon" href="../../superkids/assets/logo-icon.png">
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@700;800&display=swap" rel="stylesheet"><style>{CSS}.cq{{margin:9px 0}}
</style><script src="../../assign/print-lock.js?v=1"></script></head>
<body>
<div class="bar"><a href="../">← Tất cả handout</a><span style="flex:1"></span>
<button type="button" id="p1">🖨️ In đề (không đáp án)</button><button type="button" class="alt" id="p2">🖨️ In kèm đáp án</button><button type="button" class="alt" id="tk">👀 Hiện / ẩn đáp án</button></div>
<div class="sheet" id="sh">
<div class="hdl">PEEKABOO ENGLISH CENTER • GRF FLYERS C • DAY {h["day"]} · {esc(h["part"])}</div>
<h1>FLYERS GRAMMAR HANDOUT</h1><h2>{esc(name)}</h2>
<table class="nm"><tr><td>Name: ______________________________</td><td>Class: ____________ Score: ______ / {n + 5}</td></tr></table>
<h3>PART I – GRAMMAR THEORY</h3>{theory}
<h3>PART II – MULTIPLE CHOICE</h3><p><i>Choose the correct answer. Circle A, B or C.</i></p>{mcq}
<h3>PART III – READING</h3><p><i>Read the text. Write 1, 2, 3 or 4 words to complete the sentences.</i></p><div class="rd"><p style="text-align:center;font-weight:700">{esc(title)}</p>{"".join(f"<p>{esc(p)}</p>" for p in paras)}</div>{comp}
<div class="key"><h3 style="margin-top:0;color:#2e7d32;border-color:#a5d6a7">ANSWER KEY</h3><p><b>Part II:</b> {" · ".join(key)}</p><p><b>Part III:</b></p>{ck}</div>
<div class="ft">Compiled &amp; designed by Peekaboo English Center – 0888545159</div>
</div>
<script>
const sh=document.getElementById('sh');
document.getElementById('p1').addEventListener('click',()=>{{sh.classList.remove('show-key');setTimeout(()=>print(),50)}});
document.getElementById('p2').addEventListener('click',()=>{{sh.classList.add('show-key');setTimeout(()=>print(),50)}});
document.getElementById('tk').addEventListener('click',()=>sh.classList.toggle('show-key'));
</script>
<script src="../../flyers-c-handouts/handout.js?v=1"></script>
<script src="../../assign/back.js?v=1" defer></script></body></html>
'''
    d = os.path.join(OUT, h["slug"])
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d, "index.html"), "w").write(body)
    return name, n

rows = ""
for h in H:
    name, n = page(h)
    rows += f'<a href="{h["slug"]}/"><i>DAY {h["day"]} · {esc(h["part"])}</i><br>{esc(h["title"])}<span>{n} câu trắc nghiệm + bài đọc 5 câu</span></a>\n'
open(os.path.join(OUT, "index.html"), "w").write(f'''<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Handouts · GRF Flyers C · PEEKABOO</title><link rel="icon" href="../superkids/assets/logo-icon.png"><style>body{{margin:0;font:17px/1.5 Nunito,"Segoe UI",system-ui,sans-serif;color:#3d2f10;background:#fff8de}}
main{{max-width:760px;margin:0 auto;padding:24px 16px}}h1{{font-size:28px;margin:6px 0 2px}}p{{color:#7a6a48;margin:0 0 14px}}
a{{display:block;background:#fff;border:2px solid #f5c842;border-radius:18px;padding:14px 16px;margin:12px 0;color:#3d2f10;text-decoration:none;font-weight:800}}a span{{display:block;font-weight:400;color:#7a6a48;font-size:15px}}a i{{font-style:normal;color:#a35f00;font-size:13px}}</style></head>
<body><main><h1>Handouts – GRF Flyers C</h1><p>Làm bài trực tiếp trên web, bấm Nộp bài để chấm điểm. Mỗi handout có nút in khổ A4.</p>
{rows}</main><script src="../assign/back.js?v=1" defer></script></body></html>
''')
print("ok", len(H))
