(function(){
  var tabs=[].slice.call(document.querySelectorAll('.tabs .tab'));
  var panels=[].slice.call(document.querySelectorAll('.panel'));
  function go(n){
    n=String(n);
    tabs.forEach(function(t){
      var on=t.getAttribute('data-t')===n;
      t.className='tab'+(on?' on':'');
      t.setAttribute('aria-selected',on?'true':'false');
    });
    panels.forEach(function(p){p.className='panel'+(p.id==='tab'+n?' on':'');});
    if(window.scrollY>80){window.scrollTo({top:0,behavior:'smooth'});}
  }
  tabs.forEach(function(t){t.addEventListener('click',function(){go(t.getAttribute('data-t'));});});

  var cases=[].slice.call(document.querySelectorAll('.case'));
  var out=document.getElementById('case-out');
  function placeOut(c){
    if(!out){return;}
    var numEl=c.querySelector('.cn');
    out.setAttribute('data-n',numEl?numEl.textContent.trim():'');
    out.textContent=c.getAttribute('data-out')||'';
    if(c.nextElementSibling!==out){c.parentNode.insertBefore(out,c.nextElementSibling);}
    out.classList.remove('pulse');
    void out.offsetWidth;
    out.classList.add('pulse');
    var r=out.getBoundingClientRect();
    var vh=window.innerHeight||document.documentElement.clientHeight;
    if(r.top<8||r.bottom>vh-8){
      try{out.scrollIntoView({behavior:'smooth',block:'nearest'});}catch(e){out.scrollIntoView(false);}
    }
  }
  cases.forEach(function(c){
    c.addEventListener('click',function(){
      cases.forEach(function(x){x.classList.remove('sel');x.setAttribute('aria-pressed','false');});
      c.classList.add('sel');c.setAttribute('aria-pressed','true');
      placeOut(c);
    });
  });
  var initSel=document.querySelector('.case.sel');
  if(initSel&&out&&initSel.nextElementSibling!==out){
    var initNum=initSel.querySelector('.cn');
    out.setAttribute('data-n',initNum?initNum.textContent.trim():'');
    initSel.parentNode.insertBefore(out,initSel.nextElementSibling);
  }

  var chks=[].slice.call(document.querySelectorAll('.chk li'));
  chks.forEach(function(li){
    li.setAttribute('role','checkbox');
    li.setAttribute('tabindex','0');
    li.setAttribute('aria-checked','false');
    function tog(){
      var on=li.classList.toggle('on');
      li.setAttribute('aria-checked',on?'true':'false');
    }
    li.addEventListener('click',tog);
    li.addEventListener('keydown',function(e){
      if(e.key==='Enter'||e.key===' '){e.preventDefault();tog();}
    });
  });
})();
