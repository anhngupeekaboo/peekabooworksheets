/* Peekaboo – Giao bài (assignment mode).
   Loaded on every page by lookup/lookup.js.

   Office (signed in at office/): the 📤 Giao bài button makes a link to the current
   page to send to students. Teachers (🔑) do not see it. The link carries the class, the assignment name and the teacher's
   Google Sheet (an Apps Script web app, see assign/apps-script.gs).

   Student: opening that link asks for the Vietnamese full name + nickname once,
   then every score the page shows is sent to the teacher's sheet (one tab per
   week with every student who practised, plus a per-student summary).

   Scores come from a 'pk:score' event on document
   (detail: {el|label, stage:'first'|'retry'|'final'|'exam', score, total}),
   fired by the PK.flow engine and the full-test grader. Pages with their own
   scripts are read from their "Lần 1: 7/10" / "Kết quả: 9/10" messages. */
(function () {
  if (window.__pkAssign) return; window.__pkAssign = 1;
  var me = document.currentScript && document.currentScript.src;
  var BASE = me ? me.replace(/[^\/]*$/, '') : '';
  /* results go to the center's Google Sheet (Apps Script web app, see assign/apps-script.gs) */
  var DEFAULT_ENDPOINT = window.PKA_ENDPOINT || 'https://script.google.com/macros/s/AKfycbx3U1ePwRFOORDPDPwh-o0MViBaleTfoJvGH0DkQTBb3haGXsyFfV82TfeV6XhihV9h/exec';
  /* in và tải PDF / Word phải nhập mật khẩu */
  if (!window.PKPrintLock) { var pl = document.createElement('script'); pl.src = BASE + 'print-lock.js?v=1'; pl.async = false; (document.head || document.documentElement).appendChild(pl); }
  /* video, tài liệu Drive xem ngay trong trang */
  if (!window.PKDrive) { var dv = document.createElement('script'); dv.src = BASE + 'drive-view.js?v=1'; (document.head || document.documentElement).appendChild(dv); }
  var OK_URL = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/;
  var LS = window.localStorage, SS = window.sessionStorage;
  function get(st, k) { try { return JSON.parse(st.getItem(k)); } catch (e) { return null; } }
  function put(st, k, v) { try { st.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ---------- base64url JSON for the link ---------- */
  function enc(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function dec(s) { try { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return JSON.parse(decodeURIComponent(escape(atob(s)))); } catch (e) { return null; } }

  /* ---------- styles ---------- */
  var css =
    '.pka-fab{position:fixed;left:12px;bottom:12px;z-index:2147482000;font:800 14px/1 "Nunito",system-ui,sans-serif;background:#fff;color:#0f6e59;border:2px solid #a8e6d2;border-radius:999px;padding:9px 14px;box-shadow:0 6px 18px rgba(23,151,122,.18);cursor:pointer}' +
    '.pka-fab:hover{border-color:#ff9bb8}' +
    '.pka-bg{position:fixed;inset:0;z-index:2147483100;background:rgba(30,30,50,.45);display:flex;align-items:center;justify-content:center;padding:14px}' +
    '.pka-box{background:#fff;color:#33304a;border-radius:20px;max-width:520px;width:100%;max-height:calc(100vh - 28px);overflow:auto;padding:20px 20px 16px;font:16px/1.5 "Nunito",system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.3)}' +
    '.pka-box *{box-sizing:border-box}' +
    '.pka-box h3{font:800 22px/1.2 "Baloo 2","Nunito",sans-serif;margin:0 0 6px;color:#0f6e59}' +
    '.pka-box p{margin:6px 0}.pka-box small{color:#6b6784}' +
    '.pka-box label{display:block;font-weight:800;margin:12px 0 4px;font-size:15px}' +
    '.pka-box input,.pka-box select{width:100%;font:inherit;padding:10px 12px;border:2px solid #cfe9e0;border-radius:12px;outline:none}' +
    '.pka-box input:focus{border-color:#2fb391}' +
    '.pka-box textarea::placeholder,.pka-box input::placeholder{color:#b3aec4;font-size:14px;font-style:italic}' +
    '.pka-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}' +
    '.pka-b{font:800 15px/1 "Nunito",system-ui,sans-serif;border:0;border-radius:12px;padding:11px 16px;cursor:pointer;background:#17977a;color:#fff}' +
    '.pka-b.g{background:#f1f5f4;color:#33304a}.pka-b.p{background:#ff7aa2}' +
    '.pka-link{word-break:break-all;background:#f3fbf8;border:2px dashed #a8e6d2;border-radius:12px;padding:10px;font-size:14px;margin-top:8px}' +
    '.pka-err{color:#c2185b;font-weight:800;min-height:1.2em;margin-top:6px}' +
    '.pka-steps{margin:8px 0 0 0;padding-left:20px;font-size:15px}.pka-steps li{margin:3px 0}' +
    '.pka-bar{position:relative;z-index:2147482000;display:flex;align-items:center;gap:8px;flex-wrap:wrap;background:linear-gradient(90deg,#17977a,#2fb391);color:#fff;font:700 14px/1.3 "Nunito",system-ui,sans-serif;padding:7px 12px}' +
    '.pka-toast{position:fixed;left:12px;bottom:12px;z-index:2147482500;background:#17977a;color:#fff;font:800 14px/1.3 "Nunito",system-ui,sans-serif;border-radius:999px;padding:9px 14px;box-shadow:0 6px 18px rgba(0,0,0,.2);transition:opacity .4s;pointer-events:none}' +
    '.pka-bar b{font-weight:900}.pka-bar .pka-sp{flex:1}' +
    '.pka-bar button{font:800 13px/1 "Nunito",system-ui,sans-serif;background:#fff;color:#0f6e59;border:0;border-radius:999px;padding:7px 11px;cursor:pointer}' +
    '.pka-bar button.l{background:transparent;color:#e7fff7;text-decoration:underline;padding:7px 4px}' +
    '.pka-st{font-size:13px;background:rgba(255,255,255,.18);border-radius:999px;padding:4px 10px}.pka-st:empty{display:none}' +
    '.pka-gv{position:fixed;left:12px;bottom:12px;z-index:2147482000;font:800 13px/1 "Nunito",system-ui,sans-serif;background:rgba(255,255,255,.85);color:#7a8a86;border:1.5px solid #dfe9e6;border-radius:999px;padding:7px 10px;cursor:pointer;opacity:.75}' +
    '.pka-gv:hover{opacity:1;color:#0f6e59;border-color:#a8e6d2}' +
    '.pka-tbar{position:fixed;left:12px;bottom:12px;z-index:2147482000;display:flex;gap:6px;align-items:center}' +
    '.pka-tbar .pka-fab{position:static}' +
    '.pka-out2{font:800 12px/1 "Nunito",system-ui,sans-serif;background:#fff;color:#a05;border:1.5px solid #f3c6d4;border-radius:999px;padding:7px 10px;cursor:pointer}' +
    'html.pk-hs .pk-tonly,html.pk-hs .pbar,html.pk-hs .pbtn,html.pk-hs a.print{display:none!important}' +
    '.pka-boo{width:110px;height:auto;display:block;margin:0 auto;animation:pkaBoo 1.1s ease-in-out infinite}' +
    '@keyframes pkaBoo{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}' +
    '.pka-bar button.pka-all{background:#ffd84d;color:#30428f;animation:pkaP 1s ease-in-out infinite}' +
    '@keyframes pkaP{0%,100%{transform:scale(1)}50%{transform:scale(1.08)}}' +
    'a.ls.pka-ok{position:relative;outline:3px solid #22a861}a.ls.pka-ok::after{content:"✔";position:absolute;top:6px;right:10px;font:900 22px/1 sans-serif;color:#22a861}' +
    '.pka-mybox{text-align:left;max-height:60vh;overflow:auto;margin:6px 0}.pka-mybox h4{margin:12px 0 6px;color:#33479C;font-size:15px}' +
    '.pka-mi{display:grid;grid-template-columns:1fr auto;gap:0 8px;padding:8px 12px;margin:5px 0;border-radius:12px;border:2px solid #ffd36b;background:#fffbea;color:#1d2340;text-decoration:none}' +
    '.pka-mi b{font-size:14.5px}.pka-mi span{grid-column:1;font-size:12.5px;color:#6b7290}.pka-mi em{grid-row:1/3;grid-column:2;align-self:center;font-style:normal;font-weight:800;color:#e8590c;font-size:13px}' +
    '.pka-mi.ok{border-color:#9ad8ad;background:#effaf2}.pka-mi.ok em{color:#2b8a3e}.pka-mz{margin:2px 0 6px;color:#6b7290;font-size:13.5px}' +
    '.pka-cl{display:flex;flex-wrap:wrap;gap:6px}.pka-ci{padding:5px 11px;border-radius:999px;background:#f1f4ff;border:1px solid #cfd8f5;color:#33479C;font-weight:700;font-size:13px;text-decoration:none}.pka-ci.ok{background:#e6f7ea;border-color:#9ad8ad;color:#2b8a3e}' +
    '.pka-lk{display:grid;grid-template-columns:1fr 1fr;gap:8px}.pka-lk a{display:block;padding:10px 12px;border-radius:14px;background:#33479C;color:#fff;text-decoration:none}.pka-lk a b{display:block;font-size:14.5px;color:#FFDF5A}.pka-lk a span{font-size:12.5px}' +
    '.pka-pr{background:#f6f8ff;border-left:4px solid #33479C;border-radius:10px;padding:6px 12px;margin-bottom:8px}.pka-pr p{margin:3px 0;font-size:14px}.pka-pres .pka-row{flex-wrap:wrap;gap:6px}.pka-pres a.pka-b{text-decoration:none;display:inline-block}.pka-vd{background:#E8412C!important;color:#fff!important}' +
    '.pka-vg{background:#fff1ee;border:2px dashed #E8412C;border-radius:12px;padding:8px 12px;margin:6px 0 8px;font-size:14px;font-weight:700;color:#7a2a1d}' +
    '.pka-shd{background:#1d9e75!important;color:#fff!important}' +
    '.pka-bar a.pka-sld{font:800 13px/1 "Nunito",system-ui,sans-serif;background:#FFDF5A;color:#33479C;border-radius:999px;padding:7px 11px;text-decoration:none}' +
    '.pka-deck{max-width:760px;width:calc(100% - 28px);box-sizing:border-box;margin:12px auto;padding:12px 14px;background:#fff;border-radius:24px;box-shadow:0 4px 16px #33479c22;display:flex;flex-wrap:wrap;gap:12px;align-items:center;text-align:left;font:700 15px/1.4 "Nunito",system-ui,sans-serif;color:#33304a}' +
    '.pka-deck a.pka-dki{display:block;flex:none;width:210px;max-width:100%;margin:0;padding:0;border:0;background:none;box-shadow:none}.pka-deck a.pka-dki img{display:block;width:100%;height:auto;border-radius:14px;border:2px solid #FFDF5A;box-sizing:border-box}.pka-dkt{flex:1;min-width:200px}.pka-dkt>b{display:block;font-size:18px;color:#33479C}' +
    '.pka-dkt .pka-row{margin-top:8px;gap:6px}.pka-dkt .pka-b{display:inline-block;width:auto;margin:0;text-align:center;text-decoration:none;border:0;box-shadow:none;color:#fff;background:#33479C}.pka-dkt .pka-b.pka-vd{background:#E8412C}' +
    '.pka-past{margin:10px 0}.pka-past summary{cursor:pointer;font-weight:800;color:#33479C;font-size:15px}' +
    '.pka-myhub{max-width:760px;margin:20px auto;padding:14px 16px;background:#fff;border-radius:20px;box-shadow:0 3px 14px #33479c22}.pka-myhub h3{margin:0;color:#33479C}.pka-myhub .pka-mybox{max-height:none}' +
    '@media(max-width:520px){.pka-lk{grid-template-columns:1fr}}' +
    '.pka-rem{position:fixed;left:50%;bottom:12px;transform:translateX(-50%);z-index:2147483000;width:min(520px,calc(100% - 20px));max-height:70vh;overflow:auto;background:#fff;border-radius:18px;box-shadow:0 8px 30px #0004;padding:12px 14px;border:3px solid #FFDF5A;font-family:inherit}' +
    '.pka-rem .pka-share{margin:8px 0 0}.pka-rh{display:flex;align-items:center;gap:10px;color:#33479C;font-size:17px}.pka-rh img{width:54px;height:auto}.pka-rx{position:absolute;top:6px;right:8px;border:0;background:#eef1f8;border-radius:50%;width:30px;height:30px;font-size:20px;cursor:pointer;color:#33479C}' +
    'html.pka-snap .pka-rem,html.pka-snap .pka-bar,html.pka-snap .pka-gv{display:none!important}' +
    '.pka-s1{font-weight:800;color:#33479C;font-size:16px;margin-bottom:6px}.pka-s1 span{font-size:13px;color:#e8590c;margin-left:6px}.pka-sr{flex-wrap:wrap;gap:6px}.pka-sr a{text-decoration:none}' +
    '.pka-more{margin-top:10px;padding-top:10px;border-top:2px dashed #ffd36b;text-align:center}.pka-mg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.pka-mg a{display:block;background:#fff;border:2px solid #33479C;border-radius:14px;padding:8px 4px;text-decoration:none;color:#33479C;font-size:22px}' +
    '.pka-mg b{display:block;font-size:13.5px}.pka-mg span{display:block;font-size:11.5px;color:#6b7290}.pka-skip{margin-top:8px;border:0;background:none;color:#6b7290;text-decoration:underline;font-weight:700;cursor:pointer;font-size:14px}' +
    'html.pka-snap .pka-hide,html.pka-snap .zbar,html.pka-snap header.top,html.pka-snap nav.nav,html.pka-snap .rub,html.pka-snap .sbar,html.pka-snap #fm button{display:none!important}' +
    '.pka-shotw{width:900px}.pka-pg{display:block;width:100%;border:2px solid #e3e8f7;border-radius:12px;margin:6px 0 8px;position:relative}' +
    '.pka-shot{position:absolute;left:0;top:0;z-index:-1;width:720px;box-sizing:border-box;padding:18px 20px 14px;background:#fff;font:600 16px/1.35 "Nunito",system-ui,sans-serif;color:#1d2340;overflow:hidden}' +
    '.pka-wm{position:absolute;left:50%;top:58%;width:560px;transform:translate(-50%,-50%) rotate(-18deg);opacity:.1;pointer-events:none;z-index:5}' +
    '.pka-sh{position:relative;display:flex;align-items:center;gap:14px;background:#33479C;border-radius:20px;padding:12px 16px;color:#fff;border-bottom:5px solid #FFDF5A}.pka-sh>img{height:52px;background:#fff;border-radius:12px;padding:4px 8px}' +
    '.pka-st2{flex:1}.pka-st2 small{display:block;color:#FFDF5A;font-weight:800;letter-spacing:.04em;font-size:13px}.pka-st2 b{display:block;font-size:21px}.pka-st2 i{display:block;font-style:normal;font-size:14px;opacity:.9}' +
    '.pka-sc{background:#FFDF5A;color:#33479C;border-radius:18px;padding:6px 14px;text-align:center;min-width:96px}.pka-sc b{display:block;font-size:34px;line-height:1.05}.pka-sc span{font-size:20px;letter-spacing:2px}' +
    '.pka-who2{position:relative;margin:10px 4px;font-weight:800;color:#33479C}' +
    '.pka-it{position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.pka-it>div{position:relative;border:3px solid #9ad8ad;border-radius:14px;padding:6px;text-align:center;background:#ffffffd9}.pka-it>div.n{border-color:#f3a3a3}' +
    '.pka-it img{width:100%;aspect-ratio:1;object-fit:contain;border-radius:8px}.pka-it span{display:block;font-weight:800;color:#33479C;font-size:13px;line-height:1.2;margin-top:2px}.pka-it em{position:absolute;top:4px;right:6px;font-style:normal;font-weight:900;color:#2b8a3e;font-size:20px}.pka-it .n em{color:#d6336c}' +
    '.pka-gl{position:relative;margin:0;padding:0}.pka-gl li{margin:5px 0;padding:6px 10px;border-radius:10px;background:#effaf2cc;display:flex;justify-content:space-between;gap:10px}.pka-gl li.n{background:#fff0f0cc}.pka-gl b{white-space:nowrap;color:#2b8a3e;font-size:20px}.pka-gl u{text-decoration:none;font-weight:900;color:#33479C;background:#FFDF5A;border-radius:6px;padding:0 5px}.pka-gl li.n b{color:#d6336c}' +
    '.pka-gl small{display:block;font-size:14px;color:#5a5672;margin-top:2px}.pka-gl s{color:#d6336c;font-weight:800}.pka-gl img{height:44px;width:auto;vertical-align:middle;border-radius:6px}.pka-gl s img{height:32px}' +
    '.pka-it>div.tx{padding:8px 26px 8px 8px}.pka-it small{display:block;font-size:12px;color:#d6336c}.pka-it small img{width:34px;display:inline-block;vertical-align:middle}' +
    /* chữ có sẵn trong máy: font tải từ mạng không vào được ảnh, chữ rộng ra sẽ tràn dòng */
    '.pka-shot.pka-full,.pka-full *{font-family:"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif}.pka-full :is(.pka-sc,.pka-fk i,.pka-fk b,.pka-fk em){white-space:nowrap;flex:none}.pka-full .pka-sc{min-width:124px}.pka-full .pka-sc span{font-size:16px;font-weight:700;letter-spacing:0}.pka-full .pka-st2 small{font-size:17px}.pka-full .pka-st2 b{font-size:27px}.pka-full .pka-who2{font-size:20px}.pka-full .pka-ft{font-size:14px}' +
    '.pka-fk{position:relative;margin:8px 0 0;border:2px solid #dfe5f6;border-radius:16px;overflow:hidden}.pka-fh{display:flex;align-items:baseline;gap:10px;background:#e9eefb;padding:6px 14px;color:#33479C;font-weight:900;font-size:22px}.pka-fh span{flex:1}.pka-fh small{font-size:15px;font-weight:700;margin-left:8px}.pka-shot .pka-fh i{font-style:normal;font-weight:800;font-size:17px;color:#5a5672}.pka-fh em{font-style:normal;font-weight:700;font-size:15px;min-width:42px;text-align:right}' +
    '.pka-ftg{background:#33479C;color:#fff}.pka-fr{display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px}.pka-fr span{display:flex;gap:7px;align-items:baseline;border-radius:10px;padding:4px 10px;font-size:17px;font-weight:700;white-space:nowrap;background:#eef0f6;color:#5a5672}.pka-fr b{font-weight:900;font-size:19px}.pka-fr .g{background:#e2f6e8;color:#1f6b35}.pka-fr .v{background:#fff0d1;color:#8a4600}.pka-fr .d{background:#ffe1e1;color:#b02020}' +
    '.pka-fg,.pka-fl{position:relative;margin:10px 0 0;padding:10px 14px;border-radius:16px;background:#fff7d6;border:2px solid #ffd84d;font-size:19px;line-height:1.4;font-weight:500}.pka-fg.y{background:#effaf2;border-color:#9ad8ad}.pka-shot :is(.pka-fg,.pka-fl) h4{margin:0 0 6px;font-size:22px;line-height:1.3;font-weight:900;color:#33479C}.pka-shot :is(.pka-fg,.pka-fl) p{margin:0 0 6px}.pka-fg b,.pka-fl b{font-weight:800}.pka-fg small{font-size:16px;color:#5a5672}.pka-fg .m{color:#b35a00}.pka-fg div{font-size:17px;font-weight:800;color:#33479C}' +
    '.pka-fl{background:#fff;border-color:#f3b1b1;padding-bottom:4px}.pka-fl>div{border-top:1px solid #f0dede;padding:8px 0 4px}.pka-shot .pka-fl p{margin:0 0 4px}.pka-fl strong{font-weight:900;color:#33479C}.pka-fl .k{font-weight:800}.pka-fl s{text-decoration:none;color:#c92a2a;margin-right:14px}.pka-fl u{text-decoration:none;color:#1f7a3a}.pka-shot .pka-fl .ly{font-weight:500;font-size:18px;color:#3b3f5c}.pka-fl .c{border-top:1px solid #f0dede;padding-top:8px;font-size:17px;font-weight:700;color:#5a5672}' +
    '.pka-dt{max-width:760px;margin:18px auto 0;text-align:left;font:600 16px/1.35 "Nunito",system-ui,sans-serif;color:#1d2340}@media(max-width:560px){.pka-dt .pka-it{grid-template-columns:repeat(3,1fr)!important}}' +
    'html.pka-hw a.gohome,html.pka-hw a.it[href$="#cambridge"]{display:none!important}' +
    '.pka-ht{position:relative;margin-top:12px;font:700 12.5px/1.4 ui-monospace,monospace;color:#33479C}.pka-ft{position:relative;margin-top:6px;font-size:12px;color:#7a819c;text-align:center}' +
    '.pka-share{margin:12px 0 4px;padding:12px;border-radius:14px;background:#fff7d6;border:2px dashed #ffc83d;font-size:15px;text-align:left}' +
    '.pka-tags{margin:8px 0;padding:10px 12px;background:#fff;border-radius:10px;font:800 14px/1.5 ui-monospace,Menlo,monospace;color:#30428f;white-space:pre-wrap;user-select:all}' +
    '.pka-gb{display:flex;align-items:center;gap:8px;margin-bottom:8px}.pka-gb img{width:92px;height:84px;object-fit:contain;flex:none}.pka-gb p{position:relative;flex:1;margin:0!important;background:#fff;border:3px solid #FFDF5A;border-radius:18px;padding:9px 12px;font-weight:800;font-size:16px;line-height:1.35;color:#33479C;text-align:left}' +
    '.pka-gb p::before{content:"";position:absolute;left:-10px;top:50%;width:14px;height:14px;margin-top:-8px;background:#fff;border:solid #FFDF5A;border-width:0 0 3px 3px;transform:rotate(45deg)}' +
    '.pka-gd .pop{animation:pkaPop .5s ease-out,pkaBoo 1.6s ease-in-out .5s infinite}@keyframes pkaPop{0%{transform:scale(.6) rotate(-8deg)}60%{transform:scale(1.12) rotate(4deg)}100%{transform:none}}' +
    '.pka-gd ol{list-style:none;margin:0;padding:0;display:grid;gap:8px}.pka-gd li{position:relative;display:flex;align-items:center;gap:8px}' +
    '.pka-gd li:not(.on){display:none}.pka-gd li{flex-direction:column}.pka-gd li .pka-b,.pka-gd li .btn{width:100%}.pka-fb2{display:block;margin:6px auto 0;color:#33479C!important}.pka-nx{border:0;background:none;color:#5a5f7d;font:800 14px/1 "Nunito",sans-serif;padding:8px 14px;cursor:pointer}' +
    '.pka-dots{display:flex;justify-content:center;gap:7px;margin-top:8px}.pka-dots:empty{display:none}.pka-dots i{width:10px;height:10px;border-radius:9px;background:#e4dcb8}.pka-dots i.on{width:26px;background:#33479C}.pka-dots i.ok{background:#22a861}' +
    '.pka-gd li .pka-b,.pka-gd li .btn{flex:1;margin:0;min-height:48px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font:900 17px/1.2 "Nunito",system-ui,sans-serif;color:#fff;border-radius:16px;padding:8px 12px;text-decoration:none;box-shadow:none;animation:none}' +
    '' +
    '.pka-gd li.on .pka-b,.pka-gd li.on .btn{outline:4px solid #FFDF5A;animation:pkaQ 1.1s ease-in-out infinite}@keyframes pkaQ{50%{transform:scale(1.03)}}.pka-gd li.on::after{content:"👆";position:absolute;right:14px;top:26px;font-size:32px;z-index:2;pointer-events:none;animation:pkaBoo .9s ease-in-out infinite}' +
    '.pka-tgd{margin-top:10px;font-weight:800;color:#33479C}.pka-tgd summary{cursor:pointer}@media(prefers-reduced-motion:reduce){.pka-gd *{animation:none!important}}' +
    '.pka-snapb{margin-left:6px;background:#ff6fa5}' +
    '.pka-snapcard{box-sizing:border-box;width:calc(100% - 20px);display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin:10px auto;max-width:1100px;padding:12px 16px;background:#fff;border:3px solid #ffd84d;border-radius:18px;font:700 16px/1.4 "Nunito",system-ui,sans-serif;color:#30428f}' +
    '.pka-snapcard img{height:46px}.pka-snapcard>div{flex:1;min-width:200px}.pka-snapcard .pka-tags{flex-basis:100%;margin:0}' +
    'html.pka-snap .cel,html.pka-snap .pka-bg,html.pka-snap .pka-toast,html.pka-snap .pka-tbar,html.pka-snap .pka-gv{display:none!important}' +
    'html.pka-snap *{animation:none!important}' +
    '.pka-hi{display:block;width:96px;height:auto;margin:0 auto 2px;filter:drop-shadow(0 4px 6px #0002)}.pka-hit{text-align:center;margin:0 0 12px!important}.pka-his{text-align:center;margin:4px 0 12px!important;color:#6b6784}' +
    '#pka-n,#pka-k{margin:0 0 10px}.pka-boo{object-fit:contain}' +
    '.pka-back{position:fixed;right:12px;bottom:14px;z-index:9998;background:#20b486;color:#fff!important;text-decoration:none;font:900 15px/1 "Nunito",system-ui,sans-serif;border-radius:99px;padding:12px 16px;box-shadow:0 4px 0 #0f6e59,0 8px 20px #0003}' +
    '.pka-home{max-width:760px;width:calc(100% - 28px);box-sizing:border-box;margin:10px auto 14px;padding:14px 16px;background:#fff;border-radius:24px;box-shadow:0 4px 16px #33479c22;display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;font-family:"Nunito",system-ui,sans-serif}' +
    '.pka-home>img{width:84px;height:auto}.pka-hm{flex:1;min-width:180px}.pka-hm b{display:block;font-size:24px;color:#33479C}.pka-hm span{color:#6b6784;font-weight:700}' +
    '.pka-pb{height:12px;background:#fff1c2;border-radius:99px;margin:8px 0 2px;overflow:hidden}.pka-pb i{display:block;height:100%;background:linear-gradient(90deg,#20b486,#7bd88f);border-radius:99px}.pka-hm small{display:block;color:#0f6e59;font-weight:800}' +
    '.pka-go{display:inline-block;margin-top:8px;background:#e6537d;color:#fff!important;text-decoration:none;font-weight:900;border-radius:99px;padding:8px 16px;box-shadow:0 3px 0 #b93a5e}' +
    '.pka-hd{display:flex;gap:8px}.pka-bar .pka-hd button{font-size:14px;padding:8px 13px;white-space:nowrap}@media(max-width:700px){.pka-hd{flex:1 0 100%}.pka-bar .pka-hd button{flex:1;padding:11px 4px}}' +
    '.pka-hw2{position:relative;max-width:440px;text-align:center}.pka-hw2 h3{padding:0 34px}.pka-hw2 .pka-rx{width:44px;height:44px;font-size:26px;z-index:1}.pka-hw2 video{display:block;margin:10px auto 14px;height:min(70vh,680px);max-width:100%;aspect-ratio:9/16;border-radius:18px;background:#FFD204}.pka-hw2.po{max-width:760px}.pka-hw2 img{display:block;width:100%;height:auto;margin-top:10px;border-radius:14px;border:2px solid #FFDF5A}' +
    '.pka-old{flex-basis:100%;border-top:2px dashed #ffe28a;padding-top:8px}.pka-old b{color:#A65F00;font-size:14px}.pka-old a{display:flex;justify-content:space-between;gap:8px;padding:6px 10px;margin-top:6px;background:#fffbea;border-radius:12px;color:#33479C;text-decoration:none;font-weight:700;font-size:14px}.pka-old em{font-style:normal;color:#0f6e59}' +
    '.pka-names{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin:10px 0}' +
    '.pka-nm{border:2px solid #cfe9e0;background:#f4fffb;border-radius:14px;padding:10px 8px;cursor:pointer;font:inherit;text-align:center;color:#0f6e59}' +
    '.pka-nm.pka-last{border-color:#17977a;background:#e2f8f0}.pka-nm:hover{border-color:#ff9bb8;background:#fff}.pka-nm b{display:block;font-size:18px}.pka-nm small{color:#6b6784}' +
    '.pka-vbar{position:fixed;left:0;right:0;top:0;z-index:2147483200;display:flex;align-items:center;gap:6px 14px;flex-wrap:wrap;background:#32469D;color:#fff;font:700 15px/1.3 "Nunito",system-ui,sans-serif;padding:9px 14px}.pka-vbar span{flex:1}.pka-vbar button{font:800 14px/1 "Nunito",sans-serif;background:#FFD204;color:#22264A;border:0;border-radius:999px;padding:9px 16px;cursor:pointer}' +
    'html.pka-view body{box-sizing:border-box;max-width:210mm!important;margin:0 auto!important;padding:70px 10mm 40px!important;background:#fff!important;-webkit-user-select:none;user-select:none}html.pka-view .pka-tbar{display:none!important}' +
    '@media print{html.pka-np body{display:none!important}html.pka-bw{filter:grayscale(1)}.pka-vbar{display:none!important}}' +
    '@media print{.pka-fab,.pka-bar,.pka-bg,.pka-gv,.pka-tbar{display:none!important}}';
  function addCss() { var s = document.createElement('style'); s.setAttribute('data-pka', ''); s.textContent = css; document.head.appendChild(s); }
  function el(tag, attrs, html) { var e = document.createElement(tag); for (var k in attrs || {}) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function modal(html) {
    var bg = el('div', { class: 'pka-bg' }), box = el('div', { class: 'pka-box', role: 'dialog', 'aria-modal': 'true' }, html);
    bg.appendChild(box); document.body.appendChild(bg);
    bg.addEventListener('click', function (e) { if (e.target === bg && bg.dataset.lock !== '1') bg.remove(); });
    return { bg: bg, box: box, q: function (s) { return box.querySelector(s); }, close: function () { bg.remove(); } };
  }
  /* mascot Boo (thay con thỏ): chọn dáng theo loại trang; hình ở theme/boo, vẽ bằng tools/theme/boo.py */
  var MASC = BASE + '../theme/boo/';
  function mascotFor() {
    var t = (document.title + ' ' + location.pathname + ' ' + ((document.querySelector('h1') || {}).textContent || '')).toLowerCase();
    if (/dictation|chép chính tả/.test(t)) return 'write';
    if (/listen|nghe/.test(t)) return 'listen';
    if (/flash/.test(t)) return 'flash';
    if (/match|nối/.test(t)) return 'match';
    if (/anagram|spell|xếp chữ/.test(t)) return 'spell';
    if (/speak|nói/.test(t)) return 'speak';
    if (/writ|viết/.test(t) && !/read/.test(t)) return 'write';
    if (/read|writ|đọc/.test(t)) return 'read';
    if (/gramm|ngữ pháp/.test(t)) return 'gram';
    if (/quiz|test|ôn/.test(t)) return 'quiz';
    return 'cute';
  }
  function swapBunny() {
    Array.prototype.forEach.call(document.querySelectorAll('svg.bunny'), function (b) {
      var i = el('img', { class: 'bunny pka-boo', src: MASC + mascotFor() + '.png', alt: 'Boo', width: '92', height: '86' });
      b.replaceWith(i);
    });
    Array.prototype.forEach.call(document.querySelectorAll('.brand>i'), function (b) {
      if (b.textContent.trim() !== '🐰') return;
      b.replaceChildren(el('img', { src: MASC + 'face.png', alt: '', style: 'width:100%;height:100%;object-fit:contain;display:block' }));
    });
  }
  /* bé đã nhập tên ở bảng chào → điền sẵn ô "Tên" trong bài và ẩn đi (chỉ nhập tên 1 lần) */
  function fillName() {
    if (!student || !student.name) return;
    var nm = student.nick && student.nick !== student.name ? student.name + ' (' + student.nick + ')' : student.name;
    try { localStorage.setItem('pk-name', nm); } catch (e) {}
    Array.prototype.forEach.call(document.querySelectorAll('input#name'), function (n) {
      if (n.__pkaName && n.value === nm) return; n.__pkaName = 1;   /* đổi tên thì điền lại */
      n.value = nm; n.dispatchEvent(new Event('input', { bubbles: true }));
      var box = n.parentNode, only = box && box.querySelectorAll('input,textarea,select,button').length === 1 && box.textContent.length < 40;
      (only ? box : n).style.setProperty('display', 'none', 'important');
    });
  }
  function copy(text, btn) {
    var done = function () { var t = btn.textContent; btn.textContent = '✓ Đã copy'; setTimeout(function () { btn.textContent = t; }, 1800); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback); else fallback();
    function fallback() { var ta = el('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) {} ta.remove(); }
  }
  function pageTitle() {
    var h = document.querySelector('h1');
    var t = (h && h.textContent.trim()) || document.title || location.pathname;
    return t.replace(/\s+/g, ' ').slice(0, 150);
  }

  /* =================== STUDENT MODE =================== */
  var TEACHERS = ['Ms. Trang', 'Ms. Phương Anh', 'Ms. Trâm', 'Ms. Lan', 'Ms. Nguyệt', 'Ms. Phương', 'Ms. Giang'];
  function autoTitle() {
    var m = location.pathname.match(/\/day(\d+)-(\d+)\//i), base = (document.title || '').replace(/\s*·\s*Peekaboo\s*$/i, '').trim();
    return ((m && !/^day/i.test(base) ? 'DAY ' + m[1] + '-' + m[2] + ' · ' : '') + base).slice(0, 150);
  }
  /* Tạo tham số link: dùng nơi nhận mặc định thì tạo link ngắn ?b=, không thì giữ ?giao= cũ. */
  function shortParam(u, c, g, t, tDefault) {
    if (u !== DEFAULT_ENDPOINT) return ['giao', enc({ u: u, c: c, g: g, t: t })];
    var gi = TEACHERS.indexOf(g), arr = [c, gi >= 0 ? gi : g];
    if (t && t !== tDefault) arr.push(t);
    return ['b', enc(arr)];
  }
  var params = new URLSearchParams(location.search);
  var A = null;
  /* Link ngắn ?b=…: chỉ mang [lớp, số thứ tự GV, tên bài nếu cô tự sửa]; nơi nhận là mặc định, tên bài tự lấy theo trang. */
  if (params.get('b')) {
    var bb = dec(params.get('b'));
    if (bb && bb.length) A = { u: DEFAULT_ENDPOINT, c: bb[0] || '', g: typeof bb[1] === 'number' ? (TEACHERS[bb[1]] || '') : (bb[1] || ''), t: bb[2] || '', auto: !bb[2], w: Array.isArray(bb[3]) ? bb[3] : null, only: !!bb[4] };
  } else if (params.get('giao')) {
    A = dec(params.get('giao'));
  }
  if (A) { A.root = location.pathname.replace(/[^\/]*$/, ''); put(SS, 'pka-assign', A); }
  if (!A) { var s = get(SS, 'pka-assign'); if (s && location.pathname.indexOf(s.root) === 0) A = s; }
  if (A && A.auto) A.t = autoTitle();
  if (A && !OK_URL.test(A.u || '')) A = null;

  /* tên, nickname chỉ viết hoa chữ đầu (KELVIN → Kelvin), giống tenNk_ trong Apps Script. Máy của bé còn giữ tên kiểu cũ: đổi tên đang lưu,
     và đổi luôn tên ở các sổ ghi theo tên bé (Boo, ảnh đại diện) để Boo không bị mất. Hai kiểu cùng có thì giữ số lớn hơn */
  function tenDep(t) { return String(t == null ? '' : t).normalize('NFC').replace(/\s+/g, ' ').trim().replace(/[^\s.\-]+/g, function (w) { return w.charAt(0).toUpperCase() + (w === w.toUpperCase() ? w.slice(1).toLowerCase() : w.slice(1)); }); }
  function doiTenCu() {
    ['pka-student', 'pka-hs'].forEach(function (k) { var s = get(LS, k), o = 0; if (s) ['name', 'nick', 'given'].forEach(function (x) { if (typeof s[x] === 'string' && s[x] !== tenDep(s[x])) { s[x] = tenDep(s[x]); o = 1; } }); if (o) put(LS, k, s); });
    ['pk-mon-boo', 'pk-mon-ten', 'pk-mon-anb', 'pk-mon-dau', 'pk-ws-ngay', 'pk-ava'].forEach(function (k) {
      var D = get(LS, k), o = 0; if (!D || typeof D !== 'object' || Array.isArray(D)) return;
      Object.keys(D).forEach(function (cu) {
        var moi = cu === 'me' ? cu : cu.split('|').map(tenDep).join('|'), a = D[cu], b = D[moi]; if (moi === cu) return; o = 1; delete D[cu];
        if (b === undefined) D[moi] = a; else if (typeof a === 'number') D[moi] = Math.max(a, +b || 0);
        else if (k === 'pk-mon-boo') Object.keys(a || {}).forEach(function (x) { b[x] = Math.max(+b[x] || 0, +a[x] || 0); });
      });
      if (o) put(LS, k, D);
    });
    try { var g = LS.getItem('pk-mon-tend'); if (g && g !== tenDep(g)) LS.setItem('pk-mon-tend', tenDep(g)); } catch (e) {}
  }
  try { doiTenCu(); } catch (e) {}
  var student = get(LS, 'pka-student');
  /* bé đã nhập tên ở pop-up vao-web.js và đang tự luyện (không mở từ link cô giao): bài cũng gửi về, ghi theo lớp của bé */
  function hocSinh() {
    if (A || /\/ielts[a-z0-9-]*\//.test(location.pathname)) return null;   /* IELTS không có pop-up, không ghi bài tự luyện */
    try { if (SS.getItem('pk-office') || SS.getItem('pk-portal') || SS.getItem('pk-teacher') || LS.getItem('pk-gv') || LS.getItem('pk-nuoi')) return null; } catch (e) { return null; }
    var h = get(LS, 'pka-hs'); return h && h.name && h.cls ? h : null;
  }
  /* một máy chỉ có một bé đang dùng: thẻ tên góc trái (pka-hs, vao-web.js) và tên ở link cô giao (pka-student) phải là cùng một bé, bé chọn tên sau cùng là đúng.
     Pop-up lưu cả hai, nên khi lệch nhau thì pka-student là tên mới hơn. Bé chọn tên từ danh sách lớp → thẻ tên đổi theo; tên tự gõ (chưa khớp danh sách) → bỏ thẻ tên cũ để pop-up hỏi lại. */
  function chuThuong(x) { return String(x || '').normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim(); }
  function lopGon(c) { return String(c || '').split('·')[0].toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  function goiLa(b) { return b.nick || b.name; }
  function dongBo(lop) {
    var h = get(LS, 'pka-hs'), s = get(LS, 'pka-student'); if (!s || !s.name) return;
    lop = String(lop || '').split('·')[0].trim();
    if (h && h.name && chuThuong(goiLa(h)) === chuThuong(goiLa(s)) && (chuThuong(h.name) === chuThuong(s.name) || lopGon(h.cls) === lopGon(lop))) return;
    if (s.picked && s.nick && /\d/.test(lop) && !/^IELTS/i.test(lop)) {
      put(LS, 'pka-hs', { name: s.name, nick: s.nick === s.name ? '' : s.nick, cls: lop, at: Date.now() });
      try { LS.removeItem('pka-khach'); } catch (e) {}
    } else if (h) try { LS.removeItem('pka-hs'); } catch (e) {}
  }
  var sentState = {};   // label -> state
  var explicit = false;

  /* chọn tên xong: cập nhật thanh trên cùng, ô "Tên" trong bài và lời chào */
  function named() {
    var w = document.querySelector('.pka-who'); if (w) w.textContent = student.name + (student.nick ? ' (' + student.nick + ')' : '');
    fillName();
    var oh = document.querySelector('.pka-home'); if (oh) { oh.remove(); kidHome(); }
  }
  function studentBar() {
    var bar = el('div', { class: 'pka-bar', role: 'status' });
    bar.innerHTML = '<span>📚 Bài được giao' + (A.c ? ' · <b>' + esc(A.c) + '</b>' : '') + '</span>' +
      '<span>👧 <b class="pka-who"></b></span><button type="button" class="l pka-chg">Đổi tên</button>' +
      '<span class="pka-sp"></span><span class="pka-st"></span>' +
      '<button type="button" class="pka-snap2">📸 Chụp hình</button><button type="button" class="pka-fb">💬 Góp ý bài</button><button type="button" class="pka-done">Con làm xong rồi</button>';
    document.body.insertBefore(bar, document.body.firstChild);
    if (norm(location.href) === A.root) {
      var hd = el('div', { class: 'pka-hd' }, '<button type="button">🎬 Video hướng dẫn</button><button type="button">📋 Poster hướng dẫn</button>');
      hd.firstChild.onclick = function () { howTo(); }; hd.lastChild.onclick = function () { howTo(true); };
      bar.insertBefore(hd, bar.firstChild);
    }
    var sn = bar.querySelector('.pka-snap2');
    myDeck(function (k, d) {
      if (d.k === 'video') return;
      var a = el('a', { class: 'pka-sld', href: deckUrl(k), target: '_blank', rel: 'noopener' }); a.textContent = deckLabel(d);
      bar.insertBefore(a, bar.querySelector('.pka-fb'));
    });
    if (norm(location.href) === A.root) sn.remove(); else sn.onclick = function () { snap(sn); };
    var who = bar.querySelector('.pka-who');
    who.textContent = student ? student.name + (student.nick ? ' (' + student.nick + ')' : '') : '…';
    bar.querySelector('.pka-chg').onclick = function () { askName(named); };
    bar.querySelector('.pka-fb').onclick = function () { ensureName(feedbackDialog); };
    bar.querySelector('.pka-done').onclick = function () { var b = this; ensureName(function () { doneDialog(b); }); };
    return bar;
  }
  /* ---- tiến độ các bài của link giao (cả Day hoặc 1 bài) ---- */
  function norm(u) { try { return new URL(u, location.href).pathname.replace(/index\.html$/, ''); } catch (e) { return u; } }
  function lessons() { return A.list && A.list.length ? A.list : [{ p: A.root, n: pageTitle() }]; }
  function progKey() { return 'pka-prog:' + A.root + '|' + (A.c || ''); }
  function doneMap() { return get(LS, progKey()) || {}; }
  function markDone() {
    if (!A) return;
    var m = doneMap(), here = norm(location.href);
    if (!lessons().some(function (l) { return l.p === here; })) return;
    m[here] = Date.now(); put(LS, progKey(), m); paintProg();
  }
  function paintProg() {
    var m = doneMap(), L = lessons(), n = L.filter(function (l) { return m[l.p]; }).length;
    Array.prototype.forEach.call(document.querySelectorAll('a.ls[href]'), function (a) {
      if (m[norm(a.getAttribute('href'))]) a.classList.add('pka-ok');
    });
    var b = document.querySelector('.pka-done');
    if (b) { b.classList.toggle('pka-all', n === L.length); b.textContent = 'Con làm xong rồi' + (L.length > 1 ? ' (' + n + '/' + L.length + ')' : ''); }
  }
  /* ---- 📋 Bài của con: các link cô đã giao (đã xong / chưa xong) + web Cambridge + Góc tự học ---- */
  var ROOT = BASE + '../';
  /* tên lớp không kèm lịch học: "MOVERS A36 · T7 – CN" → "MOVERS A36" */
  function clsName() { return String(A && A.c || '').split('·')[0].trim(); }
  function myList() { return get(LS, 'pka-my') || []; }
  function myRecord() {
    var L = myList(), k = A.root + '|' + (A.c || ''), i = -1;
    L.forEach(function (x, j) { if (x.k === k) i = j; });
    var rec = i >= 0 ? L[i] : { k: k, r: A.root, c: A.c || '', first: Date.now() };
    if (params.get('b') || params.get('giao') || !rec.href) rec.href = location.href;
    if (i < 0 && +params.get('bu')) rec.bu = +params.get('bu'); else if (rec.bu && (params.get('b') || params.get('giao')) && !params.get('bu')) delete rec.bu;   /* bu: bé tự mở từ trang Bài của khoá (bai-cua-khoa/), không phải bài cô giao */
    if (norm(location.href) === A.root || !rec.t) rec.t = (A.t || pageTitle()).replace(/\s*·\s*Peekaboo\s*$/i, '');
    rec.n = lessons().length; rec.at = Date.now(); if (rec.l && A.list && A.list.length && lessons().some(function (l) { return rec.l.indexOf(l.p) < 0; })) rec.tu = rec.at;   /* cô giao thêm bài vào link cũ: tính ngày từ lúc này (PKMon.doi) */
    if (A.list && A.list.length || !rec.l) rec.l = lessons().map(function (l) { return l.p; });   /* assign/qua.js: biết khi nào đã làm hết */
    if (i >= 0) L.splice(i, 1);
    L.unshift(rec); put(LS, 'pka-my', L.slice(0, 60));
  }
  /* link này là bài của bé nào (hai anh em có thể dùng chung máy): để nút "Về bài của…" không mở nhầm bài của bé khác */
  function ghiChu() {
    var L = myList(), k = okKey(), x = L.filter(function (y) { return y.k === k; })[0], t = student && chuThuong(goiLa(student));
    if (!x || !t || (x.ai || []).indexOf(t) >= 0) return;
    x.ai = (x.ai || []).concat(t).slice(-6); put(LS, 'pka-my', L);
  }
  /* máy dùng chung, hoặc máy cô từng mở link của nhiều lớp: chỉ lấy bài của đúng bé, đúng lớp của bé; cu: bài lớp cũ, phải đúng tên bé đã làm */
  /* lớp thật của bé: theo thẻ tên học sinh (pka-hs) nếu đúng là bé này, không thì theo link cô giao. Bé KET mở nhầm link lớp PET thì vẫn là bé KET */
  function lopThat() {
    var h = get(LS, 'pka-hs');
    return h && h.cls && student && chuThuong(goiLa(h)) === chuThuong(goiLa(student)) ? String(h.cls).split('·')[0].trim() : clsName();
  }
  function cuaBe(x, cu) {
    var t = student && chuThuong(goiLa(student)), co = !!t && (x.ai || []).indexOf(t) >= 0;
    if (cu || !lopThat()) return co;
    return co && lopGon(x.c) === lopGon(lopThat());   /* link chỉ mở ra xem, chưa chọn tên bé thì không tính là bài của bé */
  }
  /* video + poster hướng dẫn làm bài (lam-bai/): chỉ tải khi bấm */
  function howTo(poster) {
    var d = BASE + '../lam-bai/', m = modal('<button type="button" class="pka-rx" aria-label="Đóng">×</button><h3>' + (poster ? 'Poster' : 'Video') + ' hướng dẫn</h3>' + (poster ?
      '<a href="' + d + 'poster.jpg" target="_blank" rel="noopener"><img src="' + d + 'poster.jpg" alt="Poster 7 bước làm bài online"></a>' :
      '<video src="' + d + 'video.mp4" poster="' + d + 'bia.jpg" controls autoplay playsinline></video>'));
    m.box.classList.add('pka-hw2'); if (poster) m.box.classList.add('po'); m.q('.pka-rx').onclick = m.close;
  }
  /* trang chủ của bé (trang Day mở từ link cô gửi): lời chào + tiến độ + làm tiếp + các ngày cô giao trước; không dẫn sang web luyện thi */
  function kidHome() {
    var L = lessons(), m = doneMap(), n = L.filter(function (l) { return m[l.p]; }).length, next = L.filter(function (l) { return !m[l.p]; })[0];
    Array.prototype.forEach.call(document.querySelectorAll('.crumb, .hd > a[href="../"]'), function (x) { if (x.tagName === 'A') x.removeAttribute('href'); else x.style.display = 'none'; });
    var nm = student ? (student.nick || student.name) : '';
    var h = el('section', { class: 'pka-home' });
    h.innerHTML = '<img src="' + MASC + (n >= L.length ? 'stars' : 'cute') + '.png" alt="">' +
      '<div class="pka-hm"><b>Hi ' + esc(nm || 'Boo') + '! 👋</b><span>' + (n >= L.length ? 'Con làm xong hết rồi, giỏi quá!' : 'Hôm nay con có ' + L.length + ' bài') + '</span>' +
      '<div class="pka-pb"><i style="width:' + Math.round(n / L.length * 100) + '%"></i></div><small>Xong ' + n + '/' + L.length + ' bài</small>' +
      (next ? '<a class="pka-go" href="' + esc(next.p) + '">▶ Làm tiếp: ' + esc(String(next.n || '').split('·')[0].trim()) + '</a>' : '') + '</div>';
    var old = L.length && myList().filter(function (x) { return x.r !== A.root && !x.bu && cuaBe(x); }).slice(0, 4);
    if (old && old.length) {
      var o = el('div', { class: 'pka-old' }); o.innerHTML = '<b>Bài cô giao trước</b>';
      old.forEach(function (x) { var a = el('a', { href: x.href || x.r }); var k = recProg(x); a.innerHTML = '<span></span><em>' + (k >= (x.n || 1) ? '✅' : k + '/' + (x.n || 1)) + '</em>'; a.querySelector('span').textContent = String(x.t || '').split('·').slice(0, 2).join('·'); o.appendChild(a); });
      h.appendChild(o);
    }
    var at = document.querySelector('header.top') || document.querySelector('header');
    if (at && at.parentNode) at.parentNode.insertBefore(h, at.nextSibling); else document.body.insertBefore(h, document.body.children[1]);
    if (window.PKNha) PKNha();
  }
  /* bé rời bài (sang web luyện thi, Góc tự học…): nút nổi quay lại trang bài của bé (link cô giao gần nhất, trong 30 ngày) */
  function backHome() {
    var cu = document.querySelector('.pka-back'); if (cu) cu.remove();
    if (isOffice()) return;
    var h = get(LS, 'pka-hs'), st = h && h.name ? h : get(LS, 'pka-khach') ? null : get(LS, 'pka-student'), t = st && chuThuong(goiLa(st));
    var r = myList().filter(function (x) { return !t || (x.ai ? x.ai.indexOf(t) >= 0 : !st.cls || lopGon(x.c) === lopGon(st.cls)); })[0];
    if (!r || !r.href || Date.now() - (r.at || 0) > 30 * 864e5) return;
    var a = el('a', { class: 'pka-back', href: r.href });
    a.textContent = '📚 Về bài của ' + (st ? goiLa(st) : 'con');
    document.body.appendChild(a);
  }
  function recProg(x) { var m = get(LS, 'pka-prog:' + x.r + '|' + x.c) || {}; return Math.min(Object.keys(m).length, x.n || 1); }
  function myPanel() {
    var L = myList(), todo = [], done = [], past = [], ck = tagWord(lopThat());
    L.forEach(function (x) { if (x.k !== okKey() && ck && tagWord(String(x.c || '').split('·')[0]) !== ck) { if (cuaBe(x, 1)) past.push(x); return; } if (x.k !== okKey() && !cuaBe(x)) return; (recProg(x) >= (x.n || 1) ? done : todo).push(x); });
    var d8 = function (t) { var d = new Date(t); return d.getDate() + '/' + (d.getMonth() + 1); };
    var item = function (x) {
      var n = recProg(x), all = x.n || 1, ok = n >= all;
      return '<a class="pka-mi' + (ok ? ' ok' : '') + '" href="' + esc(x.href) + '"><b>' + esc(x.t || 'Bài được giao') + '</b>' +
        '<span>' + (x.c ? esc(x.c) + ' · ' : '') + 'giao ' + d8(x.first) + '</span><em>' + (ok ? '✔ Xong' : (n ? n + '/' + all + ' bài' : 'Chưa làm')) + '</em></a>';
    };
    // các bài của link đang mở
    var m = doneMap(), cur = lessons().map(function (l) {
      return '<a class="pka-ci' + (m[l.p] ? ' ok' : '') + '" href="' + esc(l.p) + '">' + (m[l.p] ? '✔' : '○') + ' ' + esc(l.n || '') + '</a>';
    }).join('');
    var box = el('div', { class: 'pka-mybox' });
    box.innerHTML = (lessons().length > 1 ? '<h4>Bài hôm nay</h4><div class="pka-cl">' + cur + '</div>' : '') +
      '<h4>⏳ Chưa hoàn thành (' + todo.length + ')</h4>' + (todo.length ? todo.map(item).join('') : '<p class="pka-mz">Con đã làm hết bài được giao rồi. Giỏi quá!</p>') +
      '<h4>✔ Đã hoàn thành (' + done.length + ')</h4>' + (done.length ? done.map(item).join('') : '<p class="pka-mz">Chưa có bài nào xong.</p>') +
      (past.length ? '<details class="pka-past"><summary>📚 Lịch sử học tập ở lớp cũ (' + past.length + ' bài)</summary>' + past.map(item).join('') + '</details>' : '') +
      '<div class="pka-pres"></div><h4>Tự học thêm ở nhà</h4><div class="pka-lk"><a href="' + ROOT + '#cambridge"><b>🌐 Web luyện thi Cambridge</b><span>Starters, Movers, Flyers, KET, PET</span></a>' +
      '<a href="' + ROOT + 'goc-tu-hoc/"><b>🏠 Góc tự học tại nhà</b><span>Hướng dẫn tự học & đăng nhập</span></a></div>';
    presBox(box.querySelector('.pka-pres'));
    return box;
  }
  /* poster / slide thuyết trình của Day đang mở (noidung/slides/data.json, do kids/_src/slides.py tạo) */
  var deckP = null;
  function deckData() { return deckP || (deckP = fetch(ROOT + 'noidung/slides/data.json?v=2').then(function (r) { return r.json(); }).catch(function () { return null; })); }
  function deckUrl(k) { return ROOT + 'noidung/slides/?d=' + k; }
  function deckLabel(d) { return d.k === 'poster' ? '🖼 Poster' : '🎞 Slide'; }
  function deckKey(D) {
    var p = (A && A.root) || location.pathname, site = new URL(ROOT, location.href).pathname, m = /\/kids\/([a-z-]+)\/day(\d+)/.exec(p);
    if (m) return ((D.levels[m[1]] || []).filter(function (x) { return +m[2] >= x[0] && +m[2] <= x[1]; })[0] || [])[2];
    if (p.indexOf(site) !== 0) return;
    var s = p.slice(site.length).split('/'); return D.dirs[s[0] === 'superkids' ? s[0] + '/' + s[1] : s[0]];
  }
  function myDeck(cb) { deckData().then(function (D) { var k = D && deckKey(D); if (k && D.decks[k]) cb(k, D.decks[k]); }); }
  function deckCard(k, d) {
    var c = el('section', { class: 'pka-deck' }), pic = d.k !== 'video';   /* video: cấp chưa có ảnh slide, chỉ có video mẫu */
    c.innerHTML = (pic ? '<a class="pka-dki" target="_blank" rel="noopener" href="' + deckUrl(k) + '"><img src="' + ROOT + 'noidung/slides/' + k + '/1.webp" alt=""></a>' : '') + '<div class="pka-dkt"><b>' + (pic ? '🎤 Bài thuyết trình' : '🎬 Video mẫu Speaking') + '</b><span>' + esc(d.t) + '</span><div class="pka-row">' +
      (pic ? '<a class="pka-b" target="_blank" rel="noopener" href="' + deckUrl(k) + '">' + (d.k === 'poster' ? '🖼 Mở poster' : '🎞 Mở slide') + '</a>' : '') +
      (d.v || []).map(function (v) { return '<a class="pka-b pka-vd" target="_blank" rel="noopener" href="' + esc(v[1]) + '">▶ ' + esc(v[0]) + '</a>'; }).join('') + '</div></div>';
    return c;
  }
  /* trang Day: thẻ poster / slide nằm ngay trên danh sách bài */
  function hubDeck() {
    if (/\/bai-\d+\//.test(location.pathname) || !lessonLinks().length) return;
    if (A && norm(location.href) !== A.root) return;
    myDeck(function (k, d) {
      var at = document.querySelector('.lessons') || document.querySelector('a.ls[href], a[href^="bai-"], a[href^="./bai-"]');
      if (at) { at = at.closest('.ws-acts') || at; at.parentNode.insertBefore(deckCard(k, d), at); }
    });
  }
  /* thuyết trình mẫu + video mẫu của chủ đề đang học (noidung/map.json) */
  var mapP = null;
  function presBox(holder) {
    if (!holder) return;
    myDeck(function (k, d) { holder.parentNode.insertBefore(deckCard(k, d), holder); });
    var m = (A.root || location.pathname).match(/\/kids\/([a-z-]+)\/day(\d+)/); if (!m) return;
    (mapP || (mapP = fetch(ROOT + 'noidung/map.json').then(function (r) { return r.json(); }).catch(function () { return {}; }))).then(function (M) {
      var d = +m[2], u = (M[m[1]] || []).filter(function (x) { return d >= x.from && d <= x.to; })[0]; if (!u) return;
      var page = ROOT + 'noidung/' + m[1] + '/' + u.n + '.html';
      holder.innerHTML = '<h4>🎤 Thuyết trình & video mẫu · ' + esc(u.topic) + '</h4><div class="pka-pr">' +
        u.pres.map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + '<p>…</p></div>' +
        '<div class="pka-vg">🎬 Con xem video mẫu và nghe thật nhiều lần nhé. Sau đó con quay video thuyết trình của mình rồi gửi lên nhóm Children English Club - Binh Duong cho cô xem với nha. Cố gắng lên!</div><div class="pka-row">' +
        '<a class="pka-b" href="' + page + '#presentation">📄 Xem cả bài thuyết trình</a>' +
        (u.sh ? '<a class="pka-b pka-shd" href="' + ROOT + 'noidung/' + m[1] + '/' + u.n + '-shadowing/">🎤 Luyện Shadowing từng câu</a>' : '') +
        (u.vids || []).map(function (v) { return '<a class="pka-b pka-vd" target="_blank" rel="noopener" href="' + esc(v[1]) + '">▶ ' + esc(v[0]) + '</a>'; }).join('') +
        (u.vids && u.vids.length ? '' : '<span class="pka-mz">Video mẫu đang cập nhật</span>') + '</div>';
    });
  }
  function myDialog() {
    var w = modal('<h3>📋 Bài của con' + (student ? ' · ' + esc(student.nick || student.name) : '') + '</h3><div class="pka-row" style="justify-content:center"><button type="button" class="pka-b pka-x">Đóng</button></div>');
    w.box.insertBefore(myPanel(), w.q('.pka-row'));
    w.q('.pka-x').onclick = w.close;
  }
  /* ---- hướng dẫn chụp màn hình nộp nhóm Children English Club + hashtag tự động ---- */
  function tagWord(t) { return String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim(); }
  /* #DAY_ theo lesson plan: day1-2 → #DAY_1_2, day16 → #DAY_16 */
  function dayTag() {
    var m = (location.pathname + ' ' + (A && A.root || '')).match(/[\/-]day[-_]?(\d+)(?:[-_](\d+))?\//i) || pageTitle().match(/\bday\s*(\d+)(?:\s*[-–]\s*(\d+))?/i);
    return m ? '#DAY_' + m[1] + (m[2] ? '_' + m[2] : '') : '';
  }
  function lopBe() { var h = A ? null : hocSinh(); return h ? String(h.cls).split('·')[0].trim() : clsName(); }
  function hashtags() {
    if (!A && !hocSinh() || !student || !student.name || !student.nick) return '';
    if (!A && !student.given) student.given = student.name;   /* pop-up đã cho chọn tên gọi */
    var w = tagWord(student.given || student.name).split(' '), r = student.given ? w : (w.length > 1 ? w.slice(1) : w), given = r.slice(-2).join('');
    var cls = tagWord(lopBe()).replace(/ /g, '_');
    return ['#NAME_' + given + '_' + tagWord(student.nick).replace(/ /g, ''), cls ? '#Class_' + cls : '', dayTag(),
      '#PEEKABOOENGLISHCENTER', '#TrungtamngoainguTraGiang', '#Childrenenglishclub_BinhDuong'].filter(Boolean).join('\n');
  }
  /* đã xong hết các bài của link giao (tính cả bài đang mở vì vừa nộp) */
  function allDone() {
    if (!A || !(A.list && A.list.length)) return true;
    var m = doneMap(), here = norm(location.href);
    return lessons().every(function (l) { return m[l.p] || l.p === here; });
  }
  /* mỗi lần nộp: nhắc chụp màn hình; xong hết các bài: hashtag + lời kêu gọi đăng nhóm */
  var GROUP = 'https://www.facebook.com/groups/childrenenglishclub.binhduong';
  /* ---- Boo chỉ bước tiếp theo: từng nút theo thứ tự, mỗi lần chỉ hiện 1 nút, bấm xong (hoặc Bỏ qua) mới hiện nút kế ----
     steps: [{ t: chữ trên nút, boo: dáng ở theme/boo, say: lời Boo, c: màu nút, href | run(btn, xong) | node: nút có sẵn, opt: không bắt buộc }] */
  function guide(steps, bye, end) {
    var g = el('div', { class: 'pka-gd' }), at = 0;
    g.innerHTML = '<div class="pka-gb"><img alt="Boo"><p role="status"></p></div><ol></ol><div class="pka-dots" aria-hidden="true">' + (steps.length > 1 ? steps.map(function () { return '<i></i>'; }).join('') : '') + '</div>';
    var img = g.querySelector('img'), say = g.querySelector('p'), ol = g.querySelector('ol');
    var B = steps.map(function (s, i) {
      var li = el('li'), b = s.node || (s.href ? el('a', { class: 'pka-b', href: s.href }) : el('button', { type: 'button', class: 'pka-b' }));
      if (s.out) { b.target = '_blank'; b.rel = 'noopener'; }
      if (!s.node) { b.textContent = s.t; b.style.background = s.c || '#17977a'; }
      li.appendChild(b); ol.appendChild(li);
      if (i < steps.length - 1 || s.opt) { var sk = el('button', { type: 'button', class: 'pka-nx' }, 'Bỏ qua ›'); sk.onclick = function () { ok(); }; li.appendChild(sk); }
      var ok = function () { if (i >= at) { at = i + 1; paint(); } };
      if (s.run) b.onclick = function () { s.run(b, ok); }; else b.addEventListener('click', ok);
      return li;
    });
    function paint() {
      B.forEach(function (li, i) { li.classList.toggle('on', i === at); });
      Array.prototype.forEach.call(g.querySelectorAll('.pka-dots i'), function (d, i) { d.className = i < at ? 'ok' : i === at ? 'on' : ''; });
      if (at >= steps.length && end) end();
      var s = steps[at] || bye || { boo: 'love', say: 'Con làm xong hết rồi. Hẹn gặp con bài sau nha!' };
      img.src = MASC + s.boo + '.png'; say.textContent = s.say;
      img.classList.remove('pop'); void img.offsetWidth; img.classList.add('pop');
    }
    paint();
    return g;
  }
  var snapped = false;   /* trang này đã chụp ảnh rồi thì màn kết không bắt chụp lại */
  function shareBox(full, nextEl) {
    if (full === undefined) full = allDone();
    var box = el('div', { class: 'pka-share' }), snapStep = { t: '📸 Chụp ảnh kết quả', c: '#e6457f', boo: 'camera', say: 'Chụp ảnh kết quả nào!', run: function (b, ok) { snap(b, function () { snapped = true; ok(); }); } };
    if (!full) {
      var rest = lessons().filter(function (l) { return !doneMap()[l.p] && l.p !== norm(location.href); }), nx = rest[0];
      var st = [snapStep];
      if (nextEl) st.push({ node: nextEl, boo: 'cheer', say: rest.length ? 'Còn ' + rest.length + ' bài nữa thôi!' : 'Báo cho cô biết nào!' });
      else if (nextEl !== null && A && nx) st.push({ t: 'Bài tiếp theo ➜', href: nx.p, c: '#17874f', boo: 'cheer', say: 'Còn ' + rest.length + ' bài nữa thôi!' });
      box.appendChild(guide(st, { boo: 'love', say: 'Đã lưu ảnh rồi. Con giỏi lắm!' }));
      return box;
    }
    var tg = hashtags(), S = snapped ? [] : [snapStep];
    if (tg) S.push({ t: '📋 Copy hashtag', c: '#17977a', boo: 'write', say: 'Copy hashtag nha!', run: function (b, ok) { copy(tg, b); setTimeout(ok, 700); } });
    S.push({ t: '👥 Mở nhóm Facebook', href: GROUP, out: 1, c: '#33479C', boo: 'laptop', say: 'Dán hashtag, thêm ảnh rồi Đăng nhé!' });
    /* đăng nhóm xong, con quay lại trang bài: Boo mời luyện thêm 1 trong 3 phần, kèm nút góp ý nhỏ */
    box.appendChild(guide(S, { boo: 'love', say: 'Con quay lại rồi nè! Muốn học thêm thì chọn nhé!' }, function () {
      box.appendChild(moreBox());
      if (A && !fbSent) { var fb = el('button', { type: 'button', class: 'pka-nx pka-fb2' }, '💬 Bài khó hay bị lỗi? Nhắn cô'); fb.onclick = function () { ensureName(function () { feedbackDialog(true); }); }; box.appendChild(fb); }
    }));
    return box;
  }
  /* xong hết bài: gợi ý luyện thêm (Kids A-Z, đề Cambridge, video mẫu) hoặc bỏ qua */
  function moreBox() {
    var m = el('div', { class: 'pka-more' });
    m.innerHTML = '<div class="pka-s1">Con muốn luyện thêm không?</div><div class="pka-mg">' +
      '<a href="https://www.kidsa-z.com/ng/" target="_blank" rel="noopener">📚<b>Kids A-Z</b><span>Đọc & viết</span></a>' +
      '<a href="' + ROOT + '#cambridge">🏆<b>Đề Cambridge</b><span>Luyện thi</span></a>' +
      '<a class="pka-mv" href="' + ROOT + 'noidung/">🎬<b>Video mẫu</b><span>Shadowing</span></a></div>' +
      '<button type="button" class="pka-skip">Bỏ qua</button>';
    m.querySelector('.pka-skip').onclick = function () { m.remove(); };
    var mm = ((A && A.root) || location.pathname).match(/\/kids\/([a-z-]+)\/day(\d+)/);
    if (mm) (mapP || (mapP = fetch(ROOT + 'noidung/map.json').then(function (r) { return r.json(); }).catch(function () { return {}; }))).then(function (M) {
      var u = (M[mm[1]] || []).filter(function (x) { return +mm[2] >= x.from && +mm[2] <= x.to; })[0];
      if (u) m.querySelector('.pka-mv').href = ROOT + 'noidung/' + mm[1] + '/' + (u.sh ? u.n + '-shadowing/' : u.n + '.html#presentation');
    });
    return m;
  }
  /* ---- sau mỗi lần Submit (trang không dùng màn chúc mừng của sk.js): nhắc chụp màn hình nộp nhóm Children English Club ---- */
  var remT = null;
  var CAM = /\/cambridge\/(starters|movers|flyers|ket|pet)\//, khP = null;
  function phieuKhen(score, total, label, parts) {   /* web Cambridge, bé đã nhập tên: assign/khen.js */
    khP.then(function () {
      PKKhen.hien({ key: location.pathname + location.hash + '|' + label, bk: location.pathname.split('/').filter(Boolean).pop() + location.hash, parts: parts, score: score, total: total, nick: student.nick || student.given || student.name, name: student.given || (student.nick ? student.name : ''), cls: lopBe(),
        bai: [levelOf(), String(label || pageTitle()).slice(0, 70)].filter(function (x, i, a) { return x && !(i === 0 && a[1].indexOf(x) >= 0); }).join(' '), tags: hashtags(), group: GROUP, boo: MASC, logo: BASE + '../superkids/assets/logo.png', chup: chupTrang, luu: luuAnh });
    }).catch(function () {});
  }
  /* 🍓 món ăn cho Boo: assign/mon-boo.js (vao-web.js cũng nạp) */
  var monP = null;
  function monSan() { return monP || (monP = window.PKMon ? Promise.resolve() : new Promise(function (ok, no) { var s = el('script', { src: BASE + 'mon-boo.js?v=15' }); s.onload = ok; s.onerror = no; document.head.appendChild(s); })); }
  /* 🐻 Boo của bé chạy trên trang bài tập (assign/boo-chay.js); trang chủ, Góc tự học, Cambridge thì vao-web.js nạp */
  function booChay() {
    if (window.SK) { if (!isTeacher() && student && (A || hocSinh())) monSan().catch(function () {}); return; }   /* nạp sẵn để lúc bé nộp bài là đọc tên món được ngay */
    if (LP || isTeacher() || window !== window.top || !(A || hocSinh())) return;
    var con = location.pathname.slice(new URL(BASE + '../', location.href).pathname.length); if (/^(index\.html)?$|^(goc-tu-hoc|cambridge)\//.test(con) || /^\/peekaboocambridge\//.test(location.pathname)) return;
    window.PKBAI = 1;
    monSan().then(function () { if (lessonLinks().length) document.head.appendChild(el('script', { src: BASE + 'boo-nha.js?v=2' })); document.head.appendChild(el('script', { src: BASE + 'boo-chay.js?v=13' })); }).catch(function () {});
  }
  /* 🏆 nút Vinh danh ở mép phải các trang worksheets (vinh-danh/buc.js), chỉ khi bé mở từ link cô giao hoặc đã nhập tên học sinh. Trang chủ, Góc tự học nạp thẳng; lesson plan của cô, IELTS tự luyện, bài kiểm tra đầu vào: không có */
  function vinhDanh(nha) {
    if (LP || window !== window.top || isTeacher() || window.PKBuc || document.querySelector('script[src*="buc.js"]') || /\/(placement-test|speaking-test|lam-bai|print-view|gop-y|ielts[a-z0-9-]*)\//.test(location.pathname) && !nha) return;
    var s = document.createElement('script'); s.src = ROOT + 'vinh-danh/buc.js?v=9'; s.setAttribute('data-nut', nha || lessonLinks().length ? '' : 'bai'); document.head.appendChild(s);
  }
  function khenSan() { if (!khP && CAM.test(location.pathname) && !isTeacher()) { khP = new Promise(function (ok, no) { var s = el('script', { src: BASE + 'khen.js?v=5' }); s.onload = ok; s.onerror = no; monSan().then(function () { document.head.appendChild(s); }, no); }); khP.catch(function () {}); } }
  /* bài lesson plan (sk.js): món của Boo nằm một dòng dưới điểm, trong khung khen khi bé nộp bài. Boo không chạy trên trang này để bé tập trung */
  var skThem = 0;   /* gr đã cộng ở lần nộp đầu, hiện chung khi bé sửa xong */
  function monSK(score, total, giua) {
    if (isTeacher() || !student || !(A || hocSinh())) return;
    monSan().then(function () {
      /* mới nộp lần đầu, còn câu sai phải sửa: cộng gr ngay, không đợi sửa xong (bé nghỉ giữa chừng vẫn có gr) */
      if (giua) { var g = PKMon.cong(student.nick || student.given || student.name, [[norm(location.href).replace(/^\/peekabooworksheets\/|\/$/g, ''), score, total]]); skThem += g.them; return; }
      var hop = document.querySelector('.cel .cel-s') || document.querySelector('.cel .cel-t'), M = PKMon, k = norm(location.href).replace(/^\/peekabooworksheets\/|\/$/g, ''), d = M.chon(k, M.diem(score, total)), r = M.cong(student.nick || student.given || student.name, [[k, score, total]]); r.them += skThem; skThem = 0; if (!hop) return;
      var x = el('div', { class: 'cel-mon', style: 'display:flex;align-items:center;justify-content:center;gap:8px;background:#FFF9DE;border-radius:16px;padding:4px 10px;margin:6px auto;width:max-content;max-width:100%;box-sizing:border-box;font:800 19px/1.2 "Baloo 2",Nunito,sans-serif;color:#C2410C' });
      var t = M.dong(r.them, d), m = M.hinh(d), b = M.boo(r.co); m.style.cssText = 'width:38px;height:38px;flex:none'; b.style.cssText = 'width:' + (b.classList.contains('hai') ? 128 : 66) + 'px;height:66px;flex:none';
      x.append(m, t, b); hop.after(x);
      var nh = el('div', { class: 'cel-nhac', style: 'text-align:center;font:700 15px/1.35 Nunito,sans-serif;color:#1F2D6E;margin:0 0 6px' }); nh.textContent = M.nhac(r); x.after(nh);
      if (r.thap) { var tp = el('div', { style: 'text-align:center;font:800 15px/1.35 Nunito,sans-serif;color:#9A3412;margin:0 0 8px' }); tp.textContent = M.vithap(r.thap); x.after(tp); }
      if (r.cao) { var c = el('div', { style: 'font:800 15px/1.35 Nunito,sans-serif;color:#17633F;margin:0 0 4px' }); c.textContent = 'Bài cấp cao hơn: thưởng thêm ' + r.cao + 'gr'; x.after(c); }
      M.roi([d]); setTimeout(function () { if (x.isConnected) M.noi(['mon-' + d]); }, 2200);   /* đợi sk.js khen xong */
    }).catch(function () {});
  }
  /* giáo viên làm bài Movers trở lên: gr cho Boo của cô trong vườn (vuon-boo/), mã bài như phiếu khen của học sinh */
  /* giáo viên (trang Teacher chỉ ghi pk-portal, không có pk-teacher), văn phòng, tài khoản nuôi Boo, hoặc máy đã lưu đăng nhập và không có bé nào: làm bài được gr cho Boo của mình. Không mở thêm quyền xem đáp án */
  function nuoiBoo() { try { return !A && !!(SS.getItem('pk-portal') || SS.getItem('pk-office') || LS.getItem('pk-nuoi') || LS.getItem('pk-giu') && !LS.getItem('pka-hs')); } catch (e) { return false; } }
  function gvVuon(score, total, parts) {
    if (!/\/cambridge\/(movers|flyers|ket|pet|fce)\//.test(location.pathname)) return; var k = location.pathname + location.hash;
    monSan().then(function () { PKMon.vuon.gvLam(parts && parts.length ? parts.map(function (p) { return [p[3] ? k.replace(/\/full\/.*$/, '/p/' + p[3]) : k, p[1], p[2]]; }).concat(/\/full\//.test(k) ? [[k, score, total]] : []) : [[k, score, total]]); }).catch(function () {});
  }
  function remind(score, total, label, parts, stage) {
    if (window.SK) { if (stage === 'final') setTimeout(function () { monSK(score, total); }, 0); else if (stage === 'first' && score < total) monSK(score, total, 1); return; }
    if (isTeacher() || nuoiBoo()) { gvVuon(score, total, parts); return; }
    clearTimeout(remT);
    if (CAM.test(location.pathname) && student && (A || hocSinh())) { remT = setTimeout(function () { phieuKhen(score, total, label, parts); }, 500); return; }
    remT = setTimeout(function () {
      var old = document.querySelector('.pka-rem'); if (old) old.remove();
      var c = el('div', { class: 'pka-rem', role: 'status' });
      c.innerHTML = '<button type="button" class="pka-rx" aria-label="Đóng">×</button><div class="pka-rh"><img src="' + BOO + (score >= total ? '14' : '13') + '.png" alt="Boo"><b>' +
        (score >= total ? 'Excellent! ' : score / total >= .8 ? 'Good job! ' : 'Nice try! ') + '⭐ ' + score + '/' + total + '</b></div>';
      if (student && (A || hocSinh())) monSan().then(function () {   /* bài tập trên web học sinh cũng được một món */
        var M = PKMon, k = location.pathname + location.hash, d = M.chon(k, M.diem(score, total)), r = M.cong(student.nick || student.given || student.name, [[k, score, total]]), x = el('div', { style: 'display:flex;align-items:center;justify-content:center;gap:10px;background:#FFF9DE;border-radius:14px;padding:7px 12px;margin:8px 0;text-align:left;font:700 15px/1.3 Nunito,sans-serif;color:#1F2D6E' });
        var t = M.dong(r.them, d, 18);
        x.appendChild(M.hinh(d)); x.appendChild(t); x.firstChild.style.cssText = 'width:44px;height:44px'; var bo = M.boo(r.co); bo.style.cssText = 'width:' + (bo.classList.contains('hai') ? 156 : 80) + 'px;height:80px;margin:-4px 0'; x.appendChild(bo); c.querySelector('.pka-rh').after(x); var mua = M.mua(r.co); mua.style.cssText = 'margin:14px 0 0'; x.before(mua); if (r.thap) { var tp = el('div', { style: 'text-align:center;font:800 15px/1.35 Nunito,sans-serif;color:#9A3412;margin:0 0 8px' }); tp.textContent = M.vithap(r.thap); x.after(tp); } if (r.cao) { var th = el('div', { style: 'text-align:center;font:800 15px/1.35 Nunito,sans-serif;color:#17633F;margin:0 0 8px' }); th.textContent = 'Bài cấp cao hơn: thưởng thêm ' + r.cao + 'gr'; x.after(th); } var nh = el('div', { style: 'text-align:center;font:700 15px/1.35 Nunito,sans-serif;color:#1F2D6E;margin:0 0 8px' }); nh.textContent = M.nhac(r); x.after(nh); M.roi([d]); M.noi([score >= total ? 'excellent' : score / total >= .8 ? 'good-job' : 'noi/w2', 'mon-' + d]);   /* noi/w2: "Almost! You can do it!" */
      }).catch(function () {});
      c.appendChild(shareBox());
      c.querySelector('.pka-rx').onclick = function () { c.remove(); if (window.PKMon) PKMon.im(); };
      document.body.appendChild(c);
    }, 700);
  }
  /* ---- 📷 chụp cả trang (kết quả + bài làm + giao diện Peekaboo) và lưu ảnh về máy ---- */
  var lastRes = null;
  var libP = null;
  function lib() {
    if (window.modernScreenshot) return Promise.resolve(window.modernScreenshot);
    return libP || (libP = new Promise(function (ok, no) { var sc = el('script', { src: BASE + 'vendor/modern-screenshot.js' }); sc.onload = function () { ok(window.modernScreenshot); }; sc.onerror = function () { libP = null; no(new Error('load')); }; document.head.appendChild(sc); }));
  }
  function slug(t) { return tagWord(t).replace(/ /g, '-').slice(0, 40) || 'BAI'; }
  /* ---- ảnh kết quả gọn cho bài Kids/SuperKids: logo, Day + chủ đề, điểm to, bài làm từng câu ✔/✘, logo chìm ---- */
  /* "ket-c-day1-2" → "KET C · Day 1 – 2" (trang không phải SK) */
  function crumbOf() {
    var seg = (location.pathname.replace(/\/(bai-\d+\/?|index\.html)?$/, '').split('/').filter(Boolean).pop() || '');
    if (A && A.root) seg = String(A.root).replace(/\/+$/, '').split('/').pop() || seg;
    var kd = String(A && A.root || location.pathname).match(/\/kids\/([a-z0-9-]+)\/(day[\d-]+)/); if (kd) seg = kd[1] + '-' + kd[2];   /* kids/movers-b/day13-14 */
    var m = seg.match(/^(.*?)[-_]day[-_]?(\d+)(?:[-_](\d+))?$/i);
    var lv = (m ? m[1] : seg).replace(/[-_]+/g, ' ').toUpperCase();
    return m ? lv + ' · Day ' + m[2] + (m[3] ? ' – ' + m[3] : '') : lv;
  }
  /* chi tiết từng câu: câu có đáp án chữ → danh sách (con chọn gì, đáp án đúng); còn lại → lưới hình / từ */
  function detailHtml(items) {
    var mk = function (x) { return x.ok ? '✔' : '✘'; }, cl = function (x) { return x.ok ? 'y' : 'n'; };
    if (items.some(function (x) { return x.ans || x.pick; })) return '<ol class="pka-gl">' + items.map(function (x, i) {
      return '<li class="' + cl(x) + '"><span>' + (i + 1) + '. ' + (x.img ? '<img src="' + esc(x.img) + '" alt=""> ' : '') + esc(x.text) +
        '<small>' + (x.ok ? 'Con chọn: <u>' + esc(x.pick || x.ans) + '</u>' : 'Con chọn: <s>' + (x.pickImg ? '<img src="' + esc(x.pickImg) + '" alt="">' : esc(x.pick || '…')) + '</s>' + (x.ans ? ' · Đáp án: <u>' + esc(x.ans) + '</u>' : '')) + '</small></span><b>' + mk(x) + '</b></li>';
    }).join('') + '</ol>';
    return '<div class="pka-it" style="grid-template-columns:repeat(' + (items.length > 12 ? 6 : items.length > 6 ? 5 : 4) + ',1fr)">' + items.map(function (x) {
      return '<div class="' + cl(x) + (x.img ? '' : ' tx') + '">' + (x.img ? '<img src="' + esc(x.img) + '" alt="">' : '') + '<span>' + esc(x.text) + '</span>' +
        (!x.ok && x.pickImg ? '<small>Con chọn: <img src="' + esc(x.pickImg) + '" alt=""></small>' : '') + '<em>' + mk(x) + '</em></div>';
    }).join('') + '</div>';
  }
  window.PKA_DETAIL = function (items) { return el('div', { class: 'pka-dt' }, detailHtml(items)); };
  /* trang Day của link giao: điểm từng bài, bài nào chưa làm thì ghi rõ */
  function isHub() { return !!(A && A.list && A.list.length && norm(location.href) === A.root); }
  function hubHtml() {
    var m = doneMap(), all = get(LS, histKey()) || {};
    return '<ol class="pka-gl">' + lessons().map(function (l) {
      var ok = !!m[l.p], h = all[l.p];
      return '<li class="' + (ok ? 'y' : 'n') + '"><span>' + esc(l.n) + (h ? '<small>' + esc(histText(h)) + '</small>' : '') + '</span><b>' + (ok ? '✔ Xong' : 'Chưa xong') + '</b></li>';
    }).join('') + '</ol>';
  }
  /* ---- luyện full đề Cambridge: ảnh là bảng điểm từng Part, từng kĩ năng, cả đề kèm % và góp ý luyện thêm ----
     Mỗi kĩ năng nộp một lần riêng, nên điểm từng kĩ năng được nhớ trên máy theo tên bé để ghép thành cả đề. */
  var fullNow = null, FULL_KEY = 'pka-full';
  function ngayVN(t) { return new Date(t).toLocaleDateString('vi-VN'); }
  function tenBe() { return student ? chuThuong(student.name || student.nick) : ''; }
  function ghiFull(f) {
    fullNow = { f: f, hash: location.hash, at: Date.now() };
    var all = get(LS, FULL_KEY) || {}, k = [tenBe(), f.level, f.id].join('|'), o = all[k] || {};
    o[f.paper] = { at: fullNow.at, diem: f.diem }; delete all[k]; all[k] = o;
    var ks = Object.keys(all); ks.slice(0, Math.max(0, ks.length - 60)).forEach(function (x) { delete all[x]; });
    put(LS, FULL_KEY, all);
  }
  function laFull() { return fullNow && fullNow.hash === location.hash ? fullNow : null; }
  function phanTram(s, t) { return t ? Math.round(s / t * 100) : 0; }
  function mucDiem(p) { return p >= 80 ? 'g' : p >= 50 ? 'v' : 'd'; }
  function tinhFull(F) {
    var f = F.f, be = tenBe(), cu = (get(LS, FULL_KEY) || {})[[be, f.level, f.id].join('|')] || {}, S = 0, T = 0, thieu = [], yeu = [];
    var ps = f.papers.map(function (p) {
      var r = p.code === f.paper ? { at: F.at, diem: f.diem } : cu[p.code], s = 0, t = 0;
      if (r && !be && ngayVN(r.at) !== ngayVN(F.at)) r = null;   /* máy chưa có tên bé: chỉ ghép điểm trong cùng ngày */
      var tay = p.parts.every(function (x) { return x.tay; });
      p.parts.forEach(function (x) { var d = r && r.diem[x.code]; if (!d) return; s += d[0]; t += d[1]; if (d[0] < d[1]) yeu.push({ x: x, p: phanTram(d[0], d[1]), s: d[0], t: d[1] }); });
      S += s; T += t; if (!r && !tay) thieu.push(p.name);
      return { p: p, r: r, s: s, t: t, tay: tay };
    });
    yeu.sort(function (a, b) { return a.p - b.p; });
    return { ps: ps, s: S, t: T, thieu: thieu, yeu: yeu };
  }
  var LOI_TOI_DA = 8;   /* nhiều hơn thì ảnh lại dài như cũ, chữ không đọc được */
  function fullHtml(F, R) {
    var f = F.f, G = f.gopy || {}, so = function (s, t) { return '<b>' + s + '/' + t + '</b><em>' + phanTram(s, t) + '%</em>'; };
    var ten = {}; f.papers.forEach(function (p) { p.parts.forEach(function (x) { ten[x.code] = f.luyen[x.code] ? f.luyen[x.code].ten : p.name + ' ' + x.name; }); });
    var h = '<div class="pka-fk">' + R.ps.map(function (q) {
      var ngay = q.r && ngayVN(q.r.at) !== ngayVN(F.at) ? '<small>làm ngày ' + ngayVN(q.r.at) + '</small>' : '';
      return '<div class="pka-fh"><span>' + esc(q.p.name) + ngay + '</span>' + (q.t ? so(q.s, q.t) : '<i>' + (q.tay ? 'Cô chấm' : 'Chưa làm') + '</i>') + '</div>' +
        (q.r && q.t ? '<div class="pka-fr">' + q.p.parts.map(function (x) {
          var d = q.r.diem[x.code];
          return '<span class="' + (d ? mucDiem(phanTram(d[0], d[1])) : 't') + '">' + esc(x.name) + '<b>' + (d ? d[0] + '/' + d[1] : 'Cô chấm') + '</b></span>';
        }).join('') + '</div>' : '');
    }).join('') + '<div class="pka-fh pka-ftg"><span>' + (R.thieu.length ? 'Tổng phần đã làm' : 'Tổng cả đề') + '</span>' + so(R.s, R.t) + '</div></div>';

    /* điểm tốt: 3 Part cao nhất từ 80%; chưa có thì Part cao nhất từ 50% */
    var tot = []; R.ps.forEach(function (q) { if (q.r) q.p.parts.forEach(function (x) { var d = q.r.diem[x.code]; if (d && G[x.code]) tot.push({ c: x.code, s: d[0], t: d[1], p: phanTram(d[0], d[1]) }); }); });
    tot.sort(function (a, b) { return b.p - a.p; });
    var gioi = tot.filter(function (x) { return x.p >= 80; }).slice(0, 3); if (!gioi.length) gioi = tot.filter(function (x) { return x.p >= 50; }).slice(0, 1);
    h += '<div class="pka-fg y"><h4>Điểm tốt của con</h4>' + (gioi.length ? gioi.map(function (x) { return '<p>✔ ' + esc(G[x.c][0]) + ' <small>(' + esc(ten[x.c]) + ', ' + x.s + '/' + x.t + ')</small></p>'; }).join('') : '<p>✔ Con đã cố gắng làm hết bài. Mình luyện thêm từng Part bên dưới nhé!</p>') + '</div>';

    /* lỗi sai của phần vừa nộp: lấy lần lượt mỗi Part một câu cho tới đủ, để Part nào cũng có mặt */
    var L = f.loi || [], nhom = {}, chon = [], kn = f.papers.filter(function (p) { return p.code === f.paper; })[0].name;
    L.forEach(function (x) { (nhom[x.code] = nhom[x.code] || []).push(x); });
    for (var v = 0; chon.length < Math.min(LOI_TOI_DA, L.length); v++) Object.keys(nhom).forEach(function (c) { if (nhom[c][v] && chon.length < LOI_TOI_DA) chon.push(nhom[c][v]); });
    if (L.length) {
      h += '<div class="pka-fl"><h4>Lỗi sai phần ' + esc(kn) + ' (' + L.length + ' câu)</h4>' + L.filter(function (x) { return chon.indexOf(x) >= 0; }).map(function (x) {
        return '<div><p class="h"><strong>' + esc(x.part) + ' · Câu ' + esc(x.no) + '</strong> ' + esc(x.hoi) + '</p>' +
          '<p class="k"><s>✘ ' + esc(x.lay || 'Bỏ trống') + '</s>' + (x.dung ? ' <u>✔ ' + esc(x.dung) + '</u>' : '') + '</p>' + (x.vi ? '<p class="ly"><b>Vì sao:</b> ' + x.vi + '</p>' : '') + '</div>';   /* x.vi đã lọc, chỉ còn <b> (nhanxet.js) */
      }).join('');
      var con = Object.keys(nhom).map(function (c) { var n = nhom[c].filter(function (x) { return chon.indexOf(x) < 0; }); return n.length ? n[0].part + ' câu ' + n.map(function (x) { return x.no; }).join(', ') : ''; }).filter(Boolean);
      h += (con.length ? '<p class="c">Còn ' + (L.length - chon.length) + ' câu sai nữa, con xem lời giải trên web: ' + esc(con.join(' · ')) + '</p>' : '') + '</div>';
    }

    /* hướng cải thiện: tối đa 3 Part thấp nhất dưới 80%, thêm lỗi lặp lại */
    var can = R.yeu.filter(function (y) { return y.p < 80; }).slice(0, 3); if (!can.length) can = R.yeu.slice(0, 1);
    var dem = function (k) { return L.filter(function (x) { return x.loai === k; }).length; }, lap = [];
    if (dem('trong') > 1) lap.push('Con bỏ trống ' + dem('trong') + ' câu. Câu nào chưa chắc con vẫn nên chọn hoặc đoán, đừng để trống.');
    if (dem('chinhta') > 1) lap.push('Con sai chính tả ' + dem('chinhta') + ' câu. Mỗi ngày chép lại 5 từ đã viết sai.');
    if (dem('s') > 1) lap.push('Con quên hoặc thừa chữ s ' + dem('s') + ' lần. Viết xong nhớ xem lại số ít, số nhiều.');
    h += '<div class="pka-fg"><h4>' + (can.length ? 'Hướng cải thiện' : 'Xuất sắc! Con đúng hết các câu.') + '</h4>' + can.map(function (y) {
      var l = f.luyen[y.x.code], g = G[y.x.code];
      return '<p><b>' + esc(ten[y.x.code]) + ':</b> ' + (g ? esc(g[1]) : '') + (l && l.bai.length ? ' <b class="m">Luyện PRACTICE ' + l.bai.join(', ') + '</b>' : '') + '</p>';
    }).join('') + lap.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') +
      (R.thieu.length ? '<p>Con làm tiếp phần <b>' + esc(R.thieu.join(', ')) + '</b> để có điểm cả đề nhé.</p>' : '') +
      '<div>' + (can.length ? 'Vào web Peekaboo → Cambridge → ' + esc(f.level) + ' → chọn Part' : 'Con thử sức với đề thi thử tiếp theo trên web Cambridge Peekaboo nhé!') + '</div></div>';
    return h;
  }
  function shotCard(pageImg) {
    var C = window.SK || {}, now = new Date();
    var crumb = window.SK ? (C.crumb || []).map(function (c) { return c[0]; }).join(' · ') : crumbOf();
    var topic = '';
    if (A && !isHub()) myList().forEach(function (x) { if (!topic && x.r === A.root) { var hp = (x.t || '').split(' · '); if (hp.length > 1 && !/^day\b/i.test(hp[1].trim())) topic = hp[1]; } });
    var F = pageImg ? null : laFull(), R = F && tinhFull(F), hub = isHub(), sc = R ? R : hub ? { s: lessons().filter(function (l) { return doneMap()[l.p]; }).length, t: lessons().length } : lastRes || { s: 0, t: 0 }, pct = sc.t ? sc.s / sc.t : 1;
    var who = student ? (student.nick || '') + (student.nick && student.name ? ' · ' : '') + (student.given || student.name || '') : '';
    var d = el('div', { class: 'pka-shot' + (pageImg ? ' pka-shotw' : F ? ' pka-full' : '') });
    var items = (window.SKLOG || []).length ? window.SKLOG :
      (C.cards || C.lines || []).map(function (c) { return { img: c.img ? C.img + c.img : '', text: c.word || c.text || (c.words ? c.words.map(function (w) { return w[0]; }).join(' ') : ''), ok: true }; });
    var stars = sc.t ? (pct >= 1 ? '⭐⭐⭐' : pct >= .7 ? '⭐⭐' : pct > 0 ? '⭐' : '') : '';
    d.innerHTML = '<img class="pka-wm" src="' + BASE + '../superkids/assets/logo.png" alt="">' +
      '<div class="pka-sh"><img src="' + BASE + '../superkids/assets/logo.png" alt="Peekaboo"><div class="pka-st2"><small>' + esc(F ? F.f.level + ' · Luyện full đề' : crumb) + '</small><b>' + esc(F ? F.f.title : C.title || pageTitle()) + '</b>' + (topic ? '<i>' + esc(topic) + '</i>' : '') + '</div>' +
      (sc.t ? '<div class="pka-sc"><b>' + sc.s + '/' + sc.t + '</b><span>' + (hub ? 'bài' : R ? phanTram(sc.s, sc.t) + '%' : stars) + '</span></div>' : '') + '</div>' +
      '<div class="pka-who2">' + (who ? '👧 ' + esc(who) : '') + (lopBe() ? ' · ' + esc(lopBe()) : '') + ' · ' + now.toLocaleDateString('vi-VN') + '</div>' +
      (pageImg ? '<img class="pka-pg" src="' + pageImg + '" alt="">' : F ? fullHtml(F, R) : hub ? hubHtml() : detailHtml(items)) +
      '<div class="pka-ft">Peekaboo English Center · Children English Club - Binh Duong</div>';
    return d;
  }
  function snap(btn, ok) {
    /* bài chưa nộp thì chưa có kết quả: không tạo ảnh */
    if (window.SK && !lastRes) {
      var w0 = modal('<div style="text-align:center"><img src="' + BOO + '13.png" alt="Boo" class="pka-boo"><h3 style="text-align:center">Con chưa nộp bài này</h3>' +
        '<p>Con làm xong hết các câu thì mới có kết quả để chụp hình nhé!</p></div><div class="pka-row" style="justify-content:center"><button type="button" class="pka-b pka-x">Làm tiếp</button></div>');
      w0.q('.pka-x').onclick = w0.close;
      return;
    }
    var old = btn.textContent; btn.textContent = '⏳ Đang chụp…'; btn.disabled = true;
    var restore;
    if (window.SK || isHub()) {
      var shot = shotCard(); document.body.appendChild(shot);
      restore = function () { shot.remove(); btn.disabled = false; btn.textContent = old; };
      var imgs = Array.prototype.map.call(shot.querySelectorAll('img'), function (im) { return im.complete ? 0 : new Promise(function (r) { im.onload = im.onerror = r; }); });
      return lib().then(function (ms) { return Promise.all(imgs).then(function () { return ms.domToBlob(shot, { scale: 2, type: 'image/png', backgroundColor: '#ffffff' }); }); }).then(save).catch(function () { restore(); status('⚠️ Chưa chụp được – con chụp màn hình bằng điện thoại nhé'); });
    }
    restore = function () { btn.disabled = false; btn.textContent = old; };
    chupTrang().then(save).catch(function () { restore(); status('⚠️ Chưa chụp được – con chụp màn hình bằng điện thoại nhé'); });
    function save(blob) { restore(); luuAnh(blob, ok); }
  }
  /* luyện full đề: chỉ chụp bảng điểm */
  function chupBang() {
    var shot = shotCard(); document.body.appendChild(shot);
    var ims = Array.prototype.map.call(shot.querySelectorAll('img'), function (im) { return im.complete ? 0 : new Promise(function (r) { im.onload = im.onerror = r; }); });
    return lib().then(function (ms) { return Promise.all(ims).then(function () { return ms.domToBlob(shot, { scale: 2, type: 'image/png', backgroundColor: '#ffffff' }); }); })
      .then(function (b) { shot.remove(); return b; }, function (e) { shot.remove(); throw e; });
  }
  /* chụp phần bài làm trên trang rồi ghép vào khung có logo, điểm, tên bé → Promise(blob) */
  function chupTrang() {
    if (laFull()) return chupBang();
    var pgUrl = '', shot2 = null;
    var don = function () { document.documentElement.classList.remove('pka-snap'); Array.prototype.forEach.call(document.querySelectorAll('.pka-hide'), function (c) { c.classList.remove('pka-hide'); }); if (shot2) shot2.remove(); if (pgUrl) URL.revokeObjectURL(pgUrl); };
    return lib().then(function (ms) {
      document.documentElement.classList.add('pka-snap');
      /* chỉ chụp phần bài làm: bỏ thanh trên, tiêu đề trang, lý thuyết, lời dẫn, nút, điều hướng */
      var tgt = document.querySelector('main.wrap') || document.querySelector('main') || document.body;
      var cards = tgt.querySelectorAll('section.card'), hid = 0;
      Array.prototype.forEach.call(cards, function (c) { if (!c.querySelector('input:not([type=checkbox]),select,textarea,.q,.mi,.opt,.ok,.bad,.right,.wrong,.sel,[data-a],[contenteditable]')) { c.classList.add('pka-hide'); hid++; } });
      if (hid === cards.length) Array.prototype.forEach.call(cards, function (c) { c.classList.remove('pka-hide'); });
      var w, h, scale;
      return new Promise(function (r) { setTimeout(r, 120); }).then(function () {
        w = tgt === document.body ? document.documentElement.scrollWidth : tgt.offsetWidth; h = tgt === document.body ? document.body.scrollHeight : tgt.offsetHeight;
        scale = Math.max(.5, Math.min(2, 1720 / w, Math.sqrt(12e6 / (w * h))));
        return ms.domToBlob(tgt, { scale: scale, width: w, height: h, backgroundColor: '#ffffff', style: { margin: '0' }, type: 'image/png',
          filter: function (n) { return !(n.classList && (n.classList.contains('cel') || n.classList.contains('pka-bg') || n.classList.contains('pka-toast') || n.classList.contains('pka-tbar') || n.classList.contains('pka-gv') || n.classList.contains('pka-bar') || n.classList.contains('pka-rem') || n.classList.contains('kh-p'))); } });
      }).then(function (pb) {
        document.documentElement.classList.remove('pka-snap'); Array.prototype.forEach.call(document.querySelectorAll('.pka-hide'), function (c) { c.classList.remove('pka-hide'); });
        pgUrl = URL.createObjectURL(pb); shot2 = shotCard(pgUrl); document.body.appendChild(shot2);
        var ims = Array.prototype.map.call(shot2.querySelectorAll('img'), function (im) { return im.complete ? 0 : new Promise(function (r) { im.onload = im.onerror = r; }); });
        return Promise.all(ims).then(function () {
          var H = shot2.offsetHeight || 2000;
          return ms.domToBlob(shot2, { scale: Math.max(.6, Math.min(2, Math.sqrt(15e6 / (900 * H)))), type: 'image/png', backgroundColor: '#ffffff' });
        });
      });
    }).then(function (b) { don(); return b; }, function (e) { don(); throw e; });
  }
  function luuAnh(blob, ok) {
    var now = new Date(), name = 'Peekaboo_' + slug(student && student.nick || 'HS') + '_' + slug(laFull() ? fullNow.f.level + ' ' + fullNow.f.title : pageTitle()) + '_' + (now.getMonth() + 1) + ('0' + now.getDate()).slice(-2) + '.png';
    var file = null; try { file = new File([blob], name, { type: 'image/png' }); } catch (e) {}
    var touch = window.matchMedia && matchMedia('(pointer:coarse)').matches;
    if (touch && file && navigator.canShare && navigator.canShare({ files: [file] })) {
      return navigator.share({ files: [file], title: 'Peekaboo – kết quả' }).then(function () { status('Đã lưu ảnh kết quả'); if (ok) ok(); }, function () {});
    }
    var u = URL.createObjectURL(blob), a = el('a', { href: u, download: name }); document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
    status('Đã lưu ảnh ' + name);
    if (ok) ok();
  }
  window.PKA_SHARE = function (nextEl) { return A && nextEl !== undefined ? shareBox(false, nextEl) : shareBox(); };
  var BOO = BASE + '../superkids/assets/mascot/e';
  function doneDialog(btn) {
    var m = doneMap(), L = lessons(), done = L.filter(function (l) { return m[l.p]; }), left = L.filter(function (l) { return !m[l.p]; });
    var sendAll = function (label) {
      Object.keys(sentState).forEach(function (k) { send(sentState[k], true); });
      send({ id: newId(), label: label, first: '', latest: '', total: '' }, true);
      status('✓ Đã gửi cho cô lúc ' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }));
    };
    var head = function (img, title) { return '<div style="text-align:center"><img src="' + BOO + img + '.png" alt="Boo" class="pka-boo"><h3 style="text-align:center">' + title + '</h3>'; };
    if (!left.length) {
      sendAll('Đã làm xong ' + (L.length > 1 ? 'cả ' + L.length + ' bài' : 'bài'));
      btn.textContent = '✓ Đã báo cô';
      var w = modal('<div style="text-align:center"><h3 style="text-align:center">Hôm nay Boo thấy con làm tốt lắm nhé!</h3>' + '</div>' +
        '<div class="pka-row" style="justify-content:center"><button type="button" class="pka-b g pka-x">Đóng</button></div>');
      w.box.insertBefore(shareBox(true), w.q('.pka-row'));
      w.q('.pka-x').onclick = w.close;
      return;
    }
    var d = modal(head('13', done.length ? 'Con hoàn thành ' + done.length + ' bài rồi, còn ' + left.length + ' bài nữa thôi.' : 'Con chưa hoàn thành bài nào, còn ' + left.length + ' bài nữa nhé.') +
      '<p>Con muốn làm tiếp nữa không hay để hôm sau?</p></div>' +
      '<div class="pka-row" style="justify-content:center"><button type="button" class="pka-b pka-go">Làm tiếp</button><button type="button" class="pka-b g pka-later">Để hôm sau</button></div>');
    d.q('.pka-go').onclick = function () {
      d.close(); var nx = left[0];
      if (nx.p !== norm(location.href)) location.href = nx.p; else window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    d.q('.pka-later').onclick = function () {
      d.close();
      sendAll('Đã làm ' + done.length + '/' + L.length + ' bài, hẹn làm tiếp hôm sau');
      btn.textContent = '✓ Đã báo cô';
      var w = modal(head('07', 'Vậy Peekaboo sẽ gửi ' + done.length + ' bài cho giáo viên trước nhé, con nhớ quay lại hoàn thành sớm nha.') + '<p>Còn lại: ' + left.map(function (l) { return esc(l.n); }).join(', ') + '</p></div>' +
        '<div class="pka-row" style="justify-content:center"><button type="button" class="pka-b pka-x">Dạ, con nhớ rồi!</button></div>');
      w.box.insertBefore(shareBox(false, null), w.q('.pka-row'));
      w.q('.pka-x').onclick = w.close;
    };
  }
  var stEl = null;
  var toastEl = null, toastT;
  function status(t) {
    if (!stEl) stEl = document.querySelector('.pka-st'); if (stEl) stEl.textContent = t;
    if (!toastEl) { toastEl = el('div', { class: 'pka-toast', role: 'status' }); document.body.appendChild(toastEl); }
    toastEl.textContent = t; toastEl.style.opacity = '1'; clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.style.opacity = '0'; }, 3500);
  }

  /* Danh sách lớp (DS HS, lớp đang học): con bấm tên của mình 1 lần là xong; không thấy tên thì nhập tay */
  var rosterP = null;
  function roster() {
    if (!A || !A.c) return Promise.resolve([]);
    return rosterP || (rosterP = fetch(A.u + '?roster=' + encodeURIComponent(A.c)).then(function (r) { return r.json(); })
      .then(function (j) { return j && j.students || []; }).catch(function () { rosterP = null; return []; }));
  }
  /* mỗi lần mở link giao bài (mỗi tab) con xác nhận tên 1 lần; sang bài khác trong cùng link không hỏi lại */
  function okKey() { return A.root + '|' + (A.c || ''); }
  function nameOk() { return !!(student && student.name) && get(SS, 'pka-okname') === okKey(); }
  function setStudent(s) { student = s; put(LS, 'pka-student', s); if (A) { put(SS, 'pka-okname', okKey()); ghiChu(); dongBo(A.c); } }
  /* bảng tên hiện ngay (khóa trang), danh sách lớp tải xong thì điền vào; quá 6 giây hoặc lớp không có danh sách → nhập tay */
  function askName(after) {
    var m = modal('<img class="pka-hi" src="' + MASC + 'cheer.png" alt=""><h3 class="pka-hit">Con là bạn nào nè? 👋</h3><div class="pka-names"></div><p class="pka-his pka-wait">Đang tìm tên các bạn trong lớp…</p>' +
      '<div class="pka-row"><button type="button" class="pka-b g pka-man">Không thấy tên? ✏️</button></div>');
    m.bg.dataset.lock = '1';
    var box = m.q('.pka-names'), closed = false, last = student && student.name ? student : null;
    var finish = function () { closed = true; m.close(); };
    var manual = function () { finish(); askNameManual(after); };
    var add = function (name, nick, sub, pick) {
      var b = el('button', { type: 'button', class: 'pka-nm' + (sub ? ' pka-last' : '') });
      b.innerHTML = '<b></b><small></small>'; b.querySelector('b').textContent = nick || name;
      b.querySelector('small').textContent = [nick && nick !== name ? name : '', sub].filter(Boolean).join(' · ');
      b.onclick = function () { setStudent(pick); finish(); after && after(); };
      box.appendChild(b);
    };
    if (last) add(last.name, last.nick, 'Lần trước', last);   /* tên đã lưu trên máy: bấm 1 lần là vào bài */
    m.q('.pka-man').onclick = manual;
    Promise.race([roster(), new Promise(function (ok) { setTimeout(function () { ok([]); }, 6000); })]).then(function (list) {
      if (closed) return;
      if (A && A.w) list = A.w.map(function (n) { return { n: n, k: '' }; }).concat(list);   /* tên cô tự nhập khi giao bài */
      if (!list.length && !last) return manual();
      m.q('.pka-wait').remove();
      list.forEach(function (x) {
        var nick = x.k || (A && A.w && A.w.indexOf(x.n) >= 0 ? '' : x.n);
        if (last && last.name === x.n && (last.nick || '') === nick) return;
        add(x.n, x.k, '', { name: x.n, nick: nick, given: x.n, picked: 1 });
      });
    });
  }
  function askNameManual(after) {
    var m = modal('<img class="pka-hi" src="' + MASC + 'cheer.png" alt=""><h3 class="pka-hit">Con tên gì nè? 👋</h3>' +
      '<input id="pka-n" autocomplete="name" placeholder="Họ và tên">' +
      '<input id="pka-k" placeholder="Nickname">' +
      '<div class="pka-err"></div><div class="pka-row" style="justify-content:center"><button type="button" class="pka-b pka-ok">Bắt đầu thôi ▶</button></div>');
    m.bg.dataset.lock = '1';
    var n = m.q('#pka-n'), k = m.q('#pka-k');
    if (student) { n.value = student.name; k.value = student.nick; }
    setTimeout(function () { n.focus(); }, 50);
    var go = function () {
      var nv = n.value.replace(/\s+/g, ' ').trim(), kv = k.value.replace(/\s+/g, ' ').trim();
      if (nv.length < 2) { m.q('.pka-err').textContent = 'Em nhập họ và tên nhé!'; n.focus(); return; }
      if (!kv) { m.q('.pka-err').textContent = 'Em nhập nickname nhé!'; k.focus(); return; }
      setStudent({ name: nv.slice(0, 60), nick: kv.slice(0, 30) });
      m.close(); after && after();
    };
    m.q('.pka-ok').onclick = go;
    k.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    n.addEventListener('keydown', function (e) { if (e.key === 'Enter') k.focus(); });
  }
  var fbSent = false;
  function feedbackDialog(afterDone) {
    var RATES = ['😍 Rất thích', '🙂 Dễ hiểu', '😐 Bình thường', '😣 Hơi khó', '😵 Khó quá'];
    var m = modal('<h3>💬 Góp ý bài</h3><p><small>' + (afterDone ? 'Giỏi lắm! ' : '') + 'Em có thể góp ý cho cô về bài này. Không bắt buộc, em bỏ qua cũng được nhé.</small></p>' +
      '<label>Em thấy bài này thế nào?</label><div class="pka-row pka-rates" style="margin-top:4px"></div>' +
      '<label for="pka-fbt">Góp ý của em</label><textarea id="pka-fbt" rows="4" maxlength="1000" placeholder="Con có đóng góp về kết quả bài tập hoặc giao diện thì ghi vào đây nhé" style="width:100%;font:inherit;padding:10px 12px;border:2px solid #cfe9e0;border-radius:12px;outline:none;resize:vertical"></textarea>' +
      '<div class="pka-err"></div><div class="pka-row"><button type="button" class="pka-b pka-send">📨 Gửi góp ý</button><button type="button" class="pka-b g pka-skip">Bỏ qua</button></div>');
    var rate = '', box = m.q('.pka-rates');
    RATES.forEach(function (r) {
      var b = el('button', { type: 'button', class: 'pka-b g', 'aria-pressed': 'false' }); b.textContent = r;
      b.onclick = function () { rate = r; box.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); x.style.background = x === b ? '#ffe08a' : ''; }); };
      box.appendChild(b);
    });
    m.q('.pka-skip').onclick = m.close;
    m.q('.pka-send').onclick = function () {
      var t = m.q('#pka-fbt').value.trim();
      if (!rate && !t) { m.q('.pka-err').textContent = 'Em chọn một ô hoặc viết vài chữ nhé (hoặc bấm Bỏ qua).'; return; }
      var row = { type: 'feedback', name: student.name, nick: student.nick, cls: A.c || '', gv: A.g || '', task: A.t || pageTitle(), level: levelOf(), ppart: partOf(''), rating: rate, text: t.slice(0, 1000), url: cleanUrl(), id: newId() };
      var q = get(LS, 'pka-q') || []; q.push({ u: A.u, row: row }); put(LS, 'pka-q', q.slice(-50)); flush();
      fbSent = true; m.close(); status('💌 Cảm ơn em đã góp ý!');
    };
  }
  function ensureName(after) { if (student && student.name) after(); else askName(after); }

  var seq = 0;
  function newId() { return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8) + '-' + (seq++); }

  /* ô viết bài: nút "Gửi bài cho giáo viên" và bài đã chữa (viet.js) */
  function viet() {
    window.PKA = { A: A, ep: A.u, ten: function (f) { ensureName(function () { f(student); }); }, bai: function () { return A.t || pageTitle(); }, url: cleanUrl,
      xong: function () { markDone(); send({ id: newId(), label: 'Đã gửi bài viết', first: '', latest: '', total: '' }, true); document.dispatchEvent(new CustomEvent('pk:xong')); } };
    var s = document.createElement('script'); s.src = BASE + 'viet.js?v=4'; document.head.appendChild(s);
  }

  /* queue so nothing is lost when the network blips */
  function send(st, now) {
    var h = hocSinh(), G = A || h && { c: h.cls, u: endpoint() }, who = A ? student : h;
    if (!G || !who || !G.u) return;
    var row = { id: st.id, name: who.name, nick: who.nick || '', cls: G.c || '', gv: G.g || '', task: G.t || pageTitle(), part: st.label,
      first: st.first, latest: st.latest, total: st.total, url: cleanUrl(), tg: st.tg, lan: st.lan && st.lan.join(','), ct: st.ct,
      level: st.level || (st.level = levelOf()), ppart: st.ppart != null ? st.ppart : (st.ppart = partOf(st.label)) };
    var q = get(LS, 'pka-q') || [];
    q = q.filter(function (r) { return r.row.id !== row.id; });
    q.push({ u: G.u, row: row });
    put(LS, 'pka-q', q.slice(-50));
    clearTimeout(st.t);
    st.t = setTimeout(flush, now ? 0 : 1200);
  }
  /* Level (Starters … IELTS) from the page address, Part ("Reading Part 3") from the exercise */
  var LEVELS = [['starters', 'Starters'], ['movers', 'Movers'], ['flyers', 'Flyers'], ['ket', 'KET'], ['pet', 'PET'], ['fce', 'FCE'], ['cae', 'CAE'], ['pte', 'PTE'], ['ielts', 'IELTS']];
  function levelOf() {
    var p = location.pathname.toLowerCase(), t = (document.title + ' ' + pageTitle()).toLowerCase();
    for (var i = 0; i < LEVELS.length; i++) if (new RegExp('(^|[/_-])' + LEVELS[i][0] + '([/_-]|$)').test(p)) return LEVELS[i][1];
    for (i = 0; i < LEVELS.length; i++) if (new RegExp('\\b' + LEVELS[i][0] + '\\b').test(t)) return LEVELS[i][1];
    return '';
  }
  var PAPER = { l: 'Listening', r: 'Reading', w: 'Writing', s: 'Speaking', rw: 'Reading & Writing' };
  function partOf(label) {
    var hs = []; document.querySelectorAll('h1,h2').forEach(function (h, i) { if (i < 6) hs.push(h.textContent); });
    var texts = [label, decodeURIComponent(location.hash), document.title].concat(hs);
    var rx = /(listening|reading\s*(?:&|and)\s*writing|reading|writing|speaking|r\s*&\s*w)?[^a-z0-9]{0,4}part\s*(\d+)/i;
    for (var i = 0; i < texts.length; i++) {
      var m = rx.exec(texts[i] || '');
      if (m) {
        var paper = m[1] ? m[1].replace(/\s+/g, ' ').replace(/^r\s*&\s*w$/i, 'Reading & Writing').replace(/\band\b/i, '&') : '';
        if (!paper) { var near = /(listening|reading|writing|speaking)/i.exec(texts[i]); if (near) paper = near[1]; }
        paper = paper ? paper.charAt(0).toUpperCase() + paper.slice(1).toLowerCase().replace('& writing', '& Writing') : '';
        return (paper ? paper + ' ' : '') + 'Part ' + m[2];
      }
    }
    var c = /\/p\/(rw|l|r|w|s)(\d+)/i.exec(location.hash); if (c) return PAPER[c[1].toLowerCase()] + ' Part ' + c[2];
    var d = /d[aạ]ng\s*(\d+)/i.exec(texts.join(' ')); if (d) return 'Dạng ' + d[1];
    return '';
  }
  function cleanUrl() { try { var u = new URL(location.href); u.searchParams.delete('giao'); u.searchParams.delete('b'); u.searchParams.delete('bu'); return u.toString(); } catch (e) { return location.href; } }
  /* chỉ bỏ khỏi hàng chờ khi máy chủ trả lời đã nhận. Máy chủ bận hoặc mất mạng: bài xuống cuối hàng, tự gửi lại, lần sau chờ lâu hơn lần trước. Gửi trùng không sao: máy chủ nhận theo mã lượt làm */
  var flushing = false, hong = 0;
  function flush() {
    if (flushing) return; var q = get(LS, 'pka-q') || []; if (!q.length) return;
    flushing = true;
    var item = q[0];
    var bo = function (r) { return !(r.row.id === item.row.id && JSON.stringify(r.row) === JSON.stringify(item.row)); };
    fetch(item.u, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(item.row), keepalive: true })
      .then(function (r) { return r.json(); }).then(function () {
        var q2 = (get(LS, 'pka-q') || []).filter(bo);
        put(LS, 'pka-q', q2); flushing = false; hong = 0;
        if (A && item.row.type !== 'feedback') status('✓ Đã gửi cho cô: ' + (item.row.latest !== '' ? item.row.latest + '/' + item.row.total : 'em đã làm xong'));
        if (q2.length) flush();
      }).catch(function () {
        var q3 = get(LS, 'pka-q') || [], cu = q3.filter(function (r) { return !bo(r); }); if (cu.length) put(LS, 'pka-q', q3.filter(bo).concat(cu));
        flushing = false; status('⚠️ Chưa gửi được – máy sẽ tự gửi lại'); setTimeout(flush, Math.min(++hong, 6) * 10000 + Math.random() * 8000);
      });
  }
  window.addEventListener('online', flush);

  function labelFor(d) {
    if (d.label) return String(d.label).slice(0, 180);
    var n = d.el, best = '';
    for (var i = 0; n && n !== document.body && i < 12; i++, n = n.parentElement) {
      var hd = n.querySelector && n.querySelector('h2,h3,.title,legend');
      if (hd && hd.textContent.trim()) { best = hd.textContent.trim(); break; }
    }
    var route = location.hash && location.hash.length > 2 ? decodeURIComponent(location.hash.slice(1)) : '';
    var l = (best || pageTitle());
    if (route && l.indexOf(route) < 0 && !best) l += ' · ' + route;
    return l.replace(/\s+/g, ' ').slice(0, 180);
  }

  /* ---- lịch sử các lần làm của bài (trang 1 bài SK): Lần 1, Sửa 1, Sửa 2… lưu trên máy ---- */
  var histPushed = false;
  function histKey() { return 'pka-hist:' + (A ? A.root + '|' + (A.c || '') : 'free'); }
  function histGet() { var all = get(LS, histKey()) || {}; return all[norm(location.href)] || null; }
  function histRecord(stage, score, total) {
    if (!window.SK) return null;
    var all = get(LS, histKey()) || {}, here = norm(location.href), h = all[here];
    if (!h || h.t !== total) h = { id: newId(), t: total, tries: [] };
    if (stage === 'final' && histPushed) { /* lượt này đã ghi (Lần 1 / sửa) */ }
    else { h.tries.push(score); histPushed = true; if (h.tries.length > 12) h.tries = [h.tries[0]].concat(h.tries.slice(-11)); }
    h.at = Date.now(); all[here] = h;
    var ks = Object.keys(all); if (ks.length > 150) { ks.sort(function (a, b) { return (all[a].at || 0) - (all[b].at || 0); }); delete all[ks[0]]; }
    put(LS, histKey(), all); return h;
  }
  function histText(h) {
    h = h || histGet(); if (!h || !h.tries.length) return '';
    return h.tries.map(function (v, i) { return (i ? 'Sửa ' + i : 'Lần 1') + ': ' + v + '/' + h.t; }).join(' → ');
  }
  window.PKA_HIST = function () { return histText(); };
  /* mốc bắt đầu làm: lúc mở bài, hoặc lúc nộp bài trước đó. Gửi kèm số giây của lần làm đầu và kết quả từng lần cho cách tính vinh danh (assign/apps-script.gs: bucNgo_) */
  var mocLam = Date.now(); window.addEventListener('hashchange', function () { mocLam = Date.now(); });
  /* cả trang đã làm xong chưa. Bài SK và Thi thử: xong khi có điểm cuối. Trang nhiều phần (mỗi phần một thanh .sbar): xong khi phần nào cũng đã nộp ít nhất một lần, nhớ trên máy để bé làm hai buổi vẫn tính */
  function xongTrang(stage, elKey, fromDom) {
    if (stage === 'final' || stage === 'exam') return true; if (window.SK) return false;
    var B = document.querySelectorAll('.sbar'), i = -1; if (fromDom || !elKey || B.length < 2) return true;
    Array.prototype.forEach.call(B, function (b, j) { for (var n = b; n; n = n.parentElement) if (n.__pkaKey === elKey) { i = j; break; } }); if (i < 0) return false;
    var all = get(LS, 'pka-phan') || {}, k = norm(location.href), m = all[k] || {}; m[i] = Date.now(); delete all[k]; all[k] = m; Object.keys(all).slice(0, -60).forEach(function (x) { delete all[x]; }); put(LS, 'pka-phan', all);
    return Object.keys(m).length >= B.length;
  }
  /* trang chỉ để xem (thẻ từ, bài mẫu, phiếu in): không có gì để nộp, nên mở xem 15 giây là xong. Ghi pka-ko để assign/qua.js không chờ điểm của trang này */
  function trangXem() {
    if (!A || window.SK || hubMode() || EXAM_HUB.test(location.pathname)) return; var t = 0, k = norm(location.href);
    var h = setInterval(function () {
      if (document.hidden) return; if (lastRes || document.querySelector('.sbar,.vt,textarea') || [].some.call(document.querySelectorAll('button'), function (b) { return /nộp|gửi bài|check|kiểm tra|chấm|submit/i.test(b.textContent); })) return clearInterval(h);
      if (++t < 15) return; clearInterval(h); var m = get(LS, 'pka-ko') || {}; m[k] = 1; put(LS, 'pka-ko', m); markDone();
    }, 1000);
  }
  function report(label, stage, score, total, fromDom, elKey, parts, ct) {
    score = +score; total = +total;
    if (!(total > 0) || !(score >= 0) || score > total) return;
    lastRes = { s: score, t: total };
    var h = histRecord(stage, score, total);
    remind(score, total, label, parts, stage);
    if (!A && !hocSinh()) return;
    var key = elKey || (label + '|' + total), st = sentState[key];
    if (!fromDom && st && (stage === 'first' || stage === 'exam') && st.firstDone) st = null; // started again → new attempt
    if (!st) { st = sentState[key] = { id: newId(), label: label, first: '', latest: '', total: total }; }
    if (stage === 'first' || stage === 'exam') {
      if (fromDom && st.first !== '') { if (stage === 'exam') st.latest = score; }
      else { st.first = score; st.latest = score; st.firstDone = true; }
    } else {
      if (st.first === '') st.first = score;
      st.latest = score; st.firstDone = true;
    }
    if (stage !== 'final' && !(fromDom && st.lan && st.lan[st.lan.length - 1] === score)) st.lan = (st.lan || []).concat(score).slice(0, 30);
    if (!st.lan) st.lan = [score]; if (st.tg == null) st.tg = Math.round((Date.now() - mocLam) / 1000); if (stage !== 'final') mocLam = Date.now();
    if (h) { if (h.tg == null) { h.tg = h.tries.length > 1 ? 86400 : st.tg; var all = get(LS, histKey()) || {}; all[norm(location.href)] = h; put(LS, histKey(), all); } st.tg = h.tg; st.lan = h.tries.slice(); }
    if (h) { st.id = h.id; st.first = h.tries[0]; st.latest = score; st.label = label + ' · ' + histText(h); }
    if (ct) put(LS, 'pk-loi-moi', Date.now());
    if (ct || stage !== 'final') st.ct = ct || '';   /* từng câu bé trả lời, để cô xem lại (assign/bai-lam.js, office/be.js) */
    var du = xongTrang(stage, elKey, fromDom); if (du) markDone();
    if (A) ensureName(function () { send(st); }); else send(st);
    if (du) { put(LS, 'pk-noi-cho', Date.now()); if (stage !== 'first' || score === total) document.dispatchEvent(new CustomEvent('pk:xong')); }   /* assign/boo-noi.js đố 3 câu, assign/qua.js xem có lượt mở quà */
  }

  document.addEventListener('pk:score', function (e) {
    var d = e.detail || {}; explicit = true;
    if (d.full) ghiFull(d.full);
    var k = null;
    if (d.el) { if (!d.el.__pkaKey) d.el.__pkaKey = 'el' + (seq++); k = d.el.__pkaKey; }
    report(labelFor(d), d.stage || 'first', d.score, d.total, false, k, d.parts, window.PKBaiLam && !isTeacher() ? PKBaiLam(d.el, +d.total, d.ct, d.items) : '');
  });

  /* ---- read scores from pages with their own scripts ---- */
  var RX_LAN = /l[aầ]n\s*(\d)\s*(?:[:·\-–]|\s)[^\d\/\n]{0,40}?(\d{1,3})\s*\/\s*(\d{1,3})(?!\d)/gi;
  var RX_KQ = /(k[eế]t qu[aả]|đi[eể]m cu[oố]i|final review|sau khi l[aà]m l[aạ]i|sau retry)[^\d\/\n]{0,40}?(\d{1,3})\s*\/\s*(\d{1,3})(?!\d)/gi;
  var armed = false, pend = [], tmr;
  function scan() {
    tmr = null; if (explicit) { pend = []; return; }
    var texts = pend; pend = [];
    var label = pageTitle();
    texts.forEach(function (t) {
      var m; RX_LAN.lastIndex = 0; RX_KQ.lastIndex = 0;
      while ((m = RX_LAN.exec(t))) report(label, m[1] === '1' ? 'first' : 'retry', m[2], m[3], true);
      while ((m = RX_KQ.exec(t))) report(label, 'final', m[2], m[3], true);
    });
  }
  function watch() {
    new MutationObserver(function (ms) {
      if (!armed || explicit) return;
      ms.forEach(function (mu) {
        var n = mu.type === 'characterData' ? mu.target.parentElement : mu.target;
        if (!n || !n.closest || n.closest('.pka-bar,.pka-bg,.pk-lk')) return;
        var t = (n.innerText || n.textContent || '');
        if (t.length < 1500 && /\d\s*\/\s*\d/.test(t)) pend.push(t);
      });
      if (pend.length && !tmr) tmr = setTimeout(scan, 250);
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
    var arm = function () { armed = true; };
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, arm, { capture: true, passive: true }); });
  }

  /* =================== TEACHER: 📤 Giao bài =================== */
  /* Only one lesson or one test can be assigned, never a hub page that lists many. */
  var EXAM_HUB = /\/cambridge\/(starters|movers|flyers|ket|pet)\/(index\.html)?$/;
  function assignable() {
    var path = location.pathname;
    if (EXAM_HUB.test(path)) return /^#\/?t\/[^\/]+/.test(location.hash);
    if (document.querySelector('.tp-os')) return false;   /* trang ô số của một topic: chỉ giao từng số */
    var dir = path.replace(/[^\/]*$/, ''), kids = {};
    Array.prototype.forEach.call(document.querySelectorAll('a[href]'), function (a) {
      try {
        var u = new URL(a.getAttribute('href'), location.href);
        if (u.origin !== location.origin) return;
        var q = u.pathname.replace(/index\.html$/, '');
        if (q.indexOf(dir) === 0 && q.length > dir.length) kids[q] = 1;
      } catch (e) {}
    });
    return Object.keys(kids).length < 2;
  }
  /* Trang Day (vd kids/…/day1-2/) có nhiều thẻ bài (a.ls): Giao bài tạo cả danh sách link, mỗi bài 1 link. */
  function lessonLinks() {
    var as = document.querySelectorAll('a.ls[href]');
    // trang Day kiểu KET/PET/GRF: link thường tới bai-N/
    if (!as.length) as = Array.prototype.filter.call(document.querySelectorAll('a[href]'), function (a) { return /^(\.\/)?bai-\d+\/?(index\.html)?$/.test(a.getAttribute('href')); })
      .filter(function (a, i, arr) { return arr.findIndex(function (x) { return x.getAttribute('href') === a.getAttribute('href'); }) === i; });
    return Array.prototype.map.call(as, function (a) {
      if (!a.classList.contains('ls')) { var tx = ''; Array.prototype.forEach.call(a.childNodes, function (n) { if (n.nodeType === 3) tx += n.textContent; }); return { url: new URL(a.getAttribute('href'), location.href).toString(), label: (tx.trim() || a.textContent.trim()).slice(0, 80) }; }
      var b = a.querySelector('b'), sp = a.querySelectorAll('span:not(.pk-sc)'), name = sp.length ? sp[sp.length - 1].textContent.trim() : '';
      return { url: new URL(a.getAttribute('href'), location.href).toString(), label: ((b ? b.textContent.trim() : a.textContent.trim()) + (name ? ' – ' + name : '')) };
    });
  }
  function hubMode() { return !EXAM_HUB.test(location.pathname) && lessonLinks().length >= 2; }
  function hubTitle() {
    /* "DAY 13-14: Review-Unit 9-12" (bỏ tên cấp độ ở cuối) */
    return pageTitle().replace(/\s*[–-]\s*/g, '-').replace(/^day\s*/i, 'DAY ').replace(/\s*·\s*/, ': ').split(/\s*·\s*/)[0];
  }
  function endpoint() { return OK_URL.test(DEFAULT_ENDPOINT) ? DEFAULT_ENDPOINT : ''; }
  /* Giáo viên + lớp (kèm lịch học) đọc từ file LỊCH DẠY qua Apps Script (?list=1); lỗi thì vẫn chọn GV và gõ lớp. */
  var classCache = null;
  function loadClasses(u) {
    if (classCache) return Promise.resolve(classCache);
    return fetch(u + (u.indexOf('?') < 0 ? '?' : '&') + 'list=1').then(function (r) { return r.json(); })
      .then(function (j) { if (!j || !j.classes) throw new Error('no list'); classCache = j; return j; });
  }
  function dayOfPage() { var m = location.pathname.match(/day[-_]?(\d+)/i) || pageTitle().match(/\bday\s*(\d+)/i); return m ? +m[1] : 0; }
  function opts(list, cur) { return list.map(function (o) { var v = typeof o === 'string' ? o : o[0], t = typeof o === 'string' ? o : o[1]; return '<option value="' + esc(v) + '"' + (v === cur ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join(''); }
  function coTeach(ok, loi) {
    if (window.PKTeach) return ok();
    var sc = document.createElement('script'); sc.src = BASE + 'teach.js?v=32'; sc.onload = ok; if (loi) sc.onerror = loi; document.head.appendChild(sc);
  }
  function teacherDialog() {
    var cls = LS.getItem('pka-class') || '', gv = LS.getItem('pka-gvname') || '';
    var m = modal('<h3>📤 Giao bài cho học sinh</h3>' +
      '<label for="pka-g">Giáo viên</label><select id="pka-g"><option value="">– Chọn giáo viên –</option>' + opts(TEACHERS, gv) + '</select>' +
      '<label for="pka-c">Lớp</label><select id="pka-c"><option value="">Đang tải danh sách lớp…</option></select>' +
      '<input id="pka-c2" placeholder="Gõ tên lớp, VD: Flyers C2 · T3 – T5" style="display:none">' +
      '<label for="pka-t">Tên bài giao</label><input id="pka-t" value="' + esc(hubMode() ? hubTitle() : pageTitle()) + '">' +
      (hubMode() ? '<p style="margin:6px 0 0;font-size:14px;color:#7a5a72">Tạo link cho cả ' + lessonLinks().length + ' bài của Day này.</p>' : '') +
      '<div class="pka-nho" aria-live="polite"></div><div class="pka-row"><button type="button" class="pka-b pka-mk">🔗 Tạo link giao bài</button>' +
      '<button type="button" class="pka-b g pka-x">Đóng</button></div>' +
      '<div class="pka-err"></div><div class="pka-out"></div>');
    var hien = function (u, t, c, o) { if (!PKTeach.ghi) return; var b = el('p', { role: 'status', style: 'margin:8px 0 0;font-weight:800;color:#17633F' }); o.appendChild(b); PKTeach.ghi({ lop: c, u: u, t: t }).then(function (x) { b.textContent = x; }); };   /* bài tự hiện trên trang của bé */
    var selG = m.q('#pka-g'), selC = m.q('#pka-c'), txtC = m.q('#pka-c2'), list = null;
    var fill = function () {
      if (!list) return;
      var mine = list.classes.filter(function (c) { return !selG.value || c.gv === selG.value; });
      selC.innerHTML = '<option value="">– Chọn lớp –</option>' + opts(mine.map(function (c) {
        var v = c.lop + (c.days ? ' · ' + c.days : ''); return [v, v + (c.buoi ? ' (đã học ' + c.buoi + ' buổi)' : '')];
      }), cls) + '<option value="*">Lớp khác (gõ tên)…</option>';
    };
    /* 💡 nhắc lớp / bé nào đã làm bài này (assign/teach.js); không tải được thì vẫn tạo link bình thường */
    var nhac = function () {
      if (!isOffice() || !(hubMode() || assignable())) return;
      var o = m.q('.pka-nho'), lop = selC.value && selC.value !== '*' ? selC.value.split(' · ')[0] : '', u = hubMode() ? location.origin + location.pathname : cleanUrl(), ve = function () { if (m.bg.isConnected) PKTeach.nhac(o, lop ? { lop: lop, bai: [{ t: '', u: u }], xem: [u] } : null); };
      if (window.PKTeach) return ve(); if (lop) coTeach(nhac);
    };
    /* mẫu tin nhắn giao bài (PKTeach.tin) và tên Day, tên bài giống Office (office/days.json); không tải được thì lấy từ trang */
    var ngay = null, ngayP = hubMode() ? fetch(BASE + '../office/days.json').then(function (r) { return r.json(); }).then(function (D) {
      var o = location.pathname.replace(/index\.html$/, '');
      for (var k in D) D[k].forEach(function (x) { if (o === new URL(BASE + '../' + (x.p || 'kids/' + k + '/day' + x.d + '/'), location.href).pathname) ngay = x; });
    }).catch(function () {}) : null;
    if (ngayP) coTeach(function () {});
    selG.onchange = function () { fill(); nhac(); };
    selC.onchange = function () { txtC.style.display = selC.value === '*' ? '' : 'none'; if (selC.value === '*') txtC.focus(); nhac(); };
    loadClasses(endpoint()).then(function (j) { list = j; fill(); nhac(); }).catch(function () {
      selC.style.display = 'none'; txtC.style.display = ''; txtC.value = cls;
    });
    m.q('.pka-x').onclick = m.close;
    m.q('.pka-mk').onclick = function () {
      var u = endpoint(), err = m.q('.pka-err');
      var hub = hubMode();
      if (!hub && !assignable()) { err.textContent = 'Cô mở đúng bài hoặc đề cần giao rồi tạo link nhé (không giao cả trang danh sách).'; return; }
      if (!u) { err.textContent = 'Chưa kết nối được nơi nhận kết quả. Cô báo quản trị viên nhé.'; return; }
      var g = selG.value, c = (selC.style.display === 'none' || selC.value === '*') ? txtC.value.trim() : selC.value;
      var t = m.q('#pka-t').value.trim() || pageTitle();
      if (!g || !c) { err.textContent = 'Cô chọn giáo viên và lớp rồi tạo link nhé.'; return; }
      var tDef = t === (hub ? hubTitle() : pageTitle()) ? t : null;
      err.textContent = '';
      LS.setItem('pka-class', c); LS.setItem('pka-gvname', g);
      if (hub) {
        /* 1 link cho cả Day (học sinh mở trang Day rồi chọn bài; lớp/GV giữ suốt các bài trong Day) + danh sách tên bài. */
        var hp = new URLSearchParams(location.search), sph = shortParam(u, c, g, t, tDef); hp.delete('giao'); hp.delete('b'); hp.set(sph[0], sph[1]);
        var dayLink = location.origin + location.pathname + '?' + hp.toString();
        var names = lessonLinks().map(function (x) { return x.label; });
        var gui = function () {
        var text = PKTeach.tin(ngay && tDef ? ngay.t : t, dayLink, ngay && ngay.ex.length ? ngay.ex : names), o2 = m.q('.pka-out');
        o2.innerHTML = '<label>Tin nhắn gửi học sinh</label><div class="pka-link"></div><div class="pka-row"><button type="button" class="pka-b pka-cp">📋 Copy</button><a class="pka-b g" target="_blank" rel="noopener" style="text-decoration:none">👀 Thử như học sinh</a></div>';
        o2.querySelector('.pka-link').style.whiteSpace = 'pre-wrap';
        o2.querySelector('.pka-link').textContent = text;
        o2.querySelector('a').href = dayLink;
        hien(location.origin + location.pathname, ngay && tDef ? ngay.t : t, c, o2);
        var cp2 = o2.querySelector('.pka-cp'); cp2.onclick = function () { copy(text, cp2); }; copy(text, cp2);
        };
        var xong = function () { ngay ? gui() : ngayP.then(gui); };
        coTeach(xong, function () { err.textContent = 'Chưa tạo được tin nhắn. Cô kiểm tra mạng rồi bấm lại nhé.'; });
        return;
      }
      var p = new URLSearchParams(location.search), sp1 = shortParam(u, c, g, t, tDef); p.delete('giao'); p.delete('b'); p.set(sp1[0], sp1[1]);
      var link = location.origin + location.pathname + '?' + p.toString() + location.hash;
      var out = m.q('.pka-out');
      out.innerHTML = '<label>Link gửi học sinh</label><div class="pka-link"></div><div class="pka-row"><button type="button" class="pka-b pka-cp">📋 Copy link</button><a class="pka-b g" target="_blank" rel="noopener" style="text-decoration:none">👀 Thử như học sinh</a></div>';
      out.querySelector('.pka-link').textContent = link;
      out.querySelector('a').href = link; coTeach(function () { hien(location.origin + location.pathname + location.hash, t, c, out); });
      var cp = out.querySelector('.pka-cp'); cp.onclick = function () { copy(link, cp); }; copy(link, cp);
    };
  }


  /* =================== TEACHER MODE (password) vs STUDENT MODE (public) =================== */
  /* 🔑: giáo viên / văn phòng đăng nhập bằng tài khoản của mình (Apps Script type 'login', như giaovien/ và office/), không còn mật khẩu chung.
     Ở đây TH chỉ là dấu "đã đăng nhập" trong tab (office/, tong/ ghi cùng giá trị); cambridge/assets/exam.js vẫn dùng nó làm mật khẩu in đáp án. Học sinh không thấy nút Giao bài và nút 🖨. */
  var GV = 'pk-gv', TK = 'pk-teacher', TH = 'b4944c6ff08dc6f43da2e9c824669b7d927dd1fa976fadc7b456881f51bf5ccc';
  /* Teacher mode lasts only for this tab (sessionStorage): closing the tab or the browser
     asks for the password again. Clear the old remembered flag left by earlier versions. */
  try { LS.removeItem(GV); } catch (e) {}
  /* Giao bài chỉ dành cho văn phòng: đăng nhập ở office/ thì tab đó có cờ này. Giáo viên (🔑) chỉ mở bài làm trực tiếp, in và xem đáp án. */
  var OF = 'pk-office';
  /* trang lesson plan (Teaching Map): chỉ xem – không tải PDF/Word, không in, không chuột phải lưu */
  var LP = /\/lesson-plan\/.+-/.test(location.pathname);
  if (LP) {
    var lps = document.createElement('style'); lps.textContent = '@media print{body{display:none!important}}'; (document.head || document.documentElement).appendChild(lps);
    document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    document.addEventListener('keydown', function (e) { if ((e.metaKey || e.ctrlKey) && /^[ps]$/i.test(e.key)) e.preventDefault(); });
  }
  /* web luyện thi (Cambridge, IELTS): thanh giáo viên, giao bài theo lớp / tên học sinh và chuông nằm ở assign/teach.js */
  var EXAM = /\/(cambridge\/(?!bank\/)|ielts[a-z0-9-]*\/)/.test(location.pathname);
  function teachMode() {
    var on = false; try { on = !A && !!(SS.getItem(OF) || SS.getItem('pk-portal') || isTeacher()); } catch (e) {}
    if (!EXAM || !on || window.PKTeach) return;
    var sc = document.createElement('script'); sc.src = BASE + 'teach.js?v=32'; sc.onload = function () { PKTeach.page(); }; document.head.appendChild(sc);
  }
  function isOffice() { try { return !A && !!SS.getItem(OF); } catch (e) { return false; } }
  function isTeacher() { try { return !A && SS.getItem(TK) === TH; } catch (e) { return false; } }
  function hidePrint() {
    document.documentElement.classList.add('pk-hs');
    var mark = function () {
      Array.prototype.forEach.call(document.querySelectorAll('button,a'), function (b) {
        if (!b.classList.contains('pk-tonly') && /^\s*🖨/.test(b.textContent || '')) b.classList.add('pk-tonly');
      });
    };
    mark();
    var t = null;
    new MutationObserver(function () { if (!t) t = setTimeout(function () { t = null; mark(); }, 120); })
      .observe(document.body, { childList: true, subtree: true });
  }
  var STAFF = ['Văn phòng', 'Tổng'];   /* tài khoản quản lý; giống OFFICE trong assign/teach.js */
  function loginDialog() {
    var had = false; try { had = !!(SS.getItem('pk-portal') || SS.getItem(OF)); if (had) SS.setItem(TK, TH); } catch (e) {}
    if (had) { location.reload(); return; }   /* tab này đã đăng nhập ở web giáo viên / văn phòng: không hỏi lại */
    var m = modal('<form><h3>🔑 Chế độ giáo viên</h3><p>Peekaboo xin chào! Cô đăng nhập bằng tài khoản web giáo viên của mình nhé!</p>' +
      '<label for="pka-us">Tên</label><select id="pka-us" autocomplete="username"><option value="">– Chọn tên –</option>' + TEACHERS.concat(STAFF).map(function (t) { return '<option>' + t + '</option>'; }).join('') + '</select>' +
      '<label for="pka-pw">Mật khẩu</label><input id="pka-pw" type="password" autocomplete="current-password">' +
      '<div class="pka-err" role="alert"></div><div class="pka-row"><button type="submit" class="pka-b pka-ok">Đăng nhập</button>' +
      '<button type="button" class="pka-b g pka-x">Đóng</button></div></form>');
    fetch(DEFAULT_ENDPOINT + '?tk=1').then(function (r) { return r.json(); }).then(function (j) {   /* tài khoản riêng của từng người ở Văn phòng */
      if (!j.ds) return; var s = m.q('#pka-us'); j.ds.forEach(function (x) { s.add(new Option(x.ten, x.id)); });
      if (j.chung === false) Array.prototype.forEach.call(s.options, function (o) { if (o.value === 'Văn phòng') o.remove(); });
    }).catch(function () {});
    var us = m.q('#pka-us'), inp = m.q('#pka-pw'), err = m.q('.pka-err'), ok = m.q('.pka-ok');
    setTimeout(function () { us.focus(); }, 50);
    m.q('.pka-x').onclick = m.close;
    m.q('form').onsubmit = function (e) {
      e.preventDefault();
      var u = us.value, p = inp.value.trim();
      if (ok.disabled) return;
      if (!u || !p) { err.textContent = 'Cô chọn tên và nhập mật khẩu nhé.'; return; }
      ok.disabled = true; err.textContent = 'Đang kiểm tra…';
      fetch(DEFAULT_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ type: 'login', gv: u, pw: p }) }).then(function (r) { return r.json(); }).then(function (j) {
        ok.disabled = false;
        if (!m.bg.isConnected) return;   /* cô đã bấm Đóng */
        if (!j.ok) { err.textContent = j.error || 'Sai tên hoặc mật khẩu.'; return; }
        try {
          if (STAFF.indexOf(u) >= 0 || j.tk) SS.setItem(OF, JSON.stringify({ u: u, p: p, ten: j.tk && j.tk.ten, vp: j.tk && j.tk.vp, nhom: j.tk && j.tk.nhom })); else SS.setItem('pk-portal', JSON.stringify([u, p]));
          SS.setItem(TK, TH);
        } catch (x) { err.textContent = 'Trình duyệt này chưa hỗ trợ, cô thử Chrome nhé.'; return; }
        location.reload();
      }).catch(function () { ok.disabled = false; err.textContent = 'Chưa kết nối được. Cô thử lại sau ít phút nhé.'; });
    };
  }
  function logout() {
    try { LS.removeItem(GV); LS.removeItem('pk-giu'); [TK, OF, 'pk-portal', 'pkt-al'].forEach(function (k) { SS.removeItem(k); }); } catch (e) {}
    location.reload();
  }

  /* =================== BẢN IN ===================
     Mọi người chỉ xem; văn phòng và tài khoản tổng (office/) mới in (màu / trắng đen) và tải về.
     Đây là ẩn giao diện, không phải bảo mật: file vẫn nằm trên web công khai. */
  var NOTE = 'Giáo viên cần in tài liệu thì nhắn văn phòng hỗ trợ nhé';
  function watchDom(fn) {
    fn(); var t = null;
    new MutationObserver(function () { if (!t) t = setTimeout(function () { t = null; fn(); }, 120); }).observe(document.body, { childList: true, subtree: true });
  }
  /* link .pdf → trang xem bản in print-view/; file Word chỉ văn phòng thấy */
  function pdfLinks() {
    var root = new URL('../', BASE).href, off = isOffice() && !LP;
    Array.prototype.forEach.call(document.querySelectorAll('a[href]'), function (a) {
      if (a.__pkaPdf) return;
      var u; try { u = new URL(a.getAttribute('href'), location.href); } catch (e) { return; }
      if (u.href.indexOf(root) !== 0) return;
      if (/\.(docx?|pptx?)$/i.test(u.pathname) && !off) { a.__pkaPdf = 1; a.style.setProperty('display', 'none', 'important'); return; }
      if (!/\.pdf$/i.test(u.pathname)) return;
      if (LP || (A && !off)) { a.__pkaPdf = 1; a.style.setProperty('display', 'none', 'important'); return; }   /* lesson plan, học sinh mở link giao bài: không hiện PDF */
      a.__pkaPdf = 1; a.removeAttribute('download');
      a.href = root + 'print-view/?f=' + encodeURIComponent(decodeURIComponent(u.href.slice(root.length)));
      a.target = '_blank'; a.rel = 'opener';
      if (!off) Array.prototype.forEach.call(a.childNodes, function (n) {
        if (n.nodeType === 3) n.nodeValue = n.nodeValue.replace('Download worksheet', 'View worksheet').replace('PDF to print', 'View PDF').replace(/(?:⬇|📄)?\s*Tải PDF/, 'Xem PDF');
      });
    });
  }
  /* văn phòng: bấm nút in nào cũng hỏi in màu hay trắng đen */
  function officePrint() {
    var real = window.PKPrintLock ? PKPrintLock.native : window.print.bind(window);
    var hoi = function () {
      var m = modal('<h3>🖨 In tài liệu</h3><p>Chọn kiểu in:</p><div class="pka-row"><button type="button" class="pka-b pka-c1">In màu</button><button type="button" class="pka-b g pka-c0">In trắng đen</button><button type="button" class="pka-b g pka-x">Đóng</button></div>');
      var end = function () { document.documentElement.classList.remove('pka-bw'); };
      m.bg.dataset.lock = '1';
      m.q('.pka-x').onclick = function () { m.close(); window.dispatchEvent(new Event('afterprint')); };
      m.q('.pka-c1').onclick = function () { m.close(); end(); real(); };
      m.q('.pka-c0').onclick = function () { m.close(); document.documentElement.classList.add('pka-bw'); window.addEventListener('afterprint', end, { once: true }); real(); };
    };
    hoi.goc = real; window.print = hoi;   /* goc: hàm in của trình duyệt, cho PKPrintLock.print */
  }
  /* giáo viên (🔑): nút 🖨 thành nút xem – trang hiện đúng bố cục bản in ngay trên màn hình, không in được */
  function teacherView() {
    var R = document.documentElement; R.classList.add('pka-np');
    watchDom(function () {
      Array.prototype.forEach.call(document.querySelectorAll('button,a'), function (b) {
        if (b.children.length || !/^\s*🖨/.test(b.textContent)) return;
        b.textContent = b.textContent.replace(/^\s*🖨\uFE0F?\s*(In\b|Bản in)?\s*/, 'Xem bản in ').replace(/\s*\/\s*Lưu PDF|\s*·\s*tải Word.*$/, '');
      });
    });
    document.addEventListener('keydown', function (e) { if ((e.ctrlKey || e.metaKey) && /^p$/i.test(e.key)) e.preventDefault(); });
    var view = function () {
      if (R.classList.contains('pka-view')) return;
      var undo = [], y = window.scrollY;
      var walk = function (rules) {
        Array.prototype.forEach.call(rules, function (r) {
          if (!r.media) return; var t = r.media.mediaText;
          var to = /\bprint\b/.test(t) ? 'all' : /^\s*(only )?screen/.test(t) ? 'not all' : '';
          if (to) { undo.push([r.media, t]); r.media.mediaText = to; }
        });
      };
      Array.prototype.forEach.call(document.styleSheets, function (s) {
        if (s.ownerNode && s.ownerNode.hasAttribute('data-pka')) return;
        if (s.media && /\bprint\b/.test(s.media.mediaText)) { undo.push([s.media, s.media.mediaText]); s.media.mediaText = 'all'; }
        try { walk(s.cssRules); } catch (e) {}
      });
      var bar = el('div', { class: 'pka-vbar' }, '<b>Chỉ xem</b><span>' + NOTE + '</span><button type="button">Đóng</button>');
      R.appendChild(bar); R.classList.add('pka-view'); window.scrollTo(0, 0);
      bar.querySelector('button').onclick = function () {
        undo.forEach(function (x) { x[0].mediaText = x[1]; }); bar.remove(); R.classList.remove('pka-view');
        window.dispatchEvent(new Event('afterprint')); window.scrollTo(0, y);
      };
    };
    view.pkFree = true; window.print = view;   /* chỉ xem trên màn hình: không hỏi mật khẩu */
  }

  /* =================== start =================== */
  /* 🎬 Video mẫu: trang cấp độ kids/<cấp độ>/ (mọi chủ đề) và trang chủ của bé (chủ đề của Day đang học) */
  function media() {
    var KIDS = BASE + '../kids/', lv = /\/kids\/([a-z-]+)\/(?:index\.html)?$/.exec(location.pathname), dy = A && /\/(?:grf-)?([a-z]+(?:-[a-z]+)*-[abc])-day(\d+)\//.exec(A.root || '');
    if (!lv && !(dy && norm(location.href) === A.root)) return;
    var go = function () {
      if (lv) PKMedia(KIDS, lv[1], 0, document.querySelector('.days'));
      else { var h = document.querySelector('.pka-home'); PKMedia(KIDS, dy[1], +dy[2], h ? h.nextSibling : null); }
    };
    if (dy && !lv) return deckData().then(function (D) { if (!(D && D.dirs[A.root.split('/').slice(-2)[0]])) load(); });   /* GRF: video đúng cấp đã có trong thẻ poster / slide */
    load();
    function load() {
      if (window.PKMedia) return go();
      var sc = document.createElement('script'); sc.src = KIDS + 'media.js?v=3'; sc.onload = go; document.head.appendChild(sc);
    }
  }
  /* 🎵 Nghe và hát theo (YouTube theo chủ đề): chỉ trang của từng ngày ở cấp nhỏ, không hiện trong từng bài tập */
  function nghe() {
    var p = (A && norm(location.href) === A.root && A.root) || location.pathname, m = /\/kids\/([a-z-]+)\/day(\d+)[-\d]*\/(?:index\.html)?$/.exec(p), s = !m && /\/superkids\/b\d-[a-z-]+\/day(\d+)[-\d]*\/(?:index\.html)?$/.exec(p);
    if (!m && !s) return;
    var sc = document.createElement('script'); sc.src = BASE + 'nghe.js?v=2';
    sc.onload = function () { PKNghe(ROOT, m ? m[1] : 'superkids-b', +(m ? m[2] : s[1]), document.querySelector('.lessons') || document.querySelector('.pka-home')); };
    document.head.appendChild(sc);
  }
  /* giáo viên vào từ cổng giáo viên (đăng nhập ở giaovien/ trong tab này): không có đường sang trang chủ, All levels, Kids exercises, Teaching Map chung
     – giáo viên chỉ đi theo lesson plan của lớp mình; vẫn giữ nút Teachers để quay về cổng giáo viên */
  function portalOnly() {
    var on = false; try { on = !!SS.getItem('pk-portal'); } catch (e) {}
    if (!on || isOffice() || A) return;
    var root = new URL('../', BASE).href, bad = [root, root + 'index.html', root + 'kids/', root + 'kids/index.html', root + 'lesson-plan/', root + 'lesson-plan/index.html'];
    watchDom(function () {
      Array.prototype.forEach.call(document.querySelectorAll('a[href]'), function (a) {
        if (a.__pkaP) return; var u; try { u = new URL(a.getAttribute('href'), location.href).href.split('#')[0]; } catch (e) { return; }
        var lvl = /\/kids\/[a-z-]+\/(?:index\.html)?$/.test(u) && /\/lesson-plan\//.test(location.pathname);
        if (bad.indexOf(u) < 0 && !lvl) return;
        a.__pkaP = 1;
        if (a.querySelector('img')) a.removeAttribute('href'); else a.style.setProperty('display', 'none', 'important');
      });
    });
  }
  /* link Drive / Google Docs: mở chế độ xem trước (/preview) – không có nút tải, không mở được bản chỉnh sửa.
     Riêng web giáo viên giữ link file phiếu nhận xét để cô nhập (docs.google.com). */
  function drivePreview() {
    var gv = /\/giaovien\//.test(location.pathname), lp = /\/(lesson-plan|peekaboolessonplan)\//.test(location.pathname), cho = 0;
    function quet() {
      if (lp && !window.PKDrive && cho < 20) { cho++; setTimeout(quet, 250); return; }   /* chờ drive-view.js để biết link nào là sách */
      Array.prototype.forEach.call(document.querySelectorAll('a[href*="drive.google.com"], a[href*="docs.google.com"], a[href*="drive.usercontent.google.com"]'), function (a) {
        if (a.__pkaD) return; a.__pkaD = 1;
        if (lp && window.PKDrive && PKDrive.sach(a)) return;   /* sách trong lesson plan: giữ link để tải được */
        var h = a.getAttribute('href'), m;
        if ((m = /drive\.google\.com\/file\/d\/([\w-]+)/.exec(h)) || (m = /[?&]id=([\w-]+)/.exec(h)) && /drive/.test(h)) { a.href = 'https://drive.google.com/file/d/' + m[1] + '/preview'; a.removeAttribute('download'); }
        else if (!gv && (m = /docs\.google\.com\/(document|spreadsheets|presentation)\/d\/([\w-]+)/.exec(h))) a.href = 'https://docs.google.com/' + m[1] + '/d/' + m[2] + '/preview';
      });
    }
    watchDom(quet);
  }
  function start() {
    try { teachMode(); } catch (e) {}
    try { swapBunny(); } catch (e) {}
    try { drivePreview(); } catch (e) {}
    try { portalOnly(); } catch (e) {}
    setTimeout(function () { try { media(); } catch (e) {} try { hubDeck(); } catch (e) {} try { nghe(); } catch (e) {} }, 0);
    addCss();
    watchDom(pdfLinks);
    if (/\/(lesson-plan|peekaboolessonplan)\//.test(location.pathname) && !isOffice()) document.documentElement.classList.add('np');
    /* bài giao cho tên cô tự nhập: tên đã lưu trên máy không có trong danh sách thì hỏi lại */
    if (A && A.w && A.only && student && A.w.indexOf(student.name) < 0) student = null;
    booChay();
    if (A || !isTeacher()) document.head.appendChild(el('script', { src: BASE + 'bai-lam.js?v=2' }));
    if (A) {
      document.documentElement.classList.add('pka-hw');   /* bài được giao: không có nút về trang chủ */
      if (lessonLinks().length && norm(location.href) === A.root) {
        A.list = lessonLinks().map(function (l) { return { p: norm(l.url), n: l.label }; });
        put(SS, 'pka-assign', A);
      }
      studentBar();
      paintProg();
      myRecord();
      var isHome = norm(location.href) === A.root && lessonLinks().length;
      khenSan();
      if (!nameOk()) askName(named);
      else { fillName(); ghiChu(); }
      if (isHome) kidHome();
      vinhDanh(isHome);
      watch(); trangXem();
      flush();
      hidePrint();
      viet();
    } else if (!isTeacher()) {
      hidePrint();
      if (get(LS, 'pka-hs')) dongBo((myList()[0] || {}).c);   /* máy đã lệch tên từ trước */
      backHome(); document.addEventListener('pk:vao', backHome);
      if (!document.querySelector('.pka-gv')) {
        var k = el('button', { type: 'button', class: 'pka-gv', title: 'Chế độ giáo viên', 'aria-label': 'Chế độ giáo viên' }, '🔑');
        k.onclick = loginDialog;
        document.body.appendChild(k);
      }
      khenSan();
      if (hocSinh()) { student = hocSinh(); fillName(); watch(); } else document.addEventListener('pk:vao', function f() { if (hocSinh()) { document.removeEventListener('pk:vao', f); watch(); } });
      var vw = document.createElement('script'); vw.src = BASE + 'vao-web.js?v=18'; document.head.appendChild(vw); if (hocSinh()) vinhDanh(); else document.addEventListener('pk:vao', function () { if (hocSinh()) vinhDanh(); });   /* pop-up "Ai đang truy cập vậy nhỉ?" */
      flush();
    } else {
      if (document.querySelector('.pka-tbar')) return;
      document.head.appendChild(el('script', { src: BASE + 'vao-web.js?v=18' }));   /* nhãn tên giáo viên, văn phòng ở trang chủ */
      try { sessionStorage.setItem(TK, TH); } catch (e) {}
      var bar = el('div', { class: 'pka-tbar' });
      var b = el('button', { type: 'button', class: 'pka-fab', title: 'Tạo link giao bài này cho học sinh' }, '📤 Giao bài');
      b.onclick = teacherDialog;
      var o = el('button', { type: 'button', class: 'pka-out2', title: 'Thoát chế độ giáo viên (về chế độ học sinh)' }, '🔒 Thoát GV');
      o.onclick = logout;
      if (isOffice()) {
        o.textContent = '🔒 Thoát VP';
        if (!LP) { officePrint(); if (!EXAM) bar.appendChild(b); }   /* trang lesson plan: không giao bài, không in */
      } else teacherView();
      bar.appendChild(o);
      document.body.appendChild(bar);
      var show = function () { b.style.display = (assignable() || hubMode()) ? '' : 'none'; };
      show(); setTimeout(show, 800); setTimeout(show, 2500);
      window.addEventListener('hashchange', function () { setTimeout(show, 300); });
      flush();
    }
  }
  if (window === window.top && !window.PKBack) { var bk = document.createElement('script'); bk.src = BASE + 'back.js?v=1'; document.head.appendChild(bk); }   /* nút ← quay lại */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
