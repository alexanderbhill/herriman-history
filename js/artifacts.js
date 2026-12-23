(function(){
  var A=window.ARTIFACTS,g=document.getElementById('grid'),c=document.getElementById('chips'),d=document.getElementById('lb');
  var G=[['all','Everything'],['people','People'],['places','Houses and buildings'],['maps','Maps'],['paper','Letters and paper'],['signs','Roads and signs'],['town','Life in town']];
  A.forEach(function(a){var b=document.createElement('button');b.type='button';b.id=a[0];b.dataset.g=a[1];b.innerHTML='<img src="/images/'+a[0]+'.jpg" alt="" loading="lazy"><span><b>'+a[2]+'</b>'+a[3]+'</span>';b.addEventListener('click',function(){open(a);});g.appendChild(b);});
  G.forEach(function(k,i){var b=document.createElement('button');b.type='button';b.textContent=k[1];b.setAttribute('aria-pressed',!i);b.addEventListener('click',function(){[].forEach.call(c.children,function(x){x.setAttribute('aria-pressed',x===b);});[].forEach.call(g.children,function(x){x.style.display=k[0]==='all'||x.dataset.g===k[0]?'':'none';});});c.appendChild(b);});
  function open(a){var i=d.querySelector('img');i.src='/images/'+a[0]+'.jpg';i.alt=a[2];d.querySelector('b').textContent=a[2];d.querySelector('p').innerHTML=a[3];d.querySelector('small').textContent=a[4]?'Credit: '+a[4]:'';d.showModal();}
  d.querySelector('.x').addEventListener('click',function(){d.close();});d.addEventListener('click',function(e){if(e.target===d)d.close();});
  var h=location.hash.slice(1);A.forEach(function(a){if(a[0]===h)open(a);});
})();
