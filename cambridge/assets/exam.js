/* Peekaboo Cambridge exam engine
   - EX.Vault: AES-GCM encrypted content (password -> PBKDF2 key), or plain mode
   - EX.app(): hash router  #/  ·  #/t/<id>  ·  #/t/<id>/p/<code>  ·  #/t/<id>/full/<paper>
   Part types: choice · gap · colour · write                                  */
(function(){
const h=PK.h,$=PK.$;
const EX=window.EX={};
/* it.lay(): bé đã trả lời gì (nhanxet.js đọc trước khi hiện đáp án) */
const G0=PK.gapItem;PK.gapItem=(inp,g,o)=>{const it=G0(inp,g,o);it.lay=()=>inp.value;return it};
const b64d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const b64e=u=>btoa(String.fromCharCode(...new Uint8Array(u)));
const MIME={jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp',mp3:'audio/mpeg',m4a:'audio/mp4',json:'application/json'};

/* ---------------- content source ---------------- */
/* Lesson sets are shown as PRACTICE 1, PRACTICE 2… (content files still say "Bài 1"). */
const prac=o=>{if(Array.isArray(o))o.forEach(prac);else if(o&&typeof o==='object')for(const k in o){const v=o[k];if(k==='name'&&typeof v==='string')o[k]=v.replace(/^Bài\s+(\d+)/,'PRACTICE $1');else if(v&&typeof v==='object')prac(v)}return o};
/* Progress on this device: which PRACTICE sets the child has done, with the latest first-attempt score. */
const PROG_KEY='pk-prog';
const progAll=()=>{try{return JSON.parse(localStorage.getItem(PROG_KEY))||{}}catch(e){return{}}};
const progGet=(lv,t)=>((progAll()[lv]||{})[t])||{};
const progSet=(lv,t,code,d)=>{try{const a=progAll();a[lv]=a[lv]||{};a[lv][t]=a[lv][t]||{};const o=a[lv][t][code]||{};
 if(d.stage==='first'||o.first==null)o.first=d.score;o.best=Math.max(o.best||0,d.score);o.n=d.total;o.at=Date.now();a[lv][t][code]=o;localStorage.setItem(PROG_KEY,JSON.stringify(a))}catch(e){}};
let progCur=null;window.addEventListener('pk-score',e=>{if(progCur)progSet(progCur.lv,progCur.t,progCur.code,e.detail)});
/* Encrypted .bin files live on Hostinger. Hostinger refuses some requests when one network asks for many at once (a whole class),
   so each file falls back to DP (repo anhngupeekaboo.github.io, folder kho/), then to the page's own folder, which only
   keeps new files not copied yet. File names never get reused for new content, so an old copy cannot be served by mistake. */
const KHO='https://anhngupeekaboo.com/tailieu/cambridge/',DP='https://anhngupeekaboo.github.io/kho/',KHO_CHO=15000;let KHO_LOI=0;
function khoUrl(u,k){const p=new URL(u,document.baseURI).pathname,i=p.indexOf('/cambridge/');return i<0?null:k+p.slice(i+11)}
class Vault{
 constructor(base){this.base=base;this.key=null;this.cache={}}
 async init(){
  this.meta=await (await fetch(this.base+'vault.json',{cache:'no-store'})).json();
  this.plain=!!this.meta.plain;if(this.plain)return true;
  const s=sessionStorage.getItem('pkv-'+this.meta.id);
  if(s){try{this.key=await crypto.subtle.importKey('raw',b64d(s),'AES-GCM',false,['decrypt']);await this.check();return true}catch(e){this.key=null}}
  return false}
 async unlock(pw){
  const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw.trim()),'PBKDF2',false,['deriveKey']);
  const k=await crypto.subtle.deriveKey({name:'PBKDF2',salt:b64d(this.meta.salt),iterations:this.meta.iter,hash:'SHA-256'},base,{name:'AES-GCM',length:256},true,['decrypt']);
  this.key=k;await this.check();
  sessionStorage.setItem('pkv-'+this.meta.id,b64e(await crypto.subtle.exportKey('raw',k)))}
 lock(){sessionStorage.removeItem('pkv-'+this.meta.id);this.key=null}
 async check(){const t=await this.dec(b64d(this.meta.check));if(new TextDecoder().decode(t)!=='peekaboo-ok')throw new Error('bad')}
 dec(u){return crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},this.key,u.slice(12))}
 async raw(name){
  if(this.plain)return (await fetch(this.base+name)).arrayBuffer();
  const f=(this.meta.files[name]||name)+'.bin',goc=this.base+'v/'+f;
  const lay=async(u,opt)=>{const r=await fetch(u,opt);if(!r.ok)throw Object.assign(new Error('missing '+name),{status:r.status});
   return this.dec(new Uint8Array(await r.arrayBuffer()))};
  const kho=khoUrl(goc,KHO),dp=khoUrl(goc,DP),web=/\.github\.io$/.test(location.hostname);
  if(kho&&web&&KHO_LOI<2){const ctl=new AbortController(),hen=setTimeout(()=>ctl.abort(),KHO_CHO);   // after 2 failures skip Hostinger for this visit
   try{const d=await lay(kho,{signal:ctl.signal,credentials:'omit'});KHO_LOI=0;return d}
   catch(e){if(e.status!==404)KHO_LOI++}
   finally{clearTimeout(hen)}}
  let loi;   // a local test server has its own folder first
  for(const cho of [0,1500,5000]){   // both stores can refuse for a moment when many ask at once: wait and ask again
   if(cho)await new Promise(r=>setTimeout(r,cho+Math.random()*1500));
   let ban=0;
   for(const u of web?[dp,goc,kho]:[goc,kho,dp])if(u&&!(cho&&u===goc))try{return await lay(u,u===goc?undefined:{credentials:'omit'})}catch(e){loi=e;if(e.status!==404)ban=1}
   if(!ban)break}
  throw loi}
 async json(name){return prac(JSON.parse(new TextDecoder().decode(await this.raw(name))))}
 async url(name){
  if(this.plain)return this.base+name;
  if(!this.cache[name]){const ext=name.split('.').pop().toLowerCase();
   this.cache[name]=this.raw(name).then(d=>URL.createObjectURL(new Blob([d],{type:MIME[ext]||'application/octet-stream'})));
   this.cache[name].catch(()=>{delete this.cache[name]})}
  return this.cache[name]}
}
EX.Vault=Vault;

/* ---------------- item builders (interface used by PK.flow) ---------------- */
const fbBox=(ex,key)=>{const f=h('div',{class:'fb',hidden:true});f.innerHTML='<span class="k">Answer: '+key+'</span>'+(ex?'<br>'+ex:'');return f};
function choiceItem(box,labels,answer,opt={}){
 // labels: array of strings shown on buttons; answer: label string (or array of accepted labels)
 const acc=[].concat(answer);
 const wrap=h('div',{class:'ch'+(opt.words?' words':'')});
 let sel=null;
 const btns=labels.map(l=>{const b=h('button',{type:'button','aria-pressed':'false'},l);
  b.onclick=()=>{if(b.disabled)return;sel=l;btns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));opt.onPick&&opt.onPick(l)};return b});
 wrap.append(...btns);
 const fb=fbBox(opt.ex,acc[0]+(opt.keyText?' – '+opt.keyText:''));
 box.append(wrap,fb);
 const it={ok:false,locked:false,el:box,
  get value(){return sel},
  answered:()=>sel!=null,correct:()=>acc.includes(sel),focus:()=>btns[0].focus(),
  mark:ok=>{box.classList.toggle('ok',ok);box.classList.toggle('bad',!ok)},
  lock:b=>{it.locked=b;btns.forEach(x=>x.disabled=b)},
  retry:()=>{box.classList.remove('bad');sel=null;btns.forEach(x=>x.setAttribute('aria-pressed','false'))},
  reveal:()=>{btns.forEach(x=>{const t=x.textContent;x.classList.toggle('right',acc.includes(t));x.classList.toggle('wrong',t===sel&&!acc.includes(t))});fb.hidden=false},
  reset:()=>{it.ok=false;sel=null;box.classList.remove('ok','bad');btns.forEach(x=>{x.disabled=false;x.setAttribute('aria-pressed','false');x.classList.remove('right','wrong')});fb.hidden=true}};
 return it}
function gapItem(box,answers,opt={}){
 const inp=PK.mkGap(opt.width||Math.max(6,String(answers[0]).length*0.7+2.5));
 inp.setAttribute('aria-label','Câu '+(opt.no||''));
 const row=box.querySelector('.row');
 const slot=row.querySelector('.slot');slot?slot.replaceWith(inp):row.append(inp);
 const fb=fbBox(opt.ex,answers[0]);box.append(fb);
 const it=PK.gapItem(inp,{a:answers,ex:opt.ex||' '},{fb});
 const m=it.mark;it.mark=ok=>{m(ok);box.classList.toggle('ok',ok);box.classList.toggle('bad',!ok)};
 const rv=it.reveal;it.reveal=()=>{rv();fb.hidden=false};
 const rs=it.reset;it.reset=()=>{rs();box.classList.remove('ok','bad');fb.hidden=true};
 const rt=it.retry;it.retry=()=>{rt();box.classList.remove('bad')};
 return it}
function combo(box,parts,keyText,ex){
 // all sub-items must be right
 const fb=fbBox(ex,keyText);box.append(fb);
 const it={ok:false,locked:false,lay:()=>parts.map(p=>p.lay?p.lay():p.value||'').filter(Boolean).join(', '),
  answered:()=>parts.every(p=>p.answered()),correct:()=>parts.every(p=>p.correct()),focus:()=>parts[0].focus(),
  mark:ok=>{box.classList.toggle('ok',ok);box.classList.toggle('bad',!ok)},
  lock:b=>{it.locked=b;parts.forEach(p=>p.lock(b))},
  retry:()=>{box.classList.remove('bad');parts.forEach(p=>p.retry())},
  reveal:()=>{parts.forEach(p=>p.reveal());parts.forEach(p=>p.fbEl&&(p.fbEl.hidden=true));fb.hidden=false},
  reset:()=>{it.ok=false;box.classList.remove('ok','bad');parts.forEach(p=>p.reset());fb.hidden=true}};
 return it}
const COLOURS={red:'#e53935',blue:'#1e66d0',green:'#2e9d48',yellow:'#ffd600',orange:'#ff8c1a',pink:'#ff7eb6',purple:'#8e44ad',brown:'#8d5a2b',black:'#222',grey:'#9e9e9e',gray:'#9e9e9e',white:'#fff'};
function swatchItem(box,colours,answer){
 const wrap=h('div',{class:'ch'});let sel=null;
 const btns=colours.map(c=>{const b=h('button',{type:'button',class:'sw',title:c,'aria-label':c,'aria-pressed':'false',style:'background:'+(COLOURS[c]||c)});
  b.onclick=()=>{if(b.disabled)return;sel=c;btns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))};return b});
 wrap.append(...btns);box.append(wrap);
 const it={lay:()=>sel,answered:()=>sel!=null,correct:()=>Array.isArray(answer)?answer.includes(sel):sel===answer,focus:()=>btns[0].focus(),
  lock:b=>btns.forEach(x=>x.disabled=b),retry:()=>{sel=null;btns.forEach(x=>x.setAttribute('aria-pressed','false'))},
  reveal:()=>btns.forEach(x=>{x.style.outline=(Array.isArray(answer)?answer.includes(x.title):x.title===answer)?'4px solid var(--ok)':'';}),
  reset:()=>{sel=null;btns.forEach(x=>{x.disabled=false;x.setAttribute('aria-pressed','false');x.style.outline=''})}};
 return it}


/* ---------- bottom-sheet choice (A–H with full text) ---------- */
const QT={yesno:'Yes/No',who:'Who (người)',what:'What (vật / việc)',where:'Where (nơi chốn)',when:'When / What time (thời gian)',which:'Which (cái nào)',why:'Why (lý do)',how:'How… (cách / bao lâu / bao nhiêu)',or:'Chọn A hay B (or)',offer:'Mời / Đề nghị / Rủ',statement:'Câu kể / cảm thán'};
let SH=null;
function openSheet(title,choices,cur,onPick){
 if(!SH){SH=h('div',{class:'bsheet',hidden:true});SH.onclick=e=>{if(e.target===SH)SH.hidden=true};document.body.append(SH)}
 SH.innerHTML='';const pane=h('div',{class:'bpane'});
 pane.append(h('div',{class:'bhead'},h('b',{},title),h('button',{type:'button',class:'bx','aria-label':'Đóng',onclick:()=>SH.hidden=true},'✕')));
 choices.forEach(([L,t])=>pane.append(h('button',{type:'button',class:'bopt'+(L===cur?' on':''),onclick:()=>{SH.hidden=true;onPick(L)}},h('b',{},L),h('span',{},t))));
 SH.append(pane);SH.hidden=false;pane.querySelector('.bopt')&&pane.querySelector('.bopt').focus()}
function sheetItem(box,choices,answer,opt={}){
 const txt=Object.fromEntries(choices);let sel=null;
 const btn=h('button',{type:'button',class:'gapbtn'},h('span',{class:'qn'},String(opt.no||'')),h('span',{class:'gv'},'Drop answer here'));
 const row=h('div',{class:'row'},btn,opt.after?h('span',{class:'tx'},opt.after):null);
 const fb=h('div',{class:'fb',hidden:true});fb.innerHTML='<span class="k">Answer: '+answer+'</span> – '+(opt.keyText||'')+(opt.ex?'<br>'+opt.ex:'');
 box.append(row,fb);
 const show=()=>{btn.querySelector('.gv').innerHTML=sel?'<b>'+sel+'</b> '+txt[sel]:'Drop answer here';btn.classList.toggle('set',!!sel)};
 btn.onclick=()=>{if(btn.disabled)return;openSheet('Question '+opt.no+': choose an answer',choices,sel,L=>{sel=L;show()})};
 const it={ok:false,locked:false,el:box,
  lay:()=>sel,answered:()=>sel!=null,correct:()=>sel===answer,focus:()=>btn.focus(),
  mark:ok=>{box.classList.toggle('ok',ok);box.classList.toggle('bad',!ok)},
  lock:b=>{it.locked=b;btn.disabled=b},
  retry:()=>{box.classList.remove('bad');sel=null;show()},
  reveal:()=>{btn.classList.toggle('right',sel===answer);btn.classList.toggle('wrong',sel!==answer);fb.hidden=false},
  reset:()=>{it.ok=false;sel=null;show();box.classList.remove('ok','bad');btn.disabled=false;btn.classList.remove('right','wrong');fb.hidden=true}};
 return it}
function predictRow(q){
 const wrap=h('div',{class:'pred'},h('span',{class:'wc'},'💡 What kind of question comes before the gap?'));
 const chips=h('div',{class:'chips'});const res=h('div',{class:'wc pres'});
 Object.entries(QT).forEach(([k,v])=>{const c=h('button',{type:'button',class:'chip'},v.split(' (')[0]);
  c.onclick=()=>{if(k===q.qt){chips.querySelectorAll('.chip').forEach(x=>{if(x!==c)x.remove()});c.disabled=true;c.classList.add('right');res.innerHTML='👍 Yes! '+(q.need?'You need: <b>'+q.need+'</b>':'')}else{c.classList.add('wrong');c.disabled=true}};chips.append(c)});
 wrap.append(chips,res);return wrap}
/* ---------- Listening Part 1: draw lines name → person ---------- */
function linesPart(part,pg,items,mode){
 const NS='http://www.w3.org/2000/svg';
 const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('class','lsvg');pg.append(svg);
 pg.querySelectorAll('.mk').forEach(m=>m.remove());
 const pos=Object.fromEntries((part.markers||[]).map(m=>[m.label,m]));
 const ex=part.items.find(q=>q.example);
 const dots={};let active=null;const fbs=h('div',{class:'czfb lfb'});pg.parentNode.after(fbs);
 const line=(a,b,cls)=>{const l=document.createElementNS(NS,'line');l.setAttribute('x1',a.x);l.setAttribute('y1',a.y);l.setAttribute('x2',b.x);l.setAttribute('y2',b.y);l.setAttribute('class',cls);l.setAttribute('vector-effect','non-scaling-stroke');svg.append(l);return l};
 const ctl={};
 (part.markers||[]).forEach(m=>{if(ex&&m.label===ex.answer)return;
  const d=h('button',{type:'button',class:'ldot','aria-label':'Người '+m.label,style:'left:'+m.x+'%;top:'+m.y+'%'});
  d.onclick=()=>{if(!active)return PK.toast('Tap a name first!');active.pick(m.label)};dots[m.label]=d;pg.append(d)});
 const setActive=c=>{active=c;Object.values(ctl).forEach(x=>x.btn.classList.toggle('on',x===c));pg.classList.toggle('picking',!!c)};
 (part.names||[]).forEach(n=>{
  const q=part.items.find(i=>i.text===n.t);
  const btn=h('button',{type:'button',class:'lname',style:'left:'+n.x+'%;top:'+n.y+'%'},n.t);pg.append(btn);
  if(q&&q.example){btn.disabled=true;btn.classList.add('ex');return}
  let sel=null,ln=null,kl=null;const fb=h('div',{class:'fb',hidden:true});if(q&&q.ex){fb.innerHTML='<b>'+q.no+'.</b> <span class="k">'+q.text+'</span> – '+q.ex;fb.dataset.no=q.no;fbs.insertBefore(fb,[...fbs.children].find(x=>+x.dataset.no>q.no)||null)}
  const c={btn,locked:false,
   draw:cls=>{ln&&ln.remove();ln=sel?line(n,pos[sel],'ll '+(cls||'')):null},
   pick:L=>{Object.values(ctl).forEach(o=>{if(o!==c&&o.sel()===L&&!o.locked)o.clear()});sel=L;c.draw();setActive(null)},
   clear:()=>{sel=null;c.draw()},sel:()=>sel};
  ctl[n.t]=c;
  btn.onclick=()=>{if(c.locked)return;setActive(c)};
  if(!q){btn.classList.add('xtra');return}
  const it={ok:false,locked:false,el:btn,
   lay:()=>sel,answered:()=>sel!=null,correct:()=>sel===q.answer,focus:()=>{btn.scrollIntoView({block:'center'});setActive(c)},
   mark:ok=>{btn.classList.toggle('ok',ok);btn.classList.toggle('bad',!ok);c.draw(ok?'ok':'bad')},
   lock:b=>{it.locked=c.locked=b;if(b&&active===c)setActive(null)},
   retry:()=>{btn.classList.remove('bad');c.clear()},
   reveal:()=>{fb.hidden=!q.ex;kl&&kl.remove();if(!it.ok)kl=line(n,pos[q.answer],'ll key')},
   reset:()=>{it.ok=false;it.locked=c.locked=false;btn.classList.remove('ok','bad');fb.hidden=true;kl&&kl.remove();kl=null;c.clear()}};
  items.push(it)});
}
/* ---------- cloze: passage with inline choice gaps (R&W Part 4) ---------- */
function clozePart(part,panel,items){
 const box=h('div',{class:'cloze'});panel.append(box);
 if(part.bank){const ex=part.items.find(q=>q.example);const bk=h('div',{class:'czbank'});
  if(ex)bk.append(h('span',{class:'czw ex'},ex.answer));part.bank.forEach(w=>bk.append(h('span',{class:'czw'},w)));box.before(bk)}
 if(part.heading)box.append(h('h3',{class:'czh'},part.heading));
 const body=h('div',{class:'czt'});box.append(body);
 const byNo=Object.fromEntries(part.items.map(q=>[q.no,q]));
 const fbs=h('div',{class:'czfb'});panel.append(fbs);
 body.innerHTML=part.text.replace(/\[\[(\d+)\]\]/g,(m,n)=>'<span class="czslot" data-n="'+n+'"></span>');
 body.querySelectorAll('.czslot').forEach(sl=>{
  const q=byNo[+sl.dataset.n];if(!q)return;
  if(q.example){sl.replaceWith(h('span',{class:'czex'},[].concat(q.answer)[0]));return}
  if(part.open){const acc=[].concat(q.answer);const inp=PK.mkGap(7);inp.setAttribute('aria-label','Câu '+q.no);
   const wrap=h('span',{class:'czin'},h('small',{},String(q.no)),inp);sl.replaceWith(wrap);
   const fb=h('div',{class:'fb',hidden:true});fb.innerHTML='<b>'+q.no+'.</b> <span class="k">'+acc.join(' / ')+'</span>'+(q.why?' – '+q.why:'');fbs.append(fb);
   const it=PK.gapItem(inp,{a:acc,ex:q.why||' '},{fb});const rs=it.reset;it.reset=()=>{rs();fb.hidden=true};items.push(it);return}
  const EMPTY=part.bank?'……':'choose ▾';
  const ch=(q.options||part.bank).map((w,i)=>['ABCDEFGHIJ'[i],w]);let sel=null,it=null;
  const btn=h('button',{type:'button',class:'czbtn'},h('small',{},String(q.no)),h('span',{class:'gv'},EMPTY));sl.replaceWith(btn);
  const fb=h('div',{class:'fb',hidden:true});fb.innerHTML='<b>'+q.no+'.</b> <span class="k">'+[].concat(q.answer).join(' / ')+'</span>'+(q.why?' – '+q.why:'');fbs.append(fb);
  const show=()=>{btn.querySelector('.gv').textContent=sel||EMPTY;btn.classList.toggle('set',!!sel);it&&it.onsel&&it.onsel(sel)};
  btn.onclick=()=>{if(btn.disabled)return;openSheet('Question '+q.no+': choose a word',ch,ch.find(c=>c[1]===sel)?.[0],L=>{sel=ch.find(c=>c[0]===L)[1];show()})};
  it={ok:false,locked:false,el:btn,q,choices:ch.map(c=>c[1]),pick:w=>{if(!btn.disabled){sel=w;show()}},
   lay:()=>sel,answered:()=>sel!=null,correct:()=>[].concat(q.answer).includes(sel),focus:()=>btn.focus(),
   mark:ok=>{btn.classList.toggle('ok',ok);btn.classList.toggle('bad',!ok)},
   lock:b=>{it.locked=b;btn.disabled=b},
   retry:()=>{btn.classList.remove('bad');sel=null;show()},
   reveal:()=>{fb.hidden=false;if(!it.ok){btn.querySelector('.gv').innerHTML=(sel?'<s>'+sel+'</s> ':'')+'<b>'+[].concat(q.answer).join(' / ')+'</b>'}},
   reset:()=>{it.ok=false;sel=null;show();btn.disabled=false;btn.classList.remove('ok','bad');fb.hidden=true}};
  items.push(it)});
 if(part.titleQ){const t=part.titleQ;const tb=h('div',{class:'qa'});
  tb.append(h('div',{class:'row'},h('span',{class:'qn'},String(t.no||6)),h('span',{class:'lab'},'Now choose the best name for this story.')));
  panel.insertBefore(tb,fbs);items.push(choiceItem(tb,t.options,t.answer,{ex:t.why}))}
}
/* play only the stretch of the recording that holds one answer: clip = [start, end] in seconds */
function playClip(au,[s,e]){
 if(au._off)au._off();
 const off=()=>{au.removeEventListener('timeupdate',f);au.removeEventListener('pause',off);au._off=null};
 const f=()=>{if(au.currentTime>=e||au.currentTime<s-1){if(au.currentTime>=e)au.pause();off()}};
 au.currentTime=s;
 au._off=off;au.addEventListener('timeupdate',f);au.addEventListener('pause',off);
 au.play().catch(()=>{})}
EX.playClip=playClip;
/* short English labels for the practice flow */
EX.FL={lang:'en',unit:'questions',first:'Try',retry:'Redo wrong answers',final:'Answers',check:'✔ Submit',recheck:'✔ Submit again',retryBtn:'↻ Redo wrong answers',finalBtn:'👀 Show answers',reset:'⟲ Start again'};
/* ---------------- part renderer ---------------- */
// returns {items, el, manual}
EX.renderPart=async(V,part,mount,mode)=>{
 const card=h('section',{class:'card'});mount.append(card);
 card.append(h('h2',{},h('span',{class:'tag'},part.paperName+' · '+part.name),' ',part.title||''));
 const rub=h('div',{class:'rub'});rub.innerHTML=part.rubric||'';card.append(rub);
 let au=null,load;
 if(part.audio){au=h('audio',{controls:true,preload:'metadata'});const st=h('span',{},'');
  // the recording is the biggest file: load it in the background so the questions show at once
  load=()=>{st.textContent='⏳ Loading audio…';st.onclick=null;V.url(part.audio).then(u=>{au.src=u;st.remove()},()=>{st.textContent='⚠️ Audio did not load. Tap here to try again.';st.style.cursor='pointer';st.onclick=load})};
  rub.append(h('div',{class:'aud',style:'margin-top:8px'},h('span',{},'🎧 Audio:'),au,st));
  if(mode==='exam')au.controlsList='nodownload noplaybackrate'}
 if(part.story){const st=h('div',{class:'story'});st.innerHTML=(part.storyTitle?'<h3 class="czh">'+part.storyTitle+'</h3>':'')+part.story;card.append(st)}
 [...(part.images||[]),...(part.items||[]).map(q=>q.img).filter(Boolean)].forEach(n=>V.url(n).catch(()=>{}));
 if(au)load();
 const sheet=h('div',{class:'sheet'});card.append(sheet);
 const pages=h('div',{class:'pages'});const panel=h('div',{class:'apanel'});
 sheet.append(pages,panel);
 for(const [i,src] of (part.images||[]).entries()){
  const pg=h('div',{class:'pg'});const img=h('img',{alt:'Trang đề '+(i+1),loading:'lazy'});img.src=await V.url(src);pg.append(img);
  (part.markers||[]).filter(m=>(m.img||0)===i).forEach(m=>pg.append(h('span',{class:'mk'+(m.ex?' ex':''),style:'left:'+m.x+'%;top:'+m.y+'%'},m.label)));
  pages.append(pg)}
 if(!(part.images||[]).length){pages.remove();sheet.style.gridTemplateColumns='1fr'}
 const items=[];let manual=null;const frees=[];
 if(part.names&&pages.firstChild){linesPart(part,pages.firstChild,items,mode);sheet.style.gridTemplateColumns='1fr';pages.classList.add('lines');panel.remove();
  rub.append(h('div',{class:'wc lhint'},'👉 Tap a name, then tap the correct dot.'))}
 const head=(q,label)=>{const box=h('div',{class:'qa'+(q.example?' ex0':'')});const row=h('div',{class:'row'},h('span',{class:'qn',style:q.example?'background:#bbb':''},q.example?'0':String(q.no)));
  if(label){const l=h('span',{class:'lab'});l.innerHTML=label;row.append(l)}box.append(row);panel.append(box);return box};
 if(part.type==='cloze'){sheet.style.gridTemplateColumns='1fr';clozePart(part,panel,items)}
 for(const q of (part.names||part.type==='cloze'?[]:part.items||[])){
  if(part.type==='choice'){
   const box=head(q,q.text);
   if(q.img){const im=h('img',{class:'qimg',alt:'Tranh câu '+q.no+': A, B, C',loading:'lazy'});im.src=await V.url(q.img);box.append(im)}
   if(q.example){box.append(h('div',{},'Example: ',h('b',{},q.answer)));continue}
   items.push(choiceItem(box,q.options||part.options,q.answer,{ex:q.ex,words:part.words,keyText:q.keyText}))}
  else if(part.type==='gap'){
   if(q.head)panel.append(h('h4',{class:'gh',style:'margin:14px 0 6px;color:var(--deep)'},q.head));
   const box=head(q,null);const row=box.querySelector('.row');
   const pre=h('span',{class:'lab'});pre.innerHTML=q.before||'';const post=h('span',{});post.innerHTML=q.after||'';
   row.append(pre,h('span',{class:'slot'}),post);
   if(q.example){row.querySelector('.slot').replaceWith(h('b',{style:'text-decoration:underline'},q.answer[0]));continue}
   if(q.free){ /* viết câu tả tranh: không chấm điểm, gợi ý lỗi viết hoa, dấu câu và cho xem câu mẫu */
    const inp=h('input',{type:'text',class:'gap lw',style:'width:min(620px,78vw);text-align:left',placeholder:'Write a sentence about the picture…',autocomplete:'off',spellcheck:'false','aria-label':'Câu '+q.no});
    row.querySelector('.slot').replaceWith(inp);const tip=h('div',{class:'wc',hidden:true});box.append(tip);
    const see=()=>{const v=inp.value.trim(),t=[];if(v){if(!/^[A-Z]/.test(v))t.push('viết hoa chữ đầu câu');if(!/[.!]$/.test(v))t.push('thêm dấu chấm cuối câu');if(v.split(/\s+/).length<4)t.push('viết câu đủ chủ ngữ và động từ')}
     tip.textContent=!v?'✏️ Con chưa viết câu này.':t.length?'✏️ Con nhớ '+t.join(', ')+'.':'👍 Câu có đủ chữ hoa và dấu chấm. Con so với câu mẫu nhé.';tip.hidden=false};
    let md=null;if(q.ex){md=h('div',{class:'model',hidden:true});md.innerHTML='✨ <b>Example sentences:</b> '+q.models.join(' · ')+'<div class="why">'+q.ex+'</div>'}
    frees.push({see,md,hide:()=>{tip.hidden=true;if(md)md.hidden=true},clear:()=>{inp.value=''}});continue}
   items.push(gapItem(box,q.answer,{ex:q.ex,no:q.no}))}
  else if(part.type==='colour'){
   const box=head(q,q.text||'');
   if(q.example){box.append(h('div',{},'Example: ',h('b',{},q.keyText)));continue}
   const sub=[];
   const objBox=h('div',{},h('span',{class:'wc'},'Which thing? '));box.append(objBox);
   const o=choiceItem(objBox,part.objects,q.object,{});o.fbEl=objBox.querySelector('.fb');sub.push(o);
   const actBox=h('div',{style:'margin-top:6px'});box.append(actBox);
   if(q.colour){actBox.append(h('span',{class:'wc'},'Which colour? '));sub.push(swatchItem(actBox,part.colours,q.colour))}
   else{actBox.append(h('div',{class:'row'},h('span',{class:'wc'},'Which word? '),h('span',{class:'slot'})));
    const inp=PK.mkGap(8);actBox.querySelector('.slot').replaceWith(inp);const g=PK.gapItem(inp,{a:q.write,ex:' '},{});g.fbEl=null;sub.push(g)}
   items.push(combo(box,sub,q.keyText,q.ex))}
  else if(part.type==='dialogue'){ /* q:{s,t}|{s,ex}|{s,no,answer,after,vi,qt,need,why} */
   if(!panel.dataset.opts){panel.dataset.opts=1;sheet.style.gridTemplateColumns='1fr';
    const ol=h('div',{class:'dopts'});(part.options||[]).forEach(([L,t])=>ol.append(h('div',{class:'dopt'+(L===part.example?' used':'')},h('b',{},L),' ',t)));
    sheet.before(ol)}
   const opt=Object.fromEntries(part.options||[]);
   const line=h('div',{class:'dl'},h('span',{class:'sp'},q.s+':'));panel.append(line);
   if(q.t!=null){line.append(h('span',{class:'tx'},q.t));continue}
   if(q.ex){line.classList.add('ex0');line.append(h('span',{class:'tx'},h('b',{class:'dex'},q.ex),' '+(opt[q.ex]||''),h('small',{class:'wc'},' (example)')));continue}
   const box=h('div',{class:'qa'});line.append(box);
   const hint=h('div',{hidden:true});box.append(hint);
   const choices=(part.options||[]).filter(o=>o[0]!==part.example);
   let fbx='';
   if(q.qt)fbx+='🔎 <b>Dạng câu hỏi:</b> '+QT[q.qt]+(q.need?' → '+q.need:'')+'<br>';
   if(q.why)fbx+='✅ '+q.why+'<br>';
   if(q.vi)fbx+='🇻🇳 '+q.vi;
   const si=sheetItem(box,choices,q.answer,{no:q.no,after:q.after,ex:fbx,keyText:opt[q.answer]});
   if(q.qt){const r0=si.retry,z0=si.reset,rv=si.reveal;
    si.retry=()=>{r0();hint.innerHTML='';hint.append(predictRow(q));hint.hidden=false};
    si.reset=()=>{z0();hint.hidden=true;hint.innerHTML=''};
    si.reveal=()=>{rv();hint.hidden=true}}
   items.push(si)}
  else if(part.type==='write'){
   const box=h('div',{class:'qa wr'});panel.append(box);
   const ta=h('textarea',{placeholder:'Write here…'});const wc=h('div',{class:'wc'},'0 words');
   ta.oninput=()=>{const n=(ta.value.trim().match(/\S+/g)||[]).length;wc.textContent=n+' words'+(q.min?' (at least '+q.min+')':'')};
   const model=h('div',{class:'model',hidden:true});model.innerHTML='<b>Sample answer:</b><br>'+(q.model||'');
   const bt=h('button',{class:'btn ghost',type:'button'},'👀 Sample answer');bt.onclick=()=>{model.hidden=!model.hidden};
   box.append(ta,wc,h('div',{class:'btns',style:'margin-top:8px'},bt),model);
   manual={ta,show:()=>{model.hidden=false}}}
 }
 if(frees.length){const mds=frees.map(f=>f.md).filter(Boolean);
  const bt=h('button',{type:'button',class:'btn ghost',hidden:mode==='exam'},'✨ Example sentences');bt.onclick=()=>{const on=mds[0]&&mds[0].hidden;frees.forEach(f=>on?f.see():f.hide());mds.forEach(m=>m.hidden=!on)};
  panel.append(h('div',{class:'btns',style:'margin-top:8px'},bt),...mds)}
 const showF=s=>{if(s==='final')frees.forEach(f=>{f.see();if(f.md)f.md.hidden=false});else if(s==='first')frees.forEach(f=>f.hide())};
 let tbar=null;
 if(part.transcript){const t=h('div',{class:'tscript',hidden:true});t.innerHTML='<h3 style="margin:0 0 6px;color:var(--deep)">📜 Transcript</h3>'+part.transcript;
  const tb=h('button',{class:'btn ghost',type:'button'},'📜 Transcript');tb.onclick=()=>{t.hidden=!t.hidden};tbar=h('div',{class:'btns',style:'margin-top:10px',hidden:true},tb);tbar._t=t;
  const cl=au?(part.items||[]).filter(q=>!q.example&&q.clip):[];
  if(cl.length){const cb=h('div',{class:'clips'},h('b',{},'🎧 Listen again:'));
   cl.forEach(q=>{const lb=q.text||q.object||'';cb.append(h('button',{type:'button',class:'btn ghost clip',onclick:()=>playClip(au,q.clip)},'🔊 Question '+q.no+(lb&&lb.length<=24?' · '+lb:'')))});
   tbar.append(cb)}}
 const showT=()=>{showF('final');if(tbar){tbar.hidden=false}};
 if(mode==='practice'&&items.length){const fm=h('div',{style:'margin-top:14px'});card.append(fm);PK.flow(fm,items,{...EX.FL,allowBlank:false,onStage:s=>{showF(s);if(tbar){tbar.hidden=s!=='final';if(s!=='final')tbar._t.hidden=true}}})}
 if(tbar){card.append(tbar,tbar._t);if(!items.length)showT()}
 return {items,manual,card,showT};
};

/* ---------------- print mode (worksheet / answer key) ---------------- */
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const ans=a=>[].concat(a).join(' / ');
const LINE='<span class="pl"></span>';
const rubEN=r=>{r=r||'';const m=r.match(/^\s*<b>[\s\S]*?<\/b>/);return m?m[0]:r.replace(/<br>💡[\s\S]*$/,'')};
async function pImgs(V,part,srcs){let o='';for(const s of srcs){o+='<img class="pimg" src="'+await V.url(s)+'">'}return o}
EX.printHTML=async(V,part,kind,level)=>{
 const key=kind==='key';const items=part.items||[];
 let o='<div class="ph"><div>Name: ______________________________</div><div>Date: ______________</div></div>';
 o+='<h2>'+esc((part.paperName?part.paperName+' · ':'')+(part.name||''))+(key?(part.title?' – '+part.title:'')+' <small>(ANSWER KEY)</small>':'')+'</h2>';
 if(!key){
  o+='<div class="prub">'+(part.type==='write'?String(part.rubric||'').replace(/(<br>\s*)?💡[\s\S]*$/,''):rubEN(part.rubric))+'</div>';
  if(part.story)o+='<div class="pstory">'+(part.storyTitle?'<h3>'+part.storyTitle+'</h3>':'')+part.story+'</div>';
  if((part.images||[]).length){
   /* scanned exam pages: print the original pages only, all on one A4 page */
   const n=part.images.length;o+='<div class="ppages n'+Math.min(n,3)+'">';
   for(const [i,s2] of part.images.entries()){o+='<div class="pfig"><img class="pimg" src="'+await V.url(s2)+'">';
     if(i===0)(part.names||[]).forEach(nm=>{o+='<span class="pnm" style="left:'+nm.x+'%;top:'+nm.y+'%">'+esc(nm.t)+'</span>'});o+='</div>'}
   o+='</div>';
   if(!part.printText&&/^(choice|colour|cloze)$/.test(part.type)||(part.type==='gap'&&items.every(q=>/^\s*(Example:|Picture\s*\d+)/i.test(q.before||''))))return o}
  if(part.names)o+='<ol class="pq">'+items.map(q=>'<li><b>'+esc(q.text)+'</b> → '+(q.example?'<u><i>'+esc(q.answer)+'</i></u> (example)':LINE)+'</li>').join('')+'</ol>';
  if(part.type==='cloze'){
   const ex=items.find(q=>q.example);
   if(part.bank)o+='<div class="pbank">'+(ex?'<s>'+esc(ans(ex.answer))+'</s>':'')+part.bank.map(w=>'<span>'+esc(w)+'</span>').join('')+'</div>';
   if(part.heading)o+='<h3>'+part.heading+'</h3>';
   const by=Object.fromEntries(items.map(q=>[q.no,q]));
   o+='<div class="ptext">'+part.text.replace(/\[\[(\d+)\]\]/g,(m,n)=>{const q=by[+n];if(!q)return LINE;return q.example?'<u><i>'+esc([].concat(q.answer)[0])+'</i></u>':'<b>('+n+')</b> '+LINE})+'</div>';
   const opts=items.filter(q=>q.options&&!q.example);
   if(opts.length)o+='<table class="popts">'+opts.map(q=>'<tr><td><b>'+q.no+'</b></td>'+q.options.map((w,i)=>'<td>'+'ABCDEFGH'[i]+' '+esc(w)+'</td>').join('')+'</tr>').join('')+'</table>';
   if(part.titleQ)o+='<p><b>'+(part.titleQ.no||6)+'</b> Now choose the best name for the story. Tick one box.</p><p>'+part.titleQ.options.map(t=>'☐ '+esc(t)).join('<br>')+'</p>';
  }else if(part.type==='dialogue'){
   o+='<div class="pdopts">'+(part.options||[]).map(([L,t])=>'<div><b>'+L+'</b> '+esc(t)+(L===part.example?' <i>(example)</i>':'')+'</div>').join('')+'</div><div class="pdlg">';
   for(const q of items){if(q.t!=null)o+='<p><b>'+esc(q.s)+':</b> '+esc(q.t)+'</p>';else if(q.ex)o+='<p><b>'+esc(q.s)+':</b> <u><i>'+q.ex+'</i></u></p>';else o+='<p><b>'+esc(q.s)+':</b> <b>'+q.no+'</b> ☐</p>'}
   o+='</div>';
  }else if(part.type==='write'){
   const wq=items[0]||{};const nl=Math.max(7,Math.ceil((wq.min||25)/10)+4);
   o+='<div class="pwrite">'+(wq.no?'<div class="pwq"><b>'+wq.no+'</b></div>':'')+'<div class="pl wide"></div>'.repeat(nl)+'</div>';
  }else if(!part.names){
   o+='<ol class="pq">';
   for(const q of items){
    const n=q.example?'0':q.no;
    if(part.type==='gap'&&q.head)o+='<li style="list-style:none"><b>'+q.head+'</b></li>';
    if(q.free)o+='<li><b>'+n+'</b><div class="pl wide"></div></li>';
    else if(part.type==='gap')o+='<li><b>'+n+'</b> '+(q.before||'')+' '+(q.example?'<u><i>'+esc([].concat(q.answer)[0])+'</i></u>':LINE)+' '+(q.after||'')+'</li>';
    else if(part.type==='choice'){
     const op=q.options||part.options;const L=i=>'<b class="pL">'+'ABCDEFGH'[i]+'</b>';
     const stack=op&&!q.img&&!op.every(x=>/^[A-H]$/.test(x))?'<div class="popt'+(op.every(t=>String(t).length<=22)?' inl':'')+'">'+op.map((t,i)=>'<div>'+L(i)+' '+esc(t)+'</div>').join('')+'</div>':'';
     if(/^\s*<div/i.test(q.text||'')&&stack){o+='<li class="pnot"><b class="pqn">'+n+'</b><div class="pnbox">'+q.text+'</div>'+stack+'</li>';continue}
     o+='<li><b class="pqn">'+n+'</b> '+(q.text||'');
     if(q.img)o+='<br><img class="pqimg" src="'+await V.url(q.img)+'">'+(/KET|PET/i.test(level||'')?'<div class="popt inl abc"><div>A ☐</div><div>B ☐</div><div>C ☐</div></div>':'');
     else if(op&&op.every(x=>/^[A-H]$/.test(x)))o+=' → '+(q.example?'':LINE);
     else o+=stack;
     if(q.example)o+=' <i>(example: '+esc(q.answer)+')</i>';o+='</li>'}
    else if(part.type==='colour'&&(q.text||q.example))o+='<li><b>'+n+'</b> '+(q.text||'')+(q.example?' <i>(example: '+esc(q.keyText)+')</i>':'')+'</li>';
   }
   o+='</ol>';
  }
 }else{
  o+='<ol class="pkey">';
  if(part.names)for(const q of items){if(!q.example)o+='<li><b>'+esc(q.text||q.no)+'</b> → <span class="pk">'+esc(q.answer)+'</span>'+(q.ex?' – '+q.ex:'')+'</li>'}
  else for(const q of items){
   if(q.example||q.t!=null||q.ex&&part.type==='dialogue')continue;
   let a=part.type==='colour'?q.keyText:part.type==='dialogue'?q.answer+' – '+esc((Object.fromEntries(part.options||[]))[q.answer]||''):part.type==='write'?'':q.free?'Example: '+esc(ans(q.models)):esc(ans(q.answer));
   const why=q.why||q.ex||'';
   if(part.type==='write')o+='<li><b>Model answer:</b> '+(q.model||'')+'</li>';
   else o+='<li><b>'+q.no+'</b> <span class="pk">'+a+'</span>'+(why&&why.trim()?' – '+why:'')+'</li>'}
  if(part.titleQ)o+='<li><b>'+(part.titleQ.no||6)+'</b> <span class="pk">'+esc(part.titleQ.answer)+'</span>'+(part.titleQ.why?' – '+part.titleQ.why:'')+'</li>';
  o+='</ol>';
  if(part.transcript)o+='<h3>Transcript</h3><div class="ptr">'+part.transcript+'</div>';
 }
 return o};
/* văn phòng, Dashboard: mở bảng chọn in có xem trước (ingon.js) */
const office=()=>{try{return !sessionStorage.getItem('pka-assign')&&!!sessionStorage.getItem('pk-office')}catch(e){return false}};
EX.print=async(V,part,kind,level)=>{
 if(EX.ingon&&office())return EX.ingon.panel(V,[].concat(part),{title:level,level,key:kind==='key'?'full':'no'});
 let pa=document.getElementById('printArea');if(!pa){pa=h('div',{id:'printArea'});document.body.append(pa)}
 const list=[].concat(part);let html='';
 for(const [i,x] of list.entries())html+='<section class="psec'+(i?' pbrk':'')+'">'+await EX.printHTML(V,x,kind,level)+'</section>';
 pa.innerHTML=html;
 let ps=document.getElementById('pkPageStyle');if(!ps){ps=h('style',{id:'pkPageStyle'});document.head.append(ps)}
 const hd='Peekaboo English Center - 0888545159';
 ps.textContent='@media print{@page{margin:16mm 12mm 14mm;@top-left{content:"'+hd+'";font:700 10pt Nunito,Arial,sans-serif;color:#32469D}@bottom-left{content:"Compiled & designed by Peekaboo English Center";font:italic 9.5pt Nunito,Arial,sans-serif;color:#444}@bottom-right{content:"Page " counter(page);font:9.5pt Nunito,Arial,sans-serif;color:#444}}}';
 await Promise.all([...pa.querySelectorAll('img')].map(im=>im.complete?0:new Promise(r=>{im.onload=im.onerror=r})));
 pa.querySelectorAll('.ppages:not(.n1)').forEach(p=>{const ims=[...p.querySelectorAll('img')];if(ims.every(im=>im.naturalHeight>im.naturalWidth*1.15))p.classList.add('row')});
 /* fit each part on one A4 page when it is only a little too long */
 const tmp=h('style');try{for(const sh of document.styleSheets){let rs;try{rs=sh.cssRules}catch(e){continue}for(const r of rs)if(r.media&&/print/.test(r.media.mediaText))for(const x of r.cssRules)if(!/^@page/.test(x.cssText))tmp.textContent+=x.cssText+'\n'}}catch(e){}
 document.head.append(tmp);
 pa.style.cssText='display:block;position:absolute;left:-9999px;top:0;width:186mm';
 const maxH=262*96/25.4;
 const H=e=>e.getBoundingClientRect().height;
 pa.querySelectorAll('.psec').forEach(sec=>{sec.style.zoom='';const hh=H(sec);if(hh>maxH*1.8)return;
  /* fit the part to one page: shrink a long part, enlarge a short one, then spread the questions */
  const pics=!!sec.querySelector('.ppages');if(pics&&hh<=maxH)return;
  let z=Math.max(.55,Math.min(pics?1:1.25,maxH/hh*0.99));sec.style.zoom=z;
  for(let k=0;k<3;k++){const h2=H(sec);if(h2<=maxH*0.985)break;z*=maxH/h2*0.97;sec.style.zoom=z}
  const gaps=pics?[]:[...sec.querySelectorAll('ol.pq>li,.pnot,.pdlg>p,.popts tr,.pdopts>div,.pl.wide,.ptext>p,.pstory>p,.pnote+*')];
  const free=(maxH*0.99-H(sec))/z;
  if(gaps.length&&free>20){const add=Math.min(48,free/gaps.length);gaps.forEach(g=>{const m=parseFloat(getComputedStyle(g).marginBottom)||0;g.style.marginBottom=(m+add)+'px'})}
  for(let k=0;k<3;k++){const h3=H(sec);if(h3<=maxH*0.985)break;z*=maxH/h3*0.97;sec.style.zoom=z}});
 pa.style.cssText='';tmp.remove();
 document.body.classList.add('printing');
 const done=()=>{document.body.classList.remove('printing');pa.innerHTML='';window.removeEventListener('afterprint',done)};
 window.addEventListener('afterprint',done);
 window.print()};
const TK='pk-teacher';const TH='b4944c6ff08dc6f43da2e9c824669b7d927dd1fa976fadc7b456881f51bf5ccc';
EX.isTeacher=()=>{try{return sessionStorage.getItem(TK)===TH}catch(e){return false}};
/* mật khẩu in đáp án chỉ mở phần in (cờ pk-in), không mở chế độ giáo viên: chế độ đó đăng nhập bằng tài khoản ở nút 🔑 */
EX.keyGate=async()=>{if(EX.isTeacher()||sessionStorage.getItem('pk-in')===TH||EX.ingon&&office())return true;
 const pw=window.prompt('Nhập mật khẩu giáo viên để in đáp án:');if(pw==null)return false;
 const d=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(pw.trim())))).map(b=>b.toString(16).padStart(2,'0')).join('');
 if(d===TH){sessionStorage.setItem('pk-in',TH);return true}PK.toast?PK.toast('Sai mật khẩu giáo viên'):alert('Sai mật khẩu giáo viên');return false};
EX.printKey=async(V,part,level)=>{if(await EX.keyGate())EX.print(V,part,'key',level)};
EX.printBar=(V,part,level)=>{
 const b1=h('button',{class:'btn ghost',type:'button'},'🖨 Print');const b2=h('button',{class:'btn ghost',type:'button'},'🖨 Print answers');
 b1.onclick=()=>EX.print(V,part,'ws',level);b2.onclick=()=>EX.printKey(V,part,level);
 return h('div',{class:'btns pbar'},b1,b2)};

/* ---------------- shields (ước lượng) ---------------- */
EX.shields=(sc,total)=>{const p=sc/total;return p>=.85?5:p>=.7?4:p>=.55?3:p>=.4?2:1};

/* ---------------- app ---------------- */
EX.app=async(opt)=>{
 const root=$('#app');const V=new Vault(opt.base||'./');
 PK.zoom&&PK.zoom();
 let ok=false;try{ok=await V.init()}catch(e){root.innerHTML='<div class="card">Không tải được dữ liệu.</div>';return}
 const showLock=()=>{root.innerHTML='';
  const inp=h('input',{type:'password',placeholder:'Mật khẩu lớp',autocomplete:'current-password'});const err=h('div',{class:'err'});
  const go=h('button',{class:'btn',type:'button'},'🔓 Vào học');
  const tryIt=async()=>{err.textContent='Đang mở…';try{await V.unlock(inp.value);route()}catch(e){err.textContent='Sai mật khẩu, hỏi lại cô giáo nhé.'}};
  go.onclick=tryIt;inp.onkeydown=e=>{if(e.key==='Enter')tryIt()};
  root.append(h('section',{class:'card lock'},h('h2',{},'🔒 '+(opt.title||'Ngân hàng đề Peekaboo')),h('p',{},'Nhập mật khẩu lớp để làm bài.'),inp,err,go));inp.focus()};
 let index=null;
 const crumb=(...a)=>{const c=h('p',{class:'crumb'});a.forEach((x,i)=>{if(i)c.append(' › ');c.append(x)});return c};
 const link=(t,href)=>h('a',{href},t);

 /* Sidebar (theme B): levels + this level's parts with progress on this device */
 const LEVELS=[['starters','Starters'],['movers','Movers'],['flyers','Flyers'],['ket','KET'],['pet','PET'],['fce','FCE']];
 let sideEl=null;
 function side(){
  if(!index)return;
  const here=(location.pathname.match(/cambridge\/([a-z]+)\//)||[])[1];
  const cur=location.hash.replace(/^#\/?/,'').split('/')[1]||'';
  if(!sideEl){sideEl=h('nav',{class:'pk-side',id:'pkside','aria-label':'Menu bài học'});document.body.prepend(sideEl);document.body.classList.add('has-side');
   const zb=document.querySelector('.zbar');if(zb){const mb=h('button',{class:'menu',type:'button','aria-controls':'pkside','aria-expanded':'false'},'☰ Menu');
    mb.onclick=()=>{const o=document.body.classList.toggle('side-open');mb.setAttribute('aria-expanded',o)};zb.prepend(mb)}
   sideEl.addEventListener('click',e=>{if(e.target.closest('a'))document.body.classList.remove('side-open')})}
  sideEl.innerHTML='';
  sideEl.append(h('a',{class:'logo',href:'../../','aria-label':'Về trang chủ Peekaboo'},h('img',{src:'../../assets/home/logo.png',alt:'Peekaboo English Center',width:'440',height:'99'})));
  sideEl.append(h('a',{class:'it',href:'../../#cambridge'},h('span',{},'🏠 Trang chủ Peekaboo'),h('small')));
  sideEl.append(h('h4',{},'Cấp độ'),h('div',{class:'lvls'},...LEVELS.map(([k,n])=>h('a',{href:'../'+k+'/',class:k===here?'on':''},n))));
  const groups=[...new Set(index.tests.map(t=>t.group||''))];
  groups.forEach(g=>{const ts=index.tests.filter(t=>(t.group||'')===g);const mock=ts.length>6&&!ts.some(t=>/Part/i.test(t.title))&&ts.every(t=>/\d/.test(t.title));
   sideEl.append(h('h4',{},g||index.level));
   if(mock)sideEl.append(h('div',{class:'mocks'},...ts.map((t,i)=>{const a=h('a',{href:'#/t/'+t.id,title:t.title,class:(t.id===cur?'on':'')+(Object.keys(progGet(index.level,t.id)).length?' done':'')},String((t.title.match(/\d+/)||[i+1])[0]));return a})));
   else ts.forEach(t=>{const k=Object.keys(progGet(index.level,t.id)).length;const m=/(\d+) bài/.exec(t.sub||'');
    sideEl.append(h('a',{href:'#/t/'+t.id,class:'it'+(t.id===cur?' on':'')},h('span',{},t.title),h('small',{},m?k+'/'+m[1]:(k?'✓ '+k:''))))})})}
 window.addEventListener('pk-score',()=>setTimeout(side,50));
 const veXong=()=>document.dispatchEvent(new CustomEvent('pk:parts'));   /* assign/mon-boo.js gắn món ăn vào góc các ô Part */
 async function route(){await veTrang();veXong()}
 async function veTrang(){
  if(!V.plain&&!V.key)return showLock();
  index=index||await V.json('index.json');
  const parts=location.hash.replace(/^#\/?/,'').split('/').filter(Boolean);
  root.innerHTML='';progCur=null;window.scrollTo(0,0);
  side();
  if(!parts.length)return home();
  if(parts[0]==='full')return home(true);
  const t=index.tests.find(x=>x.id===parts[1]);if(!t)return home();
  const test=await V.json(t.file);
  if(parts[2]==='p')return practicePart(test,parts[3]);
  if(parts[2]==='full')return full(test,parts[3]);
  return testHome(test)}
 const isFull=t=>/Thi thử/.test(t.group||'');
 function home(only){
  const tests=only&&index.tests.some(isFull)?index.tests.filter(isFull):index.tests;
  if(EX.homeView&&(opt.home||index.tests.some(isFull))){EX.homeView(root,{index,tests,only,isFull,done:t=>Object.keys(progGet(index.level,t.id)).length,papers:t=>Object.keys(progGet(index.level,t.id)).length});return}
  root.append(h('section',{class:'card'},h('h2',{},h('span',{class:'tag'},index.level),' ',only?'Luyện full đề':index.title||'Chọn đề'),
   h('p',{class:'sub'},index.note||'Chọn một đề để luyện từng part hoặc thi thử cả đề.'),
   only?h('p',{},link('→ Luyện từng Part','#/')):'',
   ...[...new Set(tests.map(t=>t.group||''))].flatMap(g=>[g?h('h3',{class:'grp'},g):'',
    h('div',{class:'grid'},...tests.filter(t=>(t.group||'')===g).map(t=>h('a',{class:'tile'+(t.ready?'':' off')+(isFull(t)?' mock':''),href:'#/t/'+t.id},t.title,h('small',{},t.ready?(t.sub||'Sẵn sàng'):'Đang soạn'),(()=>{const k=Object.keys(progGet(index.level,t.id)).length;return k?h('small',{class:'prog'},'✓ Đã làm '+k+(/(\d+) bài/.test(t.sub||'')?'/'+RegExp.$1:'')):''})())))].filter(Boolean))));
  if(!V.plain&&!opt.pw)root.append(h('p',{style:'text-align:center'},h('button',{class:'btn ghost',type:'button',onclick:()=>{V.lock();location.hash='';showLock()}},'🔒 Khoá lại')))}
 const flat=test=>test.papers.flatMap(p=>p.parts.map(x=>Object.assign({paperName:p.name,paper:p.code},x)));
 function testHome(test){
  const c=h('section',{class:'card'});root.append(crumb(link('🏠 '+index.level,'#/'),test.title),c);
  if(test.practiceOnly&&EX.listView&&EX.listView(c,{test,parts:flat(test),prog:progGet(index.level,test.id)}))return;
  c.append(h('h2',{},h('span',{class:'tag'},index.level),' ',test.title));
  test.papers.forEach(p=>{
   c.append(h('h3',{},p.name+(p.minutes?' · '+p.minutes+' minutes':'')));if(test.note)c.append(h('p',{class:'sub'},test.note));
   const pg=progGet(index.level,test.id);c.append(h('div',{class:'plist'},...p.parts.map(x=>{const d=pg[x.code];const a=link(x.name,'#/t/'+test.id+'/p/'+x.code);if(x.type!=='write')a.dataset.gr=10;if(d){a.classList.add('done');a.append(h('span',{class:'ok'},' ✓ '+d.first+'/'+d.n))}return a})));
   const pp=p.parts.map(x=>Object.assign({paperName:p.name},x));
   if(!test.practiceOnly){const pb=h('div',{class:'btns pbar'});
    const b1=h('button',{class:'btn ghost',type:'button'},'🖨 Print '+p.name);b1.onclick=()=>EX.print(V,pp,'ws',index.level+' · '+test.title);
    const b2=h('button',{class:'btn ghost',type:'button'},'🖨 Print answers: '+p.name);b2.onclick=()=>EX.printKey(V,pp,index.level+' · '+test.title);
    pb.append(b1,b2);c.append(pb)}
   if(!test.practiceOnly)c.append(h('p',{},h('a',{class:'btn gold',href:'#/t/'+test.id+'/full/'+p.code,style:'text-decoration:none;display:inline-block'},'⏱ Start full '+p.name)))})}
 async function practicePart(test,code){
  const all=flat(test);const i=all.findIndex(x=>x.code===code);const part=all[i];if(!part)return testHome(test);
  root.append(crumb(link('🏠 '+index.level,'#/'),link(test.title,'#/t/'+test.id),part.paperName+' '+part.name));
  progCur={lv:index.level,t:test.id,code};
  const r=await EX.renderPart(V,part,root,'practice');if(r.items&&r.items[0])r.items[0].phan=part;
  r.card.querySelector('.rub').after(EX.printBar(V,part,index.level+' · '+test.title.split(' · ')[0]));
  const nav=h('nav',{class:'nav'});
  if(all[i-1])nav.append(link('← '+all[i-1].paperName+' '+all[i-1].name,'#/t/'+test.id+'/p/'+all[i-1].code));
  if(all[i+1])nav.append(link(all[i+1].paperName+' '+all[i+1].name+' →','#/t/'+test.id+'/p/'+all[i+1].code));
  root.append(nav)}
 /* bảng điểm cả đề cho ảnh kết quả (assign/assign.js): khung mọi kĩ năng của đề, điểm phần vừa nộp, và nơi luyện thêm từng Part trên web */
 function fullInfo(test,paper,rendered){
  const luyen={},gopy={};
  test.papers.forEach(p=>p.parts.forEach(x=>{const g=EX.gopY&&EX.gopY(x.code);if(g)gopy[x.code]=g}));
  test.papers.forEach(p=>p.parts.forEach(x=>{const t=index.tests.find(t=>!isFull(t)&&t.id===x.code.toLowerCase());if(!t)return;
   const n=+((/(\d+) bài/.exec(t.sub||'')||[])[1]||0),xong=progGet(index.level,t.id),de=+((/\d+/.exec(test.title)||[])[0]||0),bai=[];
   for(let i=1;i<=n&&bai.length<3;i++)if(!xong['b'+i]&&i!==de)bai.push(i);   /* bỏ bài đã làm và bài cùng số với đề vừa thi */
   luyen[x.code]={ten:t.title,bai}}));
  return {level:index.level,id:test.id,title:test.title,paper:paper.code,luyen,gopy,loi:rendered.flatMap(r=>r.loi||[]),
   papers:test.papers.map(p=>({code:p.code,name:p.name,parts:p.parts.map(x=>({code:x.code,name:x.name,title:x.title||'',tay:x.type==='write'}))})),
   diem:Object.fromEntries(rendered.filter(r=>r.items.length).map(r=>[r.part.code,[r.dung,r.items.length]]))}}
 async function full(test,paperCode){
  const paper=test.papers.find(p=>p.code===paperCode);if(!paper)return testHome(test);
  root.append(crumb(link('🏠 '+index.level,'#/'),link(test.title,'#/t/'+test.id),'Thi thử '+paper.name));
  const intro=h('section',{class:'card'},h('h2',{},'⏱ '+paper.name+' – '+test.title),
   h('p',{},'Time: ',h('b',{},paper.minutes+' minutes'),' · '+paper.parts.length+' parts. Answers appear after you submit.'+(paper.code==='L'?' You will hear each part twice.':'')));
  const startB=h('button',{class:'btn gold',type:'button'},'▶ Start');intro.append(startB);root.append(intro);
  startB.onclick=async()=>{
   intro.remove();
   const timer=h('div',{class:'timer'},h('span',{},'⏱ '+paper.name),h('span',{id:'tleft'}));root.append(timer);
   const rendered=[];
   for(const x of paper.parts)rendered.push(Object.assign(await EX.renderPart(V,Object.assign({paperName:paper.name},x),root,'exam'),{part:x}));
   const sub=h('button',{class:'btn',type:'button'},'✔ Submit');const box=h('section',{class:'card'},sub);root.append(box);
   let left=paper.minutes*60;const tl=$('#tleft');
   const tick=()=>{const m=Math.floor(left/60),s=left%60;tl.textContent=m+':'+String(s).padStart(2,'0');timer.classList.toggle('low',left<=120);if(left--<=0){clearInterval(iv);PK.toast('Time is up! Your test has been submitted.');grade()}};
   const iv=setInterval(tick,1000);tick();
   let done=false;
   const grade=()=>{if(done)return;done=true;clearInterval(iv);sub.remove();
    let tot=0,n=0;const rows=[],phan=[];
    rendered.forEach(r=>{let s=0;try{r.ct=EX.baiLam?EX.baiLam(r.part,r.items):[];window.PKGiai&&PKGiai(r.ct,r.items);r.loi=EX.loiSai?EX.loiSai(r.part,r.items):[]}catch(e){r.loi=[];console.error('nhanxet',e)}r.items.forEach(it=>{it.ok=it.answered()&&it.correct();it.mark(it.ok);it.lock(true);it.reveal();if(it.ok)s++});
     r.manual&&r.manual.show();r.showT&&r.showT();r.dung=s;tot+=s;n+=r.items.length;if(r.items.length)phan.push([r.part.name,s,r.items.length,r.part.code]);
     rows.push(h('tr',{},h('td',{},r.part.name),h('td',{},r.items.length?s+'/'+r.items.length:'Checked by teacher')))});
    const sh=EX.shields(tot,n);
    try{document.dispatchEvent(new CustomEvent('pk:score',{detail:{label:'Thi thử '+paper.name+' – '+test.title,stage:'exam',score:tot,total:n,parts:phan,ct:rendered.flatMap(r=>(r.ct||[]).map((x,i)=>i?x:[r.part.name+' · '+x[0],...x.slice(1)])),full:fullInfo(test,paper,rendered)}}))}catch(e){}
    box.append(h('h2',{},'🎉 Your score: '+tot+'/'+n),h('p',{class:'shield'},'🛡️'.repeat(sh)+'▫️'.repeat(5-sh),' ',h('small',{},'(about '+sh+'/5 shields)')),
     h('table',{class:'res'},h('tr',{},h('th',{},'Part'),h('th',{},'Score')),...rows),
     h('p',{},'Read the answers and explanations above. Practise again: ',link(test.title,'#/t/'+test.id),'.'));
    box.scrollIntoView({behavior:'smooth'})};
   sub.onclick=()=>{const blank=rendered.reduce((a,r)=>a+r.items.filter(i=>!i.answered()).length,0);
    if(blank&&!confirm(blank+' questions are not answered. Submit anyway?'))return;grade()}}}
 window.addEventListener('hashchange',route);
 if(!ok){const k=new URLSearchParams(location.search).get('k')||opt.pw;if(k){try{await V.unlock(k);ok=true}catch(e){}}}
 ok?route():showLock();
};
})();
