(function(){
  var m=document.querySelector('.menu'),n=document.querySelector('.top nav');
  if(m)m.addEventListener('click',function(){var o=n.classList.toggle('open');m.setAttribute('aria-expanded',o);});
  document.querySelectorAll('.compare').forEach(function(c){var r=c.querySelector('input');function s(){c.style.setProperty('--c',r.value+'%');}r.addEventListener('input',s);s();});
  /* story: year rail, arrow keys, slow zoom */
  var chs=[].slice.call(document.querySelectorAll('.ch')),rail=document.querySelector('.rail');
  if(chs.length&&rail){
    var links=[].slice.call(rail.querySelectorAll('a')),cur=-1,lk=[],calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
    /* chapters without a tab of their own light up the tab before them */
    chs.forEach(function(c){var n=links.findIndex(function(a){return a.hash==='#'+c.id;});lk.push(n<0?lk[lk.length-1]||0:n);});
    function on(){var h=innerHeight,k=0;chs.forEach(function(c,i){var b=c.getBoundingClientRect();if(b.top<h*.5)k=i;if(!calm&&b.top<h&&b.bottom>0){var p=c.querySelector('.pic>img');if(p&&!p.parentNode.classList.contains('fit'))p.style.setProperty('--z',(1+.09*Math.min(1,Math.max(0,(h-b.top)/(h+b.height)))).toFixed(3));}});
      if(k!==cur){cur=k;links.forEach(function(a,i){a.classList.toggle('on',i===lk[k]);if(i===lk[k]){a.setAttribute('aria-current','step');var o=rail.querySelector('ol');o.scrollTo({left:a.offsetLeft-o.clientWidth/2+a.offsetWidth/2,behavior:calm?'auto':'smooth'});}else a.removeAttribute('aria-current');});}}
    var q=false;addEventListener('scroll',function(){if(!q){q=true;requestAnimationFrame(function(){q=false;on();});}},{passive:true});addEventListener('resize',on);on();
    addEventListener('keydown',function(e){if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d&&chs[cur+d]){e.preventDefault();chs[cur+d].scrollIntoView();}});
  }
})();
/* Re-align #section links after images finish loading and shift the layout. */
addEventListener('load',function(){var h=location.hash.slice(1);if(!h)return;var t=document.getElementById(h);if(t&&t.tagName!=='DIALOG'&&!t.closest('dialog'))t.scrollIntoView();});
