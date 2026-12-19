/* Peekaboo print: "In phần này" per step + "In cả bài" (compact, paper-saving), optional answer key */
(function(){
const PK=window.PK;if(!PK)return;const IE=window.IE;
/* record answers on the elements so the key can be built from the page */
const g0=PK.gapItem;PK.gapItem=function(inp,g,o){try{inp.dataset.ans=(g.a||[])[0]}catch(e){}return g0.apply(this,arguments)};
if(PK.selGap){const s0=PK.selGap;PK.selGap=function(sel,g,fb){try{sel.dataset.ans=g.a}catch(e){}return s0.apply(this,arguments)}}
const m0=PK.mcq;PK.mcq=function(c,data){const r=m0.apply(this,arguments);try{const qs=[...c.querySelectorAll(':scope > .q')].slice(-data.length);qs.forEach((q,k)=>{q.dataset.ans='ABCDE'[data[k].a]})}catch(e){}return r};
if(IE&&IE.pickTwo){const p0=IE.pickTwo;IE.pickTwo=function(box,d){const r=p0.apply(this,arguments);try{const q=box.lastElementChild;q.dataset.ans=d.a.map(i=>'ABCDE'[i]).join(' & ')}catch(e){}return r}}
const NAMES={'1':'Bước 1 · Từ vựng','2':'Bước 2 · Bài tập từ vựng','3':'Bước 3 · Reading','4':'Bước 4 · Post Reading'};
const el=(t,c,html)=>{const e=document.createElement(t);if(c)e.className=c;if(html!=null)e.innerHTML=html;return e};
let keyBox=null;
function setup(){
 const main=document.querySelector('main.wrap');if(!main||!document.getElementById('b1'))return;
 let cur='0';
 [...main.children].forEach(x=>{if(/^b[1-4]$/.test(x.id))cur=x.id.slice(1);if(x.tagName==='DETAILS'){x.dataset.ps='t';return}x.dataset.ps=cur});
 /* per-step buttons */
 const NS=document.getElementById('b4')?['1','2','3','4']:['1','2','3'];
 NS.forEach(n=>{const h=document.querySelector('#b'+n+' .stepH');if(!h)return;
  const b=el('button','pbtn','🖨 In phần này');b.type='button';b.title='In riêng '+NAMES[n];b.onclick=()=>go(n);h.append(b)});
 /* top bar */
 const bar=el('div','pbar');bar.dataset.ps='0';
 bar.innerHTML='<button type="button" class="pall">🖨 In cả bài ('+NS.length+' phần)</button><label class="pkey"><input type="checkbox" id="pkeyck"> Kèm đáp án (trang cuối)</label><span class="phint">Mỗi bước có nút 🖨 In phần này ở tiêu đề.</span>';
 bar.querySelector('.pall').onclick=()=>go('all');
 const st=main.querySelector('.steps');(st||main.firstElementChild).after(bar);
 /* print header (shown only on paper) */
 const top=document.querySelector('header.top');
 const ph=el('div','phead');ph.id='phead';
 const brand=top&&top.querySelector('.brand')?top.querySelector('.brand').textContent.replace('🐰','').trim():'PEEKABOO';
 ph.innerHTML='<div class="ph-top"><img src="../assets/logo-icon.png" alt=""><div class="ph-t"><div class="ph-brand">'+brand+'</div><div class="ph-title">'+(top&&top.querySelector('h1')?top.querySelector('h1').innerHTML:document.title)+'</div></div><div class="ph-part"></div></div><div class="ph-info"><span>Name: <i></i></span><span>Class: <i></i></span><span>Date: <i></i></span><span>Score: <i></i></span></div>';
 main.prepend(ph);
 /* word-family table: one compact 'Word family' cell for paper */
 main.querySelectorAll('table.tbl.fam').forEach(t=>{const hr=t.querySelector('thead tr');if(!hr||hr.querySelector('.pfam'))return;
  const th=document.createElement('th');th.className='pfam';th.textContent='Word family · Họ từ';hr.insertBefore(th,hr.lastElementChild);
  t.querySelectorAll('tbody tr').forEach(tr=>{const td=document.createElement('td');td.className='pfam';
   tr.querySelectorAll('td.wf:not(.empty)').forEach(c=>{const w=c.querySelector('b'),tg=c.querySelector('.wtag'),vi=c.querySelector('.wvi');if(!w)return;
    const sp=el('span','pf'+(c.classList.contains('main')?' main':''),'<b>'+w.textContent+'</b> <i>'+(tg?tg.textContent:'')+'</i> '+(vi?vi.textContent:''));td.append(sp)});
   const last=tr.querySelector('td.rowplay');tr.insertBefore(td,last||null)})});
 /* selects → blank line; word options shown once per card */
 main.querySelectorAll('select').forEach(s=>{if(s.id==='rate')return;const opts=[...s.options].map(o=>o.value).filter(Boolean);const letters=opts.every(o=>o.length<=4)||!!s.closest('.nobank');
  const f=el('span','pfill'+(letters?' sm':''));s.after(f);
  const card=s.closest('.card');if(!letters&&card&&!card.querySelector('.pbank')){const bk=el('div','pbank','<b>Options:</b> '+opts.map(o=>'<span>'+o+'</span>').join(''));const box=s.closest('.mt,.qs,.fl')||s.closest('.q');box.before(bk)}});
}
function label(x){const p=x.previousElementSibling;if(p&&p.classList.contains('gn'))return p.textContent;const q=x.closest('.q,.tcell,.seg');const n=q&&q.querySelector('.qn');return n?n.textContent:''}
function buildKey(mode){
 if(keyBox)keyBox.remove();keyBox=null;
 if(!document.getElementById('pkeyck')||!document.getElementById('pkeyck').checked)return;
 const main=document.querySelector('main.wrap');keyBox=el('section','pkeybox');keyBox.dataset.ps='k';
 keyBox.append(el('h2','',"🔑 Đáp án"+(mode==='all'?'':' · '+NAMES[mode])));
 const steps=mode==='all'?(document.getElementById('b4')?['1','2','3','4']:['1','2','3']):[mode];
 steps.forEach(n=>{main.querySelectorAll('[data-ps="'+n+'"]').forEach(card=>{if(!card.matches('section,.card'))return;
  const items=[...card.querySelectorAll('[data-ans]')];if(!items.length)return;
  const t=card.querySelector('h2');const blk=el('div','pk-blk');
  blk.append(el('div','pk-t',t?t.textContent.replace(/🖨.*$/,''):''));
  const ol=el('div','pk-l');items.forEach(x=>{const s=el('span','',(label(x)?'<b>'+label(x)+'.</b> ':'')+x.dataset.ans);ol.append(s)});blk.append(ol);keyBox.append(blk)})});
 const tr=main.querySelector('details[data-ps="t"]');
 if(tr&&(mode==='all'||mode==='2')){const c=tr.cloneNode(true);c.open=true;const w=el('div','pk-tr');w.append(el('div','pk-t','📜 Transcript'));const body=c.querySelector('div');if(body)w.append(body);keyBox.append(w)}
 main.append(keyBox);
}
function go(mode){
 document.body.dataset.print=mode;
 const p=document.querySelector('#phead .ph-part');if(p)p.textContent=mode==='all'?'Worksheet · '+(document.getElementById('b4')?4:3)+' bước':NAMES[mode];
 buildKey(mode);
 setTimeout(()=>window.print(),60);
}
window.addEventListener('afterprint',()=>{delete document.body.dataset.print});
PK.printLesson=go;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup();
})();
