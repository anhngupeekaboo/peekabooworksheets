/* ket.js – KET (A2 Key) add-on, loaded after exam.js on the KET site only.
   The practice pages stay as they were (Lần 1 → Retry → Final Review). This adds, by part.ui ('K'+code):
     KR2 – the 3 texts side by side on a computer, tabs A / B / C on a phone
     KR3 – 2 columns on a computer: text left, questions right
   and, once the answers are shown (Final Review, or after submitting a mock test):
     part.vocab   – "Từ vựng hữu ích trong bài" (word, Vietnamese meaning, 🔊)
     KL1 item.aud    – "Nghe lại câu N": the part of the recording for that question
     KL2–5 item.aud  – "Nghe lại đoạn có đáp án": a short clip around the words that give the answer
     KL5             – the 8 options sit in a word bank at the top; drag one into each question's blank,
                       or tap a blank and then an option (the option buttons stay underneath for the engine) */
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
  if(ui==='KL5'&&part.type==='choice'&&part.words)match5(part,card);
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

/* ---------- Listening Part 5: drag the options into the blanks ---------- */
function match5(part,card){
 const panel=card.querySelector('.apanel');if(!panel)return;
 const opts=part.options||[];const L='ABCDEFGH';
 const rows=[...panel.querySelectorAll('.qa')];if(!rows.length)return;
 const bank=h('div',{class:'k5bank'},h('div',{class:'k5tip'},'👉 Kéo một lựa chọn thả vào chỗ trống, hoặc chạm chỗ trống rồi chạm lựa chọn.'));
 const chips=opts.map((o,i)=>{const c=h('span',{class:'k5chip',draggable:'true',tabindex:'0',role:'button'},h('b',{},L[i]),' '+o);c.dataset.v=o;
  c.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',o)});
  c.onclick=()=>{const t=cur||slots.find(s=>!s.v&&!s.dis());if(t)t.set(o)};
  c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();c.click()}};return c});
 bank.append(h('div',{class:'k5chips'},...chips));panel.before(bank);
 let cur=null;const slots=[];
 const exA=((part.items||[]).find(q=>q.example)||{}).answer;
 const used=()=>{const u=slots.map(s=>s.v).filter(Boolean).concat(exA?[exA]:[]);chips.forEach(c=>c.classList.toggle('used',u.includes(c.dataset.v)))};
 rows.forEach(box=>{
  const ch=box.querySelector('.ch');const ex=box.classList.contains('ex0');
  const slot=h('span',{class:'k5slot',tabindex:'0',role:'button','aria-label':'Chỗ trống'});
  const row=box.querySelector('.row');row.append(slot);
  if(ex){const a=(part.items||[]).find(q=>q.example);slot.textContent=a?a.answer:'';slot.classList.add('ex');return}
  if(!ch)return;ch.classList.add('k5hide');
  const btns=[...ch.querySelectorAll('button')];
  const S={v:null,dis:()=>btns[0]&&btns[0].disabled,
   set:o=>{if(S.dis())return;const b=btns.find(x=>x.textContent===o);if(b)b.click();if(cur===S)cur=null;mark()}};
  const sync=()=>{const b=btns.find(x=>x.getAttribute('aria-pressed')==='true');S.v=b?b.textContent:null;
   slot.textContent=S.v||'';slot.classList.toggle('full',!!S.v);
   const fin=btns.some(x=>x.classList.contains('right'));ch.classList.toggle('k5hide',!fin);used()};
  new MutationObserver(sync).observe(ch,{subtree:true,attributes:true,attributeFilter:['aria-pressed','class','disabled']});
  slot.onclick=()=>{if(S.dis())return;cur=cur===S?null:S;mark()};
  slot.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();slot.click()}};
  slot.addEventListener('dragover',e=>{if(!S.dis()){e.preventDefault();slot.classList.add('over')}});
  slot.addEventListener('dragleave',()=>slot.classList.remove('over'));
  slot.addEventListener('drop',e=>{e.preventDefault();slot.classList.remove('over');S.set(e.dataTransfer.getData('text/plain'))});
  S.el=slot;slots.push(S);sync()});
 const mark=()=>slots.forEach(s=>s.el.classList.toggle('cur',s===cur));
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
