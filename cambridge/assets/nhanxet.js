/* nhanxet.js – nhận xét sau khi nộp full đề, cho ảnh kết quả (assign/assign.js, fullHtml).
   Nạp sau exam.js và mọi file bọc EX.renderPart.
     EX.loiSai(part, items) – gọi TRƯỚC khi hiện đáp án (đáp án hiện ra sẽ ghi đè ô con bỏ trống): từng câu sai, con trả lời gì, đáp án, lí do
     EX.gopY(code)          – [điểm tốt của Part, cách luyện Part]
   Câu trả lời của bé lấy từ item: it.lay() → it.value → it.sel. Dạng bài mới chỉ cần có một trong ba. */
(()=>{
/* ---------- câu nào ứng với item nào (cùng cách với tungcau.js) ---------- */
function cauCua(part,items){
 const all=part.items||[],qs=all.filter(q=>!q.example&&q.no!=null),t=part.titleQ;let seq=qs;
 if(part.type==='cloze'){const by=Object.fromEntries(all.map(q=>[q.no,q]));seq=[...String(part.text||'').matchAll(/\[\[(\d+)\]\]/g)].map(m=>by[+m[1]]).filter(q=>q&&!q.example)}
 return items.map((it,i)=>it.q||(it.el&&it.el.matches&&it.el.matches('.lname')&&qs.find(q=>q.text===it.el.textContent.trim()))||seq[i]||(t&&i===seq.length?Object.assign({no:6,laTen:1},t):null))}
const layCua=it=>{const v=it.lay?it.lay():it.value!==undefined?it.value:it.sel;return v==null?'':String(v).trim()};

/* ---------- chữ thường, giữ lại <b> ---------- */
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function gon(html,bo){const t=document.createElement('template');t.innerHTML=String(html||'').replace(/<br\s*\/?>|<\/div>|<\/p>/gi,m=>m+'\n');
 if(bo)t.content.querySelectorAll(bo).forEach(e=>e.remove());return t.content}
const chu=html=>gon(html).textContent.replace(/\s+/g,' ').trim();
function dam(node){let o='';node.childNodes.forEach(n=>{o+=n.nodeType===3?esc(n.data):n.nodeName==='B'||n.nodeName==='STRONG'?'<b>'+esc(n.textContent)+'</b>':dam(n)});return o}
/* cắt theo câu, không cắt giữa chừng khi còn cách khác */
function cat(s,n){if(chu(s).length<=n)return s;const p=s.split(/(?<=[.!?;”…](?:<\/b>)?)\s+/);let o='';for(const x of p){if(o&&chu(o+' '+x).length>n)break;o+=(o?' ':'')+x}
 if(chu(o).length<=n*1.25)return o;const w=chu(s).slice(0,n);return esc(w.slice(0,w.lastIndexOf(' ')))+'…'}
function vi(q){
 const x=q.ex0||q.why0||q.ex||q.why||'';
 const d=dam(gon(x,'.fmap,.pvoc,.fform')).split('\n').map(s=>s.replace(/\s+/g,' ').trim()).filter(s=>s&&!/^(📚|🔎|🔗|📍)/u.test(s)&&!/^✅ <b>Đáp án/u.test(s));
 return cat(d.map(s=>s.replace(/^(✅|📘|📝|🇻🇳)\s*/u,'')).join(' '),200)}

/* ---------- câu hỏi viết gọn ---------- */
const ngan=(s,n)=>s.length<=n?s:s.slice(0,s.lastIndexOf(' ',n)>n*.6?s.lastIndexOf(' ',n):n)+'…';
function hoi(part,q){
 if(q.laTen)return 'Chọn tên hay nhất cho câu chuyện';
 if(part.names)return 'Nối “'+q.text+'” đúng chỗ trong tranh';
 if(part.type==='cloze'){
  const i=part.text.indexOf('[['+q.no+']]');if(i<0)return 'Chỗ trống '+q.no;
  const t=chu(part.text.slice(0,i).replace(/<br[^>]*>\s*<br/gi,'. <br')),s=chu(part.text.slice(i+String(q.no).length+4));
  const lo=x=>x.replace(/\[\[\d+\]\]/g,'(…)');
  let a=lo(t.split(/(?<=[.!?])\s/).pop()||''),b=lo(s.split(/(?<=[.!?])\s/)[0]||'');
  if(/[.!?]$/.test(t))a='';if(/^[.!?]/.test(s))b=s[0];
  if(a.length>60)a='… '+a.slice(a.indexOf(' ',a.length-60)+1);
  return (a+' ____'+(/^[.,!?;:’']/.test(b)?'':' ')+ngan(b,60)).trim()}
 if(part.type==='dialogue'){const L=part.items,k=L.indexOf(q);for(let j=k-1;j>=0;j--)if(L[j].t)return L[j].s+': '+ngan(chu(L[j].t),110);return ''}
 if(q.keyText&&(q.colour||q.write))return q.write?'Viết chữ vào tranh: '+(q.object||''):'Tô màu: '+(q.object||'');
 if(q.before!=null||q.after!=null){const a=chu(q.before).replace(/\s*→$/,''),b=chu(q.after);return ngan(/_{3,}/.test(a+b)?a+' '+b:/[?]$/.test(a)||/→\s*$/.test(chu(q.before))?a+(b?' ____ '+b:''):a+' ____ '+b,120).trim()}
 return ngan(chu(q.text||''),120)}

/* ---------- vì sao sai (bỏ trống thì ảnh đã ghi “Bỏ trống”): nhìn vào chính câu con viết ---------- */
const lev=(a,b)=>{let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]};
const chuan=s=>String(s).toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
const LOI={mao:'Con thiếu hoặc thừa a, an, the.',s:'Con thiếu hoặc thừa chữ s ở cuối từ.',dang:'Con dùng chưa đúng dạng của từ.',thieu:'Con viết còn thiếu từ.',thua:'Con viết thừa từ.',chinhta:'Con viết gần đúng, cần xem lại chính tả.'};
function loai(lay,dung,tuDo){
 if(!lay)return 'trong';if(!tuDo)return '';
 const a=chuan(lay),bs=[].concat(dung).map(chuan).filter(Boolean),bo=x=>x.replace(/\b(a|an|the) /g,'');
 if(!a||bs.some(b=>/^\d/.test(b))&&/^\d+$/.test(a))return '';
 for(const b of bs)if(a!==b&&bo(a)===bo(b))return 'mao';
 for(const b of bs)if(a+'s'===b||b+'s'===a||a+'es'===b||b+'es'===a)return 's';
 for(const b of bs)if([['ed'],['d'],['ing']].some(([k])=>a+k===b||b+k===a))return 'dang';
 for(const b of bs){const A=a.split(' '),B=b.split(' ');if(A.length<B.length&&A.every(w=>B.includes(w)))return 'thieu';if(B.length<A.length&&B.every(w=>A.includes(w)))return 'thua'}
 if(bs.some(b=>{const m=Math.max(a.length,b.length);return m>3&&lev(a,b)<=(m>6?2:1)}))return 'chinhta';
 return ''}

EX.loiSai=(part,items)=>{
 const Q=cauCua(part,items),ds=Object.fromEntries((part.options||[]).filter(Array.isArray));
 return items.map((it,i)=>{const q=Q[i];if(!q||it.answered()&&it.correct())return null;
  const viet=!!(part.type==='gap'||part.open||q.write),nganHang=!!part.bank||part.code==='RW1';   /* từ chọn trong khung: không phải lỗi chính tả */
  let lay=layCua(it),key=q.colour&&!q.write?q.colour:q.write||q.answer;
  const l=loai(lay,key,viet&&!nganHang);let dung=String([].concat(key)[0]);
  if(ds[dung])dung+=' – '+chu(ds[dung]);else if(q.keyText&&/^[A-H]$/.test(dung))dung+=' – '+chu(q.keyText);
  if(ds[lay])lay+=' – '+chu(ds[lay]);
  if(q.colour&&!q.write&&key.length>=8&&Array.isArray(key))dung='màu nào cũng được';
  if(part.names){lay=lay?'Nối sai chỗ':'';dung=''}   /* chữ cái trên tranh không hiện cho bé, nên không ghi */
  return {code:part.code,part:part.name,no:q.no,hoi:hoi(part,q),lay,dung,loai:l,vi:(LOI[l]?LOI[l]+' ':'')+vi(q)}}).filter(Boolean)};

/* bài làm từng câu cho giáo viên xem lại (assign/bai-lam.js), gọi trước khi hiện đáp án: [[câu hỏi, con trả lời, đúng 1 | sai 0, đáp án]…] */
EX.baiLam=(part,items)=>{
 const Q=cauCua(part,items),ds=Object.fromEntries((part.options||[]).filter(Array.isArray)),c=(s,n)=>ngan(chu(s),n);
 return items.map((it,i)=>{const q=Q[i],ok=it.answered()&&it.correct()?1:0;let lay=layCua(it);if(!q)return ['Câu '+(i+1),c(lay,120),ok];
  const key=q.colour&&!q.write?q.colour:q.write||q.answer;let dung=String([].concat(key)[0]==null?'':[].concat(key)[0]);
  if(ds[dung])dung+=' – '+chu(ds[dung]);else if(q.keyText&&/^[A-H]$/.test(dung))dung+=' – '+chu(q.keyText);if(ds[lay])lay+=' – '+chu(ds[lay]);
  if(q.colour&&!q.write&&key.length>=8&&Array.isArray(key))dung='màu nào cũng được';if(part.names){lay=lay?ok?'Nối đúng':'Nối sai chỗ':'';dung=''}
  return [(q.no!=null?q.no+'. ':'')+(hoi(part,q)||''),c(lay,120),ok,c(dung,120)]})};

/* ---------- mỗi Part: con làm tốt điều gì · luyện thế nào ---------- */
const D={
 noi:['Nghe và nối đúng tên với người trong tranh','Nghe kĩ quần áo, hành động và chỗ đứng của từng người rồi mới nối.'],
 ghi:['Nghe và ghi đúng tên, số, từ cần điền','Trước khi nghe, đoán chỗ trống cần tên, số hay đồ vật; tập nghe đánh vần chữ cái.'],
 ghep:['Nghe và ghép đúng thông tin với từng người','Nghe hết đoạn rồi mới chọn, vì bài thường nhắc cả lựa chọn không đúng.'],
 tranh:['Nghe và chọn đúng tranh','So 3 tranh khác nhau ở đâu trước khi nghe; tranh được nhắc đầu tiên chưa chắc là đáp án.'],
 to:['Nghe và tô màu, viết chữ đúng chỗ','Nghe tên đồ vật và vị trí trước, rồi mới nghe màu hoặc chữ cần viết.'],
 hoithoai:['Nghe hiểu hội thoại và chọn đúng ý','Gạch từ khoá trong câu hỏi; chú ý chỗ người nói đổi ý hoặc nói “not”, “but”.'],
 dungsai:['Nhìn tranh và nhận đúng từ vựng','Nhìn kĩ con vật, đồ vật và số lượng (this hay these) trước khi chọn.'],
 yesno:['Đọc câu và so đúng với tranh','Kiểm tra từng chi tiết trong câu: số lượng, màu, vị trí, hành động.'],
 xepchu:['Xếp chữ cái thành từ đúng chính tả','Đếm số chữ cái và dùng đủ mọi chữ; mỗi ngày chép lại 5 từ mới.'],
 dientu:['Chọn đúng từ điền vào bài đọc','Đọc cả câu, xem chỗ trống cần danh từ, động từ hay tính từ rồi mới chọn.'],
 motu:['Nhìn tranh và trả lời bằng một từ','Xem câu hỏi bắt đầu bằng What, Where, Who hay How many để biết cần từ gì.'],
 dinhnghia:['Đọc mô tả và tìm đúng từ','Gạch từ khoá trong mô tả (người, nơi chốn, đồ vật); chép đủ cả a, an, the.'],
 traloi:['Chọn câu trả lời hợp với hội thoại','Xem câu hỏi thuộc loại nào (Yes/No, What, Where, Why…) rồi chọn câu trả lời khớp.'],
 nguphap:['Dùng đúng từ và ngữ pháp trong bài đọc','Nhìn từ ngay trước và sau chỗ trống; ôn thì của động từ, giới từ, từ nối.'],
 hoanthanh:['Đọc truyện và hoàn thành câu đúng','Tìm câu trong bài có ý giống câu hỏi, rồi chép đúng, đủ từ trong bài.'],
 vietcau:['Nhìn tranh và viết đúng câu','Tả ai, đang làm gì, ở đâu; viết xong đọc lại chính tả.'],
 motchu:['Tự điền đúng một từ vào bài','Nghĩ tới từ nhỏ: giới từ, trợ động từ, a/an/the, đại từ; chỉ viết một từ.'],
 bienbao:['Đọc hiểu biển báo và tin nhắn','Xem bài viết cho ai, để làm gì; loại lựa chọn chỉ có từ giống mà khác ý.'],
 aiday:['Tìm đúng người khớp với thông tin','Gạch từ khoá trong câu hỏi rồi tìm cách nói khác của nó trong từng bài.'],
 baidai:['Đọc hiểu bài dài','Đọc câu hỏi trước, tìm đúng đoạn, rồi so từng lựa chọn với câu trong bài.'],
 cauthieu:['Chọn đúng câu còn thiếu trong bài','Đọc câu trước và câu sau chỗ trống; chú ý it, they, this, but, so.']};
const P={
 starters:{L1:'noi',L2:'ghi',L3:'tranh',L4:'to',RW1:'dungsai',RW2:'yesno',RW3:'xepchu',RW4:'dientu',RW5:'motu'},
 movers:{L1:'noi',L2:'ghi',L3:'ghep',L4:'tranh',L5:'to',RW1:'dinhnghia',RW2:'traloi',RW3:'dientu',RW4:'nguphap',RW5:'hoanthanh',RW6:'vietcau'},
 flyers:{L1:'noi',L2:'ghi',L3:'ghep',L4:'tranh',L5:'to',RW1:'dinhnghia',RW2:'traloi',RW3:'dientu',RW4:'nguphap',RW5:'hoanthanh',RW6:'motchu'},
 ket:{R1:'bienbao',R2:'aiday',R3:'baidai',R4:'nguphap',R5:'motchu',L1:'tranh',L2:'ghi',L3:'hoithoai',L4:'hoithoai',L5:'ghep'},
 pet:{R1:'bienbao',R2:'aiday',R3:'baidai',R4:'cauthieu',R5:'nguphap',R6:'motchu',L1:'tranh',L2:'hoithoai',L3:'ghi',L4:'hoithoai'}};
const cap=(location.pathname.match(/cambridge\/(\w+)/)||[])[1];
EX.gopY=code=>D[(P[cap]||{})[code]]||null;
})();
