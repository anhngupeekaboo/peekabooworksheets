/* Peekaboo Cambridge – bản in gọn.
   EX.ingon.pages(V, parts, opt) dựng các trang A4: các Part nối tiếp nhau, tranh và chữ tự co để không thừa giấy, trang nào cũng có logo chìm.
   EX.ingon.panel(…) mở bảng chọn có xem trước (EX.print gọi khi đang đăng nhập Văn phòng / Dashboard).
   opt: { title, size: 'auto'|'s'|'m'|'l', cols: 'auto'|1|2, each: mỗi Part sang trang mới, key: 'no'|'yes'|'only'|'full' (đáp án có giải thích, transcript), bw } */
(function(){
const h=PK.h,mm=96/25.4,LOGO=new URL('../../assets/home/logo.png',document.currentScript.src).href;
const YLE=/starters|movers|flyers/i,LINE='<span class="pl sh"></span>';
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
/* câu hỏi không nằm sẵn trong tranh thì phải in kèm chữ */
const textToo=p=>(p.images||[]).length&&!p.names&&p.ondoc!=='tick'&&(p.type==='cloze'||p.type==='choice');
async function build(V,part,level){
 const box=h('div');
 const p=textToo(part)?Object.assign({},part,{printText:true}):part;
 box.innerHTML=await EX.printHTML(V,p,'ws',level);
 box.querySelector('.ph')?.remove();
 if(textToo(part)&&part.type==='choice'){const ol=box.querySelector('ol.pq');
  if(ol)ol.innerHTML=(part.items||[]).map(q=>'<li><b class="pqn">'+(q.example?'0':q.no)+'</b> '+(q.text||'')+' '+(q.example?'<u><i>'+esc(q.answer)+'</i></u>':LINE)+'</li>').join('')}
 /* nối tên với tranh: học sinh kẻ thẳng trên tranh, không cần dòng trả lời */
 if(part.names)box.querySelector('ol.pq')?.remove();
 /* tranh A B C đã có sẵn ô để tick */
 box.querySelectorAll('.pqimg+.popt.abc').forEach(x=>x.remove());
 await Promise.all([...box.querySelectorAll('img')].map(im=>im.decode().catch(()=>{})));
 return box}
/* tách nội dung một Part thành các khối không cắt ngang */
function blocks(box){
 const out=[],wrap=(par,el)=>{const w=par.cloneNode(false);w.append(el);return w};
 const go=(el,up)=>{
  /* bài chữ xuống dòng bằng <br>: tách từng dòng để không dồn cả khối sang trang sau */
  if(el.matches('.ptr,.pstory,.ptext,p')&&el.querySelectorAll(':scope>br').length>(el.tagName==='P'?5:0)&&el.querySelector(':scope>br')&&!el.querySelector(':scope>p,:scope>div,:scope>table')){
   const ls=[[]];[...el.childNodes].forEach(n=>n.nodeName==='BR'?ls.push([]):/^H\d$/.test(n.nodeName)?ls.push([n],[]):ls[ls.length-1].push(n));
   let last=null;ls.forEach(l=>{if(!l.some(n=>n.textContent.trim()||n.nodeType===1)){if(last)last.style.marginBottom='1.8mm';return}
    const d=h('div');d.append(...l);last=d;d.dataset.dong=1;out.push(up(el.tagName==='P'?d:wrap(el,d)))});return}
  const kids=[...el.childNodes].filter(n=>n.nodeType===1||n.textContent.trim());
  const split=/^(OL|DIV)$/.test(el.tagName)&&!el.matches('.ppages,.pbank,.pdopts,.pnbox,.popt')&&kids.length>(el.matches('.ptr,.pstory,.ptext')?0:1)&&kids.every(n=>n.nodeType===1&&(/^(P|DIV|LI|H3|OL|TABLE)$/.test(n.tagName)||n.matches('h4.sec7')));
  if(split)kids.forEach(k=>go(k,x=>up(wrap(el,x))));else if(el.textContent.trim()||el.querySelector('img,.pl')||el.matches('.pl'))out.push(up(el))};
 [...box.children].forEach(e=>go(e,x=>x));
 /* tựa bài, dòng ngắn đi liền với đoạn sau; lời chào cuối thư đi liền với đoạn trước */
 const ngan=x=>x.textContent.trim().length<45&&!x.querySelector('img,.pl,li,td')&&!x.matches('.pl,li,.pbank')&&(!x.querySelector('[data-dong]')||!!x.querySelector('h3')),gom=(a,b)=>{const d=h('div');d.append(a,b);return d},res=[];
 for(let i=0;i<out.length;i++){let x=out[i];if(ngan(x)&&i<out.length-1){out[i+1]=gom(x,out[i+1]);continue}
  if(ngan(x)&&res.length&&!res[res.length-1].querySelector('li,img')&&!res[res.length-1].matches('.ppages'))x=gom(res.pop(),x);res.push(x)}
 return res}
function keyBlocks(parts){
 const ans=(p,q)=>{if(p.type==='colour')return q.keyText;
  const a=[].concat(q.answer),op=(q.options||p.options||[]).filter(x=>typeof x==='string'),i=op.length<=8?op.indexOf(a[0]):-1;
  if(i>=0&&a[0].length>1&&!/^(yes|no)$/i.test(a[0]))return 'ABCDEFGH'[i]+(a[0].length<=16?' '+a[0]:'');
  return a.slice(0,3).join(' / ')};
 return parts.map(p=>{const it=(p.items||[]).filter(q=>!q.example&&(q.answer!=null||q.keyText));if(!it.length)return null;
  const d=h('div');d.innerHTML='<h3>'+esc((p.paperName?p.paperName+' · ':'')+p.name)+'</h3><div class="gk">'+it.map(q=>'<span><b>'+esc(p.names?q.text:q.no)+'</b> '+esc(ans(p,q))+'</span>').join('')+(p.titleQ?'<span><b>'+(p.titleQ.no||6)+'</b> '+esc(p.titleQ.answer)+'</span>':'')+'</div>';return d}).filter(Boolean)}
const HB=266*mm;
function lay(host,src,o,fs){
 host.innerHTML='';const pages=[];let body;
 const page=()=>{const g=h('div',{class:'gp'});g.style.setProperty('--fs',fs+'pt');
  g.innerHTML='<div class="gp-t"><img src="'+LOGO+'" alt=""><b>'+esc(o.title)+'</b><span>'+(pages.length?'':'Name: ______________________&nbsp;&nbsp; Date: _________')+'</span></div><div class="gp-b"></div><div class="gp-f"><span>Peekaboo English Center · 0888 545 159</span><span class="no"></span></div><img class="gp-w" src="'+LOGO+'" alt="">';
  host.append(g);pages.push(g);body=g.querySelector('.gp-b')};
 /* tranh cả trang: thu vừa phải để câu hỏi nằm cùng trang với tranh; tranh có sẵn chữ thì giữ to */
 const cap=(x,s)=>{if(!x.matches('.ppages'))return;const lim=(s.big?205:s.portrait?150:118)*mm;
  x.querySelectorAll('.pimg').forEach(m=>{const r=m.getBoundingClientRect();if(r.height>lim){m.style.width=r.width*lim/r.height+'px';m.style.maxWidth='none'}})};
 const top=e=>e.getBoundingClientRect().top-body.getBoundingClientRect().top,H=e=>e.getBoundingClientRect().height;
 const band=c=>{const b=h('div',{class:'band c'+c});for(let i=0;i<c;i++)b.append(h('div',{class:'col'}));body.append(b);return b};
 page();
 src.forEach((s,n)=>{
  const c=s.cols,bl=s.blocks.map(b=>b.cloneNode(true));if(!bl.length)return;
  if(o.each&&n||s.newPage&&body.children.length)page();
  const head=h('div',{class:'gh'});head.append(...s.head.map(x=>x.cloneNode(true)));body.append(head);
  let b=band(c),i=0,av=HB-top(b);
  b.children[0].append(bl[0]);bl[0].querySelectorAll('.pimg').forEach(m=>{s.portrait=m.naturalHeight>m.naturalWidth*1.1});cap(bl[0],s);
  bl[0].remove();
  for(const x of bl){
   for(;;){
    const col=b.children[i];col.append(x);const over=H(col)-av;if(over<=0)break;
    const hx=H(x),im=x.matches('.ppages')||x.querySelector('.ppages')?[...x.querySelectorAll('.pimg')]:[...x.querySelectorAll('.pimg,.pqimg')],alone=col.children.length===1&&av>HB*.75,k=(hx-over)/hx*.985;
    if(im.length&&k>=(alone?.3:.74)){im.forEach(m=>{const r=m.getBoundingClientRect();m.style.width=r.width*k+'px';m.style.maxWidth='none'});if(H(col)<=av)break}
    else if(alone){x.style.zoom=k;break}
    if(H(col)<=av)break;
    x.remove();i++;if(i===c){const trong=!b.textContent.trim()&&!b.querySelector('img,.pl');if(trong){b.remove();head.remove()}page();if(trong)body.append(head);b=band(c);i=0;av=HB-top(b)}}}
  /* hai cột cuối cùng dài bằng nhau */
  if(c===2){const xs=[...b.children[0].children,...b.children[1].children],put=lim=>{let j=0;b.children[0].replaceChildren();b.children[1].replaceChildren();
    for(const x of xs){b.children[j].append(x);if(H(b.children[j])>lim){if(j)return false;x.remove();j=1;b.children[1].append(x);if(H(b.children[1])>lim)return false}}return true};
   const full=Math.max(H(b.children[0]),H(b.children[1]))+1;let lo=full/2,hi=full;for(let q=0;q<9;q++){const m=(lo+hi)/2;put(m)?hi=m:lo=m}put(hi)}});
 pages.forEach((g,i)=>g.querySelector('.no').textContent='Page '+(i+1)+'/'+pages.length);
 const last=body.lastElementChild;return {pages,fill:last?(top(last)+H(last))/HB:0}}
const cache=new WeakMap();
async function pages(V,parts,o){
 const yle=YLE.test(o.level||''),src=[];
 if(o.key==='no'||o.key==='yes')for(const p of parts){
  if(!cache.has(p))cache.set(p,build(V,p,o.level));
  const box=(await cache.get(p)).cloneNode(true),head=[...box.querySelectorAll(':scope>h2,:scope>.prub')];head.forEach(x=>x.remove());
  const two=p.type!=='write'&&!(p.images||[]).length&&(!yle||(p.items||[]).some(q=>typeof q.img==='string'));
  src.push({big:/^(tick|write)$/.test(p.ondoc||''),head,blocks:blocks(box),cols:p.type==='write'||p.type==='speak'||(p.images||[]).length?1:o.cols==='auto'?(two?2:1):+o.cols})}
 if(o.key==='full')for(const p of parts){const box=h('div');box.innerHTML=await EX.printHTML(V,p,'key',o.level);box.querySelector('.ph')?.remove();
  const t=box.querySelector('h2');t.remove();src.push({head:[t],blocks:blocks(box),cols:o.cols===2?2:1})}
 if(o.key==='yes'||o.key==='only'){const t=h('h2');t.textContent='Answer key';src.push({head:[t],blocks:keyBlocks(parts),cols:2,newPage:true})}
 const host=h('div',{class:'ig-h'});document.body.append(host);await document.fonts.ready;
 const im=new Image();im.src=LOGO;await im.decode().catch(()=>{});
 const F={s:[10.5],m:[12],l:[14],auto:yle?[13,12.5,12,11.5,11]:[11.5,11,10.5,10]}[o.size||'auto'];
 let best=null;for(const f of F){const r=lay(host,src,o,f);if(!best||r.pages.length<best.n)best={n:r.pages.length,f,fill:r.fill};}
 const r=lay(host,src,o,best.f);host.remove();return Object.assign(r,{fs:best.f})}
function print(list,bw){
 document.getElementById('igIn')?.remove();const a=h('div',{id:'igIn',class:bw?'ig-bw':''});list.forEach(g=>a.append(g.cloneNode(true)));document.body.append(a);
 let st=document.getElementById('pkPageStyle');if(!st){st=h('style',{id:'pkPageStyle'});document.head.append(st)}st.textContent='@media print{@page{size:A4;margin:0}}';
 document.body.classList.add('ig-in');
 window.addEventListener('afterprint',()=>{document.body.classList.remove('ig-in');a.remove()},{once:true});
 return Promise.all([...a.querySelectorAll('img')].map(i=>i.decode().catch(()=>{}))).then(()=>window.PKPrintLock?PKPrintLock.print():window.print()).then(ok=>{if(ok===false)window.dispatchEvent(new Event('afterprint'))})}
const DEF={size:'auto',cols:'auto',each:false,key:'no',bw:false};
function panel(V,parts,o0){
 const o=Object.assign({},DEF,o0),on=new Set(parts),d=h('div',{class:'ig-d',role:'dialog','aria-modal':'true','aria-label':'Chọn cách in'}),s=h('div',{class:'ig-s'}),v=h('div',{class:'ig-v'}),n=h('div',{class:'ig-n'});let list=[],run=0;
 const draw=async()=>{const me=++run;const sel=parts.filter(p=>on.has(p));go.disabled=!sel.length;if(!sel.length){v.replaceChildren();n.textContent='Chọn ít nhất 1 Part.';return}
  const r=await pages(V,sel,o);if(me!==run)return;list=r.pages;v.className='ig-v'+(o.bw?' ig-bw':'');v.replaceChildren(...list);n.innerHTML='<b>'+list.length+' trang</b> · in 2 mặt hết '+Math.ceil(list.length/2)+' tờ A4'};
 const group=(t,opts,get,set)=>{const g=h('div',{class:'ig-g'});const paint=()=>[...g.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(get(opts[i][0]))));
  opts.forEach(([val,lab])=>g.append(h('button',{type:'button',onclick:()=>{set(val);paint();draw()}},lab)));paint();return h('div',{},h('h4',{},t),g)};
 const pick=(t,k,opts)=>group(t,opts,x=>o[k]===x,x=>{o[k]=x});
 const go=h('button',{type:'button',class:'go',onclick:()=>print(list,o.bw)},'🖨 In'),shut=()=>{d.remove();document.documentElement.style.overflow='';document.removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')shut()},close=h('button',{type:'button',onclick:shut},'Đóng');
 s.append(h('h2',{},'In '+o.title));
 [...new Set(parts.map(p=>p.paperName||''))].forEach(pn=>s.append(group(pn||'Chọn Part',parts.filter(p=>(p.paperName||'')===pn).map(p=>[p,p.name]),p=>on.has(p),p=>{on.has(p)?on.delete(p):on.add(p)})));
 s.append(pick('Cỡ chữ','size',[['auto','Tự vừa trang'],['s','Nhỏ'],['m','Vừa'],['l','Lớn']]),pick('Cột','cols',[['auto','Tự động'],[1,'1 cột'],[2,'2 cột']]),
  pick('Sắp xếp','each',[[false,'Nối liền, ít giấy'],[true,'Mỗi Part một trang']]),pick('Đáp án','key',[['no','Không'],['yes','Kèm cuối đề'],['only','Chỉ đáp án'],['full','Đáp án + giải thích']]),pick('Màu','bw',[[false,'In màu'],[true,'Trắng đen']]),n,h('div',{class:'ig-r'},close,go));
 d.append(s,v);document.querySelector('.ig-d')?.remove();document.body.append(d);document.documentElement.style.overflow='hidden';document.addEventListener('keydown',esc);n.textContent='Đang xếp trang…';return draw()}
EX.ingon={pages,panel};
})();
