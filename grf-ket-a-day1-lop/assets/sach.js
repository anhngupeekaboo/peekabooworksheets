/* Trang đi kèm sách giấy: web không chứa trang sách và audio của sách.
   Giáo viên mở file sách (PDF) và file nghe (mp3) CÓ SẴN trong máy mình: đề hiện ngay cạnh ô trả lời, mỗi câu nghe được riêng.
   File nằm trong máy (IndexedDB của trình duyệt), không gửi đi đâu; mỗi máy chỉ chọn một lần.
   SACH.crop([trang,x0,y0,x1,y1], chữ thay thế) → khung đề · SACH.panel(khung, {track}) → ô mở file · SACH.audio(d) → nút nghe của một câu */
(function(){
const PK=window.PK,h=PK.h;
const BOOK={pages:136,name:'Exam Booster (PDF)'};
/* đĩa của trung tâm đánh số lệch 2: sách ghi Track 3 → file Track 05, sách ghi Track 4 → file Track 06. Nhận ra file nhờ độ dài (giây). */
const TR={'05':{len:323.4,book:'Track 3',ws:'WS1'},'06':{len:314.7,book:'Track 4',ws:'WS2'}};
const S=window.SACH={TR,pdf:null,url:{}},subs=[];
const fire=()=>subs.slice().forEach(f=>f());
S.on=f=>{subs.push(f);f()};
/* ---- kho file trong trình duyệt ---- */
const db=()=>new Promise((ok,no)=>{const r=indexedDB.open('pk-sach',1);r.onupgradeneeded=()=>r.result.createObjectStore('f');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const kho=async(mode,fn)=>{const d=await db();return new Promise((ok,no)=>{const t=d.transaction('f',mode),q=fn(t.objectStore('f'));t.oncomplete=()=>{d.close();ok(q&&q.result)};t.onerror=t.onabort=()=>{d.close();no(t.error)}})};
const giu=(k,v)=>kho('readwrite',s=>s.put(v,k)).catch(()=>{});
/* ---- mở file ---- */
const here=document.currentScript.src,VENDOR=new URL('../../print-view/vendor/',here).href;
const openPdf=async blob=>{const js=await import(VENDOR+'pdf.min.mjs');js.GlobalWorkerOptions.workerSrc=VENDOR+'pdf.worker.min.mjs';
 const d=await js.getDocument({data:new Uint8Array(await blob.arrayBuffer())}).promise;if(d.numPages!==BOOK.pages)throw new Error('sai sách');return d};
const dur=url=>new Promise((ok,no)=>{const a=new Audio();a.preload='metadata';a.onloadedmetadata=()=>ok(a.duration);a.onerror=()=>no(new Error('không đọc được'));a.src=url});
/* file audio còn nén (.zip): lấy đúng các Track cần, không phải giải nén */
const zip=async(file,save)=>{
 const n=Math.min(file.size,66000),V=async(a,b)=>new DataView(await file.slice(a,b).arrayBuffer()),e=await V(file.size-n,file.size);let i=n-22;while(i>=0&&e.getUint32(i,true)!==0x06054b50)i--;if(i<0)throw new Error('zip hỏng');
 const at=e.getUint32(i+16,true),len=e.getUint32(i+12,true),d=await V(at,at+len);let got=0;
 for(let o=0;o+46<=len&&d.getUint32(o,true)===0x02014b50;){const L=d.getUint16(o+28,true),name=new TextDecoder().decode(new Uint8Array(d.buffer,o+46,L)),size=d.getUint32(o+20,true),how=d.getUint16(o+10,true),loc=d.getUint32(o+42,true),m=name.match(/([^/]*(\d\d)\.mp3)$/i);
  if(m&&TR[m[2]]&&!/__MACOSX/.test(name)){const l=await V(loc,loc+30),a=loc+30+l.getUint16(26,true)+l.getUint16(28,true),raw=file.slice(a,a+size),b=how?await new Response(raw.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob():raw;
   await S.open(new File([b],m[1],{type:'audio/mpeg'}),save);got++}
  o+=46+L+d.getUint16(o+30,true)+d.getUint16(o+32,true)}
 if(!got)throw new Error('zip không có Track cần')};
S.open=async(file,save)=>{
 if(/\.zip$/i.test(file.name||''))return zip(file,save);
 if(/pdf$/i.test(file.type)||/\.pdf$/i.test(file.name||'')){S.pdf=await openPdf(file);cache.clear();if(save)giu('sach',file);fire();return 'sach'}
 const u=URL.createObjectURL(file),t=await dur(u),k=Object.keys(TR).find(x=>Math.abs(TR[x].len-t)<2.5);
 if(!k){URL.revokeObjectURL(u);throw new Error('không đúng Track')}
 S.url[k]=u;if(save)giu('t'+k,file);fire();return k};
S.quen=async()=>{stop();S.pdf=null;S.url={};cache.clear();await kho('readwrite',s=>s.clear()).catch(()=>{});fire()};
S.ready=(async()=>{for(const k of ['sach','t05','t06']){try{const f=await kho('readonly',s=>s.get(k));if(f)await S.open(f,false)}catch(e){}}})();
document.head.append(h('style',{},`.bkmo{display:block;margin:10px auto 0;background:#e05a86;color:#fff;border:0;border-radius:999px;padding:9px 18px;font:800 16px/1.25 Nunito,sans-serif;cursor:pointer;max-width:100%}.bkmo:hover,.bkmo:focus-visible{background:#c9436f}.bkf .bkmo{margin:0 0 8px}.bkst em{order:9;align-self:center;font-style:normal;font-weight:700;font-size:15.5px;color:#33479e}@media print{.bkmo{display:none!important}}`));
/* chỗ bấm ngay ở khung trống: mở hộp chọn file của ô đầu trang */
const moi=t=>{const b=h('button',{class:'bkmo noprint',type:'button'},t);b.onclick=()=>S.pick&&S.pick();return b};
/* ---- khung đề: phần của trang sách đang cần, vẽ từ file trong máy ---- */
const cache=new Map();let queue=Promise.resolve();
const draw=c=>{const k=c.join();if(!cache.has(k)){const [p,x0,y0,x1,y1]=c,z=3;cache.set(k,queue=queue.catch(()=>{}).then(async()=>{const pg=await S.pdf.getPage(p),cv=document.createElement('canvas');cv.width=Math.round((x1-x0)*z);cv.height=Math.round((y1-y0)*z);
  const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);await pg.render({canvasContext:g,viewport:pg.getViewport({scale:z,offsetX:-x0*z,offsetY:-y0*z})}).promise;return cv}))}return cache.get(k)};
S.crop=(c,text,big=2)=>{
 const list=Array.isArray(c[0])?c:[c],box=h('div',{class:'bk'}),ph=h('div',{class:'bkp',html:text}),mo=moi('📂 Click here to open the book (PDF)'),pic=h('div',{class:'bkc'});ph.append(mo);box.append(ph,pic);
 let wid=0;list.forEach(r=>wid=Math.max(wid,r[3]-r[1]));pic.style.maxWidth=Math.round(wid*big)+'px';
 /* box.mark([[x0,y0,x1,y1,lớp,chữ]…]): tô lên hình trang sách, cùng hệ toạ độ với khung cắt */
 let hl=[];const layer=()=>{pic.querySelectorAll('.bkm').forEach(e=>e.remove());if(!live)return;const [,x0,y0,x1,y1]=list[0],X=v=>(v/(x1-x0)*100)+'%',Y=v=>(v/(y1-y0)*100)+'%';
  hl.forEach(m=>pic.append(h('i',{class:'bkm '+m[4],style:`left:${X(m[0]-x0)};top:${Y(m[1]-y0)};width:${X(m[2]-m[0])};height:${Y(m[3]-m[1])}`}),m[5]?h('i',{class:'bkm no',style:`top:${Y((m[1]+m[3])/2-y0)}`},m[5]):''))};box.mark=a=>{hl=a;layer()};
 let live=false;S.on(()=>{const on=!!S.pdf;if(on===live&&on)return;live=on;pic.innerHTML='';box.classList.toggle('on',on);if(!on)return;
  list.forEach(r=>{const cv=h('canvas',{role:'img','aria-label':'Trang sách '+r[0]});pic.append(cv);draw(r).then(s=>{cv.width=s.width;cv.height=s.height;cv.getContext('2d').drawImage(s,0,0);cv.dataset.ok='1'}).catch(()=>{pic.innerHTML='';box.classList.remove('on')})});layer()});
 return box};
/* cả một trang sách, khoảng 216 dpi: dùng để in (in-bai/) */
S.page=async p=>{const v=(await S.pdf.getPage(p)).getViewport({scale:1});return draw([p,0,0,v.width,v.height])};
/* ---- nghe từng đoạn trong file của máy ---- */
const A=new Audio();let end=0,btn=null,label='';
const stop=S.stop=()=>{A.pause();if(btn){btn.textContent=label;btn.classList.remove('run')}btn=null};
A.addEventListener('timeupdate',()=>{if(btn&&A.currentTime>=end)stop()});A.addEventListener('ended',stop);
S.rate=1;
S.play=(k,a,b,el)=>{const same=btn===el;stop();if(same)return;PK.stopChain&&PK.stopChain();PK.player&&PK.player.pause();document.querySelectorAll('audio').forEach(x=>x.pause());
 if(!S.url[k]){PK.toast('Mở file nghe Track '+k+' trong máy trước nhé.');return}
 if(A.dataset.k!==k){A.src=S.url[k];A.dataset.k=k}
 btn=el;label=el.textContent;end=b;el.textContent='⏹ Dừng';el.classList.add('run');
 const go=()=>{A.currentTime=a;A.playbackRate=S.rate;A.play().catch(stop)};A.readyState?go():A.addEventListener('loadedmetadata',go,{once:true})};
const nut=(k,a,b,t)=>{const x=h('button',{class:'kbtn seg',type:'button'},t);x.onclick=()=>S.play(k,a,b,x);return x};
/* nút nghe của một câu; chưa mở file thì nhắc số Track */
S.audio=(k,seg)=>{const box=h('div',{class:'bka'});S.on(()=>{box.innerHTML='';if(S.url[k])box.append(nut(k,seg[0],seg[2],'🎧 Nghe câu này (2 lần)'),nut(k,seg[0],seg[1],'▶ Nghe 1 lần'));else box.append()});return box};
S.key=(k,key,t)=>{const box=h('div',{class:'bka'});S.on(()=>{box.innerHTML='';if(S.url[k])box.append(nut(k,key[0],key[1],t||'🔊 Nghe lại câu chứa đáp án'))});return box};
S.full=k=>{const box=h('div',{class:'bkf'});S.on(()=>{box.innerHTML='';if(S.url[k]){const a=h('audio',{controls:true,preload:'metadata',src:S.url[k]});a.addEventListener('play',()=>{const t=a;stop();t.play()});box.append(a)}else box.append(moi('📂 Click here to open the audio (Track '+k+' or zip)'))});return box};
S.script=(crop,trp)=>{const box=h('div',{class:'bks'});const b=h('button',{class:'kbtn',type:'button'},'📜 Xem lời nghe');const v=h('div',{hidden:true});v.append(S.crop(crop,'📜 Lời nghe in ở sách trang '+trp+'.'));
 b.onclick=()=>{v.hidden=!v.hidden;b.textContent=v.hidden?'📜 Xem lời nghe':'📜 Ẩn lời nghe'};box.append(b,v);return box};
/* ---- ô mở file ở đầu trang ---- */
S.panel=(box,opt={})=>{
 const t=opt.track,inp=h('input',{type:'file',multiple:true,accept:'application/pdf,.pdf,audio/*,.mp3,.zip,application/zip',hidden:true}),st=h('div',{class:'bkst'}),b=h('button',{class:'btn',type:'button'},t?'📂 Open files':'📂 Open book'),q=h('button',{class:'btn ghost',type:'button'},'Close'),msg=h('p',{class:'msg'});
 box.classList.add('bkpanel','noprint');box.append(st,h('div',{class:'btns'},b,q,inp),msg);
 b.onclick=S.pick=()=>inp.click();q.onclick=()=>{S.quen();msg.textContent='Đã xoá file khỏi trình duyệt này.'};
 inp.onchange=async()=>{msg.textContent='Đang mở file…';const bad=[];for(const f of inp.files){try{await S.open(f,true)}catch(e){bad.push(f.name)}}inp.value='';
  msg.textContent=bad.length?'Chưa nhận được: '+bad.join(', ')+'. Cần đúng file Exam Booster 136 trang'+(t?' và Track '+t+'.mp3 (đĩa đánh số lệch 2: sách ghi '+TR[t].book+').':'.'):''};
 S.on(()=>{const has=!!S.pdf||Object.keys(S.url).length>0;st.innerHTML='';st.append(h('span',{class:S.pdf?'ok':''},(S.pdf?'✓ ':'○ ')+'Book'));if(!S.pdf)st.append(h('em',{},'First time on this computer: open the book file (Exam Booster PDF).'));if(t)st.append(h('span',{class:S.url[t]?'ok':''},(S.url[t]?'✓ ':'○ ')+'Track '+t));q.hidden=!has;box.classList.toggle('full',!!S.pdf&&(!t||!!S.url[t]))})};
})();
