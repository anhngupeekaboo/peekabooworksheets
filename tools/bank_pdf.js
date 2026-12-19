const {chromium}=require('playwright');
// usage: node bank_pdf.js HTML_DIR PDF_DIR
const [H,O]=process.argv.slice(2);
const OPT={format:'A4',printBackground:true,displayHeaderFooter:true,
  margin:{top:'16mm',bottom:'14mm',left:'11mm',right:'11mm'},
  headerTemplate:'<div style="width:100%;font:700 8px Arial;color:#b07a00;text-align:center;letter-spacing:1px">ANHNGUPEEKABOO.COM – 0888545159</div>',
  footerTemplate:'<div style="width:100%;font:600 8px Arial;color:#999;display:flex;justify-content:space-between;padding:0 11mm"><span>Compiled &amp; Designed by Peekaboo English Center</span><span><span class="pageNumber"></span>/<span class="totalPages"></span></span></div>'};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:711,height:1000}});  // A4 width minus margins, so overflow checks match the PDF
for(const n of (process.env.ONLY||'exam,key,vocab,dictation').split(',')){
 await p.goto('file://'+require('path').resolve(H)+'/'+n+'.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
 await p.emulateMedia({media:'print'});
 const over=await p.evaluate(()=>[...document.querySelectorAll('.pg,.pg .body')].map((x,i)=>x.scrollHeight>x.clientHeight+2?('page '+(i+1)+' overflow '+(x.scrollHeight-x.clientHeight)):null).filter(Boolean));const cut=await p.evaluate(()=>[...document.querySelectorAll('.pg')].map((pg,i)=>{const B=pg.getBoundingClientRect().bottom;const m=Math.max(...[...pg.querySelectorAll('*')].map(x=>x.getBoundingClientRect().bottom));return m>B+2?('page '+(i+1)+' cut '+Math.round(m-B)+'px'):null}).filter(Boolean));over.push(...cut);
 if(over.length)console.log(n,'OVERFLOW',over.join('; '));
 // fit dictation into 4 pages and vocab into 2 by shrinking text a little if needed
 const LIM={dictation:4,vocab:2}[n];
 for(let k=0;k<7;k++){
  const buf=await p.pdf(OPT);const pages=(buf.toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length;
  if(!LIM||pages<=LIM)break;
  const f=1-0.04*(k+1);
  await p.evaluate(f=>{let st=document.getElementById('fit');if(!st){st=document.createElement('style');st.id='fit';document.head.appendChild(st)}
   st.textContent=`.dct .psg{font-size:${(9.8*f).toFixed(2)}pt;line-height:${(1.95*f).toFixed(2)}}.dct .ans{font-size:${(9.6*f).toFixed(2)}pt}.voc table,.voc th{font-size:${(9.6*f).toFixed(2)}pt}.voc td{padding:${(2.5*f).toFixed(2)}px 5px}`},f);
  console.log(n,'pages',pages,'-> shrink',f.toFixed(2));
 }
 await p.pdf({path:O+'/'+n+'.pdf',...OPT});
 console.log(n)}
await b.close()})();
