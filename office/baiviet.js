/* ✍️ Bài viết của học sinh: danh sách bài nộp và màn hình chữa bài. Dùng chung cho Dashboard, Văn phòng, trang giáo viên.
   PKBV.mount(root, { EP, u, p, onDem }): Văn phòng, Tổng thấy mọi lớp; giáo viên thấy lớp mình. PKBV.dem(o, cb): số bài chưa chữa.
   Dữ liệu: Apps Script bv_ds, bv_luu. Phần vẽ bài chữa: assign/viet.js. */
(function () {
  var el = function (t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); [].concat(k == null ? [] : k).forEach(function (c) { if (c != null) e.append(c); }); return e; };
  var css = '.bv{padding-top:18px;color:#22264A;font:600 16.5px/1.5 Nunito,system-ui,sans-serif}.bv h2{font:800 28px/1.25 "Baloo 2",Nunito,sans-serif;color:#33479C;margin:0 0 12px}.bv h3{font:800 20px/1.3 "Baloo 2",Nunito,sans-serif;color:#33479C;margin:0}.bv p{margin:4px 0}.bv small{color:#5B5F80;font-size:14.5px;font-weight:600}' +
    '.bv-n{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:0 0 14px}.bv-n button{all:unset;box-sizing:border-box;cursor:pointer;background:#fff;border:2px solid #F2E3A6;border-radius:18px;padding:10px 14px;font-weight:800;font-size:15.5px;line-height:1.3}.bv-n b{display:block;font:800 28px/1.1 "Baloo 2",Nunito,sans-serif;color:#33479C}.bv-n button[aria-pressed=true]{background:#FFD84D;border-color:#E0B21A}' +
    '.bv :is(button,a,select,input,textarea):focus-visible{outline:3px solid #0984e3;outline-offset:2px}.bv-f{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}.bv select,.bv input,.bv textarea{box-sizing:border-box;font:600 16.5px/1.45 Nunito,sans-serif;color:#22264A;background:#fff;border:2px solid #CDD4EC;border-radius:12px;padding:9px 12px;max-width:100%;-webkit-user-select:text;user-select:text}.bv textarea,.bv input{width:100%}.bv textarea{min-height:92px}' +
    '.bv-l{display:grid;gap:10px}.bv-i,.bv-c{background:#fff;border:2px solid #F2E3A6;border-radius:20px;padding:14px 18px}.bv-i{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center}.bv-i>div:first-child{flex:1 1 280px;min-width:0}.bv-i .bv-x{color:#1f7a45;font-weight:800}.bv-i .bv-d{color:#b3261e;font-weight:800}.bv-i .bv-w{color:#8a5200;font-weight:800}' +
    '.bv-b{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;font-weight:800;border:2px solid #33479C;color:#33479C;background:#fff;border-radius:13px;padding:9px 16px;min-height:44px}.bv-b.y{background:#FFD204;border-color:#FFD204;color:#22264A}.bv-b[aria-pressed=true]{background:#33479C;color:#fff}.bv-b:disabled{opacity:.55;cursor:default}.bv-r{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}' +
    '.bv-g{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:16px;align-items:start;margin-top:12px}.bv-de{white-space:pre-line;overflow-wrap:anywhere;max-height:260px;overflow:auto}.bv-tx{white-space:pre-wrap;overflow-wrap:anywhere;background:#FFFBEA;border-radius:14px;padding:14px 16px;margin:10px 0;font-size:18px;line-height:1.9}.bv-tx span{cursor:pointer;border-radius:5px;padding:2px 1px}.bv-tx span:hover{background:#FFE88F}.bv-tx .ch{background:#FFD204}.bv-tx .lo{background:#FFE1DE;box-shadow:inset 0 -3px #d8402f}' +
    '.bv-e{border-top:1px solid #F2E3A6;padding:9px 0;display:flex;gap:10px;align-items:flex-start}.bv-e>div{flex:1;min-width:0;overflow-wrap:anywhere}.bv-e del{color:#b3261e}.bv-e ins{color:#14663a;font-weight:800;text-decoration:none}.bv :is(.bv-e button,.bv-lk){all:unset;cursor:pointer;font-weight:800;color:#33479C;text-decoration:underline;padding:6px 4px}.bv-s{background:#EEF1FB;border-radius:14px;padding:12px 14px;margin:10px 0;display:grid;gap:8px}.bv label{font-weight:800;display:block}.bv-er{color:#b3261e;font-weight:800}.bv-er:empty,.bv-ok:empty{display:none}.bv-ok{color:#1f7a45;font-weight:800}' +
    '.bv-an{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:8px 0;align-items:start}.bv-an.mot{grid-template-columns:minmax(0,1fr)}.bv-an img{display:block;width:100%;height:auto;border:2px solid #F2E3A6;border-radius:14px;background:#fff}.bv-pl{border-collapse:collapse;width:100%;margin:8px 0;font-size:16px}.bv-pl :is(th,td){border:1px solid #F2E3A6;padding:6px 8px;text-align:center}.bv-pl th{background:#FFF9E3;font-weight:800}.bv-tn{white-space:pre-line;background:#fff;border-radius:12px;padding:10px 12px;font-size:15.5px}.bv-m{padding:6px 12px;font-size:15px}.bv-cb{background:#FFE9E6;border:2px solid #d8402f;border-radius:14px;padding:10px 14px;font-weight:800;color:#8f1d13}' +
    '@media(max-width:820px){.bv-g{grid-template-columns:minmax(0,1fr)}.bv-n button{padding:9px 10px;font-size:14px}.bv-n b{font-size:24px}}';
  function addCss() { if (!document.getElementById('bv-css')) document.head.append(el('style', { id: 'bv-css' }, css)); PKViet.css(); }
  function luc(t) { return t ? PKViet.luc(t) : ''; }
  function gui(o, b) { b.gv = o.u; b.pw = o.p; return PKViet.post(o.EP, b).then(function (j) { if (!j.ok) throw new Error(j.error === 'missing name' ? 'Phần này chưa được bật.' : j.error || 'Chưa lưu được. Thử lại sau ít phút nhé.'); return j; }, function () { throw new Error('Chưa kết nối được. Thử lại sau ít phút nhé.'); }); }
  function loaiCua(x) { return x.xong ? 'x' : x.cach === 'Sửa trên lớp' ? 'l' : 'c'; }
  function be(x) { return x.ten + (x.nick ? ' (' + x.nick + ')' : ''); }
  function cho(x) { var m = x.at.match(/^(\d+)-(\d+)-(\d+)/), n = m ? Math.floor((Date.now() - new Date(+m[1], m[2] - 1, +m[3])) / 864e5) : 0; return n > 0 ? 'Đã chờ ' + n + ' ngày' : 'Nộp hôm nay'; }
  function linkCua(x) { return new URL('../bai-viet/?b=' + x.id, ROOT).href; }
  var ROOT = document.currentScript.src;
  function copy(t, b) { var cu = b.textContent, ok = function () { b.textContent = 'Đã copy'; setTimeout(function () { b.textContent = cu; }, 1800); }; navigator.clipboard && isSecureContext ? navigator.clipboard.writeText(t).then(ok, function () { prompt('Copy nội dung này:', t); }) : prompt('Copy nội dung này:', t); }

  /* tìm lỗi miễn phí bằng LanguageTool (chỉ gửi bài viết, không gửi tên hay lớp). Chỉ gọi khi giáo viên bấm: API công khai không cho chạy tự động,
     tối đa 20 lần / phút và phải có link về languagetool.org */
  function boDau(t) { return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase(); }
  var LT = 'https://api.languagetool.org/v2/check';
  function ltGiai(m) {
    var c = m.rule && m.rule.category && m.rule.category.id, t = m.message || '', r = (m.replacements || []).map(function (x) { return x.value; }), khac = r[1] ? ' Cũng có thể là "' + r[1] + '".' : '';
    if (/past tense form/i.test(t)) return 'Quá khứ của động từ này là "' + r[0] + '".';
    if (/third-person or a past tense/i.test(t)) return 'He, she, it đi với động từ thêm s hoặc es.' + khac;
    if (/third-person verb form/i.test(t)) return 'He, she, it đi với động từ thêm s hoặc es.';
    if (/third-person plural/i.test(t)) return 'They đi với are hoặc were.' + khac;
    if (/cannot be used with the article/i.test(t)) return 'Sau a, an là danh từ số ít.' + khac;
    if (/countable/i.test(t)) return 'Danh từ đếm được, nói về nhiều thì thêm s hoặc es.';
    if (/modal verb/i.test(t)) return 'Sau can, must, should là động từ nguyên mẫu, không có to.';
    if (/start with an uppercase/i.test(t)) return 'Đầu câu phải viết hoa.';
    return ({ TYPOS: 'Lỗi chính tả.', CASING: 'Lỗi viết hoa.', PUNCTUATION: 'Lỗi dấu câu.', TYPOGRAPHY: 'Lỗi dấu câu hoặc khoảng trắng.', GRAMMAR: 'Lỗi ngữ pháp.', CONFUSED_WORDS: 'Dùng nhầm từ.' }[c] || 'Nên xem lại chỗ này.') + (c === 'GRAMMAR' ? khac : '');
  }
  function ltTim(txt, ten) {   /* ten: tên học sinh và đề bài, không tính là lỗi chính tả */
    var bo = {}; boDau(ten).split(/[^a-z]+/).forEach(function (w) { bo[w] = 1; });
    return fetch(LT, { method: 'POST', body: new URLSearchParams({ text: txt, language: 'en-GB', disabledCategories: 'STYLE' }) }).then(function (r) {
      if (!r.ok) throw new Error(r.status === 429 ? 'Công cụ tìm lỗi đang bận. Đợi 1 phút rồi bấm lại nhé.' : 'Chưa tìm lỗi được. Thử lại sau ít phút nhé.'); return r.json();
    }, function () { throw new Error('Chưa kết nối được công cụ tìm lỗi. Thử lại sau ít phút nhé.'); }).then(function (j) {
      return (j.matches || []).filter(function (m) { return m.length > 0; }).map(function (m) {
        /* mở rộng ra cả từ: "do" trong "don't" → "don't" */
        var i = m.offset, k = i + m.length, d = m.replacements && m.replacements[0] ? m.replacements[0].value : '', chu = /[A-Za-z'’]/, a = i, b = k;
        if (/[A-Za-z]/.test(txt[i])) while (a > 0 && chu.test(txt[a - 1])) a--; if (/[A-Za-z]/.test(txt[k - 1])) while (b < txt.length && chu.test(txt[b])) b++;
        if (a < i || b > k) m.replacements = m.replacements.map(function (r) { return { value: txt.slice(a, i) + r.value + txt.slice(k, b) }; });   /* gợi ý khác cũng ra cả từ */
        return { i: a, s: txt.slice(a, b), d: d ? txt.slice(a, i) + d + txt.slice(k, b) : '', g: ltGiai(m), t: m.rule && m.rule.category && m.rule.category.id === 'TYPOS' };
      }).filter(function (l) { return !(l.t && /^[A-Z]/.test(l.s) && bo[boDau(l.s)]) && (l.d || !l.t); })
        .map(function (l) { return { i: l.i, s: l.s, d: l.d || l.s, g: l.g }; });
    });
  }
  /* viet.js ghi thêm ở đầu phần đề: "[Lần 1: 4 từ, 10:02 ngày 30/12]" (lần đầu nộp quá ngắn) và "[Planning: Verbs: a | b | c / Place: … / Feeling: a | c]" */
  function tachDe(s) {
    var o = { de: String(s || ''), l1: null, pl: '' }, m = o.de.match(/^\s*\[Lần 1: (\d+) từ, ([^\]]+)\]\n?/); if (m) { o.l1 = { tu: +m[1], at: m[2] }; o.de = o.de.slice(m[0].length); }
    m = o.de.match(/^\s*\[Planning: ([^\]]+)\]\n?/); if (m) { o.pl = m[1]; o.de = o.de.slice(m[0].length); } return o;
  }
  function vePlan(s) {
    var R = s.split(' / ').map(function (r) { var k = r.indexOf(': '); return [r.slice(0, k), r.slice(k + 2).split(' | ')]; });
    return el('table', { class: 'bv-pl', lang: 'en' }, [el('tr', {}, [el('th', {}, '')].concat(R.map(function (r) { return el('th', {}, r[0]); })))].concat([0, 1, 2].map(function (n) {
      return el('tr', {}, [el('th', {}, 'Picture ' + (n + 1))].concat(R.map(function (r) { var c = r[1].length === 2 ? [r[1][0], '–', r[1][1]] : r[1]; return el('td', {}, c[n] || '–'); }))); })));
  }
  function laStory(x) { var t = PKViet.tenBai(x.bai), d = tachDe(x.de).de; if (/three pictures/i.test(d) || /Part 7/i.test(t)) return true; return !/e-?mail/i.test(t) && /\bstory\b/i.test(t + ' ' + d); }

  /* ảnh của đề: đọc lại từ chính trang bài (cùng web). Bài thường: ảnh trong trang. Cambridge: ảnh nằm trong kho đã khoá, mở bằng khoá có sẵn trong trang đó */
  var KHO = ['https://anhngupeekaboo.com/tailieu/cambridge/', 'https://anhngupeekaboo.github.io/kho/'], nhoTranh = {};
  function b64(s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }
  function moKho(goc) {   /* → hàm raw(tên file) */
    return Promise.all([fetch(goc).then(function (r) { return r.text(); }), fetch(goc + 'vault.json').then(function (r) { return r.json(); })]).then(function (a) {
      var pw = (a[0].match(/EX\.app\(\{[^)]*pw:'([^']+)'/) || [])[1], M = a[1], lv = goc.match(/\/cambridge\/([^\/]+)\/$/)[1]; if (!pw) throw 0;
      return crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']).then(function (b) { return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(M.salt), iterations: M.iter, hash: 'SHA-256' }, b, { name: 'AES-GCM', length: 256 }, false, ['decrypt']); }).then(function (k) {
        return function (ten) {
          var f = 'v/' + (M.files[ten] || ten) + '.bin', U = KHO.map(function (g) { return g + lv + '/' + f; }).concat(goc + f);
          return U.reduce(function (p, u) { return p.catch(function () { return fetch(u, { credentials: 'omit' }).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (d) { d = new Uint8Array(d); return crypto.subtle.decrypt({ name: 'AES-GCM', iv: d.slice(0, 12) }, k, d.slice(12)); }); }); }, Promise.reject());
        };
      });
    });
  }
  function tranhKho(u) {
    var p = u.hash.replace(/^#\/?/, '').split('/'), doc = function (d) { return JSON.parse(new TextDecoder().decode(d)); }, goc = u.origin + u.pathname.replace(/index\.html$/, '');
    if (p[0] !== 't') return Promise.resolve([]);
    return moKho(goc).then(function (raw) {
      return raw('index.json').then(function (d) { return raw(doc(d).tests.filter(function (t) { return t.id === p[1]; })[0].file); }).then(function (d) {
        var T = doc(d), L = [], n = /^w(\d+)$/.exec(p[4] || ''); T.papers.forEach(function (g) { g.parts.forEach(function (x) { if (p[2] === 'p' ? x.code === p[3] : g.code === p[3] && x.type === 'write') L.push(x); }); });
        var x = p[2] === 'p' ? L[0] : L[n ? n[1] - 1 : 0], a = x ? (x.images || x.imgs || []) : [];
        return Promise.all(a.map(function (s) { return raw(s).then(function (b) { return URL.createObjectURL(new Blob([b], { type: /png$/i.test(s) ? 'image/png' : /webp$/i.test(s) ? 'image/webp' : 'image/jpeg' })); }); }));
      });
    });
  }
  function tranh(url) {
    var u; try { u = new URL(url); } catch (e) { return Promise.resolve([]); }
    if (u.origin !== location.origin && !/^https:\/\/anhngupeekaboo\.github\.io$/.test(u.origin)) return Promise.resolve([]);
    if (u.origin !== location.origin) u = new URL(u.pathname + u.hash, location.origin);
    var k = u.pathname + u.hash; return nhoTranh[k] || (nhoTranh[k] = (/\/cambridge\/[^\/]+\/(index\.html)?$/.test(u.pathname) ? tranhKho(u) : fetch(u.pathname).then(function (r) { if (!r.ok) throw 0; return r.text(); }).then(function (h) {
      var D = new DOMParser().parseFromString(h, 'text/html'), ta = D.querySelector('main textarea, .page textarea, textarea'); if (!ta) return [];
      var lay = function (g) { return [].filter.call(g.querySelectorAll('img[src]'), function (i) { return !/boo\/|logo|^data:/.test(i.getAttribute('src')) && i.compareDocumentPosition(ta) & 4; }).map(function (i) { return new URL(i.getAttribute('src'), location.origin + u.pathname).href; }); };
      var c = ta.closest('section,.card'), a = c ? lay(c) : []; return a.length ? a : lay(D.querySelector('main') || D.body);
    })).catch(function (e) { delete nhoTranh[k]; throw e; }));
  }

  /* 💬 câu nhắn mẫu cho bài story: [tên ngắn, câu gửi học sinh, còn thiếu trong bài?]. Web đánh dấu sẵn điều bài chưa có, giáo viên bỏ hoặc chọn thêm */
  function than0(t) { var a = t.trim().split(/\n+/); return coTua(t) ? a.slice(1).join(' ') : a.join(' '); }
  function coTua(t) { var a = t.trim().split(/\n+/); return a.length > 1 && a[0].split(/\s+/).length <= 8 && !/[.!?]$/.test(a[0].trim()); }
  function dem2(t, re) { var m = {}; (t.toLowerCase().match(re) || []).forEach(function (w) { m[w] = 1; }); return Object.keys(m).length; }
  var MAU = [
    ['Đặt tiêu đề', 'Viết xong, em đặt tiêu đề cho câu chuyện.', function (t) { return !coTua(t); }],
    ['Câu đầu tả bối cảnh', 'Câu đầu tả bối cảnh, dùng thì quá khứ tiếp diễn: S + was/were + V-ing. Ví dụ: Tom was playing in the park.', function (t) { return !/\b(was|were)(n[’']t)?\s+(\w+\s+)?(?!(?:morning|evening|something|nothing|anything|everything|interesting|boring|exciting|amazing|surprising|king|ring|spring|string|thing|building|wedding|ceiling)\b)\w+ing\b/i.test(than0(t).split(/[.!?]/)[0]); }],
    ['Đặt tên nhân vật chính', 'Em đặt tên cho nhân vật chính, ví dụ Tom, Anna.', function (t) { return !/[a-z,]\s+(?!(?:I|English|Vietnam|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December)\b)[A-Z][a-z]+/.test(than0(t)) && !/(^|[.!?]\s+)(?!(?:The|They|Then|There|This|That|He|She|It|We|One|Once|Last|First|Finally|Suddenly|After|Before|When|While|But|And|So|In|On|At|My|His|Her|Their|Yesterday|Next|Later|Now|You|Some|All|A|An)\b)[A-Z][a-z]+\s+(was|were|is|and|had|went|saw|wanted|\w+ed)\b/.test(than0(t)); }],
    ['First, Then, Next, Finally, Suddenly', 'Em dùng First, Then, Next, Finally để kể theo thứ tự, dùng Suddenly khi có chuyện bất ngờ.', function (t) { return dem2(t, /\b(first|then|next|after that|suddenly|finally|in the end)\b/g) < 2; }],
    ['and, but, or', 'Em dùng từ nối and, but, or để nối ý.', function (t) { return dem2(t, /\b(and|but|or|so|because)\b/g) < 2; }],
    ['while, when', 'Em dùng while, when khi có 2 hành động. Ví dụ: Tom was playing when it started to rain.', function (t) { return !/\b(while|when)\b/i.test(t); }],
    ['Kiểm tra độ chính xác', 'Em kiểm tra lại động từ, chính tả, dấu câu trước khi nộp bài nhé.', function () { return true; }]
  ];
  function nhanMau(x, nx) {
    var chon = MAU.map(function (m) { return x.txt.trim() ? m[2](x.txt) : false; }), xem = el('div', { class: 'bv-tn' }), o = el('div', { class: 'bv-r', style: 'margin-top:8px' });
    function tin() { var a = MAU.filter(function (m, i) { return chon[i]; }).map(function (m) { return '- ' + m[1]; }); return a.length ? 'Chào ' + (x.nick || x.ten.split(' ').pop()) + ', để câu chuyện hay hơn, em nhớ nhé:\n' + a.join('\n') : ''; }
    function ve() { xem.textContent = tin() || 'Chọn ít nhất một ý ở trên.'; them.disabled = chep.disabled = !tin(); }
    MAU.forEach(function (m, i) { var b = el('button', { type: 'button', class: 'bv-b bv-m', 'aria-pressed': String(chon[i]), onclick: function () { chon[i] = !chon[i]; b.setAttribute('aria-pressed', String(chon[i])); ve(); } }, m[0]); o.append(b); });
    var them = el('button', { type: 'button', class: 'bv-b', onclick: function () { var t = tin(), c = nx.value.trim(); if (c.indexOf(t) >= 0) return; nx.value = (c ? c + '\n' : '') + t; if (nx.value.length > 1500) nx.value = nx.value.slice(0, 1500); nx.style.height = 'auto'; nx.style.height = nx.scrollHeight + 6 + 'px'; } }, 'Thêm vào nhận xét'), chep = el('button', { type: 'button', class: 'bv-b', onclick: function () { copy(tin(), this); } }, 'Copy tin nhắn');
    ve(); return el('div', { class: 'bv-s' }, [el('b', {}, 'Mẫu tin nhắn cho bài story'), el('small', {}, x.txt.trim() ? 'Đã chọn sẵn những ý bài này còn thiếu. Bấm để bỏ hoặc chọn thêm.' : 'Bấm để chọn ý cần nhắn.'), o, xem, el('div', { class: 'bv-r', style: 'margin-top:4px' }, [them, chep])]);
  }

  /* bài sau khi sửa, kèm vị trí từng chỗ sửa trong bài mới: để kiểm tra chữ giáo viên sửa có đúng không */
  function daSua(txt, loi) {
    var o = '', p = 0, v = []; loi.forEach(function (l) { o += txt.slice(p, l.i); v.push([o.length, o.length + l.d.length, l]); o += l.d; p = l.i + l.s.length; });
    return { txt: o + txt.slice(p), v: v };
  }

  function taiAnh(s, ten) {
    if (window.PKPrintLock && PKPrintLock.gv()) return PKPrintLock.nhac();   /* giáo viên chỉ xem */
    var b = atob(s.split(',')[1]), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
    var f = new File([a], ten, { type: 'image/jpeg' });
    if (matchMedia('(pointer:coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) { navigator.share({ files: [f] }).catch(function () {}); return; }
    var u = URL.createObjectURL(f), l = el('a', { href: u, download: ten }); document.body.append(l); l.click(); l.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 6e4);
  }

  function mount(root, o) {
    addCss(); var DS = null, loc = 'c', gv = '', lop = '', moId = o.mo || ''; root.textContent = ''; var W = el('div', { class: 'bv' }, el('p', { role: 'status' }, 'Đang tải bài viết…')); root.append(W);
    function tai() { return gui(o, { type: 'bv_ds' }).then(function (j) { DS = j.items; dem(); if (moId) { var x = DS.filter(function (y) { return y.id === moId; })[0]; moId = ''; if (x) return chua(x); } ds(); }).catch(function (e) { W.textContent = ''; W.append(el('h2', {}, 'Bài viết của học sinh'), el('p', { class: 'bv-er', role: 'alert' }, e.message)); }); }
    function dem() { if (o.onDem) o.onDem(DS.filter(function (x) { return loaiCua(x) === 'c'; }).length); }
    function thay(x) { DS = DS.map(function (y) { return y.id === x.id ? x : y; }); dem(); }
    function chon(ten, a, v, fn) { var s = el('select', { 'aria-label': ten }, [el('option', { value: '' }, ten)].concat(a.map(function (t) { return el('option', { value: t }, t); }))); s.value = v; s.onchange = function () { fn(s.value); ds(); }; return s; }
    function duy(k, A) { var m = {}; A.forEach(function (x) { if (x[k]) m[x[k]] = 1; }); return Object.keys(m).sort(); }
    function ds() {
      W.textContent = ''; var L = DS.filter(function (x) { return (!gv || x.gv === gv) && (!lop || x.lop === lop); }), T = { c: 'Chưa chữa', l: 'Chờ sửa trên lớp', x: 'Đã chữa' }, gvs = duy('gv', DS);
      W.append(el('h2', {}, 'Bài viết của học sinh'), el('div', { class: 'bv-n', role: 'group', 'aria-label': 'Lọc bài' }, ['c', 'l', 'x'].map(function (k) {
        return el('button', { type: 'button', 'aria-pressed': String(loc === k), onclick: function () { loc = k; ds(); } }, [el('b', {}, String(L.filter(function (x) { return loaiCua(x) === k; }).length)), T[k]]); })));
      var f = el('div', { class: 'bv-f' }); if (gvs.length > 1) f.append(chon('Mọi giáo viên', gvs, gv, function (v) { gv = v; lop = ''; })); f.append(chon('Mọi lớp', duy('lop', DS.filter(function (x) { return !gv || x.gv === gv; })), lop, function (v) { lop = v; })); W.append(f);
      var a = L.filter(function (x) { return loaiCua(x) === loc; });
      if (!a.length) { W.append(el('p', {}, loc === 'c' ? 'Không còn bài nào chờ chữa.' : loc === 'l' ? 'Chưa có bài nào chờ sửa trên lớp.' : 'Chưa có bài nào được chữa trong 60 ngày qua.')); return; }
      W.append(el('div', { class: 'bv-l' }, a.map(function (x) {
        var tt = x.xong ? [el('p', { class: 'bv-x' }, 'Đã chữa: ' + x.cach), el('small', {}, x.ngSua + ', ' + luc(x.xong) + (x.xem ? '. Học sinh đã xem.' : '. Học sinh chưa xem.'))]
          : x.cach ? [el('p', { class: 'bv-w' }, x.cach), el('small', {}, x.ngChon + ' chọn lúc ' + luc(x.luc))] : [el('p', { class: 'bv-d' }, 'Chưa chọn cách sửa'), el('small', {}, cho(x))];
        var l1 = tachDe(x.de).l1; if (l1) tt.push(el('p', { class: 'bv-d' }, '⚠ Lần 1 chỉ ' + l1.tu + ' từ'));
        if (x.note) tt.push(el('p', {}, 'Ghi chú: ' + x.note));
        return el('div', { class: 'bv-i' }, [el('div', {}, [el('h3', {}, be(x)), el('p', {}, PKViet.tenBai(x.bai)), el('small', {}, ['Lớp ' + x.lop, x.gv, 'nộp ' + luc(x.at), x.txt.trim() ? x.tu + ' từ' : '', x.nBe ? x.nBe + ' ảnh' : ''].filter(Boolean).join(' · '))]), el('div', {}, tt),
          el('button', { type: 'button', class: 'bv-b' + (x.xong ? '' : ' y'), onclick: function () { chua(x); } }, x.xong ? 'Xem bài chữa' : 'Mở bài')]);
      })));
    }

    function chua(x) {
      var cach = x.cach === 'Sửa trên lớp' ? 'lop' : x.cach ? 'ngay' : '', loi = x.loi.map(function (l) { return { i: l.i, s: l.s, d: l.d, g: l.g }; }), a = -1, b = -1, ban = false, coChu = !!x.txt.trim(), anh = [];
      W.textContent = ''; scrollTo(0, 0);
      var tx = el('div', { class: 'bv-tx', lang: 'en' }), sua = el('div'), dsL = el('div'), nhac = el('div'), err = el('p', { class: 'bv-er', role: 'alert' }), ok = el('p', { class: 'bv-ok', role: 'status' }), than = el('div');
      var tu = [], re = /\S+/g, m; while ((m = re.exec(x.txt))) { var t = m[0], d0 = t.match(/^[("'“‘\[]*/)[0].length, d1 = t.slice(d0).match(/[)"'”’\],.!?;:]*$/)[0].length; if (d0 + d1 >= t.length) { d0 = d1 = 0; } tu.push([m.index + d0, m.index + t.length - d1]); }
      function veBai() {
        tx.textContent = ''; var p = 0;
        tu.forEach(function (w, n) {
          tx.append(x.txt.slice(p, w[0])); p = w[1];
          var co = loi.filter(function (l) { return l.i < w[1] && l.i + l.s.length > w[0]; })[0], s = el('span', { class: a >= 0 && n >= a && n <= b ? 'ch' : co ? 'lo' : null, tabindex: '0', role: 'button' }, x.txt.slice(w[0], w[1]));
          s.onclick = function () { if (co) { mo(co); return; } if (a < 0) a = b = n; else if (n < a) a = n; else if (n > b) b = n; else a = b = n; mo(null); };
          s.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); s.onclick(); } }; tx.append(s);
        });
        tx.append(x.txt.slice(p));
      }
      /* ô sửa: chữ đang chọn (chạm thêm từ để chọn cả cụm) hoặc lỗi đã đánh dấu */
      function mo(co) {
        if (co) a = b = -1; veBai(); sua.textContent = ''; var i = co ? co.i : tu[a][0], s = co ? co.s : x.txt.slice(i, tu[b][1]);
        var d = el('input', { lang: 'en', value: co ? co.d : s, maxlength: '300' }), g = el('input', { value: co ? co.g : '', maxlength: '300', placeholder: 'Ví dụ: có yesterday nên dùng quá khứ' });
        var xong = function () { a = b = -1; sua.textContent = ''; veBai(); veLoi(); };
        sua.append(el('div', { class: 'bv-s' }, [el('p', {}, ['Đang sửa: ', el('b', { lang: 'en' }, s)]), el('label', {}, ['Sửa thành (để trống nếu bỏ chữ này)', d]), el('label', {}, ['Giải thích cho học sinh', g]), el('div', { class: 'bv-r', style: 'margin:0' }, [
          el('button', { type: 'button', class: 'bv-b y', onclick: function () { if (d.value.trim() === s && !g.value.trim()) { d.focus(); return; } loi = loi.filter(function (l) { return l !== co && !(l.i < i + s.length && l.i + l.s.length > i); }); loi.push({ i: i, s: s, d: d.value.trim(), g: g.value.trim() }); loi.sort(function (p, q) { return p.i - q.i; }); xong(); } }, 'Lưu lỗi này'),
          co ? el('button', { type: 'button', class: 'bv-b', onclick: function () { loi = loi.filter(function (l) { return l !== co; }); xong(); } }, 'Bỏ lỗi này') : null, el('button', { type: 'button', class: 'bv-b', onclick: xong }, 'Đóng')])]));
      }
      function veLoi() {
        nhac.textContent = ''; dsL.textContent = ''; dsL.append(el('p', {}, el('b', {}, loi.length ? 'Đã đánh dấu ' + loi.length + ' lỗi' : 'Chưa có lỗi nào được đánh dấu')));
        loi.forEach(function (l) { dsL.append(el('div', { class: 'bv-e' }, [el('div', {}, [el('del', { lang: 'en' }, l.s), l.d ? ' → ' : '', l.d ? el('ins', { lang: 'en' }, l.d) : null, l.g ? el('div', {}, el('small', {}, l.g)) : null]), el('button', { type: 'button', onclick: function () { mo(l); sua.scrollIntoView({ block: 'center' }); } }, 'Sửa')])); });
      }
      function timLoi() {
        var t = this; t.disabled = true; t.textContent = 'Đang tìm lỗi…'; err.textContent = ok.textContent = '';
        ltTim(x.txt, x.ten + ' ' + x.nick + ' ' + D.de).then(function (a) {
          var moi = a.filter(function (l) { return !loi.some(function (k) { return k.i < l.i + l.s.length && k.i + k.s.length > l.i; }); });
          loi = loi.concat(moi).sort(function (p, q) { return p.i - q.i; }); veBai(); veLoi();
          ok.textContent = moi.length ? 'Web tìm thêm ' + moi.length + ' lỗi. Giáo viên đọc lại từng lỗi giúp mình nhé.' : 'Web không thấy thêm lỗi nào. Giáo viên đọc lại bài giúp mình nhé.';
        }).catch(function (e) { err.textContent = e.message; }).then(function () { t.disabled = false; t.textContent = 'Tìm lỗi'; });
      }
      /* kiểm tra bài sau khi sửa: chỗ nào vẫn còn lỗi thì nhắc, giáo viên quyết định */
      function kiemTra() {
        var S = daSua(x.txt, loi); if (!loi.length) return Promise.resolve([]);
        return ltTim(S.txt, x.ten + ' ' + x.nick + ' ' + D.de).then(function (a) { return a.map(function (m) { var v = S.v.filter(function (k) { return k[2].d && m.i < k[1] && m.i + m.s.length > k[0]; })[0]; return v ? { l: v[2], m: m } : null; }).filter(function (k) { return k && k.l.d !== k.m.d; }); }, function () { return []; });
      }
      function nhacLai(a) {
        nhac.textContent = ''; if (!a.length) return;
        nhac.append(el('div', { class: 'bv-s', style: 'background:#FFF1D6;border:2px solid #F0A92C' }, [el('b', {}, 'Nên xem lại trước khi gửi')].concat(a.map(function (k) {
          return el('p', {}, ['Chỗ sửa ', el('b', { lang: 'en' }, k.l.s + ' → ' + k.l.d), ' có thể chưa đúng.', k.m.d ? ' Gợi ý: ' : '', k.m.d ? el('b', { lang: 'en' }, k.m.d) : null, '. ', el('button', { type: 'button', class: 'bv-lk', onclick: function () { mo(k.l); sua.scrollIntoView({ block: 'center' }); } }, 'Sửa lại')]);
        }), [el('p', {}, el('small', {}, 'Nếu giáo viên thấy đã đúng thì bấm gửi lần nữa.'))])));
        nhac.scrollIntoView({ block: 'center' });
      }
      function luu(b, bam) { if (ban) return; ban = true; var cu = bam.textContent; bam.disabled = true; bam.textContent = 'Đang lưu…'; err.textContent = ok.textContent = ''; b.type = 'bv_luu'; b.id = x.id;
        return gui(o, b).then(function (j) { ban = false; x = j.item; thay(x); return x; }).catch(function (e) { ban = false; bam.disabled = false; bam.textContent = cu; err.textContent = e.message; }); }
      var nutC = {}, nx = el('textarea', { maxlength: '1500', placeholder: 'Viết lời khen và điều học sinh cần nhớ' }), note = el('input', { maxlength: '500', placeholder: 'Ví dụ: sửa chung cả lớp vào buổi 26/12' }); nx.value = x.nx; note.value = x.note;
      function chonCach(k) { return el('button', { type: 'button', class: 'bv-b', 'aria-pressed': String(cach === k), onclick: function () { var t = this; if (cach === k) return; luu({ cach: k, note: note.value }, t).then(function (r) { if (r) { chua(r); } }); } }, k === 'ngay' ? 'Sửa ngay' : 'Sửa trên lớp'); }
      W.append(el('button', { type: 'button', class: 'bv-b', onclick: ds }, '← Danh sách bài'), el('div', { style: 'margin-top:12px' }, [el('h2', { style: 'margin:0' }, be(x)), el('p', {}, PKViet.tenBai(x.bai)), el('small', {}, ['Lớp ' + x.lop, x.gv, 'nộp ' + luc(x.at), x.txt.trim() ? x.tu + ' từ' : '', x.nBe ? x.nBe + ' ảnh' : ''].filter(Boolean).join(' · '))]),
        el('div', { class: 'bv-r' }, [nutC.ngay = chonCach('ngay'), nutC.lop = chonCach('lop')]));
      if (x.cach) W.append(el('p', {}, el('small', {}, x.ngChon + ' chọn "' + x.cach + '" lúc ' + luc(x.luc) + (x.xong ? '. ' + x.ngSua + ' chữa xong lúc ' + luc(x.xong) + '.' : '.'))));
      W.append(err, ok, than);
      var D = tachDe(x.de), trai = el('div', { class: 'bv-c' }), oTranh = el('div');
      if (D.l1) trai.append(el('p', { class: 'bv-cb', role: 'note' }, '⚠ Lần 1 (' + D.l1.at + ') học sinh chỉ viết ' + D.l1.tu + ' từ, lần này ' + x.tu + ' từ. Giáo viên hỏi lại học sinh vài câu về bài này nhé.'));
      if (x.url) { trai.append(oTranh); tranh(x.url).then(function (a) { if (a.length) oTranh.append(el('h3', {}, 'Ảnh đề bài'), el('div', { class: 'bv-an' + (a.length === 1 ? ' mot' : '') }, a.map(function (s, i) { return el('a', { href: s, target: '_blank', rel: 'noopener', title: 'Mở ảnh lớn' }, el('img', { src: s, alt: 'Ảnh đề bài ' + (i + 1) })); }))); }, function () { if (laStory(x)) oTranh.append(el('p', {}, ['Chưa tải được ảnh đề bài. ', el('a', { href: x.url, target: '_blank', rel: 'noopener' }, 'Mở đề bài')])); }); }
      if (D.pl) trai.append(vePlan(D.pl));
      trai.append(el('h3', {}, 'Bài của học sinh')); var phai = el('div', { class: 'bv-c' });
      /* ảnh bài làm: tải về máy (điện thoại: mở bảng chia sẻ để lưu vào Ảnh), sửa bằng app quen dùng rồi up lại */
      if (x.nBe) trai.append(PKViet.hienAnh(o.EP, x.id, 'be', x.nBe, function (s, k) { return el('div', { class: 'bv-r', style: 'margin:8px 0 12px' }, el('button', { type: 'button', class: 'bv-b', onclick: function () { taiAnh(s, [x.lop, x.nick || x.ten, k + 1].join(' - ') + '.jpg'); } }, 'Tải ảnh về để sửa')); }));
      if (cach && coChu) { trai.append(el('small', {}, 'Chạm vào chữ sai để sửa. Chạm thêm chữ bên cạnh để chọn cả cụm.'), el('div', { class: 'bv-r' }, [el('button', { type: 'button', class: 'bv-b y', onclick: timLoi }, 'Tìm lỗi'), el('small', {}, ['Tìm lỗi bằng ', el('a', { href: 'https://languagetool.org', target: '_blank' }, 'LanguageTool')])]), tx, sua, dsL); veBai(); veLoi(); }
      else if (coChu) trai.append(el('div', { class: 'bv-tx', lang: 'en', style: 'line-height:1.6' }, x.txt));
      if (!cach) trai.append(el('p', {}, 'Chọn "Sửa ngay" hoặc "Sửa trên lớp" ở trên để bắt đầu chữa.'));
      if (D.de.trim()) trai.append(el('details', {}, [el('summary', { style: 'cursor:pointer;font-weight:800;color:#33479C' }, 'Xem đề bài'), el('p', { class: 'bv-de' }, D.de)]));
      if (cach) {
        if (cach === 'lop') phai.append(el('label', {}, ['Ghi chú sửa trên lớp', note]), el('div', { class: 'bv-r', style: 'margin:8px 0 14px' }, el('button', { type: 'button', class: 'bv-b', onclick: function () { var t = this; luu({ cach: 'lop', note: note.value }, t).then(function (r) { if (r) { t.disabled = false; t.textContent = 'Lưu ghi chú'; ok.textContent = 'Đã lưu ghi chú.'; } }); } }, 'Lưu ghi chú')));
        phai.append(el('label', {}, ['Nhận xét cho học sinh' + (cach === 'lop' ? ' (không bắt buộc)' : ''), nx])); if (laStory(x)) phai.append(nhanMau(x, nx));
        var CA = PKViet.chonAnh(anh, 'Up ảnh đã sửa', 'bv-b', function () {}, function (t) { err.textContent = t; });
        phai.append(el('div', { style: 'margin-top:14px' }, [el('b', {}, 'Ảnh đã sửa cho học sinh'), el('div', { class: 'bv-r', style: 'margin-top:6px' }, [CA.nut, el('small', {}, x.nGv ? 'Up ảnh mới thì thay ảnh cũ.' : 'Không bắt buộc, tối đa 3 ảnh.')]), CA.chon, CA.o]));
        if (x.nGv) phai.append(PKViet.hienAnh(o.EP, x.id, 'gv', x.nGv));
        phai.append(nhac, el('div', { class: 'bv-r' }, el('button', { type: 'button', class: 'bv-b y', onclick: function () { var t = this; if (sua.firstChild) { err.textContent = 'Còn một chỗ đang sửa. Bấm "Lưu lỗi này" hoặc "Đóng" trước nhé.'; sua.scrollIntoView({ block: 'center' }); return; }
          var gui1 = function () { luu({ cach: cach, note: note.value, xong: 1, loi: loi, nx: nx.value, anh: anh }, t).then(function (r) { if (r) { if (anh.length) PKViet.quen(x.id); chua(r); } }); };
          if (nhac.firstChild) return gui1();   /* đã nhắc, giáo viên vẫn giữ */
          var cu = t.textContent; t.disabled = true; t.textContent = 'Đang kiểm tra…'; kiemTra().then(function (a) { t.disabled = false; t.textContent = cu; if (a.length) nhacLai(a); else gui1(); }); } }, cach === 'lop' ? 'Đã sửa trên lớp' : x.xong ? 'Gửi lại học sinh' : 'Gửi học sinh')));
      }
      if (x.xong) phai.append(el('hr', { style: 'border:0;border-top:2px solid #F2E3A6;margin:16px 0' }), el('p', { class: 'bv-ok' }, 'Học sinh xem được bài chữa khi mở lại link bài tập.' + (x.xem ? ' Đã xem lúc ' + luc(x.xem) + '.' : '')), el('div', { class: 'bv-r' }, [
        el('button', { type: 'button', class: 'bv-b', onclick: function () { copy('Bài viết "' + PKViet.tenBai(x.bai) + '" của ' + (x.nick || x.ten) + ' đã được chữa. Xem tại đây: ' + linkCua(x), this); } }, 'Copy link gửi Zalo'), el('a', { class: 'bv-b', href: linkCua(x), target: '_blank', rel: 'noopener' }, 'Xem như học sinh')]));
      than.append(cach ? el('div', { class: 'bv-g' }, [trai, phai]) : trai);
    }
    tai();
  }
  function dem(o, cb) { gui(o, { type: 'bv_ds' }).then(function (j) { cb(j.items.filter(function (x) { return loaiCua(x) === 'c'; }).length); }).catch(function () {}); }
  window.PKBV = { mount: mount, dem: dem };
})();
