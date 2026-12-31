/* GRF KET A · Day 1 mẫu mới.
   D1.mcq / D1.pmcq : câu trắc nghiệm cho PK.flow, lần làm lại có gợi ý, lần xem đáp án tô vàng câu chứa đáp án.
   LOP.run          : bài dạy trên lớp, có Chế độ thi và Chế độ sửa từng câu.
   LOP.instant      : luyện nhanh, bấm là biết đúng sai. */
(function(){
const PK=window.PK,h=PK.h,ABC='ABC';
const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
/* tô vàng các cụm chữ trong một khối; trả về hàm gỡ */
const paint=(box,marks)=>{if(!box||!marks||!marks.length)return()=>{};const old=box.innerHTML;let s=old;marks.forEach(m=>{s=s.replace(new RegExp(esc(m)),'<mark class="hl">$&</mark>')});box.innerHTML=s;return()=>{box.innerHTML=old}};
const script=(d,dir)=>{
 const box=h('div',{class:'tscript'});
 d.lines.forEach((l,i)=>{const p=h('p',{},h('b',{class:'sp'},l[0]+': '));const t=h('span',{});t.textContent=l[1];p.append(t);if(i===d.key[0])paint(t,[d.key[1]]);box.append(p)});
 const b=h('button',{class:'kbtn',type:'button'},'🔊 Nghe lại câu chứa đáp án');b.onclick=()=>PK.play(dir+d.keyAudio);box.append(b);return box};
const D1=window.D1={paint,script};
/* Giáo viên, văn phòng đã đăng nhập thì mở đáp án lúc nào cũng được. Máy chưa đăng nhập: lớp chọn một đáp án (hoặc đã nộp bài ở Chế độ thi) rồi mới mở,
   đúng quy định "làm trước, xem đáp án sau" của web (assign/nop-truoc.js đọc cờ __pkn). */
const STAFF=(()=>{try{const q=new URLSearchParams(location.search);return !q.has('b')&&!q.has('giao')&&!sessionStorage.getItem('pka-assign')&&!!(sessionStorage.getItem('pk-teacher')||sessionStorage.getItem('pk-office'))}catch(e){return false}})();

/* nội dung một câu: Reading (thẻ văn bản + 3 lựa chọn chữ), Listening (câu hỏi + 3 tranh), hoặc câu chữ thường (có thể kèm 1 tranh) */
D1.body=(d,dir,skip)=>{
 let btns,el;
 if(d.bk){const cr=skip?null:SACH.crop(d.bk,d.ph);
  btns=(d.abc?['','','']:d.opts).map((o,j)=>h('button',{class:'opt',type:'button','aria-pressed':'false','aria-label':d.abc?'Đáp án '+ABC[j]:null},h('b',{},ABC[j]),d.abc?null:h('span',{html:o})));
  el=h('div',{class:'bkq'+(d.abc?' abc':'')+(d.once?' once':'')},cr,h('div',{},d.seg?SACH.audio(d.track,d.seg):null,d.q?h('div',{class:'stem',html:d.q}):null,h('div',{class:'opts'},btns)));return {el,btns}}
 if(d.pics){btns=d.pics.map((p,j)=>h('button',{class:'iopt',type:'button','aria-pressed':'false','aria-label':'Picture '+ABC[j]},h('img',{src:dir+p[0],alt:'Picture '+ABC[j],loading:'lazy'}),h('b',{},ABC[j])));
  el=h('div',{class:'d1l'},h('div',{class:'stem'},d.q),h('div',{class:'iopts'},btns))}
 else{btns=d.opts.map((o,j)=>h('button',{class:'opt',type:'button','aria-pressed':'false'},h('b',{},ABC[j]),h('span',{html:o})));
  if(d.card)el=h('div',{class:'rq'},h('div',{html:d.card}),h('div',{},d.q?h('div',{class:'stem'},d.q):null,h('div',{class:'opts'},btns)));
  else if(d.img)el=h('div',{},d.q?h('div',{class:'stem',html:d.q}):null,h('div',{class:'pq'},h('img',{src:dir+d.img,alt:'Picture',loading:'lazy'}),h('div',{class:'opts'},btns)));
  else el=h('div',{},d.q?h('div',{class:'stem',html:d.q}):null,h('div',{class:'opts'},btns))}
 return {el,btns}};
const sayBtn=(d,dir,n)=>d.say?h('button',{class:'say sayq',type:'button','aria-label':'Nghe câu hỏi '+n,onclick:()=>{document.querySelectorAll('audio').forEach(a=>a.pause());PK.play(dir+d.say)}},'🔊'):null;
/* bài nghe trong sách: nghe lại câu chứa đáp án và xem lời nghe, đều từ file trong máy */
const more=(fb,d)=>{if(d.key2)fb.append(SACH.key(d.track,d.key2));if(d.tr)fb.append(SACH.script(d.tr,d.trp))};
const answer=d=>'<span class="k">Đáp án: '+ABC[d.a]+(d.opts?'. '+d.opts[d.a]:d.lab?' ('+d.lab+')':d.pics?' ('+d.pics[d.a][1]+')':'')+'</span><br>'+d.ex;
/* các câu trắc nghiệm cho PK.flow: Lần 1 không gợi ý · Retry có gợi ý · Final Review có giải thích */
D1.mcq=(container,data,opt={})=>{
 const dir=opt.dir||'',start=opt.start||1;
 return data.map((d,k)=>{
  const mark=h('span',{class:'mark'}),fb=h('div',{class:'fb',hidden:true}),hint=h('div',{class:'hintbox',hidden:true});
  const {el,btns}=D1.body(d,dir);
  const pre=d.audio?h('div',{class:'aud'},h('span',{},'🎧 Câu '+(start+k)),h('audio',{controls:true,preload:'none',src:dir+d.audio})):null;
  const say=sayBtn(d,dir,start+k);
  const q=h('div',{class:'q'},h('div',{class:'qt'},h('span',{class:'qn'},start+k),say,h('div',{style:'flex:1'},pre,el),mark),hint,fb);
  container.append(q);
  let sel=-1,undo=()=>{};
  const it={ok:false,locked:false,
   answered:()=>sel>=0,correct:()=>sel===d.a,focus:()=>q.scrollIntoView({behavior:'smooth',block:'center'}),
   mark:ok=>{q.classList.toggle('ok',ok);q.classList.toggle('bad',!ok);mark.className='mark '+(ok?'ok':'bad');mark.textContent=ok?'✓ Đúng':'✗ Sai'},
   lock:b=>{it.locked=b;btns.forEach(x=>x.disabled=b);q.classList.toggle('lock',b&&it.ok)},
   retry:()=>{sel=-1;btns.forEach(x=>x.setAttribute('aria-pressed','false'));q.classList.remove('bad');mark.textContent='';if(d.hint){hint.innerHTML='💡 <b>Gợi ý:</b> '+d.hint;hint.hidden=false}},
   reveal:()=>{q.classList.add('final');btns.forEach((x,j)=>{x.classList.toggle('right',j===d.a);x.classList.toggle('wrong',j===sel&&j!==d.a)});hint.hidden=true;
    fb.innerHTML=answer(d);if(d.tense)fb.append(h('div',{class:'tense',html:'🕒 <b>Thì trong câu hỏi:</b> '+d.tense}));if(d.lines)fb.append(script(d,dir));more(fb,d);fb.hidden=false;
    if(d.mark)undo=paint(q.querySelector('.tx-b'),d.mark)},
   reset:()=>{sel=-1;it.ok=false;it.lock(false);q.className='q';mark.textContent='';fb.hidden=true;hint.hidden=true;undo();undo=()=>{};btns.forEach(x=>{x.setAttribute('aria-pressed','false');x.classList.remove('right','wrong')})}};
  btns.forEach((b,j)=>b.addEventListener('click',()=>{if(it.locked)return;sel=j;btns.forEach((x,i)=>x.setAttribute('aria-pressed',String(i===j)))}));
  return it})};
/* bài tập ngắn trong sách (nối, chọn a b c, điền từ): mỗi dòng một câu, chạy với D1.flow.
   d.kind: 'abc' (3 nút a b c, d.a = số thứ tự) · 'sel' (chọn trong opts, d.a = chữ) · 'txt' (gõ, d.a = [các cách viết đúng], d.first = chữ cái cho sẵn) */
D1.fill=(container,data,opt={})=>{const start=opt.start||1,box=h('div',{class:'fills'});container.append(box);
 return data.map((d,k)=>{const mark=h('span',{class:'mark'}),fb=h('div',{class:'fb',hidden:true}),hint=h('div',{class:'hintbox',hidden:true});let get,set,dis,sol,ctl;
  const no=start+k;
  if(d.kind==='abc'){let v=-1;const B=['a','b','c'].map((t,j)=>h('button',{class:'opt',type:'button','aria-pressed':'false','aria-label':'Câu '+no+' đáp án '+t},h('b',{},t)));B.forEach((b,j)=>b.onclick=()=>{v=j;B.forEach((x,i)=>x.setAttribute('aria-pressed',String(i===j)))});
   ctl=h('div',{class:'abc3'},B);get=()=>v<0?'':String(v);set=x=>{v=x===''?-1:+x;B.forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===v));b.classList.remove('right','wrong')})};dis=b=>B.forEach(x=>x.disabled=b);sol=()=>{B.forEach((b,i)=>{b.classList.toggle('right',i===d.a);b.classList.toggle('wrong',i===v&&i!==d.a)})}}
  else if(d.kind==='sel'){ctl=h('select',{'aria-label':'Câu '+no},h('option',{value:''},'Chọn…'),d.opts.map(o=>h('option',{value:o},o)));get=()=>ctl.value;set=x=>ctl.value=x;dis=b=>ctl.disabled=b;sol=()=>{}}
  else{ctl=h('input',{type:'text',autocomplete:'off',autocapitalize:'off',spellcheck:'false','aria-label':'Câu '+no,placeholder:d.first?d.first+'…':''});get=()=>ctl.value.trim();set=x=>ctl.value=x;dis=b=>ctl.disabled=b;sol=()=>{}}
  const nm=s=>PK.norm(s).replace(/[()]/g,''),right=()=>d.kind==='abc'?get()===String(d.a):d.kind==='sel'?get()===d.a:d.a.some(x=>nm(x)===nm(get()));
  const q=h('div',{class:'q fq'},h('div',{class:'qt'},h('span',{class:'qn'},no),h('div',{style:'flex:1'},ctl),mark),hint,fb);box.append(q);
  const it={ok:false,locked:false,answered:()=>get()!=='',correct:right,focus:()=>q.scrollIntoView({behavior:'smooth',block:'center'}),
   mark:ok=>{q.classList.toggle('ok',ok);q.classList.toggle('bad',!ok);mark.className='mark '+(ok?'ok':'bad');mark.textContent=ok?'✓ Đúng':'✗ Sai'},
   lock:b=>{it.locked=b;dis(b)},retry:()=>{set('');q.classList.remove('bad');mark.textContent='';if(d.hint){hint.innerHTML='💡 <b>Gợi ý:</b> '+d.hint;hint.hidden=false}},
   reveal:()=>{hint.hidden=true;sol();fb.innerHTML='<span class="k">Đáp án: '+(d.kind==='abc'?'abc'[d.a]:d.kind==='sel'?d.a:d.a[0])+'</span> · '+d.ex;fb.hidden=false},
   reset:()=>{it.ok=false;it.lock(false);set('');q.className='q fq';mark.textContent='';fb.hidden=true;hint.hidden=true}};
  return it})};
/* PK.flow theo bảng "cách xử lí từng dạng bài": Lần 1 đúng hết thì hiện luôn đáp án và giải thích, không bắt bấm thêm.
   Trên điện thoại thanh nộp bài dính cuối màn hình (lớp .stick). D1.ALL giữ mọi câu của trang để In đáp án. */
D1.ALL=[];D1.BEFORE=[];
D1.flow=(mount,items,opt={})=>{mount.classList.add('stick');D1.ALL.push(items);const user=opt.onCheck,N=items.length;
 return PK.flow(mount,items,Object.assign({},opt,{onCheck:(st,sc)=>{user&&user(st,sc);if(sc!==N)return;
  const b=[...mount.querySelectorAll('.btn')].find(x=>/Final Review/.test(x.textContent));if(!b)return;b.click();
  const m=mount.querySelector('.msg');if(m)m.textContent='🎉 Đúng hết '+N+'/'+N+(st==='first'?' ngay Lần 1':'')+'! Đáp án và giải thích đã hiện ở từng câu.'}}))};
/* Dictation theo lượt, như theme/dict.js của web nhưng cho ô kéo thả: Lần 1 tự điền → Lần 2 ô sai có chữ cái đầu → Lần 3 ô sai hiện 2–3 chữ cái → hiện đáp án.
   opt.hint(i, mức): vẽ gợi ý cho ô thứ i (0 = xoá, 1 = chữ cái đầu, 2 = nhiều chữ hơn); opt.steps: dãy 4 bước để tô bước đang làm. */
D1.mask=(w,lv)=>(lv===1?w[0]:w.slice(0,w.length<=5?2:3))+'…';
D1.slotHint=(s,lv)=>{let x=s.querySelector('.lh');if(!lv){if(x)x.remove();return}if(!x){x=h('span',{class:'lh'});s.append(x)}const a=s.dataset.a.split('|')[0];x.textContent=D1.mask(a,lv)+' ('+a.length+' chữ)'};
D1.rounds=(mount,items,opt={})=>{
 mount.classList.add('stick');D1.ALL.push(items);
 const N=items.length,NAME=['Lần 1','Lần 2 · gợi ý chữ cái đầu','Lần 3 · thêm gợi ý'];
 const stage=h('div',{class:'stage'}),scores=h('div',{class:'scores'}),msg=h('p',{class:'msg'});
 const bC=h('button',{class:'btn',type:'button'}),bN=h('button',{class:'btn gold',type:'button',hidden:true}),bR=h('button',{class:'btn ghost',type:'button',hidden:true},'⟲ Làm lại từ đầu');
 mount.append(h('div',{class:'sbar'},h('div',{},stage,scores),h('div',{class:'btns'},bC,bN,bR),msg));
 let r=0,done=false;const hint=(i,lv)=>opt.hint&&opt.hint(i,lv);
 const steps=()=>{if(opt.steps)[...opt.steps.children].forEach((e,k)=>{e.className=done?(k===3?'on':'done'):k===r?'on':k<r?'done':''})};
 const show=()=>{stage.textContent='✍️ '+NAME[r];bC.textContent='✔ Kiểm tra Lần '+(r+1);bC.hidden=false;bN.hidden=true;bR.hidden=true;steps()};
 const start=()=>{r=0;done=false;scores.innerHTML='';msg.textContent='';items.forEach((it,i)=>{it.reset();hint(i,0)});show();opt.onStage&&opt.onStage('first')};
 const final=()=>{done=true;items.forEach((it,i)=>{it.lock(true);hint(i,0);it.reveal()});stage.textContent='👀 Đáp án';bC.hidden=true;bN.hidden=true;bR.hidden=false;steps();opt.onStage&&opt.onStage('final')};
 bC.onclick=()=>{const act=items.filter(i=>!i.locked),blank=act.filter(i=>!i.answered());
  if(blank.length){PK.toast('Bạn còn '+blank.length+' chỗ trống chưa điền nhé!');blank[0].focus();return}
  act.forEach(i=>{i.ok=i.correct();i.mark(i.ok);i.lock(true)});items.forEach((it,i)=>{if(it.ok)hint(i,0)});
  const sc=items.filter(i=>i.ok).length,end=sc===N||r===2;scores.append(h('span',{class:'pill'},'Lần '+(r+1)+': ',h('b',{},sc+'/'+N)));bC.hidden=true;
  try{document.dispatchEvent(new CustomEvent('pk:score',{detail:{el:mount,label:'Dictation',stage:end?'final':r===0?'first':'retry',score:sc,total:N}}))}catch(e){}
  if(end){final();msg.textContent=sc===N?'🎉 Tuyệt vời! Đúng hết '+N+'/'+N+(r===0?' ngay Lần 1.':'.'):'Đúng '+sc+'/'+N+'.'}
  else{bN.textContent=r===0?'🔤 Lần 2':'🔡 Lần 3';bN.hidden=false;msg.textContent='Đúng '+sc+'/'+N+'.'}
  mount.scrollIntoView({behavior:'smooth',block:'nearest'})};
 bN.onclick=()=>{r++;items.forEach((it,i)=>{if(!it.ok){it.lock(false);it.retry();hint(i,r)}});msg.textContent='';show();opt.onStage&&opt.onStage('retry');const f=items.find(i=>!i.ok);f&&f.focus()};
 bR.onclick=()=>{start();mount.parentElement.scrollIntoView({behavior:'smooth'})};
 start()};
/* In đề: bản sạch, không đáp án, không gợi ý tiếng Việt. In đáp án: mở đáp án, giải thích, lời nghe của mọi câu rồi in; chỉ giáo viên, văn phòng đã đăng nhập.
   window.print() của web tự hỏi mật khẩu in và đóng logo chìm (assign/print-lock.js). */
D1.print=key=>{
 if(key&&!STAFF){PK.toast('Đăng nhập giáo viên (🔑) hoặc văn phòng để in đáp án nhé.');return}
 const root=document.documentElement;D1.BEFORE.forEach(f=>f());
 if(key){D1.ALL.forEach(items=>items.forEach(it=>{it.lock(true);it.reveal()}));root.classList.add('d1-key');window.addEventListener('afterprint',()=>location.reload(),{once:true})}
 else{root.classList.add('d1-de');window.addEventListener('afterprint',()=>root.classList.remove('d1-de'),{once:true})}
 window.print()};
document.addEventListener('DOMContentLoaded',()=>{const a=document.getElementById('prt'),b=document.getElementById('prtk');if(a)a.addEventListener('click',()=>D1.print(false));if(b)b.addEventListener('click',()=>D1.print(true))});
/* ---------------- luyện nhanh ---------------- */
window.LOP={};
LOP.instant=(box,data,start=1)=>{
 const draw=()=>{box.innerHTML='';let done=0,right=0;const res=h('p',{class:'msg',style:'font-weight:800'});
  data.forEach((d,k)=>{const fb=h('div',{class:'fb',hidden:true});const {el,btns}=D1.body(d,'');
   const q=h('div',{class:'q'},h('div',{class:'qt'},h('span',{class:'qn'},start+k),h('div',{style:'flex:1'},el)),fb);box.append(q);
   btns.forEach((b,j)=>b.onclick=()=>{btns.forEach(x=>x.disabled=true);const ok=j===d.a;btns[d.a].classList.add('right');if(!ok)b.classList.add('wrong');q.classList.add(ok?'ok':'bad');
    fb.innerHTML=(ok?'<span class="k">✓ Đúng.</span> ':'<span style="font-weight:900;color:var(--bad)">✗ Chưa đúng.</span> ')+d.ex;fb.hidden=false;done++;if(ok)right++;
    if(done===data.length){res.textContent='Đúng '+right+'/'+data.length+' câu.'}})});
  box.append(res,h('button',{class:'btn ghost',type:'button',onclick:draw},'⟲ Làm lại'))};
 draw()};
/* ---------------- bài dạy trên lớp ---------------- */
/* quiz từng câu, hai cột: hình trang sách bên trái, câu hỏi bên phải. Chọn xong hiện ngay đúng sai, vì sao A B C đúng hoặc sai, và tô chỗ đáp án trên trang sách.
   item: {bk, ph, q, opts, a, hl:[[x0,y0,x1,y1]…], tr:{lựa chọn sai:[…]}, y:[3 lời giải thích], say} */
LOP.quiz=(root,D)=>{
 const it=D.items,N=it.length,dir=D.dir||'',crops=new Map();let ans=[],cur=0;
 const box=h('div',{class:'qz'}),prn=h('div',{class:'qzp'});root.append(box,prn);
 const hush=()=>{document.querySelectorAll('audio').forEach(a=>a.pause());PK.player&&PK.player.pause()};
 const crop=d=>{const k=d.bk.join();if(!crops.has(k))crops.set(k,SACH.crop(d.bk,d.ph,3));return crops.get(k)};
 const go=k=>{hush();cur=k;draw();if(root.getBoundingClientRect().top<0)root.scrollIntoView({block:'start'})};
 const draw=()=>{box.innerHTML='';const score=ans.filter((a,k)=>a===it[k].a).length;
  const bars=h('div',{class:'qzb'},it.map((d,k)=>h('button',{type:'button',class:(ans[k]===undefined?'':ans[k]===d.a?'ok':'bad')+(k===cur?' cur':''),'aria-label':'Câu '+(k+1),disabled:ans[k]===undefined&&k!==ans.length,onclick:()=>go(k)})));
  box.append(h('div',{class:'qzt'},bars,h('span',{},cur<N?'Câu '+(cur+1)+'/'+N:'Xong')));
  if(cur>=N){box.append(h('div',{class:'qze'},h('p',{},'Đúng '+score+'/'+N+' câu'),h('button',{class:'btn',type:'button',onclick:()=>{ans=[];go(0)}},'⟲ Làm lại')));
   try{document.dispatchEvent(new CustomEvent('pk:score',{detail:{el:root,label:'Pre-reading',stage:'final',score,total:N}}))}catch(e){}return}
  const d=it[cur],p=ans[cur],on=p!==undefined,pic=crop(d);
  pic.mark(on?[...d.hl.map((r,k)=>[...r,'hl',k===d.hl.length-1?ABC[d.a]:'']),...(p!==d.a&&d.tr&&d.tr[p]||[]).map(r=>[...r,'tr'])]:[]);
  const ops=h('div',{class:'qzo'},d.opts.map((o,j)=>h('button',{type:'button',class:'qo'+(!on?'':j===d.a?' ok':j===p?' bad':''),disabled:on,onclick:()=>pick(j)},h('b',{},ABC[j]),h('span',{html:o}),on&&j===d.a?h('em',{},'✓ Đúng'):on&&j===p?h('em',{},'✗ Sai'):null,on?h('small',{html:d.y[j]}):null)));
  const nx=h('button',{class:'btn qzn',type:'button',hidden:!on,onclick:()=>go(cur+1)},cur<N-1?'Câu tiếp →':'Xem điểm');
  box.append(h('div',{class:'qz2'},h('div',{class:'qzl'},pic),h('div',{},h('div',{class:'qzq'},sayBtn(d,dir,cur+1),h('p',{},d.q)),ops,nx)))};
 const pick=j=>{if(cur>=N||ans[cur]!==undefined)return;ans[cur]=j;draw();const n=box.querySelector('.qzn');n.scrollIntoView({behavior:'smooth',block:'nearest'});n.focus({preventScroll:true})};
 document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input,select,textarea,audio'))return;const j=e.key.length===1?'abc'.indexOf(e.key.toLowerCase()):-1;
  if(j>=0)pick(j);else if(e.key==='ArrowRight'&&ans[cur]!==undefined)go(cur+1);else if(e.key==='ArrowLeft'&&cur>0)go(cur-1)});
 /* In đáp án: đủ mọi câu, chỉ hiện khi in */
 D1.ALL.push(it.map((d,k)=>({lock:()=>{},reveal:()=>{if(prn.children[k])return;prn.append(h('div',{class:'q'},h('p',{},h('b',{},(k+1)+'. '),h('span',{html:d.q}),h('small',{},'  ('+d.ph.replace('📖 ','')+')')),d.opts.map((o,j)=>h('p',{class:j===d.a?'dung':''},h('b',{},ABC[j]+(j===d.a?' ✓ ':' ')),h('span',{html:o+' · '+d.y[j]})))))}})));
 draw()};
LOP.run=(root,D)=>{
 const N=D.items.length,dir=D.dir||'',first=D.start||1;
 let ans=Array(N).fill(-1),shown=Array(N).fill(false),hinted=Array(N).fill(false),submitted=false,cur=0;
 const tExam=h('button',{class:'mtab on',type:'button'},'📝 Chế độ thi'),tFix=h('button',{class:'mtab',type:'button'},'🔍 Chế độ sửa từng câu');
 const exam=h('div',{class:'exam'}),fix=h('div',{class:'fix',hidden:true});
 root.append(h('div',{class:'mtabs'},tExam,tFix),exam,fix);
 const setMode=m=>{const e=m==='exam';tExam.classList.toggle('on',e);tFix.classList.toggle('on',!e);exam.hidden=!e;fix.hidden=e;document.querySelectorAll('audio').forEach(a=>a.pause());PK.player&&PK.player.pause();window.SACH&&SACH.stop();if(!e)drawFix()};
 tExam.onclick=()=>setMode('exam');tFix.onclick=()=>setMode('fix');
 /* ----- chế độ thi ----- */
 const stage=h('div',{class:'stage'}),msg=h('p',{class:'msg'}),bSub=h('button',{class:'btn',type:'button'},'✔ Nộp bài'),bFix=h('button',{class:'btn gold',type:'button',hidden:true},'🔍 Sửa từng câu'),bRe=h('button',{class:'btn ghost',type:'button',hidden:true},'⟲ Làm lại');
 let left=(D.minutes||0)*60,tick=null,warned=false;const tm=h('span',{class:'timer'}),bT=h('button',{class:'btn ghost',type:'button'},'▶ Start');
 const showT=()=>{tm.textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');tm.classList.toggle('end',left===0)};
 const stopT=()=>{clearInterval(tick);tick=null;bT.textContent='▶ Tiếp tục'};
 bT.onclick=()=>{if(tick){stopT();return}if(left===0)return;bT.textContent='⏸ Tạm dừng';tick=setInterval(()=>{left=Math.max(0,left-1);showT();if(left===0){stopT();bT.hidden=true;PK.toast('⏰ Hết giờ! Bấm Nộp bài nhé.')}},1000)};
 const bar=h('div',{class:'tbar'});
 if(D.full)bar.append(h('span',{style:'font-weight:900;color:#33479e'},'🎧 Cả bài (mỗi đoạn nghe 2 lần):'),h('audio',{controls:true,preload:'none',src:dir+D.full}));
 if(D.track)bar.append(h('span',{style:'font-weight:900;color:#33479e'},'🎧 Track '+D.track+':'),SACH.full(D.track));
 if(D.minutes)bar.append(h('span',{style:'font-weight:900;color:#33479e'},'⏱'),tm,bT);
 exam.append(bar);
 const rows=D.items.map((d,k)=>{const mark=h('span',{class:'mark'}),fb=h('div',{class:'fb',hidden:true});const {el,btns}=D1.body(d,dir,d.once&&k>0&&String(D.items[k-1].bk)===String(d.bk));const q=h('div',{class:'q'},h('div',{class:'qt'},h('span',{class:'qn'},first+k),sayBtn(d,dir,first+k),h('div',{style:'flex:1'},el),mark),fb);exam.append(q);
  btns.forEach((b,j)=>b.onclick=()=>{if(submitted)return;ans[k]=j;btns.forEach((x,i)=>x.setAttribute('aria-pressed',String(i===j)));warned=false;msg.textContent=''});return {q,btns,mark,fb}});
 exam.append(h('div',{class:'stick'},h('div',{class:'sbar'},stage,h('div',{class:'btns'},bSub,bFix,bRe),msg)));
 /* đáp án + giải thích ngay dưới một câu ở Chế độ thi: dùng khi cả lớp đúng hết ngay lần nộp đầu, và khi In đáp án */
 const tell=k=>{const d=D.items[k],r=rows[k];r.btns.forEach((x,j)=>{x.disabled=true;x.classList.toggle('right',j===d.a);x.classList.toggle('wrong',j===ans[k]&&j!==d.a)});r.q.classList.add('final');
  r.fb.innerHTML=answer(d);if(d.tense)r.fb.append(h('div',{class:'tense',html:'🕒 <b>Thì trong câu hỏi:</b> '+d.tense}));if(d.lines)r.fb.append(script(d,dir));more(r.fb,d);r.fb.hidden=false;if(d.mark&&!r.undo)r.undo=paint(r.q.querySelector('.tx-b'),d.mark)};
 D1.ALL.push(rows.map((r,k)=>({lock:()=>{},reveal:()=>tell(k)})));D1.BEFORE.push(()=>setMode('exam'));
 const startExam=()=>{ans=Array(N).fill(-1);shown=Array(N).fill(false);hinted=Array(N).fill(false);submitted=false;warned=false;cur=0;
  rows.forEach(r=>{r.q.className='q';r.mark.textContent='';r.fb.hidden=true;if(r.undo){r.undo();r.undo=null}r.btns.forEach(x=>{x.disabled=false;x.classList.remove('right','wrong');x.setAttribute('aria-pressed','false')})});
  stage.textContent='📝 '+N+' câu';msg.textContent='';bSub.hidden=false;bFix.hidden=true;bRe.hidden=true;
  clearInterval(tick);tick=null;left=(D.minutes||0)*60;bT.hidden=false;bT.textContent='▶ Start';showT()};
 bSub.onclick=()=>{const blank=ans.filter(a=>a<0).length;
  if(blank&&!warned){warned=true;msg.textContent='Còn '+blank+' câu chưa chọn. Bấm Nộp bài lần nữa nếu vẫn muốn nộp.';return}
  submitted=true;clearInterval(tick);tick=null;bT.hidden=true;let sc=0;
  rows.forEach((r,k)=>{const ok=ans[k]===D.items[k].a;if(ok)sc++;r.q.classList.add(ok?'ok':'bad');r.mark.className='mark '+(ok?'ok':'bad');r.mark.textContent=ok?'✓ Đúng':'✗ Sai';r.btns.forEach(x=>x.disabled=true)});
  stage.innerHTML='🎯 Kết quả: <b style="color:#e05a86">'+sc+'/'+N+'</b>';
  if(sc===N)rows.forEach((r,k)=>tell(k));
  msg.textContent=sc===N?'🎉 Đúng hết '+N+'/'+N+' ngay lần nộp đầu! Đáp án và giải thích đã hiện ở từng câu.':'';
  bSub.hidden=true;bFix.hidden=false;bRe.hidden=false};
 bFix.onclick=()=>{const w=ans.findIndex((a,k)=>a!==D.items[k].a);cur=w<0?0:w;setMode('fix');root.scrollIntoView({behavior:'smooth'})};
 bRe.onclick=()=>{startExam();root.scrollIntoView({behavior:'smooth'})};
 /* ----- chế độ sửa từng câu ----- */
 const drawFix=()=>{
  document.querySelectorAll('audio').forEach(a=>a.pause());PK.player&&PK.player.pause();window.SACH&&SACH.stop();
  fix.innerHTML='';const d=D.items[cur];
  const nav=h('div',{class:'fixnav'});
  D.items.forEach((x,k)=>{const c='dot'+(k===cur?' cur':'')+((submitted||shown[k])&&ans[k]>=0?(ans[k]===x.a?' ok':' bad'):'');nav.append(h('button',{class:c,type:'button','aria-label':'Câu '+(first+k),onclick:()=>{cur=k;drawFix()}},first+k))});
  nav.append(h('span',{class:'cnt'},'Câu '+(cur+1)+' / '+N));
  const {el,btns}=D1.body(d,dir);
  const box=h('div',{class:'fixq'});
  if(d.audio)box.append(h('div',{class:'aud'},h('span',{},'🎧 Nghe câu '+(first+cur)),h('audio',{controls:true,preload:'none',src:dir+d.audio})));
  box.append(h('div',{class:'qt'},h('span',{class:'qn big'},first+cur),sayBtn(d,dir,first+cur),h('div',{style:'flex:1'},el)));
  const cls=h('div',{}),hint=h('div',{class:'hintbox',hidden:!hinted[cur],html:'💡 <b>Gợi ý:</b> '+d.hint}),fb=h('div',{class:'fb',hidden:true});
  const need=h('p',{class:'msg',hidden:true},'👆 Lớp chọn A, B hoặc C trước, rồi bấm Hiện đáp án.');
  box.append(cls,hint,fb);
  const bH=h('button',{class:'btn ghost',type:'button'},'💡 Gợi ý'),bA=h('button',{class:'btn',type:'button'}),bP=h('button',{class:'btn ghost',type:'button'},'← Câu trước'),bN=h('button',{class:'btn ghost',type:'button'},'Câu sau →');
  let undo=()=>{};
  const draw=()=>{const s=shown[cur],a=ans[cur];
   btns.forEach((x,j)=>{x.setAttribute('aria-pressed',String(j===a&&!s));x.classList.toggle('right',s&&j===d.a);x.classList.toggle('wrong',s&&j===a&&j!==d.a);x.disabled=s||submitted});
   cls.innerHTML=a<0?'':'<span class="cls'+(s?(a===d.a?' ok':' bad'):'')+'">Lớp chọn: '+ABC[a]+(s?(a===d.a?' ✓ Đúng':' ✗ Sai'):'')+'</span>';
   const can=STAFF||submitted||a>=0||s;fix.__pkn=can?1:0;bA.disabled=!can;need.hidden=can;
   bA.textContent=s?'🙈 Ẩn đáp án':'✅ Hiện đáp án';undo();undo=()=>{};fb.hidden=!s;hint.hidden=!hinted[cur];
   if(s){fb.innerHTML=answer(d);if(d.tense)fb.append(h('div',{class:'tense',html:'🕒 <b>Thì trong câu hỏi:</b> '+d.tense}));if(d.lines)fb.append(script(d,dir));more(fb,d);if(d.mark)undo=paint(box.querySelector('.tx-b'),d.mark)}};
  btns.forEach((b,j)=>b.onclick=()=>{if(shown[cur]||submitted)return;ans[cur]=ans[cur]===j?-1:j;draw()});
  bH.onclick=()=>{hinted[cur]=!hinted[cur];draw()};
  bA.onclick=()=>{shown[cur]=!shown[cur];draw();const dot=nav.children[cur];if(dot&&ans[cur]>=0){dot.classList.toggle('ok',shown[cur]&&ans[cur]===d.a||submitted&&ans[cur]===d.a);dot.classList.toggle('bad',(shown[cur]||submitted)&&ans[cur]!==d.a)}};
  bP.disabled=cur===0;bN.disabled=cur===N-1;bP.onclick=()=>{cur--;drawFix()};bN.onclick=()=>{cur++;drawFix()};
  fix.append(nav,box,h('div',{class:'fixact'},bH,bA,h('span',{class:'sp'}),bP,bN),need);draw()};
 document.addEventListener('keydown',e=>{if(fix.hidden||e.target.closest('input,select,textarea,audio'))return;if(e.key==='ArrowRight'&&cur<N-1){cur++;drawFix()}if(e.key==='ArrowLeft'&&cur>0){cur--;drawFix()}});
 startExam();
 return {setMode};
};
})();
