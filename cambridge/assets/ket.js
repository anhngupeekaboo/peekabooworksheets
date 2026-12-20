/* ket.js – KET (A2 Key) add-on, loaded after exam.js on the KET site only.
   Wraps EX.renderPart and acts on part.ui ('K'+code):
     all parts – Lần 2 (Retry): a hint for every wrong question (item.hint, written at build time)
     KR2       – the 3 texts side by side on a computer, tabs A / B / C on a phone
     KR3       – 2 columns on a computer: text left, questions right
     KL1–KL5   – after Final Review: "Dictation" built from the transcript (20–25 gaps, word bank, drag or tap)
     part.vocab – "Từ vựng trước khi làm": flashcards (word / Vietnamese / example, speech) + tap-tap matching */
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
  if(mode==='practice')hints(part,r,card);
  if(mode==='practice'&&(part.vocab||[]).length>=4)vocab(part,card);
  if(mode==='practice'&&/^KL/.test(ui)&&part.transcript)dictBtn(part,card);
 }catch(e){console.error('ket',ui,e)}
 return r};

/* ---------- Retry hints ---------- */
function hints(part,r,card){
 const qs=(part.items||[]).filter(q=>!q.example);
 if(!qs.some(q=>q.hint)||qs.length!==r.items.length)return;
 const box=h('div',{class:'khints',hidden:true},h('b',{},'💡 Gợi ý cho câu sai'));const ul=h('ul');box.append(ul);
 const fm=card.querySelector('.sbar')||card.lastElementChild;fm.before(box);
 r.items.forEach((it,i)=>{const q=qs[i];if(!q.hint)return;
  const li=h('li',{},h('b',{},'Câu '+q.no+': '),q.hint);
  const rt=it.retry,rv=it.reveal,rs=it.reset;
  it.retry=(...a)=>{rt.apply(it,a);if(!li.isConnected)ul.append(li);box.hidden=false;sortLis(ul)};
  it.reveal=(...a)=>{rv.apply(it,a);box.hidden=true};
  it.reset=(...a)=>{rs.apply(it,a);li.remove();if(!ul.children.length)box.hidden=true}});
}
const sortLis=ul=>[...ul.children].sort((a,b)=>parseInt(a.textContent.slice(4))-parseInt(b.textContent.slice(4))).forEach(li=>ul.append(li));

/* ---------- Pre-task vocabulary ---------- */
const say=w=>{try{const u=new SpeechSynthesisUtterance(w);u.lang='en-GB';u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function vocab(part,card){
 const V=part.vocab;
 const first=card.querySelector('.story,.sheet,audio,.k2col');
 let anchor=first;while(anchor&&anchor.parentNode!==card)anchor=anchor.parentNode;
 const btn=h('button',{type:'button',class:'btn kvbtn'},'📚 Từ vựng trước khi làm ('+V.length+' từ)');
 const box=h('div',{class:'kvocab',hidden:true});
 const wrap=h('div',{class:'kvwrap'},btn,box);
 anchor?anchor.before(wrap):card.append(wrap);
 const tabs=h('div',{class:'ktabs kvtabs'});const pane=h('div');
 const T=[['🃏 Flashcard',flash],['🔗 Ghép nghĩa',match]];
 T.forEach(([t,f],i)=>{const b=h('button',{type:'button',class:'ktab'+(i?'':' on')},t);b.onclick=()=>{tabs.querySelectorAll('.ktab').forEach((x,j)=>x.classList.toggle('on',j===i));pane.replaceChildren(f(V))};tabs.append(b)});
 box.append(h('p',{class:'wc'},'Học các từ này trước, rồi làm bài. Bấm 🔊 để nghe phát âm.'),tabs,pane);
 btn.onclick=()=>{box.hidden=!box.hidden;if(!box.hidden&&!pane.firstChild)pane.append(flash(V))};
}
function flash(V){
 let i=0,back=false;const el=h('div',{class:'kflash'});
 const card=h('div',{class:'kfcard',role:'button',tabindex:'0'});
 const nav=h('div',{class:'kfnav'});const cnt=h('span',{class:'kfcnt'});
 const prev=h('button',{type:'button',class:'btn'},'◀'),next=h('button',{type:'button',class:'btn'},'▶');
 const sp=h('button',{type:'button',class:'btn','aria-label':'Nghe'},'🔊');
 const draw=()=>{const v=V[i];card.classList.toggle('back',back);
  card.replaceChildren(back?h('div',{},h('div',{class:'kfvi'},v.vi),v.ex?h('div',{class:'kfex'},v.ex):''):h('div',{class:'kfw'},v.w),h('div',{class:'kftip'},back?'Chạm để lật lại':'Chạm để xem nghĩa'));
  cnt.textContent=(i+1)+' / '+V.length};
 card.onclick=()=>{back=!back;draw()};card.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();card.click()}};
 prev.onclick=()=>{i=(i+V.length-1)%V.length;back=false;draw()};next.onclick=()=>{i=(i+1)%V.length;back=false;draw()};
 sp.onclick=()=>say(V[i].w);
 nav.append(prev,cnt,sp,next);el.append(card,nav);draw();
 const list=h('details',{class:'kflist'},h('summary',{},'Xem cả danh sách'),h('ul',{},...V.map(v=>h('li',{},h('b',{},v.w),' – '+v.vi))));
 el.append(list);return el}
function match(V){
 const el=h('div',{class:'kmatch'});
 const st=h('p',{class:'wc'},'Chạm 1 từ tiếng Anh rồi chạm nghĩa tiếng Việt đúng.');
 const L=h('div',{class:'kmcol'}),R=h('div',{class:'kmcol'});let sel=null,done=0,miss=0;
 const W=shuf(V).map(v=>{const b=h('button',{type:'button',class:'kmi'},v.w);b._v=v;
  b.onclick=()=>{if(b.disabled)return;say(v.w);if(sel)sel.classList.remove('on');sel=b;b.classList.add('on')};L.append(b);return b});
 shuf(V).forEach(v=>{const b=h('button',{type:'button',class:'kmi kmvi'},v.vi);
  b.onclick=()=>{if(!sel||b.disabled)return;
   if(sel._v===v){[sel,b].forEach(x=>{x.disabled=true;x.classList.remove('on');x.classList.add('ok')});sel=null;done++;
    if(done===V.length)st.textContent='🎉 Hoàn thành! Sai '+miss+' lần. Giờ làm bài nhé.'}
   else{miss++;[sel,b].forEach(x=>{x.classList.add('bad');setTimeout(()=>x.classList.remove('bad'),500)})}};R.append(b)});
 const again=h('button',{type:'button',class:'btn'},'🔄 Làm lại');again.onclick=()=>el.replaceWith(match(V));
 el.append(st,h('div',{class:'kmgrid'},L,R),again);return el}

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

/* ---------- Dictation ---------- */
const STOPD=new Set('that this with have from they there their what when were will would your just about been then than them very really much some like'.split(' '));
function dictBtn(part,card){
 const find=()=>[...card.querySelectorAll('.btns')].find(b=>b.textContent.includes('transcript'));
 const bar=find();if(!bar)return;
 const b=h('button',{class:'btn gold',type:'button'},'✍️ Dictation – nghe và điền từ');bar.append(b);
 let sec=null;b.onclick=()=>{if(sec){sec.hidden=!sec.hidden;return}sec=dictation(part,card);bar.after(sec);if(bar._t)bar._t.after(sec);sec.scrollIntoView({behavior:'smooth',block:'start'})};
}
function dictation(part,card){
 const sec=h('div',{class:'kdict'});
 sec.append(h('h3',{},'✍️ Dictation'),h('p',{class:'wc'},'Nghe lại audio và điền từ còn thiếu. Kéo từ trong khung thả vào chỗ trống, hoặc chạm vào chỗ trống rồi chạm vào từ (gõ trực tiếp cũng được).'));
 const au0=card.querySelector('audio');if(au0){const au=h('audio',{controls:true,preload:'metadata'});au.src=au0.src;sec.append(h('div',{class:'kdaud'},au))}
 const body=h('div',{class:'kdtext'});body.innerHTML=part.transcript;body.querySelectorAll('sup').forEach(s=>s.remove());
 // text nodes after the first speaker label (skips the introduction), outside <b>
 const firstB=body.querySelector('b');const nodes=[];
 const tw=document.createTreeWalker(body,NodeFilter.SHOW_TEXT);let started=!firstB;
 while(tw.nextNode()){const n=tw.currentNode;if(n.parentNode.closest('b')){started=true;continue}if(started)nodes.push(n)}
 const cand=[];
 nodes.forEach(n=>{const re=/[A-Za-z][A-Za-z'’]*/g;let m;while((m=re.exec(n.data))){const w=m[0];if(/^[a-z]{4,12}$/.test(w)&&!STOPD.has(w))cand.push({n,i:m.index,w})}});
 const N=Math.min(25,Math.max(Math.min(20,cand.length),Math.round(cand.length/4)));
 const pick=[];if(cand.length){const step=cand.length/N;for(let k=0;k<N;k++)pick.push(cand[Math.floor(k*step+step/2)]);}
 const byNode=new Map();pick.forEach(p=>{if(!byNode.has(p.n))byNode.set(p.n,[]);byNode.get(p.n).push(p)});
 const items=[],gaps=[];
 byNode.forEach((ps,n)=>{ps.sort((a,b)=>b.i-a.i);let node=n;
  ps.forEach(p=>{const after=node.splitText(p.i);after.data=after.data.slice(p.w.length);
   const inp=PK.mkGap(Math.max(5,p.w.length));inp.dataset.w=p.w;node.parentNode.insertBefore(inp,after);gaps.push(inp)})});
 const order=[...body.querySelectorAll('input')];
 order.forEach((inp,i)=>{inp.setAttribute('aria-label','Chỗ trống '+(i+1));items.push(PK.gapItem(inp,{a:[inp.dataset.w]},{hintOnRetry:true}))});
 // word bank
 const words=order.map(i=>i.dataset.w).sort(()=>Math.random()-.5);
 const bank=h('div',{class:'kbank'});let cur=null;
 const chips=words.map(w=>{const c=h('span',{class:'kchip',draggable:'true'},w);
  c.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',w)});
  c.onclick=()=>{const t=cur&&!cur.disabled?cur:order.find(x=>!x.value&&!x.disabled);if(!t)return;t.value=w;t.dispatchEvent(new Event('input',{bubbles:true}));sync();
   const nx=order.slice(order.indexOf(t)+1).find(x=>!x.value&&!x.disabled);cur=nx||null;mark()};
  bank.append(c);return c});
 const mark=()=>order.forEach(x=>x.classList.toggle('kcur',x===cur));
 const sync=()=>{const used={};order.forEach(x=>{const v=x.value.trim().toLowerCase();if(v)used[v]=(used[v]||0)+1});
  chips.forEach(c=>{const w=c.textContent.toLowerCase();c.classList.toggle('used',(used[w]||0)>0&&(used[w]--,true))})};
 order.forEach(inp=>{inp.addEventListener('focus',()=>{cur=inp;mark()});inp.addEventListener('input',sync);
  inp.addEventListener('dragover',e=>e.preventDefault());
  inp.addEventListener('drop',e=>{e.preventDefault();if(inp.disabled)return;inp.value=e.dataTransfer.getData('text/plain');inp.dispatchEvent(new Event('input',{bubbles:true}));sync()})});
 sec.append(bank,body);
 const fm=h('div',{style:'margin-top:12px'});sec.append(fm);
 PK.flow(fm,items,{unit:'chỗ trống',allowBlank:true,first:'Lần 1 (tự điền)',retry:'Lần 2 (gợi ý chữ cái đầu)',final:'Lần 3 (đáp án)',
  check:'✔ Kiểm tra',recheck:'✔ Kiểm tra lại',retryBtn:'🔤 Lần 2 – làm lại với gợi ý chữ cái đầu',finalBtn:'👀 Lần 3 – hiện đáp án',
  onStage:()=>{bank.hidden=false;sync()}});
 if(!items.length)sec.append(h('p',{class:'wc'},'Bài này không đủ từ để làm dictation.'));
 return sec}
})();
