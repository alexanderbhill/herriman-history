(function(){
  var A=window.ARTIFACTS,g=document.getElementById('grid'),c=document.getElementById('chips'),d=document.getElementById('lb'),kind='all';
  var G=[['all','Everything'],['people','People'],['places','Houses and buildings'],['maps','Maps'],['paper','Letters and paper'],['signs','Roads and signs'],['town','Life in town']];
  function esc(s){return String(s||'').replace(/[&<>"']/g,function(m){return '&#'+m.charCodeAt(0)+';';});}
  function src(a){return a[5]||'/images/'+a[0]+'.jpg';}
  function show(b){b.style.display=kind==='all'||b.dataset.g===kind?'':'none';}
  function card(a){var b=document.createElement('button');b.type='button';b.id=a[0];b.dataset.g=a[1];b.innerHTML='<img src="'+src(a)+'" alt="" loading="lazy"><span><b>'+a[2]+'</b>'+a[3]+'</span>';b.addEventListener('click',function(){open(a);});show(b);return b;}
  A.forEach(function(a){g.appendChild(card(a));});
  G.forEach(function(k,i){var b=document.createElement('button');b.type='button';b.textContent=k[1];b.setAttribute('aria-pressed',!i);b.addEventListener('click',function(){kind=k[0];[].forEach.call(c.children,function(x){x.setAttribute('aria-pressed',x===b);});[].forEach.call(g.children,show);});c.appendChild(b);});
  function open(a){var i=d.querySelector('img');i.src=src(a);d.querySelector('b').innerHTML=a[2];i.alt=d.querySelector('b').textContent;d.querySelector('p').innerHTML=a[3];d.querySelector('small').textContent=a[4]?'Credit: '+a[4]:'';d.showModal();}
  d.querySelector('.x').addEventListener('click',function(){d.close();});d.addEventListener('click',function(e){if(e.target===d)d.close();});
  function hash(list){var h=location.hash.slice(1);list.forEach(function(a){if(a[0]===h&&!d.open)open(a);});}hash(A);
  /* Artifacts added at alexanderbhill.com/admin go first. If that site can't be reached, the page still works. */
  fetch('https://alexanderbhill.com/api/herriman/artifacts').then(function(r){return r.ok?r.json():{};}).then(function(o){
    var list=(o.artifacts||[]).map(function(a){return ['a-'+a.id,a.group,esc(a.title),esc(a.note).replace(/\n+/g,'<br>'),a.credit,a.photo];});
    var first=g.firstChild;list.forEach(function(a){g.insertBefore(card(a),first);});hash(list);
  }).catch(function(){});
})();
