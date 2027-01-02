/* Bài giảng trên lớp KET Compact: các bước, câu hỏi từng câu, hai khung kéo riêng, flashcard theo nhóm, bảng AIME. */
(function(){
const $=i=>document.getElementById(i);
const h=(t,a={},...k)=>{const e=document.createElement(t);for(const[x,v]of Object.entries(a)){if(x==='html')e.innerHTML=v;else if(x.startsWith('on'))e.addEventListener(x.slice(2),v);else if(v!==false&&v!=null)e.setAttribute(x,v===true?'':v)}e.append(...k.flat(9).filter(x=>x!=null&&x!==false));return e};
const norm=s=>s.toLowerCase().replace(/,/g,'').replace(/[’‘`´]/g,"'").replace(/[.?!,]+$/,'').replace(/\s+/g,' ').replace(/\s*'\s*/g,"'").trim();
/* D = [{f:nguồn, q:câu (___ là chỗ trống), o:[lựa chọn], a:đáp án | g:[[đáp án nhận], …] cho từng chỗ gõ, e:giải thích, hl:số đoạn tô vàng}] */
const cong=s=>s.replace(/'/g,'’');
/* tô vàng đoạn số n trong khung pane và kéo tới đó; không có đoạn tô thì kéo tới phần tử go */
const soi=(pane,n,go)=>{if(!pane)return;const P=$(pane);let first;P.querySelectorAll('.hl,.ev').forEach(x=>{const y=!!n&&+x.dataset.n===n;x.classList.toggle('on',y);if(y&&!first&&x.offsetParent)first=x});
 const g=first||(go&&$(go));if(g){const a=g.getBoundingClientRect(),b=P.getBoundingClientRect(),z=b.height/P.offsetHeight||1;P.scrollBy({top:(a.top-b.top)/z-(first?P.clientHeight*.3:6),behavior:'smooth'})}};
const quiz=(id,D,pane)=>{const box=$(id),st=D.map(()=>null);let k=0;
 const light=()=>soi(pane,st[k]&&D[k].hl,D[k].go);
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
/* bài trong sách dựng lại chữ to: khung HTML có .it[data-k] (một câu) nằm trong .ex (một bài), D[k] là dữ liệu câu đó.
   D[k] = {n:số câu, q:câu có ___ (trong đoạn văn thì để trống), g hoặc o+a như quiz, e, hl, m:chữ sai cần tìm trong đoạn, ch:[từ để xếp câu], t:từ cần bấm tìm trong đoạn (nhìn như chữ thường), f:1 câu viết tự do, b:[từ trong khung bị gạch khi làm xong], u:nhóm câu không được viết trùng từ}
   Gõ xong nhấn Enter hoặc rời ô là sửa; sai thì gõ lại được; bấm số câu thì hiện đáp án. */
const sheet=(id,D,pane)=>{const R=$(id);R.querySelectorAll('.ex').forEach(X=>{const C=[],sc=h('b',{class:'sco'}),W=X.querySelector('.whys');
 const diem=()=>{const k=C.filter(c=>c.tt).length,n=C.filter(c=>c.tt==='ok').length;sc.textContent=n?n+' / '+C.length+' ✓':''};
 const hop=()=>{const con=C.filter(c=>c.tt&&(c.d.b||c.d.g)).flatMap(c=>(c.d.b||c.d.g.map(a=>a[0])).map(norm));X.querySelectorAll('.wb2 span').forEach(t=>{if(t.dataset.x)return;const i=con.indexOf(norm(t.textContent));t.classList.toggle('het',i>=0);if(i>=0)con.splice(i,1)})};
 X.querySelectorAll('.it').forEach(el=>{const d=D[+el.dataset.k],inl=el.tagName==='SPAN',c={d,tt:''},num=d.n===''?h('span'):d.n&&h('button',{type:'button',class:'sn','aria-label':'Question '+d.n+': show the answer',onclick:()=>!c.tt?c.hien():d.hl&&pane?soi(pane,d.hl):c.dat()},String(d.n)),why=h(inl?'p':'div',{class:'wy',hidden:true});
  const xong=t=>{c.tt=t;el.classList.toggle('dung',t==='ok');el.classList.toggle('mo',t==='mo');why.hidden=!d.e;why.innerHTML=(inl&&d.n?'<b class="k">'+d.n+'</b> ':'')+d.e;soi(pane,d.hl);diem();hop()};
  const xoa=()=>{c.tt='';el.classList.remove('dung','mo','sai');why.hidden=true;diem();hop()};
  if(d.g){let I=[];const mk=j=>{const a=d.g[j],L=Math.max(...a.map(x=>x.length)),x=h('input',{type:'text',autocomplete:'off',autocapitalize:'off',spellcheck:'false','aria-label':'Gap '+(d.n||'')+(d.g.length>1?'.'+(j+1):''),class:!inl&&/(^|<br>)___$/.test(d.q)?'x':L>18?'w2':L>10?'w':''}),s=h('s',{hidden:true}),G=h('span',{class:'gp'},x,s);
     x.addEventListener('input',()=>{x.className=x.className.replace(/ ?\b(ok|bad)\b/g,'');s.hidden=true;if(c.tt)xoa()});x.addEventListener('change',()=>c.soat());
     x.addEventListener('keydown',e=>{if(e.key!=='Enter')return;e.preventDefault();c.soat();if(!x.classList.contains('bad')){const A=[...R.querySelectorAll('.it input')].filter(y=>y.offsetParent),z=A[A.indexOf(x)+1];z&&z.focus()}});I.push(x);return G};
   const dau=(x,t)=>{x.classList.remove('ok','bad');t&&x.classList.add(t)};
   c.v=()=>c.tt?norm(I[0].value):'';const trung=v=>d.u&&C.some(o=>o!==c&&o.d.u===d.u&&o.v&&o.v()===v);
   c.soat=()=>{let du=true;I.forEach((x,j)=>{const v=norm(x.value),ok=v&&d.g[j].some(y=>norm(y)===v)&&!trung(v)&&!(d.w&&I.some((y,q)=>q<j&&norm(y.value)===v));dau(x,v?ok?'ok':'bad':'');if(!ok)du=false});if(du&&c.tt!=='mo')xong('ok')};
   c.hien=()=>{if(c.tt)return;c.lo&&c.lo();I.forEach((x,j)=>{const v=x.value.trim(),ok=d.g[j].some(y=>norm(y)===norm(v));if(!ok){const s=x.nextSibling;if(v&&v!==d.m){s.textContent=v;s.hidden=false}x.value=cong(d.g[j].find(y=>!trung(norm(y)))||d.g[j][0])}dau(x,'ok')});xong('mo')};
   c.dat=()=>{I.forEach(x=>{x.value='';dau(x);x.nextSibling.hidden=true});c.an&&c.an();xoa()};
   if(d.m){const g=mk(0),b=h('button',{type:'button',class:'loi'},d.m);g.hidden=true;c.lo=()=>{g.hidden=false;b.hidden=true;I[0].value=d.m};c.an=()=>{g.hidden=true;b.hidden=false};b.onclick=()=>{c.lo();I[0].focus();I[0].select()};el.append(b,g)}
   else if(inl)el.append(num||'',mk(0));
   else{const p=h('p',{class:'cau'});d.q.split('___').forEach((t,i)=>{if(i)p.append(mk(i-1));p.append(h('span',{html:t}))});
    el.append(num||'',h('div',{},d.ch&&h('p',{class:'xep'},d.ch.map(w=>h('button',{type:'button',onclick:()=>{const x=I[0];if(c.tt)return;x.value=(x.value.trim()+' '+w).trim();x.classList.remove('bad');if(x.value.split(' ').length>=d.ch.join(' ').split(' ').length)c.soat()}},w))),p,why))}}
  else if(d.t){const b=h('button',{type:'button',class:'tt',onclick:()=>{if(!c.tt){b.classList.add('on');xong('ok')}}},d.t);el.append(b);c.soat=()=>{};c.hien=()=>{if(!c.tt){b.classList.add('on');xong('mo')}};c.dat=()=>{b.classList.remove('on');xoa()}}
  else if(d.f){const v=h('input',{type:'text',class:'x',autocomplete:'off',spellcheck:'false','aria-label':'Your answer'});el.append(num||'',h('div',{},h('p',{class:'cau',html:d.q}),v));if(num){num.disabled=true}el.classList.add('tu');return}
  else{const dg=[].concat(d.a),B=d.o.map((o,j)=>h('button',{type:'button',class:'ch',onclick:()=>{if(c.tt)return;if(dg.includes(j)){B[j].classList.add('good');xong('ok')}else B[j].classList.add('no')}},d.o.length>2&&!d.ng&&h('b',{},'ABCDEFGH'[j]),h('span',{html:o})));
   c.soat=()=>{};c.hien=()=>{if(c.tt)return;dg.forEach(j=>B[j].classList.add('good'));xong('mo')};c.dat=()=>{B.forEach(b=>b.classList.remove('good','no'));xoa()};
   const O=h('span',{class:'chs'+(d.o.some(x=>x.length>24)?' lg':'')},B);
   if(inl)el.append(num||'',O);else{const p=h('p',{class:'cau'});if(d.q.includes('___')&&d.ng){const[a,b]=d.q.split('___');p.append(h('span',{html:a}),O,h('span',{html:b}));el.append(num||'',h('div',{},p,why))}else{p.innerHTML=d.q.replace(/___/g,'………');el.append(num||'',h('div',{},p,O,why))}}}
  if(inl)W.append(why);C.push(c)});
 if(C.length)X.append(h('div',{class:'exn'},C.some(c=>c.d.g)&&h('button',{type:'button',class:'btn o',onclick:()=>C.forEach(c=>c.soat())},'Check'),h('button',{type:'button',class:'btn o',onclick:()=>{C.forEach(c=>c.hien());soi(pane)}},'Show answers'),h('button',{type:'button',class:'btn o',onclick:()=>{C.forEach(c=>c.dat());soi(pane)}},'Start again'),sc))})};
const split=()=>document.querySelectorAll('.sp').forEach(b=>{const g=b.querySelector('.spg');let on=false;const set=f=>b.style.setProperty('--s',Math.max(.2,Math.min(.8,f)));
 g.tabIndex=0;g.addEventListener('pointerdown',e=>{on=true;g.setPointerCapture(e.pointerId);e.preventDefault()});
 g.addEventListener('pointermove',e=>{if(!on)return;const r=b.getBoundingClientRect();set(getComputedStyle(b).flexDirection==='row'?(e.clientX-r.left)/r.width:(e.clientY-r.top)/r.height)});
 ['pointerup','pointercancel'].forEach(n=>g.addEventListener(n,()=>on=false));
 g.addEventListener('keydown',e=>{const k={ArrowUp:-.05,ArrowLeft:-.05,ArrowDown:.05,ArrowRight:.05}[e.key];if(k){e.preventDefault();set((parseFloat(b.style.getPropertyValue('--s'))||.5)+k)}});
 const fit=()=>b.style.setProperty('--off',(document.querySelector('.bar').offsetHeight+$('stp').offsetHeight+36+(b.previousElementSibling?b.previousElementSibling.offsetHeight:0))+'px');new ResizeObserver(fit).observe(b.parentElement);fit()});
/* flashcard: mỗi nhóm một khung, mở nhóm nào thì dựng nhóm đó */
const cards=(id,G)=>{const box=$(id),seg=h('div',{class:'seg'}),V=G.map(()=>null),B=G.map(([n,c],i)=>h('button',{type:'button',onclick:()=>show(i)},n+' · '+c.length));seg.append(...B);box.append(seg);
 const show=i=>{V.forEach(v=>v&&(v.hidden=true));B.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));if(!V[i]){V[i]=h('div');box.append(V[i]);PKFlash(V[i],G[i][1])}V[i].hidden=false};show(0);bangtu(box.closest('.card')||box,G)};
/* bảng từ vựng nằm dưới flashcard: thấy hết mọi nhóm để dạy lướt; bấm từ thì nghe, che được nghĩa hoặc che từ */
const bangtu=(sau,G)=>{const BS=document.querySelector('script[src*="theme/flash.js"]').src.replace(/flash\.js.*$/,'')+'fc/',A=new Audio(),L=[],T=h('div',{class:'bt'}),
 N=[['Hide meanings','Show meanings','kv'],['Hide words','Show words','kw']].map(([a,b,k])=>{const x=h('button',{type:'button',class:'btn o','aria-pressed':'false',onclick:()=>{const on=T.classList.toggle(k);x.textContent=on?b:a;x.setAttribute('aria-pressed',on);T.querySelectorAll('.ro').forEach(r=>r.classList.remove('ro'))}},a);return x});
 G.forEach(([n,c])=>T.append(h('h3',{},n),h('div',{class:'btg'},c.map(x=>{const i=h('small'),im=h('span',{class:'pc'}),nghe=()=>{T.querySelectorAll('.dang').forEach(y=>y.classList.remove('dang'));r.classList.add('dang');A.src=/^[0-9a-f]{12}$/.test(x.a)?BS+'a/'+x.a+'.mp3':x.a;A.play().catch(()=>{})};if(x.pic)im.innerHTML=x.pic.split('+').slice(0,1).map(p=>'<img loading="lazy" src="'+BS+'i/'+p+'.webp" alt="">').join('');else if(x.img)im.innerHTML=x.img;
  const r=h('div',{class:'btr'},im,h('button',{type:'button',class:'loa','aria-label':'Listen: '+x.w,onclick:nghe},'🔊'),h('button',{type:'button',class:'tw',onclick:()=>{r.classList.add('ro');nghe()}},h('b',{},x.w),i),h('span',{class:'tv',onclick:()=>r.classList.add('ro')},x.vi));L.push([x,i]);return r}))));
 A.onended=()=>T.querySelectorAll('.dang').forEach(y=>y.classList.remove('dang'));
 sau.after(h('div',{class:'card'},h('div',{class:'bth'},h('h2',{},h('small',{},'Tap 🔊 to listen'),'Word list'),N),T));
 import(BS+'word.js?v=1').then(m=>m.load()).then(W=>L.forEach(([x,i])=>{i.textContent=[x.ipa||W.ipa(x.w,x.vi),W.pos(x.w,x.vi,x.p)].filter(Boolean).join(' · ')}),()=>{})};
const AH=['A – Answer','I – Describe IT','M – Talk about ME','E – Extend'];
const PT=/\bPET\b/.test(document.title);
const CP=/· (KET|PET) [ABC] ·/.test(document.title)&&!/GRF/.test(document.title);
const AG=[['Give a direct answer.','List several options if possible.'],['It is…','It has…','It can…','It likes…','There is…','There are…','It helps…',...(PT?['It allows…']:[]),'It teaches…','It makes…','Subtopics: parts, categories, examples',...(PT?['More details: such as…']:[])],['I like…','I enjoy…','I want…','I can…','I feel…','I think…','I prefer…','I learn…','I spend…'],['Who…','Where…','When…','How often…','For example…','Last…','In the future…',...(PT?['My friend told me…','I heard that…','I watched…','I read that…']:[])]];
/* mô tả ảnh (PET Speaking Part 2) */
const AP=[['This photo shows…','In this photo, I can see…'],['There is… / There are…','On the left… / On the right…','In the middle…','Next to… / Behind…','In the background…','He is / She is / They are …ing.','He is wearing…','It might be… / They might be…','He looks… / They look…','They seem to be…'],['I think…','I guess…','In my opinion,…','I like… / I enjoy…','I’d love to…','I prefer… to…'],['…because…','It must be… because…','Perhaps… because…','For example,…','Last month,…','My friend told me…']];
const atb=(C,s,S)=>h('div',{class:'amw',tabindex:'0'},h('table',{},h('thead',{},h('tr',{},AH.map(x=>h('th',{},x)))),h('tbody',{},h('tr',{},C.map(c=>h('td',{class:c.length>(S?6:4)||((C===AG||C===AP)&&c.length>4)?'c2':null},h('div',{},c.map(x=>h('p',{},x)))))),s&&h('tr',{},h('td',{colspan:'4',class:'sa'},h('div',{},h('b',{class:'sh'},'Sample answer'),C.map((c,i)=>[h('b',{},(i?' ':'')+'('+'AIME'[i]+') '),(S&&S[i]?S[i]:c).join(' ')])))))));
const aime=(id,Q)=>$(id).append(h('div',{class:'am mau'},h('p',{class:'mt'},h('b',{},'AIME'),' How to build your answer'),atb(CP&&/^Photo \d/.test(Q[0].q)?AP:AG)),...Q.map((q,i)=>h('div',{class:'am'},h('p',{class:'aq'},h('i',{},String(i+1)),q.q),atb([q.a,q.i,q.m,q.e],1,q.s))));
/* viết đoạn: đếm số từ, bài mẫu mở sau */
const write=(id,o)=>{const c=h('span',{class:'wc'}),a=h('textarea',{rows:String(o.rows||5),spellcheck:'false','aria-label':'Write here',placeholder:'Write here'}),f=()=>{const n=(a.value.trim().match(/\S+/g)||[]).length;c.textContent=n+(n===1?' word':' words')+(o.min?n>=o.min?' ✓':' · '+o.min+' or more':'');c.classList.toggle('ok',!!o.min&&n>=o.min)};a.addEventListener('input',f);f();
 $(id).append(a,h('div',{class:'nav'},c),h('details',{},h('summary',{},'Sample answer'),h('p',{html:o.s})))};
/* tìm từ trong bảng chữ: bấm chữ đầu rồi chữ cuối của từ. S = hàng chữ, V = {từ: [hàng, cột, 'n' ngang | 'd' dọc]} */
const grid=(id,S,V)=>{const X=$(id),W=Object.keys(V),xong={},G=h('div',{class:'grd',style:'--n:'+S[0].length}),O=[],L=h('div',{class:'wb2'},W.map(w=>h('span',{},w))),sc=h('b',{class:'sco'}),msg=h('p',{class:'hd','aria-live':'polite'},'Tap the first letter, then the last letter of a word.');let a=null;
 const o=w=>{const[r,c,k]=V[w];return[...w].map((_,i)=>O[k==='n'?r*S[0].length+c+i:(r+i)*S[0].length+c])},ve=w=>{xong[w]=1;o(w).forEach(b=>b.classList.add('on'));L.children[W.indexOf(w)].classList.add('het');sc.textContent=Object.keys(xong).length+' / '+W.length+' ✓'};
 S.forEach((r,y)=>[...r].forEach((t,x)=>{const b=h('button',{type:'button','aria-label':t+', row '+(y+1)+', column '+(x+1),onclick:()=>{if(!a){a=b;b.classList.add('ba');return}const f=a;a=null;f.classList.remove('ba');if(f===b)return;const w=W.find(w=>{const q=o(w);return(q[0]===f&&q[q.length-1]===b)||(q[0]===b&&q[q.length-1]===f)});if(w){ve(w);msg.textContent='✓ '+w}else msg.textContent='✗ Try again.'}},t);O.push(b);G.append(b)}));
 X.append(L,msg,G,h('div',{class:'exn'},h('button',{type:'button',class:'btn o',onclick:()=>W.forEach(ve)},'Show answers'),h('button',{type:'button',class:'btn o',onclick:()=>{W.forEach(w=>delete xong[w]);O.forEach(b=>b.className='');[...L.children].forEach(x=>x.classList.remove('het'));sc.textContent='';a=null}},'Start again'),sc))};
/* ô công thức: ấn vào bảng thì mở bài ứng dụng của công thức đó; D = {f1:[…], f2:[…], fm:[…]} */
const fx=D=>{document.querySelectorAll('.fx').forEach(x=>{const b=x.querySelector('.fxh'),q=x.querySelector('.fxq'),k=x.dataset.q;let ok=false;const go=v=>{q.hidden=!v;b.setAttribute('aria-expanded',v);x.classList.toggle('on',v);if(v&&!ok){ok=true;quiz(k,D[k])}if(v)q.scrollIntoView({block:'nearest',behavior:'smooth'})};
  b.onclick=()=>go(q.hidden);x.querySelector('.fxb').addEventListener('click',()=>{if(!String(getSelection()))go(q.hidden)})});if(D.fm)quiz('fm',D.fm)};
const timer=(b,c,sec)=>{let t=0,I;$(b).onclick=()=>{clearInterval(I);if(t>0){t=0;$(c).textContent='';$(b).textContent='Start '+sec/60+' minutes';return}t=sec;$(b).textContent='Stop';const f=()=>{$(c).textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');if(t--<=0){clearInterval(I);t=0;$(c).textContent='Time is up';$(b).textContent='Start '+sec/60+' minutes'}};f();I=setInterval(f,1000)}};
/* bấm theo đúng thứ tự */
const order=(id,S,show)=>{const box=$(id),msg=h('p',{'aria-live':'polite',style:'min-height:28px;margin-top:10px'});let n=0;const g=h('div',{class:'ord'},show.map(k=>{const b=h('button',{type:'button',onclick:()=>{if(b.disabled)return;if(k===n){n++;b.className='ok';b.firstChild.textContent=n;b.disabled=true;msg.textContent=n===S.length?'✓ Well done!':'✓ Correct. What is next?'}else{b.className='no';msg.textContent='✗ Not yet. Try again.';setTimeout(()=>{if(!b.disabled)b.className=''},900)}}},h('b',{},''),h('span',{},S[k]));return b}));box.append(g,msg)};
const start=()=>{const T=[...$('stp').children],S=[...document.querySelectorAll('.s')],go=(n,p)=>{S.forEach((x,i)=>x.classList.toggle('on',i===n-1));T.forEach((b,i)=>b.setAttribute('aria-pressed',i===n-1));T[n-1].scrollIntoView({block:'nearest',inline:'center'});scrollTo(0,0);if(p)try{history.replaceState(null,'','#step-'+n)}catch(e){}};
 T.forEach((b,i)=>b.onclick=()=>go(i+1,1));const at=()=>{const n=+location.hash.replace('#step-','');go(n>0&&n<=T.length?n:1)};at();addEventListener('hashchange',at);split()};
const zoom=()=>{let z=1;const R=document.documentElement,s=v=>{z=Math.max(.7,Math.min(1.8,v));R.style.setProperty('--z',z)};document.querySelectorAll('[data-z]').forEach(b=>b.onclick=()=>s(+b.dataset.z?z+ +b.dataset.z:1));const p=$('prt');if(p)p.onclick=()=>window.print()};
window.LOP={quiz,sheet,grid,cards,aime,write,fx,timer,order,start,zoom};zoom();
})();
