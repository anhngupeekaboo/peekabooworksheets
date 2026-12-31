/* Listening Part 3: 3 game, 2 worksheets. A = clip âm thanh theo tên */
let au=new Audio(),pb;
const play=(n,b)=>{const same=pb===b&&!au.paused;au.pause();$$('.plb').forEach(x=>x.classList.remove('on'));if(same)return;pb=b;au=new Audio(A[n]);b&&b.classList.add('on');au.onended=()=>b&&b.classList.remove('on');au.play().catch(()=>b&&b.classList.remove('on'))};
const pb_=(n,t='Play')=>`<button class="plb" data-n="${n}">▶ ${t}</button>`;
const wire=()=>$$('.plb').forEach(b=>b.onclick=()=>play(b.dataset.n,b));
function bingo(){
  const sq=mix(DATA.bingo.map((x,i)=>i)),L=mix(sq),got=Array(9).fill(0),wrong=[];let i=0,miss=0,first=true;
  const W=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  show(bar('Idea Bingo','<span class="st" id="sc">0 bingos</span>')+`<div class="box lot"><p style="margin:0">Listen. What is the speaker doing or feeling? Tap one square.</p><div class="row" id="pl"></div><div class="grid9">${sq.map(k=>`<button data-k="${k}">${DATA.bingo[k][0]}</button>`).join('')}</div><div id="o"></div></div>`);
  const lines=()=>W.filter(w=>w.every(j=>got[j])).length;
  const turn=()=>{first=true;$('#pl').innerHTML=pb_('b'+L[i],`Speaker ${i+1} of 9`);wire();$('#o').innerHTML='';$$('.grid9 .no').forEach(x=>x.className='')};
  $$('.grid9 button').forEach((b,j)=>b.onclick=()=>{if(got[j]||$('#nx'))return;const k=L[i],r=+b.dataset.k===k;snd(r);
    if(!r){b.className='no';if(first){first=false;miss++;wrong.push(`<b>${DATA.bingo[k][0]}</b>: “${DATA.bingo[k][1]}”`)}return}
    const was=lines();got[j]=1;b.className='ok';b.disabled=true;const n=lines();$('#sc').textContent=n+(n===1?' bingo':' bingos');
    $('#o').innerHTML=`<div class="msg g"><p>${n>was?'<b>BINGO!</b> ':''}“${DATA.bingo[k][1]}”</p></div><div class="row"><button class="go" id="nx">${i<8?'Next speaker':'See the result'}</button></div>`;
    $('#nx').onclick=()=>{i++;if(i>8){au.pause();end('Idea Bingo',`${9-miss} out of 9 at the first try.`,wrong,bingo)}else{$('#nx').remove();turn();play('b'+L[i],$('.plb'))}}});turn()
}
function match(){
  let r=0,pts=0;const wrong=[];
  const round=()=>{const [t,x]=DATA.match[r],vs=mix([0,1,2,3]),ts=mix([0,1,2,3]);let sel=-1,done=0;
    show(bar('Speaker Match',`<span class="st" id="sc">${pts} points</span>`)+`<div class="box"><h3>Round ${r+1}. ${t}</h3><p>Play a speaker, then tap the sentence with the same idea.</p><div class="four sp4">${vs.map((v,i)=>`<button class="spk" data-v="${v}">▶ Speaker ${i+1}</button>`).join('')}</div><div class="lines">${ts.map(v=>`<button data-v="${v}">${x[v][0]}</button>`).join('')}</div><div id="o"></div></div>`);
    const sb=$$('.spk'),lb=$$('.lines button');
    sb.forEach(b=>b.onclick=()=>{sel=+b.dataset.v;sb.forEach(y=>y.classList.toggle('on4',y===b));play('m'+r+sel)});
    lb.forEach(b=>b.onclick=()=>{if(sel<0){$('#o').innerHTML='<div class="msg b"><p>Play a speaker first.</p></div>';return}const ok=+b.dataset.v===sel;snd(ok);pts+=ok?10:-3;pts=Math.max(0,pts);$('#sc').textContent=pts+' points';
      if(!ok){b.classList.add('no');setTimeout(()=>b.classList.remove('no'),500);const w=`<b>${x[sel][0]}</b> “${x[sel][1]}”`;wrong.includes(w)||wrong.push(w);return}
      const s=sb.find(y=>+y.dataset.v===sel);s.disabled=b.disabled=true;s.className='spk ok';b.className='ok';b.innerHTML=`${s.textContent.slice(2)}: ${b.textContent}`;$('#o').innerHTML=`<div class="msg g"><p>“${x[sel][1]}”</p></div>`;sel=-1;
      if(++done===4){$('#o').innerHTML+=`<div class="row"><button class="go" id="nx">${r+1<DATA.match.length?'Next round':'See the result'}</button></div>`;$('#nx').onclick=()=>{au.pause();r++;r<DATA.match.length?round():end('Speaker Match',`You have ${pts} points.`,wrong,match)}}})};round()
}
function extra(P){
  const L=mix(DATA.extra.map((x,i)=>i)),S=Array(P).fill(0),wrong=[];let i=0;
  const turn=()=>{if(i>=L.length)return end('Extra Letters',win(S,'points'),wrong,()=>extra(P));const k=L[i],[txt,o,why]=DATA.extra[k],t=i%P,ord=mix([0,1,2,3]);let out=0;
    show(bar('Extra Letters',score(P,S,t,'points'))+`<div class="box"><p style="margin:0">Speaker ${i+1} of 4${P>1?' · Team '+'AB'[t]:''}. Three letters are extra. Throw them out and keep the true one.</p><div class="row">${pb_('x'+k,'Play the speaker')}</div><div class="lines">${ord.map((v,j)=>`<button data-v="${v}"><b class="num">${'ABCD'[j]}</b> <span>${o[v]}</span></button>`).join('')}</div><div id="o"></div></div>`);wire();
    const fin=ok=>{$$('.lines button').forEach(y=>{y.disabled=true;if(y.dataset.v==='0')y.className='ok'});$$('.bar .st')[t].textContent=(P>1?'Team '+'AB'[t]+': ':'')+S[t]+' points';if(!ok)wrong.push(`<b>${o[0]}</b> “${txt}”`);
      $('#o').innerHTML=`<div class="msg ${ok?'g':'b'}"><p>${ok?'You kept the right letter!':'You threw out the true one.'}</p><p>“${txt}”</p></div><div class="row"><button class="go" id="nx">${i<3?'Next speaker':'See the result'}</button></div>`;$('#nx').onclick=()=>{au.pause();i++;turn()}};
    $$('.lines button').forEach(b=>b.onclick=()=>{const v=+b.dataset.v;snd(v>0);if(!v)return fin(false);S[t]+=10;b.disabled=true;b.className='gone';b.innerHTML+=`<span class="why">${why[v]}</span>`;if(++out===3)fin(true)})};turn()
}
const opts8=()=>`<div class="opt8">${DATA.opts.map((o,i)=>`<p><b class="num">${'ABCDEFGH'[i]}</b> ${o}</p>`).join('')}</div>`;
function main1(){
  const ch=Array(5).fill('');
  show(bar('Main Idea First')+`<div class="box w1"><h3>Step 1. Listen once and write the main idea</h3><p style="line-height:1.5">Five people are talking about a friend. Write three to six words for each speaker. Do not look at the letters yet.</p>${DATA.spk.map((s,i)=>`<div class="note1"><b>Speaker ${i+1}</b>${pb_('s'+i)}<input id="n${i}" autocomplete="off" aria-label="Main idea, speaker ${i+1}"></div>`).join('')}<button class="go" id="op">Open A to H</button></div>
  <div class="box pr" id="s2" hidden><h3>Step 2. Listen again and choose A to H</h3><p>Use each letter once. There are three extra letters.</p>${opts8()}${DATA.spk.map((s,i)=>`<div class="q"><b>Speaker ${i+1}</b> <span class="why" id="y${i}"></span><div class="let">${[...'ABCDEFGH'].map(l=>`<button>${l}</button>`).join('')}</div><div class="o"></div></div>`).join('')}<div class="row"><button class="go" id="ck" disabled>Check</button></div><div id="o"></div></div>`);wire();
  $('#op').onclick=()=>{$('#s2').hidden=false;DATA.spk.forEach((s,i)=>{const v=$('#n'+i).value.trim();$('#y'+i).textContent=v?'Your idea: '+v:''});$('#s2').scrollIntoView({behavior:'smooth'})};
  const qs=$$('.q'),draw=()=>{qs.forEach((d,i)=>$$('.let button',d).forEach(b=>{b.classList.toggle('on4',ch[i]===b.textContent);b.style.opacity=ch[i]!==b.textContent&&ch.includes(b.textContent)?.35:1}));$('#ck').disabled=ch.includes('')};
  qs.forEach((d,i)=>$$('.let button',d).forEach(b=>b.onclick=()=>{const l=b.textContent,j=ch.indexOf(l);if(j>=0)ch[j]='';if(j!==i)ch[i]=l;draw()}));
  $('#ck').onclick=()=>{let n=0;DATA.spk.forEach((s,i)=>{const r=ch[i]===s[0];n+=r;$$('.let button',qs[i]).forEach(b=>{b.disabled=true;b.style.opacity=1;b.className=b.textContent===s[0]?'ok':b.textContent===ch[i]?'no':''});$('.o',qs[i]).innerHTML=`<div class="msg ${r?'g':'b'}"><p><b>${s[0]}</b> ${s[4]}</p></div>`});snd(n>3);$('#ck').remove();
    $('#o').innerHTML=`<div class="msg g"><p class="big">${n} out of 5</p><p>Now open Script Detective and find the words that prove each answer.</p></div><div class="row"><button class="go" id="gn">Script Detective</button><button class="gh" id="ag">Try again</button></div>`;$('#ag').onclick=main1;$('#gn').onclick=script3}
}
function script3(){
  show(bar('Script Detective')+`<p style="margin:0 0 12px">The answer is given. Read each script. Mark the sentence that proves it, then the trap sentence that makes another letter look right.</p>`+DATA.spk.map((s,i)=>`<div class="box fam"><h3>Speaker ${i+1}</h3><div class="note1">${pb_('s'+i)}</div><p class="ans"><b class="num">${s[0]}</b> ${DATA.opts['ABCDEFGH'.indexOf(s[0])]}</p><p class="ask1">1. Tap the sentence that proves <b>${s[0]}</b>.</p><p class="scr">${s[5].map((x,k)=>`<button data-k="${k}">${x}</button>`).join(' ')}</p><div class="o"></div><p class="pline">Proof for ${s[0]}: underline it. Trap for ${s[3]} (${DATA.opts['ABCDEFGH'.indexOf(s[3])]}): circle it.</p></div>`).join('')+'<div id="o"></div>');wire();
  let pts=0,fin=0;
  $$('.fam').forEach((d,i)=>{const s=DATA.spk[i];let step=0,clean=true;$$('.scr button',d).forEach(b=>b.onclick=()=>{if(step>1)return;const k=+b.dataset.k,ok=step?k===s[2]:s[1].includes(k);snd(ok);if(!ok){clean=false;b.classList.add('no');setTimeout(()=>b.classList.remove('no'),500);return}
    if(clean)pts++;clean=true;
    if(!step){step=1;s[1].forEach(j=>$$('.scr button',d)[j].classList.add('ok'));$('.ask1',d).innerHTML=`2. Now tap the trap: which sentence could make you choose <b>${s[3]}</b> (${DATA.opts['ABCDEFGH'.indexOf(s[3])]})`}
    else{step=2;b.classList.add('trap');$('.ask1',d).textContent='Done.';$('.o',d).innerHTML=`<div class="msg g"><p>${s[4]}</p></div>`;if(++fin===5){$('#o').innerHTML=`<div class="msg g"><p class="big">${pts} out of 10 at the first try</p></div><div class="row"><button class="go" id="ag">Try again</button></div>`;$('#ag').onclick=script3}}})})
}
