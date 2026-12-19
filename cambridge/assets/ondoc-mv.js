/* ondoc-mv.js – Movers: answer directly on the exam page. Loaded after exam.js by cambridge/movers/index.html.
   Wraps EX.renderPart for practice/exam parts that carry part.mv; every other part is untouched.
   part.mv:
     'match' – L3: drag a line from each name to a letter on the picture (part.spots = {A:[x,y]} on images[0])
     'tick3' – L4: A/B/C boxes sit on each question picture (q.spots = [[x,y],[x,y],[x,y]] or part.spots)
     'paint' – L5: pick an ink and tap the object; write words straight on the picture (part.objs = {object:[x,y]})
     'pickw' – R&W 1: tap a word on the picture to write it into the chosen question (part.wspots = {word:[x,y]})
     'open'  – R&W 3: type each word straight into the gap of the story
     'row'   – R&W 4: the answer row sits under the text, like the paper; tap a word in the row
     'story' – R&W 5: each picture with its part of the story, its questions right under it (q.img, part.paras) */
(()=>{
const h=(t,a={},...c)=>{const e=document.createElement(t);for(const[k,v]of Object.entries(a)){if(k==='class')e.className=v;else if(k==='style')e.style.cssText=v;else if(k.startsWith('on'))e[k]=v;else if(v!==false&&v!=null)e.setAttribute(k,v===true?'':v)}e.append(...c.flat().filter(x=>x!=null));return e};
const NS='http://www.w3.org/2000/svg';
const COL={red:'#e53935',blue:'#1e66d0',green:'#2e9d48',yellow:'#ffd600',orange:'#ff8c1a',pink:'#ff7eb6',purple:'#8e44ad',brown:'#8d5a2b',black:'#222',grey:'#9e9e9e',gray:'#9e9e9e'};
const VI={red:'đỏ',blue:'xanh dương',green:'xanh lá',yellow:'vàng',orange:'cam',pink:'hồng',purple:'tím',brown:'nâu',black:'đen',grey:'xám',gray:'xám'};
const HINT={
 match:'👉 Kéo từ chấm tròn cạnh tên sang chữ cái trên tranh để nối (hoặc chạm tên rồi chạm chữ cái). Muốn đổi thì nối lại.',
 tick3:'👉 Bấm thẳng vào ô vuông dưới bức tranh đúng.',
 paint:'👉 Chọn màu mực rồi chạm vào đồ vật trên tranh để tô. Câu cần viết chữ thì gõ vào ô ngay trên tranh. Chọn 🧽 để xoá màu.',
 pickw:'👉 Chạm vào một câu, rồi chạm vào từ trên tranh để điền (hoặc tự gõ).',
 open:'👉 Gõ từ trong khung vào thẳng chỗ trống của câu chuyện.',
 row:'👉 Chọn từ đúng ngay ở dãy đáp án bên dưới đoạn văn.',
 story:'👉 Đọc từng đoạn cùng bức tranh, rồi làm các câu ngay bên dưới.'};
const toast=m=>PK.toast&&PK.toast(m);
const norm=s=>String(s==null?'':s).trim();
const R0=EX.renderPart;
/* render the shell (title, rubric, audio, images, transcript) with no items, then build our own items */
async function shell(V,part,mount,mode,over){
 const r=await R0(V,Object.assign({},part,{items:[],mv:null,story:null,bank:null,titleQ:null,text:'',type:over||'none'}),mount,mode);
 const card=r.card;card.classList.add('mv','mv-'+part.mv);
 card.querySelector('.rub').append(h('div',{class:'wc lhint'},HINT[part.mv]));
 const ts=card.querySelector('.tscript');const tb=ts&&ts.previousElementSibling;if(tb){tb.hidden=true;ts.hidden=true}
 const sheet=card.querySelector('.sheet');const panel=card.querySelector('.apanel');panel&&(panel.innerHTML='');
 return {r,card,sheet,panel,tb,ts,pgs:[...card.querySelectorAll('.pg')]}}
function startFlow(S,items,mode){
 const {card,tb,ts}=S;
 if(mode==='practice'&&items.length){const fm=h('div',{style:'margin-top:14px'});
  if(tb)tb.before(fm);else card.append(fm);
  PK.flow(fm,items,{allowBlank:false,onStage:s=>{if(tb){tb.hidden=s!=='final';if(s!=='final')ts.hidden=true}}})}
 return {items,manual:null,card,showT:()=>{if(tb)tb.hidden=false}}}
const fbEl=(q,key,ex)=>{const f=h('div',{class:'fb',hidden:true});f.innerHTML='<b>Câu '+q.no+':</b> <span class="k">'+key+'</span>'+(ex?'<br>'+ex:'');return f};

EX.renderPart=async(V,part,mount,mode)=>{
 const m=part.mv;
 if(m==='match')return match(V,part,mount,mode);
 if(m==='paint')return paint(V,part,mount,mode);
 if(m==='row')return row(V,part,mount,mode);
 if(m==='open')part=Object.assign({},part,{open:true});
 const r=await R0(V,part,mount,mode);
 if(!m)return r;
 const card=r.card;card.classList.add('mv','mv-'+m);
 if(HINT[m])card.querySelector('.rub').append(h('div',{class:'wc lhint'},HINT[m]));
 if(m==='tick3')tick3(part,r);
 if(m==='pickw')pickw(part,r);
 if(m==='story')story(part,r);
 if(m==='open')card.querySelectorAll('.czin input').forEach((inp,k)=>{const q=part.items.filter(x=>!x.example)[k];if(q)inp.style.width=Math.max(5,String([].concat(q.answer)[0]).length*.75+2)+'em'});
 return r};

/* ---------- L3: drag lines name → letter ---------- */
async function match(V,part,mount,mode){
 const S=await shell(V,part,mount,mode);const {card,sheet,pgs}=S;
 const pg=pgs[0];sheet.style.gridTemplateColumns='1fr';const NP=part.nspots;
 const board=h('div',{class:'mvboard'+(NP?' onpic':'')});const col=h('div',{class:'mvnames'});
 pg.parentElement.before(board);if(!NP)board.append(col);board.append(pg.parentElement);
 const svg=document.createElementNS(NS,'svg');svg.setAttribute('class','mvsvg');board.append(svg);
 const ex=part.items.find(q=>q.example);const qs=part.items.filter(q=>!q.example);
 const spots={};Object.entries(part.spots||{}).forEach(([L,[x,y]])=>{const d=h('span',{class:'mvspot'+(ex&&ex.answer===L?' ex':''),style:'left:'+x+'%;top:'+y+'%'});d.dataset.l=L;pg.append(d);spots[L]=d});
 const rows=[];
 const mkRow=(q)=>{const dot=h('span',{class:'mvdot'});const b=h('button',{type:'button',class:'mvname'+(q.example?' ex':'')},h('span',{class:'t'},q.text),dot);
  const at=NP&&NP[q.text];if(at){b.classList.add('pin');b.style.left=at[0]+'%';b.style.top=at[1]+'%';pg.append(b)}else col.append(b);return {b,dot}};
 const cen=el=>{const R=el.getBoundingClientRect(),B=board.getBoundingClientRect();return [R.left+R.width/2-B.left,R.top+R.height/2-B.top]};
 const mkLine=cls=>{const l=document.createElementNS(NS,'line');l.setAttribute('class','ml '+(cls||''));svg.append(l);return l};
 const put=(l,a,b)=>{l.setAttribute('x1',a[0]);l.setAttribute('y1',a[1]);l.setAttribute('x2',b[0]);l.setAttribute('y2',b[1])};
 const redraw=()=>{const B=board.getBoundingClientRect();svg.setAttribute('width',B.width);svg.setAttribute('height',B.height);svg.setAttribute('viewBox','0 0 '+B.width+' '+B.height);rows.forEach(r=>r.draw())};
 if(ex){const {dot}=mkRow(ex);const l=mkLine('ex');rows.push({draw:()=>spots[ex.answer]&&put(l,cen(dot),cen(spots[ex.answer]))})}
 const items=[];let active=null,drag=null,dl=null;
 const setActive=c=>{active=c;items.forEach(i=>i.row.b.classList.toggle('on',i===c));board.classList.toggle('picking',!!c)};
 const near=(x,y)=>{let best=null,bd=1e9;Object.entries(spots).forEach(([L,d])=>{if(ex&&L===ex.answer)return;const [sx,sy]=cen(d);const dd=Math.hypot(sx-x,sy-y);if(dd<bd){bd=dd;best=L}});return bd<Math.max(40,pg.offsetWidth*.08)?best:null};
 const pick=(it,L)=>{items.forEach(o=>{if(o!==it&&o.sel===L&&!o.locked){o.sel=null;o.line.setAttribute('class','ml')}});it.sel=L;it.row.b.classList.remove('bad');it.line.setAttribute('class','ml');redraw()};
 qs.forEach(q=>{
  const row=mkRow(q);const line=mkLine();const kl=mkLine('key');kl.style.display='none';
  const fb=fbEl(q,q.answer,q.ex);
  const it={q,row,line,sel:null,ok:false,locked:false,el:row.b,
   draw:()=>{if(it.sel&&spots[it.sel]){put(line,cen(row.dot),cen(spots[it.sel]));line.style.display=''}else line.style.display='none';
    if(kl.style.display!=='none'&&spots[q.answer])put(kl,cen(row.dot),cen(spots[q.answer]))},
   answered:()=>it.sel!=null,correct:()=>it.sel===q.answer,focus:()=>{row.b.scrollIntoView({block:'center'});setActive(it)},
   mark:ok=>{row.b.classList.toggle('ok',ok);row.b.classList.toggle('bad',!ok);line.setAttribute('class','ml '+(ok?'ok':'bad'))},
   lock:b=>{it.locked=b;if(b&&active===it)setActive(null)},
   retry:()=>{row.b.classList.remove('bad');it.sel=null;line.setAttribute('class','ml');redraw()},
   reveal:()=>{if(!it.ok){kl.style.display=''}fb.hidden=false;redraw()},
   reset:()=>{it.ok=false;it.locked=false;it.sel=null;row.b.classList.remove('ok','bad');line.setAttribute('class','ml');kl.style.display='none';fb.hidden=true;redraw()}};
  it.fb=fb;rows.push(it);items.push(it);
  row.b.onclick=e=>{e.stopPropagation();if(it.locked)return;setActive(active===it&&!NP?null:it)};
  const start=e=>{if(it.locked)return;e.preventDefault();setActive(it);drag=it;dl=dl||mkLine('drag');dl.style.display='';const B=board.getBoundingClientRect();put(dl,cen(row.dot),[e.clientX-B.left,e.clientY-B.top])};
  row.dot.addEventListener('pointerdown',start);if(NP)row.b.addEventListener('pointerdown',start)});
 board.addEventListener('pointermove',e=>{if(!drag)return;const B=board.getBoundingClientRect();put(dl,cen(drag.row.dot),[e.clientX-B.left,e.clientY-B.top])});
 const end=e=>{if(!drag)return;const B=board.getBoundingClientRect();const L=near(e.clientX-B.left,e.clientY-B.top);dl.style.display='none';if(L){pick(drag,L);setActive(null)}drag=null};
 window.addEventListener('pointerup',end);
 pg.addEventListener('click',e=>{if(!active||active.locked)return;const B=board.getBoundingClientRect();const L=near(e.clientX-B.left,e.clientY-B.top);if(!L)return toast('Chạm gần chữ cái trên tranh nhé!');pick(active,L);setActive(null)});
 const fbs=h('div',{class:'odfb mvfb'});board.after(fbs);items.forEach(i=>fbs.append(i.fb));
 const img=pg.querySelector('img');img&&img.addEventListener('load',redraw);
 new ResizeObserver(redraw).observe(board);setTimeout(redraw,50);
 return startFlow(S,items,mode)}

/* ---------- L4: A/B/C boxes on the pictures ---------- */
function tick3(part,r){
 const qs=part.items.filter(q=>!q.example);
 r.card.querySelectorAll('.apanel > .qa').forEach(box=>{
  const im=box.querySelector('.qimg');if(!im)return;
  const n=+(box.querySelector('.qn')||{}).textContent||0;const q=part.items.find(x=>(x.example?0:x.no)===n);
  const fig=h('div',{class:'mvfig'});im.replaceWith(fig);fig.append(im);
  const sp=(q&&q.spots)||part.spots||[[29,88],[62,88],[95,88]];
  if(q&&q.example){const k='ABC'.indexOf(q.answer);const s=sp[k];if(s)fig.append(h('span',{class:'mvtick ex',style:'left:'+s[0]+'%;top:'+s[1]+'%'},'✓'));
   const ex=box.querySelector(':scope > div:last-child');ex&&ex.remove();return}
  const btns=[...box.querySelectorAll('.ch button')];
  btns.forEach((b,k)=>{const s=sp[k];if(!s)return;b.classList.add('mvtick');b.dataset.l=b.textContent;b.title=b.textContent;b.style.left=s[0]+'%';b.style.top=s[1]+'%';fig.append(b)});
  const ch=box.querySelector('.ch');ch&&ch.remove()});
 const its=r.items;its.forEach(it=>{const box=it.el;const btns=[...box.querySelectorAll('.mvtick')];
  const clr=()=>btns.forEach(b=>b.classList.remove('ok','bad'));const m=it.mark,rt=it.retry,rs=it.reset;
  it.mark=ok=>{m(ok);clr();const s=btns.find(b=>b.getAttribute('aria-pressed')==='true');s&&s.classList.add(ok?'ok':'bad')};
  it.retry=()=>{rt();clr()};it.reset=()=>{rs();clr()}})}

/* ---------- L5: paint + write on the picture ---------- */
async function paint(V,part,mount,mode){
 const S=await shell(V,part,mount,mode);const {sheet,pgs}=S;sheet.style.gridTemplateColumns='1fr';
 const pg=pgs[0];const ex=part.items.find(q=>q.example);const qs=part.items.filter(q=>!q.example);
 const exObj=part.exObj,exCol=part.exColour;let ink=null,map={};
 const pal=h('div',{class:'odpal mvpal'},h('span',{class:'wc'},'Màu mực: '));
 const sw=[...(part.colours||Object.keys(COL)),'erase'].map(c=>{const b=h('button',{type:'button',class:'odsw'+(c==='erase'?' er':''),title:c==='erase'?'Xoá màu':c+' – '+(VI[c]||c),'aria-label':c,'aria-pressed':'false',style:c==='erase'?'':'background:'+(COL[c]||c)},c==='erase'?'🧽':'');
  b.onclick=()=>{ink=c;sw.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));lab.textContent=c==='erase'?'đang xoá':(c+' ('+(VI[c]||c)+')')};return b});
 const lab=h('b',{class:'odink'},'chưa chọn');pal.append(...sw,h('span',{class:'wc'},' → '),lab);sheet.before(pal);
 const writeObjs=new Set(qs.filter(q=>q.write).map(q=>q.object));if(part.exWrite)writeObjs.add(exObj);
 const spots={};
 Object.entries(part.objs||{}).forEach(([o,[x,y]])=>{if(writeObjs.has(o))return;const s=h('span',{class:'mvspot2'+(o===exObj?' ex':''),style:'left:'+x+'%;top:'+y+'%'});pg.append(s);spots[o]=s});
 if(part.exWrite&&part.objs[exObj]){const [x,y]=part.objs[exObj];pg.append(h('span',{class:'mvw ex',style:'left:'+x+'%;top:'+y+'%'},part.exWrite))}
 const draw=()=>Object.entries(spots).forEach(([o,s])=>{const c=map[o];s.style.background=c?(COL[c]||c):'';s.classList.toggle('on',!!c)});
 const items=[];
 const base=o=>o.split('|')[0];
 const colourOk=o=>items.some(i=>i.ok&&i.q.object===base(o)&&i.q.colour);
 pg.addEventListener('click',e=>{
  if(e.target.closest('.mvw'))return;
  if(items.length&&items.every(i=>i.locked))return;
  const R=pg.getBoundingClientRect();const x=(e.clientX-R.left)/R.width*100,y=(e.clientY-R.top)/R.height*100;
  let best=null,bd=1e9;Object.entries(spots).forEach(([o,s])=>{const d=Math.hypot(parseFloat(s.style.left)-x,(parseFloat(s.style.top)-y)*R.height/R.width);if(d<bd){bd=d;best=o}});
  if(!best||bd>9)return toast('Chạm đúng vào đồ vật cần tô nhé!');
  if(best===exObj)return toast('Đồ vật này là ví dụ, đã tô sẵn rồi.');
  if(colourOk(best)&&items.some(i=>i.locked&&i.q.object===base(best)))return toast('Chỗ này đã đúng rồi.');
  if(!ink)return toast('Hãy chọn màu mực trước nhé!');
  if(ink==='erase')delete map[best];else map[best]=ink;spots[best].classList.remove('ok','bad');draw()});
 const fbs=h('div',{class:'odfb'});sheet.after(fbs);
 const nCol=()=>Object.keys(map).filter(o=>o!==exObj).length;
 const colQs=qs.filter(q=>q.colour);
 qs.forEach(q=>{
  const fb=fbEl(q,q.keyText,q.ex);fbs.append(fb);
  if(q.write){const at=(part.objs||{})[q.object]||[50,50];
   const inp=PK.mkGap(Math.max(5,String(q.write[0]).length*.75+2));inp.setAttribute('aria-label','Câu '+q.no+': viết chữ');
   const w=h('span',{class:'mvw',style:'left:'+at[0]+'%;top:'+at[1]+'%'},h('small',{},'✎'),inp);pg.append(w);
   const g=PK.gapItem(inp,{a:q.write,ex:' '},{});
   const it={q,ok:false,locked:false,el:w,answered:()=>g.answered(),correct:()=>g.correct(),focus:()=>{w.scrollIntoView({block:'center'});inp.focus()},
    mark:ok=>{g.mark&&g.mark(ok);w.classList.toggle('ok',ok);w.classList.toggle('bad',!ok)},lock:b=>{it.locked=b;g.lock(b)},
    retry:()=>{g.retry();w.classList.remove('bad')},reveal:()=>{g.reveal&&g.reveal();fb.hidden=false},
    reset:()=>{it.ok=false;it.locked=false;g.reset();w.classList.remove('ok','bad');fb.hidden=true}};
   items.push(it);return}
  const k=colQs.indexOf(q);
  const it={q,ok:false,locked:false,checked:false,el:pg,
   answered:()=>nCol()>k,correct:()=>Object.entries(map).some(([o,c])=>base(o)===q.object&&c===q.colour),focus:()=>pg.scrollIntoView({block:'center'}),
   mark:()=>{it.checked=true;refresh()},lock:b=>{it.locked=b},
   retry:()=>{Object.keys(map).forEach(o=>{if(o!==exObj&&!colourOk(o))delete map[o]});draw();refresh()},
   reveal:()=>{const s=spots[q.object]||spots[q.object+'|2'];if(s){s.classList.add('key');s.dataset.n=q.no;s.style.boxShadow='0 0 0 4px #fff,0 0 0 8px '+(COL[q.colour]||q.colour)}fb.hidden=false},
   reset:()=>{it.ok=false;it.locked=false;it.checked=false;map={};if(exObj&&exCol)map[exObj]=exCol;draw();
    Object.values(spots).forEach(s=>{s.classList.remove('ok','bad','key');s.style.boxShadow='';delete s.dataset.n});fb.hidden=true}};
  items.push(it)});
 const refresh=()=>Object.entries(spots).forEach(([o,s])=>{s.classList.remove('ok','bad');if(o===exObj||!map[o]||!items.some(i=>i.checked))return;
  s.classList.add(items.some(i=>i.q.object===base(o)&&i.q.colour===map[o]&&i.ok)?'ok':'bad')});
 if(exObj&&exCol)map[exObj]=exCol;draw();
 return startFlow(S,items,mode)}

/* ---------- R&W 1: tap a word on the picture ---------- */
function pickw(part,r){
 const pg=r.card.querySelector('.pg');if(!pg||!part.wspots)return;
 r.card.querySelector('.sheet').style.gridTemplateColumns='1fr';r.card.querySelector('.pages').classList.add('mvtop');
 let cur=null;const inps=[...r.card.querySelectorAll('.apanel .qa:not(.ex0) input')];
 inps.forEach(i=>i.addEventListener('focus',()=>{cur=i;inps.forEach(x=>x.closest('.qa').classList.toggle('cur',x===i))}));
 const marks={};
 const tag=()=>{Object.values(marks).forEach(m=>m.textContent='');inps.forEach((i,k)=>{const v=norm(i.value).toLowerCase().replace(/^(a|an|the) /,'');const w=Object.keys(part.wspots).find(w=>w.toLowerCase()===v);if(w&&marks[w])marks[w].textContent+=(marks[w].textContent?',':'')+(k+1)})};
 Object.entries(part.wspots).forEach(([w,[x,y]])=>{const b=h('button',{type:'button',class:'mvword'+(part.exWord===w?' ex':''),style:'left:'+x+'%;top:'+y+'%',title:w},h('span',{class:'n'}));marks[w]=b.firstChild;
  b.onclick=()=>{if(part.exWord===w)return toast('Từ này dùng cho ví dụ rồi.');const t=cur||inps.find(i=>!i.value&&!i.disabled);if(!t||t.disabled)return toast('Chạm vào một câu trước nhé!');
   t.value=w;t.dispatchEvent(new Event('input',{bubbles:true}));tag();
   const nx=inps[inps.indexOf(t)+1];if(nx&&!nx.disabled&&!nx.value)nx.focus();else t.focus()};pg.append(b)});
 inps.forEach(i=>i.addEventListener('input',tag))}

/* ---------- R&W 4: answer row under the text ---------- */
async function row(V,part,mount,mode){
 const S=await shell(V,part,mount,mode);const {sheet,panel}=S;sheet.style.gridTemplateColumns='1fr';
 const box=h('div',{class:'cloze mvrow'});panel.append(box);
 if(part.heading)box.append(h('h3',{class:'czh'},part.heading));
 const body=h('div',{class:'czt'});box.append(body);
 const tbl=h('div',{class:'mvopts'});box.append(tbl);const fbs=h('div',{class:'czfb'});panel.append(fbs);
 const by=Object.fromEntries(part.items.map(q=>[q.no,q]));
 body.innerHTML=part.text.replace(/\[\[(\d+)\]\]/g,(m,n)=>'<span class="czslot" data-n="'+n+'"></span>');
 const items=[];
 const ex=part.items.find(q=>q.example);
 if(ex&&ex.options){const r=h('div',{class:'mvorow ex'},h('span',{class:'qn'},'Ví dụ'));ex.options.forEach(o=>r.append(h('span',{class:'mvopt'+(o===ex.answer?' on':'')},o)));tbl.append(r)}
 body.querySelectorAll('.czslot').forEach(sl=>{
  const q=by[+sl.dataset.n];if(!q)return;
  if(q.example){sl.replaceWith(h('span',{class:'czex'},[].concat(q.answer)[0]));return}
  const gap=h('span',{class:'mvgap'},h('small',{},String(q.no)),h('span',{class:'gv'},'……'));sl.replaceWith(gap);
  const r=h('div',{class:'mvorow'},h('span',{class:'qn'},String(q.no)));tbl.append(r);
  let sel=null;const btns=q.options.map(o=>{const b=h('button',{type:'button',class:'mvopt','aria-pressed':'false'},o);b.onclick=()=>{if(b.disabled)return;sel=o;show()};r.append(b);return b});
  const show=()=>{btns.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===sel)));gap.querySelector('.gv').textContent=sel||'……';gap.classList.toggle('set',!!sel)};
  gap.onclick=()=>{r.scrollIntoView({block:'center',behavior:'smooth'});r.classList.add('flash');setTimeout(()=>r.classList.remove('flash'),900)};
  const fb=h('div',{class:'fb',hidden:true});fb.innerHTML='<b>'+q.no+'.</b> <span class="k">'+q.answer+'</span>'+(q.why?' – '+q.why:'');fbs.append(fb);
  const it={ok:false,locked:false,el:r,answered:()=>sel!=null,correct:()=>sel===q.answer,focus:()=>btns[0].focus(),
   mark:ok=>{[gap,r].forEach(e=>{e.classList.toggle('ok',ok);e.classList.toggle('bad',!ok)})},
   lock:b=>{it.locked=b;btns.forEach(x=>x.disabled=b)},
   retry:()=>{[gap,r].forEach(e=>e.classList.remove('bad'));sel=null;show()},
   reveal:()=>{fb.hidden=false;btns.forEach(b=>{b.classList.toggle('right',b.textContent===q.answer);b.classList.toggle('wrong',b.textContent===sel&&sel!==q.answer)})},
   reset:()=>{it.ok=false;sel=null;show();btns.forEach(b=>{b.disabled=false;b.classList.remove('right','wrong')});[gap,r].forEach(e=>e.classList.remove('ok','bad'));fb.hidden=true}};
  items.push(it)});
 return startFlow(S,items,mode)}

/* ---------- R&W 5: picture + its text + its questions ---------- */
function story(part,r){
 const card=r.card;const st=card.querySelector('.story');const pages=card.querySelector('.pages');const panel=card.querySelector('.apanel');
 if(!st||!pages)return;
 const pgs=[...pages.querySelectorAll('.pg')];
 const paras=part.paras||(part.story||'').split(/<br\s*\/?>\s*<br\s*\/?>/i);
 const boxes=[...panel.querySelectorAll(':scope > .qa')];
 const wrap=h('div',{class:'mvstory'});st.after(wrap);
 const hd=st.querySelector('.czh');hd&&wrap.append(hd);
 const n=Math.max(pgs.length,1);
 const blocks=[...Array(n)].map((_,i)=>{const b=h('div',{class:'mvblk'});const top=h('div',{class:'mvtop2'});if(pgs[i])top.append(pgs[i]);
  const tx=h('div',{class:'mvtx'});tx.innerHTML=pgs.length>1?(paras[i]||''):paras.join('<br><br>');top.append(tx);
  const qd=h('div',{class:'mvqs'});b.append(top,qd);wrap.append(b);return qd});
 if(pgs.length>1&&paras.length>pgs.length){const extra=paras.slice(pgs.length).join('<br><br>');wrap.lastChild.querySelector('.mvtx').innerHTML+='<br><br>'+extra}
 boxes.forEach((bx,i)=>{const q=part.items[i];blocks[Math.min(q&&q.img!=null?q.img:n-1,n-1)].append(bx)});
 st.remove();card.querySelector('.sheet').classList.add('mvgone')}
})();
