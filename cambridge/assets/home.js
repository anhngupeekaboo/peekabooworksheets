/* home.js – start page of each Cambridge level: parts and full tests as pictures children want to tap.
   Loaded after exam.js; the numbers come from the progress saved on this device. */
(()=>{
const h=PK.h,M='../../theme/boo/';
const T={
 starters:{l1:['🔗','Match the names'],l2:['✏️','Names and numbers'],l3:['✅','Tick the picture'],l4:['🎨','Listen and colour'],rw1:['✔️','Tick or cross'],rw2:['👍','Yes or no'],rw3:['🔤','Spell the word'],rw4:['🧩','Fill the gaps'],rw5:['📖','Picture story']},
 movers:{l1:['🔗','Match the names'],l2:['✏️','Write the notes'],l3:['🧩','Match the pictures'],l4:['✅','Tick the picture'],l5:['🎨','Colour and write'],rw1:['💡','Guess the word'],rw2:['💬','Finish the chat'],rw3:['📖','Story gaps'],rw4:['🔤','Choose the word'],rw5:['🏴‍☠️','Read the story'],rw6:['🖼️','Talk about a picture']},
 flyers:{l1:['🔗','Match the names'],l2:['✏️','Write the notes'],l3:['🧩','Match the pictures'],l4:['✅','Tick the picture'],l5:['🎨','Colour and write'],rw1:['💡','Guess the word'],rw2:['💬','Finish the chat'],rw3:['📖','Story gaps'],rw4:['🔤','Choose the word'],rw5:['🏴‍☠️','Read the story'],rw6:['📔','Fill the diary'],rw7:['🖍️','Write a story']},
 ket:{l1:['🖼️','Choose the picture'],l2:['📝','Fill the notes'],l3:['💬','One conversation'],l4:['🎧','Five short talks'],l5:['🧩','Match them up'],r1:['🪧','Signs and notes'],r2:['👥','Who says it?'],r3:['📰','Read an article'],r4:['🔤','Choose the word'],r5:['✏️','One word only'],w6:['✉️','Write an email'],w7:['🖍️','Write a story'],s1:['💬','Answer the examiner'],s2:['👥','Talk together']},
 pet:{l1:['🖼️','Choose the picture'],l2:['🎧','Six short talks'],l3:['📝','Fill the notes'],l4:['🎙️','An interview'],r1:['🪧','Signs and notes'],r2:['👥','Match the people'],r3:['📰','Read an article'],r4:['🧩','Missing sentences'],r5:['🔤','Choose the word'],r6:['✏️','One word only'],w1:['✉️','Write an email'],w2:['🖍️','Article or story'],s1:['💬','Answer the examiner'],s2:['🖼️','Talk about a picture'],s3:['👥','Talk together'],s4:['🎙️','Discuss your ideas']},
 fce:{r1:['🔤','Choose the word'],r2:['✏️','One word only'],r3:['💡','Word formation'],r4:['🧩','Key words'],r5:['📰','Read a long text'],r6:['📖','Missing sentences'],r7:['👥','Who says it?'],w1:['✉️','Write an essay'],w2:['🖍️','Choose your task'],l1:['🎧','Eight short talks'],l2:['📝','Complete the notes'],l3:['🔗','Match the speakers'],l4:['🎙️','An interview'],s1:['💬','Answer the examiner'],s2:['🖼️','Compare two pictures'],s3:['👥','Talk together'],s4:['🎙️','Discuss your ideas']}};
/* Boo theo dạng bài: lấy từ biểu tượng của part */
const BOO={'🔗':'match','✏️':'write','✅':'tick','🎨':'colour','✔️':'tick','👍':'wink','🔤':'spell','🧩':'match','📖':'read','💡':'idea','💬':'chat','🏴‍☠️':'pirate','🖼️':'photo','📔':'plan','🖍️':'write','📝':'quiz','🎧':'listen','🪧':'sign','👥':'pairs','📰':'news','✉️':'mail','🎙️':'speak'};
const face=t=>BOO[meta(t)[0]]||'cute';
const lv=()=>(location.pathname.match(/cambridge\/([a-z]+)\//)||[])[1]||'starters';
const total=t=>+((/(\d+) bài/.exec(t.sub||'')||[])[1]||0);
const pct=(k,n)=>n?Math.min(100,Math.round(k/n*100)):0;
const stars=(k,n)=>{const p=pct(k,n);const s=k?(p>=100?3:p>=40?2:1):0;return h('span',{class:'hs','aria-label':s+'/3 stars'},...[1,2,3].map(i=>h('i',{class:i<=s?'on':''},'★')))};
const img=n=>h('img',{class:'hm',src:M+n+'.png',alt:'',width:'200',height:'180',loading:'lazy'});
const short=t=>t.title.replace('Listening ','').replace('Reading & Writing ','').replace('Reading & Use of English ','').replace('R&W ','').replace(/^(Reading|Writing|Speaking) /,'');
const isL=t=>/^l\d/.test(t.id);
const skill=t=>isL(t)?'Listening':/^w\d/.test(t.id)?'Writing':/^s\d/.test(t.id)?'Speaking':/^r\d/.test(t.id)?(lv()==='fce'?'Reading & Use of English':'Reading'):'Reading & Writing';
const SK={'Listening':'🎧','Reading':'📖','Writing':'✍️','Speaking':'🗣️','Reading & Writing':'📖','Reading & Use of English':'📖'};
const meta=t=>(T[lv()]||{})[t.id]||['⭐',''];
const num=t=>(t.title.match(/\d+/)||[''])[0];
const groups=ps=>[...new Set(ps.map(skill))].map(s=>[s,ps.filter(t=>skill(t)===s)]);
const VIEW={};

/* A – colour cards with a face */
VIEW.cards=(root,o,parts,fulls)=>{let k=0;
 groups(parts).forEach(([s,ps])=>{root.append(h('h3',{class:'hh'},SK[s]+' '+s));
  root.append(h('div',{class:'hc'},...ps.map(t=>{const d=o.done(t),n=total(t),i=k++;return h('a',{class:'hcard c'+i%6,href:'#/t/'+t.id},h('b',{class:'hi'},meta(t)[0]),img(face(t)),h('strong',{},short(t)),h('em',{},meta(t)[1]),h('span',{class:'hb'},h('u',{style:'width:'+pct(d,n)+'%'})),h('small',{},d+'/'+n))})))});
 if(fulls.length){root.append(h('h3',{class:'hh'},'🏆 Full tests'));
  root.append(h('div',{class:'hf'},...fulls.map((t,i)=>h('a',{class:'hball c'+i%6+(o.done(t)?' ok':''),href:'#/t/'+t.id,title:t.title},num(t)))))}};

/* B – adventure path */
VIEW.path=(root,o,parts,fulls)=>{
 const next=parts.find(t=>o.done(t)<total(t))||parts[0];let k=0;
 groups(parts).forEach(([s,ps],g)=>{const w=h('section',{class:'hw w'+g},h('h3',{class:'hwh'},h('span',{},'World '+(g+1)),SK[s]+' '+s));
  ps.forEach((t,i)=>{const d=o.done(t),n=total(t),pos=[0,1,2,1][i%4];const me=t===next;
   w.append(h('a',{class:'hn p'+pos+(d?' go':'')+(me?' me':''),href:'#/t/'+t.id,style:'--p:'+pct(d,n)+'%'},me?img('cheer'):'',h('b',{},h('i',{},meta(t)[0])),h('span',{class:'hnt'},h('strong',{},short(t)),h('em',{},meta(t)[1]),stars(d,n))));k++});
  root.append(w)});
 if(fulls.length){const w=h('section',{class:'hw w9'},h('h3',{class:'hwh'},h('span',{},'Final'),'🏆 Full tests'));
  w.append(h('div',{class:'hchest'},...fulls.map(t=>h('a',{class:o.done(t)?'ok':'',href:'#/t/'+t.id,title:t.title},h('i',{},o.done(t)?'🏆':'🎁'),num(t)))));root.append(w)}};

/* C – today's mission + shelves to swipe */
VIEW.mission=(root,o,parts,fulls)=>{
 const open=parts.filter(t=>o.done(t)<total(t));const st=open.filter(t=>o.done(t));const t=st[0]||open[0]||parts[0];const d=o.done(t),n=total(t);
 const all=parts.reduce((a,x)=>a+o.done(x),0);
 root.append(h('a',{class:'hq',href:'#/t/'+t.id},h('div',{},h('small',{},"🚀 Today's mission"),h('strong',{},t.title),h('em',{},meta(t)[0]+' '+meta(t)[1]),h('span',{class:'hgo'},d?'Play on ▶':'Start ▶')),img('fighting')));
 root.append(h('div',{class:'hst'},h('span',{},h('b',{},'🔥 '+all),'practices done'),h('span',{},h('b',{},'⭐ '+parts.filter(x=>o.done(x)>=total(x)).length+'/'+parts.length),'parts finished'),h('span',{},h('b',{},'🏆 '+fulls.filter(o.done).length+'/'+fulls.length),'full tests')));
 let k=0;groups(parts).forEach(([s,ps])=>{root.append(h('h3',{class:'hh'},SK[s]+' '+s));
  root.append(h('div',{class:'hsh'},...ps.map(x=>{const a=o.done(x),b=total(x),i=k++;return h('a',{class:'hp c'+i%6,href:'#/t/'+x.id},h('span',{class:'hr',style:'--p:'+pct(a,b)+'%'},h('i',{},meta(x)[0])),h('strong',{},short(x)),h('em',{},meta(x)[1]),h('small',{},a+'/'+b))})))});
 if(fulls.length){root.append(h('h3',{class:'hh'},'🏆 Full tests'));root.append(h('div',{class:'hsh tk'},...fulls.map((x,i)=>h('a',{class:'ht c'+i%6,href:'#/t/'+x.id},h('small',{},'TEST'),h('b',{},num(x)),h('em',{},o.done(x)?'✓ Done':'Play')))))}};

/* D – sticker album: every part is a character; it gets its colours as the practices are done */
VIEW.album=(root,o,parts,fulls)=>{let k=0;const got=parts.filter(t=>o.done(t)).length;
 root.append(h('div',{class:'hah'},img('stars'),h('div',{},h('strong',{},'My sticker album'),h('em',{},got+'/'+parts.length+' stickers · '+fulls.filter(o.done).length+'/'+fulls.length+' trophies'))));
 groups(parts).forEach(([s,ps],g)=>{const w=h('section',{class:'hal'},h('h3',{},SK[s]+' '+s));
  w.append(h('div',{class:'hag'},...ps.map(t=>{const d=o.done(t),n=total(t),i=k++;const im=img(face(t));im.style.filter=d?'':'grayscale(1) opacity(.35)';
   return h('a',{class:'has c'+i%6+(d?' got':''),href:'#/t/'+t.id},h('span',{class:'hap'},im,h('i',{},meta(t)[0])),h('strong',{},short(t)),h('em',{},meta(t)[1]),stars(d,n))})));root.append(w)});
 if(fulls.length){const w=h('section',{class:'hal'},h('h3',{},'🏆 Trophies · Full tests'));
  w.append(h('div',{class:'hat'},...fulls.map(t=>h('a',{class:o.done(t)?'ok':'',href:'#/t/'+t.id,title:t.title},h('i',{},'🏆'),num(t)))));root.append(w)}};

/* E – space trip: planets and a rocket */
VIEW.space=(root,o,parts,fulls)=>{const next=parts.find(t=>o.done(t)<total(t))||parts[0];let k=0;
 groups(parts).forEach(([s,ps],g)=>{root.append(h('h3',{class:'hsk'},SK[s]+' '+s));
  root.append(h('div',{class:'hsp'},...ps.map(t=>{const d=o.done(t),n=total(t),i=k++;
   return h('a',{class:'hpl c'+i%6+(i%3==1?' ring':'')+(t===next?' me':''),href:'#/t/'+t.id},h('b',{},h('i',{},meta(t)[0]),t===next?h('u',{},'🚀'):''),h('strong',{},short(t)),h('em',{},meta(t)[1]),h('span',{class:'hfu'},h('u',{style:'width:'+pct(d,n)+'%'})),h('small',{},d+'/'+n))})))});
 if(fulls.length){root.append(h('h3',{class:'hsk'},'🌟 Full tests'));root.append(h('div',{class:'hst2'},...fulls.map(t=>h('a',{class:o.done(t)?'ok':'',href:'#/t/'+t.id,title:t.title},num(t)))))}};

/* F – lucky wheel: spin to get a part, or tap one below */
VIEW.wheel=(root,o,parts,fulls)=>{const N=parts.length,A=360/N;const col=['#ff8fab','#5bb8f5','#ffc93c','#6fcf7f','#a98bf0','#ff9f5a'];
 const cl=i=>N%6===1&&i===N-1?col[3]:col[i%6];
 const wh=h('div',{class:'hwl',style:'background:conic-gradient('+parts.map((t,i)=>cl(i)+' '+i*A+'deg '+(i+1)*A+'deg').join(',')+')'},...parts.map((t,i)=>h('span',{style:'transform:rotate('+(i+.5)*A+'deg)'},h('i',{},meta(t)[0]))));
 const out=h('div',{class:'hwo','aria-live':'polite'},h('em',{},'Spin the wheel to get your practice!'));
 const go=h('button',{type:'button',class:'hws'},'SPIN');let rot=0,busy=false;
 go.onclick=()=>{if(busy)return;busy=true;const open=parts.filter(t=>o.done(t)<total(t)),pool=open.length?open:parts;const t=pool[Math.floor(Math.random()*pool.length)],i=parts.indexOf(t);
  const to=360-(i+.5)*A;rot+=1440+((to-rot%360)+360)%360;wh.style.transform='rotate('+rot+'deg)';out.replaceChildren(h('em',{},'…'));
  setTimeout(()=>{busy=false;out.replaceChildren(h('a',{class:'hwg',href:'#/t/'+t.id},h('i',{},meta(t)[0]),h('span',{},h('strong',{},t.title),h('em',{},meta(t)[1])),h('b',{},'Play ▶')))},matchMedia('(prefers-reduced-motion:reduce)').matches?50:3100)};
 root.append(h('div',{class:'hwr'},h('div',{class:'hwb'},wh,go),h('div',{class:'hwm'},img('hearteyes'),out)));
 let k=0;groups(parts).forEach(([s,ps])=>{root.append(h('h3',{class:'hh'},SK[s]+' '+s));
  root.append(h('div',{class:'hwp'},...ps.map(t=>{const d=o.done(t),n=total(t),i=k++;return h('a',{href:'#/t/'+t.id,style:'--w:'+cl(i)},h('i',{},meta(t)[0]),h('strong',{},short(t)),h('em',{},meta(t)[1]),h('small',{},d+'/'+n))})))});
 if(fulls.length){root.append(h('h3',{class:'hh'},'🎟️ Full tests'));root.append(h('div',{class:'hf'},...fulls.map((t,i)=>h('a',{class:'hball c'+i%6+(o.done(t)?' ok':''),href:'#/t/'+t.id,title:t.title},num(t)))))}};

/* G – bookshelf: every part is a book, full tests are the thin books on the bottom shelves */
VIEW.shelf=(root,o,parts,fulls)=>{let k=0;const next=parts.find(t=>o.done(t)<total(t))||parts[0];
 groups(parts).forEach(([s,ps])=>{root.append(h('h3',{class:'hbk'},SK[s]+' '+s));
  root.append(h('div',{class:'hbs'},...ps.map(t=>{const d=o.done(t),n=total(t),i=k++;
   return h('a',{class:'hbo c'+i%6,href:'#/t/'+t.id},t===next?h('b',{class:'hbm'},'Read next'):'',h('span',{class:'hbc'},h('small',{},short(t)),h('i',{},meta(t)[0]),h('strong',{},meta(t)[1])),h('em',{},d>=n?'★ Finished':d+' / '+n))})))});
 if(fulls.length){root.append(h('h3',{class:'hbk'},'🏆 Full tests'));
  root.append(h('div',{class:'hbs th'},...fulls.map((t,i)=>h('a',{class:'hsn c'+i%6+(o.done(t)?' ok':''),href:'#/t/'+t.id,title:t.title,style:'--h:'+[104,92,110,98,88,106,95][i%7]+'px'},h('span',{},num(t)),o.done(t)?h('i',{},'★'):''))))}};

/* H – comic page: panels, bursts and speech bubbles */
VIEW.comic=(root,o,parts,fulls)=>{let k=0;const F=['cool','surprised','idea','fighting','music','glasses','hearteyes','thinking','laugh','wink','stars','cheer'];
 groups(parts).forEach(([s,ps])=>{root.append(h('h3',{class:'hcm'},h('span',{},s+'!')));
  root.append(h('div',{class:'hcg n'+ps.length},...ps.map((t,j)=>{const d=o.done(t),n=total(t),i=k++;const big=j===0||(ps.length%2===0&&j===ps.length-1);
   return h('a',{class:'hcp c'+i%6+(big?' big':''),href:'#/t/'+t.id},h('b',{},short(t)),img(F[i%F.length]),h('q',{},meta(t)[1]+'!'),h('small',{},d?(d>=n?'DONE!':d+'/'+n):'NEW'))})))});
 if(fulls.length){root.append(h('h3',{class:'hcm'},h('span',{},'Full tests!')));
  root.append(h('div',{class:'hcf'},...fulls.map((t,i)=>h('a',{class:o.done(t)?'ok':'',href:'#/t/'+t.id,title:t.title},num(t)))))}};

/* I – Peekaboo town: every part is a shop; its windows light up as the practices are done */
VIEW.town=(root,o,parts,fulls)=>{let k=0;const next=parts.find(t=>o.done(t)<total(t))||parts[0];
 groups(parts).forEach(([s,ps],g)=>{const w=h('section',{class:'htw t'+g},h('h3',{},SK[s]+' '+s+' Street'));
  w.append(h('div',{class:'hts'},...ps.map(t=>{const d=o.done(t),n=total(t),i=k++;const lit=d?Math.max(1,Math.round(pct(d,n)/100*6)):0;
   return h('a',{class:'hth c'+i%6+' r'+i%3,href:'#/t/'+t.id},t===next?img('cheer'):'',h('span',{class:'hro'}),h('span',{class:'hbd'},h('span',{class:'hsg'},short(t)),h('span',{class:'hwi'},...[1,2,3,4,5,6].map(x=>h('i',{class:x<=lit?'on':''}))),h('span',{class:'haw'}),h('span',{class:'hdo'},h('i',{},meta(t)[0]))),h('em',{},meta(t)[1]),h('small',{},d+'/'+n))})));root.append(w)});
 if(fulls.length){const w=h('section',{class:'htw t9'},h('h3',{},'🏆 Test Tower'));w.append(h('div',{class:'htt'},...fulls.map(t=>h('a',{class:o.done(t)?'ok':'',href:'#/t/'+t.id,title:t.title},num(t)))));root.append(w)}};

/* J – train: Peekaboo drives, every part is a wagon, one train per skill in one row (swipe on a phone) */
const engine=c=>{const d=h('div',{class:'hen',style:'--e:'+c[0]+';--f:'+c[1]});
 d.innerHTML='<svg viewBox="0 0 250 214" role="img" aria-label="Peekaboo drives the train"><g class="hsm" fill="#fff"><circle cx="58" cy="46" r="10"/><circle cx="58" cy="46" r="10"/><circle cx="58" cy="46" r="10"/></g>'
 +'<path d="M42 62h32l-5 14v28H47V76z" fill="#2b2f4a"/><path d="M130 100H48a30 30 0 0 0-30 30v40h112z" fill="var(--e)" stroke="var(--f)" stroke-width="4"/><path d="M78 100v70M104 100v70" stroke="#ffd20a" stroke-width="5"/><circle cx="34" cy="128" r="10" fill="#ffd20a" stroke="#fff" stroke-width="3"/><path d="M18 164L2 188h40v-24z" fill="#2b2f4a"/>'
 +'<rect x="116" y="26" width="124" height="146" rx="8" fill="var(--e)" stroke="var(--f)" stroke-width="4"/><rect x="127" y="36" width="102" height="96" rx="10" fill="#e6f6ff" stroke="var(--f)" stroke-width="3"/>'
 +'<clipPath id="hcab"><rect x="128" y="24" width="100" height="107" rx="9"/></clipPath><g clip-path="url(#hcab)"><image href="'+M+'cute.png" x="112" y="34" width="134" height="121"/></g>'
 +'<path d="M142 63q-2-27 35-27t35 27q-35-9-70 0z" fill="#32469d"/><path d="M140 65q37-13 74 0l2 7q-39-13-78 0z" fill="#22264a"/><circle cx="177" cy="49" r="6.5" fill="#ffd20a"/>'
 +'<g fill="none" stroke="#2b2f4a" stroke-width="6"><circle cx="177" cy="142" r="23"/><path d="M155 142h44M177 142v22"/></g><circle cx="177" cy="142" r="6" fill="#ffd20a"/>'
 +'<rect x="106" y="14" width="144" height="16" rx="8" fill="var(--f)"/><rect x="18" y="166" width="224" height="14" rx="5" fill="#2b2f4a"/>'
 +[[58,18],[104,18],[186,26]].map(([x,r])=>'<g class="hwt"><circle cx="'+x+'" cy="'+(208-r)+'" r="'+(r-2)+'" fill="#3b3f58" stroke="#aab0cf" stroke-width="5"/><path d="M'+(x-r+5)+' '+(208-r)+'h'+(2*r-10)+'M'+x+' '+(213-2*r)+'v'+(2*r-10)+'" stroke="#aab0cf" stroke-width="3"/><circle cx="'+x+'" cy="'+(208-r)+'" r="5" fill="#ffd20a"/></g>').join('')+'</svg>';return d};
/* data-gr: số gr nhiều nhất Boo ăn được ở ô đó, mỗi bài 10gr (assign/mon-boo.js vẽ món ăn theo số này). Part viết đoạn văn không tự chấm nên không có đồ ăn */
const VIET={flyers:['rw7'],ket:['w6','w7'],pet:['w1','w2'],fce:['w1','w2']};const viet=t=>(VIET[lv()]||[]).includes(t.id);
VIEW.train=(root,o,parts,fulls)=>{let k=0;const next=parts.find(t=>o.done(t)<total(t))||parts[0];const CO=[['#e8405f','#a81f42'],['#2f8fe0','#1c5f9e'],['#35a75a','#1f7039']];
 groups(parts).forEach(([s,ps],g)=>{const w=h('section',{class:'htr r'+g},h('h3',{},SK[s]+' '+s+' Express'));
  const row=h('div',{class:'htl',tabindex:'0','aria-label':s+' parts'},engine(CO[g%3]),
   ...ps.map(t=>{const d=o.done(t),n=total(t),i=k++;
    return h('a',{class:'hwa c'+i%6+(t===next?' me':''),href:'#/t/'+t.id,...(viet(t)?{}:{'data-gr':total(t)*10})},t===next?h('span',{class:'hnx'},'Next stop'):'',h('span',{class:'hbx'},h('strong',{},short(t)),h('span',{class:'hvi'},h('i',{},meta(t)[0])),h('em',{},meta(t)[1]),h('span',{class:'hcg2'},h('u',{style:'width:'+pct(d,n)+'%'})),h('small',{},d+'/'+n)),h('span',{class:'hwh2'},h('i'),h('i')))}));
  w.append(row);root.append(w);
  /* on a small screen bring the next wagon into view */
  requestAnimationFrame(()=>{const m=row.querySelector('.me');if(m&&m.offsetLeft+m.offsetWidth>row.clientWidth)row.scrollLeft=m.offsetLeft-(row.clientWidth-m.offsetWidth)/2})});
 if(fulls.length){const w=h('section',{class:'htr r9'},h('h3',{},'🎫 Full test tickets'));w.append(h('div',{class:'htk'},...fulls.map(t=>h('a',{class:o.done(t)?'ok':'',href:'#/t/'+t.id,title:t.title,'data-gr':parts.filter(x=>!viet(x)).length*10},h('small',{},'TEST'),h('b',{},num(t))))));root.append(w)}};

/* K – ocean: bubbles that fill with water, deeper and deeper */
VIEW.ocean=(root,o,parts,fulls)=>{let k=0;const next=parts.find(t=>o.done(t)<total(t))||parts[0];const FI=['🐠','🐙','🐢','🐬','🦀','🐡'];
 groups(parts).forEach(([s,ps],g)=>{root.append(h('h3',{class:'hoh'},h('span',{},SK[s]+' '+s),h('i',{},FI[g%6]+' '+FI[(g+3)%6])));
  root.append(h('div',{class:'hoc'},...ps.map(t=>{const d=o.done(t),n=total(t),i=k++;
   return h('a',{class:'hob'+(t===next?' me':''),href:'#/t/'+t.id},h('span',{class:'hbu',style:'--p:'+(d?Math.max(12,pct(d,n)):0)+'%'},h('u'),h('i',{},meta(t)[0]),t===next?img('cool'):''),h('strong',{},short(t)),h('em',{},meta(t)[1]),h('small',{},d>=n?'⭐ Full!':d+'/'+n))})))});
 if(fulls.length){root.append(h('h3',{class:'hoh'},h('span',{},'💎 Treasure tests')));
  root.append(h('div',{class:'hop'},...fulls.map(t=>h('a',{class:o.done(t)?'ok':'',href:'#/t/'+t.id,title:t.title},num(t)))))}};

/* L – arcade: dark screen, neon stages, energy bars */
VIEW.arcade=(root,o,parts,fulls)=>{let k=0;const next=parts.find(t=>o.done(t)<total(t))||parts[0];const all=parts.reduce((a,x)=>a+o.done(x),0);
 root.append(h('div',{class:'hud'},h('span',{},h('small',{},'SCORE'),h('b',{},String(all*100).padStart(6,'0'))),h('span',{},h('small',{},'CLEARED'),h('b',{},parts.filter(x=>o.done(x)>=total(x)).length+'/'+parts.length)),h('a',{href:'#/t/'+next.id},'▶ '+(all?'CONTINUE':'START'))));
 groups(parts).forEach(([s,ps],g)=>{root.append(h('h3',{class:'hzh'},h('small',{},'WORLD '+(g+1)),s));
  root.append(h('div',{class:'hzg'},...ps.map((t,j)=>{const d=o.done(t),n=total(t),i=k++;const on=d?Math.max(1,Math.round(pct(d,n)/10)):0;
   return h('a',{class:'hzc z'+i%5+(t===next?' me':''),href:'#/t/'+t.id},h('span',{class:'hzt'},h('strong',{},short(t)),d>=n?h('b',{},'CLEAR'):''),h('i',{},meta(t)[0]),h('em',{},meta(t)[1]),h('span',{class:'hzb'},...Array.from({length:10},(_,x)=>h('u',{class:x<on?'on':''}))),h('small',{},d+'/'+n))})))});
 if(fulls.length){root.append(h('h3',{class:'hzh'},h('small',{},'BOSS LEVEL'),'Full tests'));
  root.append(h('div',{class:'hzf'},...fulls.map(t=>h('a',{class:o.done(t)?'ok':'',href:'#/t/'+t.id,title:t.title},num(t)))))}};

/* M – clean app: one progress ring, tabs, simple rows */
VIEW.app=(root,o,parts,fulls)=>{const next=parts.find(t=>o.done(t)&&o.done(t)<total(t))||parts.find(t=>o.done(t)<total(t))||parts[0];
 const all=parts.reduce((a,x)=>a+Math.min(o.done(x),total(x)),0),sum=parts.reduce((a,x)=>a+total(x),0);
 const ring=(p,c,...x)=>h('span',{class:'hri',style:'--p:'+p+'%;--k:'+c},h('span',{},...x));
 root.append(h('div',{class:'hap1'},ring(pct(all,sum),'#ffd20a',h('b',{},String(all)),h('small',{},'done')),h('div',{},h('small',{},all?'Keep going':'Start here'),h('strong',{},next.title),h('em',{},meta(next)[1]),h('a',{href:'#/t/'+next.id},all?'Continue':'Start')),img(all?'cheer':'wink')));
 const tabs=groups(parts).map(([s,ps])=>[s,()=>h('div',{class:'hrw'},...ps.map(t=>{const d=o.done(t),n=total(t);const c={Listening:'#2f8fe0',Reading:'#8a5be0','Reading & Writing':'#8a5be0',Writing:'#e8703a'}[s];
  return h('a',{href:'#/t/'+t.id,style:'--k:'+c},ring(pct(d,n),c,h('i',{},meta(t)[0])),h('span',{class:'hrt'},h('strong',{},short(t)),h('em',{},meta(t)[1])),h('small',{},d>=n?'✓ Done':d+'/'+n))}))]);
 if(fulls.length)tabs.push(['Full tests',()=>h('div',{class:'hfn'},...fulls.map(t=>h('a',{class:o.done(t)?'ok':'',href:'#/t/'+t.id,title:t.title},num(t))))]);
 const bar=h('div',{class:'hta',role:'tablist'}),body=h('div',{role:'tabpanel'});
 const show=i=>{[...bar.children].forEach((b,j)=>b.setAttribute('aria-selected',String(i===j)));body.replaceChildren(tabs[i][1]())};
 tabs.forEach(([s],i)=>bar.append(h('button',{type:'button',role:'tab',onclick:()=>show(i)},s)));root.append(bar,body);show(0)};

EX.homeStyle=EX.homeStyle||'train';
const pick=()=>{const q=new URLSearchParams(location.search).get('home');return VIEW[q]?q:EX.homeStyle};
/* the start page has no left sidebar: the levels are buttons above the parts (class home-on, home.css) */
addEventListener('hashchange',()=>document.body.classList.remove('home-on','side-open'));
if(pick())EX.homeView=(root,o)=>{
 const v=pick();const box=h('div',{class:'home home-'+v});root.append(box);document.body.classList.add('home-on');
 box.append(h('nav',{class:'hlv','aria-label':'Levels'},...[['starters','Starters'],['movers','Movers'],['flyers','Flyers'],['ket','KET'],['pet','PET'],['fce','FCE']].map(([k,n])=>h('a',{href:'../'+k+'/',class:k===lv()?'on':''},n))));
 const parts=o.only?[]:o.index.tests.filter(t=>!o.isFull(t)),fulls=o.index.tests.filter(o.isFull);
 if(o.only)box.append(h('p',{class:'hback'},h('a',{href:'#/'},'← All parts')));
 (o.only?VIEW.cards:VIEW[v])(box,o,parts,fulls)};

/* practice list of one part: LIST[style](box, items, next, chosen skill). items: {n, href, d:{first,n}|undefined} */
const LIST={};
const pstars=x=>{const s=!x.d?0:!x.d.n?3:x.d.first/x.d.n>=.9?3:x.d.first/x.d.n>=.6?2:1;return h('span',{class:'ls','aria-label':s+'/3 stars'},...[1,2,3].map(i=>h('i',{class:i<=s?'on':''},'★')))};
const chunk=(a,n)=>a.reduce((r,x,i)=>(i%n?r[r.length-1].push(x):r.push([x]),r),[]);
const say=x=>'PRACTICE '+x.n+(x.d?', done '+x.d.first+'/'+x.d.n:'');

/* 1 – railway line with stations */
LIST.track=(box,items,next)=>{const m=matchMedia('(min-width:760px)');const w=h('div',{class:'ltr'});box.append(w);
 const draw=()=>{const per=m.matches?8:4;w.replaceChildren(...chunk(items,per).map((r,i,all)=>h('div',{class:'ltw'+(i%2?' rev':'')+(i<all.length-1?' more':''),style:'--n:'+per},
  ...r.map(x=>h('a',{class:'lst'+(x.d?' ok':'')+(x===next?' me':''),href:x.href,'aria-label':say(x),...(x.w?{}:{'data-gr':10})},x===next?img('cheer'):'',h('b',{},String(x.n)),pstars(x))))))};
 draw();m.addEventListener('change',draw)};

/* 2 – train tickets, punched when done */
LIST.ticket=(box,items,next)=>{const packs=items.length>30?chunk(items,20):[items];let k=0;
 packs.forEach(p=>{if(packs.length>1)box.append(h('h3',{class:'lph'},'🎫 '+p[0].n+'–'+p[p.length-1].n));
  box.append(h('div',{class:'ltk'},...p.map(x=>{const i=k++;return h('a',{class:'lti c'+i%6+(x.d?' ok':'')+(x===next?' me':''),href:x.href,'aria-label':say(x)},h('small',{},x===next?'NEXT RIDE':'PRACTICE'),h('b',{},String(x.n)),pstars(x),x.d?h('u',{},'✓'):'')})))})};

/* 3 – carriages: ten windows each, Boo sits at the window of a finished practice */
LIST.coach=(box,items,next)=>{const CO=[['#e8405f','#a81f42'],['#2f8fe0','#1c5f9e'],['#35a75a','#1f7039'],['#8a5be0','#5b36a3'],['#f08a24','#b05c0c']];const F=['cute','cool','laugh','hearteyes','wink','stars','love','giggle','trophy','cheer'];
 const cs=chunk(items,10);box.append(h('div',{class:'lco'},...cs.map((r,i)=>h('section',{class:'lcr',style:'--e:'+CO[i%5][0]+';--f:'+CO[i%5][1]},
  h('h3',{},'Coach '+(i+1),h('small',{},r.filter(x=>x.d).length+'/'+r.length)),
  h('div',{class:'lcw'},...r.map((x,j)=>h('a',{class:(x.d?'ok':'')+(x===next?' me':''),href:x.href,'aria-label':say(x)},x.d?img(F[(i+j)%F.length]):x===next?img('wow'):'',h('b',{},String(x.n)),x.d?pstars(x):''))),h('span',{class:'lwh'},h('i'),h('i'),h('i'),h('i'))))))};

EX.listStyle=EX.listStyle||'track';
const lpick=()=>{const q=new URLSearchParams(location.search).get('list');return LIST[q]?q:EX.listStyle};
if(lpick())EX.listView=(c,o)=>{const t=o.test,items=o.parts.map((x,i)=>({n:+((x.name||'').match(/\d+/)||[i+1])[0],href:'#/t/'+t.id+'/p/'+x.code,d:o.prog[x.code],w:x.type==='write'}));
 const next=items.find(x=>!x.d)||items[0],k=items.filter(x=>x.d).length;c.classList.add('lpg');
 c.append(h('div',{class:'lhd'},img(face(t)),h('div',{},h('h2',{},t.title),h('p',{class:'sub'},t.note||''),h('div',{class:'lpr'},h('span',{},h('u',{style:'width:'+pct(k,items.length)+'%'})),h('b',{},k+'/'+items.length))),h('a',{class:'lgo',href:next.href},(k?'Go on: ':'Start: ')+next.n+' ▶')));
 LIST[lpick()](c,items,next);return true};
})();
