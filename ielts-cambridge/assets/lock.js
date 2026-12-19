/* Peekaboo password gate: decrypts the lesson body (AES-GCM, PBKDF2 key) and runs it. */
(function(){
const M=window.PK_VAULT,SK='pkv-'+M.id;
const b64d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const b64e=u=>btoa(String.fromCharCode(...new Uint8Array(u)));
const dec=(k,u)=>crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},k,u.slice(12));
async function check(k){const t=new TextDecoder().decode(await dec(k,b64d(M.check)));if(t!=='peekaboo-ok')throw new Error('bad')}
async function derive(pw){const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw.trim()),'PBKDF2',false,['deriveKey']);
 return crypto.subtle.deriveKey({name:'PBKDF2',salt:b64d(M.salt),iterations:M.iter,hash:'SHA-256'},base,{name:'AES-GCM',length:256},true,['decrypt'])}
const ready=()=>new Promise(r=>document.readyState==='loading'?document.addEventListener('DOMContentLoaded',r):r());
async function open(k){
 const html=new TextDecoder().decode(await dec(k,b64d(document.getElementById('pk-enc').textContent.trim())));
 await ready();
 const i=html.lastIndexOf('<script>'),j=html.lastIndexOf('</script>');
 const markup=i>=0?html.slice(0,i):html,code=i>=0?html.slice(i+8,j):'';
 document.body.innerHTML=markup;
 if(code){const s=document.createElement('script');s.textContent=code;document.body.append(s)}
 document.dispatchEvent(new Event('DOMContentLoaded'));
 if(location.hash){const t=document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView()}
}
async function tryStored(){const s=sessionStorage.getItem(SK)||localStorage.getItem(SK);if(!s)return false;
 try{const k=await crypto.subtle.importKey('raw',b64d(s),'AES-GCM',false,['decrypt']);await check(k);await open(k);return true}catch(e){sessionStorage.removeItem(SK);localStorage.removeItem(SK);return false}}
async function gate(){await ready();const f=document.getElementById('pk-lf'),inp=document.getElementById('pk-pw'),err=document.getElementById('pk-err');
 inp.focus();
 f.addEventListener('submit',async e=>{e.preventDefault();err.textContent='Đang mở…';
  try{const k=await derive(inp.value);await check(k);const raw=b64e(await crypto.subtle.exportKey('raw',k));
   sessionStorage.setItem(SK,raw);localStorage.setItem(SK,raw);await open(k)}
  catch(x){err.textContent='Sai mật khẩu, hỏi lại cô giáo nhé.'}})}
tryStored().then(ok=>{if(!ok)gate()});
})();
