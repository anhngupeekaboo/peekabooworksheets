/* 🎓 BÉ THI CAMBRIDGE: danh sách bé sắp thi, điểm từng bài, xem lại cả bài có khoanh đỏ câu sai, nhận xét từng bài và nhận xét tổng gửi phụ huynh, in 3 kiểu.
   PKBeThi.mount(root, { EP, u, p, xem }) vẽ vào một mục của Teacher, Office, Dashboard (xem: chỉ xem, không sửa). PKBeThi.open(họ tên, nickname, cấp độ): cổng gán PKBeThi.vao để mở đúng mục.
   Dữ liệu: Apps Script btc, btc_luu (bé lấy từ nhóm Ôn thi Cambridge, office/onthi.js). Giao bài: PKTeach.assign (assign/teach.js). Gia hạn: giao_han.
   In và tải ảnh đi qua assign/print-lock.js: tài khoản giáo viên chỉ xem, trang in và ảnh phiếu nào cũng có logo chìm. */
(function () {
if (window.PKBeThi) return;
const ROOT = new URL('../', document.currentScript.src).href, LG = ROOT + 'assets/home/logo.png', SITE = 'https://anhngupeekaboo.github.io/peekabooworksheets/';
const CSS = `.bt{--x:#32469D;--d:#22264A;--v:#FFD204;--k:#FFF9DE;--c:#C2410C;--m:#565B80;--l:#EFE3AE;--g:#17633F;--r:#A3121F;color:var(--d);font:600 16px/1.5 Nunito,"Segoe UI",sans-serif;text-align:left;padding:14px 0 40px;overflow-wrap:break-word}
.bt,.bt *{box-sizing:border-box;min-width:0}
.bt h1,.bt h2,.bt h3{font-family:"Baloo 2",Nunito,sans-serif;color:var(--x);line-height:1.15;margin:0}
.bt p{margin:0}
.bt small{font-size:14px;color:var(--m);font-weight:700}
.bt button,.bt select,.bt input,.bt textarea{font:inherit;color:inherit}
.bt button{font-weight:800;font-size:15.5px;line-height:1.2;min-height:44px;border:2px solid var(--x);background:#fff;color:var(--x);border-radius:99px;padding:8px 17px;cursor:pointer}
.bt button:hover{background:#EEF1FB}
.bt button.o{background:var(--c);border-color:var(--c);color:#fff}
.bt button.o:hover{background:#A33509}
.bt button[aria-pressed=true]{background:var(--x);color:#fff}
.bt :focus-visible{outline:3px solid #F7921D;outline-offset:2px}
.bt input:not([type=checkbox]):not([type=radio]),.bt select,.bt textarea{width:100%;min-height:44px;border:2px solid #D9C97F;border-radius:13px;background:#fff;padding:8px 12px;font-size:16px;font-weight:700}
.bt textarea{display:block;resize:vertical;line-height:1.5;field-sizing:content;min-height:74px}
.bt input[type=checkbox],.bt input[type=radio]{width:21px;height:21px;accent-color:var(--x);flex:none;margin:1px 0 0}
.bt h1,.bt h2{text-wrap:balance}
.bt .loc{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px}
.bt .loc input{flex:1 1 230px;width:auto}
.bt .o4{display:flex;flex-wrap:wrap;gap:6px 30px;margin:0 0 16px}
.bt .o4 p{display:flex;align-items:baseline;gap:8px}
.bt .o4 b{font:800 30px/1.1 "Baloo 2",sans-serif;color:var(--x)}
.bt .kh{background:#fff;border:2px solid var(--l);border-radius:22px;padding:16px 18px}
.bt .ds{display:grid;gap:10px}
.bt .ro{display:grid;grid-template-columns:1.25fr .85fr 1.5fr 1.15fr 190px;gap:8px 20px;align-items:center;padding:14px 18px}
.bt .ro h2{font-size:23px}
.bt .ro .nut{display:flex;flex-direction:column;gap:7px}
.bt .ngay b{display:block;font-size:17px}
.bt .gan b{color:var(--r)}
.bt .kn{display:grid;gap:5px}
.bt .kn div{display:grid;grid-template-columns:78px 1fr 44px;gap:9px;align-items:center;font-size:14.5px;font-weight:800}
.bt .kn i{height:11px;border-radius:9px;background:#EBEDF6;overflow:hidden}
.bt .kn u{display:block;height:100%;background:var(--x)}
.bt .kn .y u{background:#D9600B}
.bt .kn em{font-style:normal;text-align:right}
.bt .p{display:inline-block;border-radius:10px;padding:4px 11px;font-weight:800;font-size:14.5px;white-space:nowrap;background:#ECEEF6;color:#474C70}
.bt .p.xg{background:#CDEBD9;color:#12512F}
.bt .p.xy{background:#FFE88A;color:#4A3A00}
.bt .p.xr{background:#FBD0CC;color:#8A1B12}
.bt .ve{border:0;background:none;padding:0 4px;min-height:40px;margin-bottom:6px}
.bt .ve:hover{background:none;text-decoration:underline}
.bt .hs{display:grid;grid-template-columns:1fr 1.25fr;gap:16px;margin-bottom:22px}
.bt .hs h3,.bt .cot h3{font-size:21px;margin-bottom:8px}
.bt .bd{display:flex;align-items:flex-end;gap:10px;height:170px;position:relative;margin-top:14px}
.bt .bd:before{content:"";z-index:0;position:absolute;inset:auto 0 calc(34px + 136px*.8);border-top:2px dashed #C2410C}
.bt .bd div{flex:1;text-align:center;font-size:13px;font-weight:800;line-height:17px;white-space:nowrap}
.bt .bd i{display:block;color:#fff;font-style:normal;padding-top:7px;background:var(--x);border-radius:8px 8px 0 0;max-width:54px;margin:auto}
.bt .bd small{font-size:13px;display:block;height:17px}
.bt .bd button{all:unset;cursor:pointer;display:block;width:100%}
.bt .bd button:focus-visible{outline:3px solid #F7921D}
.bt .td{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;margin:0 0 10px}
.bt .td h2{font-size:26px}
.bt .b{display:grid;grid-template-columns:1.9fr .6fr 1fr 210px;gap:6px 18px;align-items:center;padding:12px 0;border-top:1px solid var(--l)}
.bt .b:first-child{border:0}
.bt .b>.p{justify-self:start}
.bt .b b{font-size:17px}
.bt .b small{display:block}
.bt .loi li{padding:8px 0;border-top:1px solid var(--l);display:flex;gap:10px;justify-content:space-between}
.bt .loi li:first-child{border:0}
.bt .loi{list-style:none;margin:0;padding:0}
.bt .hai{display:grid;grid-template-columns:1.1fr 1fr;gap:18px;align-items:start}
.bt .cot{display:grid;gap:12px}
.bt label.ck{display:flex;gap:9px;font-weight:800;font-size:15.5px;cursor:pointer;padding:5px 0}
.bt label.f{display:block;font-weight:800;color:var(--x)}
.bt label.f>*{margin-top:4px;color:var(--d)}
.bt .cot.nx{position:sticky;top:12px;border:3px solid var(--x)}
.bt .cot.nx{gap:13px}
.bt .nl{display:flex;flex-wrap:wrap;gap:8px}
.bt .lt{border-top:1px solid var(--l);padding:10px 0}
.bt .lt:first-of-type{border:0}
.bt .lt textarea{min-height:50px}
.bt .lt small{display:block;margin:0 0 6px 30px}
.bt .kd{position:relative;display:inline-block;color:var(--r);font-weight:800;padding:1px 9px;margin:3px 6px}
.bt .kd:before{content:"";position:absolute;inset:-4px -5px;border:3px solid #D9152F;border-radius:52% 48% 55% 45%/58% 46% 54% 42%;transform:rotate(-2deg);pointer-events:none}
.bt .xk{color:#0E6B3C;font-weight:900;margin:0 4px}
.bt .nav{display:flex;gap:7px;overflow-x:auto;padding:3px 3px 8px;margin-bottom:8px}
.bt .nav button{flex:none;border-radius:12px;padding:5px 12px;line-height:1.2;border-color:#8FCBA8;color:#125C38}
.bt .nav button.s{border-color:#E9A3AE;color:var(--r)}
.bt .nav button[aria-current]{background:var(--x);border-color:var(--x);color:#fff}
.bt .nav small{display:block;color:inherit}
.bt .gi{background:#fff;border:2px solid var(--l);border-radius:22px;padding:18px 20px;margin-bottom:20px}
.bt .gi h3{text-align:center;font-size:23px;margin:4px 0 12px}
.bt .cr{display:grid;grid-template-columns:1.25fr 1fr;gap:6px 18px;align-items:center;border:2px solid #E5E8F4;border-radius:15px;padding:9px 14px;margin-bottom:9px}
.bt .cr.s{background:#FFF1F3;border-color:#F3A9B5}
.bt .cr .cau{display:flex;gap:11px;align-items:baseline;font-size:17px;line-height:1.75}
.bt .cr .so{flex:none;width:31px;height:31px;line-height:31px;text-align:center;border-radius:50%;background:#F2B600;color:#fff;background:#8A5A00;font-weight:900;font-size:15px}
.bt .cr .con{font-weight:800;color:var(--x);border-bottom:2px solid #A9B5E4;padding:0 7px}
.bt .cr .con:after{content:" ✔";color:#0E6B3C}
.bt .op{display:grid;gap:5px}
.bt .ly{font-size:15.5px}
.bt .ly textarea{min-height:46px;font-size:16px;padding:8px 11px}
.bt .ly>b{color:var(--x);font-size:14.5px}
.bt .gon .cr{grid-template-columns:1fr}
.bt .gon .cr .ly{padding-left:42px}
.bt .o2{display:grid;grid-template-columns:1fr 1fr;gap:12px 18px}
.bt .ph .gi{border:0;padding:0;margin:0}
.bt .ph .gi h3{text-align:center;font-size:20px}
.bt dialog{border:0;border-radius:24px;padding:0;width:min(700px,calc(100vw - 16px));max-height:calc(100dvh - 16px);background:#E9EBF5;color:var(--d)}
.bt dialog::backdrop{background:#1E2246b0}
.bt .dn{position:sticky;bottom:0;background:#fff;border-top:2px solid var(--l);padding:12px 16px;display:flex;flex-wrap:wrap;gap:8px;z-index:2}
.bt .dl{padding:12px 16px 0;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between}
.bt .ph{position:relative;background:#fff;margin:12px 16px 16px;border-radius:20px;padding:16px;display:grid;gap:12px;overflow:hidden}
.bt .ph>*{position:relative}
.bt .ph .lc{position:absolute;left:12%;top:50%;width:76%;opacity:.09;transform:rotate(-18deg);z-index:1;pointer-events:none}
.bt .ph header{background:var(--x);color:#fff;border-radius:16px;padding:12px 14px;display:flex;align-items:center;gap:13px;border-bottom:6px solid var(--v)}
.bt .ph header img{height:42px;background:#fff;border-radius:10px;padding:5px 7px}
.bt .ph header h2{color:#fff;font-size:22px}
.bt .ph header p{color:var(--v);font-size:14.5px;font-weight:800}
.bt .ph header div{flex:1}
.bt .ph header>b{background:var(--v);color:var(--d);border-radius:12px;padding:6px 13px;font:800 25px/1.1 "Baloo 2",sans-serif;white-space:nowrap}
.bt .ph section{border:2px solid var(--l);border-radius:16px;padding:11px 14px}
.bt .ph section h3{font-size:19px;margin-bottom:3px}
.bt .ph section.t{background:#EFF9F2;border-color:#9AD3AF}
.bt .ph section.l{border-color:#F0B4AE}
.bt .ph section.cy{background:#FFF6D2;border-color:#F0CE42}
.bt .ph pre{font:inherit;white-space:pre-wrap;margin:0;overflow-wrap:anywhere}
.bt .ph ul{margin:0;padding-left:21px}
.bt .ph footer{text-align:center;font-size:14px;color:var(--m)}
.bt .tb{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);background:var(--d);color:#fff;border-radius:16px;padding:12px 20px;font-weight:800;max-width:92vw;width:max-content;border:0;margin:0;inset-block-start:auto}
@media(max-width:900px){.bt .b button+button{grid-column:auto}.bt .b:has(button+button) button{grid-column:auto}.bt .b:has(button+button){grid-template-columns:1fr 1fr}.bt .b:has(button+button)>.p{justify-self:end}.bt .ro{grid-template-columns:1fr 1fr}.bt .ro .kn{grid-column:1/-1}.bt .ro .nut{grid-column:1/-1;flex-direction:row}.bt .ro .nut button{flex:1;padding-inline:6px}.bt .hs,.bt .hai{grid-template-columns:1fr}.bt .cot.nx{position:static}.bt .cr{grid-template-columns:1fr}.bt .cr .ly{padding-left:42px}.bt .b{grid-template-columns:1fr auto}.bt .b button{grid-column:1/-1}}
@media(max-width:600px){.bt .o2{grid-template-columns:1fr}.bt .kh,.bt .gi{padding:13px 11px}.bt .cr{padding:9px 10px}.bt .cr .ly,.bt .gon .cr .ly{padding-left:0}.bt .kh{padding:13px}.bt .ph{margin-inline:8px;padding:11px}.bt .ph header{flex-wrap:wrap;gap:8px}.bt .ph header div{flex:1 1 100%;order:3}.bt .ph header>b{margin-left:auto}.bt .o4{gap:2px 18px}.bt .o4 b{font-size:24px}.bt .bd{gap:5px}.bt .dn button{flex:1 1 44%}}
.bt .di{width:min(1060px,calc(100vw - 16px));background:#fff}
.bt .dv{display:grid;grid-template-columns:330px 1fr}
.bt .dv>div:first-child{padding:20px;display:grid;gap:12px;align-content:start}
.bt .kieu{display:grid;gap:8px}
.bt .kieu label{display:flex;gap:11px;border:2px solid #D5DAEC;border-radius:16px;padding:10px 13px;cursor:pointer}
.bt .kieu label:has(:checked){border-color:var(--x);background:#EEF1FB}
.bt .kieu b{display:block;font-size:17px}
.bt .kieu small{display:block;line-height:1.35}
.bt .sot{font-weight:800;font-size:17px;color:var(--g)}
.bt .xt{background:#D9DDEA;padding:16px;overflow:hidden auto;max-height:min(760px,calc(100dvh - 20px))}
.bt .a4{transform:scale(var(--z,1));transform-origin:0 0;width:794px;height:1122px;background:#fff;margin:0 calc(794px*(var(--z,1) - 1)) calc(1122px*(var(--z,1) - 1) + 18px) 0;padding:34px 40px 26px;position:relative;overflow:hidden;display:flex;flex-direction:column}
.bt .a4 .lc{position:absolute;left:14%;top:44%;width:72%;opacity:.1;transform:rotate(-24deg);pointer-events:none;z-index:1}
.bt .a4 .hd{display:flex;gap:14px;align-items:center;border-bottom:3px solid var(--v);padding-bottom:9px;margin-bottom:12px}
.bt .a4 .hd img{height:40px}
.bt .a4 .hd b{font-size:17px}
.bt .a4 .hd span{margin-left:auto;font-size:14px}
.bt .a4 .bd4{flex:1;overflow:hidden}
.bt .a4 .ft{font-size:13px;text-align:center;color:var(--m);padding-top:6px}
.bt .a4 .tb4{display:flex;justify-content:space-between;gap:12px;background:var(--x);color:#fff;border-radius:11px;padding:6px 14px;font-weight:900;font-size:17px;margin:4px 0 10px}
.bt .a4 .nx4{border:2px solid #F0CE42;border-radius:12px;padding:8px 13px;white-space:pre-line;margin-bottom:10px;font-size:15px}
.bt .a4 .gi{border:0;padding:0;margin:0;display:contents}
.bt .a4 .cr{grid-template-columns:1.25fr 1fr}
.bt .a4 .cr .ly{padding-left:0}
.bt .a4 .cr:not(.s){grid-template-columns:1fr}
.bt .a4 .cr{padding:5px 14px;margin-bottom:7px}
.bt .a4 .op{gap:0}
.bt .a4 h3{font-size:20px;margin:5px 0 8px}
.bt .a4 [data-dau]{break-after:avoid}
.bt .a4.tk{padding:22px 26px 16px}
.bt .a4.tk .hd{padding-bottom:4px;margin-bottom:7px}
.bt .a4.tk .hd img{height:27px}
.bt .a4.tk .hd b{font-size:14px}
.bt .a4.tk .hd span{font-size:12px}
.bt .a4.tk .bd4{columns:2;column-gap:20px;column-rule:1px solid #C9CEE2;column-fill:auto;font-size:12.5px;line-height:1.35}
.bt .a4.tk .bd4>*{break-inside:avoid}
.bt .a4.tk .tb4{background:none;color:var(--d);border-bottom:2px solid var(--d);border-radius:0;padding:2px 0;font-size:14px;margin:3px 0 5px}
.bt .a4.tk h3{font-size:14.5px;margin:0 0 3px;text-align:left}
.bt .a4.tk .cr{grid-template-columns:1fr;border:0;background:none;padding:2px 0;margin:0;gap:0}
.bt .a4.tk .cr .cau{font-size:12.5px;line-height:1.55;gap:6px}
.bt .a4.tk .cr .so{background:none;color:var(--d);width:auto;height:auto;line-height:inherit;font-size:12.5px}
.bt .a4.tk .ly{font-size:12px;padding-left:15px}
.bt .a4.tk .ly b,.bt .a4.tk .nx4 b{font-size:12px}
.bt .a4.tk .op{gap:0}
.bt .a4.tk .kd{margin:3px 5px;padding:0 5px}
.bt .a4.tk .kd:before{border-width:2px;inset:-1px -3px}
.bt .a4.tk .nx4{border:0;border-top:1px dashed #8A90B0;border-radius:0;padding:4px 0;font-size:12px;margin-bottom:6px}
.bt .a4.tk .ft{font-size:11px;padding-top:3px}
.bt .a4.sa .bd4,.bt .a4.sa .cr .cau{font-size:14px}
.bt .a4.sa .ly,.bt .a4.sa .ly b,.bt .a4.sa .nx4,.bt .a4.sa .nx4 b,.bt .a4.sa .cr .so{font-size:13.5px}
.bt .a4.sa .cr{padding:5px 0}
@media(max-width:760px){.bt .dv{grid-template-columns:1fr}.bt .xt{max-height:none;padding:10px}}
.bt .dau{margin:2px 0 14px;align-items:flex-start}.bt .dau h2{font-size:clamp(25px,3.4vw,34px)}.bt h3.to{font-size:23px;margin:0}.bt .td{margin:0 0 10px}.bt .cot .td{margin:0}.bt .loc select{width:auto;flex:0 1 200px}.bt .er{color:var(--r);font-weight:800}.bt .kh[role=alert] button{margin-top:8px}
.bt .nt{display:inline-flex;align-items:center;font-weight:800;font-size:15.5px;min-height:44px;border:2px solid var(--x);background:#fff;color:var(--x);border-radius:99px;padding:8px 17px;text-decoration:none}.bt .nt:hover{background:#EEF1FB}
.bt .im{display:inline-block;height:92px;width:auto;max-width:100%;object-fit:contain;border-radius:10px;vertical-align:middle;margin:2px 0}.bt .kd .im,.bt .con .im{height:64px;margin-left:6px}.bt .ph4{margin:14px 0 8px;font:800 18px/1.3 "Baloo 2",Nunito,sans-serif;color:var(--x)}.bt .ph4:first-child{margin-top:0}.bt .cau>div{flex:1}.bt .op>div{line-height:2.1}.bt .kd{max-width:100%}.bt .them{border-top:1px solid var(--l);padding-top:13px;align-items:center}.bt .luu button{min-height:34px;padding:4px 12px;font-size:14px;margin-left:6px}.bt .luu.er{color:var(--r)}.bt .han{align-items:end;padding:0 0 14px}.bt .han input{width:190px}.bt .han span{align-self:center;font-weight:800}
.bt textarea:disabled,.bt input:disabled{opacity:1;color:inherit;-webkit-text-fill-color:currentColor}.bt textarea,.bt input{-webkit-user-select:text;user-select:text}.bt button:disabled{opacity:.6;cursor:default}.bt .dn small{flex:1 1 100%}.bt .di>.kh{margin:20px}.bt .a4 .hd{height:53px;flex:none;overflow:hidden}.bt .a4.tk .hd{height:34px}.bt .a4 .im{height:74px}.bt .a4 .kd .im{height:48px}.bt .a4.tk .im{height:52px}.bt .a4.tk .kd .im{height:38px}.bt .a4 .ph4{font-size:16px;margin:6px 0 5px}.bt .a4.tk .ph4{font-size:12.5px;margin:4px 0 2px}.bt .a4 .cau{line-height:1.6}.bt .a4 .op>div{line-height:1.7}.bt .a4.tk .op>div{line-height:1.5}.bt .b.cg{grid-template-columns:1.9fr .8fr auto auto}.bt.bt-pin{display:none}
@media(max-width:900px){.bt .b.cg{grid-template-columns:1fr 1fr}.bt .b.cg>.p{justify-self:end}.bt .b.cg button{grid-column:auto}}@media(max-width:600px){.bt .im{height:76px}}
@media print{.bt .a4{transform:none;margin:0;break-after:page;print-color-adjust:exact;-webkit-print-color-adjust:exact}.bt .a4 *{print-color-adjust:exact;-webkit-print-color-adjust:exact}.bt .a4:last-child{break-after:auto}.bt.bt-pin{padding:0}}`;
/* loại lỗi: [tên, cách cải thiện, vì sao sai khi đề không có lời giải] */
const LOI = {
trong:['Bỏ trống câu','Câu nào chưa chắc con vẫn chọn hoặc đoán, không để trống câu nào.','Con chưa trả lời câu này.'],
ct:['Viết sai chính tả','Mỗi ngày nghe và viết lại 5 từ hay sai, viết xong tự đọc lại từng chữ cái.','Con viết gần đúng, cần xem lại chính tả.'],
so:['Nhầm số, giờ, ngày','Luyện nghe cặp dễ nhầm như 13 và 30, 8.15 và 8.50. Lần nghe thứ hai chỉ để kiểm tra số.','Con nhầm số.'],
qk:['Động từ thì quá khứ','Ôn bảng động từ bất quy tắc 10 từ mỗi ngày. Thấy yesterday, last week thì đổi động từ.','Động từ ở đây dùng thì quá khứ.'],
dang:['Dạng của từ','Nhìn từ đứng trước chỗ trống để biết cần thêm -ing, -ed hay giữ nguyên.','Con dùng chưa đúng dạng của từ.'],
gt:['Giới từ và cụm từ cố định','Học cả cụm, ví dụ good at, interested in, by train, không học từng từ lẻ.','Con dùng chưa đúng giới từ.'],
mao:['Mạo từ a, an, the','Chép xong nhìn lại trong bài xem đứng trước từ đó có a, an, the hay không.','Con thiếu hoặc thừa a, an, the.'],
dt:['Danh từ số ít, số nhiều','Nhìn từ đứng trước chỗ trống: a, an đi với số ít; some, two, many đi với số nhiều.','Con thiếu hoặc thừa chữ s ở cuối từ.'],
ch:['Chép thiếu hoặc thừa chữ','Viết xong đọc lại cả câu, đếm số từ và so với yêu cầu của đề.','Con viết thiếu hoặc thừa từ.'],
hoi:['Trả lời chưa khớp câu hỏi','Khoanh từ để hỏi (what, when, who, how long) trước khi chọn câu trả lời.','Câu con chọn chưa trả lời đúng câu hỏi.'],
noi:['Từ nối because, so, but','Đọc cả hai vế câu, hỏi vế nào là lý do, vế nào là kết quả.','Con chọn chưa đúng từ nối.'],
ss:['So sánh hơn, so sánh nhất','Thấy than thì dùng so sánh hơn, thấy the và in the class thì dùng so sánh nhất.','Con dùng chưa đúng dạng so sánh.'],
np:['Chọn sai từ ngữ pháp','Đọc cả câu, thử từng lựa chọn vào chỗ trống rồi mới chọn.','Từ con chọn chưa hợp với câu.'],
bay:['Nghe nhầm thông tin gây nhiễu','Người nói hay đổi ý. Nghe hết đoạn rồi mới chọn, chú ý but, actually, not.','Con chọn thông tin gây nhiễu trong bài nghe.'],
doc:['Đọc chưa kĩ chi tiết','Gạch từ khoá trong câu hỏi, tìm đúng đoạn trong bài rồi so từng chi tiết.','Con đọc chưa kĩ chi tiết trong bài.'],
noit:['Nối nhầm người hoặc chỗ trong tranh','Nghe kĩ quần áo, hành động, chỗ đứng của từng người rồi mới nối.','Con nối chưa đúng chỗ.'],
mau:['Nhầm màu','Nghe tên đồ vật và vị trí trước, rồi nghe màu.','Con tô chưa đúng màu.'],
tu:['Chọn chưa đúng từ cần điền','Đọc cả câu, đoán chỗ trống cần danh từ, động từ hay tính từ rồi mới viết.','Từ con viết chưa đúng với bài.']};
/* chú ý khi vào phòng thi */
const CY = {
STARTERS:['Listening khoảng 20 phút, mỗi phần nghe hai lần. Lần hai để kiểm tra lại.','Reading & Writing có 20 phút, gặp câu khó thì làm câu khác trước.','Viết từ đủ chữ cái, viết rõ ràng.','Không bỏ trống câu nào, làm sai không bị trừ điểm.','Speaking: nghe chưa rõ thì nói “Sorry, I don’t understand.”'],
MOVERS:['Listening nghe hai lần. Lần một viết đáp án, lần hai kiểm tra lại.','Reading & Writing có 30 phút, gặp câu khó thì làm câu khác trước.','Chép từ trong bài thì nhìn lại từng chữ cái.','Không bỏ trống câu nào, làm sai không bị trừ điểm.','Speaking: chỉ vào tranh và nói câu ngắn, không cần vội.'],
FLYERS:['Listening nghe hai lần. Lần một viết đáp án, lần hai kiểm tra lại.','Reading & Writing có 40 phút, để lại 5 phút cuối soát chính tả.','Part 7 viết ít nhất 20 từ, đủ ý cho cả ba tranh.','Không bỏ trống câu nào, làm sai không bị trừ điểm.','Speaking: nghe chưa rõ thì nói “Can you say that again, please?”'],
KET:['Reading & Writing có 60 phút, để khoảng 20 phút cho Part 6 và Part 7.','Part 6 viết từ 25 từ, Part 7 viết từ 35 từ, trả lời đủ các ý đề hỏi.','Listening nghe hai lần. Lần một viết đáp án, lần hai kiểm tra lại.','Không bỏ trống câu nào, làm sai không bị trừ điểm.','Speaking: trả lời thêm lý do với because, hỏi lại bạn cùng thi.'],
PET:['Reading có 45 phút, làm câu chắc trước rồi quay lại câu khó.','Writing có 45 phút, mỗi bài khoảng 100 từ, trả lời đủ các ý đề hỏi.','Listening nghe hai lần. Lần một viết đáp án, lần hai kiểm tra lại.','Không bỏ trống câu nào, làm sai không bị trừ điểm.','Speaking: nói trọn câu, thêm lý do và hỏi ý kiến bạn cùng thi.']};
const MUC = ['Sẵn sàng đi thi','Cần ôn thêm một vài phần','Cần kèm thêm trước ngày thi'], TT = [['Chưa nhận xét','xr'],['Bản nháp','xy'],['Đã gửi phụ huynh','xg']], CAPT = { STARTERS:'Starters', MOVERS:'Movers', FLYERS:'Flyers', KET:'KET', PET:'PET' };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), khongDau = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase(), z = n => ('0' + n).slice(-2);
const homNay = () => new Date(Date.now() + 252e5).toISOString().slice(0, 10), ngay = t => { const d = new Date(t + 252e5); return d.getUTCDate() + '/' + (d.getUTCMonth() + 1); }, dm = d => +d.slice(8, 10) + '/' + +d.slice(5, 7), con = d => Math.round((Date.parse(d) - Date.parse(homNay())) / 864e5), conT = b => { const n = con(b.thi); return n > 0 ? 'Còn ' + n + ' ngày' : n ? 'Đã thi' : 'Hôm nay thi'; };
const coTen = s => String(s || '').replace(/^(M[sr])\.\s*/, '$1 ');

let O = null, R = null, m = null, dg = null, di = null, tbE = null, V = { k: 'ds' }, L = null, KHO = null, luc = 0, loiTai = '', dangTai = null, cap = '', tim = '', gvLoc = '', xemHet = false, lanDau = false, hetBai = false;
const CT = {}, NXD = {}, SO = {};   /* từng câu theo mã lượt làm; nhận xét đầy đủ theo bé; việc lưu theo bé + bài */
const goi = b => fetch(O.EP, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, keepalive: b.type === 'btc_luu' && JSON.stringify(b).length < 6e4, body: JSON.stringify(Object.assign({ gv: O.u, pw: O.p }, b)) }).then(r => r.json(), () => ({ ok: false, error: 'Mạng đang chậm. Bấm lại giúp nhé.' })).then(j => { if (!j.ok && j.error === 'missing name') j.error = 'Phần Bé thi Cambridge chưa được bật trên máy chủ.'; return j; }, () => ({ ok: false, error: 'Máy chủ đang bận. Thử lại sau ít phút nhé.' }));
const laGv = () => !!(window.PKPrintLock && PKPrintLock.gv()), chiXem = () => !!(O.xem || window.PK_XEM);

/* ---------- bài: tên và kĩ năng đọc từ địa chỉ (cambridge/giao.json) ---------- */
function tenBai(u, t, cap) {
  const D = KHO && KHO[cap.toLowerCase()], x = u.match(/#\/t\/([^\/]+)\/(p|full)\/([^\/?]+)/); let kn = '', ten = '', ngan = '';
  if (D && x) {
    const p = D.p.find(y => y[0] === x[1]), f = D.f.find(y => y[0] === x[1]);
    if (f) { const k = D.k.find(y => x[2] === 'full' ? y[0] === x[3] : y[2].some(z => z[0] === x[3])), y = k && k[2].find(z => z[0] === x[3]), kt = /^W\d/.test(x[3]) ? 'Writing' : /^R\d/.test(x[3]) ? 'Reading' : k && k[1]; if (k) { ten = f[1] + ' · ' + (y ? kt + ' ' + y[1] : 'Cả đề ' + k[1]); kn = /^W\d|^W$/.test(x[3]) ? 'W' : x[3][0]; ngan = y ? x[3].replace('RW', 'R') : 'Cả ' + (k[0] === 'RW' ? 'R' : k[0]); } }
    else if (p && !(cap === 'STARTERS' && /^s\d+$/.test(x[1]) && f)) { ten = p[1].replace('R&W', 'Reading & Writing') + ' · PRACTICE ' + x[3].replace(/^b/, ''); kn = p[1][0]; ngan = p[1].replace(/^(R&W|Reading & Writing|Listening|Reading|Writing|Speaking) Part /, (_, a) => a[0]); }
  }
  if (!ten) { ten = String(t || '').replace(new RegExp('^' + CAPT[cap] + ' · ', 'i'), '') || 'Bài luyện thi'; kn = /listening/i.test(ten) ? 'L' : /writing part [67]|^writing/i.test(ten) ? 'W' : /speaking/i.test(ten) ? 'S' : 'R'; const n = ten.match(/part (\d+)/i); ngan = kn + (n ? n[1] : ''); }
  return { ten, kn, ngan, id: x ? x[1] : '', loai: x ? x[2] : '', ma: x ? x[3] : '' };
}
function gan(b) {
  const M = {}; b.bai.forEach(r => (M[r.u] = M[r.u] || []).push(r));
  b.B = Object.keys(M).map(u => {
    const r = M[u].slice().sort((x, y) => x.at - y.at), d = r[0], c = r[r.length - 1], co = +c.n > 0 && c.l !== '', T = tenBai(u, c.t, b.cap);
    return Object.assign(T, { be: b, u, at: c.at, co, l: +c.l, n: +c.n, f: d.f === '' ? +d.l : +d.f, n1: +d.n, ids: [...new Set([d.id, c.id])].filter(Boolean), lan: r.reduce((s, x) => s + Math.max(1, (String(x.s).match(/(Lần|Sửa) \d+:/g) || []).length), 0) });
  }).sort((x, y) => x.at - y.at);
  const da = {}; b.cho = b.cho.filter(x => { if (M[x.u] && M[x.u].some(r => r.at > x.at) || da[x.u]) return false; da[x.u] = 1; x.ten = tenBai(x.u, x.t, b.cap).ten; return true; });
  return b;
}
const cham = b => b.B.filter(B => B.co && B.kn !== 'S'), pt = B => Math.round(B.l / B.n * 100), mau = p => p >= 80 ? 'xg' : p >= 50 ? 'xy' : 'xr', tt = B => (B.be.nx[B.u] || {}).tt || 0, choNx = b => cham(b).filter(B => tt(B) < 2).length;
const tb = (b, k) => { const A = cham(b).filter(B => B.kn === k), n = A.reduce((s, B) => s + B.n, 0); return n ? Math.round(A.reduce((s, B) => s + B.l, 0) / n * 100) : null; };
const KNT = b => b.cap === 'PET' ? [['L', 'Listening'], ['R', 'Reading']] : [['L', 'Listening'], ['R', 'R & W']];
const kn = b => `<div class="kn">${KNT(b).map(([k, t]) => { const p = tb(b, k); return `<div class="${p != null && p < 80 ? 'y' : ''}">${t}<i><u style="width:${p || 0}%"></u></i><em>${p == null ? '–' : p + '%'}</em></div>`; }).join('')}</div>`;

/* ---------- từng câu bé trả lời ---------- */
const dau = B => { const x = CT[B.ids[0]]; return x && x[0] ? x[0].c : null; }, cuoi = B => { const x = CT[B.ids[B.ids.length - 1]]; return x && x.length ? x[x.length - 1].c : null; };
const saiCua = c => (c || []).map((q, j) => q[2] ? -1 : j).filter(j => j >= 0);
function taiCau(A) {
  const I = [...new Set(A.flatMap(B => B.ids))].filter(i => !(i in CT)), b = A[0] && A[0].be; if (!I.length) return Promise.resolve('');
  const lo = []; while (I.length) lo.push(I.splice(0, 10)); let loi = '';
  const chay = () => { const x = lo.shift(); return x ? goi({ type: 'btc', be: b.id, ids: x }).then(j => { if (j.ok) x.forEach(i => { CT[i] = j.ct[i] || []; CT[i].forEach(y => { let p = ''; y.c.forEach(q => { const k = String(q[0] || '').match(/^(\w)[^·]*Part (\d+)[^·]* · /); if (k) p = k[1] + k[2]; q.p = p; }); }); }); else loi = j.error; return chay(); }) : 0; };
  return Promise.all([chay(), chay(), chay()]).then(() => loi);
}
const taiNx = b => NXD[b.id] ? Promise.resolve('') : goi({ type: 'btc', be: b.id }).then(j => { if (!j.ok) return j.error; NXD[b.id] = j.nx; Object.keys(j.nx).forEach(k => { b.nx[k] = j.nx[k]; }); return ''; });

/* ---------- đoán loại lỗi từ câu trả lời và đáp án ---------- */
const BQT = 'go went,see saw,buy bought,take took,make made,have had,eat ate,drink drank,come came,get got,give gave,find found,fall fell,run ran,swim swam,write wrote,read read,ride rode,drive drove,fly flew,sing sang,sit sat,stand stood,tell told,say said,think thought,bring brought,catch caught,teach taught,leave left,lose lost,meet met,sleep slept,feel felt,keep kept,know knew,grow grew,throw threw,draw drew,wear wore,win won,begin began,break broke,choose chose,speak spoke,wake woke,build built,send sent,spend spent,put put,is was,are were,do did,can could,hear heard,hold held,hide hid,become became,understand understood'.split(',').map(x => x.split(' '));
const GT = ' in on at to for from of with by about into over under behind between near above below next up down off across through during since until after before '.split(' ').filter(Boolean), NOI = ['because', 'so', 'but', 'and', 'or', 'when', 'while', 'if', 'although', 'than'], MAU = ['red', 'blue', 'green', 'yellow', 'pink', 'purple', 'orange', 'brown', 'black', 'white', 'grey', 'gray'];
const lev = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[b.length]; };
const chuan = s => String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9':. ]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/\.$/, '');
function loai(q, B) {
  const a0 = String(q[1] || ''), d0 = String(q[3] || ''), CH = /^[A-H](\s*[–.\-]\s*|$)/, chon = CH.test(d0) || CH.test(a0), P = B.cap2 + (q.p || B.ngan); if (!a0 && !q[5]) return 'trong'; if (/^Nối sai/.test(a0)) return 'noit';
  const a = chuan(a0.replace(CH, '')), d = chuan(d0.replace(CH, '')), hop = (A, B2) => A.includes(a) && B2.includes(d); if (hop(MAU, MAU)) return 'mau';
  if (/^(yes|no|true|false|tick|cross)$/.test(d) || !d && B.kn !== 'L') return 'doc';
  if (chon && !/(MOVERS|FLYERS)R4|KETR4|PETR5/.test(P)) return B.kn === 'L' ? 'bay' : /(MOVERS|FLYERS)R2/.test(P) ? 'hoi' : 'doc'; if (!d) return 'bay';
  if (hop(NOI, NOI)) return 'noi'; if (hop(GT, GT)) return 'gt';
  if (/\d/.test(d) && (/\d/.test(a) || /^[\d:. ]+$/.test(d))) return 'so';
  const bo = x => x.replace(/\b(a|an|the) /g, ''); if (bo(a) === bo(d)) return 'mao'; if (a + 's' === d || d + 's' === a || a + 'es' === d || d + 'es' === a) return 'dt';
  if (BQT.some(([x, y]) => d === y && (a === x || a === x + 'ed' || a === x + 'd' || a === x + 's')) || a + 'ed' === d || a + 'd' === d) return 'qk';
  if (/er$|est$|^(more|most|better|best|worse|worst)\b/.test(d) && (a.slice(0, 3) === d.slice(0, 3) || /^(more|most|good|bad)\b/.test(a))) return 'ss';
  if (a + 'ing' === d || d + 'ing' === a || d + 'ed' === a || d + 'd' === a) return 'dang';
  const X = a.split(' '), Y = d.split(' '); if (X.length < Y.length && X.every(w => Y.includes(w)) || Y.length < X.length && Y.every(w => X.includes(w))) return 'ch';
  if (a.replace(/ /g, '') === d.replace(/ /g, '') || Math.max(a.length, d.length) > 3 && lev(a, d) <= (Math.max(a.length, d.length) > 6 ? 2 : 1)) return 'ct';
  return chon ? 'np' : B.kn === 'L' ? 'bay' : 'tu';
}
const lois = b => { const o = {}; b.B.forEach(B => saiCua(dau(B)).forEach(j => { const q = dau(B)[j], k = loai(q, B), x = o[k] = o[k] || { k, n: 0, v: [] }; x.n++; if (q[1] && q[3] && String(q[1]).length < 40 && !x.v.some(y => y[3] === q[3])) x.v.push(q); })); return Object.values(o).sort((a, c) => c.n - a.n); };

/* ---------- bản nháp ---------- */
function nhap(B) {
  const c = cuoi(B), S = saiCua(c), D = {}, T = (S.forEach(j => { const k = loai(c[j], B); D[k] = (D[k] || 0) + 1; }), Object.keys(D).sort((x, y) => D[y] - D[x]).slice(0, 4)), n = B.be.goi, het = B.co && B.l >= B.n;
  return { tot: het ? `${n} làm đúng tất cả các câu. Con đọc đề rất kĩ.` : B.lan > 1 && B.n1 === B.n && B.f < B.l ? `${n} làm lại bài và tăng từ ${B.f}/${B.n} lên ${B.l}/${B.n}. Con biết tự sửa lỗi của mình.` : `${n} làm đúng ${B.l}/${B.n} câu và hoàn thành đủ bài.`,
    loi: het ? 'Bài này con không có lỗi sai.' : T.map(k => '• ' + LOI[k][0]).join('\n'), cai: het ? 'Con làm tiếp Part này ở đề mới để giữ phong độ.' : T.map(k => '• ' + LOI[k][1]).join('\n'), nhan: het ? 'Ba mẹ khen con giúp cô nhé.' : c ? 'Ba mẹ nhắc con đọc lại các câu sai trong phiếu giúp cô nhé.' : 'Ba mẹ nhắc con xem lại bài giúp cô nhé.' };
}
const nxd = (b, k) => ((NXD[b.id] || {})[k] || {}).d || {};
const nx = B => Object.assign(nhap(B), { gc: {} }, nxd(B.be, B.u));
function nhapT(b) {
  const A = lois(b), l = tb(b, 'L'), r = tb(b, 'R'), co = [l, r].filter(x => x != null), t = co.length ? Math.min(...co) : 0, RT = b.cap === 'PET' ? 'Reading' : 'Reading & Writing', n = con(b.thi), nh = n > 14 ? ['Tuần này', 'Tuần sau', 'Trước ngày thi'] : n > 6 ? ['Mấy ngày này', 'Tuần sau', 'Trước ngày thi'] : ['Hôm nay', 'Ngày mai', 'Trước ngày thi'];
  return { muc: t >= 80 ? 0 : t >= 60 ? 1 : 2, manh: !co.length ? '' : `${co.length < 2 || l === r ? `${b.goi} đúng ${co[0]}% ở phần ${l == null ? RT : l === r ? 'Listening và ' + RT : 'Listening'}.` : `${b.goi} mạnh hơn ở phần ${l > r ? 'Listening' : RT} (${Math.max(l, r)}%).`} Con đã hoàn thành ${b.B.length} bài luyện${b.B.some(B => B.lan > 1) ? ' và chịu khó làm lại bài sai' : ''}.`,
    noi: '', them: '', on: A.slice(0, 3).map((x, i) => `${nh[i]}: sửa lỗi ${LOI[x.k][0].toLowerCase()}.`).concat('Hai ngày cuối: xem lại câu sai, ngủ sớm, không làm đề mới.').join('\n'), nhan: `Chúc ${b.goi} bình tĩnh và tự tin. Cô tin con làm được!` };
}
const nxT = b => Object.assign(nhapT(b), { boL: {}, cach: {}, boC: {} }, nxd(b, 'tong'));

/* ---------- lưu: tự lưu 1,2 giây sau khi ngừng gõ; người khác vừa sửa thì hỏi, không ghi đè ---------- */
const khoaL = () => V.be.id + ' ' + V.key;
function bao(t) { clearTimeout(bao.h); tbE.textContent = t; try { tbE.hidePopover(); } catch (e) {} try { tbE.showPopover(); } catch (e) {} bao.h = setTimeout(() => { try { tbE.hidePopover(); } catch (e) {} }, 3400); }
function veTt() { const x = V.key && R.querySelector('#bt-tt'), s = V.key && SO[khoaL()], n = V.key && V.be.nx[V.key] || {}; if (!x) return; const t = TT[n.tt || 0]; x.textContent = t[0]; x.className = 'p ' + t[1];
  const o = R.querySelector('#bt-luu'); o.className = 'luu' + (s && s.loi ? ' er' : ''); o.textContent = s && s.loi ? s.loi : s && (s.hen || s.chay) ? 'Đang lưu…' : n.sua ? 'Đã lưu ' + n.sua.slice(11, 16) + ' ngày ' + dm(n.sua) + ' · ' + coTen(n.ai) + (n.tt === 2 && n.gui && n.sua > n.gui ? '. Có sửa sau khi gửi.' : '') : 'Bản nháp được viết sẵn từ câu con sai. Sửa trong ô, web tự lưu.';
  if (s && s.trung) { const a = document.createElement('button'), c = document.createElement('button'); a.textContent = 'Lấy bản mới'; a.dataset.lay = 1; c.textContent = 'Giữ bản đang mở'; c.dataset.giu = 1; o.append(' ', a, ' ', c); } else if (s && s.loi) { const a = document.createElement('button'); a.textContent = 'Lưu lại'; a.dataset.lai = 1; o.append(' ', a); } }
function ghi(f, ngayLap, gui) {
  if (chiXem()) return; const b = V.be, k = V.key, id = khoaL(), N = NXD[b.id], o = N[k] = N[k] || { tt: 0, d: {} }, s = SO[id] = SO[id] || { b, k, t: V.B ? V.B.ten : 'Nhận xét tổng' }; o.d = o.d || {}; if (f) f(o.d); if (gui) { o.tt = 2; s.gui = 1; } else o.tt = Math.max(1, o.tt || 0); b.nx[k] = o;
  s.moi = 1; clearTimeout(s.hen); s.hen = setTimeout(() => luu(id), ngayLap ? 0 : 1200); veTt();
}
function luu(id, ep) {
  const s = SO[id]; clearTimeout(s.hen); s.hen = 0; if (s.chay) return; const o = NXD[s.b.id][s.k], gui = s.gui; s.chay = 1; s.moi = 0; s.loi = ''; s.trung = null; veTt();
  return goi({ type: 'btc_luu', be: s.b.id, bai: s.k, t: s.t, tt: o.tt, d: o.d, cu: o.sua || '', gui: gui ? 1 : 0, ep: ep ? 1 : 0 }).then(j => {
    s.chay = 0; if (j.ok) { Object.assign(o, j.nx); s.b.nx[s.k] = o; if (gui) s.gui = 0; if (s.moi) { if (!s.hen) s.hen = setTimeout(() => luu(id), 300); } } else { s.moi = 1; s.loi = j.error || 'Chưa lưu được.'; s.trung = j.trung; } if (V.be === s.b) veTt(); return j.ok;
  });
}
addEventListener('pagehide', () => Object.keys(SO).forEach(id => { if (SO[id].hen) luu(id); }));

/* ---------- tải danh sách ---------- */
function tai(moi) {
  if (dangTai) return dangTai; loiTai = '';
  return dangTai = Promise.all([goi({ type: 'btc', moi: moi ? 1 : 0 }), KHO || fetch(ROOT + 'cambridge/giao.json').then(r => r.json()).then(j => { KHO = j; }, () => {})]).then(([j]) => {
    dangTai = null; if (!j.ok) { loiTai = j.error; if (V.k === 'ds') ve(1); return; } luc = Date.now();
    L = j.be.map(gan); L.forEach(b => b.B.forEach(B => { B.cap2 = b.cap; }));
    L.forEach(b => { const N = NXD[b.id]; if (N) { Object.keys(N).forEach(k => { const s = SO[b.id + ' ' + k], n = b.nx[k]; if (s && (s.hen || s.chay || s.moi)) b.nx[k] = N[k]; else if (!n || n.sua !== N[k].sua) delete NXD[b.id]; }); if (NXD[b.id] && Object.keys(b.nx).some(k => !N[k])) delete NXD[b.id]; } });
    if (V.be) { const b = L.find(x => x.id === V.be.id), B = V.B && b && b.B.find(x => x.u === V.B.u); if (!b || V.B && !B) V = { k: 'ds' }; else { V.be = b; if (B) V.B = B; } }
    if (V.cho) { const x = V.cho; V = { k: 'ds' }; const b = L.find(y => y.n === x[0] && (y.k || '') === (x[1] || '') && (!x[2] || y.cap === x[2])); if (b) return di2('be', b); }
    if (!R.contains(document.activeElement) || !/TEXTAREA|INPUT/.test(document.activeElement.tagName)) ve(1);
  });
}
function di2(k, b, B) { V = { k, be: b, B, key: k === 'bai' ? B.u : k === 'tong' ? 'tong' : '' }; xemHet = lanDau = hetBai = false; ve(); const y = R.getBoundingClientRect().top + scrollY - 90; if (scrollY > y) scrollTo(0, Math.max(0, y)); }
const cho = t => `<p class="kh" role="status">${t}</p>`, loiO = t => `<div class="kh" role="alert"><p class="er">${esc(t)}</p><button data-tai>Tải lại</button></div>`, dauM = (a, b) => `<div class="td dau"><div><h2>${esc(a)}</h2><small>${esc(b)}</small></div></div>`;

function ds() {
  if (!L) { m.innerHTML = dauM('Bé thi Cambridge', 'Điểm, bài làm, nhận xét của từng bé cho tới ngày thi') + (loiTai ? loiO(loiTai) : cho('Đang tải danh sách bé thi…')); return; }
  const caps = Object.keys(CAPT).filter(c => L.some(b => b.cap === c)), gvs = [...new Set(L.map(b => b.gv).filter(Boolean))].sort(), A = L.filter(b => (!cap || b.cap === cap) && (!gvLoc || b.gv === gvLoc) && khongDau([b.goi, b.n, b.lop, b.gv].join(' ')).includes(khongDau(tim))), sap = A.filter(b => con(b.thi) >= 0), X = sap.concat(A.filter(b => con(b.thi) < 0));
  const the = b => { const n = choNx(b), x = (b.nx.tong || {}).tt; return `<article class="kh ro"><div><h3>${esc(b.goi)}</h3><small>${b.goi === b.n ? '' : esc(b.n) + '<br>'}${esc(b.lop)}${b.gv ? ' · ' + esc(coTen(b.gv)) : ''}</small></div><div class="ngay ${con(b.thi) < 15 && con(b.thi) >= 0 ? 'gan' : ''}"><b>${conT(b)}</b><small>${CAPT[b.cap]} · thi ${dm(b.thi)}/${b.thi.slice(0, 4)}</small></div>${kn(b)}<div><b>Đã làm ${b.B.length}/${b.B.length + b.cho.length} bài</b><br><span class="p ${!b.B.length ? '' : n ? 'xr' : 'xg'}">${!b.B.length ? 'Chưa có bài' : n ? n + ' bài chờ nhận xét' : 'Đã nhận xét hết'}</span></div><div class="nut"><button data-di="be" data-be="${esc(b.id)}" class="${n ? 'o' : ''}">Xem bài</button>${nutGiao(b, 'Giao bài')}<button data-di="tong" data-be="${esc(b.id)}">${x === 2 ? '✓ ' : ''}Nhận xét tổng</button></div></article>`; };
  m.innerHTML = dauM('Bé thi Cambridge', 'Điểm, bài làm, nhận xét của từng bé cho tới ngày thi') + (loiTai ? loiO(loiTai) : '') + (!L.length ? cho('Chưa có bé nào sắp thi. Bé hiện ở đây khi Văn phòng tạo nhóm Ôn thi Cambridge trong Lịch dạy và chọn ngày thi.') :
  `<div class="loc">${caps.length > 1 ? [''].concat(caps).map(c => `<button data-cap="${c}" aria-pressed="${c === cap}">${c ? CAPT[c] : 'Tất cả cấp độ'}</button>`).join('') : ''}${gvs.length > 1 ? `<select id="bt-gv" aria-label="Giáo viên chủ nhiệm"><option value="">Tất cả giáo viên</option>${gvs.map(g => `<option value="${esc(g)}" ${g === gvLoc ? 'selected' : ''}>${esc(coTen(g))}</option>`).join('')}</select>` : ''}<input id="bt-tim" placeholder="Tìm tên bé hoặc lớp" aria-label="Tìm tên bé hoặc lớp" value="${esc(tim)}"><button data-tai>Tải lại</button></div>
  <div class="o4"><p><b>${sap.length}</b>bé sắp thi</p><p><b>${X.reduce((a, b) => a + choNx(b), 0)}</b>bài chờ gửi nhận xét</p><p><b>${sap.filter(b => (b.nx.tong || {}).tt === 2).length}/${sap.length}</b>bé đã có nhận xét tổng</p></div>
  <div class="ds">${X.map(the).join('') || cho('Không có bé nào khớp. Thử tên khác hoặc bấm Tất cả cấp độ.')}</div>`);
}
const nutGiao = (b, t, them, c) => chiXem() || !(b.qg || b.gv === O.u) || !window.PKTeach ? '' : `<button data-giao="${esc(b.id)}" ${them || ''} class="${c || ''}">${t}</button>`;
const nutIn = (k, t) => laGv() ? '' : `<button data-in="${k}">${t}</button>`;

function be(b) {
  const A = b.B.slice().reverse(), G = cham(b).slice(-10), thieu = b.B.some(B => B.ids.some(i => !(i in CT))), E = lois(b).slice(0, 5);
  if (thieu && !b.loi) { if (!b.dang) { b.dang = 1; taiCau(b.B).then(e => { b.dang = 0; b.loi = e; if (V.k === 'be' && V.be === b) ve(1); }); } }
  m.innerHTML = `<button class="ve" data-di="ds">← Danh sách bé thi</button>${dauM(b.goi, [b.goi === b.n ? '' : b.n, b.lop, coTen(b.gv), `thi ${CAPT[b.cap]} ngày ${dm(b.thi)}/${b.thi.slice(0, 4)}`, conT(b).toLowerCase()].filter(Boolean).join(' · '))}<div class="hs"><div class="kh"><h3>Lỗi con hay sai</h3>${b.loi ? loiO(b.loi).replace('data-tai', 'data-tailoi') : thieu ? '<p role="status">Đang đọc từng câu con làm…</p>' : E.length ? `<ul class="loi">${E.map(x => `<li><span>${LOI[x.k][0]}</span><span class="p">${x.n} lần</span></li>`).join('')}</ul>` : `<p>${b.B.length ? 'Chưa có câu sai nào được ghi lại.' : 'Con chưa làm bài nào.'}</p>`}</div>
  <div class="kh"><h3>Điểm từng bài</h3>${kn(b)}${G.length ? `<div class="bd">${G.map(B => `<div><button data-u="${esc(B.u)}" aria-label="${esc(B.ten)}, ${pt(B)}%"><i style="height:${Math.max(24, pt(B) * 1.36)}px">${pt(B)}%</i><small>${esc(B.ngan)}</small><small>${ngay(B.at)}</small></button></div>`).join('')}</div><small>Đường gạch cam là mốc 80%. L là Listening, R là Reading, W là Writing.${cham(b).length > 10 ? ' Biểu đồ có 10 bài mới nhất.' : ''}</small>` : ''}</div></div>
  <div class="td"><h3 class="to">Bài đã làm (${b.B.length}/${b.B.length + b.cho.length})</h3><div class="nl">${nutGiao(b, 'Giao bài cho ' + esc(b.goi), '', 'o')}${b.B.length ? nutIn(2, 'In bài của ' + esc(b.goi)) : ''}<button data-di="tong">Nhận xét tổng trước khi thi</button></div></div>
  <div class="kh">${A.slice(0, hetBai ? 999 : 20).map(B => `<div class="b"><div><b>${esc(B.ten)}</b><small>Làm ngày ${ngay(B.at)}${B.lan > 1 ? `, ${B.lan} lần` + (B.co && B.n1 === B.n ? `, lần đầu ${B.f}/${B.n}` : '') : ''}</small></div><span>${!B.co ? '<span class="p">Đã nộp</span>' : `<span class="p ${mau(pt(B))}">${B.l}/${B.n}</span>`}</span><span>${B.co && B.kn !== 'S' ? `<span class="p ${TT[tt(B)][1]}">${TT[tt(B)][0]}</span>` : ''}</span><button data-u="${esc(B.u)}" class="${B.co && B.kn !== 'S' && tt(B) < 2 ? 'o' : ''}">${B.co && B.kn !== 'S' && tt(B) < 2 && !chiXem() ? 'Xem bài và nhận xét' : 'Xem lại bài'}</button></div>`).join('') || '<p>Con chưa làm bài nào.</p>'}${A.length > 20 && !hetBai ? `<button data-het2>Xem cả ${A.length} bài</button>` : ''}</div>
  ${b.cho.length ? `<div class="td" style="margin-top:22px"><h3 class="to">Đã giao, chưa làm (${b.cho.length})</h3></div><div class="kh">${b.cho.map((x, i) => `<div class="b cg"><div><b>${esc(x.ten)}</b><small class="${x.han && x.han < Date.now() ? 'er' : ''}">${x.han ? (x.han < Date.now() ? 'Quá hạn ' : 'Hạn nộp ') + ngay(x.han) : 'Không có hạn nộp'}</small></div><span class="p">Chưa làm</span><button data-link="${i}">Copy link</button>${chiXem() ? '' : `<button data-han="${i}">Gia hạn</button>`}</div>`).join('')}</div>` : ''}`;
}

/* ---------- cả bài của bé: khoanh đỏ chỗ sai, đáp án xanh ngay bên cạnh, lý do ở lề phải. ph: bản gửi phụ huynh, bản in (chỉ đọc) ---------- */
const kd = t => `<span class="kd">${t}</span>`, xk = t => `<span class="xk">${t}</span>`, hinh = u => u && /^[\w\-\/.% ()]+\.(png|jpe?g|webp|svg|gif)$/i.test(u) ? `<img class="im" src="${esc(ROOT + u)}" alt="">` : '';
const ly = (B, q, j, ph, N) => { const t = N.gc[j] ?? (q[6] || LOI[loai(q, B)][2]); return ph ? String(t).trim() ? `<div class="ly"><b>Vì sao:</b> ${esc(t)}</div>` : '' : `<div class="ly"><b>Vì sao sai (sửa được)</b><textarea data-gc="${j}" aria-label="Lý do câu ${j + 1}">${esc(t)}</textarea></div>`; };
function to(B, ph, N, chiSai, c) {
  let phan = '';
  const r = c.map((q, j) => {
    const x = String(q[0] || '').match(/^(?:([^·]*Part[^·]*) · )?(?:(\d+)\. ?)?([\s\S]*)$/), s = !q[2]; let d = ''; if (x[1] && x[1] !== phan) { phan = x[1]; d = `<h4 class="ph4" data-dau="1">${esc(phan)}</h4>`; } if (chiSai && !s) return chiSai === 2 || !d ? '' : d;
    const h = esc(x[3]).replace(/(_{4,})\s+(?=[.,!?;:])/, '$1'), a = esc(q[1]) + hinh(q[5]), k = q[3] ? xk(esc(q[3])) : '', T = s ? kd(a || 'bỏ trống') + k : `<span class="con">${a || 'Đúng'}</span>`;
    const g = h.includes('____') ? `<div>${h.replace(/_{4,}/, () => T)}</div>` : `<div class="op">${h ? `<b>${h}</b>` : ''}<div>${T}</div></div>`;
    return `${d}<div class="cr ${s ? 's' : ''}"><div class="cau"><span class="so">${x[2] || j + 1}</span><div>${hinh(q[4])}${g}</div></div>${s ? ly(B, q, j, ph, N) : ''}</div>`;
  }).join('') || '<p>Con làm đúng hết các câu.</p>';
  return `<div class="gi ${ph ? 'gon' : ''}">${r}</div>`;
}
const o = (id, t, v, g) => `<label class="f">${t}<textarea data-f="${id}" ${g ? `placeholder="${g}"` : ''}>${esc(v)}</textarea></label>`;
const sanSang = (b, A) => { const loi = b.loiNx || b.loiCau; if (loi) { m.innerHTML = `<button class="ve" data-di="be">← Bài của ${esc(b.goi)}</button>` + loiO(loi).replace('data-tai', 'data-tailoi'); return false; } if (NXD[b.id] && A.every(B => B.ids.every(i => i in CT))) return true;
  m.innerHTML = `<button class="ve" data-di="be">← Bài của ${esc(b.goi)}</button>` + cho('Đang mở bài của ' + esc(b.goi) + '…'); if (b.mo) return false; b.mo = 1; const v = V;
  Promise.all([taiNx(b), taiCau(A)]).then(e => { b.mo = 0; b.loiNx = e[0]; b.loiCau = e[1]; if (V === v) ve(1); else if (V.be === b && V.k !== 'be') ve(1); }); return false; };
const khoaO = () => { if (chiXem()) m.querySelectorAll('textarea,input[type=checkbox],input[type=radio]').forEach(e => { e.disabled = true; }); };
function bai(B) {
  const b = B.be; if (!sanSang(b, [B])) return; const N = nx(B), c2 = cuoi(B), c1 = dau(B), hai = c1 && c2 && JSON.stringify(c1) !== JSON.stringify(c2), c = hai && lanDau ? c1 : c2, S = saiCua(c), X = b.B.slice().reverse(), i = X.indexOf(B), T = X.slice(Math.max(0, Math.min(i - 5, X.length - 12)), Math.max(12, i + 7));
  m.innerHTML = `<button class="ve" data-di="be">← Bài của ${esc(b.goi)}</button><div class="nav" role="group" aria-label="Các bài của ${esc(b.goi)}">${T.map(x => `<button class="${x.co && pt(x) < 80 ? 's' : ''}" data-u="${esc(x.u)}" ${x === B ? 'aria-current="page"' : ''}>${esc(x.ngan)} · ${ngay(x.at)}<small>${x.co ? x.l + '/' + x.n : 'Đã nộp'}</small></button>`).join('')}</div>
  <div class="td dau"><div><h2>${esc(B.ten)}</h2><small>Bài làm của ${esc(b.goi)} · ${esc(b.lop)} · ngày ${ngay(B.at)}${B.co ? ` · ${B.l}/${B.n}` : ''}</small></div><div class="nl"><a class="nt" href="${esc(ROOT + B.u)}" target="_blank" rel="noopener">Mở đề</a>${nutIn(1, 'In, lưu PDF')}</div></div>
  ${c ? `<div class="td"><p>${S.length ? `${kd('chữ khoanh đỏ')} là chỗ con sai, ${xk('chữ xanh')} là đáp án đúng.` : 'Con làm đúng tất cả các câu.'}${c.length < B.n ? ` Web lưu được ${c.length}/${B.n} câu của bài này.` : ''}</p><div class="nl">${hai ? `<button data-lan="" aria-pressed="${!lanDau}">Lần mới nhất</button><button data-lan="1" aria-pressed="${lanDau}">Lần đầu</button>` : ''}${S.length && S.length < c.length ? `<button data-het="${xemHet ? '' : '1'}" aria-pressed="${xemHet}">Chỉ xem câu sai (${S.length})</button>` : ''}</div></div>${to(B, 0, N, xemHet, c)}` : cho(B.co ? 'Bài này nộp trước khi web lưu từng câu nên chỉ có điểm. Nhận xét bên dưới vẫn viết và gửi được.' : 'Bài này không chấm điểm trên web. Bài viết của con nằm ở mục Bài viết.')}
  <div class="kh cot" id="bt-nx"><div class="td"><h3 class="to">Nhận xét bài này</h3><span class="p" id="bt-tt"></span></div><small id="bt-luu" role="status"></small>
  <div class="o2">${o('tot', 'Con làm tốt', N.tot)}${o('loi', 'Lỗi cần sửa', N.loi)}${o('cai', 'Cách cải thiện', N.cai)}${o('nhan', 'Lời nhắn cho ba mẹ', N.nhan)}</div>
  <div class="nl"><button class="o" data-ph="bai">Xem phiếu gửi phụ huynh</button>${chiXem() ? '' : '<button data-nhap>Viết lại bản nháp</button>'}</div>${nutGiao(b, '') ? `<div class="nl them"><b>Cho con luyện thêm:</b>${nutGiao(b, 'Giao lại bài này', 'data-san="1"')}${B.loai ? nutGiao(b, 'Giao bài mới cùng Part', 'data-part="1"') : ''}</div>` : ''}</div>`;
  veTt(); khoaO();
}
function tong(b) {
  if (!sanSang(b, b.B)) return; const N = nxT(b), E = lois(b);
  m.innerHTML = `<button class="ve" data-di="be">← Bài của ${esc(b.goi)}</button>${dauM('Nhận xét tổng của ' + b.goi, `${b.lop} · thi ${CAPT[b.cap]} ngày ${dm(b.thi)}/${b.thi.slice(0, 4)} · ${conT(b).toLowerCase()}`)}<div class="hai"><div class="cot"><div class="kh"><h3>Lỗi thường sai</h3>${E.length ? `<small>Đếm từ lần làm đầu tiên của ${b.B.filter(dau).length} bài. Bỏ tick lỗi không muốn gửi, sửa lời dặn trong ô.</small>` : '<p>Chưa có câu sai nào được ghi lại.</p>'}${E.map((x, i) => `<div class="lt"><label class="ck"><input type="checkbox" data-bol="${x.k}" ${N.boL[x.k] ?? i > 3 ? '' : 'checked'}>${LOI[x.k][0]} (${x.n} lần)</label><small>${x.v.slice(0, 2).map(q => kd(esc(q[1])) + xk(esc(q[3]))).join(' ')}</small><textarea data-cach="${x.k}" aria-label="Lời dặn: ${LOI[x.k][0]}">${esc(N.cach[x.k] ?? LOI[x.k][1])}</textarea></div>`).join('')}</div>
  <div class="kh"><h3>Chú ý khi vào phòng thi</h3>${CY[b.cap].map((t, i) => `<label class="ck"><input type="checkbox" data-boc="${i}" ${N.boC[i] ? '' : 'checked'}>${t}</label>`).join('')}<div style="margin-top:8px">${o('them', 'Chú ý riêng cho ' + esc(b.goi), N.them, 'Ví dụ: con hay quên viết tên')}</div></div></div>
  <div class="kh cot nx"><div class="td"><h3 class="to">Đánh giá chung</h3><span class="p" id="bt-tt"></span></div><small id="bt-luu" role="status"></small>${kn(b)}<div role="radiogroup" aria-label="Mức sẵn sàng">${MUC.map((t, i) => `<label class="ck"><input type="radio" name="bt-muc" value="${i}" ${+N.muc === i ? 'checked' : ''}>${t}</label>`).join('')}</div>
  ${o('manh', 'Điểm mạnh', N.manh)}${o('noi', 'Speaking', N.noi, 'Viết nhận xét phần nói của con')}${o('on', 'Kế hoạch ôn tới ngày thi', N.on)}${o('nhan', 'Lời nhắn của cô', N.nhan)}<div class="nl"><button class="o" data-ph="tong">Xem phiếu nhận xét tổng</button>${chiXem() ? '' : '<button data-nhap>Viết lại bản nháp</button>'}</div></div></div>`;
  veTt(); khoaO();
}

/* ---------- phiếu gửi phụ huynh ---------- */
let tin = '', chi = false;
const sec = (c, t, v) => String(v).trim() ? `<section class="${c}"><h3>${t}</h3><pre>${esc(v)}</pre></section>` : '', muc = (t, v) => String(v).trim() ? `\n\n${t}:\n${v}` : '';
const khung = (tr, t, d, ruot, them) => `<div class="dl"><b>Ba mẹ sẽ nhận phiếu này</b><button data-dong>Quay lại sửa</button>${them || ''}</div><div class="ph" id="bt-ph"><header><img src="${LG}" alt="Peekaboo"><div><p>${esc(tr)}</p><h2>${esc(t).replace(/Part (\d)/, "Part&nbsp;$1")}</h2></div><b>${d}</b></header>${ruot}<footer>Peekaboo English Center</footer><img class="lc" src="${LG}" alt=""></div><div class="dn">${laGv() ? '' : '<button class="o" data-anh>Tải ảnh phiếu</button>'}<button data-chep class="${laGv() ? 'o' : ''}">Copy tin nhắn Zalo</button>${chiXem() ? '' : '<button data-gui>Đánh dấu đã gửi</button>'}${laGv() ? '<small>Tài khoản giáo viên chỉ xem phiếu. Cần ảnh phiếu thì nhờ văn phòng tải giúp.</small>' : ''}</div>`;
function phieu() {
  const b = V.be, B = V.B;
  if (B) { const N = nx(B), c = cuoi(B), S = saiCua(c), d = B.co ? B.l + '/' + B.n : 'Đã nộp';
    tin = `Dạ Peekaboo gửi ba mẹ bài ${CAPT[b.cap]} của ${b.goi}.\n${B.ten}: ${d}` + muc('Con làm tốt', N.tot) + muc('Lỗi cần sửa', N.loi) + muc('Cách cải thiện', N.cai) + (String(N.nhan).trim() ? '\n\n' + N.nhan : '');
    dg.innerHTML = khung(`${CAPT[b.cap]} · ${b.goi} · ${b.lop} · ${ngay(B.at)}`, B.ten, d, sec('t', 'Con làm tốt', N.tot) + (c ? `<section class="l">${to(B, 1, N, chi && S.length ? 1 : 0, c)}</section>` : '') + sec('', 'Lỗi cần sửa', N.loi) + sec('cy', 'Cách cải thiện', N.cai) + sec('', 'Lời nhắn của cô', N.nhan), S.length && S.length < c.length ? `<div class="nl" style="width:100%"><button data-chi="" aria-pressed="${!chi}">Gửi cả bài</button><button data-chi="1" aria-pressed="${chi}">Chỉ gửi câu sai</button></div>` : '');
  } else { const N = nxT(b), E = lois(b).filter((e, i) => !(N.boL[e.k] ?? i > 3)), C = CY[b.cap].filter((_, i) => !N.boC[i]).concat(N.them.trim() ? [N.them] : []);
    tin = `Dạ Peekaboo gửi ba mẹ nhận xét tổng của ${b.goi} trước kì thi ${CAPT[b.cap]} ngày ${dm(b.thi)}/${b.thi.slice(0, 4)}.\n\n${MUC[N.muc]}. ${N.manh}` + muc('Lỗi thường sai', E.map(e => '• ' + LOI[e.k][0] + ': ' + (N.cach[e.k] ?? LOI[e.k][1])).join('\n')) + muc('Speaking', N.noi) + muc('Chú ý khi thi', C.map(c => '• ' + c).join('\n')) + muc('Kế hoạch ôn', N.on) + (N.nhan.trim() ? '\n\n' + N.nhan : '');
    dg.innerHTML = khung(`${b.goi} · ${b.lop} · thi ${CAPT[b.cap]} ${dm(b.thi)}/${b.thi.slice(0, 4)}`, 'Nhận xét trước khi thi', conT(b), `<section><h3>${MUC[N.muc]}</h3>${kn(b)}</section>` + sec('t', 'Điểm mạnh', N.manh) + (E.length ? `<section class="l"><h3>Lỗi thường sai</h3><ul>${E.map(e => `<li><b>${LOI[e.k][0]}</b> (${e.n} lần). ${esc(N.cach[e.k] ?? LOI[e.k][1])}</li>`).join('')}</ul></section>` : '') + sec('', 'Speaking', N.noi) + (C.length ? `<section class="cy"><h3>Chú ý khi vào phòng thi</h3><ul>${C.map(c => `<li>${esc(c)}</li>`).join('')}</ul></section>` : '') + sec('', 'Kế hoạch ôn tới ngày thi', N.on) + sec('', 'Lời nhắn của cô', N.nhan));
  }
  if (!dg.open) dg.showModal(); dg.scrollTop = 0;
}
const tenFile = () => ['Phieu', V.be.goi, V.B ? V.B.ten : 'nhan xet tong'].map(x => khongDau(x).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')).join('_') + '.png';
let msP = null; const thuVien = () => window.modernScreenshot ? Promise.resolve(window.modernScreenshot) : msP || (msP = new Promise((ok, no) => { const s = document.createElement('script'); s.src = ROOT + 'assign/vendor/modern-screenshot.js'; s.onload = () => ok(window.modernScreenshot); s.onerror = () => { msP = null; no(new Error('load')); }; document.head.append(s); }));
function taiAnh(n) {
  const cu = n.textContent, ten = tenFile(), P = dg.querySelector('#bt-ph'); n.disabled = true; n.textContent = 'Đang tạo ảnh…';
  thuVien().then(ms => Promise.all([...P.querySelectorAll('img')].map(i => i.decode().catch(() => {}))).then(() => ms.domToBlob(P, { scale: 2, type: 'image/png', backgroundColor: '#ffffff', style: { margin: '0' } }))).then(bl => {
    const f = new File([bl], ten, { type: 'image/png' }); if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) { if (window.PKPrintLock) PKPrintLock.ghi('tai', ten); return navigator.share({ files: [f] }).catch(() => {}); }
    const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = ten; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); bao('Đã tải ảnh phiếu.');
  }).catch(() => bao('Chưa tạo được ảnh. Thử lại giúp nhé.')).then(() => { n.disabled = false; n.textContent = cu; });
}
function chep(t, xong) { const k = () => { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; (dg.open ? dg : R).append(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} a.remove(); bao(ok ? xong : 'Máy chưa cho copy. Thử lại giúp nhé.'); }; if (navigator.clipboard && isSecureContext) navigator.clipboard.writeText(t).then(() => bao(xong), k); else k(); }

/* ---------- in: 3 kiểu, chia sẵn thành từng trang A4 để xem trước đúng như bản in ---------- */
const IN = { kieu: 'bt', nx: true, het: false, be: null, bai: null }, KIEU = [['bt', 'Bình thường', 'In cả bài, chữ lớn, mỗi bài một trang mới'], ['tk', 'Tiết kiệm giấy', 'In cả bài, chữ nhỏ, 2 cột, các bài nối liền nhau, ít tốn mực'], ['sai', 'Chỉ in câu sai', 'Chỉ câu khoanh đỏ, đáp án và lý do sai, 2 cột']];
const coCau = b => b.B.filter(B => cuoi(B)).slice(-20);
function moIn(x) {
  const b = V.be; IN.be = b; IN.bai = x === '1' ? V.B : null; IN.het = !IN.bai; di.innerHTML = cho('Đang mở bài để in…'); if (!di.open) di.showModal();
  Promise.all([taiNx(b), taiCau(b.B)]).then(e => Promise.all([LG, ...new Set(coCau(b).flatMap(B => cuoi(B)).flatMap(q => [q[4], q[5]]).filter(u => u && hinh(u)).map(u => ROOT + u))].map(u => { const i = new Image(); i.src = u; return Promise.race([i.decode().catch(() => {}), new Promise(k => setTimeout(k, 6000))]); })).then(() => e)).then(e => {   /* tải ảnh trước để đo trang cho đúng */
    if (!di.open) return; const n = coCau(b).length, loi = e[0] || e[1]; if (loi || !n || IN.bai && !cuoi(IN.bai)) { di.innerHTML = `<div class="kh"><p>${esc(loi || 'Bài này nộp trước khi web lưu từng câu nên chưa in được.')}</p><button data-x>Đóng</button></div>`; return; }
    di.innerHTML = `<div class="dv"><div><div class="td"><h2>In bài của ${esc(b.goi)}</h2><button data-x>Đóng</button></div><div class="kieu" role="radiogroup" aria-label="Kiểu in">${KIEU.map(k => `<label><input type="radio" name="bt-kieu" value="${k[0]}" ${k[0] === IN.kieu ? 'checked' : ''}><span><b>${k[1]}</b><small>${k[2]}</small><small data-so="${k[0]}"></small></span></label>`).join('')}</div>
    ${IN.bai && n > 1 ? `<label class="ck"><input type="checkbox" data-ihet>In luôn cả ${n} bài của ${esc(b.goi)}</label>` : ''}${n === 20 && !IN.bai ? '<small>In 20 bài mới nhất có lưu từng câu.</small>' : ''}<label class="ck"><input type="checkbox" data-inx ${IN.nx ? 'checked' : ''}>In kèm nhận xét của cô</label><p class="sot"></p><button class="o" data-in2>In, lưu PDF</button></div><div class="xt" tabindex="0" aria-label="Xem trước bản in"></div></div>`; veIn();
  });
}
function trang(kieu, noi) {
  const b = IN.be, A = IN.het ? coCau(b) : [IN.bai], sai = kieu === 'sai', P = []; noi.textContent = ''; let bd;
  const moi = () => { const a = document.createElement('div'); a.className = 'a4 ' + ({ tk: 'tk', sai: 'tk sa' }[kieu] || ''); a.innerHTML = `<div class="hd"><img src="${LG}" alt="Peekaboo"><b>${esc(b.goi === b.n ? b.n : b.goi + ' · ' + b.n)}</b><span>${esc(b.lop)} · thi ${CAPT[b.cap]} ${dm(b.thi)}/${b.thi.slice(0, 4)}</span></div><div class="bd4"></div><div class="ft">&nbsp;</div><img class="lc" src="${LG}" alt="">`; noi.append(a); P.push(a); bd = a.querySelector('.bd4'); };
  const tran = () => bd.scrollHeight > bd.clientHeight + 1 || bd.scrollWidth > bd.clientWidth + 1;
  const them = e => { bd.append(e); if (tran() && bd.children.length > 1) { const keo = [e]; let p = e.previousElementSibling; while (p && p.dataset.dau && bd.children.length > keo.length + 1) { keo.unshift(p); p = p.previousElementSibling; } moi(); bd.append(...keo); } };
  moi(); A.forEach(B => {
    const c = cuoi(B); if (sai && !saiCua(c).length) return; if (kieu === 'bt' && bd.children.length) moi(); const N = nx(B), t = document.createElement('div'); t.innerHTML = to(B, 1, N, sai ? 2 : 0, c); const h = document.createElement('div'); h.className = 'tb4'; h.dataset.dau = 1; h.innerHTML = `<span>${esc(B.ten)} · ${ngay(B.at)}</span><span>${B.l}/${B.n}</span>`; them(h);
    [...t.firstElementChild.children].forEach(them);
    if (IN.nx) { const x = document.createElement('div'); x.className = 'nx4'; x.innerHTML = (sai ? [['Cách cải thiện', N.cai]] : [['Con làm tốt', N.tot], ['Lỗi cần sửa', N.loi], ['Cách cải thiện', N.cai], ['Cô nhắn', N.nhan]]).filter(y => String(y[1]).trim()).map(y => `<b>${y[0]}:</b> ${esc(y[1]).replace(/([.;])?\n• /g, (_, d) => d ? d + ' ' : '; ').replace(/^• /, '')}`).join('\n'); if (x.innerHTML) them(x); }
  });
  if (!P[0].querySelector('.bd4').children.length) P[0].querySelector('.bd4').innerHTML = '<p>Con làm đúng hết, không có câu sai để in.</p>';
  P.forEach((a, i) => { a.querySelector('.ft').textContent = `Peekaboo English Center · Trang ${i + 1}/${P.length}`; }); return P.length;
}
function veIn() {
  setTimeout(() => { if (document.fonts && document.fonts.status === 'loading') document.fonts.ready.then(() => { if (di.open && di.querySelector('.xt')) veIn(); }); });   /* chữ tải xong thì chia trang lại */
  const x = di.querySelector('.xt'); x.style.setProperty('--z', 1); const n = {}; KIEU.forEach(k => { n[k[0]] = trang(k[0], x); }); trang(IN.kieu, x); x.style.setProperty('--z', Math.min(1, (x.clientWidth - 32) / 794)); x.scrollTop = 0;
  KIEU.forEach(k => { di.querySelector(`[data-so=${k[0]}]`).textContent = n[k[0]] + ' trang A4'; }); const t = n[IN.kieu]; di.querySelector('.sot').textContent = t === 1 ? 'Tốn 1 tờ giấy.' : `Tốn ${Math.ceil(t / 2)} tờ nếu in 2 mặt, ${t} tờ nếu in 1 mặt.`;
}
function inRa() {
  const p = document.createElement('div'), s = document.createElement('style'), H = document.documentElement; p.className = 'bt bt-pin'; p.innerHTML = di.querySelector('.xt').innerHTML; p.querySelectorAll('.lc').forEach(i => i.classList.add('wm'));   /* img.wm: print-lock biết trang đã có logo chìm */
  s.textContent = '@page{size:A4;margin:0}@media print{html,body{margin:0!important;padding:0!important;background:#fff!important}body>*:not(.bt-pin){display:none!important}body>.bt-pin{display:block!important}html>img.pk-wm.pk-wm.pk-wm.pk-wm{display:none!important}}'; document.head.append(s); document.body.append(p); const cu = document.title; document.title = 'Bài Cambridge của ' + IN.be.goi;
  const don = () => { removeEventListener('afterprint', don); p.remove(); s.remove(); document.title = cu; }; addEventListener('afterprint', don); H.getBoundingClientRect();
  Promise.all([...p.querySelectorAll('img')].map(i => i.decode().catch(() => {}))).then(() => window.print());
}

/* ---------- giao bài, gia hạn ---------- */
function giao(b, d) { const B = V.B, k = { cap: b.cap.toLowerCase() }; if (B && B.loai) { if (d.san) Object.assign(k, { id: B.id, loai: B.loai, ma: B.ma }); else if (d.part) { const D = KHO && KHO[k.cap], y = B.ngan.toLowerCase(), p = D && D.p.find(z => z[0] === y || z[0] === y.replace('r', 'rw')); k.id = p ? p[0] : B.id; } }
  const theoLop = b.gv === O.u || !b.qg || !(window.PKTeach && b.ot); PKTeach.assign({ lop: b.lop, be: { ten: b.n, k: b.k }, ot: theoLop ? '' : b.ot, kho: k }); }
document.addEventListener('pkt:giao', () => { luc = 0; if (R && R.isConnected && R.offsetParent) tai(1); });
function giaHan(b, x, n) {
  const h = n.closest('.b'); if (h.nextElementSibling && h.nextElementSibling.matches('.han')) { h.nextElementSibling.remove(); return; } const e = document.createElement('div'), t = new Date(Date.now() + 252e5 + 3 * 864e5).toISOString().slice(0, 10); e.className = 'han nl'; e.innerHTML = `<label class="f">Hạn mới<input type="date" value="${t}" min="${homNay()}"></label><button class="o">Lưu hạn mới</button><span role="status"></span>`; h.after(e);
  e.querySelector('button').onclick = ev => { const k = ev.target, d = e.querySelector('input').value, s = e.querySelector('span'); k.disabled = true; s.className = ''; s.textContent = 'Đang lưu…'; goi({ type: 'giao_han', id: x.id, be: [x.be], due: d }).then(j => { k.disabled = false; if (!j.ok) { s.className = 'er'; s.textContent = j.error; return; } x.han = j.due; x.at = j.at; ve(1); bao('Đã gia hạn tới ' + dm(d) + '.'); }); };
}

function ve(giu) { const y = scrollY; if (V.k === 'be') be(V.be); else if (V.k === 'bai') bai(V.B); else if (V.k === 'tong') tong(V.be); else ds(); if (giu) scrollTo(0, y); }
function gui() { const f = V.B ? nx(V.B) : nxT(V.be); ghi(d => Object.assign(d, f), 1, 1); dg.close(); ve(1); bao('Đã ghi nhận là đã gửi phụ huynh.'); }
function nghe() {
  m.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return; const d = t.dataset, b = V.be;
    if (d.di) di2(d.di, d.be ? L.find(x => x.id === d.be) : d.di === 'ds' ? null : b); else if (d.u) di2('bai', b, b.B.find(x => x.u === d.u)); else if ('tai' in d) { t.disabled = true; t.textContent = 'Đang tải…'; tai(1).then(() => { if (!m.querySelector('[role=alert]') && t.isConnected) ve(1); }); }
    else if ('tailoi' in d) { b.loi = b.loiNx = b.loiCau = ''; ve(1); } else if ('cap' in d) { cap = d.cap; ve(1); } else if (d.in) moIn(d.in); else if (d.giao) giao(L.find(x => x.id === d.giao), d); else if ('het2' in d) { hetBai = true; ve(1); }
    else if (d.link) { const x = b.cho[d.link], u = window.PKBe && PKBe.link ? PKBe.link({ lop: b.lop, days: b.days, gv: b.gv }, x.u, x.t, 1) : SITE + x.u; chep(`📚 ${b.goi} ơi, con làm bài này giúp cô nhé!\n\n${x.ten}${x.han ? ' (hạn ' + ngay(x.han) + ')' : ''}:\n${u}`, 'Đã copy tin nhắn kèm link.'); }
    else if (d.han) giaHan(b, b.cho[d.han], t); else if ('het' in d) { xemHet = !!d.het; ve(1); } else if ('lan' in d) { lanDau = !!d.lan; ve(1); } else if (d.ph) phieu();
    else if ('lai' in d) luu(khoaL()); else if ('giu' in d) luu(khoaL(), 1); else if ('lay' in d) { const id = khoaL(), s = SO[id]; Object.assign(NXD[b.id][V.key], { d: {} }, s.trung); b.nx[V.key] = NXD[b.id][V.key]; delete SO[id]; ve(1); }
    else if ('nhap' in d) { if (d.nhap !== '1') { d.nhap = '1'; t.textContent = 'Bấm lần nữa để bỏ phần đã sửa'; return; } ghi(x => Object.keys(x).forEach(k => delete x[k])); ve(1); bao('Đã viết lại bản nháp.'); }
  });
  m.addEventListener('input', e => { const t = e.target, d = t.dataset; if (t.id === 'bt-tim') { tim = t.value; const p = t.selectionStart; ve(1); const n = m.querySelector('#bt-tim'); n.focus(); n.setSelectionRange(p, p); return; } if (t.id === 'bt-gv') { gvLoc = t.value; ve(1); return; } if (!V.key) return;
    if (d.f) ghi(s => { s[d.f] = t.value; }); else if (d.gc) ghi(s => { (s.gc = s.gc || {})[d.gc] = t.value; }); else if (d.bol) ghi(s => { (s.boL = s.boL || {})[d.bol] = !t.checked; }); else if (d.boc) ghi(s => { (s.boC = s.boC || {})[d.boc] = !t.checked; }); else if (d.cach) ghi(s => { (s.cach = s.cach || {})[d.cach] = t.value; }); else if (t.name === 'bt-muc') ghi(s => { s.muc = +t.value; }); });
  dg.addEventListener('click', e => { if (e.target === dg) return dg.close(); const t = e.target.closest('button'); if (!t) return; const d = t.dataset; if ('dong' in d) dg.close(); else if ('chi' in d) { chi = !!d.chi; phieu(); } else if ('anh' in d) taiAnh(t); else if ('chep' in d) chep(tin, 'Đã copy. Dán vào Zalo của ba mẹ nhé.'); else if ('gui' in d) gui(); });
  di.addEventListener('change', e => { const t = e.target; if (t.name === 'bt-kieu') IN.kieu = t.value; else if ('ihet' in t.dataset) IN.het = t.checked; else if ('inx' in t.dataset) IN.nx = t.checked; veIn(); });
  di.addEventListener('click', e => { if (e.target === di || e.target.closest('[data-x]')) return di.close(); if (e.target.closest('[data-in2]')) inRa(); });
}
window.PKBeThi = { TEN: '🎓 Bé thi Cambridge',
  mount(r, op) {
    O = op; if (!document.getElementById('bt-css')) { const s = document.createElement('style'); s.id = 'bt-css'; s.textContent = CSS; document.head.append(s); }
    if (!R || !r.contains(R)) { R = document.createElement('div'); R.className = 'bt'; R.innerHTML = '<div class="m"></div><dialog class="dg" aria-label="Phiếu gửi phụ huynh"></dialog><dialog class="di" aria-label="Chọn kiểu in"></dialog><div class="tb" role="status" popover="manual"></div>'; r.replaceChildren(R); [m, dg, di, tbE] = R.children; nghe(); ve(); }
    if (Date.now() - luc > 6e4) tai();
  },
  /* mở thẳng một bé từ bảng Bé sắp thi (office/onthi.js); vao: hàm mở mục, do từng trang quản lý gán */
  open(n, k, c) { if (!this.vao) return; const b = L && L.find(x => x.n === n && (x.k || '') === (k || '') && x.cap === c); V = b ? { k: 'be', be: b } : { k: 'ds', cho: [n, k, c] }; this.vao(); if (R) { ve(); if (!b && L && !dangTai) tai(1); } } };
})();
