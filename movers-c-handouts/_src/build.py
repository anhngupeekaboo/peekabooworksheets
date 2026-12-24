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

e = html.escape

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


JS = r"""const D=__DATA__,P=D.part,$=s=>document.querySelector(s),E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const Q=(i,q)=>`<div class="qt"><i>${i}</i><span>${E(q)}</span></div>`;
const say=(el,k,n)=>{const [b,m]=k===n?['trophy','Hoàn hảo!']:k>=n*.7?['cheer','Tốt lắm!']:['fighting','Cố lên! Xem lại phần Grammar rồi làm lại nhé.'];$(el).innerHTML=`<img src="../../theme/boo/${b}.png" alt="">${k}/${n} câu đúng. ${m}`};
function mcq(){let done=0,ok=0;const n=D.qs.length;$('#s2').textContent='';
 $('#mcq').innerHTML=D.qs.map((x,i)=>`<div class="q">${Q(i+1,x.q)}<div class="ops">${x.o.map((o,k)=>`<button data-k="${k}"><b>${'ABC'[k]}.</b> ${E(o)}</button>`).join('')}</div></div>`).join('');
 document.querySelectorAll('#mcq .q').forEach((q,i)=>q.querySelectorAll('button').forEach(b=>b.onclick=()=>{const a=D.qs[i].a,B=q.querySelectorAll('button');B.forEach(x=>x.disabled=true);
  if(+b.dataset.k===a)ok++;else b.classList.add('no');B[a].classList.add('ok');if(++done===n)say('#s2',ok,n)}))}
function pick(row){row.querySelectorAll('button').forEach(b=>b.onclick=()=>{row.querySelectorAll('button').forEach(x=>x.className=x===b?'on':'');const g=document.getElementById('g'+row.dataset.g);if(g){g.textContent=b.dataset.v;g.classList.remove('ok','no')}})}
function part(){$('#s3').textContent='';let h=`<div class="tt">${E(P.title)}</div>`;if(P.audio)h+=`<audio controls preload="none" src="${P.audio}"></audio>`;
 if(P.kind==='cloze'){let n=0,rows='';const t=E(P.text).replace(/\[([^\]]+)\]/g,(m,g)=>{n++;const o=g.split('|');rows+=`<div class="q cz" data-a="${o[0]}"><div class="ops" data-g="${n}">${mix(o).map(w=>`<button data-v="${w}">${w}</button>`).join('')}</div></div>`;return `<span class="gap" id="g${n}">${n}</span>`});h+=`<div class="tx">${t}</div>`+rows.replace(/<div class="ops" data-g="(\d+)">/g,'<div class="qt"><i>$1</i></div>$&')}
 else if(P.kind==='abc')h+=P.items.map((x,i)=>`<div class="q" data-a="${E(x.o[x.a])}">${Q(i+1,x.q)}${x.s?`<audio controls preload="none" src="${x.s}"></audio>`:''}<div class="ops">${x.o.map((o,k)=>`<button data-v="${E(o)}"><b>${'ABC'[k]}.</b> ${E(o)}</button>`).join('')}</div></div>`).join('');
 else if(P.kind==='tf')h+=`<div class="tx">${E(P.text)}</div>`+P.items.map((x,i)=>`<div class="q" data-a="${x.a}">${Q(i+1,x.q)}<div class="ops">${['True','False'].map(o=>`<button data-v="${o}">${o}</button>`).join('')}</div></div>`).join('');
 else if(P.options){if(P.text)h+=`<div class="tx">${E(P.text)}</div>`;if(P.kind==='box')h+=`<div class="bank">${P.options.map(o=>`<span>${E(o)}</span>`).join('')}</div>`;h+=P.items.map((x,i)=>`<div class="q" data-a="${E(x.a)}">${Q(i+1,x.q)}<select aria-label="${E(x.q)}"><option value="">Chọn đáp án…</option>${P.options.map(o=>`<option>${E(o)}</option>`).join('')}</select></div>`).join('')}
 else h+=`<div class="tx">${E(P.text)}</div>`+P.items.map((x,i)=>`<div class="q" data-a="${E(x.a.join('|'))}">${Q(i+1,x.q)}<input aria-label="Câu ${i+1}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${E(P.ph)}"></div>`).join('')+(P.own?`<div class="q own">${Q(P.items.length+1,P.own)}<input aria-label="${E(P.own)}" autocomplete="off" placeholder="Viết một câu của em (câu này không chấm điểm)"></div>`:'');
 $('#part').innerHTML=h;document.querySelectorAll('#part .ops').forEach(pick)}
const norm=s=>s.trim().toLowerCase().replace(/[’`]/g,"'").replace(/\s+/g,' ').replace(/[.!?]$/,'');
function check(){const L=[...document.querySelectorAll('#part .q:not(.own)')];let ok=0,left=0;
 const val=q=>{const f=q.querySelector('select,input');if(f)return f.value;const b=q.querySelector('.on');return b?b.dataset.v:''};
 L.forEach(q=>{if(!val(q).trim())left++});if(left){$('#s3').textContent=`Còn ${left} câu chưa làm`;return}
 L.forEach(q=>{const good=q.dataset.a.split('|').map(norm).includes(norm(val(q)));if(good)ok++;const c=good?'ok':'no',f=q.querySelector('select,input')||q.querySelector('.on');f.classList.remove('ok','no');f.classList.add(c);
  const r=q.querySelector('.ops'),g=r&&document.getElementById('g'+r.dataset.g);if(g){g.classList.remove('ok','no');g.classList.add(c)}
  let a=q.querySelector('.a');if(a)a.remove();if(!good){a=document.createElement('div');a.className='a';a.textContent='✓ '+q.dataset.a.split('|')[0];q.appendChild(a)}});
 say('#s3',ok,L.length)}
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
    part = {**h["part"], **(paper_text(os.path.join(ROOT, slug, doc + ".docx")) if h["part"].get("paper") else {})}
    data = json.dumps({"qs": qs, "part": online_part(part)}, ensure_ascii=False).replace("</", "<\\/")
    day, title = name.split(" – ", 1)
    p3 = part["head"].split("–", 1)[1].strip().title()
    boo = boo_of(part)
    body = f"""<p class="lead">{e(h["sub"])}</p>
<div class="go"><a class="pk-b solid" href="#p2">Làm bài ngay</a><a class="pk-b" href="#p3">{e(p3)}</a><a class="pk-b" href="{doc}.pdf" download>Tải PDF</a><a class="pk-b" href="{doc}.docx" download>Tải Word</a><a class="pk-b" href="../../movers-formulas/">10 công thức Movers</a><a class="pk-b" href="../">← Tất cả handout</a></div>
{section("p1", "Part I", "Grammar", "gram", "Đọc lý thuyết trước rồi làm bài nhé.")}{th}</section>
{section("p2", "Part II", "Multiple Choice", "quiz", "Choose the correct answer. Bấm chọn A, B hoặc C, máy chấm ngay.")}<div id="mcq"></div><div class="score" id="s2" aria-live="polite"></div><div class="foot"><button class="pk-b" onclick="mcq()">Làm lại</button></div></section>
{section("p3", "Part III", p3, boo, part["how"])}<div id="part"></div><div class="score" id="s3" aria-live="polite"></div><div class="foot"><button class="pk-b solid" onclick="check()">Chấm bài</button><button class="pk-b" onclick="part()">Làm lại</button></div></section>"""
    crumb = f'<a href="../">MOVERS C</a> › {e(skill)}'
    open(os.path.join(ROOT, slug, "index.html"), "w").write(shell("../../", f"Handout · {name} · PEEKABOO GRF Movers C", crumb, day, title, boo, body, f"<script>{JS.replace('__DATA__', data)}</script>"))
    return slug, h["sub"], day, title, skill, boo


def boo_of(part):
    """Boo's pose for Part III, also used on the cards of the list."""
    return "listen" if part.get("script") else {"text": "write", "tf": "read", "cloze": "thinking", "box": "match", "abc": "chat"}[part["kind"]]


def section(id_, small, title, boo, how):
    return f'<section class="sec" id="{id_}"><div class="sh"><img src="../../theme/boo/{boo}.png" alt=""><div><h2><small>{small.upper()}</small>{e(title)}</h2><p class="how">{e(how)}</p></div></div>'


def shell(root, tab, crumb, title, sub, boo, body, script=""):
    """Page frame of theme/theme.css: white bar with the logo, yellow header with Boo, hills and footer."""
    return f"""<!DOCTYPE html>
<html lang="vi" class="pkt"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(tab)}</title>
<link rel="icon" href="{root}superkids/assets/logo-icon.png"><link rel="stylesheet" href="{root}theme/theme.css?v=8"><link rel="stylesheet" href="{root}movers-c-handouts/handout.css?v=1"></head>
<body><header class="pk-h"><div class="pk-w"><span class="pk-logo"><img src="{root}assets/home/logo.png" alt="Anh Ngữ Peekaboo" width="440" height="99"></span></div></header>
<div class="pk-hero"><div class="pk-w"><div class="t"><div class="cr">{crumb}</div><h1>{e(title)} <span class="pk-sub" style="display:block">{e(sub)}</span></h1></div><img class="pk-boo" src="{root}theme/boo/{boo}.png" alt=""></div></div>
<main class="hw">{body}</main>
<div class="pkt-hills" aria-hidden="true"></div><footer class="pkt-foot"><p>Địa chỉ: 85 Hoàng Hoa Thám, P Phú Lợi, TP HCM</p><p>Hotline: <a href="tel:0888545159">0888545159</a></p><p>Designed and compiled by Anhngupeekaboo</p></footer>
{script}<script src="{root}lookup/lookup.js" defer></script>
</body></html>"""


def list_page(rows):
    out = "<p class=\"lead\">Chọn buổi học. Mỗi handout có phần Grammar, trắc nghiệm máy chấm ngay và bài theo dạng đề.</p>"
    for name, days in (("Movers C1", range(1, 11)), ("Movers C2", range(11, 21)), ("Movers C3", range(21, 31))):
        out += f'<h2 class="grp">{name}</h2><div class="cards">'
        for slug, sub, day, title, skill, boo in rows:
            if int(day.split()[1]) in days:
                out += f'<a class="hc" href="{slug}/"><img src="../theme/boo/{boo}.png" alt=""><div><b>{day}</b><em>{e(skill.split(" · ", 1)[1])}</em><strong>{e(title)}</strong><span>{e(sub)}</span></div></a>'
        out += "</div>"
    open(os.path.join(ROOT, "index.html"), "w").write(shell("../", "Handouts · PEEKABOO GRF Movers C", "GRF MOVERS C", "Handouts", "Grammar + bài theo dạng đề", "movers", out))


def main():
    rows = []
    for slug, h in H.items():
        path = glob.glob(os.path.join(ROOT, slug, "*.docx"))[0]
        edit_docx(path, h)
        if "--audio" in sys.argv and h["part"].get("script"):
            make_audio(slug, h["part"])
        rows.append(page(slug, h))
    pdf.build(H)
    list_page(rows)


main()
