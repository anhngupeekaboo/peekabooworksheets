/* fce.js – FCE Writing and Speaking. Loaded after exam.js, before the other add-ons wrap EX.renderPart.
   Writing (part.type 'write'): the text is kept on this device while the student writes; a Done button ticks the practice.
   Speaking (part.type 'speak'): part.sp = {kind:'qs'|'pics'|'plan', ...}; each task has a timer, a voice recorder and a sample answer.
     qs   – groups:[{t, qs:[{q,a}]}]
     pics – cand:[{L, topic, say, reply, img:[src,src], alt:[..], a, ra}]
     plan – intro, q, ideas:[5], ask, talk:[[A|B,text]], talk2
   Recordings stay in the page: nothing is uploaded. */
(()=>{
const h=PK.h,R0=EX.renderPart,P0=EX.printHTML;
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const btn=(t,f)=>h('button',{type:'button',class:'btn ghost',onclick:f},t);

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
 if(sp.kind==='qs'){let n=0;
  for(const g of sp.groups){if(g.t)box.append(h('h3',{class:'spg'},g.t));
   for(const x of g.qs)box.append(h('div',{class:'qa spq'},h('div',{class:'row'},h('span',{class:'qn'},String(++n)),h('span',{class:'lab'},x.q)),...tools(sp.sec,esc(x.a))))}}
 else if(sp.kind==='pics'){
  for(const c of sp.cand){
   const im=await Promise.all(c.img.map(s=>V.url(s)));
   box.append(h('div',{class:'qa spq'},h('h3',{class:'spg'},'Candidate '+c.L+' · 1 minute'),
    h('p',{},'Your photographs show ',h('b',{},c.topic),'. Compare the photographs, and ',h('b',{},c.say),'.'),
    h('div',{class:'sppics'},...im.map((u,i)=>h('img',{src:u,alt:c.alt[i],width:'768',height:'512'}))),...tools(60,esc(c.a)),
    h('p',{class:'spf'},h('b',{},'Candidate '+(c.L==='A'?'B':'A')+' · 30 seconds: '),c.reply),...tools(30,esc(c.ra))))}}
 else{
  box.append(h('div',{class:'qa spq'},h('h3',{class:'spg'},'Talk together · 2 minutes'),h('p',{},sp.intro),
   h('div',{class:'spmap'},h('div',{class:'spc'},sp.q),...sp.ideas.map(x=>h('div',{class:'spi'},x))),...tools(120,talk(sp.talk),'Sample conversation')));
  box.append(h('div',{class:'qa spq'},h('h3',{class:'spg'},'Decide together · 1 minute'),h('p',{},h('b',{},sp.ask)),...tools(60,talk(sp.talk2),'Sample conversation')))}}

EX.renderPart=async(V,part,mount,mode)=>{
 const r=await R0(V,part,mount,mode);
 if(part.type==='speak'){
  r.card.querySelector('.sheet').remove();const box=h('div',{class:'spk'});r.card.append(box);await speak(V,part.sp,box);
  box.append(h('p',{class:'wc'},'🎙️ Your recording stays on this page. Listen to yourself, then compare it with the sample answer.'));
  if(mode==='practice')done(r.card)}
 else if(part.type==='write'&&mode==='practice'){
  const ta=r.card.querySelector('.wr textarea'),key='pk-viet:'+location.hash;
  if(ta){try{ta.value=localStorage.getItem(key)||''}catch(e){}
   ta.setAttribute('aria-label','Your text');if(ta.value)ta.dispatchEvent(new Event('input'));
   ta.addEventListener('input',()=>{try{ta.value?localStorage.setItem(key,ta.value):localStorage.removeItem(key)}catch(e){}})}
  done(r.card)}
 return r};

/* ---------- print: the tasks on the worksheet, the sample answers on the answer key ---------- */
EX.printHTML=async(V,part,kind,level)=>{
 if(part.type!=='speak')return P0(V,part,kind,level);
 const key=kind==='key',sp=part.sp;let o=await P0(V,{...part,items:[]},key?'key':'ws',level);
 o=o.replace(/<ol class="(pq|pkey)"><\/ol>/,'');
 const A=x=>key?'<div class="spa">'+x+'</div>':'';
 if(sp.kind==='qs'){let n=0;for(const g of sp.groups)o+=(g.t?'<h3>'+esc(g.t)+'</h3>':'')+g.qs.map(x=>'<p class="spl"><b>'+(++n)+'</b> '+esc(x.q)+'</p>'+A(esc(x.a))).join('')}
 else if(sp.kind==='pics')for(const c of sp.cand){
  o+='<h3>Candidate '+c.L+' (1 minute)</h3><p>Your photographs show <b>'+esc(c.topic)+'</b>. Compare the photographs, and <b>'+esc(c.say)+'</b>.</p>';
  if(!key){o+='<div class="sppics">';for(const s of c.img)o+='<img src="'+await V.url(s)+'">';o+='</div>'}
  o+=A(esc(c.a))+'<p><b>Candidate '+(c.L==='A'?'B':'A')+' (30 seconds):</b> '+esc(c.reply)+'</p>'+A(esc(c.ra))}
 else o+='<h3>Talk together (2 minutes)</h3><p>'+esc(sp.intro)+'</p><section class="spmap"><div class="spc">'+esc(sp.q)+'</div>'+sp.ideas.map(x=>'<div class="spi">'+esc(x)+'</div>').join('')+'</section>'+A(talk(sp.talk))+'<h3>Decide together (1 minute)</h3><p><b>'+esc(sp.ask)+'</b></p>'+A(talk(sp.talk2));
 return o};
})();
