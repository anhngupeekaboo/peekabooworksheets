/* Flyers C Day 6 helpers: vocabulary table, flashcards, word-bank gaps */
(function(){
const PK=window.PK,h=PK.h;
const pad=i=>String(i+1).padStart(2,'0');
/* chain several audio files */
let chainTok=0;
PK.chain=(srcs,gap=450)=>{const my=++chainTok;let k=0;
 const next=()=>{if(my!==chainTok||k>=srcs.length)return;const s=srcs[k++];PK.player.onended=()=>{PK.player.onended=null;if(my===chainTok)setTimeout(next,gap)};PK.play(s)};
 next()};
PK.stopChain=()=>{chainTok++;PK.player.onended=null;PK.player.pause()};
/* vocabulary table. V rows: [word,pos,def,vi,example,tag] */
PK.vocabTable=(tbody,V,dir,btn)=>{
 const aw=i=>dir+'w'+pad(i)+'.mp3',ad=i=>dir+'d'+pad(i)+'.mp3',ae=i=>dir+'e'+pad(i)+'.mp3';
 V.forEach((v,i)=>tbody.append(h('tr',{},
  h('td',{class:'n'},i+1),
  h('td',{class:'w'},h('button',{class:'say',type:'button','aria-label':'Listen to '+v[0],onclick:()=>{PK.stopChain();PK.play(aw(i))}},'🔊'),h('span',{style:'cursor:pointer',onclick:()=>{PK.stopChain();PK.play(aw(i))}},v[0])),
  h('td',{class:'pos'},v[1]),
  h('td',{},h('button',{class:'say',type:'button','aria-label':'Listen to the definition',onclick:()=>{PK.stopChain();PK.play(ad(i))}},'📖'),' '+v[2]),
  h('td',{class:'vi'},v[3]),
  h('td',{},h('button',{class:'say',type:'button','aria-label':'Listen to the example sentence',onclick:()=>{PK.stopChain();PK.play(ae(i))}},'💬'),' ',h('i',{},v[4]),' ',h('span',{class:'pill',style:'font-size:12px;padding:1px 8px'},v[5])))));
 if(!btn)return;
 const label=btn.textContent;let on=false,cur=0;const rows=[...tbody.children];
 const stop=()=>{on=false;btn.textContent=label;rows.forEach(r=>r.style.outline='');PK.stopChain()};
 btn.onclick=()=>{if(on){stop();return}on=true;cur=0;btn.textContent='⏸ Stop';
  const next=()=>{if(!on)return;rows.forEach(r=>r.style.outline='');if(cur>=V.length){stop();return}
   rows[cur].style.outline='3px solid var(--y)';rows[cur].scrollIntoView({block:'nearest',behavior:'smooth'});
   PK.player.onended=()=>{PK.player.onended=null;if(on){cur++;setTimeout(next,800)}};PK.play(aw(cur))};
  next()};
};
/* flashcards: front = word + part of speech (auto-plays word); back = definition + Vietnamese + example (auto-plays definition, then example) */
PK.flashcards=(V,dir)=>{
 const aw=i=>dir+'w'+pad(i)+'.mp3',ad=i=>dir+'d'+pad(i)+'.mp3',ae=i=>dir+'e'+pad(i)+'.mp3';
 let order=V.map((_,i)=>i),fi=0,flipped=false;
 const fc=document.getElementById('fcard'),fcnt=document.getElementById('fcnt'),fauto=document.getElementById('fauto');
 const dots=document.getElementById('fdots');const seen=new Set();
 const draw=()=>{const i=order[fi],v=V[i];fc.innerHTML='';fc.classList.toggle('back',flipped);seen.add(i);
  if(!flipped)fc.append(h('div',{class:'fw'},v[0]),h('div',{class:'fp'},'('+v[1]+')'),h('div',{class:'flip'},'👆 Tap to flip the card'));
  else fc.append(h('div',{class:'fw',style:'font-size:30px'},v[0],h('span',{class:'fp',style:'font-size:17px;margin-left:8px'},'('+v[1]+')')),h('div',{class:'fd'},'📖 '+v[2]),h('div',{class:'fv'},'🇻🇳 '+v[3]),h('div',{class:'fe'},'💬 “'+v[4]+'”'),h('div',{class:'flip'},'👆 Tap to flip back'));
  fcnt.textContent=(fi+1)+' / '+V.length;
  if(dots){dots.innerHTML='';order.forEach((k,j)=>dots.append(h('button',{type:'button',class:(j===fi?'cur':seen.has(k)?'seen':''),'aria-label':'Card '+(j+1),onclick:()=>{fi=j;flipped=false;draw();speak()}},j+1)))}};
 const speak=()=>{if(!fauto.checked){PK.stopChain();return}const i=order[fi];PK.chain(flipped?[ad(i),ae(i)]:[aw(i)])};
 const go=d=>{fi=(fi+d+V.length)%V.length;flipped=false;draw();speak()};
 fc.onclick=()=>{flipped=!flipped;draw();speak()};fc.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fc.click()}};
 document.getElementById('fprev').onclick=()=>go(-1);document.getElementById('fnext').onclick=()=>go(1);
 document.getElementById('fsay').onclick=()=>{const i=order[fi];PK.chain(flipped?[ad(i),ae(i)]:[aw(i)])};
 document.getElementById('fshuf').onclick=()=>{order=PK.shuffle(order);fi=0;flipped=false;seen.clear();draw();speak();PK.toast('🔀 Cards shuffled!')};
 document.addEventListener('keydown',e=>{if(e.target.closest('input,button,select,a'))return;const r=fc.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
 draw();
 return {start:()=>speak()};
};
/* word-bank gap as a <select>. g:{a:'word', ex:'html'} */
PK.selGap=(sel,g,fb)=>{
 const it={ok:false,locked:false,
  answered:()=>sel.value!=='',correct:()=>sel.value===g.a,focus:()=>sel.focus(),
  mark:ok=>{sel.classList.toggle('ok',ok);sel.classList.toggle('bad',!ok)},
  lock:b=>{it.locked=b;sel.disabled=b},
  retry:()=>{sel.classList.remove('bad');sel.value=''},
  reveal:()=>{if(!it.ok){sel.classList.remove('bad');sel.classList.add('shown');sel.dataset.was=sel.value;sel.value=g.a}if(fb)fb.hidden=false},
  reset:()=>{it.ok=false;sel.value='';sel.disabled=false;it.locked=false;sel.className='wsel';if(fb)fb.hidden=true}};
 return it;
};
})();
