/* Peekaboo exam bank – one link per test
   Modes: #/present (teacher slides + countdown) · #/k1 (check each question) · #/k2 (whole test → retry → review)
   Needs peek.js (PK) and exam.js (EX.Vault).                                                     */
(function(){
const h=PK.h,$=PK.$;
const B=window.BANK={};
let V,T,BASE,OPT;
const url=n=>V.url(BASE+n);
const MODES={present:'🎬 Trình chiếu',k1:'✍️ Kiểu 1 · Từng câu',k2:'📝 Kiểu 2 · Cả bài'};
const LET='ABCDEFGHIJKL';
const COL={red:'#e53935',blue:'#1e66d0',green:'#2e9d48',yellow:'#ffd600',orange:'#ff8c1a',pink:'#ff7eb6',purple:'#8e44ad',brown:'#8d5a2b',black:'#222',grey:'#9e9e9e'};
const VI_COL={red:'đỏ',blue:'xanh dương',green:'xanh lá',yellow:'vàng',orange:'cam',pink:'hồng',purple:'tím',brown:'nâu',black:'đen',grey:'xám'};

/* ---------------- item wrapper ----------------
 core: {answered(), correct(), lock(b), clear(), showKey(), hideKey(), focus(), markUI(ok)}
 returns the interface used by PK.flow plus check button for Kiểu 1 */
function wrap(box,core,keyHTML,exHTML,fbHost){
 const fb=h('div',{class:'fb',hidden:true});fb.innerHTML='<span class="k">✔ Đáp án: '+keyHTML+'</span>'+(exHTML?'<div class="why">'+exHTML+'</div>':'');
 (fbHost||box).append(fb);
 const fbm=h('img',{class:'fbm',alt:'',hidden:true});fb.prepend(fbm);
 const it={ok:false,locked:false,el:box,fb,
  answered:core.answered,correct:core.correct,focus:()=>{box.scrollIntoView({behavior:'smooth',block:'center'});core.focus&&core.focus()},
  mark:ok=>{box.classList.toggle('ok',ok);box.classList.toggle('bad',!ok);core.markUI&&core.markUI(ok);fbm.src=OPT.assets+'mascot/'+(ok?'cheer':'thinking')+'.png';fbm.hidden=false},
  lock:b=>{it.locked=b;core.lock(b)},
  retry:()=>{box.classList.remove('bad');core.clear()},
  reveal:()=>{core.showKey();fb.hidden=false},
  reset:()=>{it.ok=false;it.locked=false;core.lock(false);core.clear();core.hideKey&&core.hideKey();box.classList.remove('ok','bad','shown');fb.hidden=true;fbm.hidden=true;if(it.ck)it.ck.hidden=false}};
 return it}
/* choice buttons */
function picker(host,labels,opt={}){
 const wrapEl=h('div',{class:'ch'+(opt.cls?' '+opt.cls:'')});let sel=null;
 const btns=labels.map((l,i)=>{const v=opt.values?opt.values[i]:l;const b=h('button',{type:'button','aria-pressed':'false'});b.innerHTML=l;b.dataset.v=v;
  b.onclick=()=>{if(b.disabled)return;sel=v;btns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));opt.onPick&&opt.onPick(v)};return b});
 wrapEl.append(...btns);host.append(wrapEl);
 return {el:wrapEl,btns,get:()=>sel,set:v=>{sel=v;btns.forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.v===v)))},
  answered:()=>sel!=null,lock:b=>btns.forEach(x=>x.disabled=b),clear:()=>{sel=null;btns.forEach(x=>x.setAttribute('aria-pressed','false'))},
  showKey:a=>btns.forEach(x=>{x.classList.toggle('right',x.dataset.v===a);x.classList.toggle('wrong',x.dataset.v===sel&&sel!==a)}),
  hideKey:()=>btns.forEach(x=>x.classList.remove('right','wrong')),focus:()=>btns[0]&&btns[0].focus()}}
/* text input */
function field(host,answers,width){
 const inp=PK.mkGap(width||Math.max(6,String(answers[0]).length*0.62+3));host.append(inp);
 const tag=h('span',{class:'ans',hidden:true});inp.after(tag);
 inp.addEventListener('focus',()=>{B.lastInput=inp});
 return {inp,answered:()=>inp.value.trim()!=='',correct:()=>PK.match(inp.value,answers),lock:b=>inp.disabled=b,
  clear:()=>{inp.value='';inp.classList.remove('ok','bad','shown');tag.hidden=true},
  markUI:ok=>{inp.classList.toggle('ok',ok);inp.classList.toggle('bad',!ok)},
  showKey:()=>{if(!PK.match(inp.value,answers)){inp.classList.remove('bad');if(!inp.value.trim()){inp.value=answers[0];inp.classList.add('shown')}else{tag.textContent='✔ '+answers[0];tag.hidden=false}}},
  hideKey:()=>{tag.hidden=true;inp.classList.remove('shown')},focus:()=>inp.focus()}}
const qn=(n,ex)=>h('span',{class:'qn'+(ex?' ex':'')},ex?'0':String(n));
const rub=t=>{const r=h('div',{class:'rub'});r.innerHTML='<p><b>'+t+'</b></p>';return r};
async function img(src,cls,alt){const i=h('img',{class:cls||'',alt:alt||'',draggable:'false'});i.src=await url(src);return i}
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');

/* ---------------- part renderers ---------------- */
const R={};
R.lines=async(p,c)=>{
 const items=[];const NS='http://www.w3.org/2000/svg';
 const pg=h('div',{class:'pic lines'});pg.append(await img(p.img,'','Listening Part 1'));c.append(pg);
 const svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('class','lsvg');pg.append(svg);
 const pos=Object.fromEntries(p.people.map(m=>[m.id,m.p]));const nm=Object.fromEntries(p.names.map(n=>[n.t,n.p]));
 const line=(a,b,cls)=>{const l=document.createElementNS(NS,'line');l.setAttribute('x1',a[0]);l.setAttribute('y1',a[1]);l.setAttribute('x2',b[0]);l.setAttribute('y2',b[1]);l.setAttribute('class','ll '+(cls||''));l.setAttribute('vector-effect','non-scaling-stroke');svg.append(l);return l};
 line(nm[p.example.name],pos[p.example.person],'exl');
 let active=null;const ctl={};
 const setActive=x=>{active=x;Object.values(ctl).forEach(o=>o.btn.classList.toggle('on',o===x));pg.classList.toggle('picking',!!x)};
 p.people.forEach(m=>{if(m.id===p.example.person)return;
  const d=h('button',{type:'button',class:'ldot','aria-label':'Người trong tranh',style:'left:'+m.p[0]+'%;top:'+m.p[1]+'%'});
  d.onclick=()=>{if(!active)return PK.toast('Chạm vào một tên trước nhé!');active.pick(m.id)};pg.append(d)});
 p.names.forEach(n=>{
  const btn=h('button',{type:'button',class:'lname',style:'left:'+n.p[0]+'%;top:'+n.p[1]+'%'},n.t);pg.append(btn);
  if(n.t===p.example.name){btn.disabled=true;btn.classList.add('ex');return}
  let sel=null,ln=null,kl=null,locked=false;
  const o={btn,sel:()=>sel,draw:cls=>{ln&&ln.remove();ln=sel?line(n.p,pos[sel],cls):null},
   pick:id=>{Object.values(ctl).forEach(x=>{if(x!==o&&x.sel()===id&&!x.locked())x.clear()});sel=id;o.draw();setActive(null)},
   clear:()=>{sel=null;o.draw()},locked:()=>locked};
  ctl[n.t]=o;btn.onclick=()=>{if(locked)return;setActive(o)};
  const q=p.items.find(i=>i.name===n.t);if(!q)return;
  const it=wrap(btn,{answered:()=>sel!=null,correct:()=>sel===q.answer,
   lock:b=>{locked=b;if(b&&active===o)setActive(null)},clear:()=>{o.clear()},
   markUI:ok=>{o.draw(ok?'ok':'bad')},
   showKey:()=>{kl&&kl.remove();if(sel!==q.answer)kl=line(n.p,pos[q.answer],'key');else o.draw('ok')},
   hideKey:()=>{kl&&kl.remove();kl=null},focus:()=>setActive(o)},'<b>'+q.no+'.</b> '+q.key,q.ex,null);
  it.no=q.no;it.label=n.t;items.push(it)});
 items.sort((a,b)=>a.no-b.no);
 const list=h('div',{class:'fbl'});c.append(h('p',{class:'wc'},'👉 Chạm vào một tên, rồi chạm vào chấm hồng trên người đúng. Muốn đổi thì chạm lại tên đó. '+(p.extra||'')),list);
 items.forEach(it=>{const row=h('div',{class:'qa'},h('div',{class:'row'},qn(it.no),h('b',{},it.label)));list.append(row);row.append(it.fb);it.el=row;it.ckHost=row.querySelector('.row')});
 // keep box colour on the name button and on the row
 items.forEach(it=>{const m=it.mark;it.mark=ok=>{m(ok);it.el.classList.toggle('ok',ok);it.el.classList.toggle('bad',!ok)};const r=it.reset;it.reset=()=>{r();it.el.classList.remove('ok','bad')};const rt=it.retry;it.retry=()=>{rt();it.el.classList.remove('bad')}});
 return items};

R.form=async(p,c)=>{
 const items=[];
 const g=h('div',{class:'two'});c.append(g);
 g.append(h('div',{class:'pic'},await img(p.img)));
 const f=h('div',{class:'form'});g.append(f);
 f.append(h('h3',{class:'fh'},p.heading));
 const ex=h('div',{class:'qa ex0'},h('div',{class:'row'},qn(0,1),h('span',{class:'lab'},p.example.label),h('b',{class:'exa'},p.example.answer)));f.append(ex);
 p.items.forEach(q=>{const row=h('div',{class:'row'},qn(q.no),h('span',{class:'lab'},q.label));const box=h('div',{class:'qa'},row);f.append(box);
  const fl=h('span',{class:'fl'});if(q.before)fl.append(q.before+' ');row.append(fl);const x=field(fl,q.answer,Math.max(7,q.answer[0].length*0.7+3));if(q.after)fl.append(' '+q.after);
  const it=wrap(box,x,q.answer[0],q.ex);it.no=q.no;it.ckHost=row;items.push(it)});
 return items};

R.match=async(p,c)=>{
 const items=[];
 const og=h('div',{class:'optgrid'});c.append(og);
 for(const o of p.options)og.append(h('figure',{class:'ofig'},await img(o.img,'',o.t),h('figcaption',{},h('b',{},o.L))));
 const list=h('div',{class:'mlist'});c.append(list);
 const letters=p.options.map(o=>o.L);
 const tx=Object.fromEntries(p.options.map(o=>[o.L,o.t]));
 for(const pe of p.people){
  const ex=pe.name===p.example.name;const q=p.items.find(i=>i.name===pe.name);
  const head=h('div',{class:'row'},ex?qn(0,1):qn(q.no),await img(pe.img,'face',pe.name),h('b',{class:'nm'},pe.name));
  const box=h('div',{class:'qa'+(ex?' ex0':'')},head);list.append(box);
  if(ex){head.append(h('span',{class:'exbox'},p.example.answer));continue}
  const pk=picker(head,letters.filter(l=>l!==p.example.answer));
  const it=wrap(box,{answered:pk.answered,correct:()=>pk.get()===q.answer,lock:pk.lock,clear:pk.clear,showKey:()=>pk.showKey(q.answer),hideKey:pk.hideKey,focus:pk.focus},q.answer+' – '+tx[q.answer],q.ex);
  it.no=q.no;it.ckHost=head;items.push(it)}
 return items};

R.pics=async(p,c)=>{
 const items=[];
 const one=async(q,ex)=>{
  const box=h('div',{class:'qa pqx'+(ex?' ex0':'')});c.append(box);
  const head=h('div',{class:'row'},qn(q.no,ex),h('b',{class:'qtext'},q.q));box.append(head);
  const fig=h('div',{class:'p3'},await img(q.img,'',q.q));box.append(fig);
  const bar=h('div',{class:'abc'});box.append(bar);
  if(ex){['A','B','C'].forEach(L=>bar.append(h('span',{class:'tick'+(L===q.answer?' on':'')},L,' ',L===q.answer?'✓':'')));return}
  const pk=picker(bar,['A','B','C'],{cls:'abc3'});
  const it=wrap(box,{answered:pk.answered,correct:()=>pk.get()===q.answer,lock:pk.lock,clear:pk.clear,showKey:()=>pk.showKey(q.answer),hideKey:pk.hideKey,focus:pk.focus},q.answer+' – '+q.opts['ABC'.indexOf(q.answer)],q.ex);
  it.no=q.no;it.ckHost=head;items.push(it)};
 await one(Object.assign({no:0},p.example),true);
 for(const q of p.items)await one(q,false);
 return items};

R.colour=async(p,c)=>{
 const items=[];
 const g=h('div',{class:'two cpart'});c.append(g);
 const pg=h('div',{class:'pic'},await img(p.img));g.append(pg);
 p.objects.forEach(o=>pg.append(h('span',{class:'omk',style:'left:'+o.p[0]+'%;top:'+o.p[1]+'%'},o.id)));
 pg.append(h('span',{class:'omk ex',style:'left:'+p.exObj.p[0]+'%;top:'+p.exObj.p[1]+'%;background:'+COL[p.exObj.t]},'0'));
 const f=h('div',{class:'form'});g.append(f);
 f.append(h('div',{class:'qa ex0'},h('div',{class:'row'},qn(0,1),h('span',{},p.example))));
 const ids=p.objects.map(o=>o.id);
 p.items.forEach(q=>{
  const box=h('div',{class:'qa'});f.append(box);
  const head=h('div',{class:'row'},qn(q.no),h('span',{class:'wc'},'Vật nào? (chữ cái trên tranh)'));box.append(head);
  const a=picker(box,ids,{cls:'small'});
  let b,act;
  if(q.colour){box.append(h('div',{class:'wc'},'Tô màu gì?'));
   b=picker(box,p.colours.map(k=>'<i style="background:'+COL[k]+'"></i><span>'+k+'</span>'),{cls:'sws',values:p.colours});
   act=()=>b.get()===q.colour}
  else{const r=h('div',{class:'row'},h('span',{class:'wc'},'Viết chữ gì?'));box.append(r);b=field(r,q.write,9);act=()=>b.correct()}
  const core={answered:()=>a.answered()&&b.answered(),correct:()=>a.get()===q.obj&&act(),
   lock:x=>{a.lock(x);b.lock(x)},clear:()=>{a.clear();b.clear()},
   showKey:()=>{a.showKey(q.obj);q.colour?b.showKey(q.colour):b.showKey()},hideKey:()=>{a.hideKey();b.hideKey()},focus:a.focus};
  const it=wrap(box,core,'('+q.obj+') '+q.key,q.ex);it.no=q.no;it.ckHost=head;items.push(it)});
 return items};

R.defs=async(p,c)=>{
 const items=[];
 const bank=h('div',{class:'wbank'});c.append(bank);
 p.words.forEach(w=>{const b=h('button',{type:'button',class:'wchip'+(w===p.example.answer?' used':'')},w);
  b.onclick=()=>{const i=B.lastInput;if(i&&!i.disabled&&c.contains(i)){i.value=w;i.focus()}else PK.toast('Chạm vào một chỗ trống trước, rồi chọn từ nhé!')};bank.append(b)});
 const list=h('div',{class:'dlist'});c.append(list);
 list.append(h('div',{class:'qa ex0'},h('div',{class:'row'},qn(0,1),h('span',{class:'dt'},p.example.text),h('b',{class:'exa'},p.example.answer))));
 p.items.forEach(q=>{const row=h('div',{class:'row'},qn(q.no),h('span',{class:'dt'},q.text));const box=h('div',{class:'qa'},row);list.append(box);
  const x=field(row,q.answer,10);const it=wrap(box,x,q.answer[0],q.ex);it.no=q.no;it.ckHost=row;items.push(it)});
 return items};

R.dialogue=async(p,c)=>{
 const items=[];
 const g=h('div',{class:'two'});c.append(g);
 const left=h('div',{});g.append(left);
 left.append(h('div',{class:'pic'},await img(p.img)));
 const ob=h('div',{class:'optbox'});left.append(ob);
 const T=Object.fromEntries(p.options);
 p.options.forEach(([L,t])=>ob.append(h('div',{class:L===p.example.answer?'used':''},h('b',{},L),h('span',{},t+(L===p.example.answer?' (Example)':'')))));
 const conv=h('div',{class:'conv'});g.append(conv);
 const say=(who,txt,cls)=>{const d=h('div',{class:'bsay '+cls},h('span',{class:'av'},who[0]),h('div',{},h('small',{},who),h('div',{class:'bub'},txt)));return d};
 const exb=h('div',{class:'qa ex0'},h('div',{class:'row'},qn(0,1),h('b',{},'Example')),say(p.A,p.example.q,'a'),say(p.B,h('span',{},h('b',{class:'exa'},p.example.answer),' '+T[p.example.answer]),'b'));conv.append(exb);
 p.items.forEach(q=>{
  const box=h('div',{class:'qa'});conv.append(box);
  const head=h('div',{class:'row'},qn(q.no));box.append(head);
  box.append(say(p.A,q.q,'a'));
  const ans=h('div',{class:'bub pick'},h('span',{class:'wc'},'Chọn câu trả lời của '+p.B+' ↓'));
  box.append(say(p.B,ans,'b'));
  const pk=picker(box,p.options.map(o=>o[0]).filter(l=>l!==p.example.answer),{onPick:v=>{ans.innerHTML='<b class="exa">'+v+'</b> '+esc(T[v])}});
  const clr=pk.clear;pk.clear=()=>{clr();ans.innerHTML='<span class="wc">Chọn câu trả lời của '+p.B+' ↓</span>'};
  const it=wrap(box,{answered:pk.answered,correct:()=>pk.get()===q.answer,lock:pk.lock,clear:pk.clear,showKey:()=>pk.showKey(q.answer),hideKey:pk.hideKey,focus:pk.focus},q.answer+' – '+T[q.answer],q.ex);
  it.no=q.no;it.ckHost=head;items.push(it)});
 return items};

/* passage with {{n}} gaps: inline inputs or inline option pickers */
function passage(c,text,p,items,mode){
 const host=h('div',{class:'psg'+(p.diary?' diary':'')});c.append(host);
 const fbl=h('div',{class:'fbl'});
 text.split('\n').forEach(par=>{
  const P=h('p',{});host.append(P);
  par.split(/(\{\{\d+\}\})/).forEach(tok=>{
   const m=tok.match(/^\{\{(\d+)\}\}$/);if(!m){P.append(tok);return}
   const n=+m[1];
   if(n===0){const a=p.example.answer;P.append(h('span',{class:'gx'},h('sup',{},'0'),h('u',{},a)));if(p.example.opts)P.append(h('span',{class:'wc'},' ('+p.example.opts.join(' / ')+')'));return}
   const q=p.items.find(i=>i.no===n);
   const span=h('span',{class:'gi'},h('sup',{},String(n)));P.append(span);
   let core,key;
   if(q.opts){const pk=picker(span,q.opts,{cls:'inl'});core={answered:pk.answered,correct:()=>pk.get()===q.answer,lock:pk.lock,clear:pk.clear,showKey:()=>pk.showKey(q.answer),hideKey:pk.hideKey,focus:pk.focus};key=q.answer}
   else{core=field(span,q.answer,Math.max(6,q.answer[0].length*0.7+3));key=q.answer[0]}
   const row=h('div',{class:'qa'},h('div',{class:'row'},qn(n)));fbl.append(row);
   const it=wrap(span,core,'<b>'+n+'.</b> '+key,q.ex,row);it.no=n;it.ckHost=span;it.fbRow=row;row.hidden=true;
   const rv=it.reveal;it.reveal=()=>{rv();row.hidden=false};const rs=it.reset;it.reset=()=>{rs();row.hidden=true};
   items.push(it)})});
 c.append(fbl);return host}
R.story=async(p,c)=>{
 const items=[];
 c.append(h('div',{class:'pic mid'},await img(p.img)));
 const bx=h('div',{class:'wbank box'},h('b',{class:'bl'},'Example'));c.append(bx);
 p.box.forEach(w=>{const b=h('button',{type:'button',class:'wchip'+(w===p.exWord?' used':'')},w);b.onclick=()=>{const i=B.lastInput;if(i&&!i.disabled&&c.contains(i)){i.value=w;i.focus()}else PK.toast('Chạm vào một chỗ trống trước, rồi chọn từ nhé!')};bx.append(b)});
 passage(c,p.text,p,items);
 const q=p.q6;const box=h('div',{class:'qa'});c.append(box);
 const head=h('div',{class:'row'},qn(q.no),h('b',{},q.q));box.append(head);
 const pk=picker(box,q.opts,{cls:'col',values:q.opts});
 const it=wrap(box,{answered:pk.answered,correct:()=>pk.get()===q.opts[q.answer],lock:pk.lock,clear:pk.clear,showKey:()=>pk.showKey(q.opts[q.answer]),hideKey:pk.hideKey,focus:pk.focus},q.opts[q.answer],q.ex);
 it.no=6;it.ckHost=head;items.push(it);
 return items};
R.cloze=async(p,c)=>{
 const items=[];
 if(p.heading)c.append(h('h3',{class:'fh'},p.heading));
 c.append(h('div',{class:'pic mid'},await img(p.img)));
 passage(c,p.text,p,items);
 items.sort((a,b)=>a.no-b.no);return items};
R.sentences=async(p,c)=>{
 const items=[];
 c.append(h('h3',{class:'fh'},p.heading));
 c.append(h('div',{class:'pic mid'},await img(p.img)));
 const st=h('div',{class:'psg'});p.story.split('\n').forEach(t=>st.append(h('p',{},t)));c.append(st);
 c.append(h('h4',{},'Examples'));
 p.examples.forEach(e=>c.append(h('div',{class:'qa ex0'},h('div',{class:'row'},qn(0,1),h('span',{},e.before+' '),h('b',{class:'exa'},e.answer),h('span',{},' '+e.after)))));
 c.append(h('h4',{},'Questions'));
 p.items.forEach(q=>{const row=h('div',{class:'row'},qn(q.no));const box=h('div',{class:'qa'},row);c.append(box);
  const s=h('span',{class:'fl'},q.before+' ');row.append(s);const x=field(s,q.answer,Math.max(8,q.answer[0].length*0.7+3));s.append(' '+q.after);
  const it=wrap(box,x,q.answer.join(' / '),q.ex);it.no=q.no;it.ckHost=row;items.push(it)});
 return items};
R.write=async(p,c)=>{
 const g=h('div',{class:'p7'});c.append(g);
 for(const [i,s] of p.imgs.entries())g.append(h('figure',{},await img(s,'','Picture '+(i+1)),h('figcaption',{},String(i+1))));
 const tips=h('ul',{class:'tips'});p.tips.forEach(t=>tips.append(h('li',{html:t})));
 const ta=h('textarea',{placeholder:'Write your story here… (20 words or more)'});const wc=h('span',{class:'wc'},'0 từ');
 ta.oninput=()=>{const n=(ta.value.trim().match(/\S+/g)||[]).length;wc.textContent=n+' từ'+(n>=20?' ✔':'');wc.classList.toggle('okc',n>=20)};
 const model=h('div',{class:'model',hidden:true});model.innerHTML='<b>✨ Bài mẫu</b>'+p.models.map((m,i)=>'<p><b>'+(i+1)+'.</b> '+esc(m)+'</p>').join('');
 const bt=h('button',{type:'button',class:'btn ghost'},'✨ Xem bài mẫu');bt.onclick=()=>{model.hidden=!model.hidden;bt.textContent=model.hidden?'✨ Xem bài mẫu':'🙈 Ẩn bài mẫu'};
 c.append(h('div',{class:'wr'},ta,h('div',{class:'row sp'},wc,bt)),h('details',{class:'tipbox'},h('summary',{},'💡 Gợi ý cách viết'),tips),model);
 c.revealHook=()=>{model.hidden=false;bt.textContent='🙈 Ẩn bài mẫu'};c.resetHook=()=>{ta.value='';ta.oninput();model.hidden=true;bt.textContent='✨ Xem bài mẫu'};
 return []};

/* ---------------- countdown timer ---------------- */
let actx;const beep=()=>{try{actx=actx||new AudioContext();[0,.35,.7].forEach(t=>{const o=actx.createOscillator(),g=actx.createGain();o.frequency.value=880;o.connect(g);g.connect(actx.destination);g.gain.setValueAtTime(.2,actx.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,actx.currentTime+t+.3);o.start(actx.currentTime+t);o.stop(actx.currentTime+t+.3)})}catch(e){}};
function timer(min){
 let total=min*60,left=total,iv=null;
 const disp=h('b',{class:'tdisp'});const bs=h('button',{type:'button',class:'tb',title:'Bắt đầu / tạm dừng'},'▶');
 const br=h('button',{type:'button',class:'tb',title:'Đặt lại'},'↺');
 const bm=h('button',{type:'button',class:'tb sm',title:'Bớt 1 phút'},'−');const bp=h('button',{type:'button',class:'tb sm',title:'Thêm 1 phút'},'+');
 const el=h('div',{class:'tmr'},h('span',{class:'ti'},'⏱'),disp,bs,br,bm,bp);
 const show=()=>{const m=Math.floor(Math.abs(left)/60),s=Math.abs(left)%60;disp.textContent=(left<0?'-':'')+m+':'+String(s).padStart(2,'0');el.classList.toggle('low',left<=60&&left>0);el.classList.toggle('over',left<=0)};
 const stop=()=>{clearInterval(iv);iv=null;bs.textContent='▶'};
 const start=()=>{if(iv)return stop();bs.textContent='⏸';iv=setInterval(()=>{left--;show();if(left===0){beep();PK.toast('⏰ Hết giờ phần này!')}},1000)};
 bs.onclick=start;br.onclick=()=>{stop();left=total;show()};
 bm.onclick=()=>{if(total>60){total-=60;left=Math.max(0,left-60);show()}};bp.onclick=()=>{total+=60;left+=60;show()};
 show();return {el,stop,start,reset:()=>br.onclick()}}

/* ---------------- script panel ---------------- */
function scriptPanel(p){
 const d=h('div',{class:'script',hidden:true});
 d.append(h('h4',{},'📜 Audio script – '+p.paper+' '+p.name));
 p.script.forEach(([s,t])=>{const line=h('p',{class:s?'':'nar'});if(s)line.append(h('b',{},s+': '));
  const span=h('span',{});span.innerHTML=esc(t).replace(/\[\[(\d+):([^\]]+)\]\]/g,'<mark><sup>$1</sup>$2</mark>');line.append(span);d.append(line)});
 return d}

/* ---------------- build one part card ---------------- */
async function partCard(p,mode,mount){
 const card=h('section',{class:'card part',id:'part-'+p.code});mount.append(card);
 const tm=timer(p.time);
 const head=h('div',{class:'phead'},h('h2',{},h('span',{class:'tag'+(p.paper==='Listening'?' lis':'')},p.paper+' · '+p.name),h('span',{class:'pscore'})),tm.el);
 card.append(head,rub(p.rubric));head.prepend(h('img',{src:OPT.assets+'mascot/'+(p.paper==='Listening'?'music':({R1:'glasses',R2:'wink',R3:'cute',R4:'thinking',R5:'surprised',R6:'fighting',R7:'idea'}[p.code]||'stars'))+'.png',class:'pm',alt:''}));
 let au=null;
 if(p.audio){au=h('audio',{controls:true,preload:'none'});au.src=await url(p.audio);card.append(h('div',{class:'aud'},h('span',{},'🎧'),au))}
 const body=h('div',{class:'pbody t-'+p.type});card.append(body);
 const items=await R[p.type](p,body);
 const scr=p.script?scriptPanel(p):null;
 const tools=h('div',{class:'ptools'});card.append(tools);
 if(scr){card.append(scr)}
 const ctx={p,card,items,tm,au,scr,body,tools,showScript:()=>{if(scr)scr.hidden=false}};
 return ctx}

/* ---------------- views ---------------- */
function crumb(){return h('div',{class:'crumb'},h('a',{href:'#/'},'🏠 '+T.title),' ')}
async function downloads(){
 const d=h('div',{class:'dls'});
 const L=[['exam','📄 Đề thi PDF'],['key','✅ Đáp án + Script PDF'],['vocab','📚 Từ vựng PDF'],['dict','🎧 Dictation PDF']];
 L.forEach(([k,t])=>{if(!T.files[k])return;const b=h('button',{type:'button',class:'dlb'},t);
  b.onclick=async()=>{b.disabled=true;try{const u=await url(T.files[k]);const a=h('a',{href:u,download:T.slug+'-'+k+'.pdf'});document.body.append(a);a.click();a.remove()}catch(e){PK.toast('Không tải được file')}b.disabled=false};d.append(b)});
 return d}
const PAPERS=[['L','🎧 Listening','music'],['R','📖 Reading & Writing','glasses']];
const PNAME={L:'🎧 Listening',R:'📖 Reading & Writing'};
let PAPER='L';const parts=()=>T.parts.filter(p=>p.code[0]===PAPER);
function paperSwitch(mode){const d=h('div',{class:'psw'});PAPERS.forEach(([P,n])=>d.append(h('a',{href:'#/'+mode+'/'+P,class:P===PAPER?'on':''},n)));return d}
async function home(app){
 app.append(h('section',{class:'card hero'},
  h('h2',{},h('img',{src:OPT.assets+'mascot/stars.png',class:'mh',alt:''}),T.title),
  h('p',{class:'sub'},T.subtitle||''),
  ...PAPERS.map(([P,name,mas,note])=>h('div',{class:'paper '+P},h('h3',{},h('img',{src:OPT.assets+'mascot/'+mas+'.png',class:'mh',alt:''}),name,h('small',{},' · '+T.parts.filter(p=>p.code[0]===P).length+' part')),
   h('div',{class:'modes'},
   h('a',{class:'mode',href:'#/present/'+P},h('img',{src:OPT.assets+'mascot/cool.png',class:'mi',alt:''}),h('b',{},'Trình chiếu'),h('small',{},'Giáo viên chiếu từng part'+(P==='L'?', mở audio':'')+', đồng hồ đếm ngược. Không cần làm vẫn qua part tiếp được.')),
   h('a',{class:'mode',href:'#/k1/'+P},h('img',{src:OPT.assets+'mascot/idea.png',class:'mi',alt:''}),h('b',{},'Kiểu 1 · Từng câu'),h('small',{},(P==='L'?'Mỗi câu có audio riêng. ':'')+'Làm câu nào bấm Kiểm tra câu đó, xem giải thích ngay.')),
   h('a',{class:'mode',href:'#/k2/'+P},h('img',{src:OPT.assets+'mascot/fighting.png',class:'mi',alt:''}),h('b',{},'Kiểu 2 · Cả bài'),h('small',{},'Làm hết → Nộp bài → làm lại câu sai → Nộp lại → xem giải thích chi tiết.'))))),
  h('h3',{},'⬇️ Tải tài liệu'),await downloads(),
  h('p',{class:'wc'},'Gồm '+T.parts.length+' phần: '+T.parts.map(p=>p.code).join(' · ')+'.')));
}
function partNav(ctxs,onGo){
 const n=h('nav',{class:'pnav'});
 ctxs.forEach((c,i)=>{const a=h('button',{type:'button',class:'pn'+(c.p.paper==='Listening'?' lis':'')},c.p.code);a.onclick=()=>onGo(i);n.append(a)});
 return n}
const CP=new Audio();let CB=null;
const stopClip=()=>{CP.pause();if(CB){CB.classList.remove('on');CB.textContent=CB.dataset.t}CB=null};CP.addEventListener('ended',stopClip);
function clipBtn(src,t,cls){const b=h('button',{type:'button',class:'clip '+(cls||'')},t);b.dataset.t=t;
 b.onclick=async()=>{if(CB===b){stopClip();return}stopClip();CP.src=await url(src);CP.play().catch(()=>PK.toast('Không phát được audio'));CB=b;b.classList.add('on');b.textContent='⏸ Dừng'};return b}
async function practice(app,mode){
 app.append(h('div',{class:'mbar'},crumb(),h('span',{class:'mname'},MODES[mode]),paperSwitch(mode),await downloads()));
 const nav=h('div',{});app.append(nav);
 const mount=h('div',{});app.append(mount);
 const ctxs=[];for(const p of parts())ctxs.push(await partCard(p,mode,mount));
 nav.append(partNav(ctxs,i=>ctxs[i].card.scrollIntoView({behavior:'smooth',block:'start'})));
 const all=[];ctxs.forEach(c=>c.items.forEach(it=>{it.ctx=c;all.push(it)}));
 const partScore=c=>{if(!c.items.length)return;c.card.querySelector('.pscore').innerHTML='<b>'+c.items.filter(i=>i.ok).length+'/'+c.items.length+'</b>'};
 if(mode==='k1'){
  ctxs.forEach(c=>{
   if(c.p.clips){const ex=c.p.clips['0'];if(ex)c.body.before(clipBtn(ex,'🎧 Nghe ví dụ','big'));}
   c.items.forEach(it=>{const b=h('button',{type:'button',class:'ck'},'Kiểm tra');it.ck=b;
    if(c.p.clips&&c.p.clips[it.no])it.el.prepend(clipBtn(c.p.clips[it.no],'🎧 Nghe câu '+it.no,'top'));
    (it.ckHost||it.el).append(b);
    b.onclick=()=>{if(!it.answered()){PK.toast('Bạn chưa trả lời câu này nhé!');return}
     it.ok=it.correct();it.mark(it.ok);it.lock(true);it.reveal();b.hidden=true;partScore(c);
     if(c.items.every(i=>i.locked))c.showScript()}});
   const rs=h('button',{type:'button',class:'btn ghost sm'},'⟲ Làm lại part này');
   rs.onclick=()=>{c.items.forEach(i=>i.reset());c.card.querySelector('.pscore').innerHTML='';if(c.scr)c.scr.hidden=true;c.body.resetHook&&c.body.resetHook()};
   c.tools.append(rs);
   if(c.scr){const sb=h('button',{type:'button',class:'btn ghost sm'},'📜 Xem script');sb.onclick=()=>{if(!c.items.every(i=>i.locked)&&!confirm('Xem script trước khi làm xong part này?'))return;c.scr.hidden=!c.scr.hidden};c.tools.append(sb)}
  })}
 else{
  const end=h('section',{class:'card endc'},h('h2',{},'🏁 Nộp bài '+PNAME[PAPER]),PAPER==='R'?h('p',{class:'wc'},'Part 7 (viết) không chấm tự động – bấm “Xem bài mẫu” để so sánh.'):null);app.append(end);
  const sum=h('div',{class:'sumtbl'});end.append(sum);
  const fm=h('div',{});end.append(fm);
  const prog=h('div',{class:'prog'});document.body.append(prog);
  const upd=()=>{const d=all.filter(i=>i.answered()).length;prog.innerHTML='Đã làm <b>'+d+'/'+all.length+'</b> <a href="#" class="go">Nộp bài ↓</a>';prog.querySelector('a').onclick=e=>{e.preventDefault();end.scrollIntoView({behavior:'smooth'})}};
  app.addEventListener('click',()=>setTimeout(upd,0));app.addEventListener('input',upd);upd();
  B.cleanup=()=>prog.remove();
  PK.flow(fm,all,{allowBlank:true,unit:'câu',first:'Làm bài',retry:'Làm lại câu sai',final:'Xem đáp án',
   check:'✔ Nộp bài',recheck:'✔ Nộp lại',retryBtn:'↻ Làm lại câu sai',finalBtn:'👀 Xem đáp án & giải thích',reset:'⟲ Làm lại từ đầu',
   onCheck:()=>{ctxs.forEach(partScore);
    const tot=all.filter(i=>i.ok).length,pc=tot/all.length;sum.innerHTML='<div class="sumhd"><img src="'+OPT.assets+'mascot/'+(pc>=.8?'cheer':pc>=.5?'wink':'fighting')+'.png"><b>'+tot+'/'+all.length+'</b> '+(pc>=.8?'Tuyệt vời!':pc>=.5?'Khá lắm, cố thêm chút nữa nhé!':'Cố lên, làm lại câu sai nào!')+'</div><table class="res"><tr><th>Phần</th><th>Đúng</th></tr>'+ctxs.filter(c=>c.items.length).map(c=>'<tr><td>'+c.p.paper+' '+c.p.name+'</td><td><b>'+c.items.filter(i=>i.ok).length+'/'+c.items.length+'</b></td></tr>').join('')+'</table>';upd()},
   onStage:s=>{if(s==='final'){ctxs.forEach(c=>{c.showScript();c.body.revealHook&&c.body.revealHook()})}
    if(s==='first'){ctxs.forEach(c=>{if(c.scr)c.scr.hidden=true;c.card.querySelector('.pscore').innerHTML='';c.body.resetHook&&c.body.resetHook()});sum.innerHTML=''}}});
  const fb=fm.querySelector('.sbar .btns');const bc=fb&&fb.firstChild;
  if(bc){const o=bc.onclick;bc.onclick=()=>{const blank=all.filter(i=>!i.locked&&!i.answered()).length;if(blank&&!confirm('Còn '+blank+' câu chưa làm. Vẫn nộp bài?'))return;o()}}
 }}
async function present(app){
 document.body.classList.add('pres');
 const top=h('div',{class:'ptop'});app.append(top);
 const stage=h('div',{class:'pstage'});app.append(stage);
 const ctxs=[];for(const p of parts()){const c=await partCard(p,'present',stage);c.card.hidden=true;ctxs.push(c)}
 let cur=0;
 const lbl=h('b',{class:'plbl'});
 const prev=h('button',{type:'button',class:'btn ghost'},'◀ Trước');const next=h('button',{type:'button',class:'btn'},'Tiếp ▶');
 const ans=h('button',{type:'button',class:'btn gold'},'👀 Đáp án');const scr=h('button',{type:'button',class:'btn ghost'},'📜 Script');
 const fs=h('button',{type:'button',class:'btn ghost',title:'Toàn màn hình'},'⛶');
 const nav=partNav(ctxs,i=>go(i));
 top.append(h('div',{class:'prow'},h('a',{class:'btn ghost',href:'#/'},'🏠'),paperSwitch('present'),nav,h('span',{class:'sp'}),ans,scr,fs,prev,next));
 const go=i=>{const c0=ctxs[cur];c0.tm.stop();c0.au&&c0.au.pause();
  cur=Math.max(0,Math.min(ctxs.length-1,i));ctxs.forEach((c,k)=>c.card.hidden=k!==cur);
  nav.querySelectorAll('.pn').forEach((b,k)=>b.classList.toggle('on',k===cur));
  const c=ctxs[cur];scr.hidden=!c.scr;ans.textContent=c.shown?'🙈 Ẩn đáp án':'👀 Đáp án';prev.disabled=cur===0;next.disabled=cur===ctxs.length-1;window.scrollTo(0,0)};
 ans.onclick=()=>{const c=ctxs[cur];c.shown=!c.shown;
  if(c.shown){c.items.forEach(i=>{i.lock(true);i.reveal()});c.body.revealHook&&c.body.revealHook()}else{c.items.forEach(i=>i.reset());c.body.resetHook&&c.body.resetHook()}
  ans.textContent=c.shown?'🙈 Ẩn đáp án':'👀 Đáp án'};
 scr.onclick=()=>{const c=ctxs[cur];if(c.scr)c.scr.hidden=!c.scr.hidden};
 fs.onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen()};
 prev.onclick=()=>go(cur-1);next.onclick=()=>go(cur+1);
 const key=e=>{if(/INPUT|TEXTAREA/.test(document.activeElement.tagName))return;if(e.key==='ArrowRight'||e.key==='PageDown')go(cur+1);else if(e.key==='ArrowLeft'||e.key==='PageUp')go(cur-1)};
 document.addEventListener('keydown',key);
 B.cleanup=()=>{document.removeEventListener('keydown',key);document.body.classList.remove('pres');ctxs.forEach(c=>{c.tm.stop();c.au&&c.au.pause()})};
 go(0)}

/* ---------------- lock + router ---------------- */
function lockView(app,done){
 const inp=h('input',{type:'password',placeholder:'Mật khẩu lớp học',autocomplete:'current-password'});const err=h('p',{class:'err'});
 const b=h('button',{class:'btn',type:'button'},'🔓 Mở đề');
 const go=async()=>{err.textContent='Đang mở…';try{await V.unlock(inp.value);done()}catch(e){err.textContent='Sai mật khẩu, thử lại nhé!'}};
 b.onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()};
 app.append(h('section',{class:'card lock'},h('img',{src:OPT.assets+'mascot/wink.png',class:'lockm',alt:''}),h('h2',{style:'justify-content:center'},OPT.title||'Ngân hàng đề Peekaboo'),h('p',{},'Nhập mật khẩu lớp học để mở đề.'),inp,b,err));inp.focus()}
async function route(){
 const app=$('#app');B.cleanup&&B.cleanup();B.cleanup=null;app.innerHTML='';
 const hp=(location.hash.replace(/^#\/?/,'')||'').split('/');const r=hp[0];PAPER=hp[1]==='R'?'R':'L';stopClip();
 try{
  if(r==='present')await present(app);
  else if(r==='k1'||r==='k2')await practice(app,r);
  else await home(app)}
 catch(e){console.error(e);app.append(h('section',{class:'card'},'Không tải được đề: '+e.message))}}
B.app=async(opt)=>{
 OPT=opt;OPT.assets=opt.assets||'../../../assets/';BASE=opt.test+'/';V=new EX.Vault(opt.vault);
 const app=$('#app');
 const start=async()=>{T=await V.json(BASE+'test.json');document.title=T.title+' · PEEKABOO';const t=$('#ttl');if(t)t.textContent=T.title;window.addEventListener('hashchange',route);route()};
 try{if(await V.init())start();else{app.innerHTML='';lockView(app,start)}}
 catch(e){app.innerHTML='';app.append(h('section',{class:'card'},'Không tải được dữ liệu đề.'))}};
})();
