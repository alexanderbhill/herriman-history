(function(){
  var list=document.getElementById('voices'), chips=document.querySelectorAll('.chips button'), count=document.getElementById('vcount');
  if(!list||!window.HOH)return;
  var LABEL={old:'Old Herriman',arriving:'Getting here',neighbors:'Neighbors',school:'School',advice:'Advice'};
  function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
  window.HOH.forEach(function(v,i){
    var el=document.createElement('figure');el.className='voice';el.dataset.tag=v.tag;
    var body='<blockquote'+(v.lang?' lang="'+v.lang+'"':'')+'><p>'+esc(v.q)+'</p></blockquote>';
    if(v.en)body+='<blockquote class="tr" lang="en" hidden><p>'+esc(v.en)+'</p></blockquote>';
    el.innerHTML='<span class="tag">'+LABEL[v.tag]+'</span>'+body+
      '<figcaption><b>'+esc(v.n)+'</b><span>'+esc(v.who)+'</span></figcaption>'+
      '<div class="vacts">'+(v.en?'<button type="button" class="tbtn" aria-pressed="false">Read in English</button>':'')+
      '<a href="/downloads/humans-of-herriman.pdf#page='+v.p+'" target="_blank" rel="noopener">Full story, page '+v.p+'</a></div>';
    list.appendChild(el);
  });
  list.addEventListener('click',function(e){
    var b=e.target.closest('.tbtn');if(!b)return;
    var f=b.closest('.voice'),o=f.querySelector('blockquote:not(.tr)'),t=f.querySelector('.tr'),on=t.hidden;
    t.hidden=!on;o.hidden=on;b.setAttribute('aria-pressed',on);b.textContent=on?'Leer en espa\u00f1ol':'Read in English';
  });
  function show(tag){
    var n=0;[].forEach.call(list.children,function(f){var s=tag==='all'||f.dataset.tag===tag;f.hidden=!s;if(s)n++;});
    count.textContent=n+(n===1?' voice':' voices');
    [].forEach.call(chips,function(c){c.setAttribute('aria-pressed',c.dataset.tag===tag);});
  }
  [].forEach.call(chips,function(c){c.addEventListener('click',function(){show(c.dataset.tag);});});
  show('all');
})();
