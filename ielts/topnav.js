/* IELTS lesson: thanh exercise trên đầu bài, mỗi lần chỉ hiện 1 exercise */
(function(){
  var css='.pk-xb{position:sticky;z-index:19;background:#32469D;box-shadow:0 4px 12px rgba(20,30,80,.2);font-family:Nunito,sans-serif}'+
  '.pk-xb .in{max-width:1100px;margin:0 auto;padding:8px max(2vw,10px);display:flex;flex-wrap:wrap;gap:8px 14px}'+
  '.pk-xb .g{display:flex;align-items:center;gap:6px;flex-wrap:wrap}'+
  '.pk-xb .g>b{font:900 12.5px Nunito,sans-serif;color:#FFD204;text-transform:uppercase;white-space:nowrap}'+
  '.pk-xb a{display:inline-flex;gap:6px;align-items:center;background:rgba(255,255,255,.12);color:#fff;text-decoration:none;border:2px solid rgba(255,255,255,.3);border-radius:999px;padding:4px 11px;font:800 13.5px Nunito,sans-serif;white-space:nowrap}'+
  '.pk-xb a i{font-style:normal;background:#fff;color:#32469D;border-radius:999px;padding:0 6px;font-size:12px}'+
  '.pk-xb a:hover{border-color:#FFD204}'+
  '.pk-xb a.on{background:#FFD204;border-color:#FFD204;color:#22264A}.pk-xb a.on i{background:#32469D;color:#fff}'+
  '.pk-xb a.seen:not(.on):after{content:"✓";color:#86efac;font-weight:900}'+
  '.pk-xn{display:flex;justify-content:space-between;gap:10px;margin:16px 0 26px}'+
  '.pk-xn a{background:#32469D;color:#fff;text-decoration:none;border-radius:12px;padding:10px 16px;font:800 15px Nunito,sans-serif}'+
  '.pk-xn a.nx{background:#FFD204;color:#22264A;margin-left:auto}'+
  '.pk-off{display:none!important}'+
  '@media (max-width:700px){.pk-xb.vB .tabs{flex-wrap:nowrap!important}.pk-xb.vB .tabs button{padding:7px 9px;font-size:12.5px}.pk-xb .in{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}.pk-xb .in::-webkit-scrollbar{display:none}.pk-xb .g{flex-wrap:nowrap;flex:none}.pk-xb a,.pk-xb .g>b{flex:none}}'+
  '.pk-xb.vB .in{display:block;padding:0}'+
  '.pk-xb.vB .tabs{display:flex;gap:4px;padding:8px max(2vw,10px) 0;overflow-x:auto;scrollbar-width:none}'+
  '.pk-xb.vB .tabs button{flex:none;border:0;border-radius:12px 12px 0 0;padding:9px 16px;background:rgba(255,255,255,.14);color:#fff;font:900 14px Nunito,sans-serif;cursor:pointer}'+
  '.pk-xb.vB .tabs button.on{background:#FFF9DE;color:#32469D}'+
  '.pk-xb.vB .tabs button small{display:block;font:800 11px Nunito,sans-serif;opacity:.75}'+
  '.pk-xb.vB .sub{background:#FFF9DE;padding:8px max(2vw,10px);display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;border-bottom:3px solid #FFD204}'+
  '.pk-xb.vB .sub a{flex:none;background:#fff;color:#22264A;border:2px solid #dfe4ff}.pk-xb.vB .sub a i{background:#32469D;color:#fff}'+
  '.pk-xb.vB .sub a.on{background:#FFD204;border-color:#FFD204}'+
  '.pk-xb.vC{background:#fff;border-bottom:3px solid #32469D}'+
  '.pk-xb.vC .in{flex-wrap:nowrap;overflow-x:auto;gap:0;padding:10px max(2vw,10px) 8px;scrollbar-width:none}'+
  '.pk-xb.vC .c{flex:1 0 118px;position:relative;text-align:center;text-decoration:none;display:block;background:none;border:0;border-radius:0;padding:0 4px;color:#22264A;white-space:normal}'+
  '.pk-xb.vC .c:before{content:"";position:absolute;top:17px;left:-50%;right:50%;height:4px;background:#dfe4ff;z-index:0}'+
  '.pk-xb.vC .c:first-child:before{display:none}'+
  '.pk-xb.vC .c i{position:relative;z-index:1;display:inline-flex;align-items:center;justify-content:center;min-width:38px;height:38px;border-radius:999px;background:#E8ECFF;color:#32469D;font:900 13px Nunito,sans-serif;padding:0 8px;border:3px solid #fff;box-shadow:0 0 0 2px #dfe4ff}'+
  '.pk-xb.vC .c s{display:block;text-decoration:none;font:900 10.5px Nunito,sans-serif;color:#C2410C;text-transform:uppercase;margin-top:4px}'+
  '.pk-xb.vC .c span{display:block;font:800 12.5px/1.2 Nunito,sans-serif;margin-top:1px}'+
  '.pk-xb.vC .c.seen i{background:#32469D;color:#fff}.pk-xb.vC .c.seen:after{display:none}'+
  '.pk-xb.vC .c.on i{background:#FFD204;color:#22264A;box-shadow:0 0 0 3px #32469D}.pk-xb.vC .c.on span{color:#32469D}'+
  '@media print{.pk-xb,.pk-xn{display:none!important}.pk-off{display:block!important}}';
  function esc(t){return String(t).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';';});}
  function run(){
    var heads=[].slice.call(document.querySelectorAll('h2.stepH')); if(!heads.length) return;
    var s=document.createElement('style'); s.textContent=css; document.head.appendChild(s);
    var groups=[], all=[], n=0;
    heads.forEach(function(h,i){
      var lab=h.querySelector('.stepN'), name=h.textContent.replace(lab?lab.textContent:'','').trim().split(' – ')[0];
      var anchor=h.parentNode.id?h.parentNode:h, g={lab:lab?lab.textContent:'Bước '+(i+1),name:name,head:anchor,ex:[]}, el=anchor.nextElementSibling, last=null;
      while(el && !(el.querySelector&&el.querySelector('h2.stepH')) && !el.matches('nav.nav')){
        var t=el.matches('section.card')?el.querySelector('h2'):null, tag=t&&t.querySelector('.tag');
        if(t&&tag&&el.id!=='trbox'){
          if(!el.id) el.id='ex'+(++n);
          last={id:el.id,tag:tag.textContent.trim(),nm:t.textContent.replace(tag.textContent,'').trim().split(' – ')[0],els:[el],g:g};
          g.ex.push(last); all.push(last);
        } else if(last) last.els.push(el);
        el=el.nextElementSibling;
      }
      groups.push(g);
    });
    if(!all.length) return;
    var bar=document.createElement('div'); bar.className='pk-xb';
    var V=window.PK_XB||'B'; bar.className+=' v'+V;
    function chip(e){return '<a href="#'+e.id+'" data-x="'+e.id+'"><i>'+esc(e.tag)+'</i>'+esc(e.nm)+'</a>';}
    if(V==='B') bar.innerHTML='<div class="in"><div class="tabs">'+groups.map(function(g,i){return '<button type="button" data-g="'+i+'"><small>'+esc(g.lab)+'</small>'+esc(g.name)+'</button>';}).join('')+'</div><div class="sub"></div></div>';
    else if(V==='C') bar.innerHTML='<div class="in">'+all.map(function(e,k){return '<a class="c" href="#'+e.id+'" data-x="'+e.id+'"><i>'+(k+1)+'</i><s>'+esc(e.g.lab)+'</s><span>'+esc(/^\d/.test(e.tag)?e.tag+' · '+e.nm:e.tag)+'</span></a>';}).join('')+'</div>';
    else bar.innerHTML='<div class="in">'+groups.map(function(g){return '<div class="g"><b>'+esc(g.lab)+' · '+esc(g.name)+'</b>'+g.ex.map(chip).join('')+'</div>';}).join('')+'</div>';
    if(V==='B') bar.addEventListener('click',function(e){var b=e.target.closest('button[data-g]'); if(b) show(groups[+b.getAttribute('data-g')].ex[0].id,true);});
    var zb=document.querySelector('.zbar'); (zb?zb.parentNode:document.body).insertBefore(bar,zb?zb.nextSibling:document.body.firstChild);
    function top(){bar.style.top=(zb?zb.offsetHeight:0)+'px';} top(); addEventListener('resize',top);
    var st=document.querySelector('.steps'); if(st) st.classList.add('pk-off');
    var nav=document.createElement('div'); nav.className='pk-xn';
    var seen={}, key='pk-ex-seen:'+location.pathname; try{seen=JSON.parse(localStorage.getItem(key))||{};}catch(e){}
    function show(id,scroll){
      var cur=all.filter(function(e){return e.id===id;})[0]||all[0], k=all.indexOf(cur);
      groups.forEach(function(g){g.head.classList.toggle('pk-off',g!==cur.g);});
      all.forEach(function(e){e.els.forEach(function(x){x.classList.toggle('pk-off',e!==cur);});});
      var tr=document.getElementById('trbox'); if(tr) tr.classList.toggle('pk-off',cur.g!==groups[1]);
      var p=all[k-1], q=all[k+1];
      nav.innerHTML=(p?'<a href="#'+p.id+'" data-x="'+p.id+'">◀ '+esc(p.tag+' · '+p.nm)+'</a>':'')+(q?'<a class="nx" href="#'+q.id+'" data-x="'+q.id+'">Exercise tiếp: '+esc(q.tag+' · '+q.nm)+' ▶</a>':'');
      var lastEl=(tr&&cur.g===groups[1])?tr:cur.els[cur.els.length-1]; lastEl.parentNode.insertBefore(nav,lastEl.nextSibling);
      seen[cur.id]=1; try{localStorage.setItem(key,JSON.stringify(seen));}catch(e){}
      if(V==='B'){[].forEach.call(bar.querySelectorAll('.tabs button'),function(b,i){b.classList.toggle('on',groups[i]===cur.g);}); bar.querySelector('.sub').innerHTML=cur.g.ex.map(chip).join('');}
      [].forEach.call(bar.querySelectorAll('a'),function(a){var x=a.getAttribute('data-x'); a.classList.toggle('on',x===cur.id); a.classList.toggle('seen',!!seen[x]); if(x===cur.id&&a.scrollIntoView&&bar.scrollWidth) a.parentNode.parentNode.scrollLeft=a.offsetLeft-40;});
      if(history.replaceState) history.replaceState(null,'','#'+cur.id);
      if(scroll) scrollTo({top:Math.max(0,cur.g.head.getBoundingClientRect().top+scrollY-bar.getBoundingClientRect().bottom-10)});
      try{dispatchEvent(new Event('resize'));}catch(e){}
    }
    document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.pk-xb a,.pk-xn a'); if(!a) return; e.preventDefault(); show(a.getAttribute('data-x'),true);});
    var h=location.hash.slice(1), hit=all.filter(function(e){return e.id===h;})[0];
    if(!hit&&h){var hd=groups.filter(function(g){return g.head.id===h;})[0]; if(hd&&hd.ex[0]) h=hd.ex[0].id;}
    show(h,false);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
})();
