/* dnd.js – drag words from a box into the gaps, on every exam part that has a word box.
   Loaded last (after exam.js and the add-on of the level) on Starters, Movers, Flyers and PET.
   A word can be dragged, or tapped and then dropped with a tap on the gap.
   Handles:
     .czbank + .czbtn     – story / text with a word box (Starters RW4, Movers RW3, PET R4)
     .mvword              – Movers RW1: drag a word off the picture onto a line
     part.wtray           – Listening "colour and write": word box above the picture for the write-in boxes
     .flsw / .odsw        – drag a colour from the palette onto the picture
   fly.js uses EX.dragBank for Flyers RW1–RW3. */
(()=>{
const h=PK.h;
/* pointer drag with a ghost; onDrop(x,y,element under the pointer), onTap() */
function draggable(el,{ghost,over,drop,tap,touch}){
 el.style.touchAction=touch||'none';let st=null,g=null,at=null,ly=0,lx=0;
 /* keep scrolling while the word is held near the top or the bottom of the screen */
 const roll=()=>{
  /* split.js: the text and the questions scroll in their own boxes */
  const u=document.elementFromPoint(lx,ly),bx=u&&u.closest('.spa,.spb'),own=el.closest('.spa,.spb');
  if(own){if(bx&&bx!==own){const r=bx.getBoundingClientRect(),w=ly<r.top+46?-1:ly>r.bottom-46?1:0;if(w){bx.scrollTop+=w*9;over&&over(document.elementFromPoint(lx,ly))}}return}
  const v=ly<100?-1:ly>innerHeight-60?1:0;if(v){scrollBy(0,v*12);over&&over(document.elementFromPoint(lx,ly))}};
 const stop=()=>{clearInterval(at);at=null};
 const move=e=>{if(!st)return;
  if(!g&&Math.hypot(e.clientX-st.x,e.clientY-st.y)>8){g=h('div',{class:'flghost'});const c=ghost();c.nodeType?g.append(c):g.textContent=c;document.body.append(g);at=setInterval(roll,16)}
  if(!g)return;
  g.style.left=e.clientX+'px';g.style.top=e.clientY+'px';
  lx=e.clientX;ly=e.clientY;if(st.top&&ly>160)st.top=false;if(st.top)ly=200;
  over&&over(document.elementFromPoint(e.clientX,e.clientY))};
 const end=e=>{if(!st)return;const had=g;st=null;g=null;stop();over&&over(null);
  if(had){had.remove();el._dragged=true;setTimeout(()=>{el._dragged=false},60);drop(e.clientX,e.clientY,document.elementFromPoint(e.clientX,e.clientY))}
  else tap&&tap()};
 el.addEventListener('pointerdown',e=>{if(e.button||el.disabled)return;st={x:e.clientX,y:e.clientY,top:e.clientY<160};try{el.setPointerCapture(e.pointerId)}catch(_){}});
 el.addEventListener('pointermove',move);el.addEventListener('pointerup',end);
 el.addEventListener('pointercancel',()=>{g&&g.remove();g=st=null;stop();over&&over(null)});
 /* a drag must not count as a click on the word itself */
 el.addEventListener('click',e=>{if(el._dragged){e.preventDefault();e.stopImmediatePropagation()}},true);
 el.addEventListener('dragstart',e=>e.preventDefault())}
EX.draggable=draggable;
EX.wantGap=(card,t)=>card._want&&card._want(t);

/* chips:[{el,val}] ; targets: inputs or buttons ; fill(target,val) ; usedVals(): Set of values in use
   opt.ghost(chip), opt.touch, opt.tap===false: the chip keeps its own tap */
EX.dragBank=(card,chips,targets,fill,usedVals,opt={})=>{
 let sel=null,want=null,hot=null;
 const isInp=t=>t.tagName==='INPUT';
 const setSel=c=>{sel=c;chips.forEach(x=>x.el.classList.toggle('pick',x===c));card.classList.toggle('picking',!!c)};
 const setWant=t=>{want&&want.classList.remove('flwant');want=t;want&&want.classList.add('flwant')};
 const refresh=()=>{const u=usedVals();chips.forEach(c=>c.el.classList.toggle('used',u.has(c.val)))};
 const put=(t,v)=>{t.value=v;t.classList.remove('bad');t.dispatchEvent(new Event('input',{bubbles:true}))};
 const drop=(t,c)=>{if(!t||t.disabled)return;
  if(isInp(t))targets.forEach(o=>{if(o!==t&&!o.disabled&&PK.norm(o.value)===PK.norm(c.val))put(o,'')});
  fill?fill(t,c.val):put(t,c.val);setSel(null);setWant(card._keep&&!t.disabled?t:null);setTimeout(refresh,0)};
 const find=e=>e&&targets.find(t=>!t.disabled&&(t===e||t.contains(e)||(isInp(t)&&t.parentElement.contains(e)&&t.closest('.flw,.mvw')===e.closest('.flw,.mvw')&&e.closest('.flw,.mvw'))||(isInp(t)&&e.closest('.qa')&&e.closest('.qa').contains(t))))||null;
 const hover=e=>{const t=find(e);if(t===hot)return;hot&&hot.classList.remove('flover');hot=t;hot&&hot.classList.add('flover')};
 chips.forEach(c=>{const el=c.el;el.classList.add('flchip');
  if(opt.tap!==false){el.setAttribute('role','button');el.tabIndex=0;
   el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();want?drop(want,c):setSel(sel===c?null:c)}})}
  draggable(el,{ghost:()=>opt.ghost?opt.ghost(c):c.val,over:hover,touch:opt.touch,drop:(x,y,e)=>{const t=find(e);t&&drop(t,c)},
   tap:opt.tap===false?null:()=>want?drop(want,c):setSel(sel===c?null:c)})});
 targets.forEach(t=>{
  if(isInp(t)){t.readOnly=true;t.inputMode='none'}
  t.addEventListener('pointerdown',e=>{if(sel&&!t.disabled)e.preventDefault()},true);
  t.addEventListener('click',e=>{if(t.disabled||t._flFilling)return;
   if(sel){e.preventDefault();e.stopImmediatePropagation();drop(t,sel);return}
   if(isInp(t)&&opt.tap!==false){if(t.value){put(t,'');refresh()}setWant(want===t?null:t)}},true);
  if(isInp(t))t.addEventListener('keydown',e=>{if((e.key==='Backspace'||e.key==='Delete')&&!t.disabled){put(t,'');refresh()}})});
 /* tungcau.js: chỗ trống của câu đang chữa, chạm một từ là điền vào đó */
 card._want=t=>{card._keep=!!t;setSel(null);setWant(t&&targets.includes(t)?t:null)};
 card.addEventListener('input',refresh);let tm;
 new MutationObserver(()=>{clearTimeout(tm);tm=setTimeout(refresh,30)}).observe(card,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','disabled']});
 refresh();return {refresh}};

/* choose an option of the shared bottom sheet for a gap button */
EX.viaSheet=(btn,match)=>{
 if(btn.disabled)return;btn._flFilling=true;btn.click();btn._flFilling=false;
 const sh=document.querySelector('.bsheet');if(!sh)return;
 const o=[...sh.querySelectorAll('.bopt')].find(match);if(o)o.click();else sh.hidden=true};

const gapVal=b=>{const g=b.querySelector('.gv');if(!g||!b.classList.contains('set'))return null;const s=g.querySelector('s');return s?s.textContent.trim():g.textContent.trim()};
EX.dragCloze=card=>{
 const bk=card.querySelector('.czbank');const btns=[...card.querySelectorAll('.czbtn')];if(!bk||!btns.length)return;
 const cz=card.querySelector('.cloze');if(cz&&cz.compareDocumentPosition(bk)&Node.DOCUMENT_POSITION_FOLLOWING)cz.before(bk);
 const chips=[...bk.querySelectorAll('.czw:not(.ex)')].map(el=>({el,val:el.textContent.trim()}));
 const long=chips.some(c=>c.val.length>30);bk.classList.add('flstick');if(long)bk.classList.add('fllong');
 EX.dragBank(card,chips,btns,(t,v)=>EX.viaSheet(t,o=>o.querySelector('span').textContent.trim()===v),()=>new Set(btns.map(gapVal).filter(Boolean)),long?{touch:'pan-y'}:{})};

/* Movers RW1: words are printed on the picture */
function picWords(card){
 const chips=[...card.querySelectorAll('.mvword:not(.ex)')].map(el=>({el,val:el.title}));
 const ins=[...card.querySelectorAll('.apanel .qa:not(.ex0) input')];if(!chips.length||!ins.length)return;
 EX.dragBank(card,chips,ins,null,()=>new Set(),{tap:false});
 ins.forEach(i=>i.addEventListener('keydown',e=>e.key.length===1&&e.preventDefault()))}

/* Listening "colour and write": word box for the write-in boxes */
function wordTray(part,card){
 const ins=[...card.querySelectorAll('.flw:not(.ex) input,.mvw:not(.ex) input')];if(!ins.length||!(part.wtray||[]).length)return;
 const tray=h('div',{class:'fltray'},h('span',{class:'wc'},'Words: '));
 const chips=part.wtray.map(w=>{const el=h('span',{class:'czw'},w);tray.append(el);return{el,val:w}});
 const pal=card.querySelector('.flpal,.odpal');if(pal)pal.append(tray);else card.querySelector('.sheet').before(tray);
 EX.dragBank(card,chips,ins,null,()=>new Set(chips.filter(c=>ins.some(i=>PK.norm(i.value)===PK.norm(c.val))).map(c=>c.val)))}

/* drag a colour from the palette onto the picture */
function dragInk(card){
 card.querySelectorAll('.flsw:not(.er),.odsw:not(.er)').forEach(b=>draggable(b,{
  ghost:()=>h('span',{class:'flink2',style:b.getAttribute('style')||''}),
  drop:(x,y,e)=>{const pg=e&&e.closest('.pg');if(!pg||!card.contains(pg))return;b._dragged=false;b.click();
   const cv=pg.querySelector('.flcv');
   if(cv){const r=pg.offsetWidth*.018;const fire=(t,a,c)=>cv.dispatchEvent(new PointerEvent(t,{clientX:a,clientY:c,button:0,pointerId:1,bubbles:true,cancelable:true}));
    fire('pointerdown',x,y);for(let k=0;k<=12;k++)fire('pointermove',x+Math.cos(k/12*6.283)*r,y+Math.sin(k/12*6.283)*r);fire('pointerup',x,y);
    const off=card.querySelector('.floff');off&&off.click()}
   else pg.dispatchEvent(new MouseEvent('click',{clientX:x,clientY:y,bubbles:true}))}}))}

const R0=EX.renderPart;
EX.renderPart=async(V,part,mount,mode)=>{
 const r=await R0(V,part,mount,mode);const card=r.card;
 try{
  if(part.bank&&part.type==='cloze'&&part.ui!=='RW3')EX.dragCloze(card);
  if(part.mv==='pickw')picWords(card);
  if(part.wtray)wordTray(part,card);
  dragInk(card);
 }catch(e){console.error('dnd',e)}
 return r};
})();
