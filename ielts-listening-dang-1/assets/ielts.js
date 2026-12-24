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
  const sel=h('select',{class:'wsel','aria-label':'Câu '+(k+1)},h('option',{value:''},'— chọn —'),...MO.map(o=>h('option',{value:o},o)));
  sel.style.maxWidth='240px';
  const fb=h('div',{class:'fb',hidden:true,html:'<span class="k">Đáp án: '+m[1]+'</span><br><b>'+m[0]+'</b> = <b>'+m[1]+'</b>'});
  box.append(h('div',{class:'q'},h('div',{class:'row mrow'},h('span',{class:'qn'},k+1),h('b',{class:'mw'},m[0]),h('span',{class:'eq'},'='),sel),fb));
  return PK.selGap(sel,{a:m[1]},fb);
 });
 PK.flow(fm,items);
};
/* Fill in the blank: F=[[sentence with ________, answer, ex]] */
IE.fill=(box,fm,F)=>{
 const items=F.map((f,k)=>{
  const [a,b]=f[0].split('________');
  const inp=gap(Math.max(7,f[1].length*0.7+2),'Câu '+(k+1));
  const fb=h('div',{class:'fb',hidden:true,html:'<span class="k">Đáp án: '+f[1]+'</span><br>'+f[2]});
  box.append(h('div',{class:'q'},h('div',{class:'row'},h('span',{class:'qn'},k+1),h('span',{},a),inp,h('span',{},b)),fb));
  return PK.gapItem(inp,{a:[f[1]],ex:1},{fb});
 });
 PK.flow(fm,items);
};
/* Track answers */
IE.track=(box,fm,t,k)=>{
 const items=[];
 const add=(inp,ans,alts)=>{const it=PK.gapItem(inp,{a:[ans]});it.correct=()=>cmatch(inp.value,[ans].concat(alts||[]));items.push(it)};
 if(t.sent){
  t.sent.forEach((s,i)=>{
   const inp=gap(s[2].length>4?7.5:4.5,'Câu '+(i+1));
   const row=h('div',{class:'row'},h('span',{class:'qn'},i+1),h('span',{},s[0]),inp);
   add(inp,s[2]);
   if(s[3]){const i2=gap(4.5,'Câu '+(i+1)+' extension');row.append(h('span',{},s[1]),i2);add(i2,s[3])}
   else if(s[1])row.append(h('span',{},s[1]));
   box.append(h('div',{class:'q tqs'},row));
  });
 }else{
  const grid=h('div',{class:'tgrid'+(t.w<6?' num':'')});
  t.a.forEach((a,i)=>{
   const inp=gap(t.w,'Câu '+(i+1));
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
  if(d[1])box.append(h('h3',{class:'grp'},(d[0]?'Đoạn '+d[0]+' · ':'')+d[1]));
  const qh='<button class="clip" type="button" data-src="'+(window.IEA||"audio/")+''+d[2]+'.mp3" aria-label="Nghe đoạn câu '+(k+1)+'">▶ Nghe</button> '+d[3];
  items=items.concat(PK.mcq(box,[{q:qh,opts:d[4],a:d[5],ex:d[6]}],k+1));
 });
 PK.flow(fm,items);
};
/* clip buttons (event delegation) */
let curBtn=null;
const stop=()=>{if(curBtn){curBtn.classList.remove('on');curBtn.textContent='▶ Nghe'}curBtn=null};
document.addEventListener('click',e=>{const b=e.target.closest('.clip');if(!b)return;
 if(curBtn===b){PK.player.pause();stop();return}
 stop();PK.play(b.dataset.src);curBtn=b;b.classList.add('on');b.textContent='⏸ Dừng';
 PK.player.onended=()=>stop()});
})();
