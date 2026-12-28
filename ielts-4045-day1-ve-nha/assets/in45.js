/* Xếp các khối .b vào trang A4. o: {parts:[1,2],mode:'book'|'sheet',bw,key:false} */
window.IN45=function(src,host,o){
const LOGO=o.bw&&o.logobw||o.logo,HB=266*96/25.4,el=(t,c,h)=>{const x=document.createElement(t);if(c)x.className=c;if(h!=null)x.innerHTML=h;return x},H=x=>x.getBoundingClientRect().height;
const secs=[...src.querySelectorAll('.ip')].filter(s=>!o.parts||o.parts.includes(+s.dataset.n));
function run(box,list,fs){box.innerHTML='';const P=[];let body;
 const page=()=>{const g=el('div','gp');g.style.setProperty('--fs',fs+'pt');g.innerHTML='<div class="gp-t"><img src="'+LOGO+'"><b>'+o.title+'</b><span>'+(P.length?'':'Name: ______________________&nbsp; Date: _________')+'</span></div><div class="gp-b"></div><div class="gp-f"><span>Peekaboo English Center · 0888 545 159</span><span class="no"></span></div><img class="gp-w" src="'+LOGO+'">';box.append(g);P.push(g);body=g.querySelector('.gp-b')};
 const used=()=>{const l=body.lastElementChild;return l?l.getBoundingClientRect().bottom-body.getBoundingClientRect().top:0};
 page();
 for(const s of list){
  const items=s.key?s.items:[s.querySelector('h2'),...s.querySelectorAll(':scope>.b')];let i=0,hold=[];
  while(i<items.length){
   const wide=x=>x.tagName==='H2'||x.classList.contains('w');
   if(wide(items[i])){const w=el('div');items[i].tagName==='H2'&&hold.push(items[i]);if(items[i].tagName!=='H2'){w.append(...hold.map(x=>x.cloneNode(true)),items[i].cloneNode(true));hold=[];body.append(w);
    if(used()>HB){const t=w.lastElementChild.querySelector(':scope>table.tb');
     if(t&&t.tBodies[0]&&t.tBodies[0].rows.length>3){
      /* bảng dài hơn chỗ còn lại của trang: cắt theo dòng, trang sau lặp lại dòng tiêu đề của bảng */
      if(t.tHead){const cs=[...t.tHead.rows[0].cells],ws=cs.map(c=>c.getBoundingClientRect().width);t.style.tableLayout='fixed';cs.forEach((c,j)=>c.style.width=ws[j]+'px')}   /* giữ nguyên bề rộng cột ở mọi trang */
      let cur=w;for(let q=0;q<40;q++){
       const tbd=cur.lastElementChild.querySelector(':scope>table.tb').tBodies[0],rest=[];
       while(used()>HB&&tbd.rows.length>1)rest.unshift(tbd.removeChild(tbd.rows[tbd.rows.length-1]));
       if(!rest.length)break;
       if(tbd.rows.length<3&&body.children.length>1){tbd.append(...rest);cur.remove();page();body.append(cur);if(used()<=HB)break;continue}
       const nx=el('div'),bk=cur.lastElementChild.cloneNode(false),nt=t.cloneNode(false),nb=el('tbody');
       if(t.tHead)nt.append(t.tHead.cloneNode(true));nb.append(...rest);nt.append(nb);bk.append(nt);nx.append(bk);page();body.append(nx);cur=nx;if(used()<=HB)break}}
     else if(body.children.length>1){w.remove();page();body.append(w)}}}i++;continue}
   /* nhóm 2 cột: tới khối trải ngang kế tiếp */
   let g=[];while(i<items.length&&!wide(items[i]))g.push(items[i++]);
   /* tựa nhỏ đứng ngay trước khối trải ngang: đi cùng khối đó */
   let tail=[];if(g.length&&g[g.length-1].classList.contains('hh'))tail=[g.pop()];
   const u=[];for(let k=0;k<g.length;k++){const d=el('div');d.append(g[k].cloneNode(true));if(g[k].classList.contains('hh')&&g[k+1])d.append(g[++k].cloneNode(true));u.push(d)}
   if(u.length){const top=hold.map(x=>x.cloneNode(true));hold=[];let hd=el('div');hd.append(...top);if(top.length)body.append(hd);
    const nb=()=>{const b=el('div','bd c2');b.append(el('div','co'),el('div','co'));body.append(b);return b};
    let av=HB-used(),b=nb(),c=0;
    for(const x of u){for(;;){b.children[c].append(x);if(H(b.children[c])<=av||(b.children[c].children.length===1&&av>HB-60))break;x.remove();if(c===0){c=1;continue}
      const emp=!b.textContent.trim();if(emp){b.remove();hd.remove()}page();if(emp&&top.length)body.append(hd);av=HB-used();b=nb();c=0}}
    const xs=[...b.children[0].children,...b.children[1].children],put=l=>{b.children[0].replaceChildren();b.children[1].replaceChildren();let j=0;for(const x of xs){b.children[j].append(x);if(H(b.children[j])>l){if(j)return false;x.remove();j=1;b.children[1].append(x);if(H(b.children[1])>l)return false}}return true};
    let hi=Math.max(H(b.children[0]),H(b.children[1]))+1,lo=hi/2;for(let q=0;q<9;q++){const m=(lo+hi)/2;put(m)?hi=m:lo=m}put(hi)}
   hold.push(...tail)}
 }
 const f=used()/HB;P.forEach((p,i)=>{const b=p.querySelector('.gp-b'),l=b.lastElementChild,u=l?(l.getBoundingClientRect().bottom-b.getBoundingClientRect().top)/HB:1;const last=i===P.length-1;
  if(u<.995&&(u>.72||!last)&&b.children.length>1){const m=[...b.children].slice(1).filter(x=>!(x.querySelector(':scope>.ti')&&!x.querySelector('h2,h3')));if(m.length&&(1-u)*266/m.length<14){m.forEach(x=>x.style.marginTop=((1-u)*265/m.length)+'mm');return}}
  /* trang còn trống: kẻ dòng ghi chú cho đầy */
  const r=Math.floor(((1-u)*266-10)/8);if(!list[0].key&&r>1){const d=el('div','notes','<h3>My notes</h3>'+'<div class="rl" style="height:8mm"></div>'.repeat(r));b.append(d)}});
 return {n:P.length,fill:f,over:P.some(p=>{const b=p.querySelector('.gp-b'),l=b.lastElementChild;return l&&l.getBoundingClientRect().bottom-b.getBoundingClientRect().top>HB+2})}}
/* chọn cỡ chữ: ít trang nhất mà chữ vẫn đủ to, rồi phóng lên cho đầy trang cuối */
function fit(box,list,min,def,max){const at=f=>run(box,list,f);let r=at(def),n=r.n;if(n>1&&r.fill<.55&&at(min).n<n)n--;let best=null;for(let f=max;f>=min;f-=.25){r=at(f);if(r.n<=n&&!r.over){best=f;break}}if(best==null)r=at(min);box.dataset.fs=best||min;return r}
host.classList.toggle('bw',!!o.bw);host.innerHTML='';const info=[];
const groups=o.mode==='sheet'?secs.reduce((a,s)=>{const t=s.querySelector('h2').textContent;/Matching$/.test(t)&&a.length?a[a.length-1].push(s):a.push([s]);return a},[]):[secs];
groups.forEach(l=>{const b=el('div');host.append(b);const r=o.mode==='sheet'?fit(b,l,10.5,12,15):fit(b,l,9.5,10.5,12);info.push([r.n,+r.fill.toFixed(2),b.dataset.fs])});
if(o.key){const it=[el('h2','','Answer key')];secs.forEach(s=>{const k=s.querySelector('.key');if(k&&k.children.length){it.push(el('h3','b hh',s.querySelector('h2').textContent),...k.children)}});const b=el('div');host.append(b);fit(b,[{key:1,items:it.map(x=>x.cloneNode(true))}],8.5,9.5,11)}
const all=[...host.querySelectorAll('.gp')];all.forEach((g,i)=>g.querySelector('.no').textContent='Page '+(i+1)+'/'+all.length);return {pages:all.length,info}};

/* trang chọn cách in: IN45.ui({title,logo,logobw}) */
IN45.ui=function(c){
const $=s=>document.querySelector(s),src=$('#is'),host=$('#ih'),q=new URLSearchParams(location.search),one=+q.get('p');
let m={};try{m=JSON.parse(localStorage.getItem('pk-in45')||'{}')}catch(e){}
const pick=(n,v)=>{const x=document.querySelector('[name="'+n+'"][value="'+v+'"]');if(x)x.checked=true};
pick('mode',one?'sheet':q.get('mode')||m.mode||'book');pick('bw',q.get('bw')||m.bw||'1');
if(one)document.querySelectorAll('[name=p]').forEach(x=>x.checked=+x.value===one);
const val=n=>$('[name='+n+']:checked').value;
function draw(ev){let P=[...document.querySelectorAll('[name=p]:checked')].map(x=>+x.value);if(!P.length){ev&&ev.target&&(ev.target.checked=true);P=ev&&ev.target?[+ev.target.value]:[1]}
 const mode=val('mode'),bw=val('bw')==='1';if(ev)try{localStorage.setItem('pk-in45',JSON.stringify({mode,bw:bw?'1':'0'}))}catch(e){}
 host.style.zoom=1;const r=IN45(src,host,{...c,parts:P,mode,bw,key:$('[name=key]').checked});
 const w=document.documentElement.clientWidth-20;host.style.zoom=Math.min(1,w/794);$('#ipn').textContent=r.pages+(r.pages>1?' pages':' page');document.body.dataset.ok=r.pages;return r}
// Vẽ xong mới biết trang cần thêm font nào (chữ Việt, chữ nghiêng). Font về sau khi đã chia trang làm chữ đổi bề rộng,
// bảng dài thêm một dòng và tràn xuống chân trang. Vì vậy vẽ lại cho tới khi không còn font mới; xong thì ghi body[data-set].
const nf=()=>document.fonts?[...document.fonts].filter(f=>f.status==='loaded').length:0;
const settle=(ev,k)=>{const n=nf();draw(ev);if(document.fonts&&(k|0)<3)setTimeout(()=>document.fonts.ready.then(()=>{if(nf()!==n)settle(null,(k|0)+1);else document.body.dataset.set=1}),50);else document.body.dataset.set=1};
$('.ipb').addEventListener('change',e=>settle(e));$('#ipgo').addEventListener('click',()=>window.print());
(document.fonts?Promise.all([document.fonts.load('800 16px "Baloo 2"'),document.fonts.load('700 16px Nunito'),document.fonts.load('900 16px Nunito')]).catch(()=>{}):Promise.resolve()).then(()=>document.fonts&&document.fonts.ready).then(()=>settle())};
