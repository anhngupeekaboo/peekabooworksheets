/* IELTS 4.0–5.5: khối thêm cho trang bài. Dùng cùng peek.js, bank.js */
(function(){
const $$=(s,r=document)=>[...r.querySelectorAll(s)],I=window.I45={};
/* tìm chỗ gắn thanh điểm và chạy các khối trên trang */
I.gaps=(id,opt)=>{const box=document.getElementById(id),it=$$('input.gap',box).map(i=>PK.gapItem(i,{a:i.dataset.a.split('|'),ex:1},{fb:i.closest('.q')&&i.closest('.q').querySelector('.fb')}));PK.flow(document.getElementById(id+'f'),it,Object.assign({unit:'gaps'},opt));return it};
I.mcq=(id,data)=>PK.flow(document.getElementById(id+'f'),PK.mcq(document.getElementById(id),data));
I.bank=(id,words)=>{const b=PK.wordBank(document.getElementById(id+'b'),words);PK.flow(document.getElementById(id+'f'),$$('#'+id+' .slot').map(s=>b.slot(s,[s.dataset.a],s.parentElement.querySelector('.fb'))),{unit:'gaps',onStage:s=>{if(s==='first')b.unpick()}})};
/* một bài gồm nhiều kiểu câu: q.opts trắc nghiệm, q.g điền từ, q.u xếp từ thành câu */
const h=PK.h;
I.set=(id,qs,opt)=>{const box=document.getElementById(id);
 const it=qs.map((d,k)=>{
  if(d.opts)return PK.mcq(box,[d],k+1)[0];
  const fb=h('div',{class:'fb',lang:'vi',hidden:true,html:(d.u?'<span class="k">'+d.u+'</span><br>':'')+d.ex}),q=h('div',{class:'q'},h('div',{class:'qt'},h('span',{class:'qn'},k+1),h('div',{html:d.g||'Put the words in order.'})));
  box.append(q);
  if(d.u){const b=h('div');q.append(b,fb);return PK.unjumble(b,d.u,fb,17+k*31)}
  q.append(fb);const i=q.querySelector('input');return PK.gapItem(i,{a:i.dataset.a.split('|'),ex:1},{fb});
 });
 PK.flow(document.getElementById(id+'f'),it,Object.assign({unit:'questions'},opt));return it};
/* Multiple-choice cloze: chọn đáp án thì từ hiện vào chỗ trống trong bài; bấm chỗ trống thì tới câu hỏi */
I.mcz=(id,qs)=>{const box=document.getElementById(id),tx=document.getElementById(id+'t'),pane=tx.parentElement;I.set(id,qs);const Q=[...box.children],G=$$('.mg',tx);
 const paint=()=>G.forEach((g,k)=>{const q=Q[k],fin=q.classList.contains('final'),p=q.querySelector(fin?'.opt.right span':'.opt[aria-pressed="true"] span');g.lastChild.textContent=p?p.textContent:'';g.className='mg'+(fin||q.classList.contains('ok')?' ok':q.classList.contains('bad')?' bad':p?' on':'')});
 const see=g=>{const r=g.getBoundingClientRect(),b=pane.getBoundingClientRect();if(r.top<b.top+4||r.bottom>b.bottom-4)pane.scrollTop+=r.top-b.top-pane.clientHeight/2};
 Q.forEach((q,k)=>q.addEventListener('click',()=>{setTimeout(paint);see(G[k])}));
 document.getElementById(id+'f').addEventListener('click',()=>setTimeout(paint,40));
 G.forEach((g,k)=>g.onclick=()=>{Q[k].scrollIntoView({behavior:'smooth',block:'center'})})};
/* ô công thức: bấm để mở bài riêng của công thức đó, xong thì ô hiện điểm */
I.drill=(id,sets)=>{const root=document.getElementById(id),cards=$$('.fmc',root),wrap=root.querySelector('.pans');
 const open=j=>{cards.forEach((c,i)=>{const on=i===j&&c.getAttribute('aria-expanded')!=='true';c.setAttribute('aria-expanded',on);document.getElementById(c.dataset.p).hidden=!on;if(i===j){if(wrap)wrap.hidden=!on;if(on)setTimeout(()=>(wrap||document.getElementById(c.dataset.p)).scrollIntoView({behavior:'smooth',block:'start'}),30)}})};
 sets.forEach((qs,j)=>{const c=cards[j],p=document.getElementById(c.dataset.p),go=c.querySelector('.go'),dt=p.querySelector('.dt');
  const it=I.set(id+'q'+j,qs),qe=[...document.getElementById(id+'q'+j).children];
  const ds=it.map((x,k)=>{const b=h('button',{type:'button','aria-label':'Question '+(k+1),onclick:()=>qe[k].scrollIntoView({behavior:'smooth',block:'center'})},k+1);dt.append(b);return b});
  let last='';
  const paint=()=>{const n=it.filter(x=>x.answered()).length,lk=it.every(x=>x.locked);ds.forEach((b,k)=>{b.className=it[k].locked?(it[k].ok?'ok':'bad'):it[k].answered()?'d':''});
   go.className='go'+(lk?' ok':'');go.textContent=lk&&last?'✔ Done · '+last:n?'▼ In progress · '+n+'/'+it.length:'▶ Practise '+it.length+' questions'};
  document.addEventListener('pk:score',e=>{if(p.contains(e.detail.el)){last=e.detail.score+'/'+e.detail.total;setTimeout(paint)}});
  ['click','input'].forEach(ev=>p.addEventListener(ev,()=>setTimeout(paint)));
  c.onclick=()=>open(j)})};
/* phần viết: đề đứng yên, nhiều đoạn, nộp sang trang của cô (app/track.js nhận sự kiện pk:write) */
I.write=(id,mn)=>{const sp=document.getElementById(id),ft=sp.nextElementSibling,T=$$('textarea.wr',sp),tabs=$$('.st3 button',sp),pg=$$('.stp1',sp),c=sp.querySelector('.wc'),bar=sp.querySelector('.wbar i'),m=sp.querySelector('.model'),bm=ft.querySelector('[data-m]'),bs=ft.querySelector('[data-s]'),st=ft.querySelector('.sent');
 const ex=PK.flows?PK.flows.push(ft)-1:null,key='i45w:'+location.pathname+id;
 const cnt=x=>(x.value.match(/[A-Za-z0-9’'%.,]*[A-Za-z0-9%]/g)||[]).length,all=()=>T.reduce((a,x)=>a+cnt(x),0);
 const u=()=>{const k=all();c.textContent=k+' / '+mn+' words'+(k>=mn?' ✔ Well done!':'');bar.style.width=Math.min(100,k/mn*100)+'%';T.forEach((x,i)=>{const p=x.nextElementSibling,n=+p.dataset.n,v=cnt(x);p.textContent=T.length>1?v+' / '+n+' words':'';tabs[i]&&tabs[i].classList.toggle('d',v>=n)})};
 try{(JSON.parse(sessionStorage.getItem(key))||[]).forEach((v,i)=>T[i]&&(T[i].value=v))}catch(e){}
 T.forEach(x=>x.addEventListener('input',()=>{u();st.textContent='';try{sessionStorage.setItem(key,JSON.stringify(T.map(y=>y.value)))}catch(e){}}));u();
 tabs.forEach((b,i)=>b.onclick=()=>{tabs.forEach((y,j)=>y.setAttribute('aria-selected',i===j));pg.forEach((y,j)=>y.hidden=i!==j);T[i].focus()});
 const few=()=>all()<Math.ceil(mn/2);
 bm.onclick=()=>{if(m.hidden&&few()){PK.toast('Write your own answer first, then look at the sample.');return}m.hidden=!m.hidden;bm.textContent=m.hidden?'👀 Sample answer':'🙈 Hide the sample';if(!m.hidden)m.scrollIntoView({behavior:'smooth',block:'nearest'})};
 bs.onclick=()=>{if(few()){PK.toast('Write at least '+Math.ceil(mn/2)+' words before you submit.');return}
  const d={ex,text:T.map(x=>x.value.trim()).filter(Boolean).join('\n\n'),words:all(),done:(ok,msg)=>{st.textContent=(ok?'✔ ':'⚠ ')+msg;bs.disabled=false;if(ok)bs.textContent='✔ Submit again'}};
  bs.disabled=true;if(document.dispatchEvent(new CustomEvent('pk:write',{detail:d,cancelable:true})))d.done(false,'Not sent. Log in as a student to send your writing.')}};
/* bài thi thử: cộng số câu đúng lần đầu của các phần, đổi ra band ước lượng (theo thang 40 câu) */
const BT={L:[[39,9],[37,8.5],[35,8],[32,7.5],[30,7],[26,6.5],[23,6],[18,5.5],[16,5],[13,4.5],[10,4],[8,3.5],[6,3]],R:[[39,9],[37,8.5],[35,8],[33,7.5],[30,7],[27,6.5],[23,6],[19,5.5],[15,5],[13,4.5],[10,4],[8,3.5],[6,3]]};
I.band=(k,day,part,all)=>{const box=document.getElementById('band'),key='i45b:'+day+k,N=all.reduce((a,x)=>a+x[1],0),cut=BT[k].map(([m,b])=>[Math.ceil(m*N/40),b]).filter((r,i,a)=>!i||r[0]!==a[i-1][0]);let S={};try{S=JSON.parse(localStorage.getItem(key))||{}}catch(e){}
 const draw=()=>{const got=all.filter(x=>S[x[0]]!=null),s=got.reduce((a,x)=>a+S[x[0]],0),full=got.length===all.length,hit=full?cut.find(r=>s>=r[0]):null;
  box.querySelector('.bdp').innerHTML=all.map(x=>'<li><span>'+x[2]+'</span><b>'+(S[x[0]]!=null?S[x[0]]+'/'+x[1]:'–')+'</b></li>').join('')+'<li class="t"><span>Total</span><b>'+s+'/'+N+'</b></li>';
  box.querySelector('.bdr').innerHTML=full?'Your '+(k==='L'?'Listening':'Reading')+' band is about <b>'+(hit?hit[1].toFixed(1):'below 3.0')+'</b>':'Finish the other '+(all.length-got.length>1?'parts':'part')+' to see your band.';
  box.querySelector('.bdt').innerHTML='<tr><th>Correct answers</th>'+cut.map((r,i)=>'<td'+(hit===r?' class="on"':'')+'>'+(i?(cut[i-1][0]-1>r[0]?r[0]+'–'+(cut[i-1][0]-1):r[0]):(r[0]<N?r[0]+'–'+N:N))+'</td>').join('')+'</tr><tr><th>Band</th>'+cut.map(r=>'<td'+(hit===r?' class="on"':'')+'>'+r[1].toFixed(1)+'</td>').join('')+'</tr>'};
 const main=document.getElementById('rf');document.addEventListener('pk:score',e=>{if(e.detail.el===main&&e.detail.stage==='first'){S[part]=e.detail.score;try{localStorage.setItem(key,JSON.stringify(S))}catch(x){}draw();box.hidden=false}});draw()};
/* nghe một lần: không tua, nghe hết thì khóa máy nghe cho tới khi xem đáp án */
I.once=()=>{const a=document.querySelector('audio.once'),ts=document.getElementById('ts');if(!a)return;let mx=0,lock=true;const n=document.createElement('p');n.className='on1 on2';n.hidden=true;n.textContent='✅ You have listened once. Check your answers and tap Submit. The audio opens again after you see the answers.';a.parentNode.appendChild(n);
 a.addEventListener('timeupdate',()=>{if(!a.seeking&&a.currentTime>mx)mx=a.currentTime});
 a.addEventListener('seeking',()=>{if(lock&&Math.abs(a.currentTime-mx)>1.5)a.currentTime=mx});
 a.addEventListener('ended',()=>{if(lock){a.hidden=true;n.hidden=false}});
 if(ts)new MutationObserver(()=>{if(!ts.hidden){lock=false;a.hidden=false;n.hidden=true}}).observe(ts,{attributes:true,attributeFilter:['hidden']})};
I.timer=(id,mins)=>{const b=document.getElementById(id),o=b.querySelector('output');let h,left;const show=()=>{o.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')};
 const run=(s)=>{clearInterval(h);b.classList.remove('end');left=s;show();const end=Date.now()+s*1000;h=setInterval(()=>{left=Math.max(0,Math.round((end-Date.now())/1000));show();if(!left){clearInterval(h);b.classList.add('end');PK.toast('⏰ Time is up!')}},250)};
 $$('button[data-s]',b).forEach(x=>x.onclick=()=>run(+x.dataset.s));b.querySelector('[data-x]').onclick=()=>{clearInterval(h);left=mins*60;b.classList.remove('end');show()};left=mins*60;show()};
document.addEventListener('DOMContentLoaded',()=>{
 $$('.up button').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
 $$('.t4').forEach(t=>{const sh=(r,b)=>{const on=r.hidden;r.hidden=!on;b.setAttribute('aria-expanded',on);b.textContent=on?'🙈 Hide':'👀 Sample answer'};
  $$('tbody [data-show]',t).forEach(b=>b.onclick=()=>sh(b.closest('tr').nextElementSibling,b));
  const bar=t.closest('.tw4').nextElementSibling;if(bar&&bar.matches('.abar')){const b=bar.querySelector('[data-show]');b.onclick=()=>sh(t.querySelector('.mod'),b)}
  $$('td li',t).forEach(l=>l.onclick=()=>l.classList.toggle('pick'))});
 $$('[data-play]').forEach(s=>s.onclick=()=>PK.play(s.dataset.play));
 $$('.pinh').forEach(b=>b.onclick=()=>{const on=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',on);b.nextElementSibling.classList.toggle('shut',!on);b.querySelector('i').textContent=on?'▲':'▼'});
 const zb=document.querySelector('.zbar');if(zb){const z=()=>document.documentElement.style.setProperty('--zb',zb.offsetHeight+'px');new ResizeObserver(z).observe(zb);z()}
 $$('.sp').forEach(box=>{const g=box.querySelector('.spg');let on=false;
  g.addEventListener('pointerdown',e=>{on=true;g.setPointerCapture(e.pointerId);e.preventDefault()});
  const set=f=>box.style.setProperty('--s',Math.max(.2,Math.min(.8,f)));
  g.addEventListener('pointermove',e=>{if(!on)return;const r=box.getBoundingClientRect(),w=getComputedStyle(box).flexDirection==='row';set(w?(e.clientX-r.left)/r.width:(e.clientY-r.top)/r.height)});
  g.addEventListener('keydown',e=>{const d={ArrowLeft:-.05,ArrowUp:-.05,ArrowRight:.05,ArrowDown:.05}[e.key];if(d){e.preventDefault();set((parseFloat(getComputedStyle(box).getPropertyValue('--s'))||.5)+d)}});
  ['pointerup','pointercancel'].forEach(n=>g.addEventListener(n,()=>on=false));
  const bar=box.nextElementSibling,top=document.querySelector('.zbar'),fit=()=>box.style.setProperty('--off',(top.offsetHeight+bar.offsetHeight+24)+'px'),ro=new ResizeObserver(fit);[top,bar].forEach(x=>ro.observe(x));fit()});
 $$('.tf').forEach(t=>{const i=t.querySelector('input'),b=$$('button',t),u=()=>b.forEach(x=>x.classList.toggle('on',x.dataset.v===i.value));
  b.forEach(x=>x.onclick=()=>{if(i.disabled)return;i.value=x.dataset.v;i.dispatchEvent(new Event('input',{bubbles:true}));u()});
  new MutationObserver(()=>{b.forEach(x=>x.disabled=i.disabled);u()}).observe(i,{attributes:true})});
 $$('.no').forEach(b=>b.onclick=()=>{const sp=b.closest('.sp');if(!sp||!sp.classList.contains('fin'))return;const v=sp.querySelector('.ev[data-q="'+b.dataset.q+'"]'),a=sp.querySelector('.spa');if(!v)return;$$('.ev',sp).forEach(x=>x.classList.remove('hot'));v.classList.add('hot');a.scrollTo({top:a.scrollTop+v.getBoundingClientRect().top-a.getBoundingClientRect().top-60,behavior:'smooth'})});
});
/* Formula bank: bấm một công thức để hiện câu mẫu; lọc Task 1 / Task 2; nút hiện hết câu mẫu */
I.fbank=id=>{const r=document.getElementById(id);if(!r)return;r.addEventListener('click',e=>{const b=e.target.closest('.fbr'),c=e.target.closest('[data-t]'),a=e.target.closest('[data-all]');
 if(b)b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true');
 if(c){$$('[data-t]',r).forEach(x=>x.setAttribute('aria-pressed',x===c));$$('.fbu',r).forEach(u=>u.hidden=c.dataset.t!=='0'&&u.dataset.k!==c.dataset.t)}
 if(a){const on=a.getAttribute('aria-pressed')!=='true';a.setAttribute('aria-pressed',on);$$('.fbr',r).forEach(x=>x.setAttribute('aria-expanded',on));if(on)$$('.fbu',r).forEach(u=>u.open=true);a.textContent=on?'🙈 Hide the examples':'👀 Show all the examples'}})};
})();
