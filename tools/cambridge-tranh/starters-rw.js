const {chromium}=require('playwright');const fs=require('fs');const S=require('./svg.js');
// SRC = kho starters đã giải mã, OUT = nơi ghi tranh mới (rồi chạy tools/vault_replace.py)
const SRC=process.env.SRC+'/',OUT=process.env.OUT+'/';fs.mkdirSync(OUT,{recursive:true});
const L=f=>JSON.parse(fs.readFileSync(SRC+f));const parts=f=>L(f).papers.flatMap(p=>p.parts);
// tranh từng câu: 2 ví dụ rồi câu 1–5; '@' = hình tự vẽ
const R1={
c1:'👃|@skirt|🐠|🥔 🥔|@piano|@sofa|✈️ ✈️',c2:'🦒|🏪|@shirt|@doll @doll|🚌|🥚 🥚 🥚|🦶',c3:'@face|🏠|@page|📻|🛏️ 🛏️|🚆 🚆|@street',
o1:'🐔|📏|🚚|🏍️|@piano|👄|🍐',o2:'🍰|📺|@park|@doll|🚚|@gskirt|👜',o3:'🥥|🪞|⌚|🥔|@bath|🧱|@kitchen',o4:'🐚|@flats|@tail|👂|🚁|@street|🍉',
i1:'🥥|🐔 🐔|🦒|🦛|🦎|🐁 🐁|@sausages',i2:'🍎|🖥️ 🖥️|🪁|🚢|🫛|🐝 🐝 🐝|🍔 🍔',
p1:'🍔|🥕|🐈|@doll|🦶 🦶|@fishbowl|🍉 🍉',p2:'🎸|🪑|@sausages|@pskirt|⌚ ⌚ ⌚|🪟 🪟 🪟|@classroom',p3:'🌹|☎️|📏|🐐 🐐|🍎|🏍️|🦎 🦎',
p4:'⚽|🐄|🚗|🐕 🐕|🐸 🐸|@table|@piano @piano',p5:'🧦|✋|🐚|🐅 🐅|👒 👒|🍞|🚪',
q1:'@doll|🐎|@piano|@ysofa|🐐|🍅|✈️',y1:'🦶|🎸 🎸|🚆|@sausages|👕 👕|@bookcase|⌚',z1:'🚆|✏️ ✏️ ✏️|🪞|🎈|@bat|@trousers|🏠',z3:'📕|🍌 🍌|🎒|🧦 🧦|📻|🎈 🎈 🎈|🌳'};
const W={boat:'⛵',kite:'🪁',train:'🚆',robot:'🤖',lorry:'🚚',truck:'🚚',helicopter:'🚁',milk:'🥛',lime:'@lime',onion:'🧅',juice:'🧃',orange:'🍊',pineapple:'🍍',book:'📕',desk:'@desk',ruler:'📏',rubber:'@rubber',eraser:'@rubber',computer:'🖥️',cupboard:'@cupboard',mirror:'🪞',lamp:'@lamp',radio:'📻',window:'🪟',bookcase:'@bookcase',armchair:'@armchair',pea:'@pea',bean:'@bean',carrot:'🥕',tomato:'🍅',potato:'🥔',bus:'🚌',plane:'✈️',motorbike:'🏍️',sock:'🧦',jeans:'👖',dress:'👗',shirt:'@shirt',jacket:'@jacket',trousers:'@gtrousers',car:'🚗',shop:'🏪',zoo:'@zoo+🦒🐘',park:'@park',house:'🏠',school:'🏫',sea:'🌊',board:'@board',chair:'🪑',pencil:'✏️',dog:'🐕',cow:'🐄',snake:'🐍',sheep:'🐑',lizard:'🦎',chicken:'🐔',chips:'🍟',cake:'🍰',meat:'🥩',banana:'🍌',tennis:'🎾',fishing:'🎣',football:'⚽',swimming:'🏊',baseball:'⚾',badminton:'🏸',door:'🚪',bedroom:'@bedroom',bathroom:'@bathroom',bread:'🍞',rice:'🍚',burger:'🍔',
legs:'🦵 🦵',tree:'🌳',trees:'🌳 🌳',eyes:'👀',swim:'🏊',apples:'🍎 🍎',eggs:'🥚 🥚',sun:'☀️',tail:'@tail',tails:'@tail @tail',brown:'🟤',girls:'👧 👧🏽',spiders:'🕷️ 🕷️',green:'🟢',picture:'🖼️',pictures:'🖼️ 🖼️',garden:'@garden',face:'@face',mouth:'👄',ear:'👂',ears:'👂 👂',children:'👦 👧',ball:'⚽',kitchen:'@kitchen',cat:'🐈',cats:'🐈 🐈',elephants:'🐘 🐘',arms:'@arms',glasses:'👓',hair:'💇‍♀️','ice cream':'🍦',toys:'🧸 🪀',mat:'@mat',water:'💧',socks:'🧦',feet:'🦶 🦶',toes:'🦶 🦶',clock:'🕒',bike:'🚲',bikes:'🚲 🚲',bed:'🛏️',classroom:'@classroom',rulers:'📏 📏',desks:'@desk @desk',windows:'🪟 🪟',animals:'🐘 🦁',fruit:'🍎 🍐',chairs:'🪑 🪑',piano:'@piano',radios:'📻 📻',basketball:'🏀',numbers:'🔢',food:'🍲',bananas:'🍌',houses:'🏠 🏠',fish:'🐟',birds:'🐦 🐦',morning:'🌅',flowers:'🌷 🌷',evening:'🌆',table:'@table',sofa:'@ysofa','living room':'@livingroom',books:'📚',computers:'🖥️ 🖥️',carrots:'🥕 🥕',night:'🌃',guitar:'🎸',hippo:'🦛',hats:'👒 👒',sand:'🏖️'};
const A={Lizards:'🦎',Trees:'🌳',"A doll":'@doll',"A monkey":'🐒',"A bath":'@bath',"A shoe":'👞',"A pencil":'✏️',Frogs:'🐸',"The School":'🏫',Monkeys:'🐒',Cats:'🐈',Parks:'@park+👧👦',Televisions:'📺',Tables:'@table',"A dog":'🐕',"A beach":'🏖️'};
const COL={brown:1,green:1};
const pic=(d,w,h)=>{const u=d.split(' ');const k=u.length,sz=Math.min(h*.8,(w*.92)/k*.86);
 return u.map(x=>{if(x[0]=='@'){const [n,o]=x.slice(1).split('+');const v=S[n];if(!v)throw n;const ww=Math.min(w*.94/k,h*.92*1.2);
  return `<span class=q style="width:${ww}px;height:${ww/1.2}px">${v}${o?`<i class=e style="font-size:${ww*.3}px">${o}</i>`:''}</span>`}
  return `<span class=e style="font-size:${sz}px">${x}</span>`}).join('')};
const css=`<style>*{box-sizing:border-box}body{margin:0;background:#fff;color:#222;font-family:Arial}#z{position:relative;background:#fff;overflow:hidden}.a{position:absolute}.p{border:2.5px solid #33439c;border-radius:14px;background:#fffdf4;display:flex;align-items:center;justify-content:center;overflow:hidden}.q{position:relative;display:block}.v{width:100%;height:100%;display:block}.q i{position:absolute;left:0;right:0;bottom:14%;text-align:center;font-style:normal}.e{line-height:1.12;white-space:nowrap;filter:drop-shadow(1.3px 0 #222) drop-shadow(-1.3px 0 #222) drop-shadow(0 1.3px #222) drop-shadow(0 -1.3px #222)}.x{border:2.5px solid #333;font:700 34px/42px Arial;text-align:center}.b{font-weight:700}.m{transform:translateY(-50%)}</style>`;
const size=f=>{const b=fs.readFileSync(SRC+'media/'+f);let i=2;while(i<b.length){const m=b[i+1],l=b.readUInt16BE(i+2);if(m>=0xc0&&m<=0xc3)return[b.readUInt16BE(i+7),b.readUInt16BE(i+5)];i+=2+l}};
const txt=(x,y,t,c='',s='')=>`<div class="a m ${c}" style="left:${x}px;top:${y}px;${s}">${t}</div>`;
const jobs=[];const WD=1000;
for(const p of parts('rw1.json')){const f=(p.images||[])[0];if(!f||f.startsWith('media/pk'))continue;const id=f.slice(6,8);const D=R1[id].split('|');if(D.length!=7||p.items.length!=7)throw id;
 [0,1].forEach(g=>{const fn=`${id}-r1${'ab'[g]}.jpg`,[w,h0]=size(fn),H=Math.round(WD*h0/w);const its=p.items.map((q,i)=>({q,d:D[i],i})).filter(o=>g?o.i>=3:o.i<3);
  const y=o=>o.q.spots?o.q.spots['✓'][2]/100*H:null;
  const Q=its.filter(o=>o.q.spots);if(Q.some(o=>o.q.spots['✓'][0]!=g))throw 'pg '+id;
  let ys,rh,h='';
  if(!g){const yq=y(its[2]);const gap=(yq-40)/2.55;ys=[40+gap*.5,40+gap*1.5,yq];rh=Math.min(gap*.9,2*(H-yq)-6)
   h+=txt(24,20,'Examples','b','font-size:28px')+txt(24,(ys[1]+rh/2+yq-rh/2)/2,'Questions','b','font-size:28px')}
  else{ys=its.map(y);const d=Math.min(...ys.slice(1).map((v,i)=>v-ys[i]));rh=Math.min(d*.9,2*(H-ys[3])-6,2*ys[0]-6)}
  its.forEach((o,i)=>{const sp=(o.q.spots||its.concat().reverse().find(k=>k.q.spots).q.spots);const bx=sp['✓'][1]*10;
   h+=`<div class="a p m" style="left:70px;top:${ys[i]}px;width:310px;height:${rh}px">${pic(o.d,310,rh)}</div>`+txt(405,ys[i],o.q.text,'','font-size:29px;white-space:nowrap');
   if(o.i>1)h+=txt(26,ys[i],o.i-1,'b','font-size:29px');else h+=txt(bx+4,ys[i],o.q.answer,'x','width:52px;height:46px')});
  jobs.push([fn,WD,H,h,its.map((o,i)=>[70,ys[i]-rh/2,ys[i]+rh/2])])})}
const scr=w=>{const a=[...w];let s=7,t=0;do{for(const c of w)s=(s*31+c.charCodeAt(0)+t)%9973;for(let i=a.length-1;i>0;i--){s=(s*137+11)%9973;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}t++}while(a.join('')==w||a[0]==w[0]&&w.length>3&&t<20);return a};
// lời giải ghi sẵn thứ tự chữ (i-h-c-a-r → chair) thì vẽ đúng thứ tự đó
const mix=(q,a)=>{const m=(q.ex||'').replace(/<[^>]+>/g,'').match(/^\s*((?:[a-z]-)+[a-z])\s*→/);if(!m)return scr(a);const l=m[1].split('-');if([...l].sort().join()!=[...a].sort().join())console.log('LECH CHU',a,m[1]);return l};
for(const p of parts('rw3.json')){const f=(p.images||[])[0];if(!f||f.startsWith('media/pk'))continue;const fn=f.slice(6),[w,h0]=size(fn),H=Math.round(WD*h0/w);const ys=p.items.map(q=>q.spot?q.spot[2]/100*H:null);const ey=(ys[1]-0)*.37;ys[0]=ey;const d=Math.min(...[2,3,4,5].map(i=>ys[i]-ys[i-1]));const rh=Math.min(d*.88,2*(H-ys[5])-6,2*(ey-34));
 let h=txt(24,18,'Example','b','font-size:27px')+txt(24,(ey+ys[1])/2,'Questions','b','font-size:27px');
 p.items.forEach((q,i)=>{const a=q.answer[0],cx=(q.spot||p.items[1].spot)[1]*10;if(!W[a])throw a;
  h+=`<div class="a p m" style="left:60px;top:${ys[i]}px;width:200px;height:${rh}px">${pic(fn=='z1-r3.jpg'&&a=='chicken'?'🍗':W[a],200,rh)}</div>`+(i?txt(22,ys[i],i,'b','font-size:27px'):'');
  h+=txt(cx,ys[i],i?a.replace(/./g,'_'):`<u>${a}</u>`,'',`transform:translate(-50%,-50%);font:600 27px Arial;letter-spacing:9px`);
  h+=`<div class="a m" style="left:745px;top:${ys[i]}px;width:235px;height:${rh}px;border:2.5px solid #333;border-radius:12px;background:#fffbe8;display:flex;flex-wrap:wrap;align-content:center;justify-content:center;gap:2px ${a.length>6?11:15}px;padding:0 8px;font:600 ${a.length>6?22:27}px Arial">${mix(q,a).map(c=>`<span>${c}</span>`).join('')}</div>`});
 jobs.push([fn,WD,H,h])}
for(const p of parts('rw4.json')){const [a,b]=p.images||[];if(!a||a.startsWith('media/pk'))continue;const T=A[p.heading];if(!T)throw p.heading;
 {const fn=a.slice(6),[w,h0]=size(fn),H=Math.min(700,Math.max(480,Math.round(WD*h0/w)));jobs.push([fn,WD,H,`<div class="a" style="inset:0;background:linear-gradient(#e6f4ff 66%,#dff3d2 66%);border:3px solid #33439c;border-radius:18px;display:flex;align-items:center;justify-content:center">${pic(T,WD,H*.95)}</div>`])}
 const ws=[p.items[0].answer].concat(p.bank).map(x=>[].concat(x)[0].toLowerCase());if(ws.length!=8)throw 'bank '+b;
 const H=520;jobs.push([b.slice(6),WD,H,txt(24,24,'Example','b','font-size:27px')+ws.map((x,i)=>{if(!W[x])throw x;const X=20+i%4*245,Y=48+(i>3)*236;return `<div class="a p" style="left:${X}px;top:${Y}px;width:225px;height:184px">${pic(W[x],225,184)}</div><div class="a b" style="left:${X}px;top:${Y+190}px;width:225px;text-align:center;font-size:26px">${x}</div>`}).join('')])}
(async()=>{const br=await chromium.launch();const only=process.env.ONLY;let J=jobs.filter(j=>!only||j[0].match(only));console.log(jobs.length);
await Promise.all([0,1,2,3].map(async k=>{const pg=await br.newPage({viewport:{width:WD,height:1700}});for(let i=k;i<J.length;i+=4){const [f,w,H,h]=J[i];await pg.setContent(css+`<div id=z style="width:${w}px;height:${H}px">${h}</div>`);await (await pg.$('#z')).screenshot({path:OUT+f,type:'jpeg',quality:85})}}));await br.close()})();
