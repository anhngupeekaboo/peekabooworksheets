const {chromium}=require('playwright'),fs=require('fs'),path=require('path');const root=path.join(__dirname,'../../');
const L=fs.readdirSync(root).filter(x=>/^ielts-\d+-day/.test(x)&&(!process.argv[2]||new RegExp(process.argv[2]).test(x)));
(async()=>{const B=await chromium.launch();await Promise.all([0,1,2,3].map(async()=>{while(L.length){const d=L.shift(),p=await B.newPage({viewport:{width:900,height:1200}});p.on('pageerror',e=>console.log(d,e.message));
await p.goto(`http://localhost:8123/${d}/print/`);await p.waitForSelector('body[data-ok]');await p.waitForFunction(()=>document.body.dataset.set||!/dataset\.set/.test(String(IN45.ui)));await p.pdf({path:`${root}${d}/${d}.pdf`,preferCSSPageSize:true,printBackground:true});await p.close()}}));await B.close()})();
