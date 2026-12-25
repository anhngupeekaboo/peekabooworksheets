/* IELTS 4.0–5.5: khối thêm cho trang bài. Dùng cùng peek.js, bank.js */
(function(){
const $$=(s,r=document)=>[...r.querySelectorAll(s)],I=window.I45={};
/* tìm chỗ gắn thanh điểm và chạy các khối trên trang */
I.gaps=(id,opt)=>{const box=document.getElementById(id),it=$$('input.gap',box).map(i=>PK.gapItem(i,{a:i.dataset.a.split('|'),ex:1},{fb:i.closest('.q')&&i.closest('.q').querySelector('.fb')}));PK.flow(document.getElementById(id+'f'),it,Object.assign({unit:'chỗ trống'},opt));return it};
I.mcq=(id,data)=>PK.flow(document.getElementById(id+'f'),PK.mcq(document.getElementById(id),data));
I.bank=(id,words)=>{const b=PK.wordBank(document.getElementById(id+'b'),words);PK.flow(document.getElementById(id+'f'),$$('#'+id+' .slot').map(s=>b.slot(s,[s.dataset.a],s.parentElement.querySelector('.fb'))),{unit:'ô',onStage:s=>{if(s==='first')b.unpick()}})};
I.uj=(id,ss)=>PK.flow(document.getElementById(id+'f'),$$('#'+id+' .uj').map((b,i)=>PK.unjumble(b.querySelector('div'),ss[i],b.querySelector('.fb'),17+i*31)),{unit:'câu'});
I.write=(id,mn)=>{const t=document.getElementById(id),c=document.getElementById(id+'c'),bar=document.getElementById(id+'p'),m=document.getElementById(id+'m'),b=document.getElementById(id+'s');
 const n=()=>(t.value.match(/[A-Za-z0-9’'%]+/g)||[]).length,u=()=>{const k=n();c.textContent=k+' / '+mn+' từ'+(k>=mn?' ✔ Đủ rồi, giỏi quá!':'');bar.style.width=Math.min(100,k/mn*100)+'%'};
 t.addEventListener('input',u);u();
 b.onclick=()=>{if(m.hidden&&n()<Math.min(mn,15)){PK.toast('Em viết bài của mình trước rồi mới xem bài mẫu nhé!');t.focus();return}m.hidden=!m.hidden;b.textContent=m.hidden?'👀 Xem bài mẫu':'🙈 Ẩn bài mẫu'}};
I.timer=(id,mins)=>{const b=document.getElementById(id),o=b.querySelector('output');let h,left;const show=()=>{o.textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0')};
 const run=(s)=>{clearInterval(h);b.classList.remove('end');left=s;show();const end=Date.now()+s*1000;h=setInterval(()=>{left=Math.max(0,Math.round((end-Date.now())/1000));show();if(!left){clearInterval(h);b.classList.add('end');PK.toast('⏰ Hết giờ rồi!')}},250)};
 $$('button[data-s]',b).forEach(x=>x.onclick=()=>run(+x.dataset.s));b.querySelector('[data-x]').onclick=()=>{clearInterval(h);left=mins*60;b.classList.remove('end');show()};left=mins*60;show()};
document.addEventListener('DOMContentLoaded',()=>{
 $$('.up button').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
 $$('.aq').forEach(q=>{const p=$$('.ai p',q),b=q.querySelector('[data-show]');b.onclick=()=>{const on=p[0].hidden;p.forEach(x=>x.hidden=!on);b.textContent=on?'🙈 Ẩn câu mẫu':'👀 Xem câu mẫu'};
  const s=q.querySelector('[data-play]');s&&(s.onclick=()=>PK.play(s.dataset.play))});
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
})();
