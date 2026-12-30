/* Makes a printed-style handout interactive: tap A/B/C, type the answers, then "Nộp bài" marks them.
   Answers come from the page's own ANSWER KEY. Open questions (no data-a) show the sample answer and are not scored. */
(function(){
  const sh=document.getElementById('sh');if(!sh)return;
  const key=sh.querySelector('.key'),keyPs=[...key.querySelectorAll('p')],mqs=[...sh.querySelectorAll('.mq')];
  const letters=(keyPs[0].textContent.match(/\d+[ABC]/g)||[]).map(x=>x.slice(-1));
  const samples=keyPs.slice(2).map(p=>p.textContent.replace(/^\d+\.\s*/,''));
  const st=document.createElement('style');
  st.textContent=`.mq .op span{cursor:pointer;border:1.5px solid #cfd5ea;border-radius:10px;padding:5px 12px;margin:4px 6px 0 0;min-width:120px;box-sizing:border-box}.mq .op{margin-left:0}
.mq .op span.sel{border-color:#33479e;background:#e8ecff;font-weight:700}.mq .op span.ok{border-color:#2e7d32;background:#e3f5e4;font-weight:700}.mq .op span.no{border-color:#c62828;background:#fdeaea}
.hi{font:inherit;font-size:16px;border:0;border-bottom:2px solid #33479e;background:#f1f4ff;border-radius:6px 6px 0 0;padding:4px 8px;max-width:100%;box-sizing:border-box}.hi.w{width:100%;margin:0 0 6px}.hi.ok{border-color:#2e7d32;background:#e3f5e4}.hi.no{border-color:#c62828;background:#fdeaea}
.fbk{color:#2e7d32;font-weight:700;margin-left:6px}.sub{text-align:center;margin:18px 0 6px}.sub button{font:800 16px Nunito,Arial,sans-serif;border:0;border-radius:999px;padding:12px 24px;margin:4px;cursor:pointer;background:#ffc400;color:#33479e}.sub .re{background:#e8ecff}.scr{font:800 19px Nunito,Arial,sans-serif;color:#33479e;min-height:28px}
@media(max-width:640px){.sheet{padding:16px 14px}.bar{position:static}h1{font-size:22px}.th{font-size:14.5px}}
@media print{.sub,.fbk{display:none}.mq .op{margin-left:22px}.mq .op span,.mq .op span.sel,.mq .op span.ok,.mq .op span.no{border:0;padding:0;margin:0 12px 0 0;background:none;font-weight:400;min-width:150px}.hi,.hi.ok,.hi.no{border-bottom:1px solid #555;background:none}.hi::placeholder{color:transparent}}`;
  document.head.appendChild(st);
  let done=false;
  mqs.forEach(m=>m.querySelectorAll('.op span').forEach(s=>{s.tabIndex=0;s.setAttribute('role','button');
    const pick=()=>{if(done)return;m.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));s.classList.add('sel')};
    s.addEventListener('click',pick);s.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick()}})}));
  const inputs=[];
  const mk=(el,i,a)=>{const n=document.createElement('input');n.className='hi'+(a?'':' w');n.autocomplete='off';n.spellcheck=false;n.setAttribute('autocapitalize','off');n.setAttribute('aria-label','Câu '+(i+1));n.placeholder=a?'':'Write your answer';el.replaceWith(n);inputs.push({n,a,s:samples[i]||''})};
  sh.querySelectorAll('.gp').forEach((g,i)=>mk(g,i,g.dataset.a));
  sh.querySelectorAll('.ln').forEach((l,i)=>mk(l,i,''));
  const box=document.createElement('div');box.className='sub';box.innerHTML='<div class="scr" aria-live="polite"></div><button type="button" class="go">✅ Nộp bài</button><button type="button" class="re">🔄 Làm lại</button>';
  key.before(box);const scr=box.querySelector('.scr');
  const norm=s=>s.toLowerCase().replace(/[’`]/g,"'").replace(/[.,!?]+$/,'').replace(/\s+/g,' ').trim();
  box.querySelector('.go').addEventListener('click',()=>{if(done)return;
    const left=mqs.filter(m=>!m.querySelector('.sel')).length+inputs.filter(x=>!x.n.value.trim()).length;
    if(left&&!box.dataset.warn){box.dataset.warn=1;scr.textContent='Còn '+left+' câu chưa làm. Bấm Nộp bài lần nữa nếu vẫn muốn nộp.';return}
    done=true;let ok=0,all=mqs.length;
    mqs.forEach((m,i)=>{const o=[...m.querySelectorAll('.op span')],r=o['ABC'.indexOf(letters[i])],s=m.querySelector('.sel');if(s===r)ok++;else if(s)s.classList.add('no');r.classList.add('ok')});
    inputs.forEach(x=>{x.n.readOnly=true;const f=document.createElement('span');f.className='fbk';
      if(x.a){all++;const good=x.a.split('/').map(norm).includes(norm(x.n.value));x.n.classList.add(good?'ok':'no');if(good){ok++;return}f.textContent=x.a.split('/')[0]}
      else f.textContent='Câu mẫu: '+x.s;
      x.n.after(f)});
    scr.textContent='Kết quả: '+ok+'/'+all+(ok>=all*.9?' 🌟 Xuất sắc!':ok>=all*.7?' 👍 Tốt lắm!':' 💪 Xem lại phần lý thuyết nhé!')});
  box.querySelector('.re').addEventListener('click',()=>{done=false;delete box.dataset.warn;scr.textContent='';sh.querySelectorAll('.sel,.ok,.no').forEach(x=>x.classList.remove('sel','ok','no'));sh.querySelectorAll('.fbk').forEach(x=>x.remove());inputs.forEach(x=>{x.n.value='';x.n.readOnly=false});sh.querySelector('h3').scrollIntoView()});
})();
/* học sinh không thấy nút mở, in đáp án – assign/nop-truoc.js */
(function () { var s = document.createElement('script'); s.src = new URL('../assign/nop-truoc.js?v=1', document.currentScript.src).href; document.head.append(s); })();
