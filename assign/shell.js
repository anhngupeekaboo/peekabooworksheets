/* Vỏ của 3 trang Giáo viên, Văn phòng, Dashboard (peekabooteacher, peekaboooffice, peekaboodashboard) và trang danh sách lesson plan (peekaboolessonplan, không cần đăng nhập).
   Bấm link nào của web Peekaboo cũng mở ngay trong trang đang đăng nhập (khung phủ kín), phía trên luôn có 🏠 Home.
   - Địa chỉ giữ nguyên trang đó, phần sau dấu # là trang con đang mở (tải lại trang vẫn đúng chỗ, nút Back dùng được).
   - Link ngoài (Drive, Google Docs, Zalo…) và link "Thử như học sinh" (?b=, ?giao=) vẫn mở tab mới.
   Trang học sinh không nạp file này. */
(function () {
  if (window !== window.top || window.PKShell) return;
  var SITE = new URL('../', document.currentScript.src).href, ROOT = new URL(SITE).pathname, TOP = location.origin + location.pathname;
  var FILE = /\.(docx?|pptx?|xlsx?|zip|mp3|mp4)$/i, STAFF = /^(giaovien|office|tong)\/(index\.html)?$/;
  var PLAN = /^\/peekaboolessonplan\//.test(location.pathname);
  var box = null, fr = null, cap = null, signed = false, wait = 0, restored = '';
  var st = document.createElement('style');
  st.textContent = '.pks{position:fixed;inset:0;z-index:50;display:flex;flex-direction:column;background:#fff}.pks-b{flex:none;height:60px;display:flex;align-items:center;gap:8px;padding:0 70px 0 12px;background:#33479C;color:#fff;font:800 15px/1.2 "Nunito",system-ui,sans-serif}' +
    '.pks-b button{font:inherit;border:0;border-radius:99px;padding:0 16px;min-height:42px;cursor:pointer;background:#FFD204;color:#22264A;white-space:nowrap}.pks-b button+button{background:#ffffff22;color:#fff}.pks-b button.pks-s{background:#FFD204;color:#22264A}.pks-b button.pk-sb{padding:0;width:42px;border-radius:50%;background:#FFD204;color:#33479C;margin:0}.pks-b button:focus-visible{outline:3px solid #fff;outline-offset:2px}' +
    '.pks-b span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;text-align:right;opacity:.85}.pks iframe{flex:1;min-height:0;width:100%;border:0;display:block}html.pks-on,html.pks-on body{overflow:hidden}@media(max-width:480px){.pks-b{gap:6px;padding-left:8px}.pks-b button{padding:0 10px;font-size:14px;flex:none}.pks-b span{visibility:hidden}}';
  document.head.append(st);

  function session() { try { return !!(sessionStorage.getItem('pk-office') || sessionStorage.getItem('pk-portal')); } catch (e) { return false; } }
  function rel(u) { return u.origin === location.origin && u.pathname.indexOf(ROOT) === 0 ? u.pathname.slice(ROOT.length) : null; }
  function isStaff(u) { var r = rel(u); return r !== null ? STAFF.test(r) : u.origin === location.origin && /^\/peekaboo(teacher|office|dashboard)\/?$/.test(u.pathname); }
  /* trang chủ của peekaboolessonplan là chính trang danh sách */
  function planHome(u) { return PLAN && (/^lesson-plan\/(index\.html)?$/.test(rel(u) || '') || u.origin === location.origin && /^\/peekaboolessonplan\/?$/.test(u.pathname)); }
  /* tài khoản giáo viên và văn phòng (Dashboard vẫn mở được): không mở trang danh sách Teaching Map (lesson-plan/) và Kids exercises (kids/), về trang chủ;
     lesson plan từng cấp độ mở từ nút trên ô lớp */
  var NOLIST = /peekaboo(teacher|office)|\/(giaovien|office)\//.test(location.pathname) ? /^(lesson-plan|kids)\/(index\.html)?$/ : null;
  function blocked(u) { var r = rel(u); return r !== null && !!NOLIST && NOLIST.test(r); }
  function cur() { try { var l = fr.contentWindow.location; return /^http/.test(l.href) ? l : null; } catch (e) { return null; } }

  /* phiếu nhận xét đang viết dở: hỏi trước khi đóng, giống khi rời trang */
  function leaveOk() {
    try {
      var W = fr.contentWindow, e = new W.Event('beforeunload', { cancelable: true });
      W.dispatchEvent(e); return !e.defaultPrevented || confirm('Your changes are not saved yet. Leave this page?');
    } catch (e) { return true; }
  }
  function shut() { if (!box) return; box.remove(); box = fr = cap = null; document.documentElement.classList.remove('pks-on', 'pks-lp'); document.title = title; }
  var title = document.title;
  function make(url, ten) {
    shut(); title = document.title; [].forEach.call(document.querySelectorAll('dialog[open]'), function (d) { d.close(); }); signed = session();
    var home = document.createElement('button'), back = document.createElement('button'), bar = document.createElement('div');
    home.type = back.type = 'button'; home.textContent = '🏠 Home'; back.textContent = '← Back';
    home.onclick = goHome; back.onclick = function () { if (restored && location.href === restored) goHome(); else history.back(); };   /* vừa tải lại trang: khung mới không còn lịch sử cũ */
    cap = document.createElement('span'); bar.className = 'pks-b'; bar.append(home, back, cap); var tim = window.PKSearch && PKSearch.btn(); if (tim) bar.append(tim);   /* kính lúp: search/search.js */
    fr = document.createElement('iframe'); fr.title = 'Peekaboo'; if (/^pk-xem\|/.test(ten || '')) fr.name = ten;   /* Dashboard đang xem màn hình giáo viên: trang mở ra cũng chỉ xem (giaovien/xem.js) */
    fr.allow = 'fullscreen; autoplay; microphone; camera; clipboard-read; clipboard-write'; fr.src = url;
    box = document.createElement('div'); box.className = 'pks'; box.append(bar, fr); document.body.append(box); document.documentElement.classList.add('pks-on');
  }
  /* văn phòng, Dashboard: đang xem Cambridge practice / Self-study thì có nút in poster, mã QR (giaovien/cls.js) */
  var shr = null, shrAt = null;
  function poster(p) {
    if (shrAt === p && (!shr || shr.isConnected)) return;
    if (shr) shr.remove(); shrAt = p; shr = null;
    var o = null; try { o = sessionStorage.getItem('pk-office'); } catch (e) {}
    if (o && window.PKC && PKC.shareBtn && (shr = PKC.shareBtn(p))) { shr.className = 'pks-s'; box.firstChild.append(shr); }
  }
  function mark(u) { return TOP + '#/' + rel(u) + u.search + u.hash; }
  function open(url, ten) {
    var u = new URL(url, document.baseURI);
    history.pushState({ pks: 1 }, '', mark(u)); make(u.href, ten);
  }
  /* về trang chủ của tài khoản: Office → tất cả lớp, Dashboard → Tổng quan, Giáo viên → My classes */
  function goHome() {
    var was = !!box; if (box) { if (!leaveOk()) return; shut(); history.pushState(null, '', TOP); }
    var h = document.querySelector('.pd-nav [data-k="home"]') || document.querySelector('header nav a[href="./"]');
    if (h && h.onclick) h.click();
    if (was) { tab = active(); history.replaceState({ pkt: tab }, ''); }
    scrollTo(0, 0);
  }
  function fromHash() {
    var m = /^#\/(.*)$/.exec(location.hash); if (!m) return null;
    var u; try { u = new URL(SITE + m[1]); } catch (e) { return null; }
    return rel(u) === null || isStaff(u) || blocked(u) || planHome(u) ? null : u;
  }
  window.addEventListener('popstate', function (e) {
    var u = fromHash();
    if (u) {
      if (!box) { make(u.href); return; }
      /* Back / Forward khi khung còn mở: khung thường tự lùi theo; sau khi tải lại trang thì phải đưa khung về đúng trang */
      clearTimeout(wait); wait = setTimeout(function () { wait = 0; var l = box && cur(); if (l && mark(l) !== mark(u)) l.replace(u.href); }, 500);
      return;
    }
    if (!box) { toTab(e.state); return; }
    if (leaveOk()) { shut(); toTab(e.state); } else { var l = cur(); if (l) history.pushState({ pks: 1 }, '', mark(l)); }
  });

  function click(e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (/^\/peekaboocambridge\/?$/.test(a.pathname) && a.origin === location.origin) a.href = SITE + a.hash;   /* trang chủ học sinh: mở trong khung như trang khác */
    var raw = a.getAttribute('href'), W = a.ownerDocument.defaultView, atTop = W === window, inBox = false, u;
    /* trang nạp có <base>: link #… phải cuộn tại chỗ */
    if (atTop && raw.length > 1 && raw.charAt(0) === '#' && !a.onclick) { var to = document.getElementById(raw.slice(1)); if (to) { e.preventDefault(); to.scrollIntoView({ behavior: 'smooth' }); } return; }
    if (raw.charAt(0) === '#' || a.hasAttribute('download') || !/^https?:$/.test(a.protocol)) return;
    if (atTop && a.onclick && a.target !== '_blank') return;   /* link có việc riêng (menu Office, Dashboard) */
    for (var w = W; w !== window; w = w.parent) if (fr && w === fr.contentWindow) inBox = true;
    u = new URL(a.href);
    var dlg = !atTop && !inBox && W.frameElement && W.frameElement.closest('dialog');   /* khung nổi Report cards của Office: về Office = đóng khung */
    if (dlg && (isStaff(u) || rel(u) === '')) { e.preventDefault(); dlg.close(); return; }
    if (planHome(u)) { e.preventDefault(); goHome(); return; }
    if (PLAN && isStaff(u)) { if (inBox) a.target = '_top'; return; }   /* nút Teachers, Center login: sang hẳn trang đó */
    if (inBox && isStaff(u) && fr.name) { e.preventDefault(); if (leaveOk()) { shut(); history.pushState({ pkt: tab }, '', TOP); } return; }   /* về lại màn hình giáo viên đang xem */
    if (isStaff(u) || blocked(u)) { if (atTop || inBox || /^(\/peekabooworksheets\/tong|\/peekaboodashboard)\//.test(u.pathname)) { e.preventDefault(); goHome(); } return; }   /* Dashboard không tự mở lại trong khung con của nó */
    if (rel(u) === null) { if (a.target !== '_blank') { a.target = '_blank'; a.rel = 'noopener'; } return; }
    if (FILE.test(u.pathname)) return;
    if (u.searchParams.has('b') || u.searchParams.has('giao')) { a.target = '_blank'; a.rel = 'noopener'; return; }
    if (/^(index\.html)?$/.test(rel(u)) && (a.classList.contains('logo') || a.querySelector('img') && a.closest('header') || /home|trang chủ|🏠/i.test(a.textContent + (a.title || '') + (a.getAttribute('aria-label') || '')))) { e.preventDefault(); goHome(); return; }
    if (inBox) { if (a.target === '_blank' || a.target === '_top') a.target = '_self'; return; }
    e.preventDefault(); if (a.closest('header nav')) e.stopPropagation();
    open(u.href, atTop ? '' : W.name);
  }
  document.addEventListener('click', click, true);

  /* trang trong khung (kể cả khung con của Dashboard): gắn cùng cách xử lý link, cập nhật địa chỉ và tên trang */
  function hook(W) {
    for (var i = 0; i < W.frames.length; i++) try {
      var d = W.frames[i].document;
      if (!d.__pks && d.readyState !== 'loading' && W.frames[i].location.href !== 'about:blank') { d.__pks = 1; d.addEventListener('click', click); }
      hook(W.frames[i]);
    } catch (e) {}
  }
  setInterval(function () {
    hook(window);
    if (!box) { tabs(); return; }
    if (signed && !session()) { history.replaceState(null, '', TOP); location.reload(); return; }   /* bấm Thoát ở trang con */
    signed = signed || session();
    var l = cur(); if (!l) return;
    if (PLAN && isStaff(l)) { location.href = l.href; return; }
    if (isStaff(l) || blocked(l) || planHome(l)) { goHome(); return; }
    document.documentElement.classList.toggle('pks-lp', /^lesson-plan\//.test(rel(l) || ''));   /* đang xem lesson plan: Boo Biết Tuốt vẫn ở góc (tro-ly/boo-hoi.js) */
    if (rel(l) === null) return;
    var t = fr.contentDocument.title || ''; if (cap.textContent !== t) { cap.textContent = t; document.title = t || title; }
    poster(rel(l));
    if (!wait && fr.contentDocument.readyState !== 'loading' && location.href !== mark(l)) history.replaceState({ pks: 1 }, '', mark(l));
  }, 250);

  /* nút ← ở trang chủ tài khoản: mỗi lần đổi mục trên menu là một bước, Back quay về mục vừa xem */
  var tab = null;
  function items() { var t = document.querySelectorAll('.pd-nav button[data-k], [data-pktabs] button[data-k]'); return [].slice.call(t.length ? t : document.querySelectorAll('header nav a[href]')); }
  function key(x) { return x.getAttribute('data-k') || x.getAttribute('href'); }
  function active() { var x = items().filter(function (x) { return x.getAttribute('aria-current') === 'true' || x.classList.contains('on'); })[0]; return x ? key(x) : null; }
  function tabs() {
    var k = active(); if (k === null || k === tab) return;
    if (tab === null || !items().some(function (x) { return key(x) === tab; })) history.replaceState({ pkt: k }, '');   /* mới vào hoặc vừa đăng nhập */
    else history.pushState({ pkt: k }, '');
    tab = k;
  }
  function toTab(s) {
    if (!s || !s.pkt || s.pkt === active()) return;
    var x = items().filter(function (x) { return key(x) === s.pkt; })[0]; if (!x || !x.onclick) return;
    tab = s.pkt; x.click(); tab = active();
  }
  var bk = document.createElement('script'); bk.src = SITE + 'assign/back.js?v=1'; document.head.append(bk);

  var pw = document.createElement('script'); pw.src = SITE + 'pwa/pwa.js?v=1'; document.head.append(pw);   /* cài lên màn hình điện thoại như app (trang Lesson Plan; 3 trang kia đã nạp ở <head>) */

  if (PLAN) { var bo = document.createElement('script'); bo.src = SITE + 'tro-ly/gan.js?v=1'; bo.onload = function () { PKBooGan('lesson-plan'); }; document.head.append(bo); }   /* trang Lesson Plan đã mã hoá nên gắn Boo từ đây */

  window.PKShell = { open: open, home: goHome };
  var u0 = fromHash();
  if (u0 && (PLAN || session())) { make(u0.href); restored = mark(u0); } else if (u0) history.replaceState(null, '', TOP);
})();
