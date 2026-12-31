/* Trang đi kèm sách giấy: web công khai không chứa trang sách và audio của sách ở dạng đọc được.
   Ảnh đã cắt sẵn từng câu, trang in và file nghe nằm trong các gói mã hoá assets/*.bin (AES-GCM, goi.py ghi). Máy đang đăng nhập Giáo viên, Văn phòng, Dashboard
   thì Apps Script (type sach, k 'khoa', có kiểm tài khoản) trả chìa, máy nhớ chìa theo tài khoản nên các lần sau ảnh hiện ngay. Chưa đăng nhập thì mở file CÓ SẴN trong máy (không gửi đi đâu).
   SACH.crop([trang,x0,y0,x1,y1], chữ thay thế) → khung đề · SACH.panel(khung, {track}) → ô mở file · SACH.audio(d) → nút nghe của một câu */
(function(){
const PK=window.PK,h=PK.h;
const BOOK={pages:136,name:'Exam Booster (PDF)'};
/* đĩa của trung tâm đánh số lệch 2: sách ghi Track 3 → file Track 05, sách ghi Track 4 → file Track 06. Nhận ra file nhờ độ dài (giây). */
const TR={'05':{len:323.4,book:'Track 3',ws:'WS1'},'06':{len:314.7,book:'Track 4',ws:'WS2'}};
const GOI={'anh': '79e6ae81', 't05': 'c69c47dc', 'in': '42494a15'};   /* tên gói → phiên bản, goi.py điền */
const S=window.SACH={TR,pdf:null,url:{},st:'',tay:false},subs=[],anh=new Map();
const co=S.co=c=>!!S.pdf||anh.has(Array.isArray(c)?c.join():'p'+c);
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
S.quen=async()=>{stop();S.tay=false;S.pdf=null;S.url={};anh.clear();cache.clear();await kho('readwrite',s=>s.clear()).catch(()=>{});fire()};
const doc=async k=>{try{const f=await kho('readonly',s=>s.get(k));if(f){await S.open(f,false);return true}}catch(e){}return false};
S.ready=(async()=>{for(const k of ['sach','t05','t06'])if(await doc(k))S.tay=true})();
/* ---- gói ảnh cắt sẵn, file nghe: mở bằng chìa của tài khoản đang đăng nhập ---- */
const EP=window.PKA_ENDPOINT||'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec';
const staff=()=>{const g=(o,k)=>{try{return JSON.parse(o.getItem(k))}catch(e){return null}},o=g(sessionStorage,'pk-office'),t=g(sessionStorage,'pk-portal'),m=g(localStorage,'pk-giu')||{};
 const x=o&&o.u&&o.p?[o.u,o.p]:[t,m.gv,m.vp,m.tong].find(a=>a&&a[0]&&a[1]);return x?{gv:x[0],pw:x[1]}:null};
const KH='pk-sach-k',b64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
let key=null,ai='';const khoa=async moi=>{const s=staff();if(ai!==s.gv){key=null;ai=s.gv}if(key&&!moi)return key;
 let t='';if(!moi)try{const x=JSON.parse(localStorage.getItem(KH));if(x&&x.u===s.gv)t=x.k}catch(e){}
 if(!t){const c=new AbortController(),hen=setTimeout(()=>c.abort(),30000);
  try{const j=await(await fetch(EP,{method:'POST',signal:c.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({type:'sach',gv:s.gv,pw:s.pw,k:'khoa'})})).json();
   if(!j.ok||!j.key)throw Object.assign(new Error(j.error||'lỗi'),{mk:/mật khẩu|đăng nhập|khoá/i.test(j.error||'')});t=j.key}finally{clearTimeout(hen)}
  try{localStorage.setItem(KH,JSON.stringify({u:s.gv,k:t}))}catch(e){}}
 return key=await crypto.subtle.importKey('raw',b64(t),'AES-GCM',false,['decrypt'])};
const tai=ten=>fetch(new URL(ten+'.bin?v='+GOI[ten],here)).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()});
const moGoi=async(ten,k,raw)=>{const d=await crypto.subtle.decrypt({name:'AES-GCM',iv:raw.slice(0,12)},k,raw.slice(12));
 if(ten[0]==='t'){S.url[ten.slice(1)]=URL.createObjectURL(new Blob([d],{type:'audio/mpeg'}));return}
 const n=new DataView(d).getUint32(0),m=JSON.parse(new TextDecoder().decode(new Uint8Array(d,4,n)));for(const x in m)anh.set(x,new Blob([new Uint8Array(d,4+n+m[x][0],m[x][1])],{type:'image/webp'}))};
const lay=async ten=>{const [k,raw]=await Promise.all([khoa(),tai(ten)]);try{await moGoi(ten,k,raw)}catch(e){await moGoi(ten,await(doi=doi||khoa(true)),raw)}xong.add(ten)};   /* chìa cũ trong máy không mở được: hỏi máy chủ chìa mới */
let doi=null;const xong=new Set();
let can=null,dang=false;const nghe=/-handout\//.test(location.pathname)?'06':'05',IN=/\/in-bai\//.test(location.pathname);
if(staff())S.st='tai';   /* đang đăng nhập: khung ảnh chờ sẵn đúng cỡ, không hiện chữ */
kho('readwrite',s=>{for(const k of ['a-sach','a-t05','a-t06'])s.delete(k)}).catch(()=>{});   /* bản cả cuốn sách của lần trước, 28 MB */
/* Vocab, Matching: chưa cần sách nhưng tải trước, để tới Pre-reading là có ảnh ngay */
addEventListener('load',()=>{if(!can){can=[];tu()}});
const tu=S.tu=async()=>{
 if(!can||dang)return;dang=true;const set=x=>{S.st=x;fire()};
 try{await S.ready;const thieu=()=>[IN?'in':'anh',...can.map(t=>'t'+t)].filter(x=>!xong.has(x)&&!(x[0]==='t'?S.url[x.slice(1)]:S.pdf));
  if(!thieu().length)return set('');if(!staff())return set('login');
  set('tai');doi=null;let k0=khoa();k0.catch(()=>{});const kq=await Promise.allSettled(thieu().map(x=>k0.then(()=>lay(x)).then(fire)));
  const sai=kq.filter(x=>x.status==='rejected').map(x=>x.reason);set(!sai.length?'':sai.some(e=>e.mk)?'login':'loi')
 }catch(e){set('loi')}finally{dang=false}
 if(!S.st&&!can.length&&!IN){can=[nghe];tu()}};   /* có ảnh rồi thì tải trước file nghe, để tới phần Listening là có ngay */
const lai=()=>{if(S.st==='login'&&staff())tu()};addEventListener('focus',lai);addEventListener('storage',lai);document.addEventListener('visibilitychange',lai);
document.head.append(h('style',{},`.bkmw{display:flex;flex-direction:column;align-items:center;gap:8px;margin-top:10px}.bkmw:empty{display:none}.bktai{display:block;width:min(370px,70vw);height:40px;border-radius:99px}.bktai,.bsach.cho .bkc{background:linear-gradient(100deg,#f3f1e6 40%,#fffdf6 50%,#f3f1e6 60%) 0/300% 100%;animation:bkcho 1.4s linear infinite}@keyframes bkcho{from{background-position:100% 0}to{background-position:0 0}}@media(prefers-reduced-motion:reduce){.bktai,.bsach.cho .bkc{animation:none}}.bsach.cho .bkp{display:none}.bsach.cho .bkc{display:block}.bkmo+.bkmo{background:#fff;color:#33479e;box-shadow:inset 0 0 0 2px #9fbdf0}.bkmo{display:block;text-decoration:none;background:#e05a86;color:#fff;border:0;border-radius:999px;padding:9px 18px;font:800 16px/1.25 Nunito,sans-serif;cursor:pointer;max-width:100%}.bkmo:hover,.bkmo:focus-visible{filter:brightness(.92)}.bkf .bkmw{margin:0;flex-direction:row;flex-wrap:wrap}@media print{.bkmo{display:none!important}}`));
/* chỗ bấm ngay ở khung trống: mở hộp chọn file của ô đầu trang */
const moi=(ten,co)=>{const b=h('div',{class:'bkmw noprint'}),nut=(t,f)=>{const x=h('button',{class:'bkmo',type:'button'},t);x.onclick=f;return x};
 S.on(()=>{b.textContent='';if(co())return;if(S.st==='tai')return ten==='audio'&&b.append(h('span',{class:'bktai','aria-label':'Loading'}));
  if(S.st==='login')b.append(h('a',{class:'bkmo',href:'/peekabooteacher/',target:'_blank',rel:'opener'},'🔐 Log in to show the '+ten));if(S.st==='loi')b.append(nut('🔄 Try again',tu));
  if(S.st)b.append(nut('📂 Open the '+ten+' from this computer',()=>S.pick&&S.pick()))});return b};
/* ---- khung đề: phần của trang sách đang cần, vẽ từ file trong máy ---- */
const cache=new Map();let queue=Promise.resolve();
const draw=c=>{const k=c.join();if(!cache.has(k)){const [p,x0,y0,x1,y1]=c,z=3;cache.set(k,queue=queue.catch(()=>{}).then(async()=>{const cv0=anh.get(k)&&await createImageBitmap(anh.get(k));if(cv0){const v=document.createElement('canvas');v.width=cv0.width;v.height=cv0.height;v.getContext('2d').drawImage(cv0,0,0);return v}
  const pg=await S.pdf.getPage(p),cv=document.createElement('canvas');cv.width=Math.round((x1-x0)*z);cv.height=Math.round((y1-y0)*z);
  const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,cv.width,cv.height);await pg.render({canvasContext:g,viewport:pg.getViewport({scale:z,offsetX:-x0*z,offsetY:-y0*z})}).promise;return cv}))}return cache.get(k)};
S.crop=(c,text,big=2)=>{
 const list=Array.isArray(c[0])?c:[c],box=h('div',{class:'bsach'})/* không dùng tên bk: vinh-danh/buc.js đã dùng cho khung ghim bên phải */,ph=h('div',{class:'bkp',html:text}),mo=moi('book',()=>list.every(co)),pic=h('div',{class:'bkc'});ph.append(mo);box.append(ph,pic);
 let wid=0;list.forEach(r=>wid=Math.max(wid,r[3]-r[1]));pic.style.maxWidth=Math.round(wid*big)+'px';
 /* box.mark([[x0,y0,x1,y1,lớp,chữ]…]): tô lên hình trang sách, cùng hệ toạ độ với khung cắt */
 let hl=[];const layer=()=>{pic.querySelectorAll('.bkm').forEach(e=>e.remove());if(!live)return;const [,x0,y0,x1,y1]=list[0],X=v=>(v/(x1-x0)*100)+'%',Y=v=>(v/(y1-y0)*100)+'%';
  hl.forEach(m=>pic.append(h('i',{class:'bkm '+m[4],style:`left:${X(m[0]-x0)};top:${Y(m[1]-y0)};width:${X(m[2]-m[0])};height:${Y(m[3]-m[1])}`}),m[5]?h('i',{class:'bkm no',style:`top:${Y((m[1]+m[3])/2-y0)}`},m[5]):''))};box.mark=a=>{hl=a;layer()};
 let live=false;S.on(()=>{const on=list.every(co),cho=!on&&S.st==='tai';if(on&&live)return;live=on;pic.innerHTML='';box.classList.toggle('on',on);box.classList.toggle('cho',cho);pic.style.aspectRatio=cho?(list[0][3]-list[0][1])+'/'+list.reduce((a,r)=>a+r[4]-r[2],0):'';if(!on)return;
  list.forEach(r=>{const cv=h('canvas',{role:'img','aria-label':'Trang sách '+r[0]});pic.append(cv);draw(r).then(s=>{cv.width=s.width;cv.height=s.height;cv.getContext('2d').drawImage(s,0,0);cv.dataset.ok='1'}).catch(()=>{pic.innerHTML='';box.classList.remove('on')})});layer()});
 return box};
/* cả một trang sách, khoảng 216 dpi: dùng để in (in-bai/) */
S.page=async p=>{if(!S.pdf&&anh.has('p'+p))return draw(['p'+p]);const v=(await S.pdf.getPage(p)).getViewport({scale:1});return draw([p,0,0,v.width,v.height])};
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
S.full=k=>{const box=h('div',{class:'bkf'});S.on(()=>{box.innerHTML='';if(S.url[k]){const a=h('audio',{controls:true,preload:'metadata',src:S.url[k]});a.addEventListener('play',()=>{const t=a;stop();t.play()});box.append(a)}else box.append(moi('audio',()=>!!S.url[k]))});return box};
S.script=(crop,trp)=>{const box=h('div',{class:'bks'});const b=h('button',{class:'kbtn',type:'button'},'📜 Xem lời nghe');const v=h('div',{hidden:true});v.append(S.crop(crop,'📜 Lời nghe in ở sách trang '+trp+'.'));
 b.onclick=()=>{v.hidden=!v.hidden;b.textContent=v.hidden?'📜 Xem lời nghe':'📜 Ẩn lời nghe'};box.append(b,v);return box};
/* ---- ô mở file ở đầu trang ---- */
S.panel=(box,opt={})=>{
 const t=opt.track,inp=h('input',{type:'file',multiple:true,accept:'application/pdf,.pdf,audio/*,.mp3,.zip,application/zip',hidden:true}),st=h('div',{class:'bkst'}),b=h('button',{class:'btn',type:'button'},t?'📂 Open files':'📂 Open book'),q=h('button',{class:'btn ghost',type:'button'},'Close'),msg=h('p',{class:'msg'});
 box.classList.add('bkpanel','noprint');box.append(st,h('div',{class:'btns'},b,q,inp),msg);
 b.onclick=S.pick=()=>inp.click();q.onclick=async()=>{await S.quen();msg.textContent='Đã xoá file khỏi trình duyệt này.';tu()};
 inp.onchange=async()=>{msg.textContent='Đang mở file…';const bad=[];for(const f of inp.files){try{await S.open(f,true);S.tay=true}catch(e){bad.push(f.name)}}inp.value='';
  msg.textContent=bad.length?'Chưa nhận được: '+bad.join(', ')+'. Cần đúng file Exam Booster 136 trang'+(t?' và Track '+t+'.mp3 (đĩa đánh số lệch 2: sách ghi '+TR[t].book+').':'.'):''};
 S.on(()=>{const has=S.tay;st.innerHTML='';const sa=!!S.pdf||anh.size>0;st.append(h('span',{class:sa?'ok':''},(sa?'✓ ':'○ ')+'Book'));if(t)st.append(h('span',{class:S.url[t]?'ok':''},(S.url[t]?'✓ ':'○ ')+'Track '+t));q.hidden=!has;b.hidden=!S.st||S.st==='tai';const du=sa&&(!t||!!S.url[t]);box.classList.toggle('full',du);box.style.display=(du||S.st==='tai')&&!S.tay?'none':''});
 can=t?[t]:[];tu()};
})();
