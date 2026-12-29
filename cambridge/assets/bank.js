/* Peekaboo exam bank – one link per test
   Modes: #/present (teacher slides + countdown) · #/k1 (check each question) · #/k2 (whole test → retry → review)
   Needs peek.js (PK) and exam.js (EX.Vault).                                                     */
(function(){
const h=PK.h,$=PK.$;
const B=window.BANK={};
let V,T,BASE,OPT;
/* mascot Boo theo dạng bài (theme/boo, vẽ bằng tools/theme/boo.py) */
const BOO=document.currentScript.src.replace(/cambridge\/assets\/[^\/]*$/,'theme/boo/');
const booOf=p=>({lines:'match',form:'write',pics:'photo',colour:'colour',tickx:'tick',yesno:'wink',spell:'spell',story:'read',lookwrite:'photo',match:'match',pmatch:'match',defs:'idea',abc:'chat',dialogue:'chat',cloze:'spell',sentences:'pirate',write:'mail'})[p.type]||(p.paper==='Listening'?'listen':({R1:'sign',R2:'pairs',R3:'news'})[p.code]||'read');
const url=n=>V.url(BASE+n);
const MODES={present:'🎬 Class Mode',k1:'✍️ Practice Mode'};
const LET='ABCDEFGHIJKL';
const COL={red:'#e53935',blue:'#1e66d0',green:'#2e9d48',yellow:'#ffd600',orange:'#ff8c1a',pink:'#ff7eb6',purple:'#8e44ad',brown:'#8d5a2b',black:'#222',grey:'#9e9e9e'};

const MAU={red:'đỏ',blue:'xanh dương',green:'xanh lá',yellow:'vàng',orange:'cam',pink:'hồng',purple:'tím',brown:'nâu',black:'đen',grey:'xám'};
/* ---------------- item wrapper ----------------
 core: {answered(), correct(), lock(b), clear(), showKey(), hideKey(), focus(), markUI(ok)}
 returns the interface used by PK.flow plus check button for Kiểu 1 */
function wrap(box,core,keyHTML,exHTML,fbHost){
 const fb=h('div',{class:'fb',hidden:true});fb.innerHTML='<span class="k">✔ Answer: '+keyHTML+'</span>'+(exHTML?'<div class="why">'+exHTML+'</div>':'');
 (fbHost||box).append(fb);
 const fbm=h('img',{class:'fbm',alt:'',hidden:true});fb.prepend(fbm);
 /* Placement Test: lay() = bé đã làm gì, nap(v) = điền lại vào đề, dung = giá trị đúng */
 const it={ok:false,locked:false,el:box,fb,lay:core.lay||(()=>null),nap:v=>{if(v!=null&&v!==''&&core.nap)core.nap(v)},dung:core.dung,chu:core.chu,core,
  answered:core.answered,correct:core.correct,focus:()=>{box.scrollIntoView({behavior:'smooth',block:'center'});core.focus&&core.focus()},
  mark:ok=>{box.classList.toggle('ok',ok);box.classList.toggle('bad',!ok);core.markUI&&core.markUI(ok);fbm.src=BOO+(ok?'cheer':'thinking')+'.png';fbm.hidden=false},
  lock:b=>{it.locked=b;core.lock(b)},
  retry:()=>{box.classList.remove('bad');core.clear()},
  reveal:()=>{core.showKey();fb.hidden=false},
  reset:()=>{it.ok=false;it.locked=false;core.lock(false);core.clear();core.hideKey&&core.hideKey();box.classList.remove('ok','bad','shown');fb.hidden=true;fbm.hidden=true;if(it.ck)it.ck.hidden=false}};
 return it}
/* choice buttons */
function picker(host,labels,opt={}){
 const wrapEl=h('div',{class:'ch'+(opt.cls?' '+opt.cls:'')});let sel=null;
 const btns=labels.map((l,i)=>{const v=opt.values?opt.values[i]:l;const b=h('button',{type:'button','aria-pressed':'false'});b.innerHTML=l;b.dataset.v=v;
  b.onclick=()=>{if(b.disabled)return;sel=v;btns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));opt.onPick&&opt.onPick(v)};return b});
 wrapEl.append(...btns);host.append(wrapEl);
 return {el:wrapEl,btns,get:()=>sel,set:v=>{sel=v;btns.forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.v===v)))},
  lay:()=>sel,nap:v=>{const b=btns.find(x=>x.dataset.v===v);b&&b.click()},
  answered:()=>sel!=null,lock:b=>btns.forEach(x=>x.disabled=b),clear:()=>{sel=null;btns.forEach(x=>x.setAttribute('aria-pressed','false'))},
  showKey:a=>btns.forEach(x=>{x.classList.toggle('right',x.dataset.v===a);x.classList.toggle('wrong',x.dataset.v===sel&&sel!==a)}),
  hideKey:()=>btns.forEach(x=>x.classList.remove('right','wrong')),focus:()=>btns[0]&&btns[0].focus()}}
/* text input */
function field(host,answers,width){
 const inp=PK.mkGap(width||Math.max(6,String(answers[0]).length*0.62+3));host.append(inp);
 const tag=h('span',{class:'ans',hidden:true});inp.after(tag);
 inp.addEventListener('focus',()=>{B.lastInput=inp});
 return {inp,lay:()=>inp.value.trim(),nap:v=>{inp.value=v},dung:answers[0],answered:()=>inp.value.trim()!=='',correct:()=>PK.match(inp.value,answers),lock:b=>inp.disabled=b,
  clear:()=>{inp.value='';inp.classList.remove('ok','bad','shown');tag.hidden=true},
  markUI:ok=>{inp.classList.toggle('ok',ok);inp.classList.toggle('bad',!ok)},
  showKey:()=>{if(!PK.match(inp.value,answers)){inp.classList.remove('bad');if(!inp.value.trim()){inp.value=answers[0];inp.classList.add('shown')}else{tag.textContent='✔ '+answers[0];tag.hidden=false}}},
  hideKey:()=>{tag.hidden=true;inp.classList.remove('shown')},focus:()=>inp.focus()}}
const qn=(n,ex)=>h('span',{class:'qn'+(ex?' ex':'')},ex?'0':String(n));
const rub=t=>{const r=h('div',{class:'rub'});r.innerHTML='<p><b>'+t+'</b></p>';return r};
async function img(src,cls,alt){const i=h('img',{class:cls||'',alt:alt||'',draggable:'false'});i.src=await url(src);return i}
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');

/* ---------------- part renderers ---------------- */
const R={};
R.lines=async(p,c)=>{
 const items=[];const NS='http://www.w3.org/2000/svg';
 const pg=h('div',{class:'pic lines'});pg.append(await img(p.img,'','Listening Part 1'));c.append(pg);
 const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('class','lsvg');pg.append(svg);
 const pos=Object.fromEntries(p.people.map(m=>[m.id,m.p]));const nm=Object.fromEntries(p.names.map(n=>[n.t,n.p]));
 const mk=(a,b,cls,col)=>{const l=document.createElementNS(NS,'line');l.setAttribute('x1',a[0]);l.setAttribute('y1',a[1]);l.setAttribute('x2',b[0]);l.setAttribute('y2',b[1]);l.setAttribute('class',cls);l.setAttribute('vector-effect','non-scaling-stroke');if(col)l.style.setProperty('--c',col);svg.append(l);return l};
 const line=(a,b,cls,col)=>{const g=[mk(a,b,'llh'),mk(a,b,'ll '+(cls||''),col)];return {remove:()=>g.forEach(x=>x.remove())}};
 const LCOL=['#e53935','#1e66d0','#8e24aa','#ef6c00','#00897b','#c2185b','#3949ab'];let ci=0;
 line(nm[p.example.name],pos[p.example.person],'exl');
 let active=null;const ctl={};
 const setActive=x=>{active=x;Object.values(ctl).forEach(o=>o.btn.classList.toggle('on',o===x));pg.classList.toggle('picking',!!x)};
 p.people.forEach(m=>{if(m.id===p.example.person)return;
  const d=h('button',{type:'button',class:'ldot','aria-label':'Person in the picture',style:'left:'+m.p[0]+'%;top:'+m.p[1]+'%'});
  d.onclick=()=>{if(!active)return PK.toast('Tap a name first!');active.pick(m.id)};pg.append(d)});
 p.names.forEach(n=>{
  const btn=h('button',{type:'button',class:'lname',style:'left:'+n.p[0]+'%;top:'+n.p[1]+'%'},n.t);pg.append(btn);
  if(n.t===p.example.name){btn.disabled=true;btn.classList.add('ex');return}
  let sel=null,ln=null,kl=null,locked=false;const col=LCOL[ci++%LCOL.length];btn.style.setProperty('--c',col);
  const o={btn,sel:()=>sel,draw:cls=>{ln&&ln.remove();ln=sel?line(n.p,pos[sel],cls,col):null;btn.classList.toggle('lin',!!sel)},
   pick:id=>{Object.values(ctl).forEach(x=>{if(x!==o&&x.sel()===id&&!x.locked())x.clear()});sel=id;o.draw();setActive(null)},
   clear:()=>{sel=null;o.draw()},locked:()=>locked};
  ctl[n.t]=o;btn.onclick=()=>{if(locked)return;setActive(o)};
  const q=p.items.find(i=>i.name===n.t);if(!q)return;
  const it=wrap(btn,{lay:()=>sel,nap:v=>{if(pos[v])o.pick(v)},dung:q.answer,chu:v=>{const z=p.items.find(i=>i.answer===v);return z?'bé nối vào người của '+z.name:'bé nối vào người khác trong tranh'},answered:()=>sel!=null,correct:()=>sel===q.answer,
   lock:b=>{locked=b;if(b&&active===o)setActive(null)},clear:()=>{o.clear()},
   markUI:ok=>{o.draw(ok?'ok':'bad')},
   showKey:()=>{kl&&kl.remove();if(sel!==q.answer)kl=line(n.p,pos[q.answer],'key');else o.draw('ok')},
   hideKey:()=>{kl&&kl.remove();kl=null},focus:()=>setActive(o)},'<b>'+q.no+'.</b> '+q.key,q.ex,null);
  it.no=q.no;it.label=n.t;items.push(it)});
 const thua=p.names.filter(n=>ctl[n.t]&&!p.items.some(i=>i.name===n.t)).map(n=>n.t); // tên thừa trong đề
 c.layThem=()=>thua.map(n=>ctl[n].sel());c.napThem=v=>thua.forEach((n,i)=>v[i]&&pos[v[i]]&&ctl[n].pick(v[i]));
 items.sort((a,b)=>a.no-b.no);
 const list=h('div',{class:'fbl'});c.append(h('p',{class:'wc'},'👉 Tap a name, then tap the pink dot on the right person. Tap the name again to change. '+(p.extra||'')),list);
 items.forEach(it=>{const row=h('div',{class:'qa'},h('div',{class:'row'},qn(it.no),h('b',{},it.label)));list.append(row);row.append(it.fb);it.el=row;it.ckHost=row.querySelector('.row')});
 // keep box colour on the name button and on the row
 items.forEach(it=>{const m=it.mark;it.mark=ok=>{m(ok);it.el.classList.toggle('ok',ok);it.el.classList.toggle('bad',!ok)};const r=it.reset;it.reset=()=>{r();it.el.classList.remove('ok','bad')};const rt=it.retry;it.retry=()=>{rt();it.el.classList.remove('bad')}});
 return items};

R.form=async(p,c)=>{
 const items=[];
 let g=c;if(p.img){g=h('div',{class:'two'});c.append(g);g.append(h('div',{class:'pic'},await img(p.img)))}
 const f=h('div',{class:'form'+(p.img?'':' notes')});g.append(f);
 if(p.heading)f.append(h('h3',{class:'fh'},p.heading));
 (p.examples||(p.example?[p.example]:[])).forEach(e=>f.append(h('div',{class:'qa ex0'},h('div',{class:'row'},qn(0,1),h('span',{class:'lab'},e.label),h('b',{class:'exa'},e.answer)))));
 p.items.forEach(q=>{const row=h('div',{class:'row'},qn(q.no),h('span',{class:'lab'},q.label));const box=h('div',{class:'qa'},row);f.append(box);
  const fl=h('span',{class:'fl'});if(q.before)fl.append(q.before+' ');row.append(fl);const x=field(fl,q.answer,Math.max(7,q.answer[0].length*0.7+3));if(q.after)fl.append(' '+q.after);
  const it=wrap(box,x,q.answer[0],q.ex);it.no=q.no;it.ckHost=row;items.push(it)});
 return items};

R.match=async(p,c)=>{
 const items=[];
 const og=h('div',{class:'optgrid'});c.append(og);
 for(const o of p.options)og.append(h('figure',{class:'ofig'},await img(o.img,'',o.t),h('figcaption',{},h('b',{},o.L))));
 const list=h('div',{class:'mlist'});c.append(list);
 const letters=p.options.map(o=>o.L);
 const tx=Object.fromEntries(p.options.map(o=>[o.L,o.t]));
 for(const pe of p.people){
  const ex=pe.name===p.example.name;const q=p.items.find(i=>i.name===pe.name);
  const head=h('div',{class:'row'},ex?qn(0,1):qn(q.no),await img(pe.img,'face',pe.name),h('b',{class:'nm'},pe.name));
  const box=h('div',{class:'qa'+(ex?' ex0':'')},head);list.append(box);
  if(ex){head.append(h('span',{class:'exbox'},p.example.answer));continue}
  const pk=picker(head,letters.filter(l=>l!==p.example.answer));
  const it=wrap(box,{lay:pk.lay,nap:pk.nap,btns:pk.btns,answered:pk.answered,correct:()=>pk.get()===q.answer,lock:pk.lock,clear:pk.clear,showKey:()=>pk.showKey(q.answer),hideKey:pk.hideKey,focus:pk.focus},q.answer+' – '+tx[q.answer],q.ex);
  it.no=q.no;it.ckHost=head;items.push(it)}
 return items};

R.pics=async(p,c)=>{
 const items=[];
 const one=async(q,ex)=>{
  const box=h('div',{class:'qa pqx'+(ex?' ex0':'')});c.append(box);
  const head=h('div',{class:'row'},qn(q.no,ex),h('b',{class:'qtext'},q.q));box.append(head);
  const fig=h('div',{class:'p3'},await img(q.img,'',q.q));box.append(fig);
  const bar=h('div',{class:'abc'});box.append(bar);
  if(ex){['A','B','C'].forEach(L=>bar.append(h('span',{class:'tick'+(L===q.answer?' on':'')},L,' ',L===q.answer?'✓':'')));return}
  const pk=picker(bar,['A','B','C'],{cls:'abc3'});
  const it=wrap(box,{lay:pk.lay,nap:pk.nap,btns:pk.btns,answered:pk.answered,correct:()=>pk.get()===q.answer,lock:pk.lock,clear:pk.clear,showKey:()=>pk.showKey(q.answer),hideKey:pk.hideKey,focus:pk.focus},q.answer+' – '+q.opts['ABC'.indexOf(q.answer)],q.ex);
  it.no=q.no;it.ckHost=head;items.push(it)};
 if(p.example)await one(Object.assign({no:0},p.example),true);
 for(const q of p.items)await one(q,false);
 return items};

const pencil=c=>'<svg viewBox="0 0 24 70" aria-hidden="true"><path d="M4 16h16v44H4z" fill="'+c+'"/><path d="M8 16v44" stroke="rgba(255,255,255,.4)" stroke-width="2.5"/><path d="M4 16 12 1l8 15z" fill="#f6d7a8"/><path d="M9.3 6h5.4L12 1z" fill="'+c+'"/><rect x="4" y="58" width="16" height="10" rx="2.5" fill="#ff9eb5"/></svg>';
R.colour=async(p,c)=>{
 const items=[];
 const g=h('div',{class:'two cpart'});c.append(g);
 const left=h('div',{class:'cleft'});g.append(left);
 let tool=null;const pens=h('div',{class:'pens'});
 const tools=p.colours.map(k=>{const b=h('button',{type:'button',class:'pen',title:k,'aria-label':k});b.innerHTML=pencil(COL[k])+'<small>'+k+'</small>';b.dataset.t=k;return b});
 const wb=h('button',{type:'button',class:'pen wtool',title:'Write'});wb.innerHTML=pencil('#555')+'<small>✍️ write</small>';wb.dataset.t='write';
 const eb=h('button',{type:'button',class:'pen etool',title:'Eraser'});eb.innerHTML='<span class="eraser"></span><small>eraser</small>';eb.dataset.t='erase';
 const all=[...tools,wb,eb];all.forEach(b=>{b.onclick=()=>{tool=tool===b.dataset.t?null:b.dataset.t;all.forEach(x=>x.classList.toggle('on',x.dataset.t===tool));pg.classList.toggle('tooling',!!tool);pg.dataset.tool=tool||''}});
 pens.append(...all);
 const pg=h('div',{class:'pic cpic'},await img(p.img));
 left.append(h('p',{class:'wc'},'👉 Pick a coloured pencil, then tap an object to colour it. Pick ✍️ write, then tap the place to type a word.'),pens,pg);
 const ex=h('span',{class:'cfill ex',style:'left:'+p.exObj.p[0]+'%;top:'+p.exObj.p[1]+'%;--c:'+COL[p.exObj.t]});pg.append(ex);
 const st={},spot={},lockd=new Set();
 const paint=id=>{const sp=spot[id],v=st[id];sp.style.removeProperty('--c');sp.classList.remove('filled','wrote');sp.inp.hidden=true;
  if(v&&v.c){sp.style.setProperty('--c',COL[v.c]);sp.classList.add('filled')}
  if(v&&v.w!=null){sp.classList.add('wrote');sp.inp.hidden=false;if(sp.inp.value!==v.w)sp.inp.value=v.w}};
 p.objects.forEach(o=>{const sp=h('button',{type:'button',class:'cspot',style:'left:'+o.p[0]+'%;top:'+o.p[1]+'%','aria-label':'Object '+o.id},h('i',{},o.id));
  const inp=h('input',{class:'cw',type:'text',autocomplete:'off',spellcheck:'false',hidden:true,style:'left:'+o.p[0]+'%;top:'+o.p[1]+'%'});sp.inp=inp;
  inp.oninput=()=>{st[o.id]={w:inp.value};};inp.onclick=e=>e.stopPropagation();
  sp.onclick=()=>{if(lockd.has(o.id))return;if(!tool)return PK.toast('Pick a pencil or ✍️ write first!');
   if(tool==='erase'){delete st[o.id];inp.value=''}
   else if(tool==='write'){st[o.id]={w:(st[o.id]&&st[o.id].w)||''};paint(o.id);inp.focus();return}
   else st[o.id]={c:tool};
   paint(o.id)};
  spot[o.id]=sp;pg.append(sp,inp)});
 const list=h('div',{class:'form'});g.append(list);
 list.append(h('div',{class:'qa ex0'},h('div',{class:'row'},qn(0,1),h('span',{},p.example))));
 const nC=()=>Object.values(st).filter(v=>v.c).length,nW=()=>Object.values(st).filter(v=>v.w&&v.w.trim()).length;
 let kc=0,kw=0;
 p.items.forEach(q=>{
  const rank=q.colour?++kc:++kw;
  const head=h('div',{class:'row'},qn(q.no),h('span',{class:'wc'},q.colour?'🖍️ Listen and colour':'✍️ Listen and write'));
  const box=h('div',{class:'qa'},head);list.append(box);
  let key=null;const sp=spot[q.obj];
  const core={lay:()=>{const v=st[q.obj];return !v?null:v.c?'c:'+v.c:v.w&&v.w.trim()?'w:'+v.w.trim():null},nap:v=>{st[q.obj]=v[0]==='c'?{c:v.slice(2)}:{w:v.slice(2)};paint(q.obj)},
   dung:q.colour?'c:'+q.colour:'w:'+q.write[0],chu:v=>v[0]==='c'?'bé tô '+(MAU[v.slice(2)]||v.slice(2)):'bé viết '+v.slice(2),
   answered:()=>q.colour?nC()>=rank:nW()>=rank,
   correct:()=>{const v=st[q.obj];return !!v&&(q.colour?v.c===q.colour:PK.match(v.w||'',q.write))},
   lock:b=>{b?lockd.add(q.obj):lockd.delete(q.obj);sp.inp.disabled=b},
   clear:()=>{if(!lockd.has(q.obj)){delete st[q.obj];sp.inp.value='';paint(q.obj)}sp.classList.remove('ok','bad')},
   markUI:ok=>{sp.classList.toggle('ok',ok);sp.classList.toggle('bad',!ok)},
   showKey:()=>{if(core.correct())return;key=h('span',{class:'ckey',style:'left:'+sp.style.left+';top:'+sp.style.top+(q.colour?';--c:'+COL[q.colour]:'')},q.colour?'':q.write[0]);if(!q.colour)key.classList.add('txt');pg.append(key)},
   hideKey:()=>{key&&key.remove();key=null},focus:()=>pg.scrollIntoView({behavior:'smooth',block:'center'})};
  const it=wrap(box,core,'('+q.obj+') '+q.key,q.ex);it.no=q.no;it.ckHost=head;items.push(it)});
 const ngoai=p.objects.filter(o=>!p.items.some(q=>q.obj===o.id)).map(o=>o.id); // vật không nằm trong câu hỏi
 c.layThem=()=>ngoai.map(k=>st[k]||null);c.napThem=v=>ngoai.forEach((k,i)=>{if(v[i]){st[k]=v[i];paint(k)}});
 c.resetHook=()=>{Object.keys(st).forEach(k=>delete st[k]);p.objects.forEach(o=>{spot[o.id].inp.value='';paint(o.id)})};
 return items};

R.defs=async(p,c)=>{
 const items=[];
 const bank=h('div',{class:'wbank'});c.append(bank);
 p.words.forEach(w=>{const b=h('button',{type:'button',class:'wchip'+(w===p.example.answer?' used':'')},w);
  bank.append(b)});
 const list=h('div',{class:'dlist'});c.append(list);
 list.append(h('div',{class:'qa ex0'},h('div',{class:'row'},qn(0,1),h('span',{class:'dt'},p.example.text),h('b',{class:'exa'},p.example.answer))));
 p.items.forEach(q=>{const row=h('div',{class:'row'},qn(q.no),h('span',{class:'dt'},q.text));const box=h('div',{class:'qa'},row);list.append(box);
  const x=field(row,q.answer,10);const it=wrap(box,x,q.answer[0],q.ex);it.no=q.no;it.ckHost=row;items.push(it)});
 wordDrag(c,bank);
 return items};
/* word box: drag a word into a gap, or tap the word and then the gap (or the gap first) */
function wordDrag(c,bank){
 const chips=[...bank.querySelectorAll('.wchip:not(.used)')];chips.forEach(b=>{b.dataset.v=b.lastChild.textContent;b.style.touchAction='none';
  b.addEventListener('click',e=>{const i=B.lastInput;if(!b.moved&&i&&!i.disabled&&!i.value&&c.contains(i)&&!c.classList.contains('picking')){e.stopImmediatePropagation();i.value=b.dataset.v;B.lastInput=null;dc.refresh()}})});
 const inputs=[...c.querySelectorAll('input')].filter(i=>!bank.contains(i)&&/^(text|)$/.test(i.getAttribute('type')||''));
 const slots=inputs.map(i=>({el:i,get:()=>i.value,drop:v=>{if(i.disabled)return;inputs.forEach(o=>{if(o!==i&&!o.disabled&&o.value===v)o.value=''});i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));dc.refresh()}}));
 const dc=dragChips(c,chips,slots);c.addEventListener('input',()=>dc.refresh())}

/* drag (mouse/touch) or tap-to-pick, then drop on a slot */
function dragChips(root,chips,slots){
 let pick=null;
 const setPick=c=>{pick=c;chips.forEach(x=>x.classList.toggle('on',x===c));root.classList.toggle('picking',!!c)};
 chips.forEach(ch=>{
  ch.addEventListener('click',()=>{if(ch.moved){ch.moved=false;return}setPick(pick===ch?null:ch)});
  ch.addEventListener('pointerdown',e=>{if(e.button)return;const x0=e.clientX,y0=e.clientY;let gh=null;
   const mv=ev=>{if(!gh&&Math.hypot(ev.clientX-x0,ev.clientY-y0)<8)return;
    if(!gh){gh=ch.cloneNode(true);gh.classList.add('ghost');document.body.append(gh);ch.moved=true}
    ev.preventDefault();gh.style.left=ev.clientX+'px';gh.style.top=ev.clientY+'px';
    if(ev.clientY<90)scrollBy(0,-14);else if(ev.clientY>innerHeight-70)scrollBy(0,14);
    slots.forEach(s=>s.el.classList.remove('over'));const t=document.elementFromPoint(ev.clientX,ev.clientY);const s=t&&slots.find(z=>z.el.contains(t));s&&s.el.classList.add('over')};
   const up=ev=>{document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);slots.forEach(s=>s.el.classList.remove('over'));
    if(!gh)return;gh.remove();const t=document.elementFromPoint(ev.clientX,ev.clientY);const s=t&&slots.find(z=>z.el.contains(t));if(s)s.drop(ch.dataset.v);setPick(null)};
   document.addEventListener('pointermove',mv,{passive:false});document.addEventListener('pointerup',up)})});
 slots.forEach(s=>s.el.addEventListener('click',()=>{if(pick){s.drop(pick.dataset.v);setPick(null)}}));
 return {refresh:()=>{const used=new Set(slots.map(s=>s.get()).filter(Boolean));chips.forEach(c=>c.classList.toggle('used',used.has(c.dataset.v)))}}}
R.dialogue=async(p,c)=>{
 const items=[];
 const g=h('div',{class:'two'});c.append(g);
 const left=h('div',{});g.append(left);
 left.append(h('div',{class:'pic'},await img(p.img)));
 const T=Object.fromEntries(p.options);
 const ob=h('div',{class:'optbox dd'});const mixed=p.items.some(q=>q.aby);left.append(h('p',{class:'wc'},'👉 Drag an answer (A–H) into '+(mixed?'the empty box':p.B+'\'s box')+'. Or tap an answer, then tap the box.'),ob);
 const chips=[];
 p.options.forEach(([L,t])=>{if(L===p.example.answer){ob.append(h('div',{class:'dchip used ex'},h('b',{},L),h('span',{},t+' (Example)')));return}
  const ch=h('div',{class:'dchip',role:'button',tabindex:'0'},h('b',{},L),h('span',{},t));ch.dataset.v=L;chips.push(ch);ob.append(ch)});
 const conv=h('div',{class:'conv'});g.append(conv);
 const say=(who,txt,cls)=>{const d=h('div',{class:'bsay '+cls},h('span',{class:'av'},who[0]),h('div',{},h('small',{},who),h('div',{class:'bub'},txt)));return d};
 const exb=h('div',{class:'qa ex0'},h('div',{class:'row'},qn(0,1),h('b',{},'Example')),say(p.A,p.example.q,'a'),say(p.B,h('span',{},h('b',{class:'exa'},p.example.answer),' '+T[p.example.answer]),'b'));conv.append(exb);
 const slots=[];let dc;
 p.items.forEach(q=>{
  const box=h('div',{class:'qa'});conv.append(box);
  const head=h('div',{class:'row'},qn(q.no));box.append(head);
  const qb=q.qby||p.A,ab=q.aby||p.B;  // some conversations swap who asks and who answers
  box.append(say(qb,q.q,qb===p.A?'a':'b'));
  const ans=h('div',{class:'bub drop'});box.append(say(ab,ans,ab===p.B?'b':'a'));
  if(q.after)box.append(say(qb,q.after,qb===p.A?'a':'b'));
  let sel=null,locked=false;
  const show=()=>{ans.innerHTML=sel?'<b class="exa">'+sel+'</b> '+esc(T[sel]):'<span class="wc">⬇ Drop the answer here</span>';ans.classList.toggle('full',!!sel)};show();
  const slot={el:ans,get:()=>sel,drop:v=>{if(locked)return;slots.forEach(z=>{if(z!==slot&&z.get()===v)z.take()});sel=v;show();dc.refresh()},take:()=>{if(!locked){sel=null;show()}}};slots.push(slot);
  const core={lay:()=>sel,nap:v=>slot.drop(v),dung:q.answer,chu:v=>v+' – '+T[v],o:ans,answered:()=>sel!=null,correct:()=>sel===q.answer,lock:b=>{locked=b;ans.classList.toggle('locked',b)},clear:()=>{sel=null;show();dc.refresh()},
   showKey:()=>{if(sel!==q.answer){ans.innerHTML=(sel?'<s>'+sel+'</s> ':'')+'<b class="exa">'+q.answer+'</b> '+esc(T[q.answer])}},hideKey:show,focus:()=>ans.scrollIntoView({behavior:'smooth',block:'center'})};
  const it=wrap(box,core,q.answer+' – '+T[q.answer],q.ex);
  it.no=q.no;it.ckHost=head;items.push(it)});
 dc=dragChips(c,chips,slots);
 return items};

/* Movers R2: each answer has its own three options A/B/C */
R.abc=async(p,c)=>{
 const items=[];
 const g=h('div',{class:'two'});c.append(g);
 g.append(h('div',{class:'pic'},await img(p.img)));
 const conv=h('div',{class:'conv'});g.append(conv);
 const say=(who,txt,cls)=>h('div',{class:'bsay '+cls},h('span',{class:'av'},who[0]),h('div',{},h('small',{},who),h('div',{class:'bub'},txt)));
 const side=w=>w===p.A?'a':'b';
 const ex=p.example,exb=h('div',{class:'qa ex0'},h('div',{class:'row'},qn(0,1),h('b',{},'Example')));conv.append(exb);
 exb.append(say(ex.qby||p.A,ex.q,side(ex.qby||p.A)));
 const exo=h('div',{class:'ch col'});ex.opts.forEach((o,i)=>exo.append(h('button',{type:'button',disabled:true,'aria-pressed':String('ABC'[i]===ex.answer),html:'<b>'+'ABC'[i]+'</b> '+esc(o)})));
 exb.append(say(ex.aby||p.B,'',side(ex.aby||p.B)),exo);
 p.items.forEach(q=>{
  const box=h('div',{class:'qa'});conv.append(box);
  const head=h('div',{class:'row'},qn(q.no));box.append(head);
  const qb=q.qby||p.A,ab=q.aby||p.B;
  box.append(say(qb,q.q,side(qb)),say(ab,h('span',{class:'wc'},'Choose A, B or C:'),side(ab)));
  const pk=picker(box,q.opts.map((o,i)=>'<b>'+'ABC'[i]+'</b> '+esc(o)),{cls:'col',values:['A','B','C']});
  const it=wrap(box,{lay:pk.lay,nap:pk.nap,btns:pk.btns,answered:pk.answered,correct:()=>pk.get()===q.answer,lock:pk.lock,clear:pk.clear,showKey:()=>pk.showKey(q.answer),hideKey:pk.hideKey,focus:pk.focus},q.answer+' – '+esc(q.opts['ABC'.indexOf(q.answer)]),q.ex);
  it.no=q.no;it.ckHost=head;items.push(it)});
 return items};
/* Movers R6: look at the picture – complete sentences, answer questions, write your own sentences */
R.lookwrite=async(p,c)=>{
 const items=[];const imgs={};for(const q of p.items)if(q.img&&!imgs[q.img])imgs[q.img]=await img(q.img);
 c.append(h('div',{class:'pic mid'},await img(p.img)));
 c.append(h('h4',{},'Examples'));
 p.examples.forEach(e=>c.append(h('div',{class:'qa ex0'},h('div',{class:'row'},qn(0,1),h('span',{class:'fl'},(e.q?e.q+' ':e.before+' '),e.pre?h('span',{style:'flex-basis:100%;height:0'}):'',e.pre?e.pre+' ':'',h('b',{class:'exa'},e.answer),e.after?' '+e.after:'')))));
 const heads={complete:'Complete the sentences.',question:'Answer the questions.',free:'Now write two sentences about the picture.'};let last='',lastImg=p.img;
 const frees=[];
 p.items.forEach(q=>{
  const k=q.kind||'complete';if(k!==last){c.append(h('h4',{},p.qhead||heads[k]));last=k}
  if(q.img&&q.img!==lastImg){c.append(h('div',{class:'pic mid'},imgs[q.img]));lastImg=q.img}
  const row=h('div',{class:'row'},qn(q.no));const box=h('div',{class:'qa'},row);c.append(box);
  if(k==='free'){
   const ta=h('input',{type:'text',class:'gap lw',placeholder:'Write a sentence about the picture…',autocomplete:'off',spellcheck:'false'});row.append(ta);
   const md=h('div',{class:'model',hidden:true});md.innerHTML='✨ Examples: '+q.models.map(esc).join(' · ')+(q.ex?'<div class="why">'+q.ex+'</div>':'');box.append(md);frees.push([ta,md]);return}
  const s=h('span',{class:'fl'},(k==='question'?q.q:q.before)+' ');row.append(s);
  if(k==='question'){s.append(q.pre?h('span',{style:'flex-basis:100%;height:0'}):h('br'));if(q.pre)s.append(q.pre+' ')}
  const x=field(s,q.answer,Math.max(10,q.answer[0].length*0.7+3));if(q.after)s.append(' '+q.after);
  const it=wrap(box,x,q.answer.join(' / '),q.ex);it.no=q.no;it.ckHost=row;items.push(it)});
 if(frees.length){c.revealHook=()=>frees.forEach(([,m])=>m.hidden=false);c.resetHook=()=>frees.forEach(([t,m])=>{t.value='';m.hidden=true});
  const bt=h('button',{type:'button',class:'btn ghost'},'✨ Show example sentences');bt.onclick=()=>frees.forEach(([,m])=>m.hidden=!m.hidden);c.append(bt)}
 return items};


/* Starters R1: look and read, tick or cross */
const TX={tick:'✓',cross:'✗'};
R.tickx=async(p,c)=>{
 const items=[];const g=h('div',{class:'txg'});c.append(g);
 for(const e of p.examples){g.append(h('div',{class:'qa ex0 txc'},h('div',{class:'row'},qn(0,1),h('b',{},'Example')),await img(e.img,'',e.text),h('div',{class:'txs'},e.text),h('div',{class:'ch txp'},...['tick','cross'].map(v=>h('button',{type:'button',disabled:true,'aria-pressed':String(v===e.answer)},TX[v])))))}
 for(const q of p.items){
  const head=h('div',{class:'row'},qn(q.no));const box=h('div',{class:'qa txc'},head,await img(q.img,'',q.text),h('div',{class:'txs'},q.text));g.append(box);
  const pk=picker(box,['✓','✗'],{cls:'txp',values:['tick','cross']});
  const it=wrap(box,{lay:pk.lay,nap:pk.nap,btns:pk.btns,answered:pk.answered,correct:()=>pk.get()===q.answer,lock:pk.lock,clear:pk.clear,showKey:()=>pk.showKey(q.answer),hideKey:pk.hideKey,focus:pk.focus},TX[q.answer]+(q.key?' – '+esc(q.key):''),q.ex);
  it.no=q.no;it.ckHost=head;items.push(it)}
 return items};
/* Starters R2: look at the picture, write yes or no */
R.yesno=async(p,c)=>{
 const items=[];
 c.append(h('div',{class:'pic mid'},await img(p.img)));
 c.append(h('h4',{},'Examples'));
 p.examples.forEach(e=>c.append(h('div',{class:'qa ex0'},h('div',{class:'row'},qn(0,1),h('span',{class:'fl'},e.text),h('b',{class:'exa'},e.answer)))));
 c.append(h('h4',{},'Questions'));
 p.items.forEach(q=>{const row=h('div',{class:'row'},qn(q.no),h('span',{class:'fl'},q.text));const box=h('div',{class:'qa'},row);c.append(box);
  const pk=picker(row,['yes','no'],{cls:'yn'});
  const it=wrap(box,{lay:pk.lay,nap:pk.nap,btns:pk.btns,answered:pk.answered,correct:()=>pk.get()===q.answer,lock:pk.lock,clear:pk.clear,showKey:()=>pk.showKey(q.answer),hideKey:pk.hideKey,focus:pk.focus},q.answer,q.ex);
  it.no=q.no;it.ckHost=row;items.push(it)});
 return items};
/* Starters R3: look at the picture and the letters, write the word */
R.spell=async(p,c)=>{
 const items=[];const g=h('div',{class:'spg'});c.append(g);
 const tiles=(w,host,inp)=>{const t=h('div',{class:'tiles'});w.split('').forEach(L=>{const b=h('button',{type:'button',class:'tile'},L);if(inp)b.onclick=()=>{if(inp.disabled||b.classList.contains('used'))return;inp.value+=L;b.classList.add('used');inp.focus()};else b.disabled=true;t.append(b)});
  if(inp){const u=h('button',{type:'button',class:'tile undo',title:'Start again'},'↺');u.onclick=()=>{if(inp.disabled)return;inp.value='';t.querySelectorAll('.tile').forEach(x=>x.classList.remove('used'))};t.append(u)}host.append(t);return t};
 const e=p.example;const eb=h('div',{class:'qa ex0 spc'},h('div',{class:'row'},qn(0,1),h('b',{},'Example')),await img(e.img,'',e.answer));tiles(e.letters,eb);eb.append(h('div',{class:'spw'},h('b',{class:'exa'},e.answer)));g.append(eb);
 for(const q of p.items){
  const head=h('div',{class:'row'},qn(q.no));const box=h('div',{class:'qa spc'},head,await img(q.img,'',''));g.append(box);
  const wl=h('div',{class:'spw'});const x=field(wl,q.answer,Math.max(7,q.answer[0].length*0.9+3));const t=tiles(q.letters,box,x.inp);box.append(wl);
  const cl=x.clear;x.clear=()=>{cl();t.querySelectorAll('.tile').forEach(b=>b.classList.remove('used'))};
  const it=wrap(box,x,q.answer[0],q.ex);it.no=q.no;it.ckHost=head;items.push(it)}
 return items};
/* passage with {{n}} gaps: inline inputs or inline option pickers */
function passage(c,text,p,items,mode){
 const host=h('div',{class:'psg'+(p.diary?' diary':'')});c.append(host);
 const fbl=h('div',{class:'fbl'});
 const otab=h('div',{class:'otabs'});
 if(p.example&&p.example.opts){const r=h('div',{class:'orow ex0'},h('b',{class:'exl'},'Example'));const ch=h('div',{class:'ch otab'});p.example.opts.forEach((o,i)=>ch.append(h('span',{class:'otx'+(o===p.example.answer?' on':'')},h('i',{},LET[i]),' '+o)));r.append(ch);otab.append(r)}
 text.split('\n').forEach(par=>{
  const P=h('p',{});host.append(P);
  par.split(/(\{\{\d+\}\})/).forEach(tok=>{
   const m=tok.match(/^\{\{(\d+)\}\}$/);if(!m){P.append(tok);return}
   const n=+m[1];
   if(n===0){const a=p.example.answer;P.append(h('span',{class:'gx'},h('sup',{},'0'),h('u',{},a)));return}
   const q=p.items.find(i=>i.no===n);
   const span=h('span',{class:'gi'},h('sup',{},String(n)));P.append(span);
   let core,key;
   if(q.opts){/* exam layout: blank in the text, options in a table under the passage */
    const blank=h('span',{class:'gb'},'');span.append(blank);
    const row=h('div',{class:'orow'},qn(n));otab.append(row);
    const pk=p.bank?picker(row,q.opts,{cls:'otab',values:q.opts,onPick:v=>{blank.textContent=v;blank.classList.add('full')}})
     :picker(row,q.opts.map((o,i)=>'<i>'+LET[i]+'</i> '+o),{cls:'otab',values:q.opts,onPick:v=>{blank.textContent=v;blank.classList.add('full')}});
    const clr=pk.clear;pk.clear=()=>{clr();blank.textContent='';blank.classList.remove('full')};
    span.onclick=()=>row.scrollIntoView({behavior:'smooth',block:'center'});
    core={lay:pk.lay,nap:pk.nap,btns:pk.btns,answered:pk.answered,correct:()=>pk.get()===q.answer,lock:pk.lock,clear:pk.clear,showKey:()=>pk.showKey(q.answer),hideKey:pk.hideKey,focus:pk.focus,
     markUI:ok=>{span.classList.toggle('ok',ok);span.classList.toggle('bad',!ok)}};key=q.answer;
    const cl2=core.clear;core.clear=()=>{cl2();span.classList.remove('ok','bad')};
    const it=wrap(row,core,'<b>'+n+'.</b> '+key,q.ex);it.no=n;it.ckHost=row;items.push(it);return}
   else{core=field(span,q.answer,Math.max(6,q.answer[0].length*0.7+3));key=q.answer[0]}
   const row=h('div',{class:'qa'},h('div',{class:'row'},qn(n)));fbl.append(row);
   const it=wrap(span,core,'<b>'+n+'.</b> '+key,q.ex,row);it.no=n;it.ckHost=span;it.fbRow=row;row.hidden=true;
   const rv=it.reveal;it.reveal=()=>{rv();row.hidden=false};const rs=it.reset;it.reset=()=>{rs();row.hidden=true};
   items.push(it)})});
 c.append(fbl);if(otab.querySelector('.orow:not(.ex0)'))c.append(otab);return host}
R.story=async(p,c)=>{
 const items=[];if(p.heading)c.append(h('h3',{class:'fh'},p.heading));
 c.append(h('div',{class:'pic mid'},await img(p.img)));
 const bx=h('div',{class:'wbank box'+(p.boxImgs?' pbox':'')},h('b',{class:'bl'},'Example'));c.append(bx);
 for(const [k,w] of p.box.entries()){const b=h('button',{type:'button',class:'wchip'+(w===p.exWord?' used':'')},w);if(p.boxImgs)b.prepend(await img(p.boxImgs[k],'',w));bx.append(b)}
 passage(c,p.text,p,items);wordDrag(c,bx);
 const q=p.q6;if(!q)return items;const box=h('div',{class:'qa'});c.append(box);
 const head=h('div',{class:'row'},qn(q.no),h('b',{},q.q));box.append(head);
 const pk=picker(box,q.opts,{cls:'col',values:q.opts});
 const it=wrap(box,{lay:pk.lay,nap:pk.nap,btns:pk.btns,answered:pk.answered,correct:()=>pk.get()===q.opts[q.answer],lock:pk.lock,clear:pk.clear,showKey:()=>pk.showKey(q.opts[q.answer]),hideKey:pk.hideKey,focus:pk.focus},q.opts[q.answer],q.ex);
 it.no=6;it.ckHost=head;items.push(it);
 return items};
R.cloze=async(p,c)=>{
 const items=[];
 if(p.heading)c.append(h('h3',{class:'fh'},p.heading));
 if(p.img)c.append(h('div',{class:'pic mid'},await img(p.img)));
 /* PET R4: gapped text, the missing sentences A–H in a box (3 extra); each gap picks a letter */
 if(p.bank){p.items.forEach(q=>{q.opts=p.bank.map(b=>b[0])});const bx=h('div',{class:'sbank'});p.bank.forEach(([L,t])=>bx.append(h('p',{},h('b',{},L),' '+t)));
  passage(c,p.text,p,items);c.insertBefore(bx,c.querySelector('.otabs')||null);items.sort((a,b)=>a.no-b.no);return items}
 passage(c,p.text,p,items);
 items.sort((a,b)=>a.no-b.no);return items};
/* R5 explanation: word type → locate in the story (word mapping) → answer */
const MC=['#1e66d0','#c2185b','#2e7d32','#8e24aa'];
function r5an(q,ans){
 const a=q.an;if(!a)return q.ex;
 let qs=esc(q.before)+' <span class="blank5">'+ans+'</span> '+esc(q.after);
 a.q.forEach((w,k)=>{qs=qs.replace(esc(w),'<span class="mp" style="--c:'+MC[k%4]+'">'+esc(w)+'<sup>'+(k+1)+'</sup></span>')});
 const tx=esc(a.txt).replace(/\{\{(\d+):([^}]+)\}\}/g,(m,k,w)=>'<span class="mp" style="--c:'+MC[k%4]+'">'+w+'<sup>'+(+k+1)+'</sup></span>').replace(/\[\[([^\]]+)\]\]/g,'<mark class="ansm">$1</mark>');
 return '<div class="an5"><div><span class="st">① Word type</span> '+a.type+'</div>'+
  '<div><span class="st">② Word mapping</span> question ↔ text (same colour, same number)</div><div class="q5">❓ '+qs+'</div><div class="p5">📖 '+tx+'</div>'+
  '<div><span class="st">③ Answer</span> copy the exact words from the text: <mark class="ansm">'+esc(ans)+'</mark></div></div>'+(q.ex?'<div class="why">💡 '+q.ex+'</div>':'')}
R.sentences=async(p,c)=>{
 const items=[];
 c.append(h('h3',{class:'fh'},p.heading));
 const g=h('div',{class:'r5'});c.append(g);
 const st=h('div',{class:'psg'});p.story.split('\n').forEach(t=>st.append(h('p',{},t)));
 g.append(h('div',{class:'pic r5pic'},await img(p.img)),st);
 c.append(h('h4',{},'Examples'));
 p.examples.forEach(e=>c.append(h('div',{class:'qa ex0'},h('div',{class:'row'},qn(0,1),h('span',{},e.before+' '),h('b',{class:'exa'},e.answer),h('span',{},' '+e.after)))));
 c.append(h('h4',{},'Questions'));
 p.items.forEach(q=>{const row=h('div',{class:'row'},qn(q.no));const box=h('div',{class:'qa'},row);c.append(box);
  const s=h('span',{class:'fl'},q.before+' ');row.append(s);const x=field(s,q.answer,Math.max(8,q.answer[0].length*0.7+3));s.append(' '+q.after);
  const it=wrap(box,x,q.answer.join(' / '),r5an(q,q.answer[0]));it.no=q.no;it.ckHost=row;items.push(it)});
 return items};
R.write=async(p,c)=>{
 const MIN=p.min||20;
 if(p.prompt){const pr=h('div',{class:'wprompt'});pr.innerHTML=p.prompt;c.append(pr)}
 if(p.imgs){const g=h('div',{class:'p7'});c.append(g);
  for(const [i,s] of p.imgs.entries())g.append(h('figure',{},await img(s,'','Picture '+(i+1)),h('figcaption',{},String(i+1))))}
 const tips=h('ul',{class:'tips'});(p.tips||[]).forEach(t=>tips.append(h('li',{html:t})));
 const ta=h('textarea',{placeholder:'Write your '+(p.what||'story')+' here… ('+MIN+' words or more)'});const wc=h('span',{class:'wc'},'0 words');
 ta.oninput=()=>{const n=(ta.value.trim().match(/\S+/g)||[]).length;wc.textContent=n+' words'+(n>=MIN?' ✔':'');wc.classList.toggle('okc',n>=MIN)};
 const model=h('div',{class:'model',hidden:true});model.innerHTML='<b>✨ Model answers</b>'+p.models.map((m,i)=>'<p><b>'+(i+1)+'.</b> '+esc(m).replace(/\n/g,'<br>')+'</p>').join('');
 const bt=h('button',{type:'button',class:'btn ghost'},'✨ Show model answers');bt.onclick=()=>{model.hidden=!model.hidden;bt.textContent=model.hidden?'✨ Show model answers':'🙈 Hide model answers'};
 c.append(h('div',{class:'wr'},ta,h('div',{class:'row sp'},wc,bt)),h('details',{class:'tipbox'},h('summary',{},'💡 Writing tips'),tips),model);
 c.revealHook=()=>{model.hidden=false;bt.textContent='🙈 Hide model answers'};c.resetHook=()=>{ta.value='';ta.oninput();model.hidden=true;bt.textContent='✨ Show model answers'};
 return []};

/* KET/PET: multiple choice – optional long text, three short texts (A/B/C), a notice picture or a context line per question */
R.mcq=async(p,c)=>{
 const items=[];
 if(p.lead)p.lead.split('\n').forEach(x=>c.append(h('p',{class:'intro'},x)));const mark0=c.lastChild;
 if(p.texts){if(p.heading)c.append(h('h3',{class:'fh'},p.heading));if(p.img)c.append(h('div',{class:'pic r2img'},await img(p.img)));const g=h('div',{class:'txts'});c.append(g);
  for(const t of p.texts){const d=h('div',{class:'txt'},h('h4',{},h('span',{class:'tl'},t.L),' '+t.title));if(t.img)d.append(await img(t.img,'txim',t.title));t.text.split('\n').forEach(x=>d.append(h('p',{},x)));g.append(d)}}
 if(p.text){const st=h('div',{class:'psg rd'});if(p.heading)st.append(h('h3',{class:'fh'},p.heading));if(p.img)st.append(await img(p.img,'rdimg'));
  p.text.split('\n').forEach(x=>st.append(h('p',{html:x})));c.append(st)}
 const list=h('div',{class:'mcqs'+(p.items.some(q=>q.img)?' ntcs':'')});c.append(list);
 if(p.lead&&p.texts)c.insertBefore(list,mark0?mark0.nextSibling:c.firstChild);/* PET R2: people first, then the eight texts */
 for(const q of p.items){
  const box=h('div',{class:'qa mcq'});list.append(box);
  const head=h('div',{class:'row'},qn(q.no));box.append(head);
  const tx=h('div',{class:'qtx'});if(q.face)head.append(await img(q.face,'qface',q.name||''));head.append(tx);if(q.ctx)tx.append(h('div',{class:'ctx'},q.ctx));if(q.q)tx.append(h('b',{class:'qtext'},q.q));
  let host=box;if(q.img){host=h('div',{class:'ntc'});box.append(host);host.append(h('div',{class:'nimg'},await img(q.img,'',q.q||'Notice '+q.no)))}
  const opts=p.texts?p.texts.map(t=>t.title):q.opts;const vals=opts.map((o,i)=>LET[i]);
  const pk=picker(host,opts.map((o,i)=>'<b>'+LET[i]+'</b> '+esc(o)),{cls:p.texts?'t3p':'col',values:vals});
  const it=wrap(box,{lay:pk.lay,nap:pk.nap,btns:pk.btns,answered:pk.answered,correct:()=>pk.get()===q.answer,lock:pk.lock,clear:pk.clear,showKey:()=>pk.showKey(q.answer),hideKey:pk.hideKey,focus:pk.focus},q.answer+' – '+esc(opts[LET.indexOf(q.answer)]),q.ex);
  it.no=q.no;it.ckHost=head;items.push(it)}
 return items};
/* KET L5: match each person to an option A–H (one example) */
R.pmatch=async(p,c)=>{
 const items=[];const T=Object.fromEntries(p.options);
 const g=h('div',{class:'two pm2'});c.append(g);
 const list=h('div',{class:'form'});g.append(list);
 const ob=h('div',{class:'optbox'});g.append(ob);
 if(p.heading)ob.append(h('h4',{},p.heading));
 p.options.forEach(([L,t])=>ob.append(h('div',{class:L===p.example.answer&&!p.reuse?'used':''},h('b',{},L+' '),t)));
 if(p.listHead)list.append(h('h4',{},p.listHead));
 list.append(h('div',{class:'qa ex0'},h('div',{class:'row'},qn(0,1),h('b',{class:'nm'},p.example.name),h('span',{class:'exbox'},p.example.answer))));
 const letters=p.options.map(o=>o[0]).filter(L=>p.reuse||L!==p.example.answer);
 p.items.forEach(q=>{const head=h('div',{class:'row'},qn(q.no),h('b',{class:'nm'},q.name));const box=h('div',{class:'qa'},head);list.append(box);
  const pk=picker(head,letters,{cls:'lt'});
  const it=wrap(box,{lay:pk.lay,nap:pk.nap,btns:pk.btns,answered:pk.answered,correct:()=>pk.get()===q.answer,lock:pk.lock,clear:pk.clear,showKey:()=>pk.showKey(q.answer),hideKey:pk.hideKey,focus:pk.focus},q.answer+' – '+esc(T[q.answer]),q.ex);
  it.no=q.no;it.ckHost=head;items.push(it)});
 return items};

/* ---------------- countdown timer ---------------- */
let actx;const beep=()=>{try{actx=actx||new AudioContext();[0,.35,.7].forEach(t=>{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=880;o.connect(g);g.connect(actx.destination);g.gain.setValueAtTime(.2,actx.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+t+.3);o.start(actx.currentTime+t);o.stop(actx.currentTime+t+.3)})}catch(e){}};
function timer(min){
 let total=min*60,left=total,iv=null;
 const disp=h('b',{class:'tdisp'});const bs=h('button',{type:'button',class:'tb',title:'Start / pause'},'▶');
 const br=h('button',{type:'button',class:'tb',title:'Reset'},'↺');
 const bm=h('button',{type:'button',class:'tb sm',title:'−1 minute'},'−');const bp=h('button',{type:'button',class:'tb sm',title:'+1 minute'},'+');
 const el=h('div',{class:'tmr'},h('span',{class:'ti'},'⏱'),disp,bs,br,bm,bp);
 const show=()=>{const m=Math.floor(Math.abs(left)/60),s=Math.abs(left)%60;disp.textContent=(left<0?'-':'')+m+':'+String(s).padStart(2,'0');el.classList.toggle('low',left<=60&&left>0);el.classList.toggle('over',left<=0)};
 const stop=()=>{clearInterval(iv);iv=null;bs.textContent='▶'};
 const start=()=>{if(iv)return stop();bs.textContent='⏸';iv=setInterval(()=>{left--;show();if(left===0){beep();PK.toast('⏰ Time is up for this part!')}},1000)};
 bs.onclick=start;br.onclick=()=>{stop();left=total;show()};
 bm.onclick=()=>{if(total>60){total-=60;left=Math.max(0,left-60);show()}};bp.onclick=()=>{total+=60;left+=60;show()};
 show();return {el,stop,start,reset:()=>br.onclick()}}

/* ---------------- script panel ---------------- */
function scriptPanel(p){
 const d=h('div',{class:'script',hidden:true});
 d.append(h('h4',{},'📜 Audio script – '+p.paper+' '+p.name));
 p.script.forEach(([s,t])=>{const line=h('p',{class:s?'':'nar'});if(s)line.append(h('b',{},s+': '));
  const span=h('span',{});span.innerHTML=esc(t).replace(/\[\[(\d+):([^\]]+)\]\]/g,'<mark><sup>$1</sup>$2</mark>');line.append(span);d.append(line)});
 return d}

/* lines of the script that belong to each question */
function segs(S){
 const F={},L={},nar=i=>!S[i][0];
 S.forEach(([s,t],i)=>{for(const m of t.matchAll(/\[\[(\d+):/g)){const n=+m[1];if(F[n]==null)F[n]=i;L[n]=i}});
 const ns=Object.keys(F).map(Number).sort((a,b)=>F[a]-F[b]);const st={},out={};
 ns.forEach((n,k)=>{let a=F[n];const lo=k?L[ns[k-1]]+1:0;while(a>lo&&a>F[n]-2&&!nar(a-1))a--;st[n]=a});
 ns.forEach((n,k)=>{let b=L[n];const hi=k<ns.length-1?st[ns[k+1]]-1:S.length-1;if(b+1<=hi&&!nar(b+1))b++;out[n]=[st[n],b]});
 return out}
function excerpt(p,n){
 if(!p.script)return null;p._sg=p._sg||segs(p.script);const r=p._sg[n];if(!r)return null;
 const d=h('div',{class:'exc'},h('b',{class:'exh'},'📜 Script – question '+n));
 for(let i=r[0];i<=r[1];i++){const [s,t]=p.script[i];const line=h('p',{});if(s)line.append(h('b',{},s+': '));
  const span=h('span',{});span.innerHTML=esc(t).replace(/\[\[(\d+):([^\]]+)\]\]/g,(m,k,w)=>+k===n?'<mark>'+w+'</mark>':w);line.append(span);d.append(line)}
 return d}
/* ---------------- build one part card ---------------- */
async function partCard(p,mode,mount){
 const card=h('section',{class:'card part',id:'part-'+p.code});mount.append(card);
 const tm=timer(p.time);
 const head=h('div',{class:'phead'},h('h2',{},h('span',{class:'tag'+(p.paper==='Listening'?' lis':'')},p.paper+' · '+p.name),h('span',{class:'pscore'})),tm.el);
 card.append(head,rub(p.rubric));if(p.intro)card.append(h('p',{class:'intro'},p.intro));head.prepend(h('img',{src:BOO+booOf(p)+'.png',class:'pm',alt:''}));
 let au=null;
 if(p.audio){au=h('audio',{controls:true,preload:'none'});au.src=await url(p.audio);card.append(h('div',{class:'aud'},h('span',{},'🎧'),au))}
 const body=h('div',{class:'pbody t-'+p.type});card.append(body);
 const items=await R[p.type](p,body);
 if(p.script)items.forEach(it=>{const e=excerpt(p,it.no);if(e)it.fb.append(e)});
 const scr=p.script?scriptPanel(p):null;
 const tools=h('div',{class:'ptools'});card.append(tools);
 if(scr){card.append(scr)}
 const ctx={p,card,items,tm,au,scr,body,tools,showScript:()=>{if(scr)scr.hidden=false}};
 return ctx}

/* ---------------- views ---------------- */
function crumb(){return h('div',{class:'crumb'},h('a',{href:'#/'},'🏠 '+T.title),' ')}
async function downloads(){
 const d=h('div',{class:'dls'});
 const L=[['exam','📄 Test PDF'],['key','✅ Answer key + Script PDF'],['vocab','📚 Vocabulary PDF'],['dict','🎧 Dictation PDF']];
 L.forEach(([k,t])=>{if(!T.files[k])return;const b=h('button',{type:'button',class:'dlb'},t);
  b.onclick=async()=>{b.disabled=true;try{const u=await url(T.files[k]);const a=h('a',{href:u,download:T.slug+'-'+k+'.pdf'});document.body.append(a);a.click();a.remove()}catch(e){PK.toast('Could not download the file')}b.disabled=false};d.append(b)});
 return d}
const PAPERS=[['L','🎧 Listening','listen'],['R','📖 Reading & Writing','read']];
const PNAME={L:'🎧 Listening',R:'📖 Reading & Writing'};
let PAPER='L';const parts=()=>T.parts.filter(p=>p.code[0]===PAPER);
function paperSwitch(mode){const d=h('div',{class:'psw'});PAPERS.forEach(([P,n])=>d.append(h('a',{href:'#/'+mode+'/'+P,class:P===PAPER?'on':''},n)));return d}
async function home(app){
 app.append(h('section',{class:'card hero'},
  h('h2',{},h('img',{src:BOO+'trophy.png',class:'mh',alt:''}),T.title),
  h('p',{class:'sub'},T.subtitle||''),
  ...PAPERS.map(([P,name,mas,note])=>h('div',{class:'paper '+P},h('h3',{},h('img',{src:BOO+mas+'.png',class:'mh',alt:''}),name,h('small',{},' · '+T.parts.filter(p=>p.code[0]===P).length+' parts')),
   h('div',{class:'modes two2'},
   h('a',{class:'mode',href:'#/present/'+P},h('img',{src:BOO+'cool.png',class:'mi',alt:''}),h('b',{},'🎬 Class Mode'),h('small',{},'Teachers show one part at a time'+(P==='L'?' with audio':'')+', a countdown timer and answers on demand. Move on anytime. Last page: submit all → redo wrong answers → submit again.')),
   h('a',{class:'mode',href:'#/k1/'+P},h('img',{src:BOO+'idea.png',class:'mi',alt:''}),h('b',{},'✍️ Practice Mode'),h('small',{},(P==='L'?'Every question has its own audio. ':'')+'Check each question and see the explanation'+(P==='L'?' and script':'')+' right away. Or finish everything and submit once.'))))),
  h('h3',{},'⬇️ Downloads'),await downloads(),
  h('p',{class:'wc'},T.parts.length+' parts: '+T.parts.map(p=>p.code).join(' · ')+'.')));
}
function partNav(ctxs,onGo){
 const n=h('nav',{class:'pnav'});
 ctxs.forEach((c,i)=>{const a=h('button',{type:'button',class:'pn'+(c.p.paper==='Listening'?' lis':'')},c.p.code);a.onclick=()=>onGo(i);n.append(a)});
 return n}
const CP=new Audio();let CB=null;
const stopClip=()=>{CP.pause();if(CB){CB.classList.remove('on');CB.textContent=CB.dataset.t}CB=null};CP.addEventListener('ended',stopClip);
function clipBtn(src,t,cls){const b=h('button',{type:'button',class:'clip '+(cls||'')},t);b.dataset.t=t;
 b.onclick=async()=>{if(CB===b){stopClip();return}stopClip();CP.src=await url(src);CP.play().catch(()=>PK.toast('Could not play the audio'));CB=b;b.classList.add('on');b.textContent='⏸ Stop'};return b}
function endCard(app,ctxs,all,partScore,pres){
  const end=h('section',{class:'card endc'+(pres?' part':'')},h('h2',{},'🏁 Submit – '+PNAME[PAPER]),PAPER==='R'?h('p',{class:'wc'},T.parts.filter(p=>p.code[0]==='R'&&p.type==='write').map(p=>p.name).join(' and ')+' (writing) '+(T.parts.filter(p=>p.code[0]==='R'&&p.type==='write').length>1?'are':'is')+' not marked automatically – tap “Show model answers” to compare.'):null);app.append(end);
  const sum=h('div',{class:'sumtbl'});end.append(sum);
  const fm=h('div',{});end.append(fm);
  const prog=h('div',{class:'prog',hidden:!!pres});document.body.append(prog);
  const upd=()=>{const d=all.filter(i=>i.answered()).length;prog.innerHTML='Done <b>'+d+'/'+all.length+'</b> <a href="#" class="go">Submit ↓</a>';prog.querySelector('a').onclick=e=>{e.preventDefault();end.scrollIntoView({behavior:'smooth'})}};
  app.addEventListener('click',()=>setTimeout(upd,0));app.addEventListener('input',upd);upd();
  end.cleanup=()=>prog.remove();if(!pres)B.cleanup=end.cleanup;
  PK.flow(fm,all,{allowBlank:true,lang:'en',unit:'questions',first:'Try',retry:'Redo wrong answers',final:'Answers',
   check:'✔ Submit',recheck:'✔ Submit again',retryBtn:'↻ Redo wrong answers',finalBtn:'👀 Show answers & explanations',reset:'⟲ Start again',
   onCheck:()=>{ctxs.forEach(partScore);
    const tot=all.filter(i=>i.ok).length,pc=tot/all.length;sum.innerHTML='<div class="sumhd"><img src="'+BOO+(pc>=.8?'cheer':pc>=.5?'wink':'fighting')+'.png"><b>'+tot+'/'+all.length+'</b> '+(pc>=.8?'Excellent!':pc>=.5?'Good job, keep going!':'Keep trying – redo the wrong answers!')+'</div><table class="res"><tr><th>Part</th><th>Correct</th></tr>'+ctxs.filter(c=>c.items.length).map(c=>'<tr><td>'+c.p.paper+' '+c.p.name+'</td><td><b>'+c.items.filter(i=>i.ok).length+'/'+c.items.length+'</b></td></tr>').join('')+'</table>';upd()},
   onStage:s=>{if(s==='final'){ctxs.forEach(c=>{c.showScript();c.body.revealHook&&c.body.revealHook()})}
    if(s==='first'){ctxs.forEach(c=>{if(c.scr)c.scr.hidden=true;c.card.querySelector('.pscore').innerHTML='';c.body.resetHook&&c.body.resetHook()});sum.innerHTML=''}}});
  const fb=fm.querySelector('.sbar .btns');const bc=fb&&fb.firstChild;
  if(bc){const o=bc.onclick;bc.onclick=()=>{const blank=all.filter(i=>!i.locked&&!i.answered()).length;if(blank&&!confirm(blank+' question(s) not answered yet. Submit anyway?'))return;o()}}
  const sync=()=>all.forEach(it=>{if(it.ck)it.ck.hidden=it.locked});
  app.addEventListener('click',()=>setTimeout(sync,0));
  return end}
const partScore=c=>{if(!c.items.length)return;c.card.querySelector('.pscore').innerHTML='<b>'+c.items.filter(i=>i.ok).length+'/'+c.items.length+'</b>'};
async function practice(app,mode){
 app.append(h('div',{class:'mbar'},crumb(),h('span',{class:'mname'},MODES[mode]),paperSwitch(mode),await downloads()));
 const nav=h('div',{});app.append(nav);
 const mount=h('div',{});app.append(mount);
 const ctxs=[];for(const p of parts())ctxs.push(await partCard(p,mode,mount));
 nav.append(partNav(ctxs,i=>ctxs[i].card.scrollIntoView({behavior:'smooth',block:'start'})));
 const all=[];ctxs.forEach(c=>c.items.forEach(it=>{it.ctx=c;all.push(it)}));
 if(mode==='k1'){
  ctxs.forEach(c=>{
   if(c.p.clips){const ex=c.p.clips['0'];if(ex)c.body.before(clipBtn(ex,'🎧 Example','big'));}
   c.items.forEach(it=>{const b=h('button',{type:'button',class:'ck'},'Check');it.ck=b;
    if(c.p.clips&&c.p.clips[it.no])it.el.prepend(clipBtn(c.p.clips[it.no],'🎧 Question '+it.no,'top'));
    (it.ckHost||it.el).append(b);
    b.onclick=()=>{if(!it.answered()){PK.toast('Answer this question first!');return}
     it.ok=it.correct();it.mark(it.ok);it.lock(true);it.reveal();b.hidden=true;partScore(c);
     if(c.items.every(i=>i.locked))c.showScript()}});
   const rs=h('button',{type:'button',class:'btn ghost sm'},'⟲ Redo this part');
   rs.onclick=()=>{c.items.forEach(i=>i.reset());c.card.querySelector('.pscore').innerHTML='';if(c.scr)c.scr.hidden=true;c.body.resetHook&&c.body.resetHook()};
   c.tools.append(rs);
   if(c.scr){const sb=h('button',{type:'button',class:'btn ghost sm'},'📜 Show script');sb.onclick=()=>{if(!c.items.every(i=>i.locked)&&!confirm('See the script before finishing this part?'))return;c.scr.hidden=!c.scr.hidden};c.tools.append(sb)}
  })}
 endCard(app,ctxs,all,partScore);
}
async function present(app){
 document.body.classList.add('pres');
 const top=h('div',{class:'ptop'});app.append(top);
 const stage=h('div',{class:'pstage'});app.append(stage);
 const ctxs=[];for(const p of parts()){const c=await partCard(p,'present',stage);c.card.hidden=true;ctxs.push(c)}
 const all=[];ctxs.forEach(c=>c.items.forEach(it=>{it.ctx=c;all.push(it)}));
 const end=endCard(stage,ctxs,all,partScore,true);end.hidden=true;
 const cards=[...ctxs.map(c=>c.card),end];
 let cur=0;
 const lbl=h('b',{class:'plbl'});
 const prev=h('button',{type:'button',class:'btn ghost'},'◀ Back');const next=h('button',{type:'button',class:'btn'},'Next ▶');
 const ans=h('button',{type:'button',class:'btn gold'},'👀 Answers');const scr=h('button',{type:'button',class:'btn ghost'},'📜 Script');
 const fs=h('button',{type:'button',class:'btn ghost',title:'Full screen'},'⛶');
 const nav=partNav(ctxs,i=>go(i));const nb=h('button',{type:'button',class:'pn fin'},'🏁 Submit');nb.onclick=()=>go(ctxs.length);nav.append(nb);
 top.append(h('div',{class:'prow'},h('a',{class:'btn ghost',href:'#/'},'🏠'),paperSwitch('present'),nav,h('span',{class:'sp'}),ans,scr,fs,prev,next));
 const go=i=>{const c0=ctxs[cur];if(c0){c0.tm.stop();c0.au&&c0.au.pause()}stopClip();
  cur=Math.max(0,Math.min(cards.length-1,i));cards.forEach((c,k)=>c.hidden=k!==cur);
  nav.querySelectorAll('.pn').forEach((b,k)=>b.classList.toggle('on',k===cur));
  const c=ctxs[cur];scr.hidden=!c||!c.scr;ans.hidden=!c;if(c)ans.textContent=c.shown?'🙈 Hide answers':'👀 Answers';prev.disabled=cur===0;next.disabled=cur===cards.length-1;window.scrollTo(0,0)};
 ans.onclick=()=>{const c=ctxs[cur];if(!c)return;c.shown=!c.shown;
  if(c.shown){c.items.forEach(i=>{i.lock(true);i.reveal()});c.body.revealHook&&c.body.revealHook()}else{c.items.forEach(i=>i.reset());c.body.resetHook&&c.body.resetHook()}
  ans.textContent=c.shown?'🙈 Hide answers':'👀 Answers'};
 scr.onclick=()=>{const c=ctxs[cur];if(c&&c.scr)c.scr.hidden=!c.scr.hidden};
 fs.onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()};
 prev.onclick=()=>go(cur-1);next.onclick=()=>go(cur+1);
 const key=e=>{if(/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;if(e.key==='ArrowRight'||e.key==='PageDown')go(cur+1);else if(e.key==='ArrowLeft'||e.key==='PageUp')go(cur-1)};
 document.addEventListener('keydown',key);
 B.cleanup=()=>{end.cleanup();document.removeEventListener('keydown',key);document.body.classList.remove('pres');ctxs.forEach(c=>{c.tm.stop();c.au&&c.au.pause()})};
 go(0)}

/* ---------------- Placement Test (opt.pt) ----------------
 Một trang làm hết Listening rồi Reading & Writing, nộp một lần. Không hiện đáp án.
 Nộp: chấm từng part, phân loại lỗi, chấm Writing tự động (LanguageTool) rồi gửi về Apps Script (type 'pt_gui'). */
const PT_EP='https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec';
/* part nào tính là Writing theo cấp độ (còn lại: L = Listening, R = Reading) */
const PT_W={starters:['R3','R5'],movers:['R6'],flyers:['R6','R7'],ket:['R6','R7'],pet:['R7','R8']};
const PT_CAT={tickx:'Từ vựng',yesno:'Từ vựng',defs:'Từ vựng',spell:'Chính tả',story:'Đọc hiểu & từ vựng',cloze:'Ngữ pháp & từ vựng',abc:'Giao tiếp – hội thoại',dialogue:'Giao tiếp – hội thoại',sentences:'Đọc hiểu',lookwrite:'Đọc hiểu & viết câu trả lời',mcq:'Đọc hiểu',pmatch:'Đọc hiểu',match:'Đọc hiểu'};
const LT_CAT={TYPOS:'Chính tả',GRAMMAR:'Ngữ pháp',PUNCTUATION:'Dấu câu',CASING:'Viết hoa',CONFUSED_WORDS:'Dùng từ',COLLOCATIONS:'Dùng từ',SEMANTICS:'Dùng từ',REDUNDANCY:'Văn phong',STYLE:'Văn phong',TYPOGRAPHY:'Dấu câu'};
function lev(a,b){a=a.toLowerCase();b=b.toLowerCase();const m=a.length,n=b.length;let d=Array.from({length:n+1},(_,j)=>j);
 for(let i=1;i<=m;i++){let p=d[0];d[0]=i;for(let j=1;j<=n;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[n]}
function ptAns(it){if(it.chu){const v=it.lay();return{t:v?it.chu(v):'',typed:''}}
 const v=[...it.el.querySelectorAll('input,select,textarea')].map(x=>x.value.trim()).filter(Boolean);
 if(v.length)return{t:v.join(' / '),typed:it.el.querySelector('input[type=text],input:not([type])')?v.join(' '):''};
 const b=[...it.el.querySelectorAll('[aria-pressed=true]')].map(x=>(x.dataset.v||x.textContent).trim());return{t:b.join(' / '),typed:''}}
function ptKey(it){const k=it.fb&&it.fb.querySelector('.k');return k?k.textContent.replace(/^✔\s*Answer:\s*/,'').trim():''}
async function ltCheck(text){
 const ctl=new AbortController();const tm=setTimeout(()=>ctl.abort(),15000);
 try{const r=await fetch('https://api.languagetool.org/v2/check',{method:'POST',body:new URLSearchParams({text,language:'en-GB'}),signal:ctl.signal});
  const j=await r.json();return j.matches.map(m=>({cat:LT_CAT[m.rule.category.id]||'Khác',msg:m.message,at:m.offset,bad:text.substr(m.offset,m.length),fix:(m.replacements[0]||{}).value||''}))}
 finally{clearTimeout(tm)}}
/* câu trả lời của một part: a = từng câu, f = câu viết tự do và đoạn văn */
const ptTuDo=c=>[...c.card.querySelectorAll('.gap.lw,.wr textarea')];
function ptLay(c){return{a:c.items.map(i=>i.lay()),f:ptTuDo(c).map(x=>x.value.trim()),x:c.body.layThem?c.body.layThem():undefined}}
function ptNap(c,n){c.items.forEach((it,i)=>{try{it.nap((n.a||[])[i])}catch(e){}});if(n.x&&c.body.napThem)c.body.napThem(n.x);ptTuDo(c).forEach((x,i)=>{x.value=(n.f||[])[i]||'';x.oninput&&x.oninput()})}
/* gửi bài: chờ máy chủ báo đã ghi mới tính là xong. Bài chưa gửi được nằm ở localStorage 'pt-cho', lần sau mở trang sẽ tự gửi tiếp */
const CHO='pt-cho',choDs=()=>{try{return JSON.parse(localStorage.getItem(CHO))||[]}catch(e){return[]}};
function ptCho(r){try{localStorage.setItem(CHO,JSON.stringify(choDs().filter(x=>x.id!==r.id).concat(r)))}catch(e){}}
async function ptGui(r,lan=4){
 for(let i=0;i<lan;i++){
  if(i)await new Promise(k=>setTimeout(k,[2000,6000,12000][i-1]));
  const ctl=new AbortController(),hen=setTimeout(()=>ctl.abort(),45000);
  try{const j=await(await fetch(OPT.ep||PT_EP,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(r),signal:ctl.signal})).json();
   if(j.ok){try{localStorage.setItem(CHO,JSON.stringify(choDs().filter(x=>x.id!==r.id)))}catch(e){}return true}}
  catch(e){console.warn('pt_gui',e)}finally{clearTimeout(hen)}}
 return false}
async function ptView(app){
 if(OPT.xem)return ptXem(app);
 choDs().forEach(r=>ptGui(r,2));
 const lv=OPT.level,SK='pt-hs';document.body.classList.add('ptm');
 let hs=null,phan='LRW';try{hs=JSON.parse(sessionStorage.getItem(SK))}catch(e){}
 /* link giao riêng cho một bé (g = mã): máy chủ trả tên bé và các phần cần làm */
 if(OPT.g){try{const j=await(await fetch(OPT.ep||PT_EP,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({type:'pt_mo',id:OPT.g})})).json();
  if(j.ok&&j.nop){app.append(h('section',{class:'card hero'},h('h2',{},'Bài này đã nộp rồi'),h('p',{class:'sub'},'Cô đã nhận được bài của '+j.ten+'.')));return}
  if(j.ok){hs={name:j.ten,age:j.tuoi,phone:''};phan=j.phan||phan}else OPT.g=''}catch(e){OPT.g=''}}
 const ptSec=p=>p.code[0]==='L'?'L':(PT_W[lv]||[]).indexOf(p.code)>=0?'W':'R',TEN={L:'Listening',R:'Reading',W:'Writing'};
 const top=h('section',{class:'card hero'},h('h2',{},h('img',{src:BOO+'trophy.png',class:'mh',alt:''}),'Placement Test · '+T.title.replace(/·\s*Mock Test\s*\d+/,'· Đề '+OPT.no)),
  h('p',{class:'sub'},'Làm lần lượt '+[...phan].map(x=>TEN[x]).join(', ')+'. Làm xong bấm Nộp bài ở cuối trang. Bài chỉ nộp được một lần.'));
 app.append(top);
 const dl=h('button',{type:'button',class:'dlb'},'🖨 In đề (PDF)');
 dl.onclick=async()=>{dl.disabled=true;try{const u=await url(T.files.exam);const a=h('a',{href:u,download:'Placement-'+lv+'-de-'+OPT.no+'.pdf'});document.body.append(a);a.click();a.remove()}catch(e){PK.toast('Không tải được file')}dl.disabled=false};
 top.append(h('div',{class:'dls'},dl));
 if(OPT.inDe){dl.click();top.append(h('p',{class:'pths'},'Đề đang tải về. Bấm nút In đề nếu chưa thấy file.'));return}
 if(!hs||!hs.name){
  const nm=h('input',{type:'text',placeholder:'Họ và tên học sinh',autocomplete:'off'}),ag=h('input',{type:'text',inputmode:'numeric',placeholder:'Tuổi',autocomplete:'off'}),ph=h('input',{type:'text',inputmode:'tel',placeholder:'SĐT phụ huynh (không bắt buộc)',autocomplete:'off'});
  const er=h('p',{class:'err'}),b=h('button',{type:'button',class:'btn'},'Bắt đầu làm bài');
  const f=h('section',{class:'card ptf'},h('h3',{},'Thông tin học sinh'),nm,ag,ph,b,er);app.append(f);nm.focus();
  await new Promise(ok=>{b.onclick=()=>{if(nm.value.trim().length<2){er.textContent='Con nhập họ và tên nhé.';nm.focus();return}
   hs={name:nm.value.trim(),age:ag.value.trim(),phone:ph.value.trim()};sessionStorage.setItem(SK,JSON.stringify(hs));f.remove();ok()}});
 }
 top.append(h('p',{class:'pths'},'👤 '+hs.name+(hs.age?' · '+hs.age+' tuổi':'')));
 const mount=h('div',{});app.append(mount);
 const ctxs=[];for(const p of T.parts.filter(p=>phan.includes(ptSec(p)))){const c=await partCard(p,'pt',mount);c.card.querySelectorAll('.model,.wr .btn.ghost').forEach(x=>x.remove());ctxs.push(c)}
 const all=[];ctxs.forEach(c=>c.items.forEach(it=>{it.ctx=c;all.push(it)}));
 /* bài đang làm dở lưu trên máy này: lỡ tải lại trang, hết pin thì mở lại vẫn còn */
 const NK='pt-nhap-'+OPT.test+'-'+(OPT.g||hs.name.toLowerCase());let xong=false;
 const luu=()=>{if(xong)return;try{localStorage.setItem(NK,JSON.stringify({t:Date.now(),a:ctxs.map(ptLay)}))}catch(e){}};
 try{const n=JSON.parse(localStorage.getItem(NK));if(n&&Date.now()-n.t<3*864e5){ctxs.forEach((c,i)=>n.a[i]&&ptNap(c,n.a[i]));if(all.some(i=>i.answered()))PK.toast('Đã mở lại bài con đang làm dở')}}catch(e){}
 let hen=0;const sau=()=>{clearTimeout(hen);hen=setTimeout(luu,600)};mount.addEventListener('input',sau);mount.addEventListener('click',sau);document.addEventListener('pointerup',sau);document.addEventListener('visibilitychange',()=>{if(document.hidden)luu()});
 const end=h('section',{class:'card endc'},h('h2',{},'🏁 Nộp bài'));app.append(end);
 const sb=h('button',{type:'button',class:'btn'},'✔ Nộp bài');const st=h('p',{class:'pts'});end.append(sb,st);
 sb.onclick=async()=>{
  const blank=all.filter(i=>!i.answered()).length;
  if(!confirm((blank?blank+' câu chưa làm. ':'')+'Nộp bài? Nộp rồi thì không sửa được nữa.'))return;
  luu();sb.disabled=true;st.textContent='Đang chấm bài…';try{
  const sec=c=>ptSec(c.p);
  const parts=[],wrong=[],cats={},S={L:[0,0],R:[0,0],W:[0,0]};
  ctxs.forEach(c=>{const s=sec(c);let ok=0;
   c.items.forEach(it=>{it.ok=it.answered()&&it.correct();it.lock(true);if(it.ok){ok++;return}
    const a=ptAns(it),k=ptKey(it);let cat=c.p.code[0]==='L'?(c.p.type==='form'?'Nghe – ghi tên, số, chính tả':'Nghe hiểu chi tiết'):(PT_CAT[c.p.type]||'Đọc hiểu');
    if(!a.t)cat='Bỏ trống';else if(a.typed&&k&&k.split(/\s*\/\s*/).some(x=>x.length>2&&lev(a.typed,x)<=2))cat='Chính tả';
    cats[cat]=(cats[cat]||0)+1;wrong.push({p:c.p.code,no:it.no,a:a.t.slice(0,80),k:k.slice(0,80),cat})});
   if(c.items.length){S[s][0]+=ok;S[s][1]+=c.items.length}
   const l=ptLay(c);parts.push({p:c.p.code,n:c.p.paper+' '+c.p.name,s,c:ok,t:c.items.length,a:l.a,f:l.f,x:l.x})});
  /* Writing (bài viết đoạn văn) */
  const wr=[];
  for(const c of ctxs.filter(c=>c.p.type==='write')){const ta=c.card.querySelector('textarea');const tx=(ta&&ta.value||'').trim();ta&&(ta.disabled=true);
   const n=(tx.match(/\S+/g)||[]).length,min=c.p.min||20;let errs=null;
   if(n){try{errs=await ltCheck(tx)}catch(e){errs=null}}
   const e=errs?errs.filter(x=>x.cat!=='Văn phong').length:0;
   const pc=!n?0:errs?Math.round(100*(.4*Math.min(1,n/min)+.6*Math.max(0,1-e/Math.max(1,n/8)))):null;
   (errs||[]).forEach(x=>{cats[x.cat]=(cats[x.cat]||0)+1});
   wr.push({p:c.p.code,n:c.p.paper+' '+c.p.name,text:tx.slice(0,3000),words:n,min,pct:pc,errs:(errs||[]).slice(0,40),auto:!!errs||!n})}
  const pct=a=>a[1]?Math.round(100*a[0]/a[1]):null;
  const wp=[];if(S.W[1])wp.push(pct(S.W));wr.forEach(w=>{if(w.pct!=null)wp.push(w.pct)});
  const R={L:pct(S.L),R:pct(S.R),W:wp.length?Math.round(wp.reduce((x,y)=>x+y,0)/wp.length):null};
  const sk=[R.L,R.R,R.W].filter(x=>x!=null),tot=sk.length?Math.round(sk.reduce((x,y)=>x+y,0)/sk.length):0;
  const rep={type:'pt_gui',id:OPT.g||Date.now().toString(36)+Math.random().toString(36).slice(2,7),name:hs.name,age:hs.age,phone:hs.phone,level:lv,de:OPT.no,test:OPT.test,
   S,pct:R,tot,parts,wrong,cats,wr,url:location.origin+location.pathname};
  /* kết quả cho học sinh */
  const row=(n,a,p)=>'<tr><td>'+n+'</td><td><b>'+a+'</b></td><td>'+(p==null?'–':p+'%')+'</td></tr>';
  end.innerHTML='<h2>🎉 Con đã nộp bài!</h2><div class="sumhd"><img src="'+BOO+(tot>=80?'cheer':tot>=50?'wink':'fighting')+'.png"><b>'+tot+'%</b> '+esc(hs.name)+'</div>'+
   '<table class="res"><tr><th>Kỹ năng</th><th>Đúng</th><th>%</th></tr>'+(S.L[1]?row('🎧 Listening',S.L[0]+'/'+S.L[1],R.L):'')+(S.R[1]?row('📖 Reading',S.R[0]+'/'+S.R[1],R.R):'')+
   (R.W!=null?row('✍️ Writing',(S.W[1]?S.W[0]+'/'+S.W[1]:'')+(wr.length?(S.W[1]?' + ':'')+wr.length+' bài viết':''),R.W):'')+'</table>'+
   '<table class="res"><tr><th>Part</th><th>Đúng</th></tr>'+parts.filter(p=>p.t).map(p=>'<tr><td>'+esc(p.n)+'</td><td><b>'+p.c+'/'+p.t+'</b></td></tr>').join('')+'</table>'+
   '<p class="pts">Đang gửi kết quả về văn phòng…</p>';
  end.scrollIntoView({behavior:'smooth'});
  const ps=end.querySelector('.pts'),lai=h('button',{type:'button',class:'btn',hidden:true},'Gửi lại');ps.after(lai);
  ptCho(rep);xong=true;
  const gui=async()=>{lai.hidden=true;ps.textContent='Đang gửi kết quả về văn phòng…';
   if(await ptGui(rep)){ps.textContent='✅ Peekaboo đã nhận được bài của con. Cô sẽ báo kết quả cho ba mẹ.';sessionStorage.removeItem(SK);localStorage.removeItem(NK)}
   else{ps.textContent='⚠️ Chưa gửi được bài. Bài vẫn còn trên máy này. Con kiểm tra mạng rồi bấm Gửi lại, hoặc báo cô nhé.';lai.hidden=false}};
  lai.onclick=gui;await gui();
  }catch(e){console.error(e);if(xong)return;sb.disabled=false;all.forEach(i=>i.lock(false));ctxs.forEach(c=>c.card.querySelectorAll('textarea').forEach(x=>x.disabled=false));st.textContent='⚠️ Chưa nộp được. Bài của con vẫn còn, con bấm Nộp bài lại nhé.'}};
}
/* ---------------- Xem cả bài của bé (placement-test/?xem=1, mở trong khung ở mục Đề kiểm tra) ----------------
 Trang mẹ gửi dòng kết quả {pk:'ptx',v:'bai',r}. Đề hiện nguyên như lúc bé làm, câu sai khoanh đỏ, đáp án đúng ghi cạnh.
 Bài nộp trước khi lưu từng câu: câu không nằm trong danh sách sai thì điền đáp án đúng, câu sai thì điền chữ bé đã làm. */
const ptChuan=x=>String(x||'').replace(/^\d+\.\s*/,'').trim();
function ptCu(c,W){return{a:c.items.map(it=>{const w=W.find(x=>x.p===c.p.code&&+x.no===+it.no);
  if(w){if(!w.a)return null;return it.core.btns&&!it.core.btns.some(b=>b.dataset.v===w.a)?(it.core.btns.find(b=>b.textContent.trim()===w.a)||{dataset:{}}).dataset.v:w.a}
  if(it.dung!=null)return it.dung;
  for(const b of it.core.btns||[]){it.nap(b.dataset.v);if(it.correct())return b.dataset.v}return null}),f:[]}}
function ptBai(w){ /* bài viết: khoanh chỗ sai, ghi cách sửa ngay sau */
 const d=h('div',{class:'xw'});let i=0;const E=(w.errs||[]).filter(e=>e.bad&&e.cat!=='Văn phong').map(e=>Object.assign({},e)).sort((a,b)=>(a.at==null?0:a.at)-(b.at==null?0:b.at));
 E.forEach(e=>{const k=e.at!=null&&w.text.substr(e.at,e.bad.length)===e.bad?e.at:w.text.indexOf(e.bad,i);if(k<i)return;d.append(w.text.slice(i,k),h('span',{class:'kh'},e.bad),e.fix?h('span',{class:'xk'},e.fix):'');i=k+e.bad.length});
 d.append(w.text.slice(i));return d}
async function ptXem(app){
 document.body.classList.add('ptx');const cha=window.parent!==window?window.parent:null;
 const r=await new Promise(ok=>{const cho=h('section',{class:'card'},cha?'Đang mở bài của bé…':'Mở bài của bé từ mục Đề kiểm tra nhé.');app.append(cho);
  window.addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==cha||!e.data||e.data.pk!=='ptx'||e.data.v!=='bai')return;cho.remove();ok(e.data.r)});
  cha&&cha.postMessage({pk:'ptx',v:'san'},location.origin)});
 const ct=r.ct||{},W=ct.wrong||[],P=ct.parts||[],bai={};(ct.wr||[]).forEach(w=>bai[w.p]=w);
 const pc=x=>x===''||x==null?null:+x,ky=[['Listening',pc(r.l)],['Reading',pc(r.r)],['Writing',pc(r.wgv)!=null?pc(r.wgv):pc(r.w)]].filter(x=>x[1]!=null);
 const nav=h('div',{class:'xnav'}),in1=h('button',{type:'button',class:'btn'},'In, lưu PDF'),dong=h('button',{type:'button',class:'btn ghost'},'Đóng'),loc=h('button',{type:'button',class:'btn ghost','aria-pressed':'false'},'Chỉ xem câu sai');
 const bar=h('div',{class:'xbar'},h('div',{class:'xten'},h('b',{},r.ten),h('span',{},T.title.replace(/\s*·.*$/,'')+' Đề '+OPT.no)),nav,h('div',{class:'xnut'},loc,in1,dong));app.append(bar);
 in1.onclick=()=>window.print();dong.onclick=()=>cha&&cha.postMessage({pk:'ptx',v:'dong'},location.origin);
 loc.onclick=()=>{const on=document.body.classList.toggle('chisai');loc.setAttribute('aria-pressed',String(on));loc.textContent=on?'Xem cả bài':'Chỉ xem câu sai'};
 const ngay=/^(\d{4})-(\d\d)-(\d\d)/.exec(r.at||'');
 const so=W.length,bo=W.filter(w=>!w.a).length;
 app.append(h('section',{class:'card xdau'},h('div',{},h('h2',{},'Bài làm của '+r.ten),h('p',{},[r.tuoi?r.tuoi+' tuổi':'',T.title.replace(/\s*·.*$/,'')+' Đề '+OPT.no,ngay?ngay[3]+'/'+ngay[2]+'/'+ngay[1]:''].filter(Boolean).join(' · ')),
   h('p',{class:'xcg'},h('span',{class:'kh'},'chữ khoanh đỏ'),' là chỗ bé làm sai, ',h('span',{class:'xk'},'chữ xanh'),' là đáp án đúng.')),
  h('div',{class:'xdiem'},...ky.map(k=>h('div',{},h('b',{},k[1]+'%'),h('span',{},k[0]))),h('div',{class:'d'},h('b',{},String(so)),h('span',{},'câu sai'+(bo?', '+bo+' bỏ trống':''))))));
 const mount=h('div',{});app.append(mount);
 for(const p of T.parts){const q=P.find(x=>x.p===p.code);if(!q)continue;
  const c=await partCard(p,'pt',mount);c.card.querySelectorAll('.model,.wr .btn,.tipbox,.script').forEach(x=>x.remove());
  const cu=!q.a,n=cu?ptCu(c,W):{a:q.a,f:q.f,x:q.x};c.items.forEach(i=>i.reset());ptNap(c,n);let sai=0;
  c.items.forEach((it,i)=>{const w=W.find(x=>x.p===p.code&&+x.no===+it.no),ok=!w,v=n.a[i],k=ptChuan(ptKey(it)),el=it.el;
   it.mark(ok);it.lock(true);el.classList.add(ok?'xo':'xs');if(ok)return;sai++;
   const trong=v==null||v==='';const o=it.core.o||(trong?null:it.core.btns?it.core.btns.find(b=>b.getAttribute('aria-pressed')==='true'):it.core.inp);
   if(it.core.inp){const g=h('span',{class:'xg'+(trong?' tr':'')});it.core.inp.replaceWith(g);g.append(it.core.inp);if(trong)g.classList.add('kh');else{it.core.inp.hidden=true;g.append(h('span',{class:'kh'},v))}}
   else if(o&&!trong)o.classList.add('kh');
   else{const s=el.querySelector('.qn');s&&s.classList.add('kh')}
   if(it.core.btns)it.core.showKey();else if(it.chu)it.core.showKey();
   if(p.type==='dialogue'){it.core.hideKey();o&&!trong&&o.classList.add('kh')}
   const mat=trong&&cu&&it.chu;
   const ghi=h('span',{class:'xd'},trong?h('i',{},mat?'bài cũ chưa lưu câu bé chọn':'bỏ trống'):it.chu&&p.type!=='dialogue'?h('i',{},it.chu(v)):null,h('span',{class:'xk'},k));
   (p.type==='dialogue'?el:it.ckHost||el).append(ghi)});
  if(p.type==='write'){const w=bai[p.code]||{text:(q.f||[])[0]||'',words:0,min:p.min||20,errs:[]},ta=c.card.querySelector('.wr');
   ta.replaceChildren(h('p',{class:'xsl'},w.text?w.words+' từ (đề yêu cầu '+w.min+')'+(w.errs&&w.errs.length?', '+w.errs.length+' chỗ cần sửa':''):'Bé chưa viết phần này.'),w.text?ptBai(w):null);
   if(!w.text)ta.querySelector('.xsl').classList.add('xtr');if(w.errs&&w.errs.length||!w.text)c.card.classList.add('cosai')}
  c.card.querySelectorAll('.gap.lw').forEach(x=>{x.disabled=true;x.placeholder=cu?'Bài cũ chưa lưu câu này':'Bé chưa viết'});
  if(sai)c.card.classList.add('cosai');
  c.card.querySelector('.pscore').innerHTML=c.items.length?'<b>'+(c.items.length-sai)+'/'+c.items.length+'</b>':'';
  const b=h('button',{type:'button',class:sai||c.card.classList.contains('cosai')?'s':''},p.paper==='Listening'?'L'+p.code.slice(1):'RW'+p.code.slice(1),c.items.length?h('small',{},(c.items.length-sai)+'/'+c.items.length):null);
  b.onclick=()=>{if(!c.card.offsetParent)loc.click();c.card.scrollIntoView({behavior:'smooth',block:'start'})};nav.append(b)}
 app.append(h('p',{class:'xhet'},'Trung tâm Anh ngữ Peekaboo · 0888 545 159'))}
/* ---------------- lock + router ---------------- */
function lockView(app,done){
 const inp=h('input',{type:'password',placeholder:'Class password',autocomplete:'current-password'});const err=h('p',{class:'err'});
 const b=h('button',{class:'btn',type:'button'},'🔓 Open');
 const go=async()=>{err.textContent='Opening…';try{await V.unlock(inp.value);if(vanPhong()&&!OPT.gv)goiKho({type:'kho_luu',key:sessionStorage.getItem('pkv-'+V.meta.id)});done()}catch(e){err.textContent='Wrong password, please try again!'}};
 b.onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()};
 app.append(h('section',{class:'card lock'},h('img',{src:BOO+'wink.png',class:'lockm',alt:''}),h('h2',{style:'justify-content:center'},OPT.title||'Peekaboo Test Bank'),h('p',{},'Enter the class password to open this test.'),inp,b,err));inp.focus()}
/* Tab đang đăng nhập Giáo viên, Văn phòng hoặc Dashboard: mở thẳng, không hỏi mật khẩu lớp.
   Đọc bản riêng ở <kho>/gv/ (tools/kho_gv.py); chìa do Apps Script trả sau khi kiểm tài khoản (kho_key). Lỗi mạng thì về màn hình mật khẩu như cũ. */
const EP='https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec';
function staff(){const g=k=>{try{return JSON.parse(sessionStorage.getItem(k))}catch(e){return null}};
 const o=g('pk-office'),t=g('pk-portal');return o&&o.u&&o.p?{gv:o.u,pw:o.p}:t&&t[0]&&t[1]?{gv:t[0],pw:t[1]}:null}
async function staffVault(base,kho){
 const s=staff();if(!s)return null;
 try{const v=new EX.Vault(base+'gv/');if(await v.init())return v;
  const c=new AbortController(),hen=setTimeout(()=>c.abort(),20000);let j;
  try{j=await(await fetch(window.PKA_ENDPOINT||EP,{method:'POST',signal:c.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({type:'kho_key',gv:s.gv,pw:s.pw,kho})})).json()}finally{clearTimeout(hen)}
  if(!j.ok||!j.key)return null;
  sessionStorage.setItem('pkv-'+v.meta.id,j.key);return await v.init()?v:null}
 catch(e){console.warn('kho_key',e);return null}}
/* Văn phòng, Dashboard: 5 kho Mock Test (starters … pet) mở thẳng bằng chìa máy chủ trả (kho_key). Sau này đổi mật khẩu lớp thì chìa cũ không mở được:
   người đầu tiên nhập đúng mật khẩu mới, web gửi chìa mới cho máy chủ nhớ (kho_luu). Giáo viên, học sinh vẫn nhập mật khẩu lớp. */
function vanPhong(){try{const o=!sessionStorage.getItem('pka-assign')&&JSON.parse(sessionStorage.getItem('pk-office'));return o&&o.u&&o.p?{gv:o.u,pw:o.p}:null}catch(e){return null}}
async function goiKho(d){
 const s=vanPhong();if(!s)return null;const c=new AbortController(),hen=setTimeout(()=>c.abort(),20000);
 try{return await(await fetch(window.PKA_ENDPOINT||EP,{method:'POST',signal:c.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(Object.assign({gv:s.gv,pw:s.pw,kho:V.meta.id},d))})).json()}
 catch(e){console.warn(d.type,e);return null}finally{clearTimeout(hen)}}
async function moKho(){
 const j=await goiKho({type:'kho_key'});if(!j||!j.ok||!j.key)return false;
 const k='pkv-'+V.meta.id;sessionStorage.setItem(k,j.key);
 try{if(await V.init())return true}catch(e){}sessionStorage.removeItem(k);return false}
async function route(){
 const app=$('#app');B.cleanup&&B.cleanup();B.cleanup=null;app.innerHTML='';
 const hp=(location.hash.replace(/^#\/?/,'')||'').split('/');const r=hp[0];PAPER=hp[1]==='R'?'R':'L';stopClip();
 try{
  if(r==='present')await present(app);
  else if(r==='k1'||r==='k2'){if(r==='k2'){history.replaceState(null,'','#/k1/'+PAPER)}await practice(app,'k1')}
  else await home(app)}
 catch(e){console.error(e);app.append(h('section',{class:'card'},'Could not load the test: '+e.message))}}
B.app=async(opt)=>{
 OPT=opt;OPT.assets=opt.assets||'../../../assets/';BASE=opt.test+'/';V=new EX.Vault(opt.vault);
 const app=$('#app');
 const start=async()=>{T=await V.json(BASE+'test.json');document.title=T.title+' · PEEKABOO';const t=$('#ttl');if(t)t.textContent=T.title;if(opt.pt){app.innerHTML='';try{await ptView(app)}catch(e){console.error(e);app.append(h('section',{class:'card'},'Could not load the test: '+e.message))}return}window.addEventListener('hashchange',route);route()};
 const hk=(location.hash.match(/[#&]k=([^&]+)/)||[])[1];if(hk)history.replaceState(null,'',location.pathname+location.search);
 try{let ok=await V.init();if(!ok&&hk){try{await V.unlock(decodeURIComponent(hk));ok=true}catch(e){}}if(!ok&&opt.gv){const v=await staffVault(opt.vault,opt.gv);if(v){V=v;ok=true}}if(!ok&&!opt.gv&&!opt.pt&&vanPhong()){app.innerHTML='<section class="card" role="status">Đang mở đề…</section>';ok=await moKho();app.innerHTML=''}if(ok)start();else{app.innerHTML='';lockView(app,start)}}
 catch(e){app.innerHTML='';app.append(h('section',{class:'card'},'Could not load the test data.'))}};
})();
