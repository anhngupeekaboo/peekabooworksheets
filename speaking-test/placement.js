/* 🎤 Placement Test (Speaking đầu vào) cho Dashboard và Office:
   mỗi cấp độ một thẻ, có nút mở bản web và nút tải PDF (phiếu chấm, câu hỏi test, tranh).
   Mục TEN gồm đề Mock test (trang làm bài trên web) và Placement Test: PKPlace.mount(div) (Office, Dashboard).
   Dùng: PKPlace.box(base) → trả về một <section>; base là đường dẫn tới thư mục speaking-test/ (vd '../speaking-test/'). */
(function () {
  var L = [
    { n: 'Starters', s: 'starters', c: 'Pre A1', f: [['Phiếu chấm', 'phieu-cham'], ['Câu hỏi test', 'cau-hoi'], ['Tranh', 'tranh']] },
    { n: 'Movers', s: 'movers', c: 'A1', de: 3 },
    { n: 'Flyers', s: 'flyers', c: 'A2', de: 3 },
    { n: 'KET', s: 'ket', c: 'A2 Key', f: [['Phiếu chấm', 'phieu-cham'], ['Đề test (câu hỏi + tranh)', 'de-test']] },
    { n: 'PET', s: 'pet', c: 'B1 Preliminary', f: [['Phiếu chấm', 'phieu-cham'], ['Đề test (câu hỏi + tranh)', 'de-test']] }
  ];
  function el(t, a, kids) {
    var e = document.createElement(t);
    Object.keys(a || {}).forEach(function (k) { e.setAttribute(k, a[k]); });
    (kids || []).forEach(function (k) { if (k != null) e.append(k); });
    return e;
  }
  function pdf(base, file, label) {
    return el('a', { class: 'pill', href: base + 'pdf/' + file + '.pdf', download: '', target: '_blank', rel: 'noopener' }, ['⬇ ' + label]);
  }
  function card(base, x) {
    var rows = [];
    if (x.de) {
      rows.push(el('div', { class: 'plr' }, [pdf(base, x.s + '-phieu-cham', 'Phiếu chấm')]));
      for (var i = 1; i <= x.de; i++) {
        rows.push(el('div', { class: 'plr' }, [el('b', {}, ['Đề ' + i]),
          el('a', { class: 'pill', href: base + x.s + '/?t=' + i, target: '_blank', rel: 'noopener' }, ['Mở trên web']),
          pdf(base, x.s + '-de' + i + '-cau-hoi', 'Câu hỏi test'), pdf(base, x.s + '-de' + i + '-tranh', 'Tranh')]));
      }
    } else {
      rows.push(el('div', { class: 'plr' }, [el('a', { class: 'pill', href: base + x.s + '/', target: '_blank', rel: 'noopener' }, ['Mở trên web'])]
        .concat(x.f.map(function (f) { return pdf(base, x.s + '-' + f[1], f[0]); }))));
    }
    return el('div', { class: 'plc' }, [el('h3', {}, [x.n, el('small', {}, [x.c])])].concat(rows));
  }
  /* đề Mock test trên web: giáo viên đã có link từng đề trong lesson plan */
  function mock() {
    var B = [['Starters', 'starters'], ['Movers', 'movers'], ['Flyers', 'flyers'], ['KET', 'ket'], ['KET Compact', 'ket-compact'], ['PET', 'pet']];
    return el('section', { class: 'plx' }, [el('h2', {}, ['📝 Mock test']), el('p', {}, ['Đề thi thử theo cấp độ, học sinh làm bài trên web.']),
      el('div', { class: 'plr' }, B.map(function (b) { return el('a', { class: 'pill', href: '../cambridge/bank/' + b[1] + '/', target: '_blank', rel: 'noopener' }, [b[0]]); }))]);
  }
  function css() {
    if (document.getElementById('pk-place-css')) return;
    var s = el('style', { id: 'pk-place-css' });
    s.textContent = '.plx{margin:18px 0 10px}.plx>h2{margin:0 0 4px;font-size:24px}.plx>p{margin:0 0 10px;color:#5B5F80}' +
      '.plg{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:12px}' +
      '.plc{background:#fff;border:2px solid #F2E3A6;border-radius:16px;padding:12px 14px}' +
      '.plc h3{margin:0 0 8px;font-size:20px}.plc h3 small{font-weight:600;font-size:14px;color:#5B5F80;margin-left:8px}' +
      '.plr{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:6px 0}.plr b{min-width:42px}';
    document.head.append(s);
  }
  window.PKPlace = {
    TEN: '📝 Đề kiểm tra',
    box: function (base) {
      css();
      return el('section', { class: 'plx' }, [el('h2', {}, ['🎤 Placement Test']),
        el('p', {}, ['Speaking test đầu vào 2027. Mở trên web để chấm trực tiếp, hoặc tải PDF để in.']),
        el('div', { class: 'plg' }, L.map(function (x) { return card(base, x); }))]);
    },
    mount: function (div) { if (!div.firstChild) { css(); div.append(mock(), this.box('../speaking-test/')); } }
  };
})();
