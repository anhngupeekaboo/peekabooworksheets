/* bài về nhà theo trình tự mới: ba bước Pre · While · Post trên một trang */
(function(){
const $$=s=>[...document.querySelectorAll(s)];
window.BV={stages(){
 const show=(n,go)=>{$$('.sgs').forEach(x=>x.hidden=x.dataset.s!==String(n));$$('#sgn button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.g===String(n)));$$('audio').forEach(a=>a.pause());if(go)document.getElementById('sgn').scrollIntoView({block:'start'})};
 $$('[data-g]').forEach(b=>b.onclick=()=>show(+b.dataset.g,true));
 /* bước nào nộp hết các bài thì số của bước đó chuyển xanh */
 document.addEventListener('pk:score',e=>{const s=e.detail.el.closest('.sgs');if(!s)return;const f=[...s.querySelectorAll('.sbar')];if(f.length&&f.every(x=>x.querySelector('.pill')))document.querySelector('#sgn [data-g="'+s.dataset.s+'"]').classList.add('ok')});
 show(0)}};
})();
