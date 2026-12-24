/* PR – bài KET / PET 2026 (giáo trình Prepare). Dữ liệu do tools/prepare2026/build.py sinh, chấm điểm bằng PK.flow (peek.js).
   PR.run({kind, bank, audio, title, pas:[html], cz:{n:{o,a,ex}}, qs:[...], segs, script, split}) */
(function(){
const h=PK.h,$=PK.$,PR=window.PR={};
const AZ='ABCDEFGHIJKL';
const mount=()=>$('#m');
/* tách chuỗi "abc [[ans|alt]] def {3}" thành chữ + ô trống */
const parts=s=>s.split(/(\[\[[^\]]+\]\]|\{\d+\})/).filter(x=>x!=='');
const html=t=>{const s=document.createElement('span');s.innerHTML=t;return s};

/* ---------- câu trắc nghiệm A/B/C ---------- */
const lab=(o,j)=>o.startsWith(AZ[j]+'. ')?o.slice(3):o;   /* 'A. Holly Bay' đứng ở nút A thì bỏ chữ A lặp lại */
const choice=(box,no,q,onPick)=>{
 const mark=h('span',{class:'mark'}),fb=h('div',{class:'fb',hidden:true});
 const btns=q.o.map((o,j)=>h('button',{class:'opt',type:'button','aria-pressed':'false'},h('b',{},AZ[j]),h('span',{},lab(o,j))));
 const el=h('div',{class:'q'},h('div',{class:'qt'},h('span',{class:'qn'},no),h('div',{class:'pr-q'},q.n?h('div',{class:'pr-ntc',html:q.n}):null,q.aud?PR.player(q.aud):null,q.q?h('div',{html:q.q}):!q.n&&!q.aud?h('div',{class:'pr-no'},'Gap '+no):null),mark),h('div',{class:'opts'+(q.o.length>4?' pr-many':'')},btns),fb);
 box.append(el);let sel=-1;
 const it={ok:false,locked:false,el,answered:()=>sel>=0,correct:()=>sel===q.a,
  focus:()=>el.scrollIntoView({behavior:'smooth',block:'center'}),
  mark:ok=>{el.classList.toggle('ok',ok);el.classList.toggle('bad',!ok);mark.className='mark '+(ok?'ok':'bad');mark.textContent=ok?'✓ Đúng':'✗ Sai';onPick&&onPick(sel,ok?'ok':'bad')},
  lock:b=>{it.locked=b;btns.forEach(x=>x.disabled=b)},
  retry:()=>{sel=-1;btns.forEach(x=>x.setAttribute('aria-pressed','false'));el.classList.remove('bad');mark.textContent='';onPick&&onPick(-1)},
  reveal:()=>{btns.forEach((x,j)=>{x.classList.toggle('right',j===q.a);x.classList.toggle('wrong',j===sel&&j!==q.a)});fb.hidden=false;fb.innerHTML='<span class="k">Đáp án: '+AZ[q.a]+'. '+h('i',{},lab(q.o[q.a],q.a)).innerHTML+'</span>'+(q.ex?'<br>'+q.ex:'');onPick&&onPick(q.a,'right')},
  reset:()=>{sel=-1;it.ok=false;it.lock(false);el.className='q';mark.textContent='';fb.hidden=true;btns.forEach(x=>{x.setAttribute('aria-pressed','false');x.classList.remove('right','wrong')});onPick&&onPick(-1)}};
 btns.forEach((b,j)=>b.addEventListener('click',()=>{if(it.locked)return;sel=j;btns.forEach((x,k)=>x.setAttribute('aria-pressed',String(k===j)));onPick&&onPick(j)}));
 return it;
};

/* ---------- nghe ---------- */
PR.player=src=>h('audio',{class:'pr-au',controls:true,preload:'none',src});

/* ---------- chữ có ô trống (gõ hoặc kéo từ Word bank) ---------- */
let gno=0;
const fill=(p,text,items,bank,cz)=>{
 parts(text).forEach(t=>{
  let m=t.match(/^\[\[(.+)\]\]$/);
  if(m){const a=m[1].split('|');gno++;
   if(bank){const s=h('span',{class:'slot pr-slot'},h('span',{class:'gno'},gno)),fb=h('span',{class:'pr-ans',hidden:true});p.append(s,fb);items.push(bank.slot(s,a,fb))}
   else{const inp=PK.mkGap(Math.max(4.5,Math.min(16,a[0].length*.62+2.2)));p.append(h('span',{class:'gn'},gno),inp);items.push(PK.gapItem(inp,{a}))}
   return}
  m=t.match(/^\{(\d+)\}$/);
  if(m&&cz){const n=m[1],b=h('button',{class:'pr-cz',type:'button'},h('b',{},n),h('span',{},'……'));p.append(b);cz[n]=b;return}
  p.append(html(t))});
};

PR.run=S=>{
 const M=mount(),fm=$('#fm'),items=[];
 if(S.kind==='dict'){PK.dictation(M,S.segs);return}
 if(S.kind==='write'){PR.write(M,fm,S);return}
 const left=S.split?$('.spa'):M,right=S.split?$('.spb'):M;
 if(S.audio)left.append(h('div',{class:'pr-top'},h('b',{},'🎧 Nghe cả bài'),PR.player(S.audio)));
 let bank=null;
 if(S.bank){const b=h('div',{class:'wbank pr-bank'},h('span',{class:'lbl'},'🧩 Word bank'));left.append(b);bank=PK.wordBank(b,PK.shuffle(S.bank,S.seed||7))}
 const cz={};
 if(S.pas){const box=h('div',{class:'psg'});if(S.title)box.append(h('h3',{},S.title));
  S.pas.forEach(t=>{const p=h('p',{});fill(p,t,items,bank,cz);box.append(p)});left.append(box)}
 (S.qs||[]).forEach((q,i)=>{
  const no=q.no||i+1;
  if(q.t==='mcq'){
   const chip=cz[no];
   const it=choice(right,no,q,chip&&((j,st)=>{chip.lastChild.textContent=j<0?'……':(S.letters?AZ[j]:q.o[j]);chip.className='pr-cz'+(st?' '+st:'')+(j>=0?' on':'')}));
   if(chip)chip.addEventListener('click',()=>it.el.scrollIntoView({behavior:'smooth',block:'center'}));
   items.push(it)}
  else if(q.t==='gap'){const row=h('div',{class:'q pr-g'},h('span',{class:'qn'},no)),p=h('div',{class:'pr-q'});if(q.aud)p.append(PR.player(q.aud));fill(p,q.q,items,bank);row.append(p);right.append(row)}
  else if(q.t==='uj'){const box=h('div',{class:'q pr-uj'},h('div',{class:'qt'},h('span',{class:'qn'},no),h('div',{},q.h||'')));const w=h('div',{}),fb=h('div',{class:'fb',hidden:true},h('span',{class:'k'},q.q));box.append(w,fb);right.append(box);items.push(PK.unjumble(w,q.q,fb,11+i*7))}
 });
 const sc=$('#script');
 PK.flow(fm,items,{unit:'câu',onStage:s=>{if(sc)sc.hidden=s!=='final';if(bank&&s==='first')bank.unpick()}});
 if(S.split)PR.split();
};

/* ---------- hai khung kéo riêng (bài đọc | câu hỏi) ---------- */
PR.split=()=>{
 const box=$('.sp'),grip=$('.spg'),bar=$('.spbar'),top=$('.zbar');let on=false;
 grip.addEventListener('pointerdown',e=>{on=true;grip.setPointerCapture(e.pointerId);e.preventDefault()});
 grip.addEventListener('pointermove',e=>{if(!on)return;const r=box.getBoundingClientRect(),wide=getComputedStyle(box).flexDirection==='row';
  const f=wide?(e.clientX-r.left)/r.width:(e.clientY-r.top)/r.height;box.style.setProperty('--s',Math.max(.2,Math.min(.8,f)))});
 ['pointerup','pointercancel'].forEach(n=>grip.addEventListener(n,()=>on=false));
 const fit=()=>box.style.setProperty('--off',(top.offsetHeight+bar.offsetHeight+20)+'px');
 const ro=new ResizeObserver(fit);[top,bar].forEach(x=>ro.observe(x));fit();
};

/* ---------- viết: đếm từ, lưu nháp trên máy, xem bài mẫu sau khi viết đủ ---------- */
PR.write=(M,fm,S)=>{
 const key='pr-w:'+location.pathname,ta=h('textarea',{class:'pr-wr',placeholder:'Write here…','aria-label':'Write your answer'}),wc=h('b',{},'0'),model=h('div',{class:'pr-model',hidden:true,html:'<b>Bài mẫu</b><br>'+S.model});
 try{ta.value=localStorage.getItem(key)||''}catch(e){}
 const cnt=()=>(ta.value.match(/\S+/g)||[]).length;
 const upd=()=>{wc.textContent=cnt();try{localStorage.setItem(key,ta.value)}catch(e){}};ta.addEventListener('input',upd);
 M.append(h('div',{class:'psg',html:S.task}),ta,h('p',{},'Số từ: ',wc,' / '+S.min));
 upd();
 const it={ok:false,locked:false,answered:()=>cnt()>=S.min*.8,correct:()=>true,focus:()=>ta.focus(),mark:()=>{},lock:b=>{it.locked=b;ta.readOnly=b},retry:()=>{},reveal:()=>{model.hidden=false},reset:()=>{model.hidden=true;ta.readOnly=false}};
 PK.flow(fm,[it],{unit:'bài viết',finalBtn:'👀 Xem bài mẫu'});M.append(model);
};
})();
