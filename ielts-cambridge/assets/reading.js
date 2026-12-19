/* Peekaboo IELTS Reading helpers: vocabulary table + reading question blocks */
(function(){
const PK=window.PK,h=PK.h;const IR=window.IR={};
const C=s=>PK.norm(s).replace(/[^a-z0-9.']/g,'').replace(/\.$/,'');
const pad=i=>String(i+1).padStart(2,'0');
let tok=0;
const stop=()=>{tok++;PK.player.onended=null;PK.player.pause()};
const chain=(srcs,gap=350)=>{const my=++tok;let k=0;const next=()=>{if(my!==tok||k>=srcs.length)return;const s=srcs[k++];PK.player.onended=()=>{PK.player.onended=null;if(my===tok)setTimeout(next,gap)};PK.play(s)};next()};
const say=src=>{stop();PK.play(src)};
/* V rows: {w,ipa,pos,vi,def,syn,fam:[html],ex:html} */
IR.vocab=(tbody,V,dir,btn)=>{
 const aw=i=>dir+'w'+pad(i)+'.mp3',ad=i=>dir+'d'+pad(i)+'.mp3',ae=i=>dir+'e'+pad(i)+'.mp3';
 const rows=V.map((v,i)=>{
  const tr=h('tr',{},
   h('td',{class:'n'},i+1),
   h('td',{class:'w'},h('button',{class:'say',type:'button','aria-label':'Nghe '+v.w,onclick:()=>say(aw(i))},'🔊'),h('b',{style:'cursor:pointer',onclick:()=>say(aw(i))},v.w),h('div',{class:'pl2'},h('span',{class:'ipa'},v.ipa||''),' ',h('span',{class:'pos'},'('+v.pos+')'))),
   h('td',{},h('div',{class:'vi'},'🇻🇳 '+v.vi),h('div',{class:'def'},h('button',{class:'say sm',type:'button','aria-label':'Nghe định nghĩa',onclick:()=>say(ad(i))},'📖'),' '+v.def)),
   h('td',{class:'exc'},v.ex?h('button',{class:'say sm',type:'button','aria-label':'Nghe câu trong bài',onclick:()=>say(ae(i))},'💬'):'',' ',h('span',{html:v.ex||'–'})),
   h('td',{class:'fam'},...(v.fam||[]).map(f=>h('div',{class:'fx',html:f})),v.syn?h('div',{class:'syn'},'≈ '+v.syn):''),
   h('td',{class:'rowplay'},h('button',{class:'btn ghost sm',type:'button','aria-label':'Đọc cả hàng',onclick:()=>{stop();chain([aw(i),ad(i)].concat(v.ex?[ae(i)]:[]))}},'▶ Hàng')));
  tbody.append(tr);return tr});
 if(!btn)return;
 const label=btn.textContent;let on=false;
 const end=()=>{on=false;btn.textContent=label;rows.forEach(r=>r.classList.remove('playing'));stop()};
 btn.onclick=()=>{if(on){end();return}on=true;btn.textContent='⏸ Dừng';let i=0;
  const next=()=>{if(!on)return;rows.forEach(r=>r.classList.remove('playing'));if(i>=V.length){end();return}
   const r=rows[i];r.classList.add('playing');r.scrollIntoView({block:'nearest',behavior:'smooth'});
   const my=++tok;let k=0;const srcs=[aw(i),ad(i)];
   const step=()=>{if(my!==tok||!on)return;if(k>=srcs.length){i++;setTimeout(next,600);return}const s=srcs[k++];PK.player.onended=()=>{PK.player.onended=null;setTimeout(step,300)};PK.play(s)};step()};
  next()};
};
/* ---- reading question blocks ---- */
const ROM=['i','ii','iii','iv','v','vi','vii','viii','ix','x','xi','xii'];
const LET='ABCDEFGHIJKLMN'.split('');
const fbBox=(html)=>h('div',{class:'fb',hidden:true,html});
const gapIt=(inp,ans,fb)=>{const it=PK.gapItem(inp,{a:ans,ex:1},{fb});it.correct=()=>{const x=C(inp.value);return x!==''&&ans.some(a=>C(a)===x)};return it};
IR.reading=(box,fm,Q,start=1)=>{
 let n=start;const items=[];
 Q.forEach(d=>{
  if(d.h){box.append(h('h3',{class:'grp',html:d.h}));if(d.i)box.append(h('div',{class:'qins',html:d.i}));return}
  if(d.note){box.append(h('div',{class:'bnote',html:d.note}));return}
  if(d.sum){ /* summary / note / table with inline slots [[k]] */
   const labs=d.box?(d.lab==='rom'?ROM:LET):null;
   if(d.box)box.append(h('div',{class:'lbox'},h('div',{class:'lbt',html:d.bt||'List of options'}),h('div',{class:'lbg'},...d.box.map((t,j)=>h('div',{class:'lbi'},h('b',{},labs[j]),h('span',{html:t}))))));
   const wrap=h('div',{class:'sumbox'+(d.box?' nobank':'')});
   if(d.st)wrap.append(h('div',{class:'sumt',html:d.st}));
   const body=h('div',{class:'sumtx',html:d.sum.replace(/\[\[(\d+)\]\]/g,(m,k)=>'<span class="slot" data-k="'+k+'"></span>')});
   wrap.append(body);box.append(wrap);
   const fbs=h('div',{class:'sumfb'});box.append(fbs);
   body.querySelectorAll('.slot').forEach((sl,k)=>{
    const no=n++;const a=d.a[k];const ex=d.ex[k]||'';
    sl.append(h('span',{class:'qn'},no));
    if(d.box){const L=labs.slice(0,d.box.length);
     const sel=h('select',{class:'wsel','aria-label':'Câu '+no},h('option',{value:''},'—'),...L.map(x=>h('option',{value:x},x)));
     sl.append(sel);const j=L.indexOf(a);
     const fb=fbBox('<span class="k">Câu '+no+' · Đáp án: '+a+(j>=0?' – '+d.box[j]:'')+'</span><br>'+ex);fbs.append(fb);
     items.push(PK.selGap(sel,{a},fb));
    }else{const ans=a.split('/');const inp=PK.mkGap(Math.max(7,ans[0].length*0.7+2));inp.setAttribute('aria-label','Câu '+no);sl.append(inp);
     const fb=fbBox('<span class="k">Câu '+no+' · Đáp án: '+ans.join(' / ')+'</span><br>'+ex);fbs.append(fb);items.push(gapIt(inp,ans,fb))}
   });
   return}
  if(d.tf){ /* TRUE/FALSE/NOT GIVEN or YES/NO/NOT GIVEN */
   const O=d.tf==='yn'?['YES','NO','NOT GIVEN']:['TRUE','FALSE','NOT GIVEN'];
   d.items.forEach(it=>{const r=PK.mcq(box,[{q:it[0],opts:O,a:O.indexOf(it[1]),ex:it[2]}],n++);const q=box.lastElementChild;q.classList.add('tfq');items.push(...r);setTimeout(()=>{q.dataset.ans=it[1]})});
   return}
  if(d.two){ /* choose TWO letters (either order) */
   const no=n;n+=2;const A=d.a;const mark=h('span',{class:'mark'});const fb=h('div',{class:'fb',hidden:true});
   const btns=d.opts.map((o,j)=>h('button',{class:'opt',type:'button','aria-pressed':'false'},h('b',{},'ABCDE'[j]),h('span',{},o)));
   const q=h('div',{class:'q two'},h('div',{class:'qt'},h('span',{class:'qn'},no+'–'+(no+1)),h('div',{html:d.two+' <i>(chọn 2 đáp án)</i>'}),mark),h('div',{class:'opts'},btns),fb);box.append(q);
   const sel=new Set();const its=[];
   const cc=()=>[...sel].filter(x=>A.includes(x)).length;
   const paint=()=>btns.forEach((b,j)=>b.setAttribute('aria-pressed',String(sel.has('ABCDE'[j]))));
   btns.forEach((b,j)=>b.addEventListener('click',()=>{if(its.every(i=>i.locked))return;const L='ABCDE'[j];
    if(sel.has(L)){sel.delete(L)}else{if(sel.size>=2){const keep=[...sel].filter(x=>A.includes(x)&&its.some(i=>i.locked));const drop=[...sel].find(x=>!keep.includes(x));if(drop==null)return;sel.delete(drop)}sel.add(L)}paint()}));
   const upd=()=>{const ok=cc();q.classList.toggle('ok',ok===2);q.classList.toggle('bad',ok<2);mark.className='mark '+(ok===2?'ok':'bad');mark.textContent=ok===2?'✓ Đúng 2/2':'✗ Đúng '+ok+'/2'};
   [0,1].forEach(k=>{const it={ok:false,locked:false,
    answered:()=>sel.size===2,correct:()=>cc()>k,focus:()=>btns[0].focus(),
    mark:()=>upd(),lock:b=>{it.locked=b;const all=its.every(i=>i.locked);btns.forEach(x=>x.disabled=all)},
    retry:()=>{[...sel].forEach(x=>{if(!A.includes(x))sel.delete(x)});paint();q.classList.remove('bad');mark.textContent=''},
    reveal:()=>{q.classList.add('final');btns.forEach((x,j)=>{const L='ABCDE'[j];x.classList.toggle('right',A.includes(L));x.classList.toggle('wrong',sel.has(L)&&!A.includes(L))});fb.hidden=false;fb.innerHTML='<span class="k">Đáp án: '+A.join(' và ')+' (thứ tự nào cũng được)</span><br>'+d.ex},
    reset:()=>{sel.clear();paint();it.ok=false;it.locked=false;btns.forEach(x=>{x.disabled=false;x.classList.remove('right','wrong')});q.className='q two';mark.textContent='';fb.hidden=true}};its.push(it)});
   items.push(...its);return}
  if(d.mc){d.mc.forEach(it=>{const r=PK.mcq(box,[{q:it[0],opts:it[1],a:LET.indexOf(it[2]),ex:it[3]}],n++);items.push(...r)});return}
  if(d.match){ /* headings / information / names */
   const labs=d.lab==='rom'?ROM:LET;const L=labs.slice(0,d.match.length);
   box.append(h('div',{class:'lbox'},h('div',{class:'lbt',html:d.bt||'Options'}),h('div',{class:'lbg'},...d.match.map((t,j)=>h('div',{class:'lbi'},h('b',{},L[j]),h('span',{html:t}))))));
   if(d.eg)box.append(h('div',{class:'bnote eg',html:d.eg}));
   d.items.forEach(it=>{const no=n++;
    const sel=h('select',{class:'wsel','aria-label':'Câu '+no},h('option',{value:''},'—'),...L.map(x=>h('option',{value:x},x)));
    const j=L.indexOf(it[1]);
    const fb=fbBox('<span class="k">Đáp án: '+it[1]+(j>=0?' – '+d.match[j]:'')+'</span><br>'+it[2]);
    box.append(h('div',{class:'q'},h('div',{class:'row mrow'},h('span',{class:'qn'},no),h('span',{class:'mi',html:it[0]}),sel),fb));
    items.push(PK.selGap(sel,{a:it[1]},fb))});
   return}
  if(d.gap){d.gap.forEach(it=>{const no=n++;const [a,b]=it[0].split('___');const ans=it[1].split('/');
   const inp=PK.mkGap(Math.max(7,ans[0].length*0.7+2));inp.setAttribute('aria-label','Câu '+no);
   const fb=fbBox('<span class="k">Đáp án: '+ans.join(' / ')+'</span><br>'+it[2]);
   box.append(h('div',{class:'q'},h('div',{class:'row'},h('span',{class:'qn'},no),h('span',{html:a}),inp,h('span',{html:b||''})),fb));
   items.push(gapIt(inp,ans,fb))});return}
 });
 PK.flow(fm,items);
};
/* post reading: translation toggles */
IR.post=(box,all)=>{if(!box)return;
 const set=(c,on)=>{const v=c.querySelector('.pc-vi'),b=c.querySelector('.pc-tg');v.hidden=!on;b.textContent=on?'🙈 Ẩn bản dịch':'🇻🇳 Xem bản dịch';c.classList.toggle('open',on)};
 const cs=[...box.querySelectorAll('.pchunk')];
 cs.forEach(c=>c.querySelector('.pc-tg').onclick=()=>set(c,c.querySelector('.pc-vi').hidden));
 if(all){let on=false;all.onclick=()=>{on=!on;cs.forEach(c=>set(c,on));all.textContent=on?'🙈 Ẩn tất cả bản dịch':'🇻🇳 Hiện tất cả bản dịch'}}
};
/* passage: highlight toggle for paragraphs (tap a paragraph label) */
document.addEventListener('click',e=>{const b=e.target.closest('.pl-lab');if(!b)return;b.parentElement.classList.toggle('hl')});
})();
