"""Print PDFs of all Movers C handouts, in the Peekaboo worksheet frame of kids/movers-c (same shell as kids/_src/wwkids.py).

python3 pdf.py            all handouts   (Andika-Regular/Bold.ttf in $PK_FONTS, default /tmp/fonts)
python3 pdf.py day14      only the folders that start with day14
The content is read from the .docx. Pages that show the handout as pictures (p-1.jpg, ...) get new pictures.
"""
import glob, html, json, os, re, subprocess, sys, tempfile
import docx
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.table import Table
from docx.text.paragraph import Paragraph

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(os.path.dirname(ROOT), "kids", "_src"))
import wwkids

COLOR, TINT = "#e91e63", "#ffe9f0"
esc = html.escape

CSS = """
.bd{display:block}.tt{margin-top:1mm}.insw{text-align:center}.ins{display:inline-block;margin:1.5mm 0 3mm;font-family:Andika,sans-serif;font-size:11.5pt;font-weight:700}
.dt{text-align:center;font:700 14pt Andika;color:#1e4f9c;margin:0 0 2mm}
.h{font:700 12pt Andika;color:#33479C;margin:1mm 0 1.5mm}
table{width:100%;border-collapse:collapse;font-size:10.5pt;margin-bottom:2.5mm}th{background:#33479C;color:#fff;text-align:left}th,td{padding:.9mm 2mm;border:1px solid #ccd;vertical-align:top}
.tip{background:#fff8de;border-radius:3mm;padding:1.2mm 3mm;margin:0 0 2mm;font-size:10.5pt}
.bx{border:2px solid #ffd76a;border-radius:4mm;padding:1.8mm 4mm;margin:0 0 2.6mm;font-size:12pt;line-height:1.45}
.fit1 .m{padding:1.3mm 4mm;margin-bottom:2mm}.fit2 .m{padding:.9mm 4mm;margin-bottom:1.6mm;line-height:1.38}.fit3 .m{padding:.6mm 4mm;margin-bottom:1.3mm;line-height:1.32;font-size:11.5pt}.fit3 .m .o{margin-top:0}
.fit2 th,.fit2 td,.fit3 th,.fit3 td{padding:.8mm 2mm}.fit3 .tip{margin-bottom:1mm;padding:.8mm 3mm}
.w{border-bottom:1.4px dashed #999;height:8.5mm;margin-bottom:1mm}
.bx .l{display:flex;gap:4mm;justify-content:space-between}.bx .l i{font-style:normal;color:#999;white-space:nowrap}
.o{display:flex;flex-wrap:wrap;gap:1mm 9mm;margin-top:1mm;font-weight:700;color:#1e4f9c}.o.v{flex-direction:column}
.ps{line-height:1.75}.ps p{margin:0 0 1.5mm}.st{text-align:center;font:700 14pt Andika;color:#1e4f9c;margin:0 0 2.5mm}
.bank{background:#fffbea;display:flex;flex-wrap:wrap;gap:1.5mm 8mm;justify-content:center;font-weight:700;color:#1e4f9c}
.k{font-size:12pt;line-height:1.8}.sc{font-size:10.5pt;line-height:1.4}.sc p{margin:0}.sc p.n{font-weight:700;margin-top:1mm;color:#1e4f9c}
"""

# Fill A4 pages with the blocks of #src. data-new starts a page, data-keep stays with the block after it.
PAGINATE = """() => {
  const src=[...document.querySelectorAll('#src>*')], first=document.querySelector('.pg'), tpl=first.cloneNode(true);
  let pg=first, bd=pg.querySelector('.bd'), n=1;
  const next=()=>{const p=tpl.cloneNode(true);pg.after(p);pg=p;bd=p.querySelector('.bd');p.querySelector('.pn').textContent=++n};
  const full=()=>{const l=bd.lastElementChild;return l&&l.getBoundingClientRect().bottom>bd.getBoundingClientRect().bottom};
  const groups=[];let g=[];for(const b of src){g.push(b);if(!('keep' in b.dataset)){groups.push(g);g=[]}}
  const bad=[];
  for(const g of groups){
    if('new' in g[0].dataset&&bd.children.length)next();
    g.forEach(b=>bd.append(b));
    if(full()){next();g.forEach(b=>bd.append(b));if(full())bad.push(g[0].textContent.slice(0,60))}
  }
  document.querySelector('#src').remove();
  for(const e of document.querySelectorAll('.bd *,.hd *'))if(e.scrollWidth>e.clientWidth+2&&e.clientWidth)bad.push('wide: '+e.textContent.slice(0,60));
  for(const h of document.querySelectorAll('.hd .mid'))if(h.scrollHeight>h.parentElement.clientHeight)bad.push('header too tall');
  return {pages:n,bad};
}"""

RENDER = """const FITS=['','fit1','fit2','fit3'];const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
await Promise.all(JSON.parse(require('fs').readFileSync(process.argv[2],'utf8')).map(async([h,out])=>{const p=await b.newPage();let r;
const lay=async fit=>{await p.goto('file://'+h);await p.evaluate(f=>{document.body.className=f},fit);await p.evaluate(()=>document.fonts.ready);
r=await p.evaluate(%s);r.fit=fit;return r.pages};
const n=[];for(const f of FITS)n.push(await lay(f));await lay(FITS[n.indexOf(Math.min(...n))]);console.log(JSON.stringify([out,r]));
await p.pdf({path:out,format:'A4',printBackground:true,margin:{top:0,bottom:0,left:0,right:0}});await p.close()}));await b.close()})();""" % PAGINATE


def runs(p):
    return "".join(("<b>%s</b>" if r.bold else "%s") % esc(r.text) for r in p.runs)


def block(cls, inner, *flags):
    return f'<div class="{cls}"{"".join(" data-" + f for f in flags)}>{inner}</div>'


def heading(title, ins, *flags):
    return block("hh", f'<div class="tt">{wwkids.ctitle(title, 1)}</div><div class="insw"><span class="ins">{esc(ins)}</span></div>', "keep", *flags)


def split_options(t):
    return [x.strip() for x in re.split(r"\s{3,}", t.strip())]


def question(lines, cls="m", short=False):
    """One numbered question with its extra lines, options and answer line (short: room for a letter)."""
    text, opts, blank = [], [], False
    for t in lines:
        if re.match(r"\s*_{20,}$", t):
            blank = True
        elif re.match(r"\s{4,}[A-G]\. ", t):
            opts += split_options(t)
        else:
            text.append(t.strip())
    q = "<br>".join(esc(t) for t in text)
    line = re.match(r"(.*?)(?:\s{2,}_{4,}|\s+_{15,})$", text[0]) if len(text) == 1 else None
    if blank and short:
        q = f'<div class="l"><span>{q}</span><i>________</i></div>'
    elif blank:
        q += '<div class="w"></div>'
    elif line and line[1].endswith(":"):
        q = f'{esc(line[1])}<div class="w"></div>'
    elif line:
        q = f'<div class="l"><span>{esc(line[1])}</span><i>{"_" * 26}</i></div>'
    if opts:
        long = sum(len(o) + 6 for o in opts) > 82
        q += f'<div class="o{" v" if long else ""}">' + "".join(f"<span>{esc(o)}</span>" for o in opts) + "</div>"
    return block(f"bx {cls}", q)


def questions(T, **kw):
    groups = []
    for t in T:
        if re.match(r"\d+\. ", t):
            groups.append([])
        groups[-1].append(t)
    return [question(g, **kw) for g in groups]


def part3(P, how):
    """Title, text or word box, then the questions."""
    T = [p.text for p in P]
    start = next((i for i, t in enumerate(T) if re.match(r"\s*(\d+)\.\s", t)), len(T))
    out, body = [], []
    for p in P[:start]:
        t = p.text
        if not t.strip():
            continue
        if re.match(r"\s{4,}[A-G]\. ", t):
            body.append(("o", t))
        elif p.alignment == WD_ALIGN_PARAGRAPH.CENTER or (p.runs and all(r.bold for r in p.runs if r.text.strip())):
            if " · " in t and len(t) > 40:
                out.append(block("bx bank", "".join(f"<span>{esc(x.strip())}</span>" for x in t.split(" · ")), "keep"))
            else:
                out.append(block("st", esc(t), "keep"))
        else:
            body.append(("p", t))
    if body and body[0][0] == "o":
        out.append(block("bx", '<div class="o v">' + "".join(f"<span>{esc(t.strip())}</span>" for _, t in body) + "</div>"))
    elif body:
        out.append(block("bx ps", "".join(f"<p>{esc(t)}</p>" for _, t in body)))
    if start < len(T) and re.match(r"\s{4,}\d+\.\s", T[start]):  # cloze: one row of three words for each gap
        for t in filter(str.strip, T[start:]):
            m = re.match(r"(\d+)\.\s*(.*)", t.strip())
            w = [x for x in re.split(r"\s{3,}", m[2]) if x]
            out.append(block("bx", f'<div class="o" style="margin:0"><span style="color:#333">{m[1]}.</span>' + "".join(f'<span style="min-width:38mm">{"ABC"[i]}. {esc(x)}</span>' for i, x in enumerate(w)) + "</div>"))
        return out
    return out + questions([re.sub(r"(?<!_)_{4,14}(?!_)", "_" * 24, t) if not re.match(r".*  _+$", t) else t for t in T[start:] if t.strip()], cls="", short="(true)" in how)


def body(path):
    d = docx.Document(path)
    P = d.paragraphs
    at = lambda s: next(i for i, p in enumerate(P) if p.text.startswith(s))
    i2, i3, ik = at("PART II –"), at("PART III"), at("ANSWER KEY")
    out = [heading("Grammar", P[1].text)]
    on = False
    for el in d.element.body:
        if el.tag.endswith("}tbl") and on:
            rows = Table(el, d).rows
            out.append("<table>" + "".join("<tr>" + "".join(f"<{'td' if i else 'th'}>" + "<br>".join(runs(p) for p in c.paragraphs) + f"</{'td' if i else 'th'}>" for c in r.cells) + "</tr>" for i, r in enumerate(rows)) + "</table>")
        elif el.tag.endswith("}p"):
            p = Paragraph(el, d)
            if p.text.startswith("PART II –"):
                break
            if on and p.text.strip():
                out.append(block("tip", "💡 " + runs(p)) if p.style.name.startswith("List") else block("h", esc(p.text), "keep"))
            on = on or p.text.startswith("PART I –")
    out.append(heading("Multiple Choice", P[i2 + 1].text))
    out += questions([p.text for p in P[i2 + 2:i3] if p.text.strip()])
    out.append(heading(P[i3].text.split("–", 1)[1].strip().title(), P[i3 + 1].text, "new"))
    out += part3(P[i3 + 2:ik], P[i3 + 1].text)
    out.append(heading("Answer Key", "Dành cho giáo viên", "new"))
    K = [p.text for p in P[ik + 1:] if p.text.strip()]
    s = next((i for i, t in enumerate(K) if t.startswith("LISTENING SCRIPT")), len(K))
    for t in K[:s]:
        name, rest = t.split(":", 1)
        out.append(block("bx k", f'<b style="color:#1e4f9c">{esc(name)}</b><div style="display:flex;flex-wrap:wrap;gap:0 7mm">' + "".join(f"<span>{esc(x)}</span>" for x in split_options(rest)) + "</div>"))
    if s < len(K):
        out.append(block("h", esc(K[s]), "keep"))
        out.append(block("bx sc", "".join(f'<p{" class=n" if re.match(r"[0-9]", t) else ""}>{esc(t)}</p>' for t in K[s + 1:])))
    return "".join(out)


def build(slugs):
    with tempfile.TemporaryDirectory() as tmp:
        jobs = []
        for s in slugs:
            path = glob.glob(os.path.join(ROOT, s, "*.docx"))[0]
            head = docx.Document(path).sections[0].header.paragraphs[0].text.split("•")[-1].strip()
            day, chip = re.match(r"DAY (\d+) · (.*)", head).groups()
            chip = chip.replace("READING & WRITING", "R&W").replace(" BEFORE ", " · ")
            spec = {"book": "MOVERS C", "units": {"1": [chip, COLOR, TINT]}}
            h = os.path.join(tmp, s + ".html")
            open(h, "w").write(f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>{wwkids.css(spec)}{CSS}</style></head><body>'
                               + wwkids.shell(spec, {"unit": 1, "day": day}, "", 1) + f'<div id="src">{body(path)}</div></body></html>')
            jobs.append([h, path[:-5] + ".pdf"])
        jf, js = os.path.join(tmp, "jobs.json"), os.path.join(tmp, "render.js")
        json.dump(jobs, open(jf, "w"))
        open(js, "w").write(RENDER)
        for line in subprocess.run(["node", js, jf], check=True, capture_output=True, text=True).stdout.splitlines():
            out, r = json.loads(line)
            print(os.path.basename(out), r["pages"], "pages", r["fit"], r["bad"] or "")
            pictures(out, r["pages"])


def pictures(pdf, n):
    """Handouts shown as pictures on the web: p-1.jpg, p-2.jpg, ... follow the PDF."""
    folder = os.path.dirname(pdf)
    old = glob.glob(os.path.join(folder, "p-*.jpg"))
    if not old:
        return
    for f in old:
        os.remove(f)
    subprocess.run(["pdftoppm", "-r", "120", "-jpeg", "-jpegopt", "quality=82", pdf, os.path.join(folder, "p")], check=True)
    idx = os.path.join(folder, "index.html")
    t = open(idx).read()
    imgs = "\n".join(f'<img class="pg" src="p-{i}.jpg" alt="Trang {i}" loading="lazy">' for i in range(1, n + 1))
    t = re.sub(r'<img class="pg".*?(?=\n</main>)', lambda _: imgs, t, flags=re.S)
    open(idx, "w").write(re.sub(r"\d+ trang A4", f"{n} trang A4", t))


if __name__ == "__main__":
    want = tuple(sys.argv[1:]) or ("day",)
    build(sorted(s for s in os.listdir(ROOT) if s.startswith(want)))
