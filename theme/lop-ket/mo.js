/* Trang có nội dung sách (bài giảng, handout KET Compact): thân trang, ảnh và audio nằm trong gói mã hoá bai.bin (AES-GCM).
   Máy đang đăng nhập Giáo viên, Văn phòng, Dashboard thì Apps Script (type sach, k 'khoa') trả chìa; máy nhớ chìa như GRF KET A. */
(function(){
const h=(t,a,...k)=>{const e=document.createElement(t);for(const x in a)e.setAttribute(x,a[x]);e.append(...k);return e};
const R=document.documentElement,m=document.querySelector('main'),M={};
const EP=window.PKA_ENDPOINT||'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec',KH='pk-sach-k';
const staff=()=>{const g=(o,k)=>{try{return JSON.parse(o.getItem(k))}catch(e){return null}},o=g(sessionStorage,'pk-office'),t=g(sessionStorage,'pk-portal'),l=g(localStorage,'pk-giu')||{};
 const x=o&&o.u&&o.p?[o.u,o.p]:[t,l.gv,l.vp,l.tong].find(a=>a&&a[0]&&a[1]);return x?{gv:x[0],pw:x[1]}:null};
const khoa=async moi=>{const s=staff();let t='';if(!moi)try{const x=JSON.parse(localStorage.getItem(KH));if(x&&x.u===s.gv)t=x.k}catch(e){}
 if(!t){const c=new AbortController(),hen=setTimeout(()=>c.abort(),30000);
  try{const j=await(await fetch(EP,{method:'POST',signal:c.signal,headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({type:'sach',gv:s.gv,pw:s.pw,k:'khoa'})})).json();
   if(!j.ok||!j.key)throw Object.assign(new Error(j.error||'lỗi'),{mk:/mật khẩu|đăng nhập|khoá/i.test(j.error||'')});t=j.key}finally{clearTimeout(hen)}
  try{localStorage.setItem(KH,JSON.stringify({u:s.gv,k:t}))}catch(e){}}
 return crypto.subtle.importKey('raw',Uint8Array.from(atob(t),c=>c.charCodeAt(0)),'AES-GCM',false,['decrypt'])};
const the=(ic,t,...k)=>m.replaceChildren(h('section',{class:'card cua'},h('div',{class:'ic','aria-hidden':'true'},ic),h('h2',{role:'status'},t),...k));
window.MO=url=>{let st='',dang=false;const raw=()=>fetch(url).then(r=>{if(!r.ok)throw new Error(r.status);return r.arrayBuffer()});
 const go=async()=>{if(dang||st==='mo')return;
  if(!staff()){st='login';return the('🔐','Đăng nhập để xem bài này',h('p',{},'Bài này có nội dung sách. Giáo viên và văn phòng đăng nhập tài khoản Peekaboo rồi mở lại trang này.'),h('a',{class:'btn',style:'text-decoration:none;display:inline-block',href:'/peekabooteacher/',target:'_blank',rel:'opener'},'Đăng nhập'))}
  dang=true;st='tai';the('⏳','Đang mở bài…');
  try{const giai=(k,b)=>crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},k,b.slice(12)),[k,b]=await Promise.all([khoa(),raw()]);let d;
   try{d=await giai(k,b)}catch(e){d=await giai(await khoa(true),b)}   /* chìa cũ trong máy không mở được: hỏi máy chủ chìa mới */
   const n=new DataView(d).getUint32(0),o=JSON.parse(new TextDecoder().decode(new Uint8Array(d,4,n)));
   for(const p in o.f)M[p]=URL.createObjectURL(new Blob([new Uint8Array(d,4+n+o.f[p][0],o.f[p][1])],{type:/mp3$/.test(p)?'audio/mpeg':'image/jpeg'}));
   const t=document.createElement('template');t.innerHTML=o.html.replace(/src="((?:img|au)\/[^"]+)"/g,(x,u)=>'src="'+M[u]+'"');
   const s=document.getElementById('stp');if(s)s.innerHTML=o.nav;m.replaceChildren(t.content);R.classList.remove('khoa');st='mo';new Function(o.js.replace(/src=\\"((?:img|au)\/[^"\\]+)\\"/g,(x,u)=>'src=\\"'+M[u]+'\\"'))()
  }catch(e){if(st==='mo')throw e;st=e.mk?'login':'loi';const b=h('button',{class:'btn',type:'button'},'Try again');b.onclick=()=>{st='';go()};
   the(e.mk?'🔐':'📡',e.mk?'Tài khoản cần đăng nhập lại':'Chưa mở được bài',h('p',{},e.mk?'Đăng nhập lại tài khoản Peekaboo rồi bấm Try again.':'Kiểm tra mạng rồi bấm Try again.'),b)}
  finally{dang=false}};
 const lai=()=>{if(st==='login'&&staff())go()};addEventListener('focus',lai);addEventListener('storage',lai);document.addEventListener('visibilitychange',lai);go()};
})();
