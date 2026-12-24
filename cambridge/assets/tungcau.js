/* tungcau.js – chế độ giáo viên: chữa bài "Từng câu" ở trang luyện từng Part.
   Nạp cuối cùng, sau split.js. Bọc EX.renderPart; học sinh (html.pk-hs) không thấy nút chọn.
   Dùng lại item của PK.flow (answered, correct, mark, lock, reveal, retry, reset) và khung giải thích .fb có sẵn:
     - .fb nằm trong câu (.qa, .sq): hiện tại chỗ
     - .fb gom ở cuối bài: đưa vào .tqex, ngay dưới thanh nút hoặc đầu khung câu hỏi
   Đổi qua lại "Cả bài" / "Từng câu" không xoá bài đang làm: nộp cả bài xong vẫn chữa được từng câu. */
(()=>{
const h=PK.h,KEY='pk-tungcau',R0=EX.renderPart;let LIVE=null;
/* ---------- nghe từng câu ----------
   Mốc thời gian của câu lấy theo thứ tự: file riêng của câu (q.aud), clips-<cấp độ>.json, q.clip, part.segs, dấu mark.ev trong lời nghe. */
let CL=null;
const level=(location.pathname.match(/cambridge\/(\w+)/)||[])[1];
const clips=()=>CL||(CL=fetch('../assets/clips-'+level+'.json?v=1').then(r=>r.ok?r.json():{}).catch(()=>({})));
let PL=null;
const stop=()=>{if(PL)PL.end()};
function listen(au,seg,btn){
 if(PL){const same=PL.btn===btn;PL.end();if(same)return}
 document.querySelectorAll('audio').forEach(a=>{if(!a.paused)a.pause()});
 const [s,e]=seg||[0,1e9];let ready=false;
 const seek=()=>{au.currentTime=s;ready=true};
 const tick=()=>{if(ready&&(au.currentTime>=e||au.currentTime<s-1.5))end()};
 const end=()=>{if(PL!==me)return;PL=null;au.removeEventListener('timeupdate',tick);au.removeEventListener('ended',end);au.removeEventListener('pause',paused);au.removeEventListener('loadedmetadata',seek);if(!au.paused)au.pause();btn.classList.remove('on')};
 const paused=()=>{if(ready&&!au.seeking)end()};
 const me=PL={au,seg,btn,end};btn.classList.add('on');
 if(au.readyState>0)seek();else au.addEventListener('loadedmetadata',seek,{once:true});
 au.addEventListener('timeupdate',tick);au.addEventListener('ended',end);au.addEventListener('pause',paused);
 const p=au.play();p&&p.catch(()=>{end();PK.toast('Chưa phát được, bấm lại nhé')})}
const teacher=()=>EX.isTeacher&&EX.isTeacher();

EX.renderPart=async(V,part,mount,mode)=>{
 const r=await R0(V,part,mount,mode);
 LIVE=null;
 if(mode==='practice'&&r.items&&r.items.length)try{setup(part,r)}catch(e){console.error('tungcau',e)}
 return r};

function setup(part,r){
 const card=r.card;let I=r.items;const N=I.length;
 const qs=(part.items||[]).filter(q=>!q.example&&q.no!=null),t=part.titleQ; /* bài hội thoại có cả dòng không đánh số */
 const Q=I.map((it,i)=>it.q||qs[i]||(t&&i===qs.length?t:{}));
 const no=I.map((it,i)=>Q[i].no||i+1);
 const boxes=[...card.querySelectorAll('.qa:not(.ex0)')];
 /* nối vạch: item theo thứ tự tên trên tranh, xếp lại theo số câu */
 if(I.every(it=>it.el&&it.el.matches('.lname'))&&qs.length)I=I.map(it=>[(qs.find(q=>q.text===it.el.textContent.trim())||{}).no||99,it]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
 const el=I.map((it,i)=>it.el||boxes.find(b=>{const n=b.querySelector('.qn');return n&&n.textContent.trim()===String(no[i])})||boxes[i]||card);
 const gapOf=I.map((it,i)=>el[i].matches('.mvorow')?[...card.querySelectorAll('.mvgap')].find(g=>g.querySelector('small').textContent.trim()===String(no[i])):null);
 /* gap in a text: its answer row may sit in the other box */
 const mate=I.map((it,i)=>{const s=[...card.querySelectorAll('.sq')].find(x=>x.querySelector('.qn').textContent.trim()===String(no[i]));return s&&!s.contains(el[i])?s:null});
 const hl=el.map(e=>e.classList.contains('pg')||e===card?null:e.matches('input')?e.closest('.qa,.odin,.czin,.flw')||e:e);
 I.forEach((it,i)=>{const o=hl[i]&&hl[i].offsetParent===null&&hl[i].isConnected?card.querySelectorAll('.odin')[i]:null;if(o)hl[i]=o});
 /* ô nằm trên trang tranh (Starters L3, RW1): tô các ô của câu */
 const spotsOf=I.map((it,i)=>part.ondoc==='tick'?[...card.querySelectorAll('.odbtn')].filter(b=>b.title.startsWith('Câu '+no[i]+' ')):[]);
 spotsOf.forEach((s,i)=>{if(s.length)hl[i]=s[0]});
 const shared=el.filter(e=>e===el[0]).length>1;
 const box=[...card.querySelectorAll('.sp')].find(x=>x.querySelector(':scope>.spa')),sp=box&&box.querySelector('.spb');
 const one=!sp&&part.type==='choice'&&!shared&&!card.querySelector('.k5bank,.sheet .pages .pg,.odgrp,.mvstory,.dl')&&el.every(e=>e.classList.contains('qa'));
 const st=I.map(()=>'');let cur=0,on=false;
 const ph=new Map(); /* .fb đang mượn → chỗ cũ */

 const sw=h('div',{class:'tqsw pk-tonly',role:'group','aria-label':'Cách chữa bài'},h('button',{type:'button','aria-pressed':'true'},'📄 Cả bài'),h('button',{type:'button','aria-pressed':'false'},'🎯 Từng câu'));
 const nums=h('div',{class:'tqn'},...I.map((it,i)=>h('button',{type:'button','aria-label':'Câu '+no[i],onclick:()=>go(i)},String(no[i]))));
 const B=(s,f,c)=>{const b=h('button',{type:'button',class:c||''},s);b.onclick=f;return b};
 const bk=B('✔ Kiểm tra',()=>check(),'y'),ba=B('💡 Đáp án',()=>show()),br=B('↺ Làm lại câu này',()=>redo()),bl=B('',()=>{const c=clipOf(cur);c&&listen(c.au,c.seg,bl)},'l'),
  bs=B('📜',()=>script()),bn=B('Câu sau ▶',()=>go(cur+1),'nx'),bn2=B('▶',()=>go(cur+1),'nx2');
 bs.append(h('span',{class:'tqw'},' Lời nghe'));bn2.setAttribute('aria-label','Câu sau');bs.setAttribute('aria-label','Lời nghe');
 let SG=null;
 const clipOf=i=>{const n=no[i],b=boxes.find(x=>x.contains(el[i]))||el[i],own=b!==card&&b.querySelector('.kclip audio');
  if(Q[i].aud&&own)return {au:own,seg:null};
  const au=card.querySelector('.rub audio');if(!au||!SG)return null;
  const m=card.querySelector('mark.ev[data-t0][data-q="'+n+'"]');
  const seg=SG[n]||Q[i].clip||(part.segs||{})[n]||(m&&[+m.dataset.t0,+m.dataset.t1]);return seg?{au,seg}:null};
 if(part.audio)clips().then(c=>{const k=String([].concat(part.audio)[0]).split('/').pop().replace(/\.\w+$/,'');SG=c[k]||{};if(on)paint()});
 const bar=h('div',{class:'tqbar'},h('div',{class:'tqr'},nums,bn2),h('div',{class:'tqb'},bl,bk,ba,br,bs,bn));
 const ex=h('div',{class:'tqex','aria-live':'polite'});

 const fbs=()=>[...card.querySelectorAll('.fb')];
 const fbOf=I.map(()=>null);
 const findFb=i=>{const b=mate[i]||el[i].closest('.qa,.sq')||el[i];const f=b!==card&&!b.classList.contains('pg')&&b.querySelector('.fb');if(f)return f;
  const n=String(no[i]);return fbs().find(x=>new RegExp('^\\s*(Câu |Question )?'+n+'\\s*[.:]').test(x.textContent))||null};
 const back=()=>{ph.forEach((c,f)=>{c.replaceWith(f)});ph.clear()};
 const near=(f,i)=>{const b=f.closest('.qa,.sq');return b&&b.offsetParent!==null&&(b===el[i]||b.contains(el[i])||b===mate[i]||el[i].contains(b))};
 const lend=()=>{back();const f=fbOf[cur]||(fbOf[cur]=findFb(cur));if(!st[cur]||!f||f.hidden||near(f,cur))return f;
  const c=document.createComment('fb');f.replaceWith(c);ph.set(f,c);ex.append(f);return f};

 const target=i=>{const e=el[i];return e.matches('input,.czbtn')?e:e.querySelector('input.gap')};
 function paint(){
  I.forEach((it,i)=>{const me=i===cur;
   [hl[i],mate[i],gapOf[i],...spotsOf[i]].forEach(e=>{if(!e)return;e.classList.toggle('tqon',me);if(one)e.classList.toggle('tqhide',!me);else if(e.matches('.qa,.sq,.mvorow'))e.classList.toggle('tqdim',!me)})});
  if(one)card.querySelectorAll('.qa.ex0').forEach(e=>e.classList.add('tqhide'));
  [...nums.children].forEach((b,i)=>{b.className=st[i]+(i===cur?' on':'')});
  const d=I[cur].locked&&fbOf[cur]&&!fbOf[cur].hidden||st[cur]==='see'||(st[cur]&&!fbOf[cur]);
  bk.hidden=!!st[cur];ba.hidden=!!d;br.hidden=!st[cur];bn.hidden=bn2.hidden=cur===N-1;
  bl.hidden=!clipOf(cur);bl.replaceChildren('🔊 Nghe',h('span',{class:'tqw'},' câu '+no[cur]));bl.setAttribute('aria-label','Nghe câu '+no[cur]);bs.hidden=!card.querySelector('.tscript');
  card.querySelectorAll('mark[data-q]').forEach(m=>m.classList.toggle('tqm',!!st[cur]&&m.dataset.q===String(no[cur])));
  card.querySelectorAll('mark.flev').forEach(m=>m.classList.toggle('tqm',m.dataset.n===String(no[cur])));
  card.classList.toggle('tqdone',!!st[cur]);
  lend();
  if(EX.wantGap)EX.wantGap(card,st[cur]?null:target(cur))}
 const zb=()=>{const z=document.querySelector('.zbar');return z?z.offsetHeight:0};
 /* điện thoại: tranh đề dính phía trên câu hỏi, câu đang chữa phải nằm dưới tranh */
 const picH=()=>{const p=card.querySelector('.sheet>.pages'),e=hl[cur];if(!p||!e||p.contains(e)||getComputedStyle(p).position!=='sticky')return 0;return p.getBoundingClientRect().right>e.getBoundingClientRect().left+20?p.offsetHeight+6:0};
 /* nối tên với người: vùng cần thấy gồm cả tên và người trong tranh */
 const area=e=>{const R=e.getBoundingClientRect();if(!st[cur]||!e.matches('.lname,.mvname'))return R;const pg=e.closest('.pg');if(!pg)return R;
  const a=Q[cur].answer||(qs.find(q=>q.no===no[cur])||{}).answer,m=(part.markers||[]).find(x=>x.label===a),y=m?m.y:((part.spots||{})[a]||[])[1];if(y==null)return R;
  const P=pg.getBoundingClientRect(),sy=P.top+P.height*y/100,t=Math.min(R.top,sy-45),b=Math.max(R.bottom,sy+45);return {top:t,bottom:b,height:b-t}};
 function see(first){
  bar.style.setProperty('--tqz',zb()+'px');
  const bank=!st[cur]&&card.querySelector('.flstick,.k5bank,.flpal,.odpal');
  card.style.setProperty('--tqt',zb()+bar.offsetHeight+6+'px');
  const top=zb()+bar.offsetHeight+14+(bank&&!bank.contains(hl[cur])&&getComputedStyle(bank).position==='sticky'?bank.offsetHeight+6:0)+(!sp&&ex.firstChild?ex.offsetHeight+8:0)+picH();
  const inBox=e=>{const b=e&&e.closest('.spa,.spb');if(!b)return false;const R=e.getBoundingClientRect(),P=b.getBoundingClientRect();
   if(R.top<P.top+8||R.bottom>P.bottom-8)b.scrollTop+=R.top-P.top-(R.height>P.height*.7?10:Math.max(10,(P.height-R.height)/2.6));return true};
  const f=fbOf[cur],home=()=>{const y=wrapTop();if(Math.abs(y)>4)window.scrollBy(0,y)};
  const wrapTop=()=>{const m=bar.previousElementSibling;const y=m?m.getBoundingClientRect().bottom+12:bar.getBoundingClientRect().top;return y-zb()};
  if(sp){home();inBox(card.querySelector('.spa mark.tqm')||gapOf[cur]);inBox(hl[cur]);inBox(mate[cur]);if(!st[cur])return;if(ex.firstChild){sp.scrollTop=0;inBox(ex)}
   else if(f&&!f.hidden){const F=f.getBoundingClientRect(),P=sp.getBoundingClientRect();if(F.bottom>P.bottom-8)sp.scrollTop+=Math.min(F.bottom-P.bottom+10,F.top-P.top-10)}return}
  if(one){home();return}
  const e=hl[cur];if(!e){if(!first)return;home();return}
  const R=area(e);if(R.top<top||R.bottom>innerHeight-10)window.scrollBy(0,R.top-top-(R.height>innerHeight-top?0:(innerHeight-top-R.height)/3));
  if(st[cur]&&f&&!f.hidden&&!ex.firstChild){const F=f.getBoundingClientRect();if(F.bottom>innerHeight-10)window.scrollBy(0,Math.min(F.bottom-innerHeight+14,F.top-top))}}
 function go(i){if(i!==cur)stop();cur=Math.max(0,Math.min(N-1,i));paint();nums.children[cur].scrollIntoView({block:'nearest',inline:'center'});see(true)}
 function finish(res){const it=I[cur];it.lock(true);it.reveal();st[cur]=res;
  /* ô trống trong bài hiện luôn đáp án đúng */
  const g=gapOf[cur],v=g&&g.querySelector('.gv');if(v&&res!=='ok'){const a=[].concat(Q[cur].answer)[0],was=v.textContent.trim();v.replaceChildren(...(res==='bad'?[h('s',{},was),' ']:[]),h('b',{class:'tqk'},a))}
  paint();see(false)}
 /* tô màu trên tranh: các câu dùng chung một tranh, chỉ báo đúng sai ở vật của câu này */
 function mark(it,ok){
  const spots=shared?[...card.querySelectorAll('.odspot,.mvspot')]:[];const was=spots.map(s=>s.className);it.mark(ok);
  const c=[].concat((part.objs||{})[Q[cur].object]||[]).slice(-2);
  spots.forEach((s,k)=>{if(c.length&&(Math.abs(parseFloat(s.style.left)-c[0])>.2||Math.abs(parseFloat(s.style.top)-c[1])>.2))s.className=was[k]})}
 function check(){const it=I[cur];if(!(it.answered()||shared&&!Q[cur].write&&I.some(x=>x.answered())))return PK.toast('Chọn đáp án cho câu '+no[cur]+' trước nhé');
  it.ok=it.correct();mark(it,it.ok);finish(it.ok?'ok':'bad')}
 function show(){const it=I[cur];if(st[cur]){finish(st[cur]);return}if(it.answered()&&!shared)return check();finish('see')}
 function redo(){const it=I[cur],f=fbOf[cur];back();
  if(shared){it.ok=false;it.lock(false);it.retry();if(f)f.hidden=true;card.querySelectorAll('.odspot.key,.mvspot.key').forEach(s=>{if(s.dataset.n===String(no[cur])){s.classList.remove('key','ok','bad');s.style.boxShadow='';delete s.dataset.n}})}
  else{it.reset();it.lock(false)}
  st[cur]='';paint();see(false)}
 function script(){const t=card.querySelector('.tscript');r.showT&&r.showT();if(t.previousElementSibling)t.previousElementSibling.hidden=false;t.hidden=!t.hidden;if(!t.hidden)window.scrollBy(0,t.getBoundingClientRect().top-zb()-bar.offsetHeight-20)}

 function set(v,quiet){
  if(v===on)return;on=v;[...sw.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(!!i===v)));
  card.classList.toggle('tq',v);
  if(v){
   const at=box||card.querySelector('.pbar')||card.querySelector('.rub');
   if(sp)at.before(bar);else at.after(bar);
   if(sp){const k=box.querySelector('.spb .czbank,.spb .bank');k?k.after(ex):sp.prepend(ex)}else bar.after(ex);
   card.querySelectorAll('.ch:not(.words)').forEach(c=>{const b=[...c.children];if(b.length>1&&b.length<5&&b.every(x=>x.textContent.trim().length>1&&!/^(yes|no|true|false|right|wrong)$/i.test(x.textContent.trim())&&!x.classList.contains('sw')&&!x.querySelector('img,i,b')))c.classList.add('tqabc')});
   I.forEach((it,i)=>{fbOf[i]=fbOf[i]||findFb(i);st[i]=it.locked?(it.ok?'ok':st[i]==='see'?'see':'bad'):''});
   const k=st.findIndex(s=>s!=='ok');cur=k<0?0:k;dispatchEvent(new Event('resize'));paint();if(!quiet)see(true)}
  else{stop();back();ex.remove();bar.remove();EX.wantGap&&EX.wantGap(card,null);card.querySelectorAll('.tqon,.tqdim,.tqhide,.tqm').forEach(e=>e.classList.remove('tqon','tqdim','tqhide','tqm'))}}
 sw.children[0].onclick=()=>{sessionStorage.removeItem(KEY);set(false)};
 sw.children[1].onclick=()=>{sessionStorage.setItem(KEY,'1');set(true)};
 /* chạm vào câu nào thì thanh nút theo câu đó */
 card.addEventListener('pointerdown',e=>{if(!on||e.target.closest('.tqbar,.flchip,.k5chip'))return;const i=I.findIndex((it,k)=>[hl[k],mate[k]].some(x=>x&&x.contains(e.target)));if(i>=0&&i!==cur){stop();cur=i;paint()}},true);
 /* có khung từ: chạm vào chỗ trống chỉ để chọn chỗ, không mở bảng chọn */
 card.addEventListener('click',e=>{const b=e.target.closest('.czbtn');if(on&&b&&!b._flFilling&&!b._drop&&card.querySelector('.czbank .flchip')&&!card.classList.contains('picking')){e.preventDefault();e.stopImmediatePropagation()}},true);
 LIVE={card,on:()=>on,check:()=>st[cur]?go(cur+1):check(),go:d=>go(cur+d),I,st,no,goto:go,show,redo,set,clipOf,one,shared,el,hl,mate,fbOf,cur:()=>cur};
 EX.tungCau=LIVE;
 /* EX.printBar gắn sau khi renderPart xong */
 setTimeout(()=>{const p=card.querySelector('.pbar');if(!p)return;p.append(sw);if(teacher()&&sessionStorage.getItem(KEY))set(true,true)},0)}

document.addEventListener('keydown',e=>{const L=LIVE;if(!L||!L.on()||!L.card.isConnected||e.ctrlKey||e.metaKey||e.altKey)return;
 const inp=e.target.matches&&e.target.matches('input,textarea,select');
 /* vừa chạm từ hoặc đáp án xong, Enter là kiểm tra */
 const picked=e.target.closest('.flchip,.k5chip,.ch button,.mvopt,.czbtn'+(L.card.querySelector('.czbank .flchip')?',.bopt':''))&&(L.st[L.cur()]||L.I[L.cur()].answered());
 if(e.key==='Enter'&&(inp||picked||!e.target.closest('button,a,[role=button]'))){e.preventDefault();e.stopPropagation();L.check()}
 else if(!inp&&(e.key==='ArrowRight'||e.key==='PageDown')){e.preventDefault();L.go(1)}
 else if(!inp&&(e.key==='ArrowLeft'||e.key==='PageUp')){e.preventDefault();L.go(-1)}},true);
})();
