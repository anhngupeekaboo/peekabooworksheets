/* Bài làm trực tiếp (chữ thật, không dùng ảnh trang sách). Chạy trên peek.js + bank.js.
   LIVE.page(mount, blocks)
   Trong chữ:  {{đáp án|đáp án khác~~giải thích}}  ô gõ
               [[từ|từ khác~~giải thích]]          ô kéo từ trong khung từ gần nhất phía trên
               ((A|*B|C~~giải thích))              ô chọn A/B/C, câu hỏi hiện ở khung bên cạnh hoặc ngay dưới bài
               <i data-e="3">…</i>                 câu chứa đáp án của câu 3, tô màu khi xem đáp án
   Trong uj, dấu _ giữ mấy từ đi liền thành một thẻ.
   Khối: h, rub, tip, p, rows, ex, bank, mcq, uj, order, audio, yt, tbl, pics, split */
(function(){
const PK=window.PK,h=PK.h,LIVE=window.LIVE={};
const TOK=/\{\{([\s\S]+?)\}\}|\[\[([\s\S]+?)\]\]|\(\(([\s\S]+?)\)\)/g;
const cut=s=>{const i=s.indexOf('~~');return i<0?[s,'']:[s.slice(0,i),s.slice(i+2)]};
LIVE.page=(mount,blocks)=>{
 const items=[];let no=0,bank=null,seed=7,split=null,flow=mount;
 const wrapReveal=(it,fn)=>{const r=it.reveal,s=it.reset;it.reveal=()=>{r();fn(true)};it.reset=()=>{s();fn(false)};return it};
 /* giải thích: mỗi ô một dòng, chỉ hiện khi xem đáp án */
 const note=(box,label,ans,ex)=>{const d=h('div',{hidden:true,html:'<span class="k">'+label+ans+'</span>'+(ex?' · '+ex:'')});box.append(d);return on=>{d.hidden=!on;box.hidden=![...box.children].some(c=>!c.hidden)}};
 /* đổi chữ có ký hiệu thành phần tử, trả về các ô A/B/C để dựng câu hỏi */
 const fill=(host,src,exBox,numbered)=>{
  const holes=[];host.innerHTML=src.replace(TOK,(m,a,b,c)=>{holes.push(a?['g',a]:b?['b',b]:['c',c]);return '<span data-hole="'+(holes.length-1)+'"></span>'});
  const cloze=[];
  holes.forEach(([k,raw],i)=>{
   const at=host.querySelector('[data-hole="'+i+'"]');const [body,ex]=cut(raw);const n=numbered?++no:no;const lab=numbered?h('span',{class:'gn'},n):null;
   if(k==='c'){
    const opts=body.split('|');const a=opts.findIndex(o=>o[0]==='*');const clean=opts.map(o=>o.replace(/^\*/,''));
    const g=h('button',{class:'cgap',type:'button','aria-label':'Chỗ trống '+n},h('b',{},n),h('span',{},''));at.replaceWith(g);
    cloze.push({n,opts:clean,a,ex,g});return}
   const ans=body.split('|');
   if(k==='g'){const inp=PK.mkGap(Math.min(26,Math.max(4.5,ans[0].length*.6+1.8)));inp.setAttribute('aria-label','Chỗ trống '+n);
    const w=h('span',{class:'gw'},lab,inp);at.replaceWith(w);
    items.push(wrapReveal(PK.gapItem(inp,{a:ans}),note(exBox,numbered?n+'. ':'',ans[0],ex)))}
   else{const s=h('span',{class:'slot'});if(lab)s.append(lab);at.replaceWith(s);
    items.push(wrapReveal(bank.slot(s,ans),note(exBox,numbered?n+'. ':'',ans[0],ex)))}
  });
  return cloze;
 };
 const mcq=(box,list,start)=>{const its=PK.mcq(box,list,start);items.push(...its);return its};
 const clozeQs=(box,cl)=>{
  cl.forEach(c=>{const hold=h('div',{class:'clz'});box.append(hold);
   const [it]=mcq(hold,[{q:'',opts:c.opts,a:c.a,ex:c.ex}],c.n);const w=c.g.querySelector('span');
   const show=()=>{const j=[...hold.querySelectorAll('.opt')].findIndex(o=>o.getAttribute('aria-pressed')==='true');w.textContent=j<0?'':c.opts[j]};
   hold.addEventListener('click',show);const {mark,retry,reveal,reset}=it;
   it.mark=ok=>{mark(ok);c.g.classList.toggle('ok',ok);c.g.classList.toggle('bad',!ok)};
   it.retry=()=>{retry();c.g.classList.remove('bad');show()};
   it.reveal=()=>{reveal();c.g.classList.remove('bad');c.g.classList.add('ok');w.textContent=c.opts[c.a]};
   it.reset=()=>{reset();c.g.classList.remove('ok','bad');w.textContent=''};
   c.g.onclick=()=>{hold.scrollIntoView({behavior:'smooth',block:'center'});hold.classList.add('flash');setTimeout(()=>hold.classList.remove('flash'),900)}});
 };
 const B={
  h:(b,box)=>box.append(h('h3',{class:'lh',html:b.h})),
  rub:(b,box)=>box.append(h('div',{class:'rub',html:'<p>'+b.rub+'</p>'})),
  tip:(b,box)=>box.append(h('div',{class:'ltip',html:b.tip})),
  ex:(b,box)=>box.append(h('div',{class:'lex',html:'<b>Example</b> '+b.ex})),
  audio:(b,box)=>box.append(h('div',{class:'laud'},h('span',{},b.t||'🎧 Listen'),h('audio',{controls:true,preload:'none',src:b.audio}))),
  yt:(b,box)=>box.append(h('div',{class:'lyt'},h('iframe',{src:'https://www.youtube-nocookie.com/embed/'+b.yt+'?rel=0',title:'Listening',loading:'lazy',allow:'encrypted-media; picture-in-picture',allowfullscreen:true}))),
  pics:(b,box)=>box.append(h('div',{class:'lpics n'+b.pics.length},b.pics.map(([src,cap])=>h('figure',{},h('img',{src,alt:cap||'Picture',loading:'lazy'}),cap?h('figcaption',{},cap):null)))),
  bank:(b,box)=>{const w=h('div',{class:'wbank'},h('div',{class:'lbl'},'🧺 '+(b.t||'Bấm (hoặc kéo) một từ, rồi bấm vào ô trống')));box.append(w);bank=PK.wordBank(w,PK.shuffle(b.bank,seed++))},
  p:(b,box)=>{const t=h('div',{class:'ltext'}),fb=h('div',{class:'fb lfb',hidden:true});box.append(t);const cl=fill(t,b.p,fb,true);
   if(cl.length){if(split){split.cl=cl}else{const q=h('div',{class:'qs'});box.append(q);clozeQs(q,cl)}}if(fb.children.length)box.append(fb)},
  rows:(b,box)=>{const w=h('div',{class:'qs'});box.append(w);b.rows.forEach(r=>{
   const one=(r.match(TOK)||[]).length===1;const fb=h('div',{class:'fb',hidden:true}),d=h('div',{class:'lrow'});if(one)no++;
   w.append(h('div',{class:'q'},h('div',{class:'qt'},one?h('span',{class:'qn'},no):null,d),fb));fill(d,r,fb,!one)})},
  mcq:(b,box)=>{const w=h('div',{class:'qs'+(b.cols?' c'+b.cols:'')});box.append(w);
   const list=b.mcq.map(([q,...o])=>{const ex=o[o.length-1][0]==='~'?o.pop().slice(1):'';return {q,opts:o.map(x=>x.replace(/^\*/,'')),a:o.findIndex(x=>x[0]==='*'),ex}});
   mcq(w,list,no+1);no+=list.length},
  uj:(b,box)=>{const w=h('div',{class:'qs'});box.append(w);b.uj.forEach(([raw,ex,cue])=>{no++;const s=raw.replace(/_/g,' ');
   const fb=h('div',{class:'fb',hidden:true,html:'<span class="k">'+s+'</span>'+(ex?'<br>'+ex:'')}),u=h('div',{class:'uj'});
   w.append(h('div',{class:'q'},h('div',{class:'qt'},h('span',{class:'qn'},no),h('div',{html:cue||''})),u,fb));items.push(uj(u,raw,fb,seed++))})},
  order:(b,box)=>{const w=h('div',{class:'lord'});box.append(w);const N=b.order.length;const own=[];
   PK.shuffle(b.order.map((_,i)=>i),b.seed||seed++).forEach(k=>{
    const num=h('b',{},''),el=h('button',{class:'ordc',type:'button'},num,h('span',{html:b.order[k]}));w.append(el);const s={v:0};own.push(s);
    const set=v=>{s.v=v;num.textContent=v||''};
    const it={ok:false,locked:false,answered:()=>s.v>0,correct:()=>s.v===k+1,focus:()=>el.focus(),
     mark:ok=>{el.classList.toggle('ok',ok);el.classList.toggle('bad',!ok)},lock:x=>{it.locked=x;el.disabled=x},
     retry:()=>{set(0);el.classList.remove('bad')},reveal:()=>{el.classList.remove('bad');el.classList.add('ok');set(k+1);el.style.order=k},
     reset:()=>{set(0);it.ok=false;it.locked=false;el.disabled=false;el.classList.remove('ok','bad');el.style.order=''}};
    el.onclick=()=>{if(it.locked)return;if(s.v){set(0);return}const used=own.map(o=>o.v);for(let v=1;v<=N;v++)if(!used.includes(v)){set(v);break}};
    items.push(it)})},
  tbl:(b,box)=>{const fb=h('div',{class:'fb lfb',hidden:true}),t=h('table',{class:'ltbl'});
   if(b.tbl.head)t.append(h('thead',{},h('tr',{},b.tbl.head.map(x=>h('th',{html:x})))));
   const bd=h('tbody');t.append(bd);b.tbl.rows.forEach(r=>{const tr=h('tr');bd.append(tr);r.forEach((c,i)=>{const td=h('td',{'data-h':b.tbl.head?b.tbl.head[i].replace(/<[^>]+>/g,''):''});tr.append(td);fill(td,c,fb,false)})});
   box.append(h('div',{class:'tblwrap'},t),fb)},
  split:(b,box)=>{const a=h('div',{class:'spa',tabindex:'0','aria-label':'Text'}),q=h('div',{class:'spb',tabindex:'0','aria-label':'Questions'}),g=h('div',{class:'spg',role:'separator','aria-label':'Drag to resize'},h('i')),sp=h('section',{class:'sp'},a,g,q),bar=h('div',{class:'spbar'});
   split={cl:null};run(b.split[0],a);if(split.cl){const w=h('div',{class:'qs'});q.append(w);clozeQs(w,split.cl)}run(b.split[1]||[],q);split=null;
   box.append(sp,bar);flow=bar;document.body.classList.add('has-sp');dragSplit(sp,g,bar)}
 };
 const run=(list,box)=>list.forEach(b=>{const k=Object.keys(B).find(k=>k in b);B[k](b,box)});
 run(blocks,mount);
 PK.flow(flow,items,{onStage:s=>mount.classList.toggle('seen',s==='final')});
 /* xem đáp án xong: bấm số câu để tới câu chứa đáp án */
 mount.addEventListener('click',e=>{const n=e.target.closest('.qn');if(!n||!mount.classList.contains('seen'))return;const t=mount.querySelector('[data-e~="'+n.textContent+'"]');if(t){t.scrollIntoView({behavior:'smooth',block:'center'});t.classList.add('flash');setTimeout(()=>t.classList.remove('flash'),1200)}});
 return items;
};
/* xếp câu: mỗi thẻ có thể là một cụm từ (nối bằng _ trong dữ liệu) */
const uj=(u,raw,fb,seed)=>{const it=PK.unjumble(u,raw.replace(/_/g,'\u2800'),fb,seed),flat=s=>s.replace(/[\s\u2800_]+/g,' ').trim();
 u.querySelectorAll('.ujpool .chip').forEach(c=>c.textContent=c.textContent.replace(/\u2800/g,'\u00a0'));
 it.correct=()=>flat([...u.querySelectorAll('.ujline .in')].map(c=>c.textContent).join(' '))===flat(raw);return it};
const dragSplit=(box,grip,bar)=>{let on=false;
 grip.addEventListener('pointerdown',e=>{on=true;grip.setPointerCapture(e.pointerId);e.preventDefault()});
 grip.addEventListener('pointermove',e=>{if(!on)return;const r=box.getBoundingClientRect(),wide=getComputedStyle(box).flexDirection==='row';box.style.setProperty('--s',Math.max(.2,Math.min(.8,wide?(e.clientX-r.left)/r.width:(e.clientY-r.top)/r.height)))});
 ['pointerup','pointercancel'].forEach(n=>grip.addEventListener(n,()=>on=false));
 const top=document.querySelector('.zbar');const fit=()=>box.style.setProperty('--off',Math.round(box.getBoundingClientRect().top+scrollY+bar.offsetHeight+14)+'px');
 const ro=new ResizeObserver(fit);[top,bar,box.previousElementSibling].forEach(x=>x&&ro.observe(x));addEventListener('load',fit);fit()};
})();
