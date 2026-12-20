/* ket.js – KET (A2 Key) add-on, loaded after exam.js on the KET site only.
   The practice pages stay as they were (Lần 1 → Retry → Final Review). This adds, by part.ui ('K'+code):
     KR2 – the 3 texts side by side on a computer, tabs A / B / C on a phone
     KR3 – 2 columns on a computer: text left, questions right
   and, once the answers are shown (Final Review, or after submitting a mock test):
     part.vocab   – "Từ vựng hữu ích trong bài" (word, Vietnamese meaning, 🔊)
     KL1 item.aud    – "Nghe lại câu N": the part of the recording for that question
     KL2–5 item.aud  – "Nghe lại đoạn có đáp án": a short clip around the words that give the answer */
(()=>{
const h=PK.h;
const R0=EX.renderPart;
EX.renderPart=async(V,part,mount,mode)=>{
 const r=await R0(V,part,mount,mode);
 const ui=part.ui;if(!ui||!/^K/.test(ui))return r;
 const card=r.card;card.classList.add('ket','ket-'+ui);
 try{
  if(ui==='KR2')texts(card,true);
  if(ui==='KR3')texts(card,false);
  if(/^KL/.test(ui))await clips(V,part,r,card);
  if((part.vocab||[]).length>=4)vocab(part,r,card);
 }catch(e){console.error('ket',ui,e)}
 return r};
// call show() when the answers are revealed, hide() when the part is reset
function onReveal(r,show,hide){(r.items||[]).forEach(it=>{const rv=it.reveal,rs=it.reset;
 it.reveal=(...a)=>{rv.apply(it,a);show()};it.reset=(...a)=>{rs.apply(it,a);hide()}})}

/* ---------- Listening: listen again to the part of the recording for one question ---------- */
async function clips(V,part,r,card){
 const qs=(part.items||[]).filter(q=>!q.example);if(!qs.some(q=>q.aud)||r.items.length!==qs.length)return;
 const boxes=[...card.querySelectorAll('.qa:not(.ex0)')];
 const L1=part.ui==='KL1';
 for(const [i,q] of qs.entries()){
  if(!q.aud)continue;
  const box=boxes.find(b=>{const n=b.querySelector('.qn');return n&&n.textContent.trim()===String(q.no)});if(!box)continue;
  const au=h('audio',{controls:true,preload:'none'});au.src=await V.url(q.aud);
  const el=h('div',{class:'kclip',hidden:true},h('span',{},L1?'🎧 Nghe lại câu '+q.no:'🎧 Nghe lại đoạn có đáp án'),au);
  box.append(el);
  au.addEventListener('play',()=>card.querySelectorAll('audio').forEach(x=>{if(x!==au)x.pause()}));
  const it=r.items[i],rv=it.reveal,rs=it.reset;
  it.reveal=(...a)=>{rv.apply(it,a);el.hidden=false};it.reset=(...a)=>{rs.apply(it,a);el.hidden=true;au.pause()}}
}

/* ---------- Useful vocabulary, shown with the answers ---------- */
const say=w=>{try{const u=new SpeechSynthesisUtterance(w);u.lang='en-GB';u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
function vocab(part,r,card){
 const box=h('div',{class:'kvocab',hidden:true},h('b',{},'📚 Từ vựng hữu ích trong bài'));
 const ul=h('ul',{class:'kvlist'});
 part.vocab.forEach(v=>{const sp=h('button',{type:'button',class:'kvsay','aria-label':'Nghe '+v.w},'🔊');sp.onclick=()=>say(v.w);
  ul.append(h('li',{},sp,h('b',{},v.w),' – '+v.vi,v.ex?h('div',{class:'kvex'},v.ex):''))});
 box.append(ul);
 const fm=card.querySelector('.sbar');fm?fm.before(box):card.append(box);
 onReveal(r,()=>{box.hidden=false},()=>{box.hidden=true});
}

/* ---------- Reading Part 2 / Part 3 layouts ---------- */
function texts(card,three){
 const story=card.querySelector('.story'),sheet=card.querySelector('.sheet');if(!story||!sheet)return;
 if(three){
  const heads=[...story.querySelectorAll('h4')];if(heads.length!==3)return;
  const cols=heads.map(hd=>{const c=h('div',{class:'ktx'});let n=hd.nextSibling;c.append(hd);
   while(n&&!(n.nodeName==='H4')){const nx=n.nextSibling;c.append(n);n=nx}return c});
  const tabs=h('div',{class:'ktabs',role:'tablist'});
  const grid=h('div',{class:'k3'},...cols);
  cols.forEach((c,i)=>{const b=h('button',{type:'button',class:'ktab'+(i?'':' on'),role:'tab'},c.querySelector('h4').textContent.trim());
   b.onclick=()=>{tabs.querySelectorAll('.ktab').forEach((x,j)=>x.classList.toggle('on',j===i));cols.forEach((x,j)=>x.classList.toggle('on',j===i))};
   tabs.append(b);if(!i)c.classList.add('on')});
  story.append(tabs,grid);story.classList.add('kstory3')}
 else{const wrap=h('div',{class:'k2col'});story.before(wrap);wrap.append(story,sheet);story.classList.add('kleft')}
}

})();
