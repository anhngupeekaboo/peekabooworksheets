/* 🎮 Game trên lớp: tab ở trang Teacher, các game gom chung một chỗ (vòng quay gọi tên, magic box, chia đội, giữ im lặng).
   PKGame.mount(ô, danh sách lớp): lớp xếp theo thứ tự truyền vào, tên học sinh lấy từ PKC.res (sự kiện 'pkc:results').
   Bộ tự nhập (câu hỏi, từ vựng, tên) lưu trong localStorage 'boo-goi-ten' của máy, không gửi đi đâu.
   Cả game nằm trong shadow DOM nên CSS và id không đụng trang ngoài. Thêm game mới: thêm một nút trong .tabs và một nhánh trong choi(). */
(function(){'use strict';
const G='../',boo=x=>G+'theme/boo/'+x+'.png',LOGO=G+'assets/home/logo.png';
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
/* chia đội */
.play.t{flex-flow:row wrap;align-content:center;gap:12px 14px}
.td{flex:1 0 100%;display:grid;gap:12px;align-content:center}.td[hidden],.chinh[hidden],#cap[hidden],#boo[hidden]{display:none}
#cho{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;transition:height .35s}
#nhac{margin:0;text-align:center;min-height:24px;color:#fff}
.ten{border:0;border-radius:14px;min-height:44px;padding:4px 14px;background:#fff;font:800 26px/1.15 "Baloo 2",Nunito,sans-serif;overflow-wrap:anywhere;position:relative;z-index:3}
.ten.chon{outline:4px solid #F7921D;outline-offset:1px}
.hang{display:flex;justify-content:center;gap:16px;position:relative}.hang+.hang{margin-top:8px}
.doi1{flex:1 1 0;max-width:400px;position:relative;padding-top:74px;display:flex;flex-direction:column}
.doi1>img{position:absolute;left:50%;top:0;height:92px;transform:translateX(-50%)}
.khoi{position:relative;flex:1;padding:10px 12px 14px;min-height:112px}
.khoi h3{margin:0 0 8px;text-align:center;font:800 24px/1.1 "Baloo 2",Nunito,sans-serif}.khoi h3 small{font-size:18px}
.khoi div{display:flex;flex-wrap:wrap;gap:7px;justify-content:center}
.vao{display:none;width:100%;margin-top:8px;border:2px dashed var(--navy);border-radius:14px;min-height:44px;background:#fff;color:var(--navy);font-weight:800}
.dang .vao{display:block}.dang .doi1.cu .vao{display:none}
.chinh{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;align-items:center}
.kieu,.dem{display:flex;background:#fff;border-radius:99px;padding:4px}.kieu button,.dem button{border:0;background:none;border-radius:99px;min-height:44px;padding:0 14px;font-weight:800;white-space:nowrap}
.kieu [aria-pressed=true]{background:var(--navy);color:#fff}.dem button{width:44px;padding:0;background:#EEF0F8;font-size:24px;line-height:1}.dem button:disabled{opacity:.4}.dem output{min-width:44px;display:grid;place-items:center;font:800 26px/1 "Baloo 2",Nunito,sans-serif}
.hai{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.hai select{flex:1 1 130px;border:2px solid #C9D0F0;border-radius:14px;min-height:44px;padding:0 10px;background:#fff}
#luat li{display:flex;align-items:center;gap:8px;background:#EEF0F8;border-radius:14px;padding:4px 4px 4px 12px}#luat li span{flex:1}#luat button{border:0;background:#fff;border-radius:12px;min-height:44px;padding:0 12px;font-weight:800}#luat{grid-template-columns:repeat(auto-fill,minmax(250px,1fr))!important}
/* đoàn tàu Boo: mỗi đội một toa */
#g.t{background:linear-gradient(#8AD4F7,#DDF4FF 53%,#A9DE86 53% 62%,#8FD36B 62%,#6DBE55)}.sky{isolation:isolate}#g.t .sky i:last-of-type{background:#FFD204;z-index:1}#g.t .sky i:not(:last-of-type),#g.t .sky b{display:none}#g.t .sky u{top:auto!important;bottom:36%;background:#A9DE86}#g.t .tabs{background:#32469D40;color:var(--ink)}#g.t #nhac{color:var(--ink)}
.hang{padding-bottom:30px;gap:14px}.hang:after{content:"";position:absolute;left:-40px;right:-40px;bottom:0;height:14px;background:linear-gradient(#5B5F80 0 5px,#0000 5px),repeating-linear-gradient(90deg,#A56B3A 0 14px,#0000 14px 34px)}
.khoi{background:var(--m);border-radius:10px 10px 16px 16px;padding-top:20px}.khoi:before{content:"";position:absolute;inset:-6px -7px auto;height:18px;border-radius:12px 12px 4px 4px;background:var(--navy)}
.khoi:after{content:"";position:absolute;left:-16px;bottom:10px;width:18px;height:8px;background:#5B5F80}
.banh{display:block;position:absolute;bottom:-19px;width:36px;height:36px;border-radius:50%;background:conic-gradient(#22264A 0 25%,#4A5080 0 50%,#22264A 0 75%,#4A5080 0);border:5px solid #22264A;z-index:2}.banh:nth-of-type(1){left:14%}.banh:nth-of-type(2){right:14%}
.dau{display:block;position:relative;flex:0 0 150px;align-self:flex-end;margin-bottom:-19px}.dau svg{display:block;width:100%;overflow:visible}.dau img{position:absolute;left:50.5%;top:24.5%;width:36%}
.chay .banh,.chay .bx{animation:lan .5s linear infinite}.chay{animation:rung .25s linear infinite}@keyframes lan{to{transform:rotate(-360deg)}}@keyframes rung{50%{transform:translateY(-2px)}}.bx{transform-box:fill-box;transform-origin:center}
.khoi2{animation:kh 2.4s ease-out infinite}.khoi2+.khoi2{animation-delay:-1.2s}@keyframes kh{from{transform:none;opacity:.9}to{transform:translate(26px,-34px) scale(1.5);opacity:0}}.khoi2{transform-box:fill-box}
@media(max-width:820px){#g.t .sky i:last-of-type{display:none}.play.t{padding-left:12px;padding-right:12px}.hang{gap:10px}.doi1{padding-top:56px}.doi1>img{height:70px}.khoi{padding-left:8px;padding-right:8px;min-height:96px}.khoi h3{font-size:19px}.khoi h3 small{font-size:15px}.ten{font-size:17px;padding:4px 10px}.dau{flex-basis:58px}.tabs button{padding:0 8px}}
@media(prefers-reduced-motion:reduce){.khoi2,.chay,.chay *{animation:none!important}}
/* giữ im lặng */
.y .play{flex-flow:row wrap;align-content:center;gap:12px 14px}.y #lop,.y #nhap,.y #con{display:none}
.yen{flex:1 0 100%;display:grid;gap:12px;align-content:center;justify-items:center}.yen[hidden],.lau[hidden]{display:none}
#noi{margin:0;font:800 clamp(24px,3.4vw,40px)/1.15 "Baloo 2",Nunito,sans-serif;text-align:center;min-height:1.15em;color:#fff}
#canh{width:100%;max-width:1040px;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px 18px}
.bo{position:relative;aspect-ratio:1.42;overflow:hidden}.bo img{position:absolute;left:50%;height:78%;width:auto;max-width:none;transform:translateX(-50%)}.bo svg{position:absolute;left:0;bottom:0;width:100%}
.tron{position:absolute;z-index:4;pointer-events:none;width:auto}
.do{width:min(620px,100%);text-align:center}.do small{color:#fff;font-size:15px}
.thuoc{position:relative;height:44px}.thuoc:before{content:"";position:absolute;inset:12px 0;border-radius:99px;background:#fff}
#muc{position:absolute;left:3px;top:15px;height:14px;width:calc(100% - 6px);border-radius:99px;background:#2FAE66;clip-path:inset(0 calc(100% - var(--v,0%)) 0 0 round 99px);transition:clip-path .12s linear}#muc.on{background:#E4536B}
#nguong{position:absolute;inset:0;width:100%;height:44px;margin:0;background:none;-webkit-appearance:none;appearance:none;cursor:pointer}
#nguong::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:40px;border-radius:13px;background:#F7921D;border:4px solid #fff;box-shadow:0 2px 6px #0004}#nguong::-moz-range-thumb{width:18px;height:32px;border-radius:13px;background:#F7921D;border:4px solid #fff}
.lau output{min-width:92px;font-size:22px}
.on2 #canh{animation:sh .2s linear 3}
/* Boo trốn tìm sau bụi cây */
#g.y{background:linear-gradient(#FFE9A8,#FFC871 60%,#E8A64B 60%,#D98F35)}#g.y .sky i:last-of-type{background:#FF8A5B;width:110px!important;height:110px!important}#g.y .sky i:not(:last-of-type),#g.y .sky b,#g.y .sky u{display:none}
#g.y .tabs{background:#7A4A1C2e;color:var(--ink)}#g.y #noi,#g.y .do small{color:var(--ink)}
.cay{display:none}#g.y .cay{display:block;opacity:.4;position:absolute;bottom:39%;width:26%;min-width:190px}
.bo .thuc{height:70%;bottom:26%;transform:translate(-50%,120%);transition:transform .6s cubic-bezier(.3,1.6,.5,1)}.bo.im .thuc{transform:translate(-50%,0)}
.bo:not(.im) .bui{animation:lac 3.4s ease-in-out infinite;animation-delay:calc(var(--i)*-.8s);transform-origin:50% 100%}@keyframes lac{0%,80%,100%{transform:none}85%{transform:rotate(-2deg)}92%{transform:rotate(2deg)}}
@media(max-width:560px){#canh{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}.bo{width:calc(33.3% - 6px)}#g.y .sky i:last-of-type{display:none}.tabs button{padding:0 4px;font-size:14.5px;white-space:nowrap}}
@media(prefers-reduced-motion:reduce){.bo *,.on2 #canh{animation:none!important}.cf{display:none}#box.shake{animation:none}*{transition:none!important}}`;
const HTML=`<main id="g">
 <div class="sky" id="sky"></div><div class="caykhoi" aria-hidden="true"><svg class="cay" style="left:-3%" viewBox="0 0 200 130"><path d="M96 130C98 96 92 78 62 56M100 100C104 78 118 66 142 54" fill="none" stroke="#7A4A1C" stroke-width="8" stroke-linecap="round"/><path d="M10 54C10 36 40 38 52 28 74 8 122 8 142 26 158 34 192 36 190 54 160 64 40 64 10 54Z" fill="#7FA83C"/></svg><svg class="cay" style="right:-5%;width:32%" viewBox="0 0 200 130"><path d="M96 130C98 96 92 78 62 56M100 100C104 78 118 66 142 54" fill="none" stroke="#7A4A1C" stroke-width="8" stroke-linecap="round"/><path d="M10 54C10 36 40 38 52 28 74 8 122 8 142 26 158 34 192 36 190 54 160 64 40 64 10 54Z" fill="#7FA83C"/></svg></div>
 <header class="top"><img src="${LOGO}" alt="Peekaboo English Center" width="440" height="99">
  <select id="lop" aria-label="Chọn lớp hoặc bộ câu hỏi"></select><button class="nh" id="nhap">Tự nhập</button>
  <div class="tabs"><button id="tw" aria-pressed="true">Vòng quay</button><button id="tb" aria-pressed="false">Magic box</button><button id="tt" aria-pressed="false">Chia đội</button><button id="ty" aria-pressed="false">Im lặng</button></div>
  <button class="ic" id="loa" aria-label="Tắt tiếng" aria-pressed="false"></button><button class="ic" id="to" aria-label="Mở toàn màn hình" aria-pressed="false"></button></header>
 <section class="play">
  <div class="st" id="wheel"><div class="pin" id="pin"><svg viewBox="0 0 60 74"><path d="M30 72C10 44 3 36 3 26a27 23 0 0 1 54 0c0 10-7 18-27 46Z" fill="#F7921D" stroke="#fff" stroke-width="5"/><circle cx="30" cy="26" r="8" fill="#fff"/></svg></div>
   <svg viewBox="0 0 500 500" aria-hidden="true"><circle cx="250" cy="250" r="247" fill="var(--rim)"/><g id="rot"></g><g id="den"></g></svg><button class="hub" id="hub" aria-label="Quay"><img src="${boo('wow')}" alt=""></button></div>
  <button class="st" id="box" hidden aria-label="Mở hộp quà"><svg viewBox="0 0 500 500" aria-hidden="true"><ellipse cx="250" cy="468" rx="190" ry="20" fill="#0003"/><path d="M92 236H408L396 300H104Z" fill="#7C1B30"/></svg><img class="boo" src="${boo('cheer')}" alt=""><svg viewBox="0 0 500 500" aria-hidden="true"><path d="M92 236H408L388 452Q386 466 372 466H128Q114 466 112 452Z" fill="#E4536B"/><path d="M330 236H408L388 452Q386 466 372 466H318Z" fill="#C93B52"/><path d="M218 236H282L278 466H222Z" fill="#FFD204"/><path d="M262 236H282L278 466H260Z" fill="#E8B400"/><g fill="#fff" opacity=".85"><circle cx="152" cy="300" r="12"/><circle cx="176" cy="376" r="12"/><circle cx="146" cy="432" r="10"/><circle cx="330" cy="330" r="12"/><circle cx="352" cy="408" r="12"/></g><g id="lid"><rect x="74" y="176" width="352" height="66" rx="16" fill="#F27287"/><path d="M340 176H410Q426 176 426 192V226Q426 242 410 242H330Z" fill="#D94A62"/><rect x="214" y="176" width="72" height="66" fill="#FFD204"/><path d="M250 176C200 88 118 104 138 150 148 172 210 178 250 176ZM250 176C300 88 382 104 362 150 352 172 290 178 250 176Z" fill="#FFD204" stroke="#E8B400" stroke-width="7"/><circle cx="250" cy="170" r="20" fill="#FFE680" stroke="#E8B400" stroke-width="6"/></g></svg></button>
  <div class="td" id="td" hidden><div id="cho"></div><div id="doi"></div><p id="nhac" role="status"></p></div>
  <div class="chinh" id="chinh" hidden><div class="kieu"><button id="kd" aria-pressed="true">Số đội</button><button id="kb" aria-pressed="false">Số bạn mỗi đội</button></div><div class="dem"><button id="bot" aria-label="Bớt">−</button><output id="so">3</output><button id="them" aria-label="Thêm">+</button></div></div>
  <div class="yen" id="yen" hidden><p id="noi" role="status"></p><div id="canh"></div>
   <div class="do"><div class="thuoc"><i id="muc"></i><input type="range" id="nguong" min="10" max="95" value="55" aria-label="Lớp được ồn tới đâu"></div><small>Vạch xanh là tiếng ồn trong lớp. Kéo nút cam để chọn lớp được ồn tới đâu.</small></div></div>
  <div class="dem lau" id="lau" hidden><button id="ngan" aria-label="Ngắn hơn">−</button><output id="phut"></output><button id="dai" aria-label="Lâu hơn">+</button></div>
  <button class="go" id="go">Quay!</button><button class="left" id="con"></button>
 </section>
 <aside class="names" id="ds"><button class="shut" id="dong">Đóng</button><h2 id="dsh">Danh sách lớp</h2><button class="re" id="suabo" hidden>Sửa bộ này</button><ul id="ul"></ul>
  <div id="cap" hidden><h2>Ghép hoặc tách 2 bạn</h2><div class="hai"><select id="ca" aria-label="Bạn thứ nhất"></select><select id="cb" aria-label="Bạn thứ hai"></select><button class="re" id="cung">Cùng đội</button><button class="re" id="khac">Khác đội</button></div><ul id="luat"></ul></div>
  <label class="opt" id="boo"><input type="checkbox" id="bo" checked>Trúng rồi thì bỏ ra khỏi vòng</label><button class="re" id="re">Cho tất cả vào lại</button><small>Bạn nào vắng thì bỏ dấu tick. Bộ tự nhập được lưu trên máy này.</small></aside>
 <div id="kq" hidden role="dialog" aria-modal="true" aria-labelledby="ten"><div class="cf" id="cf"></div><div class="card"><img src="${boo('cheer')}" alt=""><p id="moi"></p><h2 id="ten"></h2><div><button class="nx" id="nx">Gọi bạn tiếp</button><button id="ok">Đóng</button></div></div></div>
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
function ve(){if(mode==='y')return veYen();if(mode==='t')veDoi();else wheel();$('cap').hidden=mode!=='t';$('boo').hidden=mode==='t';$('re').textContent=mode==='t'?'Cả lớp đi học đủ':'Cho tất cả vào lại';const n=on().length,dv=rieng()?'mục':'bạn';const co=all().length;$('dsh').textContent=rieng()?khoa():'Danh sách lớp';$('suabo').hidden=!rieng();$('suabo').disabled=ban;$('con').textContent=n?`Danh sách: còn ${n}/${all().length} ${dv}`:!co?CHO():rieng()?'Đã hết các mục':'Đã gọi hết cả lớp';$('ul').className=dai()?'dai':'';if(mode==='t'&&co)$('con').textContent=`Danh sách: ${co-vang.size}/${co} ${dv}`;$('go').disabled=ban;$('go').textContent=mode==='t'&&co?(doi?'Chia lại':'Chia đội!'):!co?'Tự nhập':!n?'Chơi lại từ đầu':mode==='w'?'Quay!':'Mở hộp!';
 $('ul').replaceChildren(...all().map((x,i)=>{const l=document.createElement('li'),b=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.id='hs'+i;c.checked=!roi(i);c.disabled=ban;l.className=roi(i)?'off':'';c.onchange=()=>{if(c.checked){off.delete(i);vang.delete(i)}else{off.add(i);vang.add(i)}doi=null;ve();$('hs'+i).focus()};b.append(c,dai()?`${i+1}. ${x}`:x);l.append(b);return l}))}
function xong(k){const x=all()[k];ban=false;if($('bo').checked)off.add(k);$('ten').textContent=x;$('ten').className=x.length>14?'dai':'';$('moi').textContent=dai()?'Câu số '+(k+1):rieng()?'Boo chọn':'Boo mời bạn';$('nx').textContent=rieng()?'Chọn tiếp':'Gọi bạn tiếp';$('kq').hidden=false;hop();$('nx').hidden=!on().length;phao()}
function phao(){tada();const c=C;$('cf').innerHTML=Array.from({length:46},(_,i)=>`<i style="left:${Math.random()*100}%;background:${c[i%8]};animation-duration:${1.8+Math.random()*1.8}s;animation-delay:${Math.random()*.6}s"></i>`).join('');($('nx').hidden?$('ok'):$('nx')).focus()}
function choi(){if(mode==='y')return chay?dung():batDau();const N=on();if(ban)return;if(mode==='t'&&all().length)return chia();if(!N.length){if(!all().length)return moSua();if(vang.size>=all().length)vang.clear();off=new Set(vang);$('box').className='st';ve();return}
 const k=rnd(N.length),x=N[k];ban=daChon=true;$('go').disabled=true;$('ds').classList.remove('on');[...$('ul').querySelectorAll('input')].forEach(i=>i.disabled=true);$('lop').disabled=$('re').disabled=$('nhap').disabled=true;const het=()=>{$('lop').disabled=$('re').disabled=$('nhap').disabled=false;xong(x)};
 if(mode==='b'){const b=$('box');b.className='st shake';for(let i=0;i<8;i++)am(150+i*22,i*.14,.1,'square',.06);setTimeout(()=>{b.className='st open';am(300,0,.12);am(620,.08,.3)},calm?100:1150);setTimeout(het,calm?300:2100);return}
 const s=360/N.length,dich=360-(k+.2+Math.random()*.6)*s,a0=goc%360,quay=(calm?0:360*6)+((dich-a0)%360+360)%360,T0=performance.now(),D=calm?300:5200;let cu=-1;
 (function f(t){const p=Math.min(1,Math.max(0,(t-T0)/D)),e=1-(1-p)**4;goc=a0+quay*e;$('rot').style.transform=`rotate(${goc}deg)`;const o=Math.floor(goc/s);if(o!==cu){cu=o;am(900,0,.04,'square',.05);$('pin').style.transform=`translateX(-50%) rotate(${p<.97?-14:0}deg)`;setTimeout(()=>$('pin').style.transform='translateX(-50%)',60)}p<1?requestAnimationFrame(f):setTimeout(het,350)})(T0)}
function dongKq(tiep){$('kq').hidden=true;hop();$('box').className='st';ve();if(tiep)setTimeout(choi,mode==='b'?450:150);else $('go').focus()}
function che(x){if(ban)return;dung();mode=x;$('wheel').hidden=x!=='w';$('box').hidden=x!=='b';$('box').className='st';$('tw').setAttribute('aria-pressed',x==='w');$('tb').setAttribute('aria-pressed',x==='b');$('tt').setAttribute('aria-pressed',x==='t');$('td').hidden=$('chinh').hidden=x!=='t';$('g').classList.toggle('t',x==='t');$('ty').setAttribute('aria-pressed',x==='y');$('yen').hidden=$('lau').hidden=x!=='y';$('g').classList.toggle('y',x==='y');$('ds').classList.remove('on');S.querySelector('.play').classList.toggle('t',x==='t');ve()}
const LOA=t=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h4l5 4v-13l-5 4Z" fill="currentColor"/>${t?'<path d="M17 9.5l5 5M22 9.5l-5 5"/>':'<path d="M16.5 9a4.5 4.5 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'}</svg>`;
$('loa').innerHTML=LOA(0);$('loa').onclick=()=>{mute=!mute;$('loa').innerHTML=LOA(mute);$('loa').setAttribute('aria-pressed',mute)};
$('sky').innerHTML=[[6,20,6],[18,34,4],[30,14,5],[72,24,4],[93,38,6],[86,62,4],[10,60,5],[62,12,4]].map(s=>`<i style="left:${s[0]}%;top:${s[1]}%;width:${s[2]}px;height:${s[2]}px"></i>`).join('')+'<i style="right:5%;top:15%;width:74px;height:74px"></i>'+[[-6,24],[12,20],[27,23],[45,21],[61,24],[80,27]].map(c=>`<u style="left:${c[0]}%;width:${c[1]}%;min-width:130px;top:calc(100% - 78px)"></u>`).join('')+'<b style="position:absolute;inset:calc(100% - 34px) 0 0;background:#fff"></b>';
$('go').onclick=$('hub').onclick=$('box').onclick=choi;$('nx').onclick=()=>dongKq(1);$('ok').onclick=()=>dongKq(0);$('tw').onclick=()=>che('w');$('tb').onclick=()=>che('b');$('tt').onclick=()=>che('t');$('ty').onclick=()=>che('y');
$('lop').onchange=()=>{xoaOff();goc=0;ve()};$('re').onclick=()=>{xoaOff();ve()};$('con').onclick=()=>{if(!ban&&all().length){$('ds').classList.add('on');$('dong').focus()}};$('dong').onclick=()=>{$('ds').classList.remove('on');$('con').focus()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!host.closest('[hidden]')){if(!$('sua').hidden)dongSua();else if(!$('kq').hidden)dongKq(0);else if($('ds').classList.contains('on'))$('ds').classList.remove('on');else if(!document.fullscreenElement)to(0)}});
/* chia đội: chia đều (chênh nhau nhiều nhất 1 bạn), theo số đội hoặc số bạn mỗi đội; ghép, tách 2 bạn theo ý thầy cô */
const DOI=[['Pirates','pirate','#A9C3FF'],['Foxes','fox','#FFC27A'],['Ninjas','fighting','#FFB3D1'],['Explorers','movers','#A5E3B4'],['Superstars','cool','#FFD204'],['Artists','colour','#FF9C8E'],['Pilots','flyers','#7FDCCB'],['Travellers','pet','#CBB8FF']];
let doi=null,chon=null,kieu='d',soDoi=3,soBan=4;const LUAT={},roi=i=>(mode==='t'?vang:off).has(i),luat=()=>{const k=$('lop').value+'|'+all().join('|');return LUAT[k]||(LUAT[k]=[])},coMat=()=>all().map((x,i)=>i).filter(i=>!vang.has(i));
const soK=()=>{const n=coMat().length;return Math.max(1,Math.min(8,n,kieu==='d'?soDoi:Math.ceil(n/soBan)))};
const tron=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
function xep(N,k,L){L=L.filter(r=>N.includes(r.a)&&N.includes(r.b));
 for(let lan=0;lan<600;lan++){const cho=tron(Array.from({length:k},(_,i)=>Math.floor(N.length/k)+(i<N.length%k?1:0))),kq=cho.map(()=>[]),g=new Map(tron(N).map(i=>[i,[i]]));
  L.filter(r=>r.k==='c').forEach(r=>{const x=g.get(r.a),y=g.get(r.b);if(x!==y){x.push(...y);y.forEach(i=>g.set(i,x))}});
  if([...new Set(g.values())].sort((x,y)=>y.length-x.length).every(m=>{const v=tron(cho.map((_,i)=>i)).filter(i=>cho[i]-kq[i].length>=m.length&&!L.some(r=>r.k==='t'&&(m.includes(r.a)&&(m.includes(r.b)||kq[i].includes(r.b))||m.includes(r.b)&&kq[i].includes(r.a))));if(!v.length)return false;kq[v[0]].push(...m);return true}))return kq}
 return null}
const the=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const DAU='<svg viewBox="0 0 150 150" aria-hidden="true"><circle class="khoi2" cx="38" cy="26" r="11" fill="#fff"/><circle class="khoi2" cx="38" cy="26" r="9" fill="#fff"/><path d="M28 44H50L46 74H32Z" fill="#32469D"/><rect x="24" y="38" width="30" height="10" rx="5" fill="#22264A"/><rect x="14" y="70" width="72" height="46" rx="20" fill="#E4536B"/><rect x="50" y="70" width="10" height="46" fill="#FFD204"/><rect x="72" y="30" width="62" height="88" rx="8" fill="#E4536B"/><rect x="66" y="20" width="76" height="16" rx="8" fill="#32469D"/><rect x="80" y="42" width="46" height="36" rx="8" fill="#DDF4FF"/><rect x="8" y="112" width="130" height="12" rx="6" fill="#22264A"/><path d="M12 116L0 136H22Z" fill="#FFD204"/><circle cx="16" cy="88" r="8" fill="#FFE680"/>'+[[40,130,18],[82,130,18],[120,130,18]].map(c=>`<g class="bx"><circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="#22264A"/><circle cx="${c[0]}" cy="${c[1]}" r="11" fill="#FFD204"/><path d="M${c[0]-10} ${c[1]}h20M${c[0]} ${c[1]-10}v20" stroke="#22264A" stroke-width="4"/></g>`).join('')+'</svg>';
function nutTen(i){const b=the('button','ten'+(chon===i?' chon':''),all()[i]);b.dataset.i=i;if(!doi)b.disabled=true;b.onclick=e=>{e.stopPropagation();if(ban||!doi)return;chon=chon===i?null:i;veDoi()};return b}
function chuyen(t){if(ban||chon===null||doi[t].includes(chon))return;const cu=viTri();doi=doi.map((d,i)=>i===t?[...d,chon]:d.filter(x=>x!==chon));chon=null;veDoi();bay(cu,0);am(660,0,.15)}
const viTri=()=>new Map([...$('td').querySelectorAll('.ten')].map(b=>[+b.dataset.i,b.getBoundingClientRect()]));
function veDoi(){const k=soK(),n=coMat().length,W=$('td').clientWidth||host.clientWidth||innerWidth,moi=W<720?2:k<=4?k:Math.ceil(k/2),O=$('doi');$('cho').replaceChildren(...(doi?[]:coMat().map(nutTen)));O.replaceChildren();O.className=chon!==null?'dang':'';
 if(n)for(let i=0;i<k;i+=moi){const h=the('div','hang'),d=the('div','dau');d.innerHTML=DAU+'<img src="'+boo('face')+'" alt="">';h.append(d);
  for(let j=i;j<Math.min(k,i+moi);j++){const D=DOI[j],c=the('section','doi1'+(doi&&doi[j].includes(chon)?' cu':'')),m=the('img'),b=the('div','khoi'),t=the('h3',0,D[0]),o=the('div'),v=the('button','vao','Chuyển vào đây');m.src=boo(D[1]);m.alt='';c.style.setProperty('--m',D[2]);if(doi)t.append(the('small',0,' · '+doi[j].length));o.append(...(doi?doi[j].map(nutTen):[]));b.append(t,o,v,the('i','banh'),the('i','banh'));c.append(m,b);c.onclick=()=>chuyen(j);h.append(c)}
  O.append(h)}
 $('nhac').textContent=chon!==null?`Chuyển ${all()[chon]} sang đội nào?`:'';
 $('so').textContent=kieu==='d'?k:soBan;$('bot').disabled=ban||(kieu==='d'?k<=2:soBan<=2);$('them').disabled=ban||(kieu==='d'?k>=Math.min(8,n):soBan>=Math.max(2,Math.ceil(n/2)));$('kd').setAttribute('aria-pressed',kieu==='d');$('kb').setAttribute('aria-pressed',kieu!=='d');$('kd').disabled=$('kb').disabled=ban;
 [['ca',0],['cb',1]].forEach(([id,d])=>{const s=$(id),v=s.value;s.replaceChildren(...all().map((x,i)=>{const o=the('option',0,x);o.value=i;return o}));s.value=v&&v<all().length?v:Math.min(d,all().length-1)});
 $('luat').replaceChildren(...luat().map((r,i)=>{const l=the('li'),b=the('button',0,'Bỏ');l.append(the('span',0,`${all()[r.a]} và ${all()[r.b]}: ${r.k==='c'?'cùng đội':'khác đội'}`),b);b.onclick=()=>{luat().splice(i,1);ve()};return l}))}
/* tên bay từ chỗ cũ vào đội */
function bay(cu,cach){const B=[...$('doi').querySelectorAll('.ten')],q=cach?tron(B):B;q.forEach((b,i)=>{const r=cu.get(+b.dataset.i),s=b.getBoundingClientRect();if(!r||calm)return;const x=r.left-s.left,y=r.top-s.top;if(!x&&!y)return;b.animate([{transform:`translate(${x}px,${y}px)`,zIndex:9},{transform:`translate(${x/2}px,${y/2-46}px) scale(1.25)`,zIndex:9,offset:.5},{transform:'none',zIndex:9}],{duration:480,delay:i*cach,fill:'backwards',easing:'ease-in-out'});if(cach)am(420+i%8*55,(i*cach+430)/1000,.12)});return calm?50:q.length*cach+520}
function chia(){const N=coMat();$('ds').classList.remove('on');if(N.length<2)return void($('nhac').textContent='Cần ít nhất 2 bạn để chia đội.');const k=soK(),r=xep(N,k,luat());if(!r)return void($('nhac').textContent='Chưa chia được với các bạn đang ghép, tách. Bấm "Danh sách" để bỏ bớt.');
 const cu=viTri(),cao=$('cho').offsetHeight,khoa=x=>['lop','re','nhap','bot','them','kd','kb'].forEach(i=>$(i).disabled=x);daChon=true;chon=null;doi=r;ban=true;ve();khoa(true);$('cho').style.height=cao+'px';$('doi').offsetHeight;
 const t=bay(cu,Math.min(130,3000/N.length));setTimeout(()=>{$('cho').style.height='0px';tada();S.querySelectorAll('.hang').forEach(h=>h.classList.add('chay'));[0,.32].forEach(s=>[587,740].forEach(f=>am(f,.55+s,s?.5:.22,'square',.05)));setTimeout(()=>{$('cho').style.height='';S.querySelectorAll('.hang').forEach(h=>h.classList.remove('chay'));ban=false;khoa(false);ve()},calm?100:1500)},t)}
const buoc=d=>{if(kieu==='d')soDoi=Math.max(2,Math.min(8,soK()+d));else soBan=Math.max(2,Math.min(Math.max(2,Math.ceil(coMat().length/2)),soBan+d));doi=chon=null;ve()},doiKieu=k=>{kieu=k;doi=chon=null;ve()};
$('bot').onclick=()=>buoc(-1);$('them').onclick=()=>buoc(1);$('kd').onclick=()=>doiKieu('d');$('kb').onclick=()=>doiKieu('b');
const themLuat=k=>{const a=+$('ca').value,b=+$('cb').value,L=luat(),i=L.findIndex(r=>r.a===a&&r.b===b||r.a===b&&r.b===a);if(a===b)return;if(i>=0)L.splice(i,1);L.push({a,b,k});ve()};$('cung').onclick=()=>themLuat('c');$('khac').onclick=()=>themLuat('t');
let rong=innerWidth;addEventListener('resize',()=>{if(mode==='t'&&!ban&&rong!==innerWidth){rong=innerWidth;veDoi()}});
/* giữ im lặng: đo độ to qua micro ngay trên máy, không ghi âm, không gửi đi đâu. Lớp im đủ lâu thì thêm một bạn Boo; ồn quá ngưỡng nửa giây thì mất một bạn */
const LAU=[1,3,5,10,15],LOI=['Cả lớp im lặng thì Boo mới ló ra nhé!','Suỵt! Boo sắp ló ra','Ồn quá, Boo trốn mất rồi!','Boo ló ra đủ hết rồi'];
const BAN=['movers','fox','pirate','cool','flyers','colour','fighting','pet'],loiY=i=>LOI[i];
let chay=null,lau=1,soB=0;const phutChu=x=>x<1?x*60+' giây':x+' phút';
const BUI='<svg class="bui" viewBox="0 0 200 74" aria-hidden="true"><path d="M8 74C-4 44 22 26 40 34 46 8 80 2 96 20 114 0 150 8 154 32 180 24 204 46 192 74Z" fill="#4E9B47"/><path d="M8 74C4 60 22 48 42 56 60 38 84 44 98 56 116 40 146 44 156 58 176 52 194 60 192 74Z" fill="#6DBE55"/></svg>';
$('canh').innerHTML=BAN.map((x,i)=>`<div class="bo" style="--i:${i}"><img class="thuc" src="${boo(x)}" alt="">${BUI}</div>`).join('');
const moMic=async()=>{const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}}),A=new AudioContext(),n=A.createAnalyser(),b=new Float32Array(n.fftSize=2048);A.createMediaStreamSource(s).connect(n);await A.resume();
 return{do(){n.getFloatTimeDomainData(b);let t=0;for(const x of b)t+=x*x;return Math.max(0,Math.min(100,(10*Math.log10(t/b.length+1e-9)+62)*2))},tat(){s.getTracks().forEach(x=>x.stop());A.close()}}};   /* -62 dB là 0, -12 dB là 100 */
/* một bạn Boo giật mình nhảy ra, chạy khỏi màn hình */
function chayTron(i){if(calm)return;const G0=$('g').getBoundingClientRect(),r=$('canh').children[i].getBoundingClientRect(),m=document.createElement('img'),w=r.height*.8,x=r.left-G0.left+(r.width-w)/2,trai=i%4<2,dx=trai?-x-w*1.3:G0.width-x+w*.3,k=[];m.src=boo('shocked');m.alt='';m.className='tron';m.style.cssText=`left:${x}px;top:${r.top-G0.top-r.height*.05}px;height:${w}px`;$('g').append(m);
 k.push({transform:'translateY(45%) scale(.7)',opacity:0,offset:0},{transform:'translateY(-22%) scale(1.15)',opacity:1,offset:.16},{transform:'none',opacity:1,offset:.28});for(let n=1;n<=8;n++)k.push({transform:`translate(${dx*n/8}px,${n%2?-16:0}%) rotate(${(trai?-1:1)*(n%2?9:3)}deg)`,opacity:1,offset:.28+n*.09});
 m.animate(k,{duration:1700,easing:'linear'}).onfinish=()=>m.remove();[520,430,350,280].forEach((f,n)=>am(f,.3+n*.12,.1,'square',.03))}
function veYen(){$('go').disabled=false;$('go').textContent=chay?'Dừng':'Bắt đầu';$('phut').textContent=phutChu(lau);$('ngan').disabled=!!chay||lau===LAU[0];$('dai').disabled=!!chay||lau===LAU[LAU.length-1];const T=chay?chay.thu:[];[...$('canh').children].forEach((b,i)=>b.classList.toggle('im',T.indexOf(i)>=0&&T.indexOf(i)<soB));if(!chay)$('noi').textContent=loiY(0)}
function dung(){if(!chay)return;clearInterval(chay.h);chay.mic&&chay.mic.tat();chay.khoa&&chay.khoa.release().catch(()=>{});chay=null;soB=0;$('muc').style.setProperty('--v','0%');$('muc').className='';veYen()}
async function batDau(){if(chay)return;const c=chay={thu:tron(BAN.map((_,i)=>i)),im:0,on:0,muc:0,nghi:0,truoc:performance.now()};soB=0;veYen();$('noi').textContent='Bấm "Cho phép" để dùng micro nhé';
 let mic;try{mic=await moMic()}catch(e){if(chay===c){chay=null;veYen();$('noi').textContent=e&&e.name==='NotFoundError'?'Máy này không có micro':'Chưa mở được micro. Cho phép micro trong trình duyệt rồi bấm lại.'}return}
 if(chay!==c)return mic.tat();c.mic=mic;c.truoc=performance.now();$('noi').textContent=loiY(1);try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(k=>{chay===c?c.khoa=k:k.release()},()=>{})}catch(e){}
 c.h=setInterval(()=>{if(!host.getClientRects().length)return dung();const t=performance.now(),d=Math.min(1,(t-c.truoc)/1000);c.truoc=t;const v=mic.do();c.muc=v>c.muc?v:c.muc+(v-c.muc)*.3;const to=c.muc>+$('nguong').value;$('muc').style.setProperty('--v',c.muc+'%');$('muc').className=to?'on':'';
  if(t<c.nghi)return;const buoc=lau*60/BAN.length;   /* c.nghi: bỏ qua lúc loa của game đang kêu */
  if(to){c.on+=d;if(c.on>=.5){c.on=0;c.im=Math.max(0,Math.ceil(c.im/buoc)-1)*buoc;if(soB)chayTron(c.thu[--soB]);c.im=soB*buoc;c.nghi=t+1900;$('noi').textContent=loiY(2);$('yen').classList.remove('on2');void $('yen').offsetWidth;$('yen').classList.add('on2');am(260,0,.25,'sine',.12);veYen()}return}
  c.on=0;c.im+=d;const con=Math.max(0,Math.ceil(lau*60-c.im));$('noi').textContent=`${loiY(1)} · ${Math.floor(con/60)}:${String(con%60).padStart(2,'0')}`;
  const k=Math.min(BAN.length,Math.floor(c.im/buoc+1e-6));if(k>soB){soB=k;c.nghi=t+500;am(660,0,.2,'sine',.06);am(880,.1,.25,'sine',.06);veYen();if(k===BAN.length){const p=lau;clearInterval(c.h);mic.tat();c.mic=null;$('noi').textContent=loiY(3);setTimeout(()=>{if(chay!==c)return;chay=null;veYen();$('noi').textContent=loiY(3);[...$('canh').children].forEach(b=>b.classList.add('im'));$('moi').textContent=`Cả lớp im lặng được ${phutChu(p)}`;$('ten').textContent='Giỏi quá!';$('ten').className='';$('nx').textContent='Chơi lại';$('nx').hidden=false;$('kq').hidden=false;hop();phao()},1200)}}},100)}
$('ngan').onclick=()=>{lau=LAU[Math.max(0,LAU.indexOf(lau)-1)];veYen()};$('dai').onclick=()=>{lau=LAU[Math.min(LAU.length-1,LAU.indexOf(lau)+1)];veYen()};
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
const xoaOff=()=>{off.clear();vang.clear();doi=null},hop=()=>host.classList.toggle('hop',!$('sua').hidden||!$('kq').hidden),CHO=()=>window.PKC&&PKC.res?'Chưa có tên học sinh':'Đang tải danh sách lớp…';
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
