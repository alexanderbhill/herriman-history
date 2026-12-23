(function(){
  var list=document.getElementById('voices');
  if(!list||!window.HOH)return;
  function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');}
  window.HOH.forEach(function(v,i){
    var el=document.createElement('figure');el.className='voice'+(v.img?'':' noimg')+(i===0?' lead':'');
    var body='<blockquote'+(v.lang?' lang="'+v.lang+'"':'')+'><p>'+esc(v.q)+'</p></blockquote>';
    if(v.en)body+='<blockquote class="tr" lang="en" hidden><p>'+esc(v.en)+'</p></blockquote>';
    el.innerHTML=(v.img?'<img src="/images/'+v.img+'.jpg" alt="'+esc(v.alt||'')+'" loading="lazy">':'')+
      '<div class="vb">'+body+
      '<figcaption><b>'+esc(v.n)+'</b><span>'+esc(v.who)+'</span></figcaption>'+
      '<div class="vacts">'+(v.en?'<button type="button" class="tbtn" aria-pressed="false">Read in English</button>':'')+
      '<a href="/downloads/humans-of-herriman.pdf#page='+v.p+'" target="_blank" rel="noopener">Full story, page '+v.p+'</a></div></div>';
    list.appendChild(el);
  });
  list.addEventListener('click',function(e){
    var b=e.target.closest('.tbtn');if(!b)return;
    var f=b.closest('.voice'),o=f.querySelector('blockquote:not(.tr)'),t=f.querySelector('.tr'),on=t.hidden;
    t.hidden=!on;o.hidden=on;b.setAttribute('aria-pressed',on);b.textContent=on?'Leer en espa\u00f1ol':'Read in English';
  });
})();
