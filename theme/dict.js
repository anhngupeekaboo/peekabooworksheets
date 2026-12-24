/* Nghe chép chính tả: LIVE.dict(mount, [[tên đoạn, file nghe, [[người nói, câu có {từ cần điền}]]]])
   Lần 1 tự điền, lần 2 gợi ý 1 chữ cái, lần 3 gợi ý 2–3 chữ cái, rồi hiện đáp án.
   Đóng lại cho tới khi nộp phần A (lời thoại có thể lộ đáp án phần A), hoặc học sinh bấm mở. */
(function(){
const PK=window.PK,h=PK.h;
const nrm=s=>String(s).toLowerCase().replace(/[’‘`]/g,"'").replace(/[.,!?;:"()]/g,'').replace(/\s+/g,' ').trim();
LIVE.dict=(mount,data)=>{
 const G=[],scores=[];let round=1,done=false;
 const steps=h('div',{class:'dsteps'},['① Tự điền','② Gợi ý 1 chữ cái','③ Gợi ý 2–3 chữ cái','④ Hiện đáp án'].map(t=>h('span',{},t)));
 const gap=raw=>{const acc=raw.split('|'),i=PK.mkGap(Math.max(4,acc[0].length*.62+1.8)),hn=h('span',{class:'hn'}),n=G.length+1;i.setAttribute('aria-label','Chỗ trống '+n);
  i.addEventListener('input',()=>i.classList.remove('bad'));
  i.addEventListener('keydown',e=>{if(e.key==='Enter'){e.stopPropagation();const x=G.slice(n).find(g=>!g.i.disabled);if(x)x.i.focus()}});
  G.push({acc,i,hn,ok:false});return h('span',{class:'gw'},h('span',{class:'gn'},n),i,hn)};
 const body=h('div',{class:'dbody'},h('div',{class:'rub',html:'<p>Listen and write the missing word.</p>'}),steps,data.map(([t,src,ln])=>{
  const au=h('audio',{controls:true,preload:'none',src});const rate=h('button',{class:'rate',type:'button',onclick:()=>{const s=au.playbackRate===1;au.playbackRate=au.defaultPlaybackRate=s?.8:1;rate.classList.toggle('on',s)}},'🐢 0.8×');
  return h('div',{class:'dblk'},h('h3',{class:'lh'},t),h('div',{class:'dplay'},au,rate),ln.map(([w,x])=>h('div',{class:'dln'},h('b',{},w+':'),h('span',{},x.split(/\{(.*?)\}/).map((p,k)=>k%2?gap(p):p)))))}));
 const N=G.length,sc=h('div',{class:'scores'}),msg=h('p',{class:'msg'}),btn=h('button',{class:'btn',type:'button'},'✔ Kiểm tra'),again=h('button',{class:'btn ghost',type:'button',hidden:true},'⟲ Làm lại từ đầu');
 const open=h('button',{class:'btn dopen',type:'button',onclick:()=>show()},'🎧 Mở bài Dictation'),show=()=>{body.hidden=false;open.hidden=true};
 body.append(h('div',{class:'sbar'},h('div',{},sc),h('div',{class:'btns'},btn,again),msg));
 mount.append(h('p',{class:'dnote'},'Làm xong Phần A rồi mở phần này nhé.'),open,body);
 const paint=()=>{[...steps.children].forEach((s,k)=>s.className=k+1<round||done?'done':k+1===round?'on':'');
  msg.textContent=done?'Chỗ màu vàng là đáp án vừa hiện. Nghe lại từng đoạn nhé! 🎧':round===1?'Lần 1: nghe và điền '+N+' chỗ trống.':round===2?'Lần 2: chỗ sai đã có gợi ý 1 chữ cái. Nghe lại và sửa nhé!':'Lần 3: chỗ sai đã có gợi ý 2–3 chữ cái. Cố lên!'};
 const start=()=>{round=1;done=false;scores.length=0;sc.innerHTML='';G.forEach(g=>{g.ok=false;g.i.value='';g.i.disabled=false;g.i.className='gap';g.i.dataset.pre='';g.hn.textContent=''});btn.hidden=false;again.hidden=true;btn.textContent='✔ Kiểm tra';paint()};
 btn.onclick=()=>{const act=G.filter(g=>!g.ok),blank=act.filter(g=>!nrm(g.i.value)||nrm(g.i.value)===nrm(g.i.dataset.pre));
  if(blank.length){PK.toast('Bạn còn '+blank.length+' chỗ trống chưa điền nhé!');blank[0].i.focus();return}
  act.forEach(g=>{g.ok=g.acc.some(a=>nrm(a)===nrm(g.i.value));g.i.classList.remove('bad','hintd');if(g.ok){g.i.classList.add('ok');g.i.disabled=true;g.i.value=g.acc[0];g.hn.textContent=''}});
  const n=G.filter(g=>g.ok).length,bad=G.filter(g=>!g.ok);scores.push(n);sc.append(h('span',{class:'pill'},'Lần '+round+': ',h('b',{},n+'/'+N)));
  const end=!bad.length||round===3;
  try{document.dispatchEvent(new CustomEvent('pk:score',{detail:{el:mount,label:'Dictation',stage:end?'final':round===1?'first':'retry',score:n,total:N}}))}catch(e){}
  if(end){done=true;bad.forEach(g=>{g.i.value=g.acc[0];g.i.disabled=true;g.i.classList.add('shown');g.hn.textContent=''});btn.hidden=true;again.hidden=false;paint();if(!bad.length)msg.textContent='🎉 Tuyệt vời! Đúng hết '+N+'/'+N+'.';return}
  round++;bad.forEach(g=>{const a=g.acc[0],p=round===2?a[0]:a.slice(0,a.length<=5?2:3);g.i.value=g.i.dataset.pre=p;g.i.classList.add('bad');g.hn.textContent='('+a.length+' chữ)'});btn.textContent='✔ Kiểm tra lần '+round;paint();bad[0].i.focus()};
 again.onclick=()=>{start();mount.scrollIntoView({behavior:'smooth'})};
 document.addEventListener('pk:score',e=>{if(e.detail&&e.detail.el!==mount)show()});
 body.hidden=true;start();
};
})();
