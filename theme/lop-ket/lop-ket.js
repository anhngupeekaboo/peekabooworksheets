/* Bài giảng trên lớp KET Compact: các bước, câu hỏi từng câu, hai khung kéo riêng, flashcard theo nhóm, bảng AIME. */
(function(){
const $=i=>document.getElementById(i);
const h=(t,a={},...k)=>{const e=document.createElement(t);for(const[x,v]of Object.entries(a)){if(x==='html')e.innerHTML=v;else if(x.startsWith('on'))e.addEventListener(x.slice(2),v);else if(v!==false&&v!=null)e.setAttribute(x,v===true?'':v)}e.append(...k.flat(9).filter(x=>x!=null));return e};
const norm=s=>s.toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.?!,]+$/,'').replace(/\s+/g,' ').replace(/\s*'\s*/g,"'").trim();
/* D = [{f:nguồn, q:câu (___ là chỗ trống), o:[lựa chọn], a:đáp án | g:[[đáp án nhận], …] cho từng chỗ gõ, e:giải thích, hl:số đoạn tô vàng}] */
const cong=s=>s.replace(/'/g,'’');
const quiz=(id,D,pane)=>{const box=$(id),st=D.map(()=>null);let k=0;
 const light=()=>{if(!pane)return;const P=$(pane),on=st[k]&&D[k].hl;let first;P.querySelectorAll('.hl,.ev').forEach(x=>{const y=!!on&&+x.dataset.n===D[k].hl;x.classList.toggle('on',y);if(y&&!first&&x.offsetParent)first=x});
  const g=first||(D[k].go&&$(D[k].go));if(g){const a=g.getBoundingClientRect(),b=P.getBoundingClientRect(),z=b.height/P.offsetHeight||1;P.scrollBy({top:(a.top-b.top)/z-(first?P.clientHeight*.3:6),behavior:'smooth'})}};
 const draw=go=>{const d=D[k],s=st[k];box.textContent='';
  box.append(h('div',{class:'nums'},D.map((x,i)=>h('button',{type:'button','aria-label':'Question '+(i+1),class:(i===k?'cur ':'')+(st[i]?st[i].ok?'ok':'bad':''),onclick:()=>{k=i;draw(1)}},String(i+1)))));
  if(d.f)box.append(h('p',{class:'from'},d.f));
  if(d.g){let n=0;const p=h('p',{class:'big'}),I=[];d.q.split('___').forEach((t,i)=>{if(i){const j=n++,w=d.g[j].some(x=>x.length>12),x=h('input',{type:'text',autocomplete:'off',autocapitalize:'off',spellcheck:'false','aria-label':'Gap '+(j+1),class:w?'w':''});I.push(x);p.append(x);
     if(s){x.value=s.v[j]||'';x.disabled=true;x.classList.add(s.r[j]?'ok':'bad');if(!s.r[j])p.append(h('ins',{},cong(d.g[j][0])))}else x.addEventListener('keydown',e=>{if(e.key==='Enter')I[j+1]?I[j+1].focus():chk()})}
    p.append(h('span',{html:t}))});box.append(p);
   const end=v=>{const r=d.g.map((a,j)=>a.some(y=>norm(y)===norm(v[j]||'')));st[k]={v,r,ok:r.every(Boolean)};draw(1)},chk=()=>{if(I.every(x=>x.value.trim()))end(I.map(x=>x.value))};
   if(!s)box.append(h('div',{class:'nav',style:'justify-content:flex-start'},h('button',{class:'btn',type:'button',onclick:chk},'Check'),h('button',{class:'btn o',type:'button',onclick:()=>end([])},'Show answer')))}
  else{box.append(h('p',{class:'big',html:d.q.replace(/___/g,'………')}),h('div',{class:'opts'+(d.o.some(x=>x.length>24)?' lg':'')},d.o.map((o,j)=>h('button',{class:'opt'+(s?j===d.a?' good':j===s.v?' no':'':''),type:'button',disabled:!!s,onclick:()=>{st[k]={v:j,ok:j===d.a};draw(1)}},h('b',{},'ABCDEFGH'[j]),h('span',{html:o})))))}
  if(s)box.append(h('div',{class:'why'+(s.ok?'':' x'),role:'status',html:'<strong>'+(s.ok?'✓ Correct':'✗ Answer: '+(d.g?d.g.map(a=>cong(a[0])).join(' … '):'ABCDEFGH'[d.a]+' · '+d.o[d.a]))+'</strong>'+d.e}));
  const n=st.filter(x=>x&&x.ok).length,all=st.every(Boolean);
  box.append(h('div',{class:'nav'},h('button',{class:'btn o',type:'button',disabled:!k,onclick:()=>{k--;draw(1)}},'← Back'),h('span',{},all?n+' / '+D.length+' correct':(k+1)+' / '+D.length),
   k<D.length-1?h('button',{class:'btn',type:'button',onclick:()=>{k++;draw(1)}},'Next →'):h('button',{class:'btn',type:'button',disabled:!all,onclick:()=>{st.fill(null);k=0;draw(1)}},'Start again')));
  if(go)light()};draw();return{D}};
const split=()=>document.querySelectorAll('.sp').forEach(b=>{const g=b.querySelector('.spg');let on=false;const set=f=>b.style.setProperty('--s',Math.max(.2,Math.min(.8,f)));
 g.tabIndex=0;g.addEventListener('pointerdown',e=>{on=true;g.setPointerCapture(e.pointerId);e.preventDefault()});
 g.addEventListener('pointermove',e=>{if(!on)return;const r=b.getBoundingClientRect();set(getComputedStyle(b).flexDirection==='row'?(e.clientX-r.left)/r.width:(e.clientY-r.top)/r.height)});
 ['pointerup','pointercancel'].forEach(n=>g.addEventListener(n,()=>on=false));
 g.addEventListener('keydown',e=>{const k={ArrowUp:-.05,ArrowLeft:-.05,ArrowDown:.05,ArrowRight:.05}[e.key];if(k){e.preventDefault();set((parseFloat(b.style.getPropertyValue('--s'))||.5)+k)}});
 const fit=()=>b.style.setProperty('--off',(document.querySelector('.bar').offsetHeight+$('stp').offsetHeight+36+(b.previousElementSibling?b.previousElementSibling.offsetHeight:0))+'px');new ResizeObserver(fit).observe(b.parentElement);fit()});
/* flashcard: mỗi nhóm một khung, mở nhóm nào thì dựng nhóm đó */
const cards=(id,G)=>{const box=$(id),seg=h('div',{class:'seg'}),V=G.map(()=>null),B=G.map(([n,c],i)=>h('button',{type:'button',onclick:()=>show(i)},n+' · '+c.length));seg.append(...B);box.append(seg);
 const show=i=>{V.forEach(v=>v&&(v.hidden=true));B.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));if(!V[i]){V[i]=h('div');box.append(V[i]);PKFlash(V[i],G[i][1])}V[i].hidden=false};show(0)};
const AH=['A – Answer','I – Describe IT','M – Talk about ME','E – Extend'];
const AG=[['Give a direct answer.','List several options if possible.'],['It is…','It has…','It can…','There is…','There are…','It helps…','It teaches…','It makes…'],['I like…','I enjoy…','I want…','I can…','I feel…','I think…','I prefer…','I learn…','I spend…'],['Who…','Where…','When…','How often…','For example…','Last…','In the future…']];
const atb=(C,s)=>h('div',{class:'amw',tabindex:'0'},h('table',{},h('thead',{},h('tr',{},AH.map(x=>h('th',{},x)))),h('tbody',{},h('tr',{},C.map(c=>h('td',{class:c.length>4?'c2':null},h('div',{},c.map(x=>h('p',{},x)))))),s&&h('tr',{},h('td',{colspan:'4',class:'sa'},h('div',{},h('b',{class:'sh'},'Sample answer'),C.map((c,i)=>[h('b',{},(i?' ':'')+'('+'AIME'[i]+') '),c.join(' ')])))))));
const aime=(id,Q)=>$(id).append(h('div',{class:'am mau'},h('p',{class:'mt'},h('b',{},'AIME'),' How to build your answer'),atb(AG)),...Q.map((q,i)=>h('div',{class:'am'},h('p',{class:'aq'},h('i',{},String(i+1)),q.q),atb([q.a,q.i,q.m,q.e],1))));
/* viết đoạn: đếm số từ, bài mẫu mở sau */
const write=(id,o)=>{const c=h('span',{class:'wc'}),a=h('textarea',{rows:String(o.rows||5),spellcheck:'false','aria-label':'Write here',placeholder:'Write here'}),f=()=>{const n=(a.value.trim().match(/\S+/g)||[]).length;c.textContent=n+(n===1?' word':' words')+(o.min?n>=o.min?' ✓':' · '+o.min+' or more':'');c.classList.toggle('ok',!!o.min&&n>=o.min)};a.addEventListener('input',f);f();
 $(id).append(a,h('div',{class:'nav'},c),h('details',{},h('summary',{},'Sample answer'),h('p',{html:o.s})))};
/* ô công thức: ấn vào bảng thì mở bài ứng dụng của công thức đó; D = {f1:[…], f2:[…], fm:[…]} */
const fx=D=>{document.querySelectorAll('.fx').forEach(x=>{const b=x.querySelector('.fxh'),q=x.querySelector('.fxq'),k=x.dataset.q;let ok=false;const go=v=>{q.hidden=!v;b.setAttribute('aria-expanded',v);x.classList.toggle('on',v);if(v&&!ok){ok=true;quiz(k,D[k])}if(v)q.scrollIntoView({block:'nearest',behavior:'smooth'})};
  b.onclick=()=>go(q.hidden);x.querySelector('.fxb').addEventListener('click',()=>{if(!String(getSelection()))go(q.hidden)})});if(D.fm)quiz('fm',D.fm)};
const timer=(b,c,sec)=>{let t=0,I;$(b).onclick=()=>{clearInterval(I);if(t>0){t=0;$(c).textContent='';$(b).textContent='Start '+sec/60+' minutes';return}t=sec;$(b).textContent='Stop';const f=()=>{$(c).textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');if(t--<=0){clearInterval(I);t=0;$(c).textContent='Time is up';$(b).textContent='Start '+sec/60+' minutes'}};f();I=setInterval(f,1000)}};
/* bấm theo đúng thứ tự */
const order=(id,S,show)=>{const box=$(id),msg=h('p',{'aria-live':'polite',style:'min-height:28px;margin-top:10px'});let n=0;const g=h('div',{class:'ord'},show.map(k=>{const b=h('button',{type:'button',onclick:()=>{if(b.disabled)return;if(k===n){n++;b.className='ok';b.firstChild.textContent=n;b.disabled=true;msg.textContent=n===S.length?'✓ Well done!':'✓ Correct. What is next?'}else{b.className='no';msg.textContent='✗ Not yet. Try again.';setTimeout(()=>{if(!b.disabled)b.className=''},900)}}},h('b',{},''),h('span',{},S[k]));return b}));box.append(g,msg)};
const start=()=>{const T=[...$('stp').children],S=[...document.querySelectorAll('.s')],go=(n,p)=>{S.forEach((x,i)=>x.classList.toggle('on',i===n-1));T.forEach((b,i)=>b.setAttribute('aria-pressed',i===n-1));T[n-1].scrollIntoView({block:'nearest',inline:'center'});scrollTo(0,0);if(p)try{history.replaceState(null,'','#step-'+n)}catch(e){}};
 T.forEach((b,i)=>b.onclick=()=>go(i+1,1));const at=()=>{const n=+location.hash.replace('#step-','');go(n>0&&n<=T.length?n:1)};at();addEventListener('hashchange',at);split()};
const zoom=()=>{let z=1;const R=document.documentElement,s=v=>{z=Math.max(.7,Math.min(1.8,v));R.style.setProperty('--z',z)};document.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>s(+b.dataset.z?z+ +b.dataset.z:1));const p=$('prt');if(p)p.onclick=()=>window.print()};
window.LOP={quiz,cards,aime,write,fx,timer,order,start,zoom};zoom();
})();
