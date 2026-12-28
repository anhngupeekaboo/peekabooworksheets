/* Bài tập Peekaboo tự soạn (GRF). Chạy trên peek.js, bank.js.
   G.page([khối, khối...]) – mọi khối trên trang chấm chung một lần Nộp bài.
   Khối: {t:'choice'|'bank'|'type'|'letters'|'order'|'sort'|'match'|'colour'|'cloze'|'cross'|'ws'|'pop'|'read'|'names'|'note'|'audio'|'flash'|'pairs', h:'tiêu đề', ...}
   Tranh: tên file trong grf/pics (không đuôi). "_" trong câu là chỗ trống. */
(function(){
const PK=window.PK,h=PK.h,G=window.G={};
const base=document.currentScript.src.replace(/g\.js.*$/,'');
const COL={red:'#e8413c',blue:'#2f7fe0',green:'#3fa956',yellow:'#ffd21f',orange:'#ff8a1f',pink:'#ff8fbe',purple:'#8a4fc4',brown:'#8d5a33',black:'#26242b',white:'#ffffff',grey:'#9aa0a8'};
const src=n=>base+'pics/'+n+'.webp';
const pic=(n,c)=>{
 if(n[0]==='#'){const k=n.slice(1);return h('span',{class:'g-blob '+(c||''),role:'img','aria-label':'Màu của ô sơn',style:'--c:'+COL[k],html:'<svg viewBox="0 0 120 100"><path d="M60 8c14-2 18 8 30 9 13 1 21 12 18 24-2 9 6 14 3 25-4 13-19 10-28 15-10 6-16 13-29 10-11-2-14-11-25-13C16 76 6 68 9 54c2-9 10-13 11-23C22 16 34 21 43 14 49 10 53 9 60 8Z"/></svg>'})}
 if(n[0]==='*'){const k=+n.slice(1);return h('span',{class:'g-stars '+(c||''),role:'img','aria-label':'Đếm số sao'},Array.from({length:k},()=>h('i',{},'★')))}
 if(n[0]==='@')return h('img',{class:'g-pic g-emo '+(c||''),src:base.replace(/grf\/$/,'')+'theme/fc/i/'+n.slice(1)+'.webp',alt:'',loading:'lazy'});
 if(n[0]==='=')return h('span',{class:'g-num '+(c||'')},n.slice(1));
 const m=n.match(/^(.+)\*(\d+)$/);
 if(m)return h('span',{class:'g-many n'+m[2]+' '+(c||'')},Array.from({length:+m[2]},()=>h('img',{src:src(m[1]),alt:'',loading:'lazy'})));
 return h('img',{class:'g-pic '+(c||''),src:src(n),alt:'',loading:'lazy'})};
G.pic=pic;
const player=new Audio();
const play=f=>{player.src=f;player.play().catch(()=>PK.toast('Chưa phát được bài nghe, bạn bấm lại nhé.'))};
const spk=(x)=>h('button',{class:'g-spk',type:'button','aria-label':'Nghe',onclick:()=>x.au?play('audio/'+x.au+'.mp3'):PK.say(x.say)},'🔊');
let no=0;
/* khung một câu: số, tranh, câu hỏi */
const shell=(box,x,q)=>{const mark=h('span',{class:'mark'}),fb=h('div',{class:'fb',hidden:true}),qb=h('div',{class:'ow-q'});
 if(x.p)qb.append(pic(x.p));if(x.au||x.say)qb.append(spk(x));if(q)qb.append(q);
 const el=h('div',{class:'q'+(x.p||x.au||x.say?'':' np')},h('div',{class:'qt'},h('span',{class:'qn'},++no),qb,mark));box.append(el);
 const bad=ok=>{el.classList.toggle('ok',ok);el.classList.toggle('bad',!ok);mark.className='mark '+(ok?'ok':'bad');mark.textContent=ok?'✓ Đúng':'✗ Sai'};
 return{el,fb,mark:bad,clear:()=>{el.classList.remove('ok','bad');mark.textContent=''},focus:()=>el.scrollIntoView({behavior:'smooth',block:'center'}),show:t=>{fb.innerHTML='<span class="k">Đáp án: '+t+'</span>'+(x.x?'<br>'+x.x:'');fb.hidden=false}}};
const text=t=>h('div',{class:'g-t',html:t.replace('_','<b class="bl"></b>')});
const grid=(m,b,c)=>{const g=h('div',{class:'d4 '+(c||'')+(b.one?' one':'')+(b.three?' three3':'')});m.append(g);return g};
const T={
 note:(m,b)=>{m.append(h('div',{class:'g-note',html:b.html}));return[]},
 audio:(m,b)=>{m.append(h('audio',{controls:'',preload:'none',src:'audio/'+b.f+'.mp3',class:'g-au'}));return[]},
 choice:(m,b)=>{const text_=b.items.every(x=>x.o.every(o=>typeof o==='string'&&o.length<13)),g=grid(m,b,text_?'words':'');
  return b.items.map((x,k)=>{const q=x.q?text(x.q):null,s=shell(g,x,q),bl=q&&q.querySelector('.bl');
   const ord=b.fix?x.o:PK.shuffle(x.o,k*37+no*11+5),key=o=>typeof o==='string'?o:o.p,right=x.a==null?key(x.o[0]):x.a;let sel=null;
   const bs=ord.map((o,j)=>{const B=h('button',{class:'opt'+(o.p?' pic':''),type:'button','aria-pressed':'false'},o.p?pic(o.p):[h('b',{},'ABCD'[j]),h('span',{},o)]);
    if(o.p)B.setAttribute('aria-label','Tranh '+'ABCD'[j]);B.k=key(o);B.onclick=()=>{if(it.locked)return;sel=B;up()};return B});
   const up=()=>{bs.forEach(B=>B.setAttribute('aria-pressed',B===sel));if(bl)bl.textContent=sel?sel.k:''};
   s.el.append(h('div',{class:'opts'+(ord.some(o=>o.p)?' pics'+(ord.length===4?' p4':''):'')+(ord.length===2?' two2':'')},bs),s.fb);
   const it={ok:false,locked:false,el:s.el,answered:()=>!!sel,correct:()=>!!sel&&sel.k===right,focus:s.focus,mark:s.mark,lock:v=>{it.locked=v;bs.forEach(B=>B.disabled=v)},
    retry:()=>{sel=null;up();s.clear()},reveal:()=>{bs.forEach(B=>{B.classList.toggle('right',B.k===right);B.classList.toggle('wrong',B===sel&&B.k!==right)});const i=bs.findIndex(B=>B.k===right);s.show(ord[i].p?'tranh '+'ABCD'[i]:x.q&&x.q.includes('_')?x.q.replace('_','<u>'+right+'</u>'):right)},
    reset:()=>{sel=null;up();s.clear();it.ok=false;it.lock(false);s.fb.hidden=true;bs.forEach(B=>B.classList.remove('right','wrong'))}};return it})},
 type:(m,b)=>{const g=grid(m,b);return b.items.map(x=>{const a=[].concat(x.a),inp=PK.mkGap(Math.max(7,a[0].length*.75+3)),q=h('div',{class:'g-t'}),[l,r]=(x.q||'_').split('_');
   q.append(h('span',{html:l||''}),inp,h('span',{html:r||''}));const s=shell(g,x,q);s.el.append(s.fb);
   const it=PK.gapItem(inp,{a},{hintOnRetry:true}),mk=it.mark,rt=it.retry,rs=it.reset,rv=it.reveal;it.el=s.el;it.mark=ok=>{mk(ok);s.mark(ok)};it.retry=()=>{rt();s.clear()};it.reset=()=>{rs();s.clear();s.fb.hidden=true};it.reveal=()=>{rv();if(x.x)s.show(a[0])};return it})},
 letters:(m,b)=>{const g=grid(m,b);return b.items.map((x,k)=>{const w=x.w,line=h('div',{class:'g-line'}),s=shell(g,x,line),pool=h('div',{class:'ujpool g-let'});let got=[];
   if(x.q)line.before(h('div',{class:'g-hint'},x.q));
   let ord=PK.shuffle([...w].map((_,i)=>i),k*29+w.length*7+3);if(ord.map(i=>w[i]).join('')===w)ord.reverse();
   const bs=ord.filter(i=>w[i]!==' ').map(i=>{const B=h('button',{class:'chip',type:'button',onclick:()=>{if(it.locked||got.includes(B))return;got.push(B);draw()}},w[i]);return B});pool.append(...bs);
   const draw=()=>{line.innerHTML='';let n=0;[...w].forEach(c=>{if(c===' '){line.append(h('span',{class:'sp'}));return}const B=got[n++];line.append(h('button',{class:'g-cell'+(B?' f':''),type:'button','aria-label':B?'Bỏ chữ '+B.textContent:'Ô trống',onclick:()=>{if(it.locked||!B)return;got=got.filter(z=>z!==B);draw()}},B?B.textContent:''))});bs.forEach(B=>B.classList.toggle('used',got.includes(B)))};
   s.el.append(pool,s.fb);const it={ok:false,locked:false,el:s.el,answered:()=>got.length===bs.length,correct:()=>got.map(B=>B.textContent).join('')===w.replace(/ /g,''),focus:s.focus,mark:s.mark,lock:v=>{it.locked=v;bs.forEach(B=>B.disabled=v)},retry:()=>{got=[];draw();s.clear()},reveal:()=>s.show(w),reset:()=>{got=[];draw();s.clear();it.ok=false;it.lock(false);s.fb.hidden=true}};return it})},
 order:(m,b)=>{const g=grid(m,b);return b.items.map((x,k)=>{const s=shell(g,x,x.q?text(x.q):null),u=h('div',{class:'ujbox'});s.el.append(u,s.fb);const it=PK.unjumble(u,x.s,null,k*53+7),mk=it.mark,rt=it.retry,rs=it.reset;it.el=s.el;it.mark=ok=>{mk(ok);s.mark(ok)};it.retry=()=>{rt();s.clear()};it.reveal=()=>s.show(x.s);it.reset=()=>{rs();s.clear();s.fb.hidden=true};it.reset();return it})},
 bank:(m,b)=>{const bk=h('div',{class:'wbank'},h('span',{class:'lbl'},'🧩 Word Bank'));m.append(bk);const B=PK.wordBank(bk,b.words),g=b.text?h('div',{class:'g-text'}):grid(m,b);if(b.text)m.append(g);
  const slot=()=>h('span',{class:'slot'});let its;
  if(b.text){its=[];b.text.forEach(l=>{const p=h('p');l.split(/(\[[^\]]+\])/).forEach(z=>{const a=z.match(/^\[(.+)\]$/);if(!a){p.append(h('span',{html:z}));return}const e=slot(),fb=h('span',{class:'fb g-ifb',hidden:true},h('span',{class:'k'},a[1]));e.append(h('span',{class:'gno'},++no));p.append(e,fb);its.push(B.slot(e,a[1].split('/'),fb))});g.append(p)})}
  else its=b.items.map(x=>{const q=h('div',{class:'g-t'}),[l,r]=(x.q||'_').split('_'),e=slot();q.append(h('span',{html:l||''}),e,h('span',{html:r||''}));const s=shell(g,x,q);s.el.append(s.fb);const it=B.slot(e,[].concat(x.a),s.fb),mk=it.mark,rt=it.retry,rs=it.reset,rv=it.reveal;it.el=s.el;it.mark=ok=>{mk(ok);s.mark(ok)};it.retry=()=>{rt();s.clear()};it.reset=()=>{rs();s.clear();s.fb.hidden=true};it.reveal=()=>{rv();s.show([].concat(x.a)[0])};return it});
  its.unpick=B.unpick;return its},
 match:(m,b)=>T.bank(m,{words:PK.shuffle(b.pairs.map(p=>p[1]),9),three:1,items:PK.shuffle(b.pairs,4).map(p=>/^[#*=@]|^[a-z0-9-]+(\*\d+)?$/.test(p[0])&&!b.txt?{p:p[0],a:p[1]}:{q:p[0]+'<br>_',a:p[1]})}),
 sort:(m,b)=>{const pool=h('div',{class:'wbank g-pool'}),row=h('div',{class:'g-bins',style:'--n:'+b.groups.length});m.append(pool,row);let pk=null;
  const bins=b.groups.map((t,i)=>{const d=h('div',{class:'g-bin',role:'button',tabindex:'0'},h('strong',{},t),h('div',{class:'in'}));d.i=i;const go=()=>{if(!pk)return;pk.at=i;d.lastChild.append(pk.c);un()};d.onclick=go;d.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}};d.ondragover=e=>e.preventDefault();d.ondrop=e=>{e.preventDefault();go()};row.append(d);return d});
  const un=()=>{if(pk)pk.c.classList.remove('picked');pk=null;bins.forEach(d=>d.classList.remove('target'))};
  return PK.shuffle(b.items,b.items.length*7+1).map(([w,i,lab])=>{const c=h('button',{class:'chip'+(lab?' g-pc':''),type:'button',draggable:'true'},lab?[pic(w),lab]:w);
   const it={ok:false,locked:false,at:null,c,el:c,answered:()=>it.at!=null,correct:()=>it.at===i,focus:()=>c.scrollIntoView({behavior:'smooth',block:'center'}),mark:ok=>{c.classList.toggle('g-ok',ok);c.classList.toggle('g-bad',!ok)},lock:v=>{it.locked=v},retry:()=>{it.at=null;pool.append(c);c.classList.remove('g-bad')},reveal:()=>{if(!it.ok){bins[i].lastChild.append(c);c.classList.remove('g-bad');c.classList.add('g-fix')}},reset:()=>{un();it.at=null;it.ok=false;it.locked=false;pool.append(c);c.classList.remove('g-ok','g-bad','g-fix')}};
   const pick=()=>{if(it.locked)return;const same=pk===it;un();if(same)return;pk=it;c.classList.add('picked');bins.forEach(d=>d.classList.add('target'))};c.onclick=e=>{e.stopPropagation();if(pk&&it.at!=null&&pk!==it&&!it.locked){bins[it.at].click();return}pick()};c.ondragstart=e=>{un();pick();if(e.dataTransfer)e.dataTransfer.setData('text','x')};pool.append(c);return it})},
 read:(m,b)=>{const g=h('div',{class:'r2 g-read'}),l=h('div',{class:'r2x'}),r=h('div',{class:'g-side'});if(b.p)l.append(pic(b.p,'wide'));l.append(h('div',{class:'g-pass',html:b.html||''}));g.append(l,r);m.append(g);const its=[];b.parts.forEach(q=>its.push(...block(r,Object.assign({one:1},q))));return its},
 colour:(m,b)=>{const pal=h('div',{class:'g-pal'}),wrap=h('div',{class:'g-svg',html:b.svg});let cur=null;b.cols.forEach(c=>pal.append(h('button',{class:'g-dot',type:'button','aria-label':c,style:'--c:'+COL[c],onclick:e=>{cur=c;[...pal.children].forEach(z=>z.classList.toggle('on',z===e.currentTarget))}},h('span',{},c))));m.append(pal,wrap);
  return b.items.map(x=>{++no;const e=wrap.querySelector('[data-k="'+x.k+'"]'),bd=h('span');let c=null;const paint=z=>e.style.setProperty('--f',z?COL[z]:'#fff');e.setAttribute('tabindex','0');e.setAttribute('role','button');e.setAttribute('aria-label',x.k);
   const go=()=>{if(it.locked)return;if(!cur){PK.toast('Chọn một màu trước nhé!');return}c=cur;paint(c)};e.addEventListener('click',go);e.addEventListener('keydown',v=>{if(v.key==='Enter')go()});
   const it={ok:false,locked:false,el:e,answered:()=>!!c,correct:()=>c===x.a,focus:()=>wrap.scrollIntoView({behavior:'smooth',block:'center'}),mark:ok=>{e.classList.toggle('g-cok',ok);e.classList.toggle('g-cbad',!ok)},lock:v=>it.locked=v,retry:()=>{c=null;paint();e.classList.remove('g-cbad')},reveal:()=>{paint(x.a);e.classList.remove('g-cbad');e.classList.add('g-cok')},reset:()=>{c=null;paint();it.ok=false;it.locked=false;e.classList.remove('g-cok','g-cbad')}};return it})},
 /* gõ từ vào đoạn văn: [đáp án|đáp án khác]; gợi ý trong ngoặc đơn viết ngay sau */
 cloze:(m,b)=>{const g=h('div',{class:'g-text'});m.append(g);const its=[];b.text.forEach(l=>{const p=h('p');l.split(/(\[[^\]]+\])/).forEach(z=>{const a=z.match(/^\[(.+)\]$/);if(!a){p.append(h('span',{html:z}));return}const w=a[1].split('|'),inp=PK.mkGap(Math.max(5,w[0].length*.7+2.4));p.append(h('span',{class:'gno'},++no),inp);its.push(PK.gapItem(inp,{a:w},{hintOnRetry:true}))});g.append(p)});return its},
 /* ô chữ: words [[từ, gợi ý, tranh?]...]; tự xếp ô, mỗi từ là một câu */
 cross:(m,b)=>{const P=[],G={},key=(x,y)=>x+','+y;const fit=(w,x,y,d)=>{let c=0;for(let i=-1;i<=w.length;i++){const X=x+(d?0:i),Y=y+(d?i:0),v=G[key(X,Y)];if(i<0||i===w.length){if(v)return -1;continue}if(v){if(v.c!==w[i]||v.d.includes(d))return -1;c++}else if(d?(G[key(X-1,Y)]||G[key(X+1,Y)]):(G[key(X,Y-1)]||G[key(X,Y+1)]))return -1}return c};
  const put=(k,x,y,d)=>{const w=b.words[k][0],cs=[];[...w].forEach((c,i)=>{const q=key(x+(d?0:i),y+(d?i:0));(G[q]=G[q]||{c,d:[]}).d.push(d);cs.push(q)});P.push({k,x,y,d,cs})};
  const size=(w,x,y,d)=>{let a=[x,x+(d?0:w.length-1)],e=[y,y+(d?w.length-1:0)];Object.keys(G).forEach(q=>{const [u,v]=q.split(',').map(Number);a.push(u);e.push(v)});const W=Math.max(...a)-Math.min(...a)+1,H=Math.max(...e)-Math.min(...e)+1;return W>11?9999:W*H+Math.abs(W-H)*2};
  let left=b.words.map((_,i)=>i).sort((p,q)=>b.words[q][0].length-b.words[p][0].length);put(left.shift(),0,0,0);
  while(left.length){let best=null;for(const k of left){const w=b.words[k][0];Object.keys(G).forEach(q=>{const [X,Y]=q.split(',').map(Number);[...w].forEach((c,i)=>{if(c===G[q].c)[0,1].forEach(d=>{const x=X-(d?0:i),y=Y-(d?i:0);if(fit(w,x,y,d)>0){const s=size(w,x,y,d);if(!best||s<best[0])best=[s,k,x,y,d]}})})})}
   if(!best){const k=left[0],ys=Object.keys(G).map(q=>+q.split(',')[1]),xs=Object.keys(G).map(q=>+q.split(',')[0]);best=[0,k,Math.min(...xs),Math.max(...ys)+2,0]}put(best[1],best[2],best[3],best[4]);left=left.filter(k=>k!==best[1])}
  const xs=Object.keys(G).map(q=>+q.split(',')[0]),ys=Object.keys(G).map(q=>+q.split(',')[1]),x0=Math.min(...xs),y0=Math.min(...ys),W=Math.max(...xs)-x0+1,H=Math.max(...ys)-y0+1;
  P.sort((a,c)=>a.y-c.y||a.x-c.x);const at={};let n=0;P.forEach(p=>{p.n=at[p.cs[0]]=at[p.cs[0]]||++n});
  const bd=h('div',{class:'g-cw',style:'--w:'+W}),cl=h('div',{class:'g-clue'});m.append(h('div',{class:'g-cwx'},bd,cl));let act=null;const inp={};
  const sel=p=>{act=p;Object.values(inp).forEach(i=>i.parentNode.classList.remove('on'));p.cs.forEach(q=>inp[q].parentNode.classList.add('on'));P.forEach(z=>z.c.classList.toggle('on',z===p))};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const q=key(x+x0,y+y0);if(!G[q]){bd.append(h('i'));continue}const i=h('input',{maxlength:'2',autocomplete:'off',autocapitalize:'off',spellcheck:'false','aria-label':'Ô chữ hàng '+(y+1)+' cột '+(x+1)});inp[q]=i;const own=P.filter(p=>p.cs.includes(q));
   i.onfocus=()=>{if(!own.includes(act))sel(own[0]);i.select()};i.onclick=()=>{if(own.length>1&&i._t){sel(own[(own.indexOf(act)+1)%own.length])}i._t=1};i.onblur=()=>{i._t=0};
   i.oninput=()=>{i.value=(i.value.slice(-1)||'').toLowerCase();if(i.value&&act){const j=act.cs[act.cs.indexOf(q)+1];if(j&&!inp[j].disabled)inp[j].focus()}};i.onkeydown=e=>{if(e.key==='Backspace'&&!i.value&&act){const j=act.cs[act.cs.indexOf(q)-1];if(j){e.preventDefault();inp[j].focus();if(!inp[j].disabled)inp[j].value=''}}};
   bd.append(h('label',{},at[q]?h('small',{},at[q]):'',i))}
  const val=p=>p.cs.map(q=>inp[q].value).join(''),W_=p=>b.words[p.k][0];const its=[];
  [0,1].forEach(d=>{const u=P.filter(p=>p.d===d);if(!u.length)return;cl.append(h('h4',{},d?'⬇ Down':'➡ Across'));u.forEach(p=>{const mk=h('b',{class:'g-m'});p.c=h('button',{class:'g-cl',type:'button',onclick:()=>{sel(p);inp[p.cs[0]].focus()}},h('b',{},p.n),b.words[p.k][2]?pic(b.words[p.k][2]):'',h('span',{},b.words[p.k][1]+' ('+W_(p).length+')'),mk);cl.append(p.c);
   const it={ok:false,locked:false,el:p.c,p,answered:()=>p.cs.every(q=>inp[q].value),correct:()=>val(p)===W_(p),focus:()=>p.c.scrollIntoView({behavior:'smooth',block:'center'}),mark:ok=>{p.c.classList.toggle('ok',ok);p.c.classList.toggle('bad',!ok);mk.textContent=ok?'✓':'✗'},lock:v=>{it.locked=v;p.cs.forEach(q=>{inp[q].disabled=its.some(z=>z.p.cs.includes(q)&&z.locked)})},
    retry:()=>{p.cs.forEach(q=>{if(!its.some(z=>z!==it&&z.ok&&z.p.cs.includes(q)))inp[q].value=''});p.c.classList.remove('bad');mk.textContent=''},reveal:()=>{p.cs.forEach((q,i)=>inp[q].value=W_(p)[i]);if(!it.ok)mk.textContent=W_(p)},reset:()=>{it.ok=false;it.locked=false;p.cs.forEach(q=>{inp[q].value='';inp[q].disabled=false});p.c.classList.remove('ok','bad');mk.textContent=''}};its.push(it)})});return its},
 /* nối tên với người trong tranh (Movers Listening Part 1): img, people [[x%, y%]...], ex [tên, số người], names {tên: số người, hoặc null = tên thừa}, thứ tự names chia đôi: nửa trên, nửa dưới */
 names:(m,b)=>{const all=[b.ex[0],...Object.keys(b.names)],cut=Math.ceil(all.length/2),W=h('div',{class:'g-nm'}),im=h('div',{class:'g-nmp'},h('img',{src:src(b.img),alt:b.alt||''})),NS='http://www.w3.org/2000/svg',sv=document.createElementNS(NS,'svg'),L={},chip={};let cur=null;
  const row=a=>h('div',{class:'g-nmr'},a.map(n=>{const c=chip[n]=h('button',{class:'chip',type:'button','aria-pressed':'false'},n);c.onclick=()=>{if(L[n].locked)return;cur=cur===n?null:n;paint()};return c}));
  all.forEach(n=>L[n]={at:null,cls:'',locked:false});L[b.ex[0]]={at:b.ex[1],cls:'ex',locked:true};
  const dots=b.people.map((q,i)=>{const d=h('button',{class:'g-nmd',type:'button','aria-label':'Người số '+(i+1),style:'left:'+q[0]+'%;top:'+q[1]+'%'});d.onclick=()=>{if(!cur){PK.toast('Bấm một tên trước, rồi bấm vào người trong tranh.');return}Object.values(L).forEach(z=>{if(z.at===i&&!z.locked)z.at=null});if(Object.values(L).some(z=>z.at===i))return;L[cur].at=i;L[cur].cls='';cur=null;paint()};im.append(d);return d});
  const paint=()=>{const R=W.getBoundingClientRect();sv.innerHTML='';sv.setAttribute('viewBox','0 0 '+R.width+' '+R.height);W.classList.toggle('pick',!!cur);all.forEach((n,i)=>{const z=L[n],c=chip[n];c.setAttribute('aria-pressed',cur===n);c.classList.toggle('picked',cur===n);c.classList.toggle('used',z.at!=null);if(z.at==null)return;const a=c.getBoundingClientRect(),d=dots[z.at].getBoundingClientRect(),l=document.createElementNS(NS,'line'),o=document.createElementNS(NS,'circle'),x=d.left+d.width/2-R.left,y=d.top+d.height/2-R.top;l.setAttribute('x1',a.left+a.width/2-R.left);l.setAttribute('y1',(i<cut?a.bottom:a.top)-R.top);l.setAttribute('x2',x);l.setAttribute('y2',y);o.setAttribute('cx',x);o.setAttribute('cy',y);o.setAttribute('r',5);[l,o].forEach(e=>{e.setAttribute('class',z.cls);sv.append(e)})})};
  W.append(row(all.slice(0,cut)),im,row(all.slice(cut)),sv);m.append(W);new ResizeObserver(paint).observe(W);im.firstChild.onload=paint;
  const fb=h('div',{class:'fb',hidden:true});m.append(fb);
  return Object.keys(b.names).filter(n=>b.names[n]!=null).map(n=>{++no;const z=L[n],want=b.names[n],it={ok:false,locked:false,el:chip[n],answered:()=>z.at!=null,correct:()=>z.at===want,focus:()=>W.scrollIntoView({behavior:'smooth',block:'center'}),mark:ok=>{z.cls=ok?'ok':'bad';chip[n].classList.toggle('g-ok',ok);paint()},lock:v=>{it.locked=z.locked=v;paint()},retry:()=>{z.at=null;z.cls='';paint()},reveal:()=>{const was=it.ok;z.at=want;z.cls=was?'ok':'shown';fb.hidden=false;fb.innerHTML='<span class="k">Đường nối màu xanh là đáp án đúng.</span>';paint()},reset:()=>{it.ok=false;it.locked=z.locked=false;z.at=null;z.cls='';chip[n].classList.remove('g-ok');fb.hidden=true;paint()}};return it})},
 /* tìm từ ẩn: words [[từ, tranh?]...]; không chấm điểm */
 ws:(m,b)=>{const N=b.size||10,L=b.words.map(w=>w[0]).sort((a,c)=>c.length-a.length);let s=b.seed||7;const R=n=>(s=(s*1103515245+12345)&0x7fffffff)%n;let g;
  for(let t=0;t<200;t++){g={};let ok=1;for(const w of L){let done=0;for(let k=0;k<80&&!done;k++){const d=R(2),x=R(d?N:N-w.length+1),y=R(d?N-w.length+1:N);if([...w].every((c,i)=>{const v=g[(x+(d?0:i))+','+(y+(d?i:0))];return !v||v===c})){[...w].forEach((c,i)=>g[(x+(d?0:i))+','+(y+(d?i:0))]=c);done=1}}if(!done){ok=0;break}}if(ok)break}
  const bd=h('div',{class:'g-ws',style:'--w:'+N}),ls=h('div',{class:'g-wl'}),ms=h('p',{class:'msg'},'Bấm chữ đầu rồi bấm chữ cuối của từ.');const C={},tag={};let a=null,n=0;b.words.forEach(([w,p])=>{tag[w]=h('span',{},p?pic(p):'',h('b',{},w));ls.append(tag[w])});
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const c=h('button',{type:'button'},g[x+','+y]||'abcdefghijklmnoprstuwy'[R(22)]);C[x+','+y]=c;c.onclick=()=>{if(!a){a=[x,y];c.classList.add('sel');return}const [u,v]=a;a=null;C[u+','+v].classList.remove('sel');if(u!==x&&v!==y||u===x&&v===y)return;const q=[];for(let i=Math.min(u,x);i<=Math.max(u,x);i++)for(let j=Math.min(v,y);j<=Math.max(v,y);j++)q.push(C[i+','+j]);const w=q.map(e=>e.textContent).join('');if(tag[w]){if(!tag[w].classList.contains('g-ok')){tag[w].classList.add('g-ok');q.forEach(e=>e.classList.add('g-ok'));PK.say(w);ms.textContent=++n===b.words.length?'🎉 Tìm đủ '+n+' từ rồi!':'Tìm được '+n+' / '+b.words.length+' từ.'}}else ms.textContent='Chưa đúng, thử lại nhé.'};bd.append(c)}
  m.append(h('div',{class:'g-cwx'},bd,ls),ms);return[]},
 /* bắn bóng bay: items [[từ, 1 nếu phải bắn]...]; không chấm điểm */
 pop:(m,b)=>{const g=h('div',{class:'g-pop'}),ms=h('p',{class:'msg'}),all=b.items.filter(x=>x[1]).length,cs=['#ff9fbd','#8fd0ff','#ffd84d','#9fe0b4','#ffb870','#cdb6ff'];
  const start=()=>{g.innerHTML='';let n=0,bad=0;ms.textContent=b.q;PK.shuffle(b.items,(Date.now()%997)+3).forEach(([w,k],i)=>{const B=h('button',{class:'g-bal',type:'button',style:'--c:'+cs[i%6]+';--d:'+(i%5)*.35+'s'},w);B.onclick=()=>{if(B.off)return;if(k){B.off=1;B.classList.add('pop');PK.say(w);ms.textContent=++n===all?'🎉 Bắn hết '+n+' quả rồi!'+(bad?'':' Không sai quả nào!'):'Bụp! Còn '+(all-n)+' quả.'}else{bad++;B.classList.add('no');setTimeout(()=>B.classList.remove('no'),500);ms.textContent='Quả này không phải đâu, thử quả khác nhé.'}};g.append(B)})};
  m.append(g,ms,h('div',{class:'fcbar'},h('button',{class:'btn ghost',type:'button',onclick:start},'🔀 Chơi lại')));start();return[]},
 /* không chấm điểm */
 flash:(m,b)=>{let i=0,back=0,W;const c=h('button',{class:'g-card',type:'button'}),n=h('span',{class:'cnt'}),d=()=>{const [p,w,vi]=b.cards[i];c.innerHTML='';if(back){const f=h('div',{class:'g-wi'});if(W)W.add(f,w,vi);c.append(h('strong',{},w),f,h('span',{},vi||''))}else c.append(pic(p));n.textContent=(i+1)+' / '+b.cards.length},go=k=>{i=(i+k+b.cards.length)%b.cards.length;back=0;d()};
  c.onclick=()=>{back=!back;d();if(back)PK.say(b.cards[i][1])};m.append(c,h('div',{class:'fcbar'},h('button',{class:'btn ghost',type:'button','aria-label':'Thẻ trước',onclick:()=>go(-1)},'←'),h('button',{class:'btn',type:'button',onclick:()=>PK.say(b.cards[i][1])},'🔊 Nghe'),n,h('button',{class:'btn ghost',type:'button','aria-label':'Thẻ sau',onclick:()=>go(1)},'→')));d();import(FC).then(x=>x.load()).then(x=>{W=x;d()});return[]},
 pairs:(m,b)=>{const g=h('div',{class:'g-mem'}),ms=h('p',{class:'msg'});let o=[],n=0;const all=[];b.cards.forEach(([p,w],i)=>all.push([i,p,0],[i,w,1]));
  const start=()=>{g.innerHTML='';o=[];n=0;ms.textContent='Lật hai thẻ để tìm tranh và từ giống nhau.';PK.shuffle(all).forEach(([i,v,t])=>{const c=h('button',{class:'g-mc',type:'button','aria-label':'Thẻ úp'},'?');c.onclick=()=>{if(c.up||o.length>1)return;c.up=1;c.classList.add('up');c.innerHTML='';c.append(t?h('strong',{},v):pic(v));if(t)PK.say(v);o.push([i,c]);if(o.length===2){const [[a,x],[z,y]]=o;if(a===z){[x,y].forEach(e=>e.classList.add('g-ok'));o=[];if(++n===b.cards.length)ms.textContent='🎉 Tìm đủ '+n+' cặp rồi!'}else setTimeout(()=>{[x,y].forEach(e=>{e.up=0;e.classList.remove('up');e.textContent='?'});o=[]},900)}};g.append(c)})};
  m.append(g,ms,h('div',{class:'fcbar'},h('button',{class:'btn ghost',type:'button',onclick:start},'🔀 Chơi lại')));start();return[]}
};
const block=(m,b)=>{if(b.h)m.append(h('h3',{class:'g-h'},b.h));const w=h('div',{class:'g-b'});m.append(w);if(b.au)w.append(h('audio',{controls:'',preload:'none',src:'audio/'+b.au+'.mp3',class:'g-au'}));return T[b.t](w,b)};
/* phiên âm và loại từ dưới từ, xem theme/fc/word.js */
const FC=new URL('../theme/fc/word.js?v=1',document.currentScript.src).href;
G.page=bs=>{G.data=bs;const m=document.getElementById('m'),un=[];no=0;const its=[];bs.forEach(b=>{const r=block(m,b);if(r.unpick)un.push(r.unpick);its.push(...r)});
 if(its.length)PK.flow(document.getElementById('fm'),its,{unit:'câu',onStage:()=>un.forEach(f=>f())})};
})();
