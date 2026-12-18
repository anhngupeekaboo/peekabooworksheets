const {chromium}=require('playwright');
// usage: node bank_pdf.js HTML_DIR PDF_DIR
const [H,O]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const n of ['exam','key','vocab','dictation']){
 await p.goto('file://'+require('path').resolve(H)+'/'+n+'.html',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
 await p.emulateMedia({media:'print'});
 const over=await p.evaluate(()=>[...document.querySelectorAll('.pg,.pg .body')].map((x,i)=>x.scrollHeight>x.clientHeight+2?('page '+(i+1)+' overflow '+(x.scrollHeight-x.clientHeight)):null).filter(Boolean));if(over.length)console.log(n,over.join('; '));
 await p.pdf({path:O+'/'+n+'.pdf',format:'A4',printBackground:true,displayHeaderFooter:true,
  margin:{top:'16mm',bottom:'14mm',left:'11mm',right:'11mm'},
  headerTemplate:'<div style="width:100%;font:700 8px Arial;color:#b07a00;text-align:center;letter-spacing:1px">ANHNGUPEEKABOO.COM – 0888545159</div>',
  footerTemplate:'<div style="width:100%;font:600 8px Arial;color:#999;display:flex;justify-content:space-between;padding:0 11mm"><span>Compiled &amp; Designed by Peekaboo English Center</span><span><span class="pageNumber"></span>/<span class="totalPages"></span></span></div>'});
 console.log(n)}
await b.close()})();
