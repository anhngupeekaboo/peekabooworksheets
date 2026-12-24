/* 📚 Tài liệu giảng dạy cho Dashboard và Office: mỗi cấp độ một thẻ, có nút mở thư mục Drive của cấp độ đó.
   Cấp độ Kids có thêm nút mở từng cuốn sách Peekaboo 2027 (chỉ xem, đã khoá tải).
   Drive không cho nhúng vào trang nên mọi link đều mở tab mới. Dùng: PKTL.mount(div). */
(function () {
  var ALL = '1uAaRJ4Bi8MMFJ2mDfU_ZebnLv3XSYZYP';
  /* [nhóm, [[cấp độ, id thư mục, [[tên sách, id file], …]], …]] */
  var L = [
    ['Kids', [
      ['TinyKids', '1LOI3quTC4PmDn0lomLd8YWHs3QnI8pfD', [['TinyKids A', '1XT-s3l9F9h4H1CuKYm0qVJCEpRx1wFZA']]],
      ['SmartKids', '1KKeftB6CDtAt8lKkbpv4nZKFO8lAE3i9', [['SmartKids A', '1Zs1rFJIf3j5K-lBqSjzvnjJYVjkNTzWL'], ['SmartKids B', '1KloHVm7-IzcdmHWFFgmGpGuGa-gY19eh'], ['SmartKids C', '155WDBTNDqKBce0IivmeOk6kurTiTjcnL']]],
      ['SuperKids', '1nZ9OYjl-pEpErCV3NnR0DFYLxHeCg3PY', [['SuperKids A', '1OeElEtHq1cym5DTaCc019_IhQg3VxpWM'], ['SuperKids B', '1Gux2Gtdn-d0k5nN80mBkY2YLh3abD2fk']]]
    ]],
    ['Starters', [['Pre Starters', '1Rf0VdQRXYES4eMLMe6xvMbgGph6kgEG2'], ['Starters', '1VnwSyMSsCrUqDn6OEXVndIk7f3k_ihiT'], ['GRF Starters', '1vFM0N3gV0k1iDxiePqk56pYdfKTSjXjJ']]],
    ['Movers', [['Movers', '14LDzLMdY-Fl9Jae3iV1pCGBwh5LmVnKI'], ['GRF Movers', '1H_-DO7WPhX24Q4miPREAZtpC4c4kJwqT']]],
    ['Flyers', [['Flyers', '1jZZqh5feXR6sXElCivUNn4BN6GqnPH9F'], ['GRF Flyers', '1_j2ZrTxf1Qfl00VS3yKLwdqXYMJ_11tN']]],
    ['KET, PET', [['KET Compact', '10ODf8fshynFfRPAcFtrkKPEwc8s29SZJ'], ['GRF KET', '1sTWm9CskESAhZ3BOAGNK5GHibqXWavyu'], ['PET Compact', '107zYJTIYOZIrfUOsowd_5C5cBRGtpNg4']]]
  ];
  function el(t, a, kids) {
    var e = document.createElement(t);
    Object.keys(a || {}).forEach(function (k) { e.setAttribute(k, a[k]); });
    (kids || []).forEach(function (k) { e.append(k); });
    return e;
  }
  function link(url, label, aria) { return el('a', { class: 'pill', href: url, target: '_blank', rel: 'noopener', 'aria-label': aria || label }, [label]); }
  function folder(id, label, aria) { return link('https://drive.google.com/drive/folders/' + id, label, aria); }
  function card(x) {
    var c = el('div', { class: 'tlc' }, [el('h4', {}, [x[0]])]), books = x[2] || [];
    if (books.length) c.append(el('div', { class: 'tlr' }, books.map(function (b) { return link('https://drive.google.com/file/d/' + b[1] + '/view', '📖 ' + b[0], 'Sách ' + b[0]); })));
    c.append(el('div', { class: 'tlr' }, [folder(x[1], '📂 Mở thư mục', 'Mở thư mục ' + x[0])]));
    return c;
  }
  function css() {
    if (document.getElementById('pk-tl-css')) return;
    var s = el('style', { id: 'pk-tl-css' });
    s.textContent = '.tlx{margin:18px 0 10px}.tlx>h2{margin:0 0 4px;font-size:24px}.tlx>p{margin:0 0 10px;color:#5B5F80}.tlx>h3{margin:18px 0 8px;font-size:19px;color:#33479C}' +
      '.tlg{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:12px}' +
      '.tlc{background:#fff;border:2px solid #F2E3A6;border-radius:16px;padding:12px 14px}.tlc h4{margin:0 0 8px;font-size:20px}' +
      '.tlr{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}';
    document.head.append(s);
  }
  window.PKTL = {
    TEN: '📚 Tài liệu giảng dạy',
    mount: function (div) {
      if (div.firstChild) return;
      css();
      var box = el('section', { class: 'tlx' }, [el('h2', {}, ['📚 Tài liệu giảng dạy']),
        el('p', {}, ['Sách, audio và tài liệu của từng cấp độ trên Drive. Sách Kids chỉ xem, các tài liệu khác tải về được.']),
        el('div', { class: 'tlr' }, [folder(ALL, '📂 Mở tất cả cấp độ')])]);
      L.forEach(function (g) { box.append(el('h3', {}, [g[0]]), el('div', { class: 'tlg' }, g[1].map(card))); });
      div.append(box);
    }
  };
})();
