/* 🎮 Game trên lớp: tab ở trang Teacher, các game gom chung một chỗ (vòng quay gọi tên, magic box).
   PKGame.mount(ô, danh sách lớp): lớp xếp theo thứ tự truyền vào, tên học sinh lấy từ PKC.res (sự kiện 'pkc:results').
   Bộ tự nhập (câu hỏi, từ vựng, tên) lưu trong localStorage 'boo-goi-ten' của máy, không gửi đi đâu.
   Cả game nằm trong shadow DOM nên CSS và id không đụng trang ngoài. Thêm game mới: thêm một nút trong .tabs và một nhánh trong choi(). */
(function(){'use strict';
const G='../';
const CSS=`:host{all:initial;display:block;position:relative;color-scheme:light;--navy:#32469D;--ink:#22264A;--yel:#FFD204;font:700 16px/1.4 Nunito,system-ui,sans-serif;color:var(--ink)}
:host([hidden]){display:none}
:host(.hop){z-index:2147483000}
:host(.to){position:fixed;inset:0;z-index:2147483000;overflow:auto;background:#16205A}
:host(.to) #g{min-height:100%;border-radius:0}
@media print{:host{display:none!important}}
*{box-sizing:border-box;min-width:0}
button,select{font:inherit;color:inherit;cursor:pointer}
button:focus-visible,select:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #F7921D;outline-offset:2px}
#g{flex:1 0 auto;position:relative;overflow:hidden;display:grid;min-height:600px;border-radius:28px}
.sky{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.top{position:relative;display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:14px 16px 0}
.top img{height:34px;width:auto;background:#fff;border-radius:12px;padding:5px 9px;display:block}
.top select{border:0;border-radius:99px;min-height:44px;padding:0 14px;background:#fff;font-weight:800;max-width:180px}
.tabs{display:flex;gap:6px;border-radius:99px;padding:4px}
.tabs button{border:0;background:none;border-radius:99px;min-height:44px;padding:0 16px;font-weight:800}
.ic{border:0;border-radius:50%;width:44px;height:44px;background:#fff;display:grid;place-items:center;}
.top img{margin-right:auto}
.ic svg{width:22px;height:22px}
.play{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:14px 16px 18px}
.st{position:relative;width:min(88vw,calc(100dvh - 330px),620px);min-width:min(88vw,300px);aspect-ratio:1}
.st[hidden]{display:none}
.st svg{width:100%;height:100%;display:block;overflow:visible}
#rot{transform-origin:250px 250px}
.hub{position:absolute;left:50%;top:50%;width:25%;transform:translate(-50%,-50%);border:0;border-radius:50%;aspect-ratio:1;background:#fff;box-shadow:0 0 0 6px var(--rim);padding:0;overflow:hidden}
.hub img{width:84%;display:block;margin:12% auto 0}
.pin{position:absolute;left:50%;top:-3%;width:11%;transform:translateX(-50%);transform-origin:50% 20%;z-index:2}
.pin svg{height:auto}
#box{cursor:pointer;border:0;background:none;padding:0}
#box .boo{position:absolute;left:25%;width:50%;top:42%;transition:top .55s cubic-bezier(.3,1.7,.5,1)}
#box.open .boo{top:8%}
#box svg{position:absolute;inset:0}
#lid{transform-origin:400px 230px;transition:transform .45s cubic-bezier(.3,1.4,.6,1)}
#box.open #lid{transform:translate(38px,-60px) rotate(38deg)}
#box.shake{animation:sh .16s linear 7}
@keyframes sh{25%{transform:translateX(-9px) rotate(-3deg)}75%{transform:translateX(9px) rotate(3deg)}}
.go{border:0;border-radius:22px;min-height:60px;padding:0 38px;font:800 26px/1 "Baloo 2",Nunito,sans-serif}
.go:active{transform:translateY(4px)}.go:disabled{opacity:.6;cursor:default}
.left{margin:0}
.names{position:relative}
.names h2{font:800 22px/1.2 "Baloo 2",Nunito,sans-serif;margin:0}
.names ul{list-style:none;margin:10px 0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px}
.names label{display:flex;gap:8px;align-items:center;min-height:44px;border-radius:14px;padding:0 10px;background:#FFF6CF;cursor:pointer}
.names li.off label{background:#EEF0F8;color:#5B5F80;text-decoration:line-through}
input[type=checkbox]{width:20px;height:20px;accent-color:var(--navy);flex:none;margin:0}
.opt{display:flex;gap:10px;align-items:center;min-height:44px;cursor:pointer}
.names .re[hidden]{display:none}.names #suabo{margin-top:8px}
.names .re{border:2px solid var(--navy);background:#fff;color:var(--navy);border-radius:99px;min-height:44px;padding:0 18px;font-weight:800}
.names small{display:block;margin-top:8px;color:#5B5F80;font-size:14px}
.shut{display:none}
/* trời đêm: vòng quay chiếm cả màn hình, danh sách là ngăn kéo */
#g{grid-template:auto 1fr/1fr;background:linear-gradient(#16205A,#4A64CF);--rim:#FFD204}
.sky i{position:absolute;border-radius:50%;background:#FFE680}.sky u{position:absolute;border-radius:50%;background:#fff;aspect-ratio:1}
.tabs{background:#ffffff26;color:#fff}.tabs [aria-pressed=true]{background:var(--yel);color:var(--ink)}
.go{background:var(--yel);box-shadow:0 6px 0 #C99B00}
.play{padding-bottom:34px}
.left{background:#fff;border:0;border-radius:99px;min-height:44px;padding:0 18px;font-weight:800;color:var(--navy);box-shadow:0 2px 0 #C9D0F0}
.names{position:absolute;inset:auto 0 0;z-index:5;background:#fff;border-radius:28px 28px 0 0;padding:18px 18px 22px;max-height:84%;overflow:auto;transform:translateY(105%);visibility:hidden;transition:transform .3s,visibility .3s}
.names.on{transform:none;visibility:visible}
.shut{display:block;position:absolute;right:14px;top:12px;border:0;background:#EEF0F8;border-radius:99px;min-height:44px;padding:0 16px;font-weight:800}
@media(max-width:560px){.sky i:nth-of-type(9){top:auto!important;bottom:92px;right:4%!important;width:44px!important;height:44px!important}.top select{order:3;flex:1 1 170px;max-width:none}.nh{order:3}.tabs{order:4;flex:1 1 100%}.tabs button{flex:1}.st{width:min(88vw,calc(100dvh - 380px))}.names ul{grid-template-columns:repeat(2,minmax(0,1fr))}}
.nh{border:0;border-radius:99px;min-height:44px;padding:0 16px;background:#FFF3B0;font-weight:800;white-space:nowrap}
.names ul.dai{grid-template-columns:1fr}.names ul.dai label{padding:8px 10px;align-items:flex-start}
#sua{position:fixed;inset:0;z-index:9;display:grid;place-items:center;padding:16px;background:#1F2D6EB3;overflow:auto}#sua[hidden]{display:none}
#f{width:min(600px,100%);background:#fff;border-radius:28px;padding:20px}#f h2{font:800 28px/1.1 "Baloo 2",Nunito,sans-serif;color:var(--navy);margin:0 0 10px}#f label{display:block;margin:10px 0 4px}
#f input,#f textarea{width:100%;font:inherit;border:2px solid #C9D0F0;border-radius:14px;padding:10px 12px;background:#fff;color:inherit;resize:vertical}#f p{margin:6px 0 12px;color:#5B5F80}#f p.loi{color:#B3203A}
#f div{display:flex;flex-wrap:wrap;gap:8px}#f button{border:0;border-radius:16px;min-height:48px;padding:0 20px;font-weight:800;background:#EEF0F8}#f .nx{background:var(--yel)}#f #xoa{margin-left:auto;color:#B3203A}#f #xoa[hidden]{display:none}
/* kết quả */
#kq{position:fixed;inset:0;z-index:8;display:grid;place-items:center;padding:16px;background:#1F2D6EB3}
#kq[hidden]{display:none}
.card{position:relative;width:min(560px,100%);margin-top:110px;border-radius:34px;padding:74px 20px 22px;text-align:center;background:#fff}
.card img{position:absolute;left:50%;top:-118px;width:200px;transform:translateX(-50%)}
.card p{margin:0;font-size:18px}.card h2{font:800 clamp(52px,13vw,104px)/1.05 "Baloo 2",Nunito,sans-serif;color:var(--navy);margin:2px 0 14px;overflow-wrap:anywhere}
.card h2.dai{font-size:clamp(28px,6.4vw,54px);line-height:1.2}.card:has(.dai){width:min(860px,100%)}
.card div{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.card button{border:0;border-radius:18px;min-height:52px;padding:0 22px;font-weight:800;font-size:18px;background:#EEF0F8}.card .nx{background:var(--yel)}
.cf{position:absolute;inset:0;overflow:hidden;pointer-events:none}.cf i{position:absolute;top:-20px;width:12px;height:18px;border-radius:3px;animation:roi linear both}
@keyframes roi{to{transform:translateY(120vh) rotate(720deg)}}
@media(prefers-reduced-motion:reduce){.cf{display:none}#box.shake{animation:none}*{transition:none!important}}`;
const HTML=`<main id="g">
 <div class="sky" id="sky"></div>
 <header class="top"><img src="${G}assets/home/logo.png" alt="Peekaboo English Center" width="440" height="99">
  <select id="lop" aria-label="Chọn lớp hoặc bộ câu hỏi"></select><button class="nh" id="nhap">Tự nhập</button>
  <div class="tabs"><button id="tw" aria-pressed="true">Vòng quay</button><button id="tb" aria-pressed="false">Magic box</button></div>
  <button class="ic" id="loa" aria-label="Tắt tiếng" aria-pressed="false"></button><button class="ic" id="to" aria-label="Mở toàn màn hình" aria-pressed="false"></button></header>
 <section class="play">
  <div class="st" id="wheel"><div class="pin" id="pin"><svg viewBox="0 0 60 74"><path d="M30 72C10 44 3 36 3 26a27 23 0 0 1 54 0c0 10-7 18-27 46Z" fill="#F7921D" stroke="#fff" stroke-width="5"/><circle cx="30" cy="26" r="8" fill="#fff"/></svg></div>
   <svg viewBox="0 0 500 500" aria-hidden="true"><circle cx="250" cy="250" r="247" fill="var(--rim)"/><g id="rot"></g><g id="den"></g></svg><button class="hub" id="hub" aria-label="Quay"><img src="${G}theme/boo/wow.png" alt=""></button></div>
  <button class="st" id="box" hidden aria-label="Mở hộp quà"><svg viewBox="0 0 500 500" aria-hidden="true"><ellipse cx="250" cy="468" rx="190" ry="20" fill="#0003"/><path d="M92 236H408L396 300H104Z" fill="#7C1B30"/></svg><img class="boo" src="${G}theme/boo/cheer.png" alt=""><svg viewBox="0 0 500 500" aria-hidden="true"><path d="M92 236H408L388 452Q386 466 372 466H128Q114 466 112 452Z" fill="#E4536B"/><path d="M330 236H408L388 452Q386 466 372 466H318Z" fill="#C93B52"/><path d="M218 236H282L278 466H222Z" fill="#FFD204"/><path d="M262 236H282L278 466H260Z" fill="#E8B400"/><g fill="#fff" opacity=".85"><circle cx="152" cy="300" r="12"/><circle cx="176" cy="376" r="12"/><circle cx="146" cy="432" r="10"/><circle cx="330" cy="330" r="12"/><circle cx="352" cy="408" r="12"/></g><g id="lid"><rect x="74" y="176" width="352" height="66" rx="16" fill="#F27287"/><path d="M340 176H410Q426 176 426 192V226Q426 242 410 242H330Z" fill="#D94A62"/><rect x="214" y="176" width="72" height="66" fill="#FFD204"/><path d="M250 176C200 88 118 104 138 150 148 172 210 178 250 176ZM250 176C300 88 382 104 362 150 352 172 290 178 250 176Z" fill="#FFD204" stroke="#E8B400" stroke-width="7"/><circle cx="250" cy="170" r="20" fill="#FFE680" stroke="#E8B400" stroke-width="6"/></g></svg></button>
  <button class="go" id="go">Quay!</button><button class="left" id="con"></button>
 </section>
 <aside class="names" id="ds"><button class="shut" id="dong">Đóng</button><h2 id="dsh">Danh sách lớp</h2><button class="re" id="suabo" hidden>Sửa bộ này</button><ul id="ul"></ul>
  <label class="opt"><input type="checkbox" id="bo" checked>Trúng rồi thì bỏ ra khỏi vòng</label><button class="re" id="re">Cho tất cả vào lại</button><small>Bạn nào vắng thì bỏ dấu tick. Bộ tự nhập được lưu trên máy này.</small></aside>
 <div id="kq" hidden role="dialog" aria-modal="true" aria-labelledby="ten"><div class="cf" id="cf"></div><div class="card"><img src="${G}theme/boo/cheer.png" alt=""><p id="moi"></p><h2 id="ten"></h2><div><button class="nx" id="nx">Gọi bạn tiếp</button><button id="ok">Đóng</button></div></div></div>
 <div id="sua" hidden role="dialog" aria-modal="true" aria-labelledby="suah"><form id="f"><h2 id="suah">Tự nhập</h2>
  <label for="tenbo">Tên bộ</label><input id="tenbo" maxlength="40" placeholder="Ví dụ: Câu hỏi Unit 5" autocomplete="off">
  <label for="nd">Câu hỏi, từ vựng hoặc tên, mỗi dòng một mục</label><textarea id="nd" rows="9" placeholder="What is your favourite food?&#10;Can you swim?&#10;Name three animals."></textarea>
  <p id="dem" role="status"></p><div><button class="nx" id="luu">Lưu và chơi</button><button type="button" id="huy">Hủy</button><button type="button" id="xoa">Xóa bộ này</button></div></form></div>
</main>`;
function mount(box,lop){
/* điện thoại: các tab chiếm hết màn hình đầu, cuộn xuống ngay chỗ game */
box.style.scrollMarginTop='90px';if(box.getBoundingClientRect().top>innerHeight*.5)setTimeout(()=>box.scrollIntoView({behavior:'smooth'}));
if(box.__game)return;box.__game=1;
const host=document.createElement('div'),S=host.attachShadow({mode:'open'});host.lang='vi';S.innerHTML='<style>'+CSS+'</style>'+HTML;box.append(host);
const $=i=>S.getElementById(i);let LOP={};
const MAU={'Câu hỏi mẫu':['What is your favourite food?','Can you swim?','What did you do last weekend?','Name three animals that live in the sea.','What time do you get up?','Describe your best friend.','What would you like to be in the future?','Spell the word "beautiful".']};
let BO=MAU;try{const s=JSON.parse(localStorage.getItem('boo-goi-ten'));if(s&&typeof s==='object')BO=s}catch(e){}
const ghi=()=>{try{localStorage.setItem('boo-goi-ten',JSON.stringify(BO))}catch(e){}};
const C=['#FFD204','#FF8A7A','#7FDCCB','#A9C3FF','#FFB3D1','#CBB8FF','#A5E3B4','#FFC27A'];
let mode='w',goc=0,ban=false,off=new Set(),vang=new Set(),mute=false,ac=null;   /* off: không còn trong vòng; vang: thầy cô tự bỏ tick, chơi lại từ đầu vẫn vắng */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,rieng=()=>$('lop').value.startsWith('b:'),khoa=()=>$('lop').value.slice(2),all=()=>(rieng()?BO:LOP)[khoa()]||[],dai=()=>rieng()&&all().some(x=>x.length>14),on=()=>all().map((x,i)=>i).filter(i=>!off.has(i)),rnd=n=>{const a=new Uint32Array(1),lim=Math.floor(2**32/n)*n;do crypto.getRandomValues(a);while(a[0]>=lim);return a[0]%n};
function am(f,t,d,k='triangle',v=.18){if(mute)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=k;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d)}catch(e){}}
const tada=()=>[523,659,784,1047].forEach((f,i)=>am(f,i*.11,.4));
const pt=(r,a)=>[250+r*Math.sin(a),250-r*Math.cos(a)].map(x=>x.toFixed(1)).join(' ');
const NS='http://www.w3.org/2000/svg',el=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
function wheel(){const N=on(),n=N.length,R=$('rot'),c=C;R.replaceChildren();if(!n){R.append(el('circle',{cx:250,cy:250,r:228,fill:'#EEF0F8'}));return}
 N.forEach((ix,i)=>{const x=dai()?String(ix+1):all()[ix],s=2*Math.PI/n,a=i*s;let k=c[i%c.length];if(n>1&&i===n-1&&i%c.length===0)k=c[Math.min(1+n%2,c.length-1)];
  R.append(n===1?el('circle',{cx:250,cy:250,r:228,fill:k}):el('path',{d:`M250 250L${pt(228,a)}A228 228 0 ${s>Math.PI?1:0} 1 ${pt(228,a+s)}Z`,fill:k,stroke:'#fff','stroke-width':3}));
  const f=Math.min(dai()?52:34,n>1?228*s*.42:34,215/Math.max(x.length,3)),t=el('text',{x:216,y:0,'text-anchor':'end','dominant-baseline':'central','font-size':f,fill:'#22264A','font-family':'"Baloo 2",Nunito,sans-serif','font-weight':800,transform:`translate(250 250) rotate(${(a+s/2)*180/Math.PI-90})`});t.textContent=x;R.append(t)});
 R.style.transform=`rotate(${goc}deg)`}
function ve(){wheel();const n=on().length,dv=rieng()?'mục':'bạn';const co=all().length;$('dsh').textContent=rieng()?khoa():'Danh sách lớp';$('suabo').hidden=!rieng();$('suabo').disabled=ban;$('con').textContent=n?`Danh sách: còn ${n}/${all().length} ${dv}`:!co?CHO():rieng()?'Đã hết các mục':'Đã gọi hết cả lớp';$('ul').className=dai()?'dai':'';$('go').disabled=ban;$('go').textContent=!co?'Tự nhập':!n?'Chơi lại từ đầu':mode==='w'?'Quay!':'Mở hộp!';
 $('ul').replaceChildren(...all().map((x,i)=>{const l=document.createElement('li'),b=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.id='hs'+i;c.checked=!off.has(i);c.disabled=ban;l.className=off.has(i)?'off':'';c.onchange=()=>{if(c.checked){off.delete(i);vang.delete(i)}else{off.add(i);vang.add(i)}ve();$('hs'+i).focus()};b.append(c,dai()?`${i+1}. ${x}`:x);l.append(b);return l}))}
function xong(k){const x=all()[k];ban=false;if($('bo').checked)off.add(k);$('ten').textContent=x;$('ten').className=x.length>14?'dai':'';$('moi').textContent=dai()?'Câu số '+(k+1):rieng()?'Boo chọn':'Boo mời bạn';$('nx').textContent=rieng()?'Chọn tiếp':'Gọi bạn tiếp';$('kq').hidden=false;hop();$('nx').hidden=!on().length;tada();const c=C;$('cf').innerHTML=Array.from({length:46},(_,i)=>`<i style="left:${Math.random()*100}%;background:${c[i%8]};animation-duration:${1.8+Math.random()*1.8}s;animation-delay:${Math.random()*.6}s"></i>`).join('');($('nx').hidden?$('ok'):$('nx')).focus()}
function choi(){const N=on();if(ban)return;if(!N.length){if(!all().length)return moSua();if(vang.size>=all().length)vang.clear();off=new Set(vang);$('box').className='st';ve();return}
 const k=rnd(N.length),x=N[k];ban=daChon=true;$('go').disabled=true;$('ds').classList.remove('on');[...$('ul').querySelectorAll('input')].forEach(i=>i.disabled=true);$('lop').disabled=$('re').disabled=$('nhap').disabled=true;const het=()=>{$('lop').disabled=$('re').disabled=$('nhap').disabled=false;xong(x)};
 if(mode==='b'){const b=$('box');b.className='st shake';for(let i=0;i<8;i++)am(150+i*22,i*.14,.1,'square',.06);setTimeout(()=>{b.className='st open';am(300,0,.12);am(620,.08,.3)},calm?100:1150);setTimeout(het,calm?300:2100);return}
 const s=360/N.length,dich=360-(k+.2+Math.random()*.6)*s,a0=goc%360,quay=(calm?0:360*6)+((dich-a0)%360+360)%360,T0=performance.now(),D=calm?300:5200;let cu=-1;
 (function f(t){const p=Math.min(1,Math.max(0,(t-T0)/D)),e=1-(1-p)**4;goc=a0+quay*e;$('rot').style.transform=`rotate(${goc}deg)`;const o=Math.floor(goc/s);if(o!==cu){cu=o;am(900,0,.04,'square',.05);$('pin').style.transform=`translateX(-50%) rotate(${p<.97?-14:0}deg)`;setTimeout(()=>$('pin').style.transform='translateX(-50%)',60)}p<1?requestAnimationFrame(f):setTimeout(het,350)})(T0)}
function dongKq(tiep){$('kq').hidden=true;hop();$('box').className='st';ve();if(tiep)setTimeout(choi,mode==='b'?450:150);else $('go').focus()}
function che(x){if(ban)return;mode=x;$('wheel').hidden=x!=='w';$('box').hidden=x!=='b';$('box').className='st';$('tw').setAttribute('aria-pressed',x==='w');$('tb').setAttribute('aria-pressed',x==='b');ve()}
const LOA=t=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h4l5 4v-13l-5 4Z" fill="currentColor"/>${t?'<path d="M17 9.5l5 5M22 9.5l-5 5"/>':'<path d="M16.5 9a4.5 4.5 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'}</svg>`;
$('loa').innerHTML=LOA(0);$('loa').onclick=()=>{mute=!mute;$('loa').innerHTML=LOA(mute);$('loa').setAttribute('aria-pressed',mute)};
$('sky').innerHTML=[[6,20,6],[18,34,4],[30,14,5],[72,24,4],[93,38,6],[86,62,4],[10,60,5],[62,12,4]].map(s=>`<i style="left:${s[0]}%;top:${s[1]}%;width:${s[2]}px;height:${s[2]}px"></i>`).join('')+'<i style="right:5%;top:15%;width:74px;height:74px"></i>'+[[-6,24],[12,20],[27,23],[45,21],[61,24],[80,27]].map(c=>`<u style="left:${c[0]}%;width:${c[1]}%;min-width:130px;top:calc(100% - 78px)"></u>`).join('')+'<b style="position:absolute;inset:calc(100% - 34px) 0 0;background:#fff"></b>';
$('go').onclick=$('hub').onclick=$('box').onclick=choi;$('nx').onclick=()=>dongKq(1);$('ok').onclick=()=>dongKq(0);$('tw').onclick=()=>che('w');$('tb').onclick=()=>che('b');
$('lop').onchange=()=>{xoaOff();goc=0;ve()};$('re').onclick=()=>{xoaOff();ve()};$('con').onclick=()=>{if(!ban&&all().length){$('ds').classList.add('on');$('dong').focus()}};$('dong').onclick=()=>{$('ds').classList.remove('on');$('con').focus()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!host.closest('[hidden]')){if(!$('sua').hidden)dongSua();else if(!$('kq').hidden)dongKq(0);else if($('ds').classList.contains('on'))$('ds').classList.remove('on');else if(!document.fullscreenElement)to(0)}});
/* tự nhập: mỗi dòng một mục, lưu thành bộ trên máy này */
function menu(v){const g=(ten,o,p)=>{const e=document.createElement('optgroup');e.label=ten;for(const k in o){const q=document.createElement('option');q.value=p+k;q.textContent=k||'Đang tải lớp…';e.append(q)}return e},c=[];if(!Object.keys(LOP).length&&!(window.PKC&&PKC.res)&&lop.length)c.push(g('Lớp',{'':[]},'l:'));if(Object.keys(LOP).length)c.push(g('Lớp',LOP,'l:'));if(Object.keys(BO).length)c.push(g('Bộ tự nhập',BO,'b:'));$('lop').replaceChildren(...c);if(v)$('lop').value=v}
const dong=()=>$('nd').value.split(/\r?\n/).map(x=>x.replace(/\t+/g,' ').replace(/^\s*\d{1,3}\s*[.)]\s+/,'').trim()).filter(Boolean);
let cu=null;const dem=()=>{const n=dong().length;$('dem').className='';$('dem').textContent=n?`${n} mục. Câu dài thì vòng quay hiện số, trúng số nào Boo mở câu đó.`:'Dán được cả danh sách từ Word, Excel hoặc Zalo.'};
function moSua(sua){if(ban)return;$('ds').classList.remove('on');cu=sua===true?khoa():null;$('suah').textContent=cu?'Sửa bộ':'Tự nhập';$('tenbo').value=cu||'';$('nd').value=cu?BO[cu].join('\n'):'';$('xoa').hidden=!cu;$('sua').hidden=false;hop();dem();$(cu?'nd':'tenbo').focus()}
const dongSua=()=>{$('sua').hidden=true;hop();$('nhap').focus()},loi=s=>{$('dem').className='loi';$('dem').textContent=s};
$('nhap').onclick=()=>moSua();$('suabo').onclick=()=>moSua(true);$('huy').onclick=dongSua;$('nd').oninput=dem;
$('f').onsubmit=e=>{e.preventDefault();const x=dong();if(x.length<2)return loi('Cần ít nhất 2 mục, mỗi dòng một mục.');if(x.length>60)return loi(`Đang có ${x.length} mục, tối đa 60 mục một bộ.`);
 let n=$('tenbo').value.trim(),i=1;if(!n)do n='Bộ '+i++;while(BO[n]);if(n!==cu&&Object.hasOwn(BO,n))return loi('Đã có bộ tên này, cô đặt tên khác nhé.');
 BO=Object.fromEntries([...Object.entries(BO).map(([k,v])=>k===cu?[n,x]:[k,v]),...(cu?[]:[[n,x]])]);ghi();xoaOff();goc=0;menu('b:'+n);dongSua();ve()};
$('xoa').onclick=()=>{if($('xoa').dataset.hoi){delete BO[cu];ghi();xoaOff();goc=0;menu();dongSua();ve()}else{$('xoa').dataset.hoi=1;$('xoa').textContent='Bấm lần nữa để xóa';setTimeout(()=>{delete $('xoa').dataset.hoi;$('xoa').textContent='Xóa bộ này'},3000)}};
const xoaOff=()=>{off.clear();vang.clear()},hop=()=>host.classList.toggle('hop',!$('sua').hidden||!$('kq').hidden),CHO=()=>window.PKC&&PKC.res?'Chưa có tên học sinh':'Đang tải danh sách lớp…';
/* toàn màn hình: phủ kín cửa sổ (iPhone không cho trang tự mở toàn màn hình), máy nào cho thì mở thật */
const TO=x=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="${x?'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'}"/></svg>`;
function to(x){host.classList.toggle('to',!!x);document.documentElement.style.overflow=x?'hidden':'';$('to').innerHTML=TO(x);$('to').setAttribute('aria-pressed',!!x);$('to').setAttribute('aria-label',x?'Thu nhỏ':'Mở toàn màn hình');
 if(x){if(host.requestFullscreen)host.requestFullscreen().catch(()=>{})}else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
$('to').onclick=()=>to(!host.classList.contains('to'));document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&host.classList.contains('to'))to(0)});
/* tên học sinh: PKC.res của trang Teacher (cls.js). Tên gọi ở nhà, không có thì tên cuối; trùng thì thêm tên thật */
function ten(s){const g=s.map(x=>String(x[1]||'').trim()||String(x[0]||'').trim().split(/\s+/).pop()),d=g.map((x,i)=>g.filter(y=>y.toLowerCase()===x.toLowerCase()).length>1&&s[i][1]?x+' '+String(s[i][0]).trim().split(/\s+/).pop():x);return d.map((x,i)=>{const n=d.slice(0,i).filter(y=>y===x).length;return n?x+' '+(n+1):x}).filter(Boolean)}
function nap(){if(ban)return setTimeout(nap,1000);const r=(window.PKC&&PKC.res)||{},cu=$('lop').value,truoc=all().join('|');LOP={};lop.forEach(c=>{const x=r[c.lop];if(x&&x.s&&x.s.length)LOP[c.lop]=ten(x.s)});
 /* chưa ai chọn gì thì đứng ở lớp đầu tiên (lớp học hôm nay) khi tên vừa tải xong */
 menu(daChon?cu:'');if(!$('lop').value)$('lop').selectedIndex=0;if(all().join('|')!==truoc)xoaOff();ve()}
let daChon=false;S.addEventListener('change',e=>{if(e.target===$('lop'))daChon=true});$('f').addEventListener('submit',()=>{daChon=true});
document.addEventListener('pkc:results',nap);$('to').innerHTML=TO(0);nap()
}
window.PKGame={mount:mount};
})();
