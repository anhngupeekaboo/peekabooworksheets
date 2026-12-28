/* OW – bài chuyển từ Wordwall / Liveworksheets cũ, chạy trên PK (peek.js) */
(function(){
const h=PK.h;
const OW=window.OW={};
const sh=(a,seed)=>PK.shuffle(a.slice(),seed);
const say=(t,src)=>{if(src){const a=new Audio(src);a.play().catch(()=>PK.say(t))}else PK.say(t)};
const spk=(t,src)=>h('button',{class:'ow-spk',type:'button','aria-label':'Nghe',onclick:e=>{e.stopPropagation();say(t,src)}},'🔊');
const media=(x)=>{const box=h('div',{class:'ow-med'});if(x.img)box.append(h('img',{src:x.img,alt:x.t||'',loading:'lazy'}));if(x.t)box.append(h('span',{class:'ow-t'},x.t));if(x.aud||x.say)box.append(spk(x.t||'',x.aud));return box};

/* ---------- Flashcards ---------- */
const FC=new URL('../../theme/fc/word.js?v=1',document.currentScript.src).href;
OW.flash=(mount,cards)=>{
 let i=0,back=false,W;
 const card=h('div',{class:'ow-fc',role:'button',tabindex:'0'});
 const cnt=h('span',{class:'cnt'});
 const draw=()=>{const c=cards[i];card.innerHTML='';card.classList.toggle('back',back);
  const f=back?(c.b||c.a):c.a;
  if(f.img)card.append(h('img',{src:f.img,alt:''}));
  card.append(h('div',{class:'ow-fw'},f.t||''));
  if(W&&!back){const x=h('div',{class:'ow-wi'});W.add(x,c.a.t||'',c.b&&c.b.t);card.append(x)}
  if(back&&c.a.t&&c.b&&c.b.t&&c.b.t!==c.a.t)card.append(h('div',{class:'ow-fs'},c.a.t));
  card.append(h('div',{class:'flip'},back?'👆 Bấm để lật lại':'👆 Bấm để lật thẻ'));
  cnt.textContent=(i+1)+' / '+cards.length};
 const speak=()=>{const c=cards[i];say(c.a.t||(c.b&&c.b.t)||'',c.a.aud||(c.b&&c.b.aud))};
 card.onclick=()=>{back=!back;draw();if(back)speak()};
 const go=d=>{i=(i+d+cards.length)%cards.length;back=false;draw();speak()};
 mount.append(card,h('div',{class:'fcbar'},h('button',{class:'btn ghost',type:'button',onclick:()=>go(-1)},'←'),h('button',{class:'btn',type:'button',onclick:speak},'🔊 Nghe'),cnt,h('button',{class:'btn ghost',type:'button',onclick:()=>go(1)},'→')),
  h('div',{class:'fcbar'},h('button',{class:'btn ghost',type:'button',onclick:()=>{cards.sort(()=>Math.random()-.5);i=0;back=false;draw()}},'🔀 Trộn thẻ')));
 draw();
 import(FC).then(m=>m.load()).then(x=>{W=x;draw()});   /* phiên âm và loại từ, xem theme/fc/word.js */
};

/* ---------- generic choice item ---------- */
const choiceItem=(q,opts,a,mount,no,exp)=>{
 const mark=h('span',{class:'mark'});const fb=h('div',{class:'fb',hidden:true});
 const btns=opts.map((o,j)=>{const b=h('button',{class:'opt'+(o.img?' pic':''),type:'button','aria-pressed':'false'});if(o.img)b.append(h('img',{src:o.img,alt:o.t||''}));if(o.t)b.append(h('span',{},o.t));if(!o.img)b.prepend(h('b',{},'ABCDEFGH'[j]));return b});
 const qt=h('div',{class:'qt'},h('span',{class:'qn'},no));const qb=h('div',{class:'ow-q'});
 if(q.img)qb.append(h('img',{class:'ow-qimg',src:q.img,alt:''}));if(q.t)qb.append(h('div',{html:q.t}));if(q.aud||q.say)qb.append(spk(q.say||q.t||'',q.aud));
 qt.append(qb,mark);
 const el=h('div',{class:'q'},qt,h('div',{class:'opts'+(opts.some(o=>o.img)?' pics':'')},btns),fb);mount.append(el);
 let sel=-1;
 const it={ok:false,locked:false,el,answered:()=>sel>=0,correct:()=>sel===a,focus:()=>el.scrollIntoView({behavior:'smooth',block:'center'}),
  mark:ok=>{el.classList.toggle('ok',ok);el.classList.toggle('bad',!ok);mark.className='mark '+(ok?'ok':'bad');mark.textContent=ok?'✓ Đúng':'✗ Sai'},
  lock:b=>{it.locked=b;btns.forEach(x=>x.disabled=b)},
  retry:()=>{sel=-1;btns.forEach(x=>x.setAttribute('aria-pressed','false'));el.classList.remove('bad');mark.textContent=''},
  reveal:()=>{btns.forEach((x,j)=>{x.classList.toggle('right',j===a);x.classList.toggle('wrong',j===sel&&j!==a)});fb.hidden=false;fb.innerHTML='<span class="k">Đáp án: '+(opts[a].t||'ABCDEFGH'[a])+'</span>'+(exp?'<br>'+exp:'')},
  reset:()=>{sel=-1;it.ok=false;it.lock(false);el.className='q';mark.textContent='';fb.hidden=true;btns.forEach(x=>{x.setAttribute('aria-pressed','false');x.classList.remove('right','wrong')})}};
 btns.forEach((b,j)=>b.addEventListener('click',()=>{if(it.locked)return;sel=j;btns.forEach((x,k)=>x.setAttribute('aria-pressed',k===j?'true':'false'));if(opts[j].t&&!opts[j].img&&q.sayOpt)PK.say(opts[j].t)}));
 return it;
};
OW.mcq=(mount,qs,fm)=>{const box=h('div');mount.append(box);const it=qs.map((q,k)=>choiceItem(q.q,q.opts,q.a,box,k+1,q.ex));PK.flow(fm,it);};

/* ---------- Matching (word bank -> slots) ---------- */
OW.match=(mount,pairs,fm,seed)=>{
 const bank=h('div',{class:'wbank'},h('span',{class:'lbl'},'🧩 Word Bank'));const list=h('div',{class:'ow-mlist'});mount.append(bank,list);
 const words=sh([...new Set(pairs.map(p=>p.a.t))],seed);const b=PK.wordBank(bank,words);
 const its=sh(pairs,seed+1).map((p,i)=>{const slot=h('span',{class:'slot'},h('span',{class:'gno'},i+1));const fb=h('div',{class:'fb',hidden:true},h('span',{class:'k'},p.a.t));
  list.append(h('div',{class:'ow-mrow'},slot,media(p.b),fb));return b.slot(slot,[p.a.t],fb)});
 PK.flow(fm,its,{unit:'chỗ',onStage:s=>{if(s==='first')b.unpick()}});
};

/* ---------- Type the answer ---------- */
OW.type=(mount,qs,fm)=>{
 const its=qs.map((q,k)=>{const inp=PK.mkGap(Math.max(6,(q.a[0]||'').length*.7+3));const fb=h('div',{class:'fb',hidden:true});
  const qb=h('div',{class:'ow-q'});if(q.q.img)qb.append(h('img',{class:'ow-qimg',src:q.q.img,alt:''}));if(q.q.t)qb.append(h('div',{html:q.q.t}));if(q.q.aud||q.q.say)qb.append(spk(q.q.say||q.q.t||'',q.q.aud));
  mount.append(h('div',{class:'q'},h('div',{class:'qt'},h('span',{class:'qn'},k+1),qb),h('div',{class:'ow-ans'},'✏️ ',inp),fb));
  return PK.gapItem(inp,{a:q.a},{fb,hintOnRetry:true})});
 PK.flow(fm,its,{unit:'câu'});
};

/* ---------- Unjumble ---------- */
OW.unjumble=(mount,sents,fm,seed)=>{
 const its=sents.map((s,k)=>{const fb=h('div',{class:'fb',hidden:true},h('span',{class:'k'},s));const box=h('div',{class:'ujbox'});
  mount.append(h('div',{class:'q'},h('div',{class:'qt'},h('span',{class:'qn'},k+1),h('div',{},'Sắp xếp thành câu đúng')),box,fb));return PK.unjumble(box,s,fb,seed+k)});
 PK.flow(fm,its,{unit:'câu'});
};

/* ---------- Liveworksheets sheet ---------- */
OW.sheet=(mount,S,fm)=>{
 const W=1000;const wrap=h('div',{class:'ow-sw'});const st=h('div',{class:'ow-sheet',style:'width:'+W+'px;height:'+S.h+'px'});wrap.append(st);mount.append(wrap);
 let y=0;S.pages.forEach(p=>{st.append(h('img',{src:p.src,style:'position:absolute;left:0;top:'+y+'px;width:'+W+'px;height:'+p.h+'px',alt:''}));y+=p.h});
 const fit=()=>{const k=Math.min(1,wrap.clientWidth/W);st.style.transform='scale('+k+')';wrap.style.height=(S.h*k)+'px'};addEventListener('resize',fit);setTimeout(fit,0);
 const pos=(f)=>'top:'+f[1]+'px;left:'+f[2]+'px;height:'+f[3]+'px;width:'+f[4]+'px';
 const its=[];const nos=[];const joins={},drags={},drops=[];
 const base=(el)=>({ok:false,locked:false,el,focus:()=>el.scrollIntoView({behavior:'smooth',block:'center'}),mark:ok=>{el.classList.toggle('ok',ok);el.classList.toggle('bad',!ok)},lock:b=>{}});
 S.f.forEach(f=>{const a=f[0];
  if(/^https?:/.test(a)){const yt=a.match(/(?:youtu\.be\/|v=)([\w-]{11})/);
   if(yt)st.append(h('iframe',{class:'ow-yt',style:pos(f),src:'https://www.youtube-nocookie.com/embed/'+yt[1],allow:'encrypted-media',allowfullscreen:''}));
   else if(/\.mp3/i.test(a))st.append(h('audio',{class:'ow-au',style:pos(f),controls:'',src:a,preload:'none'}));
   else st.append(h('a',{class:'ow-lk',style:pos(f),href:a,target:'_blank',rel:'noopener'},'🔗'));return}
  if(a.startsWith('playmp3:')){st.append(h('audio',{class:'ow-au',style:pos(f),controls:'',preload:'none',src:S.dir+a.slice(8)}));return}
  if(/^(print|link):/.test(a))return;
  if(a.startsWith('select:')||a.startsWith('tick:')){const want=/:yes/i.test(a);const el=h('div',{class:'ow-sel'+(a.startsWith('tick:')?' tick':''),style:pos(f),role:'button',tabindex:'0'});let on=false;
   const it=Object.assign(base(el),{answered:()=>true,correct:()=>on===want,retry:()=>{el.classList.remove('bad')},reveal:()=>{el.classList.toggle('want',want)},reset:()=>{on=false;el.className=el.className.replace(/ (on|ok|bad|want)/g,'');it.locked=false}});
   it.lock=b=>{it.locked=b};el.onclick=()=>{if(it.locked)return;on=!on;el.classList.toggle('on',on)};st.append(el);if(want)its.push(it);else nos.push(el);return}
  if(a.startsWith('choose:')){const ops=a.slice(7).split('/');const ok=ops.findIndex(o=>o.startsWith('*'));const sel=h('select',{class:'ow-ch',style:pos(f)},h('option',{value:''},''),...ops.map((o,j)=>h('option',{value:j},o.replace(/^\*/,''))));st.append(sel);
   its.push(Object.assign(base(sel),{answered:()=>sel.value!=='',correct:()=>+sel.value===ok&&sel.value!=='',lock:b=>{sel.disabled=b},retry:()=>{sel.value='';sel.classList.remove('bad')},reveal:()=>{if(+sel.value!==ok){sel.value=ok;sel.classList.add('shown')}},reset:()=>{sel.value='';sel.className='ow-ch';sel.disabled=false}}));return}
  if(a.startsWith('join:')){const k=a.slice(5);const el=h('div',{class:'ow-jn',style:pos(f)});st.append(el);(joins[k]=joins[k]||[]).push(el);return}
  if(a.startsWith('drag:')){const k=a.slice(5);let yy=0,pg=S.pages[0];for(const p of S.pages){if(f[1]<yy+p.h){pg=p;break}yy+=p.h}const el=h('div',{class:'ow-dg',style:pos(f)+';background-image:url('+pg.src+');background-position:-'+f[2]+'px -'+(f[1]-yy)+'px;background-size:'+W+'px '+pg.h+'px'});el.k=k;el.f=f;st.append(el);(drags[k]=drags[k]||[]).push(el);return}
  if(a.startsWith('drop:')){const el=h('div',{class:'ow-dp',style:pos(f)});el.ks=a.slice(5).split('/');st.append(el);drops.push(el);return}
  // text answer
  const inp=h('input',{class:'gap ow-in',type:'text',autocomplete:'off',autocapitalize:'off',spellcheck:'false',style:pos(f)+';font-size:'+Math.max(12,Math.min(22,f[3]*.62))+'px'});st.append(inp);
  {const g=PK.gapItem(inp,{a:a.split('/').map(s=>s.trim()).filter(Boolean)});g._el=inp;its.push(g)}
 });
 /* join: click 2 points to connect */
 const jk=Object.keys(joins);if(jk.length){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('class','ow-svg');svg.setAttribute('width',W);svg.setAttribute('height',S.h);st.append(svg);
  const all=[].concat(...jk.map(k=>joins[k].map(el=>{el.k=k;return el})));let pick=null;const links=new Map();
  const ctr=el=>[el.offsetLeft+el.offsetWidth/2,el.offsetTop+el.offsetHeight/2];
  const redraw=()=>{svg.innerHTML='';links.forEach((b,a)=>{if(all.indexOf(a)<all.indexOf(b)){const[p,q]=[ctr(a),ctr(b)];const l=document.createElementNS(svg.namespaceURI,'line');l.setAttribute('x1',p[0]);l.setAttribute('y1',p[1]);l.setAttribute('x2',q[0]);l.setAttribute('y2',q[1]);l.setAttribute('class',a.res||'');svg.append(l)}})};
  const unlink=a=>{const b=links.get(a);if(b){links.delete(b);links.delete(a)}};
  all.forEach(el=>el.onclick=()=>{if(el.lk)return;if(!pick){pick=el;el.classList.add('pk');return}if(pick===el){el.classList.remove('pk');pick=null;return}unlink(pick);unlink(el);links.set(pick,el);links.set(el,pick);pick.classList.remove('pk');pick=null;redraw()});
  jk.forEach(k=>{const [a,b]=joins[k];if(!b)return;const el=a;
   its.push({ok:false,locked:false,el,focus:()=>el.scrollIntoView({behavior:'smooth',block:'center'}),answered:()=>true,correct:()=>links.get(a)===b,
    mark:ok=>{a.res=ok?'ok':'bad';a.classList.toggle('bad',!ok);b.classList.toggle('bad',!ok);redraw()},lock:x=>{a.lk=b.lk=x},
    retry:()=>{unlink(a);unlink(b);a.res='';a.classList.remove('bad');b.classList.remove('bad');redraw()},reveal:()=>{unlink(a);unlink(b);links.set(a,b);links.set(b,a);a.res=a.res||'shown';redraw()},
    reset:()=>{unlink(a);unlink(b);a.res='';a.lk=b.lk=false;a.classList.remove('bad');b.classList.remove('bad');redraw()}})});}
 /* drag & drop: click/drag a piece then a box */
 if(drops.length){let pick=null;const pieces=[].concat(...Object.values(drags));
  const home=p=>{p.style.top=p.f[1]+'px';p.style.left=p.f[2]+'px';p.on=null};
  const put=(p,d)=>{pieces.forEach(q=>{if(q.on===d)home(q)});p.on=d;p.style.top=d.offsetTop+(d.offsetHeight-p.offsetHeight)/2+'px';p.style.left=d.offsetLeft+(d.offsetWidth-p.offsetWidth)/2+'px'};
  pieces.forEach(p=>{p.draggable=true;p.onclick=()=>{if(p.lk)return;if(pick)pick.classList.remove('pk');pick=p===pick?null:p;if(pick)p.classList.add('pk')};p.ondragstart=e=>{pick=p;e.dataTransfer.setData('text','x')}});
  drops.forEach(d=>{d.onclick=()=>{if(!pick||d.lk)return;put(pick,d);pick.classList.remove('pk');pick=null};d.ondragover=e=>e.preventDefault();d.ondrop=e=>{e.preventDefault();d.onclick()};
   const got=()=>pieces.find(q=>q.on===d);
   its.push({ok:false,locked:false,el:d,focus:()=>d.scrollIntoView({behavior:'smooth',block:'center'}),answered:()=>!!got(),correct:()=>{const p=got();return !!p&&d.ks.includes(p.k)},
    mark:ok=>{d.classList.toggle('ok',ok);d.classList.toggle('bad',!ok)},lock:x=>{d.lk=x;const p=got();if(p)p.lk=x},
    retry:()=>{const p=got();if(p)home(p);d.classList.remove('bad')},reveal:()=>{if(!got()){const p=pieces.find(q=>d.ks.includes(q.k)&&!q.on);if(p)put(p,d)}},
    reset:()=>{const p=got();if(p){home(p);p.lk=false}d.lk=false;d.classList.remove('ok','bad')}})});}
 const tp=x=>{const e=x._el||x.el;return e&&e.offsetTop||0};its.sort((a,b)=>tp(a)-tp(b));
 PK.flow(fm,its,{unit:'chỗ',allowBlank:true,onStage:s=>{nos.forEach(el=>{if(s==='first')el.classList.remove('on','nobad');})},onCheck:()=>{nos.forEach(el=>el.classList.toggle('nobad',el.classList.contains('on')))}});
};
})();
