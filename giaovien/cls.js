/* Thẻ lớp dùng chung cho cổng giáo viên (giaovien/) và trang văn phòng (office/). */
(function () {
  function el(t, a, kids) { var e = document.createElement(t); for (var k in a || {}) e.setAttribute(k, a[k]); (kids || []).forEach(function (c) { e.append(c); }); return e; }
  /* lớp còn học lộ trình cũ (24 buổi). Link lesson plan cũ ghi theo tên lớp ở tab "📚 Lesson plan" (file bảo mật) */
  var OLD = ['GRF MOVERS B32', 'GRF MOVERS B9'];
  function old(c) { return OLD.indexOf(String(c.lop).toUpperCase().trim()) >= 0; }
  /* tổng số buổi 1 khoá theo file Lịch dạy: Starters trở xuống 24 buổi, Movers trở lên 30 buổi */
  function total(c) {
    if (old(c)) return 24;
    var l = String(c.level || c.lop).toUpperCase();
    return /STARTERS|KIDS/.test(l) ? 24 : /MOVERS|FLYERS|KET|PET/.test(l) ? 30 : 0;
  }
  function lessons(c) {
    var n = +c.buoi || 0, t = total(c), out = [];
    if (!t) { if (n) out.push(el('p', { class: 'ln' }, ['Lessons done: ', el('b', {}, [String(n)])])); return out; }
    if (n > t) t = n;
    out.push(el('p', { class: 'ln' }, ['Lessons done: ', el('b', {}, [n + ' / ' + t])]),
      el('div', { class: 'pg', 'aria-hidden': 'true' }, [el('i', { style: 'width:' + Math.round(n / t * 100) + '%' })]));
    if (old(c)) out.push(el('p', { class: 'old' }, ['Old course · 24 lessons']));
    return out;
  }
  function daysEn(d) {
    var W = { T2: 'Mon', T3: 'Tue', T4: 'Wed', T5: 'Thu', T6: 'Fri', T7: 'Sat', CN: 'Sun' };
    return String(d || '').replace(/T[2-7]|CN/g, function (x) { return W[x]; });
  }
  function today() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function date(s) { return new Date(s + 'T00:00:00'); }
  function dm(d) { return d.getDate() + ' ' + d.toLocaleString('en', { month: 'short' }); }
  function isEnded(c) { return !!c.last && date(c.last) < today(); }
  function ended(c) {
    if (!isEnded(c)) return [];
    var hide = date(c.last); hide.setDate(hide.getDate() + 7);
    return [el('p', { style: 'color:#c0392b' }, ['Course finished · hidden after ' + dm(hide)])];
  }
  /* Buổi test speaking sắp tới.
     c.test: ngày có chữ TEST trong file Lịch dạy (Apps Script trả về). Chưa xếp lịch thì ước tính theo
     mốc buổi 8, 16, 24, 30 và thứ học của lớp; bỏ mốc vừa test sớm hơn 1-3 buổi (c.lt = buổi test gần nhất). */
  function nextTest(c) {
    if (c.test && date(c.test) >= today()) return { d: date(c.test), sure: true };
    if (isEnded(c)) return null;
    var n = +c.buoi || 0, t = total(c), lt = +c.lt || 0, W = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
    var on = String(c.days || '').split(/\s*–\s*/).filter(function (x) { return W.indexOf(x) >= 0; });
    var at = [8, 16, 24, 30].filter(function (x) { return x <= t && x > n && !(lt && lt < x && x - lt <= 3); })[0];
    if (!at || !on.length || !n) return null;
    var d = today();
    for (var left = at - n, i = 0; left > 0 && i < 200; i++) { d.setDate(d.getDate() + 1); if (on.indexOf(W[d.getDay()]) >= 0) left--; }
    return { d: d, sure: false, at: at };
  }
  function testTag(c) {
    var t = nextTest(c); if (!t) return [];
    var wd = t.d.toLocaleString('en', { weekday: 'short' });
    return [el('div', { class: 'tst' + (t.sure ? '' : ' est'), title: t.sure ? 'From the teaching schedule' : 'Not in the schedule yet: estimated for lesson ' + t.at },
      ['Speaking test', el('b', {}, [(t.sure ? '' : '~ ') + wd + ' ' + dm(t.d)])])];
  }
  function card(c, links) {
    return el('div', { class: 'cc' }, [el('div', { class: 'top' }, [el('div', {}, [el('h3', {}, [c.lop]), el('p', {}, [daysEn(c.days)])])].concat(testTag(c)))]
      .concat(lessons(c), ended(c), links));
  }
  /* Luyện Cambridge + Góc tự học ở nhà. share = true: thêm copy link, mã QR, poster (Teaching Map, văn phòng) */
  var ROOT = new URL('../', document.currentScript.src).href, WEB = 'https://anhngupeekaboo.github.io/peekabooworksheets/';
  var STUDY = [
    { t: 'Cambridge practice', d: 'Starters · Movers · Flyers · KET · PET', p: '', k: 'cambridge' },
    { t: 'Self-study at home', d: 'Razkids · Acellus · Little Fox · TAK12 · Tiếng Anh 123 · Flyer', p: 'goc-tu-hoc/', k: 'tu-hoc' }];
  function copyText(t, b) {
    var old = b.textContent, ok = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = old; }, 1800); };
    var alt = function () { var a = el('textarea', { style: 'position:fixed;opacity:0' }); a.value = t; (b.closest('dialog') || document.body).append(a); a.select(); try { document.execCommand('copy'); ok(); } catch (e) {} a.remove(); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(ok, alt); else alt();
  }
  function shareDialog(x) {
    var d = el('dialog', { class: 'dlg w' }), url = WEB + x.p, qr = ROOT + 'share/qr-' + x.k + '.png', po = ROOT + 'share/poster-' + x.k + '.jpg';
    var cp = el('button', { class: 'btn', type: 'button' }, ['Copy link']), no = el('button', { class: 'btn white', type: 'button' }, ['Close']);
    cp.onclick = function () { copyText(url, cp); }; no.onclick = function () { d.close(); };
    d.addEventListener('close', function () { d.remove(); });
    d.append(el('h2', {}, [x.t]), el('p', { class: 'lk' }, [url]), el('div', { class: 'cta', style: 'margin-top:12px' }, [cp, no]),
      el('div', { class: 'shr' }, [
        el('div', {}, [el('img', { src: qr, alt: 'QR code', width: 600, height: 600 }), el('a', { class: 'btn', href: qr, download: 'Peekaboo-QR-' + x.k + '.png' }, ['Download QR'])]),
        el('div', {}, [el('img', { src: po, alt: 'Poster', width: 1080, height: 1920 }), el('a', { class: 'btn', href: po, download: 'Peekaboo-poster-' + x.k + '.jpg' }, ['Download poster'])])]));
    document.body.append(d); d.showModal();
  }
  function study(share) {
    return el('div', { class: 'std' }, STUDY.map(function (x) {
      var row = [el('a', { class: 'pill solid', href: ROOT + x.p, target: '_blank', rel: 'opener' }, ['Open'])];
      if (share) {
        var c = el('button', { class: 'pill', type: 'button' }, ['Copy link']), q = el('button', { class: 'pill', type: 'button' }, ['QR code & poster']);
        c.onclick = function () { copyText(WEB + x.p, c); }; q.onclick = function () { shareDialog(x); }; row.push(c, q);
      }
      return el('div', {}, [el('h3', {}, [x.t]), el('p', {}, [x.d]), el('div', { class: 'row' }, row)]);
    }));
  }
  function printNote() { return el('p', { class: 'note' }, ['Giáo viên cần in tài liệu thì nhắn văn phòng hỗ trợ nhé']); }
  window.PKC = { study: study, printNote: printNote, el: el, old: old, card: card, nextTest: nextTest, isEnded: isEnded };
})();
