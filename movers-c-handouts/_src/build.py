"""Update the .docx/.pdf of the Movers C handouts in data.py and build their interactive pages.

python3 build.py          docx + pdf (pdf.py) + index.html
python3 build.py --audio  also re-record the listening parts (edge-tts, ffmpeg)
"""
import asyncio, copy, glob, html, itertools, json, os, re, subprocess, sys, tempfile
import docx
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.table import Table
from docx.text.paragraph import Paragraph
from data import H
import pdf

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VOICE = {"dad": ("en-GB-RyanNeural", "Dad"), "grandpa": ("en-GB-RyanNeural", "Grandpa"), "mum": ("en-GB-SoniaNeural", "Mum"),
         "girl": ("en-GB-MaisieNeural", "Girl"), "boy": ("en-US-AnaNeural", "Boy"), "narrator": ("en-US-GuyNeural", "Narrator")}
ABC = "ABCDEFG"


def set_text(p, text):
    p.runs[0].text = text
    for r in p.runs[1:]:
        r._r.getparent().remove(r._r)


def options_line(opts):
    return "      " + "          ".join(f"{ABC[i]}. {o}" for i, o in enumerate(opts))


def gaps(text):
    return [g.split("|") for g in re.findall(r"\[([^\]]+)\]", text)]


def paper_order(n, opts):
    """Fixed, varied option order for paper: the key is not always A."""
    k = n % 3
    return opts[1:k + 1] + opts[:1] + opts[k + 1:]


def part_lines(p):
    """[(style, text)] for paper, and the key text."""
    out, key = [("title", p["title"])], []
    if p["kind"] == "cloze":
        n = 0
        def num(m):
            nonlocal n
            n += 1
            return f"({n}) ________"
        out += [("body", t) for t in re.sub(r"\[[^\]]+\]", num, p["text"]).split("\n")]
        for i, g in enumerate(gaps(p["text"]), 1):
            out.append(("opt", f"      {i}.  " + "          ".join(paper_order(i, g))))
            key.append(f"{i}. {g[0]}")
    elif p["kind"] == "abc":
        for i, (q, opts, a, _) in enumerate(p["items"], 1):
            lines = q.split("\n")
            out.append(("q", f"{i}. {lines[0]}"))
            out += [("q", "    " + t) for t in lines[1:]]
            out.append(("opt", options_line([re.sub(r"^[^\w]+ ", "", o) for o in opts])))
            key.append(f"{i}. {a}")
    elif p["kind"] == "match":
        out += [("opt", f"      {ABC[i]}. {o}") for i, o in enumerate(p["options"])]
        for i, (name, a) in enumerate(p["items"], 1):
            out.append(("q", f"{i}. {name}  ______"))
            key.append(f"{i}. {name} – {a}")
    elif p["kind"] == "box":
        out.append(("title", "   ·   ".join(p["options"])))
        for i, (q, a) in enumerate(p["items"], 1):
            out.append(("q", f"{i}. {q}   ____________________"))
            key.append(f"{i}. {a}")
    else:
        out += [("body", t) for t in p["text"].split("\n")]
        for i, (q, a) in enumerate(p["items"], 1):
            out.append(("q", f"{i}. " + q.replace("____", "____________________")))
            key.append(f"{i}. {' / '.join(a)}")
    return out, "Part III: " + "   ".join(key)


def script_lines(p):
    if not p.get("script"):
        return []
    say = lambda t: [f"{VOICE[w][1]}: {s}" for w, s in t]
    if p["kind"] == "match":
        return say(p["talk"])
    return [x for i, (q, _, _, t) in enumerate(p["items"], 1) for x in [f"{i}. {q}"] + say(t)]


def edit_docx(path, h):
    d = docx.Document(path)
    before = d.element.xml
    for old, new in h["text"].items():
        for p in d.paragraphs:
            if p.text == old:
                set_text(p, new)
    P = d.paragraphs
    at = lambda s: next(i for i, p in enumerate(P) if p.text.startswith(s))
    i2, i3, ik = at("PART II –"), at("PART III"), at("ANSWER KEY")
    keys = dict((int(a), b) for a, b in re.findall(r"(\d+)\.\s*([A-C])\b", P[ik + 1].text))
    for i in range(i2 + 2, i3, 2):
        n = int(P[i].text.split(".")[0])
        if n in h["mcq"]:
            q, opts, k = h["mcq"][n]
            if q:
                set_text(P[i], f"{n}. {q}")
            set_text(P[i + 1], options_line(opts))
            keys[n] = k
    q_tpl, o_tpl, key_tpl = P[i2 + 2], P[i2 + 3], P[ik + 1]
    part = h["part"]
    set_text(P[ik + 1], "Part II: " + "   ".join(f"{n}. {keys[n]}" for n in sorted(keys)))
    if not part.get("paper"):
        edit_part3(P, part, i3, ik, q_tpl, o_tpl, key_tpl)
    if d.element.xml != before:
        d.save(path)


def edit_part3(P, part, i3, ik, q_tpl, o_tpl, key_tpl):
    set_text(P[i3], part["head"])
    set_text(P[i3 + 1], part["how"])
    for p in P[i3 + 2:ik - 1]:
        p._p.getparent().remove(p._p)
    lines, key3 = part_lines(part)
    anchor = P[i3 + 1]._p
    for style, text in lines:
        el = copy.deepcopy((o_tpl if style == "opt" else q_tpl)._p)
        anchor.addnext(el)
        anchor = el
        p = Paragraph(el, P[i3]._parent)
        set_text(p, text)
        if style == "title":
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p.runs[0].bold = True
    for p in P[ik + 2:]:
        p._p.getparent().remove(p._p)
    anchor = key_tpl._p
    for t in [key3] + (["LISTENING SCRIPT (Giáo viên đọc nếu không mở audio)"] + script_lines(part) if part.get("script") else []):
        el = copy.deepcopy(key_tpl._p)
        anchor.addnext(el)
        anchor = el
        set_text(Paragraph(el, P[ik]._parent), t)


def runs_html(p):
    return "".join(("<b>%s</b>" if r.bold else "%s") % html.escape(r.text) for r in p.runs)


def read_docx(path):
    """(theory html, [question dicts]) - the page always shows what is in the .docx."""
    d = docx.Document(path)
    th, on = "", False
    for el in d.element.body:
        if el.tag.endswith("}tbl") and on:
            rows = Table(el, d).rows
            th += '<div class="tw"><table>'
            for i, r in enumerate(rows):
                tag = "th" if i == 0 else "td"
                th += "<tr>" + "".join(f"<{tag}>" + "<br>".join(runs_html(p) for p in c.paragraphs) + f"</{tag}>" for c in r.cells) + "</tr>"
            th += "</table></div>"
        elif el.tag.endswith("}p"):
            p = Paragraph(el, d)
            if p.text.startswith("PART II –"):
                break
            if on and p.text.strip():
                th += f'<p class="tip">💡 {runs_html(p)}</p>' if p.style.name.startswith("List") else f"<h3>{html.escape(p.text)}</h3>"
            on = on or p.text.startswith("PART I –")
    T = [p.text for p in d.paragraphs]
    i2 = next(i for i, t in enumerate(T) if t.startswith("PART II –"))
    i3 = next(i for i, t in enumerate(T) if t.startswith("PART III"))
    key = dict((int(a), b) for a, b in re.findall(r"(\d+)\.\s*([A-C])\b", next(t for t in T if t.startswith("Part II:"))))
    qs = []
    for i in range(i2 + 2, i3, 2):
        n, q = T[i].split(". ", 1)
        o = [x.strip() for x in re.split(r"\s*\b[ABC]\. ", T[i + 1]) if x.strip()]
        assert len(o) == 3 and int(n) == len(qs) + 1, (path, T[i], o)
        qs.append({"q": q, "o": o, "a": ABC.index(key[int(n)])})
    return th, qs


def variants(a):
    """All answers of "(He is|He's) in the bathroom( upstairs|)"."""
    parts = [x.split("|") for x in re.split(r"[()]", a)]
    return ["".join(c) for c in itertools.product(*parts)]


def online_part(p):
    r = {k: p[k] for k in ("kind", "head", "how", "title")}
    if p["kind"] == "cloze":
        r.update(text=p["text"], n=len(gaps(p["text"])))
    elif p["kind"] == "abc":
        r["items"] = [{"q": q, "o": o, "a": ABC.index(a), "s": f"audio/q{i}.mp3" if t else ""} for i, (q, o, a, t) in enumerate(p["items"], 1)]
    elif p["kind"] == "match":
        r.update(audio="audio/full.mp3", options=p["options"], items=[{"q": n, "a": p["options"][ABC.index(a)]} for n, a in p["items"]])
    elif p["kind"] == "box":
        r.update(text=p.get("text", ""), options=p["options"], items=[{"q": q, "a": a} for q, a in p["items"]])
    elif p["kind"] == "tf":
        r.update(text=p["text"], items=[{"q": q, "a": a} for q, a in p["items"]])
    else:
        r.update(text=p["text"], ph=p.get("ph", "1, 2 or 3 words"), own=p.get("own", ""), items=[{"q": q, "a": [v for x in a for v in variants(x)]} for q, a in p["items"]])
    return r


async def record(jobs):
    import certifi
    ca = os.path.expanduser("~/.ccr/ca-bundle.crt")
    if os.path.exists(ca):
        certifi.where = lambda: ca
    import edge_tts
    sem = asyncio.Semaphore(4)
    async def one(voice, text, out):
        async with sem:
            await edge_tts.Communicate(text, voice, rate="-10%").save(out)
    await asyncio.gather(*(one(*j) for j in jobs))


def make_audio(slug, p):
    talks = [("full", p["talk"])] if p["kind"] == "match" else [
        (f"q{i}", [("narrator", f"{i}. {q}")] + t) for i, (q, _, _, t) in enumerate(p["items"], 1)]
    out = os.path.join(ROOT, slug, "audio")
    os.makedirs(out, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        jobs = [(VOICE[w][0], s, f"{tmp}/{name}-{i:02}.mp3") for name, t in talks for i, (w, s) in enumerate(t)]
        asyncio.run(record(jobs))
        for name, t in talks:
            cmd, n = ["ffmpeg", "-v", "error", "-y"], len(t)
            for i in range(n):
                cmd += ["-i", f"{tmp}/{name}-{i:02}.mp3"]
            f = "".join(f"[{i}]aresample=24000,apad=pad_dur=0.6[a{i}];" for i in range(n)) + "".join(f"[a{i}]" for i in range(n)) + f"concat=n={n}:v=0:a=1"
            subprocess.run(cmd + ["-filter_complex", f, "-ac", "1", "-b:a", "64k", f"{out}/{name}.mp3"], check=True)


CSS = """*{box-sizing:border-box}body{margin:0;font:17px/1.5 "Nunito","Segoe UI",system-ui,sans-serif;color:#3d2f10;background:linear-gradient(180deg,#ffe88c,#fff8de 30%,#fffdf6);min-height:100vh}
main{max-width:900px;margin:0 auto;padding:24px 16px 60px}h1{font-size:28px;margin:6px 0 2px}.b{color:#a35f00;font-weight:900;font-size:13px;letter-spacing:.3px}.sub{color:#7a6a48;margin:0 0 14px}
.bar{display:flex;flex-wrap:wrap;gap:10px;margin:14px 0 18px}
.btn{display:inline-block;background:#f5a300;color:#fff;font:inherit;font-weight:900;border:0;border-radius:14px;padding:10px 16px;text-decoration:none;cursor:pointer;box-shadow:0 4px 12px rgba(190,120,0,.25)}.btn.alt{background:#fff;color:#a35f00;border:2px solid #f5c842}
section{background:#fff;border:2px solid #f5c842;border-radius:18px;padding:16px;margin:0 0 18px;box-shadow:0 6px 20px rgba(190,140,0,.14)}
h2{color:#a35f00;font-size:20px;margin:0 0 4px}h3{font-size:16px;margin:16px 0 6px}.how{font-style:italic;margin:0 0 10px;color:#5d4c22}
.tw{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:16px}th{background:#f5c842;text-align:left}th,td{border:1px solid #d9b95a;padding:6px 9px;vertical-align:top}
.tip{background:#fff8de;border-radius:10px;padding:7px 10px;margin:8px 0;font-size:15.5px}
.q{border-top:1px solid #f3e3b0;padding:12px 0}.q:first-of-type{border-top:0}.qt{font-weight:800;white-space:pre-line;margin-bottom:7px}
.ops{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.ops.one{grid-template-columns:1fr}
.ops button{font:inherit;text-align:left;border:2px solid #ecd9a0;background:#fff;color:#3d2f10;border-radius:12px;padding:8px 11px;cursor:pointer}
.ops button.on{border-color:#f5a300;background:#fff3cd;font-weight:800}
.ok{border-color:#2b8a3e!important;background:#e9f7ec!important}.no{border-color:#c92a2a!important;background:#fff0f0!important}
.tt{text-align:center;font-weight:900;font-size:18px;margin:6px 0}.tx{white-space:pre-line;background:#fffdf4;border-radius:12px;padding:12px;margin-bottom:8px;line-height:1.9}
.gap{display:inline-block;min-width:86px;text-align:center;border-bottom:2px solid #f5a300;background:#fff3cd;border-radius:6px 6px 0 0;padding:0 8px;font-weight:800;line-height:1.5}
.bank{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 6px}.bank span{background:#fff3cd;border-radius:10px;padding:4px 12px;font-weight:800}
select,input{font:inherit;font-size:16px;border:2px solid #ecd9a0;border-radius:12px;padding:8px 10px;background:#fff;color:#3d2f10;width:100%;max-width:420px}
.a{color:#2b8a3e;font-weight:800;margin-top:4px}audio{width:100%;margin:2px 0 8px}
.own{border-top:1px solid #f3e3b0;padding:12px 0}.score{font-weight:900;font-size:18px;text-align:center;margin:12px 0}.foot{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
@media(max-width:560px){.ops{grid-template-columns:1fr}.cz .ops{grid-template-columns:repeat(3,1fr)}.cz .ops button{text-align:center;padding:8px 4px}}
@media print{.bar,.foot,audio{display:none}body{background:#fff}}"""

JS = r"""const D=__DATA__,P=D.part,$=s=>document.querySelector(s),E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const say=(k,n)=>`Kết quả: ${k}/${n} `+(k===n?'🌟 Hoàn hảo!':k>=n*.7?'👍 Tốt lắm!':'💪 Xem lại phần lý thuyết nhé!');
function mcq(){let done=0,ok=0;const n=D.qs.length;$('#s2').textContent='';
 $('#mcq').innerHTML=D.qs.map((x,i)=>`<div class="q"><div class="qt">${i+1}. ${E(x.q)}</div><div class="ops">${x.o.map((o,k)=>`<button data-k="${k}">${'ABC'[k]}. ${E(o)}</button>`).join('')}</div></div>`).join('');
 document.querySelectorAll('#mcq .q').forEach((q,i)=>q.querySelectorAll('button').forEach(b=>b.onclick=()=>{const a=D.qs[i].a,B=q.querySelectorAll('button');B.forEach(x=>x.disabled=true);
  if(+b.dataset.k===a)ok++;else b.classList.add('no');B[a].classList.add('ok');if(++done===n)$('#s2').textContent=say(ok,n)}))}
function pick(row){row.querySelectorAll('button').forEach(b=>b.onclick=()=>{row.querySelectorAll('button').forEach(x=>x.className=x===b?'on':'');const g=document.getElementById('g'+row.dataset.g);if(g){g.textContent=b.dataset.v;g.classList.remove('ok','no')}})}
function part(){$('#s3').textContent='';let h=`<div class="tt">${E(P.title)}</div>`;if(P.audio)h+=`<audio controls preload="none" src="${P.audio}"></audio>`;
 if(P.kind==='cloze'){let n=0,rows='';const t=E(P.text).replace(/\[([^\]]+)\]/g,(m,g)=>{n++;const o=g.split('|');rows+=`<div class="q cz" data-a="${o[0]}"><div class="ops" data-g="${n}">${mix(o).map(w=>`<button data-v="${w}">${w}</button>`).join('')}</div></div>`;return `<span class="gap" id="g${n}">${n}</span>`});h+=`<div class="tx">${t}</div>`+rows.replace(/<div class="ops" data-g="(\d+)">/g,'<div class="qt">$1.</div>$&')}
 else if(P.kind==='abc')h+=P.items.map((x,i)=>`<div class="q" data-a="${E(x.o[x.a])}"><div class="qt">${i+1}. ${E(x.q)}</div>${x.s?`<audio controls preload="none" src="${x.s}"></audio>`:''}<div class="ops${x.s?'':' one'}">${x.o.map((o,k)=>`<button data-v="${E(o)}">${'ABC'[k]}. ${E(o)}</button>`).join('')}</div></div>`).join('');
 else if(P.kind==='tf')h+=`<div class="tx">${E(P.text)}</div>`+P.items.map((x,i)=>`<div class="q" data-a="${x.a}"><div class="qt">${i+1}. ${E(x.q)}</div><div class="ops">${['True','False'].map(o=>`<button data-v="${o}">${o}</button>`).join('')}</div></div>`).join('');
 else if(P.options){if(P.text)h+=`<div class="tx">${E(P.text)}</div>`;if(P.kind==='box')h+=`<div class="bank">${P.options.map(o=>`<span>${E(o)}</span>`).join('')}</div>`;h+=P.items.map((x,i)=>`<div class="q" data-a="${E(x.a)}"><div class="qt">${i+1}. ${E(x.q)}</div><select aria-label="${E(x.q)}"><option value="">Chọn đáp án…</option>${P.options.map(o=>`<option>${E(o)}</option>`).join('')}</select></div>`).join('')}
 else h+=`<div class="tx">${E(P.text)}</div>`+P.items.map((x,i)=>`<div class="q" data-a="${E(x.a.join('|'))}"><div class="qt">${i+1}. ${E(x.q)}</div><input aria-label="Câu ${i+1}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${E(P.ph)}"></div>`).join('')+(P.own?`<div class="own"><div class="qt">${P.items.length+1}. ${E(P.own)}</div><input aria-label="${E(P.own)}" autocomplete="off" placeholder="Viết một câu của em (câu này không chấm điểm)"></div>`:'');
 $('#part').innerHTML=h;document.querySelectorAll('#part .ops').forEach(pick)}
const norm=s=>s.trim().toLowerCase().replace(/[’`]/g,"'").replace(/\s+/g,' ').replace(/[.!?]$/,'');
function check(){const Q=[...document.querySelectorAll('#part .q')];let ok=0,left=0;
 const val=q=>{const f=q.querySelector('select,input');if(f)return f.value;const b=q.querySelector('.on');return b?b.dataset.v:''};
 Q.forEach(q=>{if(!val(q).trim())left++});if(left){$('#s3').textContent=`Còn ${left} câu chưa làm`;return}
 Q.forEach(q=>{const good=q.dataset.a.split('|').map(norm).includes(norm(val(q)));if(good)ok++;const c=good?'ok':'no',f=q.querySelector('select,input')||q.querySelector('.on');f.classList.remove('ok','no');f.classList.add(c);
  const r=q.querySelector('.ops'),g=r&&document.getElementById('g'+r.dataset.g);if(g){g.classList.remove('ok','no');g.classList.add(c)}
  let a=q.querySelector('.a');if(a)a.remove();if(!good){a=document.createElement('div');a.className='a';a.textContent='✓ '+q.dataset.a.split('|')[0];q.appendChild(a)}});
 $('#s3').textContent=say(ok,Q.length)}
mcq();part();"""


def paper_text(path):
    """Title and reading text of Part III in the .docx."""
    T = [p.text for p in docx.Document(path).paragraphs]
    i = next(i for i, t in enumerate(T) if t.startswith("PART III")) + 2
    i += T[i].startswith("Words:")
    n = next(k for k in range(i, len(T)) if T[k].startswith("1. "))
    return dict(title=T[i], text="\n".join(t for t in T[i + 1:n] if t.strip()))


def page(slug, h):
    doc = os.path.basename(glob.glob(os.path.join(ROOT, slug, "*.docx"))[0])[:-5]
    d = docx.Document(os.path.join(ROOT, slug, doc + ".docx"))
    name = d.paragraphs[1].text
    skill = d.sections[0].header.paragraphs[0].text.split("•")[-1].strip()
    th, qs = read_docx(os.path.join(ROOT, slug, doc + ".docx"))
    e = html.escape
    part = {**h["part"], **(paper_text(os.path.join(ROOT, slug, doc + ".docx")) if h["part"].get("paper") else {})}
    data = json.dumps({"qs": qs, "part": online_part(part)}, ensure_ascii=False).replace("</", "<\\/")
    open(os.path.join(ROOT, slug, "index.html"), "w").write(f"""<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Handout · {e(name)} · PEEKABOO GRF Movers C</title><style>{CSS}</style></head>
<body><main><div class="b">🐰 PEEKABOO ENGLISH CENTER · GRF MOVERS C · {e(skill)} · HANDOUT</div><h1>{e(name)}</h1><p class="sub">{e(h["sub"])}</p>
<div class="bar"><a class="btn" href="{doc}.docx" download>⬇ Tải Word (.docx)</a><a class="btn" href="{doc}.pdf" download>⬇ Tải PDF</a><a class="btn alt" href="../../movers-formulas/">🧩 10 công thức Movers</a><a class="btn alt" href="../">← Tất cả handout</a></div>
<section><h2>PART I – GRAMMAR THEORY</h2>{th}</section>
<section><h2>PART II – MULTIPLE CHOICE</h2><p class="how">Choose the correct answer. Bấm chọn A, B hoặc C, máy chấm ngay.</p><div id="mcq"></div><div class="score" id="s2"></div><div class="foot"><button class="btn alt" onclick="mcq()">🔄 Làm lại</button></div></section>
<section><h2>{e(h["part"]["head"])}</h2><p class="how">{e(h["part"]["how"])}</p><div id="part"></div><div class="score" id="s3"></div><div class="foot"><button class="btn" onclick="check()">✅ Chấm bài</button><button class="btn alt" onclick="part()">🔄 Làm lại</button></div></section>
</main><script>{JS.replace("__DATA__", data)}</script><script src="../../lookup/lookup.js" defer></script>
</body></html>""")


def main():
    for slug, h in H.items():
        path = glob.glob(os.path.join(ROOT, slug, "*.docx"))[0]
        edit_docx(path, h)
        if "--audio" in sys.argv and h["part"].get("script"):
            make_audio(slug, h["part"])
        page(slug, h)
    pdf.build(H)
    idx = os.path.join(ROOT, "index.html")
    t = open(idx).read()
    for slug, h in H.items():
        t, n = re.subn(rf'(<a href="{slug}/">.*?<span>)[^<]*', lambda m: m.group(1) + html.escape(h["sub"]) + " · làm online", t)
        assert n == 1, slug
    open(idx, "w").write(t)


main()
