/* Peekaboo: decode obfuscated lesson data; transcript locked until Final Review of Step 2 */
(function(){
const K='pk-ielts-7c3e';
const dec=s=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^K.charCodeAt(i%K.length);return new TextDecoder().decode(u)};
const X=window.PKX={dec,run:s=>{new Function(dec(s))()},trHtml:null};
let player=null,stopAt=0,curB=null;
const stopP=()=>{if(player)player.pause();if(curB){curB.classList.remove('on');curB.textContent='🔊'}curB=null};
X.tr=(enc,audio)=>{
 const box=document.getElementById('trbox');if(!box)return;
 X.trHtml=dec(enc);
 const msg=box.querySelector('.trmsg'),body=box.querySelector('.trbody');
 const open=()=>{if(box.classList.contains('open'))return;box.classList.add('open');body.innerHTML=X.trHtml;body.hidden=false;msg.innerHTML='✅ Transcript đã mở. Câu chứa đáp án được <mark class="qa">tô vàng</mark>, bấm 🔊 để nghe lại đúng đoạn đó.'};
 X.openTranscript=open;
 body.addEventListener('click',e=>{const b=e.target.closest('.trplay');if(!b)return;
  if(!player){player=new Audio(audio);player.addEventListener('timeupdate',()=>{if(stopAt&&player.currentTime>=stopAt){stopAt=0;stopP()}})}
  if(curB===b){stopP();return}stopP();
  if(window.PK&&PK.player)try{PK.player.pause()}catch(_){}
  player.currentTime=parseFloat(b.dataset.s);stopAt=parseFloat(b.dataset.e);player.play();curB=b;b.classList.add('on');b.textContent='⏸'});
 /* unlock when the Step 2 task reaches Final Review (answers shown) */
 const watch=()=>{const b2=document.getElementById('b2'),b3=document.getElementById('b3');if(!b2)return;
  const cards=[];let n=b2.nextElementSibling;while(n&&n!==b3){cards.push(n);n=n.nextElementSibling}
  const chk=()=>{if(cards.some(c=>[...c.querySelectorAll('.fb')].some(f=>!f.hidden)))open()};
  const mo=new MutationObserver(chk);cards.forEach(c=>mo.observe(c,{subtree:true,attributes:true,attributeFilter:['hidden','class']}));};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();
};
})();
