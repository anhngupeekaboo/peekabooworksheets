import json, os, re, shutil, subprocess, sys, tempfile
sys.path.insert(0, os.path.dirname(__file__))
from data import F

# Usage: python3 build.py   -> writes ../index.html and ../movers-formulas.pdf (PDF needs node + playwright)
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)
N = len(F)
G = {"tense": ("Thì", "#d9480f", "#fff1e6"), "gram": ("Ngữ pháp", "#1f6feb", "#e8f0fe"),
     "vocab": ("Giới từ", "#7048e8", "#f0ebff")}
items = []
for f in F:
    assert len(f["quiz"]) == 10, f["n"]
    for x in f["quiz"]:
        assert len(set(x[1:])) == 3, x
    title, text = f["exam"]
    gaps = re.findall(r"\[([^\]]+)\]", text)
    assert len(gaps) == 5 and all(len(set(g.split("|"))) == 3 for g in gaps), f["n"]
    items.append({"n": f["n"], "t": f["t"], "g": f["g"], "u": f["u"],
                  "p": [{"p": a, "nt": b, "e": c, "x": d} for a, b, c, d in f["pts"]],
                  "q": [{"q": x[0], "o": list(x[1:]), "a": 0} for x in f["quiz"]],
                  "c": {"title": title, "text": text, "n": len(gaps)}})
DATA = json.dumps({"G": G, "F": items}, ensure_ascii=False)

CSS = r"""
*{box-sizing:border-box}html,body{margin:0}
body{font-family:Nunito,system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;color:#1d2433;background:#f4f6fb;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.wrap{max-width:860px;margin:0 auto;padding:14px 14px 80px}
.hd{background:linear-gradient(135deg,#f5b301,#ff7a45);color:#fff;border-radius:18px;padding:16px 18px;display:flex;gap:14px;align-items:center}
.hd img{height:48px;border-radius:10px;background:#fff}
.hd h1{margin:0;font-size:24px;font-weight:800}.hd p{margin:3px 0 0;font-size:13.5px;opacity:.95}
.tools{display:flex;gap:8px;margin:12px 0 8px;flex-wrap:wrap}
.sr{flex:1;min-width:200px;border:0;background:#fff;border-radius:12px;padding:11px 14px;font:inherit;font-size:15px;box-shadow:0 1px 3px #0001;outline:none;-webkit-user-select:text;user-select:text}
.btn{border:0;border-radius:12px;padding:10px 14px;font:inherit;font-weight:800;font-size:14px;cursor:pointer;background:#fff;color:#1d2433;box-shadow:0 1px 3px #0001;text-decoration:none;display:inline-flex;align-items:center;gap:6px}
.btn.dark{background:#1d2433;color:#fff}.btn.y{background:#f5b301;color:#1d2433}.btn.g{background:#2b8a3e;color:#fff}.btn.o{background:#fff1e6;color:#d9480f}
.tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.tab{padding:7px 13px;border-radius:20px;background:#fff;font-size:13.5px;font-weight:800;box-shadow:0 1px 3px #0001;cursor:pointer;border:0;font-family:inherit;color:#1d2433}
.tab.on{background:#1d2433;color:#fff}
.mixbar{display:none;position:sticky;top:0;z-index:5;background:#1d2433;color:#fff;border-radius:14px;padding:10px 14px;margin-bottom:10px;align-items:center;gap:10px;flex-wrap:wrap;font-size:14px}
.mixbar.on{display:flex}.mixbar b{color:#f5b301}
.it{background:#fff;border-radius:14px;margin-bottom:8px;box-shadow:0 1px 3px #0001;overflow:hidden}
.ih{display:flex;align-items:center;gap:8px;padding:12px;cursor:pointer}
.n{color:#fff;border-radius:8px;padding:2px 7px;font-size:12.5px;font-weight:800;flex:none}
.ttl{font-weight:800;font-size:15.5px;flex:1;line-height:1.25}
.chip{font-size:11px;padding:2px 8px;border-radius:10px;font-weight:800;flex:none}
.u{font-size:11.5px;color:#8a93a6;flex:none}.ar{color:#8a93a6;flex:none;transition:transform .2s}
.it.o .ar{transform:rotate(90deg)}
.ck{width:22px;height:22px;flex:none;accent-color:#f5b301;display:none}.mix .ck{display:block}
.ib{display:none;padding:0 12px 12px}.it.o .ib{display:block}
.pat{border-left:4px solid #f5b301;background:#fffbea;border-radius:8px;padding:7px 10px;margin:6px 0;font-size:14px}
.pat .p{font-weight:800}.pat .nt{color:#4a5468;font-size:13px;margin-top:2px}.pat .e{color:#334;font-style:italic;font-size:13.5px;margin-top:3px}
.pat .x{color:#c92a2a;font-size:13px;margin-top:3px}
.acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.empty{text-align:center;color:#8a93a6;padding:30px}
/* practice */
.ov{position:fixed;inset:0;background:#0007;z-index:50;display:none;align-items:flex-start;justify-content:center;overflow:auto;padding:12px}
.ov.on{display:flex}
.pn{background:#fff;border-radius:18px;max-width:720px;width:100%;padding:16px;margin:auto 0;box-shadow:0 10px 40px #0003}
.pn h2{margin:0 0 2px;font-size:19px}.pn .sub{color:#667;font-size:13px;margin-bottom:10px}
.qq{border:1px solid #e3e7ef;border-radius:12px;padding:10px 12px;margin:8px 0}
.qq .qt{font-weight:700;margin-bottom:6px;font-size:15px}.qq .tg{font-size:11px;color:#8a93a6;font-weight:800}
.op{display:block;width:100%;text-align:left;border:2px solid #e3e7ef;background:#fff;border-radius:10px;padding:8px 10px;margin:5px 0;font:inherit;font-size:14.5px;cursor:pointer;color:#1d2433}
.op.ok{border-color:#2b8a3e;background:#e9f7ec}.op.no{border-color:#c92a2a;background:#fff5f5}
.cz{font-size:15.5px;line-height:2.1;background:#fbfcfe;border:1px solid #e3e7ef;border-radius:12px;padding:12px}
.cz .ct{font-weight:800;margin-bottom:4px}
.cz .tx{white-space:pre-line}
.gap{display:inline-block;min-width:92px;border-bottom:2px solid #1f6feb;background:#eef4ff;border-radius:6px 6px 0 0;padding:0 8px;text-align:center;line-height:1.6;font-weight:800;color:#1f6feb}
.gap.ok{border-color:#2b8a3e;background:#e9f7ec;color:#2b8a3e}.gap.no{border-color:#c92a2a;background:#fff5f5;color:#c92a2a}
.row{display:grid;grid-template-columns:26px repeat(3,1fr);gap:6px;align-items:center;margin-top:7px;line-height:1.3}
.row>b{text-align:center}
.row button{border:2px solid #e3e7ef;background:#fff;border-radius:10px;padding:8px 4px;font:inherit;font-size:15px;cursor:pointer;color:#1d2433}
.row button.on{border-color:#1f6feb;background:#eef4ff;font-weight:800}
.row button.ok{border-color:#2b8a3e;background:#e9f7ec}.row button.no{border-color:#c92a2a;background:#fff5f5}
.score{font-size:18px;font-weight:800;margin:10px 0;text-align:center}
.pfoot{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:10px}
.howto{font-size:13px;color:#4a5468;background:#fffbea;border-radius:10px;padding:8px 10px;margin-bottom:8px}
@media print{body{display:none}}
"""

JS = r"""
const D=__DATA__;const G=D.G;let filt='all',q='',mix=false;const sel=new Set();
const $=s=>document.querySelector(s);const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d')}
function render(){const L=$('#list');let h='';const nq=norm(q.trim());
 D.F.forEach(f=>{if(filt!=='all'&&f.g!==filt)return;
  const txt=norm('f'+f.n+' '+f.t+' '+f.u+' '+f.p.map(p=>p.p+' '+p.nt+' '+p.e).join(' '));
  if(nq&&!txt.includes(nq))return;const g=G[f.g];
  h+=`<div class="it" id="f${f.n}"><div class="ih" onclick="tog(${f.n},event)"><input type="checkbox" class="ck" ${sel.has(f.n)?'checked':''} onclick="pick(${f.n},this,event)"><span class="n" style="background:${g[1]}">F${f.n}</span><span class="ttl">${esc(f.t)}</span><span class="chip" style="color:${g[1]};background:${g[2]}">${g[0]}</span><span class="ar">▸</span></div><div class="ib"><div class="u" style="margin-bottom:4px">📍 ${esc(f.u)}</div>`+
  f.p.map(p=>`<div class="pat"><div class="p">${esc(p.p)}</div>${p.nt?`<div class="nt">${esc(p.nt)}</div>`:''}${p.e?`<div class="e">${esc(p.e)}</div>`:''}${p.x?`<div class="x">⚠ ${esc(p.x)}</div>`:''}</div>`).join('')+
  `<div class="acts"><button class="btn y" onclick="openQuiz([${f.n}])">📝 Trắc nghiệm 10 câu</button><button class="btn o" onclick="openCloze([${f.n}])">✍️ Bài dạng đề Movers</button></div></div></div>`});
 L.innerHTML=h||'<div class="empty">Không tìm thấy công thức nào.</div>';
 document.body.classList.toggle('mix',mix);}
function tog(n,e){if(e.target.classList.contains('ck'))return;if(mix){const c=document.querySelector('#f'+n+' .ck');c.checked=!c.checked;pick(n,c,e);return}document.getElementById('f'+n).classList.toggle('o')}
function pick(n,el,e){e.stopPropagation();if(el.checked){if(sel.size>=3){el.checked=false;alertMsg('Chọn tối đa 3 công thức');return}sel.add(n)}else sel.delete(n);upd()}
function upd(){$('#mixn').textContent=sel.size;$('#mixgo').disabled=$('#mixgo2').disabled=sel.size<2}
function alertMsg(t){const m=$('#toast');m.textContent=t;m.style.opacity=1;setTimeout(()=>m.style.opacity=0,1600)}
function setMix(on){mix=on;$('#mixbar').classList.toggle('on',on);$('#mixbtn').classList.toggle('dark',on);if(!on){sel.clear()}upd();render()}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function byN(n){return D.F.find(f=>f.n===n)}
function title(ns){return ns.map(n=>'F'+n).join(' + ')}
let cur=null;
function openQuiz(ns){let qs=[];
 if(ns.length===1)qs=byN(ns[0]).q.map(x=>({...x,f:ns[0]}));
 else{const per=Math.floor(10/ns.length);let rest=10-per*ns.length;ns.forEach((n,i)=>{const k=per+(i<rest?1:0);qs=qs.concat(shuffle(byN(n).q).slice(0,k).map(x=>({...x,f:n})))});qs=shuffle(qs)}
 cur={qs,done:0,ok:0};
 let h=`<h2>📝 Trắc nghiệm – ${title(ns)}</h2><div class="sub">${ns.map(n=>esc(byN(n).t)).join(' · ')} · bấm chọn đáp án, máy chấm ngay</div>`;
 qs.forEach((x,i)=>{const ord=shuffle(x.o.map((o,k)=>[o,k]));h+=`<div class="qq" id="q${i}"><div class="qt">${i+1}. ${esc(x.q)} ${ns.length>1?`<span class="tg">F${x.f}</span>`:''}</div>`+ord.map(([o,k])=>`<button class="op" onclick="ans(${i},${k},this)">${esc(o)}</button>`).join('')+'</div>'});
 h+=`<div class="score" id="sc"></div><div class="pfoot"><button class="btn" onclick="openQuiz([${ns}])">🔄 Làm lại (đảo câu)</button><button class="btn o" onclick="openCloze([${ns}])">✍️ Bài dạng đề</button><button class="btn dark" onclick="closeP()">Đóng</button></div>`;
 show(h)}
function ans(i,k,b){const box=document.getElementById('q'+i);if(box.dataset.d)return;box.dataset.d=1;const x=cur.qs[i];cur.done++;
 box.querySelectorAll('.op').forEach(o=>{o.disabled=true});
 if(k===x.a){b.classList.add('ok');cur.ok++}else{b.classList.add('no');box.querySelectorAll('.op').forEach(o=>{if(o.textContent===x.o[x.a])o.classList.add('ok')})}
 if(cur.done===cur.qs.length)$('#sc').textContent=`Kết quả: ${cur.ok}/${cur.qs.length} ${cur.ok>=9?'🌟 Xuất sắc!':cur.ok>=7?'👍 Tốt lắm!':'💪 Ôn lại công thức nhé!'}`;}
function openCloze(ns){let h=`<h2>✍️ Bài dạng đề Movers – ${title(ns)}</h2><div class="sub">Reading &amp; Writing Part 4: đọc đoạn văn, chọn từ đúng cho mỗi chỗ trống</div><div class="howto">Đọc cả đoạn trước, nhìn từ đứng trước và sau chỗ trống, áp dụng công thức ${title(ns)}. Chọn xong bấm <b>Chấm bài</b>.</div>`;
 let g=0;ns.forEach(n=>{const c=byN(n).c;let rows='';
  const tx=esc(c.text).replace(/\[([^\]]+)\]/g,(m,a)=>{g++;const o=a.split('|');rows+=`<div class="row" data-g="${g}" data-a="${o[0]}"><b>${g}</b>${shuffle(o).map(w=>`<button onclick="fill(${g},this)">${w}</button>`).join('')}</div>`;return `<span class="gap" id="g${g}">${g}</span>`});
  h+=`<div class="cz" style="margin-bottom:10px"><div class="ct">${esc(c.title)} <span class="tg" style="font-size:11px;color:#8a93a6">F${n}</span></div><div class="tx">${tx}</div>${rows}</div>`});
 h+=`<div class="score" id="sc"></div><div class="pfoot"><button class="btn" onclick="showAns()">👀 Xem đáp án</button><button class="btn g" onclick="grade()">✅ Chấm bài</button><button class="btn" onclick="openCloze([${ns}])">🔄 Làm lại</button><button class="btn y" onclick="openQuiz([${ns}])">📝 Trắc nghiệm</button><button class="btn dark" onclick="closeP()">Đóng</button></div>`;show(h)}
function rowsOf(){return [...document.querySelectorAll('#pn .row')]}
function wipe(r){r.querySelectorAll('button').forEach(b=>b.classList.remove('ok','no'));const s=document.getElementById('g'+r.dataset.g);s.classList.remove('ok','no');return s}
function fill(g,b){const r=b.parentNode;const s=wipe(r);r.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));s.textContent=b.textContent}
function grade(){const rs=rowsOf();const left=rs.filter(r=>!r.querySelector('.on')).length;if(left){alertMsg('Còn '+left+' chỗ trống chưa chọn');return}
 let ok=0;rs.forEach(r=>{const s=wipe(r);const b=r.querySelector('.on');const c=b.textContent===r.dataset.a?'ok':'no';if(c==='ok')ok++;b.classList.add(c);s.classList.add(c)});
 $('#sc').textContent=`Kết quả: ${ok}/${rs.length} ${ok===rs.length?'🌟 Hoàn hảo!':ok>=rs.length*0.7?'👍 Tốt lắm!':'💪 Xem lại công thức nhé!'}`}
function showAns(){rowsOf().forEach(r=>{wipe(r);r.querySelectorAll('button').forEach(b=>{if(b.textContent===r.dataset.a)b.classList.add('ok')})})}
function show(h){$('#pn').innerHTML=h;$('#ov').classList.add('on');$('#ov').scrollTop=0;document.body.style.overflow='hidden'}
function closeP(){$('#ov').classList.remove('on');document.body.style.overflow=''}
document.addEventListener('contextmenu',e=>{if(e.target.tagName!=='INPUT')e.preventDefault()});
document.addEventListener('copy',e=>{if(e.target.tagName!=='INPUT')e.preventDefault()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeP()});
$('#ov').addEventListener('click',e=>{if(e.target.id==='ov')closeP()});
$('#sr').addEventListener('input',e=>{q=e.target.value;render()});
document.querySelectorAll('.tab').forEach(t=>t.onclick=()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.remove('on'));t.classList.add('on');filt=t.dataset.g;render()});
$('#exp').onclick=()=>{const all=[...document.querySelectorAll('.it')];const open=all.some(x=>!x.classList.contains('o'));all.forEach(x=>x.classList.toggle('o',open));$('#exp').textContent=open?'➖ Thu gọn':'➕ Mở hết'};
render();upd();
"""

tabs = '<button class="tab on" data-g="all">Tất cả (' + str(N) + ')</button>' + "".join(
    f'<button class="tab" data-g="{k}">{v[0]}</button>' for k, v in G.items())
HTML = f"""<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>MOVERS FORMULAS – Peekaboo</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800&display=swap" rel="stylesheet">
<style>{CSS}</style></head><body><div class="wrap">
<div class="hd"><img src="logo.jpg" alt="Peekaboo"><div><h1>Movers Formulas</h1><p>{N} công thức Movers · bấm vào công thức để xem · mỗi công thức có trắc nghiệm 10 câu + bài dạng đề</p></div></div>
<div class="tools"><input id="sr" class="sr" placeholder="🔍 Tìm: past simple, because, F7…"><button id="exp" class="btn">➕ Mở hết</button><button id="mixbtn" class="btn" onclick="setMix(!mix)">🔀 Mix 2–3 công thức</button><a class="btn g" href="movers-formulas.pdf" download>⬇️ Tải PDF</a></div>
<div class="tabs">{tabs}</div>
<div id="mixbar" class="mixbar">Tick chọn 2–3 công thức · đã chọn <b id="mixn">0</b>/3 <button id="mixgo" class="btn y" onclick="openQuiz([...sel].sort((a,b)=>a-b))">📝 Trắc nghiệm Mix</button><button id="mixgo2" class="btn o" onclick="openCloze([...sel].sort((a,b)=>a-b))">✍️ Bài dạng đề Mix</button><button class="btn" onclick="setMix(false)">✕</button></div>
<div id="list"></div></div>
<div id="ov" class="ov"><div id="pn" class="pn"></div></div>
<div id="toast" style="position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#1d2433;color:#fff;padding:9px 16px;border-radius:20px;font-weight:800;opacity:0;transition:opacity .3s;pointer-events:none;z-index:60"></div>
<script>{JS.replace('__DATA__', DATA)}</script>
<script src="../lookup/lookup.js" defer></script>
</body></html>"""
open(os.path.join(OUT, "index.html"), "w").write(HTML)

# printable sheet for PDF
cards = ""
for f in items:
    g = G[f["g"]]
    rows = "".join(
        f'<div class="r"><b>{p["p"]}</b>' + (f'<span class="nt">{p["nt"]}</span>' if p["nt"] else "")
        + (f'<i>{p["e"]}</i>' if p["e"] else "") + (f'<span class="x">⚠ {p["x"]}</span>' if p["x"] else "") + "</div>"
        for p in f["p"])
    cards += f'<div class="card" style="border-top:5px solid {g[1]};background:{g[2]}"><div class="h"><span class="n" style="background:{g[1]}">F{f["n"]}</span>{f["t"]}<span class="u">{f["u"]}</span></div>{rows}</div>'
PRINT = f"""<!DOCTYPE html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800&display=swap" rel="stylesheet"><style>
@page{{size:A4;margin:12mm 10mm 14mm}}*{{box-sizing:border-box}}body{{margin:0;font-family:Nunito,Arial,sans-serif;color:#1d2433;font-size:11px}}
.top{{display:flex;align-items:center;gap:10px;border-bottom:3px solid #f5b301;padding-bottom:6px;margin-bottom:8px}}.top img{{height:36px}}.top h1{{margin:0;font-size:19px}}.top p{{margin:0;color:#667;font-size:11px}}
.grid{{columns:2;column-gap:8px}}.card{{-webkit-box-decoration-break:clone;box-decoration-break:clone;border-radius:9px;padding:7px 9px;margin-bottom:8px}}
.h{{break-after:avoid;font-weight:800;font-size:12.5px;display:flex;align-items:center;gap:6px;margin-bottom:4px}}.n{{color:#fff;border-radius:6px;padding:1px 6px;font-size:11px}}.u{{margin-left:auto;font-weight:400;font-size:9.5px;color:#667}}
.r{{break-inside:avoid;display:flex;flex-direction:column;background:#fff;border-radius:6px;padding:4px 7px;margin:3px 0}}.r .nt{{color:#4a5468;font-size:10px}}.r i{{color:#445;font-size:10.5px}}.r .x{{color:#c92a2a;font-size:10px}}
</style></head><body><div class="top"><img src="logo.jpg"><div><h1>MOVERS FORMULAS – Peekaboo English Center</h1><p>{N} công thức Movers · cấu trúc → ghi chú → ví dụ → ⚠ lỗi hay sai · luyện tập online: anhngupeekaboo.github.io/peekabooworksheets/movers-formulas/</p></div></div>
<div class="grid">{cards}</div></body></html>"""
with tempfile.TemporaryDirectory() as tmp:
    shutil.copy(os.path.join(OUT, "logo.jpg"), tmp)
    page = os.path.join(tmp, "print.html")
    open(page, "w").write(PRINT)
    subprocess.run(["node", "-e", """const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+process.argv[1],{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:process.argv[2],preferCSSPageSize:true,printBackground:true});await b.close()})()""",
                    page, os.path.join(OUT, "movers-formulas.pdf")], check=True)
print("ok", N, sum(len(i["q"]) for i in items), sum(i["c"]["n"] for i in items))
