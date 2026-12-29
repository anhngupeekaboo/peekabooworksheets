/* 💡 Boo mách con cách lấy thêm điểm: mỗi lần một câu tiếng Việt ngắn trong bong bóng cạnh Boo, chỉ có chữ, không đọc; riêng câu rủ quay video thì Boo nói tiếng Anh, đòi một món ngẫu nhiên ("I want ice cream! Yummy!", khen/muon-<mã món>.mp3). boo-chay.js gọi cau() để lấy câu kế tiếp.
   Câu đầu là việc bé đang thiếu (bài cô giao chưa làm). Không ghi số điểm vinh danh (cô không công khai). Nạp từ boo-chay.js, cần PKMon. */
(function () {
  if (window.PKMach || !window.PKMon) return;
  var GOC = document.currentScript.src.replace(/assign\/[^\/]*$/, ''), NHOM = 'https://www.facebook.com/groups/childrenenglishclub.binhduong', luot = 0;
  function get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function lopK(s) { return String(s || '').split('·')[0].toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  /* phần bài cô giao mới nhất trên máy này: { t: tên, href, con: số bài chưa làm }; không có thì null (assign.js: pka-my, pka-prog) */
  function giao() {
    var a = PKMon.ai(), L = !a ? [] : (get('pka-my') || []).filter(function (x) { return x.l && x.l.length && x.href && !x.bu && lopK(x.c) === lopK(a.lop) && Date.now() - (x.at || 0) < 14 * 864e5; }).map(function (x) {
      var m = get('pka-prog:' + x.r + '|' + x.c) || {}; return { t: x.t || 'Bài cô giao', href: x.href, con: x.l.filter(function (p) { return !m[p]; }).length, at: x.at || 0 };
    }).sort(function (x, y) { return !!y.con - !!x.con || y.at - x.at; }); return L[0] || null;
  }
  /* cấp ngay trên cấp của lớp trên web Cambridge: [tên, địa chỉ] */
  function tren() { var a = PKMon.ai(), c = PKMon.cap(a && a.lop), T = [['Starters', 2], ['Movers', 3], ['Flyers', 4], ['KET', 5], ['PET', 6]].filter(function (x) { return x[1] > c; })[0]; return T ? [T[0], GOC + 'cambridge/' + T[0].toLowerCase() + '/'] : null; }
  /* món Boo đòi: ngẫu nhiên, không trùng món vừa đòi. MOT: các món đếm được, cần a hoặc an */
  var MOT = ' 2 3 4 5 6 8 carrot potato tomato onion orange lemon cucumber pear peach mango pineapple watermelon coconut egg salad sandwich hotdog sausage pretzel yogurt taco croissant kebab muffin riceball banhmi burger burrito waffle steambun banhxeo crepe milkshake smoothie omelette birthdaycake macaron brownie lollipop gingerbread popsicle eggtart mooncake sundae kiwi avocado ', vua = '';
  function muon() {
    var L = PKMon.MON.map(function (x, i) { return String(i + 1); }).concat((window.PKMON100 || []).map(function (x) { return x[0]; })).filter(function (x) { return x !== vua; }), m = vua = L[Math.floor(Math.random() * L.length)], t = PKMon.ten(m);
    if (t !== 'Pad Thai') t = t.charAt(0).toLowerCase() + t.slice(1); return { mon: m, en: 'I want ' + (MOT.indexOf(' ' + m + ' ') < 0 ? '' : /^[aeiou]/.test(t) ? 'an ' : 'a ') + t + '! Yummy!' };
  }
  /* câu kế tiếp: { mon, en: món Boo đòi và câu tiếng Anh,  chu, nho: dòng nhỏ, nut: chữ trên nút, href, ngoai: 1 = mở trang khác } */
  function cau() {
    var d = PKMon.doi(); if (d) return { chu: 'Boo đói quá! Con làm bài cô giao cho Boo ăn nha!', nut: 'Làm bài cho Boo ăn', href: d.href };
    var g = giao(), t = tren(), L = [
      g && g.con ? { chu: 'Con còn ' + g.con + ' bài cô giao nè!', nut: 'Làm tiếp', href: g.href } : g ? { chu: 'Con làm xong hết bài cô giao rồi, giỏi quá!' } : { chu: 'Con mở link bài cô gửi rồi làm nha!' },
      Object.assign(muon(), { chu: 'Con quay video cho Boo ăn nha!', nho: '(Kids A-Z, YouTube...)', nut: 'Gửi video', href: NHOM, ngoai: 1 }),
      { chu: 'Làm lại câu sai, Boo nặng thêm đó!' },
      t && { chu: 'Con thử bài ' + t[0] + ' nha! Đúng từ 90% được thưởng thêm.', nut: 'Thử ngay', href: t[1] },
      { chu: 'Làm xong bài, trả lời Boo đố để có thêm 1gr!' }
    ].filter(Boolean); return L[luot++ % L.length];
  }
  window.PKMach = { cau: cau };
})();
