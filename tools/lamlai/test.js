// Thử mọi bài như học sinh: node tools/lamlai/test.js [lọc] (cần máy chủ tĩnh ở cổng 8123)
// Lượt 1 làm sai câu đầu, nộp, làm lại, xem đáp án; rồi làm lại từ đầu và đúng hết. Máy tính và điện thoại.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
const ROOT=path.resolve(__dirname,'../..'),TOK=/\{\{([\s\S]+?)\}\}|\[\[([\s\S]+?)\]\]|\(\(([\s\S]+?)\)\)/g;
const {execFileSync}=require('child_process');
const list=execFileSync('git',['grep','--untracked','-l','theme/live.js','--','*/index.html'],{cwd:ROOT,encoding:'utf8'}).trim().split('\n').filter(f=>!process.argv[2]||f.includes(process.argv[2]));
const plan=blocks=>{const o=[];let b=-1;const go=l=>l.forEach(x=>{
 if(x.split){const cl=[];go(x.split[0]);go(x.split[1]||[]);return}
 if(x.bank)b++;
 const t=x.p!=null?[x.p]:x.rows||(x.tbl&&x.tbl.rows.flat())||[];
 t.forEach(s=>{for(const m of s.matchAll(TOK)){const v=(m[1]||m[2]||m[3]).split('~~')[0].split('|');o.push(m[1]?['g',v[0]]:m[2]?['b',v[0],b]:['m',v.findIndex(z=>z[0]==='*')])}});
 (x.want||[]).forEach(w=>o.push(['c',w[1],x.at[w[0]]]));
 (x.mcq||[]).forEach(q=>o.push(['m',q.slice(1).findIndex(z=>z[0]==='*')]));
 (x.uj||[]).forEach(u=>o.push(['u',u[0].split(' ').map(w=>w.replace(/_/g,'\u00a0'))]));
 (x.order||[]).forEach(s=>o.push(['o',s]))});go(blocks);return o};
(async()=>{const br=await chromium.launch();let bad=0;
 const run=async f=>{const s=fs.readFileSync(path.join(ROOT,f),'utf8');const dm=s.match(/LIVE\.dict\(document\.getElementById\('d'\),([\s\S]*?)\);\n/),DD=dm&&JSON.parse(dm[1]);for(const [,id,js] of s.matchAll(/LIVE\.page\(document\.getElementById\('(m[\w-]*)'\),([\s\S]*?)\);\n(?=<\/script>|LIVE)/g)){const P=plan(JSON.parse(js));
  for(const [w,h] of [[1280,800],[390,664]]){const pg=await br.newPage({viewport:{width:w,height:h}});const err=[];
   pg.on('pageerror',e=>err.push(String(e)));pg.on('response',r=>{if(r.status()>=400&&r.url().includes('localhost'))err.push(r.status()+' '+r.url())});
   await pg.route(u=>!/localhost/.test(u.host),r=>r.abort());
   await pg.goto('http://localhost:8123/'+f,{waitUntil:'load'});
   const res=await pg.evaluate(async ([P,DD,id])=>{const $$=q=>[...document.querySelectorAll('#'+id+' '+q)];const out={};const N=P.length;
    const cv=document.querySelector('#'+id+' canvas');for(let i=0;cv&&i<40&&!(cv.width>400);i++)await new Promise(r=>setTimeout(r,50));
    const fill=wrongFirst=>{const c={g:0,b:0,m:0,u:0};const last={};let first=wrongFirst;
     P.forEach(p=>{const k=p[0];
      if(k==='g'){const i=$$('input.gap')[c.g++];if(!i.disabled)i.value=first?'zzz':p[1]}
      if(k==='b'){const s=$$('.slot')[c.b++];if(s.classList.contains('locked'))return first=false;const bk=$$('.wbank')[p[2]];const t=[...bk.querySelectorAll('.chip:not(.used)')];const ch=first?t.find(x=>x.textContent!==p[1]):t.find(x=>x.textContent===p[1]);if(!ch)throw 'no chip '+p[1];
        if(first){out.sw=p[1]}ch.click();s.click()}
      if(k==='m'){const q=$$('.q').filter(q=>q.querySelector('.opts'))[c.m++];const o=q.querySelectorAll('.opt');if(!o[0].disabled)o[first?(p[1]+1)%o.length:p[1]].click()}
      if(k==='c'){const r=cv.getBoundingClientRect();const put=(q,col)=>{$$('.lpal button').find(b=>b.dataset.c===col).click();cv.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:r.left+q[2][0]/100*r.width,clientY:r.top+q[2][1]/100*r.height}))};
       const cs=P.filter(x=>x[0]==='c'),wr=first;if(cs[0]===p)cs.forEach((q,i)=>put(q,wr&&!i?'red':q[1]))}
      if(k==='u'){const u=$$('.uj')[c.u++];const seq=first?p[1].slice().reverse():p[1];seq.forEach(t=>{const x=[...u.querySelectorAll('.ujpool .chip:not(.used)')].find(b=>b.textContent===t);if(x&&!x.disabled)x.click()})}
      if(k==='o'){const tmp=document.createElement('i');tmp.innerHTML=p[1];const e=$$('.ordc').find(x=>x.querySelector('span').textContent===tmp.textContent);if(!e.disabled&&!e.querySelector('b').textContent)e.click()}
      first=false})};
    const btn=t=>$$('.sbar .btn').find(b=>!b.hidden&&b.textContent.includes(t));const score=()=>$$('.scores .pill b').map(b=>b.textContent).join(' ');
    out.fb0=$$('.fb').filter(f=>f.offsetHeight).length;
    if(P[0][0]!=='b'){fill(true);btn('Nộp').click();out.s1=score();out.leak=$$('.fb').filter(f=>f.offsetHeight).length;
     if(btn('Retry')){btn('Retry').click();fill(false);btn('Nộp').click();out.s2=score()}btn('Final').click();out.fbEnd=$$('.fb').filter(f=>f.offsetHeight).length;btn('từ đầu').click();out.fbReset=$$('.fb').filter(f=>f.offsetHeight).length}
    fill(false);btn('Nộp').click();out.s3=score();btn('Final').click();out.fbAll=$$('.fb').filter(f=>!f.offsetHeight).length;
    const D=document.querySelector('#d');if(D){const A=DD.flatMap(b=>b[2].flatMap(l=>[...l[1].matchAll(/\{(.*?)\}/g)].map(m=>m[1].split('|')[0])));const I=[...D.querySelectorAll('input.gap')],b=[...D.querySelectorAll('.btn')].find(x=>x.textContent.includes('Kiểm tra'));
     out.d0=I[0].offsetHeight>0;I.forEach((x,i)=>x.value=i?A[i]:'zzz');b.click();out.d1=D.querySelector('.scores').textContent;out.dh=I[0].value===A[0][0];I[0].value=A[0];b.click();out.d2=D.querySelector('.scores').textContent.includes(A.length+'/'+A.length)&&out.d1.includes((A.length-1)+'/'+A.length)&&out.d0&&out.dh}
    out.over=document.documentElement.scrollWidth-innerWidth;out.N=N;
    const sp=document.querySelector('.sp');if(sp){const b=document.querySelector('.spbar').getBoundingClientRect();out.sp=[Math.round(sp.getBoundingClientRect().height),Math.round(b.height),b.bottom<=innerHeight+1]}
    out.img=[...document.querySelectorAll('#'+id+' img')].filter(i=>i.loading!=='lazy'&&!i.naturalWidth).length;return out},[P,DD,id]).catch(e=>({err:String(e)}));
   const N=P.length,ok=!res.err&&!err.length&&res.s3===`${N}/${N}`&&(!res.s1||(res.s1===`${N-1}/${N}`&&res.s2===`${N-1}/${N} ${N}/${N}`))&&!res.fb0&&!res.leak&&!res.fbReset&&!res.fbAll&&res.over<=0&&!res.img&&(!DD||res.d2);
   if(!ok)bad++;console.log(ok?'OK ':'SAI',f+(id==='m'?'':' #'+id),w,ok?(res.sp?'sp '+res.sp:''):JSON.stringify(res)+err.slice(0,3).join(' | '));await pg.close()}}};
 const q=list.slice();await Promise.all([0,1,2,3].map(async()=>{while(q.length)await run(q.shift())}));
 console.log(list.length,'bài, lỗi:',bad);await br.close();process.exit(bad?1:0)})();
