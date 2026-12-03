(function(){
  var root=document.documentElement,burger=document.querySelector('.nav-toggle'),bp=768;
  function close(){root.classList.remove('nav-open');if(burger)burger.setAttribute('aria-expanded','false');}
  function open(){root.classList.add('nav-open');if(burger)burger.setAttribute('aria-expanded','true');}
  if(burger){burger.addEventListener('click',function(){root.classList.contains('nav-open')?close():open();});}
  document.querySelectorAll('[data-close]').forEach(function(el){el.addEventListener('click',close);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  window.addEventListener('resize',function(){if(window.innerWidth>bp)close();});
  document.querySelectorAll('.faq-q').forEach(function(q){
    q.addEventListener('click',function(){var it=q.parentNode,on=it.classList.toggle('open');q.setAttribute('aria-expanded',on?'true':'false');});
  });
})();
