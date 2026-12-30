/* 📝 Planning table cho mọi bài Writing Story: đề bài và ảnh → bảng lập dàn ý → gợi ý → ô viết.
   Hàng ngang trên cùng: Verbs (1-2 từ), Place (1 từ), Feeling (1 từ, chỉ ảnh đầu và ảnh cuối). Cột trái: Picture 1-3; đề không có tranh thì Beginning, Middle, End.
   lookup/lookup.js nạp trên mọi trang, script tự nhận ra bài story. Chữ em ghi lưu trên máy (localStorage pkd); viet.js gửi kèm bài cho giáo viên qua PKDan.chu(ta). */
(function () {
  if (window.PKDan) return;
  var HANG = [['Verbs', '1–2 words', 2, [0, 1, 2]], ['Place', '1 word', 1, [0, 1, 2]], ['Feeling', '1 word', 1, [0, 2]]], TA = 'textarea:not(#cA):not(#cB)';
  var css = '.pkd{box-sizing:border-box;margin:16px 0;font:700 17px/1.4 Nunito,system-ui,sans-serif;color:#22264A;text-align:left}.pkd h3{font:800 21px/1.3 "Baloo 2",Nunito,sans-serif;color:#32469D;margin:0 0 8px}.pkd table{width:100%;border-collapse:separate;border-spacing:0;table-layout:fixed;background:#fff;border:2px solid #F2E3A6;border-radius:16px;overflow:hidden}.pkd :is(th,td){padding:8px;border:0;border-bottom:1px solid #F2E3A6;text-align:center;vertical-align:middle;background:none;color:inherit}.pkd tr:last-child>*{border-bottom:0}.pkd thead th{background:#FFD204;font-weight:800}.pkd th[scope=row]{text-align:left;background:#FFF9E3;font-weight:800}.pkd th small{display:block;font-weight:700;font-size:14px;color:#22264A}.pkd col:first-child{width:22%}.pkd input{box-sizing:border-box;width:100%;min-width:0;min-height:44px;font:700 17px/1.3 Nunito,sans-serif;color:#22264A;background:#fff;border:2px solid #CDD4EC;border-radius:10px;padding:6px 8px;text-align:center}.pkd input:focus{outline:3px solid #32469D;outline-offset:1px}.pkd .x{color:#5B5F80}.pkd p{margin:6px 0 0;min-height:1.4em;font-size:15px;color:#5B5F80}.pkd p:empty{display:none}.pkd-l{margin:12px 0 0;padding:12px 16px;background:#FFF9E3;border:2px solid #F0A92C;border-radius:16px}.pkd-l b{color:#32469D}.pkd-l ul{margin:4px 0 0;padding-left:22px}.pkd-l li{margin:2px 0}.pkd-g{margin:12px 0;font-size:17px}.pkd-g>summary{cursor:pointer;font-weight:800;color:#32469D;padding:8px 0}@media(max-width:560px){.pkd{font-size:15px}.pkd col:first-child{width:25%}.pkd :is(th,td){padding:6px 4px}.pkd input{font-size:16px;padding:6px 3px}.pkd th small{font-size:12.5px}}@media print{.pkd p{display:none}.pkd input{border:0;border-bottom:1px solid #999;border-radius:0}.pkd input::placeholder{color:transparent}}';
  var LUU_Y = ['Đặt tên cho nhân vật chính.', 'Kể theo thứ tự: First, Then, Next, Finally. Có chuyện bất ngờ: Suddenly.', 'Dùng từ nối: and, but, or.', 'Dùng while, when khi có 2 hành động.', 'Viết xong thì đặt tiêu đề.', 'Kiểm tra lại động từ, chính tả, dấu câu trước khi nộp bài.'];
  function el(t, a, k) { var e = document.createElement(t); for (var x in a || {}) if (a[x] != null) e.setAttribute(x, a[x]); [].concat(k == null ? [] : k).forEach(function (c) { if (c != null) e.append(c); }); return e; }
  function doc() { try { return JSON.parse(localStorage.getItem('pkd')) || {}; } catch (e) { return {}; } }
  function khoa(ta) { return window.PKNop ? PKNop.key(ta) : location.pathname + location.hash + '|' + ta.id; }
  function khungCua(ta) { return ta.closest('.card,section') || ta.parentNode; }
  function de(ta) { var n = khungCua(ta).cloneNode(true); n.querySelectorAll('.model,.pr-model,#models,#model,#md,#mdl,button,textarea,.tips,.tipbox,.pkd').forEach(function (x) { x.remove(); }); return n.textContent.replace(/\s+/g, ' '); }
  function story(ta) {
    if (/\/(placement-test|office|tong|giaovien|lesson-plan|bai-viet)\//.test(location.pathname)) return false;
    var spa = document.getElementById('app'), t = spa ? '' : document.title, d = de(ta);
    if (/three pictures/i.test(d)) return true; if (/Writing\W+Part [16]\b|E-?mail/i.test(t) && !/Part 7/.test(t)) return false;
    return /Part 7|\bstory\b/i.test(t) && /writ|part 7/i.test(t) || /(write|written)\b[^.?!]{0,60}\bstory\b|your story must/i.test(d);
  }
  function them(ta) {
    ta.dataset.pkd = '1'; if (!story(ta)) return;
    var c = khungCua(ta), con = [].slice.call(c.children), chua = con.filter(function (x) { return x.contains(ta); })[0] || ta, d = de(ta);
    var tr = [].filter.call(c.querySelectorAll('img'), function (i) { return !/boo\/|logo/.test(i.getAttribute('src') || '') && i.compareDocumentPosition(ta) & 4; }), coTranh = /pictures|tranh/i.test(d) && !/your story must/i.test(d) || /Part 7/.test(document.title);
    var cot = coTranh ? ['Picture 1', 'Picture 2', 'Picture 3'] : ['Beginning', 'Middle', 'End'], K = khoa(ta), cu = doc()[K] || [], o = [], bao = el('p', { role: 'status' });
    var than = cot.map(function (t, i) {
      return el('tr', {}, [el('th', { scope: 'row' }, t)].concat(HANG.map(function (h, r) {
        if (h[3].indexOf(i) < 0) return el('td', { class: 'x' }, '–');
        var n = el('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', maxlength: '30', 'aria-label': h[0] + ', ' + t }), k = r * 3 + i; n.value = cu[k] || ''; o[k] = n;
        n.addEventListener('input', function () {
          var w = n.value.replace(/^\s+/, '').split(/\s+/), du = w.length > h[2] && w[h[2]]; bao.textContent = '';
          if (du) { n.value = w.slice(0, h[2]).join(' '); bao.textContent = h[0] + ': chỉ ghi ' + (h[2] > 1 ? '1 đến 2 từ' : '1 từ') + ' thôi nhé.'; }
          var a = doc(), v = []; for (var j = 0; j < 9; j++) v[j] = o[j] ? o[j].value.trim() : ''; delete a[K]; if (v.join('')) a[K] = v;
          Object.keys(a).slice(0, -80).forEach(function (x) { delete a[x]; }); try { localStorage.setItem('pkd', JSON.stringify(a)); } catch (e) {}
        }); return el('td', {}, n);
      })));
    });
    var bang = el('div', { class: 'pkd', lang: 'en' }, [el('h3', {}, 'Planning table'), el('table', {}, [el('colgroup', {}, [el('col'), el('col'), el('col'), el('col')]), el('thead', {}, el('tr', {}, [el('td')].concat(HANG.map(function (h) { return el('th', { scope: 'col' }, [h[0], el('small', {}, h[1])]); })))), el('tbody', {}, than)]), bao, el('div', { class: 'pkd-l', lang: 'vi' }, [el('b', {}, 'Lưu ý'), el('ul', {}, LUU_Y.map(function (t) { return el('li', {}, t); }))])]);
    /* đặt ngay sau ảnh; phần gợi ý nằm giữa ảnh và ô viết thì gập lại để em tự điền bảng trước */
    var anh = tr.length && con.filter(function (x) { return x.contains(tr[tr.length - 1]); })[0];
    if (anh && anh !== chua) {
      anh.after(bang); var giua = [], x = bang.nextElementSibling; while (x && x !== chua) { giua.push(x); x = x.nextElementSibling; }
      if (chua === ta && giua.length && giua.every(function (y) { return !y.querySelector('input,select,button'); })) { var g = el('details', { class: 'pkd-g' }, el('summary', {}, 'Gợi ý')); bang.after(g); giua.forEach(function (y) { g.append(y); }); }
    } else ta.before(bang);
  }
  /* "Verbs: a | b | c / Place: … / Feeling: a | c", trống thì trả '' */
  function chu(ta) { var v = doc()[khoa(ta)]; if (!v || !v.join('')) return ''; return HANG.map(function (h, r) { return h[0] + ': ' + h[3].map(function (i) { return String(v[r * 3 + i] || '–').replace(/[\/|\]\[]/g, ' '); }).join(' | '); }).join(' / '); }
  window.PKDan = { chu: chu, story: story };
  function quet() { var a = document.querySelectorAll(TA + ':not([data-pkd])'); if (a.length && !document.getElementById('pkd-css')) document.head.append(el('style', { id: 'pkd-css' }, css)); a.forEach(function (t) { if (!t.closest('.pka-box,.pkt-box,.pkt-pan')) them(t); }); }
  quet(); var app = document.getElementById('app'), h = null; if (app) new MutationObserver(function () { if (!h) h = setTimeout(function () { h = null; quet(); }, 150); }).observe(app, { childList: true, subtree: true });
})();
