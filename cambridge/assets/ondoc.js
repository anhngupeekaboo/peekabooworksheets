/* ondoc.js – "làm bài trực tiếp trên đề" for practice parts that carry part.ondoc.
   Loaded after exam.js; wraps EX.renderPart and leaves every other part untouched.
   part.ondoc:
     'lines' – L1: bigger name tags that cover the printed names
     'tick'  – choice parts: option buttons sit on the page (items[].spots = {label:[img,x,y]})
     'write' – gap parts: inputs sit on the dashes of the page (items[].spot = [img,x,y])
     'under' – gap parts: each question box goes right under its picture (items[].img)
     'cloze' – R&W Part 4: passage first, in large print, options after it
     'paint' – L4: pick an ink, then tap the object on the picture (part.objs = {object:[img,x,y]}) */
(()=>{
const h=(t,a={},...c)=>{const e=document.createElement(t);for(const[k,v]of Object.entries(a)){if(k==='class')e.className=v;else if(k==='style')e.style.cssText=v;else if(k.startsWith('on'))e[k]=v;else if(v!==false&&v!=null)e.setAttribute(k,v===true?'':v)}e.append(...c.flat().filter(x=>x!=null));return e};
const COL={red:'#e53935',blue:'#1e66d0',green:'#2e9d48',yellow:'#ffd600',orange:'#ff8c1a',pink:'#ff7eb6',purple:'#8e44ad',brown:'#8d5a2b',black:'#222',grey:'#9e9e9e',gray:'#9e9e9e'};
const VI={red:'đỏ',blue:'xanh dương',green:'xanh lá',yellow:'vàng',orange:'cam',pink:'hồng',purple:'tím',brown:'nâu',black:'đen',grey:'xám',gray:'xám'};
const HINT={
 tick:'👉 Bấm thẳng vào ô vuông trên đề để đánh dấu. Muốn đổi thì bấm ô khác.',
 write:'👉 Gõ từ vào ô ngay trên chỗ trống của đề.',
 under:'👉 Mỗi câu hỏi nằm ngay dưới bức tranh của nó.',
 paint:'👉 Chọn màu mực ở thanh màu, rồi chạm vào đồ vật trên tranh để tô. Chọn 🧽 để xoá màu đã tô.'};
const place=(el,pg,x,y)=>{el.classList.add('odpos');el.style.left=x+'%';el.style.top=y+'%';pg.append(el)};
const R0=EX.renderPart;
EX.renderPart=async(V,part,mount,mode)=>{
 const od=part.ondoc;
 if(od==='paint')return paint(V,part,mount,mode);
 const r=await R0(V,part,mount,mode);
 if(!od)return r;
 const card=r.card;card.classList.add('od','od-'+od);
 if(HINT[od])card.querySelector('.rub').append(h('div',{class:'wc lhint'},HINT[od]));
 const sheet=card.querySelector('.sheet'),pages=card.querySelector('.pages'),panel=card.querySelector('.apanel');
 const pgs=pages?[...pages.querySelectorAll('.pg')]:[];
 const all=part.items||[],qs=all.filter(q=>!q.example);
 const fbl=()=>{let f=card.querySelector('.odfb');if(!f){f=h('div',{class:'odfb'});sheet.after(f)}return f};
 if(od==='tick'&&pgs.length){
  r.items.forEach((it,k)=>{const q=qs[k];if(!q||!q.spots)return;
   const box=it.el;const btns=[...box.querySelectorAll('.ch button')];
   btns.forEach(b=>{const s=q.spots[b.textContent];if(!s)return;b.classList.add('odbtn');b.dataset.l=b.textContent;b.title='Câu '+q.no+' – '+b.textContent;place(b,pgs[s[0]],s[1],s[2])});
   const fb=box.querySelector('.fb');if(fb){fb.prepend(h('b',{},'Câu '+q.no+': '));fbl().append(fb)}
   const clr=()=>btns.forEach(b=>b.classList.remove('ok','bad'));
   const m=it.mark,rt=it.retry,rs=it.reset;
   it.mark=ok=>{m(ok);clr();const s=btns.find(b=>b.getAttribute('aria-pressed')==='true');s&&s.classList.add(ok?'ok':'bad')};
   it.retry=()=>{rt();clr()};it.reset=()=>{rs();clr()};
   it.focus=()=>{btns[0]&&btns[0].scrollIntoView({block:'center'});btns[0]&&btns[0].focus()}});
  panel.style.display='none';sheet.style.gridTemplateColumns='1fr'}
 if(od==='write'&&pgs.length){
  r.items.forEach((it,k)=>{const q=qs[k];if(!q||!q.spot)return;
   const box=panel.querySelectorAll('.qa:not(.ex0)')[k];if(!box)return;
   const inp=box.querySelector('input');if(!inp)return;
   const wrap=h('span',{class:'odin'},h('small',{},String(q.no)));place(wrap,pgs[q.spot[0]],q.spot[1],q.spot[2]);wrap.append(inp);
   inp.style.width=Math.max(4.5,String([].concat(q.answer)[0]).length*0.8+1.6)+'em';
   const fb=box.querySelector('.fb');if(fb){fb.prepend(h('b',{},'Câu '+q.no+': '));fbl().append(fb)}
   const m=it.mark,rs=it.reset,rt=it.retry;
   it.mark=ok=>{m(ok);wrap.classList.toggle('ok',ok);wrap.classList.toggle('bad',!ok)};
   it.reset=()=>{rs();wrap.classList.remove('ok','bad')};it.retry=()=>{rt();wrap.classList.remove('bad')}});
  panel.style.display='none';sheet.style.gridTemplateColumns='1fr'}
 if(od==='under'&&pgs.length){
  const boxes=[...panel.querySelectorAll(':scope > .qa')];
  const grp=pgs.map(pg=>{const g=h('div',{class:'odgrp'});pg.after(g);return g});
  boxes.forEach((b,i)=>{const q=all[i];const g=grp[Math.min(q&&q.img!=null?q.img:0,grp.length-1)];g.append(b)});
  pages.classList.add('odstack');sheet.style.gridTemplateColumns='1fr'}
 if(od==='cloze'){
  const cz=panel.querySelector('.cloze');
  if(cz){sheet.before(cz);const hd=cz.querySelector('.czh');
   if(pgs.length>1){pgs[0].classList.add('odtopic');(hd||cz.firstChild).after(pgs[0])}}}
 return r;
};
/* ---------- L4: pick an ink, tap the object ---------- */
async function paint(V,part,mount,mode){
 const p2=Object.assign({},part,{items:[],ondoc:null});
 const r=await R0(V,p2,mount,mode);const card=r.card;card.classList.add('od','od-paint');
 card.querySelector('.rub').append(h('div',{class:'wc lhint'},HINT.paint));
 const sheet=card.querySelector('.sheet');const panel=card.querySelector('.apanel');panel&&panel.remove();sheet.style.gridTemplateColumns='1fr';
 const pgs=[...card.querySelectorAll('.pg')];
 const ts=card.querySelector('.tscript');const tb=ts&&ts.previousElementSibling;if(tb){tb.hidden=true;ts.hidden=true}
 const ex=part.items.find(q=>q.example);const qs=part.items.filter(q=>!q.example);
 const exObj=part.exObj,exCol=part.exColour;
 let ink=null,paintMap={};
 const pal=h('div',{class:'odpal'},h('span',{class:'wc'},'Màu mực: '));
 const sw=[...(part.colours||Object.keys(COL)),'erase'].map(c=>{const b=h('button',{type:'button',class:'odsw'+(c==='erase'?' er':''),title:c==='erase'?'Xoá màu':c+' – '+(VI[c]||c),'aria-label':c,'aria-pressed':'false',style:c==='erase'?'':'background:'+(COL[c]||c)},c==='erase'?'🧽':'');
  b.onclick=()=>{ink=c;sw.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));inkLab.textContent=c==='erase'?'đang xoá':(c+' ('+(VI[c]||c)+')')};return b});
 const inkLab=h('b',{class:'odink'},'chưa chọn');
 pal.append(...sw,h('span',{class:'wc'},' → '),inkLab);sheet.before(pal);
 const spots={};
 Object.entries(part.objs||{}).forEach(([o,[im,x,y]])=>{const s=h('span',{class:'odspot'+(o===exObj?' ex':'')});place(s,pgs[im]||pgs[0],x,y);spots[o]=s});
 const draw=()=>Object.entries(spots).forEach(([o,s])=>{const c=paintMap[o];s.style.background=c?(COL[c]||c):'';s.classList.toggle('on',!!c)});
 const items=[];
 const okObj=o=>items.some(i=>i.ok&&i.q.object===o);
 const allLocked=()=>items.length&&items.every(i=>i.locked);
 const refresh=()=>Object.entries(spots).forEach(([o,s])=>{s.classList.remove('ok','bad');if(o===exObj||!paintMap[o]||!items.some(i=>i.checked))return;
  const good=items.some(i=>i.q.object===o&&i.q.colour===paintMap[o]&&i.ok);s.classList.add(good?'ok':'bad')});
 pgs.forEach(pg=>pg.addEventListener('click',e=>{
  if(allLocked())return;const R=pg.getBoundingClientRect();const x=(e.clientX-R.left)/R.width*100,y=(e.clientY-R.top)/R.height*100;
  let best=null,bd=1e9;Object.entries(spots).forEach(([o,s])=>{if(s.parentElement!==pg)return;const d=Math.hypot(parseFloat(s.style.left)-x,(parseFloat(s.style.top)-y)*R.height/R.width);if(d<bd){bd=d;best=o}});
  if(!best||bd>9){PK.toast&&PK.toast('Chạm đúng vào đồ vật cần tô nhé!');return}
  if(best===exObj){PK.toast&&PK.toast('Đồ vật này là ví dụ, đã tô sẵn rồi.');return}
  if(okObj(best)&&items.some(i=>i.locked&&i.q.object===best)){PK.toast&&PK.toast('Chỗ này đã đúng rồi.');return}
  if(!ink){PK.toast&&PK.toast('Hãy chọn màu mực trước nhé!');return}
  if(ink==='erase')delete paintMap[best];else paintMap[best]=ink;
  spots[best].classList.remove('ok','bad');draw()}));
 const fbBox=h('div',{class:'odfb'});sheet.after(fbBox);
 const painted=()=>Object.keys(paintMap).filter(o=>o!==exObj).length;
 qs.forEach((q,k)=>{
  const fb=h('div',{class:'fb',hidden:true});fb.innerHTML='<b>Câu '+q.no+':</b> <span class="k">'+q.keyText+'</span>'+(q.ex?'<br>'+q.ex:'');fbBox.append(fb);
  const it={q,ok:false,locked:false,checked:false,el:pgs[0],
   answered:()=>painted()>k,correct:()=>paintMap[q.object]===q.colour,
   focus:()=>pgs[0].scrollIntoView({block:'center'}),
   mark:ok=>{it.checked=true;refresh()},
   lock:b=>{it.locked=b},
   retry:()=>{Object.keys(paintMap).forEach(o=>{if(o!==exObj&&!okObj(o))delete paintMap[o]});draw();refresh()},
   reveal:()=>{const s=spots[q.object];if(s){s.classList.add('key');s.dataset.n=q.no;s.style.boxShadow='0 0 0 4px #fff,0 0 0 8px '+(COL[q.colour]||q.colour)}fb.hidden=false},
   reset:()=>{it.ok=false;it.locked=false;it.checked=false;paintMap={};if(exObj)paintMap[exObj]=exCol;draw();
    Object.values(spots).forEach(s=>{s.classList.remove('ok','bad','key');s.style.boxShadow='';delete s.dataset.n});fb.hidden=true}};
  items.push(it)});
 if(exObj)paintMap[exObj]=exCol;draw();
 if(mode==='practice'&&items.length){const fm=h('div',{style:'margin-top:14px'});(tb||fbBox).before(fm);
  PK.flow(fm,items,{allowBlank:false,onStage:s=>{if(tb){tb.hidden=s!=='final';if(s!=='final')ts.hidden=true}}})}
 return {items,manual:null,card,showT:()=>{if(tb)tb.hidden=false}};
}
})();
/* ===== Starters spec ("Cách xử lí từng dạng bài"):
   Retry hints on wrong items only · auto explanations when Lần 1 is all correct ·
   Final Review opens the transcript with the answer lines highlighted and a replay button per question ·
   L2 audio per question · RW4 tap a word then tap the gap, shuffled bank · RW2 picture stays in view ===== */
(()=>{
const h=(t,a={},...c)=>{const e=document.createElement(t);for(const[k,v]of Object.entries(a)){if(k==='class')e.className=v;else if(k==='style')e.style.cssText=v;else if(k.startsWith('on'))e[k]=v;else if(v!==false&&v!=null)e.setAttribute(k,v===true?'':v)}e.append(...c.flat().filter(x=>x!=null));return e};
const F0=PK.flow;
PK.flow=(mount,items,opt={})=>{
 const o2=Object.assign({},opt,{
  onStage:s=>{opt.onStage&&opt.onStage(s);mount.dispatchEvent(new CustomEvent('pkstage',{detail:s,bubbles:true}))},
  onCheck:(st,sc)=>{opt.onCheck&&opt.onCheck(st,sc);
   if(st==='first'&&sc===items.length){const b=mount.querySelector('.sbar .btns');const f=b&&b.children[2];if(f)setTimeout(()=>{f.click();PK.toast&&PK.toast('🎉 Đúng hết ngay lần đầu! Đọc giải thích bên dưới nhé.')},400)}}});
 return F0(mount,items,o2)};
const R1=EX.renderPart;
EX.renderPart=async(V,part,mount,mode)=>{
 const r=await R1(V,part,mount,mode);
 try{spec(part,r,mode)}catch(e){console.error('starters spec',e)}
 return r};
function qOf(part,r){
 const all=part.items||[],qs=all.filter(q=>!q.example);
 if(part.type==='cloze'){const ord=[...String(part.text||'').matchAll(/\[\[(\d+)\]\]/g)].map(m=>+m[1]);
  const by=Object.fromEntries(all.map(q=>[q.no,q]));const seq=ord.map(n=>by[n]).filter(q=>q&&!q.example);
  return r.items.map((it,k)=>seq[k]||null)}
 if(part.names)return r.items.map(it=>all.find(q=>q.text===(it.el&&it.el.textContent))||null);
 return r.items.map((it,k)=>it.q||qs[k]||null)}
function spec(part,r,mode){
 const card=r.card;if(!card)return;card.classList.add('st');
 const qmap=qOf(part,r);
 const au=card.querySelector('.aud audio');let stopAt=null;
 const play=(s,e)=>{if(!au)return;au.pause();au.currentTime=s;stopAt=e;au.play().catch(()=>{})};
 if(au)au.addEventListener('timeupdate',()=>{if(stopAt!=null&&au.currentTime>=stopAt){au.pause();stopAt=null}});
 if(au)au.addEventListener('seeking',()=>{if(stopAt!=null&&Math.abs(au.currentTime-stopAt)>40)stopAt=null});
 const segs=part.segs||{};
 const kind=part.kind;
 /* L2: a play button for each question (and for the examples) */
 if(kind==='L2'&&au&&mode==='practice'){
  const rows=[...card.querySelectorAll('.apanel .qa')];let exDone=false;
  rows.forEach(b=>{const ex=b.classList.contains('ex0');const n=ex?'0':(b.querySelector('.qn')||{}).textContent;const sg=segs[n];if(!sg)return;
   if(ex&&exDone)return;if(ex)exDone=true;
   const bt=h('button',{type:'button',class:'odplay',title:ex?'Nghe đoạn ví dụ':'Nghe đoạn câu '+n,onclick:()=>play(sg[0],sg[1])},'▶ '+(ex?'Ví dụ':'Câu '+n));
   b.querySelector('.row').prepend(bt)})}
 /* RW4: shuffled bank, tap a word then tap a gap */
 if(card.classList.contains('od-cloze')){
  const bank=card.querySelector('.czbank');
  if(bank){const ch=[...bank.querySelectorAll('.czw:not(.ex)')];PK.shuffle(ch).forEach(c=>bank.append(c));
   let pick=null;const gaps=[...card.querySelectorAll('.czbtn')];
   const used=()=>{const u=gaps.map(g=>g.querySelector('.gv').textContent.trim());ch.forEach(c=>c.classList.toggle('used',u.includes(c.textContent)))};
   ch.forEach(c=>{c.setAttribute('role','button');c.tabIndex=0;c.onclick=()=>{if(gaps.every(g=>g.disabled))return;pick=pick===c?null:c;ch.forEach(x=>x.classList.toggle('pick',x===pick))}});
   gaps.forEach(g=>g.addEventListener('click',()=>{const sh=document.querySelector('.bsheet:not([hidden])');
    if(pick&&sh&&!g.disabled){const o=[...sh.querySelectorAll('.bopt')].find(b=>b.querySelector('span').textContent===pick.textContent);if(o)o.click();pick.classList.remove('pick');pick=null}
    setTimeout(used,0)}));
   document.addEventListener('click',()=>setTimeout(used,0),true);
   card.querySelector('.rub').append(h('div',{class:'wc lhint'},'👉 Chạm vào một từ trong khung, rồi chạm vào chỗ trống để điền. (Hoặc chạm vào chỗ trống để chọn từ trong danh sách.)'))}}
 /* transcript: replay per question + highlighted answer lines */
 const ts=card.querySelector('.tscript');
 if(ts&&au){ts.querySelectorAll('i').forEach(i=>{const m=i.textContent.trim().match(/^(\d+)|^Example/i);if(!m)return;const n=m[1]||'0';const sg=segs[n];if(!sg)return;
   i.before(h('button',{type:'button',class:'odplay',title:'Nghe lại đoạn này',onclick:()=>play(sg[0],sg[1])},'🔁 Nghe lại '+(n==='0'?'ví dụ':'câu '+n)),' ')});
  if(!ts.querySelector('i')&&segs['0']){}
  ts.querySelectorAll('mark.tq').forEach(m=>{const sg=segs[m.dataset.q];if(sg){m.title='Bấm để nghe lại đoạn câu '+m.dataset.q;m.onclick=()=>play(sg[0],sg[1])}})}
 /* retry hints */
 const hb=h('div',{class:'odhint',hidden:true});
 const sheet=card.querySelector('.sheet');(card.querySelector('.odpal')||sheet||card.querySelector('.rub')).before(hb);
 card.addEventListener('pkstage',e=>{const s=e.detail;
  if(s==='retry'){hb.innerHTML='';const wr=r.items.map((it,k)=>[it,qmap[k]]).filter(([it,q])=>!it.ok&&q&&q.hint);
   if(wr.length){hb.append(h('b',{},'💡 Gợi ý cho các câu sai:'));const ul=h('ul');wr.forEach(([it,q])=>{const li=h('li');li.innerHTML='<b>Câu '+q.no+':</b> '+q.hint;ul.append(li)});hb.append(ul);hb.hidden=false}}
  else hb.hidden=true;
  if(s==='final'&&ts){ts.hidden=false;const tb=ts.previousElementSibling;if(tb)tb.hidden=false}});
}
})();
