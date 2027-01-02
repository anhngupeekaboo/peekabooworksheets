/* IELTS Listening Dạng 1 helpers: matching, fill-in, track answers, MCQ with audio clips */
(function(){
const PK=window.PK,h=PK.h;const IE=window.IE={};
/* compact compare: ignore case, spaces, hyphens, dots, commas */
const C=s=>PK.norm(s).replace(/[^a-z0-9']/g,'');
const cmatch=(v,as)=>{const x=C(v);return x!==''&&as.some(a=>C(a)===x)};
const gap=(w,label)=>{const i=PK.mkGap(w);i.setAttribute('aria-label',label);return i};

/* Matching: M=[[word,answer]], MO=sorted options */
IE.matching=(box,fm,M,MO)=>{
 const items=M.map((m,k)=>{
  const sel=h('select',{class:'wsel','aria-label':'Question '+(k+1)},h('option',{value:''},'— choose —'),...MO.map(o=>h('option',{value:o},o)));
  sel.style.maxWidth=m[2]?'100%':'240px';
  const fb=h('div',{class:'fb',hidden:true,html:'<span class="k">Answer: '+m[1]+'</span><br><b>'+m[0]+'</b> = <b>'+(m[2]||m[1])+'</b>'});
  box.append(h('div',{class:'q'},h('div',{class:'row mrow'},h('span',{class:'qn'},k+1),h('b',{class:'mw'},m[0]),h('span',{class:'eq'},'='),sel),fb));
  return PK.selGap(sel,{a:m[1]},fb);
 });
 PK.flow(fm,items);
};
/* Fill in the blank: F=[[sentence with ________, answer, ex]] */
IE.fill=(box,fm,F)=>{
 const items=F.map((f,k)=>{
  const [a,b]=f[0].split('________');
  const inp=gap(Math.max(7,f[1].length*0.7+2),'Question '+(k+1));
  const fb=h('div',{class:'fb',hidden:true,html:'<span class="k">Answer: '+f[1]+'</span><br>'+f[2]});
  box.append(h('div',{class:'q'},h('div',{class:'row'},h('span',{class:'qn'},k+1),h('span',{},a),inp,h('span',{},b)),fb));
  return PK.gapItem(inp,{a:[f[1]].concat(f[3]||[]),ex:1},{fb});
 });
 PK.flow(fm,items);
};
/* Track answers */
IE.track=(box,fm,t,k)=>{
 const items=[];
 const add=(inp,ans,alts)=>{const it=PK.gapItem(inp,{a:[ans]});it.correct=()=>cmatch(inp.value,[ans].concat(alts||[]));items.push(it)};
 if(t.sent){
  t.sent.forEach((s,i)=>{
   const inp=gap(s[2].length>4?7.5:4.5,'Question '+(i+1));
   const row=h('div',{class:'row'},h('span',{class:'qn'},i+1),h('span',{},s[0]),inp);
   add(inp,s[2]);
   if(s[3]){const i2=gap(4.5,'Question '+(i+1)+' extension');row.append(h('span',{},s[1]),i2);add(i2,s[3])}
   else if(s[1])row.append(h('span',{},s[1]));
   box.append(h('div',{class:'q tqs'},row));
  });
 }else{
  const grid=h('div',{class:'tgrid'+(t.w<6?' num':'')});
  t.a.forEach((a,i)=>{
   const inp=gap(t.w,'Question '+(i+1));
   const cell=h('div',{class:'tcell'},h('span',{class:'qn'},i+1));
   if(t.lab)cell.append(h('span',{class:'lab'},t.lab[i]+':'));
   cell.append(inp);grid.append(cell);
   const alts=[];const m=a.match(/^(.+) (Street|Road|Avenue|Drive|Lane)$/);if(m){alts.push(m[1]);const ab={Street:'St',Road:'Rd',Avenue:'Ave',Drive:'Dr',Lane:'Ln'}[m[2]];alts.push(m[1]+' '+ab)}
   add(inp,a,alts);
  });
  box.append(grid);
 }
 PK.flow(fm,items,{onStage:s=>{}});
};
/* MCQ with a short clip per question: Q=[[groupId,groupTitle,clip,q,opts,a,ex]] */
IE.clipMCQ=(box,fm,Q)=>{
 let items=[];
 Q.forEach((d,k)=>{
  if(d[1])box.append(h('h3',{class:'grp'},(d[0]?'Part '+d[0]+' · ':'')+d[1]));
  const qh='<button class="clip" type="button" data-src="audio/'+d[2]+'.mp3" aria-label="Play the part for question '+(k+1)+'">▶ Listen</button> '+d[3];
  items=items.concat(PK.mcq(box,[{q:qh,opts:d[4],a:d[5],ex:d[6]}],k+1));
 });
 PK.flow(fm,items);
};
/* clip buttons (event delegation) */
let curBtn=null;
const stop=()=>{if(curBtn){curBtn.classList.remove('on');curBtn.textContent='▶ Listen'}curBtn=null};
document.addEventListener('click',e=>{const b=e.target.closest('.clip');if(!b)return;
 if(curBtn===b){PK.player.pause();stop();return}
 stop();PK.play(b.dataset.src);curBtn=b;b.classList.add('on');b.textContent='⏸ Stop';
 PK.player.onended=()=>stop()});
})();
/* ===== Dạng 2 additions: vocab + word family table, form completion ===== */
(function(){
const PK=window.PK,h=PK.h,IE=window.IE;
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const pad=i=>String(i+1).padStart(2,'0');
let tok=0;
const chain=(srcs,gap=350,onStep)=>{const my=++tok;let k=0;const next=()=>{if(my!==tok||k>=srcs.length){onStep&&onStep(-1);return}const s=srcs[k];onStep&&onStep(k);k++;PK.player.onended=()=>{PK.player.onended=null;if(my===tok)setTimeout(next,gap)};PK.play(s)};next()};
const stop=()=>{tok++;PK.player.onended=null;PK.player.pause()};
const COLS=[['n','Noun','noun'],['v','Verb','verb'],['a','Adjective','adjective'],['r','Adverb','adverb']];
const POS={n:'n',v:'v',adj:'a',adv:'r'};
/* V rows: [word,pos,level,def,vi,example,syn,{n:[w,vi],v:..,a:..,r:..}] */
const TAG={n:'(n)',v:'(v)',a:'(adj)',r:'(adv)'};
IE.familyTable=(tbody,V,dir,btn)=>{
 const aw=i=>dir+'w'+pad(i)+'.mp3',ad=i=>dir+'d'+pad(i)+'.mp3',ae=i=>dir+'e'+pad(i)+'.mp3',af=w=>dir+'f-'+slug(w)+'.mp3';
 const say=(src)=>{stop();PK.play(src)};
 const rowSrc=i=>{const f=V[i][7];return COLS.filter(c=>f[c[0]]).map(c=>af(f[c[0]][0]))};
 const rows=V.map((v,i)=>{
  const f=v[7];const main=POS[v[1]]||'n';
  const tr=h('tr',{},
   h('td',{class:'n'},i+1),
   h('td',{class:'w'},h('button',{class:'say',type:'button','aria-label':'Listen: '+v[0],onclick:()=>say(aw(i))},'🔊'),h('b',{style:'cursor:pointer',onclick:()=>say(aw(i))},v[0]),h('div',{class:'pl2'},h('span',{class:'pos'},'('+v[1]+')'),' ',h('span',{class:'pill lv'},v[2]))),
   h('td',{},h('button',{class:'say',type:'button','aria-label':'Listen to the definition',onclick:()=>say(ad(i))},'📖'),' '+v[3]),
   h('td',{},h('button',{class:'say',type:'button','aria-label':'Listen to the example',onclick:()=>say(ae(i))},'💬'),' ',h('i',{},v[5]),h('div',{class:'syn'},'= '+v[6])),
   ...COLS.map(c=>{const x=f[c[0]];if(!x)return h('td',{class:'wf wf-'+c[0]+' empty'},'–');
     return h('td',{class:'wf wf-'+c[0]+(c[0]===main?' main':'')},h('button',{class:'say sm',type:'button','aria-label':'Listen: '+x[0],onclick:()=>say(af(x[0]))},'🔊'),h('b',{},x[0]),' ',h('span',{class:'wtag'},TAG[c[0]]))}),
   h('td',{class:'rowplay'},h('button',{class:'btn ghost sm',type:'button','aria-label':'Play the row',onclick:()=>{stop();chain([aw(i),ad(i)].concat(rowSrc(i)))}},'▶ Row')));
  tbody.append(tr);return tr});
 if(!btn)return;
 const label=btn.textContent;let on=false;
 const end=()=>{on=false;btn.textContent=label;rows.forEach(r=>r.classList.remove('playing'));stop()};
 btn.onclick=()=>{if(on){end();return}on=true;btn.textContent='⏸ Stop';let i=0;
  const next=()=>{if(!on)return;rows.forEach(r=>r.classList.remove('playing'));if(i>=V.length){end();return}
   const r=rows[i];r.classList.add('playing');r.scrollIntoView({block:'nearest',behavior:'smooth'});
   const my=i;chain([aw(my),ad(my)].concat(rowSrc(my)),350,k=>{if(k===-1&&on){i++;setTimeout(next,700)}})};
  next()};
};
/* form completion: rows [{lab, pre?, post?, a:[...], ex} | {lab, text}] */
IE.form=(box,fm,rows,opt={})=>{
 const C=s=>PK.norm(s).replace(/[^a-z0-9']/g,'');
 let q=0;const items=[];
 rows.forEach(r=>{
  if(!r.a){box.append(h('div',{class:'frow ex'},h('span',{class:'flab'},r.lab),h('span',{class:'fval',html:r.text})));return}
  q++;const inp=PK.mkGap(r.w||9);inp.setAttribute('aria-label','Question '+q);
  const fb=h('div',{class:'fb',hidden:true,html:'<span class="k">Answer: '+r.a[0]+'</span><br>'+(r.ex||'')});
  box.append(h('div',{class:'q frow'},h('div',{class:'row'},h('span',{class:'flab'},r.lab),r.pre?h('span',{},r.pre):'',h('span',{class:'qn'},q),inp,r.post?h('span',{},r.post):''),fb));
  const it=PK.gapItem(inp,{a:r.a,ex:1},{fb});it.correct=()=>{const x=C(inp.value);return x!==''&&r.a.some(a=>C(a)===x)};items.push(it);
 });
 PK.flow(fm,items,opt);
};
})();
/* ===== Dạng 3 additions: book multiple-choice task (one full-track audio) ===== */
(function(){
const PK=window.PK,IE=window.IE;
IE.bookMCQ=(box,fm,T)=>{let items=[];
 T.qs.forEach((d,k)=>{items=items.concat(PK.mcq(box,[{q:d[0],opts:d[1],a:d[2],ex:d[3]}],T.start+k))});
 PK.flow(fm,items)};
})();
/* ===== Choose TWO letters (one block, scored as 2 items: each correct letter = 1 point) ===== */
(function(){
const PK=window.PK,h=PK.h,IE=window.IE;
IE.pickTwo=(box,d,label)=>{
 const mark=h('span',{class:'mark'});const fb=h('div',{class:'fb',hidden:true});
 const btns=d.opts.map((o,j)=>h('button',{class:'opt',type:'button','aria-pressed':'false'},h('b',{},'ABCDE'[j]),h('span',{},o)));
 const q=h('div',{class:'q'},h('div',{class:'qt'},h('span',{class:'qn',style:'min-width:auto;padding:0 8px'},label),h('div',{html:d.q+' <b style="color:#c0392b">(choose 2 answers)</b>'}),mark),h('div',{class:'opts'},btns),fb);
 box.append(q);
 let sel=[];const keep=new Set();
 const paint=()=>btns.forEach((x,i)=>x.setAttribute('aria-pressed',String(sel.includes(i))));
 btns.forEach((b,j)=>b.addEventListener('click',()=>{if(items[0].locked&&items[1].locked)return;if(keep.has(j))return;
  if(sel.includes(j))sel=sel.filter(x=>x!==j);else{sel.push(j);while(sel.length>2){const k=sel.findIndex(x=>!keep.has(x));sel.splice(k,1)}}paint()}));
 const st=[null,null];
 const upd=()=>{if(st[0]===null||st[1]===null)return;const n=(st[0]?1:0)+(st[1]?1:0);q.classList.toggle('ok',n===2);q.classList.toggle('bad',n<2);mark.className='mark '+(n===2?'ok':'bad');mark.textContent=n===2?'✓ Correct 2/2':'✗ Correct '+n+'/2'};
 const items=[0,1].map(k=>{const it={ok:false,locked:false,
  answered:()=>sel.length===2,correct:()=>sel.includes(d.a[k]),focus:()=>btns[0].focus(),
  mark:(ok)=>{st[k]=ok;upd()},
  lock:(b)=>{it.locked=b;if(b&&it.ok)keep.add(d.a[k]);const all=items.every(x=>x.locked);btns.forEach(x=>x.disabled=all);q.classList.toggle('lock',all&&items.every(x=>x.ok))},
  retry:()=>{sel=sel.filter(x=>keep.has(x));st[k]=null;q.classList.remove('bad');mark.textContent='';paint()},
  reveal:()=>{q.classList.add('final');btns.forEach((x,j)=>{x.classList.toggle('right',d.a.includes(j));x.classList.toggle('wrong',sel.includes(j)&&!d.a.includes(j))});fb.hidden=false;fb.innerHTML='<span class="k">Answer: '+d.a.map(i=>'ABCDE'[i]+'. '+d.opts[i]).join(' &nbsp;·&nbsp; ')+' (in any order)</span><br>'+d.ex},
  reset:()=>{sel=[];keep.clear();st[0]=st[1]=null;it.ok=false;it.locked=false;q.className='q';mark.textContent='';fb.hidden=true;btns.forEach(x=>{x.disabled=false;x.classList.remove('right','wrong')});paint()}};return it});
 return items;
};
IE.bookMCQ=(box,fm,T)=>{let items=[];let n=T.start;
 T.qs.forEach(d=>{
  if(d.h)box.append(h('h3',{class:'grp',html:d.h}));
  if(d.two){items=items.concat(IE.pickTwo(box,{q:d.q,opts:d.opts,a:d.a,ex:d.ex},n+'–'+(n+1)));n+=2}
  else if(Array.isArray(d)){items=items.concat(PK.mcq(box,[{q:d[0],opts:d[1],a:d[2],ex:d[3]}],n));n+=1}
 });
 PK.flow(fm,items)};
})();
/* ===== Dạng 4: full Part = MCQ + matching (letter box) + note completion ===== */
(function(){
const PK=window.PK,h=PK.h,IE=window.IE;
const C=s=>PK.norm(s).replace(/[^a-z0-9']/g,'');
IE.bookPart=(box,fm,T)=>{let items=[];let n=T.start;
 T.qs.forEach(d=>{
  if(d.h){box.append(h('h3',{class:'grp',html:d.h}));return}
  if(d.note){box.append(h('div',{class:'bnote',html:d.note}));return}
  if(d.box){ /* matching block */
   const L=d.box.map((_,j)=>'ABCDEFGHIJKLMN'[j]);
   if(d.map)box.append(h('div',{class:'lbox lmap'},h('div',{class:'lbt',html:d.title||'Map'}),h('img',{src:d.map,alt:d.title||'Map',class:'mapimg'})));
   else box.append(h('div',{class:'lbox'},h('div',{class:'lbt',html:d.title||'Options'}),...d.box.map((t,j)=>h('div',{class:'lbi'},h('b',{},L[j]),h('span',{html:t})))));
   d.items.forEach(it=>{
    const sel=h('select',{class:'wsel','aria-label':'Question '+n},h('option',{value:''},'—'),...L.map(x=>h('option',{value:x},x)));
    const fb=h('div',{class:'fb',hidden:true,html:'<span class="k">Answer: '+L[it[1]]+(d.box[it[1]]?' – '+d.box[it[1]]:'')+'</span><br>'+it[2]});
    box.append(h('div',{class:'q'},h('div',{class:'row mrow'},h('span',{class:'qn'},n),h('span',{class:'mi',html:it[0]}),sel),fb));
    items.push(PK.selGap(sel,{a:L[it[1]]},fb));n++});
   return}
  if(d.gap){ /* note completion: d.gap = 'text ___ text', d.a = [answers], d.ex */
   const [a,b]=d.gap.split('___');
   const inp=PK.mkGap(Math.max(7,d.a[0].length*0.7+2));inp.setAttribute('aria-label','Question '+n);
   const fb=h('div',{class:'fb',hidden:true,html:'<span class="k">Answer: '+d.a.join(' / ')+'</span><br>'+d.ex});
   box.append(h('div',{class:'q'},h('div',{class:'row'},h('span',{class:'qn'},n),h('span',{html:a}),inp,h('span',{html:b||''})),fb));
   const it=PK.gapItem(inp,{a:d.a,ex:1},{fb});it.correct=()=>{const x=C(inp.value);return x!==''&&d.a.some(y=>C(y)===x)};items.push(it);n++;return}
  if(d.two){items=items.concat(IE.pickTwo(box,{q:d.q,opts:d.opts,a:d.a,ex:d.ex},n+'–'+(n+1)));n+=2;return}
  if(Array.isArray(d)){items=items.concat(PK.mcq(box,[{q:d[0],opts:d[1],a:d[2],ex:d[3]}],n));n+=1}
 });
 PK.flow(fm,items)};
})();
