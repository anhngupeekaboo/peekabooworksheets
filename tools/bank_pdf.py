"""Build the 4 printable HTML files (exam, key, vocab, dictation) for one bank test.
usage: bank_pdf.py TEST_DIR OUT_HTML_DIR   (TEST_DIR holds test.json + img/); then run bank_pdf.js"""
import json,re,html,os,sys
TD=os.path.abspath(sys.argv[1]);OUT=sys.argv[2]
T=json.load(open(TD+'/test.json'));X=T
IMG='file://'+TD+'/'
P={p['code']:p for p in T['parts']}
e=html.escape
CSS='''@import url('https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;800&family=Nunito:wght@600;700;800;900&display=swap');
*{box-sizing:border-box}body{margin:0;font:600 11.5pt/1.45 Nunito,sans-serif;color:#2d2640}
h1{font:800 22pt/1.1 "Baloo 2";color:#33479e;margin:0}
.top{display:flex;justify-content:space-between;align-items:center;border:2.5px solid #ffd84d;border-radius:16px;padding:8px 14px;margin-bottom:8px;background:#fffbea}
.top .nm{font-size:10.5pt;line-height:2}
.sec{font:800 14pt "Baloo 2";color:#fff;background:#e05a86;border-radius:999px;padding:2px 16px;display:inline-block;margin:6px 0 4px}
.sec.lis{background:#4a90d9}
.part{break-inside:avoid-page;border:2px solid #fdefc0;border-radius:16px;padding:8px 12px;margin:8px 0}
.part.free{break-inside:auto}
.ph{display:flex;align-items:center;gap:8px;margin-bottom:3px}
.ph b.pn{font:800 13pt "Baloo 2";color:#33479e}.ph span.q{font-size:9.5pt;color:#888}
.rub{font-weight:800;margin:0 0 6px}
img{max-width:100%;display:block}
.dots{display:inline-block;border-bottom:1.6px dotted #555;min-width:110px;height:1.1em;vertical-align:baseline}
.dots.s{min-width:80px}.dots.l{min-width:170px}
.ex{color:#1b4fa0;font-family:"Baloo 2";border-bottom:1.6px dotted #555;padding:0 10px}
.n{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#f5b800;color:#fff;font:800 9.5pt Nunito;margin-right:4px;vertical-align:1px}
.n.e{background:#bbb}
.box{display:inline-block;width:22px;height:22px;border:2px solid #555;border-radius:4px;vertical-align:middle;text-align:center;font:800 11pt/18px "Baloo 2";color:#1b4fa0}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:10px;align-items:start}
.g4{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.row{margin:4px 0}
.l1{position:relative;width:88%;margin:0 auto}.l1 .nm{position:absolute;transform:translate(-50%,-50%);font:800 11pt "Baloo 2";color:#33479e;background:#fff;padding:0 4px}
.l1 svg{position:absolute;inset:0;width:100%;height:100%}
.ofig{text-align:center;font:800 10pt "Baloo 2"}.ofig img{border-radius:6px;width:100%}
.ppl{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px 14px;margin-top:6px}
.ppl div{display:flex;align-items:center;gap:8px}.ppl img{width:70px;height:46px;object-fit:cover;border-radius:6px}
.l4{display:grid;grid-template-columns:1fr 1fr;gap:6px 14px}
.l4 .abc{display:flex;justify-content:space-around;font:800 11pt "Baloo 2";margin-top:2px}
.wb{display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center;border:2px dashed #ffd84d;border-radius:12px;padding:5px 8px;margin-bottom:5px;font-weight:800;color:#33479e}
.wb .u{text-decoration:line-through;opacity:.55}
.defs .row{display:flex;gap:6px;align-items:flex-end}.defs .row .t{flex:1}
.opts div{margin:1px 0}.opts b{display:inline-block;width:18px;color:#33479e}
.dlg .row{display:grid;grid-template-columns:22px 58px 1fr;gap:4px}
.psg{line-height:2.0}.psg p{margin:0 0 3px}
.ctab{display:grid;grid-template-columns:repeat(5,auto);gap:0 18px;font-size:10.5pt;justify-content:start}
.ctab span{white-space:nowrap}
.lines div{border-bottom:1.5px dotted #777;height:26px}
.p7{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
table{width:100%;border-collapse:collapse;font-size:10.5pt;margin:4px 0}
th{background:#ffe58a;color:#4a3200;font:800 10.5pt Nunito;padding:4px 6px;text-align:left}
td{border-bottom:1px solid #f1e3b4;padding:4px 6px;vertical-align:top}
td.c{text-align:center;font-weight:900;color:#e05a86;width:36px}td.k{font-weight:900;color:#1f9a55;width:150px}
.fml{background:#ece6ff;color:#5b3fb5;border-radius:6px;padding:0 4px;font-weight:900;font-size:9.5pt}
.scr{font-size:10pt;line-height:1.4;columns:2;column-gap:18px}.scr p{margin:0 0 2px;break-inside:avoid}.scr .nar{color:#888;font-style:italic}
mark{background:#fff1a8;padding:0 1px}mark sup{color:#e05a86;font-weight:900;font-size:7pt}
.note{font-size:10pt;color:#666}
'''
def doc(title,body):
    return '<!DOCTYPE html><html><head><meta charset="utf-8"><style>'+CSS+'</style></head><body>'+body+'</body></html>'
def top(sub):
    return f'<div class="top"><div><h1>🐰 {e(T["title"])}</h1><div style="font-weight:800;color:#e05a86">{sub}</div></div><div class="nm">Name: ................................................<br>Class: ................. Score: ........ / ........</div></div>'
def ph(p,nq):
    return f'<div class="ph"><b class="pn">{p["paper"]} · {p["name"]}</b><span class="q">– {nq} questions · ⏱ {p["time"]}\'</span></div><p class="rub">{e(p["rubric"])}</p>'
def dots(c='dots'): return f'<span class="{c}"></span>'
# ---------- EXAM ----------
def exam():
    b=[top('Đề thi · Listening & Reading and Writing')]
    b.append('<span class="sec lis">🎧 LISTENING</span>')
    p=P['L1'];s=''.join(f'<span class="nm" style="left:{n["p"][0]}%;top:{n["p"][1]}%">{n["t"]}</span>' for n in p['names'])
    pos={m['id']:m['p'] for m in p['people']};a=[n['p'] for n in p['names'] if n['t']==p['example']['name']][0];c=pos[p['example']['person']]
    svg=f'<svg viewBox="0 0 100 100" preserveAspectRatio="none"><line x1="{a[0]}" y1="{a[1]+1.2}" x2="{c[0]}" y2="{c[1]}" stroke="#444" stroke-width="2.5" vector-effect="non-scaling-stroke"/></svg>'
    b.append(f'<div class="part">{ph(p,5)}<div class="l1"><img src="{IMG}{p["img"]}">{svg}{s}</div></div>')
    p=P['L2'];rows=f'<div class="row"><span class="n e">0</span>{e(p["example"]["label"])} <span class="ex">{p["example"]["answer"]}</span></div>'
    rows+=''.join(f'<div class="row" style="margin:12px 0"><span class="n">{q["no"]}</span>{e(q["label"])} {e(q["before"])} {dots()} {e(q["after"])}</div>' for q in p['items'])
    b.append(f'<div class="part">{ph(p,5)}<div class="g2"><img src="{IMG}{p["img"]}" style="border-radius:10px"><div><div style="text-align:center;font-weight:900;text-decoration:underline">{e(p["heading"])}</div>{rows}</div></div></div>')
    p=P['L3'];og=''.join(f'<div class="ofig"><img src="{IMG}{o["img"]}">{o["L"]}</div>' for o in p['options'])
    pp=''.join(f'<div><img src="{IMG}{x["img"]}"><b>{x["name"]}</b> <span class="box">{p["example"]["answer"] if x["name"]==p["example"]["name"] else ""}</span></div>' for x in p['people'])
    b.append(f'<div class="part">{ph(p,5)}<div class="g4">{og}</div><div class="ppl">{pp}</div></div>')
    p=P['L4'];qs=[dict(p['example'],no=0)]+p['items']
    cells=''.join(f'<div><div><span class="n{" e" if q["no"]==0 else ""}">{q["no"]}</span><b>{e(q["q"])}</b></div><img src="{IMG}{q["img"]}" style="border-radius:6px"><div class="abc">'+''.join(f'<span>{L} <span class="box">{"✓" if q["no"]==0 and L==q["answer"] else ""}</span></span>' for L in "ABC")+'</div></div>' for q in qs)
    b.append(f'<div class="part">{ph(p,5)}<div class="l4">{cells}</div></div>')
    p=P['L5'];b.append(f'<div class="part">{ph(p,5)}<img src="{IMG}{p["img"]}" style="width:96%;margin:0 auto"></div>')
    b.append('<div style="break-before:page"></div><span class="sec">📖 READING &amp; WRITING</span>')
    p=P['R1'];wb=''.join(f'<span class="{"u" if w==p["example"]["answer"] else ""}">{w}</span>' for w in p['words'])
    rows=f'<div class="row"><span class="n e">0</span><span class="t">{e(p["example"]["text"])}</span> <span class="ex">{p["example"]["answer"]}</span></div>'
    rows+=''.join(f'<div class="row"><span class="n">{q["no"]}</span><span class="t">{e(q["text"])}</span> {dots("dots l")}</div>' for q in p['items'])
    b.append(f'<div class="part">{ph(p,10)}<div class="wb">{wb}</div><div class="defs">{rows}</div></div>')
    p=P['R2'];ops=''.join(f'<div><b>{L}</b>{e(t)}{" <b style=\"width:auto\">(Example)</b>" if L==p["example"]["answer"] else ""}</div>' for L,t in p['options'])
    dl=f'<div class="row"><span></span><b>{p["A"]}:</b><span>{e(p["example"]["q"])}</span></div><div class="row"><span class="n e">0</span><b>{p["B"]}:</b><span><span class="ex">{p["example"]["answer"]}</span></span></div>'
    dl+=''.join(f'<div class="row" style="margin-top:8px"><span class="n">{q["no"]}</span><b>{p["A"]}:</b><span>{e(q["q"])}</span></div><div class="row"><span></span><b>{p["B"]}:</b><span>{dots()}</span></div>' for q in p['items'])
    b.append(f'<div class="part free">{ph(p,5)}<div class="g2"><div><img src="{IMG}{p["img"]}" style="border-radius:8px;margin-bottom:6px"><div class="opts">{ops}</div></div><div class="dlg">{dl}</div></div></div>')
    p=P['R3'];wb=''.join(f'<span class="{"u" if w==p["exWord"] else ""}">{w}</span>' for w in p['box'])
    def gaps(t,ex):
        t=e(t);t=t.replace('{{0}}',f'<span class="ex">{ex}</span>')
        t=re.sub(r'\{\{(\d+)\}\}',lambda m:f'<b>({m.group(1)})</b> {dots()}',t)
        return ''.join(f'<p>{x}</p>' for x in t.split('\n'))
    q6=p['q6'];q6h=f'<div style="break-inside:avoid"><div class="row"><b>(6) {e(q6["q"])}</b></div>'+''.join(f'<div class="row" style="display:flex;justify-content:space-between;max-width:430px;margin-left:20px">{e(o)} <span class="box"></span></div>' for o in q6['opts'])+'</div>'
    b.append(f'<div class="part free">{ph(p,6)}<img src="{IMG}{p["img"]}" style="width:62%;margin:0 auto 6px;border-radius:8px"><div class="wb">{wb}</div><div class="psg">{gaps(p["text"],p["example"]["answer"])}</div>{q6h}</div>')
    p=P['R4'];tab=f'<div class="ctab"><b>Example</b>'+''.join(f'<span>{o}</span>' for o in p['example']['opts'])+'<span></span>'+''.join(f'<b>{q["no"]}</b>'+''.join(f'<span>{o}</span>' for o in q['opts'])+'<span></span>' for q in p['items'])+'</div>'
    b.append(f'<div class="part free">{ph(p,10)}<div style="text-align:center;font-weight:900;text-decoration:underline">{p["heading"]}</div><img src="{IMG}{p["img"]}" style="width:55%;margin:4px auto;border-radius:8px"><div class="psg">{gaps(p["text"],p["example"]["answer"])}</div>{tab}</div>')
    p=P['R5'];st=''.join(f'<p>{e(x)}</p>' for x in p['story'].split('\n'))
    ex=''.join(f'<div class="row"><span class="n e">0</span>{e(x["before"])} <span class="ex">{x["answer"]}</span> {e(x["after"])}</div>' for x in p['examples'])
    qs=''.join(f'<div class="row" style="margin:9px 0"><span class="n">{q["no"]}</span>{e(q["before"])} {dots("dots l")} {e(q["after"])}</div>' for q in p['items'])
    b.append(f'<div class="part free">{ph(p,7)}<div style="text-align:center;font-weight:900;text-decoration:underline">{p["heading"]}</div><img src="{IMG}{p["img"]}" style="width:60%;margin:4px auto;border-radius:8px"><div style="font-size:10.8pt">{st}</div><b>Examples</b>{ex}<b>Questions</b>{qs}</div>')
    p=P['R6'];b.append(f'<div class="part">{ph(p,5)}<img src="{IMG}{p["img"]}" style="width:58%;margin:0 auto 4px;border-radius:8px"><div class="psg" style="border:2px solid #eee;border-radius:10px;padding:4px 12px">{gaps(p["text"],p["example"]["answer"])}</div></div>')
    p=P['R7'];pics=''.join(f'<img src="{IMG}{i}" style="border-radius:8px">' for i in p['imgs'])
    b.append(f'<div class="part"><div class="ph"><b class="pn">Reading &amp; Writing · Part 7</b><span class="q">⏱ 7\'</span></div><p class="rub">{e(p["rubric"])}</p><div class="p7">{pics}</div><div class="lines">'+'<div></div>'*6+'</div></div>')
    return doc('exam',''.join(b))
# ---------- KEY ----------
def strip(s): return s
def key():
    b=[top('Đáp án · Giải thích · Audio script')]
    rows=lambda items,kf:''.join(f'<tr><td class="c">{q["no"]}</td><td class="k">{kf(q)}</td><td>{q.get("ex","")}</td></tr>' for q in items)
    def tbl(p,kf,extra=''):
        items=p['items']+([p['q6']] if p.get('q6') else [])
        return f'<div class="part free"><div class="ph"><b class="pn">{p["paper"]} · {p["name"]}</b><span class="q">{p.get("src","")}</span></div><table><tr><th>Câu</th><th>Đáp án</th><th>Giải thích</th></tr>{rows(items,kf)}</table>{"<p class=note>"+extra+"</p>" if extra else ""}'
    def script(p):
        s=''.join(f'<p class="{"" if sp else "nar"}">'+(f'<b>{e(sp)}:</b> ' if sp else '')+re.sub(r'\[\[(\d+):([^\]]+)\]\]',r'<mark><sup>\1</sup>\2</mark>',e(t))+'</p>' for sp,t in p['script'])
        return f'<div style="font:800 11pt Baloo\\ 2;color:#33479e;margin-top:6px">📜 Audio script</div><div class="scr">{s}</div>'
    b.append('<span class="sec lis">🎧 LISTENING</span>')
    for c in ['L1','L2','L3','L4','L5']:
        p=P[c]
        kf={'L1':lambda q:q['name'],'L2':lambda q:'/'.join(q['answer'][:1]),'L3':lambda q:q['name']+' – '+q['answer'],'L4':lambda q:q['answer'],'L5':lambda q:q['key'].split('→')[-1].strip() if 'colour' in q else 'write '+q['write'][0]}[c]
        if c=='L1': kf=lambda q:q['key']
        b.append(tbl(p,kf,p.get('extra',''))+script(p)+'</div>')
    b.append('<span class="sec">📖 READING &amp; WRITING</span>')
    for c in ['R1','R2','R3','R4','R5','R6']:
        p=P[c]
        def kf(q,c=c):
            if 'opts' in q and c=='R3': return q['opts'][q['answer']]
            a=q['answer'];return ' / '.join(a) if isinstance(a,list) else a
        b.append(tbl(p,kf,p.get('extra',''))+'</div>')
    p=P['R7'];b.append('<div class="part"><div class="ph"><b class="pn">Reading &amp; Writing · Part 7</b></div><p>Bài mẫu (chấm theo nội dung đủ 3 tranh, ≥ 20 từ, ngữ pháp và từ vựng):</p>'+''.join(f'<p>✨ {e(m)}</p>' for m in p['models'])+'<ul>'+''.join(f'<li>{t}</li>' for t in p['tips'])+'</ul></div>')
    return doc('key',''.join(b))
# ---------- VOCAB ----------
def vocab():
    rows=''.join(f'<tr><td class="c">{i+1}</td><td><b style="color:#33479e;font-size:11.5pt">{w}</b> <i style="color:#999">({t})</i><br><span style="color:#777">{ipa}</span></td><td><b>{vi}</b></td><td><i>{e(ex)}</i></td><td style="color:#999">{src}</td><td style="width:90px;border-bottom:1px dotted #999"></td></tr>' for i,(w,t,ipa,vi,ex,src) in enumerate(X['vocab']))
    return doc('vocab',top(f'Từ vựng trọng tâm · {len(X["vocab"])} từ trích từ Listening &amp; Reading')+f'<table><tr><th>#</th><th>Từ · IPA</th><th>Nghĩa</th><th>Ví dụ trong đề</th><th>Part</th><th>Tự viết lại</th></tr>{rows}</table><p class="note">n = danh từ · v = động từ · adj = tính từ</p>')
# ---------- DICTATION ----------
def dictation():
    b=[top('Dictation · nghe và điền từ còn thiếu (mỗi part tối đa 15 chỗ trống)')];keys=[]
    for c in ['L1','L2','L3','L4','L5']:
        p=P[c];words=list(X['dict'][c]);n=0;out=[];k=[]
        for sp,t in p['script']:
            t=re.sub(r'\[\[\d+:([^\]]+)\]\]',r'\1',t)
            if not sp: out.append(f'<p class="nar">{e(t)}</p>');continue
            def rep(m):
                nonlocal n
                w=m.group(0)
                if words and w.lower()==words[0].lower():
                    words.pop(0);n+=1;k.append(w);return f'<b>({n})</b> <span class="dots s"></span>'
                return e(w)
            t2=re.sub(r"[A-Za-z][A-Za-z'-]*",rep,t)
            out.append(f'<p><b>{e(sp)}:</b> {t2}</p>')
        assert not words,(c,words)
        keys.append((c,k))
        b.append(f'<div class="part free"><div class="ph"><b class="pn">Listening · {p["name"]}</b><span class="q">{len(k)} chỗ trống</span></div><div class="psg" style="line-height:2.1">{"".join(out)}</div></div>')
    b.append('<div class="part" style="break-before:page"><b class="pn" style="font:800 13pt Baloo\\ 2;color:#33479e">✅ Đáp án Dictation</b>'+''.join(f'<p><b>{c}:</b> '+' · '.join(f'({i+1}) {w}' for i,w in enumerate(k))+'</p>' for c,k in keys)+'</div>')
    return doc('dict',''.join(b))
os.makedirs(OUT,exist_ok=True)
for n,f in [('exam',exam),('key',key),('vocab',vocab),('dictation',dictation)]:
    open(f'{OUT}/{n}.html','w').write(f())
print('ok')
