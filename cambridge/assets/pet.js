/* pet.js – PET (B1 Preliminary) add-on, loaded after exam.js on the PET site only.
   Practice pages work as before; this only adds to the answer explanations at Final Review:
   - the sentence that holds each answer (<mark class="ev" data-q>) turns yellow in the
     transcript (Listening) or in the text (Reading Part 2, 3)
   - Listening: "▶ Nghe lại đoạn có đáp án" in each explanation and ▶ beside each yellow
     sentence play just that part of the audio (data-t0 / data-t1, from the build). */
(()=>{
const h=PK.h;
const R0=EX.renderPart;
let PLAY=null;
function playSeg(au,t0,t1,btn){
 if(PLAY)PLAY.stop();
 const stop=()=>{au.pause();au.removeEventListener('timeupdate',tu);btn.classList.remove('on');PLAY=null};
 const tu=()=>{if(au.currentTime>=t1)stop()};
 au.currentTime=t0;au.addEventListener('timeupdate',tu);au.play();btn.classList.add('on');
 PLAY={stop,btn}}
const segBtn=(au,t0,t1,label)=>{const b=h('button',{type:'button',class:'pseg'},label);
 b.onclick=e=>{e.preventDefault();e.stopPropagation();if(PLAY&&PLAY.btn===b){PLAY.stop();return}playSeg(au,t0,t1,b)};return b};

EX.renderPart=async(V,part,mount,mode)=>{
 const r=await R0(V,part,mount,mode);
 if(!part.ui)return r;
 const card=r.card;card.classList.add('pet');
 try{
  r.items.forEach(it=>{const rv=it.reveal,rs=it.reset;
   it.reveal=()=>{rv();card.classList.add('pet-rv')};
   it.reset=()=>{rs();card.classList.remove('pet-rv')}});
  const au=card.querySelector('.rub audio');
  if(au){
   const T={};
   card.querySelectorAll('mark.ev[data-first][data-t0]').forEach(m=>{
    T[m.dataset.q]=[+m.dataset.t0,+m.dataset.t1];
    m.before(segBtn(au,+m.dataset.t0,+m.dataset.t1,'▶ '+m.dataset.q))});
   const qs=(part.items||[]).filter(q=>!q.example);
   const boxes=[...card.querySelectorAll('.apanel > .qa:not(.ex0)')];
   qs.forEach((q,i)=>{const t=T[q.no];const fb=boxes[i]&&boxes[i].querySelector('.fb');if(!t||!fb)return;
    fb.append(h('div',{class:'pfb'},segBtn(au,t[0],t[1],'▶ Nghe lại đoạn có đáp án')))})}
 }catch(e){console.error('pet',part.ui,e)}
 return r};
})();
