/* 📝 Mẫu nhận xét cho bài Writing story (KET Part 7, Flyers Part 7), soạn theo cách Ms. Giang nhận xét: điểm mạnh, cần sửa, nâng cấp.
   PKNX.soan(txt, loi, { muc: 'ket' | 'fly', pl }) → [{ k, ten, y: [[câu, chọn sẵn 1/0]] }]; PKNX.hop({ x, D, loi, vao }): khung cho office/baiviet.js.
   Đọc bài bằng luật có sẵn (không gửi bài đi đâu), không xem được tranh: ý nào cần nhìn tranh thì để giáo viên tự chọn. */
(function () {
  var el = function (t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (x.slice(0, 2) === 'on') e[x] = a[x]; else if (a[x] != null) e.setAttribute(x, a[x]); [].concat(k == null ? [] : k).forEach(function (c) { if (c != null) e.append(c); }); return e; };
  /* nguyên mẫu: quá khứ (các động từ hay gặp trong bài kể chuyện) */
  var QK = {}; ('go:went see:saw take:took eat:ate have:had find:found give:gave get:got come:came run:ran buy:bought bring:brought make:made meet:met sit:sat put:put cut:cut feel:felt fall:fell ride:rode drink:drank swim:swam think:thought tell:told say:said know:knew leave:left hear:heard teach:taught sleep:slept break:broke catch:caught wear:wore write:wrote read:read begin:began win:won lose:lost hurt:hurt draw:drew drive:drove fly:flew hold:held keep:kept send:sent sing:sang speak:spoke spend:spent stand:stood ' +
    'play:played walk:walked open:opened look:looked cook:cooked help:helped want:wanted start:started stop:stopped wave:waved visit:visited watch:watched pick:picked clean:cleaned check:checked rain:rained enjoy:enjoyed decide:decided carry:carried cry:cried ask:asked call:called laugh:laughed smile:smiled hug:hugged finish:finished arrive:arrived wash:washed climb:climbed jump:jumped talk:talked travel:travelled like:liked love:loved live:lived need:needed show:showed').split(' ').forEach(function (p) { p = p.split(':'); QK[p[0]] = p[1]; });
  var NM = {}; Object.keys(QK).forEach(function (k) { if (QK[k] !== k) NM[QK[k]] = k; });
  var TT = 'happy excited sad tired bored worried scared surprised angry afraid proud pleased nervous'.split(' '), ING = { exciting: 'excited', exiting: 'excited', boring: 'bored', interesting: 'interested', tiring: 'tired', surprising: 'surprised' };
  var NOI = ['first', 'then', 'next', 'after that', 'later', 'suddenly', 'finally', 'in the end'];
  var KHONG = 'I English Vietnam Monday Tuesday Wednesday Thursday Friday Saturday Sunday January February March April May June July August September October November December Mom Mommy Mum Mummy Mother Dad Daddy Father Grandma Grandpa Mr Mrs Miss Ms The They Then There This That These He She It We You One Once Last First Finally Suddenly After Before When While But And So In On At My His Her Their Our Yesterday Next Later Now Some All A An To As Because If What Who Where How Why Yes No Not Today Tomorrow Fortunately Unfortunately Luckily Happily Every Everyone Eventually However Day Picnic Rainy Fun Busy End Story Dog Cat'.split(' ');
  var NU = ' anna mary lucy helen sarah jenny emma lily linda lisa kate jane sue alice amy marcy daisy betty grace holly katy maria nancy sally vicky zoe rose julia ', NAM = ' tom tony peter harry david john jack jim ben sam nick bill bob mark marcus adam alex charlie dan fred george paul mike michael robert theo hugo max leo ';
  function hoa(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function duy(a) { return a.filter(function (x, i) { return x && a.indexOf(x) === i; }); }
  function tim(t, re) { var a = [], m; while ((m = re.exec(t))) { a.push(m); if (!m[0]) re.lastIndex++; } return a; }
  function tua(t) { var a = t.trim().split(/\n+/); return a.length > 1 && a[0].trim().split(/\s+/).length <= 8 && !/[.!?,]$/.test(a[0].trim()) ? a[0].trim() : ''; }
  function than(t) { var a = t.trim().split(/\n+/); return (tua(t) ? a.slice(1) : a).join(' ').replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim(); }

  function doc(txt, loi) {
    var T = than(txt), L = T.toLowerCase(), o = { tua: tua(txt), tu: (txt.match(/\S+/g) || []).length, T: T };
    /* tên nhân vật: chữ viết hoa không phải từ thường; cả tên quen viết thường (tom → Tom) */
    var dem = {}; tim(T, /(^|[^A-Za-z'])([A-Z][a-z]+)(?='s\b|[^A-Za-z']|$)/g).forEach(function (m) {
      var w = m[2], dau = !T.slice(0, m.index).trim() || /[.!?]\s*$/.test(T.slice(0, m.index + m[1].length)), k = ' ' + w.toLowerCase() + ' ';
      if (KHONG.indexOf(w) >= 0 || QK[w.toLowerCase()]) return; if (dau && NU.indexOf(k) < 0 && NAM.indexOf(k) < 0 && !/^('s|\s+(and [A-Z]|was|were|is|had|went|\w+ed\b))/.test(T.slice(m.index + m[0].length))) return; dem[w] = (dem[w] || 0) + 1; });
    var thuong = duy(tim(T, /\b[a-z]+\b/g).map(function (m) { return NU.indexOf(' ' + m[0] + ' ') >= 0 && m[0] !== 'rose' || NAM.indexOf(' ' + m[0] + ' ') >= 0 && !/^(mark|bill)$/.test(m[0]) ? m[0] : ''; }));
    thuong.forEach(function (w) { dem[hoa(w)] = (dem[hoa(w)] || 0) + 1; }); o.tenThuong = thuong.map(hoa);
    o.ten = Object.keys(dem).sort(function (a, b) { return T.toLowerCase().indexOf(a.toLowerCase()) - T.toLowerCase().indexOf(b.toLowerCase()); }); o.demTen = dem;
    var c1 = T.split(/[.!?]/)[0]; o.moDau = (c1.match(/^(yesterday( morning| afternoon| evening)?|one (\w+day|day|morning|afternoon|evening)|last \w+|on \w+day( \w+)?|in the (morning|afternoon|evening))\b/i) || [])[0] || ''; o.cau1 = c1;
    var laQKTD = /\b(?:was|were) (?!(?:morning|evening|something|nothing|anything|everything|interesting|boring|exciting|exiting|amazing|surprising|tiring|king|ring|spring|string|thing|building|wedding|ceiling|going to)\b)\w+ing\b/i; o.qktd = (T.match(laQKTD) || [])[0] || '';
    o.noi = NOI.filter(function (w) { return new RegExp('\\b' + w + '\\b').test(L); }); o.lien = ['and', 'but', 'so', 'because', 'or'].filter(function (w) { return w === 'so' ? /[,a-z] so (?!\w+(ing|ed)?\b[.,!]|happy|excited|exiting|exciting|sad|tired|much|many|fun|bad|good|nice)\w/.test(L) : new RegExp('\\b' + w + '\\b').test(L); });
    o.khi = ['when', 'while'].filter(function (w) { return new RegExp('\\b' + w + '\\b').test(L); });
    o.cam = TT.filter(function (w) { return new RegExp('\\b' + w + '\\b').test(L); });
    var qk = []; tim(L, /\b[a-z]+\b/g).forEach(function (m) { var w = m[0]; if ((NM[w] || Object.keys(QK).some(function (k) { return QK[k] === w; })) && !/\bto $/.test(L.slice(0, m.index)) && !(w === 'found' && /\blost and $/.test(L.slice(0, m.index))) && !/^(read|put|cut|hurt)$/.test(w)) qk.push(w); }); o.qk = duy(qk);
    /* hiện tại lẫn trong bài kể: chỉ bắt khi đứng ngay sau chủ ngữ hoặc "and", bỏ qua to go … and play, help mom cook */
    var ht = [], N = o.ten.map(function (n) { return n.toLowerCase(); }), CN = ['he', 'she', 'it', 'they', 'we', 'i', 'who', 'then', 'next', 'finally', 'suddenly', 'mom', 'mum', 'mother', 'dad', 'father', 'family', 'friend', 'friends', 'dog', 'weather', 'teacher', 'dentist', 'boy', 'girl', 'and', 'they all', 'all'].concat(N);
    tim(L, /\b([a-z]+),? ([a-z]+)\b/g); var W = L.replace(/([.!?,])/g, ' $1 ').split(/\s+/);
    W.forEach(function (w, i) {
      var g = QK[w] ? w : QK[w.replace(/s$/, '')] && /s$/.test(w) ? w.replace(/s$/, '') : QK[w.replace(/es$/, '')] && /es$/.test(w) ? w.replace(/es$/, '') : '', tr = W[i - 1] || '', tr0 = tr === ',' ? W[i - 2] || '' : tr, truoc = []; for (var j = i - 1; j >= 0 && !/^[.!?,]$/.test(W[j]); j--) truoc.unshift(W[j]);
      if (/^(is|are|am)$/.test(w)) { var sau = W[i + 1] || '', d = w === 'are' ? 'were' : 'was'; if (QK[sau] && !/^(put|cut|hurt|read|clean|open|like)$/.test(sau)) ht.push([w + ' ' + sau, d + ' ' + dangIng(sau)]); else ht.push([w, d]); return; }
      if (!g || QK[g] === w || CN.indexOf(tr0) < 0) return;
      if (truoc.some(function (v, n) { return /^(help|helps|helped|let|make|made|see|saw|watch|watched|did|didn't|do|don't|does|doesn't|can|can't|could|couldn't|will|would|must|should|to)$/.test(v) && n < truoc.length; })) return;
      if (/^(dog|friend|friends|and)$/.test(tr) && /^(walk|play|love|like|look|help|rain)$/.test(g) && /^(a|the|his|her|their)$/.test(W[i - 2] || '') && tr !== 'and' && w === g && tr !== 'friends') return;
      ht.push([w, QK[g]]);
    });
    var da = {}; o.ht = ht.filter(function (p) { return da[p[0]] ? 0 : (da[p[0]] = 1); });
    o.to = duy(tim(L, /\bto ([a-z]+)\b/g).map(function (m) { return NM[m[1]] && !/^(left|felt)$/.test(m[1]) ? m[1] : ''; })).map(function (w) { return ['to ' + w, 'to ' + NM[w]]; });
    var nguoi = '(?:he|she|they|we|i|' + (N.length ? N.join('|') : 'he') + ')'; o.ing = duy(tim(L, new RegExp('\\b' + nguoi + ' (?:was|were|is|are|felt|feels?) (?:(?:so|very|really) )?(exciting|exiting|boring|interesting|tiring|surprising)\\b', 'g')).map(function (m) { return m[1]; })).map(function (w) { return [w, ING[w]]; });
    /* hai câu nối nhau bằng dấu phẩy: ", he was" → " and he was" */
    o.phay = []; T.split(/[.!?]+/).forEach(function (c) {
      var P = c.split(/,/); for (var i = 1; i < P.length; i++) {
        var a = P[i - 1].trim(), b = P[i].trim(), wa = a.split(' '), wb = b.split(' '); if (!/^(he|she|they|it|we|the weather)\b/i.test(b) && !(N.indexOf(wb[0].toLowerCase()) >= 0 && wb.length > 2)) continue;
        if (/^(when|while|if|because|after|before|as|although)\b/i.test(a) || wa.length < 3 || /\b(when|while|because|if)\b/i.test(P.slice(0, i).join(',').split(/\b(?:and|so|but)\b/i).pop()) ) continue;
        if (!coDong(a)) continue; o.phay.push([wa.slice(-3).join(' ') + ', ' + wb.slice(0, 3).join(' '), wa.slice(-3).join(' ') + ' and ' + wb.slice(0, 3).join(' ')]);
      } });
    /* cụm hay sai */
    o.cum = []; [[/\b(go|goes|going|went|go back|went back) to (cinema|park|zoo|beach|supermarket|library|dentist|kitchen|forest)\b/g, '$1 to the $2'], [/\bgoing to picnic\b/g, 'going on a picnic'], [/\b(go|went) to picnic\b/g, '$1 on a picnic'], [/\bdidn't wet\b/g, "didn't get wet"], [/\bleft the home\b/g, 'left home'], [/\bcome back home\b(?<=(?:he|she|they|and) come back home)/g, 'came back home']].forEach(function (c) { tim(L, c[0]).forEach(function (m) { o.cum.push([m[0], m[0].replace(new RegExp(c[0].source), c[1])]); }); });
    tim(L, new RegExp('\\b(' + ['he', 'she', 'they'].concat(N).join('|') + ') ((?:so|very|really) (?:' + TT.join('|') + '))\\b', 'g')).forEach(function (m) { o.cum.push([m[0], m[1] + (m[1] === 'they' ? ' were ' : ' was ') + m[2]]); });
    var hop1 = function (c) { return c.replace(/\b(they|we) (?:was|is)\b/gi, '$1 were').replace(/\b(he|she|it) (?:were|are)\b/gi, '$1 was'); }; duy(tim(L, /\b(?:(?:they|we) was|(?:he|she|it) were)\b/g).map(function (m) { return m[0]; })).forEach(function (c) { o.cum.push([c, hop1(c)]); }); o.phay.forEach(function (p) { p[1] = hop1(p[1]); });
    o.sudden = /[a-z],? suddenly\b/.test(T) && !/[.!?]\s*suddenly/i.test(T) && !/and suddenly/i.test(T);
    o.thieuPhay = duy(tim(T, /(?:^|[.!?]\s*)(First|Next|Finally|Suddenly|Then|After that|Yesterday)\s+(?=[a-z]|[A-Z])/gi).map(function (m) { return hoa(m[1].toLowerCase()); })).filter(function (w) { return !(w === 'Yesterday' && /^yesterday (morning|afternoon|evening)/i.test(T)); });
    o.dauCach = /[,.!?][A-Za-z]/.test(txt) || /\s[,.!?](\s|$)/.test(txt); o.cham = !/[.!?]["'”’]?\s*$/.test(txt.trim());
    o.thuongDau = duy(tim(T, /(?:^|[.!?]\s*)([a-z]+)\b/g).map(function (m) { return hoa(m[1]); }));
    var g1 = o.ten[0], gt = function (n) { n = ' ' + String(n).toLowerCase() + ' '; return NU.indexOf(n) >= 0 ? 'her' : NAM.indexOf(n) >= 0 ? 'his' : ''; }; o.gt = gt(g1); o.sg = [];
    o.ten.forEach(function (n) { var g = gt(n); if (!g) return; tim(L, new RegExp('\\b' + n.toLowerCase() + ' and (his|her) (\\w+)', 'g')).forEach(function (m) { if (m[1] !== g) o.sg.push([m[1] + ' ' + m[2], g + ' ' + m[2]]); }); });
    if (o.ten.length === 1 && o.gt) tim(L, /\b(his|her) (mom|mum|mother|dad|father|friends?|tooth|teeth|family)\b/g).forEach(function (m) { if (m[1] !== o.gt && !/\b(girl|boy|sister|brother|friend|woman|lady)\b/.test(L)) o.sg.push([m[0], o.gt + ' ' + m[2]]); });
    o.sg = o.sg.filter(function (p, i) { return !o.sg.slice(0, i).some(function (q) { return q[0] === p[0]; }); });
    return o;
  }
  function dangIng(v) { return /^(run|sit|get|put|cut|swim|stop|win|hug|travel)$/.test(v) ? v + v.slice(-1) + 'ing' : /[^e]e$/.test(v) ? v.slice(0, -1) + 'ing' : v + 'ing'; }
  function coDong(c) { return /\b(was|were|is|are|had|has|didn't|wanted)\b/i.test(c) || c.toLowerCase().split(/\W+/).some(function (w, i) { return i > 0 && (NM[w] || QK[w]); }); }

  /* chủ đề của bài → tiêu đề, câu when/while, chi tiết gợi ý. N tên, B he/she/they, P his/her/their, W was/were */
  var CD = [
    [/\b(rain|raining|rained|rains|umbrella)\b/i, 'A Rainy Day', '{N} {W} walking outside when it started to rain.', ['umbrella', 'They had a big umbrella.'], 'walking in the street'],
    [/\bpicnic\b/i, "{N1}'s Picnic", 'When {N} saw {P} friends, {B} waved to them.', ['basket|box', '{B2} put the food in a box.'], 'getting ready for a picnic'],
    [/\b(dentist|dental|teeth|tooth|litter|rubbish|trash)\b/i, "{N1}'s Busy Day", 'While {N} {W} picking up litter in the park, {B} felt {F}.', ['check', 'The dentist checked {P} teeth.'], 'picking up litter in the park'],
    [/\b(dog|puppy)\b/i, '{N1} and the Dog', 'When {N} saw the dog, {B} wanted to help it.', ['hungry', 'The dog was very hungry.'], 'walking in the park'],
    [/\b(bike|bicycle)\b/i, "{N1}'s Bike Ride", '{N} {W} riding a bike when {B} fell off.', ['hurt', '{B2} hurt {P} leg.'], 'riding a bike in the park'],
    [/./, "{N1}'s Day", '', null, '']];
  function soan(txt, loi, o) {
    o = o || {}; loi = loi || []; var fly = o.muc === 'fly', D = doc(txt, loi), can = fly ? 20 : 35, M = [], S = [], C = [], n2 = D.ten.length > 1 && new RegExp(D.ten[0] + ' and ' + D.ten[1], 'i').test(D.T), them = function (A, t, on) { if (t && !A.some(function (x) { return x[0] === t; })) A.push([t, on ? 1 : 0]); };
    var N = n2 ? D.ten[0] + ' and ' + D.ten[1] : D.ten[0] || 'Tom', g = D.ten[0] ? D.gt : 'his', B = n2 || !g ? 'they' : g === 'his' ? 'he' : 'she', P = n2 || !g ? 'their' : g, cd = CD.filter(function (c) { return c[0].test(D.T); })[0] || CD[CD.length - 1];
    var plF = ((String(o.pl || '').match(/Feeling: ([^\/\]]+)/) || [])[1] || '').split('|').map(function (s) { return s.trim().toLowerCase(); }), F1 = TT.indexOf(plF[0]) >= 0 ? plF[0] : 'happy';
    var dien = function (s) { return s.replace(/\{N1\}/g, D.ten[0] || 'Tom').replace(/\{N\}/g, N).replace(/\{B2\}/g, hoa(B)).replace(/\{B\}/g, B).replace(/\{P\}/g, P).replace(/\{F\}/g, F1).replace(/\{W\}/g, n2 ? 'were' : 'was'); }, dau = function (a) { return a.map(hoa).join(', '); }, mui = function (a) { return a.map(function (p) { return p[0] + ' -> ' + p[1]; }).join(', '); };
    /* 1. điểm mạnh */
    them(M, D.tu >= can ? (fly ? 'Con viết được ' + D.tu + ' từ, đủ số từ của đề.' : 'Bài viết của con đạt đủ yêu cầu về số từ (' + D.tu + ' từ).') : '', 1);
    them(M, fly ? 'Con kể đủ 3 tranh.' : 'Con kể đủ 3 tranh theo đúng thứ tự.', 0);
    var co = [D.tua ? 'tiêu đề' : '', D.ten.length ? 'tên nhân vật (' + D.ten.slice(0, 2).join(', ') + ')' : ''].filter(Boolean); them(M, co.length ? 'Có ' + co.join(' và ') + '.' : '', 1);
    them(M, D.moDau ? 'Có câu mở đầu: ' + hoa(D.moDau) + (/^(yesterday|one|last|on|in)/i.test(D.moDau) ? '.' : '') : '', 1);
    if (!fly) them(M, D.qktd ? 'Biết dùng quá khứ tiếp diễn để tả bối cảnh: ' + D.qktd + '.' : '', 1);
    var sai = D.to.map(function (p) { return p[0].slice(3); }), qk = D.qk.filter(function (w) { return sai.indexOf(w) < 0; }); them(M, qk.length >= (fly ? 1 : 3) ? (D.ht.length ? 'Có dùng thì quá khứ: ' : 'Dùng thì quá khứ để kể chuyện: ') + qk.slice(0, fly ? 4 : 7).join(', ') + '.' : '', 1);
    them(M, D.noi.length ? 'Có ' + dau(D.noi) + (!fly && D.lien.length > 1 ? ', và biết nối câu bằng ' + D.lien.map(function (w) { return '"' + w + '"'; }).join(', ') : '') + '.' : !fly && D.lien.length > 1 ? 'Biết nối câu bằng ' + D.lien.map(function (w) { return '"' + w + '"'; }).join(', ') + '.' : '', 1);
    if (!fly) them(M, D.khi.length ? 'Biết dùng ' + D.khi.join(', ') + ' để nối 2 hành động.' : '', 1);
    them(M, D.cam.length ? (fly ? 'Có từ chỉ cảm xúc: ' : 'Có cảm xúc của nhân vật: ') + D.cam.join(', ') + '.' : '', 1);
    /* 2. cần sửa: lỗi đang gạch trên bài + lỗi web đọc thêm */
    var tr = function (s) { return String(s || '').trim(); }, L = loi.filter(function (l) { return tr(l.s) && tr(l.s).replace(/\s+/g, '') !== tr(l.d).replace(/\s+/g, ''); }), cach = D.dauCach || loi.length > L.length;
    var ho = L.filter(function (l) { return tr(l.s).toLowerCase() === tr(l.d).toLowerCase(); }), hoaAll = duy(ho.map(function (l) { return tr(l.d); }).concat(D.thuongDau, D.tenThuong)); L = L.filter(function (l) { return ho.indexOf(l) < 0; }); hoaAll = hoaAll.filter(function (w) { return !L.some(function (l) { return tr(l.s).toLowerCase() === w.toLowerCase(); }); });
    L = L.filter(function (l) { return !D.ing.some(function (p) { return p[0] === tr(l.s).toLowerCase(); }); });
    var trung = function (s) { return L.some(function (l) { var k = tr(l.s).toLowerCase(); return k && (s.toLowerCase() === k || k.split(/\W+/).indexOf(s.toLowerCase()) >= 0 || s.toLowerCase().split(/\W+/).indexOf(k) >= 0); }); };
    them(S, hoaAll.length ? (fly ? 'Viết hoa đầu câu và tên riêng: ' : 'Viết hoa đầu câu và tên riêng: ') + hoaAll.slice(0, 6).join(', ') + '.' : '', 1);
    L.forEach(function (l) { them(S, tr(l.d) ? tr(l.s) + ' -> ' + tr(l.d) : 'Bỏ chữ: ' + tr(l.s), 1); });
    var ht = D.ht.filter(function (p) { return !trung(p[0]); }); them(S, ht.length ? 'Kể chuyện thì dùng quá khứ: ' + mui(ht.slice(0, fly ? 4 : 6)) + '.' : '', 1);
    D.to.filter(function (p) { return !trung(p[0].slice(3)); }).forEach(function (p) { them(S, p[0] + ' -> ' + p[1] + ' (to + động từ nguyên mẫu)', 1); });
    D.ing.forEach(function (p) { them(S, p[0] + ' -> ' + p[1] + (fly ? '' : ' (tả cảm xúc của người)'), 1); });
    D.cum.concat(D.sg).forEach(function (p) { them(S, p[0] + ' -> ' + p[1], 1); });
    if (!fly) { D.phay.slice(0, 3).forEach(function (p) { them(S, p[0] + ' -> ' + p[1], 1); }); if (D.sudden) them(S, 'Suddenly đứng đầu câu mới: Suddenly, it started to rain.'.replace('it started to rain', /rain/i.test(D.T) ? 'it started to rain' : '…'), 1); them(S, D.thieuPhay.length ? 'Thêm dấu phẩy sau từ nối: ' + D.thieuPhay.map(function (w) { return w + ','; }).join(' ') : '', 1); }
    them(S, cach ? 'Nhớ cách ra sau dấu phẩy và dấu chấm.' : '', 1); them(S, D.cham ? 'Nhớ đặt dấu chấm cuối bài.' : '', 1);
    /* 3. nâng cấp */
    them(C, D.tu < can ? (fly ? 'Viết đủ ' + can + ' từ nhé (bài của con có ' + D.tu + ' từ).' : 'Viết dài hơn, ít nhất ' + can + ' từ (bài của con có ' + D.tu + ' từ).') : '', 1);
    if (fly) {
      them(C, D.ten.length ? '' : 'Đặt tên cho nhân vật: Tom, Anna…', 1);
      them(C, D.noi.length < 2 ? 'Mỗi tranh viết 1 câu, dùng First, Then, Finally.' : '', 1);
      them(C, D.cam.length ? '' : 'Thêm cảm xúc ở câu cuối: They were very happy.', 1);
      them(C, D.lien.indexOf('and') < 0 ? 'Dùng "and" để nối 2 ý.' : '', 0);
      them(C, D.moDau ? '' : 'Mở đầu bằng One day hoặc Yesterday.', 0);
      them(C, D.tua ? '' : 'Đặt tiêu đề: ' + dien(cd[1]), 0);
    } else {
      them(C, D.tua ? '' : 'Đặt tiêu đề: ' + dien(cd[1]), 1);
      them(C, D.ten.length ? '' : 'Đặt tên cho nhân vật chính: Tom, Anna…', 1);
      them(C, D.qktd ? '' : 'Câu đầu tả bối cảnh bằng quá khứ tiếp diễn: ' + (cd[4] ? 'Yesterday, ' + dien('{N} {W} ') + cd[4] + '.' : 'was, were + V-ing. Ví dụ: Yesterday, Tom was playing in the park.'), 1);
      [0, 1].forEach(function (i) { var w = plF[i]; if (w && TT.indexOf(w) >= 0 && D.cam.indexOf(w) < 0) them(C, 'Sử dụng từ "' + w + '" con đã ghi trong bảng cho tranh ' + (i ? 3 : 1) + '.', 1); });
      them(C, D.cam.length ? '' : 'Thêm cảm xúc ở câu kết: They felt very happy.', 1);
      them(C, D.khi.length ? '' : cd[2] ? 'Dùng ' + (/^While/.test(cd[2]) ? 'while' : 'when') + ': ' + dien(cd[2]) : 'Dùng when, while khi có 2 hành động. Ví dụ: Tom was playing when it started to rain.', 1);
      them(C, D.noi.length < 2 ? 'Dùng First, Then, Next, Finally để kể theo thứ tự.' : D.noi.indexOf('finally') < 0 && D.noi.indexOf('in the end') < 0 ? 'Dùng Finally cho tranh cuối.' : '', 1);
      them(C, cd[3] && !new RegExp('\\b(' + cd[3][0] + ')', 'i').test(D.T) ? 'Thêm chi tiết trong tranh: ' + dien(cd[3][1]) : '', 0);
      D.ten.forEach(function (n) { if (D.demTen[n] >= 4) them(C, 'Thay bớt "' + n + '" bằng "' + ({ her: 'she', his: 'he' }[NU.indexOf(' ' + n.toLowerCase() + ' ') >= 0 ? 'her' : NAM.indexOf(' ' + n.toLowerCase() + ' ') >= 0 ? 'his' : ''] || 'he, she') + '" để không lặp từ.', 1); });
      var k = 0; C.forEach(function (x) { if (x[1] && ++k > 4) x[1] = 0; });
    }
    if (fly) { k = 0; S.forEach(function (x) { if (x[1] && ++k > 4) x[1] = 0; }); k = 0; C.forEach(function (x) { if (x[1] && ++k > 2) x[1] = 0; }); }
    return [{ k: 'm', ten: fly ? 'Con làm tốt:' : 'Điểm mạnh:', y: M }, { k: 's', ten: fly ? 'Con sửa lại nhé:' : 'Con cần sửa:', y: S }, { k: 'c', ten: fly ? 'Lần sau con thử:' : 'Con có thể nâng cấp bài viết bằng cách:', y: C }];
  }
  function chu(A) { return A.map(function (g) { var a = g.y.filter(function (y) { return y[1]; }).map(function (y) { return '- ' + y[0]; }); return a.length ? g.ten + '\n' + a.join('\n') : ''; }).filter(Boolean).join('\n\n'); }
  function mucCua(x) { var s = [x.bai, x.url].join(' '); return /flyers/i.test(s) ? 'fly' : /ket|pet/i.test(s) ? 'ket' : /flyers/i.test(x.lop) ? 'fly' : 'ket'; }

  var css = '.nx{background:#EEF1FB;border-radius:14px;padding:12px 14px;margin:12px 0}.nx .r{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.nx h4{font:800 17px/1.3 "Baloo 2",Nunito,sans-serif;color:#33479C;margin:12px 0 2px}.nx label{display:flex;gap:10px;align-items:flex-start;font-weight:600;padding:5px 0;cursor:pointer;overflow-wrap:anywhere}.nx label>span{min-width:0}.nx input{flex:none;width:20px;height:20px;margin:2px 0 0;padding:0;accent-color:#33479C}.nx label:not(:has(:checked)){color:#5B5F80}';
  /* o: { x, pl, loi: hàm trả danh sách lỗi đang gạch, vao: hàm nhận chữ đưa vào ô nhận xét } → { o: khung, moi: gọi khi lỗi thay đổi } */
  function hop(o) {
    if (!document.getElementById('nx-css')) document.head.append(el('style', { id: 'nx-css' }, css));
    var muc = '', A = [], tay = {}, than = el('div'), nut = {}, W = el('div', { class: 'nx' });
    function ve() {
      Object.keys(nut).forEach(function (k) { nut[k].setAttribute('aria-pressed', String(k === muc)); }); than.textContent = ''; if (!muc) return;
      A = soan(o.x.txt, o.loi(), { muc: muc, pl: o.pl });
      A.forEach(function (g) {
        if (!g.y.length) return; than.append(el('h4', {}, g.ten)); g.y.forEach(function (y) { var k = muc + g.k + y[0]; if (k in tay) y[1] = tay[k]; var c = el('input', { type: 'checkbox' }); c.checked = !!y[1]; c.onchange = function () { y[1] = tay[k] = c.checked ? 1 : 0; }; than.append(el('label', {}, [c, el('span', {}, y[0])])); });
      });
      than.append(el('div', { class: 'r' }, [el('button', { type: 'button', class: 'bv-b y', onclick: function () { o.vao(chu(A)); } }, 'Đưa vào nhận xét')]), el('small', {}, 'Web soạn theo chữ bé viết, không xem được tranh. Giáo viên đọc lại, sửa thêm trong ô nhận xét rồi hãy gửi.'));
    }
    [['ket', 'Mẫu KET Writing Part 7'], ['fly', 'Mẫu Flyers story']].forEach(function (k) { nut[k[0]] = el('button', { type: 'button', class: 'bv-b bv-m', 'aria-pressed': 'false', onclick: function () { muc = muc === k[0] ? '' : k[0]; ve(); } }, k[1]); });
    var d = mucCua(o.x); W.append(el('b', {}, 'Mẫu nhận xét theo bài của bé'), el('div', { class: 'r' }, d === 'fly' ? [nut.fly, nut.ket] : [nut.ket, nut.fly]), than); return { o: W, moi: function () { if (muc) ve(); } };
  }
  window.PKNX = { soan: soan, chu: chu, muc: mucCua, hop: hop, doc: doc };
})();
