/* noi.js – Speaking for A2 Key (KET) and B1 Preliminary (PET). Loaded after exam.js; same tools as fce.js: timer, voice recorder, sample answer.
   part.type 'speak', part.sp = {kind, ...}
     qs   – sec, groups:[{t, qs:[{q,a,v}]}]                      questions from the examiner (v: useful words, English = Vietnamese)
     one  – cand:[{L, topic, img, alt, a, v}]                    one picture each, talk alone for 1 minute
     plan – intro, img, alt, q, sec, talk:[[A|B,text]], v, more:{sec, qs:[{q,a,v}]}   talk together about the pictures, then more questions
   Recordings stay in the page: nothing is uploaded. */
(()=>{
const h=PK.h,R0=EX.renderPart,P0=EX.printHTML;
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const btn=(t,f)=>h('button',{type:'button',class:'btn ghost',onclick:f},t);
const voc=v=>v?'<p class="spv">📚 '+esc(v)+'</p>':'';

/* ---------- one task: timer, recorder, sample answer ---------- */
let REC=null;
const stopRec=()=>{if(REC)REC.stop()};
window.addEventListener('hashchange',stopRec);
function timer(sec){
 let left=sec,iv=null;const b=btn('',()=>{if(iv)return reset();left=sec;tick();iv=setInterval(tick,1000)});
 const show=()=>{b.textContent=(iv?'⏹ ':'⏱ ')+mmss(left)+(iv?'':' Start')};
 const reset=()=>{clearInterval(iv);iv=null;left=sec;b.classList.remove('low');show()};
 const tick=()=>{if(!b.isConnected){clearInterval(iv);return}
  if(iv)left--;b.classList.toggle('low',left<=10);b.textContent='⏹ '+mmss(left);
  if(left<=0){reset();PK.toast('Time is up!')}};
 show();return b}
function recorder(){
 const out=h('span',{class:'spau'});let url=null;
 const b=btn('🎙️ Record',async()=>{
  if(REC&&REC.b===b)return stopRec();
  stopRec();
  if(!navigator.mediaDevices||!window.MediaRecorder)return PK.toast('This browser cannot record your voice.');
  let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){return PK.toast('Please allow the microphone, then try again.')}
  const mr=new MediaRecorder(st),ch=[];
  mr.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};
  mr.onstop=()=>{st.getTracks().forEach(t=>t.stop());b.textContent='🎙️ Record again';b.classList.remove('low');REC=null;
   if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob(ch,{type:mr.mimeType}));
   out.replaceChildren(h('audio',{controls:true,src:url,'aria-label':'Your recording'}))};
  REC={b,stop:()=>{if(mr.state!=='inactive')mr.stop()}};
  mr.start();b.textContent='⏹ Stop recording';b.classList.add('low')});
 return [b,out]}
function tools(sec,html,label){
 const m=h('div',{class:'model',hidden:true});m.innerHTML=html;const [rb,ro]=recorder();
 const s=btn('👀 '+(label||'Sample answer'),()=>{m.hidden=!m.hidden;s.setAttribute('aria-expanded',String(!m.hidden))});s.setAttribute('aria-expanded','false');
 return [h('div',{class:'btns spt'},sec?timer(sec):'',rb,s,ro),m]}
const talk=t=>t.map(([w,x])=>'<p><b>'+w+':</b> '+esc(x)+'</p>').join('');

/* Done: ticks the practice in the list, on this device only */
function done(card){
 const b=h('button',{type:'button',class:'btn'},'✔ Done');
 b.onclick=()=>{window.dispatchEvent(new CustomEvent('pk-score',{detail:{stage:'first',score:1,total:1}}));b.textContent='✔ Well done!';b.disabled=true;PK.toast('Well done! This practice is ticked.')};
 card.append(h('div',{class:'btns spd'},b))}

async function speak(V,sp,box){
 const Q=(g,sec)=>{let n=0;return g.map(x=>h('div',{class:'qa spq'},h('div',{class:'row'},h('span',{class:'qn'},String(++n)),h('span',{class:'lab'},x.q)),...tools(sec,esc(x.a)+voc(x.v))))};
 const pic=async(s,a)=>h('img',{class:'sppic',src:await V.url(s),alt:a});
 if(sp.kind==='qs')for(const g of sp.groups){if(g.t)box.append(h('h3',{class:'spg'},g.t));box.append(...Q(g.qs,sp.sec))}
 else if(sp.kind==='one')for(const c of sp.cand)
  box.append(h('div',{class:'qa spq'},h('h3',{class:'spg'},'Candidate '+c.L+' · 1 minute'),h('p',{},'Here is your photograph. It shows ',h('b',{},c.topic),'. Please tell us what you can see in the photograph.'),await pic(c.img,c.alt),...tools(60,esc(c.a)+voc(c.v))));
 else{
  box.append(h('div',{class:'qa spq'},h('h3',{class:'spg'},'Talk together · 2 minutes'),h('p',{},sp.intro),h('p',{},h('b',{},sp.q)),await pic(sp.img,sp.alt),...tools(120,talk(sp.talk)+voc(sp.v),'Sample conversation')));
  if(sp.more){box.append(h('h3',{class:'spg'},'More questions from the examiner'));box.append(...Q(sp.more.qs,sp.more.sec))}}}

EX.renderPart=async(V,part,mount,mode)=>{
 const r=await R0(V,part,mount,mode);
 if(part.type==='speak'){
  r.card.querySelector('.sheet').remove();const box=h('div',{class:'spk'});r.card.append(box);await speak(V,part.sp,box);
  box.append(h('p',{class:'wc'},'🎙️ Your recording stays on this page. Listen to yourself, then compare it with the sample answer.'));
  if(mode==='practice')done(r.card)}
 return r};

/* ---------- print: the tasks on the worksheet, the sample answers on the answer key ---------- */
EX.printHTML=async(V,part,kind,level)=>{
 if(part.type!=='speak')return P0(V,part,kind,level);
 const key=kind==='key',sp=part.sp;let o=await P0(V,{...part,items:[]},key?'key':'ws',level);
 o=o.replace(/<ol class="(pq|pkey)"><\/ol>/,'');
 const A=x=>key?'<div class="spa">'+x+'</div>':'';
 const Q=g=>g.map((x,i)=>'<p class="spl"><b>'+(i+1)+'</b> '+esc(x.q)+'</p>'+A(esc(x.a)+voc(x.v))).join('');
 const pic=async s=>'<div class="sppr"><img src="'+await V.url(s)+'"></div>';
 if(sp.kind==='qs')for(const g of sp.groups)o+=(g.t?'<h3>'+esc(g.t)+'</h3>':'')+Q(g.qs);
 else if(sp.kind==='one')for(const c of sp.cand)o+='<h3>Candidate '+c.L+' (1 minute)</h3><p>Here is your photograph. It shows <b>'+esc(c.topic)+'</b>. Please tell us what you can see in the photograph.</p>'+(key?'':await pic(c.img))+A(esc(c.a)+voc(c.v));
 else o+='<h3>Talk together (2 minutes)</h3><p>'+esc(sp.intro)+'</p><p><b>'+esc(sp.q)+'</b></p>'+(key?'':await pic(sp.img))+A(talk(sp.talk)+voc(sp.v))+(sp.more?'<h3>More questions</h3>'+Q(sp.more.qs):'');
 return o};
})();
