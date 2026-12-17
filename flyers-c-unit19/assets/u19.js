/* PEEKABOO Unit 19 shared helpers + 3-round quiz engine */
(function(){
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $ = id => document.getElementById(id);
window.P = { esc, $ };

/* ---------- zoom + student name ---------- */
const ZK = "peekaboo-u19-zoom", NK = "peekaboo-student-name";
let z = 100; try { z = +localStorage.getItem(ZK) || 100; } catch(e) {}
function applyZoom(){ document.documentElement.style.fontSize = (16 * z / 100) + "px"; const l = $("zoomv"); if (l) l.textContent = z + "%"; }
applyZoom();
document.addEventListener("DOMContentLoaded", () => {
  const zb = $("zoom");
  if (zb) {
    zb.innerHTML = '<button type="button" data-z="-10" aria-label="Thu nhỏ chữ">A−</button><span id="zoomv">100%</span><button type="button" data-z="10" aria-label="Phóng to chữ">A+</button>';
    zb.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; z = Math.max(70, Math.min(160, z + +b.dataset.z)); try { localStorage.setItem(ZK, z); } catch(e) {} applyZoom(); });
    applyZoom();
  }
  const n = $("stname");
  if (n) { try { n.value = localStorage.getItem(NK) || ""; } catch(e) {} n.addEventListener("input", () => { try { localStorage.setItem(NK, n.value); } catch(e) {} }); }
});

let tt;
P.toast = msg => { const t = $("toast"); if (!t) return; t.textContent = msg; t.classList.remove("hidden"); clearTimeout(tt); tt = setTimeout(() => t.classList.add("hidden"), 2600); };

/* ---------- answer normalising ---------- */
P.norm = s => String(s || "").toLowerCase().replace(/[’‘`´]/g, "'")
  .replace(/\bdon't\b/g, "do not").replace(/\bdoesn't\b/g, "does not")
  .replace(/[.!?,;:"]/g, " ").replace(/\s+/g, " ").trim();

/* ---------- quiz engine ---------- */
P.quiz = function(L){
  const QS = [];               // flat list of gradable questions
  L.sections.forEach(s => (s.questions || []).forEach(q => { q._sec = s; QS.push(q); }));
  const N = QS.length;
  const S = { phase: "first", sel: {}, r1: {}, r2: {} };
  let lastFocus = null;

  const isChoice = q => Array.isArray(q.options);
  const blanksOf = q => q.blanks || [q.accept];
  const inputs = q => blanksOf(q).map((b, k) => document.getElementById("in-" + q.id + "-" + k));
  const answered = q => isChoice(q) ? S.sel[q.id] != null : inputs(q).every(i => i && i.value.trim() !== "");
  const correct = q => isChoice(q) ? S.sel[q.id] === q.answer
    : inputs(q).every((inp, k) => blanksOf(q)[k].some(a => P.norm(a) === P.norm(inp.value)));
  const okFinal = q => !!(S.r1[q.id] || S.r2[q.id]);
  const locked = q => S.phase === "first" ? false : S.phase === "retry" ? !!S.r1[q.id] : true;
  const showMark = q => S.phase === "first-done" ? (S.r1[q.id] ? "ok" : "bad")
    : S.phase === "retry" ? (S.r1[q.id] ? "ok" : "")
    : (S.phase === "retry-done" || S.phase === "final") ? (okFinal(q) ? "ok" : "bad") : "";
  const ansText = q => isChoice(q) ? q.options[q.answer] : blanksOf(q).map(b => b[0]).join(" … ");

  /* ----- builders ----- */
  function gapInput(q, k, cls){
    const dis = locked(q) ? "disabled" : "";
    return `<input id="in-${q.id}-${k}" class="${cls || ""}" data-q="${q.id}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Câu ${q.n}${blanksOf(q).length > 1 ? " ô " + (k + 1) : ""}" ${dis}>`;
  }
  function markHtml(q){ const m = showMark(q); return m ? `<span class="mark ${m}">${m === "ok" ? "✓" : "✗"}</span>` : ""; }
  function explainHtml(q){
    if (S.phase !== "final") return "";
    return `<div class="explain"><span class="ans">Đáp án ${q.n}: ${esc(ansText(q))}</span>${okFinal(q) ? " · con làm đúng 🎉" : " · con đã chọn sai"}<br>${q.explain}</div>`;
  }
  function optButtons(q, letters){
    return q.options.map((o, i) => {
      let c = "opt"; if (S.sel[q.id] === i) c += " sel"; if (S.phase === "final" && i === q.answer) c += " right";
      return `<button type="button" class="${c}" data-q="${q.id}" data-i="${i}" ${locked(q) ? "disabled" : ""}>${letters ? `<b>${"ABC"[i]}</b>` : ""}${esc(o)}</button>`;
    }).join("");
  }
  function storyText(s){
    return s.text.replace(/\[\[(\w+)\]\]/g, (mm, id) => {
      if (id === "ex") return `<span class="gap"><span class="num ex">0</span><span class="gapx">${esc(s.example)}</span></span>`;
      const q = s.questions.find(x => x.id === id);
      if (s.type === "p4") {
        const v = S.sel[q.id] != null ? esc(q.options[S.sel[q.id]]) : "&nbsp;";
        const m = showMark(q);
        return `<span class="gap"><span class="num">${q.n}</span><a class="pick ${m}" id="pk-${q.id}" href="#row-${q.id}">${v}</a></span>`;
      }
      const m = showMark(q);
      return `<span class="gap ${m}"><span class="num">${q.n}</span>${gapInput(q, 0)}</span>`;
    });
  }
  function section(s){
    let h = `<div class="card"><h2>${esc(s.title || "")}</h2>`;
    if (s.instr) h += `<p class="instr">${s.instr}</p>`;
    if (s.instrVn) h += `<p class="vn">${s.instrVn}</p>`;
    if (s.type === "p3") {
      h += `<div class="wordbox" id="wb">${s.wordbox.map(w => `<button type="button" class="chip${w === s.example ? " ex" : ""}" data-chip="${esc(w)}" ${w === s.example ? "disabled" : ""}>${esc(w)}</button>`).join("")}</div>`;
      h += `<div class="story">${storyText(s)}</div>`;
      h += s.questions.map(explainHtml).join("");
    } else if (s.type === "p4") {
      h += `<div class="story">${storyText(s)}</div><h3>Chọn từ đúng cho mỗi chỗ trống</h3><div class="rows4">`;
      h += `<div class="q ex"><span class="num ex">0</span><div class="opts">${s.exOptions.map(o => `<button type="button" class="opt${o === s.example ? " sel" : ""}" disabled>${esc(o)}</button>`).join("")}</div></div>`;
      h += s.questions.map(q => `<div class="q ${showMark(q)}" id="row-${q.id}"><span class="num">${q.n}</span><div class="opts">${optButtons(q, false)}${markHtml(q)}</div>${S.phase === "final" ? `<div class="full">${explainHtml(q)}</div>` : ""}</div>`).join("");
      h += `</div>`;
    } else if (s.type === "tick" || s.type === "mcq") {
      if (s.example) h += `<div class="q ex"><div class="qtext"><span class="num ex">0</span>${s.example.prompt}</div><div class="opts">${s.example.options.map((o, i) => `<button type="button" class="opt${i === s.example.answer ? " sel" : ""}" disabled><b>${"ABC"[i]}</b>${esc(o)}</button>`).join("")}</div></div>`;
      h += s.questions.map(q => `<div class="q ${showMark(q)}" id="row-${q.id}"><div class="qtext"><span class="num">${q.n}</span>${q.prompt}${markHtml(q)}</div><div class="opts ${s.type === "tick" ? "col" : ""}">${optButtons(q, s.type === "mcq")}</div>${explainHtml(q)}</div>`).join("");
    } else if (s.type === "fill") {
      if (s.example) h += `<div class="q ex"><div class="qtext story" style="line-height:2"><span class="num ex">0</span>${s.example}</div></div>`;
      h += s.questions.map(q => {
        let k = 0;
        const t = q.text.replace(/\[\[\]\]/g, () => { const kk = k++; return `<span class="gap ${showMark(q)}">${gapInput(q, kk, q.w ? q.w[kk] : "")}</span>`; });
        return `<div class="q ${showMark(q)}" id="row-${q.id}"><div class="qtext story" style="line-height:2"><span class="num">${q.n}</span>${t}${markHtml(q)}</div>${explainHtml(q)}</div>`;
      }).join("");
    }
    return h + `</div>`;
  }

  /* ----- render ----- */
  const keep = {};
  function snapshot(){ QS.forEach(q => { if (!isChoice(q)) inputs(q).forEach((i, k) => { if (i) keep[q.id + "-" + k] = i.value; }); }); }
  function render(){
    snapshot();
    const st = [["first","1 · First Attempt","Làm bài, xem điểm"],["retry","2 · Retry","Chỉ làm lại câu sai"],["final","3 · Final Review","Đáp án + giải thích"]];
    const idx = { "first": 0, "first-done": 0, "retry": 1, "retry-done": 1, "final": 2 }[S.phase];
    let h = `<div class="steps">${st.map((x, i) => `<div class="step ${i === idx ? "on" : i < idx ? "done" : ""}"><b>${x[1]}</b>${x[2]}</div>`).join("")}</div>`;
    h += banner();
    h += L.sections.map(section).join("");
    $("practice").innerHTML = h;
    QS.forEach(q => { if (!isChoice(q)) inputs(q).forEach((i, k) => { if (i && keep[q.id + "-" + k] != null) i.value = keep[q.id + "-" + k]; if (S.phase === "final" && i && !okFinal(q)) i.title = "Đáp án: " + blanksOf(q)[k][0]; }); });
    chipsUsed(); bar();
  }
  function score(){ return QS.filter(okFinal).length; }
  function banner(){
    const n1 = QS.filter(q => S.r1[q.id]).length;
    if (S.phase === "first") return `<div class="banner"><b>Vòng 1 · First Attempt:</b> làm hết ${N} câu rồi bấm <b>Nộp bài</b>. Con sẽ thấy điểm và câu đúng/sai, nhưng chưa thấy đáp án.</div>`;
    if (S.phase === "first-done") return `<div class="banner ${n1 === N ? "ok" : ""}"><div class="big">${n1}/${N}</div>${n1 === N ? "Tuyệt vời! Con làm đúng hết. Bấm <b>Final Review</b> để xem giải thích." : `Con đúng ${n1} câu. Bấm <b>Retry</b> để làm lại ${N - n1} câu sai (câu đúng được giữ nguyên).`}</div>`;
    if (S.phase === "retry") return `<div class="banner"><b>Vòng 2 · Retry:</b> chỉ các câu sai được mở lại. Làm xong bấm <b>Nộp lại</b>.</div>`;
    const sc = score();
    if (S.phase === "retry-done") return `<div class="banner ${sc === N ? "ok" : ""}"><div class="big">${sc}/${N}</div>Lần 1: ${n1}/${N} · Sau khi làm lại: ${sc}/${N}. Bấm <b>Final Review</b> để xem đáp án và giải thích tiếng Việt.</div>`;
    return `<div class="banner ok"><div class="big">${sc}/${N}</div><b>Final Review:</b> đáp án đúng được tô xanh, mỗi câu có giải thích tiếng Việt bên dưới. Lần 1: ${n1}/${N}.</div>`;
  }
  function bar(){
    const name = ($("stname") && $("stname").value.trim()) || "";
    const done = QS.filter(answered).length;
    let btn = "";
    if (S.phase === "first") btn = `<button class="btn pink" data-act="submit1">📮 Nộp bài</button>`;
    else if (S.phase === "first-done") btn = QS.every(q => S.r1[q.id]) ? `<button class="btn mint" data-act="final">📖 Final Review</button>` : `<button class="btn pink" data-act="retry">🔁 Retry câu sai</button>`;
    else if (S.phase === "retry") btn = `<button class="btn pink" data-act="submit2">📮 Nộp lại</button>`;
    else if (S.phase === "retry-done") btn = `<button class="btn mint" data-act="final">📖 Final Review</button>`;
    else btn = `<button class="btn ghost" data-act="reset">↺ Làm lại từ đầu</button>`;
    $("bar").innerHTML = `<div class="in"><div class="info">${name ? `👧 <b>${esc(name)}</b> · ` : ""}Đã làm <b>${done}/${N}</b>${S.phase !== "first" ? ` · Điểm <b>${S.phase === "first-done" ? QS.filter(q => S.r1[q.id]).length : score()}/${N}</b>` : ""}</div><div class="row">${btn}</div></div>`;
  }
  function chipsUsed(){
    const used = new Set(); QS.forEach(q => { if (!isChoice(q)) inputs(q).forEach(i => { if (i && i.value.trim()) used.add(P.norm(i.value)); }); });
    document.querySelectorAll(".chip[data-chip]").forEach(c => { if (!c.classList.contains("ex")) c.classList.toggle("used", used.has(P.norm(c.dataset.chip))); });
  }

  /* ----- actions ----- */
  function act(a){
    const open = QS.filter(q => !locked(q));
    if (a === "submit1" || a === "submit2") {
      const miss = open.filter(q => !answered(q)).length;
      if (miss && !S.warned) { S.warned = 1; P.toast(`Còn ${miss} câu chưa làm. Bấm nộp lần nữa nếu con muốn nộp luôn.`); return; }
      S.warned = 0;
      if (a === "submit1") { QS.forEach(q => S.r1[q.id] = correct(q)); S.phase = "first-done"; }
      else { open.forEach(q => S.r2[q.id] = correct(q)); S.phase = "retry-done"; }
      render(); window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (a === "retry") {
      QS.filter(q => !S.r1[q.id]).forEach(q => { delete S.sel[q.id]; blanksOf(q).forEach((b, k) => delete keep[q.id + "-" + k]); });
      snapshotClear();
      S.phase = "retry"; render(); const f = QS.find(q => !S.r1[q.id]); if (f) { const r = document.getElementById("row-" + f.id) || document.getElementById("in-" + f.id + "-0"); if (r) r.scrollIntoView({ behavior: "smooth", block: "center" }); }
    } else if (a === "final") { S.phase = "final"; render(); window.scrollTo({ top: 0, behavior: "smooth" }); }
    else if (a === "reset") { S.phase = "first"; S.sel = {}; S.r1 = {}; S.r2 = {}; for (const k in keep) delete keep[k]; QS.forEach(q => { if (!isChoice(q)) inputs(q).forEach(i => { if (i) i.value = ""; }); }); render(); window.scrollTo({ top: 0 }); }
  }
  function snapshotClear(){ QS.filter(q => !S.r1[q.id] && !isChoice(q)).forEach(q => inputs(q).forEach(i => { if (i) i.value = ""; })); }

  document.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.act) return act(b.dataset.act);
    if (b.dataset.chip != null && b.closest("#practice")) {
      let t = lastFocus && !lastFocus.disabled && document.body.contains(lastFocus) && !lastFocus.value.trim() ? lastFocus : null;
      if (!t) t = [...document.querySelectorAll("#practice .story input")].find(i => !i.disabled && !i.value.trim());
      if (!t) { P.toast("Hãy chạm vào một chỗ trống trước, rồi chọn từ."); return; }
      t.value = b.dataset.chip; t.dispatchEvent(new Event("input", { bubbles: true }));
      const nx = [...document.querySelectorAll("#practice .story input")].find(i => !i.disabled && !i.value.trim());
      lastFocus = nx || t; if (nx) nx.focus({ preventScroll: true });
      return;
    }
    if (b.dataset.q && b.dataset.i != null) {
      const q = QS.find(x => x.id === b.dataset.q); if (!q || locked(q)) return;
      S.sel[q.id] = +b.dataset.i;
      b.parentElement.querySelectorAll(".opt").forEach(o => o.classList.toggle("sel", o === b));
      const pk = document.getElementById("pk-" + q.id); if (pk) pk.textContent = q.options[S.sel[q.id]];
      bar();
    }
  });
  document.addEventListener("focusin", e => { if (e.target.matches("#practice input[data-q]")) lastFocus = e.target; });
  document.addEventListener("input", e => { if (e.target.matches("#practice input[data-q]")) { chipsUsed(); bar(); } if (e.target.id === "stname") bar(); });
  document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches("#practice input[data-q]")) { const all = [...document.querySelectorAll("#practice input[data-q]:not(:disabled)")]; const n = all[all.indexOf(e.target) + 1]; if (n) n.focus(); else e.target.blur(); } });

  /* theory / practice tabs */
  if (L.theory) {
    $("tabs").innerHTML = `<button type="button" data-tab="theory" class="on">📒 Phần 1 · Công thức</button><button type="button" data-tab="practice">✍️ Phần 2 · Luyện tập</button>`;
    $("theory").innerHTML = L.theory;
    $("tabs").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; show(b.dataset.tab); });
    function show(t){ $("tabs").querySelectorAll("button").forEach(x => x.classList.toggle("on", x.dataset.tab === t)); $("theory").classList.toggle("hidden", t !== "theory"); $("practice").classList.toggle("hidden", t !== "practice"); $("bar").classList.toggle("hidden", t !== "practice"); window.scrollTo({ top: 0 }); }
    P.showTab = show;
    document.addEventListener("click", e => { const g = e.target.closest("[data-goto]"); if (g) show(g.dataset.goto); });
    render(); show("theory");
  } else render();
  P.S = S; P.QS = QS; P.render = render; P.act = act;
};
})();
