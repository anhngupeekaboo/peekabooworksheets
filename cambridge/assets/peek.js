/* Peekaboo worksheet engine – First Attempt / Retry / Final Review */
(function(){
const PK=window.PK={};
const $=(s,r=document)=>r.querySelector(s);
PK.$=$;
PK.h=(tag,attrs={},...kids)=>{const e=document.createElement(tag);for(const[k,v]of Object.entries(attrs)){if(k==='class')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.startsWith('on'))e.addEventListener(k.slice(2),v);else if(v!==false&&v!=null)e.setAttribute(k,v===true?'':v)}for(const k of kids.flat()){if(k==null)continue;e.append(k.nodeType?k:document.createTextNode(k))}return e};
const h=PK.h;
/* toast */
let tt;PK.toast=(m)=>{let t=$('.toast');if(!t){t=h('div',{class:'toast',role:'status'});document.body.append(t)}t.textContent=m;t.style.display='block';clearTimeout(tt);tt=setTimeout(()=>t.style.display='none',2600)};
/* zoom */
PK.zoom=()=>{const KEY='pk-zoom';let z=parseFloat(localStorage.getItem(KEY))||1;
 const span=$('#zv');const apply=()=>{document.documentElement.style.setProperty('--z',z);if(span)span.textContent=Math.round(z*100)+'%';localStorage.setItem(KEY,z)};
 $('#zin')&&$('#zin').addEventListener('click',()=>{z=Math.min(1.6,+(z+.1).toFixed(2));apply()});
 $('#zout')&&$('#zout').addEventListener('click',()=>{z=Math.max(.7,+(z-.1).toFixed(2));apply()});
 $('#zreset')&&$('#zreset').addEventListener('click',()=>{z=1;apply()});apply()};
/* text normaliser */
PK.norm=(s)=>String(s||'').toLowerCase().replace(/[’‘`]/g,"'").replace(/[–—-]/g,' ')
 .replace(/\bdoesn't\b/g,'does not').replace(/\bdon't\b/g,'do not').replace(/\bdidn't\b/g,'did not').replace(/\bisn't\b/g,'is not')
 .replace(/[.,!?;:"()]/g,' ').replace(/\s+/g,' ').trim();
PK.match=(val,answers)=>{const v=PK.norm(val);return answers.some(a=>PK.norm(a)===v)};
PK.shuffle=(a,seed)=>{a=a.slice();let s=seed||Math.floor(Math.random()*1e9);const r=()=>(s=(s*1103515245+12345)%2147483648)/2147483648;for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* ---------------- FLOW ---------------- */
PK.flow=(mount,items,opt={})=>{
 const L=Object.assign({first:'First Attempt',retry:'Retry',final:'Final Review',check:'✔ Nộp bài',recheck:'✔ Nộp lại câu sai',retryBtn:'↻ Retry – làm lại câu sai',finalBtn:'👀 Final Review – xem đáp án',reset:'⟲ Làm lại từ đầu',allowBlank:false,unit:'câu'},opt);
 const stageEl=h('div',{class:'stage'});const scores=h('div',{class:'scores'});
 const bCheck=h('button',{class:'btn',type:'button'},L.check);
 const bRetry=h('button',{class:'btn gold',type:'button',hidden:true},L.retryBtn);
 const bFinal=h('button',{class:'btn ghost',type:'button',hidden:true},L.finalBtn);
 const bReset=h('button',{class:'btn ghost',type:'button',hidden:true},L.reset);
 const msg=h('p',{class:'msg'});
 const bar=h('div',{class:'sbar'},h('div',{},stageEl,scores),h('div',{class:'btns'},bCheck,bRetry,bFinal,bReset),msg);
 mount.append(bar);
 let stage='first',retries=0;const N=items.length;const E=L.lang==='en';
 const setStage=(s,t)=>{stage=s;stageEl.textContent=t;opt.onStage&&opt.onStage(s)};
 const pill=(t,sc)=>scores.append(h('span',{class:'pill'},t+': ',h('b',{},sc+'/'+N)));
 const start=()=>{scores.innerHTML='';msg.textContent='';retries=0;items.forEach(i=>i.reset());setStage('first',E?'📝 Attempt 1 · '+L.first+' – answer all '+L.unit:'📝 Lần 1 · '+L.first+' – làm tất cả các '+L.unit);bCheck.textContent=L.check;bCheck.hidden=false;bRetry.hidden=true;bFinal.hidden=true;bReset.hidden=true};
 bCheck.onclick=()=>{
  const open=items.filter(i=>!i.locked);
  const blank=open.filter(i=>!i.answered()).length;
  if(blank&&!L.allowBlank){PK.toast(E?blank+' '+L.unit+' not answered yet!':'Bạn còn '+blank+' '+L.unit+' chưa làm nhé!');const f=open.find(i=>!i.answered());f&&f.focus&&f.focus();return}
  open.forEach(i=>{i.ok=i.correct();i.mark(i.ok);i.lock(true)});
  const sc=items.filter(i=>i.ok).length;
  try{window.dispatchEvent(new CustomEvent('pk-score',{detail:{stage,score:sc,total:N}}))}catch(e){}
  pill(stage==='first'?L.first:L.retry,sc);bCheck.hidden=true;
  if(sc===N){msg.textContent=E?'🎉 Excellent! '+N+'/'+N+' correct. Tap “Show answers” to review the explanations.':'🎉 Tuyệt vời! Đúng hết '+N+'/'+N+'. Bấm Final Review để xem lại đáp án và giải thích.';bRetry.hidden=true;bFinal.hidden=false}
  else{const w=N-sc;
   if(stage==='first'){msg.textContent=E?'You got '+sc+'/'+N+'. '+w+' '+L.unit+' wrong (marked ✗). Answers are still hidden – tap “Redo wrong answers” to try them again.':'Bạn đúng '+sc+'/'+N+'. Có '+w+' '+L.unit+' sai (đánh dấu ✗). Đáp án chưa được hiện – hãy bấm Retry để làm lại chỉ những '+L.unit+' sai.';bRetry.hidden=false;bFinal.hidden=false}
   else{msg.textContent=E?'After redoing: '+sc+'/'+N+' correct. Tap “Show answers” to see the right answers and explanations.':'Sau Retry: đúng '+sc+'/'+N+'. Bấm Final Review để xem đáp án đúng và giải thích.';bRetry.hidden=true;bFinal.hidden=false}}
  opt.onCheck&&opt.onCheck(stage,sc);try{document.dispatchEvent(new CustomEvent('pk:score',{detail:{el:mount,stage:stage,score:sc,total:N,items:items}}))}catch(e){}
  bar.scrollIntoView({behavior:'smooth',block:'nearest'});
 };
 bRetry.onclick=()=>{retries++;const wrong=items.filter(i=>!i.ok);wrong.forEach(i=>{i.lock(false);i.retry()});setStage('retry',E?'🔁 Attempt 2 · '+L.retry+' – only the '+wrong.length+' wrong '+L.unit:'🔁 Lần 2 · '+L.retry+' – chỉ làm lại '+wrong.length+' '+L.unit+' sai');bCheck.textContent=L.recheck;bCheck.hidden=false;bRetry.hidden=true;bFinal.hidden=true;msg.textContent='';const f=wrong[0];f&&f.focus&&f.focus()};
 bFinal.onclick=()=>{items.forEach(i=>{i.lock(true);i.reveal()});setStage('final',E?'👀 Attempt 3 · '+L.final+' – answers & explanations':'👀 Lần 3 · '+L.final+' – đáp án & giải thích');bRetry.hidden=true;bFinal.hidden=true;bCheck.hidden=true;bReset.hidden=false;msg.textContent=E?'Correct answers are shown in green. Read the explanations to see why!':'Đáp án đúng đã hiện màu xanh. Đọc phần giải thích để hiểu vì sao nhé!'};
 bReset.onclick=()=>{start();mount.parentElement.scrollIntoView({behavior:'smooth'})};
 start();
 return {start};
};
/* ---------------- MCQ ---------------- */
PK.mcq=(container,data,startNo=1)=>{
 return data.map((d,k)=>{
  const mark=h('span',{class:'mark'});
  const fb=h('div',{class:'fb',hidden:true});
  const btns=d.opts.map((o,j)=>h('button',{class:'opt',type:'button','aria-pressed':'false'},h('b',{},'ABCDE'[j]),h('span',{},o)));
  const q=h('div',{class:'q'},h('div',{class:'qt'},h('span',{class:'qn'},startNo+k),h('div',{html:d.q}),mark),h('div',{class:'opts'},btns),fb);
  container.append(q);
  let sel=-1;
  const it={ok:false,locked:false,
   answered:()=>sel>=0,correct:()=>sel===d.a,focus:()=>btns[0].focus(),
   mark:(ok)=>{q.classList.toggle('ok',ok);q.classList.toggle('bad',!ok);mark.className='mark '+(ok?'ok':'bad');mark.textContent=ok?'✓ Đúng':'✗ Sai'},
   lock:(b)=>{it.locked=b;btns.forEach(x=>x.disabled=b);q.classList.toggle('lock',b&&it.ok)},
   retry:()=>{sel=-1;btns.forEach(x=>{x.setAttribute('aria-pressed','false')});q.classList.remove('bad');mark.textContent=''},
   reveal:()=>{q.classList.add('final');btns.forEach((x,j)=>{x.classList.toggle('right',j===d.a);x.classList.toggle('wrong',j===sel&&j!==d.a)});fb.hidden=false;fb.innerHTML='<span class="k">Đáp án: '+'ABCDE'[d.a]+'. '+d.opts[d.a]+'</span><br>'+d.ex},
   reset:()=>{sel=-1;it.ok=false;it.lock(false);q.className='q';mark.textContent='';fb.hidden=true;btns.forEach(x=>{x.setAttribute('aria-pressed','false');x.classList.remove('right','wrong')})}};
  btns.forEach((b,j)=>b.addEventListener('click',()=>{if(it.locked)return;sel=j;btns.forEach((x,i)=>x.setAttribute('aria-pressed',String(i===j)))}));
  return it;
 });
};
/* ---------------- GAP (text input) ---------------- */
/* g:{a:[answers], w:width(em), hintText, ex} ; input element already placed */
PK.gapItem=(inp,g,opts={})=>{
 const tag=h('span',{class:'ans',hidden:true});inp.after(tag);
 const hint=h('span',{class:'hint',hidden:true});inp.after(hint);
 const fb=opts.fb||null;
 const it={ok:false,locked:false,
  answered:()=>inp.value.trim()!=='',correct:()=>PK.match(inp.value,g.a),focus:()=>inp.focus(),
  mark:(ok)=>{inp.classList.toggle('ok',ok);inp.classList.toggle('bad',!ok)},
  lock:(b)=>{it.locked=b;inp.disabled=b},
  retry:()=>{inp.classList.remove('bad');inp.value='';if(opts.hintOnRetry){const w=g.a[0];inp.placeholder=w[0]+'…';hint.textContent='gợi ý: '+w[0]+'…';hint.hidden=false}},
  reveal:()=>{inp.placeholder='';if(!it.ok){inp.classList.remove('bad');inp.classList.add('shown');if(!inp.value.trim()){inp.value=g.a[0]}else{tag.textContent='✔ '+g.a[0];tag.hidden=false}}hint.hidden=true;if(fb&&g.ex){fb.hidden=false}},
  reset:()=>{it.ok=false;inp.value='';inp.placeholder='';inp.disabled=false;it.locked=false;inp.className='gap';tag.hidden=true;hint.hidden=true;if(fb)fb.hidden=true}};
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'){const all=[...document.querySelectorAll('input.gap:not(:disabled)')];const n=all[all.indexOf(inp)+1];if(n)n.focus()}});
 return it;
};
PK.mkGap=(width)=>h('input',{class:'gap',type:'text',autocomplete:'off',autocapitalize:'off',spellcheck:'false',style:'width:'+width+'em','aria-label':'chỗ trống'});
/* ---------------- speech for vocab ---------------- */
PK.say=(t)=>{try{const u=new SpeechSynthesisUtterance(t);u.lang='en-GB';u.rate=.85;const v=speechSynthesis.getVoices().find(v=>/en-GB/i.test(v.lang))||speechSynthesis.getVoices().find(v=>/^en/i.test(v.lang));if(v)u.voice=v;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){PK.toast('Trình duyệt không hỗ trợ đọc từ')}};
document.addEventListener('DOMContentLoaded',PK.zoom);
})();
/* ---------------- DICTATION ---------------- */
/* segs:[{audio:'audio/s01.mp3', lines:[['Server','Next [[customer]], please!'], ...]}]  gap syntax [[ans|alt|alt]] */
(function(){
const PK=window.PK,h=PK.h;
PK.dictation=(box,segs,opt={})=>{
 const player=new Audio();player.preload='none';let cur=null;
 const rateSel=document.getElementById('rate');
 const stopAll=()=>{player.pause();if(cur){cur.classList.remove('on');cur.textContent='▶'}cur=null};
 player.addEventListener('ended',stopAll);
 const items=[];let gno=0;
 segs.forEach((s,si)=>{
  const btn=h('button',{class:'play',type:'button','aria-label':'Nghe đoạn '+(si+1)},'▶');
  btn.onclick=()=>{if(cur===btn){stopAll();return}stopAll();player.src=s.audio;player.playbackRate=rateSel?parseFloat(rateSel.value):1;player.play().catch(()=>PK.toast('Không phát được audio'));cur=btn;btn.classList.add('on');btn.textContent='⏸'};
  const tx=h('div',{class:'tx'});
  s.lines.forEach((ln,li)=>{
   const p=h('div',{});if(ln[0])p.append(h('span',{class:'spk'},ln[0]+':'));
   ln[1].split(/(\[\[[^\]]+\]\])/).forEach(part=>{
    const m=part.match(/^\[\[(.+)\]\]$/);
    if(!m){p.append(part);return}
    const ans=m[1].split('|');gno++;
    const inp=PK.mkGap(Math.max(4.5,ans[0].length*0.68+2));inp.setAttribute('aria-label','Chỗ trống '+gno);
    p.append(h('span',{class:'gn'},gno),inp);
    items.push(PK.gapItem(inp,{a:ans},{hintOnRetry:true}));
   });
   tx.append(p);
  });
  box.append(h('div',{class:'seg'},h('div',{class:'pl'},btn,h('span',{class:'sn'},'Đoạn '+(si+1))),tx));
 });
 if(rateSel)rateSel.onchange=()=>{player.playbackRate=parseFloat(rateSel.value)};
 const lv=document.getElementById('lv');
 PK.flow(document.getElementById('fm'),items,{unit:'chỗ trống',allowBlank:true,first:'Lần 1 (không gợi ý)',retry:'Lần 2 (gợi ý chữ cái đầu)',final:'Lần 3 (đáp án)',
  check:'✔ Kiểm tra Lần 1',recheck:'✔ Kiểm tra Lần 2',retryBtn:'🔤 Lần 2 – làm lại với gợi ý chữ cái đầu',finalBtn:'👀 Lần 3 – hiện đáp án đúng',
  onStage:s=>{if(!lv)return;const k={first:0,retry:1,final:2}[s];[...lv.children].forEach((e,i)=>{e.className=i===k?'on':(i<k?'done':'')})}});
 return items;
};
})();
/* ===== KET C Test 6 additions ===== */
(function(){
const PK=window.PK,h=PK.h;
/* shared audio player */
const P=new Audio();PK.player=P;
PK.play=(src,rate)=>{try{P.pause();P.src=src;P.playbackRate=rate||1;return P.play().catch(()=>{})}catch(e){}};
/* Quiz with immediate reveal after submit.
   items: element-builders returning {el, answered(), correct(), reveal(), lock(b), reset()} */
PK.quiz=(mount,items,opt={})=>{
 const N=items.length;
 const bSub=h('button',{class:'btn',type:'button'},opt.submit||'✔ Submit – nộp bài');
 const bRe=h('button',{class:'btn ghost',type:'button',hidden:true},'⟲ Làm lại');
 const sc=h('div',{class:'stage'});const msg=h('p',{class:'msg'});
 const bar=h('div',{class:'sbar'},sc,h('div',{class:'btns'},bSub,bRe),msg);
 mount.append(bar);
 const start=()=>{items.forEach(i=>i.reset());sc.textContent='📝 Làm tất cả '+N+' câu rồi bấm Submit';msg.textContent='';bSub.hidden=false;bRe.hidden=true};
 bSub.onclick=()=>{const blank=items.filter(i=>!i.answered()).length;
  if(blank){PK.toast('Bạn còn '+blank+' câu chưa chọn đáp án nhé!');const f=items.find(i=>!i.answered());f&&f.el.scrollIntoView({behavior:'smooth',block:'center'});return}
  let s=0;items.forEach(i=>{const ok=i.correct();if(ok)s++;i.lock(true);i.reveal(ok)});
  sc.innerHTML='🎯 Kết quả: <b style="color:#e05a86">'+s+'/'+N+'</b>';
  msg.textContent=s===N?'🎉 Tuyệt vời! Đúng hết. Đọc lại giải thích để ghi nhớ nhé.':'Đáp án đúng hiện màu xanh, đáp án bạn chọn sai hiện màu hồng. Đọc phần giải thích bên dưới mỗi câu nhé!';
  bSub.hidden=true;bRe.hidden=false;opt.onSubmit&&opt.onSubmit(s);
  const first=items.find(i=>!i.correct());(first||items[0]).el.scrollIntoView({behavior:'smooth',block:'start'})};
 bRe.onclick=()=>{start();mount.parentElement.scrollIntoView({behavior:'smooth'})};
 start();
};
/* generic choice item: btns already built */
PK.choice=(el,btns,a,fb,exHTML,markEl)=>{
 let sel=-1;
 btns.forEach((b,j)=>b.addEventListener('click',()=>{if(b.disabled)return;sel=j;btns.forEach((x,i)=>x.setAttribute('aria-pressed',String(i===j)))}));
 return {el,answered:()=>sel>=0,correct:()=>sel===a,
  lock:b=>btns.forEach(x=>x.disabled=b),
  reveal:ok=>{el.classList.add(ok?'ok':'bad');btns.forEach((x,j)=>{x.classList.toggle('right',j===a);x.classList.toggle('wrong',j===sel&&j!==a)});if(markEl){markEl.className='mark '+(ok?'ok':'bad');markEl.textContent=ok?'✓ Đúng':'✗ Sai'}fb.innerHTML=exHTML;fb.hidden=false},
  reset:()=>{sel=-1;el.classList.remove('ok','bad');btns.forEach(x=>{x.disabled=false;x.setAttribute('aria-pressed','false');x.classList.remove('right','wrong')});fb.hidden=true;if(markEl)markEl.textContent=''}};
};
/* text MCQ list: data [{q,opts,a,ex,img}] */
PK.textMCQ=(box,data,start=1)=>data.map((d,k)=>{
 const mark=h('span',{class:'mark'});const fb=h('div',{class:'fb',hidden:true});
 const btns=d.opts.map((o,j)=>h('button',{class:'opt',type:'button','aria-pressed':'false'},h('b',{},'ABC'[j]),h('span',{html:o})));
 const body=d.img?h('div',{class:'pq'},h('img',{src:d.img,alt:d.alt||'Picture',loading:'lazy'}),h('div',{class:'opts'},btns)):h('div',{class:'opts'+(d.one?' one':'')},btns);
 if(!d.img&&d.one)body.style.gridTemplateColumns='1fr';
 const el=h('div',{class:'q'},h('div',{class:'qt'},h('span',{class:'qn'},start+k),h('div',{html:d.q}),mark),body,fb);
 box.append(el);
 return PK.choice(el,btns,d.a,fb,'<span class="k">Đáp án: '+'ABC'[d.a]+'. '+d.opts[d.a]+'</span><br>'+d.ex,mark);
});
})();
