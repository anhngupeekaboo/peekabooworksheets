"""Build pet-formulas/index.html, and pet-formulas.pdf when --pdf is given.
Usage: python3 pet-formulas/_src/build.py [--pdf]"""
import json, os, re, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
from data import F, FORMULAS

G = {"gram": ("Ngữ pháp", "#1f6feb", "#e8f0fe"), "vocab": ("Từ & cụm từ", "#7048e8", "#f0ebff")}
ROW = {f["n"]: f for f in F}




def read_full():
    """full.txt → {row number: [(detail, example)]}. '#n' opens a row, '--- unit' an entry, '>>' its example."""
    with open(os.path.join(HERE, "full.txt"), encoding="utf-8") as fh:
        text = fh.read()
    rows = {}
    for block in re.split(r"(?m)^#(?=\d)", text)[1:]:
        n, _, body = block.partition("\n")
        entries = re.split(r"(?m)^---.*\n", body)[1:]
        rows[int(n)] = [tuple(x.strip() for x in (e.split("\n>> ", 1) + [""])[:2]) for e in entries]
    return rows


FULL = read_full()
assert sorted(FULL) == sorted(ROW)
items = []
for n, (title, group, secs) in enumerate(FORMULAS, 1):
    pts, quiz, tasks, full = [], [], [], []
    for k, (s, head) in enumerate(secs):
        row = ROW[s]
        part, task_title, text = row["task"]
        gaps = re.findall(r"\{[^}]+\}" if part == 5 else r"\[[^\]]+\]", text)
        assert len(row["quiz"]) == 10 and len(gaps) == 6, s
        assert all(len(set(q)) == 4 for q in row["quiz"]), s
        assert part == 6 or all(len(set(g.split("|"))) == 4 for g in gaps), s
        pts += [{"h": head if i == 0 else "", "p": a, "nt": b, "e": c, "x": d}
                for i, (a, b, c, d) in enumerate(row["pts"])]
        quiz += [{"q": q[0], "o": list(q[1:]), "a": 0, "s": k} for q in row["quiz"]]
        full += [{"h": head if i == 0 else "", "d": d, "e": e} for i, (d, e) in enumerate(FULL[s])]
        tasks.append({"part": part, "title": task_title, "text": text})
    rows = sorted(s for s, _ in secs)
    where = "Số trong giáo án: " + ", ".join(map(str, rows)) if len(rows) > 1 else ""
    items.append({"n": n, "t": title, "g": group, "u": where, "p": pts, "q": quiz, "c": tasks, "full": full})
assert sorted(s for _, _, secs in FORMULAS for s, _ in secs) == sorted(ROW)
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
.sh{font-weight:800;font-size:14px;margin:12px 0 4px}
.acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.full{margin-top:8px}.full summary{cursor:pointer;font-weight:800;font-size:14px;color:#1f6feb;padding:6px 0}
.fr{white-space:pre-line;border:1px solid #e3e7ef;border-radius:8px;padding:7px 10px;margin:6px 0;font-size:13.5px;line-height:1.45;overflow-wrap:anywhere}.fr i{display:block;color:#445;margin-top:4px}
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
.gap{display:inline-flex;align-items:center;gap:3px}.gap sup{font-size:10px;color:#8a93a6;font-weight:800}
.gap input{width:92px;border:0;border-bottom:2px solid #1f6feb;background:#eef4ff;border-radius:6px 6px 0 0;padding:2px 6px;font:inherit;font-size:15px;text-align:center;outline:none;-webkit-user-select:text;user-select:text}
.gap input.ok{border-color:#2b8a3e;background:#e9f7ec}.gap input.no{border-color:#c92a2a;background:#fff5f5}
.ans{color:#2b8a3e;font-size:12.5px;font-weight:800}
.score{font-size:18px;font-weight:800;margin:10px 0;text-align:center}
.pfoot{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:10px}
.howto{font-size:13px;color:#4a5468;background:#fffbea;border-radius:10px;padding:8px 10px;margin-bottom:8px}
.gap select{border:0;border-bottom:2px solid #1f6feb;background:#eef4ff;border-radius:6px 6px 0 0;padding:4px 4px;font:inherit;font-size:15px;color:#1d2433;max-width:100%}
.gap select.ok{border-color:#2b8a3e;background:#e9f7ec}.gap select.no{border-color:#c92a2a;background:#fff5f5}
@media print{body{display:none}}
"""

JS = r"""
const D=__DATA__;const G=D.G;let filt='all',q='',mix=false;const sel=new Set();
const $=s=>document.querySelector(s);const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d')}
function render(){const L=$('#list');let h='';const nq=norm(q.trim());
 D.F.forEach(f=>{if(filt!=='all'&&f.g!==filt)return;
  const txt=norm('f'+f.n+' '+f.t+' '+f.u+' '+f.p.map(p=>p.h+' '+p.p+' '+p.nt+' '+p.e).join(' ')+' '+f.full.map(x=>x.d+' '+x.e).join(' '));
  if(nq&&!txt.includes(nq))return;const g=G[f.g];
  h+=`<div class="it" id="f${f.n}"><div class="ih" onclick="tog(${f.n},event)"><input type="checkbox" class="ck" ${sel.has(f.n)?'checked':''} onclick="pick(${f.n},this,event)"><span class="n" style="background:${g[1]}">${lb(f.n)}</span><span class="ttl">${esc(f.t)}</span><span class="chip" style="color:${g[1]};background:${g[2]}">${g[0]}</span><span class="ar">▸</span></div><div class="ib">${f.u?`<div class="u" style="margin-bottom:4px">📍 ${esc(f.u)}</div>`:''}`+
  f.p.map(p=>`${p.h?`<div class="sh">${esc(p.h)}</div>`:''}<div class="pat"><div class="p">${esc(p.p)}</div>${p.nt?`<div class="nt">${esc(p.nt)}</div>`:''}${p.e?`<div class="e">${esc(p.e)}</div>`:''}${p.x?`<div class="x">⚠ ${esc(p.x)}</div>`:''}</div>`).join('')+
  `<details class="full"><summary>📖 Xem đầy đủ nội dung trong giáo án (${f.full.length} mục)</summary>${f.full.map(x=>`${x.h?`<div class="sh">${esc(x.h)}</div>`:''}<div class="fr">${esc(x.d)}${x.e?`<i>${esc(x.e)}</i>`:''}</div>`).join('')}</details><div class="acts"><button class="btn y" onclick="openQuiz([${f.n}])">📝 Trắc nghiệm 10 câu</button><button class="btn o" onclick="openCloze([${f.n}])">✍️ Bài dạng đề PET</button></div></div></div>`});
 L.innerHTML=h||'<div class="empty">Không tìm thấy công thức nào.</div>';
 document.body.classList.toggle('mix',mix);}
function tog(n,e){if(e.target.classList.contains('ck'))return;if(mix){const c=document.querySelector('#f'+n+' .ck');c.checked=!c.checked;pick(n,c,e);return}document.getElementById('f'+n).classList.toggle('o')}
function pick(n,el,e){e.stopPropagation();if(el.checked){if(sel.size>=3){el.checked=false;alertMsg('Chọn tối đa 3 công thức');return}sel.add(n)}else sel.delete(n);upd()}
function upd(){$('#mixn').textContent=sel.size;$('#mixgo').disabled=$('#mixgo2').disabled=sel.size<2}
function alertMsg(t){const m=$('#toast');m.textContent=t;m.style.opacity=1;setTimeout(()=>m.style.opacity=0,1600)}
function setMix(on){mix=on;$('#mixbar').classList.toggle('on',on);$('#mixbtn').classList.toggle('dark',on);if(!on){sel.clear()}upd();render()}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function byN(n){return D.F.find(f=>f.n===n)}
function lb(n){return 'F'+n}
function title(ns){return ns.map(lb).join(' + ')}
// k questions spread evenly over the sections of a formula
function take(f,k){const by=[];shuffle(f.q).forEach(x=>(by[x.s]=by[x.s]||[]).push(x));const out=[];for(let i=0;out.length<k;i++)shuffle(by).forEach(b=>{if(b[i]&&out.length<k)out.push(b[i])});return shuffle(out)}
const exI={};
let cur=null;
function openQuiz(ns){let qs=[];
 if(ns.length===1)qs=take(byN(ns[0]),10).map(x=>({...x,f:ns[0]}));
 else{const per=Math.floor(10/ns.length);let rest=10-per*ns.length;ns.forEach((n,i)=>{const k=per+(i<rest?1:0);qs=qs.concat(take(byN(n),k).map(x=>({...x,f:n})))});qs=shuffle(qs)}
 cur={qs,done:0,ok:0};
 let h=`<h2>📝 Trắc nghiệm – ${title(ns)}</h2><div class="sub">${ns.map(n=>esc(byN(n).t)).join(' · ')} · bấm chọn đáp án, máy chấm ngay</div>`;
 qs.forEach((x,i)=>{const ord=shuffle(x.o.map((o,k)=>[o,k]));h+=`<div class="qq" id="q${i}"><div class="qt">${i+1}. ${esc(x.q)} ${ns.length>1?`<span class="tg">${lb(x.f)}</span>`:''}</div>`+ord.map(([o,k])=>`<button class="op" onclick="ans(${i},${k},this)">${esc(o)}</button>`).join('')+'</div>'});
 h+=`<div class="score" id="sc"></div><div class="pfoot"><button class="btn" onclick="openQuiz([${ns}])">🔄 Làm lại 10 câu</button><button class="btn o" onclick="openCloze([${ns}])">✍️ Bài dạng đề</button><button class="btn dark" onclick="closeP()">Đóng</button></div>`;
 show(h)}
function ans(i,k,b){const box=document.getElementById('q'+i);if(box.dataset.d)return;box.dataset.d=1;const x=cur.qs[i];cur.done++;
 box.querySelectorAll('.op').forEach(o=>{o.disabled=true});
 if(k===x.a){b.classList.add('ok');cur.ok++}else{b.classList.add('no');box.querySelectorAll('.op').forEach(o=>{if(o.textContent===x.o[x.a])o.classList.add('ok')})}
 if(cur.done===cur.qs.length)$('#sc').textContent=`Kết quả: ${cur.ok}/${cur.qs.length} ${cur.ok>=9?'🌟 Xuất sắc!':cur.ok>=7?'👍 Tốt lắm!':'💪 Ôn lại công thức nhé!'}`;}
const HOW={5:'chọn 1 trong 4 đáp án cho mỗi chỗ trống',6:'mỗi chỗ trống gõ MỘT từ'};
function gapHTML(a,part,g){if(part===6)return `<span class="gap"><sup>${g}</sup><input data-a="${a}" aria-label="Chỗ trống ${g}" autocomplete="off" autocapitalize="off" spellcheck="false"></span>`;
 const o=a.split('|');return `<span class="gap"><sup>${g}</sup><select data-a="${o[0]}" aria-label="Chỗ trống ${g}"><option value="">chọn…</option>${shuffle(o).map(x=>`<option>${x}</option>`).join('')}</select></span>`}
function openCloze(ns,nx){if(nx)ns.forEach(n=>exI[n]=((exI[n]||0)+1)%byN(n).c.length);
 const task=n=>byN(n).c[exI[n]||0];const parts=[...new Set(ns.map(n=>task(n).part))].sort();
 let h=`<h2>✍️ Bài dạng đề PET – ${title(ns)}</h2><div class="sub">${parts.map(p=>`Reading Part ${p}: ${HOW[p]}`).join(' · ')}</div><div class="howto">Đọc cả đoạn trước, nhìn từ đứng trước và sau chỗ trống, áp dụng công thức ${title(ns)}. Làm xong bấm <b>Chấm bài</b>.</div>`;
 let g=0;ns.forEach(n=>{const c=task(n);h+=`<div class="cz" style="margin-bottom:10px"><div class="ct">${esc(c.title)} <span class="tg" style="font-size:11px;color:#8a93a6">${lb(n)} · Reading Part ${c.part}</span></div>`+
  esc(c.text).replace(c.part===6?/\[([^\]]+)\]/g:/\{([^}]+)\}/g,(m,a)=>gapHTML(a,c.part,++g))+'</div>'});
 h+=`<div class="score" id="sc"></div><div class="pfoot">${ns.some(n=>byN(n).c.length>1)?`<button class="btn" onclick="openCloze([${ns}],1)">🔄 Bài khác</button>`:''}<button class="btn" onclick="showAns()">👀 Xem đáp án</button><button class="btn g" onclick="grade()">✅ Chấm bài</button><button class="btn y" onclick="openQuiz([${ns}])">📝 Trắc nghiệm</button><button class="btn dark" onclick="closeP()">Đóng</button></div>`;show(h)}
function clean(s){return s.trim().toLowerCase().replace(/[’`]/g,"'").replace(/[.,!?]$/,'')}
function grade(){let ok=0,all=0;document.querySelectorAll('.gap input,.gap select').forEach(i=>{all++;const as=i.dataset.a.split('/').map(clean);const v=clean(i.value);i.classList.remove('ok','no');if(as.includes(v)){i.classList.add('ok');ok++}else i.classList.add('no')});$('#sc').textContent=`Kết quả: ${ok}/${all} ${ok===all?'🌟 Hoàn hảo!':ok>=all*0.7?'👍 Tốt lắm!':'💪 Xem lại công thức nhé!'}`}
function showAns(){document.querySelectorAll('.gap').forEach(s=>{const i=s.querySelector('input,select');if(!s.querySelector('.ans')){const a=document.createElement('span');a.className='ans';a.textContent='('+i.dataset.a.replace(/\//g,' / ')+')';s.appendChild(a)}})}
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

tabs = '<button class="tab on" data-g="all">Tất cả</button>' + "".join(
    f'<button class="tab" data-g="{k}">{v[0]}</button>' for k, v in G.items())
HTML = f"""<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>PET FORMULAS – Peekaboo</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800&display=swap" rel="stylesheet">
<style>{CSS}</style></head><body><div class="wrap">
<div class="hd"><img src="logo.jpg" alt="Peekaboo"><div><h1>PET Formulas</h1><p>13 công thức PET · bấm vào công thức để xem · mỗi công thức có trắc nghiệm 10 câu + bài dạng đề</p></div></div>
<div class="tools"><input id="sr" class="sr" placeholder="🔍 Tìm: past perfect, although, F9…"><button id="exp" class="btn">➕ Mở hết</button><button id="mixbtn" class="btn" onclick="setMix(!mix)">🔀 Mix 2–3 công thức</button><a class="btn g" href="pet-formulas.pdf" download>⬇️ Tải PDF</a></div>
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
        (f'<div class="s">{p["h"]}</div>' if p["h"] else "") + f'<div class="r"><b>{p["p"]}</b>' + (f'<span class="nt">{p["nt"]}</span>' if p["nt"] else "")
        + (f'<i>{p["e"]}</i>' if p["e"] else "") + (f'<span class="x">⚠ {p["x"]}</span>' if p["x"] else "") + "</div>"
        for p in f["p"])
    cards += f'<div class="card" style="border-top:5px solid {g[1]};background:{g[2]}"><div class="h"><span class="n" style="background:{g[1]}">F{f["n"]}</span>{f["t"]}<span class="u">{f["u"]}</span></div>{rows}</div>'
full_cards = ""
for f in items:
    g = G[f["g"]]
    rows = "".join((f'<div class="s">{x["h"]}</div>' if x["h"] else "")
                   + f'<div class="r full">{x["d"]}' + (f'<i>{x["e"]}</i>' if x["e"] else "") + "</div>" for x in f["full"])
    full_cards += f'<div class="card" style="border-top:5px solid {g[1]};background:{g[2]}"><div class="h"><span class="n" style="background:{g[1]}">F{f["n"]}</span>{f["t"]}</div>{rows}</div>'
PRINT = f"""<!DOCTYPE html><html><head><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;700;800&display=swap" rel="stylesheet"><style>
@page{{size:A4;margin:9mm 9mm 10mm}}*{{box-sizing:border-box}}body{{margin:0;font-family:Nunito,Arial,sans-serif;color:#1d2433;font-size:11px}}
.top{{display:flex;align-items:center;gap:10px;border-bottom:3px solid #f5b301;padding-bottom:6px;margin-bottom:8px}}.top img{{height:36px}}.top h1{{margin:0;font-size:19px}}.top p{{margin:0;color:#667;font-size:11px}}
h2{{font-size:14px;margin:4px 0 8px}}.p2{{break-before:page}}.r.full{{display:block;white-space:pre-line;font-size:10px}}.r.full i{{display:block;font-size:10px;margin-top:2px}}.grid{{columns:2;column-gap:8px}}.card{{-webkit-box-decoration-break:clone;box-decoration-break:clone;border-radius:9px;padding:7px 9px;margin-bottom:8px}}
.h{{break-after:avoid;break-inside:avoid;font-weight:800;font-size:12.5px;display:flex;align-items:center;gap:6px;margin-bottom:4px}}.n{{color:#fff;border-radius:6px;padding:1px 6px;font-size:11px}}.u{{margin-left:auto;flex:none;max-width:38%;text-align:right;font-weight:400;font-size:9.5px;color:#667}}
.s{{font-weight:800;font-size:11px;margin:5px 0 2px;break-after:avoid}}.r{{break-inside:avoid;display:flex;flex-direction:column;background:#fff;border-radius:6px;padding:3px 7px;margin:2px 0}}.r .nt{{color:#4a5468;font-size:10px}}.r i{{color:#445;font-size:10.5px}}.r .x{{color:#c92a2a;font-size:10px}}
.wm{{position:fixed;left:50%;top:50%;width:62%;opacity:.08;transform:translate(-50%,-50%) rotate(-20deg);z-index:20}}
</style></head><body><img class="wm" src="logo.jpg"><div class="top"><img src="logo.jpg"><div><h1>PET FORMULAS – Peekaboo English Center</h1><p>13 công thức PET · cấu trúc → ghi chú → ví dụ → ⚠ lỗi hay sai · luyện tập online: anhngupeekaboo.github.io/peekabooworksheets/pet-formulas/</p></div></div>
<h2>Phần 1 · Tóm tắt 13 công thức</h2><div class="grid">{cards}</div><h2 class="p2">Phần 2 · Nội dung đầy đủ trong giáo án</h2><div class="grid">{full_cards}</div></body></html>"""
if "--pdf" in sys.argv:
    with tempfile.TemporaryDirectory() as tmp:
        src = os.path.join(tmp, "print.html")
        with open(src, "w", encoding="utf-8") as fh:
            fh.write(PRINT.replace('src="logo.jpg"', f'src="file://{OUT}/logo.jpg"'))
        subprocess.run(["node", "-e", """
const {chromium} = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + process.argv[1], {waitUntil: 'load'});
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({path: process.argv[2], preferCSSPageSize: true, printBackground: true});
  await b.close();
})();""", src, os.path.join(OUT, "pet-formulas.pdf")], check=True)
print("ok", len(items), sum(len(i["q"]) for i in items), sum(len(i["c"]) for i in items))
