/* PET C Day 16 helpers: vocabulary table, flashcards, phrase matching */
(function(){
const PK=window.PK,h=PK.h;
const pad=i=>String(i+1).padStart(2,'0');
/* vocabulary table + play-all.  V rows: [word,pos,def,vi,example,tag] */
PK.vocabTable=(tbody,V,dir,btn)=>{
 const au=i=>dir+'w'+pad(i)+'.mp3',ae=i=>dir+'e'+pad(i)+'.mp3';
 V.forEach((v,i)=>tbody.append(h('tr',{},
  h('td',{class:'n'},i+1),
  h('td',{class:'w'},h('button',{class:'say',type:'button','aria-label':'Nghe '+v[0],onclick:()=>PK.play(au(i))},'🔊'),h('span',{style:'cursor:pointer',onclick:()=>PK.play(au(i))},v[0])),
  h('td',{class:'pos'},v[1]),h('td',{},v[2]),h('td',{class:'vi'},v[3]),
  h('td',{},h('button',{class:'say',type:'button','aria-label':'Nghe câu ví dụ',onclick:()=>PK.play(ae(i))},'💬'),h('i',{},v[4]),' ',h('span',{class:'pill',style:'font-size:12px;padding:1px 8px'},v[5])))));
 if(!btn)return;
 const label=btn.textContent;let chain=null;
 btn.onclick=()=>{if(chain!==null){chain=null;PK.player.pause();btn.textContent=label;return}
  chain=0;btn.textContent='⏸ Dừng';const rows=[...tbody.children];
  const next=()=>{if(chain===null)return;rows.forEach(r=>r.style.outline='');
   if(chain>=V.length){chain=null;btn.textContent=label;return}
   rows[chain].style.outline='3px solid var(--y)';rows[chain].scrollIntoView({block:'nearest',behavior:'smooth'});
   PK.player.onended=()=>{PK.player.onended=null;if(chain!==null){chain++;setTimeout(next,700)}};PK.play(au(chain))};
  next()};
};
/* flashcards */
PK.flashcards=(V,dir)=>{
 const au=i=>dir+'w'+pad(i)+'.mp3';
 let order=V.map((_,i)=>i),fi=0,flipped=false;
 const fc=document.getElementById('fcard'),fcnt=document.getElementById('fcnt'),fauto=document.getElementById('fauto');
 const draw=speak=>{const i=order[fi],v=V[i];fc.innerHTML='';
  if(!flipped)fc.append(h('div',{class:'fw'},v[0]),h('div',{class:'fp'},v[1]),h('div',{class:'flip'},'Bấm để lật 🔄'));
  else fc.append(h('div',{class:'fw',style:'font-size:28px'},v[0]),h('div',{class:'fd'},v[2]),h('div',{class:'fv'},v[3]),h('div',{class:'fe'},'“'+v[4]+'”'),h('div',{class:'flip'},'Bấm để lật lại 🔄'));
  fcnt.textContent=(fi+1)+' / '+V.length;if(speak&&fauto.checked)PK.play(au(i))};
 const go=d=>{fi=(fi+d+V.length)%V.length;flipped=false;draw(true)};
 fc.onclick=()=>{flipped=!flipped;draw(false)};fc.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();fc.click()}};
 document.getElementById('fprev').onclick=()=>go(-1);document.getElementById('fnext').onclick=()=>go(1);
 document.getElementById('fsay').onclick=()=>PK.play(au(order[fi]));
 document.getElementById('fshuf').onclick=()=>{order=PK.shuffle(order);fi=0;flipped=false;draw(true)};
 document.addEventListener('keydown',e=>{if(e.target.closest('input,button,select'))return;const r=fc.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
 draw(false);
};
/* matching in rounds. P rows: [left, right, note] */
PK.matchRounds=(tabs,rounds,P,size,opt={})=>{
 const R=[];for(let s=0;s<P.length;s+=size)R.push(P.slice(s,s+size).map((_,k)=>s+k));
 const L='ABCDEFGH';
 const panes=R.map((ids,r)=>{
  const pane=h('div',{hidden:r>0});
  const rights=PK.shuffle(ids,r*97+31);
  const lefts=ids.map(i=>h('button',{class:'mi word',type:'button'},h('span',{class:'lt'},'?'),h('span',{},P[i][0]),h('span',{class:'pb',style:'display:none'})));
  const rb=rights.map((i,k)=>h('button',{class:'mi',type:'button'},h('span',{class:'lt'},L[k]),h('span',{},P[i][1],h('span',{class:'cor',hidden:true},' → '+P[i][0]+(P[i][2]?' · '+P[i][2]:'')))));
  pane.append(h('div',{class:'mt'},h('div',{class:'mcol'},h('div',{class:'mh'},opt.lh||''),lefts),h('div',{class:'mcol'},h('div',{class:'mh'},opt.rh||''),rb)));
  let sel=null;const pick=ids.map(()=>-1);
  lefts.forEach((w,k)=>w.onclick=()=>{if(w.disabled)return;lefts.forEach(x=>x.classList.remove('sel'));sel=k;w.classList.add('sel')});
  rb.forEach((d,j)=>d.onclick=()=>{if(sel===null||d.disabled)return;const prev=pick.indexOf(j);if(prev>=0){pick[prev]=-1;lefts[prev].querySelector('.lt').textContent='?'}
   pick[sel]=j;lefts[sel].querySelector('.lt').textContent=L[j];lefts[sel].classList.remove('sel');sel=null});
  const items=ids.map((id,k)=>({el:lefts[k],answered:()=>pick[k]>=0,correct:()=>rights[pick[k]]===id,
   lock:b=>{lefts[k].disabled=b;rb.forEach(d=>d.disabled=b)},
   reveal:ok=>{lefts[k].classList.add(ok?'ok':'bad');const pb=lefts[k].querySelector('.pb');pb.style.display='grid';pb.style.background=ok?'var(--ok)':'var(--bad)';pb.textContent=ok?'✓':'✗';rb.forEach(d=>d.querySelector('.cor').hidden=false)},
   reset:()=>{pick[k]=-1;lefts[k].className='mi word';lefts[k].querySelector('.lt').textContent='?';lefts[k].querySelector('.pb').style.display='none';rb.forEach(d=>d.querySelector('.cor').hidden=true)}}));
  PK.quiz(pane,items,{submit:'✔ Submit vòng '+(r+1)});
  rounds.append(pane);return pane});
 const tb=R.map((_,r)=>h('button',{class:'tab',type:'button',role:'tab','aria-selected':String(r===0),onclick:()=>{panes.forEach((p,i)=>p.hidden=i!==r);tb.forEach((t,i)=>t.setAttribute('aria-selected',String(i===r)))}},'Vòng '+(r+1)));
 tb.forEach(t=>tabs.append(t));
};
/* one audio at a time */
document.addEventListener('play',e=>{document.querySelectorAll('audio').forEach(a=>{if(a!==e.target)a.pause()})},true);
})();

/* ===== Day 18: Listening Part 3 gap form ===== */
(function(){
const PK=window.PK,h=PK.h;
const nm=s=>String(s).toLowerCase().replace(/[’‘`]/g,"'").replace(/£/g,'').replace(/\s+/g,' ').trim().replace(/[.\s]+$/,'');
PK.gapForm=(box,form,GA,GX,after)=>{
 const items=[];
 const card=h('div',{class:'gform'});
 form.forEach(([k,txt])=>{
  if(k==='T'){card.append(h('div',{class:'gft'},txt));return}
  const row=h('div',{class:k==='h'?'gfh':(k==='s'?'gfs':'gfl')});
  txt.split(/(\{\d+\})/).forEach(part=>{
   const m=part.match(/^\{(\d+)\}$/);
   if(!m){row.append(part);return}
   const n=+m[1];
   const inp=h('input',{type:'text',class:'gfi',autocomplete:'off',spellcheck:'false','aria-label':'Question '+n});
   const ans=h('span',{class:'gfa',hidden:true});
   row.append(h('span',{class:'gfn'},'('+n+')'),inp,ans);
   const ok=()=>GA[n].some(a=>nm(a)===nm(inp.value));
   items.push({el:inp,answered:()=>inp.value.trim()!=='',correct:ok,
    lock:b=>inp.disabled=b,
    reveal:o=>{inp.classList.add(o?'ok':'bad');ans.hidden=false;ans.innerHTML=(o?'✓ ':'✗ → <b>'+GA[n][0]+'</b> ')},
    reset:()=>{inp.value='';inp.disabled=false;inp.classList.remove('ok','bad');ans.hidden=true;if(after)after.hidden=true}});
  });
  card.append(row);
 });
 box.append(card);
 return items;
};
})();
