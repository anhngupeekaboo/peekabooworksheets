/* fly.js – Flyers add-on: "làm bài trực tiếp trên đề".
   Loaded after exam.js on the Flyers site only. Wraps EX.renderPart and acts on part.ui:
     L3  – a letter box next to each name (A–H, upper or lower case)
     L4  – tap the picture A / B / C itself
     L5  – colour palette + pen on the picture, write boxes on the picture (part.objs)
     RW1 – drag or tap words from the box onto the lines
     RW2 – drag or tap answers A–H into the conversation
     RW3 – drag or tap words from the box into the story
     RW4 – the 3 choices for each gap sit in a table under the text, as on the paper
     RW5 – after Final Review the evidence sentence is highlighted in the story
   Item objects keep the PK.flow interface, so practice and full tests both work. */
(()=>{
const h=PK.h;
const R0=EX.renderPart;
const HINT={
 L3:'👉 Gõ chữ cái của bức tranh (A–H) vào ô cạnh mỗi tên. Viết hoa hay viết thường đều được.',
 L4:'👉 Chạm thẳng vào bức tranh A, B hoặc C trên đề để chọn.',
 L5:'👉 Chọn màu ở thanh màu rồi dùng bút tô thẳng lên đồ vật trong tranh. Muốn gõ chữ vào ô trắng trên tranh thì bấm ✋ cất bút trước. Chọn 🧽 để tẩy.',
 RW1:'👉 Kéo từ trong khung thả vào chỗ trống (hoặc chạm vào từ rồi chạm vào chỗ trống). Vẫn có thể gõ trực tiếp.',
 RW2:'👉 Kéo câu trả lời A–H thả vào chỗ trống trong hội thoại (hoặc chạm vào câu rồi chạm vào chỗ trống).',
 RW3:'👉 Kéo từ trong khung thả vào chỗ trống trong truyện (hoặc chạm vào từ rồi chạm vào chỗ trống).',
 RW4:'👉 Chọn đáp án ngay trong bảng bên dưới đoạn văn: mỗi hàng là một chỗ trống.'};
const toast=m=>PK.toast&&PK.toast(m);
EX.renderPart=async(V,part,mount,mode)=>{
 if(part.ui==='L5'&&part.objs)return paint(V,part,mount,mode);
 const r=await R0(V,part,mount,mode);
 const ui=part.ui;if(!ui)return r;
 const card=r.card;card.classList.add('fly','fly-'+ui);
 if(HINT[ui])card.querySelector('.rub').append(h('div',{class:'wc lhint'},HINT[ui]));
 try{
  if(ui==='L3')l3(part,r);
  else if(ui==='L4')l4(part,r);
  else if(ui==='RW1')rw1(part,r,card);
  else if(ui==='RW2')rw2(part,r,card);
  else if(ui==='RW3')rw3(part,r,card);
  else if(ui==='RW4')rw4(part,r,card);
  else if(ui==='RW5')rw5(part,r,card);
 }catch(e){console.error('fly',ui,e)}
 return r};

/* ---------- L3: letter box ---------- */
function l3(part,r){
 r.items.forEach(it=>{const box=it.el;if(!box)return;const ch=box.querySelector('.ch');if(!ch)return;
  const btns=[...ch.querySelectorAll('button')];ch.style.display='none';
  const inp=h('input',{class:'gap fl3',type:'text',maxlength:'1',autocomplete:'off',autocapitalize:'characters',spellcheck:'false','aria-label':'Chữ cái đáp án'});
  const tag=h('span',{class:'fl3k',hidden:true});
  box.querySelector('.row').append(inp,tag);
  const o={retry:it.retry,reset:it.reset,mark:it.mark,lock:it.lock,reveal:it.reveal};
  inp.addEventListener('input',()=>{const v=inp.value.trim().toUpperCase();inp.value=v;
   const b=btns.find(x=>x.textContent===v);
   if(b)b.click();else{o.retry();if(v)toast('Chữ '+v+' không có trong các lựa chọn ('+btns.map(x=>x.textContent).join(', ')+').')}});
  it.focus=()=>inp.focus();
  it.mark=ok=>{o.mark(ok);inp.classList.toggle('ok',ok);inp.classList.toggle('bad',!ok)};
  it.lock=b=>{o.lock(b);inp.disabled=b};
  it.retry=()=>{o.retry();inp.value='';inp.classList.remove('bad')};
  it.reveal=()=>{o.reveal();const right=btns.find(x=>x.classList.contains('right'));
   if(right&&inp.value!==right.textContent){tag.textContent='✔ '+right.textContent;tag.hidden=false;inp.classList.add('bad')}};
  it.reset=()=>{o.reset();inp.value='';inp.disabled=false;inp.className='gap fl3';tag.hidden=true}});
}
/* ---------- L4: tap the picture ---------- */
function l4(part,r){
 r.items.forEach(it=>{const box=it.el;if(!box)return;const img=box.querySelector('img.qimg');const ch=box.querySelector('.ch');if(!img||!ch)return;
  const btns=[...ch.querySelectorAll('button')];if(btns.length<2)return;ch.style.display='none';
  const wrap=h('div',{class:'fl4'});img.replaceWith(wrap);wrap.append(img);
  const n=btns.length;
  const zones=btns.map((b,i)=>{const z=h('button',{type:'button',class:'fl4z','aria-label':'Chọn tranh '+b.textContent,style:'left:'+(i*100/n)+'%;width:'+(100/n)+'%'},h('span',{class:'fl4t'},'✓'));
   z.onclick=()=>{if(b.disabled)return;b.click();sync()};wrap.append(z);return z});
  const sync=()=>zones.forEach((z,i)=>{const b=btns[i];z.classList.toggle('on',b.getAttribute('aria-pressed')==='true');
   z.classList.toggle('right',b.classList.contains('right'));z.classList.toggle('wrong',b.classList.contains('wrong'));z.disabled=b.disabled});
  const o={retry:it.retry,reset:it.reset,mark:it.mark,lock:it.lock,reveal:it.reveal};
  it.focus=()=>{wrap.scrollIntoView({block:'center'});zones[0].focus()};
  it.mark=ok=>{o.mark(ok);zones.forEach(z=>z.classList.remove('ok','bad'));const z=zones.find(z=>z.classList.contains('on'));z&&z.classList.add(ok?'ok':'bad')};
  it.lock=b=>{o.lock(b);sync()};
  it.retry=()=>{o.retry();zones.forEach(z=>z.classList.remove('ok','bad'));sync()};
  it.reveal=()=>{o.reveal();sync()};
  it.reset=()=>{o.reset();zones.forEach(z=>z.classList.remove('ok','bad'));sync()};
  sync()});
}
/* ---------- drag / tap from a bank into gaps ---------- */
// chips: [{el,val}] ; targets: elements ; fill(target,val) ; used(): Set of values in use
function bank(card,chips,targets,fill,usedVals,opt={}){
 let sel=null;
 const setSel=c=>{sel=c;chips.forEach(x=>x.el.classList.toggle('pick',x===c));card.classList.toggle('picking',!!c)};
 const refresh=()=>{const u=usedVals();chips.forEach(c=>c.el.classList.toggle('used',u.has(c.val)))};
 const drop=(t,c)=>{if(!t||t.disabled){return false}fill(t,c.val);setSel(null);setTimeout(refresh,0);return true};
 const findT=(x,y)=>{const e=document.elementFromPoint(x,y);if(!e)return null;return targets.find(t=>t===e||t.contains(e))||null};
 chips.forEach(c=>{const el=c.el;el.classList.add('flchip');el.setAttribute('role','button');el.tabIndex=0;el.style.touchAction=opt.touch||'none';
  let st=null,ghost=null,over=null;
  el.addEventListener('pointerdown',e=>{if(e.button)return;st={x:e.clientX,y:e.clientY,id:e.pointerId};el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',e=>{if(!st)return;
   if(!ghost&&Math.hypot(e.clientX-st.x,e.clientY-st.y)>8){ghost=h('div',{class:'flghost'},opt.ghost?opt.ghost(c):c.val);document.body.append(ghost)}
   if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';const t=findT(e.clientX,e.clientY);if(t!==over){over&&over.classList.remove('flover');over=t;over&&over.classList.add('flover')}}});
  const end=e=>{if(!st)return;const g=ghost;st=null;ghost=null;over&&over.classList.remove('flover');over=null;
   if(g){g.remove();const t=findT(e.clientX,e.clientY);if(t)drop(t,c)}
   else setSel(sel===c?null:c)};
  el.addEventListener('pointerup',end);
  el.addEventListener('pointercancel',()=>{ghost&&ghost.remove();ghost=null;st=null;over&&over.classList.remove('flover');over=null});
  el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();setSel(sel===c?null:c)}})});
 targets.forEach(t=>{
  t.addEventListener('pointerdown',e=>{if(sel&&!t.disabled)e.preventDefault()},true);
  t.addEventListener('click',e=>{if(!sel||t.disabled||t._flFilling)return;e.preventDefault();e.stopImmediatePropagation();drop(t,sel)},true)});
 card.addEventListener('input',refresh);
 new MutationObserver(()=>{clearTimeout(bank._t);bank._t=setTimeout(refresh,30)}).observe(card,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','disabled']});
 refresh();
 return {refresh};
}
// pick an option in the shared bottom sheet programmatically
function viaSheet(btn,match){
 if(btn.disabled)return;btn._flFilling=true;btn.click();btn._flFilling=false;
 const sh=document.querySelector('.bsheet');if(!sh)return;
 const o=[...sh.querySelectorAll('.bopt')].find(match);
 if(o)o.click();else sh.hidden=true}
/* ---------- RW1 ---------- */
function rw1(part,r,card){
 const bk=card.querySelector('.rub .bank');if(!bk)return;
 const chips=[...bk.querySelectorAll('.wb')].filter(w=>!w.classList.contains('used')).map(el=>({el,val:el.textContent.trim()}));
 const ins=[...card.querySelectorAll('.apanel input.gap')];
 const norm=s=>PK.norm(s);
 bank(card,chips,ins,(t,v)=>{t.value=v;t.dispatchEvent(new Event('input',{bubbles:true}))},
  ()=>new Set(chips.filter(c=>ins.some(i=>norm(i.value)===norm(c.val))).map(c=>c.val)));
 // keep the word box in view while working
 const sh=card.querySelector('.sheet');if(sh){sh.before(bk)}bk.classList.add('flstick');
}
/* ---------- RW2 ---------- */
function rw2(part,r,card){
 const ol=card.querySelector('.dopts');if(!ol)return;ol.classList.add('flstick');
 const chips=[...ol.querySelectorAll('.dopt')].filter(d=>!d.classList.contains('used')).map(el=>({el,val:el.querySelector('b').textContent.trim()}));
 const btns=[...card.querySelectorAll('.gapbtn')];
 const cur=b=>{const x=b.querySelector('.gv b');return x?x.textContent.trim():null};
 bank(card,chips,btns,(t,v)=>viaSheet(t,o=>o.querySelector('b').textContent.trim()===v),
  ()=>new Set(btns.map(cur).filter(Boolean)),{ghost:c=>c.el.textContent,touch:'pan-y'});
}
/* ---------- RW3 ---------- */
function rw3(part,r,card){
 const bk=card.querySelector('.czbank');if(!bk)return;bk.classList.add('flstick');
 const chips=[...bk.querySelectorAll('.czw')].filter(w=>!w.classList.contains('ex')).map(el=>({el,val:el.textContent.trim()}));
 const btns=[...card.querySelectorAll('.czbtn')];
 const cur=b=>{const g=b.querySelector('.gv');if(!g||!b.classList.contains('set'))return null;const s=g.querySelector('s');return s?s.textContent.trim():g.textContent.trim()};
 bank(card,chips,btns,(t,v)=>viaSheet(t,o=>o.querySelector('span').textContent.trim()===v),()=>new Set(btns.map(cur).filter(Boolean)));
}
/* ---------- RW4: option table under the text ---------- */
function rw4(part,r,card){
 const cz=card.querySelector('.cloze');if(!cz)return;
 const btns=[...cz.querySelectorAll('.czbtn')];const qs=(part.items||[]).filter(q=>!q.example);
 const ex=(part.items||[]).find(q=>q.example);
 const tb=h('div',{class:'fl4tab',role:'table'});
 if(ex)tb.append(h('div',{class:'fl4row ex'},h('span',{class:'n'},'Example'),h('span',{class:'o on'},[].concat(ex.answer)[0])));
 const rows=[];
 qs.forEach((q,k)=>{const b=btns[k];if(!b||!q.options)return;
  const os=q.options.map(w=>{const o=h('button',{type:'button',class:'o'},w);o.onclick=()=>{if(b.disabled)return;viaSheet(b,x=>x.querySelector('span').textContent.trim()===w)};return o});
  const row=h('div',{class:'fl4row'},h('span',{class:'n'},String(q.no)),...os);tb.append(row);rows.push({b,os,q,row})});
 cz.after(tb);
 r.items.forEach((it,k)=>{const R=rows.find(x=>x.b===it.el);if(!R)return;const rv=it.reveal,rs=it.reset;it.reveal=()=>{rv();R.fin=true;sync()};it.reset=()=>{rs();R.fin=false;sync()}});
 const val=b=>{if(!b.classList.contains('set'))return null;const g=b.querySelector('.gv');const s=g.querySelector('s');if(s)return s.textContent.trim();if(g.querySelector('b'))return null;return g.textContent.trim()};
 const sync=()=>rows.forEach(R=>{const {b,os,q,row}=R;const v=val(b);
  os.forEach(o=>{const w=o.textContent;o.classList.toggle('on',w===v);o.disabled=b.disabled;
   o.classList.toggle('right',!!R.fin&&w===q.answer);o.classList.toggle('wrong',!!R.fin&&w===v&&w!==q.answer)});
  row.classList.toggle('ok',b.classList.contains('ok'));row.classList.toggle('bad',b.classList.contains('bad'))});
 new MutationObserver(()=>{clearTimeout(rw4._t);rw4._t=setTimeout(sync,20)}).observe(card,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','disabled']});
 sync();
}
/* ---------- RW5: highlight evidence after Final Review ---------- */
function rw5(part,r,card){
 const st=card.querySelector('.story');if(!st)return;
 const orig=st.innerHTML;const qs=(part.items||[]).filter(q=>!q.example);
 r.items.forEach((it,k)=>{const q=qs[k];if(!q||!q.ev)return;const rv=it.reveal,rs=it.reset;
  it.reveal=()=>{rv();mark(q)};it.reset=()=>{rs();st.innerHTML=orig}});
 function mark(q){
  const ev=q.ev;let html=st.innerHTML;const i=html.indexOf(ev);if(i<0)return;
  let inner=ev;if(q.evAns){const j=ev.indexOf(q.evAns);if(j>=0)inner=ev.slice(0,j)+'<b class="flans">'+q.evAns+'</b>'+ev.slice(j+q.evAns.length)}
  st.innerHTML=html.slice(0,i)+'<mark class="flev" data-n="'+q.no+'">'+inner+'</mark>'+html.slice(i+ev.length)}
}
/* ---------- L5: palette + pen on the picture ---------- */
const COL={red:'#e53935',blue:'#1e66d0',green:'#2e9d48',yellow:'#ffd600',orange:'#ff8c1a',pink:'#ff7eb6',purple:'#8e44ad',brown:'#8d5a2b',black:'#222',grey:'#9e9e9e',gray:'#9e9e9e'};
const VI={red:'đỏ',blue:'xanh dương',green:'xanh lá',yellow:'vàng',orange:'cam',pink:'hồng',purple:'tím',brown:'nâu',black:'đen',grey:'xám',gray:'xám'};
async function paint(V,part,mount,mode){
 // part.objs = {object:[[img,x,y],...]} (percent of the page image) ; part.exObj / items[0].object for the example
 const p2=Object.assign({},part,{items:[],ui:null});
 const r=await R0(V,p2,mount,mode);const card=r.card;card.classList.add('fly','fly-L5');
 card.querySelector('.rub').append(h('div',{class:'wc lhint'},HINT.L5));
 const sheet=card.querySelector('.sheet');const panel=card.querySelector('.apanel');panel&&panel.remove();sheet.style.gridTemplateColumns='1fr';
 const pgs=[...card.querySelectorAll('.pg')];
 const ts=card.querySelector('.tscript');const tb=ts&&ts.previousElementSibling;if(tb){tb.hidden=true;ts.hidden=true}
 {const au=card.querySelector('audio');const cl=au&&tb?(part.items||[]).filter(q=>!q.example&&q.clip):[];
  if(cl.length){const cb=h('div',{class:'clips'},h('b',{},'🎧 Nghe lại đoạn có đáp án:'));
   cl.forEach(q=>{const lb=q.text||q.object||'';cb.append(h('button',{type:'button',class:'btn ghost clip',onclick:()=>EX.playClip(au,q.clip)},'🔊 Câu '+q.no+(lb&&lb.length<=24?' · '+lb:'')))});tb.append(cb)}}
 const ex=part.items.find(q=>q.example);const qs=part.items.filter(q=>!q.example);
 const pts=o=>(part.objs[o]||[]).map(p=>p.length===2?[0,p[0],p[1]]:p);
 // palette
 let ink=null,size=1;
 const pal=h('div',{class:'flpal'},h('span',{class:'wc'},'Bút màu: '));
 const sw=[...(part.colours||Object.keys(COL)),'erase'].map(c=>{const b=h('button',{type:'button',class:'flsw'+(c==='erase'?' er':''),title:c==='erase'?'Tẩy':c+' – '+(VI[c]||c),'aria-label':c==='erase'?'Tẩy':c,'aria-pressed':'false',style:c==='erase'?'':'background:'+(COL[c]||c)},c==='erase'?'🧽':'');
  b.onclick=()=>{ink=c;sw.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));lab.textContent=c==='erase'?'đang tẩy':(c+' ('+(VI[c]||c)+')');pgs.forEach(pg=>pg.classList.add('pen'))};return b});
 const lab=h('b',{class:'flink'},'chưa chọn màu');
 const szb=[['S',.6],['M',1],['L',1.7]].map(([t,v])=>{const b=h('button',{type:'button',class:'flsz','aria-pressed':String(v===1),title:'Cỡ bút '+t},t);b.onclick=()=>{size=v;szb.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))};return b});
 const off=h('button',{type:'button',class:'flsz',title:'Cất bút để cuộn trang'},'✋');off.onclick=()=>{ink=null;sw.forEach(x=>x.setAttribute('aria-pressed','false'));lab.textContent='đã cất bút';pgs.forEach(pg=>pg.classList.remove('pen'))};
 pal.append(...sw,h('span',{class:'wc'},' → '),lab,h('span',{class:'flsep'}),...szb,off);sheet.before(pal);
 // canvases
 const layers=pgs.map((pg,pi)=>{const cv=h('canvas',{class:'flcv'});pg.append(cv);const img=pg.querySelector('img');
  const L={pg,cv,img,strokes:[]};
  const fit=()=>{const w=img.naturalWidth||1000,hh=img.naturalHeight||1000;const k=Math.min(1,1400/w);cv.width=Math.round(w*k);cv.height=Math.round(hh*k);redraw(L)};
  if(img.complete&&img.naturalWidth)fit();else img.addEventListener('load',fit);
  let cur=null;
  const P=e=>{const R=cv.getBoundingClientRect();return [(e.clientX-R.left)/R.width*100,(e.clientY-R.top)/R.height*100]};
  cv.addEventListener('pointerdown',e=>{if(!ink){return}if(allLocked())return;e.preventDefault();cv.setPointerCapture(e.pointerId);
   cur={c:ink,w:size,p:[P(e)]};if(ink==='erase'){erase(L,cur.p[0],size)}else{L.strokes.push(cur)}redraw(L)});
  cv.addEventListener('pointermove',e=>{if(!cur)return;e.preventDefault();const p=P(e);if(cur.c==='erase'){erase(L,p,cur.w)}else cur.p.push(p);redraw(L)});
  const up=()=>{cur=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  return L});
 function erase(L,[x,y],w){const R=3.2*w;L.strokes.forEach(s=>{if(s.fixed)return;s.p=s.p.filter(([a,b])=>Math.hypot(a-x,(b-y)*aspect(L))>R)});L.strokes=L.strokes.filter(s=>s.p.length)}
 const aspect=L=>(L.cv.height||1)/(L.cv.width||1);
 function redraw(L){const c=L.cv.getContext('2d');const W=L.cv.width,H=L.cv.height;c.clearRect(0,0,W,H);
  c.globalCompositeOperation='multiply';c.lineCap='round';c.lineJoin='round';
  L.strokes.forEach(s=>{c.strokeStyle=COL[s.c]||s.c;c.fillStyle=c.strokeStyle;c.globalAlpha=.6;c.lineWidth=W*0.028*s.w;
   c.beginPath();s.p.forEach(([x,y],i)=>{const X=x/100*W,Y=y/100*H;i?c.lineTo(X,Y):c.moveTo(X,Y)});if(s.p.length===1){c.lineTo(s.p[0][0]/100*W+.1,s.p[0][1]/100*H)}c.stroke()});
  c.globalAlpha=1;c.globalCompositeOperation='source-over'}
 // colour found on an object = colour with most pen points near it; each pen point counts only for the nearest object
 const R=7;
 function tallyAt(o){const tally={};const all=Object.keys(part.objs);
  layers.forEach((L,li)=>{const a=aspect(L);const near=(k,px,py)=>pts(k).filter(p=>(layers[p[0]]||layers[0])===L).reduce((m,[,x,y])=>Math.min(m,Math.hypot(px-x,(py-y)*a)),1e9);
   L.strokes.forEach(s=>{if(s.fixed)return;s.p.forEach(([px,py])=>{const d=near(o,px,py);if(d>=R*s.w**.5+1)return;
    if(all.some(k=>k!==o&&near(k,px,py)<d))return;tally[s.c]=(tally[s.c]||0)+1})})});
  return tally}
 function colourAt(o){const t=tallyAt(o);let best=null,n=0;Object.entries(t).forEach(([c,k])=>{if(k>n){n=k;best=c}});return best}
 // q.colour may be a list: 8+ colours = any colour is fine; otherwise every listed colour must be there
 function colourOk(q){const want=[].concat(q.colour);const t=tallyAt(q.object);
  if(want.length>=8)return Object.keys(t).length>0;
  if(want.length===1)return colourAt(q.object)===want[0];
  return want.every(c=>t[c]>0)}
 // example: pre-coloured
 if(ex&&ex.object&&ex.colour){pts(ex.object).forEach(([im,x,y])=>{const L=layers[im]||layers[0];const s={c:ex.colour,w:1.6,fixed:true,p:[]};
   for(let t=0;t<=12;t++){const a=t/12*Math.PI*2;s.p.push([x+Math.cos(a)*2.2,y+Math.sin(a)*2.2*(1/aspect(L)||1)])}s.p.push([x,y]);L.strokes.push(s)})}
 // write boxes
 const fbBox=h('div',{class:'odfb flfb'});sheet.after(fbBox);
 const items=[];const allLocked=()=>items.length&&items.every(i=>i.locked);
 if(ex&&ex.object&&ex.write){pts(ex.object).slice(0,1).forEach(([im,x,y])=>{const s=h('span',{class:'flw ex',style:'left:'+x+'%;top:'+y+'%'},h('b',{},[].concat(ex.write)[0]));(pgs[im]||pgs[0]).append(s)})}
 qs.forEach(q=>{
  const fb=h('div',{class:'fb',hidden:true});fb.innerHTML='<b>Câu '+q.no+':</b> <span class="k">'+q.keyText+'</span>'+(q.ex?'<br>'+q.ex:'');fbBox.append(fb);
  const marks=[];
  const it={q,ok:false,locked:false,el:pgs[0],
   lock:b=>{it.locked=b;inp&&(inp.disabled=b)},
   reveal:()=>{fb.hidden=false;pts(q.object).forEach(([im,x,y])=>{const m=h('span',{class:'flkey',style:'left:'+x+'%;top:'+y+'%;'+(q.colour&&[].concat(q.colour).length<8?'--c:'+(COL[[].concat(q.colour)[0]]||[].concat(q.colour)[0]):'')},String(q.no));(pgs[im]||pgs[0]).append(m);marks.push(m)});
    if(inp&&!it.ok){inp.classList.add('shown');tag.textContent='✔ '+[].concat(q.write)[0];tag.hidden=false}},
   mark:ok=>{marks.forEach(m=>m.remove());marks.length=0;pts(q.object).slice(0,1).forEach(([im,x,y])=>{const m=h('span',{class:'flres '+(ok?'ok':'bad'),style:'left:'+x+'%;top:'+y+'%'},ok?'✓':'✗');(pgs[im]||pgs[0]).append(m);marks.push(m)});
    if(inp){inp.classList.toggle('ok',ok);inp.classList.toggle('bad',!ok)}},
   reset:()=>{it.ok=false;it.locked=false;marks.forEach(m=>m.remove());marks.length=0;fb.hidden=true;
    if(inp){inp.value='';inp.disabled=false;inp.className='gap';tag.hidden=true}
    else layers.forEach(L=>{L.strokes=L.strokes.filter(s=>s.fixed);redraw(L)})}};
  let inp=null,tag=null;
  if(q.write){const [im,x,y]=pts(q.object)[0]||[0,50,50];
   inp=PK.mkGap(Math.max(4.5,String([].concat(q.write)[0]).length*.75+1.5));inp.setAttribute('aria-label','Chữ cần viết');
   tag=h('span',{class:'ans',hidden:true});
   const w=h('span',{class:'flw'},inp,tag);w.style.left=x+'%';w.style.top=y+'%';(pgs[im]||pgs[0]).append(w);
   it.answered=()=>inp.value.trim()!=='';it.correct=()=>PK.match(inp.value,[].concat(q.write));it.focus=()=>inp.focus();
   it.retry=()=>{inp.value='';inp.classList.remove('bad');marks.forEach(m=>m.remove());marks.length=0}}
  else{
   it.correct=()=>colourOk(q);
   it.focus=()=>{pgs[0].scrollIntoView({block:'center'})};
   it.retry=()=>{marks.forEach(m=>m.remove());marks.length=0;
    // wipe paint near this object so the child can colour again
    pts(q.object).forEach(([im,x,y])=>{const L=layers[im]||layers[0];erase(L,[x,y],2.2);redraw(L)})}}
  items.push(it)});
 // colour items: "answered" = at least as many objects coloured as colour items (order-free)
 const colourQs=items.filter(i=>!i.q.write);
 const anyCol=()=>layers.some(L=>L.strokes.some(s=>!s.fixed));
 colourQs.forEach(i=>{i.answered=()=>anyCol()});
 if(mode==='practice'&&items.length){const fm=h('div',{style:'margin-top:14px'});(tb||fbBox).before(fm);
  PK.flow(fm,items,{allowBlank:false,onStage:s=>{if(tb){tb.hidden=s!=='final';if(s!=='final')ts.hidden=true}}})}
 return {items,manual:null,card,showT:()=>{if(tb)tb.hidden=false}};
}
})();
