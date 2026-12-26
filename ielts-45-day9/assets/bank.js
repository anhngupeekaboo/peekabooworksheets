/* Peekaboo word bank: tap a word then tap a box, or drag the word onto the box.
   Tap a filled box to send its word back to the bank.
   PK.wordBank(bankEl, words) -> bank; bank.slot(el, answers, fb) -> flow item */
(function(){
const PK=window.PK,h=PK.h;
PK.wordBank=(bankEl,words)=>{
 let picked=null;const slots=[];
 const chips=words.map((w,i)=>{const c=h('button',{class:'chip',type:'button',draggable:'true','data-i':i},w);c.word=w;bankEl.append(c);return c});
 const unpick=()=>{if(picked)picked.classList.remove('picked');picked=null;slots.forEach(s=>s.el.classList.remove('target'))};
 const pick=c=>{if(c.classList.contains('used'))return;if(picked===c){unpick();return}unpick();picked=c;c.classList.add('picked');slots.forEach(s=>{if(!s.it.locked)s.el.classList.add('target')})};
 chips.forEach(c=>{
  c.addEventListener('click',()=>pick(c));
  c.addEventListener('dragstart',e=>{if(c.classList.contains('used')){e.preventDefault();return}pick(c);e.dataTransfer.setData('text/plain',c.dataset.i);e.dataTransfer.effectAllowed='move'});
  c.addEventListener('dragend',unpick);
 });
 const free=s=>{if(s.chip){s.chip.classList.remove('used');s.chip=null}s.word.textContent='';s.el.classList.remove('filled')};
 const put=(s,c)=>{if(s.it.locked)return;free(s);s.chip=c;c.classList.add('used');s.word.textContent=c.word;s.el.classList.add('filled');s.el.classList.remove('bad','miss');unpick()};
 const api={chips,unpick,
  slot:(el,answers,fb)=>{
   const word=h('span',{class:'sw'});el.append(word);el.setAttribute('tabindex','0');el.setAttribute('role','button');
   const s={el,word,chip:null};
   const it={ok:false,locked:false,
    answered:()=>!!s.chip,
    correct:()=>!!s.chip&&answers.some(a=>PK.norm(a)===PK.norm(s.chip.word)),
    focus:()=>el.scrollIntoView({behavior:'smooth',block:'center'}),
    mark:ok=>{el.classList.toggle('ok',ok);el.classList.toggle('bad',!ok)},
    lock:b=>{it.locked=b;el.classList.toggle('locked',b);if(b)el.classList.remove('target')},
    retry:()=>{free(s);el.classList.remove('bad')},
    reveal:()=>{if(!it.ok){const was=s.chip?s.chip.word:'';el.classList.remove('bad');el.classList.add('shown');word.textContent=answers[0];if(was&&fb)fb.dataset.was=was}if(fb)fb.hidden=false},
    reset:()=>{free(s);it.ok=false;it.locked=false;el.className=el.dataset.cls||el.className.split(' ')[0];if(fb)fb.hidden=true}};
   el.dataset.cls=el.className;s.it=it;slots.push(s);
   const act=()=>{if(it.locked)return;if(picked)put(s,picked);else if(s.chip)free(s)};
   el.addEventListener('click',act);
   el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();act()}});
   el.addEventListener('dragover',e=>{if(!it.locked){e.preventDefault();el.classList.add('over')}});
   el.addEventListener('dragleave',()=>el.classList.remove('over'));
   el.addEventListener('drop',e=>{e.preventDefault();el.classList.remove('over');const c=chips[+e.dataTransfer.getData('text/plain')];if(c&&!c.classList.contains('used'))put(s,c)});
   return it;
  }};
 return api;
};
})();
/* Unjumble: tap words in order to build the sentence. PK.unjumble(box, sentence, fb) -> flow item */
(function(){
const PK=window.PK,h=PK.h;
const toks=s=>s.match(/[^\s]+/g);
PK.unjumble=(box,sentence,fb,seed)=>{
 const words=toks(sentence);let order=PK.shuffle(words.map((_,i)=>i),seed);
 if(order.every((k,i)=>k===i))order=order.slice(1).concat(order[0]);
 const line=h('div',{class:'ujline'}),pool=h('div',{class:'ujpool'});box.append(line,pool);
 let picked=[];const btns=order.map(k=>{const b=h('button',{class:'chip',type:'button'},words[k]);b.k=k;pool.append(b);return b});
 const draw=()=>{line.innerHTML='';picked.forEach(b=>line.append(h('button',{class:'chip in',type:'button',onclick:()=>{if(it.locked)return;picked=picked.filter(x=>x!==b);b.classList.remove('used');draw()}},b.textContent)));if(!picked.length)line.append(h('span',{class:'ujph'},'👆 Tap the words below in the correct order'))};
 btns.forEach(b=>b.addEventListener('click',()=>{if(it.locked||b.classList.contains('used'))return;picked.push(b);b.classList.add('used');draw()}));
 const norm=s=>s.toLowerCase().replace(/[^a-z0-9' ]/g,'').replace(/\s+/g,' ').trim();
 const it={ok:false,locked:false,
  answered:()=>picked.length===words.length,
  correct:()=>norm(picked.map(b=>b.textContent).join(' '))===norm(sentence),
  focus:()=>box.scrollIntoView({behavior:'smooth',block:'center'}),
  mark:ok=>{box.classList.toggle('ok',ok);box.classList.toggle('bad',!ok)},
  lock:b=>{it.locked=b;btns.forEach(x=>x.disabled=b)},
  retry:()=>{picked.forEach(b=>b.classList.remove('used'));picked=[];draw();box.classList.remove('bad')},
  reveal:()=>{if(fb){fb.hidden=false}},
  reset:()=>{picked.forEach(b=>b.classList.remove('used'));picked=[];it.ok=false;it.locked=false;btns.forEach(x=>x.disabled=false);box.classList.remove('ok','bad');draw();if(fb)fb.hidden=true}};
 draw();return it;
};
})();
