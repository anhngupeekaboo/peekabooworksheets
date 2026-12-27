/* 📚 Tài liệu giảng dạy cho Dashboard và Office: tủ sách có bìa, mỗi nhóm cấp độ một kệ.
   Kids: bìa thật (office/bia/), bấm là mở sách (chỉ xem, đã khoá tải). Cấp độ khác: bìa Boo, bấm thì mở danh sách file bên dưới kệ.
   Danh sách file ghi sẵn ở đây, không tự lấy từ Drive: thêm, đổi hoặc xoá file trên Drive thì sửa L.
   Drive không cho nhúng vào trang nên mọi link đều mở tab mới. Dùng: PKTL.mount(div). */
(function () {
  var ALL = '1uAaRJ4Bi8MMFJ2mDfU_ZebnLv3XSYZYP';
  /* [nhóm, [[cấp độ, id thư mục, hình theme/boo, [[loại, tên, khoá, id, 'thu-muc' nếu là thư mục], …]], …]]
     loại: s sách, h handout, t đề test, a audio, k đáp án, v poster + video */
  var L = [
    ['Kids', [
      ['TinyKids', '1LOI3quTC4PmDn0lomLd8YWHs3QnI8pfD', 'spell', [
        ['s', 'TinyKids A', '', '1XT-s3l9F9h4H1CuKYm0qVJCEpRx1wFZA']]],
      ['SmartKids', '1KKeftB6CDtAt8lKkbpv4nZKFO8lAE3i9', 'colour', [
        ['s', 'SmartKids A', '', '1Zs1rFJIf3j5K-lBqSjzvnjJYVjkNTzWL'],
        ['s', 'SmartKids B', '', '1KloHVm7-IzcdmHWFFgmGpGuGa-gY19eh'],
        ['s', 'SmartKids C', '', '155WDBTNDqKBce0IivmeOk6kurTiTjcnL'],
        ['v', 'SmartKids A: poster, video mẫu', '', '1WspAY8NbSm9McUSmEvt6Xv5CXR7hq6Gu', 'thu-muc'],
        ['v', 'SmartKids C: poster, video mẫu', '', '1sWRrLzzn2Ju3eJnaeF4zQ4ypo-oBWkX-', 'thu-muc']]],
      ['SuperKids', '1nZ9OYjl-pEpErCV3NnR0DFYLxHeCg3PY', 'stars', [
        ['s', 'SuperKids A', '', '1OeElEtHq1cym5DTaCc019_IhQg3VxpWM'],
        ['s', 'SuperKids B', '', '1Gux2Gtdn-d0k5nN80mBkY2YLh3abD2fk']]]
    ]],
    ['Starters', [
      ['Pre Starters', '1Rf0VdQRXYES4eMLMe6xvMbgGph6kgEG2', '123', [
        ['s', 'Student Book', '', '12K0LxjzMs_ZN0suCWUeEjzT3dy5wHkX-'],
        ['s', 'Workbook', '', '13bOOjbtopQZbcxbUfPYoMMwioDFPzBUB'],
        ['s', 'Teacher Book', '', '1tMR7UlUOy6qd2-27Qtmw39Qjo64MLU7Z'],
        ['k', 'Workbook: đáp án', '', '1GrDu3OTZ9l1MNqk4a7cbZxKxhie458bH']]],
      ['Starters', '1VnwSyMSsCrUqDn6OEXVndIk7f3k_ihiT', 'starters', [
        ['s', 'Student Book', '', '1a5LZdAGBH8Hg8sgcPy-jRdHF6h8V9dEF'],
        ['s', 'Workbook', '', '10nHGFwVlf2geF8zrYEvclB0dzeFQZx2e'],
        ['s', 'Teacher Book', '', '1mtSa8FaiftCh-w4FfLrAQoeO0WKvof7O'],
        ['k', 'Workbook: đáp án', '', '12EZ2_vXA_MZ0KK8eP5PFMudKqfvbeUuL']]],
      ['GRF Starters', '1vFM0N3gV0k1iDxiePqk56pYdfKTSjXjJ', 'trophy', [
        ['s', 'Student Book', 'GRF Starters A, B', '1bPQUhYT5FzsZlqdjR8Tz7l5dYJ7laSWl'],
        ['s', 'Teacher Book', 'GRF Starters A, B', '1pTBrCdULePMm5kold__Bi6cDtlawGrvj'],
        ['s', 'Student Book Practise and Pass', 'GRF Starters C', '1Wk3CSeAgeyW0mrQGt1LO3vh6fjWh6AU6'],
        ['s', 'Teacher Book Practise and Pass', 'GRF Starters C', '1h342ixiupmXoesAQ0OXmXAY1OIZbh5gl'],
        ['h', 'Handout Road to Starters', 'GRF Starters C', '1l1Z_WKmtiDrCrSe3Hz78w48yHNMcyI1K'],
        ['t', 'Test Starters 1', '', '1Li01zYub_ycUT-L7aNz-zeOXvlOLgo_a'],
        ['t', 'Test Starters 2', '', '1pCttIFEiKs36IwwAz7rFvGaHUMMol7Pr'],
        ['a', 'Audio', 'GRF Starters A, B', '1zVKydYbVpZrZALkiXxePoT13IUwfypi5'],
        ['a', 'Test Starters 1: audio', '', '1csZFlimf-IosKE5LnvKTQflmbud_Rk7a'],
        ['a', 'Test Starters 2: audio', '', '16xmr73EPKFnFsL_ebKnaMY5czmVSxuWC'],
        ['k', 'Test Starters 1: đáp án', '', '1RznLcooz4eDMZXjmItN_ouAuFW7qN0Oa'],
        ['k', 'Test Starters 2: đáp án', '', '17-0zBrvnb1kDoswE7phdBtMiCz9POXzd']]]
    ]],
    ['Movers', [
      ['Movers', '14LDzLMdY-Fl9Jae3iV1pCGBwh5LmVnKI', 'movers', [
        ['s', 'Student Book', '', '1MDzqSp5HZ_yVPpDmXNsv27VWvK7Tmk2a'],
        ['s', 'Workbook', '', '1UdvONKxQDuVxr9PKT3VjTwgsyd9qC3Dw'],
        ['s', 'Teacher Book', '', '11Cfni54DAU0RakOGA3Qi-Vrvkn84O9m4'],
        ['t', 'Tests', '', '1JY5fpr-ceVyr236dA6FLNYij52aKEsl1']]],
      ['GRF Movers', '1H_-DO7WPhX24Q4miPREAZtpC4c4kJwqT', 'pirate', [
        ['s', 'Student Book', 'GRF Movers A, B', '1u740oPVopLWI4VXqQvcHkjOxXYzcqrsG'],
        ['s', 'Teacher Book', 'GRF Movers A, B', '1qP3ALIg7PWlaRZS7psr6zrpgkAWvABhp'],
        ['s', 'Student Book Practise and Pass', 'GRF Movers C', '1a-ahNnAdjRVQTuQZ_xYStk_i9yfW-evd'],
        ['s', 'Teacher Book Practise and Pass', 'GRF Movers C', '1U0_hXZqEmIILKj9G7OYmSOQSrvornxrC'],
        ['h', 'Handout Road to Movers', 'GRF Movers C', '13bCQOFqNG6ANXB4efTK-af0ioK8TQ7ok'],
        ['t', 'Test Movers 1', '', '1z9urYvA4sdEofRT5faL9w3-ld8MqXieX'],
        ['a', 'Audio Practise and Pass', 'GRF Movers C', '1GQKLGnBtLAZ4Wb83m3To3zNZkWeivw-A'],
        ['a', 'Test Movers 1: audio 1', '', '18ViV1ll2X_FCu3Fj66c2BkmDGKWXBak4'],
        ['a', 'Test Movers 1: audio 2', '', '18Te9MyYdk2eZmhg-FF6SdyQ8ZsN36uqH'],
        ['k', 'Test Movers 1: đáp án', '', '1F00QqoAHr4I-X8tOa3shfo7EC5te_q06']]]
    ]],
    ['Flyers', [
      ['Flyers', '1jZZqh5feXR6sXElCivUNn4BN6GqnPH9F', 'flyers', [
        ['s', 'Student Book', '', '19m9gfwiCdYRbZgbumWf3rJ3eK943r5Cu'],
        ['s', 'Workbook', '', '1l2NZQ9o-LEwALnT_-7-hAkmrkWcLLPDG'],
        ['s', 'Teacher Book', '', '1-9hVOs7AZlSGIeCwCpC4qsqd84Z3ZMjT'],
        ['t', 'Tests', '', '1HXOLg0Oqu01t3flSSZ1c1IpVU_3CAdIx'],
        ['a', 'Audio Student Book', '', '10vTaxzcfffI17a95Zcl4J-kXVSuGmNtc'],
        ['a', 'Audio Workbook', '', '1_1phHdL-GgPH5Xc8HgEmGfLPskPdwEb8']]],
      ['GRF Flyers', '1_j2ZrTxf1Qfl00VS3yKLwdqXYMJ_11tN', 'razkids', [
        ['s', 'Student Book', 'GRF Flyers A, B', '1IeJnwVHWPt0Hs2-wlfwHK8vl_7Arvw8n'],
        ['s', 'Teacher Book', 'GRF Flyers A, B', '1Z7M9fF1D4VZsoKyZSUCGEiQqDM-etjRk'],
        ['s', 'Student Book Practise and Pass', 'GRF Flyers C', '1ggMwG3l8_Aicr7PErXKVUYu_PNyOXt-0'],
        ['h', 'Handout Flyers Writing', 'GRF Flyers C', '1wE2jM_a0ZI9eg2It3Y5_vkD0KkBSz5ks'],
        ['h', 'Handout Road to Flyers', 'GRF Flyers C', '1M4tbbkWkezdrb9BWiZy5ENji_qdamKME'],
        ['t', 'Test Flyers 1', '', '1nWfNzOJ-XVaqKn3kvAswtzL6peWnmekS'],
        ['t', 'Test Flyers 2', '', '1_WqLL43S3L8x-PCwZbrkDveRpcBwq290'],
        ['a', 'Audio Practise and Pass', 'GRF Flyers C', '1Prh_UgMTSaDtLP8P6u1gLbyaNHv43VvQ'],
        ['a', 'Test Flyers 1: audio', '', '1htd1ng4HuNCoNRseH4FgxfCjOKUgiYEC', 'thu-muc'],
        ['a', 'Test Flyers 2: audio', '', '1LgrIvi3vssD6IYrSPreMhzgaXm2WRbVo', 'thu-muc'],
        ['k', 'Test Flyers 1: đáp án', '', '1N6E5edqfKMN4RXMGqq8DEt8uP5yFpw0R'],
        ['k', 'Test Flyers 2: đáp án', '', '1JhPt_YTpUqSpbtL6RkOYOQa4tr6ydKUT']]]
    ]],
    ['KET, PET', [
      ['KET Compact', '10ODf8fshynFfRPAcFtrkKPEwc8s29SZJ', 'ket', [
        ['s', 'Student Book', '', '11r98--KL-emZSpHYTOa9mVhk0aEvgo97'],
        ['s', 'Workbook', '', '1p86i9v58SN_II0ixBuF8vnewl3rC05YE'],
        ['s', 'Teacher Book', '', '1TNv7Vern9xnfizL6HaloZvfYfRLXH-kg'],
        ['h', 'Handout Ready for A2 Key - 8 Tests', '', '1Q_FYuDP42lcwEC1Ryj7mDLmWSbwZD_gQ'],
        ['t', 'Final Test P', '', '1jZ6duOmBCJwYbzSdxAmshc5vdy9pMquH'],
        ['t', 'Final Test S', '', '1MNOFchr2mk2_-xKrk0Xge6TMf9_59cT7'],
        ['a', 'Handout Ready for A2 Key: audio', '', '1_A1qQ8PBK4Xjec3RL85W8eI9oA4zD0Yt'],
        ['k', 'Handout Ready for A2 Key: đáp án, script', '', '1RRfy6T1Alemka8m3ojJE8EZJberVt3z_']]],
      ['GRF KET', '1sTWm9CskESAhZ3BOAGNK5GHibqXWavyu', 'fighting', [
        ['s', 'Exam Booster', 'GRF KET A', '1lhtTBKnii2pxKp1IL-ar_Trpj0YOjZhU'],
        ['s', 'Student Book Practise and Pass', 'GRF KET B', '1IAtnnEJh_xHtpUMqxElH5cCR8UaJWSpb'],
        ['s', 'Teacher Book Practise and Pass', 'GRF KET B', '1SrnNlYqP_bJNIehLHl5g6nglegdPWiTm'],
        ['s', 'KET Trainer 1', 'GRF KET C', '1ex8wTcm7O2y4t27hIV9YJ11fX7TiTa0A'],
        ['t', 'Practice Tests Plus (có đáp án)', '', '19VS2C1CRxYgSTsoVMZl7S1nlFiADV1Xi'],
        ['a', 'Audio Exam Booster', 'GRF KET A', '1aeXfZF1Ajl9RMzghpPF8jP6D4CPDzkxL'],
        ['a', 'Audio Practise and Pass', 'GRF KET B', '1hj9QdWmJVq6xM477HqvSLrnC4eUgjZh1'],
        ['a', 'Audio KET Trainer 1', 'GRF KET C', '1IQMx8_b8KiRgrFn1uISlXwBHfvwoc6Xa'],
        ['a', 'Practice Tests Plus: audio', '', '16WxVYzSHZJ_IIZw63RqpJfOAnNmuFDdB', 'thu-muc']]],
      ['PET Compact', '107zYJTIYOZIrfUOsowd_5C5cBRGtpNg4', 'pet', [
        ['s', 'Student Book', '', '1jkhMqr1qYKXEPLhAdnzUBiESBh6Xadbp'],
        ['s', 'Workbook', '', '1hP8k5oZvWMvFq1miNMKXp_Cg79SYd75_'],
        ['s', 'Teacher Book', '', '1mAUyDLU9Yn1xq-S6_Z8x-mIB13Y3BVEg'],
        ['h', 'Handout Simply PET - 8 Practice Tests', '', '1xRY-n9u2pO4F0C4f6tvDd3caTL_ct9Kl'],
        ['t', 'Tests', '', '1uVbDLO2UWFfATtWqzf8lh3NhF6yQ6flA'],
        ['a', 'Audio Student Book', '', '1NXN3enYz9G7M2xzaA8lrjcDY-tIbT1Be'],
        ['a', 'Audio Workbook', '', '1JbeIxHeyODxRVXBqYtjZkLih01z36ikw'],
        ['a', 'Handout Simply PET: audio', '', '1if_G9CTwZ-zgvW9j5s3Xv2Sd8UuXc7M4'],
        ['k', 'Handout Simply PET: đáp án (Self Study Guide)', '', '1iTuV9343414N8UczYaGMqPoHoKV1k5ik']]]
    ]],
    ['FCE', [
      ['FCE Compact', '1WOGEuRJUA8TuRPR92p7zon-UluiN3ktn', 'fce', [
        ['s', 'Student Book', '', '11gptgQcPVEQUhRNOU3P_sUbdRibf2mCy'],
        ['s', 'Workbook', '', '1US-Kr8ja6EuyETJuzic8thfXJXimW3Qm'],
        ['s', 'Teacher Book', '', '1izqd__WMzK7zg1VNklkSpyxw7BYw7imj'],
        ['s', 'Word Formation Guide', 'sách bổ trợ', '1x3rPot9AXPWQNcZMnFodmBUoNbLHCF3h'],
        ['s', 'Grammar and Vocabulary for First', 'sách bổ trợ, 6 phần và audio', '1_ENDK0jSNrn3aUpTmPlemyJ5_u7e7oYA', 'thu-muc'],
        ['t', 'Unit tests, Term tests, Final test', '', '1xI3yIQFBio96H_m-pTLKUaxTGgFT6286', 'thu-muc'],
        ['t', 'Practice Tests (2 đề)', '', '1-bvMXaQEC1-zrbMbz9NRoqxipetP9sGq', 'thu-muc'],
        ['a', 'Audio Student Book', '', '10KVp0pcPmT_8cKF91qrSpJ02FaIrY6m8'],
        ['a', 'Audio Workbook', '', '1IwHLL71_Rjr_9NPwCF6S3hVV0N1UCSh4']]]
    ]]
  ];
  /* 🖨️ Bộ poster, flashcard A5 để in: [tên, id thư mục, [[loại, tên, ghi chú, id thư mục con], …]] */
  var IN = [
    ['Poster', '13RKwcnygmcwtPj6uTf0UEAY6iIsJcBQQ', [
      ['p', 'Poster có từ vựng', '35 ảnh, in A4 hoặc A3', '1q-mxyitSVCi2bVW83XmI2NguY3ayjtGo'],
      ['p', 'Poster không có từ vựng', '35 ảnh, in A4 hoặc A3', '1Tnxv8u-pxtsjLI260SVSL0ebTiBgd67p']]],
    ['Flashcard A5', '1bYYZBwu0tNTOYwljAdBD021GotkgOJPd', [
      ['c', 'Flashcard từ vựng mặt trước', '35 file, in 1 mặt', '1zTzIp_0H3IwI-UJtkvpaufyxdWViZtpb'],
      ['c', 'Flashcard từ vựng mặt sau', '35 file, in 2 mặt, lật cạnh ngắn', '1fWAyIBCigBCKJnCv3V7jWGcjeuNAHTLf']]]
  ];
  var MAU = { Starters: '#2563B8', Movers: '#C2410C', Flyers: '#6B4FBF', 'KET, PET': '#1B7F4F', FCE: '#0B6E99' };
  var LOAI = { s: 'Sách', h: 'Handout', t: 'Đề test', a: 'Audio', k: 'Đáp án', v: 'Poster, video', p: 'Poster', c: 'Flashcard' };
  var HINH = {
    s: 'M12 6c-2-1.6-5-2-9-2v14c4 0 7 .4 9 2 2-1.6 5-2 9-2V4c-4 0-7 .4-9 2zM12 6v14',
    h: 'M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h7',
    t: 'M9 4H5v17h14V4h-4M9 2.5h6v4H9zM8.5 14l2.5 2.5 4.5-5',
    a: 'M4 15v-3a8 8 0 0 1 16 0v3M4 14h3v6H5a1 1 0 0 1-1-1zM20 14h-3v6h2a1 1 0 0 0 1-1z',
    k: 'M4 15a4 4 0 1 0 8 0a4 4 0 1 0-8 0M11 12l9-9M16 7l3 3',
    v: 'M3 5h18v14H3zM10 9l5 3-5 3z',
    p: 'M3 4h18v16H3zM3 16l5-5 4 4 3-3 6 6M15.5 8.5h.01',
    c: 'M8 3h12v13H8zM4 8v13h12M11.5 12l2.5-6 2.5 6M12.4 10h3.2'
  };
  function el(t, a, kids) {
    var e = document.createElement(t);
    Object.keys(a || {}).forEach(function (k) { e.setAttribute(k, a[k]); });
    (kids || []).forEach(function (k) { e.append(k); });
    return e;
  }
  function link(url, cls, kids, aria) { var a = { class: cls, href: url, target: '_blank', rel: 'noopener' }; if (aria) a['aria-label'] = aria; return el('a', a, kids); }
  function thuMuc(id) { return 'https://drive.google.com/drive/folders/' + id; }
  function duong(f) { return f[4] ? thuMuc(f[3]) : 'https://drive.google.com/file/d/' + f[3] + '/view'; }
  function icon(k) {
    var N = 'http://www.w3.org/2000/svg', s = document.createElementNS(N, 'svg'), p = document.createElementNS(N, 'path');
    s.setAttribute('viewBox', '0 0 24 24'); p.setAttribute('d', HINH[k]); s.append(p);
    return el('span', { class: 'tl-ic tl-' + k, role: 'img', 'aria-label': LOAI[k] }, [s]);
  }
  function dong(f) { return link(duong(f), 'tl-f', [icon(f[0]), el('span', {}, [f[1]].concat(f[2] ? [el('small', {}, [f[2]])] : []))]); }
  function biaKids(f) { return link(duong(f), 'tl-b', [el('img', { src: '../office/bia/' + f[1].toLowerCase().replace(/ /g, '-') + '.webp', alt: '', width: 420, height: 594, loading: 'lazy' })], 'Sách ' + f[1]); }
  function biaBoo(g, x) {
    var b = el('button', { class: 'tl-b tl-cv', type: 'button', 'aria-expanded': 'false', 'aria-label': x[0] + ', ' + x[3].length + ' tài liệu', style: '--c:' + MAU[g] }, [
      el('i'), el('img', { class: 'tl-lg', src: '../assets/home/logo.png', alt: '' }), el('b', {}, [x[0]]),
      el('img', { class: 'tl-bo', src: '../theme/boo/' + x[2] + '.png', alt: '' }), el('em', {}, [x[3].length + ' tài liệu'])]);
    b.onclick = function () { mo(b, x); };
    return b;
  }
  /* mở danh sách file ngay dưới hàng kệ (màn hình rộng: 2 kệ một hàng), bấm lại bìa thì đóng */
  function mo(b, x) {
    var box = b.closest('.tlx'), on = b.getAttribute('aria-expanded') === 'true', cu = box.querySelector('.tl-dr');
    [].forEach.call(box.querySelectorAll('.tl-cv'), function (o) { o.setAttribute('aria-expanded', 'false'); }); if (cu) cu.remove(); if (on) return;
    b.setAttribute('aria-expanded', 'true');
    var d = el('div', { class: 'tl-dr' }, [el('div', { class: 'tl-r' }, [el('h3', {}, [x[0]]), link(thuMuc(x[1]), 'pill', ['📂 Mở thư mục'], 'Mở thư mục ' + x[0])]), el('div', { class: 'tl-fs' }, x[3].map(dong))]);
    var s = b.closest('.tl-sh'), S = [].slice.call(s.parentNode.children), i = S.indexOf(s);
    if (matchMedia('(min-width:1001px)').matches && i % 2 === 0 && S[i + 1]) s = S[i + 1];
    s.after(d); var bar = document.querySelector('header.bar1'); d.style.scrollMarginTop = (bar ? bar.offsetHeight : 0) + 12 + 'px'; d.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  }
  function ke(g) {
    var kids = g[0] === 'Kids', bk = [];
    g[1].forEach(function (x) { if (kids) x[3].forEach(function (f) { if (f[0] === 's') bk.push(biaKids(f)); }); else bk.push(biaBoo(g[0], x)); });
    var s = el('section', { class: 'tl-sh' }, [el('h3', {}, [g[0]]), el('div', { class: 'tl-bk' + (kids ? ' tl-six' : '') }, bk)]);
    /* Kids: thư mục của từng cấp độ và poster, video mẫu nằm ngay dưới kệ */
    if (kids) s.append(el('div', { class: 'tl-kd' }, g[1].map(function (x) { return link(thuMuc(x[1]), 'pill', ['📂 ' + x[0]], 'Mở thư mục ' + x[0]); }).concat(
      [].concat.apply([], g[1].map(function (x) { return x[3].filter(function (f) { return f[0] === 'v'; }).map(function (f) { return link(duong(f), 'pill', ['🎬 ' + f[1]]); }); })))));
    return s;
  }
  function boIn() {
    var f = [].concat.apply([], IN.map(function (x) { return x[2]; }));
    return el('section', { class: 'tl-dr tl-in' }, [
      el('div', { class: 'tl-r' }, [el('h3', {}, ['🖨️ Poster, flashcard để in']), el('div', { class: 'tl-kd' }, IN.map(function (x) { return link(thuMuc(x[1]), 'pill', ['📂 ' + x[0]], 'Mở thư mục ' + x[0]); }))]),
      el('p', {}, ['Đủ các cấp độ TinyKids, SmartKids, SuperKids, Pre Starters, Starters. Mở thư mục rồi bấm Tải xuống trên Drive.']),
      el('div', { class: 'tl-fs' }, f.map(function (x) { return dong(x.concat('thu-muc')); }))]);
  }
  function css() {
    if (document.getElementById('pk-tl-css')) return;
    var s = el('style', { id: 'pk-tl-css' });
    s.textContent = '.tlx{margin:18px 0 10px}.tl-r{display:flex;align-items:center;justify-content:space-between;gap:10px 16px;flex-wrap:wrap}.tlx>.tl-r{margin-bottom:14px}.tlx .tl-r h2{font-size:clamp(26px,4vw,34px)}.tlx h3{font-size:23px;margin:0 0 10px}' +
      '.tl-sh{margin-bottom:26px}.tl-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 32px}' +
      '.tl-bk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 24px;padding:0 22px;align-items:end}.tl-bk.tl-six{grid-template-columns:repeat(6,minmax(0,1fr))}' +
      '.tl-bk::after{content:"";grid-column:1/-1;height:16px;margin:0 -22px;border-radius:5px;background:#E3A857;box-shadow:inset 0 -5px 0 #C98A3A,0 8px 14px #8a5a1a2e}' +
      '.tl-b{border:0;padding:0;background:#fff;text-align:left;display:block;width:100%;border-radius:4px 10px 10px 4px;overflow:hidden;aspect-ratio:210/297;position:relative;box-shadow:inset 0 0 0 1px #0001,4px 0 10px #5a3c0a40;transition:transform .15s;cursor:pointer}' +
      '.tl-b:hover,.tl-b[aria-expanded=true]{transform:translateY(-8px)}.tl-b::after{content:"";position:absolute;inset:0 auto 0 0;width:7%;background:linear-gradient(90deg,#0002,#fff3 60%,#0001)}' +
      '.cam .tl-b>img{width:100%;height:100%;object-fit:cover}.tl-cv{container-type:inline-size;color:#fff}.tl-cv i{position:absolute;left:-30%;right:-30%;top:0;height:54%;background:var(--c)}.tl-cv i::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:28%;background:#fff;border-radius:50% 50% 0 0/100% 100% 0 0}' +
      '.cam .tl-b>.tl-lg{position:absolute;left:8%;top:4%;width:42%;height:auto;background:#fff;border-radius:6px;padding:2.5%}.tl-cv b{position:absolute;left:8%;right:4%;top:15.5%;font:800 14cqw/1 "Baloo 2",Nunito,sans-serif;text-transform:uppercase}' +
      '.cam .tl-b>.tl-bo{position:absolute;left:12%;width:76%;height:45%;object-fit:contain;bottom:12%}.tl-cv em{position:absolute;left:10%;right:10%;bottom:4%;border:1px solid #9a9db5;border-radius:99px;font:700 max(7.5cqw,11px)/1.7 Nunito,sans-serif;text-align:center;color:#22264A;background:#fff}' +
      '.tl-dr{background:#fff;border:2px solid #F2E3A6;border-radius:20px;grid-column:1/-1;margin:-4px 0 26px;padding:16px 18px;scroll-margin-bottom:12px}.tl-dr h3{margin:0}.tl-dr .tl-r{margin-bottom:8px}' +
      '.tl-fs{display:grid;gap:2px 14px;grid-template-columns:repeat(auto-fill,minmax(min(100%,270px),1fr))}.tl-f{display:flex;align-items:center;gap:11px;padding:7px 9px;border-radius:12px;font-weight:700;line-height:1.25;color:#22264A;text-decoration:none}.tl-f:hover{background:#FFF3C4}.tl-f small{display:block;font-weight:600;font-size:13.5px;color:#5B5F80}' +
      '.tl-ic{width:36px;height:36px;border-radius:10px;display:grid;place-items:center;flex:none;color:#fff}.tl-ic svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
      '.tl-s{background:#32469D}.tl-h{background:#A65300}.tl-t{background:#B3203A}.tl-a{background:#1B7F4F}.tl-k{background:#6B4FBF}.tl-v{background:#0B6E99}.tl-p{background:#0B6E99}.tl-c{background:#B3203A}.tl-kd{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}.tl-in{margin:0 0 26px}.tl-in .tl-kd{margin:0}.tl-in p{margin:0 0 8px}.tl-in .tl-fs{grid-template-columns:repeat(auto-fill,minmax(min(100%,400px),1fr))}' +
      '@media(max-width:1000px){.tl-two{grid-template-columns:minmax(0,1fr)}}' +
      '@media(max-width:700px){.tl-bk,.tl-bk.tl-six{grid-template-columns:repeat(3,minmax(0,1fr));gap:0 12px;padding:0 10px}.tl-bk::after{margin:0 -10px}.tl-six>:nth-child(-n+3){margin-bottom:16px}.tl-dr{padding:12px}}' +
      '@media(prefers-reduced-motion:reduce){.tl-b{transition:none}}';
    document.head.append(s);
  }
  window.PKTL = {
    TEN: '📚 Tài liệu giảng dạy',
    /* danh sách file cho kính lúp (search/search.js) */
    tim: function () {
      var A = [];
      L.forEach(function (g) { g[1].forEach(function (x) { A.push({ t: x[0], s: 'Thư mục trên Drive', k: 'tai lieu', u: thuMuc(x[1]), moi: 1 }); x[3].forEach(function (f) { A.push({ t: x[0] + ' · ' + f[1], s: f[2] || 'Mở trên Drive', k: 'tai lieu sach', u: duong(f), moi: 1 }); }); }); });
      IN.forEach(function (x) { A.push({ t: x[0] + ' để in', s: 'Thư mục trên Drive', k: 'tai lieu in', u: thuMuc(x[1]), moi: 1 }); x[2].forEach(function (f) { A.push({ t: f[1], s: f[2], k: 'tai lieu in', u: thuMuc(f[3]), moi: 1 }); }); });
      return A;
    },
    mount: function (div) {
      if (div.firstChild) return;
      css();
      div.append(el('section', { class: 'tlx' }, [
        el('div', { class: 'tl-r' }, [el('h2', {}, ['📚 Tài liệu giảng dạy']), link(thuMuc(ALL), 'pill', ['📂 Mở tất cả trên Drive'])]),
        ke(L[0]), boIn(), el('div', { class: 'tl-two' }, L.slice(1).map(ke))]));
    }
  };
})();
