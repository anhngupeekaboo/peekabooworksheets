/* 🎮 Game trên lớp: tab ở trang Teacher, các game gom chung một chỗ (vòng quay gọi tên, magic box, chia đội, giữ im lặng, kho báu, chuyền khoai nóng, thẻ từ nào biến mất).
   PKGame.mount(ô, danh sách lớp): lớp xếp theo thứ tự truyền vào, tên học sinh lấy từ PKC.res (sự kiện 'pkc:results').
   Bộ tự nhập (câu hỏi, từ vựng, tên) lưu trong localStorage 'boo-goi-ten' của máy, không gửi đi đâu.
   Cả game nằm trong shadow DOM nên CSS và id không đụng trang ngoài. Thêm game mới: thêm một ô trong #chonG và một nhánh trong choi(). */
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

.go{background:var(--yel);box-shadow:0 6px 0 #C99B00}
.play{padding-bottom:34px}
.left{background:#fff;border:0;border-radius:99px;min-height:44px;padding:0 18px;font-weight:800;color:var(--navy);box-shadow:0 2px 0 #C9D0F0}
.names{position:absolute;inset:auto 0 0;z-index:5;background:#fff;border-radius:28px 28px 0 0;padding:18px 18px 22px;max-height:84%;overflow:auto;transform:translateY(105%);visibility:hidden;transition:transform .3s,visibility .3s}
.names.on{transform:none;visibility:visible}
.shut{display:block;position:absolute;right:14px;top:12px;border:0;background:#EEF0F8;border-radius:99px;min-height:44px;padding:0 16px;font-weight:800}
@media(max-width:560px){.sky i:nth-of-type(9){top:auto!important;bottom:92px;right:4%!important;width:44px!important;height:44px!important}.top select{order:3;flex:1 1 170px;max-width:none}.nh{order:3}.st{width:min(88vw,calc(100dvh - 380px))}.names ul{grid-template-columns:repeat(2,minmax(0,1fr))}}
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
#g.t{background:linear-gradient(#8AD4F7,#DDF4FF 53%,#A9DE86 53% 62%,#8FD36B 62%,#6DBE55)}.sky{isolation:isolate}#g.t .sky i:last-of-type{background:#FFD204;z-index:1}#g.t .sky i:not(:last-of-type),#g.t .sky b{display:none}#g.t .sky u{top:auto!important;bottom:36%;background:#A9DE86}#g.t #nhac{color:var(--ink)}
.hang{padding-bottom:30px;gap:14px}.hang:after{content:"";position:absolute;left:-40px;right:-40px;bottom:0;height:14px;background:linear-gradient(#5B5F80 0 5px,#0000 5px),repeating-linear-gradient(90deg,#A56B3A 0 14px,#0000 14px 34px)}
.khoi{background:var(--m);border-radius:10px 10px 16px 16px;padding-top:20px}.khoi:before{content:"";position:absolute;inset:-6px -7px auto;height:18px;border-radius:12px 12px 4px 4px;background:var(--navy)}
.khoi:after{content:"";position:absolute;left:-16px;bottom:10px;width:18px;height:8px;background:#5B5F80}
.banh{display:block;position:absolute;bottom:-19px;width:36px;height:36px;border-radius:50%;background:conic-gradient(#22264A 0 25%,#4A5080 0 50%,#22264A 0 75%,#4A5080 0);border:5px solid #22264A;z-index:2}.banh:nth-of-type(1){left:14%}.banh:nth-of-type(2){right:14%}
.dau{display:block;position:relative;flex:0 0 150px;align-self:flex-end;margin-bottom:-19px}.dau svg{display:block;width:100%;overflow:visible}.dau img{position:absolute;left:50.5%;top:24.5%;width:36%}
.chay .banh,.chay .bx{animation:lan .5s linear infinite}.chay{animation:rung .25s linear infinite}@keyframes lan{to{transform:rotate(-360deg)}}@keyframes rung{50%{transform:translateY(-2px)}}.bx{transform-box:fill-box;transform-origin:center}
.khoi2{animation:kh 2.4s ease-out infinite}.khoi2+.khoi2{animation-delay:-1.2s}@keyframes kh{from{transform:none;opacity:.9}to{transform:translate(26px,-34px) scale(1.5);opacity:0}}.khoi2{transform-box:fill-box}
/* bảng chọn game */
.mo{border:0;border-radius:99px;min-height:44px;padding:0 18px;background:var(--yel);color:var(--ink);font:800 20px/1 "Baloo 2",Nunito,sans-serif;white-space:nowrap}.mo:after{content:"";display:inline-block;width:9px;height:9px;border:solid;border-width:0 3px 3px 0;transform:rotate(45deg);margin:0 2px 4px 10px}
#chonG{position:fixed;inset:0;z-index:9;display:grid;place-items:center;padding:16px;background:#1F2D6EB3;overflow:auto}#chonG[hidden]{display:none}
.luoi{width:min(720px,100%);display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;background:#fff;border-radius:30px;padding:18px}
.luoi button{border:4px solid #EEF0F8;border-radius:22px;background:#EEF0F8;padding:12px 6px 10px;font:800 clamp(17px,2.4vw,24px)/1.1 "Baloo 2",Nunito,sans-serif;color:var(--ink)}.luoi img{display:block;height:clamp(64px,11vw,110px);max-width:100%;object-fit:contain;margin:0 auto 6px}.luoi [aria-pressed=true]{background:#FFF3B0;border-color:var(--yel)}
/* chuyền khoai nóng */
.p .play{flex-flow:row wrap;align-content:center;gap:10px 14px}.pot[hidden],.chonh[hidden]{display:none}
.pot{flex:1 0 100%;display:grid;justify-items:center}#vong{position:relative;width:min(1040px,100%)}
#cac span{position:absolute;transform:translate(-50%,-50%);background:#fff;border-radius:16px;padding:7px 14px 4px;font:800 24px/1.15 "Baloo 2",Nunito,sans-serif;white-space:nowrap;transition:background .12s,scale .12s}#cac .cham{background:var(--yel);scale:1.16;z-index:2}
#khoai{position:absolute;left:0;top:0;width:84px;height:84px;margin:-98px 0 0 -42px;z-index:4;pointer-events:none}#khoai svg{width:100%;height:100%;overflow:visible}.nong #khoai svg{animation:run .12s linear infinite}@keyframes run{50%{transform:translateX(3px) rotate(4deg)}}
#khoai .do2{opacity:var(--n,0)}#khoai .khoi3{animation:kh3 1.1s ease-out infinite}#khoai .khoi3+.khoi3{animation-delay:-.5s}@keyframes kh3{from{transform:none;opacity:.9}to{transform:translateY(-22px);opacity:0}}
#giua{position:absolute;left:50%;top:50%;width:min(270px,44%);aspect-ratio:1;transform:translate(-50%,-50%)}#dj{position:absolute;left:50%;top:0;height:66%;max-width:none;transform:translateX(-50%)}.nong #dj{animation:nhun .36s ease-in-out infinite alternate}@keyframes nhun{to{transform:translate(-50%,-7%) rotate(3deg)}}
.lua{position:absolute;inset:auto 0 0}.lua svg{display:block;width:100%;overflow:visible}
.chonh{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}.chonh label{display:flex;align-items:center;gap:8px;background:#fff;border-radius:99px;padding:0 6px 0 16px;min-height:52px;font-weight:800}.chonh label{padding:0 6px 0 14px;gap:6px}.chonh select{border:0;background:#EEF0F8;border-radius:99px;min-height:40px;padding:0 10px;max-width:170px;font-weight:800}
.tenk{font:800 clamp(44px,9vw,84px)/1.05 "Baloo 2",Nunito,sans-serif;color:var(--navy);overflow-wrap:anywhere}.tenk+h2{color:var(--ink)!important}
/* đêm lửa trại */
.p1 .bep{display:none}.p1.p .sky b{background:#24573F!important}.p1.p .sky u{background:#24573F}#g.p1.p{background:linear-gradient(#121A4D,#31408F 60%,#1F4A3B 60%,#2E6B4C)}.p1.p .sky u{top:auto!important;bottom:36%;background:#1B3F38;aspect-ratio:auto;height:22%;border-radius:0;clip-path:polygon(0 100%,8% 45%,12% 62%,22% 10%,32% 62%,38% 38%,48% 72%,58% 4%,68% 58%,76% 30%,88% 66%,94% 48%,100% 100%)}.p1.p .sky b{display:none}
/* bếp của Boo */
.p2 .trai{display:none}#g.p2.p{background:linear-gradient(#0000 62%,#F6E3C2 62% 63.5%,#0000 63.5%),conic-gradient(#FF9C8E 25%,#FFE3DF 0 50%,#FF9C8E 0 75%,#FFE3DF 0) 0 100%/90px 90px,#BFE9E2}.p2.p .sky{display:none}.p2.p .nen{background:repeating-linear-gradient(90deg,#fff9 0 3px,#0000 3px 80px),repeating-linear-gradient(#fff9 0 3px,#0000 3px 60px),#BFE9E2;inset:0 0 38%}
.p2.p .khan{display:block}.khan{display:none;position:absolute;inset:5% 1.5% 6.5%;border-radius:120px;background:#fff;box-shadow:0 0 0 12px #7FDCCB,0 14px 0 12px #4FB3A2}.p2 #cac span{background:#FFF3B0}.p2 #cac .cham{background:#FF8A7A}
@media(max-width:820px){#g.t .sky i:last-of-type{display:none}.play.t{padding-left:12px;padding-right:12px}.hang{gap:10px}.doi1{padding-top:56px}.doi1>img{height:70px}.khoi{padding-left:8px;padding-right:8px;min-height:96px}.khoi h3{font-size:19px}.khoi h3 small{font-size:15px}.ten{font-size:17px;padding:4px 10px}.dau{flex-basis:58px}}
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
#g.y #noi,#g.y .do small{color:var(--ink)}
.cay{display:none}#g.y .cay{display:block;opacity:.4;position:absolute;bottom:39%;width:26%;min-width:190px}
.bo .thuc{height:70%;bottom:26%;transform:translate(-50%,120%);transition:transform .6s cubic-bezier(.3,1.6,.5,1)}.bo.im .thuc{transform:translate(-50%,0)}
.bo:not(.im) .bui{animation:lac 3.4s ease-in-out infinite;animation-delay:calc(var(--i)*-.8s);transform-origin:50% 100%}@keyframes lac{0%,80%,100%{transform:none}85%{transform:rotate(-2deg)}92%{transform:rotate(2deg)}}
@media(max-width:560px){#canh{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}.bo{width:calc(33.3% - 6px)}#g.y .sky i:last-of-type{display:none}}

.caykhoi,.nen{position:absolute;inset:0;overflow:hidden;pointer-events:none}
/* kho báu: đội trả lời đúng thì mở một ô lấy điểm */
.k .play{flex-flow:row wrap;align-content:center;gap:10px 14px}.k #con{display:none}.lau[hidden],.kieu[hidden],#hoi[hidden],#hoi [hidden],.left[hidden],.kho[hidden]{display:none}
.kho{flex:1 0 100%;display:grid;gap:12px;justify-items:center;align-content:center}
#luot{margin:0;font:800 clamp(22px,3vw,34px)/1.15 "Baloo 2",Nunito,sans-serif;text-align:center;color:var(--ink);background:#fff;border-radius:99px;padding:6px 22px 3px}
#ruong{width:100%;max-width:1080px;display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.o{position:relative;width:calc((100% - 8px*(var(--c) - 1))/var(--c));max-width:150px;border:0;background:none;padding:0;aspect-ratio:1.12;transition:transform .15s}.o svg{position:absolute;inset:0;width:100%;height:100%}.o b{position:absolute;left:50%;top:var(--by);transform:translate(-50%,-50%);font:800 clamp(20px,2.4vw,32px)/1 "Baloo 2",Nunito,sans-serif;color:var(--ink)}
.o:hover:not(:disabled){transform:translateY(-4px) scale(1.04)}.o:disabled{cursor:default}.o .mo{display:none}.o.roi .dg{display:none}.o.roi .mo{display:block}.o.roi b{background:var(--m);border-radius:99px;padding:5px 12px 2px;top:var(--ry);white-space:nowrap}
#bang{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;width:100%}
.dd{display:flex;align-items:center;gap:8px;border:4px solid #fff;border-radius:20px;background:var(--m);padding:4px 14px 4px 8px;min-height:60px;text-align:left}.dd img{height:50px;width:auto;max-width:62px;object-fit:contain}.dd span{font-weight:800;line-height:1.1}.dd strong{display:block;font:800 26px/1 "Baloo 2",Nunito,sans-serif}.dd[aria-pressed=true]{border-color:#F7921D;transform:translateY(-4px);box-shadow:0 6px 0 #0002}
#hoi{position:fixed;inset:0;z-index:8;display:grid;place-items:center;padding:16px;background:#1F2D6EB3;overflow:auto}#hoi .card{width:min(860px,100%)}#hoi .card>img{width:auto;height:150px}#hoi h2{font-size:clamp(28px,5.4vw,58px);line-height:1.2;white-space:pre-line}#hdoi{font-size:clamp(18px,2.2vw,24px)}#hoi h2.dem1{font-size:clamp(64px,14vw,120px);line-height:1;margin:0 0 12px}
#hda{font:800 clamp(22px,3.4vw,36px)/1.2 "Baloo 2",Nunito,sans-serif;color:#1E7F4B;margin:0 0 14px}.qua svg{width:200px;height:auto}.card .qua:empty{display:none}
.qua svg{animation:bat .5s cubic-bezier(.3,1.8,.5,1)}@keyframes bat{from{transform:scale(.3)}}
.nen svg{display:none}
/* đảo hải tặc */
.k1{--by:64%;--ry:84%}#g.k1.k{background:linear-gradient(#BDEBFA,#E9FAFF 46%,#F6D48F 74%,#EFC274)}.k1.k .n1{display:block;position:absolute;left:0;right:0;top:34%;width:100%;height:46%}#g.k1.k{background:linear-gradient(#BDEBFA,#EAFBFF 44%)}
.k1.k .sky b,.k1.k .sky i:not(:last-of-type){display:none}.k1.k .sky i:last-of-type{background:#FFD204}.k1.k .sky u{top:auto!important;bottom:-90px;background:#F6D48F}.k1.k .nen:after{content:"";position:absolute;inset:78% 0 0;background:#F6D48F}
/* thung lũng trứng khủng long */
.k2{--by:58%;--ry:86%}#g.k2.k{background:linear-gradient(#5B3FA0,#C59BEA 55%,#6FC29A 55%,#3E9C78)}.k2.k .n2{display:block;position:absolute;left:4%;bottom:45%;width:92%;height:40%;opacity:.75}
.k2.k .sky b,.k2.k .sky u{display:none}

/* thẻ từ nào biến mất */
.m .play{flex-flow:row wrap;align-content:center;gap:10px 12px}.mat[hidden],.chonm[hidden]{display:none}
.mat{flex:1 0 100%;display:grid;justify-items:center;gap:12px}#mloi{margin:0;font:800 clamp(22px,3vw,36px)/1.15 "Baloo 2",Nunito,sans-serif;text-align:center;color:var(--ink);background:#fff;border-radius:26px;padding:8px 24px 4px;z-index:3}
#ban{position:relative;width:min(1080px,100%);overflow:hidden;border-radius:26px;display:grid;align-items:center;padding:16px 14px}
#mthe{width:100%;margin:0 auto;display:flex;flex-wrap:wrap;justify-content:center;align-content:center;gap:12px}
#mthe figure{margin:0;width:calc((100% - 12px*(var(--c) - 1))/var(--c));max-width:var(--r,170px);background:#fff;border-radius:20px;padding:8px 8px 6px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;box-shadow:0 5px 0 #0003;min-height:calc(var(--r,170px)*.62)}
#mthe img{width:100%;aspect-ratio:1.25;object-fit:contain;border-radius:12px}#mthe figcaption{font:800 clamp(17px,1.9vw,24px)/1.05 "Baloo 2",Nunito,sans-serif;text-align:center;overflow-wrap:anywhere;padding-top:3px}#mthe .chu figcaption{font-size:clamp(20px,2.5vw,32px)}#mthe .dai figcaption{font-size:clamp(14px,1.4vw,18px)}
#mthe .hien{animation:bat .4s cubic-bezier(.3,1.6,.5,1) backwards;animation-delay:calc(var(--i)*60ms)}#mthe .ve{outline:6px solid #2FAE66;animation:ve .7s cubic-bezier(.3,1.7,.5,1)}@keyframes ve{from{transform:translateY(-120px) scale(.2) rotate(-25deg);opacity:0}}
#mche{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:2}
.chonm{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;flex:1 0 100%}.chonm label{display:flex;align-items:center;gap:6px;background:#fff;border-radius:99px;padding:0 6px 0 14px;min-height:52px;font-weight:800}.chonm select{border:0;background:#EEF0F8;border-radius:99px;min-height:40px;padding:0 10px;font-weight:800;max-width:100%}#mtu{width:270px}.chonm button{border:0;border-radius:99px;background:#FFF3B0;min-height:52px;padding:0 18px;font-weight:800}.chonm button[hidden],#mten[hidden],#msai[hidden],#mdung[hidden]{display:none}
#mdung{background:#2FAE66;color:#0B2B18}
/* ảo thuật của Boo: màn sân khấu khép lại */
#g.s1.m{background:radial-gradient(60% 70% at 50% 30%,#8A55D6,#4A2A8F 70%,#35206B)}.s1.m .sky,.s2.m .sky{display:none}.s1 #ban{background:linear-gradient(#0000 78%,#C98B4B 78%,#A56B3A);padding:20px 7% 26px}
.man{position:absolute;top:0;bottom:0;width:51%;background:repeating-linear-gradient(90deg,#C2304B 0 26px,#E4536B 26px 52px,#A3233C 52px 60px);transition:transform .9s cubic-bezier(.5,0,.3,1);border-bottom:10px solid #FFD204}.man.a{left:0;transform:translateX(-90%)}.man.b{right:0;transform:translateX(90%)}.kin .man{transform:none}.dem .man,.dem .phep{display:none}
.phep{position:absolute;left:50%;bottom:0;height:min(230px,84%);transform:translate(-50%,150%);transition:transform .5s .1s cubic-bezier(.3,1.5,.5,1)}.kin .phep{transform:translate(-50%,6%);transition-delay:.7s}.phep img{height:100%;display:block}.phep svg{position:absolute;width:62%;left:19%;top:-19%;overflow:visible}
/* Boo tắt đèn lấy đồ */
#g.s2.m{background:linear-gradient(#FFE3B0 72%,#D9A066 72% 73.5%,#C98B4B 73.5%)}.s2 #ban{background:#8B5A2B;border:12px solid #A56B3A;padding:18px 14px}.s2 #mthe figure{box-shadow:0 7px 0 #5E3A18}.s2 .man,.s2 .phep{display:none}
.toi{display:none}.s2 .toi{display:block;position:absolute;inset:0;background:#0B1030;opacity:0;transition:opacity .45s}.s2 .kin .toi{opacity:1}.lenb{display:none}.s2 .lenb{display:block;position:absolute;bottom:8%;left:-34%;height:min(190px,70%);opacity:0}.s2 .kin .lenb{opacity:1;animation:len 2.6s .35s linear both}.lenb img{height:100%;display:block}.lenb i{position:absolute;right:-40%;top:6%;width:52%;aspect-ratio:.86;border-radius:16px;background:#fff;color:var(--navy);display:grid;place-items:center;font:800 54px/1 "Baloo 2",Nunito,sans-serif;transform:rotate(12deg)}@keyframes len{0%{left:-34%}20%{transform:translateY(-8%)}40%{transform:none}60%{transform:translateY(-8%)}80%{transform:none}100%{left:118%}}
.s2 #ban:before{content:"";position:absolute}.phep.xx{display:none}
@media(max-width:560px){#ban{padding:12px 8px}.s1 #ban{padding:14px 22px 20px}#mthe{gap:8px}#mthe figure{width:calc((100% - 8px*(var(--c) - 1))/var(--c));padding:6px 5px 4px;border-radius:14px}#mthe figcaption{font-size:16px}#mthe .chu figcaption{font-size:18px}#mthe .dai figcaption{font-size:13px}.chonm{gap:8px}.chonm label{min-height:48px;font-size:15px;padding-left:12px}.chonm .rong{flex:1 0 100%}#mtu{flex:1;width:0}.s2 #ban{border-width:8px}.s2 .lenb{height:52%}}
@media(max-width:380px){.ten{font-size:15px;padding:4px 7px}.khoi{padding-left:5px;padding-right:5px}}
@media(max-width:560px){.mo{order:4;flex:1 1 100%}.luoi{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:12px}#cac span{font-size:17px;padding:5px 9px 2px;border-radius:12px}#khoai{width:62px;height:62px;margin:-73px 0 0 -31px}.khan{border-radius:70px;inset:5% 1% 6%}.p .sky i:last-of-type{display:none}.k .sky i:last-of-type{display:none}.dd{padding:2px 10px 2px 4px;min-height:52px;font-size:14px}.dd img{height:40px;max-width:46px}.dd strong{font-size:22px}#bang{gap:6px}#ruong{gap:6px}.o{width:calc((100% - 18px)/4)}}
@media(prefers-reduced-motion:reduce){.bo *,.on2 #canh,#mthe *{animation:none!important}.cf{display:none}#box.shake{animation:none}*{transition:none!important}}`;
const HTML=`<main id="g" class="k1 p1 s1">
 <div class="sky" id="sky"></div><div class="nen" aria-hidden="true"><svg class="n1" viewBox="0 0 1200 300" preserveAspectRatio="none"><path d="M0 60Q75 20 150 60T300 60T450 60T600 60T750 60T900 60T1050 60T1200 60V300H0Z" fill="#2FB5C7"/><path d="M0 130Q75 95 150 130T300 130T450 130T600 130T750 130T900 130T1050 130T1200 130V300H0Z" fill="#1E9DB3"/></svg><svg class="n2" viewBox="0 -20 600 280" preserveAspectRatio="xMidYMax meet"><path d="M0 260L190 60Q215 40 240 60L300 110 360 40Q385 14 420 40L600 260Z" fill="#8C6BC8"/><path d="M190 60Q215 40 240 60L226 84 212 70 198 86Z" fill="#fff"/><path d="M352 48Q385 10 428 48L410 74 390 56 372 78Z" fill="#FF8A5B"/><path d="M386 40C380 14 398 4 390 -14" stroke="#FFC27A" stroke-width="9" fill="none" stroke-linecap="round"/></svg></div><div class="caykhoi" aria-hidden="true"><svg class="cay" style="left:-3%" viewBox="0 0 200 130"><path d="M96 130C98 96 92 78 62 56M100 100C104 78 118 66 142 54" fill="none" stroke="#7A4A1C" stroke-width="8" stroke-linecap="round"/><path d="M10 54C10 36 40 38 52 28 74 8 122 8 142 26 158 34 192 36 190 54 160 64 40 64 10 54Z" fill="#7FA83C"/></svg><svg class="cay" style="right:-5%;width:32%" viewBox="0 0 200 130"><path d="M96 130C98 96 92 78 62 56M100 100C104 78 118 66 142 54" fill="none" stroke="#7A4A1C" stroke-width="8" stroke-linecap="round"/><path d="M10 54C10 36 40 38 52 28 74 8 122 8 142 26 158 34 192 36 190 54 160 64 40 64 10 54Z" fill="#7FA83C"/></svg></div>
 <header class="top"><img src="${LOGO}" alt="Peekaboo English Center" width="440" height="99">
  <select id="lop" aria-label="Choose a class or a set"></select><button class="nh" id="nhap">New set</button>
  <button class="mo" id="mo" aria-haspopup="dialog"><span id="moten">Wheel</span></button>
  <button class="ic" id="loa" aria-label="Mute" aria-pressed="false"></button><button class="ic" id="to" aria-label="Full screen" aria-pressed="false"></button></header>
 <section class="play">
  <div class="st" id="wheel"><div class="pin" id="pin"><svg viewBox="0 0 60 74"><path d="M30 72C10 44 3 36 3 26a27 23 0 0 1 54 0c0 10-7 18-27 46Z" fill="#F7921D" stroke="#fff" stroke-width="5"/><circle cx="30" cy="26" r="8" fill="#fff"/></svg></div>
   <svg viewBox="0 0 500 500" aria-hidden="true"><circle cx="250" cy="250" r="247" fill="var(--rim)"/><g id="rot"></g><g id="den"></g></svg><button class="hub" id="hub" aria-label="Spin"><img src="${boo('wow')}" alt=""></button></div>
  <button class="st" id="box" hidden aria-label="Open the box"><svg viewBox="0 0 500 500" aria-hidden="true"><ellipse cx="250" cy="468" rx="190" ry="20" fill="#0003"/><path d="M92 236H408L396 300H104Z" fill="#7C1B30"/></svg><img class="boo" src="${boo('cheer')}" alt=""><svg viewBox="0 0 500 500" aria-hidden="true"><path d="M92 236H408L388 452Q386 466 372 466H128Q114 466 112 452Z" fill="#E4536B"/><path d="M330 236H408L388 452Q386 466 372 466H318Z" fill="#C93B52"/><path d="M218 236H282L278 466H222Z" fill="#FFD204"/><path d="M262 236H282L278 466H260Z" fill="#E8B400"/><g fill="#fff" opacity=".85"><circle cx="152" cy="300" r="12"/><circle cx="176" cy="376" r="12"/><circle cx="146" cy="432" r="10"/><circle cx="330" cy="330" r="12"/><circle cx="352" cy="408" r="12"/></g><g id="lid"><rect x="74" y="176" width="352" height="66" rx="16" fill="#F27287"/><path d="M340 176H410Q426 176 426 192V226Q426 242 410 242H330Z" fill="#D94A62"/><rect x="214" y="176" width="72" height="66" fill="#FFD204"/><path d="M250 176C200 88 118 104 138 150 148 172 210 178 250 176ZM250 176C300 88 382 104 362 150 352 172 290 178 250 176Z" fill="#FFD204" stroke="#E8B400" stroke-width="7"/><circle cx="250" cy="170" r="20" fill="#FFE680" stroke="#E8B400" stroke-width="6"/></g></svg></button>
  <div class="td" id="td" hidden><div id="cho"></div><div id="doi"></div><p id="nhac" role="status"></p></div>
  <div class="chinh" id="chinh" hidden><div class="kieu"><button id="kd" aria-pressed="true">Teams</button><button id="kb" aria-pressed="false">Players per team</button></div><div class="dem"><button id="bot" aria-label="Less">−</button><output id="so">3</output><button id="them" aria-label="More">+</button></div></div>
  <div class="yen" id="yen" hidden><p id="noi" role="status"></p><div id="canh"></div>
   <div class="do"><div class="thuoc"><i id="muc"></i><input type="range" id="nguong" min="10" max="95" value="55" aria-label="Noise limit"></div><small>The green bar shows how loud the class is. Drag the orange button to set the limit.</small></div></div>
  <div class="pot" id="pot" hidden><div id="vong"><div class="khan"></div><div id="giua"><img id="dj" alt=""><i class="lua" id="lua"></i></div><div id="cac"></div><div id="khoai"></div></div></div>
  <div class="chonh" id="chonh" hidden><label>Questions <select id="hoibo"></select></label><label>Music <select id="bainhac"></select></label><label>Scene <select id="canhp"><option value="1">Campfire</option><option value="2">Kitchen</option></select></label></div>
  <div class="mat" id="mat" hidden><p id="mloi" role="status"></p><div id="ban"><div id="mthe"></div><div id="mche" aria-hidden="true"><i class="man a"></i><i class="man b"></i><div class="phep"><img src="${boo('giggle')}" alt=""><svg viewBox="0 0 100 60"><path d="M22 4H78L74 46H26Z" fill="#22264A"/><path d="M25 34H75L74 46H26Z" fill="#FFD204"/><rect x="4" y="44" width="92" height="12" rx="6" fill="#22264A"/></svg></div><i class="toi"></i><div class="lenb"><img src="${boo('giggle')}" alt=""><i>?</i></div></div></div></div>
  <div class="chonm" id="chonm" hidden><label class="rong">Words <select id="mtu"></select></label><button id="msua" hidden>Edit words</button><label>Cards <select id="mso"><option>4</option><option selected>6</option><option>8</option><option>10</option><option>12</option></select></label><label>Missing <select id="mmat"><option>1</option><option>2</option><option>3</option></select></label><label>Show <select id="mhien"><option value="2">Picture + word</option><option value="1">Picture only</option><option value="0">Word only</option></select></label><label>Scene <select id="canhm"><option value="1">Magic show</option><option value="2">Lights out</option></select></label></div>
  <button class="left" id="mten" hidden>Pick a student</button><button class="left" id="msai" hidden>Not yet</button><button class="left" id="mdung" hidden>Correct</button>
  <div class="kho" id="kho" hidden><p id="luot" role="status"></p><div id="ruong"></div><div id="bang"></div></div>
  <div class="kieu" id="mauk" hidden><button id="mk1">Treasure island</button><button id="mk2">Dino eggs</button></div>
  <div class="dem lau" id="sdk" hidden><button id="kbot" aria-label="Fewer teams">−</button><output id="kso"></output><button id="kthem" aria-label="More teams">+</button></div>
  <button class="left" id="lui" hidden>Undo</button>
  <div class="dem lau" id="lau" hidden><button id="ngan" aria-label="Shorter">−</button><output id="phut"></output><button id="dai" aria-label="Longer">+</button></div>
  <button class="go" id="go">Spin!</button><button class="left" id="con"></button>
 </section>
 <aside class="names" id="ds"><button class="shut" id="dong">Close</button><h2 id="dsh">Class list</h2><button class="re" id="suabo" hidden>Edit this set</button><ul id="ul"></ul>
  <div id="cap" hidden><h2>Keep two players together or apart</h2><div class="hai"><select id="ca" aria-label="First player"></select><select id="cb" aria-label="Second player"></select><button class="re" id="cung">Same team</button><button class="re" id="khac">Different teams</button></div><ul id="luat"></ul></div>
  <label class="opt" id="boo"><input type="checkbox" id="bo" checked>Remove each pick from the game</label><button class="re" id="re">Put everyone back</button><small>Untick anyone who is absent. Your own sets are saved on this device.</small></aside>
 <div id="kq" hidden role="dialog" aria-modal="true" aria-labelledby="ten"><div class="cf" id="cf"></div><div class="card"><img src="${boo('cheer')}" alt=""><p id="moi"></p><h2 id="ten"></h2><div><button class="nx" id="nx">Next name</button><button id="ok">Close</button></div></div></div>
 <div id="chonG" hidden role="dialog" aria-modal="true" aria-label="Choose a game"><div class="luoi"><button id="tw" aria-pressed="true"><img src="${boo('wow')}" alt=""><span>Wheel</span></button><button id="tb" aria-pressed="false"><img src="${boo('cheer')}" alt=""><span>Magic box</span></button><button id="tt" aria-pressed="false"><img src="${boo('flyers')}" alt=""><span>Teams</span></button><button id="ty" aria-pressed="false"><img src="${boo('sleepy')}" alt=""><span>Quiet time</span></button><button id="tk" aria-pressed="false"><img src="${boo('pirate')}" alt=""><span>Treasure</span></button><button id="tp" aria-pressed="false"><img src="${boo('listen')}" alt=""><span>Hot potato</span></button><button id="tm" aria-pressed="false"><img src="${boo('thinking')}" alt=""><span>What's missing?</span></button></div></div>
 <div id="hoi" hidden role="dialog" aria-modal="true" aria-labelledby="hch"><div class="card"><img id="hdt" src="" alt=""><p id="hdoi"></p><div class="qua" id="qua"></div><h2 id="hch"></h2><p id="hda" hidden></p><div><button class="nx" id="hdung">Correct</button><button id="hsai">Not yet</button><button id="hxem">Show answer</button><button class="nx" id="htiep">Continue</button></div></div></div>
 <div id="sua" hidden role="dialog" aria-modal="true" aria-labelledby="suah"><form id="f"><h2 id="suah">New set</h2>
  <label for="tenbo">Set name</label><input id="tenbo" maxlength="40" placeholder="e.g. Unit 5 questions" autocomplete="off">
  <label for="nd">Questions, words or names, one per line. To add an answer, type | and then the answer</label><textarea id="nd" rows="9" placeholder="Where do penguins live? | In the cold sea&#10;Can you swim?&#10;Name three animals."></textarea>
  <p id="dem" role="status"></p><div><button class="nx" id="luu">Save and play</button><button type="button" id="huy">Cancel</button><button type="button" id="xoa">Delete this set</button></div></form></div>
</main>`;
function mount(box,lop){
/* điện thoại: các tab chiếm hết màn hình đầu, cuộn xuống ngay chỗ game */
box.style.scrollMarginTop='90px';if(box.getBoundingClientRect().top>innerHeight*.5)setTimeout(()=>box.scrollIntoView({behavior:'smooth'}));
if(box.__game)return;box.__game=1;
const host=document.createElement('div'),S=host.attachShadow({mode:'open'});host.lang='en';S.innerHTML='<style>'+CSS+'</style>'+HTML;box.append(host);
const $=i=>S.getElementById(i);let LOP={};
const MAU={'Sample quiz':['What colour is a banana? | Yellow','How many legs does a spider have? | Eight','What is the opposite of "hot"? | Cold','Where do penguins live? | In the cold sea','What do we wear on our feet? | Shoes and socks','Spell the word "elephant". | E-L-E-P-H-A-N-T','What day comes after Tuesday? | Wednesday','Name three fruits.','What do you use to cut paper? | Scissors','What animal says "moo"? | A cow','How many months are there in a year? | Twelve','What do you say when someone gives you a present? | Thank you']};
let BO=MAU;try{const s=JSON.parse(localStorage.getItem('boo-goi-ten'));if(s&&typeof s==='object'){const c='Câu hỏi mẫu';BO=s;if(s[c]&&s[c].length===8&&s[c][0]==='What is your favourite food?'){delete s[c];BO={...MAU,...s}}}}catch(e){}   /* bộ mẫu cũ tiếng Việt: thay bằng bộ mới */
const ghi=()=>{try{localStorage.setItem('boo-goi-ten',JSON.stringify(BO))}catch(e){}};
const C=['#FFD204','#FF8A7A','#7FDCCB','#A9C3FF','#FFB3D1','#CBB8FF','#A5E3B4','#FFC27A'];
let mode='w',goc=0,ban=false,off=new Set(),vang=new Set(),truocK='',mute=false,ac=null;   /* off: không còn trong vòng; vang: thầy cô tự bỏ tick, chơi lại từ đầu vẫn vắng */
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,rieng=()=>$('lop').value.startsWith('b:'),khoa=()=>$('lop').value.slice(2),all=()=>rieng()?(BO[khoa()]||[]).map(x=>x.split('|')[0].trim()||x):LOP[khoa()]||[],dai=()=>rieng()&&all().some(x=>x.length>14),on=()=>all().map((x,i)=>i).filter(i=>!off.has(i)),rnd=n=>{const a=new Uint32Array(1),lim=Math.floor(2**32/n)*n;do crypto.getRandomValues(a);while(a[0]>=lim);return a[0]%n};
function am(f,t,d,k='triangle',v=.18){if(mute)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;o.type=k;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(ac.destination);o.start(s);o.stop(s+d)}catch(e){}}
const tada=()=>[523,659,784,1047].forEach((f,i)=>am(f,i*.11,.4));
/* giọng Boo khen có sẵn ở assign/khen/, tiếng vỗ tay và "wah wah" tự tạo */
const KHEN=[['awesome','Awesome!'],['amazing','Amazing!'],['excellent','Excellent!'],['fantastic','Fantastic!'],['good-job','Good job!']],loaNoi=new Audio();
function noi(f){if(mute)return;loaNoi.src=G+'assign/khen/'+f+'.mp3';const p=loaNoi.play();if(p)p.catch(()=>{})}
function voTay(){if(mute)return;try{ac=ac||new AudioContext();const r=ac.sampleRate,n=r*2|0,b=ac.createBuffer(1,n,r),d=b.getChannelData(0);for(let k=0;k<170;k++){const s=Math.random()**1.25*n*.9|0,v=(1-s/n)*(.25+Math.random()*.5),L=r*.028|0;for(let i=0;i<L&&s+i<n;i++)d[s+i]+=(Math.random()*2-1)*v*Math.exp(-i/(r*.006))}
 const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();f.type='bandpass';f.frequency.value=1500;f.Q.value=.6;g.gain.value=.5;s.buffer=b;s.connect(f).connect(g).connect(ac.destination);s.start()}catch(e){}}
function wah(){if(mute)return;try{ac=ac||new AudioContext();[[311,.26],[294,.26],[277,.26],[247,.75]].forEach(([f,d],i)=>{const o=ac.createOscillator(),l=ac.createBiquadFilter(),g=ac.createGain(),s=ac.currentTime+i*.3;o.type='sawtooth';o.frequency.setValueAtTime(f,s);if(i===3)o.frequency.linearRampToValueAtTime(f*.88,s+d);l.type='lowpass';l.frequency.setValueAtTime(400,s);l.frequency.linearRampToValueAtTime(1300,s+d*.4);l.frequency.linearRampToValueAtTime(350,s+d);g.gain.setValueAtTime(.001,s);g.gain.linearRampToValueAtTime(.13,s+.04);g.gain.setValueAtTime(.13,s+d*.7);g.gain.linearRampToValueAtTime(.001,s+d);o.connect(l).connect(g).connect(ac.destination);o.start(s);o.stop(s+d)})}catch(e){}}
const pt=(r,a)=>[250+r*Math.sin(a),250-r*Math.cos(a)].map(x=>x.toFixed(1)).join(' ');
const NS='http://www.w3.org/2000/svg',el=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e};
function wheel(){const N=on(),n=N.length,R=$('rot'),c=C;R.replaceChildren();if(!n){R.append(el('circle',{cx:250,cy:250,r:228,fill:'#EEF0F8'}));return}
 N.forEach((ix,i)=>{const x=dai()?String(ix+1):all()[ix],s=2*Math.PI/n,a=i*s;let k=c[i%c.length];if(n>1&&i===n-1&&i%c.length===0)k=c[Math.min(1+n%2,c.length-1)];
  R.append(n===1?el('circle',{cx:250,cy:250,r:228,fill:k}):el('path',{d:`M250 250L${pt(228,a)}A228 228 0 ${s>Math.PI?1:0} 1 ${pt(228,a+s)}Z`,fill:k,stroke:'#fff','stroke-width':3}));
  const f=Math.min(dai()?52:34,n>1?228*s*.42:34,215/Math.max(x.length,3)),t=el('text',{x:216,y:0,'text-anchor':'end','dominant-baseline':'central','font-size':f,fill:'#22264A','font-family':'"Baloo 2",Nunito,sans-serif','font-weight':800,transform:`translate(250 250) rotate(${(a+s/2)*180/Math.PI-90})`});t.textContent=x;R.append(t)});
 R.style.transform=`rotate(${goc}deg)`}
function ve(){if(mode==='m')veMat();if(mode==='y')return veYen();if(mode==='k')return veKho();if(mode==='t')veDoi();else if(mode==='p')veKhoai();else if(mode!=='m')wheel();$('cap').hidden=mode!=='t';$('boo').hidden=mode==='t';$('re').textContent=mode==='t'?'Everyone is here':'Put everyone back';const n=on().length;const co=all().length;$('dsh').textContent=rieng()?khoa():'Class list';$('suabo').hidden=!rieng();$('suabo').disabled=ban;$('con').textContent=n?`List: ${n}/${all().length} left`:!co?CHO():rieng()?'All done':'Everyone has had a turn';$('ul').className=dai()?'dai':'';if(mode==='t'&&co)$('con').textContent=`List: ${co-vang.size}/${co} here`;$('go').disabled=ban;$('go').textContent=mode==='p'&&n?'Play!':mode==='t'&&co?(doi?'Mix again':'Make teams!'):!co?'New set':!n?'Start over':mode==='w'?'Spin!':'Open!';if(mode==='m')nutMat();
 $('ul').replaceChildren(...all().map((x,i)=>{const l=document.createElement('li'),b=document.createElement('label'),c=document.createElement('input');c.type='checkbox';c.id='hs'+i;c.checked=!roi(i);c.disabled=ban;l.className=roi(i)?'off':'';c.onchange=()=>{if(c.checked){off.delete(i);vang.delete(i)}else{off.add(i);vang.add(i)}doi=null;ve();$('hs'+i).focus()};b.append(c,dai()?`${i+1}. ${x}`:x);l.append(b);return l}))}
function xong(k){const x=all()[k];ban=false;if($('bo').checked)off.add(k);$('ten').textContent=x;$('ten').className=x.length>14?'dai':'';$('moi').textContent=dai()?'Question '+(k+1):rieng()?'Boo picks':'It is your turn';$('nx').textContent=rieng()?'Next one':'Next name';$('kq').hidden=false;hop();$('nx').hidden=!on().length;phao()}
function phao(){tada();const c=C;$('cf').innerHTML=Array.from({length:46},(_,i)=>`<i style="left:${Math.random()*100}%;background:${c[i%8]};animation-duration:${1.8+Math.random()*1.8}s;animation-delay:${Math.random()*.6}s"></i>`).join('');($('nx').hidden?$('ok'):$('nx')).focus()}
function choi(){if(mode==='m')return choiMat();if(mode==='y')return chay?dung():batDau();if(mode==='k')return van?hetVan():moVan();if(mode==='p'&&nem)return void(nem.dung=true);if(mode==='p'&&N0().length)return chuyen0();const N=on();if(ban)return;if(mode==='t'&&all().length)return chia();if(!N.length){if(!all().length)return moSua();if(vang.size>=all().length)vang.clear();off=new Set(vang);$('box').className='st';ve();return}
 const k=rnd(N.length),x=N[k];ban=daChon=true;$('go').disabled=true;$('ds').classList.remove('on');[...$('ul').querySelectorAll('input')].forEach(i=>i.disabled=true);$('lop').disabled=$('re').disabled=$('nhap').disabled=true;const het=()=>{$('lop').disabled=$('re').disabled=$('nhap').disabled=false;xong(x)};
 if(mode==='b'){const b=$('box');b.className='st shake';for(let i=0;i<8;i++)am(150+i*22,i*.14,.1,'square',.06);setTimeout(()=>{b.className='st open';am(300,0,.12);am(620,.08,.3)},calm?100:1150);setTimeout(het,calm?300:2100);return}
 const s=360/N.length,dich=360-(k+.2+Math.random()*.6)*s,a0=goc%360,quay=(calm?0:360*6)+((dich-a0)%360+360)%360,T0=performance.now(),D=calm?300:5200;let cu=-1;
 (function f(t){const p=Math.min(1,Math.max(0,(t-T0)/D)),e=1-(1-p)**4;goc=a0+quay*e;$('rot').style.transform=`rotate(${goc}deg)`;const o=Math.floor(goc/s);if(o!==cu){cu=o;am(900,0,.04,'square',.05);$('pin').style.transform=`translateX(-50%) rotate(${p<.97?-14:0}deg)`;setTimeout(()=>$('pin').style.transform='translateX(-50%)',60)}p<1?requestAnimationFrame(f):setTimeout(het,350)})(T0)}
function dongKq(tiep){$('kq').hidden=true;hop();$('box').className='st';ve();if(tiep)setTimeout(choi,mode==='b'?450:150);else $('go').focus()}
const TENG={w:'Wheel',b:'Magic box',t:'Teams',y:'Quiet time',k:'Treasure',p:'Hot potato',m:"What's missing?"},moChon=x=>{if(ban||x&&van)return;$('chonG').hidden=!x;hop();$(x?'t'+mode:'mo').focus()};
function che(x){$('mo').disabled=false;if(ban)return;dung();moChon(false);$('moten').textContent=TENG[x];if((x==='k')!==(mode==='k')){van=null;const v=$('lop').value;mode=x;if(x==='k'){truocK=v;menu(v.startsWith('b:')?v:Object.keys(BO).length?'b:'+Object.keys(BO)[0]:'o:')}else menu(v.startsWith('b:')&&truocK.startsWith('b:')?v:truocK);if(!$('lop').value)$('lop').selectedIndex=0}if((x==='m')!==(mode==='m')&&x!=='k'){const v=$('lop').value;mode=x;menu(v);if(!$('lop').value)$('lop').selectedIndex=0;if($('lop').value!==v)xoaOff()}mode=x;huyMat();$('tm').setAttribute('aria-pressed',x==='m');$('mat').hidden=$('chonm').hidden=x!=='m';$('mten').hidden=$('msai').hidden=$('mdung').hidden=true;$('con').hidden=false;$('g').classList.toggle('m',x==='m');$('wheel').hidden=x!=='w';$('box').hidden=x!=='b';$('box').className='st';$('tw').setAttribute('aria-pressed',x==='w');$('tb').setAttribute('aria-pressed',x==='b');$('tt').setAttribute('aria-pressed',x==='t');$('td').hidden=$('chinh').hidden=x!=='t';$('g').classList.toggle('t',x==='t');$('ty').setAttribute('aria-pressed',x==='y');$('yen').hidden=$('lau').hidden=x!=='y';$('tk').setAttribute('aria-pressed',x==='k');$('kho').hidden=x!=='k';$('sdk').hidden=$('mauk').hidden=$('lui').hidden=true;$('g').classList.toggle('k',x==='k');$('tp').setAttribute('aria-pressed',x==='p');$('pot').hidden=$('chonh').hidden=x!=='p';$('g').classList.toggle('p',x==='p');$('g').classList.toggle('y',x==='y');$('ds').classList.remove('on');S.querySelector('.play').classList.toggle('t',x==='t');ve()}
const LOA=t=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h4l5 4v-13l-5 4Z" fill="currentColor"/>${t?'<path d="M17 9.5l5 5M22 9.5l-5 5"/>':'<path d="M16.5 9a4.5 4.5 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'}</svg>`;
$('loa').innerHTML=LOA(0);$('loa').onclick=()=>{mute=!mute;$('loa').innerHTML=LOA(mute);$('loa').setAttribute('aria-pressed',mute)};
$('sky').innerHTML=[[6,20,6],[18,34,4],[30,14,5],[72,24,4],[93,38,6],[86,62,4],[10,60,5],[62,12,4]].map(s=>`<i style="left:${s[0]}%;top:${s[1]}%;width:${s[2]}px;height:${s[2]}px"></i>`).join('')+'<i style="right:5%;top:15%;width:74px;height:74px"></i>'+[[-6,24],[12,20],[27,23],[45,21],[61,24],[80,27]].map(c=>`<u style="left:${c[0]}%;width:${c[1]}%;min-width:130px;top:calc(100% - 78px)"></u>`).join('')+'<b style="position:absolute;inset:calc(100% - 34px) 0 0;background:#fff"></b>';
$('go').onclick=$('hub').onclick=$('box').onclick=choi;$('nx').onclick=()=>dongKq(1);$('ok').onclick=()=>dongKq(0);$('tw').onclick=()=>che('w');$('tb').onclick=()=>che('b');$('tt').onclick=()=>che('t');$('ty').onclick=()=>che('y');$('tk').onclick=()=>che('k');$('tp').onclick=()=>che('p');$('tm').onclick=()=>che('m');$('mo').onclick=()=>moChon(true);$('chonG').onclick=e=>{if(e.target===$('chonG'))moChon(false)};
$('lop').onchange=()=>{xoaOff();goc=0;ve()};$('re').onclick=()=>{xoaOff();ve()};$('con').onclick=()=>{if(!ban&&all().length){$('ds').classList.add('on');$('dong').focus()}};$('dong').onclick=()=>{$('ds').classList.remove('on');$('con').focus()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!host.closest('[hidden]')){if(!$('sua').hidden)dongSua();else if(!$('hoi').hidden)dongHoi();else if(!$('chonG').hidden)moChon(false);else if(!$('kq').hidden)dongKq(0);else if($('ds').classList.contains('on'))$('ds').classList.remove('on');else if(!document.fullscreenElement)to(0)}});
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
  for(let j=i;j<Math.min(k,i+moi);j++){const D=DOI[j],c=the('section','doi1'+(doi&&doi[j].includes(chon)?' cu':'')),m=the('img'),b=the('div','khoi'),t=the('h3',0,D[0]),o=the('div'),v=the('button','vao','Move here');m.src=boo(D[1]);m.alt='';c.style.setProperty('--m',D[2]);if(doi)t.append(the('small',0,' · '+doi[j].length));o.append(...(doi?doi[j].map(nutTen):[]));b.append(t,o,v,the('i','banh'),the('i','banh'));c.append(m,b);c.onclick=()=>chuyen(j);h.append(c)}
  O.append(h)}
 $('nhac').textContent=chon!==null?`Which team should ${all()[chon]} join?`:'';
 $('so').textContent=kieu==='d'?k:soBan;$('bot').disabled=ban||(kieu==='d'?k<=2:soBan<=2);$('them').disabled=ban||(kieu==='d'?k>=Math.min(8,n):soBan>=Math.max(2,Math.ceil(n/2)));$('kd').setAttribute('aria-pressed',kieu==='d');$('kb').setAttribute('aria-pressed',kieu!=='d');$('kd').disabled=$('kb').disabled=ban;
 [['ca',0],['cb',1]].forEach(([id,d])=>{const s=$(id),v=s.value;s.replaceChildren(...all().map((x,i)=>{const o=the('option',0,x);o.value=i;return o}));s.value=v&&v<all().length?v:Math.min(d,all().length-1)});
 $('luat').replaceChildren(...luat().map((r,i)=>{const l=the('li'),b=the('button',0,'Remove');l.append(the('span',0,`${all()[r.a]} and ${all()[r.b]}: ${r.k==='c'?'same team':'different teams'}`),b);b.onclick=()=>{luat().splice(i,1);ve()};return l}))}
/* tên bay từ chỗ cũ vào đội */
function bay(cu,cach){const B=[...$('doi').querySelectorAll('.ten')],q=cach?tron(B):B;q.forEach((b,i)=>{const r=cu.get(+b.dataset.i),s=b.getBoundingClientRect();if(!r||calm)return;const x=r.left-s.left,y=r.top-s.top;if(!x&&!y)return;b.animate([{transform:`translate(${x}px,${y}px)`,zIndex:9},{transform:`translate(${x/2}px,${y/2-46}px) scale(1.25)`,zIndex:9,offset:.5},{transform:'none',zIndex:9}],{duration:480,delay:i*cach,fill:'backwards',easing:'ease-in-out'});if(cach)am(420+i%8*55,(i*cach+430)/1000,.12)});return calm?50:q.length*cach+520}
function chia(){const N=coMat();$('ds').classList.remove('on');if(N.length<2)return void($('nhac').textContent='You need at least 2 players to make teams.');const k=soK(),r=xep(N,k,luat());if(!r)return void($('nhac').textContent='These pairs do not fit. Open the list and remove a pair.');
 const cu=viTri(),cao=$('cho').offsetHeight,khoa=x=>['lop','re','nhap','bot','them','kd','kb'].forEach(i=>$(i).disabled=x);daChon=true;chon=null;doi=r;ban=true;ve();khoa(true);$('cho').style.height=cao+'px';$('doi').offsetHeight;
 const t=bay(cu,Math.min(130,3000/N.length));setTimeout(()=>{$('cho').style.height='0px';tada();S.querySelectorAll('.hang').forEach(h=>h.classList.add('chay'));[0,.32].forEach(s=>[587,740].forEach(f=>am(f,.55+s,s?.5:.22,'square',.05)));setTimeout(()=>{$('cho').style.height='';S.querySelectorAll('.hang').forEach(h=>h.classList.remove('chay'));ban=false;khoa(false);ve()},calm?100:1500)},t)}
const buoc=d=>{if(kieu==='d')soDoi=Math.max(2,Math.min(8,soK()+d));else soBan=Math.max(2,Math.min(Math.max(2,Math.ceil(coMat().length/2)),soBan+d));doi=chon=null;ve()},doiKieu=k=>{kieu=k;doi=chon=null;ve()};
$('bot').onclick=()=>buoc(-1);$('them').onclick=()=>buoc(1);$('kd').onclick=()=>doiKieu('d');$('kb').onclick=()=>doiKieu('b');
const themLuat=k=>{const a=+$('ca').value,b=+$('cb').value,L=luat(),i=L.findIndex(r=>r.a===a&&r.b===b||r.a===b&&r.b===a);if(a===b)return;if(i>=0)L.splice(i,1);L.push({a,b,k});ve()};$('cung').onclick=()=>themLuat('c');$('khac').onclick=()=>themLuat('t');
let rong=innerWidth;addEventListener('resize',()=>{if(mode==='t'&&!ban&&rong!==innerWidth){rong=innerWidth;veDoi()}});
/* giữ im lặng: đo độ to qua micro ngay trên máy, không ghi âm, không gửi đi đâu. Lớp im đủ lâu thì thêm một bạn Boo; ồn quá ngưỡng nửa giây thì mất một bạn */
const LAU=[1,3,5,10,15],LOI=['Boo only comes out when it is quiet!','Shh! Boo is coming','Too loud! Boo ran away!','All the Boos are here!'];
const BAN=['movers','fox','pirate','cool','flyers','colour','fighting','pet'],loiY=i=>LOI[i];
let chay=null,lau=1,soB=0;const phutChu=x=>x+(x>1?' minutes':' minute');
const BUI='<svg class="bui" viewBox="0 0 200 74" aria-hidden="true"><path d="M8 74C-4 44 22 26 40 34 46 8 80 2 96 20 114 0 150 8 154 32 180 24 204 46 192 74Z" fill="#4E9B47"/><path d="M8 74C4 60 22 48 42 56 60 38 84 44 98 56 116 40 146 44 156 58 176 52 194 60 192 74Z" fill="#6DBE55"/></svg>';
$('canh').innerHTML=BAN.map((x,i)=>`<div class="bo" style="--i:${i}"><img class="thuc" src="${boo(x)}" alt="">${BUI}</div>`).join('');
const moMic=async()=>{const s=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}}),A=new AudioContext(),n=A.createAnalyser(),b=new Float32Array(n.fftSize=2048);A.createMediaStreamSource(s).connect(n);await A.resume();
 return{do(){n.getFloatTimeDomainData(b);let t=0;for(const x of b)t+=x*x;return Math.max(0,Math.min(100,(10*Math.log10(t/b.length+1e-9)+62)*2))},tat(){s.getTracks().forEach(x=>x.stop());A.close()}}};   /* -62 dB là 0, -12 dB là 100 */
/* một bạn Boo giật mình nhảy ra, chạy khỏi màn hình */
function chayTron(i){if(calm)return;const G0=$('g').getBoundingClientRect(),r=$('canh').children[i].getBoundingClientRect(),m=document.createElement('img'),w=r.height*.8,x=r.left-G0.left+(r.width-w)/2,trai=i%4<2,dx=trai?-x-w*1.3:G0.width-x+w*.3,k=[];m.src=boo('shocked');m.alt='';m.className='tron';m.style.cssText=`left:${x}px;top:${r.top-G0.top-r.height*.05}px;height:${w}px`;$('g').append(m);
 k.push({transform:'translateY(45%) scale(.7)',opacity:0,offset:0},{transform:'translateY(-22%) scale(1.15)',opacity:1,offset:.16},{transform:'none',opacity:1,offset:.28});for(let n=1;n<=8;n++)k.push({transform:`translate(${dx*n/8}px,${n%2?-16:0}%) rotate(${(trai?-1:1)*(n%2?9:3)}deg)`,opacity:1,offset:.28+n*.09});
 m.animate(k,{duration:1700,easing:'linear'}).onfinish=()=>m.remove();[520,430,350,280].forEach((f,n)=>am(f,.3+n*.12,.1,'square',.03))}
function veYen(){$('go').disabled=false;$('go').textContent=chay?'Stop':'Start';$('phut').textContent=phutChu(lau);$('ngan').disabled=!!chay||lau===LAU[0];$('dai').disabled=!!chay||lau===LAU[LAU.length-1];const T=chay?chay.thu:[];[...$('canh').children].forEach((b,i)=>b.classList.toggle('im',T.indexOf(i)>=0&&T.indexOf(i)<soB));if(!chay)$('noi').textContent=loiY(0)}
function dung(){if(!chay)return;clearInterval(chay.h);chay.mic&&chay.mic.tat();chay.khoa&&chay.khoa.release().catch(()=>{});chay=null;soB=0;$('muc').style.setProperty('--v','0%');$('muc').className='';veYen()}
async function batDau(){if(chay)return;const c=chay={thu:tron(BAN.map((_,i)=>i)),im:0,on:0,muc:0,nghi:0,truoc:performance.now()};soB=0;veYen();$('noi').textContent='Please allow the microphone';
 let mic;try{mic=await moMic()}catch(e){if(chay===c){chay=null;veYen();$('noi').textContent=e&&e.name==='NotFoundError'?'No microphone on this device':'The microphone is blocked. Allow it in your browser, then try again.'}return}
 if(chay!==c)return mic.tat();c.mic=mic;c.truoc=performance.now();$('noi').textContent=loiY(1);try{if(navigator.wakeLock)navigator.wakeLock.request('screen').then(k=>{chay===c?c.khoa=k:k.release()},()=>{})}catch(e){}
 c.h=setInterval(()=>{if(!host.getClientRects().length)return dung();const t=performance.now(),d=Math.min(1,(t-c.truoc)/1000);c.truoc=t;const v=mic.do();c.muc=v>c.muc?v:c.muc+(v-c.muc)*.3;const to=c.muc>+$('nguong').value;$('muc').style.setProperty('--v',c.muc+'%');$('muc').className=to?'on':'';
  if(t<c.nghi)return;const buoc=lau*60/BAN.length;   /* c.nghi: bỏ qua lúc loa của game đang kêu */
  if(to){c.on+=d;if(c.on>=.5){c.on=0;c.im=Math.max(0,Math.ceil(c.im/buoc)-1)*buoc;if(soB)chayTron(c.thu[--soB]);c.im=soB*buoc;c.nghi=t+1900;$('noi').textContent=loiY(2);$('yen').classList.remove('on2');void $('yen').offsetWidth;$('yen').classList.add('on2');am(260,0,.25,'sine',.12);veYen()}return}
  c.on=0;c.im+=d;const con=Math.max(0,Math.ceil(lau*60-c.im));$('noi').textContent=`${loiY(1)} · ${Math.floor(con/60)}:${String(con%60).padStart(2,'0')}`;
  const k=Math.min(BAN.length,Math.floor(c.im/buoc+1e-6));if(k>soB){soB=k;c.nghi=t+500;am(660,0,.2,'sine',.06);am(880,.1,.25,'sine',.06);veYen();if(k===BAN.length){const p=lau;clearInterval(c.h);mic.tat();c.mic=null;$('noi').textContent=loiY(3);setTimeout(()=>{if(chay!==c)return;chay=null;veYen();$('noi').textContent=loiY(3);[...$('canh').children].forEach(b=>b.classList.add('im'));$('moi').textContent=`Your class stayed quiet for ${phutChu(p)}`;$('ten').textContent='Great job!';$('ten').className='';$('nx').textContent='Play again';$('nx').hidden=false;$('kq').hidden=false;hop();phao()},1200)}}},100)}
$('ngan').onclick=()=>{lau=LAU[Math.max(0,LAU.indexOf(lau)-1)];veYen()};$('dai').onclick=()=>{lau=LAU[Math.min(LAU.length-1,LAU.indexOf(lau)+1)];veYen()};
/* kho báu: mỗi câu là một ô, tối đa 24 ô một ván. Đúng thì mở ô lấy 1, 2, 3 hoặc 5 điểm, chưa đúng thì ô còn nguyên cho đội khác */
const RUONG='<svg class="dg" viewBox="0 0 150 134"><ellipse cx="75" cy="122" rx="62" ry="9" fill="#0002"/><path d="M18 58C18 22 38 14 75 14S132 22 132 58Z" fill="#B8692E"/><path d="M30 24V58M120 24V58" stroke="#FFD204" stroke-width="9"/><rect x="14" y="56" width="122" height="64" rx="9" fill="#8F4C1E"/><rect x="25" y="56" width="10" height="64" fill="#FFD204"/><rect x="115" y="56" width="10" height="64" fill="#FFD204"/><rect x="10" y="50" width="130" height="13" rx="6" fill="#FFD204"/><circle cx="75" cy="87" r="24" fill="#FFF3B0" stroke="#E8B400" stroke-width="5"/></svg>',
RUONGM='<svg class="mo" viewBox="0 0 150 134"><ellipse cx="75" cy="122" rx="62" ry="9" fill="#0002"/><path d="M22 46C18 10 40 4 75 4S132 10 128 46Z" fill="#6E3814"/><path d="M30 60L44 30 60 52 75 18 92 52 108 28 122 60Z" fill="#FFE680"/><path d="M36 62L50 42 64 62ZM86 62L100 40 114 62Z" fill="#7FDCCB"/><path d="M58 62L75 34 92 62Z" fill="#FF8A7A"/><rect x="14" y="60" width="122" height="60" rx="9" fill="#8F4C1E"/><rect x="25" y="60" width="10" height="60" fill="#FFD204"/><rect x="115" y="60" width="10" height="60" fill="#FFD204"/><rect x="10" y="55" width="130" height="11" rx="5" fill="#FFD204"/></svg>',
TRUNG=m=>`<svg class="dg" viewBox="0 0 150 134"><ellipse cx="75" cy="122" rx="50" ry="9" fill="#0003"/><path d="M75 6C106 6 124 52 124 80 124 108 102 124 75 124S26 108 26 80C26 52 44 6 75 6Z" fill="${m}"/><path d="M104 22C118 42 124 64 124 80 124 108 102 124 75 124 62 124 50 120 41 113 98 116 116 70 104 22Z" fill="#22264A" opacity=".1"/><g fill="#fff" opacity=".75"><circle cx="58" cy="30" r="8"/><circle cx="94" cy="36" r="6"/><circle cx="38" cy="100" r="7"/><circle cx="108" cy="104" r="8"/><circle cx="74" cy="112" r="5"/></g><circle cx="75" cy="77" r="25" fill="#fff"/></svg>`,
TRUNGM=m=>`<svg class="mo" viewBox="0 0 150 134"><ellipse cx="75" cy="122" rx="50" ry="9" fill="#0003"/><path d="M75 12L83 36 108 36 88 51 96 75 75 60 54 75 62 51 42 36 67 36Z" fill="#FFD204" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M26 76L42 62 56 80 75 62 94 80 108 62 124 76C124 108 102 124 75 124S26 108 26 76Z" fill="${m}"/></svg>`;
let van=null,kDoi=3;const k2=()=>$('g').classList.contains('k2'),cau=()=>$('lop').value.startsWith('b:')?BO[khoa()]||[]:Array(12).fill('');
const oVe=(i,mo)=>k2()?(mo?TRUNGM:TRUNG)(C[(i*3+1)%8]):mo?RUONGM:RUONG,tenCac=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
function moVan(){const c=cau();if(c.length<2)return moSua();daChon=true;van={luot:rnd(kDoi),diem:Array(kDoi).fill(0),o:tron(c).slice(0,24).map(x=>{const [q,...a]=x.split('|');const r=rnd(20);return{q:q.trim(),a:a.join('|').trim(),d:r<7?1:r<13?2:r<17?3:5,cua:-1}}),cu:[]};am(523,0,.12);am(784,.12,.25);ve()}
const luu=()=>van.cu.push(JSON.stringify([van.luot,van.diem,van.o.map(x=>x.cua)]));
function veKho(){const V=van,k=V?V.diem.length:kDoi,c=cau(),n=V?V.o.length:Math.min(24,c.length);$('sdk').hidden=$('mauk').hidden=!!V;$('mk1').setAttribute('aria-pressed',!k2());$('mk2').setAttribute('aria-pressed',k2());$('mo').disabled=!!V;$('lui').hidden=!V||!V.cu.length;$('lop').disabled=$('nhap').disabled=!!V;$('go').disabled=false;$('go').textContent=V?'Finish':c.length<2?'New set':'Start';$('kso').textContent=kDoi+' teams';$('kbot').disabled=kDoi<=2;$('kthem').disabled=kDoi>=6;
 $('luot').textContent=V?`${DOI[V.luot][0]}, choose ${k2()?'an egg':'a chest'}`:c.length<2?'Type your own questions to play':$('lop').value==='o:'?'12 turns, the teacher asks':c.length>24?`24 random questions out of ${c.length}`:`${c.length} questions. How many teams?`;
 $('ruong').style.setProperty('--c',n<=6?n:n<=12?6:n<=16?8:n<=20?10:8);
 $('ruong').replaceChildren(...Array.from({length:n},(_,i)=>{const o=V&&V.o[i],b=the('button','o'+(o&&o.cua>=0?' roi':''));b.innerHTML=oVe(i,0)+oVe(i,1);b.append(the('b',0,o&&o.cua>=0?'+'+o.d:i+1));b.setAttribute('aria-label','Number '+(i+1));if(o&&o.cua>=0)b.style.setProperty('--m',DOI[o.cua][2]);b.disabled=!V||o.cua>=0;b.onclick=()=>moHoi(i);return b}));
 $('bang').replaceChildren(...Array.from({length:k},(_,i)=>{const b=the('button','dd'),m=the('img'),s=the('span',0,DOI[i][0]);m.src=boo(DOI[i][1]);m.alt='';b.style.setProperty('--m',DOI[i][2]);s.prepend(the('strong',0,V?V.diem[i]:0));b.append(m,s);b.setAttribute('aria-pressed',!!V&&V.luot===i);b.disabled=!V;b.onclick=()=>{van.luot=i;ve()};return b}))}
let dangO=-1;const nutHoi=(a,x)=>{['hdung','hsai','hxem','htiep'].forEach(i=>$(i).hidden=!a.includes(i));$(x).focus()};
function moHoi(i){const o=van.o[i],D=DOI[van.luot];dangO=i;$('hdt').src=boo(D[1]);$('qua').className='qua';loaNoi.pause();$('hdoi').textContent=`${D[0]}, question ${i+1}`;$('qua').textContent='';$('hch').className='';$('hch').textContent=o.q||'Listen to your teacher!';$('hda').hidden=true;$('hda').textContent=o.a;$('hoi').hidden=false;hop();nutHoi(o.a?['hdung','hsai','hxem']:['hdung','hsai'],'hdung');am(500,0,.12);am(700,.1,.15)}
const sangLuot=()=>{van.luot=(van.luot+1)%van.diem.length};
function dongHoi(){if(mode==='p'){$('hoi').hidden=true;hop();ve();return $('go').focus()}$('hoi').hidden=true;hop();const x=dangO;dangO=-1;ve();if(van&&van.o.every(o=>o.cua>=0))hetVan();else{const b=$('ruong').children[x];if(b&&!b.disabled)b.focus()}}
$('hxem').onclick=()=>{$('hda').hidden=false;$('hxem').hidden=true;$('hdung').focus()};
$('hsai').onclick=()=>{if(mode==='p')return ketKhoai(false);luu();sangLuot();$('hda').hidden=true;$('hdt').src=boo('cute');$('hdoi').textContent='Not quite. The next team can try it!';$('hch').className='';$('hch').textContent='Good try!';nutHoi(['htiep'],'htiep');wah();setTimeout(()=>{if(!$('hoi').hidden&&$('hch').textContent==='Good try!')noi('good-try')},calm?0:1500);ve()};
$('hdung').onclick=()=>{if(mode==='p')return ketKhoai(true);const o=van.o[dangO];luu();o.cua=van.luot;van.diem[van.luot]+=o.d;sangLuot();$('hda').hidden=true;$('qua').innerHTML=oVe(dangO,1);$('hch').className='dem1';$('hch').textContent='+'+o.d;const kh=KHEN[rnd(KHEN.length)];$('hdoi').textContent=kh[1]+' '+(k2()?(o.d===5?'Golden egg! 5 stars':`The egg has ${o.d} star${o.d>1?'s':''}`):o.d===5?'Golden chest! 5 gems':`The chest has ${o.d} gem${o.d>1?'s':''}`);noi(kh[0]);voTay();nutHoi(['htiep'],'htiep');tada();ve()};
$('htiep').onclick=dongHoi;
$('lui').onclick=()=>{const [l,d,c]=JSON.parse(van.cu.pop());van.luot=l;van.diem=d;van.o.forEach((o,i)=>o.cua=c[i]);ve()};
function hetVan(){const d=van.diem,m=Math.max(...d),T=DOI.filter((_,i)=>d[i]===m).map(x=>x[0]);van=null;ve();if(!m)return;$('moi').textContent=T.length>1?`It is a tie! ${m} point${m>1?'s':''} each`:`The winner, with ${m} point${m>1?'s':''}`;$('ten').textContent=tenCac(T);$('ten').className=T.join('').length>12?'dai':'';$('nx').textContent='New game';voTay();noi('fantastic');$('nx').hidden=false;$('kq').hidden=false;hop();phao();$('nx').focus()}
const mauKho=x=>{$('g').classList.toggle('k1',x!=='2');$('g').classList.toggle('k2',x==='2');try{localStorage.setItem('boo-kho',x)}catch(e){}};try{if(localStorage.getItem('boo-kho')==='2')mauKho('2')}catch(e){}
$('mk1').onclick=()=>{mauKho('1');ve()};$('mk2').onclick=()=>{mauKho('2');ve()};
$('kbot').onclick=()=>{kDoi--;ve()};$('kthem').onclick=()=>{kDoi++;ve()};
/* chuyền khoai nóng: khoai nhảy theo nhạc qua từng bạn, nhanh dần, dừng bất ngờ (hoặc khi thầy cô bấm Stop!); bạn dừng ở đó trả lời câu hỏi */
const KHOAI='<svg viewBox="0 0 100 100" aria-hidden="true"><path class="khoi3" d="M36 14q-6-8 0-15" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path class="khoi3" d="M60 12q-6-8 0-15" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M50 18C78 14 95 36 91 60 87 84 64 95 42 91 17 87 5 68 11 46 16 28 32 20 50 18Z" fill="#C98B4B" stroke="#fff" stroke-width="5"/><path class="do2" d="M50 18C78 14 95 36 91 60 87 84 64 95 42 91 17 87 5 68 11 46 16 28 32 20 50 18Z" fill="#F0532D"/><g fill="#22264A"><circle cx="38" cy="52" r="6"/><circle cx="66" cy="50" r="6"/></g><path d="M42 66q11 12 22-2" stroke="#22264A" stroke-width="5" fill="#fff" stroke-linecap="round"/><g fill="#22264A" opacity=".25"><circle cx="24" cy="62" r="3"/><circle cx="80" cy="66" r="3"/><circle cx="54" cy="32" r="3"/><circle cx="50" cy="84" r="3"/></g></svg>';
const LUA='<svg class="trai" viewBox="0 0 200 110" aria-hidden="true"><path d="M30 104L166 78M34 78L170 104" stroke="#7A4A1C" stroke-width="16" stroke-linecap="round"/><path d="M100 4C116 30 142 40 138 68 135 90 118 98 100 98S64 90 62 68C60 50 76 46 80 26 88 34 92 38 92 44 100 34 102 22 100 4Z" fill="#F7921D"/><path d="M100 42C108 56 120 62 118 76 116 90 108 96 99 96S82 90 82 76C82 66 94 60 100 42Z" fill="#FFD204"/></svg><svg class="bep" viewBox="0 0 200 110" aria-hidden="true"><rect x="28" y="40" width="144" height="62" rx="16" fill="#32469D"/><rect x="18" y="30" width="164" height="16" rx="8" fill="#4A64CF"/><rect x="2" y="52" width="26" height="12" rx="6" fill="#22264A"/><rect x="172" y="52" width="26" height="12" rx="6" fill="#22264A"/><path d="M60 72q10-12 20 0t20 0 20 0 20 0" stroke="#FFD204" stroke-width="7" fill="none" stroke-linecap="round"/></svg>';
let nem=null,bai=[],cho0=[];const N0=()=>on(),
/* mỗi bài 16 phách, mỗi phách 4 nốt móc kép ('.' là ngân, 'x' là gà cục tác), hàng cuối là hợp âm từng phách. Chicken party tự soạn; Can-can (Offenbach) và William Tell (Rossini) đã hết bản quyền */
NHAC={'Chicken party':['C5 . E5 .','G5 . E5 .','A5 . G5 .','E5 . x x','F5 . A5 .','G5 . E5 .','D5 . E5 .','D5 . x x','C5 . E5 .','G5 . E5 .','A5 . C6 .','A5 . x x','G5 . F5 .','E5 . D5 .','C5 . G4 .','C5 . x x','CCFCFCGGCCFFCGCC'],
'Can-can':['C5 . . .','. . . .','D5 . F5 .','E5 . D5 .','G5 . . .','G5 . . .','G5 . A5 .','E5 . F5 .','D5 . . .','D5 . . .','D5 . F5 .','E5 . D5 .','C5 . C6 .','B5 . A5 .','G5 . F5 .','E5 . D5 .','CCGGCCCCGGGGCCGG'],
'William Tell':['G4 . G4 G4','G4 . G4 G4','C5 . D5 .','E5 . G4 G4','G4 . G4 G4','C5 . E5 E5','D5 . B4 .','G4 . G4 G4','G4 . G4 G4','G4 . G4 G4','C5 . D5 .','E5 . C5 E5','G5 . . F5','E5 . D5 .','C5 . E5 .','C5 . G4 G4','CCCCCCGGCCCCCGCC']},
HA={C:[131,330,392],F:[175,349,440],G:[98,294,392]},cao=x=>440*2**(('C D EF G A B'.indexOf(x[0])-9)/12+(+x[1]-4));
function phach(i,d){const B=NHAC[$('bainhac').value],n=B[i%16].split(' '),h=HA[B[16][i%16]];n.forEach((x,k)=>{if(x==='.')return;const s=d*k/4;if(x==='x'){am(1250,s,.05,'square',.05);am(760,s+.03,.05,'square',.05);return}let e=k+1;while(n[e]==='.')e++;am(cao(x),s,d*(e-k)/4*1.5,'square',.055);am(cao(x)*2,s,d*(e-k)/4,'triangle',.05)});am(h[0],0,d*.7,'triangle',.24);am(h[1],d/2,d*.35,'square',.022);am(h[2],d/2,d*.35,'square',.022);am(7000,d/2,.03,'square',.012)}
$('bainhac').replaceChildren(...Object.keys(NHAC).map(x=>the('option',0,x)));$('canhp').onchange=()=>{const x=$('canhp').value;$('g').classList.toggle('p1',x!=='2');$('g').classList.toggle('p2',x==='2');try{localStorage.setItem('boo-khoai',x)}catch(e){}};try{if(localStorage.getItem('boo-khoai')==='2'){$('canhp').value='2';$('canhp').onchange()}}catch(e){}
$('khoai').innerHTML=KHOAI;$('lua').innerHTML=LUA;$('dj').src=boo('listen');
function veKhoai(){const N=on(),n=N.length,W=$('pot').clientWidth||1000,hep=W<620,w=Math.min(1040,W),lx=hep?46:80,ly=hep?34:42,rw=w-2*lx,rh=hep?Math.max(330,n*47-rw):Math.max(300,Math.min(400,(host.classList.contains('to')?innerHeight:760)-330)),r=Math.min(rh/2,hep?70:190),P=document.createElementNS(NS,'path');
 $('vong').style.height=rh+2*ly+(hep?20:30)+'px';P.setAttribute('d',`M${w/2} ${ly+20}H${lx+rw-r}a${r} ${r} 0 0 1 ${r} ${r}V${ly+20+rh-r}a${r} ${r} 0 0 1 ${-r} ${r}H${lx+r}a${r} ${r} 0 0 1 ${-r} ${-r}V${ly+20+r}a${r} ${r} 0 0 1 ${r} ${-r}Z`);const L=P.getTotalLength();
 cho0=N.map((_,i)=>{const q=P.getPointAtLength(L*i/n);return[q.x,q.y]});$('cac').replaceChildren(...N.map((k,i)=>{const s=the('span',0,dai()?String(k+1):all()[k]);s.style.left=cho0[i][0]+'px';s.style.top=cho0[i][1]+'px';return s}));
 if(n)dat(0);$('khoai').hidden=!n;$('khoai').style.display=n?'':'none';$('khoai').style.setProperty('--n',0);
 const v=$('hoibo').value,c=['','No questions'];$('hoibo').replaceChildren(...[c,...Object.keys(BO).map(k=>[k,k])].map(([a,b])=>{const o=the('option',0,b);o.value=a;return o}));$('hoibo').value=v in BO||v===''&&$('hoibo').dataset.co?v:Object.keys(BO)[0]||'';$('hoibo').dataset.co=1}
const dat=i=>{$('khoai').style.transform=`translate(${cho0[i][0]}px,${cho0[i][1]}px)`};
function chuyen0(){const N=on(),n=N.length,dich=rnd(n);ban=daChon=true;$('ds').classList.remove('on');['lop','nhap','re','hoibo','bainhac','canhp','mo'].forEach(i=>$(i).disabled=true);const lan=26+rnd(18),H=lan+((dich-lan)%n+n)%n,c=nem={i:0,dung:false};$('go').textContent='Stop!';$('go').disabled=false;$('con').disabled=true;$('pot').classList.add('nong');$('dj').src=boo('listen');
 (function buoc(){const o=c.i%n,S0=[...$('cac').children];S0.forEach((s,k)=>s.classList.toggle('cham',k===o));
  if(c.i>=H||c.dung&&c.i>2){nem=null;$('pot').classList.remove('nong');$('dj').src=boo('shocked');am(180,0,.5,'sawtooth',.12);am(120,.05,.6,'square',.1);return void setTimeout(()=>trungKhoai(N[o]),900)}
  const p=c.i/H,dt=400-190*p,m=(o+1)%n;$('khoai').style.setProperty('--n',p.toFixed(2));phach(c.i,dt/1000);
  const a=cho0[o],b=cho0[m];if(!calm&&n>1)$('khoai').animate([{transform:`translate(${a[0]}px,${a[1]}px)`},{transform:`translate(${(a[0]+b[0])/2}px,${(a[1]+b[1])/2-44}px) rotate(180deg)`},{transform:`translate(${b[0]}px,${b[1]}px) rotate(360deg)`}],{duration:dt*.85,easing:'ease-in-out',fill:'none'});dat(m);c.i++;setTimeout(buoc,dt)})()}
function trungKhoai(k){ban=false;['lop','nhap','re','hoibo','bainhac','canhp','mo','con'].forEach(i=>$(i).disabled=false);if($('bo').checked)off.add(k);const b=$('hoibo').value,x=all()[k];let q='',a='';if(b&&BO[b]){if(bai.bo!==b||!bai.length){bai=tron(BO[b]);bai.bo=b}const z=bai.pop().split('|');q=z.shift().trim();a=z.join('|').trim()}
 $('hdt').src=boo('shocked');$('hdoi').textContent='Hot potato!';$('qua').className='qua tenk';$('qua').textContent=x;$('hch').className='';$('hch').textContent=q;$('hda').hidden=true;$('hda').textContent=a;$('hoi').hidden=false;hop();am(784,0,.15);am(1047,.12,.3);nutHoi(q?a?['hdung','hsai','hxem']:['hdung','hsai']:['htiep'],q?'hdung':'htiep')}
function ketKhoai(d){const h=KHEN[rnd(KHEN.length)];$('hda').hidden=true;$('hdt').src=boo(d?'cheer':'cute');$('hdoi').textContent=$('qua').textContent;$('qua').textContent='';$('qua').className='qua';$('hch').textContent=d?h[1]:'Good try!';nutHoi(['htiep'],'htiep');if(d){tada();noi(h[0]);voTay()}else{wah();setTimeout(()=>{if(!$('hoi').hidden&&$('hch').textContent==='Good try!')noi('good-try')},calm?0:1500)}}
let rong0=innerWidth;addEventListener('resize',()=>{if(mode==='p'&&!ban&&rong0!==innerWidth){rong0=innerWidth;veKhoai()}});
/* thẻ từ nào biến mất: nhìn thẻ, che lại, Boo lấy bớt và xáo thẻ, lớp đoán từ bị mất.
   Từ vựng: các Day của lớp đang chọn (giaovien/tu/<cấp>.json, do tools/game_words.py tạo) hoặc bộ thầy cô tự ghi */
const taiTu=f=>fetch(G+'giaovien/tu/'+f+'.json').then(r=>{if(!r.ok)throw 0;return r.json()}),anhTu=a=>!a?'':a[0]==='='?G+'theme/fc/i/'+a.slice(1)+'.webp':a[0]==='~'?G+'superkids/assets/pics/'+a.slice(1)+'.webp':G+a;
const TU={},TUMAU=[['cat','=1f431'],['dog','=1f436'],['fish','=1f41f'],['bird','=1f426'],['apple','=1f34e'],['banana','=1f34c'],['ball','=26bd'],['book','=1f4d6'],['car','=1f697'],['star','=2b50'],['sun','=2600-fe0f'],['tree','=1f333']];
const keyTu=w=>w.replace(/\s*\([^)]*\)/g,'').toLowerCase().replace(/’/g,"'").trim().replace(/^(a|an|the|to|some) (?=\S)/,'').replace(/^[ .!?]+|[ .!?]+$/g,'');
let vanM=null,lanM=0,daThay=new Set(),lopM=null;
/* lớp → cấp độ → file từ vựng; "GRF KET B1" dùng file grf-ket-b, chỉ lấy các Day của B1 */
function capLop(){const c=!rieng()&&lop.find(x=>x.lop===khoa());if(!c)return null;const s=String(c.level||String(c.lop).replace(/\s*\d+\s*$/,'')).trim().toLowerCase().replace(/\s+/g,'-'),m=s.match(/^(.*-([a-c]))([1-3])$/);return{lop:c.lop,cap:String(c.level||c.lop).toUpperCase(),f:(m?m[1]:s)+(window.PKC&&PKC.road?PKC.road(c):''),loc:m?(m[2]+m[3]).toUpperCase()+' ·':'',buoi:+c.buoi||0}}
function lay(f){if(TU[f])return;TU[f]=[];TU[f].cho=1;const ep=s=>{TU[f]=s;if(mode==='m'){if(vanM&&vanM.pha==='cho')vanM=null;ve()}};taiTu(f).then(ep,()=>{const x=[];x.hong=1;ep(x)})}
const dauDay=d=>+String(d[0]).match(/\d+/)||0;
function dsDay(){const c=capLop();if(!c)return[];lay(c.f);const L=TU[c.f],F=c.loc?L.filter(d=>d[1].startsWith(c.loc)):L;return F.length?F:L}   /* khoá một lượt 30 buổi (GRF KET A, GRF Flyers…): tên Day không có A1, A2 thì lấy cả khoá */
function menuTu(){const c=capLop(),L=dsDay(),v=$('mtu').value,k=c?c.lop:'',ops=[],o=(a,b)=>{const e=the('option',0,b);e.value=a;return e},nhom=(ten,x)=>{const g=the('optgroup');g.label=ten;g.append(...x);ops.push(g)};
 if(c&&TU[c.f].cho)ops.push(o('','Loading words…'));
 if(L.length){const n=L.filter(d=>dauDay(d)<=c.buoi).length;nhom(c.cap+' words',[...(n>1?[o('t','All lessons so far')]:[]),...L.map((d,i)=>o('d'+i,d[1]))])}
 const B=Object.keys(BO).filter(k=>k!=='Sample quiz');if(B.length)nhom('My words',B.map(k=>o('b:'+k,k)));
 nhom('More',[o('s','Sample words'),o('+','Type my own words…')]);$('mtu').replaceChildren(...ops);
 const co=x=>x&&[...$('mtu').options].some(e=>e.value===x);let moi=v;
 if(lopM!==k||!co(v)){moi=L.length?'d'+Math.max(0,L.reduce((a,d,i)=>dauDay(d)<=(c.buoi||1)?i:a,0)):c&&TU[c.f].cho?'':'s';if(/^b:/.test(v)&&co(v))moi=v}
 if(!(c&&TU[c.f].cho))lopM=k;$('mtu').value=moi}
function tuM(){const v=$('mtu').value;if(v[0]==='b'){lay('anh');const A=TU.anh;return BO[v.slice(2)].map(x=>x.split('|')[0].trim()).filter(Boolean).map(w=>[w,A[keyTu(w)]||''])}
 if(v==='s')return TUMAU;const L=dsDay(),c=capLop();if(v==='t')return L.filter(d=>dauDay(d)<=c.buoi).flatMap(d=>d[2]);return v[0]==='d'&&L[+v.slice(1)]?L[+v.slice(1)][2]:[]}
/* bốc thẻ: ưu tiên từ chưa ra, trong một bàn không trùng từ, không trùng hình */
function boc(){const T=tuM(),n=Math.min(+$('mso').value,T.length),r=[],k1=new Set(),k2=new Set(),lay1=L=>tron(L).forEach(x=>{const k=keyTu(x[0]);if(r.length<n&&!k1.has(k)&&!(x[1]&&k2.has(x[1]))){r.push(x);k1.add(k);if(x[1])k2.add(x[1])}});lay1(T.filter(x=>!daThay.has(x[0])));if(r.length<n){daThay.clear();lay1(T)}return r}
function theTu(x,i,cl){const h=$('mhien').value,f=the('figure',cl||''),a=h!=='0'&&anhTu(x[1]),chu=()=>{f.classList.add('chu');if(!f.querySelector('figcaption'))f.append(the('figcaption',0,x[0]))};f.style.setProperty('--i',i);if(x[0].length>13)f.classList.add('dai');if(a){const m=the('img');m.src=a;m.alt=h==='1'?'':x[0];m.onerror=()=>{m.remove();chu()};f.append(m);if(h==='2'||cl==='ve')f.append(the('figcaption',0,x[0]))}else chu();return f}
function bayThe(L,cl){const n=vanM.the.length,W=$('mat').clientWidth||1000,c=W<620?(n<=4?2:3):n<=5?n:n===6?3:Math.ceil(n/2),cao=host.classList.contains('to')?innerHeight-330:400,h=Math.ceil(n/c);const r=W<620?170:Math.max(120,Math.min(230,(cao/h-12)*1.05));$('mthe').style.setProperty('--c',c);$('mthe').style.setProperty('--r',r+'px');$('mthe').style.maxWidth=W<620?'':c*(r+12)+'px';$('mthe').replaceChildren(...L.map((x,i)=>theTu(x,i,vanM.mat.includes(x)&&vanM.pha==='xong'?'ve':cl)))}
const noiM=s=>{$('mloi').textContent=s};
function huyMat(){lanM++;vanM=null;$('ban').classList.remove('kin');$('ban').style.minHeight=''}
function veMat(){menuTu();$('msua').hidden=$('mtu').value[0]!=='b';if(!vanM){$('ban').style.minHeight='';vanM={pha:'cho',the:boc(),mat:[]};bayThe(vanM.the)}else if(vanM.pha!=='che')bayThe(vanM.pha==='doan'?vanM.con:vanM.the);
 if(vanM.pha==='cho'){const c=capLop();noiM($('mtu').value===''?'Loading words…':vanM.the.length<3?'Choose or type at least 3 words':'Ready to play?')}}
function nutMat(){const p=vanM?vanM.pha:'cho',q=p==='xem'||p==='che'||p==='doan';$('go').textContent=p==='cho'?'Start':p==='xem'?'Cover now':p==='che'?'Shh…':p==='doan'?'Show answer':'Next round';$('go').disabled=p==='che'||p==='cho'&&vanM.the.length<3;['mtu','mso','mmat','mhien','msua','lop','nhap'].forEach(i=>$(i).disabled=q);$('mo').disabled=p==='che';$('chonm').hidden=q;$('mdung').hidden=$('msai').hidden=p!=='doan';$('mten').hidden=p!=='doan'||rieng()||!on().length;$('con').hidden=q||!all().length||rieng()}
function choiMat(){if(!vanM)return;const p=vanM.pha;if(p==='doan')return hienMat(0);if(p==='xem')return cheMat();if(p==='che')return;const L=boc();if(L.length<3)return;$('ds').classList.remove('on');daChon=true;L.forEach(x=>daThay.add(x[0]));const v=vanM={pha:'xem',the:L,mat:[]},id=++lanM;$('ban').style.minHeight='';bayThe(L,'hien');ve0();vaoTam();L.forEach((_,i)=>am(420+i*45,i*.06,.12));let s=L.length+3;
 (function dem(){if(id!==lanM||v.pha!=='xem')return;noiM('Look carefully! '+s);if(!s)return cheMat();if(s<4)am(760,0,.1,'square',.06);s--;setTimeout(dem,1000)})()}
const ve0=()=>{nutMat()};
/* ô chọn ẩn đi thì trang ngắn lại: kéo về cho thấy đủ thẻ */
function vaoTam(){const a=$('mloi').getBoundingClientRect(),b=$('go').getBoundingClientRect();if(a.top<130||b.bottom>innerHeight){$('mloi').style.scrollMarginTop=(host.classList.contains('to')?12:135)+'px';$('mloi').scrollIntoView({behavior:calm?'auto':'smooth',block:'start'})}}
function cheMat(){const v=vanM,id=++lanM;v.pha='che';ve0();noiM('Close your eyes!');$('ban').style.minHeight=$('ban').offsetHeight+'px';$('ban').classList.add('kin');for(let i=0;i<14;i++)am(120+i%2*18,i*.09,.08,'square',.05);
 setTimeout(()=>{if(id!==lanM)return;const k=Math.min(+$('mmat').value,v.the.length-2);v.mat=tron(v.the).slice(0,k);v.con=tron(v.the.filter(x=>!v.mat.includes(x)));bayThe(v.con)},calm?300:1300);
 setTimeout(()=>{if(id!==lanM)return;$('ban').classList.remove('kin');v.pha='doan';hoiMat();ve0();am(300,0,.12);am(620,.08,.3);$('go').focus()},calm?900:3100)}
const hoiMat=t=>noiM((t?t+', what':'What')+(vanM.mat.length>1?` ${vanM.mat.length} words are`:"'s")+' missing?');
$('mten').onclick=()=>{const N=on(),k=N[rnd(N.length)],x=all()[k];if($('bo').checked){off.add(k);if(!on().length)off=new Set(vang)}let i=0;const id=lanM;(function q(){if(id!==lanM||!vanM||vanM.pha!=='doan')return;if(i++<9&&!calm){noiM(all()[N[rnd(N.length)]]+'?');am(880,0,.04,'square',.05);return setTimeout(q,80)}hoiMat(x);am(784,0,.15);am(1047,.12,.3)})()};
$('msai').onclick=()=>{noiM('Good try! Look again');wah();const id=lanM;setTimeout(()=>{if(id===lanM&&vanM&&vanM.pha==='doan')noi('good-try')},calm?0:1500)};
$('mdung').onclick=()=>hienMat(1);
function hienMat(d){const v=vanM;lanM++;v.pha='xong';v.the=[...v.con,...v.mat];bayThe(v.the);const w=v.mat.map(x=>x[0]).join(', ');if(d){const h=KHEN[rnd(KHEN.length)];noiM(h[1]+' It is: '+w);tada();noi(h[0]);voTay()}else{noiM('It is: '+w);am(523,0,.2);am(784,.14,.4)}ve0();$('go').focus()}
$('mtu').onchange=()=>{if($('mtu').value==='+'){$('mtu').value='s';huyMat();ve();return moSua()}daThay.clear();huyMat();ve()};$('mso').onchange=()=>{huyMat();ve()};$('mhien').onchange=()=>ve();$('msua').onclick=()=>moSua($('mtu').value.slice(2));
let rongM=innerWidth;addEventListener('resize',()=>{if(mode==='m'&&vanM&&vanM.pha!=='che'&&rongM!==innerWidth){rongM=innerWidth;$('ban').style.minHeight='';veMat()}});
$('canhm').onchange=()=>{const x=$('canhm').value;$('g').classList.toggle('s1',x!=='2');$('g').classList.toggle('s2',x==='2');try{localStorage.setItem('boo-mat',x)}catch(e){}};try{if(localStorage.getItem('boo-mat')==='2'){$('canhm').value='2';$('canhm').onchange()}}catch(e){}
/* tự nhập: mỗi dòng một mục, lưu thành bộ trên máy này */
function menu(v){const g=(ten,o,p)=>{const e=document.createElement('optgroup');e.label=ten;for(const k in o){const q=document.createElement('option');q.value=p+k;q.textContent=k||'Loading classes…';e.append(q)}return e},c=[];if(mode==='k'){if(Object.keys(BO).length)c.push(g('My sets',BO,'b:'));const o=document.createElement('option');o.value='o:';o.textContent='Teacher asks aloud';c.push(o);$('lop').replaceChildren(...c);if(v)$('lop').value=v;return}if(!Object.keys(LOP).length&&!(window.PKC&&PKC.res)&&lop.length)c.push(g('Classes',{'':[]},'l:'));if(Object.keys(LOP).length)c.push(g('Classes',LOP,'l:'));if(Object.keys(BO).length&&!(mode==='m'&&c.length))c.push(g('My sets',BO,'b:'));$('lop').replaceChildren(...c);if(v)$('lop').value=v}
const dong=()=>$('nd').value.split(/\r?\n/).map(x=>x.replace(/\t+/g,' ').replace(/^\s*\d{1,3}\s*[.)]\s+/,'').trim()).filter(Boolean);
let cu=null;const dem=()=>{const n=dong().length;$('dem').className='';$('dem').textContent=n?`${n} item${n>1?'s':''}. Long questions show as numbers on the wheel.`:'You can paste a list from Word, Excel or Zalo.'};
function moSua(sua){if(ban)return;$('ds').classList.remove('on');cu=typeof sua==='string'?sua:sua===true?khoa():null;$('suah').textContent=cu?'Edit set':'New set';$('tenbo').value=cu||'';$('nd').value=cu?BO[cu].join('\n'):'';$('xoa').hidden=!cu;$('sua').hidden=false;hop();dem();$(cu?'nd':'tenbo').focus()}
const dongSua=()=>{$('sua').hidden=true;hop();$('nhap').focus()},loi=s=>{$('dem').className='loi';$('dem').textContent=s};
$('nhap').onclick=()=>moSua();$('suabo').onclick=()=>moSua(true);$('huy').onclick=dongSua;$('nd').oninput=dem;
$('f').onsubmit=e=>{e.preventDefault();const x=dong();if(x.length<2)return loi('Add at least 2 items, one per line.');if(x.length>60)return loi(`You have ${x.length} items. The limit is 60.`);
 let n=$('tenbo').value.trim(),i=1;if(!n)do n='Set '+i++;while(BO[n]);if(n!==cu&&Object.hasOwn(BO,n))return loi('You already have a set with this name.');
 BO=Object.fromEntries([...Object.entries(BO).map(([k,v])=>k===cu?[n,x]:[k,v]),...(cu?[]:[[n,x]])]);ghi();if(mode==='m'){huyMat();dongSua();ve();$('mtu').value='b:'+n;huyMat();return ve()}xoaOff();goc=0;menu('b:'+n);dongSua();ve()};
$('xoa').onclick=()=>{if($('xoa').dataset.hoi){delete BO[cu];ghi();if(mode==='m'){huyMat();dongSua();return ve()}xoaOff();goc=0;menu();dongSua();ve()}else{$('xoa').dataset.hoi=1;$('xoa').textContent='Tap again to delete';setTimeout(()=>{delete $('xoa').dataset.hoi;$('xoa').textContent='Delete this set'},3000)}};
const xoaOff=()=>{off.clear();vang.clear();doi=null;van=null;if(vanM)huyMat()},hop=()=>host.classList.toggle('hop',!$('sua').hidden||!$('kq').hidden||!$('hoi').hidden||!$('chonG').hidden),CHO=()=>window.PKC&&PKC.res?'No student names yet':'Loading class list…';
/* toàn màn hình: phủ kín cửa sổ (iPhone không cho trang tự mở toàn màn hình), máy nào cho thì mở thật */
const TO=x=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="${x?'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5'}"/></svg>`;
function to(x){host.classList.toggle('to',!!x);document.documentElement.style.overflow=x?'hidden':'';$('to').innerHTML=TO(x);$('to').setAttribute('aria-pressed',!!x);$('to').setAttribute('aria-label',x?'Exit full screen':'Full screen');
 if(x){if(host.requestFullscreen)host.requestFullscreen().catch(()=>{})}else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
$('to').onclick=()=>to(!host.classList.contains('to'));document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&host.classList.contains('to'))to(0)});
/* tên học sinh: PKC.res của trang Teacher (cls.js). Tên gọi ở nhà, không có thì tên cuối; trùng thì thêm tên thật */
function ten(s){const g=s.map(x=>String(x[1]||'').trim()||String(x[0]||'').trim().split(/\s+/).pop()),d=g.map((x,i)=>g.filter(y=>y.toLowerCase()===x.toLowerCase()).length>1&&s[i][1]?x+' '+String(s[i][0]).trim().split(/\s+/).pop():x);return d.map((x,i)=>{const n=d.slice(0,i).filter(y=>y===x).length;return n?x+' '+(n+1):x}).filter(Boolean)}
function nap(){if(ban||mode==='k')return setTimeout(nap,1000);const r=(window.PKC&&PKC.res)||{},cu=$('lop').value,truoc=all().join('|');LOP={};lop.forEach(c=>{const x=r[c.lop];if(x&&x.s&&x.s.length)LOP[c.lop]=ten(x.s)});
 /* chưa ai chọn gì thì đứng ở lớp đầu tiên (lớp học hôm nay) khi tên vừa tải xong */
 menu(daChon?cu:'');if(!$('lop').value)$('lop').selectedIndex=0;if(all().join('|')!==truoc)xoaOff();ve()}
let daChon=false;S.addEventListener('change',e=>{if(e.target===$('lop'))daChon=true});$('f').addEventListener('submit',()=>{daChon=true});
document.addEventListener('pkc:results',nap);$('to').innerHTML=TO(0);nap()
}
window.PKGame={mount:mount};
})();
