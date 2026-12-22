/* Thẻ lớp dùng chung cho cổng giáo viên (giaovien/) và trang văn phòng (office/). */
(function () {
  function el(t, a, kids) { var e = document.createElement(t); for (var k in a || {}) e.setAttribute(k, a[k]); (kids || []).forEach(function (c) { e.append(c); }); return e; }
  /* lớp còn học lộ trình cũ (24 buổi): giữ đúng link lesson plan cũ, dù tab "📚 Lesson plan" đổi sang bản mới */
  var OLD_GRF_MOVERS_B = 'https://drive.google.com/file/d/1DjoESRJ5-3s-slrEs4X_7YLJnaqeqYuJ/view';
  var OLD = { 'GRF MOVERS B32': OLD_GRF_MOVERS_B, 'GRF MOVERS B9': OLD_GRF_MOVERS_B };
  function old(c) { return OLD[String(c.lop).toUpperCase().trim()] || ''; }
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
  window.PKC = { el: el, old: old, card: card, nextTest: nextTest, isEnded: isEnded };
})();
