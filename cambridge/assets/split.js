/* split.js – long reading parts: the text and the questions sit in two boxes that scroll on their own,
   both on the screen together with Submit. One above the other on a phone (drag the bar between them to resize),
   side by side on a wide screen. Loaded last, after the add-on of the level.
     text + questions (KET R2, R3 · PET R2, R3 · Flyers R&W 5 · Movers R&W 5)
     text with A/B/C choices for each gap (KET R4 · PET R5 · Flyers R&W 4 · Movers R&W 4)
     text + box of words or sentences to drag (Starters R&W 4 · Movers R&W 3 · Flyers R&W 3 · PET R4)
     text with gaps to type in (KET R5 · PET R6 · Flyers R&W 6): one box; the explanations open in the second box
     words or picture + questions (Movers R&W 1, 6 · Flyers R&W 1) */
(()=>{
const h=PK.h,R0=EX.renderPart;
EX.renderPart=async(V,part,mount,mode)=>{
 const r=await R0(V,part,mount,mode);
 const lv=(location.pathname.match(/cambridge\/([a-z]+)\//)||[])[1],pc=/^#\/t\/rw(\d)\//.exec(location.hash);
 const no=pc?pc[1]:(/Part (\d)/.exec(part.name||'')||[])[1];
 if((part.paperName||'').indexOf('Listening')<0){if(lv==='movers'&&(no==='1'||no==='6'))r.card.dataset.sp='pages';if(lv==='flyers'&&no==='1')r.card.dataset.sp='bank'}
 try{const p=story(r)||cloze(part,r)||bank(part,r)||typed(part,r)||picture(r);if(p)split(r.card,p[0],p[1],p[2],p[3],p[4])}catch(e){console.error('split',e)}
 return r};

function story(r){
 const st=r.card.querySelector('.story'),sheet=r.card.querySelector('.sheet');
 if(!st||!sheet||r.card.querySelector('.rub audio')||!sheet.querySelector('.qa'))return null;
 if(st.textContent.length<700)return null;
 // PET Part 2: each person's description goes above their own question; the texts stay in the reading box
 const ps=[...st.querySelectorAll('.people > p')],qs=[...sheet.querySelectorAll('.qa:not(.ex0)')];
 if(ps.length&&ps.length===qs.length){qs.forEach((q,i)=>q.prepend(h('div',{class:'sper'},ps[i])));st.querySelector('.people').remove()}
 const two=r.card.querySelector('.k2col');const at=two||st;
 return [st,sheet,at]}

function cloze(part,r){
 if(part.type!=='cloze'||part.bank||part.open)return null;
 const cz=r.card.querySelector('.cloze'),body=cz&&cz.querySelector('.czt');if(!body)return null;
 const own=r.card.querySelector('.fl4tab,.mvopts');const sheet=r.card.querySelector('.sheet');
 const fbs=r.card.querySelector('.czfb');const qp=h('div',{class:'sqs'});
 if(own)qp.append(own);
 else r.items.filter(it=>it.choices).forEach(it=>{
  const bs=it.choices.map((w,i)=>{const b=h('button',{type:'button',class:'sqb'},h('i',{},'ABCDEFGHIJ'[i]),w);b.onclick=()=>it.pick(w);return b});
  const fbox=[...fbs.children].find(f=>f.textContent.trim().startsWith(it.q.no+'.'));
  const box=h('div',{class:'sq'},h('b',{class:'qn'},String(it.q.no)),h('div',{class:'sqo'},...bs));if(fbox)box.append(fbox);qp.append(box);
  const paint=w=>bs.forEach((b,i)=>b.classList.toggle('on',it.choices[i]===w));
  it.onsel=paint;
  it.el.onclick=()=>{if(it.locked)return;box.scrollIntoView({block:'nearest',behavior:'smooth'});box.classList.add('hit');setTimeout(()=>box.classList.remove('hit'),900)};
  const w=(k,f)=>{const o=it[k];it[k]=(...a)=>{o(...a);f(...a)}};
  w('mark',ok=>bs.forEach(b=>{b.classList.toggle('ok',ok&&b.classList.contains('on'));b.classList.toggle('bad',!ok&&b.classList.contains('on'))}));
  w('lock',v=>bs.forEach(b=>b.disabled=v));
  w('retry',()=>bs.forEach(b=>b.classList.remove('ok','bad')));
  w('reveal',()=>bs.forEach((b,i)=>b.classList.toggle('key',it.choices[i]===it.q.answer)));
  w('reset',()=>bs.forEach(b=>{b.classList.remove('ok','bad','key');b.disabled=false}))});
 const tq=r.card.querySelector('.apanel > .qa');if(tq)qp.append(tq);
 if(fbs)qp.append(fbs);
 cz.classList.add('story');
 const box=h('div');box.append(cz);
 sheet.before(box);sheet.replaceChildren(qp);sheet.style.gridTemplateColumns='1fr';
 return [box,sheet,box]}

/* put el in front of .sheet as the reading box */
function lift(sheet,el){const box=h('div');sheet.before(box);box.append(el);sheet.style.gridTemplateColumns='1fr';return box}
function bank(part,r){
 const c=r.card,bk=c.querySelector('.czbank'),cz=c.querySelector('.cloze'),sheet=c.querySelector('.sheet');
 if(part.type!=='cloze'||!bk||!cz||!sheet)return null;
 bk.classList.remove('flstick');cz.classList.add('story');const box=lift(sheet,cz);
 const ap=sheet.querySelector('.apanel');sheet.prepend(bk);if(ap&&!ap.children.length)ap.remove();
 return [box,sheet,box,bk.classList.contains('fllong')?.5:.64]}
function typed(part,r){
 const c=r.card,cz=c.querySelector('.cloze'),fb=c.querySelector('.czfb'),sheet=c.querySelector('.sheet');
 if(part.type!=='cloze'||!part.open||!cz||!fb||!sheet)return null;
 cz.classList.add('story');const box=lift(sheet,cz);return [box,sheet,box,.58,'sp-one']}
function picture(r){
 const c=r.card,sheet=c.querySelector('.sheet');if(!sheet||c.querySelector('.rub audio'))return null;
 const code=r.card.dataset.sp;if(!code)return null;
 const top=c.querySelector(code==='bank'?'.bank':'.sheet > .pages');if(!top||sheet.querySelectorAll('.qa').length<4)return null;
 top.classList.remove('flstick');const box=lift(sheet,top);return [box,sheet,box,code==='bank'?.36:.46]}

function split(card,text,qs,at,s,cls){
 const a=h('div',{class:'spa',tabindex:'0','aria-label':'Text'}),b=h('div',{class:'spb',tabindex:'0','aria-label':'Questions'});
 const grip=h('div',{class:'spg',role:'separator','aria-label':'Drag to resize'},h('i'));
 const box=h('div',{class:'sp'+(cls?' '+cls:'')},a,grip,b);if(s)box.style.setProperty('--s',s);at.before(box);a.append(text);b.append(qs);if(at!==text&&at.isConnected)at.remove();
 card.classList.add('has-sp');document.body.classList.add('sp-page');
 /* drag the bar */
 let on=false;grip.addEventListener('pointerdown',e=>{on=true;grip.setPointerCapture(e.pointerId);e.preventDefault()});
 grip.addEventListener('pointermove',e=>{if(!on)return;const R=box.getBoundingClientRect();const wide=getComputedStyle(box).flexDirection==='row';
  const f=wide?(e.clientX-R.left)/R.width:(e.clientY-R.top)/R.height;box.style.setProperty('--s',Math.max(.2,Math.min(.8,f)))});
 ['pointerup','pointercancel'].forEach(n=>grip.addEventListener(n,()=>on=false));
 /* leave room for the bar on top and for Submit below */
 const fit=()=>{const s=card.querySelector(card.classList.contains('tq')?'.tqbar':'.sbar'),z=document.querySelector('.zbar');
  const t=document.querySelector('.timer');
  box.style.setProperty('--off',((z?z.offsetHeight:0)+(t?t.offsetHeight:0)+(s?s.offsetHeight+(s.classList.contains('tqbar')?22:14):0)+16)+'px')};
 const ro=new ResizeObserver(fit);ro.observe(card);fit();
 /* first touch inside a box: bring both boxes fully onto the screen */
 const dock=()=>{if(card.classList.contains('tq'))return;const z=document.querySelector('.zbar'),t=document.querySelector('.timer');const y=box.getBoundingClientRect().top-(z?z.offsetHeight:0)-(t?t.offsetHeight:0)-6;if(Math.abs(y)>8)window.scrollBy({top:y,behavior:'smooth'})};
 let t=0;[a,b].forEach(x=>x.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>{if(!box.dataset.d){box.dataset.d=1;dock()}},160)},{passive:true}));
 /* after the answers are shown: tap a question number to see its sentence in the text */
 b.addEventListener('click',e=>{const n=e.target.closest('.qn');const m=n&&card.querySelector('.fb:not([hidden])')&&a.querySelector('mark[data-q="'+n.textContent.trim()+'"]');
  if(m)a.scrollTo({top:m.getBoundingClientRect().top-a.getBoundingClientRect().top+a.scrollTop-40,behavior:'smooth'})})}

addEventListener('hashchange',()=>document.body.classList.remove('sp-page'),true);
})();
