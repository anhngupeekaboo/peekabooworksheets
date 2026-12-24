/* Tự làm từng bài như học sinh: câu đầu sai, nộp, Retry, sửa đúng, Final Review. Máy chủ: python3 -m http.server 8123
   node tools/grf/kiemtra.js [thư-mục-day ...] ; ảnh chụp vào /tmp/kt */
const {chromium}=require('playwright'),fs=require('fs');fs.mkdirSync('/tmp/kt',{recursive:true});
const solve=()=>{ // chạy trong trang: trả về danh sách hàm làm từng câu
 const out=[],blocks=[...document.querySelectorAll('#m .g-b')];let bi=0;const root=(r,b)=>{
  const w=blocks[bi++];if(b.t==='read'){b.parts.forEach(p=>root(r,p));return}
  const qs=()=>[...w.querySelectorAll('.d4>.q')],T=e=>e.textContent;
  if(b.t==='choice')b.items.forEach((x,i)=>{const right=x.a==null?(x.o[0].p||x.o[0]):x.a;out.push(bad=>{const B=[...qs()[i].querySelectorAll('.opt')].find(z=>(z.k===right)!==bad);B.click()})});
  if(b.t==='type')b.items.forEach((x,i)=>out.push(bad=>{const n=qs()[i].querySelector('input');n.value=bad?'zzz':[].concat(x.a)[0]}));
  if(b.t==='letters')b.items.forEach((x,i)=>out.push(bad=>{let s=[...x.w.replace(/ /g,'')];if(bad){s.reverse();if(s.join('')===x.w.replace(/ /g,''))s.push(s.shift())}s.forEach(c=>[...qs()[i].querySelectorAll('.chip:not(.used)')].find(z=>T(z)===c).click())}));
  if(b.t==='order')b.items.forEach((x,i)=>out.push(bad=>{let s=x.s.split(' ');if(bad)s.reverse();s.forEach(c=>[...qs()[i].querySelectorAll('.ujpool .chip:not(.used)')].find(z=>T(z)===c).click())}));
  if(b.t==='bank'||b.t==='match'){let a;if(b.t==='match')a=PK.shuffle(b.pairs,4).map(p=>p[1]);else if(b.text)a=b.text.flatMap(l=>(l.match(/\[[^\]]+\]/g)||[]).map(z=>z.slice(1,-1).split('/')[0]));else a=b.items.map(x=>[].concat(x.a)[0]);
   a.forEach((x,i)=>out.push(bad=>{const S=w.querySelectorAll('.slot')[i];if(S.classList.contains('filled'))S.click();const f=[...w.querySelectorAll('.wbank .chip:not(.used)')],c=bad?f.find(z=>T(z)!==x):f.find(z=>T(z)===x);if(!c&&!bad)throw Error('không có từ '+x);c.click();S.click()}))}
  if(b.t==='cloze'){const a=b.text.flatMap(l=>(l.match(/\[[^\]]+\]/g)||[]).map(z=>z.slice(1,-1).split('|')[0]));a.forEach((x,i)=>out.push(bad=>{w.querySelectorAll('input')[i].value=bad?'zzz':x}))}
  if(b.t==='names'){const c=n=>[...w.querySelectorAll('.chip')].find(z=>T(z)===n),d=w.querySelectorAll('.g-nmd'),free=b.people.findIndex((_,i)=>i!==b.ex[1]&&!Object.values(b.names).includes(i));Object.keys(b.names).filter(n=>b.names[n]!=null).forEach(n=>out.push(bad=>{c(n).click();d[bad?free:b.names[n]].click()}))}
  if(b.t==='cross'){const n=b.words.length,cn=new Map(),cl=[...w.querySelectorAll('.g-cl')];cl.forEach(c=>{c.click();w.querySelectorAll('.on input').forEach(i=>cn.set(i,(cn.get(i)||0)+1))});cl.forEach(c=>{const x=b.words.find(z=>[...c.querySelectorAll('span')].some(e=>e.textContent.startsWith(z[1]+' (')));out.push(bad=>{c.click();[...w.querySelectorAll('.on input')].forEach((i,k)=>i.value=bad&&cn.get(i)===1?'z':x[0][k])})});if(out.length<n)throw Error('ô chữ thiếu từ')}
  if(b.t==='sort'){const o=PK.shuffle(b.items,b.items.length*7+1);const cs=[...w.querySelectorAll('.chip')];o.forEach((x,i)=>out.push(bad=>{cs[i].click();w.querySelectorAll('.g-bin')[bad?(x[1]+1)%b.groups.length:x[1]].click()}))}
  if(b.t==='colour')b.items.forEach(x=>out.push(bad=>{const c=bad?b.cols.find(z=>z!==x.a):x.a;w.querySelector('.g-dot[aria-label="'+c+'"]').click();w.querySelector('[data-k="'+x.k+'"]').dispatchEvent(new MouseEvent('click',{bubbles:true}))}));
 };G.data.forEach(b=>root(0,b));window.__s=out;return out.length};
(async()=>{const days=process.argv.slice(2),b=await chromium.launch();let bad=0;const jobs=[];
 for(const d of days)for(const k of fs.readdirSync(d).filter(x=>/^bai-/.test(x)&&fs.readFileSync(d+'/'+x+'/index.html','utf8').includes('G.page(')))for(const w of [1200,390])jobs.push([d,k,w]);
 const run=async([d,k,w])=>{const p=await b.newPage({viewport:{width:w,height:w>500?900:800}});p.setDefaultTimeout(6000);const er=[];p.on('pageerror',e=>er.push(e.message));p.on('response',r=>{if(r.status()>=400&&r.url().includes(':8123'))er.push('404 '+r.url().split('/').pop())});
  await p.route(u=>u.port!=='8123',r=>r.abort());const id=d.replace('grf-','')+'-'+k+'-'+w;
  try{await p.goto('http://localhost:8123/'+d+'/'+k+'/');await p.waitForFunction(()=>window.G&&G.data);const n=await p.evaluate(solve);
   await p.evaluate(()=>document.querySelectorAll('img[loading]').forEach(i=>i.loading='eager'));await p.waitForTimeout(250);
   await p.screenshot({path:'/tmp/kt/'+id+'.png',fullPage:true});let res='không chấm';
   if(n){const dup=await p.evaluate(()=>{let u=0;for(let i=1;i<__s.length;i++)__s[i](false);try{__s[0](true)}catch(e){u=1}return u});
    const nop=t=>p.evaluate(t=>{const x=[...document.querySelectorAll('.sbar .btn')].find(z=>!z.hidden&&z.textContent.includes(t));if(!x)throw Error('thiếu nút '+t);x.click()},t);
    if(dup)await p.evaluate(()=>__s[0](false));
    await nop('Nộp bài');const s1=await p.evaluate(()=>document.querySelector('.scores').textContent);
    if(!dup&&!s1.includes((n-1)+'/'+n))er.push('lần 1 '+s1);
    if(!dup){await nop('Retry');await p.evaluate(()=>__s[0](false));await nop('Nộp lại')}
    const s2=await p.evaluate(()=>document.querySelector('.scores').textContent);if(!s2.includes(n+'/'+n))er.push('lần 2 '+s2);
    await nop('Final');await p.waitForTimeout(100);if(w>500)await p.screenshot({path:'/tmp/kt/'+id+'-f.png',fullPage:true});res=n+' câu'}
   const ov=await p.evaluate(()=>[...document.querySelectorAll('.card *')].filter(e=>e.getBoundingClientRect().right>innerWidth+1&&e.offsetParent).length);if(ov)er.push('tràn ngang '+ov);
   if(er.length){bad++;console.log('LỖI',id,res,[...new Set(er)].join(' | '))}else console.log('ok ',id,res)}catch(e){bad++;console.log('LỖI',id,String(e).slice(0,200),er)}
  await p.close()};
 await Promise.all([0,1,2,3].map(async()=>{while(jobs.length)await run(jobs.shift())}));await b.close();console.log(bad?bad+' lỗi':'Tất cả đạt')})();
